import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { generateTimeOptions } from "@/utils/formatTime";

const TIME_OPTIONS = generateTimeOptions();
const TimeDropdown = ({
  value,
  onChange,
  placeholder,
  error,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  error?: {
    message?: string;
  };
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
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
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <div
        className={`border p-2 rounded outline-none bg-white cursor-pointer flex items-center justify-between ${
          error ? "border-red-500" : "border-gray-300"
        }`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className={value ? "text-black" : "text-[#989898]"}>
          {value || placeholder}
        </span>
        <ChevronDown
          className={`w-4 h-4 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </div>

      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-white border rounded-md shadow-lg max-h-48 overflow-y-auto">
          {TIME_OPTIONS.map((timeOption) => (
            <div
              key={timeOption}
              className={`p-2 cursor-pointer hover:bg-gray-100 ${
                value === timeOption ? "bg-blue-50 text-blue-600" : ""
              }`}
              onClick={() => {
                onChange(timeOption);
                setIsOpen(false);
              }}
            >
              {timeOption}
            </div>
          ))}
        </div>
      )}

      {error && <p className="text-red-500 text-sm mt-1">{error.message}</p>}
    </div>
  );
};

export default TimeDropdown;
