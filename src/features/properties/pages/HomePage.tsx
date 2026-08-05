import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { PropertyGrid } from '@/features/properties/components/PropertyGrid'
import { useProperties } from '@/features/properties/hooks/useProperties'
import { Button } from '@/shared/components/Button/Button'
import { Dialog } from '@/shared/components/Dialog/Dialog'
import { Reveal } from '@/shared/components/Reveal/Reveal'
import { Spinner } from '@/shared/components/Spinner/Spinner'
import { StateMessage } from '@/shared/components/StateMessage/StateMessage'
import { ROUTES } from '@/shared/constants/routes'
import { isAppError } from '@/shared/errors/AppError'
import { errorMessageKey } from '@/shared/utils/errorMessageKey'
import styles from '@/features/properties/pages/HomePage.module.scss'

const DESTINATIONS = [
  {
    key: 'dubai',
    city: 'Dubai',
    titleKey: 'home.destinationDubai',
    lineKey: 'home.destinationDubaiLine',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&q=80',
  },
  {
    key: 'abu-dhabi',
    city: 'Abu Dhabi',
    titleKey: 'home.destinationAbuDhabi',
    lineKey: 'home.destinationAbuDhabiLine',
    image: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=1200&q=80',
  },
  {
    key: 'riyadh',
    city: 'Riyadh',
    titleKey: 'home.destinationRiyadh',
    lineKey: 'home.destinationRiyadhLine',
    image: 'https://images.unsplash.com/photo-1586724237569-f3d0c1dee8c6?w=1200&q=80',
  },
  {
    key: 'jeddah',
    city: 'Jeddah',
    titleKey: 'home.destinationJeddah',
    lineKey: 'home.destinationJeddahLine',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80',
  },
] as const

const STEPS = [
  { titleKey: 'home.step1Title', bodyKey: 'home.step1Body', index: '01' },
  { titleKey: 'home.step2Title', bodyKey: 'home.step2Body', index: '02' },
  { titleKey: 'home.step3Title', bodyKey: 'home.step3Body', index: '03' },
] as const

const TESTIMONIALS = [
  { nameKey: 'home.t1Name', roleKey: 'home.t1Role', quoteKey: 'home.t1Quote' },
  { nameKey: 'home.t2Name', roleKey: 'home.t2Role', quoteKey: 'home.t2Quote' },
  { nameKey: 'home.t3Name', roleKey: 'home.t3Role', quoteKey: 'home.t3Quote' },
] as const

const FAQ_ITEMS = [
  { id: 'faq1', qKey: 'home.faq1Q', aKey: 'home.faq1A' },
  { id: 'faq2', qKey: 'home.faq2Q', aKey: 'home.faq2A' },
  { id: 'faq3', qKey: 'home.faq3Q', aKey: 'home.faq3A' },
  { id: 'faq4', qKey: 'home.faq4Q', aKey: 'home.faq4A' },
] as const

const TRUST_ITEMS = [
  'home.trust1',
  'home.trust2',
  'home.trust3',
  'home.trust4',
] as const

