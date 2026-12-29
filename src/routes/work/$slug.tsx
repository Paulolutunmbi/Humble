import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { External } from "@/components/layout";
import { Screenshot } from "@/components/picture";
import { leadProjects } from "@/data/projects";
import { reveal } from "@/reveal";
import { seo } from "@/seo";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const index = leadProjects.findIndex((p) => p.slug === params.slug);
    const project = leadProjects[index];
    const next = leadProjects[(index + 1) % leadProjects.length];
    if (!project || !next) throw notFound();
    return { project, next: { slug: next.slug, name: next.name } };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { slug, name, summary } = loaderData.project;
    return seo({
      title: `${name}, a case study | Paul Olutunmbi`,
      description: summary,
      path: `/work/${slug}`,
      image: `/og/${slug}.png`,
      imageAlt: `${name}, a project by Paul Olutunmbi`,
    });
  },
  component: CaseStudy,
});

function CaseStudy() {
  const { project, next } = Route.useLoaderData();

  return (
    <article className="case">
      <header className="wrap case-header">
        <h1>{project.name}</h1>
        <p className="lede">{project.summary}</p>
        <dl className="facts">
          <div>
            <dt>Role</dt>
            <dd>Solo project</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{project.status}</dd>
          </div>
          <div>
            <dt>Links</dt>
            <dd className="inline-links">
              <External href={project.liveUrl}>Live site</External>
              <External href={project.codeUrl}>Code</External>
            </dd>
          </div>
        </dl>
      </header>

      <div className="wrap">
        <Screenshot
          name={project.image}
          alt={project.imageAlt}
          sizes="(max-width: 1280px) 92vw, 1180px"
          priority
          transitionName={`shot-${project.slug}`}
        />
      </div>

      <section ref={reveal} className="wrap split">
        <h2>Why I built it</h2>
        <p className="lede">{project.why}</p>
      </section>

      <section ref={reveal} className="wrap split">
        <h2>What I built</h2>
        <div className="stack">
          {project.built.map(({ title, text }) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      {project.flow && (
        <section ref={reveal} className="wrap split">
          <h2>{project.flow.label}</h2>
          <ol className="flow">
            {project.flow.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
      )}

      {project.pendingShots && (
        <section ref={reveal} className="wrap split">
          <h2>Inside the app</h2>
          <div className="pending-grid">
            {project.pendingShots.map((shot) => (
              <div key={shot} className="pending">
                <p>Screenshot coming soon</p>
                <p>{shot}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section ref={reveal} className="wrap split">
        <h2>Stack</h2>
        <dl className="rows">
          {project.stack.map(({ area, items }) => (
            <div key={area}>
              <dt>{area}</dt>
              <dd>{items}</dd>
            </div>
          ))}
        </dl>
      </section>

      {project.limits && (
        <section ref={reveal} className="wrap split">
          <h2>Limits</h2>
          <div className="stack">
            {project.limits.map((limit) => (
              <p key={limit}>{limit}</p>
            ))}
          </div>
        </section>
      )}

      {project.closing && (
        <section ref={reveal} className="wrap split">
          <h2>What it gave me</h2>
          <p>{project.closing}</p>
        </section>
      )}

      <nav className="wrap case-nav" aria-label="Case studies">
        <Link to="/" hash="work">
          All work
        </Link>
        <Link to="/work/$slug" params={{ slug: next.slug }}>
          Next: {next.name}
        </Link>
      </nav>
    </article>
  );
}
