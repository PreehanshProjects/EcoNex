import { useTranslation } from 'react-i18next'
import Reveal from './Reveal'

const LETTERS = [
  { letter: 'E', key: 'e1' },
  { letter: 'C', key: 'c' },
  { letter: 'O', key: 'o' },
  { letter: 'N', key: 'n' },
  { letter: 'E', key: 'e2' },
  { letter: 'X', key: 'x' },
]

export default function Values() {
  const { t } = useTranslation()

  return (
    <section id="values" className="scroll-mt-20 bg-navy text-sand">
      <div className="shell py-20 sm:py-24 lg:py-28">
        <Reveal className="mb-12 flex flex-col gap-5 sm:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="font-serif text-[17px] italic text-teal-light">{t('values.index')}</span>
              <span className="eyebrow text-[#9fb3c0]">{t('values.eyebrow')}</span>
            </div>
            <h2 className="max-w-[560px] font-serif font-normal leading-[1.08] tracking-[-0.01em] text-[clamp(28px,6vw,46px)]">
              {t('values.heading')}
            </h2>
          </div>
          <p className="max-w-[300px] text-[15px] leading-[1.65] text-[#9fb3c0]">{t('values.intro')}</p>
        </Reveal>

        <div className="grid grid-cols-1 border-l border-t border-white/[0.14] sm:grid-cols-2 lg:grid-cols-3">
          {LETTERS.map(({ letter, key }, i) => (
            <Reveal
              key={i}
              className="border-b border-r border-white/[0.14] p-8 sm:p-8"
            >
              <div className="mb-4 font-serif text-[52px] leading-none text-teal-light">{letter}</div>
              <div className="mb-2 text-[17px] font-semibold text-white">{t(`values.items.${key}.title`)}</div>
              <div className="text-[14.5px] leading-[1.55] text-[#a9bcc8]">{t(`values.items.${key}.text`)}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
