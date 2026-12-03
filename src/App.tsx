
import "./App.css";


const skills = {
  Languages: ["Java", "SQL", "JavaScript", "TypeScript"],
  Backend: [
    "Spring Boot", "Spring MVC", "Spring Security", "REST APIs",
    "Microservices", "JWT", "OAuth",
  ],
  "Messaging & Caching": ["Apache Kafka", "Redis"],
  Database: ["MySQL"],
  Frontend: ["React.js", "Angular", "HTML", "CSS", "JSP"],
  "Cloud & DevOps": ["AWS EC2", "Docker", "CI/CD", "Git", "GitHub", "Bitbucket"],
  "Observability": ["OpenTelemetry", "Grafana", "Loki", "Tempo", "Zipkin"],
  "Testing & Quality": ["JUnit", "Mockito", "SonarQube"],
  "Fundamentals": ["OOP", "Data Structures & Algorithms", "System Design"]
};

const experience = [
  {
    role: "Software Engineer",
    company: "Cryptotech Laboratories Pvt. Ltd.",
    period: "February 2025 – March 2026",
    points: [
      "Designed, developed and maintained RESTful APIs using Java and Spring Boot for microservices-based enterprise applications.",
      "Reduced API response time by 20–30% through MySQL query optimization, backend bottleneck fixes and data-processing improvements.",
      "Implemented distributed tracing with OpenTelemetry and monitoring with Grafana and Loki.",
      "Secured services using Spring Security, JWT authentication and role-based access control.",
      "Integrated React features with backend REST APIs in collaboration with frontend developers.",
      "Wrote unit tests using JUnit and Mockito and monitored code quality with SonarQube.",
    ],
  },
  {
    role: "Software Developer",
    company: "SLV Technologies Pvt. Ltd.",
    period: "June 2023 – February 2025",
    points: [
      "Developed and enhanced Java application modules for feature delivery and maintenance releases.",
      "Investigated and resolved application defects and production issues.",
      "Performed testing and debugging to validate application behaviour and reduce recurring issues.",
      "Maintained, refactored and optimized existing code.",
      "Collaborated with cross-functional teams on application enhancements and deployment support.",
    ],
  },
];

const projects = [
  {
    number: "01",
    name: "Sign Matrix",
    subtitle: "Digital Signature Certificate Management System",
    description:
      "Backend services for certificate lifecycle operations, including certificate issuance, tracking and reporting.",
    contributions: [
      "Developed backend services using Java and Spring Boot.",
      "Designed REST APIs for certificate operations.",
      "Optimized database queries and backend logic.",
      "Integrated OpenTelemetry distributed tracing.",
    ],
    stack: ["Java", "Spring Boot", "MySQL", "REST APIs", "OpenTelemetry"],
  },
  {
    number: "02",
    name: "StaffSync360",
    subtitle: "Staff Management & Workforce Coordination",
    description:
      "A staff management platform with secure backend services and role-based access control.",
    contributions: [
      "Built backend services and REST APIs.",
      "Implemented role-based access control using Spring Security.",
      "Optimized database interactions.",
      "Wrote tests with JUnit and Mockito and used SonarQube.",
    ],
    stack: ["Java", "Spring Boot", "Spring Security", "MySQL", "JUnit", "Mockito"],
  },
  {
    number: "03",
    name: "VidhyaTM",
    subtitle: "School Management & Student Lifecycle Platform",
    description:
      "A school management application supporting student registration and student data management.",
    contributions: [
      "Developed student registration and student management modules.",
      "Improved backend APIs and database queries.",
      "Integrated backend APIs with JSP-based frontend pages.",
      "Improved data handling and application responsiveness.",
    ],
    stack: ["Java", "Spring MVC", "MySQL", "JSP"],
  },
];

