import type { ReactNode } from "react";

type SortButtonProps = {
  children: ReactNode;
  name: string;
  className?: string; // allow external styling
};

const SortButton = ({ children, name, className }: SortButtonProps) => {
  return (
    <button
      className={`bg-[#F9F9F9] px-5 py-3 rounded-md justify-between items-center flex gap-3 text-sm ${className}`}
    >
      <p>{name}</p>
      {children}
    </button>
  );
};


export default SortButton;
