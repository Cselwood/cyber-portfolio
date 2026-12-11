import React from 'react';
import portrait from './assets/chris.png';
import './App.css';

const linkedin = 'https://www.linkedin.com/in/chris-selwood/';
const github = 'https://github.com/Cselwood';
const skills = [
  {title: 'Data and reporting', text: 'SQL development, data analysis, Excel and operational reporting.', tags: ['SQL', 'Excel', 'Data quality']},
  {title: 'Development and automation', text: 'Software development, spreadsheet automation and practical internal tools.', tags: ['JavaScript', 'VBA', 'React']},
  {title: 'Business operations', text: 'Experience in management, inventory, distribution and business systems.', tags: ['Process improvement', 'ERP / WMS']},
  {title: 'Information security', text: 'Postgraduate education and certification in security, risk and continuity.', tags: ['ISC2 CC', 'Business continuity']},
];
const jobs = [
  ['2026 – Present', 'Clerical colleague', 'Sainsbury’s Distribution', 'Warehouse systems, operational reporting and process automation.'],
  ['2022 – 2024', 'Trading & Operations Manager', 'Sainsbury’s', 'Inventory management, labour planning and operational delivery.'],
  ['2021 – 2022', 'Operations Controller', 'Zapi UK', 'Forecasting, performance reporting and SAP-based analysis.'],
  ['2020 – 2021', 'Data Engineer', 'Stef & Philips', 'Business software integrations and accounting automation.'],
  ['2018 – 2020', 'Data Analyst', 'Sainsbury’s', 'Reporting, analysis and operational support.'],
  ['2017 – 2018', 'SQL Developer', 'Marks & Spencer', 'SQL development, reporting and financial data work.'],
];
const projects = [
  {title: 'Warehouse decision support', status: 'Current development', problem: 'Operational data often arrives as separate exports. Teams need to turn that information into usable decisions without adding unnecessary manual work.', approach: 'Developing tools that combine inventory and order information, apply business rules and present actionable outputs.', tags: ['Data processing', 'JavaScript', 'Excel / VBA']},
  {title: 'Fallback', status: 'Independent concept', problem: 'A system outage can interrupt critical warehouse activity even when people and physical stock are still available.', approach: 'Exploring controlled offline workflows, protected operational data and reconciliation after systems recover.', tags: ['Business continuity', 'Security', 'Workflow design']},
];
function Tags({items}) { return <div className="tags">{items.map(item => <span key={item}>{item}</span>)}</div>; }

export default function App() {
  React.useEffect(() => {
    document.title = 'Chris Selwood | Data, Systems & Automation';
  }, []);
  return (
    <div className="wrap" id="top">
      <a className="skip" href="#main">Skip to content</a>
      <header className="nav">
        <a className="brand" href="#top" aria-label="Chris Selwood home">chris<span>selwood.</span></a>
        <nav aria-label="Main navigation">
          <a href="#experience">Experience</a><a href="#work">Projects</a><a href="#skills">Skills</a><a className="button" href="#contact">Contact</a>
        </nav>
      </header>
      <main id="main">
        <section className="hero" aria-labelledby="intro-title">
          <div className="intro">
            <div className="location"><span className="dot" aria-hidden="true"/>Relocating to Inverness-shire</div>
            <h1 id="intro-title">Chris Selwood<span>.</span></h1>
            <p className="role">Data, business systems and automation</p>
            <p className="lead">My background spans SQL development, data engineering and business operations. I enjoy working out how a process works, finding where technology can help and building something people can actually use.</p>
            <p className="secondary">I’m looking for a role in the Highlands where I can bring together my technical skills and commercial experience, while continuing to develop both.</p>
            <div className="actions"><a className="button" href="#experience">View my experience ↓</a><a className="button outline" href={linkedin}>Connect on LinkedIn ↗</a></div>
          </div>
          <aside className="profile" aria-label="Professional profile">
            <div className="portrait-photo"><img src={portrait} alt="Chris Selwood" width="720" height="1280"/></div>
            <p className="profile-name">Chris Selwood</p>
            <p className="profile-role">Data &amp; technology professional</p>
            <div className="availability"><span className="dot" aria-hidden="true"/>Open to opportunities</div>
          </aside>
        </section>
        <section className="qualifications" aria-label="Qualifications">
          <div><strong>MSc Cyber Security</strong><span>Distinction · University of Westminster</span></div>
          <div><strong>BSc Software Engineering</strong><span>First Class</span></div>
          <div><strong>ISC2 Certified in Cybersecurity</strong><span>Professional certification (CC)</span></div>
        </section>
        <section className="section" id="experience" aria-labelledby="experience-title">
          <div className="sectionhead"><h2 id="experience-title">Experience</h2><p>Commercial experience in technical and operational roles.</p></div>
          <div className="experience-layout">
            <div className="career-note"><h3>From data to operations</h3><p>Having worked in both technical and operational roles, I understand the importance of making systems useful to the people who depend on them.</p><p>My current interest is in reporting, automation and business systems, with information security informing how I think about reliability and risk.</p></div>
            <div className="jobs">{jobs.map(([date, title, company, text]) => <article className="job" key={date}><span className="date">{date}</span><div><h3>{title}</h3><p className="company">{company}</p><p>{text}</p></div></article>)}</div>
          </div>
        </section>
        <section className="section work-section" id="work" aria-labelledby="work-title">
          <div className="sectionhead"><h2 id="work-title">Current projects</h2><p>Examples of the problems I’m interested in solving.</p></div>
          <div className="projects">{projects.map(project => <article className="project" key={project.title}><p className="project-status">{project.status}</p><h3>{project.title}</h3><h4>The problem</h4><p>{project.problem}</p><h4>My approach</h4><p>{project.approach}</p><Tags items={project.tags}/></article>)}</div>
          <p className="project-note">Project descriptions are provided at a high level; internal employer data and systems are not included.</p>
        </section>
        <section className="section" id="skills" aria-labelledby="skills-title">
          <div className="sectionhead"><h2 id="skills-title">Technical skills</h2><p>Professional experience, practical development and academic knowledge.</p></div>
          <div className="skills">{skills.map(skill => <article className="skill" key={skill.title}><h3>{skill.title}</h3><p>{skill.text}</p><Tags items={skill.tags}/></article>)}</div>
        </section>
        <section className="contact" id="contact" aria-labelledby="contact-title"><div><h2 id="contact-title">Get in touch</h2><p>I’m interested in opportunities across Inverness and the wider Highlands, particularly in data, IT, software, business systems and automation. I’m also open to roles where my security background is relevant.</p></div><div className="actions"><a className="button" href={linkedin}>Message me on LinkedIn ↗</a><a className="button outline" href={github}>GitHub ↗</a></div></section>
      </main>
      <footer><span>© {new Date().getFullYear()} Chris Selwood</span><a href="#top">Back to top ↑</a></footer>
    </div>
  );
}
