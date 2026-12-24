'use client';

import { type FocusEvent, type FormEvent, type InputHTMLAttributes, useId, useState } from 'react';
import { useSubmitConsultation } from '@/hooks/use-consultations';
import { company } from '@/lib/site/company';
import { PATHS } from '@/lib/site/navigation';
import { serviceList } from '@/lib/site/service-list';
import { cn } from '@/lib/utils/cn';
import { optionalEmailError, phoneError } from '@/lib/utils/validate';
import { ApiError } from '@/types/api';
import type { AccountingService } from '@/types/consultations';
import { Icon } from './icons';
import { useI18n } from '@/lib/i18n/lang-provider';
import { goldButton } from './links';
import { SiteLink } from './site-link';

const VALIDATORS = {
  fullName: (v: string) => (v.trim() ? undefined : 'Nhập họ và tên để chúng tôi tiện xưng hô.'),
  phone: phoneError,
  email: optionalEmailError,
};
type CheckedField = keyof typeof VALIDATORS;
const CHECKED = Object.keys(VALIDATORS) as CheckedField[];

const controlClass =
  'min-h-[52px] w-full border border-[#7b8796] bg-white px-3.5 text-[17px] text-copy aria-invalid:border-alert focus-visible:outline-navy focus-visible:outline-offset-1';
const labelClass = 'font-semibold text-ink';
const Optional = () => <span className="font-normal text-soft">{useI18n().t('(không bắt buộc)')}</span>;

