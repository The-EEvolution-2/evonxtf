export interface Review {
  id: string;
  name: string;
  role: string;
  college: string;
  avatar: string;
  rating: number;
  badge: string;
  comment: string;
}

export const REVIEWS_DATA: Review[] = [
  {
    id: "rev-1",
    name: "Arjun Sharma",
    role: "GATE EE Ranker (AIR 47)",
    college: "IIT Bombay Alum",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    rating: 5,
    badge: "GATE Rank Booster",
    comment:
      "The formula compendium and transient state-space notes were an absolute lifesaver. Crisp derivations without fluff saved me 100+ revision hours before the exam.",
  },
  {
    id: "rev-2",
    name: "Pooja Deshmukh",
    role: "Power Systems Engineer",
    college: "NIT Trichy",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
    rating: 5,
    badge: "Lab Simulation Fan",
    comment:
      "Virtual alternator synchronization and transformer OC/SC observation tables matched our actual university lab setups 1:1. Scored 10/10 in my practical vivas!",
  },
  {
    id: "rev-3",
    name: "Rohan Varma",
    role: "B.Tech Final Year Student",
    college: "DTU Delhi",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    rating: 5,
    badge: "Project Kit User",
    comment:
      "Used the MPPT Solar Charge Controller Simulink model and BOM for our capstone project. External evaluator was blown away by the clarity of the report.",
  },
  {
    id: "rev-4",
    name: "Sneha Nair",
    role: "M.Tech Control Systems",
    college: "IISc Bangalore",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    rating: 5,
    badge: "Verified Member",
    comment:
      "EEVOLUTION 2.0 has raised the bar for online engineering study material. The dark mode aesthetics combined with verified numerical solutions make studying addictive.",
  },
];
