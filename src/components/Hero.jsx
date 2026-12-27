import { useEffect, useRef } from 'react';
import Typed from 'typed.js';
import { profile, typedRoles } from '../data/portfolioData';

export default function Hero() {
  const typedRef = useRef(null);

  useEffect(() => {
    const typed = new Typed(typedRef.current, {
      strings: typedRoles,
      typeSpeed: 65,
      backSpeed: 40,
      backDelay: 1800,
      loop: true,
      showCursor: true,
      cursorChar: '|',
    });

    return () => typed.destroy();
  }, []);

  return (
    <section id="home" className="hero d-flex align-items-center">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-5 position-relative z-index-2 mt-5 mt-lg-0 d-flex justify-content-center order-1 order-lg-1 reveal-top">
            <div className="hero-animated-border">
              <img
                src="/resources/images/muradcoded.png"
                alt={`${profile.name} — Full-Stack Developer`}
                className="img-fluid d-none d-lg-block"
                style={{ objectFit: 'cover', width: '400px', maxWidth: '100%', aspectRatio: '1/1' }}
              />
              <img
                src="/resources/images/redbg.png"
                alt={`${profile.name} — Full-Stack Developer`}
                className="img-fluid d-lg-none d-sm-block"
                style={{ objectFit: 'cover', width: '400px', maxWidth: '100%', aspectRatio: '1/1' }}
              />
            </div>
          </div>

          <div className="col-lg-7 hero-content z-index-2 pt-5 pt-lg-0 text-center order-2 order-lg-3 reveal-bottom">
            <span className="section-label reveal-top">Welcome I&apos;m Available for Work</span>
            <h1 className="hero-title text-white mb-3 reveal-top delay-1">
              I&apos;m <span className="text-accent-yellow">{profile.name}</span>
            </h1>
            <h2
              className="section-title text-accent-cyan mb-4 fw-bold reveal-top delay-2"
              style={{ height: '60px' }}
            >
              <span ref={typedRef} />
            </h2>
            <p
              className="lead text-white-50 mb-5 body-text reveal-top delay-3"
              style={{ maxWidth: '560px', margin: '0 auto 2rem' }}
            >
              I don&apos;t just build websites I build{' '}
              <strong className="text-white">digital engines</strong> that attract customers, grow
              brands, and generate real results for your business. Ready to stand out from your
              competition?
            </p>
            <div className="d-flex flex-wrap gap-3 align-items-center justify-content-center reveal-top delay-4">
              <a href="#portfolio" className="cta-btn cta-btn-primary pulse-anim">
                <i className="fas fa-rocket" /> See My Work
              </a>
              <a href="#contact" className="cta-btn cta-btn-outline">
                <i className="fas fa-paper-plane" /> Let&apos;s Talk
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
