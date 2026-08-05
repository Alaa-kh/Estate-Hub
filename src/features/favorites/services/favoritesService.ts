import { favoritesApi } from '@/features/favorites/api/favoritesApi'
import type { Property } from '@/features/properties/types/property'
import { mapPropertyDto } from '@/features/properties/utils/mappers'
import { mapApiError } from '@/shared/errors/mapApiError'

export const favoritesService = {
  async list(): Promise<Property[]> {
    try {
      const { data } = await favoritesApi.list()
      return data.items.map(mapPropertyDto)
    } catch (error) {
      throw mapApiError(error)
    }
  },

  async add(propertyId: string): Promise<Property> {
    try {
      const { data } = await favoritesApi.add(propertyId)
      return mapPropertyDto(data.property)
    } catch (error) {
      throw mapApiError(error)
    }
  },

  async remove(propertyId: string): Promise<void> {
    try {
      await favoritesApi.remove(propertyId)
    } catch (error) {
      throw mapApiError(error)
    }
  },
}
