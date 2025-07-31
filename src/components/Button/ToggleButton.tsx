import type React from "react";

interface ToggleSwitchProps {
  shopOpen: boolean;
  onClick: () => void;
}

const ToggleButton: React.FC<ToggleSwitchProps> = ({ shopOpen, onClick }) => {
  return (
    <div
      className={`flex items-center w-14 p-1 rounded-3xl cursor-pointer transform transition-all ease-in-out duration-500 delay-75 ${
        shopOpen ? "justify-end bg-[#2563EB]" : "justify-start bg-[#E5E5E5]"
      }`}
      onClick={onClick}
    >
      <div
        className={`rounded-full size-5  ${
          shopOpen ? "bg-[#ffffff]" : "bg-[#FAF9FB]"
        }`}
      />
    </div>
  );
};

export default ToggleButton;
