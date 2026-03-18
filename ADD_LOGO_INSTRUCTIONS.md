# How to Add Your Drakenstein Municipality Logo

## Quick Steps:

### 1. Prepare Your Logo
- **Format**: PNG with transparent background (recommended) or SVG
- **Size**: 200px wide × 60px high (or similar aspect ratio)
- **File name**: `logo.png` or `logo.svg`

### 2. Add Logo to Project
Copy your logo file to:
```
frontend/public/images/logo/logo.png
```

Or if you have an SVG:
```
frontend/public/images/logo/logo.svg
```

### 3. Update the Code (if using SVG instead of PNG)

If you're using an SVG file, update these files:

**frontend/src/components/layout/MainLayout.tsx** (line ~70):
```typescript
src="/images/logo/logo.svg"  // Change .png to .svg
```

**frontend/src/pages/Login.tsx** (line ~45):
```typescript
src="/images/logo/logo.svg"  // Change .png to .svg
```

### 4. Rebuild and Redeploy

```bash
# Rebuild the frontend
cd frontend
npm run build
cd ..

# Redeploy to AWS
./quick-deploy.sh
```

---

## Current Setup:

✅ Logo folder created: `frontend/public/images/logo/`
✅ Placeholder SVG logo created (you can replace this)
✅ MainLayout updated to display logo in sidebar
✅ Login page updated to display logo
✅ Fallback to "DM" avatar if logo not found

---

## Where the Logo Appears:

1. **Sidebar Navigation** (top left)
   - Shows on all pages
   - 40px height
   - Next to "Drakenstein Performance Mgmt" text

2. **Login Page** (center top)
   - Shows above login form
   - 80px height
   - Professional first impression

---

## Logo Specifications:

### Recommended:
- **Format**: PNG with transparency or SVG
- **Dimensions**: 200×60px (3.33:1 ratio)
- **File size**: < 100KB
- **Colors**: Should work on white background

### Alternative Sizes:
- Sidebar: Will scale to 40px height
- Login: Will scale to 80px height
- Maintains aspect ratio automatically

---

## Testing:

### Local Testing:
1. Add your logo to `frontend/public/images/logo/logo.png`
2. Run: `npm run dev` (in frontend folder)
3. Visit: http://localhost:3000
4. Check sidebar and login page

### After Deployment:
1. Visit: https://d24iqwxaona5wb.cloudfront.net
2. Logo should appear in sidebar
3. Visit: https://d24iqwxaona5wb.cloudfront.net/login
4. Logo should appear on login page

---

## Troubleshooting:

### Logo not showing?
1. Check file path: `frontend/public/images/logo/logo.png`
2. Check file name (case-sensitive): must be exactly `logo.png`
3. Clear browser cache: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
4. Check browser console for errors

### Logo too big/small?
Edit the `height` property in:
- MainLayout.tsx: `height: 40` (sidebar)
- Login.tsx: `height: 80` (login page)

### Want different logos for different pages?
You can add multiple logo files:
- `logo.png` - Main logo
- `logo-white.png` - White version for dark backgrounds
- `logo-small.png` - Smaller version for mobile

---

## Example: Adding Your Logo

```bash
# 1. Navigate to logo folder
cd frontend/public/images/logo/

# 2. Copy your logo (replace with your actual file path)
cp ~/Downloads/drakenstein-logo.png logo.png

# 3. Go back to project root
cd ../../../../

# 4. Rebuild
cd frontend && npm run build && cd ..

# 5. Redeploy
./quick-deploy.sh
```

---

## Need Help?

If you need to:
- Resize your logo
- Convert formats (JPG → PNG, etc.)
- Create a transparent background
- Optimize file size

Let me know and I can provide specific instructions!

---

**Current Status:**
- ✅ Folder structure created
- ✅ Code updated to use logo
- ✅ Placeholder logo provided
- ⏳ Waiting for your actual logo file

**Next Step:** Copy your logo to `frontend/public/images/logo/logo.png` and redeploy!
