import Head from 'next/head'
import styles from './omterra.module.css'

export default function About() {
  return (
    <div className={styles.site}>
      <Head><title>About Us | Xenon</title></Head>
      <header className={styles.header}>
        <a className={styles.wordmark} href="/" aria-label="Xenon home">xenon</a>
        <nav className={styles.nav} aria-label="Main navigation">
          <a href="/services">Solutions</a><a href="/about">About us</a>
          <a href="/how-we-work">How we work</a><a href="/contact">Contact</a>
        </nav>
      </header>
      <main>
        <section className={styles.subpageHero}><p className={styles.subpageEyebrow}>About Xenon</p><h1>We turn complex workflows into practical progress</h1></section>
        <section className={styles.subpageContent}><article><p>Our purpose</p><h2>Make work faster, clearer and more reliable</h2><p>We investigate how organizations operate, identify friction and create digital solutions around real needs.</p></article><article><p>Our expertise</p><h2>Business understanding meets technical delivery</h2><p>Process consulting, custom software, digital transformation and long-term IT support work together in one partnership.</p></article></section>
      </main>
      <footer className={styles.footer}><a className={styles.wordmark} href="/">xenon</a><span>Business process insights, digital solutions and dependable IT support.</span><a href="/contact">Contact Xenon</a></footer>
    </div>
  )
}
