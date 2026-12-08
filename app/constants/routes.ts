export const routes = {
  home: () => '/',

  // Каталог /tools отключён (nuxt.config.ts -> ignore). Для страницы инструмента — routes.tool().
  // tools: () => '/tools',

  tool: (slug: string) => `/tools/${slug}`,

  categories: () => '/categories',

  category: (slug: string) => `/categories/${slug}`,

  alternatives: () => '/alternatives',

  alternative: (slug: string) => `/alternatives/${slug}`,

  blog: () => '/blog',

  blogPost: (slug: string) => `/blog/${slug}`,

  affiliateDisclosure: () => '/affiliate-disclosure',

  privacyPolicy: () => '/privacy-policy',

  termsOfService: () => '/terms-of-service',

  about: () => '/about',

  contact: () => '/contact',

  comparisons: () => '/comparisons',

  comparison: (slug: string) => `/comparisons/${slug}`,
} as const

export const apiRoutes = {
  rating: () => '/api/rating',
} as const
