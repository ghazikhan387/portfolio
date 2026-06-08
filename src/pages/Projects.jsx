import { useState } from 'react'
import { useProjects } from '../hooks/useProjects'
import { ProjectCard } from '../components/ProjectCard'
import { SkeletonCard } from '../components/ui/SkeletonCard'

export function Projects() {
  const { projects, loading } = useProjects()
  const [filter, setFilter] = useState('')

  const allTags = [...new Set(projects.flatMap((p) => p.tech_stack || []))].sort()

  const filtered = filter
    ? projects.filter((p) => (p.tech_stack || []).includes(filter))
    : projects

  return (
    <div className="container-main pt-24 pb-16">
      <h1 className="text-headline-lg text-on-surface mb-2">Projects</h1>
      <p className="text-body-lg text-on-surface-variant mb-8">
        A selection of things I've built.
      </p>

      {allTags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setFilter('')}
            className={`px-3 py-1.5 rounded text-label-mono transition-colors ${
              !filter
                ? 'bg-primary text-white'
                : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-low'
            }`}
          >
            All
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setFilter(tag)}
              className={`px-3 py-1.5 rounded text-label-mono transition-colors ${
                filter === tag
                  ? 'bg-primary text-white'
                  : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-low'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16">
          <span className="material-symbols-outlined text-5xl text-on-surface-variant/40 mb-3">folder_off</span>
          <p className="text-body-md text-on-surface-variant">
            {filter
              ? `No projects tagged with "${filter}".`
              : 'No projects yet. Check back soon!'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  )
}
