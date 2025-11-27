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
  const [hasScanned, setHasScanned] = useState(false);
  const navigate = useNavigate();

  // ------------------------
  // GET LOCATION
  // ------------------------
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setLocation(`${latitude},${longitude}`);
        },
        () => toast.error("Failed to get location")
      );
    } else {
      toast.error("Geolocation not supported by your browser");
    }
  }, []);

  // ------------------------
  // BACKEND MUTATION
  // ------------------------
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
    
    // eslint-disable-next-line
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

  // ------------------------
  // QR SCAN HANDLER
  // ------------------------
  const handleScan = (data: string | null) => {
    if (!data || hasScanned) return;

    setHasScanned(true);

    try {
      const parsedData: QRDataType = JSON.parse(data);

      if (parsedData.app !== "shopynker") {
        toast.error("Invalid QR code.");
        setHasScanned(false);
        return;
      }

      if (!location) {
        toast.error("Location not available. Please enable location.");
        setHasScanned(false);
        return;
      }

      mutation.mutate({ location, referralCode: parsedData.referralCode });
    } catch {
      toast.error("Invalid QR code format.");
      setHasScanned(false);
    }
  };

  const handleError = (err: unknown) => {
    console.error("QR Reader Error:", err);
    toast.error("Camera access failed");
  };

  return (
    <section className="min-h-screen bg-white flex flex-col overflow-hidden">
      
      {/* HEADER */}
      <div className="flex items-center justify-center w-full px-3 py-4 sm:py-5 relative">
        <ChevronLeft
          onClick={() => navigate("/")}
          className="absolute left-3 sm:left-5 p-2 w-8 h-8 rounded-full bg-gray-100 cursor-pointer hover:bg-gray-200"
        />
        <h2 className="text-lg sm:text-xl font-semibold">Scan QR</h2>
      </div>

      {/* SCANNER AREA */}
      <div className="flex-1 flex justify-center px-4 py-10 sm:px-6 pb-20">
        <div className="w-full max-w-md">
          <div className="rounded-2xl overflow-hidden relative bg-black aspect-square">
            
            {/* QR CAMERA VIEW */}
            <QrReader
              delay={300}
              onError={handleError}
              onScan={handleScan}
              facingMode="environment"
              showViewFinder={false}
              style={{ width: "100%", height: "100%" }}
            />

            {/* DARK OVERLAY CORNERS (Responsive) */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-0 left-0 right-0 bg-black/50 h-[calc(50%-80px)] sm:h-[calc(50%-100px)]"></div>
              <div className="absolute bottom-0 left-0 right-0 bg-black/50 h-[calc(50%-80px)] sm:h-[calc(50%-100px)]"></div>
              <div className="absolute top-[calc(50%-80px)] bottom-[calc(50%-80px)] left-0 bg-black/50 w-[calc(50%-80px)] sm:w-[calc(50%-100px)]"></div>
              <div className="absolute top-[calc(50%-80px)] bottom-[calc(50%-80px)] right-0 bg-black/50 w-[calc(50%-80px)] sm:w-[calc(50%-100px)]"></div>

              {/* SCAN BOX (fully responsive) */}
              <div className="absolute top-1/2 left-1/2 w-40 h-40 sm:w-48 sm:h-48 md:w-60 md:h-60 -translate-x-1/2 -translate-y-1/2">
                <div className="absolute -top-1 -left-1 w-6 h-6 sm:w-7 sm:h-7 border-t-4 border-l-4 border-green-500"></div>
                <div className="absolute -top-1 -right-1 w-6 h-6 sm:w-7 sm:h-7 border-t-4 border-r-4 border-green-500"></div>
                <div className="absolute -bottom-1 -left-1 w-6 h-6 sm:w-7 sm:h-7 border-b-4 border-l-4 border-green-500"></div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 sm:w-7 sm:h-7 border-b-4 border-r-4 border-green-500"></div>

                {/* Animated Scan Line */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-green-500 animate-scan"></div>
              </div>
            </div>
          </div>

          {/* TEXT BELOW SCANNER */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">Align the QR code inside the box</p>
            <p className="text-xs text-gray-500 mt-1">
              {location ? "Location detected ✓" : "Detecting location..."}
            </p>
          </div>
        </div>
      </div>

      {/* ANIMATION KEYFRAMES */}
      <style>{`
        @keyframes scan {
          0% { transform: translateY(0); }
          100% { transform: translateY(160px); }
        }
        @media (min-width: 640px) {
          @keyframes scan {
            0% { transform: translateY(0); }
            100% { transform: translateY(192px); }
          }
        }
        @media (min-width: 768px) {
          @keyframes scan {
            0% { transform: translateY(0); }
            100% { transform: translateY(240px); }
          }
        }
        .animate-scan {
          animation: scan 2s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default QRScanner;
