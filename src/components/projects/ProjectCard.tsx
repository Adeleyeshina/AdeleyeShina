import { techColors, type ProjectItem } from "../../utils/contant";

interface ProjectCardProps {
  project: ProjectItem;
  cardBgClass?: string;
}

/** Shared project card used by both FeaturedProjects and ProjectsGrid. */
const ProjectCard = ({ project, cardBgClass = "bg-surface" }: ProjectCardProps) => {
  return (
    <div
      className={`project-card text-left ${cardBgClass} rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow cursor-pointer flex flex-col`}
    >
      {project.image ? (
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-48 object-cover object-top"
        />
      ) : (
        <div className="w-full h-48 bg-gradient-to-br from-slate-900 via-blue-900 to-sky-600 flex items-center justify-center px-6 text-center">
          <span className="text-white text-xl font-bold tracking-tight">
            {project.title}
          </span>
        </div>
      )}

      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-2xl font-bold text-primarytext mb-2">
          {project.title}
        </h3>
        <p className="text-secondarytext mb-4 flex-1">{project.description}</p>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((tech, idx) => (
            <span
              key={idx}
              className={`tech-badge px-3 py-1 rounded-full text-sm font-medium ${
                techColors[tech] || "bg-gray-300 text-black"
              }`}
            >
              {tech}
            </span>
          ))}
        </div>

        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand font-medium hover:underline mt-auto"
        >
          View Project →
        </a>
      </div>
    </div>
  );
};

export default ProjectCard;
