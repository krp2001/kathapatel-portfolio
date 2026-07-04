import './Education.css'

const education = [
  {
    degree: 'Master of Science',
    school: 'Northeastern University',
    program: 'Software Engineering Systems',
    date: 'Boston, MA · Aug 2024 – Aug 2026',
    courses:
      'Coursework: Object Oriented Design · Web Design & UX · Enterprise Software Design · Algorithms · Big Data & Indexing · Network Structure & Cloud Computing',
  },
  {
    degree: 'Bachelor of Engineering',
    school: 'Sarvajanik College of Engineering & Technology',
    program: 'Computer Engineering',
    date: 'Surat, India · Jun 2019 – Apr 2023',
    courses:
      'Foundation in computer engineering fundamentals, data structures, algorithms, systems design, and software development principles.',
  },
]

function Education() {
  return (
    <section id="education">
      <div className="container">
        <div className="section-label">// 05 — education</div>
        <h2 className="section-title">Academic background</h2>
        <div className="edu-grid">
          {education.map((edu) => (
            <div className="edu-card" key={edu.school}>
              <div className="edu-degree">{edu.degree}</div>
              <div className="edu-school">{edu.school}</div>
              <div className="edu-program">{edu.program}</div>
              <div className="edu-date">{edu.date}</div>
              <div className="edu-courses">{edu.courses}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
