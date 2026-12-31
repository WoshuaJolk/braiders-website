import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, UsersRound, type LucideIcon } from "lucide-react";
import { PageIntro } from "../components/page-intro";
import { pageMetadata } from "../social";

export const metadata = pageMetadata({
  path: "/model",
  title: "The BRAID Model",
  description: "BRAID is an evidence-based model that brings clinical researchers, healthcare professionals, and community members together to address health concerns in the Bronx.",
  card: "model",
  alt: "The BRAID model. Neighbors in conversation with a clinician in the Bronx.",
});

const steps = [
  {
    title: "BRAID partners with the community",
    paragraphs: [
      "BRAID first partners with local community-based organizations (CBOs) and faith-based organizations (FBOs) to help identify trusted community leaders to join the conversation.",
      "The community experts are invited to participate in ongoing “Conversation Circles” with clinicians and scientists, around health issues that are important to them and their communities.",
    ],
    image: {
      src: "/images/model/partners-braid-palette.png", width: 1179, height: 791,
      alt: "A braid whose strands are a food pantry, housing agency, library, shelter, CBOs, schools and churches",
    },
  },
  {
    title: "BRAID’s first phase is about trust building & co-design",
    paragraphs: [
      "During phase one of the BRAID model, safe spaces called “Conversation Circles” are created for ongoing dialogue between trusted community messengers (Community Experts) and clinicians and scientists representing public health and/or health systems.",
      "Once a sense of trust is established, participants are supported as they work to co-create accurate health messages tailored for the local community.",
    ],
    image: {
      src: "/images/model/phase-one-braid-palette.png", width: 1280, height: 969,
      alt: "Phase 1, trust building and codesign. Conversation Circles elicit community concerns and codesign messages. Clinicians and scientists understand what matters and provide accurate information. Community feedback links the two, leading to trust and co-designed accurate messages.",
    },
  },
  {
    title: "BRAID’s second phase is about message dissemination",
    paragraphs: [
      "In phase two of the BRAID model, trusted messengers are empowered to disseminate co-created health messages through their social networks. The process of sharing information is called “BRAIDing” and the trusted community messengers who share messaging are called “BRAIDers”.",
      "BRAIDers bring lessons learned about emerging community concerns and beliefs back to the Conversation Circles to inform the development of new health messages that address what matters to their community.",
    ],
    image: {
      src: "/images/model/phase-two-braid-palette.png", width: 1092, height: 990,
      alt: "Phase 2, message dissemination. BRAIDing activates a circuit of sharing co-created messages, identifying new concerns and increasing trust, with feedback to the Conversation Circles.",
    },
  },
];

type ProjectGraphic =
  | { src: string; width: number; height: number }
  | { icon: LucideIcon; tone: "rose" | "teal" };

type BraidProject = {
  title: string;
  description: string;
  graphic: ProjectGraphic;
};

const currentProjects: BraidProject[] = [
  {
    title: "BRAID–Alzheimer’s Caregivers",
    description: "Partnering with family and other caregivers of people living with Alzheimer’s disease to understand their experiences and co-design practical information, resources and support that meet their needs.",
    graphic: { src: "/images/projects/alzheimers-ribbon.webp", width: 170, height: 170 },
  },
  {
    title: "BRAID–Maternal Health",
    description: "Partnering with the community to reduce maternal health disparities by co-designing strategies to improve the quality of care before, during and after pregnancy.",
    graphic: { icon: Baby, tone: "rose" },
  },
];

const pastProjects: BraidProject[] = [
  {
    title: "Clinical trials",
    description: "Listening to community concerns about clinical trials, building trust and promoting inclusion.",
    graphic: { src: "/images/projects/clinical-trials.webp", width: 160, height: 160 },
  },
  {
    title: "Mental health",
    description: "Understanding experiences of stigma, trust and participation in mental health studies.",
    graphic: { src: "/images/projects/mental-health.webp", width: 172, height: 172 },
  },
  {
    title: "Inclusion of people with developmental disabilities",
    description: "Encouraging the inclusion of people with developmental disabilities in health studies.",
    graphic: { icon: UsersRound, tone: "teal" },
  },
  {
    title: "Genomics – The Garifuna Heart Initiative (Cardio-BRAID)",
    description: "Partnering with Garifuna community members to discuss inherited heart health risks and share accurate information.",
    graphic: { src: "/images/projects/garifuna-heart-initiative.webp", width: 222, height: 228 },
  },
  {
    title: "Study of Latinos (HCHS/SOL) – Brain health",
    description: "Sharing findings with the community about the relationship between socioeconomic stressors in childhood and dementia risk later in life.",
    graphic: { src: "/images/projects/study-of-latinos.webp", width: 250, height: 202 },
  },
  {
    title: "HPV vaccination (British Columbia)",
    description: "Exploring community perspectives on HPV vaccination.",
    graphic: { src: "/images/projects/hpv-vaccination.webp", width: 170, height: 170 },
  },
  {
    title: "Vaccines",
    description: "Exploring community questions about COVID-19 vaccines and sharing accurate information.",
    graphic: { src: "/images/projects/vaccines.webp", width: 170, height: 170 },
  },
];

