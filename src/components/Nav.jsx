import './Nav.css'

const links = [
  { href: '#about', label: 'about' },
  { href: '#skills', label: 'skills' },
  { href: '#experience', label: 'experience' },
  { href: '#projects', label: 'projects' },
  { href: '#education', label: 'education' },
  { href: '#contact', label: 'contact' },
]

function Nav() {
  return (
    <nav className="nav">
      <div className="nav-logo">
        <span>~/</span>katha-patel
      </div>
      <ul className="nav-links">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
      <a href="mailto:patel.katha@northeastern.edu" className="nav-cta">
        get in touch →
      </a>
    </nav>
  )
}

export default Nav
