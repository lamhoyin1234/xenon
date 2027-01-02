import Head from 'next/head'
import styles from '../omterra.module.css'
import { useI18n } from '../../lib/i18n'
import { SiteFooter, SiteHeader } from '../../components/common/SiteChrome'

export default function WorkflowAnalysis() {
	const { t } = useI18n()
	return (
		<div className={styles.site}>
			<Head><title>{t('workflowPageTitle')}</title></Head>
			<SiteHeader />
			<main>
				<section className={styles.subpageHero}><p className={styles.subpageEyebrow}>{t('workflowEyebrow')}</p><h1>{t('workflowHero')}</h1></section>
				<section className={styles.subpageContent}>
					<article><p>01</p><h2>{t('mapProcess')}</h2><p>{t('mapProcessText')}</p></article>
					<article><p>02</p><h2>{t('removeFriction')}</h2><p>{t('removeFrictionText')}</p></article>
					<article><p>03</p><h2>{t('improveOutcomes')}</h2><p>{t('improveOutcomesText')}</p></article>
				</section>
			</main>
			<SiteFooter contactLink />
		</div>
	)
}
