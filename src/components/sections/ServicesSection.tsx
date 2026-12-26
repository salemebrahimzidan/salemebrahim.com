import { useI18n } from '../../providers/i18n-context'
import { Reveal } from '../ui/Reveal'
import { SlashTitle } from '../ui/SlashTitle'

export function ServicesSection() {
  const { locale, t, messages } = useI18n()

  return (
    <section id="services" className="section-shell border-t border-border/80" aria-labelledby="services-heading">
      <div className="section-wrap">
        <Reveal>
          <div className="mb-10 max-w-2xl">
            <SlashTitle id="services-heading">{t('services.title')}</SlashTitle>
            <p className="section-lead mt-4">{t('services.subtitle')}</p>
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2">
          {messages.services.items.map((item, index) => (
            <Reveal key={item.title} delayMs={Math.min(index * 60, 180)}>
              <article className="surface-card h-full p-6">
                <h3 className="text-lg font-bold tracking-tight text-primary">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={80}>
          <a
            href="/tasmeem-mawaqi/"
            className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-warm transition hover:gap-2.5"
          >
            {t('services.pageLink')}
            <span aria-hidden className={locale === 'ar' ? 'inline-block rotate-180' : undefined}>
              →
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
