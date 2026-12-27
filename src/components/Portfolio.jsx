import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCoverflow, Pagination } from 'swiper/modules';
import { profile, projects } from '../data/portfolioData';

export default function Portfolio() {
  return (
    <section id="portfolio" className="portfolio-section py-5 overflow-hidden">
      <div className="container">
        <div className="row mb-2 text-center">
          <div className="col-12 reveal-top">
            <span className="section-label">My Work</span>
            <h2 className="section-title text-white mt-2">Projects</h2>
            <div className="section-divider" />
            <p className="text-white-50 mt-3 body-text mx-auto" style={{ maxWidth: '600px' }}>
              Every project here is a real solution built to solve real problems. Swipe to explore
              and see what I can build for you.
            </p>
          </div>
        </div>

        <div className="row reveal-bottom delay-1 z-index-2">
          <div className="col-12">
            <Swiper
              className="portfolioSwiper"
              modules={[EffectCoverflow, Pagination, Autoplay]}
              effect="coverflow"
              grabCursor
              centeredSlides
              slidesPerView="auto"
              loop
              autoplay={{ delay: 3000, disableOnInteraction: false }}
              pagination={{ clickable: true }}
              coverflowEffect={{
                rotate: 20,
                stretch: 0,
                depth: 200,
                modifier: 1,
                slideShadows: false,
              }}
            >
              {projects.map((project) => (
                <SwiperSlide
                  key={project.title}
                  className={`project-card ${project.cardClass}`}
                >
                  {project.centerIcon && (
                    <div className="project-card-icon">
                      <i className={project.centerIcon} />
                    </div>
                  )}
                  <div className="project-content">
                    <span
                      className="badge mb-1"
                      style={{
                        background: project.badgeBg,
                        color: project.badgeColor,
                        border: `1px solid ${project.badgeColor}`,
                        borderRadius: '50px',
                        padding: '5px 14px',
                      }}
                    >
                      {project.category}
                    </span>
                    <h3 className="text-white mb-1 project-title">{project.title}</h3>
                    <p className="text-white-50 body-text small">{project.description}</p>
                    <div className="mt-3 badges d-flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag.label}
                          className={`badge bg-dark border border-secondary ${tag.colorClass}`}
                        >
                          {tag.label}
                        </span>
                      ))}
                    </div>
                    <div className="d-flex gap-2 mt-3">
                      <a
                        href={project.demoUrl}
                        target={project.externalDemo ? '_blank' : undefined}
                        rel={project.externalDemo ? 'noopener noreferrer' : undefined}
                        className="project-btn project-btn-red"
                      >
                        <i className={`${project.demoIcon} me-1`} /> {project.demoLabel}
                      </a>
                      {project.sourceUrl && (
                        <a
                          href={project.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-btn project-btn-outline"
                        >
                          <i className="fab fa-github me-1" /> {project.sourceLabel}
                        </a>
                      )}
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>

        <div className="text-center mt-4 reveal-bottom">
          <p className="text-white-50 small mb-3">
            <span className="text-accent-cyan">More projects on the way</span> :- Amazon Clone,
            Apple Clone, Agelgel Restaurant &amp; more!
          </p>
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-btn cta-btn-ghost"
          >
            <i className="fab fa-github me-2" /> View All on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
