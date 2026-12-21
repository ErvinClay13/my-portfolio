import { useEffect, useState } from "react";
import { film } from "../data/projects";

// The Maya clips loop silently, unless the visitor asked for less motion:
// then they wait on their poster with play controls.
function useReducedMotion() {
  const query = "(prefers-reduced-motion: reduce)";
  const [reduce, setReduce] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setReduce(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduce;
}

function Film() {
  const reduce = useReducedMotion();
  return (
    <section id="film" className="film">
      <div className="container">
        <div className="film-text">
          <div>
            <h2>Animation</h2>
            <p className="status">Children&rsquo;s music video and 3D character work</p>
          </div>
          <div>
            <p className="lede">
              Alpha Fox: Months of the Year is a 75-second animated song that teaches the months, made for the Alpha
              Fox app with the same characters children meet in the games.
            </p>
            <p>
              I made the animation with AI in Higgsfield. I planned every shot against the song, built each clip from
              Alpha Fox&rsquo;s character art so he looks the same in every scene, lip-synced his singing, and cut it
              all together on the beat.
            </p>
          </div>
        </div>
        <div className="stills stills-2">
          {film.stills.map((s) => (
            <figure key={s.src}>
              <img src={s.src} alt={s.alt} loading="lazy" />
              <figcaption>{s.caption}</figcaption>
            </figure>
          ))}
        </div>

        <div className="maya">
          <h3>Animated by hand in Autodesk Maya</h3>
          <p>Coursework from 2021, keyframed pose by pose. These are viewport playblasts, not final renders.</p>
          <div className="maya-grid">
            {film.maya.map((m) => (
              <figure key={m.src}>
                <video
                  key={reduce ? "still" : "loop"}
                  src={m.src}
                  poster={m.poster}
                  aria-label={m.caption}
                  width="720"
                  height="480"
                  // React sets `muted` only as a property; iPhones check the attribute before autoplaying.
                  ref={(el) => el?.setAttribute("muted", "")}
                  muted
                  loop
                  playsInline
                  autoPlay={!reduce}
                  controls={reduce}
                  preload={reduce ? "none" : "auto"}
                />
                <figcaption>{m.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Film;
