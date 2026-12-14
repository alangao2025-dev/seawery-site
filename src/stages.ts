// Six-stage process detail. Source: "About - Why海布里.docx", adapted (mechatronics prototypes, partner mold makers, own-factory assembly, traceability).
export type Group = { h: string; items: string[] };
export const stages: { id: string; t: string; d: string; groups: Group[]; note?: string; out: string; more?: { href: string; label: string } }[] = [
  {
    id: "kickoff", t: "Project kick-off",
    d: "Kick-off calls and a feasibility review define your goals, budget and product scope, and end in a clear project proposal.",
    groups: [
      { h: "Kick-off calls", items: [
        "<b>Business call</b> — budget, funding source (investors, crowdfunding or self-funded) and launch goals.",
        "<b>Product call</b> — we review your brief and files and sort features into must-have, nice-to-have and optional.",
      ]},
      { h: "Feasibility review", items: [
        "Our engineering and supply-chain teams review feasibility together.",
        "Open questions go back to you right away.",
      ]},
      { h: "Proposal", items: [
        "<b>Complete files</b> — we quote prototype, tooling and volume production directly.",
        "<b>Files incomplete</b> — we issue a development proposal with milestones and one all-in price, so there are no months of back-and-forth invoices.",
      ]},
    ],
    out: "Feasibility review and project proposal.",
  },
  {
    id: "development", more: { href: "/solutions/dfm/", label: "Design for Manufacturability" }, t: "Product development",
    d: "Industrial, mechanical and electronic design turn the idea into a manufacturable design, validated with prototypes and DFM files.",
    groups: [
      { h: "Engineering design", items: [
        "<b>Industrial design (ID)</b> — appearance, ergonomics, user experience.",
        "<b>Mechanical design (MD)</b> — structure, material choice, assembly method.",
        "<b>Motor &amp; drive control</b> — motor selection or custom design, drive scheme, control algorithms.",
        "<b>Electronics</b> — schematics, PCB layout, Gerber files, firmware.",
        "<b>BOM</b> — first bill of materials.",
      ]},
      { h: "Prototyping", items: [
        "<b>Motor sample</b> — built to your torque, speed and mounting size; tested for efficiency, temperature rise, noise and performance curves.",
        "<b>Drive &amp; control board</b> — PCB prototyped and assembled, firmware flashed, speed control, positioning and over-current protection tuned.",
        "<b>Working whole-machine prototype</b> — structural parts 3D-printed or CNC-machined, motor and board installed, then tested for running, load and reliability.",
      ]},
      { h: "How we work with you", items: [
        "Milestones and deadlines tracked in a project-management tool.",
        "You review and approve CAD, drawings and key design decisions step by step.",
        "Test reports, photos and videos, regular video calls, and prototypes shipped to you for hands-on testing.",
      ]},
    ],
    note: "The design is proven manufacturable — no “beautiful but unbuildable” products.",
    out: "DFM file pack (CAD, drawings, Gerber, BOM) and a working functional prototype.",
  },
  {
    id: "tooling", more: { href: "/solutions/prototyping-tooling/", label: "Prototyping & Tooling" }, t: "Tooling",
    d: "The design becomes precision molds, through DFM analysis, first trial samples and a pilot run — the groundwork for volume production.",
    groups: [
      { h: "DFM analysis", items: [
        "Full manufacturability analysis, including mold-flow analysis.",
        "Sink marks, warpage, weld lines and air traps identified before steel is cut.",
      ]},
      { h: "Mold making", items: [
        "Precision steel molds built by long-term partner mold makers using CNC, EDM and polishing.",
        "Steel chosen per part, e.g. 718H, S136H, NAK80.",
        "Cooling channels, cavities, ejection and surface texture designed for stable, repeatable production.",
      ]},
      { h: "First trial (T1)", items: [
        "Surface finish, dimensions and fit checked.",
        "Flash, short shots and flow marks fixed before approval.",
      ]},
      { h: "Pilot run", items: [
        "Assembly, quality control and product performance validated in a small batch.",
        "Pilot units can be used for marketing, certification and investor demos.",
      ]},
    ],
    out: "DFM report, T1 samples and a validated pilot run.",
  },
  {
    id: "production", more: { href: "/solutions/mass-production/", label: "Mass Production" }, t: "Volume production",
    d: "A strict quality system, part-level traceability and a customer-approved pre-production sample keep quality stable at scale.",
    groups: [
      { h: "Quality system", items: [
        "<b>Pre-production sample</b> — the final product is sent to you for approval before volume.",
        "<b>Quality standard</b> — tolerances, inspection methods and defect classes, agreed by Trimotics, you and the suppliers.",
        "<b>QA and QC throughout</b> — audits during production and inspection of finished goods, so a defect never spreads to thousands of units.",
      ]},
      { h: "Core-component control", items: [
        "Motors are made by Trimotics; key parts such as batteries, sensors, PCBs and chips are bought directly from trusted suppliers.",
        "Every part passes incoming inspection before assembly, and batches are traceable from part to finished unit.",
        "This protects your IP and keeps every unit consistent.",
      ]},
      { h: "Assembly", items: [
        "Assembled in Trimotics’ own factory.",
        "Line setup, operator training and station-level checks keep the build repeatable.",
      ]},
    ],
    out: "Approved pre-production sample, quality standard, QA reports and volume product ready to ship.",
  },
  {
    id: "logistics", t: "Logistics &amp; delivery",
    d: "Packaging, compliance and global shipping handled in one place, including overseas warehousing, customs clearance and shipment tracking.",
    groups: [
      { h: "Packaging &amp; compliance", items: [
        "Retail packaging, carton specs, pallet plans and labels.",
        "Safety marks, barcodes and certifications.",
      ]},
      { h: "Freight &amp; customs", items: [
        "Courier, air and sea freight coordinated.",
        "EXW, FOB, DDP and DDU terms; customs clearance and documents.",
      ]},
      { h: "Warehousing &amp; delivery", items: [
        "Third-party warehouses in the US, Europe and Asia: drop-shipping, stock reports and replenishment support.",
        "Shipment tracking, cargo insurance and last-mile delivery.",
      ]},
    ],
    out: "Packaging and shipping documents, customs clearance, optional overseas-warehouse setup.",
  },
  {
    id: "partnership", t: "Long-term partnership",
    d: "Early scheduling, flexible batches and steady communication build a reliable reorder rhythm.",
    groups: [
      { h: "Reorders", items: [
        "Some clients reorder on a fixed cycle; others come back after one to two years.",
        "<b>Early reminders</b> before holidays and Chinese New Year, so stock and production are planned in time.",
        "<b>Flexible batches</b> — for example, 5,000 units split into 2,500 + 2,500.",
      ]},
    ],
    out: "Our goal: to be your long-term manufacturing partner, not a one-off supplier.",
  },
];


import type { Lang } from "./i18n";
export const stagesZh: typeof stages = [];
export function getStages(lang: Lang) {
  return lang === "zh" && stagesZh.length ? stagesZh : stages;
}
