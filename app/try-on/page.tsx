import { Metadata } from 'next';
import { Badge } from '@/components/ui/badge';
import { PageTransition } from '@/components/ui/page-transition';
import ARTryOnContainer from '@/components/ARTryOnContainer';

export const metadata: Metadata = {
  title: 'AR Try-On',
  description:
    'Experience real-time AR virtual try-on powered by Unity and MediaPipe — directly in your browser.',
};

export default function TryOnPage() {
  return (
    <PageTransition className="container max-w-6xl mx-auto px-4 py-8 md:py-12 flex-grow flex flex-col">
      <div className="mb-8">
        <Badge variant="outline" className="mb-4">
          Beta
        </Badge>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">AR Virtual Try-On</h1>
        <p className="text-muted-foreground max-w-2xl">
          See clothes on yourself in real-time. Powered by Unity WebGL for 3D
          rendering and MediaPipe AI for body tracking — all running locally in
          your browser.
        </p>
      </div>

      <ARTryOnContainer />
    </PageTransition>
  );
}
