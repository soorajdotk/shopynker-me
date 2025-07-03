import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger as ShadSheetTrigger,
} from "@/components/ui/sheet";

interface SheetTriggerProps {
  title: string;
  trigger: React.ReactNode;
  children: React.ReactNode;
}

const SheetTrigger: React.FC<SheetTriggerProps> = ({ trigger, children, title }) => {
  return (
    <Sheet>
      <ShadSheetTrigger asChild>{trigger}</ShadSheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>
          </SheetDescription>
        </SheetHeader>
        {children}
      </SheetContent>
    </Sheet>
  );
};

export default SheetTrigger;
