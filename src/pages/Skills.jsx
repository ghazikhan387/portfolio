const skillCategories = [
  {
    name: 'Languages',
    skills: [
      { name: 'TypeScript', level: 5 },
      { name: 'JavaScript', level: 5 },
      { name: 'Python', level: 3 },
      { name: 'SQL', level: 4 },
    ],
  },
  {
    name: 'Frontend',
    skills: [
      { name: 'React', level: 5 },
      { name: 'Tailwind CSS', level: 5 },
      { name: 'HTML/CSS', level: 5 },
      { name: 'Next.js', level: 4 },
    ],
  },
  {
    name: 'Backend',
    skills: [
      { name: 'Node.js', level: 4 },
      { name: 'Express', level: 4 },
      { name: 'Supabase', level: 4 },
      { name: 'REST APIs', level: 5 },
    ],
  },
  {
    name: 'Databases',
    skills: [
      { name: 'PostgreSQL', level: 4 },
      { name: 'MongoDB', level: 3 },
      { name: 'Redis', level: 2 },
    ],
  },
  {
    name: 'DevOps & Tools',
    skills: [
      { name: 'Git', level: 5 },
      { name: 'Docker', level: 3 },
      { name: 'GitHub Actions', level: 3 },
      { name: 'Vercel', level: 4 },
    ],
  },
]

function SkillBar({ level }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className={`h-1.5 w-5 rounded-full transition-colors ${
            i < level ? 'bg-primary' : 'bg-outline-variant'
          }`}
        />
      ))}
    </div>
  )
}

export function Skills() {
  return (
    <div className="container-main pt-24 pb-16">
      <h1 className="text-headline-lg text-on-surface mb-2">Skills & Tools</h1>
      <p className="text-body-lg text-on-surface-variant mb-12 max-w-xl">
        Technologies I work with regularly. Always learning and expanding my toolkit.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {skillCategories.map((category) => (
          <div key={category.name}>
            <h2 className="text-headline-md text-on-surface mb-4">{category.name}</h2>
            <div className="space-y-3">
              {category.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="flex items-center justify-between py-2 px-3 rounded bg-surface-container-lowest border border-outline-variant/50"
                >
                  <span className="text-body-md text-on-surface font-mono">{skill.name}</span>
                  <SkillBar level={skill.level} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
