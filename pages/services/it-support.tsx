import Head from 'next/head'
import styles from '../omterra.module.css'
import { useI18n } from '../../lib/i18n'
import { SiteFooter, SiteHeader } from '../../components/common/SiteChrome'

export default function ITSupport() {
	const { t } = useI18n()
	return (
		<div className={styles.site}>
			<Head><title>{t('supportPageTitle')}</title></Head>
			<SiteHeader />
			<main>
				<section className={styles.subpageHero}><p className={styles.subpageEyebrow}>{t('supportEyebrow')}</p><h1>{t('supportHero')}</h1></section>
				<section className={styles.subpageContent}>
					<article><p>01</p><h2>{t('helpdesk')}</h2><p>{t('helpdeskText')}</p></article>
					<article><p>02</p><h2>{t('maintenance')}</h2><p>{t('maintenanceText')}</p></article>
					<article><p>03</p><h2>{t('managedServices')}</h2><p>{t('managedServicesText')}</p></article>
				</section>
			</main>
			<SiteFooter contactLink />
		</div>
	)
}
