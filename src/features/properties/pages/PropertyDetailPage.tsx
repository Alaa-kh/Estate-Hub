import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router-dom'
import { useToggleFavorite } from '@/features/favorites/hooks/useToggleFavorite'
import { useProperty } from '@/features/properties/hooks/useProperty'
import { Button } from '@/shared/components/Button/Button'
import { Dialog } from '@/shared/components/Dialog/Dialog'
import { Spinner } from '@/shared/components/Spinner/Spinner'
import { StateMessage } from '@/shared/components/StateMessage/StateMessage'
import { TextField } from '@/shared/components/TextField/TextField'
import { ROUTES } from '@/shared/constants/routes'
import { isAppError } from '@/shared/errors/AppError'
import { errorMessageKey } from '@/shared/utils/errorMessageKey'
import { formatCurrency } from '@/shared/utils/format'
import styles from '@/features/properties/pages/PropertyDetailPage.module.scss'

export function PropertyDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { t, i18n } = useTranslation()
  const query = useProperty(id)
  const { toggleFavorite, isPending } = useToggleFavorite()
  const [contactOpen, setContactOpen] = useState(false)
  const [sentOpen, setSentOpen] = useState(false)
  const [message, setMessage] = useState('')

  if (query.isLoading) {
    return <Spinner />
  }

  if (query.isError) {
    return (
      <div className="container page">
        <StateMessage
          tone="error"
          title={t(
            isAppError(query.error) ? errorMessageKey(query.error.code) : 'errors.generic',
          )}
          onAction={() => void query.refetch()}
        />
      </div>
    )
  }

  if (!query.data) {
    return (
      <div className="container page">
        <StateMessage title={t('errors.notFound')} />
      </div>
    )
  }

  const property = query.data
  const cover = property.images[0] ?? ''

  return (
    <article className={`container page ${styles.page}`}>
      <Link to={ROUTES.properties} className={styles.back}>
        {t('app.back')}
      </Link>

      <div className={styles.gallery}>
        <img src={cover} alt={property.title} />
        {property.images.slice(1).map((image) => (
          <img key={image} src={image} alt="" />
        ))}
      </div>

      <div className={styles.content}>
        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow}>
              {property.listingType === 'sale' ? t('properties.forSale') : t('properties.forRent')} ·{' '}
              {t(`properties.types.${property.propertyType}`)}
            </p>
            <h1>{property.title}</h1>
            <p className={styles.location}>
              {property.address}, {property.city}, {property.country}
            </p>
          </div>
          <div className={styles.aside}>
            <p className={styles.price}>
              {formatCurrency(property.price, property.currency, i18n.language)}
            </p>
            <Button
              type="button"
              variant={property.isFavorite ? 'primary' : 'secondary'}
              disabled={isPending}
              onClick={() => void toggleFavorite(property.id, property.isFavorite)}
            >
              {property.isFavorite ? t('properties.removeFavorite') : t('properties.addFavorite')}
            </Button>
            <Button type="button" onClick={() => setContactOpen(true)}>
              {t('properties.contactAgent')}
            </Button>
          </div>
        </header>

        <ul className={styles.stats}>
          <li>{t('properties.bedrooms', { count: property.bedrooms })}</li>
          <li>{t('properties.bathrooms', { count: property.bathrooms })}</li>
          <li>{t('properties.area', { value: property.areaSqm })}</li>
          <li>
            {property.status === 'available'
              ? t('properties.statusAvailable')
              : property.status === 'pending'
                ? t('properties.statusPending')
                : t('properties.statusSold')}
          </li>
        </ul>

        <section className={styles.section}>
          <h2>{t('properties.description')}</h2>
          <p>{property.description}</p>
        </section>

        {property.amenities.length > 0 ? (
          <section className={styles.section}>
            <h2>{t('properties.amenities')}</h2>
            <ul className={styles.amenities}>
              {property.amenities.map((amenity) => (
                <li key={amenity}>{amenity}</li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className={styles.highlights}>
          <h2>{t('properties.highlights')}</h2>
          <div className={styles.highlightGrid}>
            <div>
              <strong>{t('properties.form.city')}</strong>
              <span>{property.city}</span>
            </div>
            <div>
              <strong>{t('properties.form.country')}</strong>
              <span>{property.country}</span>
            </div>
            <div>
              <strong>{t('properties.filters.listingType')}</strong>
              <span>
                {property.listingType === 'sale'
                  ? t('properties.forSale')
                  : t('properties.forRent')}
              </span>
            </div>
            <div>
              <strong>{t('properties.filters.propertyType')}</strong>
              <span>{t(`properties.types.${property.propertyType}`)}</span>
            </div>
          </div>
        </section>
      </div>

      <Dialog
        open={contactOpen}
        title={t('dialog.contactTitle')}
        description={t('dialog.contactBody', { title: property.title })}
        onClose={() => setContactOpen(false)}
        footer={
          <>
            <Button type="button" variant="secondary" onClick={() => setContactOpen(false)}>
              {t('app.cancel')}
            </Button>
            <Button
              type="button"
              onClick={() => {
                setContactOpen(false)
                setSentOpen(true)
                setMessage('')
              }}
            >
              {t('dialog.sendMessage')}
            </Button>
          </>
        }
      >
        <TextField
          label={t('dialog.messageLabel')}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder={t('dialog.messagePlaceholder')}
        />
      </Dialog>

      <Dialog
        open={sentOpen}
        title={t('dialog.sentTitle')}
        description={t('dialog.sentBody')}
        onClose={() => setSentOpen(false)}
        size="sm"
        footerAlign="center"
        footer={
          <Button type="button" onClick={() => setSentOpen(false)}>
            {t('dialog.gotIt')}
          </Button>
        }
      />
    </article>
  )
}
