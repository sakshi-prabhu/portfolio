export default function Article({ id, project, title, lead, children }) {
  return (
    <article id={id} aria-labelledby={`${id}-title`}>
      <div>
        {project && <p className="project">{project}</p>}
        <h2 id={`${id}-title`}>{title}</h2>
      </div>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </article>
  )
}
