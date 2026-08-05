import { useQuery } from '@tanstack/react-query'
import { propertiesService } from '@/features/properties/services/propertiesService'
import { QUERY_KEYS } from '@/shared/constants/queryKeys'

export function useProperty(id: string | undefined) {
  return useQuery({
    queryKey: QUERY_KEYS.properties.detail(id ?? ''),
    queryFn: () => propertiesService.getById(id!),
    enabled: Boolean(id),
  })
}
