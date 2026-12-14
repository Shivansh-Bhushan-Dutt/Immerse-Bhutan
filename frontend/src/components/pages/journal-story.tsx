import { articles, journalHref } from "@/data/site";
import credits from "../../../public/images/regions/credits.json";
import { EditorialCards } from "../editorial-cards";
import { Newsletter } from "../newsletter";
import { Link } from "../ui";

export const roadEastStoryPath = journalHref(articles[0]);

const photographs = {
  village: "/images/regions/ura-village.webp",
  temple: "/images/regions/kurjey-lhakhang.webp",
  weaving: "/images/experiences/weaving.jpg",
};

export function JournalStoryPage() {
  const story = articles[0];
  const related = articles.filter((article) => journalHref(article) !== roadEastStoryPath);
  const photoCredits = credits.filter((credit) => Object.values(photographs).includes(credit.image));

  return (
    <main className="journal-story-page">
      <article aria-labelledby="journal-story-title">
        <header className="journal-story-title journal-story-shell">
          <h1 id="journal-story-title">{story.title}</h1>
        </header>
        <figure className="journal-story-cover journal-story-shell">
          <img src={story.image} alt="A Bhutanese valley, with traditional buildings beneath forested mountains and snowy peaks" fetchPriority="high" />
        </figure>

        <div className="journal-story-body journal-story-shell">
          <p className="journal-story-byline">
            <Link href="/travel-journal/travel-stories/">{story.cat}</Link>
            <span aria-hidden="true"> · </span>
            <time dateTime="2025-03-18">{story.date}</time>
          </p>
          <p className="journal-story-intro">
            There is a Bhutan you recognise from photographs: a monastery above a valley, a sweep
            of forest, prayer flags against the sky. Then there is the Bhutan that comes into focus
            between those views. Follow the road towards the central valleys and make room for
            the smaller discoveries: a village lane, a patient pair of hands, a conversation that
            changes the shape of an afternoon.
          </p>
          <p className="journal-story-intro">
            These notes are an invitation to travel with fewer demands on the day. Let the
            landscape set the pace, and give the places between your destinations the same
            attention as the destinations themselves.
          </p>
          <hr />
          <p>
            A road journey can become a collection of distances: how far to the next valley,
            how long until the next stop. In Bhutan, it is worth leaving those calculations
            in the background for a while. Watch the forest gather around a bend. Notice how
            a cluster of houses sits against the hillside, or how cultivated land gives way
            to trees. The journey begins to feel different when you have time to look.
          </p>
          <p>
            Travelling east from the western valleys towards Bumthang is an opportunity to
            make that shift. The pleasure lies as much in the pauses as in the arrival. A
            walk before continuing, a shared cup of tea or an unplanned conversation can
            become the moment around which you remember a whole day.
          </p>

          <section aria-labelledby="story-villages">
            <h2 id="story-villages">The quieter rhythm of a village</h2>
            <p>
              In the central valleys, leave time to explore on foot. Around Ura, the shape
              of the village and its relationship with the surrounding landscape invite a
              closer look. Follow your local guide’s lead, ask before entering a home or
              photographing someone, and allow a walk to unfold without turning every
              encounter into a stop on a list.
            </p>
            <figure className="journal-story-figure">
              <img src={photographs.village} alt="Traditional houses clustered in Ura village in the Bumthang valleys" loading="lazy" decoding="async" />
              <figcaption>Ura village, where the built landscape and the valley belong to the same view.</figcaption>
            </figure>
            <p className="journal-story-callout">
              Leave a little space in the day. The details that stay with you rarely announce
              themselves in advance.
            </p>
            <p>
              There is no need to search for a perfect scene. Look at the timber of a window,
              the meeting of a lane and a field, or the way a doorway frames the mountains.
              Everyday details can say as much about a place as its celebrated landmarks,
              especially when someone who knows the valley helps you understand what you see.
            </p>
          </section>

          <section aria-labelledby="story-traditions">
            <h2 id="story-traditions">Sacred places and creative hands</h2>
            <p>
              Bumthang’s temples offer another way into the valleys. At places such as
              Kurjey Lhakhang, begin by listening. A local guide can give context to the
              buildings and the traditions associated with them, while helping you follow
              the customs of a working religious place. Sometimes the most thoughtful
              response is simply to spend a little longer and put the camera away.
            </p>
            <p>
              The same attention belongs in a workshop. Watching a weaver work draws the eye
              from the finished textile to the sequence of decisions that makes it possible:
              colour, pattern, tension and repetition. Ask questions with curiosity, give
              the maker room to work and, if you choose to buy something, take time to
              understand whose skill you are supporting.
            </p>
            <div className="journal-story-photo-pair">
              <figure>
                <img src={photographs.temple} alt="The temple buildings of Kurjey Lhakhang in Bumthang" loading="lazy" decoding="async" />
                <figcaption>Kurjey Lhakhang, a place to discover with local context and care.</figcaption>
              </figure>
              <figure>
                <img src={photographs.weaving} alt="A Bhutanese artisan weaving a patterned textile on a loom" loading="lazy" decoding="async" />
                <figcaption>A closer look at the patience and skill behind a handwoven textile.</figcaption>
              </figure>
            </div>
            <p className="journal-story-callout">
              A valley becomes more than a view when you begin to notice the lives, beliefs
              and skills that give it character.
            </p>
          </section>

          <section aria-labelledby="story-slow-travel">
            <h2 id="story-slow-travel">Make room for the road</h2>
            <p>
              A slower journey is shaped by choices made before you arrive. Resist the urge
              to connect too many places in too few days. Mountain roads ask for time, and
              a full day of driving leaves a different kind of energy from a morning spent
              walking. Let your route make room for both movement and rest.
            </p>
            <p>
              Stay long enough for a valley to become familiar. Revisit a lane in a different
              light, return to a place that caught your attention, or leave an afternoon
              open. You do not have to fill every hour to come away with a rich sense of
              somewhere. Sometimes having fewer plans makes it easier to be present.
            </p>
          </section>

          <section className="journal-story-tips" aria-labelledby="story-tips">
            <h2 id="story-tips">If you are planning a journey through Bhutan’s quieter valleys</h2>
            <ul>
              <li><strong>Give transfers their own time.</strong> Build a realistic route with your local travel team, allowing for road conditions and pauses along the way.</li>
              <li><strong>Stay a little longer.</strong> Choose time in a valley over adding another destination simply to complete a list.</li>
              <li><strong>Walk with local context.</strong> Let a guide connect the landscape with the stories, customs and everyday life around you.</li>
              <li><strong>Visit with care.</strong> Ask before taking portraits, respect temple guidance and remember that villages and workshops are people’s homes and workplaces.</li>
            </ul>
          </section>

          <footer className="journal-story-endnote">
            <p>Explore <Link href="/explore-bhutan/bumthang/">Bumthang</Link> or <Link href="/contact/">talk to us</Link> about a journey with time for the places and people along the way.</p>
            <p>Enjoyed this story? Join our newsletter below for more local perspectives, thoughtful journeys and discoveries from Bhutan.</p>
          </footer>
        </div>
      </article>

      <section className="local-stories journal-story-related" aria-labelledby="related-stories-heading">
        <div className="local-stories-inner">
          <header className="local-stories-heading"><h2 id="related-stories-heading">Related Stories</h2></header>
          <EditorialCards items={related.map((article) => ({ title: article.title, image: article.image, description: article.excerpt, href: journalHref(article) }))} />
        </div>
      </section>
      <nav className="journal-story-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link><span aria-hidden="true">/</span>
        <Link href="/travel-journal/">Travel Journal</Link><span aria-hidden="true">/</span>
        <Link href="/travel-journal/travel-stories/">Travel Stories</Link><span aria-hidden="true">/</span>
        <span aria-current="page">{story.title}</span>
      </nav>
      <Newsletter />
    </main>
  );
}
