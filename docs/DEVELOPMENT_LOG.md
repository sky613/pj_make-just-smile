# 개발 기록

## 2026-12-10 · 1단계

- Android 전용 Flutter 프로젝트, dev·prod flavor, 기본 진입점, 번역 리소스와 홈 화면 뼈대를 추가했다.
- dev용 Fake 및 prod용 Play 결제 구현체를 앱 시작 시 주입하도록 연결했다. 결제 가용 여부 조회 인터페이스를 추가했다.
- 의존성의 안정 버전을 조사하고 `flutter pub outdated`에서 직접 의존성이 현재 최신 안정 버전과 일치하는 것을 확인했다.
- 첫 정적 분석에서 Flutter 3.50의 기존 Material API 사용이 4건 보고됐다. `material_ui`를 직접 의존성으로 선언해 앱 코드와 `gen_l10n` 출력을 새 API로 전환했다. `flutter analyze --no-pub`를 다시 실행한 결과 이슈는 0건이다.
- 설치된 `in_app_purchase_android` 0.5.5의 Android Gradle 소스에서 `com.android.billingclient:billing:9.1.0`을 확인했다.
- 첫 APK 빌드에서 Rive의 Gradle 작업이 `PATH`에 없는 `dart`를 호출해 중단됐다. 빌드 셸에 Flutter SDK의 `bin`을 추가하고 재시도했다.
- 사용자 요청에 따라 테스트 실행은 생략했다.

## 2026-12-10 · Expo 전환

- Flutter 프로젝트를 Expo SDK 58 TypeScript 프로젝트로 전환했다. 홈 화면, 라이트·다크 색상, 결제 경계, 한국어·영어·일본어 번역을 옮겼다.
- Flutter flavor를 `APP_VARIANT` 기반 `app.config.ts`로 대체했다. dev는 Fake, prod는 `expo-iap` 결제 구현체를 쓴다.
- 기존 Flutter 소스와 Android 프로젝트는 저장소 밖 `../Make-Just-Smile-flutter-backup/`으로 옮겼다.
- 사용자 요청에 따라 테스트, 실행 확인, Type Check, APK 빌드는 생략했다.
