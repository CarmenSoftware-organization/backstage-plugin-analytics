# carmen-backstage-plugin-analytics

Analytics plugin for [Carmen Blue Backstage](https://github.com/CarmenSoftware-organization/carmen-backstage).

Works like a WordPress plugin: production Backstage installs it from a signed `.zip` uploaded on
**/backstage/plugins** (no host rebuild); for development the host mounts this repo as a git submodule.

## Install (production)

From the host checkout: bump `version` in `plugin.ts`, push this repo, then

```bash
bun run plugin:pack analytics     # → dist/plugins/carmen-backstage-plugin-analytics-<version>.zip (signed)
```

Upload the zip on **/backstage/plugins** as a super admin, turn it on, and reload.

## Develop in the host (submodule)

```bash
git submodule add https://github.com/CarmenSoftware-organization/carmen-backstage-plugin-analytics.git src/plugins/analytics
```

The mount path must be exactly `src/plugins/analytics`: the plugin imports core
(`components/`, `hooks/`, `utils/`, `services/api`, `i18n`) by relative path from there.

Then register it in the host's `src/plugins/bundled.ts` (and its `i18n` in `bundledCatalogs.ts`, if it has one).

## Routes

- `/analytics`
- `/activity-events`

## Feature flags

`usage_analytics`, `activity_events` — switch at `/backstage/features` (`active` / `inactive` / `hide`).

## Build, test

This repo does not build or test on its own. Work inside the host's submodule folder and run
`bun run typecheck`, `bun run lint` and `bun run test` from the host root. Commit and push here
first, then commit the new submodule pointer in the host.

Rules for plugins: see `src/plugins/README.md` in the host.
