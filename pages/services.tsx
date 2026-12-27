import Head from 'next/head'
import styles from './omterra.module.css'

export default function Services() {
  return (
    <div className={styles.site}>
      <Head><title>Solutions | Xenon</title></Head>
      <header className={styles.header}>
        <a className={styles.wordmark} href="/" aria-label="Xenon home">xenon</a>
        <nav className={styles.nav} aria-label="Main navigation">
          <a href="/services">Solutions</a><a href="/about">About us</a>
          <a href="/how-we-work">How we work</a><a href="/contact">Contact</a>
        </nav>
      </header>
      <main>
        <section className={styles.subpageHero}><p className={styles.subpageEyebrow}>Solutions</p><h1>Technology shaped around your business</h1></section>
        <section className={styles.subpageContent}>
          <article><p>01</p><h2>Workflow analysis and custom IT solutions</h2><a href="/services/workflow-analysis">Explore workflow solutions</a></article>
          <article><p>02</p><h2>Digital transformation strategy</h2><a href="/services/digital-transformation">Explore transformation</a></article>
          <article><p>03</p><h2>IT support and managed services</h2><a href="/services/it-support">Explore IT support</a></article>
        </section>
      </main>
      <footer className={styles.footer}><a className={styles.wordmark} href="/">xenon</a><span>Business process insights, digital solutions and dependable IT support.</span><a href="/contact">Contact Xenon</a></footer>
    </div>
  )
}
