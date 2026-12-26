import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const SITE_URL = 'https://hamamnoorsh-blip.github.io';

export default defineConfig({
  site: SITE_URL,
  integrations: [
    starlight({
      title: 'Hamam Tech',
      description:
        'منصة عربية مجانية لتعلم البرمجة والتقنية من الصفر: أساسيات البرمجة، تطوير الويب، Python، SQL، Linux، الذكاء الاصطناعي، والأمن الرقمي.',
      defaultLocale: 'root',
      locales: {
        root: {
          label: 'العربية',
          lang: 'ar',
          dir: 'rtl',
        },
      },
      logo: {
        light: './src/assets/logo-light.svg',
        dark: './src/assets/logo-dark.svg',
        replacesTitle: false,
      },
      favicon: '/favicon.svg',
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/hamamnoorsh-blip/hamamnoorsh-blip.github.io',
        },
      ],
      editLink: {
        baseUrl:
          'https://github.com/hamamnoorsh-blip/hamamnoorsh-blip.github.io/edit/main/',
      },
      customCss: ['./src/styles/custom.css'],
      expressiveCode: {
        themes: ['github-dark-default', 'github-light-default'],
        styleOverrides: {
          borderRadius: '0.65rem',
          codeFontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace",
        },
      },
      head: [
        {
          tag: 'meta',
          attrs: {
            name: 'google-site-verification',
            content: 'TytC-wummqn4Q8Ih8GqfjavI7OcevVppIVPFdd_-lF4',
          },
        },
        {
          tag: 'link',
          attrs: { rel: 'icon', type: 'image/png', href: '/favicon-32.png' },
        },
        {
          tag: 'link',
          attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        },
        {
          tag: 'link',
          attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        },
        {
          tag: 'link',
          attrs: {
            rel: 'preconnect',
            href: 'https://fonts.gstatic.com',
            crossorigin: '',
          },
        },
        {
          tag: 'link',
          attrs: {
            rel: 'stylesheet',
            href: 'https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap',
          },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image', content: `${SITE_URL}/og-image.png` },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image:width', content: '1200' },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image:height', content: '630' },
        },
        {
          tag: 'meta',
          attrs: { name: 'twitter:card', content: 'summary_large_image' },
        },
        {
          tag: 'meta',
          attrs: { name: 'twitter:image', content: `${SITE_URL}/og-image.png` },
        },
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          content: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'Hamam Tech',
            url: `${SITE_URL}/`,
            inLanguage: 'ar',
            description:
              'منصة عربية مجانية لتعلم البرمجة والتقنية من الصفر بأسلوب عملي ومبسّط.',
          }),
        },
      ],
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
      sidebar: [
        {
          label: 'دليل الدروس',
          link: '/articles/',
        },
        {
          label: 'أساسيات البرمجة وتطوير الويب',
          items: [
            { slug: 'articles/programming-basics' },
            { slug: 'articles/html-basics' },
            { slug: 'articles/css-basics' },
            { slug: 'articles/sass-basics' },
            { slug: 'articles/js-basics' },
            { slug: 'articles/ts-basics' },
          ],
        },
        {
          label: 'البرمجة الخلفية والأنظمة',
          items: [
            { slug: 'articles/python-basics' },
            { slug: 'articles/php-basics' },
            { slug: 'articles/sql-basics' },
            { slug: 'articles/cpp-basics' },
          ],
        },
        {
          label: 'الطرفية والأنظمة المفتوحة',
          items: [
            { slug: 'articles/linux-basics' },
            { slug: 'articles/termux-basics' },
          ],
        },
        {
          label: 'المهارات الرقمية وأدوات العصر',
          items: [
            { slug: 'articles/ai-tools' },
            { slug: 'articles/digital-security' },
            { slug: 'articles/excel-basics' },
            { slug: 'articles/phone-maintenance' },
          ],
        },
      ],
    }),
  ],
});
