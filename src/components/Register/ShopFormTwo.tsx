import { useFormContext } from "react-hook-form";

const ShopFormTwo = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <div className="w-11/12 flex flex-col gap-2 max-sm:text-sm">
      {/* Whatsapp */}
      <div className="flex flex-col gap-1">
        <label htmlFor="phone" className="flex items-center text-sm gap-1">
          Whatsapp
        </label>

        <input
          {...register("whatsapp")}
          placeholder="+91 XXXX XXX XXX"
          className="border py-2 px-3 bg-[#F4F4F5] placeholder:text-[#0000004D] rounded text-sm"
        />
        {errors.whatsapp && (
          <p className="text-red-500">{errors.whatsapp?.message?.toString()}</p>
        )}
      </div>

            {/* Facebook */}
      <div className="flex flex-col gap-1">
        <label htmlFor="phone" className="flex items-center text-sm gap-1">
          Facebook
        </label>

        <input
          {...register("facebook")}
          placeholder="https://www.facebook.com/shopname"
          className="border py-2 px-3 bg-[#F4F4F5] placeholder:text-[#0000004D] rounded text-sm"
        />
        {errors.facebook && (
          <p className="text-red-500">{errors.facebook?.message?.toString()}</p>
        )}
      </div>

            {/* instagram */}
      <div className="flex flex-col gap-1">
        <label htmlFor="phone" className="flex items-center text-sm gap-1">
          instagram
        </label>

        <input
          {...register("instagram")}
          placeholder="https://www.instagram.com/shopname"
          className="border py-2 px-3 bg-[#F4F4F5] placeholder:text-[#0000004D] rounded text-sm"
        />
        {errors.instagram && (
          <p className="text-red-500">{errors.instagram?.message?.toString()}</p>
        )}
      </div>

      {/* Email */}
      <div className="flex flex-col gap-1">
        <label htmlFor="phone" className="flex items-center text-sm gap-1">
          Email
        </label>

        <input
          {...register("email")}
          placeholder="shopemail@email.com"
          className="border py-2 px-3 bg-[#F4F4F5] placeholder:text-[#0000004D] rounded text-sm"
        />
        {errors.email && (
          <p className="text-red-500">{errors.email?.message?.toString()}</p>
        )}
      </div>

      {/* Website */}
      <div className="flex flex-col gap-1">
        <label htmlFor="phone" className="flex items-center text-sm gap-1">
          Website
        </label>

        <input
          {...register("website")}
          placeholder="https://example.com"
          className="border py-2 px-3 bg-[#F4F4F5] placeholder:text-[#0000004D] rounded text-sm"
        />
        {errors.website && (
          <p className="text-red-500">{errors.website?.message?.toString()}</p>
        )}
      </div>

      {/* GST Number */}
      <div className="flex flex-col gap-1">
        <label htmlFor="phone" className="flex items-center text-sm gap-1">
          GST Number (Optional)
        </label>

        <input
          {...register("gstNumber")}
          placeholder="2A XXXX XXX XXX"
          className="border py-2 px-3 bg-[#F4F4F5] placeholder:text-[#0000004D] rounded text-sm"
        />
        {errors.gstNumber && (
          <p className="text-red-500">
            {errors.gstNumber?.message?.toString()}
          </p>
        )}
      </div>

      {/* About */}
      <div className="flex flex-col gap-1">
        <label htmlFor="phone" className="flex items-center text-sm gap-1">
          About your Shop
        </label>

        <textarea
          {...register("about")}
          rows={4}
          placeholder="Tell your customer about your shop"
          className="border resize-none py-2 px-3 bg-[#F4F4F5] placeholder:text-[#0000004D] rounded text-sm"
        ></textarea>
        {errors.about && (
          <p className="text-red-500">
            {errors.about?.message?.toString()}
          </p>
        )}
      </div>
    </div>
  );
};

export default ShopFormTwo;
