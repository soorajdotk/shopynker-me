import type { ReactNode } from "react";

type SortButtonProps = {
  children: ReactNode;
  name: string;
};

const SortButton = ({ children, name }: SortButtonProps) => {
  return (
    <div className="bg-[#F9F9F9] w-full px-5 py-3 rounded-md justify-between items-center flex text-sm">
      <p>{name}</p>
      {children}
    </div>
  );
};

export default SortButton;
