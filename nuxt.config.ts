export default defineNuxtConfig({
  compatibilityDate: "2026-06-14",
  devtools: { enabled: true },
  ssr: true,
  app: {
    baseURL: process.env.NUXT_APP_BASE_URL || "/",
  },
  modules: ["vuetify-nuxt-module"],
  css: ["@mdi/font/css/materialdesignicons.css"],
  nitro: {
    preset: "static",
  },
  vuetify: {
    vuetifyOptions: {
      theme: {
        defaultTheme: "light",
        themes: {
          light: {
            colors: {
              primary: "#1E4D92",
              secondary: "#0F766E",
              background: "#F8FAFC",
            },
          },
        },
      },
    },
  },
});
