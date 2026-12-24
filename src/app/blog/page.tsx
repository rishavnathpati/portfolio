import { notFound } from 'next/navigation';
import { Plate } from '@/components/Listing';
import { PageIntro, Section } from '@/components/Section';
import { pageMetadata } from '@/lib/config/metadata';
import { getPosts } from '@/lib/content';
import { formatDate } from '@/lib/formatters';
import { site } from '@/lib/data/site';

export const metadata = pageMetadata('Blog', site.blogDescription, '/blog');

export default function BlogPage() {
  const posts = getPosts();
  if (posts.length === 0) notFound();

  return (
    <>
      <PageIntro
        title="Blog"
        facts={[
          ['Posts', posts.length],
          [
            'Feed',
            <a key="feed" href="/feed.xml" className="link">
              RSS
            </a>,
          ],
        ]}
      >
        <p className="lede">{site.blogDescription}</p>
      </PageIntro>

      <Section label="All posts">
        <div className="plates">
          {posts.map((post) => (
            <Plate
              key={post.slug}
              href={`/blog/${post.slug}`}
              image={post.image}
              imageAlt={post.imageAlt}
              meta={`${formatDate(post.date)} · ${post.minutes} min`}
              title={post.title}
            >
              {post.excerpt}
            </Plate>
          ))}
        </div>
      </Section>
    </>
  );
}
