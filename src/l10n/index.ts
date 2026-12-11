import { useLocales } from 'expo-localization';

import en from './en.json';
import ja from './ja.json';
import ko from './ko.json';

export type Messages = typeof ko;

const messages: Record<string, Messages> = { ko, en, ja };

export function resolveMessages(languageCodes: (string | null)[]): Messages {
  for (const code of languageCodes) {
    if (code && code in messages) {
      return messages[code];
    }
  }
  return ko;
}

export function useMessages(): Messages {
  const locales = useLocales();
  return resolveMessages(locales.map((locale) => locale.languageCode));
}
