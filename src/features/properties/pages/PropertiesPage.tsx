import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router-dom'
import { PropertyFiltersBar } from '@/features/properties/components/PropertyFilters'
import { PropertyGrid } from '@/features/properties/components/PropertyGrid'
import { useProperties } from '@/features/properties/hooks/useProperties'
import { usePropertyFilters } from '@/features/properties/hooks/usePropertyFilters'
import type { ListingType } from '@/features/properties/types/property'
import { Reveal } from '@/shared/components/Reveal/Reveal'
import { Button } from '@/shared/components/Button/Button'
import { Spinner } from '@/shared/components/Spinner/Spinner'
import { StateMessage } from '@/shared/components/StateMessage/StateMessage'
import { isAppError } from '@/shared/errors/AppError'
import { errorMessageKey } from '@/shared/utils/errorMessageKey'
import styles from '@/features/properties/pages/PropertiesPage.module.scss'

export function PropertiesPage() {
  const { t } = useTranslation()
  const [searchParams] = useSearchParams()
  const cityFromUrl = searchParams.get('city') ?? ''
  const listingTypeParam = searchParams.get('listingType')
  const listingTypeFromUrl: ListingType | '' =
    listingTypeParam === 'sale' || listingTypeParam === 'rent' ? listingTypeParam : ''

  const {
    filters,
    setQuery,
    setCity,
    setListingType,
    setPropertyType,
    setMinPrice,
    setMaxPrice,
    setBedrooms,
    setPage,
    clear,
  } = usePropertyFilters({
    city: cityFromUrl,
    listingType: listingTypeFromUrl,
  })
  const query = useProperties(filters)

  useEffect(() => {
    if (cityFromUrl) {
      setCity(cityFromUrl)
    }
  }, [cityFromUrl, setCity])

  useEffect(() => {
    if (listingTypeFromUrl) {
      setListingType(listingTypeFromUrl)
    }
  }, [listingTypeFromUrl, setListingType])

  return (
    <div className={`container page ${styles.page}`}>
      <Reveal as="header" className={styles.header}>
        <h1>{t('properties.title')}</h1>
        <p>{t('properties.subtitle')}</p>
      </Reveal>

      <Reveal delayMs={80}>
        <PropertyFiltersBar
          values={filters}
          onQueryChange={setQuery}
          onCityChange={setCity}
          onListingTypeChange={setListingType}
          onPropertyTypeChange={setPropertyType}
          onMinPriceChange={setMinPrice}
          onMaxPriceChange={setMaxPrice}
          onBedroomsChange={setBedrooms}
          onClear={clear}
        />
      </Reveal>

      {query.isLoading ? <Spinner /> : null}

      {query.isError ? (
        <StateMessage
          tone="error"
          title={t(
            isAppError(query.error) ? errorMessageKey(query.error.code) : 'errors.generic',
          )}
          onAction={() => void query.refetch()}
        />
      ) : null}

      {query.isSuccess && query.data.items.length === 0 ? (
        <StateMessage
          title={t('properties.empty')}
          onAction={clear}
          actionLabel={t('app.clearFilters')}
        />
      ) : null}

      {query.isSuccess && query.data.items.length > 0 ? (
        <>
          <PropertyGrid items={query.data.items} />
          {query.data.pagination.totalPages > 1 ? (
            <div className={styles.pagination}>
              <Button
                type="button"
                variant="secondary"
                disabled={query.data.pagination.page <= 1}
                onClick={() => setPage(query.data.pagination.page - 1)}
              >
                {t('app.back')}
              </Button>
              <span>
                {query.data.pagination.page} / {query.data.pagination.totalPages}
              </span>
              <Button
                type="button"
                variant="secondary"
                disabled={query.data.pagination.page >= query.data.pagination.totalPages}
                onClick={() => setPage(query.data.pagination.page + 1)}
              >
                {t('app.search')}
              </Button>
            </div>
          ) : null}
        </>
      ) : null}
    </div>
  )
}
