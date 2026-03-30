import './App.css'

const profile = {
  name: 'Syed Ali Safi',
  title: 'Software Engineer',
  education: 'LUMS',
  masters: 'Western University',
  experience: 'Intern at Soop.io (1 year)',
  freelance: 'Freelancing',
  lumsLogo:
    'https://upload.wikimedia.org/wikipedia/en/thumb/3/38/Lahore_University_of_Management_Sciences_Logo.svg/250px-Lahore_University_of_Management_Sciences_Logo.svg.png',
  westernLogo: 'https://www.uwo.ca/img/homepage/2017/ttl-westernlogo.svg',
}

const skills = [
  { name: 'C++', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg' },
  { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
  { name: 'HTML', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
  { name: 'CSS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
  { name: 'JavaScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
  { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
  { name: 'React Native', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
  { name: 'Swift', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/swift/swift-original.svg' },
  { name: 'MySQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' },
  { name: 'MongoDB', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' },
]

const projects = [
  {
    name: 'Vibecheck',
    url: 'https://vibecheck.house',
    summary: 'AI powered platform for reviewing houses before renting.',
    tech: [
      { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
      { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg' },
      { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
      { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
    ],
  },
  {
    name: 'Soop.io',
    url: 'https://soop.io',
    summary: 'Ed tech startup website.',
    tech: [
      { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' },
      { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg' },
      { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
      { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
    ],
  },
  {
    name: 'TaxWise',
    url: 'https://taxwise.infinityfreeapp.com/',
    summary: 'Tax portfolio for a tax filing business.',
    tech: [
      { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/wordpress/wordpress-original.svg' },
    ],
  },
  {
    name: 'RoshanGhar',
    url: 'https://roshanghar.infinityfreeapp.com',
    summary: 'Portfolio for an electrical company.',
    tech: [
      { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/wordpress/wordpress-original.svg' },
    ],
  },
  {
    name: 'Parchay (React Native App)',
    url: 'https://play.google.com/store/apps/details?id=com.parchay.parchay.parchay',
    summary: 'React Native app for Soop, lets students solve tests and earn money.',
    tech: [
      { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
      { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' },
      { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg' },
      { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
    ],
  },
]

function projectPreview(url) {
  return `https://v1.screenshot.11ty.dev/${encodeURIComponent(url)}/opengraph/`
}

function App() {
  return (
    <div className="page-shell">
      <header className="hero">
        <div className="hero-grid-overlay" aria-hidden="true" />
        <div className="hero-content">
          <div>
            <p className="kicker">Portfolio</p>
            <h1>{profile.name}</h1>
            <p className="headline">{profile.title}</p>
            <p className="intro">
              I design and build modern digital products with a strong focus on user experience, clean engineering,
              and elegant execution.
            </p>

            <div className="highlights">
              <span>{profile.experience}</span>
              <span>{profile.freelance}</span>
            </div>
          </div>

          <div className="edu-badges">
            <div className="western-badge lums-badge">
              <img src={profile.lumsLogo} alt="LUMS logo" loading="lazy" />
              <p>{profile.education}</p>
            </div>

            <div className="western-badge">
              <img src={profile.westernLogo} alt="Western University logo" loading="lazy" />
              <p>{profile.masters}</p>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="section-title-wrap">
          <p className="section-kicker">Technical Stack</p>
          <h2>Skills & Technologies</h2>
        </section>

        <section className="skills-grid" aria-label="Technical skills">
          {skills.map((skill) => (
            <div className="skill-card" key={skill.name}>
              <img src={skill.logo} alt={`${skill.name} logo`} loading="lazy" />
              <p>{skill.name}</p>
            </div>
          ))}
        </section>

        <section className="section-title-wrap" style={{ marginTop: '2.5rem' }}>
          <p className="section-kicker">Featured Work</p>
          <h2>Projects & Live Previews</h2>
        </section>

        <section className="projects-grid" aria-label="Project showcase">
          {projects.map((project) => (
            <article className="project-card" key={project.url}>
              <a href={project.url} target="_blank" rel="noreferrer" className="preview-wrap" aria-label={`Open ${project.name}`}>
                <img src={projectPreview(project.url)} alt={`${project.name} website preview`} loading="lazy" />
              </a>

              <div className="project-content">
                <h3>{project.name}</h3>
                <p>{project.summary}</p>
                {project.tech && (
                  <div className="project-tech">
                    {project.tech.map((t, idx) => (
                      <img key={idx} src={t.logo} alt="tech logo" loading="lazy" />
                    ))}
                  </div>
                )}
                <a href={project.url} target="_blank" rel="noreferrer" className="project-link">
                  Visit
                </a>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  )
}

export default App
