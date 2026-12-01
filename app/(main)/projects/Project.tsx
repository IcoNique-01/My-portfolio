import ProjectRS from "./ProjectRS";
import ProjectCite from "./ProjectCite";
import { projects } from "@/data/projects";

const Project = () => {
  return (
    <section className="w-full flex flex-col-reverse lg:grid lg:grid-cols-5 gap-4">
      <div className="lg:col-span-4">
        <div className="grid sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-5">
          {projects.map((project) => (
            <ProjectCite key={project.id} project={project} />
          ))}
        </div>
      </div>
      <div className="w-full h-full">
        <ProjectRS />
      </div>
    </section>
  );
};

export default Project;
