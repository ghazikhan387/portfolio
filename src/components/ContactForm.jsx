import { useState } from 'react'
import { submitContactMessage } from '../hooks/useMessages'
import { Button } from './ui/Button'

const initial = { name: '', email: '', message: '' }

function validate(values) {
  const errors = {}
  if (!values.name || values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  }
  if (!values.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!values.message || values.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.'
  }
  return errors
}

export function ContactForm() {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [serverError, setServerError] = useState('')

  function handleChange(e) {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const validationErrors = validate(values)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) return

    setStatus('loading')
    setServerError('')

    try {
      await submitContactMessage(values)
      setStatus('success')
    } catch {
      setStatus('error')
      setServerError('Something went wrong. Please try emailing directly.')
    }
  }

  function handleReset() {
    setValues(initial)
    setErrors({})
    setStatus('idle')
    setServerError('')
  }

  if (status === 'success') {
    return (
      <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/50 p-8 text-center">
        <span className="material-symbols-outlined text-5xl text-primary mb-3">check_circle</span>
        <p className="text-headline-md text-on-surface mb-2">Message sent!</p>
        <p className="text-body-md text-on-surface-variant mb-4">
          I'll be in touch soon.
        </p>
        <Button variant="ghost" onClick={handleReset}>
          Send another message
        </Button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-surface-container-lowest rounded-xl border border-outline-variant/50 p-6 md:p-8"
      noValidate
    >
      {status === 'error' && (
        <div className="mb-6 p-3 rounded bg-error/5 border border-error/20 text-error text-body-md">
          {serverError}{' '}
          <a href="mailto:hello@ghazi.dev" className="underline">
            hello@ghazi.dev
          </a>
        </div>
      )}

      <div className="space-y-5">
        <div>
          <label htmlFor="name" className="block text-label-mono text-on-surface mb-1.5">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={values.name}
            onChange={handleChange}
            className={`w-full px-3 py-2.5 bg-surface rounded-lg border text-body-md text-on-surface placeholder:text-on-surface-variant/50 transition-colors focus:outline-none focus:ring-2 focus:ring-primary/30 ${
              errors.name ? 'border-error' : 'border-outline-variant'
            }`}
            placeholder="Your name"
          />
          {errors.name && (
            <p className="mt-1 text-caption text-error">{errors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-label-mono text-on-surface mb-1.5">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            className={`w-full px-3 py-2.5 bg-surface rounded-lg border text-body-md text-on-surface placeholder:text-on-surface-variant/50 transition-colors focus:outline-none focus:ring-2 focus:ring-primary/30 ${
              errors.email ? 'border-error' : 'border-outline-variant'
            }`}
            placeholder="you@example.com"
          />
          {errors.email && (
            <p className="mt-1 text-caption text-error">{errors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="message" className="block text-label-mono text-on-surface mb-1.5">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={values.message}
            onChange={handleChange}
            className={`w-full px-3 py-2.5 bg-surface rounded-lg border text-body-md text-on-surface placeholder:text-on-surface-variant/50 transition-colors focus:outline-none focus:ring-2 focus:ring-primary/30 resize-y ${
              errors.message ? 'border-error' : 'border-outline-variant'
            }`}
            placeholder="Tell me about your project..."
          />
          {errors.message && (
            <p className="mt-1 text-caption text-error">{errors.message}</p>
          )}
        </div>

        <Button type="submit" variant="primary" size="lg" loading={status === 'loading'} className="w-full">
          {status === 'loading' ? 'Sending…' : 'Send Message'}
        </Button>
      </div>
    </form>
  )
}
