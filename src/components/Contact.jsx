import './Contact.css'

const contactLinks = [
  { href: 'mailto:patel.katha@northeastern.edu', label: '✉ patel.katha@northeastern.edu' },
  {
    href: 'https://linkedin.com/in/kathapatel29',
    label: 'in LinkedIn',
    external: true,
  },
  { href: 'https://github.com/krp2001', label: '⌥ GitHub', external: true },
  { href: 'tel:8576933670', label: '☏ (857) 693-3670' },
]

function Contact() {
  return (
    <section id="contact">
      <div className="container">
        <div className="contact-inner">
          <div className="section-label contact-label">// 06 — contact</div>
          <h2>Let's build something.</h2>
          <p>
            I'm actively looking for enterprise software engineering roles where I can work on
            backend systems, cloud infrastructure, or full-stack platforms at scale. My schedule
            opens up in <strong>August 2026</strong> — let's talk.
          </p>
          <div className="contact-links">
            {contactLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="contact-link"
                {...(link.external ? { target: '_blank', rel: 'noopener' } : {})}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
