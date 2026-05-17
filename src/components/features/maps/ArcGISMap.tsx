import { useEffect, useRef, useState } from "react";
import Map from "@arcgis/core/Map";
import MapView from "@arcgis/core/views/MapView";
import Graphic from "@arcgis/core/Graphic";
import Point from "@arcgis/core/geometry/Point";
import SimpleMarkerSymbol from "@arcgis/core/symbols/SimpleMarkerSymbol";
import "@arcgis/core/assets/esri/themes/light/main.css";
import { MAP_CONFIG } from "@/config";

interface ArcGISMapProps {
  onLocationSelect?: (location: { lat: number; lng: number }) => void;
  showBuffer?: boolean;
  bufferRadius?: number;
  showNetwork?: boolean;
  markers?: Array<{ lat: number; lng: number; type?: "primary" | "secondary" }>;
  className?: string;
}

export function ArcGISMap({
  onLocationSelect,
  showBuffer = false,
  bufferRadius = 1500,
  showNetwork = false,
  markers = [],
  className = "",
}: ArcGISMapProps) {
  const mapDiv = useRef<HTMLDivElement>(null);
  const viewRef = useRef<MapView | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (!mapDiv.current) return;

    const map = new Map({
      basemap: "streets-navigation-vector",
    });

    const view = new MapView({
      container: mapDiv.current,
      map: map,
      center: MAP_CONFIG.center,
      zoom: MAP_CONFIG.zoom,
      ui: {
        // components: ["zoom", "compass"],
        components: [],
      },
    });

    viewRef.current = view;

    view.when(() => {
      setIsLoaded(true);

      // Add default marker at center
      const point = new Point({
        longitude: MAP_CONFIG.center[0],
        latitude: MAP_CONFIG.center[1],
      });

      const markerSymbol = new SimpleMarkerSymbol({
        color: [107, 45, 91], // Primary purple
        outline: {
          color: [255, 255, 255],
          width: 2,
        },
        size: 16,
      });

      const pointGraphic = new Graphic({
        geometry: point,
        symbol: markerSymbol,
      });

      view.graphics.add(pointGraphic);

      // Add buffer circle if enabled
      if (showBuffer) {
        // Buffer visualization would be added here
      }
    });

    // Click handler for location selection
    if (onLocationSelect) {
      view.on("click", (event) => {
        onLocationSelect({
          lat: event.mapPoint.latitude,
          lng: event.mapPoint.longitude,
        });
      });
    }

    return () => {
      if (viewRef.current) {
        viewRef.current.destroy();
      }
    };
  }, [onLocationSelect, showBuffer, bufferRadius, showNetwork]);

  // Add additional markers
  useEffect(() => {
    if (!viewRef.current || !isLoaded) return;

    markers.forEach((marker) => {
      const point = new Point({
        longitude: marker.lng,
        latitude: marker.lat,
      });

      const color = marker.type === "secondary" ? [231, 76, 60] : [107, 45, 91];

      const markerSymbol = new SimpleMarkerSymbol({
        color,
        outline: {
          color: [255, 255, 255],
          width: 2,
        },
        size: 12,
      });

      const graphic = new Graphic({
        geometry: point,
        symbol: markerSymbol,
      });

      viewRef.current?.graphics.add(graphic);
    });
  }, [markers, isLoaded]);

  return (
    <div className={`map-container relative ${className}`}>
      <div ref={mapDiv} className="w-full h-full" />
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-muted">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
        </div>
      )}
    </div>
  );
}
