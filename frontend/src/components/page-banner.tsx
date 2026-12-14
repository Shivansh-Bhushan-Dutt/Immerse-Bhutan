import { Link } from "./ui";

type BreadcrumbItem = { label: string; href?: string };

export function PageBanner({
  title, image, imageAlt, intro, breadcrumbs, fullHeight = true,
}: {
  title: string;
  image: string;
  imageAlt: string;
  intro?: string;
  breadcrumbs: BreadcrumbItem[];
  fullHeight?: boolean;
}) {
  return (
    <div className="page-banner">
      <div className={fullHeight ? "destination-hero" : "page-banner-image"}>
        <img src={image} alt={imageAlt} fetchPriority="high" />
        <h1>{title}</h1>
      </div>
      <nav className="breadcrumb page-banner-breadcrumb" aria-label="Breadcrumb">
        <ol>
          <li><Link href="/">Home</Link></li>
          {breadcrumbs.map((item, index) => (
            <li key={`${item.label}-${index}`}>
              <span aria-hidden="true">/</span>
              {item.href ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
            </li>
          ))}
        </ol>
      </nav>
      {intro && <div className="page-banner-copy"><p>{intro}</p></div>}
    </div>
  );
}
