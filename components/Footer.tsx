const footerLinks = {
  "Quick Links": ["Our Story", "Contact", "Careers", "Store Locator"],
  "Help": ["Shipping", "Returns", "Sizing", "FAQs"],
  "Follow Us": ["Instagram", "Pinterest", "LinkedIn", "YouTube"]
};

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__grid">
        <div>
          <p className="logo">LOGO</p>
          <p>Thoughtfully designed objects that elevate every day.</p>
          <div className="footer-social">
            <a href="https://www.instagram.com" aria-label="Instagram">
              IG
            </a>
            <a href="https://www.pinterest.com" aria-label="Pinterest">
              PI
            </a>
            <a href="https://www.linkedin.com" aria-label="LinkedIn">
              IN
            </a>
            <a href="https://www.youtube.com" aria-label="YouTube">
              YT
            </a>
          </div>
        </div>

        {Object.entries(footerLinks).map(([heading, links]) => (
          <div key={heading}>
            <p className="footer-heading">{heading}</p>
            <ul>
              {links.map((link) => (
                <li key={link}>
                  <a href="#">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <p className="footer-heading">Contact</p>
          <p>+1 (555) 123-8654</p>
          <p>support@modernlifestyle.store</p>
          <p>Mon - Fri · 9am - 6pm EST</p>
        </div>
      </div>
      <div className="site-footer__bottom">
        <p>© {new Date().getFullYear()} Modern Lifestyle Store · All rights reserved</p>
        <div className="payment-icons">
          <span>VISA</span>
          <span>MC</span>
          <span>AMEX</span>
          <span>PAYPAL</span>
        </div>
      </div>
    </footer>
  );
}

