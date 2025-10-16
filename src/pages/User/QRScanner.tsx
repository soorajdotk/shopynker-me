import apiClient from "@/lib/apiClient";
import { getQRCoins } from "@/services/public/public_api";
import { useMutation } from "@tanstack/react-query";
import { ChevronLeft } from "lucide-react";
import React, { useEffect, useState } from "react";
import QrReader from "react-qr-reader-es6";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const QRScanner: React.FC = () => {
  const [result, setResult] = useState<string>("No result yet");
  const [location, setLocation] = useState<string>();
  const navigate = useNavigate();

  // ✅ Get location once when component mounts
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

  // ✅ Mutation function
  const mutation = useMutation({
    mutationFn: getQRCoins,
    onSuccess: (data) => {
      toast.success(data?.message || "QR scan successful!");
      setResult(data?.message || "Scan successful!");
    },
    onError: (err: any) => {
      console.error("Mutation error:", err);
      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Something went wrong while scanning QR code";
      toast.error(message);
      setResult(message);
    },
  });

  // ✅ Handle QR scan result
  const handleScan = (data: string | null) => {
    if (data) {
      setResult(`Scanned code: ${data}`);
      mutation.mutate(); // pass QR code to mutation
    }
  };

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
        {/* Scanner */}
        <div className="rounded-2xl overflow-hidden relative">
          <QrReader
            delay={300}
            onError={handleError}
            onScan={handleScan}
            facingMode="environment"
            showViewFinder={false}
            style={{ width: "100%" }}
          />

          {/* Custom Overlay */}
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

        {/* Result */}
        <p className="mt-10 text-center font-semibold">{result}</p>
      </div>
    </section>
  );
};

export default QRScanner;
