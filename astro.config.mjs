// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import starlight from '@astrojs/starlight';
import react from '@astrojs/react';

import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
  site: 'https://9bow.github.io',
  base: '/learn-technical-analysis',
  integrations: [
    starlight({
      head: [
        {
          tag: 'script',
          attrs: { async: true, src: 'https://www.googletagmanager.com/gtag/js?id=G-K81LK65G9B' },
        },
        {
          tag: 'script',
          content: `window.dataLayer = window.dataLayer || [];\nfunction gtag(){dataLayer.push(arguments);}\ngtag('js', new Date());\ngtag('config', 'G-K81LK65G9B');`,
        },
      ],
      title: '기술적 분석 학습',
      defaultLocale: 'root',
      locales: {
        root: { label: '한국어', lang: 'ko' },
      },
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/9bow/learn-technical-analysis',
        },
      ],
      sidebar: [
        {
          label: '기초',
          items: [{ autogenerate: { directory: '01-fundamentals' } }],
        },
        {
          label: '추세 분석',
          items: [{ autogenerate: { directory: '02-trend-analysis' } }],
        },
        {
          label: '차트 패턴',
          items: [{ autogenerate: { directory: '03-chart-patterns' } }],
        },
        {
          label: '보조 지표',
          items: [{ autogenerate: { directory: '04-indicators' } }],
        },
        {
          label: '캔들스틱 패턴',
          items: [{ autogenerate: { directory: '05-candlestick-patterns' } }],
        },
        {
          label: '고급 기법',
          items: [{ autogenerate: { directory: '06-advanced' } }],
        },
        {
          label: '리스크 관리',
          items: [{ autogenerate: { directory: '07-risk-management' } }],
        },
        {
          label: '가상자산',
          items: [{ autogenerate: { directory: '08-crypto' } }],
        },
        {
          label: '퀀트 전략',
          items: [{ autogenerate: { directory: '09-quant-strategies' } }],
        },
      ],
      customCss: ['./src/styles/custom.css'],
      components: {
        SidebarSublist: './src/components/layout/SidebarWithProgress.astro',
      },
    }),
    react(),
  ],
  markdown: {
    processor: unified({
      gfm: true,
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
  },
});
