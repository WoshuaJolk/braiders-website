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
  {
    name: "Krystine Ferreira, MS",
    photo: "krystine-ferreira-portrait.webp",
    affiliations: [
      { place: "", role: "Community Health Liaison" },
    ],
    bio: [],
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
    name: "Nereyda D. Franco, MPH",
    photo: "nereyda-franco-portrait.webp",
    affiliations: [
      { place: "Montefiore Office of Community and Population Health", role: "Senior Health Educator" },
    ],
    bio: [
      "Ms. Franco is a Master Certified Health Education Specialist (MCHES) with over 15 years of experience in clinical settings. As a Senior Health Educator for Montefiore Medical Systems, Ms. Franco provides individual and group education to patients on a variety of health conditions with a focus on disease prevention and management. The focus of her work is often on behavior modification for disease management, which is something she is passionate about. She thinks people really thrive when they feel understood not from the point of their health condition, but rather as the complete individual in his or her context. Lasting and often permanent behavioral change happens when people develop trust in their own abilities, feel supported through the process of skill learning and are afforded access to needed resources. Ms. Franco strives to provide each one of her patients with that opportunity.",
    ],
  },
];

const einstein = "Albert Einstein College of Medicine";

// Guest speakers, shown on /experts.
type Expert = Member & { expertise: string };

export const experts: Expert[] = [
  {
    name: "Jason Cohen, MD",
    expertise: "Alzheimer’s Disease, Dementia and Healthy Aging",
    photo: "jason-cohen.jpg",
    affiliations: [{ place: einstein, role: "Assistant Professor of Neurology and Psychiatry" }],
    bio: [
      "Jason Cohen, MD, is an Assistant Professor of Neurology and Psychiatry at Albert Einstein College of Medicine and Montefiore Medical Center in the Bronx, NY. He is based at the Montefiore Center for the Aging Brain, where he is part of a multidisciplinary team working to diagnose and manage cognitive decline in older adults. He is the Site Director for Education, and teaches health professionals and the public about dementia-related topics. He is passionate about working with the community and sharing accurate information to empower patients and caregivers. He is on the Medical Advisory Board for the Lewy Body Dementia Resource Center and collaborates with the Alzheimer's Association. Dr. Cohen's research interests include cognitive decline in Frontotemporal Dementia.",
    ],
  },
  {
    name: "Jessica Zwerling, MD, MS",
    expertise: "Alzheimer’s Disease & Healthy Aging",
    photo: "jessica-zwerling.jpg",
    affiliations: [
      { place: "Montefiore Einstein", role: "Director of the Center of Excellence for Alzheimer’s Disease" },
      { place: einstein, role: "Professor of Neurology and Psychiatry" },
    ],
    bio: [
      "Dr. Zwerling is a Professor in the Saul R. Korey Department of Neurology and a Professor in Psychiatry at the Albert Einstein College of Medicine. She is the Director of the Center of Excellence for Alzheimer’s Disease at Montefiore-Einstein. Dr. Zwerling’s clinical focus is on identifying risk factors for cognitive decline and dementia, as well as factors that promote successful aging. She conducts research on optimizing healthcare delivery systems and promoting health equity, the results of which have been published in numerous peer-reviewed journals. Her pioneered community based organization integrated model of care has been replicated across other health care systems. She is an international expert and serves as an advisor on many panels focused on neurodegenerative disease recognition and management, as well as clinical trials.",
    ],
  },
  {
    name: "Paola Ogando",
    expertise: "Alzheimer's Caregiver Supports and Social Work",
    photo: "paola-ogando.jpg",
    affiliations: [
      { place: "Montefiore Hudson Valley Center of Excellence for Alzheimer’s Disease", role: "Director of Social Work / Lead Social Worker" },
      { place: "JASA", role: "Program Director, Health Services" },
    ],
    bio: [
      "Paola Karina Ogando is the Program Director of Health Services at JASA. Through JASA’s partnership with Montefiore, she also serves as the Director of Social Work / Lead Social Worker at the Montefiore Hudson Valley Center of Excellence for Alzheimer’s Disease (CEAD). In the Health Services Department, Paola helps provide essential services that promote health, prevent disease, and deliver health care to individuals, families, and communities through a primary health care approach.",
      "During her decade-long tenure at JASA, Paola has served in several positions, including Program Director at the Dreiser Older Adult Center in Co-op City, Bronx, and Program Director of the Health Home Program, serving individuals aged 18 and older in Brooklyn and the Bronx.",
    ],
  },
  {
    name: "Sri Raj, PhD, MA",
    expertise: "Genomics",
    photo: "sri-raj.jpg",
    affiliations: [{ place: einstein, role: "Assistant Professor of Genetics" }],
    bio: [
      "Dr. Raj is a population geneticist and anthropologist who is an Assistant Professor in the Department of Genetics at the Albert Einstein College of Medicine. Her research focuses on how genetic and environmental variation contributes to health and disease risks in ethnically diverse humans. She completed an undergraduate degree at the University of Oxford, a PhD at the University of Cambridge, and a postdoctoral fellowship at Cornell University. She joined the faculty at Albert Einstein in 2021.",
      "At Einstein, she has oriented her research towards understanding the genetic diversity of people in the Bronx, and works with Bronx communities to help them understand their own genetic disease risks.",
    ],
  },
  {
    name: "Carmen Isasi, PhD",
    expertise: "Cardiovascular Disease, Diabetes & Aging",
    photo: "carmen-isasi.jpg",
    affiliations: [{ place: einstein, role: "Professor of Epidemiology & Population Health and Pediatrics" }],
    bio: [
      "Carmen Isasi, MD, PhD is Professor of Epidemiology & Population Health and Pediatrics at Albert Einstein College of Medicine, and a lead investigator with the Hispanic Community Health Study/Study of Latinos (HCHS/SOL). Her research focuses on understanding how early life factors and risk factors over the life span influence adult CVD, diabetes, and aging.",
    ],
  },
  {
    name: "Paola Filigrana, PhD",
    expertise: "Brain Health in Latinos",
    photo: "paola-filigrana.jpg",
    affiliations: [{ place: `${einstein}, Department of Epidemiology and Population Health`, role: "Research Assistant Professor" }],
    bio: [
      "Dr. Filigrana studies modifiable risk factors, life-course epidemiology, brain health, and cardiovascular health.",
      "Dr. Filigrana is an epidemiologist interested in understanding how modifiable risk factors across a person’s lifespan influence brain health and cardiovascular health.",
    ],
  },
  {
    name: "Shitij Arora, MD",
    expertise: "Hospital Medicine",
    photo: "shitij-arora.jpg",
    affiliations: [{ place: "Department of Hospital Medicine", role: "Attending Physician" }],
    bio: [],
  },
  {
    name: "Hauchie Pang, MD",
    expertise: "Primary Care, Vaccinations",
    photo: "hauchie-pang.jpg",
    affiliations: [
      { place: "Family Care Center at Montefiore", role: "Assistant Medical Director" },
      { place: "Ambulatory Quality Improvement Curriculum for the Montefiore Internal Medicine Residency Program", role: "Director" },
    ],
    bio: [
      "Hauchie Pang, MD, MPH is Assistant Medical Director of the Family Care Center at Montefiore, Assistant Professor of Medicine at Montefiore Einstein, and Director of the Ambulatory Quality Improvement Curriculum for the Montefiore Internal Medicine Residency Program.",
      "Dr. Pang obtained her Bachelor of Arts in Health and Societies and a Masters of Public Health at the University of Pennsylvania. She then went on to complete her Doctor of Medicine at the Herbert Wertheim College of Medicine at Florida International University. Afterwards, she came to New York, where she completed her Internal Medicine residency at Montefiore Medical Center in New York and also served as Chief Resident.",
      "Her clinical interests include medical education, quality and performance improvement, and creating longitudinal relationships in primary care.",
    ],
  },
];

