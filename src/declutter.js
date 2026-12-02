/* eq_declutter.js — 쪽 위 불순물 끄기(2026-10-19 사용자 *"팝업 같은 기타 불순물에 대한건 끄고 페이지 그자체로만으로 긁어야함"*)
 *
 * 레이어 공지 팝업(«오늘 하루 보지 않기») · 전면 덮개 · 쿠키 · 동의 띠 · 채팅 단추를 잠깐 감추고, 다 잰 뒤 되돌린다.
 *   상장사 40곳 중 9곳에 걸렸다(공지 팝업 5 · 쿠키 띠 1 · 전면 덮개 1). 붙는 상단바는 불순물이 아니다 — 맨 위 160px 안 · 링크 셋 이상이면 남긴다
 * 쓰는 곳 : tools/eq_bookmark.js(북마크 — 사용자 쪽에서 잰 뒤 되돌림) · tools/fidelity.py(원본 대조 — 원본을 잴 때)
 *   한 곳에서만 고친다 — build_bookmark.py 가 eq_bookmark.js 의 DECLUTTER 자리에 이 본문을 넣고, fidelity.py 가 이 파일을 읽는다
 * 부르기 : var undo = EQDECLUTTER(); … 재기 … undo();
 */
var EQDECLUTTER = function () {
  var VW = innerWidth || 1280, VH = innerHeight || 800, hid = [], tl = [];
  var KEY = /오늘\s*하루|다시\s*보지|하루\s*동안|창\s*닫기|닫기|close|팝업|popup|레이어|layer|쿠키|cookie|consent|동의|이벤트|notice|공지/i;
  var all = document.querySelectorAll('body *');
  for (var i = 0; i < all.length && i < 6000; i++) {
    var e = all[i], cs = getComputedStyle(e);
    // 스크롤 타임라인 등장(animation-timeline: view() · scroll()) — 화면 밖에선 첫 장면(투명)에 멈춰 잴 때 «안 보임»이 된다(2026-12-02 · 결과물 zigzag 그림 셋이
    //   opacity 0 이라 탐지기가 그림 0 으로 읽고 text 로 · bccb). 아래 AOS 류 펴기와 같은 뜻 — 애니메이션을 끄고 되돌릴 때 원래대로
    if (/view|scroll/.test(cs.animationTimeline || '')) { tl.push([e, e.style.getPropertyValue('animation'), e.style.getPropertyPriority('animation')]); e.style.setProperty('animation', 'none', 'important'); }
    if (!/fixed|absolute|sticky/.test(cs.position) || cs.display === 'none' || cs.visibility === 'hidden') continue;
    var r = e.getBoundingClientRect(), area = r.width * r.height, z = parseInt(cs.zIndex, 10) || 0;
    if (r.bottom < 0 || r.top > VH || area < 900) continue;
    var txt = (e.innerText || '').slice(0, 400), tag = txt + ' ' + (typeof e.className === 'string' ? e.className : '') + ' ' + (e.id || '');
    var header = r.top <= 8 && r.height < 160 && r.width >= VW * 0.6 && e.querySelectorAll('a').length >= 3 && !/오늘\s*하루|쿠키|cookie|consent/i.test(txt);
    if (header) continue;
    var popup = z >= 50 && area >= VW * VH * 0.04 && KEY.test(tag);
    var backdrop = cs.position === 'fixed' && area >= VW * VH * 0.8 && txt.replace(/\s+/g, '').length < 20 && z >= 10;
    var chat = cs.position === 'fixed' && r.width < 180 && r.height < 180 && r.left > VW * 0.6 && r.top > VH * 0.5 && /chat|talk|채팅|상담|kakao|channel/i.test(tag + ' ' + (e.innerHTML || '').slice(0, 300));
    if (popup || backdrop || chat) { hid.push([e, e.style.getPropertyValue('display'), e.style.getPropertyPriority('display')]); e.style.setProperty('display', 'none', 'important'); }
  }
  // 스크롤 등장 글 미리 펴기(2026-10-19) — 내려야 나타나는 글(AOS · WOW · reveal · fade 류)은 잴 때 투명이라 원본 자에서 빠지고 북마크 덩어리에도 안 들었다(solueta · airkpc 천장 0.99 실제 0.41~0.45).
  //   사람은 내리면 보는 글이라 쪽 그 자체다. 투명 · 이동 · 숨김만 풀고 되돌릴 때 원래대로
  var rv = document.createElement('style'); rv.setAttribute('data-eq-own', '1');
  rv.textContent = '[data-aos],[data-sal],[data-scroll],.aos-init,.wow,[class*=reveal],[class*=fade-up],[class*=fadeUp],[class*=fade-in],[class*=fadeIn],[class*=animate__]{opacity:1!important;transform:none!important;visibility:visible!important;transition:none!important;animation:none!important}';
  (document.head || document.documentElement).appendChild(rv);
  // 팝업이 몸통 스크롤을 잠갔으면 푼다(되돌릴 때 원래대로)
  var bo = document.body && document.body.style.overflow, ho = document.documentElement.style.overflow;
  if (hid.length) { if (document.body) document.body.style.overflow = ''; document.documentElement.style.overflow = ''; }
  var undo = function () {
    if (rv.parentNode) rv.parentNode.removeChild(rv);
    hid.forEach(function (h) { if (h[1]) h[0].style.setProperty('display', h[1], h[2]); else h[0].style.removeProperty('display'); });
    tl.forEach(function (h) { if (h[1]) h[0].style.setProperty('animation', h[1], h[2]); else h[0].style.removeProperty('animation'); });
    if (hid.length) { if (document.body) document.body.style.overflow = bo; document.documentElement.style.overflow = ho; }
    return hid.length;
  };
  undo.n = hid.length; return undo;
};
