import Link from 'next/link'
import { getSortedBlogPosts } from 'app/poetry/utils'

export function BlogPosts() {
  let allBlogs = getSortedBlogPosts()

  return (
    <div>
      {allBlogs.map((post) => (
        <Link
          key={post.slug}
          className="flex min-h-11 items-center py-2 mb-1 text-neutral-900 [.dark_&]:text-neutral-100 tracking-tight hover:translate-x-1 transition-transform"
          href={`/poetry/${post.slug}`}
        >
          {post.metadata.title}
        </Link>
      ))}
    </div>
  )
}
