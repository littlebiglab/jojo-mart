import { test as base, expect } from '@playwright/test';

const test = base.extend({
  page: async ({ context, baseURL }, use) => {
    const violations = [];
    const errors = [];
    await context.route('**/*', route => {
      if (new URL(route.request().url()).origin === baseURL) return route.continue();
      violations.push(route.request().url());
      return route.abort();
    });
    await context.routeWebSocket('**/*', socket => {
      violations.push(socket.url());
      socket.close();
    });
    await context.addInitScript(() => {
      window.spoken = [];
      window.SpeechSynthesisUtterance = class {
        constructor(text) { this.text = text; }
      };
      Object.defineProperty(window, 'speechSynthesis', { value: {
        cancel() {},
        getVoices: () => [],
        speak: utterance => window.spoken.push({
          text: utterance.text, rate: utterance.rate, lang: utterance.lang,
        }),
      } });
    });
    const page = await context.newPage();
    page.on('popup', popup => {
      violations.push('Unexpected popup: ' + popup.url());
      void popup.close();
    });
    page.on('pageerror', error => errors.push(error.message));
    await use(page);
    expect(violations).toEqual([]);
    expect(errors).toEqual([]);
  },
});

const apple = '0001';
const scan = async (page, code, count = 1) => {
  for (let n = 0; n < count; n++) {
    await page.locator('#scan').fill(code);
    await page.locator('#scan').press('Enter');
  }
};
const settings = async page => {
  await page.locator('#adminOpen').click();
  await page.locator('#adminMore').click();
};
const cash = async (page, count = 5) => {
  await scan(page, apple, count);
  await page.locator('#pay').click();
  await page.locator('#memberNo').click();
  await page.locator('#noBag').click();
  await page.locator('#cash').click();
};
const note = (page, amount) => page.getByRole('button', { name: 'Add ' + amount + ' dollars', exact: true });
const sayLast = page => page.evaluate(() => window.spoken.at(-1));

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#sheetStatus')).toContainText('4 products');
});

