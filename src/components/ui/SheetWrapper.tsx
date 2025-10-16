import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { Store } from "lucide-react";

interface SheetWrapperProps {
  title: string;
  trigger: React.ReactNode;
  children: React.ReactNode;
  description?: string;
  side?: "top" | "right" | "bottom" | "left";
  className?: string;
}

const SheetWrapper: React.FC<SheetWrapperProps> = ({
  trigger,
  children,
  title,
  side,
  description,
  className,
}) => {
  return (
    <Sheet>
      {/* ✅ Use asChild so our custom trigger (SortButton) isn't wrapped in another button */}
      <SheetTrigger className="flex-1">{trigger}</SheetTrigger>

      <SheetContent
        side={side}
        className={cn(
          "bg-[#fff] rounded-t-xl border-none outline-none",
          className
        )}
      >
        <SheetHeader className="items-center flex w-full">
          <SheetTitle className="flex items-center gap-2 font-normal">
            <Store /> {title}
          </SheetTitle>
          {description && (
            <SheetDescription>{description}</SheetDescription>
          )}
        </SheetHeader>
        {children}
      </SheetContent>
    </Sheet>
  );
};

export default SheetWrapper;
