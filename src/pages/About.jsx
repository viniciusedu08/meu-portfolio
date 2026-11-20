import { FaGraduationCap } from 'react-icons/fa'
import SectionHeader from '../components/SectionHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import CodeBackdrop from '../components/CodeBackdrop.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { skills } from '../data/profile.js'
import styles from './About.module.css'

export default function About() {
  const { t } = useLanguage()

  const paragraphs = t('about.paragraphs')
  const interests = t('about.interests')
  const education = t('about.education')

  return (
    <section className="section">
      <CodeBackdrop variant="about" />
      <div className="container">
        <SectionHeader
          index="01 /"
          title={t('about.title')}
          subtitle={t('about.subtitle')}
        />

        <div className={styles.grid}>
          <Reveal className={styles.bio}>
            {Array.isArray(paragraphs) &&
              paragraphs.map((p, i) => <p key={i}>{p}</p>)}

            <div className={styles.interests}>
              <h3>{t('about.interestsTitle')}</h3>
              <ul className={styles.tags}>
                {Array.isArray(interests) &&
                  interests.map((item) => (
                    <li key={item} className={styles.tag}>
                      {item}
                    </li>
                  ))}
              </ul>
            </div>
          </Reveal>

          <Reveal className={styles.side} delay={0.15}>
            <div className={styles.block}>
              <h3>{t('about.skillsTitle')}</h3>
              <ul className={styles.skills}>
                {skills.map((skill) => (
                  <li key={skill} className={styles.skill}>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.block}>
              <h3>{t('about.educationTitle')}</h3>
              <ul className={styles.education}>
                {Array.isArray(education) &&
                  education.map((ed, i) => (
                    <li key={i} className={styles.eduItem}>
                      <span className={styles.eduIcon}>
                        <FaGraduationCap />
                      </span>
                      <div>
                        <strong>{ed.course}</strong>
                        <span className={styles.eduSchool}>{ed.school}</span>
                        <span className={styles.eduPeriod}>{ed.period}</span>
                      </div>
                    </li>
                  ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
