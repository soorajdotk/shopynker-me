import type {
  Path,
  FieldValues,
  FieldErrors,
  UseFormRegister,
  Control,
} from "react-hook-form";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Pencil } from "lucide-react";
import { useWatch } from "react-hook-form";

interface InputProps<T extends FieldValues> {
  label?: string;
  type?: string;
  inputName: Path<T>;
  register: UseFormRegister<T>;
  required?: boolean;
  errors: FieldErrors<T>;
  icon?: string;
  placeholder: string;
  control: Control<T>;
  className?: string;
  iconWidth?: string;
}

const EditableField = <T extends FieldValues>({
  label,
  type = "text",
  inputName,
  register,
  required = false,
  errors,
  placeholder,
  control,
  className,
  iconWidth,
  icon,
}: InputProps<T>) => {
  const [isEditing, setIsEditing] = useState<boolean>(false);

  // Watch the field value from React Hook Form
  const value = useWatch({ control, name: inputName });
  return (
    <div className="flex w-full flex-col gap-1">
      {label && (
        <div className="flex gap-1">
          <label className="text-sm text-[#949494]">{label}</label>
          {required && (
            <span className="text-red-500 text-sm font-semibold">*</span>
          )}
        </div>
      )}

      <div className={cn("gap-2 items-center flex text-sm", className)}>
        {icon && (
          <div className="rounded-full h-11 w-12 flex items-center justify-center text-[#2960EB] bg-[#DEE7FD]">
            <img src={icon} alt="" className={cn("w-8", iconWidth)} />
          </div>
        )}
        {isEditing ? (
          <input
            {...register(inputName, { required })}
            type={type}
            placeholder={placeholder}
            className="outline-none placeholder:text-[#989898] rounded-md  py-2 px-2 bg-[#F8F8F8] h-11 w-full"
            onBlur={() => setIsEditing(false)}
            autoFocus
          />
        ) : (
          <div
            className="w-full cursor-pointer py-2 rounded-md h-11  px-2 bg-[#F8F8F8]  justify-between flex items-center"
            onClick={() => setIsEditing(true)}
          >
            {value ? (
              <span> {value}</span>
            ) : (
              <span className="text-[#989898]">{placeholder}</span>
            )}
            <div className="p-2  bg-white rounded-full">
              <Pencil className="w-4 h-4  text-black" />
            </div>
          </div>
        )}
      </div>

      {errors?.[inputName] && (
        <p className="text-xs text-red-500">
          {String(errors[inputName]?.message)}
        </p>
      )}
    </div>
  );
};

export default EditableField;
