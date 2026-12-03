// The site header, in the style of Rouje and Agent Provocateur: a slim
// announcement bar, shop links on the left, the Cherié wordmark in the middle
// and the size finder on the right. On phones the links fold into a menu
// (a plain <details>, so it works without JavaScript).
import Link from "next/link";

const SHOP_LINKS = [
  { href: "/shop", label: "Shop all" },
  { href: "/shop?c=bras", label: "Bras" },
  { href: "/shop?c=briefs", label: "Briefs" },
  { href: "/shop?c=sets", label: "Sets" },
  { href: "/shop?c=lounge", label: "Lounge" },
];

const MORE_LINKS = [
  { href: "/fabric", label: "The fabric" },
  { href: "/size-finder", label: "Find your size" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  return (
    <>
      <div className="announce">
        <p className="wrap-wide announce-inner">
          <span>Made with seaweed-based fibre</span>
          <span className="announce-dot hide-sm" aria-hidden>
            ✦
          </span>
          <span className="hide-sm">First drop · Waitlist open</span>
          <span className="announce-dot hide-sm" aria-hidden>
            ✦
          </span>
          <Link href="/size-finder" className="hide-sm">
            Find your size in a minute
          </Link>
        </p>
      </div>
      <header className="site-header">
        <div className="wrap-wide header-grid">
          <details className="menu">
            <summary aria-label="Menu">
              <span className="menu-icon" aria-hidden />
              <span className="menu-text">Menu</span>
            </summary>
            <nav className="menu-panel" aria-label="Menu">
              {[...SHOP_LINKS, ...MORE_LINKS].map((l) => (
                <Link key={l.href} href={l.href}>
                  {l.label}
                </Link>
              ))}
            </nav>
          </details>

          <nav className="nav-left" aria-label="Shop">
            {SHOP_LINKS.slice(1).map((l) => (
              <Link key={l.href} href={l.href} className="nav-link">
                {l.label}
              </Link>
            ))}
            <Link href="/fabric" className="nav-link">
              The fabric
            </Link>
          </nav>

          <Link href="/" className="wordmark header-wordmark">
            Cherié
          </Link>

          <nav className="nav-right" aria-label="More">
            <Link href="/contact" className="nav-link hide-md">
              Contact
            </Link>
            <Link href="/size-finder" className="primary btn-small">
              Find your size
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}
