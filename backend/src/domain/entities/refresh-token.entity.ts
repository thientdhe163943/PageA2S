import { RevokeReason } from '../enums/revoke-reason.enum.js';

export interface RefreshTokenProps {
  id: string;
  userId: string;
  familyId: string;
  expiresAt: Date;
  revokedAt: Date | null;
  revokedReason: RevokeReason | null;
}

export class RefreshToken {
  readonly id: string;
  readonly userId: string;
  /** Mọi token sinh ra từ cùng một lần đăng nhập có chung familyId. */
  readonly familyId: string;
  readonly expiresAt: Date;
  readonly revokedAt: Date | null;
  readonly revokedReason: RevokeReason | null;

  constructor(props: RefreshTokenProps) {
    this.id = props.id;
    this.userId = props.userId;
    this.familyId = props.familyId;
    this.expiresAt = props.expiresAt;
    this.revokedAt = props.revokedAt;
    this.revokedReason = props.revokedReason;
  }

  isExpired(now: Date): boolean {
    return this.expiresAt <= now;
  }

  /** Token vừa được xoay bởi một request song song hợp lệ, chưa coi là bị đánh cắp. */
  isWithinRotationGrace(now: Date, graceMs: number): boolean {
    return (
      this.revokedAt !== null &&
      this.revokedReason === RevokeReason.ROTATED &&
      now.getTime() - this.revokedAt.getTime() < graceMs
    );
  }
}
