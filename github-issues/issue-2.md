# Issue #2 — Bootstrap Stash Mobile Application

- **GitHub issue** [#2 — Bootstrap Stash Mobile Application](https://github.com/brian-armendariz/stash/issues/2)
- **Milestone** P0 — Mapping Proof of Concept
- **Phase** Complete
- **Branch or PR** [`issue-2`](https://github.com/brian-armendariz/stash/tree/issue-2), based on local `main` with the Mammoth mapping spike.
- **Last updated** 2026-12-27
- **Next action** None.

## Goal and Scope

Confirm that a developer can install, build, and launch the existing Expo and TypeScript app locally on iOS and Android. Use the app from [mapping spike #1](https://github.com/brian-armendariz/stash/issues/1). Beta distribution and on-mountain testing are later backlog items.

## Working Spec

- Keep the Expo Router home route backed by the existing Mammoth map screen. On first launch, the app displays the Mammoth screen. If a location permission prompt appears, dismiss it or deny permission and confirm the screen remains usable without a location fix.
- From `mobile/`, follow the [local setup instructions](../mobile/README.md) to install dependencies with `npm ci` and run `npx expo run:ios` or `npx expo run:android`. Confirm that the README covers platform prerequisites, native development builds, lint, and typecheck. MapLibre requires a native build.
- Start with the existing app and navigation. Make mobile changes only where launch verification or a ticket requirement reveals a gap.

## Verification

| Acceptance criterion | Check and evidence | Status |
| --- | --- | --- |
| Launch on an iOS simulator or device and display the initial Stash screen | Built, installed, and launched with `npx expo run:ios` on an iPhone 17 Pro simulator running iOS 26.5. Visually confirmed Mammoth trails, lifts, and the sample stash marker. | Passed. With location access revoked, the map still rendered, the denial message appeared, and My Location was disabled. Location access was restored after testing. |
| Launch on an Android emulator or device and display the initial Stash screen | Built and installed with `npx expo run:android --device emulator-5554` on `Medium_Phone_API_37.0` (API 37). Visually confirmed Mammoth trails, lifts, and the sample stash marker. | Passed. Denying location leaves the map usable and My Location disabled. The prompt stays dismissed when returning to the app or relaunching. Granting permission and returning restores live location. |

**Basic navigation verified.** The app uses `expo-router/entry`. The [root layout](../mobile/src/app/_layout.tsx) provides the navigation stack, and the [index route](../mobile/src/app/index.tsx) mounts `MammothMapScreen` at `/`. Both native launch checks opened directly to that screen.

**Local checks passed.** On 2026-12-27, `npm run lint`, `npm run typecheck`, and `git diff --check` passed. The platform launch results above are from 2026-12-20.

## Open Decisions or Blockers

- None.

## Outcome

Both platform launch criteria passed. The Android location permission fix and the [native setup instructions](../mobile/README.md) are included on the issue branch. No follow-up work was identified in this issue.

## Checkpoints

- 2026-12-01 — Read the open GitHub ticket and its two platform launch criteria. Reviewed the existing app setup and recorded the spec and verification plan for review.
- 2026-12-01 — Rebased local `main` onto `origin/main` and confirmed the mapping spike is included. The launch checks can use the updated `main` baseline.
- 2026-12-01 — Android prebuild completed. The local launch stopped at SDK and `adb` discovery. Added SDK setup and target checks to the mobile README.
- 2026-12-01 — Corrected the SDK path in `~/.zshrc`. Verified that `adb devices` runs and the Android emulator is installed. App launch remains pending.
- 2026-12-01 — Set `JAVA_HOME` in `~/.zshrc` to Android Studio's bundled JDK after Expo reached Gradle and reported a missing Java runtime. Verified `java`, `javac`, and that `./gradlew --version` starts Gradle 9.4.1 with the bundled JDK.
- 2026-12-20 — Built, installed, and launched Stash on the Android API 37 emulator. Verified the map and sample stash rendered. Observed the location prompt return after denial and restored the emulator's original location access after testing.
- 2026-12-20 — Built, installed, and launched Stash on the iPhone 17 Pro simulator. Verified the Mammoth map rendered with location access enabled and after revoking it. Restored location access and relaunched Stash after the check.
- 2026-12-20 — Fixed the repeated Android permission prompt. The screen checks permission when returning to the foreground and shares the initial request across lifecycle changes. Verified denial, foreground return, cold relaunch, and restoring permission on Android API 37. Rechecked the denied state on the iOS 26.5 simulator.
- 2026-12-27 — Confirmed the GitHub issue is open and reviewed both acceptance criteria against the recorded platform checks. Lint, typecheck, and the whitespace check passed on the local `issue-2` working tree. Drafted a closeout comment for review.
- 2026-12-27 — Recorded completion and cleared the current issue after closeout review.
