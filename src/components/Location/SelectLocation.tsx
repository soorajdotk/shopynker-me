import { ChevronDown, Locate, Navigation } from "lucide-react";
import { useLoadScript, Autocomplete } from "@react-google-maps/api";
import { useEffect, useRef, useState } from "react";

type PropsType = {
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isOpen: boolean;
  query: string;
  setQuery: (value: string) => void;
  onLocationSelect: (coords: { lat: number; lng: number; isCurrent?: boolean }) => void;
};

const libraries: ("places")[] = ["places"];

const SelectLocation = ({
  setIsOpen,
  isOpen,
  query,
  setQuery,
  onLocationSelect,
}: PropsType) => {
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: "AIzaSyD06yBqo_Ac4tiyXq9bHp4tHF43FDgVC9k", // ⚠️ Replace with your key
    libraries,
  });

  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);

  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [placeName, setPlaceName] = useState<string>("Fetching location...");

  // 🧭 Initial current location
  useEffect(() => {
    if (!isLoaded) return;

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude: lat, longitude: lng } = pos.coords;
          setCoords({ lat, lng });
          setPlaceName("Current Location");
          onLocationSelect({ lat, lng, isCurrent: true });
        },
        () => setPlaceName("Unable to fetch location")
      );
    } else {
      setPlaceName("Location not supported");
    }
  }, [isLoaded, onLocationSelect]);

  // 🏙️ Autocomplete setup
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
    onLocationSelect({ lat, lng }); // manual search — no isCurrent flag
  };

  // 📍 Manual "Use Current Location" button
  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setPlaceName("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude: lat, longitude: lng } = pos.coords;
        setCoords({ lat, lng });
        setPlaceName("Current Location");
        setQuery("Current Location");
        onLocationSelect({ lat, lng, isCurrent: true });
        setIsOpen(false);
      },
      () => setPlaceName("Unable to fetch current location"),
      { enableHighAccuracy: true }
    );
  };

  // 🔒 Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [setIsOpen]);

  if (loadError) return <p>Error loading Google Maps</p>;
  if (!isLoaded) return <p>Loading location tools...</p>;

  return (
    <div className="relative px-1 py-1" ref={dropdownRef}>
      {/* 🔘 Trigger */}
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => setIsOpen((p) => !p)}>
        <Locate />
        <span className="text-sm pr-5 truncate max-w-[150px]">{placeName}</span>
        <ChevronDown />
      </div>

      {/* ⬇️ Dropdown */}
      {isOpen && (
        <div
          className="absolute top-8 w-4/5 text-black bg-white shadow-lg rounded-md p-3 flex flex-col gap-3 z-50"
          onClick={(e) => e.stopPropagation()}
        >
          {/* 🔍 Search input */}
          <Autocomplete onLoad={onLoad} onPlaceChanged={onPlaceChanged}>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search a location..."
              className="border border-gray-300 rounded-md p-2 w-full focus:outline-none"
            />
          </Autocomplete>

          {/* 🧭 Use Current Location */}
          <button
            onClick={handleUseCurrentLocation}
            className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800 hover:bg-blue-50 p-2 rounded-md transition-colors"
          >
            <Navigation size={16} />
            Use Current Location
          </button>

          {/* 🧩 Coordinates */}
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
