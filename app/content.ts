export const introduction =
  "BRAID is your partner in creating a healthier Bronx and bringing together neighbors, friends, and family to learn, share, and grow in health collectively.";

export const email = "braidprojectinfo@gmail.com";
export const phone = { label: "718-920-4321", url: "tel:+17189204321" };
export const address = {
  label: "111 East 210th Street, Bronx, NY 10467",
  url: "https://maps.google.com/?q=111+East+210th+Street+Bronx+NY+10467",
};

export type Affiliation = { place: string; role: string };

export type Braider = {
  id: string;
  name: string;
  credentials?: string;
  photo?: string;
  /** The utm_source this person's links carried on the original Framer site. */
  source: string;
  /** Unlisted BRAIDers have a working page to share from, but it isn't linked, indexed or in the sitemap. */
  listed: boolean;
  affiliations: Affiliation[];
  bio: string[];
  resources: string[];
};

const clinicalTrials = ["inclusion", "research", "irb", "belmont", "trials"];
const vaping = ["inclusion", "vape", "ahaecig"];

export const debraWilliamsBio = [
  "Debra A. Williams joined the Office of Community and Population Health at Montefiore Medical Center during 2021, with more than 35 years of progressive health care leadership experience across inpatient and ambulatory care settings. Debra received her Doctoral Degree, Master of Arts and Sciences in Education and Behavioral Studies at Columbia University, Teachers College. She has extensive experience with grants management, program implementation, assessments and auditing.",
];

const populationHealth = "Montefiore Office of Community & Population Health";

