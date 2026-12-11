# 아키텍처

## 1단계 구조

- `app.config.ts`는 `APP_VARIANT`에 따라 앱 이름, Android package, 아이콘, Config Plugin을 정하고 `extra.appVariant`로 variant를 앱에 전달한다.
- `src/config.ts`는 `expo-constants`에서 variant를 읽는다.
- `src/app/`은 Expo Router의 라우트다. `index.tsx`는 `/home`으로 보내고, `_layout.tsx`는 Safe Area, 결제 Provider, Stack 네비게이터를 구성한다.
- `src/theme/`에는 라이트·다크 색상과 시스템 색상 모드에 맞춰 고르는 `useAppColors`가 있다.
- `src/features/purchases/`에 결제 경계가 있다. `BillingProvider`가 variant별 구현체를 React Context로 주입한다. Fake와 Play 구현체는 현재 가용 여부 조회만 제공한다.
- `src/l10n/`의 한국어·영어·일본어 JSON을 `useMessages`가 기기 언어에 맞춰 고른다.
