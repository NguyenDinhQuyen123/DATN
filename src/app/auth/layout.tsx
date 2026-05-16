import Header from "@/src/components/layout/header";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />

      <div className="min-h-screen flex items-center justify-center">
        {children}
      </div>
    </>
  );
}