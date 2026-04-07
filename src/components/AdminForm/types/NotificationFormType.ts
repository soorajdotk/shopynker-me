export type Notification = "offer" | "product" | "new_shop" | "branch_opening";
export type Target = "user" | "shop" | "shop_followers";

export interface NotificationFormType {
  userId?: number | null;
  shopId?: number | null;
  type: Notification;
  targetType: Target;
  expiryDays?: number | null;
  title: string;
  body: string;
  actionUrl?: string | null;
  
}

export interface updateNotificationType {
    userId?: number | null;
  shopId?: number | null;
  type: Notification;
  targetType: Target;
  expiryDays?: number | null;
  title: string;
  body: string;
  actionUrl?: string | null;
  isRead?: boolean | null;
}
