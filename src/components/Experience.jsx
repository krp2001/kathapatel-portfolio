import './Experience.css'

const experiences = [
  {
    company: 'Software Velocity Corp',
    date: 'Jan 2026 – May 2026',
    role: 'Development Engineer Co-op',
    location: 'Boston, MA',
    bullets: [
      <>
        Accelerated visualization development by{' '}
        <strong className="metric-highlight">40%</strong> by architecting a reusable React
        component library in an NX monorepo using ReactFlow and Dagre, enabling cross-team
        integration across 3+ applications.
      </>,
      <>
        Built a <strong>full-stack visualization platform</strong> for a GenAI-powered enterprise
        testing system — 6 interactive CRUD workflows using React, TypeScript, FastAPI, Python,
        and REST APIs.
      </>,
      <>
        Reduced debugging time by <strong className="metric-highlight">30%</strong> by engineering
        advanced diagram rendering with multi-root graph support, content-aware spacing, and
        custom routing algorithms for root-cause analysis.
      </>,
      <>
        Led migration of legacy visualization infrastructure from{' '}
        <strong>JavaScript to TypeScript</strong>, developing reusable patterns for complex
        frontend-backend integrations.
      </>,
      <>
        Increased build reliability to <strong className="metric-highlight">100%</strong> by
        establishing automated testing infrastructure, GitHub Actions CI/CD pipelines, and
        pre-commit validation.
      </>,
      <>
        Unblocked production deployment by reverse-engineering undocumented Python library
        behavior and creating a reusable integration approach adopted across backend workflows.
      </>,
    ],
  },
  {
    company: 'Toshal Infotech',
    date: 'Sep 2023 – Aug 2024',
    role: 'Back-end Developer Intern · Inventory Management System',
    location: 'Surat, India',
    bullets: [
      <>
        Boosted inventory API response time by <strong className="metric-highlight">20%</strong>{' '}
        by implementing caching in the .NET framework, eliminating critical performance
        bottlenecks.
      </>,
      <>
        Improved inventory accuracy by <strong className="metric-highlight">50%</strong> by
        refining system calculation logic across the inventory management pipeline.
      </>,
      <>
        Optimized SQL Server database queries by <strong className="metric-highlight">35%</strong>{' '}
        through strategic indexing and query restructuring.
      </>,
      <>
        Implemented a <strong>role-based authentication system</strong> in ASP.NET Core MVC,
        enhancing system security by 30% with controlled access for users and administrators.
      </>,
    ],
  },
  {
    company: 'Ask E-Square Business Solutions',
    date: 'May 2023 – Aug 2023',
    role: 'Front-end Developer Intern · Food Ordering Website',
    location: 'Surat, India',
    bullets: [
      <>
        Drove a <strong className="metric-highlight">25%</strong> boost in user engagement through
        implementation of an interactive, responsive food ordering website.
      </>,
      <>
        Improved data fetching performance by <strong className="metric-highlight">30%</strong> by
        leveraging JSON-based API integration with optimized web server communication.
      </>,
      <>
        Refactored JavaScript codebase using modular programming principles, reducing code
        redundancy by <strong className="metric-highlight">40%</strong>.
      </>,
      <>
        Delivered <strong>100% mobile compatibility</strong> through responsive UI built with
        HTML, CSS, and JavaScript.
      </>,
    ],
  },
]

function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <div className="section-label">// 03 — experience</div>
        <h2 className="section-title">Where I've worked</h2>
        <div className="timeline">
          {experiences.map((exp) => (
            <div className="timeline-item" key={exp.company}>
              <div className="exp-header">
                <div className="exp-company">{exp.company}</div>
                <div className="exp-date">{exp.date}</div>
              </div>
              <div className="exp-role">{exp.role}</div>
              <div className="exp-location">{exp.location}</div>
              <ul className="exp-bullets">
                {exp.bullets.map((bullet, i) => (
                  <li key={i}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
