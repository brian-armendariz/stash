import type {Feature, Point} from 'geojson';
// All map/GeoJSON coordinates are [longitude, latitude] in WGS84.
export const STASH: [number, number] = [-119.0379, 37.6512];
export const MAMMOTH_CENTER: [number, number] = [-119.037, 37.642];
export function point(longitude: number, latitude: number): Feature<Point> {
  if (!Number.isFinite(longitude) || !Number.isFinite(latitude) || Math.abs(longitude)>180 || Math.abs(latitude)>90) throw new Error('Invalid WGS84 coordinate');
  return {type:'Feature',properties:{},geometry:{type:'Point',coordinates:[longitude,latitude]}};
}
