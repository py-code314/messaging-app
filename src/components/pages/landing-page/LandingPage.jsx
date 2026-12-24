/* ------------------------- Styles ------------------------------- */
import styles from './LandingPage.module.css'
/* --------------------------- Hooks ------------------------------ */
import { useContext } from 'react'
/* -------------------------- Context ----------------------------- */
import { MenuContext } from '../../../contexts/menu/MenuContext'
/* ----------------------- Components ----------------------------- */
import Header from '../../layouts/header/Header'
import MainLayout from '../../layouts/main/MainLayout'
// import Hero from '../../components/sections/hero/Hero'
// import Footer from '../../components/layouts/footer/Footer'

/* Component to display landing page */
const LandingPage = () => {
  const { navbarRef, isMenuOpen, setIsMenuOpen } = useContext(MenuContext)
  return (
    <>
      <div className={styles.landingPage}>
        <MenuContext value={{ navbarRef, isMenuOpen, setIsMenuOpen }}>
          <Header />
        </MenuContext>
        <MainLayout />
        {/* <Footer /> */}
      </div>
    </>
  )
}

export default LandingPage
