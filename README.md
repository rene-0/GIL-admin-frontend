# GIL-admin-frontend

**GIL — Gestão inteligente para lanchonetes**

Painel administrativo para acompanhar o atendimento, gerenciar pedidos e organizar a operação de lanchonetes e pizzarias. Este repositório contém a interface web do projeto.

## Sobre o projeto

O projeto surgiu de conversas com donos de lanchonetes e pizzarias sobre a dificuldade de atender muitas mensagens pelo WhatsApp sem dedicar uma pessoa exclusivamente a essa tarefa. A proposta é facilitar o atendimento com respostas automáticas e permitir que a equipe acompanhe as conversas. Durante o desenvolvimento, foram incorporadas funcionalidades adicionais como a gestão de estoque e dos horários de atendimento.

A interface consome a [API do backend do GIL](https://github.com/rene-0/GIL-admin-backend). O atendimento automatizado pelo WhatsApp e pelo Gemini é processado no backend.

## Demonstração

<img src="./docs/images/login.png" alt="Tela de login" width="300"><img src="./docs/images/pedidos.png" alt="Gestão de pedidos" width="300"><img src="./docs/images/atendimento.png" alt="Tela de atendimento" width="300"><img src="./docs/images/mesas.png" alt="Tela de mesas" width="300"><img src="./docs/images/produtos.png" alt="Tela de produtos" width="300"><img src="./docs/images/ingredientes.png" alt="Tela de ingredientes" width="300"><img src="./docs/images/estoque.png" alt="Tela de estoque" width="300"><img src="./docs/images/agenda.png" alt="Tela de agenda" width="300"><img src="./docs/images/configuracao.png" alt="Tela de configuração" width="300">

## Funcionalidades implementadas

- **Atendimento:** listagem de conversas, visualização de mensagens e áudios (e tanscrição), envio de mensagens e opção de assumir o atendimento.
- **Pedidos:** listagem, consulta de detalhes, criação e atualização de pedidos, personalização de produtos e visualização para impressão.
- **Produtos e ingredientes:** cadastro e edição de itens do catálogo, composição de receitas e opções de personalização.
- **Estoque:** cadastro de itens, consulta de saldo, registro de entradas, perdas e ajustes, além do histórico de movimentações.
- **Mesas:** cadastro e manutenção de mesas do estabelecimento.
- **Horários:** configuração de horários semanais e exceções de atendimento.
- **Configurações:** dados do estabelecimento, taxa de entrega e parâmetros das integrações.
- **Atualizações em tempo real:** recebimento de eventos do backend para acompanhar mensagens, conversas e pedidos.
- **Acesso ao painel:** tela de login e navegação por rotas administrativas.

## Tecnologias utilizadas

| Tecnologia       | Uso no projeto                                                  |
| ---------------- | --------------------------------------------------------------- |
| React            | Construção das telas e componentes reutilizáveis                |
| TypeScript       | Tipagem dos dados, componentes e respostas da API               |
| Vite             | Servidor de desenvolvimento e geração dos arquivos da interface |
| Tailwind CSS     | Estilização e adaptação dos layouts                             |
| React Router     | Navegação entre as páginas                                      |
| Axios            | Requisições HTTP ao backend                                     |
| Socket.IO Client | Recebimento de eventos em tempo real                            |
| Lucide React     | Ícones da interface                                             |
| React Markdown   | Renderização de conteúdo Markdown                               |
| React Toastify   | Notificações na interface                                       |
| ESLint           | Verificação estática do código                                  |
| Docker e Nginx   | Geração da imagem e disponibilização dos arquivos da aplicação  |

## Como executar

### Desenvolvimento local

Pré-requisitos

- Node.js e npm. O Dockerfile utiliza Node.js 22.
- Backend do GLI disponível para as funcionalidades que dependem da API.

Na raiz do projeto, instale as dependências.

```sh
npm ci
```

Copie `example.env` para `.env` caso ainda não tenha um arquivo de ambiente. No PowerShell, use

```powershell
Copy-Item example.env .env
```

Configure `VITE_BACKEND_URL` com a URL base do backend, sem o sufixo `/api`. Para o backend local na porta 3000, por exemplo

```env
VITE_BACKEND_URL=http://localhost:3000
```

Inicie o servidor de desenvolvimento.

```sh
npm run dev
```

A interface estará disponível em `http://localhost:8080`, conforme a configuração do Vite.

### Com Docker Compose

Configure `.env` antes de gerar a imagem. A URL deve ser acessível pelo navegador que abrirá o painel.

```sh
docker compose up --build -d
```

O painel fica disponível em `http://localhost:8081`. Como o Vite incorpora a variável ao gerar os arquivos, gere a imagem novamente após alterar `VITE_BACKEND_URL`.

### Outros comandos

```sh
npm run build
npm run preview
npm run lint
```

O build verifica os tipos e gera os arquivos em `dist/`. O comando de preview serve os arquivos gerados localmente.

## Organização do código

```text
src/
  app/        Configuração da aplicação e das rotas
  context/    Estado compartilhado de autenticação
  helpers/    Cliente HTTP e funções auxiliares
  layout/     Estrutura visual do painel
  models/     Tipos dos dados utilizados na interface
  pages/      Páginas e componentes específicos de cada funcionalidade
  ui/         Componentes visuais reutilizáveis
```

As páginas agrupam componentes relacionados a cada área do painel. O atendimento também utiliza contextos para compartilhar o estado das conversas e o acesso ao Socket.IO.

## Decisões técnicas e conhecimentos aplicados

- **Componentização:** tabelas, formulários e diálogos são divididos em componentes, com elementos visuais compartilhados em `src/ui`.
- **Estado da interface:** hooks do React gerenciam estados locais. Contextos compartilham informações de autenticação e atendimento.
- **Comunicação HTTP:** um cliente Axios centraliza a URL da API e o tratamento de requisições.
- **Eventos em tempo real:** a interface atualiza informações de atendimento e pedidos a partir dos eventos recebidos pelo Socket.IO.
- **Tipagem dos dados:** tipos TypeScript representam entidades como pedidos, produtos, conversas e itens de estoque.
- **Layouts responsivos:** classes do Tailwind e estilos específicos adaptam componentes a diferentes tamanhos de tela.

## Demonstração e verificação

Com o backend configurado, acesse o painel e navegue pelas áreas de pedidos, atendimento e estoque para explorar os fluxos.

O projeto disponibiliza comandos de build e lint. A demonstração das operações depende dos dados e serviços disponíveis no backend.

## Melhorias futuras

- Adicionar testes automatizados para formulários e fluxos de navegação.
- Implementar práticas de CI/CD.
- Separar o cliente Socket.IO dos componentes de atendimento.
- Centralizar e desacoplar as chamadas HTTP dos componentes React.
- Avaliar o carregamento de páginas sob demanda (com lazy e suspense) para reduzir o tamanho do JavaScript carregado inicialmente.
- ~~Incluir exemplos visuais ou uma demonstração do fluxo de atendimento quando houver material disponível.~~
