import type { ReactNode } from "react";
import { Link } from "../ui";
import { PhallusStoryContent } from "./phallus-story-content";

const photographs = {
  village: "/images/regions/ura-village.webp",
  temple: "/images/regions/kurjey-lhakhang.webp",
  weaving: "/images/experiences/weaving.jpg",
  Bhutanese: "/images/journal/Laughing-bhutanes.jpg",
  shop: "/images/journal/shop.jpg",
};

function HappinessStoryContent() {
  return <>
          <p className="journal-story-intro">What happens when a nation decides that economic growth should serve human happiness, rather than the other way around? <br/>
          When Ed Sheeran decided to perform in Bhutan, there was probably one question on the minds of many people who heard the announcement: <strong>Why Bhutan?</strong></p>
          <p className="journal-story-intro">Why would one of the world's biggest pop stars take his Mathematics Tour to a small Himalayan kingdom that rarely features on the global concert circuit? A country better known for its monasteries, prayer flags, mountain landscapes and Buddhist traditions than for international entertainment?</p>
          <hr />
          <p>On 24 January 2025, Sheeran performed at Changlimithang Stadium in Thimphu, making history as the first international music artist to hold a major concert in Bhutan. More than 20,000 people attended. The international media covered it as an unusual cultural milestone. Sheeran himself described the experience as extraordinary and even joked about moving to the country.</p>
          <p>But perhaps the more interesting question was not why Ed Sheeran went to Bhutan. It was what made Bhutan such an unusual destination in the first place.
            Here was a country that had spent decades protecting its cultural identity, regulating tourism and deliberately avoiding some of the excesses associated with modern development. And now it was welcoming a global music phenomenon.</p>
          <p className="journal-story-callout">Was Bhutan opening up to the world, or was it simply choosing how the world could enter?</p>
          <p>That distinction tells us a great deal about this extraordinary kingdom.</p>

          <section aria-labelledby="story-villages">
            <h2 id="story-villages">THE KING WHO ASKED A DIFFERENT QUESTION</h2>
            <p>In 1972, Bhutan's Fourth King, Jigme Singye Wangchuck, introduced an idea that would eventually become one of the country's most recognised contributions to global development thinking: Gross National Happiness (GNH).</p>
            <p>The idea was deceptively simple. Instead of judging the success of a country primarily by the growth of its Gross Domestic Product, why not consider whether its people were actually living better, healthier and more meaningful lives?</p>
            <p>GDP measures the monetary value of goods and services produced within a country. It tells us how much an economy produces, but not necessarily whether people are healthy, whether communities are thriving, whether the environment is deteriorating or whether people have time for their families.</p>
            <p>Bhutan wanted to look at the bigger picture. It did not reject economic growth. It questioned whether economic growth, by itself, could be considered development.
              This distinction matters. GNH is not a national happiness contest, nor is it a government asking people whether they smile enough. It is a development philosophy that places human well-being at the centre of public policy.</p>
            <section className="journal-story-tips" aria-labelledby="story-tips">
            <h2 id="story-tips">The philosophy rests on four pillars:</h2>
            <ul>
              <li>Sustainable and equitable socio-economic development.</li>
              <li>Preservation and promotion of culture.</li>
              <li>Conservation of the natural environment.</li>
              <li>Good governance.</li>
            </ul><br/>
          </section>
          <p>These are further translated into nine measurable domains, including psychological well-being, health, education, living standards, time use, community vitality, cultural resilience, ecological diversity and good governance.
            In other words, Bhutan attempts to measure not just what its economy earns, but what its society gains.</p>
          <p>The framework includes 33 indicators, supported by a much wider set of variables. The 2022 national survey recorded a GNH Index of 0.781, with 48.1% of the population classified as either extensively or deeply happy under the country's methodology.
            The interesting part is that happiness here is not simply a feeling. It is also about access to healthcare, education, adequate housing, community relationships, cultural continuity and the ability to balance work and life.</p>
          <p className="journal-story-callout">Perhaps the most important distinction is this: <strong>In Bhutan, economic development is considered a means to a better life, not the definition of one.</strong></p>
 
            <figure className="journal-story-figure">
              <img src={photographs.Bhutanese} alt="Traditional houses clustered in Ura village in the Bumthang valleys" loading="lazy" decoding="async" />
              <figcaption>Shared laughter and simple joys, reflecting the warmth of everyday life in Bhutan.</figcaption>
            </figure>
          </section>

          <section aria-labelledby="story-traditions">
            <h2 id="story-traditions">A COUNTRY THAT PUTS A PRICE ON VISITORS</h2>
            <p>Bhutan's approach to tourism offers one of the clearest illustrations of this philosophy. For years, the country became known for its high-value, low-volume tourism model. Rather than pursuing the largest possible number of international visitors, Bhutan sought to attract travellers who would contribute meaningfully to the economy while placing relatively little pressure on its environment and culture.</p>
            <p>One of the instruments used to achieve this is the <strong>Sustainable Development Fee (SDF).</strong></p>
            <p>International visitors currently pay over US$100 per person per night, subject to applicable exemptions and concessions. This is separate from accommodation, food, transport and other travel expenses. The policy is intended to support national development priorities, including conservation, healthcare and education. It is an interesting reversal of the usual tourism model.
              Most destinations compete to attract more tourists. More arrivals mean more hotel rooms, restaurants, flights, shopping and economic activity. Bhutan has historically tried to ask a different question: </p>
            <p className="journal-story-callout">How many visitors can the country accommodate without compromising the things that make it worth visiting?</p>
            <p>Of course, this model has its critics. Higher travel costs can make Bhutan inaccessible to many travellers, and the tourism industry must also generate livelihoods for local communities. 
              But the underlying principle remains significant. A destination does not necessarily become more successful simply because it welcomes more people.</p>
          </section>

          <section aria-labelledby="story-villages-2">
            <h2 id="story-villages-2">WHY BHUTAN IS SO GREEN: MORE THAN A BEAUTIFUL LANDSCAPE</h2>
            <p>One of the first things that strikes visitors to Bhutan is the quality of its natural landscape. Forested mountains, deep valleys, rivers, traditional settlements and relatively low levels of industrial development create an impression that is increasingly difficult to find in other parts of South Asia. 
              But Bhutan's environmental record is not simply a geographical accident. It is the result of deliberate policy.</p>
            <section className="journal-story-tips" aria-labelledby="story-tips-2">
            <h2 id="story-tips-2">Consider a few facts.</h2>
            <ul>
              <li>Approximately 72% of Bhutan's land area is covered by forests.</li>
              <li>The Constitution mandates that at least 60% of the country's total land area remain under forest cover for all time.</li>
              <li>More than half of the country's land area falls under protected areas and conservation landscapes.</li>
              <li>Bhutan is widely recognised as one of the world's few carbon-negative countries.</li>
            </ul><br/>
          </section>
          <p>The last point deserves particular attention. A carbon-negative country absorbs more carbon dioxide than it emits. Bhutan's extensive forests act as natural carbon sinks, while its relatively clean hydropower-based electricity system helps keep domestic emissions comparatively low.</p>
          <p>The country has also made hydropower an important economic sector, exporting electricity, particularly to India. 
            Its environmental commitment is therefore embedded in its economic structure and constitutional framework, rather than being limited to occasional conservation campaigns. This is perhaps one of Bhutan's most remarkable achievements:</p>
          <p className="journal-story-callout">Environmental protection is not treated as something to be considered after economic development. It is part of the definition of development itself.</p>
          <p>However, calling Bhutan completely untouched by pollution would be misleading. Urbanisation, increasing vehicle ownership, waste disposal, plastic consumption and construction are creating environmental pressures. Bhutan is not a country without environmental problems. It is a country that has made a conscious effort to prevent those problems from becoming the price of progress. And that is a much more meaningful achievement.</p>
          </section>

          <section aria-labelledby="story-slow-travel">
            <h2 id="story-slow-travel">THE PEOPLE BEHIND THE PHILOSOPHY: MARRIED TO BHUTAN</h2>
            <p>To understand Bhutan beyond its official policies and impressive environmental statistics, it is worth reading a rather different account of the country. 
              In<i> Married to Bhutan: How One Woman Got Lost, Said 'I Do,' and Found Bliss,</i> American writer Linda Leaming describes her personal journey of falling in love with Bhutan and eventually marrying a Bhutanese artist.</p>
            <p>First published in 2011, the book is a memoir rather than a novel. It offers an intimate, often humorous account of a foreigner's attempt to understand a society whose rhythms, customs and attitudes are very different from those she grew up with. 
              Leaming writes about learning the language, navigating cultural differences, discovering Buddhist philosophy and gradually becoming part of a community.</p>
            <p>What makes the book interesting is that it does not approach Bhutan simply as a beautiful travel destination. It explores the experience of living in a place where time, relationships, spirituality and material possessions can be understood differently. 
              One of its underlying observations is particularly relevant to the idea of Gross National Happiness.</p>
            <p>In many modern societies, life is organised around efficiency, schedules, productivity and the continuous acquisition of things. Bhutan offers a different perspective, where community, spirituality, cultural traditions and an acceptance of impermanence remain important parts of everyday life. Perhaps Bhutan's greatest lesson is not that people need fewer possessions to be happy.</p>
            <p className="journal-story-callout">It is that material possessions are only one part of a meaningful life.</p>
             <div className="journal-story-photo-pair">
              <figure>
                <img src={photographs.temple} alt="The temple buildings of Kurjey Lhakhang in Bumthang" loading="lazy" decoding="async" />
                <figcaption>Kurjey Lhakhang, a place to discover with local context and care.</figcaption>
              </figure>
              <figure>
                <img src={photographs.shop} alt="A Bhutanese artisan weaving a patterned textile on a loom" loading="lazy" decoding="async" />
                <figcaption>A smiling shopkeeper at her village store, offering a glimpse into everyday life in Bhutan.</figcaption>
              </figure>
            </div>
          </section>

          <section aria-labelledby="story-traditions-2">
            <h2 id="story-traditions-2">THE WORLD IS TAKING NOTICE: A DIFFERENT MEASURE OF PROGRESS</h2>
            <p>Bhutan's approach has attracted considerable international attention. The United Nations recognised happiness and well-being as universal aspirations through its 2011 resolution on happiness, followed by the establishment of the International Day of Happiness. </p>
            <p>The OECD has also examined Bhutan's Gross National Happiness framework as an important example of measuring progress beyond conventional economic indicators. What makes Bhutan particularly interesting is that its approach does not treat happiness as a vague emotional concept. It connects well-being to tangible aspects of everyday life: access to healthcare and education, cultural identity, environmental quality, community relationships and good governance.</p>
            <p>It is an ambitious idea, especially in a world where economic growth is so often treated as the ultimate measure of national success. Bhutan's philosophy also invites us to look beyond statistics and experience the country through its everyday rhythms. The quiet rituals of monasteries, the importance of family and community, the preservation of traditional architecture, the reverence for nature and the presence of Buddhist philosophy in daily life all offer glimpses into a different understanding of living well.</p>
            <p>Of course, happiness means different things to different people. Bhutan does not claim to have discovered a universal formula. What it offers is something perhaps more valuable: an alternative way of thinking about progress. And that is precisely what makes the country so fascinating.</p>
            <p><strong>PERHAPS THE REAL QUESTION IS NOT ABOUT HAPPINESS</strong></p>
            <p>There is a tendency to romanticise Bhutan. We see the monasteries, the prayer flags, the pristine forests, the traditional architecture and the idea of a country that chose happiness over wealth.</p>
            <p>But Bhutan is not a fairytale. It is a modern nation navigating the same questions that confront the rest of the world: jobs, education, economic opportunity, migration, technology and environmental sustainability. What makes it interesting is not that it has found all the answers. It is that it has chosen to ask a different set of questions.</p>
            <p>When a country protects forests through its Constitution, when tourism policy considers the carrying capacity of a destination, when development planning includes psychological well-being and community vitality, and when economic growth is treated as one component of national progress, it is making a very different statement about what success should look like.</p>
            <p>Perhaps that is what made Ed Sheeran's concert in Bhutan so interesting. A country that had long remained selective about how it opened itself to the world was now welcoming one of the world's most recognisable musicians. It was not necessarily abandoning its identity. It was finding a way to engage with the world on its own terms. And perhaps this is the question Bhutan leaves us with:</p>
            <p className="journal-story-callout">If a country can measure the growth of its economy, why shouldn't it also measure the quality of the lives that economy is supposed to serve?</p>
            <p>After all, a bigger economy is an achievement.</p>
            <p className="journal-story-callout">But a better life is the purpose.</p>
          </section>

          <footer className="journal-story-endnote">
            <p>Explore <Link href="/explore-bhutan/thimphu/">Thimphu</Link> or <Link href="/contact/">talk to us</Link> about a journey with time for the places and people along the way.</p>
            <p>Enjoyed this story? Join our newsletter below for more local perspectives, thoughtful journeys and discoveries from Bhutan.</p>
          </footer>
  </>;
}

// Add each Travel Story body here under the matching article ID from site.ts.
export const journalStoryContent: Record<string, { Body: () => ReactNode; photographs: string[] }> = {
  "bhutan-happiness": { Body: HappinessStoryContent, photographs: Object.values(photographs) },
  "bhutan-language-of-faith": { Body: PhallusStoryContent, photographs: ["/images/regions/chimi-lhakhang.webp", "/images/regions/punakha-dzong.webp", "/images/regions/punakha-bridge.webp"] },
};
