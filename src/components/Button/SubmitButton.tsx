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
      className={`bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 w-full text-center active:bg-blue-800 my-3 ${
        disabled ? "cursor-not-allowed" : "cursor-pointer"
      }`}
    >
      {disabled ? submittingText || "Submitting..." : text}
    </button>
  );
};

export default SubmitButton;
