import Link from "next/link";

export function SiteHeader({ current }: { current?: "home" | "118" | "terwillegar" }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/">
          <span className="brand-mark" aria-hidden="true">
            T
          </span>
          <span className="brand-text">
            T&apos;s Liquor
            <small>Edmonton, AB</small>
          </span>
        </Link>
        <nav className="nav" aria-label="Store locations">
          <Link href="/118-ave" aria-current={current === "118" ? "page" : undefined}>
            118 Ave
          </Link>
          <Link href="/terwillegar" aria-current={current === "terwillegar" ? "page" : undefined}>
            Terwillegar
          </Link>
        </nav>
      </div>
    </header>
  );
}
