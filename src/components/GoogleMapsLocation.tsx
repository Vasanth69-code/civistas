'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Map, { Marker, Popup, NavigationControl } from 'react-map-gl/maplibre';
import 'maplibre-gl/dist/maplibre-gl.css';

import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Badge } from './ui/badge';
import { 
  MapPin, 
  CheckCircle, 
  Loader2, 
  AlertTriangle,
} from 'lucide-react';

export interface LocationData {
  latitude: number | null;
  longitude: number | null;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  accuracy: number | null;
  timestamp: number;
  source: 'gps' | 'manual' | 'geocoded';
  placeId?: string;
  formattedAddress?: string;
}

interface GoogleMapsLocationProps {
  onLocationSelect: (location: LocationData) => void;
  initialLocation?: LocationData;
}

export function GoogleMapsLocation({ 
  onLocationSelect, 
  initialLocation, 
}: GoogleMapsLocationProps) {
  
  const [location, setLocation] = useState<LocationData | null>(initialLocation || null);
  const [isLoading, setIsLoading] = useState(true); // Start loading automatically
  const [isGeocoding, setIsGeocoding] = useState(false);
  const [error, setError] = useState('');
  const [accuracy, setAccuracy] = useState<number | null>(null);
  
  const [viewState, setViewState] = useState({
    longitude: initialLocation?.longitude || 77.2090,
    latitude: initialLocation?.latitude || 28.6139,
    zoom: 13
  });

  const mockReverseGeocode = async (lat: number, lng: number): Promise<any> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return {
      place_id: `place_${Date.now()}`,
      formatted_address: `Approx. location near ${lat.toFixed(4)}, ${lng.toFixed(4)}, India`,
      address_components: [
        { long_name: 'Nearby Area', types: ['sublocality'] },
        { long_name: 'New Delhi', types: ['locality'] },
        { long_name: 'Delhi', types: ['administrative_area_level_1'] },
        { long_name: '110001', types: ['postal_code'] },
        { long_name: 'India', types: ['country'] }
      ]
    };
  };

  const processGeocodeResult = useCallback((latitude: number, longitude: number, accuracy: number | null, source: LocationData['source']) => {
    setIsGeocoding(true);
    mockReverseGeocode(latitude, longitude)
      .then(geocodeResult => {
        const getComponent = (types: string[]) => {
          const component = geocodeResult.address_components.find((comp: any) => 
            comp.types.some((type: string) => types.includes(type))
          );
          return component?.long_name || '';
        };

        const locationData: LocationData = {
          latitude,
          longitude,
          address: geocodeResult.formatted_address,
          city: getComponent(['locality', 'administrative_area_level_2']),
          state: getComponent(['administrative_area_level_1']),
          postalCode: getComponent(['postal_code']),
          country: getComponent(['country']),
          accuracy,
          timestamp: Date.now(),
          source,
          placeId: geocodeResult.place_id,
          formattedAddress: geocodeResult.formatted_address,
        };

        setLocation(locationData);
        onLocationSelect(locationData);
        setViewState(v => ({...v, latitude, longitude, zoom: 15})); // Zoom in on location
      })
      .catch(() => {
        const fallbackLocation: LocationData = {
          latitude,
          longitude,
          address: `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`,
          city: 'Unknown', state: 'Unknown', postalCode: '', country: 'India',
          accuracy, timestamp: Date.now(), source,
        };
        setLocation(fallbackLocation);
        onLocationSelect(fallbackLocation);
         setViewState(v => ({...v, latitude, longitude, zoom: 15}));
      })
      .finally(() => {
        setIsLoading(false);
        setIsGeocoding(false);
      });
  }, [onLocationSelect]);

  const handleLiveLocation = useCallback(() => {
    setIsLoading(true);
    setError('');
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        setAccuracy(accuracy);
        processGeocodeResult(latitude, longitude, accuracy, 'gps');
      },
      (error) => {
        let errorMessage = 'Could not get your location automatically. ';
        if (error.code === 1) errorMessage += 'Location access denied.';
        else if (error.code === 2) errorMessage += 'Location unavailable.';
        else if (error.code === 3) errorMessage += 'Request timed out.';
        errorMessage += ' Please click on the map to set it manually.';
        setError(errorMessage);
        setIsLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  }, [processGeocodeResult]);

  const handleMapClick = (e: import('react-map-gl').MapLayerMouseEvent) => {
    if (isGeocoding) return; // Prevent clicking while geocoding
    const { lng, lat } = e.lngLat;
    processGeocodeResult(lat, lng, null, 'manual');
  };

  useEffect(() => {
    if (initialLocation?.latitude && initialLocation?.longitude) {
      setViewState({
        latitude: initialLocation.latitude,
        longitude: initialLocation.longitude,
        zoom: 13
      });
      setLocation(initialLocation);
      setIsLoading(false);
    } else {
        handleLiveLocation();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialLocation]);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="h-5 w-5 text-primary" />
          Issue Location
          {location && !isLoading && (
            <Badge variant="outline" className="ml-auto bg-green-50 text-green-700 border-green-200">
              <CheckCircle className="h-3 w-3 mr-1" />
              Location Set
            </Badge>
          )}
           {isLoading && (
            <Badge variant="outline" className="ml-auto">
              <Loader2 className="h-3 w-3 mr-1 animate-spin" />
              Detecting...
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && (
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Location Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="h-64 w-full rounded-md overflow-hidden relative">
          {(isLoading || isGeocoding) && (
            <div className="absolute inset-0 z-[500] flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="mt-2 text-sm text-muted-foreground">{isGeocoding ? 'Finding address...' : 'Detecting your location...'}</p>
            </div>
          )}
          <Map
            {...viewState}
            onMove={evt => setViewState(evt.viewState)}
            onClick={handleMapClick}
            style={{width: '100%', height: '100%'}}
            mapStyle="https://basemaps.cartocdn.com/gl/positron-gl-style/style.json"
            >
              <NavigationControl position="top-left" />
              {location?.latitude && location?.longitude && (
                <Marker longitude={location.longitude} latitude={location.latitude} anchor="bottom">
                   <MapPin className="h-8 w-8 text-primary" strokeWidth={1.5} fill="hsl(var(--primary))" />
                </Marker>
              )}
           </Map>
        </div>

        {location && (
          <div className="p-3 bg-blue-50/50 rounded-lg border border-blue-200 text-sm">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-blue-600" />
              <span>{location.formattedAddress || location.address}</span>
            </div>
            {accuracy && <div className="text-xs text-muted-foreground ml-6">Accuracy: ±{accuracy.toFixed(0)}m</div>}
             <p className="text-xs text-muted-foreground mt-2">Not the right spot? Click on the map to correct it.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
