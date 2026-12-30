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

export default function ModelPage() {
  return (
    <div className="container interior">
      <PageIntro
        title="The BRAID model"
        lead="BRAID stands for Bridging Research, Accurate Information, and Dialogue"
        image={{ src: "/images/model/conversation-circle.png", width: 861, height: 738, alt: "People sitting in a circle, talking" }}
      >
        <p>
          BRAID is an evidence-based biphasic model developed at the Albert Einstein
          College of Medicine. The model closely aligns with best practices in
          trustbuilding.<sup><a href="#principles" aria-label="Footnote 1">1</a></sup>{" "}
          The model represents a unique collaboration where clinical researchers,
          healthcare professionals, and community members come together to address
          health concerns in the Bronx.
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
      <nav className="more-about" aria-label="More about BRAID">
        <h2>More about BRAID</h2>
        <Link href="/team">Meet our team <ArrowRight size={22} /></Link>
        <Link href="/experts">Meet our experts <ArrowRight size={22} /></Link>
        <Link href="/scholarship">Read our research <ArrowRight size={22} /></Link>
        <Link href="/#faq">Common questions <ArrowRight size={22} /></Link>
      </nav>
    </div>
  );
}
