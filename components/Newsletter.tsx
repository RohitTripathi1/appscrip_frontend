export function Newsletter() {
  return (
    <section className="newsletter">
      <div className="newsletter__content">
        <h2>Be the first to know</h2>
        <p>
          Join the newsletter to hear about new drops, seasonal edits, and design
          stories crafted by our studio.
        </p>
        <form className="newsletter__form">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            placeholder="Enter your email"
            required
            autoComplete="email"
          />
          <button type="submit">Subscribe</button>
        </form>
      </div>
    </section>
  );
}

