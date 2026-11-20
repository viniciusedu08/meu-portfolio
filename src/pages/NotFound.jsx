import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext.jsx'
import CodeBackdrop from '../components/CodeBackdrop.jsx'
import styles from './NotFound.module.css'

export default function NotFound() {
  const { t } = useLanguage()

  return (
    <section className={`section ${styles.wrap}`}>
      <CodeBackdrop variant="notFound" />
      <div className="container">
        <h1 className={styles.code}>404</h1>
        <h2 className={styles.title}>{t('notFound.title')}</h2>
        <p className={styles.text}>{t('notFound.text')}</p>
        <Link to="/" className="btn btn-primary">
          {t('notFound.back')}
        </Link>
      </div>
    </section>
  )
}
