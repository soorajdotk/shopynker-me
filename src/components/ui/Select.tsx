import type {
  UseFormRegister,
  FieldValues,
  FieldErrors,
  Path,
} from "react-hook-form";

interface Option {
  value: string | number;
  label: string;
}

interface SelectProps<T extends FieldValues> {
  label: string;
  inputName: Path<T>;
  register: UseFormRegister<T>;
  required?: boolean;
  errors: FieldErrors<T>;
  options: Option[];
  placeholder?: string;
}

const Select = <T extends FieldValues>({
  label,
  inputName,
  register,
  required = false,
  errors,
  options,
  placeholder,
}: SelectProps<T>) => {
  return (
    <div className="flex w-full flex-col gap-1">
      <div>
        {label && (
          <label className="text-sm font-semibold text-text-primary">
            {label}
          </label>
        )}
        {required && <span className="text-red-500">*</span>}
      </div>
      <div className="border-2 border-[#000] rounded-md py-2 ">
        <select
          {...register(inputName, { required })}
          className="outline-none text-sm w-full px-2"
        >
          {placeholder && (
            <option value="" disabled selected hidden>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
      {errors?.[inputName] && (
        <p className="text-xs text-red-500">
          {String(errors[inputName]?.message)}
        </p>
      )}
    </div>
  );
};

export default Select;
