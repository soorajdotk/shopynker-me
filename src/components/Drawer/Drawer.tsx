import { X } from "lucide-react";

export interface DrawerItem {
  label: string;
  onClick?: () => void;
  danger?: boolean;
}

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  items?: DrawerItem[]; // ✅ make items optional
}

export default function Drawer({ open, onClose, items = [] }: DrawerProps) {
  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/40 z-30 transition-opacity duration-300 ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg z-40 transform transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="font-semibold text-lg">Menu</h3>
          <X className="cursor-pointer" onClick={onClose} />
        </div>
        <div className="p-4 flex flex-col gap-4">
          {items.map((item, idx) => (
            <button
              key={idx}
              className={`text-left ${item.danger ? "text-red-500" : ""}`}
              onClick={item.onClick}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
