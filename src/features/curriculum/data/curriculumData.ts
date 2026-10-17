export interface CurriculumSection {
  id: string;
  title: string;
  subtitle: string;
  desc: string;
  tags: string[];
  categoryText: string;
  gradient: string;
  stats: string;
  image: string;
}

export const EE_CURRICULUM_SECTIONS: CurriculumSection[] = [
  {
    id: "academic-notes",
    title: "Comprehensive Academic Notes",
    subtitle: "University Core & Semester Syllabus",
    desc: "Complete hand-written & digital notes for all semesters covering Electric Circuit Theory, Signals & Systems, Power Systems I & II, Electrical Machines, and Modern Control Engineering. Formatted with highlighted derivations, circuit diagrams, and numerical exam tips.",
    tags: ["Circuit Theory", "Control Systems", "Machines", "Power Electronics"],
    categoryText: "B.Tech / Diploma Syllabus",
    gradient: "from-purple-900/60 via-violet-950/40 to-black",
    stats: "8 Semesters • 48 Subjects",
    image: "/ee_circuit_pcb.jpg",
  },
  {
    id: "gate-notes",
    title: "GATE & ESE Master Notes",
    subtitle: "High-Yield Strategy & Handbooks",
    desc: "Engineered specifically for GATE EE and ESE aspirants. Includes short-cut formula handbooks, previous 25-year question trend charts, chapter-wise weightage matrices, and dedicated micro-notes for tricky topics like transient analysis and state-space equations.",
    tags: ["High Weightage", "Formula Compendium", "PYQ Maps", "Rank Booster"],
    categoryText: "GATE / ESE Exam Preparation",
    gradient: "from-fuchsia-950/50 via-purple-950/40 to-black",
    stats: "25+ Yrs PYQs • 100% Syllabus",
    image: "/ee_power_grid.jpg",
  },
  {
    id: "project-suite",
    title: "Project Ideas & Complete Guide",
    subtitle: "Hardware Schematics & Simulation Files",
    desc: "From smart grid EV charging algorithms and IoT microgrids to solar MPPT inverter designs and brushless DC motor controllers. Access complete bill-of-materials, Proteus & MATLAB Simulink models, firmware code, and pre-formatted project report documentation.",
    tags: ["MATLAB / Simulink", "Proteus", "IoT & Microgrid", "BOM & Code"],
    categoryText: "Minor & Major Projects",
    gradient: "from-violet-950/60 via-indigo-950/40 to-black",
    stats: "150+ Verified Projects",
    image: "/ee_circuit_pcb.jpg",
  },
  {
    id: "lab-ecosystem",
    title: "Practice Your Labs & Complete Lab Reports",
    subtitle: "Virtual Simulations & Manuals",
    desc: "Virtual lab setups allowing students to simulate transformer open/short circuit tests, alternator synchronisation, and oscilloscope measurements before hitting the physical bench. Includes ready-to-reference observation tables, graph plots, and error calculation methods.",
    tags: ["Virtual Simulators", "Transformer OC/SC", "Alternator Sync", "Graph Plots"],
    categoryText: "Practical Lab Manuals",
    gradient: "from-purple-950/60 via-fuchsia-950/40 to-black",
    stats: "30+ Lab Manuals & Simulators",
    image: "/ee_machine_lab.jpg",
  },
  {
    id: "exam-revision",
    title: "Exam Notes & Practice Sets Solution",
    subtitle: "Step-by-Step Numerical Solutions",
    desc: "Last-minute survival cheat sheets, critical derivation lists, and step-by-step solved question banks for top textbooks like Alexander & Sadiku, Nagrath & Kothari, and B.L. Theraja. Master tough numerical problems with annotated calculation steps.",
    tags: ["Step-by-Step Solved", "Sadiku & Kothari", "Derivation Lists", "Cheat Sheets"],
    categoryText: "Revision & Solutions",
    gradient: "from-violet-950/50 via-purple-900/30 to-black",
    stats: "500+ Solved Numericals",
    image: "/ee_circuit_pcb.jpg",
  },
  {
    id: "viva-quiz",
    title: "Weekly Quizzes & Viva Voce Masterclass",
    subtitle: "Oral Exam Prep & Competitive Tests",
    desc: "Over 500+ frequently tested viva questions curated from university external examiners with clear conceptual justifications. Boost your retention with weekly timed leaderboard quizzes covering core power electronics, electrical safety, and machines.",
    tags: ["Top 50 Viva Q&A", "External Examiner Blueprints", "Leaderboard Quiz", "Speed Tests"],
    categoryText: "Live Tests & Viva Prep",
    gradient: "from-fuchsia-950/60 via-purple-950/50 to-black",
    stats: "Weekly Leaderboards • 500+ Q&As",
    image: "/ee_machine_lab.jpg",
  },
];

export const PHOTO_GALLERY = [
  {
    title: "High Voltage & Heavy Machines Testing Lab",
    caption: "Synchronous machines, alternator testing benches and transformer load banks.",
    image: "/ee_machine_lab.jpg",
    category: "Physical Machinery & Workbenches",
    tag: "Machines Lab",
  },
  {
    title: "Microcontroller & Embedded Power PCB Bench",
    caption: "Multi-layer high-density PCB prototyping for brushless DC motors and DSP controllers.",
    image: "/ee_circuit_pcb.jpg",
    category: "Hardware & PCB Fabrication",
    tag: "Embedded Systems",
  },
  {
    title: "Smart Grid & Renewable Substation Control",
    caption: "Real-time telemetry, transmission tower load balancing and solar inverter grids.",
    image: "/ee_power_grid.jpg",
    category: "Grid & Renewable Energy",
    tag: "Power Systems",
  },
];
