export type Publication = {
  title: string;
  authors: string;
  journal: string;
  url?: string;
  communityAuthors?: string[];
  policyBriefUrl?: string;
  manuscriptUrl?: string;
  pdfUrl?: string;
  pdfRequiresAccess?: boolean;
  abstractUrl?: string;
  plainLanguageSummary?: string[];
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
    pdfUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11837684/pdf/",
    plainLanguageSummary: [
      "Can ongoing conversations between neighbors, community leaders and healthcare teams help build trust? BRAID brought together 42 Bronx participants in two groups between 2022 and 2023. All 36 people who completed the final survey said they would definitely or probably recommend BRAID to someone like them. Of those who answered the relevant questions, 33 of 36 had shared health information they learned with others, and 27 of 32 said BRAID had strengthened their trust in science and research.",
      "These encouraging reports suggest that listening to communities over time and learning from each other can help lay the foundation for a Learning Health Care Community in the Bronx. This was a small study based largely on participants’ own reports, so it does not establish how BRAID affects health outcomes.",
    ],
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
    pdfUrl: "https://public-pages-files-2025.frontiersin.org/journals/public-health/articles/10.3389/fpubh.2024.1407726/pdf",
    plainLanguageSummary: [
      "Clinical trials help us learn whether new treatments are safe and effective. Yet past injustices, racism and negative healthcare experiences can understandably make people wary of taking part. This paper describes a plan for BRAID to bring trusted Bronx community members together with clinicians and scientists to discuss questions and concerns about clinical trials, including how participants are protected.",
      "Together, participants would create useful information shaped by what communities want to know and share it through their networks. The team planned to assess changes in knowledge, trust and willingness to share information. This paper describes the study plan, not its results.",
    ],
  },
  {
    title: "Empowering Trusted Messengers With Motivational Interviewing Skills: Improving Dissemination of Accurate Information to Communities",
    authors: "Ivantechenko M, Akhter S, Gutnick D.",
    journal: "Community Health Equity Res Policy 2025 (published online 2024)",
    url: "https://journals.sagepub.com/doi/full/10.1177/2752535X241304081",
    pdfUrl: "https://journals.sagepub.com/doi/pdf/10.1177/2752535X241304081",
    pdfRequiresAccess: true,
    abstractUrl: "https://pubmed.ncbi.nlm.nih.gov/39601673/",
    plainLanguageSummary: [
      "Talking about sensitive health topics can be difficult, even for people who are trusted in their communities. Thirteen community messengers learned introductory Motivational Interviewing skills, such as listening carefully, asking open questions and respecting people's choices. About 85% rated the training as highly valuable, and 69% wanted more training.",
      "Participants described feeling better equipped to have respectful conversations and share accurate information. This small study suggests that teaching community messengers these communication skills may be helpful, but did not establish whether the training changed health outcomes or clinical trial participation.",
    ],
  },
  {
    title: "Bridging Research, Accurate Information and Dialogue (BRAID): A novel strategy to build community trust",
    authors: "Gutnick DN, Stephenson-Hunter C, Spurrell-Huss E, Byrne-Zaaloff M, Shuman S and Rapkin BD",
    journal: "Progress in Community Health Partnerships 2024",
    url: "https://muse.jhu.edu/pub/1/article/930720",
    manuscriptUrl: "https://preprint.press.jhu.edu/pchp/preprints/bridging-research-accurate-information-and-dialogue-braid-novel-strategy-build-community",
  },
  {
    title: "What matters to us: Bridging research and accurate information through dialogue (BRAID) to build community trust",
    authors: "Stephenson-Hunter C, Yusuf Y, Larson R, Campanella J and Gutnick DN",
    journal: "Preventive Medicine Reports 2023",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10199752/",
    pdfUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10199752/pdf/main.pdf",
    plainLanguageSummary: [
      "During the COVID-19 pandemic, 25 Bronx community experts joined a series of BRAID Conversation Circles. They described how unfair treatment, frequently changing news about COVID-19, and personal and community experiences shaped their trust in health information and vaccines.",
      "The conversations showed the importance of creating safe spaces where people can ask questions, share concerns without judgment, and receive timely information from clinicians and scientists. Listening and responding to community priorities can help build trust and support informed choices. The study explored people's experiences and views; it did not measure whether the conversations increased vaccination rates.",
    ],
  },
];
