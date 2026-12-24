import Link from 'next/link';
import { Clock } from '@/components/Clock';
import { PageIntro, Section } from '@/components/Section';
import { pageMetadata } from '@/lib/config/metadata';
import { faqs, services, steps } from '@/lib/data/services';
import { site } from '@/lib/data/site';

const description =
  "I take on freelance Unity work. I can help you get a prototype running, add voice to a character or figure out why a game slows down on a phone or a Quest.";

export const metadata = pageMetadata('Work with me', description, '/hire');

export default function HirePage() {
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent('Project brief')}`;

  return (
    <>
      <PageIntro
        title="Work with me"
        facts={[
          ['Based', site.location],
          ['Local time', <Clock key="clock" />],
          ['Reply', 'Usually within a day'],
        ]}
      >
        <p className="lede">{description}</p>
        <p className="mt-8">
          <a href={mailto} className="btn">
            Tell me about your project{' '}
            <span className="arr up" aria-hidden="true">
              ↗
            </span>
          </a>
        </p>
      </PageIntro>

      <Section label="My work">
        <ul className="offer">
          <li data-reveal>
            <h3>Voice in Unity</h3>
            <p>
              I’ve worked on{' '}
              <Link href="/projects/convai-integration" className="link">
                Convai’s Unity SDK
              </Link>{' '}
              since 2022. One of the problems I had to solve was getting a character to stop talking when you
              interrupted them. On a phone, the character could hear its own voice and interrupt itself.
            </p>
          </li>
          <li data-reveal>
            <h3>Mobile games</h3>
            <p>
              I started out at a game studio and then took on freelance work. I’ve taken games from the first
              playable version to release on iOS and Android. You can read more about{' '}
              <Link href="/about" className="link">
                where I’ve worked
              </Link>
              .
            </p>
          </li>
          <li data-reveal>
            <h3>How I explain my work</h3>
            <p>
              If you’re curious about the decisions I make along the way, I’ve written about{' '}
              <Link href="/projects/inkbed" className="link">
                when to attach a pen to a 3D printer
              </Link>{' '}
              and{' '}
              <Link href="/projects/twenty-nine" className="link">
                how to coach someone at cards without peeking at the other hands
              </Link>
              . There’s more on my{' '}
              <Link href="/projects" className="link">
                projects page
              </Link>
              .
            </p>
          </li>
        </ul>
      </Section>

      <Section label="What I can help with">
        <ul className="offer">
          {services.map(({ title, description }) => (
            <li key={title} data-reveal>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section label="How we’d work together">
        <ol className="cols four steps">
          {steps.map(({ title, description }) => (
            <li key={title} className="stack" data-reveal>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section label="Questions">
        <dl className="offer">
          {faqs.map(({ question, answer }) => (
            <div key={question} data-reveal>
              <dt>{question}</dt>
              <dd>{answer}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section label="Email me">
        <a href={mailto} className="mail">
          {site.email}
        </a>
        <p className="body">
          Let me know what you’re building, where you want it to run and when you need it. If something’s
          breaking, a short screen recording would help as well. I usually reply within a day.
        </p>
      </Section>
    </>
  );
}
