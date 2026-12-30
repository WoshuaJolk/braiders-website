import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { Video } from "./components/video";
import { email, introduction, phone } from "./content";
import { homeMetadata } from "./social";
import { exchangeContact, exchangeFlyer, exchangeSignup } from "./community-exchange";

export const metadata = homeMetadata;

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
    title: "How do I join the BRAID Community Exchange Network?",
    answer: (
      <>
        We welcome community members who want to share their ideas, learn together
        and help improve health in the Bronx.{" "}
        <Link href="/#community-exchange">Learn about the network and how to join</Link>.
        You can also contact the BRAID team at{" "}
        <a href={`mailto:${email}`}>{email}</a> or call{" "}
        <a href={phone.url}>{phone.label}</a>.
      </>
    ),
  },
  {
    title: "Can I attend a BRAID Community Exchange Event?",
    answer: (
      <>
        Yes! Our Community Exchange Events are open to the public. Come share what
        matters to you, ask questions and learn with others.{" "}
        <Link href="/events">See upcoming events</Link>.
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
          <p className="intro"><strong>Welcome to BRAID</strong></p>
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
              Explore our publications <ArrowRight size={19} />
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

      <section className="container community-exchange" id="community-exchange" aria-labelledby="exchange-title">
        <div className="exchange-intro">
          <div className="exchange-definition">
            <h2 id="exchange-title">Building a Learning Health Care Community in the Bronx.</h2>
            <p>
              A Learning Health Care Community is a partnership where community members,
              local organizations and health care teams listen to and learn from one another.
              Together, we use what we learn to improve community health.
            </p>
            <p>
              We want to build trust through honest, ongoing two-way dialogue. Your lived
              experience, ideas and priorities help us co-design strategies for a healthier
              Bronx. <strong>We want to learn from you, grow with you and work together.</strong>
            </p>
          </div>
          <div className="photo exchange-photo">
            <Image src="/images/dialogue.jpg" alt="Community members listening to one another and sharing ideas" fill sizes="(max-width: 800px) 88vw, 42vw" />
          </div>
        </div>

        <div className="exchange-options">
          <article className="exchange-card exchange-network">
            <h3>Join our BRAID Community Exchange Network</h3>
            <p>
              Become part of our Learning Health Care Community! Join to share your voice,
              receive invitations to community events, and hear about ways to get involved
              and opportunities to learn.
            </p>
            <div className="exchange-card-actions">
              <a className="button" href={exchangeSignup}>Join the network <ArrowRight size={20} /></a>
              <a className="text-link" href={exchangeFlyer}>View the network flyer <ArrowUpRight size={19} /></a>
            </div>
            <p className="exchange-form-note">
              Our sign-up form currently uses the network’s former name. Prefer to connect directly?{" "}
              <a href={exchangeContact}>Email us</a>.
            </p>
          </article>
          <article className="exchange-card">
            <h3>BRAID Community Exchange Events</h3>
            <p>
              Everyone is welcome! Come meet your neighbors and health care teams, exchange
              ideas, ask questions and share what matters to you. Together, we can shape
              solutions that reflect our community’s needs.
            </p>
            <div className="exchange-card-actions">
              <Link className="button" href="/events">See upcoming events <ArrowRight size={20} /></Link>
            </div>
          </article>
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
