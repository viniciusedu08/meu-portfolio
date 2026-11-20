import Reveal from './Reveal.jsx'

// Cabecalho padrao das secoes: indice da secao (mono) + titulo (serif) + lede.
// O indice vem da ordem real das secoes no menu, entao e informacao, nao enfeite.
export default function SectionHeader({ index, title, subtitle }) {
  return (
    <Reveal className="section-head">
      {index && <span className="idx">{index}</span>}
      <h2>{title}</h2>
      {subtitle && <p className="lede">{subtitle}</p>}
    </Reveal>
  )
}
