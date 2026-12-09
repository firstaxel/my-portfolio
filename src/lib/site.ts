export interface PortfolioSettingsData {
  name: string;
  firstName: string;
  lastName: string;
  handle: string;
  brand: string;
  email: string;
  location: string;
  timeZone: string;
  timeZoneLabel: string;
  url: string;
  tagline: string;
  roles: string[];
  navigation: Array<{ name: string; href: string; menuOnly?: boolean }>;
  socials: Array<{ label: string; href: string; showInMenu?: boolean }>;
  about: { summary: string; paragraphs: string[] };
  services: {
    description: string;
    items: Array<{ title: string; description: string; items: string[] }>;
  };
  techStack: {
    description: string;
    categories: Array<{
      title: string;
      technologies: Array<{ name: string; icon: string }>;
    }>;
  };
  contactMessage: string;
  marqueeItems: string[];
}

export const defaultPortfolioSettings: PortfolioSettingsData = {
  name: "Olasubomi Olubisi",
  firstName: "Olasubomi",
  lastName: "Olubisi",
  handle: "codeheart",
  brand: "olasubomi.is-a.dev",
  email: "codeheart@unmoveabletech.com",
  location: "South Africa",
  timeZone: "Africa/Johannesburg",
  timeZoneLabel: "SAST",
  url: "https://olasubomi.is-a.dev",
  tagline:
    "Full Stack Product Developer crafting fast, expressive web experiences.",
  roles: [
    "Full Stack Product Developer",
    "Product Manager",
    "React & Next.js Engineer",
    "Full Stack Developer",
    "Open to Work Worldwide",
  ],
  navigation: [
    { name: "Home", href: "/#top", menuOnly: true },
    { name: "About", href: "/#about" },
    { name: "Services", href: "/#services" },
    { name: "Work", href: "/#projects" },
    { name: "Contact", href: "/#contact" },
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/firstaxel", showInMenu: true },
    {
      label: "Linkedin",
      href: "https://linkedin.com/in/olasubomi-olubisi",
      showInMenu: true,
    },
    {
      label: "Instagram",
      href: "https://instagram.com/iamolasubomiolubisi",
      showInMenu: true,
    },
    {
      label: "Source Code",
      href: "https://github.com/firstaxel/my-portfolio",
      showInMenu: true,
    },
  ],
  about: {
    summary:
      "I am a software engineer and a product developer driven by a passion for building clean, intuitive, and reliable digital experiences that connect with users.",
    paragraphs: [
      "I build web applications that bridge thoughtful frontend interfaces with robust backend systems. To me, software is more than code on a screen; it is about making technology feel effortless and genuinely useful to real people.",
      "My journey began with a simple curiosity for how things work under the hood. Over time, that curiosity evolved into a genuine passion for fluid interface animations, reliable backend architecture, and building user journeys that feel effortless and alive.",
      "Whether I am polishing micro-interactions or engineering full-stack systems, my core focus remains unchanged: creating software that brings people joy, solves real problems, and leaves a lasting positive impact.",
    ],
  },
  services: {
    description:
      "I specialize in building full-stack web applications that are fast, reliable, and user-friendly. With a solid foundation in both frontend and backend technologies, I help bring ideas to life whether it's for a business, a startup, or a product team.",
    items: [
      {
        title: "Full Stack Development",
        description:
          "End-to-end development of modern web applications, covering everything from frontend interfaces to backend APIs. I build complete, maintainable, and scalable systems using the MERN stack and modern tooling.",
        items: [
          "MERN Stack (MongoDB, Express.js, React, Node.js)",
          "REST APIs & Integration",
          "Authentication & Authorization",
        ],
      },
      {
        title: "Frontend Development",
        description:
          "Crafting responsive, accessible, and elegant interfaces that deliver exceptional user experiences. I focus on clarity, performance, and seamless interaction across devices.",
        items: [
          "React, Next.js, TailwindCSS, GSAP",
          "Optimized Rendering & Animations",
          "Figma to Code Implementation",
        ],
      },
      {
        title: "Optimization & Performance",
        description:
          "Optimizing codebases, APIs, and assets for speed, scalability, and maintainability. I ensure your applications run efficiently with best practices in caching, SEO, and deployment.",
        items: [
          "Performance Tuning & Code Refactoring",
          "SEO & Accessibility Optimization",
          "Deployment (Vercel, AWS, Docker)",
        ],
      },
    ],
  },
  techStack: {
    description:
      "A selection of technologies I use to design, build, and deploy full-stack web applications.",
    categories: [
      {
        title: "FRONTEND",
        technologies: [
          { name: "JavaScript", icon: "/Services/js.png" },
          { name: "React", icon: "/Services/react.png" },
          { name: "Next.js", icon: "/Services/next.webp" },
          { name: "Tailwind CSS", icon: "/Services/tailwind.png" },
          { name: "Bootstrap", icon: "/Services/bootstrap.svg" },
          { name: "Redux", icon: "/Services/redux.png" },
          { name: "GSAP", icon: "/Services/gsap.png" },
        ],
      },
      {
        title: "BACKEND",
        technologies: [
          { name: "Node.js", icon: "/Services/node.png" },
          { name: "Express.js", icon: "/Services/express.png" },
          { name: "Firebase", icon: "/Services/firebase.svg" },
        ],
      },
      {
        title: "DATABASE",
        technologies: [
          { name: "MongoDB", icon: "/Services/mongodb.svg" },
          { name: "MySQL", icon: "/Services/mysql.svg" },
        ],
      },
      {
        title: "TOOLS",
        technologies: [
          { name: "Git", icon: "/Services/git.png" },
          { name: "AWS", icon: "/Services/aws.webp" },
          { name: "Docker", icon: "/Services/docker.svg" },
          { name: "Postman", icon: "/Services/postman-icon.svg" },
          { name: "Figma", icon: "/Services/figma.png" },
        ],
      },
    ],
  },
  contactMessage:
    "Have a project in mind or just want to say hello? Feel free to reach out.",
  marqueeItems: [
    "Available for Work",
    "Open to Opportunities",
    "Let's Build",
    "MERN Stack",
  ],
};
