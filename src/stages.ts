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
export const stagesZh: typeof stages = [
  {
    id: "kickoff", t: "项目启动",
    d: "通过启动沟通和可行性评估，明确目标、预算和产品范围，最后形成清晰的项目方案。",
    groups: [
      { h: "启动沟通", items: [
        "<b>商业沟通</b>：了解预算、资金来源（投资、众筹或自筹）和上市目标。",
        "<b>产品沟通</b>：评估产品简介和现有资料，把功能分为“必须有”“最好有”“可有可无”三类。",
      ]},
      { h: "可行性评估", items: [
        "工程和供应链团队一起评审可行性。",
        "有疑问的地方及时向您确认。",
      ]},
      { h: "输出方案", items: [
        "<b>资料齐全</b>：直接提供样机、模具和量产报价。",
        "<b>资料不全</b>：出具带里程碑的开发方案，一次报清全部费用，避免几个月来回开单。",
      ]},
    ],
    out: "可行性评估报告和项目方案。",
  },
  {
    id: "development", more: { href: "/solutions/dfm/", label: "可制造性设计" }, t: "产品开发",
    d: "通过工业设计、结构设计和电子设计，把创意变成可量产的方案，并用样机和 DFM 文件加以验证。",
    groups: [
      { h: "工程设计", items: [
        "<b>工业设计（ID）</b>：外观、人机工程、用户体验。",
        "<b>结构设计（MD）</b>：结构设计、材料选型、装配方式。",
        "<b>电机与驱动控制</b>：电机选型或定制、驱动方案、控制算法。",
        "<b>电子设计</b>：原理图、PCB 布局、Gerber 文件、固件。",
        "<b>BOM</b>：初版物料清单。",
      ]},
      { h: "样机制作", items: [
        "<b>电机样品</b>：按您的扭矩、转速和安装尺寸定制，测试效率、温升、噪音和性能曲线。",
        "<b>驱动控制板</b>：PCB 打样和贴片，烧录固件，调试调速、定位和过流保护。",
        "<b>整机功能样机</b>：结构件 3D 打印或 CNC 加工，装入电机和控制板后整机联调，验证运行、负载和可靠性。",
      ]},
      { h: "协作方式", items: [
        "用项目管理工具跟踪里程碑和截止时间。",
        "CAD、图纸和关键设计决策逐步交您审阅确认。",
        "提供测试报告、照片和视频，定期视频会议，并寄送样机供您实测。",
      ]},
    ],
    note: "设计经过可制造性验证，避免做出“好看却造不出来”的产品。",
    out: "DFM 文件包（CAD、图纸、Gerber、BOM）和可运行的功能样机。",
  },
  {
    id: "tooling", more: { href: "/solutions/prototyping-tooling/", label: "样机与模具" }, t: "模具开发",
    d: "把设计转化为精密模具，通过 DFM 分析、首次试模和小批量试产，为量产打好基础。",
    groups: [
      { h: "DFM 分析", items: [
        "全面的可制造性分析，包括模流分析。",
        "开钢料前识别缩痕、变形、熔接线和困气等风险。",
      ]},
      { h: "模具制造", items: [
        "由长期合作的模具厂用 CNC、电火花和抛光工艺制造精密钢模。",
        "按零件要求选择钢材，如 718H、S136H、NAK80。",
        "冷却水路、型腔、顶出机构和表面纹理都按稳定量产的要求设计。",
      ]},
      { h: "首次试模（T1）", items: [
        "检验表面效果、尺寸和装配配合。",
        "确认前修正飞边、缺料、流痕等问题。",
      ]},
      { h: "小批量试产", items: [
        "小批量验证组装、品控和产品性能。",
        "试产样品可用于营销、认证和投资人演示。",
      ]},
    ],
    out: "DFM 报告、T1 样品和通过验证的试产结果。",
  },
  {
    id: "production", more: { href: "/solutions/mass-production/", label: "批量生产" }, t: "批量生产",
    d: "通过严格的品质体系、部件级追溯和客户确认的产前样，确保大批量生产质量稳定。",
    groups: [
      { h: "品质体系", items: [
        "<b>产前样确认</b>：量产前把最终产品送您确认。",
        "<b>品质标准书</b>：明确公差、检验方法和缺陷等级，由鼎承、您和供应商三方确认。",
        "<b>全程品控</b>：生产过程中做 QA 稽核，成品做 QC 检验，防止缺陷扩散到成千上万件产品。",
      ]},
      { h: "核心部件管控", items: [
        "电机由鼎承自产；电池、传感器、PCB、芯片等关键部件直接向可信供应商采购。",
        "每个部件组装前都经过来料检验，批次从部件到成品可追溯。",
        "既保护您的知识产权，也保证每一台都一致。",
      ]},
      { h: "组装生产", items: [
        "在鼎承自有工厂组装。",
        "通过产线搭建、作业员培训和工位品控，保证生产稳定可重复。",
      ]},
    ],
    out: "客户确认的产前样、品质标准书、QA 报告，以及可出货的批量产品。",
  },
  {
    id: "logistics", t: "物流交付",
    d: "统一处理包装、合规和全球运输，包括海外仓对接、报关和物流跟踪。",
    groups: [
      { h: "包装与合规", items: [
        "零售包装设计、外箱规格、托盘方案和标签。",
        "安规标志、条码和认证。",
      ]},
      { h: "货运与报关", items: [
        "协调快递、空运和海运。",
        "支持 EXW、FOB、DDP、DDU 等贸易条款；办理清关和单证。",
      ]},
      { h: "仓储与配送", items: [
        "对接美国、欧洲和亚洲的第三方仓储：代发货、库存报告和补货支持。",
        "物流跟踪、运输保险和末端派送。",
      ]},
    ],
    out: "包装和运输单证、清关服务，可选海外仓配置。",
  },
  {
    id: "partnership", t: "长期合作",
    d: "通过提前排产、灵活分批和持续沟通，建立稳定的返单节奏。",
    groups: [
      { h: "返单", items: [
        "有的客户定期返单，也有的客户 1–2 年后返单。",
        "<b>提前提醒</b>：节假日和春节前提前提醒备货和排产。",
        "<b>灵活分批</b>：例如 5,000 件拆成 2,500 件加 2,500 件。",
      ]},
    ],
    out: "我们的目标：成为您的长期制造伙伴，而不是一次性的供应商。",
  },
];
export function getStages(lang: Lang) {
  return lang === "zh" && stagesZh.length ? stagesZh : stages;
}
