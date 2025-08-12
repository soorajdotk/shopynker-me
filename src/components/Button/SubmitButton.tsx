const SubmitButton = ({
  text,
  disabled,
}: {
  text: string;
  disabled?: boolean;
}) => {
  return (
    <button
      disabled={disabled}
      type="submit"
      className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 w-full text-center active:bg-blue-800 my-3 cursor-pointer"
    >
      {text}
    </button>
  );
};

export default SubmitButton;
