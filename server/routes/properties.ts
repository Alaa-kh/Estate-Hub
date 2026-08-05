import { Router } from 'express'
import { randomUUID } from 'node:crypto'
import { findPropertyById, getDb } from '../data/db.js'
import {
  optionalAuth,
  requireAgent,
  requireAuth,
  type AuthenticatedRequest,
} from '../middleware/auth.js'
import type { ListingType, PropertyStatus, PropertyType } from '../types.js'

export const propertiesRouter = Router()

propertiesRouter.get('/', optionalAuth, (req: AuthenticatedRequest, res) => {
  const {
    q,
    city,
    listingType,
    propertyType,
    status,
    minPrice,
    maxPrice,
    bedrooms,
    featured,
    page = '1',
    pageSize = '12',
  } = req.query as Record<string, string | undefined>

  let items = [...getDb().properties]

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

  if (city) {
    items = items.filter((p) => p.city.toLowerCase() === city.toLowerCase())
  }

  if (listingType) {
    items = items.filter((p) => p.listingType === listingType)
  }

  if (propertyType) {
    items = items.filter((p) => p.propertyType === propertyType)
  }

  if (status) {
    items = items.filter((p) => p.status === status)
  } else {
    items = items.filter((p) => p.status !== 'sold')
  }

  if (minPrice) {
    items = items.filter((p) => p.price >= Number(minPrice))
  }

  if (maxPrice) {
    items = items.filter((p) => p.price <= Number(maxPrice))
  }

  if (bedrooms) {
    items = items.filter((p) => p.bedrooms >= Number(bedrooms))
  }

  if (featured === 'true') {
    items = items.filter((p) => p.featured)
  }

  items.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))

  const pageNumber = Math.max(1, Number(page) || 1)
  const size = Math.min(50, Math.max(1, Number(pageSize) || 12))
  const start = (pageNumber - 1) * size
  const paged = items.slice(start, start + size)

  const favoriteIds = new Set(
    req.user
      ? getDb()
          .favorites.filter((f) => f.userId === req.user!.id)
          .map((f) => f.propertyId)
      : [],
  )

  res.json({
    items: paged.map((property) => ({
      ...property,
      isFavorite: favoriteIds.has(property.id),
    })),
    pagination: {
      page: pageNumber,
      pageSize: size,
      total: items.length,
      totalPages: Math.ceil(items.length / size) || 1,
    },
  })
})

propertiesRouter.get('/:id', optionalAuth, (req: AuthenticatedRequest, res) => {
  const property = findPropertyById(req.params.id!)
  if (!property) {
    res.status(404).json({ message: 'Property not found', code: 'NOT_FOUND' })
    return
  }

  const isFavorite = req.user
    ? getDb().favorites.some((f) => f.userId === req.user!.id && f.propertyId === property.id)
    : false

  res.json({ property: { ...property, isFavorite } })
})

propertiesRouter.post('/', requireAuth, requireAgent, (req: AuthenticatedRequest, res) => {
  const body = req.body as Partial<{
    title: string
    description: string
    price: number
    currency: 'USD' | 'AED' | 'SAR'
    listingType: ListingType
    propertyType: PropertyType
    status: PropertyStatus
    bedrooms: number
    bathrooms: number
    areaSqm: number
    city: string
    country: string
    address: string
    latitude: number
    longitude: number
    images: string[]
    amenities: string[]
    featured: boolean
  }>

  if (!body.title || !body.description || body.price == null || !body.city || !body.address) {
    res.status(400).json({ message: 'Missing required property fields', code: 'VALIDATION_ERROR' })
    return
  }

  const now = new Date().toISOString()
  const property = {
    id: randomUUID(),
    title: body.title.trim(),
    description: body.description.trim(),
    price: Number(body.price),
    currency: body.currency ?? 'AED',
    listingType: body.listingType ?? 'sale',
    propertyType: body.propertyType ?? 'apartment',
    status: body.status ?? 'available',
    bedrooms: Number(body.bedrooms ?? 0),
    bathrooms: Number(body.bathrooms ?? 0),
    areaSqm: Number(body.areaSqm ?? 0),
    city: body.city.trim(),
    country: body.country?.trim() || 'UAE',
    address: body.address.trim(),
    latitude: Number(body.latitude ?? 0),
    longitude: Number(body.longitude ?? 0),
    images:
      body.images && body.images.length > 0
        ? body.images
        : ['https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80'],
    amenities: body.amenities ?? [],
    agentId: req.user!.id,
    featured: Boolean(body.featured),
    createdAt: now,
    updatedAt: now,
  }

  getDb().properties.unshift(property)
  res.status(201).json({ property: { ...property, isFavorite: false } })
})

propertiesRouter.patch('/:id', requireAuth, requireAgent, (req: AuthenticatedRequest, res) => {
  const property = findPropertyById(req.params.id!)
  if (!property) {
    res.status(404).json({ message: 'Property not found', code: 'NOT_FOUND' })
    return
  }

  if (property.agentId !== req.user!.id) {
    res.status(403).json({ message: 'You can only edit your own listings', code: 'FORBIDDEN' })
    return
  }

  const body = req.body as Record<string, unknown>
  const updatable = [
    'title',
    'description',
    'price',
    'currency',
    'listingType',
    'propertyType',
    'status',
    'bedrooms',
    'bathrooms',
    'areaSqm',
    'city',
    'country',
    'address',
    'latitude',
    'longitude',
    'images',
    'amenities',
    'featured',
  ] as const

  for (const key of updatable) {
    if (body[key] !== undefined) {
      ;(property as Record<string, unknown>)[key] = body[key]
    }
  }

  property.updatedAt = new Date().toISOString()
  res.json({ property: { ...property, isFavorite: false } })
})

propertiesRouter.delete('/:id', requireAuth, requireAgent, (req: AuthenticatedRequest, res) => {
  const db = getDb()
  const index = db.properties.findIndex((p) => p.id === req.params.id)
  if (index === -1) {
    res.status(404).json({ message: 'Property not found', code: 'NOT_FOUND' })
    return
  }

  const property = db.properties[index]!
  if (property.agentId !== req.user!.id) {
    res.status(403).json({ message: 'You can only delete your own listings', code: 'FORBIDDEN' })
    return
  }

  db.properties.splice(index, 1)
  db.favorites = db.favorites.filter((f) => f.propertyId !== property.id)
  res.status(204).send()
})
