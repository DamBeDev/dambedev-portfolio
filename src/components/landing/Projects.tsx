import { useTranslation } from "react-i18next";
import { ProjectCard } from '../ui/ProjectCard'
import { getProjects } from "@/data/projects-data";


export const Projects = () => {
  const { t } = useTranslation();
  const projects = getProjects(t);
  
  return (
    <section id="projects" className="animate-fade-in scroll-mt-[8rem] flex flex-col items-center gap-6 px-4 lg:px-20 py-6 lg:py-24 md:flex-row bg-(--bg-dark)">
      <div className="content space-y-2 lg:space-y-4 flex-shrink-0 flex-1 text-left">
        <h2 className="text-xl md:text-2xl font-bold bg-linear-[135deg,var(--primary-blue),var(--accent-blue)] bg-clip-text text-transparent">{t("projects.title")}</h2>
        <div className="hidden sm:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(project => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </div>
    </section>
  )
}