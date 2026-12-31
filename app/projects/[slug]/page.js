import Link from 'next/link';
import { notFound } from 'next/navigation';
import projects, { sortedProjects, getProject } from '../../../content/projects';
import Figure from '../../../components/Figure';
import Section from '../../../components/Section';
import Separated from '../../../components/Separated';
import { Inline } from '../../../components/RichText';
import Fold from '../../../components/Fold';
import { slugify } from '../../../components/slug';

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: project.title, description: project.headline };
}

// A heading starts a group; the figures, tables and notes that follow belong to it.
function groupSections(sections) {
  const groups = [];
  for (const section of sections) {
    if (section.heading || groups.length === 0) groups.push({ title: section.heading || '', sections: [] });
    groups[groups.length - 1].sections.push(section);
  }
  return groups;
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = sortedProjects.findIndex((p) => p.slug === slug);
  const prev = sortedProjects[index - 1];
  const next = sortedProjects[index + 1];
  const { demo, code, demoLabel } = project.links || {};

  return (
    <article className="wrap case">
      <Link className="back" href="/#work">
        All work
      </Link>

      <header className="project-head">
        <h1>{project.title}</h1>
        <p className="label-meta">
          <Separated items={[project.year, project.stack.join(', ')]} />
        </p>
        <p className="lead">{project.headline}</p>
        {project.summary && <p className="project-summary">{project.summary}</p>}
        {(demo || code) && (
          <div className="project-links">
            {demo && (
              <a className="button" href={demo}>
                {demoLabel || 'View demo'}
              </a>
            )}
            {code && (
              <a className="button" href={code}>
                View code
              </a>
            )}
          </div>
        )}
      </header>

      <aside className="brief" aria-label="In brief">
        {project.impact?.length > 0 && (
          <div className="brief-results">
            <h2>In brief</h2>
            <ul>
              {project.impact.map((line, i) => (
                <li key={i}>
                  <Inline text={line} />
                </li>
              ))}
            </ul>
          </div>
        )}
        <dl className="brief-meta">
          <div>
            <dt>Tools</dt>
            <dd>{project.stack.join(', ')}</dd>
          </div>
          <div className="brief-toc">
            <dt>On this page</dt>
            <dd>
              <ol>
                {project.sections.filter((x) => x.heading).map((x) => (
                  <li key={x.heading}>
                    <a href={`#${slugify(x.heading)}`}>{x.heading}</a>
                  </li>
                ))}
              </ol>
            </dd>
          </div>
        </dl>
      </aside>

      <Figure figure={project.cover} />

      {groupSections(project.sections).map((group, g) =>
        // The first two groups stay open on phones; the rest fold under their heading.
        g < 2 || !group.title ? (
          <div key={g}>
            {group.sections.map((section, i) => (
              <Section key={i} section={section} />
            ))}
          </div>
        ) : (
          <Fold key={g} title={group.title}>
            {group.sections.map((section, i) => (
              <Section key={i} section={section} />
            ))}
          </Fold>
        ),
      )}

      <nav className="project-pager" aria-label="More projects">
        {prev ? (
          <Link href={`/projects/${prev.slug}/`}>
            <p className="eyebrow">Previous</p>
            <span className="name">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link className="next" href={`/projects/${next.slug}/`}>
            <p className="eyebrow">Next</p>
            <span className="name">{next.title}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
