import type {
  CategoryFormType,
  SubCategoryFormType,
} from "@/components/AdminForm/types/categoryFormType";
import apiClient from "@/lib/apiClient";

const createCategory = async ({ formData }: { formData: CategoryFormType }) => {
  await apiClient.post("/categories", formData);
};

const getCategories = async () => {
  const response = await apiClient.get("/categories");
  return response.data;
};

const deleteCategory = async (id: string) => {
  await apiClient.delete(`/categories/${id}`);
};

const createSubCategory = async ({ formData }: { formData: SubCategoryFormType }) => {
  await apiClient.post("/categories/sub", formData);
};

const getSubCategories = async () => {
  const response = await apiClient.get("/categories/sub");
  return response.data.data;
};

const deleteSubCategory = async (id: string) => {
  await apiClient.delete(`/categories/sub/${id}`);
};

export {
  createCategory,
  getCategories,
  createSubCategory,
  getSubCategories,
  deleteCategory,
  deleteSubCategory,
};
