import SectionHeading from "./SectionHeading";
import { projects } from "../data/content";

export default function Projects() {
  return (
    <section id="proyectos" className="section">
      <div className="container">
        <SectionHeading index="03" title="Proyectos" />
        <div className="cards">
          {projects.map((p) => (
            <a key={p.name} className="card" href={p.href}>
              <img className="card-img" src={p.image} alt="" loading="lazy" />
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <ul className="chips chips-small">
                {p.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <span className="card-link">Ver proyecto &rarr;</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
