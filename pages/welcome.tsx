import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import Head from 'next/head'
import styles from './welcome.module.css'

export default function WelcomePage() {
  const router = useRouter()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Animasi masuk setelah mount
    const t = setTimeout(() => setVisible(true), 80)
    return () => clearTimeout(t)
  }, [])

  const enter = () => router.push('/menu')

  return (
    <>
      <Head>
        <title>Bukber DIXOSC – MAM Limpung</title>
        <meta name="viewport" content="width=device-width,initial-scale=1" />
      </Head>

      <div className={styles.page}>
        {/* ── Background foto ── */}
        <div className={styles.photoWrap}>
          <img
            src="/bukber.png"
            alt="DIXOSC MAM Limpung"
            className={styles.photo}
          />
          <div className={styles.overlay} />
        </div>

        {/* ── Konten ── */}
        <div className={`${styles.content} ${visible ? styles.contentVisible : ''}`}>

          <div className={styles.badge}>🌙 Buka Puasa Bersama</div>

          <h1 className={styles.title}>BUKBER</h1>
          <h2 className={styles.sub}>DIXOSC</h2>
          <p className={styles.place}>MAM Limpung</p>

          <div className={styles.divider}>
            <span />
            <span className={styles.dividerDot}>✦</span>
            <span />
          </div>

          <p className={styles.desc}>
            Selamat datang, kawan-kawan!<br />
            Yuk pilih menu favorit kalian 🍽️
          </p>

          <button className={styles.enterBtn} onClick={enter}>
            Lihat Menu &amp; Pesan
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5"
              strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>

          <p className={styles.footer}>Kampoeng Tebunan Coffee &amp; Resto</p>
        </div>
      </div>
    </>
  )
}
