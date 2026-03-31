import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';
import { Role } from '@prisma/client';
import type { StrategyOptionsWithRequest } from 'passport-jwt';

@Injectable()
export class JwtRefreshStrategy extends PassportStrategy(
  Strategy,
  'jwt-refresh',
) {
  constructor(configService: ConfigService) {
    const secret = configService.get<string>('JWT_REFRESH_SECRET');
    if (!secret) {
      throw new Error('JWT_REFRESH_SECRET is not set');
    }

    super({
      jwtFromRequest: (req: Request) => {
        const body = req.body as Record<string, unknown> | undefined;
        const token = body?.refreshToken;
        return typeof token === 'string' ? token : null;
      },
      ignoreExpiration: false,
      secretOrKey: secret,
      passReqToCallback: true,
    } satisfies StrategyOptionsWithRequest);
  }

  validate(req: Request, payload: { sub: string; email: string; role: Role }) {
    const body = req.body as Record<string, unknown> | undefined;
    const refreshToken =
      typeof body?.refreshToken === 'string' ? body.refreshToken : '';
    return { ...payload, id: payload.sub, refreshToken };
  }
}
