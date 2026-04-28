// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   outputFileTracingRoot: __dirname,
//   async rewrites() {
//     return [
//       {
//         source: '/uploads/:path*',
//         destination: 'http://localhost:4000/uploads/:path*',
//       },
//       {
//         source: '/patient/uploads/:path*',
//         destination: 'http://localhost:4000/patient/uploads/:path*',
//       },
//     ];
//   },
// };

// module.exports = nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "4000",
        pathname: "/uploads/**",
      },
    ],
  },
};

module.exports = nextConfig;
