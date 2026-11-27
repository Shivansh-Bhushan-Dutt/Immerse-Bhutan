import { Arrow, Button, Link } from "./ui";

const journeyStyles = [
  {
    title: "Tailor-Made Holidays",
    description: "Your Bhutan journey begins with you. Our travel designers bring together your interests, pace and curiosity to create journeys that feel entirely your own. From quiet Himalayan retreats and ancient monasteries to village stays, cultural encounters and journeys through Bhutan's remarkable landscapes, we open doors to experiences that bring you closer to the country and its people.",
  },
  {
    title: "Exclusive Group Trips",
    description: "Travel has a way of bringing like-minded people together. Our exclusive group Trips bring together curious travellers to experience Bhutan through its festivals, traditions, landscapes and everyday life. Thoughtfully designed around meaningful encounters and shared discoveries, each journey balances comfort with exploration, leaving room for spontaneity, connection and the unexpected.",
  },
  {
    title: "Immersive Thinking",
    description: "What does it mean to experience Bhutan truly? It could be understanding the philosophy of Gross National Happiness, spending time with local artisans, discovering the stories behind ancient monasteries, or simply observing life unfold in a Himalayan village. Through Immersive Thinking, we look beyond the usual itineraries to explore what interests you most. It is about the art of doing less, observing more, and finding meaning in the moments that make a journey memorable.",
  },
];

export function TravelIdeasOverview() {
  return (
    <section id="travel-ideas" className="travel-ideas-overview section-pad" aria-labelledby="travel-ideas-overview-heading">
      <div className="travel-ideas-intro">
        <svg className="travel-ideas-mark" viewBox="0 0 180 120" aria-hidden="true">
          <path d="M20 96c30-35 36-73 59-62 18 9 5 34 22 43 13 7 24-21 37-10 9 7 7 19 22 25M54 88V49m-10 15h20M105 65c15-25 28-28 41-19" />
          <circle cx="81" cy="19" r="10" />
        </svg>
        <span className="eyebrow">Ways to travel</span>
        <h2 id="travel-ideas-overview-heading">Travel Ideas</h2>
        <p>
          Discover Bhutan beyond the familiar. With Immerse Bhutan, your journey to the Land of the Thunder Dragon connects with the people, their culture and their way of life. 
          From tailor-made journeys and cultural explorations to sacred trails, Himalayan adventures, village encounters and wilderness escapes, every idea invites you to see Bhutan differently.
        </p>
        <p>
          We believe that meaningful travel begins with a deeper understanding of the places we visit. Our commitment is clear: respecting local traditions, celebrating living cultures, supporting communities and embracing responsible ways of exploring this remarkable Himalayan kingdom.
        </p>
        <Button href="/travel-ideas/">Explore More</Button>
        <Link className="travel-ideas-question" href="/travel-journal/good-questions/">
          Have a good travel question? Explore our travel insights or ask us. <Arrow />
        </Link>
      </div>
      <div className="journey-style-list">
        {journeyStyles.map((style, index) => (
          <article key={style.title}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h3>{style.title}</h3>
              <p>{style.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
