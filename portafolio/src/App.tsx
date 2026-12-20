import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import ExperienceSection from "./components/ExperienceSection";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import { profile } from "./data/content";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <ExperienceSection />
        <Projects />
        <Contact />
      </main>
      <footer className="footer">
        <div className="container">
          <span>
            &copy; {new Date().getFullYear()} {profile.name}
          </span>
          <span>
            Hecho con React y TypeScript · Fotos de{" "}
            <a href="https://unsplash.com" target="_blank" rel="noreferrer">
              Unsplash
            </a>
          </span>
        </div>
      </footer>
    </>
  );
}
