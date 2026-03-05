import { cn } from "@/lib/utils";

const SubmitButton = ({
  text,
  submittingText,
  disabled,
  className,
}: {
  text: string;
  submittingText?: string;
  disabled?: boolean;
  className?: string;
}) => {
  return (
    <button
      disabled={disabled}
      type="submit"
      className={cn(
        `bg-[#E8F0F7] text-[#3E5C8A] px-4 py-2 rounded-lg hover:bg-[#D9E6F2] font-semibold text-center w-full active:scale-95 ${disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
        }`,
        className
      )}
    >
      {disabled ? submittingText || "Submitting..." : text}
    </button>
  );
};

export default SubmitButton;
