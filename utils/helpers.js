function generateBotName(prefix = 'TestBot') {
  const timestamp = Date.now();
  return `${prefix}_${timestamp}`;
}

async function waitForNetworkIdle(page) {
  await page.waitForLoadState('networkidle');
}

async function takeScreenshot(page, name) {
  await page.screenshot({ path: `test-results/screenshots/${name}.png` });
}

function createTestFile(fileName, content) {
  const fs = require('fs');
  const path = require('path');
  const testDataDir = path.join(__dirname, '../test-data');
  
  if (!fs.existsSync(testDataDir)) {
    fs.mkdirSync(testDataDir, { recursive: true });
  }

  const filePath = path.join(testDataDir, fileName);
  fs.writeFileSync(filePath, content);
  return filePath;
}

function getTestFilePath(fileName) {
  const path = require('path');
  return path.join(__dirname, '../test-data', fileName);
}

async function waitForElement(locator, timeout = 10000) {
  await locator.waitFor({ state: 'visible', timeout });
}

module.exports = { 
  generateBotName, 
  waitForNetworkIdle, 
  takeScreenshot,
  createTestFile,
  getTestFilePath,
  waitForElement
};