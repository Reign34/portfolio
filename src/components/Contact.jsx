import { useState } from 'react'
import Section from './Section'
import { profile, socials, WEB3FORMS_KEY } from '../content'

const inputStyles =
  'w-full rounded-md border border-line bg-raised px-4 py-3 text-sm text-bright ' +
  'placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none'

export default function Contact() {
  // idle | sending | sent | error
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.target
    const data = new FormData(form)

    // Honeypot.
    if (data.get('botcheck')) return

    // No key set, fall back to the visitor's mail client.
    if (!WEB3FORMS_KEY) {
      const subject = encodeURIComponent(`Portfolio enquiry from ${data.get('name')}`)
      const body = encodeURIComponent(`${data.get('message')}\n\n— ${data.get('name')} (${data.get('email')})`)
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      return
    }

    setStatus('sending')
    setError('')
    data.append('access_key', WEB3FORMS_KEY)
    data.append('subject', `Portfolio message from ${data.get('name')}`)

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      })
      const result = await res.json()

      if (result.success) {
        setStatus('sent')
        form.reset()
      } else {
        setStatus('error')
        setError(result.message || 'Something went wrong, please email me directly.')
      }
    } catch {
      setStatus('error')
      setError('Network error, please email me directly.')
    }
  }

  return (
    <Section id="contact" index="03" title="Get in touch">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <p className="text-lg leading-relaxed text-muted">
            I'm looking for frontend or full-stack work, and I read everything that
            comes in. If you have a role, a project or a question, send it here.
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="mt-8 inline-block font-mono text-base text-accent underline-offset-4 transition-colors hover:text-accent-soft hover:underline"
          >
            {profile.email}
          </a>

          <ul className="mt-8 space-y-3">
            {socials.map((social) => (
              <li key={social.label} className="flex items-baseline gap-3 text-sm">
                <span className="w-20 shrink-0 font-mono text-xs uppercase tracking-widest text-muted/70">
                  {social.label}
                </span>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted transition-colors hover:text-accent"
                >
                  {social.handle}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="checkbox"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden
          />

          <div>
            <label htmlFor="name" className="mb-2 block text-sm text-muted">
              Name
            </label>
            <input id="name" name="name" type="text" required placeholder="Ada Lovelace" className={inputStyles} />
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm text-muted">
              Email
            </label>
            <input id="email" name="email" type="email" required placeholder="ada@example.com" className={inputStyles} />
          </div>

          <div>
            <label htmlFor="message" className="mb-2 block text-sm text-muted">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              placeholder="What do you have in mind?"
              className={`${inputStyles} resize-y`}
            />
          </div>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full rounded-md bg-accent px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-accent-soft disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>

          <p aria-live="polite" className="min-h-5 text-sm">
            {status === 'sent' && (
              <span className="text-accent-soft">Thanks, I'll get back to you soon.</span>
            )}
            {status === 'error' && <span className="text-red-400">{error}</span>}
          </p>
        </form>
      </div>
    </Section>
  )
}
