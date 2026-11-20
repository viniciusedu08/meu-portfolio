import { motion } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import SectionHeader from '../components/SectionHeader.jsx'
import CodeBackdrop from '../components/CodeBackdrop.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { projects } from '../data/projects.js'
import styles from './Projects.module.css'

export default function Projects() {
  const { t, lang } = useLanguage()

  return (
    <section className="section">
      <CodeBackdrop variant="projects" />
      <div className="container">
        <SectionHeader
          index="02 /"
          title={t('projects.title')}
          subtitle={t('projects.subtitle')}
        />

        <ol className={styles.timeline}>
          {projects.map((p, i) => (
            <motion.li
              key={p.id}
              className={styles.item}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.1 }}
            >
              <div className={styles.marker} aria-hidden="true">
                <span className={styles.dot} />
                <span className={styles.year}>{p.year}</span>
              </div>

              <article className={styles.card}>
                <div className={styles.media}>
                  <img
                    src={p.image}
                    alt={`${p.title[lang]} - ${t('projects.title')}`}
                    loading="lazy"
                  />
                </div>

                <div className={styles.body}>
                  <h3>{p.title[lang]}</h3>
                  <p className={styles.desc}>{p.description[lang]}</p>

                  <div className={styles.techWrap}>
                    <ul className={styles.techs}>
                      {p.tech.map((tech) => (
                        <li key={tech} className={styles.tech}>
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={styles.links}>
                    <a
                      href={p.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.repoLink}
                    >
                      <FaGithub /> {t('projects.repoLabel')}
                    </a>
                    {p.demo && (
                      <a
                        href={p.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.demoLink}
                      >
                        <FaExternalLinkAlt /> Demo
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
