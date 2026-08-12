import { STORAGE_KEYS } from '@/shared/constants/storageKeys'
import { createSeedDatabase, type MockDatabase } from '@/shared/api/mock/seed'

export function loadMockDatabase(): MockDatabase {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.mockDb)
    if (raw) {
      return JSON.parse(raw) as MockDatabase
    }
  } catch {
    // Fall through to seed.
  }

  const seeded = createSeedDatabase()
  saveMockDatabase(seeded)
  return seeded
}

export function saveMockDatabase(db: MockDatabase): void {
  localStorage.setItem(STORAGE_KEYS.mockDb, JSON.stringify(db))
}
