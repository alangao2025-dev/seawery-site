// Bilingual helpers. English lives at "/", Chinese at "/zh/".
export type Lang = "en" | "zh";
export const LANGS: Lang[] = ["en", "zh"];

// Paths that are NOT localized (assets, API, internal tools).
const NO_PREFIX = /^\/(api|admin|internal|review|brand|products|factory|motor|cases|stock|_astro)(\/|$)|\.[a-z0-9]{2,5}($|[?#])/i;

/** Localize an internal href for the given language. External links, anchors and assets are returned unchanged. */
export function L(href: string, lang: Lang): string {
  if (lang !== "zh" || !href.startsWith("/") || href.startsWith("//") || NO_PREFIX.test(href)) return href;
  if (href === "/zh" || href.startsWith("/zh/")) return href;
  return "/zh" + href;
}

/** "/zh/about/" -> "/about/" */
export function stripLang(pathname: string): string {
  return pathname.replace(/^\/zh(?=\/|$)/, "") || "/";
}

/** Alternate URLs of the current page in both languages. */
export function altPaths(pathname: string): Record<Lang, string> {
  const base = stripLang(pathname);
  return { en: base, zh: base === "/" ? "/zh/" : "/zh" + base };
}

export function langFromPath(pathname: string): Lang {
  return /^\/zh(\/|$)/.test(pathname) ? "zh" : "en";
}

/** Per-view helper: const { t, L: l } = i18n(lang); t("English", "中文"); l("/contact/") */
export function i18n(lang: Lang) {
  return {
    lang,
    t: <T,>(en: T, zh: T): T => (lang === "zh" ? zh : en),
    L: (href: string) => L(href, lang),
  };
}
