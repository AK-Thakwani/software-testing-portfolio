const base = require('@playwright/test');

module.exports = base.test.extend({
  customPage: async ({ page }, use) => {
    await use(page);
  },
});