/** Form đăng ký tư vấn. Chỉ tên và số điện thoại là bắt buộc; lỗi hiện khi rời ô. */
export function ConsultationForm({ service }: { service?: AccountingService }) {
  const { t } = useI18n();
  const id = useId();
  const submit = useSubmitConsultation();
  const [issues, setIssues] = useState<Partial<Record<string, string>>>({});

  const setIssue = (name: string, issue?: string) => setIssues((all) => ({ ...all, [name]: issue }));

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const text = (name: string) => String(data.get(name) ?? '');

    const found = Object.fromEntries(CHECKED.map((name) => [name, VALIDATORS[name](text(name))]));
    setIssues(found);
    const firstWrong = CHECKED.find((name) => found[name]);
    if (firstWrong) {
      (form.elements.namedItem(firstWrong) as HTMLElement).focus();
      return;
    }
    submit.mutate(
      {
        fullName: text('fullName'),
        phone: text('phone'),
        email: text('email').trim() || null,
        service: (text('service') || null) as AccountingService | null,
        message: text('message').trim() || null,
      },
      {
        onError: (error) => {
          if (error instanceof ApiError) setIssues(error.fieldErrors);
        },
      },
    );
  }

  if (submit.isSuccess) {
    return (
      <FormFrame>
        <div role="status" className="flex flex-col items-start gap-4 py-6">
          <Icon name="check" stroke={1.5} className="size-11 text-gold-deep" />
          <h3 className="text-[28px] leading-snug font-medium text-ink">{t('Đã nhận yêu cầu của bạn')}</h3>
          <p className="text-soft">
            {t('Chuyên viên sẽ gọi lại trong {time}. Nếu cần gấp, hãy gọi {phone}.', {
              time: t(company.responseTime),
              phone: company.phone,
            })}
          </p>
          <button
            type="button"
            onClick={() => submit.reset()}
            className="min-h-12 border border-navy px-[22px] font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
          >
            {t('Gửi yêu cầu khác')}
          </button>
        </div>
      </FormFrame>
    );
  }

  const fieldProps = (name: CheckedField) => ({
    id: `${id}-${name}`,
    name,
    issue: issues[name] && t(issues[name]),
    // Ô còn trống thì chưa báo lỗi: người dùng có thể chỉ đang bấm Tab đi qua.
    onBlur: (e: FocusEvent<HTMLInputElement>) => {
      if (e.target.value) setIssue(name, VALIDATORS[name](e.target.value));
    },
    onInput: () => {
      if (issues[name]) setIssue(name);
    },
  });
  const hasFieldIssue = Object.values(issues).some(Boolean);

  return (
    <FormFrame>
      <form method="post" noValidate onSubmit={handleSubmit} className="flex flex-col gap-3.5">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(230px,100%),1fr))] gap-x-5 gap-y-3.5">
          <Field
            label={t('Họ và tên')}
            autoComplete="name"
            required
            maxLength={150}
            {...fieldProps('fullName')}
          />
          <Field
            label={t('Số điện thoại')}
            hint={t('Số ngoài Việt Nam: nhập kèm mã quốc gia, ví dụ +81.')}
            type="tel"
            autoComplete="tel"
            required
            {...fieldProps('phone')}
          />
        </div>
        <Field
          label={
            <>
              {t('Email')} <Optional />
            </>
          }
          type="email"
          autoComplete="email"
          maxLength={254}
          {...fieldProps('email')}
        />
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${id}-service`} className={labelClass}>
            {t('Dịch vụ quan tâm')}
          </label>
          <select id={`${id}-service`} name="service" defaultValue={service ?? ''} className={controlClass}>
            <option value="">{t('Chưa rõ, cần tư vấn')}</option>
            {serviceList.map((s) => (
              <option key={s.code} value={s.code}>
                {t(s.name)}
              </option>
            ))}
          </select>
        </div>
        <MessageField id={`${id}-message`} issue={issues.message && t(issues.message)} />
        {submit.isError && !hasFieldIssue && (
          <p role="alert" className="font-medium text-alert">
            {t(submit.error.message)}
          </p>
        )}
        <button
          type="submit"
          disabled={submit.isPending}
          aria-busy={submit.isPending || undefined}
          className={cn(goldButton, 'mt-1.5 min-h-14 text-[17px] disabled:cursor-wait disabled:opacity-70')}
        >
          {submit.isPending ? t('Đang gửi…') : t('Gửi yêu cầu tư vấn')}
        </button>
        <p className="text-[15px] leading-normal text-soft">
          {t('Thông tin chỉ dùng để liên hệ tư vấn.')}{' '}
          <SiteLink href={PATHS.privacy} className="text-navy underline">
            {t('Chính sách bảo mật')}
          </SiteLink>
        </p>
      </form>
    </FormFrame>
  );
}

const FormFrame = ({ children }: { children: React.ReactNode }) => (
  <div className="bg-white p-[clamp(24px,3vw,44px)] text-copy">{children}</div>
);

function Field({
  id,
  label,
  hint,
  issue,
  ...rest
}: {
  id: string;
  label: React.ReactNode;
  hint?: string;
  issue?: string;
} & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <input
        id={id}
        aria-invalid={issue ? true : undefined}
        aria-describedby={hint ? `${id}-hint ${id}-issue` : `${id}-issue`}
        className={controlClass}
        {...rest}
      />
      {hint && (
        <p id={`${id}-hint`} className="text-[15px] leading-normal text-soft">
          {hint}
        </p>
      )}
      <p id={`${id}-issue`} role="alert" className="text-[15px] font-medium text-alert">
        {issue}
      </p>
    </div>
  );
}

function MessageField({ id, issue }: { id: string; issue?: string }) {
  const { t } = useI18n();
  return (
    <div className="mt-2 flex flex-col gap-1.5">
      <label htmlFor={id} className={labelClass}>
        {t('Bạn đang cần hỗ trợ việc gì?')} <Optional />
      </label>
      <textarea
        id={id}
        name="message"
        rows={4}
        maxLength={2000}
        aria-describedby={`${id}-issue`}
        className={cn(controlClass, 'resize-y py-3 leading-normal')}
      />
      <p id={`${id}-issue`} role="alert" className="text-[15px] font-medium text-alert">
        {issue}
      </p>
    </div>
  );
}
