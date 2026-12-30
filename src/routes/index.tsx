import { createFileRoute, Link } from "@tanstack/react-router";

import { External } from "@/components/layout";
import { Photo, Picture, Screenshot } from "@/components/picture";
import { leadProjects, smallerProjects, type Project } from "@/data/projects";
import {
  labs,
  leadership,
  otherWork,
  photos,
  profiles,
  site,
  skills,
  training,
  type Entry,
} from "@/data/site";
import { reveal } from "@/reveal";
import { seo } from "@/seo";

const description =
  "Paul Olutunmbi is a Computer Science undergraduate at LAUTECH who builds full-stack software. See NOMI, Crypto-Vault, Glimpse and more.";

export const Route = createFileRoute("/")({
  head: () => ({
    ...seo({
      title: "Paul Olutunmbi, Computer Science undergraduate and full-stack developer",
      description,
      path: "/",
      image: "/og/home.jpg",
      imageAlt: "Paul Olutunmbi, Computer Science undergraduate at LAUTECH",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: site.name,
          alternateName: [site.fullName, site.handle],
          url: site.url,
          description,
          affiliation: {
            "@type": "CollegeOrUniversity",
            name: "Ladoke Akintola University of Technology",
          },
          sameAs: profiles.map((p) => p.url),
        }),
      },
    ],
  }),
  component: Home,
});

function ProjectLinks({ project }: { project: Project }) {
  return (
    <p className="inline-links">
      <Link to="/work/$slug" params={{ slug: project.slug }} className="primary-link">
        Read the {project.name} case study
      </Link>
      <External href={project.liveUrl}>Live site</External>
      <External href={project.codeUrl}>Code</External>
    </p>
  );
}

function LeadProject({ project }: { project: Project }) {
  return (
    <article ref={reveal} className={`lead lead-${project.slug}`}>
      <Link
        to="/work/$slug"
        params={{ slug: project.slug }}
        className="lead-image"
        aria-label={`${project.name} case study`}
        tabIndex={-1}
      >
        <Screenshot
          name={project.image}
          alt={project.imageAlt}
          sizes={
            project.slug === "nomi"
              ? "(max-width: 1280px) 92vw, 1180px"
              : "(max-width: 860px) 92vw, 690px"
          }
          transitionName={`shot-${project.slug}`}
        />
      </Link>
      <div className="lead-text">
        <h3>{project.name}</h3>
        <p className="lede">{project.summary}</p>
        <p>{project.why}</p>
        <ProjectLinks project={project} />
      </div>
      {project.slug === "nomi" && (
        <dl className="approval">
          <div>
            <dt>Search or read</dt>
            <dd>Runs straight away</dd>
          </div>
          <div>
            <dt>Send, edit or delete</dt>
            <dd>
              Waits for you to <strong>allow, edit or deny</strong>
            </dd>
          </div>
        </dl>
      )}
    </article>
  );
}

function EntryList({ entries }: { entries: Entry[] }) {
  return (
    <div className="entries">
      {entries.map(({ title, meta, text, links, photo }) => (
        <article key={title} className={photo && "with-photo"}>
          <div>
            <h3>{title}</h3>
            {meta && <p className="muted">{meta}</p>}
            <p>{text}</p>
            {links && (
              <p className="inline-links">
                {links.map(({ label, url }) => (
                  <External key={url} href={url}>
                    <span className="sr-only">{title}: </span>
                    {label}
                  </External>
                ))}
              </p>
            )}
          </div>
          {photo && <Photo photo={photo} sizes="(max-width: 860px) 272px, 224px" />}
        </article>
      ))}
    </div>
  );
}

