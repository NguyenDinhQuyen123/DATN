// app/wallet/page.tsx
"use client";

import SignedCodCard from "../components/cod/SignedCodCard";
import TransitMoneyCard from "../components/cod/TransitMoneyCard";
import ReconciliationHistory from "../components/cod/ReconciliationHistory";

export default function WalletPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* HEADER */}
      <div className="mb-8 flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-gray-900">
          Quản lý dòng tiền
        </h1>

        <p className="text-sm text-gray-500">
          Theo dõi COD, tiền vận chuyển và lịch sử đối soát
        </p>
      </div>

      {/* CARD OVERVIEW */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <SignedCodCard />

        <TransitMoneyCard />
      </div>

      {/* HISTORY */}
      <div className="mt-8">
        <ReconciliationHistory />
      </div>
    </div>
  );
}