// Listed BRAIDers appear in this order on /braiders.
export const braiders: Braider[] = [
  {
    id: "bs004",
    name: "Bishop Granville A. Senior",
    credentials: "MDiv",
    photo: "granville-senior.jpg",
    source: "bs0004",
    listed: true,
    affiliations: [
      { place: "United Church of Jesus Christ", role: "Senior Pastor/Bishop" },
      { place: "Third Episcopal Diocese of United Church of Jesus Christ, International", role: "Diocesan Bishop" },
    ],
    bio: [
      "Bishop Granville A. Senior is the Sr. Pastor of United Church of Jesus Christ, Bronx, New York, and Diocesan Bishop of the Third Episcopal Diocese of United Church of Jesus Christ, International. He began his career on the island of Jamaica as a teacher and continued his education in the United States, earning degrees in Business Administration and Accounting. In 2016, he graduated with a Master of Divinity Degree, majoring in Urban Theology.",
      "In 1983, Bishop Senior joined the New York State Attorney General’s Medicaid Fraud Control Unit as an Auditor/Investigator, retiring in 2014 after a distinguished 31-year career. He also served as an adjunct lecturer of accounting at City University of New York, Bronx Community College from 1990-1994. Bishop Senior is a visionary, community-oriented leader who embraces holistic ministry and is dedicated to serving both God and his community. Bishop Senior is married to Paulette Senior, and they are the proud parents of two wonderful children, Steve and Patrice, and grandchild, Preston.",
    ],
    resources: clinicalTrials,
  },
  {
    id: "ip001",
    name: "Reverend Ingrid Peart",
    photo: "ingrid-peart.png",
    source: "ipeart",
    listed: true,
    affiliations: [
      { place: "New Testament Temple Church of God (NTT)", role: "Ordained and Licensed Minister, Health Navigator" },
    ],
    bio: [
      "Rev. Ingrid Peart is a servant of God who is purposeful and intentional in all her endeavors. She is an Ordained and Licensed Minister with the New York State Church of God, as well as a Chaplain licensed through LACA in the state of New York. She studied Public Health at Columbia University and is currently a health navigator working with United Way.",
      "Ingrid is a devout wife to Bishop Paul Peart and has four beautiful children. Rev. Ingrid and her husband have been senior pastors for nearly 30 years at New Testament Temple Church of God (NTT) in the Bronx, NY. Prior to serving at NTT in 1994, she ministered at Bronxwood International Church of God in 1991-1993.",
    ],
    resources: clinicalTrials,
  },
  {
    id: "jd003",
    name: "Jasmine Davila",
    photo: "jasmine-davila.png",
    source: "jdavila",
    listed: true,
    affiliations: [
      { place: populationHealth, role: "Project Associate" },
      { place: "Community", role: "Pastor" },
    ],
    bio: [
      "Jasmine Davila is a Project Associate at The Office of Community and Population Health. She has been working in the healthcare industry for over 12 years now and has had the privilege to work side by side in many projects over the years, like the healthy drink initiative, community health needs assessment, etc. Jasmine also works as a pastor in her community, helping smaller churches and food pantries. From delivering food to delivering sermons, Jasmine has approached helping her community in a holistic way.",
      "Jasmine became involved with the BRAID initiative, Bridging Research, Accurate Information and Dialogue. This initiative was designed to bring clinicians, researchers and community members together to have open discussions regarding health. Bridging faith and science as we holistically meet the community needs.",
    ],
    resources: clinicalTrials,
  },
  {
    id: "ct002",
    name: "Carlos Tejeda",
    photo: "carlos-tejeda.png",
    source: "ctejada",
    listed: true,
    affiliations: [{ place: populationHealth, role: "Community Health Specialist" }],
    bio: [
      "Carlos Tejeda is a Community Health Specialist in the Office of Community & Population Health at Montefiore Health System. He began working at Our Lady of Mercy Medical Center in 1994 until 2008, when it transformed into the Wakefield Campus of Montefiore Health System. At Our Lady of Mercy, he was the coordinator of the community outreach programs, focusing on increasing health literacy on issues of most prevalent health problems in our community of the Bronx, including hypertension, diabetes, obesity, and HIV. In his current role, Mr. Tejeda coordinates community health education programming in collaboration with clinicians and local community-based organizations.",
      "Mr. Tejeda has collaborated with numerous local, regional, and national foundations such as The Arthritis Foundation, the Congressional Glaucoma Foundation, the Hispanic Federation, Pastoral Migratoria Chicago, Pastoral Migratoria New York, etc. with the goal of increasing health literacy for Bronx residents. He is also a member of Pastoral Migratoria, a group founded in the Catholic Archdiocese Church. Within the Bronx, Mr. Tejeda has been recognized by various faith-based and community-based organizations such as Bronx Community Health Network, The North Bronx S.D.A Church, RAIN-Regional Aid for Interim Needs; the Parent Association of Grant Avenue Elementary School for his dedication to community health education.",
      "In his years of service to Montefiore, Mr. Tejeda feels lucky to be where he is and to have worked with some of the most dedicated people in the field of healthcare and community engagement. He still feels that there is more work to be done in the community, and after 28 years of experience, he knows better days are ahead.",
    ],
    resources: clinicalTrials,
  },
  {
    id: "tf005",
    name: "Tomara Dolores Forest",
    credentials: "CPW",
    photo: "tomara-forest.jpg",
    source: "tf0005",
    listed: true,
    affiliations: [
      { place: "Love is the Cure", role: "CEO and Founder" },
      { place: "NYS Peer Worker Certification Program", role: "Review Board Member" },
    ],
    bio: [
      "Tomara Dolores Forest is a Courageous Connected Powerful Woman, a Certified Peer Worker (CPW) and currently serves on the Review Board of the NYS Peer Worker Certification Program. She is the CEO and Founder of Love is the Cure.",
      "Ms. Forest has created campaigns to raise awareness, facilitated workshops to educate and transform individuals, communities, and organizations. With a focus on HIV, Mental Health and Inspiring Overall Wellness, her organization aims to bring forth healing, awareness, health education, and Soul Care.",
    ],
    resources: clinicalTrials,
  },
  {
    id: "sf006",
    name: "Sybil Francis",
    photo: "sybil-francis.jpg",
    source: "sf0006",
    listed: true,
    affiliations: [],
    // Framer says “Coming soon”.
    bio: [],
    resources: clinicalTrials,
  },
  {
    // Introduced on /team rather than among the BRAIDers.
    id: "dw000",
    name: "Debra Williams",
    credentials: "EdD",
    photo: "debra-williams.jpg",
    source: "dwilliams",
    listed: false,
    affiliations: [
      { place: "Montefiore Medical Center", role: "Senior Project Manager, Office of Community and Population Health" },
    ],
    bio: debraWilliamsBio,
    resources: clinicalTrials,
  },
  {
    id: "kx007",
    name: "Karina Xie",
    source: "kx0007",
    listed: false,
    affiliations: [],
    bio: [],
    resources: [...vaping, "research", "irb", "belmont"],
  },
  { id: "jd008", name: "Jaciara De Souza", source: "jd0008", listed: false, affiliations: [], bio: [], resources: vaping },
  { id: "dv009", name: "Daniella Valle-Ramos", source: "dv0009", listed: false, affiliations: [], bio: [], resources: vaping },
  { id: "fa010", name: "Fariha Ahmed", source: "fa0010", listed: false, affiliations: [], bio: [], resources: vaping },
  { id: "sr011", name: "Smeily Rodriguez", source: "sr0011", listed: false, affiliations: [], bio: [], resources: vaping },
  { id: "nf012", name: "Nereyda Franco", source: "nf0012", listed: false, affiliations: [], bio: [], resources: ["dementiarisk"] },
];

