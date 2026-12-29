import { typearena } from './content.js'
import Article from './Article.jsx'
import Race from './Race.jsx'

export default function TypeArena() {
  return (
    <Article id="typearena" project="TypeArena" title={typearena.title} lead={typearena.lead}>
      <img className="picture" src="/shots/typearena.webp" alt="TypeArena home page with Practice and Battle buttons" loading="lazy" />
      <div className="pair">
        <Race />
        <figure>
          <img className="picture" src="/shots/practice.webp" alt="TypeArena practice mode with a timer and a block of words" loading="lazy" />
          <figcaption>Practice mode, for when your friends are busy.</figcaption>
        </figure>
      </div>
      <p className="end"><a className="button" href={typearena.live} target="_blank" rel="noreferrer">Open TypeArena</a> <a className="button plain" href={typearena.code} target="_blank" rel="noreferrer" aria-label="View the code of TypeArena on GitHub">View code</a> <span>Made with {typearena.stack}</span></p>
    </Article>
  )
}
