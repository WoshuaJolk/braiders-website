import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { address, email, phone } from "../content";
import { Brand } from "./brand";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div id="get-involved" className="split contact">
          <div>
            <h2>Contact us</h2>
            <p>To join BRAID or ask a question, reach out to our team at Montefiore Medical Center.</p>
          </div>
          <address>
            <a href={`mailto:${email}`}><Mail />{email}</a>
            <a href={phone.url}><Phone />{phone.label}</a>
            <a href={address.url}><MapPin />{address.label}</a>
          </address>
        </div>
        <div className="footer-nav">
          <Brand />
          <nav aria-label="Footer">
            <Link href="/model">About BRAID</Link>
            <Link href="/team">Our Team</Link>
            <Link href="/experts">Our Experts</Link>
            <Link href="/braiders">Our BRAIDers</Link>
            <Link href="/resources">Health Resources</Link>
            <Link href="/scholarship">Scholarship</Link>
            <Link href="/events">Community Exchange Events</Link>
            <Link href="/#faq">Common Questions</Link>
            <Link href="/contact">Contact Us</Link>
          </nav>
        </div>
        <p className="copyright">
          © 2023 <a href="https://www.montefiore.org/">Montefiore Medical Center</a>. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
