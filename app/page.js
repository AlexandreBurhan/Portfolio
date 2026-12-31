import Link from 'next/link';
import { asset } from '../components/asset';
import site from '../content/site';
import projects, { heroProjects, secondaryProjects } from '../content/projects';
import HeroScene from '../components/HeroScene';
import { DIAGRAMS } from '../components/Figure';
import Separated from '../components/Separated';
import { Inline, Paragraphs } from '../components/RichText';
import ZoomImage from '../components/ZoomImage';

// The picture of a project: its thumb, its cover, or a live diagram.
function Shot({ project, eager }) {
  const thumb = project.thumb || (project.cover?.src ? project.cover : null);
  const Diagram = !thumb && project.cover?.diagram ? DIAGRAMS[project.cover.diagram] : null;
  return (
    <Link className={`shot${Diagram ? ' shot-diagram' : ''}`} href={`/projects/${project.slug}/`} tabIndex={-1} aria-hidden="true">
      {Diagram ? (
        <Diagram />
      ) : (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img src={asset(thumb.src)} alt="" width={thumb.width} height={thumb.height} loading={eager ? undefined : 'lazy'} decoding="async" />
      )}
    </Link>
  );
}

// A project on its own band of colour, with the picture as large as it goes.
function Feature({ project, eager }) {
  return (
    <article className={`feature feature-${project.band}`} aria-labelledby={`row-${project.slug}`}>
      <div className="feature-copy">
        <h3 id={`row-${project.slug}`}>
          <Link href={`/projects/${project.slug}/`}>{project.title}</Link>
        </h3>
        <p className="feature-line">{project.headline}</p>
        <Link className="go" href={`/projects/${project.slug}/`} aria-label={`Read the case: ${project.title}`}>
          Read the case
        </Link>
        <p className="feature-stack">
          <Separated items={project.stack} />
        </p>
      </div>
      <Shot project={project} eager={eager} />
    </article>
  );
}

export default function Home() {
  return (
    <div className="home">
      <section className="hero" aria-labelledby="name">
        <div className="hero-top wrap">
          <div>
            <h1 id="name">
              <span className="hero-name">{site.name}</span>
              <span className="hero-line">
                <Inline text={site.tagline} />
              </span>
            </h1>
            <p className="hero-lead">{site.lead}</p>
            <div className="hero-actions">
              <a className="go" href="#work">
                See my work
              </a>
              {site.cv && (
                <a className="go go-quiet" href={asset(site.cv)}>
                  Download my CV
                </a>
              )}
            </div>
            <p className="hero-facts">
              <Separated items={site.availability} />
            </p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="hero-photo" src={asset(site.photo.src)} alt={site.photo.alt} width="520" height="520" />
        </div>
        <HeroScene />
      </section>

      {site.highlights?.length > 0 && (
        <section className="figures" aria-label="Key figures">
          <ul className="wrap">
            {site.highlights.map((item) => (
              <li key={item.value}>
                <strong>{item.value}</strong>
                <span>{item.text}</span>
                {item.href && (
                  <Link href={item.href} aria-label={`Read the case: ${item.value} ${item.text}`}>
                    Read the case
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section id="work" aria-labelledby="work-heading">
        <h2 className="visually-hidden" id="work-heading">
          Selected work
        </h2>
        <div className="features">
          {heroProjects.filter((p) => p.band).map((project, i) => (
            <Feature key={project.slug} project={project} eager={i === 0} />
          ))}
        </div>

        <div className="wrap more-work">
          <h3 className="big-heading">More tools, same method</h3>
          <div className="tiles">
            {[...heroProjects.filter((p) => !p.band), ...secondaryProjects].map((project) => (
              <article key={project.slug} className="tile" aria-labelledby={`row-${project.slug}`}>
                <Shot project={project} />
                <h4 id={`row-${project.slug}`}>
                  <Link href={`/projects/${project.slug}/`}>{project.title}</Link>
                </h4>
                <p>{project.headline}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {site.career?.roles?.length > 0 && (
        <section className="career" id="experience" aria-labelledby="career-heading">
          <div className="wrap">
            <h2 className="big-heading" id="career-heading">
              {site.career.heading}
            </h2>
            <ol>
              {site.career.roles.map((role) => (
                <li key={`${role.company}-${role.dates}`}>
                  <div>
                    <h3>{role.company}</h3>
                    <p>{role.title}</p>
                    <p className="career-when">
                      <Separated items={[role.dates, role.place]} />
                    </p>
                  </div>
                  <ul>
                    {role.points.map((line, i) => (
                      <li key={i}>
                        <Inline text={line} />
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <section className="statement" aria-labelledby="theme-heading">
        <div className="wrap">
          <h2 className="big-heading" id="theme-heading">
            {site.theme.heading}
          </h2>
          <div className="statement-text">
            <Paragraphs items={site.theme.body} />
          </div>
        </div>
      </section>

      {site.services.length > 0 && (
        <section className="services" id="what-i-do" aria-labelledby="services-heading">
          <div className="wrap">
            <h2 className="big-heading" id="services-heading">
              What I do
            </h2>
            <ul>
              {site.services.map((service) => {
                const linked = (service.projects || []).map((slug) => projects.find((p) => p.slug === slug)).filter(Boolean);
                return (
                  <li key={service.title}>
                    <h3>{service.title}</h3>
                    <p>{service.body}</p>
                    <p className="service-tools">
                      <Separated items={service.tools} />
                    </p>
                    <p className="service-links">
                      {linked.map((project) => (
                        <Link key={project.slug} href={`/projects/${project.slug}/`}>
                          {project.title}
                        </Link>
                      ))}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      <section className="me" aria-labelledby="me-heading">
        <div className="wrap">
          <h2 className="big-heading" id="me-heading">
            Why I build
          </h2>
          <div>
            <Paragraphs items={site.intro} />
          </div>
        </div>
      </section>

      <section className="school" aria-labelledby="cred-heading">
        <div className="wrap">
          <h2 className="big-heading" id="cred-heading">
            Education
          </h2>
          <ul>
            {site.credentials.map((c) => (
              <li key={`${c.title}-${c.year}`}>
                {c.image && (
                  <ZoomImage src={asset(c.image.src)} alt={`Certificate: ${c.title}`} width={c.image.width} height={c.image.height} />
                )}
                <h3>{c.title}</h3>
                <p>
                  <Separated items={[c.issuer, c.year].filter(Boolean)} />
                </p>
                {c.link && <a href={c.link}>View credential</a>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="contact" id="contact" aria-labelledby="contact-heading">
        <div className="wrap">
          <h2 id="contact-heading">{site.contact.heading}</h2>
          <Paragraphs items={site.contact.body} />
          <a className="contact-mail" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <p className="contact-links">
            <a href={site.linkedin}>LinkedIn</a>
            <a href={site.github}>GitHub</a>
            {site.cv && <a href={asset(site.cv)}>CV (PDF)</a>}
          </p>
        </div>
      </section>
    </div>
  );
}
