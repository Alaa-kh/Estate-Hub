import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { useAuthBootstrap } from '@/features/auth/hooks/useAuthBootstrap'
import { Button } from '@/shared/components/Button/Button'
import { Dialog } from '@/shared/components/Dialog/Dialog'
import { Spinner } from '@/shared/components/Spinner/Spinner'
import { ThemeToggle } from '@/shared/components/ThemeToggle/ThemeToggle'
import { ROUTES } from '@/shared/constants/routes'
import { useScrollToHash, useSectionNav } from '@/shared/hooks/useScrollToHash'
import { applyDocumentLocale } from '@/shared/i18n'
import styles from '@/app/layouts/MainLayout.module.scss'

export function MainLayout() {
  const { t, i18n } = useTranslation()
  const location = useLocation()
  const { isAuthenticated, isAgent, logout, bootstrapped, status } = useAuth()
  const [logoutOpen, setLogoutOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { goToSection } = useSectionNav()
  useAuthBootstrap()
  useScrollToHash()

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const switchLocale = () => {
    const next = i18n.language === 'ar' ? 'en' : 'ar'
    void i18n.changeLanguage(next)
    applyDocumentLocale(next)
  }

  const goSection = (id: string) => {
    setMenuOpen(false)
    goToSection(id)
  }

  if (!bootstrapped || status === 'hydrating') {
    return <Spinner />
  }

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <div className={`container ${styles.headerInner}`}>
          <NavLink to={ROUTES.home} className={styles.brand}>
            {t('app.name')}
          </NavLink>

          <nav className={styles.navDesktop} aria-label="Main">
            <NavLink to={ROUTES.home} end>
              {t('nav.home')}
            </NavLink>
            <NavLink to={ROUTES.properties}>{t('nav.properties')}</NavLink>
            <button type="button" className={styles.navButton} onClick={() => goSection('cities')}>
              {t('nav.cities')}
            </button>
            <button type="button" className={styles.navButton} onClick={() => goSection('process')}>
              {t('nav.howItWorks')}
            </button>
            <button type="button" className={styles.navButton} onClick={() => goSection('rentals')}>
              {t('nav.rentals')}
            </button>
            <button
              type="button"
              className={styles.navButton}
              onClick={() => goSection('testimonials')}
            >
              {t('nav.stories')}
            </button>
            <button type="button" className={styles.navButton} onClick={() => goSection('faq')}>
              {t('nav.faq')}
            </button>
            {isAuthenticated ? (
              <NavLink to={ROUTES.favorites}>{t('nav.favorites')}</NavLink>
            ) : null}
            {isAgent ? (
              <NavLink to={ROUTES.createProperty}>{t('nav.listProperty')}</NavLink>
            ) : null}
          </nav>

          <div className={styles.actions}>
            <ThemeToggle />
            <Button type="button" variant="ghost" size="sm" onClick={switchLocale}>
              {i18n.language === 'ar' ? t('app.english') : t('app.arabic')}
            </Button>
            <div className={styles.actionsDesktop}>
              {isAuthenticated ? (
                <>
                  <NavLink to={ROUTES.profile}>{t('nav.profile')}</NavLink>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => setLogoutOpen(true)}
                  >
                    {t('nav.logout')}
                  </Button>
                </>
              ) : (
                <>
                  <NavLink to={ROUTES.login}>{t('nav.login')}</NavLink>
                  <NavLink to={ROUTES.register} className={styles.register}>
                    {t('nav.register')}
                  </NavLink>
                </>
              )}
            </div>
            <button
              type="button"
              className={styles.menuToggle}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? t('app.closeMenu') : t('app.openMenu')}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className={menuOpen ? styles.menuIconOpen : styles.menuIcon} />
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          className={[styles.mobileMenu, menuOpen ? styles.mobileMenuOpen : ''].join(' ')}
        >
          <nav className={styles.mobileNav} aria-label="Mobile">
            <NavLink to={ROUTES.home} end onClick={() => setMenuOpen(false)}>
              {t('nav.home')}
            </NavLink>
            <NavLink to={ROUTES.properties} onClick={() => setMenuOpen(false)}>
              {t('nav.properties')}
            </NavLink>
            <button type="button" onClick={() => goSection('cities')}>
              {t('nav.cities')}
            </button>
            <button type="button" onClick={() => goSection('process')}>
              {t('nav.howItWorks')}
            </button>
            <button type="button" onClick={() => goSection('rentals')}>
              {t('nav.rentals')}
            </button>
            <button type="button" onClick={() => goSection('testimonials')}>
              {t('nav.stories')}
            </button>
            <button type="button" onClick={() => goSection('faq')}>
              {t('nav.faq')}
            </button>
            {isAuthenticated ? (
              <NavLink to={ROUTES.favorites} onClick={() => setMenuOpen(false)}>
                {t('nav.favorites')}
              </NavLink>
            ) : null}
            {isAgent ? (
              <NavLink to={ROUTES.createProperty} onClick={() => setMenuOpen(false)}>
                {t('nav.listProperty')}
              </NavLink>
            ) : null}
            {isAuthenticated ? (
              <>
                <NavLink to={ROUTES.profile} onClick={() => setMenuOpen(false)}>
                  {t('nav.profile')}
                </NavLink>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false)
                    setLogoutOpen(true)
                  }}
                >
                  {t('nav.logout')}
                </button>
              </>
            ) : (
              <>
                <NavLink to={ROUTES.login} onClick={() => setMenuOpen(false)}>
                  {t('nav.login')}
                </NavLink>
                <NavLink to={ROUTES.register} onClick={() => setMenuOpen(false)}>
                  {t('nav.register')}
                </NavLink>
              </>
            )}
          </nav>
        </div>
      </header>

      {menuOpen ? (
        <button
          type="button"
          className={styles.menuBackdrop}
          aria-label={t('app.closeMenu')}
          onClick={() => setMenuOpen(false)}
        />
      ) : null}

      <main key={location.pathname} className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>
        <div className={`container ${styles.footerGrid}`}>
          <div className={styles.footerBrand}>
            <strong>{t('app.name')}</strong>
            <p>{t('footer.blurb')}</p>
          </div>
          <div>
            <h3>{t('footer.explore')}</h3>
            <NavLink to={ROUTES.properties}>{t('nav.properties')}</NavLink>
            <button type="button" onClick={() => goSection('rentals')}>
              {t('nav.rentals')}
            </button>
            <button type="button" onClick={() => goSection('cities')}>
              {t('nav.cities')}
            </button>
          </div>
          <div>
            <h3>{t('footer.company')}</h3>
            <button type="button" onClick={() => goSection('trust')}>
              {t('footer.trust')}
            </button>
            <button type="button" onClick={() => goSection('faq')}>
              {t('nav.faq')}
            </button>
            <button type="button" onClick={() => goSection('testimonials')}>
              {t('footer.stories')}
            </button>
          </div>
          <div>
            <h3>{t('footer.contact')}</h3>
            <p>{t('footer.email')}</p>
            <p>{t('footer.phone')}</p>
            <p>{t('footer.hours')}</p>
          </div>
        </div>
        <div className={`container ${styles.footerBottom}`}>
          <span>{t('footer.rights', { year: new Date().getFullYear() })}</span>
          <span>{t('app.tagline')}</span>
        </div>
      </footer>

      <Dialog
        open={logoutOpen}
        title={t('dialog.logoutTitle')}
        description={t('dialog.logoutBody')}
        onClose={() => setLogoutOpen(false)}
        size="sm"
        footer={
          <>
            <Button type="button" variant="secondary" onClick={() => setLogoutOpen(false)}>
              {t('app.cancel')}
            </Button>
            <Button
              type="button"
              variant="danger"
              onClick={() => {
                logout()
                setLogoutOpen(false)
              }}
            >
              {t('nav.logout')}
            </Button>
          </>
        }
      />
    </div>
  )
}
