import type { CSSProperties } from "react";
import { IMG, destinations, journeys, articles, experienceNames, routeInfo, slugify, journalHref } from "@/data/site";
import { detailRoutes, getPageInfo, travelIdeas } from "@/data/routes";
import { Button, Link } from "../ui";
import { Journal } from "../journal";
import { Newsletter } from "../newsletter";
import { FormBlock } from "../forms/enquiry-form";
import { EditorialCards } from "../editorial-cards";
import { PageBanner } from "../page-banner";

export function PageHero({
  info,
}: {
  info: { title: string; eyebrow: string; intro: string; image: string };
}) {
  return (
    <section className="page-hero" style={{ "--bg": `url(${info.image})` } as CSSProperties}>
      <div className="shade" />
      <div>
        <span className="eyebrow light">{info.eyebrow}</span>
        <h1>{info.title}</h1>
        <p>{info.intro}</p>
      </div>
    </section>
  );
}

export function ListingPage({ kind, category }: { kind: "destinations" | "journeys" | "experiences" | "journal"; category?: string }) {
  const baseInfo =
    routeInfo[
      kind === "destinations"
        ? "/explore-bhutan/"
        : kind === "journal"
          ? "/travel-journal/"
          : `/${kind}/`
    ];
  const info = category ? { ...baseInfo, title: articles.find((article) => slugify(article.cat) === category)?.cat || baseInfo.title } : baseInfo;
  if (kind === "journeys") return (
    <main className="journeys-index">
      <PageBanner title="Journeys" image={info.image} imageAlt="Tiger’s Nest monastery on the forested cliffs above Paro" breadcrumbs={[{ label: "Journeys" }]} fullHeight />
      <section className="local-stories" aria-labelledby="journeys-heading">
        <div className="local-stories-inner">
          <header className="local-stories-heading">
            <h2 id="journeys-heading">Bhutan Journeys</h2>
            <p>A selection of thoughtful journeys to Bhutan, offering different ways to discover the country's landscapes, culture and living traditions.</p>
          </header>
          <EditorialCards items={journeys.map((journey) => ({
            title: journey.title,
            image: journey.image,
            description: journey.text,
            href: `/journeys/${slugify(journey.title)}/`,
          }))} />
        </div>
      </section>
      <Newsletter />
    </main>
  );
  if (kind === "journal") return (
    <main className="journal-index">
      <PageBanner title={info.title} image={info.image} imageAlt="A Bhutanese village beneath the Himalayan mountains" breadcrumbs={category ? [{ label: "Travel Journal", href: "/travel-journal/" }, { label: info.title }] : [{ label: "Travel Journal" }]} />
      <section className="local-stories" aria-labelledby="journal-listing-heading">
        <div className="local-stories-inner">
          <header className="local-stories-heading">
            <h2 id="journal-listing-heading">{category ? info.title : "Latest from the journal"}</h2>
          </header>
          <EditorialCards items={articles
            .filter((article) => !category || slugify(article.cat) === category)
            .map((article) => ({
              title: article.title,
              image: article.image,
              description: article.excerpt,
              href: journalHref(article),
            }))} />
        </div>
      </section>
      <Newsletter />
    </main>
  );
  const items: { title: string; image: string; text: string; href: string; meta?: string; cat?: string }[] =
    kind === "destinations"
      ? destinations.map(([title, image]) => ({
          title,
          image,
          href: `/explore-bhutan/${slugify(title)}/`,
          text: "Living culture, layered history and landscapes that invite a slower pace.",
        }))
      : experienceNames.map((title, i) => ({
          title,
          href: `/experiences/${slugify(title)}/`,
          image: [IMG.people, IMG.village, IMG.festival, IMG.tiger][i % 4],
          text: ["Local Life", "Culture", "Festivals", "Nature"][i % 4],
        }));
  return (
    <main>
      <PageHero info={info} />
      <div className="breadcrumb">
        <Link href="/">Home</Link>
        <span>—</span>
        <span>{info.eyebrow}</span>
      </div>
      <section className="listing section-pad">
        <header className="section-heading">
          <span className="eyebrow">Look deeper</span>
          <h2>
            {kind === "experiences"
              ? "Encounters, not attractions"
              : "Four valleys, many worlds"}
          </h2>
        </header>
        <div className={`listing-grid ${kind}`}>
          {items.map((item, i) => (
            <Link
              href={item.href}
              className="listing-item"
              key={item.title}
            >
              <div>
                <img loading="lazy" decoding="async" src={item.image} alt={item.title} />
              </div>
              <span>
                {(i + 1).toString().padStart(2, "0")} · {item.meta || item.cat || item.text}
              </span>
              <h3>{item.title}</h3>
              <b>
                Discover
              </b>
            </Link>
          ))}
        </div>
      </section>
      <Newsletter />
    </main>
  );
}

export function TravelIdeasPage() {
  const info = getPageInfo("/travel-ideas/");
  return (
    <main>
      <PageBanner title={info.title} image={info.image} imageAlt="Masked dancers at a Bhutanese valley festival" breadcrumbs={[{ label: "Travel Ideas" }]} />
      <section className="local-stories travel-ideas-cards" aria-labelledby="travel-ideas-heading">
        <div className="local-stories-inner">
          <header className="local-stories-heading"><h2 id="travel-ideas-heading">Follow your curiosity</h2></header>
          <EditorialCards actionLabel="Enquiry" actionHref="/contact/" items={travelIdeas.map(([title, description, image]) => ({
            title, description, image, href: `/travel-ideas/${slugify(title)}/`,
          }))} />
        </div>
      </section>
      <Newsletter />
    </main>
  );
}

