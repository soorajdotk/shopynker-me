import type {
  Path,
  FieldErrors,
  FieldValues,
  UseFormRegister,
} from "react-hook-form";
import { Upload } from "lucide-react";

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

const RoundedImage = <T extends FieldValues>({
  register,
  errors,
  onChange,
  imagePreview,
  inputName,
  removeImage,
  isRounded = false,
}: ImageUploadProps<T>) => {
  return (
    <div className="flex flex-col gap-1 justify-center w-full items-center">
      <label
        htmlFor="image"
        className={
          "cursor-pointer flex items-center flex-col justify-center w-full  text-xs rounded-md"
        }
      >
        {imagePreview ? (
          <div
            className={`${
              isRounded ? "w-28 h-28 relative" : "w-full relative"
            }`}
          >
            <img
              src={imagePreview}
              alt="Preview"
              className={`${
                isRounded
                  ? "w-full h-full  object-cover rounded-full"
                  : "w-full h-36 object-cover rounded-md"
              }`}
            />
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                removeImage();
              }}
              className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs hover:bg-red-600 transition-colors cursor-pointer"
              title="Remove image"
            >
              ×
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 w-full">
            <div
              className={`bg-[#D9D9D9] ${
                isRounded ? "rounded-full w-20 h-20" : "rounded-md w-full h-36"
              }`}
            />
            <div className="text-black font-light border-[#E9E9E9] border-2 gap-2 justify-center bg-[#FFFFFF] rounded-md py-2 flex items-center w-full active:scale-95">
              <Upload className="w-4" />
              <span>Upload Photo</span>
            </div>
          </div>
        )}
      </label>
      <input
        type="file"
        id="image"
        accept="image/jpeg, image/png, image/gif, image/webp,"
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

export default RoundedImage;
