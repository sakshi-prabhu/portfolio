import { useState } from 'react'
import { api } from './api.js'
import { person } from './content.js'
import Article from './Article.jsx'

const MAX = 280

export default function Letters() {
  const [message, setMessage] = useState('')
  const [state, setState] = useState({ step: 'writing' })

  async function send(event) {
    event.preventDefault()
    const letter = Object.fromEntries(new FormData(event.currentTarget))
    setState({ step: 'sending' })
    try {
      await api('notes', letter)
      setMessage('')
      setState({ step: 'sent' })
    } catch (err) {
      setState({ step: 'writing', error: err.message })
    }
  }

  return (
    <Article id="letters" title="Letters" lead="A simple hello is enough.">
      <div className="pair">
      <div className="box">
        <h3>Write to me</h3>
        {state.step === 'sent' ? (
          <div className="sent" role="status">
            <p>Got it, thank you!</p>
            <button type="button" className="button" onClick={() => setState({ step: 'writing' })}>Write another</button>
          </div>
        ) : (
          <form onSubmit={send}>
            <label htmlFor="note-name">Your name</label>
            <input id="note-name" name="name" required maxLength="40" autoComplete="name" />
            <label htmlFor="note-email">Email, if you want a reply</label>
            <input id="note-email" name="email" type="email" maxLength="120" autoComplete="email" />
            <label htmlFor="note-message">Message</label>
            <textarea
              id="note-message" name="message" rows="4" required maxLength={MAX}
              value={message} onChange={(event) => setMessage(event.target.value)}
              aria-describedby="note-left"
            />
            <p id="note-left" className="left">{MAX - message.length} characters left</p>
            <div className="trap" aria-hidden="true">
              <label htmlFor="note-website">Leave this empty</label>
              <input id="note-website" name="website" tabIndex="-1" autoComplete="off" />
            </div>
            {state.error && <p className="error" role="alert">{state.error}</p>}
            <button className="button" disabled={state.step === 'sending'}>
              {state.step === 'sending' ? 'Sending' : 'Send letter'}
            </button>
          </form>
        )}
      </div>
      <div>
        <h3>Prefer email?</h3>
        <p className="mail"><a href={`mailto:${person.email}`}>{person.email}</a></p>
      </div>
      </div>
    </Article>
  )
}
