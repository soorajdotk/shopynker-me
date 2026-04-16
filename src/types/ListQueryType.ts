export interface ListQueryType {
  limit: number | undefined;
  page: number | undefined;
  search: string | undefined;
}

export interface NotificationQueryType {
  userId?: number;
  shopId?: number;
  isRead?: boolean;
  type?: string;
}

export type NotificationListQueryType = ListQueryType & NotificationQueryType;
