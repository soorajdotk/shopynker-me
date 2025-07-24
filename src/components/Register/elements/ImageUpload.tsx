import { Upload } from "lucide-react";
import type {
  Path,
  FieldErrors,
  FieldValues,
  UseFormRegister,
} from "react-hook-form";

interface ImageUploadProps<T extends FieldValues> {
  register: UseFormRegister<T>;
  errors: FieldErrors<T>;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  imagePreview: string | null;
  setImagePreview: React.Dispatch<React.SetStateAction<string | null>>;
  inputName: Path<T>;
}

const ImageUpload = <T extends FieldValues>({
  register,
  errors,
  onChange,
  imagePreview,
  inputName,
}: ImageUploadProps<T>) => {
  return (
    <div className="flex flex-col gap-1 justify-center w-full items-center">
      <label
        htmlFor="image"
        className={`cursor-pointer flex items-center flex-col justify-center w-32 h-32 text-xs rounded-full ${
          !imagePreview && "border-2 border-dashed"
        }`}
      >
        {imagePreview ? (
          <img
            src={imagePreview}
            alt="Preview"
            className="w-full h-full object-cover rounded-full"
          />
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

export default ImageUpload;
