import { tick_icon } from "@/constants/IconExport";
import { Link } from "lucide-react";
import type React from "react";
import QRCode from "react-qr-code";

interface ShopQrProps {
  showQr: boolean;
  referenceCode: string;
  url: string;
}

const ShopQr: React.FC<ShopQrProps> = ({ showQr, referenceCode, url }) => {
  return (
    <div
      className={`flex  ${showQr ? "flex-col items-center gap-6" : "gap-2 items-center"} `}
    >
      <div className={`${showQr ? "w-48" : "w-10 shrink-0"} transition-all duration-1000 ease-in-out`}>
        <QRCode
          value={JSON.stringify({ app: "shopynker", referralCode: referenceCode })}
          size={256}
          style={{ height: "auto", maxWidth: "100%", width: "100%" }}
          viewBox={`0 0 256 256`}
        />
      </div>
      <div className="bg-[#f4f4f4] h-fit py-2 px-3 max-sm:px-2 flex gap-2 items-center rounded-3xl truncate">
        <Link className="w-4" />
        <span className="font-semibold text-sm min-w-32  truncate">{url}</span>
        {showQr && <img src={tick_icon} alt="tick icon" className="w-5" />}
      </div>
    </div>
  );
};

export default ShopQr;
