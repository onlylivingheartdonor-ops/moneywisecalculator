/** @type {import('next').NextConfig} */

// Cloudflare Pages sets CF_PAGES while it builds. There the site is built as plain files.
const onCloudflare = Boolean(process.env.CF_PAGES)

const nextConfig = onCloudflare
  ? {
      output: 'export',
      trailingSlash: false,
      images: { unoptimized: true },
    }
  : {
      trailingSlash: false,

      async rewrites() {
        return [{ source: '/course', destination: '/course/index.html' }]
      },

      async redirects() {
        return [
          {
            source: '/:path*',
            has: [{ type: 'host', value: 'moneywisecalculator.com' }],
            destination: 'https://www.moneywisecalculator.com/:path*',
            permanent: true,
          },
        ]
      },
    }

module.exports = nextConfig
