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
    <main className=" space-y-2">
      <h1 className="text-3xl uppercase font-extrabold tracking-wider text-blue-700 dark:text-blue-200">
        {project.name}
      </h1>
      <p>{project.body}</p>
      <a href={project.href} target="_blank" rel="noopener noreferrer" className=" text-blue-700 dark:text-blue-200 cursor-pointer">
        Visit Project
      </a>
    </main>
  );
};

export default DynamicPage;
