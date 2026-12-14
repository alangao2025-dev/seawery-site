// Content sources: Brand Book v1.0 (Trimotics), 营销组合方案 2.1–3.1, 会议纪要 2026-11-21.
// Cases: real completed projects, NOT yet authorized by clients — no client names, no photos, no results until approval.
export type Case = {
  slug: string; title: string; sector: string; region: string;
  challenge: string; solution: string; outcome: string; photo: string;
  approved?: boolean; client?: string; img?: string; imgNote?: string; video?: string; poster?: string;
  specs?: [string, string][];
};

export const cases: Case[] = [
  {
    slug: "pv-cleaning-robot",
    title: "Gantry robot for solar-farm cleaning and O&M",
    sector: "Solar energy · Robotics",
    region: "China",
    approved: true,
    client: "光卓智能 (Guangzhuo Intelligent)",
    challenge: "Large utility-scale solar farms in deserts and the Gobi need panels cleaned without water and without crews — by a 2.6-tonne machine that drives itself between panel rows, adapts to every tilt angle and runs a full shift on battery.",
    solution: "A 6.6 m gantry robot on four independently steered drive wheels, with a 5 m twin roller brush that follows the panel surface. Drive, steering, brush and tilt-adjustment motion are coordinated by one control system, with remote control, 4G/5G connectivity and fleet dispatch. Trimotics’ scope: <span class=\"todo\">TODO confirm — e.g. drive, steering and brush motors and control</span>",
    outcome: "Field-tested on a full panel row: water-free cleaning at 0.3 m/s, 5 h on battery and 12 h+ with the range extender, ≥ 15° climbing and 150 mm obstacle clearance.",
    photo: "Gantry robot cleaning a panel row on the test field",
    img: "/cases/pv-cleaning-robot.webp",
    video: "/cases/pv-cleaning-robot.mp4",
    poster: "/cases/pv-cleaning-robot-poster.webp",
    specs: [
      ["Size (customizable)", "6600 × 2600 × 4900 mm"], ["Weight", "2600 kg"],
      ["Drive", "4 drive motors, 4-wheel independent steering"], ["Steering modes", "Ackermann (2/4-wheel), crab, sideways, turn on the spot"],
      ["Cleaning speed", "0.3 m/s (travel up to 60 m/min)"], ["Brush", "2 × 5050 mm rollers, 0–200 rpm"],
      ["Panel-tilt adaptation", "2 adjustment motors, 5°–45°, 0.1–2.1 m low-edge height"], ["Battery", "24 kWh LiFePO₄, 5 h (12 h+ with range extender)"],
      ["Terrain", "≥ 15° slopes, 150 mm obstacles"], ["Control", "Remote (500 m), 4G/5G, app & web, fleet dispatch"],
    ],
  },
  {
    slug: "robot-joint-module",
    title: "Joint module for a legged robot",
    sector: "Robotics",
    region: "North America · Korea",
    challenge: "A robot-dog team needed compact joints with high torque density — and fast iteration between design rounds.",
    solution: "Motor, reduction, drive and housing developed as one module by one team, so each revision did not wait on three suppliers.",
    outcome: "Torque, backlash and test data will be published after client approval.",
    photo: "Joint module on the test bench, torque readout visible",
    img: "/products/joint-module.webp",
    imgNote: "Illustrative: Trimotics joint module (render)",
  },
  {
    slug: "pickleball-launcher",
    title: "Pickleball launcher",
    sector: "Sports equipment",
    region: "North America",
    challenge: "A sports brand had a working concept and a market, but no motor, electronics and tooling supply chain.",
    solution: "BLDC motors, drive board, control and mechanics developed together — from prototype through to volume production.",
    outcome: "Full prototype-to-production timeline will be published after client approval.",
    photo: "Launcher prototype and production unit side by side",
  },
  {
    slug: "golf-club-head-cleaner",
    title: "Golf club-head cleaner",
    sector: "Consumer product · Nordic client",
    region: "Europe",
    challenge: "A small European brand needed a complete machine developed and built — not just a motor.",
    solution: "Whole-machine development: motor and drive, structure, electronics and production.",
    outcome: "Development time and production status will be published after client approval.",
    photo: "Cleaner unit with housing opened, motor and board visible",
    img: "/stock/case-golf.webp",
    imgNote: "Illustrative stock photo",
  },
  {
    slug: "pickup-tailgate-door",
    title: "Electric roll-up cover for pickup truck beds",
    sector: "Vehicle aftermarket · Thailand",
    region: "Southeast Asia",
    challenge: "A powered roller cover for pickup beds had to open and close at the press of a button — and survive heat, rain and dust on real vehicles.",
    solution: "Weather-ready drive and control for an automatic roll-up cover: three-stage stop, freely adjustable opening, and an electric tailgate lock operated from the car’s original key fob. Waterproofing designed in.",
    outcome: "Waterproof test results will be published after client approval.",
    photo: "Door mechanism mounted on a pickup bed; spray test",
    img: "/stock/case-pickup.webp",
    imgNote: "Illustrative stock photo",
  },
  {
    slug: "voting-keypad",
    title: "Voting & quiz keypad",
    sector: "Electronics",
    region: "All markets",
    challenge: "A device that needed electronics, enclosure and software to work together from day one.",
    solution: "Electronics, structure and software developed in one project by one engineering team.",
    outcome: "Project details will be published after client approval.",
    photo: "Keypad set with receiver; PCB close-up",
  },
];

export const steps = [
  { t: "Project kick-off", time: "Review in ~1 week", d: "Business and product calls, then a feasibility review by our engineering and supply-chain teams. You get a clear proposal: a direct quote, or a milestone plan with one all-in price." },
  { t: "Product development", time: "Prototype in ~2 months", d: "Industrial, mechanical, motor-and-drive and electronic design. Motor sample, drive board and a working whole-machine prototype, validated with DFM files." },
  { t: "Tooling", time: "DFM · T1 · pilot run", d: "DFM and mold-flow analysis, precision steel molds, first trial samples (T1) and a pilot run to prove assembly, quality and performance." },
  { t: "Volume production", time: "Priced per unit", d: "Pre-production sample approval, a written quality standard, QA and QC throughout, and incoming inspection of every key part. The product carries your brand." },
  { t: "Logistics & delivery", time: "EXW · FOB · DDP · DDU", d: "Packaging and compliance, freight and customs clearance, and optional third-party warehousing in the US, Europe and Asia." },
  { t: "Long-term partnership", time: "Reorders", d: "Early reminders before holidays and Chinese New Year, and flexible split batches — a partner for the long run, not a one-off supplier." },
];

// ---------- Chinese versions (filled in casesZh / stepsZh below) ----------
import type { Lang } from "./i18n";
type CaseZh = Partial<Pick<Case, "title" | "sector" | "region" | "challenge" | "solution" | "outcome" | "photo" | "client" | "imgNote" | "specs">>;
export const casesZh: Record<string, CaseZh> = {};
export const stepsZh: typeof steps = [];
export function getCases(lang: Lang): Case[] {
  return lang === "zh" ? cases.map((c) => ({ ...c, ...(casesZh[c.slug] || {}) })) : cases;
}
export function getSteps(lang: Lang) {
  return lang === "zh" && stepsZh.length ? stepsZh : steps;
}
