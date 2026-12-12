import { test, expect } from '@playwright/test';

const attachErrorListeners = (page) => {
  const consoleErrors = [];
  const pageErrors = [];
  const failedLocalRequests = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });
  page.on('pageerror', (err) => {
    pageErrors.push(String(err));
  });
  page.on('response', (res) => {
    if (res.url().startsWith('http://127.0.0.1:4173') && res.status() >= 400) {
      failedLocalRequests.push(`${res.status()} ${res.url()}`);
    }
  });
  page.on('requestfailed', (req) => {
    if (req.url().startsWith('http://127.0.0.1:4173')) {
      failedLocalRequests.push(`FAILED ${req.url()}: ${req.failure()?.errorText}`);
    }
  });

  return { consoleErrors, pageErrors, failedLocalRequests };
};

test.describe('Human Capital Exchange (HCX) — Nimbus Retail E2E Suite', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.evaluate(async () => {
      localStorage.clear();
      await document.fonts.ready;
    });
    await page.reload({ waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
  });

  test('1. Overview dashboard loads, renders KPIs & Recharts charts without console errors', async ({ page }) => {
    const errs = attachErrorListeners(page);
    await page.goto('/');

    await expect(page.getByRole('heading', { name: 'Workforce Intelligence Overview' })).toBeVisible();
    await expect(page.getByText('SYNTHETIC DEMO DATA')).toBeVisible();
    await expect(page.getByText('Total Employees')).toBeVisible();
    await expect(page.getByText('60', { exact: true }).first()).toBeVisible();

    // Verify Recharts SVGs render with non-zero size
    const charts = page.locator('svg.recharts-surface');
    await expect(charts).toHaveCount(2);
    for (let i = 0; i < 2; i++) {
      const box = await charts.nth(i).boundingBox();
      expect(box).not.toBeNull();
      expect(box.width).toBeGreaterThan(100);
      expect(box.height).toBeGreaterThan(100);
    }

    expect(errs.consoleErrors).toEqual([]);
    expect(errs.pageErrors).toEqual([]);
    expect(errs.failedLocalRequests).toEqual([]);
  });

  test('2. Employee directory displays all 60 synthetic employees and supports filtering', async ({ page }) => {
    const errs = attachErrorListeners(page);
    await page.goto('/employees');

    await expect(page.getByText('Showing 60 of 60 employees')).toBeVisible();

    // Filter for Priya Sharma
    await page.getByPlaceholder('Filter by name, ID, title, or skill...').fill('Priya Sharma');
    await expect(page.getByText('Showing 1 of 60 employees')).toBeVisible();
    await expect(page.getByText('Finance Analyst')).toBeVisible();

    // Navigate into Priya Sharma detail page & verify Evidence Timeline
    await page.getByRole('heading', { name: 'Priya Sharma' }).click();
    await expect(page).toHaveURL(/\/employees\/EMP-001/);
    await expect(page.getByText('Evidence Timeline')).toBeVisible();
    await expect(page.getByText('Participated in a previous quarterly demand forecasting project.').first()).toBeVisible();

    expect(errs.consoleErrors).toEqual([]);
    expect(errs.pageErrors).toEqual([]);
    expect(errs.failedLocalRequests).toEqual([]);
  });

  test('3. Project requirement intake extracts roles and routes to Talent Matching', async ({ page }) => {
    const errs = attachErrorListeners(page);
    await page.goto('/projects');

    await page.getByRole('button', { name: 'Load Nimbus Retail Demo Brief' }).click();
    await page.getByRole('button', { name: 'Extract Requirements' }).click();

    await expect(page.getByText('Review & Approve Extracted Spec')).toBeVisible();
    await expect(page.getByText('Extracted Roles (4)')).toBeVisible();

    // Edit project name slightly so we confirm the newly created project appears
    const nameInput = page.locator('input[type="text"]').nth(1);
    await nameInput.fill('Demand Forecasting Dashboard E2E');

    await page.getByRole('button', { name: /Approve Requirements & Run Talent Matching/i }).click();
    await expect(page).toHaveURL(/\/matching\?project=PRJ-/);
    await expect(page.getByText(/Live Staffing Outcome • Demand Forecasting Dashboard E2E/)).toBeVisible();

    expect(errs.consoleErrors).toEqual([]);
    expect(errs.pageErrors).toEqual([]);
    expect(errs.failedLocalRequests).toEqual([]);
  });

  test('4. Talent matching shows Priya Sharma hidden talent, evidence, availability gates, and approval', async ({ page }) => {
    const errs = attachErrorListeners(page);
    await page.goto('/matching');

    // Select Time-Series Forecasting Specialist role tab
    await page.getByRole('button', { name: /Time-Series Forecasting Specialist/i }).click();

    // Verify Priya Sharma appears as Hidden Talent: Yes with evidence
    await expect(page.getByRole('button', { name: 'Priya Sharma' })).toBeVisible();
    await expect(page.getByText('Hidden Talent: Yes').first()).toBeVisible();
    await expect(page.getByText(/Participated in a previous quarterly demand forecasting project\./).first()).toBeVisible();
    await expect(page.getByText('90%').first()).toBeVisible();

    // Verify Meera Deshmukh is marked ineligible due to availability constraint
    await expect(page.getByRole('button', { name: 'Meera Deshmukh' })).toBeVisible();
    await expect(page.getByText(/Availability 10% is below minimum 50% required/)).toBeVisible();

    // Human approval toggle on #1 eligible candidate (Priya Sharma)
    await page.getByRole('button', { name: 'Approve Assignment' }).first().click();
    await expect(page.getByRole('button', { name: 'Approved (Click to Revoke)' })).toBeVisible();

    expect(errs.consoleErrors).toEqual([]);
    expect(errs.pageErrors).toEqual([]);
    expect(errs.failedLocalRequests).toEqual([]);
  });

  test('5. Gap analysis & Train/Move/Hire recommendations render charts and live decisions', async ({ page }) => {
    const errs = attachErrorListeners(page);

    await page.goto('/gap-analysis');
    await expect(page.getByRole('heading', { name: 'Workforce Skill Gap Analysis' })).toBeVisible();

    const gapCharts = page.locator('.recharts-wrapper > svg.recharts-surface');
    await expect(gapCharts).toHaveCount(2);
    for (let i = 0; i < 2; i++) {
      const box = await gapCharts.nth(i).boundingBox();
      expect(box).not.toBeNull();
      expect(box.width).toBeGreaterThan(100);
      expect(box.height).toBeGreaterThan(100);
    }

    // Click Cloud Infrastructure gap row and verify drilldown updates
    await page.getByRole('cell', { name: 'Cloud Infrastructure' }).click();
    await expect(page.getByRole('heading', { name: 'Cloud Infrastructure' })).toBeVisible();

    // Recommendations & Business ROI page
    await page.goto('/recommendations');
    await expect(page.getByRole('heading', { name: /Train \/ Move \/ Hire Recommendations/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /Internal Move/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /Train \/ Upskill/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /External Hire/i })).toBeVisible();

    // Skill Intelligence & Validation Top-3 Hit Rate
    await page.goto('/skill-intelligence');
    await page.getByRole('button', { name: /Success Metrics & Validation/i }).click();
    await expect(page.getByText('Top-3 Hit Rate (Synthetic Benchmark)')).toBeVisible();
    await expect(page.getByText('100%')).toBeVisible();

    expect(errs.consoleErrors).toEqual([]);
    expect(errs.pageErrors).toEqual([]);
    expect(errs.failedLocalRequests).toEqual([]);
  });

  test('6. Employee profile editing persists across reload and Reset Demo Data restores baseline', async ({ page }) => {
    const errs = attachErrorListeners(page);
    await page.goto('/portal');

    // Switch to Kabir Malhotra (EMP-006) and confirm his inferred Statistical Modeling skill
    const switcher = page.locator('select').first();
    await switcher.selectOption('EMP-006');
    await expect(page.getByText('Inferred • Needs Confirmation')).toBeVisible();
    await page.getByRole('button', { name: 'Confirm', exact: true }).click();
    await expect(page.getByText(/Confirmed inferred skill "Statistical Modeling"/)).toBeVisible();

    // Add a new skill on Kabir's profile
    await page.getByPlaceholder('e.g. ReactJS, Data Visualization').fill('Apache Spark');
    await page.getByPlaceholder(/Built automated SKU margin forecast/i).fill('Completed Spark streaming pilot.');
    await page.getByRole('button', { name: 'Submit Evidence' }).click();
    await expect(page.getByText('Updated "Apache Spark" on your profile.')).toBeVisible();

    // Reload page and confirm localStorage persisted both changes
    await page.reload();
    await expect(page.getByText('Apache Spark', { exact: true })).toBeVisible();
    await expect(page.getByText('Inferred • Needs Confirmation')).toHaveCount(0);

    // Click Reset Demo Data and verify baseline restored
    await page.getByRole('button', { name: 'Reset Demo Data' }).click();
    await page.goto('/portal');
    await page.locator('select').first().selectOption('EMP-006');
    await expect(page.getByText('Inferred • Needs Confirmation')).toBeVisible();
    await expect(page.getByText('Apache Spark', { exact: true })).toHaveCount(0);

    expect(errs.consoleErrors).toEqual([]);
    expect(errs.pageErrors).toEqual([]);
    expect(errs.failedLocalRequests).toEqual([]);
  });

  test('7. Trust, Governance & Methodology page and 8-Step Demo Mode work cleanly', async ({ page }) => {
    const errs = attachErrorListeners(page);
    await page.goto('/');

    // Open Demo Mode modal and launch presenter dock
    await page.getByRole('button', { name: /Demo Mode \(8 Steps\)/i }).click();
    await expect(page.getByText('Nimbus Retail — 5-Minute Guided Demo (8 Steps)')).toBeVisible();
    await page.getByRole('button', { name: 'Open Overview Dashboard' }).click();
    await expect(page.getByText('Demo Step 1 / 8')).toBeVisible();

    // Advance presenter dock to Step 2
    await page.getByRole('button', { name: /Next \(2\)/i }).click();
    await expect(page).toHaveURL(/\/projects/);
    await expect(page.getByText('Demo Step 2 / 8')).toBeVisible();

    // Visit Settings / Trust & Methodology
    await page.getByRole('button', { name: /Methodology & Trust/i }).click();
    await expect(page).toHaveURL(/\/settings/);
    await expect(page.getByText('Demo Methodology & Data Sources')).toBeVisible();

    expect(errs.consoleErrors).toEqual([]);
    expect(errs.pageErrors).toEqual([]);
    expect(errs.failedLocalRequests).toEqual([]);
  });
});
