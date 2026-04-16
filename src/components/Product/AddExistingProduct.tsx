import InputBox from "../ui/InputBox";
import ProductCard from "./ProductCard";
import { SheetClose } from "../ui/sheet";
import { useForm } from "react-hook-form";
import SearchBar from "../Search/SearchBar";
import { useAuth } from "@/context/AuthContext";
import { useQuery } from "@tanstack/react-query";
import { yupResolver } from "@hookform/resolvers/yup";
import SelectedProductCard from "./SelectProductCard";
import React, { useEffect, useRef, useState } from "react";
import { getAllProducList } from "@/services/shop/products_api";
import type { ExistingProductType } from "./types/ProductFormData";
import { useShopProductActions } from "@/hooks/useShopProductActions";
import { existingProductSchema } from "./validationSchema/existingProductSchema";

const PRODUCT_COUNT_LIMIT = 10;
const PRODUCT_PAGE_LIMIT = 1;

type ProductItem = {
  id: number;
  name: string;
  image: null | string;
  quantity?: number;
  category: null | string;
  subCategory: null | string;
  price: number;
};

const AddExistingProduct = ({
  setNewProduct,
  isStandalone = false,
}: {
  setNewProduct: React.Dispatch<React.SetStateAction<boolean>>;
  isStandalone?: boolean;
}) => {
  const { user } = useAuth();
  const [search, setSearch] = useState<string>("");
  const page = PRODUCT_PAGE_LIMIT;
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const { create, created, creating } = useShopProductActions();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["products", search, PRODUCT_COUNT_LIMIT, page],
    queryFn: () =>
      getAllProducList({ limit: PRODUCT_COUNT_LIMIT, page, search }),
  });

  const {
    setValue,
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<ExistingProductType>({
    resolver: yupResolver(existingProductSchema),
    mode: "onChange",
    defaultValues: {
      price: undefined,
      offerPrice: undefined,
      stock: undefined,
      productId: undefined,
    },
  });

  const handleProductSelect = (product: ProductItem) => {
    setSelectedProduct(product);
    setValue("productId", product.id, { shouldValidate: true });
    setValue("price", product.price || undefined, {
      shouldValidate: true,
    });
    setValue("offerPrice", undefined, { shouldValidate: true });
    setValue("stock", undefined, { shouldValidate: true });
  };

  const handleClearSelection = () => {
    setSelectedProduct(null);
    reset();
  };

  const onSubmit = async (formData: ExistingProductType) => {
    create({
      shopId: user?.publicId || "",
      formData,
    });
  };

  useEffect(() => {
    if (created) {
      closeRef.current?.click();
    }
  }, [created]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 p-4 max-h-[80vh] overflow-y-auto">
      {!selectedProduct ? (
        <>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">
              Select Product
            </label>
            <SearchBar
              placeholder="Search product..."
              onSearch={(query: string) => setSearch(query)}
            />
          </div>

          <div className="flex-1 min-h-0">
            <div
              style={{ scrollbarWidth: "none" }}
              className="flex flex-col gap-2 max-h-[50vh] overflow-y-auto bg-gray-50 rounded-lg p-3"
            >
              {isLoading ? (
                <div className="flex items-center justify-center h-20 text-gray-500">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                  <span className="ml-2">Loading products...</span>
                </div>
              ) : isError ? (
                <div className="flex items-center justify-center h-20 text-red-500">
                  Error loading products
                </div>
              ) : data?.data?.length === 0 ? (
                <div className="flex items-center justify-center h-20 text-gray-500">
                  No products found
                </div>
              ) : (
                data?.data.map((product: ProductItem) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onSelect={handleProductSelect}
                  />
                ))
              )}
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-gray-200">
            <span className="text-sm text-gray-600">
              Product not found in the list?
            </span>
            <button
              type="button"
              onClick={() => setNewProduct(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-200"
            >
              Add New Product
            </button>
          </div>
        </>
      ) : (
        <>
          <SelectedProductCard
            product={selectedProduct}
            onClear={handleClearSelection}
          />

          {/* Additional form fields */}
          <div className="space-y-4">
            <InputBox<ExistingProductType>
              label="Product ID"
              type="number"
              inputName="productId"
              register={register}
              required={true}
              errors={errors}
              placeholder="Enter the product ID"
            />
            <InputBox<ExistingProductType>
              label="Price"
              type="number"
              inputName="price"
              register={register}
              required={true}
              errors={errors}
              placeholder="Enter the price"
            />

            <InputBox<ExistingProductType>
              label="Offer Price"
              type="number"
              inputName="offerPrice"
              register={register}
              required={false}
              errors={errors}
              placeholder="Enter the offer price"
            />

            <InputBox<ExistingProductType>
              label="Stock"
              type="number"
              inputName="stock"
              register={register}
              required={false}
              errors={errors}
              placeholder="Enter the stock"
            />
          </div>

          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={handleClearSelection}
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg py-2 px-4 font-medium transition-colors duration-200"
            >
              Change Product
            </button>
            {!isStandalone ? (
              <SheetClose asChild>
                <button ref={closeRef} className="hidden" />
              </SheetClose>
            ) : (
              <button ref={closeRef} className="hidden" />
            )}
            <button
              type="submit"
              disabled={creating}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-2 px-4 font-medium transition-colors duration-200"
            >
              {creating ? "Adding..." : "Add Product"}
            </button>
          </div>
        </>
      )}
    </form>
  );
};

export default AddExistingProduct;
