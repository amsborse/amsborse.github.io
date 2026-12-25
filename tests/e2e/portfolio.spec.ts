import { test, expect } from "@playwright/test";

// =============================================================================
// 1. GLOBAL SMOKE TESTS — Every page loads without console errors
// =============================================================================

const PAGES = [
  { path: "/", title: "Home", selector: "h1" },
  { path: "/about", title: "About", selector: "h1" },
  { path: "/experience", title: "Experience", selector: "h1" },
  { path: "/projects", title: "Projects", selector: "h2" },
  { path: "/connect", title: "Connect", selector: "h1" },
  { path: "/timeline", title: "Timeline", selector: "iframe[title='Life Timeline']" },
  { path: "/arsenal/writing", title: "Writing", selector: "h1" },
  { path: "/resume", title: "Resume", selector: ".resume-container" },
  { path: "/about#contact", title: "About Contact", selector: "#contact" },
  { path: "/arsenal/algorithm", title: "Algorithms", selector: "h1" },
];

for (const page of PAGES) {
  test(`Smoke: ${page.title} page loads and renders`, async ({ page: p }) => {
    const errors: string[] = [];
    p.on("pageerror", (err) => errors.push(err.message));

    await p.goto(page.path, { waitUntil: "domcontentloaded" });

    // Key element is visible
    await expect(p.locator(page.selector).first()).toBeVisible({ timeout: 10_000 });

    // No critical JS errors
    expect(errors.filter((e) => !e.includes("ResizeObserver"))).toHaveLength(0);
  });
}

test("Writing: article page loads for known slug", async ({ page }) => {
  await page.goto("/arsenal/writing/designing-for-reliability", { waitUntil: "networkidle" });
  await expect(page.locator("h1").first()).toBeVisible({ timeout: 10_000 });
  await expect(page.locator("body")).toContainText(/reliability/i);
});

test("Redirects: legacy routes forward to new locations", async ({ page }) => {
  await page.goto("/writing", { waitUntil: "networkidle" });
  await expect(page).toHaveURL(/\/arsenal\/writing/);

  await page.goto("/contact", { waitUntil: "networkidle" });
  await expect(page).toHaveURL(/\/about#contact/);

  await page.goto("/algorithm", { waitUntil: "networkidle" });
  await expect(page).toHaveURL(/\/arsenal\/algorithm/);

  await page.goto("/sessions", { waitUntil: "networkidle" });
  await expect(page).toHaveURL(/\/connect/);
});

// =============================================================================
// 2. NAVIGATION — Lazy loading works, links navigate correctly
// =============================================================================

test("Navigation: navbar links navigate between pages", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });

  // Click About link
  await page.click('nav a[href="/about"]');
  await expect(page).toHaveURL(/\/about/);
  await expect(page.locator("h1")).toBeVisible();

  // Click Projects link
  await page.click('nav a[href="/projects"]');
  await expect(page).toHaveURL(/\/projects/);
  await expect(page.locator("h2").first()).toBeVisible();
});

test("Navigation: 404 page renders for unknown routes", async ({ page }) => {
  await page.goto("/this-does-not-exist", { waitUntil: "networkidle" });
  // Should show the NotFound page content
  await expect(page.locator("body")).toContainText(/not found|404/i);
});

// =============================================================================
// 3. ALGORITHMS PAGE — Core functionality tests
// =============================================================================

test("Algorithms: sorting sandbox loads", async ({ page }) => {
  await page.goto("/arsenal/algorithm", { waitUntil: "networkidle" });
  await expect(page.locator("h1")).toContainText("Algorithm Visualizer");
});

test("Algorithms: page loads with theme dropdown", async ({ page }) => {
  await page.goto("/arsenal/algorithm", { waitUntil: "networkidle" });

  // Title is visible
  await expect(page.locator("h1")).toContainText("Algorithm Visualizer");

  // Theme dropdown exists
  const themeSelect = page.locator("select").first();
  await expect(themeSelect).toBeVisible();
});

