# LearnAI - AI 기반 개인 맞춤 학습 플랫폼

듀오링고(Duolingo)를 벤치마킹한 AI 기반 개인 맞춤 학습 플랫폼입니다. Vite + React + TypeScript + Tailwind CSS를 사용하여 현대적이고 사용자 친화적인 웹 애플리케이션을 구축합니다.

## 🚀 기술 스택

- **빌드 도구**: Vite
- **프론트엔드 프레임워크**: React 18
- **언어**: TypeScript
- **스타일링**: Tailwind CSS
- **패키지 관리**: npm/yarn/pnpm

## 📋 프로젝트 요구사항

### 🎯 벤치마킹 대상: Duolingo (듀오링고)
듀오링고의 성공적인 요소들을 벤치마킹하여 한국 교육 시장에 특화된 학습 플랫폼을 구축합니다.

#### 듀오링고 핵심 벤치마킹 요소
- **게이미피케이션**: 포인트, 레벨, 스트릭 시스템
- **AI 기반 개인화**: 학습자 수준에 맞춘 난이도 조절
- **마이크로러닝**: 5-10분 단위의 짧은 학습 세션
- **적응형 학습**: 실시간 성과 분석 및 콘텐츠 조정
- **직관적인 UI/UX**: 사용자 친화적인 인터페이스
- **모바일 최적화**: 모든 디바이스에서 최적화된 경험

### 필수 기술 스택
- Vite (빠른 개발 서버 및 빌드 도구)
- React (사용자 인터페이스 라이브러리)
- TypeScript (타입 안전성)
- Tailwind CSS (유틸리티 우선 CSS 프레임워크)

### 권장 추가 라이브러리
- React Router (라우팅)
- React Query/TanStack Query (서버 상태 관리)
- Zustand/Redux Toolkit (클라이언트 상태 관리)
- React Hook Form (폼 관리)
- Zod (스키마 검증)
- Framer Motion (애니메이션)
- React Spring (스프링 애니메이션)
- React Icons (아이콘)

## 🛠️ 개발 환경 설정

### 필수 요구사항
- Node.js 18.0.0 이상
- npm, yarn, 또는 pnpm

### 프로젝트 생성
```powershell
# Vite를 사용한 React + TypeScript 프로젝트 생성
npm create vite@latest learnai -- --template react-ts

# 프로젝트 디렉토리로 이동
cd learnai

# 의존성 설치
npm install
```

### Tailwind CSS 설정
```powershell
# Tailwind CSS 설치
npm install -D tailwindcss postcss autoprefixer

# Tailwind 설정 파일 생성
npx tailwindcss init -p
```

### 개발 서버 실행
```powershell
# 개발 서버 시작
npm run dev

# 빌드
npm run build

# 빌드 결과 미리보기
npm run preview
```

## 📁 프로젝트 구조

```
src/
├── components/          # 재사용 가능한 컴포넌트
│   ├── ui/             # 기본 UI 컴포넌트
│   ├── game/           # 게이미피케이션 컴포넌트
│   ├── learning/       # 학습 관련 컴포넌트
│   └── layout/         # 레이아웃 컴포넌트
├── pages/              # 페이지 컴포넌트
│   ├── dashboard/      # 대시보드
│   ├── learning/       # 학습 페이지
│   ├── profile/        # 프로필 페이지
│   └── auth/           # 인증 페이지
├── hooks/              # 커스텀 React 훅
│   ├── useAuth.ts      # 인증 훅
│   ├── useProgress.ts  # 학습 진도 훅
│   └── useGame.ts      # 게임 상태 훅
├── utils/              # 유틸리티 함수
│   ├── ai.ts           # AI 관련 유틸리티
│   ├── game.ts         # 게임 로직 유틸리티
│   └── learning.ts     # 학습 관련 유틸리티
├── types/              # TypeScript 타입 정의
│   ├── user.ts         # 사용자 타입
│   ├── learning.ts     # 학습 관련 타입
│   └── game.ts         # 게임 관련 타입
├── styles/             # 글로벌 스타일
├── assets/             # 정적 자산 (이미지, 폰트 등)
│   ├── icons/          # 아이콘
│   ├── sounds/         # 사운드 효과
│   └── animations/     # 애니메이션
├── store/              # 상태 관리
│   ├── auth.ts         # 인증 상태
│   ├── progress.ts     # 학습 진도 상태
│   └── game.ts         # 게임 상태
├── App.tsx             # 메인 앱 컴포넌트
├── main.tsx            # 앱 진입점
└── index.css           # 글로벌 CSS
```

## 🎨 Tailwind CSS 사용 가이드

### 듀오링고 스타일 디자인 시스템
듀오링고의 색상 팔레트와 디자인 요소를 벤치마킹한 디자인 시스템을 적용합니다.

#### 색상 팔레트
```css
/* 듀오링고 스타일 색상 */
--primary-green: #58CC02;    /* 메인 그린 */
--secondary-green: #46B000;  /* 보조 그린 */
--accent-blue: #1CB0F6;      /* 액센트 블루 */
--warning-orange: #FF9600;   /* 경고 오렌지 */
--error-red: #FF4B4B;        /* 에러 레드 */
--text-dark: #4B4B4B;        /* 다크 텍스트 */
--text-light: #7B7B7B;       /* 라이트 텍스트 */
--bg-light: #F7F7F7;         /* 라이트 배경 */
```

