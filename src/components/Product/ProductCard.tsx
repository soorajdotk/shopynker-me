import React from "react";

interface ProductCardProps {
  product: {
    id: number;
    name: string;
    image: null | string;
    category: null | string;
    subCategory: null | string;
    price: number;
  };
  onSelect: (product: {
    id: number;
    name: string;
    image: null | string;
    category: null | string;
    subCategory: null | string;
    price: number;
  }) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onSelect }) => {
  return (
    <div
      key={product.id}
      onClick={() => onSelect(product)}
      className="bg-white hover:bg-blue-50 cursor-pointer py-3 px-4 rounded-lg  transition-colors duration-200 hover:border-blue-300"
    >
      <span className="font-medium text-gray-900">{product.name}</span>
    </div>
  );
};

export default ProductCard;
