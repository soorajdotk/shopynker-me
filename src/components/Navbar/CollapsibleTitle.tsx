import type { ComponentType, SVGProps } from "react";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";


type NavItem = {
  title: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

function CollapsibleTitle({ items }: { items: NavItem[] }) {
  return (
    <SidebarMenu>
      {items.map((item) => (
        <SidebarMenuItem key={item.title}>
          <SidebarMenuButton asChild>
            <div className="flex items-center gap-2 cursor-pointer">
              <item.icon className="w-4 h-4" />
              <span>{item.title}</span>
            </div>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}

export default CollapsibleTitle;