import { Link } from "./ui";

type EditorialCard = {
  title: string;
  image: string;
  description: string;
  href: string;
};

export function EditorialCards({ items, actionLabel = "Read More", actionHref }: {
  items: EditorialCard[];
  actionLabel?: string;
  actionHref?: string;
}) {
  return (
    <div className="local-stories-grid">
      {items.map((item) => (
        <article className="local-story" key={item.href}>
          <Link href={item.href} className="local-story-image" aria-label={`Read more: ${item.title}`}>
            <img src={item.image} alt={item.title} loading="lazy" decoding="async" />
          </Link>
          <div className="local-story-copy">
            <h3><Link href={item.href}>{item.title}</Link></h3>
            <p>{item.description}</p>
            <Link href={actionHref || item.href} className="local-story-read-more" aria-label={`${actionLabel} about ${item.title}`}>
              {actionLabel}
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
