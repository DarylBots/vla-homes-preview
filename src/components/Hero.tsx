export function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-heading">
      <div className="hero-media">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/homes/jasper/mls-01-front-exterior.jpg"
          alt="1264 Jasper Street SW, a new-construction Craftsman with a wraparound porch"
        />
      </div>
      <div className="hero-shade" />
      <div className="container hero-copy">
        <p className="eyebrow light">VLA Homes by Vest Loans ATL · Metro Atlanta</p>
        <h1 id="hero-heading">
          Finished homes,
          <em> built for Metro Atlanta.</em>
        </h1>
        <p className="hero-lead">
          VLA Homes brings Vest Loans ATL&apos;s finished new-construction and renovated homes to
          buyers across Metro Atlanta — including SOBU, South of Buckhead, Intown Atlanta, Decatur,
          East Point, and Forest Park.
        </p>
        <div className="hero-actions">
          <a className="button" href="#homes">
            Explore Our Homes
          </a>
          <a className="button button-ghost" href="#interest">
            Join Interest List
          </a>
        </div>
      </div>
      <p className="hero-caption">1264 Jasper Street SW · Atlanta, Georgia</p>
    </section>
  );
}
