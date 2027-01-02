import Head from 'next/head'
import styles from './omterra.module.css'
import { useI18n } from '../lib/i18n'
import { SiteFooter, SiteHeader } from '../components/common/SiteChrome'

export default function HowWeWork() {
  const { t } = useI18n()
  return (
    <div className={styles.site}>
      <Head><title>{t('howTitle')}</title></Head>
      <SiteHeader />
      <main>
        <section className={styles.subpageHero}><p className={styles.subpageEyebrow}>{t('howEyebrow')}</p><h1>{t('howHero')}</h1></section>
        <section className={styles.subpageContent}>
          <article><p>01</p><h2>{t('investigate')}</h2><p>{t('investigateText')}</p></article>
          <article><p>02</p><h2>{t('design')}</h2><p>{t('designText')}</p></article>
          <article><p>03</p><h2>{t('deliver')}</h2><p>{t('deliverText')}</p></article>
        </section>
      </main>
      <SiteFooter contactLink />
    </div>
  )
}
