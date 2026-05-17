import './globals.css';

import { AppProviders } from '@/src/shared/providers/app-providers';

export const metadata = {
  title: 'WMS',
  description: 'Hệ thống quản lý vận chuyển và kho hàng',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}