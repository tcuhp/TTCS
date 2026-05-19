'use client';

import { Shield, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { APP_VERSION } from '@/lib/version';

export default function StatusFooter() {
  return (
    <footer className="fixed bottom-0 left-0 right-0 border-t bg-background/80 backdrop-blur-sm z-10">
      <div className="container mx-auto px-4 py-2">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-4">
            <span className="font-medium">ARFIT</span>
          </div>
          <div className="flex items-center gap-2">
            <span>Powered by Unity AR</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-muted-foreground/70">{APP_VERSION}</span>
            <div className="flex items-center gap-1.5">
              <Shield className="h-3 w-3 text-green-500" />
              <span>On-device processing</span>
            </div>
            <Link href="/about" className="flex items-center gap-1 hover:text-primary transition-colors">
              Docs
              <ExternalLink className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
