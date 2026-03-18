# Logo Directory

Place your Drakenstein Municipality logo files here:

## Required Files:
- `logo.png` - Main logo (recommended: 200x60px)
- `logo-white.png` - White version for dark backgrounds (optional)
- `favicon.ico` - Browser favicon (16x16px or 32x32px)

## Usage:
The logo will be automatically displayed in:
- Sidebar navigation
- Login page
- Top navigation bar

## Supported Formats:
- PNG (recommended for transparency)
- SVG (best for scaling)
- JPG (if no transparency needed)

## To Add Your Logo:
1. Copy your logo file to this directory
2. Rename it to `logo.png` (or update the import path in MainLayout.tsx)
3. Rebuild the frontend: `npm run build`
4. Redeploy: `./quick-deploy.sh`
