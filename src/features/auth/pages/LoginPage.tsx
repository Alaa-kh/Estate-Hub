import { useTranslation } from 'react-i18next'
import { LoginForm } from '@/features/auth/components/LoginForm'
import styles from '@/features/auth/pages/AuthPage.module.scss'

export function LoginPage() {
  const { t } = useTranslation()

  return (
    <section className={styles.panel}>
      <header className={styles.header}>
        <p className={styles.brand}>{t('app.name')}</p>
        <h1>{t('auth.loginTitle')}</h1>
        <p>{t('auth.loginSubtitle')}</p>
      </header>
      <LoginForm />
    </section>
  )
}
