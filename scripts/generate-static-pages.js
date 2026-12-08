/*
 * Static-page source of truth for GitHub Pages.
 *
 * These pages are intentionally emitted as HTML rather than client-side routes so
 * their content and unique metadata are available on first response. Keep facts in
 * this file aligned with the portfolio, resume, and public product links.
 */
const fs = require('fs')
const path = require('path')

const projectRoot = path.resolve(__dirname, '..')
const publicDir = path.join(projectRoot, 'public')

const site = {
  name: 'Abdul Kayuem',
  baseUrl: 'https://kayuemkhan.github.io/abdulportfolio',
  resumePath: '/abdulportfolio/assets/Abdul-Kayuem-CV.pdf',
  email: 'abdulkayuem007@gmail.com',
  linkedIn: 'https://www.linkedin.com/in/abdulkayuem/',
  github: 'https://github.com/Kayuemkhan',
  socialImage: 'https://kayuemkhan.github.io/abdulportfolio/assets/abdul-kayuem-social-preview.png',
}

const caseStudies = [
  {
    slug: 'dhaka-bank-go',
    title: 'Dhaka Bank Go — Android Banking Application',
    metaTitle: 'Dhaka Bank Go Case Study | Abdul Kayuem',
    description: 'How Abdul Kayuem contributed to Android modernization, security improvements, and production maintenance for Dhaka Bank Go.',
    category: 'Banking application',
    summary: 'Dhaka Bank Go is a production banking application serving more than 100,000 users. I contributed to its Android modernization, security improvements and production maintenance.',
    context: 'A live banking product needed improvements without disrupting day-to-day use. The work required careful changes across an established Android codebase while keeping sensitive implementation details private.',
    challenge: 'Modernize legacy Android code and maintain compatibility in a regulated product where reliability, secure API integration and production support are essential.',
    responsibility: [
      'Modernized legacy Java modules with Kotlin while preserving established product behaviour.',
      'Contributed to architecture improvements and clearer separation of responsibilities.',
      'Integrated and maintained secure REST API communication for Android workflows.',
      'Investigated security findings, Android-version compatibility issues and production defects.',
    ],
    decisions: [
      'Applied Kotlin incrementally to legacy areas instead of attempting a high-risk rewrite.',
      'Used architecture boundaries to make ongoing maintenance and production troubleshooting more focused.',
      'Kept security and banking implementation details confidential while documenting the engineering scope.',
    ],
    result: 'Contributed to the continued delivery and maintenance of a production banking application serving more than 100,000 users.',
    stack: ['Android', 'Kotlin', 'Java', 'MVVM', 'Clean Architecture', 'REST APIs'],
    // TODO: Re-add a marketplace action only after its public destination is confirmed.
    actions: [],
  },
  {
    slug: 'android-pbx-voip',
    title: 'Android PBX and VoIP Case Study',
    metaTitle: 'Android PBX and VoIP Case Study | Abdul Kayuem',
    description: 'A confidentiality-safe Android case study covering SIP, RTP, UDP, background services, connectivity handling, and call lifecycle support.',
    category: 'VoIP and real-time communication',
    summary: 'Built and maintained native Android VoIP functionality using SIP, RTP and UDP, including background call services, connectivity handling and coordination between GSM and VoIP call states.',
    context: 'The product required native Android support for real-time communication in conditions where call state, network connectivity and Android background execution all affect the user experience.',
    challenge: 'Support the call lifecycle across VoIP and GSM states while accounting for background services, connectivity changes and Android-version compatibility.',
    responsibility: [
      'Developed and supported Android communication features using SIP, RTP and UDP.',
      'Maintained background call services and connectivity handling for real-time workflows.',
      'Coordinated GSM and VoIP call states as part of the mobile call lifecycle.',
      'Diagnosed production issues and addressed Android-version compatibility concerns.',
    ],
    decisions: [
      'Used native Android services for background call-related responsibilities.',
      'Treated connectivity and call state as explicit product concerns during troubleshooting.',
      'Kept implementation details confidentiality-safe while describing the supported technical scope.',
    ],
    result: 'Maintained and supported native Android VoIP functionality for a production communication product without disclosing call-volume or client-specific details.',
    stack: ['Android', 'Kotlin', 'SIP', 'RTP', 'UDP', 'Background services'],
    actions: [
      { label: 'View PBX App on Google Play', href: 'https://play.google.com/store/apps/details?id=com.gtalkpbx&hl=en&gl=US' },
    ],
  },
  {
    slug: 'picky-flutter-ecommerce',
    title: 'Picky — Flutter E-commerce Application',
    metaTitle: 'Picky Flutter E-commerce Case Study | Abdul Kayuem',
    description: 'How Abdul Kayuem contributed to Picky, a Flutter e-commerce application with REST APIs, Firebase services, payment integration, and 50K+ verified downloads.',
    category: 'E-commerce application',
    summary: 'Picky — Online Shopping BD is a Flutter e-commerce application with 50K+ verified Google Play downloads. I contributed to product and payment flows for the mobile experience.',
    context: 'A consumer shopping application needed dependable mobile product flows, backend communication and payment integration for Android and iOS users.',
    challenge: 'Deliver commerce and payment experiences that remain understandable for users while coordinating product requirements, API integration and release delivery.',
    responsibility: [
      'Developed Flutter product flows with Dart and GetX state management.',
      'Integrated REST APIs and Firebase services for mobile features.',
      'Contributed to payment integration and supported release delivery.',
      'Worked on the consumer e-commerce application published as Picky — Online Shopping BD.',
    ],
    decisions: [
      'Used Flutter and GetX to support reusable mobile product flows.',
      'Connected application features through REST APIs and Firebase services.',
      'Integrated payment functionality as part of the e-commerce user journey.',
    ],
    result: 'Picky has more than 50,000 verified downloads on Google Play.',
    stack: ['Flutter', 'Dart', 'GetX', 'REST APIs', 'Firebase', 'Payment integration'],
    // TODO: Re-add a marketplace action only after its public destination is confirmed.
    actions: [],
  },
  {
    slug: 'enterprise-flutter-apps',
    title: 'Enterprise Flutter Applications',
    metaTitle: 'Enterprise Flutter Applications | Abdul Kayuem',
    description: 'A confidentiality-safe look at Flutter enterprise and HRM workflows using reusable components, GetX, REST APIs, Firebase services, and Agora communication.',
    category: 'Enterprise and HRM applications',
    summary: 'Developed Flutter workflows for enterprise and HRM use cases using reusable components, GetX, REST APIs, Firebase services and Agora communication. Contributed to requirements analysis, implementation, production debugging, testing and release delivery.',
    context: 'Enterprise and HRM work required mobile workflows that could serve different operational use cases while respecting client confidentiality.',
    challenge: 'Translate requirements into reusable Flutter components while supporting API-backed workflows, communication features, production debugging, testing and releases.',
    responsibility: [
      'Developed Flutter workflows for enterprise and HRM use cases.',
      'Created reusable components and used GetX for application state and flow management.',
      'Integrated REST APIs, Firebase services and Agora communication where applicable.',
      'Contributed to requirements analysis, implementation, testing, production debugging and release delivery.',
    ],
    decisions: [
      'Used reusable Flutter components to support consistent workflows across use cases.',
      'Combined GetX, REST APIs, Firebase services and Agora communication according to product requirements.',
      'Kept client identities and implementation-sensitive details anonymous.',
    ],
    result: 'Delivered and supported enterprise and HRM mobile workflows while keeping client-specific details confidential.',
    stack: ['Flutter', 'Dart', 'GetX', 'REST APIs', 'Firebase', 'Agora'],
    actions: [],
  },
]

