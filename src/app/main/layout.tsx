import Header from "@/src/components/layout/header";
import Footer from "@/src/components/layout/footer";
import { AuthProvider } from "@/src/features/auth/auth-account/context/AuthContext";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </AuthProvider>
  );
}