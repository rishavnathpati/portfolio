import type { CSSProperties, ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { imageDimensions } from '@/lib/content';

// Every page shares one grid: a margin column for labels and facts, and the content column.
// The classes are in globals.css.

// Each word sits in a clipped box and rises into it, one word after another.
function Words({ text }: { text: string }) {
  return text.split(' ').map((word, i) => (
    <span key={i}>
      {i > 0 && ' '}
      <span className="rise">
        <span style={{ '--i': i } as CSSProperties}>{word}</span>
      </span>
    </span>
  ));
}

export function Facts({ items }: { items: [string, ReactNode][] }) {
  return (
    <dl className="facts">
      {items.map(([term, value]) => (
        <div key={term}>
          <dt>{term}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

// The top of a page: its title, whatever follows it, facts in the margin, and an optional cover on the right.
export function PageIntro({
  title,
  name,
  back,
  facts,
  image,
  imageAlt,
  children,
}: {
  title: string;
  // The home page sets its title, a name, one size larger.
  name?: boolean;
  back?: { href: string; label: string };
  facts?: [string, ReactNode][];
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
}) {
  return (
    <header className="sec intro">
      <div className={image ? 'intro-main has-art' : 'intro-main'}>
        <div>
          {back && (
            <Link href={back.href} className="back">
              <span aria-hidden="true">←</span> {back.label}
            </Link>
          )}
          <h1 className={name ? 'display' : 'display title'}>
            <Words text={title} />
          </h1>
          {children}
        </div>
        {image && (
          <div className="intro-art paper">
            <Image
              src={image}
              alt={imageAlt ?? ''}
              {...imageDimensions(image)}
              priority
              sizes="(min-width: 72rem) 30vw, calc(100vw - 2.5rem)"
            />
          </div>
        )}
      </div>
      {facts && <Facts items={facts} />}
    </header>
  );
}

// A section under a rule. `label` is a numbered heading in the margin; `rail` is anything
// else that belongs there, such as the facts beside an article.
export function Section({
  label,
  rail,
  tight,
  children,
}: {
  label?: string;
  rail?: ReactNode;
  tight?: boolean;
  children: ReactNode;
}) {
  return (
    <section className={tight ? 'sec tight' : 'sec'} data-reveal>
      {label && <h2 className="sec-h">{label}</h2>}
      {rail && <div className="rail">{rail}</div>}
      <div className="sec-b">{children}</div>
    </section>
  );
}
