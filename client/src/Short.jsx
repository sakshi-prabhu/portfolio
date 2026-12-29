import { backstage, hello, toolkit } from './content.js'
import Article from './Article.jsx'

export const Hello = () => (
  <Article id="hello" title={hello.title} lead={hello.lead} />
)

export const Backstage = () => (
  <Article id="backstage" title={backstage.title} lead={backstage.lead}>
    <div className="stories">
      {backstage.stories.map(([app, action, steps]) => (
        <section key={app}>
          <p className="project">{app}</p>
          <h3>{action}</h3>
          <ol>{steps.map((step) => <li key={step}>{step}</li>)}</ol>
        </section>
      ))}
    </div>
  </Article>
)

export const Toolkit = () => (
  <Article id="toolkit" title={toolkit.title}>
    <dl className="toolkit">
      {toolkit.groups.map(([group, skills]) => (
        <div key={group}>
          <dt>{group}</dt>
          <dd><ul>{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul></dd>
        </div>
      ))}
    </dl>
  </Article>
)
