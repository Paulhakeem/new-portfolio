<<<<<<< HEAD
// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

const siteUrl =
  process.env.SITE_URL ||
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");
const isProd = process.env.NODE_ENV === "production";

const cspDirectives = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https:",
  "style-src 'self' 'unsafe-inline' https:",
  "font-src 'self' https:",
  "img-src 'self' data: https:",
  "connect-src 'self' https:",
  "frame-ancestors 'none'",
  // Allow Vercel live preview toolbar in non-production only
  isProd ? null : "frame-src 'self' https://vercel.live https://vercel.com",
]
  .filter(Boolean)
  .join("; ");

const securityHeaders: Record<string, string> = {
  "Content-Security-Policy": cspDirectives,
  // X-Frame-Options removed — covered by frame-ancestors 'none' in CSP
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
};

if (isProd && siteUrl.startsWith("https")) {
  securityHeaders["Strict-Transport-Security"] =
    "max-age=63072000; includeSubDomains; preload";
}

export default defineNuxtConfig({
  compatibilityDate: "2025-05-15",
  devtools: { enabled: process.env.NODE_ENV !== "production" },
  app: {
    head: {
      htmlAttrs: {
        lang: "en",
      },
      title: "Paul Nyamawi | Graphic Designer & Web Developer",
      titleTemplate: "%s | Paul Nyamawi",
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "author", content: "Paul Nyamawi" },
        {
          name: "description",
          content:
            "Portfolio of Paul Nyamawi — Graphic designer and web developer crafting responsive, modern digital experiences with Vue.js, Nuxt, and user-focused design.",
        },
        {
          name: "robots",
          content:
            "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
        },
        {
          name: "theme-color",
          content: "#f6f3ed",
        },
        {
          property: "og:type",
          content: "website",
        },
        {
          property: "og:url",
          content: siteUrl,
        },
        {
          property: "og:locale",
          content: "en_US",
        },
        {
          property: "og:site_name",
          content: "Paul Nyamawi Portfolio",
        },
        {
          property: "og:description",
          content:
            "Portfolio of Paul Nyamawi — Graphic designer and web developer crafting responsive, modern digital experiences with Vue.js, Nuxt, and user-focused design.",
        },
        {
          property: "og:image",
          content: `${siteUrl}/images/profile.jpg`,
        },
        {
          name: "twitter:card",
          content: "summary_large_image",
        },
        {
          name: "twitter:title",
          content: "Paul Nyamawi | Graphic Designer & Web Developer",
        },
        {
          name: "twitter:description",
          content:
            "Portfolio of Paul Nyamawi — Graphic designer and web developer crafting responsive, modern digital experiences with Vue.js, Nuxt, and user-focused design.",
        },
        {
          name: "twitter:image",
          content: `${siteUrl}/images/profile.jpg`,
        },
      ],
      link: [
        { rel: "icon", href: "/favicon.ico" },
        { rel: "canonical", href: siteUrl },
      ],
    },
  },
  css: ["~/assets/css/index.css"],
  vite: {
    plugins: [tailwindcss()],
  },
  modules: [
    "@nuxt/ui",
    "shadcn-nuxt",
    "@nuxt/icon",
    "@nuxt/fonts",
    "@nuxt/image",
    "@vueuse/nuxt",
    "@vercel/analytics",
  ],

  // @nuxt/ui config
  ui: {
    colorMode: false,
  },

  shadcn: {
    prefix: "",
    componentDir: "./components/ui",
  },
  runtimeConfig: {
    emailUsername: process.env.EMAIL_USERNAME,
    emailPassword: process.env.EMAIL_PASSWORD,
    smtpHost: process.env.SMTP_HOST,
    smtpPort: process.env.SMTP_PORT,
    public: {
      siteUrl,
    },
  },
  routeRules: {
    "/**": {
      headers: {
        ...securityHeaders,
      },
    },
  },
});
=======
// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

