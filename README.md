# Damas Evolution: website

Website do **Damas Evolution**, jogo de damas brasileiras para Android, desenvolvido por [Leankar.dev](https://leankar.dev).

- [Baixar na Google Play](https://play.google.com/store/apps/details?id=dev.leankar.damas_evolution)
- [Política de privacidade do app](https://leankar-dev.github.io/damas_evolution_privacy_policy/)

## Estado

Publicado em <https://damasevolution.leankar.dev>. Estão prontas, nos cinco idiomas, a página inicial (com o treino de regras, as telas do app e o vídeo), as páginas de regras, perguntas frequentes e suporte, e a página de erro 404. SEO e desempenho estão feitos. Os testes passam no Windows e em Linux, e os textos foram revisados.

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

## Paridade com o app

O site descreve o app: cópia das regras, telas, vídeo e textos. A cada versão nova do app, confira antes de publicar. Última conferência: 2026-12-20, app 1.1.0, política de 5 de dezembro de 2026.

| O que conferir | No app | No site |
|---|---|---|
| Versão | `pubspec.yaml` e a ficha da Play | capturas, vídeo, transcrição e perguntas frequentes |
| Regras do motor | `game_engine_impl.dart`, `draw_rules.dart`, `short_ending.dart` e o teste de perft | `src/rules/`, `src/config/scenes.ts`, números de `tests/unit/rules.test.ts`, página de regras e FAQ em `src/i18n/` |
| Política de privacidade | data e âncoras da página publicada | `src/config/site.ts`, seção de privacidade e perguntas sobre anúncios |
| Anúncios e consentimento | `ads_constants.dart`, caixa de consentimento e Configurações > Anúncios | privacidade, FAQ e requisitos |
| Android mínimo e permissões | build de release | `minimumAndroid` em `src/config/site.ts` e requisitos |
| Capturas | telas que mudaram | `src/assets/screens/`, `src/assets/ORIGIN.md`, legendas e texto alternativo |
| Vídeo | gravação nova | `public/video/`, `video` em `src/config/site.ts` e transcrição |
| Idiomas e nomes de menu | arquivos `.arb` | `src/i18n/` |
| Cores | `app_colors.dart` | `src/styles/tokens.ts` |
| Frases proibidas | recursos novos, compras ou outras plataformas | `tests/forbidden.ts` |

Regras que não mudam sem conferir o app:

- Nada de "sem anúncios", "100% offline" ou "não coleta dados".
- O tabuleiro 3D aparece só parado, até o app ser conferido em movimento.
- Só a plataforma publicada é citada, sem "em breve".

Depois de ajustar:

```bash
npm test
npm run build
npm run test:e2e
```

Se o topo da página inicial mudar, rode `npm run og`. Se algum texto mudar, rode `npm run review` e revise os cinco idiomas.

## Convenções

- Commits em [Conventional Commits](https://www.conventionalcommits.org/pt-br/), em português.
- Nomes no código em inglês; só o texto visível é traduzido.
- Código sem comentários: nomes claros carregam o significado.
