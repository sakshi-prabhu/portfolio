import { useEffect, useRef, useState } from 'react'
import { typearena } from './content.js'

const SECONDS = 20

function newText() {
  const words = []
  while (words.length < 60) {
    const word = typearena.words[Math.floor(Math.random() * typearena.words.length)]
    if (word !== words.at(-1)) words.push(word)
  }
  return words.join(' ')
}

export default function Race() {
  const [text, setText] = useState(newText)
  const [typed, setTyped] = useState('')
  const [left, setLeft] = useState(SECONDS)
  const [state, setState] = useState('ready')
  const [best, setBest] = useState(0)
  const input = useRef(null)
  const right = [...typed].filter((letter, i) => letter === text[i]).length
  const speed = Math.round((right / 5) * (60 / SECONDS))

  useEffect(() => {
    if (state !== 'racing') return
    const end = Date.now() + SECONDS * 1000
    const timer = setInterval(() => {
      const seconds = Math.max(0, Math.ceil((end - Date.now()) / 1000))
      setLeft(seconds)
      if (seconds === 0) setState('done')
    }, 200)
    return () => clearInterval(timer)
  }, [state])

  useEffect(() => {
    if (state === 'done') setBest((old) => Math.max(old, speed))
  }, [state, speed])

  function type(event) {
    if (state === 'done') return
    if (state === 'ready') setState('racing')
    setTyped(event.target.value.slice(0, text.length))
  }

  function again() {
    setText(newText())
    setTyped('')
    setLeft(SECONDS)
    setState('ready')
    input.current.focus()
  }

  // Show the line being typed and the ones after it.
  const from = Math.max(0, text.lastIndexOf(' ', Math.max(0, typed.length - 30)) + 1)

  return (
    <div className="box race">
      <div className="race-top">
        <h3>Your turn: a 20-second race</h3>
        <strong className="count" aria-label={`${left} seconds left`}>{left}</strong>
      </div>
      <p className="track" aria-hidden="true">
        {[...text.slice(from, from + 130)].map((letter, i) => {
          const at = from + i
          const look = at < typed.length ? (typed[at] === letter ? 'hit' : 'miss') : at === typed.length ? 'next' : ''
          return <span key={at} className={look}>{letter}</span>
        })}
      </p>
      <label htmlFor="race">{state === 'ready' ? 'The clock starts with your first letter' : 'Keep going, don\'t look back'}</label>
      <input
        id="race" ref={input} value={typed} onChange={type} readOnly={state === 'done'}
        onPaste={(event) => event.preventDefault()} autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck="false"
        aria-describedby="race-words"
      />
      <span id="race-words" className="sr-only">Words to type: {text.slice(0, 200)}</span>
      <div role="status">
        {state === 'done' && (
          <p className="result">
            <b>{speed}</b> words a minute, with {typed.length ? Math.round((right / typed.length) * 100) : 0}% of letters right.
            {speed >= best && speed > 0 ? ' Your best so far.' : ` Your best is ${best}.`}
          </p>
        )}
      </div>
      {state === 'done' && <button type="button" className="button" onClick={again}>Race again</button>}
    </div>
  )
}