test('category first, row sequence, search, image and fallback, and tap return', async ({ page }) => {
  await page.route('**/fixtures/products.csv', async route => {
    const response = await route.fetch();
    const lines = (await response.text()).trimEnd().split(/\r?\n/);
    await route.fulfill({ response, body: lines.map((line, index) =>
      line + ',' + (index === 0 ? 'Sort Order' : String(100 - index))
    ).join('\n') });
  });
  await settings(page);
  await page.locator('#sync').click();
  await expect(page.locator('#syncStatus')).toContainText('4 products');
  await page.locator('#adminClose').click();
  await expect(page.locator('.category-card')).toHaveCount(1);
  await expect(page.locator('#search')).toBeHidden();
  await page.locator('.category-card').click();
  await expect(page.locator('.tile > span:not(.fallback):not(.zh)')).toHaveText([
    'Test Apple', 'Test Grapes', 'Test Watermelon', 'Test Pear',
  ]);
  await expect.poll(() => page.locator('.tile').first().locator('img').evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
  await expect(page.getByRole('button', { name: /Test Pear/ }).locator('.fallback')).toHaveText('🍐');
  await page.locator('#search').fill('测试苹果');
  await expect(page.locator('.tile')).toHaveCount(1);
  await page.locator('.tile').click();
  await expect(page.locator('.tile-added')).toHaveCount(1);
  await expect(page.locator('#count')).toHaveText('1');
  await expect(page.locator('.category-card')).toBeVisible();
});

test('leading-zero scanner, unknown barcode, quantity, total and clear', async ({ page }) => {
  await scan(page, '1');
  await expect(page.locator('#notice')).toContainText('Unknown barcode');
  await scan(page, apple);
  await scan(page, '0002');
  const line = page.locator('.line').first();
  await line.getByRole('button', { name: '+', exact: true }).click();
  await expect(page.locator('#count')).toHaveText('3');
  await expect(page.locator('#total')).toHaveText('$4.35');
  await line.getByRole('button', { name: '−', exact: true }).click();
  await expect(page.locator('#total')).toHaveText('$3.35');
  await page.locator('#reset').click();
  await expect(page.locator('#count')).toHaveText('0');
  await expect(page.locator('#pay')).toBeDisabled();
});

test('unrestricted Admin, both languages, photo mode, settings persistence and offline catalog cache', async ({ page }) => {
  await page.locator('#adminOpen').click();
  await page.locator('#langZh').click();
  await page.locator('#voicePreview').click();
  expect(await sayLast(page)).toMatchObject({ text: /欢迎/, rate: 1, lang: 'zh-CN' });
  await page.locator('#adminMore').click();
  await page.locator('#imageMode').selectOption('emoji');
  await page.locator('#cartMath').check();
  await page.locator('#cashVisual').uncheck();
  await page.locator('#mathRange').selectOption('20');
  await page.locator('#changePractice').check();
  await page.route('**/fixtures/*.csv', route => route.fulfill({ status: 503, body: 'Synthetic outage' }));
  await page.reload();
  await expect(page.locator('#sheetStatus')).toContainText('Sync failed');
  await page.locator('.category-card').click();
  await expect(page.locator('.tile .fallback')).toHaveCount(4);
  await page.locator('#adminOpen').click();
  await expect(page.locator('#langZh')).toHaveAttribute('aria-pressed', 'true');
  await page.locator('#langEn').click();
  await page.locator('#voicePreview').click();
  expect(await sayLast(page)).toMatchObject({ text: /Welcome/, rate: 1, lang: 'en-SG' });
  await page.locator('#adminMore').click();
  await expect(page.locator('#imageMode')).toHaveValue('emoji');
  await expect(page.locator('#cartMath')).toBeChecked();
  await expect(page.locator('#cashVisual')).not.toBeChecked();
  await expect(page.locator('#mathRange')).toHaveValue('20');
  await expect(page.locator('#changePractice')).toBeChecked();
});

test('optional equation preferences and learning ranges', async ({ page }) => {
  await scan(page, apple);
  await expect(page.locator('#mathCart')).toBeHidden();
  expect(await sayLast(page)).toMatchObject({ text: /Test Apple/, rate: 1 });
  await settings(page);
  await expect(page.locator('#mathRange option')).toHaveText(['Within 5 · 5 以内', 'Within 10 · 10 以内', 'Within 20 · 20 以内']);
  for (const range of ['5', '10', '20']) {
    await page.locator('#mathRange').selectOption(range);
    await expect(page.locator('#mathRange')).toHaveValue(range);
  }
  await page.locator('#cartMath').check();
  await page.locator('#adminClose').click();
  await scan(page, apple);
  await expect(page.locator('#mathCart')).toHaveText('1 + 1 = 2');
  expect(await sayLast(page)).toMatchObject({ text: /Test Apple/, rate: 1 });
  await settings(page);
  await page.locator('#cartMath').uncheck();
  await page.locator('#cartVoice').check();
  await page.locator('#adminClose').click();
  await scan(page, apple);
  await expect(page.locator('#mathCart')).toBeHidden();
  expect(await sayLast(page)).toMatchObject({ text: '2 plus 1 equals 3', rate: 0.75 });
});

for (const mandarin of [false, true]) {
  test(`cash learning hides shortfall and slows all exercise narration (${mandarin ? 'Mandarin' : 'English'})`, async ({ page }, info) => {
    if (mandarin) {
      await page.locator('#adminOpen').click();
      await page.locator('#langZh').click();
      await page.locator('#adminClose').click();
    }
    const lang = mandarin ? 'zh-CN' : 'en-SG';
    await settings(page);
    await page.locator('#cartVoice').check();
    await page.locator('#changePractice').check();
    await page.locator('#adminClose').click();
    await scan(page, apple);
    expect(await sayLast(page)).toMatchObject({ rate: 0.75, lang, text: mandarin ? /0加1等于1/ : /0 plus 1 equals 1/ });
    await cash(page, 4);
    expect(await sayLast(page)).toMatchObject({ rate: 0.75, lang, text: mandarin ? /凑出5/ : /make 5 dollars/ });
    await note(page, 2).click();
    expect(await sayLast(page)).toMatchObject({ rate: 0.75, lang, text: mandarin ? /2新币/ : /2 dollars/ });
    await expect(page.locator('#due')).toHaveText('$5.00');
    await expect(page.locator('#cashSum')).toHaveText('$2.00');
    await expect(page.getByText(/\$3\.00/)).toBeHidden();
    await expect(page.locator('#cashBalance')).toBeEmpty();
    expect((await sayLast(page)).text).not.toMatch(/\b3\b|三/);
    if (!mandarin) await page.screenshot({ path: info.outputPath('cash-learning.png') });
    await expect(page.locator('#cashConfirm')).toBeDisabled();
    await expect(page.locator('#cashDots .dot')).toHaveCount(5);
    await expect(page.locator('#cashDots')).toHaveText('');
    await note(page, 1).click();
    await expect(page.locator('#cashFormula')).toHaveText('2 + 1 = 3');
    expect(await sayLast(page)).toMatchObject({ rate: 0.75, lang, text: mandarin ? /2加1等于3/ : /2 plus 1 equals 3/ });
    await page.locator('#cashUndo').click();
    await expect(page.locator('#cashSum')).toHaveText('$2.00');
    await page.locator('#cashClear').click();
    await expect(page.locator('#cashSum')).toHaveText('$0.00');
    await note(page, 5).click();
    await page.locator('#cashConfirm').click();
    await expect(page.locator('#receipt')).toContainText('Change 找零: $0.00');
    await page.locator('#next').click();
    await expect(page.locator('#count')).toHaveText('0');
    await cash(page);
    await note(page, 2).click();
    await note(page, 5).click();
    expect(await sayLast(page)).toMatchObject({ rate: 0.75, lang });
    await page.locator('#changeAdd').click();
    expect(await sayLast(page)).toMatchObject({ rate: 0.75, lang, text: mandarin ? /已退回1/ : /1 dollars back/ });
  });
}

test('change practice and ordinary cash balance', async ({ page }) => {
  await settings(page);
  await page.locator('#changePractice').check();
  await page.locator('#adminClose').click();
  await cash(page);
  await note(page, 2).click();
  await note(page, 5).click();
  await expect(page.locator('#changeDots .dot')).toHaveCount(2);
  await page.locator('#changeAdd').click();
  expect(await sayLast(page)).toMatchObject({ rate: 0.75, text: '1 dollars back' });
  await page.locator('#changeUndo').click();
  await page.locator('#changeAdd').click();
  await page.locator('#changeAdd').click();
  await page.locator('#cashConfirm').click();
  await expect(page.locator('#receipt')).toContainText('Change 找零: $2.00');
  await page.locator('#next').click();
  await settings(page);
  await page.locator('#mathRange').selectOption('5');
  await page.locator('#adminClose').click();
  await cash(page, 6);
  await expect(page.locator('#cashManual')).toBeVisible();
  await page.locator('#received').fill('3');
  await expect(page.locator('#cashBalance')).toHaveText('$3.00');
  await expect(page.locator('#cashConfirm')).toBeDisabled();
  await page.locator('#received').fill('8.50');
  await page.locator('#cashConfirm').click();
  await expect(page.locator('#receipt')).toContainText('Change 找零: $2.50');
});

test('membership keypad, leading zero, empty validation, navigation, bag, payment switch and receipt', async ({ page }, info) => {
  await scan(page, apple);
  await page.locator('#pay').click();
  await page.locator('#memberYes').click();
  const keypad = page.locator('#memberKeys');
  await keypad.getByRole('button', { name: '0', exact: true }).click();
  expect(await sayLast(page)).toMatchObject({ text: '0', rate: 1, lang: 'en-SG' });
  await page.keyboard.press('2');
  await expect(page.locator('#memberNumber')).toHaveText('02');
  await page.keyboard.press('Backspace');
  await page.keyboard.press('Backspace');
  await page.keyboard.press('Enter');
  await expect(page.locator('#memberHint')).toContainText('Enter at least one digit');
  await expect(page.locator('#memberSuccess')).toBeHidden();
  await page.screenshot({ path: info.outputPath('membership-validation.png') });
  await page.keyboard.press('0');
  await page.keyboard.press('2');
  await expect(page.locator('#memberHint')).toBeHidden();
  await expect(page.locator('#memberNumber')).toHaveText('02');
  await page.locator('#memberEnter').click();
  await expect(page.locator('#memberSuccess')).toBeVisible();
  await expect(page.locator('#noBag')).toContainText('🌍');
  await page.locator('#yesBag').click();
  await expect(page.locator('#due')).toHaveText('$2.00');
  await page.locator('#back').click();
  await expect(page.locator('#yesBag')).toBeVisible();
  await page.locator('#yesBag').click();
  await page.locator('#cash').click();
  await page.locator('#otherMethod').click();
  await page.locator('#card').click();
  await page.locator('#tap').click();
  await expect(page.locator('#receipt')).toContainText('Membership 会员: Added');
  await expect(page.locator('#receipt')).toContainText('Plastic bag 塑料袋');
  await expect(page.locator('#receipt')).toContainText('Paid 实付: $2.00');
  await page.locator('#next').click();
  await expect(page.locator('#cart')).toContainText('Your cart is empty');
});

test('landscape panel containment, count contrast, and payment icons', async ({ page }) => {
  await page.locator('.category-card .category-en').evaluate(label => {
    label.textContent = 'A long bilingual category title '.repeat(6);
  });
  const cardsFit = await page.locator('.category-card').evaluateAll(cards => cards.every(card => {
    const box = card.getBoundingClientRect();
    return [...card.children].every(child => {
      const bounds = child.getBoundingClientRect();
      return bounds.left >= box.left && bounds.right <= box.right && bounds.bottom <= box.bottom;
    });
  }));
  expect(cardsFit).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  const panels = await page.locator('#shop > section').evaluateAll(nodes => nodes.map(node => node.getBoundingClientRect().toJSON()));
  expect(panels[0].right).toBeLessThan(panels[1].left);
  await expect(page.locator('.item-count')).toHaveCSS('background-color', 'rgb(227, 239, 251)');
  await scan(page, apple);
  await page.locator('#pay').click();
  await page.locator('#memberNo').click();
  await page.locator('#noBag').click();
  for (const icon of await page.locator('#methods .payment-icon').all()) {
    await expect(icon).toBeVisible();
    expect(parseFloat(await icon.evaluate(el => getComputedStyle(el).fontSize))).toBeGreaterThanOrEqual(62);
  }
});

test('single digit is sufficient and invalid input keeps membership entry open', async ({ page }) => {
  await scan(page, apple);
  await page.locator('#pay').click();
  await page.locator('#memberYes').click();
  await page.keyboard.press('a');
  await page.locator('#memberEnter').click();
  await expect(page.locator('#memberEntry')).toBeVisible();
  await expect(page.locator('#memberHint')).toBeVisible();
  await expect(page.locator('#memberNumber')).toHaveText('—');
  await page.locator('#memberKeys').getByRole('button', { name: '0', exact: true }).click();
  await page.locator('#memberEnter').click();
  await expect(page.locator('#memberSuccess')).toBeVisible();
  await expect(page.locator('#memberNumber')).toHaveText('—');
});

test('catalog names keep British English spelling through rendering', async ({ page }) => {
  await page.route('**/fixtures/products.csv', route => route.fulfill({
    contentType: 'text/csv; charset=utf-8',
    body: [
      'Barcode,English Name,Chinese Name,Category,Price (SGD),Emoji,Active',
      '0091,Red Chilli,测试红辣椒,fruit,1,🌶️,TRUE',
      '0092,Green Chilli,测试青辣椒,fruit,1,🌶️,TRUE',
    ].join('\n'),
  }));
  await page.reload();
  await expect(page.locator('#sheetStatus')).toContainText('2 products');
  await page.locator('.category-card').click();
  await expect(page.locator('.tile > span:not(.fallback):not(.zh)')).toHaveText(['Red Chilli', 'Green Chilli']);
});
