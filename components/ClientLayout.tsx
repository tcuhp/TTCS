'use client';

import { ThemeProvider } from '@/components/ThemeProvider';
import NavBar from '@/components/NavBar';
import StatusFooter from '@/components/StatusFooter';
import { Toaster } from '@/components/ui/sonner';
import { useMount } from '@/lib/hooks/useMount';
import { AnimatePresence } from 'framer-motion';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const mounted = useMount();

  if (!mounted) return null;
  return (
    <div className="min-h-screen relative">
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
        <NavBar />
        <AnimatePresence mode="wait" initial={false}>
          {children}
        </AnimatePresence>
        <StatusFooter />
        <Toaster />
      </ThemeProvider>
    </div>
  );
}
