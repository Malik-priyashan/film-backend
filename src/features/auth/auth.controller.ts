import { authService } from "@/features/auth/services/auth.service";

import type { LoginDto } from "@/features/auth/dtos/login.dto";
import type { RegisterDto } from "@/features/auth/dtos/register.dto";

export class AuthController {
  async register(request: Request): Promise<Response> {
    const payload = (await request.json()) as RegisterDto;
    const result = await authService.register(payload);

    if (!result.success) {
      return Response.json(
        {
          success: false,
          error: result.error,
        },
        { status: result.statusCode },
      );
    }

    return Response.json(
      {
        success: true,
        data: result.data,
      },
      { status: 201 },
    );
  }

  async login(request: Request): Promise<Response> {
    const payload = (await request.json()) as LoginDto;
    const result = await authService.login(payload);

    if (!result.success) {
      return Response.json(
        {
          success: false,
          error: result.error,
        },
        { status: result.statusCode },
      );
    }

    return Response.json(
      {
        success: true,
        data: result.data,
      },
      { status: 200 },
    );
  }
}

export const authController = new AuthController();
