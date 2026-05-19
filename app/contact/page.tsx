import { Metadata } from 'next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PageTransition } from '@/components/ui/page-transition';
import { Mail, Github, MessageSquare } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with the ARFIT team.',
};

export default function ContactPage() {
  return (
    <PageTransition className="container max-w-4xl mx-auto px-4 py-12 md:py-20 mb-20">
      <div className="text-center space-y-4 mb-16">
        <h1 className="text-4xl md:text-5xl font-bold">Contact Us</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Have questions, feedback, or want to collaborate? We'd love to hear from you.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
        <Card className="hover:border-primary/50 transition-colors">
          <CardHeader>
            <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-4 text-blue-500">
              <Mail className="w-6 h-6" />
            </div>
            <CardTitle>Email Support</CardTitle>
            <CardDescription>
              For general inquiries and support questions.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild variant="outline" className="w-full">
              <a href="mailto:phucthienvan2011@gmail.com">
                phucthienvan2011@gmail.com
              </a>
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:border-primary/50 transition-colors">
          <CardHeader>
            <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center mb-4 text-purple-500">
              <Github className="w-6 h-6" />
            </div>
            <CardTitle>GitHub</CardTitle>
            <CardDescription>
              Check out our code, report issues, or contribute.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild variant="outline" className="w-full">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                View GitHub Profile
              </a>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="mt-16 max-w-3xl mx-auto">
        <Card className="bg-muted/30">
          <CardHeader>
            <div className="flex items-center gap-3">
              <MessageSquare className="w-6 h-6 text-primary" />
              <CardTitle>FAQ</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-semibold mb-2">Can I use this for commercial purposes?</h3>
              <p className="text-sm text-muted-foreground">Currently ARFIT is a research and demonstration project. Please contact us for commercial licensing inquiries.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Do you collect any data?</h3>
              <p className="text-sm text-muted-foreground">No. All AR processing and image analysis happens locally on your device. We do not upload or store any camera data.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageTransition>
  );
}
