import type { InternalAxiosRequestConfig } from 'axios'
import type { UserRole } from '@/features/auth/types/user'
import type { ListingType, PropertyType } from '@/features/properties/types/property'
import type { MockProperty, MockUser } from '@/shared/api/mock/seed'
import { loadMockDatabase, saveMockDatabase } from '@/shared/api/mock/store'

interface MockResult {
  status: number
  data: unknown
}

interface TokenPayload {
  sub: string
  role: UserRole
  email: string
}

type MockDatabase = ReturnType<typeof loadMockDatabase>

function createId(prefix: string): string {
  return `${prefix}-${crypto.randomUUID()}`
}

function encodeToken(payload: TokenPayload, kind: 'access' | 'refresh'): string {
  return `mock.${kind}.${btoa(JSON.stringify(payload))}`
}

function decodeToken(token: string): TokenPayload | null {
  const parts = token.split('.')
  if (parts.length !== 3 || parts[0] !== 'mock') return null
  try {
    return JSON.parse(atob(parts[2]!)) as TokenPayload
  } catch {
    return null
  }
}

function toPublicUser(user: MockUser) {
  return {
    id: user.id,
    email: user.email,
    fullName: user.fullName,
    role: user.role,
    phone: user.phone,
    createdAt: user.createdAt,
  }
}

function authResponse(user: MockUser) {
  const payload: TokenPayload = { sub: user.id, role: user.role, email: user.email }
  return {
    user: toPublicUser(user),
    accessToken: encodeToken(payload, 'access'),
    refreshToken: encodeToken(payload, 'refresh'),
  }
}

function getBearerUserId(config: InternalAxiosRequestConfig): string | null {
  const header = config.headers?.Authorization ?? config.headers?.authorization
  const value = typeof header === 'string' ? header : undefined
  if (!value?.startsWith('Bearer ')) return null
  return decodeToken(value.slice(7))?.sub ?? null
}

function resolvePathAndQuery(config: InternalAxiosRequestConfig): {
  path: string
  query: URLSearchParams
} {
  const base = (config.baseURL ?? '').replace(/\/$/, '')
  const url = config.url ?? '/'
  const absolute = url.startsWith('http') ? url : `${base}${url.startsWith('/') ? '' : '/'}${url}`

  let pathname = absolute
  let search = ''

  try {
    if (absolute.startsWith('http')) {
      const parsed = new URL(absolute)
      pathname = parsed.pathname
      search = parsed.search
    } else {
      const [pathPart = '/', queryPart = ''] = absolute.split('?')
      pathname = pathPart
      search = queryPart ? `?${queryPart}` : ''
    }
  } catch {
    pathname = absolute.split('?')[0] ?? '/'
  }

  const query = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search)
  const params = config.params as Record<string, string | number | boolean | undefined> | undefined
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== null && value !== '') {
        query.set(key, String(value))
      }
    }
  }

  const path = pathname.replace(/^\/api/, '') || '/'
  return { path: path.startsWith('/') ? path : `/${path}`, query }
}

function withFavorite(
  property: MockProperty,
  userId: string | null,
  favorites: MockDatabase['favorites'],
) {
  return {
    ...property,
    isFavorite: userId
      ? favorites.some((f) => f.userId === userId && f.propertyId === property.id)
      : false,
  }
}

function parseBody(config: InternalAxiosRequestConfig): Record<string, unknown> {
  if (!config.data) return {}
  if (typeof config.data === 'string') {
    try {
      return JSON.parse(config.data) as Record<string, unknown>
    } catch {
      return {}
    }
  }
  return config.data as Record<string, unknown>
}

