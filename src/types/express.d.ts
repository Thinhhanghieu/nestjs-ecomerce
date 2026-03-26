import type { AuthUser } from '../common/types/auth-user.type';

declare global {
  namespace Express {
    // Passport adds `Express.User`; we extend it so `request.user` has our fields.
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    interface User extends AuthUser {}
  }
}

export {};
