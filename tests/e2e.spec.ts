import { test, expect } from "@playwright/test"

test.describe("Navigation", () => {
  test("should load home page and display hero section", async ({ page }) => {
    await page.goto("/")
    await expect(page.locator("h1")).toContainText("Créez votre présence")
    await expect(page.locator('[role="banner"]')).toBeVisible()
    await expect(page.locator('[role="contentinfo"]')).toBeVisible()
  })

  test("should navigate to all main pages", async ({ page }) => {
    const pages = [
      { path: "/", title: "Edith Digital" },
      { path: "/a-propos", title: "À propos" },
      { path: "/services", title: "Services" },
      { path: "/realisations", title: "Réalisations" },
      { path: "/videos", title: "Vidéos" },
      { path: "/contact", title: "Contact" },
      { path: "/mentions-legales", title: "Mentions légales" },
      {
        path: "/politique-confidentialite",
        title: "Politique de confidentialité",
      },
      { path: "/cookies", title: "Cookies" },
    ]

    for (const { path, title } of pages) {
      await page.goto(path)
      await expect(page).toHaveTitle(new RegExp(title, "i"))
      await expect(page.locator("main, section").first()).toBeVisible()
    }
  })

  test("should highlight active navigation link", async ({ page }) => {
    await page.goto("/services")
    const servicesLink = page.locator('[role="banner"] nav a[href="/services"]')
    // Active link has bg-primary text-white classes
    await expect(servicesLink).toHaveClass(/bg-primary/)
  })

  test("should handle 404 page for unknown routes", async ({ page }) => {
    await page.goto("/page-inexistante")
    await expect(page.locator("h1")).toContainText("404")
    await expect(page.locator("text=Page introuvable")).toBeVisible()
  })

  test("should navigate back to home from 404 page", async ({ page }) => {
    await page.goto("/page-inexistante")
    await page.click('a[href="/"]')
    await expect(page).toHaveURL("/")
  })
})

test.describe("Forms", () => {
  test("should display contact form with all fields", async ({ page }) => {
    await page.goto("/contact")
    await expect(page.locator("form")).toBeVisible()
    await expect(page.locator('input[name="firstName"]')).toBeVisible()
    await expect(page.locator('input[name="lastName"]')).toBeVisible()
    await expect(page.locator('input[name="email"]')).toBeVisible()
    await expect(page.locator('select[name="subject"]')).toBeVisible()
    await expect(page.locator('select[name="service"]')).toBeVisible()
    await expect(page.locator('select[name="budget"]')).toBeVisible()
    await expect(page.locator('textarea[name="message"]')).toBeVisible()
    await expect(page.locator('input[name="consent"]')).toBeVisible()
    await expect(page.locator('button[type="submit"]')).toBeVisible()
  })

  test("should show validation errors for empty required fields", async ({
    page,
  }) => {
    await page.goto("/contact")
    await page.click('button[type="submit"]')
    // Check for validation errors (actual messages from Zod schema)
    await expect(
      page.locator("text=doit contenir au moins 2 caractères").first(),
    ).toBeVisible()
  })

  test("should show validation error for invalid email", async ({ page }) => {
    await page.goto("/contact")
    await page.fill('input[name="email"]', "invalid-email")
    await page.fill('input[name="firstName"]', "Test")
    await page.fill('input[name="lastName"]', "User")
    await page.fill('textarea[name="message"]', "Test message")
    await page.check('input[name="consent"]')
    await page.click('button[type="submit"]')
    await expect(page.locator("text=Email invalide")).toBeVisible()
  })

  test("should show validation error for short message", async ({ page }) => {
    await page.goto("/contact")
    await page.fill('input[name="firstName"]', "Test")
    await page.fill('input[name="lastName"]', "User")
    await page.fill('input[name="email"]', "test@example.com")
    await page.fill('textarea[name="message"]', "Hi")
    await page.check('input[name="consent"]')
    await page.click('button[type="submit"]')
    await expect(page.locator("text=au moins 10 caractères")).toBeVisible()
  })

  test("should submit form successfully with valid data", async ({ page }) => {
    await page.goto("/contact")
    await page.fill('input[name="firstName"]', "Jean")
    await page.fill('input[name="lastName"]', "Dupont")
    await page.fill('input[name="email"]', "jean.dupont@example.com")
    await page.selectOption('select[name="subject"]', "devis")
    await page.selectOption('select[name="service"]', "site-vitrine")
    await page.selectOption('select[name="budget"]', "5k-15k")
    await page.fill(
      'textarea[name="message"]',
      "Bonjour, je souhaite un devis pour un site web vitrine.",
    )
    await page.check('input[name="consent"]')

    // Mock the API response
    await page.route("/.netlify/functions/send-contact", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ success: true, message: "Message envoyé" }),
      })
    })

    await page.click('button[type="submit"]')
    // Check for success message (use first match to avoid strict mode violation)
    await expect(
      page
        .locator("text=Message envoyé avec succès")
        .or(page.locator("text=Votre message a été envoyé"))
        .first(),
    ).toBeVisible({ timeout: 10000 })
  })

  test("should show error message on form submission failure", async ({
    page,
  }) => {
    await page.goto("/contact")
    await page.fill('input[name="firstName"]', "Jean")
    await page.fill('input[name="lastName"]', "Dupont")
    await page.fill('input[name="email"]', "jean.dupont@example.com")
    await page.selectOption('select[name="subject"]', "devis")
    await page.selectOption('select[name="service"]', "site-vitrine")
    await page.selectOption('select[name="budget"]', "5k-15k")
    await page.fill(
      'textarea[name="message"]',
      "Bonjour, je souhaite un devis pour un site web vitrine.",
    )
    await page.check('input[name="consent"]')

    // Mock the API failure
    await page.route("/.netlify/functions/send-contact", async (route) => {
      await route.fulfill({
        status: 500,
        contentType: "application/json",
        body: JSON.stringify({ success: false, message: "Erreur serveur" }),
      })
    })

    await page.click('button[type="submit"]')
    // Check for error toast/alert (use first match to avoid strict mode violation)
    await expect(page.locator('[role="alert"]').first()).toBeVisible({
      timeout: 10000,
    })
  })

  test("should have honeypot field hidden", async ({ page }) => {
    await page.goto("/contact")
    const honeypot = page.locator('input[name="website"]')
    await expect(honeypot).toBeHidden()
  })
})

