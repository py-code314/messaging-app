/* ------------------------ Styles -------------------------------- */
import styles from './Navbar.module.css'
/* -------------------------- Icons ------------------------------ */
import rightArrowIcon from '../../../assets/icons/icon-right-arrow.svg'
import menuIcon from '../../../assets/icons/icon-menu.svg'
/* ------------------------ Components ---------------------------- */
import { Link } from 'react-router'
import Button from '../../core/button/Button'

const Navbar = () => {
  return (
    <>
      <div className={styles.navbarContainer}>
        <Button
          className="menuToggleBtn"
          // onClick={handleClick}
          // onKeyDown={handleKeyDown}
          ariaLabel="Main navigation menu"
          // ariaExpanded={isMenuOpen}
        >
          <img
            className={styles.menuIcon}
            src={menuIcon}
            alt=""
            width={24}
            height={24}
            aria-hidden="true"
          />
        </Button>
        {/* <div className={styles.test}></div> */}
        <nav className={styles.navbar}>
          {/* Nav links */}
          <ul className={styles.navList}>
            {/* Inactive links  */}
            <li className={styles.navItem}>
              <span className={styles.placeholderLink}>Features</span>
            </li>
            <li className={styles.navItem}>
              <span className={styles.placeholderLink}>Blog</span>
            </li>

            <li className={styles.navItem}>
              <span className={styles.placeholderLink}>Security</span>
            </li>
            <li className={styles.navItem}>
              <span className={styles.placeholderLink}>Privacy</span>
            </li>
            <li className={`${styles.navItem} ${styles.navLink}`}>
              <Link className={styles.link} to={`/login`}>
                Login
                <img
                  className={styles.rightArrow}
                  src={rightArrowIcon}
                  alt=""
                  width={20}
                  height={20}
                />
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </>
  )
}

export default Navbar
