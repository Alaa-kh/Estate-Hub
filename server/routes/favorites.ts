import { Router } from 'express'
import { findPropertyById, getDb } from '../data/db.js'
import { requireAuth, type AuthenticatedRequest } from '../middleware/auth.js'

export const favoritesRouter = Router()

favoritesRouter.get('/', requireAuth, (req: AuthenticatedRequest, res) => {
  const db = getDb()
  const favoriteIds = db.favorites
    .filter((f) => f.userId === req.user!.id)
    .map((f) => f.propertyId)

  const items = db.properties
    .filter((p) => favoriteIds.includes(p.id))
    .map((property) => ({ ...property, isFavorite: true }))

  res.json({ items })
})

favoritesRouter.post('/:propertyId', requireAuth, (req: AuthenticatedRequest, res) => {
  const property = findPropertyById(req.params.propertyId!)
  if (!property) {
    res.status(404).json({ message: 'Property not found', code: 'NOT_FOUND' })
    return
  }

  const db = getDb()
  const exists = db.favorites.some(
    (f) => f.userId === req.user!.id && f.propertyId === property.id,
  )

  if (!exists) {
    db.favorites.push({ userId: req.user!.id, propertyId: property.id })
  }

  res.status(201).json({ property: { ...property, isFavorite: true } })
})

favoritesRouter.delete('/:propertyId', requireAuth, (req: AuthenticatedRequest, res) => {
  const db = getDb()
  db.favorites = db.favorites.filter(
    (f) => !(f.userId === req.user!.id && f.propertyId === req.params.propertyId),
  )
  res.status(204).send()
})
