import { useState, type KeyboardEvent, type ReactNode } from "react";
import { FishPond } from "./components/FishPond";
import { about, profile, projects, roles } from "./data";

function WaterCard({
  pattern,
  label,
  children,
}: {
  pattern: string;
  label: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  const toggle = () => setOpen((value) => !value);
  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggle();
    }
  };

  return (
    <article
      className={`card pattern-${pattern}${open ? " is-open" : ""}`}
      tabIndex={0}
      aria-label={label}
      aria-expanded={open}
      onClick={toggle}
      onKeyDown={onKeyDown}
    >
      <p className="card-label">{label}</p>
      <div className="card-detail">{children}</div>
    </article>
  );
}

export default function App() {
  return (
    <>
      <FishPond />
      <main>
        <header className="hero">
          <div className="pond-stage">
            <div className="sky" />
            <div className="pond-surface">
              <img className="reed reed-left" src="/reeds.svg?v=1" alt="" />
              <img className="reed reed-mid" src="/reeds.svg?v=1" alt="" />
              <img className="reed reed-right" src="/reeds.svg?v=1" alt="" />
              <img className="reed reed-right-mid" src="/reeds.svg?v=1" alt="" />
              <img className="lily lily-a" src="/lily.svg?v=1" alt="" />
              <img className="lily lily-b" src="/lily.svg?v=1" alt="" />
              <img className="lily lily-c" src="/lily.svg?v=1" alt="" />
              <img className="lily lily-d" src="/pad.svg?v=1" alt="" />
              <img className="lily lily-e" src="/lily.svg?v=1" alt="" />
              <img className="lily lily-f" src="/pad.svg?v=1" alt="" />
              <img className="lily lily-g" src="/lily.svg?v=1" alt="" />
              <img className="lily lily-h" src="/pad.svg?v=1" alt="" />
              <img className="lily lily-i" src="/lily.svg?v=1" alt="" />
              <img className="lily lily-j" src="/pad.svg?v=1" alt="" />
              <img className="lily lily-k" src="/lily.svg?v=1" alt="" />
              <img className="lily lily-l" src="/pad.svg?v=1" alt="" />
              <img className="leaf leaf-a" src="/leaf.svg?v=1" alt="" />
              <img className="leaf leaf-b" src="/leaf.svg?v=1" alt="" />
              <img className="leaf leaf-c" src="/leaf.svg?v=1" alt="" />
              <img className="leaf leaf-d" src="/leaf.svg?v=1" alt="" />
              <img className="leaf leaf-e" src="/leaf.svg?v=1" alt="" />
              <img className="leaf leaf-f" src="/leaf.svg?v=1" alt="" />
              <img className="weed weed-a" src="/duckweed.svg?v=1" alt="" />
              <img className="weed weed-b" src="/duckweed.svg?v=1" alt="" />
              <img className="weed weed-c" src="/duckweed.svg?v=1" alt="" />
              <img className="lotus lotus-a" src="/lotus.svg?v=1" alt="" />
              <img className="lotus lotus-b" src="/lotus.svg?v=1" alt="" />
              <img className="lotus lotus-c" src="/lotus.svg?v=1" alt="" />
              <img className="lotus lotus-d" src="/lotus.svg?v=1" alt="" />
              <img className="lotus lotus-e" src="/lotus.svg?v=1" alt="" />
              <img className="lotus lotus-f" src="/lotus.svg?v=1" alt="" />
              <div className="pond-title">
                <h1>{profile.name}</h1>
                <p>software engineer</p>
              </div>
            </div>
          </div>

          <section className="about" aria-labelledby="about-label" data-pond-avoid>
            <ul>
              {about.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <h2 id="about-label">about me</h2>
          </section>
        </header>

        <section className="band" aria-labelledby="projects-label">
          <h2 id="projects-label" data-pond-avoid>
            projects
          </h2>
          <div className="grid">
            {projects.map((project) => (
              <WaterCard
                key={project.title}
                pattern={project.pattern}
                label={project.title}
              >
                <div className="detail-head">
                  <h3>{project.title}</h3>
                  <span>{project.period}</span>
                </div>
                <p>{project.description}</p>
                <p className="stack">{project.stack.join(" · ")}</p>
              </WaterCard>
            ))}
          </div>
        </section>

        <section className="band" aria-labelledby="experience-label">
          <h2 id="experience-label" data-pond-avoid>
            experience
          </h2>
          <div className="grid">
            {roles.map((role) => (
              <WaterCard
                key={role.title + role.company}
                pattern={role.pattern}
                label={role.title}
              >
                <div className="detail-head">
                  <h3>{role.title}</h3>
                  <span>
                    {role.company}
                    <br />
                    {role.period}
                  </span>
                </div>
                <ul>
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </WaterCard>
            ))}
          </div>
        </section>

        <footer data-pond-avoid>
          <p>
            {profile.program}, {profile.focus}. {profile.school}, expected{" "}
            {profile.graduation}.
          </p>
          <p className="links">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={profile.linkedin}>LinkedIn</a>
          </p>
          <p className="credit">
            Koi adapted from{" "}
            <a href="https://github.com/msk1039/nagomi">Nagomi</a> by Mayank
            Kadam, PolyForm Noncommercial.
          </p>
        </footer>
      </main>
    </>
  );
}
