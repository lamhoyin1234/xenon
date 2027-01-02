import Head from 'next/head'
import styles from './omterra.module.css'
import { useI18n } from '../lib/i18n'
import { SiteFooter, SiteHeader } from '../components/common/SiteChrome'

export default function About() {
  const { t } = useI18n()
  return (
    <div className={styles.site}>
      <Head><title>{t('aboutTitle')}</title></Head>
      <SiteHeader />
      <main>
        <section className={styles.subpageHero}><p className={styles.subpageEyebrow}>{t('aboutEyebrow')}</p><h1>{t('aboutHero')}</h1></section>
        <section className={styles.subpageContent}>
          <article><p>{t('purpose')}</p><h2>{t('purposeTitle')}</h2><p>{t('purposeText')}</p></article>
          <article><p>{t('expertise')}</p><h2>{t('expertiseTitle')}</h2><p>{t('expertiseText')}</p></article>
        </section>
      </main>
      <SiteFooter contactLink />
    </div>
  )
}
