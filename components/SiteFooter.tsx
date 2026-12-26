import { AGE_NOTICE } from "@/lib/stores";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p className="age-notice">{AGE_NOTICE}</p>
        <p>
          T&apos;s Liquor (118 Ave) · 12311 118 Ave NW, Edmonton, AB T5L 2K2 ·{" "}
          <a href="tel:+17804889959">(780) 488-9959</a>
        </p>
        <p>
          Terwillegar Town Liquor · 5231 Terwillegar Blvd NW, Edmonton, AB T6R 2Z9 ·{" "}
          <a href="tel:+17804393533">(780) 439-3533</a>
        </p>
      </div>
    </footer>
  );
}
