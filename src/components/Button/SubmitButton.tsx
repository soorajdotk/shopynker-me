const SubmitButton = ({
  text,
  submittingText,
  disabled,
}: {
  text: string;
  submittingText?: string;
  disabled?: boolean;
}) => {
  return (
    <button
      disabled={disabled}
      type="submit"
      className={`bg-[#014075] text-[#F9F9F9] px-4 py-2 rounded-md hover:bg-[#023a68] text-center w-1/2 active:bg-[#00294a] active:scale-95 ${
        disabled ? "cursor-not-allowed" : "cursor-pointer"
      }`}
    >
      {disabled ? submittingText || "Submitting..." : text}
    </button>
  );
};

export default SubmitButton;
