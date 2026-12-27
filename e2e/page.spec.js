import { test, expect } from '@playwright/test';
import fs from 'node:fs';
const read = f => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const V = JSON.parse(read('package.json')).version;

test.beforeEach(async ({ page }) => {
  page.on('pageerror', e => { throw e; });
  page.on('request', r => { const h = new URL(r.url()); if (h.protocol.startsWith('http') && h.hostname !== '127.0.0.1') throw new Error('連到外面：' + r.url()); });
});
const fits = async page => expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);

test('版本號四處一致', async ({ page }) => {
  expect(JSON.parse(read('site/version.json')).version).toBe(V);
  expect(read('site/app.js')).toContain(`VERSION = '${V}'`);
  expect([...read('site/index.html').matchAll(/\?v=([\d.]+)/g)].map(m => m[1])).toEqual(Array(6).fill(V));
  await page.goto('./'); await expect(page.locator('#ver')).toHaveText('v' + V);
});

test('首頁：範例能用，也能換版本', async ({ page }) => {
  await page.goto('./'); await expect(page.locator('#menu li')).toHaveCount(15); await fits(page);
  const app = page.frameLocator('#heroapp');
  await app.locator('#draw').click(); await expect(app.locator('#dish')).not.toHaveText('按下面的按鈕');
  await page.getByRole('button', { name: '第 3 版' }).click();
  await expect(app.locator('#list li')).toHaveCount(8);
});

for (const L of ['zh', 'en']) test('十五課都打得開、不會超出畫面：' + L, async ({ page }) => {
  await page.addInitScript(l => { try { localStorage.setItem('vibe101-lang', JSON.stringify(l)); } catch {} }, L);
  for (let n = 1; n <= 15; n++) {
    await page.goto('./#lesson-' + n); await expect(page.locator('#v-lesson h1')).toBeVisible(); await fits(page);
    const wide = await page.evaluate(() => [...document.querySelectorAll('#v-lesson *')].filter(e => e.getBoundingClientRect().right > innerWidth + 1).map(e => e.className || e.tagName));
    expect(wide, `第 ${n} 課`).toEqual([]);
  }
});

test('從第 1 課走到第 2 課，首頁會打勾', async ({ page }) => {
  await page.goto('./#lesson-1'); await page.locator('[data-done]').click();
  await expect(page.locator('#v-lesson h1')).toHaveText('檔案、資料夾和路徑');
  await page.goto('./#home'); await expect(page.locator('[data-tick="1"]')).toHaveAttribute('aria-pressed', 'true');
  await page.reload(); await expect(page.locator('#start')).toHaveText('繼續第 2 課');
});

test('名詞可以點開，也能到名詞表', async ({ page }) => {
  await page.goto('./#lesson-1'); await page.locator('.term').first().click();
  await expect(page.locator('#pop')).toBeVisible(); await expect(page.locator('#pt')).toHaveText('程式');
  await page.getByRole('link', { name: '到名詞表' }).click();
  await expect(page.locator('#term-program')).toBeInViewport();
});

test('選 Claude 之後，後面的課也顯示 Claude', async ({ page }) => {
  await page.goto('./#lesson-4'); await page.locator('[data-pick="tool:claude"]').click();
  await page.goto('./#lesson-8'); await expect(page.locator('[data-pane=claude]').first()).toBeVisible(); await expect(page.locator('[data-pane=gpt]').first()).toBeHidden();
});

test('名詞表搜尋', async ({ page }) => {
  await page.goto('./#terms'); await fits(page); await page.locator('#q').fill('repo');
  await expect(page.locator('#glossary dt').first()).toContainText('儲存庫');
});

test('程式碼變成檔案', async ({ page }) => {
  await page.goto('./#tool'); await fits(page);
  await page.locator('#codebox').fill('```html\n' + read('site/examples/v1.html') + '```');
  await page.locator('#run').click();
  const f = page.frameLocator('#tryframe'); await f.locator('#draw').click(); await expect(f.locator('#dish')).not.toHaveText('按下面的按鈕');
  const [d] = await Promise.all([page.waitForEvent('download'), page.locator('#dl').click()]);
  expect(d.suggestedFilename()).toBe('index.html'); expect(fs.readFileSync(await d.path(), 'utf8')).toMatch(/^<!DOCTYPE html>[\s\S]*<\/html>$/);
});

test('範例：第 2 版有 bug，第 3 版修好，第 4 版會記得', async ({ page }) => {
  const empty = async v => { await page.goto(`./examples/v${v}.html`); while (await page.locator('#list button').count()) await page.locator('#list button').first().click(); };
  await empty(2); await page.locator('#draw').click(); await expect(page.locator('#dish')).toHaveText('undefined');
  await empty(3); await expect(page.locator('#draw')).toBeDisabled(); await expect(page.locator('#dish')).toContainText('清單是空的');
  await page.goto('./examples/v4.html'); await page.locator('#name').fill('牛排'); await page.locator('#add button').click(); await page.reload();
  await expect(page.locator('#list')).toContainText('牛排');
});

test('有新版本時自動換', async ({ page }) => {
  let hits = 0; await page.route('**/version.json*', r => { hits++; r.fulfill({ json: { version: '9.9.9' } }); });
  await page.goto('./'); await expect(page).toHaveURL(/v=9\.9\.9/); await expect(page.locator('#newver')).toBeVisible(); expect(hits).toBeLessThanOrEqual(4);
});

test('深色模式文字看得清楚', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' }); await page.goto('./#lesson-8');
  const c = await page.evaluate(() => { const s = getComputedStyle(document.body); return [s.color, s.backgroundColor]; });
  expect(c).toEqual(['rgb(248, 235, 226)', 'rgb(27, 17, 14)']);
});

test('切換英文：全部變英文，重新整理後記得，也能切回來', async ({ page }) => {
  await page.goto('./'); await expect(page.locator('html')).toHaveAttribute('lang', 'zh-Hant');
  await page.locator('#lang').click(); await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.frameLocator('#heroapp').locator('#draw')).toHaveText('Pick one');
  await page.reload(); await expect(page.locator('#ver')).toHaveText('v' + V); await fits(page);
  for (const h of ['home', 'terms', 'tool', 'sources', ...Array.from({ length: 15 }, (_, i) => 'lesson-' + (i + 1))]) {
    await page.goto('./#' + h); await fits(page);
    const text = (await page.locator('body').innerText()).replace('中文', '');
    expect(text.match(/[\u4e00-\u9fff]+/), h).toBeNull();
  }
  await page.locator('#lang').click(); await expect(page.locator('#v-lesson h1')).toHaveText('下一個作品，和工程師對話');
});

test.describe('英文裝置', () => {
  test.use({ locale: 'en-US' });
  test('第一次打開就是英文', async ({ page }) => { await page.goto('./'); await expect(page.locator('html')).toHaveAttribute('lang', 'en'); await expect(page.locator('#start')).toHaveText('Start with lesson 1'); });
});
