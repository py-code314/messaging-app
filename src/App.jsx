/* -------------------------- Styles ------------------------------ */
// import styles from './App.module.css'
/* --------------------------- Hooks ------------------------------ */
import { useState, useRef } from 'react'
import { useOnClickOutside } from './hooks/useClick'
/* -------------------------- Context ----------------------------- */
import { MenuContext } from './contexts/menu/MenuContext'
/* ------------------------- Components --------------------------- */
import { Outlet } from 'react-router'

function App() {
  // State
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  // Refs
  const navbarRef = useRef(null)

  // Close menu if clicked outside of Navbar
  useOnClickOutside(navbarRef, () => setIsMenuOpen(false))
  return (
    <>
      <div>
        <MenuContext value={{ navbarRef, isMenuOpen, setIsMenuOpen }}>
          <Outlet />
        </MenuContext>
      </div>
    </>
  )
}

export default App
