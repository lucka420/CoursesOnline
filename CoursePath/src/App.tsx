import { useRef, useState, type FormEvent } from 'react'
import './App.css'

function App() {
  const [idea, setIdea] = useState('')
  const [hasError, setHasError] = useState(false)
  const ideaInput = useRef<HTMLTextAreaElement>(null)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!idea.trim()) {
      setHasError(true)
      ideaInput.current?.focus()
      return
    }

    setHasError(false)
  }

  return (
    <main>
      <h1>Nápadník</h1>
      <p>Máte nápad, jak zlepšit výuku? Napište ho sem. Je to anonymní.</p>

      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="idea">Váš nápad</label>
        <textarea
          id="idea"
          ref={ideaInput}
          value={idea}
          onChange={(event) => {
            setIdea(event.target.value)
            if (event.target.value.trim()) setHasError(false)
          }}
          aria-invalid={hasError}
          aria-describedby={hasError ? 'idea-error idea-help' : 'idea-help'}
        />
        {hasError && (
          <p id="idea-error" role="alert">
            ⚠ Napište prosím svůj nápad.
          </p>
        )}
        <p id="idea-help">Nepište prosím jména ani osobní údaje.</p>
        <button type="submit">Odeslat nápad</button>
      </form>
    </main>
  )
}

export default App
