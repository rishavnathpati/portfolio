import type { Metadata } from 'next';
import Link from 'next/link';
import { Clock } from '@/components/Clock';
import { Plate, PostIndex, TimeIndex } from '@/components/Listing';
import { PageIntro, Section } from '@/components/Section';
import { pageMetadata } from '@/lib/config/metadata';
import { getPosts, getProjects } from '@/lib/content';
import { about } from '@/lib/data/about';
import { experience } from '@/lib/data/experience';
import { services } from '@/lib/data/services';
import { site } from '@/lib/data/site';

const title = `${site.name} | ${site.role}`;
const base = pageMetadata(site.role, about.headline, '/');

export const metadata: Metadata = {
  ...base,
  title: { absolute: title },
  openGraph: { ...base.openGraph, title },
};

export default function HomePage() {
  const projects = getProjects();
  const posts = getPosts();
  const [job] = experience;

  return (
    <>
      <PageIntro
        name
        title={site.name}
        facts={[
          ['Now', `${job.title}, ${job.company}`],
          ['Focus', site.focus],
          ['Based', site.location],
          ['Local time', <Clock key="clock" />],
        ]}
      >
        <p className="pos">{about.headline}</p>
        <p className="body">
          Outside of work, I play a card game called 29 with my friends every week. I wanted to practise in
          between games, so I built{' '}
          <Link href="/projects/twenty-nine" className="link">
            a version I could play with three bots
          </Link>
          . I ended up adding a coach as well to tell me when I’ve bid too high.
        </p>
        <ul className="links">
          <li>
            <Link href="/projects" className="link">
              My projects
            </Link>
          </li>
          <li>
            <a href={`mailto:${site.email}`} className="link">
              Email me
            </a>
          </li>
          {site.links.slice(0, 2).map(({ label, href }) => (
            <li key={href}>
              <a href={href} className="link">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </PageIntro>

      <Section label="What I’ve built">
        <div className="plates">
          {projects
            .filter((project) => project.featured)
            .map((project, i) => (
              <Plate
                key={project.slug}
                priority={i === 0}
                href={`/projects/${project.slug}`}
                image={project.image}
                imageAlt={project.imageAlt}
                meta={[project.year, project.kind].filter(Boolean).join(' · ')}
                title={project.title}
              >
                {project.summary}
              </Plate>
            ))}
        </div>
        <div className="more">
          <Link href="/projects" className="link">
            All {projects.length} projects{' '}
            <span className="arr" aria-hidden="true">
              →
            </span>
          </Link>
          <p>I used AI coding agents to help build several of my personal projects.</p>
        </div>
      </Section>

      <Section label="Where I’ve worked">
        <TimeIndex
          heads={['Period', 'Role', 'Work']}
          items={experience.map(({ period, title, company, location, description }) => ({
            period,
            title,
            sub: `${company}, ${location}`,
            body: description[0],
          }))}
        />
        <div className="more">
          <Link href="/about" className="link">
            More about me{' '}
            <span className="arr" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </Section>

      {posts.length > 0 && (
        <Section label="Writing">
          <PostIndex posts={posts.slice(0, 4)} />
          <div className="more">
            <Link href="/blog" className="link">
              All posts{' '}
              <span className="arr" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </Section>
      )}

      <Section label="Work with me">
        <p className="lede mt-0!">
          I take on freelance Unity work as well. If you have a build, you can send me a recording of the part
          you’re stuck on.
        </p>
        <ul className="offer mt-8">
          {services.map(({ title, description }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
        <div className="more">
          <Link href="/hire" className="link">
            How we can work together{' '}
            <span className="arr" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </Section>

      <Section label="Contact">
        <dl className="offer">
          <div>
            <dt className="lab">Email</dt>
            <dd>
              <a href={`mailto:${site.email}`} className="mail">
                {site.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="lab">Elsewhere</dt>
            <dd className="links mt-0!">
              {site.links.map(({ label, href }) => (
                <a key={href} href={href} className="link">
                  {label}
                </a>
              ))}
            </dd>
          </div>
          <div>
            <dt className="lab">Reply</dt>
            <dd>
              I usually reply within a day. I&rsquo;m in {site.location}, {site.utcOffset}.
            </dd>
          </div>
        </dl>
      </Section>
    </>
  );
}
