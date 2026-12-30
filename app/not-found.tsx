import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container interior">
      <h1>We couldn’t find that page.</h1>
      <div className="detail-actions">
        <Link href="/" className="button">Back to BRAID <ArrowRight size={20} /></Link>
        <Link href="/resources" className="text-link">Explore resources</Link>
      </div>
    </div>
  );
}
