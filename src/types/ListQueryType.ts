export interface ListQueryType {
  limit: Number;
  page: Number;
  search: String;
}

export interface NotificationQueryType {
  userId?: number;
  shopId?: number;
  isRead?: boolean;
  type?: String;
}

export type NotificationListQueryType = ListQueryType & NotificationQueryType;
