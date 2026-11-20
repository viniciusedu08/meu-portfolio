import { useEffect, useState } from 'react'

// Efeito de maquina de escrever que alterna entre varias frases.
export default function useTypewriter(words, { typeSpeed = 90, deleteSpeed = 45, pause = 1400 } = {}) {
  const [text, setText] = useState('')
  const [index, setIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (!words || words.length === 0) return

    const current = words[index % words.length]

    // Reinicia ao trocar de idioma / lista.
    if (!deleting && text.length > current.length) {
      setText('')
      return
    }

    let delay = deleting ? deleteSpeed : typeSpeed

    if (!deleting && text === current) {
      delay = pause
    } else if (deleting && text === '') {
      setDeleting(false)
      setIndex((i) => (i + 1) % words.length)
      return
    }

    const timeout = setTimeout(() => {
      if (!deleting && text === current) {
        setDeleting(true)
        return
      }
      const next = deleting
        ? current.slice(0, text.length - 1)
        : current.slice(0, text.length + 1)
      setText(next)
    }, delay)

    return () => clearTimeout(timeout)
  }, [text, deleting, index, words, typeSpeed, deleteSpeed, pause])

  // Ao mudar a lista de palavras (troca de idioma), reinicia.
  useEffect(() => {
    setText('')
    setIndex(0)
    setDeleting(false)
  }, [words])

  return text
}
