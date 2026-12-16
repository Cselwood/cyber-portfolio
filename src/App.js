import React from "react";
import portrait from "./assets/chris.png";
import "./App.css";

const linkedin = "https://www.linkedin.com/in/chris-selwood/";
const github = "https://github.com/Cselwood";
const credly =
  "https://www.credly.com/badges/8db07dc8-5bb1-4fb3-893e-f3126b1e8832/public_url";

const skills = [
  {
    title: "AI, automation & development",
    text: "Integrating AI into software development and business workflows to build practical operational solutions.",
    tags: [
      "AI integration",
      "AI-assisted development",
      "Power Automate",
      "JavaScript",
      "React",
      "Advanced Excel & VBA",
    ],
  },
  {
    title: "Data & analytics",
    text: "Transforming complex business data into reliable information, automated reporting and operational insights.",
    tags: [
      "SQL",
      "Data engineering",
      "Data analysis",
      "Data workflows",
      "Reporting",
      "Data integrity",
    ],
  },
  {
    title: "Process & systems improvement",
    text: "Modernising legacy business systems through process redesign, bespoke internal applications and automation.",
    tags: [
      "Process improvement",
      "Workflow optimisation",
      "Intranet applications",
      "Legacy systems",
      "ERP",
      "WMS",
    ],
  },
  {
    title: "Information security & resilience",
    text: "Supporting reliable systems, secure processes and operational continuity.",
    tags: [
      "Business continuity",
      "Risk management",
      "ISO 27001 knowledge",
      "ISC2 CC",
    ],
  },
];

const jobs = [
  {
    date: "2026 – Present",
    title: "Data & Operations Analyst",
    company: "Sainsbury’s Distribution",
    details: [
      "AI integration, business systems development and operational improvement within a large-scale distribution environment.",
      "Integrating AI into software development and operational workflows, including bespoke planning and business continuity tools.",
      "Developing a custom intranet server hosting bespoke, role-specific applications and management portals across the operation.",
      "Modernising processes built around legacy warehouse systems through Power Automate, automated data workflows and process redesign.",
    ],
    tags: [
      "AI",
      "Power Automate",
      "Excel & VBA",
      "Web applications",
      "Automation",
      "WMS",
      "Business continuity",
    ],
  },
  {
    date: "2024 – 2025",
    title: "MSc Cyber Security — Distinction",
    company: "University of Westminster",
    description: "Full-time postgraduate study.",
  },
  {
    date: "2022 – 2024",
    title: "Trading & Operations Manager",
    company: "Sainsbury’s",
    details: [
      "Delivered 5% year-on-year growth in frozen food sales.",
      "Reduced labour expenditure by 10% and stock shrinkage by 20% year-on-year.",
      "Achieved 100% compliance in consecutive annual licence-to-trade assessments.",
    ],
    tags: [
      "Team management",
      "KPIs",
      "Labour planning",
      "Stock control",
      "Compliance",
    ],
  },
  {
    date: "2021 – 2022",
    title: "Operations Controller",
    company: "Zapi UK",
    details: [
      "Coordinated commercial electrification projects, including work with JCB.",
      "Managed customer requirements and quotations for vehicle and industrial equipment electrification.",
      "Supported commercial relationships and business development.",
    ],
    tags: [
      "Electrification",
      "Project coordination",
      "Quotations",
      "Client relations",
    ],
  },
  {
    date: "2021",
    title: "Operations Analyst",
    company: "Stef & Philips",
    details: [
      "Redesigned digital project management workflows across 100+ concurrent construction sites.",
      "Automated contractor coordination, materials management and investor reporting.",
      "Led Google Workspace adoption, strengthening data resilience and operational collaboration.",
    ],
    tags: [
      "monday.com",
      "Google Workspace",
      "React",
      "Automation",
      "Procurement",
    ],
  },
  {
    date: "2018 – 2021",
    title: "Trading Assistant",
    company: "Sainsbury’s",
    details: [
      "Supported retail operations, stock replenishment and product availability.",
    ],
    tags: ["Retail", "Stock replenishment", "Customer service"],
  },
  {
    date: "2017 – 2018",
    title: "Data Analyst",
    company: "Marks & Spencer",
    details: [
      "Automated weekly financial data reconciliation using SQL and VBA, reducing a full day's processing to minutes.",
      "Investigated and prepared approximately £100,000 in weekly international franchise billing corrections.",
      "Conducted transaction-level investigations into an estimated £3 million in historical underbilling.",
    ],
    tags: [
      "SQL",
      "SAP",
      "Excel & VBA",
      "Financial analysis",
      "Data reconciliation",
    ],
  },
];

