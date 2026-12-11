import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'

import { getBlogPost, getSortedBlogPosts } from './utils.ts'

test('resolves every poem from asynchronous route params', async () => {
    const postsDirectory = path.join(process.cwd(), 'app', 'poetry', 'posts')
    const slugs = fs
        .readdirSync(postsDirectory)
        .filter((file) => path.extname(file) === '.mdx')
        .map((file) => path.basename(file, '.mdx'))

    assert.ok(slugs.length > 2)

    for (const slug of slugs) {
        const post = await getBlogPost(Promise.resolve({ slug }))

        assert.equal(post?.slug, slug, `Poem not found for slug: ${slug}`)
    }
})

test('returns posts sorted by publishedAt descending', () => {
    const sorted = getSortedBlogPosts()

    assert.ok(sorted.length > 2)

    for (let index = 1; index < sorted.length; index++) {
        const previousTime = new Date(sorted[index - 1].metadata.publishedAt).getTime()
        const currentTime = new Date(sorted[index].metadata.publishedAt).getTime()
        assert.ok(
            previousTime >= currentTime,
            `Expected ${sorted[index - 1].slug} (${sorted[index - 1].metadata.publishedAt}) before ${sorted[index].slug} (${sorted[index].metadata.publishedAt})`
        )
    }
})
