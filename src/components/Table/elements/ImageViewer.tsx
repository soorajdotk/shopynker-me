import { cn } from "@/lib/utils";

const ImageViewer = ({
  url,
  className,
}: {
  url: string;
  className?: string;
}) => {
  return (
    <img
      src={url}
      alt="image"
      className={cn("w-40 h-20 rounded-md", className)}
    />
  );
};

export default ImageViewer;
