import { person } from './content.js'
import Cover from './Cover.jsx'
import Links from './Links.jsx'
import { Hello } from './Short.jsx'

export default function App() {
  return (
    <>
      <Cover />
      <main>
        <Hello />
      </main>
      <footer>
        <b>{person.name}</b>
        <Links />
        <a href="#cover">Back to the cover</a>
      </footer>
    </>
  )
}
