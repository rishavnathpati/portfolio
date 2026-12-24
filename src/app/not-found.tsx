import Link from 'next/link';
import { PageIntro } from '@/components/Section';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <PageIntro title="Page not found" facts={[['Error', '404']]}>
      <p className="lede">
        I couldn’t find that page. You can go back to the{' '}
        <Link href="/" className="link">
          home page
        </Link>{' '}
        or have a look at{' '}
        <Link href="/projects" className="link">
          my projects
        </Link>
        .
      </p>
    </PageIntro>
  );
}
