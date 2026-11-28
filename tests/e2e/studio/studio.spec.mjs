import { test, expect } from '@playwright/test'

test('home, work and direct contacts survive an unavailable API', async ({
  page,
}, testInfo) => {
  const errors = []
  const apiRequests = []
  const mediaRequests = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('request', (request) => {
    if (/\/api\//.test(request.url())) apiRequests.push(request.url())
    if (/\.(mp4|webm)(\?|$)/.test(request.url()))
      mediaRequests.push(request.url())
  })
  await page.route('**/api/**', (route) => route.abort())
  const response = await page.goto('/')
  expect(response.status()).toBe(200)
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'Il tuo prossimo'
  )
  await expect(
    page.getByText('Progetto e sviluppo siti web', { exact: false }).first()
  ).toBeVisible()
  await expect(
    page.getByRole('heading', { name: 'MERN Quantum', exact: true })
  ).toBeVisible()
  const visibleText = await page.locator('body').innerText()
  expect(visibleText).not.toMatch(
    /junior|curriculum|candidatur|Tende & Design|Roma|blog/i
  )
  expect(await page.locator('html').getAttribute('lang')).toBe('it')
  expect(
    await page
      .locator('a[href*="blog"],a[href*="resume"],a[href$=".pdf"]')
      .count()
  ).toBe(0)
  await expect(
    page.locator('a[href="mailto:mattiaggt02@gmail.com"]')
  ).toBeVisible()
  await expect(
    page.locator('a[href="https://wa.me/393532075125"]')
  ).toBeVisible()
  for (const anchor of await page
    .locator('a[href^="#"]')
    .evaluateAll((links) => links.map((link) => link.getAttribute('href')))) {
    await expect(page.locator(anchor)).toHaveCount(1)
  }
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth
    )
  ).toBe(true)
  for (const image of await page.locator('img:not(.mg-intro-logo)').all()) {
    await image.scrollIntoViewIfNeeded()
    await expect(image).toHaveJSProperty('complete', true)
    expect(
      await image.evaluate((element) => element.naturalWidth)
    ).toBeGreaterThan(0)
  }
  expect(errors).toEqual([])
  expect(apiRequests).toEqual([])
  expect(mediaRequests).toEqual([])
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.screenshot({
    path: testInfo.outputPath('home.png'),
    fullPage: true,
    animations: 'disabled',
  })
})

test('keyboard navigation, menu disclosure and project CTA', async ({
  page,
}) => {
  await page.goto('/')
  await page.keyboard.press('Tab')
  await expect(
    page.getByRole('link', { name: 'Vai al contenuto' })
  ).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('main')).toBeInViewport()
  const menu = page.locator('.mg-menu-toggle')
  if (await menu.isVisible()) {
    await menu.focus()
    await page.keyboard.press('Enter')
    await expect(menu).toHaveAttribute('aria-expanded', 'true')
    await page.keyboard.press('Tab')
    await expect(
      page.getByRole('link', { name: 'Servizi', exact: true })
    ).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(menu).toBeFocused()
    await expect(menu).toHaveAttribute('aria-expanded', 'false')
    await menu.click()
    await page.getByRole('link', { name: 'Metodo', exact: true }).click()
    await expect(menu).toHaveAttribute('aria-expanded', 'false')
    await expect(page).toHaveURL(/#metodo$/)
  }
  await page.getByRole('link', { name: 'Parliamo del tuo progetto' }).click()
  await expect(page).toHaveURL(/#contatti$/)
  await expect(page.locator('.mg-email')).toBeInViewport()
  await page.getByRole('link', { name: 'Guarda i progetti' }).click()
  await expect(page).toHaveURL(/#progetti$/)
})

test('retired URLs and search metadata', async ({ request, page }) => {
  for (const path of [
    '/blog',
    '/blog/mern-quantum',
    '/blog/old-post',
    '/blog/unknown/nested',
  ]) {
    const response = await request.get(path)
    expect(response.status()).toBe(404)
    expect(await response.text()).not.toContain('Back to Blog')
  }
  const sitemap = await request.get('/sitemap.xml')
  expect(sitemap.status()).toBe(200)
  expect(await sitemap.text()).not.toContain('/blog')
  await page.goto('/')
  await expect(page).toHaveTitle('MG — Siti web per piccole e medie imprese')
  const description = await page
    .locator('meta[name="description"]')
    .getAttribute('content')
  expect(description).toContain('piccole e medie imprese')
  const schema = JSON.parse(
    await page.locator('script[type="application/ld+json"]').innerText()
  )
  expect(schema['@graph'][0]['@type']).toBe('ProfessionalService')
  const og = await request.get('/opengraph-image')
  expect(og.status()).toBe(200)
  expect(og.headers()['content-type']).toContain('image/png')
})

test('reduced motion and narrow viewport reflow keep the page usable', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  expect(
    await page
      .locator('.mg-hero-copy')
      .evaluate((el) => getComputedStyle(el).animationName)
  ).toBe('none')
  expect(
    await page
      .locator('.mg-brand img')
      .evaluate((el) => getComputedStyle(el).animationName)
  ).toBe('none')
  expect(
    await page
      .locator('html')
      .evaluate((el) => getComputedStyle(el).scrollBehavior)
  ).toBe('auto')
  // Browser page zoom reduces the CSS viewport; CSS style.zoom does not update
  // media queries and is not an equivalent browser-zoom test.
  const viewport = page.viewportSize()
  await page.setViewportSize({
    width: Math.max(320, Math.floor(viewport.width / 2)),
    height: viewport.height,
  })
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth
    )
  ).toBe(true)
  await expect(page.locator('.mg-email')).toBeVisible()
})

