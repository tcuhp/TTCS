import { Metadata } from 'next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PageTransition } from '@/components/ui/page-transition';
import { brand, aboutContent } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn more about ARFIT and our mission.',
};

export default function AboutPage() {
  return (
    <PageTransition className="container max-w-4xl mx-auto px-4 py-12 md:py-20 mb-20">
      <div className="space-y-12">
        <div className="text-center space-y-4">
          <Badge variant="outline" className="mb-4">{brand.name}</Badge>
          <h1 className="text-4xl md:text-5xl font-bold">{aboutContent.lead.title}</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {aboutContent.lead.intro}
          </p>
        </div>

        <Card className="bg-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle>Our Mission</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-medium">{aboutContent.mission}</p>
          </CardContent>
        </Card>

        <div>
          <h2 className="text-2xl font-bold mb-6">Core Principles</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {aboutContent.principles.map((principle, index) => {
              const Icon = principle.icon;
              return (
                <Card key={index}>
                  <CardHeader>
                    <Icon className="w-8 h-8 text-primary mb-2" />
                    <CardTitle className="text-xl">{principle.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{principle.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>{aboutContent.technology.title}</CardTitle>
            <CardDescription>{aboutContent.technology.intro}</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {aboutContent.technology.stack.map((item, index) => (
                <li key={index} className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <div>
                    <span className="font-semibold">{item.name}</span>{' '}
                    <span className="text-muted-foreground">{item.purpose}</span>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <div className="bg-muted p-6 rounded-lg text-sm text-muted-foreground">
          <p className="font-medium text-foreground mb-2">{aboutContent.responsibleUse.title}</p>
          <p>{aboutContent.responsibleUse.note}</p>
        </div>
      </div>
    </PageTransition>
  );
}
