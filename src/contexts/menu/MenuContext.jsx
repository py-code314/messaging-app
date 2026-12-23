/* --------------------------- Hooks ------------------------------ */
import { createContext } from 'react'

/* Context for navbar and menu */
export const MenuContext = createContext({
  isMenuOpen: false,
  setIsMenuOpen: () => {},
  navbarRef: null,
})
