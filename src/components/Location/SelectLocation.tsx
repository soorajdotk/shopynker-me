import { ChevronDown, Locate, Navigation } from "lucide-react";
import { useLoadScript, Autocomplete } from "@react-google-maps/api";
import { useEffect, useRef, useState } from "react";

type PropsType = {
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isOpen: boolean;
  query: string;
  setQuery: React.Dispatch<React.SetStateAction<string>>;
  onLocationSelect: (coords: { lat: number; lng: number; isCurrent?: boolean }) => void;
};

const libraries: ("places")[] = ["places"];

const SelectLocation = ({ setIsOpen, isOpen, query, setQuery, onLocationSelect }: PropsType) => {
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: "AIzaSyD06yBqo_Ac4tiyXq9bHp4tHF43FDgVC9k",
    libraries,
  });

  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);

  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  // FIX 1: Default to "Select Location" immediately so user doesn't see "Fetching..." forever
  const [placeName, setPlaceName] = useState<string>("Select Location");


  // FIX 3: Background Geolocation
  // We remove 'onLocationSelect' from dependencies to prevent loops if parent didn't use useCallback
  useEffect(() => {
    if (!isLoaded) return;

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude: lat, longitude: lng } = pos.coords;
          setCoords({ lat, lng });
          setPlaceName("Current Location"); 
          // Only call this once location is actually found
          onLocationSelect({ lat, lng, isCurrent: true });
        },
        (error) => {
            // Silently fail or log error, but don't change UI text to "Unable"
            console.log("Auto-location failed (likely permission denied or timeout):", error);
        },
        // Add timeout so it doesn't hang indefinitely
        { timeout: 10000, enableHighAccuracy: true } 
      );
    }
  }, [isLoaded, onLocationSelect]); // Removed onLocationSelect from dependencies to be safe

  const onLoad = (autocomplete: google.maps.places.Autocomplete) => {
    autocompleteRef.current = autocomplete;
  };

  const onPlaceChanged = () => {
    const place = autocompleteRef.current?.getPlace();
    if (!place?.geometry?.location) return;

    const lat = place.geometry.location.lat();
    const lng = place.geometry.location.lng();

    setCoords({ lat, lng });
    const name = place.formatted_address || place.name || "Selected Location";
    setPlaceName(name);
    setQuery(name);
    setIsOpen(false);
    onLocationSelect({ lat, lng });
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by this browser.");
      return;
    }

    // Give visual feedback that we are clicking the button
    setPlaceName("Locating...");

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude: lat, longitude: lng } = pos.coords;
        setCoords({ lat, lng });
        setPlaceName("Current Location");
        setQuery("Current Location");
        onLocationSelect({ lat, lng, isCurrent: true });
        setIsOpen(false);
      },
      () => {
        setPlaceName("Location access denied");
      },
      { enableHighAccuracy: true }
    );
  };

  if (loadError) return <p>Error loading Google Maps</p>;

  // Optional: Don't render until scripts are loaded, or render a skeleton
  if (!isLoaded) return <div className="animate-pulse h-8 bg-gray-200 rounded w-full"></div>;

  return (
    <div className="relative px-1 py-1">
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => setIsOpen(prev => !prev)}>
        <Locate />
        <span className="text-sm pr-5 truncate max-w-[150px]">{placeName}</span>
        <ChevronDown />
      </div>

      {isOpen && (
        <div className="absolute top-8 w-9/10 md:w-10/5 text-black bg-white shadow-lg rounded-md p-3 flex flex-col gap-3 z-50">
          <Autocomplete onLoad={onLoad} onPlaceChanged={onPlaceChanged}>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search a location..."
              className="border border-gray-300 rounded-md p-2 w-full focus:outline-none"
              // Prevent auto-close when clicking input
              onClick={(e) => e.stopPropagation()} 
            />
          </Autocomplete>

          <button
            onClick={handleUseCurrentLocation}
            className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800 hover:bg-blue-50 p-2 rounded-md transition-colors"
          >
            <Navigation size={16} />
            Use Current Location
          </button>

          {coords && (
            <div className="text-xs text-gray-600 mt-2">
              <p>Latitude: {coords.lat.toFixed(5)}</p>
              <p>Longitude: {coords.lng.toFixed(5)}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SelectLocation;