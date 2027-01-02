import Head from 'next/head'
import styles from './omterra.module.css'
import { useI18n } from '../lib/i18n'
import { SiteFooter, SiteHeader } from '../components/common/SiteChrome'

export default function Contact() {
  const { t } = useI18n()
  return (
    <div className={styles.site}>
      <Head><title>{t('contactTitle')}</title></Head>
      <SiteHeader />
      <main>
        <section className={styles.subpageHero}><p className={styles.subpageEyebrow}>{t('contactEyebrow')}</p><h1>{t('contactHero')}</h1></section>
        <section className={styles.contactSection}><p>{t('contactIntro')}</p><a className={styles.primaryLink} href="mailto:contact@xenon.example">{t('emailXenon')}</a></section>
      </main>
      <SiteFooter />
    </div>
  )
}
