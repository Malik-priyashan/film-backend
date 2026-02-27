import type { User } from "@supabase/supabase-js";

export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  tokenType: string;
};

export type AuthResponseDto = {
  user: User;
  tokens?: AuthTokens;
};
