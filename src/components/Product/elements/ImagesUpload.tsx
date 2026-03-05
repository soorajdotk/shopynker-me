import { Upload } from "lucide-react";
import { useState } from "react";
import type {
  FieldErrors,
  UseFormSetValue,
  FieldPath,
  PathValue,
} from "react-hook-form";

interface ImagesUploadProps<
  T extends Record<string, unknown>,
  K extends FieldPath<T>
> {
  label?: string;
  inputName: K;
  setValue: UseFormSetValue<T>;
  errors?: FieldErrors<T>;
  maxImages?: number;
  required?: boolean;
  acceptedFormats?: string;
  className?: string;
}

const ImagesUpload = <T extends Record<string, unknown>>(
  {
    label = "Images",
    inputName,
    setValue,
    errors,
    maxImages = 4,
    required = false,
    acceptedFormats = "image/jpeg, image/png, image/gif, image/webp",
    className = "",
  }: ImagesUploadProps<T, FieldPath<T>>
) => {
  const [previewFiles, setPreviewFiles] = useState<(File | null)[]>(
    Array(maxImages).fill(null)
  );

  const handleImageChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const newPreviewFiles = [...previewFiles];
    newPreviewFiles[index] = file;
    setPreviewFiles(newPreviewFiles);

    const actualFiles = newPreviewFiles.filter(
      (f) => f !== null
    ) as File[];

    // Fully typed value update
    setValue(
      inputName,
      actualFiles as PathValue<T, typeof inputName>
    );
  };

  const removeImage = (index: number) => {
    const newPreviewFiles = [...previewFiles];
    newPreviewFiles[index] = null;
    setPreviewFiles(newPreviewFiles);

    const actualFiles = newPreviewFiles.filter(
      (f) => f !== null
    ) as File[];

    setValue(
      inputName,
      actualFiles as PathValue<T, typeof inputName>
    );
  };

  const getErrorMessage = () => {
    const error = errors?.[inputName];
    if (error && typeof error === "object" && "message" in error) {
      return error.message as string;
    }
    return null;
  };

  return (
    <div className={`my-2 ${className}`}>
      <label className="block text-sm font-medium mb-2">
        {label} {required && <span className="text-red-500">*</span>}
        <span className="text-gray-500 text-xs ml-1">(Max {maxImages})</span>
      </label>

      <div
        className={`grid gap-2 ${
          maxImages === 4
            ? "grid-cols-4"
            : `grid-cols-${Math.min(maxImages, 6)}`
        }`}
      >
        {previewFiles.map((file, index) => (
          <div key={index} className="relative">
            <input
              type="file"
              id={`${inputName}-${index}`}
              hidden
              accept={acceptedFormats}
              onChange={(e) => handleImageChange(e, index)}
            />

            <label
              htmlFor={`${inputName}-${index}`}
              className={`border-2 rounded-md h-24 flex items-center justify-center cursor-pointer transition-all duration-200 ${
                index === 0
                  ? "border-[#2563EB] bg-blue-50"
                  : file
                  ? "border-green-400 bg-green-50"
                  : "border-gray-300 bg-gray-50 hover:border-gray-400"
              }`}
            >
              {file ? (
                <div className="relative h-full w-full">
                  <img
                    src={URL.createObjectURL(file)}
                    alt={`preview-${index}`}
                    className="h-full w-full object-cover rounded-md"
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      removeImage(index);
                    }}
                    className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs hover:bg-red-600 transition-colors"
                    title="Remove image"
                  >
                    ×
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <Upload
                    className={`${
                      index === 0 ? "text-[#2563EB]" : "text-gray-400"
                    }`}
                    size={16}
                  />
                  <span
                    className={`text-xs mt-1 ${
                      index === 0
                        ? "text-[#2563EB] font-medium"
                        : "text-gray-400"
                    }`}
                  >
                    {index === 0 ? "Main" : `${index + 1}`}
                  </span>
                </div>
              )}
            </label>
          </div>
        ))}
      </div>

      {getErrorMessage() && (
        <p className="text-red-500 text-sm mt-1">{getErrorMessage()}</p>
      )}
    </div>
  );
};

export default ImagesUpload;
