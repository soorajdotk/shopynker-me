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

  useEffect(() => {
    if (!navigator.geolocation) {
      const msg = "Geolocation is not supported by your browser";
      setError(msg);
      toast.error(msg);
      return;
    }

    // const toastId = toast.info("Getting your location...", {
    //   autoClose: false, // stays open until resolved
    // });

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        // toast.dismiss(toastId);
        // toast.success("Location retrieved successfully ✅");
      },
      (err) => {
        setError(err.message);
        // toast.dismiss(toastId);
        toast.error(`Failed to get location: ${err.message}`);
      }
    );
  }, []);

  console.log("location", location);

  return { location, error };
}
