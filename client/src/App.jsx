import { person } from './content.js'
import Cover from './Cover.jsx'
import Links from './Links.jsx'
import Orbit from './Orbit.jsx'
import { Hello } from './Short.jsx'

export default function App() {
  return (
    <>
      <Cover />
      <main>
        <Hello />
        <Orbit />
      </main>
      <footer>
        <b>{person.name}</b>
        <Links />
        <a href="#cover">Back to the cover</a>
      </footer>
    </>
  )
}
