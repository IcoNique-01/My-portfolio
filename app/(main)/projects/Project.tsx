"use client";

import ProjectRS from "./ProjectRS";
import ProjectCite from "./ProjectCite";
import { projects } from "@/data/projects";
import { useState } from "react";

const Project = () => {
  const [postPerPage] = useState(6);
  const [currentPage, setCurrentPage] = useState(1);
  const indexOfLastPost = currentPage * postPerPage;
  const indexOfFirstPost = indexOfLastPost - postPerPage;
  const totalPage = Math.ceil(projects.length / postPerPage);
  const endOfPage = currentPage === totalPage || totalPage === 0;

  return (
    <section className="w-full flex flex-col-reverse lg:grid lg:grid-cols-5 gap-4">
      <div className="lg:col-span-4 space-y-6">
        <div className="grid sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-5">
          {projects.slice(indexOfFirstPost, indexOfLastPost).map((project) => (
            <ProjectCite key={project.id} project={project} />
          ))}
        </div>
        <div className="w-full flex items-center justify-between">
          <button
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
            className={`rounded-xl duration-300 ease-in-out px-6 py-1 ${currentPage === 1 ? "text-neutral-500 cursor-not-allowed" : "text-blue-700 dark:text-blue-200 bg-indigo-200/50 dark:bg-indigo-800/30 hover:bg-indigo-300/60 dark:hover:bg-indigo-500/30 cursor-pointer"}`}
          >
            Previous
          </button>
          <span className="text-neutral-500 dark:text-neutral-200/80">
            Showing: <span>{currentPage}</span> - <span>{totalPage}</span>
          </span>
          <button
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={endOfPage}
            className={`rounded-xl duration-300 ease-in-out px-6 py-1 ${endOfPage ? "text-neutral-500 cursor-not-allowed" : "text-blue-700 dark:text-blue-200 bg-indigo-200/50 dark:bg-indigo-800/30 hover:bg-indigo-300/60 dark:hover:bg-indigo-500/30 cursor-pointer"}`}
          >
            Next
          </button>
        </div>
      </div>
      <div className="w-full h-full">
        <ProjectRS />
      </div>
    </section>
  );
};

export default Project;
