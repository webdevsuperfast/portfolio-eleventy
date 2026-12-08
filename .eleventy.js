import Image from '@11ty/eleventy-img'
import sanitizeHtml from 'sanitize-html'

export default function (config) {
  // Add passthrough copies
  config.addPassthroughCopy({ public: './' })
  config.addPassthroughCopy({ 'src/robots.txt': '/robots.txt' })

  // Add filters
  config.addFilter('sanitize', (html) =>
    sanitizeHtml(html, {
      allowedTags: [],
      allowedAttributes: {},
    })
  )

  // Image shortcode
  async function imageShortcode(src, alt, sizes) {
    let metadata = await Image(src, {
      widths: [445, null],
      formats: ['webp', 'jpg'],
      urlPath: '/images/',
      outputDir: './dist/images/',
    })

    return Image.generateHTML(metadata, {
      sizes,
      alt,
      loading: 'lazy',
      decoding: 'async',
    })
  }
  config.addNunjucksAsyncShortcode('image', imageShortcode)

  // Portfolio image shortcode
  async function portfolioImageShortcode(src, alt) {
    let metadata = await Image(src, {
      widths: [null],
      formats: ['webp'],
      urlPath: '/images/',
      outputDir: './dist/images/',
    })

    return metadata.webp[metadata.webp.length - 1].url
  }
  config.addNunjucksAsyncShortcode('portfolioImage', portfolioImageShortcode)

  async function testimonialImageShortcode(
    src,
    alt = '',
    widths = [50, null],
    sizes = ''
  ) {
    if (!src) return ''

    return await Image(src, {
      widths: widths,
      formats: ['webp'],
      urlPath: '/images/',
      outputDir: './dist/images/',
      returnType: 'html',
      htmlOptions: {
        imgAttributes: {
          alt,
          sizes,
          loading: 'lazy',
          decoding: 'async',
          class: 'testimonial-image w-12 h-12 border border-graphite-800/30 object-cover dark:border-vellum-100/30',
        },
      },
    })
  }
  config.addNunjucksAsyncShortcode(
    'testimonialImage',
    testimonialImageShortcode
  )

  // Set BrowserSync config
  config.setBrowserSyncConfig({
    files: ['dist/**/*'],
    open: true,
  })

  // Set directory configuration
  return {
    dir: {
      input: 'src',
      output: 'dist',
      includes: '_includes',
    },
    markdownTemplateEngine: 'njk',
  }
}
