# Mammoth Mountain mapping spike

Use MapLibre React Native in Expo development builds, with bundled OpenSkiData GeoJSON for the first Mammoth map. Ski trails, lifts, the sample stash, and the rider's location share WGS84 coordinates. The trail geometry is already geographic, so it can be displayed directly without georeferencing resort artwork. The default map needs no basemap account or API key. [MapLibre Expo setup](https://maplibre.org/maplibre-react-native/docs/setup/expo/)

## What the prototype covers

- The map opens on Mammoth with difficulty-colored trails and dashed red lifts. Tap a line to inspect its name and difficulty or lift type.
- **Sample stash** centers the map on the bundled point at `[-119.0379, 37.6512]`. **My location** centers on the latest foreground device fix. The app displays the reported accuracy and handles permission denial and disabled location services. Both markers use `[longitude, latitude]` on the same map as the ski geometry.
- The snapshot contains 153 downhill trail segments and 28 lift segments. These are segment counts. Climax and Kiwi Flats are missing, and the source lifecycle status provides no live trail or lift opening information. The source IDs, download checksums, and filtering criteria are in the [dataset provenance](../mobile/data/provenance.json).

## Platform verification

The existing iOS build log records a successful Xcode build. Lint and TypeScript checks passed before publication. Android has a documented native build path. Android runtime behavior, on-mountain GPS accuracy, and a cold offline launch on device remain to be verified. [Local build commands](../mobile/README.md)

To check marker alignment on a simulator or emulator, grant foreground location permission, inject latitude `37.6512` and longitude `-119.0379`, then select **My location**. The GPS and sample-stash markers should overlap. Move the simulated fix to a different Mammoth coordinate and check that only the GPS marker moves. On a physical device at Mammoth, check the reported accuracy and marker placement against a known location.

## Offline use and expansion

The default style and bundled ski geometry make no tile requests. Test offline behavior with an installed build that includes the JavaScript bundle, with networking disabled and without Metro. Any optional remote style introduces separate dependencies on tiles and other style resources. For a future terrain basemap, MapLibre offers offline packs for a defined region and zoom range. Evaluate download and storage size, provider caching and redistribution terms, and attribution before adopting a provider. [MapLibre OfflineManager](https://maplibre.org/maplibre-react-native/docs/modules/offline-manager/)

OpenSkiData allows commercial use under ODbL 1.0. Preserve attribution and share distributed adaptations under the same license. Keep the corresponding machine-readable geometry and provenance available. Adding resorts to the bundled approach requires checking coverage, refreshing datasets, and measuring bundle-size impact. A hosted basemap would add provider usage costs or self-hosting costs. The spike selects no hosted provider. [OpenSkiData licensing](https://www.openskidata.org/#license) · [Third-party notices](../mobile/THIRD-PARTY-NOTICES.md)
