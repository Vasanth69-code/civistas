
'use client';

import { useState, useMemo, useRef, useCallback, useEffect } from 'react';
import Map, { Marker, Popup, NavigationControl, Source, Layer, MapRef } from 'react-map-gl/maplibre';
import type { IssueReport } from '@/lib/types';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Label } from '../ui/label';
import 'maplibre-gl/dist/maplibre-gl.css';
import type { Map as MapLibreMap, LngLatLike, MapLayerMouseEvent } from 'maplibre-gl';
import { getIconForCategory } from '../icons';

type ViewMode = 'status' | 'priority' | 'category';

const statusColors: Record<IssueReport['status'], string> = {
  Reported: 'blue',
  'In Progress': 'orange',
  Resolved: 'green',
};

const severityColors: Record<IssueReport['severity'], string> = {
  Low: '#22c55e', // green-500
  Medium: '#f59e0b', // amber-500
  High: '#ef4444', // red-500
  Critical: '#b91c1c', // red-700
};

const categoryColors: Record<string, string> = {
    Pothole: '#9333ea', // purple-600
    Garbage: '#d97706', // amber-600
    Streetlight: '#facc15', // yellow-400
    Traffic: '#f43f5e', // rose-500
    Water: '#3b82f6', // blue-500
    Electrical: '#eab308', // yellow-500
    Other: '#71717a', // zinc-500
};


const getFeatureColor = (feature: any, viewMode: ViewMode) => {
    if (viewMode === 'status') {
        return statusColors[feature.properties.status as IssueReport['status']] || 'grey';
    }
    if (viewMode === 'priority') {
        return severityColors[feature.properties.severity as IssueReport['severity']] || 'grey';
    }
    if (viewMode === 'category') {
        return categoryColors[feature.properties.category as string] || 'grey';
    }
    return 'grey';
};


