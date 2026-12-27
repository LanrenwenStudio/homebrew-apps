# homebrew-apps

Homebrew tap, studio showcase, and product websites for Lanrenwen Studio apps and browser extensions.

🌐 **Official Site**: [https://lanrenwen.com](https://lanrenwen.com)

## Install via Homebrew

```bash
# Add Lanrenwen Studio apps tap
brew tap LanrenwenStudio/apps

# Install macOS Casks
brew install --cask LanrenwenStudio/apps/key-launch
brew install --cask LanrenwenStudio/apps/pause-loop
```

If macOS blocks an app on first launch, remove its quarantine attribute:

```bash
xattr -dr com.apple.quarantine /Applications/KeyLaunch.app
xattr -dr com.apple.quarantine /Applications/PauseLoop.app
```

## Included casks

- `key-launch`
- `pause-loop`
## Showcase Apps & OG Image

主站展示的软件清单与社交分享大图（OG Image）已实现统一配置化驱动：
- 配置文件：`src/data/works.json`（定义展示的应用名称、分类、官网 URL、图标路径与短描述）。
- 前台页面自动同步：修改 `works.json` 后，首页作品货架与卡片自动更新。
- 重新生成 OG 大图（1200x630 Retina）：修改软件清单后，运行 `npm run og:generate`，即可全自动重新渲染并替换 `assets/og.png` 与 `public/og.png`。


## Product websites

- `sites/keylaunch` → `keylaunch.lanrenwen.com`
- `sites/clipbar` → `clipbar.lanrenwen.com`

Each site is built and deployed locally after explicit user authorization; Git pushes do not deploy it and GitHub Actions remain disabled. Use the project deploy script: the original build runs before `cd cloudflare && cf deploy`. Each site's `cloudflare/` contains cf and Wrangler dependencies, `cloudflare.config.ts` (Worker name, domains, and asset routing), and internal bundler `wrangler.config.ts` (whose `assetsDirectory` points to prebuilt output). Active targets in this repo are `lanrenwen-site` (root), `keylaunch-site`, and `clipbar-site`. Official domains were migrated to Workers on 2026-10-07; old Pages projects remain for rollback only and receive no new deployments. Use cf exclusively; Wrangler is only an internal bundler. Configuration changes alone do not prove a successful production cutover.
