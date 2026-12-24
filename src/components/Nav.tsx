'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const items = [
  { href: '/projects', label: 'Projects' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
  { href: '/hire', label: 'Hire me' },
];

// The blog link shows only while there is a post to read.
export function Nav({ blog }: { blog: boolean }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className="nav">
      {items
        .filter(({ href }) => blog || href !== '/blog')
        .map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            // "page" on the page itself, "true" on a page underneath it, such as a single post.
            aria-current={pathname === href ? 'page' : pathname.startsWith(`${href}/`) ? 'true' : undefined}
          >
            {label}
          </Link>
        ))}
    </nav>
  );
}
