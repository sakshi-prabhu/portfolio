import { useState } from 'react'
import { orbit } from './content.js'
import { readPlan } from './readPlan.js'
import Article from './Article.jsx'

function Assistant() {
  const [text, setText] = useState('dinner with Asha on Friday at 8')
  const [card, setCard] = useState(null)
  const [message, setMessage] = useState('')

  function ask(event) {
    event.preventDefault()
    const plan = readPlan(text)
    setCard(plan)
    setMessage(plan ? '' : 'Tell me what it is, and I\'ll make a card.')
  }

  function answer(reply) {
    setCard(null)
    setMessage(reply)
  }

  return (
    <div className="box">
      <h3>Try it: tell Orbit a plan</h3>
      <form onSubmit={ask}>
        <label htmlFor="plan">Write it the way you'd say it</label>
        <div className="inline">
          <input id="plan" value={text} maxLength="80" autoComplete="off" onChange={(event) => setText(event.target.value)} />
          <button className="button">Ask</button>
        </div>
      </form>
      <div role="status">
        {message && <p>{message}</p>}
        {card && (
          <div className="card">
            <p><b>{card.title}</b><br />{card.kind}, {card.when === 'Any time' ? 'any time' : card.when}</p>
            <div className="inline">
              <button type="button" className="button" onClick={() => answer(`Saved: ${card.title}. Well, only here. The real Orbit would ring your phone.`)}>Add</button>
              <button type="button" className="button plain" onClick={() => answer('No problem. Nothing was saved.')}>No thanks</button>
            </div>
          </div>
        )}
      </div>
      <p className="small">A small imitation. The real Orbit uses an AI model.</p>
    </div>
  )
}

export default function Orbit() {
  return (
    <Article id="orbit" project="Orbit" title={orbit.title} lead={orbit.lead}>
      <img className="picture" src="/shots/orbit-large.webp" alt="Orbit home page: your whole day in one place, with a day drawn as a circle" loading="lazy" />
      <div className="pair">
        <div>
          <h3>Three rules it follows</h3>
          <dl className="rules">
            {orbit.rules.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}
          </dl>
        </div>
        <Assistant />
      </div>
      <img className="picture" src="/shots/inside.webp" alt="What's inside Orbit: calendar, tasks, reminders, notes and habits" loading="lazy" />
      <p className="end"><a className="button" href={orbit.live} target="_blank" rel="noreferrer">Open Orbit</a> <a className="button plain" href={orbit.code} target="_blank" rel="noreferrer" aria-label="View the code of Orbit on GitHub">View code</a> <span>Made with {orbit.stack}</span></p>
    </Article>
  )
}
