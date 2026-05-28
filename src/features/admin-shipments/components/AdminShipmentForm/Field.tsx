import React from "react";

type Props = {
  label: string;
  error?: string;
  children: React.ReactNode;
};

export const cls = (err?: string) =>
  `w-full rounded-xl border px-4 py-2.5 text-sm text-slate-800 outline-none transition focus:ring-2 placeholder:text-slate-400 ${
    err
      ? "border-red-300 bg-red-50 focus:border-red-400 focus:ring-red-100"
      : "border-slate-200 bg-slate-50 focus:border-blue-400 focus:ring-blue-100 hover:border-slate-300"
  }`;

export default function Field({
  label,
  error,
  children,
}: Props) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
        {label}
      </label>

      {children}

      {error && (
        <p className="text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}