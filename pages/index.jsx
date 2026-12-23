import { useState } from "react";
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

// Project evenly spaced points on a sphere. Depth controls brightness and size.
const nodes = Array.from({ length: 154 }, (_, id) => {
  const z = 1 - (2 * id + 1) / 154;
  const radius = 218 * Math.sqrt(1 - z * z);
  const angle = id * Math.PI * (3 - Math.sqrt(5));
  return {
    id,
    x: Math.round(radius * Math.cos(angle)),
    y: Math.round(radius * Math.sin(angle)),
    z,
    hub: id % 9 === 0,
  };
});

const links = nodes.flatMap(a =>
  nodes.slice(a.id + 1).filter(b => {
    const distance = Math.hypot(a.x - b.x, a.y - b.y, 218 * (a.z - b.z));
    return distance < 78 || (a.hub && b.hub && distance < 260);
  }).map(b => ({ a, b }))
);

function Network() {
  const [active, setActive] = useState(null);

  function highlight(event) {
    const svg = event.currentTarget;
    const point = new DOMPoint(event.clientX, event.clientY)
      .matrixTransform(svg.getScreenCTM().inverse());
    let closest = null;
    let distance = 48;
    for (const node of nodes) {
      const d = Math.hypot(node.x - point.x, node.y - point.y);
      if (d < distance) {
        closest = node;
        distance = d;
      }
    }
    setActive(closest);
  }

  const neighbors = new Set();
  for (const { a, b } of links) {
    if (a === active) neighbors.add(b);
    if (b === active) neighbors.add(a);
  }

  return (
    <svg className={styles.art} viewBox="-250 -250 500 500" aria-hidden="true"
      onPointerMove={highlight} onPointerDown={highlight}
      onPointerLeave={() => setActive(null)} onPointerCancel={() => setActive(null)}>
      <defs>
        <radialGradient id="halo">
          <stop stopColor="currentColor" stopOpacity=".6" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g stroke="currentColor">
        {links.map(({ a, b }) => {
          const lit = a === active || b === active;
          return (
            <line key={a.id + "-" + b.id} x1={a.x} y1={a.y} x2={b.x} y2={b.y}
              strokeWidth={lit ? 2 : 1}
              opacity={lit ? 1 : .3 + .1 * (a.z + b.z)} />
          );
        })}
      </g>
      {nodes.map(node => {
        const lit = node === active || neighbors.has(node);
        return (
          <g key={node.id} transform={`translate(${node.x} ${node.y})`}>
            {(lit || node.hub) && <circle r={lit ? 26 : 17} fill="url(#halo)" />}
            <circle r={node.hub ? 4 : 2.4 + node.z}
              fill={lit ? "white" : "currentColor"} opacity={lit ? 1 : .75 + .25 * node.z} />
            {node === active && <circle r="10" stroke="white" fill="none" />}
          </g>
        );
      })}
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
          <Network />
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
