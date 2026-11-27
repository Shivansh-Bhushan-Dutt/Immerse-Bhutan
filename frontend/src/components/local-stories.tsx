import { IMG } from "@/data/site";
import { Link } from "./ui";

const stories = [
  {
    title: "Archery with Local Friends",
    image: IMG.people,
    description: "Around an archery ground, Bhutan’s national sport becomes a gathering of friends, conversation and friendly rivalry…",
    href: "/experiences/archery-with-local-friends/",
  },
  {
    title: "Inside a Valley Festival",
    image: IMG.festival,
    description: "Behind the masks, colours and movement, a valley festival offers a glimpse of Bhutan’s living traditions…",
    href: "/experiences/inside-a-valley-festival/",
  },
  {
    title: "Stories in Thimphu’s Architecture",
    image: IMG.thimphu,
    description: "Look closer at Thimphu’s buildings, where painted details, timber windows and sacred spaces invite a slower look…",
    href: "/explore-bhutan/thimphu/",
  },
];

export function LocalStories() {
  return (
    <section className="local-stories" aria-labelledby="local-stories-heading">
      <div className="local-stories-inner">
        <header className="local-stories-heading">
          <h2 id="local-stories-heading">Bhutan Journeys</h2>
          <p>
            A selection of thoughtful journeys to Bhutan, offering different ways to discover the country's landscapes, culture and living traditions.
          </p>
          {/* <p className="local-stories-note">
            <span>NB:</span> Some of what belongs here can’t be booked, scheduled or found on a map.
            A gesture. A ritual. A detail that only makes sense once you’re standing in the middle
            of it. We’ll tell you what it means. We won’t tell you exactly where to find it because
            that was never really the point.
          </p> */}
        </header>
        <div className="local-stories-grid">
          {stories.map((story) => (
            <article className="local-story" key={story.href}>
              <Link href={story.href} className="local-story-image" aria-label={`Read more: ${story.title}`}>
                <img src={story.image} alt={story.title} loading="lazy" decoding="async" />
              </Link>
              <div className="local-story-copy">
                <h3><Link href={story.href}>{story.title}</Link></h3>
                <p>{story.description}</p>
                <Link href={story.href} className="local-story-read-more" aria-label={`Read more about ${story.title}`}>Read More</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
