import { profile } from "../data/profile";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          © {new Date().getFullYear()} {profile.name} · Ape Code Studios
        </p>
        <p>
          <a href={profile.links.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          {profile.links.linkedin && (
            <>
              {" · "}
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </>
          )}
          {" · "}
          <a href={`mailto:${profile.email}`}>Email</a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
