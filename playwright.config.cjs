module.exports = {
  testDir: './tests',
  timeout: 100000,
  workers: 1,
  use: {
    channel: 'chrome',
    launchOptions: { args: ['--enable-unsafe-swiftshader'] },
    viewport: { width: 844, height: 390 },
    hasTouch: true,
    isMobile: true,
  },
}
