export const config = {
  buildCommand: 'npm run build',
  outputDirectory: 'dist/sunrich-todo-frontend/browser',
  rewrites: [
    { source: '/api/:path*', destination: 'https://sunrichto-dolist-production-bcc9fb3b.up.railway.app/api/:path*' },
    { source: '/:path*', destination: '/index.html' }
  ]
};
