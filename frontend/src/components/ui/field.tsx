import {
  type InputHTMLAttributes,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
  useId,
} from 'react';
import { useI18n } from '@/lib/i18n/lang-provider';
import { cn } from '@/lib/utils/cn';

const controlClass =
  'min-h-10 w-full border border-border bg-surface px-3 text-sm aria-invalid:border-danger disabled:opacity-60';

interface FieldProps {
  label: string;
  /** Câu tiếng Việt, kể cả câu máy chủ trả về; được dịch lúc hiện. */
  error?: string;
  hint?: string;
}

function useFieldProps({ error, hint }: FieldProps) {
  const id = useId();
  const messageId = `${id}-message`;
  return {
    id,
    messageId,
    aria: {
      id,
      'aria-invalid': error ? true : undefined,
      'aria-describedby': error || hint ? messageId : undefined,
    },
  };
}

function FieldFrame({
  id,
  messageId,
  label,
  error,
  hint,
  children,
}: FieldProps & { id: string; messageId: string; children: React.ReactNode }) {
  const { t } = useI18n();
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {(error || hint) && (
        <p id={messageId} className={cn('text-sm', error ? 'text-danger' : 'text-muted')}>
          {error ? t(error) : hint}
        </p>
      )}
    </div>
  );
}

export function TextField({
  label,
  error,
  hint,
  className,
  ...rest
}: FieldProps & InputHTMLAttributes<HTMLInputElement>) {
  const { id, messageId, aria } = useFieldProps({ label, error, hint });
  return (
    <FieldFrame {...{ id, messageId, label, error, hint }}>
      <input className={cn(controlClass, className)} {...rest} {...aria} />
    </FieldFrame>
  );
}

export function SelectField({
  label,
  error,
  hint,
  className,
  ...rest
}: FieldProps & SelectHTMLAttributes<HTMLSelectElement>) {
  const { id, messageId, aria } = useFieldProps({ label, error, hint });
  return (
    <FieldFrame {...{ id, messageId, label, error, hint }}>
      <select className={cn(controlClass, className)} {...rest} {...aria} />
    </FieldFrame>
  );
}

export function TextAreaField({
  label,
  error,
  hint,
  className,
  ...rest
}: FieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const { id, messageId, aria } = useFieldProps({ label, error, hint });
  return (
    <FieldFrame {...{ id, messageId, label, error, hint }}>
      <textarea className={cn(controlClass, 'py-2 leading-relaxed', className)} {...rest} {...aria} />
    </FieldFrame>
  );
}
