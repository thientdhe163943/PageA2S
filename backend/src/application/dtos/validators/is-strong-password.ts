import { ValidateBy } from 'class-validator';
import { PasswordPolicy } from '../../../domain/value-objects/password-policy.vo.js';

export const IsStrongPassword = (): PropertyDecorator =>
  ValidateBy({
    name: 'isStrongPassword',
    validator: {
      validate: (value: unknown) => typeof value === 'string' && PasswordPolicy.isSatisfiedBy(value),
      defaultMessage: () =>
        `Mật khẩu cần ít nhất ${PasswordPolicy.minLength} ký tự, gồm cả chữ và số (tối đa ${PasswordPolicy.maxBytes} byte).`,
    },
  });
