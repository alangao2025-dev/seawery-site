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
export const casesZh: Record<string, CaseZh> = {
  "pv-cleaning-robot": {
    title: "光伏电站清洁运维龙门机器人",
    sector: "光伏能源 · 机器人",
    region: "中国",
    client: "光卓智能",
    challenge: "沙漠、戈壁中的大型集中式光伏电站，需要不用水、不靠人工清洗光伏板：一台 2.6 吨的设备要在板排之间自主行驶，适应各种倾角，并靠电池跑满一个班次。",
    solution: "6.6 米宽的龙门式机器人，四轮独立驱动、独立转向，5 米长的双滚刷贴合板面清扫。行走、转向、滚刷和倾角自适应由同一套控制系统协同，支持遥控、4G/5G 联网和集群调度。鼎承负责的部分：<span class=\"todo\">待确认，例如驱动、转向、滚刷电机及控制</span>",
    outcome: "已在整排光伏板上完成实地测试：无水清洁速度 0.3 m/s，纯电续航 5 小时，增程后 12 小时以上，爬坡 ≥ 15°，越障 150 mm。",
    photo: "龙门机器人在测试场清洁一排光伏板",
    specs: [
      ["尺寸（可定制）", "6600 × 2600 × 4900 mm"], ["整车质量", "2600 kg"],
      ["驱动", "4 台驱动电机，四轮独立转向"], ["转向模式", "两轮/四轮阿克曼、斜行、横行、原地转向"],
      ["清洁速度", "0.3 m/s（最高行驶 60 m/min）"], ["滚刷", "2 × 5050 mm，0–200 rpm"],
      ["倾角自适应", "2 台调节电机，5°–45°，低边离地 0.1–2.1 m"], ["电池", "24 kWh 磷酸铁锂，续航 5 h（增程 12 h 以上）"],
      ["通过性", "爬坡 ≥ 15°，越障 150 mm"], ["控制", "遥控（500 m）、4G/5G、App 与网页、集群调度"],
    ],
  },
  "robot-joint-module": {
    title: "足式机器人关节模组",
    sector: "机器人",
    region: "北美 · 韩国",
    challenge: "一支机器狗团队需要体积小、转矩密度高的关节，并且每一轮设计都要快速迭代。",
    solution: "电机、减速器、驱动和外壳由同一支团队作为一个模组开发，每次改版都不用等三家供应商。",
    outcome: "转矩、回差和测试数据将在客户授权后公开。",
    photo: "测试台上的关节模组，显示转矩读数",
    imgNote: "示意图：鼎承关节模组（渲染图）",
  },
  "pickleball-launcher": {
    title: "匹克球发球机",
    sector: "运动器材",
    region: "北美",
    challenge: "一个运动品牌有成熟的产品概念和市场，但身边没有电机、电子和模具供应链。",
    solution: "无刷电机、驱动板、控制和机械结构一起开发，从样机一直做到量产。",
    outcome: "从样机到量产的完整周期将在客户授权后公开。",
    photo: "发球机样机与量产机并排",
  },
  "golf-club-head-cleaner": {
    title: "高尔夫球杆头清洁器",
    sector: "消费品 · 北欧客户",
    region: "欧洲",
    challenge: "一个欧洲小品牌需要的是开发并制造一台完整的整机，而不只是一台电机。",
    solution: "整机开发：电机与驱动、结构、电子和生产全部由我们完成。",
    outcome: "开发周期和量产情况将在客户授权后公开。",
    photo: "打开外壳的清洁器，可见电机和电路板",
    imgNote: "示意图（图库照片）",
  },
  "pickup-tailgate-door": {
    title: "皮卡货箱电动卷帘盖",
    sector: "汽车后市场 · 泰国",
    region: "东南亚",
    challenge: "皮卡货箱的电动卷帘盖要一键开合，还要在真实车辆上经受高温、雨水和灰尘。",
    solution: "为自动回卷的卷帘盖开发耐候驱动和控制：三段启停、开合幅度自由调节，尾门电动锁用原车钥匙遥控，防水在设计阶段就考虑进去。",
    outcome: "防水测试结果将在客户授权后公开。",
    photo: "装在皮卡货箱上的卷帘机构；淋水测试",
    imgNote: "示意图（图库照片）",
  },
  "voting-keypad": {
    title: "投票答题器",
    sector: "电子产品",
    region: "全球市场",
    challenge: "一款从第一天起就要让电子、外壳和软件协同工作的设备。",
    solution: "电子、结构和软件在同一个项目里，由同一支工程团队开发。",
    outcome: "项目详情将在客户授权后公开。",
    photo: "答题器套装与接收器；电路板特写",
  },
};
export const stepsZh: typeof steps = [
  { t: "项目启动", time: "约 1 周出评估", d: "商业沟通和产品沟通后，工程与供应链团队评审可行性，给出清晰方案：资料齐全直接报价，资料不全给出带里程碑、一次报清的开发方案。" },
  { t: "产品开发", time: "约 2 个月出样机", d: "工业设计、结构设计、电机与驱动、电子设计；交付电机样品、驱动板和可运行的整机样机，并用 DFM 文件验证。" },
  { t: "模具开发", time: "DFM · T1 · 试产", d: "DFM 和模流分析、精密钢模、首次试模（T1）和小批量试产，验证组装、品质和性能。" },
  { t: "批量生产", time: "按单价报价", d: "产前样确认、书面品质标准、全程 QA/QC、关键部件来料检验。产品使用您的品牌。" },
  { t: "物流交付", time: "EXW · FOB · DDP · DDU", d: "包装与合规、货运和清关，可选美国、欧洲、亚洲的第三方海外仓。" },
  { t: "长期合作", time: "返单", d: "节假日和春节前提前提醒，可灵活拆分批次；做您的长期伙伴，而不是一次性供应商。" },
];
export function getCases(lang: Lang): Case[] {
  return lang === "zh" ? cases.map((c) => ({ ...c, ...(casesZh[c.slug] || {}) })) : cases;
}
export function getSteps(lang: Lang) {
  return lang === "zh" && stepsZh.length ? stepsZh : steps;
}
