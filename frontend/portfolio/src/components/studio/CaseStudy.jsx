import Image from 'next/image'

export default function CaseStudy({ project }) {
  return (
    <article className="mg-case-study">
      <div className="mg-project-visual">
        <div className="mg-project-bar">
          <span>
            <i />
            <i />
            <i />
          </span>
          <span>{project.title} / Interfaccia reale</span>
          <span aria-hidden="true">↗</span>
        </div>
        <Image
          src={project.image}
          alt={project.imageAlt}
          width={1600}
          height={1000}
          sizes="(max-width: 760px) 100vw, 80vw"
        />
      </div>
      <div className="mg-project-heading">
        <div>
          <p className="mg-label">{project.category}</p>
          <h3>{project.title}</h3>
        </div>
        <div>
          <h4>{project.summary}</h4>
          <p>{project.description}</p>
          <div className="mg-project-links">
            <a
              className="mg-text-link"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Esplora il progetto <span aria-hidden="true">↗</span>
              <span className="mg-sr-only"> (nuova scheda)</span>
            </a>
            <a
              className="mg-text-link"
              href={project.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Leggi il codice <span aria-hidden="true">↗</span>
              <span className="mg-sr-only"> (nuova scheda)</span>
            </a>
          </div>
        </div>
      </div>
      <dl className="mg-project-decisions">
        {[
          ['Il problema', project.problem],
          ['La scelta di design', project.design],
          ['La soluzione tecnica', project.technical],
        ].map(([label, text]) => (
          <div key={label}>
            <dt className="mg-label">{label}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    </article>
  )
}
