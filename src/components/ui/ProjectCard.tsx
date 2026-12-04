import { cn } from "cn"
import { useTranslation } from "react-i18next";
import { type Project } from '../../data/projects-data'

export const ProjectCard = (project: Project) => {
  const { t } = useTranslation();

  return (
    <div className="bg-(--bg-card) rounded-lg p-6 shadow-[0_4px_6px_rgba(0,0,0,0.2)] border border-solid border-(--metallic-blue) relative">
      <img src={project.images[0].src} alt={project.alt} />
      <h3 className="text-lg font-semibold mt-4">{project.title}</h3>
      <p className="text-gray-400 mt-2 mb-4">{project.description}</p>
      <div className="absolute bottom-1 left-6 mt-4 flex gap-4">
        <a 
          href={project.siteLink ?? "#"} 
          target="_blank" 
          rel="noopener noreferrer"
          className={cn(
            "no-underline font-bold bg-linear-[135deg,var(--primary-blue),var(--accent-blue)] bg-clip-text text-transparent",
            !project.siteLink && "pointer-events-none opacity-40 cursor-not-allowed"
          )}
        >
          {t("projects.siteLink")}
        </a>
        <a 
          href={project.codeLink ?? "#"} 
          target="_blank" 
          rel="noopener noreferrer" 
          className={cn(
            "no-underline font-bold bg-linear-[135deg,var(--primary-blue),var(--accent-blue)] bg-clip-text text-transparent",
            !project.codeLink && "pointer-events-none opacity-40 cursor-not-allowed"
          )}
        >
          {t("projects.codeLink")}
        </a>
      </div>
    </div>
  )
}