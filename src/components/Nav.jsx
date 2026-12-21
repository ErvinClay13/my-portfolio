import { profile } from "../data/profile";

const sections = [
  { id: "projects", label: "Apps" },
  { id: "film", label: "Animation" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

function Nav() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="#top" className="nav-brand">
          {profile.name}
        </a>
        <nav aria-label="Main">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`}>
              {s.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Nav;
