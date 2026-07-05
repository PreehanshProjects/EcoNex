import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FORM_ENDPOINT, WHATSAPP_NUMBER } from '../config'
import { WhatsAppIcon } from './icons'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const EMPTY = { name: '', business: '', email: '', phone: '', message: '' }

// Build a wa.me link that pre-fills a formatted enquiry from the form fields.
function whatsappFrom(values, lang) {
  const phone = String(WHATSAPP_NUMBER).replace(/[^0-9]/g, '')
  const intro =
    lang === 'fr'
      ? 'Bonjour ECONEX, je souhaite devenir revendeur / partenaire grossiste.'
      : "Hi ECONEX, I'm interested in becoming a stockist / wholesale partner."
  const lines = [
    intro,
    '',
    `${lang === 'fr' ? 'Nom' : 'Name'}: ${values.name}`,
    values.business && `${lang === 'fr' ? 'Entreprise' : 'Business'}: ${values.business}`,
    values.email && `Email: ${values.email}`,
    values.phone && `${lang === 'fr' ? 'Tél' : 'Phone'}: ${values.phone}`,
    values.message && `\n${values.message}`,
  ].filter(Boolean)
  return `https://wa.me/${phone}?text=${encodeURIComponent(lines.join('\n'))}`
}

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[13px] font-medium text-[#cdd9e0]">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-[12.5px] text-[#f4a9a9]">
          {error}
        </p>
      )}
    </div>
  )
}

export default function WholesaleForm() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language?.startsWith('fr') ? 'fr' : 'en'

  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const inputClass = (hasError) =>
    `w-full min-h-[48px] rounded-lg border bg-white/5 px-4 py-3 text-[15px] text-white placeholder:text-[#7a8a95] outline-none transition-colors focus:border-teal-light focus:bg-white/[0.08] ${
      hasError ? 'border-[#e08a8a]' : 'border-white/15'
    }`

  const update = (key) => (e) => {
    setValues((v) => ({ ...v, [key]: e.target.value }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (!values.name.trim()) next.name = t('form.required')
    if (!values.email.trim()) next.email = t('form.required')
    else if (!EMAIL_RE.test(values.email.trim())) next.email = t('form.invalidEmail')
    if (!values.message.trim()) next.message = t('form.required')
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    // No backend configured → hand off to WhatsApp with the enquiry pre-filled.
    if (!FORM_ENDPOINT) {
      window.open(whatsappFrom(values, lang), '_blank', 'noopener,noreferrer')
      setStatus('success')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...values, _subject: 'ECONEX wholesale enquiry' }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setStatus('success')
      setValues(EMPTY)
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-xl border border-teal-light/30 bg-teal/10 p-8 text-center sm:p-10">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-teal-light/20 text-teal-light">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="font-serif text-[22px] text-white">{t('form.successTitle')}</h3>
        <p className="mx-auto mt-2 max-w-[380px] text-[15px] leading-[1.6] text-[#a9bcc8]">
          {t('form.successBody')}
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus('idle')
            setValues(EMPTY)
          }}
          className="btn mt-6 border border-white/25 text-sand hover:border-teal-light"
        >
          {t('form.sendAnother')}
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4">
      {status === 'error' && (
        <div
          role="alert"
          className="rounded-lg border border-[#e08a8a]/40 bg-[#e08a8a]/10 px-4 py-3 text-[14px] text-[#f4c2c2]"
        >
          <strong className="font-semibold">{t('form.errorTitle')}</strong> {t('form.errorBody')}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="wf-name" label={t('form.name')} error={errors.name}>
          <input
            id="wf-name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={update('name')}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'wf-name-error' : undefined}
            className={inputClass(errors.name)}
          />
        </Field>
        <Field id="wf-business" label={t('form.businessOptional')} error={errors.business}>
          <input
            id="wf-business"
            type="text"
            autoComplete="organization"
            value={values.business}
            onChange={update('business')}
            className={inputClass(false)}
          />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="wf-email" label={t('form.email')} error={errors.email}>
          <input
            id="wf-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={values.email}
            onChange={update('email')}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'wf-email-error' : undefined}
            className={inputClass(errors.email)}
          />
        </Field>
        <Field id="wf-phone" label={t('form.phoneOptional')} error={errors.phone}>
          <input
            id="wf-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={update('phone')}
            className={inputClass(false)}
          />
        </Field>
      </div>

      <Field id="wf-message" label={t('form.message')} error={errors.message}>
        <textarea
          id="wf-message"
          rows={4}
          value={values.message}
          onChange={update('message')}
          placeholder={t('form.messagePlaceholder')}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'wf-message-error' : undefined}
          className={`${inputClass(errors.message)} min-h-[120px] resize-y`}
        />
      </Field>

      <div className="mt-1 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="btn bg-teal text-white hover:bg-teal-bright disabled:opacity-60"
        >
          {status === 'sending' ? t('form.sending') : t('form.submit')}
        </button>
        <a
          href={whatsappFrom(values, lang)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-[14px] font-medium text-teal-light hover:underline"
        >
          <WhatsAppIcon className="h-4 w-4" />
          {t('form.orWhatsapp')}
        </a>
      </div>
    </form>
  )
}
