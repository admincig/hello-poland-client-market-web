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
    page: '/staticPage',
    path: '/privacy'
  },
  {
    page: '/staticPage',
    path: '/terms'
  }
];
