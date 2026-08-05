export type UserRole = 'buyer' | 'agent'

export interface UserRecord {
  id: string
  email: string
  passwordHash: string
  fullName: string
  role: UserRole
  phone: string | null
  createdAt: string
}

export type PropertyStatus = 'available' | 'pending' | 'sold'
export type PropertyType = 'apartment' | 'villa' | 'townhouse' | 'studio' | 'land' | 'commercial'
export type ListingType = 'sale' | 'rent'

export interface PropertyRecord {
  id: string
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
  agentId: string
  featured: boolean
  createdAt: string
  updatedAt: string
}

export interface Database {
  users: UserRecord[]
  properties: PropertyRecord[]
  favorites: Array<{ userId: string; propertyId: string }>
}
