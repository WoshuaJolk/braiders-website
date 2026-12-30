import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function LoadingProfile() {
  return (
    <div className="container interior library">
      <Link href="/braiders" className="back-link"><ArrowLeft size={18} /> All BRAIDers</Link>
      <div className="loading-preview" role="status">Loading BRAIDer resources…</div>
    </div>
  );
}
