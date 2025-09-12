import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { Link, useLocation } from "react-router-dom";

function MenuItems({
  items,
}: {
  items: { title: string; url: string; icon: any }[];
}) {
  const location = useLocation(); 

  return (
    <SidebarMenu>
      {items.map((item) => (
        <SidebarMenuItem key={item.title}>
          <SidebarMenuButton asChild>
            <Link
              to={item.url}
              className={`flex items-center gap-2 px-3 py-2 rounded-md ${
                location.pathname === item.url
                  ? "bg-[#F9F9F9] text-black"
                  : "text-gray-600"
              }`}
            >
              <item.icon />
              <span>{item.title}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}

export default MenuItems;
