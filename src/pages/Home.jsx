import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaInstagram, FaWhatsapp, FaEnvelope } from 'react-icons/fa'
import { HiArrowRight } from 'react-icons/hi'
import { useLanguage } from '../context/LanguageContext.jsx'
import { profile } from '../data/profile.js'
import CodeBackdrop from '../components/CodeBackdrop.jsx'
import styles from './Home.module.css'

// Entrada orquestrada unica no carregamento (nada de efeitos espalhados).
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
}
const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function Home() {
  const { t } = useLanguage()
  const roles = t('home.roles')
  const primaryRole = Array.isArray(roles) ? roles[0] : ''

  const socials = [
    { href: `mailto:${profile.email}`, icon: <FaEnvelope />, label: 'E-mail' },
    { href: `https://wa.me/${profile.whatsapp}`, icon: <FaWhatsapp />, label: 'WhatsApp' },
    { href: profile.linkedin, icon: <FaLinkedin />, label: 'LinkedIn' },
    { href: profile.github, icon: <FaGithub />, label: 'GitHub' },
    { href: profile.instagram, icon: <FaInstagram />, label: 'Instagram' },
  ]

  return (
    <section className={`section ${styles.hero}`}>
      {/* Textura de codigo no fundo: se "escreve" uma vez no carregamento */}
      <CodeBackdrop variant="home" animate />

      <motion.div
        className={`container ${styles.inner}`}
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.div className={styles.status} variants={item}>
          <span className="status">
            <span className="pulse" />
            {t('home.status')}
          </span>
        </motion.div>

        <motion.p className={styles.greeting} variants={item}>
          {t('home.greeting')}
        </motion.p>

        <motion.h1 className={styles.name} variants={item}>
          {t('home.name')}
        </motion.h1>

        <motion.p className={styles.role} variants={item}>
          {primaryRole}
        </motion.p>

        <motion.p className={styles.tagline} variants={item}>
          {t('home.tagline')}
        </motion.p>

        <motion.div className={styles.ctas} variants={item}>
          <Link to="/projetos" className="btn btn-primary">
            {t('home.ctaProjects')} <HiArrowRight />
          </Link>
          <Link to="/contato" className="btn btn-ghost">
            {t('home.ctaContact')}
          </Link>
        </motion.div>

        <motion.ul className={styles.socials} variants={item}>
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className={styles.socialLink}
              >
                {s.icon}
              </a>
            </li>
          ))}
        </motion.ul>
      </motion.div>
    </section>
  )
}
