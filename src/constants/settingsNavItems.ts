import { Bug, Clock, Crown, FileEdit, Store, User } from "lucide-react";

export const shopSettingsNav1 = [
  {
    name: "Store Settings",
    href: "/shop/store-settings",
    icon: Store,
  },
  {
    name: "Profile",
    href: "/shop/edit",
    icon: User,
  },
  {
    name: "Subscription",
    href: "/shop/subscription",
    icon: Crown,
  },
  {
    name: "Schedule",
    href: "/shop/schedule",
    icon: Clock,
  },
];

export const shopSettingsNav2 = [
  {
    name: "Report a bug",
    href: "shop/report-bug",
    icon: Bug,
  },
  {
    name: "Send feedback",
    href: "/shop/feedback",
    icon: FileEdit,
  },
];