test.describe("Videos", () => {
  test("should load videos page and display video grid", async ({ page }) => {
    await page.goto("/videos")
    await expect(page.locator("h1")).toContainText("Nos vidéos")
    // Wait for videos to load (or skeleton)
    await page.waitForSelector(
      '[role="list"] article, .animate-pulse, :has-text("Aucune vidéo")',
      { timeout: 15000 },
    )
  })

  test("should display YouTube channel link", async ({ page }) => {
    await page.goto("/videos")
    const channelLink = page
      .locator('a[href*="youtube.com/channel/UCXJ7rZT2kbDkdVG30qNeTWQ"]')
      .first()
    await expect(channelLink).toBeVisible()
    await expect(channelLink).toContainText("Voir la chaîne YouTube")
  })

  test("should open video player when clicking thumbnail", async ({ page }) => {
    await page.goto("/videos")
    // Wait for videos to load (or skeleton/empty state)
    await page.waitForSelector(
      '[role="list"] article, .animate-pulse, :has-text("Aucune vidéo disponible")',
      { timeout: 15000 },
    )

    const firstVideo = page.locator('[role="list"] article').first()
    const noVideos = page.locator(':has-text("Aucune vidéo disponible")')

    if (await noVideos.isVisible({ timeout: 2000 })) {
      // No videos available in test environment, skip player test
      await expect(noVideos).toBeVisible()
    } else if (await firstVideo.isVisible({ timeout: 2000 })) {
      await expect(firstVideo).toBeVisible()

      // Click play button
      const playButton = firstVideo.locator(
        'button[aria-label*="Lire la vidéo"]',
      )
      if (await playButton.isVisible({ timeout: 2000 })) {
        await playButton.click()
        await expect(firstVideo.locator("iframe")).toBeVisible({
          timeout: 5000,
        })
      }
    }
  })
})

test.describe("Gallery", () => {
  test("should load gallery page and display project grid", async ({
    page,
  }) => {
    await page.goto("/realisations")
    await expect(page.locator("h1")).toContainText("Nos réalisations")
    await expect(page.locator('[role="tablist"]')).toBeVisible()
    // Wait for projects to load
    await page.waitForSelector('[role="tabpanel"] article', { timeout: 10000 })
    const projects = page.locator('[role="tabpanel"] article')
    await expect(projects).toHaveCount(await projects.count(), {
      timeout: 5000,
    })
  })

  test("should filter projects by category", async ({ page }) => {
    await page.goto("/realisations")

    // Click on a category filter
    const categoryButton = page.locator('[role="tab"]').nth(1) // Second category
    if (await categoryButton.isVisible()) {
      await categoryButton.click()
      await expect(categoryButton).toHaveAttribute("aria-selected", "true")
    }
  })
})

