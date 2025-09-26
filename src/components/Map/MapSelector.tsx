import { GoogleMap, Marker, useLoadScript } from "@react-google-maps/api";
import { useCallback, useState, useEffect } from "react";

type LatLng = {
  lat: number;
  lng: number;
};

interface MapSelectorProps {
  onLocationSelect: (location: LatLng) => void;
  initialLocation?: string | null | { latitude: number; longitude: number };
}

const mapContainerStyle = {
  width: "100%",
  height: "300px",
};

const center = {
  lat: 11.7001890165172, // Default: Mahe
  lng: 75.53427032461732,
};

export default function MapSelector({
  onLocationSelect,
  initialLocation,
}: MapSelectorProps) {
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
  });

  const [marker, setMarker] = useState<LatLng | null>(null);

  // Parse initial location and set marker
  useEffect(() => {
    if (initialLocation && typeof initialLocation === "string") {
      const [lat, lng] = initialLocation.split(",").map(Number);
      if (!isNaN(lat) && !isNaN(lng)) {
        setMarker({ lat, lng });
      }
    }
  }, [initialLocation]);

  const handleMapClick = useCallback(
    (e: google.maps.MapMouseEvent) => {
      if (e.latLng) {
        const lat = e.latLng.lat();
        const lng = e.latLng.lng();
        setMarker({ lat, lng });
        onLocationSelect({ lat, lng });
      }
    },
    [onLocationSelect]
  );

  if (loadError) return <div>Error loading maps</div>;
  if (!isLoaded) return <div>Loading map...</div>;

  return (
    <GoogleMap
      mapContainerStyle={mapContainerStyle}
      zoom={13}
      center={marker || center}
      onClick={handleMapClick}
    >
      {marker && <Marker position={marker} />}
    </GoogleMap>
  );
}