test('hero offer, primary CTA and logo are clear before scrolling', async ({
  page,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  const logo = page.locator('.mg-brand img')
  await expect(logo).toHaveJSProperty('complete', true)
  await expect(logo).toBeInViewport({ ratio: 1 })
  await expect(page.locator('.mg-intro')).toHaveAttribute('data-phase', 'done')
  expect(await logo.evaluate((el) => getComputedStyle(el).animationName)).toBe(
    'none'
  )
  await expect
    .poll(() => logo.evaluate((el) => Number(getComputedStyle(el).opacity)))
    .toBe(1)
  await expect(page.locator('h1')).toHaveText(
    /Il tuo prossimo\s*passo, sul web\./
  )
  await expect(page.locator('.mg-proposition')).toHaveText(
    /Progetto e sviluppo siti web\s*per piccole e medie imprese\./
  )
  if (page.viewportSize().width <= 760) {
    await expect(page.locator('.mg-proposition')).toBeInViewport({ ratio: 1 })
    const primary = page.getByRole('link', {
      name: 'Parliamo del tuo progetto',
    })
    await expect(primary).toBeInViewport({ ratio: 1 })
    const box = await primary.boundingBox()
    expect(box.y + box.height).toBeLessThanOrEqual(
      page.viewportSize().height - 32
    )
  }
  expect(await page.evaluate(() => scrollY)).toBe(0)
  await page.screenshot({ path: testInfo.outputPath('first-screen.png') })
})

test('direct contacts activate the correct protocol with the keyboard', async ({
  page,
}) => {
  await page.route('**/api/**', (route) => route.abort())
  await page.goto('/')
  // Observe the browser's actual activation without launching an external app
  // or sending a message on the user's computer.
  await page.evaluate(() => {
    window.contactActivations = []
    document.addEventListener('click', (event) => {
      const link = event.target.closest(
        'a[href^="mailto:"], a[href^="https://wa.me/"]'
      )
      if (!link) return
      event.preventDefault()
      window.contactActivations.push(link.getAttribute('href'))
    })
  })
  for (const selector of ['.mg-email', '.mg-phone']) {
    await page.locator(selector).focus()
    await page.keyboard.press('Enter')
  }
  expect(await page.evaluate(() => window.contactActivations)).toEqual([
    'mailto:mattiaggt02@gmail.com',
    'https://wa.me/393532075125',
  ])
})

test('WhatsApp icon and number open the configured chat', async ({
  page,
}, testInfo) => {
  await page.goto('/#contatti')
  const contacts = page.locator('#contatti')
  const whatsapp = contacts.getByRole('link', {
    name: 'Scrivimi su WhatsApp al numero +39 353 207 5125',
  })
  await expect(
    contacts.getByText('Scrivimi su WhatsApp', { exact: true })
  ).toBeVisible()
  await expect(contacts.locator('a[href^="tel:"]')).toHaveCount(0)
  await expect(contacts).not.toContainText('Preferisci una chiamata?')
  await expect(contacts.locator('a[href^="mailto:"]')).toBeVisible()
  await expect(whatsapp).toHaveAttribute('href', 'https://wa.me/393532075125')
  await expect(whatsapp.locator('svg[aria-hidden="true"]')).toBeVisible()
  await whatsapp.scrollIntoViewIfNeeded()
  await contacts.screenshot({
    path: testInfo.outputPath('contacts-whatsapp.png'),
  })
  // Intercept only after navigation: verify the destination without opening an app.
  await page.route('https://wa.me/393532075125', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'text/html',
      body: '<title>WhatsApp destination</title>',
    })
  )
  for (const target of ['svg', 'span']) {
    await whatsapp.locator(target).click()
    await expect(page).toHaveURL('https://wa.me/393532075125')
    await page.goBack()
  }
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth
    )
  ).toBe(true)
})