const MapLegend = ({ viewMode }: { viewMode: ViewMode }) => {
    let items;
    let title = 'Legend';
    switch (viewMode) {
        case 'status':
            items = Object.entries(statusColors);
            title = 'Status';
            break;
        case 'priority':
            items = Object.entries(severityColors);
            title = 'Severity';
            break;
        case 'category':
            items = Object.entries(categoryColors);
            title = 'Category';
            break;
        default:
            return null;
    }

    return (
        <div className="absolute bottom-2 left-2 z-10 bg-background/80 p-2 rounded-md shadow-lg backdrop-blur-sm">
            <h4 className="text-xs font-bold mb-1">{title}</h4>
            <div className="grid grid-cols-2 gap-x-2 gap-y-1">
                {items.map(([key, value]) => (
                    <div key={key} className="flex items-center gap-1">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: value }}></div>
                        <span className="text-xs">{key}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};


export default function DynamicIssueMap({ reports }: { reports: IssueReport[] }) {
  const [viewMode, setViewMode] = useState<ViewMode>('status');
  const [selectedIssue, setSelectedIssue] = useState<IssueReport | null>(null);
  const mapRef = useRef<MapRef>(null);

  const geojson: GeoJSON.FeatureCollection<GeoJSON.Geometry> = useMemo(() => ({
    type: 'FeatureCollection',
    features: reports.map(report => ({
        type: 'Feature',
        geometry: { type: 'Point', coordinates: [report.longitude, report.latitude] },
        properties: { ...report, cluster: false },
    })),
  }), [reports]);


  const colorExpression = useMemo(() => {
    const base: any[] = ['match', ['get', viewMode]];
    const colorMap = viewMode === 'status' ? statusColors : viewMode === 'priority' ? severityColors : categoryColors;

    Object.entries(colorMap).forEach(([key, color]) => {
      base.push(key, color);
    });
    base.push('grey'); // Default color
    return base;
  }, [viewMode]);
  

  const onMapClick = useCallback((event: MapLayerMouseEvent) => {
    const features = event.features;
    if (!features || features.length === 0) {
      setSelectedIssue(null);
      return;
    }

    const feature = features[0];
    const map = mapRef.current?.getMap();

    if (feature.properties?.cluster) {
      const clusterId = feature.properties.cluster_id;
      const point_count = feature.properties.point_count;
      
      if (map) {
          const source = map.getSource('issues') as maplibregl.GeoJSONSource;
          if(source && typeof source.getClusterExpansionZoom === 'function') {
            source.getClusterExpansionZoom(clusterId, (err, zoom) => {
                if (err) return;

                map.easeTo({
                    center: (feature.geometry as GeoJSON.Point).coordinates as LngLatLike,
                    zoom: zoom,
                });
            });
          }
      }
    } else {
      setSelectedIssue(feature.properties as IssueReport);
    }
  }, []);

  const clusterLayer: Layer = {
    id: 'clusters',
    type: 'circle',
    source: 'issues',
    filter: ['has', 'point_count'],
    paint: {
        'circle-color': [
            'step',
            ['get', 'point_count'],
            '#51bbd6',
            10,
            '#f1f075',
            20,
            '#f28cb1'
        ],
        'circle-radius': [
            'step',
            ['get', 'point_count'],
            20,
            10,
            30,
            20,
            40
        ]
    }
  };

  const clusterCountLayer: Layer = {
    id: 'cluster-count',
    type: 'symbol',
    source: 'issues',
    filter: ['has', 'point_count'],
    layout: {
        'text-field': '{point_count_abbreviated}',
        'text-font': ['DIN Offc Pro Medium', 'Arial Unicode MS Bold'],
        'text-size': 12
    }
  };

  const unclusteredPointLayer: Layer = {
    id: 'unclustered-point',
    type: 'circle',
    source: 'issues',
    filter: ['!', ['has', 'point_count']],
    paint: {
        'circle-color': colorExpression,
        'circle-radius': 8,
        'circle-stroke-width': 2,
        'circle-stroke-color': '#fff'
    }
  };
  

  return (
    <div className="h-full w-full relative rounded-lg overflow-hidden">
      <Map
        ref={mapRef}
        initialViewState={{
          longitude: 77.209,
          latitude: 28.6139,
          zoom: 11,
        }}
        style={{ width: '100%', height: '100%' }}
        mapStyle="https://basemaps.cartocdn.com/gl/positron-gl-style/style.json"
        interactiveLayerIds={['clusters', 'unclustered-point']}
        onClick={onMapClick}
      >
        <NavigationControl position="top-left" />
        <Source
          id="issues"
          type="geojson"
          data={geojson}
          cluster={true}
          clusterMaxZoom={14}
          clusterRadius={50}
        >
          <Layer {...clusterLayer} />
          <Layer {...clusterCountLayer} />
          <Layer {...unclusteredPointLayer} />
        </Source>

        {selectedIssue && (
          <Popup
            longitude={selectedIssue.longitude}
            latitude={selectedIssue.latitude}
            anchor="top"
            onClose={() => setSelectedIssue(null)}
            closeOnClick={false}
            offset={15}
          >
            <div className="font-bold">{selectedIssue.title}</div>
            <p className="text-sm">{selectedIssue.description.substring(0, 100)}...</p>
            <div className="text-xs text-muted-foreground mt-1">
              Status: {selectedIssue.status} | Severity: {selectedIssue.severity}
            </div>
          </Popup>
        )}
      </Map>

      {/* Controls */}
      <div className="absolute top-2 right-2 z-10 bg-background/80 p-2 rounded-md shadow-lg backdrop-blur-sm">
        <RadioGroup value={viewMode} onValueChange={(value) => setViewMode(value as ViewMode)}>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="status" id="status" />
            <Label htmlFor="status">Status</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="priority" id="priority" />
            <Label htmlFor="priority">Severity</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="category" id="category" />
            <Label htmlFor="category">Category</Label>
          </div>
        </RadioGroup>
      </div>

      <MapLegend viewMode={viewMode} />
    </div>
  );
}
