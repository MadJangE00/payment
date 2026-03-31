# Payment - 포인트 충전 시스템

## 프로젝트 개요
- 사업자 없이 운영 가능한 포인트 충전 시스템
- GitHub Pages로 배포 (정적 사이트)
- PWA 지원 (홈 화면 추가, 오프라인 캐싱)

## 기술 스택
- **React 19** + TypeScript (Vite 8)
- **배포**: GitHub Pages (`npm run deploy`)
- **상태 관리**: localStorage 기반 (백엔드 없음)
- **결제 수단**: 토스 송금 링크 + 카카오페이

## 프로젝트 구조
```
src/
├── hooks/
│   ├── usePoints.ts           # 포인트 잔액 관리 (localStorage)
│   └── usePaymentHistory.ts   # 충전 내역 관리 (localStorage)
├── pages/
│   ├── Home.tsx               # 메인 - 잔액 표시 + 메뉴
│   ├── Charge.tsx             # 충전 - 금액 선택 → 결제수단 → 송금 링크
│   └── History.tsx            # 내역 - 충전 기록 리스트
├── App.tsx                    # 페이지 라우팅 (useState 기반)
├── App.css                    # 컴포넌트 스타일
├── index.css                  # 글로벌 스타일 + CSS 변수
└── main.tsx                   # 엔트리 + 서비스워커 등록

public/
├── manifest.json              # PWA 매니페스트
└── sw.js                      # 서비스 워커 (캐싱)
```

## 주요 기능
- **포인트 잔액 표시**: 홈 화면 상단 카드
- **포인트 충전**: 1,000 / 3,000 / 5,000 / 10,000 / 30,000 / 50,000원
- **결제 수단 선택**: 토스 송금 / 카카오페이
- **충전 내역**: 날짜, 금액, 상태(대기중/확인됨) 표시
- **다크모드**: `prefers-color-scheme` 자동 대응
- **PWA**: 오프라인 캐싱, 홈 화면 추가 가능

## 스크립트
```bash
npm run dev      # 개발 서버 (localhost:5173/payment/)
npm run build    # 프로덕션 빌드
npm run preview  # 빌드 결과 미리보기
npm run deploy   # GitHub Pages 배포 (gh-pages)
```

## TODO (미완료)
- [ ] `src/pages/Charge.tsx`의 `TOSS_LINK`, `KAKAO_LINK`를 실제 송금 링크로 교체
- [ ] PWA 아이콘 추가 (`public/icon-192.png`, `public/icon-512.png`)
- [ ] GitHub 레포 생성 및 첫 배포
- [ ] 관리자 페이지 (충전 요청 확인/승인)
- [ ] Firebase/Supabase 연동으로 서버 기반 포인트 관리 전환
- [ ] Next.js 마이그레이션 고려 (필요 시)

## 설계 결정
- **라우팅**: react-router 대신 useState로 단순 페이지 전환 (페이지 수가 적으므로)
- **포인트 저장**: localStorage (데모/MVP용, 프로덕션에서는 서버 필요)
- **결제 흐름**: 외부 송금 링크로 이동 → 현재는 데모로 즉시 포인트 추가 (실제로는 관리자 확인 후 추가해야 함)
- **base path**: `/payment/` (GitHub Pages 레포명 기준)
