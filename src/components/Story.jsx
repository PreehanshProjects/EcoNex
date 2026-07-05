import { useTranslation } from 'react-i18next'
import Reveal from './Reveal'

export default function Story() {
  const { t } = useTranslation()

  return (
    <section id="story" className="shell scroll-mt-20 py-20 sm:py-24 lg:py-28">
      <div className="grid gap-10 lg:grid-cols-[0.42fr_0.58fr] lg:gap-[72px]">
        <Reveal>
          <div className="mb-5 flex items-center gap-3">
            <span className="font-serif text-[17px] italic text-teal">{t('story.index')}</span>
            <span className="eyebrow text-muted-2">{t('story.eyebrow')}</span>
          </div>
          <h2 className="font-serif font-normal leading-[1.14] tracking-[-0.01em] text-navy text-[clamp(28px,6vw,44px)]">
            {t('story.heading')}
          </h2>
        </Reveal>

        <Reveal className="lg:pt-1.5">
          <p className="text-[17px] leading-[1.72] text-[#3f4f57] sm:text-[18px]">{t('story.body')}</p>
          <div className="mt-9 border-t border-navy/10 pt-8">
            <div className="eyebrow mb-3.5 text-teal">{t('story.missionLabel')}</div>
            <p className="max-w-[640px] font-serif text-[21px] leading-[1.5] text-navy sm:text-[23px]">
              {t('story.mission')}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
