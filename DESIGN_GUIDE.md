# Celeste Sovereign — Design Guide

> 개인 브랜드 원페이지 웹사이트 디자인 마스터 문서.
> 모든 값 확정됨. 변경 시 이 파일 + `tokens.css` 동시 업데이트.

---

## 1. Brand Mood

| 항목 | 값 |
|---|---|
| Mood keywords | Elegant · Feminine · Refined · Calm · Luxurious |
| Visual style | Editorial monochrome warm — 크림/코코아/캐러멜 단일 톤 계열 |
| References | The Feminine Glow (분위기/레이아웃 감각만 참고, 내용/디자인 복사 X) |
| Target audience | English-speaking global women |

---

## 2. 컬러 팔레트

### 2-1. Backgrounds

| 토큰 | 변수명 | HEX | 용도 |
|---|---|---|---|
| Cream (Base) | `--color-bg` | `#F7F1E8` | 기본 배경 / Hero, My Passion 섹션 |
| Warm Beige (Soft) | `--color-bg-soft` | `#EFE3D4` | About, Contact 섹션 / 교차 배경 |

> 초록색 배경 절대 사용하지 않음. 화이트(#ffffff) 순백도 사용하지 않음.

### 2-2. Text

| 토큰 | 변수명 | HEX | 용도 |
|---|---|---|---|
| Dark Cocoa | `--color-text` | `#2B211C` | 모든 헤딩 + 기본 본문 |
| Warm Taupe | `--color-text-muted` | `#6F5E52` | 캡션, 오버라인, 보조 텍스트 |
| Inverse | `--color-text-inverse` | `#F7F1E8` | 버튼 위 텍스트 (다크 배경용) |

### 2-3. Accent & UI

| 토큰 | 변수명 | HEX | 용도 |
|---|---|---|---|
| Warm Caramel | `--color-accent` | `#9B6A4E` | 링크 색상 |
| Caramel Dark | `--color-accent-hover` | `#7E5642` | 링크/버튼 hover 상태 |
| Soft Border | `--color-border` | `#E3D4C2` | 구분선, form input border |

### 2-4. Button

| 토큰 | 변수명 | HEX |
|---|---|---|
| Button BG | `--color-btn-bg` | `#2B211C` |
| Button Text | `--color-btn-text` | `#F7F1E8` |

### 2-5. 섹션 배경 교차 순서

```
Header (sticky, rgba 반투명)
  ↓
Hero        → #F7F1E8 (BG)
About       → #EFE3D4 (Soft)
My Passion  → #F7F1E8 (BG)
Contact     → #EFE3D4 (Soft)
Footer      → #F7F1E8 (BG, 얇게)
```

---

## 3. 타이포그래피

### 3-1. Font Family

| 용도 | Font | Weights | 비고 |
|---|---|---|---|
| Heading | Cormorant Garamond | 300, 400 + italic 변형 | Light + Regular만 사용. 600+ 사용 금지 |
| Body / UI | Inter | 400, 500 | 600+ 사용 금지 |

**Google Fonts import:**
```html
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Inter:wght@400;500&display=swap">
```

### 3-2. Type Scale

| 요소 | 클래스/태그 | Desktop | Mobile | Font | Weight | 특이사항 |
|---|---|---|---|---|---|---|
| Hero Name | `h1` | 72px | 44px | Cormorant Garamond | 300 | letter-spacing: -0.01em |
| Hero Subtitle | `.overline` | 14px | 13px | Inter | 500 | uppercase, letter-spacing: 2px, muted color |
| Hero Tagline | `.tagline` | 24px | 19px | Cormorant Garamond Italic | 400 | line-height: 1.4 |
| Section Title | `h2` | 42px | 32px | Cormorant Garamond | 400 | letter-spacing: -0.01em |
| Body | `p` | 18px | 16px | Inter | 400 | line-height: 1.7 |
| Small / Caption | `.text-sm` | 14px | 13px | Inter | 400 | |
| Button | `.btn` | 15px | 14px | Inter | 500 | uppercase, letter-spacing: 1px |
| Nav Links | `nav a` | 14px | 14px | Inter | 500 | |

### 3-3. Line Heights

| 토큰 | 값 | 용도 |
|---|---|---|
| `--lh-heading` | `1.1` | h1, h2, h3 |
| `--lh-body` | `1.7` | p, body text |
| `--lh-tagline` | `1.4` | hero tagline |

### 3-4. Italic 사용처

- Hero Tagline — 항상 italic
- About 인용구류 — italic 사용 가능
- My Passion 소개 문장 — 선택적 italic

---

## 4. 레이아웃

### 4-1. Container

| 항목 | 변수명 | 값 |
|---|---|---|
| Max content width | `--container-max` | `1080px` |
| Text max width | `--text-max-width` | `680px` |
| Container padding (mobile) | `--container-pad-sm` | `24px` |
| Container padding (desktop) | `--container-pad-lg` | `48px` |

### 4-2. Section Padding

| 섹션 | Desktop | Mobile |
|---|---|---|
| Hero | `120px` top/bottom | `80px` top/bottom |
| About, My Passion, Contact | `96px` top/bottom | `64px` top/bottom |
| Footer | `48px` top/bottom | `40px` top/bottom |

### 4-3. Breakpoints

| 이름 | 범위 |
|---|---|
| Mobile | `≤ 767px` |
| Desktop | `≥ 768px` |

### 4-4. Spacing Scale (8px base)

| 토큰 | 값 |
|---|---|
| `--space-xs` | `4px` |
| `--space-sm` | `8px` |
| `--space-md` | `16px` |
| `--space-lg` | `24px` |
| `--space-xl` | `40px` |
| `--space-2xl` | `64px` |
| `--space-3xl` | `96px` |

### 4-5. Radius & Shadow

| 토큰 | 값 | 용도 |
|---|---|---|
| `--radius-sm` | `2px` | 버튼 — 거의 안 둥글게 (editorial 톤) |
| `--radius-md` | `4px` | 카드 등 |
| `--shadow-soft` | `0 4px 24px rgba(43, 33, 28, 0.06)` | 부드러운 그림자, 거의 안 보임 |

---

## 5. 섹션 구성 (4 Sections + Nav + Footer)

### Navigation

- **Position:** sticky top, `backdrop-filter: blur(8px)`, 배경 `rgba(247, 241, 232, 0.92)`
- **데스크톱:** 좌측 로고(Celeste Sovereign) + 우측 메뉴 (About · My Passion · Contact)
- **모바일:** 좌측 로고 + 우측 햄버거 → 오버레이 메뉴

### 1. Hero

- 배경: `#F7F1E8`
- 패딩: 120px / 80px
- 콘텐츠: overline(subtitle) → h1(name) → tagline(italic) → 2개 버튼
- 버튼: "Follow on Instagram" / "Follow on TikTok"
- 텍스트 정렬: center

### 2. About

- 배경: `#EFE3D4`
- 패딩: 96px / 64px
- 레이아웃: 텍스트 center, `max-width: 680px`, auto margin
- 콘텐츠: 짧은 자기소개 3단락 (CONTENT.md 참고)

### 3. My Passion

- 배경: `#F7F1E8`
- 패딩: 96px / 64px
- 섹션 제목(h2) + 소개 문장(p)
- 6개 주제: **3-col grid (desktop) / 1-col (mobile)**
- 각 아이템: Cormorant Garamond 24px 주제명 텍스트만 — 아이콘 없음
- 구분선: 없음, 여백으로만 구분

### 4. Contact

- 배경: `#EFE3D4`
- 패딩: 96px / 64px
- 섹션 제목(h2) + 소개 텍스트(p)
- Form: Name / Email / Message / Submit 버튼
- Input 스타일: **bottom border only** (box border 아님), focus 시 `--color-accent`

### Footer

- 배경: `#F7F1E8`
- 패딩: 48px / 40px
- 콘텐츠: Instagram + TikTok 아이콘 / Privacy Policy 링크 / © 2026 Celeste Sovereign.
- 어두운 배경 사용 안 함 (다크 푸터 X)

---

## 6. 컴포넌트 패턴

### 6-1. Button

```css
.btn {
  font-family: Inter, sans-serif;
  font-size: 15px;           /* mobile: 14px */
  font-weight: 500;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: #F7F1E8;
  background-color: #2B211C;
  border: none;
  border-radius: 2px;
  padding: 14px 32px;
  cursor: pointer;
  transition: all 0.2s;
}
.btn:hover { filter: brightness(115%); }
```

### 6-2. Links

```css
a {
  color: #9B6A4E;
  text-decoration: none;
  transition: color 0.15s;
}
a:hover { color: #7E5642; }
```

### 6-3. Form Input (bottom border style)

```css
.input {
  width: 100%;
  font-family: Inter, sans-serif;
  font-size: 16px;
  color: #2B211C;
  background: transparent;
  border: none;
  border-bottom: 1px solid #E3D4C2;
  padding: 12px 0;
  transition: border-color 0.2s;
}
.input:focus {
  outline: none;
  border-bottom-color: #9B6A4E;
}
```

### 6-4. Navigation

```css
header {
  position: sticky;
  top: 0;
  background: rgba(247, 241, 232, 0.92);
  backdrop-filter: blur(8px);
  z-index: 500;
}
```

### 6-5. Animation

- **허용:** `opacity 0 → 1` fade-in on scroll, `0.6s ease-out`
- **금지:** sliding, bouncing, parallax, heavy JS 애니메이션

### 6-6. Icons

- **사용:** Lucide Icons (얇은 stroke, 24px)
- **사용처:** Footer 소셜 아이콘 (Instagram, TikTok) 만
- My Passion 섹션 아이콘 없음

---

## 7. 금지 사항 (절대 적용 금지)

- 초록색 계열 배경색
- 화이트(`#ffffff`) 배경
- 코칭/서비스/예약/디지털 상품 관련 섹션
- "Coming Soon", "Blog", "Resources" 섹션
- Cormorant Garamond weight 600 이상
- Inter weight 600 이상
- 복잡한 애니메이션, parallax, 과한 장식
- Input 박스 전체 border (bottom only 규칙)
- My Passion 아이콘

