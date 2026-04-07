import { ChevronDown, Locate, Navigation } from "lucide-react";
import { useLoadScript, Autocomplete } from "@react-google-maps/api";
import { useCallback, useEffect, useRef, useState } from "react";
import { useGlobalLocation } from "@/hooks/useGlobalLocation";

const libraries: "places"[] = ["places"];

const SelectLocation = () => {
  const {
    isOpen,
    setIsOpen,
    customLocation,
    setCustomLocation,
    locationQuery,
    setLocationQuery,
    hasAutoLocated,
    setHasAutoLocated,
    isLocating,
    setIsLocating,
  } = useGlobalLocation();

  const { isLoaded } = useLoadScript({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_KEY,
    libraries,
  });

  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);
  const [inputValue, setInputValue] = useState("");
  const [geoError, setGeoError] = useState<string | null>(null);

  // ✅ Reverse geocode coords → human-readable name
const reverseGeocode = useCallback(
  async (lat: number, lng: number): Promise<string> => {
    try {
      const geocoder = new google.maps.Geocoder();
      const result = await geocoder.geocode({ location: { lat, lng } });

      if (result.results && result.results.length > 0) {
        // 1. Try to find the most specific point of interest or building
        const exactMatch = result.results.find((r) =>
          r.types.includes("point_of_interest") || 
          r.types.includes("establishment") ||
          r.types.includes("premise")
        );

        // 2. If no "Place" is found, try to find a specific street address
        const streetAddress = result.results.find((r) => 
          r.types.includes("street_address")
        );

        // 3. Fallback to the sublocality (neighborhood) or the very first (most specific) result
        const bestResult = exactMatch || streetAddress || result.results[0];

        // If you want the full address (e.g., "123 Main St, City, Country") 
        // use bestResult.formatted_address. 
        // If you just want the name of the place, use the logic below:
        
        return bestResult.formatted_address; 
      }
    } catch (error) {
      console.error("Geocoding failed:", error);
    }
    return "Current Location";
  },
  []
);

  const fetchCurrentLocation = useCallback(() => {
    if (!navigator.geolocation || isLocating) return;

    setIsLocating(true);
    setGeoError(null);

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;

        // ✅ Get the place name before setting state
        const placeName = await reverseGeocode(latitude, longitude);

        setCustomLocation({ lat: latitude, lng: longitude });
        setLocationQuery(placeName);   // ✅ shows name instead of "Current Location"
        setInputValue(placeName);
        setHasAutoLocated(true);
        setIsLocating(false);
      },
      (error) => {
        setIsLocating(false);

        if (error.code === error.PERMISSION_DENIED) {
          setGeoError("Location permission denied");
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          setGeoError("Location unavailable");
        } else {
          setGeoError("Unable to fetch location");
        }

        setHasAutoLocated(true);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      }
    );
  }, [
    isLocating,
    setIsLocating,
    setCustomLocation,
    setLocationQuery,
    setHasAutoLocated,
    reverseGeocode,
  ]);

  /* 🚀 AUTO LOCATION ON APP LOAD (ONCE) */
  useEffect(() => {
    if (!isLoaded || hasAutoLocated || customLocation) return;
    fetchCurrentLocation();
  }, [isLoaded, hasAutoLocated, customLocation, fetchCurrentLocation]);

  /* Sync input with global state */
  useEffect(() => {
    setInputValue(locationQuery || "");
  }, [locationQuery]);

  const onLoad = (autocomplete: google.maps.places.Autocomplete) => {
    autocompleteRef.current = autocomplete;
  };

  const onPlaceChanged = () => {
    const place = autocompleteRef.current?.getPlace();
    if (!place?.geometry?.location) return;

    const lat = place.geometry.location.lat();
    const lng = place.geometry.location.lng();
    const name =
      place.formatted_address || place.name || "Selected Location";

    setCustomLocation({ lat, lng });
    setLocationQuery(name);
    setInputValue(name);
    setIsOpen(false);
    setGeoError(null);
    setHasAutoLocated(true);
  };

  if (!isLoaded) {
    return <div className="animate-pulse h-8 bg-gray-200 rounded w-40" />;
  }

  return (
    <div className="relative px-1 py-1">
      {/* Trigger */}
      <div
        className="flex items-center gap-2 cursor-pointer"
        onClick={() => setIsOpen((p) => !p)}
      >
        <Locate size={18} />
        <span className="text-sm truncate max-w-[150px]">
          {locationQuery || "Select Location"}
        </span>
        <ChevronDown size={16} />
      </div>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute top-8 w-72 bg-white shadow-lg rounded-md p-3 flex flex-col gap-2 z-50">
          <Autocomplete onLoad={onLoad} onPlaceChanged={onPlaceChanged}>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Search a location..."
              className="border border-gray-300 rounded-md p-2 w-full text-black focus:outline-none"
              onClick={(e) => e.stopPropagation()}
            />
          </Autocomplete>

          {geoError && <p className="text-xs text-red-600">{geoError}</p>}

          <button
            onClick={fetchCurrentLocation}
            disabled={isLocating}
            className="flex items-center gap-2 text-sm text-blue-600 hover:bg-blue-50 p-2 rounded-md disabled:opacity-50"
          >
            <Navigation size={16} />
            {isLocating ? "Locating..." : "Use Current Location"}
          </button>

          {customLocation && (
            <div className="text-xs text-gray-600 mt-2">
              <p>Lat: {customLocation.lat.toFixed(5)}</p>
              <p>Lng: {customLocation.lng.toFixed(5)}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SelectLocation;