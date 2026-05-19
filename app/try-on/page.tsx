import { Metadata } from 'next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PageTransition } from '@/components/ui/page-transition';
import { Gamepad2, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Unity WebGL Try-On',
  description: 'Experience AR virtual try-on in your browser.',
};

export default function TryOnPage() {
  return (
    <PageTransition className="container max-w-5xl mx-auto px-4 py-8 md:py-12 flex-grow flex flex-col">
      <div className="mb-8">
        <Badge variant="outline" className="mb-4">Beta Feature</Badge>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">AR WebGL Player</h1>
        <p className="text-muted-foreground">
          Experience real-time virtual try-on powered by Unity AR directly in your browser.
        </p>
      </div>

      <div className="flex-grow flex flex-col">
        <Card className="flex-grow flex flex-col min-h-[500px] border-2 bg-black/5 overflow-hidden">
          <CardContent className="flex-grow p-0 relative flex flex-col items-center justify-center text-center">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-purple-500/5" />
            <div className="relative z-10 max-w-md p-6">
              <div className="w-20 h-20 bg-background rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-primary/20">
                <Gamepad2 className="w-10 h-10 text-primary" />
              </div>
              <h2 className="text-2xl font-bold mb-4">Unity WebGL Coming Soon</h2>
              <p className="text-muted-foreground mb-8">
                The Unity AR module is currently being optimized for web delivery. Check back soon for the full browser-based AR experience.
              </p>
              <div className="space-y-4">
                <Button asChild size="lg" className="w-full">
                  <Link href="/download">
                    Try Native App Instead
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/">Return Home</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="mt-8 grid sm:grid-cols-2 gap-6">
          <Card className="bg-muted/30">
            <CardHeader>
              <CardTitle className="text-lg">System Requirements</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Modern web browser (Chrome, Firefox, Safari)</li>
                <li>• WebGL 2.0 support</li>
                <li>• Webcam access for AR features</li>
                <li>• Hardware acceleration enabled</li>
              </ul>
            </CardContent>
          </Card>
          <Card className="bg-muted/30">
            <CardHeader>
              <CardTitle className="text-lg">Privacy Notice</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                This experience requires camera access. All image processing happens locally on your device via WebAssembly. No camera data is sent to our servers.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageTransition>
  );
}
