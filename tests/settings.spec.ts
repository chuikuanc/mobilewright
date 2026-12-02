import { test, expect } from '@mobilewright/test';

test('launches Android Settings', async ({ device, screen }, testInfo) => {
  const beforeScreenshot = await screen.screenshot();
  await testInfo.attach('before-launch', {
    body: beforeScreenshot,
    contentType: 'image/png',
  });

  await device.launchApp('com.android.settings');

  await expect(screen.getByText('Apps')).toBeVisible();

  const afterScreenshot = await screen.screenshot();
  await testInfo.attach('after-launch', {
    body: afterScreenshot,
    contentType: 'image/png',
  });
});
