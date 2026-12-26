import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { stores } from "@/lib/stores";

export const metadata: Metadata = {
  title: "T's Liquor & Terwillegar Town Liquor | Edmonton, AB",
  description:
    "Two Edmonton liquor stores: T's Liquor on 118 Ave and Terwillegar Town Liquor. Call, get directions, or shop online for beer, wine, spirits, and delivery.",
  alternates: { canonical: "https://tsliquoryeg.ca/" },
  openGraph: { url: "https://tsliquoryeg.ca/" },
};

export default function HomePage() {
  const ave = stores.ave118;
  const terw = stores.terwillegar;

  return (
    <>
      <SiteHeader current="home" />
      <main id="main">
        <section className="hero wrap">
          <p className="eyebrow">Edmonton liquor stores</p>
          <h1>T&apos;s Liquor &amp; Terwillegar Town Liquor — Edmonton, AB</h1>
          <p className="lede">
            Cold beer, wine, spirits, coolers, and delivery from two neighbourhood stores. Choose a
            location to call, get directions, or shop online.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={ave.shopUrl} target="_blank" rel="noopener noreferrer">
              Shop 118 Ave
            </a>
            <a className="btn btn-secondary" href={terw.shopUrl} target="_blank" rel="noopener noreferrer">
              Shop Terwillegar
            </a>
          </div>
        </section>

        <section className="locations wrap" id="locations">
          <h2>Two locations</h2>
          <div className="card-grid">
            <article className="location-card">
              <span className="pill">{ave.neighborhood}</span>
              <h3>
                <Link href={ave.slug}>{ave.name}</Link>
              </h3>
              <p className="meta">{ave.address}</p>
              <p className="meta">{ave.hours}</p>
              <p className="meta">{ave.delivery}</p>
              <div className="card-actions">
                <Link className="btn btn-primary" href={ave.slug}>
                  View 118 Ave
                </Link>
                <a className="btn btn-call" href={ave.phoneTel}>
                  Call {ave.phoneDisplay}
                </a>
                <a className="btn btn-secondary" href={ave.shopUrl} target="_blank" rel="noopener noreferrer">
                  Shop Online
                </a>
              </div>
            </article>

            <article className="location-card">
              <span className="pill">{terw.neighborhood}</span>
              <h3>
                <Link href={terw.slug}>{terw.name}</Link>
              </h3>
              <p className="meta">{terw.address}</p>
              <p className="meta">Shop online, call the store, or visit Terwillegar Blvd NW.</p>
              <div className="card-actions">
                <Link className="btn btn-primary" href={terw.slug}>
                  View Terwillegar
                </Link>
                <a className="btn btn-call" href={terw.phoneTel}>
                  Call {terw.phoneDisplay}
                </a>
                <a className="btn btn-secondary" href={terw.shopUrl} target="_blank" rel="noopener noreferrer">
                  Shop Online
                </a>
              </div>
            </article>
          </div>
        </section>
      </main>
      <SiteFooter />
      <div className="mobile-bar" role="navigation" aria-label="Choose a store">
        <a className="btn btn-call" href={ave.phoneTel}>
          Call 118
        </a>
        <a className="btn btn-secondary" href={terw.phoneTel}>
          Call Terw.
        </a>
        <a className="btn btn-primary" href="#locations">
          Stores
        </a>
      </div>
    </>
  );
}
