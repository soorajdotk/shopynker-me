import type React from "react";

interface ToggleSwitchProps {
  shopOpen: boolean;
  onClick: () => void;
}

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({ shopOpen, onClick }) => {
  return (
    <div
      className={`flex items-center w-16 p-1 bg-[#D9D9D9] rounded-3xl cursor-pointer transform transition-all ease-in-out duration-500 delay-75 ${
        shopOpen ? "justify-end" : "justify-start"
      }`}
      onClick={onClick}
    >
      <div
        className={`rounded-full size-6  ${
          shopOpen ? "bg-[#eb2309]" : "bg-[#1E1B1B]"
        }`}
      />
    </div>
  );
};

export default ToggleSwitch;
