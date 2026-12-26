import { MobileBar } from "@/components/MobileBar";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

type StorePageProps = {
  current: "118" | "terwillegar";
  name: string;
  neighborhood: string;
  address: string;
  phoneDisplay: string;
  phoneTel: string;
  hours?: string;
  delivery?: string;
  shopUrl: string;
  directionsUrl: string;
  categories: readonly string[];
  instagramHandle?: string;
  instagramUrl?: string;
  intro: string;
};

export function StorePage(props: StorePageProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LiquorStore",
    name: props.name,
    address: {
      "@type": "PostalAddress",
      streetAddress: props.address.split(",")[0],
      addressLocality: "Edmonton",
      addressRegion: "AB",
      postalCode: props.address.split(" ").slice(-2).join(" "),
      addressCountry: "CA",
    },
    telephone: props.phoneTel.replace("tel:", ""),
    url: props.shopUrl,
  };

  return (
    <>
      <SiteHeader current={props.current} />
      <main id="main">
        <section className="store-hero wrap">
          <p className="eyebrow">{props.neighborhood}</p>
          <h1>{props.name}</h1>
          <p className="lede">{props.intro}</p>
          <div className="cta-row">
            <a className="btn btn-primary" href={props.shopUrl} target="_blank" rel="noopener noreferrer">
              Shop Online &amp; Order Delivery
            </a>
            <a className="btn btn-call" href={props.phoneTel}>
              Call Now
            </a>
            <a className="btn btn-secondary" href={props.directionsUrl} target="_blank" rel="noopener noreferrer">
              Get Directions
            </a>
          </div>
          <div className="info-grid">
            <div className="info-panel">
              <strong>Address</strong>
              {props.address}
            </div>
            <div className="info-panel">
              <strong>Phone</strong>
              <a href={props.phoneTel}>{props.phoneDisplay}</a>
            </div>
            {props.hours ? (
              <div className="info-panel">
                <strong>Store Hours</strong>
                {props.hours}
              </div>
            ) : null}
            {props.delivery ? (
              <div className="info-panel">
                <strong>Delivery</strong>
                {props.delivery}
              </div>
            ) : null}
          </div>
        </section>

        <section className="section wrap">
          <h2>Shop by category</h2>
          <div className="category-grid">
            {props.categories.map((category) => (
              <a
                key={category}
                className="category-card"
                href={props.shopUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {category}
                <span>Shop</span>
              </a>
            ))}
          </div>
        </section>

        {props.instagramUrl && props.instagramHandle ? (
          <section className="section wrap">
            <h2>Follow the store</h2>
            <a
              className="social-link"
              href={props.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram {props.instagramHandle}
            </a>
          </section>
        ) : null}
      </main>
      <SiteFooter />
      <MobileBar callHref={props.phoneTel} directionsHref={props.directionsUrl} shopHref={props.shopUrl} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
