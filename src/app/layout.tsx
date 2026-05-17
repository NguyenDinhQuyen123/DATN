import "./globals.css";
import { AuthProvider } from "@/src/features/auth/auth-account/context/AuthContext";
import Providers from "@/src/components/Users/providers";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <Providers>{children}</Providers>
        </AuthProvider>
      </body>
    </html>
  );
}