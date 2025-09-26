export interface UserAuthType {
  email: string;
  exp: number;
  iat: number;
  phone: string;
  publicId: string;
  role: "admin" | "shop" | "user";
  sub: number;
  tokenType: string;
  username: string;
}
