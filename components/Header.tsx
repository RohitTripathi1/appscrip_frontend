import Link from "next/link";

const navItems = ["Shop", "Bags", "Accessories", "Gifting", "Journal"];

export function Header() {
  return (
    <header className="site-header">
      <div className="site-header__top">
        <span>Free shipping on orders above $150</span>
        <div className="site-header__actions">
          <button aria-label="Change language">EN</button>
          <span>|</span>
          <button aria-label="Change currency">USD</button>
        </div>
      </div>

      <div className="site-header__main">
        <button className="icon-button" aria-label="Toggle menu">
          ☰
        </button>
        <Link href="/" className="logo" aria-label="Modern Lifestyle Store">
          LOGO
        </Link>
        <div className="header-icons">
          <button aria-label="Search" className="icon-button">
            🔍
          </button>
          <button aria-label="Wishlist" className="icon-button">
            ♡
          </button>
          <button aria-label="Account" className="icon-button">
            😊
          </button>
          <button aria-label="Cart" className="icon-button">
            🛒
          </button>
        </div>
      </div>

      <nav className="site-header__nav" aria-label="Primary navigation">
        <ul>
          {navItems.map((item) => (
            <li key={item}>
              <Link href={`/${item.toLowerCase()}`}>{item}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

