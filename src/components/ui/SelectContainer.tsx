import type {
  UseFormRegister,
  FieldValues,
  FieldErrors,
  Path,
  UseFormSetValue,
} from "react-hook-form";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Option {
  value: string | number;
  label: string;
}

interface SelectProps<T extends FieldValues> {
  label: string;
  inputName: Path<T>;
  required?: boolean;
  errors: FieldErrors<T>;
  options: Option[];
  placeholder?: string;
  setValue: UseFormSetValue<T>;
}

const SelectContainer = <T extends FieldValues>({
  label,
  inputName,
  required = false,
  errors,
  options,
  placeholder,
  setValue,
}: SelectProps<T>) => {
  return (
    <div className="flex w-full flex-col gap-1">
      <div>
        {label && (
          <label className="text-sm font-medium text-text-primary">
            {label}
          </label>
        )}
        {required && <span className="text-red-500">*</span>}
      </div>

      <Select
        onValueChange={(value) =>
          setValue(inputName, value as any, { shouldValidate: true })
        }
      >
        <SelectTrigger className="w-full border-2 border-[#000] rounded-md">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent className="bg-white">
          {options.map((option) => (
            <SelectItem
              className="hover:bg-gray-400 hover:text-white"
              key={option.value}
              value={String(option.value)}
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {errors?.[inputName] && (
        <p className="text-xs text-red-500">
          {String(errors[inputName]?.message)}
        </p>
      )}
    </div>
  );
};

export default SelectContainer;
