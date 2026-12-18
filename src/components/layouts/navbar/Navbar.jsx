/* ------------------------ Styles -------------------------------- */
import styles from './Navbar.module.css'
/* ------------------------ Components ---------------------------- */
import { Link } from 'react-router'

const Navbar = () => {
  return (
    <>
      <div className={styles.navbarContainer}>
        
        <nav className={styles.navbar}>
          {/* Nav links */}
          <ul className={styles.navList}>
            {/* Inactive links  */}
            <li className={styles.navItem}>
              <span className={styles.placeholderLink}>Features</span>
            </li>
            <li className={styles.navItem}>
              <span className={styles.placeholderLink}>How It Works</span>
            </li>
            <li className={styles.navItem}>
              <span className={styles.placeholderLink}>Security</span>
            </li>
            <li className={styles.navItem}>
              <Link className={styles.link} to={`/login`}>
                Login
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </>
  )
}

export default Navbar
