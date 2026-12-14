/* -------------------------- Styles ------------------------------ */
// import styles from './App.module.css'
/* --------------------------- Hooks ------------------------------ */
// import { useState, useRef } from 'react'

/* ------------------------- Components --------------------------- */
import { Outlet } from 'react-router'
// import Header from './components/layouts/header/Header'
// import Footer from './components/layouts/footer/Footer'

function App() {
  return (
    <>
      <div >
        {/* <Header /> */}
        <h1>Messaging App</h1>

        <Outlet />

        {/* <Footer /> */}
      </div>
    </>
  )
}

export default App