### 기본 클래스 사용
```tsx
// 듀오링고 스타일 카드 컴포넌트
<div className="flex items-center justify-center min-h-screen bg-gray-50">
  <div className="bg-white p-8 rounded-2xl shadow-lg border-2 border-green-200">
    <div className="text-center">
      <div className="w-16 h-16 bg-green-500 rounded-full mx-auto mb-4 flex items-center justify-center">
        <span className="text-white text-2xl">🎯</span>
      </div>
      <h1 className="text-3xl font-bold text-gray-800 mb-4">
        학습을 시작해보세요!
      </h1>
      <p className="text-gray-600 mb-6">
        AI가 당신에게 맞춤형 학습 경험을 제공합니다.
      </p>
      <button className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-xl transition-colors">
        시작하기
      </button>
    </div>
  </div>
</div>
```

### 게이미피케이션 컴포넌트
```tsx
// 레벨 프로그레스 바
<div className="w-full bg-gray-200 rounded-full h-3 mb-4">
  <div className="bg-green-500 h-3 rounded-full transition-all duration-300" 
       style={{ width: `${progress}%` }}></div>
</div>

// 포인트 표시
<div className="flex items-center space-x-2 bg-yellow-100 px-4 py-2 rounded-full">
  <span className="text-yellow-600">⭐</span>
  <span className="font-bold text-yellow-700">{points}</span>
</div>

// 스트릭 카운터
<div className="flex items-center space-x-2 bg-orange-100 px-4 py-2 rounded-full">
  <span className="text-orange-600">🔥</span>
  <span className="font-bold text-orange-700">{streak}일 연속</span>
</div>
```

### 반응형 디자인
```tsx
// 모바일 우선 반응형 디자인
<div className="w-full md:w-1/2 lg:w-1/3 p-4">
  <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
    <div className="flex items-center mb-4">
      <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mr-3">
        <span className="text-white text-xl">📚</span>
      </div>
      <div>
        <h2 className="text-lg font-bold text-gray-800">수학</h2>
        <p className="text-sm text-gray-600">중급 레벨</p>
      </div>
    </div>
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-gray-600">진도율</span>
        <span className="font-bold text-green-600">75%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div className="bg-green-500 h-2 rounded-full" style={{ width: '75%' }}></div>
      </div>
    </div>
  </div>
</div>
```

## 🔧 개발 가이드라인

### 듀오링고 벤치마킹 개발 원칙
- **사용자 경험 우선**: 직관적이고 재미있는 인터페이스
- **모바일 퍼스트**: 모바일에서 최적화된 경험
- **게이미피케이션**: 학습 동기 부여를 위한 게임 요소
- **AI 개인화**: 사용자별 맞춤 학습 경험

### TypeScript 사용
- 모든 컴포넌트에 적절한 타입 정의
- Props 인터페이스 명시적 작성
- 제네릭 타입 활용
- 게임 상태 및 학습 데이터 타입 정의

### 컴포넌트 작성
- 함수형 컴포넌트 사용
- React Hooks 적극 활용
- 재사용 가능한 컴포넌트 설계
- 게이미피케이션 컴포넌트 모듈화

### 스타일링
- 듀오링고 스타일 색상 팔레트 사용
- Tailwind CSS 클래스 우선 사용
- 커스텀 CSS는 최소화
- 일관된 디자인 시스템 유지
- 애니메이션 및 전환 효과 적용

### 게이미피케이션 구현
- 포인트 시스템 및 레벨업 로직
- 스트릭 카운터 및 연속 학습 보상
- 성취도 배지 및 업적 시스템
- 리더보드 및 경쟁 요소

## 📦 배포

### Vercel 배포 (권장)
```powershell
# Vercel CLI 설치
npm i -g vercel

# 배포
vercel
```

### Netlify 배포
```powershell
# 빌드 후 dist 폴더를 Netlify에 업로드
npm run build
```

## 🎮 게이미피케이션 시스템

### 핵심 게임 요소
- **포인트 시스템**: 학습 활동별 포인트 적립
- **레벨 시스템**: 경험치 기반 레벨업
- **스트릭 카운터**: 연속 학습 일수 추적
- **성취도 배지**: 목표 달성 시 배지 획득
- **리더보드**: 친구들과의 경쟁 요소

### 학습 동기 부여
- **일일 목표**: 매일 달성할 수 있는 작은 목표
- **주간 챌린지**: 일주일 단위의 도전 과제
- **보상 시스템**: 포인트, 배지, 특별 아이템
- **진도 시각화**: 학습 진도를 시각적으로 표현

## 🤝 기여 가이드

1. 이슈 생성 또는 기존 이슈 확인
2. 새로운 브랜치 생성
3. 코드 작성 및 테스트
4. Pull Request 생성

## 🎯 듀오링고 벤치마킹 목표

### 성공 지표
- **사용자 참여도**: 일일 활성 사용자 (DAU) 증가
- **학습 완료율**: 문제 풀이 완료율 향상
- **사용자 유지율**: 월간 활성 사용자 (MAU) 증가
- **게임 요소 활용도**: 포인트 적립 및 레벨업 빈도

### 차별화 요소
- **한국 교육과정 연계**: 수능, 내신, 모의고사 대비
- **AI 개인화**: 학습자별 맞춤 문제 추천
- **소셜 기능**: 친구와의 학습 경쟁 및 협력
- **다양한 과목**: 수학, 영어, 과학, 국어 등

## 📄 라이선스

MIT License

## 📞 문의

프로젝트 관련 문의사항이 있으시면 이슈를 생성해주세요.