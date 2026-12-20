import SectionHeading from "./SectionHeading";
import { experience } from "../data/content";

export default function ExperienceSection() {
  return (
    <section id="experiencia" className="section">
      <div className="container">
        <SectionHeading index="02" title="Experiencia" />
        <ol className="timeline">
          {experience.map((e) => (
            <li key={e.role + e.company} className="timeline-item">
              <span className="timeline-period">{e.period}</span>
              <h3>
                {e.role} <span className="at">en {e.company}</span>
              </h3>
              <p>{e.summary}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
