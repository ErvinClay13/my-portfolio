import { more } from "../data/projects";
import { profile } from "../data/profile";

function More() {
  return (
    <section id="more" className="more">
      <div className="container">
        <h2>More work</h2>
        <div className="more-grid">
          {more.map((m) => (
            <article key={m.title}>
              <img src={m.image} alt={`${m.title} preview`} loading="lazy" />
              <h3>{m.title}</h3>
              <p className="kind">{m.kind}</p>
              <p>{m.text}</p>
              {m.stack && <p className="more-stack">Built with {m.stack.join(", ")}</p>}
              {m.url && (
                <a href={m.url} target="_blank" rel="noopener noreferrer">
                  {m.link}
                  <span className="sr-only"> for {m.title}</span>
                </a>
              )}
            </article>
          ))}
        </div>
        <p className="more-link">
          Earlier projects are on{" "}
          <a href={profile.links.github} target="_blank" rel="noopener noreferrer">
            my GitHub
          </a>
          .
        </p>
      </div>
    </section>
  );
}

export default More;
