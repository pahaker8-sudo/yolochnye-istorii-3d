const T=THREE
document.body.insertAdjacentHTML('beforeend',`<div id="sceneUI" inert><header><small id="sub"></small><h1 id="title1"></h1></header>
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
function frameArt11(){
 if(!painting)return
 const top=document.querySelector('#focus11').getBoundingClientRect().bottom+9
 const bottom=tools.getBoundingClientRect().top-10
 const height=Math.max(60,bottom-top),width=Math.max(94,innerWidth-(innerWidth>530?154:62))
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
 tools.textContent='';nav.textContent=''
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
R.setSize(innerWidth,innerHeight);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix();dirty=true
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
if(held<0)hint.textContent=index===10?'Проход остаётся открытым. Вернуться можно через шкаф.':index===9?'Нажмите на тумблер справа от шкафа':index===7?'Нажмите на корешок книги, чтобы снять её с полки':index===3?'Нажмите на игрушку, чтобы взять её в руки':index===2?'Нажмите на игрушку, чтобы снять её с ветки':'WASD или джойстик — ходьба • Потяните для обзора'
wheelSpeed=0;route=path;destination=b;walkZoom=1;active=index;dirty=true
document.querySelectorAll('#nav button').forEach((el,j)=>el.classList.toggle('on',index===j))
title1.textContent=index>=0?titles[index]:'По мастерской'
if(held<0)sub.textContent=index===0?'✦  ЁЛОЧНЫЕ ИСТОРИИ  ✦':'✦  ПРОГУЛКА  ✦'
}
const titles=['Тайна мастерской','Стол мастера','Праздничная ёлка','Подарочные наборы','Подарочные пакеты','У камина','Мастерская сверху','Книжный шкаф','Зимнее окно','Выключатель','Тайная комната']
function stop(){vx=vz=wheelSpeed=turnLean=pace=sway=walkingAmount=0;keys.clear();stick=[0,0];knob.style.transform='';joyId=null;drag=null}
function reset(){
 if(walking&&inPost12()&&held<0){if(!mail12.motion&&!mail12.cross){walkZoom=1;stop();endTrip();driveTo(zones[mail12.out?15:10],mail12.out?15:10)}return}
if(reading7){spinX=.025;spinY=reading7.angle>.5?0:.235;gripZoom=1;dirty=true;return}
if(held>=0){if(viewing){gripZoom=1;spinX=spinY=0;dirty=true}else toTree();return}
if(walking&&id<0){endTrip();Object.assign(player,zones[0]);active=0;walkZoom=1;viewUI()}
az=0;el=id>=0?0:.32;mag=1;dirty=true}
function zoom(n){if(viewing){gripZoom=clamp(gripZoom*n,.68,1.72);dirty=true;return}if(walking&&id<0)walkZoom=T.MathUtils.clamp(walkZoom*n,.88,2.65);else mag=T.MathUtils.clamp(mag*n,.72,3);dirty=true}
function viewUI(){
mail12.last=''
nav.textContent='';sub.textContent=walking&&active!==0?'✦  ПРОГУЛКА  ✦':'✦  ЁЛОЧНЫЕ ИСТОРИИ  ✦'
title1.textContent=titles[walking?active:6]||'По мастерской'
hint.textContent=walking?(matchMedia('(pointer:coarse)').matches?'Джойстик — ходьба • Смахните для поворота • Коснитесь игрушки':'WASD — идти   ·   Потяните мышью для обзора   ·   Возьмите игрушку со стола'):'Вращайте комнату мышью • Нажмите на игрушку'
if(walking&&active===7)hint.textContent='Нажмите на корешок книги, чтобы снять её с полки'
labels.slice(0,door10.open?11:10).forEach((s,j)=>btn(s,()=>{if(j==6)go(6);else if(!walking)go(j);else driveTo(zones[j],j)},walking?j===active:j==6))
}
function returnToRoom(){
if(resumeWalk){let a=active;go(a>=0?a:0,-1,true)}else go(6)
}
function go(l,i=-1,keep=false){
if(door10.opening||l===10&&!door10.open)return
endPaint11()
if(i>=0&&id<0)resumeWalk=walking
stop();endTrip();walking=i<0&&l!=6
if(!first&&canvas.animate)canvas.animate([{opacity:.4},{opacity:1}],{duration:270})
first=false;loc=l;id=i;painting=false;tools.textContent='';undo=[];show.clear();room.visible=i<0;nav.textContent=''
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
handRig.scale.setScalar(scale)
handRig.position.set(close?0:a*1.95-.075*sway*sin(stepCycle+.3), (close?.045:-1.12)-1.75*(1-v)+.052*sway*sin(stepCycle*2-.55),0)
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
 const r=reading7
 nav.textContent=''
 const open=r.angle>.5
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
 readerRig7.scale.setScalar(startScale+(fit*gripZoom-startScale)*bring)
 readerRig7.position.set(point.x*3*a*(1-bring),point.y*3*(1-bring)+.21*sin(pi*bring)+.055*bring,0)
 readerObject7.quaternion.copy(r.startQ).slerp(q,bring)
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
nav.textContent='';sub.textContent=viewing?'✦  В РУКАХ  ✦':'✦  ВЫБЕРИТЕ ВЕТКУ  ✦'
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
 moon9.querySelector('span').textContent=won?'Квест пройден':m.visited?'Поляна  ·  '+score13()+'/2':m.sent===3?'Портал открыт':'Подарки  ·  '+m.sent+'/3'
 moon9.querySelector('em').textContent=won?'Итог':m.visited?score13()+'/2':m.sent===3?'Портал':m.sent+'/3'
 moon9.classList.toggle('done9',won||m.sent===3)
 moon9.title=m.visited?'Огни поляны':'Полярная почта'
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
 if(door10.open)return badge12()
 const won=door10.open,n=clueCount9()
 moon9.querySelector('span').textContent=won?'Квест пройден':quest8.bits===15?'Лунная печать':n?'Квест  ·  '+n+'/3':'Начать квест'
 moon9.querySelector('em').textContent=won?'Итог':quest8.bits===15?'Печать':n?n+'/3':'Квест'
 moon9.classList.toggle('done9',won)
 moon9.title=won?'Проход за шкафом открыт':quest8.bits===15?'Лунная печать найдена':'Тайна мастерской'
}
badge9()
function replay9(){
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
moon9.onclick=openJournal9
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
if(lock10.open||journal9.open||workshop.failed()||!firstDraw&&!workshop.playing())return
let dt=clamp((now-tick)*.001,0,.135);tick=now
if(walking&&!viewing&&!fuel8&&!door10.opening&&!mail12.cross&&!mail12.motion)update(dt);swing(now);lightRoom10(now);animateHearth8(now)
if(walking&&!viewing&&(destination||walkingAmount>.18||drag||keys.size||Math.hypot(...stick)>0)){stable=now;lod(true)}
else if(!walking||now-stable>150)lod(false)
if(!dirty&&(id>=0||viewing&&now-handStart>640||now-prevTime<(cpu?145:45)))return
dirty=false;prevTime=now
let a=C.aspect
if(id<0&&!viewing&&!mail12.out)weather(now*.001)
C.fov=walking?clamp((a<.83?(active===10||mail12.out&&(active===19||active===15)?90:active===11?84:active===5&&!fuel8?87:78):65)/walkZoom,24,90):42;C.updateProjectionMatrix()
if(walking){
pan12(now);let swingSide=sway*.03*sin(stepCycle)
C.position.set(player.x+cos(player.yaw)*swingSide,eye+sway*(.026*sin(2*stepCycle)+.004*sin(4*stepCycle)),player.z-sin(player.yaw)*swingSide)
C.rotation.set(player.pitch+sway*.003*cos(stepCycle*2),player.yaw+sway*.003*sin(stepCycle),still?0:turnLean+.005*sway*sin(stepCycle),'YXZ')
}else if(painting){artView11()}else if(id>=0){let dist=Math.max(5.7,2.77/a)/mag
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
onresize=()=>{resizeViewport();frameArt11()}
canvas.onpointerdown=e=>{
if(fuel8){useFixture8(e.clientX,e.clientY);return}
if(mail12.motion||mail12.cross||door10.opening||lock10.open||journal9.open||drag||reading7&&reading7.phase!=='hold')return
canvas.setPointerCapture(e.pointerId);if(painting){stroke(e,true);return}
endTrip();drag=[e.clientX,e.clientY,viewing?spinY:walking?player.yaw:az,viewing?spinX:walking?player.pitch:el,e.pointerId]}
canvas.onpointermove=e=>{if(painting&&e.buttons){stroke(e,false);return}if(!drag||drag[4]!=e.pointerId)return
let dx=e.clientX-drag[0],dy=e.clientY-drag[1]
if(viewing){spinY=drag[2]+dx*.013;spinX=drag[3]+dy*.011;dirty=true;return}
if(walking){
let scale=(e.pointerType=='touch'?.006:.004)/walkZoom
player.yaw=drag[2]-dx*scale;player.pitch=clamp(drag[3]-dy*scale,-1.47,1.37)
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
  cube(x,(base+eave)/2,z-d*.5,w,body,d,cedar)
  for(let i=0;i<Math.floor(body/.22);i++){
   const h=base+.12+i*.22
   cube(x,h,z+.02,w+.106,.205,.117,mix(cedar,log,.28+.37*rnd()))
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
 cube(doorX,1.938,Z+.152,1.576,2.426,.154,oak)
 cube(doorX,1.919,Z+.247,1.287,2.346,.084,pineDark)
 cube(doorX,2.478,Z+.303,.918,.821,.078,glass)
 cube(doorX,2.478,Z+.349,.044,.83,.035,oak)
 cube(doorX,2.478,Z+.349,.92,.043,.035,oak)
 halo(doorX,2.478,Z+.382,1.65,rgb(0xff9530,.7))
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
 nav.textContent=''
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
   if(v)driveTo({x:clamp(v.x,35.04,44.96),z:clamp(v.z,-5.95,5.92)})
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
  if(!m.field){
   m.field=glade12(S);m.field.position.set(40,0,0);create13(m.field)
   m.returnGate=gateway12(m.field,true)
   m.returnGate.position.set(0,.01,5.8);m.returnGate.rotation.y=pi
  }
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
  home:score13()===2?'Все подарки отправлены. На поляне горят огни упряжки, а снеговик встречает гостей. С Новым годом!':'Портал ведёт на поляну. Под северным сиянием ждут снеговик и три оленя. Разгадано загадок на поляне — '+score13()+' из 2.'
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
 return {x:40,z:r<.797?4.94:4.45,yaw:r<.797?clamp(.65-r*.79,.04,.39):0,pitch:-.192}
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
 if(Math.abs(x)>=5.03||Math.abs(z)>=6.04)return false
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
 const s=snow13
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
 store13();ui13()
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
 if(a){
  dirty=true
  if(t===1)finish13(a,now)
 }
}
function ui13(){
 const m=mail12,s=snow13
 // Stopping a walk midway must not let the next button move objects remotely.
 const j=active>=18&&!destination&&zones[active]&&Math.hypot(player.x-zones[active].x,player.z-zones[active].z)>.44?-1:active
 const busy=m.motion||m.cross,taken=s.hand>=0,team=lit13(),done=dressed13()
 const key=['field',j,!!destination,m.motion?.type||'',!!m.cross,s.hand,s.choice,...s.items,...s.slots].join('/')
 if(key===m.last)return true
 m.last=key
 const say=(name,text)=>{title1.textContent=name;hint.textContent=text}
 sub.textContent='✦  ОГНИ ПОЛЯНЫ  ·  '+score13()+' / 2  ✦'
 nav.textContent=''
 const act=(label,fn,primary=false)=>btn(label,()=>{if(!m.motion&&!m.cross&&m.out)fn()},primary)
 const walk=(name,index,on=false)=>act(name,()=>visit13(index),on)
 const back=()=>walk('На поляну',15)
 if(busy){say(m.motion?.label||'Северное сияние','');return true}
 if(destination){
  say(titles[j]||'По снегу',s.choice?'Кто встанет следом за вожаком?':'')
  act('Остановиться',()=>{stop();endTrip();m.last='';ui13()})
  return true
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
  if(done)walk('К саням',19,true)
  back()
 }else if((j===24||j===25)&&team){
  say(titles[j],j===24?'Искры бегут от рогов к упряжи.':'Три коробки готовы к долгой дороге.')
  if(j===24)walk('К подаркам',25,true)
  else walk('К вожаку',24,true)
  walk('Вся упряжка',19)
  back()
 }else if(j===19){
  const pair=s.slots.every(Boolean)
  say(team?'Упряжка сияет!':pair?'Огни не зажглись':'Оленья упряжка',team?'От самых высоких рогов к самым маленьким бежит золотая искра.':pair?'Чем ближе к саням, тем ниже должны быть рога.':'Впереди вожак. Чем ближе к саням, тем короче след.')
  if(!s.slots.includes(2))walk('К оленю слева',23,true)
  if(!s.slots.includes(1))walk('К оленю справа',22,true)
  if(pair&&!team)act('Поменять местами',swap13,true)
  if(team){
   walk('К вожаку',24,true)
   walk('К подаркам',25)
  }
  back()
 }else{
  say(score13()===2?'Поляна сияет!':'Северное сияние',score13()===2?'Снеговик нарядился, упряжка сияет. С Новым годом!':team?'Олени ждут. А кто остался без зимнего наряда?':done?'Снеговик готов. Кто повезёт подарки?':'Кому нужна шляпа? Чьи рога зажгутся в ночи?')
  walk('Снеговик'+(done?' ✓':''),18,!done)
  walk('Упряжка'+(team?' ✓':''),19,!team)
  act('На почту',()=>act12())
 }
 return true
}
function touch13(ray,key){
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
 head.textContent=confirm?'Начать на поляне заново?':a&&b?'Поляна сияет!':'Огни поляны'
 body.classList.remove('story9')
 const progress=['Снеговик  ·  '+s.items.filter(Boolean).length+' из 2','Упряжка  ·  '+(b?'сияет':s.slots.every(Boolean)?'проверь порядок':(1+s.slots.filter(Boolean).length)+' из 3')]
 body.textContent=confirm?'Ведро и морковка вернутся на место, олени разбегутся по поляне. Подарки останутся в мешке, а портал будет открыт.':a&&b?'Снеговик кивнул ведёрком. От рогов вожака до самых саней пробежала золотая искра. Теперь подарки точно найдут дорогу!':(!a?'Три снежных шара, два уголька. Чего не хватает от макушки до шарфа? ':'')+(!b?'Вожак видит всех сверху. Кто первым за ним оставит след, а кто будет ближе к подаркам?':'')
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
  button('Продолжить',leave,true)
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

onresize();go(0)
R.setAnimationLoop(now=>{
 try{draw(now)}
 catch(err){graphicsFailure();console.error(err)}
})