export const listedBraiders = braiders.filter(({ listed }) => listed);

// Community experts introduced in the directory before personalized resources are assigned.
type DirectoryBraider = Pick<Braider, "name" | "credentials" | "affiliations" | "bio"> & { photo: string };

const communityExpertAffiliations: Affiliation[] = [
  { place: "", role: "BRAID Community Expert" },
];

const caregiverExpertAffiliations: Affiliation[] = [
  { place: "", role: "BRAID Community Expert · Alzheimer’s Caregiver" },
];

export const directoryOnlyBraiders: DirectoryBraider[] = [
  {
    name: "Bart Bailey",
    credentials: "MBA",
    photo: "bart-bailey-headshot.webp",
    affiliations: caregiverExpertAffiliations,
    bio: [
      "Bart Bailey is the COO of Courage to Care Consultancy, a certified leadership coach and author of It’s in Our Bones. More than 25 years in business operations inform his work on inclusive workplaces, emotional intelligence and authentic leadership.",
      "His family’s experience caring for his mother with Alzheimer’s disease has deepened his dedication to equity, empathy and open conversations about aging and caregiving.",
    ],
  },
  {
    name: "Cándida A. Bidó",
    credentials: "MPH",
    photo: "candida-bido-centered.webp",
    affiliations: caregiverExpertAffiliations,
    bio: [
      "Cándida A. Bidó, MPH, is a dedicated community advocate and resident of the Town of Crawford in Orange County, New York. Through volunteerism, advocacy, and community engagement, she works to amplify the voices of Spanish-speaking residents in Orange County and Latino communities across the United States. Her work reflects a longstanding commitment to equity, inclusion, community empowerment, and reducing structural barriers that affect communities.",
      "Before retiring, Cándida A. Bidó served for 23 years as an Administrative Community Relations Specialist with the New York City Department of Health and Mental Hygiene. During her career, she supported emergency response efforts through the Office of Emergency Preparedness and Response and Incident Command Center. She continues to advocate for communities to be represented, respected, and valued as meaningful stakeholders and partners.",
      "For the past two years, Mrs. Bidó has received training through the Montefiore Office of Community and Population Health in the Bridging Research, Accurate Information & Dialogue (BRAID) Alzheimer’s Conversation Circle. Through this work, she supports community conversations focused on Alzheimer’s disease and dementia and contributes to building healthier and better-informed communities. Cándida’s commitment to Alzheimer’s education and community engagement is also deeply personal. Drawing on her lived experience caring for her mother, who lived with Alzheimer’s disease, Cándida brings compassion, understanding, and a firsthand perspective to conversations that support individuals, families, and caregivers affected by Alzheimer’s disease and dementia.",
    ],
  },
  {
    name: "Gladys Baez",
    credentials: "LPN",
    photo: "gladys-baez-portrait.jpg",
    affiliations: caregiverExpertAffiliations,
    bio: [
      "Gladys Baez, LPN, is a licensed practical nurse with a degree in Community Health Education and more than 45 years of experience serving older adults in hospital, long-term care, and community settings. Throughout her distinguished career, she specialized in geriatric care, dedicating herself to improving the health, well-being, and quality of life of seniors.",
      "Although now retired, Gladys remains deeply committed to her passion for advocacy, education, and raising awareness on behalf of older adults. Through her involvement with J.A.S.A. Senior Center, she has continued to give back to her community by participating in health education classes, presentations, and projects designed to support and empower seniors.",
      "Driven by a belief in the importance of education, self-care, and community engagement, Gladys works to encourage older adults to take an active role in their health and wellness. She is honored to collaborate with community partners and fellow advocates to enhance the lives of seniors and strengthen resources that support healthy aging.",
    ],
  },
  {
    name: "Beverly McNeely",
    photo: "beverly-mcneely-portrait.jpg",
    affiliations: caregiverExpertAffiliations,
    bio: [
      "I retired in 2015 after a rewarding 26-year career as a mathematics teacher with the New York City Department of Education. As the youngest of five sisters, family has always been at the center of my life and values.",
      "In 2005, my mother was diagnosed with dementia shortly before her 90th birthday. When she could no longer live independently, my fourth sister and I became her primary caregivers. While both of us maintained full-time careers outside of healthcare, we worked together to ensure our mother received around-the-clock care. We hired a home health aide during the day and personally shared caregiving responsibilities during the remaining hours, providing support, companionship, and care throughout her journey.",
      "My caregiving experience profoundly shaped my understanding of the challenges and rewards that families face when supporting a loved one with dementia. After caring for my mother during the final three years of her life while balancing my roles as an educator, mother of two, and grandmother of two, I joined BRAID to share my story, connect with others, and help support caregivers navigating similar experiences.",
    ],
  },
  {
    name: "Liz Marcia Auguiste",
    credentials: "MBA",
    photo: "liz-marcia-auguiste-studio.jpg",
    affiliations: communityExpertAffiliations,
    bio: [
      "Liz Marcia Auguiste is a purpose coach, educator, speaker, and business strategist whose mission is to help individuals discover and fulfill their God-given purpose. Guided by the mantra, “Live life on purpose for a purpose,” she brings more than ten years of teaching experience and serves as a certified Hospitality Department Trainer with the American Hotel & Lodging Educational Institute (AHLEI). Liz holds a Postgraduate Diploma in Hospitality Management, a Bachelor’s Degree in Technical Management with a concentration in Hospitality, an MBA, and is currently pursuing a doctorate in Strategic Leadership.",
      "Passionate about service and community engagement, Liz is a Community Ambassador for the National Breast Cancer Foundation and supports BRAID initiatives that promote dementia awareness, education, and compassionate community support. She is also the author of the forthcoming motivational book Moments in Time and Believing the Impossible. Inspired by her personal experience with Bell’s Palsy, her Smile Again Project reflects her commitment to resilience, hope, and helping others live intentionally while creating a meaningful and lasting impact.",
    ],
  },
];

