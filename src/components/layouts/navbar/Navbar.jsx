/* ------------------------ Styles -------------------------------- */
import styles from './Navbar.module.css'
/* -------------------------- Icons ------------------------------ */
import rightArrowIcon from '../../../assets/icons/icon-right-arrow.svg'
import menuIcon from '../../../assets/icons/icon-menu.svg'
/* ------------------------- Hooks -------------------------------- */
import { useCallback, useContext } from 'react'
/* ------------------------ Context ------------------------------- */
import { MenuContext } from '../../../contexts/menu/MenuContext'
/* ------------------------ Components ---------------------------- */
import { Link } from 'react-router'
import Button from '../../core/button/Button'

const Navbar = () => {
  // Context
  const { navbarRef, isMenuOpen, setIsMenuOpen } = useContext(MenuContext)

  // Open and close menu on button click and press of 'Enter' and 'Space bar' buttons
  const handleClick = useCallback(() => {
    setIsMenuOpen((prev) => !prev) // Toggle state
  }, [setIsMenuOpen])

  // Close menu on pressing 'Esc' button
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape' && isMenuOpen) {
        setIsMenuOpen(false)
      }
    },
    [setIsMenuOpen, isMenuOpen]
  )
  return (
    <>
      {/* No need for 'onKeyDown' event handler to open menu because
       browser fires 'click' event when 'Enter' or 'Space bar' buttons
       are pressed while 'toggle menu' button is focused. 
       Also, no need to check for 'e.key' as browser generates
       'click' event only for those two keys */}

      {/* Add 'onKeyDown' for 'Esc' key as pressing it doesn't fire 'click' event  */}
      <div ref={navbarRef} className={styles.navbarContainer}>
        <Button
          className="menuToggleBtn"
          onClick={handleClick}
          onKeyDown={handleKeyDown}
          ariaLabel="Main navigation menu"
          ariaExpanded={isMenuOpen}>
          <img
            className={styles.menuIcon}
            src={menuIcon}
            alt=""
            width={24}
            height={24}
            aria-hidden="true"
          />
        </Button>

        {/* Add 'open' class when the 'toggle menu' button is clicked */}
        <nav
          className={`${styles.navbar}  ${isMenuOpen ? styles.open : styles.hidden}`}>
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
