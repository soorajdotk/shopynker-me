import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm, FormProvider } from "react-hook-form";
import { registerShop } from "@/services/shop/shop_api";
import ShopFormOne from "@/components/Register/ShopFormOne";
import ShopFormTwo from "@/components/Register/ShopFormTwo";
import ShopFormThree from "@/components/Register/ShopFormThree";
import NextBtn from "@/components/Register/elements/NextBtn";
import PreviousBtn from "@/components/Register/elements/PreviousBtn";
import type { ShopFormData } from "@/components/Register/types/ShopFormData";
import { shopSchema } from "@/components/Register/validationSchemas/shopSchema";

const ShopRegister = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const methods = useForm<ShopFormData>({
    resolver: yupResolver(shopSchema),
    mode: "onChange",
    defaultValues: {
      profileImage: null,
      name: null,
      username: null,
      phone: null,
      landmark: null,
      categories: [],
      location: null,
      whatsapp: null,
      email: null,
      website: null,
      gstNumber: null,
      about: null,
      district: null,
      constituency: null,
      address: null,
      unit: null,
      bio: null,
      facebook: null,
      instagram: null,
      password: null,
      confirmPassword: null,
    },
  });

  const handleNext = async () => {
    let stepFields: (keyof ShopFormData)[] = [];

    if (step === 1) {
      stepFields = [
        "name",
        "username",
        "profileImage",
        "phone",
        "location",
        "categories",
      ];
    } else if (step === 2) {
      stepFields = [
        "whatsapp",
        "facebook",
        "instagram",
        "email",
        "website",
        "gstNumber",
        "about",
      ];
    } else if (step === 3) {
      stepFields = [
        "district",
        "constituency",
        "address",
        "landmark",
        "password",
        "confirmPassword",
      ];
    }

    const isValid = await methods.trigger(stepFields);

    if (isValid && step < 3) {
      setStep(step + 1);
    }
  };

  const handlePrevious = () => {
    if (step > 1) setStep(step - 1);
  };

  const onSubmit = async (formData: ShopFormData) => {
    const res = await registerShop(formData);
    if (res === 201) navigate("/login");
  };

  if (user) navigate("/");

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        className="flex flex-col items-center gap-1 py-2"
      >
        <h1 className="text-2xl font-semibold pt-4">Shop Registration</h1>

        <span className="text-[#00000080] text-sm">
          Step {step} of 3 – Let's set up your shop profile
        </span>

        <div className="h-4 w-11/12 my-3 rounded-3xl overflow-hidden bg-[#E5E7EB]">
          <div
            className="h-full rounded-3xl bg-[#2563EB]"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>

        {step === 1 && (
          <ShopFormOne
            imagePreview={imagePreview}
            setImagePreview={setImagePreview}
          />
        )}
        {step === 2 && <ShopFormTwo />}
        {step === 3 && <ShopFormThree />}

        <div className="flex justify-between w-11/12 pt-4">
          <PreviousBtn onPreviousClick={handlePrevious} />
          {step === 3 ? (
            <button
              type="submit"
              className="text-white bg-[#2563EB] py-2 px-4 rounded-md text-sm cursor-pointer select-none"
            >
              Complete Registration
            </button>
          ) : (
            <NextBtn onNextClick={handleNext} />
          )}
        </div>
      </form>
    </FormProvider>
  );
};

export default ShopRegister;
