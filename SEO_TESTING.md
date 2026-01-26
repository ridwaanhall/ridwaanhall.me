# SEO Testing Guide for v2.ridwaanhall.com

This document describes how to test the SEO blocking implementation for v2.ridwaanhall.com.

## What Was Implemented

1. **robots.txt blocking**: The `/robots.txt` route now detects if the request is from `v2.ridwaanhall.com` and returns `Disallow: /` for all user agents.

2. **Meta robots tags**: The HTML `<head>` includes `<meta name="robots" content="noindex, nofollow">` when served from `v2.ridwaanhall.com`.

3. **Canonical URLs**: All pages include a canonical URL pointing to the main domain `ridwaanhall.com`.

## How to Test

### 1. Test robots.txt

**For v2.ridwaanhall.com:**
```bash
curl -H "Host: v2.ridwaanhall.com" https://v2.ridwaanhall.com/robots.txt
```

Expected output:
```
User-Agent: *
Disallow: /
Sitemap: https://ridwaanhall.com/sitemap.xml
```

**For ridwaanhall.com:**
```bash
curl https://ridwaanhall.com/robots.txt
```

Expected output:
```
User-Agent: *
Sitemap: https://ridwaanhall.com/sitemap.xml
```

### 2. Test Meta Robots Tags

**For v2.ridwaanhall.com:**
```bash
curl -s https://v2.ridwaanhall.com/ | grep -i "robots"
```

Expected to find:
```html
<meta name="robots" content="noindex, nofollow">
```

**For ridwaanhall.com:**
```bash
curl -s https://ridwaanhall.com/ | grep -i "robots"
```

Expected to find:
```html
<meta name="robots" content="index, follow">
```

### 3. Test Canonical URLs

**For both domains:**
```bash
curl -s https://v2.ridwaanhall.com/ | grep -i "canonical"
curl -s https://ridwaanhall.com/ | grep -i "canonical"
```

Expected: Both should point to `https://ridwaanhall.com/en` (or appropriate locale)

### 4. Browser Testing

1. Visit https://v2.ridwaanhall.com/
2. Open browser DevTools (F12)
3. Go to Elements/Inspector tab
4. Find the `<head>` section
5. Verify you see:
   - `<meta name="robots" content="noindex, nofollow">`
   - `<link rel="canonical" href="https://ridwaanhall.com/en">`

### 5. Google Search Console Testing

After deployment:
1. Use Google's URL Inspection Tool for both domains
2. For v2.ridwaanhall.com, Google should recognize:
   - "Indexing not allowed by 'noindex' tag"
   - "Blocked by robots.txt"

## Implementation Details

The solution uses Next.js `headers()` API to detect the incoming hostname:
- If hostname includes `v2.ridwaanhall.com`, SEO blocking is activated
- Otherwise, normal indexing behavior is maintained

Files modified:
- `src/app/robots.ts` - Dynamic robots.txt generation
- `src/app/[locale]/layout.tsx` - Metadata with conditional robots directives and canonical URLs
