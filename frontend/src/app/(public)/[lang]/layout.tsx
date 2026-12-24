import type { Metadata } from 'next';
import { Hanken_Grotesk } from 'next/font/google';
import logo from '@/assets/site/logo.png';
import { JsonLd } from '@/components/site/json-ld';
import { LangProvider } from '@/lib/i18n/lang-provider';
import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';
import { LANGS, localePath } from '@/lib/i18n/lang';
import { clientMessages } from '@/lib/i18n/messages';
import { getI18n } from '@/lib/i18n/server';
import { company, isFilled } from '@/lib/site/company';
import { SITE_URL } from '@/lib/site/seo';
import { RootDocument, rootMetadata } from '../../root-document';

const hanken = Hanken_Grotesk({
  subsets: ['latin', 'vietnamese'],
  // Font này không có chữ Nhật nên dùng font Nhật sẵn có trên máy, tránh các bản "UI" vì chữ kana bị bóp hẹp.
  fallback: ['Hiragino Sans', 'Noto Sans JP', 'Yu Gothic', 'Meiryo', 'sans-serif'],
});

export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));

export const metadata: Metadata = { ...rootMetadata, metadataBase: new URL(SITE_URL) };

/** Dựng lại mỗi ngày để năm bản quyền ở chân trang luôn đúng; trang có bài viết tự đặt thời gian ngắn hơn. */
export const revalidate = 86400;

/** Khung chung của website công khai. Giao diện luôn sáng, tách khỏi màu của trang quản trị. */
export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const { lang, t } = await getI18n();
  return (
    <RootDocument lang={lang}>
      <LangProvider lang={lang} messages={clientMessages(lang)}>
        <div className={`site bg-white text-[17px] leading-relaxed text-copy ${hanken.className}`}>
          <a
            href="#noi-dung"
            className="fixed top-2 left-2 z-40 -translate-y-20 bg-gold px-5 py-3 font-semibold text-ink focus:translate-y-0"
          >
            {t('Tới nội dung chính')}
          </a>
          <SiteHeader />
          <main id="noi-dung">{children}</main>
          <SiteFooter />
          {isFilled(company.name) && (
            <JsonLd
              data={{
                '@type': 'AccountingService',
                name: company.name,
                legalName: company.legalName,
                alternateName: company.englishName,
                taxID: company.taxCode,
                foundingDate: company.activeSince,
                slogan: t(company.slogan),
                logo: SITE_URL + logo.src,
                description: t(company.description),
                url: SITE_URL + localePath(lang, '/'),
                ...(isFilled(company.phone) && { telephone: company.phone }),
                ...(isFilled(company.email) && { email: company.email }),
                ...(isFilled(company.address) && { address: company.address }),
              }}
            />
          )}
        </div>
      </LangProvider>
    </RootDocument>
  );
}
