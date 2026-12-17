/* -------------------------- Styles ------------------------------ */
import styles from './Header.module.css'
/* -------------------------- Icons ------------------------------ */
import logo from '../../../assets/icons/logo.svg'
/* ------------------------- Components --------------------------- */
// import Navbar from '../navbar/Navbar'

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.titleContainer}>
        {/* Logo  */}
        <img className={styles.logo} src={logo} alt="" width={50} height={50} />

        {/* Title */}
        <h1 className={styles.title}>
         Verbo
        </h1>
      </div>

      {/* <Navbar /> */}
    </header>
  )
}

export default Header
