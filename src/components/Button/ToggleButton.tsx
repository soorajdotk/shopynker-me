import type React from "react";
import { useState } from "react";

interface ToggleSwitchProps {
  open: boolean;
  onClick: (isOpen: boolean) => void;
  disabled: boolean;
}

const ToggleButton: React.FC<ToggleSwitchProps> = ({
  open,
  onClick,
  disabled,
}) => {
  // const [isOpen, setIsOpen] = useState<boolean>(open);

  const handleClick = () => {
    if (disabled) return;
    onClick(!open);
  };

  return (
    <div
      className={`flex items-center w-12 p-1 rounded-3xl cursor-pointer transform transition-all ease-in-out duration-500 delay-75 ${
        open ? "justify-end bg-[#2563EB]" : "justify-start bg-[#E5E5E5]"
      }`}
      onClick={handleClick}
    >
      <div
        className={`rounded-full size-5  ${
          open ? "bg-[#ffffff]" : "bg-[#FAF9FB]"
        }`}
      />
    </div>
  );
};

export default ToggleButton;
