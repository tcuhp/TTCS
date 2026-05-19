import { Metadata } from 'next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PageTransition } from '@/components/ui/page-transition';
import { Smartphone, Monitor, Download as DownloadIcon } from 'lucide-react';
import { brand } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Download App',
  description: 'Download the native ARFIT app for iOS, Android, and Windows.',
};

export default function DownloadPage() {
  const platforms = [
    {
      name: 'Android',
      icon: Smartphone,
      status: 'Coming Soon',
      description: 'Get the full AR Core experience on supported Android devices.',
    },
    {
      name: 'iOS',
      icon: Smartphone,
      status: 'Coming Soon',
      description: 'Experience premium AR Kit features on your iPhone or iPad.',
    },
    {
      name: 'Windows',
      icon: Monitor,
      status: 'Coming Soon',
      description: 'High-performance desktop testing and development client.',
    },
  ];

  return (
    <PageTransition className="container max-w-4xl mx-auto px-4 py-12 md:py-20 mb-20">
      <div className="text-center space-y-4 mb-16">
        <h1 className="text-4xl md:text-5xl font-bold">Get the Native App</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          For the best performance and highest quality AR experience, download the native {brand.name} application.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {platforms.map((platform) => {
          const Icon = platform.icon;
          return (
            <Card key={platform.name} className="relative overflow-hidden group">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 text-primary">
                  <Icon className="w-6 h-6" />
                </div>
                <CardTitle>{platform.name}</CardTitle>
                <CardDescription>{platform.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button disabled className="w-full">
                  <DownloadIcon className="w-4 h-4 mr-2" />
                  {platform.status}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </PageTransition>
  );
}
