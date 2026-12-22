"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Link, Logo } from "../ui";
import { destinations } from "@/data/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  useEffect(() => {
    const compactHeader = window.matchMedia("(max-width: 1024px)");
    const closeOnDesktop = () => {
      if (!compactHeader.matches) setOpen(false);
    };
    compactHeader.addEventListener("change", closeOnDesktop);
    return () => compactHeader.removeEventListener("change", closeOnDesktop);
  }, []);
  return (
    <header className="site-header">
      <div className="header-inner">
        <nav className="nav-side nav-left" aria-label="Primary navigation">
          <Link href="/about/">About</Link>
          <div className="nav-drop">
            <Link href="/explore-bhutan/">Explore Bhutan</Link>
            <div className="dropdown">
              {destinations.map(([x]) => (
                <Link key={x} href={`/explore-bhutan/${x.toLowerCase()}/`}>
                  {x}
                </Link>
              ))}
            </div>
          </div>
          <div className="nav-drop">
            {/* <Link href="/travel-ideas/">Travel Ideas</Link> */}
            <div className="dropdown">
              {["Cultural", "Adventure", "Wellness", "Family", "Slow Travel"].map((x) => (
                <Link key={x} href={`/travel-ideas/${x.toLowerCase().replace(" ", "-")}/`}>
                  {x}
                </Link>
              ))}
            </div>
          </div>
        </nav>
        <Logo />
        <nav className="nav-side nav-right" aria-label="Secondary navigation">
          <Link href="/experiences/">Experiences</Link>
          <Link href="/journeys/">Journeys</Link>
          <div className="nav-drop">
            <Link href="/travel-journal/">Journal</Link>
            <div className="dropdown">
              {["Travel Stories", "Good Questions", "HyperLocal"].map((x) => (
                <Link key={x} href={`/travel-journal/${x.toLowerCase().replace(" ", "-")}/`}>
                  {x}
                </Link>
              ))}
            </div>
          </div>
          <Link href="/contact/">Contact</Link>
          <Link className="trade-link" href="/trade-partners/">
            Trade Partners
          </Link>
        </nav>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          <span>{open ? "Close" : "Menu"}</span>
          <span className="menu-toggle-icon" aria-hidden="true"><i /><i /></span>
        </button>
      </div>
      {open && (
        <nav id="mobile-navigation" className="mobile-menu" aria-label="Mobile navigation" onClick={() => setOpen(false)}>
          {[
            ["About", "/about/"],
            ["Explore Bhutan", "/explore-bhutan/"],
            // ["Travel Ideas", "/travel-ideas/"],
            ["Experiences", "/experiences/"],
            ["Journeys", "/journeys/"],
            ["Travel Journal", "/travel-journal/"],
            ["Sustainability", "/sustainability/"],
            ["Contact", "/contact/"],
            ["Trade Partners", "/trade-partners/"],
          ].map(([x, h]) => (
            <Link key={x} href={h}>
              {x}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

