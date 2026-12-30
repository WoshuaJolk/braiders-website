import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function LoadingResource() {
  return (
    <div className="container interior resource-detail">
      <Link href="/resources" className="back-link"><ArrowLeft size={18} /> All resources</Link>
      <div className="loading-preview" role="status">Loading resource…</div>
    </div>
  );
}
