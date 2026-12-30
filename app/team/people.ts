import { type Affiliation, debraWilliamsBio } from "../content";

type Member = { name: string; photo: string; affiliations: Affiliation[]; bio: string[] };

export const leaders: Member[] = [
  {
    name: "Damara Gutnick, MD",
    photo: "damara-gutnick.jpg",
    affiliations: [
      { place: "Montefiore Medical Center", role: "Senior Director, Office of Community and Population Health" },
      { place: "Albert Einstein College of Medicine", role: "Professor" },
    ],
    bio: [
      "Dr. Damara Gutnick is a change agent passionate about providing high-quality, person-centered care delivered in a way that addresses what matters most to each person. As one of the co-creators of the BRAID model, and a Senior Director in the Montefiore Office of Community and Population Health, Dr. Gutnick recognizes that community trust needs to be earned and nurtured over time. She is committed to building infrastructure to support ongoing community input and coproduction of action-oriented programs and research with the Bronx community. Dr. Gutnick is also a Professor at the Albert Einstein College of Medicine, a member of the Motivational Interviewing Network of Trainers (MINT) and an international champion of the “What Matters to You” Movement.",
    ],
  },
  {
    name: "Debra A. Williams, EdD, MS",
    photo: "debra-williams.jpg",
    affiliations: [
      { place: "Montefiore Medical Center", role: "Senior Project Manager, Office of Community and Population Health" },
    ],
    bio: debraWilliamsBio,
  },
];

export const facilitators: Member[] = [
  {
    name: "Caroline Davis Joseph",
    photo: "caroline-davis-joseph.jpg",
    affiliations: [
      { place: "COMPASSION", role: "CEO, Founder" },
      { place: "Lehman College", role: "Professor, CIHE Program Coordinator" },
    ],
    bio: [
      "Caroline Davis Joseph is a Community Engagement Expert, working with and in non-profit organizations for over 20 years. Caroline is the CEO and Founder of Compassion, as well as a CUNY Professor at CUNY School of Medicine at City College, Lehman College’s Health Equity Administration and Technology (HEAT) and College NOW departments. She also holds the position of Program Coordinator for CUNY Institute for Health Equity (CIHE) at Lehman College. Since 2022, Caroline has had the pleasure to be a BRAID Facilitator for the CVC and SOL projects. She also has assisted with the BRAID recruitment of community experts.",
    ],
  },
  {
    name: "Nereyda D. Franco, PMH",
    photo: "nereyda-franco.jpg",
    affiliations: [
      { place: "Montefiore Office of Community and Population Health", role: "Senior Health Educator" },
    ],
    bio: [
      "Ms. Franco is a Master Certified Health Education Specialist (MCHES) with over 15 years of experience in clinical settings. As a Senior Health Educator for Montefiore Medical Systems, Ms. Franco provides individual and group education to patients on a variety of health conditions with a focus on disease prevention and management. The focus of her work is often on behavior modification for disease management, which is something she is passionate about. She thinks people really thrive when they feel understood not from the point of their health condition, but rather as the complete individual in his or her context. Lasting and often permanent behavioral change happens when people develop trust in their own abilities, feel supported through the process of skill learning and are afforded access to needed resources. Ms. Franco strives to provide each one of her patients with that opportunity.",
    ],
  },
];

const einstein = "Albert Einstein College of Medicine";

// Photos live at /images/team/first-last.jpg.
export const students = [
  { name: "Sarah Jacobs", school: einstein, year: "MD Class of 2025" },
  { name: "Nancy Yone", school: einstein, year: "MD Class of 2025" },
  { name: "Sarah McNeilly", school: einstein, year: "MD Class of 2025" },
  { name: "Phillip Chen", school: einstein, year: "MD Class of 2025" },
  { name: "Saba Saidi", school: einstein, year: "MD Class of 2027" },
  { name: "Sanjana Boyapalli", school: einstein, year: "MD Class of 2028" },
  { name: "Rachel Sklar", school: einstein, year: "MD Class of 2028" },
  { name: "Noah Jacobs", school: einstein, year: "MSTP Class of 2032" },
  { name: "Katherine Wang", school: einstein, year: "MD Class of 2028" },
  { name: "Shubarna Akhter", school: einstein, year: "MD Class of 2026" },
  { name: "Andrew Peck", school: einstein, year: "MD Class of 2026" },
  { name: "Christa Farris", school: "Quinnipiac University", year: "Class of 2025" },
  { name: "James Campanella", school: einstein, year: "Class of 2028" },
  { name: "Caroline Gutierrez", school: "CUNY Hunter College", year: "Class of 2024" },
  { name: "Sofia Caballero", school: "Oberlin College", year: "Class of 2027" },
];
