import { useTranslation } from 'react-i18next'

export default function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy-deep text-[#9fb3c0]">
      <div className="shell flex flex-col items-center justify-between gap-4 py-10 text-center sm:flex-row sm:text-left">
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <span className="font-serif text-[19px] font-semibold tracking-[0.06em] text-sand">ECONEX</span>
          <span aria-hidden="true" className="inline-block h-[7px] w-[7px] rounded-full bg-teal" />
          <span className="ml-1 font-serif text-[14px] italic text-teal-light">{t('brand.tagline')}</span>
        </div>
        <div className="text-[13px] text-[#6f828f]">{t('footer.rights', { year })}</div>
      </div>
    </footer>
  )
}
