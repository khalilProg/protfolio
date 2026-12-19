export const profile = {
  name: "Mohamed Khalil Boujemaa",
  title: "Full-Stack Developer & DevOps Enthusiast",
  intro:
    "Software Engineering student at ESPRIT, building web applications and exploring Linux, cloud infrastructure, and automation.",
  location: "Tunis, Tunisia",
  email: "Khalilboujemaa2@gmail.com",
  github: "https://github.com/khalilProg",
  linkedin: "https://www.linkedin.com/in/khalil-boujemaa/",
  image: "/portrait.jpg",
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
    skills: ["Node.js", "Express", "Symfony", "Spring Boot", "Django", "REST APIs"],
  },
  {
    title: "Databases",
    skills: ["MySQL", "MongoDB"],
  },
  {
    title: "Systems",
    skills: ["Linux", "Docker", "Git"],
  },
  {
    title: "Engineering Practices",
    skills: ["Scrum", "UML"],
  },
  {
    title: "Professional Skills",
    skills: ["Problem Solving", "Critical Thinking", "Leadership"],
  },
]

export const aboutParagraphs = [
  "I am a Software Engineering student at ESPRIT based in Tunis, Tunisia. My journey started with web development and gradually expanded into backend systems, Linux administration, automation, and cloud technologies.",
  "I enjoy understanding how systems work under the hood, optimizing workflows, and building software that is both functional and maintainable.",
  "I use Arch Linux as my primary operating system and enjoy customizing my development environment with tools such as Neovim, Hyprland, and modern Linux\u00a0tooling.",
]

export type Project = {
  id: string
  slug: string
  title: string
  subtitle?: string
  description?: string
  detailedDescription?: string
  category?: string
  featuresHeading?: string
  features?: string[]
  technologies: string[]
  images: { src: string; alt: string; aspectRatio?: string }[]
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
    github: "https://github.com/khalilProg/bloodlink",
    images: [{
      src: "/projects/bloodlink.png",
      alt: "BloodLink homepage with its blood donation message and registration controls",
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
    github: "https://github.com/khalilProg/trips-reservation",
    images: [{
      src: "/projects/trips.webp",
      alt: "Basma excursion catalog with a view of Sidi Bou Saïd and destination cards showing available seats",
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
  {
    id: "tunsa-platform",
    slug: "tunsa-platform",
    title: "Espace Membres TUNSA",
    subtitle: "Member platform for the Tunisian Space Association",
    description: "A single workspace where TUNSA members can find the information and tools they need to take part in the association’s activities.",
    detailedDescription: "During my internship at TUNSA, I worked primarily on the Community Hub. The platform is designed to grow over time, with the first version planned around the modules listed here.",
    category: "Internship project",
    featuresHeading: "Planned first-version modules",
    features: [
      "Discussions for members, teams, and projects",
      "Team membership and responsibilities",
      "Project goals, progress, documents, and participants",
      "Task planning, assignment, and tracking",
      "Calendar for meetings, deadlines, and activities",
      "Shared data for teams and projects",
      "Membership dues, payments, and transaction history",
      "Internal request submission and tracking",
      "Shop for association products",
      "Event management, registration, and participation",
      "Ideas and proposals for new initiatives",
      "Official news, announcements, and publications",
    ],
    technologies: [],
    images: [{
      src: "/projects/tunsa-discussion.webp",
      alt: "Edited view of the TUNSA team discussion dashboard with conversation and announcement panels",
      aspectRatio: "1672 / 760",
    }],
  },
  {
    id: "autoloc",
    slug: "autoloc",
    title: "AutoLoc",
    subtitle: "Car rental agency management",
    description: "A Spring Boot backend for the day-to-day work of a car rental agency, from managing vehicles and clients to tracking reservations, contracts, and payments.",
    detailedDescription: "The REST API models how rental agencies operate. Staff and vehicles can be assigned to branches, equipment can be assigned to vehicles, and maintenance can be tracked alongside rental activity. The project uses Spring Data JPA with MySQL and documents its API with OpenAPI.",
    category: "Backend application",
    features: [
      "Fleet and equipment management",
      "Branch assignments for vehicles and staff",
      "Client and reservation records",
      "Rental contracts and payment records",
      "Vehicle maintenance tracking",
      "OpenAPI documentation",
    ],
    technologies: ["Java", "Spring Boot", "Spring Data JPA", "MySQL", "OpenAPI", "Docker Compose"],
    images: [],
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
  description?: string
  responsibilities?: string[]
  achievements?: string[]
  technologies?: string[]
}

export const experiences: Experience[] = [
  {
    id: "tunsa-2026",
    organization: "TUNSA",
    position: "Intern",
    startDate: "2026-07-13",
    endDate: "2026-08-28",
    description: "Worked primarily on the Community Hub for Espace Membres TUNSA, the association’s member platform.",
  },
  {
    id: "tunisian-post-2024",
    organization: "Tunisian Post",
    position: "Intern",
    startDate: "2024-07-01",
    endDate: "2024-07-31",
  },
]

export function formatDate(date: string) {
  const [year, month, day] = date.split("-")
  if (!month) return year

  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "short",
    day: day ? "numeric" : undefined,
    timeZone: "UTC",
  }).format(new Date(`${year}-${month}-${day ?? "01"}T00:00:00Z`))
}
