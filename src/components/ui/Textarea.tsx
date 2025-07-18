import type {
  UseFormRegister,
  FieldErrors,
  FieldValues,
  Path,
} from "react-hook-form";

interface TextareaProps<T extends FieldValues> {
  label: string;
  inputName: Path<T>;
  register: UseFormRegister<T>;
  required?: boolean;
  errors: FieldErrors<T>;
  placeholder?: string;
  rows?: number;
}

const Textarea = <T extends FieldValues>({
  label,
  inputName,
  register,
  required = false,
  errors,
  placeholder = "",
  rows = 4,
}: TextareaProps<T>) => {
  return (
    <div className="flex w-full flex-col gap-1">
      {label && (
        <label className="text-sm font-semibold text-text-primary">
          {label}
        </label>
      )}
      <textarea
        {...register(inputName, { required })}
        placeholder={placeholder}
        rows={rows}
        className="outline-none placeholder:text-[#989898] resize-none text-sm w-full border-2 border-[#000] rounded-md py-2 px-2"
      />

      {errors?.[inputName] && (
        <p className="text-xs text-red-500 mt-1">
          {String(errors[inputName]?.message)}
        </p>
      )}
    </div>
  );
};

export default Textarea;
