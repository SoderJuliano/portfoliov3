# Portfolio V3 — Juliano Soder

Terceira versão do meu portfolio. Tema **"Deep Ocean Code"** — escuro, ciano elétrico e roxo tech, com animações em CSS puro, smooth scroll e foco em performance.

**Anteriores:** [v1](https://julianoportfolio.netlify.app) · [v2](https://juliano-soder.netlify.app)

## Stack

- **Angular 22** — standalone, **signals**, **zoneless**, sem Router (single-page)
- **SCSS** com design tokens em CSS custom properties (sem framework de UI)
- **`@defer`** nativo para code-splitting por seção (carrega ao entrar na viewport)
- **IntersectionObserver** para os reveals de scroll
- Projetos curados em `profile.ts` (sem dependência de API externa)
- Contato dispara email via backend próprio (`abra-api.top`, hospedado na Oracle)
- **sharp** para gerar as imagens WebP otimizadas

Zero dependências de runtime além do próprio Angular — animações, cursor de partículas, typewriter e smooth scroll são todos feitos à mão.

## Desenvolvimento

> Requer Node 24.16+ (veja `.nvmrc`). Use `nvm use` antes dos comandos.

```bash
npm install
npm start          # servidor de dev em http://localhost:4200
npm run build      # build de produção em dist/portfolio-v3/browser
npm test           # testes unitários (vitest)
npm run images     # regenera os WebP de /assets para /public/images
```

## Conteúdo

Edite **`src/app/data/profile.ts`** para atualizar links, skills e experiências —
os componentes consomem esse arquivo. Os textos (PT/EN) ficam em
**`src/app/core/language.service.ts`**.

As fotos originais estão em `/assets`; rode `npm run images` para gerar as versões
otimizadas em `/public/images`.

## Deploy (Netlify)

`netlify.toml` já está configurado: comando de build, publish dir, redirect SPA e
headers de cache (1 ano para JS/CSS com hash, 30 dias para imagens). Basta conectar
o repositório. O formulário de contato não depende do Netlify — chama o backend
`CONTACT_ENDPOINT` (definido em `profile.ts`) direto do navegador.

### Pendências (TODOs no código)

- Confirmar a URL do **LinkedIn** em `profile.ts`
- Ajustar os **períodos** das experiências em `profile.ts`
