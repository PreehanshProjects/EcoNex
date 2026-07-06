import { useTranslation } from 'react-i18next'
import { waLink } from '../config'
import Reveal from './Reveal'
import WholesaleForm from './WholesaleForm'

export default function Contact() {
  const { t, i18n } = useTranslation()

  return (
    <section id="wholesale" className="scroll-mt-20 bg-navy text-sand">
      <div className="shell py-20 sm:py-24 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <span className="eyebrow text-teal-light">{t('contact.eyebrow')}</span>
            <h2 className="mt-4 font-serif font-normal leading-[1.05] tracking-[-0.01em] text-[clamp(30px,7vw,54px)]">
              {t('contact.headingLine1')}
              <br />
              {t('contact.headingLine2')}
            </h2>
            <p className="mt-6 max-w-[440px] text-[16px] leading-[1.65] text-[#a9bcc8] sm:text-[17px]">
              {t('contact.body')}
            </p>
            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
              <a
                href={waLink('general', i18n.language)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn bg-teal text-white hover:-translate-y-0.5 hover:bg-teal-bright"
              >
                <span className="inline-block h-2 w-2 rounded-full bg-[#bff3d3]" />
                {t('contact.ctaWhatsapp')}
              </a>
              <a
                href="#wholesale-form"
                className="btn border border-white/25 text-sand hover:border-teal-light hover:bg-teal-light/10"
              >
                {t('contact.ctaWholesale')} <span aria-hidden="true">↓</span>
              </a>
            </div>
          </Reveal>

          <Reveal className="border border-white/[0.14] bg-white/5 p-8 sm:p-9">
            <div className="grid gap-6">
              <div>
                <div className="eyebrow mb-2 text-teal-light">{t('contact.whatsappLabel')}</div>
                <a
                  href={waLink('general', i18n.language)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-serif text-[24px] text-white transition-colors hover:text-teal-light sm:text-[26px]"
                >
                  {t('contact.phone')}
                </a>
              </div>
              <div className="h-px bg-white/10" />
              <div>
                <div className="eyebrow mb-2 text-teal-light">{t('contact.emailLabel')}</div>
                <a
                  href={`mailto:${t('contact.email')}`}
                  className="break-all text-[18px] text-[#e6ede8] transition-colors hover:text-teal-light sm:text-[19px]"
                >
                  {t('contact.email')}
                </a>
                {t('contact.emailNote') && (
                  <div className="mt-1 text-[12.5px] text-[#7a8a95]">{t('contact.emailNote')}</div>
                )}
              </div>
              <div className="h-px bg-white/10" />
              <div>
                <div className="eyebrow mb-2 text-teal-light">{t('contact.findLabel')}</div>
                <div className="text-[18px] text-[#e6ede8] sm:text-[19px]">{t('contact.location')}</div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Wholesale enquiry form */}
        <Reveal
          id="wholesale-form"
          className="mt-6 scroll-mt-24 border border-white/[0.14] bg-white/5 p-7 sm:mt-8 sm:p-10"
        >
          <div className="mb-6 max-w-[560px]">
            <h3 className="font-serif text-[26px] leading-tight text-white sm:text-[30px]">
              {t('form.title')}
            </h3>
            <p className="mt-2 text-[15px] leading-[1.6] text-[#a9bcc8]">{t('form.subtitle')}</p>
          </div>
          <WholesaleForm />
        </Reveal>
      </div>
    </section>
  )
}
