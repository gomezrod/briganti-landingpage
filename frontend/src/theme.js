/**
 * Theme Configuration
 * 
 * This file defines all global design tokens used throughout the BRIGANTI landing page.
 * Modify these values to quickly update colors, fonts, and spacing across the entire app.
 * 
 * Changes made here will automatically sync with CSS variables and Tailwind classes.
 */

export const theme = {
  // Primary color palette - main brand colors
  colors: {
    primary: {
      DEFAULT: '#a855f7',
      dark: '#9333ea',
      light: '#c084fc',
    },
    secondary: {
      DEFAULT: '#1e293b',
      light: '#334155',
    },
    // Background colors
    bg: {
      dark: '#0f172a',
      medium: '#1e293b',
      light: '#f8fafc',
    },
    // Text colors
    text: {
      light: '#f1f5f9',
      medium: '#cbd5e1',
      dark: '#1e293b',
    },
    // Accent colors for special states
    accent: {
      purple: '#a855f7',
      success: '#10b981',
      warning: '#f59e0b',
      error: '#ef4444',
    },
  },

  // Font configuration
  fonts: {
    family: {
      base: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
      heading: "'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
      mono: "'Courier New', Courier, monospace",
    },
    size: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem',
      '5xl': '3rem',
      '6xl': '3.75rem',
      '7xl': '4.5rem',
    },
    weight: {
      light: 300,
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
  },

  // Spacing scale (used for padding, margin, gaps)
  spacing: {
    xs: '0.25rem',    // 4px
    sm: '0.5rem',     // 8px
    md: '1rem',       // 16px
    lg: '1.5rem',     // 24px
    xl: '2rem',       // 32px
    '2xl': '3rem',    // 48px
    '3xl': '4rem',    // 64px
  },

  // Border radius values
  radius: {
    sm: '0.25rem',
    md: '0.375rem',
    lg: '0.5rem',
    xl: '0.75rem',
    '2xl': '1rem',
  },

  // Transition timings
  transitions: {
    fast: '0.15s ease-in-out',
    base: '0.25s ease-in-out',
    slow: '0.35s ease-in-out',
  },
};

/**
 * QUICK CUSTOMIZATION GUIDE
 * ===========================
 * 
 * To change the entire color scheme:
 * 1. Update the colors.primary object to your brand colors
 * 2. The changes will automatically apply to all components
 * 
 * To change fonts:
 * 1. Update fonts.family.base or fonts.family.heading
 * 2. All text will use the new font families
 * 
 * Example: Change primary color from purple to blue
 * 
 * colors: {
 *   primary: {
 *     DEFAULT: '#3b82f6',  // blue-500
 *     dark: '#2563eb',     // blue-600
 *     light: '#60a5fa',    // blue-400
 *   },
 * }
 */
