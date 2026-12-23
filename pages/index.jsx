import { useEffect, useRef } from "react";
import Head from "next/head";
import data from "../resources/data.yml";
import styles from "./index.module.css";

const email = "asiglesias478@gmail.com";

function Arrow() {
  return (
    <svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 20 20" className={styles.arrow}>
      <path d="M4 16 16 4M5 4h11v11" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function Sculpture() {
  const art = useRef(null);

  useEffect(() => {
    const element = art.current;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");

    function followPointer(event) {
      if (event.pointerType !== "mouse" || !motion.matches) return;
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;
      element.style.setProperty("--pitch", `${-32 * y}deg`);
      element.style.setProperty("--yaw", `${40 * x}deg`);
    }

    function reset() {
      element.style.removeProperty("--pitch");
      element.style.removeProperty("--yaw");
    }

    window.addEventListener("pointermove", followPointer);
    document.documentElement.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
    return () => {
      window.removeEventListener("pointermove", followPointer);
      document.documentElement.removeEventListener("pointerleave", reset);
      window.removeEventListener("blur", reset);
    };
  }, []);

  return (
    <svg ref={art} className={styles.art} viewBox="-250 -250 500 500" aria-hidden="true"
      fill="none" stroke="currentColor" strokeWidth="1.6">
      <g transform="rotate(-32)">
        {Array.from({ length: 92 }, (_, i) => {
          const t = (i * Math.PI * 2) / 92;
          const x = 138 * Math.cos(t);
          const y = 98 * Math.sin(t);
          return (
            <ellipse key={i} cx={x} cy={y} rx="91" ry="49"
              transform={`rotate(${i * 360 / 92 + 35 * Math.sin(3 * t)} ${x} ${y})`} />
          );
        })}
      </g>
    </svg>
  );
}

export default function HomePage({ experience, projects, skills }) {
  return (
    <div className={styles.page} id="top">
      <Head>
        <title>Alex Sánchez Iglesias — Software Engineer</title>
        <meta name="description" content="Backend engineering, projects and experience of Alex Sánchez Iglesias." />
      </Head>
      <header>
        <a href="#top" aria-label="Alex Sánchez Iglesias" className={styles.logo}>as<span>.</span></a>
        <nav aria-label="Portfolio">
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact ↓</a>
        </nav>
      </header>
      <main>
        <div className={styles.hero}>
          <div>
            <small><i /> Software engineer</small>
            <h1>Alex<br />Sánchez<span>.</span></h1>
            <p>I build backend systems, from a book notes API to high-traffic services for Zara.</p>
            <a className={styles.button} href="#projects">Explore my work ↓</a>
          </div>
          <Sculpture />
        </div>
        <section id="projects">
          <h2><small>01 /</small> Selected projects</h2>
          {projects.map(project => (
            <a className={styles.project} href={project.url} key={project.url}>
              <h3>{project.title}</h3>
              <div>
                <p>{project.description}</p>
                <ul>{project.techs.map(tech => <li key={tech}>{tech}</li>)}</ul>
              </div>
              <b aria-hidden="true"><Arrow /></b>
            </a>
          ))}
        </section>
        <section id="experience">
          <h2><small>02 /</small> Experience</h2>
          {experience.map(job => (
            <details key={job.place}>
              <summary>
                <strong>{job.place}</strong>
                <span>{job.title}</span>
                <time>{job.year}</time>
              </summary>
              <p>{job.description}</p>
            </details>
          ))}
        </section>
        <section id="skill">
          <h2><small>03 /</small> Skills</h2>
          {skills.map(group => (
            <div className={styles.group} key={group.title}>
              <small>{group.title}</small>
              <ul>{group.techs.map(tech => <li key={tech}>{tech}</li>)}</ul>
            </div>
          ))}
        </section>
      </main>
      <footer id="contact">
        <h2>Get in touch<span>.</span></h2>
        <a href={`mailto:${email}`}>{email} <Arrow /></a>
        <nav aria-label="Contact">
          <a href="https://github.com/dev4l3x">GitHub <Arrow /></a>
          <a href="https://es.linkedin.com/in/alex-s%C3%A1nchez-iglesias-56a19b195">LinkedIn <Arrow /></a>
          <a href="tel:+34722273009">Phone <Arrow /></a>
          <a href="#top">Top ↑</a>
        </nav>
      </footer>
    </div>
  );
}

export function getStaticProps() {
  return {
    props: {
      projects: [...data.projects].reverse(),
      experience: [...data.experience].reverse(),
      skills: data.skills,
    },
  };
}
