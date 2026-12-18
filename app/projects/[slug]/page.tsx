import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ProjectDetails } from "@/components/projects/project-details"
import { profile, projects } from "@/lib/data"

type ProjectPageProps = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((item) => item.slug === slug)
  if (!project) notFound()

  const title = `${project.title} | ${profile.name}`
  const description = project.description
  const url = `/projects/${slug}`
  const images = project.images.map(({ src, alt }) => ({ url: src, alt }))

  return {
    title: project.title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images, type: "website", siteName: profile.name },
    twitter: { title, description, card: images.length ? "summary_large_image" : "summary", images },
  }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = projects.find((item) => item.slug === slug)
  if (!project) notFound()

  return <ProjectDetails project={project} />
}
