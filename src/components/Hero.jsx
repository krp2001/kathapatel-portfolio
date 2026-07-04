import './Hero.css'

const stats = [
  { num: '40', unit: '%', label: 'faster visualization dev' },
  { num: '35', unit: '%', label: 'query time reduction' },
  { num: '100', unit: '%', label: 'build reliability achieved' },
  { num: '3', unit: '+', label: 'years backend experience' },
]

function Hero() {
  return (
    <section id="hero">
      <div className="hero-grid-bg"></div>
      <div className="hero-glow"></div>
      <div className="container hero-content">
        <div className="hero-eyebrow">available for enterprise roles · Boston, MA</div>
        <h1 className="hero-name">
          Katha
          <br />
          <span className="accent">Patel.</span>
        </h1>
        <div className="hero-title">
          Software Engineer · Full-Stack &amp; Cloud
          <span className="cursor"></span>
        </div>
        <p className="hero-desc">
          I build systems that scale. From cloud-native AWS infrastructure to high-performance
          APIs and React visualization platforms — I turn complex backend challenges into
          measurable improvements.
        </p>
        <div className="hero-actions">
          <a href="#experience" className="btn-primary">
            View my work
          </a>
          <a
            href="https://github.com/krp2001"
            className="btn-secondary"
            target="_blank"
            rel="noopener"
          >
            GitHub ↗
          </a>
          <a
            href="https://linkedin.com/in/kathapatel29"
            className="btn-secondary"
            target="_blank"
            rel="noopener"
          >
            LinkedIn ↗
          </a>
        </div>
        <div className="hero-stats">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="stat-num">
                {stat.num}
                <span>{stat.unit}</span>
              </div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
