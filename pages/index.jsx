import { useEffect, useRef } from "react";
import Network from "../components/Network";
import Head from "next/head";
import data from "../resources/data.yml";
import styles from "./index.module.css";

const email = "asiglesias478@gmail.com";

function TypedName() {
  const first = "Alex";
  const last = "Sánchez";

  function letters(word, start) {
    return Array.from(word, (letter, index) => (
      <span key={index} style={{ "--step": start + index }}>{letter}</span>
    ));
  }

  return (
    <h1 aria-label={first + " " + last}>
      <span aria-hidden="true" className={styles.typing}>
        {letters(first, 0)}<br />
        {letters(last, first.length)}
        <span className={styles.cursor} style={{ "--step": first.length + last.length }}>_</span>
      </span>
    </h1>
  );
}

function Arrow() {
  return (
    <svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 20 20" className={styles.arrow}>
      <path d="M4 16 16 4M5 4h11v11" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export default function HomePage({ experience, projects, skills }) {
  const page = useRef(null);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add(styles.revealed);
        observer.unobserve(entry.target);
      }
    });
    page.current.querySelectorAll("section, footer").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={page} className={styles.page} id="top">
      <Head>
        <title>Alex Sánchez Iglesias — Software Engineer</title>
        <meta name="description" content="Backend engineering, projects and experience of Alex Sánchez Iglesias." />
      </Head>
      <header>
        <a href="#top" aria-label="Alex Sánchez Iglesias" className={styles.logo}><span>&gt;_</span> dev4l3x</a>
        <nav aria-label="Portfolio">
          <a href="#projects">projects</a>
          <a href="#experience">experience</a>
          <a href="#contact">contact</a>
        </nav>
      </header>
      <main>
        <div className={styles.hero}>
          <div>
            <small><i /> AI-assisted software engineer</small>
            <TypedName />
            <p>I build backend systems, from a book notes API to high-traffic services for Zara.</p>
            <a className={styles.button} href="#projects">View projects ↓</a>
            <a className={styles.github} href="https://github.com/dev4l3x">GitHub <Arrow /></a>
          </div>
          <div className={styles.scope}>
            <Network className={styles.art} />
            <span aria-hidden="true">FIG. 01 // NETWORK</span>
          </div>
        </div>
        <section id="projects">
          <h2><small>01 //</small> Projects</h2>
          <div className={styles.repositories}>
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
          </div>
        </section>
        <section id="experience">
          <h2><small>02 //</small> Experience</h2>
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
          <h2><small>03 //</small> Skills</h2>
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
