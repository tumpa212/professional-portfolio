
import "../App.css";

import { useState, useEffect } from "react";
import axios from "axios";

import {
  Menu, X, Moon, Sun, ArrowUpRight,
  Mail, Code2, Bot, Globe, Workflow,
  ExternalLink, Send
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

function App() {
  // Profile information
  const [profile, setProfile] = useState({
    name: "Sharmin Nahar Tumpa",
    title: "Full-Stack Developer | AI Automation Developer",
    tagline: "Building Smart Digital Solutions with AI.",
    about: "",
    email: "tumpa540264@gmail.com",
    phone: "",
    location: "Khulna, Bangladesh",
    github_url: "https://github.com/sillygirl212",
    profile_image: "/mypic.jpg",
  });

  // Skills from database
  const [skills, setSkills] = useState([]);

  // Projects from database
  const [portfolioProjects, setPortfolioProjects] = useState([]);

  // Education from database
  const [education, setEducation] = useState([]);

  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  // Load profile
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/profile")
      .then((response) => {
        if (response.data.data) {
          setProfile((previous) => ({
            ...previous,
            ...response.data.data,
          }));
        }
      })
      .catch((error) => {
        console.error("Profile loading failed:", error);
      });
  }, []);

  // Load skills
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/skills")
      .then((response) => {
        setSkills(response.data.data || []);
      })
      .catch((error) => {
        console.error("Skills loading failed:", error);
      });
  }, []);

  // Load projects from database
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/projects")
      .then((response) => {
        setPortfolioProjects(response.data.data || []);
      })
      .catch((error) => {
        console.error("Projects loading failed:", error);
      });
  }, []);

  // Load education from database
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/education")
      .then((response) => {
        setEducation(response.data.data || []);
      })
      .catch((error) => {
        console.error("Education loading failed:", error);
      });
  }, []);

  // Services
  const services = [
    {
      icon: <Globe />,
      title: "Full-Stack Development",
      description:
        "Modern, responsive and scalable web applications tailored to business needs."
    },
    {
      icon: <Bot />,
      title: "AI Integration",
      description:
        "Integrating intelligent AI capabilities into web applications and digital products."
    },
    {
      icon: <Workflow />,
      title: "AI Workflow Automation",
      description:
        "Automating repetitive tasks and business workflows with intelligent solutions."
    }
  ];

  return (
    <div className={dark ? "app dark" : "app"}>

      {/* Navbar */}
      <header className="navbar">
        <a href="#home" className="logo">T<span>.</span></a>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {[
            "Home",
            "About",
            "Services",
            "Skills",
            "Projects",
            "Education",
            "Contact"
          ].map(item => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="icon-btn"
            onClick={() => setDark(!dark)}
          >
            {dark ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <a href="#contact" className="nav-cta">
            Let's Talk <ArrowUpRight size={16} />
          </a>

          <button
            className="icon-btn mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>

        {/* Hero Section */}
        <section className="hero section" id="home">
          <div className="hero-content">

            <div className="availability">
              <span className="status-dot"></span>
              Available for projects & collaborations
            </div>

            <p className="eyebrow">
              HELLO, I'M {profile.name}
            </p>

            <h1>
              Building Smart Digital Solutions <span>with AI.</span>
            </h1>

            <h2>{profile.title}</h2>

            <p className="hero-description">
              {profile.tagline}
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-btn">
                Explore My Work <ArrowUpRight size={18} />
              </a>

              <a href="#contact" className="secondary-btn">
                Contact Me <Mail size={18} />
              </a>
            </div>

            <div className="social-links">
              <a
                href={profile.github_url}
                target="_blank"
                rel="noreferrer"
              >
                <FaGithub size={19} /> GitHub
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-orbit orbit-one"></div>
            <div className="visual-orbit orbit-two"></div>

            <div className="hero-photo">
              <img
                src={profile.profile_image || "/mypic.jpg"}
                alt={profile.name}
              />
            </div>

            <div className="floating-tag tag-one">
              <Bot size={17} /> AI Integration
            </div>

            <div className="floating-tag tag-two">
              <Code2 size={17} /> Full Stack
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="section about-section" id="about">
          <p className="eyebrow">A LITTLE ABOUT ME</p>

          <h2 className="section-title">
            Turning ideas into <span>digital solutions.</span>
          </h2>

          <p className="section-description">
            {profile.about}
          </p>

          <div className="about-stats">
            <div>
              <strong>03+</strong>
              <span>Featured Projects</span>
            </div>

            <div>
              <strong>AI</strong>
              <span>Integration & Automation</span>
            </div>

            <div>
              <strong>Web</strong>
              <span>Application Development</span>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="section" id="services">
          <p className="eyebrow">WHAT I CAN DO</p>

          <h2 className="section-title">
            My <span>Services.</span>
          </h2>

          <div className="services-grid">
            {services.map(service => (
              <article className="service-card" key={service.title}>
                <div className="service-icon">
                  {service.icon}
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <a href="#contact">
                  Discuss a project <ArrowUpRight size={16} />
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* Skills Section - Database Connected */}
        <section className="section skills-section" id="skills">
          <p className="eyebrow">MY TECHNOLOGY STACK</p>

          <h2 className="section-title">
            Tools & <span>Technologies.</span>
          </h2>

          <p className="section-description">
            Technologies I use to build applications and intelligent solutions.
          </p>

          <div className="skills-grid">
            {skills.map(skill => (
              <div className="skill-card" key={skill.id}>
                <Code2 size={18} />
                <span>{skill.name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section className="section projects-section" id="projects">
          <p className="eyebrow">SELECTED WORK</p>

          <h2 className="section-title">
            Featured <span>Projects.</span>
          </h2>

          <div className="projects-grid">
            {portfolioProjects.length > 0 ? (
              portfolioProjects.map((project, index) => (
                <article className="project-card" key={project.id}>
                  <div className="project-top">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <ArrowUpRight size={21} />
                  </div>

                  <p className="project-category">
                    {project.is_featured ? "Featured Project" : "Project"}
                  </p>

                  <h3>{project.title}</h3>

                  <p className="project-description">
                    {project.description || "Project details coming soon."}
                  </p>

                  <p className="project-stack">
                    {(project.technologies || []).join(" · ")}
                  </p>

                  {(project.live_url || project.github_url) && (
                    <a
                      href={project.live_url || project.github_url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View Project <ExternalLink size={16} />
                    </a>
                  )}
                </article>
              ))
            ) : (
              <p className="section-description">
                No published projects available yet.
              </p>
            )}
          </div>
        </section>

        {/* Education Section - Database Connected */}
        <section className="section education-section" id="education">

          <p className="eyebrow">
            MY ACADEMIC JOURNEY
          </p>

          <h2 className="section-title">
            Education & <span>Qualifications.</span>
          </h2>

          <div className="timeline">

            {education.length > 0 ? (

              education.map(item => (

                <div className="timeline-item" key={item.id}>

                  <span>
                    {item.start_year || ""}
                    {item.end_year ? ` - ${item.end_year}` : ""}
                  </span>

                  <h3>{item.degree}</h3>

                  <h4>{item.institution}</h4>

                  {item.department && (
                    <p>Department: {item.department}</p>
                  )}

                  {item.result && (
                    <p>Result: {item.result}</p>
                  )}

                  {item.description && (
                    <p>{item.description}</p>
                  )}

                </div>

              ))

            ) : (

              <p className="section-description">
                No education information available yet.
              </p>

            )}

          </div>

        </section>

        {/* Training Section */}
        <section className="section experience-section">
          <p className="eyebrow">LEARNING & DEVELOPMENT</p>

          <h2 className="section-title">
            Training & <span>Background.</span>
          </h2>

          <div className="timeline">
            <div className="timeline-item">
              <span>Industrial Training</span>

              <h3>Laravel Training Program</h3>

              <p>
                One-month industrial training program conducted by Appstick.
              </p>
            </div>

            <div className="timeline-item">
              <span>Project Experience</span>

              <h3>AI & Full-Stack Application Development</h3>

              <p>
                Hands-on development experience through TrustNet,
                Smart Quiz Generator and AI Pharmacy Management.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="section contact-section" id="contact">
          <p className="eyebrow">HAVE AN IDEA?</p>

          <h2 className="section-title">
            Let's build something <span>intelligent.</span>
          </h2>

          <p>
            Have a project or collaboration in mind? Let's connect.
          </p>

          <div className="contact-details">
            <p>
              <Mail size={18} /> {profile.email}
            </p>

            {profile.phone && (
              <p>Phone: {profile.phone}</p>
            )}

            {profile.location && (
              <p>Location: {profile.location}</p>
            )}
          </div>

          <a
            className="primary-btn"
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`}
            target="_blank"
            rel="noreferrer"
          >
            <Send size={18} /> Get In Touch
          </a>
        </section>

      </main>

      {/* Footer */}
      <footer className="footer">
        <a href="#home" className="logo">
          T<span>.</span>
        </a>

        <p>
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>

        <a
          href={profile.github_url}
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub size={20} />
        </a>
      </footer>

    </div>
  );
}

export default App;
