export const profile = {
  name: "Mohamed Khalil Boujemaa",
  title: "Full-Stack Developer & DevOps Enthusiast",
  intro:
    "Software Engineering student at ESPRIT, building web applications and exploring Linux, cloud infrastructure, and automation.",
  location: "Tunis, Tunisia",
  email: "Khalilboujemaa2@gmail.com",
  github: "https://github.com/khalilProg",
  linkedin: "https://www.linkedin.com/in/khalil-boujemaa/",
  image: "/myface.jpg",
  resume: "/resume.pdf",
  url: "https://mohamed-khalil-boujemaa.vercel.app",
}

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
]

export type SkillCategory = {
  title: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    skills: [
      "JavaScript",
      "TypeScript",
      "Python",
      "Java",
      "C",
      "C++",
      "PHP",
      "SQL",
    ],
  },
  {
    title: "Frontend",
    skills: ["React", "Next.js", "Tailwind CSS", "Bootstrap"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express", "Symfony", "REST APIs"],
  },
  {
    title: "Databases",
    skills: ["MySQL", "MongoDB"],
  },
  {
    title: "Systems",
    skills: ["Linux", "Docker", "Git"],
  },
]

export const aboutParagraphs = [
  "I am a Software Engineering student at ESPRIT based in Tunis, Tunisia. My journey started with web development and gradually expanded into backend systems, Linux administration, automation, and cloud technologies.",
  "I enjoy understanding how systems work under the hood, optimizing workflows, and building software that is both functional and maintainable.",
  "I use Arch Linux as my primary operating system and enjoy customizing my development environment with tools such as Neovim, Hyprland, and modern Linux\u00a0tooling.",
  "My long-term goal is to become a DevOps and Cloud Engineer while maintaining strong software engineering fundamentals.",
]

export type Project = {
  id: string
  slug: string
  title: string
  subtitle: string
  description: string
  detailedDescription?: string
  category: string
  features?: string[]
  technologies: string[]
  images: { src: string; alt: string }[]
  github?: string
  demo?: string
  featured?: boolean
  date?: string
}

export const projects: Project[] = [
  {
    id: "bloodlink",
    slug: "bloodlink",
    title: "BloodLink",
    category: "Full-stack platform",
    subtitle: "Smart Blood Donation Platform",
    description:
      "A secure and modern blood donation ecosystem connecting donors, hospitals, and blood banks.",
    features: [
      "Donor management",
      "Appointment scheduling",
      "Blood stock tracking",
      "Emergency blood requests",
      "Administrative dashboards",
      "Face ID integration",
      "AI-powered chatbot",
      "Modern user experience",
    ],
    technologies: ["Symfony", "JavaFX", "MySQL", "REST APIs", "Git"],
    github:
      "https://github.com/YChaffai/Esprit-PIDEV-3A47-2026-Bloodlink",
    images: [{
      src: "/projects/bloodlink.png",
      alt: "BloodLink dashboard with donor management, appointments, and a blood stock chart",
    }],
    featured: true,
  },
  {
    id: "trips-reservation",
    slug: "trips-reservation",
    title: "Trips Reservation & Admin Dashboard",
    category: "Web application",
    subtitle: "Reservation & Management Platform",
    description:
      "Developed reservation management functionality and an administrative dashboard allowing management of trips and reservations within a larger web platform.",
    technologies: ["PHP", "JavaScript", "Bootstrap", "Chart.js"],
    github: "https://github.com/zaabola/projet-web3",
    images: [{
      src: "/projects/trips.png",
      alt: "Travel Trips admin dashboard with trip listings and booking analytics",
    }],
  },
  {
    id: "mongodb-admin",
    slug: "mongodb-admin",
    title: "MongoDB Admin Dashboard",
    category: "Developer tool",
    subtitle: "Visual Database Management",
    description:
      "A modern dashboard created to manage MongoDB collections and visualize data more efficiently than working directly through terminal commands.",
    technologies: ["Next.js", "React", "Tailwind CSS", "MongoDB", "TypeScript"],
    github: "https://github.com/khalilProg/mongodb-admin",
    images: [{
      src: "/projects/mongo-dashboard.png",
      alt: "MongoDB admin dashboard showing collections, field statistics, and a document preview",
    }],
  },
]

export type EducationItem = {
  institution: string
  degree: string
  period: string
  highlights: string[]
}

export const education: EducationItem[] = [
  {
    institution:
      "ESPRIT – École Supérieure Privée d'Ingénierie et de Technologies",
    degree: "Engineering Degree in Software Engineering",
    period: "2023 - Present",
    highlights: [
      "Software Engineering",
      "Databases",
      "Web Development",
      "Object-Oriented Programming",
      "Team Projects",
    ],
  },
  {
    institution: "Baccalaureate in Computer Science",
    degree: "Secondary Education Diploma",
    period: "2021",
    highlights: ["Algorithms", "HTML", "CSS", "JavaScript", "PHP", "SQL", "MySQL"],
  },
]

export type Experience = {
  id: string
  organization: string
  position: string
  startDate: string
  endDate?: string
  location?: string
  description: string
  responsibilities?: string[]
  achievements?: string[]
  technologies?: string[]
}

export const experiences: Experience[] = []

export function formatDate(date: string) {
  const [year, month] = date.split("-")
  if (!month) return year

  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(new Date(`${year}-${month}-01T00:00:00Z`))
}
