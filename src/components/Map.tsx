import { useEffect, useRef } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

interface MapProps {
  center?: [number, number];
  zoom?: number;
  markers?: { coordinates: [number, number]; title: string }[];
  route?: [number, number][];
  className?: string;
}

const Map = ({ center = [14.48, 40.63], zoom = 11, markers = [], route = [], className = "" }: MapProps) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);

  useEffect(() => {
    if (map.current) return; // stops map from intializing more than once
    if (!mapContainer.current) return;

    map.current = new maplibregl.Map({
      container: mapContainer.current,
      style: 'https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json', // Minimal, clean style
      center: center,
      zoom: zoom,
      attributionControl: false
    });

    map.current.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');

    map.current.on('load', () => {
      if (route && route.length > 0) {
        map.current?.addSource('route', {
          'type': 'geojson',
          'data': {
            'type': 'Feature',
            'properties': {},
            'geometry': {
              'type': 'LineString',
              'coordinates': route
            }
          }
        });

        map.current?.addLayer({
          'id': 'route',
          'type': 'line',
          'source': 'route',
          'layout': {
            'line-join': 'round',
            'line-cap': 'round'
          },
          'paint': {
            'line-color': '#1A1A1A',
            'line-width': 4,
            'line-opacity': 0.9,
            'line-dasharray': [2, 1]
          }
        });

        // Fit bounds to route and markers
        const bounds = new maplibregl.LngLatBounds();
        route.forEach(coord => bounds.extend(coord));
        markers.forEach(marker => bounds.extend(marker.coordinates));
        map.current?.fitBounds(bounds, { padding: 60, duration: 1000 });
      }
    });

    markers.forEach(marker => {
      new maplibregl.Marker({ color: '#1A1A1A' })
        .setLngLat(marker.coordinates)
        .setPopup(new maplibregl.Popup({ offset: 25 }).setHTML(`<h3>${marker.title}</h3>`))
        .addTo(map.current!);
    });

    return () => {
      map.current?.remove();
      map.current = null;
    };
  }, [center, zoom, markers, route]);

  return (
    <div className={`relative w-full h-full rounded-xl overflow-hidden border border-atlas-border ${className}`}>
      <div ref={mapContainer} className="w-full h-full" />
    </div>
  );
};

export default Map;
