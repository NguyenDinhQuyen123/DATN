"use client";

import React, { useEffect } from "react";

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
  maxWidth?: string;
};

export default function FormModal({
  open,
  onClose,
  title,
  subtitle,
  icon,
  footer,
  children,
  maxWidth = "max-w-lg",
}: Props) {
  /* ESC close */
  useEffect(() => {
    if (!open) return;

    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener(
      "keydown",
      handler
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handler
      );
    };
  }, [open, onClose]);

  /* lock scroll */
  useEffect(() => {
    document.body.style.overflow = open
      ? "hidden"
      : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  const handleBackdrop = (
    e: React.MouseEvent<HTMLDivElement>
  ) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="
        fixed
        inset-0
        z-50
        flex
        items-center
        justify-center
        bg-slate-900/50
        backdrop-blur-sm
        p-4
      "
      onClick={handleBackdrop}
      role="dialog"
      aria-modal="true"
    >
      {/* Modal */}
      <div
        className={`
          w-full
          ${maxWidth}
          overflow-hidden
          rounded-3xl
          bg-white
          shadow-2xl
          border
          border-slate-200
          animate-in
          fade-in
          zoom-in-95
          duration-200
        `}
      >
        {/* Header */}
        <div
          className="
            flex
            items-center
            justify-between
            border-b
            border-slate-200
            px-6
            py-5
            bg-white
          "
        >
          <div className="flex items-center gap-4">
            {icon && (
              <div
                className="
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-2xl
                  bg-blue-600
                  text-white
                  shadow-md
                "
              >
                {icon}
              </div>
            )}

            <div>
              <h2
                className="
                  text-lg
                  font-bold
                  text-slate-800
                "
              >
                {title}
              </h2>

              {subtitle && (
                <p className="text-sm text-slate-500">
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          <button
            onClick={onClose}
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-xl
              text-slate-400
              transition-all
              duration-300
              hover:bg-red-50
              hover:text-red-500
            "
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div
          className="
            space-y-4
            px-6
            py-5
            bg-white
          "
        >
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div
            className="
              flex
              items-center
              justify-end
              gap-3
              border-t
              border-slate-200
              bg-slate-50
              px-6
              py-4
            "
          >
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}