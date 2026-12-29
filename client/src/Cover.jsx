import { articles, cover, person } from './content.js'
import Links from './Links.jsx'

export default function Cover() {
  return (
    <>
      <header id="cover" className="cover">
        <h1 aria-label={person.name}>{person.first}</h1>
        <p className="issue"><span>{person.issue}</span><span>{person.line}</span><Links /></p>
        <div className="feature">
          <div className="shots">
            {cover.shots.map(([src, alt]) => <img key={src} src={src} alt={alt} />)}
          </div>
          <div>
            <p className="headline">{cover.headline}</p>
            <p>{cover.text}</p>
          </div>
        </div>
        <ul className="contents">
          {articles.map(({ id, name, about }) => <li key={id}><a href={`#${id}`}><b>{name}</b>{about}</a></li>)}
        </ul>
      </header>
      <nav className="bar" aria-label="Articles">
        <a className="brand" href="#cover">{person.name}</a>
        {articles.map(({ id, name }) => <a key={id} href={`#${id}`}>{name}</a>)}
      </nav>
    </>
  )
}
