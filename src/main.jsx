import {
  SiTypescript, SiReact, SiAngular, SiCss, SiJavascript,
  SiNodedotjs, SiMongodb, SiDocker, SiGithubactions, SiPython,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { PiMicrosoftExcelLogo } from "react-icons/pi";
import Projects from "./Projects";
import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  CodeXml,
  Download,
  ArrowRight,
  LayoutGrid,
  CircleCheck,
  Users,
  GraduationCap,
  BriefcaseBusiness,
  Mail,
  ArrowUp,
  Menu,
  X,
  MapPin,
  ChartColumn,
  Database,
  Braces,
  PanelsTopLeft,
  ClipboardCheck,
  Presentation,
  Send,
} from "lucide-react";
import { github, linkedin, email, roles } from "./data";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-700.css";
import "./style.css";

const pages = ["Home", "About", "Skills", "Projects", "Experience", "Contact"];
function Brand() {
  return (
    <a className="brand" href="#home">
      <CodeXml />
      Pavan <span>Reddy</span>
    </a>
  );
}
function Header() {
  const [open, toggle] = useState(false);
  const [active, setActive] = useState(location.hash || "#home");
  useEffect(() => {
    const update = () => {
      setActive(location.hash || "#home");
      toggle(false);
    };
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  return (
    <header
      className="wrap"
      onKeyDown={(e) => {
        if (e.key === "Escape") toggle(false);
      }}
    >
      <Brand />
      <button
        className="menu"
        aria-label="Toggle navigation"
        aria-expanded={open}
        onClick={() => toggle(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? "open" : ""}>
        {pages.map((page) => {
          const href = "#" + page.toLowerCase();
          return (
            <a
              key={page}
              href={href}
              aria-current={active === href ? "location" : undefined}
              onClick={() => toggle(false)}
            >
              {page}
            </a>
          );
        })}
      </nav>
      <a className="btn small" href="https://drive.google.com/file/d/1CD8xts-djms5e9CAPHI8ur2acQdXJVsX/view?usp=sharing" target="_blank" rel="noopener noreferrer">
        Download CV <Download />
      </a>
    </header>
  );
}
function Artwork() {
  return (
    <div className="art" aria-hidden="true">
      <div className="orb" />
      <div className="editor">
        <b>● ● ●　　portfolio.ts</b>
        <pre>
          <em>const</em> pavan = {"{"}
          <br /> city: <i>'Dublin'</i>,<br /> ui: [<i>'React'</i>,{" "}
          <i>'Angular'</i>],
          <br /> api: <i>'Flask'</i>,<br /> data: [<i>'Python'</i>, <i>'SQL'</i>
          ]<br />
          {"}"}
        </pre>
      </div>
      <aside>
        <BriefcaseBusiness />3 yrs<small>at Infosys</small>
      </aside>
      <aside>
        <CircleCheck />
        125+<small>Jira issues resolved</small>
      </aside>
    </div>
  );
}
function Hero({ role, select }) {
  return (
    <>
      <section className="hero wrap">
        <div>
          <strong className="hello">👋　Hello, I’m</strong>
          <h1>
            V. Pavan Kalyan <span>Reddy</span>
          </h1>
          <h2 aria-live="polite">{roles[role][0]}</h2>
          <div className="tabs" role="group" aria-label="Choose career focus">
            {["Frontend", "Full Stack", "Data Analyst"].map((r, i) => (
              <button
                key={r}
                aria-pressed={role === i}
                onClick={() => select(i)}
              >
                {r}
              </button>
            ))}
          </div>
          <p>{roles[role][1]}</p>
          <div className="actions">
            <a className="btn fill" href="#contact">
              Hire Me <ArrowRight />
            </a>
            <a href="#projects" className="btn">
              View Projects <LayoutGrid />
            </a>
          </div>
          <div className="social">
            Find me on <a href={github}>GitHub ↗</a>
            <a href={linkedin}>LinkedIn ↗</a>
          </div>
        </div>
        <Artwork />
      </section>
      <div className="stats wrap">
        {[
          [CodeXml, "3 years", "At Infosys"],
          [CircleCheck, "125+", "Jira issues resolved"],
          [Users, "4", "Booking team members"],
          [GraduationCap, "3.72", "MSc CGPA"],
        ].map(([Icon, n, label]) => (
          <div key={label}>
            <Icon />
            <div>
              {n}
              <small>{label}</small>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
const skillsByRole = [
  [
    [SiTypescript, "TypeScript"],
    [SiReact, "React.js"],
    [SiAngular, "Angular"],
    [SiCss, "Modern CSS"],
    [SiJavascript, "JavaScript"],
    [PanelsTopLeft, "UI/UX"],
  ],
  [
    [SiNodedotjs, "Node.js"],
    [Braces, "RESTful APIs"],
    [SiMongodb, "MongoDB"],
    [SiDocker, "Docker", true],
    [FaAws, "AWS", true],
    [SiGithubactions, "CI/CD", true],
  ],
  [
    [Database, "SQL"],
    [SiPython, "Python"],
    [ChartColumn, "Power BI", true],
    [PiMicrosoftExcelLogo, "Advanced Excel", true],
    [ClipboardCheck, "Data Quality Management"],
    [Presentation, "Data Storytelling"],
  ],
];

function About({ role }) {
  return (
    <section className="band">
      <div className="wrap about">
        <div id="about">
          <h2>About Me</h2>
          <p>
            I’m a Dublin-based developer with an MSc in Information Systems from
            University College Dublin. At Infosys, I built Angular tools for
            support teams. That work got me looking at both sides of a dashboard,
            how people use it and what the data tells them.
          </p>
          <a href="#experience" className="btn small">
            My experience <ArrowRight />
          </a>
        </div>
        <div id="skills">
          <h2>My Skills</h2>
          <div className="skills" aria-live="polite">
            {skillsByRole[role].map(([Icon, label, learning]) => (
              <div key={label}>
                <Icon aria-hidden="true" />
                <div>
                  {label}
                  {learning && <small>Learning</small>}
                </div>
              </div>
            ))}
          </div>
          <details>
            <summary>Learning roadmap</summary>
            {roles.map(([role, , goal]) => (
              <p key={role}>
                <b>{role}</b> - {goal}
              </p>
            ))}
          </details>
        </div>
      </div>
    </section>
  );
}
function Background() {
  return (
    <section id="experience" className="wrap history">
      <div>
        <h2>Experience</h2>
        <h3>Infosys · Hyderabad</h3>
        <small>Oct 2021 – Sep 2024</small>
        <p>
          I progressed from trainee to System Engineer and then Senior System
          Engineer. In one year, I resolved over 125 Jira issues involving
          styling, functionality and usability.
        </p>
        <h3>Survey of India · Internship Trainee</h3>
        <small>Jun – Jul 2019</small>
        <p>
          I worked with GIS software to explore spatial analysis for
          infrastructure planning.
        </p>
      </div>
      <div>
        <h2>Education</h2>
        <h3>MSc in Information Systems</h3>
        <p>
          University College Dublin
          <br />
          Sep 2025 – Aug 2026 · CGPA 3.72
        </p>
        <h3>Civil Engineering</h3>
        <p>
          Vignan Institute of Technology and Sciences
          <br />
          Jul 2017 – Jul 2021
        </p>
      </div>
    </section>
  );
}
function Contact() {
  return (
    <footer className="band" id="contact">
      <div className="wrap">
        <div className="contact">
          <h2>
            <Mail /> Let’s work together
          </h2>
          <a href={"mailto:" + email}>{email}</a>
          <span>
            <MapPin /> Dublin, Ireland
          </span>
          <a className="btn fill" href={"mailto:" + email}>
            Get in touch <Send />
          </a>
        </div>
        <div className="bottom">
          <Brand /> © {new Date().getFullYear()}
          <a href="#home">
            Back to top <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
function App() {
  const [role, select] = useState(0);
  return (
    <div id="home" data-profile={["frontend", "full-stack", "analyst"][role]}>
      <Header />
      <main>
        <Hero role={role} select={select} />
        <About role={role} />
        <Projects role={role} />
        <Background />
      </main>
      <Contact />
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App />);
