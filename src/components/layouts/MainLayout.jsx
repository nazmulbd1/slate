import { useEffect } from 'react'
import Navbar from '../Navbar'
import { Outlet, useLocation } from 'react-router-dom'
import Footer from '../Footer'
import { motion, useReducedMotion } from 'framer-motion'

const MainLayout = () => {
  const location = useLocation();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  return (
    <>
      <Navbar />
      {/* রুট বদলালে key পরিবর্তন হয় → প্রতিবার হালকা fade/slide-in ট্রানজিশন চলে */}
      <motion.main
        key={location.pathname}
        initial={prefersReduced ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <Outlet />
      </motion.main>
      <Footer />
    </>
  )
}

export default MainLayout
