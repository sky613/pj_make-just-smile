import type { ConfigContext, ExpoConfig } from 'expo/config';

type AppVariant = 'dev' | 'prod';

const variant: AppVariant = process.env.APP_VARIANT === 'prod' ? 'prod' : 'dev';
const isDev = variant === 'dev';

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: isDev ? '그냥 웃어봐 Dev' : '그냥 웃어봐',
  slug: 'make-just-smile',
  scheme: 'makejustsmile',
  version: '0.1.0',
  orientation: 'portrait',
  icon: './assets/icon.png',
  userInterfaceStyle: 'automatic',
  platforms: ['android'],
  android: {
    package: isDev ? 'com.makejustsmile.app.dev' : 'com.makejustsmile.app',
    versionCode: 1,
    adaptiveIcon: {
      backgroundColor: '#FFD65C',
      foregroundImage: './assets/android-icon-foreground.png',
      backgroundImage: './assets/android-icon-background.png',
      monochromeImage: './assets/android-icon-monochrome.png',
    },
    predictiveBackGestureEnabled: false,
  },
  plugins: ['expo-router', 'expo-localization', 'expo-iap'],
  extra: { appVariant: variant },
});
