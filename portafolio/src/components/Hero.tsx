import { profile } from "../data/content";

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <img className="hero-bg" src={profile.heroImage} alt="" />
      <div className="hero-lines" aria-hidden="true" />
      <div className="container hero-content">
        <p className="eyebrow">Hola, soy</p>
        <h1>
          {profile.name}
          <span className="cursor" aria-hidden="true" />
        </h1>
        <p className="hero-title">{profile.title}</p>
        <p className="hero-tagline">{profile.tagline}</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#proyectos">
            Ver proyectos
          </a>
          <a className="btn btn-ghost" href="#contacto">
            Contáctame
          </a>
        </div>
      </div>
    </section>
  );
}
