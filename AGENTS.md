# 한국어 새싹 — 단어 연습 게임

> 이 문서는 새 채팅 세션으로 작업을 이어가기 위한 핸드오프 문서입니다.

---

## 📁 프로젝트 위치

```
C:\Users\minc8\Documents\MyOpenCode\vocab-game\
```

---

## 🎯 프로젝트 개요

초급 한국어 학습자를 위한 **HTML 웹 기반 단어 연습 게임**입니다. 세종한국어 교육과정을 기반으로 5단계(레벨업) 구조로 설계되었으며, 복합형 게임 유형(매칭/퀴즈/입력/대화/랜덤)을 포함합니다.

| 항목 | 내용 |
|------|------|
| **프로젝트명** | 한국어 새싹 (이전: 세종 한국어) |
| **대상** | 초급 한국어 학습자 |
| **기술 스택** | HTML5, CSS3, Vanilla JavaScript, 순수 CSS (Tailwind 미사용) |
| **데이터 저장** | LocalStorage (랭킹, 오답노트, 잠금 해제 상태) |
| **발음 기능** | Web Speech API (브라우저 내장 TTS) |
| **디자인 테마** | "서울 밤하늘" 다크 모드 + 네온 포인트 컬러 |
| **배포** | GitHub Pages |
| **GitHub 저장소** | https://github.com/Hwang7340/kvocaA-game |
| **배포 URL** | https://hwang7340.github.io/kvocaA-game/ |

---

## 📂 파일 구조

```
vocab-game/
├── index.html          # 메인 게임 파일 (SPA, 모든 로직 포함)
├── css/
│   └── style.css       # 다크 테마 스타일 + 애니메이션
└── js/
    └── data.js         # 세종한국어 기반 단어/문장 데이터셋 (VOCAB_DATA)
```

---

## 🎮 5단계 게임 설계

| 단계 | 이름 | 유형 | 내용 | 시간 제한 |
|------|------|------|------|-----------|
| **Level 1** | 🎴 한글 친해지기 | 카드 매칭 | 한글 단어 ↔ 뜻/이모지 짝 맞추기 (8쌍) | 120초 |
| **Level 2** | 📝 단어 마스터 | 객관식 퀴즈 | 동사/형용사 뜻 맞추기 (12문제) | 120초 |
| **Level 3** | 🧩 문장 퍼즐 | 빈칸 입력 | 문장 완성하기 (10문제) | 150초 |
| **Level 4** | 💬 일상 회화 | 상황 대화 | 맥락에 맞는 응답 고르기 (8문제) | 120초 |
| **Level 5** | 👑 종합 도전 | 랜덤 복합 | 1~4단계 문제 랜덤 출제 (12문제) | 150초 |

### 잠금 해제 시스템
- 처음에는 **Level 1만** 플레이 가능
- 이전 단계를 클리어하면 다음 단계가 순차적으로 잠금 해제됨
- 상태는 `localStorage`의 `sejong_unlocked` 키에 저장

---

## ✨ 구현된 기능

### 1. 점수 시스템
- 기본 점수: 매칭 150pts, 퀴즈 100pts, 입력 120pts, 대화 130pts
- 시간 본너스: 남은 초 × 2pts
- 콤보 본너스: 3연속 이상 정답 시 콤보 수 × 20pts
- 힌트 사용 시 -50pts 차감

### 2. 랭킹 시스템
- LocalStorage에 점수/이름/날짜 저장 (`sejong_rankings`)
- 상위 10위까지 명예의 전당에 표시
- 랭킹 등록 시 이름 입력 (최대 10자)

### 3. 오답노트
- 틀린 문제 자동 수집 (`sejong_wrong`)
- 메뉴에서 복습 가능 (최근 50개 유지)
- 오답노트 비우기 기능 포함

### 4. 발음 듣기 (TTS)
- 🔊 버튼 클릭 시 `Web Speech API`로 한국어 발음 출력
- 지원되지 않는 브라우저에는 알림 메시지
- `data-text` 속성 + 이벤트 리스너 방식 (인라인 한글 인코딩 문제 회피)