function ProjectCard({ project }: { project: BraidProject }) {
  const { title, description, graphic } = project;
  const Icon = "icon" in graphic ? graphic.icon : null;

  return (
    <li className="braid-project-card">
      {"src" in graphic ? (
        <div className="braid-project-graphic braid-project-graphic-image" aria-hidden="true">
          <Image {...graphic} alt="" sizes="104px" />
        </div>
      ) : (
        <div className={`braid-project-graphic braid-project-graphic-${graphic.tone}`} aria-hidden="true">
          {Icon && <Icon size={52} strokeWidth={1.65} />}
        </div>
      )}
      <h4>{title}</h4>
      <p>{description}</p>
    </li>
  );
}

export default function ModelPage() {
  return (
    <div className="container interior model-page">
      <PageIntro
        title="The BRAID model"
        lead="BRAID stands for Bridging Research, Accurate Information, and Dialogue"
        image={{ src: "/images/model/about-community-roundtable.webp", width: 1355, height: 1160, alt: "Illustration of Bronx residents and a clinician sharing experiences around a table in a community room overlooking the neighborhood" }}
      >
        <p>
          BRAID is an evidence-based, two-phase model developed at the Albert Einstein
          College of Medicine. Aligned with best practices in trust building,
          <sup><a href="#principles" aria-label="Footnote 1">1</a></sup>{" "}
          BRAID brings clinical researchers, healthcare professionals, and community
          members together to address health concerns in the Bronx.
        </p>
      </PageIntro>
      {steps.map(({ title, paragraphs, image }) => (
        <section key={title} className="model-step">
          <div className="about-copy">
            <h2>{title}</h2>
            {paragraphs.map((text) => <p key={text}>{text}</p>)}
          </div>
          <Image {...image} alt={image.alt} sizes="(max-width: 800px) 88vw, 45vw" />
        </section>
      ))}
      <section className="model-overview">
        <h2>The diagram below puts the pieces of the dynamic BRAID model together</h2>
        <Image
          src="/images/model/overview-braid-palette.png"
          width={1968}
          height={1181}
          alt="The two phases together. Trust and co-designed messages from the Conversation Circles in phase 1 lead to BRAIDing in phase 2, whose feedback returns to the Conversation Circles."
          sizes="(max-width: 1100px) 88vw, 1100px"
        />
        <p id="principles" className="footnote">
          <sup>1</sup> Association of American Medical Colleges Principles of Trustworthiness
        </p>
      </section>
      <section className="braid-projects" id="projects" aria-labelledby="braid-projects-heading">
        <h2 id="braid-projects-heading">Learn about our past and current BRAID projects</h2>
        <section className="braid-project-group" aria-labelledby="current-projects-heading">
          <h3 id="current-projects-heading">Current projects</h3>
          <ul className="braid-project-grid braid-project-grid-current">
            {currentProjects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </ul>
        </section>
        <section className="braid-project-group" aria-labelledby="past-projects-heading">
          <h3 id="past-projects-heading">Past projects</h3>
          <ul className="braid-project-grid">
            {pastProjects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </ul>
        </section>
      </section>
      <section className="braid-scholarship-callout" aria-labelledby="scholarship-heading">
        <div>
          <h2 id="scholarship-heading">Explore our scholarship</h2>
          <p>Discover what we have learned through our partnerships. Read published papers, plain-language summaries and community policy briefs.</p>
        </div>
        <Link className="button" href="/scholarship">View Scholarship <ArrowRight size={22} aria-hidden="true" /></Link>
      </section>
      <p className="braid-faq-link">
        <Link className="text-link" href="/#faq">Common questions about BRAID <ArrowRight size={18} aria-hidden="true" /></Link>
      </p>
    </div>
  );
}
