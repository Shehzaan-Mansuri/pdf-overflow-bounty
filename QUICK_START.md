# Quick Start Guide - 5 Minutes to Test

## 🚀 Super Fast Setup

### 1. Install Dependencies (30 seconds)

```bash
npm install
```

### 2. Generate Test PDF (30 seconds)

```bash
npm test
```

### 3. Review Output (1 minute)

Open `output-report.pdf` and check for:

- ❌ Content extending beyond page width
- ❌ Tables that are too wide
- ❌ Text that doesn't wrap

---

## 🔧 Make Your Fix (10-30 minutes)

### Edit Template

```bash
# Open in your editor
code template.html
# or
notepad template.html
```

### Common fixes to try:

**Fix 1: Add max-width to container**

```css
.report-container {
  max-width: 190mm; /* Add this */
  margin: 0 auto;
  overflow: hidden;
}
```

**Fix 2: Make tables responsive**

```css
table {
  width: 100%;
  table-layout: fixed;
}

td,
th {
  word-wrap: break-word;
}
```

**Fix 3: Wrap long text**

```css
.text-content {
  word-wrap: break-word;
  overflow-wrap: break-word;
}
```

---

## ✅ Test Your Fix

### Generate New PDF

```bash
npm test
```

### Check Results

1. Open `output-report.pdf`
2. Verify no overflow
3. Check all pages look good
4. Done! 🎉

---

## 📦 What You Get

```
pdf-overflow-bounty/
├── README.md                    ← Full documentation
├── QUICK_START.md              ← This file
├── VISUAL_GUIDE.md             ← Problem examples
├── package.json                ← NPM config
├── run-pdf-generation.js       ← Test script
├── template.html               ← 🎯 FIX THIS FILE
├── sample-report.pdf           ← Current broken output
├── sample-report-data.json     ← Test data
└── output-report.pdf           ← Generated after npm test
```

---

## 🎯 Goal

Make `output-report.pdf` have:

- ✅ No horizontal overflow
- ✅ All content within A4 boundaries
- ✅ Clean page breaks
- ✅ Readable text

---

## 💡 Pro Tips

1. **Test in browser first**

   ```bash
   # Open template.html in browser
   # Press Ctrl+P to see print preview
   # Faster than generating PDF each time
   ```

2. **Check specific sections**

   - Header: Lines 1-300
   - Tables: Lines 800-1000
   - Content: Lines 1000-1500

3. **Common culprits**
   - Fixed widths (width: 1200px)
   - No word-wrap on text
   - Tables without max-width
   - Missing overflow: hidden

---

## ⚡ One-Liner Test

```bash
npm install && npm test && start output-report.pdf
```

This will:

1. Install dependencies
2. Generate PDF
3. Open the result

---

## 🆘 Troubleshooting

**Error: puppeteer not found**

```bash
npm install
```

**Error: template.html not found**

```bash
# Make sure you're in the pdf-overflow-bounty folder
cd pdf-overflow-bounty
```

**PDF looks the same**

- Clear your PDF viewer cache
- Close and reopen the PDF
- Check you saved template.html

---

## 📊 Example Change

**Before:**

```html
<div style="width: 1000px">
  <!-- Too wide! -->
  Long text here...
</div>
```

**After:**

```html
<div style="width: 100%; max-width: 190mm; word-wrap: break-word">
  Long text here...
</div>
```

---

## ✨ That's It!

You're ready to:

1. Make changes to `template.html`
2. Run `npm test`
3. Check `output-report.pdf`
4. Repeat until perfect!

**Happy fixing! 🎨**

---

## 📚 Need More Info?

- `README.md` - Full details
- `VISUAL_GUIDE.md` - Problem examples
- `template.html` - The source code

**Questions?** Check the README.md file for more detailed documentation.
