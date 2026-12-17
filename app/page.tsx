import type { Metadata } from 'next'
import { BlogPosts } from 'app/components/posts'

export const metadata: Metadata = {
  title: {
    absolute: 'Poemas autorais | Natália Granato',
  },
  description:
    'Leia poemas autorais de Natália Granato sobre amor, saudade, identidade e cotidiano.',
  alternates: {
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
