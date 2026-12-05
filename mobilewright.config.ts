import { defineConfig } from 'mobilewright';

export default defineConfig({
  testDir: './tests',
  projects: [
    { name: 'Android', use: { platform: 'android' } },
    { name: 'iOS', use: { platform: 'ios' } },
  ],
  reporter: [['html', { open: 'never' }]],
});
