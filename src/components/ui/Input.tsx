import type React from "react";

interface InputProps {
  label?: string;
  name?: string;
  type?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  accept?: string;
  placeholder?: string;
  required?: boolean;
}

const Input: React.FC<InputProps> = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  error,
  accept,
  placeholder,
  required = false,
}) => {
  return (
    <div className="flex w-full flex-col gap-1">
      <div>
        {label && (
          <label className="text-sm font-semibold text-text-primary after:">
            {label}
          </label>
        )}
        {required && <span className="text-red-500">*</span>}
      </div>
      <div className="border-2 border-[#000] rounded-md py-2 px-2">
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          accept={accept}
          className=" outline-none placeholder:text-[#989898] text-sm w-full"
        />
      </div>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
};

export default Input;