export type ResourceImage = { src: string; alt: string; width: number; height: number };

export type Resource = {
  id: string;
  title: string;
  kind: "Video" | "Infographic" | "Website";
  date: string;
  description: string;
  /** Shown under the title. */
  lead: string;
  body?: string[];
  videoId?: string;
  vimeoId?: string;
  link?: { url: string; label: string };
  tips?: { intro: string; label: string; url: string };
  /** Another resource worth reading next. */
  related?: { intro: string; id: string };
  images?: { heading?: string; pages: ResourceImage[] }[];
};

function infographic(lang: string, language: string): ResourceImage[] {
  return [1, 2].map((page) => ({
    src: `/images/resources/e-cigarettes-${lang}-${page}.jpg`,
    alt: page === 1
      ? `${language} infographic, page 1: what vaping and e-cigarettes are, and why they are unsafe for kids, teens and young adults`
      : `${language} infographic, page 2: what e-cigarettes look like, how tobacco companies addict children, and what parents can do`,
    width: 1700,
    height: 2200,
  }));
}

export const resources: Resource[] = [
  {
    id: "inclusion",
    title: "Messaging Inclusion in Clinical Trials",
    kind: "Video",
    date: "2023-10-22",
    description: "Watch BRAID’s three-minute video about messaging inclusion in clinical trials.",
    lead: "A video from the BRAID Project",
    videoId: "1e9UAhgtGSU",
  },
  {
    id: "vape",
    title: "Cut the Vape",
    kind: "Video",
    date: "2024-10-28",
    description: "This winning video was created by youth as part of a PSA contest supported by Montefiore Hudson Valley Collaborative, Student Assistance Services and the Westchester Department of Health.",
    lead: "This winning video was created by youth as part of a PSA contest supported by Montefiore Hudson Valley Collaborative, Student Assistance Services and the Westchester Department of Health.",
    videoId: "gNwzEP6FCeY",
    related: { intro: "For more information on the effects of vaping, see the", id: "ahaecig" },
  },
  {
    id: "ahaecig",
    title: "E-Cigarette Infographic",
    kind: "Infographic",
    date: "2024-11-18",
    description: "Read the American Heart Association’s infographic on vaping in English, Spanish or Traditional Chinese.",
    lead: "American Heart Association (AHA) Infographic on Vaping",
    link: {
      url: "https://www.heart.org/en/healthy-living/healthy-lifestyle/quit-smoking-tobacco/the-101-on-e-cigarettes-infographic",
      label: "View the infographic on heart.org",
    },
    images: [
      { heading: "English", pages: infographic("en", "English") },
      { heading: "Español (Spanish)", pages: infographic("es", "Spanish") },
      { heading: "繁體中文 (Chinese, Traditional)", pages: infographic("zh", "Traditional Chinese") },
    ],
  },
  {
    id: "research",
    title: "What is a Clinical Research Study?",
    kind: "Video",
    date: "2023-10-22",
    description: "Watch Genentech’s video introducing clinical research studies.",
    lead: "A video from Genentech",
    videoId: "KCmfCWHMi5s",
  },
  {
    id: "irb",
    title: "What is an IRB?",
    kind: "Video",
    date: "2023-10-22",
    description: "Learn what an institutional review board does in this video from the U.S. Department of Health and Human Services.",
    lead: "A video from the U.S. Department of Health and Human Services",
    videoId: "U8fme1boEbE",
  },
  {
    id: "belmont",
    title: "The Belmont Report",
    kind: "Video",
    date: "2023-10-22",
    description: "Learn why research needs ethics in this video about the Belmont Report from Science in Motion.",
    lead: "A video from Science in Motion",
    videoId: "kA1dL6NqVyw",
  },
  {
    id: "trials",
    title: "Finding Clinical Trials",
    kind: "Website",
    date: "2023-10-22",
    description: "Find out where to search for clinical trials near you on ClinicalTrials.gov.",
    lead: "To search for clinical trials near you, visit ClinicalTrials.gov.",
    body: [
      "ClinicalTrials.gov is a website and online database of clinical research studies and information about their results. The purpose of ClinicalTrials.gov is to provide information about clinical research studies to the public, researchers, and health care professionals. The U.S. government does not review or approve the safety and science of all studies listed on this website.",
      "Search results can be narrowed down by condition/disease, other terms, intervention/treatment, and location.",
    ],
    link: { url: "https://clinicaltrials.gov/", label: "Visit ClinicalTrials.gov" },
    tips: {
      intro: "For more tips on how to improve your search results, see",
      label: "how to search ClinicalTrials.gov",
      url: "https://clinicaltrials.gov/find-studies/how-to-search",
    },
  },
  {
    id: "dementiarisk",
    title: "Dementia Risk Factors",
    kind: "Infographic",
    date: "2024-11-08",
    description: "See which factors raise the risk of dementia, and how they affect Latino communities.",
    lead: "Risk factors for dementia, and how they affect Latino communities",
    images: [{
      pages: [
        {
          src: "/images/resources/dementia-1.png",
          alt: "Risk factors for dementia. Age is the greatest: 5% of people aged 65 to 74, 13% aged 75 to 84, and 33% aged 85 and over. Genes and a family history also increase risk. About 40% of risk is potentially modifiable: less education 7%, hearing loss 8%, traumatic brain injury 3%, hypertension 2%, alcohol 1%, obesity 1%, smoking 5%, depression 4%, social isolation 4%, physical inactivity 2%, air pollution 2% and diabetes 1%. Sources: Lancet Commission 2020; Alzheimer’s Association 2024.",
          width: 1542,
          height: 861,
        },
        {
          src: "/images/resources/dementia-2.png",
          alt: "Risk factors in Latinos. Obesity: 43% of women, 36% of men. High blood pressure: 23% of women, 25% of men. Diabetes: 17% of women and men. Smoking: 15% of women, 26% of men. Hispanic/Latinos are more likely to have vascular dementia than non-Hispanic Whites. Dementia is an umbrella term covering Alzheimer’s, vascular, Lewy body and frontotemporal dementia.",
          width: 1537,
          height: 860,
        },
      ],
    }],
  },
  {
    id: "garifuna-community-psa",
    title: "Garifuna Community PSA",
    kind: "Video",
    date: "2025-09-30",
    description: "Hear from the Garifuna community about the importance of genetic testing.",
    lead: "Watch the video below to hear from the Garifuna community about the importance of genetic testing!",
    vimeoId: "1121256246",
  },
];

export const tutorial = "https://www.youtube.com/watch?v=TaNHnj_FfVc";

export function fullName({ name, credentials }: Pick<Braider, "name" | "credentials">) {
  return credentials ? `${name}, ${credentials}` : name;
}

export function resourcesFor(braider?: Braider) {
  return braider ? resources.filter(({ id }) => braider.resources.includes(id)) : resources;
}

export function resourcePath(id: string, braider?: Braider) {
  return `/${braider?.id ?? "resources"}/${id}`;
}

export function sharePath(id: string, braiderId?: string) {
  return braiderId ? `/s/${braiderId}/${id}` : resourcePath(id);
}

export function legacyBraider(source: string | null) {
  // Framer IDs had an extra zero: ip0001 is now ip001.
  const code = source?.trim().toLowerCase().replace(/^([a-z]{2})0(\d{3})$/, "$1$2");
  // The original Framer site used a second source for Debra's research video.
  if (code === "1dw000ct") return "dw000";
  return braiders.find(({ source, id }) => code === source || code === id)?.id;
}
