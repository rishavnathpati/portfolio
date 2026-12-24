import Link from 'next/link';
import { Clock } from '@/components/Clock';
import { TimeIndex } from '@/components/Listing';
import { PageIntro, Section } from '@/components/Section';
import { pageMetadata } from '@/lib/config/metadata';
import { about } from '@/lib/data/about';
import { education, experience } from '@/lib/data/experience';
import { site } from '@/lib/data/site';
import { skillGroups } from '@/lib/data/skills';

export const metadata = pageMetadata('About me', about.background, '/about');

export default function AboutPage() {
  const [job] = experience;

  return (
    <>
      <PageIntro
        title="About me"
        facts={[
          ['Now', `${job.title}, ${job.company}`],
          ['Based', site.location],
          ['Local time', <Clock key="clock" />],
        ]}
      >
        <p className="pos">{about.background}</p>
      </PageIntro>

      <Section label="What I work on">
        <div className="cols">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>

      <Section label="Where I’ve worked">
        <TimeIndex
          heads={['Period', 'Role', 'Work']}
          items={experience.map(({ period, title, company, location, description }) => ({
            period,
            title,
            sub: `${company}, ${location}`,
            body: (
              <ul className="pts">
                {description.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            ),
          }))}
        />
      </Section>

      <Section label="Where I studied">
        <TimeIndex
          heads={['Period', 'Course', 'Notes']}
          items={education.map(({ period, degree, institution, location, description }) => ({
            period,
            title: degree,
            sub: `${institution}, ${location}`,
            body: description,
          }))}
        />
      </Section>

      <Section label="What I use">
        <div className="cols four">
          {skillGroups.map(({ title, skills }) => (
            <div key={title} className="stack" data-reveal>
              <h3>{title}</h3>
              <ul>
                {skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section label="Contact">
        <a href={`mailto:${site.email}`} className="mail">
          {site.email}
        </a>
        <p className="body">
          I also take on{' '}
          <Link href="/hire" className="link">
            freelance Unity projects
          </Link>
          .
        </p>
      </Section>
    </>
  );
}
