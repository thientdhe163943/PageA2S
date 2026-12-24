import { SessionGate } from '@/components/shared/session-gate';
import { getAdminI18n } from '@/lib/i18n/admin-server';
import { LangProvider } from '@/lib/i18n/lang-provider';
import { RootDocument, rootMetadata } from '../root-document';

export const metadata = rootMetadata;

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { lang, messages } = await getAdminI18n();
  return (
    <RootDocument lang={lang}>
      <LangProvider lang={lang} messages={messages}>
        <SessionGate>{children}</SessionGate>
      </LangProvider>
    </RootDocument>
  );
}
