import type { Metadata } from 'next'
import { BlogPosts } from 'app/components/posts'

export const metadata: Metadata = {
  title: {
    absolute: 'A arte da palavra escrita, falada e cantada.
 | Natália Granato',
  },
  description:
    'A arte da palavra escrita, falada e cantada.
: {
    canonical: '/',
  },
}

export default function Page() {
  return (
    <section className="animate-fade-in">
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">
        Uma Luz Honesta
      </h1>

      <div className="my-8">
        <BlogPosts />
      </div>
    </section>
  )
}
