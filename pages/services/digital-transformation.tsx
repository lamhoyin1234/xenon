import Head from 'next/head'
import styles from '../omterra.module.css'
import { useI18n } from '../../lib/i18n'
import { SiteFooter, SiteHeader } from '../../components/common/SiteChrome'

export default function DigitalTransformation() {
	const { t } = useI18n()
	return (
		<div className={styles.site}>
			<Head><title>{t('transformationPageTitle')}</title></Head>
			<SiteHeader />
			<main>
				<section className={styles.subpageHero}><p className={styles.subpageEyebrow}>{t('transformationEyebrow')}</p><h1>{t('transformationHero')}</h1></section>
				<section className={styles.subpageContent}>
					<article><p>01</p><h2>{t('digitalStrategy')}</h2><p>{t('digitalStrategyText')}</p></article>
					<article><p>02</p><h2>{t('connectedSystems')}</h2><p>{t('connectedSystemsText')}</p></article>
					<article><p>03</p><h2>{t('changeDelivery')}</h2><p>{t('changeDeliveryText')}</p></article>
				</section>
			</main>
			<SiteFooter contactLink />
		</div>
	)
}
