import React, { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import SearchBar from "../Search/SearchBar";
import { useQuery } from "@tanstack/react-query";
import { yupResolver } from "@hookform/resolvers/yup";
import { getAllProducList } from "@/services/shop/shop_api";
import type { ExistingProductType } from "./types/ProductFormData";
import { existingProductSchema } from "./validationSchema/existingProductSchema";
import { X, Check } from "lucide-react";
import Input from "../ui/Input";

const PRODUCT_COUNT_LIMIT = 10;

const AddExistingProduct = ({
  setNewProduct,
}: {
  setNewProduct: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const [search, setSearch] = useState<string>("");
  const [page, setPage] = useState<number>(1);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["products", search, PRODUCT_COUNT_LIMIT, page],
    queryFn: () =>
      getAllProducList({ limit: PRODUCT_COUNT_LIMIT, page, search }),
  });

  const {
    setValue,
    register,
    reset,
    getValues,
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

  const handleProductSelect = (product: any) => {
    setSelectedProduct(product);
    // Use setValue instead of reset to update form fields without a full reset
    setValue("productId", product.id, { shouldValidate: true });
    setValue("price", product.defaultPrice || undefined, {
      shouldValidate: true,
    });
    setValue("offerPrice", undefined, { shouldValidate: true });
    setValue("stock", undefined, { shouldValidate: true });
  };

  const handleClearSelection = () => {
    setSelectedProduct(null);
    // Reset is appropriate here to clear the form
    reset();
  };

  const onSubmit = (formData: any) => {
    console.log(formData, "submission data");
    console.log(getValues(), "get values");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4 p-4 h-[500px]"
    >
      {!selectedProduct ? (
        <>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">
              Select Product
            </label>
            <SearchBar onSearch={(query: string) => setSearch(query)} />
          </div>

          <div className="flex-1 min-h-0">
            <div
              style={{ scrollbarWidth: "none" }}
              className="flex flex-col gap-2 h-full overflow-y-auto bg-gray-50 rounded-lg p-3"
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
                data?.data.map((product: any) => (
                  <div
                    key={product.id}
                    onClick={() => handleProductSelect(product)}
                    className="bg-white hover:bg-blue-50 cursor-pointer py-3 px-4 rounded-lg border border-gray-200 transition-colors duration-200 hover:border-blue-300"
                  >
                    <div className="font-medium text-gray-900">
                      {product.name}
                    </div>
                    {product.description && (
                      <div className="text-sm text-gray-500 mt-1">
                        {product.description}
                      </div>
                    )}
                    {product.price && (
                      <div className="text-sm font-medium text-green-600 mt-1">
                        ${product.price}
                      </div>
                    )}
                  </div>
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
                    <h3 className="font-medium text-gray-900">
                      {selectedProduct.name}
                    </h3>
                    {selectedProduct.description && (
                      <p className="text-sm text-gray-600 mt-1">
                        {selectedProduct.description}
                      </p>
                    )}
                    {selectedProduct.price && (
                      <p className="text-sm font-medium text-green-600 mt-1">
                        ${selectedProduct.price}
                      </p>
                    )}
                    <p className="text-xs text-gray-500 mt-2">
                      Product ID: {selectedProduct.id}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleClearSelection}
                  className="flex-shrink-0 p-1 text-gray-400 hover:text-gray-600 transition-colors duration-200"
                  title="Clear selection"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Additional form fields */}
          <div className="space-y-4">
            <Input<ExistingProductType>
              label="Product ID"
              type="number"
              inputName="productId"
              register={register}
              required={true}
              errors={errors}
              placeholder="Enter the product ID"
            />
            <Input<ExistingProductType>
              label="Price"
              type="number"
              inputName="price"
              register={register}
              required={true}
              errors={errors}
              placeholder="Enter the price"
            />

            <Input<ExistingProductType>
              label="Offer Price"
              type="number"
              inputName="offerPrice"
              register={register}
              required={false}
              errors={errors}
              placeholder="Enter the offer price"
            />

            <Input<ExistingProductType>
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
              // onClick={handleClearSelection}
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg py-2 px-4 font-medium transition-colors duration-200"
            >
              Change Product
            </button>
            <button
              type="submit"
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-2 px-4 font-medium transition-colors duration-200"
            >
              Add Product
            </button>
          </div>
        </>
      )}
    </form>
  );
};

export default AddExistingProduct;
