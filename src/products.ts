// Product families shown on the Components page and the home page.
import { i18n, type Lang } from "./i18n";

// Selected models — sources: 重载关节模组系列.pptx, TCA低压系列伺服电机选型指南2509.pdf,
// 伺服电机选型手册.pdf, 海布里2020 product catalogue, 盘式电机产品目录2026, HG内啮合齿轮泵选型手册. No prices (brand book A1.10).
export type Model = { name: string; tag: string; spec: [string, string][] };
export type Family = { id: string; t: string; short: string; img: string; alt: string; d: string; range: string; points: string[]; models: Model[] };

export function getFamilies(lang: Lang): Family[] {
const { t } = i18n(lang);
const brake = (n: string, b: string) => t(`${n}  (${b} with brake)`, `${n}（带抱闸 ${b}）`);

return [
  {
    id: "joints",
    short: t("Joint modules", "关节模组"),
    t: t("Heavy-duty robot joint modules", "重载机器人关节模组"),
    img: "/motor/joint-exploded.webp",
    alt: t("Trimotics joint module, exploded view", "鼎承关节模组爆炸图"),
    d: t("Motor and reducer in one compact module, built from our legged-robot joint work — for robot legs, arms and other high-torque, low-speed joints.", "电机与减速器集成于一个紧凑模组，源自我们的足式机器人关节开发——适用于机器人腿部、手臂及其他大扭矩、低转速关节。"),
    range: t("40–120 mm stator · 24–72 V · 9–146 N·m output", "定子 40–120 mm · 24–72 V · 输出 9–146 N·m"),
    points: t(["Integrated motor + reducer", "49:1 or 33:1 reduction", "Light: 350 g to 1.6 kg"], ["电机 + 减速器一体化", "减速比 49:1 或 33:1", "轻量：350 g 至 1.6 kg"]),
    models: [
      { name: t("60 Series joint module", "60 系列关节模组"), tag: "24 V · 39 N·m", spec: [
        ["Voltage", "24 V"], ["Stator diameter", "60 mm"], ["Reduction ratio", "49 : 1  /  33 : 1"],
        ["Rated output torque", "39 N·m  /  26 N·m"], ["Output speed", "100 rpm  /  150 rpm"],
        ["Motor rated torque / speed", "0.8 N·m @ 5000 rpm"], ["Weight", "500 g"],
      ]},
      { name: t("120 Series joint module", "120 系列关节模组"), tag: "72 V · 146 N·m", spec: [
        ["Voltage", "72 V"], ["Stator diameter", "120 mm"], ["Reduction ratio", "49 : 1  /  33 : 1"],
        ["Rated output torque", "146 N·m  /  98 N·m"], ["Output speed", "100 rpm  /  150 rpm"],
        ["Motor rated torque / speed", "3 N·m @ 5000 rpm"], ["Weight", "1.6 kg"],
      ]},
    ],
  },
  {
    id: "lv-servo",
    short: t("Low-voltage servo", "低压伺服"),
    t: t("TCA low-voltage servo motors", "TCA 低压伺服电机"),
    img: "/products/tca-family.webp",
    alt: t("Trimotics TCA low-voltage servo motor range", "鼎承 TCA 低压伺服电机系列"),
    d: t("DC servo motors for AGVs, logistics robots and collaborative robots: high power density, strong overload capacity, very low torque ripple and smooth low-speed motion.", "面向 AGV、物流机器人和协作机器人的直流伺服电机：功率密度高、过载能力强、转矩波动极小，低速运行平稳。"),
    range: t("40–130 mm flange · DC 24 / 48 V · 50 W – 3 kW · frameless versions available", "法兰 40–130 mm · DC 24 / 48 V · 50 W – 3 kW · 可提供无框版本"),
    points: t(["IP65 (IP67 on request)", "Class F insulation, 10 poles", "Compact, gearbox-ready design"], ["IP65（可按需 IP67）", "F 级绝缘，10 极", "结构紧凑，便于直接配减速机"]),
    models: [
      { name: "TCA060-01330BM2-01BA0", tag: "400 W · DC 48 V", spec: [
        ["Rated power", "400 W"], ["Voltage", "DC 48 V"], ["Rated / peak torque", "1.27 / 3.81 N·m"],
        ["Rated / max speed", "3000 / 3600 rpm"], ["Rated current", "11.4 A"], ["Flange", "60 × 60 mm"],
        ["Length", brake("91.8 mm", "120.8 mm")], ["Weight", brake("1.32 kg", "1.62 kg")],
      ]},
      { name: "TCA130-14320BM2-01B00", tag: "3 kW · DC 48 V", spec: [
        ["Rated power", "3000 W"], ["Voltage", "DC 48 V"], ["Rated / peak torque", "14.3 / 42.9 N·m"],
        ["Rated / max speed", "2000 / 2500 rpm"], ["Rated current", "80 A"], ["Flange", "130 mm"],
        ["Length", brake("210 mm", "239 mm")], ["Weight", brake("10.5 kg", "12.8 kg")],
      ]},
    ],
  },
  {
    id: "ac-servo",
    short: t("AC servo", "交流伺服"),
    t: t("AC servo motors (SFM series)", "交流伺服电机（SFM 系列）"),
    img: "/products/ac-servo-130.webp",
    alt: t("Trimotics 130 series AC servo motor", "鼎承 130 系列交流伺服电机"),
    d: t("Three-phase AC permanent-magnet servo motors for automation equipment, machine tools and general industrial motion, paired with our servo drives.", "三相交流永磁伺服电机，适用于自动化设备、机床和通用工业运动控制，可与我们的伺服驱动器配套。"),
    range: t("40–260 mm flange · AC 220 V / 380 V drive input", "法兰 40–260 mm · 驱动器输入 AC 220 V / 380 V"),
    points: t(["2500-line incremental or 17-bit absolute encoder", "IP65, Class F insulation", "Brake and oil-seal options"], ["2500 线增量式或 17 位绝对值编码器", "IP65，F 级绝缘", "可选抱闸和油封"]),
    models: [
      { name: "80SFM-02430-2EA2", tag: "750 W · AC 220 V", spec: [
        ["Rated power", "0.75 kW"], ["Drive input", "AC 220 V"], ["Rated / peak torque", "2.39 / 7.1 N·m"],
        ["Rated speed", "3000 rpm"], ["Rated current", "3 A"], ["Flange", "80 mm"],
        ["Length", brake("151 mm", "193 mm")], ["Weight", "2.9 kg"],
      ]},
      { name: "130SFM-10015-2EA2", tag: "1.5 kW · AC 220 V", spec: [
        ["Rated power", "1.5 kW"], ["Drive input", "AC 220 V"], ["Rated / peak torque", "10 / 25 N·m"],
        ["Rated speed", "1500 rpm"], ["Rated current", "6 A"], ["Flange", "130 mm"],
        ["Encoder", t("2500-line incr. / 17-bit abs.", "2500 线增量 / 17 位绝对值")], ["Weight", "10.2 kg"],
      ]},
    ],
  },
  {
    id: "disc-spindle",
    short: t("Disc spindle", "盘式主轴"),
    t: t("CTD disc spindle motors", "CTD 盘式主轴电机"),
    img: "/products/disc-motor.webp",
    alt: t("Trimotics CTD disc spindle motor", "鼎承 CTD 盘式主轴电机"),
    d: t("Flat, rear-mounted permanent-magnet spindle motors for machine tools: a direct drive that fits existing mechanical spindles without changing their dimensions — no bearings, fan or transmission parts to wear out.", "扁平、后置安装的机床永磁主轴电机：直驱方案，可直接匹配现有机械主轴，无需改动尺寸——没有轴承、风扇或传动件等易损部件。"),
    range: t("CTD4 / CTD5 frames · 4.2–11 kW · 17–52 N·m · 380 VAC (220 VAC custom)", "CTD4 / CTD5 机座 · 4.2–11 kW · 17–52 N·m · 380 VAC（220 VAC 可定制）"),
    points: t(["Water-cooled, S1 duty; IP54 once mounted", "Hollow shaft, KTY84 thermal sensor as standard", "Square-wave, sin/cos or absolute encoder"], ["水冷，S1 工作制；安装后达 IP54", "空心轴，标配 KTY84 温度传感器", "可选方波、sin/cos 或绝对值编码器"]),
    models: [
      { name: "CTD4-M1703080H", tag: "5.5 kW · 17 N·m", spec: [
        ["Rated power", "5.5 kW"], ["Voltage", "380 VAC"], ["Rated / peak torque", "17 / 38 N·m"],
        ["Rated / max speed", "3000 / 8000 rpm"], ["Rated / peak current", "16 / 36 A"], ["Torque constant", "1.06 N·m/A"],
        ["Rotor inertia", "17.6 × 10⁻³ kg·m²"], ["Cooling", t("Water", "水冷")],
      ]},
      { name: "CTD5-M3503060H", tag: "11 kW · 35 N·m", spec: [
        ["Rated power", "11 kW"], ["Voltage", "380 VAC"], ["Rated / peak torque", "35 / 70 N·m"],
        ["Rated / max speed", "3000 / 6000 rpm"], ["Rated / peak current", "26.8 / 73.1 A"], ["Torque constant", "1.31 N·m/A"],
        ["Rotor inertia", "25.7 × 10⁻³ kg·m²"], ["Cooling", t("Water", "水冷")],
      ]},
    ],
  },
  {
    id: "stepper",
    short: t("Stepper", "步进电机"),
    t: t("Two-phase hybrid stepper motors", "两相混合式步进电机"),
    img: "/products/stepper-57.webp",
    alt: t("Trimotics 57 mm two-phase hybrid stepper motor", "鼎承 57 mm 两相混合式步进电机"),
    d: t("Two-phase hybrid stepper motors with matching stepper drives, for 3D printing, packaging, security, medical, smart-home, textile and communication equipment.", "两相混合式步进电机及配套步进驱动器，适用于 3D 打印、包装、安防、医疗、智能家居、纺织和通信设备。"),
    range: t("42 / 57 / 60 / 86 mm frames · 1.8° step angle", "机座 42 / 57 / 60 / 86 mm · 步距角 1.8°"),
    points: t(["Step accuracy 5%, temperature rise ≤ 80 K", "Class B insulation", "Custom versions on request"], ["步距精度 5%，温升 ≤ 80 K", "B 级绝缘", "可按需定制"]),
    models: [
      { name: "572F78  (57 mm)", tag: "2.2 N·m · 4.0 A", spec: [
        ["Holding torque", "2.2 N·m"], ["Step angle", "1.8°"], ["Rated current", t("4.0 A / phase", "4.0 A / 相")],
        ["Motor length", "76 mm"], ["Shaft", t("Ø 8 mm, D-cut", "Ø 8 mm，D 型切口")], ["Weight", "1.11 kg"],
        ["Matching drive", "YKE2405MH / 2D45M"], ["57 mm series range", "0.9 – 3.0 N·m"],
      ]},
      { name: "862F118  (86 mm)", tag: "8.5 N·m · 6.0 A", spec: [
        ["Holding torque", "8.5 N·m"], ["Step angle", "1.8°"], ["Rated current", t("6.0 A / phase", "6.0 A / 相")],
        ["Motor length", "118 mm"], ["Shaft", t("Ø 14 mm, keyed", "Ø 14 mm，带键槽")], ["Weight", "3.78 kg"],
        ["Matching drive", "2D68MH"], ["86 mm series range", "4.5 – 12.2 N·m"],
      ]},
    ],
  },
  {
    id: "gear-pump",
    short: t("Gear pumps", "齿轮泵"),
    t: t("HG internal gear pumps", "HG 内啮合齿轮泵"),
    img: "/products/gear-pump.webp",
    alt: t("Trimotics HG series internal gear pump", "鼎承 HG 系列内啮合齿轮泵"),
    d: t("Internal gear pumps designed for servo variable-speed hydraulic drives — for injection molding, shoe-making and die-casting machines, forklifts and other energy-saving hydraulic systems.", "专为伺服变速液压驱动设计的内啮合齿轮泵——适用于注塑机、制鞋机、压铸机、叉车及其他节能液压系统。"),
    range: t("HG0 / HG1 / HG2 · 8–180 cm³/r · up to 350 bar · 200–3000 rpm", "HG0 / HG1 / HG2 · 8–180 cm³/r · 最高 350 bar · 200–3000 rpm"),
    points: t(["Axial and radial pressure compensation", "Very low flow and pressure pulsation, low noise", "Tandem pumps available"], ["轴向与径向压力补偿", "流量和压力脉动极小，噪音低", "可提供双联泵"]),
    models: [
      { name: "HG0-16", tag: "16 cm³/r · 315 bar", spec: [
        ["Displacement", "16.0 cm³/r"], ["Rated pressure", "31.5 MPa (315 bar)"], ["Peak pressure (10 s)", "35 MPa (350 bar)"],
        ["Speed range", "600 – 3000 rpm"], ["Weight", "5.2 kg"], ["HG0 sizes", "8 – 25"],
      ]},
      { name: "HG2-100", tag: "100 cm³/r · 315 bar", spec: [
        ["Displacement", "100.2 cm³/r"], ["Rated pressure", "31.5 MPa (315 bar)"], ["Peak pressure (10 s)", "35 MPa (350 bar)"],
        ["Speed range", "200 – 3000 rpm"], ["Weight", "45.5 kg"], ["HG2 sizes", "63 – 180"],
      ]},
    ],
  },
];
}