// Photo filenames are independent of display names and credentials. Use null until a photo is available.
type Student = { name: string; photo: string | null; school: string; year: string; residency?: string };

export const students: Student[] = [
  { name: "Sarah Jacobs, MD", photo: "sarah-jacobs.jpg", school: einstein, year: "MD Class of 2025", residency: "Internal Medicine, Massachusetts General Hospital, Boston, MA" },
  { name: "Nancy Yone, MD", photo: "nancy-yone.jpg", school: einstein, year: "MD Class of 2025", residency: "Internal Medicine, Baylor College of Medicine, Houston, TX" },
  { name: "Sarah McNeilly, MD", photo: "sarah-mcneilly.jpg", school: einstein, year: "MD Class of 2025", residency: "OBGYN, UPMC Magee-Womens Hospital, Pittsburgh, PA" },
  { name: "Phillip Chen, MD", photo: "phillip-chen.jpg", school: einstein, year: "MD Class of 2025", residency: "Primary Care & Social Internal Medicine, Montefiore Medical Center, Bronx, NY" },
  { name: "Saba Saidi", photo: "saba-saidi.jpg", school: einstein, year: "MD Class of 2027" },
  { name: "Sanjana Boyapalli", photo: "sanjana-boyapalli.jpg", school: einstein, year: "MD Class of 2028" },
  { name: "Rachel Sklar", photo: "rachel-sklar.jpg", school: einstein, year: "MD Class of 2028" },
  { name: "Noah Jacobs", photo: "noah-jacobs.jpg", school: einstein, year: "MSTP Class of 2032" },
  { name: "Katherine Wang", photo: "katherine-wang.jpg", school: einstein, year: "MD Class of 2028" },
  { name: "Shubarna Akhter", photo: "shubarna-akhter.jpg", school: einstein, year: "MD Class of 2026" },
  { name: "Christa Farris", photo: "christa-farris.jpg", school: "Quinnipiac University", year: "Class of 2025" },
  { name: "James Campanella", photo: "james-campanella.jpg", school: einstein, year: "Class of 2028" },
  { name: "Caroline Gutierrez", photo: "caroline-gutierrez.jpg", school: "CUNY Hunter College", year: "Class of 2024" },
  { name: "Sofia Caballero", photo: "sofia-caballero.jpg", school: "Oberlin College", year: "Class of 2027" },
  { name: "Maayan Rosenfield", photo: "maayan-rosenfield.png", school: einstein, year: "Class of 2029" },
];
