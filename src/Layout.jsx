import React from 'react'
import Header from './components/04router/Header/Header.jsx'
import { Outlet } from 'react-router-dom'
import Footer from './components/04router/Footer/Footer.jsx'



function Layout() {
  return (
    <>
      <div className="bg-red-500 text-white text-center py-2">DEBUG: Layout rendered</div>
      <Header />
      <Outlet />
      <Footer/>
    </>
  )
}

export default Layout