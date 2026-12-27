import Head from 'next/head'
import styles from './omterra.module.css'

export default function HowWeWork() {
  return (
    <div className={styles.site}>
      <Head><title>How We Work | Xenon</title></Head>
      <header className={styles.header}>
        <a className={styles.wordmark} href="/" aria-label="Xenon home">xenon</a>
        <nav className={styles.nav} aria-label="Main navigation">
          <a href="/services">Solutions</a><a href="/about">About us</a>
          <a href="/how-we-work">How we work</a><a href="/contact">Contact</a>
        </nav>
      </header>
      <main>
        <section className={styles.subpageHero}><p className={styles.subpageEyebrow}>How we work</p><h1>From operational insight to measurable results</h1></section>
        <section className={styles.subpageContent}>
          <article><p>01</p><h2>Investigate</h2><p>Understand people, processes, systems and performance gaps.</p></article>
          <article><p>02</p><h2>Design</h2><p>Shape a tailored solution that improves accuracy and efficiency.</p></article>
          <article><p>03</p><h2>Deliver and support</h2><p>Implement, train, measure and continuously improve the solution.</p></article>
        </section>
      </main>
      <footer className={styles.footer}><a className={styles.wordmark} href="/">xenon</a><span>Business process insights, digital solutions and dependable IT support.</span><a href="/contact">Contact Xenon</a></footer>
    </div>
  )
}
