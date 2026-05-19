import { NextResponse } from 'next/server';

export async function GET() {
  const isProd = process.env.NODE_ENV === 'production';
  return NextResponse.json({
    appName: 'ARFIT',
    version: '1.0.0',
    apiVersion: 'v1',
    features: {
      webglEnabled: true,
      nativeAppEnabled: false,
      garmentCatalog: true,
    },
    urls: {
      webgl: process.env.FRONTEND_URL || (isProd ? 'https://arfit.vercel.app' : 'http://localhost:3000'),
      api: process.env.BACKEND_URL || (isProd ? 'https://arfit.vercel.app' : 'http://localhost:3000'),
    },
  });
}
