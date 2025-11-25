import React from "react";
import { Apple, Trash2 } from "lucide-react";

interface SelectedProductCardProps {
  product: {
    id: number;
    name: string;
    image: null | string;
    quantity?: number;
    category: null | string;
    subCategory: null | string;
    price: number;
  };
  onClear: () => void;
}

const SelectedProductCard: React.FC<SelectedProductCardProps> = ({
  product,
  onClear,
}) => {
  if (!product) return null;

  return (
    <div className="rounded-xl border border-gray-200 flex items-center p-3 gap-3 bg-white">
      {/* Icon / Image placeholder */}
      <div className="w-14 h-14 rounded-lg bg-gray-100 overflow-hidden flex items-center justify-center">
        {product.image ? (
          <img src={product.image} className="object-cover h-full " />
        ) : (
          <Apple className="w-6 h-6 text-black" />
        )}
      </div>

      {/* Product Details */}
      <div className="flex-1">
        <h3 className="font-semibold text-sm text-gray-900">{product.name}</h3>
        {product.quantity !== undefined && (
          <p className="text-xs text-gray-500">{product.quantity}</p>
        )}
        <p className="text-sm font-semibold mt-1">₹{product.price ?? 0}</p>
      </div>

      {/* Delete button */}
      <button
        onClick={onClear}
        className="p-1 text-gray-500 hover:text-red-500 transition-colors"
        title="Remove product"
      >
        <Trash2 className="w-5 h-5" />
      </button>
    </div>
  );
};

export default SelectedProductCard;
