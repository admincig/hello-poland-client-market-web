/*
 * Route definitions
 */

module.exports = [
  {
    page: '/sights',
    path: '/sights/:slug',
  },
  {
    page: '/sight-events',
    path: '/sight-events/:slug',
  },
  {
    page: '/tickets',
    path: '/tickets/:id',
  },
  {
    page: '/order/status',
    path: '/order/status/:sessionId',
  },
  {
    page: '/pdf-viewer',
    path: '/about/privacy',
  },
  {
    page: '/pdf-viewer',
    path: '/about/terms',
  }
];
