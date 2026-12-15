# Guardian Agent — Painel dos operadores

Painel web para os operadores da empresa de portaria remota que usa o [Guardian Agent](https://github.com/MathArmos/backend-portaria), um agente de IA para WhatsApp. Quando o agente abre uma ocorrência ou passa uma conversa para um humano, é por aqui que o operador acompanha e resolve.

> **Status:** projeto encerrado, sem usuários reais e sem nada no ar. Detalhes em [Status](#status).

## Telas

| Tela | O que faz | Dados |
|---|---|---|
| Login | Entrada do operador com e-mail e senha | API (`POST /auth/operator/login`) |
| Ocorrências | Lista com filtros por status e tipo; o operador assume a ocorrência (status em andamento) e a resolve | API (listar, assumir, resolver). A criação de ocorrência pelo painel ainda é local: o formulário não coleta os IDs do morador e do condomínio. |
| Dispositivos | Tags e controles dos moradores: cadastro e avanço de status | API |
| Perfil do morador (qualidade) | Histórico de ocorrências de um morador | Nome e condomínio de exemplo fixos no código; o histórico vem da lista de ocorrências |
| Dashboard e Gestão de agentes | Páginas reservadas, sem conteúdo | Não implementadas |

## Arquitetura

```mermaid
flowchart LR
    U[Operador] --> R[React Router]
    R --> T[Telas]
    T --> Q[TanStack Query]
    Q --> S[Serviços com Axios]
    S -->|REST com JWT| API[API do Guardian Agent]
    T --> Z[Zustand: sessão e tema]
    Z -->|token| S
```

## Decisões técnicas

| Decisão | Motivo |
|---|---|
| TanStack Query para os dados da API | Cache, recarga e mutações (assumir e resolver ocorrência) sem estado manual em cada tela. |
| Zustand para a sessão, persistida no `localStorage` | O token sobrevive ao recarregar a página. Um interceptor do Axios põe o token em cada chamada e, em resposta 401, limpa a sessão e volta para o login. |
| Uma pasta por domínio (`src/modules/occurrences`, `devices`, `quality`) | Cada tela fica com seus componentes, hooks e estilos; o que é comum fica em `src/shared`. |

## Stack

React 18, Vite 5, TypeScript, TanStack Query, Zustand, React Router, styled-components, Axios.

## Como rodar localmente

Pré-requisito: a [API do Guardian Agent](https://github.com/MathArmos/backend-portaria) rodando em `localhost:3000`, com o seed aplicado.

```bash
npm install
cp .env.example .env    # preencha VITE_TENANT_ID com o TENANT_ID que o seed da API imprime
npm run dev             # http://localhost:5173
```

Em dev, `VITE_API_URL` fica vazio e o proxy do Vite cuida das chamadas. O seed da API cria o operador `carlos@portaria.example` com a senha `Operador@123`.

## Qualidade

- `npm run build` compila com o TypeScript (`tsc`) e gera o bundle com o Vite.
- `npm run lint` roda o ESLint, e o Prettier formata o código.
- Os commits seguem Conventional Commits (commitlint e husky). Antes de cada push, o husky roda o build e o lint.
- O painel não tem testes automatizados. Os testes do projeto estão na API.

## Status

- Projeto independente, de 02/2026 a 06/2026, junto com a [API](https://github.com/MathArmos/backend-portaria).
- O agente nunca teve usuários reais, e a infraestrutura foi removida em 08/2026. Nada está no ar.
- As telas de ocorrências, dispositivos e login usam a API. A criação de ocorrência e o perfil do morador ainda não, e o dashboard não foi feito.
- Os nomes, apartamentos e placas usados como exemplo no código são fictícios. <!-- PENDENTE: confirmar que os nomes de ATENDENTES e SAMPLE_PAYLOAD (src/modules/occurrences/config/occurrenceTypes.ts) são fictícios -->
- Este repositório é uma cópia do repositório de trabalho, com o histórico filtrado: saíram os documentos internos e os mocks de tela.
