import { profile } from "../data/profile";
import signaire from "../assets/work/signaire.webp";
import fox from "../assets/work/fox-1.webp";
import phyre from "../assets/work/phyre-hawt.webp";
import foxFriends from "../assets/work/fox-friends.webp";

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-inner">
        <div className="hero-text">
          <h1>{profile.headline}</h1>
          <p>{profile.intro}</p>
          <div className="actions">
            <a className="btn btn-dark" href="#projects">
              See the work
            </a>
            <a className="btn btn-line" href="#contact">
              Get in touch
            </a>
          </div>
        </div>
        <div className="collage" role="img" aria-label="Screens from Signaire, Alpha Fox, PHYRE and the Alpha Fox music video">
          <img className="c-film" src={foxFriends} alt="" />
          <img className="c-web" src={signaire} alt="" />
          <img className="c-fox phone" src={fox} alt="" />
          <img className="c-phyre phone" src={phyre} alt="" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
