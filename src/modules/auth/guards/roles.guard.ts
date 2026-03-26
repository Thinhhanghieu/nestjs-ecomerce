import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Role } from '@prisma/client';
import { ROLES_KEY } from '../decorators/roles.decorator';
import type { Request } from 'express';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!requiredRoles) return true;

    // Nest's request typing may be `any` depending on setup; guard logic is still safe due to runtime checks below.

    const request = context.switchToHttp().getRequest<Request>();
    const role = request.user?.role;
    if (!role) {
      throw new ForbiddenException(
        'You do not have permission to access this resource',
      );
    }
    if (!Object.values(Role).includes(role)) {
      throw new ForbiddenException(
        'You do not have permission to access this resource',
      );
    }
    const hasRole = requiredRoles.includes(role);

    if (!hasRole) {
      throw new ForbiddenException(
        'You do not have permission to access this resource',
      );
    }

    return hasRole;
  }
}
