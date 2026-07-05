import { useTranslation } from 'react-i18next'

const LANGS = [
  { code: 'en', label: 'EN' },
  { code: 'fr', label: 'FR' },
]

/**
 * Compact EN / FR toggle. `tone` adapts colours for light vs dark backgrounds.
 */
export default function LanguageSwitcher({ tone = 'light', className = '' }) {
  const { i18n, t } = useTranslation()
  const current = i18n.language?.startsWith('fr') ? 'fr' : 'en'

  const base =
    tone === 'dark'
      ? { border: 'border-white/25', idle: 'text-white/60', active: 'bg-white/15 text-white' }
      : { border: 'border-navy/15', idle: 'text-muted', active: 'bg-navy text-white' }

  return (
    <div
      role="group"
      aria-label={t('nav.language')}
      className={`inline-flex items-center rounded-full border ${base.border} p-0.5 ${className}`}
    >
      {LANGS.map(({ code, label }) => {
        const isActive = current === code
        return (
          <button
            key={code}
            type="button"
            onClick={() => i18n.changeLanguage(code)}
            aria-pressed={isActive}
            className={`min-h-[34px] rounded-full px-3 text-[12px] font-semibold tracking-[0.08em] transition-colors ${
              isActive ? base.active : `${base.idle} hover:opacity-80`
            }`}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}
