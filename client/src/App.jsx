import { person } from './content.js'
import Cover from './Cover.jsx'
import Links from './Links.jsx'

export default function App() {
  return (
    <>
      <Cover />
      <main>
      </main>
      <footer>
        <b>{person.name}</b>
        <Links />
        <a href="#cover">Back to the cover</a>
      </footer>
    </>
  )
}
