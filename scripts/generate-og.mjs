import { access, writeFile } from 'node:fs/promises';
import { constants, existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const studioRoot = resolve(__dirname, '../..');
const homebrewAppsRoot = resolve(__dirname, '..');

// Helper to convert images to Base64 data URLs
function getB64(filePath) {
  let abs = resolve(homebrewAppsRoot, filePath);
  if (!existsSync(abs)) {
    abs = resolve(studioRoot, filePath);
  }
  if (!existsSync(abs)) {
    console.warn(`[OG Generator] Asset not found: ${filePath}`);
    return '';
  }
  const buf = readFileSync(abs);
  const mime = filePath.endsWith('.png') ? 'image/png' : 'image/webp';
  return `data:${mime};base64,${buf.toString('base64')}`;
}

const mascotB64 = getB64('logo-cutout.png');

// Ultra-clean Minimalist Poster Design (No clutter, pure branding & attitude)
const htmlTemplate = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <style>
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    html, body {
      width: 1200px;
      height: 630px;
      overflow: hidden;
      font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Serif SC", serif;
      background: #091c36;
      color: #F8F9FA;
      -webkit-font-smoothing: antialiased;
    }

    .canvas {
      position: relative;
      width: 1200px;
      height: 630px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 68px 84px;
      background: radial-gradient(circle 950px at 75% 50%, #1e599e 0%, #144075 45%, #091c36 100%);
      box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12);
    }

    /* Ambient Warm Gold & Electric Blue Glows */
    .glow-gold {
      position: absolute;
      width: 580px;
      height: 580px;
      right: 60px;
      top: 30px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(246, 200, 122, 0.24) 0%, rgba(217, 119, 36, 0.12) 50%, transparent 72%);
      filter: blur(52px);
      pointer-events: none;
    }

    .glow-blue {
      position: absolute;
      width: 640px;
      height: 640px;
      left: -120px;
      top: -160px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(59, 130, 246, 0.22) 0%, transparent 68%);
      filter: blur(64px);
      pointer-events: none;
    }

    /* Subtle Paper Texture Noise Overlay */
    .texture-grid {
      position: absolute;
      inset: 0;
      background-image: 
        linear-gradient(rgba(255, 255, 255, 0.035) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.035) 1px, transparent 1px);
      background-size: 40px 40px;
      pointer-events: none;
    }

    /* Outer Border Frame */
    .inner-frame {
      position: absolute;
      inset: 22px;
      border: 1px solid rgba(255, 255, 255, 0.09);
      border-radius: 24px;
      pointer-events: none;
    }

    /* Left Content Column */
    .left-column {
      position: relative;
      z-index: 2;
      width: 600px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      height: 100%;
    }

    /* Top Kicker Badge */
    .kicker-row {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      align-self: flex-start;
      padding: 7px 16px;
      border-radius: 9999px;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.16);
      backdrop-filter: blur(14px);
    }
    .kicker-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #F6C87A;
      box-shadow: 0 0 10px #F6C87A;
    }
    .kicker-text {
      font-size: 13.5px;
      font-weight: 700;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: #F8F9FA;
    }
    .kicker-sep {
      color: rgba(255, 255, 255, 0.35);
      font-size: 12px;
    }
    .kicker-sub {
      font-size: 13px;
      font-weight: 500;
      color: #F6C87A;
      letter-spacing: 0.06em;
    }

    /* Main Branding Block */
    .headline-block {
      margin-top: auto;
      margin-bottom: auto;
      padding-top: 18px;
      padding-bottom: 24px;
    }

    .main-title-row {
      display: flex;
      align-items: baseline;
      gap: 20px;
      margin-bottom: 22px;
    }

    .main-title {
      font-size: 88px;
      font-weight: 900;
      letter-spacing: -0.04em;
      line-height: 1;
      background: linear-gradient(180deg, #FFFFFF 15%, #F6E2BC 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      text-shadow: 0 16px 48px rgba(0, 0, 0, 0.45);
    }

    .english-title {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      font-size: 20px;
      font-weight: 700;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: rgba(246, 200, 122, 0.85);
    }

    .tagline {
      font-size: 28px;
      font-weight: 600;
      line-height: 1.55;
      letter-spacing: -0.01em;
      color: #F5EADB;
      text-shadow: 0 2px 10px rgba(0, 0, 0, 0.35);
    }
    .tagline-sub {
      color: #F6C87A;
    }

    /* Bottom Status Bar */
    .meta-bar {
      display: flex;
      align-items: center;
      gap: 18px;
      font-size: 14px;
      color: rgba(245, 234, 219, 0.75);
      letter-spacing: 0.03em;
    }

    .domain-tag {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 14px;
      font-weight: 700;
      color: #FFFFFF;
      background: rgba(246, 200, 122, 0.16);
      border: 1px solid rgba(246, 200, 122, 0.4);
      padding: 5px 12px;
      border-radius: 8px;
      letter-spacing: 0.06em;
    }

    .features-pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: rgba(245, 234, 219, 0.85);
      font-size: 13.5px;
      font-weight: 500;
    }
    .features-pill span {
      opacity: 0.4;
    }

    /* Right Mascot Stage (Uncluttered, Heroic Presence) */
    .right-stage {
      position: relative;
      z-index: 2;
      width: 440px;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .mascot-container {
      position: relative;
      width: 450px;
      height: 450px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .mascot-img {
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
      filter: drop-shadow(0 24px 48px rgba(0, 0, 0, 0.5));
    }

    .badge-pill-float {
      position: absolute;
      top: 15px;
      right: 0px;
      background: rgba(12, 32, 60, 0.92);
      border: 1px solid rgba(246, 200, 122, 0.55);
      color: #F6C87A;
      font-size: 13.5px;
      font-weight: 700;
      padding: 8px 16px;
      border-radius: 9999px;
      backdrop-filter: blur(16px);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
      display: flex;
      align-items: center;
      gap: 7px;
    }
  </style>
</head>
<body>
  <div class="canvas">
    <div class="glow-gold"></div>
    <div class="glow-blue"></div>
    <div class="texture-grid"></div>
    <div class="inner-frame"></div>

    <!-- Left Content Column -->
    <div class="left-column">
      <div class="kicker-row">
        <span class="kicker-dot"></span>
        <span class="kicker-text">Kevin · 独立软件工坊</span>
        <span class="kicker-sep">/</span>
        <span class="kicker-sub">Lanrenwen Studio</span>
      </div>

      <div class="headline-block">
        <div class="main-title-row">
          <h1 class="main-title">烂人文</h1>
          <span class="english-title">LANRENWEN.COM</span>
        </div>
        <p class="tagline">
          写一点好用的东西。<br>
          <span class="tagline-sub">其余时间在喝咖啡。</span>
        </p>
      </div>

      <!-- Bottom Status Bar -->
      <div class="meta-bar">
        <span class="domain-tag">lanrenwen.com</span>
        <div class="features-pill">
          macOS 原生工具 <span>·</span> 浏览器扩展
        </div>
      </div>
    </div>

    <!-- Right Mascot Showcase -->
    <div class="right-stage">
      <div class="mascot-container">
        <img src="${mascotB64}" class="mascot-img" alt="烂人文吉祥物">
        <div class="badge-pill-float">
          <span>☕️</span>
          <span>咖啡充能中</span>
        </div>
      </div>
    </div>
  </div>
</body>
</html>
`;

export async function generateOgImage() {
  console.log('[OG Generator] Generating Clean Minimalist 1200x630 OG image...');
  
  // Find Chrome/Chromium on system
  const chromePaths = [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
  ];
  let executablePath;
  for (const p of chromePaths) {
    try {
      await access(p, constants.X_OK);
      executablePath = p;
      break;
    } catch {}
  }
  if (!executablePath) {
    throw new Error('Chrome executable not found on host. Set CHROME_PATH or install Chrome.');
  }

  // Import puppeteer-core from local node_modules
  const puppeteerPath = resolve(studioRoot, 'x-to-eagle/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js');
  const { default: puppeteer } = await import(puppeteerPath);

  const browser = await puppeteer.launch({
    executablePath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--font-render-hinting=none'],
  });

  try {
    const page = await browser.newPage();
    // 2x Retina rendering for pixel-perfect clarity
    await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 2 });
    await page.setContent(htmlTemplate, { waitUntil: 'networkidle0' });
    await page.evaluate(() => document.fonts.ready);

    const outPathAssets = resolve(homebrewAppsRoot, 'assets/og.png');
    const outPathPublic = resolve(homebrewAppsRoot, 'public/og.png');
    const outPathRoot = resolve(studioRoot, 'og.png');

    const screenshotBuf = await page.screenshot({
      type: 'png',
      omitBackground: false,
    });

    await writeFile(outPathAssets, screenshotBuf);
    await writeFile(outPathPublic, screenshotBuf);
    await writeFile(outPathRoot, screenshotBuf);

    console.log(`✓ Generated Clean Minimalist OG image successfully:`);
    console.log(`  - ${outPathAssets}`);
    console.log(`  - ${outPathPublic}`);
    console.log(`  - ${outPathRoot}`);
    return { success: true };
  } finally {
    await browser.close();
  }
}

// Direct CLI execution
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  generateOgImage().catch((err) => {
    console.error('Failed to generate OG image:', err);
    process.exit(1);
  });
}
