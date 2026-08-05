import { useTranslation } from 'react-i18next'
import { RegisterForm } from '@/features/auth/components/RegisterForm'
import styles from '@/features/auth/pages/AuthPage.module.scss'

export function RegisterPage() {
  const { t } = useTranslation()

  return (
    <section className={styles.panel}>
      <header className={styles.header}>
        <p className={styles.brand}>{t('app.name')}</p>
        <h1>{t('auth.registerTitle')}</h1>
        <p>{t('auth.registerSubtitle')}</p>
      </header>
      <RegisterForm />
    </section>
  )
}