function handleAuth(
  method: string,
  path: string,
  body: Record<string, unknown>,
  config: InternalAxiosRequestConfig,
  db: MockDatabase,
): MockResult | null {
  if (method === 'post' && path === '/auth/register') {
    const email = String(body.email ?? '')
    const password = String(body.password ?? '')
    const fullName = String(body.fullName ?? '')
    const role = body.role === 'agent' ? 'agent' : 'buyer'
    const phone = body.phone ? String(body.phone) : null

    if (!email || !password || !fullName) {
      return {
        status: 400,
        data: { message: 'Email, password, and full name are required', code: 'VALIDATION_ERROR' },
      }
    }
    if (password.length < 8) {
      return {
        status: 400,
        data: { message: 'Password must be at least 8 characters', code: 'VALIDATION_ERROR' },
      }
    }
    if (db.users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { status: 409, data: { message: 'Email already registered', code: 'EMAIL_TAKEN' } }
    }

    const user: MockUser = {
      id: createId('user'),
      email: email.toLowerCase().trim(),
      password,
      fullName: fullName.trim(),
      role,
      phone,
      createdAt: new Date().toISOString(),
    }
    db.users.push(user)
    saveMockDatabase(db)
    return { status: 201, data: authResponse(user) }
  }

  if (method === 'post' && path === '/auth/login') {
    const email = String(body.email ?? '')
    const password = String(body.password ?? '')
    if (!email || !password) {
      return {
        status: 400,
        data: { message: 'Email and password are required', code: 'VALIDATION_ERROR' },
      }
    }
    const user = db.users.find((u) => u.email.toLowerCase() === email.toLowerCase())
    if (!user || user.password !== password) {
      return {
        status: 401,
        data: { message: 'Invalid email or password', code: 'INVALID_CREDENTIALS' },
      }
    }
    return { status: 200, data: authResponse(user) }
  }

  if (method === 'get' && path === '/auth/me') {
    const userId = getBearerUserId(config)
    const user = userId ? db.users.find((u) => u.id === userId) : undefined
    if (!user) {
      return { status: 401, data: { message: 'Unauthorized', code: 'UNAUTHORIZED' } }
    }
    return { status: 200, data: { user: toPublicUser(user) } }
  }

  if (method === 'post' && path === '/auth/refresh') {
    const refreshToken = String(body.refreshToken ?? '')
    const payload = decodeToken(refreshToken)
    const user = payload ? db.users.find((u) => u.id === payload.sub) : undefined
    if (!user) {
      return {
        status: 401,
        data: { message: 'Invalid or expired refresh token', code: 'UNAUTHORIZED' },
      }
    }
    return { status: 200, data: authResponse(user) }
  }

  return null
}

function handleProperties(
  method: string,
  path: string,
  query: URLSearchParams,
  body: Record<string, unknown>,
  config: InternalAxiosRequestConfig,
  db: MockDatabase,
): MockResult | null {
  const userId = getBearerUserId(config)

  if (method === 'get' && path === '/properties') {
    let items = [...db.properties]
    const q = query.get('q')
    const city = query.get('city')
    const listingType = query.get('listingType') as ListingType | null
    const propertyType = query.get('propertyType') as PropertyType | null
    const minPrice = query.get('minPrice')
    const maxPrice = query.get('maxPrice')
    const bedrooms = query.get('bedrooms')
    const featured = query.get('featured')
    const page = Math.max(1, Number(query.get('page') ?? 1) || 1)
    const pageSize = Math.min(50, Math.max(1, Number(query.get('pageSize') ?? 12) || 12))

    if (q) {
      const term = q.toLowerCase()
      items = items.filter(
        (p) =>
          p.title.toLowerCase().includes(term) ||
          p.description.toLowerCase().includes(term) ||
          p.city.toLowerCase().includes(term) ||
          p.address.toLowerCase().includes(term),
      )
    }
    if (city) items = items.filter((p) => p.city.toLowerCase() === city.toLowerCase())
    if (listingType) items = items.filter((p) => p.listingType === listingType)
    if (propertyType) items = items.filter((p) => p.propertyType === propertyType)
    items = items.filter((p) => p.status !== 'sold')
    if (minPrice) items = items.filter((p) => p.price >= Number(minPrice))
    if (maxPrice) items = items.filter((p) => p.price <= Number(maxPrice))
    if (bedrooms) items = items.filter((p) => p.bedrooms >= Number(bedrooms))
    if (featured === 'true') items = items.filter((p) => p.featured)

    items.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
    const start = (page - 1) * pageSize
    const paged = items.slice(start, start + pageSize)

    return {
      status: 200,
      data: {
        items: paged.map((property) => withFavorite(property, userId, db.favorites)),
        pagination: {
          page,
          pageSize,
          total: items.length,
          totalPages: Math.ceil(items.length / pageSize) || 1,
        },
      },
    }
  }

  const propertyMatch = path.match(/^\/properties\/([^/]+)$/)
  if (method === 'get' && propertyMatch) {
    const property = db.properties.find((p) => p.id === propertyMatch[1])
    if (!property) {
      return { status: 404, data: { message: 'Property not found', code: 'NOT_FOUND' } }
    }
    return { status: 200, data: { property: withFavorite(property, userId, db.favorites) } }
  }

  if (method === 'post' && path === '/properties') {
    const user = userId ? db.users.find((u) => u.id === userId) : undefined
    if (!user) {
      return { status: 401, data: { message: 'Unauthorized', code: 'UNAUTHORIZED' } }
    }
    if (user.role !== 'agent') {
      return { status: 403, data: { message: 'Agents only', code: 'FORBIDDEN' } }
    }
    if (!body.title || !body.description || body.price == null || !body.city || !body.address) {
      return {
        status: 400,
        data: { message: 'Missing required property fields', code: 'VALIDATION_ERROR' },
      }
    }

    const now = new Date().toISOString()
    const property: MockProperty = {
      id: createId('prop'),
      title: String(body.title).trim(),
      description: String(body.description).trim(),
      price: Number(body.price),
      currency: (body.currency as MockProperty['currency']) ?? 'AED',
      listingType: (body.listingType as ListingType) ?? 'sale',
      propertyType: (body.propertyType as PropertyType) ?? 'apartment',
      status: 'available',
      bedrooms: Number(body.bedrooms ?? 0),
      bathrooms: Number(body.bathrooms ?? 0),
      areaSqm: Number(body.areaSqm ?? 0),
      city: String(body.city).trim(),
      country: String(body.country ?? 'UAE').trim(),
      address: String(body.address).trim(),
      latitude: Number(body.latitude ?? 0),
      longitude: Number(body.longitude ?? 0),
      images:
        Array.isArray(body.images) && body.images.length > 0
          ? (body.images as string[])
          : ['https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80'],
      amenities: Array.isArray(body.amenities) ? (body.amenities as string[]) : [],
      agentId: user.id,
      featured: Boolean(body.featured),
      createdAt: now,
      updatedAt: now,
    }

    db.properties.unshift(property)
    saveMockDatabase(db)
    return { status: 201, data: { property: { ...property, isFavorite: false } } }
  }

  return null
}

