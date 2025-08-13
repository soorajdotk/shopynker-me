export interface CustomerType {
  publicId: string;
  username: string;
  firstName: string;
  lastName?: string | null;
  profileImage?: string | null;
  coinCount: number;
}
