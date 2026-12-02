# Arena Games - PWA (Frontend)

PWA em React para o **Arena Games**, sistema simples para cadastrar jogos, equipes e jogadores de e-sports.
Trabalho prático da disciplina de Programação para Web - IFSul Passo Fundo.

## Telas
- **Home**: total de jogos, equipes e jogadores
- **Jogos**, **Equipes** e **Jogadores**: CRUD completo, só para usuários logados (remover só para administrador)
- **Login**, **Criar conta** e **Meus dados** (o usuário vê e altera somente os próprios dados)
- **Sobre**

## Tecnologias
React (create-react-app com template PWA), React Router, React Bootstrap, Bootstrap Icons, Context API, jwt-decode e @react-oauth/google (login com Google).

## Como rodar localmente
```bash
yarn install
yarn start
```
O endereço da API fica no arquivo `.env`:
```
REACT_APP_ENDERECO_API=http://127.0.0.1:3002
```
Na Vercel, configure as variáveis de ambiente `REACT_APP_ENDERECO_API` (endereço da API na Render) e `REACT_APP_GOOGLE_CLIENT_ID` (Client ID do Google; sem ela o botão do Google não aparece).

## Estrutura
```
src/
  App.jsx                     rotas da aplicação
  componentes/
    MenuPublico.jsx           menu de quem não está logado
    MenuPrivado.jsx           menu de quem está logado (rotas em /privado)
    comuns/                   componentes reaproveitáveis (Alerta, Carregando, CampoEntrada, CampoSelect, Dialogo)
    telas/
      Home.jsx, Sobre.jsx
      jogo/ equipe/ jogador/   (Componente principal, Context, Tabela e Formulario)
  seguranca/                  Autenticacao.jsx (token no localStorage) e WithAuth.jsx (protege as telas)
  servicos/                   funções que chamam a API com fetch (enviando o token)
```
