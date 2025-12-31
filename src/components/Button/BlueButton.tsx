type BlueButtonProps = {
  onClick?: () => void;
  type?: "button" | "submit";
};

const BlueButton = ({ onClick, type = "button" }: BlueButtonProps) => {
  return (
    <button
      type={type} // ✅ prevents accidental submit
      onClick={onClick}
      className="bg-[#044982] mt-4 cursor-pointer active:bg-[#00294a] hover:bg-[#023a68] active:scale-95 rounded-md px-3 py-2 text-white"
    >
      Get Current Location
    </button>
  );
};

export default BlueButton;
