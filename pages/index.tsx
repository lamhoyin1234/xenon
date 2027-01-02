import Head from 'next/head'
import styles from './omterra.module.css'
import { useI18n } from '../lib/i18n'
import { SiteFooter, SiteHeader } from '../components/common/SiteChrome'

export default function Home() {
  const { t } = useI18n()
  return (
    <div className={styles.site} id="top">
      <Head>
        <title>{t('homeTitle')}</title>
        <meta name="description" content={t('homeDescription')} />
      </Head>

      <SiteHeader />

      <main>
        <section className={styles.heroMedia} aria-label="Digital consultancy team collaborating">
          <img
            src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=2200&q=88"
            alt={t('heroTeamAlt')}
          />
        </section>

        <section className={styles.hero} id="company" aria-labelledby="hero-title">
          <h1 id="hero-title">
            {t('homeHeroFirst')} <span>{t('homeHeroSecond')}</span>
          </h1>
          <div className={styles.heroIntro}>
            <p>
              {t('homeIntro')}
            </p>
            <a className={styles.primaryLink} href="/services">
              {t('exploreSolutions')}
            </a>
          </div>
        </section>

        <section className={styles.products} id="services" aria-labelledby="products-title">
          <div className={styles.sectionHeading}>
            <h2 id="products-title">
              {t('homeSolutionsTitle')}
            </h2>
            <p>
              {t('homeSolutionsIntro')}
            </p>
          </div>

          <div className={styles.productGrid}>
            <article className={styles.productCard}>
              <div className={styles.productImage}>
                <img
                  src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=85"
                  alt={t('workflowAlt')}
                />
              </div>
              <h3><a href="/services/workflow-analysis">{t('workflowTitle')}</a></h3>
            </article>
            <article className={styles.productCard}>
              <div className={styles.productImage}>
                <img
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=85"
                  alt={t('transformationAlt')}
                />
              </div>
              <h3><a href="/services/digital-transformation">{t('transformationTitle')}</a></h3>
            </article>
            <article className={styles.productCard}>
              <div className={styles.productImage}>
                <img
                  src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=85"
                  alt={t('supportAlt')}
                />
              </div>
              <h3><a href="/services/it-support">{t('supportTitle')}</a></h3>
            </article>
          </div>
        </section>

        <section className={styles.transition} id="impact" aria-labelledby="impact-title">
          <div className={styles.transitionImage} aria-label="Digital systems analysis" />
          <div className={styles.transitionCopy}>
            <h2 id="impact-title">{t('impactTitle')}</h2>
            <p>
              {t('impactIntro')}
            </p>
            <a className={styles.secondaryLink} href="/contact">{t('startConversation')}</a>
          </div>
        </section>
      </main>

      <SiteFooter contactLink />
    </div>
  )
}