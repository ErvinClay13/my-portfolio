import { featured } from "../data/projects";

function Media({ project }) {
  if (project.windows) {
    return project.windows.map((w) => (
      <img key={w.src} className="window" src={w.src} alt={w.alt} loading="lazy" />
    ));
  }
  const v = project.video;
  const count = project.phones.length + (v ? 1 : 0);
  return (
    <div className={`phones phones-${count}`}>
      {v && (
        <video
          className="phone phone-video"
          src={v.src}
          poster={v.poster}
          aria-label={v.label}
          controls
          playsInline
          preload="none"
          width="720"
          height="1394"
        />
      )}
      {project.phones.map((p) => (
        <img key={p.src} className="phone" src={p.src} alt={p.alt} loading="lazy" />
      ))}
    </div>
  );
}

function Projects() {
  return (
    <div id="projects">
      {featured.map((p) => (
        <section key={p.id} id={p.id} className={`project theme-${p.theme}`}>
          <div className="container project-inner">
            <div className="project-text">
              {p.logo ? (
                <h2>
                  <img className="project-logo" src={p.logo} alt={p.title} width="1024" height="500" loading="lazy" />
                </h2>
              ) : (
                <h2>{p.title}</h2>
              )}
              <p className="status">{p.status}</p>
              <p className="lede">{p.summary}</p>
              <ul className="points">
                {p.points.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <p className="stack">Built with {p.stack.join(", ")}</p>
              {p.links.length > 0 && (
                <div className="actions">
                  {p.links.map((l, i) => (
                    <a
                      key={l.url}
                      className={`btn ${i === 0 ? "btn-theme" : "btn-line"}`}
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {l.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
            <div className="project-media">
              <Media project={p} />
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}

export default Projects;
