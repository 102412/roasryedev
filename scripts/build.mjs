import { cpSync, mkdirSync, rmSync, readFileSync, writeFileSync } from 'node:fs'
const origin = 'https://roasryedev.vercel.app'
const pages = {
  home: { path: '/', title: 'Custom Websites in Lawrenceburg & Lexington | Roas Rye Development', description: 'Websites that help local customers understand your services and get in touch. Serving Lawrenceburg, Lexington and nearby communities; starting at $179.99.' },
  work: { path: '/work/', title: 'Website Portfolio Demos | Roas Rye Development', description: 'Explore interactive website demos for a farm shop, mobile detailer and family roofing company.' },
  services: { path: '/services/', title: 'Website Services & Pricing | Roas Rye Development', description: 'Compare website packages and ongoing costs, starting at $179.99, for businesses in Lawrenceburg, Lexington and nearby communities.' },
  contact: { path: '/contact/', title: 'Contact & Request a Quote | Roas Rye Development', description: 'Tell Roas Rye Development about your website project or call and text directly.' },
}
let source = readFileSync('index.html', 'utf8')
source = source.replace(/(href|src)="(styles\.css|extra\.css|gifts\.css|logo\.css|direct\.css|combined\.css|site\.js|enhancements\.js|gifts\.js|logo\.js|direct\.js)"/g, '$1="/$2"')
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${Object.values(pages).map(page => `<url><loc>${origin}${page.path}</loc></url>`).join('')}</urlset>\n`
for (const target of ['dist', 'outputs/roas-rye-development']) {
  rmSync(target, { recursive: true, force: true })
  mkdirSync(target, { recursive: true })
  for (const file of ['site.js','enhancements.js','gifts.js','logo.js','logo.css','direct.js','direct.css','combined.css','extra.css','gifts.css','share-preview.png']) cpSync(file, `${target}/${file}`)
  mkdirSync(`${target}/order`, { recursive: true })
  cpSync('order/index.html', `${target}/order/index.html`)
  const orderScript = readFileSync('order/order.js', 'utf8')
  const formKey = readFileSync('site.js', 'utf8').match(/const web3FormsAccessKey = '([^']*)'/)?.[1] || ''
  writeFileSync(`${target}/order/order.js`, orderScript.replace('__WEB3FORMS_ACCESS_KEY__', formKey))
  cpSync('order/order.css', `${target}/order/order.css`)
  mkdirSync(`${target}/demos`, { recursive: true })
  cpSync('demo-barn', `${target}/demos/local-barn`, { recursive: true })
  cpSync('demo-detail', `${target}/demos/jjs-mobile-detailing`, { recursive: true })
  cpSync('demo-roof', `${target}/demos/ray-family-roofing`, { recursive: true })
  cpSync('src/styles.css', `${target}/styles.css`)
  for (const [name, page] of Object.entries(pages)) {
    const metadata = `<meta name="description" content="${page.description}"><link rel="canonical" href="${origin}${page.path}"><meta property="og:title" content="${page.title}"><meta property="og:description" content="${page.description}"><meta property="og:type" content="website"><meta property="og:url" content="${origin}${page.path}"><meta property="og:image" content="${origin}/share-preview.png"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${origin}/share-preview.png">`
    let html = source.replace(/<meta name="description"[\s\S]*?<title>[\s\S]*?<\/title>/, `${metadata}\n<title>${page.title}</title>`)
    html = html.replace(/data-view="(home|work|services|contact|direct)"(?: hidden)?/g, (_, view) => `data-view="${view}"${view === name || (view === 'direct' && name === 'contact') ? '' : ' hidden'}`)
    const dir = name === 'home' ? target : `${target}/${name}`
    mkdirSync(dir, { recursive: true })
    writeFileSync(`${dir}/index.html`, html)
  }
  writeFileSync(`${target}/sitemap.xml`, sitemap)
  writeFileSync(`${target}/robots.txt`, `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`)
  if (target.startsWith('outputs/')) cpSync('README.md', `${target}/README.md`)
}
console.log('Built four searchable pages in dist/ and outputs/roas-rye-development/.')
