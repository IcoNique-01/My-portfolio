import { projects } from "@/data/projects";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}


const DynamicPage = async ({ params }: PageProps) => {
  const { slug } = await params;

  const project = projects.find((project) => project.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main>
      <h1>{project.name}</h1>

      <p>{project.body}</p>

      <a href={project.href} target="_blank" rel="noopener noreferrer">
        Visit Project
      </a>
    </main>
  );
};

export default DynamicPage;
