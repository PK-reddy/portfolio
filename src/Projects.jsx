import React, { useState } from "react";
import { ArrowRight, ArrowUpRight, BriefcaseBusiness } from "lucide-react";
import { github, projects } from "./data";
export default function Projects({ role }) {
  const [all, show] = useState(false);
  const ranked = [...projects].sort(
    (a, b) => Number(b[3] === role) - Number(a[3] === role),
  );
  const featured = [ranked[0], ...projects.filter((p) => p !== ranked[0])];
  return (
    <section id="projects" className="wrap">
      <div className="heading">
        <h2>Featured Projects</h2>
        <button aria-expanded={all} onClick={() => show(!all)}>
          {all ? "Show fewer" : "View all projects"} <ArrowRight />
        </button>
      </div>
      <div className="cards">
        {featured
          .slice(0, all ? undefined : 4)
          .map(([name, tech, copy, , repo, label]) => (
            <article key={name}>
              <div
                className={"cover c" + projects.findIndex((p) => p[0] === name)}
                aria-hidden="true"
              >
                <div>
                  <b>● ● ●　　 {name}</b>
                  <div className="mock">
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
              </div>
              <h3>{name}</h3>
              <small>{tech}</small>
              <p>{copy}</p>
              {repo ? (
                <a
                  href={github + "/" + repo}
                  aria-label={"View " + name + " on GitHub"}
                >
                  View on GitHub <ArrowUpRight />
                </a>
              ) : (
                <a href="#experience">
                  {label} <BriefcaseBusiness />
                </a>
              )}
            </article>
          ))}
      </div>
    </section>
  );
}
