import Link from "next/link";
import type { ReactNode } from "react";
export { default as Link } from "next/link";
export const Arrow = () => <span aria-hidden="true">↗</span>;

export const Button = ({
  href,
  children,
  light = false,
}: {
  href: string;
  children: ReactNode;
  light?: boolean;
}) => (
  <Link href={href} className={`button ${light ? "button-light" : ""}`}>
    {children}
    <Arrow />
  </Link>
);

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Immerse Bhutan home">
      <svg viewBox="0 0 80 28" aria-hidden="true">
        <path d="M5 22c13-2 20-15 33-13 9 1 14 10 23 8 5-1 8-5 14-7M18 19c8-1 12-8 20-7 7 0 11 6 17 6" />
        <circle cx="40" cy="4" r="2" />
      </svg>
      <strong>IMMERSE</strong>
      <span>BHUTAN</span>
    </Link>
  );
}

