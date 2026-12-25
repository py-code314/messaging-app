/* ------------------------ Styles -------------------------------- */
import styles from './MainLayout.module.css'
/* ---------------------- Components ------------------------------ */
import Hero from '../../sections/hero/Hero'

/* Content to show upon initial page load */
const MainLayout = () => {
  return (
    <>
      <main className={styles.main}>
        <Hero />
      </main>
    </>
  )
}

export default MainLayout
