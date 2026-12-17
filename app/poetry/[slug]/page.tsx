import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PoemReader } from '../../components/poem-reader'
import { getBlogPost, getBlogPosts, getSortedBlogPosts } from 'app/poetry/utils'
import { baseUrl } from 'app/sitemap'

type PoetryPageProps = {
    params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
    let posts = getBlogPosts()

    return posts.map((post) => ({
        slug: post.slug,
    }))
}

export async function generateMetadata({ params }: PoetryPageProps) {
    let post = await getBlogPost(params)
    if (!post) {
        return
    }

    let {
        title,
        publishedAt: publishedTime,
        summary: description,
        image,
    } = post.metadata
    let ogImage = image
        ? image
        : `${baseUrl}/og/${post.slug}`

    return {
        title,
        description,
        alternates: {
            canonical: `${baseUrl}/poetry/${post.slug}`,
        },
        openGraph: {
            title,
            description,
            type: 'article',
            publishedTime,
            url: `${baseUrl}/poetry/${post.slug}`,
            images: [
                {
                    url: ogImage,
                    secureUrl: ogImage,
                    width: 1200,
                    height: 630,
                    alt: title,
                    type: 'image/png',
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: [ogImage],
        },
    }
}

export default async function Poetry({ params }: PoetryPageProps) {
    const post = await getBlogPost(params)

    if (!post) {
        notFound()
    }

    const currentSlug = post.slug
    const posts = getSortedBlogPosts()
    const currentIndex = posts.findIndex((item) => item.slug === currentSlug)
    const previousPost = currentIndex > 0 ? posts[currentIndex - 1] : null
    const nextPost =
        currentIndex >= 0 && currentIndex < posts.length - 1
            ? posts[currentIndex + 1]
            : null

    return (
        <section className="animate-fade-in">
            <script
                type="application/ld+json"
                suppressHydrationWarning
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'BlogPosting',
                        headline: post.metadata.title,
                        datePublished: post.metadata.publishedAt,
                        description: post.metadata.summary,
                        image: post.metadata.image
                            ? `${baseUrl}${post.metadata.image}`
                            : `${baseUrl}/og/${post.slug}`,
                        url: `${baseUrl}/poetry/${post.slug}`,
                        author: {
                            '@type': 'Person',
                            name: 'Natália Granato',
                        },
                    }),
                }}
            />
            <h1 className="title font-semibold text-2xl tracking-tighter">
                {post.metadata.title}
            </h1>
            <PoemReader content={post.content} />
            <nav
                aria-label="Navegação entre poemas"
                className="mt-12 border-t border-neutral-200 pt-6 [.dark_&]:border-neutral-800"
            >
                <Link
                    href="/"
                    className="inline-flex min-h-11 min-w-11 items-center py-2 text-sm text-neutral-600 transition-colors hover:text-neutral-900 [.dark_&]:text-neutral-400 [.dark_&]:hover:text-neutral-100"
                >
                    ← Todos os poemas
                </Link>
                {(previousPost || nextPost) && (
                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {previousPost && (
                            <Link
                                href={`/poetry/${previousPost.slug}`}
                                className="flex min-h-11 flex-col justify-center rounded border border-neutral-200 px-3 py-2 text-left transition-colors hover:border-neutral-400 [.dark_&]:border-neutral-800 [.dark_&]:hover:border-neutral-600"
                            >
                                <span className="text-xs text-neutral-600 [.dark_&]:text-neutral-400">
                                    Anterior
                                </span>
                                <span className="text-sm font-medium text-neutral-900 [.dark_&]:text-neutral-100">
                                    {previousPost.metadata.title}
                                </span>
                            </Link>
                        )}
                        {nextPost && (
                            <Link
                                href={`/poetry/${nextPost.slug}`}
                                className="flex min-h-11 flex-col justify-center rounded border border-neutral-200 px-3 py-2 text-left transition-colors hover:border-neutral-400 sm:col-start-2 sm:text-right [.dark_&]:border-neutral-800 [.dark_&]:hover:border-neutral-600"
                            >
                                <span className="text-xs text-neutral-600 [.dark_&]:text-neutral-400">
                                    Próximo
                                </span>
                                <span className="text-sm font-medium text-neutral-900 [.dark_&]:text-neutral-100">
                                    {nextPost.metadata.title}
                                </span>
                            </Link>
                        )}
                    </div>
                )}
            </nav>
        </section>
    )
}
