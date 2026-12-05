import { test, expect } from '@mobilewright/test';

test('launches Settings', async ({ device, screen, platform }, testInfo) => {
  const beforeScreenshot = await screen.screenshot();
  await testInfo.attach('before-launch', {
    body: beforeScreenshot,
    contentType: 'image/png',
  });

  if (platform === 'ios') {
    await device.launchApp('com.apple.Preferences');
    await expect(screen.getByText('General')).toBeVisible();
  } else {
    await device.launchApp('com.android.settings');
    await expect(screen.getByText('Apps')).toBeVisible();
  }

  const afterScreenshot = await screen.screenshot();
  await testInfo.attach('after-launch', {
    body: afterScreenshot,
    contentType: 'image/png',
  });
});
