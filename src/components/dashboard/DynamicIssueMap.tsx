
'use client';

import { useState, useMemo } from 'react';
import Map, { Marker, Popup, NavigationControl } from 'react-map-gl/maplibre';
import type { IssueReport } from '@/lib/types';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Label } from '../ui/label';
import 'maplibre-gl/dist/maplibre-gl.css';

type ViewMode = 'status' | 'priority' | 'category';

const statusColors: Record<IssueReport['status'], string> = {
  Reported: 'blue',
  'In Progress': 'orange',
  Resolved: 'green',
};

const severityColors: Record<IssueReport['severity'], string> = {
  Low: 'green',
  Medium: 'orange',
  High: 'red',
  Critical: 'darkred'
};

const categoryEmojis: Record<string, string> = {
  Pothole: '🚗',
  Garbage: '🗑️',
  Streetlight: '💡',
  Traffic: '🚦',
  Water: '💧',
  Electrical: '⚡',
  Other: '❓',
};

const getMarkerContent = (issue: IssueReport, viewMode: ViewMode) => {
  if (viewMode === 'status') {
    return (
      <div className="flex items-center justify-center bg-white/80 rounded-full w-6 h-6 shadow cursor-pointer">
        <div style={{ backgroundColor: statusColors[issue.status] }} className="w-3 h-3 rounded-full"></div>
      </div>
    );
  }
  if (viewMode === 'priority') {
    return (
      <div className="flex items-center justify-center bg-white/80 rounded-full w-6 h-6 shadow cursor-pointer">
        <div style={{ backgroundColor: severityColors[issue.severity] }} className="w-3 h-3 rounded-full"></div>
      </div>
    );
  }
  return <div className="text-2xl cursor-pointer">{categoryEmojis[issue.category] || categoryEmojis.Other}</div>;
};

const MapLegend = ({ viewMode }: { viewMode: ViewMode }) => {
    let items;
    switch (viewMode) {
        case 'status':
            items = Object.entries(statusColors);
            break;
        case 'priority':
            items = Object.entries(severityColors);
            break;
        case 'category':
            items = Object.entries(categoryEmojis);
            break;
        default:
            return null;
    }

    return (
        <div className="absolute bottom-2 left-2 z-10 bg-background/80 p-2 rounded-md shadow-lg backdrop-blur-sm">
            <h4 className="text-xs font-bold mb-1">Legend</h4>
            <div className="grid grid-cols-2 gap-x-2 gap-y-1">
                {items.map(([key, value]) => (
                    <div key={key} className="flex items-center gap-1">
                        {viewMode === 'category' ? (
                             <span className="text-sm">{value}</span>
                        ) : (
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: value }}></div>
                        )}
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

  const markers = useMemo(() => reports.map(issue => (
    <Marker
      key={issue.id}
      longitude={issue.longitude}
      latitude={issue.latitude}
      anchor="bottom"
      onClick={e => {
        e.originalEvent.stopPropagation();
        setSelectedIssue(issue);
      }}
    >
      {getMarkerContent(issue, viewMode)}
    </Marker>
  )), [reports, viewMode]);

  return (
    <div className="h-full w-full relative rounded-lg overflow-hidden">
      <Map
        initialViewState={{
          longitude: 77.209,
          latitude: 28.6139,
          zoom: 11,
        }}
        style={{ width: '100%', height: '100%' }}
        mapStyle="https://basemaps.cartocdn.com/gl/positron-gl-style/style.json"
      >
        <NavigationControl position="top-left" />
        {markers}

        {selectedIssue && (
          <Popup
            longitude={selectedIssue.longitude}
            latitude={selectedIssue.latitude}
            anchor="top"
            onClose={() => setSelectedIssue(null)}
            closeOnClick={false}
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
            <Label htmlFor="priority">Priority</Label>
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