function handleFavorites(
  method: string,
  path: string,
  config: InternalAxiosRequestConfig,
  db: MockDatabase,
): MockResult | null {
  if (!path.startsWith('/favorites')) return null

  const userId = getBearerUserId(config)
  if (!userId || !db.users.some((u) => u.id === userId)) {
    return { status: 401, data: { message: 'Unauthorized', code: 'UNAUTHORIZED' } }
  }

  if (method === 'get' && path === '/favorites') {
    const favoriteIds = db.favorites.filter((f) => f.userId === userId).map((f) => f.propertyId)
    const items = db.properties
      .filter((p) => favoriteIds.includes(p.id))
      .map((property) => ({ ...property, isFavorite: true }))
    return { status: 200, data: { items } }
  }

  const favoriteMatch = path.match(/^\/favorites\/([^/]+)$/)
  if (!favoriteMatch) return null

  const propertyId = favoriteMatch[1]!
  const property = db.properties.find((p) => p.id === propertyId)

  if (method === 'post') {
    if (!property) {
      return { status: 404, data: { message: 'Property not found', code: 'NOT_FOUND' } }
    }
    const exists = db.favorites.some((f) => f.userId === userId && f.propertyId === propertyId)
    if (!exists) {
      db.favorites.push({ userId, propertyId })
      saveMockDatabase(db)
    }
    return { status: 201, data: { property: { ...property, isFavorite: true } } }
  }

  if (method === 'delete') {
    db.favorites = db.favorites.filter((f) => !(f.userId === userId && f.propertyId === propertyId))
    saveMockDatabase(db)
    return { status: 204, data: null }
  }

  return null
}

export function handleMockRequest(config: InternalAxiosRequestConfig): MockResult {
  const method = (config.method ?? 'get').toLowerCase()
  const { path, query } = resolvePathAndQuery(config)
  const body = parseBody(config)
  const db = loadMockDatabase()

  if (method === 'get' && path === '/health') {
    return { status: 200, data: { status: 'ok', mode: 'mock' } }
  }

  const authResult = handleAuth(method, path, body, config, db)
  if (authResult) return authResult

  const propertiesResult = handleProperties(method, path, query, body, config, db)
  if (propertiesResult) return propertiesResult

  const favoritesResult = handleFavorites(method, path, config, db)
  if (favoritesResult) return favoritesResult

  return {
    status: 404,
    data: {
      message: `Mock route not found: ${method.toUpperCase()} ${path}`,
      code: 'NOT_FOUND',
    },
  }
}
