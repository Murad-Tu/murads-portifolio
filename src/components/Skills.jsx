import { useEffect, useRef, useState } from 'react';
import { coreSkills, skillTags } from '../data/portfolioData';

export default function Skills() {
  const sectionRef = useRef(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="skills-section py-5" ref={sectionRef}>
      <div className="container">
        <div className="row mb-5 text-center">
          <div className="col-12 reveal-top">
            <span className="section-label">What I Know ?</span>
            <h2 className="section-title text-white mt-2">My Skills</h2>
            <div className="section-divider" />
            <p className="text-white-50 mt-3 body-text mx-auto" style={{ maxWidth: '600px' }}>
              These are the technologies and tools I use to build fast, modern, and beautiful
              digital products for you.
            </p>
          </div>
        </div>

        <div className="row justify-content-center z-index-2 mb-5">
          <div className="col-lg-8">
            {coreSkills.map((skill) => (
              <div className={`skill-item mb-4 ${skill.reveal}`} key={skill.name}>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-white fw-bold fs-5 d-flex align-items-center">
                    <i className={`${skill.icon} me-3 fs-3`} /> {skill.name}
                  </span>
                  <span className={`skill-percent fw-bold fs-5 ${skill.percentClass}`}>
                    {animated ? `${skill.target}%` : '0%'}
                  </span>
                </div>
                <div
                  className="progress"
                  style={{
                    height: '22px',
                    background: 'rgba(255,255,255,0.08)',
                    borderRadius: '10px',
                  }}
                >
                  <div
                    className={`progress-bar skill-bar ${skill.barClass}`}
                    role="progressbar"
                    style={{
                      width: animated ? `${skill.target}%` : '0%',
                      borderRadius: '10px',
                      transition: 'width 1.5s ease',
                      ...skill.barStyle,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="row">
          <div className="col-12">
            <h5
              className="text-center text-white-50 mb-4 fw-normal"
              style={{ fontSize: '0.9rem', letterSpacing: '2px', textTransform: 'uppercase' }}
            >
              Also Working With
            </h5>
            <div className="skill-tag-grid justify-content-center reveal-bottom">
              {skillTags.map((tag) => (
                <div className="skill-tag" key={tag.label}>
                  <i className={tag.icon} /> {tag.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
