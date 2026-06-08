import { Link } from 'react-router-dom'
import { useProjects } from '../hooks/useProjects'
import { ProjectCard } from '../components/ProjectCard'
import { TechBadge } from '../components/ui/TechBadge'
import { SkeletonCard } from '../components/ui/SkeletonCard'

const topSkills = [
  'React', 'TypeScript', 'Node.js', 'Tailwind CSS',
  'PostgreSQL', 'Supabase', 'Git', 'Docker',
]

export function Home() {
  const { projects, loading } = useProjects(true)

  return (
    <div>
      <section className="min-h-[calc(100vh-4rem)] flex items-center pt-16">
        <div className="container-main">
          <div className="max-w-3xl">
            <h1 className="text-headline-xl text-primary mb-4">
              Hi, I'm Ghazi.
            </h1>
            <p className="text-headline-lg text-on-surface mb-2">
              I build modern, performant web experiences.
            </p>
            <p className="text-body-lg text-on-surface-variant mb-8 max-w-xl">
              Full-stack developer specializing in React, Node.js, and cloud-native applications.
              I turn complex problems into clean, elegant solutions.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/projects"
                className="inline-flex items-center px-6 py-3 bg-primary-container text-white rounded text-label-mono hover:brightness-110 active:brightness-90 transition-all"
              >
                View Work
                <span className="material-symbols-outlined ml-1 text-[18px]">arrow_forward</span>
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center px-6 py-3 bg-transparent text-on-surface border border-outline-variant rounded text-label-mono hover:bg-surface-container transition-all"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container-main">
        <div className="flex flex-col md:flex-row items-start gap-10 md:gap-16">
          <div className="flex-1">
            <h2 className="text-headline-lg text-on-surface mb-4">About Me</h2>
            <p className="text-body-md text-on-surface-variant mb-3">
              I'm a web developer with a passion for creating fast, accessible, and
              user-friendly applications. With experience across the full stack,
              I enjoy bringing ideas to life through clean code and thoughtful design.
            </p>
            <p className="text-body-md text-on-surface-variant">
              When I'm not coding, you'll find me exploring new technologies,
              contributing to open-source projects, or writing about my learnings.
            </p>
          </div>
          <div className="w-48 h-48 rounded-xl bg-surface-container flex items-center justify-center shrink-0 border border-outline-variant/50">
            <span className="material-symbols-outlined text-5xl text-on-surface-variant">person</span>
          </div>
        </div>
      </section>

      <section className="container-main mt-section">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-headline-lg text-on-surface">Skills</h2>
          <Link to="/skills" className="text-label-mono text-primary hover:underline">
            View all &rarr;
          </Link>
        </div>
        <div className="flex flex-wrap gap-3">
          {topSkills.map((skill) => (
            <TechBadge key={skill} label={skill} />
          ))}
        </div>
      </section>

      <section className="container-main mt-section">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-headline-lg text-on-surface">Featured Projects</h2>
          <Link to="/projects" className="text-label-mono text-primary hover:underline">
            View all &rarr;
          </Link>
        </div>
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : projects.length === 0 ? (
          <p className="text-body-md text-on-surface-variant">No featured projects yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </section>

      <section className="mt-section bg-primary-container">
        <div className="container-main py-20 text-center">
          <h2 className="text-headline-lg text-white mb-4">
            Have a project in mind?
          </h2>
          <p className="text-body-lg text-white/80 mb-8 max-w-md mx-auto">
            Let's work together to bring your ideas to life.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center px-6 py-3 bg-white text-primary-container rounded text-label-mono hover:brightness-95 active:brightness-90 transition-all"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  )
}
