import { ChevronDown, Locate } from "lucide-react";
import { useLoadScript, Autocomplete } from "@react-google-maps/api";
import { useEffect, useRef, useState } from "react";

type PropsType = {
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isOpen: boolean;
  query: string;
  setQuery: (value: string) => void;
};

const libraries: "places"[] = ["places"];

const SelectLocation = ({
  setIsOpen,
  isOpen,
  query,
  setQuery,
}: PropsType) => {
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: "YOUR_GOOGLE_MAPS_API_KEY", // 🔑 Replace with your key
    libraries,
  });

  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(
    null
  );
  const [placeName, setPlaceName] = useState<string>("Mahe, Kannur");

  const onLoad = (autocomplete: google.maps.places.Autocomplete) => {
    autocompleteRef.current = autocomplete;
  };

  const onPlaceChanged = () => {
    const place = autocompleteRef.current?.getPlace();
    if (!place?.geometry?.location) return;

    const lat = place.geometry.location.lat();
    const lng = place.geometry.location.lng();

    setCoords({ lat, lng });
    setPlaceName(place.formatted_address || place.name || "");
    setQuery(place.formatted_address || place.name || "");
    setIsOpen(false);
  };

  // ✅ Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (loadError) return <p>Error loading Google Maps</p>;
  if (!isLoaded) return <p>Loading location tools...</p>;

  return (
    <div
      className="flex gap-2 items-center relative px-1 py-1"
    >
      {/* 🔘 Trigger button */}
      <div
        className="flex items-center gap-2 cursor-pointer"
        onClick={() => setIsOpen((prev) => !prev)}
        ref={dropdownRef}
      >
        <Locate />
        <span className="text-sm pr-5 truncate max-w-[150px]">{placeName}</span>
        <ChevronDown />
      </div>

      {/* ⬇️ Dropdown content */}
      {isOpen && (
        <div
          className="absolute top-8 w-3/5 text-black bg-white shadow-lg rounded-md p-3 flex flex-col gap-2 z-50"
          onClick={(e) => e.stopPropagation()}
        >
          <Autocomplete onLoad={onLoad} onPlaceChanged={onPlaceChanged}>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search a location..."
              className="border border-gray-300 rounded-md p-2 w-full"
            />
          </Autocomplete>

          {coords && (
            <div className="text-xs text-gray-600 mt-2">
              <p>Latitude: {coords.lat}</p>
              <p>Longitude: {coords.lng}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SelectLocation;
