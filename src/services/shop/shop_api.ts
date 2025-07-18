import apiClient from "@/lib/apiClient";

const registerShop = async (data: any) => {
  const response = await apiClient.post("/shops", data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

const addProduct = async (data: any) => {
  const response = await apiClient.post("/products", data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

export { registerShop, addProduct };
