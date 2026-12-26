import React from "react";
import { useStore } from "../context/StoreContext";

const ToastNotification = () => {
  const { toast } = useStore();
  if (!toast) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 animate-fade-in">
      <div className={`flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-xl border text-sm font-medium ${
        toast.type === 'info'
          ? 'bg-slate-900 text-white border-slate-700'
          : 'bg-brand-600 text-white border-brand-500'
      }`}>
        <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
        <span>{toast.message}</span>
      </div>
    </div>
  );
};

export default ToastNotification;
