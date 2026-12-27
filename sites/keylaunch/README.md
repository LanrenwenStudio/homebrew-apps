# KeyLaunch Website (Astro SSG)

Official product website for [KeyLaunch](https://apps.apple.com/app/id6759540480), a lightning-fast native macOS keyboard launcher.

Detailed design system, interactive simulator rules, and multi-language specifications are documented in [SPECS.md](./SPECS.md).

## Development

```bash
# Start local dev server (port 8089, LAN accessible)
npm run dev
```

## Production Build
Production builds require explicit user release/deployment authorization.


```bash
npm run build
```

## Deploy to Cloudflare Workers

After explicit authorization, use the project deploy script: build Astro into `dist/`, then `cd cloudflare && cf deploy` to Worker `keylaunch-site`. The `cloudflare/` cf configuration uses that prebuilt directory; Wrangler is only an internal bundler dependency. Keep `keylaunch.lanrenwen.com` as the official domain, switching its hosting to Workers. The old Pages project stays for rollback only, with no further uploads. Never enable GitHub Actions or report production success without deployment and domain verification.
