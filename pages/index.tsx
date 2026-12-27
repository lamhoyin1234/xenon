import Head from 'next/head'
import Image from 'next/image'
import styles from './index.module.css'

export async function getStaticProps() {
  return { props: { hideNavbar: true } }
}

export default function Home() {
  return (
    <div className={styles.site} id="top">
      <Head>
        <title>ACME | Everyday outerwear</title>
        <meta
          name="description"
          content="Meet ACME, a clothing company focused on considered outerwear and everyday layers."
        />
      </Head>

      <header className={styles.header}>
        <a className={styles.wordmark} href="#top" aria-label="ACME home">
          ACME<span className={styles.wordmarkDot}>.</span>
        </a>
        <nav className={styles.nav} aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#approach">Our approach</a>
          <a className={styles.navCta} href="#collection">
            The collection <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <main>
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>A clothing company for real life</p>
            <h1 id="hero-title">Ready for whatever the day brings.</h1>
            <p className={styles.heroIntro}>
              ACME makes outerwear and everyday layers with practical details
              and a clear point of view. Made to feel right, wherever you are
              headed.
            </p>
            <a className={styles.primaryLink} href="#about">
              Get to know us <span aria-hidden="true">↓</span>
            </a>
            <p className={styles.heroNote}>Thoughtful by nature. Everyday by design.</p>
          </div>
          <div className={styles.heroVisual}>
            <div className={styles.imageFrame}>
              <Image
                src="/jacket.png"
                alt="ACME black quilted jacket"
                fill
                priority
                sizes="(max-width: 760px) 100vw, 50vw"
                className={styles.jacketImage}
              />
            </div>
            <p className={styles.imageCaption}>An everyday layer, considered.</p>
            <span className={styles.imageIndex}>01 / ACME OUTERWEAR</span>
          </div>
        </section>

        <section className={styles.intro} id="about" aria-labelledby="about-title">
          <p className={styles.eyebrow}>A little about us</p>
          <div className={styles.introContent}>
            <h2 id="about-title">Good clothes make room for life.</h2>
            <p>
              We believe what you wear should work as hard as your day does.
              That is why we focus on useful layers, considered design, and the
              small details that make getting dressed feel simple.
            </p>
          </div>
        </section>

        <section
          className={styles.approach}
          id="approach"
          aria-labelledby="approach-title"
        >
          <div className={styles.approachHeading}>
            <p className={styles.eyebrow}>What guides us</p>
            <h2 id="approach-title">A straightforward way of thinking.</h2>
          </div>
          <div className={styles.principles}>
            <article className={styles.principle}>
              <span className={styles.principleNumber}>01</span>
              <h3>Purpose first</h3>
              <p>Every detail should have a reason to be there.</p>
            </article>
            <article className={styles.principle}>
              <span className={styles.principleNumber}>02</span>
              <h3>Everyday in mind</h3>
              <p>Pieces that feel at home in the rhythm of real life.</p>
            </article>
            <article className={styles.principle}>
              <span className={styles.principleNumber}>03</span>
              <h3>Keep it considered</h3>
              <p>Clear choices, useful design, and nothing just for show.</p>
            </article>
          </div>
        </section>

        <section
          className={styles.collection}
          id="collection"
          aria-labelledby="collection-title"
        >
          <div>
            <p className={styles.eyebrow}>Meet ACME</p>
            <h2 id="collection-title">A better layer for the in-between.</h2>
            <p>
              From the first cool morning to the long way home, our outerwear
              is made to be part of the day, not the whole story.
            </p>
            <a className={styles.collectionLink} href="#top">
              Back to the beginning <span aria-hidden="true">↑</span>
            </a>
          </div>
          <div className={styles.collectionImage}>
            <Image
              src="/jacket.png"
              alt="The ACME everyday quilted jacket"
              fill
              sizes="(max-width: 760px) 100vw, 45vw"
              className={styles.jacketImage}
            />
            <span className={styles.collectionLabel}>ACME / OUTERWEAR</span>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <a className={styles.wordmark} href="#top">
          ACME<span className={styles.wordmarkDot}>.</span>
        </a>
        <span>Everyday outerwear, considered.</span>
        <a href="#about">A little about us ↑</a>
      </footer>
    </div>
  )
}