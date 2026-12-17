import { projects } from "@/data/projects";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaPhp } from "react-icons/fa6";
import Link from "next/link";

import {
  SiTailwindcss,
  SiTypescript,
  SiNextdotjs,
  SiMysql,
  SiLaravel,
} from "react-icons/si";

const fullIcon: Record<string, React.ComponentType<any>> = {
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  FaPhp,
  SiMysql,
  FaReact,
  FaJs,
  FaCss3Alt,
  FaHtml5,
  SiLaravel,
};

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
      <div className="flex flex-col items-start gap-1.5">
        <div className="flex flex-wrap items-center justify-between w-full">
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl uppercase font-extrabold tracking-wider text-blue-700 dark:text-blue-200">
            {project.name}
          </h1>
          <Link
            href="/projects"
            className="text-blue-700 dark:text-blue-200 cursor-pointer flex items-center gap-2 shrink-0"
          >
            <ArrowLeft className="w-4 h-4" /> Go Back
          </Link>
        </div>
        <span className="text-sm italic text-neutral-400 dark:text-neutral-200/80">
          {project.body}
        </span>
        <div className="flex flex-col sm:flex-row gap-1.5 h-full items-start sm:items-center">
          <span className="text-neutral-500 dark:text-neutral-200/80 text-sm text-nowrap">
            Stacks used:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {project.stack
              .filter((img) => img.status === true)
              .map((item, e) => {
                const IconComponent = fullIcon[item.icon];
                return (
                  <div
                    key={e}
                    className="text-blue-700 dark:text-blue-200 bg-indigo-200/50 dark:bg-indigo-800/30 flex items-center gap-2 px-4 py-0.5 rounded-xl text-sm"
                  >
                    <IconComponent className="w-3.5 h-3.5" />
                    {item.name}
                  </div>
                );
              })}
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        {project.description.map((item, index) => (
          <p key={index}>{item}</p>
        ))}
      </div>
      <div>
        <h3 className="text-lg sm:text-xl tracking-wider text-blue-700 dark:text-blue-200">
          Case Study
        </h3>
        <ol className="list-[lower-roman] list-inside space-y-2">
          {project.case_study.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ol>
      </div>
      {project.technical_opp && (
        <div>
          <h3 className="text-lg sm:text-xl tracking-wider text-blue-700 dark:text-blue-200">
            Technical Challenges
          </h3>
          <div className="flex flex-col items-start gap-2">
            {project.technical.map((tech, h) => (
              <div key={h || tech.id} className=" flex flex-col items-start">
                <h2 className="flex items-center gap-1 text-neutral-800 font-semibold dark:text-neutral-50">
                  <span>{tech.id + 1}</span>
                  <span>{tech.title}</span>
                </h2>
                <p className="font-light">{tech.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
      {project.challenges.length > 0 && (
        <div>
          <h3 className="text-lg sm:text-xl tracking-wider text-blue-700 dark:text-blue-200">
            Challenges
          </h3>
          <ol className="list-[lower-alpha] list-inside space-y-2">
            {project.challenges.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ol>
        </div>
      )}
      <div>
        <h3 className="text-lg sm:text-xl mb-2 tracking-wider text-blue-700 dark:text-blue-200">
          Images
        </h3>
        <div className=" grid lg:grid-cols-2 w-full gap-4">
          {project.other_imgs.length > 0 ? (
            project.other_imgs.map((image, i) => (
              <div
                key={i}
                className="w-full flex items-center justify-center overflow-hidden rounded-xl h-36 sm:h-56 lg:h-52"
              >
                <img
                  src={image}
                  loading="lazy"
                  alt="image"
                  className="w-full h-full "
                />
              </div>
            ))
          ) : (
            <p className=" text-neutral-400 dark:text-neutral-200/80 italic">
              There are no available images
            </p>
          )}
        </div>
      </div>
      {project.live_demo && (
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className=" rounded-xl text-blue-700 dark:text-blue-200 bg-indigo-200/50 dark:bg-indigo-800/30 hover:bg-indigo-300/60 dark:hover:bg-indigo-500/30 duration-300 ease-in-out px-6 py-1 cursor-pointer flex items-center w-fit gap-2 hover:gap-4 "
        >
          Visit Live Demo <ArrowRight className="w-4 h-4" />
        </a>
      )}
    </main>
  );
};

export default DynamicPage;
