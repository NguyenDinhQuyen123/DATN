import type { BaseUserDto } from '@/src/shared/types/api.types';

export type LoginResponse = {
  user: BaseUserDto;
  accessToken: string;
  refreshToken: string;
  expiresAt: string;
};