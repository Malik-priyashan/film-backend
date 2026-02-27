import "server-only";

import { createClient } from "@supabase/supabase-js";

import type { AuthResponseDto } from "@/features/auth/dtos/auth-response.dto";
import type { LoginDto } from "@/features/auth/dtos/login.dto";
import type { RegisterDto } from "@/features/auth/dtos/register.dto";

type ServiceResult<T> = {
  success: true;
  data: T;
};

type ServiceError = {
  success: false;
  error: string;
  statusCode: number;
};

type AuthServiceResult = ServiceResult<AuthResponseDto> | ServiceError;

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl) {
  throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL environment variable.");
}

if (!supabaseAnonKey) {
  throw new Error("Missing NEXT_PUBLIC_SUPABASE_ANON_KEY environment variable.");
}

const supabaseAuthClient = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});

const mapTokens = (session: {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  token_type: string;
}) => ({
  accessToken: session.access_token,
  refreshToken: session.refresh_token,
  expiresIn: session.expires_in,
  tokenType: session.token_type,
});

export class AuthService {
  async register(dto: RegisterDto): Promise<AuthServiceResult> {
    const email = dto.email?.trim().toLowerCase();
    const password = dto.password?.trim();
    const fullName = dto.fullName?.trim();

    if (!email || !password) {
      return {
        success: false,
        error: "Email and password are required.",
        statusCode: 400,
      };
    }

    const { data, error } = await supabaseAuthClient.auth.signUp({
      email,
      password,
      options: {
        data: fullName ? { full_name: fullName } : undefined,
      },
    });

    if (error || !data.user) {
      return {
        success: false,
        error: error?.message ?? "Registration failed.",
        statusCode: 400,
      };
    }

    return {
      success: true,
      data: {
        user: data.user,
        tokens: data.session ? mapTokens(data.session) : undefined,
      },
    };
  }

  async login(dto: LoginDto): Promise<AuthServiceResult> {
    const email = dto.email?.trim().toLowerCase();
    const password = dto.password?.trim();

    if (!email || !password) {
      return {
        success: false,
        error: "Email and password are required.",
        statusCode: 400,
      };
    }

    const { data, error } = await supabaseAuthClient.auth.signInWithPassword({
      email,
      password,
    });

    if (error || !data.user || !data.session) {
      return {
        success: false,
        error: error?.message ?? "Invalid email or password.",
        statusCode: 401,
      };
    }

    return {
      success: true,
      data: {
        user: data.user,
        tokens: mapTokens(data.session),
      },
    };
  }
}

export const authService = new AuthService();
