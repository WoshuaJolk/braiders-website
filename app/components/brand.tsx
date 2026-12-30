import Image from "next/image";
import Link from "next/link";
import mark from "../mark.svg";

export function Brand() {
  return (
    <Link href="/" className="brand">
      <Image src={mark} width={48} height={54} alt="" unoptimized />
      <span className="wordmark">BRAID</span>
      <span className="brand-description">
        Bridging Research, Accurate<br />Information, &amp; Dialogue
      </span>
    </Link>
  );
}
