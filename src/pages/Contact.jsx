import { useState } from 'react'
import { useForm } from 'react-hook-form'
import emailjs from '@emailjs/browser'
import { FaGithub, FaLinkedin, FaInstagram, FaWhatsapp, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'
import { HiPaperAirplane } from 'react-icons/hi2'
import SectionHeader from '../components/SectionHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import CodeBackdrop from '../components/CodeBackdrop.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { profile } from '../data/profile.js'
import styles from './Contact.module.css'

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

export default function Contact() {
  const { t } = useLanguage()
  const [status, setStatus] = useState(null) // 'success' | 'error' | 'not-configured'

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm()

  const channels = [
    {
      href: `mailto:${profile.email}`,
      icon: <FaEnvelope />,
      label: 'E-mail',
      value: profile.email,
    },
    {
      href: `https://wa.me/${profile.whatsapp}`,
      icon: <FaWhatsapp />,
      label: 'WhatsApp',
      value: '(31) 99536-8328',
    },
    {
      href: profile.linkedin,
      icon: <FaLinkedin />,
      label: 'LinkedIn',
      value: 'Vinicius Eduardo',
    },
    {
      href: profile.github,
      icon: <FaGithub />,
      label: 'GitHub',
      value: `@${profile.username}`,
    },
    {
      href: profile.instagram,
      icon: <FaInstagram />,
      label: 'Instagram',
      value: '@viniizxx__',
    },
  ]

  const onSubmit = async (data) => {
    setStatus(null)

    // Sem credenciais do EmailJS -> avisa o usuario.
    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setStatus('not-configured')
      return
    }

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: data.name,
          from_email: data.email,
          message: data.message,
        },
        { publicKey: PUBLIC_KEY },
      )
      setStatus('success')
      reset()
    } catch (err) {
      console.error('Erro ao enviar e-mail:', err)
      setStatus('error')
    }
  }

  return (
    <section className="section">
      <CodeBackdrop variant="contact" />
      <div className="container">
        <SectionHeader
          index="04 /"
          title={t('contact.title')}
          subtitle={t('contact.subtitle')}
        />

        <div className={styles.grid}>
          {/* Canais de contato */}
          <Reveal className={styles.channels}>
            <h3>{t('contact.channelsTitle')}</h3>

            <p className={styles.location}>
              <FaMapMarkerAlt /> {profile.location}
            </p>

            <ul className={styles.channelList}>
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.channel}
                  >
                    <span className={styles.channelIcon}>{c.icon}</span>
                    <span className={styles.channelText}>
                      <strong>{c.label}</strong>
                      <span>{c.value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Formulario */}
          <Reveal className={styles.formWrap} delay={0.15}>
            <form
              className={styles.form}
              onSubmit={handleSubmit(onSubmit)}
              noValidate
            >
              <h3>{t('contact.formTitle')}</h3>

              <div className={styles.field}>
                <label htmlFor="name">{t('contact.name')}</label>
                <input
                  id="name"
                  type="text"
                  placeholder={t('contact.namePlaceholder')}
                  aria-invalid={errors.name ? 'true' : 'false'}
                  {...register('name', {
                    required: t('contact.validation.nameRequired'),
                    minLength: { value: 2, message: t('contact.validation.nameMin') },
                  })}
                />
                {errors.name && <span className={styles.error}>{errors.name.message}</span>}
              </div>

              <div className={styles.field}>
                <label htmlFor="email">{t('contact.email')}</label>
                <input
                  id="email"
                  type="email"
                  placeholder={t('contact.emailPlaceholder')}
                  aria-invalid={errors.email ? 'true' : 'false'}
                  {...register('email', {
                    required: t('contact.validation.emailRequired'),
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: t('contact.validation.emailInvalid'),
                    },
                  })}
                />
                {errors.email && <span className={styles.error}>{errors.email.message}</span>}
              </div>

              <div className={styles.field}>
                <label htmlFor="message">{t('contact.message')}</label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder={t('contact.messagePlaceholder')}
                  aria-invalid={errors.message ? 'true' : 'false'}
                  {...register('message', {
                    required: t('contact.validation.messageRequired'),
                    minLength: { value: 10, message: t('contact.validation.messageMin') },
                  })}
                />
                {errors.message && (
                  <span className={styles.error}>{errors.message.message}</span>
                )}
              </div>

              <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                {isSubmitting ? t('contact.sending') : t('contact.send')}
                <HiPaperAirplane />
              </button>

              {status === 'success' && (
                <p className={`${styles.feedback} ${styles.ok}`} role="status">
                  {t('contact.success')}
                </p>
              )}
              {status === 'error' && (
                <p className={`${styles.feedback} ${styles.fail}`} role="alert">
                  {t('contact.error')}
                </p>
              )}
              {status === 'not-configured' && (
                <p className={`${styles.feedback} ${styles.warn}`} role="alert">
                  {t('contact.notConfigured')}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
