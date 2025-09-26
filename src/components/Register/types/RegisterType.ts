export interface RegisterType {
  profileImage?: File | null;
  phone: string;
  firstName: string;
  lastName?: string | null;
  username: string;
  email?: string | null;
  password: string;
  confirmPassword: string;
}
