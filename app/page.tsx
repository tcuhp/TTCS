import { Metadata } from 'next';
import { HeroSplit } from '@/components/HeroSplit';
import { StatsSection } from '@/components/StatsSection';
import { SectionDivider } from '@/components/ui/section-divider';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight, Download, Gamepad2 } from 'lucide-react';
import Link from 'next/link';
import { modes, howItWorksSteps, highlights, brand } from '@/lib/constants';
import { Roadmap } from '@/components/Roadmap';
import { FinalCTA } from '@/components/FinalCTA';
import { StickyMobileCTA } from '@/components/StickyMobileCTA';

export const metadata: Metadata = {
  title: brand.fullName,
  description: brand.tagline,
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen pb-16 md:pb-0">
      <HeroSplit />
      <StickyMobileCTA />
      
      <div className="container mx-auto px-4 py-16">
        <StatsSection />
      </div>

      <SectionDivider />

      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <Badge variant="secondary" className="mb-4">Experience ARFIT</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Choose Your Experience</h2>
              <p className="text-lg text-muted-foreground">
                Try on clothes instantly in your browser, or download our app for the full mobile AR experience.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {modes.map((mode, index) => {
              const Icon = mode.icon;
              return (
                <ScrollReveal key={mode.id} delay={index * 0.1}>
                  <Card className="h-full flex flex-col relative overflow-hidden group hover:border-primary/50 transition-colors">
                    <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${mode.gradient} opacity-10 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110`} />
                    <CardHeader>
                      <div className="flex items-center justify-between mb-4">
                        <div className={`p-3 rounded-xl bg-gradient-to-br ${mode.gradient} text-white`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <Badge variant="outline">{mode.badge}</Badge>
                      </div>
                      <CardTitle className="text-2xl">{mode.title}</CardTitle>
                      <CardDescription className="text-base">{mode.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow flex flex-col">
                      <ul className="space-y-3 mb-8 flex-grow">
                        {mode.features.map((feature, i) => (
                          <li key={i} className="flex items-center text-sm">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary mr-3" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <Button asChild className="w-full group/btn" size="lg">
                        <Link href={mode.href}>
                          {mode.id === 'native-app' ? (
                            <><Download className="mr-2 w-4 h-4" /> Download App</>
                          ) : (
                            <><Gamepad2 className="mr-2 w-4 h-4" /> Launch Player</>
                          )}
                          <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
              <p className="text-lg text-muted-foreground">
                Get started in three simple steps.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto relative">
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-border -z-10" />
            {howItWorksSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <ScrollReveal key={step.step} delay={index * 0.1}>
                  <div className="flex flex-col items-center text-center group">
                    <div className="w-24 h-24 rounded-full bg-background border-4 border-border flex items-center justify-center mb-6 relative group-hover:border-primary transition-colors">
                      <Icon className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
                      <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                        {step.step}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <SectionDivider />

      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <Badge variant="secondary" className="mb-4">Technology</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Built for Everyone</h2>
              <p className="text-lg text-muted-foreground">
                ARFIT combines cutting-edge AR with privacy-first principles.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((highlight, index) => {
              const Icon = highlight.icon;
              return (
                <ScrollReveal key={index} delay={index * 0.1}>
                  <Card className="h-full bg-background/50 hover:bg-background transition-colors">
                    <CardHeader>
                      <Icon className="w-8 h-8 text-primary mb-2" />
                      <CardTitle className="text-lg">{highlight.label}</CardTitle>
                      <CardDescription>{highlight.description}</CardDescription>
                    </CardHeader>
                  </Card>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Project Status</h2>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <Roadmap />
          </ScrollReveal>
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}
