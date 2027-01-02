/* claudemin.com 이전 안내 — 팝업과 화면 아래 안내 한 줄 (학교시설 치트키, 학교시설 미니허브 공용)
   - 오늘 하루 보지 않기: localStorage(movedHide = YYYY-MM-DD)
   - 영상과 그림은 claudemin.com 에 있는 소개 영상을 그대로 불러옵니다
   - 치트키에서는 책 발간 알림 팝업(book-popup.js)을 이 파일로 바꿔 넣었습니다. 전자책은 claudemin.com 으로 옮겼습니다 */
(function(){
  if(window.__moved)return;window.__moved=1;
  var KEY='movedHide',TO='https://claudemin.com/',NAME=/school_bible/.test(location.pathname)?'학교시설 치트키':'학교시설 미니허브';
  function today(){var d=new Date(),p=function(n){return String(n).padStart(2,'0');};return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate());}
  function hidden(){try{return localStorage.getItem(KEY)===today();}catch(e){return false;}}
  var F='font-family:Pretendard,"Malgun Gothic","Apple SD Gothic Neo",sans-serif;letter-spacing:-.01em;word-break:keep-all;';
  var css=''
  +'#mvBar{position:fixed;left:0;right:0;bottom:0;z-index:2147482000;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:2px 18px;min-height:48px;padding:6px 16px;background:#0b57ab;color:#fff;font-size:15.5px;font-weight:500;line-height:1.5;'+F+'}'
  +'#mvBar a{display:inline-flex;align-items:center;min-height:36px;color:#fff;font-weight:700;text-decoration:none;transition:color .2s}#mvBar a:hover{color:#bcd6f5}'
  +'#mvPop{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(37,39,43,.55);'+F+'}'
  +'#mvPop .mv{width:min(600px,100%);max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px);overflow:auto;background:#fff;color:#25272b;border-radius:8px;box-shadow:0 24px 70px rgba(0,0,0,.35)}'
  +'#mvPop video{display:block;width:100%;aspect-ratio:16/9;background:#25272b;border-radius:8px 8px 0 0}'
  +'#mvPop .mv-b{padding:22px 24px 8px}'
  +'#mvPop h2{margin:0 0 8px;font-size:23px;line-height:1.35;font-weight:700;letter-spacing:-.03em;color:#25272b}'
  +'#mvPop h2 b{color:#0b57ab;font-weight:700}'
  +'#mvPop p{margin:0;font-size:16px;line-height:1.7;font-weight:400;color:#3d4a59}'
  +'#mvPop .mv-go{display:flex;align-items:center;justify-content:center;min-height:50px;margin-top:18px;border-radius:6px;background:#0b57ab;color:#fff;font-size:17px;font-weight:700;text-decoration:none;transition:background .2s}#mvPop .mv-go:hover{background:#25272b}'
  +'#mvPop .mv-f{display:flex;justify-content:space-between;gap:12px;padding:6px 24px 12px}'
  +'#mvPop .mv-f button{min-height:44px;padding:0;border:0;background:none;font:inherit;font-size:15px;font-weight:600;color:#5b6470;cursor:pointer;transition:color .2s}#mvPop .mv-f button:hover{color:#0b57ab}'
  +'#mvPop :focus-visible,#mvBar :focus-visible{outline:2px solid #0b57ab;outline-offset:2px;border-radius:3px}#mvBar :focus-visible{outline-color:#fff}'
  +'@media(max-width:520px){#mvPop .mv-b{padding:18px 18px 6px}#mvPop h2{font-size:20px}#mvPop .mv-f{padding:4px 18px 10px}#mvBar{font-size:15px}}'
  +'@media print{#mvBar,#mvPop{display:none!important}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e;}
  function bar(){var b=el('div');b.id='mvBar';b.setAttribute('role','note');b.appendChild(el('span','',NAME+'는 claudemin.com으로 이사했습니다.'));var a=el('a','','새 주소로 가기');a.href=TO;b.appendChild(a);document.body.appendChild(b);
    var pad=function(){document.body.style.paddingBottom=b.offsetHeight+'px';};pad();addEventListener('resize',pad);}
  function pop(){
    var w=el('div');w.id='mvPop';w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');w.setAttribute('aria-labelledby','mvT');
    var m=el('div','mv'),v=document.createElement('video');v.muted=true;v.loop=true;v.playsInline=true;v.controls=true;v.preload='metadata';v.poster=TO+'img/promo.avif';v.src=TO+'film/promo.mp4?3';v.setAttribute('playsinline','');v.setAttribute('muted','');v.setAttribute('aria-label','claudemin 소개 영상');
    var b=el('div','mv-b'),h=el('h2');h.id='mvT';h.appendChild(document.createTextNode(NAME+'가 '));h.appendChild(el('b','','claudemin.com'));h.appendChild(document.createTextNode('으로 이사했습니다'));
    var go=el('a','mv-go','claudemin.com으로 가기');go.href=TO;
    b.appendChild(h);b.appendChild(el('p','','학교시설 업무 자료와 도구를 claudemin.com 한곳에 모았습니다. 새 자료와 고침은 claudemin.com에 올립니다.'));b.appendChild(go);
    var f=el('div','mv-f'),d=el('button','','오늘 하루 보지 않기'),c=el('button','','닫기');d.type=c.type='button';f.appendChild(d);f.appendChild(c);
    m.appendChild(v);m.appendChild(b);m.appendChild(f);w.appendChild(m);document.body.appendChild(w);
    var last=document.activeElement,of=document.documentElement.style.overflow;document.documentElement.style.overflow='hidden';
    function close(){v.pause();w.remove();document.documentElement.style.overflow=of;removeEventListener('keydown',key);if(last&&last.focus)try{last.focus();}catch(e){}}
    function key(e){if(e.key==='Escape')close();else if(e.key==='Tab'){var q=w.querySelectorAll('a,button'),a=q[0],z=q[q.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}}}
    d.onclick=function(){try{localStorage.setItem(KEY,today());}catch(e){}close();};c.onclick=close;w.addEventListener('click',function(e){if(e.target===w)close();});addEventListener('keydown',key);
    go.focus();var p=v.play();if(p&&p.catch)p.catch(function(){});
  }
  function start(){bar();if(!hidden())pop();}
  if(document.body)start();else addEventListener('DOMContentLoaded',start);
})();
