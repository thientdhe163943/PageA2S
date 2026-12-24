import { Button } from './button';
import { useI18n } from '@/lib/i18n/lang-provider';

export const LoadingMessage = () => {
  const { t } = useI18n();
  return (
    <p role="status" className="py-10 text-center text-sm text-muted">
      {t('Đang tải…')}
    </p>
  );
};

/** `message` là câu tiếng Việt, kể cả câu máy chủ trả về. */
export function ErrorMessage({ message, onRetry }: { message: string; onRetry?: () => void }) {
  const { t } = useI18n();
  return (
    <div role="alert" className="grid justify-items-center gap-3 py-10 text-sm">
      <p className="text-danger">{t(message)}</p>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          {t('Thử lại')}
        </Button>
      )}
    </div>
  );
}
