import './About.css'

export default function About() {
  return (
    <div className="about-page">
      <div className="about-page__hero">
        <div className="container">
          <h1 className="display-font about-title">
            Built for<br />
            <span style={{ color: 'var(--fuel)' }}>Riders</span>
          </h1>
          <p className="about-subtitle">
            BikeFind is a showroom directory and bike search tool designed
            to make finding your next motorcycle simple, fast, and honest.
          </p>
        </div>
      </div>

      <div className="container about-body">
        <div className="about-cards">
          <div className="about-card">
            <div className="about-card__icon">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="14" cy="10" r="5"/>
                <path d="M4 24c0-5.5 4.5-10 10-10s10 4.5 10 10"/>
              </svg>
            </div>
            <h3 className="about-card__title display-font">Rider First</h3>
            <p className="about-card__desc">
              Every feature is built for the person buying the bike,
              not the showroom selling it. No promoted listings. No ads.
            </p>
          </div>

          <div className="about-card">
            <div className="about-card__icon">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M14 2l3.5 7.5L26 10.8l-6 5.8 1.4 8.2L14 20.5 6.6 24.8l1.4-8.2-6-5.8 8.5-1.3z"/>
              </svg>
            </div>
            <h3 className="about-card__title display-font">Verified Data</h3>
            <p className="about-card__desc">
              All bikes and showroom listings are added manually by verified operators
              and kept up to date in real time.
            </p>
          </div>

          <div className="about-card">
            <div className="about-card__icon">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="3" y="6" width="22" height="16" rx="3"/>
                <path d="M9 6V4M19 6V4"/>
                <path d="M3 12h22"/>
              </svg>
            </div>
            <h3 className="about-card__title display-font">Always Free</h3>
            <p className="about-card__desc">
              Searching for your bike will always be free. No account required,
              no hidden upsells.
            </p>
          </div>
        </div>

        {/* Stack info */}
        <div className="about-stack">
          <h2 className="display-font about-stack__title">Built With</h2>
          <div className="about-stack__grid">
            {[
              { name: 'React', role: 'Frontend UI', color: '#61dafb' },
              { name: 'Vite', role: 'Build tool', color: '#646cff' },
              { name: 'Node.js', role: 'Runtime', color: '#68a063' },
              { name: 'Express', role: 'API server', color: '#888' },
              { name: 'MongoDB', role: 'Database', color: '#47a248' },
              { name: 'Mongoose', role: 'ODM', color: '#880000' },
            ].map(tech => (
              <div className="stack-chip" key={tech.name} style={{ '--chip-color': tech.color }}>
                <span className="stack-chip__dot" />
                <div>
                  <div className="stack-chip__name">{tech.name}</div>
                  <div className="stack-chip__role">{tech.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}