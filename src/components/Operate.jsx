import { useTranslation } from 'react-i18next'
import Reveal from './Reveal'

export default function Operate() {
  const { t } = useTranslation()

  const horizon = [
    t('operate.places.reunion'),
    t('operate.places.seychelles'),
    t('operate.places.rodrigues'),
  ]

  return (
    <section className="border-t border-navy/10 bg-sand-alt">
      <div className="shell grid gap-9 py-16 sm:py-20 lg:grid-cols-[0.4fr_0.6fr] lg:gap-[60px]">
        <Reveal>
          <span className="eyebrow text-teal">{t('operate.eyebrow')}</span>
          <h2 className="mt-4 font-serif font-normal leading-[1.12] text-navy text-[clamp(26px,5vw,40px)]">
            {t('operate.heading')}
          </h2>
        </Reveal>

        <Reveal className="flex flex-wrap gap-3.5">
          <div className="min-w-[160px] flex-1 border border-navy/10 bg-white p-6">
            <div className="font-serif text-[21px] text-navy">{t('operate.places.mauritius')}</div>
            <div className="mt-1.5 text-[13px] tracking-[0.05em] text-teal">{t('operate.home')}</div>
          </div>
          {horizon.map((place) => (
            <div
              key={place}
              className="min-w-[130px] flex-1 border border-dashed border-navy/20 p-6"
            >
              <div className="font-serif text-[21px] text-muted">{place}</div>
              <div className="mt-1.5 text-[13px] tracking-[0.05em] text-[#8a969c]">{t('operate.horizon')}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
