import { useCallback, useMemo, useState } from 'react'
import type { ListingType, PropertyFilters, PropertyType } from '@/features/properties/types/property'

const DEFAULT_FILTERS: PropertyFilters = {
  q: '',
  city: '',
  listingType: '',
  propertyType: '',
  minPrice: '',
  maxPrice: '',
  bedrooms: '',
  page: 1,
  pageSize: 12,
}

export function usePropertyFilters(initial?: Partial<PropertyFilters>) {
  const [filters, setFilters] = useState<PropertyFilters>({
    ...DEFAULT_FILTERS,
    ...initial,
  })

  const setQuery = useCallback((q: string) => {
    setFilters((prev) => ({ ...prev, q, page: 1 }))
  }, [])

  const setCity = useCallback((city: string) => {
    setFilters((prev) => ({ ...prev, city, page: 1 }))
  }, [])

  const setListingType = useCallback((listingType: ListingType | '') => {
    setFilters((prev) => ({ ...prev, listingType, page: 1 }))
  }, [])

  const setPropertyType = useCallback((propertyType: PropertyType | '') => {
    setFilters((prev) => ({ ...prev, propertyType, page: 1 }))
  }, [])

  const setMinPrice = useCallback((minPrice: string) => {
    setFilters((prev) => ({ ...prev, minPrice, page: 1 }))
  }, [])

  const setMaxPrice = useCallback((maxPrice: string) => {
    setFilters((prev) => ({ ...prev, maxPrice, page: 1 }))
  }, [])

  const setBedrooms = useCallback((bedrooms: string) => {
    setFilters((prev) => ({ ...prev, bedrooms, page: 1 }))
  }, [])

  const setPage = useCallback((page: number) => {
    setFilters((prev) => ({ ...prev, page }))
  }, [])

  const clear = useCallback(() => {
    setFilters({ ...DEFAULT_FILTERS })
  }, [])

  const queryFilters = useMemo(() => filters, [filters])

  return {
    filters: queryFilters,
    setQuery,
    setCity,
    setListingType,
    setPropertyType,
    setMinPrice,
    setMaxPrice,
    setBedrooms,
    setPage,
    clear,
  }
}
