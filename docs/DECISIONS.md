# 구현 결정

| 항목 | 결정 및 근거 |
| --- | --- |
| Framework | Flutter에서 Expo SDK 58(React Native 0.88, TypeScript)로 전환했다. 라우팅은 Expo Router를 쓴다. |
| Application ID | 명세에 기본 ID가 지정되지 않아 `com.makejustsmile.app`을 선택했다. dev에는 `.dev`를 붙인다. |
| Variant | Flutter flavor 대신 `app.config.ts`에서 `APP_VARIANT` 환경 변수로 dev·prod를 나눈다. 값이 없으면 dev다. |
| Native 폴더 | Continuous Native Generation을 쓴다. `android/`는 prebuild로 생성하고 Git에서 제외한다. |
| Play Billing | `expo-iap`를 사용한다. `initConnection` 결과로 결제 가용 여부를 판단한다. |
| 상태 주입 | 현재 주입 대상이 결제 구현체 하나라서 Riverpod 대응 라이브러리 대신 React Context를 쓴다. |
| 기본 언어 | 시스템 언어 목록에서 가장 먼저 일치하는 한국어·영어·일본어를 선택한다. 일치하는 언어가 없으면 한국어를 쓴다. |
| 미이식 의존성 | Flutter의 drift, 알림, 위젯, Rive, 오디오 패키지는 코드에서 쓰지 않아 옮기지 않았다. 해당 기능을 구현할 때 Expo 대응 패키지를 추가한다. |

[expo-iap](https://github.com/hyochan/expo-iap) · [Expo app variants](https://docs.expo.dev/tutorial/eas/multiple-app-variants/)