const siteUrl =
  process.env.SITE_URL ||
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");
const isProd = process.env.NODE_ENV === "production";

const cspDirectives = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https:",
  "style-src 'self' 'unsafe-inline' https:",
  "font-src 'self' https:",
  "img-src 'self' data: https:",
  "connect-src 'self' https:",
  "frame-ancestors 'none'",
  // Allow Vercel live preview toolbar in non-production only
  isProd ? null : "frame-src 'self' https://vercel.live https://vercel.com",
]
  .filter(Boolean)
  .join("; ");

const securityHeaders: Record<string, string> = {
  "Content-Security-Policy": cspDirectives,
  // X-Frame-Options removed — covered by frame-ancestors 'none' in CSP
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
};

if (isProd && siteUrl.startsWith("https")) {
  securityHeaders["Strict-Transport-Security"] =
    "max-age=63072000; includeSubDomains; preload";
}

export default defineNuxtConfig({
  compatibilityDate: "2025-05-15",
  devtools: { enabled: process.env.NODE_ENV !== "production" },
  app: {
    head: {
      htmlAttrs: {
        lang: "en",
      },
      title: "Paul Nyamawi | Graphic Designer & Web Developer",
      titleTemplate: "%s | Paul Nyamawi",
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "author", content: "Paul Nyamawi" },
        {
          name: "description",
          content:
            "Portfolio of Paul Nyamawi — Graphic designer and web developer crafting responsive, modern digital experiences with Vue.js, Nuxt, and user-focused design.",
        },
        {
          name: "robots",
          content:
            "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
        },
        {
          name: "theme-color",
          content: "#0f1724",
        },
        {
          property: "og:type",
          content: "website",
        },
        {
          property: "og:url",
          content: siteUrl,
        },
        {
          property: "og:locale",
          content: "en_US",
        },
        {
          property: "og:site_name",
          content: "Paul Nyamawi Portfolio",
        },
        {
          property: "og:description",
          content:
            "Portfolio of Paul Nyamawi — Graphic designer and web developer crafting responsive, modern digital experiences with Vue.js, Nuxt, and user-focused design.",
        },
        {
          property: "og:image",
          content: `${siteUrl}/images/profile.jpg`,
        },
        {
          name: "twitter:card",
          content: "summary_large_image",
        },
        {
          name: "twitter:title",
          content: "Paul Nyamawi | Graphic Designer & Web Developer",
        },
        {
          name: "twitter:description",
          content:
            "Portfolio of Paul Nyamawi — Graphic designer and web developer crafting responsive, modern digital experiences with Vue.js, Nuxt, and user-focused design.",
        },
        {
          name: "twitter:image",
          content: `${siteUrl}/images/profile.jpg`,
        },
      ],
      link: [
        { rel: "icon", href: "/favicon.ico" },
        { rel: "canonical", href: siteUrl },
      ],
    },
  },
  css: ["~/assets/css/index.css"],
  vite: {
    plugins: [tailwindcss()],
  },
  modules: [
    "@nuxtjs/color-mode",
    "@nuxt/ui",
    "shadcn-nuxt",
    "@nuxt/icon",
    "@nuxt/fonts",
    "@nuxt/image",
    "@vueuse/nuxt",
    "@vercel/analytics",
  ],

  colorMode: {
    classSuffix: "",
    preference: "system",
    fallback: "light",
  },

  // @nuxt/ui config
  ui: {
    colorMode: true,
  },

  shadcn: {
    prefix: "",
    componentDir: "./components/ui",
  },
  runtimeConfig: {
    emailUsername: process.env.EMAIL_USERNAME,
    emailPassword: process.env.EMAIL_PASSWORD,
    smtpHost: process.env.SMTP_HOST,
    smtpPort: process.env.SMTP_PORT,
    public: {
      siteUrl,
    },
  },
  routeRules: {
    "/**": {
      headers: {
        ...securityHeaders,
      },
    },
  },
});
>>>>>>> 8840aec (feat: enhance projects page layout and functionality)
