import type {
  ProductItemProps,
  UpdateProductType,
} from "./types/ProductFormData";
import InputBox from "../ui/InputBox";
import Textarea from "../ui/Textarea";
import { SheetClose } from "../ui/sheet";
import { useForm } from "react-hook-form";
import { useEffect, useRef } from "react";
import { useAuth } from "@/context/AuthContext";
import { yupResolver } from "@hookform/resolvers/yup";
import { useShopProductActions } from "@/hooks/useShopProductActions";
import { updateProductSchema } from "./validationSchema/updateProductSchema";

const UpdateProduct = ({ product }: { product: ProductItemProps }) => {
  const { user } = useAuth();
  const closeRef = useRef<HTMLButtonElement>(null);
  const { update, updated, updating } = useShopProductActions();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UpdateProductType>({
    resolver: yupResolver(updateProductSchema),
    mode: "onChange",
    defaultValues: {
      price: product.price,
      offerPrice: product.offerPrice,
      stock: product.stock,
      description: product.description,
    },
  });

  const onSubmit = (data: UpdateProductType) => {
    update({
      productId: product.id,
      shopId: user?.publicId || "",
      formData: data,
    });
  };

  useEffect(() => {
    if (updated) {
      closeRef.current?.click();
    }
  }, [updated]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-2 p-2 overflow-y-scroll"
    >
      <div className="flex items-center gap-5 bg-[#F9F9F9] p-2 rounded-lg">
        {product.cover && (
          <img
            src={product.cover}
            className="object-cover w-28 h-24 rounded-lg"
          />
        )}
        <span>{product.name}</span>
      </div>

      <InputBox<UpdateProductType>
        label="Price"
        type="number"
        inputName="price"
        register={register}
        required={true}
        placeholder="Price"
        errors={errors}
      />

      <InputBox<UpdateProductType>
        label="Offer Price"
        type="number"
        inputName="offerPrice"
        register={register}
        required={false}
        placeholder="Offer Price"
        errors={errors}
      />

      <InputBox<UpdateProductType>
        label="Stock"
        type="number"
        inputName="stock"
        register={register}
        required={false}
        placeholder="Stock"
        errors={errors}
      />

      <Textarea<UpdateProductType>
        label="Description"
        inputName="description"
        register={register}
        required={false}
        placeholder="Describe your product"
        errors={errors}
      />

      <SheetClose asChild>
        <button ref={closeRef} className="hidden" />
      </SheetClose>

      <input
        type="submit"
        disabled={updating}
        value={`${updating ? "Updating..." : "Update Product"}`}
        className="bg-[#2563EB] rounded-md flex items-center gap-2 text-[#fff] p-3 justify-center my-2 select-none cursor-pointer"
      />
    </form>
  );
};

export default UpdateProduct;
