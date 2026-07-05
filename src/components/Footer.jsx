import { useTranslation } from 'react-i18next'
import { SOCIAL } from '../config'
import { InstagramIcon, FacebookIcon, TikTokIcon, LinkedInIcon } from './icons'

const SOCIAL_ITEMS = [
  { key: 'instagram', label: 'Instagram', Icon: InstagramIcon },
  { key: 'facebook', label: 'Facebook', Icon: FacebookIcon },
  { key: 'tiktok', label: 'TikTok', Icon: TikTokIcon },
  { key: 'linkedin', label: 'LinkedIn', Icon: LinkedInIcon },
]

export default function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()
  const socials = SOCIAL_ITEMS.filter(({ key }) => SOCIAL[key])

  return (
    <footer className="bg-navy-deep text-[#9fb3c0]">
      <div className="shell flex flex-col items-center gap-8 py-11 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div className="flex flex-col items-center gap-3 sm:items-start">
          <img src="/assets/econex-logo-light.png" alt="ECONEX" className="h-9 w-auto" loading="lazy" />
          <div className="text-[13px] text-[#6f828f]">{t('footer.rights', { year })}</div>
        </div>

        {socials.length > 0 && (
          <nav aria-label="Social media" className="flex items-center gap-3">
            {socials.map(({ key, label, Icon }) => (
              <a
                key={key}
                href={SOCIAL[key]}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-[#9fb3c0] transition-colors hover:border-teal-light hover:text-teal-light"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </nav>
        )}
      </div>
    </footer>
  )
}
