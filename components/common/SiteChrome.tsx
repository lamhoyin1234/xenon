import styles from '../../pages/omterra.module.css'
import { useI18n } from '../../lib/i18n'

export function SiteHeader() {
  const { language, setLanguage, t } = useI18n()

  return (
    <header className={styles.header}>
      <a className={styles.wordmark} href="/" aria-label={t('homeLabel')}>xenon</a>
      <nav className={styles.nav} aria-label={t('mainNavigation')}>
        <a href="/services">{t('navSolutions')}</a>
        <a href="/about">{t('navAbout')}</a>
        <a href="/how-we-work">{t('navHow')}</a>
        <a href="/contact">{t('navContact')}</a>
      </nav>
      <label className={styles.languageControl}>
        <span>{t('language')}</span>
        <select
          className={styles.languageSelect}
          value={language}
          onChange={(event) => setLanguage(event.target.value as typeof language)}
          aria-label={t('language')}
        >
          <option value="en">English</option>
          <option value="zh-TW">繁體中文</option>
          <option value="ja">日本語</option>
        </select>
      </label>
    </header>
  )
}

export function SiteFooter({ contactLink = false }: { contactLink?: boolean }) {
  const { t } = useI18n()

  return (
    <footer className={styles.footer}>
      <a className={styles.wordmark} href="/" aria-label={t('homeLabel')}>xenon</a>
      <span>{t('footerDescription')}</span>
      <a href={contactLink ? '/contact' : '/'}>
        {contactLink ? t('contactXenon') : t('backHome')}
      </a>
    </footer>
  )
}
