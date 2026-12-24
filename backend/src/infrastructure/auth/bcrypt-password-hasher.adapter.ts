import { Injectable } from '@nestjs/common';
import bcrypt from 'bcryptjs';
import type { PasswordHasherPort } from '../../application/ports/password-hasher.port.js';

const COST = 12;

@Injectable()
export class BcryptPasswordHasherAdapter implements PasswordHasherPort {
  /** Cùng cost với hash thật để thời gian so sánh như nhau. */
  private readonly dummyHash = bcrypt.hash('dummy-password', COST);

  hash(plain: string): Promise<string> {
    return bcrypt.hash(plain, COST);
  }

  async compare(plain: string, hash: string | null): Promise<boolean> {
    const matched = await bcrypt.compare(plain, hash ?? (await this.dummyHash));
    return hash !== null && matched;
  }
}
