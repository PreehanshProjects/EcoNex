import { useTranslation } from 'react-i18next'
import { waLink } from '../config'
import Reveal from './Reveal'

export default function Hero() {
  const { t, i18n } = useTranslation()

  return (
    <section className="shell pt-14 pb-12 sm:pt-20 lg:pt-24 lg:pb-16">
      <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        {/* Copy */}
        <Reveal>
          <div className="mb-6 flex items-center gap-3.5 sm:mb-7">
            <span className="h-px w-10 bg-teal" />
            <span className="eyebrow text-teal">{t('hero.location')}</span>
          </div>
          <h1 className="font-serif font-normal leading-[1.03] tracking-[-0.01em] text-navy text-[clamp(40px,10vw,74px)]">
            {t('hero.titleLine1')}
            <br />
            <span className="italic text-teal">{t('hero.titleLine2')}</span>
          </h1>
          <p className="mt-6 max-w-[460px] text-[17px] leading-[1.65] text-muted sm:mt-7 sm:text-[18px]">
            {t('hero.lead')}
          </p>
          <div className="mt-8 flex flex-col gap-3.5 sm:mt-10 sm:flex-row sm:flex-wrap">
            <a
              href={waLink('general', i18n.language)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn bg-navy text-white hover:-translate-y-0.5 hover:bg-teal"
            >
              <span className="inline-block h-2 w-2 rounded-full bg-[#57d38a]" />
              {t('hero.ctaWhatsapp')}
            </a>
            <a
              href="#brands"
              className="btn border border-navy/20 text-navy hover:border-teal hover:bg-teal/[0.06]"
            >
              {t('hero.ctaBrands')} <span aria-hidden="true">→</span>
            </a>
          </div>
        </Reveal>

        {/* Visual */}
        <Reveal className="relative">
          <div
            aria-hidden="true"
            className="absolute -right-3 -top-3 h-24 w-24 border-r border-t border-teal/50 sm:h-28 sm:w-28"
          />
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[4px] bg-gradient-to-br from-[#e8efe9] via-[#dfeae6] to-[#cfe0da] shadow-[0_24px_60px_-28px_rgba(19,49,78,0.4)]">
            {/* Decorative leaf motif standing in for the hero image slot. */}
            <svg viewBox="0 0 400 500" className="h-full w-full" role="img" aria-label={t('hero.imageAlt')}>
              <defs>
                <linearGradient id="leafA" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#3a8c87" />
                  <stop offset="1" stopColor="#7fc4bd" />
                </linearGradient>
              </defs>
              <circle cx="200" cy="250" r="150" fill="#ffffff" opacity="0.35" />
              <path d="M250 120c70 60 80 190 5 300-40-110-30-210-5-300Z" fill="url(#leafA)" opacity="0.85" />
              <path d="M170 170c85 25 130 130 105 250-75-55-120-150-105-250Z" fill="#13314e" opacity="0.55" />
              <path d="M200 250c0 90 0 90 0 160" stroke="#ffffff" strokeWidth="3" opacity="0.5" fill="none" />
            </svg>
          </div>
          {/* Floating stat card */}
          <div className="absolute -left-3 bottom-6 max-w-[210px] bg-white px-5 py-4 shadow-[0_16px_40px_-20px_rgba(19,49,78,0.45)] sm:-left-4">
            <div className="font-serif text-[26px] leading-none text-navy">{t('hero.statNumber')}</div>
            <div className="mt-1 text-[12.5px] leading-[1.4] text-muted-2">{t('hero.statLabel')}</div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
