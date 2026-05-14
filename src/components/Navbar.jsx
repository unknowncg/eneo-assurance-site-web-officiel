import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { HiMenuAlt3, HiX } from 'react-icons/hi'
import { motion, AnimatePresence } from 'framer-motion'
import { liensNavigation } from '../data/navigation'

/**
 * Barre de navigation sticky avec menu mobile.
 */
export default function Navbar() {
  const [menuOuvert, setMenuOuvert] = useState(false)
  const [scrolle, setScrolle] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolle(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOuvert ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOuvert])

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-shadow duration-300 ${
        scrolle ? 'bg-white/95 shadow-md backdrop-blur-md' : 'bg-white/90 backdrop-blur-sm'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-eneo-primary text-white font-bold text-sm shadow-md group-hover:scale-105 transition">
            EA
          </span>
          <span className="font-bold text-eneo-navy text-lg tracking-tight">
            Eneo <span className="text-eneo-primary">Assurance</span>
          </span>
        </Link>

        <ul className="hidden lg:flex items-center gap-1">
          {liensNavigation.map((lien) => (
            <li key={lien.to}>
              <NavLink
                to={lien.to}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-eneo-muted text-eneo-primary'
                      : 'text-eneo-navy/80 hover:text-eneo-primary hover:bg-eneo-muted/80'
                  }`
                }
              >
                {lien.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/rendez-vous"
            className="rounded-xl bg-eneo-primary px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-eneo-primary/25 transition hover:bg-eneo-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-eneo-primary focus-visible:ring-offset-2"
          >
            Consultation gratuite
          </Link>
        </div>

        <button
          type="button"
          className="lg:hidden rounded-lg p-2 text-eneo-navy hover:bg-eneo-muted"
          aria-expanded={menuOuvert}
          aria-controls="menu-mobile"
          onClick={() => setMenuOuvert((o) => !o)}
        >
          {menuOuvert ? <HiX className="h-7 w-7" /> : <HiMenuAlt3 className="h-7 w-7" />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOuvert ? (
          <motion.div
            id="menu-mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-eneo-navy/10 bg-white overflow-hidden"
          >
            <ul className="flex flex-col px-4 py-4 gap-1">
              {liensNavigation.map((lien) => (
                <li key={lien.to}>
                  <NavLink
                    to={lien.to}
                    onClick={() => setMenuOuvert(false)}
                    className={({ isActive }) =>
                      `block rounded-lg px-3 py-3 text-base font-medium ${
                        isActive ? 'bg-eneo-muted text-eneo-primary' : 'text-eneo-navy'
                      }`
                    }
                  >
                    {lien.label}
                  </NavLink>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  to="/rendez-vous"
                  onClick={() => setMenuOuvert(false)}
                  className="block w-full text-center rounded-xl bg-eneo-primary py-3 text-sm font-semibold text-white"
                >
                  Consultation gratuite
                </Link>
              </li>
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
