import { useState } from 'react'
import { tied } from './content.js'
import Article from './Article.jsx'

// "https://www.github.com/me" -> "github.com"
function siteName(text) {
  try {
    const { hostname } = new URL(/^https?:\/\//i.test(text) ? text : `https://${text}`)
    return hostname.includes('.') ? hostname.replace(/^www\./, '') : ''
  } catch {
    return ''
  }
}

function LinkPage() {
  const [name, setName] = useState('Asha')
  const [address, setAddress] = useState('')
  const [links, setLinks] = useState([{ site: 'github.com', opened: false }, { site: 'linkedin.com', opened: false }])
  const [message, setMessage] = useState('')

  function add(event) {
    event.preventDefault()
    const site = siteName(address.trim())
    if (!site) return setMessage('That doesn\'t look like a link. Try something like youtube.com')
    if (links.some((link) => link.site === site)) return setMessage(`${site} is already on the page.`)
    if (links.length === 5) return setMessage('Five is enough for this small page. The real one is on Tied.')
    setLinks([...links, { site, opened: false }])
    setAddress('')
    setMessage(`Tied: ${site} is on the page.`)
  }

  function open({ site, opened }) {
    setLinks(links.map((link) => (link.site === site ? { ...link, opened: true } : link)))
    setMessage(opened ? 'You again! Still one click: a visitor counts once a day.' : `One click for ${site}. Now press it again.`)
  }

  return (
    <div className="box">
      <h3>Try it: tie some links together</h3>
      <form onSubmit={add}>
        <label htmlFor="tied-name">Name on the page</label>
        <input id="tied-name" value={name} maxLength="30" autoComplete="off" onChange={(event) => setName(event.target.value)} />
        <label htmlFor="tied-link">Add a link</label>
        <div className="inline">
          <input id="tied-link" value={address} maxLength="100" autoComplete="off" autoCapitalize="none" placeholder="youtube.com" onChange={(event) => setAddress(event.target.value)} />
          <button className="button">Add</button>
        </div>
      </form>
      <div className="tied-page">
        <h4>{name.trim() || 'Your name'}</h4>
        {links.map((link) => (
          <button key={link.site} type="button" className="button" onClick={() => open(link)}>
            {link.site} <span>{link.opened ? '1 click' : '0 clicks'}</span>
          </button>
        ))}
      </div>
      <p role="status">{message || 'Press a link to visit as a stranger would.'}</p>
      <p className="small">A small imitation. Nothing is saved.</p>
    </div>
  )
}

export default function Tied() {
  return (
    <Article id="tied" project="Tied" title={tied.title} lead={tied.lead}>
      <img className="picture" src="/shots/tied.webp" alt="Tied home page, with an example profile on a phone: a name and a list of links" loading="lazy" />
      <div className="pair">
        <div>
          <h3>Three things it gets right</h3>
          <dl className="rules">
            {tied.rules.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}
          </dl>
        </div>
        <LinkPage />
      </div>
      <p className="end"><a className="button" href={tied.live} target="_blank" rel="noreferrer">Open Tied</a> <a className="button plain" href={tied.code} target="_blank" rel="noreferrer" aria-label="View the code of Tied on GitHub">View code</a> <span>Made with {tied.stack}</span></p>
    </Article>
  )
}
