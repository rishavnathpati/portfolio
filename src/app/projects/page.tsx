import Link from 'next/link';
import { ProjectIndex } from '@/components/Listing';
import { PageIntro, Section } from '@/components/Section';
import { pageMetadata } from '@/lib/config/metadata';
import { getProjects } from '@/lib/content';

export const metadata = pageMetadata(
  'Projects',
  "These are the games and apps I've made for myself, my experiments with machine learning and my work on Convai's Unity SDK.",
  '/projects',
);

// The order the groups appear in. A group not listed here is added at the end.
const groupOrder = [
  'Apps and tools',
  'Conversational AI and XR',
  'Games',
  'Machine learning',
];

export default function ProjectsPage() {
  const projects = getProjects();
  const groups = [...new Set([...groupOrder, ...projects.map((project) => project.group)])].filter((group) =>
    projects.some((project) => project.group === group),
  );
  const years = projects.map((project) => project.year).sort();

  return (
    <>
      <PageIntro
        title="Projects"
        facts={[
          ['Entries', projects.length],
          ['Years', `${years[0]}–${years.at(-1)}`],
          ['Groups', groups.length],
        ]}
      >
        <p className="lede">
          I made{' '}
          <Link href="/projects/itch-io-collection" className="link">
            Wordly
          </Link>{' '}
          in a day and put it on itch.io. I started{' '}
          <Link href="/projects/firebell-bay-rescue" className="link">
            Firebell Bay Rescue
          </Link>{' '}
          at a game jam and came back to it almost two years later.
        </p>
        <p className="body">
          I’ve also included the apps I built for myself and my work on Convai’s Unity SDK. In the write-ups
          I’ve mentioned where I used AI coding agents and what I’ve tested so far.
        </p>
      </PageIntro>

      {groups.map((group, i) => (
        <Section key={group} label={group} tight>
          {/* Only the first group shows the column names; the columns are the same in all of them. */}
          <ProjectIndex projects={projects.filter((project) => project.group === group)} head={i === 0} />
        </Section>
      ))}
    </>
  );
}
