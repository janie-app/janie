export const Colors = {
  background: '#FAFAF8',
  surface: '#FFFFFF',
  text: '#1A1A1A',
  textSecondary: '#6B6B6B',
  border: '#E8E8E4',
  primary: '#2C2C2C',
  primaryText: '#FFFFFF',
  accent: '#C4A882',
  error: '#B00020',
  selected: '#2C2C2C',
  selectedText: '#FFFFFF',
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const COLLECTOR_TYPES = [
  { value: 'amateur', label: 'Amateur' },
  { value: 'professional', label: 'Professional' },
  { value: 'investor', label: 'Investor' },
  { value: 'dealer', label: 'Dealer' },
  { value: 'gallery', label: 'Gallery' },
  { value: 'museum', label: 'Museum' },
] as const;
