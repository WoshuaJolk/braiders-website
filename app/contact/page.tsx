import { Mail, MapPin, Phone } from "lucide-react";
import { address, email, phone } from "../content";
import { pageMetadata } from "../social";

export const metadata = pageMetadata({
  path: "/contact",
  title: "Contact Us",
  description: "Call or email the BRAID team at Montefiore Medical Center to join or ask a question.",
  card: "contact",
  alt: "Contact us. Neighbors in conversation with a clinician in the Bronx.",
});

export default function ContactPage() {
  return (
    <div className="container interior contact-page">
      <h1>Contact us</h1>
      <p className="lead">To join BRAID or ask a question, reach out to our team at Montefiore Medical Center.</p>
      <ul className="contact-options">
        <li>
          <Phone size={30} />
          <h2>Call us</h2>
          <a href={phone.url}>{phone.label}</a>
        </li>
        <li>
          <Mail size={30} />
          <h2>Email us</h2>
          <a href={`mailto:${email}`}>{email}</a>
        </li>
        <li>
          <MapPin size={30} />
          <h2>Find us</h2>
          <a href={address.url}>{address.label}</a>
        </li>
      </ul>
    </div>
  );
}
