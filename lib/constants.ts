import {
  Camera,
  Clock,
  Download,
  FileText,
  Gamepad2,
  Home,
  Info,
  Lock,
  Smartphone,
  Sparkles,
  TrendingUp,
  Zap,
} from 'lucide-react';
import type { NavigationItem, Highlight } from './types';

export const brand = {
  name: 'ARFIT',
  subtitle: 'Virtual Try-On',
  fullName: 'ARFIT — Virtual Try-On',
  tagline: 'Try before you buy — powered by Unity AR.',
  positioning:
    'A next-gen virtual try-on experience powered by Unity and AR Foundation. Try clothes on yourself in real-time through your browser or our native app.',
};

export const modes = [
  {
    id: 'unity-tryon',
    icon: Gamepad2,
    title: 'Unity Try-On (WebGL)',
    description:
      'Experience real-time AR try-on directly in your browser. Powered by Unity WebGL for stunning 3D visualization.',
    features: ['Real-time AR', '3D visualization', 'Browser-based'],
    href: '/try-on',
    badge: 'WebGL',
    gradient: 'from-violet-500 to-blue-600',
  },
  {
    id: 'native-app',
    icon: Download,
    title: 'Native App',
    description:
      'Download our mobile app for the best AR experience with full device camera access and optimized performance.',
    features: ['AR Foundation', 'Mobile optimized', 'Offline capable'],
    href: '/download',
    badge: 'Mobile',
    gradient: 'from-blue-500 to-purple-600',
  },
];

export const howItWorksSteps = [
  {
    step: 1,
    title: 'Open the app',
    description: 'Launch in browser or download the native app.',
    icon: Zap,
  },
  {
    step: 2,
    title: 'Choose a garment',
    description: 'Browse our catalog or upload your own.',
    icon: Camera,
  },
  {
    step: 3,
    title: 'See it on you',
    description: 'AR overlays the garment in real-time.',
    icon: Sparkles,
  },
];

export const highlights: Highlight[] = [
  {
    icon: Zap,
    label: 'Unity-powered',
    description: 'Real-time 3D rendering with Unity WebGL and AR Foundation.',
  },
  {
    icon: Lock,
    label: 'Privacy-first',
    description: 'All processing happens on your device. No images uploaded.',
  },
  {
    icon: Smartphone,
    label: 'Cross-platform',
    description: 'Works on browsers, Android, iOS, and desktop.',
  },
  {
    icon: FileText,
    label: 'Open & documented',
    description: 'Clear APIs and comprehensive documentation.',
  },
];

export const systemStats = [
  { label: 'Try-ons generated', value: 'Thousands', icon: TrendingUp },
  { label: 'AR latency', value: 'Real-time', suffix: '60fps on modern devices', icon: Clock },
  { label: 'Rendering', value: 'Unity 3D', suffix: 'WebGL & native', icon: Sparkles },
];

export const roadmapItems = [
  { label: 'Unity WebGL prototype', status: 'done' as const },
  { label: 'Web frontend (Next.js)', status: 'done' as const },
  { label: 'Unity AR integration', status: 'in-progress' as const },
  { label: 'Native mobile app', status: 'planned' as const },
  { label: 'Garment catalog API', status: 'planned' as const },
];

export const navigationItems: NavigationItem[] = [
  {
    title: 'Home',
    href: '/',
    description: 'Welcome to ARFIT',
    icon: Home,
  },
  {
    title: 'Try-On',
    href: '/try-on',
    description: 'AR virtual try-on experience',
    icon: Gamepad2,
    badge: 'Unity',
  },
  {
    title: 'Download',
    href: '/download',
    description: 'Get the native app',
    icon: Download,
  },
  {
    title: 'About',
    href: '/about',
    description: 'Learn more about the project',
    icon: Info,
  },
];

export const aboutContent = {
  lead: {
    title: 'About ARFIT',
    intro:
      'ARFIT is a next-generation virtual try-on platform powered by Unity AR technology. Experience clothes on yourself in real-time through your browser or our native mobile app.',
  },
  mission: 'Make online shopping feel confident and fun with immersive AR experiences — no extra hardware required.',
  principles: [
    {
      title: 'Immersive experience',
      description: 'Unity 3D rendering for realistic garment visualization.',
      icon: Sparkles,
    },
    {
      title: 'Privacy over everything',
      description: 'All AR processing happens on your device.',
      icon: Lock,
    },
    {
      title: 'Open by default',
      description: 'We document, we credit, we share.',
      icon: FileText,
    },
  ],
  technology: {
    title: 'Technology',
    intro: 'Built with cutting-edge AR and 3D rendering:',
    stack: [
      { name: 'Unity', purpose: 'for real-time 3D rendering and AR experiences.' },
      { name: 'AR Foundation', purpose: 'for cross-platform AR (ARKit + ARCore).' },
      { name: 'Unity WebGL', purpose: 'for browser-based AR try-on.' },
      { name: 'Next.js', purpose: 'for the web frontend and landing page.' },
    ],
  },
  responsibleUse: {
    title: 'Responsible Use',
    note: 'AR visualizations are previews, not exact product representations. Colors and fit may vary.',
  },
  credits: {
    title: 'Credits & Links',
    note: 'Built for research & demos.',
    links: [
      { label: 'Documentation', href: '/about' },
      { label: 'Privacy Policy', href: '/settings' },
      { label: 'Contact', href: '/contact' },
    ],
  },
};

export const privacyContent = {
  title: 'Privacy',
  description:
    'ARFIT processes all AR rendering on your device. No images are uploaded to our servers. The Unity WebGL build runs entirely in your browser.',
  data: {
    title: 'Data',
    description:
      'We store minimal analytics (page views, session duration) to improve the experience. No camera data is stored or transmitted.',
  },
  controls: [
    { label: 'Clear local cache', action: 'clearCache', variant: 'outline' as const },
    { label: 'Send diagnostics (opt-in)', action: 'toggleDiagnostics', variant: 'outline' as const },
  ],
};
