import { useNavigate } from "react-router-dom";
import ShopForm from "@/components/ShopForm";
import { registerShop } from "@/services/shop/shop_api";
import type { ShopFormData } from "@/components/Register/types/ShopFormData";

const ShopPartRegistration = () => {
  const navigate = useNavigate();

  const onSubmit = async (data: ShopFormData) => {
    const res = await registerShop(data);
    if (res === 201) navigate("/login");
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <ShopForm onSubmit={onSubmit} submitText="Create Shop Account" />
    </div>
  );
};

export default ShopPartRegistration;
