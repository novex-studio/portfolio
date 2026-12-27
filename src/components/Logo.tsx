import Link from "next/link";

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href="/#top"
      onClick={onClick}
      aria-label="NOVEX Studio, home"
      className="wide text-xl font-extrabold tracking-[-0.02em]"
    >
      NOVEX
    </Link>
  );
}
