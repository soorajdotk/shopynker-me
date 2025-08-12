import { isAxiosError } from "axios";
import { toast } from "react-toastify";
import apiClient from "@/lib/apiClient";

const registerUser = async (formData: any) => {
  try {
    const response = await apiClient.post("/users", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    toast.success("Registration successful");
    return response.status;
  } catch (error) {
    console.error(error);
    if (isAxiosError(error)) {
      const message = error.response?.data?.message || "Invalid credentials";
      toast.error(message);
    } else {
      toast.error("An unknown error occurred");
    }
  }
};

const getNearByShops = async({
  lat, lng, distance
}: {lat: number, lng:number, distance?: number | null}) => {
  const response = await apiClient.get('/shops/nearby',
   {params:{
     lat, lng, distance
   }}
  )

  return response.data.data
}

export { registerUser, getNearByShops };
