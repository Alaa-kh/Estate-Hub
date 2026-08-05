export const ROUTES = {
  home: '/',
  properties: '/properties',
  propertyDetail: '/properties/:id',
  favorites: '/favorites',
  createProperty: '/listings/new',
  login: '/login',
  register: '/register',
  profile: '/profile',
} as const

export function propertyDetailPath(id: string): string {
  return `/properties/${id}`
}