function Home() {
  return (
    <>
      <section className="hero wrap">
        <div className="hero-text">
          <h1>I’m Paul Olutunmbi, a Computer Science undergraduate at LAUTECH.</h1>
          <p className="lede">
            I build full-stack software, and I’m learning the systems underneath it.
          </p>
          <p className="inline-links">
            <a href="#work" className="primary-link">
              See my work
            </a>
            <a href={site.cv} className="button">
              Download CV
            </a>
            {profiles.slice(0, 2).map(({ label, url }) => (
              <External key={label} href={url}>
                {label}
              </External>
            ))}
          </p>
        </div>
        <div className="hero-portrait">
          <Picture
            name="portrait"
            alt="Paul Olutunmbi, arms folded, smiling in front of a flowering hedge"
            widths={[480, 960]}
            width={960}
            height={1200}
            sizes="(max-width: 860px) 272px, 380px"
            priority
          />
        </div>
      </section>

      <section id="work" className="wrap work" aria-labelledby="work-title">
        <h2 id="work-title">Three projects I built on my own</h2>
        {leadProjects.map((project) => (
          <LeadProject key={project.slug} project={project} />
        ))}
      </section>

      <section className="wrap" aria-labelledby="smaller-title">
        <h2 id="smaller-title">Smaller solo projects</h2>
        <div className="smaller">
          {smallerProjects.map((project) => (
            <article key={project.slug} ref={reveal}>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.name} live site (opens in a new tab)`}
                tabIndex={-1}
              >
                <Screenshot
                  name={project.image}
                  alt={project.imageAlt}
                  sizes="(max-width: 860px) 92vw, 380px"
                />
              </a>
              <div>
                <h3>{project.name}</h3>
                <p>{project.summary}</p>
                {project.built.map(({ title, text }) => (
                  <p key={title}>{text}</p>
                ))}
                <p className="muted">{project.stack.map((s) => s.items).join(", ")}</p>
                <p className="inline-links">
                  <External href={project.liveUrl}>
                    <span className="sr-only">{project.name}: </span>Live site
                  </External>
                  <External href={project.codeUrl}>
                    <span className="sr-only">{project.name}: </span>Code
                  </External>
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section ref={reveal} className="wrap split" aria-labelledby="other-title">
        <h2 id="other-title">Team and infrastructure work</h2>
        <EntryList entries={otherWork} />
      </section>

      <section ref={reveal} id="about" className="wrap about" aria-labelledby="about-title">
        <h2 id="about-title">
          I started with what you can see. Now I’m learning what makes it work.
        </h2>
        <div className="prose">
          <p>
            I’m Olutunmbi Paul Oreoluwa. Online I go by Paul Olutunmbi, {site.handle} or sometimes
            just Humble.
          </p>
          <p>
            I began teaching myself Python in late 2024. Around September 2025, development became
            something I took seriously: first complete frontend interfaces, then APIs, databases,
            authentication, media and real-time systems.
          </p>
          <p>
            From there I moved into Web3 and learned how wallets and on-chain rules change who an
            application has to trust. Building NOMI taught me to work with AI, external APIs and
            explicit approval. Now cloud and DevOps are teaching me how software is deployed and
            operated.
          </p>
          <p>
            I want to become an engineer who understands the infrastructure beneath an application,
            not only the interface on top.
          </p>
          <p>
            I’m also exploring an idea for a multi-chain wallet analyzer that uses AI to explain
            transaction history and activity. It’s an idea, not something I’ve built.
          </p>
        </div>
      </section>

      <section ref={reveal} className="wrap split" aria-labelledby="education-title">
        <h2 id="education-title">Education</h2>
        <div>
          <h3>B.Sc. Computer Science</h3>
          <p>
            Ladoke Akintola University of Technology (LAUTECH), Nigeria
            <br />
            Faculty of Computing and Informatics
          </p>
          <p className="muted">Expected 2028</p>
        </div>
      </section>

      <section
        ref={reveal}
        id="experience"
        className="wrap split"
        aria-labelledby="experience-title"
      >
        <h2 id="experience-title">Experience</h2>
        <div className="with-photo">
          <div className="stack">
            <h3>SIWES Intern, IT / Software &amp; DevOps</h3>
            <p className="muted">Ibadan Digital Academy, Ibadan. July to October 2026.</p>
            <p>
              A three-month industrial training placement covering software development, Linux and
              cloud and DevOps fundamentals. I worked through labs in Git, Docker, Terraform,
              Ansible, Kubernetes, Azure and AWS, then completed a capstone deploying a
              containerised application on Kubernetes.
            </p>
            <p>
              I also did frontend work on the company’s website, and supported students in frontend
              development classes and introductory Python.
            </p>
            <p>I finished with the IDA Foundation Certificate in DevOps.</p>
          </div>
          <Photo photo={photos.siwes} sizes="(max-width: 860px) 272px, 224px" />
        </div>
      </section>

      <section ref={reveal} className="wrap split" aria-labelledby="labs-title">
        <h2 id="labs-title">Learning labs</h2>
        <EntryList entries={labs} />
      </section>

      <section ref={reveal} className="wrap split" aria-labelledby="leadership-title">
        <h2 id="leadership-title">Leadership and service</h2>
        <div>
          <Photo photo={photos.acoms} sizes="(max-width: 860px) 92vw, 745px" />
          <ul className="records">
            {leadership.map(({ role, where, when }) => (
              <li key={role}>
                <h3>{role}</h3>
                <p>{where}</p>
                {when && <p className="muted">{when}</p>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section ref={reveal} className="wrap split" aria-labelledby="training-title">
        <h2 id="training-title">Training and certificates</h2>
        <div>
          <ul className="records">
            {training.map(({ title, where, when }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{where}</p>
                {when && <p className="muted">{when}</p>}
              </li>
            ))}
          </ul>
          <p className="records-link">
            <External href={site.certificates}>See my certificates</External>
          </p>
        </div>
      </section>

      <section ref={reveal} className="wrap split" aria-labelledby="skills-title">
        <h2 id="skills-title">What I work with</h2>
        <div>
          <p>
            I’m strongest in full-stack JavaScript. I’m still building depth in TypeScript, backend
            engineering, cloud architecture, Kubernetes and blockchain infrastructure.
          </p>
          <dl className="rows">
            {skills.map(({ area, items }) => (
              <div key={area}>
                <dt>{area}</dt>
                <dd>{items}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
