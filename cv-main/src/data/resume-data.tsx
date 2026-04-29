import type { ResumeData } from "@/lib/types";

export const RESUME_DATA: ResumeData = {
  name: "Silvia Tovar Herrera",
  initials: "STH",
  location: "Sevilla, España",
  locationLink: "https://www.google.com/maps/place/Sevilla,España",
  about: "Desarrollo Web Full Stack, UX/UI",
  summary: "Enfocada en el desarrollo web moderno, con conocimientos en frontend y backend, y muchas ganas de seguir aprendiendo y creciendo profesionalmente. Me apasiona crear experiencias digitales que sean intuitivas y accesibles para todos los usuarios.",
  avatarUrl: "https://media.licdn.com/dms/image/v2/D4E03AQH8qGJcOzYzwg/profile-displayphoto-shrink_200_200/B4EZZfhpJZHQAY-/0/1745359378138?e=2147483647&v=beta&t=mMCaUhZl8Gn9clAxpRgER3_Xt8hp09_Ps54__5ngDGM",
  personalWebsiteUrl: "https://portfolio-silvia-tovar.vercel.app",
  contact: {
    email: "tovar.herrera.silvia@gmail.com",
    tel: "+34638299711",
    social: [
      {
        name: "GitHub",
        url: "https://github.com/SilviatovarDev",
        icon: "github",
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/silvia-tovar-herrera-587293134",
        icon: "linkedin",
      },
    ],
  },
  education: [
    {
      school: "IES Camas-Antonio Brisquet",
      degree: "Técnico Superior en Desarrollo de Aplicaciones Web",
      start: "2022",
      end: "2024",
    }, 
    {
      school: "IES Néstor Almendros",
      degree: "Técnico Superior en Iluminación, Captación y Tratamiento de Imagen",
      start: "2016",
      end: "2018",
    },
    {
      school: "IES Néstor Almendros",
      degree: "Técnico en Laboratorio de imagen",
      start: "2014",
      end: "2015",
    }
  ],
  work: [
    {
      company: "Click2travel",
      link: "https://www.clicktotravel.es/es/",
      badges: ["Angular", "TypeScript", "JavaScript", "Scss", "Sass", "HTML5", "MySQL"],
      title: "Front-End Developer / Maquetadora Web",
      start: "2025",
      end: "2026",
      description: "Desarrollo y maquetación de páginas web responsive, Implementación de interfaces modernas con Angular, TypeScript y Scss, Optimización SEO on-page y mejora del rendimiento web, Participación en estrategias de marketing digital, Integración de diseños y mejora de la experiencia de usuario (UX/UI)",
    },
    {
      company: "Ingebau SM",
      link: "https://ingebau.com",
      badges: ["PHP", "Python", "JavaScript", "Bootstrap", "Sass", "MySQL", "MongoDB"],
      title: "Desarrolladora Web Full Stack junior",
      start: "2024",
      end: "2025",
      description: "Desarrollo y mantenimiento de aplicaciones web, Programación con PHP, Python y JavaScript, Maquetación con HTML5, CSS, SASS, Bootstrap y Tailwind, Gestión de bases de datos MongoDB y SQL, Aplicación del patrón de arquitectura MVC",
    },
    {
      company: "Graficas del Aljarafe",
      link: "https://www.graficasaljarafe.com",
      badges: ["Photoshop", "Premiere", "Fotografía", "Iluminación"],
      title: "Fotógrafa y Diseñadora Gráfica",
      start: "2021",
      end: "2022",
      description: "Diseño y montaje de orlas y material fotográfico, Edición y retoque fotográfico, Organización y producción de sesiones fotográficas",
    },
    {
      company: "D-Arte",
      link: "https://www.kfre.es",
      badges: [
        "Photoshop",
        "Premiere",
        "Lightroom",
        "Fotografía",
        "Iluminación",
       
      ],
      title: "Diseño gráfico, publicidad y marketing",
      start: "2018",
      end: "2018",
      description: "Edición web, fotógrafa de moda, publicidad, imprenta, diseñadora de ropa y web.",
    },
  ],
  skills: [
    "PHP", "Python", "JavaScript", "Angular", "TypeScript", "HTML", "CSS", "Bootstrap", "Tailwind CSS", "Sass", "MySQL", "MongoDB", "Git", "GitHub", "Figma", "Photoshop", "Premiere", "Lightroom", "Fotografía", "Iluminación"
  ],
  projects: [
    {
      title: "Portfolio 2026",
      techStack: ["Angular", "TypeScript", "Tailwind CSS", "Gsap", "HTML"],
      description: "Portfolio personal para mostrar mis proyectos y habilidades en las distintas áreas del diseño y el desarrollo web.",
      link: {
        label: "Porfolio 2026",
        href: "https://portfolio-silvia-tovar-bi6y.vercel.app",
      },

    },
   {
      title: "Landing page",
      techStack: [
         "JavaScript", "HTML", "Scss", "Sass", "GitHub"
      ],
      description: "Landing page creada para promocionar un producto o servicio, con diseño atractivo y funcionalidad para captar la atención de los visitantes y convertirlos en clientes potenciales.",
      link: {
        label: "https://silviatovardev.github.io/maquetacionDev/",
        href: "https://silviatovardev.github.io/maquetacionDev/",
      },
    },
    {
      title: "Comunitea",
      techStack: [
        "PHP", "Python", "JavaScript", "HTML", "CSS", "Bootstrap", "Tailwind CSS", "Sass", "MySQL", "GitHub", "Figma"
      ],
      description: "Plataforma creada para la mejora en la autonomía de las personas con discapacidad, donde pueden encontrar recursos y servicios adaptados a sus necesidades.",
      link: {
        label: "https://comunitea.infinityfreeapp.com/pinicio.php",
        href: "https://comunitea.infinityfreeapp.com/pinicio.php",
      },
    },
    {
      title: "Portfolio 2025",
      techStack: ["HTML", "Tailwind CSS", "Bootstrap", "JavaScript"],
      description: "Portfolio personal para mostrar mis proyectos y habilidades en las distintas áreas del diseño, la fotografía y desarrollo web.",
      link: {
        label: "Porfolio 2025",
        href: "https://portfolio-silvia-tovar.vercel.app",
      },
    },
  ],
} as const;