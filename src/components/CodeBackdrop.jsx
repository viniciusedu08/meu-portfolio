import styles from './CodeBackdrop.module.css'

// Textura de codigo fantasma no fundo. Cada pagina usa uma "variante"
// diferente: trecho de codigo + posicao distintos, para nao repetir.
const snippets = {
  home: `function build() {
  return <Portfolio />
}

export default me;
// feito a mao, com cafe`,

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

// Posicao de cada variante (classe CSS correspondente).
export default function CodeBackdrop({ variant = 'home' }) {
  const code = snippets[variant] ?? snippets.home
  return (
    <pre className={`${styles.code} ${styles[variant] ?? ''}`} aria-hidden="true">
      {code}
    </pre>
  )
}
