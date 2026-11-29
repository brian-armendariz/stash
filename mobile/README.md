# Stash mobile

Stash opens to the Mammoth Mountain map. Tap a trail or lift to see its name, or use My location to center the map on your GPS position. The orange marker is a sample stash.

See the [Mammoth mapping spike](../design/mammoth-mapping-spike.md) for the architecture decision, verification status, and follow-up work.

## Run locally

Use Node 24 and npm. For iOS, install Xcode and CocoaPods. For Android, install Android Studio and configure the Android SDK and a device or emulator.

```sh
npm ci
npm run ios
# Or on an Android target
npm run android
```

MapLibre requires a native development build. Once the build is installed, run `npm start` and reopen Stash for JavaScript and map changes. Rebuild after changing native dependencies or app configuration.

```sh
npm run lint
npm run typecheck
```

## Mammoth map data

The bundled OpenSkiData snapshot contains 153 downhill trail segments and 28 lift segments. Climax and Kiwi Flats are missing from this snapshot. The map displays the available geometry over a plain background. See [data provenance](data/provenance.json) and [third-party notices](THIRD-PARTY-NOTICES.md) for the source, extraction filters, and license.

The default style and geometry require no tile requests or API key. To try a terrain basemap later, set `EXPO_PUBLIC_MAP_STYLE_URL` to a MapLibre-compatible style URL before starting Metro. Review the provider’s terms and attribution requirements before distributing the app with that style.