export function HomePage() {
  const { t } = useTranslation()
  const { isAgent, isAuthenticated } = useAuth()
  const featuredQuery = useProperties({ featured: true, pageSize: 6 })
  const rentQuery = useProperties({ listingType: 'rent', pageSize: 3 })
  const listCta = isAuthenticated && isAgent ? ROUTES.createProperty : ROUTES.register
  const [activeFaq, setActiveFaq] = useState<(typeof FAQ_ITEMS)[number] | null>(null)

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroVisual} aria-hidden="true">
          <img
            src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=2000&q=85"
            alt=""
          />
        </div>
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.copy}>
            <p className={styles.brand}>{t('app.name')}</p>
            <h1>{t('home.headline')}</h1>
            <p className={styles.subhead}>{t('home.subhead')}</p>
            <div className={styles.actions}>
              <Link to={ROUTES.properties} className={styles.primaryCta}>
                {t('home.ctaBrowse')}
              </Link>
              <Link to={listCta} className={styles.secondaryCta}>
                {t('home.ctaList')}
              </Link>
            </div>
          </div>
        </div>
        <div className={styles.scrollHint} aria-hidden="true">
          <span />
        </div>
      </section>

      <section className={styles.statsBand} aria-label={t('home.statsListings')}>
        <div className={`container ${styles.statsInner}`}>
          <Reveal className={styles.stat} delayMs={0} variant="scale">
            <strong>180+</strong>
            <span>{t('home.statsListings')}</span>
          </Reveal>
          <Reveal className={styles.stat} delayMs={100} variant="scale">
            <strong>12</strong>
            <span>{t('home.statsCities')}</span>
          </Reveal>
          <Reveal className={styles.stat} delayMs={200} variant="scale">
            <strong>65+</strong>
            <span>{t('home.statsAgents')}</span>
          </Reveal>
          <Reveal className={styles.stat} delayMs={300} variant="scale">
            <strong>4.9</strong>
            <span>{t('home.statsRating')}</span>
          </Reveal>
        </div>
      </section>

      <section id="trust" className={`container ${styles.section}`}>
        <Reveal as="header" className={styles.sectionHeader} variant="up">
          <p className={styles.eyebrow}>{t('home.trustEyebrow')}</p>
          <h2>{t('home.trustTitle')}</h2>
          <p>{t('home.trustSub')}</p>
        </Reveal>
        <div className={styles.trustGrid}>
          {TRUST_ITEMS.map((key, index) => (
            <Reveal
              key={key}
              delayMs={index * 110}
              variant={index % 2 === 0 ? 'left' : 'right'}
              className={styles.trustItem}
            >
              <span className={styles.trustIndex}>0{index + 1}</span>
              <p>{t(key)}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="cities" className={`container ${styles.section}`}>
        <Reveal as="header" className={styles.sectionHeader}>
          <p className={styles.eyebrow}>{t('home.destinationsEyebrow')}</p>
          <h2>{t('home.destinationsTitle')}</h2>
          <p>{t('home.destinationsSub')}</p>
        </Reveal>

        <div className={styles.destinations}>
          {DESTINATIONS.map((destination, index) => (
            <Reveal
              key={destination.key}
              delayMs={index * 120}
              className={`${styles.destinationReveal} ${index === 0 ? styles.destinationFeatured : ''}`}
              variant="scale"
            >
              <Link
                to={`${ROUTES.properties}?city=${encodeURIComponent(destination.city)}`}
                className={styles.destination}
              >
                <img src={destination.image} alt={t(destination.titleKey)} loading="lazy" />
                <div className={styles.destinationCopy}>
                  <h3>{t(destination.titleKey)}</h3>
                  <p>{t(destination.lineKey)}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="process" className={styles.processSection}>
        <div className={`container ${styles.section}`}>
          <Reveal as="header" className={styles.sectionHeader}>
            <p className={styles.eyebrow}>{t('home.processEyebrow')}</p>
            <h2>{t('home.processTitle')}</h2>
            <p>{t('home.processSub')}</p>
          </Reveal>

          <ol className={styles.steps}>
            {STEPS.map((step, index) => (
              <Reveal key={step.index} as="li" delayMs={index * 140} className={styles.step} variant="up">
                <span className={styles.stepIndex}>{step.index}</span>
                <h3>{t(step.titleKey)}</h3>
                <p>{t(step.bodyKey)}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className={`container ${styles.section}`}>
        <Reveal as="header" className={styles.sectionHeaderRow}>
          <div>
            <p className={styles.eyebrow}>{t('home.featuredEyebrow')}</p>
            <h2>{t('home.featured')}</h2>
            <p>{t('home.featuredSub')}</p>
          </div>
          <Link to={ROUTES.properties} className={styles.textLink}>
            {t('home.viewAll')}
          </Link>
        </Reveal>

        {featuredQuery.isLoading ? <Spinner /> : null}

        {featuredQuery.isError ? (
          <StateMessage
            tone="error"
            title={t(
              isAppError(featuredQuery.error)
                ? errorMessageKey(featuredQuery.error.code)
                : 'errors.generic',
            )}
            onAction={() => void featuredQuery.refetch()}
          />
        ) : null}

        {featuredQuery.isSuccess && featuredQuery.data.items.length === 0 ? (
          <StateMessage title={t('properties.empty')} />
        ) : null}

        {featuredQuery.isSuccess && featuredQuery.data.items.length > 0 ? (
          <PropertyGrid items={featuredQuery.data.items} />
        ) : null}
      </section>

      <section id="rentals" className={`container ${styles.section}`}>
        <Reveal as="header" className={styles.sectionHeaderRow}>
          <div>
            <p className={styles.eyebrow}>{t('home.rentalsEyebrow')}</p>
            <h2>{t('home.rentalsTitle')}</h2>
            <p>{t('home.rentalsSub')}</p>
          </div>
          <Link to={`${ROUTES.properties}?listingType=rent`} className={styles.textLink}>
            {t('home.viewAll')}
          </Link>
        </Reveal>
        {rentQuery.isSuccess ? <PropertyGrid items={rentQuery.data.items} /> : null}
      </section>

      <section className={styles.experience}>
        <div className={`container ${styles.experienceInner}`}>
          <Reveal className={styles.experienceVisual} variant="left">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400&q=80"
              alt=""
            />
          </Reveal>
          <Reveal className={styles.experienceCopy} delayMs={160} variant="right">
            <p className={styles.eyebrow}>{t('home.experienceEyebrow')}</p>
            <h2>{t('home.experienceTitle')}</h2>
            <p>{t('home.experienceBody')}</p>
            <ul>
              <li>{t('home.experiencePoint1')}</li>
              <li>{t('home.experiencePoint2')}</li>
              <li>{t('home.experiencePoint3')}</li>
              <li>{t('home.experiencePoint4')}</li>
            </ul>
            <Link to={ROUTES.properties} className={styles.primaryCtaDark}>
              {t('home.ctaBrowse')}
            </Link>
          </Reveal>
        </div>
      </section>

      <section id="testimonials" className={styles.testimonials}>
        <div className={`container ${styles.section}`}>
          <Reveal as="header" className={styles.sectionHeader}>
            <p className={styles.eyebrow}>{t('home.testimonialsEyebrow')}</p>
            <h2>{t('home.testimonialsTitle')}</h2>
            <p>{t('home.testimonialsSub')}</p>
          </Reveal>
          <div className={styles.testimonialGrid}>
            {TESTIMONIALS.map((item, index) => (
              <Reveal key={item.nameKey} delayMs={index * 130} className={styles.testimonial} variant="scale">
                <p className={styles.quote}>{t(item.quoteKey)}</p>
                <div>
                  <strong>{t(item.nameKey)}</strong>
                  <span>{t(item.roleKey)}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className={`container ${styles.section}`}>
        <Reveal as="header" className={styles.sectionHeader}>
          <p className={styles.eyebrow}>{t('home.faqEyebrow')}</p>
          <h2>{t('home.faqTitle')}</h2>
          <p>{t('home.faqSub')}</p>
        </Reveal>
        <div className={styles.faqList}>
          {FAQ_ITEMS.map((item, index) => (
            <Reveal key={item.id} delayMs={index * 90} variant="up">
              <button
                type="button"
                className={styles.faqButton}
                onClick={() => setActiveFaq(item)}
              >
                <span>{t(item.qKey)}</span>
                <span aria-hidden="true">+</span>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={styles.ctaBand}>
        <Reveal className={`container ${styles.ctaBandInner}`}>
          <div>
            <h2>{t('home.ctaBandTitle')}</h2>
            <p>{t('home.ctaBandBody')}</p>
          </div>
          <div className={styles.ctaBandActions}>
            <Link to={ROUTES.properties} className={styles.primaryCta}>
              {t('home.ctaBandBrowse')}
            </Link>
            <Link to={ROUTES.register} className={styles.secondaryCta}>
              {t('home.ctaBandJoin')}
            </Link>
          </div>
        </Reveal>
      </section>

      <Dialog
        open={Boolean(activeFaq)}
        title={activeFaq ? t(activeFaq.qKey) : ''}
        description={activeFaq ? t(activeFaq.aKey) : undefined}
        onClose={() => setActiveFaq(null)}
        footerAlign="center"
        footer={
          <Button type="button" onClick={() => setActiveFaq(null)}>
            {t('dialog.gotIt')}
          </Button>
        }
      />
    </div>
  )
}
