import Input from "../ui/Input";
import Select from "../ui/Select";
import Textarea from "../ui/Textarea";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { productSchema } from "./validationSchema/ProductSchema";
import type { ProductFormData } from "./types/ProductFormData";
import { addProduct } from "@/services/shop/shop_api";
import { categories } from "@/constants/category";

const AddProduct = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProductFormData>({
    resolver: yupResolver(productSchema),
    mode: "onChange",
    defaultValues: {
      name: null,
      categoryId: null,
      subCategoryId: null,
      stock: null,
      description: null,
      price: null,
      offerPrice: null,
    },
  });

  const onSubmit = (data: ProductFormData) => {
    console.log(data);
    addProduct(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2 p-2">
      <Input<ProductFormData>
        label="Product Name"
        type="text"
        inputName="name"
        register={register}
        required={true}
        placeholder="Name"
        errors={errors}
      />

      <Select<ProductFormData>
        label="Category"
        inputName="categoryId"
        register={register}
        required={true}
        placeholder="Select a category"
        errors={errors}
        options={categories}
      />

      <Select<ProductFormData>
        label="Sub Category"
        inputName="subCategoryId"
        register={register}
        placeholder="Select a sub category"
        errors={errors}
        options={categories}
      />

      <Input<ProductFormData>
        label="Price"
        type="number"
        inputName="price"
        register={register}
        required={true}
        placeholder="Price"
        errors={errors}
      />

      <Input<ProductFormData>
        label="Offer Price"
        type="number"
        inputName="offerPrice"
        register={register}
        required={false}
        placeholder="Offer Price"
        errors={errors}
      />

      <Input<ProductFormData>
        label="Stock"
        type="number"
        inputName="stock"
        register={register}
        required={false}
        placeholder="Stock"
        errors={errors}
      />

      <Textarea<ProductFormData>
        label="Description"
        inputName="description"
        register={register}
        required={false}
        placeholder="Describe your product"
        errors={errors}
      />

      <input
        type="submit"
        value="Add Product"
        className="bg-[#2563EB] rounded-md flex items-center gap-2 text-[#fff]   p-3 justify-center my-2 select-none cursor-pointer"
      />
    </form>
  );
};

export default AddProduct;
