import { useTranslation } from 'react-i18next'
import { waLink } from '../config'
import { WhatsAppIcon } from './icons'

export default function FloatingWhatsApp() {
  const { t, i18n } = useTranslation()

  return (
    <a
      href={waLink('general', i18n.language)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('floating.aria')}
      className="fixed bottom-5 right-5 z-[60] inline-flex items-center gap-2.5 rounded-full bg-whatsapp py-3 pl-4 pr-5 text-[14px] font-semibold text-[#0b2a17] shadow-[0_14px_34px_-12px_rgba(37,211,102,0.7)] transition-transform hover:-translate-y-0.5 sm:bottom-6 sm:right-6"
      style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
    >
      <WhatsAppIcon className="h-5 w-5" />
      <span>{t('floating.label')}</span>
    </a>
  )
}
