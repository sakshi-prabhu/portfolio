import { person } from './content.js'

export default function Links() {
  return (
    <span className="links">
      {person.links.map(([name, url]) => <a key={name} href={url}>{name}</a>)}
    </span>
  )
}
