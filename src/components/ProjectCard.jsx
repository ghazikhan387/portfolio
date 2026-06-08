import { TechBadge } from './ui/TechBadge'

export function ProjectCard({ project }) {
  return (
    <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/50 overflow-hidden hover:shadow-sm transition-shadow group">
      {project.image_url ? (
        <div className="aspect-video bg-surface-container overflow-hidden">
          <img
            src={project.image_url}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
            loading="lazy"
          />
        </div>
      ) : (
        <div className="aspect-video bg-surface-container flex items-center justify-center">
          <span className="material-symbols-outlined text-4xl text-on-surface-variant/40">image</span>
        </div>
      )}
      <div className="p-4">
        <h3 className="text-headline-md text-on-surface mb-1">{project.title}</h3>
        <p className="text-body-md text-on-surface-variant line-clamp-2 mb-3">
          {project.description}
        </p>
        {project.tech_stack?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tech_stack.map((tech) => (
              <TechBadge key={tech} label={tech} />
            ))}
          </div>
        )}
        <div className="flex items-center gap-3">
          {project.live_url && (
            <a
              href={project.live_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-label-mono text-primary hover:underline"
            >
              Live
              <span className="material-symbols-outlined text-[16px]">open_in_new</span>
            </a>
          )}
          {project.github_url && (
            <a
              href={project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-label-mono text-on-surface-variant hover:text-on-surface transition-colors"
            >
              <span className="material-symbols-outlined text-[16px]">code</span>
              GitHub
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
