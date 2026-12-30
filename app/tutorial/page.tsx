import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageIntro } from "../components/page-intro";
import { tutorial } from "../content";
import { pageMetadata } from "../social";

export const metadata = pageMetadata({
  path: "/tutorial",
  title: "How to Share Resources",
  description: "Follow these steps to share BRAID’s health information with your community.",
  card: "tutorial",
  alt: "How to share resources. Neighbors in conversation with a clinician in the Bronx.",
});

// Framer's steps, adapted to this site's sharing buttons.
const steps = [
  {
    title: "Go to your webpage",
    text: "Use the link provided to you. The page should have your name at the top, along with your photo if we have one.",
  },
  {
    title: "Choose how to share a resource",
    text: "Each resource has its own buttons. On a phone, press “Text” or “Email” and a message opens with the link already in it. On a computer, press “Email”.",
  },
  {
    title: "Send it",
    text: "Choose who to send your message to, then press send. To post on social media instead, press “Copy link”, then paste the link into your post.",
  },
];

export default function TutorialPage() {
  return (
    <div className="container interior">
      <PageIntro
        title="How to share resources."
        lead="Your webpage is a homebase for your resources"
        image={{ src: "/images/sharing.png", width: 607, height: 520, alt: "A network of people sharing messages and photos" }}
      >
        <p>
          Anytime you want to share a resource, follow the steps below. If you have any
          questions or suggestions, feel free to <Link href="/contact">contact us</Link>.
        </p>
        <a href={tutorial} className="text-link">Watch the video <ArrowUpRight size={19} /></a>
      </PageIntro>
      <ol className="steps">
        {steps.map(({ title, text }) => (
          <li key={title}>
            <h2>{title}</h2>
            <p>{text}</p>
          </li>
        ))}
      </ol>
      <section className="thanks about-copy">
        <h2>Thank you! We couldn’t do good without partners like you.</h2>
        <p>
          We extend our heartfelt gratitude for your invaluable contributions to the
          success of the BRAID program. Your expertise, insights, and trusted
          relationships within the community have been instrumental in bridging the gap
          between healthcare providers, researchers, and the people we serve.
        </p>
      </section>
    </div>
  );
}
