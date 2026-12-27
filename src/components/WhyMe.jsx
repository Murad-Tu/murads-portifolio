import { whyChooseMe } from '../data/portfolioData';

export default function WhyMe() {
  return (
    <section id="why-me" className="why-section">
      <div className="container why-grid">
        <div>
          <span className="eyebrow" style={{ color: '#ff6b72' }}>
            Why Work With Me
          </span>
          <h2 className="section-heading">
            Why Choose <span>Murad Tuna</span>?
          </h2>
          <p className="section-subtitle">
            I focus on clean engineering, fast delivery, and thoughtful design so your product
            feels premium and performs reliably.
          </p>
          <a href="#contact" className="btn btn-primary">
            Start a Project <i className="fas fa-arrow-right" />
          </a>
        </div>

        <div className="why-cards">
          {whyChooseMe.map((item) => (
            <div className="why-card" key={item.title}>
              <div className="why-icon">
                <i className={item.icon} />
              </div>
              <div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
