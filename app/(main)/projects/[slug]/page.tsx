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
    <main className=" space-y-4">
      <div className="flex flex-col items-start gap-1">
        <h1 className="text-3xl uppercase font-extrabold tracking-wider text-blue-700 dark:text-blue-200">
          {project.name}
        </h1>
        <span className="text-sm italic text-neutral-400">{project.body}</span>
      </div>
      <div className="flex flex-col gap-2">
        {project.description.map((item, index) => (
          <p key={index}>{item}</p>
        ))}
      </div>
      <div>
        <h3 className="text-xl tracking-wider text-blue-700 dark:text-blue-200">
          Case Study
        </h3>
        <ol className="list-[lower-roman] list-inside space-y-2">
          {project.case_study.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ol>
      </div>
      <div>
        <h3 className="text-xl tracking-wider text-blue-700 dark:text-blue-200">
          Challenges
        </h3>
        <ol className="list-[lower-alpha] list-inside space-y-2">
          {project.case_study.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ol>
      </div>
      <div>
        <h3 className="text-xl tracking-wider text-blue-700 dark:text-blue-200">
          Images
        </h3>
        <div className=" grid grid-cols-2 w-full gap-3"></div>
      </div>
      <a
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        className=" text-blue-700 dark:text-blue-200 cursor-pointer"
      >
        Visit Project
      </a>
    </main>
  );
};

export default DynamicPage;
