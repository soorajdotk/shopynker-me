interface Props {
  onClick: () => void;
}

const BlueButton = ({ onClick }: Props) => {
  return (
    <button
      type="button"
      className="bg-[#044982] mt-4 cursor-pointer active:bg-[#00294a] hover:bg-[#023a68] active:scale-95 rounded-md px-3 py-2 text-white"
      onClick={onClick}
    >
      Get My Current Location
    </button>
  );
};

export default BlueButton;
