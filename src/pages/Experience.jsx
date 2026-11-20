import { motion } from 'framer-motion'
import { FaBriefcase } from 'react-icons/fa'
import SectionHeader from '../components/SectionHeader.jsx'
import CodeBackdrop from '../components/CodeBackdrop.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { experiences } from '../data/experiences.js'
import styles from './Experience.module.css'

export default function Experience() {
  const { t, lang } = useLanguage()

  return (
    <section className="section">
      <CodeBackdrop variant="experience" />
      <div className="container">
        <SectionHeader
          index="03 /"
          title={t('experience.title')}
          subtitle={t('experience.subtitle')}
        />

        <ul className={styles.list}>
          {experiences.map((exp, i) => (
            <motion.li
              key={exp.id}
              className={styles.item}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <span className={styles.icon} aria-hidden="true">
                <FaBriefcase />
              </span>

              <div className={styles.content}>
                <div className={styles.topRow}>
                  <h3 className={styles.role}>{exp.role[lang]}</h3>
                  <span className={styles.period}>{exp.period[lang]}</span>
                </div>
                <p className={styles.company}>{exp.company}</p>
                <p className={styles.desc}>{exp.description[lang]}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
