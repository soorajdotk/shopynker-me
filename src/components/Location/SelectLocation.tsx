import { ChevronDown, Locate, Navigation } from "lucide-react";
import { useLoadScript, Autocomplete } from "@react-google-maps/api";
import { useEffect, useRef, useState } from "react";
import { useGlobalLocation } from "@/hooks/useGlobalLocation";

const libraries: ("places")[] = ["places"];

const SelectLocation = () => {
  const { isOpen, setIsOpen, customLocation, setCustomLocation, locationQuery, setLocationQuery } = useGlobalLocation();

  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: "AIzaSyD06yBqo_Ac4tiyXq9bHp4tHF43FDgVC9k",
    libraries,
  });

  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);
  const [inputValue, setInputValue] = useState(locationQuery || ""); // Local input state
  const [geoError, setGeoError] = useState<string | null>(null); // ✅ Local error state

  // Fetch current location only if nothing is selected yet
  useEffect(() => {
    if (!isLoaded || customLocation) return;

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude: lat, longitude: lng } = pos.coords;
          setCustomLocation({ lat, lng });
          setLocationQuery("Current Location");
          setInputValue("Current Location");
        },
        (error) => {
          console.log("Auto-location failed:", error);
          setGeoError("Location access denied to use Current Location"); // show below input
        },
        { timeout: 10000, enableHighAccuracy: true }
      );
    }
  }, [isLoaded, customLocation, setCustomLocation, setLocationQuery]);

  const onLoad = (autocomplete: google.maps.places.Autocomplete) => {
    autocompleteRef.current = autocomplete;
  };

  const onPlaceChanged = () => {
    const place = autocompleteRef.current?.getPlace();
    if (!place?.geometry?.location) return;

    const lat = place.geometry.location.lat();
    const lng = place.geometry.location.lng();
    const name = place.formatted_address || place.name || "Selected Location";

    setCustomLocation({ lat, lng });
    setLocationQuery(name);
    setInputValue(name);
    setIsOpen(false);
    setGeoError(null); // clear any previous error
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by this browser.");
      return;
    }

    setInputValue("Location access denied");
    setGeoError(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude: lat, longitude: lng } = pos.coords;
        setCustomLocation({ lat, lng });
        setLocationQuery("Current Location");
        setInputValue("Current Location");
        setIsOpen(false);
      },
      () => {
        setGeoError("Location access denied to use Current Location"); // show below input
      },
      { enableHighAccuracy: true }
    );
  };

  if (loadError) return <p>Error loading Google Maps</p>;
  if (!isLoaded) return <div className="animate-pulse h-8 bg-gray-200 rounded w-full"></div>;

  return (
    <div className="relative px-1 py-1">
      {/* Display selected location */}
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => setIsOpen(prev => !prev)}>
        <Locate />
        <span className="text-sm pr-5 truncate max-w-[150px]">{locationQuery || "Select Location"}</span>
        <ChevronDown />
      </div>

      {/* Dropdown / Autocomplete */}
      {isOpen && (
        <div className="absolute top-8 w-9/10 md:w-10/5 text-black bg-white shadow-lg rounded-md p-3 flex flex-col gap-2 z-50">
          <Autocomplete onLoad={onLoad} onPlaceChanged={onPlaceChanged}>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Search a location..."
              className="border border-gray-300 rounded-md p-2 w-full focus:outline-none"
              onClick={(e) => e.stopPropagation()}
            />
          </Autocomplete>

          {/* Show geolocation error below input */}
          {geoError && <p className="text-xs text-red-600">{geoError}</p>}

          <button
            onClick={handleUseCurrentLocation}
            className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800 hover:bg-blue-50 p-2 rounded-md transition-colors mt-1"
          >
            <Navigation size={16} />
            Use Current Location
          </button>

          {/* Display coordinates */}
          {customLocation && (
            <div className="text-xs text-gray-600 mt-2">
              <p>Latitude: {customLocation.lat.toFixed(5)}</p>
              <p>Longitude: {customLocation.lng.toFixed(5)}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SelectLocation;
