import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";
import { cn } from "@/lib/utils";
import {
  type Control,
  type FieldValues,
  type Path,
  useController,
} from "react-hook-form";

interface Option {
  value: string | number;
  label: string;
}

interface SelectProps<T extends FieldValues> {
  label: string;
  inputName: Path<T>;
  required?: boolean;
  errors: Partial<Record<Path<T>, { message?: string }>>;
  options: Option[];
  placeholder?: string;
  control: Control<T>;
  className?: string;
}

const SelectContainer = <T extends FieldValues>({
  label,
  inputName,
  required = false,
  errors,
  options,
  placeholder,
  control,
  className,
}: SelectProps<T>) => {
  const {
    field: { onChange, value },
  } = useController({ name: inputName, control });

  const errorMessage = errors?.[inputName]?.message;

  return (
    <div className="flex w-full flex-col gap-1">
      <div>
        {label && <label className="text-sm text-text-primary">{label}</label>}
        {required && <span className="text-red-500">*</span>}
      </div>

      <Select
        value={value ? String(value) : undefined}
        onValueChange={(val) => {
          const option = options.find((opt) => String(opt.value) === val);
          if (option) {
            onChange(
              typeof option.value === "number" ? Number(val) : val
            );
          } else {
            onChange(val);
          }
        }}
      >
        <SelectTrigger
          className={cn("w-full border-2 border-[#000] rounded-md", className)}
        >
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

      {errorMessage && (
        <p className="text-xs text-red-500">{errorMessage}</p>
      )}
    </div>
  );
};

export default SelectContainer;
