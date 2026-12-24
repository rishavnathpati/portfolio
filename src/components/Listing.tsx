import type { ReactNode } from 'react';
import Image, { getImageProps } from 'next/image';
import Link from 'next/link';
import { imageDimensions, type Post, type Project } from '@/lib/content';
import { formatDate } from '@/lib/formatters';

// The lists of the site: index rows that share one set of columns, and illustrated cards.
// A row or card with `data-reveal` fades up when it scrolls into view (Reveal.tsx), and a row
// with `data-preview` shows that image beside the pointer (Preview.tsx).

// The cover at the size the pointer preview shows it, not the full-size file.
// (The box is 19rem wide; next/image returns the copy for a 2x screen, 640 pixels.)
const preview = (src?: string) => src && getImageProps({ src, alt: '', width: 320, height: 213 }).props.src;

function Heads({ labels }: { labels: string[] }) {
  return (
    // Hidden from screen readers: each row reads fine without its column names.
    <div className="ix-h" aria-hidden="true">
      {labels.map((label) => (
        <span key={label} className={label === 'Stack' ? 'st' : undefined}>
          {label}
        </span>
      ))}
    </div>
  );
}

function TitleLink({ href, children }: { href?: string; children: string }) {
  if (!href) return children;
  if (href.startsWith('/')) return <Link href={href}>{children}</Link>;
  return (
    <a href={href}>
      {children}{' '}
      <span className="out" aria-hidden="true">
        ↗
      </span>
    </a>
  );
}

export function ProjectIndex({ projects, head = true }: { projects: Project[]; head?: boolean }) {
  return (
    <div className="ix projects">
      {head && <Heads labels={['No.', 'Name', 'Year', 'Kind', 'Description', 'Stack']} />}
      <ul>
        {projects.map((project) => (
          <li key={project.slug} className="row" data-reveal data-preview={preview(project.image)}>
            <span className="n" />
            <h3 className="nm">
              <TitleLink href={project.href}>{project.title}</TitleLink>
            </h3>
            <span className="yr">{project.year}</span>
            <span className="kd">{project.kind}</span>
            <p className="ds">{project.summary}</p>
            <p className="st">{project.stack.join(', ')}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PostIndex({ posts }: { posts: Post[] }) {
  return (
    <div className="ix posts">
      <Heads labels={['Date', 'Title', 'About', 'Read']} />
      <ul>
        {posts.map((post) => (
          <li key={post.slug} className="row" data-reveal data-preview={preview(post.image)}>
            <time className="dt" dateTime={post.date}>
              {formatDate(post.date)}
            </time>
            <h3 className="nm">
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h3>
            <p className="ds">{post.excerpt}</p>
            <span className="yr">{post.minutes} min</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Jobs and degrees: a period, a title with a line under it, and a description.
export function TimeIndex({
  heads,
  items,
}: {
  heads: [string, string, string];
  items: { period: string; title: string; sub: string; body: ReactNode }[];
}) {
  return (
    <div className="ix times">
      <Heads labels={heads} />
      <ul>
        {items.map(({ period, title, sub, body }) => (
          <li key={period} className="row" data-reveal>
            <span className="dt">{period}</span>
            <h3 className="nm">
              {title}
              <span className="sub">{sub}</span>
            </h3>
            <div className="ds">{body}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}

// A card with a cover image above its title. Place cards inside <div className="plates">.
export function Plate({
  href,
  image,
  imageAlt,
  meta,
  title,
  priority,
  children,
}: {
  href: string;
  image?: string;
  imageAlt?: string;
  // For a card that is on screen when the page opens.
  priority?: boolean;
  meta: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <article className="plate" data-reveal>
      {image && (
        <div className="plate-art paper">
          <Image
            src={image}
            alt={imageAlt ?? ''}
            {...imageDimensions(image)}
            priority={priority}
            sizes="(min-width: 56rem) 40vw, (min-width: 40rem) 50vw, 100vw"
          />
        </div>
      )}
      <p className="plate-meta">
        {/* The figure number is added in CSS. */}
        <span />
        <span>{meta}</span>
      </p>
      <h3>
        <Link href={href}>{title}</Link>
      </h3>
      <p>{children}</p>
    </article>
  );
}
