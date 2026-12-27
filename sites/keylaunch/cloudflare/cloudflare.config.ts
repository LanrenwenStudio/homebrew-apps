import { defineConfig } from 'cf/config';

export default defineConfig({
  accountId: '9ea8323b67eb40d7326d408c399fef70',
  worker: {
    name: 'keylaunch-site',
    compatibilityDate: '2026-10-07',
    workersDev: true,
    domains: ["keylaunch.lanrenwen.com"],
    assets: { notFoundHandling: '404-page' },
  },
});