### 5. 힌트 시스템
- 💡 버튼으로 초성 또는 의미 힌트 제공
- 레벨당 3회 제한, 사용 시 점수 차감

### 6. 추가 UI/UX
- 타이머 진행 바 (30% 이하 빨강, 60% 이하 노랑)
- 콤보 표시 (3콤보 이상 시 우상단 팝업)
- 정답/오답 애니메이션 (펄스, 쉐이크)
- 70% 이상 정확도 시 결과 화면에 축하 컨페티 효과
- 반응형 디자인 (모바일 ~ 데스크톱)

---

## 🎨 디자인 컨셉

| 요소 | 값 |
|------|-----|
| 배경 | `#0f0f1a` 다크 그라데이트 |
| 주색상 (Primary) | `#00d9c0` (민트) |
| 보조색상 (Secondary) | `#ff6b9d` (핑크) |
| 강조색상 (Accent) | `#ffd700` (골드) |
| 성공 | `#00d9a3` |
| 실패 | `#ff4757` |
| 폰트 | Noto Sans KR (Google Fonts CDN) |

---

## 🔧 디버깅 내역 (수정된 버그)

| # | 버그 | 원인 | 수정 내용 |
|---|------|------|-----------|
| 1 | **스크립트 전체 중단 — 모든 버튼 물반응** | `const state` 선언 시 `load()` 함수를 참조하는데, `load`가 `state`보다 뒤에 선언되어 **Temporal Dead Zone (TDZ)** 오류 발생 | 유틸리티 함수(`$`, `rand`, `shuffle`, `save`, `load`)를 `state`보다 앞으로 이동 |
| 2 | **메뉴 버튼 클릭 시 오류** | `showSection()` 내부에서 `event.target` 직접 참조. 인라인 `onclick`에서 `event`가 `undefined`면 `TypeError` | `onclick`에서 `this`를 명시적으로 전달하도록 변경 (`showSection('levels', this)`) |
| 3 | **매칭 게임 인덱스 참조 오류** | `flipCard`에서 `state.questions.find((_, i) => i === card.id)` 로직이 배열 순서 변경 후 잘못 참조 | 카드 객체에 단어 객체를 직접 저장(`card.word`)하도록 변경 |
| 4 | **TTS 인라인 `onclick` 한글 오류** | HTML 속성에 한글 문자열을 직접 넣으면 인코딩 문제 발생 | `data-text` 속성 + 이벤트 리스너 방식으로 변경 |
| 5 | **퀴즈 보기 순서 고정** | 보기가 항상 첫 번째에 정답이 있음 | `shuffle()` 함수로 보기 순서를 랜덤화 |
| 6 | **대화형 보기 순서 고정** | 동일한 문제 | 동일하게 `shuffle()` 적용 |
| 7 | **오답노트 `meaning` 필드 누락** | `q.meaning \|\| q.meaning`로 항상 undefined | fallback 체인 추가 (`q.en`, `q.answer` 활용) |
| 8 | **`localStorage` 오류 대응 없음** | 저장 공간 부족 시 예외 발생 | `try-catch`로 래핑, 실패 시 콘솔 경고만 출력 |
| 9 | **시간 제한 너무 짧음** | 레벨 2, 4가 90초로 플레이어 부담 | 모든 레벨을 120~150초로 조정 |
| 10 | **결과 팝업 한글 오타** | "병목 별" → 의미 불명 | "축하합니다!"로 수정 |
| 11 | **게임 화면에 현재 레벨 미표시** | 플레이 중 어떤 레벨인지 모름 | `level-name-display` 요소 추가 및 레벨 이름 표시 |
| 12 | **`state.unlockedLevels` 초기화 불일치** | `JSON.parse` 직접 호출, 다른 곳은 `load()` 함수 사용 | `load('sejong_unlocked')`로 통일 |
| 13 | **HTML 불필요한 닫기 태그** | `result-screen` 끝에 추가 `</div>`로 `.container`가 조기에 닫혀 DOM 깨짐 | 불필요한 `</div>` 제거 |
| 14 | **중복 코드 정리** | `handleWrong` 내 `q.meaning \|\| q.meaning \|\| ''`는 의미없는 중복 | `q.meaning \|\| ''`로 정리 |
| 15 | **`VOCAB_DATA` 로드 실패** | `data.js`가 로드되지 않으면 `VOCAB_DATA is not defined` | `startLevel()` 시작 부분에 `typeof VOCAB_DATA === 'undefined'` 체크 및 알림 추가 |

