import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarDays } from "lucide-react";
import { exchangeContact, exchangeEvents, exchangeSignup } from "../community-exchange";
import { pageMetadata } from "../social";

export const metadata = pageMetadata({
  path: "/events",
  title: "BRAID Community Exchange Events",
  description: "Join our public community exchange events in the Bronx. Share your ideas, listen, learn and help improve community health together.",
  card: "home",
  alt: "Neighbors in conversation with a clinician in the Bronx.",
});

export default function EventsPage() {
  return (
    <div className="container interior exchange-events-page">
      <Link href="/#community-exchange" className="text-link exchange-back"><ArrowLeft size={19} /> Community Exchange</Link>
      <h1>BRAID Community Exchange Events</h1>
      <p className="lead">Let’s listen, learn and grow together.</p>
      <div className="page-copy about-copy">
        <p>
          Our events are open to the public. Join neighbors, community leaders and health care teams
          in two-way conversations about the health issues and ideas that matter to you.
        </p>
        <p>
          Your voice is an important part of building our Learning Health Care Community in the Bronx.
        </p>
      </div>

      <section className="exchange-events-list" aria-labelledby="upcoming-events">
        <h2 id="upcoming-events">Upcoming events</h2>
        {exchangeEvents.length > 0 ? (
          <div className="exchange-options">
            {exchangeEvents.map((event) => (
              <article className="exchange-card" key={event.name + event.date}>
                <h3>{event.name}</h3>
                <p className="exchange-event-date"><CalendarDays size={22} /> {event.date}</p>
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
