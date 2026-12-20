import SectionHeading from "./SectionHeading";
import { about } from "../data/content";

export default function About() {
  return (
    <section id="sobre-mi" className="section">
      <div className="container">
        <SectionHeading index="01" title="Sobre mí" />
        <div className="about-grid">
          <div>
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <ul className="chips">
              {about.skills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <img className="about-img" src={about.image} alt={about.imageAlt} loading="lazy" />
            <dl className="stats">
            {about.stats.map((s) => (
              <div key={s.label} className="stat">
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
