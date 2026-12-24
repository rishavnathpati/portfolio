import { isValidElement, type ComponentProps, type ReactNode } from 'react';
import { CorridorDemo } from './CorridorDemo';
import { PlatformDemo } from './PlatformDemo';
import { imageDimensions } from '@/lib/content';
import Image from 'next/image';
import { MDXRemote } from 'next-mdx-remote/rsc';
import rehypePrettyCode from 'rehype-pretty-code';
import remarkGfm from 'remark-gfm';

// Components available in every post and project write-up without importing them.
// Styled in globals.css.

const noteLabels = { info: 'Note', warning: 'Warning', success: 'Done' };

function Note({ type = 'info', children }: { type?: keyof typeof noteLabels; children: ReactNode }) {
  return (
    <div role="note" className="note flow">
      <p className="label">{noteLabels[type]}</p>
      {children}
    </div>
  );
}

function Steps({ children }: { children: ReactNode }) {
  return <div className="steps flow">{children}</div>;
}

function Step({ children }: { children: ReactNode }) {
  return <div className="step flow">{children}</div>;
}

// A row of images, for phone screenshots that would be too tall at full width.
function Shots({ children }: { children: ReactNode }) {
  return <div className="shots">{children}</div>;
}

// A screenshot with a line under it that says what to look at. The file's own size is read
// at build time, so the page keeps room for it and phones get a smaller copy.
function Figure({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <figure>
      <Image
        src={src}
        alt={alt}
        {...imageDimensions(src)}
        sizes="(min-width: 90rem) 68rem, (min-width: 56rem) 80vw, 100vw"
      />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

// Markdown images are small phone screenshots in a <Shots> row, served as they are.
function Img(props: ComponentProps<'img'>) {
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  return <img loading="lazy" decoding="async" {...props} />;
}

const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const textOf = (node: ReactNode): string =>
  typeof node === 'string' || typeof node === 'number'
    ? String(node)
    : Array.isArray(node)
      ? node.map(textOf).join('')
      : isValidElement<{ children?: ReactNode }>(node)
        ? textOf(node.props.children)
        : '';

// Section headings carry an id, so the contents list beside an article can link to them.
function H2({ children }: { children?: ReactNode }) {
  return <h2 id={slug(textOf(children))}>{children}</h2>;
}

// The section headings of a write-up, as a list of links for the margin beside it.
// A write-up with fewer than three sections gets none.
export function Contents({ source }: { source: string }) {
  const headings = [...source.replace(/```[\s\S]*?```/g, '').matchAll(/^## (.+)$/gm)].map(([, heading]) =>
    heading.replace(/[`*_]/g, '').trim(),
  );
  if (headings.length < 3) return null;
  return (
    <nav className="toc" aria-labelledby="toc-label">
      <p id="toc-label" className="mono muted">
        On this page
      </p>
      <ol>
        {headings.map((text) => (
          <li key={text}>
            <a href={`#${slug(text)}`}>{text}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Mdx({ source }: { source: string }) {
  return (
    <MDXRemote
      source={source}
      components={{ CorridorDemo, PlatformDemo, Figure, Note, Step, Steps, Shots, img: Img, h2: H2 }}
      options={{
        mdxOptions: {
          remarkPlugins: [remarkGfm],
          rehypePlugins: [
            [
              rehypePrettyCode,
              // The high-contrast variants keep every token at 4.5:1 or better on the code background.
              {
                theme: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' },
                keepBackground: false,
              },
            ],
          ],
        },
      }}
    />
  );
}