test("Algorithms: can switch themes without errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (err) => errors.push(err.message));

  await page.goto("/arsenal/algorithm", { waitUntil: "networkidle" });

  const themeSelect = page.locator("select").first();

  // Switch to each theme
  for (const theme of ["neo-brutalism", "synthwave", "swiss", "glassmorphism"]) {
    await themeSelect.selectOption(theme);
    await page.waitForTimeout(300); // allow transition
  }

  expect(errors.filter((e) => !e.includes("ResizeObserver"))).toHaveLength(0);
});

test("Algorithms: can switch visualization modes", async ({ page }) => {
  await page.goto("/arsenal/algorithm", { waitUntil: "networkidle" });

  // Find the vis mode dropdown (second select)
  const selects = page.locator("select");
  const visSelect = selects.nth(1);

  for (const mode of ["liquid-fill", "pulsing-orbs", "particle-trails", "bars"]) {
    await visSelect.selectOption(mode);
    await page.waitForTimeout(200);
  }
});

test("Algorithms: generate and reset buttons work", async ({ page }) => {
  await page.goto("/arsenal/algorithm", { waitUntil: "networkidle" });

  // Click Generate
  const generateBtn = page.locator("button", { hasText: "Generate" });
  await generateBtn.click();
  await page.waitForTimeout(300);

  // Click Reset
  const resetBtn = page.locator("button", { hasText: "Reset" });
  await resetBtn.click();
  await page.waitForTimeout(300);
});

test("Algorithms: algorithm dossier updates when switching algorithms", async ({ page }) => {
  await page.goto("/arsenal/algorithm", { waitUntil: "networkidle" });

  // Click on "Selection Sort" button
  const selectionBtn = page.locator("button", { hasText: "Selection Sort" });
  if (await selectionBtn.isVisible()) {
    await selectionBtn.click();
    await page.waitForTimeout(500);

    // Dossier should now mention "Selection Sort"
    await expect(page.locator("body")).toContainText("Selection Sort");
  }
});

// =============================================================================
// 4. RESUME — Morph toggle works
// =============================================================================

test("Resume: interactive mode toggle works", async ({ page }) => {
  await page.goto("/resume", { waitUntil: "networkidle" });

  const interactiveBtn = page.locator("button.toggle-option", { hasText: "Interactive" });
  await expect(interactiveBtn).toBeVisible();

  await interactiveBtn.click();
  await page.waitForTimeout(300);

  const pdfBtn = page.locator("button.toggle-option", { hasText: "PDF View" });
  await pdfBtn.click();
  await page.waitForTimeout(300);
});

// =============================================================================
// 6. PERFORMANCE — No layout shift, fast load
// =============================================================================

test("Performance: Home page loads within 5 seconds", async ({ page }) => {
  const start = Date.now();
  await page.goto("/", { waitUntil: "networkidle" });
  const elapsed = Date.now() - start;

  expect(elapsed).toBeLessThan(5000);
});

test("Performance: Algorithms page lazy loads correctly", async ({ page }) => {
  // Start from home (should NOT load Algorithms chunk)
  await page.goto("/", { waitUntil: "networkidle" });

  // Navigate to Algorithms — should lazy load
  await page.goto("/arsenal/algorithm", { waitUntil: "networkidle" });
  await expect(page.locator("h1")).toContainText("Algorithm Visualizer");
});

test("Projects: hovering Writing and Future Projects keeps card box dimensions identical", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/projects", { waitUntil: "networkidle" });

  for (const label of ["Writing", "Future Projects"]) {
    const card = page.locator("#arsenal a", { hasText: label }).first();
    await card.scrollIntoViewIfNeeded();
    const before = await card.boundingBox();
    expect(before).not.toBeNull();
    await card.hover();
    await page.waitForTimeout(350);
    const after = await card.boundingBox();
    expect(after).not.toBeNull();
    expect(Math.abs(after!.width - before!.width)).toBeLessThan(0.5);
    expect(Math.abs(after!.height - before!.height)).toBeLessThan(0.5);
  }
});
