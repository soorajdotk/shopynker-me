import { cva } from "class-variance-authority";

export const sidebarMenuButtonVariants = cva(
  "peer/menu-button flex w-full items-center gap-2 p-2 rounded-md text-sm",
  {
    variants: {},
    defaultVariants: {},
  }
);
