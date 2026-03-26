import { Role } from '@prisma/client';

export type AuthUser = {
  id: string;
  email: string;
  role: Role;
  isActive?: boolean;
  firstName?: string | null;
  lastName?: string | null;
  avatarUrl?: string | null;
  vendor?: { id: string } | null;
};
