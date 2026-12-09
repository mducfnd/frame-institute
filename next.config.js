/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep the unlisted Companion page and file out of search results
  async headers() {
    return [
      {
        source: '/companion',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        ],
      },
      {
        source: '/companion-access',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        ],
      },
      {
        // the previous homepage, kept reachable for reference but out of search results
        source: '/home-v1',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        ],
      },
      {
        // the unlisted setup page clients are pointed to from their Setup Package guide
        source: '/setup',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        ],
      },
      {
        source: '/companion/:path*',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
          { key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' },
        ],
      },
    ]
  },
  // The homepage is the standalone page in public/home.html
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/', destination: '/home.html' },
      ],
    }
  },
  async redirects() {
    return [
      { source: '/forward/companion', destination: '/companion', permanent: true },
      { source: '/forward/FRAME_Companion.md', destination: '/companion/FRAME_Companion.md', permanent: true },
      {
        source: '/meet',
        destination: 'https://us06web.zoom.us/j/6268911004?pwd=RWUxR2VrMmk0QVBxNFBRajJkNG05Zz09',
        permanent: false,
      },
      // FRAME booking links → Cal.com. Temporary redirects, so a destination can change later without
      // browsers holding on to the old one.
      { source: '/book/discovery',       destination: 'https://cal.com/frame-institute/discovery',           permanent: false },
      { source: '/book/assessment',      destination: 'https://cal.com/frame-institute/frame-90',            permanent: false },
      { source: '/book/assessment-2',    destination: 'https://cal.com/frame-institute/frame-60',            permanent: false },
      { source: '/book/profile-review',  destination: 'https://cal.com/frame-institute/profile-review',      permanent: false },
      { source: '/book/calibration',     destination: 'https://cal.com/frame-institute/profile-calibration', permanent: false },
      { source: '/book/kickoff',         destination: 'https://cal.com/frame-institute/kickoff',             permanent: false },
    ]
  },
}
module.exports = nextConfig
