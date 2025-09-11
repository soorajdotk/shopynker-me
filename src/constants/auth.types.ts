export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: { id: number; role: "admin" | "shop" | "user"; phone: string };
}

export type RefreshTokenResponse = LoginResponse;

export interface FailedRequest {
  resolve: (token: string) => void;
  reject: (err: unknown) => void;
}
