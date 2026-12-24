import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Contents, Mdx } from '@/components/mdx';
import { PageIntro, Section } from '@/components/Section';
import { pageMetadata } from '@/lib/config/metadata';
import { getPosts } from '@/lib/content';
import { formatDate } from '@/lib/formatters';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPosts().find((item) => item.slug === slug);
  if (!post) return {};

  const metadata = pageMetadata(post.title, post.excerpt, `/blog/${slug}`, post.image, post.imageAlt);
  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, type: 'article', publishedTime: post.date },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const posts = getPosts();
  const index = posts.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();

  const post = posts[index];
  const series = post.series
    ? posts.filter((item) => item.series === post.series).sort((a, b) => (a.part ?? 0) - (b.part ?? 0))
    : [];
  const position = series.indexOf(post);
  const previous = series[position - 1];
  const next = series[position + 1];
  const earlier = posts[index + 1];
  const facts: [string, ReactNode][] = [
    ['Published', <time key="date" dateTime={post.date}>{formatDate(post.date)}</time>],
    ['Reading time', `${post.minutes} min`],
  ];
  if (post.series) {
    facts.push([
      'Devlog',
      <Link key="series" className="link" href={`/projects/${post.series}`}>
        Part {post.part} of {series.length}
      </Link>,
    ]);
  }

  return (
    <article>
      <PageIntro
        title={post.title}
        back={{ href: '/blog', label: 'Blog' }}
        image={post.image}
        imageAlt={post.imageAlt}
        facts={facts}
      >
        <p className="lede">{post.excerpt}</p>
      </PageIntro>

      <Section rail={<Contents source={post.content} />}>
        <div className="prose">
          <Mdx source={post.content} />
        </div>
      </Section>

      {post.series ? (
        <Section rail={<p className="mono muted">{next ? 'Next in the devlog' : 'Devlog'}</p>}>
          <nav aria-label="Devlog" className="flow">
            {next && (
              <Link className="mail" href={`/blog/${next.slug}`}>
                {next.title} <span aria-hidden="true">→</span>
              </Link>
            )}
            <ul className="links">
              {previous && (
                <li>
                  <Link className="link" href={`/blog/${previous.slug}`}>← Part {previous.part}</Link>
                </li>
              )}
              <li>
                <Link className="link" href={`/projects/${post.series}`}>All parts</Link>
              </li>
            </ul>
          </nav>
        </Section>
      ) : earlier && (
        <Section rail={<p className="mono muted">Earlier post</p>}>
          <Link href={`/blog/${earlier.slug}`} className="mail">
            {earlier.title}{' '}
            <span className="arr" aria-hidden="true">
              →
            </span>
          </Link>
          <p className="body">{earlier.excerpt}</p>
        </Section>
      )}
    </article>
  );
}
