import { footerLogos, footerNavigation } from "@/data/footer";
import { Link } from "../ui";
import { SocialIcon, type SocialPlatform } from "./social-icon";

const socialProfiles: { platform: SocialPlatform; url?: string }[] = [
  { platform: "Instagram", url: process.env.INSTAGRAM_URL },
  { platform: "Facebook", url: process.env.FACEBOOK_URL },
  { platform: "LinkedIn", url: process.env.LINKEDIN_URL },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <nav className="footer-navigation" aria-label="Footer navigation">
        {footerNavigation.map(([label, href]) => label === "Travel Journal" ? (
          <div className="footer-journal" key={href}>
            <Link href={href}>{label}<svg viewBox="0 0 12 12" aria-hidden="true"><path d="m3 4.5 3 3 3-3" /></svg></Link>
            <div className="footer-journal-menu">
              <Link href="/travel-journal/travel-stories/">Travel Stories</Link>
              <Link href="/travel-journal/good-questions/">Good Questions</Link>
              <Link href="/travel-journal/hyperlocal/">HyperLocal</Link>
            </div>
          </div>
        ) : <Link key={href} href={href}>{label}</Link>)}
      </nav>
      <div className="footer-contact-row">
        {process.env.CONTACT_EMAIL ? (
          <a href={`mailto:${process.env.CONTACT_EMAIL}`}>{process.env.CONTACT_EMAIL}</a>
        ) : <Link href="/contact/">Contact Immerse Bhutan</Link>}
      </div>
      <nav className="footer-socials" aria-label="Social media">
        {socialProfiles.map(({ platform, url }) => (
          <a
            key={platform}
            href={url || `/contact/?topic=${platform.toLowerCase()}`}
            aria-label={url ? `Immerse Bhutan on ${platform}` : `Contact Immerse Bhutan about ${platform}`}
            {...(url ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            <SocialIcon platform={platform} />
          </a>
        ))}
      </nav>
      <div className="footer-affiliations" aria-label="Tourism organisations and initiatives">
        {footerLogos.map((logo) => (
          <div className="footer-affiliation" key={logo.src} style={{ width: logo.width, aspectRatio: `${logo.crop.width} / ${logo.crop.height}` }}>
            <img
              src={logo.src}
              alt={logo.alt}
              decoding="async"
              width={logo.sourceWidth}
              height={logo.sourceHeight}
              style={{
                width: `${logo.sourceWidth / logo.crop.width * 100}%`,
                height: `${logo.sourceHeight / logo.crop.height * 100}%`,
                left: `${-logo.crop.left / logo.crop.width * 100}%`,
                top: `${-logo.crop.top / logo.crop.height * 100}%`,
              }}
            />
          </div>
        ))}
      </div>
      <div className="footer-copyright">
        <span>© {new Date().getFullYear()} Immerse Bhutan. All rights reserved.</span>
        <div className="footer-legal">
          <Link href="/terms/">Terms and Conditions</Link>
          <Link href="/privacy/">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}

