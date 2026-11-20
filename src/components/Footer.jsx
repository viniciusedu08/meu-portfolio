import { FaGithub, FaLinkedin, FaInstagram, FaWhatsapp, FaEnvelope } from 'react-icons/fa'
import { useLanguage } from '../context/LanguageContext.jsx'
import { profile } from '../data/profile.js'
import styles from './Footer.module.css'

export default function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  const socials = [
    { href: `mailto:${profile.email}`, icon: <FaEnvelope />, label: 'E-mail' },
    { href: `https://wa.me/${profile.whatsapp}`, icon: <FaWhatsapp />, label: 'WhatsApp' },
    { href: profile.linkedin, icon: <FaLinkedin />, label: 'LinkedIn' },
    { href: profile.github, icon: <FaGithub />, label: 'GitHub' },
    { href: profile.instagram, icon: <FaInstagram />, label: 'Instagram' },
  ]

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.brand}>{profile.name}</p>

        <ul className={styles.socials}>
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
        </ul>

        <p className={styles.copy}>
          &copy; {year} {profile.name}. {t('footer.rights')} &middot; {t('footer.builtWith')}
        </p>
      </div>
    </footer>
  )
}
