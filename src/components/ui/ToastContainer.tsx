import React from 'react';
import { useApp } from '../../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useApp();

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 w-full max-w-sm pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, scale: 0.9, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -10 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="pointer-events-auto flex gap-3 p-4 rounded-xl bg-espresso-950 text-white shadow-2xl border border-espresso-800"
          >
            {/* Dynamic Status Icon */}
            <div className="flex-shrink-0 pt-0.5">
              {toast.type === 'success' ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              ) : toast.type === 'error' ? (
                <AlertCircle className="w-5 h-5 text-red-400" />
              ) : (
                <Sparkles className="w-5 h-5 text-terracotta-400" />
              )}
            </div>

            {/* Content text */}
            <div className="flex-grow">
              <h4 className="text-xs font-bold font-serif text-white uppercase tracking-wider">
                {toast.message}
              </h4>
              {toast.submessage && (
                <p className="text-[11px] text-espresso-300 mt-1 leading-normal">
                  {toast.submessage}
                </p>
              )}
            </div>

            {/* Dismiss check */}
            <button
              onClick={() => removeToast(toast.id)}
              className="flex-shrink-0 self-start p-1.5 rounded-full hover:bg-espresso-900 text-espresso-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Dismiss toast"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
