import { formatString } from "@/utils/formatString";

const CategoryContainer = ({ text }: { text: string }) => {
  return (
    <div className="border-black select-none rounded-2xl text-center p-1 font-medium text-[#374151] border-2 w-fit px-4">
      {formatString(text)}
    </div>
  );
};

export default CategoryContainer;
