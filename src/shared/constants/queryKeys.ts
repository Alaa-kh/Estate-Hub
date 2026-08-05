import type { PropertyFilters } from '@/features/properties/types/property'

export const QUERY_KEYS = {
  properties: {
    all: ['properties'] as const,
    list: (filters: PropertyFilters) => ['properties', 'list', filters] as const,
    detail: (id: string) => ['properties', 'detail', id] as const,
  },
  favorites: {
    all: ['favorites'] as const,
  },
  auth: {
    me: ['auth', 'me'] as const,
  },
} as const
