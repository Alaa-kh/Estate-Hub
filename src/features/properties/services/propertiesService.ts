import { propertiesApi } from '@/features/properties/api/propertiesApi'
import type {
  CreatePropertyInput,
  Property,
  PropertyFilters,
  PropertyListResult,
} from '@/features/properties/types/property'
import { mapPropertyDto } from '@/features/properties/utils/mappers'
import { mapApiError } from '@/shared/errors/mapApiError'

export const propertiesService = {
  async list(filters: PropertyFilters = {}): Promise<PropertyListResult> {
    try {
      const { data } = await propertiesApi.list(filters)
      return {
        items: data.items.map(mapPropertyDto),
        pagination: data.pagination,
      }
    } catch (error) {
      throw mapApiError(error)
    }
  },

  async getById(id: string): Promise<Property> {
    try {
      const { data } = await propertiesApi.getById(id)
      return mapPropertyDto(data.property)
    } catch (error) {
      throw mapApiError(error)
    }
  },

  async create(input: CreatePropertyInput): Promise<Property> {
    try {
      const { data } = await propertiesApi.create(input)
      return mapPropertyDto(data.property)
    } catch (error) {
      throw mapApiError(error)
    }
  },
}
