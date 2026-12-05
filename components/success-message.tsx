"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { CheckCircle, X } from "lucide-react";

interface SuccessMessageProps {
  title: string;
  message: string;
  buttonText: string;
  onContinue: () => void;
  asPopup?: boolean;
  onClose?: () => void;
}

export default function SuccessMessage({
  title,
  message,
  buttonText,
  onContinue,
  asPopup = false,
  onClose,
}: SuccessMessageProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (asPopup) {
    if (!mounted) return null;
    return createPortal(
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="success-title"
      >
        <div className="relative w-full max-w-md rounded-2xl bg-white p-8 text-center text-[#1a1a1a] shadow-2xl">
          <button
            type="button"
            onClick={onClose}
            className="absolute right-3 top-3 rounded-full p-2 text-gray-500 hover:bg-gray-100"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="mb-5 flex justify-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>
          </div>
          <h2 id="success-title" className="mb-3 text-3xl font-semibold text-[#00418d]">
            {title}
          </h2>
          <p className="mx-auto mb-8 max-w-md text-gray-700">{message}</p>
          <button
            type="button"
            onClick={onContinue}
            className="rounded-md bg-[#00418d] px-10 py-3 font-medium text-white hover:bg-[#00336e]"
          >
            {buttonText}
          </button>
        </div>
      </div>,
      document.body
    );
  }

  return (
    <div className="text-center text-white">
      <div className="mb-6 flex justify-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-500/20">
          <CheckCircle className="h-12 w-12 text-green-400" />
        </div>
      </div>
      <h2 className="mb-4 text-3xl font-semibold">{title}</h2>
      <p className="mx-auto mb-8 max-w-md text-gray-100">{message}</p>
      <button
        type="button"
        onClick={onContinue}
        className="rounded-md bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] px-10 py-3 font-medium text-white hover:opacity-90"
      >
        {buttonText}
      </button>
    </div>
  );
}
