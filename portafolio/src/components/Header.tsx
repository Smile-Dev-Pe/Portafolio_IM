import { profile } from "../data/content";

const links = [
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#experiencia", label: "Experiencia" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#contacto", label: "Contacto" },
];

export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#inicio" className="brand">
          <span className="brand-mark">&gt;_</span> {profile.name}
        </a>
        <nav aria-label="Principal">
          <ul className="nav">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
