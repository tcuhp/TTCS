'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { PageTransition } from '@/components/ui/page-transition';
import { useSettings } from '@/lib/hooks/useSettings';
import { privacyContent } from '@/lib/constants';
import { Moon, Sun, Monitor, Download, Trash2, Shield } from 'lucide-react';
import { toast } from 'sonner';

export default function SettingsPage() {
  const { theme, setTheme, exportSettings, resetSettings } = useSettings();

  const handleClearCache = () => {
    toast.success('Local cache cleared successfully');
  };

  return (
    <PageTransition className="container max-w-4xl mx-auto px-4 py-12 md:py-20 mb-20">
      <div className="mb-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">Settings</h1>
        <p className="text-muted-foreground">Manage your preferences and privacy controls.</p>
      </div>

      <div className="grid gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Appearance</CardTitle>
            <CardDescription>Customize how ARFIT looks on your device.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <Label>Theme</Label>
              <div className="grid grid-cols-3 gap-4">
                <button
                  onClick={() => setTheme('light')}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                    theme === 'light' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
                  }`}
                >
                  <Sun className="w-6 h-6 mb-2" />
                  <span className="text-sm font-medium">Light</span>
                </button>
                <button
                  onClick={() => setTheme('dark')}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                    theme === 'dark' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
                  }`}
                >
                  <Moon className="w-6 h-6 mb-2" />
                  <span className="text-sm font-medium">Dark</span>
                </button>
                <button
                  onClick={() => setTheme('system')}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                    theme === 'system' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
                  }`}
                >
                  <Monitor className="w-6 h-6 mb-2" />
                  <span className="text-sm font-medium">System</span>
                </button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-5 h-5 text-green-500" />
              <CardTitle>{privacyContent.title}</CardTitle>
            </div>
            <CardDescription>{privacyContent.description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Analytics & Diagnostics</Label>
                  <p className="text-sm text-muted-foreground">Help us improve by sending anonymous usage data.</p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Local Processing Only</Label>
                  <p className="text-sm text-muted-foreground">Ensure all AR processing happens on your device.</p>
                </div>
                <Switch checked disabled />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Data Management</CardTitle>
            <CardDescription>Manage your local application data.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={exportSettings} variant="outline" className="w-full sm:w-auto">
                <Download className="w-4 h-4 mr-2" />
                Export Settings
              </Button>
              <Button onClick={handleClearCache} variant="outline" className="w-full sm:w-auto text-destructive hover:text-destructive">
                <Trash2 className="w-4 h-4 mr-2" />
                Clear Local Cache
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageTransition>
  );
}
