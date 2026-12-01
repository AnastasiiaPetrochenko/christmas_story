import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { LogoMark } from '@/components/layout/Logo';

export function AuthShell({ title, subtitle, children, footer }: { title: string; subtitle: string; children: ReactNode; footer: ReactNode }) {
  return (
    <div className="flex min-h-[90vh] items-center justify-center px-4 pb-10 pt-28">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="glass w-full max-w-md rounded-[2rem] p-8 sm:p-10">
        <LogoMark className="mx-auto size-12" />
        <h1 className="mt-5 text-center font-display text-4xl text-champagne">{title}</h1>
        <p className="mt-2 text-center text-sm text-muted">{subtitle}</p>
        <div className="mt-8">{children}</div>
        <div className="mt-8 text-center text-sm text-muted">{footer}</div>
      </motion.div>
    </div>
  );
}
