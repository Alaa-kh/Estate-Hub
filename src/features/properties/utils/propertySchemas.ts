import { z } from 'zod'

export const createPropertySchema = z.object({
  title: z.string().min(3),
  description: z.string().min(20),
  price: z.coerce.number().positive(),
  currency: z.enum(['USD', 'AED', 'SAR']),
  listingType: z.enum(['sale', 'rent']),
  propertyType: z.enum(['apartment', 'villa', 'townhouse', 'studio', 'land', 'commercial']),
  bedrooms: z.coerce.number().min(0),
  bathrooms: z.coerce.number().min(0),
  areaSqm: z.coerce.number().positive(),
  city: z.string().min(2),
  country: z.string().min(2),
  address: z.string().min(3),
  imageUrl: z.string().url().or(z.literal('')),
  featured: z.boolean(),
})

export type CreatePropertyFormValues = z.infer<typeof createPropertySchema>
