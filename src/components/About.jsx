import './About.css'

const infoCards = [
  {
    label: 'Current status',
    value: 'MS Software Engineering',
    sub: 'Northeastern University · Aug 2026',
  },
  {
    label: 'Location',
    value: 'Boston, MA',
    sub: 'Open to hybrid & remote',
  },
  {
    label: 'Focus areas',
    value: 'Backend · Cloud · Full-Stack',
    sub: 'Enterprise development roles',
  },
  {
    label: 'Phone',
    value: '(857) 693-3670',
  },
]

function About() {
  return (
    <section id="about">
      <div className="container">
        <div className="section-label">// 01 — about</div>
        <h2 className="section-title">Who I am</h2>
        <div className="about-grid">
          <div className="about-text">
            <p>
              I'm a <strong>software engineer</strong> pursuing my Master's in Software
              Engineering Systems at Northeastern University, with a background spanning
              full-stack development, cloud infrastructure, and enterprise backend systems.
            </p>
            <p>
              My engineering instinct is to find the bottleneck — whether that's a slow SQL
              query, an unmaintainable codebase, or a deployment process that blocks the team. I
              work across the stack but think like a backend engineer: with a bias toward
              reliability, observability, and systems that won't need rewriting in six months.
            </p>
            <p>
              At <strong>Software Velocity Corp</strong>, I architected a reusable React
              component library adopted across 3+ applications and built a full-stack GenAI
              testing platform — shipping features end-to-end from FastAPI to the browser. At{' '}
              <strong>Toshal Infotech</strong>, I cut database query time by 35% through SQL
              Server indexing and introduced caching that reduced API response time by 20%.
            </p>
            <p>
              I'm looking for <strong>enterprise software engineering roles</strong> where I can
              work on systems at scale — cloud infrastructure, backend services, or full-stack
              platforms that demand performance and reliability.
            </p>
            <div className="about-links">
              <a
                href="https://github.com/krp2001"
                className="about-link"
                target="_blank"
                rel="noopener"
              >
                → github.com/krp2001
              </a>
              <a
                href="https://linkedin.com/in/kathapatel29"
                className="about-link"
                target="_blank"
                rel="noopener"
              >
                → linkedin.com/kathapatel29
              </a>
              <a href="mailto:patel.katha@northeastern.edu" className="about-link">
                → patel.katha@northeastern.edu
              </a>
            </div>
          </div>
          <div className="about-sidebar">
            {infoCards.map((card) => (
              <div className="info-card" key={card.label}>
                <div className="info-card-label">{card.label}</div>
                <div className="info-card-value">{card.value}</div>
                {card.sub && <div className="info-card-sub">{card.sub}</div>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
