import { useEffect, useRef, useState } from 'react'
import styles from './CodeBackdrop.module.css'

// Textura de codigo fantasma no fundo. Cada pagina usa uma "variante"
// diferente: trecho de codigo + posicao distintos, para nao repetir.
const snippets = {
  home: `function build() {
  return <Portfolio />
}

export default vinicius;
// construindo, sempre`,

  about: `const vinicius = {
  curso: "Eng. de Software",
  foco: ["web", "python"],
  meta: "gerar valor"
}`,

  projects: `projetos.map((p) => (
  <Projeto key={p.id} {...p} />
))
// do mais antigo ao recente`,

  experience: `while (estudando) {
  aprender()
  praticar()
  evoluir()
}`,

  contact: `fetch("/contato", {
  method: "POST",
  body: mensagem
}).then(responder)`,

  notFound: `try {
  render(pagina)
} catch (e) {
  // 404
}`,
}

// Respeita a preferencia do usuario por menos movimento.
function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

// Digita o texto caractere a caractere, uma unica vez.
function useTypeOnce(text, { enabled, speed = 45 } = {}) {
  const [shown, setShown] = useState(enabled ? '' : text)
  const [done, setDone] = useState(!enabled)
  const indexRef = useRef(0)

  useEffect(() => {
    if (!enabled) {
      setShown(text)
      setDone(true)
      return
    }
    indexRef.current = 0
    setShown('')
    setDone(false)

    const id = setInterval(() => {
      indexRef.current += 1
      setShown(text.slice(0, indexRef.current))
      if (indexRef.current >= text.length) {
        clearInterval(id)
        setDone(true)
      }
    }, speed)

    return () => clearInterval(id)
  }, [text, enabled, speed])

  return { shown, done }
}

// `animate`: liga o efeito de "digitar" (usado so na Home).
export default function CodeBackdrop({ variant = 'home', animate = false }) {
  const code = snippets[variant] ?? snippets.home
  const enabled = animate && !prefersReducedMotion()
  const { shown, done } = useTypeOnce(code, { enabled })

  return (
    <pre className={`${styles.code} ${styles[variant] ?? ''}`} aria-hidden="true">
      {shown}
      {enabled && !done && <span className={styles.caret}>|</span>}
    </pre>
  )
}
