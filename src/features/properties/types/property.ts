export type PropertyStatus = 'available' | 'pending' | 'sold'
export type PropertyType = 'apartment' | 'villa' | 'townhouse' | 'studio' | 'land' | 'commercial'
export type ListingType = 'sale' | 'rent'
export type CurrencyCode = 'USD' | 'AED' | 'SAR'

export interface Property {
  id: string
  title: string
  description: string
  price: number
  currency: CurrencyCode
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
  isFavorite: boolean
  createdAt: string
  updatedAt: string
}

export interface PropertyDto {
  id: string
  title: string
  description: string
  price: number
  currency: CurrencyCode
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
  isFavorite: boolean
  createdAt: string
  updatedAt: string
}

export interface PropertyFilters {
  q?: string
  city?: string
  listingType?: ListingType | ''
  propertyType?: PropertyType | ''
  minPrice?: string
  maxPrice?: string
  bedrooms?: string
  featured?: boolean
  page?: number
  pageSize?: number
}

export interface Pagination {
  page: number
  pageSize: number
  total: number
  totalPages: number
}

export interface PropertyListResult {
  items: Property[]
  pagination: Pagination
}

export interface CreatePropertyInput {
  title: string
  description: string
  price: number
  currency: CurrencyCode
  listingType: ListingType
  propertyType: PropertyType
  bedrooms: number
  bathrooms: number
  areaSqm: number
  city: string
  country: string
  address: string
  images: string[]
  featured: boolean
}
