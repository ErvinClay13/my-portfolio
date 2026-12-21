import { film } from "../data/projects";

function Film() {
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
              all together on the beat. The walk cycle was animated by hand in Autodesk Maya.
            </p>
          </div>
        </div>
        <div className="stills">
          {film.stills.map((s) => (
            <figure key={s.src}>
              <img src={s.src} alt={s.alt} loading="lazy" />
              <figcaption>{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Film;
