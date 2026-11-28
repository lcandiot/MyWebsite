import { defineConfig } from 'vitepress'

export default defineConfig({
  base: '/MyWebsite/',
  title: "Dr. Lorenzo Candioti",
  description: "Computational geoscientist working on multi-physics simulation, machine learning and data analysis.",
  appearance: false, // This deactivates dark theme switch
  head: [
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@200;400;500;600;700&display=swap' }]
  ],
  themeConfig: {
    aside: false, // no "On this page" column: content uses the full width like the home page
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Research', link: '/projects/geoscientific_research' },
      { text: 'Software', link: '/projects/software_development' },
      { text: 'Blog', link: '/blog/index'},
      { text: 'Contact', link: '/contact/index'}
    ]
  }
})
