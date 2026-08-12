import type { CurrencyCode, ListingType, PropertyStatus, PropertyType } from '@/features/properties/types/property'
import type { UserRole } from '@/features/auth/types/user'

export interface MockUser {
  id: string
  email: string
  password: string
  fullName: string
  role: UserRole
  phone: string | null
  createdAt: string
}

export interface MockProperty {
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
  createdAt: string
  updatedAt: string
}

export interface MockDatabase {
  users: MockUser[]
  properties: MockProperty[]
  favorites: Array<{ userId: string; propertyId: string }>
}

const AGENT_ID = 'user-agent-001'
const BUYER_ID = 'user-buyer-001'
const NOW = '2026-01-15T10:00:00.000Z'

export function createSeedDatabase(): MockDatabase {
  const properties: MockProperty[] = [
    {
      id: 'prop-001',
      title: 'Marina Sky Residence',
      description:
        'Floor-to-ceiling glass wraps this marina-facing apartment with open living space, a chef kitchen, and private balcony sunsets.',
      price: 1850000,
      currency: 'AED',
      listingType: 'sale',
      propertyType: 'apartment',
      status: 'available',
      bedrooms: 2,
      bathrooms: 2,
      areaSqm: 128,
      city: 'Dubai',
      country: 'UAE',
      address: 'Dubai Marina, Tower 7',
      latitude: 25.0805,
      longitude: 55.1403,
      images: [
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=80',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80',
      ],
      amenities: ['pool', 'gym', 'parking', 'concierge'],
      agentId: AGENT_ID,
      featured: true,
      createdAt: NOW,
      updatedAt: NOW,
    },
    {
      id: 'prop-002',
      title: 'Palm Frond Villa',
      description:
        'A private villa with landscaped courtyard, infinity edge pool, and staff quarters on the Palm coastline.',
      price: 12500000,
      currency: 'AED',
      listingType: 'sale',
      propertyType: 'villa',
      status: 'available',
      bedrooms: 5,
      bathrooms: 6,
      areaSqm: 620,
      city: 'Dubai',
      country: 'UAE',
      address: 'Palm Jumeirah, Frond N',
      latitude: 25.1124,
      longitude: 55.139,
      images: [
        'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80',
      ],
      amenities: ['pool', 'garden', 'garage', 'smart-home'],
      agentId: AGENT_ID,
      featured: true,
      createdAt: NOW,
      updatedAt: NOW,
    },
    {
      id: 'prop-003',
      title: 'Riyadh Business Loft',
      description:
        'Corner loft in the financial district with modular workspace, city views, and secured parking.',
      price: 9800,
      currency: 'SAR',
      listingType: 'rent',
      propertyType: 'commercial',
      status: 'available',
      bedrooms: 0,
      bathrooms: 2,
      areaSqm: 210,
      city: 'Riyadh',
      country: 'Saudi Arabia',
      address: 'King Fahd Road, Olaya',
      latitude: 24.7136,
      longitude: 46.6753,
      images: ['https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80'],
      amenities: ['parking', 'security', 'fiber'],
      agentId: AGENT_ID,
      featured: false,
      createdAt: NOW,
      updatedAt: NOW,
    },
    {
      id: 'prop-004',
      title: 'Corniche Studio Escape',
      description:
        'Light-filled studio steps from the corniche promenade — ideal for professionals seeking a turnkey rental.',
      price: 4200,
      currency: 'AED',
      listingType: 'rent',
      propertyType: 'studio',
      status: 'available',
      bedrooms: 0,
      bathrooms: 1,
      areaSqm: 48,
      city: 'Abu Dhabi',
      country: 'UAE',
      address: 'Corniche Road West',
      latitude: 24.4764,
      longitude: 54.3705,
      images: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80'],
      amenities: ['gym', 'parking'],
      agentId: AGENT_ID,
      featured: true,
      createdAt: NOW,
      updatedAt: NOW,
    },
    {
      id: 'prop-005',
      title: 'Jeddah Garden Townhouse',
      description:
        'Family townhouse with private garden, three ensuite bedrooms, and walking access to community parks.',
      price: 2450000,
      currency: 'SAR',
      listingType: 'sale',
      propertyType: 'townhouse',
      status: 'pending',
      bedrooms: 3,
      bathrooms: 4,
      areaSqm: 280,
      city: 'Jeddah',
      country: 'Saudi Arabia',
      address: 'Al-Rawdah District',
      latitude: 21.5433,
      longitude: 39.1728,
      images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80'],
      amenities: ['garden', 'parking', 'storage'],
      agentId: AGENT_ID,
      featured: false,
      createdAt: NOW,
      updatedAt: NOW,
    },
    {
      id: 'prop-006',
      title: 'Desert Horizon Plot',
      description:
        'Ready-to-build residential plot with approved utilities and panoramic desert ridge views.',
      price: 890000,
      currency: 'AED',
      listingType: 'sale',
      propertyType: 'land',
      status: 'available',
      bedrooms: 0,
      bathrooms: 0,
      areaSqm: 1500,
      city: 'Sharjah',
      country: 'UAE',
      address: 'Tilal City Extension',
      latitude: 25.3463,
      longitude: 55.4209,
      images: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&q=80'],
      amenities: ['utilities'],
      agentId: AGENT_ID,
      featured: false,
      createdAt: NOW,
      updatedAt: NOW,
    },
    {
      id: 'prop-007',
      title: 'Downtown Glass Penthouse',
      description:
        'Double-height penthouse with private elevator, terrace dining, and skyline views across the business bay.',
      price: 7800000,
      currency: 'AED',
      listingType: 'sale',
      propertyType: 'apartment',
      status: 'available',
      bedrooms: 4,
      bathrooms: 5,
      areaSqm: 410,
      city: 'Dubai',
      country: 'UAE',
      address: 'Business Bay, Skyline Tower',
      latitude: 25.185,
      longitude: 55.27,
      images: [
        'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&q=80',
        'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200&q=80',
      ],
      amenities: ['pool', 'gym', 'concierge', 'smart-home'],
      agentId: AGENT_ID,
      featured: true,
      createdAt: NOW,
      updatedAt: NOW,
    },
    {
      id: 'prop-008',
      title: 'Saadiyat Coastal Flat',
      description:
        'Bright two-bedroom flat near cultural district beaches with community tennis and lagoon access.',
      price: 9500,
      currency: 'AED',
      listingType: 'rent',
      propertyType: 'apartment',
      status: 'available',
      bedrooms: 2,
      bathrooms: 2,
      areaSqm: 145,
      city: 'Abu Dhabi',
      country: 'UAE',
      address: 'Saadiyat Island',
      latitude: 24.538,
      longitude: 54.435,
      images: ['https://images.unsplash.com/photo-1560184897-ae75f418493e?w=1200&q=80'],
      amenities: ['beach', 'parking', 'gym'],
      agentId: AGENT_ID,
      featured: true,
      createdAt: NOW,
      updatedAt: NOW,
    },
    {
      id: 'prop-009',
      title: 'Olaya Executive Suite',
      description:
        'Furnished executive suite with meeting nook, high-speed fiber, and lobby security for visiting teams.',
      price: 6200,
      currency: 'SAR',
      listingType: 'rent',
      propertyType: 'apartment',
      status: 'available',
      bedrooms: 1,
      bathrooms: 1,
      areaSqm: 78,
      city: 'Riyadh',
      country: 'Saudi Arabia',
      address: 'Olaya Street',
      latitude: 24.7,
      longitude: 46.68,
      images: ['https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200&q=80'],
      amenities: ['fiber', 'security', 'parking'],
      agentId: AGENT_ID,
      featured: false,
      createdAt: NOW,
      updatedAt: NOW,
    },
    {
      id: 'prop-010',
      title: 'Al-Balad Heritage Villa',
      description:
        'Restored family villa with courtyard fountain, four bedrooms, and walking access to the historic district.',
      price: 3200000,
      currency: 'SAR',
      listingType: 'sale',
      propertyType: 'villa',
      status: 'available',
      bedrooms: 4,
      bathrooms: 4,
      areaSqm: 360,
      city: 'Jeddah',
      country: 'Saudi Arabia',
      address: 'Al-Balad Edge',
      latitude: 21.485,
      longitude: 39.19,
      images: ['https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80'],
      amenities: ['garden', 'parking', 'storage'],
      agentId: AGENT_ID,
      featured: true,
      createdAt: NOW,
      updatedAt: NOW,
    },
  ]

  return {
    users: [
      {
        id: AGENT_ID,
        email: 'agent@estatehub.com',
        password: 'Password123!',
        fullName: 'Sara Al-Mansouri',
        role: 'agent',
        phone: '+971501234567',
        createdAt: NOW,
      },
      {
        id: BUYER_ID,
        email: 'buyer@estatehub.com',
        password: 'Password123!',
        fullName: 'Omar Hassan',
        role: 'buyer',
        phone: '+966501112233',
        createdAt: NOW,
      },
    ],
    properties,
    favorites: [],
  }
}
