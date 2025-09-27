export interface UserAuthType {
  email: string | null;
  exp: number | null;
  iat: number | null;
  phone: string | null;
  publicId: string | null;
  role: "admin" | "shop" | "user";
  sub: number | null;
  tokenType: string | null;
  username: string | null;
}
