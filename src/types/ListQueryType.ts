export interface ListQueryType {
  limit: Number | undefined;
  page: Number | undefined;
  search: String | undefined;
}

export interface NotificationQueryType {
  userId?: number;
  shopId?: number;
  isRead?: boolean;
  type?: String;
}

export type NotificationListQueryType = ListQueryType & NotificationQueryType;
