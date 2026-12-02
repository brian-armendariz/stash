"""Usage: python3 scripts/extract-openskidata.py LIFTS.geojson [RUNS.geojson]
Requires ijson (pip install ijson). Downloads must be obtained no more than once/day.
Filters by Mammoth ski-area membership; preserves upstream source IDs.
"""
import datetime, hashlib, json, pathlib, sys
import ijson
root = pathlib.Path(__file__).resolve().parent.parent
features, sources = [], []
for filename in sys.argv[1:]:
    path=pathlib.Path(filename)
    with path.open('rb') as stream:
        for f in ijson.items(stream, 'features.item', use_float=True):
            p=f.get('properties',{})
            if not any(a.get('properties',{}).get('name')=='Mammoth Mountain' for a in p.get('skiAreas',[])): continue
            if p.get('status') != 'operating': continue  # Lifecycle status, NOT today's opening status.
            if f.get('geometry',{}).get('type') not in ('LineString','MultiLineString'): continue
            kind='lift' if p.get('type')=='lift' else 'trail'
            if kind=='trail' and 'downhill' not in p.get('uses',[]): continue
            features.append({'type':'Feature','id':p['id'],'geometry':f['geometry'],'properties':{'name':p.get('name'),'kind':kind,'aerialway':p.get('liftType'),'piste:difficulty':p.get('difficulty'),'sources':p.get('sources',[]),'upstream_id':p['id'],'upstream_status':p.get('status')}})
    h=hashlib.sha256()
    with path.open('rb') as stream:
        for chunk in iter(lambda:stream.read(1048576),b''):h.update(chunk)
    sources.append({'url':'https://tiles.openskimap.org/geojson/'+('lifts.geojson' if 'lifts' in path.name else 'runs.geojson'),'sha256':h.hexdigest()})
if not features:raise SystemExit('No matching Mammoth geometry; existing file unchanged')
for f in features:
    paths=[f['geometry']['coordinates']] if f['geometry']['type']=='LineString' else f['geometry']['coordinates']
    for line in paths:
        if len(line)<2:raise ValueError('Short line')
        for p in line:
            if not (-180<=p[0]<=180 and -90<=p[1]<=90):raise ValueError('Invalid WGS84')
(root/'data/mammoth.json').write_text(json.dumps({'type':'FeatureCollection','features':features},separators=(',',':')))
meta={'extracted_at':datetime.datetime.now(datetime.timezone.utc).isoformat(),'sources':sources,'filter':'skiAreas[].properties.name == Mammoth Mountain; lifecycle status operating; downhill runs and lifts; line geometries only','counts':{k:sum(f['properties']['kind']==k for f in features) for k in ['trail','lift']},'license':'ODbL-1.0','license_url':'https://opendatacommons.org/licenses/odbl/1-0/','attribution':"Data from OpenSkiData / OpenSkiMap.org, © OpenStreetMap contributors (ODbL), Skimap.org, Who's On First, © Mapterhorn",'limitations':'Not live opening status. Segments are not named-trail counts. Source IDs retained; no completeness or survey accuracy guarantee.'}
(root/'data/provenance.json').write_text(json.dumps(meta,indent=2))
print(json.dumps(meta,indent=2))
