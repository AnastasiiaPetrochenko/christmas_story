import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { useToastStore } from '@/stores/toast';
import { t } from '@/i18n';

const icons = {
  success: <CheckCircle2 className="size-5 text-pine-400" />,
  error: <XCircle className="size-5 text-berry-400" />,
  info: <Info className="size-5 text-gold-300" />,
};

export function Toaster() {
  const { toasts, dismiss } = useToastStore();
  return (
    <div className="pointer-events-none fixed inset-x-0 top-20 z-[1000] flex flex-col items-center gap-2 px-4" aria-live="polite">
      <AnimatePresence>
        {toasts.map((item) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            className="glass pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-2xl px-4 py-3 shadow-xl"
          >
            {icons[item.tone]}
            <p className="flex-1 text-sm">{item.message}</p>
            <button onClick={() => dismiss(item.id)} className="text-muted hover:text-ink" aria-label={t('common.dismiss')}>
              <X className="size-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
