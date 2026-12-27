# AGENTS.md

> 💡 **系统设定**：当用户在对话中提到“启动官网”时，默认指运行本仓库的 烂人文工作室主官网 (在仓库根目录执行 `npm run dev`，Vite 端口 `8088`)。

Welcome to **Lanrenwen Studio / homebrew-apps**. This repository serves a dual purpose:
1. **Official Website**: Cloudflare Workers static hosting target `lanrenwen-site` at [https://lanrenwen.com](https://lanrenwen.com); the legacy Pages project is retained for rollback only.
2. **Homebrew Tap Repository**: Contains Homebrew Cask definitions (`Casks/key-launch.rb`, `Casks/pause-loop.rb`) for installing Lanrenwen Studio macOS apps via `brew install --cask LanrenwenStudio/apps/<app>`.

---

## 🤖 Guidelines for AI Agents & Developers

### 1. GitHub CLI Preference (`gh`)
Always prefer using the official GitHub CLI (`gh`) for repository operations, status checks, pull requests, issue tracking, and release management:

```bash
# Check authentication status
gh auth status

# View repository details
gh repo view LanrenwenStudio/homebrew-apps

# View open issues and pull requests
gh issue list
gh pr list

# Inspect stored releases (publishing requires explicit authorization)
gh release list
```

---

## 📁 Repository Structure

### 官网展示清单锁定

`src/components/Works.jsx` 从 `src/data/works.json` 读取官网作品数据，锁定清单见 `SHOWCASE_LOCK.md`。UI 优化不得删除、重命名或改动 App 的平台、图标、描述和操作入口，除非用户明确要求更新作品目录。

```
homebrew-apps/
├── AGENTS.md               # Agent guidelines and repository documentation
├── README.md               # Public documentation and Homebrew install guides
├── SHOWCASE_LOCK.md        # Locked list of showcase apps on the main site
├── index.html              # Vite entry HTML
├── styles.css              # Design system (CSS variables, glassmorphic UI, glowing ambient accents)
├── src/                    # Vite + React frontend source
│   ├── App.jsx             # Main app shell
│   ├── components/         # UI components (Works.jsx, Footer.jsx, etc.)
│   └── data/               # works.json (showcase data) & translations.js (i18n)
├── assets/                 # App icon assets and visual logos
├── sites/                  # Independently deployed product websites
│   ├── keylaunch/
│   └── clipbar/
└── Casks/                  # Homebrew Cask ruby formulas
    ├── key-launch.rb       # Cask definition for KeyLaunch
    ├── pause-loop.rb       # Cask definition for PauseLoop
    ├── clipbar.rb          # Cask definition for ClipBar / AccessDeck
    ├── tiny-status.rb      # Cask definition for TinyStatus
    └── mouse-mid-modifier.rb
```

---

## ⚡ Deployment & Git Workflow

- **Commit & Deploy Control**: 禁止自动提交或推送；提交、推送和本地发布分别需要用户明确授权。任何授权都不允许使用 GitHub Actions。
- **Auto Local Preview & LAN Access**: 任何网站修改（文案、UI、组件、样式）完成后，**优先检查已有服务**，核对进程工作目录和站点归属后再复用。默认本地预览入口：主站 `npm run dev`（Vite `8088`）、`sites/keylaunch` `npm run dev`（`8089`）、`sites/clipbar` `npm run dev`（Astro `8092`）；工作室完整端口表亦见 `../Home/steering/cloudflare.md`（若本地存在）。可信内网默认监听 `0.0.0.0`，按实际端口提供 localhost 和局域网链接；非可信网络改监听 `127.0.0.1`。
- **Commit Version Bump**: 每次用户确认提交（含部署前提交）主官网时，提交前必须同步递增更新 `src/components/Footer.jsx` 中的 `<span className="footer-version">vX.Y.Z</span>` 与 `index.html` 静态回退区的对应版本号，确保两处一致。
- **Branching**: The primary branch is `main`. Pushing source changes must not trigger deployment; all releases and deployments run locally after explicit authorization.
- **Homebrew Tap Updates**: Update Cask versions, SHA-256 and asset URLs locally as part of an authorized app release. GitHub stores source and Release assets, not build jobs.
- **Cloudflare**: Use only project-local `cf`, never direct Wrangler or Actions. Static sites build first, then run `cd cloudflare && cf deploy`; `cloudflare.config.ts` defines the Worker name, custom domains, and asset routing, while internal bundler `wrangler.config.ts` points `assetsDirectory` to prebuilt output. Active targets in this repo: `lanrenwen-site`, `keylaunch-site`, `clipbar-site` (PauseLoop's website `pauseloop-site` now lives in `../PauseLoop/website`). Official domains were migrated to Workers on 2026-10-07 (historical authorization does not carry forward; each new build/deployment still requires explicit user authorization), and legacy Pages remain for rollback without new deployments. Do not claim production cutover without actual deployment/domain evidence.
- **Coding Standards**:
  - Keep styling modular in `styles.css` using predefined CSS Custom Properties.
  - Preserve multilingual keys in `src/data/translations.js`.
  - Keep the Vite build clean before authorized local `cf deploy`; never use GitHub Actions or legacy Pages for new deployments.

### 2. Multi-AI Handoff Protocol

Before changing anything, every AI must read this file and `AI_WORKFLOW.md`, then run `git status --short` and `git log -5 --oneline`. Existing uncommitted changes are user-owned: preserve them and avoid overlapping files unless the task requires it.

After changing code, run the smallest relevant check and `git diff --check`. Do not run `git add`, `git commit`, or `git push` unless the user explicitly asks. When the user asks to commit, create one cohesive commit for the completed request; do not commit after each subtask, checkpoint, handoff note, or test pass. Report the checks run and, only when a commit was requested, the commit hash and whether it was pushed.

Git history is the source of truth for completed work. Use `AI_HANDOFF.md` only for unfinished work that another AI must continue; clear it when the task is complete.

AI tools may keep private state outside Git. In particular, `.antigravitycli/` may be a symlink into a local Gemini/Antigravity directory and may be missing or stale on another machine. Never rely on that state for project decisions; record decisions, pending work, and handoff notes in the repository.

---

## 🍺 Quick Homebrew Commands

```bash
# Tap repository
brew tap LanrenwenStudio/apps

# Install applications
brew install --cask LanrenwenStudio/apps/key-launch
brew install --cask LanrenwenStudio/apps/pause-loop

# Clear Gatekeeper Quarantine if prompted on first launch
xattr -dr com.apple.quarantine /Applications/KeyLaunch.app
xattr -dr com.apple.quarantine /Applications/PauseLoop.app
```
