export const Colors = {
  dark: {
    background: '#050505', // Very dark background
    text: '#FFFFFF',
    textSecondary: '#8E8E93',
    tint: '#FF453A', // Orange/Red accent
    icon: '#FFFFFF',
    tabIconDefault: '#8E8E93',
    tabIconSelected: '#FFFFFF',
    glass: {
      background: 'rgba(30, 30, 30, 0.6)',
      border: 'rgba(255, 255, 255, 0.1)',
    },
    gradients: {
      primary: ['#FF453A', '#FF9F0A'] as const, // Red to Orange
      dark: ['#1C1C1E', '#000000'] as const,
    }
  },
  light: {
    // Fallback, but we are focusing on Dark Mode
    background: '#FFFFFF',
    text: '#000000',
    textSecondary: '#8E8E93',
    tint: '#FF453A',
    icon: '#000000',
    tabIconDefault: '#8E8E93',
    tabIconSelected: '#FF453A',
    glass: {
      background: 'rgba(255, 255, 255, 0.8)',
      border: 'rgba(0, 0, 0, 0.1)',
    },
    gradients: {
      primary: ['#FF453A', '#FF9F0A'] as const,
      dark: ['#F2F2F7', '#FFFFFF'] as const,
    }
  },
};
