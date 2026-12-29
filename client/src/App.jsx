import { person } from './content.js'
import Cover from './Cover.jsx'
import Letters from './Letters.jsx'
import Links from './Links.jsx'
import Orbit from './Orbit.jsx'
import { Backstage, Hello, Toolkit } from './Short.jsx'
import Tied from './Tied.jsx'
import TypeArena from './TypeArena.jsx'

export default function App() {
  return (
    <>
      <Cover />
      <main>
        <Hello />
        <Orbit />
        <Tied />
        <TypeArena />
        <Backstage />
        <Toolkit />
        <Letters />
      </main>
      <footer>
        <b>{person.name}</b>
        <Links />
        <a href="#cover">Back to the cover</a>
      </footer>
    </>
  )
}
