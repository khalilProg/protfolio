import { Mail, MapPin, Phone } from "lucide-react"
import { Github, Linkedin } from "@/components/icons"
import type { ComponentType, SVGProps } from "react"

export const profile = {
  name: "Mohamed Khalil Boujemaa",
  title: "Full-Stack Developer & DevOps Enthusiast",
  intro:
    "Software Engineering student passionate about building modern applications, exploring Linux systems, and growing into Cloud and DevOps engineering. I enjoy creating reliable software, learning infrastructure technologies, and solving real-world problems through clean engineering practices.",
  location: "Tunis, Tunisia",
  email: "Khalilboujemaa2@gmail.com",
  phone: "+216 28 158 292",
  github: "https://github.com/khalilProg",
  linkedin: "https://www.linkedin.com/in/khalil-boujemaa/",
}

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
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

export const stats = [
  { value: 8, suffix: "+", label: "Languages" },
  { value: 3, suffix: "", label: "Featured Projects" },
  { value: 5, suffix: "+", label: "Technologies" },
  { value: 2023, suffix: "", label: "At ESPRIT Since" },
]

export type Project = {
  title: string
  subtitle: string
  description: string
  features?: string[]
  tech: string[]
  github: string
  image: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    title: "BloodLink",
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
    tech: ["Symfony", "JavaFX", "MySQL", "REST APIs", "Git"],
    github:
      "https://github.com/YChaffai/Esprit-PIDEV-3A47-2026-Bloodlink",
    image: "/projects/bloodlink.png",
    featured: true,
  },
  {
    title: "Trips Reservation & Admin Dashboard",
    subtitle: "Reservation & Management Platform",
    description:
      "Developed reservation management functionality and an administrative dashboard allowing management of trips and reservations within a larger web platform.",
    tech: ["PHP", "JavaScript", "Bootstrap", "Chart.js"],
    github: "https://github.com/zaabola/projet-web3",
    image: "/projects/trips.png",
  },
  {
    title: "MongoDB Admin Dashboard",
    subtitle: "Visual Database Management",
    description:
      "A modern dashboard created to manage MongoDB collections and visualize data more efficiently than working directly through terminal commands.",
    tech: ["Next.js", "React", "Tailwind CSS", "MongoDB", "TypeScript"],
    github: "https://github.com/khalilProg",
    image: "/projects/mongo-dashboard.png",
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

export type ContactItem = {
  icon: ComponentType<SVGProps<SVGSVGElement>>
  label: string
  value: string
  href?: string
}

export const contactItems: ContactItem[] = [
  { icon: MapPin, label: "Location", value: profile.location },
  {
    icon: Mail,
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s/g, "")}`,
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/khalilProg",
    href: profile.github,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "khalil-boujemaa",
    href: profile.linkedin,
  },
]
