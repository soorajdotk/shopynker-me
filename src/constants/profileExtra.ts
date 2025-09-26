import { Bell, BookLock, Coins, Headset, Heart, LocationEdit, UserRoundCheck, UserRoundPen, LogOut, } from "lucide-react";

export const profileExtra = [
  {
    id: 1,
    name: "Favorites",
    icon: Heart,
    to: "/user/favorites",
  },
  {
    id: 2,
    name: "Coins",
    icon: Coins,
    to: "/user/coins",
  },
  {
    id: 3,
    name: "Help Center",
    icon: Headset,
    to: "/user/help",
  },
  {
    id: 1,
    name: "Following",
    icon: UserRoundCheck,
    to: "/user/following",
  },
];

export const accountSettings = [
  {
    id: 1,
    name: "Edit Profile",
    icon: UserRoundPen,
    to: "/user/edit-profile",
  },
  {
    id: 2,
    name: "Address",
    icon: LocationEdit,
    to: "/user/address",
  },
  {
    id: 3,
    name: "Notification Settings",
    icon: Bell,
    to: "/user/notification-settings",
  },
  {
    id: 4,
    name: "Privacy Center",
    icon: BookLock,
    to: "/user/privacy-center",
  },
  {
    id: 5,
    name: "Logout",
    icon: LogOut,
    to: "/user",
  },
];
