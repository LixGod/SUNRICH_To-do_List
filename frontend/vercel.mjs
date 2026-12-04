const apiOrigin = 'https://sunrichto-dolist-production-bcc9fb3b.up.railway.app';

export const config = {
  buildCommand: 'npm run build',
  outputDirectory: 'dist/sunrich-todo-frontend/browser',
  rewrites: [
    { source: '/api/:path*', destination: `${apiOrigin}/api/:path*` },
    { source: '/:path*', destination: '/index.html' }
  ]
};
