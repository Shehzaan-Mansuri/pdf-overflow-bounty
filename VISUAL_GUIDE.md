# PDF Overflow Issue - Visual Guide

## Problem Examples

### Issue 1: Table Overflow

```
┌─────────────────────────────────────────┐
│  A4 Page Boundary (210mm)               │
│                                         │
│  ┌────────────────────────────────────┐ │
│  │ Service Summary Table              │ │
│  ├────────────────────────────────────┤ │
│  │ Column 1 | Column 2 | Column 3    │ │
│  │ Data     | Data     | Data...   ──┼─┼──> OVERFLOWS!
│  └────────────────────────────────────┘ │
└─────────────────────────────────────────┘
```

**Current**: Table extends beyond page width  
**Expected**: Table fits within page boundaries with proper wrapping

---

### Issue 2: Long Text Overflow

```
┌─────────────────────────────────────────┐
│  Page Boundary                          │
│                                         │
│  This is a very long text that should──┼──> OVERFLOWS!
│  wrap but instead continues beyond the  │
│  page boundary causing horizontal       │
│  scrolling in the PDF                   │
└─────────────────────────────────────────┘
```

**Current**: Text doesn't wrap and extends beyond page  
**Expected**: Text wraps to next line within page width

---

### Issue 3: Page Break Problems

```
Page 1                          Page 2
┌────────────────────┐         ┌────────────────────┐
│                    │         │                    │
│ Section Header     │         │ ...ontent split    │
│ Some con───────────┼────────>│                    │
└────────────────────┘         │                    │
                               └────────────────────┘
```

**Current**: Content splits awkwardly across pages  
**Expected**: Sections stay together or break cleanly

---

## Test Cases to Validate

### ✅ Test 1: Page Width

```bash
# Check that no element exceeds A4 width
max-width: 210mm (or appropriate container width)
```

### ✅ Test 2: Text Wrapping

```css
/* Ensure text wraps properly */
word-wrap: break-word;
overflow-wrap: break-word;
white-space: normal;
```

### ✅ Test 3: Table Responsiveness

```css
/* Tables should fit within page */
table {
  width: 100%;
  max-width: 100%;
  table-layout: fixed; /* Or auto with proper column widths */
}
```

### ✅ Test 4: Page Breaks

```css
/* Prevent awkward breaks */
.section {
  page-break-inside: avoid;
  break-inside: avoid;
}
```

---

## Common CSS Fixes

### Fix 1: Container Width

```css
.report-container {
  max-width: 190mm; /* A4 width (210mm) minus margins */
  margin: 0 auto;
  overflow: hidden;
}
```

### Fix 2: Responsive Tables

```css
.table-wrapper {
  width: 100%;
  overflow-x: auto;
}

table {
  width: 100%;
  table-layout: fixed;
}

td,
th {
  word-wrap: break-word;
  overflow-wrap: break-word;
}
```

### Fix 3: Text Overflow

```css
.text-content {
  word-wrap: break-word;
  overflow-wrap: break-word;
  hyphens: auto;
  max-width: 100%;
}
```

### Fix 4: Image/Asset Sizing

```css
img {
  max-width: 100%;
  height: auto;
}
```

---

## Debugging Tips

### 1. Add Visual Boundaries

```css
/* Temporarily add borders to see boundaries */
.report-container {
  border: 2px solid red; /* Shows container bounds */
}
```

### 2. Check Element Widths

```javascript
// In browser console
document.querySelectorAll("*").forEach((el) => {
  if (el.offsetWidth > 800) {
    // Adjust threshold
    console.log("Wide element:", el, el.offsetWidth);
  }
});
```

### 3. Test Print Preview

- Open template.html in browser
- Use Ctrl+P / Cmd+P to see print preview
- Check for overflow issues visually

---

## Specific Problem Areas

Based on the template, check these sections:

### 1. Service Summary Table

- **Location**: Lines ~800-1000 in template.html
- **Issue**: Wide tables with many columns
- **Fix**: Adjust column widths, make responsive

### 2. Verification Details

- **Location**: Lines ~1200-1500
- **Issue**: Long text descriptions
- **Fix**: Add word-wrap, limit width

### 3. Footer Information

- **Location**: Bottom of template
- **Issue**: May not fit on all pages
- **Fix**: Ensure footer is properly positioned

### 4. Header Section

- **Location**: Top ~300 lines
- **Issue**: Fixed width elements
- **Fix**: Make responsive or set max-width

---

## Validation Checklist

Before submitting your fix:

- [ ] Generate PDF with `npm test`
- [ ] Open PDF in viewer (Adobe, Chrome, etc.)
- [ ] Check zoom level at 100%
- [ ] Scroll through all pages
- [ ] Verify no horizontal scroll
- [ ] Check all tables fit
- [ ] Verify text wraps properly
- [ ] Check page breaks are clean
- [ ] Test with different data (if possible)
- [ ] Verify print styles work

---

## Example: Before & After

### Before (Broken)

```html
<table style="width: 1200px">
  <!-- Fixed width too large! -->
  <tr>
    <td>Very long text that will overflow the page boundary...</td>
  </tr>
</table>
```

### After (Fixed)

```html
<table style="width: 100%; max-width: 100%">
  <tr>
    <td style="word-wrap: break-word; max-width: 300px">
      Very long text that will overflow the page boundary...
    </td>
  </tr>
</table>
```

---

## Resources for Testing

1. **Browser Print Preview**

   - Chrome: Ctrl+P → See print layout
   - Firefox: Ctrl+P → Preview
   - Edge: Ctrl+P → Print preview

2. **PDF Viewers**

   - Adobe Acrobat Reader
   - Chrome PDF viewer
   - macOS Preview

3. **Developer Tools**
   - F12 → Elements → Check computed widths
   - F12 → Console → Run width checks

---

## Need Help?

Review these files in order:

1. `README.md` - Overall instructions
2. This file - Visual examples
3. `template.html` - The file to fix
4. `sample-report.pdf` - Current broken output
5. `run-pdf-generation.js` - Test script

**Good luck! 🎨📄**
