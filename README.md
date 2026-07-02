# DevControl Sites Hub

> Portfólio web profissional com dashboard central interligado a múltiplas variações de sites comerciais. Construído com **Node.js**, **Express.js**, **HTML5**, **CSS3** e **JavaScript puro** — sem framework front-end e sem banco de dados.

---

## 📑 Sumário

- [Descrição](#-descrição)
- [Objetivo](#-objetivo)
- [Tecnologias usadas](#-tecnologias-usadas)
- [Como o Node.js foi usado](#-como-o-nodejs-foi-usado)
- [Como o Express.js foi usado](#-como-o-expressjs-foi-usado)
- [Estrutura de pastas](#-estrutura-de-pastas)
- [Rotas disponíveis](#-rotas-disponíveis)
- [Funcionalidades do dashboard](#-funcionalidades-do-dashboard)
- [Sites comerciais incluídos](#-sites-comerciais-incluídos)
- [Como instalar e rodar](#-como-instalar-e-rodar)
- [Autor](#-autor)
- [Licença](#-licença)

---

## 📝 Descrição

O **DevControl Sites Hub** é uma vitrine interativa que reúne, em um único projeto, um dashboard central no estilo SaaS e cinco sites comerciais fictícios totalmente navegáveis. Cada site possui identidade visual própria (paleta, tipografia e linguagem) e está interligado ao dashboard por meio de rotas Express.

O projeto serve como portfólio demonstrando:

- Organização de rotas no servidor
- Serviço de arquivos estáticos com Express
- Interface responsiva e moderna com CSS puro
- Lógica de dashboard com JavaScript puro
- Persistência local com `localStorage`
- Identidades visuais distintas por segmento

---

## 🎯 Objetivo

Demonstrar, na prática, a capacidade de estruturar um projeto Node.js completo do zero, com:

- Servidor HTTP em Express servindo páginas HTML estáticas
- Rotas amigáveis para cada página do portfólio
- Dashboard funcional com métricas, busca, filtro e persistência
- Sites comerciais com layout responsivo e botões de ação (WhatsApp, voltar ao dashboard)
- Código limpo, organizado e pronto para apresentação profissional

---

## 🧰 Tecnologias usadas

| Tecnologia      | Uso no projeto                                  |
|-----------------|-------------------------------------------------|
| **Node.js**     | Runtime JavaScript no servidor                  |
| **Express.js**  | Servidor HTTP, rotas e arquivos estáticos       |
| **HTML5**       | Estrutura semântica de todas as páginas         |
| **CSS3**        | Layout, tema escuro do dashboard, animações     |
| **JavaScript**  | Lógica do dashboard, filtros, localStorage      |
| **localStorage**| Persistência local dos projetos do dashboard   |

> ⚠️ Não foram usados frameworks front-end (React, Vue, etc.) nem bancos de dados. Tudo roda localmente sem dependências externas obrigatórias além do Express.

---

## 🟢 Como o Node.js foi usado

O Node.js é o runtime que executa o arquivo [`server.js`](./server.js) na raiz do projeto. Ele:

- Importa os módulos `express` e `path` nativos do ecossistema Node
- Cria a instância do aplicativo Express
- Define a porta `3000` para escuta HTTP
- Sobe o servidor com `app.listen(PORT, ...)`
- Exibe no console: `Servidor rodando em http://localhost:3000`

---

## 🚂 Como o Express.js foi usado

O Express é responsável por toda a camada HTTP do projeto:

1. **Arquivos estáticos**: `app.use(express.static(path.join(__dirname, 'public')))` serve todos os arquivos da pasta `public/` (HTML, CSS, JS, imagens).
2. **Rotas amigáveis**: cada página do portfólio tem uma rota dedicada que envia o respectivo arquivo HTML:
   ```js
   app.get('/dashboard', (req, res) => {
     res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
   });
   ```
3. **Rota 404**: qualquer URL não mapeada retorna para a página inicial.
4. **Inicialização**: `app.listen(3000, ...)` sobe o servidor em desenvolvimento.

---

## 📁 Estrutura de pastas

```
devcontrol-sites-hub/
├── package.json
├── package-lock.json
├── server.js                 # Servidor Express com todas as rotas
├── README.md
├── .gitignore
├── node_modules/             # Gerado por npm install (ignorado no git)
└── public/                   # Todos os arquivos estáticos
    ├── index.html            # Página inicial do portfólio
    ├── dashboard.html        # Dashboard SaaS
    ├── assistencia-tecnica.html
    ├── barbearia.html
    ├── restaurante.html
    ├── loja.html
    ├── clinica.html
    ├── style.css             # CSS único organizado por seções
    └── script.js             # JS único com detecção de página
```

---

## 🛣️ Rotas disponíveis

| Rota                      | Arquivo                       | Descrição                                  |
|---------------------------|-------------------------------|--------------------------------------------|
| `/`                       | `public/index.html`           | Página inicial do portfólio                |
| `/dashboard`              | `public/dashboard.html`       | Dashboard central com métricas e projetos  |
| `/assistencia-tecnica`    | `public/assistencia-tecnica.html` | TechFix Assistência                    |
| `/barbearia`              | `public/barbearia.html`       | Prime Barber                               |
| `/restaurante`            | `public/restaurante.html`     | Sabor Express                              |
| `/loja`                   | `public/loja.html`            | Urban Store                                |
| `/clinica`                | `public/clinica.html`         | VidaPlus Clínica                           |

---

## 🎛️ Funcionalidades do dashboard

O dashboard (`/dashboard`) foi construído no estilo SaaS com tema escuro e possui:

- **Menu lateral** com navegação para todos os sites comerciais
- **Topbar fixa** com relógio ao vivo e atalhos
- **4 cards de métricas**:
  - Total de sites
  - Projetos ativos
  - Orçamentos pendentes
  - Valor estimado (soma dos valores dos projetos)
- **Tabela de projetos** com:
  - Nome, categoria, status, valor e ações
- **Busca por nome** do projeto (em tempo real)
- **Filtro por status** (Ativo, Pendente, Concluído, Todos)
- **Botão "Abrir"** que abre o site correspondente em nova aba
- **Botão "Marcar como concluído"** com feedback visual e atualização das métricas
- **Atalhos rápidos** para abrir cada site comercial
- **Botão "Resetar dados"** para restaurar os projetos padrão
- **Persistência em `localStorage`**: seus status persistem entre sessões
- **Toast de feedback** ao realizar ações
- **Layout 100% responsivo** com menu hambúrguer no mobile
- **Não quebra** se o `localStorage` estiver vazio (inicializa com dados padrão)

---

## 🌐 Sites comerciais incluídos

### 🔧 TechFix Assistência (`/assistencia-tecnica`)
Assistência técnica fictícia especializada em manutenção de computadores, notebooks e smartphones. Visual azul técnico. Inclui hero, serviços, como funciona, diferenciais e contato com botão de WhatsApp.

### ✂️ Prime Barber (`/barbearia`)
Barbearia premium com tema escuro e detalhes dourados. Inclui hero, serviços, tabela de preços, galeria simples e agendamento via WhatsApp.

### 🍽️ Sabor Express (`/restaurante`)
Restaurante/cardápio digital com paleta laranja quente. Inclui hero, categorias filtráveis, pratos em destaque com pedido individual via WhatsApp, promoções e contato.

### 🛍️ Urban Store (`/loja`)
Loja online de roupas e acessórios urbanos com visual roxo neon. Inclui hero, produtos com preços, benefícios, promoção relâmpago, depoimentos e contato.

### 🏥 VidaPlus Clínica (`/clinica`)
Clínica médica multiespecialidade com paleta azul-claro médico. Inclui hero, especialidades, profissionais, passo a passo de agendamento, diferenciais e contato.

Cada site possui **identidade visual própria** e **botão para voltar ao dashboard**.

---

## ⚙️ Como instalar e rodar

### Pré-requisitos
- [Node.js](https://nodejs.org/) versão 14 ou superior instalado

### Passo a passo

1. **Clone o repositório** (ou baixe e extraia o ZIP):
   ```bash
   git clone https://github.com/seu-usuario/devcontrol-sites-hub.git
   cd devcontrol-sites-hub
   ```

2. **Instale as dependências**:
   ```bash
   npm install
   ```
   Isso instalará o Express e criará a pasta `node_modules/`.

3. **Inicie o servidor**:
   ```bash
   npm start
   ```

4. **Abra no navegador**:
   ```
   http://localhost:3000
   ```

### Scripts disponíveis

| Script        | Comando         | Descrição                              |
|---------------|-----------------|----------------------------------------|
| `npm start`   | `node server.js`| Sobe o servidor em produção/desenvolvimento |
| `npm run dev` | `node server.js`| Alias para desenvolvimento             |

> O servidor usa a porta **3000** por padrão.

---

## 👤 Autor

**João Victor**

Projeto desenvolvido como portfólio de demonstração em Node.js + Express.

---

## 📄 Licença

Distribuído sob a licença **MIT**. Veja [`package.json`](./package.json) para mais detalhes.

---

> DevControl Sites Hub — sites e sistemas que impulsionam negócios. 🚀
#   d e v c o t r o l - s i t e s - h u b  
 #   d e v c o t r o l - s i t e s - h u b  
 