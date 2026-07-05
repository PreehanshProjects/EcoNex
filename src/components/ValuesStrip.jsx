import { useTranslation } from 'react-i18next'

export default function ValuesStrip() {
  const { t } = useTranslation()
  const items = [
    t('strip.hospitality'),
    t('strip.baby'),
    t('strip.elderly'),
    t('strip.beauty'),
    t('strip.smart'),
    t('strip.ecotech'),
  ]

  const Item = ({ children }) => (
    <span className="text-[13px] tracking-[0.06em] text-muted-2 whitespace-nowrap">{children}</span>
  )

  return (
    <div className="border-y border-navy/10 bg-sand-alt">
      {/* Desktop: evenly spread, no motion */}
      <div className="shell hidden flex-wrap items-center justify-between gap-x-11 gap-y-3.5 py-5 md:flex">
        {items.map((it) => (
          <Item key={it}>{it}</Item>
        ))}
      </div>

      {/* Mobile: gentle marquee so all six categories are seen without wrapping */}
      <div className="group relative overflow-hidden py-4 md:hidden">
        <div className="flex w-max animate-marquee gap-8 pl-8">
          {[...items, ...items].map((it, i) => (
            <div key={i} className="flex items-center gap-8">
              <Item>{it}</Item>
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-teal/50" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
