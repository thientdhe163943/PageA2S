import { AdminLanguageSelect } from '@/components/shared/admin-language-select';
import { Card } from '@/components/ui/card';
import { getAdminI18n } from '@/lib/i18n/admin-server';
import { LangProvider } from '@/lib/i18n/lang-provider';
import { RootDocument, rootMetadata } from '../root-document';

export const metadata = rootMetadata;

export default async function AuthLayout({ children }: { children: React.ReactNode }) {
  const { lang, messages } = await getAdminI18n();
  return (
    <RootDocument lang={lang}>
      <LangProvider lang={lang} messages={messages}>
        <main className="grid min-h-screen content-center justify-items-center gap-4 p-4">
          <Card className="w-full max-w-sm p-6">{children}</Card>
          <AdminLanguageSelect />
        </main>
      </LangProvider>
    </RootDocument>
  );
}
