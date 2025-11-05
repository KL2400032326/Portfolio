import './App.css'
import ElectionDashboard from './components/ElectionDashboard'
import profilePhoto from './components/profile.png'

function App() {
  return (
    <div className="portfolio-root">
      <header className="hero">
        <div className="profile-section">
          <img src={profilePhoto} alt="Profile" className="profile-photo" />
          <h1>Sangavar Ganaraj Patil</h1>
          <p className="job-title">Data Engineer</p>
          <p className="address">Basar, Nirmal, Telangana</p>
          <p className="subtitle">Education • Skills • Projects • Certifications</p>
        </div>
      </header>

      <main className="content">
        <section className="card skills">
          <h2>Skills</h2>
          <div className="skills-grid">
            <span className="skill-tag">Python</span>
            <span className="skill-tag">C</span>
            <span className="skill-tag">Java</span>
            <span className="skill-tag">DBMS</span>
            <span className="skill-tag">DSA</span>
            <span className="skill-tag">OS</span>
            <span className="skill-tag">Full Stack</span>
          </div>
        </section>

        <section className="card certifications">
          <h2>Global Certifications</h2>
          <ul>
            <li>GitHub Copilot</li>
            <li>MongoDB</li>
            <li>Red Hat</li>
          </ul>
        </section>

        <section className="card hobbies">
          <h2>Hobbies</h2>
          <ul>
            <li>Playing Mobile Games</li>
            <li>Reading Tech Blogs</li>
            <li>Photography</li>
          </ul>
        </section>

        <section className="card education">
          <h2>Education</h2>
          <ul>
            <li>
              <strong>Sri Nagabhushana Vidyalam</strong>
              <span className="muted"> — Class: (School)</span>
              <div className="cgpa">CGPA: 9.7</div>
            </li>
            <li>
              <strong>NSR IMPULSE</strong>
              <span className="muted"> — Intermediate</span>
              <div className="cgpa">CGPA: 9.7</div>
            </li>
            <li>
              <strong>KLU (B.Tech)</strong>
              <span className="muted"> — Bachelor of Technology</span>
              <div className="cgpa">CGPA: 9.5</div>
            </li>
          </ul>
        </section>

        <section className="card projects">
          <h2>Projects</h2>
          <p className="muted">Election Monitoring System — live demo (simulated)</p>
          <ElectionDashboard />
        </section>
      </main>

      <footer className="footer">
        <p>Made with ♥ — edit <code>src/App.jsx</code> to customize this portfolio.</p>
      </footer>
    </div>
  )
}

export default App
