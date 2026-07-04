import './Skills.css'

const skillGroups = [
  {
    name: 'Cloud & DevOps',
    icon: '☁️',
    iconBg: 'var(--amber-dim)',
    tagClass: 'tag-amber',
    skills: ['AWS', 'Terraform', 'Packer', 'GitHub Actions', 'CI/CD', 'Git'],
  },
  {
    name: 'Backend',
    icon: '⚙️',
    iconBg: 'var(--green-dim)',
    tagClass: 'tag-green',
    skills: ['Spring Boot', 'Node.js', 'Express.js', 'FastAPI', 'ASP.NET Core', '.NET'],
  },
  {
    name: 'Frontend',
    icon: '🖥️',
    iconBg: 'var(--accent-dim)',
    tagClass: 'tag-blue',
    skills: ['React.js', 'TypeScript', 'Redux', 'ReactFlow', 'Vite', 'HTML5/CSS3'],
  },
  {
    name: 'Languages & Data',
    icon: '🗄️',
    iconBg: 'var(--purple-dim)',
    tagClass: 'tag-purple',
    skills: ['Java', 'Python', 'JavaScript', 'C#', 'MySQL', 'SQL Server', 'MongoDB'],
  },
  {
    name: 'Frameworks',
    icon: '🧩',
    iconBg: 'var(--bg-hover)',
    tagClass: 'tag-neutral',
    skills: ['Spring MVC', 'Spring Security', 'Hibernate', 'Bootstrap', 'REST API'],
  },
  {
    name: 'Methodologies',
    icon: '📐',
    iconBg: 'var(--bg-hover)',
    tagClass: 'tag-neutral',
    skills: ['Agile', 'Scrum', 'Automated Testing', 'OOD', 'System Design'],
  },
]

function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <div className="section-label">// 02 — skills</div>
        <h2 className="section-title">Technical toolkit</h2>
        <div className="skills-groups">
          {skillGroups.map((group) => (
            <div className="skill-group" key={group.name}>
              <div className="skill-group-header">
                <div className="skill-icon" style={{ background: group.iconBg }}>
                  {group.icon}
                </div>
                <div className="skill-group-name">{group.name}</div>
              </div>
              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span className={`tag ${group.tagClass}`} key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
