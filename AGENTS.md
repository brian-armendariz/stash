This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Repository

The canonical repository is [brian-armendariz/stash](https://github.com/brian-armendariz/stash). Use it to look up GitHub issues and pull requests referenced by number.

## Issue Workflow

Mammoth Mountain is the sole MVP resort. Use [the backlog](design/mvp-backlog.md) for sequencing and [the product overview](design/stash-product-overview.md) for product decisions. Keep follow-up work linked to the issue that surfaced it.

Use the Squad coordinator for every GitHub issue, including small issues, spikes, and status check-ins. In Codex, spawn the `squad` custom agent and pass the issue number and requested scope. For status check-ins, have the coordinator report the current phase, evidence, and next action.

Use [the issue tracking index](github-issues/README.md) to find or resume the current issue. Keep one progress file per GitHub issue at `github-issues/issue-<number>.md`, using the GitHub issue number. Record the milestone in the file when one is assigned. The GitHub ticket defines the agreed scope, and its progress file records the working spec, decisions, verification evidence, and next action.

1. **Define.** Open the referenced ticket and read its acceptance criteria. Check the current branch and working tree. Find or create the issue's progress file from the template in the index, and link it as the current issue. Record the desired outcome, scope, dependencies, and any decisions needed. If an issue is already marked current, use the user's request to decide whether to resume it or switch to another ticket.
2. **Specify.** Before editing product code, record or link the expected behavior and how each acceptance criterion will be verified. Cover relevant error and edge cases. Use a short checklist for a small change. Resolve routine details from the ticket, repo, and product docs. Ask when a missing decision materially changes the expected behavior or scope. Continue with work that does not depend on that decision.
3. **Implement.** Work through the spec in small steps and check the feature through its normal entry point. Record decisions or scope changes that affect the remaining work.
4. **Verify.** Check each acceptance criterion and record the evidence. For mobile code changes, run `npm run lint` and `npm run typecheck` from `mobile/`. Record which platforms or devices were tested and which checks still need runtime verification.
5. **Complete.** Record the outcome, links to the implementation or spike write-up, and any follow-ups. Clear the current issue link if it points to this issue. Update or close GitHub issues when explicitly requested. When closing a spike, record the decision and the evidence behind it.

Update the issue's progress file when the phase changes, a decision or blocker affects the next step, or a session ends with work pending. Keep the latest summary and next action current, and append a dated checkpoint for significant changes. On resume, verify the recorded state against the ticket and working tree before continuing.

The coordinator routes scope and specification to Product and runs QA's independent review of edge cases and verification gaps in parallel. The coordinator records the spec, assigns implementation to Mobile, Backend, or Full Stack according to [Squad routing](.squad/routing.md) when the requested phase allows it, and routes acceptance verification to QA. On resume, the coordinator checks existing evidence and dispatches the work still needed for the requested phase. The coordinator owns the issue file in `github-issues/` and uses `.squad/` for team decisions and lessons that apply across issues.

During specification, follow Squad routing to bring meaningful technical design decisions to Architect before implementation. Record the design decision and its rationale in the issue file. Favor reuse and the simplest design that meets the current acceptance criteria. Defer speculative abstractions and optimizations until a requirement, measurement, or known platform constraint justifies them.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

Use `bunx` instead of `npx` if the project uses bun (`bun.lock` present).

```bash
npx expo install <package>  # ALWAYS use instead of npm/yarn/pnpm/bun add — resolves SDK-compatible versions
npx expo start              # start the dev server
npx expo lint               # lint
npx tsc --noEmit            # typecheck
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions
```

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run EAS CLI as `bunx eas-cli <command>` in Bun projects, or `npx eas-cli@latest <command>` otherwise; substitute that for bare `eas` in docs examples.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `npx expo run:ios|android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md

<!-- squad:begin:codex (managed by Squad; do not edit between markers) -->
## Squad

This project uses Squad. To run the Squad coordinator in OpenAI Codex, use the `squad` custom agent defined in `.codex/agents/squad.toml` with the team defined in `.squad/team.md`. Shared state is served by the `squad_state` MCP server in `.codex/config.toml`.
<!-- squad:end:codex -->
