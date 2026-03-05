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

export interface userDetailType {
  id: number;
  publicId: string;
  username: string;
  firstName: string;
  lastName?: string | null;
}

export type UserFormData = {
  firstName: string;
  lastName?: string | undefined | null;
  email: string;
  username: string;
  password: string;
  phone: string;
  profileImage?: File | null;
};