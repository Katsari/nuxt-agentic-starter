export default defineNuxtConfig({

  modules: [
    '@nuxt/ui',
    '@nuxt/fonts',
    '@nuxt/image',
    '@nuxtjs/seo',
    '@nuxt/scripts',
    '@nuxt/eslint',
    '@pinia/nuxt',
    '@pinia/colada-nuxt',
    'pinia-plugin-persistedstate/nuxt',
    '@vueuse/nuxt',
    'evlog/nuxt',
    'nuxt-security',
  ],

  $development: {
    modules: ['@nuxt/hints'],
    security: {
      headers: {
        // Allow plain HTTP testing on LAN devices (phones) during local development
        strictTransportSecurity: false,
        contentSecurityPolicy: {
          'upgrade-insecure-requests': false,
        },
      },
    },
  },

  // Disable auto-importing local components so every template dependency is explicit.
  components: {
    dirs: [],
  },

  devtools: {
    enabled: true,
  },

  app: {
    head: {
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'format-detection', content: 'telephone=no, date=no, email=no, address=no' },
        { name: 'theme-color', content: '#16754e' },
      ],
    },
  },

  css: ['~/assets/css/main.css'],

  vue: {
    propsDestructure: true,
  },

  // Suppress dev-only Unhead warnings triggered by nuxt-og-image meta tags
  unhead: {
    vite: {
      validate: false,
    },
  },

  site: {
    url: process.env.NUXT_PUBLIC_SITE_URL || 'https://nuxt-agentic-starter.example.com',
    name: 'Nuxt Agentic Starter',
    description: 'Opinionated Nuxt 4 starter template for Cloudflare Workers with local fonts and icons, structured JSON logging, and built-in agent discovery.',
    defaultLocale: 'en',
    // Set NUXT_PUBLIC_APP_ENV=preview on Cloudflare Preview deployments so @nuxtjs/robots outputs noindex.
    env: process.env.NUXT_SITE_ENV || process.env.NUXT_PUBLIC_APP_ENV || process.env.NODE_ENV || 'production',
  },

  runtimeConfig: {
    apiSecret: '',
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'http://localhost:3000',
      appEnv: process.env.NUXT_PUBLIC_APP_ENV || 'development',
      cfAnalyticsToken: process.env.NUXT_PUBLIC_CF_ANALYTICS_TOKEN || '',
    },
  },

  routeRules: {
    '/': { prerender: true },
    '/api/**': { prerender: false },
    // Static asset cache headers live in public/_headers so Cloudflare serves /_nuxt/*
    // directly from Static Assets without adding /_nuxt/* to assets.run_worker_first.
  },

  experimental: {
    typedPages: true,
    viewTransition: true,
    defaults: {
      // Prefetch linked routes on hover/focus instead of eagerly downloading all visible links
      nuxtLink: {
        prefetchOn: {
          interaction: true,
        },
      },
    },
  },
  compatibilityDate: '2026-12-01',

  nitro: {
    preset: 'cloudflare_module',
    minify: true,
    cloudflare: {
      deployConfig: true,
    },
    compressPublicAssets: {
      gzip: true,
      brotli: true,
    },
    prerender: {
      crawlLinks: true,
      routes: ['/'],
      ignore: ['/api/**'],
    },
  },

  vite: {
    $client: {
      build: {
        sourcemap: false,
      },
    },
  },
  telemetry: false,

  aiReady: {
    // Serve prerendered pages as unlimited Cloudflare Static Assets; set true to negotiate Accept: text/markdown in the Worker.
    contentNegotiation: false,
    contentSignal: {
      search: true,
      aiInput: true,
      aiTrain: false,
    },
    llmsTxt: {
      notes: 'Built with Nuxt 4, Nuxt UI v4, Pinia Colada, evlog, and Cloudflare Workers.',
    },
  },

  eslint: {
    config: {
      stylistic: true,
    },
  },

  evlog: {
    env: {
      service: 'nuxt-agentic-starter',
    },
    // Emit single-line JSON in production and whenever EVLOG_JSON=1 is set for agents or CI
    pretty: process.env.NODE_ENV !== 'production' && process.env.EVLOG_JSON !== '1',
    // Omit browser plugin from the client bundle unless client log transport is enabled
    client: false,
    include: ['/api/**'],
    exclude: ['/api/_nuxt_icon/**'],
    sourceLocation: 'dev',
    strip: ['debug'],
    redact: {
      paths: ['headers.authorization', 'headers.cookie', '**.password', '**.token'],
    },
  },

  fonts: {
    defaults: {
      subsets: ['latin'],
    },
    families: [
      {
        name: 'Schibsted Grotesk',
        provider: 'google',
        weights: [400, 500, 600, 700],
        styles: ['normal', 'italic'],
        preload: true,
        global: true,
      },
      {
        name: 'IBM Plex Mono',
        provider: 'google',
        weights: [400, 500],
        styles: ['normal'],
        global: true,
      },
    ],
  },

  icon: {
    serverBundle: {
      collections: ['ci', 'lucide'],
    },
    clientBundle: {
      scan: true,
      sizeLimitKb: 64,
    },
    fallbackToApi: false,
  },

  image: {
    quality: 88,
    format: ['avif', 'webp'],
  },

  ogImage: {
    defaults: {
      width: 1200,
      height: 630,
    },
  },

  piniaPluginPersistedstate: {
    storage: 'cookies',
  },

  security: {
    headers: {
      crossOriginEmbedderPolicy: false,
    },
    // In-memory rate limiters do not share state across Cloudflare Workers isolates;
    // configure Cloudflare WAF Rate Limiting rules at the edge instead.
    rateLimiter: false,
  },

  sitemap: {
    zeroRuntime: true,
  },
})
