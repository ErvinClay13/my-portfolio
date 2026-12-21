import { profile } from "../data/profile";
import { skills } from "../data/skills";
import headshot from "../assets/work/headshot.webp";

function About() {
  return (
    <section id="about" className="about">
      <div className="container about-grid">
        <img src={headshot} alt={`Portrait of ${profile.name}`} width="640" height="640" loading="lazy" />
        <div>
          <h2>About me</h2>
          {profile.summary.map((p) => (
            <p key={p} className="lede">
              {p}
            </p>
          ))}
        </div>
      </div>
      <div className="container facts">
        <dl>
          {skills.map((s) => (
            <div key={s.group}>
              <dt>{s.group}</dt>
              <dd>{s.items}</dd>
            </div>
          ))}
        </dl>
        <dl>
          {profile.background.map((b) => (
            <div key={b.title}>
              <dt>{b.title}</dt>
              <dd>{b.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default About;
