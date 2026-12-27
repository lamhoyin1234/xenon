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
        <title>ACME | Outerwear for everyday life</title>
        <meta
          name="description"
          content="Meet ACME, a clothing company making considered outerwear and everyday layers for real life."
        />
      </Head>

      <header className={styles.header}>
        <a className={styles.wordmark} href="#top" aria-label="ACME home">
          ACME<span className={styles.wordmarkDot}>.</span>
        </a>
        <nav className={styles.nav} aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#approach">Approach</a>
          <a className={styles.navCta} href="#collection">
            What we make <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <main>
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Meet ACME / everyday outerwear</p>
            <h1 id="hero-title">We make the layers life asks for.</h1>
            <p className={styles.heroIntro}>
              ACME is a clothing company focused on outerwear and everyday
              layers. We bring practical details and considered design together,
              so getting dressed feels simple wherever the day takes you.
            </p>
            <a className={styles.primaryLink} href="#approach">
              How we think <span aria-hidden="true">↓</span>
            </a>
            <p className={styles.heroNote}>Useful by nature. Considered in every detail.</p>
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
          <p className={styles.eyebrow}>The company</p>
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
            <p className={styles.eyebrow}>What we make</p>
            <h2 id="collection-title">Everyday layers, with a little more thought.</h2>
            <p>
              From the first cool morning to the long way home, our outerwear
              is made to be part of the day, not the whole story.
            </p>
            <a className={styles.collectionLink} href="#top">
              Meet the company <span aria-hidden="true">↑</span>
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
        <span>Outerwear and everyday layers, made for real life.</span>
        <a href="#about">The company ↑</a>
      </footer>
    </div>
  )
}