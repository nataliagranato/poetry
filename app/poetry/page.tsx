import type { Metadata } from 'next'
import { BlogPosts } from 'app/components/posts'

export const metadata: Metadata = {
    title: 'Poemas',
    description:
        'Explore os poemas de Natália Granato e encontre versos sobre amor, saudade, identidade e vida cotidiana.',
    alternates: {
        canonical: '/poetry',
    },
}

export default function Page() {
    return (
        <section>
            <h1 className="font-semibold text-2xl mb-8 tracking-tighter">Poetry</h1>
            <BlogPosts />
        </section>
    )
}
