// @ts-check
const { test, expect } = require('@playwright/test');

/**
 * Playwright smoke & accessibility tests for Shantanu Kharade's portfolio.
 * Verifies page loads, navigation, WCAG 2.2 AA / Vercel guidelines compliance,
 * contact form functionality, and visual snapshots.
 */

// --- Home Page ---

test.describe('Home Page', () => {
  test('loads successfully with correct title', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Shantanu Kharade/);
  });

  test('has functional skip-to-content link', async ({ page }) => {
    await page.goto('/');
    const skipLink = page.locator('a.skip-link');
    await expect(skipLink).toHaveAttribute('href', '#main-content');
    const mainLandmark = page.locator('#main-content');
    await expect(mainLandmark).toBeAttached();
  });

  test('displays the navbar with brand text', async ({ page }) => {
    await page.goto('/');
    const brand = page.locator('.navbar-brand');
    await expect(brand).toBeVisible();
    await expect(brand).toContainText('Shantanu Kharade');
  });

  test('displays editorial hero section with developer identity', async ({ page }) => {
    await page.goto('/');
    const hero = page.locator('main');
    await expect(hero).toBeVisible();
    await expect(hero.locator('h1')).toBeVisible();
    await expect(hero.locator('text=Professional Profile')).toBeVisible();
  });

  test('displays competencies and accessible social links', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('text=Core Competencies')).toBeVisible();

    // Validate accessible labels on social links
    const linkedin = page.locator('a[aria-label*="LinkedIn"]').first();
    const github = page.locator('a[aria-label*="GitHub"]').first();
    await expect(linkedin).toBeVisible();
    await expect(github).toBeVisible();
  });

  test('displays the footer without dead links', async ({ page }) => {
    await page.goto('/');
    const footer = page.locator('footer');
    await expect(footer).toBeVisible();
    await expect(footer).toContainText('Shantanu Kharade');
    // Ensure no href="#!" dead ends
    const deadLinks = await footer.locator('a[href="#!"]').count();
    expect(deadLinks).toBe(0);
  });

  test('has no console errors', async ({ page }) => {
    const errors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });
    await page.goto('/');
    await page.waitForTimeout(1000);
    expect(errors).toEqual([]);
  });

  test('has no failed network requests for page resources', async ({ page }) => {
    const failedRequests = [];
    page.on('requestfailed', (request) => {
      failedRequests.push({
        url: request.url(),
        failure: request.failure()?.errorText,
      });
    });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    expect(failedRequests).toEqual([]);
  });
});

// --- Navigation ---

test.describe('Navigation', () => {
  const clickNavLink = async (page, selector) => {
    const toggler = page.locator('button.navbar-toggler');
    if (await toggler.isVisible()) {
      const isExpanded = await toggler.getAttribute('aria-expanded') === 'true';
      if (!isExpanded) {
        await toggler.click();
        await page.locator(selector).waitFor({ state: 'visible' });
      }
    }
    await page.click(selector);
  };

  test('navigates from Home to Resume', async ({ page }) => {
    await page.goto('/');
    await clickNavLink(page, 'a.nav-link[href="./pages/resume.html"]');
    await expect(page).toHaveTitle(/R[ée]sum[ée]/i);
    await expect(page.locator('h1')).toContainText(/R[ée]sum[ée]/i);
  });

  test('navigates from Home to Projects', async ({ page }) => {
    await page.goto('/');
    await clickNavLink(page, 'a.nav-link[href="./pages/projects.html"]');
    await expect(page).toHaveTitle(/Projects/);
    await expect(page.locator('h1')).toContainText('Projects');
  });

  test('navigates from Home to Contact', async ({ page }) => {
    await page.goto('/');
    await clickNavLink(page, 'a.nav-link[href="./pages/contact.html"]');
    await expect(page).toHaveTitle(/Contact/);
    await expect(page.locator('h1')).toContainText('Get in Touch');
  });

  test('navigates back to Home from subpages', async ({ page }) => {
    await page.goto('/pages/resume.html');
    await page.click('a.navbar-brand');
    await expect(page).toHaveURL(/(index\.html)?$/);
  });
});

// --- Resume Page ---

