import {
  Tag,
  Box,
  Gift,
  Star,
  Coins,
  Store,
  Users,
  Speaker,
  Calendar,
  Database,
  Megaphone,
  TrendingUp,
  AlarmClockPlus,
  Tags,
  FileBadge2,
  Clover,
  CopySlash,
} from "lucide-react";

export const masterData = [
  {
    title: "Products",
    url: "/admin/products",
    icon: Box,
  },
  {
    title: "shops",
    url: "/admin/shops",
    icon: Store,
  },
  {
    title: "Users",
    url: "/admin/users",
    icon: Users,
  },
  {
    title: "Notifications",
    url: "/admin/notifications",
    icon: AlarmClockPlus,
  },
  {
    title: "Reviews and Ratings",
    url: "/admin/reviews-ratings",
    icon: Star,
  },
  {
    title: "Categories",
    url: "/admin/categories",
    icon: Tag,
  },
  {
    title: "Sub-Categories",
    url: "/admin/subcategories",
    icon: CopySlash,
  },
  {
    title: "Tags",
    url: "/admin/tags",
    icon: Tags,
  },
];

export const rewardSystem = [
  {
    title: "Rewards Management",
    url: "/admin/rewards",
    icon: Gift,
  },
  {
    title: "Coin Tracking",
    url: "/admin/coin-tracking",
    icon: Coins,
  },
  {
    title: "Top Performers",
    url: "/admin/performers",
    icon: TrendingUp,
  },
  {
    title: "Lucky Draw",
    url: "/admin/lucky-draw",
    icon: Clover,
  },
  {
    title: "Badge",
    url: "/admin/badge",
    icon: FileBadge2,
  },
];

export const marketingTools = [
  {
    title: "Banners and Campaigns",
    url: "/admin/banners",
    icon: Speaker,
  },
  {
    title: "Content Scheduler",
    url: "/admin/content-scheduler",
    icon: Calendar,
  },
  {
    title: "Promotions",
    url: "/admin/promotions",
    icon: TrendingUp,
  },
];

export const collapsibleItems = [
  {
    title: "Master Data",
    items: masterData,
    icon: Database,
  },
  {
    title: "Reward System",
    items: rewardSystem,
    icon: Gift,
  },
  {
    title: "Marketing Tools",
    items: marketingTools,
    icon: Megaphone,
  },
];
