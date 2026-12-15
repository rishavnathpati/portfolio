/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    return [
      // Old URLs. Projects that still have a page keep their slug; the rest go to the list.
      {
        source: '/portfolio/:slug(convai-integration|hand-gesture-gui|beatrex-ball)',
        destination: '/projects/:slug',
        permanent: true,
      },
      { source: '/portfolio/:path*', destination: '/projects', permanent: true },
      {
        source: '/blog/:slug(terminal-portfolio-enhancements|hierarchy-focus-improvements)',
        destination: '/blog',
        permanent: true,
      },
      // AutoGroup Tabs was renamed Tabsift.
      { source: '/projects/autogroup-tabs', destination: '/projects/tabsift', permanent: true },
      // The old site linked to a CV file that is no longer kept here.
      { source: '/cv.pdf', destination: '/about', permanent: true },
    ];
  },
};

export default nextConfig;
