import React from "react";
import { Check, X } from "lucide-react";

interface SelectedProductCardProps {
  product: {
    id: number | string;
    name: string;
    defaultPrice?: number;
  };
  onClear: () => void;
}

const SelectedProductCard: React.FC<SelectedProductCardProps> = ({
  product,
  onClear,
}) => {
  if (!product) return null;

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-gray-700">
        Selected Product
      </label>
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <Check className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">{product.name}</h3>

              <p className="text-xs text-gray-500 mt-2">
                Product ID: {product.id}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClear}
            className="flex-shrink-0 p-1 text-gray-400 hover:text-gray-600 transition-colors duration-200"
            title="Clear selection"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SelectedProductCard;
