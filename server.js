/**
 * DevControl Sites Hub
 * Servidor Node.js com Express.js
 *
 * Responsável por:
 *  - Servir arquivos estáticos da pasta /public
 *  - Disponibilizar rotas amigáveis para cada página do portfólio
 *  - Centralizar o acesso ao dashboard e aos sites comerciais fictícios
 *
 * Autor: João Victor
 */

const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

/**
 * Servir arquivos estáticos (HTML, CSS, JS, imagens) da pasta /public.
 * Tudo que está em public fica acessível diretamente pela raiz da URL.
 */
app.use(express.static(path.join(__dirname, 'public')));

/**
 * Rotas amigáveis do projeto.
 * Cada rota envia o respectivo arquivo HTML localizado em /public.
 */
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
});

app.get('/assistencia-tecnica', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'assistencia-tecnica.html'));
});

app.get('/barbearia', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'barbearia.html'));
});

app.get('/restaurante', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'restaurante.html'));
});

app.get('/loja', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'loja.html'));
});

app.get('/clinica', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'clinica.html'));
});

/**
 * Rota 404 - qualquer URL não mapeada cai aqui.
 */
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'public', 'index.html'));
});

/**
 * Inicialização do servidor.
 */
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
