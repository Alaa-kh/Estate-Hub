import { PropertyCard } from '@/features/properties/components/PropertyCard'
import type { Property } from '@/features/properties/types/property'
import { Reveal } from '@/shared/components/Reveal/Reveal'
import styles from '@/features/properties/components/PropertyGrid.module.scss'

interface PropertyGridProps {
  items: Property[]
}

export function PropertyGrid({ items }: PropertyGridProps) {
  return (
    <div className={styles.grid}>
      {items.map((property, index) => (
        <Reveal
          key={property.id}
          delayMs={Math.min(index, 8) * 90}
          variant={index % 2 === 0 ? 'scale' : 'up'}
        >
          <PropertyCard property={property} />
        </Reveal>
      ))}
    </div>
  )
}
