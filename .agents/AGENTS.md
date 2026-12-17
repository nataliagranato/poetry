# Instruções do projeto

- Este projeto é um site em Next.js com App Router. Coloque páginas e rotas em `app/` e siga os padrões existentes de layouts, metadados e rotas dinâmicas. Prefira Server Components; use `'use client'` apenas quando houver interação ou APIs do navegador.
- Os poemas são conteúdo em `app/poetry/posts/*.mdx`. O nome do arquivo define o slug; preserve o frontmatter existente (`title`, `publishedAt`, `summary` e, quando necessário, `image`) e o texto autoral ao editar ou adicionar poemas.
- Reutilize as funções de leitura e ordenação de poemas em `app/poetry/utils.ts` e os componentes compartilhados em `app/components/`, em vez de duplicar lógica.
- Preserve a apresentação responsiva, os temas claro/escuro e a acessibilidade ao alterar componentes ou estilos. O Tailwind é integrado em `app/global.css`; siga os padrões de estilo do arquivo que estiver alterando.
- Use pnpm, conforme `package.json` e `README.md`. Não presuma que existam scripts de lint ou de teste no `package.json`: os testes atuais usam `node --test`.
- Depois de alterar comportamento, rode os testes relacionados com `node --test <arquivo-de-teste>`. A suíte existente pode ser executada com `node --test app/poetry/utils.test.mjs app/theme-script.test.mjs app/components/music-player.test.mjs`; rode `pnpm build` quando a alteração afetar a aplicação ou sua compilação.
