import { apiClient } from '@/shared/api/apiClient'
import type { PropertyDto } from '@/features/properties/types/property'

export const favoritesApi = {
  list() {
    return apiClient.get<{ items: PropertyDto[] }>('/favorites')
  },
  add(propertyId: string) {
    return apiClient.post<{ property: PropertyDto }>(`/favorites/${propertyId}`)
  },
  remove(propertyId: string) {
    return apiClient.delete(`/favorites/${propertyId}`)
  },
}
