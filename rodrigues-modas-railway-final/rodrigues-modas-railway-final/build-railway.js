#!/usr/bin/env node

/**
 * Custom build script for Railway deployment
 * This script ensures frontend assets are in the correct location for the Express server
 */

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

console.log('🚂 Building for Railway deployment...');

try {
  // Step 1: Build the frontend
  console.log('📦 Building frontend with Vite...');
  execSync('vite build', { stdio: 'inherit' });

  // Step 2: Copy frontend build to server/public
  const distPath = path.resolve('dist/public');
  const serverPublicPath = path.resolve('server/public');
  
  console.log('📁 Copying frontend build to server/public...');
  
  // Remove existing server/public if it exists
  if (fs.existsSync(serverPublicPath)) {
    fs.rmSync(serverPublicPath, { recursive: true, force: true });
  }
  
  // Copy dist/public to server/public
  fs.cpSync(distPath, serverPublicPath, { recursive: true });
  
  // Step 3: Build the backend
  console.log('🛠️ Building backend with esbuild...');
  execSync('esbuild server/index.ts --platform=node --packages=external --bundle --format=esm --outdir=dist', { stdio: 'inherit' });
  
  console.log('✅ Railway build completed successfully!');
  console.log('📂 Frontend assets: server/public/');
  console.log('📂 Backend bundle: dist/index.js');
  
} catch (error) {
  console.error('❌ Build failed:', error.message);
  process.exit(1);
}