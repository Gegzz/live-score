/**
 * Theme constants for consistent styling across the application
 */

export const colors = {
  // Background colors
  background: {
    primary: '#2a2a2a',
    secondary: '#3a3a3a',
    tertiary: '#555',
    white: '#ffffff',
  },
  
  // Text colors
  text: {
    primary: '#ffffff',
    secondary: '#999',
    tertiary: '#333',
    light: '#ccc',
  },
  
  // Status colors
  status: {
    live: '#FFC107',
    finished: '#4CAF50',
    cancelled: '#F44336',
    error: '#d32f2f',
  },
  
  // UI elements
  ui: {
    border: '#666',
    hover: '#f5f5f5',
    active: '#e8e8e8',
  },
} as const;

export const breakpoints = {
  mobile: '768px',
  tablet: '1024px',
} as const;

export const spacing = {
  xs: '4px',
  sm: '6px',
  md: '8px',
  lg: '12px',
  xl: '16px',
  xxl: '20px',
  xxxl: '24px',
  xxxxl: '32px',
  xxxxxl: '48px',
} as const;

export const typography = {
  fontFamily: "'Barlow', sans-serif",
  fontSize: {
    xs: '12px',
    sm: '14px',
    md: '16px',
    lg: '18px',
    xl: '20px',
    xxl: '24px',
    xxxl: '32px',
    xxxxl: '48px',
    xxxxxl: '64px',
  },
} as const;

export const layout = {
  maxWidth: {
    container: '1200px',
    loading: '440px',
  },
  grid: {
    filterColumn: '400px',
  },
} as const;

