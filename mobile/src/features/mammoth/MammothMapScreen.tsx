import { useEffect, useRef, useState } from 'react';
import {
  AppState,
  Button,
  Linking,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Camera,
  GeoJSONSource,
  Layer,
  Map,
  type CameraRef,
} from '@maplibre/maplibre-react-native';
import * as Location from 'expo-location';
import type { FeatureCollection, LineString, MultiLineString } from 'geojson';
import skiJSON from '../../../data/mammoth.json';
import provenance from '../../../data/provenance.json';
import { MAMMOTH_CENTER, point, STASH } from './coordinates';

const skiData = skiJSON as unknown as FeatureCollection<
  LineString | MultiLineString
>;

// Default has no remote tiles, fonts or sprites; bundled geometry works offline.
const localStyle = {
  version: 8 as const,
  sources: {},
  layers: [
    {
      id: 'background',
      type: 'background' as const,
      paint: { 'background-color': '#e7eef2' },
    },
  ],
};

const mapStyle = process.env.EXPO_PUBLIC_MAP_STYLE_URL || localStyle;

export default function MammothMapScreen() {
  const [selection, setSelection] = useState(
    'Tap a trail or lift for its name.',
  );
  const camera = useRef<CameraRef>(null);
  const permissionRequest = useRef<Promise<Location.LocationPermissionResponse> | null>(
    null,
  );
  const [fix, setFix] = useState<Location.LocationObject | null>(null);
  const [status, setStatus] = useState('Requesting foreground location…');
  const [active, setActive] = useState(AppState.currentState === 'active');

  useEffect(() => {
    const sub = AppState.addEventListener('change', (state) =>
      setActive(state === 'active'),
    );
    return () => sub.remove();
  }, []);

  useEffect(() => {
    if (!active) return;

    let disposed = false;
    let sub: Location.LocationSubscription | undefined;

    (async () => {
      // The system prompt can interrupt the app's foreground state.
      await permissionRequest.current?.catch(() => undefined);
      if (disposed) return;

      let permission = await Location.getForegroundPermissionsAsync();
      if (disposed) return;

      if (
        permission.status === Location.PermissionStatus.UNDETERMINED &&
        permission.canAskAgain &&
        !permissionRequest.current
      ) {
        const request = Location.requestForegroundPermissionsAsync();
        permissionRequest.current = request;
        permission = await request;
        if (disposed) return;
      }

      if (!permission.granted) {
        setFix(null);
        setStatus(
          'Location permission denied. Enable it in Settings, then return.',
        );
        return;
      }

      const servicesEnabled = await Location.hasServicesEnabledAsync();
      if (disposed) return;

      if (!servicesEnabled) {
        setStatus('Location services are off. Enable them, then return.');
        return;
      }

      const watcher = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          distanceInterval: 3,
          timeInterval: 2000,
        },
        (value) => {
          if (disposed) return;
          setFix(value);
          setStatus('Live device location');
        },
        (error) => {
          if (!disposed) setStatus(`Location error: ${error}`);
        },
      );

      if (disposed) {
        watcher.remove();
      } else {
        sub = watcher;
      }
    })().catch((error) => {
      if (!disposed) setStatus(`Location error: ${String(error)}`);
    });

    return () => {
      disposed = true;
      sub?.remove();
    };
  }, [active]);

  const coords = fix
    ? ([fix.coords.longitude, fix.coords.latitude] as [number, number])
    : null;

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Text accessibilityRole="header" style={styles.title}>
          Mammoth Mountain
        </Text>
        {!skiData.features.length && (
          <Text style={styles.error}>
            Trail and lift data is unavailable.
          </Text>
        )}
        <Text>{status}</Text>
        {fix && (
          <Text>
            {fix.coords.latitude.toFixed(6)}, {fix.coords.longitude.toFixed(6)}{' '}
            · accuracy{' '}
            {fix.coords.accuracy == null
              ? 'unknown'
              : `±${Math.round(fix.coords.accuracy)} m`}
          </Text>
        )}
      </View>

      <Map style={styles.map} mapStyle={mapStyle} touchPitch={false}>
        <Camera
          ref={camera}
          initialViewState={{
            center: MAMMOTH_CENTER,
            zoom: 12.5,
            bearing: 180,
          }}
        />
        <GeoJSONSource
          id="ski"
          data={skiData}
          hitbox={{top: 8, bottom: 8, left: 8, right: 8}}
          onPress={(event) => {
            const properties = event.nativeEvent.features[0]?.properties;
            setSelection(
              properties
                ? `${properties.name || properties['piste:name'] || 'Unnamed'} · ${
                    properties.aerialway ||
                    properties['piste:difficulty'] ||
                    'trail'
                  }`
                : 'No feature selected',
            );
          }}
        >
          <Layer
            id="trails"
            type="line"
            filter={['==', ['get', 'kind'], 'trail']}
            paint={{
              'line-width': 3,
              'line-color': [
                'match',
                ['get', 'piste:difficulty'],
                'novice',
                '#16803c',
                'easy',
                '#16803c',
                'intermediate',
                '#1464dc',
                'advanced',
                '#1d2635',
                'expert',
                '#1d2635',
                '#7c6ba0',
              ],
            }}
          />
          <Layer
            id="lifts"
            type="line"
            filter={['==', ['get', 'kind'], 'lift']}
            paint={{
              'line-width': 2,
              'line-color': '#d23a38',
              'line-dasharray': [3, 2],
            }}
          />
        </GeoJSONSource>
        <GeoJSONSource id="stash" data={point(...STASH)}>
          <Layer
            id="stash-pin"
            type="circle"
            paint={{
              'circle-radius': 9,
              'circle-color': '#e27b14',
              'circle-stroke-color': 'white',
              'circle-stroke-width': 3,
            }}
          />
        </GeoJSONSource>
        {coords && (
          <GeoJSONSource id="gps" data={point(...coords)}>
            <Layer
              id="gps-dot"
              type="circle"
              paint={{
                'circle-radius': 7,
                'circle-color': '#007aff',
                'circle-stroke-color': 'white',
                'circle-stroke-width': 3,
              }}
            />
          </GeoJSONSource>
        )}
      </Map>

      <View style={styles.footer}>
        <Text>{selection}</Text>
        <Text>Orange: sample stash · Blue: GPS · Dashed red: lifts</Text>
        <Text>
          Trails: green easy · blue intermediate · dark advanced/expert ·
          purple unknown
        </Text>
        <View style={styles.buttons}>
          <Button
            title="Mammoth"
            onPress={() =>
              camera.current?.jumpTo({
                center: MAMMOTH_CENTER,
                zoom: 12.5,
                bearing: 180,
              })
            }
          />
          <Button
            title="Sample stash"
            onPress={() =>
              camera.current?.jumpTo({ center: STASH, zoom: 16 })
            }
          />
          <Button
            title="My location"
            disabled={!coords}
            onPress={() =>
              coords && camera.current?.jumpTo({ center: coords, zoom: 16 })
            }
          />
        </View>
        <Text
          onPress={() =>
            Linking.openURL('https://www.openskidata.org/#license')
          }
          style={styles.link}
        >
          {provenance.attribution}
        </Text>
        <Text>
          Community map. Check Mammoth for current trail status and boundaries.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: 'white',
  },
  header: { padding: 12, gap: 4 },
  title: { fontSize: 20, fontWeight: '600' },
  error: { color: '#ae2020' },
  map: { flex: 1 },
  footer: { padding: 12, gap: 6 },
  buttons: { flexDirection: 'row', justifyContent: 'space-between' },
  link: { color: '#1454ad' },
});
