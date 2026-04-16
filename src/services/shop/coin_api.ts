import type { AssignCoinType } from "@/components/Coin/type/AssignCoinType";
import apiClient from "@/lib/apiClient";
import type { ListQueryType } from "@/types/ListQueryType";
import { isAxiosError } from "axios";
import { toast } from "react-toastify";

const getUserList = async ({ limit, page, search }: ListQueryType) => {
  const response = await apiClient.get("/users", {
    params: { limit, page, search },
  });

  return response.data;
};

const assignCoin = async (formData: AssignCoinType) => {
  try {
    const response = await apiClient.post("/coins", formData);
    toast.success("Coin assigned");
    return response.status;
  } catch (err) {
    if (isAxiosError(err)) {
      const message = err.response?.data?.message || "Something went wrong";
      toast.error(message);
    } else {
      toast.error("An unknown error occurred");
    }
  }
};

const getShopCoinRecipients = async ({ limit, page, search, shopId }: ListQueryType & { shopId?: string }) => {
  const response = await apiClient.get("/coins/assigned", {
    params: { limit, page, search, shopId },
  });
  return response.data;
};

export { getUserList, assignCoin, getShopCoinRecipients };
