export const SITE_ORIGIN = 'https://keylaunch.lanrenwen.com';
export const APP_VERSION = '1.4.1';
export const APP_BUILD = '47';
export const DMG_URL = `https://github.com/LanrenwenStudio/homebrew-apps/releases/download/key-launch-v${APP_VERSION}/key-launch-${APP_VERSION}.dmg`;
export const APP_STORE_URL = 'https://apps.apple.com/app/keylaunch/id6759540480';
export const RELEASES_URL = 'https://github.com/LanrenwenStudio/homebrew-apps/releases';

export const LOCALES = [
  {
    code: 'zh-Hans',
    slug: '',
    path: '/',
    hreflang: 'zh-Hans',
    ogLocale: 'zh_CN',
    label: '简体中文',
    ogImage: '/og-image.png',
    ogImageAlt: 'KeyLaunch 键启 - macOS 快捷键启动器界面预览',
  },
  {
    code: 'zh-Hant',
    slug: 'zh-hant',
    path: '/zh-hant/',
    hreflang: 'zh-Hant',
    ogLocale: 'zh_TW',
    label: '繁體中文',
    ogImage: '/og-image.png',
    ogImageAlt: 'KeyLaunch 鍵啟 - macOS 快捷鍵啟動器介面預覽',
  },
  {
    code: 'en',
    slug: 'en',
    path: '/en/',
    hreflang: 'en',
    ogLocale: 'en_US',
    label: 'English',
    ogImage: '/og-image-en.png',
    ogImageAlt: 'KeyLaunch Mac App Launcher for macOS interface preview',
  },
  {
    code: 'ja',
    slug: 'ja',
    path: '/ja/',
    hreflang: 'ja',
    ogLocale: 'ja_JP',
    label: '日本語',
    ogImage: '/og-image-en.png',
    ogImageAlt: 'KeyLaunch macOS キーボードランチャー インターフェースプレビュー',
  },
  {
    code: 'ko',
    slug: 'ko',
    path: '/ko/',
    hreflang: 'ko',
    ogLocale: 'ko_KR',
    label: '한국어',
    ogImage: '/og-image-en.png',
    ogImageAlt: 'KeyLaunch macOS 키보드 런처 인터페이스 미리보기',
  },
];

export function getLocaleConfig(code) {
  return LOCALES.find((item) => item.code === code) || LOCALES[0];
}

export function canonicalUrl(path = '/') {
  const normalized = path.endsWith('/') ? path : `${path}/`;
  return new URL(normalized, SITE_ORIGIN).toString();
}
