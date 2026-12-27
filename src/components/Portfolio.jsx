import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCoverflow, Pagination } from 'swiper/modules';
import { profile, projects } from '../data/portfolioData';

function ReactLogoSvg() {
  return (
    <svg viewBox="0 0 24 24" width="42" height="42" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="React Logo">
      <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
      <g stroke="#61DAFB" strokeWidth="1.2" fill="none">
        <ellipse cx="12" cy="12" rx="10" ry="3.8" />
        <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(120 12 12)" />
      </g>
    </svg>
  );
}

function ProjectVisual({ logoType }) {
  if (logoType === 'chatgpt-vs-react') {
    return (
      <div className="project-logo-showcase">
        <div className="logo-pair">
          <div className="logo-chip logo-chip-chatgpt" title="ChatGPT">
            <svg viewBox="0 0 24 24" width="40" height="40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="ChatGPT Logo">
              <path
                fill="#10A37F"
                d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"
              />
            </svg>
          </div>
          <span className="logo-vs-badge">VS</span>
          <div className="logo-chip logo-chip-react" title="React">
            <ReactLogoSvg />
          </div>
        </div>
      </div>
    );
  }

  if (logoType === 'netflix-vs-react') {
    return (
      <div className="project-logo-showcase">
        <div className="logo-pair">
          <div className="logo-chip logo-chip-netflix" title="Netflix">
            <svg viewBox="0 0 24 24" width="38" height="38" xmlns="http://www.w3.org/2000/svg" aria-label="Netflix Logo">
              <path fill="#B1060F" d="M5.4 2h3.7v20H5.4zM14.9 2h3.7v20h-3.7z" />
              <path fill="#E50914" d="M5.4 2h3.9l9.3 20h-3.9z" />
            </svg>
          </div>
          <span className="logo-vs-badge">VS</span>
          <div className="logo-chip logo-chip-react" title="React">
            <ReactLogoSvg />
          </div>
        </div>
      </div>
    );
  }

  if (logoType === 'evangadi-image') {
    return (
      <div className="project-logo-showcase">
        <div className="evangadi-logo-card">
          <img src="/resources/images/evangadi-forum-logo.png" alt="Evangadi Forum Logo" />
        </div>
      </div>
    );
  }

  return null;
}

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
                  <ProjectVisual logoType={project.logoType} />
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
