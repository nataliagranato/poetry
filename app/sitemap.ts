import type { MetadataRoute } from 'next'
import { getBlogPosts } from 'app/poetry/utils'

export const baseUrl = 'https://poetry.nataliagranato.xyz'

export default function sitemap(): MetadataRoute.Sitemap {
  let blogs = getBlogPosts().map((post) => ({
    url: `${baseUrl}/poetry/${post.slug}`,
  }))

  let routes = ['', '/poetry', '/about', '/books'].map((route) => ({
    url: `${baseUrl}${route}`,
  }))

  return [...routes, ...blogs]
}
