// App.js
import React, { useState } from 'react';
import './App.css';

const App = () => {
  const [activeSection, setActiveSection] = useState('home');

  const sections = {
    home: <Home setActiveSection={setActiveSection} />,
    skills: <Skills />,
    experience: <Experience />,
    projects: <Projects />,
    education: <Education />,
    contact: <Contact />
  };

  return (
    <div className="App">
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
      <main>
        {sections[activeSection]}
      </main>
    </div>
  );
};

// Technical Navigation
const Navigation = ({ activeSection, setActiveSection }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'home()' },
    { id: 'skills', label: 'skills()' },
    { id: 'experience', label: 'experience()' },
    { id: 'projects', label: 'projects()' },
    { id: 'education', label: 'education()' },
    { id: 'contact', label: 'contact()' }
  ];

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo" onClick={() => setActiveSection('home')}>
          <span className="code-bracket">&lt;/&gt;</span>
          <span className="logo-text">Rishika_Akunuru</span>
        </div>
        
        <div className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}>
          {navItems.map(item => (
            <button
              key={item.id}
              className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => {
                setActiveSection(item.id);
                setIsMobileMenuOpen(false);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div 
          className="hamburger"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
};

// Technical Home
const Home = ({ setActiveSection }) => {
  return (
    <section className="hero">
      <div className="terminal-window">
        <div className="terminal-header">
          <div className="terminal-buttons">
            <span className="close"></span>
            <span className="minimize"></span>
            <span className="maximize"></span>
          </div>
          <div className="terminal-title">rishika@portfolio:~</div>
        </div>
        <div className="terminal-content">
          <div className="code-line">
            <span className="prompt">$</span>
            <span className="command">whoami</span>
          </div>
          <div className="code-output">Rishika Akunuru</div>
          
          <div className="code-line">
            <span className="prompt">$</span>
            <span className="command">cat title.txt</span>
          </div>
          <div className="code-output">Full Stack Developer</div>
          
          <div className="code-line">
            <span className="prompt">$</span>
            <span className="command">ls skills/</span>
          </div>
          <div className="code-output">Java • React • Node.js • AWS • PostgreSQL</div>
          
          <div className="code-line">
            <span className="prompt">$</span>
            <span className="command">
              <button onClick={() => setActiveSection('projects')}>view_projects()</button>
            </span>
          </div>
          
          <div className="code-line">
            <span className="prompt">$</span>
            <span className="command">
              <button onClick={() => setActiveSection('contact')}>contact_me()</button>
            </span>
          </div>
          
          <div className="cursor">_</div>
        </div>
      </div>
    </section>
  );
};

// Technical Skills
// Technical Skills - Alternative Clean Version
const Skills = () => {
  const skills = {
    "Languages": ["Java", "JavaScript", "Python", "C++", "PHP", "SQL"],
    "Frameworks": ["React", "Node.js", "Express.js", "JSP", "Servlets"],
    "Databases": ["PostgreSQL", "MySQL", "Neon", "Redis"],
    "Cloud & DevOps": ["AWS", "Docker", "Vercel", "Git", "CI/CD"],
    "Security": ["JWT", "bcrypt", "AES Encryption", "Hashing"]
  };

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <span className="line-number">01</span>
          <h2 className="section-title">Skills & Technologies</h2>
        </div>
        <div className="skills-grid">
          {Object.entries(skills).map(([category, items], index) => (
            <div key={category} className="skill-category">
              <h3 className="category-title">
                {category}
              </h3>
              <div className="skill-items">
                {items.map((skill, idx) => (
                  <span key={idx} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
// Technical Experience
const Experience = () => {
  const experiences = [
    {
      title: "Full Stack Intern",
      company: "Mundoprints",
      period: "Jan 2025 - Jul 2025",
      location: "Boston, MA",
      tech: ["Node.js|", "Microservices|", "REST APIs|", "Redis caching|", "Data pipelines|", "Docker|", "CI/CD|", "Real-time pricing|", "Backend optimization"],
      achievements: ["Built backend services for a Price Optimization Engine analyzing product, sales, and inventory data.",
        "Developed microservices and REST APIs for real-time pricing updates.",
        "Implemented Redis caching to reduce latency and improve performance.",
        "Created data pipelines integrating product catalogs, sales events, and inventory changes.",
      "Managed Docker containers and supported CI/CD workflows for seamless deployments."]
    },
    {
      title: "Research Assistant", 
      company: "WPI",
      period: "Mar 2024 - Dec 2024",
      location: "Worcester, MA",
      tech: ["Data Analysis|", "Research"],
      achievements: ["Researched incarceration trends and provided data-driven insights.",
        "Assisted 10+ PhD students in project design and execution.",
        "Managed lab communications via social media, newsletters, and website.",
      "Conducted quantitative and qualitative analysis for evidence-based recommendations."]
    },
    {
      title: "Teaching Assistant",
      company: "JNTU Hyderabad",
      period: "Dec 2022 - Jul 2023", 
      location: "Hyderabad, India",
      tech: ["Java|", "Data Structures|", "Curriculum Design"],
      achievements: ["Guided students in Java and Data Structures.", "Developed curriculum materials and instructional strategies.", "Provided personalized mentoring for academic and professional growth."]
    }
  ];

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <span className="line-number">02</span>
          <h2 className="section-title">Work Experience</h2>
        </div>
        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="experience-item">
              <div className="exp-header">
                <h3>{exp.title}</h3>
                <span className="period">{exp.period}</span>
              </div>
              <div className="company">{exp.company} • {exp.location}</div>
              <div className="tech-stack">
                {exp.tech.map((tech, idx) => (
                  <span key={idx} className="tech-tag">{tech}</span>
                ))}
              </div>
              <ul className="achievements">
                {exp.achievements.map((achievement, idx) => (
                  <li key={idx}>→ {achievement}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Technical Projects
const Projects = () => {
  const projects = [
    {
      title: "Citizen Connect",
      description: "Secure municipal service platform with JWT authentication and real-time tracking for citizens and admin",
      tech: ["React|", "Node.js|", "PostgreSQL|", "JWT|", "Vercel"],
      status: "🚀 Production",
      links: {
        website: "https://citizen-connect-ghjt.vercel.app/login",
        github: "https://github.com/rishikaYu/CitizenConnect/tree/main"
      }
    },
    {
      title: "PPCSA System", 
      description: "Privacy-preserving cloud storage with AES encryption and audit mechanisms for health care systems",
      tech: ["Java|", "JSP|", "AWS|", "AES"],
      status: "📄 Published",
      links: {
        demo: "https://drive.google.com/file/d/1OdD0jPULj9Wr94rfeN3RD1WRV0dun1iU/view"
      }
    },
    {
      title: "Student Performance System",
      description: "Automated grade calculation with attendance tracking and analytics", 
      tech: ["PHP|", "MySQL|","Xampp|", "HTML|", "CSS|"],
      status: "✅ Completed"
    }
  ];

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <span className="line-number">03</span>
          <h2 className="section-title">Projects</h2>
        </div>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-header">
                <h3>{project.title}</h3>
                <span className="project-status">{project.status}</span>
              </div>
              <p>{project.description}</p>
              <div className="project-tech">
                {project.tech.map((tech, idx) => (
                  <span key={idx} className="tech-tag">{tech}</span>
                ))}
              </div>
              {project.links && (
                <div className="project-links">
                  {Object.entries(project.links).map(([type, url]) => (
                    <a key={type} href={url} target="_blank" rel="noopener noreferrer" className="code-link">
                      {type === 'website' ? '🌐 Live Demo' : 
                       type === 'github' ? '📂 Source Code' : '🎬 View Demo'}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Technical Education
const Education = () => {
  const education = [
    {
      degree: "Master of Science in Information Technology",
      school: "Worcester Polytechnic Institute",
      period: "Jan 2024 - Dec 2025",
      gpa: "3.8/4.0",
      focus: []
    },
    {
      degree: "Bachelor of Technology in Computer Science", 
      school: "JNTU Hyderabad",
      period: "Aug 2019 - Jun 2023",
      gpa: "3.6/4.0",
      focus: []
    }
  ];

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <span className="line-number">04</span>
          <h2 className="section-title">Education</h2>
        </div>
        <div className="education-list">
          {education.map((edu, index) => (
            <div key={index} className="education-item">
              <h3>{edu.degree}</h3>
              <div className="school">{edu.school}</div>
              <div className="edu-details">
                <span className="period">{edu.period}</span>
                <span className="gpa">GPA: {edu.gpa}</span>
              </div>
              <div className="focus-area">
                {edu.focus.map((course, idx) => (
                  <span key={idx} className="course-tag">{course}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Technical Contact
// Simple Contact - No admin panel visible to visitors
const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Store submission
    const submission = {
      id: Date.now(),
      timestamp: new Date().toLocaleString(),
      ...formData
    };

    const existing = JSON.parse(localStorage.getItem('portfolioSubmissions') || '[]');
    const updated = [submission, ...existing];
    localStorage.setItem('portfolioSubmissions', JSON.stringify(updated));
    
    console.log('Form submitted:', submission);
    
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 3000);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <span className="line-number">05</span>
          <h2 className="section-title">Contact</h2>
        </div>

        {/* Hidden admin access - Only you know about this */}
        <div style={{ display: 'none' }}>
          <button 
            onClick={() => {
              localStorage.setItem('adminMode', 'true');
              window.location.reload();
            }}
          >
            Admin
          </button>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-item">
              <span className="label">Email:</span>
              <span className="value">rakunuru@wpi.edu</span>
            </div>
            <div className="contact-item">
              <span className="label">Location:</span>
              <span className="value">Worcester, MA</span>
            </div>
            <div className="contact-item">
              <span className="label">Status:</span>
              <span className="value available">🟢 Open to opportunities</span>
            </div>
            <div className="social-links">
              <a href="https://github.com/rishika-25" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href="https://linkedin.com/in/rishika-akunuru" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://leetcode.com/u/rishika_25/" target="_blank" rel="noopener noreferrer">LeetCode</a>
            </div>
          </div>
          
          <form className="contact-form" onSubmit={handleSubmit}>
            {submitted && (
              <div className="success-message">
                ✅ Thank you! Your message has been sent.
              </div>
            )}
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter your name"
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Enter your email"
              />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea
                name="message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Enter your message"
              ></textarea>
            </div>
            <button type="submit" className="submit-btn">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
export default App;