const qualifications = [
  {
    title: "BEng Software Engineering",
    description: "First Class Honours",
  },
  {
    title: "MSc Cyber Security",
    description: "Distinction · University of Westminster",
  },
  {
    title: "Institution of Engineering and Technology (IET)",
    description: "Professional Member",
  },
  {
    title: "ISC2 Certified in Cybersecurity (CC)",
    description: "Professional certification",
    link: credly,
    linkText: "Verify credential ↗",
  },
];

function Tags({ items }) {
  return (
    <div className="tags">
      {items.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </div>
  );
}

function LocationPin() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export default function App() {
  React.useEffect(() => {
    document.title = "Chris Selwood | Data, Systems & Automation";

    const description =
      "My background spans data engineering, software development, management and business operations. I specialise in modernising established business systems through intelligent automation, AI integration, and bespoke software, turning operational challenges into practical solutions.";

    let meta = document.querySelector('meta[name="description"]');

    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }

    meta.content = description;

    const faviconSvg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#13332b"/><text x="32" y="43" text-anchor="middle" font-family="Arial,sans-serif" font-size="33" font-weight="700" fill="#f4f3ee">cs<tspan fill="#a3c2ac">.</tspan></text></svg>';

    let favicon = document.querySelector('link[rel="icon"]');

    if (!favicon) {
      favicon = document.createElement("link");
      favicon.rel = "icon";
      document.head.appendChild(favicon);
    }

    favicon.type = "image/svg+xml";
    favicon.href = `data:image/svg+xml,${encodeURIComponent(faviconSvg)}`;
  }, []);

  return (
    <div className="wrap" id="top">
      <style>{`
        /* Layout */

        .wrap {
          --section-spacing: 36px;
          --heading-spacing: 18px;
        }

        .wrap #main {
          display: block;
        }

        .wrap .hero {
          padding-top: clamp(24px, 3vw, 40px);
          padding-bottom: 0;
          margin-bottom: 0;
        }

        /* Profile */

        .wrap .profile {
          box-sizing: border-box;
          width: 100%;
          max-width: 290px;
          padding: 20px;
          justify-self: end;
        }

        .wrap .profile .portrait-photo {
          max-width: 180px;
          margin-left: auto;
          margin-right: auto;
        }

        .wrap .profile .profile-name {
          margin-bottom: 5px;
          font-size: 21px;
        }

        .wrap .profile-location {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 5px;
          font-size: 13px;
          color: var(--muted, #64746d);
          margin-top: 5px;
        }

        /* Section spacing */

        .wrap #experience,
        .wrap #skills,
        .wrap #credentials {
          margin-top: 0;
          margin-bottom: 0;
          padding-top: var(--section-spacing);
          padding-bottom: 0;
          min-height: 0;
        }

        .wrap #experience .sectionhead,
        .wrap #skills .sectionhead,
        .wrap #credentials .sectionhead {
          margin-top: 0;
          margin-bottom: var(--heading-spacing);
          padding: 0;
        }

        .wrap #experience .sectionhead h2,
        .wrap #skills .sectionhead h2,
        .wrap #credentials .sectionhead h2 {
          font-size: clamp(24px, 2.5vw, 30px);
          letter-spacing: -0.035em;
          line-height: 1.2;
          margin: 0;
        }

        /* Experience */

        .wrap .experience-layout {
          display: block;
          margin: 0;
          padding: 0;
        }

        .wrap .jobs {
          width: 100%;
          max-width: none;
          margin: 0;
        }

        .wrap .job {
          padding-top: 16px;
          padding-bottom: 16px;
        }

        .wrap .job h3 {
          font-size: 18px;
        }

        .wrap .job p {
          font-size: 14px;
          line-height: 1.65;
        }

        .wrap .job .company {
          font-size: 14px;
        }

        .wrap .job-details {
          margin: 12px 0;
          padding-left: 19px;
          font-size: 14px;
          line-height: 1.7;
          color: var(--muted);
        }

        .wrap .job-details li {
          margin-bottom: 5px;
        }

        .wrap .job-details li:last-child {
          margin-bottom: 0;
        }

        /* Skills */

        .wrap .skills {
          align-items: stretch;
          row-gap: 16px;
          margin: 0;
        }

        .wrap .skill {
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          gap: 0;
          padding-top: 16px;
          padding-bottom: 12px;
          min-height: 0;
        }

        .wrap .skill h3 {
          font-size: 20px;
          letter-spacing: -0.025em;
          line-height: 1.3;
          margin-top: 0;
          margin-bottom: 8px;
        }

        .wrap .skill p {
          flex: 0 0 auto;
          min-height: 0;
          margin-top: 0;
          margin-bottom: 0;
          font-size: 15px;
          line-height: 1.6;
        }

        .wrap .skill .tags {
          margin-top: 12px;
          margin-bottom: 0;
          align-self: flex-start;
        }

        /* Qualifications */

        .wrap .qualifications {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 0;
          margin: 0;
          padding-top: 18px;
          padding-bottom: 18px;
          align-items: stretch;
        }

        .wrap .qualifications .credential-item {
          box-sizing: border-box;
          min-width: 0;
          text-align: left;
          padding: 0 20px;
          border: 0;
          border-left: 1px solid var(--line, rgba(20, 39, 36, 0.12));
        }

        .wrap .qualifications .credential-item:first-child {
          padding-left: 0;
          border-left: 0;
        }

        .wrap .qualifications .credential-item:last-child {
          padding-right: 0;
        }

        .wrap .qualifications strong {
          display: block;
          font-size: 15px;
          line-height: 1.45;
          margin-bottom: 6px;
        }

        .wrap .qualifications span {
          display: block;
          font-size: 13px;
          line-height: 1.6;
          color: var(--muted, #64746d);
        }

        .wrap .credential-link {
          display: inline-block;
          margin-top: 6px;
          font-size: 12px;
          font-weight: 500;
          color: #527866;
          text-decoration: none;
        }

        .wrap .credential-link:hover {
          text-decoration: underline;
        }

        .wrap .credential-link:focus-visible {
          outline: 2px solid currentColor;
          outline-offset: 3px;
        }

        /* Contact */

        .wrap #contact {
          margin-top: var(--section-spacing);
          margin-bottom: 0;
          padding: 24px 28px;
        }

        .wrap #contact h2 {
          font-size: 26px;
          letter-spacing: -0.03em;
          line-height: 1.25;
          margin-top: 0;
          margin-bottom: 8px;
        }

        .wrap #contact p {
          font-size: 15px;
          line-height: 1.65;
          margin-bottom: 0;
        }

        .wrap #contact .contact-note {
          margin-top: 8px;
          font-size: 14px;
          color: var(--muted);
        }

        /* Desktop */

        @media (min-width: 900px) {
          .wrap {
            width: calc(100% - 64px);
            max-width: 1240px;
            box-sizing: border-box;
          }
        }

        /* Tablet */

        @media (max-width: 1000px) {
          .wrap .qualifications {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            row-gap: 24px;
          }

          .wrap .qualifications .credential-item:nth-child(odd) {
            border-left: 0;
            padding-left: 0;
          }

          .wrap .qualifications .credential-item:nth-child(even) {
            padding-right: 0;
          }
        }

        /* Mobile */

        @media (max-width: 760px) {
          .wrap {
            --section-spacing: 26px;
            --heading-spacing: 16px;
          }

          .wrap .profile {
            justify-self: center;
            max-width: 250px;
          }

          .wrap .hero {
            padding-top: 24px;
          }

          .wrap #contact {
            padding: 22px;
          }

          .wrap #contact h2 {
            font-size: 23px;
          }

          .wrap .skill h3 {
            font-size: 18px;
          }

          .wrap .job h3 {
            font-size: 17px;
          }
        }

        @media (max-width: 480px) {
          .wrap .qualifications {
            grid-template-columns: 1fr;
            gap: 0;
          }

          .wrap .qualifications .credential-item,
          .wrap .qualifications .credential-item:nth-child(odd),
          .wrap .qualifications .credential-item:nth-child(even) {
            border-left: 0;
            padding: 14px 0;
          }

          .wrap .qualifications .credential-item + .credential-item {
            border-top: 1px solid var(--line, rgba(20, 39, 36, 0.12));
          }

          .wrap .qualifications .credential-item:first-child {
            padding-top: 0;
          }

          .wrap .qualifications .credential-item:last-child {
            padding-bottom: 0;
          }
        }
      `}</style>

      <a className="skip" href="#main">
        Skip to content
      </a>

      {/* Navigation */}

      <header className="nav">
        <a className="brand" href="#top" aria-label="Chris Selwood home">
          chris<span>selwood.</span>
        </a>
      </header>

      <main id="main">
        {/* Introduction */}

        <section className="hero" aria-labelledby="intro-title">
          <div className="intro">
            <h1
              id="intro-title"
              style={{
                fontSize: "clamp(30px, 3.5vw, 46px)",
                lineHeight: "1.15",
                letterSpacing: "-0.04em",
                maxWidth: "none",
                marginBottom: "18px",
                textWrap: "balance",
              }}
            >
              Data, systems &amp; <span>automation.</span>
            </h1>

            <p
              className="lead"
              style={{
                maxWidth: "60ch",
                fontSize: "clamp(16px, 1.4vw, 18px)",
                lineHeight: "1.7",
                marginBottom: "12px",
              }}
            >
              My background spans data engineering, software development,
              management and business operations.
            </p>

            <p
              className="lead"
              style={{
                maxWidth: "60ch",
                fontSize: "clamp(16px, 1.4vw, 18px)",
                lineHeight: "1.7",
                marginBottom: "24px",
              }}
            >
              I specialise in modernising established business systems through
              intelligent automation, AI integration, and bespoke software,
              turning operational challenges into practical solutions.
            </p>

            <div className="actions">
              <nav aria-label="Main navigation">
                <a className="button" href={linkedin}>
                  Connect on LinkedIn
                </a>
              </nav>
              <a
                className="button"
                href={`${process.env.PUBLIC_URL}/ChrisSelwoodCV_2027.docx`}
                download="ChrisSelwoodCV_2027.docx"
              >
                Download CV
              </a>
            </div>
          </div>

          {/* Profile */}

          <aside className="profile" aria-label="Professional profile">
            <div className="portrait-photo">
              <img
                src={portrait}
                alt="Chris Selwood"
                width="720"
                height="1280"
              />
            </div>

            <p className="profile-name">Hi, I'm Chris!</p>

            <div className="profile-location">
              <LocationPin />
              <span>Inverness</span>
            </div>
          </aside>
        </section>

        {/* Experience */}

        <section
          className="section"
          id="experience"
          aria-labelledby="experience-title"
        >
          <div className="sectionhead">
            <h2 id="experience-title">Experience</h2>
          </div>

          <div className="experience-layout">
            <div className="jobs">
              {jobs.map((job) => (
                <article className="job" key={`${job.company}-${job.date}`}>
                  <span className="date">{job.date}</span>

                  <div>
                    <h3>{job.title}</h3>

                    <p className="company">{job.company}</p>

                    {job.description && <p>{job.description}</p>}

                    {job.details && (
                      <ul className="job-details">
                        {job.details.map((detail) => (
                          <li key={detail}>{detail}</li>
                        ))}
                      </ul>
                    )}

                    {job.tags && <Tags items={job.tags} />}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Skills */}

        <section className="section" id="skills" aria-labelledby="skills-title">
          <div className="sectionhead">
            <h2 id="skills-title">Skills</h2>
          </div>

          <div className="skills">
            {skills.map((skill) => (
              <article className="skill" key={skill.title}>
                <h3>{skill.title}</h3>

                <p>{skill.text}</p>

                <Tags items={skill.tags} />
              </article>
            ))}
          </div>
        </section>

        {/* Qualifications */}

        <section
          className="section"
          id="credentials"
          aria-labelledby="credentials-title"
        >
          <div className="sectionhead">
            <h2 id="credentials-title">Qualifications</h2>
          </div>

          <div className="qualifications">
            {qualifications.map((qualification) => (
              <div className="credential-item" key={qualification.title}>
                <strong>{qualification.title}</strong>

                <span>{qualification.description}</span>

                {qualification.link && (
                  <a
                    className="credential-link"
                    href={qualification.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {qualification.linkText}
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}

        <section
          className="contact"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div>
            <h2 id="contact-title">Let's make things work better.</h2>

            <p>
              Outdated systems, manual processes or underused data? Let's talk
              about how I can help.
            </p>

            <p className="contact-note">
              Open to opportunities across the Highlands.
            </p>
          </div>

          <div className="actions">
            <a
              className="button"
              href={`${process.env.PUBLIC_URL}/ChrisSelwoodCV_2027.docx`}
              download="ChrisSelwoodCV_2027.docx"
            >
              Download CV
            </a>

            <a className="button outline" href={linkedin}>
              Connect on LinkedIn
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}

      <footer>
        <span>© {new Date().getFullYear()} Chris Selwood</span>

        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}
