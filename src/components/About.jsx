import { infoCards, profile, whyChooseMe } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="about-section py-5">
      <div className="container">
        <div className="row mb-2 text-center">
          <div className="col-12 reveal-top">
            <span className="section-label">Who I Am ?</span>
            <h2 className="section-title text-white mt-1">About Me</h2>
            <div className="section-divider" />
          </div>
        </div>

        <div className="row align-items-center g-5">
          <div className="col-lg-5 order-3 justify-content-center reveal-right">
            <div className="hero-animated-border">
              <img
                src="/resources/images/yellowbg.png"
                alt={profile.name}
                className="img-fluid"
                style={{ objectFit: 'cover', width: '400px', maxWidth: '100%', aspectRatio: '1/1' }}
              />
            </div>
          </div>

          <div className="col-lg-7 text-start pr-2 order-1 p-5 reveal-bottom">
            <span className="section-label">My Story</span>
            <h3 className="text-white fw-bold mb-2" style={{ fontSize: '1.9rem', lineHeight: 1.2 }}>
              Building More Than Websites <br />
              <span className="text-accent-yellow">Design</span>
              <span className="text-accent-red">.Code.</span>
              <span className="text-success">Growth.</span>
            </h3>
            <p className="text-white-50 body-text lh-3 mb-2">
              I&apos;m <strong className="text-white">{profile.name}</strong>, a Full-Stack
              Developer and an Information Technology student at{' '}
              <strong className="text-white">{profile.university}</strong> and a passionate
              Full-Stack <em>Developer</em>.
            </p>
            <p className="text-white-50 body-text lh-lg mb-2 ml-5">
              <span className="text-accent-red">My mission is</span> :{' '}
              <strong className="text-white">To bring your idea to life</strong> and help your brand
              grow.
            </p>

            <div className="row g-2">
              {infoCards.map((card) => (
                <div className="col-md-6" key={card.label}>
                  <div className="info-card reveal-bottom">
                    <div className="info-icon" style={{ background: card.bg, color: card.color }}>
                      <i className={card.icon} />
                    </div>
                    <div>
                      <div className="info-label">{card.label}</div>
                      <div
                        className="info-value"
                        style={card.valueColor ? { color: card.valueColor } : undefined}
                      >
                        {card.value}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="d-flex flex-wrap gap-3 mt-4">
              <a href="#contact" className="cta-btn cta-btn-primary">
                <i className="fas fa-handshake" /> Work With Me
              </a>
              <a href={profile.cvUrl} download className="cta-btn cta-btn-outline">
                <i className="fas fa-download" /> Download CV
              </a>
            </div>
          </div>
        </div>

        <div className="row mt-6 g-4 mt-5 text-center">
          <div className="col-12 text-center mb-3 reveal-top">
            <span className="section-label">Why Clients Choose Me ?</span>
            <h3 className="text-white fw-bold mt-2">What I Bring to Your Project</h3>
          </div>
          {whyChooseMe.map((item) => (
            <div className={`col-md-3 col-sm-6 ${item.reveal}`} key={item.title}>
              <div className="why-card">
                <div className="why-icon" style={{ background: item.bg }}>
                  <i className={item.icon} />
                </div>
                <h5 className="text-white fw-bold mb-2">{item.title}</h5>
                <p className="text-white-50 small mb-0">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
