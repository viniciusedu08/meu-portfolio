// Textos em PT-BR e EN. Edite com suas informacoes reais.
export const translations = {
  pt: {
    nav: {
      home: 'Inicio',
      about: 'Sobre Mim',
      projects: 'Projetos',
      experience: 'Experiencias',
      contact: 'Contato',
    },
    home: {
      status: 'Disponivel para projetos',
      greeting: 'Ola, eu sou o',
      name: 'Vinicius Eduardo',
      roles: ['Estudante de Engenharia de Software na PUC Minas'],
      tagline:
        'Em busca do primeiro estagio em desenvolvimento de software. Gosto de Python, desenvolvimento web e de transformar teoria em solucoes praticas.',
      ctaProjects: 'Ver projetos',
      ctaContact: 'Fale comigo',
    },
    about: {
      title: 'Sobre Mim',
      subtitle: 'Um pouco da minha trajetoria, formacao e objetivos.',
      paragraphs: [
        'Sou o Vinicius Eduardo, estudante de Engenharia de Software na PUC Minas, apaixonado por tecnologia, desenvolvimento de software e resolucao de problemas.',
        'Atualmente estou aprimorando minhas habilidades em desenvolvimento web, APIs RESTful e aplicacoes Full Stack, desenvolvendo projetos academicos e pessoais para transformar conhecimentos teoricos em solucoes praticas.',
        'Meu objetivo e crescer como desenvolvedor de software, contribuir para projetos relevantes e construir solucoes que gerem valor para as pessoas e empresas.',
      ],
      interestsTitle: 'Interesses',
      interests: ['Desenvolvimento Web & Full Stack', 'APIs RESTful com Node.js', 'Interfaces web', 'Python', 'Inteligencia Artificial', 'Empreendedorismo digital'],
      skillsTitle: 'Habilidades Tecnicas',
      educationTitle: 'Formacao',
      education: [
        {
          course: 'Engenharia de Software (2º periodo)',
          school: 'PUC Minas - Coracao Eucaristico',
          period: '2026 - 2029 (previsao)',
        },
      ],
    },
    projects: {
      title: 'Projetos',
      subtitle: 'Uma selecao dos meus projetos, comecando pelo principal.',
      repoLabel: 'Repositorio',
    },
    experience: {
      title: 'Experiencias',
      subtitle: 'Projetos academicos e colaboracoes que marcam minha trajetoria ate aqui. Em busca do primeiro estagio na area.',
    },
    contact: {
      title: 'Contato',
      subtitle: 'Fique a vontade para entrar em contato pelos canais abaixo ou pelo formulario.',
      channelsTitle: 'Canais',
      formTitle: 'Envie uma mensagem',
      name: 'Nome',
      email: 'E-mail',
      message: 'Mensagem',
      namePlaceholder: 'Seu nome',
      emailPlaceholder: 'voce@email.com',
      messagePlaceholder: 'Escreva sua mensagem...',
      send: 'Enviar mensagem',
      sending: 'Enviando...',
      success: 'Mensagem enviada com sucesso! Em breve retornarei o contato.',
      error: 'Nao foi possivel enviar. Tente novamente ou use um dos canais ao lado.',
      notConfigured:
        'O envio por e-mail ainda nao foi configurado. Preencha as variaveis do EmailJS no arquivo .env.',
      validation: {
        nameRequired: 'Informe seu nome.',
        nameMin: 'O nome deve ter ao menos 2 caracteres.',
        emailRequired: 'Informe seu e-mail.',
        emailInvalid: 'Informe um e-mail valido.',
        messageRequired: 'Escreva uma mensagem.',
        messageMin: 'A mensagem deve ter ao menos 10 caracteres.',
      },
    },
    notFound: {
      title: 'Pagina nao encontrada',
      text: 'A pagina que voce procura nao existe.',
      back: 'Voltar ao inicio',
    },
    footer: {
      rights: 'Todos os direitos reservados.',
      builtWith: 'Feito com React + Vite',
    },
  },

  en: {
    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      experience: 'Experience',
      contact: 'Contact',
    },
    home: {
      status: 'Available for projects',
      greeting: "Hi, I'm",
      name: 'Vinicius Eduardo',
      roles: ['Software Engineering student at PUC Minas'],
      tagline:
        'Looking for my first internship in software development. I enjoy Python, web development and turning theory into practical solutions.',
      ctaProjects: 'View projects',
      ctaContact: 'Get in touch',
    },
    about: {
      title: 'About Me',
      subtitle: 'A bit about my background, education and goals.',
      paragraphs: [
        "I'm Vinicius Eduardo, a Software Engineering student at PUC Minas, passionate about technology, software development and problem solving.",
        'I am currently improving my skills in web development, RESTful APIs and Full Stack applications, building academic and personal projects to turn theoretical knowledge into practical solutions.',
        'My goal is to grow as a software developer, contribute to relevant projects and build solutions that create value for people and companies.',
      ],
      interestsTitle: 'Interests',
      interests: ['Web & Full Stack Development', 'RESTful APIs with Node.js', 'Web interfaces', 'Python', 'Artificial Intelligence', 'Digital entrepreneurship'],
      skillsTitle: 'Technical Skills',
      educationTitle: 'Education',
      education: [
        {
          course: 'Software Engineering (2nd semester)',
          school: 'PUC Minas - Coracao Eucaristico',
          period: '2026 - 2029 (expected)',
        },
      ],
    },
    projects: {
      title: 'Projects',
      subtitle: 'A selection of my projects, starting with the main one.',
      repoLabel: 'Repository',
    },
    experience: {
      title: 'Experience',
      subtitle: 'Academic projects and collaborations that shape my journey so far. Looking for my first internship in the field.',
    },
    contact: {
      title: 'Contact',
      subtitle: 'Feel free to reach out through the channels below or the form.',
      channelsTitle: 'Channels',
      formTitle: 'Send a message',
      name: 'Name',
      email: 'Email',
      message: 'Message',
      namePlaceholder: 'Your name',
      emailPlaceholder: 'you@email.com',
      messagePlaceholder: 'Write your message...',
      send: 'Send message',
      sending: 'Sending...',
      success: 'Message sent successfully! I will get back to you soon.',
      error: 'Could not send. Please try again or use one of the channels on the side.',
      notConfigured:
        'Email sending is not configured yet. Fill in the EmailJS variables in the .env file.',
      validation: {
        nameRequired: 'Please enter your name.',
        nameMin: 'Name must be at least 2 characters.',
        emailRequired: 'Please enter your email.',
        emailInvalid: 'Please enter a valid email.',
        messageRequired: 'Please write a message.',
        messageMin: 'Message must be at least 10 characters.',
      },
    },
    notFound: {
      title: 'Page not found',
      text: 'The page you are looking for does not exist.',
      back: 'Back to home',
    },
    footer: {
      rights: 'All rights reserved.',
      builtWith: 'Built with React + Vite',
    },
  },
}
