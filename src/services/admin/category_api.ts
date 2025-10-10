import type {
  CategoryFormType,
  SubCategoryFormType,
} from "@/components/AdminForm/types/categoryFormType";
import apiClient from "@/lib/apiClient";
import type { ListQueryType } from "@/types/ListQueryType";

const createCategory = async ({ formData }: { formData: CategoryFormType }) => {
  await apiClient.post("/categories", formData);
};

const updateCategory = async ({
  categoryId,
  formData,
}: {
  categoryId: number;
  formData: CategoryFormType;
}) => {
  await apiClient.put(`/categories/${categoryId}`, formData);
};

const getCategories = async ({ page, limit, search }: ListQueryType) => {
  const response = await apiClient.get("/categories", {
    params: { page, limit, search },
  });
  return response.data;
};

const deleteCategory = async (id: string) => {
  await apiClient.delete(`/categories/${id}`);
};

const createSubCategory = async ({
  formData,
}: {
  formData: SubCategoryFormType;
}) => {
  await apiClient.post("/categories/sub", formData);
};

const updateSubCategory = async ({
  subCategoryId,
  formData,
}: {
  subCategoryId: number;
  formData: SubCategoryFormType;
}) => {
  await apiClient.put(`/categories/sub/${subCategoryId}`, formData);
};

const getSubCategories = async ({ page, limit, search }: ListQueryType) => {
  const response = await apiClient.get("/categories/sub", {
    params: { page, limit, search },
  });
  return response.data.data;
};

const deleteSubCategory = async (id: string) => {
  await apiClient.delete(`/categories/sub/${id}`);
};

export {
  getCategories,
  createCategory,
  deleteCategory,
  updateCategory,
  getSubCategories,
  createSubCategory,
  deleteSubCategory,
  updateSubCategory,
};