const articles = [
  {
    title: '75 Red Flags for Android Developer Interview',
    topic: 'Android career',
    date: 'July 22, 2025',
    summary: 'A practical guide to interview signals and expectations for Android developer roles.',
    href: 'https://medium.com/@abdulkayuem007/75-red-flags-for-android-developer-interview-aa190635a543',
  },
  {
    title: 'Understanding Pass by Value and Reference in Dart with Key Examples',
    topic: 'Dart fundamentals',
    date: 'September 19, 2024',
    summary: 'An explanation of Dart value and reference behaviour with accessible examples.',
    href: 'https://medium.com/@abdulkayuem007/understanding-pass-by-value-and-reference-in-dart-with-key-examples-3c2e7876d37b',
  },
]

// Future writing ideas are intentionally source-only and are not published as articles:
// Java-to-Kotlin migration in production applications; Android VoIP and background-service
// challenges; Flutter Platform Channels; offline-first Android architecture; Retrofit and
// OkHttp request lifecycle; Android 13 and Android 14 compatibility; production debugging.

const escapeHtml = (value) => String(value)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;')

const list = (items) => `<ul class="clean">${items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`
const pills = (items) => `<div class="pill-row">${items.map((item) => `<span class="pill">${escapeHtml(item)}</span>`).join('')}</div>`

const homePath = '/abdulportfolio/'
const caseStudiesPath = '/abdulportfolio/#case-studies'

const extractHomepageStyles = () => {
  const homepage = fs.readFileSync(path.join(publicDir, 'index.html'), 'utf8')
  const match = homepage.match(/<style>([\s\S]*?)<\/style>/)
  if (!match) throw new Error('Unable to extract the portfolio style block from public/index.html.')
  return match[1]
}