---

## 🌐 배포 정보

| 항목 | 값 |
|------|-----|
| **GitHub 저장소** | https://github.com/Hwang7340/kvocaA-game |
| **GitHub Pages URL** | https://hwang7340.github.io/kvocaA-game/ |
| **배포 방식** | GitHub Pages (Branch: `main`, Path: `/(root)`) |
| **커스텀 도메인** | 미사용 |

### Git 관리 상태
- 로컬 저장소: `C:\Users\minc8\Documents\MyOpenCode\vocab-game` (`.git` 초기화 완료)
- 원격 저장소: `origin` → `https://github.com/Hwang7340/kvocaA-game.git`
- 기본 브랜치: `main`
- 초기 커밋: `bd38a54` (Initial commit)

---

## 📊 데이터셋 요약 (`js/data.js`)

```
VOCAB_DATA
├── level1: 12개 단어 (명사 중심) + 이모지
├── level2: 12개 단어 (동사/형용사) + 4지선다 보기
├── level3: 10개 문장 (빈칸 채우기) + 힌트
├── level4: 8개 상황 (일상 회화) + 4지선다
└── level5: 12개 문제 (퀴즈/입력/대화 랜덤 복합)
```

---

## ▶️ 실행 방법

### 방법 1: 로컬 파일 열기
```
C:\Users\minc8\Documents\MyOpenCode\vocab-game\index.html
```
더블클릭 또는 브라우저에서 `file:///` 프로토콜로 열기

> **참고**: `file:///` 프로토콜로 열면 Web Speech API(TTS)가 일부 브라우저에서 제한될 수 있습니다.

### 방법 2: 배포된 사이트 접속
```
https://hwang7340.github.io/kvocaA-game/
```
HTTPS라 TTS를 포함한 모든 기능이 정상 작동합니다.

---

## 🔮 향후 개선 아이디어 (미구현)

- [ ] **난이도별 보기 개수 증가**: Level 2에서 보기 3→4→5개로 단계적 증가
- [ ] **레벨 3 문장 순서 배열 모드**: 단어를 드래그앤드롭으로 순서 맞추기
- [ ] **레벨 4 음성 인식**: 마이크로 한국어 발음 평가
- [ ] **서버 사이드 랭킹**: 여러 기기 간 랭킹 동기화
- [ ] **더 많은 단어 데이터**: 세종한국어 2~4권 단어 추가
- [ ] **다크/라이트 모드 토글**: 현재는 다크 모드만 지원
- [ ] **진동 피드백 (모바일)**: 정답/오답 시 햅틱 피드백
- [ ] **Service Worker**: PWA 지원 및 오프라인 플레이

---

## 📝 메모

- 프로젝트는 **단일 페이지 애플리케이션(SPA)** 형태로, 화면 전환은 CSS `hidden` 클래스 토글로 구현
- 모든 게임 로직은 `index.html` 내 `<script>` 태그에 포함 (모듈 분리 미적용)
- `data.js`는 전역 변수 `VOCAB_DATA`로 노출됨
- GitHub Pages 배포 시 파일 경로는 상대 경로(`css/style.css`, `js/data.js`)를 사용해야 함
- Git 커밋은 사용자 요청 시에만 수행

---

*작성일: 2026-05-13*
*최근 수정: 타이틀 변경 (세종 한국어 → 한국어 새싹), GitHub Pages 배포*
