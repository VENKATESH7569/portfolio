import React, { useState, useEffect, useRef } from 'react';
import emailjs from '@emailjs/browser';

// ─── Animated background particles ───────────────────────────────────────────
function Particles() {
  return (
    <div className="particles-bg" aria-hidden="true">
      {Array.from({ length: 18 }).map((_, i) => (
        <span key={i} className={`particle particle-${i + 1}`} />
      ))}
    </div>
  );
}

// ─── Nav ──────────────────────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('scroll', onScroll);
    window.addEventListener('resize', onResize);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onResize); };
  }, []);

  const links = ['About', 'Projects', 'Skills', 'Experience', 'Education', 'Certificates', 'Contact'];
  return (
    <nav className={scrolled ? 'nav nav-scrolled' : 'nav nav-top'}>
      <div className="nav-inner">
        <a href="#" className="logo-text">GV<span className="logo-dot">.</span></a>
        {!isMobile && (
          <ul className="nav-links">
            {links.map(l => (
              <li key={l}>
                <a href={`#${l.toLowerCase()}`} className="nav-link">{l}</a>
              </li>
            ))}
          </ul>
        )}
        {isMobile && (
          <button className="hamburger-btn" onClick={() => setOpen(o => !o)} aria-label="menu">
            <span className="hamburger-icon">{open ? '✕' : '☰'}</span>
          </button>
        )}
      </div>
      {open && isMobile && (
        <div className="mobile-menu">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} className="mobile-link" onClick={() => setOpen(false)}>{l}</a>
          ))}
        </div>
      )}
    </nav>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  const roles = ['Data Analyst', 'Power BI Expert', 'SQL Engineer'];
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);
  useEffect(() => {
    const role = roles[roleIdx];
    let timeout;
    if (typing) {
      if (displayed.length < role.length) {
        timeout = setTimeout(() => setDisplayed(role.slice(0, displayed.length + 1)), 75);
      } else {
        timeout = setTimeout(() => setTyping(false), 1800);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
      } else {
        setRoleIdx((roleIdx + 1) % roles.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, typing, roleIdx]);

  return (
    <section id="about" className="hero-section">
      <Particles />
      <div className="hero-content">
        <div className="hero-badge">👋 Welcome to my portfolio</div>
        <h1 className="hero-name">Gadige<br /><span className="name-accent">Venkatesh</span></h1>
        <div className="hero-role">
          <span className="role-label">I am a </span>
          <span className="role-typed">{displayed}<span className="cursor">|</span></span>
        </div>
        <p className="hero-bio">
          Data Analyst with expertise in SQL, Power BI, Excel, and Python.
          I transform raw data into actionable intelligence and solve real-world business problems
          through advanced analytics and business intelligence solutions.
        </p>
        <div className="hero-stats">
          {[['10+', 'Projects Built'],['90%+', 'Model Accuracy'],['2+', 'Years Experience'],['5', 'Certifications']].map(([n, l]) => (
            <div key={l} className="stat-pill">
              <span className="stat-num">{n}</span>
              <span className="stat-lbl">{l}</span>
            </div>
          ))}
        </div>
        <div className="hero-actions">
          <a href="#projects" className="btn-primary">View Projects</a>
          <a href="#contact" className="btn-outline">Hire Me</a>
          <div className="social-row">
            <a href="https://github.com/VENKATESH7569" target="_blank" rel="noreferrer" className="social-btn" aria-label="GitHub">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12"/></svg>
            </a>
            <a href="https://www.linkedin.com/in/venkatesh-g-92293b292/" target="_blank" rel="noreferrer" className="social-btn" aria-label="LinkedIn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
            <a href="https://drive.google.com/file/d/1dBFEBh3ZZU9aI9QduJIwKfYCdf22JXRL/view?usp=sharing" target="_blank" rel="noreferrer" className="social-btn" aria-label="Resume">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm-1 1.5L18.5 9H13V3.5zM6 20V4h5v7h7v9H6z"/></svg>
            </a>
          </div>
        </div>
      </div>
      <div className="hero-visual">
        <div className="avatar-ring">
          <div className="avatar-inner">
            <img src="./images/passport.jpeg" alt="Gadige Venkatesh" className="avatar-img" />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Projects ─────────────────────────────────────────────────────────────────
const projects = [
  {
    id: 1,
    category: 'SQL',
    badge: '🗄️ SQL',
    badgeColor: 'badge-sql',
    title: 'Real-Time Full SQL Analytics Project',
    subtitle: 'End-to-End Database Engineering',
    description: 'A comprehensive SQL project covering database design, complex queries, stored procedures, triggers, and real-time analytics. Built a complete relational schema for a retail business with 50+ tables, optimized queries with indexing strategies, and created executive-level reports using advanced SQL window functions, CTEs, and recursive queries.',
    tech: ['MySQL', 'PostgreSQL', 'Stored Procedures', 'CTEs', 'Window Functions', 'Indexing', 'Triggers', 'Views'],
    highlights: ['50+ normalized tables', 'Real-time dashboards via SQL views', 'Query optimization 10x faster', 'Full CRUD with stored procedures'],
    icon: '🗄️',
    accent: '#00d4ff',
  },
  {
    id: 2,
    category: 'Power BI',
    badge: '📊 Power BI',
    badgeColor: 'badge-powerbi',
    title: 'Enterprise Sales Intelligence Dashboard',
    subtitle: 'Best Power BI Project',
    description: 'Built an executive-level Power BI dashboard for a multi-regional retail chain analyzing $50M+ in annual sales. Features dynamic KPIs, drill-through pages, custom DAX measures, time intelligence, and predictive trend lines. Transformed complex data across 10+ sources into a single pane of glass for C-suite decision-making.',
    tech: ['Power BI', 'DAX', 'Power Query', 'M Language', 'SQL Server', 'Excel', 'Star Schema'],
    highlights: ['10+ data source integration', 'Custom DAX time intelligence', 'Drill-through & bookmarks', 'Mobile-responsive layout'],
    icon: '📊',
    accent: '#f59e0b',
  },
  {
    id: 3,
    category: 'Excel',
    badge: '📗 Excel',
    badgeColor: 'badge-excel',
    title: 'Financial Performance Tracker & Forecasting Model',
    subtitle: 'Advanced Excel Analytics',
    description: 'Developed a fully automated Excel workbook for financial performance tracking with dynamic dashboards, pivot table analytics, VBA macros for automation, and a Monte Carlo simulation-based forecasting model. Includes scenario analysis, variance reporting, and auto-populated monthly summaries from raw transaction data.',
    tech: ['Advanced Excel', 'VBA Macros', 'Pivot Tables', 'Power Query', 'XLOOKUP', 'Conditional Formatting', 'Charts'],
    highlights: ['VBA automation saves 5hrs/week', 'Monte Carlo forecasting', 'Dynamic pivot dashboards', 'Scenario & variance analysis'],
    icon: '📗',
    accent: '#22c55e',
  },

  {
    id: 5,
    category: 'Analytics',
    badge: '🚨 Anomaly Detection',
    badgeColor: 'badge-analytics',
    title: 'Revenue Leakage Detection System',
    subtitle: 'Intelligent Business Analytics',
    description: 'An intelligent business analytics system that identifies and quantifies revenue leakage across sales, billing, and operational pipelines. Uses Python ML models to flag anomalous transactions, SQL for root-cause analysis, and a Power BI dashboard for real-time monitoring. Helped a simulated business recover $2.3M in annual revenue leakage through automated detection rules and alert workflows.',
    tech: ['Python', 'Scikit-learn', 'SQL', 'Power BI', 'Pandas', 'Anomaly Detection', 'DAX', 'ETL Pipeline'],
    highlights: ['$2.3M leakage identified', 'Anomaly detection ML model', 'Real-time Power BI alerts', 'End-to-end ETL pipeline'],
    icon: '🚨',
    accent: '#ef4444',
  },
  {
    id: 6,
    category: 'Analytics',
    badge: '👥 HR Analytics',
    badgeColor: 'badge-hr',
    title: 'Workforce Analytics & Attrition Intelligence Platform',
    subtitle: 'People Analytics Solution',
    description: 'A comprehensive HR analytics platform predicting employee attrition with 94% accuracy using ensemble ML models. Integrates Python for predictive modeling, SQL for workforce segmentation, Excel for HR reporting templates, and a Power BI dashboard for HR leadership. Includes survival analysis, engagement scoring, flight-risk identification, and prescriptive recommendations for retention strategies.',
    tech: ['Python', 'Random Forest', 'XGBoost', 'SQL', 'Power BI', 'Survival Analysis', 'Excel', 'Seaborn'],
    highlights: ['94% attrition accuracy', 'Survival analysis model', 'Flight-risk scoring engine', 'Retention strategy recommendations'],
    icon: '👥',
    accent: '#06b6d4',
  },
];

function ProjectCard({ proj, delay }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="project-card" style={{ animationDelay: `${delay}ms` }}>
      <div className="project-top">
        <div className="project-icon-wrap" style={{ '--accent': proj.accent }}>
          <span className="project-icon">{proj.icon}</span>
        </div>
        <span className={`project-badge ${proj.badgeColor}`}>{proj.badge}</span>
      </div>
      <div className="project-body">
        <p className="project-subtitle">{proj.subtitle}</p>
        <h3 className="project-title">{proj.title}</h3>
        <p className={`project-desc ${expanded ? '' : 'clamped'}`}>{proj.description}</p>
        <button className="expand-btn" onClick={() => setExpanded(e => !e)}>
          {expanded ? 'Show less ↑' : 'Read more ↓'}
        </button>
        {expanded && (
          <ul className="highlights-list">
            {proj.highlights.map(h => (
              <li key={h}><span className="highlight-dot" style={{ '--accent': proj.accent }}>✓</span> {h}</li>
            ))}
          </ul>
        )}
        <div className="tech-tags">
          {proj.tech.map(t => <span key={t} className="tech-tag">{t}</span>)}
        </div>
      </div>
    </div>
  );
}

function Projects() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'SQL', 'Power BI', 'Excel', 'Analytics'];
  const filtered = filter === 'All' ? projects : projects.filter(p => p.category === filter);
  return (
    <section id="projects" className="section">
      <div className="section-header">
        <span className="section-label">Portfolio</span>
        <h2 className="section-title">Projects & <span className="gradient-text">Case Studies</span></h2>
        <p className="section-sub">Real-world data analytics and business intelligence projects spanning SQL, Power BI, Excel, and Python.</p>
      </div>
      <div className="filter-bar">
        {categories.map(c => (
          <button key={c} className={`filter-btn ${filter === c ? 'filter-active' : ''}`} onClick={() => setFilter(c)}>{c}</button>
        ))}
      </div>
      <div className="projects-grid">
        {filtered.map((p, i) => <ProjectCard key={p.id} proj={p} delay={i * 80} />)}
      </div>
    </section>
  );
}

// ─── Skills ───────────────────────────────────────────────────────────────────
const skillGroups = [
  {
    label: '🗄️ Data & SQL',
    color: '#00d4ff',
    skills: ['MySQL', 'PostgreSQL', 'SQL Server', 'Advanced SQL', 'CTEs & Window Fns', 'Query Optimization', 'ETL Pipelines', 'Database Design'],
  },
  {
    label: '📊 BI & Visualization',
    color: '#f59e0b',
    skills: ['Power BI', 'DAX', 'Power Query', 'Tableau', 'Matplotlib', 'Seaborn', 'Plotly', 'Chart.js'],
  },
  {
    label: '📗 Excel & Reporting',
    color: '#22c55e',
    skills: ['Advanced Excel', 'VBA Macros', 'Pivot Tables', 'Power Query', 'XLOOKUP', 'Data Modeling', 'Financial Modeling', 'Dashboards'],
  },
  {
    label: '🤖 ML & Python',
    color: '#8b5cf6',
    skills: ['Python', 'Scikit-Learn', 'Pandas', 'NumPy', 'Random Forest', 'XGBoost', 'NLP', 'Anomaly Detection'],
  },

  {
    label: '⚙️ Tools & DevOps',
    color: '#06b6d4',
    skills: ['Git & GitHub', 'VS Code', 'Google Colab', 'Flask', 'Jupyter', 'Linux', 'CI/CD', 'Vercel'],
  },
];

function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="section-header">
        <span className="section-label">Expertise</span>
        <h2 className="section-title">Skills & <span className="gradient-text">Technologies</span></h2>
      </div>
      <div className="skills-grid">
        {skillGroups.map(g => (
          <div key={g.label} className="skill-group" style={{ '--gcolor': g.color }}>
            <h3 className="skill-group-label">{g.label}</h3>
            <div className="skill-pills">
              {g.skills.map(s => <span key={s} className="skill-pill">{s}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Experience ───────────────────────────────────────────────────────────────
function Experience() {
  const exps = [
    {
      company: 'Technohacks',
      role: 'Data Science Intern',
      period: '2024',
      color: '#8b5cf6',
      icon: '💡',
      points: [
        'Worked on real-world datasets to build predictive models using Python and Scikit-learn.',
        'Gained hands-on experience with data preprocessing, feature engineering, and model evaluation.',
        'Completed mini-projects including spam detection and car service prediction under guided mentorship.',
      ],
    },
    {
      company: 'Coincent.AI',
      role: 'ML Engineering Intern',
      period: '2024',
      color: '#06b6d4',
      icon: '🤖',
      points: [
        'Built ML models from scratch using Python, NumPy, and Pandas for structured data problems.',
        'Explored core ML algorithms: Naïve Bayes, Linear Regression, and KNN with hands-on implementation.',
        'Evaluated models using cross-validation, confusion matrix, accuracy, and RMSE metrics.',
      ],
    },
  ];
  return (
    <section id="experience" className="section">
      <div className="section-header">
        <span className="section-label">Career</span>
        <h2 className="section-title">Work <span className="gradient-text">Experience</span></h2>
      </div>
      <div className="timeline">
        {exps.map((e, i) => (
          <div key={e.company} className="timeline-item" style={{ '--ecolor': e.color }}>
            <div className="timeline-dot"><span>{e.icon}</span></div>
            <div className="timeline-card">
              <div className="timeline-header">
                <div>
                  <h3 className="timeline-company">{e.company}</h3>
                  <p className="timeline-role">{e.role}</p>
                </div>
                <span className="timeline-period">{e.period}</span>
              </div>
              <ul className="timeline-points">
                {e.points.map(p => <li key={p}>{p}</li>)}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Education ────────────────────────────────────────────────────────────────
function Education() {
  const edu = [
    {
      icon: '🎓',
      degree: 'B.Tech – Artificial Intelligence & Machine Learning',
      school: 'J.B. Institute of Engineering and Technology',
      location: 'Hyderabad, India',
      period: '2022 – 2026',
      status: 'In Progress',
      statusColor: '#f59e0b',
    },
    {
      icon: '📚',
      degree: 'Intermediate (MPC)',
      school: 'Prathiba JR College',
      location: 'Mahabubnagar, Telangana',
      period: '2020 – 2022',
      status: 'Completed',
      statusColor: '#22c55e',
    },
    {
      icon: '🏫',
      degree: 'Secondary Education (SSC)',
      school: 'Fatima Vidyalayam',
      location: 'Mahabubnagar, Telangana',
      period: '2011 – 2020',
      status: 'Completed',
      statusColor: '#22c55e',
    },
  ];
  return (
    <section id="education" className="section section-alt">
      <div className="section-header">
        <span className="section-label">Academic</span>
        <h2 className="section-title">Education <span className="gradient-text">Background</span></h2>
      </div>
      <div className="edu-grid">
        {edu.map(e => (
          <div key={e.school} className="edu-card">
            <div className="edu-icon">{e.icon}</div>
            <div className="edu-body">
              <h3 className="edu-degree">{e.degree}</h3>
              <p className="edu-school">{e.school}</p>
              <div className="edu-meta">
                <span>📍 {e.location}</span>
                <span>📅 {e.period}</span>
                <span className="edu-status" style={{ color: e.statusColor }}>● {e.status}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Certificates ─────────────────────────────────────────────────────────────
function Certificates() {
  const certs = [
    {
      title: 'Technohacks',
      desc: 'Data Science internship certificate — real-world projects, predictive modeling, and data analysis pipelines.',
      icon: '💡',
      color: '#8b5cf6',
      link: 'https://drive.google.com/file/d/1VNdbaTAz0D9VACI5NmLt7wb6PDIyQ4I-/view?usp=sharing',
    },
    {
      title: 'Coincent.AI',
      desc: 'Python for Machine Learning — hands-on model development, feature engineering, and evaluation techniques.',
      icon: '🤖',
      color: '#06b6d4',
      link: 'https://drive.google.com/file/d/1fvcA3CWFX74Z4gCS9n5WW4rv4xI3BCtG/view?usp=sharing',
    },
    {
      title: 'Coursera',
      desc: 'Data Cleaning & Preparation — transforming messy raw data into analysis-ready, high-quality datasets.',
      icon: '📘',
      color: '#f59e0b',
      link: 'https://drive.google.com/file/d/1a8kcIXQO24Tq72h3tRCTJDwQbHfMWnWz/view?usp=sharing',
    },
    {
      title: 'NPTEL',
      desc: 'Data Science & Statistics — statistics, probability, and practical data science applications certification.',
      icon: '🏛️',
      color: '#ef4444',
      link: 'https://drive.google.com/file/d/1FSmpnbbE5lY3g5qKj-BdGxcsXZMpTV9s/view?usp=sharing',
    },
  ];
  return (
    <section id="certificates" className="section">
      <div className="section-header">
        <span className="section-label">Credentials</span>
        <h2 className="section-title">Professional <span className="gradient-text">Certificates</span></h2>
      </div>
      <div className="certs-grid">
        {certs.map(c => (
          <div key={c.title} className="cert-card" style={{ '--ccolor': c.color }}>
            <div className="cert-icon-wrap"><span className="cert-icon">{c.icon}</span></div>
            <h3 className="cert-title">{c.title}</h3>
            <p className="cert-desc">{c.desc}</p>
            <a href={c.link} target="_blank" rel="noreferrer" className="cert-link">View Certificate →</a>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────
function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = e => {
    e.preventDefault();
    setStatus('sending');
    emailjs.send('service_w198aki', 'template_28t9loq', {
      from_name: form.name,
      reply_to: form.email,
      message: form.message,
    }, 'DNwe7dmhgGuMLAaZV')
      .then(() => { setStatus('sent'); setForm({ name: '', email: '', message: '' }); })
      .catch(() => setStatus('error'));
  };
  return (
    <section id="contact" className="section section-alt">
      <div className="section-header">
        <span className="section-label">Connect</span>
        <h2 className="section-title">Get In <span className="gradient-text">Touch</span></h2>
        <p className="section-sub">Available for freelance projects, full-time roles, and collaborations.</p>
      </div>
      <div className="contact-wrap">
        <div className="contact-info">
          <div className="contact-card-info">
            <h3 className="contact-info-title">Let's work together</h3>
            <p className="contact-info-desc">I'm actively looking for opportunities in Data Analytics, Business Intelligence, and Data Science.</p>
            <div className="contact-links">
              <a href="https://github.com/VENKATESH7569" target="_blank" rel="noreferrer" className="contact-link-item">
                <span className="contact-link-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12"/></svg>
                </span>
                GitHub Profile
              </a>
              <a href="https://www.linkedin.com/in/venkatesh-g-92293b292/" target="_blank" rel="noreferrer" className="contact-link-item">
                <span className="contact-link-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </span>
                LinkedIn Profile
              </a>
              <a href="https://drive.google.com/file/d/1dBFEBh3ZZU9aI9QduJIwKfYCdf22JXRL/view?usp=sharing" target="_blank" rel="noreferrer" className="contact-link-item">
                <span className="contact-link-icon">📄</span>
                Download Resume
              </a>
            </div>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Your Name</label>
              <input name="name" type="text" placeholder="John Doe" value={form.name} onChange={handleChange} required className="form-input" />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input name="email" type="email" placeholder="john@email.com" value={form.email} onChange={handleChange} required className="form-input" />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Message</label>
            <textarea name="message" placeholder="Tell me about your project or opportunity..." rows={6} value={form.message} onChange={handleChange} required className="form-input form-textarea" />
          </div>
          <button type="submit" disabled={status === 'sending'} className="form-submit">
            {status === 'sending' ? '⏳ Sending...' : status === 'sent' ? '✅ Message Sent!' : status === 'error' ? '❌ Failed – Retry' : '🚀 Send Message'}
          </button>
        </form>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="logo-text">GV<span className="logo-dot">.</span></span>
          <p className="footer-tagline">Data Analyst · Power BI Expert · Data Science Engineer</p>
        </div>
        <div className="footer-socials">
          <a href="https://github.com/VENKATESH7569" target="_blank" rel="noreferrer" className="social-btn" aria-label="GitHub">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12"/></svg>
          </a>
          <a href="https://www.linkedin.com/in/venkatesh-g-92293b292/" target="_blank" rel="noreferrer" className="social-btn" aria-label="LinkedIn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
          </a>
        </div>
        <p className="footer-copy">© {new Date().getFullYear()} Gadige Venkatesh · Built with React & ❤️</p>
      </div>
    </footer>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <>
      <Nav />
      <Hero />
      <Projects />
      <Skills />
      <Experience />
      <Education />
      <Certificates />
      <Contact />
      <Footer />
    </>
  );
}
