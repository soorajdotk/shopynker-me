import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

type Location = {
  lat: number | null;
  lng: number | null;
};

export function useCurrentLocation() {
  const [location, setLocation] = useState<Location>({ lat: null, lng: null });
  const [error, setError] = useState<string | null>(null);
  const [isError, setIsError] = useState<boolean>(false);

  useEffect(() => {
    if (!navigator.geolocation) {
      const msg = "Geolocation is not supported by your browser";
      setError(msg);
      toast.error(msg);
      setIsError(true);
      return;
    }

    const handleSuccess = (position: GeolocationPosition) => {
      setLocation({
        lat: position.coords.latitude,
        lng: position.coords.longitude,
      });
    };

    const handleError = (err: GeolocationPositionError) => {
      let msg = "";

      switch (err.code) {
        case err.PERMISSION_DENIED:
          msg = "Please enable location permission.";
          break;
        case err.POSITION_UNAVAILABLE:
          msg = "Location information is unavailable.";
          break;
        case err.TIMEOUT:
          msg = "Request for location timed out.";
          break;
        default:
          msg = "An unknown error occurred while retrieving location.";
      }

      setError(msg);
      setIsError(true);
    };

    navigator.geolocation.getCurrentPosition(handleSuccess, handleError);
  }, []);

  return { location, error, isError };
}
