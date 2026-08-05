import { useTranslation } from 'react-i18next'
import type { ListingType, PropertyType } from '@/features/properties/types/property'
import { Button } from '@/shared/components/Button/Button'
import { SelectField } from '@/shared/components/SelectField/SelectField'
import { TextField } from '@/shared/components/TextField/TextField'
import styles from '@/features/properties/components/PropertyFilters.module.scss'

interface PropertyFiltersProps {
  values: {
    q?: string
    city?: string
    listingType?: ListingType | ''
    propertyType?: PropertyType | ''
    minPrice?: string
    maxPrice?: string
    bedrooms?: string
  }
  onQueryChange: (value: string) => void
  onCityChange: (value: string) => void
  onListingTypeChange: (value: ListingType | '') => void
  onPropertyTypeChange: (value: PropertyType | '') => void
  onMinPriceChange: (value: string) => void
  onMaxPriceChange: (value: string) => void
  onBedroomsChange: (value: string) => void
  onClear: () => void
}

const CITIES = ['Dubai', 'Abu Dhabi', 'Riyadh', 'Jeddah', 'Sharjah'] as const

export function PropertyFiltersBar({
  values,
  onQueryChange,
  onCityChange,
  onListingTypeChange,
  onPropertyTypeChange,
  onMinPriceChange,
  onMaxPriceChange,
  onBedroomsChange,
  onClear,
}: PropertyFiltersProps) {
  const { t } = useTranslation()

  return (
    <form
      className={styles.bar}
      onSubmit={(event) => event.preventDefault()}
      aria-label={t('properties.filters.query')}
    >
      <TextField
        label={t('properties.filters.query')}
        value={values.q ?? ''}
        onChange={(event) => onQueryChange(event.target.value)}
      />
      <SelectField
        label={t('properties.filters.city')}
        value={values.city ?? ''}
        onChange={(event) => onCityChange(event.target.value)}
        options={[
          { value: '', label: t('properties.filters.allCities') },
          ...CITIES.map((city) => ({ value: city, label: city })),
        ]}
      />
      <SelectField
        label={t('properties.filters.listingType')}
        value={values.listingType ?? ''}
        onChange={(event) => onListingTypeChange(event.target.value as ListingType | '')}
        options={[
          { value: '', label: t('properties.filters.allTypes') },
          { value: 'sale', label: t('properties.forSale') },
          { value: 'rent', label: t('properties.forRent') },
        ]}
      />
      <SelectField
        label={t('properties.filters.propertyType')}
        value={values.propertyType ?? ''}
        onChange={(event) => onPropertyTypeChange(event.target.value as PropertyType | '')}
        options={[
          { value: '', label: t('properties.filters.allTypes') },
          { value: 'apartment', label: t('properties.types.apartment') },
          { value: 'villa', label: t('properties.types.villa') },
          { value: 'townhouse', label: t('properties.types.townhouse') },
          { value: 'studio', label: t('properties.types.studio') },
          { value: 'land', label: t('properties.types.land') },
          { value: 'commercial', label: t('properties.types.commercial') },
        ]}
      />
      <TextField
        label={t('properties.filters.minPrice')}
        type="number"
        min={0}
        value={values.minPrice ?? ''}
        onChange={(event) => onMinPriceChange(event.target.value)}
      />
      <TextField
        label={t('properties.filters.maxPrice')}
        type="number"
        min={0}
        value={values.maxPrice ?? ''}
        onChange={(event) => onMaxPriceChange(event.target.value)}
      />
      <TextField
        label={t('properties.filters.bedrooms')}
        type="number"
        min={0}
        value={values.bedrooms ?? ''}
        onChange={(event) => onBedroomsChange(event.target.value)}
      />
      <div className={styles.actions}>
        <Button type="button" variant="secondary" onClick={onClear}>
          {t('app.clearFilters')}
        </Button>
      </div>
    </form>
  )
}
