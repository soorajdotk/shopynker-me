type BlueButtonProps = {
  onClick?: () => void;
  type?: "button" | "submit";
};

const BlueButton = ({ onClick, type = "button" }: BlueButtonProps) => {
  return (
    <button
      type={type} // ✅ prevents accidental submit
      onClick={onClick}
      className="bg-[#E8F0F7] text-[#3E5C8A] mt-4 cursor-pointer hover:bg-[#D9E6F2] active:scale-95 rounded-lg px-3 py-2 font-semibold"
    >
      Get Current Location
    </button>
  );
};

export default BlueButton;
