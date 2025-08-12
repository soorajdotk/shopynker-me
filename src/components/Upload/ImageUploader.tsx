import { Upload, X } from "lucide-react";
import type {
  Path,
  FieldErrors,
  FieldValues,
  UseFormRegister,
} from "react-hook-form";

interface ImageUploaderProps<T extends FieldValues> {
  register: UseFormRegister<T>;
  errors: FieldErrors<T>;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  imagePreview: string | null;
  setImagePreview: React.Dispatch<React.SetStateAction<string | null>>;
  inputName: Path<T>;
  removeImage: () => void;
}

const ImageUploader = <T extends FieldValues>({
  register,
  errors,
  onChange,
  imagePreview,
  inputName,
  removeImage,
}: ImageUploaderProps<T>) => {
  return (
    <div className="flex flex-col gap-1 justify-center w-full ">
      <span className="text-sm font-medium">Cover Image</span>
      <label
        htmlFor="image"
        className={`cursor-pointer flex items-center flex-col justify-center w-32 h-32 text-xs rounded-md ${
          !imagePreview && "border-2 "
        }`}
      >
        {imagePreview ? (
          <div className="relative h-full w-full">
            <img
              src={imagePreview}
              alt="Preview"
              className="w-full h-full object-cover rounded-md"
            />
            <X
              className="w-5 h-5 bg-[#fff]  rounded-full  absolute top-1 right-1 cursor-pointer"
              fill="#000"
              onClick={removeImage}
            />
          </div>
        ) : (
          <>
            <Upload />
            <span className="text-[13px]">Click to upload</span>
            <span className="text-[#0000004D] text-[10px]">
              PNG, JPG up to 2MB
            </span>
          </>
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

export default ImageUploader;
