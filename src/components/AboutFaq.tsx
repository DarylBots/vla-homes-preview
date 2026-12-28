const faqs = [
  {
    question: "Where does VLA Homes focus?",
    answer:
      "VLA Homes markets finished new-construction and renovated homes across Metro Atlanta, including SOBU — South of Buckhead — Intown Atlanta, Decatur, East Point, and Forest Park. Tell us the city, neighborhood, or county you have in mind.",
  },
  {
    question: "How does an inquiry work?",
    answer:
      "Share how to reach you, the property or home type you want, when you plan to move, and your preferred area. A VLA Homes representative or realtor will follow up. You can also open any currently selling home and choose Inquire About This Home.",
  },
  {
    question: "Can you connect me with a mortgage professional?",
    answer:
      "Yes. The interest list asks whether you would like to connect with a mortgage professional. Vest Loans ATL can help start that conversation; financing details are confirmed with the lender you choose.",
  },
  {
    question: "Who receives my inquiry?",
    answer:
      "Your contact information and home preferences are shared with VLA Homes (Vest Loans ATL) and The Kind Team at Compass to respond to your inquiry.",
  },
  {
    question: "How can I contact VLA Homes directly?",
    answer:
      "Email info@vestloansatl.com. Plans, pricing, and timing are specific to each home and should be confirmed directly before you make plans.",
  },
];

export function AboutFaq() {
  return (
    <>
      <section className="section" id="about" aria-labelledby="about-heading">
        <div className="container about-grid">
          <figure className="about-figure">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/homes/jasper/mls-02-front-exterior-wide.jpg"
              alt="Street view of the finished Craftsman at 1264 Jasper Street SW"
            />
            <figcaption>1264 Jasper Street SW, Atlanta</figcaption>
          </figure>
          <div>
            <p className="eyebrow">About VLA Homes</p>
            <h2 id="about-heading">
              Built by Vest Loans ATL.
              <em> Sold as VLA Homes.</em>
            </h2>
            <p className="lead">
              Vest Loans ATL develops and builds residential properties across Metro Atlanta. VLA
              Homes is the brand under which those finished homes are marketed and sold.
            </p>
            <p>
              Sales are presented alongside The Kind Team at Compass and partner brokerages. The
              work covers new construction and renovation — from west Atlanta and SOBU to Decatur,
              East Point, and Forest Park.
            </p>
            <p>
              A home search is about the street you want, the rooms you need, and the timing that
              fits. This site is the place to see the current inventory and start that conversation.
            </p>
            <a className="text-link" href="#interest">
              Tell us what you are looking for
            </a>
          </div>
        </div>
      </section>

      <section className="section section-alt" id="questions" aria-labelledby="questions-heading">
        <div className="container faq-grid">
          <div>
            <p className="eyebrow">Before you begin</p>
            <h2 id="questions-heading">
              A little clarity.
              <em> A good first step.</em>
            </h2>
            <p className="section-copy">
              Have a question about a home or a neighborhood? Start here, or write to{" "}
              <a href="mailto:info@vestloansatl.com">info@vestloansatl.com</a>.
            </p>
          </div>
          <div className="faq-list">
            {faqs.map((item, index) => (
              <details key={item.question} open={index === 0}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
