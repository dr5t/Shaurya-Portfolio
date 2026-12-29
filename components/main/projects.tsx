import { ProjectCard } from "@/components/sub/project-card";
import { PROJECTS } from "@/constants";

export const Projects = () => {
  return (
    <section
      id="projects"
      className="flex flex-col items-center justify-center py-10"
    >
      <h1 className="text-3xl md:text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 pb-10 pt-4">
        My Projects
      </h1>
      <div className="h-full w-full flex flex-row overflow-x-auto snap-x snap-mandatory gap-6 px-10 pb-10 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
        {PROJECTS.map((project) => (
          <div key={project.title} className="snap-center shrink-0 w-[85vw] sm:w-[350px] md:w-[400px]">
            <ProjectCard
              src={project.image}
              title={project.title}
              description={project.description}
              link={project.link}
            />
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-8">
        <a 
          href="https://github.com/your-username"
          target="_blank"
          rel="noreferrer noopener"
          className="moving-border-container rounded-full px-[1px] py-[1px] overflow-hidden group cursor-pointer"
        >
          <div className="moving-border-gradient opacity-70 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="moving-border-content px-8 py-3 rounded-full bg-[#030014] group-hover:bg-[#0a0118] transition-colors duration-300">
            <span className="text-white font-semibold tracking-wide">More Projects on GitHub</span>
          </div>
        </a>
      </div>
    </section>
  );
};
