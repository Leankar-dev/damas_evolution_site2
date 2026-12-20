# Damas Evolution: website

Website do **Damas Evolution**, jogo de damas brasileiras para Android, desenvolvido por [Leankar.dev](https://leankar.dev).

- [Baixar na Google Play](https://play.google.com/store/apps/details?id=dev.leankar.damas_evolution)
- [Política de privacidade do app](https://leankar-dev.github.io/damas_evolution_privacy_policy/)

## Estado

Em desenvolvimento. Estão prontas, nos cinco idiomas, a página inicial (com o treino de regras, as telas do app e o vídeo), as páginas de regras, perguntas frequentes e suporte, e a página de erro 404. SEO e desempenho estão feitos. Os testes passam no Windows e em Linux. Faltam a publicação e a revisão dos textos.

Endereço previsto: `damasevolution.leankar.dev`.

## O que está previsto

| Área | Descrição |
|---|---|
| Idiomas | português do Brasil, inglês, espanhol, francês e italiano |
| Temas | automático, claro e escuro |
| Regras | guia das damas brasileiras como o app as implementa, com diagramas |
| Treino de regras | posições curtas em que o visitante encontra o lance certo |
| Demais páginas | perguntas frequentes, suporte e 404 |
| Qualidade | responsivo de 320 a 1440 px e acessibilidade WCAG 2.2 AA |

## Tecnologia

| Camada | Escolha |
|---|---|
| Site estático | [Astro](https://astro.build) e TypeScript |
| Estilos | Tailwind CSS |
| Testes | Vitest e Playwright |
| Publicação | GitHub Pages, por GitHub Actions (ainda não configurada) |

## Instalação e comandos

Requer Node 24 (ver `.nvmrc`).

```bash
npm ci
npx playwright install
```

| Comando | O que faz |
|---|---|
| `npm run dev` | servidor de desenvolvimento em `http://localhost:4321` |
| `npm run check` | verificação de tipos |
| `npm run build` | verificação de tipos e build em `dist/` |
| `npm run preview` | serve o que está em `dist/` |
| `npm test` | testes de unidade |
| `npm run test:e2e` | testes no Chromium, Firefox e WebKit e jornada em três perfis de celular e tablet; rode `npm run build` antes |
| `npm run test:linux` | build e todos os testes num contêiner Linux, como no GitHub; precisa do Docker ligado |
| `npm run review` | gera em `docs/REVISAO_<idioma>.md` a planilha de revisão dos textos, mantendo o que já foi anotado |
| `npm run og` | gera em `public/og/` a imagem de compartilhamento de cada idioma; rode ao mudar o texto do topo |
| `npm run icons` | gera os ícones em `public/icons/` e o `favicon.ico` |

O endereço público do site vem da variável `SITE_URL`. Sem ela, o build usa `http://localhost:4321`; no GitHub Actions, o build falha.

## Convenções

- Commits em [Conventional Commits](https://www.conventionalcommits.org/pt-br/), em português.
- Nomes no código em inglês; só o texto visível é traduzido.
- Código sem comentários: nomes claros carregam o significado.