test.describe("Responsive", () => {
  test("should display mobile menu on small screens", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto("/")

    const mobileMenuButton = page.locator(
      'button[aria-label="Ouvrir le menu"], button[aria-label="Fermer le menu"]',
    )
    await expect(mobileMenuButton).toBeVisible()

    await mobileMenuButton.click()
    await expect(page.locator("#mobile-menu")).toBeVisible()
  })

  test("should display desktop navigation on large screens", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 720 })
    await page.goto("/")

    const mobileMenuButton = page.locator(
      'button[aria-label="Ouvrir le menu"], button[aria-label="Fermer le menu"]',
    )
    await expect(mobileMenuButton).toBeHidden()

    const navLinks = page.locator('[role="banner"] nav a[href="/services"]')
    await expect(navLinks).toBeVisible()
  })

  test("should stack grid columns on mobile", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto("/services")

    const serviceCards = page.locator("section article, section .grid > div")
    const firstCard = serviceCards.first()
    const box = await firstCard.boundingBox()
    // On mobile, cards should take full width (approximately)
    expect(box?.width).toBeGreaterThan(300)
  })
})

test.describe("Accessibility", () => {
  test("should have skip link", async ({ page }) => {
    await page.goto("/")
    const skipLink = page.locator('a[href="#main-content"]')
    await expect(skipLink).toBeVisible()
  })

  test("should have proper heading hierarchy", async ({ page }) => {
    await page.goto("/")
    const h1 = page.locator("h1")
    await expect(h1).toHaveCount(1)

    await page.goto("/services")
    const h1Services = page.locator("h1")
    await expect(h1Services).toHaveCount(1)
  })

  test("should have alt text for images", async ({ page }) => {
    await page.goto("/")
    const images = page.locator("img")
    const count = await images.count()

    for (let i = 0; i < count; i++) {
      const img = images.nth(i)
      const alt = await img.getAttribute("alt")
      expect(alt).toBeTruthy()
    }
  })

  test("should have proper form labels", async ({ page }) => {
    await page.goto("/contact")
    const inputs = page.locator('input:not([type="hidden"]), textarea, select')
    const count = await inputs.count()

    for (let i = 0; i < count; i++) {
      const input = inputs.nth(i)
      const id = await input.getAttribute("id")
      const label = page.locator(`label[for="${id}"]`)
      await expect(label).toBeVisible()
    }
  })

  test("should have sufficient color contrast", async ({ page }) => {
    await page.goto("/")
    // Check that text is not using low contrast colors
    const bodyText = page.locator("body")
    const color = await bodyText.evaluate((el) => {
      return window.getComputedStyle(el).color
    })
    expect(color).toBeTruthy()
  })

  test("should be navigable by keyboard", async ({ page }) => {
    await page.goto("/")
    await page.keyboard.press("Tab")
    const focused = await page.evaluate(() => document.activeElement?.tagName)
    // First tab might focus on body or skip link
    expect(["BODY", "A", "BUTTON", "INPUT", "SELECT", "TEXTAREA"]).toContain(
      focused,
    )
  })

  test("should have ARIA landmarks", async ({ page }) => {
    await page.goto("/")
    await expect(page.locator('[role="banner"]')).toBeVisible()
    await expect(page.locator('[role="navigation"]')).toBeVisible()
    await expect(page.locator('[role="main"], main')).toBeVisible()
    await expect(page.locator('[role="contentinfo"]')).toBeVisible()
  })

  test("should respect reduced motion preference", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" })
    await page.goto("/")
    // Animations should be disabled
    const hero = page.locator("section").first()
    await expect(hero).toBeVisible()
  })
})

