// Dingcheng site worker: static assets + inquiry API.
// POST /api/brief          -> validate, store in D1, notify (optional)
// GET  /api/briefs[?format=csv] -> list inquiries (Authorization: Bearer <ADMIN_TOKEN>)
// Optional secrets/vars: ADMIN_TOKEN, NOTIFY_WEBHOOK (Feishu / WeCom / Slack incoming webhook),
//                        RESEND_API_KEY + NOTIFY_EMAIL (+ NOTIFY_FROM) for email notifications.

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });

const FIELDS = { name: 120, email: 200, company: 200, country: 100, product: 500, problem: 5000, stage: 60, qty: 60, timeline: 60, market: 60, files_link: 500, source_page: 200 };

function clean(v, max) {
  if (typeof v !== "string") return "";
  return v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max);
}

async function readBody(request) {
  const type = request.headers.get("content-type") || "";
  if (type.includes("application/json")) return await request.json();
  const fd = await request.formData();
  return Object.fromEntries([...fd.entries()].filter(([, v]) => typeof v === "string"));
}

async function handleBrief(request, env, ctx) {
  let body;
  try { body = await readBody(request); } catch { return json({ ok: false, error: "Invalid request." }, 400); }

  // Honeypot: real users never fill this hidden field.
  if (body.website) return json({ ok: true });

  const d = {};
  for (const [k, max] of Object.entries(FIELDS)) d[k] = clean(body[k], max);
  d.nda = body.nda === true || body.nda === "on" || body.nda === "true" ? 1 : 0;

  const errors = [];
  if (!d.product) errors.push("product");
  if (!d.problem) errors.push("problem");
  if (!d.name) errors.push("name");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) errors.push("email");
  if (!(body.gdpr === true || body.gdpr === "on" || body.gdpr === "true")) errors.push("gdpr");
  if (d.files_link && !/^https?:\/\//i.test(d.files_link)) errors.push("files_link");
  if (errors.length) return json({ ok: false, error: "Please check the highlighted fields.", fields: errors }, 422);

  const ip = request.headers.get("cf-connecting-ip") || "";
  const ua = clean(request.headers.get("user-agent") || "", 300);
  const cc = (request.cf && request.cf.country) || "";

  if (!env.DB) return json({ ok: false, error: "Form storage is not configured." }, 500);

  // Simple rate limit: max 5 submissions per IP per 10 minutes.
  if (ip) {
    const r = await env.DB.prepare("SELECT COUNT(*) AS n FROM briefs WHERE ip = ? AND created_at > datetime('now','-10 minutes')").bind(ip).first();
    if (r && r.n >= 5) return json({ ok: false, error: "Too many submissions. Please try again in a few minutes, or email us." }, 429);
  }

  const res = await env.DB.prepare(
    `INSERT INTO briefs (name,email,company,country,product,problem,stage,qty,timeline,market,files_link,nda,source_page,ip,country_cf,user_agent)
     VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`
  ).bind(d.name, d.email, d.company, d.country, d.product, d.problem, d.stage, d.qty, d.timeline, d.market, d.files_link, d.nda, d.source_page, ip, cc, ua).run();

  const id = res.meta && res.meta.last_row_id;
  ctx.waitUntil(notify(env, { id, ...d, country_cf: cc }).catch(() => {}));
  return json({ ok: true, id });
}

function summary(b) {
  return [
    `New Dingcheng inquiry #${b.id}`,
    `Name: ${b.name}${b.company ? " · " + b.company : ""}`,
    `Email: ${b.email}`,
    `Country: ${b.country || "-"} (IP: ${b.country_cf || "-"})`,
    `Product: ${b.product}`,
    `Motion part: ${b.problem}`,
    `Stage: ${b.stage || "-"} · Qty/yr: ${b.qty || "-"} · Timeline: ${b.timeline || "-"} · Market: ${b.market || "-"}`,
    b.files_link ? `Files: ${b.files_link}` : "",
    b.nda ? "NDA requested first" : "",
  ].filter(Boolean).join("\n");
}

async function notify(env, b) {
  const text = summary(b);
  const jobs = [];
  if (env.NOTIFY_WEBHOOK) {
    const u = env.NOTIFY_WEBHOOK;
    let payload;
    if (u.includes("feishu") || u.includes("larksuite")) payload = { msg_type: "text", content: { text } };
    else if (u.includes("qyapi.weixin")) payload = { msgtype: "text", text: { content: text } };
    else if (u.includes("dingtalk")) payload = { msgtype: "text", text: { content: text } };
    else payload = { text };
    jobs.push(fetch(u, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) }));
  }
  if (env.RESEND_API_KEY && env.NOTIFY_EMAIL) {
    jobs.push(fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json" },
      body: JSON.stringify({
        from: env.NOTIFY_FROM || "Dingcheng Electric website <onboarding@resend.dev>",
        to: env.NOTIFY_EMAIL.split(",").map((s) => s.trim()),
        reply_to: b.email,
        subject: `New inquiry: ${b.product.slice(0, 80)} — ${b.name}`,
        text,
      }),
    }));
  }
  await Promise.all(jobs);
}

function csvCell(v) {
  const s = v == null ? "" : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

async function handleList(request, env) {
  const auth = request.headers.get("authorization") || "";
  if (!env.ADMIN_TOKEN || auth !== `Bearer ${env.ADMIN_TOKEN}`) return json({ ok: false, error: "Unauthorized" }, 401);
  const { results } = await env.DB.prepare("SELECT * FROM briefs ORDER BY id DESC LIMIT 500").all();
  const url = new URL(request.url);
  if (url.searchParams.get("format") === "csv") {
    const cols = ["id", "created_at", "name", "email", "company", "country", "product", "problem", "stage", "qty", "timeline", "market", "files_link", "nda", "country_cf", "source_page", "status"];
    const csv = "\uFEFF" + [cols.join(","), ...results.map((r) => cols.map((c) => csvCell(r[c])).join(","))].join("\n");
    return new Response(csv, { headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": "attachment; filename=seawery-inquiries.csv", "cache-control": "no-store" } });
  }
  return json({ ok: true, results });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/api/brief") {
      if (request.method !== "POST") return json({ ok: false, error: "Method not allowed" }, 405);
      try { return await handleBrief(request, env, ctx); }
      catch (e) { return json({ ok: false, error: "Something went wrong. Please email us instead." }, 500); }
    }
    if (url.pathname === "/api/briefs" && request.method === "GET") return handleList(request, env);
    if (url.pathname.startsWith("/api/")) return json({ ok: false, error: "Not found" }, 404);
    if (url.pathname.startsWith("/internal/")) {
      // Internal material (e.g. competitor reference images): HTTP Basic auth, password = ADMIN_TOKEN.
      const auth = request.headers.get("authorization") || "";
      let pass = "";
      if (auth.startsWith("Basic ")) { try { pass = atob(auth.slice(6)).split(":").slice(1).join(":"); } catch {} }
      if (!env.ADMIN_TOKEN || pass !== env.ADMIN_TOKEN) {
        return new Response("Authentication required", { status: 401, headers: { "www-authenticate": 'Basic realm="Dingcheng internal", charset="UTF-8"', "cache-control": "no-store" } });
      }
      const res = await env.ASSETS.fetch(request);
      const r = new Response(res.body, res);
      r.headers.set("x-robots-tag", "noindex, nofollow");
      r.headers.set("cache-control", "private, no-store");
      return r;
    }
    return env.ASSETS.fetch(request);
  },
};
