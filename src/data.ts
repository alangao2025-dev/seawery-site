// Content sources: Brand Book v1.0 (SEAWERY), 营销组合方案 2.1–3.1, 会议纪要 2026-11-21.
// Cases: real completed projects, NOT yet authorized by clients — no client names, no photos, no results until approval.
export const cases = [
  {
    slug: "robot-joint-module",
    title: "Joint module for a legged robot",
    sector: "Robotics",
    region: "North America · Korea",
    challenge: "A robot-dog team needed compact joints with high torque density — and fast iteration between design rounds.",
    solution: "Motor, reduction, drive and housing developed as one module by one team, so each revision did not wait on three suppliers.",
    outcome: "Torque, backlash and test data will be published after client approval.",
    photo: "Joint module on the test bench, torque readout visible",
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
  },
  {
    slug: "pickup-tailgate-door",
    title: "Sliding door for pickup truck beds",
    sector: "Vehicle aftermarket · Thailand",
    region: "Southeast Asia",
    challenge: "An outdoor electric actuator had to survive heat, rain and dust on real vehicles.",
    solution: "Weather-ready drive and control for a powered sliding mechanism, with waterproofing designed in.",
    outcome: "Waterproof test results will be published after client approval.",
    photo: "Door mechanism mounted on a pickup bed; spray test",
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
  { t: "Tell us what it’s for", time: "Reply in ~1 working day", d: "Fill in the brief: what product, what the moving part must do, stage, quantity, timeline. Ask for an NDA first if you like." },
  { t: "Feasibility review", time: "About 1 week", d: "After a video call, our engineers send a short review: concept sketch, motor and drive selection, timeline and a cost range." },
  { t: "Development contract", time: "NDA + contract", d: "One contract for the whole machine. Development fee paid by milestones (typically 30 / 40 / 30). Your IP stays yours." },
  { t: "Prototype & test", time: "Typically ~2 months", d: "Structure, motor and transmission, drive and control, software. Video progress call every two weeks; testing done in Shenzhen." },
  { t: "Volume production", time: "Priced per unit", d: "Whole machines, modules or parts in volume, with first-article and outgoing inspection. The product carries your brand." },
];
