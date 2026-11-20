# 🧑‍💻 Meu Portfólio Profissional

> Website de portfólio profissional desenvolvido em **React + Vite**, com design responsivo, suporte a dois idiomas (PT/EN), linha do tempo de projetos, experiências e formulário de contato funcional via e-mail.

---

## 🚧 Status do Projeto

[![Site](https://img.shields.io/badge/site-online-brightgreen)](https://vinicius-eduardo-portfolio.vercel.app)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Licença](https://img.shields.io/badge/licença-MIT-blue)

---

## 📚 Índice

- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades Principais](#-funcionalidades-principais)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Dependências e Bibliotecas](#-dependências-e-bibliotecas)
- [Estrutura de Pastas](#-estrutura-de-pastas)
- [Instalação e Execução](#-instalação-e-execução)
- [Configuração do Formulário de Contato (EmailJS)](#-configuração-do-formulário-de-contato-emailjs)
- [Deploy](#-deploy)
- [Personalização do Conteúdo](#-personalização-do-conteúdo)
- [Link do Site Publicado](#-link-do-site-publicado)
- [Autor](#-autor)
- [Licença](#-licença)

---

## 📝 Sobre o Projeto

Este é um **website de portfólio profissional** cujo objetivo é apresentar a trajetória,
habilidades, projetos e formas de contato de maneira moderna, acessível e responsiva.

O site é uma **Single Page Application (SPA)** construída com **React + Vite** e organizada
em seções acessadas por um menu de navegação:

- **Início** — hero de apresentação com efeito de digitação e atalhos para as principais seções.
- **Sobre Mim** — apresentação bilíngue (**Português / Inglês**) com formação, interesses e habilidades.
- **Projetos** — linha do tempo (timeline) dos projetos, do mais antigo ao mais recente.
- **Experiências** — experiências profissionais, estágios, open source e eventos técnicos.
- **Contato** — ícones clicáveis (e-mail, WhatsApp, LinkedIn, GitHub) e formulário com envio por e-mail.

---

## ✨ Funcionalidades Principais

- 🌐 **Internacionalização (i18n)**: alternância entre Português e Inglês, com preferência salva no navegador.
- 🧭 **Navegação por rotas** com `react-router-dom` (uma rota por seção) e página 404.
- 🕒 **Timeline de projetos** ordenada do mais antigo ao mais recente, com nome, descrição, tecnologias, imagem e link para o repositório no GitHub.
- 💼 **Seção de experiências** com empresa/instituição, cargo/atividade, período e descrição.
- 📬 **Formulário de contato funcional** com validações (React Hook Form) e envio de e-mail pelo front-end (EmailJS).
- 📱 **Design responsivo** (desktop, tablet e mobile) com menu adaptativo.
- 🎬 **Animações** de entrada e microinterações com Framer Motion.
- ♿ **Acessibilidade**: foco visível, `aria-labels`, textos alternativos e suporte a `prefers-reduced-motion`.

---

## 🛠️ Tecnologias Utilizadas

### 💻 Front-end

- **[React 18](https://react.dev)** — biblioteca para construção de interfaces.
- **[Vite 5](https://vite.dev)** — ferramenta de build e servidor de desenvolvimento.
- **JavaScript (ES2020+)** e **JSX**.
- **CSS Modules** + variáveis CSS (tema dark, sem framework de CSS pesado).

### ☁️ Hospedagem

- **[Vercel](https://vercel.com)** — hospedagem gratuita ideal para projetos React + Vite (também compatível com **GitHub Pages** ou **Render**).

---

## 📦 Dependências e Bibliotecas

### Dependências de produção

| Pacote | Versão | Finalidade |
| --- | --- | --- |
| `react` / `react-dom` | ^18.3.1 | Biblioteca de UI e renderização no DOM |
| `react-router-dom` | ^6.28.0 | Roteamento entre as seções do site |
| `framer-motion` | ^11.11.17 | Animações e transições |
| `react-hook-form` | ^7.53.2 | Gerenciamento e validação do formulário |
| `@emailjs/browser` | ^4.4.1 | Envio de e-mail diretamente do front-end |
| `react-icons` | ^5.3.0 | Ícones (e-mail, WhatsApp, LinkedIn, GitHub, etc.) |

### Dependências de desenvolvimento

| Pacote | Versão | Finalidade |
| --- | --- | --- |
| `vite` | ^5.4.11 | Build e dev server |
| `@vitejs/plugin-react` | ^4.3.3 | Suporte a React no Vite |
| `eslint` + plugins React | ^9.14.0 | Análise estática de código |

---

## 📂 Estrutura de Pastas

```
meu-portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/          # Componentes reutilizáveis
│   │   ├── Layout.jsx        # Estrutura base (navbar + conteúdo + footer)
│   │   ├── Navbar.jsx        # Menu de navegação + troca de idioma
│   │   ├── Footer.jsx        # Rodapé com redes sociais
│   │   ├── SectionHeader.jsx # Cabeçalho padrão das seções
│   │   └── Reveal.jsx        # Wrapper de animação de entrada
│   ├── context/
│   │   └── LanguageContext.jsx  # Contexto de idioma (PT/EN)
│   ├── data/                # Conteúdo editável do portfólio
│   │   ├── profile.js        # Dados pessoais, contato e habilidades
│   │   ├── projects.js       # Lista de projetos (timeline)
│   │   ├── experiences.js    # Lista de experiências
│   │   └── translations.js   # Textos em PT e EN
│   ├── hooks/
│   │   └── useTypewriter.js  # Efeito de digitação do hero
│   ├── pages/               # Páginas (uma por rota)
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Projects.jsx
│   │   ├── Experience.jsx
│   │   ├── Contact.jsx
│   │   └── NotFound.jsx
│   ├── styles/
│   │   └── global.css        # Estilos globais e variáveis de tema
│   ├── App.jsx               # Definição das rotas
│   └── main.jsx              # Ponto de entrada da aplicação
├── .env.example             # Exemplo de variáveis de ambiente (EmailJS)
├── index.html
├── vite.config.js
├── vercel.json              # Rewrites para SPA no deploy (Vercel)
├── eslint.config.js
└── package.json
```

---

## 🔧 Instalação e Execução

### Pré-requisitos

- **[Node.js](https://nodejs.org/)** versão **18 ou superior** (recomendado 20+).
- **npm** (acompanha o Node) ou outro gerenciador de pacotes.

### Passo a passo

```bash
# 1. Clone o repositório
git clone https://github.com/viniciusedu08/meu-portfolio.git

# 2. Acesse a pasta do projeto
cd meu-portfolio

# 3. Instale as dependências
npm install

# 4. (Opcional) Configure o envio de e-mail
#    Copie o arquivo de exemplo e preencha com suas credenciais do EmailJS
cp .env.example .env

# 5. Rode o projeto em modo de desenvolvimento
npm run dev
```

A aplicação ficará disponível em **http://localhost:5173**.

### Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a versão de produção na pasta `dist/` |
| `npm run preview` | Pré-visualiza localmente o build de produção |
| `npm run lint` | Executa o ESLint no projeto |

---

## 📧 Configuração do Formulário de Contato (EmailJS)

O formulário de contato usa o **[EmailJS](https://www.emailjs.com/)** para enviar e-mails
diretamente do front-end, sem back-end. Para ativá-lo:

1. Crie uma conta gratuita no EmailJS.
2. Crie um **Service** (serviço de e-mail, ex.: Gmail).
3. Crie um **Template** com as variáveis `from_name`, `from_email` e `message`.
4. Copie o `.env.example` para `.env` e preencha:

```env
VITE_EMAILJS_SERVICE_ID=seu_service_id
VITE_EMAILJS_TEMPLATE_ID=seu_template_id
VITE_EMAILJS_PUBLIC_KEY=sua_public_key
```

> Enquanto as variáveis não forem preenchidas, o formulário valida os campos
> normalmente e exibe um aviso informando que o envio ainda não foi configurado.
> Os canais diretos (e-mail, WhatsApp, LinkedIn, GitHub) continuam funcionando.

---

## 🚀 Deploy

O projeto está pronto para deploy gratuito. O caminho recomendado é a **Vercel**:

### Opção 1 — Vercel (recomendado)

1. Faça o push do projeto para um repositório no GitHub.
2. Acesse [vercel.com](https://vercel.com) e importe o repositório.
3. A Vercel detecta Vite automaticamente:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Adicione as variáveis de ambiente do EmailJS (se usar o formulário).
5. Clique em **Deploy**. O arquivo `vercel.json` já cuida dos *rewrites* para a SPA.

### Opção 2 — GitHub Pages / Render

- **Render:** crie um *Static Site*, com build `npm run build` e diretório de publicação `dist`.
- **GitHub Pages:** rode `npm run build` e publique o conteúdo da pasta `dist/`.

---

## 🎨 Personalização do Conteúdo

Todo o conteúdo fica centralizado e é fácil de editar:

- **Dados pessoais e contato:** `src/data/profile.js`
- **Projetos (timeline):** `src/data/projects.js`
- **Experiências:** `src/data/experiences.js`
- **Textos em PT/EN:** `src/data/translations.js`
- **Cores e identidade visual:** variáveis CSS no topo de `src/styles/global.css`

Para as imagens/GIFs dos projetos, substitua os links de placeholder em `projects.js`
por arquivos reais (coloque-os em `src/assets/projects/` e importe, ou use uma URL).

---

## 🌐 Link do Site Publicado

🔗 **[vinicius-eduardo-portfolio.vercel.app](https://vinicius-eduardo-portfolio.vercel.app)**

O site está publicado na Vercel e atualiza automaticamente a cada push na branch `main`.

---

## 👤 Autor

Desenvolvido por **Vinicius Eduardo** — estudante de Engenharia de Software na PUC Minas.

- 🐙 [GitHub](https://github.com/viniciusedu08)
- 💼 [LinkedIn](https://www.linkedin.com/in/vinicius-eduardo-98123b3b7/)
- 📸 [Instagram](https://www.instagram.com/viniizxx__)
- ✉️ vinibh09edu@gmail.com

---

## 📄 Licença

Este projeto é distribuído sob a **Licença MIT**. Sinta-se livre para usar como referência.
