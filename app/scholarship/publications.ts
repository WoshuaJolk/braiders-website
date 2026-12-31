export type Publication = {
  title: string;
  authors: string;
  journal: string;
  url?: string;
  communityAuthors?: string[];
  policyBriefUrl?: string;
  manuscriptUrl?: string;
};

export const publications: Publication[] = [
  {
    title: "Bridging Research, Accurate Information, and Dialogue (BRAID) to Improve Trust in Clinical Research Trials",
    authors: "Yone NS*, Jacobs SA*, McNeilly SM, Williams D, Senior GA, Peart I, Gutnick DN.",
    journal: "Progress in Community Health Partnerships. November 2026",
    url: "https://muse.jhu.edu/pub/1/article/1011137",
    communityAuthors: ["Senior GA", "Peart I"],
    policyBriefUrl: "https://muse.jhu.edu/pub/1/article/1011131/pdf",
    manuscriptUrl: "https://preprint.press.jhu.edu/pchp/index.php/preprints/bridging-research-accurate-information-and-dialogue-braid-improve-trust-clinical-research",
  },
  {
    title: "“They Don’t Know Me, Except That I’m Crazy”: Psychiatric Patients’ Perceptions of Research Participation and Stigma",
    authors: "Gonzalez-Lepage N, Ivantechenko M, Perez A, Breslow AS, Gutnick DN.",
    journal: "Psychiatric Services. July 2026; 77(7):648–656",
    url: "https://psychiatryonline.org/doi/full/10.1176/appi.ps.20250223",
  },
  {
    title: "Towards a learning healthcare community in the Bronx: evaluating the Bridging Research, Accurate Information and Dialogue (BRAID) model",
    authors: "McNeilly SM, Wang KW, Jacobs SA, Yone NS, Williams DA, Rapkin BD, Joseph CD, Gutnick DN.",
    journal: "Health Res Policy Syst. 2025",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11837684/",
  },
  {
    title: "Motivational Interviewing is “Doing” What Matters: Integrating Motivational Interviewing Spirit and Skills into What Matters to You? Conversations",
    authors: "Gutnick D and McNeilly S.",
    journal: "J Patient Exp. 2025",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11822820/",
  },
  {
    title: "Research protocol for bridging research, accurate information and dialogue (BRAID)—clinical trials: a mixed-methods study of a community-based intervention to improve trust and diversify participation in clinical trials",
    authors: "Gutnick DN, Lozano P, Rodriguez Martinez S, Wang KW, Williams DA, Rapkin BD and Gonzalez-Lepage N",
    journal: "Frontiers Public Health 2024",
    url: "https://www.frontiersin.org/journals/public-health/articles/10.3389/fpubh.2024.1407726/full",
  },
  {
    title: "Empowering Trusted Messengers With Motivational Interviewing Skills: Improving Dissemination of Accurate Information to Communities",
    authors: "Ivantechenko M, Akhter S, Gutnick D.",
    journal: "Community Health Equity Res Policy 2025 (published online 2024)",
    url: "https://journals.sagepub.com/doi/full/10.1177/2752535X241304081",
  },
  {
    title: "Bridging Research, Accurate Information and Dialogue (BRAID): A novel strategy to build community trust",
    authors: "Gutnick DN, Stephenson-Hunter C, Spurrell-Huss E, Byrne-Zaaloff M, Shuman S and Rapkin BD",
    journal: "Progress in Community Health Partnerships 2024",
    url: "https://muse.jhu.edu/pub/1/article/930720",
    manuscriptUrl: "https://preprint.press.jhu.edu/pchp/preprints/bridging-research-accurate-information-and-dialogue-braid-novel-strategy-build-community",
  },
  {
    title: "What Matters to Us: Bridging Research and Accurate Information through Dialogue (BRAID) to Build Community Trust and Cultivate Vaccine Confidence",
    authors: "Stephenson-Hunter C, Yusuf Y, Larson R, Campanella J and Gutnick DN",
    journal: "Preventive Medicine Reports 2023",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10199752/",
  },
];
