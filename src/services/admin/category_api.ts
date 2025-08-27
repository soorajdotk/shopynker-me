import type { CategoryFormType } from "@/components/AdminForm/types/categoryFormType";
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

const createSubCategory = async (data: any) => {
  await apiClient.post("/categories/sub", data);
};

const getSubCategories = async () => {
  const response = await apiClient.get("/categories/sub");
  return response.data;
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
