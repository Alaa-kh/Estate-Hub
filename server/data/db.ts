import bcrypt from 'bcryptjs'
import { randomUUID } from 'node:crypto'
import type { Database, PropertyRecord, UserRecord } from '../types.js'

const db: Database = {
  users: [],
  properties: [],
  favorites: [],
}

let seeded = false

export function getDb(): Database {
  return db
}

export function findUserByEmail(email: string): UserRecord | undefined {
  return db.users.find((user) => user.email.toLowerCase() === email.toLowerCase())
}

export function findUserById(id: string): UserRecord | undefined {
  return db.users.find((user) => user.id === id)
}

export function findPropertyById(id: string): PropertyRecord | undefined {
  return db.properties.find((property) => property.id === id)
}

export function seedDatabase(): void {
  if (seeded) return

  const passwordHash = bcrypt.hashSync('Password123!', 10)

  const agent: UserRecord = {
    id: randomUUID(),
    email: 'agent@estatehub.com',
    passwordHash,
    fullName: 'Sara Al-Mansouri',
    role: 'agent',
    phone: '+971501234567',
    createdAt: new Date().toISOString(),
  }

  const buyer: UserRecord = {
    id: randomUUID(),
    email: 'buyer@estatehub.com',
    passwordHash,
    fullName: 'Omar Hassan',
    role: 'buyer',
    phone: '+966501112233',
    createdAt: new Date().toISOString(),
  }

  db.users.push(agent, buyer)

  const now = new Date().toISOString()
  const seedProperties: Omit<PropertyRecord, 'id' | 'agentId' | 'createdAt' | 'updatedAt'>[] = [
    {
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
      featured: true,
    },
    {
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
      featured: true,
    },
    {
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
      images: [
        'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80',
      ],
      amenities: ['parking', 'security', 'fiber'],
      featured: false,
    },
    {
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
      images: [
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80',
      ],
      amenities: ['gym', 'parking'],
      featured: true,
    },
    {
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
      images: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80',
      ],
      amenities: ['garden', 'parking', 'storage'],
      featured: false,
    },
    {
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
      images: [
        'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&q=80',
      ],
      amenities: ['utilities'],
      featured: false,
    },
    {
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
      featured: true,
    },
    {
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
      images: [
        'https://images.unsplash.com/photo-1560184897-ae75f418493e?w=1200&q=80',
      ],
      amenities: ['beach', 'parking', 'gym'],
      featured: true,
    },
    {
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
      images: [
        'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200&q=80',
      ],
      amenities: ['fiber', 'security', 'parking'],
      featured: false,
    },
    {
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
      images: [
        'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
      ],
      amenities: ['garden', 'parking', 'storage'],
      featured: true,
    },
  ]

  for (const item of seedProperties) {
    db.properties.push({
      ...item,
      id: randomUUID(),
      agentId: agent.id,
      createdAt: now,
      updatedAt: now,
    })
  }

  seeded = true
}
