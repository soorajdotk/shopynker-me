import { course_img } from "@/constants/ImageExport";

const ProductItem = () => {
  return (
    <div className="flex flex-col bg-[#F4F4F5] p-3 gap-2 w-full rounded-xl">
      <img
        src={course_img}
        alt=""
        className="rounded-lg w-full max-sm:h-32 max-md:h-40"
      />
      <span>Product Name</span>
      <div>
        <span className="font-semibold">&#8377; 100</span>
        <span className="text-[#00000080] ml-2 line-through">&#8377; 200</span>
      </div>
    </div>
  );
};

export default ProductItem;
