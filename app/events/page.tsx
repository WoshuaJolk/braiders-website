import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarDays } from "lucide-react";
import { exchangeContact, exchangeEvents, exchangeSignup } from "../community-exchange";
import { PageIntro } from "../components/page-intro";
import { pageMetadata } from "../social";

export const metadata = pageMetadata({
  path: "/events",
  title: "BRAID Community Exchange Series",
  description: "Join Bronx residents, community leaders, researchers, and health care professionals in welcoming community spaces for two-way dialogue.",
  card: "home",
  alt: "Neighbors in conversation with a clinician in the Bronx.",
});

export default function EventsPage() {
  return (
    <div className="container interior exchange-events-page">
      <Link href="/#community-exchange" className="text-link exchange-back"><ArrowLeft size={19} /> Community Exchange</Link>
      <PageIntro
        title="BRAID Community Exchange Series"
        lead="Exchanging knowledge, ideas, and experiences as we build a Learning Health Care Community together."
        image={{
          src: "/images/community-exchange-series.webp",
          width: 1448,
          height: 1086,
          alt: "Two illustrations of a speaker giving a short talk and Bronx neighbors sharing experiences at roundtables in a community room",
        }}
      >
        <p>
          The BRAID Community Exchange Series brings Bronx residents, community leaders, researchers,
          and health care professionals together in welcoming community spaces. Through ongoing
          two-way dialogue, we aim to reduce stigma, build trust in science, and share research that
          has the potential to improve community health outcomes.
        </p>
        <p><strong>Everyone is welcome!</strong></p>
      </PageIntro>

      <section className="exchange-expect" aria-labelledby="what-to-expect">
        <h2 id="what-to-expect">What to expect</h2>
        <ul>
          <li>
            <h3>Short, engaging talks</h3>
            <p>Health experts share information in everyday language.</p>
          </li>
          <li>
            <h3>Small-group conversations</h3>
            <p>Opportunities to ask questions and share experiences.</p>
          </li>
          <li>
            <h3>Community voices</h3>
            <p>Help us understand what matters most to you and shape future health and research initiatives together.</p>
          </li>
        </ul>
      </section>

      <section className="exchange-events-list" aria-labelledby="upcoming-events">
        <h2 id="upcoming-events">Upcoming events</h2>
        {exchangeEvents.length > 0 ? (
          <>
            <div className="exchange-options">
              {exchangeEvents.map((event) => (
                <article className="exchange-card" key={event.name + event.date}>
                  <h3>{event.name}</h3>
                  <p className="exchange-event-date"><CalendarDays size={22} aria-hidden="true" /> {event.date}</p>
                  <p>{event.location}</p>
                  <p>{event.description}</p>
                  {event.registrationUrl && (
                    <div className="exchange-card-actions">
                      <a className="button" href={event.registrationUrl}>Register <ArrowRight size={20} /></a>
                    </div>
                  )}
                </article>
              ))}
            </div>
            <p className="exchange-event-invitation">Join our network to receive invitations and event updates.</p>
            <div className="exchange-card-actions">
              <a className="button" href={exchangeSignup}>Join the network <ArrowRight size={20} /></a>
              <a className="text-link" href={exchangeContact}>Contact us with questions</a>
            </div>
          </>
        ) : (
          <div className="exchange-events-empty">
            <CalendarDays size={36} aria-hidden="true" />
            <div>
              <h3>More dates to come</h3>
              <p>Check back for event announcements. Join our network to receive invitations and updates.</p>
              <div className="exchange-card-actions">
                <a className="button" href={exchangeSignup}>Join the network <ArrowRight size={20} /></a>
                <a className="text-link" href={exchangeContact}>Contact us with questions</a>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
