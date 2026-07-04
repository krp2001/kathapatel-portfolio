import './Projects.css'

const projects = [
  {
    name: 'Cloud-Native Web Application Deployment',
    date: 'Sep – Dec 2025',
    desc: 'Architected a production-grade cloud-native backend and infrastructure on AWS using Infrastructure as Code. Built secure CI/CD pipelines with automated AMI baking and Auto Scaling Group refresh cycles.',
    metrics: ['↑ 40% deployment reliability', '↓ 60% config drift'],
    tech: [
      { label: 'AWS EC2', cls: 'tag-amber' },
      { label: 'RDS', cls: 'tag-amber' },
      { label: 'S3', cls: 'tag-amber' },
      { label: 'Lambda', cls: 'tag-amber' },
      { label: 'SNS', cls: 'tag-amber' },
      { label: 'Secrets Manager', cls: 'tag-amber' },
      { label: 'KMS', cls: 'tag-amber' },
      { label: 'Terraform', cls: 'tag-amber' },
      { label: 'Packer', cls: 'tag-amber' },
      { label: 'React', cls: 'tag-blue' },
      { label: 'Node.js', cls: 'tag-green' },
      { label: 'GitHub Actions', cls: 'tag-neutral' },
    ],
  },
  {
    name: 'GenAI Enterprise Testing Platform',
    date: 'Jan – May 2026',
    desc: 'Full-stack visualization platform for a GenAI-powered enterprise testing system. Designed and built 6 interactive CRUD workflows and a reusable diagram rendering engine with custom graph layout algorithms.',
    metrics: ['↑ 40% dev velocity', '↓ 30% debug time'],
    tech: [
      { label: 'React', cls: 'tag-blue' },
      { label: 'TypeScript', cls: 'tag-blue' },
      { label: 'ReactFlow', cls: 'tag-blue' },
      { label: 'FastAPI', cls: 'tag-green' },
      { label: 'Python', cls: 'tag-green' },
      { label: 'NX Monorepo', cls: 'tag-neutral' },
      { label: 'REST APIs', cls: 'tag-neutral' },
    ],
  },
  {
    name: 'Inventory Management System',
    date: 'Sep 2023 – Aug 2024',
    desc: 'Enterprise inventory platform with role-based access control, caching layer, and heavily optimized SQL Server queries. Delivered measurable improvements across response time, accuracy, and system security.',
    metrics: ['↓ 35% query time', '↑ 50% data accuracy'],
    tech: [
      { label: 'ASP.NET Core', cls: 'tag-neutral' },
      { label: '.NET', cls: 'tag-neutral' },
      { label: 'SQL Server', cls: 'tag-purple' },
      { label: 'C#', cls: 'tag-neutral' },
      { label: 'RBAC', cls: 'tag-neutral' },
    ],
  },
]

function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <div className="section-label">// 04 — projects</div>
        <h2 className="section-title">Things I've built</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.name}>
              <div className="project-header">
                <div className="project-name">{project.name}</div>
                <div className="project-date">{project.date}</div>
              </div>
              <p className="project-desc">{project.desc}</p>
              <div className="project-metrics">
                {project.metrics.map((metric) => (
                  <span className="metric-chip" key={metric}>
                    {metric}
                  </span>
                ))}
              </div>
              <div className="project-tech">
                {project.tech.map((t) => (
                  <span className={`tag ${t.cls}`} key={t.label}>
                    {t.label}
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

export default Projects
