export interface Feature {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  href: string;
  variant: 'default' | 'secondary' | 'outline';
  badge?: string;
  stats: string;
  gradient: string;
}

export interface Highlight {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  description: string;
}

export interface NavigationItem {
  title: string;
  href: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

export interface UnityBuildConfig {
  loaderUrl: string;
  dataUrl: string;
  frameworkUrl: string;
  codeUrl: string;
}

export type GarmentSlot = 'shirt' | 'pant' | 'outfit';

export interface Garment {
  id: string;
  name: string;
  category: GarmentSlot;
  slot: GarmentSlot;
  unityItemId: string;
  thumbnailUrl: string;
  description: string;
  color?: string;
  isActive: number;
}