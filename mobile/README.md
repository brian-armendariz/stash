# Stash mobile

Stash opens to the Mammoth Mountain map. Tap a trail or lift to see its name, or use My location to center the map on your GPS position. The orange marker is a sample stash.

See the [Mammoth mapping spike](../design/mammoth-mapping-spike.md) for the architecture decision, verification status, and follow-up work.

## Run locally

Use Node 24 and npm. For iOS, install Xcode and CocoaPods. For Android, install Android Studio and configure the Android SDK and a device or emulator.

From the repository root, enter `mobile/` before running Expo. That directory contains the app's `package.json` and `app.json`.

```sh
cd mobile
npm ci
npx expo run:ios
# Or on an Android target
npx expo run:android
```

MapLibre requires a native development build. Once the build is installed, run `npm start` and reopen Stash for JavaScript and map changes. Rebuild after changing native dependencies or app configuration.

```sh
npm run lint
npm run typecheck
```

### Android SDK setup on macOS

If `npx expo run:android` reports that it cannot find the Android SDK or `adb`, install [Android Studio](https://developer.android.com/studio) and finish its setup wizard. In **SDK Manager**, install the SDK platform required by the project, **Android SDK Build-Tools**, and **Android SDK Platform-Tools**. For an emulator, install **Android Emulator**, then create and start a virtual device from **Device Manager**. See the [Expo Android setup guide](https://docs.expo.dev/workflow/android-studio-emulator/#macos).

Add these lines to your `~/.zshrc`. If SDK Manager shows a different **Android SDK Location**, use that path for `ANDROID_HOME`.

```sh
export ANDROID_HOME="$HOME/Library/Android/sdk"
export PATH="$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator:$PATH"
```

Open a new terminal or run `source ~/.zshrc`. Run `adb devices` and check that an emulator or connected phone appears with status `device`. Then run `npx expo run:android` from `mobile/`.

If Gradle reports `Unable to locate a Java Runtime`, set `JAVA_HOME` to a JDK supported by the project's Gradle wrapper. For a standard Android Studio installation on macOS, you can use the bundled JetBrains Runtime if its version is compatible. Add these lines to `~/.zshrc`, reload it, and check `java -version` before retrying. [Android build JDKs](https://developer.android.com/build/jdks) · [Gradle Java compatibility](https://docs.gradle.org/current/userguide/compatibility.html#java_runtime)

```sh
export JAVA_HOME="/Applications/Android Studio.app/Contents/jbr/Contents/Home"
export PATH="$JAVA_HOME/bin:$PATH"
```

## Mammoth map data

The bundled OpenSkiData snapshot contains 153 downhill trail segments and 28 lift segments. Climax and Kiwi Flats are missing from this snapshot. The map displays the available geometry over a plain background. See [data provenance](data/provenance.json) and [third-party notices](THIRD-PARTY-NOTICES.md) for the source, extraction filters, and license.

The default style and geometry require no tile requests or API key. To try a terrain basemap later, set `EXPO_PUBLIC_MAP_STYLE_URL` to a MapLibre-compatible style URL before starting Metro. Review the provider’s terms and attribution requirements before distributing the app with that style.