function App() {
  return (
    <div className="site-shell">
      <header className="navbar">
        <a className="brand" href="#home">
          PV<span>.</span>
        </a>

        <nav className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
        </nav>

        <a className="nav-contact" href="#contact">
          Let's Connect <span>↗</span>
        </a>
      </header>

      <main>
        <section className="hero section-container" id="home">
          <div className="hero-copy">
            <div className="availability">
              <span className="status-dot" />
              AVAILABLE FOR IMMEDIATE JOINING
            </div>

            <p className="eyebrow">HELLO, I'M</p>

            <h1>
              Pentala
              <br />
              <span>Venkatesh.</span>
            </h1>

            <h2 className="hero-role">
              Java Backend Developer
              <span> · </span>
              Full Stack Engineer
            </h2>

            <p className="hero-description">
              I build scalable backend applications, REST APIs and
              microservices using Java and Spring Boot. I also work
              with React and Angular to deliver end-to-end web solutions.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="button button-primary">
                Explore Projects <span>↗</span>
              </a>
              <a href="#contact" className="button button-outline">
                Contact Me
              </a>
              <a
                href="/resume.pdf"
                download="Pentala_Venkatesh_Resume.pdf"
                className="button button-outline"
              >
                ↓ Download Resume
              </a>
            </div>

            <div className="hero-socials">
              <a
                href="https://github.com/vp-dev-java"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>
              <a
                href="https://www.linkedin.com/in/pentala-venkatesh-164221242"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow" />
            <div className="profile-card">
              <div className="profile-card-top">
                <span>DEVELOPER PROFILE</span>
                <span className="live-indicator">● AVAILABLE</span>
              </div>

              <div className="avatar-mark">
                <img src="/profile.jpeg" alt="Pentala Venkatesh" />
              </div>

              <h3>Pentala Venkatesh</h3>
              <p>Java Backend Developer</p>

              <div className="profile-divider" />

              <div className="profile-stat">
                <span>Experience</span>
                <strong>3 Years</strong>
              </div>
              <div className="profile-stat">
                <span>Core Stack</span>
                <strong>Java · Spring Boot</strong>
              </div>
              <div className="profile-stat">
                <span>Location</span>
                <strong>Bengaluru, India</strong>
              </div>

              <div className="profile-code">
                <span>public class</span> Developer {"{"}
                <br />
                &nbsp; buildScalableSolutions();
                <br />
                {"}"}
              </div>
            </div>
          </div>
        </section>

        <section className="metrics section-container">
          <div>
            <strong>3</strong>
            <span>Years of Experience</span>
          </div>
          <div>
            <strong>20–30%</strong>
            <span>API Response-Time Reduction</span>
          </div>
          <div>
            <strong>3</strong>
            <span>Featured Projects</span>
          </div>
          <div>
            <strong>Java</strong>
            <span>Primary Technology</span>
          </div>
        </section>

        <section className="content-section section-container" id="about">
          <div className="section-heading">
            <p className="eyebrow">01 / ABOUT ME</p>
            <h2>Engineering reliable software.</h2>
          </div>

          <div className="about-content">
            <p>
              I'm a Java Backend Developer with around 3 years of
              professional experience designing, developing and
              supporting production Spring Boot applications.
            </p>
            <p>
              My strengths include REST API development, microservices
              architecture, MySQL query optimization, application
              security and production debugging. I have also worked
              closely with frontend teams using React and Angular.
            </p>
            <p>
              I enjoy improving application performance, building
              maintainable services and solving real-world engineering
              problems.
            </p>
          </div>
        </section>

        <section className="content-section section-container" id="skills">
          <div className="section-heading">
            <p className="eyebrow">02 / TECHNOLOGIES</p>
            <h2>My technical toolkit.</h2>
            <p className="section-intro">
              Technologies and tools I've worked with across development,
              testing, deployment and monitoring.
            </p>
          </div>

          <div className="skills-grid">
            {Object.entries(skills).map(([category, items]) => (
              <div className="skill-card" key={category}>
                <h3>{category}</h3>
                <div className="skill-tags">
                  {items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          className="content-section section-container"
          id="experience"
        >
          <div className="section-heading">
            <p className="eyebrow">03 / CAREER JOURNEY</p>
            <h2>Professional experience.</h2>
          </div>

          <div className="timeline">
            {experience.map((job) => (
              <article className="timeline-item" key={job.company}>
                <div className="timeline-marker" />
                <div className="experience-card">
                  <p className="experience-period">{job.period}</p>
                  <h3>{job.role}</h3>
                  <h4>{job.company}</h4>
                  <ul>
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section section-container" id="projects">
          <div className="section-heading">
            <p className="eyebrow">04 / SELECTED WORK</p>
            <h2>Projects I've contributed to.</h2>
            <p className="section-intro">
              A selection of software projects from my professional experience.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.name}>
                <div className="project-topline">
                  <span className="project-number">{project.number}</span>
                  <span className="project-symbol">{"</>"}</span>
                </div>

                <h3>{project.name}</h3>
                <h4>{project.subtitle}</h4>
                <p className="project-description">{project.description}</p>

                <ul>
                  {project.contributions.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <div className="project-stack">
                  {project.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          className="content-section section-container"
          id="education"
        >
          <div className="section-heading">
            <p className="eyebrow">05 / EDUCATION</p>
            <h2>Academic background.</h2>
          </div>

          <div className="education-card">
            <div>
              <p className="experience-period">2019 – 2023</p>
              <h3>Bachelor of Technology</h3>
              <h4>Electronics and Communication Engineering</h4>
              <p>Sidhartha Institute of Science and Technology</p>
              <p>Puttur, Andhra Pradesh</p>
            </div>
            <div className="cgpa">
              <strong>8.12</strong>
              <span>CGPA</span>
            </div>
          </div>

          <div className="certification-card">
            <div>
              <p className="eyebrow">CERTIFICATION</p>
              <h3>Java Full Stack Development</h3>
              <p>QSpiders · 2023</p>
            </div>
            <div>
              <p className="eyebrow">LANGUAGES</p>
              <h3>English · Telugu · Kannada</h3>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-container">
            <p className="eyebrow">06 / GET IN TOUCH</p>
            <h2>Let's build something meaningful.</h2>
            <p>
              I'm open to Java Backend Developer and Java Full Stack
              opportunities. Feel free to reach out.
            </p>

            <div className="contact-actions">
              <a
                className="button button-primary"
                href="mailto:venkateshpentala19@gmail.com"
              >
                Email Me ↗
              </a>
              <a
                className="button button-outline"
                href="https://www.linkedin.com/in/pentala-venkatesh-164221242"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
              <a
                className="button button-outline"
                href="https://github.com/vp-dev-java"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>
            </div>

            <a className="phone-link" href="tel:+916305598105">
              +91 63055 98105
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#home">PV<span>.</span></a>
        <p>Designed and built by Pentala Venkatesh.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
