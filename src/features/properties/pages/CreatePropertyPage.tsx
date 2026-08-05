import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { useCreateProperty } from '@/features/properties/hooks/useCreateProperty'
import {
  createPropertySchema,
  type CreatePropertyFormValues,
} from '@/features/properties/utils/propertySchemas'
import { Button } from '@/shared/components/Button/Button'
import { SelectField } from '@/shared/components/SelectField/SelectField'
import { TextField } from '@/shared/components/TextField/TextField'
import styles from '@/features/properties/pages/CreatePropertyPage.module.scss'

export function CreatePropertyPage() {
  const { t } = useTranslation()
  const { createProperty, isPending, errorKey } = useCreateProperty()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreatePropertyFormValues>({
    resolver: zodResolver(createPropertySchema),
    defaultValues: {
      title: '',
      description: '',
      price: 0,
      currency: 'AED',
      listingType: 'sale',
      propertyType: 'apartment',
      bedrooms: 1,
      bathrooms: 1,
      areaSqm: 100,
      city: 'Dubai',
      country: 'UAE',
      address: '',
      imageUrl: '',
      featured: false,
    },
  })

  return (
    <div className={`container page ${styles.page}`}>
      <header className={styles.header}>
        <h1>{t('properties.createTitle')}</h1>
        <p>{t('properties.createSubtitle')}</p>
      </header>

      <form
        className={styles.form}
        onSubmit={handleSubmit(async (values) => {
          await createProperty({
            title: values.title,
            description: values.description,
            price: values.price,
            currency: values.currency,
            listingType: values.listingType,
            propertyType: values.propertyType,
            bedrooms: values.bedrooms,
            bathrooms: values.bathrooms,
            areaSqm: values.areaSqm,
            city: values.city,
            country: values.country,
            address: values.address,
            images: values.imageUrl ? [values.imageUrl] : [],
            featured: values.featured,
          })
        })}
        noValidate
      >
        <TextField
          label={t('properties.form.title')}
          error={errors.title ? t('validation.required') : undefined}
          {...register('title')}
        />
        <label className={styles.textareaField}>
          <span>{t('properties.form.description')}</span>
          <textarea rows={5} {...register('description')} />
          {errors.description ? <em>{t('validation.required')}</em> : null}
        </label>
        <div className={styles.row}>
          <TextField
            label={t('properties.form.price')}
            type="number"
            error={errors.price ? t('validation.pricePositive') : undefined}
            {...register('price')}
          />
          <SelectField
            label={t('properties.form.currency')}
            options={[
              { value: 'AED', label: 'AED' },
              { value: 'SAR', label: 'SAR' },
              { value: 'USD', label: 'USD' },
            ]}
            {...register('currency')}
          />
        </div>
        <div className={styles.row}>
          <SelectField
            label={t('properties.filters.listingType')}
            options={[
              { value: 'sale', label: t('properties.forSale') },
              { value: 'rent', label: t('properties.forRent') },
            ]}
            {...register('listingType')}
          />
          <SelectField
            label={t('properties.filters.propertyType')}
            options={[
              { value: 'apartment', label: t('properties.types.apartment') },
              { value: 'villa', label: t('properties.types.villa') },
              { value: 'townhouse', label: t('properties.types.townhouse') },
              { value: 'studio', label: t('properties.types.studio') },
              { value: 'land', label: t('properties.types.land') },
              { value: 'commercial', label: t('properties.types.commercial') },
            ]}
            {...register('propertyType')}
          />
        </div>
        <div className={styles.row}>
          <TextField label={t('properties.form.bedrooms')} type="number" {...register('bedrooms')} />
          <TextField
            label={t('properties.form.bathrooms')}
            type="number"
            {...register('bathrooms')}
          />
          <TextField label={t('properties.form.areaSqm')} type="number" {...register('areaSqm')} />
        </div>
        <div className={styles.row}>
          <TextField
            label={t('properties.form.city')}
            error={errors.city ? t('validation.required') : undefined}
            {...register('city')}
          />
          <TextField label={t('properties.form.country')} {...register('country')} />
        </div>
        <TextField
          label={t('properties.form.address')}
          error={errors.address ? t('validation.required') : undefined}
          {...register('address')}
        />
        <TextField label={t('properties.form.imageUrl')} type="url" {...register('imageUrl')} />
        <label className={styles.checkbox}>
          <input type="checkbox" {...register('featured')} />
          <span>{t('properties.form.featured')}</span>
        </label>

        {errorKey ? <p className={styles.error}>{t(errorKey)}</p> : null}

        <Button type="submit" disabled={isPending}>
          {t('properties.createSubmit')}
        </Button>
      </form>
    </div>
  )
}
