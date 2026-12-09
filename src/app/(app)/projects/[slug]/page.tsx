import { notFound } from "next/navigation";

import ProjectDetails from "@/components/project/ProjectDetails";
import { PortfolioContentProvider } from "@/components/providers/PortfolioContentProvider";
import { getPortfolioContent, getPortfolioProject } from "@/lib/portfolio-data";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const project = await getPortfolioProject(slug);
  if (!project) return { title: "Project Not Found" };
  const image = project.hoverImage || project.images[0];
  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: `${project.title} - Olasubomi Olubisi`,
      description: project.description,
      images: image
        ? [{ url: image, width: 1200, height: 630, alt: project.title }]
        : [],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
      images: image ? [image] : [],
    },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const [project, content] = await Promise.all([
    getPortfolioProject(slug),
    getPortfolioContent(),
  ]);
  if (!project) notFound();
  return (
    <PortfolioContentProvider content={content}>
      <ProjectDetails key={project.slug} project={project} />
    </PortfolioContentProvider>
  );
}
