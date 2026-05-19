'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ModeToggle } from '@/components/ModeToggle';
import { NavigationLink } from '@/components/NavigationLink';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Settings, Mail, Moon, Sun, Menu } from 'lucide-react';
import { cn } from '@/lib/utils';
import { navigationItems } from '@/lib/constants';
import { useTheme } from 'next-themes';

export default function NavBar() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();

  return (
    <nav className="w-full border-b bg-background/80 backdrop-blur-xl sticky top-0 z-50">
      <div className="container mx-auto px-3 sm:px-4">
        <div className="flex items-center justify-between h-14 sm:h-16">
          <Link href="/" className="flex items-center space-x-2 sm:space-x-3 group">
            <div className="relative">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl overflow-hidden group-hover:scale-110 transition-transform duration-200">
                <Image
                  src="/arfit-logo.png"
                  alt="ARFIT Logo"
                  width={40}
                  height={40}
                  className="w-full h-full object-contain"
                  priority
                />
              </div>
              <div className="absolute -inset-1 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl sm:rounded-2xl opacity-0 group-hover:opacity-20 blur transition-all duration-200" />
            </div>
            <div>
              <h1 className="text-base sm:text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                ARFIT
              </h1>
              <p className="text-[10px] sm:text-xs text-muted-foreground -mt-0.5 sm:-mt-1">Virtual Try-On</p>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-1">
            {navigationItems.map((item) => {
              const isActive = pathname === item.href;
              return <NavigationLink key={item.href} item={item} isActive={isActive} />;
            })}
          </div>

          <div className="md:hidden">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8" aria-label="Navigation Menu">
                  <Menu className="w-5 h-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                {navigationItems.map((item) => {
                  const isActive = pathname === item.href;
                  const Icon = item.icon;
                  return (
                    <DropdownMenuItem key={item.href} asChild>
                      <Link href={item.href} className={cn('flex items-center gap-3 cursor-pointer', isActive && 'bg-accent')}>
                        <Icon className="w-4 h-4 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="font-medium text-sm truncate">{item.title}</span>
                            {item.badge && <Badge variant="secondary" className="h-3.5 px-1 text-[10px] flex-shrink-0">{item.badge}</Badge>}
                          </div>
                          <p className="text-xs text-muted-foreground truncate">{item.description}</p>
                        </div>
                      </Link>
                    </DropdownMenuItem>
                  );
                })}
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/contact" className="flex items-center gap-3 cursor-pointer">
                    <Mail className="w-4 h-4 flex-shrink-0" />
                    <span className="text-sm">Contact</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
                  {theme === 'dark' ? <><Sun className="mr-2 h-4 w-4" /><span>Light Mode</span></> : <><Moon className="mr-2 h-4 w-4" /><span>Dark Mode</span></>}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="flex items-center space-x-1 sm:space-x-2">
            <div className="hidden md:block">
              <Link href="/settings">
                <Button variant={pathname === '/settings' ? 'default' : 'outline'} size="sm" className="h-8 sm:h-10">
                  <Settings className="h-3.5 w-3.5 sm:h-4 sm:w-4 sm:mr-2" />
                  <span className="hidden sm:inline">Settings</span>
                </Button>
              </Link>
            </div>
            <div className="hidden lg:flex items-center gap-1">
              <Link href="/contact">
                <Button variant="ghost" size="sm" className="h-8 px-2" title="Contact">
                  <Mail className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </div>
            <div className="hidden md:block">
              <ModeToggle />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
