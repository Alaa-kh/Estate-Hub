import { useQuery } from '@tanstack/react-query'
import { propertiesService } from '@/features/properties/services/propertiesService'
import type { PropertyFilters } from '@/features/properties/types/property'
import { QUERY_KEYS } from '@/shared/constants/queryKeys'

export function useProperties(filters: PropertyFilters) {
  return useQuery({
    queryKey: QUERY_KEYS.properties.list(filters),
    queryFn: () => propertiesService.list(filters),
  })
}
