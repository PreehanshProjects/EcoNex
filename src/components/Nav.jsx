import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { waLink } from '../config'
import LanguageSwitcher from './LanguageSwitcher'

const LINKS = [
  { href: '#story', key: 'nav.story' },
  { href: '#values', key: 'nav.values' },
  { href: '#brands', key: 'nav.brands' },
  { href: '#wholesale', key: 'nav.wholesale' },
]

function Logo() {
  return (
    <a href="#top" className="flex items-center" aria-label="ECONEX — Choose Better. Live Greener.">
      <img
        src="/assets/econex-logo.png"
        alt="ECONEX"
        width="150"
        height="60"
        className="h-9 w-auto sm:h-10"
        loading="eager"
      />
    </a>
  )
}

export default function Nav() {
  const { t, i18n } = useTranslation()
  const [open, setOpen] = useState(false)

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  // Close on Escape for keyboard users.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-navy/10 bg-sand/85 backdrop-blur-md">
      <div className="shell flex items-center justify-between gap-4 py-3.5">
        <Logo />

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[14px] tracking-[0.02em] text-muted transition-colors hover:text-navy"
            >
              {t(l.key)}
            </a>
          ))}
          <LanguageSwitcher />
          <a
            href={waLink('general', i18n.language)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn min-h-[42px] bg-navy px-4 text-white hover:bg-teal"
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#57d38a]" />
            {t('nav.whatsapp')}
          </a>
        </nav>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t('nav.close') : t('nav.menu')}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy/15 text-navy"
          >
            <span className="relative block h-4 w-5">
              <span
                className={`absolute left-0 block h-0.5 w-5 bg-current transition-all duration-300 ${
                  open ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-0'
                }`}
              />
              <span
                className={`absolute left-0 top-1/2 block h-0.5 w-5 -translate-y-1/2 bg-current transition-opacity duration-200 ${
                  open ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`absolute left-0 block h-0.5 w-5 bg-current transition-all duration-300 ${
                  open ? 'top-1/2 -translate-y-1/2 -rotate-45' : 'bottom-0'
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-navy/10 bg-sand transition-[max-height,opacity] duration-300 ease-out lg:hidden ${
          open ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="shell flex flex-col py-2">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="border-b border-navy/5 py-4 text-[17px] font-medium text-navy"
            >
              {t(l.key)}
            </a>
          ))}
          <a
            href={waLink('general', i18n.language)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="btn mt-4 mb-2 w-full bg-navy text-white hover:bg-teal"
          >
            <span className="inline-block h-2 w-2 rounded-full bg-[#57d38a]" />
            {t('nav.whatsapp')}
          </a>
        </nav>
      </div>
    </header>
  )
}
