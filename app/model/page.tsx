import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
      src: "/images/model/partners.png", width: 1179, height: 791,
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
      src: "/images/model/phase-one.png", width: 1280, height: 969,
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
      src: "/images/model/phase-two.png", width: 1092, height: 990,
      alt: "Phase 2, message dissemination. BRAIDing activates a circuit of sharing co-created messages, identifying new concerns and increasing trust, with feedback to the Conversation Circles.",
    },
  },
];

const currentProjects = [
  {
    title: "BRAID–Alzheimer’s Caregivers",
    description: "Learning from caregivers about what matters most to them and working together on practical information and support.",
  },
  {
    title: "BRAID–Maternal Health",
    description: "Listening to community perspectives and co-designing strategies to support maternal health.",
  },
];

const pastProjects = [
  {
    title: "Clinical trials",
    description: "Listening to community concerns about clinical trials, building trust and promoting inclusion.",
  },
  {
    title: "Vaccines",
    description: "Exploring community questions about COVID-19 vaccines and sharing accurate information.",
  },
  {
    title: "Mental health",
    description: "Understanding experiences of stigma, trust and participation in mental health studies.",
  },
  {
    title: "HPV vaccination (British Columbia)",
    description: "Exploring community perspectives on HPV vaccination.",
  },
  {
    title: "BRAID network analysis",
    description: "Examining how BRAIDers share health information through their social networks.",
  },
  {
    title: "Inclusion of people with developmental disabilities",
    description: "Encouraging the inclusion of people with developmental disabilities in health studies.",
  },
  {
    title: "Genomics – The Garifuna Heart Initiative (Cardio-BRAID)",
    description: "Partnering with Garifuna community members to discuss inherited heart health risks and share accurate information.",
  },
  {
    title: "Study of Latinos (HCHS/SOL) – Brain health",
    description: "Sharing findings with the community about the relationship between socioeconomic stressors in childhood and dementia risk later in life.",
  },
  {
    title: "Alzheimer’s disease",
    description: "Exploring community questions and perspectives on Alzheimer’s disease, dementia and brain health.",
  },
];

export default function ModelPage() {
  return (
    <div className="container interior model-page">
      <PageIntro
        title="The BRAID model"
        lead="BRAID stands for Bridging Research, Accurate Information, and Dialogue"
        image={{ src: "/images/model/conversation-circle.png", width: 861, height: 738, alt: "People sitting in a circle, talking" }}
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
          src="/images/model/overview.png"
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
            {currentProjects.map(({ title, description }) => (
              <li className="braid-project-card" key={title}>
                <h4>{title}</h4>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </section>
        <section className="braid-project-group" aria-labelledby="past-projects-heading">
          <h3 id="past-projects-heading">Past projects</h3>
          <ul className="braid-project-grid">
            {pastProjects.map(({ title, description }) => (
              <li className="braid-project-card" key={title}>
                <h4>{title}</h4>
                <p>{description}</p>
              </li>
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
