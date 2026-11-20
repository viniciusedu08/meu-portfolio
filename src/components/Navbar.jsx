import { useEffect, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { HiMenu, HiX } from 'react-icons/hi'
import { HiSun, HiMoon } from 'react-icons/hi2'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useTheme } from '../context/ThemeContext.jsx'
import { profile } from '../data/profile.js'
import styles from './Navbar.module.css'

export default function Navbar() {
  const { t, lang, toggleLang } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Bloqueia scroll do body quando o menu mobile esta aberto.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const links = [
    { to: '/', label: t('nav.home'), end: true },
    { to: '/sobre', label: t('nav.about') },
    { to: '/projetos', label: t('nav.projects') },
    { to: '/experiencias', label: t('nav.experience') },
    { to: '/contato', label: t('nav.contact') },
  ]

  const linkClass = ({ isActive }) =>
    isActive ? `${styles.link} ${styles.active}` : styles.link

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.logo} onClick={() => setOpen(false)}>
          <span className={styles.logoMark}>~/</span>
          <span className={styles.logoName}>{profile.name.toLowerCase().replace(/\s+/g, '-')}</span>
        </Link>

        <nav className={styles.navDesktop} aria-label="Principal">
          <ul className={styles.list}>
            {links.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} end={l.end} className={linkClass}>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.themeBtn}
            onClick={toggleTheme}
            aria-label={
              theme === 'dark'
                ? lang === 'pt'
                  ? 'Ativar tema claro'
                  : 'Switch to light theme'
                : lang === 'pt'
                  ? 'Ativar tema escuro'
                  : 'Switch to dark theme'
            }
          >
            {theme === 'dark' ? <HiSun size={18} /> : <HiMoon size={18} />}
          </button>

          <button
            type="button"
            className={styles.langBtn}
            onClick={toggleLang}
            aria-label={lang === 'pt' ? 'Switch to English' : 'Mudar para Portugues'}
          >
            {lang === 'pt' ? 'PT' : 'EN'}
          </button>

          <button
            type="button"
            className={styles.menuBtn}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          >
            {open ? <HiX size={24} /> : <HiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <nav
        id="menu-mobile"
        className={`${styles.navMobile} ${open ? styles.navMobileOpen : ''}`}
        aria-label="Menu mobile"
      >
        <ul>
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end={l.end}
                className={linkClass}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
