# Celeste Sovereign — Project Instructions

이 파일은 Claude Code가 새 세션을 열 때마다 자동으로 읽는 프로젝트 인스트럭션입니다.

---

## 프로젝트 개요

**Celeste Sovereign** 개인 브랜드 원페이지 웹사이트.

- **목적:** 개인 브랜드 소개 — 현재 단계에서 코칭/서비스/상품 판매 없음
- **타겟:** 영어권 글로벌 여성
- **주제:** Feminine energy, goddess presence, relationship leadership, sensual confidence, elegant body language
- **모든 웹사이트 텍스트는 영어로 작성**
- **레퍼런스:** The Feminine Glow (분위기/레이아웃 감각만, 내용/디자인 복사 금지)

---

## 사이트 구조 (원페이지, 4개 섹션)

```
[Navigation] sticky header — 로고 + About · My Passion · Contact
[1] Hero       — 이름, 오버라인 서브타이틀, tagline, 소셜 버튼 2개
[2] About      — 짧은 자기소개
[3] My Passion — 6개 주제 (3-col grid, 텍스트만)
[4] Contact    — 컨택 폼 (Name / Email / Message / Submit)
[Footer]       — 소셜 아이콘 + Privacy Policy + 카피라이트
```

---

## 브랜드 무드

**Elegant · Feminine · Refined · Calm · Luxurious**

- 모노톤 웜 어스 컬러 (크림/베이지/코코아/캐러멜)
- 넓은 여백, 최소한의 요소
- Editorial — Vogue/럭셔리 브랜드 감성

---

## 색상 (확정)

```
BG Cream:         #F7F1E8   (기본 배경)
BG Soft Beige:    #EFE3D4   (섹션 교차 배경)
Text Dark Cocoa:  #2B211C   (헤딩 + 본문)
Text Muted:       #6F5E52   (캡션, 오버라인)
Text Inverse:     #F7F1E8   (버튼 위 텍스트)
Accent Caramel:   #9B6A4E   (링크)
Accent Hover:     #7E5642   (링크 호버)
Border:           #E3D4C2   (구분선, input border)
Button BG:        #2B211C
Button Text:      #F7F1E8
```

---

## 폰트 (확정)

```
Heading: Cormorant Garamond — weights 300, 400 + italic
Body/UI: Inter — weights 400, 500
```

Google Fonts:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Inter:wght@400;500&display=swap">
```

---

## 반드시 지킬 규칙 (ALWAYS)

- `tokens.css`를 HTML에서 가장 먼저 import
- 섹션 배경 교차 순서: Hero(#F7F1E8) → About(#EFE3D4) → My Passion(#F7F1E8) → Contact(#EFE3D4) → Footer(#F7F1E8)
- Contact form input: bottom border only (전체 박스 테두리 금지)
- My Passion 6개 주제: 텍스트만, 아이콘 없음
- 애니메이션: scroll fade-in (opacity + translateY, 0.6s ease-out) 만 허용
- 모바일에서도 동일하게 elegant하고 가독성 좋아야 함
- 웹사이트 텍스트는 영어

---

## 절대 금지 (NEVER)

- 초록색 계열 배경
- 화이트(`#ffffff`) 배경 — 항상 `#F7F1E8` 크림 사용
- 코칭/서비스/예약 관련 섹션
- "Coming Soon", "Blog", "Resources", "Book a Call" 섹션
- Cormorant Garamond weight 600 이상
- Inter weight 600 이상
- 복잡한 애니메이션, parallax, 과한 장식
- My Passion 아이콘

---

## 파일 구조

```
/
├── CLAUDE.md          ← 이 파일 (Claude 인스트럭션)
├── DESIGN_GUIDE.md    ← 디자인 결정사항 마스터 문서
├── CONTENT.md         ← 영어 카피 마스터
├── tokens.css         ← CSS 변수 + 기본 스타일 (가장 먼저 import)
└── index.html         ← 메인 사이트 (빌드 시 생성)
```

---

## 콘텐츠 참고

모든 영어 카피는 `CONTENT.md` 참고. 텍스트를 임의로 바꾸거나 새로 쓰지 말 것.

---

## 단계 현황

- [x] 디자인 시스템 확정 (컬러, 폰트, 레이아웃)
- [x] 문서 작업 완료 (DESIGN_GUIDE, tokens, CONTENT, CLAUDE)
- [ ] 빌드 플랜 수립 (플랜 모드에서 진행)
- [ ] 실제 빌드 (index.html + CSS)
