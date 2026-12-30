import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { Video } from "./components/video";
import { email, introduction, phone } from "./content";
import { homeMetadata } from "./social";

export const metadata = homeMetadata;

const benefits = [
  {
    title: "Personalized information",
    text: "Equip yourself with resources tailored to your community’s needs.",
    photo: "personalized",
    alt: "Two young people talking on outdoor steps",
  },
  {
    title: "Spread the word with ease",
    text: "Educate your community with easy-to-understand articles and videos.",
    photo: "dialogue",
    alt: "Three community members talking around a laptop",
  },
  {
    title: "One-on-one guidance",
    text: "Ask questions or share concerns with local health professionals.",
    photo: "guidance",
    alt: "A doctor listening to a patient",
  },
];

const questions = [
  {
    title: "Who are BRAIDers?",
    answer: (
      <>
        “BRAIDers” are trusted leaders within their communities, who bring a
        wealth of knowledge, experience, and cultural understanding to our
        collaborative efforts.{" "}
        <Link href="/braiders">Meet our BRAIDers</Link>.
      </>
    ),
  },
  {
    title: "What is a Conversation Circle?",
    answer: (
      <>
        Conversation Circles are safe spaces created for ongoing dialogue between
        trusted community messengers and clinicians and scientists.{" "}
        <Link href="/model">Learn about the BRAID model</Link>.
      </>
    ),
  },
  {
    title: "How can I share a resource?",
    answer: (
      <>
        Visit the <Link href="/resources">resource library</Link> or choose a
        BRAIDer’s profile. Beside each resource are buttons to text it, email it, or
        copy its link. You can also{" "}
        <Link href="/tutorial">follow the sharing instructions</Link>.
      </>
    ),
  },
  {
    title: "How do I join BRAID?",
    answer: (
      <>
        Contact the BRAID team at{" "}
        <a href={`mailto:${email}`}>{email}</a> or call{" "}
        <a href={phone.url}>{phone.label}</a> to discuss how you can get involved.
      </>
    ),
  },
];

export default function Home() {
  return (
    <>
      <section className="container hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <h1 id="hero-title">
            Help your community{" "}
            <em>
              thrive.
              <svg aria-hidden="true" viewBox="0 0 264 22">
                <path d="M0 16C69-1 173-4 253 8l-11 1 18 3 3 2C176 6 87 9 5 20l5-2-10 1Z" />
                <path d="M58 17C128 8 204 10 237 16C181 12 138 12 58 17Z" />
              </svg>
            </em>
          </h1>
          <p className="intro"><strong>Welcome to BRAID: Bridging Research, Accurate Information &amp; Dialogue</strong></p>
          <div className="hero-text">
            <p>
              {introduction} Here, we believe in the power of knowledge to transform
              all of our well-being. Discover how you can be a part of this journey,
              benefit from the resources that are available, and contribute to a
              healthier tomorrow for you and your neighbors.
            </p>
            <p>
              Discover how BRAID is making a difference in your community and how you
              can be a part of this positive change.
            </p>
          </div>
          <div className="hero-actions">
            <Link href="/model" className="button">
              Learn More <ArrowRight size={20} />
            </Link>
            <Link href="/resources" className="text-link">
              Explore Resources <ArrowUpRight size={19} />
            </Link>
          </div>
        </div>
        <Image
          className="hero-art"
          src="/images/bronx-community.png"
          width={1457}
          height={1080}
          alt="Neighbors in conversation with a clinician in the Bronx"
          preload
          sizes="(max-width: 800px) 94vw, (min-width: 1520px) 730px, 50vw"
        />
      </section>

      <section className="about" id="who-we-are">
        <div className="container split">
          <div>
            <h2>What is BRAID?</h2>
            <Link className="text-link study-link" href="/scholarship">
              Read our research <ArrowRight size={19} />
            </Link>
          </div>
          <div className="about-copy">
            <p>
              BRAID is a community-driven initiative right here in the Bronx, designed
              to help all of us access reliable health information and services.
            </p>
            <p>
              Through collaboration with local leaders and health professionals, BRAID
              aims to empower everyone in our community. We work together to discuss
              current health needs and information, how we can create healthier
              environments, and ensure that your voice and needs are at the forefront
              of the health initiatives.
            </p>
          </div>
        </div>
      </section>

      <section className="container split community-video">
        <div>
          <h2>Hear what the community has to say about BRAID</h2>
          <p>
            Take just three minutes to watch this video and see how BRAID is
            transforming health in the Bronx, together with people like you. Learn how
            you can make a difference in your community’s well-being. Your journey to
            better health starts here!
          </p>
        </div>
        <Video id="community" videoId="dVF53kSily8" title="Hear what the community has to say about BRAID" />
      </section>

      <section className="container partnership">
        <h2>A partnership between medical professionals and <em>you.</em></h2>
        <div className="benefits">
          {benefits.map(({ title, text, photo, alt }) => (
            <div key={photo}>
              <div className="photo">
                <Image src={`/images/${photo}.jpg`} alt={alt} fill sizes="(max-width: 800px) 90vw, 30vw" />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container split faq" id="faq">
        <h2>Frequently asked questions</h2>
        <div>
          {questions.map(({ title, answer }) => (
            <details key={title}>
              <summary>{title}<Plus size={22} /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
