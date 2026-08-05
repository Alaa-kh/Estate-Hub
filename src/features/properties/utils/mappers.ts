import type { Property, PropertyDto } from '@/features/properties/types/property'

export function mapPropertyDto(dto: PropertyDto): Property {
  return {
    id: dto.id,
    title: dto.title,
    description: dto.description,
    price: dto.price,
    currency: dto.currency,
    listingType: dto.listingType,
    propertyType: dto.propertyType,
    status: dto.status,
    bedrooms: dto.bedrooms,
    bathrooms: dto.bathrooms,
    areaSqm: dto.areaSqm,
    city: dto.city,
    country: dto.country,
    address: dto.address,
    latitude: dto.latitude,
    longitude: dto.longitude,
    images: dto.images,
    amenities: dto.amenities,
    agentId: dto.agentId,
    featured: dto.featured,
    isFavorite: dto.isFavorite,
    createdAt: dto.createdAt,
    updatedAt: dto.updatedAt,
  }
}
