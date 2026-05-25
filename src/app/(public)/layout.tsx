import Footer from "@/src/shared/components/layout/footer";
import Header from "@/src/shared/components/layout/header";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />

      <div className="min-h-screen flex items-center justify-center mt-20">
        {children}
      </div>
      <Footer />
    </>
  );
}