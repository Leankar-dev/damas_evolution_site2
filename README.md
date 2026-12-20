# Damas Evolution: website

Website do **Damas Evolution**, jogo de damas brasileiras para Android, desenvolvido por [Leankar.dev](https://leankar.dev).

- [Baixar na Google Play](https://play.google.com/store/apps/details?id=dev.leankar.damas_evolution)
- [Política de privacidade do app](https://leankar-dev.github.io/damas_evolution_privacy_policy/)

## Estado

Em desenvolvimento. Estão prontas, nos cinco idiomas, a página inicial (com o treino de regras, as telas do app e o vídeo), as páginas de regras, perguntas frequentes e suporte, e a página de erro 404. SEO e desempenho estão feitos. Os testes passam no Windows e em Linux, e o workflow de publicação está preparado. Faltam a revisão dos textos e a publicação.

Endereço previsto: `damasevolution.leankar.dev`.

## O que o site tem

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
| Publicação | GitHub Pages, por GitHub Actions |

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

## Publicação

O workflow `.github/workflows/deploy.yml` tem três etapas:

| Etapa | Quando roda | O que faz |
|---|---|---|
| Testes | push e pull request na `main`, ou manualmente | testes de unidade, build e testes no navegador |
| Build de publicação | só na `main`, com a variável `SITE_URL` definida | gera o site com o endereço público |
| Publicação | depois do build | envia o site ao GitHub Pages |

Para publicar em um repositório:

1. Em **Settings → Pages**, escolha **GitHub Actions** como fonte.
2. Informe o domínio próprio na mesma tela e crie o registro `CNAME` no DNS.
3. Em **Settings → Secrets and variables → Actions → Variables**, crie `SITE_URL` com o endereço público.
4. Rode o workflow e, com o certificado emitido, ative **Enforce HTTPS**.

O workflow não usa segredos. Sem `SITE_URL`, só os testes rodam.

## Convenções

- Commits em [Conventional Commits](https://www.conventionalcommits.org/pt-br/), em português.
- Nomes no código em inglês; só o texto visível é traduzido.
- Código sem comentários: nomes claros carregam o significado.
