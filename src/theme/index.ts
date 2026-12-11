import { useColorScheme } from 'react-native';

export const accent = '#FFD65C';

const light = {
  background: '#FFF8E8',
  surface: '#FFFFFF',
  text: '#493B2D',
  secondaryText: '#766954',
  primaryContainer: accent,
  onPrimaryContainer: '#493B2D',
};

const dark: AppColors = {
  background: '#211B15',
  surface: '#2E261E',
  text: '#F5ECDD',
  secondaryText: '#C2B39C',
  primaryContainer: accent,
  onPrimaryContainer: '#211B15',
};

export type AppColors = typeof light;

export function useAppColors(): AppColors {
  return useColorScheme() === 'dark' ? dark : light;
}