const sharedPageStyles = `
    .subpage-main { padding: 46px 0 72px; }
    .subpage-hero { max-width: 900px; margin: 0 auto 26px; padding: 28px 30px; border: 1px solid var(--line); border-radius: 28px; background: var(--surface); box-shadow: var(--shadow); }
    .subpage-hero .eyebrow { margin: 0; }
    .subpage-hero h1 { max-width: 100%; font-size: clamp(38px, 5vw, 58px); }
    .subpage-hero .lead { max-width: 760px; }
    .subpage-grid { max-width: 900px; margin: 0 auto; display: grid; gap: 18px; }
    .case-section h2, .writing-intro h2 { font-size: clamp(25px, 3vw, 34px); }
    .case-section p, .writing-intro p { color: var(--muted); margin: 0; }
    .case-section + .case-section { margin-top: 18px; }
    .case-summary { color: var(--muted); font-size: 18px; }
    .page-nav { margin-top: 22px; display: flex; flex-wrap: wrap; gap: 10px; }
    .page-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 18px; }
    .writing-list { max-width: 900px; margin: 0 auto; display: grid; gap: 16px; }
    .writing-meta { color: var(--soft) !important; font-size: 13px; font-weight: 800; }
    .subpage-footer { margin-top: 0; }
    @media (max-width: 760px) { .subpage-main { padding-top: 28px; } .subpage-hero { padding: 24px 20px; } .nav-links { overflow-x: auto; } }
`

const header = (active) => `
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="topbar" aria-label="Primary navigation">
    <div class="container nav">
      <a class="brand" href="${homePath}" aria-label="Abdul Kayuem portfolio home">
        <img class="brand-logo" src="/abdulportfolio/assets/abdul-kayuem.jpg" alt="Abdul Kayuem" width="38" height="38" />
        <span>Abdul Kayuem <small>Senior Mobile Engineer</small></span>
      </a>
      <nav class="nav-links" aria-label="Portfolio sections">
        <a href="${homePath}#work">Work</a>
        <a href="${caseStudiesPath}"${active === 'case-studies' ? ' aria-current="page"' : ''}>Case Studies</a>
        <a href="${homePath}#expertise">Expertise</a>
        <a href="${homePath}#opensource">Open Source</a>
        <a href="/abdulportfolio/writing/"${active === 'writing' ? ' aria-current="page"' : ''}>Writing</a>
        <a href="${homePath}#contact">Contact</a>
        <a class="resume" href="${site.resumePath}" target="_blank" rel="noopener noreferrer">Resume</a>
      </nav>
    </div>
  </header>`

const footer = () => `
  <footer class="subpage-footer">
    <div class="container footer-inner"><span>© <span id="year"></span> Abdul Kayuem. All rights reserved.</span></div>
  </footer>
  <script>document.getElementById('year').textContent = new Date().getFullYear();</script>`

