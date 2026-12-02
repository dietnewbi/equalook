# Equalook

마음에 드는 사이트 하나면 시작합니다 — 그 사이트의 서식(글자 · 간격 · 색 · 짜임)을 숫자로 재서, 내 사이트 틀로 짓는 도구.
Start from one site you like — measure its look (type, spacing, color, layout) as numbers and build your own page from it.

**→ https://equalook.burbielab.com** (무료 · Free)

![틀을 바꿔 가며 짓기 / switching templates](img/00_templates.gif)

| 넣기 · 다듬기 · 채우기 · 받기 / Add · Tune · Fill · Download | 지은 화면 / Built page |
|---|---|
| ![start](img/01_start.png) | ![built](img/02_built.png) |

원본보다 글이 적은 자리에는 «＋글» — 누르면 더하고, 다시 누르면 뺍니다. / A «＋» mark where the original had more text — click to add, click again to remove.

| 누르기 전 / Before | 누른 뒤 / After |
|---|---|
| ![before](img/03_like_before.png) | ![after](img/04_like_after.png) |

- 사이트 글 · 그림 · 로고는 가져오지 않습니다. 숫자만 잽니다. / Only numbers are measured — no text, images or logos are copied.
- 견본 글은 짧게 둡니다. 원본과 더 닮게 하고 싶은 자리에는 «＋» 표시가 뜹니다. / Placeholder text stays short; a «＋» mark shows where adding more would look closer to the original.

## 이 저장소에 든 것 / What is here

엔진은 공개하지 않습니다. Equalook 을 만들며 쓴 작은 조각 둘만 MIT 로 엽니다.
The engine is not open source. Two small standalone pieces are shared under MIT.

| 파일 / File | 하는 일 / What it does |
|---|---|
| `src/declutter.js` | 쪽을 잴 때 공지 팝업 · 덮개 · 쿠키 띠 · 채팅 단추 · 스크롤 등장 효과를 잠깐 끄고, 다 잰 뒤 되돌린다. Temporarily hides popups, overlays, cookie bars, chat buttons and scroll-reveal effects while measuring a page, then restores them. |
| `src/dpr.js` | 스크린샷 한 장만 보고 배율(×1 · ×1.25 · ×1.5 · ×2 · ×3)을 맞힌다 — 획 폭 · 구분선 · 글줄 띠의 분포로. Estimates a screenshot's device pixel ratio from the image alone (stroke widths, rules, text-line bands). |

```js
// 브라우저 / browser
const undo = EQDECLUTTER();   // 잴 것 재기 / measure
undo();                       // 되돌리기 / restore

// Node 또는 브라우저 / Node or browser — rgb = Uint8Array(W*H*3)
const r = require('./src/dpr.js').estimate(rgb, W, H);
console.log(r.dpr, r.conf);
```

## 라이선스 / License

`src/` 아래 두 파일은 MIT(LICENSE). Equalook 서비스 · 엔진 · 이름 · 그림은 포함되지 않으며 모든 권리는 만든 이에게 있습니다.
The two files under `src/` are MIT (see LICENSE). The Equalook service, engine, name and artwork are not included; all rights reserved.

만든 곳 / Made by **[burbielab](https://burbielab.com)**

사진 / Photos: StockSnap (CC0).
