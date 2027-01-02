import Head from 'next/head'
import styles from './omterra.module.css'
import { useI18n } from '../lib/i18n'
import { SiteFooter, SiteHeader } from '../components/common/SiteChrome'

export default function Services() {
  const { t } = useI18n()
  return (
    <div className={styles.site}>
      <Head><title>{t('servicesTitle')}</title></Head>
      <SiteHeader />
      <main>
        <section className={styles.subpageHero}><p className={styles.subpageEyebrow}>{t('servicesEyebrow')}</p><h1>{t('servicesHero')}</h1></section>
        <section className={styles.subpageContent}>
          <article><p>01</p><h2>{t('workflowTitle')}</h2><a href="/services/workflow-analysis">{t('exploreWorkflow')}</a></article>
          <article><p>02</p><h2>{t('transformationTitle')}</h2><a href="/services/digital-transformation">{t('exploreTransformation')}</a></article>
          <article><p>03</p><h2>{t('supportTitle')}</h2><a href="/services/it-support">{t('exploreSupport')}</a></article>
        </section>
      </main>
      <SiteFooter contactLink />
    </div>
  )
}