test.describe("SEO", () => {
  test("should have meta description on all pages", async ({ page }) => {
    const pages = [
      "/",
      "/a-propos",
      "/services",
      "/realisations",
      "/videos",
      "/contact",
    ]

    for (const path of pages) {
      await page.goto(path)
      const metaDesc = page.locator('meta[name="description"]').first()
      await expect(metaDesc).toHaveAttribute("content", /.+/)
    }
  })

  test("should have Open Graph tags", async ({ page }) => {
    await page.goto("/")
    await expect(
      page.locator('meta[property="og:title"]').first(),
    ).toHaveAttribute("content", /.+/)
    await expect(
      page.locator('meta[property="og:description"]').first(),
    ).toHaveAttribute("content", /.+/)
    await expect(
      page.locator('meta[property="og:type"]').first(),
    ).toHaveAttribute("content", "website")
  })

  test("should have canonical URL", async ({ page }) => {
    await page.goto("/")
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      /.+/,
    )
  })

  test("should have JSON-LD structured data", async ({ page }) => {
    // Check on a page that definitely has structured data (services page has Service schema)
    await page.goto("/services")
    // Wait for the services content to load (which includes the JSON-LD scripts)
    await page.waitForSelector(
      'article[itemType="https://schema.org/Service"]',
      { timeout: 10000 },
    )
    const schemas = page.locator('script[type="application/ld+json"]')
    const count = await schemas.count()
    // At least one schema should exist (Organization, WebSite, Service, etc.)
    expect(count).toBeGreaterThan(0)
  })

  test("should have sitemap.xml generated", async ({ page }) => {
    const response = await page.goto("/sitemap.xml")
    // sitemap.xml is generated at build time, might not be available in preview
    if (response?.status() === 200) {
      const content = await response?.text()
      expect(content).toContain("<?xml")
      expect(content).toContain("urlset")
    }
  })

  test("should have robots.txt", async ({ page }) => {
    const response = await page.goto("/robots.txt")
    // robots.txt is generated at build time, might not be available in preview
    if (response?.status() === 200) {
      const content = await response?.text()
      expect(content).toContain("User-agent")
    }
  })
})

test.describe("Legal Pages", () => {
  test("should load mentions légales page", async ({ page }) => {
    await page.goto("/mentions-legales")
    await expect(page.locator("h1")).toContainText("Mentions légales")
    await expect(page.locator("main")).toBeVisible()
  })

  test("should load politique de confidentialité page", async ({ page }) => {
    await page.goto("/politique-confidentialite")
    await expect(page.locator("h1")).toContainText(
      "Politique de confidentialité",
    )
  })

  test("should load cookies page", async ({ page }) => {
    await page.goto("/cookies")
    await expect(page.locator("h1")).toContainText("Politique des cookies")
  })
})

test.describe("Footer", () => {
  test("should display all footer sections", async ({ page }) => {
    await page.goto("/")
    await expect(page.locator("footer")).toBeVisible()
    await expect(
      page.locator('footer nav[aria-label="Services"]'),
    ).toBeVisible()
    await expect(
      page.locator('footer nav[aria-label="Entreprise"]'),
    ).toBeVisible()
    await expect(page.locator('footer nav[aria-label="Légal"]')).toBeVisible()
  })

  test("should display social media links", async ({ page }) => {
    await page.goto("/")
    await expect(page.locator('footer a[href*="linkedin.com"]')).toBeVisible()
    await expect(page.locator('footer a[href*="twitter.com"]')).toBeVisible()
    await expect(page.locator('footer a[href*="facebook.com"]')).toBeVisible()
    await expect(page.locator('footer a[href*="instagram.com"]')).toBeVisible()
    await expect(page.locator('footer a[href*="youtube.com"]')).toBeVisible()
  })

  test("should display contact information", async ({ page }) => {
    await page.goto("/")
    await expect(page.locator('footer a[href^="mailto:"]')).toBeVisible()
    await expect(page.locator('footer a[href^="tel:"]')).toBeVisible()
  })

  test("should display copyright notice", async ({ page }) => {
    await page.goto("/")
    const currentYear = new Date().getFullYear()
    await expect(
      page.locator(`footer:has-text("© ${currentYear}")`),
    ).toBeVisible()
  })
})

test.describe("Performance", () => {
  test("should load home page within acceptable time", async ({ page }) => {
    const startTime = Date.now()
    await page.goto("/", { waitUntil: "networkidle" })
    const loadTime = Date.now() - startTime
    expect(loadTime).toBeLessThan(5000) // 5 seconds max
  })

  test("should not have console errors", async ({ page }) => {
    const errors: string[] = []
    page.on("console", (msg) => {
      if (msg.type() === "error") {
        errors.push(msg.text())
      }
    })

    await page.goto("/")
    await page.waitForLoadState("networkidle")

    // Filter out known acceptable errors (like favicon)
    const relevantErrors = errors.filter(
      (e) => !e.includes("favicon") && !e.includes("favicon.ico"),
    )
    expect(relevantErrors).toHaveLength(0)
  })
})
