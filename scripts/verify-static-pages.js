const fs = require('fs')
const path = require('path')

const buildDir = path.resolve(__dirname, '..', 'build')
const expectedPages = [
  'index.html',
  'case-studies/dhaka-bank-go/index.html',
  'case-studies/android-pbx-voip/index.html',
  'case-studies/picky-flutter-ecommerce/index.html',
  'case-studies/enterprise-flutter-apps/index.html',
  'writing/index.html',
]

const requiredMetadata = ['<title>', 'name="description"', 'rel="canonical"', 'property="og:title"', 'name="twitter:image"', 'application/ld+json']
let failures = 0

expectedPages.forEach((relativePath) => {
  const filePath = path.join(buildDir, relativePath)
  if (!fs.existsSync(filePath)) {
    console.error(`Missing generated page: ${relativePath}`)
    failures += 1
  } else {
    const html = fs.readFileSync(filePath, 'utf8')
    const h1Count = (html.match(/<h1(?:\s|>)/g) || []).length
    const missingMetadata = requiredMetadata.filter((needle) => !html.includes(needle))
    if (h1Count !== 1 || missingMetadata.length) {
      console.error(`${relativePath}: ${h1Count} H1 element(s); missing ${missingMetadata.join(', ') || 'no required metadata'}`)
      failures += 1
    } else {
      console.log(`Verified ${relativePath}`)
    }
  }
})

const sitemapPath = path.join(buildDir, 'sitemap.xml')
const socialImagePath = path.join(buildDir, 'assets', 'abdul-kayuem-social-preview.png')
if (!fs.existsSync(sitemapPath)) { console.error('Missing sitemap.xml'); failures += 1 }
if (!fs.existsSync(socialImagePath)) { console.error('Missing raster social preview image'); failures += 1 }

if (failures) process.exit(1)
console.log('Static SEO pages, sitemap, and social preview image are present.')
