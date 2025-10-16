import { cn } from "@/lib/utils";
import { Pencil } from "lucide-react";
import { useState } from "react";
import {
  type UseFormRegister,
  type FieldErrors,
  type FieldValues,
  type Path,
  type Control,
  useWatch,
} from "react-hook-form";

interface TextareaProps<T extends FieldValues> {
  label: string;
  inputName: Path<T>;
  register: UseFormRegister<T>;
  required?: boolean;
  errors: FieldErrors<T>;
  placeholder?: string;
  rows?: number;
  className?: string;
  control: Control<T>;
}

const EditableTextarea = <T extends FieldValues>({
  label,
  inputName,
  register,
  required = false,
  errors,
  placeholder = "",
  rows = 4,
  className,
  control,
}: TextareaProps<T>) => {
  const [isEditing, setIsEditing] = useState<boolean>(false);

  // Watch the field value from React Hook Form
  const value = useWatch({ control, name: inputName });
  return (
    <div className="flex w-full flex-col gap-1">
      <div>
        {label && <label className="text-sm text-[#949494]">{label}</label>}
        {required && (
          <span className="text-red-500 text-sm font-semibold">*</span>
        )}
      </div>

      {isEditing ? (
        <textarea
          {...register(inputName, { required })}
          placeholder={placeholder}
          rows={rows}
          className={cn(
            "outline-none placeholder:text-[#989898] resize-none text-sm w-full  rounded-md py-2 px-2 bg-[#F8F8F8] min-h-20",
            className
          )}
          onBlur={() => setIsEditing(false)}
          autoFocus
          defaultValue={value}
        />
      ) : (
        <div
          className="w-full cursor-pointer py-2 rounded-md min-h-20 px-2 bg-[#F8F8F8]  justify-between flex items-start text-sm "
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

      {errors?.[inputName] && (
        <p className="text-xs text-red-500 mt-1">
          {String(errors[inputName]?.message)}
        </p>
      )}
    </div>
  );
};

export default EditableTextarea;
