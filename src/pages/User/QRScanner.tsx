import { getQRCoins } from "@/services/public/public_api";
import { useMutation } from "@tanstack/react-query";
import { ChevronLeft } from "lucide-react";
import React, { useEffect, useState } from "react";
import QrReader from "react-qr-reader-es6";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

type QRDataType = { app: string; referralCode: string };

const QRScanner: React.FC = () => {
  const [location, setLocation] = useState<string>();
  const [hasScanned, setHasScanned] = useState(false); // ✅ flag to prevent multiple scans
  const navigate = useNavigate();
  console.log(location);

  // ✅ Get user location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setLocation(`${latitude},${longitude}`);
        },
        (error) => {
          console.error("Geolocation error:", error);
          toast.error("Failed to get location");
        }
      );
    } else {
      toast.error("Geolocation not supported by your browser");
    }
  }, []);

  // ✅ Mutation
  const mutation = useMutation({
    mutationFn: ({
      location,
      referralCode,
    }: {
      location: string;
      referralCode: string;
    }) => getQRCoins(location, referralCode),
    onSuccess: (data) => {
      toast.success(data?.message || "QR scan successful!");
      navigate("/");
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: (err: any) => {
      console.error("Mutation error:", err);
      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Something went wrong while scanning QR code";
      toast.error(message);
      navigate("/");
    },
  });

  // ✅ Handle QR scan result (one-time)
  const handleScan = (data: string | null) => {
    if (!data || hasScanned) return; // prevent duplicates or empty reads

    setHasScanned(true); // immediately lock scanning

    try {
      const parsedData: QRDataType = JSON.parse(data);

      if (parsedData.app !== "shopynker") {
        toast.error("Invalid QR code.");
        setHasScanned(false); // allow retry
        return;
      }

      if (!location) {
        toast.error(
          "Location not available. Please enable location and retry."
        );
        setHasScanned(false); // allow retry
        return;
      }

      // ✅ Trigger backend mutation
      mutation.mutate({ location, referralCode: parsedData.referralCode });
    } catch (err) {
      console.error("QR parsing error:", err);
      toast.error("Invalid or unreadable QR code.");
      setHasScanned(false); // allow retry if QR was invalid
    }
  };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleError = (err: any) => {
    console.error("QR Reader Error:", err);
    toast.error(err?.message || "Camera access failed");
  };

  return (
    <section className="px-3 pt-5 overflow-hidden flex flex-col gap-5 w-full pb-20">
      {/* Header */}
      <div className="flex items-center py-5 justify-center w-full">
        <ChevronLeft
          onClick={() => navigate("/")}
          className="absolute left-5 p-2 size-8 rounded-full bg-[#F9F9F9] cursor-pointer"
        />
        <h2 className="text-xl font-semibold">Scan QR</h2>
      </div>

      <div className="relative px-5">
        <div className="rounded-2xl overflow-hidden relative">
          <QrReader
            delay={300}
            onError={handleError}
            onScan={handleScan}
            facingMode="environment"
            showViewFinder={false}
            style={{ width: "100%" }}
          />

          {/* Overlay */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-0 right-0 bg-black/50 h-[calc(50%-80px)]"></div>
            <div className="absolute bottom-0 left-0 right-0 bg-black/50 h-[calc(50%-80px)]"></div>
            <div className="absolute top-[calc(50%-80px)] bottom-[calc(50%-80px)] left-0 bg-black/50 w-[calc(50%-80px)]"></div>
            <div className="absolute top-[calc(50%-80px)] bottom-[calc(50%-80px)] right-0 bg-black/50 w-[calc(50%-80px)]"></div>

            {/* Scanner Box */}
            <div className="absolute top-1/2 left-1/2 w-40 h-40 -translate-x-1/2 -translate-y-1/2">
              <div className="absolute -top-1 -left-1 w-6 h-6 border-t-4 border-l-4 border-green-500"></div>
              <div className="absolute -top-1 -right-1 w-6 h-6 border-t-4 border-r-4 border-green-500"></div>
              <div className="absolute -bottom-1 -left-1 w-6 h-6 border-b-4 border-l-4 border-green-500"></div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-4 border-r-4 border-green-500"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QRScanner;
