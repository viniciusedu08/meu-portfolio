// Projetos em ordem de destaque (projeto principal primeiro).
// Dados extraidos do perfil GitHub viniciusedu08.
// Imagens locais ficam em src/assets/projects/ e sao importadas abaixo.
import meuBolsoImg from '../assets/projects/meu-bolso.png'
import pypongImg from '../assets/projects/pypong.png'

export const projects = [
  {
    id: 'meu-bolso',
    year: '2026',
    featured: true,
    title: {
      pt: 'Meu Bolso',
      en: 'Meu Bolso',
    },
    description: {
      pt: 'Projeto interdisciplinar da PUC Minas (TI2): aplicacao para controle financeiro pessoal, incluindo simulacoes. Contribui com a feature de simulacao.',
      en: 'PUC Minas interdisciplinary project (TI2): a personal finance app with simulations. I contributed the simulation feature.',
    },
    tech: ['Java', 'Spring'],
    repo: 'https://github.com/ICEI-PUC-Minas-PMGES-TI/pmg-es-2026-2-ti2-8183100-meu-bolso',
    demo: '',
    image: meuBolsoImg,
  },
  {
    id: 'pypong',
    year: '2026',
    title: {
      pt: 'PyPong',
      en: 'PyPong',
    },
    description: {
      pt: 'Jogo de ping-pong local para dois jogadores, em pixel art, feito em Python com Pygame. Cada jogador controla uma raquete e tenta superar o adversario para tirar suas vidas. A cada ponto a bola acelera, deixando a partida progressivamente mais desafiadora.',
      en: 'A local two-player ping-pong game in pixel art, built in Python with Pygame. Each player controls a paddle and tries to beat the opponent to take their lives. The ball speeds up with every point, making the match progressively harder.',
    },
    tech: ['Python', 'Pygame'],
    repo: 'https://github.com/daniell-2508/projeto_pygame',
    demo: '',
    image: pypongImg,
  },
]
