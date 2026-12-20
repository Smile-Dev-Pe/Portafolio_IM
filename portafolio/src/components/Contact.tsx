import SectionHeading from "./SectionHeading";
import { profile } from "../data/content";

export default function Contact() {
  return (
    <section id="contacto" className="section">
      <div className="container contact">
        <SectionHeading index="04" title="Contacto" />
        <p className="contact-text">
          Estoy abierto a nuevas oportunidades y colaboraciones. Escríbeme y
          conversemos.
        </p>
        <a className="btn btn-primary" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <ul className="contact-links">
          <li>{profile.location}</li>
          {profile.links.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noreferrer">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