const document = ({ title, description, pathname, schema, active, content }) => {
  const canonical = `${site.baseUrl}${pathname}`
  const styles = `${extractHomepageStyles()}\n${sharedPageStyles}`
  const structuredData = JSON.stringify(schema).replace(/</g, '\\u003c')
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="theme-color" content="#0d2038" />
  <meta name="color-scheme" content="light only" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <meta name="author" content="Abdul Kayuem" />
  <link rel="canonical" href="${canonical}" />
  <link rel="icon" href="/abdulportfolio/favicon.svg" type="image/svg+xml" />
  <link rel="apple-touch-icon" href="/abdulportfolio/assets/abdul-kayuem.jpg" />
  <link rel="manifest" href="/abdulportfolio/site.webmanifest" />
  <meta property="og:type" content="article" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:image" content="${site.socialImage}" />
  <meta property="og:image:alt" content="Abdul Kayuem, Senior Mobile Engineer and Mobile Team Lead" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(title)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
  <meta name="twitter:image" content="${site.socialImage}" />
  <meta name="twitter:image:alt" content="Abdul Kayuem, Senior Mobile Engineer and Mobile Team Lead" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <script type="application/ld+json">${structuredData}</script>
  <style>${styles}</style>
</head>
<body>
${header(active)}
${content}
${footer()}
</body>
</html>`
}

const caseStudyPage = (study) => {
  const pathname = `/case-studies/${study.slug}/`
  const actions = study.actions.map((action) => `<a class="button" href="${escapeHtml(action.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(action.label)}</a>`).join('')
  const actionMarkup = actions ? `<div class="page-actions">${actions}</div>` : ''
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    headline: study.title,
    description: study.description,
    url: `${site.baseUrl}${pathname}`,
    author: { '@type': 'Person', name: site.name, url: `${site.baseUrl}/` },
    about: study.category,
    keywords: study.stack.join(', '),
  }
  const content = `
  <main id="main" class="subpage-main">
    <div class="container">
      <article>
        <header class="subpage-hero">
          <p class="eyebrow">${escapeHtml(study.category)}</p>
          <h1>${escapeHtml(study.title)}</h1>
          <p class="lead">${escapeHtml(study.summary)}</p>
          ${pills(study.stack)}
        </header>
        <div class="subpage-grid">
          <section class="card case-section" aria-labelledby="context-title"><h2 id="context-title">Context</h2><p>${escapeHtml(study.context)}</p></section>
          <section class="card case-section" aria-labelledby="challenge-title"><h2 id="challenge-title">Engineering challenge</h2><p>${escapeHtml(study.challenge)}</p></section>
          <section class="card case-section" aria-labelledby="responsibility-title"><h2 id="responsibility-title">My responsibility</h2>${list(study.responsibility)}</section>
          <section class="card case-section" aria-labelledby="decisions-title"><h2 id="decisions-title">Technical decisions</h2>${list(study.decisions)}</section>
          <section class="card case-section" aria-labelledby="result-title"><h2 id="result-title">Result and impact</h2><p>${escapeHtml(study.result)}</p></section>
          <section class="card case-section" aria-labelledby="stack-title"><h2 id="stack-title">Technology stack</h2>${pills(study.stack)}${actionMarkup}</section>
          <section class="cta" aria-labelledby="case-contact-title">
            <h2 id="case-contact-title">Discuss a mobile engineering challenge.</h2>
            <p>Based in Dhaka, Bangladesh and open to senior mobile, mobile lead and product-engineering opportunities.</p>
            <div class="page-actions">
              <a class="button primary" href="mailto:${site.email}">Email Abdul about an opportunity</a>
              <a class="button" href="${site.resumePath}" target="_blank" rel="noopener noreferrer">Download Resume</a>
              <a class="button" href="${caseStudiesPath}">Back to all case studies</a>
            </div>
          </section>
        </div>
      </article>
    </div>
  </main>`
  return document({ title: study.metaTitle, description: study.description, pathname, schema, active: 'case-studies', content })
}

const writingPage = () => {
  const pathname = '/writing/'
  const description = 'Technical writing by Abdul Kayuem on Android, Flutter, mobile architecture, and practical engineering lessons.'
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Engineering Writing by Abdul Kayuem',
    description,
    url: `${site.baseUrl}${pathname}`,
    author: { '@type': 'Person', name: site.name, url: `${site.baseUrl}/` },
  }
  const articleMarkup = articles.map((article) => `
    <article class="card library-card">
      <p class="label">${escapeHtml(article.topic)}</p>
      <h2>${escapeHtml(article.title)}</h2>
      <p class="writing-meta"><time datetime="${article.date === 'July 22, 2025' ? '2025-07-22' : '2024-09-19'}">${escapeHtml(article.date)}</time></p>
      <p>${escapeHtml(article.summary)}</p>
      <div class="card-actions"><a class="button" href="${escapeHtml(article.href)}" target="_blank" rel="noopener noreferrer">Read “${escapeHtml(article.title)}” on Medium</a></div>
    </article>`).join('')
  const content = `
  <main id="main" class="subpage-main">
    <div class="container">
      <header class="subpage-hero writing-intro">
        <p class="eyebrow">Writing</p>
        <h1>Engineering writing and practical lessons</h1>
        <p class="lead">I write about Android, Flutter, mobile architecture and practical engineering lessons to help developers understand production-level concepts more clearly.</p>
        <div class="page-nav"><a class="button" href="${homePath}#expertise">Explore mobile engineering expertise</a><a class="button" href="${caseStudiesPath}">View case studies</a></div>
      </header>
      <section class="writing-list" aria-label="Published Medium articles">${articleMarkup}</section>
    </div>
  </main>`
  return document({ title: 'Engineering Writing | Abdul Kayuem', description, pathname, schema, active: 'writing', content })
}

const writeFile = (relativePath, contents) => {
  const filePath = path.join(publicDir, relativePath)
  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  fs.writeFileSync(filePath, contents, 'utf8')
}

const sitemap = () => {
  const urls = [
    `${site.baseUrl}/`,
    ...caseStudies.map((study) => `${site.baseUrl}/case-studies/${study.slug}/`),
    `${site.baseUrl}/writing/`,
  ]
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((url) => `  <url>\n    <loc>${url}</loc>\n  </url>`).join('\n')}\n</urlset>\n`
}

caseStudies.forEach((study) => writeFile(`case-studies/${study.slug}/index.html`, caseStudyPage(study)))
writeFile('writing/index.html', writingPage())
writeFile('sitemap.xml', sitemap())

console.log(`Generated ${caseStudies.length} case studies, the writing index, and sitemap.xml.`)
