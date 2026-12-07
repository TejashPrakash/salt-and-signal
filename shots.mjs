import { createRequire } from 'node:module';
const require = createRequire('C:/Make Fun/work/ptools/');
const { chromium } = require('playwright');

const URL = 'http://127.0.0.1:8082/';
const OUT = 'screenshots';

const browser = await chromium.launch({ executablePath: process.env.HOME + '/AppData/Local/ms-playwright/chromium-1234/chrome-win64/chrome.exe' });
const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push(String(e)));

await page.goto(URL, { waitUntil: 'networkidle' });
await page.click('#start-button');
await page.waitForTimeout(400);

const clickHotspot = async (text) => {
  const hs = page.locator('#scene-hotspots .hotspot');
  const n = await hs.count();
  for (let i = 0; i < n; i += 1) {
    const el = hs.nth(i);
    const label = await el.innerText();
    if (label.toLowerCase().includes(text.toLowerCase())) {
      await el.click();
      await page.waitForTimeout(250);
      return true;
    }
  }
  const labels = await page.locator('#scene-hotspots .hotspot').allInnerTexts();
  throw new Error('hotspot not found: ' + text + ' have: ' + JSON.stringify(labels));
};

// Shot 1: keeper's room, key + wick in the inventory
await clickHotspot('Under the Bunk');
await clickHotspot('To the Tower');
await page.click('#inventory-strip .inventory-item');
await clickHotspot('Tool Locker');
await clickHotspot('Back Down');
await page.waitForTimeout(300);
await page.screenshot({ path: `${OUT}/1-keepers-room.png` });

// Shot 2: lamp room with the lamp lit
await clickHotspot('To the Tower');
await page.click('#inventory-strip .inventory-item');
await clickHotspot('Great Lamp');
await clickHotspot('Fuel Valve');
await page.waitForTimeout(500);
await page.screenshot({ path: `${OUT}/2-lamp-room.png` });

// Shot 3: signal room, telegraph live
await clickHotspot('To Signal Room');
await clickHotspot('Battery Cabinet');
await clickHotspot('Patch Panel');
await page.waitForTimeout(300);
await page.screenshot({ path: `${OUT}/3-signal-room.png` });

console.log(JSON.stringify({ errors, inv: await page.locator('#inventory-strip').innerText(), progress: await page.locator('#progress-text').innerText() }));
await browser.close();
