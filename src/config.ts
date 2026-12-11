import Constants from 'expo-constants';

export type AppVariant = 'dev' | 'prod';

export const appVariant: AppVariant =
  Constants.expoConfig?.extra?.appVariant === 'prod' ? 'prod' : 'dev';