test('Gmail logo and address share the accessible email link', async ({
  page,
}, testInfo) => {
  await page.goto('/#contatti')
  const email = page
    .locator('#contatti')
    .getByRole('link', { name: 'mattiaggt02@gmail.com', exact: true })
  await expect(email).toHaveAttribute('href', 'mailto:mattiaggt02@gmail.com')
  const logo = email.locator('img')
  await expect(logo).toHaveAttribute('alt', '')
  await expect(logo).toHaveAttribute('aria-hidden', 'true')
  await expect(logo).toBeVisible()
  await expect
    .poll(() => logo.evaluate((image) => image.naturalWidth))
    .toBeGreaterThan(0)
  const whatsapp = page.locator('.mg-phone svg')
  const logoSize = await logo.boundingBox()
  const whatsappSize = await whatsapp.boundingBox()
  expect(logoSize.width).toBe(whatsappSize.width)
  expect(logoSize.height).toBe(whatsappSize.height)
  await email.scrollIntoViewIfNeeded()
  await page
    .locator('#contatti')
    .screenshot({ path: testInfo.outputPath('contacts-gmail.png') })
  await page.evaluate(() => {
    window.emailActivations = []
    document.addEventListener('click', (event) => {
      const link = event.target.closest('a[href^="mailto:"]')
      if (!link) return
      event.preventDefault()
      window.emailActivations.push(link.getAttribute('href'))
    })
  })
  await logo.click()
  await email.locator('.mg-email-address').click()
  await email.focus()
  await expect(email).toBeFocused()
  await page.keyboard.press('Enter')
  await page.keyboard.press('Tab')
  await expect(page.locator('.mg-phone')).toBeFocused()
  expect(await page.evaluate(() => window.emailActivations)).toEqual(
    Array(3).fill('mailto:mattiaggt02@gmail.com')
  )
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth
    )
  ).toBe(true)
})

test('LinkedIn contact aligns and opens the profile in a new tab', async ({
  page,
}, testInfo) => {
  await page.goto('/#contatti')
  const link = page.getByRole('link', {
    name: 'Mattia Giuliani su LinkedIn (si apre in una nuova scheda)',
    exact: true,
  })
  await expect(link).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/mattia-giuliani-dev/'
  )
  await expect(link).toHaveAttribute('target', '_blank')
  await expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  const logo = link.locator('img')
  await expect(logo).toHaveAttribute('alt', '')
  await expect(logo).toHaveAttribute('aria-hidden', 'true')
  await link.scrollIntoViewIfNeeded()
  await expect
    .poll(() => logo.evaluate((image) => image.naturalWidth))
    .toBeGreaterThan(0)
  const icon = await logo.boundingBox()
  const whatsapp = await page.locator('.mg-phone svg').boundingBox()
  expect(icon.width).toBe(whatsapp.width)
  expect(icon.height).toBe(whatsapp.height)
  expect(icon.x).toBe(whatsapp.x)
  expect(icon.y).toBeGreaterThan(whatsapp.y)
  await page.locator('.mg-phone').focus()
  await page.keyboard.press('Tab')
  await expect(link).toBeFocused()
  expect(
    await link.evaluate((element) => getComputedStyle(element).outlineStyle)
  ).toBe('solid')
  await page
    .locator('#contatti')
    .screenshot({ path: testInfo.outputPath('contacts-linkedin.png') })
  // Verify real popup navigation while keeping the third-party page outside this test.
  await page
    .context()
    .route('https://www.linkedin.com/in/mattia-giuliani-dev/', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'text/html',
        body: '<title>LinkedIn profile</title>',
      })
    )
  for (const target of ['keyboard', 'img', 'span']) {
    const popupPromise = page.waitForEvent('popup')
    if (target === 'keyboard') await page.keyboard.press('Enter')
    else await link.locator(target).click()
    const popup = await popupPromise
    await expect(popup).toHaveURL(
      'https://www.linkedin.com/in/mattia-giuliani-dev/'
    )
    expect(await popup.evaluate(() => window.opener === null)).toBe(true)
    await popup.close()
  }
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth
    )
  ).toBe(true)
})
