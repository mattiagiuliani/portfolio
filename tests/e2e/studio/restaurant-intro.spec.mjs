import { test, expect } from '@playwright/test'

test('restaurant leads the work section and room changes only on request', async ({
  page,
}) => {
  await page.goto('/')
  await expect(page.locator('main > section').nth(1)).toHaveAttribute(
    'id',
    'progetti'
  )
  const work = page.locator('#progetti')
  await expect(work.locator('article').first()).toHaveClass('mg-restaurant')
  await expect(
    work.getByRole('heading', { name: 'Una sala, due allestimenti.' })
  ).toBeVisible()
  await expect(
    work.getByText('Concept dimostrativo MG / Ristorazione')
  ).toBeVisible()
  const unique = page.getByRole('button', {
    name: 'Tavolata unica',
    exact: true,
  })
  const separate = page.getByRole('button', {
    name: 'Tavoli separati',
    exact: true,
  })
  await expect(unique).toHaveAttribute('aria-pressed', 'true')
  await separate.focus()
  await page.keyboard.press('Enter')
  await expect(separate).toHaveAttribute('aria-pressed', 'true')
  await expect(unique).toHaveAttribute('aria-pressed', 'false')
  await expect(page.locator('.mg-room-active')).toHaveAttribute(
    'src',
    /separati/
  )
  await unique.click()
  await expect(page.locator('.mg-room-active')).toHaveAttribute(
    'src',
    /tavolata/
  )
  await expect(
    work.getByRole('heading', { name: 'MERN Quantum', exact: true })
  ).toBeVisible()
  await expect(
    page.getByRole('link', { name: 'Prova la demo' })
  ).toHaveAttribute('href', 'https://mg-lume-di-corte.onrender.com/')
})

test('opening lasts 800ms, replays on refresh and does not repeat on hash navigation', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.addInitScript(() => {
    window.introEvents = []
    new MutationObserver((records) => {
      for (const record of records) {
        if (
          record.target.matches?.('.mg-intro') &&
          record.attributeName === 'data-phase'
        ) {
          window.introEvents.push({
            phase: record.target.dataset.phase,
            time: performance.now(),
            duration: getComputedStyle(record.target).animationDuration,
          })
        }
      }
    }).observe(document, {
      subtree: true,
      attributes: true,
      attributeFilter: ['data-phase'],
    })
  })
  await page.goto('/')
  await expect(page.locator('.mg-intro')).toHaveAttribute('data-phase', 'done')
  const events = await page.evaluate(() => window.introEvents)
  expect(events.filter((e) => e.phase === 'playing')).toHaveLength(1)
  expect(events.find((e) => e.phase === 'playing').duration).toBe('0.8s')
  expect(
    await page.locator('body').evaluate((el) => getComputedStyle(el).overflow)
  ).not.toBe('hidden')
  await page.getByRole('link', { name: 'Guarda i progetti' }).click()
  await page.getByRole('link', { name: 'MG, torna all’inizio' }).click()
  expect(
    await page.evaluate(
      () => window.introEvents.filter((e) => e.phase === 'playing').length
    )
  ).toBe(1)
  await page.reload()
  await expect(page.locator('.mg-intro')).toHaveAttribute('data-phase', 'done')
  expect(
    await page.evaluate(
      () => window.introEvents.filter((e) => e.phase === 'playing').length
    )
  ).toBe(1)
})

test('reduced motion reveals home immediately and disables room transitions', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.locator('.mg-intro')).not.toBeVisible()
  await expect(page.locator('h1')).toBeVisible()
  expect(
    await page
      .locator('.mg-room')
      .first()
      .evaluate((el) => getComputedStyle(el).transitionDuration)
  ).toBe('0s')
})

test('scroll can dismiss the opening without locking the document', async ({
  page,
}) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  await page.mouse.wheel(0, 400)
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(0)
  await expect(page.locator('.mg-intro')).toHaveAttribute('data-phase', 'done')
})

test('failed hydration cannot leave a veil over the static page', async ({
  page,
}) => {
  await page.route('**/_next/**/*.js', (route) => route.abort())
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  await expect(page.locator('.mg-intro')).not.toBeVisible()
  await expect(page.locator('.mg-proposition')).toBeVisible()
  await expect(page.getByRole('link', { name: 'Prova la demo' })).toBeVisible()
})

test('static home is usable without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  const page = await context.newPage()
  await page.goto('http://127.0.0.1:4181/')
  await expect(page.locator('.mg-intro')).not.toBeVisible()
  await expect(page.locator('.mg-proposition')).toBeVisible()
  await expect(page.getByRole('link', { name: 'Prova la demo' })).toBeVisible()
  await expect(page.locator('.mg-email')).toBeVisible()
  await context.close()
})

test('demo CTA opens the verified public restaurant without login', async ({
  page,
}, testInfo) => {
  test.skip(
    testInfo.project.name !== 'desktop',
    'External destination checked once per run'
  )
  await page.goto('/')
  const popupPromise = page.waitForEvent('popup')
  await page.getByRole('link', { name: 'Prova la demo' }).click()
  const popup = await popupPromise
  await popup.waitForLoadState('networkidle')
  await expect(popup).toHaveURL('https://mg-lume-di-corte.onrender.com/')
  await expect(popup.getByRole('heading', { level: 1 })).toContainText(
    'Una sala.'
  )
  await expect(
    popup.getByRole('link', { name: 'Organizza la tua serata', exact: true })
  ).toBeVisible()
})