export function StandardPage({ path }: { path: string }) {
  const isContact =
    path === "/contact/" || path === "/journey-enquiry/" || path === "/trade-partners/";
  const info = routeInfo[path] || { ...routeInfo["/contact/"], title: "Plan your Bhutan journey", eyebrow: "Journey enquiry" };
  const usePageBanner = ["/about/", "/contact/", "/trade-partners/"].includes(path);
  return (
    <main>
      {usePageBanner ? (
        <PageBanner title={info.title} image={info.image} imageAlt={path === "/about/" ? "Friends gathering at a Bhutanese archery ground" : path === "/contact/" ? "A riverside village and prayer-flag bridge in Bhutan" : "Tiger’s Nest monastery above the Paro valley"} breadcrumbs={[{ label: info.eyebrow }]} />
      ) : (
        <>
          <PageHero info={info} />
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span>—</span>
            <span>{info.eyebrow}</span>
          </div>
        </>
      )}
      <section className="editorial-page section-pad">
        <div>
          <span className="eyebrow">Our point of view</span>
          <h2>
            {path === "/about/"
              ? "Personal, thoughtful, locally informed"
              : path === "/sustainability/"
                ? "A lighter way to move through the world"
                : path === "/trade-partners/"
                  ? "Deep roots. Clear communication."
                  : "Let’s shape something memorable"}
          </h2>
        </div>
        <div>
          <p className="lead">
            Bhutan asks us to pay attention. To the pace of a valley, the skill in a handwoven
            textile, the meaning held in a shared meal. Our role is to make room for those moments.
          </p>
          <p>
            We work with trusted local people and approach every journey as a collaboration. There
            are no off-the-shelf answers—only thoughtful choices informed by experience,
            conversation and care.
          </p>
        </div>
      </section>
      {isContact ? (
        <section className="form-section section-pad">
          <header>
            <span className="eyebrow">Enquiry</span>
            <h2>Tell us a little about you</h2>
            <p>
              All fields are required. We use your details only to respond to your
              enquiry.
            </p>
          </header>
          <FormBlock trade={path === "/trade-partners/"} journey={path === "/journey-enquiry/"} />
        </section>
      ) : (
        <>
          <section className="values section-pad">
            {[
              "Local knowledge",
              "Genuine connection",
              "Time to notice",
              "Care in every detail",
            ].map((x, i) => (
              <article key={x}>
                <span>0{i + 1}</span>
                <h3>{x}</h3>
                <p>Travel designed with curiosity, respect and a deep understanding of place.</p>
              </article>
            ))}
          </section>
          <section
            className="cta-image"
            style={{ "--bg": `url(${IMG.paro})` } as CSSProperties}
          >
            <h2>
              Let Bhutan
              <br />
              stay with you.
            </h2>
            <Button href="/contact/">Start planning</Button>
          </section>
        </>
      )}
    </main>
  );
}

export function DetailPage({ path }: { path: string }) {
  const info = detailRoutes[path];
  const title = info.title;
  const type = path.split("/").filter(Boolean)[0];
  return (
    <main>
      <PageHero info={info} />
      <div className="breadcrumb">
        <Link href="/">Home</Link>
        <span>—</span>
        <Link href={`/${type}/`}>{type.replaceAll("-", " ")}</Link>
        <span>—</span>
        <span>{title}</span>
      </div>
      <article className="detail section-pad">
        <aside>
          <span>In this story</span>
          <a href="#overview">Overview</a>
          <a href="#discover">What to discover</a>
          <a href="#know">Good to know</a>
        </aside>
        <div>
          <section id="overview">
            <span className="eyebrow">A sense of place</span>
            <h2>Where the journey becomes personal</h2>
            <p className="lead">
              There is a particular pleasure in arriving slowly—watching the landscape change,
              hearing the stories behind what you see and allowing a place to reveal itself on its
              own terms.
            </p>
            <p>
              Our approach brings context to every encounter while leaving enough freedom for
              discovery. Time with knowledgeable local hosts opens a window onto both Bhutan’s
              enduring traditions and its contemporary life.
            </p>
          </section>
          <blockquote>
            “The most memorable journeys are often made of quiet moments you never planned.”
          </blockquote>
          <section id="discover">
            <h2>What you might discover</h2>
            <div className="detail-points">
              {[
                "A deeper cultural perspective",
                "Meetings with local makers",
                "Unhurried time in nature",
                "Stories carried through generations",
              ].map((x, i) => (
                <div key={x}>
                  <span>0{i + 1}</span>
                  <h3>{x}</h3>
                </div>
              ))}
            </div>
          </section>
          <section id="know">
            <h2>Good to know</h2>
            <p>
              Every experience is adapted to the season, local context and your interests. Speak
              with us for thoughtful, current advice.
            </p>
            <Button href={`/journey-enquiry/?journey=${encodeURIComponent(title)}`}>Enquire about this journey</Button>
          </section>
        </div>
      </article>
      <Journal />
    </main>
  );
}

