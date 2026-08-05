import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { useToggleFavorite } from '@/features/favorites/hooks/useToggleFavorite'
import type { Property } from '@/features/properties/types/property'
import { Button } from '@/shared/components/Button/Button'
import { propertyDetailPath } from '@/shared/constants/routes'
import { formatCurrency } from '@/shared/utils/format'
import styles from '@/features/properties/components/PropertyCard.module.scss'

interface PropertyCardProps {
  property: Property
}

export function PropertyCard({ property }: PropertyCardProps) {
  const { t, i18n } = useTranslation()
  const { toggleFavorite, isPending } = useToggleFavorite()
  const cover = property.images[0] ?? ''

  return (
    <article className={styles.card}>
      <Link to={propertyDetailPath(property.id)} className={styles.media}>
        <img src={cover} alt={property.title} loading="lazy" />
        <span className={styles.badge}>
          {property.listingType === 'sale' ? t('properties.forSale') : t('properties.forRent')}
        </span>
      </Link>

      <div className={styles.body}>
        <div className={styles.top}>
          <p className={styles.price}>
            {formatCurrency(property.price, property.currency, i18n.language)}
          </p>
          <Button
            type="button"
            size="sm"
            variant={property.isFavorite ? 'primary' : 'secondary'}
            disabled={isPending}
            onClick={() => void toggleFavorite(property.id, property.isFavorite)}
            aria-pressed={property.isFavorite}
          >
            {property.isFavorite ? t('properties.removeFavorite') : t('properties.addFavorite')}
          </Button>
        </div>

        <h3 className={styles.title}>
          <Link to={propertyDetailPath(property.id)}>{property.title}</Link>
        </h3>
        <p className={styles.meta}>
          {property.city}, {property.country}
        </p>
        <p className={styles.stats}>
          <span>{t('properties.bedrooms', { count: property.bedrooms })}</span>
          <span>{t('properties.bathrooms', { count: property.bathrooms })}</span>
          <span>{t('properties.area', { value: property.areaSqm })}</span>
        </p>
      </div>
    </article>
  )
}
