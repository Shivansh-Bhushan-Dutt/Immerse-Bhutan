import Link from "next/link";
import Image from "next/image";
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
    {/* <Arrow /> */}
  </Link>
);

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Immerse Bhutan home">
      <Image
        src="/logo.png"
        alt="Immerse Bhutan"
        width={2574}
        height={1166}
        sizes="(max-width: 760px) 124px, (max-width: 1024px) 145px, (max-width: 1280px) 104px, 145px"
        preload
      />
    </Link>
  );
}