test.describe('Resume Page', () => {
  test('loads and displays experience section with role heading', async ({ page }) => {
    await page.goto('/pages/resume.html');
    await expect(page.locator('#experience-heading')).toBeVisible();
    await expect(page.locator('h3:has-text("Python Intern")')).toBeVisible();
  });

  test('loads and displays education section', async ({ page }) => {
    await page.goto('/pages/resume.html');
    await expect(page.locator('#education-heading')).toBeVisible();
    await expect(page.locator('text=Artificial Intelligence & Data Science')).toBeVisible();
  });

  test('loads and displays technical skills section', async ({ page }) => {
    await page.goto('/pages/resume.html');
    await expect(page.locator('#skills-heading')).toBeVisible();
    await expect(page.locator('.skill-item').first()).toBeVisible();
  });

  test('has an accessible download resume button', async ({ page }) => {
    await page.goto('/pages/resume.html');
    const downloadBtn = page.locator('a[aria-label*="resume" i]');
    await expect(downloadBtn).toBeVisible();
  });
});

// --- Projects Page ---

test.describe('Projects Page', () => {
  test('loads and displays project cards with tech badges', async ({ page }) => {
    await page.goto('/pages/projects.html');
    await expect(page.locator('h2:has-text("Currency Converter")')).toBeVisible();
    await expect(page.locator('h2:has-text("Weather")')).toBeVisible();
    await expect(page.locator('h2:has-text("Hybrid GAN")')).toBeVisible();

    // Check tag badges presence
    const badges = page.locator('.tag-badge');
    const count = await badges.count();
    expect(count).toBeGreaterThan(6);
  });

  test('all project action links have valid https URLs and rel attributes', async ({ page }) => {
    await page.goto('/pages/projects.html');
    const externalLinks = page.locator('main a[target="_blank"]');
    const count = await externalLinks.count();
    expect(count).toBeGreaterThan(0);

    for (let i = 0; i < count; i++) {
      const link = externalLinks.nth(i);
      const href = await link.getAttribute('href');
      const rel = await link.getAttribute('rel');

      expect(href).toMatch(/^https:\/\//);
      expect(rel).toContain('noopener');
    }
  });
});

// --- Contact Page ---

test.describe('Contact Page', () => {
  test('loads and displays the accessible contact form', async ({ page }) => {
    await page.goto('/pages/contact.html');
    await expect(page.locator('#contactForm')).toBeVisible();
    await expect(page.locator('#name')).toBeVisible();
    await expect(page.locator('#email')).toBeVisible();
    await expect(page.locator('#message')).toBeVisible();

    // Submit button is operable (not disabled)
    const submitBtn = page.locator('#submitButton');
    await expect(submitBtn).toBeEnabled();
  });

  test('submits form with client validation and displays confirmation', async ({ page }) => {
    await page.goto('/pages/contact.html');
    await page.fill('#name', 'Jane Doe');
    await page.fill('#email', 'jane@example.com');
    await page.fill('#message', 'Hello Shantanu, excited to connect about a web project!');
    await page.click('#submitButton');

    // Confirmation alert appears in live region
    const statusDiv = page.locator('#formStatus');
    await expect(statusDiv).toContainText('Message Prepared, Jane Doe');
    await expect(statusDiv.locator('a[href^="mailto:"]')).toBeVisible();
  });
});

// --- Visual Screenshots ---

test.describe('Visual Screenshots', () => {
  test('captures desktop screenshot of Home page', async ({ page }) => {
    test.skip(test.info().project.name !== 'Desktop Chrome');
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.screenshot({ path: 'tests/screenshots/home-desktop.png', fullPage: true });
  });

  test('captures mobile screenshot of Home page', async ({ page }) => {
    test.skip(test.info().project.name !== 'Mobile Chrome');
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.screenshot({ path: 'tests/screenshots/home-mobile.png', fullPage: true });
  });

  test('captures desktop screenshot of Resume page', async ({ page }) => {
    test.skip(test.info().project.name !== 'Desktop Chrome');
    await page.goto('/pages/resume.html');
    await page.waitForLoadState('networkidle');
    await page.screenshot({ path: 'tests/screenshots/resume-desktop.png', fullPage: true });
  });

  test('captures desktop screenshot of Projects page', async ({ page }) => {
    test.skip(test.info().project.name !== 'Desktop Chrome');
    await page.goto('/pages/projects.html');
    await page.waitForLoadState('networkidle');
    await page.screenshot({ path: 'tests/screenshots/projects-desktop.png', fullPage: true });
  });

  test('captures desktop screenshot of Contact page', async ({ page }) => {
    test.skip(test.info().project.name !== 'Desktop Chrome');
    await page.goto('/pages/contact.html');
    await page.waitForLoadState('networkidle');
    await page.screenshot({ path: 'tests/screenshots/contact-desktop.png', fullPage: true });
  });
});
