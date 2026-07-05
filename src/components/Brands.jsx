import { useTranslation } from 'react-i18next'
import Reveal from './Reveal'

// Accent colours come straight from the ECONEX brand architecture guide.
const SUB_BRANDS = [
  { key: 'champs', accent: '#2E75B6', dotOpacity: 0.16, catColor: '#2E75B6' },
  { key: 'golden', accent: '#C9A227', dotOpacity: 0.16, catColor: '#C9A227', taglineColor: '#b8941f' },
  { key: 'bloom', accent: '#E08FAE', dotOpacity: 0.22, catColor: '#d1729a', taglineColor: '#d1729a' },
  { key: 'ecoserve', accent: '#4F9D45', dotOpacity: 0.18, catColor: '#4F9D45' },
]
const SMART = { key: 'smart', accent: '#9B89C9', dotOpacity: 0.2, catColor: '#9B89C9' }

function BrandCard({ data, wide = false }) {
  const { t } = useTranslation()
  const { key, accent, dotOpacity, catColor, taglineColor } = data
  const tag = taglineColor || catColor
  const base = `${key}`

  return (
    <Reveal
      className={`group relative overflow-hidden border border-navy/10 bg-white transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_26px_50px_-30px_rgba(19,49,78,0.45)] ${
        wide ? 'p-8 sm:p-9' : 'p-7 sm:p-8'
      }`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-[5px]"
        style={{ backgroundColor: accent }}
      />
      <div className={wide ? 'grid items-center gap-7 md:grid-cols-[0.9fr_1.1fr] md:gap-10' : ''}>
        <div>
          <div className="mb-4 flex items-center justify-between">
            <span
              className="text-[11px] font-semibold uppercase tracking-[0.2em]"
              style={{ color: catColor }}
            >
              {t(`brands.items.${base}.category`)}
            </span>
            <span
              aria-hidden="true"
              className="h-[26px] w-[26px] rounded-full"
              style={{ backgroundColor: accent, opacity: dotOpacity }}
            />
          </div>
          <div className="font-serif text-[27px] leading-tight text-navy">{t(`brands.items.${base}.name`)}</div>
          <div className="mt-2 font-serif text-[16px] italic" style={{ color: tag }}>
            {t(`brands.items.${base}.tagline`)}
          </div>
          {wide && (
            <div className="md:hidden">
              <p className="mt-4 text-[15px] leading-[1.62] text-[#5a6a72]">{t(`brands.items.${base}.text`)}</p>
            </div>
          )}
        </div>
        <p className={`text-[15px] leading-[1.62] text-[#5a6a72] ${wide ? 'hidden md:block' : 'mt-4'}`}>
          {t(`brands.items.${base}.text`)}
        </p>
      </div>
    </Reveal>
  )
}

export default function Brands() {
  const { t } = useTranslation()

  return (
    <section id="brands" className="shell scroll-mt-20 py-20 sm:py-24 lg:pt-28 lg:pb-24">
      <Reveal className="mb-11 flex flex-col gap-5 sm:mb-13 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="font-serif text-[17px] italic text-teal">{t('brands.index')}</span>
            <span className="eyebrow text-muted-2">{t('brands.eyebrow')}</span>
          </div>
          <h2 className="max-w-[620px] font-serif font-normal leading-[1.08] tracking-[-0.01em] text-navy text-[clamp(28px,6vw,46px)]">
            {t('brands.heading')}
          </h2>
        </div>
        <p className="max-w-[300px] text-[15px] leading-[1.65] text-muted-2">{t('brands.intro')}</p>
      </Reveal>

      {/* Parent brand */}
      <Reveal className="relative mb-5 overflow-hidden border border-navy/10 bg-white p-8 sm:p-11">
        <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[5px] bg-teal" />
        <div className="grid items-center gap-7 md:grid-cols-[0.9fr_1.1fr] md:gap-11">
          <div>
            <span className="eyebrow mb-4 inline-block text-teal">{t('brands.parentLabel')}</span>
            <div className="font-serif text-[38px] leading-none tracking-[0.04em] text-navy sm:text-[40px]">
              {t('brands.parent.name')}
            </div>
            <div className="mt-2.5 font-serif text-[18px] italic text-teal">{t('brands.parent.tagline')}</div>
          </div>
          <p className="text-[16px] leading-[1.7] text-[#3f4f57] sm:text-[16.5px]">{t('brands.parent.text')}</p>
        </div>
      </Reveal>

      {/* Sub-brands */}
      <div className="grid gap-5 sm:grid-cols-2">
        {SUB_BRANDS.map((b) => (
          <BrandCard key={b.key} data={b} />
        ))}
        <div className="sm:col-span-2">
          <BrandCard data={SMART} wide />
        </div>
      </div>
    </section>
  )
}
