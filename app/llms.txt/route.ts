import { getSortedBlogPosts } from 'app/poetry/utils'
import { baseUrl } from 'app/sitemap'

export const dynamic = 'force-static'

export function GET() {
  const poems = getSortedBlogPosts().map(
    (post) =>
      `- [${post.metadata.title}](${baseUrl}/poetry/${post.slug}): ${post.metadata.summary}`
  )

  const content = [
    '# Poesia de Natália Granato',
    '',
    '> Site oficial da poeta Natália Granato, com poemas autorais em português e páginas sobre suas publicações.',
    '',
    `Base URL: ${baseUrl}/`,
    '',
    'Este índice reúne links para as páginas públicas do site. Consulte cada poema em sua página original para obter o texto completo e seus metadados.',
    '',
    '## Páginas principais',
    '',
    `- [Início](${baseUrl}/): índice dos poemas autorais.`,
    `- [Poemas](${baseUrl}/poetry): lista de poemas publicados.`,
    `- [Sobre](${baseUrl}/about): poema apresentado na seção Sobre.`,
    `- [Livros](${baseUrl}/books): recomendações de leitura.`,
    `- [Feed RSS](${baseUrl}/rss): atualizações dos poemas.`,
    `- [Sitemap XML](${baseUrl}/sitemap.xml): URLs públicas do site.`,
    '',
    '## Poemas',
    '',
    ...poems,
    '',
  ].join('\n')

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  })
}
