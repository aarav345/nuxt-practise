// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  ssr: true,

  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
  ],

  // Runtime config: server-only secrets vs public client config
  // CRITICAL Distinction - do not put secrets in public

  runtimeConfig: {
    // server-only (never sent to client)
    jwtSecret: 'change-this-in-production-via-env',
    // Exposed to client as useRuntimeConfig().public.*
    public: {
      appName: 'Nuxt Dashboard',
      apiBase: '/api',
    }
  },


  // Explicit app config (non-secret, build time)
  app: {
    head: {
      titleTemplate: '%s - Nuxt Dashboard',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      ]
    }
  }
})
