# Theme Configuration Guide

This guide explains how to quickly change colors, fonts, and other design tokens throughout the BRIGANTI landing page.

## Quick Start

### 1. **CSS Variables** (Fastest for theme changes)

All design tokens are available as CSS variables in `src/index.css`. Change any variable, and it applies everywhere:

```css
/* In your styles or inline styles */
color: var(--color-primary);
background-color: var(--color-bg-dark);
font-family: var(--font-family-heading);
```

### 2. **Tailwind Classes** (Using Tailwind CSS utilities)

Custom Tailwind classes are mapped to CSS variables:

```jsx
// Before (hardcoded colors)
<button className="bg-purple-600 text-white">Click me</button>

// After (using theme variables)
<button className="bg-primary text-text-light">Click me</button>
```

### 3. **Theme Configuration File** (Reference only)

See `src/theme.js` for all available design tokens in a JavaScript object format. This is for reference and documentation.

---

## Making Changes

### ✨ Change Brand Colors

Edit `src/index.css` and modify the color variables under `:root`:

```css
:root {
  /* Current: Purple theme */
  --color-primary: #a855f7;
  --color-primary-dark: #9333ea;
  --color-primary-light: #c084fc;
  
  /* Change to blue: */
  --color-primary: #3b82f6;
  --color-primary-dark: #2563eb;
  --color-primary-light: #60a5fa;
}
```

### 🔤 Change Fonts

Update font family variables in `src/index.css`:

```css
:root {
  /* Change heading font to Georgia */
  --font-family-heading: 'Georgia', serif;
  
  /* Or change base font to a custom font */
  --font-family-base: 'Nunito', sans-serif;
}
```

### 📏 Change Font Sizes

Modify the font size variables to make text globally smaller or larger:

```css
:root {
  /* Make all text 10% larger */
  --font-size-base: 1.1rem;      /* was 1rem */
  --font-size-lg: 1.24rem;       /* was 1.125rem */
  --font-size-xl: 1.375rem;      /* was 1.25rem */
  /* etc... */
}
```

### 🎨 Available CSS Variables

#### Colors
```
--color-primary
--color-primary-dark
--color-primary-light
--color-secondary
--color-secondary-light
--color-bg-dark
--color-bg-medium
--color-bg-light
--color-text-light
--color-text-medium
--color-text-dark
--color-accent-purple
--color-accent-success
--color-accent-warning
--color-accent-error
```

#### Typography
```
--font-family-base
--font-family-heading
--font-family-mono
--font-size-xs through --font-size-7xl
--font-weight-light through --font-weight-bold
```

#### Spacing
```
--spacing-xs (4px)
--spacing-sm (8px)
--spacing-md (16px)
--spacing-lg (24px)
--spacing-xl (32px)
--spacing-2xl (48px)
--spacing-3xl (64px)
```

#### Other
```
--radius-sm through --radius-2xl    (border radius)
--transition-fast/base/slow         (animation duration)
```

---

## Examples

### Example 1: Dark Mode Theme

```css
:root {
  --color-bg-light: #0f172a;
  --color-text-dark: #f8fafc;
  --color-text-medium: #cbd5e1;
}
```

### Example 2: Corporate Blue Theme

```css
:root {
  --color-primary: #1e40af;
  --color-primary-dark: #1e3a8a;
  --color-primary-light: #3b82f6;
  --color-accent-purple: #2563eb;
}
```

### Example 3: Minimal Typography

```css
:root {
  --font-family-base: 'Inter', sans-serif;
  --font-family-heading: 'Inter', sans-serif;
  --font-weight-bold: 600;  /* Use semibold instead */
}
```

---

## How Components Use These Variables

Each component can use CSS variables in multiple ways:

### Method 1: Direct CSS Variable Usage
```jsx
<div style={{ color: 'var(--color-primary)' }}>Styled with CSS variable</div>
```

### Method 2: Tailwind Classes (Recommended)
```jsx
<div className="text-primary-light bg-bg-dark">Styled with custom Tailwind classes</div>
```

### Method 3: Fallback to Color Names
```jsx
<div className="text-purple-600">Falls back to standard Tailwind if needed</div>
```

---

## Pro Tips

1. **Test Changes Instantly**: Modify `src/index.css` and save. The dev server will hot-reload and you'll see changes immediately.

2. **Export Theme Programmatically**: The `src/theme.js` file can be imported and used in JavaScript for dynamic theming:
   ```jsx
   import { theme } from './theme.js'
   const primaryColor = theme.colors.primary.DEFAULT
   ```

3. **Document Your Theme**: Keep comments in `src/index.css` explaining why you chose certain values.

4. **Version Control**: When you find a nice color scheme, create a git branch so you can easily switch between themes.

---

## Troubleshooting

**Problem**: Changes to CSS variables aren't showing up
- **Solution**: Make sure you edited `src/index.css` and saved it. The dev server should auto-reload. Check browser console for errors.

**Problem**: Tailwind classes aren't working
- **Solution**: The custom Tailwind colors (like `bg-primary`) only work because we extended the Tailwind config in `tailwind.config.js`. If you use standard Tailwind classes (like `bg-purple-600`), they'll always work as a fallback.

**Problem**: Want to revert to default theme
- **Solution**: Reset `src/index.css` to the original purple theme values.

---

**Happy theming! 🎨**
