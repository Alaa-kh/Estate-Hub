import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { propertiesService } from '@/features/properties/services/propertiesService'
import type { CreatePropertyInput } from '@/features/properties/types/property'
import { QUERY_KEYS } from '@/shared/constants/queryKeys'
import { propertyDetailPath } from '@/shared/constants/routes'
import { isAppError } from '@/shared/errors/AppError'
import { errorMessageKey } from '@/shared/utils/errorMessageKey'

export function useCreateProperty() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const mutation = useMutation({
    mutationFn: (input: CreatePropertyInput) => propertiesService.create(input),
    onSuccess: async (property) => {
      await queryClient.invalidateQueries({ queryKey: QUERY_KEYS.properties.all })
      navigate(propertyDetailPath(property.id))
    },
  })

  const errorKey =
    mutation.error && isAppError(mutation.error)
      ? errorMessageKey(mutation.error.code)
      : mutation.error
        ? 'errors.generic'
        : null

  return {
    createProperty: mutation.mutateAsync,
    isPending: mutation.isPending,
    errorKey,
  }
}
