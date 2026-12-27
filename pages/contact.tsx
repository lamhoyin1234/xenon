import Head from 'next/head'
import styles from './omterra.module.css'

export default function Contact() {
  return (
    <div className={styles.site}>
      <Head><title>Contact | Xenon</title></Head>
      <header className={styles.header}>
        <a className={styles.wordmark} href="/" aria-label="Xenon home">xenon</a>
        <nav className={styles.nav} aria-label="Main navigation">
          <a href="/services">Solutions</a><a href="/about">About us</a>
          <a href="/how-we-work">How we work</a><a href="/contact">Contact</a>
        </nav>
      </header>
      <main>
        <section className={styles.subpageHero}><p className={styles.subpageEyebrow}>Contact Xenon</p><h1>Let&apos;s improve the way your business works</h1></section>
        <section className={styles.contactSection}><p>Tell us about your process, challenge or current system.</p><a className={styles.primaryLink} href="mailto:contact@xenon.example">Email Xenon</a></section>
      </main>
      <footer className={styles.footer}><a className={styles.wordmark} href="/">xenon</a><span>Business process insights, digital solutions and dependable IT support.</span><a href="/">Back to home</a></footer>
    </div>
  )
}
