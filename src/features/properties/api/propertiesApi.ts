import { apiClient } from '@/shared/api/apiClient'
import type {
  CreatePropertyInput,
  PropertyDto,
  PropertyFilters,
} from '@/features/properties/types/property'

function toQuery(filters: PropertyFilters): Record<string, string> {
  const query: Record<string, string> = {}

  if (filters.q) query.q = filters.q
  if (filters.city) query.city = filters.city
  if (filters.listingType) query.listingType = filters.listingType
  if (filters.propertyType) query.propertyType = filters.propertyType
  if (filters.minPrice) query.minPrice = filters.minPrice
  if (filters.maxPrice) query.maxPrice = filters.maxPrice
  if (filters.bedrooms) query.bedrooms = filters.bedrooms
  if (filters.featured) query.featured = 'true'
  if (filters.page) query.page = String(filters.page)
  if (filters.pageSize) query.pageSize = String(filters.pageSize)

  return query
}

export const propertiesApi = {
  list(filters: PropertyFilters = {}) {
    return apiClient.get<{
      items: PropertyDto[]
      pagination: {
        page: number
        pageSize: number
        total: number
        totalPages: number
      }
    }>('/properties', { params: toQuery(filters) })
  },
  getById(id: string) {
    return apiClient.get<{ property: PropertyDto }>(`/properties/${id}`)
  },
  create(input: CreatePropertyInput) {
    return apiClient.post<{ property: PropertyDto }>('/properties', input)
  },
}
