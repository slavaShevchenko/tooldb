export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',

  // Каталог /tools отключён: маршрут не создаётся, /tools отдаёт 404.
  // Страницы инструментов /tools/:slug продолжают работать.
  // Вернуть каталог — удалить эту строку из ignore.
  ignore: [
    'app/pages/tools/index.vue',
  ],

  devtools: {
    enabled: true,
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
      },
      link: [
        {
          rel: 'icon',
          type: 'image/png',
          sizes: '96x96',
          href: '/favicon/favicon-96x96.png'
        },
        {
          rel: 'icon',
          type: 'image/svg+xml',
          href: '/favicon/favicon.svg'
        },
        {
          rel: 'shortcut icon',
          href: '/favicon/favicon.ico'
        },
        {
          rel: 'apple-touch-icon',
          sizes: '180x180',
          href: '/favicon/apple-touch-icon.png'
        },
        {
          rel: 'manifest',
          href: '/favicon/site.webmanifest'
        }
      ],
    },
  },

  css: [
    '~/assets/styles/fonts.scss',
    '~/assets/styles/main.scss',
  ],

  modules: [
    '@nuxt/icon',
    '@vercel/analytics',
    '@vercel/speed-insights',
  ],

  runtimeConfig: {
    ratingRedisUrl: '',
    ratingRedisToken: '',
    ratingRedisReadOnlyToken: '',
    ratingIpPepper: '',
    groqApiKey: process.env.GROQ_API_KEY || '',
    public: {
      siteUrl: 'https://tooldb.org',
    },
  },

  vite: {
    optimizeDeps: {
      include: [
        '@vue/devtools-core',
        '@vue/devtools-kit',
        '@vueuse/core',
      ]
    }
  }
})