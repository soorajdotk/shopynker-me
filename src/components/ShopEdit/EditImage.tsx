import type {
  Path,
  FieldErrors,
  FieldValues,
  UseFormRegister,
} from "react-hook-form";
import { Pencil, RefreshCcw, Trash2, Upload } from "lucide-react";
import SheetWrapper from "../ui/SheetWrapper";
import { SheetClose } from "../ui/sheet";
import { useRef } from "react";

interface ImageUploadProps<T extends FieldValues> {
  register: UseFormRegister<T>;
  errors: FieldErrors<T>;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  imagePreview: string | null;
  setImagePreview: React.Dispatch<React.SetStateAction<string | null>>;
  inputName: Path<T>;
  removeImage: () => void;
  isRounded?: boolean;
}

const EditImage = <T extends FieldValues>({
  register,
  errors,
  onChange,
  imagePreview,
  inputName,
  removeImage,
  isRounded = false,
}: ImageUploadProps<T>) => {
  const closeRef = useRef<HTMLButtonElement>(null);

  const handleChangeImage = () => {
    // Use the registered input's id to trigger click
    closeRef.current?.click();
    const fileInput = document.getElementById(
      `image-${inputName}`
    ) as HTMLInputElement;
    fileInput?.click();
  };

  const handleRemoveImage = () => {
    removeImage();
    closeRef.current?.click();
    // Reset the file input value
    const fileInput = document.getElementById(
      `image-${inputName}`
    ) as HTMLInputElement;
    if (fileInput) {
      fileInput.value = "";
    }
  };

  return (
    <div className="flex flex-col gap-1 justify-center items-center">
      <div className="cursor-pointer flex items-center flex-col justify-center w-full text-xs rounded-md">
        {imagePreview ? (
          <div className="w-24 h-24 relative">
            <img
              src={imagePreview}
              alt="Preview"
              className={`w-24 h-24 object-cover ${
                isRounded ? "rounded-full" : "rounded-md"
              }`}
            />
            <SheetWrapper
              trigger={
                <Pencil className="size-6 p-1 bg-white rounded-full absolute top-1 right-1 cursor-pointer hover:bg-gray-100 transition-colors" />
              }
              title="Update Profile Image"
              side="bottom"
            >
              <div className="flex flex-col gap-2 p-3">
                <button
                  type="button"
                  className="flex gap-3 w-full justify-start items-center border-2 border-dashed border-[#CCCCCC] p-4 rounded-lg hover:bg-gray-50 transition-colors"
                  onClick={handleChangeImage}
                >
                  <RefreshCcw className="p-2 rounded-xl size-12 bg-[#F3F3F3]" />
                  <span className="text-[#989898]">Change Current Image</span>
                </button>
                <button
                  type="button"
                  className="flex gap-3 w-full justify-start items-center border-2 border-dashed border-[#CCCCCC] p-4 rounded-lg hover:bg-gray-50 transition-colors"
                  onClick={handleRemoveImage}
                >
                  <Trash2 className="p-2 rounded-xl size-12 bg-[#F3F3F3]" />
                  <span className="text-[#989898]">Remove Current Image</span>
                </button>
                <SheetClose asChild>
                  <button type="button" ref={closeRef} className="hidden" />
                </SheetClose>
              </div>
            </SheetWrapper>
          </div>
        ) : (
          <label
            htmlFor={`image-${inputName}`}
            className="w-24 h-24 rounded-2xl bg-[#F9F9F9] flex items-center justify-center cursor-pointer hover:bg-gray-100 transition-colors"
          >
            <Upload className="size-6 text-gray-400" />
          </label>
        )}
      </div>

      <input
        type="file"
        id={`image-${inputName}`}
        accept="image/jpeg,image/png,image/gif,image/webp"
        className="hidden"
        {...register(inputName)}
        onChange={onChange}
      />

      {errors?.[inputName] && (
        <p className="text-xs text-red-500">
          {String(errors[inputName]?.message)}
        </p>
      )}
    </div>
  );
};

export default EditImage;
