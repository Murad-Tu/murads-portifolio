import { useEffect, useRef, useState } from 'react';
import { coreSkills } from '../data/portfolioData';

export default function Skills() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="section" ref={sectionRef}>
      <div className="container skills-layout">
        <div>
          <span className="eyebrow">My Skills</span>
          <h2 className="section-heading">
            Engineering Skills That <span>Bring Ideas</span> to Life
          </h2>
          <p className="section-subtitle">
            I combine modern frontend frameworks, reliable backend APIs, and clean UI design to
            build fast, scalable web products.
          </p>
          <a href="#portfolio" className="btn btn-outline-accent btn-sm" style={{ marginTop: 24 }}>
            Explore Projects <i className="fas fa-arrow-right" />
          </a>
        </div>

        <div className="skills-grid">
          {coreSkills.map((skill) => (
            <div className="skill-card" key={skill.name}>
              <div
                className="skill-icon-box"
                style={{ background: skill.iconBg, color: skill.iconColor }}
              >
                <i className={skill.icon} />
              </div>
              <h3>{skill.name}</h3>
              <p>{skill.subtitle}</p>
              <div className="skill-progress">
                <div className="skill-track">
                  <div
                    className="skill-fill"
                    style={{ width: visible ? `${skill.percent}%` : '0%' }}
                  />
                </div>
                <span className="skill-pct">{skill.percent}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
