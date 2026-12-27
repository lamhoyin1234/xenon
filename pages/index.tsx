import Head from 'next/head'
import styles from './omterra.module.css'

export default function Home() {
  return (
    <div className={styles.site} id="top">
      <Head>
        <title>Xenon | Business Process and Digital Solutions Consultancy</title>
        <meta
          name="description"
          content="Xenon analyzes client workflows and creates custom IT solutions that improve accuracy and efficiency, reduce cost and time, enable digital transformation and provide dependable IT support."
        />
      </Head>

      <header className={styles.header}>
        <a className={styles.wordmark} href="#top" aria-label="Xenon home">
          xenon
        </a>
        <nav className={styles.nav} aria-label="Main navigation">
          <a href="/services">Solutions</a>
          <a href="/about">About us</a>
          <a href="/how-we-work">How we work</a>
          <a href="/contact">Contact</a>
        </nav>
        <button className={styles.mobileMenu} type="button" aria-label="Open menu">
          ☰
        </button>
      </header>

      <main>
        <section className={styles.heroMedia} aria-label="Digital consultancy team collaborating">
          <img
            src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=2200&q=88"
            alt="A consulting team working together around a table"
          />
        </section>

        <section className={styles.hero} id="company" aria-labelledby="hero-title">
          <h1 id="hero-title">
            Better workflows. Smarter systems. <span>Measurable impact.</span>
          </h1>
          <div className={styles.heroIntro}>
            <p>
              Xenon investigates how your business works, then designs and delivers
              digital solutions that improve accuracy, efficiency and performance.
            </p>
            <a className={styles.primaryLink} href="/services">
              Explore our solutions
            </a>
          </div>
        </section>

        <section className={styles.products} id="services" aria-labelledby="products-title">
          <div className={styles.sectionHeading}>
            <h2 id="products-title">
              Digital solutions built around how your business works
            </h2>
            <p>
              We combine process analysis, digital strategy and reliable technical support
              to remove operational friction and build lasting value.
            </p>
          </div>

          <div className={styles.productGrid}>
            <article className={styles.productCard}>
              <div className={styles.productImage}>
                <img
                  src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=85"
                  alt="Business process analysis using charts and documents"
                />
              </div>
              <h3><a href="/services/workflow-analysis">Workflow analysis and custom IT solutions</a></h3>
            </article>
            <article className={styles.productCard}>
              <div className={styles.productImage}>
                <img
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=85"
                  alt="Team planning a digital transformation program"
                />
              </div>
              <h3><a href="/services/digital-transformation">Digital transformation strategy</a></h3>
            </article>
            <article className={styles.productCard}>
              <div className={styles.productImage}>
                <img
                  src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=85"
                  alt="Modern IT infrastructure and support systems"
                />
              </div>
              <h3><a href="/services/it-support">IT support and managed services</a></h3>
            </article>
          </div>
        </section>

        <section className={styles.transition} id="impact" aria-labelledby="impact-title">
          <div className={styles.transitionImage} aria-label="Digital systems analysis" />
          <div className={styles.transitionCopy}>
            <h2 id="impact-title">A practical route from process to progress</h2>
            <p>
              We identify bottlenecks, map opportunities and create tailored systems that
              reduce costs and turnaround time while improving accuracy and efficiency.
            </p>
            <a className={styles.secondaryLink} href="/contact">Start a conversation</a>
          </div>
        </section>
      </main>

      <footer className={styles.footer} id="careers">
        <a className={styles.wordmark} href="#top" aria-label="Xenon home">
          xenon
        </a>
        <span>Business process insights, digital solutions and dependable IT support.</span>
        <a href="/contact">Contact Xenon</a>
      </footer>
    </div>
  )
}