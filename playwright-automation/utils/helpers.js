function waitForReadyState(page, state = 'domcontentloaded') {
  return page.waitForLoadState(state);
}

module.exports = { waitForReadyState };
