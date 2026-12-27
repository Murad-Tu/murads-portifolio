import { useState } from 'react';
import { profile, projectFilters, projects } from '../data/portfolioData';

function ReactLogoSvg() {
  return (
    <svg viewBox="0 0 24 24" width="38" height="38" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="React Logo">
      <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
      <g stroke="#61DAFB" strokeWidth="1.2" fill="none">
        <ellipse cx="12" cy="12" rx="10" ry="3.8" />
        <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(120 12 12)" />
      </g>
    </svg>
  );
}

function ProjectThumb({ project }) {
  if (project.thumbType === 'chatgpt-vs-react') {
    return (
      <div className="project-thumb project-thumb-chatgpt">
        <span className="project-badge">{project.category}</span>
        <div className="logo-pair">
          <div className="logo-chip logo-chip-chatgpt" title="ChatGPT">
            <svg viewBox="0 0 24 24" width="36" height="36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="ChatGPT Logo">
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

  if (project.thumbType === 'netflix-vs-react') {
    return (
      <div className="project-thumb project-thumb-netflix">
        <span className="project-badge">{project.category}</span>
        <div className="logo-pair">
          <div className="logo-chip logo-chip-netflix" title="Netflix">
            <svg viewBox="0 0 24 24" width="34" height="34" xmlns="http://www.w3.org/2000/svg" aria-label="Netflix Logo">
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

  if (project.thumbType === 'evangadi-image') {
    return (
      <div className="project-thumb project-thumb-evangadi">
        <span className="project-badge">{project.category}</span>
        <div className="evangadi-logo-card">
          <img src="/resources/images/evangadi-forum-logo.png" alt="Evangadi Forum Logo" />
        </div>
      </div>
    );
  }

  return (
    <div className="project-thumb">
      <span className="project-badge">{project.category}</span>
      <img src={project.image} alt={project.title} className="project-photo" />
    </div>
  );
}

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleProjects = projects.filter((p) => p.filterGroups.includes(activeFilter));

  return (
    <section id="portfolio" className="section">
      <div className="container">
        <div className="projects-header">
          <div>
            <span className="eyebrow">My Portfolio</span>
            <h2 className="section-heading">
              Featured <span>Projects</span>
            </h2>
            <p className="section-subtitle">
              A collection of real web applications, clones, and full-stack platforms built to
              solve real problems.
            </p>
          </div>
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-accent btn-sm"
          >
            View All on GitHub <i className="fab fa-github" />
          </a>
        </div>

        <div className="filter-tabs" role="tablist" aria-label="Filter projects">
          {projectFilters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === filter.id}
              className={`filter-tab ${activeFilter === filter.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <article className="project-card" key={project.title}>
              <ProjectThumb project={project} />
              <div className="project-body">
                <div className="project-title-row">
                  <h3>{project.title}</h3>
                  <a
                    href={project.demoUrl}
                    target={project.externalDemo ? '_blank' : undefined}
                    rel={project.externalDemo ? 'noopener noreferrer' : undefined}
                    className="project-circle-btn"
                    aria-label={`Open ${project.title}`}
                  >
                    <i className="fas fa-arrow-right" />
                  </a>
                </div>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span className="project-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="project-links">
                  <a
                    href={project.demoUrl}
                    target={project.externalDemo ? '_blank' : undefined}
                    rel={project.externalDemo ? 'noopener noreferrer' : undefined}
                    className="project-link project-link-demo"
                  >
                    <i className="fas fa-external-link-alt" /> {project.demoLabel}
                  </a>
                  {project.sourceUrl && (
                    <a
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link project-link-source"
                    >
                      <i className="fab fa-github" /> {project.sourceLabel}
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
