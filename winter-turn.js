
const travel16={won:false,free:false,preview:false,landing:null}
function reset16(){
 Object.assign(travel16,{won:false,free:false,preview:false,landing:null})
 // The tree layout, art, archive and other applications' data stay intact.
 for(const k of ['winter-moon-v1','winter-passage-v1','winter-kindling-v1','winter-parcels-v1','winter-glade-v1','winter-quiet-v1']){
  try{localStorage.removeItem(k)}catch{}
 }
}
try{travel16.won=localStorage.getItem('winter-quiet-v1')==='1'}catch{}
try{
 const msg=sessionStorage.getItem('winter-landing-16')
 sessionStorage.removeItem('winter-landing-16')
 if(travel16.won&&msg==='home16:restart')reset16()
 else if(travel16.won&&/^home16:roam:[012]$/.test(msg))travel16.landing=Number(msg.slice(-1))
}catch{}
const T=THREE
document.body.insertAdjacentHTML('beforeend',`<style id="phone17">/* The CSS viewport, not the canvas's previous drawing buffer, owns layout on rotation. */
:root{--top17:env(safe-area-inset-top,0px);--bottom17:env(safe-area-inset-bottom,0px);--left17:env(safe-area-inset-left,0px);--right17:env(safe-area-inset-right,0px)}
html,body{width:100%;height:100%;margin:0;overflow:hidden;overscroll-behavior:none;-webkit-text-size-adjust:100%;text-size-adjust:100%}
body>canvas{display:block;width:100%!important;height:100%!important;max-width:100%;max-height:100%}
#home14{top:var(--top17);left:var(--left17);width:calc(100% - var(--left17) - var(--right17));height:calc(100% - var(--top17) - var(--bottom17))}
#sceneUI header{top:var(--top17)}
#sceneUI footer{bottom:var(--bottom17)}
#music{top:calc(8px + var(--top17))!important}
#moon9{top:calc(8px + var(--top17))}
#nav .key17{display:none}
@media (orientation:portrait) and (max-width:850px) {
 body{-webkit-tap-highlight-color:transparent}
 body.walk:not(.holding):not(.fuel) header,body.atlas17 header{padding:12px 0 32px;background:linear-gradient(180deg,#061611de,transparent)}
 body.walk.post12.outdoor13 header{background:linear-gradient(180deg,#051024e0,transparent)}
 body.walk:not(.holding):not(.fuel) header #sub,body.atlas17 header #sub{display:block;max-width:calc(100% - 166px);margin:0 auto 4px;line-height:1.28;font:600 clamp(9px,2.52vw,11px)/1.28 Arial,sans-serif;letter-spacing:.9px;text-wrap:balance;color:#ffdfaa}
 body.walk:not(.holding):not(.fuel) header #title1,body.atlas17 header #title1{font:400 clamp(18px,5.1vw,25px)/1.1 Georgia,serif;text-shadow:0 2px 6px #160800;text-wrap:balance;margin:0 auto;max-width:calc(100% - 174px)}
 #sceneUI #music,#sceneUI #moon9{margin:0;box-sizing:border-box;height:44px;min-width:44px;padding:0 10px;display:none}
 #sceneUI #music{display:flex;align-items:center;justify-content:center;left:8px;line-height:1}
 body.walk:not(.holding):not(.fuel):not(.opening10):not(.flight12) #sceneUI #moon9{display:flex;gap:4px;right:8px;font-size:13px}
 #moon9 span{display:none}#moon9 em{display:inline}
 #moon9 svg{width:18px;height:20px}
 body.walk:not(.holding) #sceneUI #near:not(:empty){top:calc(var(--top17) + 92px);max-width:78vw;text-wrap:balance;white-space:normal;text-align:center}
 #sceneUI footer{box-sizing:border-box;padding-top:33px;padding-bottom:8px}
 body.walk:not(.holding) footer,body.atlas17 footer{background:linear-gradient(0deg,#051b1bea 1%,#0818167a 50%,transparent 99%)}
 body.outdoor13.post12 #sceneUI footer{background:linear-gradient(0deg,#07152ff5 1%,#09183091 49%,transparent);padding-bottom:8px}
 body.walk:not(.holding) #sceneUI #hint,body.atlas17 #sceneUI #hint{box-sizing:border-box;width:fit-content;max-width:min(95vw,500px);margin:0 auto 7px;line-height:1.28;font-size:clamp(12px,3.2vw,14px);padding:6px 12px;color:#fff4d9;text-wrap:balance;letter-spacing:0;border-radius:16px;background:#041b1bdd;text-shadow:none}
 body.outdoor13.walk:not(.holding) #sceneUI #hint{background:#071731d9}
 #sceneUI #hint:empty{display:none!important}
 #sceneUI #actions8 button{min-height:44px;min-width:44px;margin:2px 3px;padding:8px 11px;font-size:clamp(13px,3.6vw,15px)}
 #sceneUI #actions8{margin-bottom:6px}
 #sceneUI #actions8 .note8{font-size:clamp(12px,3.2vw,14px);line-height:1.25;text-wrap:balance;margin-bottom:4px}
 body.walk #sceneUI #pad{bottom:calc(var(--base17,165px) + 10px + var(--bottom17));left:15px;transform:scale(.88);transform-origin:bottom left;z-index:3;box-shadow:0 0 0 3px #20150621,inset 0 0 24px #02231c46;background:#051e21a1}
 body.walk #sceneUI #knob{background:#fff0cddd}
 body.walk:not(.holding):not(.fuel):not(.opening10):not(.flight12) #sceneUI aside,body.atlas17 #sceneUI aside{
   bottom:calc(var(--base17,165px) + 14px + var(--bottom17));top:auto;right:11px;width:auto;display:flex;align-items:center;transform:none;
   background:#071e20ce;border:1px solid #ffdfa85c;border-radius:28px;box-shadow:0 3px 14px #110c0326;backdrop-filter:blur(8px)
 }
 body.outdoor13.walk #sceneUI aside{background:#061533cb}
 body.walk:not(.holding) #sceneUI aside button,body.atlas17 #sceneUI aside button{display:grid;place-items:center;box-sizing:border-box;width:44px;min-height:44px;margin:0;padding:0;background:transparent;color:#ffe9be;backdrop-filter:none;border:0;font:22px/1 Arial,sans-serif}
 body.walk:not(.holding) #sceneUI aside button:active,body.atlas17 #sceneUI aside button:active{color:#102d29;background:#ffe4ad}
 body.atlas17:not(.holding):not(.fuel):not(.opening10) #sceneUI #nav:not(:empty){
   margin:0 auto;box-sizing:border-box;width:calc(100% - 16px);max-width:510px!important;
   display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:2px;padding:4px;
   background:linear-gradient(165deg,#143b38f7,#071d20f7);border:1px solid #edcd8c7d;border-radius:21px;box-shadow:0 5px 16px #0e0e0c47;pointer-events:auto
 }
 body.atlas17 #sceneUI #nav button{
   min-width:0;margin:0;padding:4px 0;min-height:clamp(44px,6.1vh,52px);font:500 clamp(11px,3.08vw,13px)/1.12 Arial,sans-serif;
   border-radius:15px;background:transparent;border:0;color:#ffebc5;backdrop-filter:none;
   display:flex;flex-direction:column;justify-content:center;align-items:center;gap:3px;box-shadow:none
 }
 body.atlas17 #sceneUI #nav button.on,body.atlas17 #sceneUI #nav button:active{color:#2c2313;background:linear-gradient(150deg,#ffebc1,#f3cb85);font-weight:600}
 body.atlas17 #sceneUI #nav button:not(.on) svg{color:#f3d396}
 body.atlas17 #sceneUI #nav button:nth-child(11){flex-direction:row;gap:7px;grid-column:1/-1;min-height:42px;border-radius:14px;font-size:13px}
 body.atlas17 #sceneUI #nav button:nth-child(11):not(.on){background:#f9d69016}
 body.atlas17 #sceneUI #nav .key17{display:flex;align-items:center;justify-content:center}
 body.atlas17 #sceneUI #nav .long17{display:none}
 body.atlas17 #sceneUI #nav svg{width:clamp(19px,5.6vw,23px);height:clamp(19px,5.6vw,23px);fill:none;stroke:currentColor;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round}
 body.post12.walk:not(.holding) #sceneUI #nav{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:6px;margin:auto;width:calc(100% - 18px);max-width:490px!important}
 body.post12.walk:not(.holding) #sceneUI #nav button{margin:0;min-height:44px;font:500 clamp(13px,3.45vw,15px)/1.18 Arial,sans-serif;padding:9px clamp(8px,2.9vw,14px);text-wrap:balance}
 body.post12.walk:not(.holding) #sceneUI #nav button.on{font-weight:bold}
 body.post12.walk #sceneUI #nav:has(button:nth-child(4)) button{flex:1 1 43%;max-width:48%}
 dialog{max-height:calc(96dvh - var(--top17) - var(--bottom17));overflow:auto;overscroll-behavior:contain}
}
@media (orientation:portrait) and (max-height:710px) {
 body.walk #sceneUI #pad{transform:scale(.73);left:10px;bottom:calc(var(--base17,145px) + 7px + var(--bottom17))}
 body.atlas17 #sceneUI #nav button{min-height:42px;gap:1px}
 body.atlas17 #sceneUI #nav button:nth-child(11){min-height:38px}
 body.atlas17 #sceneUI #nav svg{width:18px;height:18px}
 body.atlas17 #sceneUI #nav:has(button:nth-child(11)){padding-block:3px}
 #sceneUI #actions8 button{padding:6px 8px;min-height:40px;margin:1px 2px}
 body.walk:not(.holding) #sceneUI #hint,body.atlas17 #sceneUI #hint{margin-bottom:4px;padding-block:4px}
}
@media (orientation:portrait) and (max-height:620px) {
 body.atlas17 #sceneUI #nav button{min-height:39px}
 body.atlas17.near8 #sceneUI #nav button svg{display:none}
 body.atlas17.near8 #sceneUI #nav button{min-height:36px}
 body.walk:not(.holding):not(.fuel) header #title1{font-size:17px}
}
@media (orientation:portrait) and (max-width:365px) {
 #sceneUI #actions8 button{font-size:12px;padding-inline:7px}
 body.walk:not(.holding):not(.fuel) header #sub{font-size:9px;letter-spacing:.2px}
 body.walk:not(.holding):not(.fuel) header #title1{max-width:calc(100% - 156px);font-size:17px}
 body.walk:not(.holding):not(.fuel):not(.opening10):not(.flight12) #sceneUI #moon9{font-size:12px;padding-inline:7px}
 #moon9 svg{width:15px}
 body.atlas17 #sceneUI #nav button{font-size:10.6px}
 body.post12.walk:not(.holding) #sceneUI #nav button{font-size:12.5px;padding-inline:9px}
}



#lens17{display:none}
@media (orientation:portrait) and (max-width:680px){
 body:is(.item17,.holding) header #title1{width:fit-content;max-width:calc(100% - 112px);margin:4px auto 6px;font-size:clamp(18px,5.45vw,23px);line-height:1.08;text-wrap:balance}
 body:is(.item17,.holding) #sub{letter-spacing:1.2px;font-size:10px}
 body:is(.item17,.holding) #album{box-sizing:border-box;width:min(96vw,590px);max-width:96vw;padding:8px;overflow:auto}
 body:is(.item17,.holding) #album img{display:block;max-width:100%;height:auto;max-height:calc(100dvh - 100px);object-fit:contain;margin:0 auto 6px}
 body:is(.item17,.holding) #album button{min-width:44px;min-height:44px}
 body:is(.item17,.studying) aside{display:none!important}
 body:is(.item17,.studying) #lens17{display:flex;justify-content:center;align-items:center;gap:5px}
 body:is(.item17,.studying) #lens17 button{width:42px;height:40px;padding:0;margin:0;font:20px/1 Arial,sans-serif}
 body:is(.item17,.studying) #lens17 button:nth-child(n+4){display:none}
 body.reading.studying #lens17.spread17 button:nth-child(n+4){display:block;width:auto;padding:0 12px;font-size:14px}
 body:is(.item17,.holding) footer #hint{display:block;box-sizing:border-box;width:fit-content;max-width:96%;margin:5px auto;padding:4px 8px;line-height:1.2;font-size:clamp(11px,3.2vw,13px);text-wrap:balance}
 body:is(.item17,.holding) footer #nav:not(.atlas17){display:flex;justify-content:center;align-items:stretch;box-sizing:border-box;width:100%;max-width:460px;margin:auto;padding:0 8px;gap:5px}
 body:is(.item17,.holding) footer #nav:not(.atlas17) button{box-sizing:border-box;min-width:0;min-height:42px;font-size:clamp(12px,3.48vw,15px);line-height:1.08;padding:5px 4px;margin:0;flex:1 1 auto}
 body.walk.holding.reading footer #nav:not(.atlas17) button{max-width:154px}
 body.walk.holding.studying:not(.reading) footer #nav:not(.atlas17):has(:nth-child(5)){display:grid;grid-template-columns:repeat(6,minmax(0,1fr))}
 body.walk.holding.studying:not(.reading) footer #nav:not(.atlas17) button{grid-column:span 2}
 body.walk.holding.studying:not(.reading) footer #nav:not(.atlas17):has(:nth-child(5):last-child) button:nth-child(n+4){grid-column:span 3}
 body.item17:not(.painting11) footer #nav:not(.atlas17) button:is(:first-child,:last-child){flex:0 0 42px;font-size:18px}
 body.item17:not(.painting11) footer #nav:not(.atlas17):has(:nth-child(6)){display:grid;grid-template-columns:repeat(6,minmax(0,1fr))}
 body.item17:not(.painting11) footer #nav:has(:nth-child(6)) button:nth-child(2){grid-column:span 4}
 body.item17:not(.painting11) footer #nav:has(:nth-child(6)) button:nth-child(n+3){grid-column:span 2}
 body.item17:not(.painting11) footer #nav:has(:nth-child(6)) button:last-child{grid-column:6;grid-row:1}
 body.item17.painting11 #focus11{padding:0 6px;gap:4px}
 body.item17.painting11 #focus11 button{font-size:clamp(11.5px,3.28vw,14px);padding:4px 6px;min-height:38px;line-height:1.1}
 body.item17.painting11 footer{display:grid;grid-template-columns:auto minmax(0,1fr);grid-template-areas:'tools tools' 'hint hint' 'lens nav';padding-inline:7px;column-gap:5px;align-items:center;max-width:540px;margin:auto}
 body.item17.painting11 footer #tools{grid-area:tools;box-sizing:border-box;width:100%;margin:0;padding:7px 5px}
 body.item17.painting11 footer #hint{grid-area:hint}
 body.item17.painting11 footer #lens17{grid-area:lens;gap:3px}
 body.item17.painting11 footer #lens17 button{width:clamp(36px,10.4vw,42px)}
 body.item17.painting11 footer #nav:not(.atlas17){grid-area:nav;padding:0}
 body.item17.painting11 footer #nav:not(.atlas17) button{width:auto}
 body.item17.painting11 #tools>div{align-items:stretch;gap:3px}
 body.item17.painting11 #tools>div+div{margin-top:5px}
 body.item17.painting11 #tools input[type=color]{box-sizing:border-box;width:36px;height:35px;margin:0 3px 0 0}
 body.item17.painting11 #tools .swatch11{height:30px;width:auto;flex:1 1 32px;max-width:38px;margin:2px;box-sizing:border-box}
 body.item17.painting11 #tools input[type=range]{width:23%;margin:0 0 0 5px}
 body.item17.painting11 #tools button:not(.swatch11){flex:1 1 auto;min-height:39px;padding:3px;font-size:clamp(11.5px,3.25vw,14px);line-height:1.07}
}
@media (orientation:portrait) and (max-width:680px) and (max-height:610px){
 body:is(.item17,.holding) footer #hint{padding:2px 6px;margin:3px auto;font-size:11px}
 body.item17.painting11 footer #hint{display:none}
 body.item17.painting11 footer{row-gap:5px;grid-template-areas:'tools tools' 'lens nav'}
 body.item17.painting11 #focus11 button{min-height:32px}
}
</style><div id="sceneUI" inert><header><small id="sub"></small><h1 id="title1"></h1></header>
<aside><button onclick="zoom(1.2)">+</button><button onclick="zoom(.83)">−</button><button onclick="reset()" title="Исходный вид">↺</button></aside>
<style>
body.walk header h1#title1{margin-inline:auto}
#moon9,#journal9 button{font-family:Arial,sans-serif;cursor:pointer}
#moon9{position:fixed;right:13px;top:11px;z-index:5;display:none;align-items:center;gap:9px;min-height:44px;background:linear-gradient(125deg,#203f3cfa,#0a2429fa);font-size:15px;color:#ffe9bb;border:1px solid #e4c381ce;box-shadow:0 6px 24px #12090736,inset 0 0 0 3px #112724;padding:8px 17px 8px 12px}
#moon9 svg{width:24px;height:24px;flex-shrink:0}
body.walk:not(.holding):not(.fuel) #moon9{display:flex}
#moon9:hover,#moon9:focus-visible,#moon9.done9{background:#ffdfaa;color:#242017;box-shadow:inset 0 0 0 3px #ffdfaa,inset 0 0 0 4px #a37a38}
#moon9 span{display:inline}
#moon9 em{display:none;font-style:normal}
#journal9{width:min(434px,92vw);box-sizing:border-box;padding:0;max-height:92vh;max-height:92dvh;background:radial-gradient(ellipse at 50% 0%,#295452,#103632 50%,#0b2728);color:#fff3d4;box-shadow:0 24px 100px #020e11ab;border:1px solid #efcd87;border-radius:22px;text-align:center;overscroll-behavior:contain}
#journal9::backdrop{background:#031011af;backdrop-filter:blur(5px)}
#journal9 [hidden]{display:none!important}
#journal9 .frame9{margin:6px;border:1px solid #dcb77175;border-radius:16px;padding:22px 24px 20px}
#journal9 .sky9{display:block;width:100%;height:114px;margin:2px auto 4px;overflow:visible}
#journal9 .exit9{position:absolute;top:11px;right:10px;font:26px/1 Georgia;min-width:42px;padding:6px;color:#fce5b5;border:0;background:none}
#journal9 .caption9{font-size:11px;font-weight:600;letter-spacing:2.4px;color:#f0cb87;text-transform:uppercase}
#journal9 h2{color:#ffefcd;margin:10px auto 12px;font:normal clamp(25px,6.6vw,34px)/1.12 Georgia,serif;text-wrap:balance}
#journal9 p{font-size:16px;line-height:1.55;text-wrap:pretty;margin:10px auto 16px;color:#f6ead1;text-shadow:none}
#journal9 #trail9{display:flex;justify-content:center;align-items:center;gap:10px;margin:17px auto 18px;font:18px Georgia;letter-spacing:0}
#trail9 span{display:flex;align-items:center;justify-content:center;height:39px;width:39px;border:1px solid #bca47c7a;color:#ecdbb8;border-radius:100%;background:#09272b}
#trail9 .done9{color:#213b31;background:#ffdd9c;border-color:#ffd783;box-shadow:inset 0 0 0 3px #ebbc6a}
#trail9 i{width:29px;height:1px;background:#d7ad6266}
#journal9 button{padding:10px 18px;min-height:43px;line-height:1.3;color:#ffedc9;font-size:15px}
#journal9 .cta9{border:1px solid #f5ce85;background:linear-gradient(#ffebbc,#f4c985);color:#2c2313;font-weight:600;min-width:72%;padding:12px 21px}
#journal9 .cta9:hover{background:#fff0c7}
#journal9 .quiet9{display:block;margin:4px auto -5px;background:none;border-color:transparent;text-decoration:underline;text-underline-offset:5px;text-decoration-color:#edc37966}
#journal9 button:focus-visible{outline:2px solid #fff;outline-offset:2px}
#journal9 .secret9{font-size:14px;color:#ebd4a9;line-height:1.55;margin-bottom:12px}
#journal9 .story9{display:block;font:italic 18px/1.53 Georgia,serif;color:#ffebbe}
#journal9 .hint9{color:#f7d391;font-size:14px}
body.reading #nav .end9{color:#241706;background:#ffdfaa;border-color:#edc778}
@media(max-width:680px){
 #moon9{top:7px;right:6px;gap:3px;padding:6px 10px;font-size:13px}
 #moon9 svg{width:19px;height:19px}
 #moon9 span{display:none}#moon9 em{display:inline}
 body.walk:not(.holding):not(.fuel) h1{max-width:calc(100% - 166px);font-size:clamp(17px,5.1vw,22px);text-wrap:balance}
 body.walk:not(.holding) #sub{letter-spacing:1.1px}
 body.reading #nav{gap:1px}
 body.reading #nav button{min-width:auto;padding:9px 10px}
 #journal9 .frame9{padding:23px 15px 16px}
 #journal9 p{font-size:15px;line-height:1.5}
 #journal9 .sky9{height:95px}
}
@media(max-width:360px){body.reading #nav button{padding:9px 6px;font-size:13px}#moon9{right:1px;padding:5px 8px}}
@media(max-height:570px){
 #journal9 .sky9{display:none}
 #journal9 h2{margin:7px auto;font-size:23px}
 #journal9 .frame9{padding:12px 20px}
 #journal9 p,#journal9 .story9{font-size:14px;line-height:1.32;margin:6px auto}
 #journal9 #trail9{margin:8px auto}#trail9 span{width:30px;height:30px}
 #journal9 button{min-height:34px;padding:7px 10px}
 #moon9{top:4px;min-height:36px;font-size:13px;padding:4px 11px}
}
@media(prefers-reduced-motion:no-preference){
 #journal9[open] .orb9{transform-origin:0 0;animation:risemoon9 .52s ease-out}
 @keyframes risemoon9{from{transform:translate(150px,64px) scale(.8);opacity:.2}to{transform:translate(150px,56px);opacity:1}}
 #moon9.gain9{animation:light9 1s ease-out}
 @keyframes light9{40%{box-shadow:0 0 28px #e6b45e;transform:scale(1.05)}}
}
</style>
<button id="moon9" type="button" aria-label="Тайна мастерской" title="Тайна мастерской" aria-haspopup="dialog">
<svg viewBox="0 0 30 30" aria-hidden="true" fill="currentColor"><path d="M17 2a13 13 0 1 0 11 17A11 11 0 0 1 17 2Z"/><path d="m22 3 1.6 5.4 5.4 1.6-5.4 1.6L22 17l-1.6-5.4L15 10l5.4-1.6Z"/></svg>
<span>Начать квест</span><em>Квест</em></button>
<dialog id="journal9" aria-labelledby="heading9" aria-describedby="intro9">
<section class="frame9"><button class="exit9" aria-label="Закрыть дневник" type="button">×</button>
<svg class="sky9" viewBox="0 0 300 114" aria-hidden="true">
<defs>
 <radialGradient id="moonlit9"><stop stop-color="#f8c076" stop-opacity=".29"/><stop offset="1" stop-color="#ffbe74" stop-opacity="0"/></radialGradient>
 <linearGradient id="brass9" x2="0.28" y2="1"><stop stop-color="#fff5cc"/><stop offset=".47" stop-color="#f1c57f"/><stop offset="1" stop-color="#ce8c42"/></linearGradient>
 <path id="ray9" d="M0 -7 1.5 -1.5 6 0 1.5 1.5 0 7 -1.5 1.5 -6 0 -1.5 -1.5Z"/>
 <g id="fir9" fill="#143739" stroke="#d3b479" stroke-width="1.1" stroke-linejoin="round"><path d="M0 0 -9 18 -4 16 -14 31 -8 29 -21 48 -2 43 -2 53 2 53 2 43 21 48 8 29 14 31 4 16 9 18Z"/><path d="M0 13V46M-9 37 0 32 9 37M-5 25 0 22 5 25" fill="none"/></g>
 <g id="winter9"><path d="M8 92Q46 75 114 90M17 99Q68 89 109 96" fill="none" stroke="#dcbe7c" opacity=".8"/><use href="#fir9" transform="translate(75 29) scale(1.17)"/><use href="#fir9" transform="translate(45 52) scale(.7)"/><use href="#ray9" x="30" y="34"/><use href="#ray9" x="90" y="18"/><circle cx="49" cy="21" r="1.5"/><circle cx="13" cy="60" r="2"/><circle cx="100" cy="49" r="1.6"/><circle cx="58" cy="39" r="1"/></g>
</defs>
<ellipse cx="150" cy="54" rx="125" ry="64" fill="url(#moonlit9)"/>
<g fill="#f3cf86"><use href="#winter9"/><use href="#winter9" transform="translate(300 0) scale(-1 1)"/></g>
<g class="orb9" transform="translate(150 56)">
<circle r="50" fill="#142d39" stroke="url(#brass9)" stroke-width="2"/>
<circle r="44" stroke="#efc071" fill="none" stroke-dasharray="1 4" stroke-width="3"/>
<path fill="url(#brass9)" d="M3 -31A31 31 0 1 0 30 8A25 25 0 0 1 3 -31Z"/>
<g fill="#ffe5a0"><use href="#ray9" x="15" y="-13"/><use href="#ray9" transform="translate(1 1) scale(.55)"/></g></g>
</svg>
<div class="caption9">Ёлочные истории</div>
<h2 id="heading9">Тайна мастерской</h2>
<p id="intro9"></p><div id="trail9"></div><p class="secret9" id="clue9" hidden></p>
<div id="choices9"></div></section></dialog>
<footer><div id="tools"></div><div id="actions8" aria-live="polite"></div><p id="hint"></p><div id="nav"></div></footer>
<dialog id="album"><img id="photo"><button onclick="page(-1)">←</button><button onclick="album.close()">Закрыть</button><button onclick="page(1)">→</button></dialog>
<button id="music" style="position:fixed;left:8px;top:8px;z-index:5" onclick="song()">♫</button><style>#tools{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;pointer-events:auto}#tools:empty{display:none}#tools input{width:63px}#tools button{padding:7px 10px}#music{font-size:19px;padding:8px 13px}body>canvas{transition:opacity .2s}@media(max-width:600px){small{letter-spacing:1px}h1{font-size:21px}}</style>
<style>
body{user-select:none}button{touch-action:manipulation;backdrop-filter:blur(8px)}
body.walk header{padding:16px 0 36px}
body.walk h1{font-size:clamp(20px,2.1vw,30px);text-shadow:0 2px 6px #160800;margin:4px 0}
body.walk footer{padding-bottom:14px}
body.walk #hint{display:inline-block;background:#102121b8;color:#fff4db;border-radius:20px;padding:7px 14px;letter-spacing:.15px}
#pad,#dot,#near{display:none}
.walk #dot{display:block;position:fixed;pointer-events:none;left:50%;top:50%;width:5px;height:5px;border-radius:50%;transform:translate(-50%,-50%);background:#fff7d5;box-shadow:0 0 1px 1.5px #1a110885}
.walk #near:not(:empty){display:block;position:fixed;pointer-events:none;top:calc(50% + 15px);left:50%;transform:translateX(-50%);padding:7px 13px;border-radius:16px;font-size:13px;background:#08241fee;border:1px solid #e6ca8b88;white-space:nowrap;z-index:3}
.walk #pad{display:block;position:fixed;touch-action:none;bottom:112px;left:26px;width:98px;height:98px;background:#071e195e;border:1px solid #ffe4ab99;border-radius:50%;box-shadow:0 0 0 5px #1b170d24;cursor:grab}
#pad:before{content:'▲';position:absolute;top:3px;left:44px;font-size:11px;color:#ffe9bb}
#knob{position:absolute;left:30px;top:30px;width:36px;height:36px;border-radius:50%;background:#ffe0afd9;border:1px solid #fff3da;box-shadow:0 3px 12px #100a07a6}
@media(max-width:820px){body.walk button{font-size:14px;padding:10px 9px;margin:2px}body.walk #hint{max-width:85%;font-size:11px}body.walk #pad{bottom:135px;left:15px;transform:scale(.88);transform-origin:bottom left}body.walk aside button{font-size:19px;padding:8px}body.walk footer{padding-bottom:8px}body.walk #nav{max-width:415px;margin:auto}}
@media(max-height:520px){body.walk #pad{bottom:52px;left:12px}body.walk #hint,body.walk small{display:none}body.walk footer{padding-bottom:3px}body.walk header{padding:6px 0 17px}}
</style>

<style>
body.reading #dot,body.reading #pad,body.reading #near{display:none!important}
body.reading aside{top:50%;transform:translateY(-50%)}
body.reading #nav{display:flex;justify-content:center;align-items:center;margin:auto;gap:6px}
body.reading #nav button{min-width:118px}
body.reading #nav button:disabled{opacity:.68}
body.reading #hint{background:none;color:#fff4db}
body.reading #sub{color:#ffdc99}
body.reading footer{background:linear-gradient(transparent,#051a19e6)}
body.reading #title1{font-size:clamp(23px,3vw,34px)}
@media(max-width:620px){
 body.reading aside{display:flex;top:auto;bottom:115px;right:50%;transform:translateX(50%);width:auto}
 body.reading #hint{margin:4px 2px}
 body.reading #nav button{min-height:44px}
 body.walk:not(.holding) #nav{max-width:350px}
}
@media(max-height:500px){
 body.reading aside{display:block;bottom:auto;right:4px;top:50%;width:44px;transform:translateY(-50%)}
 body.reading #hint{display:none}
 body.reading #title1{font-size:19px}
 body.reading #nav button{padding:7px 12px}
 body.walk:not(.holding) #nav{max-width:none}
}
</style>
<style>
body.walk:not(.reading):not(.holding) #nav button:last-child{border-color:#e4bb75}
@media(min-width:821px) and (max-width:1180px){
 body.walk:not(.holding):not(.reading) #nav button{font-size:14px;padding:10px 7px;margin:2px}
}
@media(max-width:820px) and (min-height:521px){
 body.walk:not(.holding):not(.reading) #nav{max-width:408px}
 body.walk:not(.holding):not(.reading) #nav button{padding:9px 5px;font-size:clamp(12px,3.35vw,14px)}
}
@media(max-width:480px){
 body.walk #actions8 button{padding:10px 9px;font-size:13px}
}
@media(max-height:520px) and (min-width:630px){
 body.walk:not(.holding):not(.reading) #nav button{font-size:12px;padding:8px 4px;margin:1px}
}
</style><div id="dot"></div><div id="near"></div><div id="pad" aria-label="Джойстик движения"><div id="knob"></div></div>
<style>.walk #near:not(:empty){top:auto;bottom:119px} @media(max-width:820px){body.walk #nav{max-width:330px}body.walk #near:not(:empty){bottom:auto;top:82px}body.walk #pad{bottom:142px}body.walk #hint{max-width:88%;padding:5px 8px}}@media(max-height:520px){body.walk #nav{max-width:none}body.walk #near:not(:empty){top:54px}body.walk #pad{bottom:52px}}</style>
<style>
.spot{display:none;place-items:center;position:fixed;transform:translate(-50%,-50%);z-index:4;border:1.5px solid #fff4bf;background:#10392ed9;color:#fff4bf;font:20px/1 Arial;width:25px;height:25px;padding:0!important;margin:0!important;box-shadow:0 0 0 3px #ffd36d38,0 0 15px #ffae3c96;cursor:pointer}
.spot:hover,.spot:focus-visible{background:#ffdfaa;color:#123629;outline:2px solid white;transform:translate(-50%,-50%) scale(1.23)}
body.studying #dot,body.studying #pad,body.holding #near{display:none!important}
body.studying canvas{cursor:grab}body.studying canvas:active{cursor:grabbing}
body.holding footer{z-index:6}
@media(max-width:600px){.spot{width:24px;height:24px;font-size:17px!important}body.holding #nav{max-width:100%}body.holding #hint{font-size:11px}}
</style>
<style>
body.walk.opening10:not(.holding):not(.fuel) #moon9,body.opening10 #pad,body.opening10 #near,body.opening10 #dot,body.opening10 #nav,body.opening10 #moon9,body.opening10 aside{display:none!important}
body.fuel #dot,body.fuel #nav,body.fuel #pad,body.fuel aside,body.near8 #hint,body.near8 #near,#actions8:empty{display:none!important}
#actions8{margin-bottom:7px}
#actions8 button{min-height:43px;box-shadow:0 2px 9px #28110466}
#actions8 button:not(.on){border-color:#e8c180}
#actions8 .note8{width:fit-content;max-width:84vw;margin:0 auto 5px;padding:7px 14px;border:1px solid #e6ca8b69;border-radius:20px;font-size:14px;color:#ffe4b2;background:#08241fee}
body.fuel footer{padding-bottom:clamp(16px,5vh,60px)}
@media(max-width:820px){
 body.walk:not(.holding) #nav{max-width:368px}
 body.walk:not(.holding) #nav button{padding:9px 7px}
 body.walk.near8 #pad{bottom:193px}
 #actions8 .note8{font-size:12px}
}
@media(max-height:520px){
 body.walk:not(.holding) #nav{max-width:none}
 body.walk:not(.holding) #nav button{padding:6px 7px;font-size:13px}
 body.walk.near8 #pad{bottom:64px}
 #actions8,#actions8 .note8{margin-bottom:2px}
 #actions8 button{min-height:35px;font-size:13px;padding:7px 10px}
 body.fuel footer{padding-bottom:7px}
}
@media(max-width:359px){
 #actions8 button{padding:9px 6px;font-size:13px}
 body.walk:not(.holding) #nav button{font-size:12px;padding:9px 6px}
}
</style>
<style>body.holding:not(.studying) aside{display:none}body.holding:not(.studying) #dot{display:none}@media(max-width:600px){body.holding:not(.studying) #pad{bottom:102px}} </style><style>body.painting11 header{padding:10px 0 0;background:linear-gradient(to bottom,#082b29f7,#082b29dd 54%,transparent)}
body.painting11 h1{font-size:clamp(20px,3.8vw,30px);margin:3px 0 8px}
body.painting11 footer{padding:0 0 max(8px,env(safe-area-inset-bottom));background:linear-gradient(to top,#082b29f7,#082b29dc 45%,transparent)}
body.painting11 #tools{display:block;width:fit-content;margin:0 auto;padding:9px 14px;border:1px solid #d6b87b89;border-radius:20px;background:#082c29ed;box-shadow:0 5px 26px #011b19a4}
body.painting11 #tools>div{display:flex;align-items:center;justify-content:center;gap:4px}
body.painting11 #tools>div+div{margin-top:7px}
body.painting11 #tools button,#focus11 button{font-size:14px;min-height:34px;padding:7px 11px;margin:0}
body.painting11 #tools button:disabled{opacity:.52}
body.painting11 #tools button:disabled:hover{background:#102d29ee;color:#fff4db}
body.painting11 #tools .swatch11{display:block;border:none;background:var(--ink);height:26px;width:26px;min-height:0;padding:0;margin:3px;box-shadow:0 0 0 1px #fff3}
body.painting11 #tools .swatch11[aria-pressed=true]{box-shadow:0 0 0 2px #122923,0 0 0 4px #ffdfaa}
body.painting11 #tools input[type=color]{height:32px;width:42px;padding:1px 3px;border-radius:7px;background:#183c36;border:1px solid #e6ca8b88;margin:0 8px 0 0;cursor:pointer}
body.painting11 #tools input[type=range]{width:115px;margin:0 0 0 9px;accent-color:#ffda99}
#focus11{display:flex;justify-content:center;gap:5px}
body.painting11 #hint{margin:8px 2px;color:#ffe7c0}
body.painting11 #nav button{padding:10px 22px}
body.painting11 aside{top:45%;transform:translateY(-50%)}
body.painting11 canvas{cursor:crosshair}
body.painting11 #tools button:focus-visible,#focus11 button:focus-visible{outline:2px solid #ffd798;outline-offset:3px}
@media(max-width:540px){
 body.painting11 #tools{padding:7px 3px;width:calc(100% - 18px);border-radius:16px}
 body.painting11 #tools>div{gap:3px}
 body.painting11 #tools button{padding:7px clamp(2px,1vw,6px);font-size:clamp(10.5px,3.12vw,14px)}
 #focus11 button{font-size:clamp(11px,3.23vw,14px);padding:7px 8px}
 body.painting11 #tools .swatch11{width:24px;height:24px;margin:2px}
 body.painting11 #tools input[type=color]{width:34px;margin-right:4px}
 body.painting11 #tools input[type=range]{width:22vw;margin-left:4px}
 body.painting11 #hint{font-size:12px}
 body.painting11 aside{width:38px;right:4px}
 body.painting11 aside button{width:36px;font-size:17px;padding:6px;margin:2px 0}
 body.painting11 #nav button{font-size:14px;padding:9px 18px}
}
@media(max-height:520px) and (min-width:540px){
 body.painting11 header{padding:4px 0}
 body.painting11 #sub,body.painting11 #hint{display:none}
 body.painting11 h1{font-size:18px;margin:0 0 3px}
 body.painting11 #tools{padding:4px 7px;border-radius:14px}
 body.painting11 #tools button,#focus11 button{font-size:12px;padding:4px 7px;min-height:26px}
 body.painting11 #tools>div+div{margin-top:3px}
 body.painting11 #tools .swatch11{width:21px;height:21px}
 body.painting11 #tools input[type=color]{height:25px}
 body.painting11 footer{padding-bottom:2px;display:flex;align-items:center;justify-content:center;gap:4px}
 body.painting11 #tools{margin:0}
 body.painting11 #nav button{display:block;width:126px;padding:6px 9px;font-size:13px}
}
#veil12{position:fixed;inset:0;pointer-events:none;opacity:0;z-index:90;background:radial-gradient(ellipse at center,#fffbdd 4%,#e0fffd 47%,#98ede2 85%)}
body.post12 #hint{display:inline-block;max-width:min(86%,550px);text-wrap:balance}
body.post12 #nav{max-width:100%!important}
body.post12 #nav button.on{box-shadow:0 2px 21px #1109089e,inset 0 0 0 2px #ffdfaa,inset 0 0 0 3px #be9659}
body.post12 #nav button{min-height:44px}
body.post12 #dot,body.post12 #near,body.flight12 #pad,body.flight12 aside,body.flight12 #moon9,body.pass12 #sceneUI{display:none!important}
body.post12 header{background:linear-gradient(180deg,#071d20e0,transparent)}
body.post12 footer{background:linear-gradient(0deg,#071d20f0,transparent)}
@media(max-width:600px){
 body.post12 #pad{bottom:116px;left:8px;transform:scale(.75)}
 body.post12:not(.holding):not(.reading) #nav button{padding:9px 10px;font-size:clamp(12px,3.55vw,15px)}
 body.post12 header{padding-top:12px}
 body.post12 #hint{margin:4px 0 6px;font-size:13px}
}
@media(max-height:520px){body.post12 #hint{display:none}body.post12 #pad{bottom:61px}}
@media(max-aspect-ratio:3/4){body.post12 aside{top:25%;transform:translateY(-50%)}body.post12 #sub{letter-spacing:.6px}}
body.outdoor13 header{background:linear-gradient(180deg,#06162adc,transparent)}
body.outdoor13 footer{background:linear-gradient(0deg,#081a37f5,#06173170 60%,transparent)}
body.outdoor13 #nav{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;max-width:100%;margin:auto}
body.outdoor13 #nav button:not(.on){background:#081e36df;border:1px solid #ffdfaaab;color:#fff4d9}
body.outdoor13 #nav button:hover{border-color:white;filter:brightness(1.13)}
body.outdoor13 #hint{background:#041536aa;padding:5px 13px;border-radius:16px;line-height:1.35}
@media(max-width:600px){
 body.outdoor13.post12:not(.holding):not(.reading) #nav button{font-size:clamp(12px,3.55vw,14px);padding:8px 10px}
 body.outdoor13 #nav{gap:4px}
 body.outdoor13 #pad{bottom:141px}
 body.outdoor13 #hint{max-width:96%}
}
@media(max-height:520px){body.outdoor13 #pad{bottom:62px}body.outdoor13 #nav button{min-height:39px}}
#home14,#waitHome14{position:fixed;inset:0;width:100%;height:100%;margin:0;border:0}
#home14{z-index:102;opacity:0;pointer-events:none;transition:opacity .45s}
#waitHome14{z-index:101;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;color:#ffe9c3;background:radial-gradient(ellipse at center,#493326,#19232b);font:15px Arial,sans-serif}
#waitHome14 strong{font:normal clamp(30px,5vw,47px) Georgia,serif}
#waitHome14 small{font-size:11px;letter-spacing:2px;color:#edc58b}
#waitHome14 button{margin-top:24px;padding:12px 19px;border:1px solid #ffdc9966;background:#10121b46;border-radius:26px;color:#ffefdc}
@media(prefers-reduced-motion:reduce){#home14{transition:none}}
@media(max-width:600px){body.outdoor13.post12 #nav{max-width:96vw!important}body.outdoor13.post12 footer{padding-bottom:max(6px,env(safe-area-inset-bottom))}}
</style></div>`)
// A browser may discard the initial GPU context while resources are loading.
function renderer11(){
 let ctx=workshop.gl
 for(let attempt=0;attempt<3;attempt++){
  if(attempt){
   const fresh=document.createElement('canvas'),type=attempt===1?'webgl2':'webgl'
   try{ctx=fresh.getContext(type,{antialias:false,alpha:false})}catch{continue}
  }
  if(!ctx||ctx.isContextLost()||!ctx.getContextAttributes())continue
  try{
   const renderer=new T.WebGLRenderer({canvas:ctx.canvas,context:ctx})
   workshop.gl=ctx
   return renderer
  }catch(error){if(!ctx.isContextLost())throw error}
 }
 workshop.fail('Браузер прервал запуск графики. Повторите запуск 3D.')
 throw Error('WebGL unavailable')
}
const R=renderer11()
const S=new T.Scene,C=new T.PerspectiveCamera(42,1,.02,100),V=T.Vector3,pi=Math.PI,{sin,cos}=Math
const gl=R.getContext(),dbg=gl.getExtension('WEBGL_debug_renderer_info'),cpu=!!(dbg&&/swiftshader|llvmpipe|software|softpipe/i.test(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)))
const lowMemory=(navigator.deviceMemory||8)<=4||R.capabilities.maxTextureSize<4096
compact=compact||cpu||lowMemory
document.body.append(R.domElement)
function graphicsFailure(){
 R.setAnimationLoop(null)
 workshop.fail('Браузер остановил 3D. Попробуйте перезапустить мастерскую.')
}
R.domElement.addEventListener('webglcontextlost',graphicsFailure)
if(gl.isContextLost())graphicsFailure()
R.debug.onShaderError=graphicsFailure
let dirty=true,firstDraw=true
// One small, coloured pixel keeps each material visible while the network catches up.
// A preview can be replaced only by the full image, never the other way round.
function progressiveTexture(file,preview,base,limit){
 const temp=document.createElement('canvas')
 temp.width=temp.height=2
 const brush=temp.getContext('2d')
 brush.fillStyle=base;brush.fillRect(0,0,2,2)
 const t=new T.CanvasTexture(temp)
 t.colorSpace=T.SRGBColorSpace;t.anisotropy=compact?2:4
 let high=false
 function request(name,large,retry){
  let image=new Image()
  image.decoding='async'
  image.onload=()=>{
   if(high)return
   high=large
   let bitmap=image
   if(large&&limit&&image.height>limit){
    bitmap=document.createElement('canvas')
    bitmap.width=Math.round(image.width*limit/image.height);bitmap.height=limit
    bitmap.getContext('2d').drawImage(image,0,0,bitmap.width,bitmap.height)
   }
   t.dispose();t.image=bitmap;t.needsUpdate=dirty=true
  }
  image.onerror=()=>{
   if(!high&&!retry)setTimeout(()=>{if(!high)request(name,large,true)},1100)
  }
  delivery.show(image,name)
 }
 {
  request(preview,false,false)
  setTimeout(()=>request(file,true,false),170)
 }
 return t
}
const tex=Array.from({length:9},(_,i)=>progressiveTexture('toy'+i+'.jpg','little'+i+'.webp','#ffedd2',cpu||lowMemory?1024:0))
function add(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
const group=(p,...a)=>add(p,new T.Group,...a),room=group(S),show=group(S),gold=0xe5ac54,red=0xb51e30,iv=0xfff5df,green=0x187660,wood=0x79402b
function mesh(p,g,c,...a){return add(p,new T.Mesh(g,c.isMaterial?c:new T.MeshPhongMaterial({color:c,shininess:35,specular:c==gold?0xffdb94:0x171413})),...a)}
function box(p,c,x,y,z,w,h,d){return mesh(p,new T.BoxGeometry(w,h,d),c,x,y,z)}
function cyl(p,c,x,y,z,r,h,b=r){return mesh(p,new T.CylinderGeometry(r,b,h,32),c,x,y,z)}
function ball(p,c,x,y,z,r){return mesh(p,new T.SphereGeometry(r,16,12),c,x,y,z)}
function ring(p,c,y,r,w){return mesh(p,new T.TorusGeometry(r,w,6,28),c,0,y,0)}
let data=[
['Космонавт',0,456,1074,215,359,.14,green],['Спасская башня',0,753,1099,219,347,.14,green],['Снегурочка',0,1070,1096,238,353,.13,0x5355ba],
['Дед Мороз',1,577,1073,202,314,-.14,red],['Неваляшка',1,841,1032,208,316,-.16,red],
['Мандарины',3,380,865,192,292,-.06,green],['Белочка',4,1019,985,189,288,-.27,green],
['Зайчата',2,734,1166,179,677,-.205],['Синицы',2,995,1113,181,678,-.16],['Лесная ёлка',2,450,1238,176,671,-.207],['Зимний бал',5,186,1270,141,557,-.24],
['Ракета',1,323,1117,188,306,-.2,red],['Матрёшка',1,1091,994,204,315,-.17,red],
['Игрушки на ветке',3,671,932,194,298,-.08,0x088b86],['Огурчик',3,959,1052,193,295,-.12,green],
['Петушок',4,208,1232,192,305,-.21,green],['Птичка на рябине',4,474,1149,193,295,-.23,green],['Орешки',4,739,1080,192,296,-.24,green],['Крендель',4,1283,901,187,300,-.26,green],
['Мари и Щелкунчик',5,387,1284,143,554,-.224],['Сражение',5,583,1217,139,554,-.237],['Подарок Мари',5,834,1186,151,534,-.239],['У ёлки',5,1021,1128,140,536,-.285],['Рождественский вечер',5,1253,1034,147,513,-.325],
['Конфета',9,0,0,0,0,0,iv],['Подвеска',10]]
const N=data.length-2
function surface(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return {c,t,g:c.getContext('2d')}}
// Each physical blank owns its textures. Its copies in the hand, on the tree
// and in the editor share ONLY that blank's materials, not an entire shape.
const count11=6,bagStart11=N+count11,paper11='#fff9ea'
const originals11=data.slice(N)
data.splice(N,2,...Array.from({length:count11},(_,n)=>{
 const d=originals11[n%2].slice()
 d[0]+=' № '+(1+(n>>1))
 return d
}))
const each11=fn=>Array.from({length:count11},(_,n)=>fn(n))
const wraps=each11(()=>[]),art=each11(n=>n%2?surface(300,1080):surface(400,520))
const tails11=each11(n=>n%2?[]:[surface(520,280),surface(520,280)])
const parts11=each11(n=>[art[n],...tails11[n]])
const edited11=n=>parts11[n].some(o=>o.mark)
const action11=n=>edited11(n)?'Редактировать':'Раскрасить'
function fill11(o,color){
 o.g.fillStyle=color;o.g.fillRect(0,0,o.c.width,o.c.height)
 o.mark=color.toLowerCase()!==paper11;o.t.needsUpdate=dirty=true
}
const personalKey11=n=>'winter-brush-v1-'+n
// Use a single atomic record per toy. No changes are made to legacy drawings.
const studio11=new Promise(resolve=>{
 try{
  const request=indexedDB.open('winter-atelier-v1',1)
  request.onupgradeneeded=()=>request.result.createObjectStore('toys')
  request.onblocked=request.onerror=()=>resolve(null)
  request.onsuccess=()=>{let db=request.result;db.onversionchange=()=>db.close();resolve(db)}
 }catch{resolve(null)}
})
function read11(db,n){
 return new Promise(resolve=>{
  try{
   const stored=localStorage.getItem(personalKey11(n))
   if(stored){resolve(JSON.parse(stored));return}
  }catch{}
  if(!db){resolve(null);return}
  try{
   const req=db.transaction('toys').objectStore('toys').get(n)
   req.onsuccess=()=>resolve(req.result)
   req.onerror=()=>resolve(null)
  }catch{resolve(null)}
 })
}
let archive11=null
function restore11(o,value){
 return new Promise(resolve=>{
  if(typeof value==='string'&&/^#[a-f0-9]{6}$/i.test(value)){fill11(o,value);resolve();return}
  if(typeof value!=='string'||!value.startsWith('data:image/png;base64,')){resolve();return}
  const img=new Image()
  img.onload=()=>{
   o.g.drawImage(img,0,0,o.c.width,o.c.height);o.t.needsUpdate=dirty=true
   o.mark=true;resolve()
  }
  img.onerror=()=>resolve()
  img.src=value
 })
}
const paintings11=each11(async n=>{
 const all=parts11[n]
 all.forEach(o=>{fill11(o,paper11);o.ready=false;o.t.anisotropy=4})
 archive11=await studio11
 let old=await read11(archive11,n)
 if(!Array.isArray(old)){
  old=[]
  try{
   if(n<2)old[0]=localStorage.getItem('story'+n)
   if(n===0)old[1]=old[2]=localStorage.getItem('foil')
  }catch{}
 }
 await Promise.all(all.map((o,k)=>restore11(o,old[k])))
 all.forEach((o,k)=>{o.ready=true;o.record=o.mark?old[k]:null})
 dirty=true
})
function store11(n,changed){
 const all=parts11[n]
 if(!all.every(o=>o.ready))return
 for(const o of changed)o.record=o.mark?o.c.toDataURL('image/png'):null
 const record=all.map(o=>o.record),key=personalKey11(n)
 const fallback=()=>{
  try{localStorage.setItem(key,JSON.stringify(record))}
  catch{
   if(id===N+n)hint.textContent='Не хватает места для сохранения. Рисунок останется до закрытия страницы.'
  }
 }
 if(!archive11){fallback();return}
 try{
  const tx=archive11.transaction('toys','readwrite')
  tx.onabort=fallback
  tx.oncomplete=()=>{try{localStorage.removeItem(key)}catch{}}
  tx.objectStore('toys').put(record,n)
 }catch{fallback()}
}

// The first riddle uses objects in the room. Keep its progress separate from the tree.
let backClue10
const quest8={key:'winter-moon-v1',bits:0}
try{quest8.bits=(Number(localStorage.getItem(quest8.key))||0)&15}catch{}
function seal8(){return (quest8.bits&7)===7}
function discover8(bit){
 if(quest8.bits&bit)return
 quest8.bits|=bit
 if(bit===1)backClue10.visible=true
 if(bit===2)freshRack11()
 badge9()
 if(!still){moon9.classList.remove('gain9');void moon9.offsetWidth;moon9.classList.add('gain9')}
 try{localStorage.setItem(quest8.key,String(quest8.bits))}catch{}
 dirty=true
}
function found8(){
 return '✦  ПОДСКАЗКИ  ·  '+[1,2,4].filter(f=>quest8.bits&f).length+' ИЗ 3  ✦'
}
function roosterBack11(p,shape){
 const {g,t}=surface(600,780)
 g.fillStyle='#ffefd2';g.fillRect(0,0,600,780)
 g.strokeStyle='#b4803a';g.lineJoin='round'
 for(let r of [12,25]){
  g.lineWidth=r===12?9:3;g.beginPath();g.moveTo(76,r)
  g.lineTo(524,r);g.quadraticCurveTo(600-r,r,600-r,74);g.lineTo(600-r,706)
  g.quadraticCurveTo(600-r,780-r,524,780-r);g.lineTo(76,780-r);g.quadraticCurveTo(r,780-r,r,706)
  g.lineTo(r,74);g.quadraticCurveTo(r,r,76,r);g.closePath();g.stroke()
 }
 function star(x,y,h){
  g.fillStyle='#ae7826';g.beginPath()
  for(let n=0;n<16;n++){let a=pi*n/8,r=n%2?h*.25:n%4?h*.54:h;g.lineTo(x+cos(a)*r,y+sin(a)*r)}
  g.closePath();g.fill()
 }
 for(let s of [1,-1]){star(300+191*s,158,29);star(300+131*s,158,13)}
 g.fillStyle='#174d42';g.beginPath();g.arc(300,158,97,0,2*pi);g.fill();g.lineWidth=5;g.stroke()
 g.fillStyle='#ffac36';g.beginPath();g.moveTo(300,195);g.bezierCurveTo(226,192,270,121,283,117);g.lineTo(283,139);g.quadraticCurveTo(318,113,309,83);g.bezierCurveTo(348,124,362,193,300,195);g.fill()
 g.fillStyle='#fff5bf';g.beginPath();g.moveTo(297,192);g.quadraticCurveTo(270,170,306,134);g.quadraticCurveTo(337,186,297,192);g.fill()
 for(let s of [-1,1]){g.save();g.translate(300,208);g.rotate(s*.235);g.fillStyle='#ffde99';g.fillRect(-57,-6,114,12);g.restore()}
 g.textAlign='center';g.fillStyle='#682232'
 for(let [i,line] of ['Двое согреют','дом до утра.','Третий хранит','тайну в коре.'].entries()){
  g.font=(i===2?'bold ':'')+'72px Georgia, serif';g.fillText(line,300,350+i*93,492)
 }
 for(let j=0;j<3;j++)star(233+j*67,700,j===1?32:16)
 let face=new T.ShapeGeometry(shape),uv=face.attributes.uv
 for(let j=0;j<uv.count;j++)uv.setXY(j,.5+uv.getX(j)/.8,.5+uv.getY(j)/1.04)
 t.anisotropy=4
 backClue10=new T.MeshPhongMaterial({map:t,shininess:8,emissiveMap:t,emissive:0xfff0d7,emissiveIntensity:.24,visible:!!(quest8.bits&1)})
 mesh(p,face,backClue10,0,0,-.157).rotation.y=pi
}
function trackRooster11(){
 if(!(quest8.bits&1)){
  hint.textContent='Когда за окном исчезнет снег, на обороте проступят слова'
  return
 }
 const back=cos(spinX)*cos(spinY)<-.72
 if(back)discover8(2)
 sub.textContent=back?found8():'✦  В РУКАХ  ✦'
 hint.textContent=back?'Двое согреют дом до утра. Третий хранит тайну в коре.':'С лицевой стороны я пою. А что прячу за спиной?'
}

function toy(i){
let [name,k,cx,cy,w,h,a,col]=data[i],p=new T.Group,blank=i>=N,shape=new T.Shape
if(col){shape.moveTo(-.31,-.52);shape.lineTo(.31,-.52);shape.quadraticCurveTo(.4,-.52,.4,-.43);shape.lineTo(.4,.43);shape.quadraticCurveTo(.4,.52,.31,.52);shape.lineTo(-.31,.52);shape.quadraticCurveTo(-.4,.52,-.4,.43);shape.lineTo(-.4,-.43);shape.quadraticCurveTo(-.4,-.52,-.31,-.52)}
else shape.setFromPoints([[0,1.08],[-.29,.62],[-.29,-.62],[0,-1.08],[.29,-.62],[.29,.62]].map(q=>new T.Vector2(...q)))
let g=new T.ExtrudeGeometry(shape,{depth:.22,bevelSize:.038,bevelThickness:.045,bevelSegments:3});g.translate(0,0,-.11);mesh(p,g,iv)
if(!blank){
let f=new T.ShapeGeometry(shape),uv=f.attributes.uv
for(let j=0;j<uv.count;j++){let x=uv.getX(j)*w/(col?.8:.58),y=-uv.getY(j)*h/(col?1.04:2.16);uv.setXY(j,(cx+x*cos(a)-y*sin(a))/(k==4?1534:1440),1-(cy+x*sin(a)+y*cos(a))/1920)}
mesh(p,f,new T.MeshPhongMaterial({map:tex[k],specular:0x151515}),0,0,.157)
if(i===15)roosterBack11(p,shape)
}else{
let f=new T.ShapeGeometry(shape),uv=f.attributes.uv
for(let j=0;j<uv.count;j++)uv.setXY(j,.5+uv.getX(j)/(col?.8:.58),.5+uv.getY(j)/(col?1.04:2.16))
mesh(p,f,new T.MeshPhongMaterial({map:art[i-N].t}),0,0,.157).name='face'
}
if(col)for(let s of [-1,1]){
let b=group(p);b.rotation.z=s<0?pi:0
let g=new T.CylinderGeometry(1,1,1,56,4,false),v=g.attributes.position
for(let j=0;j<v.count;j++){let u=v.getY(j)+.5,x=v.getX(j),z=v.getZ(j),t=Math.atan2(z,x),r=1+.18*sin(12*t+u*1.6);v.setXYZ(j,x*(.14+.29*u**.68)*r,.54+.49*u-.069*x*x*u,z*(.09+.055*u)*r)}
g.computeVertexNormals();let foil=mesh(b,g,col);foil.material.specular.setHex(0xead6ab);foil.material.shininess=19
if(blank){
 const n=i-N,k=s>0?0:1,uv=g.attributes.uv
 // Project the whole fold into brush coordinates. Rotating the lower foil
 // reverses both axes. With a planar map the folds have no UV seam.
 for(let j=0;j<v.count;j++)uv.setXY(j,.5+s*v.getX(j)/1.04,.5+s*(v.getY(j)-.78)/.56)
 foil.material.map=tails11[n][k].t
 foil.material.color.setHex(0xffffff);foil.material.specular.setHex(0x73684e)
 foil.name=k?'bottomTail':'topTail';wraps[n][k]=foil.material
}
else{
let uv=g.attributes.uv
for(let j=0;j<v.count;j++){let x=s*v.getX(j)*w/.82,y=-s*(h*.51+(v.getY(j)-.54)*h*.445/.49);uv.setXY(j,(cx+x*cos(a)-y*sin(a))/(k==4?1534:1440),1-(cy+x*sin(a)+y*cos(a))/1920)}
foil.material.map=tex[k];foil.material.color.setHex(0xffffff)}
cyl(b,blank?iv:gold,0,.57,0,.15,.035).scale.z=.72
}
ring(p,blank?iv:gold,1.095,.087,.023)
if(!blank){let loop=ring(p,red,1.39,.13,.022);loop.scale.y=2.1}
return p}
let models=data.map((_,i)=>toy(i))
function put(p,i,x,y,z,size,flat=false){let m=add(p,models[i].clone(),x,y,z);m.scale.setScalar(size);m.userData.id=i;if(flat)m.rotation.x=-pi/2;return m}
S.background=new T.Color(0x143933)
const ambient=add(S,new T.HemisphereLight(0xffedda,0xb39090,.86))
const sunny=add(S,new T.DirectionalLight(0xffe6c1,1.33),-3,9,6)
const rim=add(S,new T.DirectionalLight(0xa6c8ff,.63),-5,4,-4)
sunny.target=add(S,new T.Object3D,0,0,2)
const soft=R.capabilities.maxTextureSize>2048
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;R.shadowMap.needsUpdate=true
sunny.castShadow=true;sunny.shadow.mapSize.setScalar(soft&&!compact?2048:1024)
Object.assign(sunny.shadow.camera,{left:-10,right:10,bottom:-9,top:9,near:.25,far:23})
sunny.shadow.camera.updateProjectionMatrix();sunny.shadow.bias=-.00036;sunny.shadow.normalBias=.018

let seed=23,rand=()=> (seed=seed*16807%2147483647)/2147483647
function gradient(){let c=document.createElement('canvas');c.width=c.height=128;let ctx=c.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'white');g.addColorStop(.24,'#ffffff70');g.addColorStop(1,'#ffffff00');ctx.fillStyle=g;ctx.fillRect(0,0,128,128);return new T.CanvasTexture(c)}
let fade=gradient(),light=new T.MeshBasicMaterial({color:0xffedac})
function glow(p,x,y,z,r){mesh(p,new T.SphereGeometry(r,8,6),light,x,y,z);add(p,new T.Sprite(new T.SpriteMaterial({map:fade,blending:T.AdditiveBlending,color:0xff9a33,depthWrite:false})),x,y,z).scale.setScalar(r*10)}
function shadow(p,x,y,z,w,d){mesh(p,new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:fade,color:0x180804,transparent:true,opacity:.76,depthWrite:false}),x,y,z).rotation.x=-pi/2}
function finish(name,w=1,h=1){
 const tint={wood_table_001:'#915637',wood_floor_deck:'#82482e',red_brick_03:'#7f3930',bark_brown_02:'#462a1c'}
 return repeat(progressiveTexture(name+'.webp','little-'+name+'.webp',tint[name],lowMemory?512:0),w,h)
}
let oak=finish('wood_table_001'),timber=new T.MeshPhongMaterial({map:oak,bumpMap:oak,bumpScale:.013,shininess:25,specular:0x352111})
let bricks=finish('red_brick_03',.82,1.44),barkMap=finish('bark_brown_02')
const masonry=new T.MeshPhongMaterial({map:bricks,bumpMap:bricks,bumpScale:.069,shininess:3,specular:0x060505})

function wire(p,points,r=.014,c=0x203225){return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(points),points.length*2,r,5),c)}
function strand(p,w,y,z,n){
let path=[]
for(let i=0;i<=n;i++){let x=(i/n-.5)*w,v=y-.41*cos(x*pi/2);path.push(new V(x,v,z));glow(p,x,v-.04,z,.044)}
wire(p,path)}
function repeat(m,x,y){m.wrapS=m.wrapT=T.RepeatWrapping;m.repeat.set(x,y);m.anisotropy=4;return m}
let paper=surface(256,512),pen=paper.g
pen.fillStyle='#17443f';pen.fillRect(0,0,256,512)
for(let i=0;i<8000;i++){pen.fillStyle=rand()<.5?'#23150e22':'#cccb9520';pen.fillRect(rand()*256,rand()*512,1,3)}
for(let x of [0,128,256])for(let y of [0,256,512]){
pen.save();pen.translate(x,y+(x==128?-128:0));pen.strokeStyle='#c2ab7648';pen.lineWidth=1.6
for(let j=0;j<8;j++){pen.rotate(pi/4);pen.beginPath();pen.moveTo(0,0);pen.bezierCurveTo(22,-12,13,-46,0,-62);pen.bezierCurveTo(-13,-46,-22,-12,0,0);pen.stroke()}
pen.restore()}
let wallpaper=new T.MeshPhongMaterial({map:repeat(paper.t,10,3),specular:0x060907})
let planks={t:finish('wood_floor_deck')}
let ground=mesh(room,new T.PlaneGeometry(15.1,12.25),new T.MeshPhongMaterial({map:repeat(planks.t,2.4,2),bumpMap:planks.t,bumpScale:.012,shininess:27,specular:0x271f17}),0,0,3.07);ground.rotation.x=-pi/2
let back=group(room),walls=[],ceiling=group(room)
function wainscot(p,w){
box(p,wallpaper,0,3.21,0,w,6.55,.16)
let n=Math.round(w/1.2),u=w/n
for(let i=0;i<n;i++){let x=(i+.5)*u-w/2
box(p,timber,x,.85,.11,u-.014,1.7,.16)
box(p,0x472517,x,.85,.19,u-.16,1.36,.06)
box(p,timber,x,.85,.22,u-.23,1.28,.05)
box(p,0x442218,x,5.95,.12,u-.005,.35,.13)}
for(let [y,h,r,c] of [[.105,.21,.34,timber],[.24,.043,.33,wood],[1.61,.12,.32,wood],[1.7,.052,.39,gold],[1.77,.094,.36,timber],[5.83,.07,.29,gold],[6.02,.16,.34,timber],[6.17,.23,.5,timber]])box(p,c,0,y,.09,w,h,r)
strand(p,w,5.56,.36,Math.floor(w*5))}
let frontWall=group(back,0,0,-3);wainscot(frontWall,15.08)
for(let j of [-1,0,1]){
let p=group(room,j*7.5,0,j?3.1:9.2);p.rotation.y=j?-j*pi/2:pi;walls.push(p)
let w=j?12.2:15
if(j!==-1)wainscot(p,w)
for(let x of (j?[-4.2,4.2]:[-5,-2,2,5])){
if(j===-1&&x<0)continue
let f=group(p,j===-1?4.38:x,3.54,.175)
box(f,timber,0,0,0,1.97,2.61,.14);box(f,gold,0,0,.08,1.87,2.52,.05);box(f,iv,0,0,.11,1.8,2.45,.04)
mesh(f,new T.PlaneGeometry(1.63,2.24),new T.MeshBasicMaterial({map:tex[j?(x<0?j+7:x>0?j+3:j<0?9:10):x<0?(x<-3?2:5):(x>3?4:0)]}),0,0,.134)
}
if(j!==-1)for(let x of (j?[-2.08,2.08]:[-3.5,3.5])){
let b=group(p,x,3.35,.17);box(b,gold,0,0,0,.18,.57,.13);box(b,gold,0,-.19,.15,.058,.06,.35);cyl(b,gold,0,-.08,.32,.045,.27);cyl(b,new T.MeshBasicMaterial({color:0xffdda2}),0,.18,.32,.112,.35,.221);glow(b,0,.094,.345,.115)
mesh(b,new T.PlaneGeometry(2.4,2.5),new T.MeshBasicMaterial({map:fade,transparent:true,opacity:.46,blending:T.AdditiveBlending,depthWrite:false,color:0xffb451}),0,.19,-.08)}
}
box(ceiling,0x73432a,0,6.42,3.1,15.1,.22,12.2)
for(let z=-2.7;z<9.3;z+=2.32){box(ceiling,timber,0,6.18,z,15.1,.34,.28);for(let x of [-6.91,6.91]){let b=box(ceiling,timber,x,5.77,z,.19,1.35,.22);b.rotation.z=-Math.sign(x)*.79}}
for(let x of [-6.1,-3.15,0,3.15,6.1])box(ceiling,timber,x,6.24,3.1,.13,.16,12.2)
let rug=surface(1024,1024)
rug.g.scale(2,2)
for(let [r,c] of [[255,'#5b1720'],[247,'#c29a5b'],[244,'#762734'],[226,'#d3a868'],[223,'#73212d'],[185,'#c29a5b'],[183,'#611823'],[165,'#c29a5b'],[162,'#822b32']]){rug.g.fillStyle=c;rug.g.beginPath();rug.g.arc(256,256,r,0,7);rug.g.fill()}
rug.g.translate(256,256);rug.g.fillStyle='#edcb8c'
for(let [r,n,size] of [[209,48,25],[181,80,12],[135,24,44],[75,12,35],[35,8,24]]){rug.g.font=size+'px serif';rug.g.textAlign='center';for(let j=0;j<n;j++){rug.g.fillText(j%2?'✧':'❄',0,r+size*.22);rug.g.rotate(2*pi/n)}}
for(let i=0;i<110000;i++){rug.g.fillStyle=rand()<.5?'#34121846':'#d99b6f35';rug.g.fillRect(rand()*512-256,rand()*512-256,1,.6)}
mesh(room,new T.CircleGeometry(2.85,96),new T.MeshPhongMaterial({map:rug.t,shininess:3,specular:0x060304}),0,.008,1.52).rotation.x=-pi/2

let windowFrame=group(back,-4,3.56,-2.47),night=surface(600,540),sky=surface(600,540),g=sky.g
let blue=g.createLinearGradient(0,0,0,540);blue.addColorStop(0,'#061739');blue.addColorStop(.51,'#5279ab');blue.addColorStop(1,'#c7e3ef');g.fillStyle=blue;g.fillRect(0,0,600,540)
function halo(x,y,r,c){let a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,c);a.addColorStop(1,'#d7eaff00');g.fillStyle=a;g.fillRect(x-r,y-r,2*r,2*r)}
halo(385,103,129,'#deefffc8');g.fillStyle='#fffae1';g.beginPath();g.arc(385,103,34,0,7);g.fill()
function snowyTree(x,y,h,tone,snow){
g.strokeStyle=tone;g.lineWidth=h*.021;g.beginPath();g.moveTo(x,y);g.lineTo(x,y-h);g.stroke()
for(let j=0;j<52;j++){
let f=(52-j)/52,rr=h*(.014+f*.245)*(.54+rand()*.46),yy=y-h+f*h*.82
for(let dir of [-1,1]){
g.fillStyle=tone;g.beginPath();g.moveTo(x,yy-h*.08)
for(let i=0;i<=14;i++){let t=i/14;g.lineTo(x+dir*rr*t,yy-h*.071+(t*.16+rand()*.024)*h)}
g.lineTo(x,yy+h*.1);g.fill()
g.strokeStyle=snow;g.lineWidth=h*.012;g.beginPath();g.moveTo(x,yy-h*.072)
for(let i=0;i<=12;i++){let t=i/12;g.lineTo(x+dir*rr*t,yy-h*.08+(t*.154+rand()*.021)*h)}g.stroke()
}}}
for(let n=0;n<45;n++)snowyTree(rand()*600,348,60+rand()*129,'#345581','#7995c1')
g.fillStyle='#a1bedb';g.fillRect(0,342,600,200)
for(let [x,y,w] of [[342,350,68],[224,381,107],[407,386,91]]){
g.fillStyle='#3d435a';g.fillRect(x-w*.5,y-w*.63,w,w*.63);g.fillStyle='#c1d9ef'
g.beginPath();g.moveTo(x-w*.67,y-w*.55);g.lineTo(x,y-w*.99);g.lineTo(x+w*.67,y-w*.55);g.fill()
for(let j of [-.25,.25]){halo(x+j*w,y-.28*w,24,'#ffa5419c');g.fillStyle='#ffe3a1';g.fillRect(x+j*w-6,y-.38*w,13,16);g.fillStyle='#724032';g.fillRect(x+j*w,y-.38*w,1.3,16)}}
for(let [x,y,h] of [[92,430,330],[508,432,259],[175,456,181],[53,514,267],[562,512,372],[455,530,155]])snowyTree(x,y,h,'#122c47','#a1bdda')
g.fillStyle='#d5efff';g.beginPath();g.moveTo(0,540);g.lineTo(0,479);g.quadraticCurveTo(250,437,600,506);g.lineTo(600,540);g.fill()
let snow=Array.from({length:350},()=>[rand()*600,rand()*540,1+rand()*3])
mesh(windowFrame,new T.PlaneGeometry(4,3.6),new T.MeshBasicMaterial({map:night.t}))
for(let x of [-2,-.68,.68,2])box(windowFrame,timber,x,0,.07,.11,3.74,.19)
for(let y of [-1.8,0,1.8])box(windowFrame,wood,0,y,.08,4.2,.12,.2)
box(windowFrame,iv,0,-1.83,.48,4.57,.13,1.08)

let fp=group(back,4,0,-2.36)
box(fp,masonry,0,2.95,-.22,3.54,5.9,.6)
for(let side of [-1,1])box(fp,masonry,side*1.745,3.05,-.055,.14,5.94,.44)
let stone=new T.MeshPhongMaterial({color:0xd9b793,bumpMap:barkMap,bumpScale:.009,shininess:17})
box(fp,0x180e0c,0,1.27,.05,2.73,2.35,.15)
box(fp,0x48322a,0,.1,.76,4.14,.2,1.78)
box(fp,0x945039,0,.24,.64,3.96,.14,1.53)
shadow(fp,0,.01,1.33,6.6,2.7)
for(let side of [-1,1]){
let x=side*1.55
box(fp,0x542a20,x,1.38,.54,.56,2.28,1.04)
box(fp,stone,x,1.38,1,.54,2.28,.34)
for(let z of [-.14,0,.14])cyl(fp,0xeccba3,x+z,1.41,1.16,.06,1.85)
for(let y of [.42,2.37]){box(fp,stone,x,y,.81,.68,.21,.97);box(fp,0xffdbad,x,y+.11,.81,.7,.05,1.02)}
}
for(let [y,h,w,d,c] of [[2.56,.28,3.76,1.16,stone],[2.74,.095,3.95,1.25,0xf6d9ac],[2.85,.13,4.1,1.39,timber],[2.93,.034,4.12,1.41,gold]])box(fp,c,0,y,.62,w,h,d)
let fireClock={value:0},heat8={value:0}
let flames=new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending,uniforms:{clock:fireClock,layer:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`
varying vec2 v;uniform float clock;uniform float layer;uniform float heatBoost;
float rnd(vec2 p){vec3 v=fract(p.xyx*vec3(.1031,.103,.0973));v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(rnd(i),rnd(i+vec2(1.,0.)),f.x),mix(rnd(i+vec2(0.,1.)),rnd(i+vec2(1.)),f.x),f.y);}
void main(){
float t=clock*1.52+layer*7.3,y=v.y,x=v.x-.5;
vec2 p=vec2(6.*x,2.4*y-t);
float a=n(p*.64+vec2(.56*t,.0));
p.x+=(a-.5)*(1.+2.8*y)+sin(t*3.+x*14.-y*6.)*.12;
float b=n(p)+.46*n(p*2.15+1.)+.24*n(p*4.54+vec2(t*.3,0.))+.11*n(p*9.);
float tongues=.53+.185*cos(p.x*6.28+.5*sin(t))+.18*sin(16.*x-1.6*t);
float d=(tongues+.72*(b-.91)-1.32*y-.91*abs(x)+heatBoost*.315)*(1.2-layer*.09);
float heat=smoothstep(-.075,.23,d), core=smoothstep(.04,.77,d);
float edge=(1.-smoothstep(.35,.5,abs(x)))*smoothstep(.0,.11,y)*(1.-smoothstep(.76,.99,y));
vec3 flame=vec3(1.,.12+.72*core,.008+.28*core*core)*heat;
flame+=vec3(.56,.08,.008)*smoothstep(-.6,.18,d);
flame+=vec3(.15,.23,.55)*exp(-pow((y-.09)*17.,2.))*heat;
gl_FragColor=vec4(flame,edge*(1.-layer*.18));
}`.replace('pow((y-.09)*17.,2.)','pow(abs(y-.09)*17.,2.)')})
for(let j=0;j<3;j++){
let m=flames.clone();m.uniforms.clock=fireClock;m.uniforms.heatBoost=heat8;m.uniforms.layer.value=j
let geo=new T.PlaneGeometry(2.42-j*.13,2.12-j*.35,18,8),p=geo.attributes.position
for(let k=0;k<p.count;k++)p.setZ(k,.084*sin(p.getX(k)*5+j)-.055*Math.abs(p.getX(k)))
mesh(fp,geo,m,0,1.37-j*.17,.32+j*.29)
}
const coals=surface(512,512),ch=coals.g
ch.fillStyle='#ff7227';ch.fillRect(0,0,512,512)
for(let i=0;i<50;i++)for(let j=0;j<14;j++){
let x=i*10.4-3+rand()*2,y=j*44-51+rand()*12
ch.fillStyle=['#18110e','#2f201a','#4a281e','#251312','#794030'][i*j%5]
ch.fillRect(x,y,10+rand()*1.7,37+rand()*9)}
for(let j=0;j<10000;j++){ch.fillStyle=j%3?'#10080550':'#a6917a55';ch.fillRect(rand()*512,rand()*512,rand()*3,rand()*12)}
let charred=new T.MeshPhongMaterial({map:coals.t,bumpMap:barkMap,bumpScale:.042,emissive:0xff4915,emissiveMap:coals.t,emissiveIntensity:1.55})
for(let j=0;j<6;j++){
let l=cyl(fp,charred,(j%3-1)*.52,.514+Math.floor(j/3)*.233,.57+.2*(j%3),.132,1.18,.15)
l.rotation.set(0,.52*sin(j*4),1.57+(j%2-.5)*.51,'YXZ')}
let embers=new T.MeshBasicMaterial({color:0xff5914})
for(let j=0;j<85;j++){let piece=mesh(fp,new T.DodecahedronGeometry(.043+rand()*.067,0),j%3?charred:embers,rand()*2.2-1.1,.382,rand()*.95+.26);piece.scale.y=.5}
const sparks=new T.InstancedMesh(new T.SphereGeometry(1,5,4),new T.MeshBasicMaterial({color:0xffb33e}),42),spark=new T.Object3D
sparks.frustumCulled=false;fp.add(sparks)
function emberMotion(t){
for(let j=0;j<42;j++){let s=(j*.618+t*(.49+.18*sin(j*78)))%1,r=.009*(1-s*s)*(1+boost8*.85)
spark.position.set(.84*sin(j*57.37)+s*.095*sin(t*5+j),.42+1.81*s*(.82+.17*cos(j)),.77+.34*cos(j*71))
spark.scale.set(r,2.4*r,r);spark.updateMatrix();sparks.setMatrixAt(j,spark.matrix)}
sparks.instanceMatrix.needsUpdate=true
charred.emissiveIntensity=1.48+boost8*1.16+.38*sin(4*t)+.18*sin(13*t)
embers.color.setRGB(1,.08+.048*sin(t*3.4),.004)}
for(let x of [-1.12,-.86,-.56,-.27,0,.27,.56,.86,1.12]){cyl(fp,0x211c18,x,.61,1.26,.018,.65);ball(fp,0x533321,x,.94,1.26,.039)}
for(let y of [.43,.76])box(fp,0x211c18,0,y,1.265,2.3,.048,.045)
for(let x of [-1.17,1.17]){cyl(fp,0x35231b,x,.72,1.32,.049,.85);ball(fp,gold,x,1.17,1.32,.078)}
mesh(fp,new T.PlaneGeometry(4.5,4.2),new T.MeshBasicMaterial({map:fade,blending:T.AdditiveBlending,color:0xff6814,opacity:.23,transparent:true,depthWrite:false}),0,1.08,1.37)

let flame=add(fp,new T.PointLight(0xff7629,8,5.6),0,1.28,1.55)
for(let x of [-1.52,-1.15,1.15,1.52]){let h=Math.abs(x)>1.3?.54:.38;cyl(fp,iv,x,2.96+h/2,.83,.104,h);glow(fp,x,3.036+h,.83,.074)}

function weather(t){
let c=night.g;c.drawImage(sky.c,0,0);c.fillStyle='#fff'
for(let [x,y,r] of snow){c.beginPath();c.arc(x+14*sin(t+x),(y+t*25*r)%540,r,0,7);c.fill()}night.t.needsUpdate=true
flame.intensity=7.6+boost8*(4.84+sin(t*12))+1.18*sin(6.6*t)+.85*sin(13*t)+.46*cos(23*t);fireClock.value=t;emberMotion(t);canopyTime.value=t

}

let tree=group(room,0,0,-.28)
shadow(tree,0,.012,0,5,4)
cyl(tree,wood,0,.5,0,.2,1)

let pine=surface(384,512),ctx=pine.g
function line(x,y,u,v,c,w){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()}
function twig(x,y,u,v){
line(x,y,u,v,'#60462a',5)
let a=Math.atan2(v-y,u-x)
for(let j=0;j<125;j++){let t=rand(),xx=x+(u-x)*t,yy=y+(v-y)*t,l=12+rand()*35,b=a+(rand()-.5)*2.65
line(xx,yy,xx+l*cos(b),yy+l*sin(b),['#124635','#356842','#719054','#204f3c','#42704e'][j%5],2.4)}}
twig(192,510,192,42)
for(let i=0;i<16;i++)for(let s of [-1,1])twig(192,480-i*26,192+s*(142-i*6),353-i*21-rand()*45)
let leaves=new T.MeshBasicMaterial({map:pine.t,alphaTest:.36,side:T.DoubleSide}),sprig=new T.PlaneGeometry(1,1);sprig.translate(0,.5,0)
const anchors=[],nowDecor=new Map(),tableToys=[],tableShadows=[]
let forest=new T.InstancedMesh(sprig,leaves,540),d=new T.Object3D;tree.add(forest)
for(let j=0;j<540;j++){
let t=(j%20)/20,a=j*2.399+sin(j)*.25,r=(1-t)*1.57+.135,l=r*(.62+rand()*.36)
d.position.set(0,1.1+t*3.86,0);d.rotation.set(1.76+rand()*.31-t*.53,a,0,'YXZ');d.rotateY(rand()*2.9);d.scale.set(.32+l*.43,l,1);d.updateMatrix();forest.setMatrixAt(j,d.matrix);forest.setColorAt(j,new T.Color().setScalar(.14+rand()*.28))}
for(let j=0;j<8;j++)cyl(tree,new T.MeshLambertMaterial({color:0x08281b}),0,1.3+j*.47,0,.03,1.47,1.14-j*.127)
function fir(){
// Write directly into packed arrays. Avoid millions of temporary boxed values.
const capacity=(compact?330000:430000)*9
let positions=new Float32Array(capacity),colors=new Float32Array(capacity),used=0
const up=new V(0,1,0),bark=new T.Color(0x563623)
function triangle(a,b,c,base,tip){
if(used+9>positions.length){
 const p=new Float32Array(used+900000),q=new Float32Array(used+900000)
 p.set(positions);q.set(colors);positions=p;colors=q
}
positions.set([a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z],used)
colors.set([base.r,base.g,base.b,base.r,base.g,base.b,tip.r,tip.g,tip.b],used);used+=9}
function stem(a,b,r){
let axis=b.clone().sub(a).normalize(),u=axis.clone().cross(up).normalize().multiplyScalar(r),v=axis.clone().cross(u)
for(let side of [u,v]){
let i=a.clone().add(side),j=a.clone().sub(side),k=b.clone().addScaledVector(side,.48),m=b.clone().addScaledVector(side,-.48)
triangle(i,j,k,bark,bark);triangle(m,j,k,bark,bark)}}
const needles=['#448454','#77a66a','#32805a','#24513f','#56925b','#628843','#18412f','#4e8461'].map(c=>new T.Color(c))
function spray(a,b,gain,size,amount){
stem(a,b,.006*size)
let t=b.clone().sub(a).normalize(),side=t.clone().cross(up).normalize(),normal=side.clone().cross(t)
for(let k=0;k<amount;k++){
let u=k/amount,ang=k*2.39996+.39*rand(),s=sin(ang),c=cos(ang)
let root=a.clone().lerp(b,u),l=(.057+.078*rand())*size*(1-u*.38)
let vector=side.clone().multiplyScalar(c).addScaledVector(normal,s*.82+.16).addScaledVector(t,.21+u*.88+rand()*.3)
let point=root.clone().addScaledVector(vector,l)
let width=vector.clone().cross(normal).normalize().multiplyScalar((.0036+.0047*rand())*size)
let col=needles[Math.floor(rand()*needles.length)].clone().multiplyScalar(gain*(.46+.72*u)*(.9+.28*s))
let radial=Math.hypot(point.x,point.z),tall=point.y/5
let sun=.58+.24*cos(point.x*3+point.y*9)+.25*tall+.18*(point.z-point.x)+.31*radial
let phase=Math.atan2(point.x,point.z)-(point.y-.62)*36/4.22
let golden=Math.exp(-7*(1-cos(phase)))*Math.max(0,1-Math.abs(radial-2.27+.45*point.y)*3.1)
col.multiplyScalar(Math.max(.43,sun));col.r+=golden*.26;col.g+=golden*.085
let base=col.clone().multiplyScalar(.16);triangle(root.clone().sub(width),root.add(width),point,base,col)
}}
function limb(angle,y,r,bend,scale,hook){
let radial=new V(sin(angle),0,cos(angle)),side=new V(cos(angle),0,-sin(angle))
let curl=.115+rand()*.16,bias=rand()*.21-.105
let point=t=>radial.clone().multiplyScalar(t*r).addScaledVector(up,y+(1-t)*bend-curl*scale*sin(t*pi)*t+.023*sin(t*9+angle)).addScaledVector(side,(bias*t+.062*sin(t*5+angle))*scale)
let prev=point(0)
for(let j=1;j<=7;j++){let v=point(j/7);stem(prev,v,(.027-.002*j)*scale);prev=v}
let count=Math.round(6+6*r),tip=point(1)
for(let j=0;j<count;j++){
let t=.26+.7*j/count
for(let dir of [-1,1]){
let start=point(t),length=(.105+.32*(1-t))*scale*(.69+rand()*.66),end=start.clone().addScaledVector(side,dir*length).addScaledVector(radial,length*(.63+rand()*.4)).addScaledVector(up,(rand()*.21-.046)*scale)
let gain=(.38+.79*t)*(.72+rand()*.46)
spray(start,end,gain,scale,compact?25:34)
if(t>.42)for(let k of [-1,1]){
let b=start.clone().lerp(end,.58),c=b.clone().addScaledVector(side,k*.078*scale).addScaledVector(radial,.115*scale).addScaledVector(up,(-.045+rand()*.2)*scale)
spray(b,c,gain*.98,scale*.92,compact?13:18)}
}}
spray(point(.7),tip.clone().addScaledVector(up,.058*scale),1.22,scale,44)
if(hook)anchors.push({x:tip.x,y:tip.y-.354,z:tip.z+.052,angle:angle*.78})}
for(let j=0;j<16;j++){
let t=j/16,y=.67+t*4.28,count=Math.round(16-9*t)
for(let k=0;k<count;k++){
let a=k*pi*2/count+j*1.52+.108*rand(),r=(1-t)*1.8+.078
limb(a,y+rand()*.34-.08,r*(.76+rand()*.29),.43-t*.78,.84+rand()*.44-.34*t,false)
}}
for(let [row,count] of [2,3,4,5,6,6].entries())for(let j=0;j<count;j++){
let y=4.03-row*.625+.082*sin(25*j+row*4.4),r=2.4-y*.408,a=((j+.5)/count-.5)*(row<2?2.16:2.43)+.028*cos(13*j+row)
limb(a,y+.354,r,.22,.85,true)}
// Leave the first 26 attachment indices and the room's random sequence intact.
const before11=seed
for(const sign of [-1,1]){
 limb(sign*1.14,4.37,.96,.13,.67,true)
 limb(sign*1.24,3.72,1.24,.19,.78,true)
}
seed=before11
let geo=new T.BufferGeometry
geo.setAttribute('position',new T.BufferAttribute(positions.subarray(0,used),3));geo.setAttribute('color',new T.BufferAttribute(colors.subarray(0,used),3))
let canopy=mesh(tree,geo,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}))
return canopy}
const canopy=fir(),canopyTime={value:0}
canopy.material.onBeforeCompile=shader=>{
shader.uniforms.treeTime=canopyTime
shader.vertexShader='uniform float treeTime;\n'+shader.vertexShader.replace('#include <begin_vertex>', `vec3 transformed=position;
float q=sin(treeTime*1.12+position.y*1.67+position.z)+.37*sin(treeTime*2.46+position.x*5.);
transformed.x+=q*.008*length(position.xz);
transformed.y+=.004*sin(position.x*6.+treeTime*1.53)*position.z;`)}

const fastIndex=[]
for(let j=0;j<canopy.geometry.attributes.position.count;j+=9)fastIndex.push(j,j+1,j+2)
const sparse=new T.Uint32BufferAttribute(fastIndex,1)

let cord=[]
for(let j=0;j<145;j++){
let t=j/145,a=t*36,r=1.84*(1-t)+.18+.064*sin(a*4),x=r*sin(a),y=.65+t*4.16+.085*cos(a*3),z=r*cos(a)
cord.push(new V(x,y,z))
if(j%4)glow(tree,x,y,z,.035);else {ball(tree,j%8?red:gold,x,y-.125,z,.104);cyl(tree,gold,x,y-.02,z,.032,.06)}}
wire(tree,cord,.012)

let star=new T.Shape
for(let j=0;j<10;j++){let a=j*pi/5,r=j%2?.15:.34;star[j?'lineTo':'moveTo'](r*sin(a),r*cos(a))}
let starBody=group(tree,0,5.04,0)
let vertices=star.getPoints(),tips=[],tones=[]
for(let s of [1,-1])for(let j=0;j<10;j++){
let a=vertices[j],b=vertices[(j+1)%10]
tips.push(0,0,s*.138,a.x,a.y,0,b.x,b.y,0)
let c=new T.Color((j+(j>4?1:0))%2?0xffd66c:0xc08022)
for(let i=0;i<3;i++)tones.push(c.r,c.g,c.b)}
let jewel=new T.BufferGeometry();jewel.setAttribute('position',new T.Float32BufferAttribute(tips,3));jewel.setAttribute('color',new T.Float32BufferAttribute(tones,3));jewel.computeVertexNormals()
mesh(starBody,jewel,new T.MeshPhongMaterial({side:T.DoubleSide,vertexColors:true,emissive:0x874400,shininess:18}))
add(starBody,new T.Sprite(new T.SpriteMaterial({map:fade,blending:T.AdditiveBlending,color:0xffae33,opacity:.74,depthWrite:false})),0,0,-.14).scale.setScalar(1.43)

function branch(p,x,y,z,len){
let b=group(p,x,y,z);cyl(b,0x3e301e,0,0,-len/2,.009,len,.03).rotation.x=pi/2
for(let j=0;j<10;j++){let m=mesh(b,sprig,leaves,0,0,-len*(.155+.087*j));m.rotation.set(1.48+sin(j*3.7)*.34,j%2?.6:-.6,.5*cos(j*4),'YXZ');m.scale.set(.25,.33,.5)}
}
let env=surface(512,256),ec=env.g,grad=ec.createLinearGradient(0,0,0,256)
grad.addColorStop(0,'#2d1f17');grad.addColorStop(.4,'#a47b47');grad.addColorStop(.56,'#122319');grad.addColorStop(1,'#674029')
ec.fillStyle=grad;ec.fillRect(0,0,512,256)
for(let y of [63,90])for(let x of [36,56,76]){ec.fillStyle='#ffeccc';ec.fillRect(x,y,17,24)}
for(let j=0;j<30;j++){ec.fillStyle='#fff3c9';ec.beginPath();ec.arc(rand()*512,67+rand()*65,1+rand()*3,0,7);ec.fill()}
env.t.mapping=T.EquirectangularReflectionMapping
let orbMat=new T.MeshPhongMaterial({color:0xbc1520,specular:0xffe6d3,shininess:67}),brass=new T.MeshPhongMaterial({color:0xd08b2d,specular:0xffe8bd,shininess:42})
for(let m of [orbMat,brass]){m.envMap=env.t;m.combine=T.MixOperation;m.reflectivity=.31}
for(let row=0;row<6;row++){
let y=4.24-row*.636,r=2.15-y*.4
for(let j=0;j<6+row;j++){
let a=j*2*pi/(6+row)+.24*row,x=sin(a)*r,z=cos(a)*r
if(z>0&&j%3)continue;let ornament=group(tree,x,y+.095*sin(j*77+row),z),size=.072+rand()*.053
ball(ornament,(row+j)%2?brass:orbMat,0,-.08,0,size)
cyl(ornament,brass,0,size-.077,0,.026,.057);cyl(ornament,brass,0,.121,0,.004,.191)
if(j%3==0)ring(ornament,brass,-.08,size,.007).rotation.x=pi/2
}}

for(let j of [-1,1])for(let q=0;q<3;q++){let x=j*(.83+q*.5),h=.32+rand()*.36,z=1.39-q*.44;box(tree,q==1?green:red,x,h/2,z,.52,h,.55);box(tree,gold,x,h/2,z,.09,h+.01,.56);box(tree,gold,x,h+.01,z,.53,.025,.1)
for(let s of [-1,1])wire(tree,[new V(x,h+.015,z),new V(x+s*.18,h+.107,z-.03),new V(x+s*.15,h+.161,z+.03),new V(x,h+.04,z)],.023,brass)}
let tables=[];for(let side of [-1,1]){
let p=group(room,4.55*side,0,side<0?.84:2.68);p.rotation.y=side<0?.22:-.45;tables.push(p)
for(let x of [-1.69,1.69])for(let z of [-.85,.85]){shadow(p,x,.006,z,1.2,1.2);cyl(p,timber,x,.98,z,.17,.27);ball(p,timber,x,.77,z,.16);cyl(p,timber,x,.13,z,.128,.26)}
box(p,timber,0,1.1,0,3.55,.22,1.84)
for(let i=-1;i<=1;i++){box(p,timber,i*1.1,1.07,.936,1.04,.201,.06);ball(p,gold,i*1.1,1.07,1,.052)}

shadow(p,0,.01,0,6,4)
box(p,timber,0,1.29,0,3.95,.18,2.18);box(p,gold,0,1.19,0,3.9,.04,2.14)
for(let x of [-1.69,1.69])for(let z of [-.85,.85]){cyl(p,wood,x,.6,z,.13,1.2,.09);cyl(p,gold,x,.22,z,.112,.07)}
box(p,side<0?0xc99d71:0x842435,0,1.4,0,3.73,.04,1.99)
for(let x of [-1,1]){box(p,gold,x*1.83,1.423,0,.012,.003,1.94);box(p,gold,0,1.423,x*.966,3.66,.003,.012)}

if(side<0)for(let x of [-1.68,1.68]){cyl(p,iv,x,1.69,-.74,.124,.54);glow(p,x,2.04,-.74,.058);add(p,new T.PointLight(0xffaf52,1.25,2.8),x,2.13,-.74)}
if(side<0){
for(let j=0;j<6;j++){let x=(j%3-1)*.52,z=j<3?-.46:.46;tableToys[N+j]=put(p,N+j,x,1.5,z,.34,true);shadow(p,x,1.424,z,.85,1.3);tableShadows[N+j]=p.children[p.children.length-1]}
for(let j=0;j<4;j++){let z=j*.365-.31;cyl(p,gold,-1.34,1.51,z,.16,.18);cyl(p,[red,green,iv,0x383975][j],-1.34,1.607,z,.14,.019)}
cyl(p,green,1.32,1.67,-.1,.19,.5)
for(let j=-2;j<=2;j++){let b=group(p,1.32,1.58,-.1);b.rotation.z=j*.18;cyl(b,wood,0,.43,0,.024,.86);cyl(b,gold,0,.85,0,.036,.13);cyl(b,0x542a18,0,.98,0,.003,.15,.04)}
}else{

for(let j=0;j<24;j++){
let x=((j===15?3:j===11?7:j%8)-3.5)*.436,z=(Math.floor(j/8)-1)*.631
if(j%8==0){box(p,0x12392e,0,1.45,z,3.54,.06,.612);box(p,0xf5dfbd,0,1.486,z,3.49,.018,.565);for(let n of [-1,1])box(p,gold,0,1.48,z+n*.293,3.53,.036,.015)}
shadow(p,x,1.498,z,.52,.78);tableShadows[j]=p.children[p.children.length-1];tableToys[j]=put(p,j,x,1.538,z+.054,.208,true)}
}
}
let bags=group(room,0,0,8.05);bags.rotation.y=pi;shadow(bags,0,.014,0,6.7,3)
box(bags,0x672031,0,1.303,0,4.57,.01,1.18);box(bags,timber,0,1.01,0,4.22,.19,1.02)

box(bags,timber,0,1.21,0,4.7,.18,1.28);box(bags,gold,0,1.1,0,4.65,.05,1.23)
for(let x of [-2,2])for(let z of [-.47,.47])cyl(bags,wood,x,.56,z,.107,1.12)
let corners=[[[54,493],[1128,258],[242,1810],[1363,1514]],[[7,447],[1065,353],[271,1772],[1295,1490]],[[45,466],[1091,270],[322,1841],[1357,1491]]]
for(let j=0;j<3;j++){
let p=new T.Group,k=8-j
box(p,j==2?0xa58055:iv,0,0,-.02,1.18,1.54,.393)
box(p,0x684731,0,.771,-.02,1.14,.005,.35)
for(let z of [-.18,.15])for(let q=0;q<2;q++){
let pts=[];for(let i=0;i<=64;i++){let a=i*pi/64;pts.push(new V(.318*cos(a)+.012*sin(18*a+q*pi),.73+.54*sin(a),z+.012*cos(18*a+q*pi)))}
mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts),80,.012,6),q?red:green)}
let f=new T.PlaneGeometry(1.18,1.54,24,24),uv=f.attributes.uv
for(let n=0;n<uv.count;n++){let x=uv.getX(n),y=1-uv.getY(n),m=corners[j],v=b=>(1-y)*((1-x)*m[0][b]+x*m[1][b])+y*((1-x)*m[2][b]+x*m[3][b]);uv.setXY(n,v(0)/1440,1-v(1)/1920)}
mesh(p,f,new T.MeshBasicMaterial({map:tex[k]}),0,0,.179)
models.push(p);data.push([['Дед Мороз и оленёнок','Семейный праздник','Волшебства!'][j],k])
let m=put(bags,bagStart11+j,(j-1)*1.48,2.073,0,1);m.rotation.y=(1-j)*.19;shadow(bags,m.position.x,1.305,0,1.9,1.1)}
let face=surface(512,512),clockPen=face.g
clockPen.fillStyle='#ffebbf';clockPen.fillRect(0,0,512,512);clockPen.translate(256,256);clockPen.fillStyle='#362016';clockPen.textAlign='center';clockPen.font='42px Georgia'
for(let j=0;j<60;j++){if(j%5==0)clockPen.fillText(j/5||12,0,-173);clockPen.fillRect(-2,-235,4,j%5?7:17);clockPen.rotate(pi/30)}
for(let a of [-.065,-.54]){clockPen.save();clockPen.rotate(a);clockPen.fillRect(-5,a<-.1?-172:-120,10,a<-.1?200:148);clockPen.restore()}
let dial=group(fp,0,4.24,.39)
mesh(dial,new T.CircleGeometry(.602,64),new T.MeshBasicMaterial({map:face.t}))
ring(dial,gold,0,.625,.04);ring(dial,timber,0,.69,.048)
for(let j=0;j<52;j++){let a=j*pi/26,b=mesh(dial,sprig,leaves,.69*sin(a),.69*cos(a),.02);b.rotation.z=-a-.62;b.scale.set(.42,.55,.5)
if(j%2==0)ball(dial,j%4?red:gold,.87*sin(a),.87*cos(a),.09,.075)}
for(let i=-10;i<=10;i++){let m=mesh(fp,sprig,leaves,i*.18,3.05,1.22);m.rotation.set(1.71,i%2?-.83:.86,0,'YXZ');m.scale.set(.38,.47,.4)
if(i%2==0)ball(fp,i%4?red:gold,i*.18,3.06,1.32,.08)}
for(let x of [-4.6,4.55,0]){
let z=x==0?7.81:x<0?.84:2.68,p=group(ceiling,x,4.62,z)
cyl(p,0x492c1b,0,.88,0,.026,1.78)
cyl(p,gold,0,.13,0,.124,.2)
cyl(p,0x31564a,0,-.17,0,.155,.48,.56)
cyl(p,gold,0,-.42,0,.57,.04);cyl(p,light,0,-.45,0,.54,.025);glow(p,0,-.49,0,.098)
add(room,new T.PointLight(0xffcf8a,13.8,6.7),x,4.01,z+.15)}
add(room,new T.PointLight(0xffc478,7.9,6),0,3.64,2.3)
const windowLight8=add(room,new T.PointLight(0xa6caff,6,6),-4.1,3.58,-1.92)
let penCup=tables[0]
for(let j=0;j<4;j++){let p=group(penCup,.87,1.452,.06+j*.103);p.rotation.y=.35+j*.067
cyl(p,j%2?wood:green,.24,0,0,.024,.72).rotation.z=pi/2;cyl(p,gold,.636,0,0,.026,.13).rotation.z=pi/2;cyl(p,0x3c2014,.76,0,0,.003,.13,.03).rotation.z=-pi/2}
const curtainMeshes8=[]
const poseCurtains8=(()=>{
 // Coordinates are local to the window. The hem rests just above the sill.
 const rail=.269,top=2.008,hem=-1.743,outer=2.47,folds=7,nx=112,ny=38
 const {g:ctx,t:map}=surface(512,768)
 let noise=45993
 const grain=()=>((noise=Math.imul(noise,1664525)+1013904223>>>0)/4294967296)
 const redVelvet=ctx.createLinearGradient(0,0,0,768)
 ;['#591020','#8f2032','#7b1126','#942338','#701025'].forEach((col,i)=>redVelvet.addColorStop(i/4,col))
 ctx.fillStyle=redVelvet;ctx.fillRect(0,0,512,768)
 for(let i=0;i<32000;i++){
  ctx.fillStyle=grain()<.5?'#ffdab114':'#22000821'
  ctx.fillRect(grain()*512,grain()*768,.75,1+grain()*3)
 }
 function thread(x,y,w,h){
  const grad=ctx.createLinearGradient(x,y,x+(w<h?w:0),y+(h<=w?h:0))
  grad.addColorStop(0,'#a56620');grad.addColorStop(.52,'#ffec9f');grad.addColorStop(1,'#b17125')
  ctx.fillStyle=grad;ctx.fillRect(x,y,w,h)
 }
 for(let x of [6,487,503])thread(x,0,x===503?6:2,768)
 for(let y of [6,24,742,759])thread(0,y,512,y===759||y===6?6:2)
 function starlet(x,y,s,color){
  ctx.fillStyle=color;ctx.beginPath()
  for(let j=0;j<16;j++){
   let a=j*pi/8,r=j%2?s*.22:j%4?s*.61:s
   ctx.lineTo(x+r*cos(a),y+r*sin(a))
  }
  ctx.closePath();ctx.fill()
 }
 for(let y=0;y<18;y++)for(let x=0;x<11;x++){
  let a=30+x*44+(y%2)*22,b=42+y*40
  starlet(a,b,((x+y)%3?4:8),'#fbb05c46')
 }
 for(let y=30;y<743;y+=16)starlet(496,y,4.7,'#ffd57f')
 for(let x=15;x<488;x+=16)for(let y of [17,751])starlet(x,y,5,'#ffdb85')
 map.anisotropy=4;map.needsUpdate=true
 const velvet=new T.MeshPhongMaterial({map,side:T.DoubleSide,shininess:13,specular:0x16070a,vertexColors:true})
 const rope=new T.MeshPhongMaterial({color:0xe9b657,specular:0xe7b264,shininess:26})
 function roosterEmblem11(cloth){
  const {g:h,t:weave}=surface(512,512)
  h.lineCap=h.lineJoin='round'
  const silk=h.createLinearGradient(64,53,404,438)
  ;['#b97b26','#fff0ad','#eba944','#fff0ad','#d39233','#ffe9a1'].forEach((col,i)=>silk.addColorStop(i/5,col))
  const wine='#65142e',dark='#451324',light='#fff1bc'
  function oval(x,y,a,b,angle,fill,stroke,width=4){
   h.beginPath();h.ellipse(x,y,a,b,angle,0,2*pi)
   if(fill){h.fillStyle=fill;h.fill()}
   if(stroke){h.lineWidth=width;h.strokeStyle=stroke;h.stroke()}
  }
  function curve(path,col,w,fill){
   const shape=new Path2D(path)
   if(fill){h.fillStyle=fill;h.fill(shape)}
   if(w){h.lineWidth=w;h.strokeStyle=col;h.stroke(shape)}
  }
  function glint(x,y,r){
   h.beginPath()
   for(let j=0;j<8;j++){
    const a=pi*j/4,b=j%2?r*.23:r
    h.lineTo(x+b*cos(a),y+b*1.23*sin(a))
   }
   h.closePath();h.fillStyle=light;h.fill()
  }
  oval(256,256,207,207,0,'#4c092372',silk,10)
  oval(256,256,196,196,0,null,light,2)
  for(let i=0;i<80;i++){
   const a=i*pi/40,x=256+222*cos(a),y=256+222*sin(a)
   if(i%10)oval(x,y,4.2,2.4,a+.49,silk)
   else glint(x,y,16)
  }
  for(const [x,y,s] of [[109,227,19],[152,180,10],[372,209,14],[405,265,18],[132,302,11],[355,362,13],[206,123,9],[273,100,11]])glint(x,y,s)
  // A red sugar cockerel on a birch stick, with a satin ribbon.
  {
   const ruby=h.createLinearGradient(158,123,238,309)
   ;['#ff3924','#ff7435','#ff2d1f','#dc071f','#a70627'].forEach((v,i)=>ruby.addColorStop(i/4,v))
   const plume=h.createLinearGradient(330,129,354,273)
   ;['#ff6735','#ff161f','#b80721','#ed1424','#9d0620'].forEach((v,i)=>plume.addColorStop(i/4,v))
   const edge='#ffd479',flash='#fff6d0',red='#a10a21'
   function gild(path,colour,width=8){
    curve(path,dark,width+6)
    curve(path,silk,width,colour)
   }
   // Keep the twists of the tail legible against the velvet at a distance.
   oval(256,256,192,192,0,'#510a25')
   for(const [x,y,r] of [[99,236,14],[132,310,10],[265,110,12],[355,362,13],[391,308,7]])glint(x,y,r)
   curve('M254 288V414',dark,26)
   curve('M254 288V414',silk,19)
   curve('M251 310V414',flash,5)
   gild('M270 231C272 161 318 109 362 129C389 141 379 159 408 169C377 180 369 149 345 156C322 161 318 189 310 227Z',plume)
   gild('M282 239C303 158 361 138 392 175C407 193 405 206 430 218C396 230 383 196 363 193C340 189 331 218 324 247Z',ruby)
   gild('M302 246C322 182 372 176 391 217C401 237 394 250 421 262C384 277 375 239 358 232Q340 229 365 279Q334 278 318 251Z',plume)
   curve('M301 162Q320 129 351 137 M338 176Q365 155 385 185 M358 206Q379 211 382 230',light,5)
   // Comb, beak and wattle project well beyond the neck.
   gild('M161 139C134 123 135 101 150 101Q162 101 172 114C161 85 180 78 191 89Q198 95 198 107C206 81 233 86 230 105Q228 121 203 136Z',plume)
   curve('M147 110Q151 106 156 110 M178 101Q177 93 183 94 M211 104Q215 97 220 99',flash,4)
   gild('M154 148Q112 148 96 176L151 174Z','#ffb22f',7)
   curve('M110 170L145 162',red,4)
   gild('M147 169C147 184 118 188 130 207C145 226 168 204 171 176Z',ruby,7)
   curve('M143 189Q135 198 139 202',light,4)
   // Rounded moulded breast with a short flared foot above the ribbon.
   gild('M138 156C141 125 177 111 200 126C226 142 212 180 251 200Q282 215 311 200Q325 194 337 203C343 242 314 286 275 302L268 319H238L230 307C188 302 133 278 149 228C154 211 171 198 165 179Q142 177 138 156Z',ruby,9)
   curve('M151 146Q170 119 195 137 M163 226Q147 265 203 284',edge,6)
   curve('M172 193Q192 191 201 171 M183 204Q201 202 211 189 M188 218Q208 216 221 203',silk,5)
   oval(169,152,11,11,0,dark,light,4)
   oval(166,149,3.8,3.8,0,flash)
   // Three swept wing feathers with a raised golden edge.
   curve('M210 249C211 218 236 213 259 222Q291 235 318 215Q312 241 290 246Q302 248 306 245Q292 265 271 263L281 269Q229 294 210 249Z',red,11,'#eb131e')
   curve('M210 249C211 218 236 213 259 222Q291 235 318 215Q312 241 290 246Q302 248 306 245Q292 265 271 263L281 269Q229 294 210 249Z',silk,5)
   curve('M242 238Q261 249 289 243 M237 251Q250 264 271 261',edge,4.5)
   oval(226,235,8,4,-.78,flash)
   glint(176,243,12)
   // Loops, folded tails and knot of the bow.
   for(const d of [-1,1]){
    h.save();h.translate(254,345);h.scale(d,1)
    gild('M0 5Q15 23 38 62L46 44L68 44Q41 29 23 2Z',ruby,6)
    gild('M3 0C43 -38 74 -33 65 4Q60 28 9 10Z',plume,6)
    curve('M12 3Q44 -9 56 1Q53 13 12 3',null,0,red)
    curve('M26 -7Q48 -21 54 -15',light,4)
    h.restore()
   }
   oval(254,348,14,15,0,'#ee1c22',silk,6)
   oval(250,343,5,3,-.67,flash)
  }

  oval(256,458,28,28,0,wine,silk,4)
  h.fillStyle=light;h.font='bold 39px Georgia, serif';h.textAlign='center';h.fillText('1',256,471)
  h.globalCompositeOperation='source-atop'
  for(let i=-512;i<512;i+=4){
   h.beginPath();h.moveTo(i,0);h.lineTo(i+512,512)
   h.lineWidth=1.1;h.strokeStyle='#63201233';h.stroke()
  }
  weave.anisotropy=4;weave.needsUpdate=true
  // Reuse the moving vertices and triangle winding so the stitches follow every fold.
  const embroidery=new T.BufferGeometry(),indices=[],uv=cloth.attributes.uv.clone()
  embroidery.setAttribute('position',cloth.attributes.position)
  embroidery.setAttribute('color',cloth.attributes.color)
  for(let n=0;n<uv.count;n++)uv.setXY(n,.5+(.7-uv.getX(n))*2.1,.5+(uv.getY(n)-.48)*3.11)
  embroidery.setAttribute('uv',uv)
  for(let j=12;j<27;j++)for(let i=50;i<107;i++){
   const a=j*(nx+1)+i,b=a+nx+1
   indices.push(a,b,a+1,b,b+1,a+1)
  }
  embroidery.setIndex(indices)
  const patch=mesh(windowFrame,embroidery,new T.MeshBasicMaterial({
   map:weave,vertexColors:true,transparent:true,side:T.DoubleSide,
   depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2
  }))
  patch.frustumCulled=false;patch.material.forceSinglePass=true
  return patch
 }
 const panels=[]
 cyl(windowFrame,brass,0,2.088,rail,.035,5.32).rotation.z=pi/2
 for(let d of [-1,1]){
  let tip=group(windowFrame,d*2.675,2.088,rail)
  ball(tip,brass,0,0,0,.091).scale.x=1.28
  ring(tip,rope,0,.091,.012).rotation.y=pi/2
  cyl(tip,brass,-d*.185,0,-.104,.026,.26).rotation.x=pi/2
  const cloth=new T.PlaneGeometry(1,1,nx,ny),pos=cloth.attributes.position
  pos.setUsage(T.DynamicDrawUsage);cloth.attributes.normal.setUsage(T.DynamicDrawUsage)
  const colors=new T.BufferAttribute(new Float32Array(pos.count*3),3)
  colors.setUsage(T.DynamicDrawUsage);cloth.setAttribute('color',colors)
  const curtain=mesh(windowFrame,cloth,velvet);curtainMeshes8.push(curtain)
  const rings=[]
  for(let j=0;j<folds;j++){
   const loop=ring(windowFrame,brass,2.088,.093,.014)
   loop.rotation.y=pi/2;loop.position.z=rail;rings.push(loop)
  }
  const knot=group(windowFrame,0,-1.053,.517)
  const braid=group(knot)
  for(let j of [-1,1])wire(braid,Array.from({length:19},(_,i)=>{
   let q=i/18
   return new V(d*(q-.5)*.568,.066-.105*sin(pi*q)+j*.012,.025*sin(q*pi)-.112*(2*q-1)**2)
  }),.016,j===1?rope:brass)
  const tassel=group(knot,0,-.04,.046)
  wire(tassel,[new V(),new V(-d*.025,-.163,.03),new V(-d*.08,-.285,.01)],.019,rope)
  const fringe=group(tassel,-d*.08,-.30,.01)
  ball(fringe,brass,0,0,0,.058)
  cyl(fringe,rope,0,-.19,0,.027,.265,.091)
  for(let y of [-.055,-.083])ring(fringe,brass,y,.044,.009).rotation.x=pi/2
  for(let j=0;j<9;j++){
   let a=j*pi*2/9
   let f=cyl(fringe,j%2?brass:rope,.06*sin(a),-.19,.06*cos(a),.007,.268,.012)
   f.rotation.set(-.209*cos(a),0,.209*sin(a))
  }
  const emblem=d>0?roosterEmblem11(cloth):null
  panels.push({d,cloth,pos,colors,rings,knot,tassel,braid,emblem})
 }
 function smooth(x){x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
 return function poseCurtains8(progress,rightProgress=progress){
  for(let {d,cloth,pos,colors,rings,knot,tassel,braid,emblem} of panels){
   const p=Math.max(0,Math.min(1,d<0?progress:rightProgress)),lift=sin(pi*p)
   if(emblem){
    emblem.material.opacity=smooth((p-.45)/.45)
    emblem.visible=emblem.material.opacity>0
   }
   const gather=1-smooth(p*3.1)
   knot.position.x=d*(2.208+.268*(1-gather))
   braid.scale.x=.18+.82*gather;tassel.rotation.z=d*(.066+.2*sin(2*pi*p)*lift)
   for(let j=0;j<=ny;j++){
    const v=j/ny,tie=Math.exp(-((v-.805)**2)/.024)
    const travel=p-.078*lift*v+.025*lift*sin(v*5+d*.2)
    const drawn=j===0?p:Math.min(1,Math.max(0,travel))
    const width=(1.244-.29*v-.515*tie*gather)*(1-drawn)+(outer+.059)*drawn
    const drift=.016*sin(v*5.7+d*.7)*v+.044*lift*v*sin(v*4+pi*p)
    const depth=smooth((v-.103)/.23)
    for(let i=0;i<=nx;i++){
     let u=i/nx,n=j*(nx+1)+i
     let phase=2*pi*folds*(u+drift*sin(pi*u))+.27*sin(u*6.28*3)*v+.23*sin(12*u+v*5)*lift*v
     let fold=cos(phase)*.85+.15*cos(2*phase+.61)
     const overlap=smooth((u-.92)/.08)*smooth((drawn-.87)/.13)
     const amp=(.040+.063*depth)*(1-.53*tie*gather)*(1-.27*drawn)
     const z=rail+.079*depth+.025*lift*sin(pi*v)+amp*fold*(1-overlap)-d*.046*overlap
     const x=outer-u*width+.014*sin(phase)*sin(pi*u)*(1-.72*tie*gather)
     const y=top+(hem-top)*v+.019*(1+fold)*v**3+.024*lift*v*u+.008*sin(pi*v)*sin(phase)
     pos.setXYZ(n,d*x,y,z)
     const shade=.81+.18*fold-.12*tie*gather-.09*Math.exp(-v*15)
     colors.setXYZ(n,shade,shade,shade)
    }
   }
   for(let i=0;i<rings.length;i++)rings[i].position.x=pos.getX(8+16*i)
   pos.needsUpdate=true;colors.needsUpdate=true
   cloth.computeVertexNormals();cloth.computeBoundingSphere()
  }
 }
})()
poseCurtains8(0)

function brassLantern(p,x,y,z,s){
let a=group(p,x,y,z);a.scale.setScalar(s)
for(let i of [0,.5])box(a,0x443020,0,i,0,.35,.042,.35)
for(let j of [-.144,.144])for(let k of [-.144,.144])box(a,brass,j,.26,k,.021,.52,.021)
cyl(a,0x453123,0,.59,0,.07,.155,.245).rotation.y=.785
cyl(a,iv,0,.14,0,.092,.24)
glow(a,0,.32,0,.052);ring(a,brass,.76,.085,.012)
}
for(let s of [-1,1])brassLantern(windowFrame,s*1.41,-1.745,.775,.78)
function bookArt7(style,side) {
 const k=style,sp=side==='spine',left=side==='left',inside=left||side==='right',front=side==='front',
 W=sp?200:720,X=W/2,ink='#37231d',paper='#f7e9c9',base='#'+bookPalette7[k].toString(16).padStart(6,'0'),
 title=bookTitles7[k],{g,c,t}=surface(W*.8,800),pi=Math.PI,tau=2*pi
 let seed=1271+12387*k+side.charCodeAt(0)
 const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 g.scale(.8,.8);g.lineCap=g.lineJoin='round'
 function grad(a,b,x,y,...colors){let l=g.createLinearGradient(a,b,x,y);colors.forEach((v,i)=>l.addColorStop(i/(colors.length-1),v));return l}
 function rect(x,y,w,h,col){g.fillStyle=col;g.fillRect(x,y,w,h)}
 function line(x,y,a,b,col,l=2){g.strokeStyle=col;g.lineWidth=l;g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.stroke()}
 function dot(x,y,a,col){g.fillStyle=col;g.beginPath();g.arc(x,y,a,0,tau);g.fill()}
 function ring(x,y,a,col,w=2){g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.arc(x,y,a,0,tau);g.stroke()}
 function halo(x,y,a,col){let gr=g.createRadialGradient(x,y,0,x,y,a);gr.addColorStop(0,col);gr.addColorStop(1,'#ffb94200');dot(x,y,a,gr)}
 function polygon(points,col){g.beginPath();for(let i=0;i<points.length;i+=2)g.lineTo(points[i],points[i+1]);g.closePath();g.fillStyle=col;g.fill()}
 function spark(x,y,a,col,n=4){let p=[];for(let i=0;i<n*2;i++){let b=i*pi/n,s=i%2?a*(n===5?.45:.29):a;p.push(x+Math.sin(b)*s,y-Math.cos(b)*s)}polygon(p,col)}
 function around(x,y,d,f){g.save();g.translate(x,y);g.rotate(d);f();g.restore()}
 function text(str,x,y,size,color,limit,italic=false){g.font=(italic?'italic ':'')+'bold '+size+'px Georgia, "Times New Roman", serif';g.fillStyle=color;g.textAlign='center';g.textBaseline='middle';g.fillText(str,x,y,limit)}
 function flake(x,y,a,col){
  for(let i=0;i<6;i++)around(x,y,i*pi/3,()=>{
   line(0,0,0,-a,col,a*.048)
   for(let u of [-1,1])for(let f of [.48,.72])line(0,-a*f,u*a*.17,-a*(f+.18),col,a*.038)
   dot(0,-a,a*.046,col)
  })
  spark(x,y,a*.42,col,6)
 }
 function sprig(x,y,a,rot,col,berry){
  around(x,y,rot,()=>{
   line(0,0,0,-a,col,a*.018)
   for(let d of [-1,1])for(let j=0;j<6;j++){
    let b=(.08+.132*j)*a
    g.fillStyle=col;g.beginPath();g.moveTo(0,-b)
    g.quadraticCurveTo(d*a*.175,-b-a*.03,d*a*.202,-b-a*.22)
    g.quadraticCurveTo(d*a*.064,-b-a*.207,0,-b);g.fill()
    if(j==1||j==4)dot(d*a*.221,-b-a*.056,a*.046,berry)
   }
  })
 }
 function emblem(x,y,scale,col){
  spark(x,y,scale*.113,col)
  for(let d of [-1,1]){
   line(x+scale*d*.21,y,x+scale*d,y,col,2.4)
   for(let j=0;j<3;j++)dot(x+scale*d*(.78+j*.105),y,scale*(.028-.006*j),col)
   around(x+d*scale*.15,y,0,()=>{g.scale(d,1);g.strokeStyle=col;g.lineWidth=2.2;g.beginPath();g.moveTo(0,0);g.bezierCurveTo(.25*scale,-.012*scale,.35*scale,-.21*scale,.48*scale,-.112*scale);g.bezierCurveTo(.55*scale,-.049*scale,.43*scale,.06*scale,.39*scale,-.034*scale);g.stroke()})
  }
 }
 function frame(m,col,size){g.lineWidth=size;g.strokeStyle=col;g.strokeRect(m,m,W-2*m,1000-2*m)}
 const gold=grad(60,0,520,960,'#cca04e','#ffedb2','#dba448','#fff0ad','#b87527','#fbe59b'), bronze='#97662d'
 function corners(m,col){
  for(let i=0;i<4;i++)around(i%2?W-m:m,i>=2?1000-m:m,0,()=>{
   g.scale(i%2?-1:1,i>=2?-1:1)
   sprig(14,14,86,pi*.75,col,col)
   line(4,4,125,4,col,2);line(4,4,4,125,col,2)
   for(let j of [0,1]){spark(15+j*82,97-j*82,9,col);dot(15+j*109,124-j*109,3,col)}
  })
 }
 function pine(x,y,h,col,frost,lit=false){
  around(x,y,0,()=>{
   g.scale(h,h);rect(-.021,-.11,.042,.11,'#443531')
   for(let j=8;j>=0;j--){
    let w=.038+.026*j,b=-.8+j*.093
    polygon([0,b-.204,-w,b,-w*.53,b-.016,-w*.69,b+.028,0,b,w*.76,b+.026,w*.54,b-.013,w,b],col)
    if(frost)for(let i=-1;i<=1;i++){
     let u=i*w*.68
     polygon([u,b-.093,u-w*.31,b-.012,u-w*.06,b-.034,u,b-.017,u+w*.31,b-.009],frost)
    }
    if(lit){
     let n=2+j
     for(let q=0;q<n;q++){
      let u=(q/(n-1)-.5)*w*1.8,v=b-.02-.03*Math.cos(u*22+j)
      let color=['#f6c552','#bd212e','#ffe9b5','#dc6433'][Math.floor(r()*4)]
      if(q%2)halo(u,v,.052,'#ffca50c7')
      dot(u,v,q%2?.008:.017,color);dot(u-.003,v-.004,.004,'#fffada')
     }
    }
   }
   if(lit){halo(0,-1,.2,'#ffdb68cf');spark(0,-1,.077,'#ffdf76',5)}
  })
 }
 function cottage(x,y,s){
  around(x,y,0,()=>{
   g.scale(s,s)
   rect(-108,-115,216,122,'#923e27')
   for(let j=0;j<10;j++)line(-107,-116+13*j,105,-116+13*j,'#632e25',3)
   rect(56,-197,28,69,'#8e422d');rect(50,-203,40,13,'#fff5dc')
   for(let j=0;j<18;j++)dot(70+Math.sin(j*.29)*17,-215-j*6,7+j*1.3,'#eee4d024')
   polygon([-130,-95,0,-216,130,-95],'#5d2923')
   polygon([-145,-101,-5,-237,10,-234,142,-102,125,-92,0,-202,-124,-92],'#fffae8')
   for(let i=-1;i<=1;i++){
    let u=i*65,v=i?-60:-135
    halo(u,v,77,'#ffa237de');rect(u-20,v-27,40,54,'#401f18');rect(u-16,v-23,32,46,'#ffda63')
    line(u,v-23,u,v+23,'#934126',3);line(u-16,v,u+16,v,'#934126',3);line(u-23,v+28,u+23,v+28,'#fff8d8',7)
   }
   rect(-17,-72,34,72,'#3a251d');dot(9,-36,3,'#ffcf68')
  })
 }
 function picture(){
  let sky=['#507895','#19504b','#162348','#543154','#3d2251','#104139'][k]
  let ice=['#d1e4ee','#b4d7cc','#9fbedb','#fed7b2','#c6b7d7','#dde0b5'][k]
  rect(0,0,720,1000,grad(0,76,0,750,sky,sky,ice))
  let mx=[227,502,456,155,492,155][k],my=[300,238,310,241,222,247][k]
  halo(mx,my,245,'#fff3b371')
  for(let j=0;j<125;j++){
   let x=r()*720,y=r()*550
   if(Math.hypot(x-mx,y-my)>130)spark(x,y,r()**5*10+1,'#fff3c6')
  }
  if(k===4){
   for(let [x,y,a] of [[226,348,40],[386,408,19],[507,218,24],[155,202,15]]){
    polygon([x-6,y-6,x+275,y-195,x+6,y+6],grad(x,y,x+240,y-170,'#fff4bf','#fff6c000'))
    halo(x,y,92,'#ffca75b7');spark(x,y,a,'#fff5bb',5)
   }
  }else{
   dot(mx,my,k===2?110:57,'#fff1c1')
   if(k===2)dot(mx-32,my-27,98,'#1d2b50')
  }
  if(k===0)flake(455,227,83,'#fff8d9')
  for(let j=0;j<3;j++)for(let i=0;i<8;i++){
   let x=i*122-120,y=390+j*95+r()*124
   polygon([x-238,780,x,y,x+255,780],['#93aabd','#71929c','#426578'][j])
   polygon([x-75,y+(780-y)*.315,x,y,x+77,y+(780-y)*.302,x+20,y+48,x-17,y+67,x-15,y+41],'#e7eef0')
  }
  for(let j=0;j<38;j++)pine(j*21,650+19*Math.sin(j),90+r()*119,'#234855','#a4b9bc')
  rect(0,647,720,353,grad(0,647,0,916,ice,'#fff9e6'))
  for(let j=0;j<4;j++){g.fillStyle=['#e9eee5','#bcced4','#f8f2de','#d4e0e6'][j];g.beginPath();g.ellipse(j%2?580:142,715+j*59,630,74,j%2?-.097:.099,0,tau);g.fill()}
  if(k!==5){
   let cx=k===3?340:k===1?413:319
   g.beginPath();g.moveTo(cx,663);g.bezierCurveTo(612,736,29,812,280,980);g.lineTo(506,980);g.bezierCurveTo(61,822,685,752,cx,663);g.fillStyle='#ffebcb';g.fill()
   if(k===0||k===3||k===2)cottage(cx,676,k===3?1.38:k===2?.66:.92)
  }
  for(let j=0;j<4;j++){
   let h=[335,505,227,307][j]*(k===1?1.36:k===5?.52:k===3?.79:1)
   pine([114,567,505,165][j],738+j*25,h,j%2?'#0c353b':'#1c4d4b','#d9e7e4')
  }
  if(k===5)pine(357,823,551,'#105444','#428468',true)
  else if(k===1)pine(272,854,393,'#143c40','#f8f4e5')
  for(let i=0;i<205;i++)dot(r()*720,r()*898,k===0?2+5*r():.5+2*r(),'#fffcf0ae')
 }
 rect(0,0,W,1000,inside?paper:base)
 if(inside){
  for(let i=0;i<18000;i++)rect(r()*W,r()*1000,r()*4,1+r(),'#8f5d2411')
  frame(30,bronze,2);frame(39,bronze,1.5)
  if(left){
   g.save();g.beginPath();g.rect(57,57,606,886);g.clip();picture();g.restore()
   frame(53,bronze,5);frame(64,gold,2);corners(69,gold)
  }else{
   corners(48,bronze)
   if(k===2&&seal8()){
    for(let i=0;i<32;i++){
     let a=tau*i/32
     dot(X+96*cos(a),174+96*sin(a),6,'#ac7431')
    }
    dot(X,174,90,'#233c60');ring(X,174,87,'#cc9e54',7)
    dot(X-7,174,56,'#ffe19a');dot(X+17,157,49,'#233c60')
    spark(X+38,184,20,'#fff2bb');spark(X+11,150,9,'#ffeb98')
   }else flake(X,177,67,bronze)
   emblem(X,289,139,bronze)
   const lines=[
    ['На варежку','села снежинка.','Побудь со мной','ещё чуть-чуть!'],
    ['Тише, тише…','Под сосной','снится зайцу','луг цветной.'],
    ['Месяц с неба','свесил рожки.','Спят в сугробах','все дорожки.'],
    ['В окне горит','янтарный свет.','А дома — чай','и тёплый плед.'],
    ['Пока звезда','летит с небес,','я загадаю','сто чудес!'],
    ['На каждой ветке','огонёк.','Как будто лес','звезду зажёг!']
   ][k]
   lines.forEach((s,i)=>text(s,X,370+i*86,65,ink,561))
   emblem(X,720,139,bronze)
   for(let d of [-1,1])sprig(X,840,123,d*1.14,'#375844','#942e29')
   dot(X,840,13,'#962f28');dot(X-4,836,3,'#ffb771')
  }
  rect(0,0,W,1000,grad(left?W:0,0,left?W-100:100,0,'#2a130993','#60370e27','#af6e0c00'))
 }else{
  rect(0,0,W,1000,grad(0,0,W,0,'#0008','#fff1','#0000','#0003','#0008'))
  for(let i=0;i<(sp?7800:28000);i++)rect(r()*W,r()*1000,1+r()*3,r()*3,r()<.5?'#ffdeae16':'#12060323')
  if(sp){
   frame(13,gold,3)
   for(let y of [59,195,805,941]){
    rect(0,y-9,W,21,grad(0,y-9,0,y+12,'#0008','#ffedac77','#0009'))
    line(10,y,190,y,gold,4)
   }
   flake(100,876,43,gold)
   text(['I','II','III','IV','V','VI'][k],100,126,82,'#ffecb8',149)
   around(100,500,pi/2,()=>text(title,0,0,71,'#ffe9a7',531))
  }else{
   frame(23,'#13090399',11);frame(29,gold,5);frame(44,gold,2);corners(53,gold)
   const y=front?561:500,a=front?190:136
   dot(X,y,a,'#180b145d');ring(X,y,a+7,gold,6);ring(X,y,a-5,gold,2)
   for(let i=0;i<72;i++){
    let u=tau*i/72
    around(X,y,u,()=>{
     let l=i%6===0?36:i%3===0?18:8
     line(0,-a-19,0,-a-19-l,gold,3)
     if(i%6===0)spark(0,-a-64,9,gold)
    })
   }
   if(front){
    text(title,X,192,87,'#200c0c',562);text(title,X,188,87,'#ffe6a3',562)
    emblem(X,279,165,gold);emblem(X,879,134,gold)
   }else{emblem(X,197,135,gold);emblem(X,803,135,gold)}
   if(!front||k===0)flake(X,y,a*.72,gold)
   else if(k===2){
    g.beginPath();g.arc(X,y,118,-1.47,1.66);g.bezierCurveTo(552,y+23,465,y-83,X+11,y-118);g.fillStyle=gold;g.fill()
    spark(X-56,y,62,gold,5)
   }else if(k===4){
    for(let i=0;i<8;i++)around(X,y,i*pi/4,()=>spark(0,-133,19,gold))
    spark(X,y,110,gold,8)
   }else if(k===3)cottage(X,y+109,.9)
   else{
    if(k===1)for(let d of [-1,1])pine(X+d*85,y+87,162,gold,'#e2af50')
    pine(X,y+119,244,'#22453a',gold,k===5)
    spark(X,y-125,28,gold,5)
   }
   for(let d of [-1,1])sprig(X+d*(a+57),y+105,168,d*.14,gold,gold)
  }
 }
 t.needsUpdate=true
 return t
}

const bookTitles7=['Первый снег','Зимний лес','Лунная ночь','Тёплый дом','Звездопад','Чудо ёлки']
const bookPalette7=[0x7d2031,0x12514a,0x223d66,0x794025,0x432647,0x24583a]
const bookItems7=[],shelfFrames7=[],spines7=bookTitles7.map((_,k)=>{
 const t=bookArt7(k,'spine');t.anisotropy=4
 return new T.MeshPhongMaterial({map:t,specular:0x493218,shininess:22,emissiveMap:t,emissive:0xfff0cc,emissiveIntensity:.39})
})
const cloth7=bookPalette7.map(color=>new T.MeshPhongMaterial({color,specular:0x331d13,shininess:17}))
const spinePanel7=new T.PlaneGeometry(1,1)
let reading7=null
for(let side of [-1,1]){
 const b=group(walls[side+1],0,0,.26)
 for(let x of [-1.52,1.52])shelfFrames7.push(box(b,timber,x,1.97,.086,.092,3.94,.39))
 shelfFrames7.push(box(b,timber,0,2.59,-.094,3,2.86,.035))
 for(let j=0;j<5;j++){
  const y=1.27+.68*j
  shelfFrames7.push(box(b,timber,0,y,.09,3.18,.088,.46))
  box(b,brass,0,y,.322,3.18,.017,.024)
  if(j===4)break
  let x=-1.426
  for(let k=0;k<19&&x<1.285;k++){
   let pitch=.129+rand()*.067,h=.413+rand()*.154
   let style=(k+2*j+(side===1?2:0)+Math.floor(k/6)*2)%6
   if(rand()>.84)h-=.054
   const w=Math.min(pitch-.009,1.455-x),d=.72*h,front=.274+.024*cos(j*22+k*36)
   const m=group(b,x+w/2,y+.045+h*.5,front-d/2)
   m.userData={book:style,w,h,d,side}
   box(m,cloth7[style],0,0,0,w,h,d)
   mesh(m,spinePanel7,spines7[style],0,0,d*.5+.0009).scale.set(w,h,1)
   bookItems7.push(m)
   x+=pitch
  }
 }
 for(let i of [-1,1])brassLantern(b,i*1.2,4.045,.18,1)
}

for(let i=0;i<36;i++){let b=mesh(windowFrame,sprig,leaves,-1.9+i*.11,1.92,.53)
b.rotation.z=(i%2?.82:-.82)+pi;b.scale.set(.32,.43+rand()*.28,.36)
if(i%3==0)ball(windowFrame,i%2?brass:orbMat,b.position.x,1.68,.63,.061)}
for(let i=0;i<5;i++){let row=group(fp,-1.02+i*.5,.04,1.3);shadow(row,0,.017,.31,1.58,2.6)}
for(let x of [-1.44,1.4])brassLantern(fp,x,.315,1.284,.76)

const rack8=group(back,6.42,0,-.65),logs8=[]
{
 rack8.rotation.y=-.922
 shadow(rack8,0,.009,0,1.93,1.65)
 const iron=new T.MeshPhongMaterial({color:0x242126,specular:0x796354,shininess:27})
 // Batch the wrought iron and brass separately. The logs stay detachable.
 const parts=[[],[]]
 function forge(g,metal=0){parts[metal].push(g)}
 function rod(points,r=.023){
  forge(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new V(...p))),Math.max(4,points.length*3),r,8))
 }
 function bead(x,y,z,r,h=r){forge(new T.SphereGeometry(r,12,8).scale(1,h/r,1).translate(x,y,z),1)}
 for(const z of [-.34,.34]){
  rod([[-.535,.78,z],[-.508,.407,z],[-.47,.312,z],[-.37,.282,z],[0,.275,z],[.37,.282,z],[.47,.312,z],[.508,.407,z],[.535,.78,z]],.031)
  for(const s of [-1,1]){
   const x=.265*s,f=z>0?.403:-.38
   rod([[x,.032,f],[x*.86,.096,z],[x*.91,.184,z],[.36*s,.278,z]],.03)
   forge(new T.CylinderGeometry(.039,.058,.035,16).translate(x,.018,f))
   bead(x,.04,f,.044,.014)
   const tip=[[.535,.78],[.558,.873],[.529,.945],[.463,.963],[.416,.922],[.426,.875],[.459,.865]]
   rod(tip.map(([a,b])=>[a*s,b,z]),.021)
   bead(.459*s,.866,z,.029)
   for(const y of [.365,.732,.764])bead((y<.4?.5:.534)*s,y,z,.037,.016)
   rod([[.32*s,.257,z],[.178*s,.202,z],[.08*s,.134,z],[.026*s,.15,z],[.032*s,.194,z],[.068*s,.203,z]],.015)
   bead(.068*s,.203,z,.019)
  }
  bead(0,.271,z,.04,.034)
 }
 for(const s of [-1,1]){
  rod([[s*.53,.718,-.36],[s*.54,.76,0],[s*.53,.718,.36]],.024)
  rod([[s*.36,.278,-.34],[s*.36,.278,.34]],.023)
  for(const d of [-1,1]){
   rod([[s*.51,.408,d*.34],[s*.521,.467,d*.184],[s*.536,.605,d*.047],[s*.537,.689,d*.1],[s*.538,.661,d*.175],[s*.538,.605,d*.163]],.015)
   bead(s*.538,.605,d*.163,.025)
  }
 }
 parts.forEach((list,i)=>{
  const pos=[],norm=[],idx=[]
  for(const g of list){
   const start=pos.length/3
   pos.push(...g.attributes.position.array);norm.push(...g.attributes.normal.array)
   for(const n of g.index.array)idx.push(start+n)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('normal',new T.Float32BufferAttribute(norm,3))
  geo.setIndex(idx);mesh(rack8,geo,i?brass:iron)
 })
 // Cross sections with eccentric growth rings, saw marks, and radial checks.
 let state=917
 const noise=()=> (state=state*48271%2147483647)/2147483647
 const cuts=[0,1,2].map(n=>{
  const {g,t}=surface(256,256)
  g.fillStyle='#42251a';g.fillRect(0,0,256,256)
  const wash=g.createRadialGradient(122,130,9,128,128,120)
  wash.addColorStop(0,['#c88850','#d59959','#b77346'][n])
  wash.addColorStop(.71,'#e1ac6c');wash.addColorStop(.86,'#f3ca8e');wash.addColorStop(1,'#b67c4e')
  g.fillStyle=wash;g.beginPath();g.arc(128,128,119,0,2*pi);g.fill()
  g.save();g.clip()
  for(let r=3;r<146;r+=3+noise()*4){
   g.beginPath()
   for(let q=0;q<=96;q++){
    const a=pi*q/48,d=r*(1+.029*cos(3*a+n)+.02*sin(7*a+r*.023)+.007*cos(11*a+n))+.54*noise()
    g.lineTo(117+8*n+d*cos(a),137-9*n+.971*d*sin(a))
   }
   g.closePath();g.strokeStyle='rgba(100,50,24,'+(.18+.29*noise())+')';g.lineWidth=.73+noise()*1.1;g.stroke()
  }
  for(let k=0;k<730;k++){
   g.fillStyle=k%2?'#68321519':'#fff0cc29';g.fillRect(noise()*256,noise()*256,4+noise()*70,.4+noise())
  }
  for(let k=0;k<7;k++){
   g.save();g.translate(128,128);g.rotate(k*.9+noise()*.66)
   g.fillStyle='#532b19';g.beginPath();g.moveTo(122,-2);g.lineTo(99,-1)
   g.lineTo(91,-4);g.lineTo(k%3?76+noise()*12:26+noise()*33,-1)
   g.lineTo(91,-2);g.lineTo(99,1);g.lineTo(122,2);g.fill();g.restore()
  }
  g.restore();t.anisotropy=4
  return new T.MeshPhongMaterial({map:t,specular:0x130c07,shininess:9})
 })
 const bark=new T.MeshPhongMaterial({map:barkMap,bumpMap:barkMap,bumpScale:.024,specular:0x160f0a,shininess:9})
 for(let row=0;row<3;row++)for(let j=0;j<4-row;j++){
  const n=logs8.length,x=(j-(3-row)*.5)*.243
  const p=group(rack8,x+.009*sin(n*3),[.431,.646,.865][row]+.005*cos(n*4),.072*sin(5*n+.47)+(n===3||n===6?.045:0))
  p.rotation.set(0,-pi/2+.033*cos(n*5),.024*sin(n*4),'YZX');logs8.push(p)
  const len=.936+.082*noise(),radius=.119+.011*noise()
  const geo=new T.CylinderGeometry(radius*.97,radius*1.03,len,28,6)
  const v=geo.attributes.position,uv=geo.attributes.uv,sideCount=geo.groups[0].count
  const offset=noise(),phase=noise()*pi*2
  for(let i=0;i<v.count;i++){
   const a=Math.atan2(v.getZ(i),v.getX(i)),u=v.getY(i)/len
   const rough=1+.033*sin(3*a+phase+u)+.024*cos(5*a+phase)+.013*sin(12*a+2*u+n)+.014*cos(14*a+n)
   const bend=.014*(1-4*u*u)
   v.setXYZ(i,v.getX(i)*rough+bend*cos(phase),v.getY(i)+.053*v.getX(i)*sin(n+u),v.getZ(i)*rough+bend*sin(phase))
   if(i<29*7)uv.setXY(i,uv.getX(i)+offset,.99*uv.getY(i)+.32*n)
  }
  geo.rotateZ(-pi/2);geo.computeVertexNormals()
  const ends=geo.clone()
  geo.clearGroups();geo.setDrawRange(0,sideCount)
  ends.clearGroups();ends.setDrawRange(sideCount,ends.index.count-sideCount)
  mesh(p,geo,bark);mesh(p,ends,cuts[n%3])
 }
}

const annex10=group(room)
const annexFloor10=mesh(annex10,new T.PlaneGeometry(8,7),ground.material,-11.5,-.0008,3.1)
annexFloor10.rotation.x=-pi/2
const slidingShelf10=bookItems7.find(item=>item.userData.side===-1).parent
function poseShelf10(t){
 const pull=Math.max(0,Math.min(1,t/.17))
 // The plinth clears the wall mouldings before the bookcase starts to slide.
 const s=Math.max(0,Math.min(1,(t-.15)/.85))
 const slide=s<.1?s*s*5:s-.05
 slidingShelf10.position.set(-3.29*slide/.95,0,.26+.23*pull*pull*(3-2*pull))
 slidingShelf10.updateMatrixWorld(true)
}
{
 const floorUV=annexFloor10.geometry.attributes.uv
 for(let i=0;i<floorUV.count;i++){
  floorUV.setXY(i,(-7.95+8*floorUV.getX(i))/15.1,(2.595+7*floorUV.getY(i))/12.25)
 }
 const walnut=new T.MeshPhongMaterial({color:0x492317,shininess:12,specular:0x1b110d})
 const enamel=new T.MeshPhongMaterial({color:0x1b5045,shininess:27,specular:0x58432a})
 const aureole=new T.MeshBasicMaterial({map:fade,transparent:true,opacity:.61,blending:T.AdditiveBlending,depthWrite:false,color:0xff9f37})
 // Merge static parts in the local space of each moving or hideable parent.
 const batches=new Map()
 function piece(parent,mat,geo){
  if(!batches.has(parent))batches.set(parent,new Map())
  const byMaterial=batches.get(parent)
  if(!byMaterial.has(mat))byMaterial.set(mat,{v:[],n:[],uv:[],ix:[]})
  const b=byMaterial.get(mat),a=geo.attributes,offset=b.v.length/3
  for(const x of a.position.array)b.v.push(x)
  for(const x of a.normal.array)b.n.push(x)
  for(const x of a.uv.array)b.uv.push(x)
  for(const i of geo.index.array)b.ix.push(i+offset)
 }
 function block(parent,mat,x,y,z,w,h,d){
  piece(parent,mat,new T.BoxGeometry(w,h,d).translate(x,y,z))
 }
 function turning(parent,mat,x,y,z,r,h,rb=r,axis=0){
  const geom=new T.CylinderGeometry(r,rb,h,24)
  if(axis)geom.rotateX(axis)
  piece(parent,mat,geom.translate(x,y,z))
 }
 const jamb=1.225
 // Wall coordinates use local +z into the room and local x along the wall.
 function wall(parent,x,z,yaw,w,opening,lining,trimEnd){
  const place=(mat,geo)=>piece(parent,mat,geo.rotateY(yaw).translate(x,0,z))
  function rail(mat,c,y,d,len,h,depth){
   place(mat,new T.BoxGeometry(len,h,depth).translate(c,y,d))
  }
  function papered(c,y,len,height){
   const geo=new T.BoxGeometry(len,height,.16),a=geo.attributes
   // Keep the wallpaper continuous around and above the doorway.
   for(let j=0;j<a.uv.count;j++){
    a.uv.setXY(j,.5+(a.position.getX(j)+c)/12.2,(a.position.getY(j)+y+.065)/6.55)
   }
   place(wallpaper,geo.translate(c,y,0))
  }
  if(!lining){
   if(opening){
    for(let d of [-1,1])papered(d*(w/2+jamb)/2,3.21,w/2-jamb,6.55)
    papered(0,5.1425,jamb*2,2.685)
   }else papered(0,3.21,w,6.55)
  }
  const span=w/2-(trimEnd||0)
  function panelling(start,end){
   const count=Math.max(1,Math.round((end-start)/1.2)),step=(end-start)/count
   for(let j=0;j<count;j++){
    const c=start+(j+.5)*step
    rail(timber,c,.85,.11,step-.014,1.7,.16)
    rail(walnut,c,.85,.19,step-.16,1.36,.06)
    rail(timber,c,.85,.22,step-.23,1.28,.05)
   }
   for(let [y,h,r,m] of [[.105,.21,.34,timber],[.24,.043,.33,walnut],[1.61,.12,.32,walnut],[1.7,.052,.39,brass],[1.77,.094,.36,timber]]){
    rail(m,(start+end)/2,y,.09,end-start,h,r)
   }
  }
  if(opening){
   const cut=lining?1.435:1.635
   panelling(-span,-cut);panelling(cut,span)
   for(let d of [-1,1]){
    // Recessed casing fits in the narrow gap behind the closed bookcase.
    rail(timber,d*(jamb+cut)/2,1.9,.081,cut-jamb,3.8,.034)
    rail(walnut,d*1.323,1.9,.105,.196,3.8,.02)
    rail(brass,d*1.265,1.9,.116,.018,3.8,.006)
    rail(timber,d*1.383,1.9,.115,.065,3.8,.009)
    if(!lining)rail(timber,d*1.232,1.9,0,.014,3.8,.164)
   }
   rail(walnut,0,3.902,.096,2.838,.204,.039)
   rail(brass,0,3.84,.117,2.53,.018,.006)
   rail(timber,0,3.965,.115,2.89,.051,.009)
   if(!lining)rail(timber,0,3.807,0,2.45,.014,.164)
  }else panelling(-span,span)
  for(let [y,h,r,m] of [[5.95,.35,.13,walnut],[5.83,.07,.29,brass],[6.02,.16,.34,timber],[6.17,.23,.5,timber]]){
   rail(m,0,y,.09,2*span,h,r)
  }
  const bulbs=Math.round(w*(parent===annex10?3.5:5)),path=[]
  for(let i=0;i<=bulbs;i++){
   const a=(i/bulbs-.5)*(w-.72),b=5.56-.41*cos(a*pi/2)
   path.push(new V(a,b,.36))
   place(light,new T.SphereGeometry(.044,7,5).translate(a,b-.04,.36))
   place(aureole,new T.PlaneGeometry(.46,.46).translate(a,b-.04,.415))
  }
  place(walnut,new T.TubeGeometry(new T.CatmullRomCurve3(path),bulbs*2,.013,4))
 }
 wall(walls[0],0,0,0,12.2,true,false,0)
 wall(annex10,-15.5,3.1,pi/2,7,false,false,0)
 wall(annex10,-11.5,-.4,0,8,false,false,.09)
 wall(annex10,-11.5,6.6,pi,8,false,false,.09)
 wall(annex10,-7.5,3.1,-pi/2,7,true,true,0)
 // A brass-edged oak threshold covers the joint between the two plank floors.
 block(walls[0],timber,0,.005,0,2.45,.012,.29)
 for(let d of [-1,1])block(walls[0],brass,0,.012,d*.116,2.45,.003,.014)
 // Solid bottom cabinet, with two recessed doors, pulls and a continuous kickboard.
 const cabinet=slidingShelf10
 block(cabinet,timber,0,.613,.052,2.98,1.226,.32)
 block(cabinet,walnut,0,.07,.091,3.16,.14,.423)
 block(cabinet,timber,0,.163,.104,3.18,.065,.445)
 block(cabinet,brass,0,.195,.319,3.15,.016,.018)
 for(let d of [-1,1]){
  const x=d*.734
  block(cabinet,walnut,x,.71,.227,1.449,.986,.056)
  block(cabinet,timber,x,.71,.26,1.37,.91,.048)
  block(cabinet,brass,x,.71,.287,1.202,.744,.009)
  block(cabinet,walnut,x,.71,.294,1.172,.712,.011)
  block(cabinet,timber,x,.71,.298,1.125,.665,.027)
  turning(cabinet,brass,d*.157,.795,.32,.062,.025,.062,pi/2)
  turning(cabinet,brass,d*.157,.795,.351,.024,.056,.024,pi/2)
  piece(cabinet,brass,new T.SphereGeometry(.052,12,8).translate(d*.157,.795,.387))
 }
 // The annex uses the same ceiling height, beams, brass trim and enamel shade.
 block(annex10,walnut,-11.5,6.42,3.1,8,.22,7)
 for(let z of [.77,3.1,5.43])block(annex10,timber,-11.5,6.18,z,7.79,.34,.23)
 for(let x of [-14.04,-11.5,-8.96])block(annex10,timber,x,6.23,3.1,.135,.18,6.78)
 const pendant=(material,y,r,h,rb)=>turning(annex10,material,-11.5,y,3.1,r,h,rb)
 pendant(walnut,5.99,.48,.07,.42)
 pendant(brass,5.938,.39,.045,.36)
 pendant(walnut,5.405,.027,1.06)
 pendant(brass,4.9,.109,.133,.123)
 pendant(enamel,4.574,.178,.548,.657)
 pendant(brass,4.282,.67,.044)
 pendant(light,4.25,.619,.026)
 piece(annex10,aureole,new T.PlaneGeometry(2.24,2.24).rotateX(pi/2).translate(-11.5,4.223,3.1))
 for(const [parent,materials] of batches){
  for(const [mat,b] of materials){
   const geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.Float32BufferAttribute(b.v,3))
   geo.setAttribute('normal',new T.Float32BufferAttribute(b.n,3))
   geo.setAttribute('uv',new T.Float32BufferAttribute(b.uv,2))
   geo.setIndex(b.ix)
   const part=mesh(parent,geo,mat)
   if(parent===cabinet)shelfFrames7.push(part)
  }
 }
}
poseShelf10(0)

// Fixed to the wall, so the switch and its reflection stay put as the library moves.
const door10={key:'winter-passage-v1',open:false,opening:null,dark:false,fade:0,from:0,time:0}
try{door10.open=quest8.bits===15&&localStorage.getItem(door10.key)==='1'}catch{}
const switch10=group(walls[0],2.56,2.25,.148),lever10=group(switch10,0,-.045,.139)
const sealWall10=group(walls[0],2.56,3.32,.132)
const sealGlow10=new T.MeshBasicMaterial({map:fade,transparent:true,blending:T.AdditiveBlending,depthWrite:false,color:0x9beaff})
const knobGlow10=new T.MeshBasicMaterial({color:0xffe6a3})
const overhead10=room.children.filter(o=>o.isPointLight&&o!==windowLight8).map(o=>[o,o.intensity])
const bulb10=light.clone(),halos10=[]
ceiling.traverse(o=>{if(o.isSprite)halos10.push(o);if(o.material===light)o.material=bulb10})
const innerLamp10=add(room,new T.PointLight(0xffc583,0,6.45),-11.5,4.11,3.1)
const nightTint10=new T.Color(0x759cde),dayTint10=ambient.color.clone(),sunTint10=sunny.color.clone()
const nightGround10=new T.Color(0x766c94),dayGround10=ambient.groundColor.clone()
const sight10=box(walls[0],0x102124,0,1.9,-.08,2.54,3.94,.04)
{
 const brass10=new T.MeshPhongMaterial({color:0xbf7a35,specular:0xfee8ba,shininess:27,emissive:0x472309})
 const enamel=new T.MeshPhongMaterial({color:0x12514c,specular:0x79a597,shininess:55})
 const ivory=new T.MeshPhongMaterial({color:0xf9dda2,specular:0xffeed9,emissive:0x644122,shininess:22})
 // A gilt enamel switch with a porcelain handle, a lamp icon and a lit locator.
 box(switch10,timber,0,0,-.02,.68,.86,.10)
 box(switch10,brass10,0,0,.033,.638,.806,.035)
 box(switch10,enamel,0,0,.057,.579,.747,.023)
 const s=surface(360,468),g=s.g
 g.strokeStyle=g.fillStyle='#ffe2a2';g.lineCap=g.lineJoin='round'
 g.strokeRect(10,10,340,448)
 g.lineWidth=7
 g.beginPath();g.arc(180,82,30,2.26,7.16);g.lineTo(193,121);g.lineTo(167,121);g.closePath();g.stroke()
 g.fillRect(169,130,22,6)
 for(let i=0;i<7;i++){
  const a=pi*(i-3)/5
  g.beginPath();g.moveTo(180+sin(a)*43,82-cos(a)*43);g.lineTo(180+sin(a)*57,82-cos(a)*57);g.stroke()
 }
 g.textAlign='center';g.font='bold 45px Georgia, serif';g.fillText('С В Е Т',180,421)
 for(let x of [37,323])for(let y of [37,431]){
  g.fillStyle='#e7b66c';g.beginPath();g.arc(x,y,10,0,2*pi);g.fill()
  g.strokeStyle='#98683b';g.lineWidth=3;g.beginPath();g.moveTo(x-6,y+6);g.lineTo(x+6,y-6);g.stroke()
 }
 s.t.anisotropy=4
 mesh(switch10,new T.PlaneGeometry(.569,.74),new T.MeshBasicMaterial({map:s.t,transparent:true,depthWrite:false}),0,0,.070)
 for(let [r,d,z,m] of [[.155,.044,.086,brass10],[.126,.04,.119,enamel],[.101,.049,.143,ivory]]){
  cyl(switch10,m,0,-.045,z,r,d).rotation.x=pi/2
 }
 ball(switch10,brass10,0,-.045,.158,.085)
 cyl(lever10,brass10,0,.127,0,.037,.24,.046)
 cyl(lever10,ivory,0,.249,0,.07,.155,.056)
 cyl(lever10,brass10,0,.327,0,.073,.021)
 ball(lever10,knobGlow10,0,.333,0,.061).scale.y=.38
 // Reproduce the two stars, crescent and 32 dots of the blue seal in volume III.
 const disk=surface(512,512),c=disk.g
 c.translate(256,256);c.scale(2.28,2.28)
 const dot=(x,y,r,f)=>{c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,2*pi);c.fill()}
 const spark=(x,y,r)=>{
  c.beginPath()
  for(let i=0;i<8;i++){const a=i*pi/4,l=i%2?r*.25:r;c.lineTo(x+l*cos(a),y+l*sin(a))}
  c.closePath();c.fillStyle='#ffffe5';c.fill()
 }
 let gild=c.createLinearGradient(-40,-83,30,94)
 for(let [v,k] of [[0,'#ffd57a'],[.33,'#fffde1'],[.65,'#ffc460'],[1,'#fff5b0']])gild.addColorStop(v,k)
 for(let i=0;i<32;i++){let a=2*pi*i/32;dot(98*cos(a),98*sin(a),i%4?3.3:5.4,gild)}
 dot(0,0,90,gild);dot(0,0,84,'#193864');dot(0,0,80,'#8eacbb');dot(0,0,79,'#193864')
 c.shadowBlur=19;c.shadowColor='#ffe28e'
 dot(-7,0,56,gild);c.shadowBlur=0;dot(17,-17,49,'#193864')
 c.shadowBlur=13;spark(38,10,20);spark(11,-24,9)
 mesh(sealWall10,new T.PlaneGeometry(2.68,2.68),sealGlow10,0,0,-.018)
 mesh(sealWall10,new T.PlaneGeometry(1.11,1.11),new T.MeshBasicMaterial({map:disk.t,transparent:true,depthWrite:false}),0,0,.002)
 sealWall10.visible=false
}
const baseBooks10={x:innerWidth<700?-4.51:-3.86,z:3.26,yaw:pi/2-.065,pitch:.056}
function settle10(open){
 door10.open=open;door10.opening=null
 poseShelf10(open?1:0)
 Object.assign(zones[7],open?{x:-3.98,z:6.42,yaw:pi/2,pitch:.055}:baseBooks10)
 document.body.classList.remove('opening10')
 R.shadowMap.needsUpdate=true
}
function switchReach10(){
 return player.x> -7.3&&player.z>1.8&&Math.hypot(player.x+7.13,player.z-.54)<3.74&&
  Math.abs(delta(player.yaw,Math.atan2(player.x+7.13,player.z-.54)))<.88
}
function seen10(){return door10.dark&&quest8.bits===15&&!door10.open&&!door10.opening}
function flip10(){
 if(!walking||viewing||held>=0||fuel8||door10.opening)return
 if(!switchReach10()){driveTo(zones[9],9);return}
 endTrip();stop()
 const d=door10;d.dark=!d.dark;d.time=performance.now();d.from=d.fade
 dirty=true;refreshActions8()
}
function trySeal10(){
 if(!seen10()||fuel8||held>=0||viewing||!walking||lock10.open)return
 if(!switchReach10()){driveTo(zones[9],9);return}
 stop();endTrip();openLock10()
}
function touchWall10(x,y,key=false){
 if(!walking||viewing||held>=0||fuel8||player.x< -7.31)return false
 roomRay8.setFromCamera({x:x/innerWidth*2-1,y:1-y/innerHeight*2},C)
 const {origin:a,direction:v}=roomRay8.ray
 if(v.x<-.001){
  const u=(-7.26-a.x)/v.x,z=a.z+u*v.z,y=a.y+u*v.y
  let moon=seen10()&&Math.hypot(z-.54,y-3.32)<.63
  let lever=Math.abs(z-.54)<.61&&Math.abs(y-2.25)<.52
  if(u>0&&(moon||lever)){
   if(!switchReach10())driveTo(zones[9],9)
   else if(moon)trySeal10()
   else flip10()
   return true
  }
  if(door10.open&&Math.abs(z-3.1)<1.17&&y>.02&&y<3.76&&u>0&&u<7){driveTo(zones[10],10);return true}
 }
 if(key&&switchReach10()){if(seen10())trySeal10();else flip10();return true}
 return false
}
function unlock10(){
 if(!seen10())return
 stop();endTrip();walkZoom=1;near.textContent=''
 const place={x:-3.92,z:3.24,yaw:pi/2,pitch:-.158}
 if(!direct(player,place))Object.assign(player,zones[9])
 door10.opening={at:performance.now(),from:{...player},place}
 try{localStorage.setItem(door10.key,'1')}catch{}
 document.body.classList.add('opening10')
 sub.textContent='✦  ЛУННАЯ ПЕЧАТЬ  ✦';title1.textContent='Замок открыт'
 hint.textContent='За шкафом слышен шорох…'
 refreshActions8();dirty=true
}
function moveShelf10(now){
 const {at,from,place}=door10.opening,age=still?5000:Math.max(0,now-at)
 const pan=ease7(age/1060),slide=ease7((age-780)/2340)
 for(let k of ['x','z','pitch'])player[k]=from[k]+(place[k]-from[k])*pan
 player.yaw=from.yaw+delta(from.yaw,place.yaw)*pan;lastYaw=player.yaw
 poseShelf10(slide)
 dirty=true
 if(slide===1){
  settle10(true);badge9();active=-1;viewUI()
  sub.textContent='✦  ТАЙНА МАСТЕРСКОЙ  ✦';title1.textContent='Тайный проход'
  hint.textContent='Пройдите за шкаф или нажмите «Тайная комната»'
 }
}
function lightRoom10(now){
 const d=door10,t=still?1:ease7((now-d.time)/500)
 if(d.opening)moveShelf10(now)
 d.fade=d.from+(Number(d.dark)-d.from)*t
 if(t<1)dirty=true
 const n=id<0?d.fade:0,inside=walking&&d.open?ease7((-player.x-7.28)/2):0
 lever10.rotation.x=.96+(pi-1.92)*n
 knobGlow10.color.setHex(n>.5?0x9adfff:0xffdda1)
 bulb10.color.setRGB(1-.971*n,.84-.809*n,.44-.408*n)
 for(let o of halos10)o.material.opacity=1-n
 for(let [o,v] of overhead10)o.intensity=v*(1-n)
 ambient.intensity=id<0?.85-.46*n+.32*inside*n:1.55;ambient.color.copy(dayTint10).lerp(nightTint10,n*(1-.76*inside))
 ambient.groundColor.copy(dayGround10).lerp(nightGround10,n*(1-.72*inside))
 sunny.intensity=id<0?1.24-1.096*n:1.85;sunny.color.copy(sunTint10).lerp(nightTint10,n)
 rim.intensity=(.63-.34*curtain8.value)*(1-.59*n)
 windowLight8.intensity=(6-5.73*curtain8.value)*(1+.25*n)
 sealWall10.visible=seen10()&&n>.2
 sealGlow10.opacity=.57+(still?0:.13*sin(now*.0027))
 annex10.visible=walking&&(d.open||!!d.opening)
 sight10.visible=!walking&&d.open
 innerLamp10.intensity=annex10.visible?38:0
}

let allToys=[]
room.traverse(o=>{
if(o.userData.id!=null)allToys.push(o)
if(!o.isMesh||o.material.isMeshBasicMaterial||o.material.transparent||o.material===leaves)return
o.receiveShadow=true;o.castShadow=!ceiling.getObjectById(o.id)&&o!==ground
})
for(let m of allToys)m.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=false}})
for(let p of [frontWall,...walls])p.children[0].castShadow=false
annex10.traverse(o=>{o.castShadow=false})
for(let o of walls[0].children)if(o.material===wallpaper)o.castShadow=false
sight10.castShadow=false
forest.castShadow=false
for(let panel of curtainMeshes8)panel.castShadow=false
for(let log of logs8)log.traverse(o=>{o.castShadow=false})
const trunkBlock=[]
for(let o of tree.children)if(o.geometry&&o.geometry.type==='CylinderGeometry'&&o.material.isMeshLambertMaterial)trunkBlock.push(o)
let targets,blockers
function cacheTargets(){
targets=bookItems7.slice();blockers=shelfFrames7.slice()
for(let p of [tree,...tables,bags])p.children.forEach(o=>{if(o.userData.id!=null)targets.push(o)})
for(let p of [...tables,bags,fp])p.traverse(o=>{if(o.isMesh&&o.geometry.type=='BoxGeometry'&&!o.material.transparent)blockers.push(o)})
}
cacheTargets()

let audio,beat=0,next=0
async function song(){
if(!audio){audio=new AudioContext;next=audio.currentTime+.06
let melody=[64,64,64,0,64,64,64,0,64,67,60,62,64,0,0,0,65,65,65,65,65,64,64,64,64,62,62,64,62,0,67,0,64,64,64,0,64,64,64,0,64,67,60,62,64,0,0,0,65,65,65,65,65,64,64,64,67,67,65,62,60,0,0,0]
function bell(n,t,v){for(let h of [1,2,3.01]){let o=audio.createOscillator(),a=audio.createGain();o.frequency.value=440*2**((n-69)/12)*h;o.connect(a);a.connect(audio.destination);a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime(v/h**2,t+.013);a.gain.exponentialRampToValueAtTime(.0001,t+1.6/h);o.start(t);o.stop(t+1.7)}}
setInterval(()=>{if(audio.state!='running')return;next=Math.max(next,audio.currentTime);while(next<audio.currentTime+.22){let n=melody[beat];if(n)bell(n+12,next,.061);if(beat%2==0)bell([48,48,48,48,53,48,55,55,48,48,48,48,53,48,55,48][beat>>2]+(beat%4?7:0),next,.053);beat=(beat+1)%64;next+=.273}},75)
await audio.resume()}else if(audio.state==='running')await audio.suspend();else await audio.resume()
music.className=audio.state=='running'?'on':'';music.innerText=music.className?'Ⅱ':'♫'}
music.title='Музыка • Jingle Bells'
let painting=false,undo=[],ink='#bf2237',size=20,eraser11=false,part11=0,brush11=null
let artFrame11=null,undoButton11=null
const brushNames11=['face','topTail','bottomTail']

const portraitItem17=matchMedia('(orientation:portrait) and (max-width:680px)')
const lens17=document.createElement('div')
lens17.id='lens17'
lens17.innerHTML='<button aria-label="Уменьшить">−</button><button aria-label="Исходный вид">↺</button><button aria-label="Увеличить">+</button><button aria-label="Левая страница">Левая</button><button aria-label="Правая страница">Правая</button>'
tools.before(lens17)
let side17=0
function pageFocus17(side){
 side17=side
 for(const n of [3,4]){
  const active=side===(n===3?-1:1)
  lens17.children[n].setAttribute('aria-pressed',String(active))
  lens17.children[n].classList.toggle('on',active)
 }
}
lens17.children[0].onclick=()=>zoom(.83)
lens17.children[1].onclick=reset
lens17.children[2].onclick=()=>zoom(1.2)
for(const n of [3,4])lens17.children[n].onclick=()=>{
 if(!reading7||reading7.phase!=='hold'||reading7.angle!==1)return
 const side=n===3?-1:1
 pageFocus17(side17===side?0:side)
 spinX=.025;spinY=0;gripZoom=1;dirty=true
}
function itemSpace17(){
 const top=title1.getBoundingClientRect().bottom+9,bottom=lens17.getBoundingClientRect().top-9
 const mid=(top+bottom)/2
 return {mid,y:3-6*mid/innerHeight,span:6*Math.max(90,bottom-top)/innerHeight}
}

function frameArt11(){
 if(!painting)return
 const top=document.querySelector('#focus11').getBoundingClientRect().bottom+9
 const bottom=tools.getBoundingClientRect().top-10
 const height=Math.max(60,bottom-top),width=Math.max(94,innerWidth-(portraitItem17.matches?22:innerWidth>530?154:62))
 const candy=tails11[id-N].length>0
 const fit=Math.min(height/(part11?.655:2.46),width/(part11?1.09:candy?1.04:.75))
 artFrame11={mid:(top+bottom)/2,fit}
 dirty=true
}
function artView11(){
 const {mid,fit}=artFrame11
 const d=.16+innerHeight/(2*Math.tan(C.fov*pi/360)*fit*mag)
 C.position.set(0,part11===1?.79:part11===2?-.79:.045,d)
 C.rotation.set(0,0,0)
 C.setViewOffset(innerWidth,innerHeight,0,innerHeight*.5-mid,innerWidth,innerHeight)
 show.rotation.set(0,0,0)
}
function endPaint11(){
 if(!painting)return
 endStroke11()
 painting=false;artFrame11=null;undoButton11=null
 document.body.classList.remove('painting11')
 document.getElementById('focus11')?.remove()
 C.clearViewOffset()
}
function capture11(o){return {o,mark:o.mark,image:o.g.getImageData(0,0,o.c.width,o.c.height)}}
function apply11(changes){
 if(!changes.length)return
 undo.push(changes)
 if(undo.length>14)undo.shift()
 if(undoButton11)undoButton11.disabled=false
 store11(id-N,changes.map(s=>s.o))
 dirty=true
}
function endStroke11(){
 if(!brush11)return
 const saved=brush11.snapshot;brush11=null
 if(saved)apply11([saved])
}
function stroke(e,start){
 if(!painting||!artFrame11)return
 if(start){
  if(brush11||e.button>0)return
  brush11={pointer:e.pointerId,prev:null}
 }
 const stroke=brush11
 if(!stroke||stroke.pointer!==e.pointerId)return
 const ndc={x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2}
 ray.setFromCamera(ndc,C)
 const hit=ray.intersectObject(show.children[0],true)[0]
 const layer=hit?brushNames11.indexOf(hit.object.name):-1
 // Never connect a brush stroke across two surfaces or over empty air.
 if(layer<0||(part11&&layer!==part11)||(stroke.snapshot&&layer!==stroke.layer)){
  stroke.prev=null;return
 }
 const o=parts11[id-N][layer]
 if(!o?.ready)return
 if(!stroke.snapshot){stroke.layer=layer;stroke.snapshot=capture11(o)}
 const g=o.g,x=hit.uv.x*o.c.width,y=(1-hit.uv.y)*o.c.height
 g.lineCap='round';g.lineJoin='round';g.lineWidth=size;g.strokeStyle=eraser11?paper11:ink
 g.beginPath();g.moveTo(...(stroke.prev||[x+.01,y]));g.lineTo(x,y);g.stroke()
 stroke.prev=[x,y];o.mark=true;o.t.needsUpdate=dirty=true
}
function editButton11(i,inHand=false){
 const n=i-N
 const enter=()=>{
  if(inHand){
   if(held!==i)return
   release();go(1,i)
  }
  if(id===i)paint()
 }
 btn(action11(n),enter,!inHand)
 const button=nav.lastElementChild
 if(!art[n].ready){
  button.disabled=true;button.textContent='Готовим краски…'
  paintings11[n].then(()=>{button.textContent=action11(n);button.disabled=false})
 }
}
function paint(){
 const n=id-N
 if(painting||n<0||n>=count11||!art[n].ready)return
 part11=0;painting=true;eraser11=false;reset()
 const layers=parts11[n],candy=layers.length===3
 document.body.classList.add('painting11')
 const focus=document.createElement('div')
 focus.id='focus11';title1.parentElement.append(focus)
 tools.textContent='';clearNav17()
 const line=parent=>{const el=document.createElement('div');parent.append(el);return el}
 const palette=line(tools),row=line(tools)
 function tool(parent,name,fn,tip){
  const b=document.createElement('button')
  b.type='button';b.textContent=name
  b.onclick=()=>{endStroke11();fn()}
  if(tip)b.title=tip
  parent.append(b);return b
 }
 function aim(k){
  part11=k;mag=1
  Array.from(focus.children).forEach((b,j)=>{
   b.classList.toggle('on',j===k);b.setAttribute('aria-pressed',j===k?'true':'false')
  })
  hint.textContent=k?'Проведите кистью по складкам фантика':candy?'Рисуйте на конфете и обоих хвостиках':'Рисуйте на лицевой стороне подвески'
  frameArt11()
 }
 if(candy)['Целиком','Верхний хвостик','Нижний хвостик'].forEach((s,j)=>tool(focus,s,()=>aim(j)))
 const picker=document.createElement('input')
 picker.type='color';picker.setAttribute('aria-label','Цвет');picker.title='Выбрать свой цвет'
 picker.value=ink;palette.append(picker)
 const swatches=[]
 function changeColor(color){
  ink=picker.value=color;eraser11=false
  swatches.forEach(b=>b.setAttribute('aria-pressed',String(b.value===color)))
  eraser.classList.remove('on');eraser.setAttribute('aria-pressed','false')
 }
 picker.oninput=()=>changeColor(picker.value)
 for(const [name,v] of [['Вишня','#bf2237'],['Золото','#edaa32'],['Хвоя','#108062'],['Лёд','#67cddd'],['Индиго','#4751a6'],['Снег','#fff9ea']]){
  const b=tool(palette,'',()=>changeColor(v),name)
  b.setAttribute('aria-label',name);b.className='swatch11';b.value=v;b.style.setProperty('--ink',v);swatches.push(b)
 }
 const slider=document.createElement('input')
 slider.type='range';slider.min=3;slider.max=100;slider.value=size
 slider.title='Толщина кисти';slider.setAttribute('aria-label','Кисть')
 slider.oninput=()=>{size=+slider.value}
 palette.append(slider)
 function flood(selected,color){
  const before=selected.map(capture11)
  selected.forEach(o=>fill11(o,color));apply11(before)
 }
 const eraser=tool(row,'Ластик',()=>{
  eraser11=!eraser11;eraser.classList.toggle('on',eraser11)
  eraser.setAttribute('aria-pressed',String(eraser11))
 },'Стереть часть рисунка')
 changeColor(ink)
 tool(row,'Заливка',()=>flood([layers[part11]],ink),'Залить выбранную часть цветом')
 if(candy)tool(row,'Залить хвостики',()=>flood(tails11[n],ink),'Оба хвостика целиком')
 undoButton11=tool(row,'Отмена',()=>{
  if(!undo.length)return
  const change=undo.pop()
  for(let {o,image,mark} of change){o.g.putImageData(image,0,0);o.mark=mark;o.t.needsUpdate=dirty=true}
  store11(n,change.map(s=>s.o))
  undoButton11.disabled=!undo.length
 },'Отменить последнее действие')
 undoButton11.disabled=true
 tool(row,'Стереть всё',()=>flood(layers,paper11),'Очистить только эту заготовку')
 btn('Готово',()=>go(1,id),true);btn('Взять в руки',()=>take(id))
 aim(0)
}

let loc=0,id=-1,az,el,mag,idx,ray=new T.Raycaster,canvas=R.domElement

function page(n){
 idx=(idx+n+pics.length)%pics.length
 const current=idx,img=new Image()
 const thumb=new Image()
 let full=false
 thumb.onload=()=>{if(current===idx&&!full)photo.src=thumb.src}
 delivery.show(thumb,'little'+idx+'.webp')
 img.onload=()=>{if(current===idx){full=true;photo.src=img.src}}
 delivery.show(img,pics[idx])
}

function btn(label,fn,on){let b=document.createElement('button');b.textContent=label;b.onclick=fn;if(on)b.className='on';nav.append(b)}

let fast=false,stable=0,baseRatio

function resizeViewport(){
baseRatio=Math.min(compact?1.18:1.6,devicePixelRatio,Math.max(.25,Math.sqrt((cpu?740000:lowMemory?1250000:2500000)/(innerWidth*innerHeight))))
R.setPixelRatio(fast?Math.min(baseRatio,Math.sqrt(195000/(innerWidth*innerHeight))):baseRatio)
R.setSize(innerWidth,innerHeight,false);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix();dirty=true
}
function lod(cheap){
if(!(cpu||compact)||fast===cheap)return
fast=cheap;resizeViewport();forest.count=540;canopy.geometry.setIndex(fast?sparse:null)

}
let labels=['Вход','Мастерская','Ёлка','Стол игрушек','Пакеты','Камин','Обзор','Книги','Окно','Свет','Тайная комната']
const eye=2.69
let player={x:0,z:6.42,yaw:0,pitch:-.038},walking=true,resumeWalk=false,route=[],destination=null,moveTime=0,keys=new Set,stick=[0,0],drag=null,joyId=null,prevTime=0,first=true,active=0,walkZoom=1
let zones=[{...player},{x:-4.06,z:3.03,yaw:.22,pitch:-.52},{x:0,z:3.27,yaw:0,pitch:-.06},{x:3.52,z:4.81,yaw:-.45,pitch:-.51},{x:0,z:5.11,yaw:pi,pitch:-.205},{x:4.48,z:.92,yaw:innerWidth/innerHeight<.83?-.368:-.265,pitch:-.61},null,{x:innerWidth<700?-4.51:-3.86,z:3.26,yaw:pi/2-.065,pitch:.056},{x:-4,z:2.79,yaw:0,pitch:.216},
 {x:-4.66,z:2.74,yaw:.867,pitch:.012},{x:-8.02,z:3.1,yaw:pi/2,pitch:-.208}]
settle10(door10.open)
let bodies=[...tables.map(p=>[p,1.975,1.09]),[bags,2.35,.64],[fp,2.08,1.71],[rack8,.61,.53]]
function allowed(x,z,pad=.275){
if(mail12.out)return allowed13(x-40,z,pad)
if(door10.open&&x< -7.16+pad){
 if(Math.abs(x+10.97)<1.475+pad&&Math.abs(z-3.1)>1.472-pad)return false
 if(Math.hypot(x+13.82,z-5.08)<.814+pad||Math.hypot(x+14.42,z-1.63)<.722+pad||Math.hypot(x+13.46,z-.83)<.574+pad)return false
 if(x< -15.12+pad||z< -.03+pad||z>6.23-pad)return false
 return x< -7.83-pad||Math.abs(z-3.1)<1.19-pad
}
if(x>6.91-pad&&Math.abs(z-3.1)<1.61+pad)return false
if(door10.open?(x< -6.57+pad&&Math.abs(z-6.39)<1.61+pad):(x< -6.91+pad&&Math.abs(z-3.1)<1.61+pad))return false
if(Math.abs(x)>7.16-pad||z< -2.29+pad||z>8.85-pad||Math.hypot(x,z+.28)<2.06+pad)return false
for(let [p,w,h] of bodies){
let a=p.rotation.y,X=x-p.position.x,Z=z-p.position.z
if(Math.abs(X*cos(a)-Z*sin(a))<w+pad&&Math.abs(Z*cos(a)+X*sin(a))<h+pad)return false}
return true}
function direct(a,b){
let steps=Math.ceil(Math.hypot(a.x-b.x,a.z-b.z)/.022)
for(let i=1;i<=steps;i++)if(!allowed(a.x+(b.x-a.x)*i/steps,a.z+(b.z-a.z)*i/steps,.275+Math.min(i-1,steps-i,6)*.005))return false
return true}
function plan(b){
if(!allowed(b.x,b.z))return []
if(direct(player,b))return [b]
let q=[{x:player.x,z:player.z,i:0,j:0}],seen=new Set([0])
for(let k=0;k<q.length;k++){
let u=q[k]
if(Math.hypot(u.x-b.x,u.z-b.z)<.57&&direct(u,b)){
let path=[b];for(;u.parent;u=u.parent)path.unshift(u)
let from=player,out=[]
while(path.length){let end=path.length-1;while(end>0&&!direct(from,path[end]))end--;from=path[end];out.push(from);path.splice(0,end+1)}
return out}
for(let [dx,dz] of [[0,1],[0,-1],[1,0],[-1,0]]){
let i=u.i+dx,j=u.j+dz,n=i*300+j
if(seen.has(n))continue;seen.add(n)
let x=player.x+i*.15,z=player.z+j*.15
if(allowed(x,z,.31))q.push({i,j,x,z,parent:u})}}
return []}
function endTrip(arrived=false){route=[];destination=null;if(!arrived)mail12.auto=false}
function driveTo(b,index=-1){
if(door10.opening||index>=10&&!door10.open)return
if(mail12.motion||mail12.cross)return
if(inPost12()&&carrying12()&&b.x> -7.31)return
let path=plan(b)
if(!path.length)return
mail12.last=''
if(held<0)hint.textContent=index===10?'Проход остаётся открытым. Вернуться можно через шкаф.':index===9?'Нажмите на тумблер справа от шкафа':index===7?'Нажмите на корешок книги, чтобы снять её с полки':index===3?'Нажмите на игрушку, чтобы взять её в руки':index===2?'Нажмите на игрушку, чтобы снять её с ветки':matchMedia('(pointer:coarse)').matches?'Веди пальцем, чтобы осмотреться':'WASD или джойстик — ходьба • Потяните для обзора'
wheelSpeed=0;route=path;destination=b;walkZoom=1;active=index;dirty=true
document.querySelectorAll('#nav button').forEach((el,j)=>el.classList.toggle('on',index===j))
title1.textContent=index>=0?titles[index]:'По мастерской'
if(held<0)sub.textContent=index===0?'✦  ЁЛОЧНЫЕ ИСТОРИИ  ✦':'✦  ПРОГУЛКА  ✦'
}
const titles=['Тайна мастерской','Стол мастера','Праздничная ёлка','Подарочные наборы','Подарочные пакеты','У камина','Мастерская сверху','Книжный шкаф','Зимнее окно','Выключатель','Тайная комната']
function stop(){vx=vz=wheelSpeed=turnLean=pace=sway=walkingAmount=0;keys.clear();stick=[0,0];knob.style.transform='';joyId=null;drag=null}
function reset(){
 if(walking&&inPost12()&&held<0){if(!mail12.motion&&!mail12.cross){walkZoom=1;stop();endTrip();driveTo(zones[mail12.out?15:10],mail12.out?15:10)}return}
if(reading7){pageFocus17(0);spinX=.025;spinY=reading7.angle>.5?0:.235;gripZoom=1;dirty=true;return}
if(held>=0){if(viewing){gripZoom=1;spinX=spinY=0;dirty=true}else toTree();return}
if(walking&&id<0){endTrip();Object.assign(player,zones[0]);active=0;walkZoom=1;viewUI()}
az=0;el=id>=0?0:.32;mag=1;dirty=true}
function zoom(n){if(viewing){gripZoom=clamp(gripZoom*n,.68,1.72);dirty=true;return}if(walking&&id<0)walkZoom=T.MathUtils.clamp(walkZoom*n,.88,2.65);else mag=T.MathUtils.clamp(mag*n,.72,3);dirty=true}
function viewUI(){
mail12.last=''
clearNav17();sub.textContent=walking&&active!==0?'✦  ПРОГУЛКА  ✦':'✦  ЁЛОЧНЫЕ ИСТОРИИ  ✦'
title1.textContent=titles[walking?active:6]||'По мастерской'
hint.textContent=walking?(matchMedia('(pointer:coarse)').matches?'Джойстик для ходьбы · Смахни для поворота':'WASD — идти   ·   Потяните мышью для обзора   ·   Возьмите игрушку со стола'):'Вращайте комнату мышью • Нажмите на игрушку'
if(walking&&active===7)hint.textContent='Нажмите на корешок книги, чтобы снять её с полки'
labels.slice(0,door10.open?11:10).forEach((s,j)=>btn(s,()=>{if(j==6)go(6);else if(!walking)go(j);else driveTo(zones[j],j)},walking?j===active:j==6))
shortcuts17()
}
function returnToRoom(){
if(resumeWalk){let a=active;go(a>=0?a:0,-1,true)}else go(6)
}
function go(l,i=-1,keep=false){
if(door10.opening||l===10&&!door10.open)return
endPaint11()
if(id>=0&&C.view?.enabled)C.clearViewOffset()
document.body.classList.toggle('item17',i>=0)
if(i>=0&&id<0)resumeWalk=walking
stop();endTrip();walking=i<0&&l!=6
if(!first&&canvas.animate)canvas.animate([{opacity:.4},{opacity:1}],{duration:270})
first=false;loc=l;id=i;painting=false;tools.textContent='';undo=[];show.clear();room.visible=i<0;clearNav17()
document.body.classList.toggle('walk',walking)
near.textContent=''
if(!walking)lod(false);if(walking&&!keep){active=l;Object.assign(player,zones[l]);walkZoom=1}
if(!walking)reset()
cacheTargets();dirty=true
ambient.intensity=i<0?.85:1.55;sunny.intensity=i<0?1.24:1.85
ceiling.visible=walking
for(let o of [back,tree,bags,...walls])o.visible=true
let bag=i>=bagStart11,blank=i>=N&&!bag
sub.textContent=bag?'УПАКОВКА  ·  '+(i-bagStart11+1)+' / 3':blank?'ЗАГОТОВКИ  ·  '+(i-N+1)+' / '+count11:'КОЛЛЕКЦИЯ  ·  '+(i+1)+' / '+N
title1.textContent=i<0?'':data[i][0]
hint.textContent='Вращайте предмет мышью или пальцем'
if(i<0)viewUI()

else{
let o=add(show,models[i].clone(),0,blank?0:-.22,0)
if(l==2&&i<N){
let b=group(show,0,1.42,0);b.rotation.y=1.57;branch(b,0,0,.1,2.7)
for(let j=0;j<12;j++){let m=mesh(show,sprig,leaves,-.26-j*.14,1.43,-.11);m.rotation.z=j%2?-.88:-2.09;m.scale.set(.55,.7,.5)}
}
if(l==3&&i<N){let base=box(show,timber,0,0,-.24,16,12,.16);base.rotation.z=.25;mesh(show,new T.PlaneGeometry(1.6,3.8),new T.MeshBasicMaterial({map:fade,color:0x160601,transparent:true,opacity:.85}),.04,-.3,-.155)}
btn('←',()=>step(-1));if(blank)editButton11(i);if(i<bagStart11)btn('В руки',()=>take(id))
btn('Оригинал',()=>{idx=data[id][1];page(0);album.showModal()});btn('Назад',()=>returnToRoom());btn('→',()=>step(1))
}}
function step(d){go(loc,id<N?(id+d+N)%N:id<bagStart11?N+(id-N+d+count11)%count11:bagStart11+(id-bagStart11+d+3)%3)}
const clamp=T.MathUtils.clamp
const heldBackground=new T.Scene(),photoCamera=new T.OrthographicCamera(-1,1,1,-1,.1,10)
photoCamera.position.z=2
const photoSurface=new T.WebGLRenderTarget(1,1,{colorSpace:T.SRGBColorSpace})
mesh(heldBackground,new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({map:photoSurface.texture}))
let captureHeld=-1
function renderRoom(){
if(!viewing){captureHeld=-1;R.render(S,C);return}
let w=Math.min(R.domElement.width,1000),h=Math.round(w/C.aspect)
if(captureHeld!==handStart||photoSurface.width!==w||photoSurface.height!==h){
captureHeld=handStart
photoSurface.setSize(w,h)
R.setRenderTarget(photoSurface);R.render(S,C);R.setRenderTarget(null)
}
R.render(heldBackground,photoCamera)
}

const handScene=new T.Scene,handCamera=new T.OrthographicCamera(-3,3,3,-3,.01,40)
handCamera.position.z=12
add(handScene,new T.HemisphereLight(0xfff6e8,0xbd9790,1.63))
add(handScene,new T.DirectionalLight(0xffefda,1.74),-3,6,6)
add(handScene,new T.DirectionalLight(0xffc178,1.15),5,4,-3)
let veil=mesh(handScene,new T.PlaneGeometry(80,40),new T.MeshBasicMaterial({transparent:true,opacity:.66,color:0x071816,depthWrite:false}),0,0,-6);veil.renderOrder=-5
const handRig=group(handScene),heldModel=group(handRig),gloves=group(handRig)
function yarn(pattern){
let a=surface(768,768),p=a.g
p.fillStyle='#871125';p.fillRect(0,0,768,768)
let motif=['000010000','010111010','001010100','010111010','111101111','010111010','001010100','010111010','000010000']
p.lineCap='round'
for(let y=0;y<64;y++)for(let x=0;x<96;x++){
let row=y-36,col=x%16-4
let white=pattern===1&&([30,31,49,50].includes(y)||[33,47].includes(y)&&x%2===0||(motif[row]||[])[col]==='1')||pattern===2
for(let dir of [-1,1]){
p.strokeStyle=white?'hsl(39,44%,'+(74+rand()*22)+'%)':'hsl(351,72%,'+(26+rand()*16)+'%)'
p.lineWidth=3.6;p.beginPath();p.moveTo(x*8+4,y*12+10);p.lineTo(x*8+4+dir*2.7,y*12+1);p.stroke()
}}
a.t.anisotropy=4;return new T.MeshPhongMaterial({map:a.t,bumpMap:a.t,bumpScale:.018,shininess:4,specular:0x090502})}
const knitted=yarn(1),redWool=yarn(0),wool=yarn(2)
for(let sign of [-1,1]){
let wrist=group(gloves,sign*1.04,-1.23,-.52)
wrist.rotation.z=sign*.53
let sleeve=cyl(wrist,0x183e35,0,-1.75,0,.4,2.7,.7)
let palm=mesh(wrist,new T.SphereGeometry(1,56,36),knitted,0,.22,0);palm.scale.set(.47,.95,.38)
let thumb=mesh(wrist,new T.SphereGeometry(1,42,30),redWool,-sign*.42,.36,.51)
thumb.scale.set(.19,.46,.206);thumb.rotation.z=sign*.27
for(let n=0;n<3;n++)ring(wrist,wool,-.46+n*.082,.394,.071).rotation.x=pi/2
for(let n=0;n<27;n++){let a=n*2*pi/27;ball(wrist,wool,.393*sin(a),-.388,.393*cos(a),.079+rand()*.026).scale.y=1.84}
}
let held=-1,viewing=false,gripZoom=1,spinX=0,spinY=0,pickedAt=0,handStart=0,hookFlight=null,showHooks=false
const carryPose=()=>({x:0,z:Math.max(5.34,1.77+2.86/C.aspect),yaw:0,pitch:-.112})
function putInHand(i){
heldModel.clear();let model=add(heldModel,models[i].clone(),0,i<N?-.25:0,0)
held=i;gripZoom=1;spinX=0;spinY=0;handStart=performance.now()
}
function handView(now){
let a=C.aspect
handCamera.left=-3*a;handCamera.right=3*a;handCamera.updateProjectionMatrix()
let t=cpu?1:clamp((now-handStart)/400,0,1),v=1-(1-t)**3;if(t<1)dirty=true
let close=viewing,scale=close?Math.min(1.37,a*2.17)*gripZoom:Math.min(.52,a*.73)
const pad17=close&&portraitItem17.matches?itemSpace17():null
if(pad17)scale=Math.min(1.48,a*2.6,pad17.span/3.08)*gripZoom
handRig.scale.setScalar(scale)
handRig.position.set(close?0:a*1.95-.075*sway*sin(stepCycle+.3), (pad17?pad17.y:close?.045:-1.12)-1.75*(1-v)+.052*sway*sin(stepCycle*2-.55),0)
gloves.position.y=-.09+.025*cos(now*.002)
heldModel.rotation.set(close?spinX:0,close?spinY:-.21,close?0:.12,'YXZ')
veil.visible=close
if(close){let gap=clamp(Math.abs(sin(spinY))*.2+Math.abs(sin(spinX))*.38,0,.62)
gloves.children.forEach((g,j)=>{g.position.x=(j?1:-1)*(1.02+gap*.58);g.position.z=-.49-gap})}
R.autoClear=false;R.clearDepth();R.render(handScene,handCamera);R.autoClear=true
}
// The shelf model and the model in the reader share the same binding and dimensions.
// The spine faces the room. The cover and half the pages rotate around its hinge.
const readerRig7=group(handScene),readerObject7=group(readerRig7),readerMitts7=gloves.clone()
readerRig7.add(readerMitts7);readerRig7.visible=false
const ease7=x=>{let t=clamp(x,0,1);return t*t*(3-2*t)}
function makeBook7(item){
 const {w,h,book:k}=item.userData
 const W=2.16,D=clamp(w/h*1.5,.29,.585),body=group(readerObject7)
 const board=new T.MeshPhongMaterial({color:bookPalette7[k],shininess:17,specular:0x3e2911})
 const decoration=side=>{
  const t=bookArt7(k,side);t.anisotropy=4
  const page=side==='right'||side==='left'
  return new T.MeshPhongMaterial({map:t,shininess:page?5:21,specular:page?0x070402:0x291e13,emissiveMap:t,emissive:0xfff8ea,emissiveIntensity:page?.19:.16})
 }
 const leafEdge=surface(96,128)
 for(let y=0;y<128;y++){
  leafEdge.g.fillStyle='hsl(39,46%,'+(68+14*(.5+.5*cos(y*31.49))+6*sin(y*13.7))+'%)'
  leafEdge.g.fillRect(0,y,96,1)
 }
 const pages=new T.MeshPhongMaterial({color:0xffedcd,map:leafEdge.t,shininess:4,specular:0x0b0602})
 const hinges=[]
 for(const s of [-1,1]){
  const pivot=group(body);hinges.push(pivot)
  const lid=box(pivot,board,W*.5,0,s*(D-.034),W,3,.068)
  const outside=mesh(pivot,new T.PlaneGeometry(W,3),decoration(s>0?'front':'back'),W*.5,0,s*(D+.002))
  if(s<0)outside.rotation.y=pi
  const block=box(pivot,pages,W*.5,0,s*(D-.068)*.5,W-.094,2.898,D-.073)
  // Run the paper grain parallel to the fore-edge.
  let uv=block.geometry.attributes.uv
  for(let n=0;n<8;n++){let u=uv.getX(n);uv.setXY(n,uv.getY(n),u)}
  let bend=new T.PlaneGeometry(W-.095,2.899,36,1)
  let pos=bend.attributes.position
  for(let n=0;n<pos.count;n++){
   const u=bend.attributes.uv.getX(n),f=s>0?1-u:u
   pos.setZ(n,.053*sin(pi*f)*Math.exp(-2.2*f)+.008*sin(pi*f))
  }
  bend.computeVertexNormals()
  const sheet=mesh(pivot,bend,decoration(s>0?'left':'right'),W*.5,0,-s*.005)
  if(s>0)sheet.rotation.y=pi
 }
 const binding=group(body)
 box(binding,board,-.012,0,0,.077,3,D*2)
 mesh(binding,new T.PlaneGeometry(2*D,3),spines7[k],-.052,0,0).rotation.y=-pi/2
 const ribbon=new T.MeshPhongMaterial({color:0xa4212c,shininess:27,specular:0x573119,side:T.DoubleSide})
 const tab=new T.Shape()
 tab.moveTo(0,0);tab.lineTo(.104,0);tab.lineTo(.104,-.27);tab.lineTo(.053,-.223);tab.lineTo(0,-.27);tab.closePath()
 mesh(hinges[0],new T.ShapeGeometry(tab),ribbon,.245,-1.451,-.026).rotation.z=-.12
 return {body,W,D,hinges,binding}
}
function disposeBook7(){
 let meshes=new Set(),mats=new Set()
 readerObject7.traverse(o=>{if(o.isMesh){meshes.add(o.geometry);mats.add(o.material)}})
 readerObject7.clear()
 meshes.forEach(g=>g.dispose())
 for(let m of mats)if(!spines7.includes(m)){if(m.map)m.map.dispose();m.dispose()}
}
function bookButtons7(){
 pageFocus17(0)
 const r=reading7
 clearNav17()
 const open=r.angle>.5
 lens17.classList.toggle('spread17',open)
 hint.textContent='Потяните, чтобы повернуть книгу'
 if(r.item.userData.book===2&&open){
  if(seal8()){
   discover8(8);sub.textContent='✦  ЛУННАЯ ПЕЧАТЬ  ✦'
   hint.textContent=door10.open?'Тайный проход за шкафом открыт':door10.dark?'Мой двойник сияет над тем, кто усмирил свет':'Когда уснут лампы, проснётся мой двойник'
  }else if(quest8.bits){
   sub.textContent=found8()
   hint.textContent=!(quest8.bits&1)?'Кто укроет снег за бархатом?':!(quest8.bits&2)?'Кто в сладкой обёртке встречает рассвет?':'Двое дарят тепло, третий хранит секрет'
  }
 }else sub.textContent='✦  КНИГА В РУКАХ  ✦'
 btn(open?'Закрыть':'Открыть',()=>turnBook7(!open),!(open&&r.item.userData.book===2&&seal8()))
 btn('На полку',returnBook7)
 if(open&&r.item.userData.book===2&&seal8()){
  btn(door10.open?'Итоги квеста':'Что дальше?',openJournal9)
  nav.lastElementChild.className='end9'
 }
}
function startReading7(item){
 if(held>=0||reading7||!item.visible)return
 stop();endTrip();lod(false)
 const details=makeBook7(item)
 const world=item.getWorldPosition(new V()),q=item.getWorldQuaternion(new T.Quaternion())
 const startQ=C.quaternion.clone().invert().multiply(q).multiply(new T.Quaternion().setFromAxisAngle(new V(0,1,0),pi/2))
 const pull=world.clone().add(new V(0,0,item.userData.d*1.04).applyQuaternion(q))
 handStart=performance.now()
 reading7={...details,item,phase:'pull',time:handStart,angle:0,world,pull,startQ,returning:false}
 spinX=.075;spinY=.235;gripZoom=1;viewing=true;item.visible=false
 handRig.visible=false;readerRig7.visible=true
 document.body.classList.add('reading','holding','studying')
 near.textContent=''
 sub.textContent='✦  КНИГА В РУКАХ  ✦'
 title1.textContent=bookTitles7[item.userData.book]
 bookButtons7();dirty=true
}
function turnBook7(open){
 const r=reading7
 if(!r||r.returning)return
 pageFocus17(0);lens17.classList.remove('spread17')
 r.phase='turn';r.time=performance.now()
 r.from=r.angle;r.to=open?1:0
 r.oldX=delta(0,spinX);r.oldY=delta(0,spinY);r.oldZoom=gripZoom
 r.endX=open?.025:.075;r.endY=open?0:.235
 nav.firstElementChild.disabled=true
 dirty=true
}
function returnBook7(){
 const r=reading7
 if(!r||r.returning)return
 if(r.angle>.001||r.phase==='turn')turnBook7(false)
 else {r.phase='push';r.time=performance.now()}
 r.returning=true;drag=null
 hint.textContent='Возвращаем книгу на полку…'
 for(let b of nav.children)b.disabled=true
 dirty=true
}
function finishReading7(){
 pageFocus17(0);lens17.classList.remove('spread17')
 reading7.item.visible=true;reading7=null;viewing=false;readerRig7.visible=false
 handRig.visible=true;veil.material.opacity=.66;gripZoom=1;spinX=spinY=0
 disposeBook7();stop();endTrip();updateCarry();viewUI()
 document.body.classList.remove('reading')
 captureHeld=-1;dirty=true
}
function drawBook7(now){
 const r=reading7,a=C.aspect
 handCamera.left=-3*a;handCamera.right=3*a;handCamera.updateProjectionMatrix()
 let elapsed=still?2000:Math.max(now-r.time,0)
 if(r.phase==='turn'){
  const t=ease7(elapsed/710)
  r.angle=r.from+(r.to-r.from)*t
  spinX=r.oldX+(r.endX-r.oldX)*t;spinY=r.oldY+(r.endY-r.oldY)*t
  gripZoom=r.oldZoom+(1-r.oldZoom)*t
  if(t===1){
   r.phase=r.returning?'push':'hold';r.time=now;elapsed=0
   if(!r.returning)bookButtons7()
  }
 }
 let travel=1
 if(r.phase==='pull'){
  travel=clamp(elapsed/820,0,1)
  if(travel>=1)r.phase='hold'
 }else if(r.phase==='push'){
  travel=1-clamp(elapsed/720,0,1)
  if(travel<=0){finishReading7();return}
 }
 const f=r.angle,angle=-(pi-.145)*f
 r.hinges[1].rotation.y=angle
 r.hinges[0].rotation.y=-.09*f
 r.binding.rotation.y=angle*.5
 r.binding.position.z=-r.D*sin(f*pi*.5)
 r.binding.scale.z=1-.56*f
 r.body.position.x=-r.W*.5*(1-ease7((f-.25)/.75))
 const q=new T.Quaternion().setFromEuler(new T.Euler(spinX,spinY,0,'YXZ'))
 const bring=ease7((travel-.23)/.77),reach=ease7(travel/.28)
 const point=r.world.clone().lerp(r.pull,reach),upper=point.clone()
 upper.y+=r.item.userData.h
 point.project(C);upper.project(C)
 let startScale=Math.max(.02,Math.abs(point.y-upper.y))
 let fit=Math.min(innerHeight<490?1.13:1.32,a*(innerWidth<620?2.04+f*.46:2.52)/(1+f))
 const frame17=portraitItem17.matches?itemSpace17():null
 if(frame17){
  const spread=f===1&&side17?1:1+f
  fit=Math.min(frame17.span/3.35,a*(2.27+.29*f)/spread)
 }
 readerRig7.scale.setScalar(startScale+(fit*gripZoom-startScale)*bring)
 readerRig7.position.set(point.x*3*a*(1-bring),point.y*3*(1-bring)+.21*sin(pi*bring)+.055*bring,0)
 readerObject7.quaternion.copy(r.startQ).slerp(q,bring)
 if(frame17){
  readerRig7.position.y+=(frame17.y-.055)*bring
  if(side17&&f===1){
   const centre=new V(r.W*.5*side17,0,side17<0?.153:-.095).applyQuaternion(q)
   readerRig7.position.addScaledVector(centre,-fit*gripZoom*bring)
  }
 }
 const come=ease7((bring-.12)/.88)
 const half=r.W*.5*(1+f)
 readerMitts7.visible=come>.02
 readerMitts7.children.forEach((mitt,j)=>{
  const s=j===0?-1:1
  const v=new V(s*half,-1.28,0).applyQuaternion(readerObject7.quaternion)
  const edge=Math.max(.56,Math.abs(half*cos(spinY))+r.D*Math.abs(sin(spinY)))
  mitt.scale.setScalar(.87+f*.08)
  mitt.position.set(s*(edge+.24),-1.42-.16*f-1.8*(1-come),v.z*Math.sign(cos(spinY))-.32+.91*r.D*(1-f)*Math.abs(cos(spinY)))
  mitt.rotation.z=s*(.38+.14*f)
 })
 veil.visible=true;veil.material.opacity=.68*bring
 R.autoClear=false;R.clearDepth();R.render(handScene,handCamera);R.autoClear=true
 if(r.phase!=='hold')dirty=true
}

const storageKey='winter-fir-v4'
let layout=Array(bagStart11).fill(-1)
for(let [n,spot] of [[3,0],[9,4],[0,6],[8,11],[4,15],[6,24]])layout[n]=spot
try{
let a=JSON.parse(localStorage.getItem(storageKey)||localStorage.getItem('winter-fir-v3'))
if(Array.isArray(a)&&a.length===N+2)a=a.concat(Array(count11-2).fill(-1))
const taken=a&&a.filter(k=>k>=0)
if(Array.isArray(a)&&a.length===bagStart11&&a.every(k=>Number.isInteger(k)&&k>=-1&&k<anchors.length)&&new Set(taken).size===taken.length)layout=a
}catch{}
function saveLayout(){try{localStorage.setItem(storageKey,JSON.stringify(layout))}catch{}}
function refreshTree(){
for(let m of nowDecor.values())tree.remove(m)
nowDecor.clear()
layout.forEach((spot,i)=>{
let onTree=spot>=0&&i!==held
tableToys[i].visible=tableShadows[i].visible=!onTree&&i!==held
if(!onTree)return
let a=anchors[spot],m=put(tree,i,a.x,a.y,a.z,.215)
m.rotation.y=a.angle;m.userData.slot=spot
if(i>=N){let loop=ring(m,red,1.39,.13,.022);loop.scale.y=2.1}
nowDecor.set(i,m)
})
cacheTargets();dirty=true
}
const markers=anchors.map((a,n)=>{
let b=document.createElement('button');b.className='spot';b.innerText='+';b.title='Повесить на ветку '+(n+1)
b.onclick=()=>choose(n)
document.body.appendChild(b);return b})
function hideSpots(){for(let m of markers)m.style.display='none';showHooks=false}
function drawSpots(){
let inReach=held>=0&&walking&&!viewing&&!destination&&Math.hypot(player.x,player.z+.28)<6.71&&player.z>1.3
if(!inReach){if(showHooks)hideSpots();return}
showHooks=true
anchors.forEach((a,n)=>{
let p=new V(a.x,a.y+.28,a.z+tree.position.z).project(C),m=markers[n]
let on=Math.abs(p.x)<.95&&p.y<.78&&p.y>-.64&&Math.abs(p.z)<1&& !layout.some((k,i)=>i!==held&&k===n)
m.style.display=on?'grid':'none'
if(on){m.style.left=(p.x+1)*50+'%';m.style.top=(1-p.y)*50+'%'}
})
}
function updateCarry(){
document.body.classList.toggle('holding',held>=0)
document.body.classList.toggle('studying',viewing)
hideSpots()
if(held<0)return
near.textContent=''
clearNav17();sub.textContent=viewing?'✦  В РУКАХ  ✦':'✦  ВЫБЕРИТЕ ВЕТКУ  ✦'
title1.textContent=data[held][0]
if(viewing){
hint.textContent='Потяните игрушку, чтобы повернуть её • Приближайте кнопкой +'
if(held>=N)editButton11(held,true)
btn('Оригинал',()=>{idx=data[held][1];page(0);album.showModal()})
btn('К ёлке',toTree,true);btn('Нести',()=>carry(false));btn('На стол',returnTable)
if(layout[held]>=0)btn('Оставить на ветке',cancelHeld)
}else{
hint.textContent='Нажмите + на свободной ветке, чтобы повесить игрушку'
btn('К ёлке',toTree,true);btn('Рассмотреть',()=>{stop();endTrip();walkingAmount=0;lod(false);viewing=true;handStart=performance.now();updateCarry()})
btn('На стол',returnTable)
if(layout[held]>=0)btn('Отмена',cancelHeld)
}
dirty=true
}
function take(i){
if(held>=0||i<0||i>=bagStart11)return
if(!walking){if(resumeWalk&&id>=0)returnToRoom();else go(layout[i]>=0?2:i<N?3:1)}
stop();endTrip();walkingAmount=0;lod(false);putInHand(i);viewing=true;refreshTree();updateCarry()
}
function carry(travel){viewing=false;handStart=performance.now();stop();endTrip();walkZoom=1
if(travel){
let pose=carryPose();pose.z=Math.min(6.76,pose.z);pose.pitch=-.112
if(C.aspect<.87)pose.z=5.61
driveTo(pose,2)
}
updateCarry()}
function toTree(){carry(true)}
function release(){
let i=held;held=-1;viewing=false;heldModel.clear();stop();endTrip();updateCarry();refreshTree();viewUI();return i}
function cancelHeld(){if(held>=0)release()}
function returnTable(){let i=held;layout[i]=-1;saveLayout();release();driveTo(zones[i<N?3:1],i<N?3:1)}
function choose(n){
if(held<0||viewing||layout.some((k,i)=>i!==held&&k===n))return
let i=held;layout[i]=n;saveLayout();release();let m=nowDecor.get(i)
let start=new V(.65,-.37,.6).unproject(C).sub(C.position).normalize().multiplyScalar(.96).add(C.position).sub(tree.position)
hookFlight={time:performance.now(),m,start,target:m.position.clone(),q:m.quaternion.clone()}
sub.textContent='✦  НА ЁЛКЕ  ·  '+nowDecor.size+'  ✦';title1.textContent=data[i][0]
hint.textContent='Нажмите на игрушку, чтобы перевесить её или вернуть на стол'
dirty=true
}
function swing(now){
if(!hookFlight)return
let {m,time,start,target,q}=hookFlight,t=Math.max(0,(now-time)/1000),v=Math.min(1,t/.58),u=v*v*(3-2*v)
m.position.copy(start).lerp(target,u);m.position.y+=.21*sin(pi*u)
m.scale.setScalar(.215*(.74+.26*u));m.quaternion.copy(C.quaternion).slerp(q,u)
if(t>.58){
let k=t-.58,a=.28*sin(k*9)*Math.exp(-2.6*k)
m.rotateZ(a);m.position.x+=.355*sin(a)*cos(m.rotation.y);m.position.y+=.355*(1-cos(a))}
if(t>2.65){m.position.copy(target);m.quaternion.copy(q);hookFlight=null}
dirty=true
}
refreshTree()

let tick=0,walkingAmount=0,hoverTime=0,focus=null,stepCycle=0
function delta(a,b){return Math.atan2(sin(b-a),cos(b-a))}
let vx=0,vz=0,wheelSpeed=0,sway=0,turnLean=0,lastYaw=0,pace=0
const still=matchMedia('(prefers-reduced-motion: reduce)').matches
function update(dt){
let axis=(...arr)=>arr.some(k=>keys.has(k))?1:0
let x=axis('KeyD','ArrowRight')-axis('KeyA','ArrowLeft')+stick[0],z=axis('KeyW','ArrowUp')-axis('KeyS','ArrowDown')-stick[1],turn=axis('KeyQ')-axis('KeyE'),tilt=axis('PageUp')-axis('PageDown')
let p=player,X=p.x,Z=p.z
if(x||z||turn||tilt){
endTrip();dirty=true
if(active!=-1){active=-1;mail12.last='';if(held<0)title1.textContent='По мастерской';let lit=nav.querySelector('.on');if(lit)lit.classList.remove('on')}}
let n=Math.max(1,Math.ceil(dt*72)),h=dt/n
for(let step=0;step<n;step++){
if(!destination){
wheelSpeed=0
p.yaw+=turn*h*1.72;p.pitch=clamp(p.pitch+tilt*h*1.05,-1.47,1.35)
let len=Math.max(1,Math.hypot(x,z)),speed=(axis('ShiftLeft','ShiftRight')?3.9:z<0?1.66:2.41)/len
let k=1-Math.exp(-h*(x||z?8:12))
vx+=((x*cos(p.yaw)-z*sin(p.yaw))*speed-vx)*k
vz+=((-x*sin(p.yaw)-z*cos(p.yaw))*speed-vz)*k
if(Math.abs(vx)<.004)vx=0;if(Math.abs(vz)<.004)vz=0
if(!(carrying12()&&inPost12()&&vx>0&&p.x+vx*h> -7.95)&&allowed(p.x+vx*h,p.z))p.x+=vx*h;else vx=0
if(allowed(p.x,p.z+vz*h))p.z+=vz*h;else vz=0
}else{
dirty=true;vx=vz=0
let b=route[0]||destination,dx=b.x-p.x,dz=b.z-p.z,dist=Math.hypot(dx,dz),final=route.length<=1
if(!final&&dist<.81&&direct(p,route[1])){route.shift();continue}
let targetYaw=dist>.035?Math.atan2(-dx,-dz):p.yaw
if(!final&&dist<1.1){let nxt=route[1];targetYaw+=delta(targetYaw,Math.atan2(b.x-nxt.x,b.z-nxt.z))*.42*(1-dist/1.1)}
let f=final?clamp(1-dist/1.72,0,1):0;f=f*f*(3-2*f)
if(final&&destination.yaw!=null)targetYaw+=delta(targetYaw,destination.yaw)*f
let rot=delta(p.yaw,targetYaw),pitch=(destination.pitch==null?-.14:destination.pitch)*f-.108*(1-f)
p.yaw+=clamp(rot*(1-Math.exp(-h*6.8)),-h*2.35,h*2.35)
p.pitch+=(pitch-p.pitch)*(1-Math.exp(-h*5.7))
let goal=Math.min(2.57,final?Math.sqrt(9.7*dist):1.55+dist)*clamp(1.34-Math.abs(rot)*.55,.18,1)
wheelSpeed+=clamp(goal-wheelSpeed,-5.7*h,4.35*h)
let stride=Math.min(dist,h*wheelSpeed)
if(dist>.00001){p.x+=dx*stride/dist;p.z+=dz*stride/dist}
if(dist<=stride+.0001){p.x=b.x;p.z=b.z;route.shift();if(!route.length&&Math.abs(rot)<.009&&Math.abs(p.pitch-pitch)<.009){endTrip(true);wheelSpeed=0}}
}}
let moved=Math.hypot(p.x-X,p.z-Z)
pace+=((moved/Math.max(.001,dt))-pace)*(1-Math.exp(-dt*12))
stepCycle+=moved*2.66
walkingAmount+=(Math.min(1,pace/2.1)-walkingAmount)*(1-Math.exp(-dt*10))
let turnRate=delta(lastYaw,p.yaw)/Math.max(.001,dt);lastYaw=p.yaw
turnLean+=(clamp(turnRate,-2,2)*.007-turnLean)*(1-Math.exp(-dt*7))
sway=still?0:walkingAmount
if(moved||walkingAmount>.003||Math.abs(turnLean)>.00025)dirty=true
}

function pick(x,y){
ray.setFromCamera({x:x/innerWidth*2-1,y:1-y/innerHeight*2},C)
if(walking&&(player.x< -7.31||mail12.out)||door10.opening)return
let hit=ray.intersectObjects(targets.filter(o=>o.visible&&o.parent.visible&&(o.userData.book==null||o.parent.parent.visible)),true)[0]
if(!hit&&walking&&matchMedia('(pointer:coarse)').matches&&held<0&&!reading7&&!fuel8&&tableToys[15].visible&&active===3){
 const m=tableToys[15],p=m.getWorldPosition(new V()),q=p.clone().project(C)
 if(Math.abs(q.z)<1&&Math.hypot((q.x+1)*innerWidth/2-x,(1-q.y)*innerHeight/2-y)<22){
  const rr=new T.Raycaster(C.position,p.clone().sub(C.position).normalize())
  const ob=rr.intersectObjects(blockers,false)[0]
  if(!ob||ob.distance>p.distanceTo(C.position)-.05)return m
 }
}
if(!hit)return
let obstruction=ray.intersectObjects(blockers.concat(tree.visible?trunkBlock:[]),false)[0]
if(obstruction&&obstruction.distance+.01<hit.distance)return
let o=hit.object;while(o&&o.userData.id==null&&o.userData.book==null)o=o.parent
return o
}
function inspect(o){
if(!o||held>=0||reading7)return
if(o.userData.book!=null)return startReading7(o)
let i=o.userData.id;if(i<N||o.parent===tree)return take(i);go(i>=bagStart11?4:i>=N?1:o.parent===tree?2:3,i)}
function markLog8(log){
 const bark=log.children[0]
 if(!bark||log.getObjectByName('bookHint8'))return log
 if(!markLog8.cache){
  const {g,t}=surface(780,340)
  let seed=812
  const rnd=()=> (seed=seed*48271%2147483647)/2147483647
  // Splintered ends of a freshly pared strip.
  g.beginPath()
  for(let i=0;i<=52;i++)g.lineTo(53+i*13,8+7*rnd()+4*sin(i*.36))
  for(let i=1;i<=38;i++)g.lineTo(770-45*Math.pow((i-19)/19,4)-22*rnd(),10+i*8.4)
  for(let i=52;i>=0;i--)g.lineTo(53+i*13,330-7*rnd()+4*sin(i*.38))
  for(let i=37;i>0;i--)g.lineTo(10+45*Math.pow((i-19)/19,4)+22*rnd(),10+i*8.4)
  g.closePath()
  const wash=g.createLinearGradient(0,0,0,340)
  for(const [p,c] of [[0,'#804627'],[.09,'#e3ac68'],[.26,'#ffdea2'],[.72,'#f8ce89'],[.93,'#db9b57'],[1,'#77401e']])wash.addColorStop(p,c)
  g.fillStyle=wash;g.fill();g.clip()
  for(let i=0;i<510;i++){
   const x=rnd()*880-180,y=rnd()*340
   g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+95,y+5*sin(y*.04),x+45+270*rnd(),y+3*cos(y*.05))
   g.strokeStyle=i%2?'#8b4b1f26':'#ffefcc52';g.lineWidth=.4+2*rnd();g.stroke()
  }
  g.lineJoin=g.lineCap='round'
  g.strokeStyle=g.fillStyle='#321308'
  g.shadowColor='#793109';g.shadowBlur=8
  g.beginPath()
  g.moveTo(246,102);g.quadraticCurveTo(180,56,105,73);g.lineTo(105,220)
  g.quadraticCurveTo(178,202,246,250);g.quadraticCurveTo(314,202,387,220)
  g.lineTo(387,73);g.quadraticCurveTo(312,56,246,102);g.lineTo(246,250)
  g.moveTo(76,101);g.lineTo(76,251);g.quadraticCurveTo(160,234,223,267)
  g.lineTo(269,267);g.quadraticCurveTo(332,234,416,251);g.lineTo(416,101)
  g.lineWidth=16;g.stroke()
  for(const x of [523,601,679]){
   g.fillRect(x-16,82,32,175)
   for(const y of [74,244])g.fillRect(x-31,y,62,18)
  }
  t.anisotropy=4
  const mat=new T.MeshPhongMaterial({map:t,alphaTest:.5,specular:0x100905,shininess:8,emissiveMap:t,emissive:0xffffff,emissiveIntensity:.28,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2})
  markLog8.cache={mat,shapes:new WeakMap()}
 }
 const {mat,shapes}=markLog8.cache,src=bark.geometry
 let shape=shapes.get(src)
 if(!shape){
  // Plane down the visible face of the clone. Project the design onto its
  // exact triangles so the outer fibres meet the bark without a floating rim.
  const body=src.clone(),v=body.attributes.position,uv=body.attributes.uv.clone()
  const a=Math.atan2(.22,1.12),s=sin(a),c=cos(a)
  let lo=Infinity,hi=-Infinity
  for(let i=0;i<v.count;i++)if(Math.abs(v.getX(i))<.08){
   const z=v.getY(i)*s+v.getZ(i)*c
   lo=Math.min(lo,z);hi=Math.max(hi,z)
  }
  const depth=(hi+lo)*.5+.096,tri=[]
  for(let i=0;i<v.count;i++){
   const x=v.getX(i),y=v.getY(i)*c-v.getZ(i)*s,z=v.getY(i)*s+v.getZ(i)*c
   uv.setXY(i,.5+x/.39,.5+y/.17)
   if(Math.abs(x)<.23&&z>depth)v.setXYZ(i,x,y*c+depth*s,depth*c-y*s)
  }
  body.computeVertexNormals()
  for(let i=0;i<body.drawRange.count;i+=3){
   const k=body.index.getX(i)
   if(v.getZ(k)>.015&&Math.abs(v.getX(k))<.39)tri.push(k,body.index.getX(i+1),body.index.getX(i+2))
  }
  const patch=new T.BufferGeometry()
  patch.setAttribute('position',v);patch.setAttribute('normal',body.attributes.normal)
  patch.setAttribute('uv',uv);patch.setIndex(tri)
  shape={body,patch};shapes.set(src,shape)
 }
 bark.geometry=shape.body
 const stamp=mesh(log,shape.patch,mat)
 stamp.name='bookHint8'
 return log
}

const curtain8={value:0,sides:[0,1].map(()=>({at:0,from:0,to:0,time:0,duration:1}))}
let fuel8=null,boost8=0,stoked8=0,consumed8=0,refill8=0
const logProgress9='winter-kindling-v1'
function freshRack11(){
 consumed8=refill8=0
 for(const log of logs8)log.visible=true
 try{localStorage.setItem(logProgress9,'0')}catch{}
 dirty=true
}
try{consumed8=(Number(localStorage.getItem(logProgress9))|0)%6;if(consumed8<0)consumed8=0}catch{}
for(let j=0;j<consumed8;j++)logs8[logs8.length-1-j].visible=false
const firePile8=[],mittens8=gloves.clone(),actions8=document.getElementById('actions8')
const heatLight8=add(S,new T.PointLight(0xffdbac,0,1.9),0,0,0)
mittens8.visible=false;S.add(mittens8)
for(let j=0;j<2;j++){
 let hand=mittens8.children[j]
 hand.position.set((j?1:-1)*1.27,-.8,-.25)
 hand.rotation.z=(j?1:-1)*.36
 hand.children[0].scale.y=1.86;hand.children[0].position.y=-2.91
 hand.children[2].position.set((j?-1:1)*.23,.59,.79)
}
function toggleDrape8(j){
 let s=curtain8.sides[j]
 s.time=performance.now();s.from=s.at;s.to=1-s.to
 s.duration=still?1:Math.max(260,1310*Math.abs(s.from-s.to))
 dirty=true
}
function advanceDrapes8(now){
 let changed=false
 for(let s of curtain8.sides)if(s.at!==s.to){
  let t=ease7((now-s.time)/s.duration)
  s.at=t>=1?s.to:s.from+(s.to-s.from)*t
  changed=dirty=true
 }
 if(changed){
  let [l,r]=curtain8.sides
  poseCurtains8(l.at,r.at);curtain8.value=(l.at+r.at)/2
  windowLight8.intensity=6-5.73*curtain8.value
  rim.intensity=.63-.34*curtain8.value
  if(r.at===1&&nearWindow8())discover8(1)
 }
}
function nearWindow8(){
 return player.x> -7.31&&player.x< -1.87&&player.z<3.12&&Math.abs(delta(player.yaw,Math.atan2(player.x+4,player.z+2.47)))<.91&&player.pitch>-.255
}
function nearFire8(){
 return player.x>2.25&&player.z<1.78&&Math.min(Math.abs(delta(player.yaw,Math.atan2(player.x-4,player.z+1.53))),Math.abs(delta(player.yaw,Math.atan2(player.x-6.42,player.z+.65))))<1.13
}
const roomRay8=new T.Raycaster()
function fixture8(x,y){
 roomRay8.setFromCamera({x:x/innerWidth*2-1,y:1-y/innerHeight*2},C)
 const r=roomRay8.ray,d=r.direction,a=r.origin
 let slots=[]
 if(d.z<-.01){
  const u=(-2.07-a.z)/d.z,X=a.x+u*d.x,Y=a.y+u*d.y
  if(u>0&&X>-6.7&&X< -1.3&&Y>1.72&&Y<5.72)slots.push([u,X< -4?0:1])
  const h=(-1.08-a.z)/d.z,xh=a.x+h*d.x,yh=a.y+h*d.y
  if(h>0&&Math.abs(xh-4)<1.36&&yh>.21&&yh<2.49)slots.push([h,3])
 }
 let hit=r.intersectBox(hitRack8,new V())
 if(hit)slots.push([a.distanceTo(hit),2])
 if(!slots.length)return -1
 const [dist,type]=slots.sort((a,b)=>a[0]-b[0])[0]
 if(!fuel8){
  let ob=roomRay8.intersectObjects(blockers.concat(trunkBlock),false)[0]
  if(ob&&ob.distance<dist-.1&&type!==3)return -1
 }
 return type
}
const hitRack8=new T.Box3(new V(5.78,.03,-1.34),new V(7.08,1.17,.063))
function useFixture8(x,y,key=false){
 if(!walking||viewing||held>=0||id>=0)return false
 if(player.x< -7.31)return false
 if(touchWall10(x,y,key))return true
 let fixture=fixture8(x,y)
 if(fuel8){
  if(fuel8.phase==='hold'&&(fixture===3||fixture===2||key))releaseLog8(key||fixture===3)
  return true
 }
 if(fixture===-1&&key){
  if(nearFire8())fixture=2
  else if(nearWindow8())fixture=curtain8.sides[0].to===curtain8.sides[1].to?0:1
 }
 if(fixture<0)return false
 if(fixture<2){
  if(nearWindow8()){endTrip();toggleDrape8(fixture)}
  else driveTo(zones[8],8)
 }else if(nearFire8())takeLog8()
 else driveTo(zones[5],5)
 return true
}
let actionId8=''
function refreshActions8(){
 if(postUI12())return
 let which='',l=curtain8.sides[0],r=curtain8.sides[1]
 if(fuel8)which=fuel8.phase
 else if(walking&&!viewing&&!reading7&&!destination&&held<0&&id<0){
  if(door10.opening)which=''
  
  else if(switchReach10())which=seen10()?'seal10':door10.dark?'unlit10':'lit10'
  else if(door10.open&&player.x< -3&&Math.abs(player.z-3.1)<1.29&&Math.abs(delta(player.yaw,pi/2))<.56)which='enter10'
  else if(nearWindow8())which='window'+l.to+r.to+(r.at===1?'*':'')
  else if(nearFire8())which=refill8?'refill':'fire'
 }
 if(which===actionId8)return
 actionId8=which
 document.body.classList.toggle('fuel',!!fuel8)
 document.body.classList.toggle('near8',!!which)
 actions8.textContent=''
 const button=(label,fn,on=true)=>{
  const b=document.createElement('button');b.textContent=label
  b.onclick=fn;if(on)b.className='on';actions8.append(b)
 }
 const note=text=>{let b=document.createElement('div');b.className='note8';b.textContent=text;actions8.append(b)}
 if(which==='inside10'){
  button('В мастерскую',()=>driveTo(zones[0],0))
 }else if(which==='enter10'){
  button('Войти в комнату',()=>driveTo(zones[10],10))
 }else if(['lit10','unlit10','seal10'].includes(which)){
  if(seen10())button('Осмотреть печать',trySeal10)
  button(door10.dark?'Включить свет':'Выключить свет',flip10,!seen10())
 }else if(which.startsWith('window')){
  if(r.at===1){
   discover8(1)
   note('Кто встречает рассвет, даже если молчит?')
  }
  button(l.to?'Открыть левую':'Задвинуть левую',()=>toggleDrape8(0),!l.to)
  button(r.to?'Открыть правую':'Задвинуть правую',()=>toggleDrape8(1),!r.to)
 }else if(which==='fire')button('Взять полено',takeLog8)
 else if(which==='refill')note('Пополняем дровницу…')
 else if(which==='hold'){
  if(fuel8.marked)note('На коре выжжены книга и знак III')
  button('Подкинуть в огонь',()=>releaseLog8(true))
  button('Вернуть полено',()=>releaseLog8(false),false)
 }
}
function takeLog8(){
 if(fuel8||viewing||id>=0||!walking||held>=0||!nearFire8())return
 let original=logs8.slice().reverse().find(m=>m.visible)
 if(!original){freshRack11();original=logs8[logs8.length-1]}
 stop();endTrip();walkZoom=1;lod(false)
 const piece=original.clone()
 S.add(piece);original.getWorldPosition(piece.position);original.getWorldQuaternion(piece.quaternion)
 original.visible=false;mittens8.visible=true
 let marked=!!(quest8.bits&2)&&consumed8%3===2
 if(marked)markLog8(piece)
 fuel8={piece,original,marked,phase:'taking',time:performance.now(),home:piece.position.clone(),q:piece.quaternion.clone(),yaw:player.yaw,pitch:player.pitch}
 sub.textContent='✦  ДРОВНИЦА  ✦';title1.textContent='Берём полено'
 dirty=true;refreshActions8()
}
function releaseLog8(burn){
 let f=fuel8
 if(!f||!['hold','taking'].includes(f.phase)||burn&&f.phase!=='hold')return
 f.phase=burn?'throw':'put';f.time=performance.now()
 f.start=f.piece.position.clone();f.startQ=f.piece.quaternion.clone();f.startScale=f.piece.scale.x
 f.yaw=player.yaw;f.pitch=player.pitch
 if(burn){
  f.end=new V(4+.18*sin(consumed8*5),.96,-1.56)
  f.endQ=new T.Quaternion().setFromEuler(new T.Euler(.24,.38*cos(consumed8*3),.15*sin(consumed8*4)))
 }else {f.end=f.home;f.endQ=f.q}
 title1.textContent=burn?'Подкидываем в огонь':'Возвращаем в дровницу'
 refreshActions8();dirty=true
}
function animateHearth8(now){
 advanceDrapes8(now)
 boost8=stoked8?clamp(1-(now-stoked8)/16500,0,1):0
 heat8.value=boost8
 if(refill8&&now>=refill8){
  for(let log of logs8)log.visible=true
  refill8=0;dirty=true
 }
 for(let j=firePile8.length-1;j>=0;j--){
  let {piece,time}=firePile8[j],age=(now-time)/1000
  if(age>2.4)for(let child of piece.children)child.material=charred
  if(age>18){S.remove(piece);firePile8.splice(j,1);continue}
  piece.position.y=.968+(.052*j)-.13*ease7(age/4)
  piece.scale.setScalar(1-ease7((age-10)/8))
 }
 let f=fuel8
 if(f){
  let t=still?1:ease7((now-f.time)/(f.phase==='throw'?850:980))
  f.t=t
  const side=f.phase==='put'||f.phase==='taking'&&!still
  let look=side?Math.atan2(player.x-6.42,player.z+.65):Math.atan2(player.x-4,player.z+1.6)
  let down=-Math.atan2(eye-(side?.76:1.26),Math.hypot(player.x-(side?6.42:4),player.z+(side?.65:1.6)))
  const face=Math.atan2(player.x-4,player.z+1.6)
  if(f.phase==='taking'){
   let ease=sin(pi*t)**2
   player.yaw=f.yaw+delta(f.yaw,face)*t+delta(face,look)*.68*ease
   player.pitch=f.pitch+(-.46-f.pitch)*t+(down+.46)*ease
  }else if(f.phase!=='hold'){
   player.yaw=f.yaw+delta(f.yaw,look)*t
   player.pitch=f.pitch+(down-f.pitch)*t
  }
  lastYaw=player.yaw
  if(f.phase!=='hold')dirty=true
 }
 refreshActions8()
}
function poseLog8(now){
 const f=fuel8
 if(!f)return
 let {phase,piece,t}=f
 const v=Math.tan(C.fov*pi/360),scale=Math.min(.99,1.75*C.aspect*v),y=innerHeight<480?-.025:-.18
 const offset=new V(0,y*v+(still?0:.004*sin(now*.002)),-1.11)
 let handTarget=offset.applyQuaternion(C.quaternion).add(C.position)
 let grip=phase==='taking'?ease7(t*1.6):phase==='hold'?1:1-ease7(t*2.35)
 mittens8.position.copy(handTarget).add(new V(0,-(1-grip)*.71,0).applyQuaternion(C.quaternion))
 mittens8.scale.setScalar(scale*.233);mittens8.quaternion.copy(C.quaternion)
 heatLight8.position.copy(new V(-.21,.19,-.56).applyQuaternion(C.quaternion)).add(C.position)
 heatLight8.intensity=grip*.66
 if(phase==='taking'||phase==='hold'){
  let q=C.quaternion.clone().multiply(new T.Quaternion().setFromEuler(new T.Euler(-.014,-.085,.024)))
  piece.position.copy(f.home).lerp(handTarget,t)
  piece.position.y+=.16*sin(pi*t)
  piece.quaternion.copy(f.q).slerp(q,t)
  piece.scale.setScalar(1+(scale-1)*t)
  if(phase==='taking'&&t>=1){
   f.phase='hold'
   if(f.marked)discover8(4)
   sub.textContent=f.marked?found8():'✦  В РУКАХ  ✦'
   title1.textContent=f.marked?'Клеймо на полене':'Полено'
   refreshActions8()
  }
  return
 }
 piece.position.copy(f.start).lerp(f.end,t)
 piece.position.y+=(phase==='throw'?.36:.18)*sin(pi*t)
 piece.quaternion.copy(f.startQ).slerp(f.endQ,t)
 piece.scale.setScalar(f.startScale+(1-f.startScale)*t)
 if(t<1)return
 if(phase==='throw'){
  consumed8++
  try{localStorage.setItem(logProgress9,String(consumed8%9))}catch{}
  stoked8=now;boost8=heat8.value=1
  if(f.marked)while(piece.children.length>2)piece.remove(piece.children[2])
  firePile8.push({piece,time:now})
  if(firePile8.length>2)S.remove(firePile8.shift().piece)
  if(consumed8>=logs8.length-3)freshRack11()
 }else{S.remove(piece);f.original.visible=true}
 heatLight8.intensity=0;mittens8.visible=false;fuel8=null
 sub.textContent='✦  ПРОГУЛКА  ✦';title1.textContent='У камина'
 refreshActions8();dirty=true
}

// The snow games are independent of the workshop, including their replay.
const snow13={key:'winter-glade-v1',items:[false,false],slots:[0,0],hand:-1,choice:0,scene:null,lamp:0}
try{
 const s=JSON.parse(localStorage.getItem(snow13.key))
 if(s && Array.isArray(s.items)&&s.items.length===2&&s.items.every(v=>typeof v==='boolean')&&
    Array.isArray(s.slots)&&s.slots.length===2&&s.slots.every(v=>[0,1,2].includes(v))&&(!s.slots[0]||s.slots[0]!==s.slots[1])){
  snow13.items=s.items;snow13.slots=s.slots
 }
}catch{}
function dressed13(){return snow13.items.every(Boolean)}
function lit13(){return snow13.slots[0]===1&&snow13.slots[1]===2}
function score13(){return Number(lit13())+Number(dressed13())}
function store13(){
 const {items,slots}=snow13
 try{localStorage.setItem(snow13.key,JSON.stringify({items,slots}))}catch{}
 mail12.last='';dirty=true;badge9()
}
function resetGlade13(){
 Object.assign(snow13,{items:[false,false],slots:[0,0],hand:-1,choice:0,lamp:0})
 try{localStorage.removeItem(snow13.key)}catch{}
 mail12.last='';dirty=true
}

const mail12={key:'winter-parcels-v1',stock:[6,7,3,2,8,0],packed:[],sent:0,carry:-1,shut:false,lift:false,visited:false,inside:false,out:false,last:'',motion:null,cross:null,auto:false,stage:null,field:null}
function carrying12(){return mail12.carry>=0||mail12.lift}
function inPost12(){return walking&&id<0&&door10.open&&!door10.opening&&(mail12.out||player.x< -7.79)}
function savePost12(){
 if(travel16.preview){mail12.last='';dirty=true;return}
 let {packed,sent,carry,shut,lift,visited}=mail12
 try{localStorage.setItem(mail12.key,JSON.stringify({packed,sent,carry,shut,lift,visited}))}catch{}
 mail12.last='';badge9();dirty=true
}
if(door10.open)try{
 const {packed,sent,carry,shut,lift,visited}=JSON.parse(localStorage.getItem(mail12.key)||'{}')
 const valid=k=>Number.isInteger(k)&&k>=0&&k<6
 if(Array.isArray(packed)&&packed.every(valid)&&new Set(packed).size===packed.length&&Number.isInteger(sent)&&sent>=0&&sent<=3&&packed.length>=sent*2&&packed.length<=sent*2+2){
  const n=packed.length-sent*2
  mail12.packed=packed;mail12.sent=sent;mail12.visited=sent===3&&!!visited
  mail12.shut=n===2&&!!shut;mail12.lift=mail12.shut&&!!lift
  mail12.carry=valid(carry)&&!packed.includes(carry)&&n<2?carry:-1
 }
}catch{}
function badge12(){
 const m=mail12,won=m.visited&&score13()===2
 moon9.querySelector('span').textContent=won?'Дверь в дом':m.visited?'Поляна  ·  '+score13()+'/2':m.sent===3?'Портал открыт':'Подарки  ·  '+m.sent+'/3'
 moon9.querySelector('em').textContent=won?'Дом':m.visited?score13()+'/2':m.sent===3?'Портал':m.sent+'/3'
 moon9.classList.toggle('done9',won||m.sent===3)
 moon9.title=won?'Дверь в дом открыта':m.visited?'Огни поляны':'Полярная почта'
}
function clearPost12(){
 const m=mail12
 if(m.field)m.field.visible=false
 Object.assign(m,{out:false,carry:-1,lift:false,shut:false,sent:0,packed:[],visited:false,auto:false,inside:false,last:'',motion:null,cross:null})
 try{localStorage.removeItem(m.key)}catch{}
 room.visible=true
 document.body.classList.remove('post12','flight12','pass12','outdoor13')
}

const journal9=document.getElementById('journal9'),moon9=document.getElementById('moon9')
const clueCount9=()=>[1,2,4].filter(f=>quest8.bits&f).length
const badge9=()=>{
 document.body.classList.toggle('victory16',travel16.won)
 if(travel16.won){
  moon9.querySelector('span').textContent='Все места'
  moon9.querySelector('em').textContent='Места'
  moon9.setAttribute('aria-label','Все места')
  moon9.title='Выбрать место или вернуться к финалу'
  moon9.classList.add('done9')
  return
 }
 moon9.setAttribute('aria-label','Тайна мастерской')
 if(door10.open)return badge12()
 const won=door10.open,n=clueCount9()
 moon9.querySelector('span').textContent=won?'Квест пройден':quest8.bits===15?'Лунная печать':n?'Квест  ·  '+n+'/3':'Начать квест'
 moon9.querySelector('em').textContent=won?'Итог':quest8.bits===15?'Печать':n?n+'/3':'Квест'
 moon9.classList.toggle('done9',won)
 moon9.title=won?'Проход за шкафом открыт':quest8.bits===15?'Лунная печать найдена':'Тайна мастерской'
}
badge9()
function replay9(){
 if(travel16.won)reset16()
 resetGlade13();clearPost12()
 journal9.close()
 if(reading7)finishReading7()
 quest8.bits=0;backClue10.visible=false;lock10.resetSeal()
 settle10(false);door10.dark=false;door10.fade=door10.from=0
 try{localStorage.removeItem(door10.key)}catch{}
 try{localStorage.removeItem(quest8.key);localStorage.removeItem(logProgress9)}catch{}
 badge9()
 for(let s of curtain8.sides)s.from=s.at=s.to=0
 poseCurtains8(0,0);curtain8.value=0
 windowLight8.intensity=6;rim.intensity=.63
 for(let f of firePile8)S.remove(f.piece)
 firePile8.length=0
 for(let log of logs8)log.visible=true
 consumed8=refill8=stoked8=boost8=heat8.value=0
 actionId8='reset';go(0);refreshActions8()
 driveTo(zones[8],8)
}
function journalView9(confirm=false){
 if(door10.open&&!confirm)return journal12()
 const dialog=journal9,body=document.getElementById('intro9'),trail=document.getElementById('trail9')
 const clue=document.getElementById('clue9'),options=document.getElementById('choices9')
 const bits=quest8.bits,won=door10.open,seal=bits===15&&!won,n=clueCount9()
 const hanging=layout[15]>=0,burnt=consumed8%3
 const next=!(bits&1)?0:!(bits&2)?1:!(bits&4)?2:!(bits&8)?3:door10.dark?5:4
 const [riddle,tip,answer,step,place]=[
  [
   'За стеклом целый лес. А в мастерской живут две сестрицы, которые могут спрятать его целиком. Помогите им встретиться.',
   'У обеих бархатные платья в складку. На платье правой сестрицы вышит тот, кто будит солнце.',
   'Подойдите к окну. Задвиньте левую и правую шторы. На правой найдите красного петушка и цифру 1.',
   'К окну',8
  ],[
   'У алого певца с вышивки есть сладкий двойник. Вместо утренней песни он принёс записку. Куда же он её спрятал?',
   (hanging?'Красный гребешок мелькает среди зелёных иголок.':'Красный гребешок выглядывает из компании игрушек на столе.')+' Загляните певцу за спину.',
   'Возьмите конфету «Петушок» '+(hanging?'с ёлки':'со стола игрушек')+'. Поверните её пальцем или мышью на пол-оборота и прочтите надпись.',
   hanging?'К ёлке':'К столу игрушек',hanging?2:3
  ],[
   'У огня ждут три брата в рубашках из коры. Двое согреют дом, а третий покажет дорогу к сказке.',
   ['Братья лежат бок о бок у камина. Двух ждёт пламя, третьего задержите в руках.',
    'Один брат уже стал искрами. Второго ждёт та же участь. А вот третьего стоит разглядеть поближе.',
    'Два брата уже стали искрами. Следующего поберегите. На его рубашке осталось послание.'][burnt],
   ['По очереди подкиньте в камин два полена. Возьмите третье и рассмотрите знак на коре.',
    'Подкиньте в камин ещё одно полено. Возьмите следующее и рассмотрите знак на коре.',
    'Возьмите следующее полено и рассмотрите знак на коре. Больше подкидывать дров не нужно.'][burnt],
   'К камину',5
  ],[
   'У дерева много корней, а у каждой сказки всего один корешок. На каком из них повторяется знак с коры?',
   'Три золотые чёрточки на синем, как ночное небо, корешке. Внутри дремлет месяц.',
   'Снимите с полки синюю книгу «Лунная ночь» со знаком III и нажмите «Открыть». Подойдёт любой экземпляр.',
   'К книгам',7
  ],[
   'У месяца на странице есть брат. Он выходит лишь с наступлением ночи. Как позвать ночь одним щелчком?',
   'Загляните чуть правее книжного шкафа. Там маленький рычажок командует всеми лампами.',
   'Подойдите к выключателю справа от книжного шкафа и нажмите «Выключить свет». Над ним появится лунная печать.',
   'К выключателю',9
  ],[
   'Где день погас, там месяц засиял. Он помнит звезду со страницы. Сумеете снова собрать их вместе?',
   'Поднимите взгляд чуть выше рычажка. Коснитесь месяца. У каждого кусочка неба свой поворот.',
   'Над выключателем нажмите на лунную печать или выберите «Осмотреть печать». Поворачивайте части рисунка, пока не сложатся месяц и звезда.',
   'К печати',9
  ]
 ][next]
 function leave(){
  dialog.close()
  if(reading7)finishReading7()
 }
 function visit(index){
  leave()
  driveTo(zones[index],index)
 }
 const control=(name,fn,style)=>{
  const el=document.createElement('button');el.type='button';el.textContent=name;el.className=style;el.onclick=fn;options.append(el);return el
 }
 options.textContent='';clue.hidden=true;clue.textContent='';trail.textContent='';trail.hidden=confirm
 clue.setAttribute('aria-live','polite');clue.setAttribute('aria-atomic','true')
 dialog.querySelector('.caption9').textContent=confirm?'Ёлочные истории':won?'Ёлочные истории  ·  Финал':seal?'Ёлочные истории  ·  Лунный замок':n?'Найдено подсказок  ·  '+n+' из 3':'Ёлочные истории'
 document.getElementById('heading9').textContent=confirm?'Пройти квест заново?':won?'Тайный ход открыт':seal?'Лунная печать найдена':'Тайна мастерской'
 body.classList.toggle('story9',won&&!confirm)
 body.textContent=confirm?'Шкаф закроется, подарки вернутся на стол, а подсказки придётся найти снова. Роспись игрушек и украшения на ёлке сохранятся.':won?'Книжный шкаф отодвинулся. За ним горит одинокая лампа. Кому в этой комнате предстоит поселиться? Это уже другая история…':riddle
 trail.setAttribute('role','img');trail.setAttribute('aria-label','Найдено подсказок '+n+' из 3')
 for(let j=0;j<3;j++){
  if(j)trail.append(document.createElement('i'))
  const medallion=document.createElement('span'),found=!!(bits&(1<<j))
  medallion.classList.toggle('done9',found)
  medallion.textContent=found?'✦':['I','II','III'][j];trail.append(medallion)
 }
 if(confirm){
  control('Начать заново',replay9,'cta9')
  control('Отмена',()=>journalView9(),'quiet9').focus()
 }else if(won){
  const inside=player.x< -7.5
  control(inside?'В мастерскую':'В тайную комнату',()=>visit(inside?0:10),'cta9')
  control('Пройти ещё раз',()=>journalView9(true),'quiet9')
 }else{
  const search=control('Искать самому',leave,'cta9')
  const more=control('Ещё намёк',()=>{
   clue.hidden=false;clue.textContent=tip
   more.textContent='Показать ответ'
   more.onclick=()=>{
    clue.textContent=answer
    search.className='quiet9'
    const route=control(step,()=>visit(place),'cta9')
    options.prepend(route);more.remove()
    route.setAttribute('aria-describedby','clue9')
    route.focus({preventScroll:true});route.scrollIntoView({block:'nearest'})
   }
   more.scrollIntoView({block:'nearest'})
  },'quiet9 hint9')
  more.setAttribute('aria-controls','clue9')
  if(seal)control('Пройти ещё раз',()=>journalView9(true),'quiet9')
 }
 dialog.scrollTop=0
 if(!dialog.open)dialog.showModal()
 if(!confirm)options.firstElementChild.focus({preventScroll:true})
}

function openJournal9(){
 if(mail12.cross||mail12.motion)return
 if(door10.opening||lock10.open||journal9.open||fuel8||held>=0||(!reading7&&!walking)||id>=0)return
 stop();endTrip();journalView9()
}
moon9.onclick=()=>travel16.won?places16():openJournal9()
journal9.querySelector('.exit9').onclick=()=>journal9.close()
journal9.onclick=e=>{if(e.target===journal9)journal9.close()}
journal9.onclose=()=>{dirty=true;tick=performance.now()}

const lock10=document.createElement('dialog')
// A touch ending on the wall can generate its compatibility click *inside*
// the newly opened dialog. Only turn tiles on a fresh press or keyboard click.
let freshPress10=false
lock10.addEventListener('pointerdown',()=>{freshPress10=true},true)
lock10.addEventListener('click',e=>{
 if(e.detail&&!freshPress10){e.preventDefault();e.stopImmediatePropagation()}
},true)
function openLock10(){
 if(lock10.open)return
 if(lock10.classList.contains('sealed10'))lock10.resetSeal()
 freshPress10=false;lock10.showModal()
 lock10.querySelector('[data-turn]:not([data-turn="0"])')?.focus({preventScroll:true})
}
{
 const d=lock10
 d.id='lock10'
 d.setAttribute('aria-labelledby','title10')
 d.setAttribute('aria-describedby','rules10')
 // One engraving supplies both the four rotating tiles and the reference.
 const radial=(n,f)=>Array.from({length:n},(_,i)=>'<g transform="rotate('+360*i/n+' 256 256)">'+f(i)+'</g>').join('')
 const seal=`<svg xmlns="http://www.w3.org/2000/svg" width="768" height="768" viewBox="0 0 512 512">
 <defs>
  <linearGradient id="gold" x2=".28" y2="1"><stop stop-color="#fff5c3"/><stop offset=".29" stop-color="#ecc077"/><stop offset=".58" stop-color="#fff0ad"/><stop offset=".92" stop-color="#d89a4e"/><stop offset="1" stop-color="#f6ce7c"/></linearGradient>
  <linearGradient id="moon" x1=".02" y1=".1" x2=".8" y2=".96"><stop stop-color="#fff8d5"/><stop offset=".29" stop-color="#ffdd86"/><stop offset=".52" stop-color="#ffedac"/><stop offset=".84" stop-color="#eeb352"/><stop offset="1" stop-color="#ffe099"/></linearGradient>
  <radialGradient id="sky" cx=".62" cy=".35" r=".72"><stop stop-color="#24497b"/><stop offset=".46" stop-color="#15375b"/><stop offset=".92" stop-color="#0b2338"/><stop offset="1" stop-color="#051b31"/></radialGradient>
  <radialGradient id="halo"><stop stop-color="#fffadc"/><stop offset=".2" stop-color="#ffe7a2" stop-opacity=".5"/><stop offset=".54" stop-color="#ebc376" stop-opacity=".16"/><stop offset="1" stop-color="#f1bc72" stop-opacity="0"/></radialGradient>
  <radialGradient id="rim"><stop offset=".71" stop-color="#08232e"/><stop offset=".85" stop-color="#107375"/><stop offset=".92" stop-color="#09464e"/><stop offset="1" stop-color="#062631"/></radialGradient>
  <path id="ray" d="M0 -12Q1 -2 9 0Q1 2 0 12Q-1 2 -9 0Q-1 -2 0 -12Z"/>
  <path id="crescent" d="M221.46 113.96A143 143 0 1 0 367.56 316.52A125 125 0 0 1 221.46 113.96Z"/>
 </defs>
 <rect width="512" height="512" fill="url(#rim)"/>
 <g fill="none" stroke="url(#gold)">
  <rect x="10" y="10" width="492" height="492" rx="14" stroke-width="2.4"/>
  <circle cx="256" cy="256" r="235" stroke-width="4"/>
  <circle cx="256" cy="256" r="228" stroke-width="1.7"/>
  <circle cx="256" cy="256" r="199" stroke-width="3.2" fill="url(#sky)"/>
  <circle cx="256" cy="256" r="191" stroke-width="1.1"/>
 </g>
 ${radial(4,()=>'<path d="M96 22H156Q95 41 72 102Q47 141 23 156V98M78 80Q98 52 137 42M80 78Q52 98 42 137" stroke="#dec184" fill="none" stroke-width="1.6"/><path d="M75 75Q80 49 116 37Q100 63 75 75M75 75Q49 80 37 116Q63 100 75 75" fill="#52d2c2"/>')}
 ${radial(64,i=>i%8===0?'<path d="M256 25 269 42 256 59 243 42Z" fill="#08293f" stroke="#ffdb8d" stroke-width="2.6"/><path d="M256 31 263 42 256 53 249 42Z" fill="#74f6d5"/>':i%2?'<circle cx="256" cy="42" r="3.2" fill="#ffdb99"/>':'<path d="M256 32 261 42 256 52 251 42Z" fill="#5edbc9" stroke="#f4dc9e" stroke-width=".8"/>')}
 ${radial(48,i=>'<path d="M256 72v'+(i%4?5:12)+'" stroke="#81c6cc" stroke-width="1.6" opacity=".69"/>')}
 <g fill="#e1fff6">
 ${Array.from({length:94},(_,i)=>{const a=i*2.39996,r=175*Math.sqrt((i+.5)/94);return '<circle cx="'+(256+r*Math.cos(a)).toFixed(1)+'" cy="'+(256+r*Math.sin(a)).toFixed(1)+'" r="'+(i%3*.45+.73)+'" opacity="'+(i%2?.64:.91)+'"/>'}).join('')}
 </g>
 <use href="#crescent" y="5" fill="#91522b" stroke="#180e30" stroke-width="3"/>
 <use href="#crescent" fill="url(#moon)" stroke="#ffefb0" stroke-width="3.5" stroke-linejoin="round"/>
 <path d="M151 161A129 129 0 0 0 316 359" stroke="#ae6b2e" fill="none" stroke-width="2.2" stroke-dasharray="1 9" stroke-linecap="round"/>
 <path d="M174 139Q100 210 157 306" fill="none" stroke="#fffacc" stroke-width="4" stroke-linecap="round"/>
 <circle cx="341" cy="265" r="94" fill="url(#halo)"/>
 <circle cx="281" cy="187" r="51" fill="url(#halo)"/>
 <g fill="url(#gold)">
  <path d="M341 201 351 251 396 265 351 279 341 329 331 279 286 265 331 251Z" stroke="#fff7c0" stroke-width="2.5"/>
  <path d="M341 201V265L351 251ZM396 265H341L351 279ZM341 329V265L331 279ZM286 265H341L331 251Z" fill="#fffbd3"/>
  <path d="M310 234 341 255 372 234 351 265 372 296 341 275 310 296 331 265Z" fill="#fff9c6"/>
  <circle cx="341" cy="265" r="9" fill="#fff"/>
  <path d="M281 158Q285 183 305 187Q285 191 281 216Q277 191 257 187Q277 183 281 158Z" fill="#fff4b9"/>
 </g>
 <g fill="#78e5d4"><use href="#ray" x="217" y="217"/><use href="#ray" x="347" y="157"/><use href="#ray" x="263" y="126"/><use href="#ray" x="402" y="210"/><use href="#ray" x="229" y="299"/></g>
 </svg>`
 d.style.setProperty('--seal10','url("data:image/svg+xml;charset=utf-8,'+encodeURIComponent(seal)+'")')
 d.innerHTML=`<style>
 #lock10{--size10:min(352px,calc(100vw - 72px),max(152px,calc(100vh - 219px)));--size10:min(352px,calc(100vw - 72px),max(152px,calc(100dvh - 219px)));box-sizing:border-box;position:fixed;inset:0;margin:auto;padding:6px;max-width:96vw;max-height:96vh;max-height:96dvh;width:min(438px,94vw);overflow:auto;overscroll-behavior:contain;color:#fff4d8;background:radial-gradient(ellipse at 48% -15%,#2b605b,#103532 50%,#092528);border:1px solid #e8c385;border-radius:22px;box-shadow:0 24px 96px #0009;text-align:center;user-select:none;-webkit-tap-highlight-color:transparent}
 #lock10::backdrop{background:#031011af;backdrop-filter:blur(5px)}
 #lock10 *{box-sizing:border-box}
 #lock10 .frame10{display:grid;grid-template-areas:'intro' 'seal' 'actions';justify-items:center;align-items:center;gap:18px;padding:22px 10px 15px;border-radius:16px;border:1px solid #dcb77175}
 #lock10 .intro10{grid-area:intro}
 #lock10 h2{color:#ffebbe;font:normal clamp(23px,6.6vw,33px)/1.13 Georgia,serif;margin:3px 25px 8px;text-wrap:balance}
 #lock10 p{max-width:300px;padding:0 5px;font:15px/1.43 Arial,sans-serif;color:#f5ebd7;text-wrap:balance;margin:auto;text-shadow:none}
 #lock10 button{padding:0;margin:0;background:none;color:#ffdf9c;touch-action:manipulation;cursor:pointer;font:15px Arial,sans-serif;backdrop-filter:none}
 #lock10 button:focus-visible{outline:2px solid #fff;outline-offset:3px;z-index:2}
 #lock10 .exit10{position:absolute;top:10px;right:9px;display:grid;place-items:center;width:42px;height:42px;border:0;color:#ffe8b5}
 #lock10 .exit10:hover,#lock10 .sample10:hover{background:#ffe5a616}
 #lock10 .board10{grid-area:seal;position:relative;width:var(--size10);height:var(--size10);display:grid;grid-template:1fr 1fr / 1fr 1fr;gap:4px;padding:4px;border-radius:17px;background:#04181c;box-shadow:0 0 0 1px #b58b51,0 6px 21px #0012118a;transition:box-shadow .3s ease}
 #lock10 .tile10{position:relative;overflow:hidden;border:0;border-radius:10px;background:#092839;box-shadow:0 0 0 1px #ba945661}
 #lock10 .art10,#lock10 .example10{display:block;position:absolute;inset:0;pointer-events:none;background-image:var(--seal10);background-size:200% 200%;background-repeat:no-repeat;transition:transform .26s cubic-bezier(.22,.77,.31,1),filter .2s}
 #lock10 .tile10 svg{position:absolute;width:18%;height:18%;min-width:19px;min-height:19px;pointer-events:none;background:#082a32;border:1px solid #e5c27c;border-radius:50%;padding:2.6%;color:#ffedc0}
 #lock10 .tile10:nth-child(odd) svg{left:6%}
 #lock10 .tile10:nth-child(even) svg{right:6%}
 #lock10 .tile10:nth-child(-n+2) svg{top:6%}
 #lock10 .tile10:nth-child(n+3) svg{bottom:6%}
 #lock10 [data-turn="0"]{cursor:default}
 #lock10 [data-turn="0"] svg{background:#093d3d;color:#a1ffdb;border-color:#78daba}
 #lock10 [data-turn="0"] .turn10,#lock10 [data-turn]:not([data-turn="0"]) .ok10{display:none}
 @media(hover:hover){#lock10 .tile10:not([data-turn="0"]):hover .art10{filter:brightness(1.23)}}
 #lock10 .tile10:not([data-turn="0"]):active .art10{filter:brightness(1.4)}
 #lock10 .actions10{grid-area:actions;display:flex;align-items:center;justify-content:space-between;width:var(--size10);gap:8px;font:15px/1.4 Arial,sans-serif;color:#cbf4e3}
 #lock10 .sample10{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:42px;padding:7px 15px;border-color:#cda762aa}
 #lock10 .sample10[aria-pressed=true]{background:#ffdfaa;color:#242017}
 #lock10 .example10{display:none;pointer-events:auto;inset:4px;background-size:100% 100%;border-radius:11px;cursor:pointer;z-index:3}
 #lock10.preview10 .example10{display:block}
 #lock10.sealed10 .board10{box-shadow:0 0 1px 2px #f4c27e,0 0 38px #fdbd7188}
 #lock10.sealed10 .tile10 svg{opacity:0;transition:opacity .2s}
 #lock10.sealed10 .example10{display:block;animation:glowSeal10 .75s both .2s}
 #lock10.sealed10 .sample10{display:none}
 #lock10.sealed10 .actions10{justify-content:center;min-height:42px;color:#ffe6aa;font:21px Georgia,serif}
 @keyframes glowSeal10{0%{opacity:0}48%{opacity:1;filter:brightness(1.46)}100%{opacity:1;filter:brightness(1.07)}}
 @media(max-width:370px),(max-height:540px){
  #lock10 .frame10{gap:12px;padding:15px 7px 10px}
  #lock10 h2{font-size:23px;margin:3px 23px 7px}
  #lock10 .actions10,#lock10 .sample10,#lock10 p{font-size:14px}
  #lock10 .sample10{padding:6px 10px;gap:5px}
 }
 @media(max-height:540px) and (min-width:510px){
  #lock10{--size10:min(338px,calc(54vw - 25px),calc(100vh - 65px));--size10:min(338px,calc(54vw - 25px),calc(100dvh - 65px));width:min(638px,96vw)}
  #lock10 .frame10{grid-template-areas:'seal intro' 'seal actions';grid-template-columns:var(--size10) 1fr;padding:12px;gap:12px}
  #lock10 .intro10{align-self:end}
  #lock10 .actions10{align-self:start;flex-direction:column-reverse;width:auto;gap:12px}
  #lock10 h2{margin:0 0 8px;font-size:clamp(21px,4vw,27px)}
  #lock10 .exit10{top:6px;right:6px}
 }
 @media(max-height:540px) and (max-width:509px){
  #lock10{--size10:min(calc(100vw - 56px),max(148px,calc(100vh - 176px)));--size10:min(calc(100vw - 56px),max(148px,calc(100dvh - 176px)))}
  #lock10 .frame10{gap:8px;padding:9px 5px}
  #lock10 .actions10{width:min(258px,100%)}
 }
 @media(prefers-reduced-motion:reduce){#lock10 *,#lock10.sealed10 .example10{transition:none!important;animation:none!important}}
 </style>
 <section class="frame10">
 <div class="intro10"><h2 id="title10">Лунная печать</h2>
 <p id="rules10">Нажимайте на части рисунка, чтобы повернуть их и собрать печать.</p></div>
 <div class="board10" role="group" aria-label="Соберите месяц и звезду"><div class="example10" role="img" aria-label="Золотой месяц слева, большая звезда справа."></div></div>
 <div class="actions10"><button type="button" class="sample10" aria-pressed="false">
 <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M1 12Q12 -4 23 12Q12 28 1 12Z"/><circle cx="12" cy="12" r="3.4"/></svg>
 <span>Образец</span></button><span class="score10" role="status"></span></div>
 <button type="button" class="exit10" aria-label="Закрыть головоломку"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M5 5L19 19M19 5L5 19"/></svg></button>
 </section>`
 const get=name=>d.querySelector('.'+name+'10')
 const board=get('board'),example=get('example'),sample=get('sample'),score=get('score')
 const pieces=['Верхняя левая','Верхняя правая','Нижняя левая','Нижняя правая'].map((name,i)=>{
  const tile=document.createElement('button')
  tile.type='button';tile.className='tile10'
  tile.innerHTML=`<span class="art10" style="background-position:${i%2*100}% ${i>1?100:0}%"></span><svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.5"><path class="turn10" d="M20 11A8 8 0 1 0 18 18M20 4V11H13"/><path class="ok10" d="M4 13L9 18L20 6"/></svg>`
  board.insertBefore(tile,example)
  const set=n=>{
   const turn=n%4
   tile.dataset.turn=turn
   tile.firstElementChild.style.transform='rotate('+n*90+'deg)'
   tile.setAttribute('aria-disabled',String(!turn))
   tile.setAttribute('aria-label',name+' часть. '+(turn?'Повернуть по часовой стрелке':'На месте'))
  }
  tile.onclick=()=>{
   const n=+tile.dataset.turn
   if(!n||!d.open||d.classList.contains('preview10'))return
   set(n+1);check()
  }
  return {tile,set}
 })
 let timer=0
 function preview(on){
  d.classList.toggle('preview10',on)
  sample.setAttribute('aria-pressed',String(on))
  sample.querySelector('span').textContent=on?'К игре':'Образец'
  for(const {tile} of pieces)tile.inert=on
 }
 function check(){
  const done=pieces.filter(p=>p.tile.dataset.turn==='0').length
  score.textContent=done===4?'Печать собрана!':'На месте '+done+' из 4'
  if(done<4)return
  d.classList.add('sealed10')
  timer=setTimeout(()=>d.close(),matchMedia('(prefers-reduced-motion: reduce)').matches?410:1080)
 }
 d.resetSeal=()=>{
  d.classList.remove('sealed10')
  pieces.forEach((p,i)=>p.set([3,2,1,3][i]))
  check()
 }
 d.resetSeal()
 sample.onclick=()=>preview(!d.classList.contains('preview10'))
 example.onclick=()=>preview(false)
 get('exit').onclick=()=>d.close()
 d.addEventListener('keydown',e=>{
  e.stopPropagation()
  if(e.key==='Escape'){e.preventDefault();d.close();return}
  if(e.repeat&&(e.key==='Enter'||e.key===' '))e.preventDefault()
  const i=pieces.findIndex(p=>p.tile===e.target)
  if(i>=0&&['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)){
   e.preventDefault();pieces[i^(e.key==='ArrowLeft'||e.key==='ArrowRight'?1:2)].tile.focus()
  }
 })
 for(const type of ['keyup','keypress','click','pointerdown','pointermove','pointerup','pointercancel','wheel','touchstart','touchend','touchmove'])d.addEventListener(type,e=>e.stopPropagation())
 d.addEventListener('close',()=>{
  clearTimeout(timer);preview(false)
  dirty=true;refreshActions8()
  if(d.classList.contains('sealed10'))unlock10()
 })
 document.body.append(d)
}

function draw(now){
if(home14State.frame)return
if(map16.open||lock10.open||journal9.open||workshop.failed()||!firstDraw&&!workshop.playing())return
let dt=clamp((now-tick)*.001,0,.135);tick=now
if(walking&&!viewing&&!fuel8&&!door10.opening&&!mail12.cross&&!mail12.motion)update(dt);swing(now);lightRoom10(now);animateHearth8(now)
if(walking&&!viewing&&(destination||walkingAmount>.18||drag||keys.size||Math.hypot(...stick)>0)){stable=now;lod(true)}
else if(!walking||now-stable>150)lod(false)
if(!dirty&&(id>=0||viewing&&now-handStart>640||now-prevTime<(cpu?145:45)))return
dirty=false;prevTime=now
let a=C.aspect
if(id<0&&!viewing&&!mail12.out)weather(now*.001)
C.fov=angle17(a);C.updateProjectionMatrix()
if(walking){
pan12(now);doorway14(now);let swingSide=sway*.03*sin(stepCycle)
C.position.set(player.x+cos(player.yaw)*swingSide,height14()+table17()+sway*(.026*sin(2*stepCycle)+.004*sin(4*stepCycle)),player.z-sin(player.yaw)*swingSide)
C.rotation.set(player.pitch+sway*.003*cos(stepCycle*2),player.yaw+sway*.003*sin(stepCycle),still?0:turnLean+.005*sway*sin(stepCycle),'YXZ')
}else if(painting){artView11()}else if(id>=0){let dist=Math.max(5.7,2.77/a)/mag
if(portraitItem17.matches){
 const {mid,span}=itemSpace17()
 const boxHeight=id<N?3.11:id<bagStart11?2.54:2.34
 const boxWidth=id>=bagStart11?1.49:1.41
 dist=(.23+Math.max(boxHeight*6/span,boxWidth/a)/(2*Math.tan(C.fov*pi/360)))/mag
 C.setViewOffset(innerWidth,innerHeight,0,innerHeight*.5-mid,innerWidth,innerHeight)
}else if(C.view?.enabled)C.clearViewOffset()
C.position.set(0,0,dist);C.lookAt(0,0,0);if(loc==3&&id<N){show.rotation.set(0,0,0);let o=show.children[0];o.rotation.set(el,az,0,'YXZ');o.position.z=Math.abs(sin(az))*.5+Math.abs(sin(el))*1.6}else show.rotation.set(el,az,0,'YXZ')}
else{
let v=new V(0,2.42,2.9),dist=Math.max(17,21.8/a)/mag
C.position.copy(v).add(new V(sin(az)*cos(el),sin(el),cos(az)*cos(el)).multiplyScalar(dist));C.lookAt(v)
back.visible=C.position.z> -2.35;walls.forEach((p,j)=>p.visible=j===1?C.position.z<9:C.position.x*(j-1)<7.3)
bags.visible=C.position.z<7.64||Math.abs(C.position.x)>5||el>.58
}
poseLog8(now)
renderPost12(now)
renderRoom()
if(firstDraw&&!gl.isContextLost()&&!workshop.failed()){
 firstDraw=false
 workshop.firstFrame()
}
if(reading7){drawBook7(now);return}
if(held>=0){handView(now);drawSpots();if(held===15&&viewing)trackRooster11()}
if(!inPost12()&&walking&&held<0&&!fuel8&&!door10.opening&&now-hoverTime>110){
hoverTime=now;focus=pick(innerWidth/2,innerHeight/2);near.textContent=focus&&!destination?(focus.userData.book!=null?'«'+bookTitles7[focus.userData.book]+'»':data[focus.userData.id][0])+(matchMedia('(pointer:coarse)').matches?'':'  ·  F'):''
}}
onresize=relayout17
canvas.onpointerdown=e=>{
if(fuel8){useFixture8(e.clientX,e.clientY);return}
if(mail12.motion||mail12.cross||door10.opening||lock10.open||journal9.open||drag||reading7&&reading7.phase!=='hold')return
canvas.setPointerCapture(e.pointerId);if(painting){stroke(e,true);return}
endTrip();drag=[e.clientX,e.clientY,viewing?spinY:walking?player.yaw:az,viewing?spinX:walking?player.pitch:el,e.pointerId]}
canvas.onpointermove=e=>{if(painting&&e.buttons){stroke(e,false);return}if(!drag||drag[4]!=e.pointerId)return
let dx=e.clientX-drag[0],dy=e.clientY-drag[1]
if(viewing){spinY=drag[2]+dx*.013;spinX=drag[3]+dy*.011;dirty=true;return}
if(walking){
let scale=(e.pointerType==='touch'?(phone17.matches?.0041:.006):.004)/walkZoom
player.yaw=drag[2]-dx*scale;player.pitch=clamp(drag[3]-dy*scale*(phone17.matches&&e.pointerType==='touch'?.78:1),-1.47,1.37)
}else{
az=id<0?drag[2]-dx*.007:drag[2]+dx*.011
el=id<0?clamp(drag[3]+dy*.005,.03,1.53):drag[3]+dy*.01}
dirty=true}
canvas.onpointerup=e=>{
if(painting){if(e.pointerId===brush11?.pointer)endStroke11();return}
let d=drag;if(!d||d[4]!=e.pointerId)return
drag=null;if(id>=0||Math.hypot(e.clientX-d[0],e.clientY-d[1])>7)return
if(reading7){
 const r=reading7,rr=new T.Raycaster()
 rr.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},handCamera)
 if(rr.intersectObject(r.body,true).length)turnBook7(r.angle<.5)
 return
}
if(viewing)return
if(held>=0){
 if(showHooks){
 let best=Infinity,idx=-1
 markers.forEach((b,j)=>{if(b.style.display!='grid')return;let a=b.getBoundingClientRect(),dist=Math.hypot(e.clientX-a.left-a.width/2,e.clientY-a.top-a.height/2);if(dist<best){best=dist;idx=j}})
 if(idx>=0&&best<30)return choose(idx)
 }
 if(e.clientX>innerWidth*.7&&e.clientY>innerHeight*.49){viewing=true;updateCarry();return}
}
if(inPost12()&&held<0&&touchPost12(e.clientX,e.clientY))return
let o=pick(e.clientX,e.clientY);if(o&&held<0)return inspect(o)
if(useFixture8(e.clientX,e.clientY))return
if(walking){
let hit=ray.intersectObjects(door10.open?[ground,annexFloor10]:[ground],false)[0]
if(hit&&door10.open&&((player.x< -7.5)!==(hit.point.x< -7.5))){
 const p=hit.point,z=player.z+(p.z-player.z)*(-7.5-player.x)/(p.x-player.x)
 if(Math.abs(z-3.1)>1.21)return
}
if(hit){
let b=hit.point
let ob=ray.intersectObjects(blockers,false)[0]
if(ob&&ob.distance<hit.distance){let p=ob.object;while(p&&p!==fp&&p!==bags&&!tables.includes(p))p=p.parent;if(p){let k=p===fp?5:p===bags?4:p===tables[0]?1:3;driveTo(zones[k],k);return}}
if(allowed(b.x,b.z))driveTo({x:b.x,z:b.z})
else if(inPost12())return
else if(b.z<-.45&&b.x>2)driveTo(zones[5],5);else if(Math.hypot(b.x,b.z+.28)<2.36)driveTo(zones[2],2)
}}
}
canvas.onpointercancel=()=>{drag=null;endStroke11()}
canvas.onlostpointercapture=e=>{if(brush11?.pointer===e.pointerId)endStroke11()}
addEventListener('pagehide',endStroke11)
canvas.onwheel=e=>!mail12.cross&&!mail12.motion&&!door10.opening&&!fuel8&&zoom(Math.exp(-e.deltaY*.001))
pad.onpointerdown=e=>{joyId=e.pointerId;pad.setPointerCapture(joyId);pad.onpointermove(e)}
pad.onpointermove=e=>{if(joyId!==e.pointerId)return
let r=pad.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,z=(e.clientY-r.top)/r.height-.5,dist=Math.max(.31,Math.hypot(x,z))
stick=[x/dist,z/dist];knob.style.transform='translate('+stick[0]*31+'px,'+stick[1]*31+'px)';if(Math.hypot(x,z)<.06)stick=[0,0]}
pad.onlostpointercapture=()=>{joyId=null;stick=[0,0];knob.style.transform=''}
onkeydown=e=>{
if(home14State.frame)return
if(painting&&(e.ctrlKey||e.metaKey)&&e.code==='KeyZ'){e.preventDefault();undoButton11?.click();return}
if(mail12.motion||mail12.cross||door10.opening||lock10.open||journal9.open||!workshop.playing()||album.open||e.altKey||e.ctrlKey||e.metaKey||e.target.tagName=='INPUT')return
if(fuel8){
 if(e.key==='Escape')releaseLog8(false)
 else if(!e.repeat&&e.code==='KeyF')releaseLog8(true)
 return
}
if(reading7){
 if(e.key==='Escape'){e.preventDefault();returnBook7();return}
 if(e.target.tagName==='BUTTON'&&(e.code==='Enter'||e.code==='Space'))return
 if((e.code==='KeyF'||e.code==='Enter'||e.code==='Space')&&!e.repeat&&reading7.phase==='hold'){
  e.preventDefault();turnBook7(reading7.angle<.5)
 }
 if(e.key.startsWith('Arrow')){e.preventDefault();spinY+=e.key==='ArrowRight'?.14:e.key==='ArrowLeft'?-.14:0;spinX+=e.key==='ArrowDown'?.14:e.key==='ArrowUp'?-.14:0;dirty=true}
 return
}
if(painting){
 if(e.key==='Escape')go(1,id)
 return
}
if(held>=0&&e.key=='Escape'){cancelHeld();return}if(viewing){if(e.code=='Enter')toTree();return}
if(e.key=='Escape'){if(id>=0)returnToRoom();else if(walking)endTrip();else go(0);return}
if(walking){
if(e.code=='KeyF'&&!e.repeat){if(inPost12()&&touchPost12(innerWidth/2,innerHeight/2,true))return;let item=pick(innerWidth/2,innerHeight/2);if(item)inspect(item);else useFixture8(innerWidth/2,innerHeight/2,true);return}
if(['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','PageUp','PageDown'].includes(e.code))e.preventDefault()
keys.add(e.code);return}
if(e.key=='ArrowRight'||e.key=='ArrowLeft'){let d=e.key=='ArrowRight'?1:-1;id>=0?step(d):(az+=d*.2,dirty=true)}}
onkeyup=e=>keys.delete(e.code)
onblur=()=>{endStroke11();stop();endTrip()}
// Both ornaments face +Z. All coordinates, including the contact shadows, are local.
function deer12(parent,seated=false){
 const root=new T.Group,stand=new T.Group,head=new T.Group,body=new T.Group
 root.add(stand);stand.add(body)
 let seed12=518873
 const rnd=()=>((seed12=Math.imul(seed12,1664525)+1013904223>>>0)/4294967296)
 const tau=Math.PI*2,polar=(a,b)=>a+(b-a)*rnd()
 const tan=0xab754e,fawn=0xbe8f65,cream=0xfff0d7,mocha=0x5c3325,chestnut=0x643229
 const plush=0x9a7453,suede=0x75442d,espresso=0x391e1a,thread=0x462421
 function swatch(w,h,paint,repeat=true){
  const {g,t}=surface(w,h)
  paint(g,w,h)
  if(repeat)t.wrapS=t.wrapT=T.RepeatWrapping
  t.anisotropy=2;t.needsUpdate=true
  return t
 }
 function fibres(g,w,h,count){
  for(let i=0;i<count;i++){
   g.fillStyle=rnd()>.44?'#3b21121a':'#ffffff53'
   g.fillRect(rnd()*w,rnd()*h,polar(.45,1.3),polar(1,5))
  }
 }
 function material(map,shine=5,spec=0x171111,extra={}){
  return new T.MeshPhongMaterial({map,vertexColors:true,shininess:shine,specular:spec,...extra})
 }
 if(!deer12.fabrics){
  const pile=swatch(192,192,(g,w,h)=>{
   g.fillStyle='#fffcf8';g.fillRect(0,0,w,h);fibres(g,w,h,15200)
  })
  const check=swatch(256,256,(g,w,h)=>{
   g.fillStyle='#fcf1dc';g.fillRect(0,0,w,h)
   for(let j=0;j<2;j++){
    for(let i of [64,192]){
     g.fillStyle='#29262a';g.fillRect(i-8,0,16,h)
     g.fillStyle='#635651';g.fillRect(i-13,0,2,h);g.fillRect(i+11,0,2,h)
     g.fillStyle='#eedac478'
     for(let k=0;k<h;k+=9)g.fillRect(i-8,k,16,2)
    }
    g.translate(w,0);g.rotate(Math.PI*.5)
   }
   fibres(g,w,h,10500)
  })
  const quilt=swatch(256,256,(g,w,h)=>{
   g.fillStyle='#fff9ee';g.fillRect(0,0,w,h)
   for(let x=-256;x<512;x+=128)for(let s of [-1,1]){
    g.beginPath();g.moveTo(x,0);g.lineTo(x+s*256,256)
    for(let [width,color] of [[15,'#98745417'],[8,'#97695021'],[3,'#b2856250']]){
     g.strokeStyle=color;g.lineWidth=width;g.stroke()
    }
    g.setLineDash([6,4]);g.strokeStyle='#fffce7';g.lineWidth=1.6;g.stroke();g.setLineDash([])
   }
   fibres(g,w,h,6900)
  })
  deer12.fabrics={
   soft:material(pile,6,0x151110,{bumpMap:pile,bumpScale:.0018}),
   tartan:material(check),padded:material(quilt,10,0x251d16,{bumpMap:quilt,bumpScale:.006}),
   lacquer:material(null,38,0x7d5946),beads:material(null,72,0xb7abad),
   fuzz:material(null,3,0x090604,{side:T.DoubleSide}),
   shade:new T.MeshBasicMaterial({map:fade,vertexColors:true,transparent:true,opacity:.86,depthWrite:false})
  }
 }
 const {soft,tartan,padded,lacquer,beads,fuzz,shade}=deer12.fabrics
 seed12=seated?42147:14201
 // One indexed buffer per material and pivot. Nothing is rebatched during animation.
 let pivot=body
 const batches=new Map()
 function put(geo,mat,hex,repeatX=1,repeatY=1){
  if(!batches.has(pivot))batches.set(pivot,new Map())
  const store=batches.get(pivot)
  if(!store.has(mat))store.set(mat,{p:[],n:[],uv:[],rgb:[],ix:[]})
  const b=store.get(mat),offset=b.p.length/3,colour=new T.Color(hex)
  const {position:p,normal:n,uv,color}=geo.attributes
  for(let i=0;i<p.count;i++){
   b.p.push(p.getX(i),p.getY(i),p.getZ(i));b.n.push(n.getX(i),n.getY(i),n.getZ(i))
   b.uv.push(uv?uv.getX(i)*repeatX:0,uv?uv.getY(i)*repeatY:0)
   const lightness=mat===shade?1:(.94+.08*n.getY(i))*(color?color.getX(i):1)
   b.rgb.push(colour.r*lightness,colour.g*lightness,colour.b*lightness)
  }
  if(geo.index){for(let i of geo.index.array)b.ix.push(i+offset)}
  else for(let i=0;i<p.count;i++)b.ix.push(i+offset)
 }
 function oval(x,y,z,a,b,c,hue,mat=soft,rz=0,rx=0,steps=14){
  const geo=new T.SphereGeometry(1,steps,Math.max(5,Math.round(steps*.68)))
  geo.scale(a,b,c).rotateX(rx).rotateZ(rz).translate(x,y,z)
  put(geo,mat,hue,mat===tartan?6:1,mat===tartan?2:1)
 }
 function profile(points,zScale,hue,mat,repeatX=1,period=.22){
  const g=new T.LatheGeometry(points.map(([x,y])=>new T.Vector2(x,y)),24)
  g.scale(1,1,zScale)
  const p=g.attributes.position
  for(let i=0;i<p.count;i++)g.attributes.uv.setY(i,p.getY(i)/period)
  put(g,mat,hue,repeatX)
 }
 // Variable-radius curves for limbs, straps and the three tines of each antler.
 function stem(points,r,hue,mat=soft,sides=7,segments=points.length*2,flat=1,u=1,v=1){
  const path=new T.CatmullRomCurve3(points.map(q=>new V(...q)))
  const geo=new T.TubeGeometry(path,segments,1,sides),p=geo.attributes.position
  for(let j=0;j<=segments;j++){
   const t=j/segments,o=path.getPointAt(t),rad=typeof r==='number'?r:r(t)
   for(let k=0;k<=sides;k++){
    const i=j*(sides+1)+k
    p.setXYZ(i,o.x+(p.getX(i)-o.x)*rad,o.y+(p.getY(i)-o.y)*rad,o.z+(p.getZ(i)-o.z)*rad*flat)
   }
  }
  if(flat!==1||typeof r!=='number')geo.computeVertexNormals()
  put(geo,mat,hue,u,v)
 }
 function patch(x,y,z,w,d){
  put(new T.PlaneGeometry(w,d).rotateX(-Math.PI/2).translate(x,y,z),shade,0x270f08)
 }
 // Short tapered tufts break the outline of the pile without transparent sprites.
 function fur(x,y,z,a,b,c,len,count,tint=plush){
  oval(x,y,z,a,b,c,tint)
  const pos=[],norm=[],value=[]
  for(let i=0;i<count;i++){
   const phi=tau*rnd(),ny=polar(-1,1),rad=Math.sqrt(1-ny*ny),nx=rad*cos(phi),nz=rad*sin(phi)
   const xx=x+nx*a*.965,yy=y+ny*b*.965,zz=z+nz*c*.965
   const l=len*polar(.45,1.17),s=polar(.08,.26)*len,br=polar(.45,1.7)
   const vx=cos(phi+1.57)*s,vy=polar(-s,s),vz=sin(phi+1.57)*s
   pos.push(xx-vx,yy-vy,zz-vz,xx+vx,yy+vy,zz+vz,
    xx+l*(nx+polar(-.32,.32)),yy+l*(ny-.25+polar(-.3,.3)),zz+l*(nz+polar(-.25,.25)))
   for(let n=0;n<3;n++)norm.push(nx,ny,nz)
   value.push(.57*br,.57*br,1.5*br)
  }
  const g=new T.BufferGeometry
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('normal',new T.Float32BufferAttribute(norm,3))
  g.setAttribute('color',new T.Float32BufferAttribute(value,1))
  put(g,fuzz,tint)
 }
 if(seated){
  pivot=stand
  // Snow-covered firs, stars and windows across both gift boxes.
  const landscape=swatch(768,256,(g,w,h)=>{
   g.fillStyle='#145353';g.fillRect(0,0,w,h)
   const poly=(colour,pts)=>{
    g.fillStyle=colour;g.beginPath();pts.forEach(([x,y])=>g.lineTo(x,y));g.closePath();g.fill()
   }
   for(let i=0;i<248;i++){
    const x=rnd()*w,y=rnd()*196,d=polar(1,4)
    g.fillStyle=i%4?'#ffe8cd':'#edb75c';g.fillRect(x,y,d,d)
    if(i%13===0){g.fillRect(x-5,y,13,d);g.fillRect(x,y-5,d,13)}
   }
   for(let x=0;x<w;x++){
    const y=188+9*sin(tau*x/w*3)
    g.fillStyle='#e7f2f1';g.fillRect(x,y,1,256-y)
   }
   for(let x=42;x<768;x+=84){
    if((x-42)%252===84){
     g.fillStyle='#a4523b';g.fillRect(x-37,143,74,63)
     poly('#e3ab6d',[[x-37,143],[x,109],[x+37,143]])
     poly('#fffcf4',[[x-49,149],[x,99],[x+48,148],[x+38,151],[x,116],[x-39,152]])
     g.fillStyle='#ffe2a0'
     for(let dx of [-26,13])for(let dy of [154,168])g.fillRect(x+dx,dy,13,11)
    }else{
     const top=polar(30,104)
     g.fillStyle='#553421';g.fillRect(x-5,143,10,66)
     for(let j=2;j>=0;j--){
      const y=top+j*(180-top)/3,d=26+9*j
      poly(j===1?'#287666':'#0a403b',[[x-d,y+63],[x,y],[x+d,y+63]])
      poly('#f5fcf9',[[x-d*.65,y+42],[x,y],[x+d*.65,y+42],[x,y+27]])
     }
    }
   }
   for(let y of [10,239]){g.fillStyle='#efc483';g.fillRect(0,y,w,4)}
  })
  const paper=material(landscape)
  function box12(x,y,z,w,h,d,colour,mat=soft){
   put(new T.BoxGeometry(w,h,d).translate(x,y,z),mat,colour)
  }
  patch(.08,.004,.09,1.93,1.6)
  box12(.135,.153,.016,1.75,.304,1.25,0xffffff,paper)
  box12(.135,.317,.016,1.784,.097,1.288,0xfffcf6)
  const lid=swatch(512,384,(g,w,h)=>{
   g.fillStyle='#cee5e8';g.fillRect(0,0,w,h)
   g.translate(w,0);g.rotate(Math.PI/2)
   g.drawImage(landscape.image,0,77,592,197)
   g.fillStyle='#984338';g.textAlign='center'
   g.font='italic 22px Georgia, serif';g.fillText('Счастья',192,27)
   g.font='bold 30px Georgia, serif';g.fillText('В НОВОМ ГОДУ!',192,61)
  },false)
  put(new T.PlaneGeometry(1.695,1.201).rotateX(-Math.PI/2).translate(.135,.367,.016),material(lid),0xffffff)
  const cap=(r,y,h,hue,mat=soft,repeat=1)=>{
   const geo=new T.CylinderGeometry(r,r,h,40,1,mat===paper)
   put(geo.translate(-.145,y,.061),mat,hue,repeat)
  }
  patch(-.145,.382,.061,1.65,1.43)
  cap(.621,.575,.396,0xffffff,paper,4)
  cap(.623,.398,.04,0xfdf6e8)
  cap(.647,.742,.101,0xfffdfa)
  cap(.649,.712,.011,0xca9d62)
  cap(.585,.794,.006,0xd3e5e3)
  body.position.set(-.145,0,.098)
  pivot=body
  patch(0,.801,0,1.12,.87)
 }else patch(0,.003,.045,1.27,.99)
 // The bib has its own check alignment, independent of the two short trouser legs.
 oval(0,1.339,0,.285,.382,.238,tan,soft,0,0,22)
 profile([[0,.786],[.161,.788],[.28,.838],[.325,.937],[.332,1.016],[.31,1.14],[.278,1.242],[.253,1.245],[.251,1.213]],.91,0xffffff,tartan,9,.123)
 for(let d of [-1,1]){
  const knee=seated?.558:.041
  const thigh=[[d*.144,.974,.02],[d*.167,seated?.966:.866,knee*.62],[d*.177,seated?.909:.738,knee]]
  stem(thigh,t=>.153-.039*t,0xffffff,tartan,14,9,1,seated?4:2,6)
  oval(d*.17,seated?.911:.748,knee,.121,.092,.116,0xffffff,tartan,0,0,14)
  const sx=d*(seated?.222:.166),fz=seated?.713:.028
  stem([[d*.176,seated?.929:.75,knee],[d*.18,seated?.678:.57,fz-.008],[sx,seated?.408:.216,fz]],t=>.053+.008*cos(t*tau),fawn,soft,11)
  const fy=seated?.254:.132
  oval(sx,fy,fz+.072,.137,.134,.215,mocha,soft,.068*d,seated?.34:-.045,18)
  oval(sx,fy-.066,fz+.08,.137,.066,.213,espresso,soft,.03*d,seated?.34:0,16)
  oval(sx,fy+.054,fz-.014,.113,.127,.118,mocha)
  fur(sx,fy+.129,fz,.142,.082,.14,.059,184)
  if(!seated)patch(sx,.005,fz+.076,.625,.761)
  stem([[d*.142,1.188,.233],[d*.159,1.382,.201],[d*.184,1.58,.103],[d*.176,1.6,-.098],[d*.152,1.18,-.204]],
   .037,0xffffff,tartan,9,14,1,5,1.8)
  const bx=d*.145
  oval(bx,1.194,.247,.047,.048,.017,espresso,lacquer)
  oval(bx,1.194,.26,.035,.035,.009,mocha,lacquer)
  for(let k of [-1,1])oval(bx+k*.011,1.196,.269,.0067,.007,.004,0x26130e,soft,0,0,8)
  stem([[bx-.012,1.195,.272],[bx+.012,1.196,.272]],.0033,cream,soft,4,1)
  const arm=seated?[[.18,1.519,0],[.314,1.393,.027],[.407,1.157,.159]]:[[.18,1.532,0],[.343,1.426,.018],[.406,1.251,.08],[.38,1.123,.187]]
  stem(arm.map(([x,y,z])=>[x*d,y,z]),t=>.077-.019*t,tan,soft,10,10)
  const [x,y,z]=arm[arm.length-1]
  oval(x*d,y-.046,z+.027,.072,.089,.073,mocha)
  fur(x*d,y+.006,z,.091,.073,.087,.048,137)
 }
 // Quilted scarf with a rolled neck band, stitched hem and twisted fringe.
 oval(0,1.604,.015,.261,.091,.243,cream,padded,.047,0,22)
 oval(0,1.646,.016,.255,.078,.238,cream,padded,-.032,0,22)
 const endY=seated?1.011:.837
 stem([[-.109,1.702,.195],[-.199,1.572,.23],[-.267,1.356,.231],[-.284,1.183,.278],[-.247,endY,seated?.378:.318]],
  t=>.09+.013*sin(t*4.4),cream,padded,14,21,.355,3.8,1.7)
 for(let j=0;j<15;j++){
  const x=-.32+j*.0101,z=(seated?.378:.318)+polar(-.016,.016),len=polar(.097,.154)
  stem([[x,endY+.018,z],[x-.006,endY-.048,z+.004],[x+polar(-.019,.025),endY-len,z+.014]],.0068,j%3?cream:0xe5cfb6,soft,4,4)
 }
 // A little six-point brooch with glass beads.
 const snow=0xfff8eb
 if(!seated)for(let k=0;k<6;k++){
  const a=k*tau/6,point=(r,u=0)=>[.281+r*sin(a)+u*cos(a),1.072+r*cos(a)-u*sin(a),.218]
  stem([point(0),point(.09)],.0065,snow,beads,5,1)
  oval(...point(.081),.013,.013,.012,snow,beads,0,0,7)
  stem([point(.064,-.024),point(.044),point(.064,.024)],.0055,0xebebe3,beads,4,3)
 }
 // A single, very slow head pivot keeps the real toy's off-centre pose.
 body.add(head);pivot=head
 head.position.set(0,1.643,.014)
 const tilt=seated?.095:-.133
 head.rotation.set(-.018,seated?-.07:.044,tilt,'YXZ')
 oval(0,.388,0,.273,.337,.257,fawn,soft,0,0,24)
 for(let d of [-1,1]){
  // Rounded leather antlers. The high beam bends back; the shorter prongs face forward.
  const low=!seated&&d===1
  const beam=low?
   [[.16,.428,-.119],[.436,.377,-.142],[.612,.408,-.13],[.753,.487,-.112],[.88,.595,-.087]]:
   [[.157,.403,-.108],[.441,.401,-.151],[.637,.475,-.137],[.782,.633,-.101],[.868,.924,-.078]]
  const branches=low?
   [[[.435,.377,-.14],[.462,.491,-.093],[.485,.577,-.063]],[[.651,.436,-.116],[.696,.547,-.048],[.707,.686,-.038]]]:
   [[[.397,.398,-.149],[.431,.493,-.105],[.461,.604,-.089]],[[.689,.521,-.106],[.716,.653,-.056],[.721,.771,-.043]]]
  for(let [i,path] of [beam,...branches].entries()){
   path=path.map(([x,y,z])=>[x*d,y,z])
   const end=i===0?.077:i===1?.051:.057
   stem(path,t=>end+(i?.011:.022)*(1-t),chestnut,lacquer,10,i?7:14)
   oval(...path[path.length-1],end,end,end,chestnut,lacquer,0,0,10)
  }
  // Pinch both tips of the ear, then roll the inner surface slightly toward the face.
  for(let inner=0;inner<2;inner++){
   const ear=new T.SphereGeometry(1,14,9),pos=ear.attributes.position
   for(let i=0;i<pos.count;i++){
    const u=pos.getX(i)
    pos.setXYZ(i,u,pos.getY(i)*(1-.31*u*u)+.18*u*u,pos.getZ(i)+.29*u*u)
   }
   ear.computeVertexNormals()
   ear.scale(inner?.121:.155,inner?.049:.083,inner?.024:.065)
   ear.rotateZ(d*.256);ear.translate(.302*d,.474,inner?.124:.073)
   put(ear,soft,inner?0x916048:0xc79568)
  }
  const ex=.114*d
  oval(ex,.567,.208,.035,.041,.032,espresso,soft)
  oval(ex,.569,.218,.0305,.036,.03,0x211715,beads)
  oval(ex-.008,.58,.245,.0096,.0096,.0055,0xfffcf4,beads,0,0,9)
  oval(ex+.01,.561,.244,.004,.004,.004,0xffe6bc,soft,0,0,7)
 }
 // Front stitches lie on the curved muzzle, never on a flat decal.
 const mx=.333,my=.255,mz=.279,cy=.259,cz=.246
 oval(0,cy,cz,mx,my,mz,0xd8ae7c,soft,0,0,28)
 const spot=(x,y)=>[x,y,cz+mz*Math.sqrt(Math.max(.001,1-(x/mx)**2-((y-cy)/my)**2))+.0025]
 const smile=[]
 for(let k=-8;k<=8;k++){
  const t=k/8
  smile.push(spot(t*.222,.092+.078*t*t))
 }
 stem(smile,.0059,thread,soft,5,24)
 for(let d of [-1,1]){
  stem([spot(d*.201,.182),spot(d*.22,.165),spot(d*.239,.163)],.0056,thread,soft,5,5)
  for(let [x,y] of [[.186,.277],[.219,.263],[.204,.238]]){
   oval(...spot(x*d,y),.0067,.0067,.0067,0xb17b51,soft,0,0,7)
  }
 }
 const nose=new T.SphereGeometry(1,22,15),np=nose.attributes.position
 for(let i=0;i<np.count;i++){
  const y=np.getY(i)
  np.setX(i,np.getX(i)*(1+.255*y))
 }
 nose.computeVertexNormals();nose.scale(.162,.143,.117).translate(0,.326,.51)
 put(nose,soft,0x603028,1.3,1.3)
 for(let k=0;k<12;k++){
  const line=t=>[0,.326+.143*sin(t),.51+.117*cos(t)]
  const t=-1.08+k*.206
  stem([line(t),line(t+.128)],.0024,thread,soft,4,1)
 }
 // The seam follows the soft point of the quilted cap as it leans to one side.
 const hat=new T.LatheGeometry([
  [.204,.679],[.183,.762],[.166,.81],[.167,.846],[.132,.986],
  [.129,1.034],[.093,1.154],[.087,1.186],[.046,1.341],[.026,1.425],[0,1.452]
 ].map(([x,y])=>new T.Vector2(x,y)),24)
 const hp=hat.attributes.position
 for(let i=0;i<hp.count;i++){
  const y=hp.getY(i),u=(y-.68)/.77
  hp.setX(i,hp.getX(i)+.137*u*u)
  hp.setZ(i,hp.getZ(i)-.065*u)
  hat.attributes.uv.setY(i,3.8*u)
 }
 hat.computeVertexNormals()
 put(hat,padded,cream,4)
 oval(.134,1.452,-.064,.053,.054,.053,0x462b20,soft)
 fur(0,.706,0,.237,.101,.224,.056,540,0x9d7858)
 // Keep pile out of the eyes. A second arc gives the turn-up its rolled lower lip.
 stem([[-.209,.679,.092],[-.12,.668,.193],[0,.67,.217],[.12,.668,.193],[.209,.679,.092]],
  .017,0x977152,soft,7,12)
 for(let [node,store] of batches)for(let [mat,b] of store){
  const geo=new T.BufferGeometry
  for(let [key,data,size] of [['position',b.p,3],['normal',b.n,3],['uv',b.uv,2],['color',b.rgb,3]])
   geo.setAttribute(key,new T.Float32BufferAttribute(data,size))
  geo.setIndex(b.ix)
  const drawMesh=new T.Mesh(geo,mat)
  drawMesh.castShadow=drawMesh.receiveShadow=mat!==shade&&mat!==fuzz
  node.add(drawMesh)
 }
 const bounds=new T.Box3().setFromObject(stand,true)
 const scale=(seated?2.15:3.15)/(bounds.max.y-bounds.min.y)
 const width=(seated?1.39:1.93)/(bounds.max.x-bounds.min.x)
 stand.scale.set(Math.min(width,scale),scale,scale)
 stand.position.y=-bounds.min.y*scale
 const phase=seated?2.7:0
 root.userData.tick12=t=>{
  head.rotation.y=(seated?-.07:.044)+.027*sin(.59*t+phase)
  head.rotation.z=tilt+.009*sin(.77*t+phase)
 }
 parent.add(root)
 return root
}

function sack12(parent){
 const sack=group(parent),tau=2*pi,sides=compact?72:96
 const mouth=sack.userData.mouth12=new V()
 let state=241219
 const rnd=()=> (state=state*16807%2147483647)/2147483647
 const sat=x=>Math.max(0,Math.min(1,x))
 const smooth=x=>{x=sat(x);return x*x*(3-2*x)}
 const thread=new T.MeshPhongMaterial({vertexColors:true,specular:0xffe3a9,shininess:39,emissive:0x371404})
 const paper=new T.MeshPhongMaterial({vertexColors:true,specular:0x634529,shininess:26})
 const snow=new T.MeshPhongMaterial({vertexColors:true,shininess:9,specular:0x241d19,side:T.DoubleSide})
 const shade=surface(128,128)
 const wash=shade.g.createRadialGradient(64,64,5,64,64,64)
 for(const [u,c] of [[0,'#1c0906cc'],[.58,'#170405ac'],[1,'#14050800']])wash.addColorStop(u,c)
 shade.g.fillStyle=wash;shade.g.fillRect(0,0,128,128)
 const contact=mesh(sack,new T.PlaneGeometry(1.65,1.58),new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:shade.t}),0,.014,0)
 contact.rotation.x=-pi/2
 // Stitching shares the cloth UVs, so every thread follows the folds.
 const {g,t}=surface(1024,512)
 g.scale(1,1.6)
 const red=g.createLinearGradient(0,0,0,320)
 for(const [y,c] of [[0,'#7c031f'],[.11,'#db1a37'],[.18,'#720420'],[.25,'#ce1030'],[.46,'#d91331'],[.67,'#bd0827'],[.91,'#92051d'],[1,'#49031a']])red.addColorStop(y,c)
 g.fillStyle=red;g.fillRect(0,0,1024,320)
 for(let i=0;i<7600;i++){
  g.fillStyle=i%3?'#ffc2ab19':'#42051835'
  g.fillRect(rnd()*1024,rnd()*320,.55+rnd()*.8,.35+rnd()*1.7)
 }
 const gild=g.createLinearGradient(0,100,24,280)
 for(const [y,c] of [[0,'#efb04e'],[.22,'#fff2ad'],[.39,'#f3bf5b'],[.61,'#fff5bf'],[.82,'#e6983e'],[1,'#fff2b0']])gild.addColorStop(y,c)
 g.lineCap=g.lineJoin='round'
 function stitch(w){
  g.strokeStyle='#6d1017';g.lineWidth=w+2;g.stroke()
  g.strokeStyle=gild;g.lineWidth=w;g.stroke()
  if(w>2){g.strokeStyle='#fff9cb';g.lineWidth=w*.26;g.setLineDash([.9,2.4]);g.stroke();g.setLineDash([])}
 }
 function gem(x,y,r){
  g.beginPath()
  for(let i=0;i<8;i++){
   let a=i*pi/4,l=i%2?r*.28:r
   g.lineTo(x+l*sin(a),y+l*cos(a))
  }
  g.closePath();g.fillStyle=gild;g.fill()
 }
 function crystal(x,y,s){
  g.save();g.translate(x,y);g.scale(s,s);g.beginPath()
  for(let i=0;i<6;i++){
   g.rotate(pi/3)
   g.moveTo(0,0);g.lineTo(0,-62)
   for(let j of [-1,1]){
    g.moveTo(0,-49);g.lineTo(j*10,-58)
    g.moveTo(0,-33);g.lineTo(j*16,-48)
    g.moveTo(j*9,-42);g.lineTo(j*10,-51)
    g.moveTo(0,-22);g.lineTo(j*11,-17);g.lineTo(0,-11)
   }
  }
  stitch(4.5)
  for(let i=0;i<6;i++){
   g.rotate(pi/3);gem(0,-67,6)
   g.save();g.rotate(pi/6);gem(0,-41,5.5);g.restore()
  }
  g.beginPath();g.arc(0,0,10,0,tau);g.fillStyle='#b00a24';g.fill();stitch(3)
  gem(0,0,7);g.restore()
 }
 for(let x=0;x<=1024;x+=256){
  crystal(x,182,x%512?.61:1)
  for(let k of [-1,1]){
   gem(x+94*k,163,7);gem(x+77*k,213,4.4);gem(x+59*k,121,3.8)
   gem(x+112*k,226,5.5);gem(x+110*k,117,6)
  }
  crystal(x+128,184,.25)
 }
 for(let y of [265,283]){
  g.beginPath();g.moveTo(0,y);g.lineTo(1024,y);stitch(2.2)
 }
 for(let x=24;x<1024;x+=32)gem(x,274,4)
 g.beginPath()
 for(let x=0;x<1024;x+=32){
  g.moveTo(x,274);g.lineTo(x+8,269);g.lineTo(x+16,274);g.lineTo(x+8,279);g.closePath()
 }
 stitch(1.7)
 t.anisotropy=compact?2:4
 const velvet=new T.MeshPhongMaterial({map:t,bumpMap:t,bumpScale:.0045,vertexColors:true,shininess:12,specular:0x381119})
 // Merge the many small inlays, ribbons, and tufts by material.
 function batch(){
  const p=[],n=[],c=[],ix=[]
  return {
   piece(geo,color){
    const v=geo.attributes.position,m=geo.attributes.normal,start=p.length/3,hue=new T.Color(color)
    for(let i=0;i<v.count;i++){
     p.push(v.getX(i),v.getY(i),v.getZ(i));n.push(m.getX(i),m.getY(i),m.getZ(i))
     c.push(hue.r,hue.g,hue.b)
    }
    if(geo.index)for(const k of geo.index.array)ix.push(start+k)
    else for(let i=0;i<v.count;i++)ix.push(start+i)
   },
   finish(){
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
    geo.setAttribute('normal',new T.Float32BufferAttribute(n,3))
    geo.setAttribute('color',new T.Float32BufferAttribute(c,3))
    geo.setIndex(ix);return geo
   }
  }
 }
 const deform=[]
 function clothPart(a,b,mat){
  const obj=mesh(sack,a,mat)
  // Two precomputed shapes. Three expands the bounds and also interpolates
  // normals for the depth pass. Neither geometry is rebuilt during the drop.
  for(const key of ['position','normal'])a.morphAttributes[key]=[b.attributes[key]]
  obj.updateMorphTargets();deform.push(obj)
  return obj
 }
 // Radius, height and fold amplitude at each seam, from floor to opening.
 const profile=[
  [.002,.001,.001,0],[.015,.34,.44,.014],[.032,.464,.585,.026],[.073,.535,.69,.041],
  [.123,.567,.734,.034],[.18,.591,.754,.026],[.255,.592,.761,.027],[.35,.565,.752,.03],
  [.46,.53,.73,.041],[.55,.517,.688,.053],[.66,.47,.609,.064],[.727,.415,.524,.048],
  [.766,.407,.467,.04],[.79,.366,.405,.023],[.812,.357,.397,.018],
  [.836,.374,.41,.026],[.872,.409,.459,.048],[.94,.468,.511,.048],[1,.49,.536,.027]
 ]
 function skin(f){
  const p=[],uv=[],colors=[],ix=[],stride=sides+1,H=1.36+.31*f
  const rows=[]
  for(let i=0;i<profile.length;i++){
   const a=profile[i];rows.push(a)
   if(i+1<profile.length){
    const b=profile[i+1],u=profile[Math.max(i-1,0)],v=profile[Math.min(i+2,profile.length-1)]
    rows.push(a.map((x,j)=>j?(x+b[j])*.5+((x-u[j])+(b[j]-v[j]))*.0625:(x+b[j])*.5))
   }
  }
  for(const [j,[h,r0,r1,amp]] of rows.entries()){
   for(let i=0;i<=sides;i++){
    const u=i/sides,a=tau*(u-.5),s=sin(a),z=cos(a)
    const twist=a+.09*sin(3*a+5*h)+.16*h+.047*sin(12*h+a*2)
    const flutes=.75*cos(10*twist)+.35*sin(16*twist+1.7)+.21*cos(23*a+5*h)
    const base=smooth(h*12),slump=(1-f)*sin(pi*h)
    const folds=amp*flutes*(1-.46*f*(1-smooth((h-.7)*7)))*(.74+.26*(1-z*z))
    const dent=.026*sin(3*a+3*h)+.013*cos(6*a-5*h)
    const drape=.03*sin(h*40+2*sin(a*3+2*h)+a)*(1-.7*f)*Math.exp(-((h-.21)**2)/.022)
    const r=r0+(r1-r0)*f+folds+base*((1-.37*f)*dent+slump*.027*sin(16*h+3*a)+drape)
    const x=r*s+.043*slump*sin(6*h)
    const y=H*h+base*(slump*(.048*sin(2*a+5*h)+.022*cos(4*a-9*h))+.015*sin(3*a)*sin(pi*h)+smooth((h-.85)*7)*(.019*sin(3*a)-.025*z))
    p.push(x,y,r*z*(.86+.105*f+.046*smooth((h-.68)*8)))
    uv.push(u,h)
    const light=(.93+.115*flutes+.06*cos(4*twist))*(.49+.51*smooth(h*8))
    colors.push(light,light,light)
    if(i<sides&&j){
     const k=(j-1)*stride+i
     ix.push(k,k+1,k+stride,k+1,k+1+stride,k+stride)
    }
   }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  geo.setIndex(ix);geo.computeVertexNormals()
  const n=geo.attributes.normal
  for(let i=0;i<n.count;i+=stride){
   const b=new V().fromBufferAttribute(n,i).add(new V().fromBufferAttribute(n,i+sides)).normalize()
   n.setXYZ(i,b.x,b.y,b.z);n.setXYZ(i+sides,b.x,b.y,b.z)
  }
  return geo
 }
 clothPart(skin(0),skin(1),velvet)
 // A shaded lining narrows below the cuff and hides the floor through the mouth.
 const lining=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,specular:0x080203})
 function liner(f){
  const h=1.36+.31*f
  const geo=new T.LatheGeometry([[0,-.64],[.284,-.63],[.295+.045*f,-.34],[.31+.041*f,-.25],[.375+.043*f,-.108],[.479+.048*f,0]].map(([r,y])=>new T.Vector2(r,h+y)),48)
  const pos=geo.attributes.position,c=[]
  for(let i=0;i<pos.count;i++){
   const a=Math.atan2(pos.getX(i),pos.getZ(i)),rise=smooth((pos.getY(i)-h+.34)*3.1)
   const hue=new T.Color(0x2a0611).lerp(new T.Color(0x940a24),rise)
   pos.setXYZ(i,pos.getX(i)*(1+.035*sin(11*a)),pos.getY(i)+rise*(.019*sin(3*a)-.025*cos(a)),pos.getZ(i)*(.89+.1*f))
   c.push(hue.r,hue.g,hue.b)
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(c,3));geo.computeVertexNormals()
  return geo
 }
 clothPart(liner(0),liner(1),lining)
 // Broad fur roll, with individual wisps combed down over its outer edge.
 const cuff=group(sack),wool=new T.TorusGeometry(.497,.091,14,sides)
 const wp=wool.attributes.position,wc=[]
 function fleece(a,b,fuzz){
  const loft=1+.088*cos(13*a+.57*cos(b))+.068*sin(23*a+2*b)+.037*cos(33*a-b)
  const r=.49+.019*sin(9*a)+(.1*loft+fuzz)*cos(b)
  return new V(r*sin(a),.019*sin(3*a)-.025*cos(a)+(.113*loft+fuzz)*sin(b),r*.91*cos(a))
 }
 for(let j=0;j<wp.count;j++){
  const a=tau*(j%(sides+1))/sides,b=tau*Math.floor(j/(sides+1))/14
  const q=fleece(a,b,0)
  wp.setXYZ(j,q.x,q.y,q.z)
  const n=.84+.1*sin(b)+.05*cos(b)+.05*rnd()
  wc.push(n,n*.967,n*.86)
 }
 wool.setAttribute('color',new T.Float32BufferAttribute(wc,3));wool.computeVertexNormals()
 const wn=wool.attributes.normal
 function blend(i,j){
  const v=new V().fromBufferAttribute(wn,i).add(new V().fromBufferAttribute(wn,j)).normalize()
  wn.setXYZ(i,v.x,v.y,v.z);wn.setXYZ(j,v.x,v.y,v.z)
 }
 for(let i=0;i<wn.count;i+=sides+1)blend(i,i+sides)
 for(let i=0;i<=sides;i++)blend(i,14*(sides+1)+i)
 mesh(cuff,wool,snow)
 {
  const geo=new T.BufferGeometry(),p=[],n=[],colors=[]
  for(let i=0;i<(compact?1180:1720);i++){
   const a=tau*rnd(),b=-1.52+3.89*rnd(),w=.003+.011*rnd()
   const start=fleece(a,b,-.006),tip=fleece(a+.06*(rnd()-.5),b,.011+.016*rnd())
   tip.y-=.017*rnd()+.006
   const c=.76+.13*rnd()+.1*sin(b)
   const sign=(tip.y-start.y)*cos(b)-((tip.z-start.z)*cos(a)+(tip.x-start.x)*sin(a))*sin(b)<0?1:-1
   for(const s of [sign,-sign,0]){
    const v=s?start:tip,l=s?c:c+.13
    p.push(v.x+s*w*cos(a),v.y,v.z-s*w*sin(a))
    n.push(sin(a)*cos(b),sin(b),cos(a)*cos(b));colors.push(l,l*.965,l*.86)
   }
  }
  for(const [key,data] of [['position',p],['normal',n],['color',colors]])geo.setAttribute(key,new T.Float32BufferAttribute(data,3))
  mesh(cuff,geo,snow)
 }
 function strand(out,pts,segments,r,color,closed=false){
  out.piece(new T.TubeGeometry(new T.CatmullRomCurve3(pts,closed),segments,r,compact?5:6,closed),color)
 }
 function rope(f){
  const out=batch(),h=(1.36+.31*f)*.812,r=.389+.047*f,Z=.904+.096*f
  const loop=(a,d,y)=>new V((r+d)*sin(a)-.019*(1-f),h+y-.012*cos(a)+.008*sin(3*a),(r+d)*cos(a)*Z)
  for(const phase of [0,pi]){
   const pts=[]
   for(let j=0;j<144;j++){
    const a=tau*j/144,b=a*24+phase
    pts.push(loop(a,.014*cos(b),.016*sin(b)))
   }
   strand(out,pts,144,.019,phase?0xd08b2c:0xffd66b,true)
  }
  const knot=loop(.525,.023,0)
  const local=(x,y,z)=>new V(knot.x+x*.865+z*.5,knot.y+y,knot.z+z*.865-x*.5)
  for(let s of [-1,1]){
   const bow=[[0,0,.03],[.09,.056,.076],[.196,.083,.05],[.241,.046,.017],[.23,-.025,.03],[.169,-.04,.063],[.069,-.011,.086],[0,.002,.048]]
   strand(out,bow.map(([x,y,z])=>local(s*x,y+s*x*.09,z)),26,.024,0xf6b846)
   strand(out,bow.map(([x,y,z])=>local(s*x,y+s*x*.09+.005,z+.018)),26,.008,0xffe890)
   // The ends slide farther out on the rounded sides as the sack fills.
   const drop=s>0?.325:.216
   const hang=u=>{
    const a=.525+s*(.163*u+.057*sin(pi*u))
    const y=drop*u,d=.071+(.109+.122*f)*(1-(1-u)**2)+.034*sin(pi*u)
    return loop(a,d,-y)
   }
   const path=Array.from({length:12},(_,i)=>hang(i/11))
   strand(out,path,18,.018,0xf2b547)
   strand(out,path.map(v=>v.clone().add(new V(.006,0,.012))),18,.006,0xffea9e)
   const tip=hang(1)
   const at=(geo,dy,color)=>out.piece(geo.translate(tip.x,tip.y+dy,tip.z),color)
   at(new T.SphereGeometry(.041,10,7),0,0xffd77b)
   at(new T.CylinderGeometry(.036,.054,.049,12),-.046,0xac571d)
   at(new T.CylinderGeometry(.051,.055,.021,12),-.063,0xffe48e)
   at(new T.CylinderGeometry(.041,.077,.136,16),-.141,0xe89c32)
   for(let i=0;i<14;i++){
    const a=i*tau/14
    const thread=new T.CylinderGeometry(.007,.012,.144+.009*sin(i*7),4)
    thread.rotateX(-.24).translate(0,0,.058).rotateY(a)
    at(thread,-.14,i%3?0xffcc66:0xc07423)
   }
  }
  const v=local(0,.002,.071)
  out.piece(new T.SphereGeometry(.063,14,9).scale(1.19,.9,.88).translate(v.x,v.y,v.z),0xffcf62)
  out.piece(new T.TorusGeometry(.056,.013,6,14).rotateY(pi/2+.34).translate(v.x,v.y,v.z),0xec9e3b)
  return out.finish()
 }
 clothPart(rope(0),rope(1),thread)
 // Three presents sit below the rim until the contents lift them into view.
 const gifts=[
  [-.168,-.057,.288,.256,.395,0x087661,0x0e9878,0xffd56b,.16,-.16],
  [.138,-.083,.277,.228,.413,0x23428c,0x4168b7,0xffd574,-.16,.13],
  [.025,.161,.347,.161,.337,0xe4ac62,0xffda8c,0xbd1232,-.088,-.09]
 ].map(([x,z,w,d,h,wrap,lid,ribbon,lean,turn])=>{
  const out=batch()
  const block=(W,H,D,y,k)=>out.piece(new T.BoxGeometry(W,H,D).translate(0,y,0),k)
  block(w,h,d,-h/2,wrap)
  block(w+.015,.061,d+.015,-.029,lid)
  block(w+.017,.009,d+.017,-.057,ribbon)
  block(.052,h+.011,d+.019,-h/2+.003,ribbon)
  block(w+.019,h+.015,.048,-h/2+.006,ribbon)
  for(let s of [-1,1]){
   const points=[[0,.027,0],[.055,.084,.013],[.111,.087,0],[.119,.05,-.015],[.075,.031,0],[0,.029,0]]
   strand(out,points.map(([a,b,c])=>new V(s*a,b,s*c)),14,.016,ribbon)
  }
  out.piece(new T.SphereGeometry(.031,9,6).translate(0,.038,0),ribbon)
  const gift=mesh(sack,out.finish(),paper,x,0,z)
  gift.rotation.set(-.04,turn,lean)
  return gift
 })
 let previous=-1
 sack.userData.fill12=value=>{
  const f=sat(value)
  if(f===previous)return
  previous=f
  mouth.set(0,1.36+.31*f,0)
  for(const o of deform)o.morphTargetInfluences[0]=f
  cuff.position.y=mouth.y;cuff.scale.set(1+.094*f,1,1+.205*f)
  contact.scale.set(.84+.16*f,.79+.21*f,1)
  for(let i=0;i<3;i++){
   const gift=gifts[i],rise=smooth((3*f-i)*1.13)
   gift.visible=rise>.001
   gift.position.y=mouth.y-.45+.262*rise+(.35-.014*i)*f-(i===2?.045:0)
  }
 }
 sack.userData.fill12(0)
 return sack
}

// The winter clearing is self-lit. It does not change the indoor lights or scene fog.
function glade12(parent){
 const root=group(parent), mobile=typeof compact!=='undefined'&&compact
 const pi=Math.PI,tau=2*pi,{sin,cos,exp,abs,sqrt,max,min}=Math
 let seed=120502
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const sat=a=>max(0,min(1,a)),smooth=a=>sat(a)**2*(3-2*sat(a))
 const time={value:0},unit=new T.Color(),solid=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
 const skyGeo=new T.SphereGeometry(37,44,22)
 const sky=mesh(root,skyGeo,new T.ShaderMaterial({
  uniforms:{clock:time},side:T.BackSide,depthWrite:false,
  vertexShader:`
   varying vec3 starDir;
   void main(){
    starDir=position;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,
  fragmentShader:`
   varying vec3 starDir;
   uniform float clock;
   float veil(float h,float u,float t){
    float phase=u*2.7+.8*sin(1.7*u+t)+t;
    float f=.5+.5*sin(u*13.+2.*sin(phase)+t);
    float comb=.77+.13*sin(42.*u+3.*f+t)+.1*sin(92.*u+6.*f-t);
    float y=h-.39-.082*sin(phase)-.019*sin(8.*u+t);
    return exp(-abs(y)*(y<0.?32.:6.+3.*f))*comb*(.65+.35*f);
   }
   void main(){
    vec3 dir=normalize(starDir);
    float h=max(dir.y,0.);
    float t=.101*clock;
    float u=dir.x+dir.z*.34;
    vec3 ink=mix(vec3(.43,.58,.77),vec3(.041,.114,.27),smoothstep(.0,.44,h));
    ink=mix(ink,vec3(.017,.041,.14),smoothstep(.39,.91,h));
    float glow=veil(h,u,t),vio=veil(h-.14,u+.37,-t*.54);
    ink+=glow*mix(vec3(.051,.68,.44),vec3(.08,.38,.54),smoothstep(.33,.56,h));
    ink+=vio*vec3(.32,.13,.43);
    vec3 m=normalize(vec3(-.292,.337,-1.));
    float d=distance(dir,m);
    ink+=vec3(.59,.68,.75)*exp(-d*10.)+vec3(.28,.29,.29)*exp(-abs(d-.054)*54.);
    vec3 silver=vec3(1.,.983,.85)-.045*smoothstep(-.4,.84,sin(dir.x*135.)+cos(dir.y*204.));
    ink=mix(ink,silver,1.-smoothstep(.051,.053,d));
    gl_FragColor=vec4(pow(clamp(ink,0.,1.),vec3(2.2)),1.);
    #include <colorspace_fragment>
   }`
 }),0,2.69,0)
 sky.renderOrder=-60
 const rgb=(hex,mul=1)=>{unit.setHex(hex);return [unit.r*mul,unit.g*mul,unit.b*mul]}
 const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]
 const scale=(a,k)=>[a[0]*k,a[1]*k,a[2]*k]
 const f32=(a,n)=>new T.Float32BufferAttribute(a,n)
 const points=[],colors=[],faces=[]
 function tri(a,b,c,shade){
  let i=points.length/3
  points.push(...a,...b,...c);colors.push(...shade,...shade,...shade);faces.push(i,i+1,i+2)
 }
 function quad(a,b,c,d,shade,top=shade){
  let i=points.length/3
  points.push(...a,...b,...c,...d);colors.push(...shade,...shade,...top,...top);faces.push(i,i+1,i+2,i,i+2,i+3)
 }
 function cube(x,y,z,w,h,d,col){
  const a=x-w/2,b=x+w/2,l=y-h/2,u=y+h/2,p=z+d/2,q=z-d/2
  const A=[a,l,p],B=[b,l,p],C=[b,u,p],D=[a,u,p],E=[a,l,q],F=[b,l,q],G=[b,u,q],H=[a,u,q]
  quad(A,B,C,D,col);quad(E,F,G,H,scale(col,.52));quad(E,A,D,H,scale(col,.91));quad(B,F,G,C,scale(col,.53))
  quad(D,C,G,H,scale(col,1.27));quad(A,B,F,E,scale(col,.46))
 }
 function taper(x,y,z,r,b,h,col,n=8){
  for(let i=0;i<n;i++){
   let t=(i+.5)*tau/n,t1=t+tau/n
   let c=scale(col,.78+.23*cos(t+1.6)+.15*sin(t))
   let A=[x+r*cos(t),y,z+r*sin(t)],B=[x+r*cos(t1),y,z+r*sin(t1)]
   let C=[x+b*cos(t1),y+h,z+b*sin(t1)],D=[x+b*cos(t),y+h,z+b*sin(t)]
   quad(A,B,C,D,c,scale(c,1.12));if(b)tri([x,y+h,z],C,D,col)
  }
 }
 const gleams=[],halos=[],flareData=[],flareIndex=[]
 function halo(x,y,z,size,color,mode=0){
  let i=gleams.length/3
  for(let a=0;a<4;a++){
   gleams.push(x,y,z);halos.push(...color)
   flareData.push(a===0||a===3?-1:1,a<2?-1:1,size,mode)
  }
  flareIndex.push(i,i+1,i+2,i,i+2,i+3)
 }
 for(let i=0;i<(mobile?540:1090);i++){
  let a=rnd()*tau,b=.106+rnd()*1.32
  const x=36*cos(b)*sin(a),z=36*cos(b)*cos(a),y=2.69+36*sin(b)
  if(Math.hypot(x+9.58,y-13.75,z+32.8)<2.05)continue
  halo(x,y,z,.063+.139*rnd()**4,rgb(i%3?0xc2e0ff:0xffe6c1,.42+rnd()*.58),1)
 }
 // Layers of distant alpine ridges read through the night mist.
 for(let row=0;row<2;row++){
  let count=112,R=30-row*4,sil=[]
  for(let j=0;j<count;j++){
   let a=j*tau/count,m=6.9-row*1.95+1.3*sin(9*a)+1.2*sin(17*a)+1.5*rnd()
   sil.push([R*sin(a),m,R*cos(a)])
  }
  for(let j=0;j<count;j++){
   let a=sil[j],b=sil[(j+1)%count],p=[a[0],-.15,a[2]],q=[b[0],-.15,b[2]]
   quad(p,q,b,a,rgb(0x50729c),rgb(row?0x38547f:0x8097bf,.84+rnd()*.14))
   if(row===0){
    let u=[(p[0]+q[0])*.497,min(a[1],b[1])-.7*rnd(),(p[2]+q[2])*.497]
    tri(a,b,u,rgb(0xc0cfe4,.67+rnd()*.2))
   }
  }
 }
 const path=z=>(1.31*sin((z+4.5)*.51)+.46*cos(z*.8)+.55)*(1-smooth((z-3.9)/1.9))
 const drifts=[],firs=[],lamps=[
  [-2.27,-7.59,1.05],[2.43,-7.61,1.05],[-1.42,-11.16,.83],[3.25,-11.2,.83],
  [-5.91,-1.52,1.03],[5.91,-1.52,1.03],[-6.04,3.8,.87],[6.04,3.8,.87],[-2.8,7.69,1],[2.8,7.69,1]
 ]
 for(let i=0;i<42;i++){
  const a=i*2.399,r=7.65+rnd()*8.8
  drifts.push([r*cos(a),r*sin(a),.34+rnd()*1.36,.06+.31*rnd()])
 }
 function soft(d){return d>=5?0:1/(1+d*(1+.64*d+.38*d*d))-.014}
 function height(x,z){
  const edge=smooth((max(abs(x)-4.5,abs(z)-5.65))/2.4)
  const lane=smooth((abs(x-path(z))-.81)/1.52)
  let y=.035*(cos(1.6*x+z)+sin(x-z*.9))+.095*sin(x*.93+z*.48)+.018*cos(z*2.45-x)
  if(edge>0){
   y+=.19+.23*sin(x*.5+.4*z)
   for(let b of drifts)y+=b[2]*soft(((x-b[0])**2+(z-b[1])**2)*b[3])
  }
  return (y*edge+.055*sin(x*1.3+z*.65)+.028*cos(z*2-.5*x)+.091)*lane+.014*sin(z*1.5)-.055
 }
 for(let i=0;i<92;i++){
  let a=i*2.4,r=17+rnd()*6.8
  firs.push([r*cos(a),r*sin(a),3.7+rnd()*4.7,2])
 }
 for(let i=0;i<41;i++){
  let a=i*2.4,r=10+rnd()*5.6,x=r*cos(a),z=r*sin(a)
  if(z<0&&abs(x-.85)<5.8||z>0&&abs(x)<2)continue
  firs.push([x,z,4.7+rnd()*5.3,1])
 }
 for(const v of [[-6.1,-8.6,7.25],[6.35,-8.7,9.25],[-7.68,-4.4,8.4],[7.49,-4.7,5.55],[-7.78,1.06,9.2],[7.69,1.14,8.1],[-5.2,8.92,7.62],[5.19,9.1,8.48],[-4.08,-12.14,4.66],[5.7,-12.38,4.53]])firs.push([...v,0])
 const land=new T.PlaneGeometry(50,50,mobile?112:158,mobile?112:158)
 land.rotateX(-pi/2)
 const p=land.attributes.position,landColors=[],shadows=firs.filter(f=>f[3]===0)
 for(let i=0;i<p.count;i++){
  let x=p.getX(i),z=p.getZ(i),h=height(x,z),d=abs(x-path(z))
  p.setY(i,h)
  const moon=height(x-.21,z-.32)-h
  const trail=1-smooth((d-.93+.1*sin(2*z))/.94)
  let brightness=.81-.91*moon+.074*sin(x*.81-z*.58)+.044*rnd()
  for(let f of shadows){
   brightness-=.43*soft(((f[0]-x)**2+(f[1]-z)**2)*.21)
   brightness-=.18*soft(((f[0]+1.5-x)**2+(f[1]+2-z)**2)*.33)
  }
  const bank=smooth((Math.hypot(x,z)-8)/14)
  let col=mix(rgb(0x89a7cb),rgb(0xd0e6f4),.28+.58*trail)
  col=mix(col,rgb(0x5e7aa3),bank)
  col=scale(col,max(.28,brightness))
  let warmth=0
  for(const light of lamps){
   const dst=((x-light[0])**2+(z-light[1])**2)
   warmth+=.92*soft(dst*.25)-.51*soft(dst*7)
  }
  warmth+=.79*soft(((x-.87)**2+(z+13.66)**2)*.13)
  landColors.push(...mix(col,rgb(0xffc76a),sat(warmth)))
 }
 land.setAttribute('color',f32(landColors,3))
 root.userData.height13=height;root.userData.floor12=mesh(root,land,solid)
 // Each bough is a bent, radial spray. Paint its fine needles once for all trees.
 const pine=surface(512,512),g=pine.g
 g.lineCap='round';g.lineJoin='round'
 function twig(x,y,u,v,size,color){
  g.strokeStyle=color;g.lineWidth=size;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()
 }
 function tuft(x,y,u,v,w){
  const dx=u-x,dy=v-y
  twig(x,y,u,v,w*.3,'#182c43')
  for(let i=0;i<38;i++){
   let f=rnd(),a=x+f*dx,b=y+f*dy,s=(rnd()-.5)*w*2.7
   twig(a,b,a+s+.13*dx,b+w*(.49+rnd())+.12*dy,1.8+3.1*rnd(),['#264964','#13344c','#1d4058','#365871'][i%4])
  }
 }
 for(let j=0;j<20;j++){
  const t=j/20
  for(let d of [-1,1]){
   let x=256+d*(36+142*sin(t*pi)**.7)+15*(rnd()-.5),y=43+355*t
   tuft(256,0,x,y,23)
   tuft(x,y,x+d*(7+rnd()*40),y+33+rnd()*51,14)
  }
 }
 for(let row=8;row>=0;row--){
  let y=40+row*47,w=39+126*sin((row+.4)*pi/9)**.6
  for(let j=-2;j<=2;j++){
   let x=256+j*w*.49+rnd()*22-11,yy=y+13*sin(j*1.76+row*2.2)
   tuft(x,yy,x+j*12,yy+40,13)
   if(rnd()<.11)continue
   const size=19+rnd()*29
   for(let q=0;q<7;q++){
    let a=x+(rnd()-.5)*size*1.65,b=yy+(rnd()-.5)*size*.36
    let rr=size*(.35+.47*rnd())
    for(let k=0;k<3;k++){
     g.beginPath();g.ellipse(a,b-k*rr*.22,rr*(1-k*.13),rr*(.54-k*.061),j*.13,0,tau)
     g.fillStyle=['#486888','#8faccc','#d0e1f4'][k];g.fill()
    }
   }
  }
 }
 pine.t.anisotropy=2
 const bough=[],bUV=[],bColor=[],bIndex=[]
 function vertex(pt,u,v,col){
  bough.push(...pt);bUV.push(u,v);bColor.push(...col)
 }
 const trunk=rgb(0x302634)
 for(let [x,z,h,layer] of firs){
  const y=height(x,z)-.23
  if(layer===2){
   const shade=rgb(0x365476,.84+rnd()*.41)
   for(let j=0;j<6;j++){
    const width=h*(.25-.033*j)/Math.hypot(x,z)
    const dx=-width*z,dz=width*x
    const b=y+h*(.12+j*.132)
    let top=[x,b+h*.23,z]
    tri([x-dx,b,z-dz],top,[x+dx,b,z+dz],shade)
    tri([x-dx,b,z-dz],top,[x,b+h*.063,z],mix(shade,rgb(0x839fc0),.34))
   }
   continue
  }
  taper(x,y,z,h*.021,.015,h*.92,trunk,6)
  const tiers=layer?9:13,n=layer?6:8,lean=(rnd()-.5)*.24
  for(let j=0;j<tiers;j++){
   const f=j/(tiers-1),yy=y+h*(.365+.64*f),R=h*(.265-.219*f)
   const theta0=.73*j+rnd()
   for(let k=0;k<n;k++){
    const theta=theta0+tau*k/n+.21*rnd(),dx=cos(theta),dz=sin(theta)
    const length=R*(.68+.46*rnd())
    const width=length*(layer?.81:.61)
    const drop=h*(.204-.115*f)*(.75+rnd()*.52)
    let luminosity=(.66+.36*f)*(.78+.36*rnd())*(.87-.17*dx-.1*dz)
    let moonLit=rgb(layer?0xa2bbdf:0xd9eaff,luminosity)
    let warm=0
    if(!layer){
     for(const lamp of lamps)warm+=soft(((x+dx*length-lamp[0])**2+(z+dz*length-lamp[1])**2+(yy-drop-2.7)**2)*.24)
     moonLit=mix(moonLit,rgb(0xffc28c),min(.68,warm*.84))
    }
    const start=bough.length/3,rows=layer?1:2
    for(let q=0;q<=rows;q++){
     const a=q/rows,radius=length*a
     let xx=x+lean*f+dx*radius,zz=z+dz*radius
     let level=yy-drop*(a+.18*sin(pi*a))+.018*h*sin(k*7+j)*a
     let side=width*(.32+.68*a)
     let tint=scale(moonLit,q===0?.34:q===1&&rows===2?1.12:.9)
     vertex([xx-dz*side,level-.072*side,zz+dx*side],0,1-a,tint)
     vertex([xx+dz*side,level+.072*side,zz-dx*side],1,1-a,tint)
     if(q){let p=start+2*q;bIndex.push(p-2,p-1,p,p,p-1,p+1)}
    }
   }
  }
 }
 const pineGeo=new T.BufferGeometry()
 pineGeo.setAttribute('position',f32(bough,3));pineGeo.setAttribute('uv',f32(bUV,2))
 pineGeo.setAttribute('color',f32(bColor,3));pineGeo.setIndex(bIndex)
 mesh(root,pineGeo,new T.MeshBasicMaterial({map:pine.t,alphaTest:.47,vertexColors:true,side:T.DoubleSide}))
 // Warm pools on the snow are baked into the ground above. Brass catches the same light.
 const iron=rgb(0x192138),gilt=rgb(0xc89142),snow=rgb(0xe4f0ff),lit=rgb(0xffedb5),pineDark=rgb(0x1b574f),red=rgb(0xc2352e)
 for(let [x,z,s] of lamps){
  const y=height(x,z)-.12
  const post=(offset,r1,r2,h,col)=>taper(x,y+offset*s,z,r1*s,r2*s,h*s,col)
  post(-.11,.28,.235,.47,iron);post(.34,.24,.155,.14,gilt);post(.48,.155,.105,.43,iron)
  post(.90,.124,.12,.064,gilt);post(.96,.078,.073,1.38,iron)
  post(2.16,.119,.1,.18,gilt);post(2.34,.16,.29,.12,iron)
  post(2.46,.296,.296,.046,gilt);post(2.514,.24,.325,.598,lit)
  for(let j=0;j<8;j++){
   const a=tau*(j+.5)/8
   const b=[cos(a),sin(a)]
   let rim=(h,r,d)=>[x+b[0]*r*s+b[1]*d*s,y+h*s,z+b[1]*r*s-b[0]*d*s]
   quad(rim(2.49,.253,-.025),rim(2.49,.253,.025),rim(3.12,.34,.031),rim(3.12,.34,-.031),iron)
  }
  post(3.11,.38,.38,.06,iron);post(3.17,.392,.07,.29,iron)
  post(3.235,.359,.067,.256,snow);post(3.46,.041,.046,.16,gilt);post(3.61,.083,0,.125,gilt)
  halo(x,y+2.81*s,z+.022,1.58*s,rgb(0xffb33e,.7))
  for(let k=0;k<17;k++){
   let a=k*.71,b=y+(1.33+k*.045)*s
   taper(x+.119*cos(a)*s,b,z+.119*sin(a)*s,.10*s,.045*s,.162*s,k%3?pineDark:rgb(0x388267),5)
   if(k%2===0)halo(x+.209*cos(a),b+.061,z+.209*sin(a),.145,rgb(k%4?0xffbf4f:0xff6330),1)
  }
  for(let d of [-1,1]){
   let f=z+.195*s,b=y+1.858*s
   tri([x,b,f],[x+.163*d*s,b+.121*s,f],[x+.187*d*s,b-.075*s,f],red)
   tri([x,b,f],[x+.16*d*s,b-.27*s,f],[x+.014*d*s,b-.22*s,f],red)
  }
 }
 // Carved timber cottage, steep gables, glowing divided windows, snow on the eaves.
 const log=rgb(0x935136),cedar=rgb(0x653329),oak=rgb(0x432331),roof=rgb(0x394463)
 const trim=rgb(0xffcb76),glass=rgb(0xffb33e),sill=rgb(0xbde2ff),stone=rgb(0x52516a)
 const X=.70,Z=-13.5
 function windowpane(x,y,z,w,h){
  cube(x,y,z,w+.31,h+.27,.14,oak)
  cube(x,y,z+.082,w+.21,h+.17,.061,trim)
  cube(x,y,z+.121,w+.106,h+.08,.042,cedar)
  quad([x-w/2,y-h/2,z+.153],[x+w/2,y-h/2,z+.153],[x+w/2,y+h/2,z+.153],[x-w/2,y+h/2,z+.153],glass,lit)
  cube(x,y,z+.177,.051,h,.07,cedar)
  for(let d of [-1,1]){
   cube(x,y+h*.176*d,z+.174,w,.047,.061,cedar)
   cube(x+d*(w*.5+.114),y,z+.101,.069,h+.22,.15,gilt)
   cube(x+d*(w*.5+.238),y,z+.03,.21,h+.12,.083,pineDark)
  }
  cube(x,y-h*.5-.13,z+.114,w+.56,.115,.281,log)
  cube(x,y-h*.5-.074,z+.187,w+.54,.078,.243,snow)
  cube(x,y+h*.5+.147,z+.135,w+.49,.122,.18,cedar)
  cube(x,y+h*.5+.236,z+.14,w+.55,.114,.24,sill)
  halo(x,y,z+.253,w*1.95,rgb(0xff9329,.46))
 }
 function chalet(x,z,w,d,base,eave,peak,roofOverhang){
  let L=x-w/2,H=x+w/2,F=z+roofOverhang,B=z-d-roofOverhang
  const body=eave-base
  cut14(cube,x,(base+eave)/2,z-d*.5,w,body,d,cedar)
  for(let i=0;i<Math.floor(body/.22);i++){
   const h=base+.12+i*.22
   cut14(cube,x,h,z+.02,w+.106,.205,.117,mix(cedar,log,.28+.37*rnd()))
  }
  for(let u of [L,H]){
   cube(u,(base+eave)/2,z+.067,.149,body,.199,oak)
   for(let j=0;j<body/.44;j++)cube(u,base+j*.44+.091,z+.147,.182,.183,.095,gilt)
  }
  tri([L,eave-.03,z],[H,eave-.03,z],[x,peak,z],log)
  cube(x,eave-.095,z+.074,w+.15,.111,.14,oak)
  for(let dir of [-1,1]){
   const edge=x+dir*(w/2+.348),ey=eave-.186
   const at=(u,h,depth)=>[x+(edge-x)*u,peak+(ey-peak)*u+h,depth]
   for(let [low,high,depth,mat] of [[-.23,-.063,F+.03,oak],[-.064,.06,F+.06,trim],[.06,.248,F+.12,snow]]){
    quad(at(0,low,depth),at(1,low,depth),at(1,high,depth),at(0,high,depth),mat)
   }
   quad(at(0,.224,B),at(1,.224,B),at(1,.224,F+.113),at(0,.224,F+.113),dir===1?sill:snow)
   quad(at(0,-.214,B),at(1,-.214,B),at(1,-.214,F),at(0,-.214,F),roof)
   quad(at(1,-.224,B),at(1,-.224,F+.11),at(1,.233,F+.11),at(1,.233,B),sill)
   for(let j=1;j<=16;j++){
    const u=j/16
    let a=at(u,-.28,F+.041),h=.046+rnd()*.16
    tri(at(u-.051,-.063,F+.068),at(u,-.063,F+.068),at(u-.025,-.119-h,F+.068),trim)
    if(j%2)tri(at(u-.02,.088,F+.152),at(u+.003,.088,F+.152),at(u-.016,-.17-rnd()*.23,F+.152),sill)
    if(j%2===0)halo(...a,.329,rgb(j%4?0xffba39:0xffe98a),1)
   }
  }
  cube(x,peak+.178,z-d*.5,.223,.171,F-B+.21,snow)
 }
 cube(X,.42,Z-2.27,8.94,.97,4.96,stone)
 chalet(X-.94,Z,6.53,4.96,.68,3.55,5.98,.49)
 chalet(X+3.038,Z+.14,2.52,4.04,.68,4.95,6.96,.427)
 windowpane(X+3.04,2.192,Z+.23,1.14,1.68)
 windowpane(X+3.04,4.18,Z+.23,.91,.94)
 windowpane(X-2.876,2.09,Z+.1,1.39,1.56)
 windowpane(X-.923,4.415,Z+.073,.911,1.03)
 const doorX=X+.478
 for(let level=0;level<5;level++){
  const h=.173*level,z=Z+1.81-level*.323
  cube(doorX,h-.124,z,2.354,.356,.428,log)
  cube(doorX,h+.074,z,2.4,.084,.459,sill)
 }
 for(let a of [-1,1]){
  const x=doorX+a*.936
  cube(x,1.937,Z+.92,.128,2.44,.125,log)
  for(let y of [.879,2.86,3.061])cube(x,y,Z+.92,.207,.11,.203,trim)
  for(let i=0;i<10;i++)halo(x+.05*cos(i*2.7),1+i*.188,Z+1.02,.148,rgb(0xffcf61),1)
 }
 cube(doorX,3.191,Z+.604,2.463,.16,1.45,oak)
 cube(doorX,3.325,Z+.609,2.54,.166,1.51,snow)
 for(let j=0;j<21;j++){
  const x=doorX-1.153+j*.116,y=3.039-.176*sin(pi*j/20)
  cube(x,y,Z+1.419,.172,.143,.12,j%4?pineDark:red)
  if(j%2)halo(x,y-.052,Z+1.51,.19,lit,1)
 }
 const smokeX=X-2.55,smokeZ=Z-2.18
 cube(smokeX,5.694,smokeZ,.675,1.88,.684,cedar)
 cube(smokeX,6.624,smokeZ,.84,.241,.88,oak)
 cube(smokeX,6.798,smokeZ,.93,.144,.86,snow)
 for(let j=0;j<9;j++)halo(smokeX,6.84,smokeZ,1.28,rgb(0xcad4ff,.19),2+j/9)
 const starX=X+3.038
 taper(starX,7.09,Z-.29,.069,.023,.55,gilt,6)
 halo(starX,7.67,Z-.29,.931,rgb(0xffcd6b),1)
 // Festive strings spiral around the two firs beside the gables.
 for(const [x,z,h] of firs.slice(-2)){
  for(let i=0;i<66;i++){
   let f=i/66,radius=h*(.25-.195*f),a=f*22
   let y=height(x,z)+h*(.153+.726*f)
   halo(x+radius*sin(a),y,z+radius*cos(a),.149+.096*rnd(),rgb([0xff9936,0xffdb79,0xff4922,0xffedac][i%4]),1)
  }
 }
 const village=new T.BufferGeometry()
 village.setAttribute('position',f32(points,3));village.setAttribute('color',f32(colors,3))
 village.setIndex(faces);mesh(root,village,solid)
 const haloGeo=new T.BufferGeometry()
 haloGeo.setAttribute('position',f32(gleams,3));haloGeo.setAttribute('tint',f32(halos,3));haloGeo.setAttribute('flare',f32(flareData,4))
 haloGeo.setIndex(flareIndex)
 const glowMat=new T.ShaderMaterial({
  uniforms:{clock:time},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:`
   attribute vec4 flare;attribute vec3 tint;
   varying vec2 coord;varying vec3 shade;varying float kind;
   uniform float clock;
   void main(){
    vec3 p=position;
    coord=flare.xy;kind=flare.w;
    float size=flare.z;
    shade=tint;
    if(kind>1.5){
     float f=fract(kind+.109*clock);
     p.y+=f*2.9;
     p.x+=f*f*2.7+.17*sin(clock+f*10.);
     size*=.4+f*1.17;
     shade*=.64*sin(3.14159*f);
    }else if(kind>.5){
     shade*=.86+.14*sin(clock*1.6+p.x*4.+p.z*6.);
    }
    vec4 v=modelViewMatrix*vec4(p,1.);
    if(kind<.5)v.z+=.318;
    v.xy+=coord*size;
    gl_Position=projectionMatrix*v;
   }`,
  fragmentShader:`
   varying vec2 coord;varying vec3 shade;varying float kind;
   void main(){
    float d=length(coord);
    float intensity=pow(max(0.,1.-d),3.);
    if(kind>.5&&kind<1.5){
     vec2 q=abs(coord);
     float spikes=pow(max(0.,1.-min(q.x,q.y)*17.-max(q.x,q.y)),3.);
     intensity+=spikes+(1.-smoothstep(0.,.17,d));
    }
    if(kind>1.5)intensity=max(0.,1.-d*d)*max(0.,1.-d*d);
    gl_FragColor=vec4(shade,min(1.,intensity));
    #include <colorspace_fragment>
   }`
 })
 const magic=mesh(root,haloGeo,glowMat);magic.renderOrder=2
 const flakes=new T.BufferGeometry(),flakesXYZ=[]
 for(let i=0;i<(mobile?1200:2450);i++)flakesXYZ.push(rnd()*30-15,rnd()*16,rnd()*31-17)
 flakes.setAttribute('position',f32(flakesXYZ,3))
 const drift=new T.Points(flakes,new T.ShaderMaterial({
  uniforms:{clock:time,pixels:{value:1}},transparent:true,depthWrite:false,
  vertexShader:`
   uniform float clock,pixels;
   varying float opacity;
   void main(){
    vec3 p=position;
    float seed=fract(p.z*58.3+p.x*22.3);
    p.y=mod(p.y-clock*(.63+.94*seed),16.)-.23;
    p.x+=.43*sin(.72*clock+p.z*2.9)+.55*cos(.41*clock+p.y*.55);
    p.z+=.22*cos(clock*.5+p.x);
    vec4 v=modelViewMatrix*vec4(p,1.);
    float d=-v.z;
    opacity=smoothstep(.48,1.93,d)*(1.-smoothstep(10.,21.,d))*(.4+.55*seed)*smoothstep(.03,.46,p.y);
    gl_PointSize=clamp(pixels*(.014+.037*seed)/max(.37,d),1.25,8.5);
    gl_Position=projectionMatrix*v;
   }`,
  fragmentShader:`
   varying float opacity;
   void main(){
    float a=length(gl_PointCoord-.5);
    gl_FragColor=vec4(.91,.966,1.,opacity*(1.-smoothstep(.10,.51,a)));
   }`
 }))
 drift.frustumCulled=false;drift.renderOrder=4;root.add(drift)
 drift.onBeforeRender=(renderer,scene,camera)=>{
  drift.material.uniforms.pixels.value=renderer.domElement.height*camera.projectionMatrix.elements[5]*.5
 }
 root.userData.tick12=seconds=>{time.value=seconds}
 return root
}

// Wrap paper, wool runners and an arched northern landscape above the threshold.
function motif12(g,x,y,r,n=4,a=0){
 g.save();g.translate(x,y);g.rotate(a);g.beginPath()
 for(let j=0;j<n*2;j++){let v=r*(j%2?.34:1);g.lineTo(v*sin(j*pi/n),-v*cos(j*pi/n))}
 g.closePath();g.fill();g.restore()
}
function counter12(host,x,z,yaw,blue){
 let p=group(host,x,0,z);p.rotation.y=yaw
 let dark=new T.MeshPhongMaterial({color:0x502416,shininess:18}),rim=new T.MeshPhongMaterial({color:0xe9aa44,specular:0xf9df9e,shininess:38})
 box(p,dark,0,.98,0,2.77,.44,1.30)
 box(p,timber,0,1.235,0,2.94,.165,1.57)
 box(p,rim,0,1.146,0,2.88,.022,1.52)
 box(p,timber,0,.77,0,2.83,.071,1.37)
 for(let s of [-1,1]){
  let x=.68*s
  box(p,timber,x,.963,.674,1.29,.295,.05)
  box(p,dark,x,.963,.704,1.135,.19,.018)
  box(p,timber,x,.963,.717,1.087,.15,.025)
  ball(p,rim,x,.962,.775,.065)
  for(let f of [-1,1]){
   let profile=[[.1,0],[.12,.025],[.108,.085],[.06,.124],[.067,.193],[.095,.26],[.092,.3],[.08,.334],[.115,.495],[.127,.534],[.1,.582],[.14,.596],[.14,.77]]
   mesh(p,new T.LatheGeometry(profile.map(q=>new T.Vector2(...q)),18),timber,s*1.223,0,f*.524)
   cyl(p,rim,s*1.223,.555,f*.524,.124,.041)
   shadow(p,s*1.223,.002,f*.524,.63,.54)
  }
 }
 shadow(p,0,.001,0,4.75,2.58)
 let {t,g}=surface(1024,512)
 g.fillStyle=blue?'#174b47':'#912036';g.fillRect(0,0,1024,512)
 g.strokeStyle='#e7bb72';g.lineWidth=2;g.fillStyle='#ffdc98'
 for(let n of [10,22])g.strokeRect(n,n,1024-n*2,512-n*2)
 for(let u of [0,1]){g.save();if(u){g.translate(1024,512);g.rotate(pi)}
 for(let i=0;i<32;i++)motif12(g,32+31*i,16,i%2?3:6)
 for(let i=0;i<14;i++)motif12(g,16,40+32*i,5)
 g.restore()}
 for(let j=0;j<12;j++)for(let i=0;i<24;i++){g.fillStyle='#f9ddad25';motif12(g,52+i*40+(j%2)*13,40+j*39,4)}
 t.anisotropy=4
 mesh(p,new T.PlaneGeometry(2.78,1.43),new T.MeshPhongMaterial({map:t,shininess:5,specular:0x110a0b}),0,1.324,0).rotation.x=-pi/2
 return p
}
function parcel12(parent,number){
 const body=group(parent),lid=group(body,0,.334,-.472)
 const palette=['#a72136','#156361','#284674'],{g,t}=surface(512,512)
 g.fillStyle=palette[number];g.fillRect(0,0,512,512)
 for(let i=0;i<8;i++)for(let j=0;j<4;j++){
  g.fillStyle='#ffe1a0a9';motif12(g,i*64+32,j*128+56,13,6)
  g.fillStyle='#ffe1a091';motif12(g,i*64+12,j*128+104,6)
 }
 g.fillStyle='#e9b957';for(let j of [16,30,481,495])g.fillRect(0,j,512,5)
 t.anisotropy=4
 const paper=new T.MeshPhongMaterial({map:t,shininess:15,specular:0x281604})
 const goldFoil=new T.MeshPhongMaterial({color:0xf9be49,shininess:34,specular:0xffe6a0})
 const interior=new T.MeshPhongMaterial({color:0xf3d4a0,shininess:6})
 box(body,paper,0,.024,0,.865,.048,.96)
 box(body,interior,0,.075,0,.812,.06,.905)
 for(let s of [-1,1]){
  box(body,paper,0,.175,s*.463,.86,.321,.034)
  box(body,paper,s*.412,.175,0,.036,.321,.896)
  box(body,goldFoil,s*.412,.339,0,.036,.011,.957)
  box(body,goldFoil,0,.339,s*.463,.86,.011,.034)
  box(body,goldFoil,0,.168,s*.482,.105,.336,.009)
  box(body,goldFoil,s*.433,.168,0,.009,.336,.105)
 }
 box(lid,paper,0,.04,.472,.915,.113,1.008)
 box(lid,interior,0,-.029,.472,.856,.018,.948)
 const card=surface(360,384),ctx=card.g
 ctx.fillStyle='#ffedcb';ctx.fillRect(0,0,360,384)
 ctx.strokeStyle='#bd8136';ctx.lineWidth=4;ctx.strokeRect(13,13,334,358)
 ctx.fillStyle=palette[number];ctx.textAlign='center';ctx.font='italic 52px Georgia, serif'
 ctx.fillText('С Новым',180,174);ctx.fillText('годом!',180,238)
 ctx.fillStyle='#b98134';motif12(ctx,180,79,31,6);motif12(ctx,180,306,25,6)
 for(let s of [-1,1])for(let y of [86,300])motif12(ctx,180+57*s,y,11)
 card.t.anisotropy=4
 const inscription=mesh(lid,new T.PlaneGeometry(.76,.863),new T.MeshPhongMaterial({map:card.t,shininess:3}),0,-.042,.472)
 inscription.rotation.x=pi/2
 box(lid,goldFoil,0,.042,.472,.111,.126,1.02)
 box(lid,goldFoil,0,.044,.472,.93,.125,.11)
 const bow=group(lid,0,.108,.472)
 for(let s of [-1,1]){
  let c=new T.CatmullRomCurve3([[0,0,0],[.16,.114,-.065],[.234,.091,-.073],[.201,.035,-.028],[.12,.009,0],[0,.007,.01]].map(([x,y,z])=>new V(s*x,y,s*z)))
  let v=[],ix=[]
  for(let i=0;i<=24;i++){
   let point=c.getPoint(i/24)
   for(let d of [-1,1])v.push(point.x,point.y+.008,point.z+d*.034)
   let k=i*2;if(i)ix.push(k-2,k-1,k,k,k-1,k+1)
  }
  let geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(v,3));geom.setIndex(ix);geom.computeVertexNormals()
  goldFoil.side=T.DoubleSide;mesh(bow,geom,goldFoil)
  box(bow,goldFoil,.083*s,.007,.112,.062,.015,.269).rotation.y=.63*s
 }
 ball(bow,goldFoil,0,.04,0,.069).scale.y=.73
 return {body,lid}
}
function gateway12(parent,backwards){
 let gate=group(parent),p=group(gate),r=.987,h=2.286
 const metal=new T.MeshPhongMaterial({color:0xc38d46,specular:0xffcf96,shininess:34})
 const trail=[new V(-r,0,0)]
 for(let i=0;i<=40;i++)trail.push(new V(-r*cos(i*pi/40),h+r*sin(i*pi/40),0))
 trail.push(new V(r,0,0))
 const curve=new T.CurvePath()
 for(let i=1;i<trail.length;i++)curve.add(new T.LineCurve3(trail[i-1],trail[i]))
 const arch=new T.Shape()
 arch.moveTo(-r,0);arch.lineTo(-r,h);arch.absarc(0,h,r,pi,0,true);arch.lineTo(r,0);arch.closePath()
 let geo=new T.ShapeGeometry(arch,36),a=geo.attributes
 for(let i=0;i<a.position.count;i++)a.uv.setXY(i,.5+a.position.getX(i)/(2*r),a.position.getY(i)/(h+r))
 const {g,t}=surface(512,852)
 const grad=g.createLinearGradient(0,0,0,852)
 const colors=backwards?['#13162c','#5b3554','#fa9558','#292844']:['#09162f','#12455d','#55dabb','#163455']
 colors.forEach((v,i)=>grad.addColorStop([0,.42,.71,1][i],v));g.fillStyle=grad;g.fillRect(0,0,512,852)
 let seed=9421,pr=()=> (seed=seed*16807%2147483647)/2147483647
 for(let i=0;i<240;i++){g.fillStyle=pr()>.6?'#f7d192':'#f6fff1';motif12(g,pr()*512,pr()*533,pr()**4*5+1)}
 for(let j=0;j<48;j++){
  g.strokeStyle=backwards?'#ffb4830b':'#6fffc60e';g.lineWidth=6
  g.beginPath();g.moveTo(-16,605-j*7);g.bezierCurveTo(100,480-j*6,315,600-j*9,530,171-j*3);g.stroke()
 }
 let bloom=g.createRadialGradient(253,310,45,253,310,208)
 bloom.addColorStop(0,'#fff4b73d');bloom.addColorStop(1,'#ffee9d00');g.fillStyle=bloom;g.fillRect(0,0,512,550)
 g.fillStyle='#fff4c7';g.beginPath();g.arc(256,308,71,.34,4.36);g.arc(279,285,58,4.7,.94,true);g.fill()
 motif12(g,300,284,24);motif12(g,255,262,8)
 for(let j=0;j<3;j++){
  g.fillStyle=['#42718a','#224060','#0d2540'][j]
  for(let x=-15;x<543;x+=12){
   let y=603+j*64+sin(x*.012+2*j)*41,H=30+pr()*93+j*27+Math.abs(x-256)*.24
   for(let n=0;n<6;n++){
    let w=H*(.04+n*.028),u=y-H+n*H*.15
    g.beginPath();g.moveTo(x,u);g.lineTo(x-w,u+H*.3);g.lineTo(x+w,u+H*.3);g.fill()
   }
  }
  g.beginPath();g.moveTo(0,850);for(let x=0;x<=512;x+=2)g.lineTo(x,587+j*64+sin(x*.012+2*j)*41)
  g.lineTo(512,852);g.fill()
 }
 g.fillStyle='#b9e8ef';g.beginPath();g.moveTo(0,726);g.bezierCurveTo(256,822,290,661,512,713);g.lineTo(512,852);g.lineTo(0,852);g.fill()
 g.fillStyle=backwards?'#ffcb71':'#6ab6cb';g.beginPath();g.moveTo(0,852);g.bezierCurveTo(45,780,340,766,318,728);g.bezierCurveTo(437,767,213,796,429,852);g.fill()
 t.anisotropy=4
 mesh(p,geo,new T.MeshBasicMaterial({map:t,side:T.DoubleSide}))
 let gleam=new T.MeshBasicMaterial({color:backwards?0xffefb5:0xb8fff7})
 mesh(p,new T.TubeGeometry(curve,110,.083,12),metal)
 mesh(p,new T.TubeGeometry(curve,110,.028,8),gleam,0,0,.079)
 let fx=group(p),glowColor=backwards?0xffba57:0x62efed
 for(let i=0;i<=30;i++){
  const q=curve.getPoint(i/30)
  const sprite=add(fx,new T.Sprite(new T.SpriteMaterial({map:fade,transparent:true,blending:T.AdditiveBlending,color:glowColor,depthWrite:false})),q.x,q.y,.102)
  sprite.scale.setScalar(.66)
 }
 for(let s of [-1,1]){
  cyl(p,metal,r*s,.12,0,.117,.24,.155)
  cyl(p,metal,r*s,h,0,.128,.045)
  cyl(p,metal,r*s,h-.09,0,.114,.048)
 }
 const pts=new T.BufferGeometry(),va=new Float32Array(150*3),dirs=[]
 for(let i=0;i<150;i++){dirs.push([pr()*6.28,pr()*3.24,.23+pr()*.64,pr()*.84+.16])}
 pts.setAttribute('position',new T.BufferAttribute(va,3))
 const stars=add(p,new T.Points(pts,new T.PointsMaterial({color:0xffefbc,map:fade,size:.099,transparent:true,blending:T.AdditiveBlending,depthWrite:false})))
 stars.frustumCulled=false
 const radiant=mesh(p,new T.PlaneGeometry(3.9,5.9),new T.MeshBasicMaterial({color:glowColor,map:fade,transparent:true,blending:T.AdditiveBlending,depthWrite:false}),0,1.8,.136)
 gate.userData.tick12=(sec,f)=>{
  gate.visible=f>0
  if(!gate.visible)return
  p.scale.set(.05+.95*f,f,1)
  radiant.material.opacity=.29+sin(sec*2)*.1
  for(let i=0;i<dirs.length;i++){
   let [a,y,v,b]=dirs[i],Y=(y+sec*v)%3.28,X=(.2+.8*b)*sin(a+sec*v*.48)*(Y<h?1:Math.sqrt(Math.max(0,1-(Y-h)**2)))
   va.set([X,Y,.19+b*.105],i*3)
  }
  pts.attributes.position.needsUpdate=true
 }
 return gate
}
function sign12(parent,x,y,z,yaw,title,span){
 const p=group(parent,x,y,z);p.rotation.y=yaw
 const {g,t}=surface(1024,228)
 g.fillStyle='#153338';g.fillRect(0,0,1024,228)
 g.strokeStyle='#eec473';g.lineWidth=4
 g.strokeRect(10,10,1004,208);g.strokeRect(21,21,982,186)
 g.fillStyle='#ffdc96';for(let j of [88,936]){motif12(g,j,114,42);motif12(g,j,66,8);motif12(g,j,162,8)}
 g.font='italic 103px Georgia,serif';g.textAlign='center';g.fillStyle='#ffe9bc';g.fillText(title,512,146,738)
 t.anisotropy=4
 box(p,timber,0,0,0,span+.11,span*.222+.095,.074)
 mesh(p,new T.PlaneGeometry(span,span*.222),new T.MeshBasicMaterial({map:t}),0,0,.041)
 for(let s of [-1,1])wire(p,[new V(s*span*.4,span*.11,0),new V(s*span*.39,span*.27,-.015),new V(s*span*.39,span*.33,-.058)],.012,brass)
 return p
}
function mailroom12(){
 const stock=counter12(annex10,-10.97,.846,0,true),packing=counter12(annex10,-10.97,5.354,pi,false)
 sign12(annex10,-10.97,3.04,-.245,0,'Игрушки',2.45)
 sign12(annex10,-10.97,3.04,6.445,pi,'Упаковка',2.45)
 sign12(annex10,-15.31,4.14,3.1,pi/2,'Полярная почта',3.31)
 const signets=[]
 for(let k=0;k<3;k++){
  const p=group(annex10,-15.23,3.48,3.1-(k-1)*.52);p.rotation.y=pi/2
  ring(p,brass,0,.186,.018)
  const shape=new T.Shape();shape.moveTo(0,.154)
  for(let n=0;n<10;n++){let r=n%2?.077:.154;shape.lineTo(sin(pi*n/5)*r,cos(pi*n/5)*r)}
  shape.closePath()
  const star=mesh(p,new T.ShapeGeometry(shape),new T.MeshBasicMaterial({color:0xffe6a3,side:T.DoubleSide}),0,0,.02)
  const halo=add(p,new T.Sprite(new T.SpriteMaterial({map:fade,blending:T.AdditiveBlending,color:0xffa525,depthWrite:false})),0,0,.03)
  halo.scale.setScalar(.85)
  signets.push({star,halo})
 }
 const tall=deer12(annex10,false),small=deer12(annex10,true)
 tall.position.set(-14.42,0,1.63);tall.rotation.y=1.06
 small.position.set(-13.46,0,.83);small.rotation.y=.72
 const sack=sack12(annex10);sack.position.set(-13.82,0,5.08);sack.rotation.y=2.19
 const gate=gateway12(annex10,false);gate.position.set(-15.06,.02,3.1);gate.rotation.y=pi/2
 const frames=group(annex10)
 const parcels=[0,1,2].map(n=>parcel12(frames,n))
 const toys=mail12.stock.map((j,i)=>{
  const o=put(frames,j,0,0,0,1,true)
  const spot=group(stock,(i%3-1)*.775,1.328,i<3?-.309:.36)
  const shade=group(spot)
  shadow(shade,0,.003,0,.66,.95)
  return {o,shade}
 })
 const shadows=[0,1,2].map(n=>{const p=group(packing);shadow(p,0,1.331,0,1.45,1.602);return p})
 const mitts=gloves.clone();frames.add(mitts)
 const pile=group(annex10,-14.53,.014,5.48)
 for(let j=0;j<2;j++){
  const b=parcel12(pile,j+1);b.body.position.y=j*.384;b.body.rotation.y=j*.4-.32;b.body.scale.setScalar(.84)
 }
 const carpet=surface(512,512),ctx=carpet.g
 ctx.fillStyle='#762533';ctx.fillRect(0,0,512,512)
 for(let j=0;j<18000;j++){ctx.fillStyle=j%2?'#34111633':'#f0ab5929';ctx.fillRect((j*1119.835)%512,(j*j*17.27)%512,3,1)}
 for(let i=0;i<8;i++){ctx.strokeStyle=['#bc894e','#441920','#ca8451','#ae4240','#441920','#c59b67','#561623','#b2884d'][i];ctx.lineWidth=i===3?14:3;ctx.strokeRect(6+i*5,6+i*5,500-i*10,500-i*10)}
 for(let j=0;j<4;j++){
  for(let i=0;i<18;i++){ctx.fillStyle='#f9d591';motif12(ctx,51+24*i,28,8)}
  for(let i=0;i<12;i++){ctx.fillStyle='#dc965c90';motif12(ctx,64+34*i,64,10)}
  ctx.translate(512,0);ctx.rotate(pi/2)
 }
 for(let r=195;r>45;r-=13){ctx.fillStyle=r%2?'#ac6238':'#60232e';motif12(ctx,256,256,r,8)}
 carpet.t.anisotropy=4
 mesh(annex10,new T.PlaneGeometry(4.76,2.52),new T.MeshPhongMaterial({map:carpet.t,shininess:3}),-11.34,.005,3.1).rotation.x=-pi/2
 return {stock,packing,tall,small,sack,gate,frames,parcels,toys,mitts,shadows,signets}
}

// Polar Post. Indices 11–14 are reachable from the annex, 15–16 only from the clearing.
zones.push({x:-10.97,z:innerWidth/innerHeight<.68?3.72:3.26,yaw:0,pitch:-.538},{x:-10.97,z:2.99,yaw:pi,pitch:-.48},
 {x:-12.25,z:3.22,yaw:2.44,pitch:-.543},{x:-11.12,z:3.62,yaw:.906,pitch:-.287},
 {x:40,z:4.45,yaw:0,pitch:-.195},{x:40,z:5.48,yaw:pi,pitch:-.129})
titles.push('Игрушки','Упаковка','Мешок подарков','Два помощника','Северное сияние','На почту','Портал')
zones.push({x:-14.8,z:3.1,yaw:pi/2,pitch:-.159})
const veil12=document.createElement('div')
veil12.id='veil12';document.body.append(veil12)
function next12(){
 const m=mail12
 if(m.out)return 'home'
 if(m.sent===3)return 'enter'
 if(m.lift)return 'drop'
 if(m.shut)return 'lift'
 if(m.packed.length===2*m.sent+2)return 'close'
 return m.carry>=0?'place':'take'
}
function steps12(){
 return {
 take:[11,'К игрушкам','Взять игрушку','Выбери игрушку на зелёном столе'],
 place:[12,'К коробке','Положить в коробку','Нажми на открытую коробку, чтобы уложить игрушку'],
 close:[12,'К коробке','Закрыть коробку','Обе игрушки внутри. Пора опустить крышку'],
 lift:[12,'К коробке','Взять коробку','Подарок готов к отправке'],
 drop:[13,'К мешку','В мешок','Опусти подарок в большой красный мешок'],
 enter:[17,'Войти в портал','Войти в портал','Все подарки собраны. Пройди сквозь сияющую арку'],
 home:[16,'Вернуться через портал','Вернуться через портал','Осмотрись на поляне. Обратный путь — сквозь золотую арку']
 }[next12()]
}
function readyAt12(j){
 let p=zones[j],v=player
 if(destination||!p)return false
 if(Math.hypot(v.x-p.x,v.z-p.z)<.34&&Math.abs(delta(v.yaw,p.yaw))<.4)return true
 let [x,z]=j===11?[-10.97,.846]:j===12?[-10.97,5.354]:[-13.82,5.08]
 return j<=13&&Math.hypot(v.x-x,v.z-z)<2.78&&Math.abs(delta(v.yaw,Math.atan2(v.x-x,v.z-z)))<.64
}
function postUI12(){
 const m=mail12
 if(!inPost12()||held>=0||reading7||fuel8){
  if(m.inside){
   m.inside=false;m.last='';document.body.classList.remove('post12')
   if(walking&&held<0&&!reading7&&!fuel8)viewUI()
  }
  return false
 }
 if(!m.inside){
  m.inside=true;actionId8='';m.last=''
  actions8.textContent='';near.textContent=''
  document.body.classList.remove('near8','fuel')
  document.body.classList.add('post12')
 }
 if(m.out)return ui13()
 const n=next12(),[j,walk,act,help]=steps12(),nearby=readyAt12(j)
 const key=[n,active,!!destination,m.motion?.type||'',m.cross?.back??'',nearby,m.sent,m.carry,m.packed.length,door10.dark].join('/')
 if(key===m.last)return true
 m.last=key
 const count=m.packed.length-m.sent*2
 sub.textContent=m.out?'✦  ЗИМНЯЯ ПОЛЯНА  ✦':m.sent===3?'✦  ПОЛЯРНАЯ ПОЧТА  ✦':'КОРОБКА '+(m.sent+1)+' / 3  ·  ИГРУШКИ '+count+' / 2'
 title1.textContent=m.out?'Северное сияние':m.sent===3?'Портал открыт':m.carry>=0?data[m.stock[m.carry]][0]:m.lift?'Подарок в руках':active===14?'Два помощника':'Полярная почта'
 hint.textContent=m.motion?m.motion.label:destination?(active===14?'Помощники ждут три коробки по две игрушки':(titles[active]||'Полярная почта')):help
 clearNav17()
 if(m.cross||m.motion)return true
 if(destination){btn('Остановиться',()=>{stop();endTrip();m.last='';postUI12()});return true}
 const action=(label,f,on=false)=>btn(label,()=>{if(!m.motion&&!m.cross&&!destination&&inPost12())f()},on)
 action(nearby?act:walk,()=>act12(),true)
 if(!m.out){
  if(carrying12()){
   if(m.lift)action('На стол',()=>move12('unlift'))
   else action('Вернуть игрушку',()=>move12('back'))
  }else{
   if(active!==14)action('Олени',()=>driveTo(zones[14],14))
   action('В мастерскую',()=>driveTo(zones[0],0))
  }
 }
 return true
}
function act12(i=-1){
 const m=mail12,n=next12(),[zone]=steps12()
 if(!inPost12()||m.cross||m.motion||destination||!m.stage)return
 if(n==='home'||n==='enter'){
  driveTo(zones[zone],zone);m.auto=true;return
 }
 if(!readyAt12(zone)){driveTo(zones[zone],zone);return}
 if(n==='take'){
  if(i<0)i=m.stock.findIndex((v,j)=>!m.packed.includes(j))
  if(i<0||m.packed.includes(i))return
 }
 move12(n,i)
}
function move12(type,i=-1){
 const m=mail12
 if(m.motion||m.cross||!inPost12())return
 if((type==='back'||type==='unlift')&&!readyAt12(type==='back'?11:12)){
  const k=type==='back'?11:12
  driveTo(zones[k],k);if(destination)m.auto=type;return
 }
 stop();endTrip();walkZoom=1
 const label={take:'Берём игрушку',back:'Возвращаем игрушку',place:'Укладываем игрушку',close:'Завязываем бант',lift:'Берём подарок',unlift:'Возвращаем коробку',drop:'Отправляем подарок'}[type]
 m.motion={type,i,start:performance.now(),label}
 document.body.classList.add('flight12')
 dirty=true;postUI12()
}
function finish12(a,now){
 const m=mail12
 switch(a.type){
 case 'take':m.carry=a.i;break
 case 'back':m.carry=-1;break
 case 'place':m.packed.push(m.carry);m.carry=-1;break
 case 'close':m.shut=true;break
 case 'lift':m.lift=true;break
 case 'unlift':m.lift=false;break
 case 'drop':
  m.lift=m.shut=false;m.sent++
  if(m.sent===3)m.opened=now+(still?0:605)
  break
 }
 if(a.type==='drop'&&m.sent===3&&!still){
  m.motion={type:'reveal',label:'Три звезды зажглись над проходом',start:now,yaw:player.yaw,pitch:player.pitch}
  savePost12();postUI12()
  return
 }
 m.motion=null;document.body.classList.remove('flight12')
 savePost12();postUI12()
}
function touchPost12(x,y,key=false){
 const m=mail12,r=m.stage
 if(!r||m.motion||m.cross)return true
 const ray12=new T.Raycaster()
 ray12.setFromCamera({x:x/innerWidth*2-1,y:1-y/innerHeight*2},C)
 const hits=o=>o&&o.visible&&ray12.intersectObject(o,true).length
 const n=next12()
 if(m.out){
  if(touch13(ray12,key))return true
  if(hits(m.returnGate))act12()
  else if(key)return true
  else{
   let v=ray12.ray.intersectPlane(new T.Plane(new V(0,1,0),0),new V())
   if(v)driveTo({x:clamp(v.x,35.04,44.96),z:clamp(v.z,unlocked14()?-11.6:-5.95,5.92)})
  }
  return true
 }
 if(n==='enter'&&hits(r.gate)){act12();return true}
 if(n==='take'){
  let best=-1,min=0
  r.toys.forEach(({o},i)=>{
   if(!o.visible||m.packed.includes(i))return
   let q=o.position.clone().project(C)
   if(Math.abs(q.z)>1)return
   const gap=Math.hypot(x-(q.x+1)*innerWidth/2,y-(1-q.y)*innerHeight/2)
   let distance=hits(o)?0:gap
   if((best<0||distance<min)&&distance<24){best=i;min=distance}
  })
  if(best>=0){act12(best);return true}
 }
 const visit=i=>{if(i===steps12()[0])act12();else driveTo(zones[i],i)}
 if(hits(r.sack)){visit(13);return true}
 if(hits(r.small)||hits(r.tall)){driveTo(zones[14],14);return true}
 if(hits(r.packing)||r.parcels.some((b,i)=>!(i===m.sent&&m.lift)&&hits(b.body))){visit(12);return true}
 if(hits(r.stock)){visit(11);return true}
 if(key){act12();return true}
 return false
}
function pan12(now){
 const a=mail12.motion
 if(a?.type!=='reveal')return
 const t=ease7((now-a.start-160)/1050)
 const yaw=Math.atan2(player.x+15.06,player.z-3.1)
 const pitch=-Math.atan2(.95,Math.hypot(player.x+15.06,player.z-3.1))
 player.yaw=a.yaw+delta(a.yaw,yaw)*t
 player.pitch=a.pitch+(pitch-a.pitch)*t
 lastYaw=player.yaw
}
function crossing12(now){
 const m=mail12
 if(!m.cross){
  const atGate=m.out?player.z>=5.38&&Math.abs(player.x-40)<.9:player.x<=-14.65&&Math.abs(player.z-3.1)<.9
  if(!atGate||m.sent<3||m.motion||held>=0||!inPost12())return
  stop();endTrip();m.cross={back:m.out,start:now,moved:false};document.body.classList.add('pass12')
  m.last='';postUI12()
 }
 const c=m.cross,t=still?1:clamp((now-c.start)/1240,0,1)
 if(t>=.45&&!c.moved){
  c.moved=true
  field16(m)
  m.out=!c.back;m.visited=true;m.field.visible=m.out
  snow13.hand=-1;snow13.choice=0
  if(m.out)zones[15]=entry13()
  document.body.classList.toggle('outdoor13',m.out)
  room.visible=!m.out
  active=m.out?15:10
  Object.assign(player,m.out?zones[15]:{x:-13.88,z:3.1,yaw:-pi/2,pitch:-.29})
  lastYaw=player.yaw;walkZoom=1;savePost12()
 }
 veil12.style.opacity=String(t<.45?ease7(t/.45):1-ease7((t-.45)/.55))
 dirty=true
 if(t===1){m.cross=null;document.body.classList.remove('pass12');m.last='';postUI12()}
}
function renderPost12(now){
 const m=mail12
 if(!walking||!door10.open&&!door10.opening)return
 if(!m.stage){if(player.x> -2&&!door10.opening)return;m.stage=mailroom12()}
 if(player.x> -2&&!m.out&&!door10.opening&&!m.cross)return
 if(!destination&&m.auto&&inPost12()){
  let job=m.auto;m.auto=false
  if(typeof job==='string')move12(job)
 }
 crossing12(now)
 const time=still?0:now*.001
 if(m.out){
  m.field.userData.tick12(time);m.returnGate.userData.tick12(time,1);render13(now,time);return
 }
 const r=m.stage
 if(r.tall.userData.tick12)r.tall.userData.tick12(time)
 if(r.small.userData.tick12)r.small.userData.tick12(time+.5)
 const a=m.motion,type=a?.type,anim=a?(still?1:clamp((now-a.start)/(type==='drop'?1050:type==='reveal'?1820:type==='close'?820:645),0,1)):0
 const f=ease7(anim)
 const opening=m.sent===3?(still||!m.opened?1:ease7((now-m.opened)/1240)):0
 r.gate.userData.tick12(time,opening)
 if(m.sent===3&&opening<1)dirty=true
 for(let [i,{star,halo}] of r.signets.entries()){
  star.material.color.setHex(i<m.sent?0xffef99:0x9d7446);halo.visible=i<m.sent
 }
 const t=type==='drop'?ease7((anim-.46)/.51):0
 r.sack.userData.fill12((m.sent+t)/3)
 const reach=Math.tan(pi*C.fov/360),span=reach*C.aspect
 const palm=new V(Math.min(.67,span*.54),-reach*.385,-1.05).applyQuaternion(C.quaternion).add(C.position)
 const grip=Math.min(.242,span*.395)
 const bend=sin(pi*f)
 // Coordinate all the poses in world space, including the two objects already in the parcel.
 const target=new V(-10.97,1.336,5.354)
 const closed=type==='close'?f:Number(m.shut)
 const lifting=type==='lift'?f:type==='unlift'?1-f:Number(m.lift)
 const activeBox=r.parcels[m.sent]
 for(let [i,{body,lid}] of r.parcels.entries()){
  let current=i===m.sent,offset=i-m.sent
  body.visible=i>=m.sent&&(!current||!m.lift||inPost12()&&held<0)
  const shade=r.shadows[i]
  shade.visible=body.visible&&(!current||lifting<.7)
  const wait=i===1?-1:1
  const v=type==='drop'&&offset===1?ease7((anim-.62)/.38):0
  const scale=current?1:.712+.288*v
  shade.position.x=current?0:wait*.973*(1-v)
  body.position.copy(target);body.position.x-=shade.position.x
  body.rotation.set(0,pi,0);body.scale.setScalar(scale)
  lid.rotation.x=current?-(1-closed)*1.45:offset===1?-v*1.45:0
  if(!current)continue
  if(lifting>0){
   const q=C.quaternion.clone().multiply(new T.Quaternion().setFromEuler(new T.Euler(.38,-.24,.055)))
   const point=palm.clone().add(new V(0,-grip*.4,0).applyQuaternion(C.quaternion))
   body.position.lerp(point,lifting);body.quaternion.slerp(q,lifting);body.scale.setScalar(1+(grip*1.59-1)*lifting)
   if(type==='lift'||type==='unlift')body.position.y+=bend*.25
   if(type==='drop'){
    const mouth=r.sack.userData.mouth12.clone().add(r.sack.position)
    mouth.y-=.31*f
    body.position.lerp(mouth,f);body.position.y+=sin(pi*f)*.9
    body.quaternion.slerp(new T.Quaternion().setFromAxisAngle(new V(0,1,0),2.29),f)
    body.scale.setScalar((grip*1.59+(.39-grip*1.59)*f)*(1-ease7((f-.72)/.28)))
   }
  }
  body.updateMatrixWorld(true)
 }
 for(let [i,{o,shade}] of r.toys.entries()){
  let index=m.packed.indexOf(i),isHand=m.carry===i,select=type==='take'&&a.i===i
  shade.visible=index<0&&!select&&!isHand
  o.visible=(index<0||index>=2*m.sent&&!m.shut)&&(!isHand||inPost12()&&held<0)
  if(!o.visible)continue
  o.position.set(-10.97+(i%3-1)*.775,1.379,.846+(i<3?-.309:.36)+.051)
  o.rotation.set(-pi/2,0,(i%3-1)*.114)
  o.scale.setScalar(.234)
  const inBox=index>=0||isHand&&type==='place'
  if(inBox){
   const slot=index>=0?index-2*m.sent:m.packed.length-2*m.sent
   o.position.set((slot-.5)*.381,.169,.069).applyMatrix4(activeBox.body.matrixWorld)
   o.rotation.set(0,pi,0);o.rotateX(-pi/2);o.scale.setScalar(.31)
  }
  if(isHand||select){
   const h=select?f:type==='back'||type==='place'?1-f:1
   const q=C.quaternion.clone().multiply(new T.Quaternion().setFromEuler(new T.Euler(-.09,-.24,.15)))
   o.quaternion.slerp(q,h)
   o.position.lerp(palm,h);o.position.y+=.205*bend
   o.scale.setScalar(o.scale.x+(grip-o.scale.x)*h)
  }
 }
 const hands=type==='take'||type==='lift'?f:['unlift','place','back','drop'].includes(type)?1-ease7(anim*1.65):Number(carrying12())
 r.mitts.visible=hands>0&&inPost12()&&held<0
 if(r.mitts.visible){
  r.mitts.position.copy(palm).add(new V(0,-grip*.25-(1-hands)*.81,-grip*.15).applyQuaternion(C.quaternion))
  r.mitts.quaternion.copy(C.quaternion);r.mitts.scale.setScalar(grip*.94)
  for(const [i,mitten] of r.mitts.children.entries())mitten.position.x=(i?1:-1)*(m.lift||type==='lift'?1.09:.774)
 }
 if(a){
  dirty=true
  if(anim===1)finish12(a,now)
 }
}
function journal12(repeat=false){
 if(mail12.out)return journal13(repeat)
 const m=mail12,inside=inPost12(),dialog=journal9
 const head=document.getElementById('heading9'),body=document.getElementById('intro9'),trail=document.getElementById('trail9')
 const clue=document.getElementById('clue9'),options=document.getElementById('choices9')
 const ctl=(label,fn,primary=false)=>{
  const el=document.createElement('button');el.type='button';el.textContent=label;el.className=primary?'cta9':'quiet9';el.onclick=fn;options.append(el)
 }
 const leave=()=>{dialog.close();if(reading7)finishReading7()}
 const n=next12()
 dialog.querySelector('.caption9').textContent='Ёлочные истории  ·  Глава II'
 head.textContent=repeat?'Собрать заново?':m.visited?'Северное сияние':m.sent===3?'Портал открыт':'Полярная почта'
 body.classList.remove('story9')
 const riddles={
  take:'Два оленя ждут на почте за шкафом. Для шести игрушек у них есть три домика с крышками. Сколько гостей поместится в каждом?',
  place:'Одна уже в варежках. Её домик с золотой лентой ждёт на другом столе.',
  close:'Два гостя в домике, но снег залетает внутрь. Чего им не хватает над головой?',
  lift:'Лента завязана, сюрприз готов. Чьи варежки доставят его к месту отправки?',
  drop:'У него пушистый воротник, а рукавов нет. Вместо пуговиц золотой шнурок. Что ждёт твой подарок?',
  enter:'Три звезды зажглись над аркой. Теперь сквозь зимний пейзаж можно пройти.',
  home:score13()===2?'За упряжкой виден дом. Его дверь сияет золотом. Вернись на поляну через портал и подойди к крыльцу.':'Портал ведёт на поляну. Под северным сиянием ждут снеговик и три оленя. Разгадано загадок на поляне — '+score13()+' из 2.'
 }
 body.textContent=repeat?'Все шесть игрушек снова появятся на зелёном столе. Портал закроется, а проход за шкафом останется открытым.':m.visited?riddles.home:riddles[n]
 trail.hidden=repeat;trail.textContent='';trail.setAttribute('aria-label','В мешке '+m.sent+' из 3 коробок')
 for(let j=0;j<3;j++){if(j)trail.append(document.createElement('i'));let mark=document.createElement('span');mark.classList.toggle('done9',j<m.sent);mark.textContent=j<m.sent?'✦':['I','II','III'][j];trail.append(mark)}
 clue.hidden=true;clue.textContent='';options.textContent=''
 if(repeat){
  ctl('Снова за подарками',()=>{leave();clearPost12();savePost12();go(10);postUI12()},true)
  ctl('Отмена',()=>journal12())
 }else{
  ctl(!inside?'В тайную комнату':m.out?'Вернуться через портал':m.sent===3?'Войти в портал':'Искать самому',()=>{
   leave()
   if(!inside)driveTo(zones[10],10)
   else if(m.out||m.sent===3)act12()
  },true)
  if(m.sent!==3){ctl('Ещё намёк',()=>{
   clue.textContent=['На зелёном сукне шесть нарядных игрушек. Выбери любую, которую ещё не отправили.','Проверь, что у каждой игрушки есть пара. Тогда крышка закроется.','Горловина красного мешка достаточно широка для подарка.'][n==='take'?0:n==='drop'||n==='lift'?2:1]
   clue.hidden=false
   const more=options.querySelector('[data-more]')
   more.textContent='Показать ответ'
   more.onclick=()=>{clue.textContent='Собери три коробки по две игрушки и положи их в мешок. '+steps12()[3]+'.';more.remove()}
  });options.lastElementChild.setAttribute('data-more','')}
  if(inside&&!m.out&&!carrying12())ctl('В мастерскую',()=>{leave();driveTo(zones[0],0)})
  if(m.sent===3)ctl('Повторить упаковку',()=>journal12(true))
  ctl('Пройти ещё раз',()=>journalView9(true))
 }
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0;options.firstElementChild.focus({preventScroll:true})
}

// The three stags share the same two immutable buffers. Each garland has its own dimmer.
function wireDeer13(parent,k=0){
 const root=new T.Group
 parent.add(root)
 const {sin,cos,PI:pi}=Math,tau=pi*2,W=T.Vector3
 const clock={value:0},power={value:0},phase={value:(Number(k)||0)*2.399963}
 const uniforms={clock,power,phase}
 function forge(){
  const xyz=[],normal=[],style=[],indices=[],centres=[],corners=[],sparks=[],quads=[]
  let seed=132025
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const point=p=>p.isVector3?p:new W(...p)
  function vertex(p,n,grade,kind=0,pulse=0){
   xyz.push(p.x,p.y,p.z);normal.push(n.x,n.y,n.z);style.push(grade,kind,pulse)
  }
  function bead(p,x,y,z,kind,grade=1){
   const g=new T.SphereGeometry(1,10,7),a=g.attributes.position,b=g.attributes.normal
   const off=xyz.length/3,scale=new W(x,y,z)
   for(let i=0;i<a.count;i++){
    const v=new W().fromBufferAttribute(a,i).multiply(scale).add(p)
    const n=new W().fromBufferAttribute(b,i).divide(scale).normalize()
    vertex(v,n,grade,kind)
   }
   for(let id of g.index.array)indices.push(off+id)
  }
  // The bulbs are real faceted beads when unlit. Only their light is camera facing.
  const axes=[[0,1,0],[1,0,0],[0,0,1],[-1,0,0],[0,0,-1],[0,-1,0]].map(point)
  function lamp(p,size=1,star=false){
   const i=xyz.length/3,j=centres.length/3,angle=rand()*tau
   const radius=size*(.0125+.0045*rand()),temp=rand()
   for(const axis of axes)vertex(p.clone().addScaledVector(axis,radius),axis,temp,1,angle)
   for(let l=0;l<4;l++){
    indices.push(i,i+1+l,i+1+(l+1)%4,i+5,i+1+(l+1)%4,i+1+l)
    centres.push(p.x,p.y,p.z)
    corners.push(l===0||l===3?-1:1,l<2?-1:1)
    sparks.push(radius,angle,temp,star?1:0)
   }
   quads.push(j,j+1,j+2,j,j+2,j+3)
  }
  // Parallel transport keeps a wire round even through a nearly vertical bend.
  function rod(path,r,grade=1,pitch=0,closed=false,sides=5){
   const pts=path.map(point),last=pts.length-1,off=xyz.length/3,beads=[]
   let normalAxis=new W(1,0,0),until=pitch*(.18+.64*rand())
   for(let i=0;i<=last;i++){
    const p=pts[i],a=pts[i?i-1:closed?last-1:0],b=pts[i<last?i+1:closed?1:last]
    const dir=b.clone().sub(a).normalize()
    normalAxis.addScaledVector(dir,-normalAxis.dot(dir))
    if(normalAxis.lengthSq()<.0001)normalAxis.crossVectors(dir,new W(0,0,1))
    normalAxis.normalize()
    const right=new W().crossVectors(dir,normalAxis)
    const rad=typeof r==='number'?r:r(i/last)
    for(let j=0;j<sides;j++){
     const theta=j*tau/sides
     const n=normalAxis.clone().multiplyScalar(cos(theta)).addScaledVector(right,sin(theta))
     vertex(p.clone().addScaledVector(n,rad),n,grade)
     if(i){
      const m=off+sides*(i-1),u=m+j,v=m+(j+1)%sides
      indices.push(u,v,u+sides,v,v+sides,u+sides)
     }
    }
    if(i&&pitch){
     const len=p.distanceTo(a)
     while(until<=len&&len>0){
      beads.push(a.clone().lerp(p,until/len))
      until+=pitch*(.91+.18*rand())
     }
     until-=len
    }
   }
   // The rod references contiguous vertex rings, so append its bulbs afterwards.
   for(const p of beads)lamp(p,grade>1?.99:.86,rand()<.067)
  }
  function arc(pts,r,grade=1,pitch=0,count=pts.length*3){
   const curve=new T.CatmullRomCurve3(pts.map(point))
   rod(curve.getPoints(count),r,grade,pitch)
  }
  // Section rows are centre XYZ, lateral radius, second radius, and its angle in YZ.
  // Longitudinal ribs, bent hoops and a fine diagonal winding define an open volume.
  function cage(rows,rails,r,hoops,twists=0,spacing=.127){
   const last=rows.length-1,segments=last*2
   function at(t,a){
    const n=Math.min(last-1,Math.floor(t)),f=t-n
    const A=rows[Math.max(n-1,0)],B=rows[n],C=rows[n+1],D=rows[Math.min(last,n+2)]
    function c(j){
     const u=A[j],v=B[j],w=C[j],x=D[j]
     return v+.5*f*((w-u)+f*((2*u-5*v+4*w-x)+f*(3*(v-w)+x-u)))
    }
    const side=sin(a)*c(4),theta=c(5)
    return new W(c(0)+c(3)*cos(a),c(1)+side*cos(theta),c(2)+side*sin(theta))
   }
   for(let j=0;j<rails;j++){
    const a=tau*j/rails,main=j%2===0
    const path=Array.from({length:segments+1},(_,u)=>at(last*u/segments,a))
    rod(path,r*(main?1:.73),main?1.12:.9,j%2===0?spacing:0)
   }
   for(const n of hoops){
    const sides=rails>4?16:10
    rod(Array.from({length:sides+1},(_,i)=>at(n,tau*i/sides)),r*.72,.84,0,true,4)
   }
   if(twists)for(let s of [-1,1]){
    const n=Math.ceil(twists*16)+6
    rod(Array.from({length:n+1},(_,i)=>at(last*i/n,.42+s*tau*twists*i/n)),
      r*.53,.78,s>0?.149:0,false,4)
   }
  }
  // The loin tucks up behind the ribs. The brisket hangs below the shoulder.
  cage([
   [0,1.223,-.651,.034,.081,0],[0,1.215,-.605,.144,.197,0],
   [0,1.193,-.474,.207,.257,0],[0,1.203,-.31,.213,.228,0],
   [0,1.161,-.126,.21,.25,0],[0,1.13,.098,.225,.301,0],
   [0,1.15,.282,.229,.321,0],[0,1.184,.412,.194,.299,0],
   [0,1.217,.492,.125,.212,0],[0,1.25,.527,.04,.088,0]
  ],8,.009,[0,1,2.1,3.55,4.8,6,7.3,8.35,9],1.66)
  // A convex throat and long, slightly concave nape carry the raised head.
  cage([
   [0,1.311,.331,.197,.244,1.91],[0,1.439,.368,.176,.216,1.92],
   [0,1.586,.449,.138,.17,2.04],[0,1.742,.522,.113,.132,1.94],
   [0,1.893,.554,.107,.116,1.69],[0,2.003,.58,.103,.106,1.66]
  ],8,.0086,[0,1.15,2.12,3.04,4],1.2,.119)
  cage([
   [0,2.001,.476,.054,.084,0],[0,2.018,.552,.131,.163,0],
   [0,2.022,.663,.153,.157,0],[0,2.013,.765,.127,.123,0],
   [0,2.012,.875,.088,.09,0],[0,2.025,.965,.078,.073,0],
   [0,2.044,1.012,.048,.045,0]
  ],8,.0078,[1,2.2,3.3,4.82,5.75],0,.115)
  bead(new W(0,2.062,.992),.078,.047,.045,2)
  for(let s of [-1,1]){
   arc([[s*.064,2.05,.998],[s*.072,2.049,.975],[s*.082,2.027,.952]],.006,1.2)
   arc([[s*.099,1.978,.842],[s*.079,1.967,.936],[s*.057,1.997,1.005],[0,2.005,1.018]],.0064,.98)
   // A dark eye sits in a small gold bezel underneath the swept brow.
   const eye=new W(.136*s,2.057,.723)
   bead(eye,.023,.033,.039,2)
   const lid=Array.from({length:17},(_,j)=>{
    const a=j*tau/16
    return new W(s*(.144-.017*cos(a)),2.057+.032*sin(a)-.008*cos(a),.723+.044*cos(a))
   })
   rod(lid,.006,1.3,0,true)
   bead(new W(s*.155,2.068,.739),.006,.008,.008,3)
   // Ears are hollow leaves: a rolled edge, centre vein, and a curved inner fold.
   const ear=[[.101,2.09,.563],[.192,2.087,.512],[.307,2.15,.475],[.376,2.237,.445],
    [.261,2.225,.475],[.156,2.161,.529],[.101,2.09,.563]].map(([x,y,z])=>[s*x,y,z])
   arc(ear,.0087,1.22,.117,20)
   arc([[s*.116,2.109,.535],[s*.24,2.154,.455],[s*.376,2.237,.445]],.0062,.92)
   arc([[s*.126,2.1,.551],[s*.239,2.161,.517],[s*.313,2.179,.48]],.0054,.84)
   // The beam sweeps back, then curls forward to the crown. Each tine tapers.
   function horn(path,w,n){
    const pts=path.map(([x,y,z])=>[x*s,y,z])
    arc(pts,t=>w*(1-.64*t*t),1.27,.087,n)
    lamp(point(pts[pts.length-1]),1.06,true)
   }
   horn([[.093,2.117,.642],[.156,2.244,.531],[.297,2.37,.342],[.418,2.515,.257],
    [.473,2.674,.302],[.437,2.781,.412],[.397,2.833,.503]],.021,22)
   horn([[.155,2.239,.538],[.19,2.296,.578],[.204,2.348,.719],[.199,2.441,.792]],.0155,11)
   horn([[.283,2.359,.358],[.309,2.452,.394],[.312,2.554,.534],[.282,2.664,.606]],.015,12)
   horn([[.408,2.498,.263],[.478,2.55,.181],[.552,2.641,.135],[.569,2.748,.164]],.0148,11)
   horn([[.46,2.646,.284],[.401,2.693,.25],[.345,2.751,.229],[.318,2.807,.238]],.0125,10)
   // Shoulder and flank scrolls follow the outer faces of the wire basket.
   for(let direction of [-1,1]){
    const z=direction<0?-.231:.113
    const curl=[]
    for(let j=0;j<=28;j++){
     const t=j/28,a=1.5*tau*t-.49,r=.17*(1-.86*t),u=.21*direction*cos(a)*(1-.91*t)
     const v=r*sin(a)
     curl.push(new W(s*(.22-.063*(v/.2)**2),1.163+v,z+u))
    }
    rod(curl,.0062,.99,.156)
   }
  }
  // Short, upturned tail.
  cage([[0,1.303,-.55,.06,.062,.76],[0,1.366,-.652,.081,.075,.82],
        [0,1.446,-.751,.052,.044,.88],[0,1.535,-.783,.008,.008,.9]],4,.007,[1,2],0,.12)
  // A walking pose: the far hind hoof is set back and one front knee is folded.
  const leg=(x,rows)=>rows.map(([y,z,a,b])=>[x,y,z,a,b,pi/2])
  for(let s of [-1,1]){
   const x=s*.149,d=s<0?.069:-.057
   cage(leg(x,[
    [1.328,-.421,.066,.136],[1.164,-.413,.098,.185],[.996,-.394,.084,.144],
    [.823,-.336+d,.057,.091],[.708,-.405+d,.042,.062],
    [.542,-.557+d,.039,.045],[.461,-.557+d,.027,.039],
    [.229,-.561+d,.022,.028],[.135,-.579+d,.032,.036],[.067,-.544+d,.037,.04]
   ]),4,.0078,[1.5,2.4,3.35,5,6.6,8.05],0,.115)
   if(s===1)cage(leg(x,[
    [1.36,.277,.056,.104],[1.186,.29,.092,.139],[.975,.291,.07,.111],
    [.823,.326,.047,.066],[.594,.355,.033,.042],[.515,.346,.031,.043],
    [.215,.321,.022,.028],[.133,.312,.032,.033],[.066,.342,.036,.042]
   ]),4,.0078,[1,2.4,3.3,4.6,6,7.3],0,.115)
   else cage(leg(x,[
    [1.354,.301,.056,.114],[1.196,.316,.089,.129],[1.022,.365,.071,.104],
    [.942,.529,.055,.091],[.856,.712,.042,.064],[.811,.76,.04,.047],
    [.703,.687,.03,.041],[.543,.583,.024,.03],[.473,.575,.032,.038],[.414,.585,.038,.045]
   ]),4,.0078,[1,2,3.4,5,6.3,8],0,.113)
   for(let front of [true,false]){
    const raised=front&&s<0,y=raised?.353:0,z=front?(raised?.587:.357):-.535+d
    const hoof=leg(x,[[.089+y,z-.018,.033,.043],[.054+y,z,.045,.059],
     [.01+y,z+.013,.049,.072]])
    cage(hoof,6,.0077,[0,1.88],0,0)
    arc([[x,.081+y,z+.025],[x,.052+y,z+.061],[x,.012+y,z+.084]],.006,.82)
    lamp(new W(x,.084+y,z+.02),.88)
   }
  }
  const frame=new T.BufferGeometry,lights=new T.BufferGeometry
  const f=(array,n=3)=>new T.Float32BufferAttribute(array,n)
  frame.setAttribute('position',f(xyz));frame.setAttribute('normal',f(normal));frame.setAttribute('metal',f(style))
  frame.setIndex(indices)
  lights.setAttribute('position',f(centres));lights.setAttribute('corner',f(corners,2));lights.setAttribute('spark',f(sparks,4))
  lights.setIndex(quads)
  // Use one scale for both passes so every halo stays centred on its physical lamp.
  frame.computeBoundingBox()
  const bounds=frame.boundingBox,baseY=bounds.min.y,scale=2.85/(bounds.max.y-baseY)
  for(const g of [frame,lights]){
   g.translate(0,-baseY,0)
   g.scale(scale,scale,scale)
   g.computeBoundingSphere()
  }
  lights.boundingSphere.radius+=.13
  return {frame,lights}
 }
 const {frame,lights}=wireDeer13.buffers||(wireDeer13.buffers=forge())
 const metalMat=new T.ShaderMaterial({
  uniforms,side:T.DoubleSide,toneMapped:false,
  vertexShader:`
   attribute vec3 metal;
   uniform float clock,power,phase;
   varying vec3 pigment;
   void main(){
    vec3 n=normalize(normalMatrix*normal);
    vec3 l=vec3(-.44,.78,.45);
    float diff=.5+.5*dot(n,l);
    float spec=pow(max(0.,dot(n,normalize(l+vec3(0.,0.,1.)))),9.);
    float edge=pow(max(0.,1.-abs(n.z)),2.);
    vec3 gold=mix(vec3(.48,.27,.11),vec3(.984,.756,.363),diff);
    vec3 col=gold*metal.x+.28*spec+.067*edge;
    col=mix(col,vec3(1.,.725,.271)*(.77+.24*diff)*metal.x+.21*spec,.68*power);
    if(metal.y>.5){
     float tw=.88+.12*sin(clock*1.85+phase+metal.z);
     col=mix(vec3(.62,.42,.224)*(.76+.32*diff)+.32*spec,
       mix(vec3(1.,.788,.416),vec3(1.,.994,.82),metal.x)*tw,power);
    }
    if(metal.y>1.5)col=vec3(.108,.076,.064)+.26*spec+.065*diff;
    if(metal.y>2.5)col=vec3(1.,.962,.826);
    pigment=pow(clamp(col,0.,1.),vec3(2.2));
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,
  fragmentShader:`
   varying vec3 pigment;
   void main(){
    gl_FragColor=vec4(pigment,1.);
    #include <colorspace_fragment>
   }`
 })
 const bulbMat=new T.ShaderMaterial({
  uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false,
  vertexShader:`
   attribute vec2 corner;
   attribute vec4 spark;
   uniform float clock,power,phase;
   varying vec2 cell;
   varying vec3 tint;
   varying vec2 gain;
   void main(){
    cell=corner;
    vec4 pos=modelViewMatrix*vec4(position,1.);
    float sc=length(modelViewMatrix[0].xyz);
    float pulse=.91+.09*sin(clock*1.85+phase+spark.y);
    float glint=pow(.5+.5*sin(clock*2.08+spark.y*9.+phase),10.);
    gain=vec2(power*pulse,spark.w*(.33+.67*glint));
    tint=mix(vec3(1.,.34,.039),vec3(1.,.675,.25),spark.z);
    pos.z+=spark.x*1.2*sc;
    pos.xy+=corner*sc*spark.x*(5.78+1.6*spark.w);
    gl_Position=projectionMatrix*pos;
   }`,
  fragmentShader:`
   varying vec2 cell;
   varying vec3 tint;
   varying vec2 gain;
   void main(){
    float r=length(cell);
    float a=max(0.,1.-r);
    float core=1.-smoothstep(.064,.217,r);
    vec2 p=abs(cell);
    float ray=max(0.,1.-min(p.x,p.y)*19.-max(p.x,p.y));
    float alpha=.4*a*a*a+core*.71+ray*ray*gain.y;
    gl_FragColor=vec4(mix(tint,vec3(1.,.88,.55),core*.71),gain.x*min(1.,alpha));
    #include <colorspace_fragment>
   }`
 })
 const frameMesh=new T.Mesh(frame,metalMat),garland=new T.Mesh(lights,bulbMat)
 garland.renderOrder=3;garland.visible=false
 root.add(frameMesh,garland)
 root.userData.tick13=(seconds,brightness)=>{
  clock.value=seconds;power.value=Math.max(0,Math.min(1,brightness))
  garland.visible=power.value>.001
 }
 return root
}

function snowman13(parent){
 const root=group(parent),tau=2*pi,mobile=typeof compact!=='undefined'&&compact
 const bucket=root.userData.bucket13=group(root,.01,2.51,-.015)
 const carrot=root.userData.carrot13=group(root,0,2.01,.647)
 bucket.rotation.set(-.05,0,-.14)
 let seed=130219
 const rnd=()=> (seed=seed*16807%2147483647)/2147483647
 const sat=x=>Math.max(0,Math.min(1,x))
 const tex=(w,h,draw)=>{
  const {g,t}=surface(w,h);draw(g,w,h)
  t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=2;return t
 }
 // A little light reflected off the snow keeps the colours readable at night.
 function material(map,bumpScale,shininess,specular){
  const m=new T.MeshPhongMaterial({vertexColors:true,map,bumpMap:bumpScale?map:null,bumpScale,shininess,specular})
  m.onBeforeCompile=shader=>{
   const tag='#include <emissivemap_fragment>'
   shader.fragmentShader=shader.fragmentShader.replace(tag,tag+'\n totalEmissiveRadiance += diffuseColor.rgb * vec3(0.39,0.42,0.49);')
  }
  return m
 }
 const frost=tex(256,256,(g,w,h)=>{
  const img=g.createImageData(w,h),p=img.data
  for(let i=0;i<p.length;i+=4){
   let v=240+rnd()*14-53*rnd()**7
   p[i]=v;p[i+1]=v+2;p[i+2]=v+5;p[i+3]=255
  }
  g.putImageData(img,0,0)
  g.fillStyle='#fff'
  for(let i=0;i<350;i++)g.fillRect(rnd()*w,rnd()*h,1.3,1.3)
 })
 const wool=tex(384,192,(g,w,h)=>{
  const c=g.createLinearGradient(0,0,0,h)
  for(const [a,tone] of [[0,'#710b24'],[.11,'#cc0d27'],[.4,'#fb3030'],[.64,'#e31929'],[.92,'#bf0d27'],[1,'#830c18']])c.addColorStop(a,tone)
  g.fillStyle=c;g.fillRect(0,0,w,h)
  for(const k of [1,-1]){
   g.save();g.translate(0,k<0?h:0);g.scale(1,k)
   g.fillStyle='#ffe9b6';g.fillRect(0,17,w,8);g.fillRect(0,34,w,3)
   g.fillStyle='#ffaf4d'
   for(let x=0;x<w;x+=16)g.fillRect(x+2,27,9,4)
   g.restore()
  }
  // A repeated Fair Isle motif, with V-shaped knit stitches across the yarn.
  g.strokeStyle='#fff0c8';g.lineCap='round';g.lineJoin='round';g.lineWidth=7
  for(const x of [96,288]){
   g.save();g.translate(x,h/2)
   for(let j=0;j<6;j++){
    g.rotate(pi/3);g.beginPath();g.moveTo(0,0);g.lineTo(0,45)
    g.moveTo(-13,36);g.lineTo(0,23);g.lineTo(13,36);g.stroke()
   }
   g.restore()
  }
  for(const x of [0,192,384]){
   g.beginPath();g.moveTo(x,69);g.lineTo(x+24,96);g.lineTo(x,123);g.lineTo(x-24,96);g.closePath();g.stroke()
   g.fillStyle='#ffcd70';g.fillRect(x-5,91,10,10)
   for(let s of [-1,1])g.fillRect(x+s*42-4,92,8,8)
  }
  for(const s of [-1,1]){
   g.strokeStyle=s>0?'#56092950':'#fff4d747';g.lineWidth=1.6;g.beginPath()
   for(let x=0;x<w;x+=8)for(let y=0;y<h;y+=8){g.moveTo(x+4,y+7);g.lineTo(x+4+s*3,y+1)}
   g.stroke()
  }
 })
 const zinc=tex(384,192,(g,w,h)=>{
  const shine=g.createLinearGradient(0,0,w,0)
  for(const [t,col] of [[0,'#a4bdd2'],[.07,'#e6f4fb'],[.125,'#cee5f3'],[.21,'#89a5bb'],[.27,'#658099'],[.37,'#d7e5ea'],[.44,'#819bb5'],[.64,'#acc4d2'],[.76,'#7b90a1'],[.82,'#e7f2f4'],[.91,'#b8c5cc'],[1,'#a4bdd2']])shine.addColorStop(t,col)
  g.fillStyle=shine;g.fillRect(0,0,w,h)
  for(let j=0;j<2600;j++){
   const x=rnd()*w,y=rnd()*h,r=1+4*rnd()
   g.fillStyle=j%3?'#ffffff25':'#304a6425'
   g.beginPath()
   for(let i=0;i<5;i++){
    const a=1.2566*i+1.4*x,l=r*(.48+rnd())
    g.lineTo(x+.58*l*cos(a),y+l*sin(a))
   }
   g.closePath();g.fill()
  }
  for(let i=0;i<230;i++){
   g.fillStyle=i%2?'#ffffff1c':'#2e4e6a14';g.fillRect(rnd()*w,rnd()*h,1+rnd()*38,.5)
  }
 })
 const snow=material(frost,.0022,21,0x263344),cloth=material(wool,.0038,6,0x140912)
 const steel=material(zinc,.0012,51,0xc0ddff),solid=material(null,0,33,0x524230)
 const orange=material(null,0,12,0x3c1b09)
 const batches=new Map()
 let pivot=root
 // Group geometry by material and attachment. The nose and pail stay removable.
 function put(geo,mat,hex,repeat=1,repeatY=repeat){
  if(!batches.has(pivot))batches.set(pivot,new Map())
  const target=batches.get(pivot)
  if(!target.has(mat))target.set(mat,{p:[],n:[],uv:[],rgb:[],ix:[]})
  const b=target.get(mat),start=b.p.length/3,colour=new T.Color(hex)
  const {position:p,normal:n,uv,color}=geo.attributes
  for(let i=0;i<p.count;i++){
   b.p.push(p.getX(i),p.getY(i),p.getZ(i));b.n.push(n.getX(i),n.getY(i),n.getZ(i))
   if(mat.map)b.uv.push(uv.getX(i)*repeat,uv.getY(i)*repeatY)
   const light=.84+.15*n.getY(i)-.065*n.getX(i)+.07*n.getZ(i)
   const tint=color?new T.Color().fromBufferAttribute(color,i):colour
   b.rgb.push(light*tint.r,light*tint.g,light*tint.b)
  }
  if(geo.index)for(const k of geo.index.array)b.ix.push(start+k)
  else for(let i=0;i<p.count;i++)b.ix.push(start+i)
 }
 function oval(x,y,z,rx,ry,rz,hex,mat=solid,roll=0,yaw=0,N=mobile?8:10){
  const geo=new T.SphereGeometry(1,N,Math.max(5,Math.round(N*.65)))
  geo.scale(rx,ry,rz).rotateZ(roll).rotateY(yaw).translate(x,y,z)
  put(geo,mat,hex)
 }
 function curve(pts,r1,r2,hex,mat=solid,segments=pts.length*2,sides=mobile?5:6){
  const line=new T.CatmullRomCurve3(pts.map(p=>new V(...p))),geo=new T.TubeGeometry(line,segments,1,sides)
  const p=geo.attributes.position
  for(let j=0;j<=segments;j++){
   const u=j/segments,o=line.getPointAt(u),r=r1+(r2-r1)*u
   for(let i=j*(sides+1);i<(j+1)*(sides+1);i++)p.setXYZ(i,o.x+r*(p.getX(i)-o.x),o.y+r*(p.getY(i)-o.y),o.z+r*(p.getZ(i)-o.z))
  }
  geo.computeVertexNormals();put(geo,mat,hex)
 }
 const pine=0x08594d,cream=0xffefcf,red=0xe92031,gold=0xffbf50
 const clay=0x64331e,bark=0x47241d,coal=0x161622
 // Snow is slightly lumpy. Bake soft occlusion at the ball seams and blush at the cheeks.
 const body=[[.515,0,.686,.643,.649],[1.337,0,.528,.502,.507],[2.025,.015,.447,.425,.438]]
 function front(k,x,y){
  const [cy,cz,rx,ry,rz]=body[k]
  return cz+rz*Math.sqrt(Math.max(0,1-(x/rx)**2-((y-cy)/ry)**2))
 }
 const buttons=[[1,1.445],[1,1.205],[0,.895]]
 for(let k=0;k<3;k++){
  const [cy,cz,rx,ry,rz]=body[k],n=(mobile?28:44)+(k===2?12:0)
  const geo=new T.SphereGeometry(1,n,n*.65|0),p=geo.attributes.position,rgb=[]
  for(let i=0;i<p.count;i++){
   const u=p.getX(i),v=p.getY(i),w=p.getZ(i)
   const h=(.009*sin(11*u+4*w)*cos(8*v-3*u)+.006*sin(14*w-9*v)*sin(11*u+5*w)+.004*cos(19*v+8*u-6*w))*(k===2?.55:1)
   const x=u*rx*(1+h),y=Math.max(0,cy+v*ry*(1+h)),z=cz+w*rz*(1+h)
   p.setXYZ(i,x,y,z)
   const f=k===0?sat((y-.89)*4.65)+sat((.24-y)*5):k===1?sat((y-1.42)*5.3)+sat((1.17-y)*6):sat((1.975-y)*4.8)
   const colour=new T.Color(0xffffff).lerp(new T.Color(0x7499c1),Math.min(1,f))
   if(k===2&&w>0){
    const glow=Math.exp(-((Math.abs(x)-.234)**2/.0044+(y-1.985)**2/.0036))
    colour.lerp(new T.Color(0xff837b),glow*.84)
   }
   if(w>0)for(let [part,b] of buttons)if(part===k)colour.multiplyScalar(1-.39*Math.exp(-(x*x+(y-b+.019)**2)/.0048))
   rgb.push(colour.r,colour.g,colour.b)
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));geo.computeVertexNormals()
  put(geo,snow,0xffffff,k===2?3:4,2)
 }
 for(let i=0;i<11;i++){
  const a=i*tau/11,r=.374+.074*rnd(),w=.142+.101*rnd(),h=.018+.024*rnd()
  oval(r*sin(a),h,r*cos(a),w,h,w*.72,0xe3efff,snow,0,a,8)
 }
 function pebble(x,y,r,wide=1){
  const geo=new T.DodecahedronGeometry(1,0),p=geo.attributes.position
  const z=front(2,x,y)
  geo.rotateX(rnd()*pi).rotateZ(rnd()*pi)
  for(let i=0;i<p.count;i++){
   const u=p.getX(i),v=p.getY(i),w=p.getZ(i),rough=1+.09*sin(u*12+v*3+w*4)
   p.setXYZ(i,u*rough*wide*r,v*rough*r,w*r*.75)
  }
  geo.computeVertexNormals();geo.rotateY(x*2).translate(x,y,z+.004)
  put(geo,solid,coal)
 }
 for(const s of [-1,1]){
  const x=s*.149,y=2.108+s*.006,z=front(2,x,y)
  pebble(x,y,.059,.92)
  oval(x-.012,y+.018,z+.042,.013,.014,.008,0xffffff,solid,0,0,8)
  oval(x+.012,y-.007,z+.047,.005,.005,.004,0xaecae5,solid,0,0,6)
 }
 for(let i=-4;i<=4;i++){
  const u=i/4
  pebble(.18*u,1.867+.066*u*u+.003*sin(4*i),.019+.004*rnd(),1.1)
 }
 for(const [k,y] of buttons){
  const z=front(k,0,y)+.01,tilt=y>1.3?-.23:y>1?.25:-.55
  const geo=new T.CylinderGeometry(.062,.066,.029,16).rotateX(pi/2)
  put(geo.rotateX(tilt).translate(0,y,z),solid,pine)
  put(new T.TorusGeometry(.056,.007,5,18).translate(0,0,.015).rotateX(tilt).translate(0,y,z),solid,gold)
  for(const s of [-1,1])put(new T.CylinderGeometry(.005,.005,.059,5).rotateZ(s*.83).translate(0,0,.017).rotateX(tilt).translate(0,y,z),solid,cream)
 }
 // Crooked twigs form a raised waving hand and a second open palm.
 for(const s of [-1,1]){
  const wave=s<0,y=wave?1.801:1.482,x=wave?1.005:1.081,z=wave?.091:.174
  const arm=[[.39*s,1.393,0],[.612*s,1.474,.012],[.763*s,wave?1.523:1.394,.06],[.906*s,wave?1.705:1.401,.092],[x*s,y,z]]
  curve(arm,.059,.033,bark,solid,13,7)
  const point=(a,b,c)=>[(x+a)*s,y+b,z+c]
  for(const [i,[a,b,c]] of (wave?[[.189,.183,.026],[.01,.273,-.043],[-.161,.171,.067]]:[[.232,.057,.086],[.129,.217,-.037],[-.033,.191,.092]]).entries()){
   const tip=point(a,b,c)
   curve([point(0,-.01,0),point(a*.32+.024,b*.52,c*.47),point(a*.81,b*.75,c*.71),tip],.034,.013,i===1?clay:bark)
   oval(...tip,.013,.014,.013,0xb37445,solid,0,0,6)
  }
  oval(x*s,y,z,.049,.043,.039,bark)
  curve([arm[1],[.652*s,1.564,-.015],[.74*s,1.63,-.037]],.029,.012,clay)
  curve([arm[2],[.774*s,arm[2][1]-.065,.094],[.804*s,arm[2][1]-.082,.129]],.025,.011,bark)
  curve([[.49*s,1.495,.009],[.557*s,1.522,.008],[.621*s,1.525,.007]],.021,.014,0xf6faff,snow,5)
 }
 // A folded scarf with two curved ends that rest against the snow.
 {
  const shape=[[.348,1.595],[.44,1.57],[.473,1.592],[.482,1.62],[.476,1.66],[.456,1.693],[.464,1.737],[.451,1.777],[.415,1.795],[.324,1.766],[.305,1.645],[.348,1.595]]
  const geo=new T.LatheGeometry(shape.map(([r,y])=>new T.Vector2(r,y)),mobile?52:72)
  const p=geo.attributes.position,uv=geo.attributes.uv
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(x,z)
   p.setXYZ(i,x,y+.04*x-.023*cos(2*a+.42),z*.986+.013)
   uv.setY(i,(y-1.566)/.233)
  }
  geo.computeVertexNormals();put(geo,cloth,0xffffff,6,1)
  for(const k of [0,1]){
   const rows=16,cols=10
   function end(t,a){
    const y=1.674-(k?.503:.737)*t
    const theta=.628+(k?.36:-.116)*Math.min(t*3,1)+.068*sin(6*t+k)
    const r=Math.max(.417,front(1,0,y),front(0,0,y))+.044+.042*(1-t)**5
    const x=(k?.081:.096)*cos(a)*(1+.12*t),z=.031*sin(a)
    return [sin(theta)*(r+z)+x*cos(theta),y-.012*cos(a),cos(theta)*(r+z)-x*sin(theta)]
   }
   const geo=new T.BufferGeometry(),p=[],uv=[],ix=[]
   for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
    const t=j/rows,a=tau*i/cols
    p.push(...end(t,a));uv.push(.25+.245*cos(a),1-t*(k?2:3))
    if(i<cols&&j<rows){
     const n=p.length/3-1
     ix.push(n,n+1,n+1+cols,n+1,n+cols+2,n+cols+1)
    }
   }
   geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
   geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ix)
   geo.computeVertexNormals();put(geo,cloth,0xffffff)
   for(let j=0;j<9;j++){
    const a=Math.acos(j*.25-1),[x,y,z]=end(1,a),h=.082+.038*rnd()
    curve([[x,y+.017,z],[x+.012,y-h*.52,z+.03],[x+.018+.013*sin(j),y-h,z+.068]],.013,.009,j%3?red:cream,solid,4,5)
   }
  }
  oval(.296,1.68,.37,.143,.13,.106,0xffffff,cloth,-.39,.58,18)
 }
 // Galvanised pail. The lathed wall returns inside the lip to form a hollow bucket.
 pivot=bucket
 {
  const profile=[[.37,-.223],[.298,.187],[.29,.21],[.292,.228],[0,.228],[0,.214],[.277,.214],[.283,.182],[.356,-.223],[.37,-.223]]
  const geo=new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),mobile?36:64)
  const pos=geo.attributes.position,uv=geo.attributes.uv,rgb=[]
  for(let j=0;j<pos.count;j++){
   const m=j%profile.length
   uv.setY(j,(pos.getY(j)+.23)/.47)
   const light=m>4&&m<9?.36:m===1?.93:1
   rgb.push(light,light,light)
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));put(geo,steel,0xffffff)
  for(const [y,r,d,k] of [[-.226,.369,.017,0xacc5da],[-.194,.367,.005,0xeaf0f4],[-.167,.361,.007,0x69859b],[.121,.31,.009,0x668496],[.145,.306,.008,0xdbeaf4],[.225,.29,.014,0xdce9ee]]){
   put(new T.TorusGeometry(r,d,mobile?5:6,mobile?36:56).rotateX(pi/2).translate(0,y,0),solid,k)
  }
  // Swinging wire bail and a wooden grip behind the head.
  const path=[]
  for(let i=0;i<=20;i++){
   const a=pi*i/20
   path.push([.386*cos(a),-.133-.269*sin(a),-.411*sin(a)])
  }
  curve(path,.012,.012,0x566879,solid,34)
  put(new T.CylinderGeometry(.026,.026,.188,10).rotateZ(pi/2).translate(0,-.4,-.408),solid,0x9d542c)
  for(const s of [-1,1]){
   oval(s*.356,-.132,0,.026,.057,.058,0x657a90)
   oval(s*.384,-.132,0,.019,.031,.031,0xdce6e8)
   oval(s*.398,-.132,0,.009,.014,.014,0x776451)
   oval(s*.089,-.397,-.404,.008,.027,.027,0xc59865)
  }
  // A small holly pin with three lacquered berries and notched leaves.
  const x=-.203,y=-.095,z=.303
  for(const [dx,dy,dz] of [[-.138,.115,-.074],[-.042,.193,-.014],[.124,.126,.024]]){
   const geo=new T.BufferGeometry(),p=[],ix=[],rgb=[]
   for(let j=0;j<9;j++){
    const u=j/8,w=(j%2?.052:.032)*sin(pi*u)**.58+.0001
    for(const a of [-1,0,1]){
     p.push(x+u*dx+a*w,y+u*dy-a*w*dx/dy,z+u*dz+a*w*.49+(a?0:.017)*sin(u*pi))
     const h=new T.Color(a<0?0x15644f:a?0x093933:0x549349)
     rgb.push(h.r,h.g,h.b)
    }
    if(j<8)for(let k=0;k<2;k++){
     const n=3*j+k;ix.push(n,n+1,n+3,n+1,n+4,n+3)
    }
   }
   geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
   geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
   geo.setIndex(ix);geo.computeVertexNormals();put(geo,solid,pine)
  }
  for(const [dx,dy] of [[-.032,0],[.025,.018],[.012,-.031]]){
   oval(x+dx,y+dy,z+.027,.033,.033,.033,0xfc192e)
   oval(x+dx-.009,y+dy+.012,z+.055,.008,.008,.005,cream,solid,0,0,6)
  }
 }
 // The carrot is modelled on +Z. Leaves remain tucked in the snow when fitted.
 pivot=carrot
 {
  const profile=[[0,-.234],[.057,-.228],[.085,-.206],[.095,-.178],[.094,-.126],[.089,-.069],[.081,-.035],[.08,.007],[.066,.062],[.055,.097],[.051,.131],[.035,.176],[.017,.226],[.01,.248],[0,.255]]
  const geo=new T.LatheGeometry(profile.map(([r,z])=>new T.Vector2(r,z)),mobile?18:24)
  const p=geo.attributes.position,rgb=[]
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i),u=(y+.234)/.489,a=Math.atan2(x,z)
   const r=1+.031*sin(5*a+11*u)+.025*cos(9*a-2*u)
   p.setXYZ(i,x*r+.028*u*u,y,z*r-.018*sin(pi*u)+.01*u)
   const tint=new T.Color(0xf55c08).lerp(new T.Color(0xff9f15),.37+.24*sin(a*3+u)+.25*u)
   rgb.push(tint.r,tint.g,tint.b)
  }
  geo.computeVertexNormals();geo.rotateX(pi/2)
  geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));put(geo,orange,0xff790e)
  for(const [zz,r] of [[-.163,.095],[-.109,.093],[-.044,.084],[.034,.074],[.104,.056],[.169,.037]]){
   const u=(zz+.234)/.489
   const a=rnd()*tau,pts=[]
   for(let j=0;j<6;j++){
    const v=a+.26*j
    pts.push([r*cos(v)+.028*u*u,r*sin(v)+.018*sin(pi*u)-.01*u,zz+.003*cos(4*v)])
   }
   curve(pts,.0037,.001,0xb73803,orange,6,4)
  }
  for(let j=0;j<6;j++){
   const a=tau*j/6,d=.067+.092*rnd(),len=.157+.09*rnd()
   const leaf=(u,w=0)=>[d*u*u*cos(a)+w*sin(a),d*u*u*sin(a)-w*cos(a),-.207-u*len]
   const colour=j%2?0x62a631:0x21703b
   curve([leaf(0),leaf(.55),leaf(1)],.014,.002,colour,orange,6,5)
   for(const s of [-1,1])for(const u of [.42,.59,.74]){
    curve([leaf(u),leaf(u+.11,s*.028),leaf(u+.2,s*.043)],.011,.001,colour,orange,mobile?3:4,4)
   }
  }
 }
 for(const [host,materials] of batches)for(const [mat,b] of materials){
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(b.p,3))
  geo.setAttribute('normal',new T.Float32BufferAttribute(b.n,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(b.rgb,3))
  if(mat.map)geo.setAttribute('uv',new T.Float32BufferAttribute(b.uv,2))
  geo.setIndex(b.ix);mesh(host,geo,mat)
 }
 mesh(root,new T.PlaneGeometry(2.35,1.94).rotateX(-pi/2),new T.MeshBasicMaterial({map:fade,transparent:true,opacity:.74,color:0x21395e,depthWrite:false}),.049,.021,.107)
 return root
}

// Centre of the runner footprint is the origin. Local +Z points towards the deer.
function sleigh13(parent){
 const root=new T.Group(),V=T.Vector3,{cos,sin,PI}=Math,tau=2*PI
 let seed=12713
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const toV=p=>new V(...p)
 const red=0xcd2531,wine=0x791b2b,berry=0xeb4241,edge=0x501d23,green=0x086453
 const gold=0xefaa39,butter=0xffdb83,bronze=0xad5a20,cream=0xfff0ce
 const packs=[]
 function finish(shine,specular,nights){
  const mat=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,shininess:shine,specular})
  // Preserve the paint colours even after the player switches off the room lights.
  mat.onBeforeCompile=shader=>{
   shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',
    '#include <emissivemap_fragment>\n totalEmissiveRadiance += diffuseColor.rgb * '+nights.toFixed(3)+';')
  }
  mat.customProgramCacheKey=()=> 'sleigh13-'+nights
  const p={mat,xyz:[],norm:[],rgb:[],uv:[],ix:[]}
  packs.push(p);return p
 }
 const wood=finish(22,0x542a23,.47),foil=finish(34,0xffd090,.75),wool=finish(7,0x251d16,.54)
 const grain=new Uint8Array(256*64*4)
 for(let v=0;v<64;v++)for(let u=0;u<256;u++){
  const i=(u+256*v)*4,s=u*tau/256,t=v*tau/64
  const shade=235+8*sin(t*19+1.14*sin(s*2)+.32*sin(s*6))+5*sin(t*7+1.4*cos(s))+rnd()*7
  grain[i]=grain[i+1]=grain[i+2]=shade;grain[i+3]=255
 }
 wood.mat.map=new T.DataTexture(grain,256,64,T.RGBAFormat)
 Object.assign(wood.mat.map,{minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,generateMipmaps:true,
  wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping,needsUpdate:true})
 // Diamond quilting with fine stitches and a shaded seam. Other fabrics sample the plain corner.
 const quiltMap=new Uint8Array(256*128*4)
 for(let v=0;v<128;v++)for(let u=0;u<256;u++){
  const i=4*(u+256*v),x=(u-128)/51.2,y=(v-64)/30
  const a=x+y,b=x-y,l=Math.min(Math.abs(a-Math.round(a)),Math.abs(b-Math.round(b)))
  const s=u<6&&v<6?255:Math.min(255,235+19*rnd()-100*Math.exp(-32*l)+(l<.022&&sin(57*x)>.08?66:0))
  quiltMap[i]=quiltMap[i+1]=quiltMap[i+2]=s;quiltMap[i+3]=255
 }
 wool.mat.map=new T.DataTexture(quiltMap,256,128,T.RGBAFormat)
 Object.assign(wool.mat.map,{minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,generateMipmaps:true,needsUpdate:true})
 const color=new T.Color()
 function pack(store,geo,col,grainAxis=0){
  const {position:p,normal:n}=geo.attributes,offset=store.xyz.length/3
  color.setHex(col)
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i),nx=n.getX(i),ny=n.getY(i),nz=n.getZ(i)
   const light=.71+.3*Math.max(-.57,.82*ny+.41*nz-.39*nx)+.055*rnd()
   store.xyz.push(x,y,z);store.norm.push(nx,ny,nz)
   store.rgb.push(color.r*light,color.g*light,color.b*light)
   if(store===wood)store.uv.push((grainAxis?x:z)*.82,2.5*y+.09*(grainAxis?z:x))
   if(store===wool)store.uv.push(grainAxis?.5+x/.905:.01,grainAxis===2?.5+(y-.793)*1.986:grainAxis===3?.5+(z-.065)*1.926:.01)
  }
  if(geo.index){for(let k of geo.index.array)store.ix.push(k+offset)}
  else for(let j=0;j<p.count;j++)store.ix.push(j+offset)
 }
 function block(store,col,x,y,z,w,h,d){
  pack(store,new T.BoxGeometry(w,h,d).translate(x,y,z),col,w>d)
 }
 function oval(store,col,x,y,z,sx,sy=sx,sz=sx,steps=8,angle=0){
  pack(store,new T.SphereGeometry(1,steps,Math.max(4,steps>>1)).scale(sx,sy,sz).rotateZ(angle).translate(x,y,z),col)
 }
 function cord(store,col,path,r,steps=path.length*2,section=6){
  const spline=path.length===2?new T.LineCurve3(...path.map(toV)):new T.CatmullRomCurve3(path.map(toV))
  pack(store,new T.TubeGeometry(spline,path.length===2?1:steps,r,section,false),col)
 }
 function rail(path,r,col=gold,steps=path.length*3,section=6){cord(foil,col,path,r,steps,section)}
 function torus(x,y,z,r,w,col,axis='z',segments=20){
  const geo=new T.TorusGeometry(r,w,6,segments)
  if(axis==='x')geo.rotateY(PI/2)
  if(axis==='y')geo.rotateX(PI/2)
  pack(foil,geo.translate(x,y,z),col)
 }
 function shape(points){
  const outline=new T.Shape()
  outline.moveTo(...points[0]);for(let p of points.slice(1))outline.lineTo(...p)
  outline.closePath();return outline
 }
 function board(points,depth,bevel=.009){
  return new T.ExtrudeGeometry(shape(points),{depth,bevelSegments:1,bevelThickness:bevel,bevelSize:bevel,curveSegments:2})
 }
 function section(path,n){
  return new T.CatmullRomCurve3(path.map(([z,y])=>new V(z,y,0))).getPoints(n).map(p=>[p.x,p.y])
 }
 function snowStar(center,r,side=0){
  const [x,y,z]=center
  const at=(u,v,h=0)=>side?[x+h*side,y+v,z+u]:[x+u,y+v,z+h]
  for(let j=0;j<6;j++){
   const a=tau*j/6,u=sin(a)*r,v=cos(a)*r
   rail([at(0,0),at(u,v)],r*.06,butter,1,5)
   for(let d of [-1,1])rail([at(.52*u,.52*v),at(.74*u+d*.19*v,.74*v-d*.19*u)],r*.041,gold,1,4)
  }
  oval(foil,butter,...at(0,0),r*.175)
 }
 // Two continuous gold-shod wooden runners with a scrolled toe and upturned heel.
 const skid=[[-.955,.196],[-.936,.117],[-.828,.062],[-.664,.04],[-.574,.039],[.438,.039],[.522,.04],[.704,.064],[.867,.158],[.957,.304],[.939,.456],[.844,.535],[.756,.504],[.745,.434],[.793,.404],[.826,.440]]
 const lip=[[-.862,1.016],[-.858,1.106],[-.785,1.141],[-.668,1.108],[-.451,.954],[-.287,.813],[-.093,.729],[.117,.701],[.316,.744],[.492,.832],[.639,.969],[.707,.977],[.744,.915],[.701,.837]]
 const belly=[[-.863,1.016],[-.813,.682],[-.72,.475],[-.561,.351],[-.304,.315],[.345,.315],[.521,.392],[.608,.561],[.701,.837]]
 const contour=[...section(lip,28),...section(belly,18).slice(1,-1).reverse()]
 const railGeo=board(contour,.052,.009).rotateY(-PI/2)
 for(let d of [-1,1]){
  const runner=(path,offset=0)=>path.map(([z,y])=>[d*(.457+offset),y,z])
  cord(wood,wine,runner(skid),.039,57,9)
  rail(runner(skid,.033),.013,butter,57)
  rail(runner(skid,-.033),.011,gold,57)
  rail(runner(skid.slice(0,9).map(([z,y])=>[z,y-.0286])),.0104,gold,27)
  for(let j of [0,skid.length-1]){
   const [z,y]=skid[j];oval(foil,butter,d*.457,y,z,.044,.045,.045,10)
  }
  for(let [z,v] of [[-.527,-1],[.413,1]]){
   const bracket=[[z-.107*v,.342],[z+.061*v,.294],[z+.008*v,.158],[z-.074*v,.058]]
   cord(wood,red,runner(bracket),.048,12,8)
   rail(runner(bracket,.041),.013,butter,12)
   rail(runner([[z-.014*v,.067],[z-.184*v,.145],[z-.192*v,.239],[z-.107*v,.218],[z-.119*v,.176]]),.016,gold,15)
   block(foil,gold,d*.457,.096,z-.059*v,.109,.052,.149)
  }
  // An openwork gold vine below the floor.
  const brace=[[-.166,.315],[-.112,.233],[-.026,.156],[.101,.207],[.072,.272],[.013,.253],[.018,.217]]
  rail(runner(brace),.019,butter,21)
  rail(runner([[-.32,.077],[-.223,.131],[-.132,.119],[.006,.17],[.178,.121],[.264,.079]]),.013,gold,18)
  pack(wood,railGeo.clone().translate(d*.474+.026,0,0),red)
  const along=(path,x)=>path.map(([z,y])=>[d*x,y,z])
  rail(along(lip,.48),.032,gold,47,9)
  rail(along(lip,.501),.013,butter,47)
  rail(along(belly,.505),.015,gold,30)
  rail(along(lip.slice(2,-1).map(([z,y])=>[z,y-.067]),.513),.0085,butter,39)
  // Recessed red medal, raised gilded snowflake and two repoussé scrolls.
  oval(wood,wine,d*.513,.575,-.204,.014,.163,.163,24)
  torus(d*.523,.575,-.204,.147,.012,gold,'x',30)
  torus(d*.526,.575,-.204,.127,.005,butter,'x',28)
  snowStar([d*.534,.575,-.204],.106,d)
  const flourish=[
   [[-.317,.676],[-.434,.812],[-.595,.966],[-.749,.955],[-.758,.825],[-.668,.764],[-.591,.82],[-.626,.881],[-.682,.853]],
   [[-.312,.486],[-.491,.481],[-.644,.564],[-.629,.675],[-.534,.667],[-.539,.611]],
   [[-.067,.618],[.083,.511],[.222,.532],[.391,.651],[.491,.63],[.498,.519],[.411,.474],[.351,.536],[.397,.575]],
   [[-.13,.449],[.049,.402],[.161,.443],[.171,.508]],
   [[.237,.553],[.306,.611],[.287,.666],[.208,.642],[.225,.599]],
   [[.419,.659],[.551,.759],[.602,.855]]
  ]
  for(let f of flourish){
   let path=along(f,.517)
   rail(path,.0115,gold,path.length*3,5)
   oval(foil,butter,...path[path.length-1],.017,.021,.021)
  }
  for(let [z,y] of [[-.464,.664],[.09,.582],[.25,.42],[.565,.672],[-.727,1.02]]){
   const stroke=[[z-.039,y],[z,y+.013],[z+.039,y]]
   rail(along(stroke,.514),.006,butter,4,4)
   rail(along([[z,y-.045],[z,y+.043]],.515),.007,gold)
  }
 }
 // The crossbar takes both traces, independent of decorative curls.
 block(wood,wine,0,.385,.775,.958,.068,.071)
 block(foil,gold,0,.412,.803,.949,.013,.021)
 for(let z of [-.58,.409])block(wood,edge,0,.297,z,.974,.074,.091)
 root.userData.hitch13=[new V(-.39,.385,.875),new V(.39,.385,.875)]
 for(const p of root.userData.hitch13){
  rail([[p.x,.385,.78],[p.x,.385,.832]],.023,bronze)
  torus(p.x,p.y,p.z,.045,.012,butter,'x',16)
 }
 block(wood,wine,0,.356,-.065,.925,.063,1.17)
 for(let a=-3;a<=3;a++)block(wood,a%2?edge:0x863d2a,a*.125,.401,-.057,.122,.043,1.147)
 // Sloped bow and stern. A moulded cap follows each end panel.
 function transom(front){
  const w=.463,d=front?1:-1,z0=front?.584:-.703,tilt=front?.257:-.187
  const z=(y,offset=0)=>z0+(y-.45)*tilt+d*offset
  const top=[]
  for(let j=0;j<=24;j++){
   const a=j/24
   top.push([(a*2-1)*w,front?.891+.05*cos(a*tau):1.056+.096*sin(a*PI)])
  }
  const geo=board([[-w,.399],...top,[w,.399]],.051,.012),pos=geo.attributes.position
  for(let i=0;i<pos.count;i++)pos.setZ(i,pos.getZ(i)-.0255+z(pos.getY(i)))
  geo.computeVertexNormals();pack(wood,geo,front?red:wine,1)
  rail(top.map(([x,y])=>[x,y,z(y)]),.034,gold,28,8)
  rail(top.map(([x,y])=>[x,y-.059,z(y-.059,.044)]),.008,butter,26)
  const y=front?.624:.759
  const center=z(y,.056)
  oval(wood,wine,0,y,center,.139,.139,.035,18)
  torus(0,y,center+d*.027,.138,.013,gold,'z',24)
  snowStar([0,y,center+d*.038],.114)
  for(let side of [-1,1]){
   const vine=[[.112,.065],[.236,.106],[.347,.059],[.359,-.039],[.268,-.095],[.206,-.042],[.243,.016],[.286,-.007]]
   rail(vine.map(([u,v])=>[u*side,y+v,z(y+v,.048)]),.014,gold,21)
   oval(foil,butter,.287*side,y-.009,z(y-.009,.048),.026)
  }
 }
 transom(true);transom(false)
 // Padded bench and deep buttoned upholstery.
 block(wood,edge,0,.393,-.068,.915,.051,1.323)
 block(wood,wine,0,.526,.063,.906,.242,.538)
 block(wood,edge,0,.681,-.482,.902,.551,.512)
 const seat=board([[-.395,-.222],[-.424,-.197],[-.424,.194],[-.395,.217],[.395,.217],[.424,.194],[.424,-.197],[.395,-.222]],.07,.023)
 seat.rotateX(-PI/2);seat.translate(0,.625,.065);pack(wool,seat,0x13816c,3)
 const quilt=section([[-.419,.925],[-.341,.993],[-.198,1.041],[0,1.068],[.198,1.041],[.341,.993],[.419,.925]],17)
 const cushion=board([[-.419,.639],...quilt,[.419,.639]],.096,.021)
 const cp=cushion.attributes.position
 for(let i=0;i<cp.count;i++){
  const x=cp.getX(i),y=cp.getY(i)
  cp.setZ(i,cp.getZ(i)-.23-.201*(y-.669)+.19*x*x)
 }
 cushion.computeVertexNormals();pack(wool,cushion,0x117662,2)
 for(let row=0;row<2;row++)for(let j=0;j<4-row;j++){
  const x=(j-(3-row)*.5)*.181,y=.734+row*.118
  oval(foil,butter,x,y,-.077-.201*(y-.669),.0145,.0145,.012)
 }
 for(let s of [-1,1]){
  const y=.663
  cord(wool,green,[[s*.391,y,-.139],[s*.408,.817,-.099],[s*.411,.765,.137],[s*.412,.691,.256]],.044,10)
  rail([[s*.417,.712,-.142],[s*.417,.844,-.073],[s*.417,.783,.147],[s*.417,.726,.231]],.012,butter,10)
  oval(foil,gold,s*.413,.717,.247,.037)
 }
 // A continuous shearling roll with individually tapered tufts at the silhouette.
 function fleece(path,radius,count){
  const curve=new T.CatmullRomCurve3(path.map(toV))
  pack(wool,new T.TubeGeometry(curve,22,radius,10),cream)
  const tuftPoints=[]
  for(let i=0;i<count;i++){
   const t=(i+rnd())/count,a=2.399963*i,axis=curve.getTangent(t)
   const root=curve.getPoint(t)
   const normal=new V(0,cos(a),sin(a))
   normal.addScaledVector(axis,-axis.dot(normal)).normalize()
   const side=axis.clone().cross(normal).normalize()
   const length=radius*(1.09+.28*rnd())
   const tip=root.clone().addScaledVector(normal,length).addScaledVector(axis,(rnd()-.5)*.023)
   tip.y-=.008*rnd()
   root.addScaledVector(normal,radius*.92)
   const p=root.clone().addScaledVector(side,-.009),q=root.clone().addScaledVector(axis,-.011).addScaledVector(side,.008),v=root.clone().addScaledVector(axis,.009).addScaledVector(side,.008)
   for(let pt of [p,q,tip,q,v,tip,v,p,tip])tuftPoints.push(pt.x,pt.y,pt.z)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(tuftPoints,3));geo.computeVertexNormals()
  pack(wool,geo,0xfff4dd)
 }
 fleece(quilt.map(([x,y])=>[x,y+.018,-.179-.201*(y-.669)+.19*x*x]),.047,420)
 fleece([[-.419,.688,.247],[-.341,.687,.292],[0,.682,.31],[.341,.687,.292],[.419,.688,.247]],.033,267)
 // Three wrapped parcels in a recessed luggage well behind the backrest.
 function parcel(x,y,z,w,h,d,paper,ribbon,bow,rot){
  const tray=new T.Matrix4().makeRotationY(rot).setPosition(x,y,z)
  function piece(store,c,u,v,a,W,H,D){
   pack(store,new T.BoxGeometry(W,H,D).translate(u,v,a).applyMatrix4(tray),c)
  }
  function point(u,v,a){return new V(u,v,a).applyMatrix4(tray).toArray()}
  const band=Math.min(w,d)*.164,L=h-.047
  piece(wool,paper,0,L*.5,0,w,L,d)
  piece(wool,paper,0,h-.023,0,w+.011,.046,d+.011)
  piece(foil,ribbon,0,h*.5+.002,0,band,h+.006,d+.017)
  piece(foil,ribbon,0,h*.5+.002,0,w+.017,h+.006,band)
  for(let side of [-1,1]){
   for(let i=-1;i<2;i+=2){
    let p=point(side*w*.309,L*.55,d*.513*i)
    oval(foil,ribbon,...p,.012,.012,.008,6)
   }
  }
  if(!bow)return
  for(let s of [-1,1]){
   const loop=new T.CatmullRomCurve3([[0,.012],[.057,.069],[.116,.079],[.131,.044],[.103,.021],[.007,.014]].map(([u,v])=>new V(s*u,v,s*u*.28)))
   const points=[]
   for(let i=0;i<=12;i++){
    const p=loop.getPoint(i/12)
    for(let b of [-1,1])points.push(...point(p.x,h+p.y+.011*b,p.z+.023*b))
   }
   const geo=new T.BufferGeometry(),ix=[]
   for(let j=0;j<24;j+=2)ix.push(j,j+1,j+2,j+2,j+1,j+3)
   geo.setAttribute('position',new T.Float32BufferAttribute(points,3))
   geo.setIndex(ix);geo.computeVertexNormals();pack(foil,geo,ribbon)
   rail([point(0,h+.016,0),point(.023*s,h+.026,-.058*s),point(.055*s,h+.009,-.124*s)],.011,ribbon,6,5)
  }
  oval(foil,ribbon,...point(0,h+.029,0),.035,.032,.031)
 }
 parcel(0,.948,-.56,.799,.162,.369,0x224278,0xeaab54,false,0)
 parcel(-.205,1.107,-.566,.369,.194,.347,0x117558,butter,true,.06)
 parcel(.196,1.107,-.562,.365,.146,.342,0xd02838,cream,true,-.082)
 // Little brass bells below the front finials.
 for(let d of [-1,1]){
  const x=d*.548
  oval(foil,butter,d*.491,.953,.675,.042,.053,.044)
  torus(x,.891,.666,.032,.008,gold,'x',12)
  rail([[d*.492,.937,.678],[x,.922,.666]],.01,butter)
  pack(foil,new T.LatheGeometry([[.001,.056],[.034,.051],[.047,.031],[.05,-.012],[.063,-.034],[.046,-.036],[.025,-.002]].map(p=>new T.Vector2(...p)),10).translate(x,.807,.666),gold)
  oval(foil,bronze,x,.755,.666,.021)
 }
 // One indexed buffer per finish; the many tiny details do not add draw calls.
 for(let store of packs){
  const geo=new T.BufferGeometry()
  geo.setIndex(store.ix)
  geo.setAttribute('position',new T.Float32BufferAttribute(store.xyz,3))
  geo.setAttribute('normal',new T.Float32BufferAttribute(store.norm,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(store.rgb,3))
  if(store.uv.length)geo.setAttribute('uv',new T.Float32BufferAttribute(store.uv,2))
  const part=new T.Mesh(geo,store.mat)
  part.name=store===foil?'Золочёная резьба':store===wood?'Расписной кузов':'Сиденье и подарки'
  root.add(part)
 }
 {
  const shadow=new Uint8Array(64*128*4)
  for(let i=0;i<64*128;i++){
   const x=(i%64-31.5)*.019,z=(Math.floor(i/64)-63.5)*.0154-.091
   const body=.39*Math.exp(-5*x*x-1.42*z*z)
   const rails=.45*Math.exp(-185*(Math.abs(x)-.457)**2-3.1*z**4)
   const alpha=(body+rails)*Math.min(1,Math.max(0,(.59-Math.abs(x))/.12),Math.max(0,(.946-Math.abs(z+.091))/.19))
   shadow[4*i]=shadow[4*i+1]=shadow[4*i+2]=255;shadow[4*i+3]=alpha*255
  }
  const map=new T.DataTexture(shadow,64,128,T.RGBAFormat)
  map.minFilter=map.magFilter=T.LinearFilter;map.needsUpdate=true
  const contact=new T.Mesh(new T.PlaneGeometry(1.218,1.97),
   new T.MeshBasicMaterial({map,color:0x1d2541,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}))
  contact.rotation.x=-PI/2;contact.position.y=.006;root.add(contact)
 }
 root.name='Праздничные сани'
 parent.add(root)
 return root
}

// Chapter III. All props share the existing clearing's terrain, animated sky and snow.
const map13={man:[-2.52,.04],bucket:[-4.11,-2.14],stump:[3.67,2.38],team:[-2.96,-.73,1.07],line:-4.49,scale:[1,.8,.609],homes:[null,[3.57,-1.03,-.061],[-4.03,3.21,.253]]}
function watch13(x,z,u,v,y){
 return {x:x+40,z,yaw:Math.atan2(x-u,z-v),pitch:-Math.atan2(eye-y,Math.hypot(x-u,z-v))}
}
function entry13(){
 const r=innerWidth/innerHeight
 return {x:40,z:r<.797?4.94:4.45,yaw:r<.797?clamp(.65-r*.79,.04,unlocked14()?.128:.39):0,pitch:-.192}
}
function wide13(){
 const r=innerWidth/innerHeight
 return watch13(0,clamp(4.44/((r<.83?1:.626)*r)-4.49,-.41,5.08),0,map13.line,1.36)
}
zones.push(watch13(-1.48,2.71,-2.52,.04,1.38),wide13(),
 watch13(-2.39,-1.35,-4.11,-2.14,.36),watch13(1.84,3.08,3.67,2.38,.8),
 watch13(1.51,.91,3.57,-1.03,1.06),watch13(-1.94,4.14,-4.03,3.21,.84),watch13(-4.54,-1.31,-2.96,-4.49,1.36),watch13(3.88,-1.74,3.04,-4.49,.71))
titles.push('Снеговик','Оленья упряжка','Под фонарём','Снежный пенёк','У тропинки','У ёлок','Вожак','Праздничные сани')
function allowed13(x,z,pad){
 if(z<=-6.04)return road14(x,z,pad)
 if(Math.abs(x)>=5.03||z>=6.04)return false
 const h=map13,hit=([u,v],r)=>Math.hypot(x-u,z-v)<r+pad
 if(hit(h.man,.65)||hit(h.stump,.48)||hit(h.bucket,.39))return false
 for(let k of [1,2])if(!snow13.slots.includes(k)&&hit(h.homes[k],.73*h.scale[k]))return false
 return Math.abs(z-h.line)>.62+pad||x< -4.06-pad||x>4.18+pad
}
function create13(field){
 const h=map13,H=field.userData.height13,r=snow13.scene={},root=r.root=group(field)
 const paint=(color,opacity=1)=>new T.MeshBasicMaterial({color,transparent:opacity<1,opacity,depthWrite:opacity>=1})
 function patch(p,x,z,w,d,color,opacity,glow=false){
  const geo=new T.PlaneGeometry(w,d,10,8).rotateX(-pi/2),a=geo.attributes.position
  for(let j=0;j<a.count;j++)a.setY(j,H(x+a.getX(j),z+a.getZ(j))+(glow?.033:.024))
  return mesh(p,geo,new T.MeshBasicMaterial({color,map:fade,transparent:true,opacity,depthWrite:false,blending:glow?T.AdditiveBlending:T.NormalBlending}),x,0,z)
 }
 function ground(p,[x,z],yaw=0,s=1){
  p.position.set(x,H(x,z)-.014,z);p.scale.setScalar(s);p.rotation.y=yaw
  return p
 }
 const man=r.man=ground(snowman13(root),h.man,.59,.95)
 patch(root,...h.man,2.29,1.94,0x1d3255,.69)
 // Keep the exact orientation of the hat and the nose on the snowman's head.
 const hat=man.userData.bucket13,nose=man.userData.carrot13
 r.items=[hat,nose]
 r.final=r.items.map(o=>{root.attach(o);return {p:o.position.clone(),q:o.quaternion.clone(),s:o.scale.x}})
 const [x,z]=h.stump
 const stump=r.stump=ground(group(root),h.stump)
 const log=mesh(stump,new T.CylinderGeometry(.405,.473,.79,17),0x6b391e,0,.359,0)
 const bark=log.geometry.attributes.position
 for(let j=0;j<bark.count;j++){
  const t=Math.atan2(bark.getZ(j),bark.getX(j))
  const f=1+.03*sin(5*t)+.06*cos(8*t);bark.setX(j,bark.getX(j)*f);bark.setZ(j,bark.getZ(j)*f)
 }
 log.geometry.computeVertexNormals()
 for(let j=0;j<20;j++){
  const a=j*2*pi/20
  wire(stump,[new V(.48*cos(a),0,.48*sin(a)),new V(.45*cos(a+.03),.4,.45*sin(a+.03)),new V(.406*cos(a),.73,.406*sin(a))],.012+j%3*.006,j%2?0x804d28:0x43273b)
 }
 ball(stump,0xe5f2ff,0,.754,0,1).scale.set(.516,.112,.498)
 patch(root,x,z,1.81,1.45,0x081d41,.91)
 for(let j=0;j<10;j++){
  const a=j*2.39
  ball(stump,0xc0daff,.413*cos(a),.004,.413*sin(a),.145+.063*sin(5*a)).scale.y=.66
 }
 const home=(pos,a,b,c,s)=>({p:pos,q:new T.Quaternion().setFromEuler(new T.Euler(a,b,c,'YXZ')),s})
 r.home=[home(new V(h.bucket[0],H(...h.bucket)+.28,h.bucket[1]),pi,1,0,1.1),home(new V(x+.023,H(x,z)+.955,z-.035),.076,.791,.24,1.36)]
 r.shade=[patch(root,...h.bucket,1.65,1.27,0x122146,.86),mesh(stump,new T.PlaneGeometry(.9,.38).rotateX(-pi/2),new T.MeshBasicMaterial({map:fade,transparent:true,depthWrite:false,color:0x26366b,opacity:.77}),0,.87,0)]
 r.shade[1].rotation.y=-.83
 // Tiny four-point glints indicate objects that can be lifted.
 const {g,t}=surface(128,128)
 g.fillStyle='#fffdcd';g.beginPath();g.moveTo(64,0)
 for(let j=0;j<4;j++){g.quadraticCurveTo(69,59,128,64);g.translate(64,64);g.rotate(pi/2);g.translate(-64,-64)}
 g.fill()
 r.sparks=r.home.map(({p},k)=>{
  const o=add(root,new T.Sprite(new T.SpriteMaterial({map:t,color:0xffef99,transparent:true,depthWrite:false})),p.x,p.y+(k?.35:.55),p.z)
  return o
 })
 r.mitts=gloves.clone();root.add(r.mitts)
 r.mitts.visible=false
 const sled=r.sled=ground(sleigh13(root),[3.037,h.line],-pi/2)
 patch(root,3.06,h.line,2.92,1.99,0x071832,.91)
 r.park=h.team.map((x,k)=>new V(x,H(x,h.line)-.009,h.line))
 r.deer=h.scale.map((s,k)=>ground(wireDeer13(root,k),[h.team[k],h.line],-pi/2,s))
 r.shadow=r.deer.map((o,k)=>{
  const mat=new T.MeshBasicMaterial({map:fade,transparent:true,depthWrite:false,color:0x071d43,opacity:.7})
  return mesh(root,new T.PlaneGeometry(1.37*h.scale[k],2.39*h.scale[k]).rotateX(-pi/2),mat)
 })
 r.light=h.team.map((x,k)=>patch(root,x,h.line,4.2*h.scale[k],3.7*h.scale[k],0xffb350,0,true))
 r.reins=group(root)
 for(const side of [-1,1]){
  const studs=r.park.map((p,i)=>p.clone().add(new V(-.23,1.235,.267*side).multiplyScalar(h.scale[i])))
  studs.push(sled.userData.hitch13[side===1?1:0].clone().applyQuaternion(sled.quaternion).add(sled.position))
  for(let i=0;i<3;i++){
   const a=studs[i],b=studs[i+1],m=a.clone().lerp(b,.5);m.y-=i===2?.114:.204
   const line=wire(r.reins,[a,m,b],.018,paint(0xce3f2a))
   wire(r.reins,[a,m,b],.006,paint(0xffcc68)).position.y=.017
   ball(r.reins,paint(0xffda73),a.x,a.y,a.z,.053)
  }
 }
 r.marks=[1,2].map((k,i)=>{
  const o=group(root),pad=patch(o,h.team[k],h.line,1.97,1.84,0x59e8ff,.65,true)
  const {g,t}=surface(256,256)
  g.fillStyle='#15395dba';g.beginPath();g.arc(128,128,119,0,2*pi);g.fill()
  g.lineWidth=7;g.strokeStyle='#fff5cd';g.beginPath();g.arc(128,128,119,0,2*pi);g.stroke()
  g.setLineDash([6,10]);g.lineWidth=3;g.beginPath();g.arc(128,128,104,0,2*pi);g.stroke()
  g.font='bold 124px Georgia';g.textAlign='center';g.fillStyle='#fff5cd';g.fillText(i?'III':'II',128,170)
  const mat=new T.MeshBasicMaterial({map:t,transparent:true,opacity:.97,depthWrite:false,side:T.DoubleSide})
  const sign=mesh(o,new T.PlaneGeometry(1.03,1.03),mat,h.team[k],.48,h.line)
  sign.rotation.x=-.48
  return {o,sign,pad}
 })
 r.H=H
}
function visit13(j){
 if(j===19)zones[19]=wide13()
 if(j===15)zones[15]=entry13()
 stop();endTrip();driveTo(zones[j],j)
}
function animate13(type,label,duration,data){
 stop();endTrip();walkZoom=1
 mail12.motion={type,label,start:performance.now(),duration,...data}
 mail12.last='';dirty=true
 document.body.classList.add('flight12')
 ui13()
}
function grab13(i){
 if(snow13.hand>=0||snow13.items[i])return
 snow13.choice=0
 animate13('grab13',i?'Морковка с пенька':'Ведёрко из сугроба',640,{i})
}
function fit13(back=false){
 const i=snow13.hand
 if(i<0)return
 animate13(back?'back13':'fit13',back?'На прежнее место':i?'Рыжий нос':'Обновка для снеговика',780,{i})
}
function select13(k){
 if(snow13.hand>=0||snow13.slots.includes(k)||!k)return
 snow13.choice=k;mail12.last='';visit13(19)
}
function position13(slot){
 const s=snow13,k=s.choice
 if(!k||s.slots[slot]||s.slots.includes(k))return
 const target=s.slots.slice()
 target[slot]=k
 animate13('team13','Следы побежали по снегу…',1580,{target})
}
function swap13(){
 if(!snow13.slots.every(Boolean)||lit13())return
 animate13('team13','Олени меняются местами',1270,{target:[1,2]})
}
function finish13(a,now){
 const was=unlocked14(),s=snow13
 if(a.type==='team13'){
  s.slots=a.target;s.choice=0
  if(lit13())s.lamp=now
 }else if(a.type==='grab13')s.hand=a.i
 else {
  if(a.type==='fit13')s.items[a.i]=true
  s.hand=-1
 }
 mail12.motion=null
 document.body.classList.remove('flight12')
 store13();if(!was&&unlocked14())look14();ui13()
}
function render13(now,time){
 const s=snow13,r=s.scene,h=map13,a=mail12.motion
 ambient.intensity=1.27;ambient.color.setHex(0xc9dfff);ambient.groundColor.setHex(0xa6c6ef)
 sunny.intensity=1.38;sunny.color.setHex(0xffefd7);rim.intensity=.87
 const t=!a||still?1:clamp((now-a.start)/a.duration,0,1),f=ease7(t),bend=sin(f*pi)
 const v=Math.tan(pi*C.fov/360),span=v*C.aspect,grip=Math.min(.235,span*.432,v*.34)
 const palm=new V(Math.min(.58,span*.48),-v*.328,-1.08).applyQuaternion(C.quaternion).add(C.position)
 palm.x-=40
 const hands=a?.type==='grab13'?f:s.hand>=0?(a?1-f:1):0
 r.mitts.visible=hands>.01
 if(r.mitts.visible){
  r.mitts.position.copy(palm).add(new V(0,-grip*.16-(1-hands)*.8,-grip*.09).applyQuaternion(C.quaternion))
  r.mitts.scale.setScalar(grip*.94);r.mitts.quaternion.copy(C.quaternion)
  r.mitts.children.forEach((g,j)=>g.position.x=(j?1:-1)*.753)
 }
 for(let [i,o] of r.items.entries()){
  const posed=s.items[i]||a?.i===i&&a.type==='fit13'
  const gripNow=s.hand===i||a?.i===i
  const p=posed?r.final[i]:r.home[i]
  o.position.copy(p.p);o.quaternion.copy(p.q);o.scale.setScalar(p.s)
  if(gripNow){
   o.position.lerp(palm,hands)
   const q=new T.Quaternion().setFromEuler(i?new T.Euler(-.18,1.31,-.27,'ZYX'):new T.Euler(2.93,0,.1))
   o.quaternion.slerp(q.premultiply(C.quaternion),hands)
   o.scale.setScalar(p.s+(grip*2.52-p.s)*hands)
   o.position.y+=bend*(posed&&!i?.78:.29)
  }
  r.sparks[i].visible=r.shade[i].visible=!posed&&!gripNow
  r.sparks[i].scale.setScalar(.175+.071*sin(3.83*time+2*i))
 }
 const beam=lit13()?(!s.lamp||still?1:clamp((now-s.lamp)/1230,0,1)):0
 if(lit13()&&beam<1)dirty=true
 if(beam>=1)s.lamp=0
 // Let the eye adapt to the fairy lights while the snow remains blue.
 mail12.field.userData.floor12.material.color.setRGB(1-.48*beam,1-.36*beam,1-.18*beam)
 r.reins.visible=lit13()
 const moving=a?.type==='team13'
 for(let [k,d] of r.deer.entries()){
  const old=k?s.slots.indexOf(k)+1:0,slot=k&&moving?a.target.indexOf(k)+1:old
  const roam=k&&!old,base=h.homes[k]
  const pos=roam?new V(base[0],r.H(base[0],base[1]),base[1]):r.park[old]
  d.position.copy(pos);d.rotation.set(0,roam?base[2]:-pi/2,0)
  if(slot!==old){
   const b=r.park[slot]
   let middle=new V((b.x+pos.x)*.5,0,h.line+(k===1?-1:1)*.86)
   if(roam)middle.set(k===1?2.16:-3.86,0,k===1?-2.36:-1.97)
   const u=1-f
   d.position.copy(pos).multiplyScalar(u*u).addScaledVector(middle,2*f*u).addScaledVector(b,f*f)
   const dir=middle.clone().sub(pos).multiplyScalar(u).addScaledVector(b.clone().sub(middle),f)
   const heading=Math.atan2(dir.x,dir.z)
   d.rotation.y+=delta(d.rotation.y,heading)*ease7(t*5)
   d.rotation.y+=delta(d.rotation.y,-pi/2)*ease7((t-.72)/.28)
   d.position.y=r.H(d.position.x,d.position.z)-.009+bend*(.116+.063*cos(t*9*pi))
   d.rotateX(.088*sin(t*9*pi)*bend)
  }
  const shade=r.shadow[k]
  const X=d.position.x,Z=d.position.z
  shade.position.set(X,r.H(X,Z)+.029,Z)
  shade.rotation.set((r.H(X,Z-.25)-r.H(X,Z+.25))*2,0,(r.H(X+.25,Z)-r.H(X-.25,Z))*2)
  shade.rotateY(d.rotation.y)
  let value=ease7((beam-k*.185)/.63)
  d.userData.tick13(time,value);r.light[k].material.opacity=value*(.47+.042*sin(2*time+k))
 }
 for(let [i,m] of r.marks.entries()){
  m.o.visible=!s.slots[i]&&!moving
  m.pad.material.opacity=(s.choice?.7:.34)+.12*sin(2.9*time+i)
  m.sign.position.y=.49+.038*sin(2.93*time+i)
 }
 home14State.door.tick(time,unlocked14(),a?.angle||0)
 if(a&&a.type!=='glance14'&&a.type!=='enter14'){
  dirty=true
  if(t===1)finish13(a,now)
 }
}
function ui13(){
 const m=mail12,s=snow13
 // Stopping a walk midway must not let the next button move objects remotely.
 const j=active>=18&&!destination&&zones[active]&&Math.hypot(player.x-zones[active].x,player.z-zones[active].z)>.44?-1:active
 const busy=m.motion||m.cross,taken=s.hand>=0,team=lit13(),done=dressed13()
 const key=['field',j,near14(),!!destination,m.motion?.type||'',!!m.cross,s.hand,s.choice,...s.items,...s.slots].join('/')
 if(key===m.last)return true
 m.last=key
 const say=(name,text)=>{title1.textContent=name;hint.textContent=text}
 sub.textContent='✦  ОГНИ ПОЛЯНЫ  ·  '+score13()+' / 2  ✦'
 clearNav17()
 const act=(label,fn,primary=false)=>btn(label,()=>{if(!m.motion&&!m.cross&&m.out)fn()},primary)
 const walk=(name,index,on=false)=>act(name,()=>visit13(index),on)
 const back=()=>walk('На поляну',15)
 if(busy){say(m.motion?.label||'Северное сияние','');return true}
 if(destination){
  say(titles[j]||'По снегу',s.choice?'Кто встанет следом за вожаком?':'')
  act('Остановиться',()=>{stop();endTrip();m.last='';ui13()})
  return true
 }
 if(unlocked14()){
  if(near14()){
   say('Дом с ёлкой','Дверь открыта. Нажми на неё или поднимись по ступеням.')
   act('Войти в дом',enter14,true)
   back();return true
  }
  walk('К дому',26,true)
 }
 if(taken){
  say(s.hand?'Морковка':'Ведёрко',s.hand?'С грядки в сугроб — и прямо между угольками.':'Вверх дном сижу, от метели сторожу.')
  if(j===18)act(s.hand?'Приставить нос':'Надеть ведро',()=>fit13(),true)
  else walk('К снеговику',18,true)
  act('Положить обратно',()=>fit13(true))
 }else if(s.choice){
  say(s.choice===1?'Средний олень':'Маленький олень','Выбери свободный знак на снегу или место внизу.')
  if(j!==19)walk('К саням',19,true)
  else{
   if(!s.slots[0])act('II · За вожаком',()=>position13(0),true)
   if(!s.slots[1])act('III · У саней',()=>position13(1),true)
  }
  act('Отмена',()=>{s.choice=0;m.last='';ui13()})
 }else if((j===20||j===21)&&!s.items[j-20]){
  const i=j-20
  say(titles[j],i?'Кто оставил здесь рыжий нос?':'Можно ли носить воду в шляпе?')
  act(i?'Взять морковку':'Взять ведро',()=>grab13(i),true)
  back()
 }else if((j===22||j===23)&&!s.slots.includes(j-21)){
  say(j===22?'Средний олень':'Маленький олень','На снегу у саней пустует место. Которое его?')
  act('Позвать оленя',()=>select13(j-21),true)
  back()
 }else if(j===18){
  say(done?'Снеговик готов!':'Снеговик',done?'Теперь ему и в метель тепло.':s.items[0]?'Не уголёк, не снежок. Где мой рыжий корешок?':s.items[1]?'Моя шляпа с ручкой ждёт у фонаря.':'Для шляпы нужна ручка, а нос у меня с грядки.')
  if(!s.items[0])walk('К фонарю',20,true)
  if(!s.items[1])walk('К пеньку',21,true)
  if(done)walk('К саням',19,!team)
  back()
 }else if((j===24||j===25)&&team){
  say(titles[j],j===24?'Искры бегут от рогов к упряжи.':'Три коробки готовы к долгой дороге.')
  if(j===24)walk('К подаркам',25,!done)
  else walk('К вожаку',24,!done)
  walk('Вся упряжка',19)
  back()
 }else if(j===19){
  const pair=s.slots.every(Boolean)
  say(team?'Упряжка сияет!':pair?'Огни не зажглись':'Оленья упряжка',team?'От самых высоких рогов к самым маленьким бежит золотая искра.':pair?'Чем ближе к саням, тем ниже должны быть рога.':'Впереди вожак. Чем ближе к саням, тем короче след.')
  if(!s.slots.includes(2))walk('К оленю слева',23,true)
  if(!s.slots.includes(1))walk('К оленю справа',22,true)
  if(pair&&!team)act('Поменять местами',swap13,true)
  if(team){
   walk('К вожаку',24,!done)
   walk('К подаркам',25)
  }
  back()
 }else{
  say(unlocked14()?'В доме зажёгся свет':'Северное сияние',unlocked14()?'За санями светится дверь. Иди к дому по снежной тропинке.':team?'Олени ждут. А кто остался без зимнего наряда?':done?'Снеговик готов. Кто повезёт подарки?':'Кому нужна шляпа? Чьи рога зажгутся в ночи?')
  walk('Снеговик'+(done?' ✓':''),18,!done)
  walk('Упряжка'+(team?' ✓':''),19,!team)
  act('На почту',()=>act12())
 }
 return true
}
function touch13(ray,key){
 if(pointDoor14(ray,key))return true
 const s=snow13,r=s.scene,h=map13,p=player
 const targets=[]
 function put(x,y,z,w,v,d,fn){
  const c=new V(x+40,y,z),range=new V(w,v,d)
  const pt=ray.ray.intersectBox(new T.Box3(c.clone().sub(range),c.clone().add(range)),new V())
  if(pt)targets.push([ray.ray.origin.distanceTo(pt),fn])
 }
 const near=(pair,range=3.64)=>Math.hypot(p.x-40-pair[0],p.z-pair[1])<range
 if(!s.choice){
  put(h.man[0],1.39,h.man[1],.82,1.45,.76,()=>s.hand>=0&&near(h.man)?fit13():visit13(18))
  if(s.hand<0){
   for(let [i,{p:v}] of r.home.entries())if(!s.items[i]){
    const pair=i?h.stump:h.bucket
    put(v.x,v.y-.08,v.z,.53,.58,.54,()=>near(pair)?grab13(i):visit13(i+20))
   }
   for(let k=1;k<=2;k++)if(!s.slots.includes(k)){
    const [x,z]=h.homes[k],l=h.scale[k]
    put(x,1.36*l,z,.94*l,1.46*l,.74*l,()=>near([x,z])?select13(k):visit13(21+k))
   }
  }
 }
 if(s.hand===-1){
  for(let i=0;i<2;i++)if(!s.slots[i]&&s.choice)
   put(h.team[i+1],.58,h.line,.76,.82,.59,()=>active===19?position13(i):visit13(19))
  if(!s.choice){
   if(lit13()){
    put(-2.97,1.39,h.line,1.11,1.56,.69,()=>visit13(24))
    put(3.01,.71,h.line,1.08,.81,.76,()=>visit13(25))
   }
   put(0,.98,h.line,4.23,1.93,.64,()=>visit13(19))
  }
 }
 if(targets.length){
  targets.sort((a,b)=>a[0]-b[0]);targets[0][1]();return true
 }
 if(key&&active>=18&&active<=23){
  const buttons=nav.querySelectorAll('button.on')
  if(buttons.length===1){buttons[0].click();return true}
 }
 return false
}
function journal13(confirm=false){
 const s=snow13,a=dressed13(),b=lit13(),dialog=journal9
 const get=id=>document.getElementById(id+'9'),head=get('heading'),body=get('intro'),clue=get('clue'),options=get('choices'),trail=get('trail')
 dialog.querySelector('.caption9').textContent='Ёлочные истории  ·  Глава III'
 head.textContent=confirm?'Начать на поляне заново?':a&&b?'Дверь в дом открыта':'Огни поляны'
 body.classList.remove('story9')
 const progress=['Снеговик  ·  '+s.items.filter(Boolean).length+' из 2','Упряжка  ·  '+(b?'сияет':s.slots.every(Boolean)?'проверь порядок':(1+s.slots.filter(Boolean).length)+' из 3')]
 body.textContent=confirm?'Ведро и морковка вернутся на место, олени разбегутся по поляне. Подарки останутся в мешке, а портал будет открыт.':a&&b?'Снеговик кивнул ведёрком. От рогов вожака до самых саней пробежала золотая искра. В доме за санями зажёгся свет. Заходи, там уже нарядили ёлку!':(!a?'Три снежных шара, два уголька. Чего не хватает от макушки до шарфа? ':'')+(!b?'Вожак видит всех сверху. Кто первым за ним оставит след, а кто будет ближе к подаркам?':'')
 trail.hidden=confirm;trail.textContent='';trail.setAttribute('aria-label',progress.join('. '))
 for(let [i,v] of [a,b].entries()){
  if(i)trail.append(document.createElement('i'))
  const icon=document.createElement('span');icon.textContent=v?'✦':i?'II':'I';icon.classList.toggle('done9',v)
  trail.append(icon)
 }
 clue.textContent=progress.join('   •   ');clue.hidden=confirm
 options.textContent=''
 const button=(label,fn,primary=false)=>{
  const el=document.createElement('button');el.type='button';el.textContent=label;el.className=primary?'cta9':'quiet9';el.onclick=fn;options.append(el);return el
 }
 const leave=()=>dialog.close()
 if(confirm){
  button('Повторить поляну',()=>{leave();resetGlade13();store13();if(!allowed(player.x,player.z))Object.assign(player,entry13());visit13(15)},true)
  button('Отмена',()=>journal13())
 }else{
  if(unlocked14())button(near14()?'Войти в дом':'К дому',()=>{leave();enter14()},true)
  button('Продолжить',leave,!unlocked14())
  if(!a||!b){
   const more=button('Ещё намёк',()=>{
    clue.textContent=(!a?'Что носят за ручку и что растёт под землёй? ':'')+(!b?'До саней ведёт лесенка из рогов. Идти по ней нужно вниз.':'')
    more.textContent='Показать ответ'
    more.onclick=()=>{
     clue.textContent=(!a?'Загляни к фонарю за ведром, а на пеньке ищи морковку. Поднеси их по одному к снеговику. ':'')+(!b?'Позови обоих оленей. Среднему нужно место II за вожаком, маленькому — III у саней.':'')
     more.remove()
    }
   })
  }
  button('Назад на почту',()=>{leave();act12()})
  button('Повторить поляну',()=>journal13(true))
 }
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0;options.firstElementChild.focus({preventScroll:true})
}

// Called in place of cube for the wall core and the horizontal courses only.
// The adjacent turret and the high logs keep their original, single-piece geometry.
function cut14(cube,x,y,z,w,h,d,col){
 const near=z+d*.5
 if(Math.abs(x+.24)>.001||w<6.52||w>6.65||Math.abs(near+13.5)>.08||y-h*.5>=3.044)
  return cube(x,y,z,w,h,d,col)
 const l=x-w*.5,r=x+w*.5,a=1.178-.673,b=1.178+.673
 cube((l+a)/2,y,z,a-l,h,d,col)
 cube((b+r)/2,y,z,r-b,h,d,col)
 const top=y+h*.5
 if(top>3.044)cube(1.178,(3.044+top)/2,z,b-a,top-3.044,d,col)
}
function makeDoor14(field){
 const {sin,cos,PI,max,min,abs,pow}=Math,tau=PI*2
 const center=new T.Vector3(1.178,1.95,-13.23),normal=new T.Vector3(0,0,1)
 const root=group(field,center.x,center.y,center.z)
 const hinge=group(root,-.619,0,0),door=group(hinge,.619,0,0),reveal=group(root)
 let seed=4149281
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const fixed=[],moving=[],hall=[],glow=[],tmp=new T.Color()
 const vertex=(arr,x,y,z,c,k=1)=>{
  tmp.setHex(c);arr.push(x,y,z,tmp.r*k,tmp.g*k,tmp.b*k)
 }
 function quad(arr,a,b,c,d,col,low=1,high=low){
  vertex(arr,...a,col,low);vertex(arr,...b,col,low);vertex(arr,...c,col,high)
  vertex(arr,...a,col,low);vertex(arr,...c,col,high);vertex(arr,...d,col,high)
 }
 function block(arr,x,y,z,w,h,d,col){
  const l=x-w*.5,r=x+w*.5,b=y-h*.5,t=y+h*.5,f=z+d*.5,q=z-d*.5
  const a=[l,b,f],u=[r,b,f],v=[r,t,f],s=[l,t,f],e=[l,b,q],j=[r,b,q],k=[r,t,q],n=[l,t,q]
  quad(arr,a,u,v,s,col,.8,1.09);quad(arr,e,j,k,n,col,.52,.71)
  quad(arr,a,s,n,e,col,.73);quad(arr,u,v,k,j,col,.51)
  quad(arr,s,v,k,n,col,1.27);quad(arr,a,u,j,e,col,.44)
 }
 function gem(arr,x,y,z,w,h,d,col){
  const a=[x-w,y,z],b=[x,y+h,z],c=[x+w,y,z],f=[x,y-h,z],e=[x,y,z+d]
  for(const [u,v,k] of [[a,b,1.38],[b,c,.93],[c,f,.48],[f,a,.69]]){
   vertex(arr,...u,col,k);vertex(arr,...v,col,k);vertex(arr,...e,col,k)
  }
 }
 function batch(p,data,additive=false){
  const g=new T.BufferGeometry(),pts=[],tints=[]
  for(let i=0;i<data.length;i+=6){
   pts.push(data[i],data[i+1],data[i+2]);tints.push(data[i+3],data[i+4],data[i+5])
  }
  g.setAttribute('position',new T.Float32BufferAttribute(pts,3))
  g.setAttribute('color',new T.Float32BufferAttribute(tints,3))
  return mesh(p,g,new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true,
    transparent:additive,depthWrite:!additive,blending:additive?T.AdditiveBlending:T.NormalBlending}))
 }
 function decal(p,x,y,z,w,h,texture,additive=false){
  texture.anisotropy=3
  return mesh(p,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:texture,transparent:additive,
   depthWrite:!additive,blending:additive?T.AdditiveBlending:T.NormalBlending}),x,y,z)
 }
 function radial(g,x,y,r,cols){
  const grad=g.createRadialGradient(x,y,0,x,y,r)
  for(const [t,col] of cols)grad.addColorStop(t,col)
  g.fillStyle=grad;g.fillRect(x-r,y-r,2*r,2*r)
 }
 function line(g,x,y,a,b,w,col){
  g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.lineWidth=w;g.strokeStyle=col;g.stroke()
 }
 function disk(g,x,y,r,fill){
  g.fillStyle=fill;g.beginPath();g.arc(x,y,r,0,tau);g.fill()
 }
 function star(g,x,y,r,col,n=4){
  g.beginPath()
  for(let j=0;j<2*n;j++){
   const a=j*PI/n,k=j%2?.278:1
   g.lineTo(x+k*r*sin(a),y-k*r*cos(a))
  }
  g.closePath();g.fillStyle=col;g.fill()
 }
 const wood=0x613036,bronze=0xad662f,gold=0xf8c575,cedar=0x824035
 // The old stone foundation ends 10 cm above the top snow tread.
 block(fixed,0,-1.088,-.032,1.604,.107,.319,wood)
 block(fixed,0,-1.043,.006,1.596,.034,.287,bronze)
 block(fixed,0,-1.055,.151,1.544,.015,.009,gold)
 for(const s of [-1,1]){
  block(fixed,s*.715,0,-.169,.151,2.218,.428,wood)
  block(fixed,s*.7,.004,.046,.128,2.146,.053,cedar)
  block(fixed,s*.641,.003,.073,.035,2.117,.04,bronze)
  block(fixed,s*.656,.002,.095,.013,2.116,.007,gold)
  block(fixed,s*.763,0,.063,.029,2.163,.041,bronze)
  block(fixed,s*.769,0,.081,.017,2.144,.009,gold)
  for(const y of [-.949,.969]){
   block(fixed,s*.71,y,.071,.18,.176,.064,bronze)
   block(fixed,s*.71,y,.102,.136,.136,.02,wood)
   gem(fixed,s*.71,y,.115,.049,.061,.021,gold)
  }
  for(let j=-5;j<=5;j++)gem(fixed,s*.71,.158*j,.077,.032,j%2?.031:.053,.015,j%2?bronze:gold)
 }
 block(fixed,0,1.078,-.171,1.62,.105,.532,wood)
 block(fixed,0,1.077,.091,1.655,.076,.044,bronze)
 block(fixed,0,1.101,.113,1.672,.016,.028,gold)
 for(let j=-6;j<=6;j++)gem(fixed,j*.114,1.069,.113,.028,.025,.014,gold)
 // Recessed, amber-lit passage beyond the rotating leaf.
 const deep=-1.85
 for(const s of [-1,1]){
  quad(hall,[s*.667,-1.03,-.01],[s*.667,1.04,-.01],[s*.667,1.04,deep],[s*.667,-1.03,deep],0xffb257,.45,1.24)
  for(let k=1;k<=7;k++)block(hall,s*.656,0,-.25*k,.014,2.066,.018,0xf2a147)
 }
 for(const s of [-1,1]){
  const y=s===-1?-1.029:1.034
  quad(hall,[-.672,y,.016],[.672,y,.016],[.672,y,deep],[-.672,y,deep],s<0?0xffbe71:0xe79148,.59,1.19)
 }
 const light=surface(256,416)
 {
  const g=light.g
  g.fillStyle='#ffae56';g.fillRect(0,0,256,416)
  radial(g,128,178,235,[[0,'#fffff8'],[.47,'#fff6bb'],[.81,'#ffe692'],[1,'#ffb44c10']])
  for(let j=0;j<58;j++){
   const x=rnd()*256,y=rnd()*416
   disk(g,x,y,1+rnd()*14,'#fff7c43c')
   if(j%4===0)star(g,x,y,2+rnd()*6,'#fffef1')
  }
 }
 decal(root,0,0,deep+.003,1.349,2.083,light.t)
 // Hand-painted spruce door with leaded lights and a wreath of pine, berries and silk.
 const art=surface(640,1060)
 {
  const g=art.g
  const grad=g.createLinearGradient(0,0,0,1060)
  ;['#102d2f','#236352','#1b5047','#113739'].forEach((col,j)=>grad.addColorStop(j/3,col))
  g.fillStyle=grad;g.fillRect(0,0,640,1060)
  for(let i=0;i<1300;i++){
   let x=rnd()*640,y=rnd()*1110-100
   g.strokeStyle=i%3?'#061b241c':'#d7e8d714';g.lineWidth=.6+rnd()*2.6
   g.beginPath()
   for(let j=0;j<27;j++)g.lineTo(x+2*sin(.041*y+j*.31)+.87*cos(j*.57),y+j*9)
   g.stroke()
  }
  function frame(x,y,w,h){
   for(const [k,a,b] of [[0,'#123131','#60866a'],[5,'#122c2a','#8e7b4e'],[9,'#89512b','#f2ca78'],[12,'#27514a','#153935'],[18,'#11282b','#589377']]){
    line(g,x+k,y+k,x+w-k,y+k,5,a);line(g,x+k,y+k,x+k,y+h-k,5,a)
    line(g,x+w-k,y+k,x+w-k,y+h-k,5,b);line(g,x+k,y+h-k,x+w-k,y+h-k,5,b)
   }
  }
  frame(14,14,612,1032)
  frame(61,56,518,442)
  frame(66,581,214,394);frame(360,581,214,394)
  for(const x of [173,467]){
   star(g,x,780,57,'#876133',8);star(g,x,780,48,'#d9b469',8);star(g,x,780,27,'#1c413a',8)
   for(let j=-5;j<6;j++)if(abs(j)>2)disk(g,x,780+j*27,3.8,'#ecc777')
  }
  g.save();g.beginPath();g.rect(84,79,472,396);g.clip()
  g.fillStyle='#bd591d';g.fillRect(84,79,472,396)
  radial(g,320,246,331,[[0,'#fffce2'],[.55,'#ffda82'],[.85,'#ffa33b'],[1,'#b74915']])
  for(let i=-6;i<7;i++)for(const s of [-1,1])line(g,320+i*102,76,320+i*102+302*s,490,3,'#934b2977')
  for(let j=0;j<48;j++)disk(g,84+rnd()*477,80+rnd()*401,2+rnd()*9,'#fffae434')
  line(g,311,79,311,475,3,'#fef5bf');line(g,320,79,320,475,15,'#623d2d')
  line(g,84,276,556,276,15,'#70402c');line(g,84,286,556,286,3,'#fff3bc')
  g.restore()
  g.save();g.translate(320,309)
  g.lineCap='round'
  g.beginPath();g.arc(3,10,162,0,tau);g.lineWidth=71;g.strokeStyle='#422a2570';g.stroke()
  g.beginPath();g.arc(0,0,162,0,tau);g.lineWidth=55;g.strokeStyle='#183d32';g.stroke()
  for(let j=0;j<134;j++){
   const a=j*2.39,b=154+rnd()*24,dir=a+PI*.5+(j%2?1:-1)*rnd()*.91
   const x=b*cos(a),y=b*sin(a)
   const colors=['#142f2b','#294835','#28694b','#407453','#70916a','#adc297']
   for(let i=0;i<29;i++){
    let f=i/29,u=x+f*42*cos(dir),v=y+f*42*sin(dir)
    let t=dir+(i%2?1:-1)*(.33+rnd()*.71),r=9+rnd()*13
    line(g,u,v,u+cos(t)*r,v+sin(t)*r,2.6,colors[(i+j)%6])
   }
  }
  for(let j=0;j<34;j++){
   let a=tau*j/34,r=155+rnd()*21,x=cos(a)*r,y=sin(a)*r
   if(j%3===0){
    disk(g,x,y,12,'#7c3d19');disk(g,x-1,y-2,10,'#edb445');disk(g,x-3,y-6,5,'#fff9a4')
    star(g,x-5,y-7,12,'#fff6cf')
   }else for(let i=0;i<3;i++){
    const u=x+9*cos(tau*i/3),v=y+8*sin(tau*i/3)
    disk(g,u,v,8,'#7c1523');disk(g,u,v-2,6,'#d53339');disk(g,u-2,v-5,2.2,'#ffb8a5')
   }
  }
  for(let s of [-1,1]){
   g.save();g.scale(s,1);g.translate(0,-153)
   g.fillStyle='#8b1426';g.beginPath();g.moveTo(0,0);g.lineTo(59,76);g.lineTo(63,57);g.lineTo(87,58);g.lineTo(33,7);g.fill()
   const ribbon=g.createLinearGradient(0,-46,0,22)
   ribbon.addColorStop(0,'#ff9b72');ribbon.addColorStop(.24,'#df3540');ribbon.addColorStop(.78,'#9b1227');ribbon.addColorStop(1,'#ea5545')
   g.fillStyle=ribbon;g.beginPath();g.moveTo(0,0);g.bezierCurveTo(53,-51,108,-73,91,-6);g.bezierCurveTo(82,41,33,23,0,0);g.fill()
   line(g,8,2,61,-18,4,'#ffbd8666');g.restore()
  }
  disk(g,0,-153,18,'#e6443a');star(g,-6,-160,12,'#ffdeb3')
  g.restore()
 }
 block(moving,0,0,-.002,1.238,2.046,.072,0x184336)
 decal(door,0,0,.035,1.238,2.046,art.t)
 for(const s of [-1,1]){
  block(moving,s*.474,.488,.046,.019,.814,.019,bronze)
  block(moving,0,.488+s*.403,.046,.958,.019,.019,gold)
  block(moving,s*.568,-.958,.047,.044,.042,.022,gold)
 }
 for(const y of [-.865,.847])block(moving,-.55,y,.047,.13,.033,.019,bronze)
 function knob(x,y,z,r,h,d,col){
  const pt=(i,j)=>{
   const a=tau*i/16,b=PI*(j/8-.5)
   return [x+r*cos(a)*cos(b),y+h*sin(b),z+d*sin(a)*cos(b)]
  }
  for(let i=0;i<16;i++)for(let j=0;j<8;j++){
   const l=.42+.67*pow(max(0,cos(i*tau/16-1.94)),2)+.066*j
   quad(moving,pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1),col,l,l+.06)
  }
 }
 knob(.486,-.03,.04,.055,.091,.012,bronze)
 knob(.486,-.03,.063,.017,.024,.044,wood)
 knob(.486,-.03,.112,.041,.046,.04,gold)
 batch(root,fixed);batch(door,moving);batch(root,hall)
 // Spill light over the actual triangulated snow, and all five porch treads.
 function paintVertex(x,y,z,amount){
  vertex(glow,x,y,z,0xff921b,max(0,amount))
 }
 const floor=field.userData.floor12?.geometry
 if(floor?.index){
  const pos=floor.attributes.position,ix=floor.index
  const corner=i=>{
   const j=ix.getX(i)
   const x=pos.getX(j)-center.x,z=pos.getZ(j)-center.z
   return [x,pos.getY(j)-center.y+.008,z]
  }
  for(let i=0;i<ix.count;i+=3){
   const j=ix.getX(i)
   if(abs(pos.getX(j)-center.x)>3.52||abs(pos.getZ(j)-center.z-2.91)>3.16)continue
   for(let k=0;k<3;k++){
    const [x,y,z]=corner(i+k)
    const intensity=Math.exp(-.59*x*x-.3*(z-1.89)**2)
    paintVertex(x,y,z,intensity*.86)
   }
  }
 }
 for(let step=0;step<5;step++){
  const y=.12+.173*step-center.y,z=1.54-.323*step
  function spot(j,t){
   const x=(j/9-1)*1.198
   paintVertex(x,y,z+t,Math.exp(-1.88*x*x)*(.47+step*.081))
  }
  for(let j=0;j<18;j++){
   spot(j,-.227);spot(j,.227);spot(j+1,.227)
   spot(j,-.227);spot(j+1,.227);spot(j+1,-.227)
  }
 }
 const pool=batch(reveal,glow,true)
 const halo=surface(384,540)
 {
  const g=halo.g
  g.shadowColor='#ff9325'
  for(const [w,b,c] of [[32,50,'#f878142e'],[19,33,'#f8872c61'],[9,15,'#ffb43d90'],[4,5,'#fffada']]){
   g.shadowBlur=b;g.strokeStyle=c;g.lineWidth=w
   g.strokeRect(82,88,220,364)
  }
 }
 const corona=decal(reveal,0,0,.135,2.185,3.073,halo.t,true)
 const haze=surface(256,320)
 radial(haze.g,128,160,127,[[0,'#fffac9ff'],[.32,'#ffd678c9'],[.72,'#ffae5358'],[1,'#ff994200']])
 const spill=decal(reveal,0,.036,.158,3.91,5.51,haze.t,true)
 // A brass, eight-pointed guiding star hangs above the porch only after unlocking.
 const badge=surface(256,256)
 {
  const g=badge.g
  radial(g,128,108,109,[[0,'#ffffefff'],[.51,'#ffc549b9'],[1,'#ffb53400']])
  g.beginPath();g.moveTo(81,160);g.lineTo(128,230);g.lineTo(175,160)
  g.fillStyle='#ffde73';g.fill();g.lineWidth=7;g.strokeStyle='#553424';g.stroke()
  disk(g,128,106,82,'#512919');disk(g,128,106,76,'#fff0ab')
  disk(g,128,106,68,'#124838');disk(g,128,106,63,'#153e40')
  star(g,128,106,58,'#ffbf35',8);star(g,128,106,57,'#fff5b4')
  disk(g,128,106,10,'#fffde4')
  for(let j=0;j<8;j++){
   let f=(j+.5)*tau/8
   disk(g,128+48*cos(f),106+48*sin(f),3.7,'#fff4af')
  }
 }
 const beacon=add(reveal,new T.Sprite(new T.SpriteMaterial({map:badge.t,transparent:true,depthWrite:false})),0,2.14,1.367)
 beacon.renderOrder=5
 // Suspended embers make a quiet, local cue rather than adding a scene light.
 const shimmer=surface(64,64)
 radial(shimmer.g,32,32,31,[[0,'#ffffefff'],[.17,'#ffe9a4ff'],[.43,'#ffb53b44'],[1,'#ff872000']])
 star(shimmer.g,32,32,31,'#fff8cd')
 const motes=new T.BufferGeometry(),seeds=[]
 for(let i=0;i<38;i++)seeds.push([rnd()*tau,rnd(),rnd(),rnd()])
 const position=new T.BufferAttribute(new Float32Array(3*seeds.length),3)
 motes.setAttribute('position',position)
 const flecks=add(reveal,new T.Points(motes,new T.PointsMaterial({map:shimmer.t,size:.081,blending:T.AdditiveBlending,transparent:true,depthWrite:false})))
 flecks.frustumCulled=false
 function tick(timeSeconds,unlockedBoolean,openFraction0to1=0){
  const t=timeSeconds,f=unlockedBoolean?max(0,min(1,openFraction0to1)):0
  hinge.rotation.y=1.54*f
  reveal.visible=!!unlockedBoolean
  if(!unlockedBoolean)return
  const pulse=.5+.5*sin(2.42*t)
  corona.material.opacity=.72+.27*pulse
  pool.material.opacity=.4+.09*pulse+.26*f
  spill.material.opacity=.048+.043*pulse+pow(f,1.6)*.92
  beacon.visible=f<.25
  beacon.material.opacity=max(0,1-4*f)
  beacon.scale.setScalar(1.09+.046*pulse)
  beacon.position.y=2.15+.092*sin(2.61*t)
  for(let i=0;i<seeds.length;i++){
   const [a,b,c,d]=seeds[i],y=(b+t*(.094+.122*c))%1
   const x=(i%2?1:-1)*(.64+.17*sin(a+1.5*t)+.18*d)
   position.setXYZ(i,x,-1.147+2.35*y,.19+.86*c+.053*cos(a+.62*t))
  }
  position.needsUpdate=true
 }
 tick(0,false,0)
 return {center,normal,tick}
}

// Chapter IV shares the original quest flags. The verified apartment runs only after entry.
const home14State={frame:null,timer:0,opened:false,door:null}
const porch14={x:41.178,z:-10.28,yaw:0,pitch:-.117}
zones.push(porch14);titles.push('У крыльца')
function unlocked14(){return mail12.out&&mail12.visited&&mail12.sent===3&&score13()===2}
function near14(){return unlocked14()&&Math.hypot(player.x-41.178,player.z+11.68)<2.36}
function road14(x,z,pad){
 if(!unlocked14()||z< -11.71||Math.abs(x)>4.95)return false
 if(z< -6.34&&(x< -1.96-pad||x>2.93+pad)){
  if(z< -7.01)return false
 }
 if(z< -8.13&&(x< -1.38+pad||x>3.1-pad))return false
 if(z< -10.76&&Math.abs(x-1.178)>1.16-pad)return false
 for(let [a,b] of [[-2.27,-7.59],[2.43,-7.61],[-1.42,-11.16],[3.25,-11.2]])if(Math.hypot(x-a,z-b)<.32+pad)return false
 return true
}
function height14(){
 if(!mail12.out)return eye
 let z=player.z
 return eye-.6*ease7((-z-6.15)/5.04)+.218*ease7((-z-11.45)/1.52)
}
function look14(){
 const m=mail12
 if(!unlocked14()||m.motion||m.cross)return
 stop();endTrip();walkZoom=1;active=-1
 m.motion={type:'glance14',start:performance.now(),duration:still?0:1710,label:'В доме зажёгся свет',from:{...player}}
 m.last='';dirty=true;document.body.classList.add('flight12')
}
function enter14(){
 const m=mail12
 if(!unlocked14()||m.cross||m.motion||home14State.frame)return
 if(!near14()){visit13(26);return}
 stop();endTrip();walkZoom=1
 m.motion={type:'enter14',label:'Дом с ёлкой',start:performance.now(),duration:still?0:2360,from:{...player}}
 m.last='';dirty=true;document.body.classList.add('pass12')
 veil12.style.background='radial-gradient(ellipse at center,#fff9e2,#ffd89a 66%,#d99751)'
 ui13()
}
function doorway14(now){
 const m=mail12
 if(!m.out||m.cross)return
 if(!m.motion&&unlocked14()&&player.z< -11.49&&Math.abs(player.x-41.178)<.827)enter14()
 const a=m.motion
 if(!a||!['enter14','glance14'].includes(a.type))return
 const t=still?1:clamp((now-a.start)/a.duration,0,1),p=a.from
 const facing=Math.atan2(p.x-41.178,p.z+13.23)
 const want=-Math.atan2(height14()-1.95,Math.hypot(p.x-41.178,p.z+13.23))
 if(a.type==='glance14'){
  const f=ease7((t-.05)/.817)
  player.yaw=p.yaw+delta(p.yaw,facing)*f;player.pitch=p.pitch+(want-p.pitch)*f
 }else{
  const face=ease7(t*2.7),v=ease7((t-.14)/.86)
  player.x=p.x+(41.178-p.x)*ease7((t-.06)/.49);player.z=p.z+(-13.32-p.z)*v
  player.yaw=p.yaw+delta(p.yaw,0)*face;player.pitch=p.pitch+(-.042-p.pitch)*face
  a.angle=ease7((t-.092)/.515)
  veil12.style.opacity=String(ease7((t-.61)/.35))
 }
 lastYaw=player.yaw;dirty=true
 if(t>=1){
  if(a.type==='glance14'){
   m.motion=null;document.body.classList.remove('flight12');m.last='';ui13()
  }else loadHome14()
 }
}
function pointDoor14(ray,key){
 if(!unlocked14()||home14State.frame||mail12.motion||mail12.cross)return false
 if(key&&near14()){enter14();return true}
 const c=new V(41.178,1.95,-13.23),p=ray.ray.intersectPlane(new T.Plane(new V(0,0,1),13.23),new V())
 if(!p)return false
 const pad=Math.min(.56,40*p.distanceTo(C.position)*Math.tan(pi*C.fov/360)/innerHeight)
 const starHit=ray.ray.distanceSqToPoint(new V(41.178,4.14,-11.863))<(.42+pad)**2
 if(!starHit&&(Math.abs(p.x-c.x)>.79+pad||p.y<.71-pad||p.y>3.81+pad))return false
 if(near14())enter14();else visit13(26)
 return true
}
function leaveHome14(failed=false){
 const h=home14State,m=mail12
 clearTimeout(h.timer);h.timer=0
 if(h.frame){h.frame.remove();h.frame=null}
 if(h.wasMusic&&audio?.state==='suspended')audio.resume().catch(()=>{})
 h.wasMusic=false
 h.opened=false
 document.getElementById('waitHome14')?.remove()
 document.getElementById('sceneUI').inert=false
 document.body.classList.remove('pass12','flight12','inside14')
 stop();endTrip();Object.assign(player,porch14);lastYaw=player.yaw;tick=performance.now()
 active=26;m.motion=null;m.last='';walkZoom=1;dirty=true;ui13()
 if(failed)hint.textContent='Не удалось открыть квартиру. Попробуй войти ещё раз.'
 veil12.style.background=''
 veil12.style.opacity='0'
 if(!still&&!failed&&veil12.animate)veil12.animate([{opacity:1},{opacity:0}],{duration:540})
 canvas.focus({preventScroll:true})
}
function loadHome14(free=travel16.free){
 const h=home14State
 if(h.frame||!unlocked14())return
 h.wasMusic=audio?.state==='running'
 if(h.wasMusic)audio.suspend().catch(()=>{})
 const f=h.frame=document.createElement('iframe')
 f.id='home14';f.title='Глава IV · Тихая ночь';f.setAttribute('sandbox','allow-scripts');f.setAttribute('allow','fullscreen')
 const msg=document.createElement('div')
 msg.id='waitHome14'
 msg.innerHTML='<small>ЁЛОЧНЫЕ ИСТОРИИ  ·  ГЛАВА IV</small><strong>Дом с ёлкой</strong><span>Заходим в дом…</span><button type="button">На поляну</button>'
 msg.querySelector('button').onclick=()=>leaveHome14()
 document.getElementById('sceneUI').inert=true
 document.body.appendChild(msg)
 document.body.classList.add('inside14')
 h.timer=setTimeout(()=>{if(h.frame===f&&!h.opened)leaveHome14(true)},45000)
 delivery.library14().then(engine=>{
  if(h.frame!==f)return
  f.srcdoc=apartment14.replace('%THREE%',()=>'window.prior15='+travel16.won+';window.free16='+!!(travel16.won&&free)+';\n'+engine)
  document.body.appendChild(f)
 }).catch(()=>{if(h.frame===f)leaveHome14(true)})
}
window.addEventListener('message',e=>{
 const h=home14State,f=h.frame
 if(!f||!e.source||e.source!==f.contentWindow)return
 if(e.data==='home15:won'){
  travel16.won=true
  try{localStorage.setItem('winter-quiet-v1','1')}catch{}
  badge9();return
 }
 if(travel16.won&&e.data==='home16:restart'){
  leaveHome14();reset16();replay9();go(0);refreshActions8();return
 }
 if(travel16.won&&typeof e.data==='string'&&/^home16:roam:[012]$/.test(e.data)){
  leaveHome14();jump16(Number(e.data.slice(-1)));return
 }
 if(e.data==='home14:exit'||e.data==='home14:error'){leaveHome14(e.data==='home14:error');return}
 if(e.data==='home14:ready'&&!h.opened){
  clearTimeout(h.timer);h.opened=true
  f.style.opacity='1';f.style.pointerEvents='auto';f.focus()
  document.getElementById('waitHome14')?.remove();veil12.style.opacity='0'
 }
})


function field16(m){
  if(!m.field){
   m.field=glade12(S);m.field.position.set(40,0,0);create13(m.field);home14State.door=makeDoor14(m.field)
   m.returnGate=gateway12(m.field,true)
   m.returnGate.position.set(0,.01,5.8);m.returnGate.rotation.y=pi
  }
}

document.getElementById('sceneUI').insertAdjacentHTML('beforeend',`
<style>
body.walk.victory16 header #title1{width:fit-content;max-width:calc(100% - 315px)}
@media(max-width:680px){
 body.walk.victory16 header #title1{max-width:calc(100% - 174px)}
 body.walk.victory16 header #sub{display:inline-block;max-width:calc(100% - 174px);text-wrap:balance;letter-spacing:.6px}
}
#places16{box-sizing:border-box;width:min(410px,94vw);max-height:92vh;max-height:92dvh;overflow:auto;overscroll-behavior:contain;color:#fff4da;background:radial-gradient(ellipse at 50% 0,#245253,#0c3130 63%,#092727);border:1px solid #e8c788;border-radius:22px;padding:6px;box-shadow:0 24px 96px #0007}
#places16::backdrop{background:#031011af;backdrop-filter:blur(5px)}
#places16 section{padding:21px 18px 15px;border:1px solid #ddbd7759;border-radius:16px}
#places16 small{font:600 10px/1.3 Arial,sans-serif;letter-spacing:2px;color:#edce8f;text-transform:uppercase}
#places16 h2{color:#ffedc4;font:normal 30px/1.12 Georgia,serif;margin:7px 0 18px}
#places16 button{min-width:0;margin:0;padding:0;min-height:44px;background:transparent;color:#ffe9bc;font:15px Arial,sans-serif;border:1px solid #dcb77169;border-radius:15px;display:flex;align-items:center;justify-content:center;gap:7px;line-height:1.15;transition:background .18s}
#places16 button:focus-visible{outline:2px solid #fff;outline-offset:1px}
#places16 .exit16{border:0;position:absolute;top:8px;right:9px;width:44px;font:26px Georgia,serif}
#places16 .grid16{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
#places16 [data-place]{flex-direction:column;position:relative;background:#021e224f;min-height:98px;padding:10px 3px}
#places16 svg{height:36px;width:40px;color:#f5ce83;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
#places16 button[aria-current]{background:#295750;border-color:#efcf89;color:#fff3cf}
#places16 button[aria-current]:after{content:'✦';position:absolute;right:9px;top:6px;color:#ffda8b;font-size:15px}
#places16 .options16{display:flex;gap:8px;margin-top:12px}
#places16 .options16 button{flex:1;border-radius:30px}
#places16 .options16 svg{width:16px;height:16px;color:inherit}
#places16 .options16 button:last-child,#places16 button:hover,#places16 button:active{background:#ffdfaa;color:#302217}
#places16 button:hover svg,#places16 button:hover:after{color:inherit}
@media(max-height:460px){
 #places16 section{padding:10px 14px}
 #places16 small{display:none}
 #places16 h2{font-size:23px;margin:3px 0 11px}
 #places16 [data-place]{min-height:58px;flex-direction:row;padding:5px}
 #places16 svg{width:27px;height:27px}
 #places16 .options16{margin-top:8px}
}
@media(max-width:370px){
 #places16 button{font-size:13px}
 #places16 section{padding-inline:10px}
 #places16 .grid16{gap:7px}
}
</style>
<dialog id="places16" aria-labelledby="heading16">
<section><button type="button" class="exit16" aria-label="Закрыть">×</button>
<small>Ёлочные истории</small><h2 id="heading16">Куда пойдём?</h2>
<div class="grid16">
<button data-place="0"><svg viewBox="0 0 40 36" aria-hidden="true"><path d="M20 2l1.5 3.5L25 6l-2.7 2.7L23 12l-3-1.6-3 1.6.7-3.3L15 6l3.5-.5zM15 12l-5 7h4l-7 9h26l-7-9h4l-5-7M17 28v5h6v-5M8 6v5m-2.5-2.5h5m21.5 2v5M29.5 13h5M13 21q7 4 14-1"/></svg>Мастерская</button>
<button data-place="1"><svg viewBox="0 0 40 36" aria-hidden="true"><path d="M5 10h30v20H5zM5 10l15 12 15-12M6 29l10-10m18 10L24 19M13 5l2 1m5-4v3m7 0-2 1"/></svg>Полярная почта</button>
<button data-place="2"><svg viewBox="0 0 40 36" aria-hidden="true"><path d="M8 15c-5-1-5-8-4-10m4 10c6 0 6-7 5-11M8 15l6 5m18-5c5-1 5-8 4-10m-4 10c-6 0-6-7-5-11m5 11-6 5M8 14V8m24 6V8M14 20l-7-1q2 6 8 5m11-4 7-1q-2 6-8 5M14 20q6-5 12 0l-2 9q-4 6-8 0zM17.5 23v.5m5-.5v.5M19 28h2"/></svg>Поляна</button>
<button data-place="3"><svg viewBox="0 0 40 36" aria-hidden="true"><path d="M3 19 20 4l17 15M8 18v13h24V18M16 31V21h8v10m4-21V6h4v8M17 15h6m-3-3v6"/></svg>Квартира</button>
</div>
<div class="options16"><button id="diary16">Дневник</button><button id="final16"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 3l9 5-9 5Z" fill="currentColor"/></svg>Финал</button></div>
</section></dialog>`)
const map16=document.getElementById('places16')
function places16(){
 if(!travel16.won||mail12.motion||mail12.cross||door10.opening||lock10.open||journal9.open||map16.open||held>=0||fuel8||id>=0)return
 stop();endTrip()
 const here=mail12.out?2:inPost12()?1:0
 for(const el of map16.querySelectorAll('[data-place]')){
  if(+el.dataset.place===here)el.setAttribute('aria-current','location')
  else el.removeAttribute('aria-current')
 }
 map16.showModal();map16.scrollTop=0
 map16.querySelector('[aria-current]').focus({preventScroll:true})
}
map16.onkeydown=e=>e.stopPropagation()
map16.onclose=()=>{dirty=true;tick=performance.now()}
map16.onclick=e=>{
 const b=e.target.closest('button')
 if(!b&&e.target!==map16)return
 map16.close()
 if(!b)return
 if(b.id==='diary16')openJournal9()
 else if(b.id==='final16')jump16(4)
 else if(b.hasAttribute('data-place'))jump16(+b.dataset.place)
}
function jump16(place){
 if(!travel16.won||home14State.frame||!Number.isInteger(place)||place<0||place>4)return
 if(reading7)finishReading7()
 const m=mail12
 // Standalone winners can tour the whole story without overwriting a partial campaign.
 if(!door10.open||!m.visited||m.sent!==3||score13()!==2){
  travel16.preview=true
  quest8.bits=15;settle10(true)
  Object.assign(m,{sent:3,visited:true,packed:[3,2,4,0,1,5],lift:false,shut:false,carry:-1})
  Object.assign(snow13,{items:[true,true],slots:[1,2],lamp:0})
 }
 travel16.free=place!==4
 stop();endTrip()
 m.out=place>=2;m.motion=m.cross=null;m.last=''
 snow13.hand=-1;snow13.choice=0
 if(m.out){
  if(!m.stage)m.stage=mailroom12()
  field16(m);zones[15]=entry13()
 }
 if(m.field)m.field.visible=m.out
 document.body.classList.toggle('outdoor13',m.out)
 go([0,10,15,26,26][place]);lastYaw=player.yaw
 room.visible=!m.out
 actionId8='jump16';refreshActions8()
 if(place>=3)loadHome14(travel16.free)
}

// Keep each shortcut directly tappable. On wide screens the existing text labels remain unchanged.
const paths17=[
'M3 11 12 3l9 8M5 10v11h14V10M10 21v-7h4v7',
'M9 13 18 2a2.1 2.1 0 0 1 3 3L11 16ZM9 13c-6-2-3 5-7 7 6 2 10 0 9-4M14 8l2 2',
'M12 2 6 10h3l-5 5h4l-5 5h18l-5-5h4l-5-5h3ZM12 20v2',
'M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8c0-5-5-7-6-4s3 4 6 4c0-5 5-7 6-4s-3 4-6 4',
'M5 7h14l2 14H3ZM9 10V6a3 3 0 0 1 6 0v4',
'M3 21h18M4 20V8h16v12M2 4h20v4H2ZM12 20c-5 0-5-4-3-7l2 2 2-5c4 5 4 10-1 10Z',
'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
'M12 6C9 4 6 4 2 4v15c4 0 7 0 10 2 3-2 6-2 10-2V4c-4 0-7 0-10 2Zm0 0v15',
'M4 3h16v17H4zM12 3v17M4 10h16M2 21h20',
'M9 17c0-4-4-4-4-9a7 6.4 0 0 1 14 0c0 5-4 5-4 9ZM10 21h4M12 17v-6m-2-2 2 2 2-2',
'M4 21V4h15v17M4 4l10-2v20l-10-1ZM10 12h.2M2 21h20'
]
const names17=['Вход','Мастер','Ёлка','Игрушки','Пакеты','Камин','Обзор','Книги','Окно','Свет','Тайная комната']
const phone17=matchMedia('(orientation:portrait) and (max-width:850px)')
const html17=document.documentElement,foot17=document.querySelector('#sceneUI footer')
function clearNav17(){
 nav.textContent=''
 nav.classList.remove('atlas17')
 document.body.classList.remove('atlas17')
}
function shortcuts17(){
 document.body.classList.add('atlas17')
 nav.classList.add('atlas17')
 Array.from(nav.children).forEach((b,j)=>{
  b.setAttribute('aria-label',labels[j])
  b.innerHTML='<span class="long17">'+labels[j]+'</span><svg class="key17" aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths17[j]+'"/></svg><span class="key17">'+names17[j]+'</span>'
 })
 if(!walking&&matchMedia('(pointer:coarse)').matches)hint.textContent='Вращай комнату пальцем. Коснись игрушки, чтобы рассмотреть её.'
}
function footSize17(){
 const h=Math.round(foot17.getBoundingClientRect().height-parseFloat(getComputedStyle(foot17).paddingTop))
 if(h>0&&h+'px'!==html17.style.getPropertyValue('--base17'))html17.style.setProperty('--base17',h+'px')
}
if(window.ResizeObserver){
 const sizes17=new ResizeObserver(footSize17)
 sizes17.observe(foot17)
}else new MutationObserver(footSize17).observe(foot17,{childList:true,subtree:true})
for(const [i,b] of [...document.querySelectorAll('#sceneUI aside button')].entries()){
 b.setAttribute('aria-label',['Приблизить','Отдалить','Исходный вид'][i])
}
function angle17(a){
 if(!walking)return 42
 const normal=a<.83?(active===10||mail12.out&&(active===19||active===15)?90:active===11?84:active===5&&!fuel8?87:78):65
 const f=phone17.matches?Math.max(normal,360/pi*Math.atan(.424/a),active===3?360/pi*Math.atan(.465/a):0):normal
 return clamp(f/walkZoom,24,phone17.matches?98:90)
}
function layouts17(){
 const a=innerWidth/innerHeight
 const at=(i,target)=>{
  const was=zones[i]
  const anchored=was&&active===i&&walking&&!viewing&&!destination&&!mail12.motion&&!mail12.cross&&!fuel8&&!door10.opening&&Math.hypot(was.x-player.x,was.z-player.z)<.04
  if(anchored){
   // Track a stop's new framing, but preserve any manual change to the viewing direction.
   player.x=target.x;player.z=target.z;player.yaw+=delta(was.yaw,target.yaw)
   player.pitch=clamp(player.pitch+target.pitch-was.pitch,-1.47,1.37)
   lastYaw=player.yaw
  }
  if(destination===was&&was&&walking){
   const path=plan(target)
   if(path.length){destination=target;route=path}
  }
  zones[i]=target
 }
 baseBooks10.x=innerWidth<700?-4.51:-3.86
 if(!door10.open&&!door10.opening)at(7,{...baseBooks10})
 at(5,{...zones[5],yaw:a<.83?-.368:-.265})
 at(3,{x:3.52,z:4.81,yaw:-.45,pitch:-Math.atan2(1.33+lift17(),2.37)})
 at(4,{...zones[4],z:phone17.matches?clamp(8.05-2.37/a,2.69,5.11):5.11,pitch:phone17.matches?-.16:-.205})
 at(11,{...zones[11],z:a<.68?3.72:3.26})
 at(15,entry13())
 at(19,wide13())
}
let lastSize17='',lastDir17=innerWidth>innerHeight
function relayout17(){
 if(!innerHeight||!innerWidth)return
 const dir=innerWidth>innerHeight,key=innerWidth+'x'+innerHeight+'@'+devicePixelRatio
 if(lastSize17!==key){
  if(dir!==lastDir17){
   endStroke11()
   drag=null;joyId=null;stick=[0,0];knob.style.transform='';vx=vz=0;keys.clear()
   if(typeof pageFocus17==='function')pageFocus17(0)
  }
  lastDir17=dir;lastSize17=key
  layouts17();resizeViewport()
 }
 footSize17();frameArt11();dirty=true
}
let timer17=0
function schedule17(){
 cancelAnimationFrame(timer17);timer17=requestAnimationFrame(relayout17)
}
window.visualViewport?.addEventListener('resize',schedule17,{passive:true})
addEventListener('orientationchange',schedule17,{passive:true})
addEventListener('pageshow',schedule17)


// A top-down angle makes the three rows individually tappable on a tall screen.
function lift17(){
 return phone17.matches?2.45*ease7((.92-innerWidth/innerHeight)/.36):0
}
function table17(){
 if(!phone17.matches||player.x<1.6||mail12.out)return 0
 return lift17()*ease7(1-Math.hypot(player.x-3.52,player.z-4.81)/1.55)*ease7((-player.pitch-.47)/.48)
}

const apartment14="<!doctype html>\n<html lang=\"ru\"><head>\n<meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover\">\n<meta name=\"theme-color\" content=\"#201e21\">\n<title>Тихая ночь · Ёлочные истории</title>\n<style>\n:root{color-scheme:dark;--glass:rgba(28,25,28,.76);--text:#fffaf0;--gold:#ffda99;--top:max(20px,env(safe-area-inset-top));--edge:max(22px,env(safe-area-inset-left));--bottom:max(22px,env(safe-area-inset-bottom))}\n*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}\nhtml,body{background:#211e20;margin:0;width:100%;height:100%;overflow:hidden;touch-action:none;overscroll-behavior:none;color:var(--text);font:500 14px/1.26 system-ui,\"Segoe UI\",sans-serif;user-select:none;-webkit-user-select:none}\n#walk{width:100%;height:100%;position:fixed;inset:0;cursor:grab}#walk:active{cursor:grabbing}\nsvg{display:block;width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round;flex-shrink:0}\nbutton{color:inherit;cursor:pointer;background:none;font:inherit;border:0;padding:0;display:flex;align-items:center;justify-content:center;gap:8px;min-height:44px;white-space:nowrap;transition:background .16s,transform .16s,color .16s;appearance:none}\nbutton:focus-visible{outline:2px solid #ffc96e;outline-offset:3px}\nbutton:active{transform:scale(.958)}\n[hidden]{display:none!important}\n.glass{background:var(--glass);box-shadow:0 4px 18px #13101726,inset 0 0 0 1px #fff3;border-radius:28px;backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px)}\n.pill{padding:0 17px;font-size:14px;font-weight:600}\n.pill svg{color:var(--gold)}\n#tools{display:flex;position:fixed;right:max(22px,env(safe-area-inset-right));top:var(--top);gap:8px}\n.round{width:44px;height:44px}\n#where{position:fixed;left:var(--edge);top:var(--top);padding:0 14px}\n#where svg:nth-of-type(2){width:14px;color:#fffc}\n#run{color:#2c2521;background:#fff3dd;box-shadow:0 2px 19px #19131428;border-radius:30px}\n#run svg{fill:currentColor;width:16px;stroke:none;color:inherit}\n#run.running{background:#332c29e8;color:var(--gold)}\n#nav{position:fixed;left:50%;bottom:var(--bottom);transform:translateX(-50%);display:flex;padding:5px;border-radius:32px;max-width:calc(100vw - 24px)}\n#nav button{height:44px;gap:7px;min-height:42px;padding:0 clamp(11px,1.08vw,21px);font-size:14px;border-radius:32px}\n#nav button svg{color:#ffe2ae}\n#nav .active{color:#332a23;background:#fff2dc}\n#nav .active svg{color:inherit}\n#nav .moving{background:#fff3;box-shadow:inset 0 0 0 1px #ffdc9999;color:var(--gold)}\n#stick{width:108px;height:108px;position:fixed;left:calc(var(--edge) + 10px);bottom:calc(var(--bottom) + 4px);border:1px solid #fff9;border-radius:50%;background:#1513143d;box-shadow:0 3px 25px #1a161522;touch-action:none;cursor:move}\n#stick svg{position:absolute;width:100%;height:100%;stroke-width:1.9;inset:0}\n#cap{position:absolute;inset:31px;background:linear-gradient(125deg,#fff8ebf5,#eee4d2d6);border-radius:100%;box-shadow:0 2px 11px #241c1742;border:1px solid #fff9}\n#shutter{position:fixed;top:calc(var(--top) + 56px);right:max(22px,env(safe-area-inset-right));color:#fff7e6}\n#hint{position:fixed;bottom:calc(var(--bottom) + 69px);left:50%;transform:translateX(-50%);display:flex;gap:8px;align-items:center;justify-content:center;padding:10px 17px;font-size:13px;width:max-content;max-width:calc(100vw - 26px);pointer-events:none;transition:opacity .4s;text-align:center}\n#hint svg{color:var(--gold)}\n#pin{position:fixed;left:0;top:0;width:32px;height:32px;border:2px solid white;box-shadow:0 2px 8px #0004,inset 0 2px 8px #0004;border-radius:50%;pointer-events:none}\n#hide{position:fixed;bottom:calc(var(--bottom) + 4px);right:max(22px,env(safe-area-inset-right))}\n.clean #hud{display:none}.clean #hide{opacity:.42}.clean #hide:hover{opacity:1}\n@media (hover:hover){button.glass:hover,#nav button:not(.active):hover{background-color:#463c38e8}#run:hover{background:#ffdeaa;color:#362a1e}}\ndialog{background:#292728fa;border-radius:25px;border:1px solid #fff2;padding:22px;color:var(--text);width:min(410px,94vw);max-height:93dvh;overscroll-behavior:contain;touch-action:pan-y;box-shadow:0 10px 60px #0e090948}\ndialog::backdrop{background:#18131979;backdrop-filter:blur(6px)}\nh2{font-size:21px;font-weight:600;letter-spacing:-.4px;margin:0}\nheader{display:flex;align-items:center;justify-content:space-between}\nheader button{background:#fff1;border-radius:50%;min-height:36px;width:36px}\ndialog p{margin:8px 0 13px;color:#e3dcd4;line-height:1.5;font-size:14px}\n#map{display:block;width:100%;height:auto;max-height:62dvh;stroke-width:1.3}\n#map .zone{fill:#494444;stroke:#ead9c5;stroke-width:2}\n#map .outline{stroke:#baafa4;fill:#625b57}\n#map .mats{fill:#594f4b;stroke:none}\n#map .mark{cursor:pointer;outline:none}\n#map rect.tag{stroke:#fff2;fill:#282625}\n#map .mark:hover rect.tag,#map .mark:focus rect.tag{stroke:var(--gold);fill:#705437}\n#map text{stroke:none;fill:#ffeed3;font-size:13px;text-anchor:middle;font-weight:600}\n#map .me{pointer-events:none}\ndl{margin:10px 0 0}dl div{padding:13px 0;border-top:1px solid #fff2;display:grid;grid-template-columns:115px 1fr;gap:12px;line-height:1.42}dt{font-weight:600;color:var(--gold)}dd{margin:0}dl div:last-child{padding-bottom:0}\n#intro{position:fixed;inset:0;z-index:6;background:radial-gradient(ellipse at 50% 70%,#3b3432,#1c1c22);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;transition:opacity .5s;pointer-events:none}\n#intro svg{width:45px;height:45px;color:#ffdfa9;stroke-width:1.2}\n#intro h1{font-size:26px;margin:14px 0 6px;font-weight:500;letter-spacing:-.8px}\n#msg{color:#e2d7ca;max-width:330px;font-size:14px}\n#intro i{width:110px;display:block;margin:23px 0;height:2px;background:#ffffff25;overflow:hidden;border-radius:3px}\n#intro i:before{content:'';display:block;background:var(--gold);width:45px;height:100%;animation:waiting 1.5s ease-in-out infinite alternate}\n@keyframes waiting{from{transform:translateX(-8px)}to{transform:translateX(72px)}}\n@media(max-width:1030px){#stick{bottom:calc(var(--bottom) + 72px);left:var(--edge)}#hint{bottom:calc(var(--bottom) + 83px);max-width:calc(100vw - 292px)}#hide{bottom:calc(var(--bottom) + 77px)}}\n@media(max-width:740px),(max-height:510px){\n:root{--top:max(11px,env(safe-area-inset-top));--bottom:max(11px,env(safe-area-inset-bottom));--edge:max(11px,env(safe-area-inset-left))}\n#tools,#hide,#shutter{right:max(11px,env(safe-area-inset-right))}#tools{gap:5px}\n#where,.pill{min-height:40px;padding:0 12px;font-size:13px;gap:6px}.round{min-height:40px;height:40px;width:40px}\n#nav{max-width:96vw;padding:4px;width:min(486px,96vw);border-radius:24px}\n#nav button{flex:1;padding:2px 0 3px;flex-direction:column;gap:2px;height:49px;min-height:49px;font-size:clamp(10px,2.7vw,12px);border-radius:20px}\n#nav button svg{height:21px;width:21px}\n#stick{width:93px;height:93px;left:calc(var(--edge) + 4px);bottom:calc(var(--bottom) + 73px)}#cap{inset:26px}\n#hint{font-size:12px;max-width:calc(100vw - 198px);padding:9px 13px;bottom:calc(var(--bottom) + 85px);left:55%}#hint svg{display:none}\n#hide{bottom:calc(var(--bottom) + 74px)}#shutter{top:calc(var(--top) + 49px)}\n}\n@media(max-width:445px){#where svg:nth-of-type(2){display:none}#where svg{width:18px}#tools .round,#hide{width:37px;min-height:37px;height:37px}#run,#where{font-size:12px;min-height:37px;padding:0 10px}#run svg{width:12px}#tools{gap:4px}#hint{max-width:calc(100vw - 179px)}}\n@media(max-width:359px){#run span{display:none}#run{width:38px}#where{padding:0 8px}}\n@media(max-height:510px) and (min-width:685px){#stick{bottom:var(--bottom)}#hide{bottom:calc(var(--bottom) + 6px)}#hint{bottom:calc(var(--bottom) + 68px)}}\n@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}\n#leave14{position:fixed;left:var(--edge);top:calc(var(--top) + 56px)}\n@media(max-width:740px),(max-height:510px){#leave14{top:calc(var(--top) + 49px)}}\n@media(max-width:370px){#leave14,#shutter{font-size:11px;padding:0 10px;gap:4px}#leave14 svg,#shutter svg{width:16px}}\nbody{--glass:rgba(15,24,44,.81);--gold:#ffdf9a;--ruby:#752342;--rim:#fff4d940}\nbody[data-state=story] #hud,body[data-state=story] #hide,body[data-state=busy] #hud,body[data-state=busy] #hide{visibility:hidden}\nbody[data-state=play] #run, body[data-state=play] #hint,body[data-state=play] #hide,body[data-state=story] #quiet15,body[data-state=busy] #quiet15{display:none!important}\n#shade15,#iris15,#red15{position:fixed;inset:0;pointer-events:none}\n#shade15{background:linear-gradient(90deg,rgba(6,14,30,.72),rgba(8,19,37,.02) 80%)}\n#red15{box-shadow:inset 0 0 12vmin 3vmin #e349424f;opacity:0}\n#iris15{background:#0b1425;opacity:0}\n#story15{z-index:3;position:fixed;left:clamp(30px,7vw,128px);top:50%;transform:translateY(-50%);padding:30px 32px;width:min(404px,90vw);border:1px solid #ffe6bc60;border-radius:26px;box-shadow:0 12px 60px #050b1b62;background:linear-gradient(138deg,#192945f5,#0e1831f7);color:#fffbef;touch-action:pan-y;max-height:94dvh;overflow-y:auto;backdrop-filter:blur(19px)}\n#story15 .sigil{border-radius:20px;display:grid;place-items:center;width:54px;height:54px;color:#ffe1a3;background:radial-gradient(ellipse at 70% 20%,#fff5bc24,#fff2cd07),#2c3950;box-shadow:inset 0 0 0 1px #ffdb9a52;margin-bottom:20px}\n.sigil svg{width:32px;height:32px;stroke-width:1.35}\n#story15 small,#task15 small{color:#ffdc99;letter-spacing:2.1px;font-size:10px;font-weight:650}\n#story15 h1{font:normal clamp(30px,3.8vw,42px)/1.07 Georgia,serif;letter-spacing:-.7px;margin:9px 0 15px}\n#story15 p{font-size:15px;line-height:1.52;color:#fffbf2;margin:0}\n#story15 #rule15{margin:17px 0 23px;font-size:13px;font-weight:450;line-height:1.48;color:#e3e7f4;padding:15px 0 0;border-top:1px solid #fff2;display:flex;align-items:flex-start;gap:12px}\n#rule15 svg,#tracker15 svg{color:var(--gold)}\n.options15,#actions15{display:flex;gap:9px}\n.options15 button,#action15{font-size:14px;font-weight:650;padding:0 17px;min-height:46px;border-radius:25px}\n#begin15,#action15,#quiet15{background:linear-gradient(#ffebbf,#ffd382);color:#282338;box-shadow:0 5px 25px #0e112433,inset 0 0 0 1px #fff7}\n#begin15{flex:1}\n#begin15:hover,#action15:hover,#quiet15:hover{filter:brightness(1.05)}\n#explore15{background:#fff1;border:1px solid #fff3}\n#explore15:hover{background:#fff2}\n#quiet15{position:fixed;bottom:calc(var(--bottom) + 60px);right:max(22px,env(safe-area-inset-right))}\n#quiet15 svg,#action15 svg{color:inherit}\n#tracker15{display:flex;align-items:center;gap:13px;position:fixed;top:var(--top);left:50%;transform:translateX(-50%);padding:9px 19px;min-height:54px;border-radius:22px}\n#tracker15 svg{width:24px;height:24px}\n#task15{display:flex;flex-direction:column;gap:2px;white-space:nowrap}#task15 small{font-size:9px;letter-spacing:1.65px}\n#task15 b{font-size:14px;font-weight:600}\n#meter15{display:flex;flex-direction:column;gap:5px;border-left:1px solid #fffc;width:95px;flex-shrink:0;align-items:stretch;text-align:center;padding-left:13px;border-color:#fff3}\n#noise15{font:600 12px system-ui;letter-spacing:.3px}\n#meter15 div{display:flex;gap:4px}#meter15 i{background:#eef1ff3d;height:6px;flex:1;border-radius:4px}\n#meter15 .lit{background:#ffde92;box-shadow:0 0 8px #f39839aa}\n#meter15.danger .lit{background:#ff9279}#meter15.danger span{color:#ffac98}\n#actions15,#alert15{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(var(--bottom) + 69px);align-items:center;justify-content:center}\n#action15{min-height:46px;padding:0 22px}\n#action15.urgent{background:linear-gradient(#fff0cc,#ffbc76);box-shadow:0 0 0 4px #ffcd7644,0 0 20px #ec812055}\n#alert15{top:calc(var(--top) + 69px);bottom:auto;font-size:14px;font-weight:600;color:#f9f7fe;background:#1a293eea;line-height:1.35;text-align:center;padding:11px 18px;border-radius:22px;max-width:90vw;width:max-content;pointer-events:none}\n#alert15.loud{background:#7c2d38f4}\n#sound15{order:-1}\n#nav .active{background:#ffedc8}\n#nav button:hover{color:#ffedcc}#nav button.active:hover{color:#282538}\nbody[data-state=busy] #mission15{visibility:hidden}\nbody[data-state=play] #shutter{right:var(--edge)}\n#where,#tools,#stick,#nav,#hide,#leave14,#shutter{z-index:1}\n#mission15{position:fixed;inset:0;z-index:2;pointer-events:none}\n#actions15{pointer-events:auto}\n#manual{background:#142139fa}\n@media(min-width:741px) and (max-width:1030px){#actions15{bottom:calc(var(--bottom) + 76px)}#quiet15{bottom:calc(var(--bottom) + 132px)}}\n@media(max-width:740px){\n #tracker15{top:calc(var(--top) + 94px);padding:8px 14px;gap:10px;justify-content:center;max-width:96vw;min-height:49px}\n #tracker15 svg{width:20px;height:20px}#task15 b{font-size:13px}#task15 small{font-size:9px}\n #meter15{width:82px;padding-left:11px}\n #actions15,#alert15{left:60%;max-width:calc(100vw - 120px)}\n #alert15{left:50%;top:calc(var(--top) + 152px);max-width:94vw;font-size:13px}\n #actions15{bottom:calc(var(--bottom) + 88px);gap:6px}\n #action15{font-size:13px;padding:0 13px;min-height:43px;gap:5px}\n #quiet15{right:13px;bottom:calc(var(--bottom) + 123px);min-height:37px;padding:0 12px;font-size:12px}\n #tools #full{display:none}\n}\n@media(max-width:600px) and (min-height:511px){\n #story15{left:50%;top:auto;bottom:max(20px,env(safe-area-inset-bottom));transform:translateX(-50%);width:min(410px,94vw);padding:24px 23px}\n #story15 .sigil{display:none}\n #story15 h1{font-size:33px;margin-bottom:12px}\n #story15 p{font-size:14px}#story15 #rule15{margin:12px 0 19px;padding-top:12px}\n .options15 button{font-size:13px;padding:0 12px}\n #shade15{background:linear-gradient(0deg,#060e1eee,transparent 90%)}\n}\n@media(max-height:510px){\n #story15{padding:16px 21px;width:min(445px,94vw);left:3vw}\n #story15 .sigil{display:none}\n #story15 #rule15{margin:8px 0 13px;padding-top:10px}\n #story15 p{font-size:13px}\n #story15 h1{font-size:27px;margin:6px 0 9px}\n #story15 .options15 button{min-height:38px}\n #tracker15{top:var(--top);gap:9px;padding:6px 12px;min-height:43px}\n #tracker15 svg,#task15 small{display:none}#task15 b{font-size:13px}\n #meter15{width:76px;padding-left:8px}\n #alert15{top:calc(var(--top) + 52px);max-width:46vw;font-size:12px;padding:7px 12px}\n #actions15{bottom:calc(var(--bottom) + 60px);left:50%}#action15{min-height:39px}\n #quiet15{bottom:calc(var(--bottom) + 55px)}#stick{width:81px;height:81px;bottom:var(--bottom)}#cap{inset:22px}\n #nav{max-width:calc(100vw - 200px)}#nav button{font-size:10px;padding:0 6px}\n #hide{bottom:var(--bottom)}\n}\n@media(max-width:365px){#action15 svg,#tracker15 svg{display:none}#task15 b{font-size:12px}#action15{padding:0 10px;font-size:12px}#story15{padding:18px}#explore15{padding:0 7px}.options15{gap:6px}.options15 button{font-size:12px;padding:0 10px}#begin15 svg{display:none}}\n@media(max-height:510px) and (max-width:621px){#where #region,#sound15,#full{display:none}#tracker15{max-width:52vw}#nav{max-width:calc(100vw - 142px)}#nav button{padding:0 2px}#actions15{left:54%}}\n@media(max-height:510px) and (min-width:741px) and (max-width:980px){#nav button{padding:0 10px;font-size:12px}}\n#title16,#cinema16,#curtain16,#sparkles16{position:fixed;inset:0;width:100%;height:100%}\n#title16,#cinema16{z-index:5}\n#cinema16{pointer-events:none}\n#bar16{position:absolute;display:flex;align-items:center;gap:7px;top:var(--top);right:var(--edge);pointer-events:auto}\n#bar16 button{opacity:.86;min-height:39px;font-size:13px;border:1px solid #fff2}\n#bar16 .round{width:39px}\n#bar16 button:hover,#bar16 button:focus-visible{opacity:1;background:#1a293f}\n#bar16 svg{width:17px;height:17px}\n#progress16{position:absolute;bottom:0;left:0;right:0;height:3px;background:#0115313b}\n#progress16 i{display:block;width:100%;height:100%;background:#ffdf91;transform-origin:left center}\nbody[data-state=busy] #walk{cursor:default}\n#title16{background:linear-gradient(90deg,transparent 28%,#06152d36 42%,#041529dc 66%,#08172cf7 100%);display:flex;align-items:center;justify-content:flex-end;animation:open16 .88s ease-out both}\n#letter16{position:relative;width:52%;display:flex;flex-direction:column;align-items:center;color:#fff4d7;text-align:center;padding:0 12px;animation:up16 .9s .22s cubic-bezier(.15,.55,.12,1) both}\n.orn16{width:min(224px,46vw);display:flex;align-items:center;justify-content:center;gap:12px}\n.orn16 i{flex:1;height:1px;background:linear-gradient(90deg,transparent,#ffdf96)}\n.orn16 i:last-child{transform:scaleX(-1)}\n.orn16 svg{width:clamp(29px,6.1vh,62px);height:auto;color:#ffdd93;filter:drop-shadow(0 0 8px #fbc86a88)}\n#greeting16{margin:2.4vh 0 2.4vh;font:normal min(7.26vw,12.7vh,117px)/.93 Georgia,'Times New Roman',serif;color:#fff7d9;text-shadow:0 2px 3px #47322e3a,0 1px 35px #ffcc663b;outline:none;letter-spacing:-.043em}\n#greeting16 em{font-size:1.15em;color:#ffdb8d;padding-right:.09em}\n#credit16{color:#ffdc95;font:600 clamp(9px,1.42vh,12px)/1.3 system-ui;letter-spacing:.31em;padding-left:.31em;margin:2.1vh 0 4.65vh}\n#endButtons16{width:min(322px,100%);display:grid;gap:clamp(7px,1.5vh,14px)}\n#endButtons16 button,#restart16 button,#placesInside16 button{border:1px solid #ffedc35c;background:#182d49a1;color:#fff4d7;border-radius:33px;min-height:clamp(44px,6.8vh,56px);padding:0 12px;font-size:15px;font-weight:600;gap:10px;transition:filter .15s,background .2s,transform .15s}\n#endButtons16 svg{width:19px;height:19px}\n#endButtons16 button:hover,#restart16 button:hover,#placesInside16 button:hover{background:#34516e;filter:brightness(1.09)}\n#endButtons16 #again16,#restart16 #confirm16{color:#222744;background:linear-gradient(#ffebbf,#ffd382);box-shadow:0 8px 36px #0719372a,inset 0 0 0 1px #fff5}\n#endButtons16 #replay16,#story15 #watch16{border:0;background:none;color:#f9ddad;font-size:13px;font-weight:500;min-height:37px}\n#endButtons16 #replay16 svg,#watch16 svg{width:14px;height:14px}\n#story15 #watch16{margin:13px auto -6px}\n#watch16:hover,#replay16:hover{text-decoration:underline;text-underline-offset:4px}\n#stage16{margin:auto;padding:6px;max-height:92dvh;overflow-y:auto;touch-action:pan-y;color:#fff2d6;width:min(410px,94vw);background:radial-gradient(ellipse at 30% 0,#223751,#0a1a33);border:1px solid #ffdb9a99;border-radius:24px;box-shadow:0 20px 120px #071427aa}\n#stage16::backdrop{background:#061127bf;backdrop-filter:blur(6px)}\n.inner16{border-radius:18px;border:1px solid #ffdb9a3b;padding:24px 20px}\n.inner16 small{color:#ffde9e;font:600 10px system-ui;letter-spacing:2px}\n.inner16 h2{margin:8px 0 20px;font:normal 30px Georgia,serif}\n#cancel16{position:absolute;top:12px;right:12px}\n#placesInside16{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n#placesInside16 button{flex-direction:column;min-height:96px;font-size:14px;border-radius:16px}\n#placesInside16 svg{width:36px;height:36px;color:#ffdc95;stroke-linecap:round;stroke-linejoin:round}\n#restart16 p,#notice16{font-size:15px;line-height:1.55;color:#f0f3ff}\n#restart16>div{display:flex;gap:9px}\n#restart16 button{font-size:14px;flex:auto}\n#notice16{margin-top:12px;color:#ffd691}\n@keyframes open16{from{opacity:0}to{opacity:1}}\n@keyframes up16{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}\n@media(max-aspect-ratio:108/100){\n #title16{align-items:flex-end;justify-content:center;background:linear-gradient(180deg,#07152f09 10%,#06152b14 24%,#041327ae 43%,#051429ef 66%,#07142cf7)}\n #letter16{width:100%;padding-bottom:max(3vh,env(safe-area-inset-bottom))}\n #greeting16{font-size:min(14.55vw,8.48vh,90px);margin:1vh 0}\n .orn16 svg{width:min(4.4vh,46px)}\n #credit16{margin:1.5vh 0 2.85vh;font-size:10px}\n #endButtons16{max-width:85vw;gap:10px}\n #endButtons16 button{min-height:clamp(42px,6vh,52px);font-size:14px}\n #endButtons16 #replay16{min-height:35px}\n}\n@media(max-height:558px){\n .orn16 svg{width:26px}\n #credit16{margin:1.6vh 0 3vh;font-size:9px}\n #endButtons16{gap:6px;max-width:280px}\n #endButtons16 button{min-height:38px;font-size:13px}\n #endButtons16 #replay16{min-height:33px;font-size:12px}\n #placesInside16 button{min-height:62px;flex-direction:row;font-size:13px}\n #placesInside16 svg{width:22px;height:22px}\n #stage16 .inner16{padding:14px}\n #story15:has(#watch16:not([hidden])) #rule15{display:none}\n #story15 .options15{margin-top:14px}\n #bar16 button{min-height:34px;font-size:11px}\n #bar16 .round{width:34px}\n}\n@media(max-height:370px),(max-width:360px) and (max-height:590px){#letter16 .orn16{display:none}#greeting16{font-size:min(11.9vh,12vw)}#endButtons16{gap:4px}#credit16{margin:1.4vh 0 2vh}}\n@media(prefers-reduced-motion:reduce){#letter16,#title16{animation:none}}\n#openPlaces16{position:fixed;left:var(--edge);top:calc(var(--top) + 52px);font-size:13px;min-height:40px}\n</style>\n<style id=\"apartment17\">\n:root{\n --in17l:env(safe-area-inset-left,0px);--in17r:env(safe-area-inset-right,0px);\n --in17t:env(safe-area-inset-top,0px);--in17b:env(safe-area-inset-bottom,0px);\n --a17:96vw;--height17:94vh;--w17:100vw;--h17:100vh;\n --l17:10px;--r17:10px;--t17:10px;--b17:10px;--cx17:50%;--cy17:50%;\n -webkit-text-size-adjust:100%;text-size-adjust:100%\n}\nhtml,body{width:100%;max-width:100vw;overflow:hidden}\nbody{contain:paint}\n#row17{display:contents}\nhtml:not(.apt17){--edge:var(--l17);--top:var(--t17);--bottom:var(--b17)}\nhtml:not(.apt17) #tools,html:not(.apt17) #hide,html:not(.apt17) #quiet15,html:not(.apt17) body #shutter{right:var(--r17)}\nhtml:not(.apt17) #alert15{max-width:min(580px,calc(var(--a17) - 516px))}\nhtml:not(.apt17) #tracker15,html:not(.apt17) #alert15,html:not(.apt17) #nav{left:var(--cx17)}\n#walk,#title16,#cinema16,#curtain16,#sparkles16{width:100%;max-width:100vw;height:min(100%,var(--h17));max-height:100vh}\n#story15,dialog,#stage16{max-height:var(--height17);overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;-webkit-overflow-scrolling:touch}\n#story15 button,#endButtons16 button,#restart16 button,#placesInside16 button{white-space:normal;min-width:0;line-height:1.18}\n#manual,#plan,#stage16{inset:var(--t17) var(--r17) var(--b17) var(--l17);max-width:var(--a17);margin:auto}\n#manual header,#plan header{position:sticky;top:0;background:#142139;z-index:1}\n#plan header{background:#292728}\n#story15 .options15{align-items:stretch}\n#stage16 .inner16 small,#stage16 h2{padding-right:32px}\n#stage16 .inner16 small{display:block}\n#bar16{top:var(--t17);right:var(--r17);max-width:var(--a17)}\n#progress16{bottom:var(--in17b)}\n#title16{padding:var(--in17t) var(--in17r) var(--in17b) var(--in17l)}\n#letter16{max-height:100%;overflow:auto;touch-action:pan-y;overscroll-behavior:contain}\n#letter16>*{flex-shrink:0}\n#sparkles16{pointer-events:none}\n#intro{padding:var(--t17) var(--r17) var(--b17) var(--l17)}\n#intro #msg{max-width:min(330px,100%)}\nbody.clean #quiet15{display:none}\n.apt17{\n --row17:42px;--gap17:7px;--nav17:57px;--joy17:clamp(84px,24vw,105px);\n --row217:calc(var(--t17) + var(--row17) + var(--gap17));\n --above17:calc(var(--b17) + var(--nav17) + 10px);\n --joybase17:var(--above17);--track17:48px\n}\n.apt17.a17n{--row17:39px;--gap17:5px;--joy17:80px}\n.apt17.a17xs{--row17:37px;--gap17:4px;--joy17:74px}\n.apt17.a17short{--row17:37px;--gap17:5px;--joy17:76px;--nav17:50px;--track17:39px}\n.apt17.a17tiny{--row17:34px;--gap17:4px;--joy17:68px;--nav17:45px;--track17:37px}\n.apt17.a17icons{--nav17:46px}\n.apt17.a17row{--joybase17:var(--b17)}\n/* Top controls share one row, preserving the return link, map and audio. */\n.apt17 #row17{display:flex;align-items:center;gap:var(--gap17);position:fixed;z-index:1;left:var(--l17);top:var(--t17);width:var(--a17);pointer-events:none}\n.apt17 #row17 button{pointer-events:auto;font-size:13px;min-height:var(--row17);height:var(--row17);flex-shrink:0;gap:6px}\n.apt17 #row17 .pill{padding:0 12px}\n.apt17 #where,.apt17 #tools,.apt17 #leave14,.apt17 #openPlaces16{position:static}\n.apt17 #where{order:-1}\n.apt17 #tools{margin-left:auto;gap:var(--gap17)}\n.apt17 #tools .round,.apt17 #hide,.apt17 #halt15{width:var(--row17);min-height:var(--row17);height:var(--row17)}\n.apt17 #tools #sound15{display:flex}\n.apt17 #tools #full{display:none}\n.apt17.a17tour:not(.a17short) #tools #full{display:flex}\n.apt17:not(.a17tour) #row17 #run,.apt17.a17n #row17 #where,\n.apt17.a17one body[data-state=play] #row17 #where{padding:0;width:var(--row17)}\n.apt17:not(.a17tour) #row17 #run span,.apt17 #where svg:nth-of-type(2),.apt17.a17n #where #region,\n.apt17.a17one body[data-state=play] #where #region{display:none}\n.apt17:not(.a17n) #where #region{display:inline}\n.apt17 #row17 #run svg{width:14px}\n.apt17.a17n #row17 .pill{font-size:12px;padding:0 9px}\n.apt17.a17n.a17label #row17 #where{width:auto;padding-inline:9px}\n.apt17.a17n.a17label #row17 #where #region{display:inline}\n.apt17.a17n #row17 #openPlaces16 svg,.apt17.a17xs #row17 #leave14 svg,.apt17.a17xs #row17 #openPlaces16 svg{display:none}\n.apt17.a17mini #row17 #leave14,.apt17.a17mini #row17 #openPlaces16{font-size:0;gap:0;padding:0;width:var(--row17)}\n.apt17.a17mini #row17 #leave14 svg,.apt17.a17mini #row17 #openPlaces16 svg{display:block}\n.apt17 #tracker15{top:var(--row217);left:var(--cx17);min-height:var(--track17);gap:10px;padding:6px 15px;max-width:var(--a17);width:max-content}\n.apt17 #tracker15 svg{width:20px;height:20px}\n.apt17 #task15{min-width:0;white-space:normal}\n.apt17 #task15 b{font-size:13px}\n.apt17 #meter15{width:78px;padding-left:9px}\n.apt17 #alert15,.apt17 #hint{left:var(--cx17);width:max-content;font-size:13px;line-height:1.3;padding:8px 14px;max-width:min(400px,var(--a17))}\n.apt17 #alert15{top:calc(var(--row217) + var(--track17) + var(--gap17))}\n.apt17.a17one #tracker15{top:var(--t17);min-height:var(--row17)}\n.apt17.a17one #alert15{top:calc(var(--t17) + max(var(--row17),var(--track17)) + var(--gap17))}\n.apt17.a17short #alert15,.apt17.a17short #hint{font-size:12px;padding:6px 12px}\n.apt17.a17n #tracker15,.apt17.a17short #tracker15{padding:5px 11px;gap:8px}\n.apt17.a17n #tracker15 svg,.apt17.a17short #tracker15 svg,.apt17.a17short #task15 small{display:none}\n.apt17.a17xs #task15 b,.apt17.a17short #task15 b{font-size:12px}\n.apt17.a17xs #meter15,.apt17.a17short #meter15{width:66px;padding-left:7px;gap:3px}\n.apt17.a17xs #noise15,.apt17.a17short #noise15{font-size:11px}\n.apt17.a17one.a17short body[data-state=play] #row17 #leave14{font-size:12px;padding:0 9px}\n.apt17.a17one.a17short #tracker15{left:calc(var(--cx17) + 21px)}\n/* Separate thumb zones. Six room targets keep their names for screen readers. */\n.apt17 #nav{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));left:var(--cx17);bottom:var(--b17);height:var(--nav17);width:min(524px,var(--a17));max-width:none;padding:4px;border-radius:26px}\n.apt17 #nav button{flex-direction:column;justify-content:center;min-height:0;height:100%;min-width:0;font-size:clamp(10px,2.8vw,12px);padding:0;gap:2px;border-radius:21px}\n.apt17 #nav button svg{height:20px;width:20px}\n.apt17.a17row #nav{width:min(506px,calc(var(--a17) - 192px))}\n.apt17.a17icons #nav button{font-size:0;gap:0}\n.apt17.a17icons #nav button svg{height:22px;width:22px}\n.apt17 #stick{width:var(--joy17);height:var(--joy17);left:var(--l17);bottom:var(--joybase17)}\n.apt17 #cap{inset:28%}\n.apt17 #actions15{right:var(--r17);left:auto;transform:none;gap:7px;bottom:var(--above17);max-width:calc(var(--a17) - var(--joy17) - 10px)}\n.apt17 #action15{min-width:min(112px,70%);min-height:44px;padding:5px 16px;gap:6px;white-space:normal;line-height:1.18;font-size:14px}\n.apt17 #halt15{flex-shrink:0}\n.apt17 #shutter,.apt17 body[data-state=play] #shutter{right:var(--r17);top:var(--row217);min-height:var(--row17);padding:0 12px;gap:6px;font-size:12px}\n.apt17 body[data-state=play] #shutter{top:auto;bottom:calc(var(--above17) + 54px);max-width:calc(var(--a17) - var(--joy17) - 10px);white-space:normal;line-height:1.13}\n.apt17 #quiet15{right:calc(var(--r17) + var(--row17) + 8px);bottom:var(--above17);min-height:var(--row17);padding:0 14px;font-size:13px}\n.apt17 #hide{right:var(--r17);bottom:var(--above17)}\n.apt17 #hint{bottom:calc(var(--above17) + var(--joy17) + var(--gap17))}\n.apt17.a17n #action15,.apt17.a17short #action15{padding:5px 11px;gap:4px;font-size:13px}\n.apt17.a17n #action15 svg,.apt17.a17xs #shutter svg,.apt17.a17xs #quiet15 svg{display:none}\n.apt17.a17xs #action15{font-size:12px;padding-inline:8px}\n.apt17.a17short #action15{min-height:40px}\n.apt17.a17short #hint{top:var(--row217);bottom:auto}\n.apt17.a17short body:has(#shutter:not([hidden])) #hint{top:calc(var(--row217) + var(--row17) + var(--gap17))}\n.apt17.a17row #actions15{left:calc(var(--cx17) - 12px);right:auto;transform:translateX(-50%)}\n.apt17.a17row #hide{bottom:var(--b17)}\n.apt17.a17row #quiet15{right:var(--r17);min-height:var(--row17);padding:0 9px;font-size:12px}\n.apt17.a17row body[data-state=play] #shutter{bottom:var(--above17);max-width:min(24vw,170px);font-size:11px;padding:0 7px;gap:4px}\n.apt17.a17row body[data-state=play] #shutter svg{display:none}\n.apt17.a17tiny:not(.a17row) body[data-state=play] #shutter{bottom:auto;top:var(--row217);width:var(--row17);font-size:0;gap:0;padding:0}\n.apt17.a17tiny:not(.a17row) body[data-state=play] #shutter svg{display:block}\n.apt17.a17tiny:not(.a17row) #tracker15{left:var(--l17);transform:none;max-width:calc(var(--a17) - var(--row17) - 6px)}\n.apt17.a17tiny #alert15{font-size:11px;padding:4px 9px}\n.apt17.a17micro:not(.a17row) #stick{bottom:var(--b17);width:56px;height:56px}\n.apt17.a17micro:not(.a17row) #nav{width:calc(var(--a17) - 63px);left:auto;right:var(--r17);transform:none}\n.apt17.a17micro:not(.a17row) #nav button{font-size:0;gap:0}\n.apt17.a17micro #hint{font-size:11px;padding:4px 8px}\n.apt17.a17micro #action15{min-height:34px}\n/* Compact cards keep touch scrolling inside the overlay. */\n.apt17 #story15{left:var(--cx17);top:auto;bottom:var(--b17);transform:translateX(-50%);width:min(410px,var(--a17));padding:23px}\n.apt17 #story15 .sigil{display:none}\n.apt17 #story15 h1{font-size:32px;margin:9px 0 11px}\n.apt17 #story15 p{font-size:14px}\n.apt17 #story15 #rule15{margin:12px 0 17px;padding-top:12px}\n.apt17 #story15 .options15{margin-top:0}\n.apt17 #story15 .options15 button{padding:5px 11px;font-size:13px;gap:5px}\n.apt17 #story15 #watch16{margin:9px auto -5px}\n.apt17.a17n #story15,.apt17.a17short #story15{padding:16px}\n.apt17.a17n #story15 .options15 button{font-size:12px;padding:5px 9px}\n.apt17.a17n #begin15 svg{display:none}\n.apt17.a17short #story15 h1{font-size:26px;margin:6px 0 8px}\n.apt17.a17short #story15 p{font-size:13px;line-height:1.38}\n.apt17.a17short #story15 #rule15{display:flex;font-size:12px;line-height:1.32;margin:9px 0 11px;padding-top:8px}\n.apt17.a17short #story15 #watch16{min-height:32px;margin-top:3px}\n.apt17.a17short #story15 .options15 button{min-height:38px}\n.apt17.a17wide:not(.a17portrait) #story15{left:var(--l17);top:var(--cy17);bottom:auto;transform:translateY(-50%);width:min(445px,var(--a17))}\n.apt17.a17portrait #shade15{background:linear-gradient(0deg,#060e1eee,transparent 90%)}\n.apt17 #stage16 .inner16{padding:19px 13px 15px}\n.apt17 #stage16 .inner16 h2{font-size:26px;line-height:1.09;margin:10px 0 17px}\n.apt17 #stage16 #cancel16{top:10px;right:10px;width:37px;min-height:37px;height:37px}\n.apt17 #stage16 #placesInside16{gap:7px}\n.apt17 #stage16 #placesInside16 button{padding:6px 4px;gap:6px;font-size:13px}\n.apt17 #stage16 #restart16 button{padding:6px 8px;font-size:13px}\n.apt17 #stage16 #restart16 p,.apt17 #stage16 #notice16{font-size:14px;line-height:1.4}\n.apt17 #stage16 #restart16>div{display:grid;grid-template-columns:2fr 3fr;gap:6px}\n.apt17 #plan,.apt17 #manual{padding:16px}\n.apt17 #manual dl div{grid-template-columns:100px 1fr;gap:10px}\n.apt17.a17n #manual dl div{grid-template-columns:1fr;gap:4px}\n.apt17.a17short #stage16 #placesInside16 button{min-height:53px;flex-direction:row;font-size:12px}\n.apt17.a17short #stage16 #placesInside16 svg{width:21px;height:21px}\n.apt17.a17xs #stage16 #placesInside16 button{flex-direction:column;min-height:66px;font-size:12px}\n.apt17.a17mini #stage16 #placesInside16{grid-template-columns:1fr}\n.apt17.a17mini #stage16 #placesInside16 button{flex-direction:row;min-height:46px}\n.apt17.a17short #plan #map{max-height:none}\n.apt17.a17short #plan{width:min(316px,var(--a17))}\n@keyframes up16{from{opacity:0;transform:scale(.975)}to{opacity:1;transform:none}}\n/* Film controls and the greeting use the same safe rectangle as the HUD. */\n.apt17 #bar16{gap:6px}\n.apt17 #bar16 button{min-height:var(--row17);height:var(--row17)}\n.apt17 #bar16 .round{width:var(--row17)}\n.apt17 #bar16 #skip16{padding-inline:13px;font-size:12px}\n.apt17 #letter16{padding:6px 10px}\n.apt17.a17portrait #letter16{padding-bottom:clamp(10px,2.6vh,24px)}\n.apt17 #endButtons16 button{padding:5px 10px;gap:7px}\n.apt17.a17portrait #endButtons16{width:min(322px,100%);max-width:var(--a17)}\n.apt17.a17n #endButtons16 button{font-size:13px}\n.apt17.a17short:not(.a17portrait) #letter16{min-width:min(268px,58vw)}\n.apt17.a17short #credit16{margin:5px 0 10px}\n.apt17.a17short #greeting16{font-size:min(7vw,10vh);margin:4px 0}\n.apt17.a17short #endButtons16{gap:4px}\n.apt17.a17short #endButtons16 button{font-size:13px;min-height:37px;padding-block:4px}\n.apt17.a17short #endButtons16 #replay16{min-height:33px;font-size:12px}\n.apt17.a17tiny .orn16{display:none}\n.apt17.a17tiny #credit16{margin:4px 0 7px;font-size:9px}\n.apt17.a17n #skip16{white-space:normal}\n.apt17.a17mini #skip16 svg{display:none}\n.apt17 #stage16 #cancel16{border-radius:50%;background:#172a46}\n.apt17.a17tiny #greeting16{font-size:min(7vw,9.55vh);margin:2px 0}\n</style></head>\n<body>\n<svg style=\"position:absolute;width:0;height:0\" aria-hidden=\"true\"><defs>\n<symbol id=\"i-tree\" viewBox=\"0 0 24 24\"><path d=\"M12 2 6 9h3l-5 6h4l-5 5h18l-5-5h4l-5-6h3zM12 20v2\"/></symbol>\n<symbol id=\"i-x\" viewBox=\"0 0 24 24\"><path d=\"m6 6 12 12M18 6 6 18\"/></symbol>\n<symbol id=\"i-map\" viewBox=\"0 0 24 24\"><path d=\"m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16\"/></symbol>\n<symbol id=\"i-front\" viewBox=\"0 0 24 24\"><path d=\"M3 21h18M5 21V4h14v17M6 4l9-2v20l-9-1m6-9h-1\"/></symbol>\n<symbol id=\"i-hall\" viewBox=\"0 0 24 24\"><path d=\"M5 12V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4M7 14h10v-2a2 2 0 0 1 4 0v6H3v-6a2 2 0 0 1 4 0zM5 18v2m14-2v2\"/></symbol>\n<symbol id=\"i-cup\" viewBox=\"0 0 24 24\"><path d=\"M4 10h13v4a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6zM17 11h2a2.5 2.5 0 0 1 0 5h-2M7 7c-2-2 2-3 0-5m5 5c-2-2 2-3 0-5M2 22h18\"/></symbol>\n<symbol id=\"i-bed\" viewBox=\"0 0 24 24\"><path d=\"M3 6v14m18-6v6M3 17h18v-4a2 2 0 0 0-2-2h-8v6m-8-4h8\"/><circle cx=\"7\" cy=\"10\" r=\"2\"/></symbol>\n<symbol id=\"i-bear\" viewBox=\"0 0 24 24\"><path d=\"M5 9a3 3 0 1 1 4-4 9 9 0 0 1 6 0 3 3 0 1 1 4 4c4 7-1 12-7 12S1 16 5 9Z\"/><circle cx=\"9\" cy=\"11\" r=\".65\"/><circle cx=\"15\" cy=\"11\" r=\".65\"/><ellipse cx=\"12\" cy=\"15.5\" rx=\"3.3\" ry=\"2.6\"/><path d=\"m11 15 1 1 1-1z\"/></symbol>\n<symbol id=\"i-start\" viewBox=\"0 0 24 24\"><path d=\"M5 3c0-1 1-2 2-1l15 9q1 1 0 2l-15 9c-1 1-2 0-2-1z\"/></symbol>\n<symbol id=\"i-stop\" viewBox=\"0 0 24 24\"><rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"3\"/></symbol>\n<symbol id=\"i-view\" viewBox=\"0 0 24 24\"><path d=\"M2 12Q12 -3 22 12 12 27 2 12Z\"/><circle cx=\"12\" cy=\"12\" r=\"3.5\"/></symbol>\n</defs></svg>\n<canvas id=\"walk\" aria-label=\"Трёхмерная квартира\"></canvas>\n<div id=\"hud\"><div id=\"row17\"><button class=\"pill glass\" id=\"openPlaces16\" hidden><svg><use href=\"#map16icon\"/></svg>Все места</button><button class=\"pill glass\" id=\"leave14\"><svg viewBox=\"0 0 24 24\"><path d=\"M20 12H4m7-7-7 7 7 7\"/></svg>На поляну</button>\n<button id=\"where\" class=\"glass pill\" title=\"Открыть план квартиры\" aria-label=\"План квартиры\"><svg><use href=\"#i-map\"/></svg><span id=\"region\">Вход</span><svg viewBox=\"0 0 24 24\"><path d=\"m6 9 6 6 6-6\"/></svg></button>\n<div id=\"tools\"><button id=\"sound15\" class=\"glass round\" aria-label=\"Звуки\"><svg><use href=\"#i-sound\"/></svg></button>\n<button id=\"run\" class=\"pill\" aria-label=\"Начать экскурсию\"><svg><use href=\"#i-start\"/></svg><span>Экскурсия</span></button>\n<button id=\"help\" class=\"glass round\" title=\"Как гулять\" aria-label=\"Как гулять\"><svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M9 9a3 3 0 1 1 4.5 2.6Q12 12.5 12 14m0 3h.01\"/></svg></button>\n<button id=\"full\" class=\"glass round\" title=\"На весь экран\" aria-label=\"На весь экран\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6\"/></svg></button>\n</div>\n</div><button id=\"shutter\" class=\"glass pill\" hidden><svg viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"1\"/><path d=\"M12 3v18M9 11v2m6-2v2\"/></svg><span>Закрыть перегородку</span></button>\n<div id=\"stick\" aria-label=\"Джойстик для движения\"><svg viewBox=\"0 0 100 100\"><path d=\"M43 14l7-6 7 6M43 86l7 6 7-6M14 43l-6 7 6 7M86 43l6 7-6 7\"/></svg><div id=\"cap\"></div></div>\n<nav id=\"nav\" class=\"glass\" aria-label=\"Куда пойти\"></nav>\n<div id=\"hint\" class=\"glass\"><svg viewBox=\"0 0 24 24\"><rect x=\"5\" y=\"2\" width=\"14\" height=\"20\" rx=\"7\"/><path d=\"M12 6v4\"/></svg><span></span></div>\n</div>\n<button id=\"hide\" class=\"glass round\" title=\"Скрыть управление\" aria-label=\"Скрыть управление\"><svg><use href=\"#i-view\"/></svg></button>\n<div id=\"pin\" hidden></div>\n<dialog id=\"manual\"><header><h2>Как гулять</h2><button aria-label=\"Закрыть\"><svg><use href=\"#i-x\"/></svg></button></header>\n<p>Выбери комнату внизу экрана или на плане. Камера пройдёт туда через квартиру. «Экскурсия» проведёт по всем комнатам.</p>\n<dl>\n<div><dt>Тихая ночь</dt><dd>Выполни четыре задания. Обходи препятствия или вовремя нажимай золотую кнопку. Пробел выполняет то же действие.</dd></div>\n<div><dt>Шум</dt><dd>Остановись, пока питомец проходит мимо. Третий шум разбудит ребёнка даже при выключенном звуке.</dd></div>\n<div><dt>Осмотреться</dt><dd>Проведи пальцем или потяни мышью по экрану.</dd></div>\n<div><dt>Идти</dt><dd>Нажми на пол, двигай джойстик или используй WASD. Стрелки вверх и вниз — шаг, влево и вправо — поворот.</dd></div>\n<div><dt>Остановиться</dt><dd>Коснись экрана или нажми Esc.</dd></div>\n<div><dt>Перегородка</dt><dd>Рядом со спальней нажми на панель, кнопку вверху или клавишу E.</dd></div>\n<div><dt>План</dt><dd>Нажми на название комнаты вверху или M. Клавиша H скрывает и возвращает управление.</dd></div>\n</dl></dialog>\n<dialog id=\"plan\"><header><h2>План квартиры</h2><button aria-label=\"Закрыть\"><svg><use href=\"#i-x\"/></svg></button></header>\n<p>Выбери, куда пойти. Стрелка показывает твоё положение и направление взгляда.</p>\n<svg id=\"map\" viewBox=\"0 0 372 342\"></svg></dialog>\n<svg style=\"position:absolute;width:0;height:0\" aria-hidden=\"true\"><defs>\n<symbol id=\"i-moon\" viewBox=\"0 0 24 24\"><path d=\"M20.7 14.5A9.2 9.2 0 0 1 9.4 3.2a9.3 9.3 0 1 0 11.3 11.3Z\"/><path d=\"M17 2v7M13.5 5.5h7M21 10v2m-1-1h2\"/></symbol>\n<symbol id=\"i-bag\" viewBox=\"0 0 24 24\"><path d=\"M3 8h18v4H3zm1.5 4v9h15v-9M12 8v13M12 8C1 8 5-2 10 5Zm0 0c11 0 7-10 2-3Z\"/></symbol>\n<symbol id=\"i-step\" viewBox=\"0 0 24 24\"><path d=\"M11 12C9 9 10 4 6 4c-4 0-5 5-3 10zm-7 5 7-2c2 6-5 8-7 2ZM15 11c0-3-3-9 2-9 4 0 5 5 4 10zm0 3 6 1c-1 6-8 4-6-1Z\"/></symbol>\n<symbol id=\"i-ear\" viewBox=\"0 0 24 24\"><path d=\"M5 10c0-10 14-10 14-1 0 4-4 5-4 9-1 5-8 4-8 0M9 10a3 3 0 1 1 5 2l-2 2-2-2M3 4 2 6\"/></symbol>\n<symbol id=\"i-sound\" viewBox=\"0 0 24 24\"><path d=\"M3 9v6h4l5 4V5L7 9Z M16 9q3 3 0 6M19 6q6 6 0 12\"/></symbol>\n<symbol id=\"i-muted\" viewBox=\"0 0 24 24\"><path d=\"M3 9v6h4l5 4V5L7 9Z m13 0 6 6m-6 0 6-6\"/></symbol>\n<symbol id=\"i-hand\" viewBox=\"0 0 24 24\"><path d=\"M8 13V6a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-6a1.5 1.5 0 0 1 3 0v6-3a1.5 1.5 0 0 1 3 0v6c0 11-11 9-14 4l-3-5c0-3 2-3 5 0Z\"/></symbol>\n<symbol id=\"i-go\" viewBox=\"0 0 24 24\"><path d=\"M3 12h17m-6-6 6 6-6 6\"/></symbol>\n</defs></svg>\n<div id=\"mission15\" hidden>\n <div id=\"tracker15\" class=\"glass\">\n  <svg><use id=\"sign15\" href=\"#i-bag\"/></svg>\n  <div id=\"task15\"><small id=\"part15\"></small><b id=\"objective15\"></b></div>\n  <div id=\"meter15\" role=\"meter\" aria-label=\"Шум\" aria-valuenow=\"0\" aria-valuemin=\"0\" aria-valuemax=\"3\">\n   <span id=\"noise15\">Шум 0/3</span><div><i></i><i></i><i></i></div>\n  </div>\n </div>\n <div id=\"alert15\" aria-live=\"polite\" hidden></div>\n <div id=\"actions15\">\n   <button id=\"action15\" class=\"pill\"><svg><use href=\"#i-go\"/></svg><span></span></button>\n   <button id=\"halt15\" class=\"glass round\" title=\"Остановиться\" aria-label=\"Остановиться\" hidden><svg><use href=\"#i-stop\"/></svg></button>\n </div>\n</div>\n<button id=\"quiet15\" class=\"pill glass\" hidden><svg><use href=\"#i-moon\"/></svg>Миссия</button>\n<div id=\"shade15\" hidden></div>\n<div id=\"iris15\"></div>\n<section id=\"story15\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"storyTitle15\">\n <div class=\"sigil\"><svg><use href=\"#i-moon\"/></svg></div>\n <small id=\"eyebrow15\">ЁЛОЧНЫЕ ИСТОРИИ · IV</small>\n <h1 id=\"storyTitle15\">Тихая ночь</h1>\n <p id=\"storyText15\"></p>\n <div id=\"rule15\"><svg><use href=\"#i-ear\"/></svg><span></span></div>\n <div class=\"options15\"><button id=\"begin15\"><span>Начать миссию</span><svg><use href=\"#i-go\"/></svg></button>\n <button id=\"explore15\">Прогулка</button></div><button id=\"watch16\" hidden><svg><use href=\"#movie16\"/></svg>Смотреть финал</button>\n</section>\n<div id=\"red15\"></div>\n\n<svg style=\"position:absolute;width:0;height:0\" aria-hidden=\"true\"><defs>\n<symbol id=\"repeat16\" viewBox=\"0 0 24 24\"><path d=\"M4.2 10a8.3 8.3 0 1 1 1.7 7M4 4v6h6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></symbol>\n<symbol id=\"movie16\" viewBox=\"0 0 24 24\"><path d=\"m7 4 13 8-13 8z\" fill=\"currentColor\" stroke-linejoin=\"round\"/></symbol>\n<symbol id=\"map16icon\" viewBox=\"0 0 24 24\"><path d=\"M3 5l6-2 6 3 6-2v15l-6 2-6-3-6 2Zm6-2v15m6-12v15\" stroke-linejoin=\"round\"/></symbol>\n</defs></svg>\n<div id=\"cinema16\" hidden>\n <div id=\"curtain16\"></div>\n <div id=\"bar16\">\n  <button id=\"mute16\" class=\"glass round\" aria-label=\"Звук\"><svg><use href=\"#i-sound\"/></svg></button>\n  <button id=\"pause16\" class=\"glass round\" aria-label=\"Пауза\"><svg viewBox=\"0 0 24 24\"><path d=\"M8 5v14m8-14v14\" stroke-width=\"3.3\" stroke-linecap=\"round\"/></svg></button>\n  <button id=\"skip16\" class=\"glass pill\">Пропустить <svg viewBox=\"0 0 24 24\"><path d=\"m5 5 10 7L5 19zM19 5v14\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg></button>\n </div>\n <div id=\"progress16\"><i></i></div>\n</div>\n<section id=\"title16\" hidden aria-labelledby=\"greeting16\">\n <canvas id=\"sparkles16\" aria-hidden=\"true\"></canvas>\n <div id=\"letter16\">\n  <div class=\"orn16\"><i></i><svg viewBox=\"-25 -25 50 50\" aria-hidden=\"true\"><g stroke-linecap=\"round\" stroke-linejoin=\"round\">\n    <path id=\"ray16\" d=\"M0 -23V0m-5-19 5 5 5-5M-4-10l4 4 4-4\"/>\n    <use href=\"#ray16\" transform=\"rotate(60)\"/><use href=\"#ray16\" transform=\"rotate(120)\"/><use href=\"#ray16\" transform=\"rotate(180)\"/><use href=\"#ray16\" transform=\"rotate(240)\"/><use href=\"#ray16\" transform=\"rotate(300)\"/>\n   </g></svg><i></i></div>\n  <h1 id=\"greeting16\" tabindex=\"-1\">С Новым<br><em>годом!</em></h1>\n  <div id=\"credit16\">ЁЛОЧНЫЕ ИСТОРИИ</div>\n  <div id=\"endButtons16\">\n   <button id=\"again16\"><svg><use href=\"#repeat16\"/></svg>Пройти игру заново</button>\n   <button id=\"roam16\"><svg><use href=\"#map16icon\"/></svg>Гулять по всем локациям</button>\n   <button id=\"replay16\"><svg><use href=\"#movie16\"/></svg>Смотреть финал ещё раз</button>\n  </div>\n </div>\n</section>\n<dialog id=\"stage16\" aria-labelledby=\"q16\">\n <div class=\"inner16\">\n  <button class=\"round\" id=\"cancel16\" aria-label=\"Закрыть\"><svg viewBox=\"0 0 24 24\"><path d=\"M6 6l12 12M6 18 18 6\"/></svg></button>\n  <small>ЁЛОЧНЫЕ ИСТОРИИ</small>\n  <h2 id=\"q16\">Куда пойдём?</h2>\n  <div id=\"placesInside16\">\n<button data-place=\"0\"><svg viewBox=\"0 0 40 36\" aria-hidden=\"true\"><path d=\"M20 2l1.5 3.5L25 6l-2.7 2.7L23 12l-3-1.6-3 1.6.7-3.3L15 6l3.5-.5zM15 12l-5 7h4l-7 9h26l-7-9h4l-5-7M17 28v5h6v-5M8 6v5m-2.5-2.5h5m21.5 2v5M29.5 13h5M13 21q7 4 14-1\"/></svg>Мастерская</button>\n<button data-place=\"1\"><svg viewBox=\"0 0 40 36\" aria-hidden=\"true\"><path d=\"M5 10h30v20H5zM5 10l15 12 15-12M6 29l10-10m18 10L24 19M13 5l2 1m5-4v3m7 0-2 1\"/></svg>Полярная почта</button>\n<button data-place=\"2\"><svg viewBox=\"0 0 40 36\" aria-hidden=\"true\"><path d=\"M8 15c-5-1-5-8-4-10m4 10c6 0 6-7 5-11M8 15l6 5m18-5c5-1 5-8 4-10m-4 10c-6 0-6-7-5-11m5 11-6 5M8 14V8m24 6V8M14 20l-7-1q2 6 8 5m11-4 7-1q-2 6-8 5M14 20q6-5 12 0l-2 9q-4 6-8 0zM17.5 23v.5m5-.5v.5M19 28h2\"/></svg>Поляна</button>\n<button data-place=\"3\"><svg viewBox=\"0 0 40 36\" aria-hidden=\"true\"><path d=\"M3 19 20 4l17 15M8 18v13h24V18M16 31V21h8v10m4-21V6h4v8M17 15h6m-3-3v6\"/></svg>Квартира</button>\n</div>\n  <div id=\"restart16\" hidden>\n   <p>Задания начнутся с мастерской. Росписи игрушек и украшения на ёлке сохранятся.</p>\n   <div><button id=\"back16\">Отмена</button><button id=\"confirm16\">Начать заново</button></div>\n  </div>\n  <div id=\"notice16\" role=\"status\" hidden></div>\n </div>\n</dialog>\n\n<div id=\"intro\"><svg><use href=\"#i-tree\"/></svg><h1>Дом с ёлкой</h1><div id=\"msg\">Глава IV · Ёлочные истории</div><i></i></div>\n<script>\nfunction reportFailure(){parent.postMessage('home14:error','*');document.getElementById('msg').textContent='Для прогулки нужен браузер с поддержкой WebGL. Открой файл в Chrome, Firefox или Safari с аппаратным ускорением.';document.querySelector('#intro i').hidden=true;}\nwindow.addEventListener('error',reportFailure,{once:true});\n</script>\n<script>%THREE%</script>\n<script>'use strict';\nconst T=THREE,V=T.Vector3,pi=Math.PI,{sin,cos,hypot}=Math,clamp=T.MathUtils.clamp;\nconst S=new T.Scene(), C=new T.PerspectiveCamera(70,1,.028,24);\nconst $=s=>document.getElementById(s), cv=$('walk');\nconst R=new T.WebGLRenderer({canvas:cv,antialias:false,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:true});\nconst soft=matchMedia('(prefers-reduced-motion: reduce)').matches, mobile=matchMedia('(pointer:coarse)').matches;\nlet seed=419311;\nfunction rand(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}\nfunction noise(a){return (rand()-.5)*a}\nfunction add(p,o,x=0,y=0,z=0){o.position.set(x,y,z);p.add(o);return o}\nfunction group(p,x,y,z){return add(p,new T.Group(),x,y,z)}\nfunction mat(c,o={}){return new T.MeshStandardMaterial({color:c,roughness:.72,metalness:0,...o})}\nconst cache=new Map(),gm=new Map();\nfunction cached(k,fun){if(!cache.has(k))cache.set(k,fun());return cache.get(k)}\nfunction geo(k,fun){if(!gm.has(k))gm.set(k,fun());return gm.get(k)}\nfunction lit(col,intensity=1){return cached('l'+col+'_'+intensity,()=>new T.MeshBasicMaterial({color:new T.Color(col).multiplyScalar(intensity)}))}\nfunction mesh(p,g,c,x,y,z){return add(p,new T.Mesh(g,c?.isMaterial||Array.isArray(c)?c:cached(c,()=>mat(c))),x,y,z)}\nconst cube=new T.BoxGeometry(),sphere=new T.SphereGeometry(1,14,10),smallSphere=new T.SphereGeometry(1,9,6),icosmall=new T.IcosahedronGeometry(1,0);\nfunction roundGeo(w,h,d,r,n=5){\n r=Math.min(w*.499,h*.499,d*.499,r);\n let g=new T.BoxGeometry(1,1,1,n,n,n),a=g.attributes.position,b=g.attributes.normal;\n let t=new V(),v=new V(),o=new V(),dim=[w,h,d];for(let i=0;i<a.count;i++){\n t.fromBufferAttribute(a,i);for(let j=0;j<3;j++){const f=t.getComponent(j);o.setComponent(j,Math.sign(f)*(dim[j]/2-r))}\n v.copy(t);for(let j=0;j<3;j++)v.setComponent(j,Math.sign(t.getComponent(j))*Math.max(0,Math.abs(t.getComponent(j))-.5/n));\n v.normalize();b.setXYZ(i,v.x,v.y,v.z);o.addScaledVector(v,r);a.setXYZ(i,o.x,o.y,o.z)}\n return g;\n}\nfunction box(p,c,x,y,z,w,h,d,r=0){\n if(r>0){const n=Math.max(w,h,d)<.24?3:5;return mesh(p,geo('b'+[w,h,d,r],()=>roundGeo(w,h,d,r,n)),c,x,y,z)}\n let o=mesh(p,cube,c,x,y,z);o.scale.set(w,h,d);return o}\nfunction ball(p,c,x,y,z,a,b=a,d=a){let o=mesh(p,Math.max(a,b,d)<.017?icosmall:Math.max(a,b,d)<.056?smallSphere:sphere,c,x,y,z);o.scale.set(a,b,d);return o}\nfunction cyl(p,c,x,y,z,r,h,rb=r,n=20){let s=Math.max(.000001,rb,r);let o=mesh(p,geo('c'+[r/s,rb/s,n],()=>new T.CylinderGeometry(r/s,rb/s,1,n)),c,x,y,z);o.scale.set(s,h,s);return o}\nfunction vec(a){return a.isVector3?a:new V(...a)}\nfunction rod(p,c,a,b,r,n=8){\n a=vec(a);b=vec(b);let d=b.clone().sub(a),m=a.clone().lerp(b,.5),o=cyl(p,c,m.x,m.y,m.z,r,d.length(),r,n);o.quaternion.setFromUnitVectors(new V(0,1,0),d.normalize());return o}\nfunction wire(p,c,points,r=.01){return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(vec)),Math.max(8,points.length*2),r,6,false),c)}\nfunction surface(w,h=w){let c=document.createElement('canvas');c.width=w;c.height=h;let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return {g:c.getContext('2d'),t,c}}\nfunction grain(g,w,h,amt=15,mono=true){let a=g.getImageData(0,0,w,h),d=a.data;for(let i=0;i<d.length;i+=4){let k=noise(amt);d[i]+=k;d[i+1]+=k;d[i+2]+=k}g.putImageData(a,0,0)}\nfunction repeat(t,w=1,h=w){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(w,h);return t}\nfunction brushed(w,h,fill='#dbc5a7'){\n let {t,g}=surface(w,h);g.fillStyle=fill;g.fillRect(0,0,w,h);for(let i=0;i<h*2;i++){\n let y=rand()*h;g.strokeStyle=rand()<.52?'rgba(75,44,21,.070)':'rgba(255,255,255,.16)';g.lineWidth=.2+rand()*2;\n g.beginPath();for(let x=0;x<=w;x+=6)g.lineTo(x,y+5*sin(x*.02+y*.01)+1.4*sin(y*.11+x*.053)+noise(.4));g.stroke()}\n grain(g,w,h,9);return t}\nconst wood=mat(0xffffff,{map:brushed(512,256)}),brass=mat(0xdfb774,{metalness:.8,roughness:.24}),polishedMetal=mat(0xdad7d0,{metalness:.9,roughness:.18}),black=mat(0x28272b);\nfunction radial(o){let {g,t}=surface(128),gr=g.createRadialGradient(64,64,0,64,64,64);o.forEach(([s,v])=>gr.addColorStop(s,'rgba(255,255,255,'+v+')'));g.fillStyle=gr;g.fillRect(0,0,128,128);return t}\nconst shadeTex=radial([[0,1],[.36,.8],[.70,.22],[1,0]]),halo=radial([[0,1],[.055,.95],[.14,.46],[.28,.19],[.6,.044],[1,0]]);\nconst plane=new T.PlaneGeometry(1,1);\nfunction shadow(p,x,z,w,d,a=.33,y=.008){\n let o=mesh(p,plane,cached('sh'+a,()=>new T.MeshBasicMaterial({map:shadeTex,color:0x2d1f24,transparent:true,depthWrite:false,opacity:a})),x,y,z);\n o.scale.set(w,d,1);o.rotation.x=-pi/2;return o}\nfunction glow(p,col,x,y,z,s,a=.45){let o=add(p,new T.Sprite(cached('gl'+col+'_'+a,()=>new T.SpriteMaterial({map:halo,color:col,blending:T.AdditiveBlending,transparent:true,opacity:a,depthWrite:false}))),x,y,z);o.scale.set(s,s,1);o.renderOrder=4;return o}\nfunction bulb(p,col,x,y,z,r=.012){glow(p,col,x,y,z,r*14,.58);return ball(p,lit(col,1.34),x,y,z,r)}\nconst barriers=[];\nfunction obstacle(p,x,z,w,d){p.updateWorldMatrix(true,false);let pts=[];for(let i of [-1,1])for(let j of [-1,1])pts.push(new V(x+i*w*.5,0,z+j*d*.5).applyMatrix4(p.matrixWorld));let b=new T.Box3().setFromPoints(pts);let a=[b.min.x,b.min.z,b.max.x,b.max.z];barriers.push(a);return a}\nfunction nightWindow(p,x,y,z,w,h){\n let {g,t}=surface(512,512);let grad=g.createLinearGradient(0,0,0,512);grad.addColorStop(0,'#1c294a');grad.addColorStop(.65,'#536e99');grad.addColorStop(1,'#91a7cb');g.fillStyle=grad;g.fillRect(0,0,512,512);\n for(let i=0;i<13;i++){let x=i*43-18,y=250+120*rand();g.fillStyle='#283957';g.fillRect(x,y,40,300);for(let j=0;j<19;j++)for(let k=0;k<4;k++)if(rand()<.52){g.fillStyle=rand()>.5?'#b4d7ff':'#fac291';g.fillRect(x+4+k*9,y+6+j*11,4,6)}}\n for(let i=0;i<850;i++){g.fillStyle='rgba(236,245,255,'+(rand()*.65)+')';g.beginPath();g.arc(rand()*512,rand()*512,.2+rand()*1.6,0,7);g.fill()}\n let o=mesh(p,plane,new T.MeshBasicMaterial({map:t}),x,y,z);o.scale.set(w,h,1);return o}\nfunction env(){\n let {t,g}=surface(1024,512);let grad=g.createLinearGradient(0,0,0,512);\n ['#faf1e4','#a2998a','#464045','#777071','#e7cdb5'].forEach((a,i)=>grad.addColorStop(i*.25,a));g.fillStyle=grad;g.fillRect(0,0,1024,512);\n for(let i=0;i<12;i++){let x=i*88;g.fillStyle=i%2?'#39333a':'#d0baa1';g.fillRect(x,175,66,156);g.fillStyle='#ffffff';g.fillRect(x+24,123,15,12);if(i%3==0){g.fillStyle='#e7edff';for(let j=0;j<3;j++)g.fillRect(x+14*j,170,11,101)}}\n t.mapping=T.EquirectangularReflectionMapping;S.environment=t}\nenv();S.background=new T.Color(0x726658);\nlet hemi=add(S,new T.HemisphereLight(0xf6f5ff,0xe2cdbd,.79));\nlet sun=add(S,new T.DirectionalLight(0xfff9f1,.41),-2,5,3);\nlet rim=add(S,new T.DirectionalLight(0xcddeff,.26),3,3,-4);\nfunction point(p,c,x,y,z,i,d=4){return add(p,new T.PointLight(c,i,d,1.8),x,y,z)}\npoint(S,0xffecd4,.36,2.01,-.52,2.54,4.2);\npoint(S,0x809cff,-1.27,1.05,1.13,.94,2.52);\npoint(S,0xf6faff,-2.61,2.04,-2.54,2.15,3.8);\npoint(S,0xfff5e9,4,2.16,-.25,2.55,4);\npoint(S,0xffecd4,.4,2.08,-4.32,.92,2.82);\n\n;\nconst mirrors=[];\nfunction mirror(p,x,y,z,w,h,r=0,yaw=0,strength=.87){\n const m=new T.ShaderMaterial({uniforms:{img:{value:null},amt:{value:strength},size:{value:new T.Vector2(w,h)},r:{value:r}},\n vertexShader:`varying vec4 pos; varying vec2 v;void main(){v=uv;gl_Position=pos=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,\n fragmentShader:`uniform sampler2D img;uniform float amt,r;uniform vec2 size;varying vec4 pos; varying vec2 v;\n void main(){vec2 q=(abs(v-.5)-.5)*size+r;if(length(max(q,0.))>r)discard;\n vec2 u=(pos.xy/pos.w)*vec2(-.5,.5)+.5;vec3 light=texture2D(img,u).rgb;\n gl_FragColor=vec4((light*amt+vec3(.022,.023,.027))*(.84+.16*v.y),1.);\n }`});\n let o=mesh(p,plane,m,x,y,z);o.scale.set(w,h,1);o.rotation.y=yaw;mirrors.push(o);return o}\nconst kidPortal=new T.Box3(new V(2.36,0,.91),new V(2.51,2.1,1.93));\nconst bedPortal=new T.Box3(new V(-.71,0,-2.39),new V(.35,2.27,-2.2));\nconst kitchenPortal=new T.Box3(new V(-2.41,0,-2.26),new V(-1.14,2.64,-.91));\nconst mirrorTargets=[], mirrorCam=new T.PerspectiveCamera(),frustum=new T.Frustum();\nfunction reflections(limit){\n frustum.setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse));\n let wanted=new Map();\n for(let o of mirrors){\n  if(!o.userData.bounds)o.userData.bounds=new T.Box3().setFromObject(o);\n  if(!frustum.intersectsBox(o.userData.bounds))continue;\n  o.material.uniforms.img.value=null;\n  if(o.userData.room===3 && (C.position.x<-.38||C.position.z<-.65))continue;\n  if(o.userData.room===0 && (C.position.x>2.9||C.position.z< -2.65))continue;\n  const n=new V(0,0,1).transformDirection(o.matrixWorld),pt=o.getWorldPosition(new V()),distance=n.dot(C.position.clone().sub(pt));if(distance<.03)continue;\n  const d=pt.distanceTo(C.position),score=o.scale.x*o.scale.y*distance/d**3*o.material.uniforms.amt.value;\n  let key=n.toArray().map(x=>x.toFixed(1)).join()+'@'+pt.dot(n).toFixed(2);\n  if(!wanted.has(key))wanted.set(key,{pt,n,distance,score,objs:[]});wanted.get(key).objs.push(o)\n }\n mirrors.forEach(o=>o.visible=false);\n let k=0;\n for(let {n,pt,distance,objs} of [...wanted.values()].sort((a,b)=>b.score-a.score).slice(0,limit)){\n  let w=Math.max(128,Math.ceil(R.domElement.width*.56)),h=Math.max(128,Math.ceil(R.domElement.height*.56));\n  if(!mirrorTargets[k])mirrorTargets[k]=new T.WebGLRenderTarget(w,h);\n  let rt=mirrorTargets[k++];rt.setSize(w,h);\n  let cam=mirrorCam;cam.position.copy(C.position).addScaledVector(n,-2*distance);\n  cam.up.set(0,1,0).transformDirection(C.matrixWorld).reflect(n);\n  cam.lookAt(C.getWorldDirection(new V()).reflect(n).add(cam.position));cam.updateMatrixWorld();cam.projectionMatrix.copy(C.projectionMatrix);\n  let cp=new T.Plane().setFromNormalAndCoplanarPoint(n,pt).applyMatrix4(cam.matrixWorldInverse),v=new T.Vector4(...cp.normal.toArray(),cp.constant);\n  const a=cam.projectionMatrix.elements,b=new T.Vector4((Math.sign(v.x)+a[8])/a[0],(Math.sign(v.y)+a[9])/a[5],-1,(1+a[10])/a[14]);\n  v.multiplyScalar(2/v.dot(b));a[2]=v.x;a[6]=v.y;a[10]=v.z+1;a[14]=v.w;cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();\n  objs.forEach(o=>o.material.uniforms.img.value=rt.texture);\n  R.setRenderTarget(rt);R.render(S,cam);\n }\n mirrors.forEach(o=>o.visible=true)\n}\n// Batch static geometry. Preserve each texture's UVs, per-vertex fabric shading and alpha.\nfunction batch(p){\n p.updateWorldMatrix(true,true);const inv=p.matrixWorld.clone().invert(),bins=new Map(),skip=new Set(mirrors),billboards=[];\n p.traverseVisible(o=>{\n  if(o.isSprite){billboards.push(o);return}\n  if(!o.isMesh||o.isInstancedMesh||skip.has(o)||o.children.length||Array.isArray(o.material)||o.material.isShaderMaterial)return;\n  let g=o.geometry,m=o.material;if(!g.attributes.position||!g.attributes.normal)return;\n  let blend=m.isMeshStandardMaterial&&!m.vertexColors&&!m.map&&!m.transparent&&m.roughness===.72&&!m.bumpMap&&!m.emissive.getHex()&&m.metalness===0&&!m.flatShading&&m.side===0&&!m.alphaMap;\n  let std=blend?cached('std',()=>mat(0xffffff,{vertexColors:true})):m;\n  if(!bins.has(std))bins.set(std,[]);bins.get(std).push(o);\n });\n for(let [m,obs] of bins){\n  if(obs.length<2)continue;\n  let N=0,I=0;for(let o of obs){let g=o.geometry;N+=g.attributes.position.count;I+=g.index?g.index.count:g.attributes.position.count}\n  const xyz=new Float32Array(N*3),norm=new Float32Array(N*3),uv=new Float32Array(N*2),rgb=m.vertexColors?new Float32Array(N*3):null,ix=N>65534?new Uint32Array(I):new Uint16Array(I);\n  let start=0,offset=0,t=new V(),a=new T.Matrix4(),b=new T.Matrix3();\n  for(let o of obs){\n   const g=o.geometry,f=g.attributes,c=o.material.color,n=f.position.count;\n   a.multiplyMatrices(inv,o.matrixWorld);b.getNormalMatrix(a);\n   for(let j=0;j<n;j++){\n    t.fromBufferAttribute(f.position,j).applyMatrix4(a).toArray(xyz,(start+j)*3);\n    t.fromBufferAttribute(f.normal,j).applyMatrix3(b).normalize().toArray(norm,(start+j)*3);\n    if(f.uv){uv[(start+j)*2]=f.uv.getX(j);uv[(start+j)*2+1]=f.uv.getY(j)}\n    if(rgb){if(f.color)t.fromBufferAttribute(f.color,j).toArray(rgb,(start+j)*3);else c.toArray(rgb,(start+j)*3)}\n   }\n   let nidx=g.index?g.index.count:n,flipped=a.determinant()<0;\n   for(let j=0;j<nidx;j++){let v=flipped?j-j%3+2-j%3:j;ix[offset++]=start+(g.index?g.index.getX(v):v)}\n   start+=n;o.removeFromParent()\n  }\n  let g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(xyz,3));g.setAttribute('normal',new T.BufferAttribute(norm,3));g.setAttribute('uv',new T.BufferAttribute(uv,2));\n  if(rgb)g.setAttribute('color',new T.BufferAttribute(rgb,3));g.setIndex(new T.BufferAttribute(ix,1));mesh(p,g,m)\n }\n // Merge the small light halos into one draw call.\n if(billboards.length){\n  let xyz=[],rgb=[],rad=[];\n  for(let o of billboards){let v=o.getWorldPosition(new V()).applyMatrix4(inv),s=o.getWorldScale(new V()).x;xyz.push(...v.toArray());rgb.push(...o.material.color.clone().multiplyScalar(o.material.opacity).toArray());rad.push(s);o.removeFromParent()}\n  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.setAttribute('rad',new T.Float32BufferAttribute(rad,1));\n  let m=new T.ShaderMaterial({uniforms:{resolution:{value:800}},transparent:true,blending:T.AdditiveBlending,vertexColors:true,depthWrite:false,vertexShader:`attribute float rad;uniform float resolution;varying vec3 tint;void main(){vec4 v=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;gl_PointSize=clamp(rad*resolution*projectionMatrix[1][1]*.5/-v.z,1.,220.);tint=color;}`,fragmentShader:`varying vec3 tint;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(tint*pow(max(0.,1.-r),4.),1.);}`});\n  sparkleSets.push(m);add(p,new T.Points(g,m)).renderOrder=4;\n }\n}\nconst buffer=new T.WebGLRenderTarget(1,1,{depthTexture:new T.DepthTexture(1,1),samples:0});\nconst fx=new T.Scene(),fsCam=new T.OrthographicCamera(-1,1,1,-1,0,1);\nconst film=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{rgb:{value:buffer.texture},dep:{value:buffer.depthTexture},dim:{value:new T.Vector2(1,1)},lens:{value:new T.Vector2(1,1)},expGain:{value:1.074}},\nvertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,\nfragmentShader:`varying vec2 v;uniform vec2 dim,lens;uniform sampler2D dep;uniform sampler2D rgb;uniform float expGain;\nvec3 cameraPoint(vec2 q){\n float d=texture2D(dep,q).r;float z=.028*24./(24.-d*(24.-.028));\n return vec3((q*2.-1.)*z/lens,-z);}\nfloat hash(vec2 p){return fract(52.982*.01*fract(dot(p,vec2(.06711056,.00583715)))*100.);}\nvoid main(){\n vec2 px=1./dim;\n vec3 p=cameraPoint(v);\n vec3 a=cameraPoint(v+vec2(px.x,0.))-p,b=p-cameraPoint(v-vec2(px.x,0.));\n vec3 c=cameraPoint(v+vec2(0.,px.y))-p,d=p-cameraPoint(v-vec2(0.,px.y));\n vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));\n float ran=hash(gl_FragCoord.xy),ang=ran*6.283;\n vec2 dir=vec2(cos(ang),sin(ang));float oc=0.;\n vec3 light=vec3(0.);\n for(int i=0;i<18;i++){\n  float u=(float(i)+ran+.4)/18.;vec2 tap=dir*(1.55+(.245*dim.y*lens.y/max(-p.z,.7))*u*u)*px;\n  vec3 q=cameraPoint(v+tap)-p;float r=length(q);\n  oc+=max(dot(n,q)/(r+.0001)-.078,0.)*(1.-smoothstep(.0,.48,r));\n  if(i<10){vec3 glow=texture2D(rgb,v+dir*px*u*dim.y*.045).rgb;light+=max(glow-.72,0.)*.08;}\n  dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;\n }\n vec3 col=texture2D(rgb,v).rgb;\n vec3 blur=(texture2D(rgb,v+px*vec2(.65,.65)).rgb+texture2D(rgb,v+px*vec2(-.65,.65)).rgb+texture2D(rgb,v-px*vec2(.65,.65)).rgb+texture2D(rgb,v+px*vec2(.65,-.65)).rgb)*.25;\n col=mix(col,blur,clamp(length(col-blur),.08,.32));\n float ao=clamp(oc*(1.46/18.),0.,.61);\n col=col*(1.-ao)+light;\n vec2 q=(v-.5)*vec2(1.05,.99);col*=expGain*(1.03-dot(q,q)*.29);\n col=max(vec3(.0003),col);col=pow(col,vec3(.47));\n col=mix(vec3(dot(col,vec3(.21,.72,.07))),col,1.013);\n col=col*1.04-.029+vec3(.001,.002,.006)+(ran-.5)*.009;\n gl_FragColor=vec4(col,1.);}`});\nmesh(fx,new T.PlaneGeometry(2,2),film);\nlet budget=mobile?1020000:1800000;\n// One measured rectangle for rendering, ray picking and the interface. In a\n// sandboxed iframe use its own client area, never access the outer document.\nconst page17={w:0,h:0}\nfunction measure17(){\n const doc=document.documentElement,v=window.visualViewport\n const fit=v&&Math.abs(v.scale-1)<.01\n const w=Math.max(1,Math.round(fit&&v.width?Math.min(doc.clientWidth||innerWidth,v.width):(doc.clientWidth||innerWidth)))\n const h=Math.max(1,Math.round(fit&&v.height?Math.min(doc.clientHeight||innerHeight,v.height):(doc.clientHeight||innerHeight)))\n const css=getComputedStyle(doc),safe=side=>Math.max(0,parseFloat(css.getPropertyValue('--in17'+side))||0)\n const l=safe('l'),r=safe('r'),t=safe('t'),b=safe('b')\n const key=[w,h,l,r,t,b].join(',')\n if(page17.key===key)return false\n Object.assign(page17,{w,h,key})\n const sw=w-l-r,sh=h-t-b\n const compact=sw<940||sh<520\n const inset=compact?(sw<350?6:10):22\n const edge=compact?(sh<430?5:10):20\n const a=sw-2*inset, height=sh-2*edge, short=height<456, wide=a>=554\n const inline=short&&a>=451,one=a>=685||(short&&wide)\n const pad=compact?edge:22\n const dims={w,h,a,height,l:l+inset,r:r+inset,t:t+edge,b:b+pad}\n for(const [name,value] of Object.entries(dims))doc.style.setProperty('--'+name+'17',value+'px')\n doc.style.setProperty('--cx17',(w+l-r)/2+'px')\n doc.style.setProperty('--cy17',(h+t-b)/2+'px')\n const flags={apt17:compact,a17one:one,a17n:a<403,a17label:a>=349,a17xs:a<304,a17mini:a<260,\n    a17tour:a>=568,a17short:short,a17tiny:height<325,a17micro:height<255,a17row:inline,\n    a17icons:inline?a<533:a<309,a17wide:wide,a17portrait:w<=h*1.08}\n for(const [k,value] of Object.entries(flags))doc.classList.toggle(k,value)\n return true\n}\nmeasure17()\n\nfunction resize(){\n let scale=Math.min(2,devicePixelRatio||1.0,Math.sqrt(budget/(page17.w*page17.h)));\n let w=Math.round(scale*page17.w),h=Math.round(scale*page17.h);R.setSize(w,h,false);C.aspect=page17.w/page17.h;C.fov=C.aspect>.96?65:clamp(Math.max(65+(1/C.aspect-1)*19,360/Math.PI*Math.atan(.50/C.aspect)),68,109);\n C.updateProjectionMatrix();film.uniforms.dim.value.set(w,h);buffer.setSize(w,h);\n}\nfunction draw(time=0,low=false){\n C.updateMatrixWorld();film.uniforms.lens.value.set(C.projectionMatrix.elements[0],C.projectionMatrix.elements[5]);\n for(let m of sparkleSets){if(!soft&&m.uniforms.time)m.uniforms.time.value=time;m.uniforms.resolution.value=R.domElement.height}\n const x=C.position.x,z=C.position.z;\n const inKids=x>2.5, inKitchen=z<-2.25&&x<-1.1,inBed=z< -2.37&&x> -1.09;\n rooms[1].visible=!inBed;\n rooms[2].visible=!inKitchen&&!inKids;\n rooms[3].visible=!(inKitchen||inBed);\n reflections(low?2:3);\n if(x<2.36&&!frustum.intersectsBox(kidPortal))rooms[3].visible=false;\n if(z> -2.2&&!frustum.intersectsBox(bedPortal))rooms[2].visible=false;\n if(x> -1.14&&z>-.91&&!frustum.intersectsBox(kitchenPortal))rooms[1].visible=false;\n R.setRenderTarget(buffer);R.render(S,C);window.stats={...R.info.render};R.setRenderTarget(null);R.render(fx,fsCam);\n}\n\n;\nfunction pineTex(frost){\n let {g,t}=surface(512,256);\n function twig(x,y,ex,ey,r,depth){\n  let a=Math.atan2(ey-y,ex-x);g.lineCap='round';g.lineWidth=r;g.strokeStyle='#594133';g.beginPath();g.moveTo(x,y);g.lineTo(ex,ey);g.stroke();\n  for(let i=0;i<32;i++)for(let j of [-1,1]){\n   let f=(i+rand())/33,px=x+f*(ex-x),py=y+f*(ey-y);\n   let A=a+j*(.48+rand()*.78)*(1-f*.41),len=depth?25+rand()*18:12+rand()*17;\n   if(depth&&i%3===0)twig(px,py,px+cos(A)*(len*2.85*(1-f*.5)),py+sin(A)*(len*3*(1-f*.5)),2,0);\n   g.lineWidth=2+rand()*2;g.strokeStyle='hsl('+(113+noise(44))+' '+(22+rand()*24)+'% '+(13+rand()*26+f*7)+'%)';if(rand()<(frost?.31:.04))g.strokeStyle='rgba(215,228,237,.85)';\n   g.beginPath();g.moveTo(px,py);g.lineTo(px+cos(A)*len,py+sin(A)*len);g.stroke();\n  }}\n twig(0,128,480,118,5,1);return t}\nfunction fronds(p,mini=false){\n let pos=[],uv=[],rgb=[];\n function tri(a,b,c,at,bt,ct,lum){\n  pos.push(...a,...b,...c);uv.push(...at,...bt,...ct);for(let l of [lum*.68,lum,lum])rgb.push(l,l,l)}\n function leaf(a,b,w,roll,lum){\n  let aa=vec(a),bb=vec(b),d=bb.clone().sub(aa).normalize(),u=new V(d.z,0,-d.x).normalize().applyAxisAngle(d,roll).multiplyScalar(w);\n  let [A,B,E,D]=[aa.clone().sub(u),aa.clone().add(u),bb.clone().add(u),bb.clone().sub(u)].map(a=>a.toArray());\n  tri(A,D,E,[0,0],[1,0],[1,1],lum);tri(A,E,B,[0,0],[1,1],[0,1],lum)}\n function finish(){\n let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.computeVertexNormals();\n let m=new T.MeshBasicMaterial({map:cached('pine'+mini,()=>pineTex(mini)),alphaTest:.34,side:T.DoubleSide,vertexColors:true});\n return mesh(p,g,m)}\n return {leaf,finish}}\nconst sparkleSets=[];\nfunction sparkles(p,points){\n const g=new T.BufferGeometry(),pos=[],col=[],scale=[];\n for(let [x,y,z,clr,size] of points){pos.push(x,y,z);col.push(...new T.Color(clr).toArray());scale.push(size)}\n g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setAttribute('rad',new T.Float32BufferAttribute(scale,1));\n const m=new T.ShaderMaterial({uniforms:{time:{value:0},resolution:{value:800}},vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:`\n uniform float resolution,time;\n attribute float rad;\n varying vec3 hue;\n void main(){\n vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;\n gl_PointSize=clamp(rad*resolution*projectionMatrix[1][1]*.48/-mv.z,3.,112.);\n hue=color*(1.26+.43*sin(time*1.72+position.z*47.+position.y*14.));}`,fragmentShader:`\n varying vec3 hue;\n void main(){\n vec2 d=(gl_PointCoord-.5)*2.;float r=length(d);if(r>1.) discard;\n float f=pow(1.-r,4.)*.76+.57*exp(-r*22.)+2.7*(1.-smoothstep(.01,.105,r));\n gl_FragColor=vec4((hue+vec3(.55)*exp(-r*23.))*f,1.);\n }`});\n sparkleSets.push(m);let o=add(p,new T.Points(g,m));o.renderOrder=5;return o}\nconst navy=mat(0x162d65,{roughness:.16,metalness:.61}),champagne=mat(0xe9c992,{roughness:.21,metalness:.63}),pearl=mat(0xeae2d7,{roughness:.23,metalness:.4}),silverBall=mat(0xe4efff,{roughness:.135,metalness:.9});\nfunction star(p,c,x,y,z,r,arms=5){\n let s=new T.Shape();for(let i=0;i<2*arms;i++){let t=i*pi/arms,e=i%2?r*.46:r;s[i?'lineTo':'moveTo'](e*sin(t),e*cos(t))}\n return mesh(p,new T.ExtrudeGeometry(s,{depth:r*.09,bevelSegments:1,bevelThickness:r*.04,bevelSize:r*.04}),c,x,y,z)}\nfunction gift(p,x,z,w,h,d,c,band,a){\n let u=group(p,x,.006,z);u.rotation.y=a;\n shadow(u,0,0,w*1.63,d*1.64,.52,.005);box(u,c,0,h*.48,0,w,h*.955,d,.009);box(u,c,0,h*.943,0,w+.006,h*.14,d+.006,.004);\n for(let j=0;j<2;j++){let v=group(u);v.rotation.y=j*pi/2;box(v,band,0,h*.51,0,w*.13,h*1.023,(j?w:d)+.009);let o=mesh(v,new T.TorusGeometry(w*.093,w*.021,6,16),band,-w*.082,h+w*.066,0);o.scale.y=.5;o.rotation.z=-.42;o.clone();let q=o.clone();q.position.x*=-1;q.rotation.z=.42;v.add(q)}\n}\nfunction tree(p,x,z,height,mini=false){\n let u=group(p,x,0,z),a=fronds(u,mini),pts=[],h=height;\n let green=mat(0x112f24),colors=mini?[silverBall,0x458673,pearl,0x849e3a]:[navy,champagne,pearl,silverBall,navy];\n cyl(u,wood,0,.4*h,0,.008*h,.8*h,.031*h);shadow(u,0,0,h*.86,h*.78,.64);shadow(u,0,0,h*.60,h*.54,.5,.01);\n const rad=t=>h*(.013+.31*Math.pow(1-t,.80));\n let levels=mini?12:19;\n for(let i=0;i<levels;i++){\n let t=.085+.885*i/levels,r=rad(t),n=Math.ceil(6+r/h*46),yy=h*t;\n cyl(u,green,0,yy+.016*h,0,r*.27,.10*h,r*.63,13);\n for(let j=0;j<n;j++){\n let A=j*2*pi/n+i*2.4+noise(.14),cs=cos(A),sn=sin(A),l=r*(.94+noise(.21)),lo=h*(noise(.036)+.01*t);\n let base=[.06*l*cs,yy+.04*h,.06*l*sn],end=[l*cs,yy+lo,l*sn];\n for(let k=0;k<2;k++)a.leaf(base,end,h*.049,noise(.4)+k*1.32,.25+rand()*.37);\n for(let s of [-1,1])for(let f of [.52,.79]){\n let ang=A+s*(.22+rand()*.21);\n let pt=[l*(f-.23)*cs,yy+h*.014,l*(f-.23)*sn],tip=[l*(f+.18)*cos(ang),yy+lo+noise(.052*h)+.012*h,l*(f+.18)*sin(ang)];\n a.leaf(pt,tip,h*(.034+rand()*.014),noise(2.4),.38+rand()*.40)\n }\n }}\n for(let j=0;j<7;j++)a.leaf([0,h*.89,0],[.032*h*sin(j*6),h*(1-rand()*.03),.029*h*cos(j*6)],h*.024,j,.93);\n a.finish();\n for(let i=0;i<(mini?160:1340);i++){\n let t=.08+.902*rand(),r=rad(t)*(.79+rand()*.253),A=t*120+noise(3);\n pts.push([r*cos(A),h*t,r*sin(A),mini?0xffdda3:rand()<.35?0xffe7b6:rand()<.63?0x537aff:0xaacbff,h*(.025+.037*rand())])\n }\n sparkles(u,pts);\n const ornaments=mini?32:94;\n for(let i=0;i<ornaments;i++){\n let t=.11+.777*(1-Math.sqrt((i+.4)/ornaments)),A=i*2.399+noise(.21),r=rad(t)*(.937+noise(.106));\n let px=r*cos(A),pz=r*sin(A),sz=h*(.013+.015*rand()),y=t*h;\n let q=group(u,px,y,pz);q.rotation.y=pi/2-A;\n rod(q,brass,[0,sz*.93,0],[0,sz*1.6,-sz*.32],.0013,4);\n if(!mini&&i%8===2){\n  cyl(q,silverBall,0,0,0,sz*.45,sz*2,.002,7);\n  for(let j=0;j<8;j++)ball(q,pearl,0,-sz*(1+j*.21),0,sz*(.14-j*.009))\n }else if(!mini&&i%13===1){star(q,pearl,0,0,0,sz*1.36,6)}\n else{\n  ball(q,colors[i%5%colors.length],0,0,0,sz);cyl(q,brass,0,sz,0,sz*.24,sz*.22,sz*.25,8);\n  if(!mini){ball(q,lit(0xfffcf8),-sz*.32,sz*.57,sz*.764,sz*.109,sz*.068,sz*.076);\n  if(i%5===1)mesh(q,new T.TorusGeometry(sz,.0023,4,19),pearl).rotation.x=1.27}\n }}\n if(!mini){star(u,champagne,0,h*1.016,0,h*.036).rotation.y=.52;\n let b=group(u,0,0,0);for(let i=0;i<10;i++){let A=i*2.4;if(i===0||i===5||i===8)continue;gift(b,.53*cos(A),.53*sin(A),.23+rand()*.16,.12+rand()*.126,.21+rand()*.11,[0xece6da,0xc0ced9,0xc3b9ab][i%3],i%2?pearl:champagne,A)}\n }\n return u}\n\n;\nconst H=2.64, suite=group(S), shell=group(suite), sliding=group(suite,.35,0,-2.257), kidsDoor=group(suite,2.51,0,1.89);\nconst stoneGrey=mat(0xffffff,{map:brushed(512,512,'#8a807b'),roughness:.52});\nconst floorWhite=mat(0xf6f0e5,{roughness:.39}),slate=0x5d5552;\nfunction planks(){\n let {g,t}=surface(1536);g.fillStyle='#c8bfb6';g.fillRect(0,0,1536,1536);\n for(let i=0;i<16;i++){\n let off=rand()*768;for(let j=-1;j<2;j++){\n let x=off+j*768,y=i*96,l=rand()*5+81;\n g.save();g.beginPath();g.rect(x+.6,y+.55,767,95);g.clip();g.fillStyle='hsl(32 24% '+l+'%)';g.fillRect(x,y,768,96);\n let mx=x+rand()*680,my=y+rand()*96;\n for(let a=0;a<200;a++){\n let yl=rand()*96;g.beginPath();g.strokeStyle=rand()<.52?'rgba(75,41,20,'+(.008+rand()**3*.068)+')':'rgba(255,255,255,.132)';g.lineWidth=.2+rand()*2.2;\n for(let k=0;k<784;k+=8){let s=yl+sin(.056*yl+k*.015)*3;g.lineTo(x+k,y+s+9*sin(s*.07)*Math.exp(-((x+k-mx)**2)/2200)+noise(.4))}g.stroke()}\n for(let a=0;a<12;a++){g.beginPath();g.fillStyle='rgba(77,59,48,.072)';g.ellipse(mx+noise(24),my+noise(4),4+rand()*21,.4+rand()*2.3,noise(.2),0,2*pi);g.fill()}g.restore()}}\n grain(g,1536,1536,14);return t}\nconst plankMap=planks();\nfunction wallcover(pink=false,floral=false){\n let {g,t}=surface(768);g.fillStyle=pink?'#dfd0c8':floral?'#e4d8c8':'#f0e9e3';g.fillRect(0,0,768,768);\n for(let i=0;i<4700;i++){g.beginPath();g.fillStyle=i%2?'rgba(255,255,255,.042)':'rgba(130,87,73,.012)';g.ellipse(rand()*768,rand()*768,rand()*14,rand()*46,noise(1),0,7);g.fill()}\n if(floral){\n  function sprig(x,y,theta,len,n){\n   g.save();g.translate(x,y);g.rotate(theta);g.strokeStyle='rgba(117,103,87,.34)';g.lineWidth=len*.011;g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-len*.08,-len*.25,len*.1,-len*.59,0,-len);g.stroke();\n   if(n>0){for(let i=0;i<4;i++)sprig(0,-len*(.34+.16*i),(.34+rand()*.63)*(i%2?-1:1),len*(.32+rand()*.23),n-1)}\n   else for(let j=0;j<20;j++){g.fillStyle=['#afa49160','#96897646','#fffaedad','#fdf6e882'][j%4];g.beginPath();g.ellipse(noise(34),-len+noise(44),1.3+rand()*3,rand()*7+2,noise(4),0,7);g.fill()}g.restore()}\n  for(let i=0;i<7;i++)sprig(i*123,860+noise(170),noise(.48),480+rand()*270,3)\n }\n grain(g,768,768,16);return t}\nconst warm=wallcover(),pink=wallcover(true),silver=wallcover(false,true);\nfunction planeWithUV(p,map,x,y,z,w,h,yaw,ax,ay,ox=0,oy=0,opts={}){\n let t=map.clone();repeat(t,ax,ay);t.offset.set(ox,oy);t.needsUpdate=true;\n let o=mesh(p,plane,mat(0xffffff,{map:t,...opts}),x,y,z);o.rotation.y=yaw;o.scale.set(w,h,1);return o}\nconst roomRects=[[-2.4,-2.25,2.38,2.70],[-2.4,2.70,-.62,3.24],[-4,-4.82,-1.16,-2.25],[-4,-2.25,-2.4,-.92],[-1.04,-5.75,1.76,-2.37],[2.5,-2.83,5.58,2.47],[-.68,-2.37,.32,-2.25],[2.38,.95,2.5,1.89]];\nfunction floors(){\n for(let [a,b,c,d] of roomRects){\n let o=planeWithUV(shell,plankMap,(a+c)/2,0,(b+d)/2,c-a,d-b,0,(c-a)/2.96,(d-b)/2.96,a/2.96,-d/2.96,{roughness:.48});o.rotation.x=-pi/2;\n let top=mesh(shell,plane,mat(0xece7df,{roughness:.63}), (a+c)/2,H,(b+d)/2);top.scale.set(c-a,d-b,1);top.rotation.x=pi/2}\n}\nfunction wall(x,z,X,Z,tex=warm,by=0,ty=H,p=shell){\n let w=hypot(X-x,Z-z),h=ty-by,u=group(p,(x+X)/2,by,(z+Z)/2);u.rotation.y=Math.atan2(z-Z,X-x);\n let o=planeWithUV(u,tex,0,h/2,0,w,h,0,w/2.65,h/2.65,0,by/2.65);let a=tex===silver?.52:.81;o.material.roughness=a;\n if(by===0){box(u,0xe6ded4,0,.033,.007,w,.066,.014);obstacle(u,0,-.045,w+.002,.09)}\n if(ty===H)box(u,0xf5ede3,0,h-.008,.005,w,.016,.01);\n return u}\nfunction shellBuild(){\n floors();\n wall(-2.4,3.24,-2.4,-.92);wall(-2.4,-.92,-4,-.92);wall(-4,-.92,-4,-4.82);\n wall(-4,-4.82,-1.16,-4.82);wall(-1.16,-4.82,-1.16,-2.25);\n wall(-1.16,-2.25,-.68,-2.25);wall(.32,-2.25,2.38,-2.25);\n wall(-.68,-2.25,.32,-2.25,warm,2.24);\n wall(-1.04,-2.37,-1.04,-5.75);wall(-1.04,-5.75,1.76,-5.75);wall(1.76,-5.75,1.76,-2.37);\n wall(1.76,-2.37,.32,-2.37);wall(-.68,-2.37,-1.04,-2.37);wall(.32,-2.37,-.68,-2.37,warm,2.24);\n wall(2.38,-2.25,2.38,.95,silver);wall(2.38,.95,2.38,1.89,silver,2.06);wall(2.38,1.89,2.38,2.70);\n wall(2.38,2.70,-.62,2.70);wall(-.62,2.70,-.62,3.24);wall(-.62,3.24,-2.4,3.24);\n wall(2.5,2.47,2.5,1.89,pink);wall(2.5,1.89,2.5,.95,pink,2.06);wall(2.5,.95,2.5,-2.83,pink);wall(2.5,-2.83,5.58,-2.83,pink);wall(5.58,-2.83,5.58,2.47,pink);wall(5.58,2.47,2.5,2.47,pink);\n // White pocket door. The movable leaf overlaps a second panel.\n for(let x of [-.708,1.37])box(shell,floorWhite,x,1.136,-2.287,.056,2.272,.18);\n box(shell,floorWhite,.33,2.304,-2.29,2.14,.136,.208);\n box(shell,slate,.33,.007,-2.294,2.06,.014,.025);\n let fixed=group(shell,.83,0,-2.21);\n for(let u of [fixed,sliding]){\n  let f=mat(0xe1e5de,{transparent:true,opacity:u===fixed?.96:.86,roughness:.47,side:T.DoubleSide});\n  for(let k=0;k<4;k++)for(let j of [-1,1])box(u,f,.248*j,.294+.55*k,0,.474,.53,.009);\n  for(let j of [-.494,0,.494])box(u,floorWhite,j,1.119,0,.038,2.226,.036,.004);\n  for(let j=0;j<5;j++)box(u,floorWhite,0,.022+.55*j,0,1.016,.037,.039,.004);\n  for(let j of [-1,1]){box(u,polishedMetal,-.482,1.02,j*.023,.049,.169,.012,.005);box(u,slate,-.482,1.02,j*.03,.027,.123,.005,.004)}\n }\n for(let x of [-.681,.32])box(shell,floorWhite,x,1.11,-2.305,.026,2.22,.13);\n let entry=group(shell,-1.56,0,3.23);entry.rotation.y=pi;doorTrim(entry,1.02,true);\n let wc=group(shell,-2.397,0,1.609);wc.rotation.y=pi/2;doorTrim(wc,.775);\n let kidFrame=group(shell,2.44,0,1.42);kidFrame.rotation.y=-pi/2;doorTrim(kidFrame,.94,false,true);\n kidsDoor.rotation.y=-pi/2;doorLeaf(kidsDoor,.936);\n mirror(shell,-2.372,1.336,2.574,.84,1.76,.007,pi/2);\n box(shell,black,-2.393,1.336,2.574,.041,1.804,.879);\n for(let [x,z,r] of [[2.369,.783,-pi/2],[-.895,-2.24,0],[2.512,.79,pi/2]]){\n  let g=group(shell,x,0,z);g.rotation.y=r;box(g,slate,0,.898,0,.245,.084,.013,.006);for(let i=0;i<3;i++)box(g,0x645955,(i-1)*.075,.898,.01,.071,.068,.011,.003)}\n}\nfunction doorLeaf(p,w){let q=group(p,-w/2,0,0);box(q,stoneGrey,0,1.02,0,w,2.028,.039,.008);\n for(let side of [-1,1]){\n for(let y of [.61,1.53])box(q,mat(0x262026,{metalness:.48,roughness:.12}),0,y,.0204*side,w-.005,.092,.002);\n box(q,black,-w*.407,1,.028*side,.052,.059,.022,.005);box(q,black,-w*.407,1,.05*side,.022,.021,.062,.003);box(q,black,-w*.407+.055,1,.077*side,.134,.021,.023,.004)}}\nfunction doorTrim(p,w,main=false,empty=false){\n let sub=main?black:stoneGrey;\n for(let s of [-1,1])box(p,sub,s*(w/2+.028),1.04,0,.067,2.08,.16,.004);\n box(p,sub,0,2.075,0,w+.124,.069,.16,.004);\n if(main){\n box(p,floorWhite,0,1.02,.022,w,2.039,.044,.008);\n box(p,black,w*.422,1,.054,.091,.368,.043,.01);box(p,black,w*.422,1,.113,.039,.26,.088,.012);\n for(let i=0;i<3;i++)ball(p,polishedMetal,w*.422,1.323+i*.113,.046,.023,.023,.009)\n }else if(!empty)doorLeaf(group(p,w*.5,0,.037),w);\n}\nfunction spot(x,z){cyl(shell,polishedMetal,x,H-.012,z,.058,.02);cyl(shell,lit(0xfffaf3,1.64),x,H-.024,z,.045,.009);glow(shell,0xe4f2ff,x,H-.044,z,.37,.45)}\nfunction ceiling(){\n for(let z of [-1.84,-.74,.36,1.46]){spot(2.04,z);spot(2.89,z);spot(5.23,z)}\n for(let z of [-4.25,-3.15,-2.05,-1.27])spot(-3.14,z);\n for(let x of [-.35,.61,1.54])spot(x,2.016);\n spot(-1.55,2.72);\n for(let x of [-.77,1.47])spot(x,-2.725);\n}\n\n;\nfunction textile(color,rough=.9){\n let {g,t}=surface(256);g.fillStyle=color;g.fillRect(0,0,256,256);\n for(let i=0;i<256;i+=3){g.fillStyle='rgba(0,0,0,.052)';g.fillRect(0,i,256,1);g.fillStyle='rgba(255,255,255,.075)';g.fillRect(i,0,1,256)}\n grain(g,256,256,33);repeat(t,2);return mat(0xffffff,{map:t,bumpMap:t,bumpScale:.0018,roughness:rough})}\nfunction loungeRug(){\n let {g,t}=surface(1024,1450);g.fillStyle='#ded1c1';g.fillRect(0,0,1024,1450);\n function petal(x,y,s,r,c){g.save();g.translate(x,y);g.rotate(r);g.fillStyle=c;g.beginPath();g.moveTo(-s,0);g.quadraticCurveTo(0,-s*.75,s,0);g.quadraticCurveTo(0,s*.75,-s,0);g.fill();g.restore()}\n function flower(x,y,s){let cols=['#9d968c','#b2a898','#e6dac7','#928c84','#d3c4ae'];\n for(let i=0;i<8;i++){let a=pi*i/4;petal(x+s*cos(a),y+s*sin(a),s,a,cols[i%3]);petal(x+.77*s*cos(a),y+.77*s*sin(a),s*.61,a,cols[3])}\n g.beginPath();g.fillStyle=cols[4];g.arc(x,y,s*.4,0,7);g.fill()}\n for(let i=0;i<15;i++)for(let j=0;j<20;j++){\n let x=i*76,y=j*76;flower(x,y,(i+j)%2?16:9);\n for(let s of [-1,1])for(let n of [-1,1])petal(x+s*30,y+n*30,14,pi/4*s*n,'#847e7877')}\n for(let a of [9,20,25,61,73]){g.lineWidth=a===25?7:2;g.strokeStyle='#a99a88';g.strokeRect(a,a,1024-2*a,1450-2*a)}\n for(let i=45;i<=1406;i+=37){for(let j of [43,981])flower(j,i,9);if(i<980)for(let j of [43,1407])flower(i,j,9)}\n for(let i=0;i<30000;i++){g.fillStyle='rgba(244,235,219,'+(rand()*.36)+')';g.fillRect(rand()*1024,rand()*1450,rand()*17,rand()*9)}\n grain(g,1024,1450,48);let a=box(shell,mat(0xffffff,{map:t,roughness:1,bumpMap:t,bumpScale:.002}),.40,.010,-.381,2.1,.02,3.10);shadow(shell,.43,-.35,3.04,4.4,.22)\n}\nfunction couch(){\n let p=group(shell,2.35,0,-.725);p.rotation.y=-pi/2;\n let grey=textile('#7e7773'),dark=textile('#716964'),cream=textile('#fcf2dc'),blue=textile('#8595a3'),thread=0x938a84;\n obstacle(p,0,.49,2.70,.985);obstacle(p,.819,1.31,.976,.796);\n shadow(p,0,.47,4.1,1.85,.54,.026);shadow(p,.827,1.07,1.97,2.7,.58,.027);\n for(let i of [-1,1])for(let z of [.14,.855])cyl(p,black,i*1.25,.075,z,.049,.142);\n box(p,dark,0,.207,.506,2.636,.257,.946,.061);\n box(p,dark,0,.538,.13,2.619,.787,.214,.085);\n for(let k of [-1,1])box(p,grey,k*1.231,.397,.506,.248,.592,.998,.077);\n for(let k of [-1,0,1]){\n  let x=k*.735,chaise=k===1;\n  if(chaise){box(p,dark,x,.21,1.308,.77,.25,.71,.043);\n  for(let i of [-1,1])cyl(p,black,x+i*.32,.084,1.579,.04,.155)}\n  let sz=chaise?1.408:.732;box(p,grey,x,.393,.274+sz/2,.734,.208,sz,.085);\n  let u=group(p,x,.79,.263);u.rotation.x=-.19;\n  // lightly pinched back cushions\n  let g=roundGeo(.766,.697,.255,.114,25);let a=g.attributes.position;\n  for(let i=0;i<a.count;i++){let xx=a.getX(i),y=a.getY(i),z=a.getZ(i);let d=Math.hypot(xx,y);\n   if(z>0){z+=.066*Math.exp(-d*d*12)-.098*Math.exp(-d*d*91);z-=.022*Math.exp(-((Math.abs(xx)-Math.abs(y))**2)*3430)*Math.min(d*7,1)*Math.exp(-d*d*20)}a.setZ(i,z)}\n  g.computeVertexNormals();mesh(u,g,grey);ball(u,dark,0,0,.097,.014,.014,.012);\n  for(let i of [-1,1])wire(u,thread,[[i*.30,-.323,.027],[i*.381,-.222,.018],[i*.38,.24,.018],[i*.292,.337,.026]],.0025);\n }\n function pillow(x,y,z,w,h,c,t,a,n){\n let u=group(p,x,y,z);u.rotation.set(-.32,a,t);let b=box(u,c,0,0,0,w,h,.188,.089);\n if(n)for(let i=0;i<76;i++){let k=i*pi/38,l=cos(k),f=sin(k);ball(u,c,w*.476*Math.sign(l)*Math.sqrt(Math.abs(l)),h*.48*Math.sign(f)*Math.sqrt(Math.abs(f)),noise(.022),.032,.032,.018)}\n }\n pillow(-.957,.735,.527,.38,.406,blue,.12,.19);pillow(-.64,.728,.616,.392,.412,cream,.28,.24,1);pillow(-.892,.598,.752,.432,.285,blue,-.13,.37);\n let {g,t}=surface(384,512);g.fillStyle='#eddfc7';g.fillRect(0,0,384,512);\n for(let i=-1;i<34;i++)for(let j=-1;j<54;j++)for(let s of [-1,1]){\n  g.fillStyle='#cbbfae';g.beginPath();g.ellipse(i*12+3*s,j*10+2,2.75,6,.49*s,0,7);g.fill();\n  g.fillStyle='#f9efd6';g.beginPath();g.ellipse(i*12+3*s,j*10,2.35,5.47,.49*s,0,7);g.fill()}\n grain(g,384,512,24);\n let g1=new T.PlaneGeometry(1,1,45,46),a=g1.attributes.position;\n for(let i=0;i<a.count;i++){let v=a.getY(i)+.5,u=a.getX(i),edge=Math.max(0,Math.abs(u)-.366),end=Math.max(0,v-.697);\n let x=.745+clamp(u,-.368,.366)+Math.sign(u)*Math.min(.041,edge*.6),z=.965+Math.min(.72,v*1.08)-u*.106,y=.536-edge*1.4-end*1.15+.011*cos(36*u+3*v)+.012*sin(u*22-5*v);\n a.setXYZ(i,x+.011*cos(v*27),y,z+Math.min(.108,end*.52)+.014*sin(u*29))}\n g1.computeVertexNormals();mesh(p,g1,mat(0xffffff,{map:t,bumpMap:t,bumpScale:.006,side:T.DoubleSide}));\n let bag=group(p,1.003,.51,.629);bag.rotation.y=-.37;\n box(bag,0xb13571,0,.143,0,.216,.285,.10,.01);wire(bag,0x972360,[[-.067,.257,.052],[0,.352,.052],[.066,.257,.052]],.008);star(bag,champagne,0,.123,.051,.056)\n let u=group(p,1.53,0,.302);cyl(u,black,0,.377,0,.17,.018);\n for(let i=0;i<3;i++){let a=i*2*pi/3;rod(u,black,[.165*sin(a),0,.165*cos(a)],[.165*sin(a),.475,.165*cos(a)],.012)}\n cyl(u,mat(0xc9d2d6,{metalness:.68,roughness:.16}),-.052,.52,.014,.065,.258);\n ball(u,0x5c6644,.075,.436,.059,.054);for(let i=0;i<4;i++)rod(u,wood,[.067,.47,.06],[.06+noise(.097),.637,.06+noise(.064)],.003)\n}\nfunction closet(){\n let p=group(shell,.88,0,2.692);p.rotation.y=pi;\n box(p,0xd7c9b9,0,1.202,.294,2.982,2.402,.587);\n obstacle(p,0,.322,3,.654);shadow(p,0,.68,4.66,.25,.41);\n for(let i=0;i<4;i++){\n let x=(i-1.5)*.732,z=.621+.023*(i%2);\n box(p,floorWhite,x,1.218,z,.722,2.278,.037);\n if(!(i%2)){\n mirror(p,x,1.218,z+.024,.7,2.256,.006);\n let {t,g}=surface(256,812);\n function snow(x,y,r){\n  g.save();g.translate(x,y);g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=1.6;\n  for(let i=0;i<6;i++){g.rotate(pi/3);g.beginPath();g.moveTo(0,0);g.lineTo(0,r);g.moveTo(-r*.21,r*.79);g.lineTo(0,r*.58);g.lineTo(r*.21,r*.79);g.stroke()}g.restore()}\n for(let j=0;j<35;j++)snow(10+rand()*236,395+rand()*390,3+rand()*6);\n snow(122,335,15);g.strokeStyle='#fff';g.beginPath();g.moveTo(122,0);g.lineTo(122,320);g.stroke();\n g.fillStyle='#fffcf4';for(let j=0;j<14;j++){let x=rand()*235,y=i===0?788:629;g.beginPath();g.moveTo(x-17,y);g.lineTo(x,y-25-rand()*27);g.lineTo(x+17,y);g.fill()}\n let sign=mesh(p,plane,new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}),x,1.218,z+.029);sign.scale.set(.699,2.255,1);\n }\n for(let y of [.485,.952,1.418,1.88])box(p,floorWhite,x,y,z+.035,.724,.015,.013);\n for(let j of [-1,1])box(p,floorWhite,x+.359*j,1.191,z+.025,.018,2.386,.035);\n }\n for(let y of [.038,2.38])box(p,floorWhite,0,y,.639,2.988,.079,.075);\n for(let j of [-1,1])box(p,floorWhite,j*1.477,1.21,.638,.041,2.413,.066);\n box(p,0x96383a,1.13,2.477,.28,.482,.149,.397,.008);\n for(let i of [-1,1]){let u=group(p,-.783+i*.10,2.406,.522);cyl(u,floorWhite,0,.06,0,.048,.118,.074);ball(u,floorWhite,0,.141,0,.068,.073,.064);ball(u,black,0,.15,.035,.048,.05,.04)}\n}\n\n;\nfunction screenWall(){\n const p=group(shell,-2.393,0,-.116);p.rotation.y=pi/2;\n let glass=mat(0x171820,{metalness:.37,roughness:.165});\n box(p,black,0,1.49,.082,1.448,.828,.066,.015);box(p,glass,0,1.49,.117,1.42,.797,.009,.006);\n mirror(p,0,1.49,.124,1.42,.79,.004,0,.13);\n box(p,floorWhite,0,.514,.194,1.688,.34,.381,.01);obstacle(p,-.026,.218,1.788,.47);\n for(let i=0;i<3;i++){\n let x=(i-1)*.561;box(p,floorWhite,x,.514,.393,.555,.33,.02,.004);\n for(let k=0;k<37;k++)box(p,floorWhite,x-.266+k*.01475,.514,.406,.01,.321,.008,.003)}\n shadow(p,0,.183,2.4,.86,.37);wire(p,black,[[.534,1.108,.066],[.5,.922,.051],[.541,.712,.081]],.003);\n const a=fronds(p,true),pts=[];\n for(let i=0;i<172;i++){\n let x=-.823+rand()*1.309,y=.719+rand()*.07,z=.217+noise(.14);\n a.leaf([x,.72,.204],[x+noise(.26),y+.035+rand()*.13,z+noise(.313)],.054,noise(4),.84+rand()*.53);\n if(i%3===0)ball(p,i%2?pearl:silverBall,x,y+.05,z,.02+rand()*.028);\n pts.push([x,y+.059,z+.048,0xffd69a,.089+rand()*.057])\n }\n a.finish();sparkles(p,pts);\n const candle=mat(0xfdeac3);for(let x of [-.633,-.511,.292,.441,.59]){\n let h=.081+rand()*.113;cyl(p,candle,x,.685+h/2,.32,.037,h);bulb(p,0xffc270,x,.693+h,.32,.009)}\n for(let x of [-.74,-.62,-.51]){\n let h=.43+noise(.131);cyl(p,brass,x,.804,.135,.014,.261);cyl(p,pearl,x,.876+h/4,.135,.011,h/2);bulb(p,0xffb663,x,.877+h/2,.135,.01)}\n let m=group(p,.652,.809,.165);m.rotation.y=-.18;m.rotation.x=-.14;box(m,black,0,0,0,.284,.189,.04,.019);\n let {g,t}=surface(384,224);let grad=g.createLinearGradient(0,0,350,240);grad.addColorStop(0,'#1f3554');grad.addColorStop(1,'#6da4da');g.fillStyle=grad;g.fillRect(0,0,384,224);\n for(let i=0;i<190;i++){g.fillStyle='#c9dfff';g.beginPath();g.arc(rand()*384,rand()*224,rand()*2.2,0,7);g.fill()}\n g.textAlign='center';g.fillStyle='#f0f8ff';g.font='62px sans-serif';g.fillText('20:10',192,124);g.font='21px sans-serif';g.fillText('31  Д Е К А Б Р Я',192,167);\n let disp=mesh(m,plane,new T.MeshBasicMaterial({map:t}),0,0,.021);disp.scale.set(.266,.168,1);\n for(let i of [0,1]){\n let q=group(p,.934-.117*i,0,.168+i*.163);q.rotation.y=.23;q.scale.setScalar(i?.68:1);\n for(let f of [-1,1]){\n  rod(q,0x775541,[f*.057,.058,0],[f*.057,.294,0],.024);ball(q,0x5c4235,f*.057,.051,.035,.053,.05,.083);\n  ball(q,0x8e6949,f*.116,.326,.047,.03,.105,.04).rotation.z=f*.23;\n  wire(q,0x806344,[[f*.048,.557,0],[f*.11,.647,0],[f*.128,.732,.012]],.012);\n  rod(q,0x806344,[f*.102,.641,0],[f*.17,.688,.013],.011);ball(q,0x926f57,f*.11,.55,.01,.066,.031,.027).rotation.z=f*.35}\n ball(q,0xb99772,0,.327,0,.106,.157,.102);ball(q,0xaa8460,0,.515,0,.112,.103,.106);ball(q,0xdec7a1,0,.493,.086,.084,.061,.071);ball(q,0x432f2b,0,.531,.149,.032,.02,.021);\n cyl(q,creamWhite,0,.431,0,.097,.04,.117);box(q,creamWhite,.04,.345,.098,.05,.182,.02,.009);\n for(let f of [-1,1])ball(q,black,f*.052,.55,.09,.013);\n shadow(q,0,0,.53,.42,.42)}\n tree(p,-.035,.388,.427,true);\n}\nconst creamWhite=mat(0xf4e7d2);\nfunction chandelier(){\n let u=group(shell,.41,H,-.575);\n cyl(u,brass,0,-.03,0,.104,.052,.092);cyl(u,brass,0,-.204,0,.023,.34);\n for(let y of [-.124,-.18,-.294,-.351])ball(u,brass,0,y,0,.046,.038,.046);\n ball(u,champagne,0,-.394,0,.084,.022,.084);\n for(let i=0;i<8;i++){\n let a=i*pi/4,q=group(u);q.rotation.y=a;\n wire(q,brass,[[0,-.322,0],[.155,-.406,0],[.267,-.404,0],[.323,-.339,0],[.335,-.263,0]],.01);\n wire(q,brass,[[.04,-.34,0],[.138,-.308,0],[.155,-.24,0],[.121,-.247,0]],.006);\n cyl(q,brass,.335,-.234,0,.023,.075,.02);cyl(q,champagne,.335,-.27,0,.057,.015,.037);\n let b=bulb(q,0xffdf99,.335,-.166,0,.023);b.scale.y=.047;glow(q,0xffd99c,.335,-.16,0,.46,.51);\n for(let j=0;j<8;j++){\n let t=j/8;ball(q,silverBall,.335-.25*t,-.28-.076*sin(pi*t)+t*.054,0,.012)}\n for(let j=0;j<2;j++){let x=.153+j*.116,y=-.41+.024*j;\n rod(q,brass,[x,y,0],[x,y-.062,0],.002);mesh(q,new T.OctahedronGeometry(.021),silverBall,x,y-.081,0).scale.y=2;ball(q,lit(0xffefd8),x,y-.081,.019,.006)}\n }\n let loop=group(shell,-1.37,H-.18,1.22);cyl(loop,brass,0,.132,0,.115,.08);\n for(let j=0;j<3;j++){let r=.394-.09*j;\n let o=mesh(loop,new T.TorusGeometry(r,.012,8,80),brass,0,-.04+j*.028,0);o.rotation.set(pi/2+.24*j,0,j*.9);let l=mesh(loop,new T.TorusGeometry(r,.006,6,80),lit(0xffedcd),0,-.052+j*.028,0);l.rotation.copy(o.rotation)}\n for(let k=0;k<3;k++)rod(loop,brass,[0,.12,0],[.394*cos(k*2.094),-.038,.394*sin(k*2.094)],.002)\n}\nfunction mainRoom(){\n loungeRug();couch();closet();screenWall();chandelier();tree(shell,-1.292,.991,2.23);\n obstacle(shell,-1.292,.991,1.085,1.097);\n}\n\n;\nfunction kitchen(p){\n const PI=Math.PI,TAU=PI*2,cos=Math.cos,sin=Math.sin\n let seed=38172\n const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)\n const between=(a,b)=>a+(b-a)*rand()\n const ivory=mat(0xf6f1e7,{roughness:.25}),porcelain=mat(0xfffaf3,{roughness:.15})\n const shell=mat(0xfffdf5,{roughness:.165,metalness:.035}),linen=mat(0xece4d9,{roughness:.68})\n const edge=mat(0x70695e),graphite=mat(0x222328,{roughness:.27,metalness:.48})\n const steel=mat(0xb3b4b1,{metalness:.54,roughness:.245})\n const clear=mat(0xd0d5c7,{transparent:true,opacity:.23,roughness:.1,depthWrite:false})\n const content=mat(0x302019,{roughness:.26})\n function finish(t,color=0xffffff,roughness=.66,props={}){\n  t.anisotropy=4;t.needsUpdate=true\n  return mat(color,{map:t,roughness,...props})\n }\n function plane(q,m,x,y,z,w,h,yaw=0){\n  const panel=mesh(q,new T.PlaneGeometry(w,h),m,x,y,z)\n  panel.rotation.y=yaw;return panel\n }\n function lathe(q,m,x,y,z,path,n=20){\n  return mesh(q,new T.LatheGeometry(path.map(a=>new T.Vector2(...a)),n),m,x,y,z)\n }\n function tube(q,m,path,r,steps=12,sides=6,closed=false){\n  return mesh(q,new T.TubeGeometry(new T.CatmullRomCurve3(path.map(a=>new T.Vector3(...a)),closed),steps,r,sides,closed),m,0,0,0)\n }\n function torus(q,m,x,y,z,r,d,flat=true,res=24){\n  const o=mesh(q,new T.TorusGeometry(r,d,5,res),m,x,y,z)\n  if(flat)o.rotation.x=-PI/2\n  return o\n }\n const beadGeo=new T.IcosahedronGeometry(1,0),roundGeo=new T.SphereGeometry(1,10,7)\n function bead(q,m,x,y,z,r,ry=r,rz=r,round=false){\n  const a=mesh(q,round?roundGeo:beadGeo,m,x,y,z)\n  a.scale.set(r,ry,rz)\n  return a\n }\n function textureGrain(g,w,h,count,amount=1){\n  for(let i=0;i<count;i++){\n   g.fillStyle=rand()<.52?'#ffffff1d':'#372a2418'\n   g.fillRect(rand()*w,rand()*h,between(.35,2.1),between(.5,2.1)*amount)\n  }\n }\n function shaded(g,w,h,top,bottom){\n  const grad=g.createLinearGradient(0,0,0,h)\n  grad.addColorStop(0,top);grad.addColorStop(1,bottom);g.fillStyle=grad;g.fillRect(0,0,w,h)\n }\n function stroke(g,x,y,u,v,size,color){\n  g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.strokeStyle=color;g.lineWidth=size;g.stroke()\n }\n // The printed branches stop at the edge of the wide opening into the living room.\n {\n  const N=1024,{g,t}=surface(N,N)\n  shaded(g,N,N,'#e1e2dd','#ede7da')\n  for(let j=0;j<390;j++){\n   const x=N*rand(),y=N*rand(),a=between(7,104)\n   const f=g.createRadialGradient(x,y,0,x,y,a)\n   f.addColorStop(0,['#97aeb924','#f7eedf64','#b1a99c1a','#fffde85c'][j%4]);f.addColorStop(1,'#eee8df00')\n   g.fillStyle=f;g.fillRect(x-a,y-a,2*a,2*a)\n  }\n  g.lineCap='round'\n  const slate=['#718b9caf','#647f919c','#4f667c97','#96afb8b6','#b7c1bec7','#72949d86']\n  const glint=['#bc9850be','#ffefb9dd','#ebcd8dcc','#c6a567aa']\n  function leaf(x,y,theta,n,arr){\n   const a=cos(theta)*n,b=sin(theta)*n,side=between(.17,.36)\n   g.beginPath();g.moveTo(x,y)\n   g.quadraticCurveTo(x+a*.54-b*side,y+b*.54+a*side,x+a,y+b)\n   g.quadraticCurveTo(x+a*.55+b*side,y+b*.55-a*side,x,y)\n   g.fillStyle=arr[Math.floor(arr.length*rand())];g.fill()\n   if(n>11)stroke(g,x,y,x+a*.88,y+b*.88,.55,'#fffadaaf')\n  }\n  function twig(x,y,angle,length,width,depth,accent){\n   let a=angle,n=depth===2?18:depth===1?10:6\n   for(let j=0;j<n;j++){\n    a+=between(-.23,.23)\n    if(depth===2)a+=(-PI/2-a)*.16\n    const u=x+cos(a)*length/n,v=y+sin(a)*length/n\n    stroke(g,x,y,u,v,.31+width*(1-j/n*.79),accent?'#b49b69a1':'#6374878e')\n    if(width>1.3)stroke(g,x+.95,y,u+.95,v,.57,'#fff0b7bc')\n    if(depth>0&&j%2===0&&j>0){\n     const dir=j%4===0?-1:1\n     twig(u,v,a+dir*between(.51,1.12),length*(depth===2?between(.13,.239):between(.32,.54)),width*.48,depth-1,accent||rand()<.14)\n    }\n    if(!depth||depth===1&&j>6){\n     for(let q=0;q<2;q++){\n      let color=accent||rand()<.25?glint:slate\n      leaf(u+between(-2,2),v+between(-2,2),a+(q?-1:1)*between(.16,1.31),between(5,16),color)\n     }\n     if(rand()<.4){\n      g.fillStyle=rand()<.5?'#fff5cecc':'#ceaf76d5'\n      g.beginPath();g.arc(u+between(-9,9),v+between(-9,9),between(.8,2.5),0,TAU);g.fill()\n     }\n    }\n    x=u;y=v\n   }\n  }\n  for(let j=0;j<6;j++){\n   let x=j*220-5\n   twig(x,1129,-1.62,1280,3.8,2,false)\n   twig(x-87,620,-1.52,870,2.1,2,j%2===0)\n  }\n  textureGrain(g,N,N,59000)\n  plane(p,finish(t,0xfffcf4,.71,{bumpMap:t,bumpScale:.0016}),1.415,1.32,-.665,2.57,2.64,-PI/2)\n  box(p,ivory,1.406,.041,-.665,.018,.082,2.567,.003)\n }\n // Printed oak and broad, branching veins in the stone splashback.\n function oakSkin(upright){\n  const W=512,H=512,{g,t}=surface(W,H)\n  shaded(g,W,H,upright?'#dfd2bb':'#c3ab8d',upright?'#f0e5d0':'#d6bfa3')\n  if(!upright){g.translate(512,0);g.rotate(PI/2)}\n  for(let i=0;i<38;i++){\n   let x=rand()*W,b=between(9,65)\n   const f=g.createLinearGradient(x-b,0,x+b,0)\n   f.addColorStop(0,'#705a4800');f.addColorStop(.5,i%2?'#fffef623':'#7154441c');f.addColorStop(1,'#7f625300')\n   g.fillStyle=f;g.fillRect(x-b,0,b*2,H)\n  }\n  for(let i=0;i<1050;i++){\n   const x=rand()*W,top=rand()*650-210,phase=x*.084\n   g.beginPath()\n   for(let y=top;y<top+187;y+=8){\n    const shift=1.83*cos(y*.026+phase)+.95*sin(y*.039+phase*2)+.4*rand()\n    g.lineTo(x+shift,y)\n   }\n   g.lineWidth=between(.26,1.41);g.strokeStyle=i%3?'#7b624915':'#fffefa28';g.stroke()\n  }\n  for(let i=0;i<12;i++){\n   let x=rand()*512,y=rand()*512\n   for(let j=0;j<4;j++){\n    g.beginPath();g.ellipse(x,y,2+j*1.6,4+j*5.5,.025,0,TAU)\n    g.lineWidth=.85;g.strokeStyle='#9174592f';g.stroke()\n   }\n  }\n  textureGrain(g,W,H,8300,1.8)\n  return finish(t,0xffffff,.47,{bumpMap:t,bumpScale:.0012})\n }\n const ash=oakSkin(true),worktop=oakSkin(false)\n function marble(){\n  const {g,t}=surface(1280,384)\n  shaded(g,1280,384,'#bbbcb9','#eeeae2')\n  g.lineCap='round'\n  function vein(x,y,angle,length,wide,depth){\n   let a=angle\n   for(let i=0;i<42;i++){\n    a+=between(-.32,.32)+.23*(angle-a)\n    const w=wide*(.35+.59*Math.abs(sin(x*.01+y*.027)))+1\n    let u=x+cos(a)*length/42,v=y+sin(a)*length/42\n    for(let [s,col] of [[2.55,'#65708513'],[1.46,'#5960702f'],[.82,'#61606d3e'],[.44,'#44475438']])stroke(g,x,y,u,v,s*w,col)\n    stroke(g,x,y-1,u,v-1,.82,'#43465267')\n    if(depth&&rand()<.115)vein(x,y,a+(rand()>.5?1:-1)*between(.69,1.37),length*between(.21,.56),wide*between(.11,.45),depth-1)\n    x=u;y=v\n   }\n  }\n  for(const [x,y,a,l,w] of [[-60,47,.61,478,16],[161,-48,.745,420,9],[284,-52,.807,712,26],[651,-58,.46,723,28],[880,-29,.864,490,19],[933,260,-.591,540,11],[1320,191,3.39,403,4]])vein(x,y,a,l,w,2)\n  textureGrain(g,1280,384,21500)\n  return finish(t,0xfffdf8,.27)\n }\n const slab=marble()\n const base=group(p,-1.42,0,1.95);base.rotation.y=PI/2\n const total=3.63,run=2.404,counter=.9\n obstacle(base,total/2,.304,total,.628)\n const door=(x,y,w,h,depth=.595,m=shell)=>box(base,m,x,y,depth-.009,w-.004,h-.004,.018,.002)\n function handle(x,y,length,vertical=false,d=.595){\n  let a=vertical?0:length/2,b=vertical?length/2:0\n  for(let side of [-.79,.79]){\n   rod(base,black,[x+a*side,y+b*side,d],[x+a*side,y+b*side,d+.028],.0042)\n  }\n  rod(base,graphite,[x-a,y-b,d+.028],[x+a,y+b,d+.028],.0068,10)\n }\n box(base,edge,total/2,.057,.287,total,.114,.499)\n box(base,ivory,total/2,.057,.541,total-.01,.109,.016)\n box(base,edge,(run+.59)/2,.484,.293,run-.59,.751,.562)\n box(base,edge,.295,.418,.293,.59,.618,.562)\n box(base,edge,.296,.783,.561,.592,.161,.026)\n box(base,shell,.017,.79,.292,.022,.16,.558)\n for(let [a,b] of [[0,.606],[.606,1.071],[1.071,1.491],[2.109,run]]){\n  door((a+b)*.5,.483,b-a,.752)\n  if(a===1.071)handle(a+.044,.739,.17,true)\n  else if(a!==0)handle((a+b)/2,.811,.162)\n }\n for(let [y,h] of [[.244,.27],[.497,.236],[.736,.242]]){\n  door(1.8,y,.618,h);handle(1.8,y+h*.5-.045,.186)\n }\n for(let i=0;i<5;i++){\n  const w=run/5\n  box(base,ash,w*(i+.5),1.868,.178,w-.003,.755,.33,.0016)\n }\n box(base,linen,run/2,1.49,.175,run-.013,.012,.327)\n box(base,lit(0xfff4d8,.95),run/2,1.478,.314,run-.05,.006,.014)\n for(let j=0;j<3;j++){\n  const w=run/3\n  box(base,shell,w*(j+.5),2.423,.301,w-.003,.345,.581,.002)\n }\n box(base,slab,run/2,1.191,.012,run,.59,.017)\n box(base,slab,.011,1.191,.311,.015,.59,.592)\n box(base,ivory,run/2,.914,.026,run,.025,.024,.004)\n // Both worktop and sink have real cut-outs so the porcelain bowl stays recessed.\n const sx=.33,sz=.331,sinkRadius=.194\n const contour=new T.Shape()\n contour.moveTo(0,0);contour.lineTo(0,-.619);contour.lineTo(run,-.619);contour.lineTo(run,0);contour.closePath()\n const hole=new T.Path();hole.absarc(sx,-sz,sinkRadius,0,TAU,true);contour.holes.push(hole)\n const topGeo=new T.ExtrudeGeometry(contour,{depth:.039,bevelEnabled:false,curveSegments:26}),uv=topGeo.attributes.uv,v=topGeo.attributes.position\n for(let j=0;j<v.count;j++)uv.setXY(j,v.getX(j)/run,.5-v.getY(j)*.8)\n topGeo.rotateX(-PI/2)\n mesh(base,topGeo,worktop,0,counter-.039,0)\n lathe(base,ivory,sx,counter,sz,[[.001,-.157],[.053,-.156],[.117,-.147],[.155,-.128],[.173,-.079],[.179,-.004],[.183,.008],[.2,.015],[.224,.011],[.228,.001],[.227,-.004],[.21,-.012]].reverse(),40)\n cyl(base,steel,sx,.747,sz,.037,.008,.037,20)\n cyl(base,graphite,sx,.7514,sz,.027,.001)\n for(let i=0;i<6;i++)bead(base,steel,sx+.017*cos(i*TAU/6),.753,sz+.017*sin(i*TAU/6),.003)\n cyl(base,polishedMetal,sx,counter+.057,.083,.013,.105)\n cyl(base,porcelain,sx,.938,.083,.018,.074)\n tube(base,polishedMetal,[[sx,.99,.083],[sx,1.11,.083],[sx,1.168,.112],[sx,1.191,.171],[sx,1.165,.222],[sx,1.118,.241]],.011,18,8)\n cyl(base,steel,sx,1.104,.241,.015,.026)\n cyl(base,black,sx,1.091,.241,.012,.003)\n rod(base,steel,[sx+.01,.944,.083],[sx+.079,.971,.083],.006)\n bead(base,steel,sx,.861,sz-.171,.013,.013,.004,true)\n const mint=mat(0x1e9083,{roughness:.21})\n box(base,mint,.111,.997,.089,.079,.186,.06,.015)\n cyl(base,mint,.111,1.105,.089,.018,.033)\n box(base,mint,.134,1.127,.089,.069,.011,.014,.003)\n box(base,0x514561,.201,.915,.082,.086,.029,.063,.006)\n shadow(base,.124,.091,.26,.24,.55,.901)\n // Upright integrated refrigerator and the white enamel oven column.\n const ax=run+.3,fx=run+.913\n box(base,edge,run+.612,1.355,.285,1.222,2.482,.561)\n box(base,shell,run+.002,1.355,.29,.016,2.478,.579)\n box(base,shell,total-.01,1.355,.29,.019,2.478,.579)\n for(let x of [ax,fx])door(x,2.423,x===ax?.6:.626,.345)\n door(fx,.485,.626,.75);door(fx,1.554,.626,1.378)\n handle(fx-.282,1.015,.204,true);handle(fx-.282,.718,.204,true)\n for(let sign of [-1,1]){\n  door(ax+sign*.15,1.797,.30,.897)\n  handle(ax+sign*.029,1.498,.206,true)\n }\n door(ax,.19,.6,.16)\n for(let [y,h] of [[.587,.629],[1.125,.441]]){\n  box(base,graphite,ax,y,.585,.597,h,.038,.004)\n  box(base,porcelain,ax,y,.607,.592,h-.018,.008,.003)\n }\n const glass=(()=>{\n  let {t,g}=surface(256,192)\n  shaded(g,256,192,'#202938','#10151c')\n  for(let i=0;i<4;i++){\n   for(let j=0;j<20;j++){\n    const x=22+26*i+4*sin(j*.1+i)\n    g.fillStyle='#8495d26a';g.fillRect(x,j*10+3,1.6,1.7)\n   }\n  }\n  g.fillStyle='#bec9ff0e';g.beginPath();g.moveTo(0,20);g.lineTo(256,90);g.lineTo(256,185);g.lineTo(0,123);g.fill()\n  return finish(t,0xffffff,.13)\n })()\n for(let [x,y,w,h] of [[ax-.04,1.122,.337,.218],[ax,.541,.422,.33]]){\n  box(base,black,x,y,.612,w+.01,h+.01,.004,.002)\n  plane(base,glass,x,y,.6145,w,h)\n }\n for(let [x,y] of [[ax-.174,.843],[ax+.174,.843],[ax+.228,1.189]]){\n  rod(base,graphite,[x,y,.61],[x,y,.623],.026,18)\n  rod(base,polishedMetal,[x,y,.624],[x,y,.638],.022,18)\n  box(base,black,x,y+.012,.639,.002,.013,.002)\n }\n for(let [x,y] of [[ax,.844],[ax+.223,1.256]]){\n  box(base,graphite,x,y,.613,.077,.029,.005,.002)\n  for(let j of [-2,-1,1,2])box(base,lit(0xcce3ff),x+j*.009,y,.616,.003,.009,.001)\n }\n for(let d of [-1,1])rod(base,steel,[ax+d*.217,.755,.612],[ax+d*.217,.755,.67],.011)\n rod(base,steel,[ax-.225,.755,.67],[ax+.225,.755,.67],.013)\n function sheet(q,m,n,k,fn){\n  const geom=new T.PlaneGeometry(1,1,n,k),a=geom.attributes.position\n  for(let y=0;y<=k;y++)for(let x=0;x<=n;x++)a.setXYZ(y*(n+1)+x,...fn(x/n,y/k))\n  geom.computeVertexNormals()\n  m.side=T.DoubleSide\n  return mesh(q,geom,m,0,0,0)\n }\n {\n  const {t,g}=surface(256,256)\n  g.fillStyle='#e7d4be';g.fillRect(0,0,256,256);textureGrain(g,256,256,17300)\n  for(let i of [211,218,222,230,251])stroke(g,0,i,256,i,i===218?4:1.75,'#b3a28a')\n  sheet(base,finish(t,0xffffff,.9,{bumpMap:t,bumpScale:.001}),32,22,(u,v)=>[ax+(u-.49)*(.395-.021*v),.771-.311*v+.007*v*sin(18*u),.669+.021*Math.min(v*26,1)+.01*v*cos(42*u)])\n }\n // Black ceramic hob, inset graphite outlet, tea things and citrus.\n box(base,steel,1.795,.903,.34,.593,.007,.518,.003)\n box(base,glass,1.795,.908,.34,.589,.006,.514,.002)\n for(let i=0;i<4;i++)torus(base,graphite,1.795+(i%2?.14:-.14),.911,.32+(i<2?.11:-.11),i%3?.079:.096,.00082)\n for(let j=0;j<8;j++)box(base,edge,1.722+j*.022,.9115,.558,.009,.001,.002)\n box(base,edge,2.116,1.12,.026,.186,.081,.013,.004)\n for(let i=0;i<2;i++)rod(base,graphite,[2.07+i*.088,1.12,.034],[2.07+i*.088,1.12,.036],.026,12)\n tube(base,black,[[2.158,1.12,.038],[2.173,1.079,.088],[2.214,.913,.081],[2.099,.915,.129]],.004)\n const gold=mat(0xc19d5f,{metalness:.5,roughness:.27}),drink=mat(0x958972,{roughness:.23})\n for(let i=0;i<2;i++){\n  const m=i?porcelain:gold,k=group(base,i?2.104:1.114,.901,i?.192:.154)\n  k.rotation.y=i?.47:0\n  shadow(k,0,0,.39,.39,.52,.001)\n  lathe(k,clear,0,0,0,[[.068,.022],[.084,.034],[.085,.102],[.073,.18],[.055,.199],[.055,.219]],24)\n  cyl(k,i?drink:content,0,.037,0,.08,.046,.078)\n  cyl(k,m,0,.018,0,.079,.031,.081)\n  cyl(k,i?black:edge,0,.004,0,.082,.008)\n  cyl(k,m,0,.212,0,.057,.032)\n  cyl(k,i?black:steel,0,.231,0,.052,.009)\n  tube(k,i?graphite:gold,[[.051,.207,0],[.103,.196,0],[.124,.126,0],[.116,.061,0],[.071,.029,0]],i?.016:.006)\n  if(i)tube(k,steel,[[.06,.217,0],[.12,.197,0],[.137,.128,0],[.131,.064,0],[.08,.031,0]],.006)\n }\n const red=mat(0xad2535)\n lathe(base,linen,2.307,.9,.159,[[.054,.003],[.061,.012],[.064,.161],[.049,.182],[.059,.208],[.063,.249],[.057,.289],[.022,.33],[.021,.349]],18)\n cyl(base,red,2.307,1.248,.159,.024,.027)\n for(let y of [.976,.987,1.061,1.068])cyl(base,red,2.307,y,.159,.0645,.004)\n shadow(base,2.307,.159,.266,.266,.51,.901)\n cyl(base,graphite,2.331,.938,.487,.034,.075,.039)\n cyl(base,gold,2.331,.982,.487,.022,.014)\n for(let i=0;i<5;i++)rod(base,content,[2.331,.98,.487],[2.33+.108*cos(i*2.7),1.166+rand()*.05,.48+.064*sin(i*2.7)],.002,4)\n shadow(base,2.331,.487,.159,.159,.56,.901)\n lathe(base,porcelain,1.036,.9,.312,[[.022,.001],[.039,.014],[.044,.059],[.042,.105],[.037,.107],[.036,.025],[.001,.018]],24)\n torus(base,gold,1.036,1.006,.312,.04,.0014)\n tube(base,porcelain,[[1.076,.986,.312],[1.105,.971,.312],[1.107,.941,.312],[1.073,.922,.312]],.006)\n shadow(base,1.036,.312,.176,.167,.6,.902)\n box(base,porcelain,.813,.901,.265,.093,.001,.204).rotation.y=-.396\n const oranges=[mat(0xf89317),mat(0xe77106),mat(0xf9a82a)],leaf=mat(0x485832)\n function orange(q,x,y,z,r){\n  bead(q,oranges[Math.floor(rand()*3)],x,y,z,r,.89*r,r,true)\n  bead(q,leaf,x,y+.885*r,z,.16*r,.045*r,.167*r)\n  if(rand()<.38)bead(q,leaf,x-.47*r,y+.955*r,z,.62*r,.061*r,.25*r).rotation.z=-.23\n }\n lathe(base,clear,.927,.9,.131,[[.029,0],[.003,.009],[.005,.046],[.059,.078],[.066,.133]],18)\n for(let i=0;i<4;i++)orange(base,.925+.03*cos(2*i),.992+.015*i,.13+.03*sin(2*i),.026)\n shadow(base,.927,.131,.18,.18,.58,.902)\n const blue=mat(0x0b468b,{roughness:.66})\n box(base,blue,.422,.511,.645,.278,.364,.099,.022)\n for(let a of [-1,1])tube(base,blue,[[.373,.684,.66+a*.022],[.415,.844,.614],[.492,.684,.66+a*.022]],.009)\n rod(base,steel,[.418,.848,.593],[.418,.848,.636],.007)\n for(let j=0;j<23;j++){\n  const x=.422+between(-.117,.117),y=.363+rand()*.284\n  for(let k=0;k<3;k++)rod(base,linen,[x+.008*cos(k*PI/3),y+.008*sin(k*PI/3),.695],[x-.008*cos(k*PI/3),y-.008*sin(k*PI/3),.695],.00092,3)\n }\n // Window, translucent drawn voiles, velvet outer panels and beaded blue curtain lights.\n {\n  const wx=.268\n  nightWindow(p,wx,1.525,-1.936,2.067,1.732)\n  for(const x of [wx-1.024,wx-.308,wx+.36,wx+1.024])box(p,ivory,x,1.528,-1.894,.062,1.792,.074)\n  for(const y of [.663,2.383])box(p,ivory,wx,y,-1.894,2.112,.084,.074)\n  box(p,ivory,wx,.637,-1.839,2.144,.035,.177,.006)\n  box(p,ivory,wx,2.604,-1.724,2.225,.028,.164,.004)\n  const {t,g}=surface(256,256)\n  g.fillStyle='#eeeef2';g.fillRect(0,0,256,256)\n  for(let i=0;i<256;i+=2){\n   stroke(g,i,0,i,256,.52,'#63567126')\n   stroke(g,0,i,256,i,.52,'#70625d1f')\n  }\n  textureGrain(g,256,256,7900)\n  t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(3.4,8)\n  const navy=finish(t,0x283252,.83,{bumpMap:t,bumpScale:.0018})\n  const veil=finish(t,0xf5f2e9,.85,{bumpMap:t,bumpScale:.0013,transparent:true,opacity:.834,depthWrite:false})\n  function drape(lo,hi,phase,folds,dark){\n   const z=dark?-1.666:-1.754\n   let c=sheet(p,dark?navy:veil,folds*11,18,(u,v)=>{\n    const a=folds*TAU*u+phase+.22*sin(4*v+phase+u*5)+.19*sin(u*15)\n    return [lo+(hi-lo)*u+v*.013*sin(u*16+phase+2*v),\n            2.586-2.565*v-.01*cos(a)*Math.pow(v,6)+.012*sin(a)*Math.pow(1-v,8),\n            z+(.041+.011*sin(v*4+u*12))*cos(a)+.008*sin(2*a+.04*v)+.006*sin(6*v+u*23)]\n   })\n   if(!dark)c.renderOrder=1\n   for(let j=0;j<folds;j++)box(p,ivory,lo+(hi-lo)*(j+.5)/folds,2.582,z,.019,.041,.013)\n   shadow(p,(lo+hi)/2,z,1.49*(hi-lo),.39,.51)\n  }\n  drape(-.408,.34,1.28,5,false);drape(.328,1.077,.51,5,false)\n  drape(-.8,-.275,2.36,4,true);drape(.893,1.384,2.1,4,true)\n  obstacle(p,.273,-1.767,2.188,.31)\n  const W=896,H=1152,{g:ctx,t:lights}=surface(W,H)\n  for(let i=0;i<13;i++){\n   const off=i*70.8+22,h=between(1091,1157),a=between(0,TAU)\n   function xat(y){return off+3*cos(y*.008+a)+2*sin(y*.015+a*3)+y*.003*sin(a)}\n   for(let y=2;y<h;y+=12)stroke(ctx,xat(y),y,xat(y+12),y+12,.87,'#41548455')\n   for(let y=38+rand()*12;y<h;y+=between(20,25)){\n    const x=xat(y),rad=between(8,21),hot=rand()<.16\n    let grad=ctx.createRadialGradient(x,y,0,x,y,rad)\n    grad.addColorStop(0,'#ddfaffff');grad.addColorStop(.095,'#95c9fffa');grad.addColorStop(.25,'#4279ffc1')\n    grad.addColorStop(.53,'#344dff50');grad.addColorStop(1,'#295dff00')\n    ctx.fillStyle=grad;ctx.fillRect(x-rad,y-rad,rad*2,rad*2)\n    if(hot){\n     stroke(ctx,x-14,y,x+14,y,.93,'#7ebdffaa')\n     stroke(ctx,x,y-6,x,y+6,.86,'#92d3ff94')\n    }\n    ctx.fillStyle='#e2f5ff';ctx.beginPath();ctx.arc(x,y,hot?1.84:1.28,0,TAU);ctx.fill()\n   }\n  }\n  const scatter=new T.MeshBasicMaterial({map:lights,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide})\n  plane(p,scatter,.277,1.322,-1.591,2.155,2.51).renderOrder=3\n  // Reflect the same LED strings in the white lacquer at grazing angles.\n  // A single ray/plane intersection keeps the effect aligned without another render.\n  shell.onBeforeCompile=shader=>{\n   p.updateWorldMatrix(true,false)\n   shader.uniforms.kitchenView={value:p.matrixWorld.clone().invert()}\n   shader.uniforms.kitchenLeds={value:lights}\n   shader.vertexShader='varying vec3 kitchenPosition;\\nuniform mat4 kitchenView;\\n'+shader.vertexShader.replace(\n    '#include <project_vertex>','#include <project_vertex>\\n kitchenPosition=(kitchenView * modelMatrix * vec4(transformed,1.0)).xyz;')\n   shader.fragmentShader='varying vec3 kitchenPosition;\\nuniform mat4 kitchenView;\\nuniform sampler2D kitchenLeds;\\n'+shader.fragmentShader.replace(\n    '#include <opaque_fragment>',`\n    vec3 incomingKitchen = -normalize(vViewPosition);\n    vec3 rayKitchen = mat3(kitchenView)*inverseTransformDirection(reflect(incomingKitchen,normal),viewMatrix);\n    float reachKitchen = (kitchenPosition.z+1.591)/max(.001,-rayKitchen.z);\n    vec2 curtainUv = (kitchenPosition.xy+rayKitchen.xy*reachKitchen-vec2(.277,1.322))/vec2(2.155,2.51)+.5;\n    vec4 lightsKitchen = texture2D(kitchenLeds,curtainUv);\n    float edgeKitchen = max(abs(curtainUv.x-.5),abs(curtainUv.y-.5));\n    float sheenKitchen = (1.-smoothstep(.48,.5,edgeKitchen))*smoothstep(.05,.4,-rayKitchen.z);\n    outgoingLight += sheenKitchen*.54*lightsKitchen.a*lightsKitchen.rgb;\n    #include <opaque_fragment>`)\n  }\n  // The arc floor lamp next to the deep blue drape.\n  const lamp=group(p,1.26,0,-1.395)\n  shadow(lamp,0,0,.446,.423,.51)\n  cyl(lamp,graphite,0,.017,0,.122,.034,.128,32)\n  tube(lamp,graphite,[[0,.03,0],[0,1.33,0],[-.013,1.575,.019],[-.076,1.69,.097],[-.16,1.674,.185],[-.176,1.624,.198]],.009,27,7)\n  const shade=group(lamp,-.176,1.646,.198)\n  shade.rotation.z=.188\n  cyl(shade,brass,0,-.041,0,.038,.081,.039)\n  cyl(shade,graphite,0,-.093,0,.052,.026,.057)\n  for(let i=0;i<29;i++){\n   let x=cos(i*TAU/29),z=sin(i*TAU/29)\n   tube(shade,graphite,[[.048*x,-.094,.048*z],[.103*x,-.116,.103*z],[.137*x,-.16,.137*z],[.148*x,-.211,.148*z]],.0026,5,4)\n  }\n  torus(shade,graphite,0,-.211,0,.148,.005,true,36)\n  bead(shade,linen,0,-.151,0,.035,.057,.035,true)\n }\n // Crossed satin brass ring chandelier, with separate opal diffusers.\n {\n  const joint=group(p,.744,2.633,-.433)\n  cyl(joint,graphite,0,-.023,0,.115,.046,.115,32)\n  cyl(joint,brass,0,-.049,0,.105,.006,.105,32)\n  const lamps=lit(0xe9f9ff,1.57)\n  for(let [r,h,tilt,twist] of [[.382,.268,.095,-.21],[.422,.381,.51,.86],[.363,.384,-.512,1.53]]){\n   const ring=group(joint,0,-h,0)\n   ring.rotation.order='YXZ';ring.rotation.y=twist;ring.rotation.x=tilt\n   torus(ring,gold,0,0,0,r,.014,true,64)\n   torus(ring,lamps,0,-.006,0,r-.006,.0115,true,64)\n   for(let j=0;j<3;j++){\n    const a=j*TAU/3+.21\n    const to=new T.Vector3(cos(a)*r,.01,sin(a)*r).applyEuler(ring.rotation)\n    rod(joint,steel,[.076*cos(a-twist),-.05,.076*sin(a-twist)],[to.x,to.y-h,to.z],.00145,5)\n    if(j===0)glow(joint,0xbbd8ff,to.x,to.y-h-.023,to.z,.393,.24)\n   }\n  }\n }\n // Ebonized steel base and an oval, three-part extending tabletop.\n const tx=.856,tz=-.415,table=group(p,tx,0,tz),ty=.788,rx=.493,rz=.665\n obstacle(table,0,0,.895,1.204)\n shadow(table,0,0,1.57,1.89,.34)\n for(let side of [-1,1]){\n  const o=group(table,0,0,0);o.rotation.y=side*.57\n  for(let k of [-1,1]){\n   const z=.326*k,x=.034*side\n   const leg=box(o,graphite,x,.373,0,.039,.918,.064,.006)\n   leg.rotation.x=-k*.702\n   box(o,black,x,.019,z,.049,.037,.086,.005)\n   shadow(o,x,z,.182,.266,.69)\n  }\n }\n box(table,graphite,0,.713,0,.469,.074,.673,.013)\n function oval(m,y,r,h){\n  const disk=cyl(table,m,0,y,0,rx*r,h,rx*r,76)\n  disk.scale.z*=rz/rx\n }\n oval(graphite,ty-.023,1,.031)\n oval(ivory,ty-.005,.999,.01)\n for(let side of [-1,1]){\n  const z=side*.163\n  box(table,edge,0,ty+.00035,z,2*rx*Math.sqrt(1-z*z/(rz*rz))-.002,.00065,.0016)\n }\n // Each chair has a continuous, rolled and piped upholstered back.\n const cinnamon=mat(0x99533b,{roughness:.79}),welt=mat(0x723b28,{roughness:.64})\n function chair(x,z,yaw){\n  const chair=group(p,x,0,z)\n  chair.rotation.y=yaw\n  obstacle(chair,0,0,.446,.426)\n  shadow(chair,0,.005,.77,.744,.38)\n  for(let a of [-1,1])for(let b of [-1,1]){\n   const start=new T.Vector3(a*.196,.012,b*.197),end=new T.Vector3(a*.136,.412,b*.128)\n   const mid=start.clone().lerp(end,.5),line=end.clone().sub(start)\n   const leg=cyl(chair,graphite,mid.x,mid.y,mid.z,.014,line.length(),.0085,9)\n   leg.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),line.normalize())\n   cyl(chair,black,start.x,.009,start.z,.01,.018,.01,8)\n   shadow(chair,start.x,start.z,.084,.082,.66)\n  }\n  box(chair,graphite,0,.41,0,.307,.041,.298,.009)\n  const profile=[[0,.405],[.149,.399],[.196,.407],[.218,.425],[.227,.453],[.223,.473],[.206,.49],[.147,.498],[0,.497]]\n  const seat=lathe(chair,cinnamon,0,0,.002,profile,32)\n  seat.scale.set(1.046,1,1)\n  torus(chair,welt,0,.47,.002,.224,.0024,true,34).scale.x=1.046\n  const tubePath=[]\n  function arm(u,v){\n   const a=(u-.5)*3.995,b=2*PI*v,q=Math.min(u*25,(1-u)*25,1)\n   const roll=sin(b)\n   const back=Math.max(0,cos(a)),bottom=.439+.075*Math.pow(back,3),top=.657+.204*back\n   const y=(bottom+top)/2+Math.sign(roll)*Math.pow(Math.abs(roll),.62)*(top-bottom)*(.5*q+.008)\n   const r=.218+.041*(y-.43)*2.1+(.029*cos(b)+.006*sin(b*2))*q\n   return [sin(a)*r,y,-cos(a)*r+.002]\n  }\n  sheet(chair,cinnamon,36,16,arm)\n  for(let j=0;j<=32;j++)tubePath.push(arm(j/32,.25))\n  tube(chair,welt,tubePath,.00285,38,5)\n }\n chair(.924,.351,PI+.066)\n chair(.838,-1.171,.064)\n chair(.231,-.312,PI*.5-.133)\n // Faceted wire basket, mandarins and tapered curved bananas.\n {\n  const b=group(table,-.233,ty,-.108)\n  shadow(b,0,0,.395,.421,.53,.001)\n  lathe(b,porcelain,0,0,0,[[.001,.001],[.06,.004],[.099,.028],[.12,.059],[.118,.064],[.091,.033],[.067,.014],[.001,.012]],12)\n  const rim=(i,y,r,shift=0)=>[cos(i*TAU/10+shift)*r,y,sin(i*TAU/10+shift)*r]\n  for(let i=0;i<10;i++){\n   let l=rim(i,.01,.069),m=rim(i,.075,.14,PI/10),n=rim(i,.133,.154)\n   rod(b,graphite,l,rim(i+1,.01,.069),.0023,5)\n   rod(b,graphite,n,rim(i+1,.133,.154),.0023,5)\n   rod(b,graphite,l,m,.0017,5)\n   rod(b,graphite,m,rim(i+1,.01,.069),.0017,5)\n   rod(b,graphite,m,n,.0017,5)\n   rod(b,graphite,m,rim(i+1,.133,.154),.0017,5)\n  }\n  for(let i=0;i<7;i++){\n   let a=i*TAU/7\n   orange(b,.086*cos(a),.081+.012*rand(),.086*sin(a),.039)\n  }\n  for(let i=0;i<3;i++)orange(b,.071*cos(i*2),.143-rand()*.013,.07*sin(i*2),.041)\n  orange(b,0,.07,0,.043)\n  const yellow=mat(0xf3cb45,{roughness:.48})\n  function banana(k){\n   const f=t=>[.028+k*.032+.018*sin(PI*t),.142+.012*k+.092*t**2+.023*cos(3.5*t),.122*cos(2.6*t+.38)+.009*k]\n   const geom=new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({length:11},(_,i)=>new V(...f(i/10)))),15,.019,8)\n   const pos=geom.attributes.position,curve=geom.parameters.path\n   for(let j=0;j<=15;j++){\n    const center=curve.getPointAt(j/15)\n    for(let i=0;i<=8;i++){\n     let n=j*9+i,point=new V().fromBufferAttribute(pos,n)\n     point.sub(center).multiplyScalar((.35+.68*Math.pow(Math.sin(j*PI/15),.47))*(i%2?.96:1.04)).add(center)\n     pos.setXYZ(n,point.x,point.y,point.z)\n    }\n   }\n   geom.computeVertexNormals();mesh(b,geom,yellow,0,0,0)\n   bead(b,content,...f(0),.0075)\n   rod(b,leaf,f(1),[.039+k*.027,.257+.004*k,-.111],.006)\n  }\n  banana(0);banana(1)\n }\n // Fluted amber vase, evergreen centerpiece and frosted winter stems.\n {\n  const a=group(table,.154,ty,-.004)\n  shadow(a,0,0,.642,.681,.45,.001)\n  shadow(a,0,0,.287,.304,.63,.002)\n  const amber=mat(0x814813,{roughness:.146,metalness:.29})\n  const amberGlass=mat(0xe4aa51,{roughness:.094,metalness:.32,transparent:true,opacity:.37,depthWrite:false})\n  const vaseProfile=[[.001,.002],[.062,.003],[.079,.012],[.099,.039],[.102,.089],[.091,.125],[.063,.151],[.055,.168],[.055,.194],[.064,.209],[.066,.229],[.064,.235],[.058,.235],[.052,.218],[.048,.17]]\n  const vase=lathe(a,amber,0,0,0,vaseProfile,80)\n  const verts=vase.geometry.attributes.position\n  for(let i=0;i<verts.count;i++){\n   const k=1+.032*cos(Math.floor(i/vaseProfile.length)*TAU/4)\n   verts.setXYZ(i,verts.getX(i)*k,verts.getY(i),verts.getZ(i)*k)\n  }\n  vase.geometry.computeVertexNormals()\n  lathe(a,amberGlass,0,.001,0,vaseProfile.map(([x,y])=>[x*1.039,y]),32)\n  cyl(a,content,0,.216,0,.056,.008,.055,24)\n  torus(a,gold,0,.191,0,.057,.0035,true,28)\n  torus(a,gold,0,.176,0,.057,.0023,true,28)\n  const sap=mat(0x584b32),ice=mat(0xfff9ea,{roughness:.31,metalness:.086})\n  const berry=mat(0x364358,{roughness:.58}),frost=mat(0xbabdb6,{roughness:.46,metalness:.14})\n  const cobalt=mat(0x314667,{roughness:.164,metalness:.48}),spark=mat(0xe6ca8e,{roughness:.185,metalness:.38})\n  const greenVerts=[],greenColors=[],goldVerts=[],goldColors=[]\n  const spruceColors=[0x213529,0x354731,0x364d38,0x4e5e3d,0x516044,0x546746,0x647654,0x9b9f70].map(x=>new T.Color(x))\n  const goldColorsList=[0x987533,0xbb984e,0xffcd6f,0xebc574,0xf5dfaa,0xfff2d2].map(x=>new T.Color(x))\n  function twig(u,v,m,r=.0024,n=5){rod(a,m,u,v,r,n)}\n  function tuft(u,v,depth,thick,metal=false){\n   const data=metal?goldVerts:greenVerts,cols=metal?goldColors:greenColors\n   const palette=metal?goldColorsList:spruceColors\n   let dir=v.clone().sub(u).normalize()\n   let right=new V().crossVectors(dir,new V(0,1,.161)).normalize()\n   let up=new V().crossVectors(right,dir).normalize()\n   twig(u,v,metal?gold:sap,.00164,4)\n   for(let j=0;j<depth;j++){\n    let t=(j+rand())/depth,phi=j*2.399+rand()*.5\n    let x=u.clone().lerp(v,t),w=between(.00082,.00206)\n    const side=right.clone().multiplyScalar(cos(phi)).addScaledVector(up,sin(phi))\n    const across=right.clone().multiplyScalar(-sin(phi)*w).addScaledVector(up,cos(phi)*w)\n    let end=x.clone().addScaledVector(side,(.98-.6*t)*thick*between(.7,1.18)).addScaledVector(dir,thick*between(.56,1.17))\n    const left=x.clone().sub(across),other=x.clone().add(across)\n    data.push(left.x,left.y,left.z,other.x,other.y,other.z,end.x,end.y,end.z)\n    const col=palette[Math.floor(rand()*palette.length)]\n    cols.push(col.r*.63,col.g*.63,col.b*.63,col.r,col.g,col.b,col.r*1.35,col.g*1.35,col.b*1.35)\n   }\n  }\n  function spray(u,v,sz,metal=false){\n   const dir=v.clone().sub(u).normalize()\n   const left=new V().crossVectors(dir,new V(.36,.88,.084)).normalize()\n   const up=new V().crossVectors(left,dir).normalize()\n   tuft(u,v,69,.022*sz,metal)\n   for(let j=0;j<8;j++){\n    const t=.15+j*.097,amp=(1.03-t*.67)*sz\n    let tip=u.clone().lerp(v,t)\n    let dest=tip.clone().addScaledVector(dir,amp*.097).addScaledVector(left,amp*(j%2?1:-1)*.059).addScaledVector(up,between(-.038,.036)*amp)\n    dest.y=Math.max(dest.y,.024)\n    tuft(tip,dest,41,.022*sz,metal)\n    if(metal&&j%2)bead(a,spark,dest.x,dest.y,dest.z,.0039)\n   }\n  }\n  for(let j=0;j<14;j++){\n   const f=TAU*j/14,phi=f+.56\n   const start=new V(.119*cos(f),.039,.137*sin(f))\n   const end=new V(between(.199,.225)*cos(phi),.045+.02*rand(),between(.218,.274)*sin(phi))\n   spray(start,end,1)\n  }\n  for(let i=0;i<3;i++){\n   const phi=i*TAU/3+.79\n   for(let j=0;j<7;j++){\n    const x=.148*cos(phi)+between(-.027,.027),z=.16*sin(phi)+between(-.036,.036)\n    bead(a,berry,x,.074+.026*rand(),z,.015,.013,.015,true)\n   }\n  }\n  function berryBranch(phi,h,r,m,n){\n   const start=new V(.026*cos(phi),.216,.026*sin(phi))\n   let prev=start\n   const f=t=>new V((.024+t*r)*cos(phi)+.02*sin(6*t),.216+h*t,(.024+t*r)*sin(phi)+.014*cos(9*t))\n   for(let j=0;j<=n;j++){\n    const t=.32+.68*j/n,head=f(t)\n    twig(prev,head,sap,.0022)\n    prev=head\n    let x=phi+j*2.11\n    const to=head.clone().add(new V(.065*cos(x),between(.019,.059),.062*sin(x)))\n    twig(head,to,m===ice?frost:sap,.00135,4)\n    for(let k=0;k<3;k++){\n     let center=to.clone().add(new V(.018*cos(k*TAU/3+x),.024*rand(),.018*sin(k*TAU/3+x)))\n     twig(to,center,m===ice?frost:sap,.00088,4)\n     bead(a,m,center.x,center.y,center.z,between(.0095,.0136))\n    }\n   }\n  }\n  for(let [phi,h,r,m,n] of [[.29,.34,.232,ice,6],[1.14,.317,.204,berry,6],[2.86,.439,.239,ice,6],[4.12,.343,.215,berry,7],[5.64,.371,.181,ice,5],[2.11,.25,.23,ice,5],[.36,.452,.093,berry,4]]){\n   berryBranch(phi,h,r,m,n)\n  }\n  for(let i=0;i<5;i++){\n   const phi=i*TAU/5-.47\n   const x=.226*cos(phi),z=.25*sin(phi)\n   const u=new V(.016*cos(phi),.218,.016*sin(phi))\n   const v=new V(x,between(.274,.402),z)\n   spray(u,v,.819,false)\n   const k=between(1.05,1.35)\n   const end=new V(x*k,between(.383,.571),z*k)\n   spray(u,end,1.108,true)\n   if(i%2===0){\n    let last=end\n    const steps=i===2?18:13\n    for(let j=0;j<steps;j++){\n     let point=end.clone().add(new V(.006*sin(.2*j),-.011*j-.009,.009*sin(.26*j)))\n     twig(last,point,gold,.00082,4)\n     bead(a,ice,point.x,point.y,point.z,.0047)\n     last=point\n    }\n    cyl(a,brass,last.x,last.y-.008,last.z,.0065,.012,.007,8)\n    bead(a,cobalt,last.x,last.y-.033,last.z,.023,.024,.023,true)\n   }\n  }\n  for(let [pts,cols,m] of [[greenVerts,greenColors,0],[goldVerts,goldColors,.46]]){\n   const shape=new T.BufferGeometry()\n   shape.setAttribute('position',new T.Float32BufferAttribute(pts,3))\n   shape.setAttribute('color',new T.Float32BufferAttribute(cols,3))\n   shape.computeVertexNormals()\n   mesh(a,shape,mat(0xffffff,{vertexColors:true,side:T.DoubleSide,roughness:m?.26:.67,metalness:m}),0,0,0)\n  }\n }\n}\n\n;\nfunction bedroom(p){\n const B=-.275, TAU=pi*2, abs=Math.abs, max=Math.max, min=Math.min, exp=Math.exp;\n let seedB=7235;\n const rnd=()=>((seedB=Math.imul(seedB,1664525)+1013904223>>>0)/4294967296),\n       jitter=()=>rnd()-.5, sm=t=>t*t*(3-2*t), sat=t=>clamp(t,0,1), bell=t=>exp(-t*t),\n       blend=(a,b,t)=>a+(b-a)*t;\n // Parametric fabric, with local occlusion in the folds.\n function sheet(parent,material,n,m,point){\n   const pos=[],uv=[],rgb=[],index=[],g=new T.BufferGeometry();\n   for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){\n     let u=i/n,v=j/m,k=i+j*(n+1),[x,y,z,shade=1]=point(u,v);\n     pos.push(x,y,z);uv.push(u,v);rgb.push(shade,shade,shade);\n     if(i<n&&j<m)index.push(k,k+1,k+n+1,k+1,k+n+2,k+n+1);\n   }\n   for(let [key,arr,sz] of [['position',pos,3],['uv',uv,2],['color',rgb,3]])g.setAttribute(key,new T.Float32BufferAttribute(arr,sz));\n   g.setIndex(index);g.computeVertexNormals();\n   return mesh(parent,g,material,0,0,0);\n }\n function cloth(hex,map,roughness=.82,extras={}){\n   return mat(hex,{map,roughness,vertexColors:true,side:T.DoubleSide,...extras});\n }\n function fabric(n,aspect=1){\n   const {t,g}=surface(n,n);\n   g.fillStyle='#efeae6';g.fillRect(0,0,n,n);\n   for(let i=0;i<n*n/3;i++){\n     let x=rnd()*n,y=rnd()*n;\n     g.fillStyle=rnd()<.48?'rgba(75,41,20,.14)':'rgba(255,255,255,.55)';\n     g.fillRect(x,y,1+rnd()*aspect,.3+rnd());\n   }\n   for(let i=0;i<n;i+=2){g.fillStyle='rgba(78,55,33,.065)';g.fillRect(0,i,n,.7)}\n   t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(3,3);\n   return t;\n }\n const pile=fabric(384,4), satin=fabric(256,12);\n const gold=mat(0xe4c89f,{metalness:.61,roughness:.27}), snow=mat(0xe9e5db,{roughness:.42}),\n       walnut=mat(0x765c4d,{map:pile,roughness:.78}), seam=mat(0x493932), cream=mat(0xcfc2ae);\n // Layered translucent stone, ink edges and glints of champagne foil.\n const latt=Float32Array.from({length:65536},rnd);\n function field(x,y){\n   const i=Math.floor(x),j=Math.floor(y),k=(i+256*j)&65535,u=sm(x-i),v=sm(y-j);\n   return blend(blend(latt[k],latt[(k+1)&65535],u),blend(latt[(k+256)&65535],latt[(k+257)&65535],u),v);\n }\n function stone(tv){\n   const w=512,h=640,{g,t}=surface(w,h),a=g.createImageData(w,h),d=a.data;\n   for(let j=0,idx=0;j<h;j++)for(let i=0;i<w;i++,idx+=4){\n     const x=6.9*i/w,y=9.6*j/h+(tv?22:0);\n     const grit=field(x*24,y*24)-.5,\n           e=field(3.3*x,4.2*y)-.5, f=field(x*10,y*11)-.5,\n           s=x+1.26*field(.83*x,y)+.32*e+.09*f+.039*grit,\n           r=y+.28*x+1.42*field(.88*x+40,y*.93)+.45*e+.13*f+.045*grit;\n     let v=field(s,r),wisp=field(s*1.63+9,r*1.63),q=.72*v+.28*wisp,\n         line=abs(q-.51),fine=abs(q-.33),\n         vein=max(0,1-26*line)*.8+max(0,1-75*fine)*.6,\n         dust=line<.018&&wisp>.45&&rnd()>.47?1:0;\n     let c=(tv?188:173)+(q-.5)*95+26*(wisp-.5)+15*e+16*grit+13*jitter()\n           -36*vein+max(0,1-11*line)*(q>.51?14:-15)+dust*67;\n     const a0=(tv?0:1)*exp(-j/38);\n     if(tv){\n       const dx=max(0,abs(i/w-.50)-.318),dy=max(0,abs(j/h-.511)-.138);\n       c*=1-.56*exp(-Math.sqrt(dx*dx+dy*dy)*35);\n     }\n     d[idx]=c+(tv?-1:9)+dust*9-38*a0;\n     d[idx+1]=c+1+49*a0;\n     d[idx+2]=c+(tv?-2:-8)-dust*38+60*a0;d[idx+3]=255;\n   }\n   g.putImageData(a,0,0);\n   return mat(0xffffff,{map:t,roughness:.52,metalness:.10,bumpMap:t,bumpScale:.0018});\n }\n // Both walls are modelled in elevation, with the local +Z normal facing the room.\n const head=group(p,-1.384,0,B),media=group(p,1.384,0,B);\n head.rotation.y=pi/2;media.rotation.y=-pi/2;\n function elevation(parent,isTV){\n   const pw=isTV?1.84:1.955;\n   box(parent,stone(isTV),0,1.34,.005,pw,2.59,.01);\n   for(let k of [-1,1]){\n     box(parent,polishedMetal,k*(pw*.5+.002),1.34,.015,.015,2.59,.014);\n     box(parent,gold,k*(pw*.5+.01),1.34,.019,.004,2.59,.008);\n   }\n }\n elevation(head,false);elevation(media,true);\n box(head,polishedMetal,0,2.624,.038,1.997,.022,.062);\n box(head,lit(0xadffff,1.55),0,2.612,.064,1.969,.012,.014);\n // The reflected strip light grazes the wall and ceiling above the headboard.\n {\n   const {t,g}=surface(4,128),gradient=g.createLinearGradient(0,0,0,128);\n   for(let [x,a] of [[0,.77],[.07,.42],[.25,.17],[.68,.04],[1,0]])gradient.addColorStop(x,'rgba(123,255,250,'+a+')');\n   g.fillStyle=gradient;g.fillRect(0,0,4,128);\n   const haze=new T.MeshBasicMaterial({map:t,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide});\n   mesh(head,new T.PlaneGeometry(1.947,.39),haze,0,2.415,.016);\n   mesh(head,new T.PlaneGeometry(1.964,.32),haze,0,2.634,.23).rotation.x=-pi/2;\n }\n cyl(head,brass,-1.109,2.609,.145,.041,.045);\n cyl(head,0x483731,-1.109,2.207,.145,.002,.777);\n cyl(head,brass,-1.109,1.802,.145,.014,.042);\n cyl(head,gold,-1.109,1.757,.145,.019,.059,.044);\n bulb(head,0xffdb9c,-1.109,1.724,.145,.021);\n // Slim ivory bezel, recessed wall mount, muted reflection of the sliding doors.\n {\n   const {g,t}=surface(512,288),grad=g.createLinearGradient(64,0,355,288);\n   grad.addColorStop(0,'#2d3239');grad.addColorStop(.58,'#14151b');grad.addColorStop(1,'#302d2d');\n   g.fillStyle=grad;g.fillRect(0,0,512,288);\n   g.save();g.transform(1,.17,-.18,1,326,-62);\n   g.filter='blur(8px)';\n   for(let i=0;i<2;i++)for(let j=0;j<3;j++){\n     g.fillStyle='rgba(220,210,191,'+(.35-j*.114)+')';g.fillRect(i*106,j*94,95,84);\n   }\n   g.restore();\n   g.fillStyle='#141315';g.filter='blur(14px)';g.beginPath();g.ellipse(174,292,330,89,.094,0,TAU);g.fill();\n   g.fillStyle='rgba(177,149,112,.36)';g.fillRect(5,0,46,230);g.filter='none';\n   const glass=mat(0x343338,{roughness:.195,metalness:.38,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.49});\n   box(media,black,0,1.345,.065,.51,.28,.1,.016);\n   box(media,0xb4afa8,0,1.35,.105,1.093,.602,.039,.018);\n   box(media,snow,0,1.35,.134,1.171,.673,.03,.012);\n   box(media,0x16161b,0,1.352,.15,1.144,.642,.003);\n   mesh(media,new T.PlaneGeometry(1.134,.634),glass,0,1.352,.152);\n   box(media,polishedMetal,0,1.022,.151,.039,.003,.0015);\n   ball(media,lit(0xce502a),.516,1.023,.151,.0019);\n   box(media,0x675e55,1.331,.988,.012,.149,.081,.013,.005);\n   for(let i of [-1,1])box(media,0x80776e,1.331+i*.034,.989,.022,.061,.064,.008,.004);\n }\n // Recessed night window with inner voile and heavier bronze curtains.\n const windowFrame=group(p,0,0,-1.678);\n nightWindow(windowFrame,0,1.583,.008,1.867,1.574);\n box(windowFrame,snow,0,.787,.085,2.018,.044,.193,.01);\n for(let x of [-.953,.163,.953])box(windowFrame,snow,x,1.586,.039,.057,1.614,.064,.006);\n for(let y of [.835,2.358])box(windowFrame,snow,0,y,.041,1.94,.059,.068);\n box(windowFrame,cream,0,.436,.034,1.308,.535,.051,.011);\n for(let i=-16;i<=16;i++)box(windowFrame,snow,i*.038,.44,.085,.033,.54,.083);\n box(windowFrame,polishedMetal,0,2.597,.155,2.73,.022,.161);\n const voile=cloth(0xfff5e1,satin,.86,{transparent:true,opacity:.72,depthWrite:false});\n sheet(windowFrame,voile,175,12,(u,v)=>{\n   const a=TAU*(u*16.36+.071*sin(14*u+2.2*v)+.095*sin(38*u+2.5*v));\n   return [(u-.5)*2.21,.06+v*2.519,.247+.024*sin(a)+.008*sin(1.86*a),.87+.116*cos(a)];\n });\n const drapes=cloth(0x917463,satin,.43);\n for(let sign of [-1,1]){\n   const drape=(u,v)=>{\n     const phase=(u*5.73+.074*sin(16*u+3.4*v)+.039*sin(31*u+v))*TAU,\n           deep=sin(phase)+.133*sin(2*phase+.3),\n           flare=(1-v)**3;\n     return [sign*(1.393-(.576+.061*flare+.009*sin(7*v))*u),\n             .017+2.572*v+.009*deep*flare,\n             .34+(.046+.016*flare)*deep+.014*sin(19*u+2*v)+.027*flare,\n             .79+.206*deep-.18*v**14-.07*flare];\n   };\n   sheet(windowFrame,drapes,90,18,drape);\n   for(let k of [0,1])wire(windowFrame,walnut,Array.from({length:17},(_,j)=>drape(k,j/16).slice(0,3)),.004);\n   shadow(p,sign*1.013,-1.35,.77,.39,.31);\n }\n // A single halo atlas on the falling strings keeps the full curtain of lights inexpensive.\n {\n   const {g,t}=surface(128,128);\n   const gradient=g.createRadialGradient(64,64,0,64,64,64);\n   for(let [n,a] of [[0,1],[.052,1],[.11,.63],[.21,.23],[.48,.06],[1,0]])gradient.addColorStop(n,'rgba(255,198,103,'+a+')');\n   g.fillStyle=gradient;g.fillRect(0,0,128,128);\n   g.save();g.translate(64,64);g.rotate(-.16);\n   for(let j=0;j<4;j++){\n     let ray=g.createLinearGradient(0,0,50,0);\n     ray.addColorStop(0,'rgba(255,240,199,.88)');ray.addColorStop(1,'rgba(255,237,185,0)');\n     g.fillStyle=ray;g.beginPath();g.moveTo(0,-2);g.lineTo(j%2?34:53,0);g.lineTo(0,2);g.fill();g.rotate(pi/2);\n   }\n   g.restore();\n   const pos=[],uv=[],idx=[],cord=mat(0xb7aa8c,{metalness:.4,roughness:.62});\n   for(let i=0;i<15;i++){\n     const x0=-.851+i*.122,dy=rnd()*.103;\n     const line=y=>[x0+.012*sin(3*y+i*6.79)+.004*sin(7*y+i*4),y,.292+.007*sin(y+i*3)];\n     wire(windowFrame,cord,Array.from({length:9},(_,j)=>line(blend(.265+dy,2.597,j/8))),.00093);\n     for(let j=0;j<18;j++){\n       let [x,y,z]=line(.274+dy+.125*j+jitter()*.039),s=.034+.061*rnd()**2,k=pos.length/3;\n       ball(windowFrame,lit(rnd()<.24?0xffdda2:0xffefa8,1.64),x,y,z,.005,.0064,.005);\n       pos.push(x-s,y-s,z+.004,x+s,y-s,z+.004,x+s,y+s,z+.004,x-s,y+s,z+.004);\n       uv.push(0,0,1,0,1,1,0,1);idx.push(k,k+1,k+2,k,k+2,k+3);\n     }\n   }\n   const geom=new T.BufferGeometry();\n   geom.setAttribute('position',new T.Float32BufferAttribute(pos,3));\n   geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geom.setIndex(idx);geom.computeVertexNormals();\n   const lights=mesh(windowFrame,geom,new T.MeshBasicMaterial({map:t,blending:T.AdditiveBlending,transparent:true,depthWrite:false}),0,0,0);\n   lights.renderOrder=4;\n }\n // Padded bed frame. The headboard has three slightly crowned, separately sewn pads per row.\n const bed=group(p,0,0,B);\n obstacle(bed,-.338,0,2.035,1.768);\n obstacle(p,0,-1.519,2.794,.334);\n shadow(bed,-.164,0,2.47,2.54,.48);\n for(let sign of [-1,1]){\n   shadow(bed,-.197,sign*.644,2.4,.918,.41);\n   for(let x of [-1.052,.477]){\n     cyl(bed,black,x,.058,sign*.702,.054,.107,.041);\n     cyl(bed,brass,x,.043,sign*.702,.048,.011);\n     shadow(bed,x,sign*.702,.325,.31,.52);\n   }\n }\n shadow(bed,.514,0,.745,2.485,.43);\n box(bed,seam,-.302,.159,0,1.871,.139,1.557,.038);\n box(bed,walnut,-.304,.293,0,1.913,.344,1.635,.061);\n box(bed,cream,-.303,.449,0,1.876,.178,1.593,.067);\n box(head,seam,0,.582,.066,1.81,1.058,.09,.021);\n const cushion=cloth(0x876f5e,pile,.78);\n for(let i=-1;i<=1;i++)for(let row=0;row<2;row++){\n   let x=i*.594,y=.663+row*.291;\n   box(head,walnut,x,y,.113,.593,.29,.097,.022);\n   sheet(head,cushion,20,12,(u,v)=>{\n     let a=2*u-1,b=2*v-1,loft=Math.pow(max(0,(1-a**6)*(1-b**6)),.56);\n     return [x+.295*a,y+.143*b,.146+.038*loft,.56+.42*loft+.053*b];\n   });\n }\n box(head,walnut,0,1.112,.084,1.823,.032,.144,.009);\n box(head,gold,0,1.131,.024,1.839,.01,.01);\n // Porcelain ornament and remote controls on the narrow ledge.\n box(head,0x423e39,-.664,1.135,.084,.162,.014,.047,.005);\n const remote=group(head,.076,1.14,.085);\n remote.rotation.y=-.09;\n box(remote,snow,0,0,0,.182,.02,.046,.008);\n for(let i=0;i<5;i++)for(let j of [-1,1])box(remote,0xb5b3af,-.064+i*.018,.011,j*.009,.011,.002,.013);\n ball(remote,0xaaa79c,.051,.011,0,.015,.003,.014);\n const turquoise=mat(0x368784,{metalness:.27,roughness:.2});\n ball(head,turquoise,-.201,1.153,.093,.017,.024,.016);\n cyl(head,brass,-.201,1.181,.093,.006,.014);\n ball(head,turquoise,-.201,1.191,.093,.015,.009,.009);\n // Ivory cotton pillowcases with fine, branching botanical print and piping.\n const botanical=(()=>{\n   const {t,g}=surface(512,320);\n   g.fillStyle='#efe5d2';g.fillRect(0,0,512,320);\n   for(let j=0;j<20;j++){\n     g.save();g.translate(rnd()*564-30,35+rnd()*348);g.rotate(jitter()*3.2);\n     g.strokeStyle='#847a6085';g.lineWidth=1.2;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-3,-74,33,-124);g.stroke();\n     for(let i=1;i<10;i++){\n       let s=i%2?1:-1,y=-12*i,x=i*i*.21;\n       g.fillStyle=['#a69b776c','#7184759c','#5b775387','#c587688c','#83977599'][Math.floor(rnd()*5)];\n       g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+s*18,y-5,x+s*29,y-29);\n       g.quadraticCurveTo(x+s*6,y-23,x,y);g.fill();\n     }\n     g.restore();\n   }\n   for(let i=0;i<11000;i++){g.fillStyle='rgba(78,56,35,.078)';g.fillRect(rnd()*512,rnd()*320,1,1)}\n   return cloth(0xfffcf6,t,.87);\n })();\n for(let side of [-1,1]){\n   const pad=group(bed,-.977,.629,.395*side);\n   pad.rotation.y=side*.044;pad.rotation.z=-.064;\n   function fill(u,v,face=1){\n     let a=2*u-1,b=2*v-1,h=Math.pow(max(0,(1-a**4)*(1-b**4)),.58),\n         corner=abs(a*b),pinch=.009*corner*sin(29*a+15*b)+.005*sin(21*b+side)*abs(a)**4;\n     return [.264*a*(.979+.05*b*b)-pinch,.119*h*face+.009*sin(18*b+3*a+side)*a**4+.007*sin(11*a+2*b)*b**4,\n             .398*b*(.989+.022*a*a)+pinch*.43,.71+.29*h];\n   }\n   for(let sign of [-1,1])sheet(pad,botanical,22,32,(u,v)=>fill(u,v,sign));\n   let edge=[];\n   for(let i=0;i<4;i++)for(let j=0;j<12;j++){\n     let t=j/12;edge.push(fill([t,1,1-t,0][i],[0,t,1,1-t][i]).slice(0,3));\n   }\n   wire(pad,cream,[...edge,edge[0]],.003);\n   if(side===1){\n     const phone=group(pad,-.077,.122,.18);phone.rotation.y=.095;phone.rotation.z=.065;phone.rotation.x=.066;\n     box(phone,black,0,0,0,.157,.011,.074,.005);\n     box(phone,mat(0x11151b,{metalness:.61,roughness:.19}),0,.006,0,.149,.003,.068,.001);\n     box(phone,polishedMetal,-.067,.008,0,.003,.001,.012);\n     wire(pad,black,[[-.156,.116,.19],[-.219,.076,.193],[-.256,.012,.233],[-.241,-.056,.29]],.0019);\n   }\n }\n // The throw is a continuous piece of cloth. Coordinates are distances on the\n // unfolded textile, with a round bend over each mattress edge and a hanging skirt.\n const velvet=cloth(0xae8b70,pile,.76,{bumpMap:pile,bumpScale:.00125});\n function throwPoint(u,v){\n   const q=2*v-1,b=1.293*q,\n         lead=-.923+.057*sin(4*b-.52)+.03*sin(8*b-.67),\n         a=blend(lead,1.095,u),margin=a-lead,\n         ax=max(0,a-.542),az=max(0,abs(b)-.735),bend=.101;\n   const sx=min(pi*.5,ax/bend),sz=min(pi*.5,az/bend),\n         end=max(0,ax-pi*.5*bend),side=max(0,az-pi*.5*bend);\n   const held=bell((a+.84)/.34),fade=sat(1-end-side),\n         flow=a+.127*held*sin(4.6*b+1.6*a)+.038*sin(5*b-3*a)+.016*sin(14*b+2*a),\n         line=53*flow+1.2*sin(12*a+8*b)+.56*sin(17*b-4*a),\n         ripples=.49*sin(line)+.24*sin(1.71*line+3*b)+.27*sin(117*flow+8*b),\n         wrinkle=sin(28*a-5*b+1.45*sin(5*b+2*a)),\n         cross=sin(32*b+5*a+3*sin(6*a+2*b)),\n         ridge=bell((a+.428+.19*b)/.18),\n         creases=(.009+.021*held)*ripples+.009*wrinkle+.007*cross*(.35+ridge)\n             +.008*sin(12*flow+4*b)+.0035*sin(137*flow+31*b),\n         bottom=sm(sat((max(az,ax)-.118)/.42)),\n         hem=.019*bell((margin-.035)/.029)-.007*bell((margin-.078)/.016),\n         c=sm(sat(ax/.172))*sm(sat(az/.172)),s=Math.sign(b);\n   let x=min(.542,a)+bend*sin(sx)+sin(sx)*(.011+(.017+.018*bottom)*cross+.009*sin(53*b+3*a))+.024*c;\n   let z=s*(min(.735,abs(b))+bend*sin(sz)+sin(sz)*(.013+(.022+.021*bottom)*wrinkle+.012*sin(56*a+3*b))+.024*c);\n   let y=.597+.175*held+.013*bell(a/.45)+hem+creases*fade\n         +.025*bell((a+.939)/.123)\n         -bend*(1-min(cos(sx),cos(sz)))-max(end,side)-.093*min(end,side)\n         +bottom*(.009*sin(14*a-2*b)+.011*sin(9*b+2*a));\n   let shade=.925+creases*2.9+.064*ripples+.039*wrinkle+.026*cross-.12*bottom-.08*c;\n   if(abs(b)<.76&&a>-.86&&a<.59)shade*=1-.47*bell((a-.203)/.228)*bell((b-.014)/.235);\n   return [x,y,z,shade];\n }\n sheet(bed,velvet,113,114,throwPoint);\n const edging=mat(0x987760,{map:pile,roughness:.64});\n wire(bed,edging,Array.from({length:87},(_,i)=>throwPoint(0,i/86).slice(0,3)),.008);\n wire(bed,edging,Array.from({length:68},(_,i)=>throwPoint(1,i/67).slice(0,3)),.0043);\n for(let j of [0,1])wire(bed,edging,Array.from({length:69},(_,i)=>throwPoint(i/68,j).slice(0,3)),.004);\n // Tuck the leading edge under itself, right over the pillows.\n sheet(bed,velvet,6,78,(u,v)=>{\n   let [x,y,z,c]=throwPoint(0,v);\n   return [x+.021*u-.012*sin(pi*u),y-.113*u,z*(1-.069*u),c*(1-.42*u)];\n });\n // A loose Christmas garland, coiled on the bed as in the December views.\n {\n   const ring=group(bed,.203,.659,.014),needles=cloth(0xffffff,null,.79),\n         geometry=new T.BufferGeometry(),pos=[],rgb=[],uv=[];\n   let twig=0x473721;\n   mesh(ring,new T.TorusGeometry(.137,.031,7,43),0x1c3423,0,.001,0).rotation.x=pi*.5;\n   for(let j=0;j<52;j++){\n     let a=j*TAU/52,r=.121+.051*jitter(),h=.018+.035*jitter(),s=.38+.66*rnd();\n     const center=t=>new V((r+.021*t)*cos(a+s*t),h+.024*sin(t*2.7)+t*.017*jitter(),(r+.021*t)*sin(a+s*t));\n     let start=center(0),finish=center(1);\n     rod(ring,twig,start,finish,.0026,4);\n     for(let i=0;i<36;i++){\n       let t=i/36,theta=i*2.4,len=.027+rnd()*.037,b=a+s*t,o=center(t),m=o.clone(),\n           tone=new T.Color([0x244932,0x44633c,0x173b29,0x335438,0x456844][(rnd()*5)|0]);\n       m.x+=len*(cos(b)*cos(theta)-.49*sin(b));\n       m.y+=len*(.38+.78*sin(theta));\n       m.z+=len*(sin(b)*cos(theta)+.49*cos(b));\n       let dx=.0036*cos(b),dz=.0036*sin(b),dy=.0024*cos(theta);\n       pos.push(o.x-dx,o.y-dy,o.z-dz,o.x+dx,o.y+dy,o.z+dz,m.x,m.y,m.z);\n       uv.push(0,0,1,0,.5,1);\n       for(let sh of [.45,.65,1.49])rgb.push(sh*tone.r,sh*tone.g,sh*tone.b);\n     }\n   }\n   for(let [key,arr,sz] of [['position',pos,3],['uv',uv,2],['color',rgb,3]])geometry.setAttribute(key,new T.Float32BufferAttribute(arr,sz));\n   geometry.computeVertexNormals();mesh(ring,geometry,needles,0,0,0);\n   wire(ring,cream,[[.146,.047,.067],[.177,.001,.099],[.167,-.042,.157],[.197,-.049,.207],[.234,-.048,.241]],.0015);\n }\n // Two different houseplants flank the entrance, a dracaena and young ficus.\n const greenery=cloth(0x507845,null,.61),forest=cloth(0x355936,null,.67),lime=cloth(0x769555,null,.59);\n const stem=mat(0x5c5733),soil=mat(0x35291f),pebble=mat(0x71573f);\n for(let right of [false,true]){\n   const plant=group(p,right?1.187:-1.201,0,right?1.372:1.291),pot=right?snow:mat(0x39373a,{roughness:.36});\n   obstacle(plant,0,0,.221,.221);\n   shadow(plant,right?-.084:.084,0,.56,.59,.36);\n   shadow(plant,0,0,.34,.34,.6);\n   cyl(plant,pot,0,.021,0,.103,.028,.097,32);\n   cyl(plant,pot,0,.118,0,.122,.194,.089,32);\n   cyl(plant,pot,0,.208,0,.125,.021,.124,32);\n   cyl(plant,soil,0,.2188,0,.114,.002,.114,32);\n   for(let i=0;i<16;i++){\n     let a=rnd()*TAU,r=.103*Math.sqrt(rnd());\n     ball(plant,i%3?soil:pebble,r*sin(a),.219,r*cos(a),.009,.004,.007);\n   }\n   if(!right){\n     for(let [x,y,z,sz,qty] of [[-.027,.63,-.007,1,30],[.049,.49,.032,.8,17],[.024,.406,-.049,.66,11]]){\n       rod(plant,stem,[.009,.217,.002],[x,y,z],.0078);\n       for(let n=0;n<qty;n++){\n         const a=n*2.399+.3*jitter(),h=n/qty,length=(.11+.098*rnd())*sz*(1-.46*h),\n               drop=(.146+.084*rnd())*sz*(1.16-1.77*h),w=(.006+.012*rnd())*sz;\n         sheet(plant,n%4===0?lime:n%2?forest:greenery,2,7,(u,v)=>{\n           let b=a+.37*v,rad=length*(1.73*v-.73*v*v),ww=(u*2-1)*w*Math.pow(sin(pi*v),.64);\n           return [x+rad*cos(b)+ww*sin(b),y+.081*sin(pi*v)*sz-drop*v*v+abs(ww)*.52,z+rad*sin(b)-ww*cos(b),.47+.71*v];\n         });\n       }\n     }\n   }else{\n     for(let k=0;k<4;k++){\n       const angle=k*2.37,scale=1-.138*k,rad=.049+.02*k;\n       const trunk=t=>new V(rad*cos(angle)*t+.019*sin(5*t),.211+scale*.698*t,rad*sin(angle)*t+.008*sin(12*t));\n       wire(plant,stem,Array.from({length:7},(_,i)=>trunk(i/6)),.0043*scale);\n       for(let n=0;n<16;n++){\n         const t=.1+.057*n,b=2.41*n+angle,r=.046+.049*rnd(),o=trunk(t),\n               tip=o.clone().add(new V(r*cos(b),.067*scale,r*sin(b)));\n         rod(plant,stem,o,tip,.0015,4);\n         for(let j of [-1,0,1]){\n           const a=b+j*1.14,w=.013+.008*rnd(),l=.033+.029*rnd(),rise=.063*rnd(),\n                 start=o.clone().lerp(tip,j===0?1:.61);\n           sheet(plant,j===0?greenery:n%3?forest:lime,2,4,(u,v)=>{\n             const dx=(2*u-1)*w*Math.pow(sin(v*pi),.8);\n             return [start.x+l*v*cos(a)+dx*sin(a),start.y+rise*v+.011*sin(v*pi)-abs(dx)*.37,\n                     start.z+l*v*sin(a)-dx*cos(a),.53+.69*v];\n           });\n         }\n       }\n     }\n   }\n }\n}\n\n;\nfunction kids(p){\n const tau=pi*2,{abs,exp,sqrt,pow}=Math\n let state=3507\n const rnd=()=> (state=state*16807%2147483647)/2147483647\n const milk=0xf7f4ed,cream=0xffefcf,putty=0xc6b69e,almond=0xe6d6c3,ink=0x251f23,\n       green=0x54785d,leaf=0x284735,red=0xb3192b,berry=0x871b31,pink=0xf8a1b6,\n       peach=0xf6cbb7,sky=0x8db6ce,mint=0x91c5b7,amber=0xf4af47,grey=0x939395,\n       cocoa=0x654234,tan=0xb38a5f,bronze=0x8e7d65,denim=0x4c617a,lilac=0xc9acd8\n const paint=mat(milk,{roughness:.48}),glass=mat(0x171820,{roughness:.13,metalness:.27})\n const left=group(p,-1.54,0,0),right=group(p,1.54,0,0)\n left.rotation.y=pi/2;right.rotation.y=-pi/2\n function oval(q,col,x,y,z,w,h=w,d=w,n=9){\n  const o=mesh(q,new T.SphereGeometry(1,n,Math.max(4,n*2/3|0)),col,x,y,z)\n  o.scale.set(w,h,d);return o\n }\n function disk(q,col,x,y,z,r,depth=.009,n=16){\n  const o=cyl(q,col,x,y,z,r,depth,r,n);o.rotation.x=pi/2;return o\n }\n function rim(q,col,x,y,z,r,s=.005,n=28){\n  return mesh(q,new T.TorusGeometry(r,s,5,n),col,x,y,z)\n }\n function tube(q,col,pts,r=.006,n=pts.length*2){\n  return mesh(q,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>new V(...a))),n,r,5),col,0,0,0)\n }\n function sheet(q,col,n,m,point){\n  const pos=[],uv=[],ix=[]\n  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){\n   const k=j*(n+1)+i,a=i/n,b=j/m\n   pos.push(...point(a,b));uv.push(a,b)\n   if(i<n&&j<m)ix.push(k,k+1,k+n+1,k+1,k+n+2,k+n+1)\n  }\n  const geo=new T.BufferGeometry()\n  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))\n  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))\n  geo.setIndex(ix);geo.computeVertexNormals()\n  return mesh(q,geo,col,0,0,0)\n }\n function pattern(w,h,draw,U=1,W=1){\n  const {t,g}=surface(w,h)\n  draw(g,w,h);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(U,W);t.anisotropy=4\n  return t\n }\n function flecks(g,w,h,n){\n  for(let i=0;i<n;i++){\n   g.fillStyle=i%3?'#ffffff52':'#60452e27'\n   g.fillRect(rnd()*w,rnd()*h,.65+rnd(),.5+rnd()*2.2)\n  }\n }\n const pile=pattern(192,192,(g,w,h)=>{\n  g.fillStyle='#f8f6f1';g.fillRect(0,0,w,h);flecks(g,w,h,8400)\n },2,2)\n const cloth=(hex,map=pile,depth=.0014)=>mat(hex,{map,bumpMap:map,bumpScale:depth,roughness:.94,side:T.DoubleSide})\n const ivory=cloth(0xfff9ec),linen=cloth(0xdfcfbb),fur=cloth(0xdfbf99),blush=cloth(0xe9bda9),flame=cloth(0xdd7e41),slate=cloth(0xac9f98)\n const crochet=pattern(192,128,(g,w,h)=>{\n  g.fillStyle='#e6d7bf';g.fillRect(0,0,w,h);g.lineCap='round'\n  for(let j=0;j<=12;j++)for(let i=-1;i<17;i++){\n   const x=i*12+(j%2?6:0),y=j*10\n   for(const [dy,c] of [[2,'#aa8b64'],[0,'#fffbed']]){\n    g.beginPath();g.moveTo(x-5,y+dy);g.quadraticCurveTo(x,y+dy+13,x+5,y+dy);g.strokeStyle=c;g.lineWidth=4;g.stroke()\n   }\n  }\n  flecks(g,w,h,920)\n },8,6)\n const knit=cloth(0xfffbf4,crochet,.0024)\n const quilt=pattern(256,256,(g,w,h)=>{\n  g.fillStyle='#fff7eb';g.fillRect(0,0,w,h)\n  for(let a=-256;a<512;a+=128)for(let s of [-1,1]){\n   g.beginPath();g.moveTo(a,0);g.lineTo(a+s*256,256)\n   for(let [size,color] of [[18,'#bd98640e'],[7,'#ad805b14'],[2,'#ac7f5746']]){\n    g.strokeStyle=color;g.lineWidth=size;g.stroke()\n   }\n   g.setLineDash([4,3]);g.lineWidth=1.5;g.strokeStyle='#fffcf2';g.stroke();g.setLineDash([])\n  }\n  flecks(g,w,h,4100)\n },5,3)\n const ecru=cloth(0xeee1d4,quilt,.0028)\n function plush(q,x,y,z,s,kind='bear',yaw=0){\n  const b=group(q,x,y,z);b.scale.setScalar(s);b.rotation.y=yaw\n  const bunny=kind==='bunny',fox=kind==='fox',cat=kind==='cat'\n  const hide=bunny?ivory:fox?flame:cat?slate:fur\n  const soft=(c,x,y,z,u,v,d,k=0)=>{const a=oval(b,c,x,y,z,u,v,d);a.rotation.z=k;return a}\n  soft(hide,0,.349,0,.282,.346,.219)\n  soft(fox?ivory:linen,0,.32,.115,.194,.242,.131)\n  soft(hide,0,.74,.02,.322,.292,.283)\n  for(let i of [-1,1]){\n   soft(hide,.23*i,.153,.213,.148,.158,.182,-i*.34)\n   soft(fox?ivory:linen,.23*i,.135,.365,.084,.085,.032)\n   soft(hide,.282*i,.402,.074,.108,.216,.122,i*.39)\n   if(bunny){\n    soft(hide,.315*i,.69,.01,.101,.342,.092,i*.21)\n    soft(blush,.319*i,.663,.089,.059,.236,.029,i*.21)\n   }else if(fox||cat){\n    cyl(b,hide,.219*i,.963,.008,.01,.263,.13,8).rotation.z=-i*.19\n    cyl(b,blush,.219*i,.96,.072,.005,.187,.066,7).rotation.z=-i*.19\n   }else{\n    soft(hide,.228*i,.943,.014,.112,.12,.099)\n    soft(linen,.228*i,.949,.087,.065,.067,.034)\n   }\n   soft(ink,.117*i,.788,.276,.023,.028,.022)\n  }\n  soft(ivory,0,.665,.266,.132,.096,.088)\n  soft(bunny?0xbc766f:ink,0,.702,.35,.045,.032,.022)\n  if(bunny)for(let i of [-1,1])soft(blush,.075*i,.518,.24,.093,.058,.042,i*.34)\n  shadow(b,0,.064,1.34,.93,.43,.005)\n  return b\n }\n function pillow(q,col,x,y,z,w,d,h,yaw=0){\n  const a=group(q,x,y,z);a.rotation.y=yaw\n  const shape=(u,v)=>{\n   const X=2*u-1,Z=1-2*v\n   const loft=pow(Math.max(.00002,(1-X*X)*(1-Z*Z)),.41)\n   return [X*w*.5*(1-.067*cos(Z*pi/2)),h*(.06+.94*loft+.018*sin(19*X+Z*8)+.017*cos(Z*27-X*3)),Z*d*.5*(1-.095*cos(X*pi/2))]\n  }\n  sheet(a,col,15,10,shape)\n  sheet(a,col,9,6,(u,v)=>{const [x,y,z]=shape(1-u,v);return [x,-.59*y,z]})\n  for(let k=0;k<4;k++){\n   let pts=Array.from({length:10},(_,i)=>k<2?shape(k,i/9):shape(i/9,k-2))\n   tube(a,ivory,pts,.0045,10)\n  }\n  return a\n }\n // The ivory rug is woven in nested hexagons with a muted ring of colour in each cell.\n {\n  const rug=pattern(736,1120,(g,w,h)=>{\n   g.fillStyle='#efe8dc';g.fillRect(0,0,w,h)\n   const colors=['#977865','#ad9567','#a09b91','#6b7b84','#c6bdab','#ab9588']\n   const r=83\n   for(let i=-1;i<=7;i++)for(let j=-1;j<10;j++){\n    const x=1.5*r*i+54,y=Math.sqrt(3)*r*(j+(i%2)*.5)+54\n    const tone=colors[Math.floor(rnd()*colors.length)]\n    for(let n=0;n<6;n++){\n     const radius=r-n*12.1\n     g.strokeStyle=n===4?tone:n===5?'#f8f6ee':'#d0c9bd';g.lineWidth=n===4?15:n===5?9:2\n     g.beginPath()\n     for(let k=0;k<6;k++)g.lineTo(x+radius*cos(k*pi/3),y+radius*sin(k*pi/3))\n     g.closePath();g.stroke()\n    }\n   }\n   g.strokeStyle='#d5cec2';g.lineWidth=6;g.strokeRect(4,4,w-8,h-8)\n   flecks(g,w,h,56000)\n  })\n  const a=group(p,-.012,0,-.489)\n  box(a,putty,0,.005,0,1.65,.011,2.52)\n  mesh(a,new T.PlaneGeometry(1.65,2.52),mat(0xffffff,{map:rug,bumpMap:rug,bumpScale:.0018}),0,.011,0).rotation.x=-pi/2\n }\n // Three window panes, zebra roller blinds, dotted voile and heavier gathered curtains.\n {\n  const w=2.19,h=1.65,y=1.677\n  nightWindow(p,0,y,-2.636,w,h)\n  for(let x of [-w/2,-.375,.375,w/2])box(p,paint,x,y,-2.593,.067,h+.064,.082,.005)\n  for(let v of [y-h/2,y+h/2])box(p,paint,0,v,-2.59,w+.067,.06,.085)\n  for(let x of [-.35,.35])box(p,paint,x,1.6,-2.524,.022,.152,.025,.007)\n  const shade=pattern(128,192,(g,w,h)=>{\n   g.fillStyle='rgba(233,231,228,.84)';g.fillRect(0,0,w,119)\n   g.fillStyle='#e8e4de3d';g.fillRect(0,119,w,73)\n   for(let j=0;j<192;j+=4){g.fillStyle='#fff3';g.fillRect(0,j,128,1)}\n  },1,12)\n  const blinds=mat(0xffffff,{transparent:true,map:shade,depthWrite:false,roughness:1})\n  for(let i of [-1,0,1]){\n   const b=mesh(p,new T.PlaneGeometry(.678,1.53),blinds,.725*i,1.718,-2.544)\n   b.renderOrder=1\n   box(p,milk,.725*i,.947,-2.535,.674,.017,.024)\n  }\n  box(p,paint,0,.823,-2.507,2.42,.054,.271,.007)\n  box(p,milk,0,.482,-2.57,1.68,.608,.09)\n  for(let i=-17;i<=17;i++)box(p,milk,.046*i,.488,-2.504,.039,.589,.053)\n  for(let j=0;j<5;j++)box(p,[denim,ink,peach,mint,almond][j],-.776,.875+j*.036,-2.443,.332,.034,.183).rotation.y=.11*sin(j*6.2)\n  for(const x of [-.43,.544])box(p,milk,x,.926,-2.455,.221,.151,.118,.009)\n  const lace=pattern(192,192,(g,w,h)=>{\n   g.fillStyle='#fffceb6d';g.fillRect(0,0,w,h)\n   for(let i=0;i<4;i++)for(let j=0;j<4;j++){\n    g.fillStyle='#fffef6d4';g.beginPath();g.arc(10+i*48+(j%2?24:0),14+j*48,3.8,0,tau);g.fill()\n   }\n   for(let i=0;i<192;i+=5){g.fillStyle='#fff2';g.fillRect(i,0,1,192)}\n  },12,13)\n  const voile=mat(0xfffdf7,{map:lace,transparent:true,side:T.DoubleSide,depthWrite:false})\n  const veil=sheet(p,voile,104,10,(u,v)=>[2.62*(u-.5),.016+v*2.568,-2.366+.022*sin(144*u+v*.78)+.012*cos(41*u+1.24*v)])\n  veil.renderOrder=2\n  for(const s of [-1,1]){\n   const point=(u,v)=>[s*(.967+.058*v)+.511*u*s,.03+2.55*v+.009*cos(u*21)*(1-v),-2.283+.05*cos(34*u+1.3*v)+.018*sin(63*u-1.6*v)+.017*sin(17*u+v*2)+.052*pow(v,5)*cos(51*u)]\n   sheet(p,linen,38,19,point)\n   for(let b of [.018,.93])tube(p,linen,Array.from({length:38},(_,k)=>point(k/37,b)),.004)\n  }\n  box(p,paint,0,2.575,-2.387,3.065,.117,.394,.006)\n  box(p,putty,0,2.529,-2.188,3.061,.012,.008)\n  obstacle(p,0,-2.5,2.9,.295)\n }\n // Ivory built-in sliding wardrobe, satin panels and dark aluminium track.\n {\n  const graphite=mat(0x413e39,{metalness:.37,roughness:.42})\n  const panels=mat(0xf4f0e2,{roughness:.205,metalness:.055})\n  box(p,graphite,0,1.307,2.41,3.06,2.602,.458)\n  for(let k of [-1,0,1]){\n   const z=k?2.16:2.132\n   box(p,panels,k*1.011,1.31,z,1.001,2.529,.039,.004)\n   for(const s of [-1,1])box(p,graphite,k*1.011+s*.503,1.31,z-.018,.023,2.557,.039)\n  }\n  for(const y of [.028,2.603])box(p,graphite,0,y,2.154,3.066,.041,.086)\n  box(p,polishedMetal,0,.035,2.108,3.055,.009,.006)\n  obstacle(p,0,2.385,3.08,.53);shadow(p,0,2.143,4.35,.264,.51)\n }\n // Daybed beneath the empty TV bracket. The padding dips at each of the buttons.\n {\n  const b=group(left,.311,0,0),w=1.678\n  obstacle(b,0,.443,1.694,.89);shadow(b,0,.41,2.38,1.58,.48,.015)\n  for(const s of [-1,1]){\n   const x=s*.808\n   for(const z of [.089,.829]){\n    const h=z<.3?.964:.722\n    box(b,paint,x,h/2,z,.06,h,.06,.008)\n    cyl(b,paint,x,h+.013,z,.032,.024,.031,10)\n    oval(b,paint,x,h+.054,z,.036,.047,.036)\n   }\n   for(let j=0;j<7;j++){\n    const z=.178+j*.093\n    cyl(b,paint,x,.523,z,.012,.27,.012,8)\n    oval(b,paint,x,.527,z,.016,.06,.016,7)\n   }\n   box(b,paint,x,.687,.46,.046,.069,.715,.008)\n   box(b,paint,x,.342,.46,.048,.118,.709,.006)\n  }\n  for(const z of [.093,.825])box(b,paint,0,.264,z,w-.058,.161,.044,.005)\n  for(const x of [-.564,.564])disk(b,polishedMetal,x,.254,.85,.009,.006,8)\n  const arch=u=>.925+.129*pow(sin(pi*u),4.6)\n  box(b,paint,0,.611,.07,1.571,.601,.057)\n  const seat=pattern(756,336,(g,W,H)=>{\n   g.fillStyle='#efe4d7';g.fillRect(0,0,W,H)\n   for(let j=0;j<4;j++)for(let i=0;i<9;i++){\n    const x=(i+.5*(j%2))*94.5,y=H*(.16+.231*j)\n    const a=g.createRadialGradient(x,y,0,x,y,33)\n    a.addColorStop(0,'#604533bc');a.addColorStop(.24,'#836c5e65');a.addColorStop(1,'#a6917600')\n    g.fillStyle=a;g.fillRect(x-34,y-34,68,68)\n   }\n   flecks(g,W,H,15400)\n  })\n  sheet(b,cloth(0xdfd5c6,seat),64,26,(u,v)=>{\n   const w=u*8,y=(1-v-.16)/.231,cell=Math.round(y),x=w-(cell%2)*.5\n   const r=(x-Math.round(x))**2+(y-cell)**2\n   const pull=exp(-r*22),fold=pow((1+cos((2*x+y)*pi))*.5,18)*exp(-r*5)\n   return [(u-.5)*1.57,.344+(arch(u)-.344)*v,.139-.038*pull-.008*fold-.019*pow(2*v-1,8)]\n  })\n  for(let j=0;j<4;j++)for(let i=0;i<8;i++){\n   const u=(i+.5*(j%2))/8\n   if(u>.02)disk(b,linen,(u-.5)*1.57,.344+(arch(u)-.344)*(.84-.231*j),.112,.011,.014,9)\n  }\n  sheet(b,paint,36,1,(u,v)=>[(u-.5)*1.592,arch(u)-.018+v*.063,.145])\n  sheet(b,paint,36,1,(u,v)=>[(u-.5)*1.592,arch(u)+.045,.145-.104*v])\n  tube(b,paint,Array.from({length:26},(_,j)=>[(j/25-.5)*1.59,arch(j/25)+.045,.144]),.006,26)\n  box(b,ivory,0,.382,.48,1.567,.166,.727,.05)\n  // Cloth curls around the mattress, lifting at the two bottom corners.\n  const blanket=(u,v)=>{\n   const a=2*u-1,t=Math.min(1,v*1.41),drop=Math.max(0,(v-.709)/.291)\n   const z=.124+t*.68+.071*sin(drop*1.91)+.009*cos(a*14+drop)*drop\n   const wrinkles=.012*sin(6*a+4*t)+.006*cos(15*a-5*t)+.0027*sin(43*a+2*t)+.012*exp(-((a+.36-.48*t)**2)*207)\n   return [.774*a,.516+wrinkles+.021*cos(a*2.7)-drop*.23+.042*drop*pow(a,6)+.016*sin(17*a)*drop,z]\n  }\n  sheet(b,ecru,42,18,(u,v)=>blanket(u,1-v))\n  tube(b,linen,Array.from({length:48},(_,k)=>blanket(k/47,1)),.005,48)\n  // Double folded blush throw lying across the foot of the bed.\n  sheet(b,blush,18,18,(u,v)=>{\n   const u0=.042+u*.284+.017*sin(4*v),pt=blanket(u0,1-v)\n   pt[1]+=.024+.038*sin(u*pi)**.55+.01*cos(29*u+v*3)\n   pt[2]+=.018*(1-v)+.027*pow(1-v,5)\n   return pt\n  })\n  pillow(b,ivory,.49,.56,.471,.414,.61,.094,-.073)\n  pillow(b,linen,.57,.65,.361,.294,.437,.086,.038).rotation.x=.17\n  plush(b,.615,.575,.283,.316,'fox',-.3).rotation.x=-.19\n  plush(b,.32,.535,.294,.235,'bear',-.18)\n  box(b,bronze,.013,1.71,.012,.337,.088,.021,.005)\n  for(let j=0;j<4;j++){\n   const x=(j-1.5)*.081+.013\n   box(b,bronze,x,1.71,.023,.074,.073,.011)\n   if(j===3)box(b,ink,x,1.71,.031,.029,.026,.008)\n   else{\n    disk(b,cocoa,x,1.71,.031,.027,.005)\n    disk(b,bronze,x,1.71,.034,.023,.004)\n    for(let d of [-1,1])disk(b,ink,x+.009*d,1.71,.037,.003,.003,6)\n   }\n  }\n  box(b,black,-.043,1.534,.026,.046,.228,.043)\n  for(const y of [1.451,1.617]){\n   box(b,black,-.197,y,.035,.329,.038,.029)\n   for(let i=0;i<6;i++)box(b,bronze,-.338+i*.047,y,.0505,.026,.005,.002).rotation.z=.62\n  }\n }\n // Small toy kitchen with a timber top, oven, enamel pots and dishes.\n {\n  const a=group(left,-.832,0,0)\n  obstacle(a,0,.17,.535,.333);shadow(a,0,.17,.823,.63,.36)\n  for(let s of [-1,1])for(let f of [.058,.267])box(a,wood,.21*s,.059,f,.03,.118,.03)\n  box(a,putty,0,.291,.158,.508,.383,.287)\n  box(a,paint,0,.264,.307,.486,.312,.019,.016)\n  box(a,glass,0,.247,.321,.383,.182,.014,.006)\n  box(a,bronze,0,.381,.349,.34,.018,.02,.004)\n  for(let j of [-1,1])rod(a,polishedMetal,[j*.151,.381,.317],[j*.151,.381,.352],.006)\n  for(let j of [-1,0,1])disk(a,wood,j*.092,.454,.317,.025,.02)\n  box(a,wood,0,.498,.175,.532,.035,.344,.008)\n  box(a,ink,-.094,.519,.219,.246,.01,.198,.004)\n  cyl(a,grey,-.109,.535,.22,.07,.029)\n  cyl(a,pink,-.109,.562,.22,.074,.021)\n  rod(a,pink,[-.17,.54,.24],[-.256,.54,.266],.012)\n  box(a,polishedMetal,.142,.522,.215,.16,.017,.155,.007)\n  oval(a,grey,.141,.531,.214,.067,.005,.063,15)\n  tube(a,polishedMetal,[[.146,.52,.109],[.146,.637,.11],[.145,.639,.178],[.145,.613,.185]],.008)\n  for(const s of [-1,1])box(a,wood,.23*s,.635,.045,.02,.275,.035)\n  box(a,paint,0,.723,.062,.524,.021,.12,.005)\n  for(let j=0;j<7;j++){\n   const x=(j-3)*.061,h=.053+.052*rnd()\n   cyl(a,[mint,peach,sky,lilac,cream,amber,pink][j],x,.735+h*.5,.065,.022,h,.024,10)\n   cyl(a,milk,x,.741+h,.065,.022,.012,.022,10)\n  }\n  for(let j=0;j<3;j++)box(a,[sky,mint,almond][j],-.168+j*.068,.579,.066,.059,.127,.069)\n  box(a,bronze,-.059,.946,.015,.151,.078,.025,.005)\n  for(let j of [-1,1])box(a,0x64594e,-.059+j*.03,.946,.028,.056,.055,.006)\n  const v=group(a,0,0,.525)\n  cyl(v,putty,0,.044,0,.164,.081,.166,36)\n  cyl(v,milk,0,.084,0,.161,.013,.162,36)\n  cyl(v,milk,-.045,.1,.036,.046,.018,.046,20)\n  box(v,black,.135,.055,0,.012,.037,.14)\n  shadow(v,0,0,.5,.5,.34)\n }\n // Writing desk and an adjustable white bentwood chair.\n {\n  const a=group(left,1.766,0,0)\n  obstacle(a,0,.274,1.178,.55);shadow(a,0,.233,1.74,1.19,.47)\n  box(a,paint,0,.727,.3,1.151,.04,.538,.006)\n  box(a,paint,-.402,.377,.28,.317,.666,.476)\n  for(let j=0;j<3;j++){\n   box(a,milk,-.404,.17+j*.201,.531,.309,.19,.02,.006)\n   box(a,bronze,-.404,.228+j*.201,.551,.197,.012,.021)\n  }\n  for(let x of [.27,.548])box(a,paint,x,.365,.28,.022,.694,.468)\n  for(let y of [.05,.341]){\n   box(a,paint,.405,y,.28,.261,.027,.461)\n   for(let i=0;i<3;i++)box(a,[denim,peach,mint][i],.41,y+.039+i*.038,.37,.186,.035,.24).rotation.y=(rnd()-.5)*.15\n  }\n  const screen=group(a,.295,.746,.164);screen.rotation.y=-.173\n  box(screen,polishedMetal,0,.008,.031,.181,.015,.16,.006)\n  box(screen,polishedMetal,0,.099,0,.097,.171,.016).rotation.x=-.22\n  box(screen,polishedMetal,0,.317,0,.487,.336,.032,.015)\n  box(screen,glass,0,.334,.019,.482,.297,.013,.005)\n  disk(screen,ink,0,.17,.018,.009,.004)\n  const keys=pattern(512,184,(g,w,h)=>{\n   g.fillStyle='#16171d';g.fillRect(0,0,w,h)\n   for(let j=0;j<6;j++)for(let i=0;i<17;i++){\n    g.fillStyle='#42444b';g.fillRect(i*30+3,j*30+3,26,24)\n    g.fillStyle='#dedede';g.fillRect(i*30+10,j*30+10,5,3)\n   }\n  })\n  box(a,black,.162,.76,.419,.377,.023,.141,.006)\n  mesh(a,new T.PlaneGeometry(.367,.133),mat(milk,{map:keys}),.162,.772,.419).rotation.x=-pi/2\n  oval(a,black,.463,.767,.389,.036,.022,.055)\n  tube(a,black,[[.472,.758,.363],[.57,.764,.291],[.597,.698,.29],[.593,.355,.164],[.588,.243,.023]],.003)\n  const shades=[peach,denim,red,sky,mint,cream,lilac,amber]\n  for(let j=0;j<11;j++){\n   const x=-.536+j*.025,h=.259+.079*rnd(),k=shades[j%8]\n   box(a,k,x,.751+h/2,.247,.024,h,.216)\n   box(a,milk,x,.751+h/2,.356,.019,h-.019,.004)\n   for(let y of [.78,.81,.95])box(a,k,x,y,.36,.016,.004,.004)\n  }\n  for(let j=0;j<2;j++){\n   const x=-.172+.099*j\n   cyl(a,j?milk:peach,x,.821,.192,.042,.149,.038,14)\n   for(let i=0;i<10;i++){\n    const u=i*2.4\n    rod(a,shades[(i+j)%8],[x,.821,.19],[x+.056*cos(u),.981+rnd()*.086,.192+.056*sin(u)],.0046,6)\n   }\n  }\n  box(a,denim,-.166,.76,.41,.122,.021,.141,.006)\n  oval(a,amber,-.072,.781,.365,.034)\n  const b=group(a,.056,0,.819);b.rotation.y=-.075\n  obstacle(b,0,0,.438,.478)\n  shadow(b,0,0,.822,.777,.39)\n  const support=new T.Shape()\n  support.moveTo(-.245,.02);support.lineTo(-.244,.086)\n  support.lineTo(.126,.908);support.quadraticCurveTo(.138,.953,.178,.953)\n  support.quadraticCurveTo(.23,.944,.226,.897)\n  support.lineTo(-.084,.215);support.quadraticCurveTo(-.126,.074,-.005,.074)\n  support.lineTo(.186,.074);support.quadraticCurveTo(.24,.125,.27,.078)\n  support.lineTo(.27,.025);support.quadraticCurveTo(.267,.004,.237,.004)\n  support.lineTo(-.208,.004);support.quadraticCurveTo(-.245,.004,-.245,.02)\n  const ply=new T.ExtrudeGeometry(support,{depth:.027,bevelThickness:.004,bevelSize:.004,bevelSegments:2,curveSegments:5})\n  ply.rotateY(-pi/2)\n  for(let s of [-1,1]){\n   const x=.2*s\n   mesh(b,ply,paint,x+.0135,0,0)\n   for(let j=0;j<14;j++){\n    const y=.141+.054*j,z=-.201+(y-.077)*.449\n    const r=j===6||j===2?.009:.004\n    for(let t of [-1,1])oval(b,j===6||j===2?polishedMetal:bronze,x+.0175*t,.001+y,z,.002,r,r,6)\n   }\n  }\n  box(b,paint,0,.475,-.066,.411,.042,.381,.014)\n  box(b,paint,0,.24,-.154,.402,.031,.263,.013)\n  box(b,paint,0,.812,.166,.424,.19,.026,.012).rotation.x=.376\n  tube(b,milk,[[-.193,.885,.177],[-.18,.972,.211],[.18,.972,.211],[.193,.885,.177]],.012,13)\n }\n // Small child's bed perpendicular to the window. Rounded ends, interrupted rail,\n // oat-coloured tie-on bumper, crochet blanket and a long segmented fox bolster.\n {\n  const b=group(p,.599,0,-1.785),half=.864,d=.423\n  obstacle(b,0,0,1.767,.875)\n  shadow(b,0,0,2.52,1.56,.52,.014)\n  function rail(y,h){\n   for(let s of [-1,1]){\n    box(b,paint,0,y,s*d,1.44,h,.026)\n    box(b,paint,s*half,y,0,.026,h,.561)\n    for(let k of [-1,1]){\n     for(let j=0;j<7;j++){\n      const a=(j+.5)*pi/14\n      box(b,paint,s*(.721+.143*cos(a)),y,k*(.281+.143*sin(a)),.026,h,.034).rotation.y=-s*k*a\n     }\n    }\n   }\n  }\n  rail(.302,.125)\n  for(const s of [-1,1]){\n   for(const z of [-d,d]){\n    box(b,wood,s*.717,.421,z,.057,.84,.05,.006)\n    for(let y of [.288,.781])disk(b,polishedMetal,s*.717,y,z+.026,.006,.003,8)\n    shadow(b,s*.717,z,.201,.233,.43,.015)\n   }\n   for(let j=0;j<5;j++)box(b,paint,s*half,.516,.12*(j-2),.024,.461,.031)\n   for(let k of [-1,1]){\n    for(let j=0;j<5;j++){\n     const x=s*(.247+.097*j)\n     box(b,paint,x,.54,k*d,.031,.418,.026)\n    }\n    for(let j=0;j<7;j++){\n     const a=(j+.5)*pi/14\n     box(b,paint,s*(.721+.143*cos(a)),.778,k*(.281+.143*sin(a)),.026,.108,.034).rotation.y=-s*k*a\n    }\n   }\n   box(b,paint,s*half,.778,0,.026,.108,.569)\n   box(b,paint,s*.468,.778,d,.508,.108,.026,.011)\n   box(b,paint,s*.025+s*.07,.537,-d,.031,.428,.026)\n  }\n  box(b,paint,0,.778,-d,1.443,.108,.026)\n  box(b,ivory,0,.388,0,1.664,.155,.8,.06)\n  box(b,linen,0,.574,-.351,1.59,.281,.076,.036)\n  for(let i=0;i<8;i++){\n   const x=(i-3.5)*.198\n   oval(b,i%2?almond:linen,x,.589,-.328,.137,.151,.067)\n   if(i%2===0)tube(b,putty,[[x,.674,-.268],[x,.782,-.369],[x,.841,-.426],[x,.759,-.452]],.009,8)\n  }\n  function cover(u,v){\n   const a=2*u-1,w=2*v-1,fold=exp(-((a+.18-v*.51)**2)*137)\n   return [.818*a*(1-.056*w**8),.486+.011*cos(15*u+8*v)+.023*fold+.007*sin(u*27-w*9)-.014*a**8,.384*w+.029*sin(a*8+w)*v**6]\n  }\n  sheet(b,knit,34,14,(u,v)=>cover(u,1-v))\n  tube(b,ivory,Array.from({length:34},(_,i)=>cover(i/33,1)),.008,34)\n  pillow(b,ivory,.63,.544,.008,.373,.534,.067,.039)\n  plush(b,-.687,.495,-.083,.252,'cat',.35)\n  plush(b,-.546,.498,-.122,.205,'bunny',.218)\n  plush(b,-.761,.475,.158,.17,'bear',.18)\n  plush(b,.715,.525,-.205,.18,'bear',.34)\n  const fox=group(b,.129,.563,-.155)\n  fox.rotation.y=.082\n  for(let i=0;i<5;i++)oval(fox,flame,.305-i*.133,.021,.005,.107,.099-i*.004,.098,11)\n  const snout=group(fox,-.342,.021,.008)\n  oval(snout,flame,0,0,0,.136,.107,.115,14)\n  oval(snout,ivory,-.078,-.041,.033,.106,.066,.094,11)\n  oval(snout,ink,-.18,-.034,.046,.017,.016,.018,7)\n  for(const s of [-1,1]){\n   cyl(snout,flame,.025,.089,s*.064,.006,.091,.045,7).rotation.x=.31*s\n   oval(snout,ink,-.097,.019,s*.078,.009,.012,.008,7)\n   oval(fox,flame,-.248,-.045,.103*s,.075,.042,.08).rotation.y=s*.44\n   oval(fox,ivory,-.274,-.051,.15*s,.047,.034,.046)\n  }\n  oval(fox,flame,.438,.03,0,.15,.07,.07)\n  oval(fox,ivory,.554,.044,0,.077,.055,.057)\n }\n function sconce(u){\n  const q=group(right,u,1.812,.022)\n  box(q,polishedMetal,0,0,0,.196,.172,.024)\n  const screen=pattern(256,96,(g,w,h)=>{\n   for(let i=0;i<32;i++){\n    let grad=g.createLinearGradient(i*8,0,i*8+8,0)\n    grad.addColorStop(0,'#d0c7bb');grad.addColorStop(.58,'#fffdf5');grad.addColorStop(1,'#e1dcd5')\n    g.fillStyle=grad;g.fillRect(i*8,0,8,h)\n   }\n  })\n  const lamp=mat(0xfffcf6,{map:screen,emissive:0xffe6bc,emissiveIntensity:.065,side:T.DoubleSide})\n  sheet(q,lamp,32,1,(u,v)=>[-.145*cos(pi*u),.202*(v-.5),.107*sin(pi*u)])\n  for(let s of [-1,1])tube(q,polishedMetal,Array.from({length:15},(_,i)=>[-.145*cos(pi*i/14),s*.1,.107*sin(pi*i/14)]),.0025,16)\n  return q\n }\n function stocking(q,x,flip){\n  const b=group(q,x,-.18,.079)\n  b.rotation.z=flip*.19\n  box(b,berry,0,.035,0,.011,.142,.008)\n  const patch=pattern(192,256,(g,w,h)=>{\n   g.fillStyle='#9e1424';g.fillRect(0,0,w,h)\n   g.fillStyle='#234d39';g.fillRect(0,0,w,44)\n   for(let j=0;j<12;j++){\n    g.fillStyle=j%3?'#d281334b':'#17100b69';g.fillRect(j*16,0,8,44)\n   }\n   for(let j=0;j<2;j++){g.fillStyle='#f8c46a';g.fillRect(0,7+j*26,w,3)}\n   const dot=(x,y,r,k)=>{g.beginPath();g.arc(x,y,r,0,tau);g.fillStyle=k;g.fill()}\n   if(flip<0){\n    dot(98,145,54,'#fff6dc');dot(98,110,45,'#f8b989')\n    g.fillStyle='#cf2624';g.fillRect(55,58,87,38);dot(66,63,18,'#fff6dc')\n    for(let k=0;k<6;k++)dot(52+18*k,91,11,'#fff8e4')\n    dot(99,145,20,'#9b2518')\n    for(let k=0;k<7;k++)dot(50+16*k,157+21*sin(k*pi/6),16,'#fff5dc')\n   }else{\n    g.strokeStyle='#c17c35';g.lineWidth=11\n    for(let s of [-1,1]){\n     g.beginPath();g.moveTo(98+s*19,127);g.lineTo(98+s*68,70)\n     g.moveTo(98+s*39,101);g.lineTo(98+s*36,61);g.stroke()\n    }\n    dot(98,134,52,'#d59043');dot(98,166,35,'#f4cb92');dot(98,156,17,'#bd2228')\n   }\n   for(let s of [-1,1])dot(98+20*s,116,6,'#281816')\n   for(let k=0;k<20;k++){let x=rnd()*w,y=45+rnd()*200;if(x<34||x>162||y>210)dot(x,y,3,'#fff7dd')}\n   flecks(g,w,h,3300)\n  })\n  const sewn=cloth(0xffffff,patch,.002)\n  box(b,berry,0,-.116,0,.143,.223,.037,.018)\n  oval(b,berry,flip*.041,-.204,.002,.1,.047,.023)\n  sheet(b,sewn,9,10,(u,v)=>[(u-.5)*.141,-.226+v*.218,.021+.009*cos((u-.5)*pi)+.0018*sin(15*u+v)])\n  tube(b,bronze,[[.008,-.24,0],[.005,-.28,0],[0,-.3,0]],.002)\n  oval(b,cocoa,0,-.306,0,.013,.024,.013,6)\n }\n const wallLight=sconce(-.664)\n stocking(wallLight,-.068,-1)\n stocking(wallLight,.068,1)\n sconce(.655)\n // Round children's dressing mirror, curved boucle chair, lamp and basket.\n {\n  const q=group(right,-.918,0,0)\n  obstacle(q,0,.237,.761,.472)\n  shadow(q,0,.274,1.226,.88,.4,.014)\n  for(let s of [-1,1])for(let t of [-1,1]){\n   const x=.307*s,z=.244+t*.15\n   rod(q,wood,[x,.608,z],[x+s*.031,.023,z+t*.047],.022,10)\n   shadow(q,x+s*.031,z+t*.047,.158,.16,.46,.014)\n  }\n  box(q,paint,0,.649,.234,.737,.125,.434,.007)\n  box(q,paint,0,.711,.235,.753,.016,.445,.004)\n  box(q,milk,0,.652,.457,.718,.097,.012)\n  box(q,bronze,0,.654,.472,.105,.014,.017)\n  disk(q,milk,-.067,.949,.052,.245,.031,44)\n  mirror(q,-.067,.949,.071,.448,.448,.224,0)\n  rim(q,paint,-.067,.949,.079,.231,.009,42)\n  const chair=group(q,-.057,0,.513)\n  obstacle(chair,0,0,.344,.33);shadow(chair,0,0,.65,.69,.34,.014)\n  for(const i of [-1,1])for(let s of [-1,1]){\n   rod(chair,wood,[i*.1,.354,s*.089],[i*.142,.014,s*.136],.016)\n  }\n  cyl(chair,linen,0,.366,0,.16,.082,.157,26)\n  oval(chair,linen,0,.407,0,.157,.019,.155,16)\n  sheet(chair,linen,25,5,(u,v)=>{\n   const a=(u-.5)*3.32,r=.148+.025*v\n   return [sin(a)*r,.345+v*(.152+.088*cos(a)),cos(a)*r]\n  })\n  tube(chair,linen,Array.from({length:19},(_,i)=>{const a=(i/18-.5)*3.32;return [.172*sin(a),.497+.088*cos(a),.172*cos(a)]}),.009,22)\n  cyl(q,brass,.261,.741,.181,.036,.044,.063)\n  cyl(q,pink,.261,.817,.181,.024,.142,.026)\n  cyl(q,brass,.261,.882,.181,.006,.112,.006,8)\n  const shade=sheet(q,slate,40,1,(u,v)=>{\n   const r=.084-.041*v+.004*cos(tau*20*u)\n   return [.261+sin(tau*u)*r,.877+.134*v,.181+r*cos(tau*u)]\n  })\n  for(let i of [0,1])rim(q,bronze,.261,.877+.134*i,.181,.084-.041*i,.002).rotation.x=pi/2\n  tube(right,putty,[[-.63,.756,.035],[-.409,.85,.009],[-.02,.918,.009],[.402,.896,.008],[.68,.846,.012]],.002)\n  cyl(q,tan,-.251,.786,.179,.104,.131,.079,18)\n  for(let j=0;j<7;j++)rim(q,wood,-.251,.731+j*.019,.179,.08+.0036*j,.005,16).rotation.x=pi/2\n  for(let i=0;i<8;i++){\n   const x=-.25+.064*cos(2.4*i),z=.178+.05*sin(2.4*i)\n   rod(q,[pink,brass,mint,cocoa][i%4],[x,.827,z],[x+.013,.91,z-.009],.005)\n   oval(q,[peach,blush,ivory,fur][i%4],x+.013,.909,z,.019,.028,.018,7)\n  }\n  plush(q,-.18,.722,.335,.245,'bunny',-.28)\n  const brush=group(q,.017,.745,.344);brush.rotation.y=.41\n  oval(brush,cocoa,0,.011,0,.062,.025,.054)\n  for(let i=0;i<19;i++)rod(brush,ink,[.032*cos(i),.032,.036*sin(i)],[.045*cos(i),.074+rnd()*.029,.044*sin(i)],.005,4)\n  box(brush,cocoa,.081,.013,0,.121,.023,.024,.006)\n }\n // A little frosted fir. The red felt antlers are clipped to a plush headband.\n {\n  const x=-.17,z=.326\n  obstacle(right,x,z,.482,.48)\n  tree(right,x,z,.848,true)\n  const q=group(right,x,.792,z+.07);q.rotation.z=-.16\n  const spark=mat(0xcd2137,{metalness:.2,roughness:.36})\n  for(const s of [-1,1]){\n   oval(q,blush,.098*s,.012,0,.097,.04,.039).rotation.z=s*.28\n   oval(q,brass,.083*s,.077,-.019,.047,.051,.035)\n   tube(q,spark,[[.068*s,.059,-.014],[.086*s,.14,0],[.098*s,.205,.007],[.147*s,.262,.011]],.009,9)\n   tube(q,spark,[[.088*s,.141,.002],[.144*s,.163,.003],[.183*s,.195,.003]],.008,6)\n   rod(q,spark,[.144*s,.164,.004],[.149*s,.209,.005],.007)\n   rod(q,spark,[.112*s,.22,.006],[.092*s,.258,.005],.007)\n   rod(q,spark,[.127*s,.245,.01],[.172*s,.25,.005],.006)\n  }\n  tube(q,red,[[-.093,.009,0],[-.126,-.094,0],[-.062,-.158,.006],[.023,-.15,.011],[.118,-.087,.012],[.099,.02,0]],.011)\n  oval(q,blush,-.012,-.039,.021,.063,.078,.051)\n  oval(q,ivory,-.009,-.039,.069,.032,.021,.017)\n  for(const s of [-1,1])oval(q,ink,.024*s-.012,-.015,.068,.005)\n  cyl(right,berry,x,.06,z,.145,.12,.143,20)\n  rim(right,milk,x,.1,z,.146,.006).rotation.x=pi/2\n }\n // Open-front doll house with a little attic, cut scallops and a toy car below.\n {\n  const q=group(right,.504,0,0),w=.672,z=.192\n  obstacle(q,0,z,w,.368)\n  shadow(q,0,z,.994,.684,.39)\n  const dots=pattern(180,180,(g,w,h)=>{\n   g.fillStyle='#ffedde';g.fillRect(0,0,w,h)\n   for(let j=0;j<6;j++)for(let k=0;k<6;k++){\n    g.fillStyle='#d2afa3';g.beginPath();g.arc(k*30+6+(j%2)*15,j*30+10,2.7,0,tau);g.fill()\n   }\n  },3,3)\n  const paper=mat(0xfffbef,{map:dots})\n  box(q,paper,0,.456,.034,.652,.613,.015)\n  for(let y of [.146,.448,.758])box(q,paint,0,y,z,w,.018,.318)\n  for(const s of [-1,1]){\n   const x=s*.326\n   box(q,milk,x,.455,z,.017,.61,.318)\n   box(q,wood,x*.95,.072,.301,.04,.142,.037)\n   box(q,wood,x*.95,.072,.066,.04,.142,.037)\n   for(let y of [.305,.584]){\n    const a=group(q,s*.345,y,.196);a.rotation.y=s*pi/2\n    box(a,green,0,0,0,.129,.15,.008)\n    for(let i of [-1,1])for(let j of [-1,1])box(a,0x6a8e9c,i*.029,j*.032,.007,.048,.052,.007)\n    box(a,green,0,-.076,.007,.164,.016,.027)\n   }\n  }\n  box(q,milk,-.038,.298,z,.014,.286,.31)\n  box(q,milk,.032,.606,z,.014,.29,.31)\n  const gable=new T.Shape()\n  gable.moveTo(-.33,.75);gable.lineTo(0,1.056);gable.lineTo(.33,.75);gable.closePath()\n  mesh(q,new T.ShapeGeometry(gable),paint,0,0,.046)\n  for(let s of [-1,1]){\n   const roof=group(q,s*.177,.912,z);roof.rotation.z=-s*.738\n   box(roof,paint,0,0,0,.493,.023,.383)\n   box(roof,green,0,-.007,.191,.499,.048,.017)\n   for(let j=-5;j<=5;j++)disk(roof,green,.045*j,-.027,.192,.023,.016,9)\n   box(roof,green,s*.243,-.009,0,.017,.045,.379)\n  }\n  const tower=group(q,-.191,0,.15)\n  box(tower,paint,0,.974,0,.083,.198,.087)\n  for(let s of [-1,1])box(tower,green,.026*s,1.087,0,.075,.014,.117).rotation.z=-s*.736\n  disk(tower,ink,0,1.042,.045,.019,.004)\n  // Tiny rooms. Armchair and dining set, kitchenette, cot, bear and attic dolls.\n  box(q,lilac,-.195,.199,.17,.182,.061,.159,.008)\n  box(q,pink,-.195,.258,.101,.181,.118,.043,.007)\n  for(let i of [-1,1])box(q,peach,-.195+.08*i,.234,.193,.032,.07,.159,.006)\n  oval(q,cream,-.17,.264,.141,.047,.035,.025)\n  const littleSeat=(x,y,z,k)=>{\n   box(q,k,x,y+.035,z,.062,.071,.061,.006)\n   box(q,k,x,y+.083,z-.028,.062,.062,.009)\n  }\n  littleSeat(.051,.155,.138,mint)\n  littleSeat(.254,.155,.148,mint)\n  cyl(q,wood,.157,.211,.216,.019,.111,.023,9)\n  cyl(q,milk,.157,.27,.216,.092,.012,.092,15)\n  for(let j=0;j<4;j++)oval(q,j%2?red:amber,.155+.018*cos(j*2.39),.282,.208+.017*sin(j*2.39),.012,.011,.011,7)\n  box(q,amber,-.197,.538,.108,.216,.161,.116)\n  box(q,wood,-.197,.625,.108,.234,.013,.126)\n  box(q,black,-.236,.539,.171,.098,.073,.012)\n  for(let i of [0,1])cyl(q,grey,-.242+.091*i,.635,.106,.039,.008,.039,12)\n  cyl(q,sky,-.242,.654,.107,.026,.033,.026,10)\n  box(q,green,.191,.526,.206,.167,.116,.221)\n  box(q,ivory,.191,.596,.195,.164,.023,.216,.009)\n  oval(q,pink,.192,.622,.126,.069,.022,.042)\n  for(let i=0;i<3;i++){\n   const x=(i-1)*.056\n   const toy=group(q,x,.819,.243);toy.rotation.x=-1.24;toy.rotation.z=.31*i-.3\n   oval(toy,[amber,blush,denim][i],0,0,0,.031,.071,.027)\n   oval(toy,peach,0,.076,0,.027)\n   oval(toy,cocoa,0,.09,-.01,.03)\n   for(let s of [-1,1])rod(toy,peach,[s*.011,-.038,0],[s*.012,-.115,.003],.007,5)\n  }\n  // The pink bag on the roof has a curved shoulder strap and rainbow appliqué.\n  const bag=group(q,.106,1.03,.22);bag.rotation.z=-.586\n  box(bag,peach,0,0,0,.192,.112,.061,.025)\n  for(let j=0;j<5;j++){\n   const a=.063-.009*j\n   tube(bag,[pink,amber,cream,mint,lilac][j],Array.from({length:10},(_,i)=>[-a*cos(pi*i/9),a*sin(pi*i/9)-.027,.033]),.005,11)\n  }\n  tube(bag,pink,[[-.078,.027,0],[-.13,.098,-.047],[.13,.131,-.087],[.289,-.015,-.09],[.288,-.119,-.087],[.077,0,-.026]],.008,23)\n  const car=group(q,-.014,.06,.244)\n  box(car,0xe768a3,0,0,0,.476,.061,.171,.023)\n  box(car,pink,.03,.046,0,.282,.046,.16,.02)\n  for(let i of [-1,1])for(let k of [-1,1]){\n   disk(car,ink,.157*i,-.023,k*.083,.037,.023,12)\n   disk(car,milk,.157*i,-.023,k*.096,.027,.005,12)\n   disk(car,polishedMetal,.157*i,-.023,k*.1,.015,.006,10)\n  }\n }\n // The floating vanity opposite the door, with fluted drawer and brass-framed mirror.\n {\n  const q=group(right,1.289,0,0)\n  obstacle(q,0,.206,.824,.421)\n  shadow(q,0,.156,1.223,.873,.31,.012)\n  box(q,paint,0,.763,.218,.818,.211,.396,.007)\n  box(q,putty,0,.76,.424,.782,.182,.013)\n  for(let i=0;i<50;i++)box(q,paint,(i-24.5)*.01562,.76,.437,.0136,.181,.019)\n  box(q,milk,0,.87,.225,.829,.021,.423,.004)\n  box(q,bronze,0,.845,.455,.196,.016,.028)\n  for(const x of [-.336,.354])box(q,bronze,x,.727,.062,.028,.118,.078)\n  const stool=group(q,.02,0,.512)\n  obstacle(stool,0,0,.371,.36)\n  shadow(stool,0,0,.758,.733,.49)\n  cyl(stool,linen,0,.278,0,.188,.277,.188,28)\n  oval(stool,linen,0,.412,0,.188,.034,.188,20)\n  rim(stool,putty,0,.404,0,.188,.004).rotation.x=pi/2\n  for(let j=0;j<3;j++){\n   const x=.191*sin(j*tau/3),z=.191*cos(j*tau/3)\n   rod(stool,brass,[x,.009,z],[x,.278,z],.007)\n   rod(stool,brass,[x,.144,z],[0,.144,0],.007)\n  }\n  const y=1.48,r=.241,span=.231\n  mirror(q,0,y,.051,r*2,2*(r+span),r,0)\n  for(let s of [-1,1]){\n   rod(q,brass,[r*s,y-span,.056],[r*s,y+span,.056],.009,10)\n   const arc=Array.from({length:26},(_,j)=>[r*cos(j*pi/25),y+s*(span+r*sin(j*pi/25)),.056])\n   tube(q,brass,arc,.009,26)\n  }\n  plush(q,-.249,.877,.282,.32,'bear',.132)\n  const llama=group(q,-.368,.883,.348)\n  oval(llama,ivory,0,.066,.002,.046,.069,.047)\n  oval(llama,ivory,0,.14,.006,.052,.047,.044)\n  for(const i of [-1,1]){\n   oval(llama,ivory,.027*i,.18,0,.012,.032,.013)\n   oval(llama,ink,.026*i,.148,.043,.004)\n   oval(llama,ivory,.021*i,.018,.033,.016,.022,.017)\n  }\n  oval(llama,putty,0,.128,.045,.019,.013,.014)\n  oval(llama,cocoa,0,.135,.057,.006)\n  const boxset=group(q,.249,.884,.192)\n  box(boxset,bronze,0,.083,0,.237,.166,.197,.005)\n  for(let j=0;j<3;j++){\n   box(boxset,[almond,linen,peach][j],0,.031+j*.053,.102,.219,.044,.024)\n   oval(boxset,brass,0,.032+j*.053,.119,.01,.007,.01)\n   box(boxset,brass,0,.056+j*.053,.11,.231,.004,.014)\n  }\n  for(let j=0;j<7;j++){\n   let x=(j%4-1.42)*.054,z=j<4?-.036:.031,h=.056+.043*rnd()\n   cyl(boxset,[pink,berry,blush,cream,peach,amber,milk][j],x,.167+h*.5,z,.021,h,.023,10)\n   cyl(boxset,j%2?brass:milk,x,.181+h,z,.012,.027,.014,9)\n  }\n  for(let j=0;j<7;j++)oval(boxset,j%2?pink:berry,.036*cos(j*tau/7),.283+.032*sin(j*tau/7),-.039,.026,.021,.023,7)\n  // Evergreen boughs, silver bows and miniature holiday cards around the glass.\n  const needles=pattern(224,112,(g,w,h)=>{\n   function limb(x,y,u,v,c,r){\n    g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.strokeStyle=c;g.lineWidth=r;g.stroke()\n   }\n   function sprig(x,y,u,v){\n    limb(x,y,u,v,'#493522',2.4)\n    for(let j=0;j<44;j++){\n     let t=j/45,px=x+(u-x)*t,py=y+(v-y)*t\n     const a=Math.atan2(v-y,u-x)\n     for(const s of [-1,1]){\n      const angle=a+s*(.5+.88*rnd()),l=9+rnd()*17\n      limb(px,py,px+l*cos(angle),py+l*sin(angle),['#143326','#3c5a36','#6e8155','#224d3a','#7f925f'][j%5],.9+1.6*rnd())\n     }\n    }\n   }\n   sprig(0,57,211,55)\n   for(let j=0;j<5;j++)sprig(19+j*31,57,94+j*25,56+(j%2?29:-28))\n  })\n  const garland=mat(0xffffff,{map:needles,alphaTest:.39,side:T.DoubleSide})\n  const frames=[]\n  for(let j=0;j<=32;j++){\n   const a=j*pi/32\n   frames.push([-.248*cos(a),1.713+.239*sin(a),.088])\n  }\n  frames.unshift([-.265,1.223,.067],[-.268,1.47,.092])\n  frames.push([.266,1.562,.09],[.243,1.415,.093])\n  tube(q,leaf,frames,.012,45)\n  const rail=new T.CatmullRomCurve3(frames.map(x=>new V(...x)))\n  const blade=new T.PlaneGeometry(.196,.094).translate(.073,0,0)\n  for(let j=0;j<=44;j++){\n   const t=j/44,side=t>.51?-1:1,pt=rail.getPointAt(t),n=rail.getTangentAt(t)\n   for(let k of [-1,1]){\n    const o=mesh(q,blade,garland,pt.x,pt.y,pt.z+.013)\n    o.rotation.set(.53*k,.24*sin(19*t),Math.atan2(n.y*side,n.x*side)+pi+k*(.20+.33*rnd()),'ZXY')\n    o.scale.setScalar(.52+.281*rnd())\n   }\n  }\n  const glitter=pattern(128,128,(g,w,h)=>{\n   g.fillStyle='#c2b097';g.fillRect(0,0,w,h)\n   for(let j=0;j<3600;j++){\n    g.fillStyle=j%4?'#a48c767a':'#fff3d4'\n    g.fillRect(w*rnd(),h*rnd(),1.7,1.8)\n   }\n  })\n  const ribbon=mat(0xfaf8ef,{map:glitter,roughness:.34,metalness:.29,side:T.DoubleSide})\n  function bow(x,y,scale,rot){\n   const b=group(q,x,y,.164);b.scale.setScalar(scale);b.rotation.z=rot\n   for(const s of [-1,1]){\n    sheet(b,ribbon,14,5,(u,v)=>{\n     const h=.012+.038*sin(u*pi)**.65\n     return [s*.116*sin(u*pi),h*(v*2-1)+.044*sin(u*pi),.032*sin(tau*u)+.007*cos(v*tau)]\n    })\n    sheet(b,ribbon,10,5,(u,v)=>[s*(u*.089+(v-.5)*.042),-.145*u+.016*abs(v-.5)*u,.026*sin(7*u)-.007*cos(6*v)])\n   }\n   oval(b,ribbon,0,0,.018,.028,.021,.022)\n  }\n  bow(-.119,1.964,1.15,.154);bow(.219,1.747,.61,-.58);bow(-.261,1.532,.51,.51)\n  for(let j=0;j<3;j++){\n   const x=j<2?-.31:.036,y=[1.36,1.548,1.978][j],a=group(q,x,y,.139)\n   a.rotation.z=j%2?.28:-.24\n   box(a,cocoa,0,0,0,.087,.114,.004)\n   box(a,cream,0,0,.003,.077,.102,.002)\n   box(a,j%2?green:denim,0,.009,.005,.068,.071,.002)\n   for(let i=-1;i<=1;i++)rod(a,milk,[0,.034,.008],[.022*i,-.013,.008],.0023,4)\n   oval(a,red,.013,-.012,.008,.012,.013,.005,6)\n  }\n }\n}\n\n;\n// Bake a small world-space ambient occlusion field for the static furniture.\n// Geometry is voxelised once and filtered at two scales. No external files.\nfunction bakeInterior(){\n if(!R.capabilities.isWebGL2)return;\n const nx=168,ny=48,nz=156,L=nx*ny,N=L*nz,d=16,occupied=new Float32Array(N);\n S.updateMatrixWorld(true);\n const a=new V(),b=new V(),c=new V(),u=new V(),v=new V();\n function vertex(p,f,i,m){\n  p.fromBufferAttribute(f,i).applyMatrix4(m);p.x+=4.42;p.y+=.18;p.z+=6.10;p.multiplyScalar(d);\n }\n for(let p of rooms)p.traverseVisible(o=>{\n  if(!o.isMesh||o.material.transparent||o.material.isShaderMaterial||o.material.isMeshBasicMaterial)return;\n  const g=o.geometry,idx=g.index?.array,f=g.attributes.position,M=o.matrixWorld;\n  for(let i=0,n=idx?idx.length:f.count;i<n;i+=3){\n   vertex(a,f,idx?idx[i]:i,M);vertex(b,f,idx?idx[i+1]:i+1,M);vertex(c,f,idx?idx[i+2]:i+2,M);\n   u.subVectors(b,a);v.subVectors(c,a);\n   let count=Math.ceil(Math.max(u.length(),v.length())*1.35);\n   for(let j=0;j<=count;j++)for(let k=0;k<=count-j;k++){\n    let x=a.x+(u.x*j+v.x*k)/count,y=a.y+(u.y*j+v.y*k)/count,z=a.z+(u.z*j+v.z*k)/count;\n    occupied[(x|0)+nx*(y|0)+L*(z|0)]=1\n   }\n  }\n });\n const tmp=new Float32Array(N),pixels=new Uint8Array(N*2);\n function smooth(input,out,off,r){\n  let s=1/(2*r+1),limit=N-r*off;\n  for(let i=r*off;i<limit;i++){\n   let tot=input[i];for(let j=1;j<=r;j++)tot+=input[i-j*off]+input[i+j*off];out[i]=tot*s\n  }\n }\n for(let i=0;i<4;i++){\n  const r=i<2?1:3;\n  smooth(occupied,tmp,1,r);smooth(tmp,occupied,nx,r);smooth(occupied,tmp,L,r);occupied.set(tmp);\n  if(i===1||i===3)for(let k=0;k<N;k++)pixels[k*2+(i>>1)]=Math.min(255,occupied[k]*268)\n }\n let field=new T.Data3DTexture(pixels,nx,ny,nz);\n field.format=T.RGFormat;field.type=T.UnsignedByteType;field.magFilter=field.minFilter=T.LinearFilter;field.unpackAlignment=1;field.needsUpdate=true;\n let seen=new Set();\n suite.traverse(o=>{\n  let m=o.material;if(!m?.isMeshStandardMaterial||seen.has(m))return;\n  seen.add(m);let code=m.onBeforeCompile,key=m.customProgramCacheKey();m.customProgramCacheKey=()=>key+'home';\n  m.onBeforeCompile=shader=>{\n   code.call(m,shader,R);shader.uniforms.interiorField={value:field};\n   shader.vertexShader='varying vec3 worldInterior;\\n'+shader.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\\nworldInterior=(modelMatrix*vec4(transformed,1.)).xyz;');\n   shader.fragmentShader='varying vec3 worldInterior; uniform highp sampler3D interiorField;\\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`\n   vec3 normHome=inverseTransformDirection(normal,viewMatrix);\n   vec3 gHome=(worldInterior+vec3(4.42,.18,6.1))*16.;\n   vec3 dimHome=vec3(168.,48.,156.);\n   float nearHome=texture(interiorField,(gHome+normHome*1.98)/dimHome).r;\n   float farHome=texture(interiorField,(gHome+normHome*3.47)/dimHome).g;\n   float shadeHome=clamp(nearHome*.88+farHome*1.58-.075,0.,.66);\n   float lumHome=1.-shadeHome;\n   vec2 posHome=worldInterior.xz;\n   float treeDist=length(worldInterior-vec3(-1.29,1.22,.99));\n   float winDist=length(worldInterior-vec3(-2.16,1.38,-4.58));\n   float bedDist=length(worldInterior-vec3(.31,1.57,-5.43));\n   vec3 bounce=vec3(.976,.99,1.)+vec3(-.08,.035,.40)*(1.-smoothstep(.42,1.9,treeDist))\n      +vec3(-.08,.025,.25)*(1.-smoothstep(.1,2.4,winDist))+vec3(.38,.12,.02)*(1.-smoothstep(.1,1.8,bedDist));\n   outgoingLight*=bounce*lumHome*(.815+.185*smoothstep(-.15,1.6,worldInterior.y));\n   #include <opaque_fragment>`);\n  }\n })\n}\n\n;\nshellBuild();ceiling();mainRoom();\nconst rooms=[shell];\nfunction room(fn,x,z){let p=group(suite,x,0,z);fn(p);rooms.push(p)}\nroom(kitchen,-2.58,-2.87);room(bedroom,.36,-4.06);room(kids,4.04,-.18);\nfor(let [n,p] of rooms.entries()){p.traverse(o=>{if(mirrors.includes(o))o.userData.room=n});batch(p)}\nsliding.position.x=.835;\nkidsDoor.rotation.y=-pi;\nsuite.updateMatrixWorld(true);bakeInterior();\nfor(let p of rooms){\n const prune=o=>{\n  for(let child of [...o.children])prune(child);\n  if(!o.children.length&&o.isGroup&&o!==p)o.removeFromParent();\n  o.matrixAutoUpdate=false;o.matrixWorldAutoUpdate=false\n };\n prune(p)\n}\nresize();\nfunction pose(x,y,z,tx,ty,tz,time=0){C.position.set(x,y,z);C.rotation.order='YXZ';C.lookAt(tx,ty,tz);draw(time)}\n\n;\nfunction makePresents15(){\n const root=group(suite),target=[-.654,.221,.989],spot=[.04,.55];\n obstacle(root,-.642,.985,.456,.81);\n const smooth=t=>(t=clamp(t,0,1),t*t*(3-2*t)),up=new V(0,1,0);\n const colors=['#223f7a','#096357','#af132d'];\n let seed15=1269;\n const dice=()=>((seed15=(1664525*seed15+1013904223)>>>0)/4294967296);\n function paper(color){\n  const {g,t}=surface(384);\n  g.fillStyle=color;g.fillRect(0,0,384,384);\n  for(let n=0;n<4600;n++){\n   g.fillStyle=n%2?'#ffffff10':'#1603071a';\n   g.fillRect(dice()*384,dice()*384,1+dice()*2,1.3)\n  }\n  g.strokeStyle='#ffdc8d';g.lineCap='round';\n  for(let j=0;j<7;j++)for(let i=0;i<5;i++){\n   g.save();g.translate((i+.5)*76.8,27+j*55);g.rotate(i*.2+.2*j);\n   if(j%2){\n    g.beginPath();g.lineWidth=2.2;\n    for(let k=0;k<6;k++){\n     g.rotate(pi/3);g.moveTo(0,0);g.lineTo(0,21);\n     g.moveTo(-5,15);g.lineTo(0,10);g.lineTo(5,15)\n    }\n    g.stroke()\n   }else{\n    g.fillStyle='#ffde9b';g.beginPath();g.rotate(pi/4);\n    for(let k=0;k<8;k++){g.rotate(pi/4);g.lineTo(0,k%2?3:11)}g.fill()\n   }\n   g.restore();\n   g.fillStyle='#f9c87a';g.beginPath();g.arc(i*76.8,24+j*55,2.4,0,7);g.fill()\n  }\n  for(const y of [5,10,373,378])g.fillRect(0,y,384,2);\n  return mat(0xffffff,{map:t,roughness:.43})\n }\n const gold=mat(0xffbf4f,{roughness:.29,metalness:.59,side:T.DoubleSide});\n const silk=(()=>{\n  const {g,t}=surface(128,64),gr=g.createLinearGradient(0,0,128,0);\n  ['#ac5b19','#fff1ad','#e8a731','#ffdb71','#ffcf59','#edac38','#ffe690','#c78520','#fff3b2','#ad621d'].forEach((c,i)=>gr.addColorStop(i/9,c));\n  g.fillStyle=gr;g.fillRect(0,0,128,64);\n  for(let x=3;x<127;x+=3){g.fillStyle='#fffdd522';g.fillRect(x,0,1,64)}\n  return mat(0xffffff,{map:t,roughness:.31,metalness:.52,side:T.DoubleSide})\n })();\n // Fold a ribbon about its centre line. The narrow edges roll in towards the knot.\n function strip(p,points,width,tail=false){\n  const c=new T.CatmullRomCurve3(points.map(vec)),vs=[],uv=[],ix=[];\n  const count=tail?16:24,n=6;\n  for(let i=0;i<=count;i++){\n   const t=i/count,f=c.getPoint(t),d=c.getTangent(t);\n   const v=tail?new V(d.z,0,-d.x):new V(0,.35*sin(t*2*pi),1);\n   v.addScaledVector(d,-v.dot(d)).normalize();\n   const a=new V().crossVectors(v,d).normalize();\n   for(let j=0;j<=n;j++){\n    const u=j/n,b=2*u-1;\n    const pos=f.clone().addScaledVector(v,b*width*(.32+.18*sin(pi*(tail?t*.58:t))))\n      .addScaledVector(a,.0014*(1-b*b)+.0007*cos(2*pi*b));\n    if(tail&&i===count)pos.addScaledVector(d,-.01*(1-Math.abs(b)));\n    vs.push(...pos.toArray());uv.push(u,t);\n    if(i&&j){const k=i*(n+1)+j;ix.push(k-n-2,k-1,k,k-n-2,k,k-n-1)}\n   }\n  }\n  const geo=new T.BufferGeometry();\n  geo.setAttribute('position',new T.Float32BufferAttribute(vs,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));\n  geo.setIndex(ix);geo.computeVertexNormals();mesh(p,geo,silk)\n }\n function bow(p,h){\n  const knot=group(p,0,h+.006,0);knot.rotation.y=-.23;\n  for(let side of [-1,1]){\n   const tab=group(knot);tab.rotation.y=side*.19;\n   strip(tab,[[0,.013,0],[.038*side,.043,-.004],[.065*side,.044,.001],[.073*side,.026,.004],[.051*side,.010,.009],[.011*side,.009,.002]],.037);\n   strip(knot,[[0,.004,0],[side*.025,.004,side*.023],[side*.051,.010,side*.05],[side*.067,.003,side*.076]],.029,true)\n  }\n  box(knot,gold,0,.017,0,.03,.024,.035,.01);\n  for(let s of [-1,1])ball(knot,gold,s*.012,.017,0,.005,.011,.016)\n }\n const shade15=(()=>{\n  const {g,t}=surface(128);\n  for(let i=0;i<24;i++){\n   const k=10+i;g.fillStyle='rgba(25,11,14,.034)';g.fillRect(k,k,128-k*2,128-k*2)\n  }\n  return t\n })();\n function gift15(i,x,z,base,angle,w,h,d){\n  const p=group(root),wrap=paper(colors[i]);\n  box(p,wrap,0,h*.414,0,w,h*.826,d);\n  box(p,0x542523,0,h*.823,0,w+.001,.003,d+.001,.001);\n  box(p,wrap,0,h*.917,0,w+.005,h*.166,d+.005,.0027);\n  for(let j=0;j<2;j++){\n   const q=group(p),len=j?w:d;q.rotation.y=j*pi/2;\n   box(q,gold,0,h*.495,0,w*.134,h*.994,len+.003,.0015);\n   box(q,gold,0,h*.911,0,w*.134,h*.192+j*.0017,len+.008,.002);\n   for(let f of [-1,1])box(q,gold,f*(w*.067+.0023),h*.501,0,.0013,h*1.005,len+.008)\n  }\n  bow(p,h);batch(p);\n  const shade=mesh(root,plane,new T.MeshBasicMaterial({map:shade15,transparent:true,depthWrite:false}),x,base-.0004,z);\n  shade.rotation.set(-pi/2,angle,0,'YXZ');shade.scale.set(w*1.72,d*1.72,1);\n  p.position.set(x,base,z);p.rotation.y=angle;\n  return {p,shade,w,h,d,x,z,base,angle}\n }\n const gifts=[\n  gift15(0,-.712,1.251,.005,1.495,.214,.147,.207),\n  gift15(1,-.704,.712,.022,1.694,.216,.122,.207),\n  gift15(2,-.558,.984,.022,1.708,.231,.146,.213)\n ];\n // Cream snowflakes in the same red wool as the mitts at the post office.\n function wool(pattern,ivory=false){\n  const {g,t}=surface(384,384),star=['000010000','010111010','001010100','010111010','111101111','010111010','001010100','010111010','000010000'];\n  g.fillStyle=ivory?'#d1b798':'#800919';g.fillRect(0,0,384,384);g.lineCap='round';\n  for(let y=0;y<40;y++)for(let x=0;x<48;x++){\n   const white=ivory||pattern&&([10,11,25,26].includes(y)||star[y-14]?.[x%16-4]==='1');\n   g.strokeStyle=white?'hsl(35 49% '+(76+dice()*22)+'%)':'hsl(352 79% '+(28+dice()*16)+'%)';\n   g.lineWidth=3.45;g.beginPath();\n   g.moveTo(x*8+1,y*9.6+.6);g.lineTo(x*8+4,y*9.6+7.9);g.lineTo(x*8+7,y*9.6+.6);g.stroke()\n  }\n  return mat(0xffffff,{map:t,bumpMap:t,bumpScale:.0011,roughness:.93})\n }\n const knit=wool(true),wrist=wool(false,true),red=wool(false);\n const velvet=(()=>{\n  const {g,t}=surface(256,512);\n  g.fillStyle='#ad1834';g.fillRect(0,0,256,512);\n  for(let i=0;i<256;i++){\n   g.fillStyle='rgba(5,22,18,'+(.085+.08*sin(.19635*i)+dice()*.085)+')';g.fillRect(i,0,1,512)\n  }\n  for(let y of [26,30,54,58]){\n   g.fillStyle='#deb669';g.fillRect(0,y,256,2);g.fillStyle='#624729';g.fillRect(0,y+2,256,1)\n  }\n  g.strokeStyle='#e3b46e';g.lineWidth=1.6;\n  for(let x=0;x<256;x+=16){\n   g.beginPath();g.moveTo(x,43);g.lineTo(x+8,35);g.lineTo(x+16,43);g.lineTo(x+8,51);g.closePath();g.stroke();\n   g.fillStyle='#ffe1a1';g.fillRect(x+6,41,4,4)\n  }\n  return mat(0xffffff,{map:t,roughness:.97})\n })();\n const coatGeo=new T.CylinderGeometry(.053,.081,1,32,12);\n const cloth=coatGeo.attributes.position;\n for(let i=0;i<cloth.count;i++){\n  const x=cloth.getX(i),z=cloth.getZ(i),t=.5-cloth.getY(i);\n  const pleat=1+sin(pi*t)*(.036*sin(22*t)+.072*sin(8*Math.atan2(x,z)+3*t));\n  cloth.setX(i,x*pleat);cloth.setZ(i,z*pleat)\n }\n coatGeo.computeVertexNormals();\n const hands=group(root),palmGeo=new T.SphereGeometry(1,24,18),axis=new V(),anchor=new V();\n function mitten(side){\n  const hand=group(hands),handcloth=group(hand);\n  const palm=mesh(handcloth,palmGeo,knit,0,0,0);palm.rotation.set(-pi/2,0,-.51);palm.scale.set(.041,.096,.054);\n  const thumb=mesh(handcloth,palmGeo,red,-side*.035,.039,.025);\n  thumb.scale.set(.021,.022,.054);thumb.rotation.y=side*.34;\n  const cuff=group(handcloth,side*.007,.013,.087);\n  cuff.rotation.x=-.19;\n  const fleece=mesh(cuff,new T.TorusGeometry(.051,.021,9,24),wrist);\n  fleece.scale.set(.91,1,1.48);\n  for(let k=0;k<19;k++){\n   let a=k*2*pi/19;\n   ball(cuff,wrist,.048*cos(a),.053*sin(a),.004*cos(3*a),.019,.02,.027+.01*dice())\n  }\n  const band=cyl(cuff,gold,0,0,.034,.057,.006,.057,20);band.rotation.x=pi/2;\n  batch(handcloth);\n  const sleeve=mesh(hands,coatGeo,velvet);\n  return {hand,cuff,sleeve,side}\n }\n const pair=[mitten(-1),mitten(1)],flying=group(hands);\n const v=new V(),dir=new V(),right=new V(),landing=new V(),inHand=new V(),release=new V();\n function tick(time,progress){\n  root.visible=progress>0;\n  if(!root.visible)return;\n  const stage=clamp(progress,0,1)*3,index=Math.floor(stage);\n  hands.visible=index<3;\n  for(let i=0;i<3;i++){\n   const a=gifts[i];a.p.visible=a.shade.visible=i<=index;\n   if(i<index){\n    a.p.position.set(a.x,a.base,a.z);a.p.rotation.set(0,a.angle,0);\n    a.shade.material.opacity=.93\n   }\n  }\n  if(!hands.visible)return;\n  const a=gifts[index],t=stage-index;\n  dir.set(0,0,-1).applyQuaternion(C.quaternion);dir.y=0;dir.normalize();\n  right.set(-dir.z,0,dir.x);\n  const lift=smooth(t/.305),lower=smooth((t-.257)/.493),open=smooth((t-.737)/.105),withdraw=smooth((t-.776)/.224);\n  const yaw=Math.atan2(-dir.x,-dir.z),offset=[-.072,.057,.004][index];\n  inHand.copy(C.position).addScaledVector(dir,-.345+.749*lift).addScaledVector(right,offset*lift);\n  inHand.y+=-.773+.202*lift-a.h*.5;\n  landing.set(a.x,a.base,a.z);\n  a.p.position.lerpVectors(inHand,landing,lower);\n  a.p.position.y+=.072*sin(lower*pi)+.003*sin(time*4)*(1-lower);\n  a.p.rotation.set(-.073*(1-lower),yaw+(a.angle-yaw)*lower,.04*sin(lift*pi+index)*(1-lower),'YXZ');\n  a.shade.material.opacity=.93*smooth((lower-.56)/.44);\n  flying.position.copy(a.p.position);flying.quaternion.copy(a.p.quaternion);\n  release.copy(C.position).addScaledVector(dir,-.34);release.y-=.64;\n  flying.position.lerp(release,withdraw);flying.position.y+=.12*sin(pi*withdraw);\n  flying.rotateY((yaw-a.angle)*withdraw);\n  for(const arm of pair){\n   const {hand,cuff,sleeve,side}=arm;\n   // Grasp the third parcel nearer the front to clear both neighbours.\n   v.set(side*(a.w*.5+.035+.039*open),a.h*.5+.019+.021*open,.016+.044*open+(index===2?.067*lower:0));\n   hand.position.copy(v).applyQuaternion(flying.quaternion).add(flying.position);\n   hand.quaternion.copy(flying.quaternion);hand.rotateY(side*(.10+.19*open));hand.rotateX(-.18-.19*open);\n   cuff.getWorldPosition(anchor);\n   v.copy(C.position).addScaledVector(right,side*.364).addScaledVector(dir,.105);v.y-=.643;\n   axis.subVectors(anchor,v);sleeve.scale.y=axis.length()+.017;sleeve.quaternion.setFromUnitVectors(up,axis.normalize());\n   sleeve.position.lerpVectors(v,anchor,.5)\n  }\n }\n tick(0,0);\n return {tick,target,spot,gifts16:gifts,paper16:paper,bow16:bow,gold16:gold,colors16:colors}\n}\n\n;\nfunction makeSleep15(){\n const root=group(S),{sin,cos,sqrt,exp,abs,max,min,PI}=Math,tau=2*PI\n const sat=x=>max(0,min(1,x)),ease=x=>sat(x)**2*(3-2*sat(x)),bell=x=>exp(-x*x)\n const blend=(a,b,t)=>a+(b-a)*t\n const clay=mat(0xffffff,{vertexColors:true,roughness:.79})\n const actors=[],beds16=[]\n let state=612031\n const rnd=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)\n function tint(geo,col,shade){\n  const pos=geo.attributes.position,arr=[],c=new T.Color(),base=new T.Color(col)\n  for(let i=0;i<pos.count;i++){\n   c.copy(base)\n   if(shade)shade(c,pos.getX(i),pos.getY(i),pos.getZ(i),i)\n   arr.push(c.r,c.g,c.b)\n  }\n  geo.setAttribute('color',new T.Float32BufferAttribute(arr,3))\n  return geo\n }\n function oval(q,col,x,y,z,w,h,d,n=12){\n  const geo=tint(new T.SphereGeometry(1,n,max(5,Math.round(n*.68))),col,(c,a,b)=>c.multiplyScalar(.914+.083*b))\n  const o=mesh(q,geo,clay,x,y,z);o.scale.set(w,h,d)\n  return o\n }\n function lock(q,col,pts,r,n=10,taper=0,sides=6){\n  const curve=new T.CatmullRomCurve3(pts.map(a=>new V(...a)))\n  const geo=new T.TubeGeometry(curve,n,r,sides),p=geo.attributes.position\n  if(taper){\n   const v=new V()\n   for(let j=0;j<=n;j++){\n    const t=j/n,k=(.09+.91*sin(PI*t)**taper)*(1.12-.26*t),o=curve.getPointAt(t)\n    for(let i=0;i<=sides;i++){\n     let id=j*(sides+1)+i\n     v.fromBufferAttribute(p,id).sub(o).multiplyScalar(k).add(o)\n     p.setXYZ(id,v.x,v.y,v.z)\n    }\n   }\n   geo.computeVertexNormals()\n  }\n  tint(geo,col,(c,x,y,z,i)=>c.multiplyScalar((.84+.19*sin(PI*(i/(sides+1))/n))*(r>.008?1+.141*cos((i%(sides+1))*tau/sides*2):1)))\n  return mesh(q,geo,clay,0,0,0)\n }\n function face(q,index){\n  const mother=index===0,main=index>0,little=index===2\n  // A sculpted head with cheeks and a soft chin, using the same profile to place the features.\n  const skin=mother?0xf0b799:little?0xf6c29d:0xf8c6a9\n  const blush=new T.Color(mother?0xd98271:0xe38978),mouth=mother?0x9a4443:0xa04436\n  const dark=mother?0x2a181a:0x432525\n  const hair=mother?0x48251e:!little?0x78442a:0xb4753a\n  const shine=mother?0x73402b:!little?0xac6840:0xe2a85a\n  const shadowHair=mother?0x29191c:!little?0x49271c:0x825131\n  const h=mother?.137:little?.112:.122,w=mother?.108:little?.1:.106,d=mother?.112:.105\n  const browY=mother?.002:-.007\n  const shape=y=>.862+.138*ease((y+.91)/.93)\n  const chin=y=>.923+.077*ease((y+.91)/.89)\n  const front=(x,y)=>d*chin(y/h)*sqrt(max(.025,1-(x/(w*shape(y/h)))**2-(y/h)**2))\n  const geo=new T.SphereGeometry(1,38,26),pos=geo.attributes.position\n  tint(geo,skin,(c,x,y,z,i)=>{\n   const flush=bell((abs(x)-.502)/.27)*bell((y+.255)/.152)*ease(2*z)\n   const contour=.78+.225*ease((z+.55)/1.3)-.119*ease((-y-.52)*2.6)\n   c.lerp(blush,.68*flush).multiplyScalar(contour)\n   pos.setXYZ(i,w*x*shape(y),h*y,d*z*chin(y))\n  })\n  geo.computeVertexNormals()\n  mesh(q,geo,clay,0,0,0)\n  const eyelids=main?group(q):q,opened=main?group(q):null\n  function arc(host,x,y,r,bend,slope,col,thick=.00175,side=1,lift=.001){\n   const pts=[]\n   for(let j=-4;j<=4;j++){\n    const t=j/4,a=x+r*t,b=y+bend*(1-t*t)+side*t*slope\n    pts.push([a,b,front(a,b)+lift])\n   }\n   lock(host,col,pts,thick,12,.29)\n  }\n  for(const s of [-1,1]){\n   oval(q,skin,s*w*.935,-.016,-.001,.014,.023,.014)\n   oval(q,mother?0xce846c:0xe59777,s*w*.962,-.016,.009,.009,.014,.006)\n   const x=s*w*.349,y=browY\n   arc(q,x,y+.025,.0205,.0048,-.002,shadowHair,.00242,s)\n   arc(eyelids,x,y,.018,-.0052,.0014,dark,.00206,s)\n   for(let j=0;j<(little?1:3);j++){\n    const a=x+s*(.011+j*.003),b=y-.0024+.0016*j\n    lock(eyelids,dark,[[a,b,front(a,b)+.001],[a+s*.004,b-.002,front(a,b)+.0023],[a+s*.007,b-.0016,front(a,b)+.0035]],.001,4,.37,4)\n   }\n   if(main){\n    const white=group(opened,x,0,front(x,y)-.0018)\n    white.rotation.y=s*.365\n    oval(white,0xffeddb,0,0,.001,.019,.0126,.0048,16)\n    oval(white,0x774627,.0015,0,.0053,.0109,.0115,.0029,16)\n    oval(white,0x271e24,.0018,.0006,.0072,.0081,.0091,.0024)\n    oval(white,0xfffdf0,-.0018,.0048,.0091,.0032,.0032,.0016,8)\n    oval(white,0xffd5a5,.0067,-.0031,.009,.0013,.0013,.0009,7)\n    lock(white,dark,[[-.019,0,.002],[-.012,.0094,.004],[0,.0122,.005],[.012,.0094,.004],[.019,0,.002]],.0014,12,.21)\n   }\n  }\n  const noseY=browY-.02,lipY=noseY-.0225\n  oval(q,mother?0xecaa8d:0xf2b197,0,noseY,front(0,noseY)-.001,.0091,.0084,.0093,14)\n  arc(q,0,lipY,.0136,-.0037,0,mouth,mother?.00205:.00165)\n  if(mother)arc(q,0,lipY-.0027,.0108,-.004,0,0xcb7466,.0018)\n  // Combed cap, with a higher hairline at the forehead and falls behind the ears.\n  const cap=new T.BufferGeometry(),pts=[],idx=[],col=[],strand=new T.Color(),tintA=new T.Color(shine)\n  const nx=52,ny=14\n  for(let i=0;i<=nx;i++){\n   const a=tau*i/nx,c=cos(a),s=sin(a)\n   const end=1.006+.726*(1-c)+.282*bell((abs(a-PI)-1.77)/.38)+.052*cos(4*a+.7)\n   for(let j=0;j<=ny;j++){\n    const t=j/ny,k=end*t,angle=a+.24*(1-t)*sin(a+.5),th=.009+.003*cos(a*8+t*4)+.003*sin(a*13+t)\n    pts.push((w+th)*sin(k)*sin(angle),(h+th*1.35)*cos(k)+.002,(d+th*1.16)*sin(k)*cos(angle)-.002)\n    strand.setHex(hair).lerp(tintA,(.14+.089*cos(a*19+t*7))*sin(t*PI)).multiplyScalar(.775+.213*cos(a*13+2*t)+.112*sin(3*a))\n    col.push(strand.r,strand.g,strand.b)\n    const b=i*(ny+1)+j\n    if(i&&j)idx.push(b-ny-2,b-ny-1,b,b-ny-2,b,b-1)\n   }\n  }\n  cap.setAttribute('position',new T.Float32BufferAttribute(pts,3))\n  cap.setAttribute('color',new T.Float32BufferAttribute(col,3));cap.setIndex(idx);cap.computeVertexNormals()\n  mesh(q,cap,clay,0,0,0)\n  // Distinct silhouettes: swept long hair, a short chestnut bob and golden curls.\n  const flip=little?-1:1\n  for(let side of [-1,1]){\n   const s=flip*side\n   for(let j=0;j<(mother?5:3);j++){\n    let pos=j*.012-.012\n    const a=s*w\n    const curve=[[a*.69,.086,.011+pos],[a*.9,.048,.042+pos],[a*.99,.005,.023+pos],[a*1.023,-.037,.001+pos],[a*(1.021+j*.028),mother?-.103:-.056,-.014+pos]]\n    if(mother)curve.push([a*1.22,-.14,-.039+pos],[a*1.09,-.172,-.071+pos])\n    lock(q,j===0?shadowHair:hair,curve,mother?.022:.016,15,.36,7)\n\n   }\n  }\n  for(let k=0;k<5;k++){\n   const t=k*.008,base=mother?.058:little?.048:.054\n   const fringe=[[-.05*flip,.106,.039],[(-.043+t*.52)*flip,base+.029+t*.48,.086-t],[.013*flip,base+t,.095-t*.79],[.062*flip,base-.009+t,.077-t*.79],[.09*flip,.024+t,.032]]\n   lock(q,hair,fringe,.013,16,.39,8)\n\n  }\n  for(let k=0;k<3;k++){\n   const z=k*.007\n   const curl=[[-.022*flip,.114,.017],[-.053*flip,.085,.067-z],[-.072*flip,.052,.069-z],[-.092*flip,.031,.044-z],[-.098*flip,.001,.028-z]]\n   lock(q,hair,curl,.0137,15,.33,7)\n  }\n  if(mother){\n   oval(q,hair,.004,.099,-.078,.073,.065,.069,18)\n   for(let j=0;j<5;j++){\n    const x=(j-2)*.019\n    lock(q,j%2?shadowHair:hair,[[x,.051,-.087],[x-.027,.109,-.128],[x-.011,.144,-.111],[x+.026,.146,-.076],[x+.045,.112,-.038]],.016,16,.41)\n   }\n  }else if(!little){\n   // A small sleep clip in the swept fringe.\n   for(let i=0;i<5;i++){\n    const a=i*tau/5\n    oval(q,0xe29d87,.077+.009*sin(a),.044+.009*cos(a),.075,.0068,.0076,.0051,8)\n   }\n   oval(q,0xffdd94,.077,.044,.08,.0068,.0068,.004)\n  }else{\n   for(let i=0;i<6;i++){\n    const a=(i-2.5)*.318\n    const x=.091*sin(a),y=.084-.027*abs(a)\n    const curl=[[x-.017,y+.035,.027],[x-.02,y+.019,.061],[x-.002,y-.002,.079],[x+.014,y-.016,.077],[x+.02,y-.008,.068]]\n    lock(q,i%2?shine:hair,curl,.011,12,.36)\n   }\n  }\n  if(main){\n   // Temporarily detach the two independent eyelid poses from the head batch.\n   q.remove(eyelids,opened);batch(q);batch(eyelids);batch(opened);q.add(eyelids,opened)\n   opened.position.y=browY\n  }else batch(q)\n  return main?f=>{opened.visible=f>.04;opened.scale.y=max(.02,f);eyelids.visible=f<.22}:()=>{}\n }\n function quiltFabric(index){\n  const n=512,{g,t}=surface(n,n)\n  const base=['#a38376','#709998','#d4b8aa'][index]\n  const seam=['#75584f','#3c6b6b','#ad887c'][index]\n  g.fillStyle=base;g.fillRect(0,0,n,n)\n  for(let i=0;i<20000;i++){\n   g.fillStyle=i%3?'#fff5d715':'#3e2e3024'\n   g.fillRect(rnd()*n,rnd()*n,.92+rnd(),.5+rnd()*.97)\n  }\n  g.lineCap='round'\n  for(let j=-4;j<=8;j++)for(const s of [-1,1]){\n   const x=j*128\n   g.beginPath();g.moveTo(x,0);g.lineTo(x+n*s,n)\n   for(const [w,c] of [[11,'#4435310d'],[6,'#4c32321b'],[2,seam+'6a']]){\n    g.strokeStyle=c;g.lineWidth=w;g.stroke()\n   }\n   g.setLineDash([6,5]);g.lineWidth=1.65;g.strokeStyle='#fff5debe';g.stroke();g.setLineDash([])\n  }\n  for(let j=0;j<4;j++)for(let k=0;k<4;k++){\n   const x=j*128+64,y=k*128\n   if((j+k)%2===0)continue\n   for(let p=0;p<(k?1:2);p++){\n    g.save();g.translate(x,y+p*512)\n    g.lineWidth=2.8;g.strokeStyle='#fff4cbe0'\n    for(let i=0;i<6;i++){\n     g.beginPath();g.moveTo(0,0);g.lineTo(0,21)\n     g.moveTo(-6,13);g.lineTo(0,8);g.lineTo(6,13)\n     g.moveTo(-4,19);g.lineTo(0,15);g.lineTo(4,19)\n     g.stroke();g.rotate(PI/3)\n    }\n    g.restore()\n   }\n  }\n  // A cotton turn-back with a woven, double-striped hem.\n  g.fillStyle='#ffedd9';g.fillRect(0,0,512,35)\n  for(let y=0;y<35;y+=2){\n   g.fillStyle=y===10||y===14||y===28?seam:'#c3a49454'\n   g.fillRect(0,y,n,1)\n  }\n  g.fillStyle=seam+'90';g.fillRect(0,34,n,2.1)\n  for(let i=0;i<1000;i++){\n   g.fillStyle=i%2?'#fffbdd35':'#875c491a';g.fillRect(rnd()*n,rnd()*34,1,1.3)\n  }\n  t.anisotropy=4\n  return mat(0xfffcf8,{map:t,bumpMap:t,bumpScale:.00125,roughness:.94,side:T.DoubleSide,vertexColors:true})\n }\n function makeBody(index,x,y,z,yaw,height,width,length){\n  const mother=index===0,main=index===1,little=index===2,sign=mother?-1:1\n  const p=group(root,x,0,z);p.rotation.y=yaw\n  const head=group(p),eyes=face(head,index),neck=group(p)\n  // Soft, high-collared pyjamas beneath the top edge of the blanket.\n  const cloth=[0xc4a493,0xcacdd6,0xe0c2ae][index]\n  oval(neck,cloth,0,-.103,.12,.081,.073,.098,18)\n  oval(neck,cloth,0,-.085,.087,.063,.053,.061,15)\n  oval(neck,0xf2e5d6,0,-.05,.081,.057,.043,.039,16)\n  batch(neck)\n  const amp=main?.009:.006\n  const openRise=main?.178:little?.139:0,openShift=main?.106:little?.091:0\n  // The bedding rises with the shoulders, but neither side hem moves on the mattress.\n  const geo=new T.BufferGeometry(),pts=[],rgb=[],uv=[],ix=[],lift=[],breath=[]\n  const nx=38,ny=48\n  function blanket(a,t){\n   let start=.119-.066*ease((abs(a)-.15)/.85)+.009*sin(7*a+.5)\n   const z=blend(start,length,t)\n   const w=width*(.873+.131*sin(PI*t*.96)+.026*sin(23*t+.38))*(.885+.115*ease((1-t)*13))\n   const shoulder=bell((z-.216)/.187),knees=bell((z/length-.696)/.148)\n   const edge=mother?.587+.139*bell((z-.136)/.31):little?.474+.03*bell((z-.11)/.064):.504+.057*bell((z-.096)/.116)+.025*ease((z-.74)*8)\n   const broad=1-ease((abs(a)-.3)/.745)\n   const upper=height+(y-height-.022)*bell((z-.149)/.315)+.044*bell((z-.313)/.217)\n        +.033*knees+.021*bell((z/length-.91)/.109)\n   const u=a+.124*sin(6*t)+.104*t\n   const loft=max(.00001,1-abs(u*.67+.33*a)**3.21)**.78\n   const flow=sin(14*t+6*a+.81*sin(12*t))+.48*cos(27*t-5*a)\n   const pleat=.0081*sin(a*16+3.46*flow)+.0058*cos(a*28+6*t+sin(11*a))+.0028*sin(58*a+15*t)\n   const rim=.023*bell((t-.023)/.033)-.0089*bell((t-.085)/.021)\n   const wrinkle=(.011*flow+pleat*(.56+.83*abs(a))+.0028*sin(47*t+a*5))*(.29+.71*ease(t/.18))\n   const wrap=(1-ease((t-.917)/.082))*(1-ease((abs(a)-.867)/.133))\n   const top=edge+wrap*((upper-edge)*loft+rim+wrinkle)\n   const roll=bell(t/.257)*broad\n   const wave=(.214+.786*shoulder)*broad*(1-t)\n   // The adult quilt curves in towards the footboard, clear of the garland.\n   const x=a*w+.012*sin(6*t)*t+.016*knees*(main?-1:1)-(mother?.087*bell((z-1.189)/.201):0)\n   const tone=.824+.138*loft+2.67*wrinkle+.018*sin(a*55+t*9)-.117*bell((t-.084)/.018)\n   return {x,y:top,z,roll,wave,tone}\n  }\n  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){\n   const u=i/nx,t=j/ny,{x,y,z,roll,wave,tone}=blanket(u*2-1,t)\n   const k=pts.length/3\n   pts.push(x,y,z);uv.push(u,1-t);rgb.push(tone,tone,tone)\n   lift.push(.022*roll,openRise*roll,openShift*roll)\n   breath.push(0,amp*wave,0)\n   if(i<nx&&j<ny)ix.push(k,k+nx+1,k+1,k+1,k+nx+1,k+nx+2)\n  }\n  const p3=arr=>new T.Float32BufferAttribute(arr,3)\n  geo.setAttribute('position',p3(pts));geo.setAttribute('color',p3(rgb))\n  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ix)\n  geo.computeVertexNormals()\n  geo.morphTargetsRelative=true\n  geo.morphAttributes.position=[p3(lift),p3(breath)]\n  // Morph the normals as well as positions, to keep the highlights on the moving folds.\n  const raisedGeo=new T.BufferGeometry()\n  raisedGeo.setAttribute('position',p3(pts.map((v,i)=>v+lift[i])));raisedGeo.setIndex(ix);raisedGeo.computeVertexNormals()\n  const nn=geo.attributes.normal.array,up=raisedGeo.attributes.normal.array\n  geo.morphAttributes.normal=[p3(up.map((v,i)=>v-nn[i])),p3(new Float32Array(nn.length))]\n  const cover=mesh(p,geo,quiltFabric(index),0,0,0)\n  geo.computeBoundingSphere()\n  const shadowY=mother?.75:little?.604:.659\n  shadow(p,0,.001,mother?.38:.31,.295,.46,shadowY)\n  const hand=main?group(p):null\n  if(main){\n   // The top blanket fold is held loosely between the child's bent fingers.\n   const skin=0xf1ba97\n   oval(hand,skin,0,-.012,-.014,.028,.022,.035,14)\n   for(let j=0;j<4;j++){\n    const x=(j-1.5)*.0113,y=.003-.0018*abs(j-1.5),d=.016+.006*sin(PI*j/3)\n    oval(hand,skin,x,y,0,.007,.008,d,10).rotation.x=.32\n    oval(hand,skin,x,y-.008,d-.006,.0068,.01,.007,9)\n   }\n   oval(hand,skin,-.019,-.008,-.009,.013,.012,.02)\n   oval(hand,cloth,-.004,-.046,-.032,.027,.039,.029,12)\n   oval(hand,0xfff0db,-.002,-.029,-.028,.028,.017,.024,12)\n   hand.scale.setScalar(.85)\n   batch(hand)\n  }\n  const grip=blanket(-.412,.027)\n  const location=[x,y,z]\n  const update=(time,wake)=>{\n   const phase=time*[1.46,1.795,2.08][index]+1.78*index\n   const air=.472+.428*sin(phase)+.092*sin(phase*2-.7)\n   const up=!mother?ease((wake-.085)/.915):0\n   const turn=!mother?ease((wake-.15)/.718):0\n   const bob=main?.007*sin(time*1.7)*up:0\n   const dx=.022*up,dy=openRise*up+amp*air*.29+bob,dz=openShift*up\n   head.position.set(dx,y+dy,dz)\n   head.rotation.order='XYZ'\n   head.rotation.set((mother?-1.253:little?-1.19:-1.188)+.57*up+.008*sin(phase-.5),\n      sign*(mother?.872:little?.801:.98)-.19*turn+.015*sin(phase+.5),-.054*sign+.078*up,'XYZ')\n   const opening=ease((wake-.011)/.51)\n   const blink=1-.94*bell((wake-.63)/.057)-.94*bell((((time+1.18)%4.4)-2.11)/.068)*up\n   eyes(opening*blink)\n   neck.position.set(dx,y+dy,dz)\n   neck.rotation.x=.515*up\n   cover.morphTargetInfluences[0]=up\n   cover.morphTargetInfluences[1]=air\n   if(hand){\n    hand.position.set(grip.x+.022*grip.roll*up,grip.y+openRise*grip.roll*up+amp*air*grip.wave-.001,grip.z+openShift*grip.roll*up)\n    hand.rotation.x=.39*up\n   }\n   location[0]=x+dx*cos(yaw)+dz*sin(yaw)\n   location[1]=y+dy\n   location[2]=z+dz*cos(yaw)-dx*sin(yaw)\n  }\n  actors.push(update);beds16.push({p,head,update})\n  return location\n }\n const mother=makeBody(0,-.648,.842,-3.987,PI/2,.726,.367,1.475)\n const child=makeBody(1,3.046,.762,-1.01,0,.641,.251,1.184)\n makeBody(2,5.17,.69,-1.9,-PI/2,.589,.214,.983)\n function tick(timeInSeconds,wakeFraction0to1=0){\n  const wake=sat(wakeFraction0to1)\n  actors.forEach((update,j)=>update(timeInSeconds,j===1?wake:0))\n }\n tick(0,0)\n return {tick,child,mother,beds16,face16:face}\n}\n\n;\n// Each moving part uses one local batch. The apartment itself has already been baked.\nfunction pet15(kind){\n const dog=kind==='dog',root=group(S),torso=group(root),head=group(root),legs=[],ears=[],\n       eyelids=group(head,0,.012,0),tail=group(root,0,dog?.224:.24,-.154);\n const ink=0x201c1e,cream=dog?0xeeddbd:0xc2bbb0,milk=dog?0xfff2d9:0xe6dfd0,\n       coat=dog?0xe6d6ba:0xa09d99,mark=dog?0xb39574:0x322f32;\n let state=44581;\n const rnd=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296),jitter=()=>rnd()-.5;\n const wool=[0xf1e0c3,0xfff3d9,0xeee0c5,0xf5ebd3,0xe9d6b7,0xf9eed5],\n       beard=[0xc9a47e,0xd3b38a,0xe4c49c,0xe4cbab,0xebd2ae];\n const pickTone=list=>list[(rnd()*list.length)|0];\n const fleece=cached('std',()=>mat(0xffffff,{vertexColors:true}));\n root.name=kind;\n // A closed ring surface allows the saddle, tabby markings, blaze and socks to\n // follow the actual contours rather than sitting on top of them.\n function rings(p,sides,steps,fn){\n   const xyz=[],rgb=[],idx=[],g=new T.BufferGeometry(),color=new T.Color();\n   for(let j=0;j<=steps;j++)for(let i=0;i<sides;i++){\n     let [x,y,z,c,light=1]=fn(2*pi*i/sides,j/steps);\n     xyz.push(x,y,z);color.setHex(c).multiplyScalar(light).toArray(rgb,rgb.length);\n     if(j<steps){\n       const a=j*sides+i,b=j*sides+(i+1)%sides;\n       idx.push(a,b,a+sides,b,b+sides,a+sides);\n     }\n   }\n   if(!dog&&sides>=20){\n     const old=rgb.slice();\n     for(let j=1;j<steps;j++)for(let i=0;i<sides;i++){\n       let v=j*sides+i,prev=j*sides+(i+sides-1)%sides,next=j*sides+(i+1)%sides;\n       for(let ch=0;ch<3;ch++){\n         let q=3*v+ch,shade=.47*old[q]+.1325*(old[3*prev+ch]+old[3*next+ch]+old[q+sides*3]+old[q-sides*3]);\n         rgb[q]=shade*(1+jitter()*.18);\n       }\n     }\n   }\n   g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));\n   g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));\n   g.setIndex(idx);g.computeVertexNormals();return mesh(p,g,fleece);\n }\n function round(p,x,y,z,w,h,d,paint,n=20,m=14){\n   return rings(p,n,m,(a,v)=>{\n     const ang=(v-.5)*pi,r=Math.max(.0005,cos(ang)),X=sin(a)*r,Y=sin(ang),Z=cos(a)*r;\n     return [x+w*X,y+h*Y,z+d*Z,paint(X,Y,Z),.90+.1*Y];\n   });\n }\n function strand(p,c,points,r=.0015){wire(p,c,points,r)}\n // The wavy locks are tapered, curved sections with darker roots. Generate\n // one indexed mesh per moving part, so an ear or paw needs only one draw.\n const curls=new Map();\n function lock(part,P,M,Q,w,tint,wave=.004,steps=6){\n   if(!curls.has(part))curls.set(part,{xyz:[],rgb:[],idx:[]});\n   const {xyz,rgb,idx}=curls.get(part),start=xyz.length/3,base=vec(P),bend=vec(M),end=vec(Q),\n         dir=new V().subVectors(end,base).normalize(),side=new V(),\n         norm=new V(),v=new V(),tone=new T.Color(tint),\n         phase=rnd()*pi*2,change=.44+rnd()*.37;\n   side.crossVectors(dir,Math.abs(dir.z)<.87?new V(0,0,1):new V(1,0,0)).normalize();\n   norm.crossVectors(dir,side);\n   const count=4;\n   for(let i=0;i<=steps;i++){\n     let t=i/steps,u=1-t,rad=.00014+w*Math.pow(u,.65)*(.67+.66*sin(pi*t)),\n         sway=wave*.64*sin(pi*t),a=phase+change*2.9*pi*t;\n     v.copy(base).multiplyScalar(u*u).addScaledVector(bend,2*u*t).addScaledVector(end,t*t);\n     v.addScaledVector(side,sway*sin(a));v.addScaledVector(norm,sway*cos(a));\n     for(let k=0;k<count;k++){\n       let angle=k*2*pi/count+phase+.45*t,x=cos(angle)*rad,y=sin(angle)*rad*.73;\n       xyz.push(v.x+side.x*x+norm.x*y,v.y+side.y*x+norm.y*y,v.z+side.z*x+norm.z*y);\n       let lum=(.74+.39*Math.sqrt(t))*(k%2?.97:1.04);\n       rgb.push(tone.r*lum,tone.g*lum,tone.b*lum);\n       if(i<steps){\n         let j=start+i*count+k,h=start+i*count+(k+1)%count;\n         idx.push(j,h,j+count,h,h+count,j+count);\n       }\n     }\n   }\n }\n function seal(part){\n   if(curls.has(part)){\n     const {xyz,rgb,idx}=curls.get(part),geo=new T.BufferGeometry();\n     geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));\n     geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));geo.setIndex(idx);geo.computeVertexNormals();\n     mesh(part,geo,fleece);curls.delete(part);\n   }\n   batch(part);\n }\n // Classic silver tabby markings: a dark saddle, bull's-eye on each flank\n // and curving bands around the shoulders, with a pale undercoat.\n rings(torso,dog?20:52,dog?26:64,(a,v)=>{\n   let z=sin((v-.5)*pi),q=Math.max(.0002,Math.sqrt(1-z*z)),\n       y=cos(a),x=-sin(a),flare=.98+.081*Math.cos(z*5.3+2.9)+.034*z,\n       m=z+.215+.177*sin(y*3.24)+.033*sin(7*y),n=y-.16-.22*cos(6*z)+.115*sin(8*z),\n       ring=hypot(m*1.52,n*.88)+.048*sin(8*m-2*n),color=coat;\n   if(!dog){\n     if(y<-.47)color=cream;\n     if(ring<.21||ring>.413&&ring<.694||z>.26&&sin(18*z+2.4*y+1.24*sin(4*y))>.08||z<-.76)color=mark;\n     if(y>.78)color=(Math.abs(x)<.21+.047*sin(12*z)||Math.abs(x)>.375+.077*sin(8*z))?0x28272b:0x858381;\n     if(y<-.76)color=cream;\n   }\n   return [x*q*flare*(dog?.112:.111),.211+y*q*(dog?.113:.111)+.018*z*z,\n           -.018+z*(dog?.236:.222),color,.91+.15*y+jitter()*.146];\n });\n round(torso,0,.249,.127,dog?.106:.1,dog?.116:.119,dog?.102:.094,\n   (x,y,z)=>!dog&&cos(14*y+z*2)>.21&&y<.32?mark:cream,34,32);\n if(dog)rings(torso,28,21,(a,v)=>{\n   let r=Math.max(.001,sin(v*pi)**.65)*(.67+.39*v);\n   return [sin(a)*.105*r,.124+v*.188,.16+.059*r*cos(a)+.008*v,\n     cream,.8+.17*v];\n });\n if(dog){\n   for(let i=0;i<284;i++){\n     let a=i*2.39996,u=rnd()*1.78-.94,r=Math.sqrt(1-u*u),x=.108*sin(a)*r,\n         y=.215+.101*cos(a)*r,z=-.018+u*.231,\n         side=sin(a),top=cos(a),bulge=.043+rnd()*.016,\n         fall=.093+.042*rnd()-.045*top,dz=.054*jitter()-.055*Math.max(0,top);\n     if(top<-.53){a+=pi;side=sin(a);top=cos(a);x=.105*side*r;y=.216+.101*top*r}\n     let base=[x,y,z],mid=[x+side*bulge,y+top*bulge+.008,z+u*.029+dz*.88],\n         end=[x+side*(bulge*.62+.019*jitter()),Math.max(.043,y-fall+.027*top),z+u*.036+dz-.014];\n     lock(torso,base,mid,end,.007+rnd()*.014,pickTone(wool),.008+rnd()*.005,6);\n     if(i%4===0)lock(torso,base,mid,[end[0]+jitter()*.036,end[1]-.016,end[2]+jitter()*.034],.005,milk,.009,6);\n   }\n   for(let i=0;i<40;i++){\n     let x=jitter()*.167,y=.19+.078*rnd(),z=.203-.044*Math.abs(x)*10;\n     lock(torso,[x,y,z],[x*1.32,y-.024,z+.043],[x*1.19,y-.11,z+.017],.012,pickTone(wool),.011);\n   }\n }\n seal(torso);\n // The long curved tail and the short plume have distinct silhouettes.\n {\n   const pts=dog?[[0,0,0],[.008,.014,-.069],[.025,.047,-.112],[.046,.092,-.104],[.054,.111,-.071],[.027,.109,-.021]]:\n                [[0,0,0],[.004,.012,-.056],[.012,.05,-.121],[.022,.146,-.147],[.046,.208,-.156],[.085,.221,-.152],[.111,.191,-.135]];\n   const path=new T.CatmullRomCurve3(pts.map(vec)),n=39,m=10,g=new T.TubeGeometry(path,n,1,m,false),\n         rgb=[],color=new T.Color(),pt=new V();\n   for(let i=0;i<=n;i++){\n     const v=i/n,c=path.getPointAt(v),r=(dog?.025+.008*sin(pi*v):.021+.0045*(1-v))*Math.sqrt(Math.min(1,(1-v)*10)),\n           fur=dog?cream:v>.84||i%8<4?mark:coat;\n     for(let j=0;j<=m;j++){\n       const k=i*(m+1)+j;\n       pt.fromBufferAttribute(g.attributes.normal,k).multiplyScalar(r).add(c);\n       g.attributes.position.setXYZ(k,pt.x,pt.y,pt.z);\n       color.setHex(fur).multiplyScalar(.91+.074*cos(j*pi*2/m)).toArray(rgb,rgb.length);\n     }\n   }\n   g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));mesh(tail,g,fleece);\n   if(dog){\n     for(let i=0;i<61;i++){\n       let v=.14+rnd()*.86,p=path.getPointAt(v),a=i*2.4,x=.059*sin(a),z=.059*cos(a);\n       lock(tail,p,[p.x+x,p.y+.045,p.z+z],[p.x+x*.89,p.y-.066,p.z+z*1.14],.015,pickTone(wool),.006);\n     }\n     seal(tail);\n   }\n }\n // Leg pivots remain independent of the breathing motion of the body.\n for(let end of [-1,1])for(let sign of [-1,1]){\n   const h=dog?.202:.192,x=sign*(dog?.069:.056),z=end*(dog?.128:.115)-.012,\n         limb=group(root,x,h,z),r=dog?.039:.033,f=end>0;\n   legs.push({limb,sign,end,h,z,radius:r});\n   round(limb,0,-.021,f?0:-.014,r*1.29,.085,r*(f?1.27:1.55),\n      (x,y,z)=>dog?cream:sin(y*11+z)>.1?mark:coat,14,9);\n   rings(limb,12,10,(a,v)=>{\n     const rad=r*(.86+.17*v),bend=f?.002:-.023*sin(pi*v);\n     return [rad*sin(a),.024-h+v*(h-.054),rad*cos(a)+bend,\n             dog||v<.21?cream:sin(14*v+cos(a))>.15?mark:coat,.77+.21*v];\n   });\n   ball(limb,cream,0,.025-h,.014,r*1.14,.024,r*1.48);\n   for(let j=-1;j<=1;j++){\n     ball(limb,dog?milk:0xcbc4b8,j*r*.58,.017-h,.014+r*(1.02-.124*Math.abs(j)),r*.48,.016,r*.59);\n   }\n   if(dog)for(let i=0;i<32;i++){\n     let a=i*2.4,y=-.038-rnd()*.071,x=sin(a),z=cos(a),fuzz=.049+rnd()*.014;\n     lock(limb,[x*.032,y,z*.033],[x*.058,y-.05,z*.052],[x*fuzz,-h+.024+.038*rnd(),z*fuzz+.013],.014,pickTone(wool),.009);\n   }\n   seal(limb);\n }\n // The tabby's forehead M flows towards the ears and down to two cheek stripes.\n const rw=dog?.111:.114,rh=dog?.099:.102,rd=dog?.102:.102;\n rings(head,dog?28:64,dog?20:42,(a,v)=>{\n   const y=sin((v-.5)*pi),r=Math.max(.0001,cos((v-.5)*pi)),x=sin(a)*r,z=cos(a)*r,\n         ax=Math.abs(x),front=z>0;\n   let col=coat;\n   if(!dog){\n     const m=ax-.062*sin(7.1*y-.85)-.093*y;\n     if(y<-.48+.21*z||ax<.21&&front&&y<.31)col=cream;\n     if(y>.18+.21*ax&&Math.abs(m)<.093||y>.34&&Math.abs(m-.225)<.079||\n         y>.49&&Math.abs(m-.52)<.091)col=mark;\n     if(ax>.49&&y>-.55&&y<.4&&cos(15*y-5.3*ax+1.6*z)>.39)col=0x474447;\n     if(y>.17+ax*.26&&y<.24+ax*.26&&front)col=cream;\n   }\n   return [rw*x*(1-.069*y),rh*y,rd*z,col,.945+.077*y+jitter()*.119];\n });\n for(let sign of [-1,1]){\n   const ear=group(head,sign*(dog?.081:.065),.054,-.014);\n   ears.push([ear,sign]);\n   if(dog){\n     ball(ear,0xc0a480,.018*sign,-.075,.006,.043,.086,.057).rotation.z=sign*.12;\n     for(let i=0;i<53;i++){\n       let a=i*2.3999,s=sin(a),c=cos(a),drop=.133+.064*rnd(),x=sign*.018+.043*s,z=.052*c;\n       let start=[sign*.005+s*.022,.006+.032*jitter(),.031*c];\n       let mid=[sign*.039+s*.046,-.041,.083*c+.008];\n       const tip=[x+.003*sign,-drop,z+.038+.021*jitter()];\n       lock(ear,start,mid,tip,.008+rnd()*.013,pickTone(i%3?wool:beard),.009,8);\n       if(i%4===0)lock(ear,start,mid,[x+.029*sign,-drop+.004,z+.026],.005,milk,.008,7);\n     }\n   }else{\n     rings(ear,20,16,(a,v)=>{\n       const taper=Math.max(.001,Math.pow(1-v,.69)),\n             w=.052*taper*(1+.21*sin(v*pi)),x=sin(a),z=cos(a),\n             inner=z>.57&&v>.12&&v<.88&&Math.abs(x)<.68-.14*v;\n       return [w*x+sign*.007*v,.097*v,z*w*.52-.017*v*v-(inner?.006:0),\n               inner?(v<.37?0xac9390:0xc7b6ac):z<0?0x5d5959:coat,.86+.13*v];\n     });\n     for(let j=0;j<12;j++){\n       let x=.062*jitter(),y=.017+.024*rnd();\n       lock(ear,[x,y,.011],[x*.75,y+.015,.021],[x*.44,y+.038,.013],.0025,cream,.001,4);\n     }\n   }\n   seal(ear);\n   const eye=group(eyelids,sign*(dog?.052:.044),0,dog?.088:.086);\n   eye.rotation.y=sign*.34;eye.rotation.z=dog?0:sign*.248;\n   const scale=dog?.019:.023;\n   const iris=(c,x,y,z,w,h,d)=>mesh(eye,sphere,c,x,y,z).scale.set(w,h,d);\n   iris(0x211c1c,0,0,0,scale*1.22,dog?.019:.021,.013);\n   iris(dog?0x422f25:0xd9b958,0,0,.005,scale,.019,.012);\n   if(!dog)iris(0xb6b457,-sign*.001,.003,.008,.021,.017,.011);\n   iris(0x12141a,-sign*.001,.002,.013,dog?.016:.013,.016,.009);\n   ball(eye,0xfffcf8,-.006,.009,.021,.0041,.0042,.002);\n   ball(eye,0xfff7df,.008,-.007,.021,.0018,.0018,.001);\n   if(!dog){\n     strand(eye,mark,[[-sign*.019,-.009,.008],[-sign*.025,-.013,.005],[-sign*.027,-.015,.002]],.0024);\n     for(let i=0;i<5;i++){\n       const y=-.034+i*.005;\n       strand(head,0xe5ded2,[[sign*.042,y,.109],[sign*.088,y+.005*(i-2),.118],\n             [sign*(.169-.012*Math.abs(i-2)),y-.012+.016*(i-2),.124]],.00074);\n     }\n     for(let i=0;i<6;i++)ball(head,0x5b514c,sign*(.025+.007*(i%3)),-.021-.006*Math.floor(i/3),.117-.001*(i%3),.00158);\n   }\n }\n if(dog){\n   // Loose centre part, curls on the crown and two darker moustache fans.\n   for(let i=0;i<82;i++){\n     let a=i*2.3999,v=rnd(),x=.097*sin(a)*v,z=.084*cos(a)*v,\n         y=.082*Math.sqrt(1-v*v),side=sin(a),back=cos(a);\n     let start=[x,y,z],mid=[x+.053*side,y+.057,z+.063*back],\n         end=[x+.061*side,.026+.054*rnd()-.047*v,z+.057*back];\n     if(end[2]>.093)end[1]=.03+.021*rnd();\n     lock(head,start,mid,end,.008+.01*rnd(),pickTone(wool),.007,7);\n   }\n   for(let side of [-1,1]){\n     for(let i=0;i<18;i++){\n       let x=.018+.063*rnd(),y=-.032-.05*rnd();\n       lock(head,[side*x*.74,y,.089],[side*x*.64,y-.022,.117],[side*x*.82,y-.062,.105],.009,pickTone(beard),.004,5);\n     }\n     for(let i=0;i<23;i++){\n       let u=rnd(),x=.095*u,fringe=-.019+.048*sin(pi*u)+.027*jitter(),\n           z=.123-.045*u*u;\n       lock(head,[side*x*.63,.084-.02*u,.037],\n            [side*(x+.007),.102-.009*u,z+.008],\n            [side*(x+.011+.014*jitter()),fringe,z+.006*jitter()],\n            .005+.008*rnd(),pickTone(wool),.004,7);\n     }\n     ball(head,0xd3b896,.026*side,-.036,.094,.047,.047,.042);\n     for(let i=0;i<28;i++){\n       let u=rnd(),x=side*(.06+rnd()*.036),y=.024-u*.062;\n       lock(head,[side*.056,y,.058],[x*1.32,y+.003,.108],[x*1.07,y-.066,.108+.014*jitter()],.009,pickTone(wool),.01);\n     }\n     for(let i=0;i<42;i++){\n       let u=rnd(),x=.009+.062*u,y=.002-.046*rnd(),z=.122-.047*u;\n       let end=[side*(.018+.079*u+.023*jitter()),-.119+.043*u+.035*jitter(),.136-.03*u+.022*jitter()];\n       lock(head,[side*x*.73,y,z],[side*(x+.028),y-.016,z+.049],end,\n            .005+.009*rnd(),pickTone(i%3?beard:wool),.009,7);\n     }\n     for(let i=0;i<15;i++){\n       let x=side*rnd()*.037;\n       lock(head,[x,-.015,.104],[x*.72,.004,.119],[x*1.24,-.022,.146],.008,pickTone(wool),.003,4);\n     }\n   }\n   ball(head,ink,0,-.015,.144,.027,.02,.02);\n   ball(head,0x675959,-.006,-.007,.16,.01,.003,.003);\n   for(let sign of [-1,1])ball(head,0x101115,sign*.012,-.018,.16,.005,.004,.004);\n }else{\n   ball(head,cream,0,-.051,.083,.045,.027,.026);\n   for(let sign of [-1,1]){\n     ball(head,milk,sign*.024,-.027,.091,.036,.026,.027);\n     strand(head,0x594843,[[0,-.031,.115],[sign*.011,-.042,.112],[sign*.026,-.043,.114]],.00155);\n   }\n   rings(head,14,6,(a,v)=>[.018*sin(a)*v,-.03+.017*v,.115+.009*cos(a)*v,0x392c2b]);\n   rings(head,14,6,(a,v)=>[.014*sin(a)*v,-.027+.013*v,.119+.007*cos(a)*v,0xb17b6e]);\n   strand(head,0x463630,[[0,-.023,.116],[0,-.027,.116],[0,-.033,.115]],.0018);\n }\n\n // Batch the rigid head without capturing the articulated ears and eyelids.\n for(let [ear] of ears)head.remove(ear);\n head.remove(eyelids);seal(head);batch(eyelids);\n head.add(eyelids,...ears.map(a=>a[0]));\n const contact=group(root);\n shadow(contact,0,-.009,dog?.52:.435,dog?.805:.695,.42,.004);\n for(let {limb,z} of legs)shadow(contact,limb.position.x,z+.013,.178,.207,.42,.0043);\n batch(contact);\n function tick(timeSeconds,walk0to1=0,reaction0to1=0){\n   const w=clamp(walk0to1,0,1),r=clamp(reaction0to1,0,1),t=timeSeconds+(dog?.87:0),\n         phase=t*(dog?10.3:9.1),pace=sin(phase),stride=cos(phase),\n         bounce=(.004-.004*cos(2*phase))*w+(soft?0:.002*sin(2.7*t)),\n         listen=(1-w)*sin(t*1.23)+w*.33*pace,lift=r*(soft?.013:.029);\n   torso.position.y=bounce+lift;\n   torso.rotation.set(-.045*r+.019*stride*w,.043*pace*w,.028*stride*w);\n   head.position.set(.007*pace*w,(dog?.331:.319)+bounce+lift+.004*sin(2.6*t),dog?.183:.159);\n   head.rotation.set(-.236-.057*sin(t*1.88)-.35*r+.076*w+.047*stride*w,\n                     .218*listen*(1-r),.071*sin(t*1.77)+.035*pace*w-.105*r,'YXZ');\n   const blink=soft?0:Math.pow(Math.max(0,cos(.76+t*1.71+sin(.89*t))),240);\n   eyelids.scale.y=1-.93*blink*(1-r)+.09*r;\n   for(let [ear,sign] of ears){\n     if(dog)ear.rotation.set(.036+.18*r+.13*stride*w,sign*.105,sign*(.033+.124*r+.05*sin(t*3.47+sign)));\n     else ear.rotation.set(-.086-.28*r+.06*stride*w,sign*.085,-sign*(.32+.17*r+.05*sin(t*3.47+sign)));\n   }\n   for(let {limb,h,sign,end,radius} of legs){\n     const beat=pace*sign*end,swing=(dog?.34:.32)*beat*w+.11*r*end;\n     // Keep the sole tangent to the floor as the contact rolls from heel to toe.\n     const c=cos(swing),s=sin(swing),\n           heel=(h-.025)*c+.014*s+hypot(.024*c,1.48*radius*s),\n           toe=(h-.017)*c+(.014+1.02*radius)*s+hypot(.016*c,.59*radius*s);\n     limb.rotation.x=swing;\n     limb.position.y=.001+Math.max(heel,toe)+.045*w*Math.max(0,-stride*sign*end)+lift*.73;\n   }\n   tail.position.y=(dog?.224:.24)+bounce+lift*.62;\n   tail.rotation.y=(dog?.52:.29)*sin(t*(dog?8.6:2.86)+.53*sin(phase)*w)*(1-.66*r);\n   tail.rotation.x=(dog?.05:-.16)+.14*sin(3.43*t)+.18*r;\n   tail.rotation.z=(dog?.26:.18)*sin(t*(dog?9.5:2.18));\n }\n tick(0);return {root,tick};\n}\n\nfunction toy15(kind){\n const root=group(S),model=group(root),contact=group(root);\n root.name=kind;\n const cherry=0xd82934,wine=0x9b2031,cream=0xfff0cc,amber=0xffbf39,ochre=0xe88d26,\n       blue=0x156492,aqua=0x1faaa4,rubber=0x252633,glass=0x174363;\n let width=.3,length=.3;\n function star(p,x,y,z,r,col){\n   const points=[0,0,0],idx=[];\n   for(let i=0;i<10;i++){\n     let a=pi*.2*i,k=i%2?r*.459:r;\n     points.push(-k*sin(a),k*cos(a),0);idx.push(0,i+1,1+(i+1)%10);\n   }\n   const g=new T.BufferGeometry();\n   g.setAttribute('position',new T.Float32BufferAttribute(points,3));g.setIndex(idx);g.computeVertexNormals();\n   return mesh(p,g,col,x,y,z);\n }\n if(kind==='duck'){\n   const yellow=0xffd034,sun=0xffdf44,beak=0xff7822;\n   length=.374;\n   ball(model,yellow,0,.074,-.012,.086,.073,.105);\n   ball(model,sun,0,.144,.041,.073,.071,.074);\n   ball(model,yellow,0,.103,-.088,.053,.036,.059).rotation.x=.64;\n   ball(model,sun,0,.204,.014,.017,.024,.016).rotation.x=-.57;\n   ball(model,sun,.019,.204,.022,.014,.019,.015).rotation.z=-.42;\n   for(let j of [-1,1]){\n     const wing=group(model,j*.069,.079,-.027);\n     wing.rotation.set(.28,j*.18,j*.13);\n     ball(wing,0xf6a925,0,0,0,.024,.045,.066);\n     ball(wing,sun,j*.005,.005,0,.023,.041,.063);\n     for(let i=-1;i<=1;i++)ball(wing,yellow,.018*j,i*.013,-.024,.012,.012,.034);\n     const eye=group(model,j*.042,.157,.095);\n     eye.rotation.y=j*.59;\n     ball(eye,0xfffcf0,0,0,0,.015,.017,.006);\n     ball(eye,0x211c28,-j*.001,.001,.004,.011,.014,.006);\n     ball(eye,0xffffff,-.002,.007,.01,.0036);\n     ball(model,0xff9d46,j*.059,.139,.081,.013,.007,.008);\n   }\n   ball(model,0xe45720,0,.122,.114,.046,.014,.033);\n   ball(model,0x8e3724,0,.128,.116,.048,.008,.036);\n   ball(model,beak,0,.136,.116,.051,.014,.037);\n   for(let j of [-1,1])ball(model,0xb03b1f,.014*j,.148,.127,.0031,.0014,.0048);\n   shadow(contact,0,-.009,.187,.219,.46,.003);\n }else if(kind==='car'){\n   width=.324;length=.463;\n   // Rounded pull-back racer with white competition stripes and recessed lights.\n   box(model,rubber,0,.044,0,.154,.04,.235,.012);\n   box(model,cherry,0,.078,0,.171,.075,.272,.032);\n   box(model,wine,0,.054,0,.174,.017,.257,.008);\n   box(model,glass,0,.123,-.012,.143,.089,.148,.034);\n   box(model,cherry,0,.163,-.017,.143,.025,.141,.012);\n   for(let i of [-1,1]){\n     box(model,cream,i*.016,.176,-.017,.017,.002,.121);\n     box(model,cream,i*.016,.116,.084,.017,.002,.048);\n     box(model,cream,i*.016,.116,-.094,.017,.002,.028);\n     box(model,cherry,i*.072,.128,-.033,.008,.057,.013);\n     box(model,0x9ac4d2,0,.136,i*.074-.012,.1,.005,.002);\n     for(let j of [-1,1]){\n       let x=.062*i,z=.051*j-.012;\n       rod(model,cherry,[x,.157,z],[x*1.07,.103,z*1.18],.008);\n       let wheel=group(model,.087*i,.042,j*.079);\n       wheel.rotation.z=-i*pi/2;\n       cyl(wheel,rubber,0,0,0,.042,.026,.042,20);\n       cyl(wheel,cream,0,.013,0,.031,.004,.031,20);\n       cyl(wheel,0x8f9ba6,0,.016,0,.023,.003,.022,14);\n       cyl(wheel,cherry,0,.019,0,.011,.005,.011,14);\n       shadow(contact,.087*i,.079*j,.096,.116,.46,.003);\n     }\n     let roundel=group(model,.086*i,.084,0);roundel.rotation.y=i*pi/2;\n     ball(roundel,cream,0,0,0,.019,.019,.003);\n     star(roundel,0,0,.0036,.015,cherry);\n     ball(model,cream,i*.05,.088,.13,.017,.016,.009);\n     ball(model,amber,i*.05,.087,.136,.012,.012,.005);\n     box(model,0xff642d,i*.053,.081,-.135,.024,.017,.006,.003);\n     box(model,0xc0c9cd,0,.052,i*.136,.13,.015,.012,.005);\n   }\n   box(model,rubber,0,.079,.136,.053,.023,.005,.002);\n   for(let i of [-1,0,1])box(model,0xb5c1c6,0,.079+i*.007,.139,.045,.002,.002);\n }else if(kind==='drum'){\n   width=length=.37;\n   cyl(model,wine,0,.084,0,.099,.149,.099,36);\n   cyl(model,cherry,0,.084,0,.101,.116,.101,36);\n   for(let i=0;i<12;i++){\n     const a=i*pi/6,b=(i+1)*pi/6,y=i%2?.14:.03;\n     const pivot=group(model);pivot.rotation.y=a+pi/12;\n     rod(model,cream,[.108*sin(a),y,.108*cos(a)],[.108*sin(b),.17-y,.108*cos(b)],.0037,6);\n     ball(model,amber,.108*sin(a),y,.108*cos(a),.007);\n     star(pivot,0,i%2?.061:.108,.102,.017,amber);\n   }\n   for(let k of [-1,1]){\n     const y=.084+k*.068;\n     cyl(model,blue,0,y,0,.111,.029,.111,36);\n     for(let j of [-1,1])cyl(model,amber,0,y+j*.011,0,.112,.005,.112,36);\n   }\n   cyl(model,cream,0,.166,0,.101,.004,.101,36);\n   star(model,0,.1686,0,.062,0xf8c27d).rotation.x=-pi/2;\n   for(let j of [-1,1]){\n     const h=.181+j*.008;\n     rod(model,0xdf9740,[j*.091,h,-.052],[-j*.076,h,.064],.0066);\n     rod(model,0xf7cd83,[j*.087,h,-.049],[j*.064,h,-.033],.007);\n     ball(model,0xec5b28,-j*.083,h,.069,.015);\n   }\n   shadow(contact,0,0,.266,.266,.46,.003);\n }else if(kind==='blocks'){\n   width=.428;length=.36;\n   // Painted alphabet blocks. The inset letters are geometry, including the top faces.\n   const glyphs=[\n     [[-2,-2.5,0,2.5],[0,2.5,2,-2.5],[-1.21,-.7,1.21,-.7]],\n     [[-1.6,2.5,1.85,2.5],[-1.6,2.5,-1.6,-2.5],[-1.6,.27,1.15,.27],[1.15,.27,1.85,-.37],[1.85,-.37,1.85,-1.84],[1.85,-1.84,1.15,-2.5],[1.15,-2.5,-1.6,-2.5]],\n     [[-1.6,-2.5,-1.6,2.5],[-1.6,2.5,1,2.5],[1,2.5,1.66,1.9],[1.66,1.9,1.66,.61],[1.66,.61,1,0],[1,0,-1.6,0],[1,0,1.86,-.61],[1.86,-.61,1.86,-1.85],[1.86,-1.85,1.05,-2.5],[1.05,-2.5,-1.6,-2.5]]\n   ];\n   const blocks=[[-.067,.053,-.033,.11,blue],[.054,.053,-.033,-.047,amber],[-.011,.158,-.037,-.17,cherry],[.076,.053,.099,.27,aqua]];\n   blocks.forEach(([x,y,z,angle,col],i)=>{\n     const block=group(model,x,y,z);block.rotation.y=angle;\n     box(block,0xf9cd89,0,0,0,.105,.105,.105,.008);\n     for(let side=0;side<5;side++){\n       const face=group(block);\n       if(side===4)face.rotation.x=-pi/2;else face.rotation.y=side*pi/2;\n       box(face,col,0,0,.0525,.088,.088,.002);\n       if(i===3||side===1||side===3){star(face,0,0,.054,.034,cream);continue}\n       for(let [a,b,c,d] of glyphs[i]){\n         const bar=box(face,cream,.0051*(a+c),.0051*(b+d),.0544,.01,.0102*hypot(c-a,d-b)+.006,.0028);\n         bar.rotation.z=Math.atan2(b-d,a-c)-pi*.5;\n       }\n     }\n     if(i!==2)shadow(contact,x,z,.173,.173,.46,.003);\n   });\n }\n shadow(contact,0,0,width,length,.46,.004);\n batch(contact);batch(model);\n for(let child of [...model.children])if(child.isGroup)model.remove(child);\n function tick(timeSeconds,walk0to1=0,reaction0to1=0){\n   const r=clamp(reaction0to1,0,1),hop=r*(2-r)*(soft?.37:1);\n   model.position.y=.069*hop;\n   model.rotation.set(.15*hop*sin(timeSeconds*12.1),-.14*hop,.17*hop*cos(timeSeconds*10.4));\n   contact.scale.setScalar(1-.17*hop);\n }\n return {root,tick};\n}\n\n;\nconst presents15=makePresents15();\nconst [canWalk,findPath]=(()=>{\n // Door leaves and trim have no floor-level barriers in the shell.\n const walls=barriers.concat([\n  [2.51,1.8705,3.446,1.9095],[3.237,1.801,3.372,1.979],\n  [2.36,.888,2.52,.956],[2.36,1.884,2.52,1.952],\n  [-.736,-2.377,-.668,-2.197],[.307,-2.37,.333,-2.24],[.317,-2.23,1.343,-2.19]\n ]);\n const panel=[0,-2.277,0,-2.237], r=.14;\n function updateDoor(){\n  panel[0]=sliding.position.x-.513;\n  panel[2]=sliding.position.x+.513\n }\n function near(x,z,b,radius){\n  const u=Math.max(b[0]-x,0,x-b[2]),v=Math.max(b[1]-z,0,z-b[3]);\n  return u*u+v*v<radius*radius\n }\n function free(x,z,radius){\n  for(const a of roomRects)if(x>=a[0]&&x<=a[2]&&z>=a[1]&&z<=a[3]){\n   for(const b of walls)if(near(x,z,b,radius))return false;\n   return true\n  }\n  return false\n }\n function walk(x,z,ignoreDoor=false){\n  if(!ignoreDoor){updateDoor();if(near(x,z,panel,r))return false}\n  return free(x,z,r)\n }\n // Sweep a disc between two legal endpoints. Check each projected corner\n // and the separating axis normal to the segment for face intersections.\n function clear(x,z,X,Z,ignore){\n  const dx=X-x,dz=Z-z,d2=dx*dx+dz*dz;\n  if(!d2)return true;\n  const left=Math.min(x,X),right=Math.max(x,X),top=Math.min(z,Z),bottom=Math.max(z,Z);\n  for(let i=ignore?0:-1;i<walls.length;i++){\n   const b=i<0?panel:walls[i];\n   if(left>=b[2]+r||right<=b[0]-r||top>=b[3]+r||bottom<=b[1]-r)continue;\n   let lo=Infinity,hi=-Infinity;\n   for(let j=0;j<4;j++){\n    const u=b[j&2]-x,v=b[1+2*(j&1)]-z,cross=u*dz-v*dx,dot=u*dx+v*dz;\n    if(dot>0&&dot<d2&&cross*cross<r*r*d2)return false;\n    lo=Math.min(lo,cross);hi=Math.max(hi,cross)\n   }\n   if(lo<=0&&hi>=0&&left<=b[2]&&right>=b[0]&&top<=b[3]&&bottom>=b[1])return false\n  }\n  return true\n }\n // Cache the static floor on a 5 cm lattice. The 1 cm margin keeps even\n // diagonal steps clear of rounded corners between neighbouring samples.\n const scale=20,pad=.15;\n const edges=j=>roomRects.map(b=>b[j]*scale);\n const x0=Math.floor(Math.min(...edges(0)))-1,z0=Math.floor(Math.min(...edges(1)))-1;\n const w=Math.ceil(Math.max(...edges(2)))-x0+2,h=Math.ceil(Math.max(...edges(3)))-z0+2;\n const gridX=i=>(x0+i%w)/scale,pz=i=>(z0+Math.floor(i/w))/scale;\n const grid=new Uint8Array(w*h),prev=new Int32Array(w*h),queue=new Int32Array(w*h);\n const steps=[1,-1,w,-w,w+1,w-1,1-w,-1-w];\n let built=false;\n function path(x,z,tx,tz,ignoreDoor=true){\n  if(!walk(x,z,ignoreDoor)||!Number.isFinite(tx)||!Number.isFinite(tz))return [];\n  const exact=walk(tx,tz,ignoreDoor),start=[x,z];\n  const sight=(a,b,c,d)=>clear(a,b,c,d,ignoreDoor);\n  if(exact&&sight(x,z,tx,tz))return [start,[tx,tz]];\n  if(!built){\n   for(let i=0;i<grid.length;i++)grid[i]=free(gridX(i),pz(i),pad);\n   built=true\n  }\n  prev.fill(-1);\n  let head=0,tail=0,end=-1,best=Infinity;\n  // When the opening just fits the player, route one column down its centre.\n  const narrow=!ignoreDoor&&panel[0]>-.388&&panel[0]<-.34;\n  const slot=i=>narrow&&gridX(i)===-.5&&Math.abs(pz(i)+2.25)<.31;\n  const px=narrow?i=>slot(i)?(panel[0]-.668)/2:gridX(i):gridX;\n  const open=i=>slot(i)?walk(px(i),pz(i)):grid[i]&&(ignoreDoor||!near(px(i),pz(i),panel,pad));\n  const root=Math.round(x*scale)-x0+(Math.round(z*scale)-z0)*w;\n  for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){\n   const i=root+j*w+k;\n   if(open(i)&&sight(x,z,px(i),pz(i))){prev[i]=i;queue[tail++]=i}\n  }\n  // Flood only the connected component of the start. A legal target on\n  // the other side of a closed door must stay unreachable.\n  while(head<tail){\n   const i=queue[head++],a=px(i),b=pz(i),d=(a-tx)**2+(b-tz)**2;\n   if(exact){\n    if(d<.0121&&sight(a,b,tx,tz)){end=i;break}\n   }else if(d<best){best=d;end=i}\n   for(let j=0;j<8;j++){\n    const n=i+steps[j];\n    if(prev[n]===-1&&open(n)&&(!(slot(i)||slot(n))||sight(a,b,px(n),pz(n)))){\n     prev[n]=i;queue[tail++]=n\n    }\n   }\n  }\n  if(end<0)return [];\n  if(!exact){\n   if(best>.84**2)return [];\n   // Refine from the reachable side, including taps near rounded corners.\n   const a=px(end),b=pz(end);\n   let u=a,v=b;\n   for(let step=.05;step>1e-8;step/=2){\n    const ax=u,az=v;\n    for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){\n     const X=ax+i*step,Z=az+j*step,d=(X-tx)**2+(Z-tz)**2;\n     if(d<best&&walk(X,Z,ignoreDoor)&&sight(a,b,X,Z)){best=d;u=X;v=Z}\n    }\n   }\n   if(best>.75000002**2)return [];\n   tx=u;tz=v\n  }\n  const route=[[tx,tz]];\n  for(let i=end;;i=prev[i]){\n   route.push([px(i),pz(i)]);\n   if(prev[i]===i)break\n  }\n  // Pull the line taut, retaining only necessary turns.\n  const out=[start];\n  for(let i=route.length;i>0;){\n   let j=0;\n   while(j<i&&!sight(x,z,...route[j]))j++;\n   if(j===i)return [];\n   out.push(route[j]);[x,z]=route[j];i=j\n  }\n  return out\n }\n return [walk,path]\n})();\n\n;\n// Named viewpoints are placed on the continuous, walkable floor.\nconst places=[\n ['Вход','front',-1.465,3.015,-.763,1.18,-.21],\n ['Ёлка','tree',-.404,-1.882,-1.359,1.043,.952],\n ['Зал','hall',-1.372,-1.314,1.46,1.046,-.108],\n ['Кухня','cup',-2.214,-1.351,-2.628,1.14,-3.827],\n ['Спальня','bed',1.389,-2.996,-.365,1.042,-4.491],\n ['Детская','bear',3.992,.75,4.173,.905,-1.945]\n];\nconst journey=[\n [0], [1,.951,-.953,-1.808,1.055,.597], [2],\n [3], [3,-2.981,-2.494,-1.534,1.063,-3.474],\n [4,-.17,-.786,.085,1.195,-2.745,'slide'], [4],\n [5,2.01,1.392,5.035,1.159,1.073], [5,3.814,1.32,5.41,1.023,.568], [5], [1]\n];\nconst person={x:places[0][2],z:places[0][3],y:1.45,yaw:0,pitch:0};\nconst player=person,keys=new Set(),nav=$('nav'),hint=$('hint'),stick=$('stick'),run=$('run'),shutter=$('shutter'),chart=$('map');\nconst gap=(angle,from)=>Math.atan2(sin(angle-from),cos(angle-from)),smoothStep=t=>t*t*(3-2*t);\nfunction direction(x,z,tx,ty,tz){return [Math.atan2(x-tx,z-tz),Math.atan2(ty-person.y,hypot(tx-x,tz-z))]}\n[person.yaw,person.pitch]=direction(...places[0].slice(2));\nlet goal=null,visit=-1,rest=0,current=0,dirty=true,still=false,phase=1,wantOpen=true;\nlet pointer=null,thumb=null,joyX=0,joyZ=0,last=0,elapsed=0,hot=0,lastPose=-20,scroll=0,hintEnd=0,pinTime=0;\nfunction notice(message,duration=3){\n hint.querySelector('span').textContent=message;hint.style.opacity=1;hintEnd=elapsed+duration\n}\nfunction hideHint(){hintEnd=0;hint.style.opacity=0}\nfunction placeOf(x,z){\n if(x>=2.4)return 5;\n if(z< -2.29&&x> -1.08)return 4;\n if(x< -2.4||x< -1.16&&z< -1.04)return 3;\n if(z>1.91&&x<-.65)return 0;\n if(hypot(x+1.29,z-.99)<1.17)return 1;\n return 2\n}\nfunction nearBedroom(){\n const {x,z}=person;\n return (x> -1.11&&x<1.78&&z< -2.36)||(x> -1.415&&x<1.442&&z<-.473&&z> -2.36)\n}\nfunction safeSlide(){\n const {x,z}=person;return !(z>=-2.48&&z<=-2.027&&x>-.88&&x<1.49)\n}\nfunction togglePanel(){\n if(!nearBedroom()){notice('Подойди к перегородке спальни');return}\n if(!safeSlide()&&wantOpen){notice('Отойди на шаг от проёма');return}\n stopMoving();wantOpen=!wantOpen;refresh()\n}\nfunction refresh(){\n let name=placeOf(person.x,person.z),tour=visit!==-1;\n if(!goal&&current!==null&&hypot(person.x-places[current][2],person.z-places[current][3])<.055)name=current;\n $('region').textContent=places[name][0];\n [...nav.children].forEach((el,i)=>{\n  let on=name===i;\n  el.classList.toggle('active',on);el.classList.toggle('moving',i===goal?.id&&!on);\n  if(on)el.setAttribute('aria-current','location');else el.removeAttribute('aria-current')\n });\n let running=tour||!!goal;\n if(run.classList.contains('running')!==running){\n  run.classList.toggle('running',running);\n  run.querySelector('use').setAttribute('href',running?'#i-stop':'#i-start');\n  run.querySelector('span').textContent=running?'Стоп':'Экскурсия';\n  run.setAttribute('aria-label',running?'Остановиться':'Начать экскурсию')\n }\n shutter.hidden=!nearBedroom()||tour;\n let action=wantOpen?'Закрыть перегородку':'Открыть перегородку';\n if(shutter.getAttribute('aria-label')!==action)shutter.setAttribute('aria-label',action);\n if(shutter.querySelector('span').textContent!==action)shutter.querySelector('span').textContent=action;\n}\nfunction stopMoving(){\n visit=-1;rest=0;goal=null;scroll=0;current=null;hideHint();$('pin').hidden=true;refresh()\n}\nfunction planWalk(id,x,z,tx,ty,tz,act){\n const p=person,path=findPath(p.x,p.z,x,z,true);\n if(!path.length){notice('Здесь нет прохода');return false}\n if((p.z< -2.257)!==(z< -2.257)||id===4)wantOpen=true;\n let angles=tx===undefined?null:direction(x,z,tx,ty,tz);\n goal={id,path:path.slice(1),angles,speed:0,turn:0,act};current=null;refresh();return true\n}\nfunction choose(i){\n if(quest15.mode==='play'&&(i===1||i===5)){\n  if($('plan').open)$('plan').close()\n  stopMoving()\n  if(i===1)planWalk(1,...presents15.spot,...presents15.target)\n  else planWalk(5,...childViews15[quest15.stage===3?1:0])\n  return\n }\n if($('plan').open)$('plan').close();\n stopMoving();planWalk(i,...places[i].slice(2))\n}\nfunction nextStop(){\n if(++visit>=journey.length){stopMoving();current=1;refresh();return}\n let [id,...args]=journey[visit];\n if(!planWalk(id,...(args.length?args:places[id].slice(2))))stopMoving()\n}\nfunction steer(yaw,pitch,dt,rate){\n const p=person,d=gap(yaw,p.yaw);\n p.yaw+=clamp(d*(1-Math.exp(-rate*dt)),-dt*2.15,dt*2.15);\n p.pitch+=(pitch-p.pitch)*(1-Math.exp(-4.2*dt))\n}\n// The volume button only controls playback. The same events count when muted.\nfunction sounds15(){\n let ctx,bus,enabled=true\n const toggle=$('sound15')\n function arm(){\n  if(!enabled)return\n  try{\n   if(!ctx){\n    ctx=new (window.AudioContext||window.webkitAudioContext)()\n    bus=ctx.createGain();bus.gain.value=.5;bus.connect(ctx.destination)\n   }\n   if(ctx.state==='suspended')ctx.resume().catch(()=>{})\n  }catch{enabled=false;show()}\n }\n function show(){\n  toggle.setAttribute('aria-label',toggle.title=enabled?'Выключить звуки':'Включить звуки')\n  toggle.querySelector('use').setAttribute('href',enabled?'#i-sound':'#i-muted')\n }\n function note(f,end,duration,volume,type='sine',delay=0,attack=.011){\n  const at=ctx.currentTime+delay,voice=ctx.createOscillator(),gain=ctx.createGain()\n  voice.type=type;voice.frequency.setValueAtTime(f,at);voice.frequency.exponentialRampToValueAtTime(end,at+duration*.77)\n  gain.gain.setValueAtTime(.00001,at);gain.gain.exponentialRampToValueAtTime(volume,at+attack)\n  gain.gain.exponentialRampToValueAtTime(.00001,at+duration)\n  voice.connect(gain);gain.connect(bus);voice.start(at);voice.stop(at+duration+.01)\n }\n function bell(f,t,vol=.14){note(f,f,.98,vol,'sine',t);note(f*2.005,f*2.005,.59,vol*.25,'sine',t)}\n function play(kind){\n  if(!enabled||!ctx||!bus)return\n  if(kind==='cat'){\n   for(let h of [1,2,3]){\n    note(468*h,869*h,.185,.165/h,'sine',0,.055)\n    note(830*h,456*h,.57,.17/h,'sine',.102,.045)\n   }\n  }else if(kind==='dog'){\n   for(let t of [0,.205])for(let n=1;n<9;n++)note((252+45*t)*n,116*n,.218,.14/n,'triangle',t,.033)\n  }else if(kind==='duck'){\n   for(let j of [0,.154]){note(804,1260,.11,.13,'triangle',j);note(1230,736,.168,.126,'triangle',j+.054)}\n  }else if(kind==='car'){for(let i=0;i<5;i++)note(458-i*31,213,.098,.175,'triangle',i*.053)}\n  else if(kind==='blocks'){[772,1192,540,929].forEach((f,i)=>note(f,f*.91,.15,.19,'triangle',i*.059))}\n  else if(kind==='drum'){for(let t of [0,.22]){note(202,60,.41,.42,'sine',t);note(360,181,.09,.19,'triangle',t)}}\n  else if(kind==='wake'){[523,415,311].forEach((f,i)=>bell(f,i*.23,.13))}\n  else if(kind==='win'){[523,659,784,1047,1319,1568].forEach((f,i)=>bell(f,i*.134,.099))}\n  else if(kind==='snow'){[988,1319,1976,1568,2489,1976,2637].forEach((f,i)=>bell(f,i*.14,.041))}\n  else if(kind==='gift'){[523,784,1047].forEach((f,i)=>bell(f,i*.13,.09))}\n  else bell(1108,0,.045)\n }\n toggle.onclick=()=>{enabled=!enabled;show();if(bus)bus.gain.value=enabled?.5:0;if(enabled){arm();play('ok')}}\n  // A short music-box theme; use the film clock so pausing also stops the notes.\n let measure16=-1\n const melody16=[\n  [7,11,14,19,18,14],[16,12,9,7,9,12],[11,14,18,21,19,18],[16,14,11,9,7,2],\n  [4,7,11,14,16,19],[21,19,16,14,11,14],[16,14,12,9,11,7],[14,19,23,26,23,19],\n  [16,12,7,12,14,16],[11,7,2,7,9,11],[9,12,16,21,19,16],[18,14,9,14,18,21],\n  [19,14,11,14,16,19],[21,16,12,9,12,16],[23,21,18,14,11,14],[19,23,26,31,26,23],\n  [19,14,16,19,18,14],[12,16,19,24,23,19],[21,18,14,9,14,18],[19,14,11,7,14,19]\n ]\n function score(t){\n  if(t<0){measure16=-1;return}\n  const i=Math.floor(t/.226)\n  if(i<=measure16)return\n  measure16=i\n  if(!enabled||!ctx||!bus)return\n  const bar=Math.floor(i/6),n=i%6\n  if(!melody16[bar])return\n  const pitch=k=>293.665*2**(k/12)\n  const f=pitch(melody16[bar][n])\n  if(n===0){\n   const bass=pitch([7,0,2,4,4,0,2,7,0,7,9,2,7,0,2,7,7,0,2,7][bar]-12)\n   for(const ratio of [1,1.5,2])note(bass*ratio,bass*ratio,1.88,.059/ratio,'sine',0,.19)\n  }\n  bell(f,0,n===0?.077:n%3===0?.059:.042)\n  if(t>2&&t<9.5){\n   note(264,73,.086,.061,'sine',.032)\n   if(n%2===0)bell(3078,.014,.013)\n  }\n  if(t>13.7&&t<17.3)note(168,76,.104,.073,'triangle',.081)\n  if(i===94||i===97){[988,1319,1568,1976].forEach((value,k)=>bell(value,.055*k,.027))}\n }\n\n show();return {arm,play,score}\n}\n// Chalky soles, a little snow caught between the treads, loose ice crystals.\nfunction frost15(){\n let {g,t}=surface(218,352)\n let seed=95003\n const pick=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)\n function outline(){\n  g.beginPath();g.moveTo(55,150);g.bezierCurveTo(16,19,164,-19,171,103)\n  g.bezierCurveTo(172,159,153,167,155,216);g.lineTo(66,216);g.lineTo(55,150)\n  g.moveTo(67,232);g.lineTo(155,232);g.bezierCurveTo(182,350,41,354,67,232)\n }\n g.shadowColor='#224366c4';g.shadowBlur=10;g.shadowOffsetY=3;g.fillStyle='#bad9ec';outline();g.fill()\n g.shadowColor='transparent';g.save();outline();g.clip();g.fillStyle='#f8fdff';g.fillRect(0,0,218,352)\n g.lineWidth=7;g.strokeStyle='#accce1'\n for(let i=0;i<9;i++){\n  const y=55+30*i\n  g.beginPath();g.moveTo(52,y+15);g.lineTo(108,y-4);g.lineTo(164,y+15);g.stroke()\n }\n g.restore()\n for(let n=0;n<5500;n++){\n  let x=pick()*218,y=pick()*352\n  let a=g.isPointInPath(x,y),size=.28+pick()**2*3.4\n  if(!a&&pick()<.84)continue\n  g.fillStyle=pick()<.84?'#ffffffbb':'#98c4de86'\n  g.beginPath();g.arc(x,y,size,0,pi*2);g.fill()\n }\n const tracks=group(S)\n const shapes=[0,1].map(i=>new T.MeshBasicMaterial({map:t,transparent:true,opacity:.91,depthWrite:false,side:T.DoubleSide,color:i?0xf9fcff:0xf2fbff}))\n const pool=Array.from({length:28},(_,i)=>{\n  let root=group(tracks),f=mesh(root,plane,shapes[i%2],0,0,0);f.scale.set(.225,.369,1);f.rotation.x=-pi/2;root.visible=false;f.renderOrder=2\n  return root\n })\n const trace=[];let extra=0,lit=false,last=null,dist=0,snowT=-100\n function reset(){trace.length=0;last=null;extra=0;dist=0;lit=false;snowT=-100;pool.forEach(o=>o.visible=false)}\n function stamp(x,z,yaw){\n  const side=trace.length%2?-1:1\n  let a=x+side*.084*cos(yaw),b=z-side*.084*sin(yaw)\n  const slot={x:a,z:b,yaw:yaw-side*.077}\n  if(trace.length>=20&&!lit)trace.splice(0,2)\n  if(trace.length<pool.length)trace.push(slot)\n }\n function step(x,z,u,v){\n  if(lit&&extra>=6)return\n  let dx=u-x,dz=v-z,l=hypot(dx,dz)\n  if(l<1e-5)return\n  const yaw=Math.atan2(-dx,-dz)\n  if(!last){stamp(x,z,yaw);last=true}\n  for(let f=.324-dist;f<=l;f+=.324){\n   stamp(x+dx*f/l,z+dz*f/l,yaw)\n   if(lit)extra++\n  }\n  dist=(dist+l)%.324\n }\n function show(i){\n  const p=trace[i],o=pool[i]\n  let floor=p.x>=-.65&&p.x<=1.45&&p.z>=-1.93&&p.z<1.17?.02:p.x>3.18&&p.z<1.1?.012:0\n  o.position.set(p.x,floor+.008+i*.000035,p.z);o.rotation.y=p.yaw;o.visible=true\n }\n function reveal(time){\n  if(lit)return\n  lit=true;snowT=time\n }\n function tick(time){\n  if(!lit)return\n  const n=trace.length\n  for(let i=0;i<n;i++){\n   let f=clamp((time-snowT-(n-1-i-extra)*.085)*4.3,0,1)\n   if(f>0){show(i);pool[i].scale.setScalar(.52+.48*Math.sin(f*1.571))}else pool[i].visible=false\n  }\n  for(const mat of shapes)mat.opacity=.91+.075*sin(time*2.2)\n }\n return {reset,reveal,tick,step,trace}\n}\n\n;\nfunction makeFloor15(audio){\n const props=[]\n const cfg={\n  duck:['Убрать уточку','Уточка запищала!'],car:['Убрать машинку','Машинка загремела!'],\n  drum:['Убрать барабан','Бум! Барабан!'],blocks:['Собрать кубики','Кубики стукнулись!'],\n  cat:['Погладить кота','Кот мяукнул!'],dog:['Погладить собаку','Собака залаяла!']\n }\n function put(kind,x,z,ry){\n  const pet=kind==='cat'||kind==='dog',model=pet?pet15(kind):toy15(kind)\n  props.push({...model,kind,pet,x,z,ry,dist:100,r:pet?.34:.24,label:cfg[kind][0],sound:cfg[kind][1]})\n }\n put('duck',-.855,2.11,-.29);put('car',1.31,.915,-1.1);put('drum',3.755,.063,.67);put('blocks',4.46,.325,.216)\n put('cat',-.085,1.473,-1.13);put('dog',2.93,1.34,-1.75)\n function reset(){\n  for(let o of props){o.cool=0;o.bump=-10;o.pick=-10;o.safe=0;o.touched=false;o.root.visible=true}\n }\n function clear(o,t){\n  if(!o||!o.root.visible||o.safe>t||o.dist>1.67)return\n  if(o.pet)o.safe=t+5\n  else {o.safe=Infinity;o.pick=t}\n  o.touched=true;audio.play('ok')\n  flash15(o.pet?(o.kind==='cat'?'Кот замурлыкал. Проходи!':'Пёс виляет хвостом. Проходи!'):'Игрушка убрана',1.1)\n }\n function tick(t,dt,moved,on){\n  let close=null,best=Infinity\n  const p=person\n  for(const o of props){\n   if(!o.root.visible)continue\n   const cat=o.kind==='cat'\n   let step=0,x=o.x,z=o.z,ry=o.ry,h=0\n   if(o.pet){\n    const freq=cat?.92:.824,a=t*freq+(cat?2.54:-.768),s=sin(a)\n    const calm=o.safe>t\n    if(cat){x=.213+.477*s;z=1.469+.078*sin(2*a);ry=Math.atan(5*cos(a))}\n    else {z=1.18+.367*s;x=2.981+.061*cos(a);ry=-pi*.5+Math.atan(4*cos(a))}\n    if(calm){x=cat?.338:3.021;z=cat?1.69:.813;ry=cat?1.94:-.85}\n    if(!o.first||dt===0){o.px=x;o.pz=z;o.angle=ry;o.first=true}\n    let k=Math.min(1,dt*6.6),dx=(x-o.px)*k,dz=(z-o.pz)*k\n    o.px+=dx;o.pz+=dz;x=o.px;z=o.pz\n    step=clamp(hypot(dx,dz)/Math.max(.0001,dt)*1.6,0,1)\n    o.angle+=gap(ry,o.angle)*k;ry=o.angle\n   }else if(o.pick>0){\n    const f=clamp((t-o.pick)*3.2,0,1)\n    if(f>=1){o.root.visible=false;continue}\n    h=.23*f;o.root.scale.setScalar(1-f*f)\n   }else o.root.scale.setScalar(1)\n   const level=x>-.65&&x<1.45&&z<1.17?.02:x>3.18&&z<1.1?.012:0\n   o.root.position.set(x,level+h,z);o.root.rotation.y=ry\n   const dist=o.dist=hypot(x-p.x,z-p.z)\n   if(dist>o.r+.139)o.touched=false\n   if(on&&moved&&dist<o.r&&!o.touched&&t>o.safe&&t>o.cool){\n    o.cool=t+1.6;o.bump=t;o.touched=true;hit15(o)\n   }\n   if(on&&o.safe<t&&dist<1.48&&t>o.cool){\n    const to=goal?.path[0],ax=to?to[0]-p.x:-sin(p.yaw),az=to?to[1]-p.z:-cos(p.yaw)\n    const dot=((x-p.x)*ax+(z-p.z)*az)/(dist*hypot(ax,az)||1)\n    const score=dist-dot*.45\n    if((dot>-.22||dist<.36)&&score<best&&!(x>2.6&&p.x<2.33&&p.z<.81)){\n     best=score;close=o\n    }\n   }\n   const reaction=sin(pi*clamp((t-o.bump)*1.81,0,1))\n   o.tick(t,step,reaction)\n  }\n  return close\n }\n function tap(ray){\n  for(const o of props){\n   if(!o.root.visible||o.dist>1.64||o.safe>elapsed)continue\n   const v=o.root.position.clone();v.y+=o.pet?.3:.107\n   if(ray.ray.distanceToPoint(v)<(o.pet?.303:.221)){clear(o,elapsed);return true}\n  }\n  return false\n }\n reset()\n return {reset,clear,tick,tap,props}\n}\n\n;\nconst family15=makeSleep15(),audio15=sounds15(),snow15=frost15(),floor15=makeFloor15(audio15)\nconst quest15={mode:'story',stage:0,noise:0,action:null,near:null,gifts:0,wake:0,warning:0,result:'intro',activeTime:0,hitUntil:0,view:0,won:false}\nconst childViews15=[[3.98,-.38,3.046,.82,-.99],[4.558,-.892,5.17,.746,-1.89]]\nconst steps15=[\n ['Подарки под ёлку','К ёлке','Положить подарки','bag'],\n ['Снежный след','К ёлке','Оставить след','step'],\n ['Первая кроватка','В детскую','Проверить сон','moon'],\n ['Вторая кроватка','К другой кроватке','Проверить сон','moon']\n]\nfunction night15(){\n // Preserve warm points of light and cool the ambient light over the beds.\n hemi.color.setHex(0x99b9ff);hemi.groundColor.setHex(0x8981af);hemi.intensity=.41\n sun.color.setHex(0xffdfc1);sun.intensity=.18;rim.color.setHex(0x97c6ff);rim.intensity=.405\n let i=0\n for(let o of S.children)if(o.isPointLight){\n  o.intensity=[1.55,1.42,.66,.97,.56][i];o.color.setHex([0xffc68c,0x959bff,0xaec8ff,0xffd5ab,0xffc18b][i++])\n }\n film.uniforms.expGain.value=.91\n}\nfunction mode15(value){\n updateLinks16(value)\n quest15.mode=value\n document.body.dataset.state=value\n const story=value==='story'\n $('story15').hidden=$('shade15').hidden=!story\n $('mission15').hidden=value!=='play'\n $('quiet15').hidden=value!=='free'\n $('hud').inert=value==='busy'||story\n document.body.classList.remove('clean')\n if(!story)cv.focus({preventScroll:true})\n dirty=true\n}\nfunction showStory15(kind){\n $('watch16').hidden=kind!=='intro'||!quest15.won\n const q=quest15\n $('story15').scrollTop=0;clearInput();stopMoving();mode15('story');q.result=kind;q.action=null\n const won=kind==='win',lost=kind==='lost'\n $('eyebrow15').textContent=won?'МИССИЯ ВЫПОЛНЕНА':lost?'МИССИЯ НЕ УДАЛАСЬ':'ЁЛОЧНЫЕ ИСТОРИИ  ·  ГЛАВА IV'\n $('storyTitle15').textContent=won?'Все крепко спят':lost?'Дед Мороз?!':'Тихая ночь'\n $('storyText15').textContent=won?'Подарки под ёлкой, на полу остались следы валенок. Утром дети узнают, кто приходил ночью.':lost?'Ребёнок проснулся и заметил Деда Мороза. Попробуй пробраться к ёлке ещё тише.':'Тише, Дед Мороз! Мама и дети уже спят. Положи подарки под ёлку, оставь снежный след и проверь обе кроватки.'\n $('story15').querySelector('.sigil use').setAttribute('href',won?'#i-bag':lost?'#i-ear':'#i-moon')\n $('rule15').querySelector('span').textContent=won?'Проверены обе кроватки. Шум '+q.noise+' из 3.':lost?'Обходи игрушки или убирай их. Увидишь кота или собаку — остановись или погладь.':'Третий шум разбудит ребёнка. Убирай игрушки и гладь питомцев по пути, нажимая на них или на кнопку.'\n $('rule15').querySelector('use').setAttribute('href',won?'#i-moon':'#i-ear')\n $('begin15').querySelector('span').textContent=won?'К подаркам':lost?'Попробовать снова':q.won?'Повторить миссию':'Начать миссию'\n $('explore15').textContent=won?'Ещё раз':'Прогулка'\n}\nfunction new15(free=false){\n const q=quest15\n stopMoving();clearInput();hideHint();audio15.arm();floor15.reset();snow15.reset()\n Object.assign(q,{stage:0,noise:0,action:null,near:null,wake:0,gifts:0,warning:0,activeTime:0,hitUntil:0,view:0})\n Object.assign(person,{x:places[0][2],z:places[0][3],y:1.45})\n ;[person.yaw,person.pitch]=direction(...places[0].slice(2))\n if(!free){person.pitch=-.735;person.yaw=-.467}\n current=0;phase=1;wantOpen=true;sliding.position.x=.835;previousArea=-1\n $('iris15').style.opacity='0';$('alert15').hidden=true\n $('red15').style.opacity='0';$('tracker15').style.opacity=''\n mode15(free?'free':'play')\n if(free)notice('Выбери комнату или начни экскурсию',4.2)\n else {q.near=floor15.tick(elapsed,0,false,true);audio15.play('ok');flash15('Смотри под ноги. Обойди игрушки или убери их.',4.2)}\n refresh();refresh15()\n}\nfunction flash15(text,seconds=2,bad=false){\n const el=$('alert15')\n el.textContent=text;el.classList.toggle('loud',bad);el.hidden=false\n quest15.warning=elapsed+seconds\n}\nfunction nearTask15(){\n const p=person,q=quest15\n if(q.stage<2)return hypot(p.x-presents15.spot[0],p.z-presents15.spot[1])<.185\n if(q.stage>3)return false\n const [x,z]=childViews15[q.stage-2]\n return hypot(p.x-x,p.z-z)<.46\n}\nfunction approach15(){\n const q=quest15\n if(q.stage<2){planWalk(1,...presents15.spot,...presents15.target);return}\n planWalk(5,...childViews15[q.stage-2])\n}\nfunction refresh15(){\n const q=quest15;if(q.mode!=='play')return\n const task=steps15[q.stage],ob=q.near\n const label=ob?ob.label:goal?'Остановиться':task[nearTask15()?2:1],ico=ob?'hand':goal?'stop':nearTask15()?task[3]:'go'\n const key=[label,ico,q.stage,q.noise,!!goal].join('|')\n if(q.view===key)return\n q.view=key\n $('objective15').textContent=task[0];$('part15').textContent='ЗАДАНИЕ  '+(q.stage+1)+' / 4'\n $('sign15').setAttribute('href','#i-'+task[3])\n const m=$('meter15')\n m.classList.toggle('danger',q.noise>1)\n m.setAttribute('aria-valuenow',q.noise);$('noise15').textContent='Шум '+q.noise+'/3'\n m.querySelectorAll('i').forEach((el,i)=>el.classList.toggle('lit',i<q.noise))\n const btn=$('action15')\n btn.querySelector('span').textContent=label;btn.querySelector('use').setAttribute('href','#i-'+ico)\n btn.classList.toggle('urgent',!!ob)\n $('halt15').hidden=!(goal&&ob)\n}\nfunction hit15(o){\n const q=quest15\n if(q.mode!=='play'||elapsed<(q.hitUntil||0))return\n q.hitUntil=elapsed+.42;q.noise++;audio15.play(o.kind)\n flash15(o.sound+(q.noise===2?' Ещё один звук — и дети проснутся.':''),2.1,true)\n refresh15()\n if(!soft)$('red15').animate([{opacity:1},{opacity:0}],{duration:570})\n if(q.noise>=3)act15('wake')\n}\nfunction act15(kind){\n const q=quest15\n stopMoving();clearInput();mode15('busy')\n q.action={kind,start:elapsed,from:{...person}}\n q.near=null\n}\nfunction press15(){\n const q=quest15\n if(q.mode!=='play')return\n audio15.arm()\n if(q.near){floor15.clear(q.near,elapsed);q.near=null}\n else if(goal)stopMoving()\n else if(!nearTask15())approach15()\n else act15(['gift','snow','bed','bed'][q.stage])\n refresh15()\n}\nfunction face15(x,y,z,target,f,from){\n const p=person,v=smoothStep(clamp(f,0,1))\n p.x=from.x+(x-from.x)*v;p.z=from.z+(z-from.z)*v;p.y=from.y+(y-from.y)*v\n const yaw=Math.atan2(x-target[0],z-target[2]),pitch=Math.atan2(target[1]-y,hypot(x-target[0],z-target[2]))\n p.yaw=from.yaw+gap(yaw,from.yaw)*v;p.pitch=from.pitch+(pitch-from.pitch)*v\n}\nfunction animate15(dt){\n const q=quest15,a=q.action,p=person\n const sec=elapsed-a.start,[x,z]=presents15.spot,from=a.from\n const ease=(s,d)=>smoothStep(clamp((sec-s)/d,0,1))\n if(a.kind==='wake'){\n  const [u,v]=childViews15[0]\n  $('iris15').style.opacity=String(ease(.28,.29)-ease(.58,.42))\n  if(sec>=.57){\n   face15(u,1.23,v,[3.036,.86,-.915],1,from)\n   q.wake=ease(.87,.75)\n   if(!a.called){audio15.play('wake');a.called=true}\n  }\n  if(sec>2.66)showStory15('lost')\n  return\n }\n if(a.kind==='gift'){\n  face15(x,.977,z,presents15.target,sec/.68,from)\n  q.gifts=clamp((sec-.65)/3.47,0,1)\n  if(q.gifts>=.93&&!a.called){audio15.play('gift');a.called=true}\n  if(sec<4.68)return\n }else if(a.kind==='snow'){\n  face15(x,1.21,z,[-.62,.02,1.72],sec/.7,from)\n  if(sec>=.37&&!a.called){a.called=true;snow15.reveal(elapsed);audio15.play('snow')}\n  if(sec<2.77)return\n  p.y=1.21+.24*ease(2.77,.5)\n  if(sec<3.27)return\n }else {\n  let [u,v,...at]=childViews15[q.stage-2]\n  face15(u,q.stage===2?1.19:1.25,v,at,sec/.85,from)\n  if(sec<2.09)return\n  if(!a.called){a.called=true;audio15.play('ok')}\n  p.y+=(1.45-p.y)*ease(2.09,.55)\n  p.pitch=Math.atan2(at[1]-p.y,hypot(u-at[0],v-at[2]))-(C.aspect<.87?.168:0)*ease(2.09,.55)\n  if(sec<2.65)return\n }\n q.stage++;q.action=null\n if(q.stage===4){\n  audio15.play('win');q.won=true\n  if(parent!==window)parent.postMessage('home15:won','*')\n  else try{localStorage.setItem('winter-quiet-v1','1')}catch{}\n  startEnd16(false);return\n }\n mode15('play');q.view=0;refresh15()\n flash15(['','Подарки на месте!','На полу остались снежные следы.','Тсс… Здесь крепко спят.'][q.stage],2.65)\n}\nfunction frame15(dt){\n const q=quest15,p=person,x=p.x,z=p.z\n let on=q.mode==='play'\n if(on||q.mode==='free')tick(dt)\n else {elapsed+=dt;if(q.action)animate15(dt)}\n if(on){\n  snow15.step(x,z,p.x,p.z);q.activeTime+=dt\n  if(elapsed>q.warning)$('alert15').hidden=true\n }\n q.near=floor15.tick(elapsed,dt,hypot(p.x-x,p.z-z)>.00025,on)\n if(on&&!goal&&nearTask15())q.near=null\n snow15.tick(elapsed)\n if(on)refresh15()\n}\nfunction visuals15(){\n family15.tick(elapsed,quest15.wake)\n presents15.tick(elapsed,quest15.gifts)\n}\nfunction init15(){\n night15()\n if(window===parent)try{quest15.won=localStorage.getItem('winter-quiet-v1')==='1'}catch{}\n else quest15.won=!!window.prior15\n cv.tabIndex=-1\n $('begin15').onclick=()=>{\n  if(quest15.result!=='win'){new15();return}\n  mode15('free');person.y=1.45;stopMoving()\n  planWalk(1,...presents15.spot,...presents15.target)\n }\n $('explore15').onclick=()=>new15(quest15.result!=='win')\n $('quiet15').onclick=()=>showStory15('intro')\n $('action15').onclick=press15;$('halt15').onclick=()=>{stopMoving();refresh15()}\n showStory15('intro')\n floor15.tick(0,0,false,false)\n}\n\n;\nfunction makeSleigh16(T){\n  const root=new T.Group(),V=T.Vector3,pi=Math.PI,tau=2*pi,{sin,cos,max,min,sqrt}=Math;\n  const red=0xc51c35,velvet=0x9b0a23,berry=0xe92b36,oxblood=0x600f20,\n        gold=0xffc252,light=0xffe6a3,brass=0xc87521,bronze=0x94531b,\n        fur=0xfff9e7,cream=0xefdcbf,silver=0xd6e0e4,black=0x241a20,\n        green=0x127373,pine=0x104641,blue=0x196191,leather=0x492423;\n  const metal=new Set([gold,light,bronze,brass]);\n  const enamel=new T.MeshStandardMaterial({vertexColors:true,roughness:.63,metalness:.035}),\n        gilt=new T.MeshStandardMaterial({vertexColors:true,roughness:.30,metalness:.32,emissive:0x351900});\n  const ico=new T.IcosahedronGeometry(1,0),small=new T.SphereGeometry(1,8,6),big=new T.SphereGeometry(1,14,10),cube=new T.BoxGeometry();\n  const animated=[],pending=[];\n  let seed=315223;\n  const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);\n  function put(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}\n  function group(p,x,y,z){return put(p,new T.Group(),x,y,z)}\n  function part(p,x=0,y=0,z=0){let a=group(p,x,y,z);pending.push(a);return a}\n  function geo(p,c,g,x,y,z){\n    let o=put(p,new T.Mesh(g,metal.has(c)?gilt:enamel),x,y,z);\n    o.userData.paint=c;return o\n  }\n  function orb(p,c,x,y,z,w,h=w,d=w){\n    let r=max(w,h,d),o=geo(p,c,r<.015?ico:r<.10?small:big,x,y,z);\n    o.scale.set(w,h,d);return o\n  }\n  function box(p,c,x,y,z,w,h,d){\n    let o=geo(p,c,cube,x,y,z);o.scale.set(w,h,d);return o\n  }\n  function rod(p,c,A,B,w,d=w,n=9){\n    const a=new V(...A),v=new V(...B).sub(a),b=a.clone().addScaledVector(v,.5),\n          o=geo(p,c,new T.CylinderGeometry(d,w,v.length(),n),b.x,b.y,b.z);\n    o.quaternion.setFromUnitVectors(new V(0,1,0),v.normalize());return o\n  }\n  function hoop(p,c,x,y,z,r,w,n=20){\n    return geo(p,c,new T.TorusGeometry(r,w,6,n),x,y,z)\n  }\n  function line(p,c,points,w=.014,n=points.length*2,k=6){\n    return geo(p,c,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(q=>new V(...q))),n,w,k,false))\n  }\n  function star(p,c,x,y,z,r,n=5,inner=.49){\n    const q=new T.Shape();\n    for(let i=0;i<2*n;i++){\n      let a=pi*i/n,s=(i%2?inner:1)*r;q[i?'lineTo':'moveTo'](-s*sin(a),s*cos(a))\n    }\n    q.closePath();\n    return geo(p,c,new T.ExtrudeGeometry(q,{depth:.006,bevelEnabled:false}),x,y,z)\n  }\n  // Body sections follow a smooth spine; the rings always meet and the ends are capped.\n  function loft(p,c,rows,axis='x',sides=14){\n    const xyz=[],idx=[];\n    for(let i=0;i<rows.length;i++){\n      let [x,y,z,a,b]=rows[i];\n      for(let j=0;j<sides;j++){\n        let angle=j*tau/sides;\n        xyz.push(x+(axis==='x'?0:a*sin(angle)),y+(axis==='y'?0:a*cos(angle)),z+(axis==='z'?0:b*(axis==='y'?cos(angle):sin(angle))));\n        if(i>0){\n          let k=i*sides+j,l=i*sides+(j+1)%sides;\n          idx.push(k-sides,l-sides,k,l-sides,l,k)\n        }\n      }\n    }\n    const last=(rows.length-1)*sides;\n    for(let j=1;j<sides-1;j++)idx.push(0,j+1,j,last,last+j,last+j+1);\n    if(axis==='z')idx.reverse();\n    let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setIndex(idx);g.computeVertexNormals();\n    return geo(p,c,g)\n  }\n  // Flowing locks of wool, beard or mane, closed at the root and pointed at the tip.\n  function lock(p,c,A,B,C,r,s=6){\n    const start=new V(...A),mid=new V(...B),end=new V(...C),xyz=[],idx=[],m=6,\n          axis=new V().subVectors(end,start).normalize(),side=new V().crossVectors(axis,Math.abs(axis.z)>.94?new V(0,1,0):new V(0,0,1)).normalize(),\n          depth=new V().crossVectors(axis,side),q=new V(),v=new V();\n    for(let i=0;i<=s;i++){\n      let t=i/s,u=1-t,w=.0004+r*Math.pow(u,.74)*(.84+.65*sin(pi*t));\n      v.copy(start).multiplyScalar(u*u).addScaledVector(mid,2*u*t).addScaledVector(end,t*t);\n      for(let j=0;j<m;j++){\n        let a=tau*j/m,t0=i*m+j,t1=i*m+(j+1)%m;\n        q.copy(v).addScaledVector(side,w*cos(a)).addScaledVector(depth,w*sin(a));xyz.push(q.x,q.y,q.z);\n        if(i<s)idx.push(t0,t1,t0+m,t1,t1+m,t0+m)\n      }\n    }\n    for(let j=1;j<m-1;j++)idx.push(0,j+1,j);\n    let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setIndex(idx);g.computeVertexNormals();geo(p,c,g)\n  }\n  // Bake each rigid subassembly independently, keeping all joint pivots.\n  function bake(p){\n    p.updateWorldMatrix(true,true);\n    const inv=p.matrixWorld.clone().invert(),m=new T.Matrix4(),normal=new T.Matrix3(),v=new V(),color=new T.Color();\n    const groups=new Map();\n    function visit(o){\n      if(o!==p&&pending.includes(o))return;\n      if(o.isMesh){\n        let lists=groups.get(o.material);\n        if(!lists){lists={xyz:[],rgb:[],norm:[],idx:[]};groups.set(o.material,lists)}\n        let {xyz,rgb,norm,idx}=lists,g=o.geometry,{position,normal:N}=g.attributes,offset=xyz.length/3;\n        color.setHex(o.userData.paint);m.multiplyMatrices(inv,o.matrixWorld);normal.getNormalMatrix(m);\n        for(let i=0;i<position.count;i++){\n          v.fromBufferAttribute(position,i).applyMatrix4(m).toArray(xyz,xyz.length);\n          v.fromBufferAttribute(N,i).applyMatrix3(normal).normalize().toArray(norm,norm.length);\n          color.toArray(rgb,rgb.length)\n        }\n        let count=g.index?g.index.count:position.count;\n        for(let i=0;i<count;i++)idx.push(offset+(g.index?g.index.getX(i):i));\n        o.removeFromParent()\n      }else for(let ch of o.children.slice())visit(ch)\n    }\n    visit(p);\n    for(let [material,{xyz,rgb,norm,idx}] of groups){\n      const g=new T.BufferGeometry();\n      for(let [key,data] of [['position',xyz],['normal',norm],['color',rgb]])g.setAttribute(key,new T.Float32BufferAttribute(data,3));\n      g.setIndex(idx);g.computeBoundingSphere();put(p,new T.Mesh(g,material))\n    }\n    function trim(o){for(let child of o.children.slice())if(child.isGroup&&!pending.includes(child)){trim(child);if(!child.children.length)o.remove(child)}}\n    trim(p)\n  }\n  function bell(p,x,y,z,s=1){\n    const b=group(p,x,y,z);b.scale.setScalar(s);\n    loft(b,gold,[[0,-.077,0,.079,.079],[0,-.061,0,.074,.074],[0,-.042,0,.055,.055],\n      [0,.013,0,.046,.046],[0,.032,0,.025,.025],[0,.035,0,.008,.008]],'y',12);\n    hoop(b,light,0,-.068,0,.075,.009,14).rotation.x=pi/2;\n    orb(b,bronze,0,-.087,0,.022);orb(b,gold,0,.04,0,.018)\n  }\n  const coach=group(root),hull=part(coach);\n  // Raised lacquered side panels, an ogee prow and gilded runners.\n  const contour=new T.Shape();\n  contour.moveTo(-1.22,.44);contour.lineTo(1.11,.44);\n  contour.bezierCurveTo(1.19,.58,1.19,.94,1.386,.985);\n  contour.bezierCurveTo(1.306,1.17,1.06,1.18,.916,.995);\n  contour.bezierCurveTo(.59,.61,-.211,.789,-.562,1.122);\n  contour.bezierCurveTo(-.922,1.47,-1.34,1.4,-1.427,1.235);\n  contour.bezierCurveTo(-1.246,1.226,-1.163,.95,-1.22,.44);contour.closePath();\n  const panel=new T.ExtrudeGeometry(contour,{depth:.056,bevelEnabled:true,bevelSize:.015,bevelThickness:.012,bevelSegments:2,curveSegments:10});\n  box(hull,oxblood,-.03,.451,0,2.351,.126,1.222);\n  box(hull,velvet,-.98,.844,0,.177,.837,1.19).rotation.z=.22;\n  box(hull,red,1.111,.722,0,.105,.597,1.2).rotation.z=-.249;\n  orb(hull,red,1.183,.969,0,.102,.164,.591);\n  orb(hull,red,-1.19,1.135,0,.092,.146,.612);\n  box(hull,brass,0,.437,0,2.258,.042,1.302);\n  for(let x of [-.831,.719])rod(hull,brass,[x,.28,-.601],[x,.28,.601],.028);\n  for(let side of [-1,1]){\n    let z=.571*side,o=.663*side;\n    geo(hull,red,panel,0,0,.594*side-.028);\n    line(hull,gold,[[-1.443,.176,z],[-1.296,.092,z],[-1.02,.054,z],[.933,.054,z],[1.285,.123,z],[1.479,.278,z],[1.51,.465,z],[1.394,.586,z],[1.273,.542,z],[1.29,.435,z]],.052,36,9);\n    line(hull,light,[[-1.44,.18,z+side*.044],[-1.3,.092,z+side*.044],[-1.02,.055,z+side*.044],[.91,.055,z+side*.044],[1.27,.118,z+side*.044],[1.47,.263,z+side*.044],[1.525,.433,z+side*.044]],.011,18);\n    orb(hull,gold,1.293,.435,z,.073);\n    for(let x of [-.835,.707]){\n      line(hull,brass,[[x-.264,.073,z],[x-.122,.138,z],[x,.28,z],[x+.157,.414,z]],.041);\n      line(hull,gold,[[x+.28,.069,z],[x+.162,.153,z],[x,.282,z],[x-.18,.414,z]],.036);\n      hoop(hull,gold,x,.244,z,.102,.018,16);\n      orb(hull,brass,x,.248,z,.064,.064,.058)\n    }\n    const edge=[[-1.411,1.241],[-1.308,1.31],[-1.077,1.344],[-.818,1.29],[-.604,1.171],[-.353,.974],[-.093,.86],[.218,.818],[.498,.823],[.755,.902],[.97,1.074],[1.148,1.134],[1.313,1.081],[1.38,.998]];\n    line(hull,gold,edge.map(([x,y])=>[x,y,.618*side]),.045,41,8);\n    line(hull,light,edge.map(([x,y])=>[x,y+.011,.654*side]),.012,36);\n    line(hull,gold,[[-1.376,1.244,o],[-1.263,1.148,o],[-1.196,.971,o],[-1.172,.525,o],[1.084,.525,o],[1.18,.749,o],[1.342,.993,o]],.019,24);\n    rod(hull,gold,[-1.218,.44,o],[1.134,.44,o],.025);\n    for(let j=0;j<21;j++)orb(hull,light,-1.115+j*.109,.485,o,.0156);\n    // Filigree curls and embossed medallions on both sides.\n    for(let [x,y,r] of [[-.83,.898,.233],[.998,.793,.129],[.087,.674,.103]]){\n      const face=group(hull,x,y,.655*side);face.rotation.y=side<0?pi:0;\n      orb(face,velvet,0,0,0,r,r,.021);\n      hoop(face,gold,0,0,.009,r,.017);hoop(face,light,0,0,.017,r*.795,.0068);\n      star(face,gold,0,0,.026,r*.749,8,.417);orb(face,light,0,0,.036,r*.206,r*.206,.021)\n    }\n    for(let [x,y,s,k] of [[-.32,.721,1,.97],[.535,.66,-1,.76],[-.834,1.169,-1,.473]]){\n      let curl=[[.25,-.083],[.129,-.03],[.016,.057],[-.101,.075],[-.194,.012],[-.17,-.08],[-.079,-.091],[-.066,-.03]];\n      line(hull,gold,curl.map(([a,b])=>[x+s*a*k,y+b*k,o]),.017,18);\n      line(hull,light,[[x-.192*k,y-.073*k,o],[x-.068*k,y-.111*k,o],[x+.103*k,y-.06*k,o],[x+.185*k,y+.045*k,o]],.009)\n    }\n    orb(hull,gold,-1.419,1.241,.616*side,.066);\n    orb(hull,gold,1.372,.988,.616*side,.062)\n  }\n  line(hull,gold,[[1.359,.972,-.612],[1.237,1.049,-.34],[1.259,1.168,0],[1.237,1.049,.34],[1.359,.972,.612]],.041);\n  line(hull,gold,[[-1.413,1.233,-.621],[-1.198,1.25,0],[-1.413,1.233,.621]],.038);\n  star(hull,light,1.269,1.118,0,.149,8,.406).rotation.y=pi/2;\n  orb(hull,velvet,-.259,.774,0,.48,.206,.568);\n  orb(hull,oxblood,-.607,1.121,0,.145,.439,.51).rotation.z=.19;\n  // Sack with a gathered collar and ribboned parcels at the stern.\n  orb(hull,velvet,-.985,1.181,-.144,.399,.437,.405);\n  orb(hull,red,-1.048,1.515,-.158,.187,.171,.16);\n  for(let j=0;j<7;j++){\n    let a=tau*j/7;\n    lock(hull,j%2?red:berry,[-1.031,1.565,-.167],[-1.044+.117*cos(a),1.747,-.167+.105*sin(a)],\n      [-1.04+.242*cos(a),1.712,-.161+.142*sin(a)],.074)\n  }\n  hoop(hull,gold,-1.039,1.58,-.157,.151,.021).rotation.x=pi/2;\n  for(let [x,y,z,w,h,d,c,r] of [[-1.026,1.386,.341,.447,.444,.345,green,.119],[-.868,1.689,.341,.299,.248,.251,berry,-.122],[-.789,1.521,-.393,.285,.318,.24,blue,.223]]){\n    const gift=group(hull,x,y,z);gift.rotation.z=r;\n    box(gift,c,0,0,0,w,h,d);box(gift,c,0,h*.406,0,w+.022,h*.215,d+.022);\n    box(gift,gold,0,.009,0,w*.166,h+.017,d+.028);box(gift,gold,0,.009,0,w+.031,h+.017,d*.19);\n    for(let j of [-1,1]){\n      const bow=hoop(gift,light,j*w*.132,h*.583,0,.059,.0124,12);bow.scale.set(1,.487,1);bow.rotation.z=j*.41\n    }\n  }\n  // Seated Father Frost. Local +Z points towards the viewer over the side rail.\n  const coat=part(coach,-.247,.945,.012),face=part(coat,0,.892,.053),\n        wave=part(coat,-.475,.756,.129);\n  const skin=0xe6a075,rose=0xe78064,warm=0xefd0a0,frost=0xdedce0;\n  coat.rotation.y=.773;\n  for(let k of [-1,1]){\n    let z=k*.199;\n    rod(hull,velvet,[-.212,1.025,z],[.386,.975,z],.191,.157);\n    rod(hull,black,[.386,.966,z],[.502,.698,z],.127,.106);\n    orb(hull,leather,.61,.695,z,.234,.107,.116);\n    rod(hull,fur,[.389,.917,z],[.417,.842,z],.138,.134)\n  }\n  loft(coat,red,[[0,-.073,0,.464,.387],[0,.071,.058,.489,.384],[0,.222,.036,.418,.334],\n    [0,.383,.017,.344,.298],[0,.537,.002,.369,.251],[0,.643,0,.321,.196],[0,.709,0,.212,.149]],'y',24);\n  // Coat skirts and embroidered hem, silk sash, gold clasp.\n  loft(hull,red,[[-.134,1.034,0,.148,.366],[.094,1.048,0,.171,.39],[.343,1.033,0,.162,.369],[.514,1.001,0,.128,.31],[.576,.985,0,.09,.241]],'x',18);\n  line(hull,fur,[[.436,.974,-.316],[.515,1.094,-.232],[.548,1.108,0],[.515,1.094,.232],[.436,.974,.316]],.058);\n  line(coat,fur,[[0,.039,.434],[0,.167,.401],[0,.348,.331],[0,.488,.275],[0,.616,.188]],.049);\n  for(let j of [-1,1])line(coat,gold,[[j*.083,.032,.437],[j*.082,.22,.372],[j*.076,.426,.29],[j*.072,.583,.21]],.011);\n  loft(coat,oxblood,[[0,.23,.034,.427,.333],[0,.33,.022,.388,.322]],'y',24);\n  box(coat,gold,0,.278,.405,.157,.109,.032);box(coat,velvet,0,.278,.423,.115,.073,.014);\n  star(coat,gold,0,.278,.432,.041,6);\n  for(let k=0;k<12;k++){\n    let a=(k+.5)*tau/12;\n    star(coat,light,.382*sin(a),.44,.015+.29*cos(a),.052,6,.29).rotation.y=a\n  }\n  for(let j=0;j<20;j++){\n    const a=tau*j/20;\n    orb(coat,j%4?fur:cream,.308*sin(a),.659-.058*cos(a),.193*cos(a),.084,.089,.092)\n  }\n  // Mitten with a broad cuff. Wave at the camera from the near side.\n  rod(coat,red,[-.242,.587,.005],[-.486,.758,.124],.151,.119,14);\n  orb(coat,red,-.473,.755,.127,.121);\n  rod(wave,berry,[0,0,0],[0,.314,0],.115,.088,12);\n  for(let j=0;j<9;j++){\n    let a=j*tau/9;orb(wave,fur,.076*sin(a),.279,.078*cos(a),.046,.055,.047)\n  }\n  orb(wave,red,0,.435,0,.104,.143,.081);\n  orb(wave,berry,.092,.402,.032,.047,.083,.051).rotation.z=-.57;\n  star(wave,light,.004,.444,.081,.059,6,.33);\n  rod(coat,red,[.256,.588,0],[.414,.435,.169],.147,.13,12);\n  orb(coat,red,.417,.44,.173,.129);\n  rod(coat,red,[.422,.438,.191],[.577,.462,.331],.112,.095,12);\n  rod(coat,fur,[.521,.446,.291],[.598,.468,.36],.125,.121,14);\n  orb(coat,berry,.645,.485,.391,.114,.088,.091);orb(coat,red,.638,.545,.348,.064,.06,.052);\n  const grip=part(coat,.735,.488,.378);\n  // Rosy cheeks, thick brows, a smiling mouth, and many curled strands of beard.\n  orb(face,skin,0,-.006,.002,.218,.224,.198);\n  orb(face,cream,0,-.024,-.081,.233,.226,.183);\n  orb(face,fur,0,-.182,.079,.239,.23,.161);\n  for(let side of [-1,1]){\n    orb(face,skin,side*.205,-.015,.022,.037,.063,.071);\n    for(let i=0;i<5;i++){\n      let d=i*.042;\n      lock(face,i%2?fur:frost,[side*.171,.077-d,-.038],[side*.282,-.036-d,.033],\n               [side*.242,-.126-d,.11],.069)\n    }\n    orb(face,rose,side*.118,-.043,.156,.064,.057,.044);\n    orb(face,warm,side*.079,.021,.173,.06,.048,.03);\n    orb(face,0x44332f,side*.081,.018,.197,.024,.027,.014);\n    orb(face,0x151527,side*.08,.018,.206,.014,.017,.01);\n    orb(face,fur,side*.076,.027,.217,.0066);\n    lock(face,fur,[side*.027,.082,.201],[side*.081,.104,.229],[side*.159,.049,.156],.025);\n    line(face,0x9b443c,[[side*.116,.004,.187],[side*.141,.002,.173],[side*.162,.011,.143]],.0033)\n  }\n  orb(face,oxblood,0,-.128,.237,.058,.031,.023);\n  orb(face,rose,0,-.139,.253,.039,.014,.009);\n  for(let k=-6;k<=6;k++){\n    let x=k*.031,t=Math.abs(k/6);\n    lock(face,darkHair(k),[x,-.149,.187-.048*t],[x*1.21,-.292,.316-.058*t],\n        [x*.88+.045,-.506+.169*t+.036*rnd(),.324-.156*t],.049,7)\n  }\n  function darkHair(k){return k%3?fur:0xe9e6d9}\n  for(let j of [-1,1]){\n    lock(face,fur,[j*.011,-.069,.224],[j*.092,-.069,.279],[j*.185,-.049,.174],.043);\n    lock(face,cream,[j*.018,-.077,.234],[j*.087,-.111,.271],[j*.154,-.072,.207],.026)\n  }\n  orb(face,rose,0,-.033,.217,.055,.048,.054);orb(face,skin,-.008,-.022,.263,.013,.008,.006);\n  // Russian fur-brimmed cap with an eight-pointed gold ornament.\n  loft(face,red,[[0,.113,-.012,.253,.227],[0,.167,-.018,.23,.21],[0,.246,-.029,.204,.188],\n    [0,.299,-.046,.148,.137],[0,.326,-.057,.069,.061],[0,.331,-.058,.01,.01]],'y',20);\n  for(let j=0;j<21;j++){\n    let a=tau*j/21;orb(face,j%5?fur:cream,.236*sin(a),.13-.011*cos(a),.211*cos(a)-.009,.057,.058,.053)\n  }\n  for(let j of [-1,1])line(face,gold,[[j*.146,.159,.161],[j*.125,.235,.133],[j*.066,.307,.056],[0,.331,-.06]],.008);\n  star(face,light,0,.222,.183,.059,8,.456).rotation.x=-.343;\n  orb(face,fur,0,.333,-.056,.048);\n  animated.push(t=>{\n    coat.rotation.y=.799+.084*sin(1.47*t);\n    coat.rotation.z=.034*sin(3.21*t);\n    face.rotation.set(.052+.079*sin(3.13*t),-.422+.187*sin(1.58*t),.064*sin(2.93*t));\n    wave.rotation.set(.065+.128*cos(5.43*t),-.31+.09*cos(2.8*t),.144+.515*sin(5.43*t));\n    coach.position.y=.033+.008*sin(t*4.52);\n    coach.rotation.z=.008*sin(t*3.65);\n    coach.rotation.x=.014*sin(t*3.03)\n  });\n  // A Russian troika. The shaft horse leads; the two outrunners fan out.\n  const bits=[],traces=[];\n  function horse(side,x,z,phase){\n    const white=side===0,near=side===1,body=part(root,x,0,z),neck=part(body,.454,1.341,0),\n          mane=part(neck,.218,.441,0),tail=part(body,-.847,1.382,0);\n    const coat=white?0xfff9eb:near?0xc57942:0x9caabe,\n          shadow=white?0xd4cdc4:near?0x864221:0x707e9b,\n          hair=white?0xe0d5c2:near?0x472836:0x303047,\n          tip=white?0xfff9f0:near?0x7b3932:0x575778,\n          sock=white?0xede8e4:0xffe6c6,\n          nose=white?0xbba9a4:near?0x6a3830:0x5b5a72;\n    body.name=white?'Leader':near?'Near horse':'Far horse';\n    body.rotation.y=-side*.182;\n    const profile=[[-.946,1.253,.038,.06],[-.91,1.267,.151,.172],[-.807,1.262,.232,.251],\n      [-.657,1.233,.312,.31],[-.501,1.213,.311,.319],[-.32,1.201,.306,.284],\n      [-.125,1.176,.321,.297],[.079,1.174,.34,.316],[.292,1.193,.361,.336],\n      [.466,1.242,.352,.308],[.659,1.254,.306,.261],[.751,1.289,.227,.2],[.789,1.31,.102,.089]];\n    loft(body,coat,profile.map(([x,y,a,b])=>[x,y,0,a,b]),'x',20);\n    for(let d of [-1,1]){\n      orb(body,coat,-.63,1.199,d*.181,.252,.324,.156).rotation.z=.22;\n      orb(body,coat,.474,1.222,d*.162,.219,.31,.16).rotation.z=-.42\n    }\n    // Saddle pad and girths are wrapped around the actual barrel cross section.\n    function strap(i,width,color,arc=1.65){\n      const [x,y,a,b]=profile[i],pts=[];\n      for(let j=0;j<=16;j++){\n        const angle=(j/8-1)*arc;\n        pts.push([x,y+(a+.006)*cos(angle),(b+.008)*sin(angle)])\n      }\n      line(body,color,pts,width,20,7)\n    }\n    strap(6,.03,leather,pi);strap(7,.027,gold,pi);\n    const saddle=new T.BufferGeometry(),verts=[],ind=[];\n    for(let i=0;i<5;i++){\n      const x=-.357+i*.118;\n      for(let j=0;j<=22;j++){\n        const a=(j/11-1)*1.71;\n        verts.push(x,1.197+(.357+.012*sin(i*pi/4))*cos(a),(.348+.008*sin(i*pi/4))*sin(a));\n        const l=i*23+j;\n        if(j<22&&i<4)ind.push(l,l+1,l+23,l+1,l+24,l+23)\n      }\n    }\n    saddle.setAttribute('position',new T.Float32BufferAttribute(verts,3));saddle.setIndex(ind);saddle.computeVertexNormals();geo(body,velvet,saddle);\n    for(let i of [0,1,2,3,4]){\n      const points=[];\n      for(let j=0;j<=22;j++){\n        let ix=3*(i*23+j);points.push(verts.slice(ix,ix+3))\n      }\n      line(body,i===2?berry:gold,points,i===2?.046:i===1||i===3?.009:.016,22)\n    }\n    for(let d of [-1,1]){\n      let h=group(body,-.118,1.276,d*.365);h.rotation.y=d<0?pi:0;\n      orb(h,red,0,0,0,.259,.157,.034);\n      line(h,gold,[[-.247,-.016,0],[-.156,-.113,.016],[0,-.179,.029],[.167,-.109,.021],[.255,-.02,0]],.016);\n      star(h,light,0,-.011,.041,.095,8,.417);\n      for(let i=-1;i<=1;i++)bell(h,i*.135,-.195+.068*Math.abs(i),.03,.328);\n      line(body,leather,[[.543,1.256,d*.339],[.143,1.225,d*.376],[-.371,1.246,d*.362],[-.654,1.278,d*.357],[-.869,1.29,d*.217]],.023);\n      hoop(body,gold,.521,1.262,d*.347,.059,.014,14);\n      line(body,red,[[.538,1.265,d*.344],[.624,1.372,d*.294],[.685,1.454,d*.213]],.026);\n      for(let i=0;i<5;i++)orb(body,gold,-.633+.058*i,1.274-.007*i,d*.377,.022)\n    }\n    line(body,leather,[[-.84,1.29,-.218],[-.947,1.277,0],[-.84,1.29,.218]],.024);\n    if(side)traces.push({anchor:part(body,.521,1.261,side*.353),side});\n    // Flowing tail and mane, swaying at their roots independently of the stride.\n    for(let j=0;j<12;j++){\n      const a=j*tau/12,q=.117*sin(a),d=.105*cos(a);\n      lock(tail,j%3?hair:tip,[.019,.051*sin(a),.04*cos(a)],\n           [-.335,.148+q,d],[-.683-.181*rnd(),-.119-.29*rnd()+q*.68,d*1.38],.061,7);\n      if(j%2)lock(tail,tip,[0,q*.61,d*.41],[-.38,.123+q,d*1.24],\n            [-.667-rnd()*.211,-.108+q,d*1.49],.029)\n    }\n    loft(neck,coat,[[0,-.242,0,.228,.226],[.041,-.05,0,.31,.277],[.122,.158,0,.289,.241],\n      [.204,.358,0,.251,.201],[.304,.549,0,.203,.157],[.412,.708,0,.157,.119],[.477,.774,0,.12,.105]],'y',18);\n    for(let i=0;i<10;i++){\n      const a=i/9,d=(rnd()-.5)*.11;\n      lock(mane,i%2?hair:tip,[.134-.345*a,.289-.526*a,d*.4],[-.12-.43*a,.464-.65*a,d*1.7],\n             [-.32-.482*a,.171-.461*a-.09*rnd(),d*2.7],.07-a*.019,7);\n      for(let s of [-1,1])lock(mane,(i+1)%3?hair:tip,[.11-.35*a,.277-.51*a,s*.072],[-.125-.31*a,.34-.52*a,s*(.114+.121*a)],\n            [-.208-.384*a,.091-.531*a-.067*rnd(),s*(.138+.106*a)],.041,5)\n    }\n    // Face with jaw muscles, bridge, muzzle, ears and a small blaze.\n    const skull=group(neck,.427,.671,0);\n    skull.rotation.z=-.692;\n    loft(skull,coat,[[-.134,0,0,.055,.065],[-.081,-.022,0,.123,.127],[.012,-.018,0,.169,.145],\n      [.141,-.002,0,.147,.129],[.239,.008,0,.116,.093],[.385,.004,0,.096,.083],\n      [.453,-.009,0,.089,.092],[.485,-.014,0,.062,.074]],'x',16);\n    orb(skull,nose,.463,-.007,0,.093,.092,.103);\n    orb(skull,nose,.44,-.056,0,.091,.064,.094);\n    orb(skull,white?0xffffff:fur,.238,.116,0,.197,.014,.028).rotation.z=-.21;\n    for(let d of [-1,1]){\n      orb(skull,coat,.032,-.059,d*.069,.123,.119,.087);\n      orb(skull,shadow,.134,.042,d*.112,.063,.049,.015);\n      orb(skull,black,.158,.044,d*.124,.029,.026,.014);\n      orb(skull,fur,.17,.056,d*.14,.007);\n      orb(skull,black,.487,.034,d*.089,.036,.021,.012).rotation.z=.46;\n      line(skull,black,[[.373,-.062,d*.089],[.472,-.055,d*.095],[.532,-.044,d*.062]],.006);\n      lock(skull,coat,[-.021,.095,d*.077],[-.053,.221,d*.109],[-.09,.284,d*.136],.053);\n      lock(skull,nose,[-.002,.145,d*.105],[-.045,.216,d*.136],[-.078,.275,d*.14],.022);\n      // Bridle, cheek pieces, bit and brass fittings.\n      line(skull,red,[[-.014,.133,d*.089],[.011,.036,d*.152],[.049,-.077,d*.161],[.113,-.137,d*.101]],.019);\n      line(skull,leather,[[.011,.031,d*.155],[.164,-.021,d*.139],[.387,-.047,d*.105]],.015);\n      for(let j=0;j<4;j++)orb(skull,gold,.058+.079*j,.01-.016*j,d*(.161-.015*j),.015);\n      hoop(skull,gold,.384,-.052,d*.114,.041,.009,12);\n      orb(skull,gold,.013,.046,d*.17,.031)\n    }\n    line(skull,red,[[.369,-.052,-.103],[.342,.054,-.092],[.339,.115,0],[.342,.054,.092],[.369,-.052,.103]],.019);\n    line(skull,light,[[.35,.025,-.103],[.335,.112,0],[.35,.025,.103]],.008);\n    for(let i=0;i<5;i++)lock(skull,i%2?tip:hair,[-.041,.121,(i-2)*.021],[.041,.245,(i-2)*.027],[.199-rnd()*.056,.139,(i-2)*.035],.031);\n    bits.push({side,anchor:part(skull,.387,-.054,(side||1)*.142)});\n    // The stuffed collar carries the chest straps and the sleigh bells.\n    const collar=group(neck,.163,.241,0);\n    collar.rotation.z=-.371;\n    for(let [y,w,c] of [[-.051,.023,gold],[0,.055,red],[.051,.023,light]]){\n      const h=hoop(collar,c,0,y,0,.309,w,24);h.rotation.x=pi/2;h.scale.y=.849\n    }\n    for(let j=0;j<9;j++){\n      let a=-1.62+j*.405;orb(collar,gold,.342*cos(a),0,.295*sin(a),.034);\n      if(j%2===0)bell(collar,.352*cos(a),-.075,.311*sin(a),.57)\n    }\n    for(let d of [-1,1]){\n      const brooch=group(collar,0,.008,d*.31);brooch.rotation.y=d<0?pi:0;\n      orb(brooch,brass,0,0,0,.081,.081,.027);\n      star(brooch,light,0,0,.028,.066,6,.388)\n    }\n    // Each cannon swings from a real knee or hock. Hind legs pass outside the forelegs.\n    const limbs=[];\n    for(let end of [-1,1])for(let sign of [-1,1]){\n      let front=end===1,lx=front?.493:-.594,ly=front?1.208:1.324,lz=(front?.179:.241)*sign,\n          upper=part(body,lx,ly,lz),lower=part(upper,front?.027:-.117,front?-.615:-.756,(front?-.063:.071)*sign);\n      limbs.push({upper,lower,front,sign});\n      if(front){\n        loft(upper,coat,[[.027,-.635,-sign*.063,.056,.055],[.014,-.531,-sign*.046,.073,.064],\n          [-.013,-.367,-sign*.027,.098,.091],[-.073,-.207,-sign*.017,.126,.112],\n          [-.032,-.057,0,.157,.14],[.007,.102,0,.109,.106],[.013,.16,0,.047,.063]],'y',12);\n      }else{\n        loft(upper,coat,[[-.117,-.768,sign*.071,.058,.056],[-.102,-.653,sign*.051,.082,.068],\n          [-.02,-.511,sign*.033,.109,.082],[.076,-.407,sign*.027,.152,.113],\n          [.049,-.302,sign*.008,.193,.137],[-.017,-.114,0,.221,.135],\n          [-.016,.031,0,.194,.113],[.021,.139,0,.098,.048]],'y',14);\n      }\n      let L=front?.584:.556;\n      orb(lower,coat,0,0,0,.08,.08,.066);\n      rod(lower,coat,[0,.004,0],[.003,-L+.195,0],.06,.044,10);\n      rod(lower,sock,[0,-.213,0],[.017,-L+.111,0],.053,.055,10);\n      orb(lower,sock,.011,-L+.17,0,.07,.07,.062);\n      rod(lower,red,[.008,-L+.224,0],[.01,-L+.183,0],.065,.065,10);\n      rod(lower,gold,[.009,-L+.19,0],[.009,-L+.18,0],.068,.068,10);\n      rod(lower,sock,[.016,-L+.152,0],[.051,-L+.078,0],.055,.061,10);\n      rod(lower,black,[.063,-L+.021,0],[.044,-L+.108,0],.087,.064,10);\n      rod(lower,brass,[.066,-L+.014,0],[.065,-L+.03,0],.089,.088,10);\n    }\n    if(white){\n      const arch=group(body,.409,0,0);\n      let archPath=[[0,1.069,-.494],[0,1.794,-.466],[0,2.184,-.364],[0,2.357,-.188],[0,2.404,0],\n        [0,2.357,.188],[0,2.184,.364],[0,1.794,.466],[0,1.069,.494]];\n      line(arch,gold,archPath,.047,28,9);\n      line(arch,red,archPath.map(([x,y,z])=>[x-.021,y+.028,z]),.021,28);\n      for(let j of [-1,0,1]){\n        const trim=group(arch,0,2.328-.079*Math.abs(j),j*.202);\n        bell(trim,0,0,0,j?1.01:1.31)\n      }\n      for(let d of [-1,1]){\n        orb(arch,gold,0,1.076,d*.494,.069);\n        line(arch,leather,[[0,1.229,d*.497],[.052,1.242,d*.427],[.106,1.263,d*.344]],.027)\n      }\n      orb(arch,light,0,2.445,0,.063);\n      star(arch,gold,0,2.528,0,.131,8,.43)\n    }\n    animated.push(t=>{\n      const a=phase+t*7.54,s=sin(a),c=cos(a);\n      body.position.y=.068+.048*cos(2*a+.42)+.026*s;\n      body.rotation.z=.047*sin(a-.71);\n      body.rotation.x=.021*cos(a+.83);\n      neck.rotation.z=.057*cos(a-.41)-.014;\n      neck.rotation.y=-side*.147+.051*cos(a*.5);\n      skull.rotation.z=-.706+.062*cos(a+.91);\n      tail.rotation.z=.157*sin(a-.2)-.119;\n      tail.rotation.y=.105*sin(.5*a)+.055*side;\n      mane.rotation.z=.098*sin(a-.4);\n      mane.rotation.x=.15*cos(a*.53);\n      for(let {upper,lower,front,sign} of limbs){\n        const ph=a+(front?0:pi-.34)+sign*(front?.532:.574),f=cos(ph),recovery=max(0,-sin(ph));\n        upper.rotation.z=front?.19+.764*f:-.017+.675*f;\n        lower.rotation.z=front?-.024-1.719*recovery**1.44:.12+1.013*recovery**1.46;\n        upper.rotation.x=sign*(front?.014:-.021)*sin(ph);\n      }\n    });\n    return body\n  }\n  horse(-1,3.109,-1.34,2.39);\n  horse(0,4.323,0,.713);\n  horse(1,3.277,1.36,-.253);\n  // Bent shafts between the runners and the centre collar; two traces lead\n  // to the outrunners. Reins follow both the mitten and each moving bit.\n  for(let d of [-1,1]){\n    const rail=[[.726,.398,.614*d],[1.139,.62,.637*d],[1.842,.817,.563*d],\n          [3.292,1.072,.517*d],[4.764,1.258,.495*d]];\n    line(hull,brass,rail,.035,16,8);\n    line(hull,light,rail.map(([x,y,z])=>[x,y+.023,z+d*.011]),.012,16);\n    const trace=traces.find(q=>q.side===d);trace.base=part(hull,.781,.64,d*.676);\n    hoop(hull,gold,.781,.64,.676*d,.056,.014,12);\n    orb(hull,bronze,.781,.64,.664*d,.041);\n    orb(hull,gold,1.139,.62,.637*d,.066)\n  }\n  for(let part of pending)bake(part);\n  const cords=new T.MeshStandardMaterial({color:0xb33e28,roughness:.5,metalness:.18});\n  const cable=new T.MeshStandardMaterial({color:0xffbb4a,roughness:.43,metalness:.26});\n  const ropes=[];\n  const hide=new T.MeshStandardMaterial({color:0x62371f,roughness:.61});\n  function rope(anchor,side,base=null){\n    const n=24,m=5,idx=[],geo=new T.BufferGeometry(),a=new V(),b=new V(),axis=new V(),normal=new V(),bin=new V(),\n          path=new V(),vertex=new V(),position=new T.BufferAttribute(new Float32Array((n+1)*m*3),3),\n          norms=new T.BufferAttribute(new Float32Array((n+1)*m*3),3);\n    for(let i=0;i<n;i++)for(let j=0;j<m;j++){\n      const k=i*m+j,h=i*m+(j+1)%m;idx.push(k,h,k+m,h,h+m,k+m)\n    }\n    geo.setIndex(idx);geo.setAttribute('position',position);geo.setAttribute('normal',norms);\n    const rope=put(root,new T.Mesh(geo,base?hide:side?cable:cords));rope.frustumCulled=false;\n    const gather=(node,q)=>{q.set(0,0,0);while(node!==root){node.updateMatrix();q.applyMatrix4(node.matrix);node=node.parent}};\n    ropes.push(t=>{\n      gather(base||grip,a);gather(anchor,b);\n      const dip=base?.035:.103+.035*cos(t*5+side),bend=base?.476:side?.82:.728;\n      for(let i=0;i<=n;i++){\n        const f=i/n,s=sin(pi*f),k=cos(pi*f);\n        path.lerpVectors(a,b,f);path.y-=dip*s;path.z+=bend*s*(side||1);\n        axis.subVectors(b,a);axis.y-=dip*pi*k;axis.z+=bend*pi*k*(side||1);axis.normalize();\n        normal.set(0,1,0).cross(axis).normalize();bin.crossVectors(axis,normal);\n        for(let j=0;j<m;j++){\n          let h=j*tau/m;\n          vertex.copy(normal).multiplyScalar(cos(h)).addScaledVector(bin,sin(h));\n          norms.setXYZ(i*m+j,vertex.x,vertex.y,vertex.z);\n          vertex.multiplyScalar(base?.024:.012).add(path);\n          position.setXYZ(i*m+j,vertex.x,vertex.y,vertex.z)\n        }\n      }\n      position.needsUpdate=norms.needsUpdate=true\n    })\n  }\n  for(let {side,anchor} of bits)rope(anchor,side);\n  for(let {side,anchor,base} of traces)rope(anchor,side,base);\n  function tick(t){\n    for(let f of animated)f(t);\n    for(let f of ropes)f(t)\n  }\n  tick(0);\n  return {root,tick}\n}\n\n;\n// The same snow-covered house and lanterns as on the clearing. Render the\n// travelling shots in a different scene so the apartment stays in memory.\nfunction makeFlight16(){\nfunction glade12(parent){\n const root=group(parent), mobile=typeof compact!=='undefined'&&compact\n const pi=Math.PI,tau=2*pi,{sin,cos,exp,abs,sqrt,max,min}=Math\n let seed=120502\n const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)\n const sat=a=>max(0,min(1,a)),smooth=a=>sat(a)**2*(3-2*sat(a))\n const time={value:0},unit=new T.Color(),solid=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})\n const skyGeo=new T.SphereGeometry(37,44,22)\n const sky=mesh(root,skyGeo,new T.ShaderMaterial({\n  uniforms:{clock:time,moon16:{value:new V()}},side:T.BackSide,depthWrite:false,\n  vertexShader:`\n   varying vec3 starDir;\n   void main(){\n    starDir=position;\n    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);\n   }`,\n  fragmentShader:`\n   varying vec3 starDir;\n   uniform float clock;\n   uniform vec3 moon16;\n   float veil(float h,float u,float t){\n    float phase=u*2.7+.8*sin(1.7*u+t)+t;\n    float f=.5+.5*sin(u*13.+2.*sin(phase)+t);\n    float comb=.77+.13*sin(42.*u+3.*f+t)+.1*sin(92.*u+6.*f-t);\n    float y=h-.39-.082*sin(phase)-.019*sin(8.*u+t);\n    return exp(-abs(y)*(y<0.?32.:6.+3.*f))*comb*(.65+.35*f);\n   }\n   void main(){\n    vec3 dir=normalize(starDir);\n    float h=max(dir.y,0.);\n    float t=.101*clock;\n    float u=dir.x+dir.z*.34;\n    vec3 ink=mix(vec3(.43,.58,.77),vec3(.041,.114,.27),smoothstep(.0,.44,h));\n    ink=mix(ink,vec3(.017,.041,.14),smoothstep(.39,.91,h));\n    float glow=veil(h,u,t),vio=veil(h-.14,u+.37,-t*.54);\n    ink+=glow*mix(vec3(.051,.68,.44),vec3(.08,.38,.54),smoothstep(.33,.56,h));\n    ink+=vio*vec3(.32,.13,.43);\n    vec3 m=moon16;\n    float d=distance(dir,m);\n    ink+=vec3(.59,.68,.75)*exp(-d*10.)+vec3(.28,.29,.29)*exp(-abs(d-.054)*54.);\n    vec3 silver=vec3(1.,.983,.85)-.045*smoothstep(-.4,.84,sin(dir.x*135.)+cos(dir.y*204.));\n    ink=mix(ink,silver,1.-smoothstep(.051,.053,d));\n    gl_FragColor=vec4(pow(clamp(ink,0.,1.),vec3(2.2)),1.);\n    #include <colorspace_fragment>\n   }`\n }),0,2.69,0)\n sky.renderOrder=-60\n const rgb=(hex,mul=1)=>{unit.setHex(hex);return [unit.r*mul,unit.g*mul,unit.b*mul]}\n const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]\n const scale=(a,k)=>[a[0]*k,a[1]*k,a[2]*k]\n const f32=(a,n)=>new T.Float32BufferAttribute(a,n)\n const points=[],colors=[],faces=[]\n function tri(a,b,c,shade){\n  let i=points.length/3\n  points.push(...a,...b,...c);colors.push(...shade,...shade,...shade);faces.push(i,i+1,i+2)\n }\n function quad(a,b,c,d,shade,top=shade){\n  let i=points.length/3\n  points.push(...a,...b,...c,...d);colors.push(...shade,...shade,...top,...top);faces.push(i,i+1,i+2,i,i+2,i+3)\n }\n function cube(x,y,z,w,h,d,col){\n  const a=x-w/2,b=x+w/2,l=y-h/2,u=y+h/2,p=z+d/2,q=z-d/2\n  const A=[a,l,p],B=[b,l,p],C=[b,u,p],D=[a,u,p],E=[a,l,q],F=[b,l,q],G=[b,u,q],H=[a,u,q]\n  quad(A,B,C,D,col);quad(E,F,G,H,scale(col,.52));quad(E,A,D,H,scale(col,.91));quad(B,F,G,C,scale(col,.53))\n  quad(D,C,G,H,scale(col,1.27));quad(A,B,F,E,scale(col,.46))\n }\n function taper(x,y,z,r,b,h,col,n=8){\n  for(let i=0;i<n;i++){\n   let t=(i+.5)*tau/n,t1=t+tau/n\n   let c=scale(col,.78+.23*cos(t+1.6)+.15*sin(t))\n   let A=[x+r*cos(t),y,z+r*sin(t)],B=[x+r*cos(t1),y,z+r*sin(t1)]\n   let C=[x+b*cos(t1),y+h,z+b*sin(t1)],D=[x+b*cos(t),y+h,z+b*sin(t)]\n   quad(A,B,C,D,c,scale(c,1.12));if(b)tri([x,y+h,z],C,D,col)\n  }\n }\n const gleams=[],halos=[],flareData=[],flareIndex=[]\n function halo(x,y,z,size,color,mode=0){\n  let i=gleams.length/3\n  for(let a=0;a<4;a++){\n   gleams.push(x,y,z);halos.push(...color)\n   flareData.push(a===0||a===3?-1:1,a<2?-1:1,size,mode)\n  }\n  flareIndex.push(i,i+1,i+2,i,i+2,i+3)\n }\n for(let i=0;i<(mobile?540:1090);i++){\n  let a=rnd()*tau,b=.106+rnd()*1.32\n  const x=36*cos(b)*sin(a),z=36*cos(b)*cos(a),y=2.69+36*sin(b)\n  if(Math.hypot(x+9.58,y-13.75,z+32.8)<2.05)continue\n  halo(x,y,z,.063+.139*rnd()**4,rgb(i%3?0xc2e0ff:0xffe6c1,.42+rnd()*.58),1)\n }\n // Layers of distant alpine ridges read through the night mist.\n for(let row=0;row<2;row++){\n  let count=112,R=30-row*4,sil=[]\n  for(let j=0;j<count;j++){\n   let a=j*tau/count,m=6.9-row*1.95+1.3*sin(9*a)+1.2*sin(17*a)+1.5*rnd()\n   sil.push([R*sin(a),m,R*cos(a)])\n  }\n  for(let j=0;j<count;j++){\n   let a=sil[j],b=sil[(j+1)%count],p=[a[0],-.15,a[2]],q=[b[0],-.15,b[2]]\n   quad(p,q,b,a,rgb(0x50729c),rgb(row?0x38547f:0x8097bf,.84+rnd()*.14))\n   if(row===0){\n    let u=[(p[0]+q[0])*.497,min(a[1],b[1])-.7*rnd(),(p[2]+q[2])*.497]\n    tri(a,b,u,rgb(0xc0cfe4,.67+rnd()*.2))\n   }\n  }\n }\n const path=z=>(1.31*sin((z+4.5)*.51)+.46*cos(z*.8)+.55)*(1-smooth((z-3.9)/1.9))\n const drifts=[],firs=[],lamps=[\n  [-2.27,-7.59,1.05],[2.43,-7.61,1.05],[-1.42,-11.16,.83],[3.25,-11.2,.83],\n  [-5.91,-1.52,1.03],[5.91,-1.52,1.03],[-6.04,3.8,.87],[6.04,3.8,.87],[-2.8,7.69,1],[2.8,7.69,1]\n ]\n for(let i=0;i<42;i++){\n  const a=i*2.399,r=7.65+rnd()*8.8\n  drifts.push([r*cos(a),r*sin(a),.34+rnd()*1.36,.06+.31*rnd()])\n }\n function soft(d){return d>=5?0:1/(1+d*(1+.64*d+.38*d*d))-.014}\n function height(x,z){\n  const edge=smooth((max(abs(x)-4.5,abs(z)-5.65))/2.4)\n  const lane=smooth((abs(x-path(z))-.81)/1.52)\n  let y=.035*(cos(1.6*x+z)+sin(x-z*.9))+.095*sin(x*.93+z*.48)+.018*cos(z*2.45-x)\n  if(edge>0){\n   y+=.19+.23*sin(x*.5+.4*z)\n   for(let b of drifts)y+=b[2]*soft(((x-b[0])**2+(z-b[1])**2)*b[3])\n  }\n  return (y*edge+.055*sin(x*1.3+z*.65)+.028*cos(z*2-.5*x)+.091)*lane+.014*sin(z*1.5)-.055\n }\n for(let i=0;i<92;i++){\n  let a=i*2.4,r=17+rnd()*6.8\n  firs.push([r*cos(a),r*sin(a),3.7+rnd()*4.7,2])\n }\n for(let i=0;i<41;i++){\n  let a=i*2.4,r=10+rnd()*5.6,x=r*cos(a),z=r*sin(a)\n  if(z<0&&abs(x-.85)<5.8||z>0&&abs(x)<2)continue\n  firs.push([x,z,4.7+rnd()*5.3,1])\n }\n for(const v of [[-6.1,-8.6,7.25],[6.35,-8.7,9.25],[-7.68,-4.4,8.4],[7.49,-4.7,5.55],[-7.78,1.06,9.2],[7.69,1.14,8.1],[-5.2,8.92,7.62],[5.19,9.1,8.48],[-4.08,-12.14,4.66],[5.7,-12.38,4.53]])firs.push([...v,0])\n const land=new T.PlaneGeometry(50,50,mobile?112:158,mobile?112:158)\n land.rotateX(-pi/2)\n const p=land.attributes.position,landColors=[],shadows=firs.filter(f=>f[3]===0)\n for(let i=0;i<p.count;i++){\n  let x=p.getX(i),z=p.getZ(i),h=height(x,z),d=abs(x-path(z))\n  p.setY(i,h)\n  const moon=height(x-.21,z-.32)-h\n  const trail=1-smooth((d-.93+.1*sin(2*z))/.94)\n  let brightness=.81-.91*moon+.074*sin(x*.81-z*.58)+.044*rnd()\n  for(let f of shadows){\n   brightness-=.43*soft(((f[0]-x)**2+(f[1]-z)**2)*.21)\n   brightness-=.18*soft(((f[0]+1.5-x)**2+(f[1]+2-z)**2)*.33)\n  }\n  const bank=smooth((Math.hypot(x,z)-8)/14)\n  let col=mix(rgb(0x89a7cb),rgb(0xd0e6f4),.28+.58*trail)\n  col=mix(col,rgb(0x5e7aa3),bank)\n  col=scale(col,max(.28,brightness))\n  let warmth=0\n  for(const light of lamps){\n   const dst=((x-light[0])**2+(z-light[1])**2)\n   warmth+=.92*soft(dst*.25)-.51*soft(dst*7)\n  }\n  warmth+=.79*soft(((x-.87)**2+(z+13.66)**2)*.13)\n  landColors.push(...mix(col,rgb(0xffc76a),sat(warmth)))\n }\n land.setAttribute('color',f32(landColors,3))\n root.userData.height13=height;root.userData.floor12=mesh(root,land,solid)\n // Each bough is a bent, radial spray. Paint its fine needles once for all trees.\n const pine=surface(512,512),g=pine.g\n g.lineCap='round';g.lineJoin='round'\n function twig(x,y,u,v,size,color){\n  g.strokeStyle=color;g.lineWidth=size;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()\n }\n function tuft(x,y,u,v,w){\n  const dx=u-x,dy=v-y\n  twig(x,y,u,v,w*.3,'#182c43')\n  for(let i=0;i<38;i++){\n   let f=rnd(),a=x+f*dx,b=y+f*dy,s=(rnd()-.5)*w*2.7\n   twig(a,b,a+s+.13*dx,b+w*(.49+rnd())+.12*dy,1.8+3.1*rnd(),['#264964','#13344c','#1d4058','#365871'][i%4])\n  }\n }\n for(let j=0;j<20;j++){\n  const t=j/20\n  for(let d of [-1,1]){\n   let x=256+d*(36+142*sin(t*pi)**.7)+15*(rnd()-.5),y=43+355*t\n   tuft(256,0,x,y,23)\n   tuft(x,y,x+d*(7+rnd()*40),y+33+rnd()*51,14)\n  }\n }\n for(let row=8;row>=0;row--){\n  let y=40+row*47,w=39+126*sin((row+.4)*pi/9)**.6\n  for(let j=-2;j<=2;j++){\n   let x=256+j*w*.49+rnd()*22-11,yy=y+13*sin(j*1.76+row*2.2)\n   tuft(x,yy,x+j*12,yy+40,13)\n   if(rnd()<.11)continue\n   const size=19+rnd()*29\n   for(let q=0;q<7;q++){\n    let a=x+(rnd()-.5)*size*1.65,b=yy+(rnd()-.5)*size*.36\n    let rr=size*(.35+.47*rnd())\n    for(let k=0;k<3;k++){\n     g.beginPath();g.ellipse(a,b-k*rr*.22,rr*(1-k*.13),rr*(.54-k*.061),j*.13,0,tau)\n     g.fillStyle=['#486888','#8faccc','#d0e1f4'][k];g.fill()\n    }\n   }\n  }\n }\n pine.t.anisotropy=2\n const bough=[],bUV=[],bColor=[],bIndex=[]\n function vertex(pt,u,v,col){\n  bough.push(...pt);bUV.push(u,v);bColor.push(...col)\n }\n const trunk=rgb(0x302634)\n for(let [x,z,h,layer] of firs){\n  const y=height(x,z)-.23\n  if(layer===2){\n   const shade=rgb(0x365476,.84+rnd()*.41)\n   for(let j=0;j<6;j++){\n    const width=h*(.25-.033*j)/Math.hypot(x,z)\n    const dx=-width*z,dz=width*x\n    const b=y+h*(.12+j*.132)\n    let top=[x,b+h*.23,z]\n    tri([x-dx,b,z-dz],top,[x+dx,b,z+dz],shade)\n    tri([x-dx,b,z-dz],top,[x,b+h*.063,z],mix(shade,rgb(0x839fc0),.34))\n   }\n   continue\n  }\n  taper(x,y,z,h*.021,.015,h*.92,trunk,6)\n  const tiers=layer?9:13,n=layer?6:8,lean=(rnd()-.5)*.24\n  for(let j=0;j<tiers;j++){\n   const f=j/(tiers-1),yy=y+h*(.365+.64*f),R=h*(.265-.219*f)\n   const theta0=.73*j+rnd()\n   for(let k=0;k<n;k++){\n    const theta=theta0+tau*k/n+.21*rnd(),dx=cos(theta),dz=sin(theta)\n    const length=R*(.68+.46*rnd())\n    const width=length*(layer?.81:.61)\n    const drop=h*(.204-.115*f)*(.75+rnd()*.52)\n    let luminosity=(.66+.36*f)*(.78+.36*rnd())*(.87-.17*dx-.1*dz)\n    let moonLit=rgb(layer?0xa2bbdf:0xd9eaff,luminosity)\n    let warm=0\n    if(!layer){\n     for(const lamp of lamps)warm+=soft(((x+dx*length-lamp[0])**2+(z+dz*length-lamp[1])**2+(yy-drop-2.7)**2)*.24)\n     moonLit=mix(moonLit,rgb(0xffc28c),min(.68,warm*.84))\n    }\n    const start=bough.length/3,rows=layer?1:2\n    for(let q=0;q<=rows;q++){\n     const a=q/rows,radius=length*a\n     let xx=x+lean*f+dx*radius,zz=z+dz*radius\n     let level=yy-drop*(a+.18*sin(pi*a))+.018*h*sin(k*7+j)*a\n     let side=width*(.32+.68*a)\n     let tint=scale(moonLit,q===0?.34:q===1&&rows===2?1.12:.9)\n     vertex([xx-dz*side,level-.072*side,zz+dx*side],0,1-a,tint)\n     vertex([xx+dz*side,level+.072*side,zz-dx*side],1,1-a,tint)\n     if(q){let p=start+2*q;bIndex.push(p-2,p-1,p,p,p-1,p+1)}\n    }\n   }\n  }\n }\n const pineGeo=new T.BufferGeometry()\n pineGeo.setAttribute('position',f32(bough,3));pineGeo.setAttribute('uv',f32(bUV,2))\n pineGeo.setAttribute('color',f32(bColor,3));pineGeo.setIndex(bIndex)\n mesh(root,pineGeo,new T.MeshBasicMaterial({map:pine.t,alphaTest:.47,vertexColors:true,side:T.DoubleSide}))\n // Warm pools on the snow are baked into the ground above. Brass catches the same light.\n const iron=rgb(0x192138),gilt=rgb(0xc89142),snow=rgb(0xe4f0ff),lit=rgb(0xffedb5),pineDark=rgb(0x1b574f),red=rgb(0xc2352e)\n for(let [x,z,s] of lamps){\n  const y=height(x,z)-.12\n  const post=(offset,r1,r2,h,col)=>taper(x,y+offset*s,z,r1*s,r2*s,h*s,col)\n  post(-.11,.28,.235,.47,iron);post(.34,.24,.155,.14,gilt);post(.48,.155,.105,.43,iron)\n  post(.90,.124,.12,.064,gilt);post(.96,.078,.073,1.38,iron)\n  post(2.16,.119,.1,.18,gilt);post(2.34,.16,.29,.12,iron)\n  post(2.46,.296,.296,.046,gilt);post(2.514,.24,.325,.598,lit)\n  for(let j=0;j<8;j++){\n   const a=tau*(j+.5)/8\n   const b=[cos(a),sin(a)]\n   let rim=(h,r,d)=>[x+b[0]*r*s+b[1]*d*s,y+h*s,z+b[1]*r*s-b[0]*d*s]\n   quad(rim(2.49,.253,-.025),rim(2.49,.253,.025),rim(3.12,.34,.031),rim(3.12,.34,-.031),iron)\n  }\n  post(3.11,.38,.38,.06,iron);post(3.17,.392,.07,.29,iron)\n  post(3.235,.359,.067,.256,snow);post(3.46,.041,.046,.16,gilt);post(3.61,.083,0,.125,gilt)\n  halo(x,y+2.81*s,z+.022,1.58*s,rgb(0xffb33e,.7))\n  for(let k=0;k<17;k++){\n   let a=k*.71,b=y+(1.33+k*.045)*s\n   taper(x+.119*cos(a)*s,b,z+.119*sin(a)*s,.10*s,.045*s,.162*s,k%3?pineDark:rgb(0x388267),5)\n   if(k%2===0)halo(x+.209*cos(a),b+.061,z+.209*sin(a),.145,rgb(k%4?0xffbf4f:0xff6330),1)\n  }\n  for(let d of [-1,1]){\n   let f=z+.195*s,b=y+1.858*s\n   tri([x,b,f],[x+.163*d*s,b+.121*s,f],[x+.187*d*s,b-.075*s,f],red)\n   tri([x,b,f],[x+.16*d*s,b-.27*s,f],[x+.014*d*s,b-.22*s,f],red)\n  }\n }\n // Carved timber cottage, steep gables, glowing divided windows, snow on the eaves.\n const log=rgb(0x935136),cedar=rgb(0x653329),oak=rgb(0x432331),roof=rgb(0x394463)\n const trim=rgb(0xffcb76),glass=rgb(0xffb33e),sill=rgb(0xbde2ff),stone=rgb(0x52516a)\n const X=.70,Z=-13.5\n function windowpane(x,y,z,w,h){\n  cube(x,y,z,w+.31,h+.27,.14,oak)\n  cube(x,y,z+.082,w+.21,h+.17,.061,trim)\n  cube(x,y,z+.121,w+.106,h+.08,.042,cedar)\n  quad([x-w/2,y-h/2,z+.153],[x+w/2,y-h/2,z+.153],[x+w/2,y+h/2,z+.153],[x-w/2,y+h/2,z+.153],glass,lit)\n  cube(x,y,z+.177,.051,h,.07,cedar)\n  for(let d of [-1,1]){\n   cube(x,y+h*.176*d,z+.174,w,.047,.061,cedar)\n   cube(x+d*(w*.5+.114),y,z+.101,.069,h+.22,.15,gilt)\n   cube(x+d*(w*.5+.238),y,z+.03,.21,h+.12,.083,pineDark)\n  }\n  cube(x,y-h*.5-.13,z+.114,w+.56,.115,.281,log)\n  cube(x,y-h*.5-.074,z+.187,w+.54,.078,.243,snow)\n  cube(x,y+h*.5+.147,z+.135,w+.49,.122,.18,cedar)\n  cube(x,y+h*.5+.236,z+.14,w+.55,.114,.24,sill)\n  halo(x,y,z+.253,w*1.95,rgb(0xff9329,.46))\n }\n function chalet(x,z,w,d,base,eave,peak,roofOverhang){\n  let L=x-w/2,H=x+w/2,F=z+roofOverhang,B=z-d-roofOverhang\n  const body=eave-base\n  cut14(cube,x,(base+eave)/2,z-d*.5,w,body,d,cedar)\n  for(let i=0;i<Math.floor(body/.22);i++){\n   const h=base+.12+i*.22\n   cut14(cube,x,h,z+.02,w+.106,.205,.117,mix(cedar,log,.28+.37*rnd()))\n  }\n  for(let u of [L,H]){\n   cube(u,(base+eave)/2,z+.067,.149,body,.199,oak)\n   for(let j=0;j<body/.44;j++)cube(u,base+j*.44+.091,z+.147,.182,.183,.095,gilt)\n  }\n  tri([L,eave-.03,z],[H,eave-.03,z],[x,peak,z],log)\n  cube(x,eave-.095,z+.074,w+.15,.111,.14,oak)\n  for(let dir of [-1,1]){\n   const edge=x+dir*(w/2+.348),ey=eave-.186\n   const at=(u,h,depth)=>[x+(edge-x)*u,peak+(ey-peak)*u+h,depth]\n   for(let [low,high,depth,mat] of [[-.23,-.063,F+.03,oak],[-.064,.06,F+.06,trim],[.06,.248,F+.12,snow]]){\n    quad(at(0,low,depth),at(1,low,depth),at(1,high,depth),at(0,high,depth),mat)\n   }\n   quad(at(0,.224,B),at(1,.224,B),at(1,.224,F+.113),at(0,.224,F+.113),dir===1?sill:snow)\n   quad(at(0,-.214,B),at(1,-.214,B),at(1,-.214,F),at(0,-.214,F),roof)\n   quad(at(1,-.224,B),at(1,-.224,F+.11),at(1,.233,F+.11),at(1,.233,B),sill)\n   for(let j=1;j<=16;j++){\n    const u=j/16\n    let a=at(u,-.28,F+.041),h=.046+rnd()*.16\n    tri(at(u-.051,-.063,F+.068),at(u,-.063,F+.068),at(u-.025,-.119-h,F+.068),trim)\n    if(j%2)tri(at(u-.02,.088,F+.152),at(u+.003,.088,F+.152),at(u-.016,-.17-rnd()*.23,F+.152),sill)\n    if(j%2===0)halo(...a,.329,rgb(j%4?0xffba39:0xffe98a),1)\n   }\n  }\n  cube(x,peak+.178,z-d*.5,.223,.171,F-B+.21,snow)\n }\n cube(X,.42,Z-2.27,8.94,.97,4.96,stone)\n chalet(X-.94,Z,6.53,4.96,.68,3.55,5.98,.49)\n chalet(X+3.038,Z+.14,2.52,4.04,.68,4.95,6.96,.427)\n windowpane(X+3.04,2.192,Z+.23,1.14,1.68)\n windowpane(X+3.04,4.18,Z+.23,.91,.94)\n windowpane(X-2.876,2.09,Z+.1,1.39,1.56)\n windowpane(X-.923,4.415,Z+.073,.911,1.03)\n const doorX=X+.478\n for(let level=0;level<5;level++){\n  const h=.173*level,z=Z+1.81-level*.323\n  cube(doorX,h-.124,z,2.354,.356,.428,log)\n  cube(doorX,h+.074,z,2.4,.084,.459,sill)\n }\n for(let a of [-1,1]){\n  const x=doorX+a*.936\n  cube(x,1.937,Z+.92,.128,2.44,.125,log)\n  for(let y of [.879,2.86,3.061])cube(x,y,Z+.92,.207,.11,.203,trim)\n  for(let i=0;i<10;i++)halo(x+.05*cos(i*2.7),1+i*.188,Z+1.02,.148,rgb(0xffcf61),1)\n }\n cube(doorX,3.191,Z+.604,2.463,.16,1.45,oak)\n cube(doorX,3.325,Z+.609,2.54,.166,1.51,snow)\n for(let j=0;j<21;j++){\n  const x=doorX-1.153+j*.116,y=3.039-.176*sin(pi*j/20)\n  cube(x,y,Z+1.419,.172,.143,.12,j%4?pineDark:red)\n  if(j%2)halo(x,y-.052,Z+1.51,.19,lit,1)\n }\n const smokeX=X-2.55,smokeZ=Z-2.18\n cube(smokeX,5.694,smokeZ,.675,1.88,.684,cedar)\n cube(smokeX,6.624,smokeZ,.84,.241,.88,oak)\n cube(smokeX,6.798,smokeZ,.93,.144,.86,snow)\n for(let j=0;j<9;j++)halo(smokeX,6.84,smokeZ,1.28,rgb(0xcad4ff,.19),2+j/9)\n const starX=X+3.038\n taper(starX,7.09,Z-.29,.069,.023,.55,gilt,6)\n halo(starX,7.67,Z-.29,.931,rgb(0xffcd6b),1)\n // Festive strings spiral around the two firs beside the gables.\n for(const [x,z,h] of firs.slice(-2)){\n  for(let i=0;i<66;i++){\n   let f=i/66,radius=h*(.25-.195*f),a=f*22\n   let y=height(x,z)+h*(.153+.726*f)\n   halo(x+radius*sin(a),y,z+radius*cos(a),.149+.096*rnd(),rgb([0xff9936,0xffdb79,0xff4922,0xffedac][i%4]),1)\n  }\n }\n const village=new T.BufferGeometry()\n village.setAttribute('position',f32(points,3));village.setAttribute('color',f32(colors,3))\n village.setIndex(faces);mesh(root,village,solid)\n const haloGeo=new T.BufferGeometry()\n haloGeo.setAttribute('position',f32(gleams,3));haloGeo.setAttribute('tint',f32(halos,3));haloGeo.setAttribute('flare',f32(flareData,4))\n haloGeo.setIndex(flareIndex)\n const glowMat=new T.ShaderMaterial({\n  uniforms:{clock:time},transparent:true,depthWrite:false,blending:T.AdditiveBlending,\n  vertexShader:`\n   attribute vec4 flare;attribute vec3 tint;\n   varying vec2 coord;varying vec3 shade;varying float kind;\n   uniform float clock;\n   void main(){\n    vec3 p=position;\n    coord=flare.xy;kind=flare.w;\n    float size=flare.z;\n    shade=tint;\n    if(kind>1.5){\n     float f=fract(kind+.109*clock);\n     p.y+=f*2.9;\n     p.x+=f*f*2.7+.17*sin(clock+f*10.);\n     size*=.4+f*1.17;\n     shade*=.175*sin(3.14159*f);\n    }else if(kind>.5){\n     shade*=.86+.14*sin(clock*1.6+p.x*4.+p.z*6.);\n    }\n    vec4 v=modelViewMatrix*vec4(p,1.);\n    if(kind<.5)v.z+=.318;\n    v.xy+=coord*size;\n    gl_Position=projectionMatrix*v;\n   }`,\n  fragmentShader:`\n   varying vec2 coord;varying vec3 shade;varying float kind;\n   void main(){\n    float d=length(coord);\n    float intensity=pow(max(0.,1.-d),3.);\n    if(kind>.5&&kind<1.5){\n     vec2 q=abs(coord);\n     float spikes=pow(max(0.,1.-min(q.x,q.y)*17.-max(q.x,q.y)),3.);\n     intensity+=spikes+(1.-smoothstep(0.,.17,d));\n    }\n    if(kind>1.5)intensity=max(0.,1.-d*d)*max(0.,1.-d*d);\n    gl_FragColor=vec4(shade,min(1.,intensity));\n    #include <colorspace_fragment>\n   }`\n })\n const magic=mesh(root,haloGeo,glowMat);magic.renderOrder=2\n const flakes=new T.BufferGeometry(),flakesXYZ=[]\n for(let i=0;i<(mobile?1200:2450);i++)flakesXYZ.push(rnd()*30-15,rnd()*16,rnd()*31-17)\n flakes.setAttribute('position',f32(flakesXYZ,3))\n const drift=new T.Points(flakes,new T.ShaderMaterial({\n  uniforms:{clock:time,pixels:{value:1}},transparent:true,depthWrite:false,\n  vertexShader:`\n   uniform float clock,pixels;\n   varying float opacity;\n   void main(){\n    vec3 p=position;\n    float seed=fract(p.z*58.3+p.x*22.3);\n    p.y=mod(p.y-clock*(.63+.94*seed),16.)-.23;\n    p.x+=.43*sin(.72*clock+p.z*2.9)+.55*cos(.41*clock+p.y*.55);\n    p.z+=.22*cos(clock*.5+p.x);\n    vec4 v=modelViewMatrix*vec4(p,1.);\n    float d=-v.z;\n    opacity=smoothstep(.48,1.93,d)*(1.-smoothstep(10.,21.,d))*(.4+.55*seed)*smoothstep(.03,.46,p.y);\n    gl_PointSize=clamp(pixels*(.014+.037*seed)/max(.37,d),1.25,8.5);\n    gl_Position=projectionMatrix*v;\n   }`,\n  fragmentShader:`\n   varying float opacity;\n   void main(){\n    float a=length(gl_PointCoord-.5);\n    gl_FragColor=vec4(.91,.966,1.,opacity*(1.-smoothstep(.10,.51,a)));\n   }`\n }))\n drift.frustumCulled=false;drift.renderOrder=4;root.add(drift)\n drift.onBeforeRender=(renderer,scene,camera)=>{\n  drift.material.uniforms.pixels.value=renderer.domElement.height*camera.projectionMatrix.elements[5]*.5\n }\n root.userData.tick12=seconds=>{time.value=seconds}\n return root\n}\n\n// Wrap paper, wool runners and an arched northern landscape above the threshold.\nfunction cut14(cube,x,y,z,w,h,d,col){\n const near=z+d*.5\n if(Math.abs(x+.24)>.001||w<6.52||w>6.65||Math.abs(near+13.5)>.08||y-h*.5>=3.044)\n  return cube(x,y,z,w,h,d,col)\n const l=x-w*.5,r=x+w*.5,a=1.178-.673,b=1.178+.673\n cube((l+a)/2,y,z,a-l,h,d,col)\n cube((b+r)/2,y,z,r-b,h,d,col)\n const top=y+h*.5\n if(top>3.044)cube(1.178,(3.044+top)/2,z,b-a,top-3.044,d,col)\n}\nfunction makeDoor14(field){\n const {sin,cos,PI,max,min,abs,pow}=Math,tau=PI*2\n const center=new T.Vector3(1.178,1.95,-13.23),normal=new T.Vector3(0,0,1)\n const root=group(field,center.x,center.y,center.z)\n const hinge=group(root,-.619,0,0),door=group(hinge,.619,0,0),reveal=group(root)\n let seed=4149281\n const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)\n const fixed=[],moving=[],hall=[],glow=[],tmp=new T.Color()\n const vertex=(arr,x,y,z,c,k=1)=>{\n  tmp.setHex(c);arr.push(x,y,z,tmp.r*k,tmp.g*k,tmp.b*k)\n }\n function quad(arr,a,b,c,d,col,low=1,high=low){\n  vertex(arr,...a,col,low);vertex(arr,...b,col,low);vertex(arr,...c,col,high)\n  vertex(arr,...a,col,low);vertex(arr,...c,col,high);vertex(arr,...d,col,high)\n }\n function block(arr,x,y,z,w,h,d,col){\n  const l=x-w*.5,r=x+w*.5,b=y-h*.5,t=y+h*.5,f=z+d*.5,q=z-d*.5\n  const a=[l,b,f],u=[r,b,f],v=[r,t,f],s=[l,t,f],e=[l,b,q],j=[r,b,q],k=[r,t,q],n=[l,t,q]\n  quad(arr,a,u,v,s,col,.8,1.09);quad(arr,e,j,k,n,col,.52,.71)\n  quad(arr,a,s,n,e,col,.73);quad(arr,u,v,k,j,col,.51)\n  quad(arr,s,v,k,n,col,1.27);quad(arr,a,u,j,e,col,.44)\n }\n function gem(arr,x,y,z,w,h,d,col){\n  const a=[x-w,y,z],b=[x,y+h,z],c=[x+w,y,z],f=[x,y-h,z],e=[x,y,z+d]\n  for(const [u,v,k] of [[a,b,1.38],[b,c,.93],[c,f,.48],[f,a,.69]]){\n   vertex(arr,...u,col,k);vertex(arr,...v,col,k);vertex(arr,...e,col,k)\n  }\n }\n function batch(p,data,additive=false){\n  const g=new T.BufferGeometry(),pts=[],tints=[]\n  for(let i=0;i<data.length;i+=6){\n   pts.push(data[i],data[i+1],data[i+2]);tints.push(data[i+3],data[i+4],data[i+5])\n  }\n  g.setAttribute('position',new T.Float32BufferAttribute(pts,3))\n  g.setAttribute('color',new T.Float32BufferAttribute(tints,3))\n  return mesh(p,g,new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true,\n    transparent:additive,depthWrite:!additive,blending:additive?T.AdditiveBlending:T.NormalBlending}))\n }\n function decal(p,x,y,z,w,h,texture,additive=false){\n  texture.anisotropy=3\n  return mesh(p,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:texture,transparent:additive,\n   depthWrite:!additive,blending:additive?T.AdditiveBlending:T.NormalBlending}),x,y,z)\n }\n function radial(g,x,y,r,cols){\n  const grad=g.createRadialGradient(x,y,0,x,y,r)\n  for(const [t,col] of cols)grad.addColorStop(t,col)\n  g.fillStyle=grad;g.fillRect(x-r,y-r,2*r,2*r)\n }\n function line(g,x,y,a,b,w,col){\n  g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.lineWidth=w;g.strokeStyle=col;g.stroke()\n }\n function disk(g,x,y,r,fill){\n  g.fillStyle=fill;g.beginPath();g.arc(x,y,r,0,tau);g.fill()\n }\n function star(g,x,y,r,col,n=4){\n  g.beginPath()\n  for(let j=0;j<2*n;j++){\n   const a=j*PI/n,k=j%2?.278:1\n   g.lineTo(x+k*r*sin(a),y-k*r*cos(a))\n  }\n  g.closePath();g.fillStyle=col;g.fill()\n }\n const wood=0x613036,bronze=0xad662f,gold=0xf8c575,cedar=0x824035\n // The old stone foundation ends 10 cm above the top snow tread.\n block(fixed,0,-1.088,-.032,1.604,.107,.319,wood)\n block(fixed,0,-1.043,.006,1.596,.034,.287,bronze)\n block(fixed,0,-1.055,.151,1.544,.015,.009,gold)\n for(const s of [-1,1]){\n  block(fixed,s*.715,0,-.169,.151,2.218,.428,wood)\n  block(fixed,s*.7,.004,.046,.128,2.146,.053,cedar)\n  block(fixed,s*.641,.003,.073,.035,2.117,.04,bronze)\n  block(fixed,s*.656,.002,.095,.013,2.116,.007,gold)\n  block(fixed,s*.763,0,.063,.029,2.163,.041,bronze)\n  block(fixed,s*.769,0,.081,.017,2.144,.009,gold)\n  for(const y of [-.949,.969]){\n   block(fixed,s*.71,y,.071,.18,.176,.064,bronze)\n   block(fixed,s*.71,y,.102,.136,.136,.02,wood)\n   gem(fixed,s*.71,y,.115,.049,.061,.021,gold)\n  }\n  for(let j=-5;j<=5;j++)gem(fixed,s*.71,.158*j,.077,.032,j%2?.031:.053,.015,j%2?bronze:gold)\n }\n block(fixed,0,1.078,-.171,1.62,.105,.532,wood)\n block(fixed,0,1.077,.091,1.655,.076,.044,bronze)\n block(fixed,0,1.101,.113,1.672,.016,.028,gold)\n for(let j=-6;j<=6;j++)gem(fixed,j*.114,1.069,.113,.028,.025,.014,gold)\n // Recessed, amber-lit passage beyond the rotating leaf.\n const deep=-1.85\n for(const s of [-1,1]){\n  quad(hall,[s*.667,-1.03,-.01],[s*.667,1.04,-.01],[s*.667,1.04,deep],[s*.667,-1.03,deep],0xffb257,.45,1.24)\n  for(let k=1;k<=7;k++)block(hall,s*.656,0,-.25*k,.014,2.066,.018,0xf2a147)\n }\n for(const s of [-1,1]){\n  const y=s===-1?-1.029:1.034\n  quad(hall,[-.672,y,.016],[.672,y,.016],[.672,y,deep],[-.672,y,deep],s<0?0xffbe71:0xe79148,.59,1.19)\n }\n const light=surface(256,416)\n {\n  const g=light.g\n  g.fillStyle='#ffae56';g.fillRect(0,0,256,416)\n  radial(g,128,178,235,[[0,'#fffff8'],[.47,'#fff6bb'],[.81,'#ffe692'],[1,'#ffb44c10']])\n  for(let j=0;j<58;j++){\n   const x=rnd()*256,y=rnd()*416\n   disk(g,x,y,1+rnd()*14,'#fff7c43c')\n   if(j%4===0)star(g,x,y,2+rnd()*6,'#fffef1')\n  }\n }\n decal(root,0,0,deep+.003,1.349,2.083,light.t)\n // Hand-painted spruce door with leaded lights and a wreath of pine, berries and silk.\n const art=surface(640,1060)\n {\n  const g=art.g\n  const grad=g.createLinearGradient(0,0,0,1060)\n  ;['#102d2f','#236352','#1b5047','#113739'].forEach((col,j)=>grad.addColorStop(j/3,col))\n  g.fillStyle=grad;g.fillRect(0,0,640,1060)\n  for(let i=0;i<1300;i++){\n   let x=rnd()*640,y=rnd()*1110-100\n   g.strokeStyle=i%3?'#061b241c':'#d7e8d714';g.lineWidth=.6+rnd()*2.6\n   g.beginPath()\n   for(let j=0;j<27;j++)g.lineTo(x+2*sin(.041*y+j*.31)+.87*cos(j*.57),y+j*9)\n   g.stroke()\n  }\n  function frame(x,y,w,h){\n   for(const [k,a,b] of [[0,'#123131','#60866a'],[5,'#122c2a','#8e7b4e'],[9,'#89512b','#f2ca78'],[12,'#27514a','#153935'],[18,'#11282b','#589377']]){\n    line(g,x+k,y+k,x+w-k,y+k,5,a);line(g,x+k,y+k,x+k,y+h-k,5,a)\n    line(g,x+w-k,y+k,x+w-k,y+h-k,5,b);line(g,x+k,y+h-k,x+w-k,y+h-k,5,b)\n   }\n  }\n  frame(14,14,612,1032)\n  frame(61,56,518,442)\n  frame(66,581,214,394);frame(360,581,214,394)\n  for(const x of [173,467]){\n   star(g,x,780,57,'#876133',8);star(g,x,780,48,'#d9b469',8);star(g,x,780,27,'#1c413a',8)\n   for(let j=-5;j<6;j++)if(abs(j)>2)disk(g,x,780+j*27,3.8,'#ecc777')\n  }\n  g.save();g.beginPath();g.rect(84,79,472,396);g.clip()\n  g.fillStyle='#bd591d';g.fillRect(84,79,472,396)\n  radial(g,320,246,331,[[0,'#fffce2'],[.55,'#ffda82'],[.85,'#ffa33b'],[1,'#b74915']])\n  for(let i=-6;i<7;i++)for(const s of [-1,1])line(g,320+i*102,76,320+i*102+302*s,490,3,'#934b2977')\n  for(let j=0;j<48;j++)disk(g,84+rnd()*477,80+rnd()*401,2+rnd()*9,'#fffae434')\n  line(g,311,79,311,475,3,'#fef5bf');line(g,320,79,320,475,15,'#623d2d')\n  line(g,84,276,556,276,15,'#70402c');line(g,84,286,556,286,3,'#fff3bc')\n  g.restore()\n  g.save();g.translate(320,309)\n  g.lineCap='round'\n  g.beginPath();g.arc(3,10,162,0,tau);g.lineWidth=71;g.strokeStyle='#422a2570';g.stroke()\n  g.beginPath();g.arc(0,0,162,0,tau);g.lineWidth=55;g.strokeStyle='#183d32';g.stroke()\n  for(let j=0;j<134;j++){\n   const a=j*2.39,b=154+rnd()*24,dir=a+PI*.5+(j%2?1:-1)*rnd()*.91\n   const x=b*cos(a),y=b*sin(a)\n   const colors=['#142f2b','#294835','#28694b','#407453','#70916a','#adc297']\n   for(let i=0;i<29;i++){\n    let f=i/29,u=x+f*42*cos(dir),v=y+f*42*sin(dir)\n    let t=dir+(i%2?1:-1)*(.33+rnd()*.71),r=9+rnd()*13\n    line(g,u,v,u+cos(t)*r,v+sin(t)*r,2.6,colors[(i+j)%6])\n   }\n  }\n  for(let j=0;j<34;j++){\n   let a=tau*j/34,r=155+rnd()*21,x=cos(a)*r,y=sin(a)*r\n   if(j%3===0){\n    disk(g,x,y,12,'#7c3d19');disk(g,x-1,y-2,10,'#edb445');disk(g,x-3,y-6,5,'#fff9a4')\n    star(g,x-5,y-7,12,'#fff6cf')\n   }else for(let i=0;i<3;i++){\n    const u=x+9*cos(tau*i/3),v=y+8*sin(tau*i/3)\n    disk(g,u,v,8,'#7c1523');disk(g,u,v-2,6,'#d53339');disk(g,u-2,v-5,2.2,'#ffb8a5')\n   }\n  }\n  for(let s of [-1,1]){\n   g.save();g.scale(s,1);g.translate(0,-153)\n   g.fillStyle='#8b1426';g.beginPath();g.moveTo(0,0);g.lineTo(59,76);g.lineTo(63,57);g.lineTo(87,58);g.lineTo(33,7);g.fill()\n   const ribbon=g.createLinearGradient(0,-46,0,22)\n   ribbon.addColorStop(0,'#ff9b72');ribbon.addColorStop(.24,'#df3540');ribbon.addColorStop(.78,'#9b1227');ribbon.addColorStop(1,'#ea5545')\n   g.fillStyle=ribbon;g.beginPath();g.moveTo(0,0);g.bezierCurveTo(53,-51,108,-73,91,-6);g.bezierCurveTo(82,41,33,23,0,0);g.fill()\n   line(g,8,2,61,-18,4,'#ffbd8666');g.restore()\n  }\n  disk(g,0,-153,18,'#e6443a');star(g,-6,-160,12,'#ffdeb3')\n  g.restore()\n }\n block(moving,0,0,-.002,1.238,2.046,.072,0x184336)\n decal(door,0,0,.035,1.238,2.046,art.t)\n for(const s of [-1,1]){\n  block(moving,s*.474,.488,.046,.019,.814,.019,bronze)\n  block(moving,0,.488+s*.403,.046,.958,.019,.019,gold)\n  block(moving,s*.568,-.958,.047,.044,.042,.022,gold)\n }\n for(const y of [-.865,.847])block(moving,-.55,y,.047,.13,.033,.019,bronze)\n function knob(x,y,z,r,h,d,col){\n  const pt=(i,j)=>{\n   const a=tau*i/16,b=PI*(j/8-.5)\n   return [x+r*cos(a)*cos(b),y+h*sin(b),z+d*sin(a)*cos(b)]\n  }\n  for(let i=0;i<16;i++)for(let j=0;j<8;j++){\n   const l=.42+.67*pow(max(0,cos(i*tau/16-1.94)),2)+.066*j\n   quad(moving,pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1),col,l,l+.06)\n  }\n }\n knob(.486,-.03,.04,.055,.091,.012,bronze)\n knob(.486,-.03,.063,.017,.024,.044,wood)\n knob(.486,-.03,.112,.041,.046,.04,gold)\n batch(root,fixed);batch(door,moving);batch(root,hall)\n // Spill light over the actual triangulated snow, and all five porch treads.\n function paintVertex(x,y,z,amount){\n  vertex(glow,x,y,z,0xff921b,max(0,amount))\n }\n const floor=field.userData.floor12?.geometry\n if(floor?.index){\n  const pos=floor.attributes.position,ix=floor.index\n  const corner=i=>{\n   const j=ix.getX(i)\n   const x=pos.getX(j)-center.x,z=pos.getZ(j)-center.z\n   return [x,pos.getY(j)-center.y+.008,z]\n  }\n  for(let i=0;i<ix.count;i+=3){\n   const j=ix.getX(i)\n   if(abs(pos.getX(j)-center.x)>3.52||abs(pos.getZ(j)-center.z-2.91)>3.16)continue\n   for(let k=0;k<3;k++){\n    const [x,y,z]=corner(i+k)\n    const intensity=Math.exp(-.59*x*x-.3*(z-1.89)**2)\n    paintVertex(x,y,z,intensity*.86)\n   }\n  }\n }\n for(let step=0;step<5;step++){\n  const y=.12+.173*step-center.y,z=1.54-.323*step\n  function spot(j,t){\n   const x=(j/9-1)*1.198\n   paintVertex(x,y,z+t,Math.exp(-1.88*x*x)*(.47+step*.081))\n  }\n  for(let j=0;j<18;j++){\n   spot(j,-.227);spot(j,.227);spot(j+1,.227)\n   spot(j,-.227);spot(j+1,.227);spot(j+1,-.227)\n  }\n }\n const pool=batch(reveal,glow,true)\n const halo=surface(384,540)\n {\n  const g=halo.g\n  g.shadowColor='#ff9325'\n  for(const [w,b,c] of [[32,50,'#f878142e'],[19,33,'#f8872c61'],[9,15,'#ffb43d90'],[4,5,'#fffada']]){\n   g.shadowBlur=b;g.strokeStyle=c;g.lineWidth=w\n   g.strokeRect(82,88,220,364)\n  }\n }\n const corona=decal(reveal,0,0,.135,2.185,3.073,halo.t,true)\n const haze=surface(256,320)\n radial(haze.g,128,160,127,[[0,'#fffac9ff'],[.32,'#ffd678c9'],[.72,'#ffae5358'],[1,'#ff994200']])\n const spill=decal(reveal,0,.036,.158,3.91,5.51,haze.t,true)\n // A brass, eight-pointed guiding star hangs above the porch only after unlocking.\n const badge=surface(256,256)\n {\n  const g=badge.g\n  radial(g,128,108,109,[[0,'#ffffefff'],[.51,'#ffc549b9'],[1,'#ffb53400']])\n  g.beginPath();g.moveTo(81,160);g.lineTo(128,230);g.lineTo(175,160)\n  g.fillStyle='#ffde73';g.fill();g.lineWidth=7;g.strokeStyle='#553424';g.stroke()\n  disk(g,128,106,82,'#512919');disk(g,128,106,76,'#fff0ab')\n  disk(g,128,106,68,'#124838');disk(g,128,106,63,'#153e40')\n  star(g,128,106,58,'#ffbf35',8);star(g,128,106,57,'#fff5b4')\n  disk(g,128,106,10,'#fffde4')\n  for(let j=0;j<8;j++){\n   let f=(j+.5)*tau/8\n   disk(g,128+48*cos(f),106+48*sin(f),3.7,'#fff4af')\n  }\n }\n const beacon=add(reveal,new T.Sprite(new T.SpriteMaterial({map:badge.t,transparent:true,depthWrite:false})),0,2.14,1.367)\n beacon.renderOrder=5\n // Suspended embers make a quiet, local cue rather than adding a scene light.\n const shimmer=surface(64,64)\n radial(shimmer.g,32,32,31,[[0,'#ffffefff'],[.17,'#ffe9a4ff'],[.43,'#ffb53b44'],[1,'#ff872000']])\n star(shimmer.g,32,32,31,'#fff8cd')\n const motes=new T.BufferGeometry(),seeds=[]\n for(let i=0;i<38;i++)seeds.push([rnd()*tau,rnd(),rnd(),rnd()])\n const position=new T.BufferAttribute(new Float32Array(3*seeds.length),3)\n motes.setAttribute('position',position)\n const flecks=add(reveal,new T.Points(motes,new T.PointsMaterial({map:shimmer.t,size:.081,blending:T.AdditiveBlending,transparent:true,depthWrite:false})))\n flecks.frustumCulled=false\n function tick(timeSeconds,unlockedBoolean,openFraction0to1=0){\n  const t=timeSeconds,f=unlockedBoolean?max(0,min(1,openFraction0to1)):0\n  hinge.rotation.y=1.54*f\n  reveal.visible=!!unlockedBoolean\n  if(!unlockedBoolean)return\n  const pulse=.5+.5*sin(2.42*t)\n  corona.material.opacity=.72+.27*pulse\n  pool.material.opacity=.4+.09*pulse+.26*f\n  spill.material.opacity=.048+.043*pulse+pow(f,1.6)*.92\n  beacon.visible=f<.25\n  beacon.material.opacity=max(0,1-4*f)\n  beacon.scale.setScalar(1.09+.046*pulse)\n  beacon.position.y=2.15+.092*sin(2.61*t)\n  for(let i=0;i<seeds.length;i++){\n   const [a,b,c,d]=seeds[i],y=(b+t*(.094+.122*c))%1\n   const x=(i%2?1:-1)*(.64+.17*sin(a+1.5*t)+.18*d)\n   position.setXYZ(i,x,-1.147+2.35*y,.19+.86*c+.053*cos(a+.62*t))\n  }\n  position.needsUpdate=true\n }\n tick(0,false,0)\n return {center,normal,tick}\n}\n\n\n const world=new T.Scene(),lens=new T.PerspectiveCamera(54,1,.065,174)\n const compact=mobile,clearing=glade12(world),door=makeDoor14(clearing),sky=clearing.children[0]\n const team=makeSleigh16(T)\n world.add(team.root)\n const hemi=new T.HemisphereLight(0xfff1de,0xc0cef7,1.88)\n const key=new T.DirectionalLight(0xffeed9,2.1),rim=new T.DirectionalLight(0x9fe0ff,2.6)\n key.position.set(6,7,9);rim.position.set(-4,5,-8)\n world.add(hemi,key,rim)\n let seed=233743\n const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)\n const ease=u=>smoothStep(clamp(u,0,1))\n const mix=(a,b,f)=>a+(b-a)*f\n const warm=new T.PointLight(0xffad43,9.5,4);world.add(warm)\n const start2=3.88,start3=6.98,duration=10.82\n const pivot=new V(),aim=new V(),diff=new V(),body=team.root\n const colors=[0xffca43,0xf8335a,0x2eecff,0xffdb63,0xff7c2d,0xfea2eb,0x58ffbc,0xffedd6]\n const N=mobile?320:480,bits=new T.InstancedMesh(plane,new T.MeshBasicMaterial({side:T.DoubleSide}),N)\n const dot=new T.Object3D(),bright=new T.Color()\n const dust=new T.BufferGeometry(),dots=new Float32Array(N*3),rgb=new Float32Array(N*3)\n dust.setAttribute('position',new T.BufferAttribute(dots,3))\n dust.setAttribute('color',new T.BufferAttribute(rgb,3))\n const stars=new T.Points(dust,new T.PointsMaterial({vertexColors:true,size:.147,map:halo,transparent:true,blending:T.AdditiveBlending,depthWrite:false}))\n stars.frustumCulled=bits.frustumCulled=false;stars.renderOrder=7;world.add(bits,stars)\n const params=Array.from({length:N},(_,i)=>{\n  bits.setColorAt(i,bright.setHex(colors[i%colors.length]))\n  return [random()*2*pi,(.24+random()*.72),random(),random()*2-1,random()*2-1,random()*6]\n })\n const tracks=Array.from({length:3},(_,j)=>{\n  const g=new T.BufferGeometry(),xy=new Float32Array(84*3),tc=new Float32Array(84*3)\n  for(let i=0;i<84;i++){\n   const k=(1-i/84)**1.4\n   tc.set([k,k*(j?.58:.83),k*(j?.19:.45)],i*3)\n  }\n  g.setAttribute('position',new T.BufferAttribute(xy,3));g.setAttribute('color',new T.BufferAttribute(tc,3))\n  const line=new T.Line(g,new T.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.8,depthWrite:false,blending:T.AdditiveBlending}))\n  line.frustumCulled=false;line.renderOrder=6;world.add(line);return {xy,g}\n })\n const flare=glow(world,0xffde81,0,0,0,2,.81)\n const wish=glow(world,0xfff5dd,0,0,0,1,.99)\n const forward=new V(1,0,0),offset=new V(),yAxis=new V(0,1,0)\n let shot=0\n function positionAt(v,t){\n  if(shot===0){\n   const u=t-start2\n   return v.set(-2.2+5.25*u,6.85+u*1.37+.16*sin(2.4*u),-7.82+.24*u)\n  }else if(shot===1){\n   const u=t-start2\n   return v.set(-9+u*5,13+u*.88+.21*sin(2.08*u),-7.14-.42*u)\n  }\n  const u=t-start3\n  return v.set(-6.47+u*(5.32-.49*u),8.09+3.45*u+1.23*u*u+.15*sin(u*3.1),-5.67-3.68*u-3.1*u*u)\n }\n function trail(t){\n  const final=shot===2?ease((t-start3-1.6)/1.9):0\n  for(let i=0;i<N;i++){\n   const [a,mag,h,w,b,k]=params[i],f=(h+t*(.49+.12*w))%1,r=(.17+1.26*f)*mag\n   const old=t-f*(1.93+.28*w)\n   positionAt(dot.position,old)\n   dot.position.x-=1.23+.82*f\n   dot.position.y+=.61+cos(a+f*3.2)*r-(.72+.43*mag)*f*f+.13*sin(f*9+k)\n   dot.position.z+=sin(a+f*3.2)*r+.26*b\n   const size=(.058+.042*b)*(1+.5*final)*(1-ease((f-.65)/.35))\n   dot.scale.set(size*.73,size*1.55,1)\n   dot.rotation.set(a+t*4,k+t*5*w,t*6*b);dot.updateMatrix();bits.setMatrixAt(i,dot.matrix)\n   const pos=i*3,alpha=(1-f)*(.63+.36*sin(k+t*6))\n   dots[pos]=dot.position.x+.3*w;dots[pos+1]=dot.position.y+.27*b;dots[pos+2]=dot.position.z+.4*w\n   rgb[pos]=2*alpha;rgb[pos+1]=1.36*alpha;rgb[pos+2]=.44*alpha\n  }\n  bits.instanceMatrix.needsUpdate=true\n  dust.attributes.position.needsUpdate=dust.attributes.color.needsUpdate=true\n  for(let j=0;j<3;j++){\n   const {xy,g}=tracks[j]\n   for(let i=0;i<84;i++){\n    const f=i/83,bend=3.7*t-8.5*f+2.094*j\n    positionAt(offset,t-1.52*f)\n    xy[i*3]=offset.x-1.26;xy[i*3+1]=offset.y+.41+(.07+.51*f)*sin(bend)-.39*f*f\n    xy[i*3+2]=offset.z+(.18+.64*f)*cos(bend)\n   }\n   g.attributes.position.needsUpdate=true\n  }\n  flare.position.copy(pivot);flare.position.x-=1.16;flare.position.y+=.57\n  warm.position.copy(flare.position)\n  flare.scale.setScalar(1.63+.38*sin(20*t)+3.6*final)\n  wish.visible=shot===2&&t>duration-.98\n  if(wish.visible){\n   wish.position.copy(pivot)\n   wish.scale.setScalar(2+29*sin(pi*ease((t-duration+.98)/.95)))\n  }\n }\n function tick(t){\n  const aspect=lens.aspect=page17.w/page17.h\n  const portrait=clamp((1.33-aspect)/.84,0,1)\n  shot=t<start2?0:t<start3?1:2\n  const at=t+18.2\n  clearing.userData.tick12(at);door.tick(at,true,0)\n  positionAt(pivot,t)\n  positionAt(diff,t+.015).sub(pivot).normalize()\n  body.position.copy(pivot);body.position.y+=.058*sin(t*7)\n  body.rotation.order='YXZ'\n  body.rotation.set(.041*sin(2*t),Math.atan2(-diff.z,diff.x),Math.asin(diff.y)*.86+.024*sin(t*5.7),'YXZ')\n  team.tick(t)\n  if(shot===0){\n   const u=t/start2,s=ease(u),k=1-(1-u)**1.55\n   lens.position.set(mix(1.18,.37,k),1.96+s*1.38,mix(-9.45,1.59,k)+portrait*(.58+1.85*k))\n   aim.set(1.18-.92*s,2.045+4.72*s,-12.2)\n   lens.fov=52+9*k+portrait*16\n  }else if(shot===1){\n   const u=(t-start2)/(start3-start2),a=mix(.06,.84,ease(u))\n   lens.fov=42+portrait*28\n   const d=Math.max(7.56,4.74/Math.tan(lens.fov*pi/360)/aspect)+.4*cos(u*2*pi)\n   aim.copy(pivot);aim.x+=2.02+.26*sin(u*pi);aim.y+=1.55\n   lens.position.set(aim.x+d*sin(a),aim.y+d*(.16+.21*ease(u)),aim.z+d*cos(a))\n  }else{\n   const u=(t-start3)/(duration-start3),s=ease(u)\n   lens.position.set(-.65+u*.78,4.35+.68*s,3.98+4.58*portrait)\n   aim.copy(pivot);aim.x+=1.99+(1-u)*(portrait?0.4:2.1)\n   aim.y+=1.04-2.27*s;aim.z-=1.31\n   lens.fov=49-12*s+portrait*24\n  }\n  // Keep the entire sleigh in frame on tall phones, including windowed mode.\n  if(aspect<.47&&shot!==1)lens.fov=Math.min(111,360/pi*Math.atan(Math.tan(lens.fov*pi/360)*.47/aspect))\n  lens.lookAt(aim);lens.updateProjectionMatrix()\n  clearing.position.y=shot===1?-31:0\n  clearing.scale.setScalar(shot===1?2.45:1)\n  sky.position.copy(lens.position).sub(clearing.position).divideScalar(clearing.scale.x)\n  sky.scale.setScalar(3.21/clearing.scale.x)\n  sky.rotation.order='YXZ'\n  sky.rotation.set(shot===1?-.61:0,shot===1?-.15:0,0,'YXZ')\n  sky.material.uniforms.moon16.value.set(shot===2?.165:-.304,shot===2?.595:.56,-1).normalize()\n  trail(t)\n  R.setRenderTarget(null);R.render(world,lens)\n }\n function postcard(t){\n  const aspect=lens.aspect=page17.w/page17.h\n  const wide=aspect>1.08\n  clearing.position.y=0;clearing.scale.setScalar(1);sky.rotation.set(0,0,0)\n  lens.fov=wide?57:70\n  lens.position.set(1.18,2.28,wide?.48:Math.max(-2.13,3.9/aspect-7.25))\n  lens.lookAt(.68,wide?3.77:2.49,-13.02)\n  lens.updateProjectionMatrix()\n  lens.projectionMatrix.elements[8]=wide?.465:0\n  lens.projectionMatrix.elements[9]=wide?-.054:-clamp(.402+(680-page17.h)*.00061,.40,.692)\n  lens.projectionMatrixInverse.copy(lens.projectionMatrix).invert()\n  sky.position.copy(lens.position);sky.scale.setScalar(3.21)\n  sky.material.uniforms.moon16.value.set(-.284,.53,-1).normalize()\n  clearing.userData.tick12(t+15);door.tick(t,true,0)\n  const saved=[]\n  for(const item of world.children)if(item.visible&&item!==clearing){saved.push(item);item.visible=false}\n  R.setRenderTarget(null);R.render(world,lens)\n  for(const item of saved)item.visible=true\n }\n return {duration,tick,postcard}\n}\n\n;\n// Morning in the flat. All actors and moving parts are independent of the baked rooms.\nfunction makeKids16(){\n const {sin,cos,PI,sqrt,abs,min,max,exp,atan2,hypot}=Math,tau=2*PI\n const root=group(S),live=group(root),duration=16.4\n const sat=x=>max(0,min(1,x)),sm=x=>sat(x)**2*(3-2*sat(x))\n const mix=(a,b,k)=>a+(b-a)*k,ramp=(s,a,b)=>sm((s-a)/(b-a)),bell=x=>exp(-x*x)\n const from=(x,y,z)=>new V(x,y,z),up=from(0,1,0),temp=new V()\n const gift=presents15,bed=family15.beds16,refs=floor15.props\n const parents=gift.gifts16,colors=gift.colors16\n const milk=0xfff0d7,ink=0x2d2330,brass16=0xefbb58,ruby=0xb12232\n const mats=new Map()\n const tint=hex=>{if(!mats.has(hex))mats.set(hex,mat(hex));return mats.get(hex)}\n const paper=gift.paper16,shine=gift.gold16\n const originalCamera={pos:new V(),rot:new T.Quaternion(),fov:0},lights=[hemi,sun,rim,...S.children.filter(o=>o.isPointLight)]\n let keep=null\n root.visible=false\n function prepare(){\n  if(keep)return\n  originalCamera.pos.copy(C.position);originalCamera.rot.copy(C.quaternion);originalCamera.fov=C.fov\n  keep={props:refs.map(r=>r.root.visible),gifts:parents.map(v=>[v.p.visible,v.shade.visible]),\n    bed:bed.map(k=>k.p.visible),gain:film.uniforms.expGain.value,\n    lights:lights.map(l=>[l.color.clone(),l.intensity]),sky:hemi.groundColor.clone()}\n  root.visible=true\n  refs.forEach(r=>{r.root.visible=false})\n }\n function reset(){\n  if(!keep)return\n  root.visible=false\n  refs.forEach((v,i)=>{v.root.visible=keep.props[i]})\n  parents.forEach((v,i)=>{v.p.visible=keep.gifts[i][0];v.shade.visible=keep.gifts[i][1]})\n  bed.forEach((b,i)=>{b.p.visible=keep.bed[i];b.update(0,0)})\n  lights.forEach((l,i)=>{l.color.copy(keep.lights[i][0]);l.intensity=keep.lights[i][1]})\n  hemi.groundColor.copy(keep.sky);film.uniforms.expGain.value=keep.gain\n  C.position.copy(originalCamera.pos);C.quaternion.copy(originalCamera.rot);C.fov=originalCamera.fov\n  C.updateProjectionMatrix();C.updateMatrixWorld(true)\n  keep=null\n }\n const day=[0xfff9ea,0xffdbac,0xaccaff,0xffdea7,0xb6cbff,0xd1e8ff,0xffe6c6,0xffdca4].map(v=>new T.Color(v))\n const dayLevels=[.934,1.055,.46,1.82,.67,.91,1.59,.841],floorLight=new T.Color(0xe4cabc)\n function morning(s){\n  const k=.29+.71*ramp(s,0,2.4)\n  lights.forEach((l,i)=>{\n   const [c,power]=keep.lights[i]\n   l.color.copy(c).lerp(day[i]||day[0],k)\n   l.intensity=mix(power,dayLevels[i]||1,k)\n  })\n  hemi.groundColor.copy(keep.sky).lerp(floorLight,k)\n  film.uniforms.expGain.value=mix(keep.gain,1.115,k)\n }\n function pill(parent,c,x,y,z,rx,ry,rz,n=10){\n  const o=mesh(parent,new T.SphereGeometry(1,n,max(5,n*.735|0)),tint(c),x,y,z)\n  o.scale.set(rx,ry,rz);return o\n }\n function disc(p,c,x,y,z,r,d){\n  const o=cyl(p,tint(c),x,y,z,r,d,r,16)\n  o.rotation.x=PI/2;return o\n }\n function burst(p,x,y,z,r,m,n=5){\n  const shape=new T.Shape()\n  for(let i=0;i<2*n;i++){\n   let a=tau*i/(2*n),d=(i%2?.424:1)*r\n   if(!i)shape.moveTo(0,d);else shape.lineTo(sin(a)*d,cos(a)*d)\n  }\n  shape.closePath()\n  return mesh(p,new T.ExtrudeGeometry(shape,{depth:.002,bevelEnabled:false}),tint(m),x,y,z)\n }\n function trim(p,c,y,r,h,rz=r){\n  const o=cyl(p,tint(c),0,y,0,r,h,r,20);o.scale.z*=rz/r;return o\n }\n // Cloth uses one small seamless print on each child's jersey.\n function knit(color,detail){\n  const {g,t}=surface(256)\n  g.fillStyle=color;g.fillRect(0,0,256,256);g.lineCap='round'\n  for(let i=0;i<256;i+=3){\n   g.fillStyle='#ffedda11';g.fillRect(i,0,1,256)\n   g.fillStyle='#27172110';g.fillRect(0,i,256,1)\n  }\n  for(let k=0;k<4;k++)for(let j=0;j<4;j++){\n   g.save();g.translate(j*64+19+(k%2)*23,k*64+32)\n   g.strokeStyle=detail;g.lineWidth=2.2\n   if((j+k)%2){\n    for(let i=0;i<6;i++){\n     g.beginPath();g.moveTo(0,0);g.lineTo(0,15);g.moveTo(-4.4,11);g.lineTo(0,7);g.lineTo(4.4,11);g.stroke();g.rotate(PI/3)\n    }\n   }else{\n    g.fillStyle='#fff0c1';g.beginPath();g.moveTo(0,-9)\n    for(let i=1;i<=8;i++){let r=i%2?2.9:9;g.lineTo(r*sin(i*PI/4),-r*cos(i*PI/4))}\n    g.fill()\n   }\n   g.restore()\n  }\n  t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(2,1);t.anisotropy=4\n  return mat(0xfffaf0,{map:t,roughness:.89})\n }\n // Articulated capsules. The two-bone solution keeps the wrist on a moving\n // ribbon, and the ankle below the hip while the knee folds under the body.\n function chain(q,a,b,r,c,edge,leg){\n  const first=group(q),last=group(q)\n  const cloth=(p,d,r,w)=>{\n   cyl(p,tint(c),0,d*.5,0,w,d,r,12)\n   pill(p,c,0,0,0,r,r*.995,r)\n   pill(p,c,0,d,0,w,w,w)\n   trim(p,edge,d-.017,w+.003,.029)\n   trim(p,milk,d-.029,w+.004,.004)\n   batch(p)\n  }\n  cloth(first,a,r,r*.89);cloth(last,b,r*.9,r*.73)\n  const axis=new V(),offset=new V(),joint=new V(),edgeV=new V()\n  function place(o,u,v){\n   o.position.copy(u)\n   o.quaternion.setFromUnitVectors(up,edgeV.subVectors(v,u).normalize())\n  }\n  return (origin,to,pole)=>{\n   axis.subVectors(to,origin)\n   const d=max(.003,min(a+b-.00005,axis.length()))\n   axis.normalize()\n   const along=(a*a-b*b+d*d)/(2*d),height=sqrt(max(0,a*a-along*along))\n   offset.copy(pole).addScaledVector(axis,-pole.dot(axis)).normalize()\n   joint.copy(origin).addScaledVector(axis,along).addScaledVector(offset,height)\n   const end=to.copy(origin).addScaledVector(axis,d)\n   place(first,origin,joint);place(last,joint,end)\n   return end\n  }\n }\n function bunny(p){\n  const cream=0xf5dfc4,pink=0xe7a695,blue=0x51948d\n  pill(p,cream,0,-.015,0,.052,.059,.046,16)\n  pill(p,0xfff6df,0,-.013,.028,.041,.045,.026)\n  for(const s of [-1,1]){\n   pill(p,cream,.041*s,-.056,.023,.024,.021,.033)\n   pill(p,pink,.042*s,-.057,.05,.013,.012,.007)\n   pill(p,cream,.051*s,-.016,.016,.018,.036,.018).rotation.z=s*.48\n   pill(p,cream,s*.023,.115,-.004,.018,.05,.016,14).rotation.z=-s*.18\n   pill(p,pink,s*.024,.116,.01,.0098,.038,.007).rotation.z=-s*.18\n  }\n  pill(p,cream,0,.055,0,.061,.055,.05,18)\n  for(const s of [-1,1]){\n   pill(p,ink,.024*s,.06,.045,.006,.007,.004)\n   pill(p,0xffffff,.024*s-.002,.063,.048,.002,.002,.0014)\n   pill(p,milk,.009*s,.043,.046,.014,.011,.008)\n   pill(p,pink,.035*s,.043,.039,.008,.004,.004)\n  }\n  pill(p,0xb26b56,0,.05,.053,.006,.005,.0035)\n  trim(p,blue,.011,.051,.018,.045)\n  pill(p,blue,.023,-.003,.045,.012,.034,.008).rotation.z=.39\n  burst(p,-.012,.013,.046,.009,brass16)\n  batch(p)\n }\n function airplane(p){\n  const paint=0xd33a35,azure=0x2a7394\n  pill(p,paint,0,.006,0,.033,.036,.101,18)\n  pill(p,0xd4eafa,0,.031,-.018,.024,.024,.038,14)\n  for(let side of [-1,1]){\n   box(p,tint(azure),side*.066,-.002,.007,.115,.013,.058,.005)\n   box(p,tint(milk),side*.098,.0001,.007,.008,.0115,.06,.004)\n   rod(p,tint(ink),[side*.017,-.017,.02],[side*.039,-.049,.021],.0037,7)\n   pill(p,ink,side*.039,-.049,.021,.008,.013,.013)\n   pill(p,brass16,side*.045,-.049,.021,.003,.006,.006)\n  }\n  disc(p,brass16,0,.005,.078,.024,.024)\n  box(p,tint(azure),0,.017,-.081,.087,.009,.031,.004)\n  pill(p,paint,0,.037,-.081,.009,.025,.02)\n  batch(p)\n  const hub=group(p,0,.005,.096)\n  pill(hub,brass16,0,0,.007,.012,.012,.014)\n  for(let s of [-1,1])pill(hub,milk,0,s*.03,0,.009,.032,.003).rotation.z=.05\n  batch(hub);return hub\n }\n // The two outside gift boxes match the colours, ribbon and positions of\n // the parcels already delivered. Their lids hinge at the far edge.\n function parcel(i){\n  const src=parents[i],p=group(live,src.x,src.base,src.z)\n  p.rotation.y=src.angle\n  const w=src.w,h=src.h,d=src.d,W=w*.5,D=d*.5\n  const base=group(p),m=paper(colors[i])\n  box(base,tint(0x93542b),0,.006,0,w,.011,d)\n  const wall=.84*h\n  for(const s of [-1,1]){\n   box(base,m,0,wall/2,s*(D-.004),w,wall,.008)\n   box(base,m,s*(W-.004),wall/2,0,.008,wall,d-.014)\n   box(base,tint(milk),0,wall,s*(D-.004),w,.003,.009)\n   box(base,tint(milk),s*(W-.004),wall,0,.008,.003,d)\n   box(base,shine,0,wall*.5,s*D,.031,wall,.0023)\n   box(base,shine,s*W,wall*.5,0,.0023,wall,.031)\n  }\n  batch(base)\n  const pivot=group(p,0,wall,-D),lid=group(pivot,0,0,D)\n  box(lid,m,0,.08*h,0,w+.006,.16*h,d+.006,.0021)\n  box(lid,tint(0xffdc9e),0,-.0012,0,w-.005,.004,d-.005,.0015)\n  box(lid,shine,0,.08*h,0,w+.009,.16*h+.003,.032)\n  box(lid,shine,0,.08*h,0,.032,.16*h+.004,d+.009)\n  gift.bow16(lid,.16*h);batch(lid)\n  return {src,p,pivot,W,D,wall}\n }\n // The smile follows the curve of the cheeks, with a bright upper edge.\n function grin16(head,small){\n  const q=group(head,0,-.049,small?.093:.096)\n  const p=[],colors=[],ix=[]\n  for(let j=0;j<=16;j++){\n   const f=j/8-1,x=.022*f,lower=1-f*f,y=.007*f*f\n   const c=j*4\n   for(const [dy,col] of [[.001,0x76232b],[-.003,0xfffcf1],[-.004,0x802332],[-.012,0xc35750]]){\n    const v=y+dy*lower\n    p.push(x,v,.002+.486*v-.002*f*f)\n    colors.push(...new T.Color(col).toArray())\n   }\n   if(j)for(let k=0;k<3;k++)ix.push(c+k-4,c+k,c+k+1,c+k-4,c+k+1,c+k-3)\n  }\n  const geo=new T.BufferGeometry()\n  geo.setAttribute('position',new T.Float32BufferAttribute(p,3))\n  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(ix);geo.computeVertexNormals()\n  mesh(q,geo,mat(0xffffff,{vertexColors:true,side:T.DoubleSide}))\n  return q\n }\n function child(small){\n  const p=group(live),size=small?.836:1\n  p.scale.setScalar(size)\n  const waist=group(p),body=group(waist),head=group(waist,0,.484,0)\n  const eyes=family15.face16(head,small?2:1)\n  head.scale.setScalar(small?1.105:1)\n  const skin=small?0xf6c29d:0xf8c6a9\n  const mouth=group(head,0,-.051,small?.092:.0953)\n  pill(mouth,0x6a2f30,0,0,0,.018,.0102,.0027,14)\n  pill(mouth,0xe6887f,0,-.004,.002,.011,.005,.0013)\n  batch(mouth)\n  const smile=grin16(head,small)\n  const base=small?0x4777a4:0x9e3046,trimColor=small?0x2b526f:0x762636\n  const fabric=knit(small?'#517ea3':'#ab374a','#ffe8d6')\n  // Gently flared knit top, ribbed edges and piped collars.\n  const path=[[.017,.102],[.038,.125],[.074,.12],[.13,.113],[.209,.112],[.264,.122],[.299,.133],[.328,.12],[.349,.082],[.35,.032]]\n  const shirt=mesh(body,new T.LatheGeometry(path.map(([y,x])=>new T.Vector2(x,y)),28),fabric)\n  shirt.scale.z=.783\n  pill(body,base,0,.023,0,.115,.069,.086,16)\n  trim(body,trimColor,.044,.127,.027,.1)\n  trim(body,milk,.052,.128,.004,.101)\n  trim(body,skin,.361,.048,.096,.043)\n  trim(body,milk,.35,.075,.025,.061)\n  for(let s of [-1,1])pill(body,milk,s*.035,.331,.071,.042,.026,.008).rotation.z=s*.42\n  for(let y of [.276,.233,.19])pill(body,milk,0,y,.094,.008,.008,.005)\n  batch(body)\n  const arms=[],legs=[]\n  for(let s of [-1,1]){\n   const solve=chain(p,.184,.174,.046,base,trimColor,false),hand=group(p)\n   pill(hand,skin,0,-.008,0,.027,.036,.021)\n   for(let j=0;j<4;j++)pill(hand,skin,(j-1.5)*.011,-.028,.002,.0066,.016-j*.0007,.009,8)\n   pill(hand,skin,-s*.021,-.007,.015,.013,.021,.01).rotation.z=-s*.55\n   batch(hand)\n   arms.push({s,solve,hand})\n   const bend=chain(p,.254,.241,.059,trimColor,base,true),foot=group(p)\n   pill(foot,milk,0,-.007,.021,.046,.041,.084,14)\n   pill(foot,base,0,-.027,.023,.048,.022,.085,14)\n   pill(foot,milk,0,.011,.077,.038,.026,.034)\n   for(let k of [-1,1]){\n    pill(foot,milk,k*.022,.028,.061,.012,.018,.009)\n    pill(foot,ink,k*.012,.016,.105,.003,.003,.003)\n   }\n   pill(foot,base,0,.009,.111,.005,.003,.003)\n   batch(foot)\n   const contact=shadow(p,0,0,.234,.319,.55,.004)\n   legs.push({s,solve:bend,foot,contact})\n  }\n  shadow(p,0,0,.562,.498,.28,.005)\n  const toy=group(p),spin=small?airplane(toy):bunny(toy)\n  return {p,size,waist,head,mouth,smile,eyes,arms,legs,small,toy,spin,pack:parcel(small?0:1)}\n }\n const pair=[child(false),child(true)]\n // Continuous centre paths through the 94 cm doorway. Angles are unwrapped\n // across the turn toward the viewer, so the younger child never spins backwards.\n const tracks=[\n  [[2.78,3.789,.219,-.12],[3.25,3.61,.969,-.548],[3.69,3.032,1.321,-1.408],[4.32,2.088,1.325,-1.578],[5.077,1.003,1.147,-1.924],[5.64,.358,.71,-2.16],[5.999,.214,.615,-1.39],[6.38,.21,.617,-1.226],[8.276,.21,.617,-1.263],[8.753,-.01,.653,-1.45],[9.246,-.276,.673,-1.48],[12.414,-.276,.673,-1.48],[13.187,-.224,.593,-2.026],[13.579,-.283,.386,-2.97],[14.012,-.384,.279,-3.657]],\n  [[2.78,4.348,-.537,-.099],[3.263,4.235,.209,-.26],[3.89,3.907,1.13,-.801],[4.418,3.2,1.507,-1.44],[5.108,2.119,1.518,-1.6],[5.802,1.062,1.493,-1.723],[6.31,.42,1.392,-1.802],[6.635,.324,1.362,-2.055],[8.506,.324,1.362,-2.075],[9.026,.038,1.339,-1.698],[9.512,-.338,1.301,-1.68],[12.74,-.338,1.301,-1.68],[13.35,-.054,1.163,-2.337],[13.82,.102,.902,-3.114],[14.25,.134,.687,-3.51]]\n ]\n function path(k,t){\n  if(t<=k[0][0])return k[0].slice(1)\n  if(t>=k[k.length-1][0])return k[k.length-1].slice(1)\n  let i=0\n  while(k[i+1][0]<t)i++\n  const a=k[i],b=k[i+1],f=k[max(0,i-1)],g=k[min(k.length-1,i+2)]\n  const u=(t-a[0])/(b[0]-a[0]),dur=b[0]-a[0],arr=[]\n  for(let j=1;j<=3;j++){\n   const m=a[j]===b[j]||a[j]===f[j]?0:(b[j]-f[j])*dur/(b[0]-f[0])\n   const n=a[j]===b[j]||b[j]===g[j]?0:(g[j]-a[j])*dur/(g[0]-a[0])\n   arr.push(mix(a[j],b[j],sm(u))+u*(1-u)*((1-u)*m-u*n))\n  }\n  return arr\n }\n function act(o,t,i){\n  const {p,size,head,waist,arms,legs,eyes,mouth,small,toy,spin,pack,smile}=o\n  const sec=t-i*.267\n  const [x,z,yaw]=path(tracks[i],t),target=path(tracks[i],t+.023)\n  const pace=hypot(target[0]-x,target[1]-z)/.023\n  const run=sat(pace/1.26),walk=sat(pace/.47)\n  const beat=(t-2.8)*(small?13.18:11.77)+i*2.83\n  const glance=ramp(sec,5.67,6.12)-ramp(sec,7.17,7.69)\n  const amaze=ramp(sec,6.23,6.682)-ramp(sec,8.05,8.543)\n  const kneel=ramp(sec,9.033,9.829)-ramp(sec,12.21,13.07)\n  const reach=ramp(sec,9.35,9.95)-ramp(sec,10.48,10.908)\n  const open=ramp(sec,9.909,10.671)\n  const take=ramp(sec,10.37,10.98)-ramp(sec,11.06,11.906)\n  const hug=ramp(sec,11.034,11.909)\n  const raise=ramp(sec,11.79,12.239)-ramp(sec,12.36,12.814)\n  const turn=ramp(sec,12.48,13.871)\n  const joy=ramp(sec,11.308,11.856)\n  const jump=max(0,sin(PI*sat((sec-14.061)/.499)))+.58*max(0,sin(PI*sat((sec-14.67)/.407)))\n  const land=bell((sec-14.01)/.101)+bell((sec-14.604)/.07)+.69*bell((sec-15.09)/.07)\n  const breathe=sin(4.47*t+i*2.15),wave=.4*sin(2.8*t)+.6*sin(4*t+i)\n  const floor=.02*ramp(1.185-z,0,.135)*ramp(1.513-x,0,.11)+.012*ramp(x,3.18,3.252)*ramp(1.128-z,0,.12)\n  p.position.set(x,floor,z);p.rotation.y=yaw\n  const rise=.141*jump\n  const reveal=ramp(sec,11.06,11.794)-ramp(sec,12.715,13.188)\n  const sideView=(small?1:-1)*reveal\n  const hip=.507-.245*kneel+(.011-.025*cos(2*beat))*.79*run+.004*breathe-.064*land+rise\n  const lean=.119*run+.206*glance+(.283+.632*max(take,reach))*kneel-.049*joy\n  waist.position.set(.018*run*sin(beat),hip,-.026*kneel)\n  waist.rotation.set(lean,.079*run*sin(beat)+.371*sideView,-.047*run*sin(beat)+.035*joy*wave)\n  head.rotation.order='YXZ'\n  const toward=(small?-1:1)\n  const sibling=bell((sec-7.612)/.342)-.815*bell((sec-15.55)/.395)\n  const looking=.044*run+.72*glance+.082+.203*kneel+.19*take-.094*joy-.105*amaze-.13*reveal\n  head.rotation.set(looking+.024*sin(t*4.8+i)-.066*jump,toward*(.19*glance+.622*sibling)+.058*wave+.66*sideView,\n    -.039*run*sin(beat)+toward*.106*amaze+.077*joy*wave,'YXZ')\n  const wink=bell((((t+1.123*i)%3.36)-1.362)/.061)\n  eyes((1-.976*wink)*(1-.16*jump))\n  smile.visible=amaze<.28;smile.scale.setScalar(.68+.33*joy+.105*jump)\n  mouth.visible=amaze>=.28\n  mouth.scale.set(.01+.657*amaze+1.066*joy,.036+1.197*amaze+(.72+.196*wave+.15*jump)*joy,1)\n  // Two independent footfalls per stride. The legs fold under the thighs to kneel.\n  for(const leg of legs){\n   const side=leg.s,ang=beat+(side<0?PI:0)\n   const swing=cos(ang),air=max(0,-sin(ang)),back=max(0,sin(ang))\n   const stride=(.096*walk+.093*run)*swing\n   const target=from(side*(.079+.028*kneel),.05+.084*air*run+.028*air*walk+.018*kneel+rise,-.011+stride-.079*kneel-.062*jump)\n   const foot=leg.solve(from(.062*side,hip,0),target,from(side*(.115+.044*kneel),.085,1))\n   leg.foot.position.copy(foot)\n   leg.foot.rotation.x=.355*air*run-.069*back*run+1.177*kneel+.27*jump\n   leg.foot.rotation.y=.097*side\n   leg.contact.position.set(foot.x,.006,foot.z+.028)\n   leg.contact.scale.set(.245-.082*air*run,.305-.081*air*run,1)\n  }\n  // Lid and bow rotate as one, with a small spring as they come to rest.\n  pack.pivot.rotation.x=-(open*1.656+.168*bell((sec-10.594)/.12))\n  pack.pivot.updateWorldMatrix(true,false)\n  p.updateWorldMatrix(true,false)\n  const toLocal=(obj,u,v,w)=>p.worldToLocal(obj.localToWorld(from(u,v,w)))\n  const inside=toLocal(pack.p,0,pack.wall*.51,0)\n  const present=inside.clone()\n  const clutch=from(.029*wave*joy+.056*sideView,hip+.228+.091*raise+.016*breathe+.025*jump,.24+.031*raise)\n  clutch.y-=.034*turn\n  present.lerp(clutch,hug)\n  present.y+=.103*sin(hug*PI)\n  toy.position.copy(present)\n  toy.scale.setScalar(mix(.511,small?1.13:1.021,hug))\n  toy.rotation.set(-.108*raise+.154*jump,.073+joy*(small?.74+.71*wave:.22*wave)+.93*sideView,joy*(.152*wave+.27*jump))\n  if(spin)spin.rotation.z=t*(joy?18:6)\n  for(const link of arms){\n   const side=link.s,sw=side*cos(beat)\n   const local=(u,v,w)=>from(u,v,w).applyQuaternion(waist.quaternion).add(waist.position)\n   const shoulder=local(side*.131,.308,.002)\n   let wrist=local(side*(.186+.051*run),.031+.078*run+.098*max(0,-sw)*run,.054-.15*sw*run)\n   if(side===(i?-1:1))wrist.lerp(local(side*.107,.129,.312),glance)\n   else wrist.lerp(local(side*.159,.39,.122),glance*.81)\n   wrist.lerp(local(side*.109,.431,.11),amaze*.955)\n   const openTarget=toLocal(pack.pivot,side*.084,.019,pack.D*1.825)\n   wrist.lerp(openTarget,reach)\n   const hold=present.clone().add(from(side*(small?.083:.057),-.013,.012))\n   wrist.lerp(hold,sat(take+hug))\n   const actual=link.solve(shoulder,wrist,from(side*.62,-1,-.399))\n   link.hand.position.copy(actual)\n   link.hand.rotation.x=-.96*max(hug,take)-.31*run-.77*glance\n   link.hand.rotation.z=-side*(.326*amaze+.39*hug)\n  }\n }\n // The small burst is anchored to the paper, not to the camera.\n const sparkGeo=new T.BufferGeometry(),stars=[],sparkTints=[]\n for(let i=0;i<36;i++){\n  const box=pair[i%2].pack.src\n  stars.push(box.x,.15,box.z)\n  sparkTints.push(...new T.Color([0xffcf61,0xfff9d2,0xa5f8ee][i%3]).toArray())\n }\n const spr=surface(64)\n spr.g.fillStyle='#fffbec';spr.g.beginPath();spr.g.moveTo(32,0)\n for(let j=0;j<4;j++){spr.g.quadraticCurveTo(35,29,64,32);spr.g.translate(32,32);spr.g.rotate(PI/2);spr.g.translate(-32,-32)}\n spr.g.fill()\n const positions=new T.Float32BufferAttribute(stars,3)\n sparkGeo.setAttribute('position',positions);sparkGeo.setAttribute('color',new T.Float32BufferAttribute(sparkTints,3))\n const sparkle=add(live,new T.Points(sparkGeo,new T.PointsMaterial({map:spr.t,transparent:true,opacity:.915,size:.036,vertexColors:true,depthWrite:false,blending:T.AdditiveBlending})))\n sparkle.frustumCulled=false\n function confetti(t){\n  sparkle.visible=t>10&&t<12.83\n  if(!sparkle.visible)return\n  for(let j=0;j<36;j++){\n   const h=sat((t-10.08-.267*(j%2)-.018*j)/(1.11+.28*sin(j*6))),r=Math.pow(h,.69)*.183\n   positions.setXYZ(j,stars[j*3]+.106*h+r*cos(j*2.18),h>0&&h<1?.134+(2.18+.667*cos(j*4))*h*(1-h):-.45,stars[j*3+2]+r*sin(j*2.18))\n  }\n  positions.needsUpdate=true\n }\n // Cuts are on glances or actions. Keep a minimum horizontal angle on phones.\n function camera(t){\n  let a,b,u\n  function shot(s,d,A,B){u=sat((t-s)/(d-s));u=u*.365+.635*sm(u);a=A;b=B}\n  if(t<1.404)shot(0,1.404,[3.985,1.21,-.429,3.045,.775,-.973,39,34],[3.807,1.193,-.513,3.058,.907,-.915,36,32])\n  else if(t<2.8)shot(1.404,2.8,[4.533,1.347,-.936,5.125,.693,-1.897,42,37],[4.709,1.277,-1.028,5.052,.827,-1.875,36,33])\n  else if(t<4.337)shot(2.8,4.337,[1.745,.803,1.47,3.802,.652,.844,49,37],[.927,.606,1.415,2.416,.621,1.408,62,47])\n  else if(t<6.362)shot(4.337,6.362,[-.631,.714,1.429,2.303,.609,1.35,43,32],[-.69,.591,.976,.262,.615,.934,79,81])\n  else if(t<7.464)shot(6.362,7.464,[-.476,1.412,.275,-.007,.085,1.126,47,51],[-.32,1.277,.102,-.017,.098,1.185,49,52])\n  else if(t<8.694)shot(7.464,8.694,[-.652,.862,.974,.249,.841,.997,42,81],[-.67,.833,1.044,.24,.874,.981,43,81])\n  else if(t<10.845)shot(8.694,10.845,[.474,1.423,-.111,-.428,.507,.942,54,49],[.206,1.147,.044,-.561,.252,.972,46,59])\n  else if(t<12.39)shot(10.845,12.39,[-.904,.614,-.109,-.546,.346,.744,48,45],[-.875,.804,-.089,-.392,.603,.729,42,37])\n  else if(t<13.21)shot(12.39,13.21,[-.789,.679,1.963,-.384,.538,1.299,45,43],[-.862,.897,1.925,-.309,.664,1.264,49,45])\n  else shot(13.21,16.4,[.562,.782,-1.008,-.273,.596,.688,45,44],[.554,.889,-1.802,-.445,.865,.582,51,39])\n  const m=j=>mix(a[j],b[j],u)\n  C.position.set(m(0),m(1),m(2))\n  C.rotation.order='YXZ'\n  C.lookAt(m(3),m(4),m(5))\n  C.fov=min(116,max(m(6),360/PI*Math.atan(Math.tan(m(7)*PI/360)/C.aspect)))\n  C.updateProjectionMatrix()\n }\n function tick(s){\n  const t=max(0,s)\n  prepare();morning(t)\n  const active=t>=2.8\n  live.visible=active\n  for(let j=0;j<2;j++){\n   const b=bed[j+1]\n   b.p.visible=!active\n   if(!active)b.update(t,ramp(t,.112+j*1.393,1.051+j*1.393))\n   parents[j].p.visible=!active\n   if(active)act(pair[j],t,j)\n  }\n  confetti(t);camera(t)\n }\n return {duration,tick,reset}\n}\n\n;\nconst end16={active:false,paused:false,clock:0,after:false,flight:null,kids:null,opened:false,lastDraw:-1,level:0,initial:true}\nfunction updateLinks16(mode){\n const unlocked=quest15.won&&mode==='free'\n $('openPlaces16').hidden=!unlocked\n $('leave14').hidden=parent===window||unlocked\n}\nfunction init16(){\n const e=end16\n $('openPlaces16').onclick=()=>choose16(false)\n $('again16').onclick=()=>choose16(true)\n $('roam16').onclick=()=>choose16(false)\n $('cancel16').onclick=$('back16').onclick=()=>$('stage16').close()\n $('stage16').onclick=ev=>{if(ev.target===$('stage16'))$('stage16').close()}\n $('stage16').onclose=()=>{dirty=true;last=performance.now()}\n $('confirm16').onclick=()=>navigate16('home16:restart')\n $('placesInside16').onclick=ev=>{\n  const btn=ev.target.closest('button[data-place]')\n  if(!btn)return\n  const i=+btn.dataset.place\n  if(i<3){navigate16('home16:roam:'+i);return}\n  $('stage16').close()\n  if(e.active){closeEnd16();new15(true)}\n }\n $('replay16').onclick=$('watch16').onclick=()=>startEnd16(true)\n $('skip16').onclick=()=>finish16()\n $('pause16').onclick=()=>{\n  e.paused=!e.paused;last=performance.now();pauseIcon16()\n }\n $('mute16').onclick=()=>{$('sound15').click();audioIcon16()}\n window.addEventListener('keydown',ev=>{\n  if(!e.active||e.after||ev.repeat||$('stage16').open)return\n  if(ev.key==='Escape'){ev.preventDefault();finish16()}\n  else if(ev.code==='Space'&&ev.target.tagName!=='BUTTON'){ev.preventDefault();$('pause16').click()}\n })\n updateLinks16(quest15.mode)\n if(window.free16&&quest15.won)new15(true)\n}\nfunction navigate16(msg){\n if(!quest15.won)return\n if(parent!==window){\n  $('stage16').close();parent.postMessage(msg,'*');return\n }\n try{\n  if(location.protocol==='file:')throw Error('offline')\n  localStorage.setItem('winter-quiet-v1','1')\n  sessionStorage.setItem('winter-landing-16',msg)\n  location.assign('./?v=17')\n }catch{\n  const n=$('notice16');n.hidden=false\n  n.textContent='Чтобы перейти в другие главы, открой игру на сайте и разреши сохранение прогресса в браузере.'\n }\n}\nfunction choose16(reset){\n if(!quest15.won)return\n stopMoving();clearInput()\n $('q16').textContent=reset?'Начать сначала?':'Куда пойдём?'\n $('placesInside16').hidden=reset\n $('restart16').hidden=!reset\n $('notice16').hidden=true\n $('stage16').showModal()\n if(reset)$('back16').focus({preventScroll:true})\n}\nfunction pauseIcon16(){\n const paused=end16.paused,s=$('pause16')\n s.setAttribute('aria-label',paused?'Продолжить':'Пауза')\n s.querySelector('svg').innerHTML=paused?'<use href=\"#movie16\"/>':'<path d=\"M8 5v14m8-14v14\" stroke-width=\"3.3\" stroke-linecap=\"round\"/>'\n}\nfunction audioIcon16(){\n $('mute16').setAttribute('aria-label',$('sound15').getAttribute('aria-label'))\n $('mute16').querySelector('use').setAttribute('href',$('sound15').querySelector('use').getAttribute('href'))\n}\nfunction startEnd16(replay){\n const q=quest15,e=end16\n if(!q.won)return\n if(e.opened)e.kids.reset()\n clearInput();stopMoving();mode15('busy')\n audio15.arm();audio15.score(-1)\n q.action=null;q.result='win';q.stage=4;q.gifts=1;q.wake=0\n $('iris15').style.opacity=0\n $('title16').hidden=true;$('cinema16').hidden=false\n $('progress16').firstElementChild.style.transform='scaleX(0)'\n Object.assign(e,{active:true,paused:false,clock:0,after:false,opened:false,lastDraw:-1,level:0,initial:true})\n $('curtain16').style.background='#061022'\n $('curtain16').style.opacity='1'\n pauseIcon16();audioIcon16()\n if(replay||snow15.trace.length<2){\n  snow15.reset();snow15.step(-1.465,3.015,-.7,1.9);snow15.step(-.7,1.9,-.25,1.45);snow15.step(-.25,1.45,.04,.55)\n  snow15.reveal(elapsed-5)\n }\n family15.tick(elapsed,0);presents15.tick(elapsed,1);floor15.tick(elapsed,0,false,false);snow15.tick(elapsed)\n e.flight??=makeFlight16()\n e.kids??=makeKids16()\n e.duration=e.flight.duration+e.kids.duration\n document.title='С Новым годом! · Ёлочные истории'\n last=performance.now()\n}\nfunction finish16(){\n const e=end16\n if(!e.active||e.after)return\n e.after=true;e.paused=false;e.lastDraw=-1;e.clock=0\n if(e.opened){e.kids.reset();e.opened=false}\n $('cinema16').hidden=true;$('title16').hidden=false\n $('greeting16').focus({preventScroll:true})\n audio15.play('win')\n dirty=true;resize();frame16(0)\n}\nfunction closeEnd16(){\n const e=end16\n if(e.opened)e.kids.reset()\n e.active=e.opened=e.paused=false\n $('cinema16').hidden=true;$('title16').hidden=true\n $('curtain16').style.opacity='0'\n document.title='Тихая ночь · Ёлочные истории'\n resize();updateCamera();dirty=true;last=performance.now()\n}\nfunction frame16(dt){\n const e=end16\n if(!e.active)return\n if(!e.paused&&!e.initial)e.clock+=dt\n e.initial=false\n if(e.after){\n  // Conserve power on the greeting screen, where only snow and sparks move.\n  if(!dirty&&e.clock-e.lastDraw<(soft?.68:.079))return\n  e.flight.postcard(e.clock);wishes16(e.clock);e.lastDraw=e.clock;dirty=false\n  return\n }\n if(e.paused&&!dirty)return\n const t=e.clock,split=e.flight.duration\n if(t>=e.duration){finish16();return}\n if(dt>.062)e.level=Math.min(8,e.level+1)\n else if(dt<.031)e.level=Math.max(0,e.level-.07)\n const target=e.level>4?Math.min(.5,390000/maxPixels):mobile?.8:.83\n if(quality!==target){budget=Math.floor(target*maxPixels);quality=target;resize()}\n const fade=s=>smoothStep(clamp(s,0,1))\n const v=$('curtain16')\n v.style.background=t<split-1?'#061022':t<split+1?'#fff5da':'#061126'\n v.style.opacity=''+Math.max(1-fade(t/.48),fade(1-Math.abs(t-split)/.46),fade(1-(e.duration-t)/.52))\n $('progress16').firstElementChild.style.transform='scaleX('+(t/e.duration)+')'\n if(!e.paused)audio15.score(t)\n if(t<split)e.flight.tick(t)\n else{\n  e.opened=true;e.kids.tick(t-split)\n  draw(elapsed+t,true)\n }\n dirty=false\n}\nfunction wishes16(t){\n const can=$('sparkles16'),g=can.getContext('2d'),w=page17.w,h=page17.h\n const dpr=Math.min(devicePixelRatio,1.5)\n if(can.width!==Math.floor(w*dpr)||can.height!==Math.floor(h*dpr)){\n  can.width=Math.floor(w*dpr);can.height=Math.floor(h*dpr)\n }\n g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h)\n if(soft)t=1\n const a=(i,j)=>{const u=sin(21*i+87.17*j)*7919.12;return u-Math.floor(u)}\n for(let i=0;i<78;i++){\n  const phi=i*5.7+t*.96,px=(a(i,0)*w+16*sin(phi*.61)+w)%w,py=((a(i,2)+t*.017*(1+a(i,1)))%1)*h\n  const size=(.7+a(i,4)**4*4.85)*(.82+.18*cos(phi))\n  if(w>h*1.08?px>w*.515&&px<w*.927&&py>h*.165&&py<h*.87:py>h*.421&&py<h*.96&&px>w*.1&&px<w*.9)continue\n  g.save();g.translate(px,py);g.globalAlpha=.39+.28*sin(phi*.93)\n  g.fillStyle=i%3?'#ffc769':'#fffddd';g.shadowBlur=size*1.6;g.shadowColor='#ffc768'\n  g.beginPath()\n  for(let n=0;n<8;n++){\n   const k=n%2?.28*size:size\n   g.lineTo(k*cos(pi*n/4),k*1.27*sin(pi*n/4))\n  }\n  g.closePath();g.fill();g.restore()\n }\n}\n\n;\nfunction guide(dt){\n let p=person,g=goal;\n if(!g){\n  if(visit>=0){\n   rest-=dt;\n   if(journey[visit][6]==='slide'&&rest<1.85)wantOpen=true;\n   if(rest<=0)nextStop()\n  }\n  return\n }\n const route=g.path;\n while(route.length&&hypot(route[0][0]-p.x,route[0][1]-p.z)<1e-5)route.shift();\n if(route.length){\n  let x=p.x,z=p.z,total=0,aimX=x,aimZ=z;\n  for(let [X,Z] of route){\n   let len=hypot(X-x,Z-z);\n   if(total<.61){let k=Math.min(1,(.61-total)/len);aimX=x+(X-x)*k;aimZ=z+(Z-z)*k}\n   total+=len;x=X;z=Z\n  }\n  let facing=Math.atan2(p.x-aimX,p.z-aimZ),pitch=quest15.mode==='play'?-.684:-.128;\n  if(g.angles){\n   let f=smoothStep(clamp(1-total/(visit>=0?1.32:1.06),0,1));\n   facing+=gap(g.angles[0],facing)*f;pitch+=(g.angles[1]-pitch)*f\n  }\n  steer(facing,pitch,dt,visit>=0?4.1:5.7);\n  let speed=Math.min(quest15.mode===\"play\"?.73:visit>=0?1.17:1.85,Math.sqrt(4*total));\n  if(Math.abs(gap(facing,p.yaw))>1.37)speed*=.131;\n  g.speed+=clamp(speed-g.speed,-dt*3.4,dt*2.59);\n  let step=g.speed*dt;\n  while(step>0&&route.length){\n   let [X,Z]=route[0],len=hypot(X-p.x,Z-p.z);\n   let k=Math.min(1,step/(len||.00001)),nx=p.x+(X-p.x)*k,nz=p.z+(Z-p.z)*k;\n   if(!canWalk(nx,nz)){\n    if(canWalk(nx,nz,true)){wantOpen=true;break}\n    stopMoving();return\n   }\n   p.x=nx;p.z=nz;step-=len;if(k===1)route.shift()\n  }\n }else{\n  if(g.angles){\n   let [y,a]=g.angles;steer(y,a,dt,5.3);\n   if(Math.abs(gap(y,p.yaw))>.014||Math.abs(p.pitch-a)>.008)return;\n   p.yaw=y;p.pitch=a\n  }\n  current=g.id;goal=null;\n  rest=visit>=0?(g.act?3.5:visit===0?.85:1.71):0;\n  if(g.act==='slide')wantOpen=false;\n  refresh()\n }\n}\nfunction walkBy(side,fwd){\n const p=person,dx=side*cos(p.yaw)-fwd*sin(p.yaw),dz=-side*sin(p.yaw)-fwd*cos(p.yaw);\n let n=Math.max(1,Math.ceil(hypot(dx,dz)/.025));\n for(let j=0;j<n;j++){\n  if(canWalk(p.x+dx/n,p.z))p.x+=dx/n;\n  if(canWalk(p.x,p.z+dz/n))p.z+=dz/n\n }\n}\nfunction tick(dt){\n const p=person,down=k=>+keys.has(k);\n elapsed+=dt;\n if(hintEnd&&elapsed>hintEnd)hideHint();\n if(pinTime>0&&elapsed>=pinTime){$('pin').hidden=true;pinTime=0}\n if(goal||visit>=0)guide(dt);\n let turn=down('ArrowLeft')-down('ArrowRight'),side=down('KeyD')-down('KeyA')+joyX;\n let forward=down('KeyW')+down('ArrowUp')-down('KeyS')-down('ArrowDown')+joyZ;\n if(turn||side||forward||Math.abs(scroll)>.006){\n  p.yaw+=turn*dt*1.86;\n  let k=(quest15.mode==='play'?(keys.has('ShiftLeft')?1.49:.855):keys.has('ShiftLeft')?2.16:1.39)*dt/Math.max(1,hypot(side,forward)),step=scroll*(1-Math.exp(-8*dt));\n  scroll-=step;walkBy(side*k,forward*k+step)\n }\n if(!safeSlide())wantOpen=true;\n phase=clamp(phase+(wantOpen?1:-1)*dt*1.08,0,1);\n sliding.position.x=-.18+1.015*smoothStep(phase)\n}\nfunction updateCamera(){let p=person;C.position.set(p.x,p.y,p.z);C.rotation.set(p.pitch,p.yaw,0,'YXZ')}\nlet previousArea=-1,prevDoor=-1,quality=1,slow=0;\nconst maxPixels=budget;\nfunction frame(now){\n requestAnimationFrame(frame);\n let dt=last?Math.min(.185,(now-last)/1000):.016;last=now;\n if(document.hidden||$('plan').open||$('manual').open)return;\n if(end16.active){frame16(dt);return}\n frame15(dt);\n if(end16.active){frame16(0);return}\n let room=placeOf(person.x,person.z),panel=+nearBedroom()+2*(+wantOpen);\n if(previousArea!==room||prevDoor!==panel){previousArea=room;prevDoor=panel;refresh()}\n let active=!!quest15.action||!!goal||!!thumb||keys.size>0||Math.abs(scroll)>.006||phase!==(wantOpen?1:0)||dirty;\n if(active)hot=elapsed+.145;\n const moving=active||elapsed<hot;\n if(!active&&!still&&elapsed-lastPose<(soft||slow>4?.215:.09))return;\n if(dt>.057&&lastPose>0)slow=Math.min(8,slow+1);\n if(active&&dt<.026)slow=Math.max(0,slow-.06);\n let target=moving?(slow>4?Math.min(.26,245000/maxPixels):mobile?.52:.76):1;\n if(quality!==target){quality=target;budget=Math.floor(maxPixels*target);resize()}\n updateCamera();visuals15();draw(elapsed,moving);dirty=false;lastPose=elapsed;still=moving;\n}\nfunction canvasDown(e){\n if(pointer||e.button!==0)return;\n let skip=!!goal||visit>=0;\n if(!skip||quest15.mode!=='play')stopMoving();\n pointer={id:e.pointerId,x:e.clientX,y:e.clientY,yaw:person.yaw,pitch:person.pitch,drag:false,skip};\n cv.setPointerCapture(e.pointerId)\n}\nfunction canvasMove(e){\n if(!pointer||e.pointerId!==pointer.id)return;\n let dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;\n if(!pointer.drag&&hypot(dx,dy)<4)return;\n if(pointer.skip&&!pointer.drag&&quest15.mode==='play')stopMoving();\n pointer.drag=true;\n const k=clamp(2.84/Math.min(page17.w,page17.h),.0025,.0085);\n person.yaw=pointer.yaw-dx*k;person.pitch=clamp(pointer.pitch-dy*k,-1.377,1.377);dirty=true\n}\nfunction tap(x,y){\n let p=person;updateCamera();C.updateMatrixWorld();\n let ray=new T.Raycaster();ray.setFromCamera({x:x/page17.w*2-1,y:1-y/page17.h*2},C);\n const r=ray.ray.direction;\n if(quest15.mode==='play'&&floor15.tap(ray)){quest15.near=null;refresh15();return}\n if(quest15.mode==='play'&&goal){stopMoving();refresh15();return}\n if(nearBedroom()){\n  let t=(-2.246-p.z)/r.z,X=p.x+r.x*t,Y=p.y+r.y*t;\n  if(t>0&&Y>0&&Y<2.31&&(Math.abs(X-sliding.position.x)<.54||Math.abs(X-.83)<.51)){togglePanel();return}\n }\n if(r.y>=-.064)return;\n let t=-p.y/r.y,px=p.x+r.x*t,pz=p.z+r.z*t;\n if(t>7||!roomRects.some(([a,b,c,d])=>px>=a&&pz>=b&&px<=c&&pz<=d))return;\n // A floor tap must not travel through furniture or a wall.\n if(!canWalk(px,pz)||ray.intersectObjects(suite.children,true).some(hit=>hit.distance<t-.132&&!hit.object.isPoints&&!hit.object.material.transparent))return;\n if(planWalk(null,px,pz)){\n  $('pin').hidden=false;$('pin').style.transform='translate('+(x-16)+'px,'+(y-16)+'px)';pinTime=elapsed+.365\n }\n}\nfunction canvasUp(e){\n if(pointer?.id!==e.pointerId)return;\n let fire=!pointer.drag&&(!pointer.skip||quest15.mode==='play')&&e.type==='pointerup';pointer=null;\n if(fire)tap(e.clientX,e.clientY)\n}\nfunction stickMove(e){\n if(e.pointerId!==thumb)return;\n const b=stick.getBoundingClientRect();\n let dx=e.clientX-b.left-b.width/2,dz=e.clientY-b.top-b.height/2,k=Math.max(b.width*.32,hypot(dx,dz));\n joyX=dx/k;joyZ=-dz/k;\n $('cap').style.transform='translate('+(joyX*b.width*.29)+'px,'+(-joyZ*b.width*.29)+'px)'\n}\nfunction stickUp(){thumb=null;joyX=joyZ=0;$('cap').style.transform='none'}\nfunction clearInput(){stickUp();pointer=null;keys.clear();scroll=0}\nstick.onpointerdown=e=>{if(thumb!==null)return;stopMoving();thumb=e.pointerId;stick.setPointerCapture(e.pointerId);stickMove(e)};\nstick.onpointermove=stickMove;\nstick.onlostpointercapture=stick.onpointerup=stick.onpointercancel=e=>{if(e.pointerId===thumb)stickUp()};\ncv.onpointerdown=canvasDown;cv.onpointermove=canvasMove;\ncv.onlostpointercapture=cv.onpointerup=cv.onpointercancel=canvasUp;\ncv.oncontextmenu=e=>e.preventDefault();\ncv.onwheel=e=>{e.preventDefault();if(visit>=0||goal)stopMoving();scroll=clamp(scroll-e.deltaY*.0025,-.83,.83);hideHint()}; \naddEventListener('keydown',e=>{\n if($('plan').open||$('manual').open)return;\n if(end16.active||$('stage16').open||quest15.mode==='story'||quest15.mode==='busy')return\n if(quest15.mode==='play'){\n   if(e.code==='KeyH')return\n   if(e.code==='Space'){e.preventDefault();if(!e.repeat)press15();return}\n }\n let k=e.code;if(e.metaKey||e.ctrlKey||e.altKey)return;\n if(['KeyW','KeyS','KeyA','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ShiftLeft'].includes(k)){\n  e.preventDefault();if(!keys.has(k)){stopMoving();keys.add(k)}\n }else if(!e.repeat){\n  if(k==='KeyE')togglePanel();\n  if(k==='KeyH')$('hide').click();\n  if(k==='KeyM')$('where').click();\n  if(k==='Escape'){stopMoving();if(document.body.classList.contains('clean'))$('hide').click()}\n  if(/^Digit[1-6]$/.test(k))choose(+k.slice(-1)-1)\n }\n});\naddEventListener('keyup',e=>keys.delete(e.code));addEventListener('blur',clearInput);\n\nlet pending17=0\nfunction reframe17(){\n pending17=0\n if(!measure17())return\n // A drag started before rotation must not continue with a new origin.\n clearInput();$('pin').hidden=true;pinTime=0\n resize();dirty=true;last=performance.now()\n}\nfunction queue17(){if(!pending17)pending17=requestAnimationFrame(reframe17)}\naddEventListener('resize',queue17)\naddEventListener('pageshow',queue17)\naddEventListener('orientationchange',()=>{clearInput();queue17();setTimeout(queue17,240)})\nwindow.visualViewport?.addEventListener('resize',queue17)\n\nshutter.onclick=togglePanel;run.onclick=()=>{let running=visit>=0||goal;stopMoving();if(!running)nextStop()};\n$('hide').onclick=()=>{\n let hide=document.body.classList.toggle('clean');\n $('hide').setAttribute('aria-label',$('hide').title=hide?'Показать управление':'Скрыть управление')\n};\nif(!document.fullscreenEnabled)$('full').hidden=true;\n$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{notice('Этот браузер ограничивает полноэкранный режим')}};\ndocument.addEventListener('fullscreenchange',()=>{$('full').setAttribute('aria-label',$('full').title=document.fullscreenElement?'Выйти из полноэкранного режима':'На весь экран')});\nfor(let [i,[name,icon]] of places.entries()){\n let b=document.createElement('button');b.innerHTML='<svg><use href=\"#i-'+icon+'\"/></svg>'+name;\n b.setAttribute('aria-label',name);b.onclick=()=>choose(i);b.title=name+' · '+(i+1);nav.appendChild(b)\n}\nfunction drawMap(){\n const left=x=>Math.round(x*37+156),top=z=>Math.round(z*37+217);\n\n let html='<path class=\"zone\" d=\"M8 39H113V134H131V129H118V4H221V129H168V134H244V252H249V112H362V308H249V287H244V317H133V337H67V183H8Z\"/>';\n html+='<g class=\"mats\"><rect x=\"132\" y=\"146\" width=\"79\" height=\"114\"/><rect x=\"276\" y=\"167\" width=\"74\" height=\"94\" rx=\"6\"/></g><g class=\"outline\">';\n for(let [a,b,c,d] of barriers.slice(22)){\n  if(c-a<.16||d-b<.16)continue;\n  let w=left(c)-left(a),h=top(d)-top(b);\n  html+='<rect x=\"'+left(a)+'\" y=\"'+top(b)+'\" width=\"'+w+'\" height=\"'+h+'\" rx=\"'+(w<22?6:2)+'\"/>'\n }\n html+='<circle cx=\"108\" cy=\"254\" r=\"20\" fill=\"#476e61\"/><path d=\"M108 236l5 8 11 2-8 9 2 11-10-4-10 4 2-11-8-9 11-2Z\" fill=\"#749486\"/><path d=\"M168 134h37m39 153h35\" stroke=\"#f7e5cd\" stroke-width=\"3\"/></g>';\n const points=[[101,305,56],[107,227,56],[165,188,47],[61,86,67],[172,71,78],[307,218,82]];\n points.forEach(([x,y,w],i)=>{html+='<g class=\"mark\" role=\"button\" tabindex=\"0\" data-id=\"'+i+'\" transform=\"translate('+x+' '+y+')\"><rect class=\"tag\" x=\"'+(-w/2)+'\" y=\"-14\" width=\"'+w+'\" height=\"28\" rx=\"13\"/><text y=\"4.3\">'+places[i][0]+'</text></g>'});\n html+='<g class=\"me\" transform=\"translate('+left(person.x)+' '+top(person.z)+') rotate('+(-person.yaw*180/pi)+')\"><circle r=\"10\" stroke=\"#ffdfa1\" fill=\"#2b2321\"/><path d=\"M0 -7L5 5 0 2 -5 5Z\" fill=\"#ffdfa1\" stroke=\"none\"/></g>';\n chart.innerHTML=html;chart.querySelectorAll('.mark').forEach(el=>{\n  el.onclick=()=>choose(+el.dataset.id);el.onkeydown=e=>{if(e.code==='Enter'||e.code==='Space'){e.preventDefault();el.onclick()}}\n })\n}\nfor(const type of ['pointerdown','pointermove','pointerup','wheel'])cv.addEventListener(type,e=>{\n if(!['play','free'].includes(quest15.mode)){e.preventDefault();e.stopImmediatePropagation()}\n},{capture:true,passive:false});\nfor(let [id,trigger] of [['manual','help'],['plan','where']]){\n let dlg=$(id);$(trigger).onclick=()=>{clearInput();hideHint();if(id==='plan')drawMap();dlg.showModal()};\n dlg.querySelector('button').onclick=()=>dlg.close();\n dlg.onclick=e=>{if(e.target===dlg){let b=dlg.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dlg.close()}}\n}\ninit15();refresh();updateCamera();visuals15();draw(0);dirty=false;lastPose=0;\nnotice(mobile?'Проведи пальцем, чтобы осмотреться':'Тяни мышью для обзора · WASD для ходьбы',6.5);\nwindow.removeEventListener('error',reportFailure);\ncv.addEventListener('webglcontextlost',reportFailure,{once:true});\n$('intro').style.opacity=0;setTimeout(()=>$('intro').hidden=true,600);\ninit16()\n$('leave14').onclick=()=>parent.postMessage('home14:exit','*')\n\n// With nested, cross-origin frames under a CSS quarter turn, a synthetic mouse\n// click may be transformed twice. Touch coordinates in the child remain local.\n// Preserve scrolling, drags and multi-touch. Only activate a button that both\n// the press and release hit, and suppress its emulated follow-up click.\nif (window.top!==parent) {\n let tap18\n const find18=t=>document.elementFromPoint(t.clientX,t.clientY)?.closest('button,[role=\"button\"]')\n document.addEventListener('touchstart',ev=>{\n   const t=ev.touches[0]\n   const b=ev.touches.length===1 && find18(t)\n   tap18=b && {b,x:t.clientX,y:t.clientY}\n },{capture:true,passive:true})\n document.addEventListener('touchcancel',()=>tap18=null,{capture:true,passive:true})\n document.addEventListener('touchend',ev=>{\n   const tap=tap18\n   tap18=null\n   if(!tap||!ev.cancelable||ev.defaultPrevented||ev.touches.length)return\n   const t=ev.changedTouches[0]\n   ev.preventDefault()\n   if(!tap.b.disabled&&find18(t)===tap.b&&Math.hypot(tap.x-t.clientX,tap.y-t.clientY)<14){\n    if(tap.b.click)tap.b.click()\n    else tap.b.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true}))\n   }\n },{capture:true,passive:false})\n const notify18=()=>parent.postMessage('home18:'+(document.querySelector('dialog[open]')?'modal':document.body.dataset.state||'story'),'*')\n new MutationObserver(notify18).observe(document.body,{attributes:true,subtree:true,attributeFilter:['data-state','open']})\n notify18()\n}\n\n\nwindow.ready=true;requestAnimationFrame(frame);\nif(window!==parent)parent.postMessage('home14:ready','*');\n</script>\n</body></html>\n";
onresize();go(0)
if(travel16.landing!==null)jump16(travel16.landing)
R.setAnimationLoop(now=>{
 try{draw(now)}
 catch(err){graphicsFailure();console.error(err)}
})

