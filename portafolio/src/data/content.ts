// Edita este archivo para personalizar todo el contenido del sitio.
// Los datos de experiencia, proyectos y estadísticas son ejemplos: reemplázalos con datos reales.

export interface Experience {
  role: string;
  company: string;
  period: string;
  summary: string;
}

export interface Project {
  name: string;
  image: string;
  description: string;
  stack: string[];
  href: string;
}

export const profile = {
  name: "Isaac Montalvan Diaz",
  title: "Hidrogeólogo",
  tagline:
    "Estudio, modelo y gestiono recursos de agua subterránea. Convierto datos de campo en decisiones técnicas confiables para la minería, el agua y el ambiente.",
  email: "isaac.montalvan1992@gmail.com",
  location: "Lima, Perú",
  heroImage:
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/imontalvand/" },
    { label: "GitHub", href: "https://github.com/Smile-Dev-Pe" },
  ],
};

export const about = {
  image:
    "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=900&q=80",
  imageAlt: "Cascada entre rocas y bosque",
  paragraphs: [
    "Soy hidrogeólogo con experiencia en caracterización de acuíferos, monitoreo de agua subterránea y modelamiento numérico de flujo y transporte.",
    "Me importa la gestión sostenible del agua: combino trabajo de campo, análisis de datos y criterio técnico para respaldar proyectos de bajo impacto.",
  ],
  stats: [
    { value: "8+", label: "Años de experiencia" },
    { value: "40+", label: "Proyectos entregados" },
    { value: "12", label: "Cuencas estudiadas" },
  ],
  skills: [
    "Modelamiento numérico",
    "Pruebas de bombeo",
    "Monitoreo ambiental",
    "SIG",
    "Hidrogeoquímica",
    "Python",
  ],
};

export const experience: Experience[] = [
  {
    role: "Hidrogeólogo senior",
    company: "Empresa Uno",
    period: "2021 - Presente",
    summary:
      "Lidero los estudios hidrogeológicos y el programa de monitoreo de agua subterránea. Reduje 30% los tiempos de entrega de informes.",
  },
  {
    role: "Hidrogeólogo de proyecto",
    company: "Empresa Dos",
    period: "2017 - 2021",
    summary:
      "Diseño y ejecución de campañas de campo, pruebas de bombeo e interpretación de parámetros hidráulicos.",
  },
  {
    role: "Asistente de hidrogeología",
    company: "Empresa Tres",
    period: "2013 - 2017",
    summary:
      "Recolección de datos de campo, muestreo de agua y elaboración de mapas e informes técnicos.",
  },
];

export const projects: Project[] = [
  {
    name: "Modelo hidrogeológico de cuenca",
    image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=700&q=80",
    description:
      "Modelo numérico de flujo de agua subterránea para evaluar la disponibilidad hídrica y escenarios de extracción.",
    stack: ["MODFLOW", "Python", "SIG"],
    href: "#",
  },
  {
    name: "Red de monitoreo de agua subterránea",
    image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=700&q=80",
    description:
      "Diseño e implementación de una red de piezómetros con registro continuo y control de calidad de datos.",
    stack: ["Piezometría", "Datalogger", "QA/QC"],
    href: "#",
  },
  {
    name: "Caracterización hidrogeoquímica",
    image: "https://images.unsplash.com/photo-1437482078695-73f5ca6c96e2?auto=format&fit=crop&w=700&q=80",
    description:
      "Interpretación de la calidad y el origen del agua subterránea a partir de campañas de muestreo.",
    stack: ["Hidroquímica", "Estadística", "Informes"],
    href: "#",
  },
];
