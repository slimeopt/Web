// Slime Protect — Lua script hosting with optional key system.
// Set the ADMIN_PASSWORD environment variable (12+ characters).
// Optional variable "ALLOWED_UA": regex for your executor's User-Agent (default "roblox").
const PAGE = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Slime Protect — Protect your Lua scripts</title>
<meta name="description" content="Slime Protect hosts and protects your Lua scripts with private loader links, a key system, High Protection, and Hubs that combine scripts into one loader.">
<meta property="og:title" content="Slime Protect">
<meta property="og:description" content="Protect your Lua scripts with private loaders, keys, High Protection, and one-loader Hubs.">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary">
<meta name="theme-color" content="#040706">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='22' fill='%230b0f0d'/%3E%3Cpath d='M50 12 82 24v24c0 20-13 34-32 40C31 82 18 68 18 48V24z' fill='none' stroke='%2334d399' stroke-width='6' stroke-linejoin='round'/%3E%3Cpath d='M50 32c6 7.6 12 14.4 12 21a12 12 0 1 1-24 0c0-6.6 6-13.4 12-21z' fill='%2334d399'/%3E%3C/svg%3E'http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='22' fill='%230b0f0d'/%3E%3Cpath d='M50 12 82 24v24c0 20-13 34-32 40C31 82 18 68 18 48V24z' fill='none' stroke='%2334d399' stroke-width='6' stroke-linejoin='round'/%3E%3Cpath d='M50 32c6 7.6 12 14.4 12 21a12 12 0 1 1-24 0c0-6.6 6-13.4 12-21z' fill='%2334d399'/%3E%3C/svg%3E">
<style>
:root{
  color-scheme:dark;
  --bg:#040706;--bg2:#0a110d;--card:#0c130f;--card2:#111a15;
  --edge:rgba(255,255,255,.09);--edge2:rgba(255,255,255,.06);
  --ink:#f2f7f4;--mut:#9fb0a6;--dim:#6d7e74;
  --slime:#4ade80;--slime-hi:#86efac;--slime-lo:#22c55e;--slime-ink:#04160b;--slime-dim:#1d6a45;
  --ease:cubic-bezier(.32,.72,0,1);--spring:cubic-bezier(.34,1.4,.4,1);
  --mono:ui-monospace,SFMono-Regular,Menlo,Consolas,"Liberation Mono",monospace;
}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html{scroll-behavior:smooth;scrollbar-color:#24332b transparent;scrollbar-width:thin}
::-webkit-scrollbar{width:10px;height:10px}
::-webkit-scrollbar-thumb{background:#223028;border-radius:99px;border:2px solid transparent;background-clip:content-box}
::-webkit-scrollbar-thumb:hover{background:#2e4237;border:2px solid transparent;background-clip:content-box}
::-webkit-scrollbar-track{background:transparent}
body{
  margin:0;min-height:100dvh;background:var(--bg);color:var(--ink);
  font:16px/1.55 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;
  -webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;overflow-x:hidden;
}
body::before{ /* glow + faint grid, fades out down the page */
  content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;
  background:
    radial-gradient(70rem 38rem at 50% -16rem,rgb(74 222 128/.16),transparent 62%),
    radial-gradient(34rem 28rem at 100% 6%,rgb(34 197 94/.07),transparent 70%),
    radial-gradient(30rem 26rem at 0% 38%,rgb(56 189 248/.045),transparent 70%),
    linear-gradient(rgb(255 255 255/.028) 1px,transparent 1px),
    linear-gradient(90deg,rgb(255 255 255/.028) 1px,transparent 1px);
  background-size:auto,auto,auto,48px 48px,48px 48px;
  -webkit-mask-image:linear-gradient(#000 0,transparent 44rem);mask-image:linear-gradient(#000 0,transparent 44rem);
}
body::after{ /* slow drifting aurora glow */
  content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;
  background:radial-gradient(40rem 24rem at 50% 0%,rgb(74 222 128/.12),transparent 70%);
  animation:aurora 12s ease-in-out infinite alternate;will-change:transform,opacity;
}
@keyframes aurora{from{transform:translateY(-2rem) scale(1);opacity:.7}to{transform:translateY(2rem) scale(1.06);opacity:1}}
[hidden]{display:none!important}
::selection{background:rgb(74 222 128/.35);color:#fff}
button{font:inherit;cursor:pointer}
:focus-visible{outline:2px solid var(--slime);outline-offset:2px;border-radius:8px}

/* ---------- top navbar ---------- */
.topbar{
  position:sticky;top:0;z-index:60;height:64px;display:flex;align-items:center;gap:12px;
  padding:0 18px;background:rgb(4 7 6/.72);border-bottom:1px solid var(--edge2);
  backdrop-filter:blur(18px) saturate(160%);-webkit-backdrop-filter:blur(18px) saturate(160%);
}
.topbar::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:1px;pointer-events:none;
  background:linear-gradient(90deg,transparent,rgb(74 222 128/.32),transparent)}
#menu{
  flex:none;width:44px;height:44px;display:grid;place-content:center;gap:5px;
  background:linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,.02));
  border:1px solid var(--edge);border-radius:13px;padding:0;
  box-shadow:inset 0 1px 0 rgb(255 255 255/.06);
  transition:border-color .25s,background .25s,transform .15s;
}
#menu:hover{border-color:rgb(74 222 128/.4);background:rgb(74 222 128/.08)}
#menu:active{transform:scale(.93)}
#menu span{display:block;width:18px;height:2px;border-radius:2px;background:#e8f5ed;transition:transform .38s var(--ease),opacity .25s}
body.drawer-open #menu span:nth-child(1){transform:translateY(7px) rotate(45deg)}
body.drawer-open #menu span:nth-child(2){opacity:0;transform:scaleX(.2)}
body.drawer-open #menu span:nth-child(3){transform:translateY(-7px) rotate(-45deg)}
.logo{display:flex;align-items:center;gap:11px;background:none;border:0;padding:6px 2px;color:var(--ink);text-align:left}
.logo .mark{
  flex:none;width:32px;height:32px;border-radius:10px;color:var(--slime-ink);display:grid;place-items:center;
  background:linear-gradient(135deg,#a7f3c0 0%,var(--slime) 45%,#1fb355 100%);
  box-shadow:0 5px 16px -2px rgb(74 222 128/.5),inset 0 1px 0 rgb(255 255 255/.45),inset 0 -1px 0 rgb(0 0 0/.15);
  transition:transform .35s var(--spring),box-shadow .25s;
}
.logo:hover .mark{transform:rotate(-8deg) scale(1.07);box-shadow:0 8px 22px -2px rgb(74 222 128/.65),inset 0 1px 0 rgb(255 255 255/.45)}
.logo b{font-size:1.04rem;font-weight:700;letter-spacing:-.025em;white-space:nowrap;color:#f4faf6}
.topnav{display:none;gap:3px;margin-left:16px;padding:4px;border:1px solid var(--edge2);border-radius:999px;background:rgb(255 255 255/.03)}
body.in .topnav{display:flex}
.topnav button{
  border:0;border-radius:999px;padding:8px 15px;background:transparent;color:var(--mut);
  font:inherit;font-size:.86rem;font-weight:600;letter-spacing:-.005em;white-space:nowrap;
  transition:background .22s,color .22s,box-shadow .22s;
}
.topnav button:hover{color:#fff;background:rgb(255 255 255/.06)}
.topnav button[aria-pressed="true"]{
  background:linear-gradient(180deg,rgb(74 222 128/.22),rgb(74 222 128/.1));color:#c9f9dc;
  box-shadow:inset 0 0 0 1px rgb(74 222 128/.3),0 4px 14px -6px rgb(74 222 128/.4);
}
@media(max-width:760px){.topnav{display:none!important}}
.top-right{margin-left:auto;display:flex;align-items:center;gap:10px;min-width:0}
@media(min-width:761px){body.in #crumb{display:none}}
#crumb{
  display:none;padding:5px 13px;border:1px solid rgb(74 222 128/.24);border-radius:999px;
  background:rgb(74 222 128/.08);color:#bbf7d0;font-size:.8rem;font-weight:600;letter-spacing:.01em;white-space:nowrap;
}
body.in #crumb{display:block;animation:fadeIn .4s ease both}
#userchip{display:none;align-items:center;gap:9px;min-width:0;padding:4px 12px 4px 4px;border:1px solid var(--edge2);border-radius:999px;background:rgb(255 255 255/.025)}
body.in #userchip{display:flex;animation:fadeIn .4s ease both}
#userchip .ava{
  flex:none;width:28px;height:28px;border-radius:50%;color:#04160b;
  background:linear-gradient(135deg,#a7f3c0,#4ade80);
  display:grid;place-items:center;font-size:.8rem;font-weight:800;text-transform:uppercase;
  box-shadow:inset 0 1px 0 rgb(255 255 255/.4);
}
#userchip .uname{color:#c9d8cf;font-size:.88rem;font-weight:600;max-width:9rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
@media(max-width:560px){#userchip .uname{display:none}#crumb{display:none!important}#userchip{padding:3px;border:0;background:none}}

/* ---------- drawer (hamburger menu) ---------- */
#overlay{
  position:fixed;inset:0;z-index:50;background:rgb(0 0 0/.66);
  backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);
  opacity:0;visibility:hidden;transition:opacity .4s ease,visibility 0s .4s;
}
body.drawer-open #overlay{opacity:1;visibility:visible;transition:opacity .4s ease}
#drawer{
  position:fixed;top:0;left:0;z-index:55;height:100dvh;width:min(330px,86vw);
  display:flex;flex-direction:column;gap:6px;padding:80px 14px calc(16px + env(safe-area-inset-bottom));
  background:linear-gradient(180deg,rgb(12 20 16/.96),rgb(5 9 7/.98));
  border-right:1px solid var(--edge);
  transform:translateX(-102%);visibility:hidden;
  transition:transform .5s var(--ease),visibility 0s .5s;
  box-shadow:40px 0 90px rgb(0 0 0/.65);
  backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);
  overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;
  -webkit-overflow-scrolling:touch;scrollbar-width:thin;
}
#drawer>*{flex:none}
body.drawer-open #drawer{transform:none;visibility:visible;transition:transform .5s var(--ease)}
input[type=radio]{width:18px;height:18px;accent-color:#34d399;vertical-align:-3px;margin-right:8px}
.drawer-label{padding:2px 12px 10px;color:var(--dim);font-size:.7rem;font-weight:700;letter-spacing:.16em;text-transform:uppercase}
.drawer-item{
  display:flex;align-items:center;gap:13px;width:100%;min-height:66px;text-align:left;
  padding:12px;border:1px solid transparent;border-radius:16px;background:transparent;color:var(--mut);
  opacity:0;transform:translateX(-18px);
  transition:opacity .4s ease,transform .45s var(--ease),background .25s,border-color .25s,color .25s;
}
body.drawer-open .drawer-item{opacity:1;transform:none}
body.drawer-open .drawer-item:nth-of-type(1){transition-delay:.07s,.07s,0s,0s,0s}
body.drawer-open .drawer-item:nth-of-type(2){transition-delay:.14s,.14s,0s,0s,0s}
body.drawer-open .drawer-item:nth-of-type(3){transition-delay:.21s,.21s,0s,0s,0s}
body.drawer-open .drawer-item:nth-of-type(4){transition-delay:.28s,.28s,0s,0s,0s}
.drawer-item:hover{background:rgb(255 255 255/.045);color:var(--ink);border-color:var(--edge2)}
.drawer-item:active{transform:scale(.985)}
.drawer-item .ic{
  flex:none;width:42px;height:42px;border-radius:12px;display:grid;place-items:center;
  background:linear-gradient(180deg,rgba(255,255,255,.07),rgba(255,255,255,.02));
  border:1px solid var(--edge);color:#d4e2d9;transition:background .25s,color .25s,border-color .25s,box-shadow .25s;
}
.drawer-item .tx{flex:1;min-width:0}
.drawer-item strong{display:block;font-size:.98rem;font-weight:650;letter-spacing:-.01em;color:inherit}
.drawer-item small{display:block;color:var(--dim);font-size:.8rem;line-height:1.4;margin-top:2px}
.drawer-item .chev{flex:none;color:#4d5e54;transition:transform .3s var(--ease),color .25s}
.drawer-item:hover .chev{transform:translateX(3px);color:var(--slime)}
.drawer-item[aria-pressed="true"]{
  background:linear-gradient(90deg,rgb(74 222 128/.14),rgb(74 222 128/.03));border-color:rgb(74 222 128/.26);color:#fff;
  box-shadow:inset 3px 0 0 var(--slime);
}
.drawer-item[aria-pressed="true"] .ic{
  background:linear-gradient(135deg,#a7f3c0,var(--slime));border-color:rgb(134 239 172/.7);color:var(--slime-ink);
  box-shadow:0 6px 16px -4px rgb(74 222 128/.55),inset 0 1px 0 rgb(255 255 255/.4);
}
.drawer-item[aria-pressed="true"] small{color:#9cc9ad}
.drawer-item[aria-pressed="true"] .chev{color:var(--slime)}
.drawer-note{
  margin:10px 2px 0;padding:13px 15px;border:1px dashed rgb(255 255 255/.14);border-radius:15px;
  color:var(--mut);font-size:.86rem;line-height:1.5;background:rgb(255 255 255/.025);
}
body.in .drawer-note{display:none}
.drawer-foot{margin-top:auto;border-top:1px solid var(--edge2);padding-top:14px;display:none}
body.in .drawer-foot{display:block}
.drawer-user{display:flex;align-items:center;gap:10px;padding:2px 10px 12px;color:var(--mut);font-size:.88rem;min-width:0}
.drawer-user .ava{
  flex:none;width:32px;height:32px;border-radius:50%;color:#04160b;display:grid;place-items:center;
  font-size:.85rem;font-weight:800;text-transform:uppercase;background:linear-gradient(135deg,#a7f3c0,var(--slime));
}
.drawer-user b{color:var(--ink);font-weight:650;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}

/* ---------- layout / cards ---------- */
.wrap{width:min(940px,100%);min-width:0;margin:0 auto;padding:30px 18px calc(64px + env(safe-area-inset-bottom))}
h1{margin:0;font-size:clamp(2.1rem,7vw,3.3rem);font-weight:800;letter-spacing:-.045em;line-height:1.04}
h2{margin:0;font-size:clamp(1.6rem,5vw,2.15rem);font-weight:750;letter-spacing:-.035em;line-height:1.1;color:#f6fbf8}
.sub{margin:10px 0 0;color:var(--mut);max-width:38rem;line-height:1.6}
.card{
  position:relative;min-width:0;max-width:100%;margin-top:20px;padding:22px;
  background:linear-gradient(180deg,rgba(19,29,23,.82),rgba(8,13,10,.94));
  border:1px solid var(--edge);border-radius:20px;
  box-shadow:0 26px 60px -22px rgb(0 0 0/.72),0 2px 8px rgb(0 0 0/.3),inset 0 1px 0 rgb(255 255 255/.055);
  animation:fadeUp .55s var(--ease) both;animation-delay:var(--d,0s);
}
.card::before{ /* hairline top highlight */
  content:"";position:absolute;left:14%;right:14%;top:-1px;height:1px;pointer-events:none;
  background:linear-gradient(90deg,transparent,rgb(255 255 255/.16),transparent);
}
section.enter .card,section.enter .toolbar{animation:fadeUp .5s var(--ease) both;animation-delay:var(--d,0s)}
label.f{display:block;margin:0 0 8px;font-size:.85rem;font-weight:650;color:#dce8e1;letter-spacing:.005em}
label.f .hint{color:var(--dim);font-weight:450}
.row{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.row+.row{margin-top:14px}
.grow{flex:1;min-width:min(220px,100%)}

/* ---------- inputs & buttons ---------- */
input,select,textarea{
  font:inherit;color:var(--ink);background:rgb(255 255 255/.035);border:1px solid var(--edge);border-radius:12px;
  padding:12px 14px;min-height:48px;width:100%;
  box-shadow:inset 0 1px 2px rgb(0 0 0/.28);
  transition:border-color .2s,box-shadow .2s,background .2s;
}
input::placeholder,textarea::placeholder{color:#586a60}
input:hover,select:hover,textarea:hover{border-color:rgb(255 255 255/.16)}
input:focus,select:focus,textarea:focus{
  outline:none;border-color:rgb(74 222 128/.55);background:rgb(5 11 8/.9);
  box-shadow:0 0 0 4px rgb(74 222 128/.13),inset 0 1px 2px rgb(0 0 0/.28);
}
select{
  appearance:none;-webkit-appearance:none;padding-right:40px;cursor:pointer;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%239fb0a6' stroke-width='2.4' stroke-linecap='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
  background-repeat:no-repeat;background-position:right 14px center;
}
select option{color:#f2f7f4;background:#0d1511}
.btn{
  position:relative;display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;
  padding:10px 18px;border-radius:12px;border:1px solid rgb(255 255 255/.11);
  background:linear-gradient(180deg,rgba(255,255,255,.075),rgba(255,255,255,.028));
  color:var(--ink);font-weight:600;font-size:.94rem;letter-spacing:-.005em;white-space:nowrap;text-decoration:none;
  box-shadow:0 1px 2px rgb(0 0 0/.35),inset 0 1px 0 rgb(255 255 255/.06);
  transition:background .2s,border-color .2s,color .2s,transform .15s,box-shadow .2s,opacity .2s;
}
.btn:hover{border-color:rgb(255 255 255/.2);background:linear-gradient(180deg,rgba(255,255,255,.11),rgba(255,255,255,.05));transform:translateY(-1px)}
.btn:active{transform:translateY(0) scale(.975)}
.btn:disabled{opacity:.55;cursor:wait;transform:none}
.btn-primary{
  background:linear-gradient(180deg,#7df0a5 0%,var(--slime) 42%,#2bbf62 100%);
  border-color:rgb(134 239 172/.65);color:var(--slime-ink);font-weight:700;
  box-shadow:0 10px 26px -8px rgb(74 222 128/.55),inset 0 1px 0 rgb(255 255 255/.45),inset 0 -1px 0 rgb(0 0 0/.18);
  text-shadow:0 1px 0 rgb(255 255 255/.25);
}
.btn-primary:hover{
  background:linear-gradient(180deg,#8ef5b1 0%,#53e289 42%,#2fcb6a 100%);border-color:rgb(134 239 172/.9);
  box-shadow:0 14px 32px -8px rgb(74 222 128/.65),inset 0 1px 0 rgb(255 255 255/.5);transform:translateY(-1px);
}
.btn-primary:active{transform:translateY(0) scale(.975);box-shadow:0 6px 18px -8px rgb(74 222 128/.5),inset 0 1px 0 rgb(255 255 255/.35)}
.btn-danger{color:#fca5a5;border-color:rgb(248 113 113/.24);background:rgb(248 113 113/.06);box-shadow:none}
.btn-danger:hover{background:rgb(248 113 113/.14);border-color:rgb(248 113 113/.45);color:#fecaca}
.btn-block{width:100%}
.spin{flex:none;width:16px;height:16px;border-radius:50%;border:2px solid rgb(0 0 0/.25);border-top-color:#000;animation:rot .7s linear infinite}
.btn:not(.btn-primary) .spin{border-color:rgb(255 255 255/.25);border-top-color:#fff}
@keyframes rot{to{transform:rotate(360deg)}}

/* ---------- login ---------- */
#loginview{padding-top:clamp(14px,6vh,64px);animation:fadeUp .6s var(--ease) both}
.hero{position:relative;text-align:center;max-width:36rem;margin:0 auto}
.hero-badge{
  display:inline-flex;align-items:center;gap:8px;margin:0 0 22px;padding:6px 14px 6px 11px;
  border:1px solid rgb(74 222 128/.22);border-radius:999px;
  background:rgb(74 222 128/.07);color:#b9f6ce;font-size:.79rem;font-weight:600;letter-spacing:.015em;
  box-shadow:inset 0 1px 0 rgb(255 255 255/.07);
}
.hero-badge .dot{width:7px;height:7px;border-radius:50%;background:var(--slime);box-shadow:0 0 0 4px rgb(74 222 128/.18);animation:pulse 2.4s ease infinite}
.hero .mark-lg{
  position:relative;isolation:isolate;width:64px;height:64px;margin:0 auto 22px;border-radius:19px;
  background:linear-gradient(135deg,#a7f3c0 0%,var(--slime) 45%,#1fb355 100%);
  color:var(--slime-ink);display:grid;place-items:center;
  box-shadow:0 18px 44px -10px rgb(74 222 128/.55),inset 0 1px 0 rgb(255 255 255/.5),inset 0 -2px 0 rgb(0 0 0/.15);
  animation:popIn .7s var(--spring) both;
}
.hero .mark-lg::before{content:"";position:absolute;inset:-16px;border-radius:32px;z-index:-1;pointer-events:none;
  background:radial-gradient(closest-side,rgb(74 222 128/.32),transparent 75%);filter:blur(4px)}
.hero h1{background:linear-gradient(180deg,#ffffff 22%,#c4f1d6 68%,#6ee7a0 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
@supports not ((-webkit-background-clip:text) or (background-clip:text)){.hero h1{color:var(--ink)}}
.hero .sub{margin:16px auto 0;max-width:31rem;font-size:1.03rem;line-height:1.62;color:#a3b5aa}
#login{
  max-width:27rem;margin:30px auto 0;text-align:left;padding:24px;border-radius:22px;
  background:linear-gradient(180deg,rgba(22,35,27,.8),rgba(7,12,9,.94));
  box-shadow:0 34px 90px -26px rgb(0 0 0/.82),0 0 0 1px rgb(255 255 255/.035),inset 0 1px 0 rgb(255 255 255/.08);
}
#login .field{margin-bottom:16px}
.pw-wrap{position:relative}
.pw-wrap input{padding-right:52px}
#pwtoggle{
  position:absolute;right:4px;top:50%;transform:translateY(-50%);width:42px;height:42px;
  display:grid;place-items:center;background:none;border:0;border-radius:10px;color:var(--dim);
  transition:color .2s,background .2s;
}
#pwtoggle:hover{color:#fff;background:rgb(255 255 255/.07)}
.or{display:flex;align-items:center;gap:14px;margin:18px 0;color:var(--dim);font-size:.82rem}
.or::before,.or::after{content:"";flex:1;height:1px;background:var(--edge2)}
.login-feats{display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:28px}
.login-feats span{
  display:inline-flex;align-items:center;gap:8px;padding:9px 15px;border:1px solid var(--edge);
  border-radius:999px;background:rgb(255 255 255/.03);color:#b3c4ba;font-size:.84rem;font-weight:600;
  box-shadow:inset 0 1px 0 rgb(255 255 255/.05);transition:border-color .2s,color .2s,background .2s,transform .2s;
}
.login-feats span:hover{border-color:rgb(74 222 128/.32);color:#e9f6ee;background:rgb(74 222 128/.06);transform:translateY(-1px)}
.login-feats svg{color:var(--slime)}

/* ---------- code editor ---------- */
.editor{
  position:relative;min-width:0;max-width:100%;margin-top:18px;border:1px solid var(--edge);border-radius:16px;overflow:hidden;
  background:#060b08;transition:border-color .25s,box-shadow .25s;
  box-shadow:inset 0 1px 0 rgb(255 255 255/.04),0 14px 34px -20px rgb(0 0 0/.85);
}
.editor:focus-within{border-color:rgb(74 222 128/.45);box-shadow:0 0 0 4px rgb(74 222 128/.11),inset 0 1px 0 rgb(255 255 255/.04)}
.editor.drag{border-color:var(--slime);box-shadow:0 0 0 4px rgb(74 222 128/.25)}
.editor.drag::after{
  content:"Drop your .lua or .txt file";position:absolute;inset:0;z-index:3;display:grid;place-items:center;
  background:rgb(3 8 5/.82);color:#d9fbe7;font-weight:650;font-size:1rem;pointer-events:none;text-align:center;padding:16px;
  backdrop-filter:blur(2px);-webkit-backdrop-filter:blur(2px);
}
.ed-tools{display:flex;align-items:center;justify-content:space-between;gap:10px;min-width:0;margin-top:18px}
.ed-tools .hint{color:var(--dim);font-size:.87rem;min-width:0}
.ed-tools+.editor{margin-top:10px}
.btn-upload{flex:none;min-height:44px;padding:9px 16px}
.file-hidden{display:none!important}
.editor-bar{
  display:flex;align-items:center;gap:10px;padding:10px 14px;
  background:linear-gradient(180deg,rgba(255,255,255,.05),rgba(255,255,255,.015));
  border-bottom:1px solid var(--edge2);color:var(--dim);font-size:.8rem;
}
.editor-bar .dots{display:flex;gap:7px}
.editor-bar .dots i{width:10px;height:10px;border-radius:50%;opacity:.9}
.editor-bar .dots i:nth-child(1){background:#ff5f57}
.editor-bar .dots i:nth-child(2){background:#febc2e}
.editor-bar .dots i:nth-child(3){background:#28c840}
.editor-bar .fname{font-family:var(--mono);color:#c9d9cf;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.editor-bar .count{margin-left:auto;flex:none;font-family:var(--mono);white-space:nowrap;color:#7c8f83}
.ed-body{display:flex;align-items:stretch;width:100%;min-width:0;max-width:100%}
.gut{
  position:relative;flex:none;width:3rem;overflow:hidden;background:rgb(255 255 255/.02);border-right:1px solid var(--edge2);
  user-select:none;
}
.gut-in{
  position:absolute;top:14px;left:0;right:0;
  font:.88rem/1.7 var(--mono);color:#43564b;text-align:right;padding-right:.75rem;
  white-space:pre;will-change:transform;
}
.ed-body textarea{
  flex:1 1 0;width:0;min-width:0;max-width:100%;height:172px;min-height:172px;max-height:65dvh;
  resize:none;border:0;border-radius:0;background:transparent;box-shadow:none;
  padding:14px 16px;font:.88rem/1.7 var(--mono);color:#e2ece6;caret-color:var(--slime);
  white-space:pre;overflow:auto;tab-size:4;
  transition:height .18s ease;scrollbar-width:thin;scrollbar-color:#32463a transparent;
}
.ed-body textarea::placeholder{color:#42544a}
.ed-body textarea::selection{background:rgb(74 222 128/.28);color:#fff}
.ed-body textarea:focus{box-shadow:none;background:transparent;border:0}
.ed-body textarea::-webkit-scrollbar{width:8px;height:8px}
.ed-body textarea::-webkit-scrollbar-thumb{background:#2c3d33;border-radius:99px;border:0}
.ed-body textarea::-webkit-scrollbar-track{background:transparent}

/* ---------- protect / projects bits ---------- */
.slug-preview{margin-top:9px;color:var(--dim);font:.82rem/1.5 var(--mono);word-break:break-all}
.slug-preview b{color:#bef7d3;font-weight:600}
#result{
  animation:popIn .5s var(--spring) both;border-color:rgb(74 222 128/.3);
  background:linear-gradient(180deg,rgba(19,44,30,.7),rgba(7,13,10,.94));
  box-shadow:0 26px 60px -22px rgb(0 0 0/.72),0 0 40px -18px rgb(74 222 128/.35),inset 0 1px 0 rgb(255 255 255/.06);
}
.result-head{display:flex;align-items:center;gap:10px;margin-bottom:12px;font-weight:700;color:#e9fbf0}
.result-head .ok{
  flex:none;width:28px;height:28px;border-radius:50%;color:var(--slime-ink);display:grid;place-items:center;
  background:linear-gradient(135deg,#a7f3c0,var(--slime));box-shadow:0 4px 14px -2px rgb(74 222 128/.55),inset 0 1px 0 rgb(255 255 255/.4);
}
.loader-input{font-family:var(--mono);font-size:.8rem;color:#dcebe2}
.toolbar{margin-top:20px;animation:fadeUp .55s var(--ease) both}
.pill{
  display:inline-flex;align-items:center;gap:9px;margin:0;padding:8px 15px;border:1px solid var(--edge);
  border-radius:999px;background:rgb(255 255 255/.03);color:#c3d3c9;font-size:.86rem;font-weight:600;
  box-shadow:inset 0 1px 0 rgb(255 255 255/.05);
}
.pill .dot{flex:none;width:8px;height:8px;border-radius:50%;background:#78897f}
.pill .dot.live{background:var(--slime);box-shadow:0 0 0 4px rgb(74 222 128/.16);animation:pulse 2.2s ease infinite}
.pill .dot.warn{background:#f59e0b;box-shadow:0 0 0 4px rgb(245 158 11/.15)}
@keyframes pulse{50%{box-shadow:0 0 0 7px rgb(74 222 128/.05)}}
.actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}
.actions .btn-primary{flex:1;min-width:150px}
@media(max-width:560px){
  .wrap{padding:20px 14px 52px}
  .card{padding:17px;border-radius:18px}
  #login{padding:19px;border-radius:20px}
  .actions .btn{flex:1;min-width:calc(50% - 5px)}
  .actions .btn-danger{flex-basis:100%}
  .row .btn{flex:1}
}

/* ---------- toast ---------- */
#msg{
  position:fixed;left:50%;bottom:calc(22px + env(safe-area-inset-bottom));z-index:80;margin:0;
  max-width:calc(100vw - 32px);padding:12px 22px;border-radius:999px;text-align:center;
  background:rgb(8 16 12/.94);border:1px solid rgb(74 222 128/.35);color:#dcfce7;
  font-weight:600;font-size:.93rem;backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);
  box-shadow:0 18px 44px -10px rgb(0 0 0/.78),inset 0 1px 0 rgb(255 255 255/.08);
  opacity:0;transform:translate(-50%,18px) scale(.96);pointer-events:none;
  transition:opacity .35s ease,transform .45s var(--spring),background .25s,color .25s,border-color .25s;
}
#msg.show{opacity:1;transform:translate(-50%,0) scale(1)}
#msg.err{background:rgb(29 8 8/.95);color:#fecaca;border-color:rgb(248 113 113/.4);box-shadow:0 18px 44px -10px rgb(0 0 0/.78),inset 0 1px 0 rgb(255 255 255/.06)}

@keyframes fadeUp{from{opacity:0;transform:translateY(16px)}}
@keyframes fadeIn{from{opacity:0}}
@keyframes popIn{from{opacity:0;transform:scale(.94) translateY(8px)}}

/* ---------- key system ---------- */
.ks-head{display:flex;align-items:center;justify-content:space-between;gap:16px}
.ks-head h3{margin:0;font-size:1.08rem;font-weight:700;letter-spacing:-.015em;display:flex;align-items:center;gap:9px;color:#f3faf6}
.ks-head h3 svg{color:var(--slime);flex:none}
.ks-head p{margin:5px 0 0;color:var(--mut);font-size:.9rem;line-height:1.5}
.switch{position:relative;flex:none;width:58px;height:34px;display:inline-block}
.switch input{position:absolute;opacity:0;width:100%;height:100%;margin:0;cursor:pointer;z-index:2}
.switch .track{position:absolute;inset:0;border-radius:999px;background:rgb(255 255 255/.07);border:1px solid rgb(255 255 255/.12);transition:background .3s,border-color .3s,box-shadow .3s}
.switch .track::after{content:"";position:absolute;top:3px;left:3px;width:26px;height:26px;border-radius:50%;background:#8b9d92;box-shadow:0 1px 3px rgb(0 0 0/.4),inset 0 1px 0 rgb(255 255 255/.35);transition:transform .35s var(--spring),background .3s}
.switch input:checked+.track{background:linear-gradient(180deg,#5fe492,#22c55e);border-color:rgb(134 239 172/.7);box-shadow:0 0 18px -2px rgb(74 222 128/.5)}
.switch input:checked+.track::after{transform:translateX(24px);background:#fff}
.switch input:focus-visible+.track{outline:2px solid var(--slime);outline-offset:2px}
.ks-body{display:grid;grid-template-rows:0fr;transition:grid-template-rows .5s var(--ease)}
.ks-body.open{grid-template-rows:1fr}
.ks-body>div{overflow:hidden;min-height:0}
.ks-inner{padding-top:6px}
.field{margin-top:16px}
.help{color:var(--dim);font-size:.86rem;line-height:1.55;margin:8px 0 0}
.help b{color:#b6c8bd}
.pills{display:flex;flex-wrap:wrap;gap:8px}
.pillbtn{
  min-height:46px;padding:10px 17px;border-radius:999px;border:1px solid var(--edge);
  background:linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,.02));color:var(--mut);
  font-weight:600;font-size:.9rem;box-shadow:inset 0 1px 0 rgb(255 255 255/.05);
  transition:background .22s,color .22s,border-color .22s,transform .15s,box-shadow .22s;
}
.pillbtn:hover{border-color:rgb(255 255 255/.2);color:#fff}
.pillbtn:active{transform:scale(.96)}
.pillbtn[aria-pressed="true"]{
  background:linear-gradient(180deg,#7df0a5 0%,var(--slime) 45%,#2bbf62 100%);border-color:rgb(134 239 172/.7);color:var(--slime-ink);font-weight:700;
  box-shadow:0 8px 20px -8px rgb(74 222 128/.55),inset 0 1px 0 rgb(255 255 255/.45);
}
.copyrow{display:flex;gap:10px}
.copyrow input{font-family:var(--mono);font-size:.84rem;color:#dcebe2}
.copyrow .btn{flex:none}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:14px}
@media(max-width:560px){.grid2{grid-template-columns:1fr}}
.keyrow{
  border:1px solid var(--edge2);border-radius:15px;padding:14px 16px;margin-top:11px;
  background:linear-gradient(180deg,rgba(255,255,255,.035),rgba(255,255,255,.012));
  animation:fadeUp .4s var(--ease) both;transition:border-color .2s,background .2s;
}
.keyrow:hover{border-color:var(--edge);background:linear-gradient(180deg,rgba(255,255,255,.05),rgba(255,255,255,.02))}
.keyrow .ktop{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.keyrow .kmasked{font-family:var(--mono);font-weight:650;font-size:.95rem;letter-spacing:.02em;color:#eef7f2}
.keyrow .kmeta{color:var(--dim);font-size:.85rem;margin-top:5px;line-height:1.6}
.keyrow .kacts{display:flex;gap:8px;margin-top:11px;flex-wrap:wrap}
.st{display:inline-flex;align-items:center;gap:6px;padding:3px 11px;border-radius:999px;font-size:.76rem;font-weight:700;letter-spacing:.01em;border:1px solid}
.st.active{color:#86efac;border-color:rgb(74 222 128/.35);background:rgb(74 222 128/.09)}
.st.expired{color:#fcd34d;border-color:rgb(245 158 11/.35);background:rgb(245 158 11/.09)}
.st.revoked,.st.banned{color:#fca5a5;border-color:rgb(248 113 113/.35);background:rgb(248 113 113/.09)}
.btn-small{min-height:42px;padding:8px 15px;font-size:.87rem;border-radius:11px}
#mkResult{animation:popIn .45s var(--spring) both}
.empty-keys{color:var(--dim);font-size:.9rem;margin:14px 0 2px}
.role-badge{display:inline-flex;padding:2px 9px;border-radius:999px;border:1px solid rgb(74 222 128/.35);background:rgb(74 222 128/.08);color:#86efac;font-size:.7rem;font-weight:700;letter-spacing:.05em;text-transform:uppercase}
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:18px}
.stat{
  position:relative;overflow:hidden;background:linear-gradient(180deg,rgba(255,255,255,.055),rgba(255,255,255,.015));
  border:1px solid var(--edge2);border-radius:15px;padding:16px 12px;text-align:center;
  transition:border-color .2s,transform .2s,background .2s;
}
.stat:hover{border-color:rgb(74 222 128/.28);transform:translateY(-2px)}
.stat b{display:block;font-size:1.5rem;font-weight:750;letter-spacing:-.03em;color:#fff;line-height:1.2}
.stat span{color:var(--dim);font-size:.72rem;font-weight:650;text-transform:uppercase;letter-spacing:.07em}
@media(max-width:560px){.stats{grid-template-columns:repeat(2,1fr)}}
.userrow{
  border:1px solid var(--edge2);border-radius:15px;padding:14px 16px;margin-top:11px;background:rgb(255 255 255/.025);
  animation:fadeUp .4s var(--ease) both;transition:border-color .2s,background .2s;
}
.userrow:hover{border-color:var(--edge)}
.userrow .utop{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.userrow .uname2{font-weight:700;font-size:1rem;color:#f1f8f4}
.userrow .umeta{color:var(--dim);font-size:.85rem;margin-top:5px;line-height:1.6;word-break:break-word}
.userrow .uacts{display:flex;gap:8px;margin-top:11px;flex-wrap:wrap;align-items:center}
.userrow .uacts select{width:auto;min-height:42px;padding:8px 36px 8px 12px;font-size:.87rem;border-radius:11px}
.setupbox{margin-top:14px;padding:15px;border:1px solid rgb(245 158 11/.3);border-radius:15px;background:rgb(245 158 11/.055)}
.setupbox.ok{border-color:rgb(74 222 128/.32);background:rgb(74 222 128/.055)}
.setupbox h4{margin:0 0 6px;font-size:.98rem;color:#fff}
.setupbox ol{margin:8px 0 0;padding-left:20px;color:var(--mut);font-size:.9rem;line-height:1.7}
.setupbox .help{margin-top:10px}
.warnline{color:#fcd34d;font-size:.89rem;margin:10px 0 0;line-height:1.55}
.okline{color:#86efac;font-size:.89rem;margin:10px 0 0;line-height:1.55}
.hp-row{
  display:flex;align-items:center;justify-content:space-between;gap:16px;margin-top:16px;padding:15px;
  border:1px solid rgb(74 222 128/.24);border-radius:15px;
  background:linear-gradient(180deg,rgb(74 222 128/.075),rgb(74 222 128/.03));
}
.hp-row h4{margin:0;font-size:.97rem;display:flex;align-items:center;gap:8px;color:#e9fbf0}
.hp-row h4 svg{color:var(--slime)}
.hp-row p{margin:4px 0 0;color:var(--mut);font-size:.86rem;line-height:1.5}
.auth-tabs{display:grid;grid-template-columns:1fr 1fr;gap:5px;padding:5px;border:1px solid var(--edge2);border-radius:15px;background:rgb(255 255 255/.03);margin-bottom:18px}
.auth-tabs button{border:0;border-radius:11px;padding:11px 8px;background:transparent;color:var(--mut);font:inherit;font-weight:650;font-size:.92rem;cursor:pointer;transition:background .25s,color .25s,box-shadow .25s}
.auth-tabs button:hover{color:#fff}
.auth-tabs button[aria-selected="true"]{
  background:linear-gradient(180deg,#7df0a5 0%,var(--slime) 45%,#2bbf62 100%);color:var(--slime-ink);font-weight:700;
  box-shadow:0 8px 20px -8px rgb(74 222 128/.5),inset 0 1px 0 rgb(255 255 255/.45);
}
.code-input{text-align:center;font-size:1.7rem!important;letter-spacing:.45em;font-weight:800;padding-left:.45em!important}
.auth-alt{margin-top:14px;text-align:center;color:var(--dim);font-size:.9rem}
.auth-alt button{background:none;border:0;color:var(--slime);font:inherit;font-weight:700;cursor:pointer;padding:4px}
.auth-alt button:disabled{color:var(--dim);cursor:default}
.verified-badge{display:inline-flex;padding:2px 9px;border-radius:999px;border:1px solid rgb(74 222 128/.35);background:rgb(74 222 128/.08);color:#86efac;font-size:.7rem;font-weight:700;letter-spacing:.05em;text-transform:uppercase}
.signup-note{
  margin-top:18px;padding:14px 16px;border:1px dashed rgb(255 255 255/.14);border-radius:14px;
  color:var(--mut);font-size:.89rem;text-align:center;line-height:1.55;background:rgb(255 255 255/.02);
}
.modal-wrap{position:fixed;inset:0;z-index:90;display:grid;place-items:center;padding:18px;background:rgb(0 0 0/.72);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
.modal{
  width:min(440px,100%);padding:24px;border-radius:22px;border:1px solid var(--edge);
  background:linear-gradient(180deg,#121d17,#090f0b);
  box-shadow:0 44px 110px -24px rgb(0 0 0/.92),inset 0 1px 0 rgb(255 255 255/.08);
  animation:popIn .4s var(--spring) both;
}
.modal h3{margin:0 0 8px;font-size:1.15rem;letter-spacing:-.015em;color:#f5fbf8}
.modal p{color:var(--mut);margin:0;line-height:1.58}
.projlist{margin-top:11px;border-top:1px dashed var(--edge2);padding-top:11px}
.projlist input{margin-bottom:9px}
.projrow{display:flex;gap:10px;align-items:flex-start;justify-content:space-between;padding:11px 13px;border:1px solid var(--edge2);border-radius:13px;background:rgb(255 255 255/.025);margin-top:8px}
.projrow .pname{font-weight:650;word-break:break-word;color:#eef7f2}
.projmeta{color:var(--dim);font-size:.82rem;margin-top:3px;line-height:1.6;word-break:break-word}
.tag{display:inline-flex;white-space:nowrap;padding:1px 8px;border-radius:999px;border:1px solid var(--edge);color:var(--mut);font-size:.69rem;font-weight:700;letter-spacing:.03em;text-transform:uppercase;margin-right:4px}
.tag.on{border-color:rgb(74 222 128/.32);color:#86efac;background:rgb(74 222 128/.07)}
.src-modal{
  width:min(900px,100%);min-width:0;box-sizing:border-box;max-height:92dvh;display:flex;flex-direction:column;padding:20px;
  background:linear-gradient(180deg,#0f1914,#070c09);
}
.src-tabs{display:flex;gap:6px;margin:12px 0 10px;padding:4px;border:1px solid var(--edge2);border-radius:13px;background:rgb(255 255 255/.03);align-self:flex-start}
.src-tabs button{border:1px solid transparent;background:transparent;color:var(--mut);font:inherit;font-weight:650;font-size:.86rem;border-radius:9px;padding:8px 15px;cursor:pointer;transition:background .2s,color .2s}
.src-tabs button:hover{color:#fff}
.src-tabs button[aria-selected="true"]{background:linear-gradient(180deg,#7df0a5,var(--slime) 45%,#2bbf62);color:var(--slime-ink);box-shadow:0 6px 16px -6px rgb(74 222 128/.5),inset 0 1px 0 rgb(255 255 255/.4)}
.src-code{
  overflow:auto;max-width:100%;min-width:0;box-sizing:border-box;border:1px solid var(--edge2);border-radius:13px;
  background:#050a07;padding:10px 0;font-family:var(--mono);font-size:.82rem;line-height:1.6;min-height:120px;flex:1;
}
.src-line{display:flex;min-width:max-content}
.src-line .ln{flex:none;width:52px;text-align:right;padding-right:14px;color:#4b5e52;user-select:none}
.src-line .lc{white-space:pre;color:#dbe7e0;padding-right:18px}
.src-actions{display:flex;gap:8px;margin-top:14px;flex-wrap:wrap}
.checkrow{display:flex;gap:11px;align-items:flex-start;margin-top:16px;padding:14px;border:1px solid var(--edge2);border-radius:14px;background:rgb(255 255 255/.03);cursor:pointer;transition:border-color .2s}
.checkrow:hover{border-color:var(--edge)}
.checkrow input{width:22px;height:22px;min-height:22px;flex:none;margin:1px 0 0;accent-color:var(--slime)}
.checkrow span{font-size:.92rem;line-height:1.5}
.pickrow{
  display:flex;gap:11px;align-items:flex-start;margin-top:10px;padding:14px;border:1px solid var(--edge2);border-radius:14px;
  background:rgb(255 255 255/.025);animation:fadeUp .4s var(--ease) both;transition:border-color .2s,background .2s,box-shadow .2s;
}
.pickrow.sel{
  border-color:rgb(74 222 128/.32);background:linear-gradient(180deg,rgb(74 222 128/.085),rgb(74 222 128/.03));
  box-shadow:inset 3px 0 0 var(--slime);
}
.pickrow.off{opacity:.55}
.pickrow input[type="checkbox"]{width:22px;height:22px;min-height:22px;flex:none;margin:1px 0 0;accent-color:var(--slime)}
.pickrow .ptx{flex:1;min-width:0}
.pickrow .pname2{font-weight:650;word-break:break-word;color:#eef7f2}
.pickrow .pmeta{color:var(--dim);font-size:.83rem;margin-top:4px;line-height:1.6;word-break:break-all}
.orderbtns{flex:none;display:flex;flex-direction:column;gap:5px}
.orderbtns button{width:34px;height:30px;border:1px solid var(--edge);border-radius:9px;background:linear-gradient(180deg,rgba(255,255,255,.07),rgba(255,255,255,.02));color:#c3d3c9;font-size:.78rem;line-height:1;transition:border-color .2s,color .2s}
.orderbtns button:hover:not(:disabled){border-color:rgb(74 222 128/.4);color:#fff}
.orderbtns button:disabled{opacity:.3}
.hubrow{
  border:1px solid var(--edge2);border-radius:15px;padding:16px;margin-top:11px;
  background:linear-gradient(180deg,rgba(255,255,255,.035),rgba(255,255,255,.012));
  animation:fadeUp .4s var(--ease) both;transition:border-color .2s;
}
.hubrow:hover{border-color:var(--edge)}
.hubrow .htop{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.hubrow .hname{font-weight:700;font-size:1.01rem;word-break:break-word;color:#f1f8f4}
.hubrow .hmeta{color:var(--dim);font-size:.85rem;margin-top:5px;line-height:1.65;word-break:break-word}
.hubrow .hacts{display:flex;gap:8px;margin-top:11px;flex-wrap:wrap}
.count-badge{display:inline-flex;flex:none;padding:3px 11px;border-radius:999px;border:1px solid rgb(74 222 128/.32);color:#86efac;background:rgb(74 222 128/.08);font-size:.76rem;font-weight:700}

/* ===== Chat + Live ===== */
.chat-badge{display:none;margin-left:7px;min-width:20px;padding:1px 6px;border-radius:999px;background:var(--slime);color:var(--slime-ink);font-size:.72rem;font-weight:800;text-align:center}
.chat-badge.show{display:inline-block}
.chat-layout{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:16px;align-items:start}
@media(max-width:860px){.chat-layout{grid-template-columns:1fr}}
.chat-card{padding:0;overflow:hidden}
.chat-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 18px;border-bottom:1px solid var(--edge2)}
.chat-head h3{margin:0;font-size:1.05rem}
.chat-head p{margin:2px 0 0;color:var(--dim);font-size:.85rem}
#chatMsgs{height:min(56dvh,560px);min-height:320px;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:14px;scrollbar-width:thin}
.chat-msg{display:flex;gap:10px;max-width:88%;animation:fadeUp .35s var(--ease) both}
.chat-msg.me{align-self:flex-end;flex-direction:row-reverse}
.chat-ava{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,#a7f3c0,var(--slime));color:var(--slime-ink);font-weight:800;font-size:.85rem;text-transform:uppercase}
.chat-bubble{min-width:0;padding:10px 13px;border-radius:16px;border:1px solid var(--edge2);background:rgb(255 255 255/.04)}
.chat-msg.me .chat-bubble{background:linear-gradient(180deg,rgb(74 222 128/.20),rgb(74 222 128/.10));border-color:rgb(74 222 128/.35)}
.chat-meta{display:flex;align-items:center;gap:7px;flex-wrap:wrap;color:var(--dim);font-size:.76rem;margin-bottom:3px}
.chat-meta b{color:#e9f6ee;font-size:.84rem}
.chat-text{white-space:pre-wrap;word-break:break-word;line-height:1.5;font-size:.95rem}
.chat-media{margin-top:8px;max-width:min(420px,100%);border-radius:13px;display:block}
img.chat-media{cursor:pointer}
video.chat-media{width:min(420px,100%);background:#000}
.chat-del{background:none;border:0;color:var(--dim);font-size:.76rem;cursor:pointer;padding:2px}
.chat-del:hover{color:#fca5a5}
.chat-empty{margin:auto;color:var(--dim);text-align:center;line-height:1.6}
.chat-composer{border-top:1px solid var(--edge2);padding:12px}
#chatPreview{display:none;align-items:center;gap:10px;margin-bottom:10px;padding:9px 12px;border:1px dashed rgb(74 222 128/.4);border-radius:12px;color:var(--mut);font-size:.87rem}
#chatPreview.show{display:flex}
#chatPreview img,#chatPreview video{width:54px;height:54px;object-fit:cover;border-radius:9px}
.chat-row{display:flex;gap:9px;align-items:flex-end}
#chatInput{flex:1;min-height:48px;max-height:120px;resize:none}
.chat-attach{flex:none;width:48px;height:48px;display:grid;place-items:center;border:1px solid var(--edge);border-radius:12px;background:rgb(255 255 255/.04);color:var(--mut);cursor:pointer;font-size:1.25rem}
.chat-attach:hover{color:#fff;border-color:rgb(74 222 128/.45)}
.live-card{margin-top:0}
.live-row{padding:12px 0;border-bottom:1px solid var(--edge2)}
.live-row:last-child{border-bottom:0}
.live-top{display:flex;align-items:center;justify-content:space-between;gap:10px}
.live-name{font-weight:700;word-break:break-word}
.live-count{flex:none;display:inline-flex;align-items:center;gap:6px;padding:3px 11px;border-radius:999px;border:1px solid rgb(74 222 128/.35);color:#86efac;background:rgb(74 222 128/.08);font-size:.78rem;font-weight:700}
.live-count.zero{border-color:var(--edge2);color:var(--dim);background:transparent}
.live-who{color:var(--dim);font-size:.84rem;line-height:1.6;margin-top:5px;word-break:break-word}
.live-who b{color:#c9f9dc;font-weight:600}

/* ===== Project cards (stats dashboard) ===== */
.proj-tools{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:18px 0 14px}
.proj-tools .grow{flex:1;min-width:180px}
.range-toggle{display:flex;border:1px solid var(--edge);border-radius:12px;overflow:hidden}
.range-toggle button{border:0;background:rgb(255 255 255/.04);color:var(--dim);font-weight:700;padding:11px 18px;cursor:pointer}
.range-toggle button.on{background:rgb(74 222 128/.22);color:#d9ffe6}
.proj-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(430px,100%),1fr));gap:16px;margin-bottom:20px}
.proj-card{border:1px solid var(--edge2);border-radius:22px;padding:22px;background:linear-gradient(180deg,rgb(255 255 255/.045),rgb(255 255 255/.015));box-shadow:0 18px 40px rgb(0 0 0/.35);animation:fadeUp .45s var(--ease) both;transition:transform .25s var(--ease),border-color .25s}
.proj-card:hover{transform:translateY(-3px);border-color:rgb(74 222 128/.4)}
.proj-card.selected{border-color:rgb(74 222 128/.65);box-shadow:0 0 0 1px rgb(74 222 128/.35),0 18px 40px rgb(0 0 0/.35)}
.proj-title{display:flex;align-items:center;gap:9px;font-size:1.28rem;font-weight:800;word-break:break-word}
.proj-title .ext{color:var(--dim);font-size:1rem}
.proj-badge{display:inline-flex;align-items:center;gap:7px;margin-top:12px;padding:6px 14px;border-radius:999px;background:rgb(255 255 255/.07);color:var(--mut);font-size:.86rem;font-weight:650}
.proj-badge.strong{background:rgb(74 222 128/.16);color:#86efac}
.proj-badge.key{background:rgb(250 204 21/.14);color:#fde68a}
.proj-stats{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:18px}
.stat-tile{border:1px solid var(--edge2);border-radius:16px;padding:16px 18px;background:rgb(0 0 0/.22)}
.stat-tile b{display:block;font-size:1.55rem;line-height:1.15}
.stat-tile span{color:var(--dim);font-size:.92rem}
.stat-tile.live b{color:#86efac}
.proj-activity{display:flex;align-items:flex-end;gap:6px;height:44px;margin-top:20px}
.proj-activity i{flex:1;border-radius:5px;background:rgb(255 255 255/.13);min-height:5px;transition:height .5s var(--ease)}
.proj-activity i.hot{background:linear-gradient(180deg,#86efac,var(--slime))}
.proj-act-label{display:flex;justify-content:space-between;color:var(--dim);font-size:.9rem;margin-top:8px}
.proj-actions{display:flex;gap:10px;margin-top:18px;flex-wrap:wrap}
.proj-actions .btn{min-height:52px;border-radius:14px;font-size:1rem}
.proj-actions .icon-btn{width:58px;padding:0;display:grid;place-items:center;font-size:1.2rem}

/* ===== Responsive: desktop / laptop / tablet / mobile ===== */
html,body{overflow-x:hidden}
img,video{max-width:100%}
@media(min-width:1500px){
  .wrap{width:min(1400px,100%);padding:40px 36px 80px}
  .proj-grid{grid-template-columns:repeat(3,1fr)}
  .chat-layout{grid-template-columns:minmax(0,1fr) 360px}
  h2{font-size:2.1rem}
}
@media(min-width:1024px) and (max-width:1499px){
  .wrap{width:min(1240px,100%);padding:36px 30px 72px}
  .proj-grid{grid-template-columns:repeat(2,1fr)}
  .chat-layout{grid-template-columns:minmax(0,1fr) 340px}
  h2{font-size:2rem}
  .hero{max-width:44rem}
  .ed-body textarea,.editor textarea{height:300px}
  #chatMsgs{height:min(62dvh,640px)}
}
@media(min-width:761px) and (max-width:1023px){
  .wrap{width:min(980px,100%);padding:30px 24px 64px}
  .proj-grid{grid-template-columns:repeat(2,1fr)}
  .chat-layout{grid-template-columns:1fr}
  .topnav button{padding:8px 11px;font-size:.9rem}
}
@media(max-width:760px){
  .wrap{padding:22px 14px calc(56px + env(safe-area-inset-bottom))}
  .proj-grid{grid-template-columns:1fr}
  .chat-layout{grid-template-columns:1fr}
  .proj-tools{gap:8px}
  .proj-tools .grow{flex-basis:100%;order:3}
  .range-toggle{margin-left:auto}
  .proj-card{padding:18px;border-radius:20px}
  .proj-stats{gap:9px}
  .stat-tile{padding:13px 14px;border-radius:14px}
  .stat-tile b{font-size:1.3rem}
  .stat-tile span{font-size:.84rem}
  .proj-actions .btn{min-height:48px;font-size:.94rem;padding:0 14px}
  .proj-actions .icon-btn{width:50px}
  .chat-msg{max-width:94%}
  #chatMsgs{height:min(54dvh,520px);min-height:280px;padding:12px}
  .chat-head,.chat-composer{padding:13px}
  input,select,textarea{font-size:16px} /* stops auto-zoom on phones */
  .toolbar.row{flex-wrap:wrap}
  .toolbar.row .grow{flex-basis:100%}
  .actions{flex-wrap:wrap}
  .actions .btn{flex:1 1 auto}
  .grid2{grid-template-columns:1fr}
  .userrow .acts,.acts{flex-wrap:wrap}
  h2{font-size:1.65rem}
  .hero h1{font-size:2.2rem}
}
@media(max-width:400px){
  .proj-actions .btn{flex:1 1 42%}
  .proj-actions .icon-btn{flex:0 0 48px}
  .stat-tile b{font-size:1.18rem}
  .chat-row{gap:7px}
  #chatSend{padding:0 14px}
  .topbar{padding:0 10px}
}
@media(hover:none){
  .proj-card:hover{transform:none}
  .btn{min-height:44px}
}

/* ===== Profile / PFP editor ===== */
.ava img,.chat-ava img{width:100%;height:100%;object-fit:cover;border-radius:50%;display:block}
.chat-ava{overflow:hidden}
#userchip{cursor:pointer}
.profile-grid{display:grid;grid-template-columns:340px minmax(0,1fr);gap:16px;align-items:start;margin-top:20px}
@media(max-width:760px){.profile-grid{grid-template-columns:1fr}}
.pfp-stage{display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center}
#pfpCanvas{width:min(260px,72vw);height:min(260px,72vw);border-radius:50%;border:3px solid rgb(74 222 128/.55);background:rgb(255 255 255/.05);cursor:grab;touch-action:none;box-shadow:0 18px 44px rgb(0 0 0/.4)}
#pfpCanvas:active{cursor:grabbing}
.pfp-zoom{width:100%;accent-color:var(--slime)}
.changes-left{display:inline-block;padding:5px 13px;border-radius:999px;background:rgb(74 222 128/.14);color:#86efac;font-weight:700;font-size:.86rem}
.changes-left.none{background:rgb(248 113 113/.14);color:#fca5a5}

/* ===== v15 design system: flat, neutral, developer-grade ===== */
:root{
  --bg:#0a0c0b;--bg2:#0e1110;--card:#101413;--card2:#151a18;
  --edge:rgba(255,255,255,.08);--edge2:rgba(255,255,255,.05);
  --ink:#eceeed;--mut:#9aa39e;--dim:#6b736e;
  --slime:#34d399;--slime-hi:#6ee7b7;--slime-lo:#10b981;--slime-ink:#052e1f;
}
body{background:var(--bg)}
body::before,body::after{display:none}
.topbar{background:rgba(10,12,11,.85);border-bottom:1px solid var(--edge2);backdrop-filter:blur(12px)}
.topbar::after{display:none}
.logo .mark{display:grid;place-content:center;width:34px;height:34px;border:1px solid var(--edge);
  border-radius:9px;color:var(--slime);background:var(--card);box-shadow:none;transition:border-color .2s}
.logo:hover .mark{transform:none;box-shadow:none;border-color:rgba(52,211,153,.45)}
.logo b{font-weight:650;letter-spacing:-.02em}
.logo-thin{color:var(--mut);font-weight:500;margin-left:5px}
#menu{background:var(--card);border-radius:9px;box-shadow:none}
#menu:hover{border-color:var(--edge);background:var(--card2)}
.topnav button{border-radius:8px;font-weight:550}
.topnav button[aria-pressed="true"]{background:var(--card2);color:var(--ink);box-shadow:none}
h1,h2{letter-spacing:-.03em;font-weight:700}
h2{font-size:1.65rem}
.sub{color:var(--mut)}
.card{background:var(--card);border:1px solid var(--edge2);border-radius:14px;box-shadow:none}
.card:hover{transform:none;box-shadow:none;border-color:var(--edge)}
.btn{border-radius:9px;font-weight:600;box-shadow:none;transition:background .15s,border-color .15s}
.btn-primary{background:var(--slime);color:var(--slime-ink);border:1px solid transparent;box-shadow:none}
.btn-primary:hover{background:var(--slime-hi);transform:none;box-shadow:none}
.btn:not(.btn-primary){background:var(--card2);border:1px solid var(--edge);color:var(--ink)}
.btn:not(.btn-primary):hover{background:#1a201d;transform:none}
input,textarea,select{background:#0d100f;border:1px solid var(--edge);border-radius:9px;box-shadow:none}
input:focus,textarea:focus,select:focus{border-color:rgba(52,211,153,.55);box-shadow:0 0 0 3px rgba(52,211,153,.14)}
.drawer-item{border-radius:10px}
.drawer-item .ic{background:var(--card2);border:1px solid var(--edge2);color:var(--mut);border-radius:9px}
.drawer-item[aria-pressed="true"]{background:var(--card2)}
.drawer-item[aria-pressed="true"] .ic{color:var(--slime);border-color:rgba(52,211,153,.35)}
.proj-card{background:var(--card);border:1px solid var(--edge2);border-radius:14px;box-shadow:none}
.proj-card:hover{transform:none;border-color:var(--edge);box-shadow:none}
.stat-tile{background:#0d100f;border:1px solid var(--edge2);border-radius:10px}
.badge,.count-badge,.pill{border-radius:99px;font-weight:600}
.live-dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--slime);
  margin-right:9px;vertical-align:2px;box-shadow:0 0 0 3px rgba(52,211,153,.18)}
.perk-list{list-style:none;padding:0;margin:14px 0;color:var(--mut);line-height:1.5}
.perk-list li{padding:7px 0 7px 28px;position:relative;border-bottom:1px solid var(--edge2)}
.perk-list li:last-child{border-bottom:0}
.perk-list li::before{content:"";position:absolute;left:2px;top:13px;width:13px;height:7px;
  border-left:2px solid var(--slime);border-bottom:2px solid var(--slime);transform:rotate(-45deg)}
.perk-list b{color:var(--ink)}
.chat-msg .bubble{border-radius:14px;box-shadow:none}
.range-toggle{border-radius:9px}
.hero-badge{border-radius:99px}
#toast{border-radius:10px;box-shadow:0 12px 32px rgba(0,0,0,.45)}

@media(prefers-reduced-motion:reduce){
  *,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
}
</style></head><body>
<header class="topbar">
  <button id="menu" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="drawer"><span></span><span></span><span></span></button>
  <button class="logo" id="logo" type="button" aria-label="Slime Protect home">
    <span class="mark"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2.5 20 5.6v6.1c0 5-3.3 8.5-8 9.8-4.7-1.3-8-4.8-8-9.8V5.6z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 7.2c1.5 1.9 3 3.6 3 5.3a3 3 0 1 1-6 0c0-1.7 1.5-3.4 3-5.3z" fill="currentColor"/></svg></span>
    <b>Slime<span class="logo-thin">Protect</span></b>
  </button>
  <nav class="topnav" id="topnav" aria-label="Sections">
    <button type="button" data-tab="protect" aria-pressed="true">Protect</button>
    <button type="button" data-tab="projects" aria-pressed="false">Projects</button>
    <button type="button" data-tab="hub" aria-pressed="false">Hub</button>
    <button type="button" data-tab="chat" aria-pressed="false">Chat<span class="chat-badge" id="chatBadgeNav"></span></button>
    <button type="button" data-tab="check" aria-pressed="false">Check</button>
    <button type="button" data-tab="premium" aria-pressed="false" hidden>Premium</button>
    <button type="button" data-tab="admin" aria-pressed="false" id="navadmin" hidden>Admin</button>
  </nav>
  <div class="top-right">
    <span id="crumb">Protect</span>
    <div id="userchip"><span class="ava" id="navava">?</span><span class="uname" id="navuser"></span></div>
  </div>
</header>

<div id="overlay"></div>
<aside id="drawer" aria-label="Menu">
  <div class="drawer-label">Menu</div>
  <button class="drawer-item" id="tabprotect" type="button" aria-pressed="true">
    <span class="ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5 20 5.6v6.1c0 5-3.3 8.5-8 9.8-4.7-1.3-8-4.8-8-9.8V5.6z"/><path d="m8.8 11.8 2.2 2.2 4.2-4.4"/></svg></span>
    <span class="tx"><strong>Protect</strong><small>Paste a script, get a private loader link</small></span>
    <svg class="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>
  </button>
  <button class="drawer-item" id="tabprojects" type="button" aria-pressed="false">
    <span class="ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7.5A1.5 1.5 0 0 1 4.5 6h4l2 2.5h9A1.5 1.5 0 0 1 21 10v7.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z"/></svg></span>
    <span class="tx"><strong>Projects</strong><small>Edit, publish and manage your scripts</small></span>
    <svg class="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>
  </button>
  <button class="drawer-item" id="tabhub" type="button" aria-pressed="false">
    <span class="ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/></svg></span>
    <span class="tx"><strong>Hub</strong><small>Combine your scripts into one loader</small></span>
    <svg class="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>
  </button>
  <button class="drawer-item" id="tabchat" type="button" aria-pressed="false">
    <span class="ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.5 0-3-.4-4.2-1.1L3 20l1.1-5.3A8.5 8.5 0 1 1 21 11.5z"/></svg></span>
    <span class="tx"><strong>Chat<span class="chat-badge" id="chatBadge"></span></strong><small>Chat with all users — pics &amp; videos too</small></span>
    <svg class="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>
  </button>
  <button class="drawer-item" id="tabcheck" type="button" aria-pressed="false">
    <span class="ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-3px"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg></span>
    <span class="tx"><strong>Check</strong><small>Who is using your scripts right now</small></span>
    <svg class="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>
  </button>
  <button class="drawer-item" id="tabpremium" type="button" aria-pressed="false" hidden>
    <span class="ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-3px"><path d="m3 8 4.5 4L12 5l4.5 7L21 8l-1.6 10H4.6z"/><path d="M5 21h14"/></svg></span>
    <span class="tx"><strong>Premium</strong><small>Buy Premium — PayPal or GCash auto</small></span>
    <svg class="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>
  </button>
  <button class="drawer-item" id="tabblocker" type="button" aria-pressed="false">
    <span class="ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m5.5 5.5 13 13"/></svg></span>
    <span class="tx"><strong>Custom Blocker</strong><small>What bypassers see on your raw link</small></span>
    <svg class="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>
  </button>
  <button class="drawer-item" id="tabprofile" type="button" aria-pressed="false">
    <span class="ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg></span>
    <span class="tx"><strong>Profile</strong><small>Edit your profile picture &amp; username</small></span>
    <svg class="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>
  </button>
  <button class="drawer-item" id="tabadmin" type="button" aria-pressed="false" hidden>
    <span class="ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 8 4.5 4L12 5l4.5 7L21 8l-1.6 10H4.6z"/><path d="M5 21h14"/></svg></span>
    <span class="tx"><strong>Admin Panel</strong><small>Create accounts, ban or delete users</small></span>
    <svg class="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>
  </button>
  <div class="drawer-note">Log in first, then pick <b style="color:#fff">Protect</b>, <b style="color:#fff">Projects</b> or <b style="color:#fff">Hub</b> here to switch sections.</div>
  <div class="drawer-foot">
    <div class="drawer-user"><span class="ava" id="drawerava">?</span><span>Signed in as <b id="draweruser"></b></span></div>
    <button class="btn btn-block" id="logout" type="button">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3"/><path d="m16 17 5-5-5-5M21 12H9"/></svg>
      Log out
    </button>
  </div>
</aside>

<div class="wrap">
  <div id="loginview">
    <div class="hero">
      <div class="hero-badge"><span class="dot"></span>Lua script hosting · Key system · Hub</div>
      <div class="mark-lg"><svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.8c3.1 3.8 6.7 7.7 6.7 11.4a6.7 6.7 0 1 1-13.4 0C5.3 10.5 8.9 6.6 12 2.8z"/><circle cx="9.4" cy="14.6" r="1.15" fill="#04160b"/><circle cx="14.6" cy="14.6" r="1.15" fill="#04160b"/></svg></div>
      <h1>Slime Protect</h1>
      <p class="sub">Protect and host your Lua scripts behind a private loader link, with an optional key system so users complete a task — or pay you — before the script runs.</p>
    </div>
    <form id="login" class="card" style="--d:.08s">
      <div class="auth-tabs" id="authtabs" role="tablist" aria-label="Log in or create account" hidden>
        <button type="button" id="tabLogin" role="tab" aria-selected="true">Log in</button>
        <button type="button" id="tabRegister" role="tab" aria-selected="false">Create account</button>
      </div>
      <div id="loginfields">
        <div class="field">
          <label class="f" for="user">Username</label>
          <input id="user" placeholder="e.g. tonying" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="254">
        </div>
        <div class="field">
          <label class="f" for="pw">Password <span class="hint">(8+ characters)</span></label>
          <div class="pw-wrap">
            <input id="pw" type="password" placeholder="Your password" autocomplete="current-password">
            <button id="pwtoggle" type="button" aria-label="Show password">
              <svg id="eyeon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z"/><circle cx="12" cy="12" r="3"/></svg>
              <svg id="eyeoff" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" hidden><path d="M3 3l18 18"/><path d="M10.6 5.2A9.8 9.8 0 0 1 12 5c6 0 9.5 7 9.5 7a17.6 17.6 0 0 1-3.2 3.9M6.6 6.9A16.9 16.9 0 0 0 2.5 12S6 19 12 19c1.5 0 2.9-.4 4.1-1"/></svg>
            </button>
          </div>
        </div>
        <button class="btn btn-primary btn-block" id="loginbtn" type="submit">Log in</button>
      </div>
      <div id="signupwrap" hidden>
        <div class="signup-note" id="deviceNotice" hidden style="margin:0 0 14px">You already have an account. Log in instead.</div>
        <div class="field">
          <label class="f" for="regUser">Username</label>
          <input id="regUser" placeholder="3 to 20 letters, numbers or _" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="20">
        </div>
        <div class="field">
          <label class="f" for="regPw">Password <span class="hint">(8+ characters)</span></label>
          <input id="regPw" type="password" placeholder="Create a password" autocomplete="new-password">
        </div>
        <div class="field">
          <label class="f" for="regPw2">Confirm password</label>
          <input id="regPw2" type="password" placeholder="Type it again" autocomplete="new-password">
        </div>
        <button class="btn btn-primary btn-block" type="button" id="signup" style="margin-top:18px">Create account</button>
        <p class="help" style="text-align:center">Free account — just a username and password, one tap and you're in.</p>
      </div>
      <div class="signup-note" id="signupnote">Free account — create one above, no payment needed.</div>
    </form>
    <div class="login-feats">
      <span><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5 20 5.6v6.1c0 5-3.3 8.5-8 9.8-4.7-1.3-8-4.8-8-9.8V5.6z"/></svg>Protected raw links</span>
      <span><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m8 8-4 4 4 4M16 8l4 4-4 4"/></svg>One-line loader</span>
      <span><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="15.5" r="4.5"/><path d="m11.2 12.3 8.3-8.3M16 7.5l3 3M13 10.5l2.5 2.5"/></svg>Key system + earnings</span>
    </div>
  </div>

  <main id="app" hidden>
    <section id="protect">
      <h2>Protect</h2>
      <p class="sub">Paste your script, name it, and get your one-line loader. Browsers and bypasser tools are blocked from the raw link.</p>
      <div class="card" style="--d:.05s">
        <label class="f" for="pname">Link name</label>
        <input id="pname" maxlength="40" placeholder="e.g. SampleLua" autocomplete="off" autocapitalize="none" spellcheck="false" aria-label="Link name">
        <div class="slug-preview" id="slugpreview"></div>
        <div class="ed-tools">
          <span class="hint">Paste your code, or upload a file</span>
          <button class="btn btn-upload" id="puploadbtn" type="button">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 16V4m0 0 4.5 4.5M12 4 7.5 8.5"/><path d="M4 16.5V19a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 19v-2.5"/></svg>
            Upload file
          </button>
          <input class="file-hidden" id="pupload" type="file" accept=".lua,.txt,text/plain" aria-label="Upload a .lua or .txt file">
        </div>
        <div class="editor" id="peditor">
          <div class="editor-bar"><span class="dots"><i></i><i></i><i></i></span><span class="fname" id="pfname">script.lua</span><span class="count" id="pcount"></span></div>
          <div class="ed-body">
            <div class="gut" aria-hidden="true"><div class="gut-in" id="pgut">1</div></div>
            <textarea id="pcode" spellcheck="false" wrap="off" placeholder="-- Paste your Lua script here" aria-label="Script to protect"></textarea>
          </div>
        </div>

        <div style="margin-top:22px;border-top:1px solid var(--edge2);padding-top:18px">
          <div class="hp-row">
            <div>
              <h4><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/></svg> High Protection</h4>
              <p>Source is never sent as plain text — each download is compressed, encrypted and decoded inside the executor with anti-dump checks. Recommended ON.</p>
            </div>
            <label class="switch"><input type="checkbox" id="phpToggle" checked aria-label="High protection on or off"><span class="track"></span></label>
          </div>
          <p class="help">Need a key system? Add it in <b>Projects</b> after publishing — open your script there and turn on Key System.</p>
        </div>
        <div class="actions">
          <button class="btn btn-primary" id="protectbtn" type="button">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5 20 5.6v6.1c0 5-3.3 8.5-8 9.8-4.7-1.3-8-4.8-8-9.8V5.6z"/><path d="m8.8 11.8 2.2 2.2 4.2-4.4"/></svg>
            Protect and publish
          </button>
        </div>
      </div>
      <div class="card" id="result" style="--d:0s" hidden>
        <div class="result-head">
          <span class="ok"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4.5 12.5 5 5 10-11"/></svg></span>
          Your loader is ready
        </div>
        <div class="row">
          <input class="loader-input grow" id="ploader" readonly aria-label="Your loader">
          <button class="btn btn-primary" id="pcopy" type="button">Copy loader</button>
          <button class="btn" id="pdownload" type="button">Download .lua</button>
        </div>
      </div>
    </section>

    <section id="projects" hidden>
      <h2>Projects</h2>
      <p class="sub" id="projectsSub">Pick a project to edit it, save a draft, or publish a new live version.</p>
      <div class="proj-tools">
        <button class="btn btn-primary" id="new" type="button">+ New project</button>
        <button class="btn" id="projRefresh" type="button">↻ Refresh stats</button>
        <input class="grow" id="projSearch" placeholder="Search scripts…" aria-label="Search scripts" autocomplete="off">
        <div class="range-toggle" role="group" aria-label="Activity range">
          <button type="button" id="range7" class="on">7D</button>
          <button type="button" id="range30">30D</button>
        </div>
      </div>
      <div class="proj-grid" id="projGrid"></div>
      <select id="list" aria-label="Project" hidden></select>
      <section id="editor" class="card" style="--d:.08s" hidden>
        <div class="ks-head">
          <div><h3 id="editorTitle">Editor</h3><p class="pill" id="state"></p></div>
          <button class="btn btn-small" id="editorBack" type="button">← Back to projects</button>
        </div>
        <div style="margin-top:18px">
          <label class="f" for="slug">Custom link name <span class="hint">(optional)</span></label>
          <div class="row">
            <input class="grow" id="slug" maxlength="40" placeholder="e.g. Sample-Lua" autocomplete="off" autocapitalize="none" spellcheck="false" aria-label="Custom link name">
            <button class="btn" id="saveslug" type="button">Save link name</button>
          </div>
        </div>
        <div class="ed-tools">
          <span class="hint">Edit the code, or upload a file to replace it</span>
          <button class="btn btn-upload" id="uploadbtn" type="button">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 16V4m0 0 4.5 4.5M12 4 7.5 8.5"/><path d="M4 16.5V19a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 19v-2.5"/></svg>
            Upload file
          </button>
          <input class="file-hidden" id="upload" type="file" accept=".lua,.txt,text/plain" aria-label="Upload a .lua or .txt file">
        </div>
        <div class="editor" id="ceditor">
          <div class="editor-bar"><span class="dots"><i></i><i></i><i></i></span><span class="fname" id="edfname">script.lua</span><span class="count" id="count"></span></div>
          <div class="ed-body">
            <div class="gut" aria-hidden="true"><div class="gut-in" id="gut">1</div></div>
            <textarea id="code" spellcheck="false" wrap="off" aria-label="Lua script"></textarea>
          </div>
        </div>
        <div class="actions">
          <button class="btn btn-primary" id="publish" type="button">Publish</button>
          <button class="btn" id="draft" type="button">Save draft</button>
          <button class="btn btn-danger" id="del" type="button">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5v2M6.5 7l1 13h9l1-13"/></svg>
            Delete project
          </button>
        </div>
        <div style="margin-top:20px">
          <label class="f" for="loader">Loader</label>
          <div class="row">
            <input class="loader-input grow" id="loader" readonly aria-label="Loader">
            <button class="btn" id="copy" type="button">Copy loader</button>
            <button class="btn" id="downloadLoader" type="button">Download .lua</button>
          </div>
          <p class="help" id="loaderHelp">This is your one-line loader. Share this line — users run it in their executor. The raw link stays blocked for browsers and tools.</p>
        </div>
      </section>

      <section id="ksCard" class="card" style="--d:.12s" hidden>
        <div class="ks-head">
          <div>
            <h3><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="15.5" r="4.5"/><path d="m11.2 12.3 8.3-8.3M16 7.5l3 3M13 10.5l2.5 2.5"/></svg> Key System</h3>
            <p>On = executing the script shows a Get Key / Verify Key UI. The real script only runs with a valid key. <b>Every key locks to exactly 1 device</b> — no sharing, no multi-device. Only you can reset a key's device lock in Keys below.</p>
          </div>
          <label class="switch"><input type="checkbox" id="ksToggle" aria-label="Key system on or off"><span class="track"></span></label>
        </div>
        <div class="hp-row">
          <div>
            <h4><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/></svg> High Protection</h4>
            <p>Source is never sent as plain text — compressed and encrypted per download, with anti-dump checks and a watermark to trace leaks. Works with or without the key system.</p>
          </div>
          <label class="switch"><input type="checkbox" id="hpToggle" aria-label="High protection on or off"><span class="track"></span></label>
        </div>
        <div class="ks-body" id="ksBody"><div><div class="ks-inner">
          <div class="field">
            <label class="f">Key time <span class="hint">(how long each key works)</span></label>
            <div class="pills" id="ksDurPills">
              <button class="pillbtn" type="button" data-dur="12h" aria-pressed="false">12 Hours</button>
              <button class="pillbtn" type="button" data-dur="24h" aria-pressed="true">24 Hours</button>
              <button class="pillbtn" type="button" data-dur="2d" aria-pressed="false">2 Days</button>
              <button class="pillbtn" type="button" data-dur="perm" aria-pressed="false">Permanent</button>
            </div>
          </div>
          <div class="field">
            <label class="f" for="ksProvider">Earn with</label>
            <select id="ksProvider">
              <option value="none">No task — free keys</option>
              <option value="linkvertise">Linkvertise</option>
              <option value="lootlabs">LootLabs</option>
            </select>
          </div>
          <div class="field">
            <label class="f" for="ksWait">Anti-bypass wait <span class="hint">(seconds on the task before a key can be created, 10–120)</span></label>
            <input id="ksWait" type="number" min="10" max="120" step="1" value="25" inputmode="numeric">
            <p class="help">Users must start from Get Key, on the same device/browser, and spend at least this long on the task. Higher = harder to bypass, but real users wait longer.</p>
          </div>
          <div class="field">
            <label class="f" for="ksLoops">Loops <span class="hint">(times user goes through the link before key unlocks, 1–10)</span></label>
            <input id="ksLoops" type="number" min="1" max="10" step="1" value="1" inputmode="numeric">
          </div>
          <div class="field">
            <label class="f" for="ksMonUrl">Your monetization link</label>
            <input id="ksMonUrl" type="url" inputmode="url" placeholder="https://linkvertise.com/… or https://lootlabs.gg/…" autocomplete="off" autocapitalize="none" spellcheck="false">
            <p class="help">Users complete the task on this link first — that's how you earn. Then they come back to create or renew their key.</p>
          </div>
          <div class="hp-row">
            <div>
              <h4>Strong Anti-Bypass</h4>
              <p>Recommended ON. Keys only unlock when LootLabs / Linkvertise confirms the task directly to this site. Link bypassers cannot fake it. OFF = old timer checkpoint (bypassable).</p>
            </div>
            <label class="switch"><input type="checkbox" id="ksStrongToggle" checked aria-label="Strong anti-bypass on or off"><span class="track"></span></label>
          </div>
          <div class="setupbox" id="ksLootBox" hidden>
            <h4><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-3px"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.51 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9c.24.6.86 1 1.51 1H21a2 2 0 1 1 0 4h-.09c-.65 0-1.27.4-1.51 1z"/></svg> LootLabs setup — do this once</h4>
            <ol>
              <li>Open your LootLabs link settings → <b>Advanced</b> tab.</li>
              <li>Turn <b>Postback</b> ON.</li>
              <li>Paste the <b>Postback URL</b> below exactly, then Save in LootLabs.</li>
              <li>Set your LootLabs destination URL to the Destination URL further below.</li>
              <li>Tap <b>Test postback task</b> below and finish the task once. That first confirmed task activates Strong Anti-Bypass for everyone.</li>
            </ol>
            <label class="f" style="margin-top:14px">Postback URL <span class="hint">(paste into LootLabs → Advanced → Postback)</span></label>
            <div class="copyrow">
              <input id="ksPostback" readonly aria-label="LootLabs postback URL">
              <button class="btn" id="ksPostbackCopy" type="button">Copy</button>
            </div>
            <p class="warnline" id="ksPostbackStatus">Strong anti-bypass not active yet — LootLabs postback not received. Get Key uses checkpoint mode until you finish setup and complete one test task.</p>
            <div class="actions" style="margin-top:12px">
              <button class="btn btn-primary" id="ksTestPostback" type="button">Test postback task</button>
            </div>
            <p class="help">After turning Postback ON in LootLabs and saving, tap <b>Test postback task</b> and finish the task once. When LootLabs confirms it, Strong Anti-Bypass turns on by itself for everyone. If the LootLabs page is <b>blank</b>, Postback is not ON in LootLabs yet — normal Get Key still works meanwhile (checkpoint mode), so finish the LootLabs setup first, then test again.</p>
          </div>
          <div class="setupbox" id="ksLvBox" hidden>
            <h4><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-3px"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.51 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9c.24.6.86 1 1.51 1H21a2 2 0 1 1 0 4h-.09c-.65 0-1.27.4-1.51 1z"/></svg> Linkvertise setup — do this once</h4>
            <ol>
              <li>Linkvertise → Settings → <b>Anti-Bypassing</b> → turn it ON.</li>
              <li>Copy your anti-bypassing <b>auth token</b> and paste it below.</li>
              <li>Your Linkvertise link destination must be the Destination URL further below.</li>
              <li>Tap <b>Save key settings</b>.</li>
            </ol>
            <p class="help">Note: Linkvertise anti-bypassing affects <b>all</b> your Linkvertise target links once enabled.</p>
            <label class="f" style="margin-top:14px" for="ksLvToken">Linkvertise anti-bypass token</label>
            <input id="ksLvToken" type="password" placeholder="Paste auth token" autocomplete="off" autocapitalize="none" spellcheck="false">
            <p class="help" id="ksLvTokenStatus"></p>
          </div>
          <p class="warnline" id="ksStrongWarn" hidden></p>
          <div class="field">
            <label class="f">Destination URL <span class="hint">(paste this into Linkvertise / LootLabs)</span></label>
            <div class="copyrow">
              <input id="ksDest" readonly aria-label="Destination URL">
              <button class="btn" id="ksDestCopy" type="button">Copy</button>
            </div>
            <p class="help" id="ksDestHelp">When you create your Linkvertise or LootLabs link, set its <b>destination / target URL</b> to this. After the task, users land back here and can create their key.</p>
          </div>
          <div class="field">
            <label class="f">Key page <span class="hint">(where users get their key)</span></label>
            <div class="copyrow">
              <input id="ksKeyPage" readonly aria-label="Key page URL">
              <button class="btn" id="ksKeyPageCopy" type="button">Copy</button>
            </div>
          </div>
          <div class="grid2">
            <div class="field">
              <label class="f" for="ksPaypal">PayPal.me link <span class="hint">(optional)</span></label>
              <input id="ksPaypal" type="url" inputmode="url" placeholder="https://paypal.me/yourname" autocomplete="off" autocapitalize="none" spellcheck="false">
            </div>
            <div class="field">
              <label class="f" for="ksPrice">Key price <span class="hint">(optional)</span></label>
              <input id="ksPrice" maxlength="20" placeholder="e.g. $3" autocomplete="off">
            </div>
          </div>
          <p class="help">With PayPal, users pay you directly. After payment, create a key for them in <b>Projects → Keys</b> and send it.</p>
        </div></div></div>
        <div class="actions">
          <button class="btn btn-primary" id="ksSave" type="button">Save key settings</button>
        </div>
      </section>

      <section id="keysCard" class="card" style="--d:.16s" hidden>
        <div class="ks-head">
          <div>
            <h3><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="15.5" r="4.5"/><path d="m11.2 12.3 8.3-8.3M16 7.5l3 3M13 10.5l2.5 2.5"/></svg> Keys</h3>
            <p>Create keys by hand (for PayPal buyers), revoke keys, or reset a key's device lock.</p>
          </div>
          <button class="btn btn-small" id="keysRefresh" type="button">Refresh</button>
        </div>
        <div class="field">
          <label class="f" for="mkDur">New key time</label>
          <div class="row">
            <select class="grow" id="mkDur">
              <option value="12h">12 Hours</option>
              <option value="24h" selected>24 Hours</option>
              <option value="2d">2 Days</option>
              <option value="perm">Permanent</option>
              <option value="premium">Premium — unlimited scripts + Hub + chat + username (paid)</option>
            </select>
            <button class="btn btn-primary" id="mkCreate" type="button">Create key manually</button>
          </div>
        </div>
        <div id="mkResult" hidden style="margin-top:16px">
          <label class="f">New key <span class="hint">(copy it now — shown only once)</span></label>
          <div class="copyrow">
            <input id="mkKey" readonly aria-label="New key">
            <button class="btn btn-primary" id="mkCopy" type="button">Copy key</button>
          </div>
          <p class="help" id="mkExpiry"></p>
        </div>
        <div id="keysList"></div>
      </section>
    </section>

    <section id="hub" hidden>
      <h2>Hub</h2>
      <p class="sub">Combine your protected scripts into one Hub. Users run one loader, pick a script from the in-game list, and that script runs with its own key system and High Protection — nothing is bypassed.</p>
      <div class="card" id="hubLock" style="--d:.03s" hidden>
        <h3> Hub is Premium only</h3>
        <p class="sub">Everything is <b>free</b> — unlimited scripts, Hub, unlimited chat picture/video size, Custom Blocker.</p>
      </div>
      <div class="card" id="hubFormCard" style="--d:.05s">
        <div class="ks-head">
          <div>
            <h3 id="hubFormTitle">Create a Hub</h3>
            <p>Name your Hub, pick your published scripts, and share one loader for all of them.</p>
          </div>
          <span class="count-badge" id="hubPickCount">0 selected</span>
        </div>
        <div class="field">
          <label class="f" for="hubName">Hub name</label>
          <input id="hubName" maxlength="60" placeholder="e.g. Tonying Hub" autocomplete="off" spellcheck="false">
        </div>
        <div class="field">
          <label class="f" for="hubSlug">Hub link name <span class="hint">(blank = use the Hub name)</span></label>
          <input id="hubSlug" maxlength="40" placeholder="e.g. tonying-hub" autocomplete="off" autocapitalize="none" spellcheck="false">
          <div class="slug-preview" id="hubSlugPreview"></div>
        </div>
        <div class="field">
          <label class="f">Select scripts <span class="hint">(your published scripts only, 1 to 20 — use the arrows to set the in-game order)</span></label>
          <div id="hubPickList"></div>
          <p class="help" id="hubPickHelp">Loading your scripts…</p>
        </div>
        <div class="actions">
          <button class="btn btn-primary" id="hubSave" type="button">Create Hub</button>
          <button class="btn" id="hubCancel" type="button" hidden>Cancel edit</button>
        </div>
      </div>
      <div class="card" style="--d:.1s">
        <div class="ks-head">
          <div><h3>My Hubs</h3><p>Copy a Hub loader and share it. Edit anytime to add or remove scripts — the same loader keeps working.</p></div>
          <button class="btn btn-small" id="hubRefresh" type="button">Refresh</button>
        </div>
        <div id="hubList"></div>
      </div>
    </section>


    <section id="chat" hidden>
      <h2>Chat</h2>
      <p class="sub">Everyone with an account can chat here. Send messages, pictures and videos — be kind, admins can delete messages.</p>
      <div style="margin-top:20px;max-width:860px">
        <div class="card chat-card" style="--d:.05s;margin-top:0">
          <div class="chat-head">
            <div><h3>Global Chat</h3><p id="chatSub">Free for everyone with an account</p></div>
            <span class="count-badge" id="chatPlanBadge">Free · 20 MB per send</span>
          </div>
          <div id="chatMsgs" aria-live="polite"></div>
          <div class="chat-composer">
            <div id="chatPreview"></div>
            <div class="chat-row">
              <label class="chat-attach" for="chatFile" title="Send a picture or video" aria-label="Attach picture or video"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-3px"><path d="m21.4 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg></label>
              <input type="file" id="chatFile" class="file-hidden" accept="image/png,image/jpeg,image/gif,image/webp,video/mp4,video/webm,video/quicktime">
              <textarea id="chatInput" rows="1" maxlength="500" placeholder="Message everyone…"></textarea>
              <button class="btn btn-primary" id="chatSend" type="button">Send</button>
            </div>
            <p class="help" id="chatLimitHelp">Free account: send anytime, max 20 MB per picture/video. Premium: unlimited size. Messages are visible to all account holders.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="check" hidden>
      <h2>Check</h2>
      <p class="sub">Check who is using your scripts right now.</p>
      <div class="card live-card" style="--d:.05s;max-width:760px">
        <div class="ks-head">
          <div><h3><span class="live-dot" aria-hidden="true"></span>Live now</h3><p>Who is using your scripts right now (last 5 minutes). Auto-refreshes.</p></div>
          <button class="btn btn-small" id="liveRefresh" type="button">Refresh</button>
        </div>
        <div id="liveList"><p class="help">Loading…</p></div>
        <p class="help">Players show as their Roblox username. Key users also show their masked key. Only you see your scripts here (admin sees all).</p>
      </div>
    </section>




    </section>

    <section id="premium" hidden>
      <h2>Premium</h2>
      <p class="sub">Premium is FREE — complete the Get Key task(s) and Premium unlocks on your account. No payment.</p>
      <div class="card" style="--d:.05s;max-width:640px">
        <h3>What you get</h3>
        <ul class="perk-list">
          <li><b>Unlimited</b> protected scripts (free: 3)</li>
          <li><b>Hub</b> unlocked (free: no Hub)</li>
          <li><b>Unlimited</b> chat picture/video size (free: 20 MB per send)</li>
          <li><b>Unlimited</b> username changes (free: 5)</li>
          <li>Premium badge in Chat</li>
          <li><b>Custom raw blocker</b> — text/emoji, image, video or invisible</li>
        </ul>
        <div id="premiumState"><p class="help">Loading…</p></div>
        <div class="actions" style="margin-top:16px">
          <button class="btn btn-primary" id="freePremBtn" type="button">Get Free Premium</button>
          <button class="btn" id="freePremClaim" type="button" hidden>Claim Premium</button>
        </div>
        <p class="help" id="freePremHelp">Tap Get Free Premium to open the Get Key page. Finish the loops there, tap Claim Premium, and Premium unlocks automatically. Shareable page: <a href="/get-premium" style="color:var(--slime)">/get-premium</a></p>
      </div>
    </section>

    <section id="profile" hidden>
      <h2>Profile</h2>
      <p class="sub">Edit your profile picture anytime — unlimited. Free username changes: <b>5 times</b> only. Premium: <b>unlimited</b> username changes!</p>
      <div class="profile-grid">
        <div class="card pfp-stage" style="--d:.05s;margin-top:0">
          <h3 style="margin:0">Profile picture</h3>
          <canvas id="pfpCanvas" width="520" height="520" aria-label="Profile picture editor"></canvas>
          <p class="help" style="margin:0">Drag to move · slide to zoom</p>
          <input class="pfp-zoom" type="range" id="pfpZoom" min="100" max="300" value="100" aria-label="Zoom">
          <label class="btn" for="pfpFile" style="cursor:pointer"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-3px"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg> Choose picture</label>
          <input type="file" id="pfpFile" class="file-hidden" accept="image/*">
          <div class="actions" style="justify-content:center">
            <button class="btn btn-primary" id="pfpSave" type="button">Save picture</button>
            <button class="btn" id="pfpRemove" type="button">Remove</button>
          </div>
          <p class="help">PFP changes are unlimited. It shows in Chat and the top bar.</p>
        </div>
        <div class="card" style="--d:.1s;margin-top:0">
          <h3>Username</h3>
          <p class="sub">This is your login name. Your scripts, Hubs, keys and chat messages move to the new name automatically.</p>
          <div class="field" style="margin-top:16px">
            <label class="f" for="newUsername">New username</label>
            <input id="newUsername" maxlength="20" placeholder="3-20 letters, numbers or _" autocomplete="off" autocapitalize="none" spellcheck="false">
          </div>
          <p><span class="changes-left" id="usernameChangesLeft">5 changes left</span></p>
          <div class="actions">
            <button class="btn btn-primary" id="usernameSave" type="button">Change username</button>
          </div>
          <p class="help">After changing, log in with the new username next time. Password stays the same.</p>
        </div>
      </div>
    </section>

    <section id="blocker" hidden>
      <h2>Custom Blocker</h2>
      <p class="sub">What bypassers see when they open your raw loader link in a browser.</p>
      <div class="card" style="--d:.14s;max-width:640px">
        <h3>Custom Blocker</h3>
        <p class="sub">When someone opens your raw loader link in a browser (bypasser), this is what they see instead of "Script not exist". In-game loading is not affected.</p>
        <div class="field"><label class="f" for="blockerMode">Blocker type</label>
          <select id="blockerMode">
            <option value="off">Off (default "Script not exist")</option>
            <option value="text">Custom text (emoji allowed)</option>
            <option value="image">Image</option>
            <option value="video">Video</option>
            <option value="invisible">Invisible (blank page)</option>
            <option value="redirect">Redirect to a link (URL)</option>
          </select></div>
        <div class="field" id="blockerTextWrap"><label class="f" for="blockerText">Blocker text</label>
          <input id="blockerText" maxlength="200" placeholder="e.g. Nice try 😎🚫"></div>
        <div class="field" id="blockerSizeWrap"><label class="f" for="blockerSize">Text size</label>
          <select id="blockerSize">
            <option value="normal">Normal</option>
            <option value="big">Super big</option>
          </select></div>
        <div class="field" id="blockerUrlWrap" hidden><label class="f">Image / video</label>
          <label class="btn" for="blockerFile" style="display:inline-flex;align-items:center;gap:8px;cursor:pointer">Pick from gallery</label>
          <input type="file" id="blockerFile" class="file-hidden" accept="image/png,image/jpeg,image/gif,image/webp,video/mp4,video/webm,video/quicktime">
          <span class="help" id="blockerFileName"></span>
          <input id="blockerUrl" maxlength="500" placeholder="…or paste https:// link" style="margin-top:10px"></div>
        <div id="blockerPreview" style="border:1px solid var(--edge2);border-radius:12px;min-height:110px;display:grid;place-items:center;background:#0a0c0b;overflow:hidden;margin:12px 0"></div>
        <div class="actions"><button class="btn btn-primary" id="blockerSave" type="button">Save blocker</button></div>
        <p class="help" id="blockerHelp">Premium only. Free accounts keep the default blocker.</p>
      </div>
    </section>

    <section id="admin" hidden>
      <h2>Admin Panel</h2>
      <p class="sub">Create accounts here with a plan, or turn on public signup so anyone can register free with just a username + password. Ban or delete abusers anytime.</p>

      <div class="card" style="--d:.05s">
        <div class="ks-head">
          <div><h3>Overview</h3><p>Your protector at a glance.</p></div>
          <button class="btn btn-small" id="adminRefresh" type="button">Refresh</button>
        </div>
        <div class="stats" id="adminStats"></div>
        <div class="hp-row" style="margin-top:18px">
          <div>
            <h4>Free signup (always ON)</h4>
            <p>Slime Protect is <b>completely free</b> for everyone — unlimited scripts, Hub, unlimited chat size, Custom Blocker. No Premium, no limits.</p>
          </div>
          <label class="switch"><input type="checkbox" id="allowSignup" checked disabled aria-label="Free signup always on"><span class="track"></span></label>
        </div>
      </div>

      <div class="card" style="--d:.1s">
        <div class="ks-head"><div><h3>Create account</h3><p>For a buyer who already paid you.</p></div></div>
        <div class="grid2">
          <div class="field">
            <label class="f" for="auUser">Username</label>
            <input id="auUser" maxlength="20" placeholder="e.g. buyer123" autocomplete="off" autocapitalize="none" spellcheck="false">
          </div>
          <div class="field">
            <label class="f" for="auPlan">Plan</label>
            <select id="auPlan">
              <option value="30d">30 days</option>
              <option value="90d">90 days</option>
              <option value="1y">1 year</option>
              <option value="perm">Permanent</option>
            </select>
          </div>
        </div>
        <div class="field">
          <label class="f" for="auPass">Password</label>
          <div class="copyrow">
            <input id="auPass" placeholder="8+ characters, or generate one" autocomplete="off" spellcheck="false">
            <button class="btn" id="auGen" type="button">Generate</button>
            <button class="btn" id="auCopy" type="button">Copy</button>
          </div>
        </div>
        <div class="field">
          <label class="f" for="auNote">Note <span class="hint">(optional — e.g. PayPal buyer name)</span></label>
          <input id="auNote" maxlength="120" placeholder="e.g. Paid $10 via PayPal — Juan D." autocomplete="off">
        </div>
        <div class="actions"><button class="btn btn-primary" id="auCreate" type="button">Create account</button></div>
        <p class="help">After creating, send the buyer the username + password. Their plan starts now.</p>
      </div>

      <div class="card" style="--d:.14s" hidden>
        <div class="ks-head"><div><h3>Free Premium + Free All</h3><p>Premium is earned free via Get Key tasks (LootLabs / Linkvertise). Set your task link, how many loops, and how long Premium lasts.</p></div></div>
        <div class="grid2">
          <div class="field"><label class="f" for="premProvider">Earn with</label>
            <select id="premProvider">
              <option value="none">No task — instant free Premium</option>
              <option value="lootlabs">LootLabs</option>
              <option value="linkvertise">Linkvertise</option>
            </select></div>
          <div class="field"><label class="f" for="premLoops">Loops (times through the link)</label><input id="premLoops" type="number" min="1" max="10" step="1"></div>
        </div>
        <div class="field"><label class="f" for="premMonUrl">Your LootLabs / Linkvertise link</label>
          <input id="premMonUrl" type="url" placeholder="https://lootlabs.gg/… or https://linkvertise.com/…">
          <p class="help">Set the link destination to: <b id="premDest"></b></p></div>
        <div class="grid2">
          <div class="field"><label class="f" for="premDurValue">Premium duration</label><input id="premDurValue" type="number" min="1" max="3650" step="1"></div>
          <div class="field"><label class="f" for="premDurUnit">Unit</label>
            <select id="premDurUnit">
              <option value="days">Days</option>
              <option value="weeks">Weeks</option>
              <option value="perm">Permanent</option>
            </select></div>
        </div>
        <div class="field"><label class="f" for="premWait">Anti-bypass wait per loop (seconds, 10–120)</label><input id="premWait" type="number" min="10" max="120" step="1"></div>
        <div class="hp-row" style="margin-top:14px">
          <div>
            <h4>Free All — all Premium features free for every account</h4>
            <p>ON = every account gets unlimited scripts, Hub, unlimited chat size, unlimited username changes and Custom Blocker, no payment needed. OFF = normal Free vs Premium limits.</p>
          </div>
          <label class="switch"><input type="checkbox" id="freeAllToggle" aria-label="Free all features on or off"><span class="track"></span></label>
        </div>
        <div class="actions"><button class="btn btn-primary" id="savePrices" type="button">Save Free Premium + Free All</button></div>
        <p class="help" id="payStatus"></p>
      </div>
      <div class="card" style="--d:.12s">
        <div class="ks-head"><div><h3>Users</h3><p>Ban, delete, <b>change a user's password</b> (forgot / hacked — logs them out everywhere), or extend a plan. Tap <b>Projects</b> on any user to check their protected source (admin only, read-only). Banning logs them out everywhere and stops their scripts.</p></div></div>
        <div class="field">
          <input id="auSearch" placeholder="Search username or note…" autocomplete="off" autocapitalize="none" spellcheck="false" aria-label="Search users">
        </div>
        <div id="adminUsers"></div>
      </div>

      <div class="card" style="--d:.18s">
        <div class="ks-head"><div><h3>Change my admin password</h3><p>Do this after your first login. You will be logged out and must log in with the new password.</p></div></div>
        <div class="grid2">
          <div class="field">
            <label class="f" for="cpCurrent">Current password</label>
            <input id="cpCurrent" type="password" autocomplete="current-password">
          </div>
          <div class="field">
            <label class="f" for="cpNew">New password</label>
            <input id="cpNew" type="password" autocomplete="new-password" placeholder="8+ characters">
          </div>
        </div>
        <div class="actions"><button class="btn btn-primary" id="cpSave" type="button">Change password</button></div>
      </div>
    </section>
  </main>
</div>


<div class="modal-wrap" id="muteModal" hidden>
  <div class="modal card">
    <h3 id="muteTitle">Mute user</h3>
    <p class="sub" id="muteText"></p>
    <div class="grid2">
      <div class="field"><label class="f" for="muteValue">Duration</label>
        <input id="muteValue" type="number" min="1" value="60"></div>
      <div class="field"><label class="f" for="muteUnit">Unit</label>
        <select id="muteUnit">
          <option value="1">Minutes</option>
          <option value="60" selected>Hours</option>
          <option value="1440">Days</option>
          <option value="perm">Permanent</option>
        </select></div>
    </div>
    <div class="field"><label class="f" for="muteReason">Reason <span class="hint">(optional, shown to them)</span></label>
      <input id="muteReason" maxlength="120" placeholder="e.g. Spamming chat"></div>
    <div class="actions">
      <button class="btn btn-danger" id="muteConfirm" type="button">Mute</button>
      <button class="btn" id="muteCancel" type="button">Cancel</button>
    </div>
  </div>
</div>
<div class="modal-wrap" id="titleModal" hidden>
  <div class="modal card">
    <h3 id="titleTitle">Custom title</h3>
    <p class="sub" id="titleText"></p>
    <div class="field"><label class="f" for="titleInput">Title text</label>
      <input id="titleInput" maxlength="24" placeholder="e.g. Owner, VIP, OG Member"></div>
    <div class="field"><label class="f" for="titleColor">Title color</label>
      <input id="titleColor" type="color" value="#34d399" style="height:48px;padding:4px;cursor:pointer"></div>
    <p class="help">Preview: <span class="role-badge" id="titlePreview">Title</span></p>
    <div class="actions">
      <button class="btn btn-primary" id="titleConfirm" type="button">Give title</button>
      <button class="btn" id="titleRemove" type="button">Remove title</button>
      <button class="btn" id="titleCancel" type="button">Cancel</button>
    </div>
  </div>
</div>

<div class="modal-wrap" id="adminModal" hidden>
  <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
    <h3 id="modalTitle">Delete account?</h3>
    <p id="modalText"></p>
    <label class="checkrow">
      <input type="checkbox" id="modalDeleteProjects" checked>
      <span><b>Also delete their scripts and keys</b><br><span style="color:var(--dim)">Uncheck to keep their scripts — they become yours (admin) and keep working.</span></span>
    </label>
    <div class="actions">
      <button class="btn" id="modalCancel" type="button">Cancel</button>
      <button class="btn btn-danger" id="modalConfirm" type="button">Delete account</button>
    </div>
  </div>
</div>


<div class="modal-wrap" id="pwModal" hidden>
  <div class="modal" role="dialog" aria-modal="true" aria-labelledby="pwTitle">
    <h3 id="pwTitle">Change password</h3>
    <p id="pwText"></p>
    <div class="field" style="margin-top:16px">
      <label class="f" for="pwNew">New password</label>
      <div class="copyrow">
        <input id="pwNew" placeholder="8+ characters" autocomplete="off" spellcheck="false">
        <button class="btn" id="pwGen" type="button">Generate</button>
        <button class="btn" id="pwCopy" type="button">Copy</button>
      </div>
    </div>
    <label class="checkrow">
      <input type="checkbox" id="pwResetDevice">
      <span><b>Also reset their device lock</b><br><span style="color:var(--dim)">Use if they got hacked or changed phone/PC — they can log in from a new device.</span></span>
    </label>
    <p class="help">They will be logged out everywhere immediately (hacker kicked out). Send them the new password privately.</p>
    <div class="actions">
      <button class="btn" id="pwCancel" type="button">Cancel</button>
      <button class="btn btn-primary" id="pwConfirm" type="button">Change password</button>
    </div>
  </div>
</div>

<div class="modal-wrap" id="srcModal" hidden>
  <div class="modal src-modal" role="dialog" aria-modal="true" aria-labelledby="srcTitle">
    <h3 id="srcTitle">Source</h3>
    <p id="srcMeta"></p>
    <div class="src-tabs" role="tablist" aria-label="Published or draft source">
      <button id="srcTabPub" type="button" role="tab" aria-selected="true">Published</button>
      <button id="srcTabDraft" type="button" role="tab" aria-selected="false">Draft</button>
    </div>
    <div class="src-code" id="srcCode" aria-label="Read-only source code"></div>
    <p class="help" style="margin-top:10px">Admin check only — read-only. Editing stays with the owner in their Projects.</p>
    <div class="src-actions">
      <button class="btn btn-primary" id="srcCopy" type="button">Copy source</button>
      <button class="btn" id="srcClose" type="button">Close</button>
    </div>
  </div>
</div>

<p id="msg" role="status"></p>
<script>
const $ = id => document.getElementById(id);
let projects = [], current = null, dirty = false, loggedIn = false, pendingTab = null, toastTimer, currentUser = null;
const say = t => {
  const m = $('msg');
  m.textContent = t;
  m.classList.toggle('err', /wrong|taken|limit|already|missing|over|first|not found|required|characters|letters|wait|too many|incomplete|only \\.lua|empty|too big|could not read|invalid|revoked|expired|paste your|must start|did not save|banned|blocked|unavailable|not allowed|accounts are created|too fast|already used|vpn|proxy|device|select|published scripts/i.test(t));
  m.classList.toggle('show', !!t);
  clearTimeout(toastTimer);
  if (t) toastTimer = setTimeout(() => m.classList.remove('show'), 3800);
};
async function api(url, method = 'GET', body, silent) {
  const r = await fetch('/api/' + url, { method,
    headers: method === 'GET' ? {} : { 'Content-Type': 'application/json' },
    body: method === 'GET' ? undefined : JSON.stringify(body || {}) });
  const data = await r.json();
  if (!r.ok) {
    if (silent) throw new Error(data.error);
    if (r.status === 401 && url !== 'login') {
      loggedIn = false; document.body.classList.remove('in'); closeDrawer();
      $('loginview').hidden = false; $('app').hidden = true;
    }
    say(data.error); throw new Error(data.error);
  }
  return data;
}

/* ---- device fingerprint (1 device = 1 account) ----
   Stable browser signals only (no IP, no exact UA version), hashed
   in the browser. The server stores only an HMAC of this hash. */
let deviceIdPromise = null;
function deviceId() {
  if (deviceIdPromise) return deviceIdPromise;
  deviceIdPromise = (async () => {
    try {
      const nav = navigator;
      let canvas = '';
      try {
        const c = document.createElement('canvas'); c.width = 240; c.height = 60;
        const x = c.getContext('2d');
        x.textBaseline = 'top'; x.font = '16px Arial';
        x.fillStyle = '#f60'; x.fillRect(10, 10, 80, 30);
        x.fillStyle = '#069'; x.fillText('SlimeProtect', 12, 18);
        x.fillStyle = 'rgba(0,200,100,.7)';
        x.beginPath(); x.arc(180, 30, 20, 0, 6.3); x.fill();
        canvas = c.toDataURL();
      } catch (e) {}
      let gl = '';
      try {
        const c = document.createElement('canvas');
        const g = c.getContext('webgl') || c.getContext('experimental-webgl');
        const ext = g && g.getExtension('WEBGL_debug_renderer_info');
        if (ext) gl = String(g.getParameter(ext.UNMASKED_RENDERER_WEBGL)) + '|' +
          String(g.getParameter(ext.UNMASKED_VENDOR_WEBGL));
      } catch (e) {}
      const dims = [screen.width, screen.height].sort((a, b) => a - b);
      const parts = [
        nav.platform || '',
        (nav.userAgentData && nav.userAgentData.platform) || '',
        dims.join('x'), screen.colorDepth || '',
        Math.round((devicePixelRatio || 1) * 100) / 100,
        (Intl.DateTimeFormat().resolvedOptions().timeZone) || '',
        nav.language || '', nav.hardwareConcurrency || '',
        nav.maxTouchPoints || 0, canvas, gl
      ];
      const raw = parts.join('|');
      if (crypto && crypto.subtle) {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(raw));
        return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
      }
      let h = 0x811c9dc5;
      for (let i = 0; i < raw.length; i++) { h ^= raw.charCodeAt(i); h = Math.imul(h, 0x01000193); }
      return 'fnv-' + (h >>> 0).toString(16) + '-' + raw.length + '-device';
    } catch (e) { return 'device-unavailable-000000'; }
  })();
  return deviceIdPromise;
}
/* ---- drawer (hamburger menu) ---- */
function openDrawer() {
  document.body.classList.add('drawer-open');
  $('menu').setAttribute('aria-expanded', 'true');
  $('menu').setAttribute('aria-label', 'Close menu');
}
function closeDrawer() {
  document.body.classList.remove('drawer-open');
  $('menu').setAttribute('aria-expanded', 'false');
  $('menu').setAttribute('aria-label', 'Open menu');
}
$('menu').onclick = () => document.body.classList.contains('drawer-open') ? closeDrawer() : openDrawer();
$('overlay').onclick = closeDrawer;
addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });
$('logo').onclick = () => { if (loggedIn) tab('protect'); else { closeDrawer(); scrollTo({ top: 0, behavior: 'smooth' }); $('user').focus(); } };
/* ---- editor gutter / counts / auto-fit height ----
   Height fits the text: grows line by line from a compact minimum,
   capped at 65% of the screen height, then scrolls inside the box.
   Long lines never wrap (keeps line numbers aligned) — they scroll
   sideways inside the editor card only, never the whole page. */
const ED_MIN = 172;
function fitEditor(ta) {
  const cs = getComputedStyle(ta);
  const lh = parseFloat(cs.lineHeight) || 23;
  const pad = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
  const lines = ta.value.split('\\n').length;
  const want = lines * lh + pad;
  const max = Math.max(ED_MIN, Math.round(innerHeight * 0.65));
  ta.style.height = Math.min(max, Math.max(ED_MIN, Math.ceil(want))) + 'px';
  ta.style.overflowY = want > max ? 'auto' : 'hidden';
}
function syncEditor(ta, gut, count) {
  fitEditor(ta);
  const lines = ta.value.split('\\n').length;
  if (gut.dataset.n != lines) {
    gut.dataset.n = lines;
    let s = '';
    for (let i = 1; i <= lines; i++) s += i + '\\n';
    gut.textContent = s;
  }
  gut.style.transform = 'translateY(' + (-ta.scrollTop) + 'px)';
  if (count) count.textContent = lines + (lines === 1 ? ' line' : ' lines') + ' · ' + ta.value.length + ' chars';
}
const syncP = () => syncEditor($('pcode'), $('pgut'), $('pcount'));
const syncC = () => syncEditor($('code'), $('gut'), $('count'));
$('pcode').addEventListener('input', syncP);
$('pcode').addEventListener('scroll', syncP);
$('code').addEventListener('scroll', syncC);
addEventListener('resize', () => { syncP(); syncC(); });
syncP(); syncC();
/* ---- upload .lua / .txt files ---- */
async function loadFile(file, which) {
  if (!file) return;
  if (!/\\.(lua|txt)$/i.test(file.name)) return say('Only .lua or .txt files can be uploaded.');
  let text;
  try { text = await file.text(); }
  catch (e) { return say('Could not read that file. Try again.'); }
  if (!text) return say('That file is empty.');
  if (text.length > 4000000) return say('That file is too big — over 4,000,000 characters.');
  const ta = which === 'protect' ? $('pcode') : $('code');
  if (ta.value.trim() && ta.value !== text &&
      !confirm('Replace the current code with "' + file.name + '"?')) return;
  ta.value = text;
  ta.scrollTop = 0; ta.scrollLeft = 0;
  if (which === 'protect') {
    $('pfname').textContent = file.name;
    if (!$('pname').value.trim()) {
      $('pname').value = file.name.replace(/\\.(lua|txt)$/i, '').slice(0, 40);
      preview();
    }
    syncP();
  } else {
    dirty = true;
    $('edfname').textContent = file.name;
    syncC();
  }
  const lines = text.split('\\n').length;
  say('Loaded ' + file.name + ' (' + lines + (lines === 1 ? ' line' : ' lines') + ')');
}
function wireUpload(btnId, inputId, editorId, which) {
  const input = $(inputId), editor = $(editorId);
  $(btnId).onclick = () => input.click();
  input.onchange = () => { const f = input.files[0]; input.value = ''; loadFile(f, which); };
  editor.addEventListener('dragover', e => { e.preventDefault(); editor.classList.add('drag'); });
  editor.addEventListener('dragleave', e => { if (!editor.contains(e.relatedTarget)) editor.classList.remove('drag'); });
  editor.addEventListener('drop', e => {
    e.preventDefault(); editor.classList.remove('drag');
    loadFile(e.dataTransfer.files && e.dataTransfer.files[0], which);
  });
}
wireUpload('puploadbtn', 'pupload', 'peditor', 'protect');
wireUpload('uploadbtn', 'upload', 'ceditor', 'projects');
addEventListener('dragover', e => e.preventDefault());
addEventListener('drop', e => e.preventDefault());
/* ---- link-name preview ---- */
const slugify = name => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
function preview() {
  const slug = slugify($('pname').value.trim());
  const b = document.createElement('b');
  b.textContent = slug || 'your-link-name';
  $('slugpreview').replaceChildren('Loader name: ', b,
    ' — your one-line loader is ready after publishing.');
}
$('pname').addEventListener('input', preview);
preview();
/* ---- loader ---- */
async function refreshLoader(projectId, inputId) {
  try {
    const r = await api('projects/' + projectId + '/loader');
    if (inputId === 'loader' && (!current || current.id !== projectId)) return r;
    $(inputId).value = r.loader || '';
    return r;
  } catch (e) { return null; }
}
function downloadLoader(inputId, name) {
  const text = $(inputId).value;
  if (!text) return say('Loader is still loading. Try again in a second.');
  const blob = new Blob([text], { type: 'text/plain' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = (name || 'slime-loader') + '-loader.lua';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  say('Loader downloaded.');
}
$('downloadLoader').onclick = () => downloadLoader('loader', current && (current.slug || current.name));
$('pdownload').onclick = () => downloadLoader('ploader', slugify($('pname').value.trim()) || 'slime');
/* ---- projects ---- */
function show(id, openEditor) {
  current = projects.find(p => p.id === id) || projects[0] || null;
  if (typeof renderProjectCards === 'function') renderProjectCards();
  dirty = false;
  $('list').replaceChildren(...projects.map(p => new Option(p.owner ? \`\${p.name} (\${p.owner})\` : p.name, p.id)));
  $('editor').hidden = !current || !openEditor;
  if (current) $('editorTitle').textContent = '' + (current.name || 'Untitled');
  if (!current) { $('ksCard').hidden = true; $('keysCard').hidden = true; return say('No projects yet. Choose New project.'); }
  $('list').value = current.id;
  $('code').value = current.draft;
  $('edfname').textContent = current.name + '.lua';
  $('loader').value = 'Loading loader…';
  refreshLoader(current.id, 'loader');
  $('slug').value = current.slug || '';
  $('code').scrollTop = 0; syncC();
  status();
  fillSettings(current);
  if (!openEditor) { $('ksCard').hidden = true; $('keysCard').hidden = true; }
}
function status() {
  const text = current.published === null ? 'Not published yet.'
    : \`Version \${current.version} is live.\` + (current.draft !== current.published ? ' The draft has unpublished changes.' : '');
  const cls = current.published === null ? 'off' : (current.draft !== current.published ? 'warn' : 'live');
  $('state').innerHTML = '<span class="dot ' + cls + '"></span>';
  $('state').append(text);
}
function setUser(me) {
  currentUser = me || currentUser;
  const n = (currentUser && (currentUser.displayName || currentUser.username)) || 'Signed in';
  $('navuser').textContent = n; $('draweruser').textContent = n;
  for (const id of ['navava', 'drawerava']) {
    const el = $(id); el.replaceChildren();
    if (currentUser && currentUser.pfpV) {
      const img = document.createElement('img');
      img.src = '/api/avatar/' + currentUser.username + '?v=' + currentUser.pfpV;
      img.alt = ''; el.append(img);
    } else el.textContent = n.charAt(0);
  }
  $('tabadmin').hidden = !(currentUser && currentUser.role === 'admin');
  const ps = $('projectsSub');
  if (ps) ps.textContent = (currentUser && (currentUser.premium || currentUser.role === 'admin'))
    ? 'Unlimited protected scripts + Hub — everything free. Pick a project to edit or publish.'
    : 'Unlimited protected scripts + Hub — everything free. Pick a project to edit or publish.';
  $('navadmin').hidden = $('tabadmin').hidden;
}
async function load() {
  const me = await api('me');
  projects = await api('projects');
  loggedIn = true; document.body.classList.add('in'); setUser(me);
  $('loginview').hidden = true; $('app').hidden = false; say(''); show(); startChatPolling();
  if (pendingTab) { tab(pendingTab); pendingTab = null; }
}
async function store(publish) {
  const btn = publish ? $('publish') : $('draft'), old = btn.innerHTML;
  $('publish').disabled = $('draft').disabled = true;
  btn.innerHTML = '<span class="spin"></span>' + (publish ? 'Publishing…' : 'Saving…');
  try {
    const p = await api('projects/' + current.id, 'PUT', { code: $('code').value, publish });
    Object.assign(current, p); dirty = $('code').value !== p.draft; status();
    say(publish ? 'Published.' : 'Draft saved.');
  } finally {
    $('publish').disabled = $('draft').disabled = false; btn.innerHTML = old;
  }
}
const discard = () => !dirty || confirm('Discard unsaved changes?');
let authMode = 'login';
function setAuthMode(mode) {
  authMode = mode;
  $('tabLogin').setAttribute('aria-selected', mode === 'login');
  $('tabRegister').setAttribute('aria-selected', mode === 'register');
  $('loginfields').hidden = mode !== 'login';
  $('signupwrap').hidden = mode !== 'register';
  const focusId = mode === 'login' ? 'user' : 'regUser';
  setTimeout(() => $(focusId).focus(), 60);
}
$('tabLogin').onclick = () => setAuthMode('login');
$('tabRegister').onclick = async () => {
  setAuthMode('register');
  try {
    const st = await api('register/device-status', 'POST', { deviceId: await deviceId() }, true);
    $('deviceNotice').hidden = !(st && st.hasAccount);
  } catch (e) { /* notice is best-effort; server still enforces */ }
};
$('login').onsubmit = async e => {
  e.preventDefault();
  if (authMode === 'register') return $('signup').click();
  const btn = $('loginbtn'), old = btn.innerHTML;
  if (!$('user').value.trim()) return say('Enter your username.');
  if (!$('pw').value) return say('Enter your password.');
  btn.disabled = true;
  btn.innerHTML = '<span class="spin"></span>Logging in…';
  try {
    const me = await api('login', 'POST', { username: $('user').value.trim(), password: $('pw').value, deviceId: await deviceId() });
    if (me && me.username) currentUser = me;
    $('pw').value = '';
    await load();
  } catch (err) { /* api() already showed the message */ }
  finally { btn.disabled = false; btn.innerHTML = old; }
};
$('signup').onclick = async () => {
  const username = $('regUser').value.trim();
  const password = $('regPw').value;
  if (!/^[A-Za-z0-9_]{3,20}$/.test(username)) return say('Username: 3 to 20 letters, numbers or _.');
  if (password.length < 8) return say('Password must be 8+ characters.');
  if (password !== $('regPw2').value) return say('Passwords do not match.');
  const btn = $('signup'), old = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = '<span class="spin"></span>Creating account…';
  try {
    const me = await api('register', 'POST', { username, password, deviceId: await deviceId() });
    if (me && me.username) currentUser = me;
    $('regPw').value = ''; $('regPw2').value = '';
    say('Welcome to Slime Protect!');
    await load();
  } catch (err) { /* api() already showed the message */ }
  finally { btn.disabled = false; btn.innerHTML = old; }
};
fetch('/api/config').then(r => r.json()).then(c => {
  if (c && c.allowSignup) { $('authtabs').hidden = false; $('signupnote').hidden = true; }
}).catch(() => {});
$('pwtoggle').onclick = () => {
  const showPw = $('pw').type === 'password';
  $('pw').type = showPw ? 'text' : 'password';
  $('eyeon').hidden = showPw; $('eyeoff').hidden = !showPw;
  $('pwtoggle').setAttribute('aria-label', showPw ? 'Hide password' : 'Show password');
  $('pw').focus();
};
$('list').onchange = () => show(discard() ? $('list').value : current.id);
$('code').oninput = () => { dirty = true; syncC(); };
$('new').onclick = async () => {
  if (!discard()) return;
  const name = prompt('Project name'); if (!name) return;
  const p = await api('projects', 'POST', { name }); projects.push(p); say('Project created.'); show(p.id, true); $('editor').scrollIntoView({ behavior: 'smooth' });
};
$('saveslug').onclick = async () => {
  const p = await api('projects/' + current.id, 'PATCH', { slug: $('slug').value.trim() });
  current.slug = p.slug;
  fillSettings(current);
  refreshLoader(current.id, 'loader');
  say('Link name saved.');
};
function tab(name) {
  for (const t of ['protect', 'projects', 'hub', 'chat', 'check', 'premium', 'blocker', 'profile', 'admin']) { $(t).hidden = t !== name; $('tab' + t).setAttribute('aria-pressed', t === name); }
  for (const b of $('topnav').children) b.setAttribute('aria-pressed', b.dataset.tab === name);
  $('crumb').textContent = name === 'protect' ? 'Protect' : name === 'projects' ? 'Projects' : name === 'hub' ? 'Hub' : name === 'chat' ? 'Chat' : name === 'check' ? 'Check' : name === 'premium' ? 'Premium' : name === 'blocker' ? 'Custom Blocker' : name === 'profile' ? 'Profile' : 'Admin Panel';
  if (name === 'admin') loadAdmin();
  if (name === 'projects') refreshProjectStats();
  if (name === 'hub') loadHubs();
  if (name === 'chat') { chatUnread = 0; chatBadge(); loadChat(true); }
  if (name === 'check') loadLive();
  if (name === 'blocker') loadBlocker();
  if (name === 'profile') { loadProfile(); loadBlocker(); }
  if (name === 'premium') loadPremium();
  const s = $(name);
  s.classList.remove('enter'); void s.offsetWidth; s.classList.add('enter');
  syncP(); syncC();
  closeDrawer();
  scrollTo({ top: 0, behavior: 'smooth' });
}
function pickTab(name) {
  if (!loggedIn) {
    pendingTab = name; closeDrawer();
    say('Log in first to open ' + (name === 'protect' ? 'Protect.' : name === 'projects' ? 'Projects.' : name === 'hub' ? 'Hub.' : name === 'chat' ? 'Chat.' : name === 'check' ? 'Check.' : name === 'premium' ? 'Premium.' : name === 'blocker' ? 'Custom Blocker.' : name === 'profile' ? 'Profile.' : 'the Admin Panel.'));
    $('user').focus();
    return;
  }
  tab(name);
}
$('tabprotect').onclick = () => pickTab('protect');
$('tabprojects').onclick = () => pickTab('projects');
$('tabhub').onclick = () => pickTab('hub');
$('tabchat').onclick = () => pickTab('chat');
$('tabprofile').onclick = () => pickTab('profile');
$('tabpremium').onclick = () => pickTab('premium');
$('tabcheck').onclick = () => pickTab('check');
$('tabblocker').onclick = () => pickTab('blocker');
$('userchip').onclick = () => pickTab('profile');
$('tabadmin').onclick = () => {
  if (!currentUser || currentUser.role !== 'admin') return say('Admin only.');
  pickTab('admin');
};
$('topnav').addEventListener('click', e => {
  const b = e.target.closest('[data-tab]');
  if (b) pickTab(b.dataset.tab);
});
$('protectbtn').onclick = async () => {
  const name = $('pname').value.trim(), code = $('pcode').value;
  const slug = slugify(name);
  if (slug.length < 3) return say('Enter a link name with at least 3 letters or numbers.');
  if (!code.trim()) return say('Paste your script first.');
  const btn = $('protectbtn'), old = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = '<span class="spin"></span>Protecting…';
  try {
    const p = await api('projects', 'POST',
      { name, fromProtect: true, highProtection: $('phpToggle').checked });
    try { await api('projects/' + p.id, 'PATCH', { slug, fromProtect: true }); }
    catch (e) { await api('projects/' + p.id, 'DELETE'); throw e; }
    const done = await api('projects/' + p.id, 'PUT', { code, publish: true });
    projects.push({ ...done, slug });
    if (!dirty) show(done.id);
    $('ploader').value = 'Loading loader…';
    await refreshLoader(p.id, 'ploader');
    $('result').hidden = false;
    say('Published. Need a key system? Add it in Projects.');
    $('result').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  } catch (e) { /* api() already showed the message */ }
  finally { btn.disabled = false; btn.innerHTML = old; }
};
async function copyLoader(inputId, btnId) {
  const input = $(inputId), btn = $(btnId), old = btn.textContent;
  try { await navigator.clipboard.writeText(input.value); }
  catch (e) { input.select(); document.execCommand('copy'); }
  btn.textContent = 'Copied ✓';
  setTimeout(() => { btn.textContent = old; }, 1600);
  say('Loader copied.');
}
$('pcopy').onclick = () => copyLoader('ploader', 'pcopy');
$('publish').onclick = () => store(true);
$('draft').onclick = () => store(false);
$('del').onclick = async () => {
  if (!confirm(\`Delete "\${current.name}"? Its raw link stops working.\`)) return;
  await api('projects/' + current.id, 'DELETE'); projects = projects.filter(p => p !== current); say('Deleted.'); show();
};
$('copy').onclick = () => copyLoader('loader', 'copy');
async function doLogout() {
  if (!discard()) return;
  await api('logout', 'POST');
  location.reload();
}
$('logout').onclick = doLogout;
$('editorBack').onclick = () => { $('editor').hidden = true; $('ksCard').hidden = true; $('keysCard').hidden = true; $('projects').scrollIntoView({ behavior: 'smooth' }); };




/* ---- Project stat cards ---- */
let projRange = 7;
function fmtNum(n) {
  n = Number(n || 0);
  if (n >= 1e6) return (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'M';
  if (n >= 1e3) return (n / 1e3).toFixed(1).replace(/\.0$/, '') + 'K';
  return String(n);
}
function renderProjectCards() {
  const grid = $('projGrid'); if (!grid) return;
  const q = ($('projSearch').value || '').trim().toLowerCase();
  grid.replaceChildren();
  const list = projects.filter(p => !q || (p.name || '').toLowerCase().includes(q));
  if (!list.length) {
    const e = document.createElement('p'); e.className = 'help';
    e.textContent = projects.length ? 'No scripts match your search.'
      : 'No scripts yet. Choose New project to protect your first script.';
    grid.append(e); return;
  }
  list.forEach((p, idx) => {
    const st = p.stats || { runs: 0, players: 0, liveNow: 0, days: {} };
    const card = document.createElement('div');
    card.className = 'proj-card' + (current && current.id === p.id ? ' selected' : '');
    card.style.animationDelay = (idx * 0.05) + 's';
    const title = document.createElement('div'); title.className = 'proj-title';
    title.append(document.createTextNode(p.name || 'Untitled'));
    const ext = document.createElement('span'); ext.className = 'ext'; ext.textContent = '↗';
    title.append(ext); card.append(title);
    const badge = document.createElement('span');
    if (p.highProtection) { badge.className = 'proj-badge strong'; badge.textContent = 'High Protection'; }
    else if (p.keySystem) { badge.className = 'proj-badge key'; badge.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-3px"><circle cx="8" cy="15" r="4.5"/><path d="m11.2 11.8 8.3-8.3"/><path d="m16 7 3 3"/></svg> Key System'; }
    else { badge.className = 'proj-badge'; badge.textContent = 'No protection'; }
    card.append(badge);
    if (p.published === null || p.published === undefined) {
      const un = document.createElement('span'); un.className = 'proj-badge';
      un.style.marginLeft = '8px'; un.textContent = 'Not published';
      card.append(un);
    }
    const stats = document.createElement('div'); stats.className = 'proj-stats';
    const tiles = [
      [fmtNum(st.runs), 'All-time runs', ''],
      [fmtNum(st.liveNow), 'Live now', st.liveNow ? 'live' : ''],
      [fmtNum(st.players), 'Players', ''],
      ['-', 'Avg session', '']
    ];
    for (const [val, label, cls] of tiles) {
      const tile = document.createElement('div'); tile.className = 'stat-tile ' + cls;
      const b = document.createElement('b'); b.textContent = val;
      const s = document.createElement('span'); s.textContent = label;
      tile.append(b, s); stats.append(tile);
    }
    card.append(stats);
    const act = document.createElement('div'); act.className = 'proj-activity';
    const counts = [];
    for (let i = projRange - 1; i >= 0; i--) {
      const d = new Date(Date.now() - i * 86400e3).toISOString().slice(0, 10);
      counts.push(Number((st.days || {})[d] || 0));
    }
    const max = Math.max(1, ...counts);
    for (const c of counts) {
      const bar = document.createElement('i');
      bar.style.height = Math.max(12, Math.round(c / max * 100)) + '%';
      if (c > 0) bar.className = 'hot';
      bar.title = c + ' runs';
      act.append(bar);
    }
    card.append(act);
    const totalRange = counts.reduce((a, b) => a + b, 0);
    const lab = document.createElement('div'); lab.className = 'proj-act-label';
    const l1 = document.createElement('span'); l1.textContent = projRange + 'd activity';
    const l2 = document.createElement('span');
    l2.textContent = totalRange ? fmtNum(totalRange) + ' runs' : 'No runs yet';
    lab.append(l1, l2); card.append(lab);
    const actions = document.createElement('div'); actions.className = 'proj-actions';
    const mkBtn = (label, cls, fn, title) => {
      const b = document.createElement('button'); b.type = 'button';
      b.className = 'btn ' + cls; b.innerHTML = label; if (title) b.title = title;
      b.onclick = fn; return b;
    };
    const openEditor = targetId => {
      if (!discard()) return;
      show(p.id, true);
      const el = $(targetId || 'editor');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    actions.append(
      mkBtn('<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-3px"><path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/></svg> Editor', 'btn-primary', () => openEditor('editor')),
      mkBtn('<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-3px"><circle cx="8" cy="15" r="4.5"/><path d="m11.2 11.8 8.3-8.3"/><path d="m16 7 3 3"/></svg>', 'icon-btn', () => openEditor('keysCard'), 'Keys'),
      mkBtn('<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-3px"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg> Loader', '', async () => {
        try {
          const data = await api('projects/' + p.id + '/loader');
          await navigator.clipboard.writeText(data.loader);
          say('Loader copied for ' + (p.name || 'script') + '.');
        } catch (e) {}
      }, 'Copy loader'),
      mkBtn('<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-3px"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.51 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9c.24.6.86 1 1.51 1H21a2 2 0 1 1 0 4h-.09c-.65 0-1.27.4-1.51 1z"/></svg>', 'icon-btn', () => openEditor('ksCard'), 'Settings'),
      mkBtn('···', 'icon-btn', async () => {
        if (!confirm('Delete "' + (p.name || 'this script') + '"? Its loader and keys will stop working.')) return;
        try {
          await api('projects/' + p.id, 'DELETE');
          projects = projects.filter(x => x.id !== p.id);
          say('Deleted ' + (p.name || 'script') + '.');
          show(projects[0] && projects[0].id);
        } catch (e) {}
      }, 'Delete')
    );
    card.append(actions);
    grid.append(card);
  });
}
async function refreshProjectStats() {
  if (!loggedIn) return;
  try {
    const fresh = await api('projects', 'GET', undefined, true);
    for (const f of fresh) {
      const local = projects.find(p => p.id === f.id);
      if (local) local.stats = f.stats;
    }
    renderProjectCards();
  } catch (e) { /* silent */ }
}
$('projSearch').addEventListener('input', renderProjectCards);
$('projRefresh').onclick = refreshProjectStats;
$('range7').onclick = () => { projRange = 7; $('range7').classList.add('on'); $('range30').classList.remove('on'); renderProjectCards(); };
$('range30').onclick = () => { projRange = 30; $('range30').classList.add('on'); $('range7').classList.remove('on'); renderProjectCards(); };



/* ---- Buy Premium: PayPal + GCash (PayMongo) auto payment ---- */
async function loadPremium() {
  try {
    const s = await api('premium/free-status', 'GET', undefined, true);
    const box = $('premiumState');
    const dur = s.durUnit === 'perm' ? 'Permanent'
      : s.durValue + ' ' + s.durUnit;
    if (s.premium) {
      box.innerHTML = '<p class="changes-left">You have Premium. Enjoy!</p>' +
        '<p class="help">Do the task again anytime to extend (' + dur + ' each time).</p>';
    } else {
      box.innerHTML = '<p class="help"><b>Free Premium: ' + dur + '</b> — complete ' +
        s.loops + ' loop(s) through the ' +
        (s.provider === 'none' ? 'task' : s.provider === 'lootlabs' ? 'LootLabs' : 'Linkvertise') +
        ' link to unlock.</p>';
    }
    $('freePremBtn').textContent = s.loopsDone > 0 && s.loopsDone < s.loops
      ? 'Continue loop ' + (s.loopsDone + 1) + ' of ' + s.loops
      : 'Get Free Premium (' + s.loops + ' loop' + (s.loops > 1 ? 's' : '') + ')';
    $('freePremClaim').hidden = !(s.loopsDone >= s.loops && s.loops > 0);
    if (s.loopsDone > 0)
      $('freePremHelp').textContent = 'Progress: ' + s.loopsDone + ' of ' + s.loops + ' loops done.';
  } catch (e) {}
}
$('freePremBtn').onclick = () => { location.href = '/get-premium'; };
$('freePremClaim').onclick = async e => {
  e.currentTarget.disabled = true;
  try {
    await api('premium/free-claim', 'POST', {});
    say('Premium unlocked. Enjoy!');
    const me = await api('me'); currentUser = me; setUser(me); loadPremium();
  } catch (err) { e.currentTarget.disabled = false; }
};
(async () => {
  const q = new URLSearchParams(location.search);
  if (q.get('premium') === 'loop') {
    history.replaceState(null, '', location.pathname);
    say('Loop ' + q.get('done') + ' of ' + q.get('needed') + ' done. ' +
      (q.get('done') >= q.get('needed') ? 'Tap Claim Premium!' : 'Tap Get Free Premium for the next loop.'));
  }
  if (q.get('premium') === 'wait') {
    history.replaceState(null, '', location.pathname);
    say('Too fast — spend at least ' + q.get('wait') + ' more seconds on the task.');
  }
})();

/* ---- Custom raw blocker (Premium) ---- */
function blockerPreview() {
  const mode = $('blockerMode').value, box = $('blockerPreview');
  $('blockerTextWrap').hidden = mode !== 'text';
  $('blockerSizeWrap').hidden = mode !== 'text';
  $('blockerUrlWrap').hidden = mode !== 'image' && mode !== 'video' && mode !== 'redirect';
  if (mode === 'off') box.innerHTML = '<span style="color:var(--mut)">Script not exist</span>';
  else if (mode === 'invisible') box.innerHTML = '<span style="color:var(--dim);font-size:.85rem">(blank page — nothing shown)</span>';
  else if (mode === 'redirect') box.innerHTML = '<span style="color:var(--mut);padding:16px;text-align:center;word-break:break-all">Bypassers get redirected to:<br><b style="color:var(--slime)">' +
    ($('blockerUrl').value.replace(/[<>&"]/g, '') || 'https://…') + '</b></span>';
  else if (mode === 'image' && $('blockerUrl').value)
    box.innerHTML = '<img src="' + $('blockerUrl').value.replace(/"/g, '') + '" style="max-width:100%;max-height:220px;object-fit:contain">';
  else if (mode === 'video' && $('blockerUrl').value)
    box.innerHTML = '<video src="' + $('blockerUrl').value.replace(/"/g, '') + '" autoplay loop muted playsinline style="max-width:100%;max-height:220px"></video>';
  else {
    const big = $('blockerSize').value === 'big';
    box.innerHTML = '<div style="text-align:center;padding:16px;word-break:break-word;font-size:' +
      (big ? '3.2rem' : '1.1rem') + ';font-weight:' + (big ? '800' : '500') + '"></div>';
    box.firstChild.textContent = $('blockerText').value || 'Your text here';
  }
}
async function loadBlocker() {
  try {
    const s = await api('profile/raw-blocker', 'GET', undefined, true);
    $('blockerSave').disabled = !s.premium;
    $('blockerHelp').textContent = s.premium
      ? 'Saved blocker applies to all your script raw links.'
      : 'Premium only. Free accounts keep the default blocker — buy Premium to customize.';
    if (s.blocker) {
      $('blockerMode').value = s.blocker.mode;
      $('blockerText').value = s.blocker.text || '';
      $('blockerSize').value = s.blocker.size || 'normal';
      $('blockerUrl').value = s.blocker.mediaUrl || '';
    }
    blockerPreview();
  } catch (e) {}
}
for (const id of ['blockerMode', 'blockerText', 'blockerSize', 'blockerUrl'])
  $(id).addEventListener('input', blockerPreview);
$('blockerFile').addEventListener('change', async e => {
  const file = e.target.files[0]; e.target.value = '';
  if (!file) return;
  if (file.size > 25 * 1024 * 1024) return say('Max 25 MB for blocker image/video.');
  $('blockerMode').value = file.type.startsWith('video/') ? 'video' : 'image';
  blockerPreview();
  const nameEl = $('blockerFileName');
  try {
    const CHUNK = 3 * 1024 * 1024;
    const total = Math.max(1, Math.ceil(file.size / CHUNK));
    for (let i = 0; i < total; i++) {
      nameEl.textContent = 'Uploading ' + file.name + '… ' +
        Math.round(i / total * 100) + '%';
      const dataUrl = await fileToDataUrl(file.slice(i * CHUNK, (i + 1) * CHUNK));
      await api('profile/raw-blocker/upload', 'POST', {
        mime: file.type, index: i, totalChunks: total,
        size: file.size, data: String(dataUrl).split(',')[1]
      });
    }
    const me = currentUser && currentUser.username;
    $('blockerUrl').value = '/blocker-media/' + me + '?v=' + Date.now();
    nameEl.textContent = file.name + ' uploaded — saving…';
    await api('profile/raw-blocker', 'POST', {
      mode: $('blockerMode').value, mediaUrl: $('blockerUrl').value
    });
    nameEl.textContent = file.name + ' — blocker saved.';
    say('Custom blocker saved.');
    blockerPreview();
  } catch (err) {
    nameEl.textContent = 'Upload failed — check connection and try again.';
  }
});
$('blockerSave').onclick = async () => {
  try {
    await api('profile/raw-blocker', 'POST', {
      mode: $('blockerMode').value, text: $('blockerText').value,
      size: $('blockerSize').value, mediaUrl: $('blockerUrl').value.trim()
    });
    say('Raw blocker saved.');
  } catch (e) {}
};

/* ---- Profile: PFP editor (unlimited) + username (5 changes) ---- */
let pfpImg = null, pfpScale = 1, pfpX = 0, pfpY = 0, pfpDirty = false;
function drawPfp() {
  const canvas = $('pfpCanvas'), ctx = canvas.getContext('2d');
  const S = canvas.width;
  ctx.clearRect(0, 0, S, S);
  ctx.fillStyle = '#123524'; ctx.fillRect(0, 0, S, S);
  if (!pfpImg) {
    ctx.fillStyle = '#4ade80';
    ctx.font = 'bold 220px system-ui, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(((currentUser && (currentUser.displayName || currentUser.username)) || '?').charAt(0).toUpperCase(), S / 2, S / 2 + 8);
    return;
  }
  const base = Math.max(S / pfpImg.width, S / pfpImg.height) * pfpScale;
  const w = pfpImg.width * base, h = pfpImg.height * base;
  ctx.drawImage(pfpImg, (S - w) / 2 + pfpX, (S - h) / 2 + pfpY, w, h);
}
function loadProfile() {
  if (!currentUser) return;
  const left = currentUser.usernameChangesLeft;
  const badge = $('usernameChangesLeft');
  badge.textContent = left === null || left === undefined ? 'Admin username cannot be changed'
    : left === 'unlimited' ? 'Premium: unlimited username changes'
    : left + (left === 1 ? ' change' : ' changes') + ' left (max 5, Premium = unlimited)';
  badge.classList.toggle('none', left === 0);
  $('usernameSave').disabled = !left;
  $('newUsername').value = '';
  $('newUsername').placeholder = currentUser.username;
  if (currentUser.pfpV && !pfpDirty) {
    const img = new Image();
    img.onload = () => { pfpImg = img; pfpScale = 1; pfpX = 0; pfpY = 0; $('pfpZoom').value = 100; drawPfp(); };
    img.onerror = () => { pfpImg = null; drawPfp(); };
    img.src = '/api/avatar/' + currentUser.username + '?v=' + currentUser.pfpV;
  } else drawPfp();
}
$('pfpFile').addEventListener('change', async e => {
  const file = e.target.files[0]; e.target.value = '';
  if (!file) return;
  try {
    // FileReader (data URL) works on every phone browser.
    const dataUrl = await fileToDataUrl(file);
    const img = new Image();
    img.onload = () => {
      pfpImg = img; pfpScale = 1; pfpX = 0; pfpY = 0; pfpDirty = true;
      $('pfpZoom').value = 100; drawPfp();
      say('Drag and zoom, then tap Save picture.');
    };
    img.onerror = () => say('Could not read that picture. Try a JPG or PNG (screenshot it first if it is HEIC).');
    img.src = dataUrl;
  } catch (err) { say('Could not read that picture. Try a JPG or PNG.'); }
});
$('pfpZoom').addEventListener('input', e => {
  pfpScale = Number(e.target.value) / 100; pfpDirty = true; drawPfp();
});
(() => {
  const canvas = $('pfpCanvas');
  let dragging = false, lastX = 0, lastY = 0;
  canvas.addEventListener('pointerdown', e => {
    dragging = true; lastX = e.clientX; lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', e => {
    if (!dragging || !pfpImg) return;
    const ratio = canvas.width / canvas.getBoundingClientRect().width;
    pfpX += (e.clientX - lastX) * ratio; pfpY += (e.clientY - lastY) * ratio;
    lastX = e.clientX; lastY = e.clientY; pfpDirty = true; drawPfp();
  });
  canvas.addEventListener('pointerup', () => { dragging = false; });
  canvas.addEventListener('pointercancel', () => { dragging = false; });
})();
$('pfpSave').onclick = async () => {
  if (!pfpImg) return say('Choose a picture first.');
  const out = document.createElement('canvas'); out.width = 256; out.height = 256;
  const ctx = out.getContext('2d');
  const S = 256;
  const base = Math.max(S / pfpImg.width, S / pfpImg.height) * pfpScale;
  const w = pfpImg.width * base, h = pfpImg.height * base;
  const ratio = S / $('pfpCanvas').width;
  ctx.drawImage(pfpImg, (S - w) / 2 + pfpX * ratio, (S - h) / 2 + pfpY * ratio, w, h);
  const data = out.toDataURL('image/jpeg', 0.88).split(',')[1];
  const btn = $('pfpSave'); btn.disabled = true;
  try {
    const me = await api('profile/pfp', 'POST', { mime: 'image/jpeg', data });
    currentUser = me; pfpDirty = false; setUser(me);
    say('Profile picture updated! 🖼️');
  } catch (e) {} finally { btn.disabled = false; }
};
$('pfpRemove').onclick = async () => {
  try {
    const me = await api('profile/pfp', 'DELETE');
    currentUser = me; pfpImg = null; pfpDirty = false; setUser(me); drawPfp();
    say('Profile picture removed.');
  } catch (e) {}
};
$('usernameSave').onclick = async () => {
  const next = $('newUsername').value.trim().toLowerCase();
  if (!next) return say('Type your new username first.');
  if (!confirm('Change username to "' + next + '"?' + (currentUser.usernameChangesLeft === 'unlimited' ? ' Premium: unlimited changes.' : ' This uses 1 of your 5 changes.'))) return;
  const btn = $('usernameSave'); btn.disabled = true;
  try {
    const me = await api('profile/username', 'POST', { username: next });
    currentUser = me; setUser(me); loadProfile();
    say('Username changed to ' + me.username + '! ' + (me.usernameChangesLeft === 'unlimited' ? ' Unlimited changes.' : me.usernameChangesLeft + ' changes left.'));
  } catch (e) {} finally { btn.disabled = false; loadProfile(); }
};

/* ---- Chat (all account holders) + Live script users ---- */
let chatLastTs = 0, chatUnread = 0, chatPollTimer = null, chatPendingMedia = null, chatSeenIds = {};
function chatBadge() {
  for (const id of ['chatBadge', 'chatBadgeNav']) {
    const b = $(id); if (!b) continue;
    b.textContent = chatUnread > 99 ? '99+' : String(chatUnread);
    b.classList.toggle('show', chatUnread > 0);
  }
}
function chatTime(ts) {
  return new Date(ts).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
}
function renderChatMsg(m) {
  const wrap = document.createElement('div');
  wrap.className = 'chat-msg' + (currentUser && m.user === currentUser.username ? ' me' : '');
  const ava = document.createElement('span'); ava.className = 'chat-ava';
  if (m.pfpV) {
    const img = document.createElement('img');
    img.src = '/api/avatar/' + m.user + '?v=' + m.pfpV; img.alt = ''; img.loading = 'lazy';
    img.onerror = () => { ava.textContent = (m.display || m.user || '?').charAt(0); };
    ava.append(img);
  } else ava.textContent = (m.display || m.user || '?').charAt(0);
  const bubble = document.createElement('div'); bubble.className = 'chat-bubble';
  const meta = document.createElement('div'); meta.className = 'chat-meta';
  const name = document.createElement('b'); name.textContent = m.display || m.user;
  meta.append(name);
  if (m.role === 'admin' || m.premium) {
    const badge = document.createElement('span'); badge.className = 'role-badge';
    badge.textContent = m.role === 'admin' ? 'Admin' : 'Premium';
    meta.append(badge);
  }
  if (m.title && m.title.text) {
    const tb = document.createElement('span');
    tb.className = 'role-badge title-badge';
    tb.textContent = m.title.text;
    tb.style.color = m.title.color;
    tb.style.borderColor = m.title.color;
    meta.append(tb);
  }
  const when = document.createElement('span'); when.textContent = chatTime(m.ts); meta.append(when);
  if (currentUser && (m.user === currentUser.username || currentUser.role === 'admin')) {
    const del = document.createElement('button'); del.className = 'chat-del'; del.type = 'button';
    del.textContent = 'Delete'; del.title = 'Delete message';
    del.onclick = async () => {
      if (!confirm('Delete this message?')) return;
      try { await api('chat/' + m.id, 'DELETE'); wrap.remove(); delete chatSeenIds[m.id]; }
      catch (e) {}
    };
    meta.append(del);
  }
  bubble.append(meta);
  if (m.text) {
    const tx = document.createElement('div'); tx.className = 'chat-text'; tx.textContent = m.text;
    bubble.append(tx);
  }
  if (m.mediaId && m.kind === 'image') {
    const img = document.createElement('img'); img.className = 'chat-media';
    img.src = '/api/chat/media/' + m.mediaId; img.alt = m.mediaName || 'Shared picture'; img.loading = 'lazy';
    img.onclick = () => window.open(img.src, '_blank');
    bubble.append(img);
  }
  if (m.mediaId && m.kind === 'video') {
    const v = document.createElement('video'); v.className = 'chat-media';
    v.src = '/api/chat/media/' + m.mediaId; v.controls = true; v.playsInline = true; v.preload = 'metadata';
    bubble.append(v);
  }
  wrap.append(ava, bubble);
  return wrap;
}
async function loadChat(scroll) {
  if (!loggedIn) return;
  try {
    const data = await api('chat?after=' + chatLastTs, 'GET', undefined, true);
    const box = $('chatMsgs');
    const nearBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 160;
    let added = 0;
    for (const m of data.messages || []) {
      if (chatSeenIds[m.id]) continue;
      chatSeenIds[m.id] = true; added++;
      if (m.ts > chatLastTs) chatLastTs = m.ts;
      box.append(renderChatMsg(m));
      if ($('chat').hidden && currentUser && m.user !== currentUser.username) chatUnread++;
    }
    if (!box.children.length) {
      const e = document.createElement('div'); e.className = 'chat-empty';
      e.textContent = 'No messages yet. Say hello! 👋'; box.append(e);
    } else {
      const empty = box.querySelector('.chat-empty'); if (empty && added) empty.remove();
    }
    if (data.quota) {
      const q = data.quota;
      $('chatPlanBadge').textContent = q.premium ? 'Premium · Unlimited'
        : 'Free · 20 MB per send';
      $('chatLimitHelp').textContent = q.premium
        ? 'Premium account: unlimited picture/video size. Messages are visible to all account holders.'
        : 'Free account: send anytime, max 20 MB per picture/video. Premium = unlimited size — buy it from the owner.';
      if (currentUser) currentUser.premium = !!q.premium;
    }
    chatBadge();
    if (scroll || nearBottom) box.scrollTop = box.scrollHeight;
  } catch (e) { /* silent poll */ }
}
function startChatPolling() {
  if (chatPollTimer) return;
  loadChat(false);
  chatPollTimer = setInterval(() => {
    loadChat(false);
    if (!$('check').hidden) loadLive();
  }, 4000);
}
function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result); r.onerror = reject; r.readAsDataURL(file);
  });
}
async function prepareChatMedia(file) {
  const isImage = file.type.startsWith('image/');
  const isVideo = file.type.startsWith('video/');
  if (!isImage && !isVideo) throw new Error('Only pictures and videos can be sent.');
  const premium = !!(currentUser && (currentUser.premium || currentUser.role === 'admin'));
  if (!premium && file.size > 20 * 1024 * 1024)
    throw new Error('Free limit is 20 MB per send. Buy Premium from the owner for unlimited size.');
  if (premium && file.size > 500 * 1024 * 1024)
    throw new Error('File is over the 500 MB safety cap.');
  if (isImage && file.type !== 'image/gif' && file.size > 400 * 1024) {
    // Compress big photos so they fit and load fast.
    const url = URL.createObjectURL(file);
    try {
      const img = await new Promise((resolve, reject) => {
        const i = new Image(); i.onload = () => resolve(i); i.onerror = reject; i.src = url;
      });
      const scale = Math.min(1, 1280 / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale); canvas.height = Math.round(img.height * scale);
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
      const blob = await (await fetch(dataUrl)).blob();
      return { kind: 'image', mime: 'image/jpeg', name: file.name, file: blob };
    } finally { URL.revokeObjectURL(url); }
  }
  // Keep the original file; it uploads in chunks when sending.
  return { kind: isImage ? 'image' : 'video', mime: file.type, name: file.name, file };
}
$('chatFile').addEventListener('change', async e => {
  const file = e.target.files[0]; e.target.value = '';
  if (!file) return;
  try {
    chatPendingMedia = await prepareChatMedia(file);
    const prev = $('chatPreview'); prev.replaceChildren(); prev.classList.add('show');
    const el = document.createElement(chatPendingMedia.kind === 'video' ? 'video' : 'img');
    el.src = URL.createObjectURL(chatPendingMedia.file);
    if (chatPendingMedia.kind === 'video') { el.muted = true; el.playsInline = true; }
    const label = document.createElement('span');
    label.textContent = (chatPendingMedia.kind === 'video' ? '' : '') + file.name + ' — ready to send';
    const clear = document.createElement('button'); clear.className = 'btn btn-small'; clear.type = 'button';
    clear.textContent = 'Remove';
    clear.onclick = () => { chatPendingMedia = null; prev.classList.remove('show'); prev.replaceChildren(); };
    prev.append(el, label, clear);
    $('chatInput').focus();
  } catch (err) { say(err.message || 'Could not read that file.'); }
});
async function sendChat() {
  const input = $('chatInput'), text = input.value.trim();
  if (!text && !chatPendingMedia) return;
  const btn = $('chatSend'); btn.disabled = true; btn.textContent = 'Sending…';
  try {
    let mediaUploadId;
    if (chatPendingMedia) {
      const file = chatPendingMedia.file;
      const CHUNK = 3 * 1024 * 1024;
      const totalChunks = Math.max(1, Math.ceil(file.size / CHUNK));
      const uploadId = [...crypto.getRandomValues(new Uint8Array(16))]
        .map(b => b.toString(16).padStart(2, '0')).join('');
      for (let i = 0; i < totalChunks; i++) {
        btn.textContent = 'Uploading ' + Math.round((i / totalChunks) * 100) + '%';
        const slice = file.slice(i * CHUNK, (i + 1) * CHUNK);
        const dataUrl = await fileToDataUrl(slice);
        await api('chat/upload', 'POST', {
          uploadId, index: i, totalChunks, size: file.size,
          mime: chatPendingMedia.mime, name: chatPendingMedia.name,
          data: String(dataUrl).split(',')[1]
        });
      }
      mediaUploadId = uploadId;
    }
    const sent = await api('chat', 'POST', { text, mediaUploadId });
    input.value = ''; chatPendingMedia = null;
    if (sent && sent.message && !chatSeenIds[sent.message.id]) {
      chatSeenIds[sent.message.id] = true;
      if (sent.message.ts > chatLastTs) chatLastTs = sent.message.ts;
      const box = $('chatMsgs');
      const empty = box.querySelector('.chat-empty'); if (empty) empty.remove();
      box.append(renderChatMsg(sent.message));
      box.scrollTop = box.scrollHeight;
    }
    $('chatPreview').classList.remove('show'); $('chatPreview').replaceChildren();
    await loadChat(true);
  } catch (e) { /* api() already showed the message */ }
  finally { btn.disabled = false; btn.textContent = 'Send'; }
}
$('chatSend').onclick = sendChat;
$('chatInput').addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendChat(); }
});
async function loadLive() {
  if (!loggedIn) return;
  try {
    const data = await api('live', 'GET', undefined, true);
    const box = $('liveList'); box.replaceChildren();
    const scripts = data.scripts || [];
    if (!scripts.length) {
      const p = document.createElement('p'); p.className = 'help';
      p.textContent = 'No scripts yet. Protect a script first, then live users show here.';
      box.append(p); return;
    }
    for (const s of scripts) {
      const row = document.createElement('div'); row.className = 'live-row';
      const top = document.createElement('div'); top.className = 'live-top';
      const name = document.createElement('span'); name.className = 'live-name';
      name.textContent = s.name + (s.owner && currentUser && currentUser.role === 'admin' ? ' (' + s.owner + ')' : '');
      const count = document.createElement('span');
      count.className = 'live-count' + (s.users.length ? '' : ' zero');
      count.textContent = s.users.length ? ' ' + s.users.length + ' using now' : '0 using now';
      top.append(name, count); row.append(top);
      const who = document.createElement('div'); who.className = 'live-who';
      if (!s.users.length) who.textContent = 'Nobody in the last 5 minutes.';
      for (const u of s.users) {
        const line = document.createElement('div');
        const b = document.createElement('b'); b.textContent = u.who;
        line.append(b, document.createTextNode(' · ' + u.via + ' · ' + chatTime(u.ts) +
          (u.ip ? ' · ' + u.ip : '')));
        who.append(line);
      }
      row.append(who); box.append(row);
    }
  } catch (e) { /* silent poll */ }
}
$('liveRefresh').onclick = loadLive;

/* ---- Hub: combine published scripts into one loader ---- */
let hubs = [], hubProjects = [], editingHubId = null, hubOrder = [];
function hubSlugPreview() {
  const slug = slugify($('hubSlug').value.trim() || $('hubName').value.trim());
  const b = document.createElement('b');
  b.textContent = slug || 'your-hub-name';
  $('hubSlugPreview').replaceChildren('Hub loader: loadstring(game:HttpGet("'
    + location.origin + '/hub/', b, '"))()');
}
$('hubName').addEventListener('input', hubSlugPreview);
$('hubSlug').addEventListener('input', hubSlugPreview);
function hubTag(text, on) {
  const t = document.createElement('span');
  t.className = 'tag' + (on ? ' on' : '');
  t.textContent = text;
  return t;
}
function renderHubPicks() {
  const list = $('hubPickList');
  list.replaceChildren();
  const byId = {};
  for (const p of hubProjects) byId[p.id] = p;
  // Selected scripts first, in Hub order (arrows move them in-game);
  // then the rest of your scripts to add.
  const rows = hubOrder.map(id => byId[id] || { id, name: 'Removed script', slug: '',
      published: false, keySystem: false, highProtection: false, removed: true })
    .concat(hubProjects.filter(p => hubOrder.indexOf(p.id) < 0));
  if (!rows.length) {
    $('hubPickHelp').textContent =
      'No scripts yet. Publish a script in Protect or Projects first, then come back to build your Hub.';
  } else {
    $('hubPickHelp').textContent = hubOrder.length + ' of 20 selected. ' +
      'Only published scripts can be added. A script you unpublish or delete later ' +
      'disappears from the Hub by itself.';
  }
  $('hubPickCount').textContent = hubOrder.length +
    (hubOrder.length === 1 ? ' script' : ' scripts') + ' selected';
  for (const p of rows) {
    const idx = hubOrder.indexOf(p.id);
    const selected = idx >= 0;
    const row = document.createElement('div');
    row.className = 'pickrow' + (selected ? ' sel' : '') + (!p.published && !selected ? ' off' : '');
    const box = document.createElement('input');
    box.type = 'checkbox'; box.checked = selected;
    box.disabled = !p.published && !selected;
    box.setAttribute('aria-label', 'Include ' + p.name + ' in this Hub');
    box.onchange = () => {
      if (box.checked) {
        if (hubOrder.length >= 20) { box.checked = false; return say('A Hub can hold up to 20 scripts.'); }
        hubOrder.push(p.id);
      } else hubOrder = hubOrder.filter(x => x !== p.id);
      renderHubPicks();
    };
    const tx = document.createElement('div'); tx.className = 'ptx';
    const nm = document.createElement('div'); nm.className = 'pname2'; nm.textContent = p.name;
    const meta = document.createElement('div'); meta.className = 'pmeta';
    meta.append(hubTag(p.published ? 'Published' : (p.removed ? 'Removed' : 'Draft only'), p.published),
      hubTag('Key ' + (p.keySystem ? 'on' : 'off'), p.keySystem),
      hubTag('High Protection ' + (p.highProtection ? 'on' : 'off'), p.highProtection));
    const slugLine = document.createElement('div');
    slugLine.textContent = p.slug ? '/raw/' + p.slug : 'No link name yet — the Hub still works.';
    meta.append(slugLine);
    if (!p.published && selected) {
      const warn = document.createElement('div');
      warn.textContent = 'Not available in-game right now. Uncheck it before saving, or publish it again.';
      meta.append(warn);
    }
    tx.append(nm, meta);
    row.append(box, tx);
    if (selected) {
      const btns = document.createElement('div'); btns.className = 'orderbtns';
      const up = document.createElement('button');
      up.type = 'button'; up.textContent = '▲'; up.disabled = idx === 0;
      up.setAttribute('aria-label', 'Move ' + p.name + ' up');
      up.onclick = () => { hubOrder.splice(idx, 1); hubOrder.splice(idx - 1, 0, p.id); renderHubPicks(); };
      const down = document.createElement('button');
      down.type = 'button'; down.textContent = '▼'; down.disabled = idx === hubOrder.length - 1;
      down.setAttribute('aria-label', 'Move ' + p.name + ' down');
      down.onclick = () => { hubOrder.splice(idx, 1); hubOrder.splice(idx + 1, 0, p.id); renderHubPicks(); };
      btns.append(up, down);
      row.append(btns);
    }
    list.append(row);
  }
}
function resetHubForm() {
  editingHubId = null; hubOrder = [];
  $('hubName').value = ''; $('hubSlug').value = '';
  $('hubFormTitle').textContent = 'Create a Hub';
  $('hubSave').textContent = 'Create Hub';
  $('hubCancel').hidden = true;
  hubSlugPreview(); renderHubPicks();
}
function editHub(h) {
  editingHubId = h.id; hubOrder = h.projectIds.slice();
  $('hubName').value = h.name; $('hubSlug').value = h.slug;
  $('hubFormTitle').textContent = 'Edit Hub';
  $('hubSave').textContent = 'Save Hub changes';
  $('hubCancel').hidden = false;
  hubSlugPreview(); renderHubPicks();
  $('hubName').scrollIntoView({ behavior: 'smooth', block: 'center' });
  say('Editing "' + h.name + '". The loader link stays the same unless you change the link name.');
}
function renderHubs() {
  const list = $('hubList');
  list.replaceChildren();
  if (!hubs.length) {
    const e = document.createElement('p');
    e.className = 'empty-keys';
    e.textContent = 'No Hubs yet. Create your first Hub above.';
    list.append(e);
    return;
  }
  for (const h of hubs) {
    const row = document.createElement('div'); row.className = 'hubrow';
    const top = document.createElement('div'); top.className = 'htop';
    const nm = document.createElement('span'); nm.className = 'hname'; nm.textContent = h.name;
    const badge = document.createElement('span'); badge.className = 'count-badge';
    badge.textContent = h.scriptCount + (h.scriptCount === 1 ? ' script' : ' scripts');
    top.append(nm, badge);
    const meta = document.createElement('div'); meta.className = 'hmeta';
    const names = h.scripts.map(sc => sc.available ? sc.name : sc.name + ' (unavailable)').join('  •  ');
    meta.textContent = '/hub/' + h.slug + (names ? '  —  ' + names : '');
    const copy = document.createElement('div'); copy.className = 'copyrow'; copy.style.marginTop = '11px';
    const input = document.createElement('input');
    input.id = 'hubloader-' + h.id; input.readOnly = true; input.value = h.loader;
    input.className = 'loader-input'; input.setAttribute('aria-label', 'Hub loader for ' + h.name);
    const copyBtn = document.createElement('button');
    copyBtn.type = 'button'; copyBtn.className = 'btn btn-primary'; copyBtn.textContent = 'Copy loader';
    copyBtn.id = 'hubcopy-' + h.id;
    copyBtn.onclick = () => copyLoader(input.id, copyBtn.id);
    copy.append(input, copyBtn);
    const acts = document.createElement('div'); acts.className = 'hacts';
    const dl = document.createElement('button');
    dl.type = 'button'; dl.className = 'btn btn-small'; dl.textContent = 'Download .lua';
    dl.onclick = () => downloadLoader(input.id, h.slug + '-hub');
    const ed = document.createElement('button');
    ed.type = 'button'; ed.className = 'btn btn-small'; ed.textContent = 'Edit';
    ed.onclick = () => editHub(h);
    const del = document.createElement('button');
    del.type = 'button'; del.className = 'btn btn-small btn-danger'; del.textContent = 'Delete Hub';
    del.onclick = async () => {
      if (!confirm('Delete the Hub "' + h.name + '"? Its loader stops working. Your scripts stay.')) return;
      await api('hubs/' + h.id, 'DELETE');
      if (editingHubId === h.id) resetHubForm();
      say('Hub deleted.');
      loadHubs();
    };
    acts.append(dl, ed, del);
    row.append(top, meta, copy, acts);
    list.append(row);
  }
}
async function loadHubs() {
  const premium = !!(currentUser && (currentUser.premium || currentUser.role === 'admin'));
  $('hubLock').hidden = premium;
  $('hubFormCard').hidden = !premium;
  try {
    const data = await api('hubs');
    hubs = data.hubs || []; hubProjects = data.projects || [];
    renderHubPicks(); renderHubs(); hubSlugPreview();
  } catch (e) { /* api() already showed the message */ }
}
$('hubRefresh').onclick = loadHubs;
$('hubCancel').onclick = () => { resetHubForm(); say('Edit cancelled.'); };
$('hubSave').onclick = async () => {
  const name = $('hubName').value.trim();
  const slug = slugify($('hubSlug').value.trim() || name);
  if (!name) return say('Enter a Hub name first.');
  if (slug.length < 3) return say('Enter a Hub link name with at least 3 letters or numbers.');
  if (!hubOrder.length) return say('Select at least 1 published script for your Hub.');
  if (hubOrder.length > 20) return say('A Hub can hold up to 20 scripts.');
  const btn = $('hubSave'), old = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = '<span class="spin"></span>' + (editingHubId ? 'Saving…' : 'Creating…');
  try {
    const body = { name, slug, projectIds: hubOrder.slice() };
    if (editingHubId) await api('hubs/' + editingHubId, 'PATCH', body);
    else await api('hubs', 'POST', body);
    say(editingHubId ? 'Hub saved. Same loader, updated script list.' : 'Hub created. Copy your Hub loader below.');
    resetHubForm();
    await loadHubs();
    $('hubList').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  } catch (e) { /* api() already showed the message */ }
  finally { btn.disabled = false; btn.innerHTML = old; }
};

/* ---- key system settings ---- */
let ksDur = '24h';
const DUR_LABEL = { '12h': '12 Hours', '24h': '24 Hours', '2d': '2 Days', 'perm': 'Permanent' };
function wirePills(id, set) {
  $(id).addEventListener('click', e => {
    const b = e.target.closest('[data-dur]'); if (!b) return;
    set(b.dataset.dur);
    for (const x of $(id).children) x.setAttribute('aria-pressed', x === b);
  });
}
wirePills('ksDurPills', d => { ksDur = d; });
function setPills(id, dur) {
  for (const x of $(id).children) x.setAttribute('aria-pressed', x.dataset.dur === dur);
}
function gatherSettings(pre) {
  const out = {
    keySystem: $('ksToggle').checked,
    highProtection: $('hpToggle').checked,
    strongAntiBypass: $('ksStrongToggle').checked,
    checkpointWait: parseInt($('ksWait').value, 10) || 25,
    keyLoops: parseInt($('ksLoops').value, 10) || 1,
    keyDuration: ksDur,
    monetizeProvider: $('ksProvider').value,
    monetizeUrl: $('ksMonUrl').value.trim(),
    paypalUrl: $('ksPaypal').value.trim(),
    paypalPrice: $('ksPrice').value.trim()
  };
  const lv = $('ksLvToken').value.trim();
  if (lv) out.linkvertiseToken = lv;
  return out;
}
function updateStrongUI() {
  const strong = $('ksStrongToggle').checked;
  const provider = $('ksProvider').value;
  $('ksLootBox').hidden = !(strong && provider === 'lootlabs');
  $('ksLvBox').hidden = !(strong && provider === 'linkvertise');
  const warn = $('ksStrongWarn');
  let text = '';
  if (strong && provider === 'linkvertise' && current && !current.linkvertiseTokenSet &&
      !$('ksLvToken').value.trim())
    text = 'Strong Anti-Bypass is ON but no Linkvertise token is saved yet. ' +
      'Users cannot create keys until you paste the token above and save.';
  else if (strong && provider === 'lootlabs' && current && !current.lastPostbackAt)
    text = 'Strong anti-bypass not active yet — LootLabs postback not received. ' +
      'Get Key uses checkpoint mode until you finish setup and complete one test task.';
  else if (!strong && provider !== 'none')
    text = 'Strong Anti-Bypass is OFF: the old timer checkpoint can be bypassed with link-bypasser sites.';
  warn.hidden = !text;
  warn.textContent = text;
}
function validateSettings(s) {
  if (!(s.checkpointWait >= 10 && s.checkpointWait <= 120))
    return 'Anti-bypass wait must be 10 to 120 seconds.';
  if (s.keySystem && s.monetizeProvider !== 'none' && !s.monetizeUrl)
    return 'Paste your ' + (s.monetizeProvider === 'linkvertise' ? 'Linkvertise' : 'LootLabs') + ' link first.';
  if (s.monetizeUrl && !/^https:\\/\\/\\S+$/.test(s.monetizeUrl))
    return 'Monetization link must start with https://';
  if (s.paypalUrl && !/^https:\\/\\/(www\\.)?paypal\\.(me|com)\\/\\S+$/.test(s.paypalUrl))
    return 'PayPal link must be like https://paypal.me/yourname';
  return '';
}
function fillSettings(p) {
  $('ksCard').hidden = false;
  $('ksToggle').checked = !!p.keySystem;
  $('hpToggle').checked = p.highProtection === undefined ? !!p.keySystem : !!p.highProtection;
  $('ksWait').value = p.checkpointWait || 25;
  $('ksLoops').value = p.keyLoops || 1;
  $('ksBody').classList.toggle('open', !!p.keySystem);
  ksDur = DUR_LABEL[p.keyDuration] ? p.keyDuration : '24h';
  setPills('ksDurPills', ksDur);
  $('ksProvider').value = p.monetizeProvider || 'none';
  $('ksStrongToggle').checked = p.strongAntiBypass === undefined
    ? (p.monetizeProvider && p.monetizeProvider !== 'none') : !!p.strongAntiBypass;
  $('ksLvToken').value = '';
  $('ksLvToken').placeholder = p.linkvertiseTokenSet
    ? 'Token saved (••••' + (p.linkvertiseTokenLast4 || '') + ') — paste to replace'
    : 'Paste auth token';
  $('ksLvTokenStatus').textContent = p.linkvertiseTokenSet
    ? '✓ Token saved. Leave blank to keep it.' : 'No token saved yet.';
  $('ksPostback').value = p.lootlabsPostbackUrl || 'Save settings once to get your postback URL';
  $('ksPostbackCopy').disabled = !p.lootlabsPostbackUrl;
  const pb = $('ksPostbackStatus');
  if (p.lastPostbackAt) {
    pb.className = 'okline';
    pb.textContent = '✓ Postback received ' +
      new Date(p.lastPostbackAt).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) +
      ' — LootLabs confirmation is working.';
    $('ksLootBox').classList.add('ok');
  } else {
    pb.className = 'warnline';
    pb.textContent = 'Strong anti-bypass not active yet — LootLabs postback not received. Get Key uses checkpoint mode until you finish setup and complete one test task.';
    $('ksLootBox').classList.remove('ok');
  }
  $('ksMonUrl').value = p.monetizeUrl || '';
  $('ksPaypal').value = p.paypalUrl || '';
  $('ksPrice').value = p.paypalPrice || '';
  const slug = p.slug || '';
  $('ksDest').value = slug ? location.origin + '/key/' + slug + '/done' : 'Set a link name above first';
  $('ksKeyPage').value = slug ? location.origin + '/key/' + slug : 'Set a link name above first';
  $('ksDestCopy').disabled = !slug;
  $('ksKeyPageCopy').disabled = !slug;
  $('keysCard').hidden = !p.keySystem;
  $('mkDur').value = ksDur;
  updateStrongUI();
  if (p.keySystem) loadKeys();
}
$('ksStrongToggle').addEventListener('change', updateStrongUI);
$('ksProvider').addEventListener('change', updateStrongUI);
$('ksLvToken').addEventListener('input', updateStrongUI);
$('ksToggle').addEventListener('change', () => {
  if ($('ksToggle').checked) $('hpToggle').checked = true;
  $('ksBody').classList.toggle('open', $('ksToggle').checked);
  $('keysCard').hidden = !$('ksToggle').checked;
  if ($('ksToggle').checked) loadKeys();
});
async function copyText(inputId, btnId, msg) {
  const input = $(inputId), btn = $(btnId), old = btn.textContent;
  try { await navigator.clipboard.writeText(input.value); }
  catch (e) { input.select(); document.execCommand('copy'); }
  btn.textContent = 'Copied ✓';
  setTimeout(() => { btn.textContent = old; }, 1600);
  say(msg);
}
$('ksDestCopy').onclick = () => copyText('ksDest', 'ksDestCopy', 'Destination URL copied.');
$('ksPostbackCopy').onclick = () => copyText('ksPostback', 'ksPostbackCopy', 'Postback URL copied. Paste it in LootLabs → Advanced → Postback.');
$('ksTestPostback').onclick = () => {
  if (!current || !current.slug) return say('Set a link name above and save it first.');
  window.open(location.origin + '/key/' + current.slug + '/start?test=1', '_blank');
  say('Finish that task once. When LootLabs confirms it, Strong Anti-Bypass activates for everyone.');
};
$('ksKeyPageCopy').onclick = () => copyText('ksKeyPage', 'ksKeyPageCopy', 'Key page link copied.');
$('mkCopy').onclick = () => copyText('mkKey', 'mkCopy', 'Key copied.');
$('ksSave').onclick = async () => {
  if (!current) return;
  const s = gatherSettings('ks');
  const err = validateSettings(s); if (err) return say(err);
  const btn = $('ksSave'), old = btn.innerHTML;
  btn.disabled = true; btn.innerHTML = '<span class="spin"></span>Saving…';
  try {
    const p = await api('projects/' + current.id, 'PATCH', s);
    Object.assign(current, p);
    fillSettings(current);
    refreshLoader(current.id, 'loader');
    say('Settings saved. Key system ' + (s.keySystem ? 'ON' : 'OFF') +
      ', High Protection ' + (s.highProtection ? 'ON' : 'OFF') +
      ', Strong Anti-Bypass ' + (s.strongAntiBypass ? 'ON.' : 'OFF.'));
  } catch (e) { /* api() already showed the message */ }
  finally { btn.disabled = false; btn.innerHTML = old; }
};
/* ---- keys manager ---- */
const escHtml = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmtDate = t => t === null ? 'Permanent' : new Date(t).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
async function loadKeys() {
  if (!current) return;
  let keys;
  try { keys = await api('projects/' + current.id + '/keys'); }
  catch (e) { return; }
  if (!keys.length) {
    $('keysList').innerHTML = '<p class="empty-keys">No keys yet. Users create keys on your key page, or create one manually above.</p>';
    return;
  }
  $('keysList').innerHTML = keys.map(k => {
    const src = k.source === 'manual' ? 'Manual' : k.source === 'task' ? 'Task' : 'Free';
    const st = k.status === 'active' ? 'Active' : k.status === 'expired' ? 'Expired' : 'Revoked';
    return '<div class="keyrow"><div class="ktop"><span class="kmasked">' + escHtml(k.masked) + '</span>' +
      '<span class="st ' + k.status + '">' + st + '</span></div>' +
      '<div class="kmeta">' + src + ' · ' + (DUR_LABEL[k.duration] || k.duration) +
      ' · Created ' + fmtDate(k.created) +
      '<br>Expires: ' + fmtDate(k.expiresAt) + ' · ' + (k.hwidBound ? 'Locked to 1 device ✓' : 'Not used yet (locks to first device)') +
      '<br>Watermark: ' + escHtml(k.watermark || '—') + ' · Verifies: ' + (k.verifyCount || 0) +
      (k.lastVerifyAt ? ' · Last verify: ' + fmtDate(k.lastVerifyAt) : '') +
      (k.lastIpMasked ? ' · Last IP: ' + escHtml(k.lastIpMasked) : '') +
      (k.hwidMismatchCount ? ' · <span style="color:#fbbf24">Device mismatches: ' + k.hwidMismatchCount + '</span>' : '') +
      '</div>' +
      '<div class="kacts">' +
      (k.status !== 'revoked' ? '<button class="btn btn-small btn-danger" data-act="revoke" data-id="' + k.id + '" type="button">Revoke</button>' : '') +
      (k.hwidBound ? '<button class="btn btn-small" data-act="reset-hwid" data-id="' + k.id + '" type="button">Reset device lock (allow new device)</button>' : '') +
      '</div></div>';
  }).join('');
}
$('keysRefresh').onclick = loadKeys;
$('keysList').addEventListener('click', async e => {
  const b = e.target.closest('[data-act]'); if (!b || !current) return;
  if (b.dataset.act === 'revoke' && !confirm('Revoke this key? It will stop working right away.')) return;
  b.disabled = true;
  try {
    await api('projects/' + current.id + '/keys/' + b.dataset.id + '/' + b.dataset.act, 'POST');
    say(b.dataset.act === 'revoke' ? 'Key revoked.' : 'Device lock reset.');
    loadKeys();
  } catch (err) { b.disabled = false; }
});
$('mkCreate').onclick = async () => {
  if (!current) return;
  const btn = $('mkCreate'), old = btn.innerHTML;
  btn.disabled = true; btn.innerHTML = '<span class="spin"></span>Creating…';
  try {
    const r = await api('projects/' + current.id + '/keys', 'POST', { duration: $('mkDur').value });
    $('mkKey').value = r.key;
    $('mkExpiry').textContent = r.expiresAt === null
      ? 'Permanent key. Send it to your buyer — it is shown only once.'
      : 'Expires ' + fmtDate(r.expiresAt) + '. Send it to your buyer — it is shown only once.';
    $('mkResult').hidden = false;
    $('mkResult').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    say('Key created.');
    loadKeys();
  } catch (e) { /* api() already showed the message */ }
  finally { btn.disabled = false; btn.innerHTML = old; }
};
/* ---- admin panel ---- */
let adminData = null, modalUser = null, pwUser = null;
const PLAN_LABEL = { '30d': '30 days', '90d': '90 days', '1y': '1 year', 'perm': 'Permanent', 'premium': 'Premium (unlimited scripts + Hub + chat)' };
async function loadAdmin() {
  if (!currentUser || currentUser.role !== 'admin') return;
  try {
    adminData = await api('admin/users');
    const settings = await api('admin/settings');
    $('allowSignup').checked = !!settings.allowSignup;
    $('premProvider').value = settings.premProvider || 'none';
    $('premMonUrl').value = settings.premMonUrl || '';
    $('premLoops').value = settings.premLoops || 2;
    $('premDurValue').value = settings.premDurValue || 7;
    $('premDurUnit').value = settings.premDurUnit || 'days';
    $('premWait').value = settings.premWait || 25;
    $('premDest').textContent = location.origin + '/premium/done';
    $('freeAllToggle').checked = !!settings.freeAll;
    $('payStatus').textContent =
      'PayPal: ' + (settings.paypalConfigured ? 'configured' : 'not set up — add PAYPAL_CLIENT_ID + PAYPAL_CLIENT_SECRET + PAYPAL_WEBHOOK_ID in Netlify env') +
      ' · GCash/PayMongo: ' + (settings.paymongoConfigured ? 'configured' : 'not set up — add PAYMONGO_SECRET_KEY + PAYMONGO_WEBHOOK_SECRET in Netlify env') +
      ' · Free All: ' + (settings.freeAll ? 'ON' : 'OFF') +
      ' · Webhooks: ' + location.origin + '/api/webhooks/paypal and ' + location.origin + '/api/webhooks/paymongo';
    renderAdmin();
  } catch (e) { /* api() already showed the message */ }
}
function renderAdmin() {
  if (!adminData) return;
  const st = adminData.stats;
  const cells = [
    [st.totalUsers, 'Total users'], [st.active, 'Active buyers'], [st.banned, 'Banned'],
    [st.expired, 'Expired'], [st.totalProjects, 'Projects'], [st.totalKeys, 'Keys']
  ];
  $('adminStats').innerHTML = cells.map(c =>
    '<div class="stat"><b>' + c[0] + '</b><span>' + c[1] + '</span></div>').join('');
  renderUsers();
}
function renderUsers() {
  if (!adminData) return;
  const q = $('auSearch').value.trim().toLowerCase();
  const users = adminData.users.filter(u => !q ||
    u.username.includes(q) || (u.email || '').toLowerCase().includes(q) || (u.note || '').toLowerCase().includes(q) ||
    (u.displayName || '').toLowerCase().includes(q));
  if (!users.length) {
    $('adminUsers').innerHTML = '<p class="empty-keys">No users found. Create a buyer account above.</p>';
    return;
  }
  $('adminUsers').innerHTML = users.map(u => {
    const st = u.role === 'admin' ? 'active' : u.status;
    const stLabel = u.role === 'admin' ? 'Admin' : u.status === 'active' ? 'Active' : u.status === 'banned' ? 'Banned' : 'Expired';
    const plan = u.role === 'admin' ? 'Admin account'
      : u.plan === 'free' ? 'Free plan'
      : u.expiresAt === null ? 'Permanent plan' : 'Plan until ' + fmtDate(u.expiresAt);
    let acts = '<div class="uacts">' +
      '<button class="btn btn-small" data-uact="projects" data-user="' + escHtml(u.username) + '" type="button">Projects (' + u.projectCount + ')</button>' +
      '<button class="btn btn-small" data-uact="title" data-user="' + escHtml(u.username) + '" type="button">Custom title</button>' +
      (u.role !== 'admin'
        ? (u.mutedUntil === -1 || (u.mutedUntil && u.mutedUntil > Date.now())
            ? '<button class="btn btn-small" data-uact="unmute" data-user="' + escHtml(u.username) + '" type="button">Unmute</button>'
            : '<button class="btn btn-small" data-uact="mute" data-user="' + escHtml(u.username) + '" type="button">Mute</button>')
        : '');
    if (u.role !== 'admin') {
      const resetDeviceBtn = u.deviceLocked
        ? '<button class="btn btn-small" data-uact="reset-device" data-user="' + escHtml(u.username) + '" type="button">Reset device</button>' : '';
      acts +=
        (u.banned
          ? '<button class="btn btn-small" data-uact="unban" data-user="' + escHtml(u.username) + '" type="button">Unban</button>'
          : '<button class="btn btn-small btn-danger" data-uact="ban" data-user="' + escHtml(u.username) + '" type="button">Ban</button>') +
        '<button class="btn btn-small" data-uact="reset" data-user="' + escHtml(u.username) + '" type="button"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-3px"><circle cx="8" cy="15" r="4.5"/><path d="m11.2 11.8 8.3-8.3"/><path d="m16 7 3 3"/></svg> Change password</button>' +
        '<select id="extend-' + escHtml(u.username) + '" aria-label="Extend plan">' +
        '<option value="30d">+30 days</option><option value="90d">+90 days</option>' +
        '<option value="1y">+1 year</option><option value="perm">Permanent</option><option value="premium"> Make Premium</option></select>' +
        '<button class="btn btn-small" data-uact="extend" data-user="' + escHtml(u.username) + '" type="button">Extend</button>' +
        resetDeviceBtn +
        '<button class="btn btn-small btn-danger" data-uact="delete" data-user="' + escHtml(u.username) + '" type="button">Delete</button>';
    }
    acts += '</div><div class="projlist" id="uproj-' + escHtml(u.username) + '" hidden></div>';
    return '<div class="userrow"><div class="utop">' +
      '<span class="uname2">' + escHtml(u.displayName || u.username) +
      (u.role === 'admin' ? ' <span class="role-badge">Admin</span>' : (u.plan === 'premium' ? ' <span class="role-badge">Premium</span>' : '')) +
      (u.emailVerified ? ' <span class="verified-badge">Email ✓</span>' : '') +
      (u.title ? ' <span class="role-badge" style="color:' + escHtml(u.title.color) + ';border-color:' + escHtml(u.title.color) + '">' + escHtml(u.title.text) + '</span>' : '') +
      (u.mutedUntil === -1 ? ' <span class="role-badge" style="color:#f87171;border-color:#f87171">Muted permanently</span>'
        : (u.mutedUntil && u.mutedUntil > Date.now() ? ' <span class="role-badge" style="color:#f87171;border-color:#f87171">Muted until ' + fmtDate(u.mutedUntil) + '</span>' : '')) +
      '</span>' +
      '<span class="st ' + st + '">' + stLabel + '</span></div>' +
      '<div class="umeta">@' + escHtml(u.username) +
      (u.email ? ' · ' + escHtml(u.email) : '') + ' · ' + plan +
      ' · ' + u.projectCount + (u.projectCount === 1 ? ' project' : ' projects') +
      (u.created ? ' · Joined ' + fmtDate(u.created) : '') +
      (u.role !== 'admin' ? ' · ' + (u.deviceLocked ? 'Device locked ✓' : 'No device yet') : '') +
      (u.note ? '<br>Note: ' + escHtml(u.note) : '') + '</div>' + acts + '</div>';
  }).join('');
}
$('adminRefresh').onclick = loadAdmin;
$('auSearch').addEventListener('input', renderUsers);
$('savePrices').onclick = async () => {
  try {
    await api('admin/settings', 'PATCH', {
      premProvider: $('premProvider').value,
      premMonUrl: $('premMonUrl').value.trim(),
      premLoops: Number($('premLoops').value),
      premDurValue: Number($('premDurValue').value),
      premDurUnit: $('premDurUnit').value,
      premWait: Number($('premWait').value),
      freeAll: $('freeAllToggle').checked
    });
    say('Premium prices saved.');
  } catch (e) {}
};
$('allowSignup').addEventListener('change', async () => {
  try {
    const s = await api('admin/settings', 'PATCH', { allowSignup: $('allowSignup').checked });
    say(s.allowSignup ? 'Public signup is ON.' : 'Public signup is OFF. Only you can create accounts.');
  } catch (e) { $('allowSignup').checked = !$('allowSignup').checked; }
});
function genPassword() {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
  const bytes = new Uint8Array(64);
  let out = '';
  while (out.length < 14) {
    crypto.getRandomValues(bytes);
    for (const b of bytes) if (b < 248 && out.length < 14) out += chars[b % chars.length];
  }
  return out;
}
$('auGen').onclick = () => { $('auPass').value = genPassword(); say('Password generated. Copy it for the buyer.'); };
$('auCopy').onclick = async () => {
  if (!$('auPass').value) return say('Generate or type a password first.');
  try { await navigator.clipboard.writeText($('auPass').value); } catch (e) { $('auPass').select(); document.execCommand('copy'); }
  say('Password copied.');
};
$('auCreate').onclick = async () => {
  const username = $('auUser').value.trim(), password = $('auPass').value;
  if (!username) return say('Enter a username for the buyer.');
  if (password.length < 8) return say('Password must be 8+ characters. Tap Generate for a strong one.');
  const btn = $('auCreate'), old = btn.innerHTML;
  btn.disabled = true; btn.innerHTML = '<span class="spin"></span>Creating…';
  try {
    const u = await api('admin/users', 'POST', {
      username, password, plan: $('auPlan').value, note: $('auNote').value.trim()
    });
    say('Account created: ' + u.username + ' (' + (PLAN_LABEL[$('auPlan').value] || '') + '). Send them the login.');
    $('auUser').value = ''; $('auNote').value = '';
    loadAdmin();
  } catch (e) { /* api() already showed the message */ }
  finally { btn.disabled = false; btn.innerHTML = old; }
};
$('adminUsers').addEventListener('click', async e => {
  const b = e.target.closest('[data-uact]'); if (!b) return;
  const username = b.dataset.user, act = b.dataset.uact;
  if (act === 'delete') {
    modalUser = username;
    $('modalText').textContent = 'Delete @' + username + '? They will be logged out everywhere and cannot log in again. This cannot be undone.';
    $('modalDeleteProjects').checked = true;
    $('adminModal').hidden = false;
    return;
  }
  if (act === 'mute') {
    muteUser = username;
    $('muteText').textContent = 'Mute @' + username + ' in Chat. They can still read, but cannot send messages, pictures or videos.';
    $('muteModal').hidden = false;
    return;
  }
  if (act === 'unmute') {
    try { await api('admin/mute', 'POST', { username, unmute: true }); say('@' + username + ' unmuted.'); loadAdmin(); } catch (e) {}
    return;
  }
  if (act === 'title') {
    titleUser = username;
    $('titleText').textContent = 'Give @' + username + ' a custom title. It shows next to their name in Chat.';
    const existing = (adminData.users.find(x => x.username === username) || {}).title;
    $('titleInput').value = existing ? existing.text : '';
    $('titleColor').value = existing ? existing.color : '#34d399';
    updateTitlePreview();
    $('titleModal').hidden = false;
    setTimeout(() => $('titleInput').focus(), 60);
    return;
  }
  let body = null, doneMsg = '';
  if (act === 'ban') {
    if (!confirm('Ban @' + username + '? They get logged out, cannot log in, and their scripts stop working.')) return;
    body = { banned: true }; doneMsg = '@' + username + ' banned.';
  } else if (act === 'unban') { body = { banned: false }; doneMsg = '@' + username + ' unbanned.'; }
  else if (act === 'reset') {
    pwUser = username;
    $('pwText').textContent = 'Set a new password for @' + username +
      ' (forgot it or got hacked). Only you (admin) can do this.';
    $('pwNew').value = genPassword();
    $('pwResetDevice').checked = false;
    $('pwModal').hidden = false;
    setTimeout(() => $('pwNew').select(), 60);
    return;
  } else if (act === 'reset-device') {
    if (!confirm('Reset device for @' + username + '? They can then log in / register from a new device. The old device can make a new account.')) return;
    body = { resetDevice: true }; doneMsg = 'Device reset for @' + username + '.';
  } else if (act === 'extend') {
    const plan = $('extend-' + username).value;
    body = { plan }; doneMsg = 'Plan extended for @' + username + ' (' + (PLAN_LABEL[plan] || plan) + ').';
  }
  if (!body) return;
  b.disabled = true;
  try { await api('admin/users/' + username, 'PATCH', body); say(doneMsg); loadAdmin(); }
  catch (err) { b.disabled = false; }
});
$('modalCancel').onclick = () => { $('adminModal').hidden = true; modalUser = null; };
let muteUser = null, titleUser = null;
$('muteCancel').onclick = () => { $('muteModal').hidden = true; muteUser = null; };
$('muteModal').addEventListener('click', e => { if (e.target === $('muteModal')) $('muteCancel').click(); });
$('muteConfirm').onclick = async () => {
  if (!muteUser) return;
  const unit = $('muteUnit').value;
  const payload = unit === 'perm'
    ? { username: muteUser, permanent: true, reason: $('muteReason').value.trim() }
    : { username: muteUser, minutes: Number($('muteValue').value) * Number(unit), reason: $('muteReason').value.trim() };
  try {
    await api('admin/mute', 'POST', payload);
    say('@' + muteUser + (unit === 'perm' ? ' muted permanently.' : ' muted.'));
    $('muteModal').hidden = true; muteUser = null; loadAdmin();
  } catch (e) {}
};
function updateTitlePreview() {
  const pv = $('titlePreview');
  pv.textContent = $('titleInput').value.trim() || 'Title';
  pv.style.color = $('titleColor').value;
  pv.style.borderColor = $('titleColor').value;
}
$('titleInput').addEventListener('input', updateTitlePreview);
$('titleColor').addEventListener('input', updateTitlePreview);
$('titleCancel').onclick = () => { $('titleModal').hidden = true; titleUser = null; };
$('titleModal').addEventListener('click', e => { if (e.target === $('titleModal')) $('titleCancel').click(); });
$('titleConfirm').onclick = async () => {
  if (!titleUser) return;
  try {
    await api('admin/title', 'POST', { username: titleUser, text: $('titleInput').value.trim(), color: $('titleColor').value });
    say('Title given to @' + titleUser + '.');
    $('titleModal').hidden = true; titleUser = null; loadAdmin();
  } catch (e) {}
};
$('titleRemove').onclick = async () => {
  if (!titleUser) return;
  try {
    await api('admin/title', 'POST', { username: titleUser, text: '' });
    say('Title removed from @' + titleUser + '.');
    $('titleModal').hidden = true; titleUser = null; loadAdmin();
  } catch (e) {}
};
$('pwGen').onclick = () => { $('pwNew').value = genPassword(); $('pwNew').select(); };
$('pwCopy').onclick = async () => {
  try { await navigator.clipboard.writeText($('pwNew').value); say('Password copied.'); }
  catch (e) { $('pwNew').select(); }
};
$('pwCancel').onclick = () => { $('pwModal').hidden = true; pwUser = null; };
$('pwModal').addEventListener('click', e => {
  if (e.target === $('pwModal')) { $('pwModal').hidden = true; pwUser = null; }
});
$('pwConfirm').onclick = async () => {
  if (!pwUser) return;
  const pw = $('pwNew').value;
  if (pw.length < 8) return say('Password must be 8+ characters.');
  if (!confirm('Change password for @' + pwUser + '? They will be logged out everywhere.')) return;
  const btn = $('pwConfirm'); btn.disabled = true;
  try {
    await api('admin/users/' + pwUser, 'PATCH', {
      password: pw, resetDevice: $('pwResetDevice').checked
    });
    say('Password changed for @' + pwUser + '. Send them: ' + pw);
    $('pwModal').hidden = true; pwUser = null;
    loadAdmin();
  } catch (e) { /* api() already showed the message */ }
  finally { btn.disabled = false; }
};
$('adminModal').addEventListener('click', e => {
  if (e.target === $('adminModal')) { $('adminModal').hidden = true; modalUser = null; }
});
$('modalConfirm').onclick = async () => {
  if (!modalUser) return;
  const btn = $('modalConfirm'), old = btn.innerHTML;
  btn.disabled = true; btn.innerHTML = '<span class="spin"></span>Deleting…';
  try {
    await api('admin/users/' + modalUser + '?deleteProjects=' + ($('modalDeleteProjects').checked ? '1' : '0'), 'DELETE');
    say('Account @' + modalUser + ' deleted.');
    $('adminModal').hidden = true; modalUser = null;
    loadAdmin();
  } catch (e) { /* api() already showed the message */ }
  finally { btn.disabled = false; btn.innerHTML = old; }
};
/* ---- admin source check (read-only) ---- */
let srcData = null, srcWhich = 'published';
const fmtSize = n => n < 1024 ? n + ' B' : (n / 1024).toFixed(1) + ' KB';
async function toggleUserProjects(username, btn) {
  const box = $('uproj-' + username);
  if (!box) return;
  if (!box.hidden) { box.hidden = true; return; }
  box.hidden = false;
  box.innerHTML = '<p class="help">Loading projects…</p>';
  let data;
  try { data = await api('admin/users/' + username + '/projects'); }
  catch (e) { box.innerHTML = '<p class="help">Could not load projects.</p>'; return; }
  if (!data.projects.length) {
    box.innerHTML = '<p class="help">No projects yet.</p>';
    return;
  }
  const rows = data.projects.map(pr =>
    '<div class="projrow" data-search="' + escHtml((pr.name + ' ' + (pr.slug || '')).toLowerCase()) + '">' +
    '<div><div class="pname">' + escHtml(pr.name) + '</div>' +
    '<div class="projmeta">' + (pr.slug ? '/raw/' + escHtml(pr.slug) + ' · ' : 'No link name yet · ') +
    (pr.published ? 'Published v' + pr.version : 'Draft only (not published)') +
    (pr.hasUnpublishedChanges ? ' · unpublished changes' : '') + '<br>' +
    '<span class="tag' + (pr.keySystem ? ' on' : '') + '">Key ' + (pr.keySystem ? 'on' : 'off') + '</span>' +
    '<span class="tag' + (pr.highProtection ? ' on' : '') + '">High protection ' + (pr.highProtection ? 'on' : 'off') + '</span>' +
    fmtSize(pr.size) + (pr.updatedAt ? ' · Updated ' + fmtDate(pr.updatedAt) : '') +
    '</div></div>' +
    '<button class="btn btn-small" data-src="' + escHtml(pr.id) + '" type="button">View source</button></div>').join('');
  box.innerHTML = (data.projects.length > 3
    ? '<input placeholder="Filter by name or link…" autocomplete="off" autocapitalize="none" spellcheck="false" aria-label="Filter projects" data-projfilter="' + escHtml(username) + '">'
    : '') + '<div>' + rows + '</div>';
}
function renderSource() {
  if (!srcData) return;
  $('srcTabPub').setAttribute('aria-selected', srcWhich === 'published');
  $('srcTabDraft').setAttribute('aria-selected', srcWhich === 'draft');
  const code = srcWhich === 'published' ? srcData.publishedSource : srcData.draftSource;
  if (code === null || code === undefined) {
    $('srcCode').innerHTML = '<div class="src-line"><span class="ln"></span><span class="lc" style="color:var(--dim)">(not published yet — check the Draft tab)</span></div>';
    return;
  }
  const lines = String(code).split('\\n');
  $('srcCode').innerHTML = lines.map((line, i) =>
    '<div class="src-line"><span class="ln">' + (i + 1) + '</span><span class="lc">' +
    (escHtml(line) || ' ') + '</span></div>').join('');
  $('srcCode').scrollTop = 0; $('srcCode').scrollLeft = 0;
}
async function openSource(id) {
  let data;
  try { data = await api('admin/projects/' + id + '/source'); }
  catch (e) { return; }
  srcData = data;
  srcWhich = data.publishedSource !== null && data.publishedSource !== undefined ? 'published' : 'draft';
  $('srcTitle').textContent = data.name;
  $('srcMeta').textContent = 'Owner @' + data.owner +
    (data.slug ? ' · /raw/' + data.slug : '') +
    ' · ' + (data.published ? 'Published v' + data.version : 'Not published') +
    ' · Key ' + (data.keySystem ? 'on' : 'off') +
    ' · High protection ' + (data.highProtection ? 'on' : 'off') +
    (data.updatedAt ? ' · Updated ' + fmtDate(data.updatedAt) : '');
  $('srcModal').hidden = false;
  renderSource();
}
$('adminUsers').addEventListener('input', e => {
  const inp = e.target.closest('[data-projfilter]'); if (!inp) return;
  const q = inp.value.trim().toLowerCase();
  const box = $('uproj-' + inp.dataset.projfilter);
  if (!box) return;
  box.querySelectorAll('.projrow').forEach(r => {
    r.style.display = !q || (r.dataset.search || '').includes(q) ? '' : 'none';
  });
});
$('adminUsers').addEventListener('click', e => {
  const sb = e.target.closest('[data-src]');
  if (sb) { openSource(sb.dataset.src); return; }
  const pb = e.target.closest('[data-uact="projects"]');
  if (pb) toggleUserProjects(pb.dataset.user, pb);
});
$('srcTabPub').onclick = () => { srcWhich = 'published'; renderSource(); };
$('srcTabDraft').onclick = () => { srcWhich = 'draft'; renderSource(); };
$('srcClose').onclick = () => { $('srcModal').hidden = true; srcData = null; };
$('srcModal').addEventListener('click', e => {
  if (e.target === $('srcModal')) { $('srcModal').hidden = true; srcData = null; }
});
$('srcCopy').onclick = async () => {
  if (!srcData) return;
  const code = srcWhich === 'published' ? srcData.publishedSource : srcData.draftSource;
  if (code === null || code === undefined) return say('Nothing published to copy yet.');
  try { await navigator.clipboard.writeText(code); say('Source copied (' + srcWhich + ').'); }
  catch (e) { say('Copy failed on this browser.'); }
};
$('cpSave').onclick = async () => {
  if ($('cpNew').value.length < 8) return say('New password must be 8+ characters.');
  const btn = $('cpSave'), old = btn.innerHTML;
  btn.disabled = true; btn.innerHTML = '<span class="spin"></span>Changing…';
  try {
    await api('admin/change-password', 'POST', {
      currentPassword: $('cpCurrent').value, newPassword: $('cpNew').value
    });
    say('Admin password changed. Log in with the new password.');
    setTimeout(() => location.reload(), 900);
  } catch (e) { btn.disabled = false; btn.innerHTML = old; }
};
onbeforeunload = e => { if (dirty) e.preventDefault(); };
load().catch(() => say(''));
</script></body></html>
`;

/* CSP: UI is fully inline (script+style in the page, data: favicon),
   so inline is allowed but nothing external can load, frame, or be
   framed. connect-src self keeps fetch on-origin. */
const CSP = "default-src 'self'; script-src 'self' 'unsafe-inline'; " +
  "style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' blob:; " +
  "connect-src 'self'; font-src 'self'; object-src 'none'; " +
  "base-uri 'self'; form-action 'self'; frame-ancestors 'none'";
const SEC_HEADERS = {
  'Content-Security-Policy': CSP,
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'no-referrer',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Cross-Origin-Opener-Policy': 'same-origin'
};
const reply = (status, body, type = 'application/json', extra = {}) =>
  new Response(type === 'application/json' ? JSON.stringify(body) : body, { status, headers: {
    'Content-Type': type + '; charset=utf-8', 'Cache-Control': 'no-store',
    ...SEC_HEADERS, ...extra } });

const redirect = (location, cookies = []) => {
  const headers = new Headers({ Location: location, 'Cache-Control': 'no-store', ...SEC_HEADERS });
  for (const c of cookies) headers.append('Set-Cookie', c);
  return new Response(null, { status: 302, headers });
};

const enc = new TextEncoder();
async function sign(text, secret) {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mac = new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(text)));
  return [...mac].map(b => b.toString(16).padStart(2, '0')).join('');
}
async function sha256hex(text) {
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(text)));
  return [...digest].map(b => b.toString(16).padStart(2, '0')).join('');
}
/* Accounts + roles. The seed admin (SlimePro) is created on first login
   from an embedded salt+PBKDF2 hash — the plaintext password is never
   stored. Once the record exists its hash governs, so changing the
   password in the Admin Panel permanently replaces the seed. Deleting
   the u:slimepro record from Blobs restores seed login (recovery).
   ADMIN_PASSWORD doubles as the cookie signing key and as the legacy
   'admin' recovery login. */
const ADMIN_SEED = {
  username: 'slimepro', displayName: 'SlimePro',
  salt: '69a970e7-2b10-4b5e-accb-f54b41eeb2d0',
  hash: '267b020c4da146c0b5b1b596c320ec152dfe7cb5c382d39800276853c36196bd'
};
const RESERVED = new Set(['admin', 'slimepro']); // admin-role names only
/* Impersonation-prone names nobody can register (checked lowercase).
   Separate from RESERVED so these do NOT gain the admin role. */
const RESERVED_NAMES = new Set([...RESERVED,
  'administrator', 'slimeprotect', 'slime_protect', 'root', 'system',
  'support', 'helpdesk', 'moderator', 'mod', 'staff', 'owner',
  'official', 'security', 'billing', 'roblox', 'api', 'www',
  'null', 'undefined', 'guest', 'user', 'everyone', 'here']);
const seedCreds = env => (env.ADMIN_SEED_SALT && env.ADMIN_SEED_HASH)
  ? { salt: env.ADMIN_SEED_SALT, hash: env.ADMIN_SEED_HASH }
  : { salt: ADMIN_SEED.salt, hash: ADMIN_SEED.hash };
const getUser = async (env, name) => JSON.parse(await env.SCRIPTS.get('u:' + name) || 'null');
const putUser = (env, name, u) => env.SCRIPTS.put('u:' + name, JSON.stringify(u));
const roleOf = (name, u) => (u && u.role === 'admin') || RESERVED.has(name) ? 'admin' : 'user';
const displayOf = (name, u) => (u && u.displayName) ||
  (name === 'slimepro' ? 'SlimePro' : name === 'admin' ? 'Admin' : name);
// 'active' | 'banned' | 'expired' — admins are exempt from ban/expiry.
const accountState = (name, u) => {
  if (roleOf(name, u) === 'admin') return 'active';
  if (u && u.banned) return 'banned';
  if (u && u.plan !== 'premium' && u.expiresAt !== null &&
      u.expiresAt !== undefined && u.expiresAt <= Date.now()) return 'expired';
  return 'active';
};
const PLAN_MS = { '30d': 30 * 86400e3, '90d': 90 * 86400e3, '1y': 365 * 86400e3, 'perm': null, 'premium': null };
let FREE_ALL = false;
const isPremium = (role, record) => true; // Premium removed: everything free for all accounts
const FREE_CHAT_LIMIT = 20 * 1024 * 1024;
async function globalSettings(env) {
  // Slime Protect is completely free: anyone can create a free
  // account. Premium is the paid upgrade (auto payment below).
  const g = JSON.parse(await env.SCRIPTS.get('set:global') || 'null') || {};
  return {
    allowSignup: true,
    freeAll: !!g.freeAll,
    premProvider: ['lootlabs', 'linkvertise'].includes(g.premProvider) ? g.premProvider : 'none',
    premMonUrl: typeof g.premMonUrl === 'string' ? g.premMonUrl : '',
    premLoops: Math.min(10, Math.max(1, Number(g.premLoops) || 2)),
    premDurValue: Math.min(3650, Math.max(1, Number(g.premDurValue) || 7)),
    premDurUnit: ['days', 'weeks', 'perm'].includes(g.premDurUnit) ? g.premDurUnit : 'days',
    premWait: Math.min(120, Math.max(10, Number(g.premWait) || 25)),
    premiumMonthlyPhp: Number(g.premiumMonthlyPhp) > 0 ? Number(g.premiumMonthlyPhp) : 99,
    premiumPermPhp: Number(g.premiumPermPhp) > 0 ? Number(g.premiumPermPhp) : 1199,
    premiumPricePhp: Number(g.premiumMonthlyPhp) > 0 ? Number(g.premiumMonthlyPhp) : 99,
    robuxGamepassId: String(g.robuxGamepassId || ''),
    robuxMonthlyGamepassId: String(g.robuxMonthlyGamepassId || ''),
    robuxMonthlyPrice: Number(g.robuxMonthlyPrice) > 0 ? Number(g.robuxMonthlyPrice) : 150,
    robuxPermPrice: Number(g.robuxPermPrice) > 0 ? Number(g.robuxPermPrice) : 1500,
    robuxPrice: Number(g.robuxPermPrice) > 0 ? Number(g.robuxPermPrice) : 1500
  };
}
const paypalConfigured = env => !!(env.PAYPAL_CLIENT_ID && env.PAYPAL_CLIENT_SECRET);
const paymongoConfigured = env => !!env.PAYMONGO_SECRET_KEY;
async function grantPremium(env, order) {
  if (!order || order.status === 'paid') return false;
  order.status = 'paid';
  order.paidAt = Date.now();
  await env.SCRIPTS.put('order:' + order.id, JSON.stringify(order));
  if (!order.user) return true; // guest: account created at claim
  const record = await getUser(env, order.user);
  if (!record) return true;
  record.plan = 'premium';
  if (order.plan === 'monthly') {
    const base = record.expiresAt && record.expiresAt > Date.now()
      ? record.expiresAt : Date.now();
    record.expiresAt = base + 30 * 86400e3;
  } else record.expiresAt = null;
  record.premiumSince = Date.now();
  record.premiumOrder = order.id;
  await putUser(env, order.user, record);
  return true;
}
async function claimOrder(env, body) {
  const id = String((body && body.orderId) || '');
  const claim = String((body && body.claim) || '');
  if (!/^[a-f0-9]{32}$/.test(id) || claim.length < 32) return null;
  const order = JSON.parse(await env.SCRIPTS.get('order:' + id) || 'null');
  if (!order || !order.claimHash) return null;
  if (!timingSafeEqual(await sha256hex(claim), order.claimHash)) return null;
  return order;
}
async function paypalToken(env) {
  const base = env.PAYPAL_ENV === 'live'
    ? 'https://api-m.paypal.com' : 'https://api-m.sandbox.paypal.com';
  const res = await fetch(base + '/v1/oauth2/token', {
    method: 'POST',
    headers: {
      Authorization: 'Basic ' + btoa(env.PAYPAL_CLIENT_ID + ':' + env.PAYPAL_CLIENT_SECRET),
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: 'grant_type=client_credentials'
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.access_token) throw new Error('PayPal auth failed');
  return { base, token: data.access_token };
}

/* ---- 1 device = 1 account ----
   The browser sends a fingerprint hash (stable signals, no IP).
   We store only an HMAC of it on the user record plus a dev:
   index so a device that already owns (or is registering) an
   account cannot create another. Admin accounts are exempt so
   the owner can never lock himself out. Fingerprints can drift
   (new browser/device) and can be spoofed by determined users;
   Admin Panel -> Reset device is the recovery path. */
const DEVICE_RE = /^[A-Za-z0-9_-]{16,128}$/;
const validDeviceId = v => typeof v === 'string' && DEVICE_RE.test(v);
const deviceHashOf = (deviceId, secret) => sign('device.' + deviceId, secret);
const deviceIndexKey = hash => 'dev:' + hash;
const DEVICE_TAKEN = 'You already have an account. Log in instead.';
const DEVICE_LOCKED = 'This account is locked to another device. Use your original device, or ask the admin to reset your device.';
async function deviceIndex(env, hash) {
  if (!hash) return null;
  const rec = JSON.parse(await env.SCRIPTS.get(deviceIndexKey(hash)) || 'null');
  if (rec && rec.pending && rec.expires && rec.expires <= Date.now()) {
    await env.SCRIPTS.delete(deviceIndexKey(hash));
    return null;
  }
  return rec;
}
/* ---- VPN / proxy block ----
   Checked on register, login (non-admin) and key create.
   proxycheck.io first (free, no key), ip-api.com as fallback.
   Results cached per IP hash for 24h (free quotas). FAIL OPEN:
   if both providers are down/over quota, users are allowed —
   we never lock everyone out. VPN_BLOCK=off disables.
   Optional PROXYCHECK_API_KEY env raises the free quota. */
const VPN_ERROR = 'VPN/proxy detected. Turn off your VPN and try again.';
const privateIp = ip => !ip || ip === 'unknown' || ip === '::1' ||
  /^(10\.|127\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|fe80:|f[cd])/i.test(ip);
async function fetchJsonTimeout(url, ms) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    if (!res.ok) return null;
    return await res.json().catch(() => null);
  } catch (e) { return null; }
  finally { clearTimeout(timer); }
}
async function vpnBlocked(env, ip) {
  if (String(env.VPN_BLOCK || '').toLowerCase() === 'off') return false;
  if (privateIp(ip)) return false;
  const cacheKey = 'vpn:' + (await sha256hex(normalizeIp(ip))).slice(0, 32);
  const cached = JSON.parse(await env.SCRIPTS.get(cacheKey) || 'null');
  if (cached && cached.expires > Date.now()) return !!cached.blocked;
  let blocked = false, checked = false;
  const pcUrl = 'https://proxycheck.io/v2/' + encodeURIComponent(ip) +
    '?vpn=1&asn=0' + (env.PROXYCHECK_API_KEY
      ? '&key=' + encodeURIComponent(env.PROXYCHECK_API_KEY) : '');
  const pc = await fetchJsonTimeout(pcUrl, 2500);
  if (pc && pc.status === 'ok' && pc[ip]) {
    checked = true;
    const e = pc[ip];
    blocked = e.proxy === 'yes' || e.vpn === 'yes' ||
      /^(vpn|tor|proxy)$/i.test(String(e.type || ''));
  } else {
    const ia = await fetchJsonTimeout(
      'http://ip-api.com/json/' + encodeURIComponent(ip) +
      '?fields=status,proxy,hosting', 2500);
    if (ia && ia.status === 'success') {
      checked = true;
      blocked = ia.proxy === true;
    }
  }
  // Cache real answers 24h; fail-open answers only 5 minutes so a
  // provider outage does not hammer them or stick for a day.
  await env.SCRIPTS.put(cacheKey, JSON.stringify({
    blocked, checked, expires: Date.now() + (checked ? 24 * 3600e3 : 5 * 60e3)
  }));
  return blocked;
}
/* ---- email registration (verification code) ----
   Pending signups live in Blobs as pend:<hash(email)> with the
   password already PBKDF2-hashed and only an HMAC of the 6-digit
   code. The plain code exists only in the email we send. */
const normEmail = e => String(e || '').trim().toLowerCase();
const validEmail = e => e.length <= 254 &&
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
const emailKey = email => 'e:' + email;
const pendingKey = async email =>
  'pend:' + (await sha256hex(email)).slice(0, 32);
const regCodeHash = (email, code, secret) =>
  sign('reg-code.' + email + '.' + code, secret);
function newRegCode() {
  const b = new Uint32Array(1);
  crypto.getRandomValues(b);
  return String(b[0] % 1000000).padStart(6, '0');
}
/* Email providers: Brevo first (free verified-sender path that can
   email everyone), Resend fallback. Resend's onboarding@resend.dev
   test sender only delivers to the Resend account owner's email —
   other recipients are rejected until a domain is verified. */
function parseEmailFrom(env) {
  const raw = String(env.EMAIL_FROM_ADDRESS || env.EMAIL_FROM || '').trim();
  if (!raw) return null;
  const m = /^(.*?)\s*<\s*([^<>\s]+)\s*>$/.exec(raw);
  const name = m ? m[1].trim().replace(/^"|"$/g, '') : 'Slime Protect';
  const address = normEmail(m ? m[2] : raw);
  if (!validEmail(address)) return null;
  return { name: name || 'Slime Protect', address };
}
function emailProvider(env) {
  if (env.BREVO_API_KEY)
    return parseEmailFrom(env)
      ? { provider: 'brevo', usable: true }
      : { provider: 'brevo', usable: false };
  if (env.RESEND_API_KEY) return { provider: 'resend', usable: true };
  return { provider: 'none', usable: false };
}
const sanitizeProviderMsg = (msg, code) => String(msg || '')
  .split(code).join('[code]')
  .replace(/\b(re|xkeysib)-[A-Za-z0-9_-]+/g, '[key]')
  .replace(/\s+/g, ' ').trim().slice(0, 240);
async function providerError(res, code) {
  let msg = '';
  try {
    const text = await res.text();
    try {
      const data = JSON.parse(text);
      msg = data.message || data.error || data.name || '';
    } catch (e) { msg = text; }
  } catch (e) { /* body unreadable */ }
  return sanitizeProviderMsg(msg, code);
}
async function sendVerificationEmail(env, email, username, code) {
  const prov = emailProvider(env);
  if (!prov.usable) return { ok: false, setup: true };
  const subject = code + ' is your Slime Protect code';
  const text = 'Hi ' + username + ',\n\nYour Slime Protect verification code is: ' +
    code + '\n\nIt expires in 10 minutes. If you did not create an account, ignore this email.';
  const html = '<div style="background:#000;color:#fff;font-family:Arial,sans-serif;' +
    'padding:32px;border-radius:16px;max-width:480px;margin:auto">' +
    '<div style="font-size:28px"></div>' +
    '<h1 style="font-size:22px;margin:10px 0 6px">Slime Protect</h1>' +
    '<p style="color:#a3a3a3;line-height:1.6">Hi <b style="color:#fff">' +
    escHtml(username) + '</b>, use this code to verify your email and create your free account:</p>' +
    '<div style="font-size:40px;font-weight:800;letter-spacing:10px;color:#4ade80;' +
    'background:#0a0a0a;border:1px solid #1f3d28;border-radius:12px;' +
    'padding:18px;text-align:center;margin:20px 0">' + code + '</div>' +
    '<p style="color:#a3a3a3;line-height:1.6">It expires in 10 minutes. ' +
    'If you did not create an account, ignore this email.</p></div>';
  try {
    if (prov.provider === 'brevo') {
      const from = parseEmailFrom(env);
      const res = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          'api-key': env.BREVO_API_KEY,
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          sender: { name: from.name, email: from.address },
          to: [{ email, name: username }],
          subject, htmlContent: html, textContent: text
        })
      });
      if (!res.ok) {
        console.log('brevo send failed, status', res.status,
          await providerError(res, code));
        return { ok: false };
      }
      return { ok: true };
    }
    const from = env.EMAIL_FROM || 'Slime Protect <onboarding@resend.dev>';
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + env.RESEND_API_KEY,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ from, to: [email], subject, text, html })
    });
    if (!res.ok) {
      const msg = await providerError(res, code);
      console.log('resend send failed, status', res.status, msg);
      const domainError = /domain|verif|recipient|own email|testing email|only send/i
        .test(msg) || res.status === 403;
      return { ok: false, domainError };
    }
    return { ok: true };
  } catch (e) {
    console.log(prov.provider + ' send error:',
      sanitizeProviderMsg(e && e.message, code));
    return { ok: false };
  }
}
// Is this project's owner banned/expired (or gone)? Admin-owned never blocked.
async function ownerBlocked(env, owner) {
  if (!owner || RESERVED.has(owner)) return false;
  const u = await getUser(env, owner);
  if (!u) return true;
  return accountState(owner, u) !== 'active';
}
const meOf = a => ({
  username: a.username, displayName: a.displayName, role: a.role,
  email: (a.record && a.record.email) || null,
  emailVerified: !!(a.record && a.record.emailVerified),
  plan: a.role === 'admin' ? 'admin' : ((a.record && a.record.plan) || 'free'),
  premium: isPremium(a.role, a.record),
  pfpV: (a.record && a.record.pfpV) || 0,
  usernameChangesLeft: a.role === 'admin' ? null
    : isPremium(a.role, a.record) ? 'unlimited'
    : Math.max(0, 5 - ((a.record && a.record.usernameChanges) || 0)),
  expiresAt: a.role === 'admin' ? null : (a.record && a.record.expiresAt !== undefined ? a.record.expiresAt : null)
});
/* Every login/register mints a fresh session id (rotation). Only its
   hash is stored on the user record (max 10 live sessions, oldest
   dropped), so logout / password change / ban can revoke sessions
   server-side instead of trusting the cookie alone. 12h expiry. */
async function issueSession(env, username, record, secret) {
  const version = record && record.sessionVersion ? record.sessionVersion : 1;
  const until = Date.now() + 12 * 3600e3;
  const jti = crypto.randomUUID().replaceAll('-', '').slice(0, 24);
  if (record) {
    const live = (Array.isArray(record.sessions) ? record.sessions : [])
      .filter(x => x && x.exp > Date.now());
    live.push({ h: (await sha256hex(jti)).slice(0, 32), exp: until });
    record.sessions = live.slice(-10);
    await putUser(env, username, record);
  }
  const sig = await sign(username + '.' + version + '.' + until + '.' + jti, secret);
  return 'sid=' + username + '.' + version + '.' + until + '.' + jti + '.' + sig +
    '; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=43200';
}
/* Session cookie: sid=user.sessionVersion.expiry.signature
   Every authed request re-checks the user record, so ban / delete /
   password reset / plan change (which bump sessionVersion) kill
   existing sessions immediately. Old-format cookies are rejected. */
async function authUser(req, env, secret) {
  const m = /(?:^|;\s*)sid=([a-z0-9_]{3,20})\.(\d+)\.(\d+)\.([a-f0-9]{24})\.([a-f0-9]{64})/.exec(req.headers.get('cookie') || '');
  if (!m || Number(m[3]) <= Date.now()) return null;
  const expected = await sign(m[1] + '.' + m[2] + '.' + m[3] + '.' + m[4], secret);
  if (!timingSafeEqual(m[5], expected)) return null;
  const username = m[1];
  const record = await getUser(env, username);
  if (!record && username !== 'admin') return null; // deleted account
  const version = record && record.sessionVersion ? record.sessionVersion : 1;
  if (Number(m[2]) !== version) return null;
  if (record) {
    // Session must still be live server-side (logout/ban/pw-change
    // revoke). Legacy 'admin' has no record; its signed cookie is it.
    const jtiHash = (await sha256hex(m[4])).slice(0, 32);
    const live = Array.isArray(record.sessions) ? record.sessions : [];
    if (!live.some(x => x && x.exp > Date.now() && timingSafeEqual(String(x.h || ''), jtiHash)))
      return null;
  }
  if (accountState(username, record) !== 'active') return null;
  return {
    username, record, role: roleOf(username, record),
    displayName: displayOf(username, record), version, jti: m[4]
  };
}
async function hashPassword(password, salt) {
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(salt), iterations: 150000 }, key, 256);
  return [...new Uint8Array(bits)].map(b => b.toString(16).padStart(2, '0')).join('');
}
async function limited(env, key, max) {
  let f = JSON.parse(await env.SCRIPTS.get(key) || 'null');
  if (!f || f.until < Date.now()) f = { n: 0, until: Date.now() + 15 * 60e3 };
  if (f.n >= max) return true;
  f.n++;
  await env.SCRIPTS.put(key, JSON.stringify(f));
  return false;
}
const getProject = async (env, id) => JSON.parse(await env.SCRIPTS.get('p:' + id) || 'null');
const putProject = (env, id, p) => env.SCRIPTS.put('p:' + id, JSON.stringify(p));
const clientIp = req => req.headers.get('x-nf-client-connection-ip') || 'unknown';
// Binds checkpoint cookies to the same IP + browser that started them.
async function fingerprint(req) {
  const raw = clientIp(req) + '|' + (req.headers.get('user-agent') || '');
  return (await sha256hex(raw)).slice(0, 32);
}
const maskIp = ip => {
  if (!ip || ip === 'unknown') return 'unknown';
  const v4 = /^(\d+\.\d+\.\d+)\.\d+$/.exec(ip);
  if (v4) return v4[1] + '.*';
  return ip.split(':').slice(0, 2).join(':') + ':*';
};
// Tool/bot/bypasser fingerprints that must never reach the raw link.
const TOOL_UA = /(curl|wget|python|postman|headless|scrapy|httpclient|axios|node-fetch|go-http-client|libwww|java\/|phantom|puppeteer|playwright|selenium|crawler|spider|bot\b)/i;
const BYPASS_REF = /(bypass|resolver|unshorten|skip[-_ ]?link|link[-_ ]?skip)/i;
const toolBlocked = req => {
  const ua = req.headers.get('user-agent') || '';
  if (!ua.trim()) return true;
  if (req.headers.has('sec-fetch-mode') || req.headers.has('sec-fetch-site') ||
      req.headers.has('sec-fetch-dest')) return true;
  if ((req.headers.get('accept') || '').includes('text/html')) return true;
  if (TOOL_UA.test(ua)) return true;
  if (BYPASS_REF.test(req.headers.get('referer') || '')) return true;
  return false;
};
// Raw gate: strict in-game check (browsers/tools/bypassers blocked).
const inGame = (req, env) => {
  if (toolBlocked(req)) return false;
  const ua = req.headers.get('user-agent') || '';
  return new RegExp(env.ALLOWED_UA || 'roblox', 'i').test(ua);
};
// Windowed rate-limit counters stored in Blobs.
async function windowHit(env, key, max, windowMs) {
  let f = JSON.parse(await env.SCRIPTS.get(key) || 'null');
  if (!f || f.until < Date.now()) f = { n: 0, until: Date.now() + windowMs };
  if (f.n >= max) return true;
  f.n++;
  await env.SCRIPTS.put(key, JSON.stringify(f));
  return false;
}
async function windowCheck(env, key, max) {
  const f = JSON.parse(await env.SCRIPTS.get(key) || 'null');
  return !!(f && f.until > Date.now() && f.n >= max);
}
async function windowNote(env, key, windowMs) {
  let f = JSON.parse(await env.SCRIPTS.get(key) || 'null');
  if (!f || f.until < Date.now()) f = { n: 0, until: Date.now() + windowMs };
  f.n++;
  await env.SCRIPTS.put(key, JSON.stringify(f));
}
async function resolveSlug(env, slug) {
  const id = await env.SCRIPTS.get('s:' + String(slug).toLowerCase()) || slug;
  const p = await getProject(env, id);
  return p ? { id, p } : null;
}



/* ---- Chat + Live presence (additive storage) ----
   cm:<ts>-<rand> chat message, cmm:<id> chat media (base64),
   cp:<user> chat online heartbeat, use:<projectId>:<ts>-<rand>
   script execution presence (last minutes = "using now"). */
async function recordUse(env, projectId, via, who, ip) {
  try {
    const ts = Date.now();
    const id = ts + '-' + crypto.randomUUID().replaceAll('-', '').slice(0, 10);
    await env.SCRIPTS.put('use:' + projectId + ':' + id, JSON.stringify({
      ts, via, who: String(who || 'Anonymous').slice(0, 80), ip: maskIp(ip || '')
    }));
    // All-time stats for the Projects cards. Only real runs count
    // (opening the key UI is not a run).
    if (String(via).startsWith('Ran script')) {
      const key = 'stat:' + projectId;
      const st = JSON.parse(await env.SCRIPTS.get(key) || 'null') ||
        { runs: 0, players: {}, days: {} };
      st.runs = (st.runs || 0) + 1;
      const playerHash = (await sha256hex(String(ip || '') + '|' + String(who || ''))).slice(0, 16);
      if (Object.keys(st.players || {}).length < 5000) st.players[playerHash] = 1;
      const day = new Date(ts).toISOString().slice(0, 10);
      st.days[day] = (st.days[day] || 0) + 1;
      for (const d of Object.keys(st.days))
        if (Date.now() - Date.parse(d) > 35 * 86400e3) delete st.days[d];
      await env.SCRIPTS.put(key, JSON.stringify(st));
    }
  } catch (e) { /* presence never blocks a loader */ }
}
const CHAT_MEDIA_TYPES = {
  'image/png': 'image', 'image/jpeg': 'image', 'image/gif': 'image',
  'image/webp': 'image', 'video/mp4': 'video', 'video/webm': 'video',
  'video/quicktime': 'video'
};

/* ---------------- Hub ----------------
   A Hub bundles a user's OWN published projects behind one loader.
   Storage (additive): h:<id> hub record {owner,name,slug,
   projectIds,created,updatedAt}, hs:<slug> -> hub id index.
   The Hub never embeds source or keys: in-game it only lists names
   and fetches each script's normal /raw/<slug>, so key system and
   High Protection apply per script exactly as before. Selection is
   stored as project IDs and resolved live, so unpublishing or
   deleting a script removes it from the Hub automatically. */
const HUB_RESERVED = new Set([...RESERVED_NAMES,
  'hub', 'raw', 'key', 'projects', 'protect', 'login', 'logout',
  'me', 'config', 'register', 'signup', 'shield', 'lootlabs']);
const getHub = async (env, id) => JSON.parse(await env.SCRIPTS.get('h:' + id) || 'null');
const putHub = (env, id, h) => env.SCRIPTS.put('h:' + id, JSON.stringify(h));
// Strictly own projects for Hubs (admin included): legacy projects
// with no owner / owner 'admin' belong to the seed admin accounts.
const hubOwns = (p, user) => !!p && (p.owner === user ||
  (RESERVED.has(user) && (!p.owner || p.owner === 'admin' ||
    p.owner === ADMIN_SEED.username)));
async function validateHub(env, user, body, existing, existingId) {
  const name = String(body.name !== undefined ? body.name
    : (existing ? existing.name : '')).replace(/[\x00-\x1f\x7f]/g, ' ').trim();
  if (!name || name.length > 60)
    return { status: 400, error: 'Enter a Hub name (up to 60 characters).' };
  const slug = String(body.slug !== undefined ? body.slug
    : (existing ? existing.slug : '')).trim();
  if (!/^[A-Za-z0-9-]{3,40}$/.test(slug))
    return { status: 400, error: 'Hub link name: use 3 to 40 letters, numbers or hyphens.' };
  if (HUB_RESERVED.has(slug.toLowerCase()))
    return { status: 409, error: 'That Hub link name is reserved. Pick another.' };
  const slugOwner = await env.SCRIPTS.get('hs:' + slug.toLowerCase());
  if (slugOwner && slugOwner !== existingId)
    return { status: 409, error: 'That Hub link name is already used. Pick another.' };
  const rawIds = body.projectIds !== undefined ? body.projectIds
    : (existing ? existing.projectIds : null);
  if (!Array.isArray(rawIds))
    return { status: 400, error: 'Select at least 1 published script for your Hub.' };
  const projectIds = [];
  for (const id of rawIds) {
    if (typeof id === 'string' && !projectIds.includes(id)) projectIds.push(id);
  }
  if (projectIds.length < 1)
    return { status: 400, error: 'Select at least 1 published script for your Hub.' };
  if (projectIds.length > 20)
    return { status: 400, error: 'A Hub can hold up to 20 scripts.' };
  for (const id of projectIds) {
    const p = /^[a-f0-9]{32}$/.test(id) ? await getProject(env, id) : null;
    // Same generic error for missing and other users' projects:
    // no way to probe which project IDs exist.
    if (!p || !hubOwns(p, user))
      return { status: 400, error: 'One selected script is not yours or does not exist. Refresh and try again.' };
    if (typeof p.published !== 'string')
      return { status: 400, error: 'Only published scripts can be added to a Hub. Publish "' +
        String(p.name || 'Untitled').slice(0, 60) + '" first, or unselect it.' };
  }
  return { name, slug, projectIds };
}
// Hub as sent to its owner: loader + live-resolved script list.
async function publicHub(env, hub, id, origin) {
  const scripts = [];
  for (const pid of (Array.isArray(hub.projectIds) ? hub.projectIds : [])) {
    const p = await getProject(env, pid);
    if (!p) {
      scripts.push({ id: pid, name: 'Removed script', slug: '',
        available: false, keySystem: false, highProtection: false });
      continue;
    }
    const st = settingsOf(p);
    scripts.push({
      id: pid, name: p.name || 'Untitled', slug: p.slug || pid,
      available: hubOwns(p, hub.owner) && typeof p.published === 'string',
      keySystem: st.keySystem, highProtection: st.highProtection
    });
  }
  return {
    id, name: hub.name, slug: hub.slug, owner: hub.owner,
    projectIds: Array.isArray(hub.projectIds) ? hub.projectIds : [],
    scriptCount: scripts.length, scripts,
    loader: 'loadstring(game:HttpGet("' + origin + '/hub/' + hub.slug + '"))()',
    created: hub.created || null, updatedAt: hub.updatedAt || null
  };
}

/* ---------------- key system ---------------- */
const DUR_MS = { '12h': 12 * 3600e3, '24h': 24 * 3600e3, '2d': 48 * 3600e3, 'perm': null };
const DUR_LABEL = { '12h': '12 Hours', '24h': '24 Hours', '2d': '2 Days', 'perm': 'Permanent' };
const PROVIDER_LABEL = { none: 'No task', linkvertise: 'Linkvertise', lootlabs: 'LootLabs' };
// Old projects have none of these fields: key system off, everything as before.
// Provider tokens are NEVER exposed here — only set/not-set + last 4.
const settingsOf = p => {
  const provider = PROVIDER_LABEL[p.monetizeProvider] ? p.monetizeProvider : 'none';
  return {
    keySystem: !!p.keySystem,
    // Default ON when the key system is on (incl. pre-existing projects).
    highProtection: p.highProtection === undefined ? !!p.keySystem : !!p.highProtection,
    // Strong anti-bypass defaults ON for monetized projects (incl. old
    // ones): keys then need provider server confirmation (LootLabs
    // postback / Linkvertise hash), not just the legacy checkpoint.
    strongAntiBypass: p.strongAntiBypass === undefined
      ? provider !== 'none' : !!p.strongAntiBypass,
    checkpointWait: Number.isInteger(p.checkpointWait) && p.checkpointWait >= 10 && p.checkpointWait <= 120
      ? p.checkpointWait : 25,
    keyLoops: Math.min(10, Math.max(1, Number(p.keyLoops) || 1)),
    keyDuration: DUR_LABEL[p.keyDuration] ? p.keyDuration : '24h',
    monetizeProvider: provider,
    monetizeUrl: typeof p.monetizeUrl === 'string' ? p.monetizeUrl : '',
    paypalUrl: typeof p.paypalUrl === 'string' ? p.paypalUrl : '',
    paypalPrice: typeof p.paypalPrice === 'string' ? p.paypalPrice : '',
    linkvertiseTokenSet: !!p.linkvertiseToken,
    linkvertiseTokenLast4: p.linkvertiseToken ? String(p.linkvertiseToken).slice(-4) : '',
    lootlabsApiTokenSet: !!p.lootlabsApiToken,
    lootlabsApiTokenLast4: p.lootlabsApiToken ? String(p.lootlabsApiToken).slice(-4) : '',
    lastPostbackAt: p.lastPostbackAt || null
  };
};
const monetized = s => s.keySystem && s.monetizeProvider !== 'none' && !!s.monetizeUrl;
const strongMode = s => monetized(s) && s.strongAntiBypass;
// LootLabs strong mode only becomes ACTIVE after the first real
// postback proves the creator enabled Postback in LootLabs. Before
// that, appending &puid= makes the LootLabs page blank (postback not
// configured on their account), so Get Key falls back to the legacy
// checkpoint with the plain monetization link. The creator activates
// strong mode via /key/<slug>/start?test=1 (Test postback task).
const lootlabsPending = s => strongMode(s) &&
  s.monetizeProvider === 'lootlabs' && !s.lastPostbackAt;
const strongActive = s => strongMode(s) && !lootlabsPending(s);
// Project as sent to the owner: raw provider tokens stripped, masked
// settings merged, plus the LootLabs postback URL to copy (owner-only).
async function publicProject(p, id, secret, origin) {
  const { linkvertiseToken, lootlabsApiToken, shieldSecret, rawShield, shieldVersion, ...rest } = p;
  const out = { id, ...rest, ...settingsOf(p) };
  if (secret && origin) {
    const postbackSecret = await sign('lootlabs-postback.' + id, secret);
    out.lootlabsPostbackUrl = origin + '/api/lootlabs/postback?pid=' + id +
      '&secret=' + postbackSecret +
      '&click_id={CLICK_ID}&ip={IP}&unique_id={UNIQUE_ID}';
  }
  return out;
}
const timingSafeEqual = (a, b) => {
  a = String(a || ''); b = String(b || '');
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
};
// IP identity for session binding: exact IPv4, IPv6 /64 prefix.
const normalizeIp = ip => {
  ip = String(ip || '').trim().toLowerCase();
  if (!ip.includes(':')) return ip;
  const [head, tail] = ip.split('::');
  let groups = head ? head.split(':') : [];
  if (tail !== undefined) {
    const tailGroups = tail ? tail.split(':') : [];
    while (groups.length + tailGroups.length < 8) groups.push('0');
    groups = groups.concat(tailGroups);
  }
  return groups.slice(0, 4).map(g => g.replace(/^0+(?=.)/, '') || '0').join(':') + '::/64';
};
const ipHashOf = async ip => (await sha256hex(normalizeIp(ip))).slice(0, 32);
const uaHashOf = async req =>
  (await sha256hex(req.headers.get('user-agent') || '')).slice(0, 32);
const escHtml = t => String(t).replace(/[&<>"']/g,
  c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const luaStr = t => '"' + String(t).replace(/\\/g, '\\\\').replace(/"/g, '\\"')
  .replace(/\n/g, '\\n').replace(/\r/g, '').replace(/[\x00-\x1f\x7f]/g, '') + '"';

/* ---------------- high protection ----------------
   High Protection never serves the real source as plain text. Each
   response builds a fresh loader:
     - VM path (supported Lua/Luau subset): a JS parser, scope analyzer
       and register-VM compiler produce custom bytecode with randomized
       opcodes, additive constant mutation (per-constant salts + rolling
       keystream) and control-flow flattening (random state permutation;
       every instruction carries its successor state);
     - fallback path (unsupported syntax): source + watermark line is
       compiled by the executor's load sink.
   Both payloads then go through the same envelope:
     1. random head padding -> LZSS pack
     2. 256-bit random RC4 keystream (with random drop) -> ciphertext
     3. per-response shuffled 64-char base64 alphabet -> chunks in
        shuffled table slots; key split into P/Q + nibble XOR table
   The generated loader uses randomised identifiers and no branding.
   Its anti-dump guard checks that the load sink and the string /
   table / math / select / pcall / type / debug helpers it depends on
   are still native closures (a Lua-level wrapper hook is rejected),
   probes the sink with a canary and a decoy load, sanity-probes the
   captured helpers and the VM environment, then reverses the layers,
   verifies length and two rolling checksums, decodes the bytecode (or
   plaintext on the fallback path), drops the plaintext reference and
   runs. This is in-process best-effort: it cannot stop a C-level
   hook, a memory dump, or a user who owns the running code. The
   watermark and server-side key binding remain the way to trace and
   revoke leaks. */
const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
const randBytes = n => {
  const b = new Uint8Array(n);
  crypto.getRandomValues(b);
  return b;
};
function randInt(lo, hi) {
  const span = hi - lo + 1;
  const limit = Math.floor(4294967296 / span) * span;
  for (;;) {
    const b = randBytes(4);
    const v = ((b[0] << 24) | (b[1] << 16) | (b[2] << 8) | b[3]) >>> 0;
    if (v < limit) return lo + (v % span);
  }
}
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = randInt(0, i);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
function randIdent() {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const bytes = randBytes(12);
  let out = '_';
  const len = 6 + bytes[0] % 5;
  for (let i = 0; i < len; i++) out += chars[bytes[i + 1] % 52];
  return out;
}
/* LZSS: flag byte holds 8 item bits, 0 = literal byte, 1 = 2-byte
   match (offset 1..4095, length 3..18). Mirrored by the Lua decoder. */
function lzssCompress(src) {
  const WINDOW = 4095, MINM = 3, MAXM = 18, CHAIN = 24;
  const n = src.length;
  const out = [];
  let items = [];
  const flush = () => {
    if (!items.length) return;
    let flag = 0;
    for (let i = 0; i < items.length; i++) if (items[i][0] === 1) flag |= 1 << i;
    out.push(flag);
    for (const it of items) {
      if (it[0] === 0) out.push(it[1]);
      else out.push(it[1] & 255, ((it[1] >> 8) & 15) | ((it[2] - 3) << 4));
    }
    items = [];
  };
  const head = new Map();
  const keyAt = p => (src[p] << 16) | (src[p + 1] << 8) | src[p + 2];
  const insert = p => {
    if (p + 2 >= n) return;
    const k = keyAt(p);
    let arr = head.get(k);
    if (!arr) head.set(k, arr = []);
    arr.push(p);
    if (arr.length > CHAIN) arr.shift();
  };
  let pos = 0;
  while (pos < n) {
    let bestLen = 0, bestOff = 0;
    if (pos + MINM <= n) {
      const arr = head.get(keyAt(pos));
      if (arr) {
        for (let ci = arr.length - 1; ci >= 0; ci--) {
          const p = arr[ci];
          const off = pos - p;
          if (off > WINDOW) break;
          let len = 0;
          const max = Math.min(MAXM, n - pos);
          while (len < max && src[p + len] === src[pos + len]) len++;
          if (len > bestLen) { bestLen = len; bestOff = off; if (len === max) break; }
        }
      }
    }
    if (bestLen >= MINM) {
      items.push([1, bestOff, bestLen]);
      for (let k = 0; k < bestLen; k++) insert(pos + k);
      pos += bestLen;
    } else {
      items.push([0, src[pos]]);
      insert(pos);
      pos++;
    }
    if (items.length === 8) flush();
  }
  flush();
  return Uint8Array.from(out);
}
/* RC4 with a random number of leading keystream bytes dropped. */
function rc4(key, data, drop) {
  const S = new Uint8Array(256);
  for (let i = 0; i < 256; i++) S[i] = i;
  let j = 0;
  for (let i = 0; i < 256; i++) {
    j = (j + S[i] + key[i % key.length]) & 255;
    const t = S[i]; S[i] = S[j]; S[j] = t;
  }
  let i = 0;
  j = 0;
  for (let k = 0; k < drop; k++) {
    i = (i + 1) & 255; j = (j + S[i]) & 255;
    const t = S[i]; S[i] = S[j]; S[j] = t;
  }
  const out = new Uint8Array(data.length);
  for (let k = 0; k < data.length; k++) {
    i = (i + 1) & 255; j = (j + S[i]) & 255;
    const t = S[i]; S[i] = S[j]; S[j] = t;
    out[k] = data[k] ^ S[(S[i] + S[j]) & 255];
  }
  return out;
}
function b64encode(bytes, alphabet) {
  let out = '';
  for (let i = 0; i < bytes.length; i += 3) {
    const a = bytes[i], b = bytes[i + 1], c = bytes[i + 2];
    out += alphabet[a >> 2] + alphabet[((a & 3) << 4) | ((b || 0) >> 4)] +
      (b === undefined ? '=' : alphabet[((b & 15) << 2) | ((c || 0) >> 6)]) +
      (c === undefined ? '=' : alphabet[c & 63]);
  }
  return out;
}
function checksum32(bytes) {
  let h = 0;
  for (let i = 0; i < bytes.length; i++) h = (h * 31 + bytes[i]) % 4294967296;
  return h;
}
/* ===== Custom Lua -> VM bytecode compiler (JavaScript side) =====
   Compiles the supported Lua 5.1/5.4 (and common Luau statement)
   subset into custom register bytecode for the embedded Lua VM.
   Anything outside the subset throws VMUnsupported; protectedLoader
   then falls back to the encrypted loadstring path, so user scripts
   never break because of a compiler gap. */
class VMUnsupported extends Error {}
const vmUnsupported = msg => { throw new VMUnsupported(msg); };
const VM_MAX_SAFE_INT = 9007199254740991;

function vmPushUtf8(bytes, cp) {
  if (cp < 0x80) bytes.push(cp);
  else if (cp < 0x800) bytes.push(0xc0 | (cp >> 6), 0x80 | (cp & 63));
  else if (cp < 0x10000) bytes.push(0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 63), 0x80 | (cp & 63));
  else bytes.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 63), 0x80 | ((cp >> 6) & 63), 0x80 | (cp & 63));
}
function vmUtf8(str) {
  const out = [];
  for (let i = 0; i < str.length; i++) {
    let cp = str.charCodeAt(i);
    if (cp >= 0xd800 && cp <= 0xdbff && i + 1 < str.length) {
      const lo = str.charCodeAt(i + 1);
      if (lo >= 0xdc00 && lo <= 0xdfff) { cp = 0x10000 + ((cp - 0xd800) << 10) + (lo - 0xdc00); i++; }
    }
    vmPushUtf8(out, cp);
  }
  return out;
}
const VM_KEYWORDS = new Set(['and', 'break', 'do', 'else', 'elseif', 'end', 'false', 'for', 'function',
  'goto', 'if', 'in', 'local', 'nil', 'not', 'or', 'repeat', 'return', 'then', 'true', 'until', 'while']);

function vmLex(src) {
  const toks = [];
  let pos = 0, line = 1;
  const n = src.length;
  const isDigit = c => c >= '0' && c <= '9';
  const isHex = c => (c >= '0' && c <= '9') || (c >= 'a' && c <= 'f') || (c >= 'A' && c <= 'F');
  const hexVal = c => c <= '9' ? c.charCodeAt(0) - 48 : (c <= 'F' ? c.charCodeAt(0) - 55 : c.charCodeAt(0) - 87);
  const longOpen = (i) => {
    if (src[i] !== '[') return -1;
    let j = i + 1;
    while (j < n && src[j] === '=') j++;
    if (j < n && src[j] === '[') return j - i - 1; // number of '='
    return -1;
  };
  const readLong = (eq, isString) => {
    const startLine = line;
    pos += eq + 2;
    // skip first newline for long strings
    let bodyStart = pos;
    if (isString) {
      if (src[pos] === '\r') { pos++; if (src[pos] === '\n') pos++; line++; }
      else if (src[pos] === '\n') { pos++; if (src[pos] === '\r') pos++; line++; }
    }
    const bytes = [];
    for (;;) {
      if (pos >= n) vmUnsupported('unfinished long bracket at line ' + startLine);
      const c = src[pos];
      if (c === ']' ) {
        let j = pos + 1;
        while (j < n && src[j] === '=') j++;
        if (j < n && src[j] === ']' && j - pos - 1 === eq) {
          pos = j + 1;
          return bytes;
        }
      }
      if (c === '\r' || c === '\n') {
        if (c === '\r' && src[pos + 1] === '\n') pos++;
        else if (c === '\n' && src[pos + 1] === '\r') pos++;
        pos++;
        line++;
        if (isString) bytes.push(10);
        continue;
      }
      if (isString) {
        const cp = src.codePointAt(pos);
        if (cp < 0x80) bytes.push(cp); else vmPushUtf8(bytes, cp);
        pos += cp > 0xffff ? 2 : 1;
      } else pos++;
    }
  };
  const readShortString = (quote, startLine) => {
    const bytes = [];
    pos++;
    for (;;) {
      if (pos >= n) vmUnsupported('unfinished string at line ' + startLine);
      const c = src[pos];
      if (c === quote) { pos++; return bytes; }
      if (c === '\n' || c === '\r') vmUnsupported('unfinished string at line ' + startLine);
      if (c === '\\') {
        pos++;
        if (pos >= n) vmUnsupported('unfinished escape');
        const e = src[pos];
        if (e === 'a') { bytes.push(7); pos++; }
        else if (e === 'b') { bytes.push(8); pos++; }
        else if (e === 'f') { bytes.push(12); pos++; }
        else if (e === 'n') { bytes.push(10); pos++; }
        else if (e === 'r') { bytes.push(13); pos++; }
        else if (e === 't') { bytes.push(9); pos++; }
        else if (e === 'v') { bytes.push(11); pos++; }
        else if (e === '\\') { bytes.push(92); pos++; }
        else if (e === '"') { bytes.push(34); pos++; }
        else if (e === "'") { bytes.push(39); pos++; }
        else if (e === '\n' || e === '\r') {
          if (e === '\r' && src[pos + 1] === '\n') pos++;
          else if (e === '\n' && src[pos + 1] === '\r') pos++;
          pos++; line++; bytes.push(10);
        } else if (e === 'z') {
          pos++;
          while (pos < n && (src[pos] === ' ' || src[pos] === '\t' || src[pos] === '\n' || src[pos] === '\r' || src[pos] === '\f' || src[pos] === '\v')) {
            if (src[pos] === '\n' || src[pos] === '\r') line++;
            pos++;
          }
        } else if (e === 'x') {
          const h1 = src[pos + 1], h2 = src[pos + 2];
          if (!h1 || !h2 || !isHex(h1) || !isHex(h2)) vmUnsupported('bad hex escape');
          bytes.push(hexVal(h1) * 16 + hexVal(h2)); pos += 3;
        } else if (e === 'u') {
          if (src[pos + 1] !== '{') vmUnsupported('bad unicode escape');
          let j = pos + 2, cp = 0, cnt = 0;
          while (j < n && isHex(src[j])) { cp = cp * 16 + hexVal(src[j]); j++; cnt++; if (cp > 0x7fffffff) vmUnsupported('bad unicode escape'); }
          if (!cnt || src[j] !== '}' || cp > 0x10ffff) vmUnsupported('bad unicode escape');
          vmPushUtf8(bytes, cp); pos = j + 1;
        } else if (isDigit(e)) {
          let j = pos, v = 0, cnt = 0;
          while (j < n && cnt < 3 && isDigit(src[j])) { v = v * 10 + (src.charCodeAt(j) - 48); j++; cnt++; }
          if (v > 255) vmUnsupported('decimal escape too large');
          bytes.push(v); pos = j;
        } else vmUnsupported('unknown escape at line ' + line);
      } else {
        const cp = src.codePointAt(pos);
        if (cp < 0x80) bytes.push(cp); else vmPushUtf8(bytes, cp);
        pos += cp > 0xffff ? 2 : 1;
      }
    }
  };
  const readNumber = (startLine) => {
    const start = pos;
    let isInt = true, val;
    if (src[pos] === '0' && (src[pos + 1] === 'x' || src[pos + 1] === 'X')) {
      pos += 2;
      const intStart = pos;
      while (pos < n && isHex(src[pos])) pos++;
      let frac = '', hasFrac = false, exp = 0, hasExp = false;
      if (src[pos] === '.' && src[pos + 1] !== '.') {
        hasFrac = true; pos++;
        const fs = pos;
        while (pos < n && isHex(src[pos])) pos++;
        frac = src.slice(fs, pos);
      }
      if (src[pos] === 'p' || src[pos] === 'P') {
        hasExp = true; pos++;
        let sign = 1;
        if (src[pos] === '+' || src[pos] === '-') { if (src[pos] === '-') sign = -1; pos++; }
        const es = pos;
        while (pos < n && isDigit(src[pos])) pos++;
        if (es === pos) vmUnsupported('bad hex exponent');
        exp = sign * parseInt(src.slice(es, pos), 10);
      }
      const intPart = src.slice(intStart, hasFrac ? intStart : pos);
      // re-extract integer digits (pos may have moved past exponent)
      let ip = '', j = intStart;
      while (j < n && isHex(src[j])) { ip += src[j]; j++; }
      if (!hasFrac && !hasExp) {
        if (!ip.length) vmUnsupported('bad hex number');
        const big = BigInt('0x' + ip);
        if (big > BigInt(VM_MAX_SAFE_INT) && big !== 0xffffffffffffffffn) vmUnsupported('hex integer out of safe range');
        // Lua 5.4 hex integer 0xffff... wraps to -1; only safe path is small values
        if (big > BigInt(VM_MAX_SAFE_INT)) vmUnsupported('hex integer out of safe range');
        val = Number(big); isInt = true;
      } else {
        isInt = false;
        let v = 0;
        for (const ch of ip) v = v * 16 + hexVal(ch);
        let f = 0, scale = 1;
        for (const ch of frac) { f = f * 16 + hexVal(ch); scale *= 16; }
        val = (v + f / scale) * Math.pow(2, exp);
        if (ip.length === 0 && frac.length === 0) vmUnsupported('bad hex number');
      }
    } else {
      while (pos < n && isDigit(src[pos])) pos++;
      if (src[pos] === '.' && src[pos + 1] !== '.') {
        isInt = false; pos++;
        while (pos < n && isDigit(src[pos])) pos++;
      }
      if (src[pos] === 'e' || src[pos] === 'E') {
        isInt = false; pos++;
        if (src[pos] === '+' || src[pos] === '-') pos++;
        const es = pos;
        while (pos < n && isDigit(src[pos])) pos++;
        if (es === pos) vmUnsupported('bad exponent');
      }
      const text = src.slice(start, pos);
      val = Number(text);
      if (!isFinite(val)) vmUnsupported('non-finite number literal');
      if (isInt) {
        if (!Number.isSafeInteger(val) || val > VM_MAX_SAFE_INT) vmUnsupported('integer literal out of safe range');
      }
    }
    if (src[pos] === '.' && isInt && !/[.eEpP]/.test(src.slice(start, pos))) {
      // trailing dot handled above; defensive
    }
    return { value: val, isInt };
  };
  for (;;) {
    // whitespace
    while (pos < n) {
      const c = src[pos];
      if (c === ' ' || c === '\t' || c === '\f' || c === '\v') { pos++; continue; }
      if (c === '\n') { line++; pos++; continue; }
      if (c === '\r') { line++; pos++; if (src[pos] === '\n') pos++; continue; }
      break;
    }
    if (pos >= n) { toks.push({ t: 'eof', v: '', line }); return toks; }
    const startLine = line;
    const c = src[pos];
    if (c === '-' && src[pos + 1] === '-') {
      pos += 2;
      const eq = longOpen(pos);
      if (eq >= 0) { readLong(eq, false); }
      else { while (pos < n && src[pos] !== '\n' && src[pos] !== '\r') pos++; }
      continue;
    }
    if (c === '[') {
      const eq = longOpen(pos);
      if (eq >= 0) { const bytes = readLong(eq, true); toks.push({ t: 'str', v: bytes, line: startLine }); continue; }
    }
    if (c === '"' || c === "'") {
      const bytes = readShortString(c, startLine);
      toks.push({ t: 'str', v: bytes, line: startLine });
      continue;
    }
    if (c === '`') vmUnsupported('interpolated string at line ' + line);
    if (isDigit(c) || (c === '.' && isDigit(src[pos + 1] || ''))) {
      const num = readNumber(startLine);
      toks.push({ t: 'num', v: num, line: startLine });
      continue;
    }
    const isNameStart = ch => (ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z') || ch === '_';
    if (isNameStart(c)) {
      let j = pos + 1;
      while (j < n) {
        const ch = src[j];
        if (isNameStart(ch) || isDigit(ch)) j++; else break;
      }
      const word = src.slice(pos, j);
      pos = j;
      if (VM_KEYWORDS.has(word)) toks.push({ t: word, v: word, line: startLine });
      else toks.push({ t: 'name', v: word, line: startLine });
      continue;
    }
    // operators, longest first
    const three = src.slice(pos, pos + 3);
    const two = src.slice(pos, pos + 2);
    if (three === '...') { toks.push({ t: '...', v: '...', line: startLine }); pos += 3; continue; }
    if (three === '..=') { toks.push({ t: '..=', v: '..=', line: startLine }); pos += 3; continue; }
    const compounds = ['==', '~=', '<=', '>=', '+=', '-=', '*=', '/=', '%=', '^=', '..', '<<', '>>', '::', '->'];
    if (compounds.includes(two)) { toks.push({ t: two, v: two, line: startLine }); pos += 2; continue; }
    if ('+-*/%^#&~|<>=(){}[];:,.'.includes(c)) { toks.push({ t: c, v: c, line: startLine }); pos++; continue; }
    vmUnsupported('unexpected character ' + JSON.stringify(c) + ' at line ' + line);
  }
}

const VM_BINPRI = {
  'or': [1, 1], 'and': [2, 2],
  '<': [3, 3], '>': [3, 3], '<=': [3, 3], '>=': [3, 3], '~=': [3, 3], '==': [3, 3],
  '|': [4, 4], '~': [5, 5], '&': [6, 6], '<<': [7, 7], '>>': [7, 7],
  '..': [9, 8], '+': [10, 10], '-': [10, 10],
  '*': [11, 11], '/': [11, 11], '%': [11, 11],
  '^': [14, 13]
};
const VM_COMPOUND = new Set(['+=', '-=', '*=', '/=', '%=', '^=', '..=']);

function vmParse(src) {
  const toks = vmLex(src);
  let i = 0;
  const peek = (k = 0) => toks[Math.min(i + k, toks.length - 1)];
  const next = () => toks[i++];
  const isT = (t, k = 0) => peek(k).t === t;
  const match = t => { if (peek().t === t) { i++; return true; } return false; };
  const expect = t => {
    if (peek().t !== t) vmUnsupported('expected ' + t + ' near line ' + peek().line + ' got ' + peek().t);
    return next();
  };
  const strNode = bytes => ({ t: 'String', bytes });
  const nameNode = name => ({ t: 'Name', name });
  const blockEnd = new Set(['end', 'else', 'elseif', 'until', 'eof']);

  function parseBlock() {
    const stmts = [];
    while (!blockEnd.has(peek().t)) {
      if (match(';')) continue;
      const st = parseStat();
      stmts.push(st);
      if (st.t === 'Return' || st.t === 'Break' || st.t === 'Continue') {
        match(';');
        // after return/break only block terminator is valid
        if (!blockEnd.has(peek().t)) vmUnsupported('unexpected statement after ' + st.t + ' near line ' + peek().line);
        break;
      }
    }
    return stmts;
  }

  function parseFuncBody(isMethod) {
    expect('(');
    const params = [];
    let isVararg = false;
    if (isMethod) params.push('self');
    if (!isT(')')) {
      for (;;) {
        if (match('...')) { isVararg = true; break; }
        const nt = peek();
        if (nt.t !== 'name') vmUnsupported('bad parameter near line ' + nt.line);
        params.push(next().v);
        if (match(',')) continue;
        break;
      }
    }
    expect(')');
    const body = parseBlock();
    expect('end');
    return { t: 'Function', params, isVararg, body, upvals: [], bool_self: isMethod };
  }

  function parseFuncNameStat() {
    // after 'function'
    const first = expect('name').v;
    let target = nameNode(first);
    while (match('.')) {
      const k = expect('name').v;
      target = { t: 'Index', obj: target, key: strNode(vmUtf8(k)) };
    }
    let isMethod = false;
    if (match(':')) {
      const k = expect('name').v;
      target = { t: 'Index', obj: target, key: strNode(vmUtf8(k)) };
      isMethod = true;
    }
    const func = parseFuncBody(isMethod);
    return { t: 'Assign', targets: [target], exprs: [func] };
  }

  function parseLocalStat() {
    if (match('function')) {
      const name = expect('name').v;
      const func = parseFuncBody(false);
      return { t: 'LocalFunction', name, func, sym: null };
    }
    const names = [expect('name').v];
    while (match(',')) names.push(expect('name').v);
    let exprs = [];
    if (match('=')) exprs = parseExprList();
    return { t: 'Local', names, exprs, syms: [] };
  }

  function parseExprList() {
    const list = [parseExpr(0)];
    while (match(',')) list.push(parseExpr(0));
    return list;
  }

  function parseTable() {
    expect('{');
    const fields = [];
    while (!isT('}')) {
      if (isT('[')) {
        next();
        const key = parseExpr(0);
        expect(']');
        expect('=');
        const value = parseExpr(0);
        fields.push({ key, value });
      } else if (peek().t === 'name' && peek(1).t === '=') {
        const keyName = next().v;
        next();
        const value = parseExpr(0);
        fields.push({ key: strNode(vmUtf8(keyName)), value });
      } else {
        const value = parseExpr(0);
        fields.push({ key: null, value });
      }
      if (match(',') || match(';')) continue;
      break;
    }
    expect('}');
    return { t: 'Table', fields };
  }

  function parseArgs() {
    if (isT('(')) {
      next();
      const args = isT(')') ? [] : parseExprList();
      expect(')');
      return args;
    }
    if (isT('{')) return [parseTable()];
    if (isT('str')) return [strNode(next().v)];
    vmUnsupported('bad function arguments near line ' + peek().line);
  }

  function parseSuffixed() {
    let e;
    if (isT('name')) e = nameNode(next().v);
    else if (match('(')) {
      const inner = parseExpr(0);
      expect(')');
      e = { t: 'Paren', expr: inner };
    } else vmUnsupported('unexpected token ' + peek().t + ' near line ' + peek().line);
    for (;;) {
      if (match('.')) {
        const k = expect('name').v;
        e = { t: 'Index', obj: e, key: strNode(vmUtf8(k)) };
      } else if (match('[')) {
        const key = parseExpr(0);
        expect(']');
        e = { t: 'Index', obj: e, key };
      } else if (match(':')) {
        const m = expect('name').v;
        const args = parseArgs();
        e = { t: 'Call', func: e, method: m, args };
      } else if (isT('(') || isT('{') || isT('str')) {
        const args = parseArgs();
        e = { t: 'Call', func: e, method: null, args };
      } else break;
    }
    return e;
  }

  function parseSimple() {
    const tk = peek();
    if (tk.t === 'nil') { next(); return { t: 'Nil' }; }
    if (tk.t === 'true') { next(); return { t: 'True' }; }
    if (tk.t === 'false') { next(); return { t: 'False' }; }
    if (tk.t === 'num') { next(); return { t: 'Number', value: tk.v.value, isInt: tk.v.isInt }; }
    if (tk.t === 'str') { next(); return strNode(tk.v); }
    if (tk.t === '...') { next(); return { t: 'Vararg' }; }
    if (tk.t === 'function') { next(); return parseFuncBody(false); }
    if (tk.t === '{') return parseTable();
    if (tk.t === 'name' || tk.t === '(') return parseSuffixed();
    vmUnsupported('unexpected token ' + tk.t + ' in expression near line ' + tk.line);
  }

  function parseExpr(limit) {
    let e;
    if (peek().t === 'not' || peek().t === '-' || peek().t === '#' || peek().t === '~') {
      const op = next().t;
      const operand = parseExpr(12);
      e = { t: 'Unary', op, expr: operand };
    } else {
      e = parseSimple();
    }
    for (;;) {
      const tk = peek().t;
      const pri = VM_BINPRI[tk];
      if (!pri || pri[0] <= limit) break;
      next();
      const rhs = parseExpr(pri[1]);
      e = { t: 'Binary', op: tk, l: e, r: rhs };
    }
    return e;
  }

  function isContinueStat() {
    if (!(peek().t === 'name' && peek().v === 'continue')) return false;
    const nt = peek(1).t;
    if (nt === '(' || nt === '.' || nt === '[' || nt === ':' || nt === '{' || nt === 'str' ||
        nt === '=' || nt === ',' || nt === '+=' || nt === '-=' || nt === '*=' || nt === '/=' ||
        nt === '%=' || nt === '^=' || nt === '..=' || nt === 'and' || nt === 'or' ||
        nt === '==' || nt === '~=' || nt === '<' || nt === '>' || nt === '<=' || nt === '>=' ||
        nt === '..' || nt === '+' || nt === '-' || nt === '*' || nt === '/' || nt === '%' || nt === '^') return false;
    return true;
  }

  function parseStat() {
    const tk = peek().t;
    if (tk === 'local') { next(); return parseLocalStat(); }
    if (tk === 'function') { next(); return parseFuncNameStat(); }
    if (tk === 'do') {
      next();
      const body = parseBlock();
      expect('end');
      return { t: 'Do', block: body };
    }
    if (tk === 'while') {
      next();
      const cond = parseExpr(0);
      expect('do');
      const body = parseBlock();
      expect('end');
      return { t: 'While', cond, block: body };
    }
    if (tk === 'repeat') {
      next();
      const body = parseBlock();
      expect('until');
      const cond = parseExpr(0);
      return { t: 'Repeat', block: body, cond };
    }
    if (tk === 'if') {
      next();
      const clauses = [];
      const cond = parseExpr(0);
      expect('then');
      clauses.push({ cond, block: parseBlock() });
      let elseBlock = null;
      while (peek().t === 'elseif') {
        next();
        const c = parseExpr(0);
        expect('then');
        clauses.push({ cond: c, block: parseBlock() });
      }
      if (match('else')) elseBlock = parseBlock();
      expect('end');
      return { t: 'If', clauses, elseBlock };
    }
    if (tk === 'for') {
      next();
      const first = expect('name').v;
      if (match('=')) {
        const start = parseExpr(0);
        expect(',');
        const limit = parseExpr(0);
        let step = null;
        if (match(',')) step = parseExpr(0);
        expect('do');
        const body = parseBlock();
        expect('end');
        return { t: 'NumFor', name: first, start, limit, step, block: body, sym: null };
      }
      const names = [first];
      while (match(',')) names.push(expect('name').v);
      expect('in');
      const exprs = parseExprList();
      expect('do');
      const body = parseBlock();
      expect('end');
      return { t: 'GenFor', names, exprs, block: body, syms: [] };
    }
    if (tk === 'return') {
      next();
      let exprs = [];
      const nt = peek().t;
      if (!blockEnd.has(nt) && nt !== ';') exprs = parseExprList();
      return { t: 'Return', exprs };
    }
    if (tk === 'break') { next(); return { t: 'Break' }; }
    if (tk === 'goto') vmUnsupported('goto is not supported');
    if (tk === '::') vmUnsupported('labels are not supported');
    if (isContinueStat()) { next(); return { t: 'Continue' }; }
    // expression statement: assignment, compound assignment, or call
    const first = parseSuffixed();
    if (VM_COMPOUND.has(peek().t)) {
      if (first.t !== 'Name' && first.t !== 'Index') vmUnsupported('bad compound assignment target');
      const op = next().t.slice(0, -1);
      const expr = parseExpr(0);
      return { t: 'Compound', target: first, op, expr };
    }
    if (isT('=') || isT(',')) {
      if (first.t !== 'Name' && first.t !== 'Index') vmUnsupported('bad assignment target');
      const targets = [first];
      while (match(',')) {
        const tgt = parseSuffixed();
        if (tgt.t !== 'Name' && tgt.t !== 'Index') vmUnsupported('bad assignment target');
        targets.push(tgt);
      }
      expect('=');
      const exprs = parseExprList();
      return { t: 'Assign', targets, exprs };
    }
    if (first.t !== 'Call') vmUnsupported('syntax error near line ' + peek().line);
    return { t: 'CallStmt', call: first };
  }

  const chunk = parseBlock();
  if (peek().t !== 'eof') vmUnsupported('unexpected token ' + peek().t + ' at line ' + peek().line);
  return chunk;
}

/* ===== Scope analysis: resolves locals, upvalues, globals ===== */
function vmAnalyze(chunk) {
  function newScope() { return Object.create(null); }
  function declare(ctx, name) {
    const sym = { name, owner: ctx.fn, captured: false, slot: -1 };
    ctx.scopes[ctx.scopes.length - 1][name] = sym;
    return sym;
  }
  function localLookup(ctx, name) {
    for (let s = ctx.scopes.length - 1; s >= 0; s--) {
      const sym = ctx.scopes[s][name];
      if (sym) return sym;
    }
    return null;
  }
  function resolveUpval(ctx, name) {
    for (let u = 0; u < ctx.upvals.length; u++) if (ctx.upvals[u].name === name) return u;
    const parent = ctx.parent;
    if (!parent) return -1;
    const sym = localLookup(parent, name);
    if (sym) {
      sym.captured = true;
      ctx.upvals.push({ name, kind: 'local', sym });
      return ctx.upvals.length - 1;
    }
    const pidx = resolveUpval(parent, name);
    if (pidx < 0) return -1;
    ctx.upvals.push({ name, kind: 'upval', pidx });
    return ctx.upvals.length - 1;
  }
  function resolve(ctx, name) {
    const sym = localLookup(ctx, name);
    if (sym) return { k: 'L', sym };
    const idx = resolveUpval(ctx, name);
    if (idx >= 0) return { k: 'U', idx };
    return { k: 'G', name };
  }
  function analyzeFunction(fnNode, parentCtx) {
    const ctx = { fn: fnNode, parent: parentCtx, scopes: [newScope()], upvals: [] };
    fnNode.upvals = ctx.upvals;
    fnNode.paramSyms = fnNode.params.map(name => declare(ctx, name));
    for (const st of fnNode.body) analyzeStmt(st, ctx);
    return ctx;
  }
  function pushScope(ctx) { ctx.scopes.push(newScope()); }
  function popScope(ctx) { ctx.scopes.pop(); }
  function analyzeBlockStmts(stmts, ctx, scoped) {
    if (scoped) pushScope(ctx);
    for (const st of stmts) analyzeStmt(st, ctx);
    if (scoped) popScope(ctx);
  }
  function analyzeStmt(st, ctx) {
    switch (st.t) {
      case 'Local':
        for (const e of st.exprs) analyzeExpr(e, ctx);
        st.syms = st.names.map(name => declare(ctx, name));
        break;
      case 'LocalFunction':
        st.sym = declare(ctx, st.name);
        analyzeFunction(st.func, ctx);
        break;
      case 'Assign':
        for (const tgt of st.targets) analyzeExpr(tgt, ctx);
        for (const e of st.exprs) analyzeExpr(e, ctx);
        break;
      case 'Compound':
        analyzeExpr(st.target, ctx);
        analyzeExpr(st.expr, ctx);
        break;
      case 'CallStmt':
        analyzeExpr(st.call, ctx);
        break;
      case 'Do':
        analyzeBlockStmts(st.block, ctx, true);
        break;
      case 'While':
        analyzeExpr(st.cond, ctx);
        analyzeBlockStmts(st.block, ctx, true);
        break;
      case 'Repeat':
        pushScope(ctx);
        for (const s of st.block) analyzeStmt(s, ctx);
        analyzeExpr(st.cond, ctx);
        popScope(ctx);
        break;
      case 'If':
        for (const cl of st.clauses) {
          analyzeExpr(cl.cond, ctx);
          analyzeBlockStmts(cl.block, ctx, true);
        }
        if (st.elseBlock) analyzeBlockStmts(st.elseBlock, ctx, true);
        break;
      case 'NumFor':
        analyzeExpr(st.start, ctx);
        analyzeExpr(st.limit, ctx);
        if (st.step) analyzeExpr(st.step, ctx);
        pushScope(ctx);
        st.sym = declare(ctx, st.name);
        for (const s of st.block) analyzeStmt(s, ctx);
        popScope(ctx);
        break;
      case 'GenFor':
        for (const e of st.exprs) analyzeExpr(e, ctx);
        pushScope(ctx);
        st.syms = st.names.map(name => declare(ctx, name));
        for (const s of st.block) analyzeStmt(s, ctx);
        popScope(ctx);
        break;
      case 'Return':
        for (const e of st.exprs) analyzeExpr(e, ctx);
        break;
      case 'Break':
      case 'Continue':
        break;
      default:
        vmUnsupported('analysis: ' + st.t);
    }
  }
  function analyzeExpr(e, ctx) {
    switch (e.t) {
      case 'Nil': case 'True': case 'False': case 'Number': case 'String': case 'Vararg':
        break;
      case 'Name':
        e.res = resolve(ctx, e.name);
        break;
      case 'Paren':
        analyzeExpr(e.expr, ctx);
        break;
      case 'Unary':
        analyzeExpr(e.expr, ctx);
        break;
      case 'Binary':
        analyzeExpr(e.l, ctx);
        analyzeExpr(e.r, ctx);
        break;
      case 'Index':
        analyzeExpr(e.obj, ctx);
        analyzeExpr(e.key, ctx);
        break;
      case 'Call':
        analyzeExpr(e.func, ctx);
        for (const a of e.args) analyzeExpr(a, ctx);
        break;
      case 'Table':
        for (const f of e.fields) {
          if (f.key) analyzeExpr(f.key, ctx);
          analyzeExpr(f.value, ctx);
        }
        break;
      case 'Function':
        analyzeFunction(e, ctx);
        break;
      default:
        vmUnsupported('analysis expr: ' + e.t);
    }
  }
  // wrap the chunk in a synthetic vararg main function
  const main = { t: 'Function', params: [], isVararg: true, body: chunk, upvals: [] };
  analyzeFunction(main, null);
  return main;
}

const vmIsMulti = e => e.t === 'Call' || e.t === 'Vararg';

const VM_BINOP = {
  '+': 'ADD', '-': 'SUB', '*': 'MUL', '/': 'DIV', '%': 'MOD', '^': 'POW', '..': 'CONCAT',
  '==': 'EQ', '~=': 'NE', '<': 'LT', '<=': 'LE', '>': 'GT', '>=': 'GE'
};
const VM_UNOP = { '-': 'UNM', 'not': 'NOT', '#': 'LEN' };

class VMCodegen {
  constructor(proto, parent, fnNode) {
    this.proto = proto;
    this.parent = parent;
    this.fn = fnNode;
    this.freereg = 0;
    this.loopStack = [];
  }
  emit(op, a = 0, b = 0, c = 0) {
    const ins = { op, a, b, c };
    this.proto.code.push(ins);
    return ins;
  }
  label() { return { label: true }; }
  place(l) { this.proto.code.push(l); }
  jump(op, reg, label) {
    const ins = { op, a: reg || 0, label };
    this.proto.code.push(ins);
    return ins;
  }
  alloc() {
    const r = this.freereg;
    this.freereg++;
    return r;
  }
  addStr(bytes) {
    const key = 's' + bytes.join(',');
    const hit = this.proto.constMap.get(key);
    if (hit !== undefined) return hit;
    this.proto.consts.push({ type: 'str', bytes });
    const idx = this.proto.consts.length;
    this.proto.constMap.set(key, idx);
    return idx;
  }
  addNum(value, kind) {
    let key;
    if (kind === 'int') key = 'i' + value;
    else key = 'f' + (Object.is(value, -0) ? '-0' : String(value));
    const hit = this.proto.constMap.get(key);
    if (hit !== undefined) return hit;
    this.proto.consts.push({ type: kind, value });
    const idx = this.proto.consts.length;
    this.proto.constMap.set(key, idx);
    return idx;
  }
  addInt(n) { return this.addNum(n, 'int'); }
  addFloat(n) { return this.addNum(n, 'float'); }
  nameK(name) { return this.addStr(vmUtf8(name)); }

  readSymTo(sym, dst) {
    if (sym.captured) this.emit('GETBOX', dst, sym.slot);
    else if (dst !== sym.slot) this.emit('MOVE', dst, sym.slot);
  }
  writeSymFrom(sym, src) {
    if (sym.captured) this.emit('SETBOX', sym.slot, src);
    else if (src !== sym.slot) this.emit('MOVE', sym.slot, src);
  }

  compileExprTo(e, dst) {
    const old = this.freereg;
    if (this.freereg <= dst) this.freereg = dst + 1;
    this.exprTo(e, dst);
    this.freereg = old;
  }

  exprTo(e, dst) {
    switch (e.t) {
      case 'Nil': this.emit('NIL', dst); return;
      case 'True': this.emit('TRUE', dst); return;
      case 'False': this.emit('FALSE', dst); return;
      case 'Number': {
        const k = e.isInt ? this.addInt(e.value) : this.addFloat(e.value);
        this.emit('K', dst, k); return;
      }
      case 'String': {
        const k = this.addStr(e.bytes);
        this.emit('K', dst, k); return;
      }
      case 'Vararg':
        this.emit('VARARG', dst, 1); return;
      case 'Name': {
        const res = e.res;
        if (res.k === 'L') this.readSymTo(res.sym, dst);
        else if (res.k === 'U') this.emit('GETUP', dst, res.idx + 1);
        else this.emit('GETG', dst, this.nameK(res.name));
        return;
      }
      case 'Paren':
        this.compileExprTo(e.expr, dst); return;
      case 'Function': {
        const idx = this.compileChild(e);
        this.emit('CLOSURE', dst, idx);
        return;
      }
      case 'Table': {
        this.emit('NEWTAB', dst);
        let listIdx = 1;
        const fields = e.fields;
        for (let fi = 0; fi < fields.length; fi++) {
          const f = fields[fi];
          const isLast = fi === fields.length - 1;
          if (f.key === null) {
            if (isLast && vmIsMulti(f.value)) {
              const start = this.freereg;
              this.compileMultiAt(f.value, start);
              this.emit('SETLISTM', dst, listIdx, start);
              this.freereg = start;
            } else {
              const v = this.alloc();
              this.compileExprTo(f.value, v);
              this.emit('SETI', dst, listIdx, v);
              this.freereg = v;
            }
            listIdx++;
          } else {
            const kr = this.alloc();
            this.compileExprTo(f.key, kr);
            const vr = this.alloc();
            this.compileExprTo(f.value, vr);
            this.emit('SETTAB', dst, kr, vr);
            this.freereg = kr;
          }
        }
        return;
      }
      case 'Unary': {
        const op = VM_UNOP[e.op];
        if (!op) vmUnsupported('unary operator ' + e.op);
        const t = this.alloc();
        this.compileExprTo(e.expr, t);
        this.emit(op, dst, t);
        this.freereg = t;
        return;
      }
      case 'Binary': {
        if (e.op === 'and' || e.op === 'or') {
          this.compileExprTo(e.l, dst);
          const endL = this.label();
          this.jump(e.op === 'and' ? 'JMPF' : 'JMPT', dst, endL);
          this.compileExprTo(e.r, dst);
          this.place(endL);
          return;
        }
        const op = VM_BINOP[e.op];
        if (!op) vmUnsupported('binary operator ' + e.op);
        const l = this.alloc();
        this.compileExprTo(e.l, l);
        const r = this.alloc();
        this.compileExprTo(e.r, r);
        this.emit(op, dst, l, r);
        this.freereg = l;
        return;
      }
      case 'Index': {
        const o = this.alloc();
        this.compileExprTo(e.obj, o);
        const k = this.alloc();
        this.compileExprTo(e.key, k);
        this.emit('GETTAB', dst, o, k);
        this.freereg = o;
        return;
      }
      case 'Call': {
        const base = this.alloc();
        this.compileCallInto(e, base, 1);
        if (dst !== base) this.emit('MOVE', dst, base);
        this.freereg = base;
        return;
      }
      default:
        vmUnsupported('expr codegen: ' + e.t);
    }
  }

  // requires this.freereg === base + 1 on entry
  compileCallInto(e, base, nres) {
    const saved = base + 1;
    let argCount = 0;
    if (e.method !== null) {
      this.freereg = base + 1;
      const obj = this.alloc();
      this.compileExprTo(e.func, obj);
      const nk = this.nameK(e.method);
      this.emit('SELF', base, obj, nk);
      this.freereg = obj + 1;
      argCount = 1;
    } else {
      this.freereg = base + 1;
      this.compileExprTo(e.func, base);
      this.freereg = base + 1;
    }
    const args = e.args;
    let multret = false;
    for (let ai = 0; ai < args.length; ai++) {
      const a = args[ai];
      if (ai === args.length - 1 && vmIsMulti(a)) {
        const start = this.freereg;
        this.compileMultiAt(a, start);
        multret = true;
      } else {
        const r = this.alloc();
        this.compileExprTo(a, r);
        argCount++;
      }
    }
    this.emit('CALL', base, multret ? -1 : argCount, nres);
    this.freereg = saved;
  }

  compileTailCall(e, base) {
    let argCount = 0;
    if (e.method !== null) {
      this.freereg = base + 1;
      const obj = this.alloc();
      this.compileExprTo(e.func, obj);
      const nk = this.nameK(e.method);
      this.emit('SELF', base, obj, nk);
      this.freereg = obj + 1;
      argCount = 1;
    } else {
      this.freereg = base + 1;
      this.compileExprTo(e.func, base);
      this.freereg = base + 1;
    }
    const args = e.args;
    let multret = false;
    for (let ai = 0; ai < args.length; ai++) {
      const a = args[ai];
      if (ai === args.length - 1 && vmIsMulti(a)) {
        const start = this.freereg;
        this.compileMultiAt(a, start);
        multret = true;
      } else {
        const r = this.alloc();
        this.compileExprTo(a, r);
        argCount++;
      }
    }
    this.emit('TAILCALL', base, multret ? -1 : argCount, 0);
  }

  // call/vararg whose results start at `start`; for nres = -1 sets VM top
  compileMultiAt(e, start) {
    if (e.t === 'Call') {
      this.freereg = start + 1;
      this.compileCallInto(e, start, -1);
      this.freereg = start + 1;
    } else if (e.t === 'Vararg') {
      this.freereg = start + 1;
      this.emit('VARARG', start, -1, 0);
    } else vmUnsupported('multi expression');
  }
  compileMultiFixedAt(e, start, nres) {
    if (e.t === 'Call') {
      this.freereg = start + 1;
      this.compileCallInto(e, start, nres);
      this.freereg = start + 1;
    } else if (e.t === 'Vararg') {
      this.freereg = start + 1;
      this.emit('VARARG', start, nres, 0);
    } else vmUnsupported('multi expression');
  }

  // Evaluates exprs and leaves `want` values in registers base..base+want-1
  // (last call/vararg expands, missing values are nil, extra exprs still run).
  // Leaves this.freereg = base + want.
  compileValueList(exprs, base, want) {
    this.freereg = base;
    const m = exprs.length;
    if (m === 0) {
      for (let j = 0; j < want; j++) this.emit('NIL', base + j);
      this.freereg = base + want;
      return;
    }
    for (let ei = 0; ei < m; ei++) {
      const e = exprs[ei];
      const isLast = ei === m - 1;
      const r = base + ei;
      this.freereg = Math.max(this.freereg, r + 1);
      if (isLast) {
        const remaining = want - ei;
        if (vmIsMulti(e)) {
          if (remaining > 0) {
            this.compileMultiFixedAt(e, r, remaining);
          } else if (e.t === 'Call') {
            this.freereg = r + 1;
            this.compileCallInto(e, r, 0);
          }
        } else {
          this.compileExprTo(e, r);
          if (ei < want) {
            for (let j = ei + 1; j < want; j++) this.emit('NIL', base + j);
          }
        }
      } else {
        this.compileExprTo(e, r);
      }
    }
    this.freereg = base + want;
  }

  compileBlock(stmts, keepLocals = false) {
    const base = this.freereg;
    for (const st of stmts) this.compileStmt(st);
    if (!keepLocals) this.freereg = base;
  }

  compileStmt(st) {
    switch (st.t) {
      case 'Local': {
        const base = this.freereg;
        const nvars = st.names.length;
        this.compileValueList(st.exprs, base, nvars);
        for (let i = 0; i < nvars; i++) st.syms[i].slot = base + i;
        this.freereg = base + nvars;
        for (let i = 0; i < nvars; i++) {
          if (st.syms[i].captured) this.emit('NEWBOX', base + i);
        }
        return;
      }
      case 'LocalFunction': {
        const slot = this.alloc();
        st.sym.slot = slot;
        this.emit('NIL', slot);
        if (st.sym.captured) this.emit('NEWBOX', slot);
        const afterDecl = this.freereg;
        const idx = this.compileChild(st.func);
        if (st.sym.captured) {
          const t = this.alloc();
          this.emit('CLOSURE', t, idx);
          this.emit('SETBOX', slot, t);
        } else {
          this.emit('CLOSURE', slot, idx);
        }
        this.freereg = afterDecl;
        return;
      }
      case 'Assign': {
        const old = this.freereg;
        const descs = [];
        for (const tgt of st.targets) {
          if (tgt.t === 'Name') {
            const res = tgt.res;
            if (res.k === 'L') descs.push({ kind: 'local', sym: res.sym });
            else if (res.k === 'U') descs.push({ kind: 'upval', idx: res.idx });
            else descs.push({ kind: 'global', nameIdx: this.nameK(res.name) });
          } else if (tgt.t === 'Index') {
            const o = this.alloc();
            this.compileExprTo(tgt.obj, o);
            const k = this.alloc();
            this.compileExprTo(tgt.key, k);
            descs.push({ kind: 'index', o, k });
          } else vmUnsupported('bad assignment target');
        }
        const valBase = this.freereg;
        const n = st.targets.length;
        this.compileValueList(st.exprs, valBase, n);
        for (let i = 0; i < n; i++) {
          const d = descs[i], v = valBase + i;
          if (d.kind === 'local') this.writeSymFrom(d.sym, v);
          else if (d.kind === 'upval') this.emit('SETUP', d.idx + 1, v);
          else if (d.kind === 'global') this.emit('SETG', d.nameIdx, v);
          else this.emit('SETTAB', d.o, d.k, v);
        }
        this.freereg = old;
        return;
      }
      case 'Compound': {
        const old = this.freereg;
        const tgt = st.target;
        let desc;
        if (tgt.t === 'Name') {
          const res = tgt.res;
          if (res.k === 'L') desc = { kind: 'local', sym: res.sym };
          else if (res.k === 'U') desc = { kind: 'upval', idx: res.idx };
          else desc = { kind: 'global', nameIdx: this.nameK(res.name) };
        } else if (tgt.t === 'Index') {
          const o = this.alloc();
          this.compileExprTo(tgt.obj, o);
          const k = this.alloc();
          this.compileExprTo(tgt.key, k);
          desc = { kind: 'index', o, k };
        } else vmUnsupported('bad compound target');
        const cur = this.alloc();
        if (desc.kind === 'local') this.readSymTo(desc.sym, cur);
        else if (desc.kind === 'upval') this.emit('GETUP', cur, desc.idx + 1);
        else if (desc.kind === 'global') this.emit('GETG', cur, desc.nameIdx);
        else this.emit('GETTAB', cur, desc.o, desc.k);
        const rhs = this.alloc();
        this.compileExprTo(st.expr, rhs);
        const op = VM_BINOP[st.op];
        if (!op) vmUnsupported('compound operator ' + st.op);
        this.emit(op, cur, cur, rhs);
        if (desc.kind === 'local') this.writeSymFrom(desc.sym, cur);
        else if (desc.kind === 'upval') this.emit('SETUP', desc.idx + 1, cur);
        else if (desc.kind === 'global') this.emit('SETG', desc.nameIdx, cur);
        else this.emit('SETTAB', desc.o, desc.k, cur);
        this.freereg = old;
        return;
      }
      case 'CallStmt': {
        const old = this.freereg;
        const base = this.alloc();
        this.compileCallInto(st.call, base, 0);
        this.freereg = old;
        return;
      }
      case 'Do':
        this.compileBlock(st.block);
        return;
      case 'If': {
        const endL = this.label();
        for (const cl of st.clauses) {
          const old = this.freereg;
          const c = this.alloc();
          this.compileExprTo(cl.cond, c);
          const nextL = this.label();
          this.jump('JMPF', c, nextL);
          this.freereg = old;
          this.compileBlock(cl.block);
          this.jump('JMP', 0, endL);
          this.place(nextL);
        }
        if (st.elseBlock) this.compileBlock(st.elseBlock);
        this.place(endL);
        return;
      }
      case 'While': {
        const startL = this.label(), endL = this.label();
        this.place(startL);
        const old = this.freereg;
        const c = this.alloc();
        this.compileExprTo(st.cond, c);
        this.jump('JMPF', c, endL);
        this.freereg = old;
        this.loopStack.push({ breakL: endL, continueL: startL });
        this.compileBlock(st.block);
        this.loopStack.pop();
        this.jump('JMP', 0, startL);
        this.place(endL);
        return;
      }
      case 'Repeat': {
        const startL = this.label(), contL = this.label(), endL = this.label();
        this.place(startL);
        const bodyBase = this.freereg;
        this.loopStack.push({ breakL: endL, continueL: contL });
        for (const s of st.block) this.compileStmt(s);
        this.loopStack.pop();
        this.place(contL);
        const c = this.alloc();
        this.compileExprTo(st.cond, c);
        this.jump('JMPF', c, startL);
        this.freereg = bodyBase;
        this.place(endL);
        return;
      }
      case 'NumFor': {
        const old = this.freereg;
        const ctrl = this.alloc();
        const lim = this.alloc();
        const stp = this.alloc();
        const zeroR = this.alloc();
        this.compileExprTo(st.start, ctrl);
        this.compileExprTo(st.limit, lim);
        if (st.step) this.compileExprTo(st.step, stp);
        else this.emit('K', stp, this.addInt(1));
        this.emit('K', zeroR, this.addInt(0));
        const checkL = this.label(), contL = this.label(), endL = this.label();
        this.emit('FLTLOOP', ctrl, lim, stp);
        this.place(checkL);
        const tOld = this.freereg;
        const tmp = this.alloc();
        this.emit('GT', tmp, stp, zeroR);
        const elseL = this.label(), doneL = this.label();
        this.jump('JMPF', tmp, elseL);
        this.emit('LE', tmp, ctrl, lim);
        this.jump('JMP', 0, doneL);
        this.place(elseL);
        this.emit('GE', tmp, ctrl, lim);
        this.place(doneL);
        this.jump('JMPF', tmp, endL);
        this.freereg = tOld;
        const bodyBase = this.freereg;
        const varSlot = this.alloc();
        st.sym.slot = varSlot;
        this.emit('MOVE', varSlot, ctrl);
        if (st.sym.captured) this.emit('NEWBOX', varSlot);
        this.loopStack.push({ breakL: endL, continueL: contL });
        this.compileBlock(st.block);
        this.loopStack.pop();
        this.freereg = bodyBase;
        this.place(contL);
        this.emit('ADD', ctrl, ctrl, stp);
        this.jump('JMP', 0, checkL);
        this.place(endL);
        this.freereg = old;
        return;
      }
      case 'GenFor': {
        const old = this.freereg;
        const fR = this.alloc();
        const sR = this.alloc();
        const cR = this.alloc();
        this.compileValueList(st.exprs, fR, 3);
        this.freereg = fR + 3;
        const nilR = this.alloc();
        this.emit('NIL', nilR);
        const loopL = this.label(), endL = this.label();
        this.place(loopL);
        const callBase = this.freereg;
        const nvars = st.names.length;
        this.freereg = callBase + 3;
        this.emit('MOVE', callBase, fR);
        this.emit('MOVE', callBase + 1, sR);
        this.emit('MOVE', callBase + 2, cR);
        this.emit('CALL', callBase, 2, nvars);
        const afterCall = callBase + Math.max(3, nvars);
        this.freereg = afterCall;
        const cond = this.alloc();
        this.emit('EQ', cond, callBase, nilR);
        this.jump('JMPT', cond, endL);
        this.freereg = callBase + Math.max(3, nvars);
        this.emit('MOVE', cR, callBase);
        const bodyBase = this.freereg;
        for (let k = 0; k < nvars; k++) {
          const sym = st.syms[k];
          const slot = this.alloc();
          sym.slot = slot;
          this.emit('MOVE', slot, callBase + k);
          if (sym.captured) this.emit('NEWBOX', slot);
        }
        this.loopStack.push({ breakL: endL, continueL: loopL });
        this.compileBlock(st.block);
        this.loopStack.pop();
        this.freereg = bodyBase;
        this.jump('JMP', 0, loopL);
        this.place(endL);
        this.freereg = old;
        return;
      }
      case 'Return': {
        const base = this.freereg;
        const exprs = st.exprs;
        if (exprs.length === 0) {
          this.emit('RETURN', base, 0, 0);
          return;
        }
        if (exprs.length === 1 && exprs[0].t === 'Call') {
          this.freereg = base + 1;
          this.compileTailCall(exprs[0], base);
          this.freereg = base;
          return;
        }
        if (exprs.length === 1 && exprs[0].t === 'Vararg') {
          this.freereg = base + 1;
          this.emit('VARARG', base, -1, 0);
          this.emit('RETURN', base, -1, 0);
          this.freereg = base;
          return;
        }
        for (let ei = 0; ei < exprs.length; ei++) {
          const e = exprs[ei];
          const isLast = ei === exprs.length - 1;
          const r = base + ei;
          this.freereg = r + 1;
          if (isLast && vmIsMulti(e)) {
            if (e.t === 'Call') this.compileCallInto(e, r, -1);
            else this.emit('VARARG', r, -1, 0);
          } else {
            this.compileExprTo(e, r);
          }
        }
        if (vmIsMulti(exprs[exprs.length - 1])) this.emit('RETURN', base, -1, 0);
        else this.emit('RETURN', base, exprs.length, 0);
        this.freereg = base;
        return;
      }
      case 'Break':
      case 'Continue': {
        const loop = this.loopStack[this.loopStack.length - 1];
        if (!loop) vmUnsupported(st.t.toLowerCase() + ' outside loop');
        this.jump('JMP', 0, st.t === 'Break' ? loop.breakL : loop.continueL);
        return;
      }
      default:
        vmUnsupported('stmt codegen: ' + st.t);
    }
  }

  compileChild(fnNode) {
    const proto = {
      vararg: fnNode.isVararg, nparams: fnNode.params.length,
      code: [], consts: [], constMap: new Map(), children: []
    };
    const child = new VMCodegen(proto, this, fnNode);
    const np = fnNode.paramSyms.length;
    for (let i = 0; i < np; i++) fnNode.paramSyms[i].slot = i;
    child.freereg = np;
    for (let i = 0; i < np; i++) {
      if (fnNode.paramSyms[i].captured) child.emit('NEWBOX', i);
    }
    child.compileBlock(fnNode.body);
    child.emit('RETURN', 0, 0, 0);
    proto.updesc = [];
    for (const u of fnNode.upvals) {
      if (u.kind === 'local') proto.updesc.push(0, u.sym.slot);
      else proto.updesc.push(1, u.pidx + 1);
    }
    this.proto.children.push(proto);
    return this.proto.children.length;
  }
}

/* Resolves labels and flattens control flow: instructions are reordered by a
   random state permutation; every instruction carries its successor state,
   jumps are encoded as state transitions (no program-counter stream). */
function vmFlattenCode(proto, allProtos) {
  allProtos.push(proto);
  for (const child of proto.children) vmFlattenCode(child, allProtos);
  const raw = proto.code;
  const labelPos = new Map();
  const cleaned = [];
  for (const ins of raw) {
    if (!ins.op) { labelPos.set(ins, cleaned.length); continue; }
    cleaned.push(ins);
  }
  const n = cleaned.length;
  if (!n) vmUnsupported('empty proto');
  const states = new Array(n);
  states[0] = 1;
  const rest = [];
  for (let k = 2; k <= n; k++) rest.push(k);
  shuffle(rest);
  for (let k = 1; k < n; k++) states[k] = rest[k - 1];
  const flat = new Array(n);
  for (let idx = 0; idx < n; idx++) {
    const ins = cleaned[idx];
    let a = ins.a | 0, b = ins.b | 0, c = ins.c | 0;
    let next = idx + 1 < n ? states[idx + 1] : 0;
    if (ins.op === 'JMP' || ins.op === 'JMPF' || ins.op === 'JMPT') {
      const tgt = labelPos.get(ins.label);
      if (tgt === undefined || tgt >= n) vmUnsupported('internal jump target');
      if (ins.op === 'JMP') {
        a = 0; b = 0; c = 0; next = states[tgt];
      } else {
        if (idx + 1 >= n) vmUnsupported('internal conditional at end');
        b = states[tgt]; c = 0;
      }
    } else if (ins.op === 'RETURN' || ins.op === 'TAILCALL') {
      next = 0;
    }
    flat[states[idx] - 1] = { op: ins.op, a, b, c, next };
  }
  proto.flat = flat;
  proto.code = null;
  return proto;
}

function vmCompileSource(source) {
  const chunk = vmParse(source);
  const mainFn = vmAnalyze(chunk);
  const proto = {
    vararg: mainFn.isVararg, nparams: mainFn.params.length,
    code: [], consts: [], constMap: new Map(), children: []
  };
  const cg = new VMCodegen(proto, null, mainFn);
  cg.freereg = 0;
  cg.compileBlock(mainFn.body);
  cg.emit('RETURN', 0, 0, 0);
  proto.updesc = [];
  vmFlattenCode(proto, []);
  return proto;
}

/* ===== VM payload serialization + embedded Lua interpreter generator ===== */
const VM_OP_NAMES = ['NIL', 'TRUE', 'FALSE', 'K', 'MOVE', 'GETUP', 'SETUP', 'GETG', 'SETG',
  'GETTAB', 'SETTAB', 'NEWTAB', 'SETI', 'GETBOX', 'SETBOX', 'NEWBOX',
  'ADD', 'SUB', 'MUL', 'DIV', 'MOD', 'POW', 'CONCAT', 'UNM', 'NOT', 'LEN',
  'EQ', 'NE', 'LT', 'LE', 'GT', 'GE', 'JMP', 'JMPF', 'JMPT',
  'CALL', 'TAILCALL', 'RETURN', 'VARARG', 'CLOSURE', 'SELF', 'SETLISTM', 'FLTLOOP'];

class VMWriter {
  constructor() { this.bytes = []; }
  u8(b) { this.bytes.push(b & 255); }
  vu(n) {
    n = Math.floor(n);
    if (n < 0) vmUnsupported('negative varint');
    do {
      let b = n % 128;
      n = Math.floor(n / 128);
      if (n > 0) b |= 128;
      this.u8(b);
    } while (n > 0);
  }
  vs(n) {
    n = Math.floor(n);
    if (n >= 0) this.vu(n * 2); else this.vu((-n) * 2 - 1);
  }
}
function vmEncodeProto(w, proto, opIds, ck) {
  w.u8(proto.vararg ? 1 : 0);
  w.vu(proto.nparams);
  w.vu(proto.updesc.length / 2);
  for (let i = 0; i < proto.updesc.length; i++) w.vs(proto.updesc[i]);
  w.vu(proto.flat.length);
  for (const ins of proto.flat) {
    w.vs(opIds[ins.op]); w.vs(ins.a); w.vs(ins.b); w.vs(ins.c); w.vs(ins.next);
  }
  w.vu(proto.consts.length);
  for (const c of proto.consts) {
    const salt = randInt(0, 255);
    if (c.type === 'str') {
      w.u8(3);
      w.vu(c.bytes.length);
      w.u8(salt);
      for (let i = 0; i < c.bytes.length; i++) {
        w.u8((c.bytes[i] + ck[(i + salt) & 31] + salt) & 255);
      }
    } else {
      w.u8(c.type === 'int' ? 1 : 2);
      w.u8(salt);
      const dv = new DataView(new ArrayBuffer(8));
      dv.setFloat64(0, c.value, true);
      const raw = new Uint8Array(dv.buffer);
      for (let i = 0; i < 8; i++) {
        w.u8((raw[i] + ck[(i + salt) & 31] + salt) & 255);
      }
    }
  }
  w.vu(proto.children.length);
  for (const child of proto.children) vmEncodeProto(w, child, opIds, ck);
}
function vmEncodeProgram(proto) {
  const ids = shuffle(Array.from({ length: 127 }, (_, i) => i + 1)).slice(0, VM_OP_NAMES.length);
  const opIds = {};
  VM_OP_NAMES.forEach((name, i) => { opIds[name] = ids[i]; });
  const ck = randBytes(32);
  const w = new VMWriter();
  vmEncodeProto(w, proto, opIds, ck);
  return { payload: Uint8Array.from(w.bytes), opIds, ck };
}

function vmHandlerTable(V, H) {
  const {
    r, top, K, kids, up, nxt, a, b, c, pack, un, mk, va, van, np, ENV, mty, ty, mf
  } = V;
  const { f, n, e, q, i, o, j, vn, salt, len, out, arr, v, s, ex, mant, sign, z, t, idx,
    pk, vnq, kk, vv, ii } = H;
  return {
    NIL: `${r}[${a}] = nil`,
    TRUE: `${r}[${a}] = true`,
    FALSE: `${r}[${a}] = false`,
    K: `${r}[${a}] = ${K}[${b}]`,
    MOVE: `${r}[${a}] = ${r}[${b}]`,
    GETUP: `${r}[${a}] = ${up}[${b}][1]`,
    SETUP: `${up}[${a}][1] = ${r}[${b}]`,
    GETG: `${r}[${a}] = ${ENV}[${K}[${b}]]`,
    SETG: `${ENV}[${K}[${a}]] = ${r}[${b}]`,
    GETTAB: `${r}[${a}] = ${r}[${b}][${r}[${c}]]`,
    SETTAB: `${r}[${a}][${r}[${b}]] = ${r}[${c}]`,
    NEWTAB: `${r}[${a}] = {}`,
    SETI: `${r}[${a}][${b}] = ${r}[${c}]`,
    GETBOX: `${r}[${a}] = ${r}[${b}][1]`,
    SETBOX: `${r}[${a}][1] = ${r}[${b}]`,
    NEWBOX: `${r}[${a}] = {${r}[${a}]}`,
    ADD: `${r}[${a}] = ${r}[${b}] + ${r}[${c}]`,
    SUB: `${r}[${a}] = ${r}[${b}] - ${r}[${c}]`,
    MUL: `${r}[${a}] = ${r}[${b}] * ${r}[${c}]`,
    DIV: `${r}[${a}] = ${r}[${b}] / ${r}[${c}]`,
    MOD: `${r}[${a}] = ${r}[${b}] % ${r}[${c}]`,
    POW: `${r}[${a}] = ${r}[${b}] ^ ${r}[${c}]`,
    CONCAT: `${r}[${a}] = ${r}[${b}] .. ${r}[${c}]`,
    UNM: `${r}[${a}] = -${r}[${b}]`,
    NOT: `${r}[${a}] = not ${r}[${b}]`,
    LEN: `${r}[${a}] = #${r}[${b}]`,
    EQ: `${r}[${a}] = ${r}[${b}] == ${r}[${c}]`,
    NE: `${r}[${a}] = ${r}[${b}] ~= ${r}[${c}]`,
    LT: `${r}[${a}] = ${r}[${b}] < ${r}[${c}]`,
    LE: `${r}[${a}] = ${r}[${b}] <= ${r}[${c}]`,
    GT: `${r}[${a}] = ${r}[${b}] > ${r}[${c}]`,
    GE: `${r}[${a}] = ${r}[${b}] >= ${r}[${c}]`,
    JMP: '',
    JMPF: `if not ${r}[${a}] then ${nxt} = ${b} end`,
    JMPT: `if ${r}[${a}] then ${nxt} = ${b} end`,
    CALL: `local ${f} = ${r}[${a}] local ${n} = ${b} local ${e} = ${c} if ${n} < 0 then ${n} = ${top} - ${a} - 1 end if ${e} == 0 then ${f}(${un}(${r}, ${a} + 1, ${a} + ${n})) elseif ${e} == 1 then ${r}[${a}] = ${f}(${un}(${r}, ${a} + 1, ${a} + ${n})) ${top} = ${a} + 1 else local ${q} = ${pack}(${f}(${un}(${r}, ${a} + 1, ${a} + ${n}))) if ${e} > 0 then for ${i} = 1, ${e} do ${r}[${a} + ${i} - 1] = ${q}[${i}] end ${top} = ${a} + ${e} else for ${i} = 1, ${q}.n do ${r}[${a} + ${i} - 1] = ${q}[${i}] end ${top} = ${a} + ${q}.n end end`,
    TAILCALL: `local ${f} = ${r}[${a}] local ${n} = ${b} if ${n} < 0 then ${n} = ${top} - ${a} - 1 end return ${f}(${un}(${r}, ${a} + 1, ${a} + ${n}))`,
    RETURN: `local ${n} = ${b} if ${n} < 0 then ${n} = ${top} - ${a} end if ${n} <= 0 then return end return ${un}(${r}, ${a}, ${a} + ${n} - 1)`,
    VARARG: `local ${n} = ${b} local ${vn} = ${van} - ${np} if ${vn} < 0 then ${vn} = 0 end if ${n} < 0 then for ${i} = 1, ${vn} do ${r}[${a} + ${i} - 1] = ${va}[${np} + ${i}] end ${top} = ${a} + ${vn} else for ${i} = 1, ${n} do ${r}[${a} + ${i} - 1] = ${va}[${np} + ${i}] end ${top} = ${a} + ${n} end`,
    CLOSURE: `${r}[${a}] = ${mk}(${kids}[${b}], ${r}, ${up})`,
    SELF: `local ${o} = ${r}[${b}] ${r}[${a} + 1] = ${o} ${r}[${a}] = ${o}[${K}[${c}]]`,
    SETLISTM: `local ${pk} = ${pack}(${un}(${r}, ${c}, ${top} - 1)) local ${vnq} = ${pk}.n ${pk}.n = nil if ${b} == 1 then for ${kk}, ${vv} in pairs(${r}[${a}]) do if not (${ty}(${kk}) == "number" and ${kk} >= 1 and ${kk} <= ${vnq} and ${kk} == ${mf}(${kk})) then ${pk}[${kk}] = ${vv} end end ${r}[${a}] = ${pk} else for ${ii} = 1, ${vnq} do ${r}[${a}][${b} + ${ii} - 1] = ${pk}[${ii}] end end`,
    FLTLOOP: `if ${mty} and (${mty}(${r}[${a}]) == "float" or ${mty}(${r}[${c}]) == "float") then ${r}[${a}] = ${r}[${a}] * 1.0 ${r}[${b}] = ${r}[${b}] * 1.0 ${r}[${c}] = ${r}[${c}] * 1.0 end`
  };
}

function vmGenDispatch(V, opIds, handlers) {
  const items = VM_OP_NAMES.map(name => ({ id: opIds[name], code: handlers[name] })).sort((x, y) => x.id - y.id);
  function rec(lo, hi) {
    if (lo > hi) return '';
    if (lo === hi) return `if ${V.op} == ${items[lo].id} then ${items[lo].code}\nend\n`;
    const mid = (lo + hi) >> 1;
    return `if ${V.op} <= ${items[mid].id} then\n${rec(lo, mid)}else\n${rec(mid + 1, hi)}end\n`;
  }
  return rec(0, items.length - 1);
}

function vmGenLuaProgram(program, ids) {
  const id = ids.id;
  const V = {
    code: id('code'), r: id('r'), top: id('top'), state: id('state'), nxt: id('nxt'),
    op: id('op'), a: id('a'), b: id('b'), c: id('c'), base: id('base'), K: id('K'),
    ENV: id('ENV'), up: id('up'), pack: id('pack'), un: id('un'), kids: id('kids'),
    mk: id('mk'), run: id('run'), main: id('main'), va: id('va'), van: id('van'),
    np: id('np'), p: id('p'), pr: id('pr'), pu: id('pu'), ups: id('ups'), ud: id('ud'),
    raw: id('raw'), pos: id('pos'), ck: id('ck'), rdb: id('rdb'), rvu: id('rvu'),
    rvs: id('rvs'), decstr: id('decstr'), decnum: id('decnum'), rproto: id('rproto'),
    flags: id('flags'), nu: id('nu'), nc: id('nc'), nk: id('nk'), nch: id('nch'),
    tag: id('tag'), codeK: id('K'), sel: id('sel'), mf: id('mf'), sc: id('sc'),
    tc: id('tc'), mty: id('mty'), ty: id('ty')
  };
  const H = {};
  for (const k of ['f', 'n', 'e', 'q', 'i', 'o', 'j', 'vn', 'salt', 'len', 'out', 'arr', 'v', 's',
    'ex', 'mant', 'sign', 'z', 't', 'idx', 'ups', 'd', 'm', 'mul', 'x', 'b0', 'b1', 'b2', 'b3',
    'b4', 'b5', 'b6', 'b7', 'j2', 'u', 'N', 'P', 'C', 'base2', 'exp', 'man', 'sg', 'tag',
    'pk', 'vnq', 'kk', 'vv', 'ii']) H[k] = id('h_' + k);
  const handlers = vmHandlerTable(V, H);
  const dispatch = vmGenDispatch(V, program.opIds, handlers);
  const ckTable = Array.from(program.ck).join(',');
  // rdb/rvu/rvs/decstr/decnum/rproto use local helper names
  const rdb = V.rdb, rvu = V.rvu, rvs = V.rvs, decstr = V.decstr, decnum = V.decnum, rproto = V.rproto;
  const raw = V.raw, pos = V.pos, ck = V.ck, sc = V.sc, sb = id('sb'), mf = V.mf, tc = V.tc;
  // decoder temporaries
  const dSalt = H.salt, dLen = H.len, dOut = H.out, dArr = H.arr, dV = H.v, dEx = H.ex;
  const dMant = H.mant, dSign = H.sign, dZ = H.z, dIdx = H.idx;
  const tByte = H.x, tMul = H.mul, tVal = H.v, tZ = H.z;
  const tFlags = id('h_flags'), tNp = id('h_np'), tNu = id('h_nu'), tNc = id('h_nc');
  const tNk = id('h_nk'), tNch = id('h_nch'), tTag = H.tag;
  const pV = id('lp_vararg'), pNp = id('lp_np');
  const pCode = id('lp_code'), pKids = id('lp_kids'), pK = id('lp_K'), pUd = id('lp_ud');
  const lines = [];
  lines.push(`local ${ck} = {${ckTable}}`);
  lines.push(`local ${pos} = 1`);
  lines.push(`local function ${rdb}() local ${tByte} = ${sb}(${raw}, ${pos}) ${pos} = ${pos} + 1 return ${tByte} end`);
  lines.push(`local function ${rvu}() local ${tVal}, ${tMul} = 0, 1 while true do local ${tByte} = ${rdb}() ${tVal} = ${tVal} + (${tByte} % 128) * ${tMul} if ${tByte} < 128 then break end ${tMul} = ${tMul} * 128 end return ${tVal} end`);
  lines.push(`local function ${rvs}() local ${tZ} = ${rvu}() if ${tZ} % 2 == 0 then return ${mf}(${tZ} / 2) else return -${mf}((${tZ} + 1) / 2) end end`);
  lines.push(`local function ${decstr}() local ${dLen} = ${rvu}() local ${dSalt} = ${rdb}() local ${dOut} = {} for ${dIdx} = 0, ${dLen} - 1 do ${dOut}[${dIdx} + 1] = ${sc}((${rdb}() - ${ck}[((${dIdx} + ${dSalt}) % 32) + 1] - ${dSalt}) % 256) end return ${tc}(${dOut}) end`);
  lines.push(`local function ${decnum}(${tTag}) local ${dSalt} = ${rdb}() local ${dArr} = {} for ${dIdx} = 0, 7 do ${dArr}[${dIdx}] = (${rdb}() - ${ck}[((${dIdx} + ${dSalt}) % 32) + 1] - ${dSalt}) % 256 end local ${dSign} = (${dArr}[7] >= 128) and -1 or 1 local ${dEx} = (${dArr}[7] % 128) * 16 + ${mf}(${dArr}[6] / 16) local ${dMant} = (${dArr}[6] % 16) * 281474976710656 + ${dArr}[5] * 1099511627776 + ${dArr}[4] * 4294967296 + ${dArr}[3] * 16777216 + ${dArr}[2] * 65536 + ${dArr}[1] * 256 + ${dArr}[0] local ${dV} if ${dEx} == 0 then if ${dMant} == 0 then ${dV} = ${dSign} * 0 else ${dV} = ${dSign} * ${dMant} * 2 ^ (-1074) end elseif ${dEx} == 2047 then if ${dMant} == 0 then ${dV} = ${dSign} * (1 / 0) else ${dV} = 0 / 0 end else ${dV} = ${dSign} * (1 + ${dMant} / 2 ^ 52) * 2 ^ (${dEx} - 1023) end if ${tTag} == 1 and ${id('mti')} then ${dV} = ${id('mti')}(${dV}) or ${dV} end return ${dV} end`);
  lines.push(`local function ${rproto}() local ${tFlags} = ${rdb}() local ${pV} = ${tFlags} % 2 == 1 local ${pNp} = ${rvu}() local ${tNu} = ${rvu}() local ${pUd} = {} for ${dIdx} = 1, ${tNu} * 2 do ${pUd}[${dIdx}] = ${rvs}() end local ${tNc} = ${rvu}() local ${pCode} = {} for ${dIdx} = 0, ${tNc} - 1 do local ${dZ} = ${dIdx} * 5 ${pCode}[${dZ} + 1] = ${rvs}() ${pCode}[${dZ} + 2] = ${rvs}() ${pCode}[${dZ} + 3] = ${rvs}() ${pCode}[${dZ} + 4] = ${rvs}() ${pCode}[${dZ} + 5] = ${rvs}() end local ${tNk} = ${rvu}() local ${pK} = {} for ${dIdx} = 1, ${tNk} do local ${tTag} = ${rdb}() if ${tTag} == 3 then ${pK}[${dIdx}] = ${decstr}() else ${pK}[${dIdx}] = ${decnum}(${tTag}) end end local ${tNch} = ${rvu}() local ${pKids} = {} for ${dIdx} = 1, ${tNch} do ${pKids}[${dIdx}] = ${rproto}() end return {${pCode}, ${pK}, ${pKids}, ${pUd}, ${pV}, ${pNp}} end`);
  lines.push(`local ${V.ENV} = (getfenv and getfenv(1)) or _ENV`);
  lines.push(`if ${V.ty}(${V.ENV}) ~= "table" then return end`);
  lines.push(`local function ${V.pack}(...) return {n = ${V.sel}('#', ...), ...} end`);
  lines.push(`local ${V.run}, ${V.mk}`);
  lines.push(`${V.mk} = function(${V.p}, ${V.pr}, ${V.pu}) local ${V.ud} = ${V.p}[4] local ${V.ups} = {} local ${H.u} = #${V.ud} local ${H.idx} = 1 while ${H.idx} <= ${H.u} do if ${V.ud}[${H.idx}] == 0 then ${V.ups}[#${V.ups} + 1] = ${V.pr}[${V.ud}[${H.idx} + 1]] else ${V.ups}[#${V.ups} + 1] = ${V.pu}[${V.ud}[${H.idx} + 1]] end ${H.idx} = ${H.idx} + 2 end return function(...) return ${V.run}(${V.p}, ${V.ups}, ...) end end`);
  lines.push(`${V.run} = function(${V.p}, ${V.up}, ...)`);
  lines.push(`local ${V.code} = ${V.p}[1] local ${V.K} = ${V.p}[2] local ${V.kids} = ${V.p}[3] local ${V.np} = ${V.p}[6]`);
  lines.push(`local ${V.r} = {} local ${V.top} = 0 local ${V.va}, ${V.van}`);
  lines.push(`if ${V.p}[5] then ${V.va} = ${V.pack}(...) ${V.van} = ${V.va}.n else if ${V.np} > 0 then ${V.va} = ${V.pack}(...) end ${V.van} = 0 end`);
  lines.push(`for ${H.i} = 1, ${V.np} do ${V.r}[${H.i} - 1] = ${V.va}[${H.i}] end`);
  lines.push(`local ${V.state} = 1`);
  lines.push(`while ${V.state} ~= 0 do`);
  lines.push(`local ${V.base} = (${V.state} - 1) * 5`);
  lines.push(`local ${V.op} = ${V.code}[${V.base} + 1] local ${V.a} = ${V.code}[${V.base} + 2] local ${V.b} = ${V.code}[${V.base} + 3] local ${V.c} = ${V.code}[${V.base} + 4] local ${V.nxt} = ${V.code}[${V.base} + 5]`);
  lines.push(dispatch);
  lines.push(`${V.state} = ${V.nxt}`);
  lines.push(`end`);
  lines.push(`end`);
  lines.push(`local ${V.main} = ${rproto}()`);
  lines.push(`${V.raw} = nil`);
  lines.push(`local ${id('fn')} = ${V.mk}(${V.main}, {}, {})`);
  lines.push(`return ${id('fn')}(...)`);
  return lines.join('\n') + '\n';
}

/* ===== Loader envelope + shared anti-tamper / decryption prelude ===== */
function vmMakeId() {
  const used = new Set(), names = {};
  return k => {
    if (names[k]) return names[k];
    let n;
    do { n = randIdent(); } while (used.has(n));
    used.add(n);
    return (names[k] = n);
  };
}
function vmEnvelope(plain) {
  const padLen = randInt(16, 63);
  const padded = new Uint8Array(padLen + plain.length);
  padded.set(randBytes(padLen), 0);
  padded.set(plain, padLen);
  const comp = lzssCompress(padded);
  const key = randBytes(32);
  const drop = randInt(48, 255);
  const cipher = rc4(key, comp, drop);
  const alphabet = shuffle(B64.split('')).join('');
  const b64 = b64encode(cipher, alphabet);
  const chunks = [];
  for (let i = 0; i < b64.length;) {
    const len = randInt(72, 132);
    chunks.push(b64.slice(i, i + len));
    i += len;
  }
  if (!chunks.length) chunks.push('');
  const entries = chunks.map((chunk, i) => [i + 1, chunk]);
  shuffle(entries);
  const keyP = randBytes(32);
  const keyQ = new Uint8Array(32);
  for (let i = 0; i < 32; i++) keyQ[i] = key[i] ^ keyP[i];
  const hComp = checksum32(comp), hPlain = checksum32(plain);
  const canA = randInt(100000, 999999), canB = randInt(100000, 999999);
  const decoyName = randIdent(), decoyFlag = randIdent();
  const decoySrc = 'local ' + decoyName + ' = "' +
    randBytes(6).reduce((s, b) => s + b.toString(16).padStart(2, '0'), '') +
    '" local ' + decoyFlag + ' = false return ' + decoyFlag;
  return {
    padLen, plainLen: plain.length, compLen: comp.length, drop, alphabet,
    entries, keyP, keyQ, hComp, hPlain, canA, canB, decoySrc, pickLoad: randInt(0, 1) === 1
  };
}

function vmEmitPrelude(cfg, id) {
  const L = [];
  const table = cfg.entries.map(([slot, chunk]) => '[' + slot + ']=' + luaStr(chunk)).join(',');
  L.push(`return (function(...)`);
  L.push(`local ${id('T')}={${table}}`);
  L.push(`local ${id('P')}={${Array.from(cfg.keyP).join(',')}}`);
  L.push(`local ${id('Q')}={${Array.from(cfg.keyQ).join(',')}}`);
  L.push(`local ${id('A')}=${luaStr(cfg.alphabet)}`);
  L.push(`local ${id('sc')}=string.char`);
  L.push(`local ${id('sb')}=string.byte`);
  L.push(`local ${id('ss')}=string.sub`);
  L.push(`local ${id('tc')}=table.concat`);
  L.push(`local ${id('mf')}=math.floor`);
  L.push(`local ${id('un')}=table.unpack or unpack`);
  L.push(`local ${id('pc')}=pcall`);
  L.push(`local ${id('ty')}=type`);
  L.push(`local ${id('dbg')}=debug`);
  L.push(`local ${id('ls')}=loadstring`);
  L.push(`local ${id('ld')}=load`);
  L.push(`local ${id('sel')}=select`);
  L.push(`local ${id('mti')}=math.tointeger`);
  L.push(`local ${id('mty')}=math.type`);
  L.push(`local function ${id('nat')}(f)
  if ${id('ty')}(f)~="function" then return false end
  if ${id('dbg')} then
    if ${id('dbg')}.info then
      local a,b=${id('pc')}(${id('dbg')}.info,f,"s")
      local c,d=${id('pc')}(${id('dbg')}.info,${id('ty')},"s")
      if a and c and ${id('ty')}(b)=="string" and ${id('ty')}(d)=="string" then return b==d end
    elseif ${id('dbg')}.getinfo then
      local a,b=${id('pc')}(${id('dbg')}.getinfo,f,"S")
      local c,d=${id('pc')}(${id('dbg')}.getinfo,${id('ty')},"S")
      if a and c and ${id('ty')}(b)=="table" and ${id('ty')}(d)=="table" then return b.what=="C" and d.what=="C" end
    end
  end
  return true
end`);
  L.push(`if not ${id('nat')}(${id('ty')}) then return end`);
  L.push(`if ${id('dbg')} and ${id('dbg')}.info and not ${id('nat')}(${id('dbg')}.info) then return end`);
  L.push(`if ${id('dbg')} and not ${id('dbg')}.info and ${id('dbg')}.getinfo and not ${id('nat')}(${id('dbg')}.getinfo) then return end`);
  L.push(`local ${id('sink')}=nil`);
  L.push(`if ${id('nat')}(${id('ls')}) then ${id('sink')}=${id('ls')} end`);
  L.push(`if ${id('ld')} and ${id('nat')}(${id('ld')}) then
  local a,b=${id('pc')}(${id('ld')},"return 1","=${randIdent()}")
  if a and ${id('ty')}(b)=="function" and (${id('sink')}==nil or ${cfg.pickLoad ? 'true' : 'false'}) then ${id('sink')}=${id('ld')} end
end`);
  L.push(`if ${id('sink')}==nil then return end`);
  L.push(`local function ${id('fail')}()
  ${id('pc')}(${id('sink')},${luaStr(cfg.decoySrc)},"=${randIdent()}")
  local ${id('z')}=0
  for ${id('i')}=1,${1000 + Math.floor(Math.random()*9000)} do ${id('z')}=(${id('z')}*31+${id('i')})%4294967296 end
  if ${id('z')}==-1 then return end
  error("${randIdent()}:" .. ${id('z')},0)
end`);
  L.push(`if ${id('ty')}(game)=="userdata" and ${id('ty')}(game.PlaceId)=="number" and game.PlaceId==0 then ${id('fail')}() end`);
  L.push(`if not (${id('nat')}(string.rep) and ${id('nat')}(table.insert) and ${id('nat')}(coroutine.wrap)) then ${id('fail')}() end`);
  L.push(`if not (${id('nat')}(${id('sc')}) and ${id('nat')}(${id('sb')}) and ${id('nat')}(${id('ss')}) and ${id('nat')}(${id('tc')}) and ${id('nat')}(${id('mf')}) and ${id('nat')}(${id('un')}) and ${id('nat')}(${id('pc')}) and ${id('nat')}(${id('sel')})) then return end`);
  L.push(`if ${id('mti')}~=nil and not ${id('nat')}(${id('mti')}) then return end`);
  L.push(`if ${id('mty')}~=nil and not ${id('nat')}(${id('mty')}) then return end`);
  L.push(`local ${id('p1')},${id('p2')}=${id('un')}({1,2},1,2)`);
  L.push(`if ${id('p1')}~=1 or ${id('p2')}~=2 then return end`);
  L.push(`if ${id('sel')}('#',1,nil,3)~=3 then return end`);
  L.push(`if ${id('ss')}('abc',2,2)~='b' or ${id('sb')}('A')~=65 or ${id('sc')}(65)~='A' then return end`);
  L.push(`if ${id('tc')}({'a','b'})~='ab' or ${id('mf')}(1.5)~=1 then return end`);
  L.push(`if ${id('mti')}~=nil and ${id('mti')}(3.0)~=3 then return end`);
  L.push(`if ${id('mty')}~=nil and (${id('mty')}(1)~='integer' or ${id('mty')}(1.0)~='float') then return end`);
  L.push(`local ${id('ok')},${id('fn')}=${id('pc')}(${id('sink')},"return ${cfg.canA}+${cfg.canB}","=${randIdent()}")`);
  L.push(`if not ${id('ok')} or ${id('ty')}(${id('fn')})~="function" then return end`);
  L.push(`local ${id('ok2')},${id('probe')}=${id('pc')}(${id('fn')})`);
  L.push(`if not ${id('ok2')} or ${id('probe')}~=${cfg.canA + cfg.canB} then return end`);
  L.push(`${id('pc')}(${id('sink')},${luaStr(cfg.decoySrc)},"=${randIdent()}")`);
  L.push(`local ${id('M')}={}`);
  L.push(`for ${id('i')}=1,64 do ${id('M')}[${id('ss')}(${id('A')},${id('i')},${id('i')})]=${id('i')}-1 end`);
  L.push(`local ${id('B')}={}`);
  L.push(`for ${id('i')}=1,#${id('T')} do ${id('B')}[${id('i')}]=${id('T')}[${id('i')}] end`);
  L.push(`local ${id('S')}=${id('tc')}(${id('B')})`);
  L.push(`local ${id('D')}={}`);
  L.push(`local ${id('acc')},${id('bits')}=0,0`);
  L.push(`for ${id('i')}=1,#${id('S')} do
  local ${id('ch')}=${id('ss')}(${id('S')},${id('i')},${id('i')})
  local ${id('val')}=${id('M')}[${id('ch')}]
  if ${id('val')} then
    ${id('acc')}=${id('acc')}*64+${id('val')}
    ${id('bits')}=${id('bits')}+6
    if ${id('bits')}>=8 then
      ${id('bits')}=${id('bits')}-8
      local ${id('pw')}=2^${id('bits')}
      ${id('D')}[#${id('D')}+1]=${id('mf')}(${id('acc')}/${id('pw')})%256
      ${id('acc')}=${id('acc')}%${id('pw')}
    end
  end
end`);
  L.push(`local ${id('NX')}={}
for ${id('x')}=0,15 do
  local ${id('row')}={}
  for ${id('y')}=0,15 do
    local ${id('r')},${id('m')},${id('u')},${id('w')}=0,1,${id('x')},${id('y')}
    while ${id('u')}>0 or ${id('w')}>0 do
      local ${id('xa')},${id('ya')}=${id('u')}%2,${id('w')}%2
      if ${id('xa')}~=${id('ya')} then ${id('r')}=${id('r')}+${id('m')} end
      ${id('u')}=(${id('u')}-${id('xa')})/2
      ${id('w')}=(${id('w')}-${id('ya')})/2
      ${id('m')}=${id('m')}*2
    end
    ${id('row')}[${id('y')}]=${id('r')}
  end
  ${id('NX')}[${id('x')}]=${id('row')}
end
local function ${id('X8')}(a,b)
  return ${id('NX')}[${id('mf')}(a/16)][${id('mf')}(b/16)]*16+${id('NX')}[a%16][b%16]
end
local ${id('K')}={}
for ${id('i')}=1,#${id('P')} do ${id('K')}[${id('i')}]=${id('X8')}(${id('P')}[${id('i')}],${id('Q')}[${id('i')}]) end`);
  L.push(`local ${id('RS')}={}
for ${id('i')}=0,255 do ${id('RS')}[${id('i')}]=${id('i')} end
local ${id('j')}=0
for ${id('i')}=0,255 do
  ${id('j')}=(${id('j')}+${id('RS')}[${id('i')}]+${id('K')}[${id('i')}%#${id('K')}+1])%256
  ${id('RS')}[${id('i')}],${id('RS')}[${id('j')}]=${id('RS')}[${id('j')}],${id('RS')}[${id('i')}]
end
local ${id('si')},${id('sj')}=0,0
for ${id('i')}=1,${cfg.drop} do
  ${id('si')}=(${id('si')}+1)%256
  ${id('sj')}=(${id('sj')}+${id('RS')}[${id('si')}])%256
  ${id('RS')}[${id('si')}],${id('RS')}[${id('sj')}]=${id('RS')}[${id('sj')}],${id('RS')}[${id('si')}]
end
local ${id('CO')}={}
for ${id('i')}=1,#${id('D')} do
  ${id('si')}=(${id('si')}+1)%256
  ${id('sj')}=(${id('sj')}+${id('RS')}[${id('si')}])%256
  local ${id('t')}=${id('RS')}[${id('si')}]
  ${id('RS')}[${id('si')}]=${id('RS')}[${id('sj')}]
  ${id('RS')}[${id('sj')}]=${id('t')}
  ${id('CO')}[${id('i')}]=${id('X8')}(${id('D')}[${id('i')}],${id('RS')}[(${id('t')}+${id('RS')}[${id('si')}])%256])
end
local ${id('parts')}={}
for ${id('i')}=1,#${id('CO')},256 do
  local ${id('e')}=${id('i')}+255
  if ${id('e')}>#${id('CO')} then ${id('e')}=#${id('CO')} end
  ${id('parts')}[#${id('parts')}+1]=${id('sc')}(${id('un')}(${id('CO')},${id('i')},${id('e')}))
end
local ${id('comp')}=${id('tc')}(${id('parts')})
if #${id('comp')}~=${cfg.compLen} then return end
local ${id('hc')}=0
for ${id('i')}=1,#${id('comp')} do ${id('hc')}=(${id('hc')}*31+${id('sb')}(${id('comp')},${id('i')}))%4294967296 end
if ${id('hc')}~=${cfg.hComp} then return end`);
  L.push(`local ${id('out')}={}
local ${id('pos')}=1
local ${id('n')}=#${id('comp')}
while ${id('pos')}<=${id('n')} do
  local ${id('flags')}=${id('sb')}(${id('comp')},${id('pos')})
  ${id('pos')}=${id('pos')}+1
  local ${id('bit')}=1
  while ${id('bit')}<=128 and ${id('pos')}<=${id('n')} do
    if ${id('flags')}%(${id('bit')}*2)>=${id('bit')} then
      local ${id('b1')}=${id('sb')}(${id('comp')},${id('pos')})
      local ${id('b2')}=${id('sb')}(${id('comp')},${id('pos')}+1)
      ${id('pos')}=${id('pos')}+2
      local ${id('off')}=${id('b1')}+(${id('b2')}%16)*256
      local ${id('len')}=${id('mf')}(${id('b2')}/16)+3
      if ${id('off')}<=0 or ${id('off')}>#${id('out')} then return end
      for ${id('q')}=1,${id('len')} do ${id('out')}[#${id('out')}+1]=${id('out')}[#${id('out')}-${id('off')}+1] end
    else
      ${id('out')}[#${id('out')}+1]=${id('ss')}(${id('comp')},${id('pos')},${id('pos')})
      ${id('pos')}=${id('pos')}+1
    end
    ${id('bit')}=${id('bit')}*2
  end
end
local ${id('raw')}=${id('tc')}(${id('out')})
if #${id('raw')}~=${cfg.padLen + cfg.plainLen} then return end
${id('raw')}=${id('ss')}(${id('raw')},${cfg.padLen + 1})
local ${id('hp')}=0
for ${id('i')}=1,#${id('raw')} do ${id('hp')}=(${id('hp')}*31+${id('sb')}(${id('raw')},${id('i')}))%4294967296 end
if ${id('hp')}~=${cfg.hPlain} then return end`);
  return L.join('\n') + '\n';
}

function wmLine(watermark) {
  const parts = [];
  for (let i = 0; i < watermark.length; i += 4) parts.push(luaStr(watermark.slice(i, i + 4)));
  return 'local ' + randIdent() + ' = ' + (parts.join(' .. ') || '""') + '\n';
}
function buildSourceLoader(code, watermark) {
  const plain = enc.encode(wmLine(watermark) + code);
  const cfg = vmEnvelope(plain);
  const id = vmMakeId();
  let out = vmEmitPrelude(cfg, id);
  out += `local ${id('ok')},${id('fn')}=${id('pc')}(${id('sink')},${id('raw')},"=${randIdent()}")
${id('raw')}=nil
if not ${id('ok')} or ${id('ty')}(${id('fn')})~="function" then return end
return ${id('fn')}(...)
end)(...)
`;
  return out;
}

function buildVMLoader(proto) {
  const program = vmEncodeProgram(proto);
  const cfg = vmEnvelope(program.payload);
  const id = vmMakeId();
  let out = vmEmitPrelude(cfg, id);
  out += vmGenLuaProgram(program, { id });
  out += `end)(...)\n`;
  return out;
}

/* old protectedLoader body preserved as fallback; VM path compiles first */
function protectedLoader(code, watermark) {
  const source = wmLine(watermark) + code;
  let proto = null;
  try {
    proto = vmCompileSource(source);
  } catch (e) {
    if (!(e instanceof VMUnsupported) && typeof process !== 'undefined' && process.env && process.env.SLIME_VM_DEBUG) {
      console.error('[slime] VM compile error, falling back:', e);
    }
    proto = null;
  }
  if (proto) {
    try {
      return buildVMLoader(proto);
    } catch (e) {
      if (typeof process !== 'undefined' && process.env && process.env.SLIME_VM_DEBUG) {
        console.error('[slime] VM loader generation error, falling back:', e);
      }
    }
  }
  return buildSourceLoader(code, watermark);
}
export { protectedLoader };
const blockedLua = () =>
  'warn("Slime Protect: this script is unavailable. The owner account is banned or expired.")\n';

function genKey() {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // no I, L, O, 0, 1
  const bytes = new Uint8Array(64);
  let out = '';
  while (out.length < 12) {
    crypto.getRandomValues(bytes);
    for (const b of bytes) {
      if (b < 248 && out.length < 12) out += chars[b % 31];
    }
  }
  return 'SLIME-' + out.slice(0, 4) + '-' + out.slice(4, 8) + '-' + out.slice(8, 12);
}
const normalizeKey = k => String(k || '').trim().toUpperCase().replace(/\s+/g, '');
async function storeKey(env, projectId, project, duration, source) {
  const key = genKey();
  const now = Date.now();
  const hash = await sha256hex(key);
  const rec = {
    projectId, owner: project.owner || 'admin', created: now,
    expiresAt: DUR_MS[duration] === null ? null : now + DUR_MS[duration],
    duration, revoked: false, hwid: null, source, last4: key.slice(-4),
    watermark: (await sha256hex(hash + '.' + projectId)).slice(0, 12),
    verifyCount: 0, lastVerifyAt: null, lastIpMasked: null, hwidMismatchCount: 0
  };
  await env.SCRIPTS.put('k:' + hash, JSON.stringify(rec));
  return { key, rec };
}
const watermarkOf = async (hash, rec) => rec.watermark ||
  (await sha256hex(hash + '.' + rec.projectId)).slice(0, 12);
const keyStatusOf = rec => rec.revoked ? 'revoked'
  : (rec.expiresAt !== null && rec.expiresAt <= Date.now()) ? 'expired' : 'active';
async function findKey(env, key) {
  const hash = await sha256hex(normalizeKey(key));
  const rec = JSON.parse(await env.SCRIPTS.get('k:' + hash) || 'null');
  return rec ? { hash, rec } : null;
}

/* Signed checkpoint cookies for the monetization flow (anti-bypass):
   sp_start is set when the user taps Get Key and is bound to their
   IP + browser fingerprint. /key/<slug>/done (the Linkvertise /
   LootLabs destination) only accepts it from the same fingerprint
   after the project's checkpointWait, consumes the start nonce
   server-side, and swaps it for a completion cookie backed by a
   single-use server record (cp:<nonce>, 15-minute validity). */
const cookieAttrs = maxAge => '; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=' + maxAge;
async function signedCookie(name, kind, slugLower, secret, maxAge, fp, nonceIn) {
  const ts = String(Date.now());
  const nonce = nonceIn || crypto.randomUUID().replaceAll('-', '').slice(0, 16);
  const sig = await sign(kind + '.' + slugLower + '.' + ts + '.' + nonce + '.' + fp, secret);
  return name + '=' + slugLower + '.' + ts + '.' + nonce + '.' + fp + '.' + sig + cookieAttrs(maxAge);
}
async function readSignedCookie(req, name, kind, secret) {
  const m = new RegExp('(?:^|;\\s*)' + name + '=([a-z0-9-]{3,40})\\.(\\d+)\\.([a-f0-9]{16})\\.([a-f0-9]{32})\\.([a-f0-9]{64})')
    .exec(req.headers.get('cookie') || '');
  if (!m) return null;
  if (m[5] !== await sign(kind + '.' + m[1] + '.' + m[2] + '.' + m[3] + '.' + m[4], secret)) return null;
  return { slug: m[1], ts: Number(m[2]), nonce: m[3], fp: m[4] };
}
async function completion(env, req, slugLower, secret) {
  const c = await readSignedCookie(req, 'sp_done', 'done', secret);
  if (!c || c.slug !== slugLower || Date.now() - c.ts > 15 * 60e3) return null;
  if (c.fp !== await fingerprint(req)) return null;
  const rec = JSON.parse(await env.SCRIPTS.get('cp:' + c.nonce) || 'null');
  if (!rec || rec.used || rec.slug !== slugLower || rec.fp !== c.fp || rec.expires <= Date.now()) return null;
  if (await env.SCRIPTS.get('c:' + c.nonce)) return null; // legacy used-marker
  return c;
}

/* Strong anti-bypass key sessions (ksess:<id>). A session is created at
   Get Key (start), bound to IP + browser, and only becomes "completed"
   when the PROVIDER confirms server-side: LootLabs postback, or the
   Linkvertise anti-bypass hash check. Landing on /done alone (what a
   link bypasser extracts) grants nothing. Create/renew consumes it. */
const SESSION_TTL = 2 * 3600e3;
async function createKeySession(env, req, found, slugLower, provider) {
  // Opportunistic cleanup of expired sessions.
  try {
    const { keys } = await env.SCRIPTS.list({ prefix: 'ksess:' });
    for (const k of keys.slice(0, 200)) {
      const rec = JSON.parse(await env.SCRIPTS.get(k.name) || 'null');
      if (!rec || rec.expires <= Date.now()) await env.SCRIPTS.delete(k.name);
    }
  } catch (e) { /* cleanup is best-effort */ }
  const id = crypto.randomUUID().replaceAll('-', '');
  const rec = {
    projectId: found.id, slug: slugLower, provider,
    ipHash: await ipHashOf(clientIp(req)), uaHash: await uaHashOf(req),
    created: Date.now(), expires: Date.now() + SESSION_TTL,
    completedAt: null, uniqueId: null, consumed: false,
    loopsDone: 0, loopsNeeded: settingsOf(found.p).keyLoops
  };
  await env.SCRIPTS.put('ksess:' + id, JSON.stringify(rec));
  return { id, rec };
}
const getKeySession = async (env, id) =>
  /^[a-f0-9]{32}$/.test(String(id || ''))
    ? JSON.parse(await env.SCRIPTS.get('ksess:' + id) || 'null') : null;
const putKeySession = (env, id, rec) =>
  env.SCRIPTS.put('ksess:' + id, JSON.stringify(rec));
async function sessionCookie(id, secret) {
  const sig = await sign('session.' + id, secret);
  return 'sp_session=' + id + '.' + sig + cookieAttrs(7200);
}
async function readSessionCookie(req, secret) {
  const m = /(?:^|;\s*)sp_session=([a-f0-9]{32})\.([a-f0-9]{64})/
    .exec(req.headers.get('cookie') || '');
  if (!m) return null;
  if (m[2] !== await sign('session.' + m[1], secret)) return null;
  return m[1];
}
// 'ok' | 'mismatch' | 'expired' | 'missing' for a session vs this request.
async function sessionBind(env, req, id, slugLower) {
  const rec = await getKeySession(env, id);
  if (!rec || rec.slug !== slugLower) return { state: 'missing', rec: null };
  if (rec.expires <= Date.now()) return { state: 'expired', rec };
  if (rec.ipHash !== await ipHashOf(clientIp(req)) ||
      rec.uaHash !== await uaHashOf(req)) return { state: 'mismatch', rec };
  return { state: 'ok', rec };
}
function appendQuery(url, params) {
  // Append without re-serializing: loot-link URLs like /s?AWgnTfyV
  // must keep their exact query (URL parsing turns it into ?AWgnTfyV=).
  const sep = url.includes('?') ? (url.endsWith('?') || url.endsWith('&') ? '' : '&') : '?';
  return url + sep + Object.entries(params)
    .map(([k, v]) => k + '=' + encodeURIComponent(v)).join('&');
}


/* In-game key UI returned by /raw/<slug> when the key system is on.
   The real script is only sent by /api/key/verify after a valid key. */
function luaKeyUI(project, slug, origin) {
  const title = (project.name || 'Script') + ' — Slime Protect';
  return `-- Slime Protect key system
local HttpService = game:GetService("HttpService")
local Players = game:GetService("Players")
local UserInputService = game:GetService("UserInputService")
local TweenService = game:GetService("TweenService")
local player = Players.LocalPlayer

local SLUG = ${luaStr(slug)}
local ORIGIN = ${luaStr(origin)}
local KEY_PAGE = ORIGIN .. "/key/" .. SLUG
local SAVE_FILE = "SlimeProtect_" .. SLUG .. ".key"
local gui = nil

-- Stable device ID only (never a random/session id — that would
-- lock the user out on the next execute). Keys lock to 1 device.
local function cleanId(v)
    if v == nil then return "" end
    local t = string.gsub(tostring(v), "^%s+", "")
    t = string.gsub(t, "%s+$", "")
    if #t >= 6 then return t end
    return ""
end
local function getHwid()
    local ok, v = pcall(function() return gethwid() end)
    if ok and cleanId(v) ~= "" then return cleanId(v) end
    ok, v = pcall(function() return get_hwid() end)
    if ok and cleanId(v) ~= "" then return cleanId(v) end
    ok, v = pcall(function() return game:GetService("RbxAnalyticsService"):GetClientId() end)
    if ok and cleanId(v) ~= "" then return cleanId(v) end
    return ""
end

-- game:HttpGet FIRST: its user-agent is the one servers expect.
-- Executor request() sends a different UA and is only a fallback.
local function httpGet(url)
    local ok, res = pcall(function() return game:HttpGet(url) end)
    if ok and type(res) == "string" and res ~= "" then return res end
    local reqFn = nil
    pcall(function() reqFn = request or http_request or (syn and syn.request) or (fluxus and fluxus.request) end)
    if reqFn then
        local ok2, r = pcall(reqFn, { Url = url, Method = "GET" })
        if ok2 and r and type(r.Body) == "string" then
            local code = tonumber(r.StatusCode or r.Status or 200) or 200
            if code >= 200 and code < 300 then return r.Body end
            return nil, "Key server error (HTTP " .. tostring(code) .. "). Try again."
        end
    end
    return nil, "Could not reach the key server. Check your connection and try again."
end

-- Plain-text protocol: "OK\\n<loader>" or "ERR\\n<message>".
-- No JSON parsing, so executor quirks cannot break verification.
local function verifyKey(key)
    local url = ORIGIN .. "/api/key/verify?slug=" .. HttpService:UrlEncode(SLUG)
        .. "&key=" .. HttpService:UrlEncode(key)
        .. "&hwid=" .. HttpService:UrlEncode(getHwid())
        .. "&player=" .. HttpService:UrlEncode(player and player.Name or "")
        .. "&uid=" .. tostring(player and player.UserId or 0)
        .. "&fmt=text"
    local res, err = httpGet(url)
    if not res then return nil, err end
    if string.sub(res, 1, 3) == "OK\\n" then return string.sub(res, 4) end
    if string.sub(res, 1, 4) == "ERR\\n" then return nil, string.sub(res, 5) end
    local preview = string.gsub(string.sub(res, 1, 60), "[^%w %p]", "?")
    return nil, "Bad reply from server (starts with: " .. preview .. "). Try again."
end

local function runScript(payload, key)
    if not loadstring then return false, "loadstring is not available in this executor." end
    local fn, err = loadstring(payload or "")
    if not fn then return false, "Script failed to load: " .. tostring(err) end
    pcall(function() writefile(SAVE_FILE, key) end)
    if gui then gui:Destroy() end
    fn()
    return true
end

-- Try the saved key first; only show the UI if it does not work.
local savedKey = ""
pcall(function()
    if isfile and isfile(SAVE_FILE) then savedKey = readfile(SAVE_FILE) end
end)
savedKey = string.gsub(savedKey or "", "%s", "")
local startStatus = "Paste your key, or tap Get Key."
if savedKey ~= "" then
    local payload, err = verifyKey(savedKey)
    if payload then
        local ok, runErr = runScript(payload, savedKey)
        if ok then return end
        startStatus = runErr
    else
        startStatus = err or startStatus
    end
end

local GREEN = Color3.fromRGB(52, 255, 190)
local DARK = Color3.fromRGB(9, 13, 20)
local CARD = Color3.fromRGB(22, 32, 47)
local WHITE = Color3.fromRGB(250, 250, 250)
local MUTED = Color3.fromRGB(163, 163, 163)

gui = Instance.new("ScreenGui")
gui.Name = "SlimeProtect"
gui.ResetOnSpawn = false
local parented = pcall(function() gui.Parent = game:GetService("CoreGui") end)
if not parented then gui.Parent = player:WaitForChild("PlayerGui") end

local function make(className, props, parent)
    local obj = Instance.new(className)
    for k, v in pairs(props) do obj[k] = v end
    obj.Parent = parent
    return obj
end
local function corner(parent, radius)
    make("UICorner", { CornerRadius = UDim.new(0, radius) }, parent)
end
local function stroke(parent, color)
    make("UIStroke", { Color = color, Thickness = 1 }, parent)
end

local frame = make("Frame", {
    Size = UDim2.new(0, 340, 0, 334),
    AnchorPoint = Vector2.new(0.5, 0.5),
    Position = UDim2.new(0.5, 0, 0.5, 0),
    BackgroundColor3 = DARK,
    BorderSizePixel = 0
}, gui)
corner(frame, 20)
local frameStroke = make("UIStroke", { Color = Color3.fromRGB(52, 255, 190), Thickness = 1.5, Transparency = 1 }, frame)
local baseScale = 1
pcall(function()
    local cam = workspace.CurrentCamera
    if cam and cam.ViewportSize.X < 380 then baseScale = cam.ViewportSize.X / 380 end
end)
local frameScale = make("UIScale", { Scale = baseScale * 0.88 }, frame)
frame.BackgroundTransparency = 1
frame.Position = UDim2.new(0.5, 0, 0.54, 0)
local function tween(obj, time, props, style)
    TweenService:Create(obj, TweenInfo.new(time, style or Enum.EasingStyle.Quint, Enum.EasingDirection.Out), props):Play()
end
tween(frame, 0.4, { BackgroundTransparency = 0, Position = UDim2.new(0.5, 0, 0.5, 0) })
tween(frameStroke, 0.4, { Transparency = 0.35 })
tween(frameScale, 0.5, { Scale = baseScale }, Enum.EasingStyle.Back)

local titleBar = make("Frame", {
    Size = UDim2.new(1, 0, 0, 50),
    BackgroundTransparency = 1
}, frame)
make("TextLabel", {
    Size = UDim2.new(1, -64, 1, 0),
    Position = UDim2.new(0, 18, 0, 0),
    BackgroundTransparency = 1,
    Text = ${luaStr(title)},
    TextColor3 = WHITE,
    Font = Enum.Font.GothamBold,
    TextSize = 16,
    TextXAlignment = Enum.TextXAlignment.Left,
    TextTruncate = Enum.TextTruncate.AtEnd
}, titleBar)
local closeBtn = make("TextButton", {
    Size = UDim2.new(0, 34, 0, 34),
    Position = UDim2.new(1, -46, 0, 8),
    BackgroundColor3 = CARD,
    Text = "X",
    TextColor3 = MUTED,
    Font = Enum.Font.GothamBold,
    TextSize = 14,
    AutoButtonColor = true
}, titleBar)
corner(closeBtn, 10)
closeBtn.MouseButton1Click:Connect(function() gui:Destroy() end)

make("TextLabel", {
    Size = UDim2.new(1, -36, 0, 20),
    Position = UDim2.new(0, 18, 0, 52),
    BackgroundTransparency = 1,
    Text = "This script needs a key. Keys last ${DUR_LABEL[settingsOf(project).keyDuration]}.",
    TextColor3 = MUTED,
    Font = Enum.Font.Gotham,
    TextSize = 13,
    TextXAlignment = Enum.TextXAlignment.Left,
    TextTruncate = Enum.TextTruncate.AtEnd
}, frame)

local keyBox = make("TextBox", {
    Size = UDim2.new(1, -36, 0, 46),
    Position = UDim2.new(0, 18, 0, 82),
    BackgroundColor3 = CARD,
    Text = savedKey,
    PlaceholderText = "SLIME-XXXX-XXXX-XXXX",
    PlaceholderColor3 = Color3.fromRGB(100, 100, 100),
    TextColor3 = WHITE,
    Font = Enum.Font.Code,
    TextSize = 15,
    ClearTextOnFocus = false
}, frame)
corner(keyBox, 11)
stroke(keyBox, Color3.fromRGB(46, 46, 46))

local verifyBtn = make("TextButton", {
    Size = UDim2.new(0.5, -23, 0, 46),
    Position = UDim2.new(0, 18, 0, 140),
    BackgroundColor3 = GREEN,
    Text = "Verify Key",
    TextColor3 = Color3.fromRGB(4, 21, 10),
    Font = Enum.Font.GothamBold,
    TextSize = 15,
    AutoButtonColor = true
}, frame)
corner(verifyBtn, 11)

local getKeyBtn = make("TextButton", {
    Size = UDim2.new(0.5, -23, 0, 46),
    Position = UDim2.new(0.5, 5, 0, 140),
    BackgroundColor3 = CARD,
    Text = "Get Key",
    TextColor3 = WHITE,
    Font = Enum.Font.GothamBold,
    TextSize = 15,
    AutoButtonColor = true
}, frame)
corner(getKeyBtn, 11)
stroke(getKeyBtn, Color3.fromRGB(46, 46, 46))

local urlBox = make("TextBox", {
    Size = UDim2.new(1, -36, 0, 40),
    Position = UDim2.new(0, 18, 0, 198),
    BackgroundColor3 = CARD,
    Text = KEY_PAGE,
    TextEditable = false,
    TextColor3 = GREEN,
    Font = Enum.Font.Code,
    TextSize = 12,
    TextTruncate = Enum.TextTruncate.AtEnd,
    Visible = false
}, frame)
corner(urlBox, 10)
stroke(urlBox, Color3.fromRGB(46, 46, 46))

local status = make("TextLabel", {
    Size = UDim2.new(1, -36, 0, 72),
    Position = UDim2.new(0, 18, 0, 250),
    BackgroundTransparency = 1,
    Text = startStatus,
    TextColor3 = MUTED,
    Font = Enum.Font.Gotham,
    TextSize = 13,
    TextWrapped = true,
    TextXAlignment = Enum.TextXAlignment.Left,
    TextYAlignment = Enum.TextYAlignment.Top
}, frame)

local function setStatus(text, good)
    status.Text = text
    status.TextColor3 = good and GREEN or MUTED
end

getKeyBtn.MouseButton1Click:Connect(function()
    urlBox.Visible = true
    local copied = pcall(function() setclipboard(KEY_PAGE) end)
    if copied then
        setStatus("Key link copied - paste it in your browser, complete the task, then create your key.", true)
    else
        setStatus("Open this link in your browser, complete the task, then create your key.", false)
    end
end)

verifyBtn.MouseButton1Click:Connect(function()
    local key = string.gsub(keyBox.Text or "", "%s", "")
    if key == "" then
        setStatus("Paste your key first, or tap Get Key.", false)
        return
    end
    setStatus("Checking key...", false)
    local payload, err = verifyKey(key)
    if payload then
        setStatus("Key accepted. Loading script...", true)
        local ok, runErr = runScript(payload, key)
        if not ok then setStatus(runErr, false) end
    else
        setStatus(err or "Invalid key.", false)
    end
end)

-- Drag by the title bar (mouse + touch).
local dragging, dragStart, frameStart = false, nil, nil
titleBar.InputBegan:Connect(function(input)
    if input.UserInputType == Enum.UserInputType.MouseButton1
        or input.UserInputType == Enum.UserInputType.Touch then
        dragging = true
        dragStart = input.Position
        frameStart = frame.Position
        input.Changed:Connect(function()
            if input.UserInputState == Enum.UserInputState.End then dragging = false end
        end)
    end
end)
UserInputService.InputChanged:Connect(function(input)
    if dragging and (input.UserInputType == Enum.UserInputType.MouseMovement
        or input.UserInputType == Enum.UserInputType.Touch) then
        local d = input.Position - dragStart
        frame.Position = UDim2.new(frameStart.X.Scale, frameStart.X.Offset + d.X,
            frameStart.Y.Scale, frameStart.Y.Offset + d.Y)
    end
end)
`;
}


/* In-game Hub UI (v2): animated card list of the Hub's available
   scripts; tapping one fetches its normal /raw/<slug> and runs it,
   so the key system / High Protection of that script still apply.
   Contains only script names + raw URLs — never source or keys.
   All interpolated strings go through luaStr (escaped). */
function luaHubUI(hub, scripts, origin) {
  const entries = scripts.map(sc =>
    '    { Name = ' + luaStr(sc.name) + ', Url = ' +
    luaStr(origin + '/raw/' + sc.slug) + ', Key = ' +
    (sc.keySystem ? 'true' : 'false') + ' }').join(',\n');
  return `-- Slime Protect Hub v2 (animated UI)
local Players = game:GetService("Players")
local UserInputService = game:GetService("UserInputService")
local TweenService = game:GetService("TweenService")
local player = Players.LocalPlayer
local HUB_NAME = ${luaStr(hub.name || 'Hub')}
local SCRIPTS = {
${entries}
}

-- game:HttpGet FIRST: its user-agent is the one servers expect.
-- Executor request() sends a different UA and is only a fallback.
local function httpGet(url)
    local ok, res = pcall(function() return game:HttpGet(url) end)
    if ok and type(res) == "string" and res ~= "" then return res end
    local reqFn = nil
    pcall(function() reqFn = request or http_request or (syn and syn.request) or (fluxus and fluxus.request) end)
    if reqFn then
        local ok2, r = pcall(reqFn, { Url = url, Method = "GET" })
        if ok2 and r and type(r.Body) == "string" then
            local code = tonumber(r.StatusCode or r.Status or 200) or 200
            if code >= 200 and code < 300 then return r.Body end
            return nil, "Server error (HTTP " .. tostring(code) .. "). Try again."
        end
    end
    return nil, "Could not reach the server. Check your connection and try again."
end

local MINT = Color3.fromRGB(52, 255, 190)
local CYAN = Color3.fromRGB(56, 189, 248)
local DARK = Color3.fromRGB(9, 13, 20)
local HEADER = Color3.fromRGB(17, 24, 39)
local CARD = Color3.fromRGB(17, 24, 39)
local CARD_HOVER = Color3.fromRGB(24, 48, 52)
local WHITE = Color3.fromRGB(248, 250, 252)
local MUTED = Color3.fromRGB(148, 163, 184)
local DIM = Color3.fromRGB(100, 116, 139)

pcall(function()
    local old = game:GetService("CoreGui"):FindFirstChild("SlimeProtectHub")
    if old then old:Destroy() end
end)
local gui = Instance.new("ScreenGui")
gui.Name = "SlimeProtectHub"
gui.ResetOnSpawn = false
local parented = pcall(function() gui.Parent = game:GetService("CoreGui") end)
if not parented then gui.Parent = player:WaitForChild("PlayerGui") end

local function make(className, props, parent)
    local obj = Instance.new(className)
    for k, v in pairs(props) do obj[k] = v end
    obj.Parent = parent
    return obj
end
local function corner(parent, radius)
    make("UICorner", { CornerRadius = UDim.new(0, radius) }, parent)
end
local function addStroke(parent, color, thickness, transparency)
    return make("UIStroke", { Color = color, Thickness = thickness or 1.5,
        Transparency = transparency or 0 }, parent)
end
local function tween(obj, time, props, style, dir)
    local tw = TweenService:Create(obj,
        TweenInfo.new(time, style or Enum.EasingStyle.Quint, dir or Enum.EasingDirection.Out), props)
    tw:Play()
    return tw
end
local function label(parent, text, size, pos, fontSize, color, bold, align)
    return make("TextLabel", {
        Size = size, Position = pos, BackgroundTransparency = 1, Text = text,
        TextColor3 = color, Font = bold and Enum.Font.GothamBold or Enum.Font.Gotham,
        TextSize = fontSize, TextXAlignment = align or Enum.TextXAlignment.Left,
        TextTruncate = Enum.TextTruncate.AtEnd
    }, parent)
end
local initial = string.upper(string.sub(HUB_NAME, 1, 1))
if initial == "" then initial = "H" end

-- Main panel: starts small/transparent, pops in with a spring.
local frame = make("Frame", {
    Size = UDim2.new(0, 392, 0, 470),
    AnchorPoint = Vector2.new(0.5, 0.5),
    Position = UDim2.new(0.5, 0, 0.54, 0),
    BackgroundColor3 = DARK, BackgroundTransparency = 1,
    BorderSizePixel = 0
}, gui)
corner(frame, 24)
local frameStroke = addStroke(frame, MINT, 1.5, 1)
local baseScale = 1
pcall(function()
    local cam = workspace.CurrentCamera
    if cam and cam.ViewportSize.X < 430 then baseScale = cam.ViewportSize.X / 430 end
    if cam and cam.ViewportSize.Y < 520 then
        baseScale = math.min(baseScale, cam.ViewportSize.Y / 520)
    end
end)
local frameScale = make("UIScale", { Scale = baseScale * 0.85 }, frame)

-- Floating circular reopen button (initial letter), bottom right.
local reopen = make("TextButton", {
    Size = UDim2.new(0, 54, 0, 54),
    AnchorPoint = Vector2.new(1, 1),
    Position = UDim2.new(1, -22, 1, -22),
    BackgroundColor3 = DARK, Text = initial,
    TextColor3 = MINT, Font = Enum.Font.GothamBold, TextSize = 24,
    AutoButtonColor = false, Visible = false
}, gui)
corner(reopen, 27)
addStroke(reopen, MINT, 2, 0)
local reopenScale = make("UIScale", { Scale = 1 }, reopen)
reopen.MouseEnter:Connect(function() tween(reopenScale, 0.2, { Scale = 1.1 }, Enum.EasingStyle.Back) end)
reopen.MouseLeave:Connect(function() tween(reopenScale, 0.2, { Scale = 1 }) end)

-- Header
local header = make("Frame", {
    Size = UDim2.new(1, 0, 0, 118),
    BackgroundColor3 = HEADER, BorderSizePixel = 0
}, frame)
corner(header, 24)
local logo = label(header, initial, UDim2.new(0, 44, 0, 44), UDim2.new(0, 24, 0, 24),
    24, MINT, true, Enum.TextXAlignment.Center)
logo.BackgroundTransparency = 0
logo.BackgroundColor3 = Color3.fromRGB(8, 20, 24)
corner(logo, 22)
addStroke(logo, MINT, 2, 0)
label(header, HUB_NAME, UDim2.new(1, -190, 0, 30), UDim2.new(0, 82, 0, 24), 25, WHITE, true)
label(header, "Pick a script to run", UDim2.new(1, -190, 0, 22), UDim2.new(0, 82, 0, 58), 14, MUTED)
local statusPill = label(header, "● ONLINE", UDim2.new(0, 88, 0, 24), UDim2.new(1, -112, 0, 80),
    11, Color3.fromRGB(110, 255, 205), true, Enum.TextXAlignment.Center)
statusPill.BackgroundTransparency = 0
statusPill.BackgroundColor3 = Color3.fromRGB(6, 46, 38)
corner(statusPill, 12)
addStroke(statusPill, MINT, 1, 0.55)

local function headerButton(text, xOffset)
    local b = make("TextButton", {
        Size = UDim2.new(0, 34, 0, 34),
        Position = UDim2.new(1, xOffset, 0, 20),
        BackgroundColor3 = Color3.fromRGB(30, 41, 59),
        Text = text, TextColor3 = Color3.fromRGB(226, 232, 240),
        Font = Enum.Font.GothamBold, TextSize = 16, AutoButtonColor = false
    }, header)
    corner(b, 11)
    b.MouseEnter:Connect(function() tween(b, 0.18, { BackgroundColor3 = Color3.fromRGB(51, 65, 85) }) end)
    b.MouseLeave:Connect(function() tween(b, 0.18, { BackgroundColor3 = Color3.fromRGB(30, 41, 59) }) end)
    return b
end
local minimizeBtn = headerButton("-", -100)
local closeBtn = headerButton("×", -58)

label(frame, "SCRIPTS", UDim2.new(0, 90, 0, 18), UDim2.new(0, 24, 0, 132), 11, DIM, true)

-- Script cards
local list = make("ScrollingFrame", {
    Size = UDim2.new(1, -48, 1, -228),
    Position = UDim2.new(0, 24, 0, 156),
    BackgroundTransparency = 1, BorderSizePixel = 0,
    ScrollBarThickness = 4, ScrollBarImageColor3 = Color3.fromRGB(64, 84, 110),
    CanvasSize = UDim2.new(0, 0, 0, 0),
    AutomaticCanvasSize = Enum.AutomaticSize.Y
}, frame)
make("UIListLayout", { Padding = UDim.new(0, 12), SortOrder = Enum.SortOrder.LayoutOrder }, list)
make("UIPadding", { PaddingRight = UDim.new(0, 8), PaddingBottom = UDim.new(0, 4) }, list)

local status = label(frame, "Tap a script to load it.", UDim2.new(1, -48, 0, 40),
    UDim2.new(0, 24, 1, -66), 13, MUTED)
status.TextWrapped = true
status.TextYAlignment = Enum.TextYAlignment.Top
status.TextTruncate = Enum.TextTruncate.None
label(frame, "Slime Protect  •  RightShift to hide", UDim2.new(1, -48, 0, 16),
    UDim2.new(0, 24, 1, -24), 11, DIM)
local function setStatus(text, good)
    status.Text = text
    status.TextColor3 = good and MINT or MUTED
end

local busy = false
local cards = {}
local setOpen -- forward declaration (defined below)
local function launch(sc)
    if busy then return end
    busy = true
    setStatus("Loading " .. sc.Name .. "...", false)
    local payload, err = httpGet(sc.Url)
    if not payload then
        busy = false
        setStatus(err or "Could not load that script. Try again.", false)
        return
    end
    if not loadstring then
        busy = false
        setStatus("loadstring is not available in this executor.", false)
        return
    end
    local fn, loadErr = loadstring(payload)
    if not fn then
        busy = false
        setStatus("Script failed to load: " .. tostring(loadErr), false)
        return
    end
    local ok, runErr = pcall(fn)
    busy = false
    if not ok then
        setStatus("Script error: " .. tostring(runErr), false)
        return
    end
    setStatus(sc.Name .. " loaded. Tap the round button to pick another.", true)
    setOpen(false)
end

if #SCRIPTS == 0 then
    local empty = label(list, "No scripts available right now.", UDim2.new(1, -8, 0, 60),
        UDim2.new(0, 0, 0, 0), 14, MUTED, false, Enum.TextXAlignment.Center)
    empty.TextWrapped = true
    setStatus("The owner has not published any Hub scripts yet.", false)
end
for i, sc in ipairs(SCRIPTS) do
    local accent = (i % 2 == 1) and MINT or CYAN
    local card = make("TextButton", {
        Size = UDim2.new(1, -8, 0, 92),
        BackgroundColor3 = CARD, BackgroundTransparency = 1,
        Text = "", AutoButtonColor = false, LayoutOrder = i
    }, list)
    corner(card, 18)
    local cardStroke = addStroke(card, accent, 1.5, 1)
    local cardScale = make("UIScale", { Scale = 0.94 }, card)
    cards[i] = { card = card, stroke = cardStroke, scale = cardScale }

    local icon = label(card, string.upper(string.sub(sc.Name, 1, 1)),
        UDim2.new(0, 54, 0, 54), UDim2.new(0, 16, 0, 19), 26, accent, true,
        Enum.TextXAlignment.Center)
    icon.BackgroundTransparency = 0
    icon.BackgroundColor3 = Color3.fromRGB(13, 32, 36)
    corner(icon, 14)
    label(card, sc.Name, UDim2.new(1, -190, 0, 28), UDim2.new(0, 86, 0, 20), 22, WHITE, true)
    label(card, sc.Key and "Key required to run" or "Tap to run this script",
        UDim2.new(1, -140, 0, 20), UDim2.new(0, 86, 0, 52), 13, MUTED)
    local tag = label(card, sc.Key and "KEY" or "READY", UDim2.new(0, 66, 0, 20),
        UDim2.new(1, -82, 0, 14), 10, accent, true, Enum.TextXAlignment.Center)
    tag.BackgroundTransparency = 0
    tag.BackgroundColor3 = Color3.fromRGB(20, 45, 48)
    corner(tag, 10)
    local arrow = label(card, "›", UDim2.new(0, 26, 0, 26), UDim2.new(1, -42, 1, -42),
        20, Color3.fromRGB(6, 20, 18), true, Enum.TextXAlignment.Center)
    arrow.BackgroundTransparency = 0
    arrow.BackgroundColor3 = accent
    corner(arrow, 13)

    -- Hover: lift + glow. Click: squash, then launch.
    card.MouseEnter:Connect(function()
        tween(card, 0.2, { BackgroundColor3 = CARD_HOVER })
        tween(cardStroke, 0.2, { Transparency = 0, Thickness = 2.5 })
        tween(cardScale, 0.2, { Scale = 1.02 }, Enum.EasingStyle.Back)
    end)
    card.MouseLeave:Connect(function()
        tween(card, 0.2, { BackgroundColor3 = CARD })
        tween(cardStroke, 0.2, { Transparency = 0.55, Thickness = 1.5 })
        tween(cardScale, 0.2, { Scale = 1 })
    end)
    card.MouseButton1Click:Connect(function()
        tween(cardScale, 0.08, { Scale = 0.97 })
        task.wait(0.09)
        tween(cardScale, 0.22, { Scale = 1.02 }, Enum.EasingStyle.Back)
        launch(sc)
    end)
end

-- Open / close animation (pop + fade, cards stagger in)
local isOpen = false
setOpen = function(value)
    isOpen = value
    if isOpen then
        frame.Visible = true
        reopen.Visible = false
        tween(frame, 0.35, { BackgroundTransparency = 0,
            Position = UDim2.new(0.5, 0, 0.5, 0) })
        tween(frameStroke, 0.35, { Transparency = 0.3 })
        tween(frameScale, 0.45, { Scale = baseScale }, Enum.EasingStyle.Back)
        for i, c in ipairs(cards) do
            c.card.BackgroundTransparency = 1
            c.stroke.Transparency = 1
            c.scale.Scale = 0.94
            task.delay(0.1 + i * 0.09, function()
                if not isOpen then return end
                tween(c.card, 0.4, { BackgroundTransparency = 0 })
                tween(c.stroke, 0.4, { Transparency = 0.55 })
                tween(c.scale, 0.45, { Scale = 1 }, Enum.EasingStyle.Back)
            end)
        end
    else
        local tw = tween(frame, 0.25, { BackgroundTransparency = 1,
            Position = UDim2.new(0.5, 0, 0.54, 0) })
        tween(frameStroke, 0.25, { Transparency = 1 })
        tween(frameScale, 0.25, { Scale = baseScale * 0.85 },
            Enum.EasingStyle.Quint, Enum.EasingDirection.In)
        tw.Completed:Connect(function()
            if not isOpen then
                frame.Visible = false
                reopen.Visible = true
                reopenScale.Scale = 0.6
                tween(reopenScale, 0.35, { Scale = 1 }, Enum.EasingStyle.Back)
            end
        end)
    end
end
reopen.MouseButton1Click:Connect(function() setOpen(true) end)
minimizeBtn.MouseButton1Click:Connect(function() setOpen(false) end)
closeBtn.MouseButton1Click:Connect(function()
    setOpen(false)
    task.delay(0.3, function() gui:Destroy() end)
end)
UserInputService.InputBegan:Connect(function(input, processed)
    if not processed and input.KeyCode == Enum.KeyCode.RightShift then
        setOpen(not isOpen)
    end
end)

-- Drag by the header (mouse + touch).
local dragging, dragStart, frameStart = false, nil, nil
header.InputBegan:Connect(function(input)
    if input.UserInputType == Enum.UserInputType.MouseButton1
        or input.UserInputType == Enum.UserInputType.Touch then
        dragging = true
        dragStart = input.Position
        frameStart = frame.Position
        input.Changed:Connect(function()
            if input.UserInputState == Enum.UserInputState.End then dragging = false end
        end)
    end
end)
UserInputService.InputChanged:Connect(function(input)
    if dragging and (input.UserInputType == Enum.UserInputType.MouseMovement
        or input.UserInputType == Enum.UserInputType.Touch) then
        local d = input.Position - dragStart
        frame.Position = UDim2.new(frameStart.X.Scale, frameStart.X.Offset + d.X,
            frameStart.Y.Scale, frameStart.Y.Offset + d.Y)
    end
end)

setOpen(true)
`;
}


/* Public key page: /key/<slug> */
function keyPageHtml({ slug, project, settings, completed, msg, waitSec, blocked, state, sessionId, loopDone, loopNeeded }) {
  const name = project ? escHtml(project.name || 'Script') : 'Script';
  const cfg = JSON.stringify({
    slug, completed: !!completed,
    monetized: settings ? monetized(settings) : false,
    providerLabel: settings ? PROVIDER_LABEL[settings.monetizeProvider] : '',
    durationLabel: settings ? DUR_LABEL[settings.keyDuration] : '',
    msg: msg || '', waitSec: waitSec || 0,
    state: state || 'normal', session: sessionId || '',
    strong: settings ? strongActive(settings) : false
  }).replace(/</g, '\\u003c');
  let body;
  if (blocked) {
    body = '<div class="card center"><div class="big"></div><h2>Script unavailable</h2>' +
      '<p class="sub">This script is unavailable right now. The owner account is banned or expired.</p></div>';
  } else if (!project || project.published === null) {
    body = '<div class="card center"><div class="big"></div><h2>Script not found</h2>' +
      '<p class="sub">This key link does not exist. Check the link and try again.</p></div>';
  } else if (!settings.keySystem) {
    body = '<div class="card center"><div class="big"></div><h2>No key needed</h2>' +
      '<p class="sub"><b>' + name + '</b> does not need a key right now. Just run the loader in your executor.</p></div>';
  } else {
    const mon = monetized(settings);
    const providerName = PROVIDER_LABEL[settings.monetizeProvider];
    const step1 = mon
      ? (completed
        ? '<div class="step done"><span class="num">✓</span><div><b>Task complete</b><p>' + providerName +
          ' confirmed your task. Now create your key below.</p></div></div>'
        : state === 'waiting'
        ? '<div class="step"><span class="num">⏳</span><div style="flex:1;min-width:0"><b>Waiting for confirmation</b>' +
          '<p>Complete the ' + providerName + ' task — this page unlocks automatically when ' +
          providerName + ' confirms. Keep this tab open, or come back to this page after the task.</p>' +
          '<p class="kstatus" id="waitstatus">Checking with ' + providerName + '…</p>' +
          '<button class="btn btn-primary btn-block" id="checkagain" type="button">I finished — check now</button>' +
          '<a class="btn btn-block" style="margin-top:10px" href="/key/' + escHtml(slug) + '/start">Start the task again</a>' +
          '</div></div>'
        : state === 'setup'
        ? '<div class="step"><span class="num">!</span><div><b>Setup not finished</b>' +
          '<p>The creator has not finished the ' + providerName +
          ' anti-bypass setup yet, so keys cannot be created from tasks right now. ' +
          'Please tell the creator, or use PayPal below if available.</p></div></div>'
        : '<div class="step"><span class="num">1</span><div><b>Complete the task' +
          (settings.keyLoops > 1 ? ' (' + settings.keyLoops + ' loops)' : '') + '</b>' +
          (msg === 'loop' && loopNeeded
            ? '<p><b>Loop ' + loopDone + ' of ' + loopNeeded + ' done.</b> Tap Get Key again for the next loop.</p>'
            : '') +
          '<p>Tap Get Key, finish the ' + providerName +
          ' task, and you will be sent back here automatically. ' +
          (strongActive(settings)
            ? providerName + ' confirms completion directly to this site — bypasser links do not work.'
            : '') + '</p>' +
          '<a class="btn btn-primary btn-block" id="getkey" href="/key/' + escHtml(slug) + '/start">Get Key — complete task</a>' +
          (msg === 'wait'
            ? '<a class="btn btn-block" style="margin-top:10px" href="/key/' + escHtml(slug) + '/done">I finished the task — check again</a>'
            : '') +
          '</div></div>')
      : '<div class="step done"><span class="num">✓</span><div><b>No task needed</b>' +
        '<p>Keys for this script are free. Create yours below.</p></div></div>';
    const step2disabled = mon && !completed;
    const paypal = settings.paypalUrl
      ? '<div class="card"><h3>Buy with PayPal' +
        (settings.paypalPrice ? ' — ' + escHtml(settings.paypalPrice) : '') + '</h3>' +
        '<p class="sub">Skip the task and pay the creator directly. After payment, the creator will send your key.</p>' +
        '<a class="btn btn-block" style="margin-top:14px" href="' + escHtml(settings.paypalUrl) +
        '" target="_blank" rel="noopener">Buy key with PayPal' +
        (settings.paypalPrice ? ' ' + escHtml(settings.paypalPrice) : '') + '</a></div>'
      : '';
    body =
      '<div class="hero"><h1>' + name + '</h1>' +
      '<p class="sub">Get your key to run this script. Key time: <b class="green">' +
      DUR_LABEL[settings.keyDuration] + '</b></p></div>' +
      '<div class="card">' + step1 +
      '<div class="step' + (step2disabled ? ' dim' : '') + '"><span class="num">2</span><div style="flex:1;min-width:0">' +
      '<b>Create your key</b>' +
      '<p>Already have a key? Paste it to renew it instead.</p>' +
      '<input id="existing" placeholder="SLIME-XXXX-XXXX-XXXX (only for renew)" autocomplete="off" autocapitalize="characters" spellcheck="false">' +
      '<p class="kstatus" id="kstatus"></p>' +
      '<button class="btn btn-primary btn-block" id="create" type="button"' +
      (step2disabled ? ' disabled' : '') + '>Create Key</button>' +
      (step2disabled ? '<p class="hint">Finish Step 1 first — this button unlocks when you come back.</p>' : '') +
      '</div></div></div>' +
      '<div class="card result" id="result" hidden>' +
      '<h3> Your key is ready</h3>' +
      '<div class="keybig" id="resultkey"></div>' +
      '<button class="btn btn-primary btn-block" id="copykey" type="button">Copy key</button>' +
      '<p class="sub" id="resultexpiry"></p>' +
      '<p class="hint">Go back to the game, paste the key in the Slime Protect UI, and tap Verify Key. ' +
      'When it expires, come back here, complete the task again, and renew the same key.</p></div>' +
      paypal;
  }
  return '<!doctype html>\n<html lang="en"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">' +
    '<title>' + name + ' — Get Key · Slime Protect</title>' +
    '<meta name="theme-color" content="#040706">' +
    '<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 100 100\'%3E%3Crect width=\'100\' height=\'100\' rx=\'22\' fill=\'%230b0f0d\'/%3E%3Cpath d=\'M50 12 82 24v24c0 20-13 34-32 40C31 82 18 68 18 48V24z\' fill=\'none\' stroke=\'%2334d399\' stroke-width=\'6\' stroke-linejoin=\'round\'/%3E%3Cpath d=\'M50 32c6 7.6 12 14.4 12 21a12 12 0 1 1-24 0c0-6.6 6-13.4 12-21z\' fill=\'%2334d399\'/%3E%3C/svg%3E">' +
    '<style>' +
    ':root{color-scheme:dark;--bg:#040706;--ink:#f2f7f4;--mut:#9fb0a6;--dim:#6d7e74;--slime:#4ade80;--slime-hi:#86efac;--slime-lo:#22c55e;--slime-ink:#04160b;--edge:rgba(255,255,255,.09);--edge2:rgba(255,255,255,.06);--ease:cubic-bezier(.32,.72,0,1);--spring:cubic-bezier(.34,1.4,.4,1);--mono:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}' +
    '*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}' +
    'html{scroll-behavior:smooth}' +
    'body{margin:0;min-height:100dvh;background:var(--bg);color:var(--ink);font:16px/1.55 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;-webkit-font-smoothing:antialiased;overflow-x:hidden}' +
    'body::before{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(64rem 36rem at 50% -16rem,rgb(74 222 128/.17),transparent 62%),radial-gradient(32rem 26rem at 100% 8%,rgb(34 197 94/.07),transparent 70%),linear-gradient(rgb(255 255 255/.028) 1px,transparent 1px),linear-gradient(90deg,rgb(255 255 255/.028) 1px,transparent 1px);background-size:auto,auto,46px 46px,46px 46px;-webkit-mask-image:linear-gradient(#000 0,transparent 40rem);mask-image:linear-gradient(#000 0,transparent 40rem)}' +
    '[hidden]{display:none!important}' +
    '::selection{background:rgb(74 222 128/.35);color:#fff}' +
    '.topbar{position:sticky;top:0;z-index:20;height:62px;display:flex;align-items:center;gap:11px;padding:0 18px;border-bottom:1px solid var(--edge2);background:rgb(4 7 6/.74);backdrop-filter:blur(18px) saturate(160%);-webkit-backdrop-filter:blur(18px) saturate(160%)}' +
    '.topbar::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:1px;pointer-events:none;background:linear-gradient(90deg,transparent,rgb(74 222 128/.32),transparent)}' +
    '.topbar .mark{flex:none;width:32px;height:32px;border-radius:10px;color:var(--slime-ink);background:linear-gradient(135deg,#a7f3c0 0%,var(--slime) 45%,#1fb355 100%);display:grid;place-items:center;box-shadow:0 5px 16px -2px rgb(74 222 128/.5),inset 0 1px 0 rgb(255 255 255/.45)}' +
    '.topbar b{font-size:1.02rem;font-weight:700;letter-spacing:-.025em;color:#f4faf6}' +
    '.topbar .subtitle{padding:4px 11px;border:1px solid rgb(74 222 128/.24);border-radius:999px;background:rgb(74 222 128/.08);color:#bbf7d0;font-size:.76rem;font-weight:650}' +
    '.wrap{width:min(580px,100%);margin:0 auto;padding:30px 16px 60px}' +
    '.hero{text-align:center;margin:8px 0 4px;animation:up .55s var(--ease) both}' +
    'h1{margin:0;font-size:clamp(1.9rem,7vw,2.6rem);font-weight:800;letter-spacing:-.04em;line-height:1.06;word-break:break-word;color:#fff}' +
    '@supports ((-webkit-background-clip:text) or (background-clip:text)){h1{background:linear-gradient(180deg,#fff 25%,#c4f1d6 72%,#6ee7a0 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}}' +
    'h2{margin:8px 0 0;font-size:1.45rem;font-weight:750;letter-spacing:-.025em;color:#f5fbf8}' +
    'h3{margin:0;font-size:1.06rem;font-weight:700;letter-spacing:-.01em;color:#f3faf6}' +
    '.sub{color:var(--mut);margin:10px 0 0;line-height:1.6}.green{color:#86efac;font-weight:700}' +
    '.card{position:relative;margin-top:20px;background:linear-gradient(180deg,rgba(19,29,23,.84),rgba(8,13,10,.95));border:1px solid var(--edge);border-radius:20px;padding:22px;animation:up .55s var(--ease) both;box-shadow:0 26px 60px -22px rgb(0 0 0/.72),inset 0 1px 0 rgb(255 255 255/.055)}' +
    '.card::before{content:"";position:absolute;left:14%;right:14%;top:-1px;height:1px;pointer-events:none;background:linear-gradient(90deg,transparent,rgb(255 255 255/.16),transparent)}' +
    '.center{text-align:center}' +
    '.big{display:inline-grid;place-items:center;width:72px;height:72px;margin:4px auto 12px;border-radius:22px;border:1px solid var(--edge);background:linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,.02));font-size:2rem;box-shadow:inset 0 1px 0 rgb(255 255 255/.07),0 14px 34px -16px rgb(0 0 0/.8)}' +
    '.step{display:flex;gap:14px;padding:6px 0}' +
    '.step+.step{border-top:1px solid var(--edge2);margin-top:16px;padding-top:20px}' +
    '.step .num{flex:none;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(180deg,rgba(255,255,255,.08),rgba(255,255,255,.025));border:1px solid var(--edge);font-weight:750;color:#dbe9e0;box-shadow:inset 0 1px 0 rgb(255 255 255/.08)}' +
    '.step.done .num{background:linear-gradient(135deg,#a7f3c0,var(--slime) 45%,#1fb355);border-color:rgb(134 239 172/.7);color:var(--slime-ink);box-shadow:0 8px 20px -6px rgb(74 222 128/.55),inset 0 1px 0 rgb(255 255 255/.45)}' +
    '.step.dim{opacity:.5}.step p{color:var(--mut);margin:4px 0 12px;font-size:.93rem;line-height:1.58}' +
    '.step b{font-size:1.02rem;letter-spacing:-.01em;color:#f2faf5}' +
    '.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:50px;padding:12px 20px;border-radius:13px;border:1px solid rgb(255 255 255/.11);background:linear-gradient(180deg,rgba(255,255,255,.075),rgba(255,255,255,.028));color:var(--ink);font:inherit;font-weight:650;font-size:.95rem;text-decoration:none;cursor:pointer;box-shadow:0 1px 2px rgb(0 0 0/.35),inset 0 1px 0 rgb(255 255 255/.06);transition:transform .15s,background .2s,border-color .2s,box-shadow .2s}' +
    '.btn:hover{border-color:rgb(255 255 255/.2);background:linear-gradient(180deg,rgba(255,255,255,.11),rgba(255,255,255,.05));transform:translateY(-1px)}' +
    '.btn:active{transform:scale(.975)}' +
    '.btn:disabled{opacity:.45;cursor:not-allowed;transform:none}' +
    '.btn-primary{background:linear-gradient(180deg,#7df0a5 0%,var(--slime) 42%,#2bbf62 100%);border-color:rgb(134 239 172/.65);color:var(--slime-ink);font-weight:700;box-shadow:0 10px 26px -8px rgb(74 222 128/.55),inset 0 1px 0 rgb(255 255 255/.45),inset 0 -1px 0 rgb(0 0 0/.18);text-shadow:0 1px 0 rgb(255 255 255/.25)}' +
    '.btn-primary:hover:not(:disabled){background:linear-gradient(180deg,#8ef5b1 0%,#53e289 42%,#2fcb6a 100%);border-color:rgb(134 239 172/.9);box-shadow:0 14px 32px -8px rgb(74 222 128/.65),inset 0 1px 0 rgb(255 255 255/.5)}' +
    '.btn-block{width:100%}' +
    'input{font:inherit;color:var(--ink);background:rgb(255 255 255/.035);border:1px solid var(--edge);border-radius:12px;padding:12px 14px;min-height:50px;width:100%;font-family:var(--mono);font-size:.92rem;box-shadow:inset 0 1px 2px rgb(0 0 0/.28);transition:border-color .2s,box-shadow .2s,background .2s}' +
    'input::placeholder{color:#586a60}' +
    'input:focus{outline:none;border-color:rgb(74 222 128/.55);background:rgb(5 11 8/.9);box-shadow:0 0 0 4px rgb(74 222 128/.13),inset 0 1px 2px rgb(0 0 0/.28)}' +
    '.kstatus{min-height:1.4em;font-size:.9rem;margin:8px 0!important}' +
    '.hint{color:var(--dim);font-size:.87rem;line-height:1.55}' +
    '.banner{margin-top:20px;padding:13px 16px;border-radius:15px;border:1px solid rgb(245 158 11/.3);background:rgb(245 158 11/.075);color:#fcd34d;font-size:.93rem;line-height:1.55;animation:up .45s ease both}' +
    '.banner.good{border-color:rgb(74 222 128/.32);background:rgb(74 222 128/.075);color:#b9f6ce}' +
    '.result{border-color:rgb(74 222 128/.32);background:linear-gradient(180deg,rgba(19,44,30,.7),rgba(7,13,10,.95));box-shadow:0 26px 60px -22px rgb(0 0 0/.72),0 0 44px -18px rgb(74 222 128/.4),inset 0 1px 0 rgb(255 255 255/.06);animation:pop .5s var(--spring) both}' +
    '.keybig{margin:14px 0;padding:17px 14px;border:1px dashed rgb(74 222 128/.4);border-radius:15px;background:rgb(4 22 12/.85);color:var(--slime-hi);font-family:var(--mono);font-weight:750;font-size:clamp(1rem,5vw,1.32rem);text-align:center;word-break:break-all;letter-spacing:.04em;box-shadow:inset 0 0 30px -12px rgb(74 222 128/.35);text-shadow:0 0 18px rgb(74 222 128/.35)}' +
    '.foot{text-align:center;color:var(--dim);font-size:.84rem;margin-top:30px}' +
    '@keyframes up{from{opacity:0;transform:translateY(16px)}}' +
    '@keyframes pop{from{opacity:0;transform:scale(.95) translateY(8px)}}' +
    '@media(max-width:560px){.wrap{padding:22px 14px 52px}.card{padding:18px;border-radius:18px}.topbar{padding:0 14px}input{font-size:16px}}' +
    '@media(min-width:1024px){.wrap{width:min(680px,100%);padding:48px 24px 80px}}' +
    '@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}}' +
    '</style></head><body>' +
    '<header class="topbar"><span class="mark"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.8c3.1 3.8 6.7 7.7 6.7 11.4a6.7 6.7 0 1 1-13.4 0C5.3 10.5 8.9 6.6 12 2.8z"/><circle cx="9.4" cy="14.6" r="1.15" fill="#04160b"/><circle cx="14.6" cy="14.6" r="1.15" fill="#04160b"/></svg></span><b>Slime Protect</b><span class="subtitle">Key System</span></header>' +
    '<div class="wrap"><div id="banner"></div>' + body +
    '<p class="foot">Protected by Slime Protect</p></div>' +
    '<script>const CFG=' + cfg + ';' +
    'const $=id=>document.getElementById(id);' +
    'const banner=$("banner");' +
    'function showBanner(text,good){banner.replaceChildren();if(!text)return;const d=document.createElement("div");d.className="banner"+(good?" good":"");d.textContent=text;banner.appendChild(d);}' +
    'if(CFG.msg==="start")showBanner("Start from the Get Key button and finish the task first. The direct link alone does not count.");' +
    'else if(CFG.msg==="bypass")showBanner(" Task not confirmed. Bypass links do not work here — tap Get Key and complete the real task.");' +
    'else if(CFG.msg==="setup")showBanner("The creator has not finished the anti-bypass setup yet. Please tell the creator.");' +
    'else if(CFG.msg==="mismatch")showBanner("This task was started on a different device or connection. Tap Get Key and do the task on this device.");' +
    'else if(CFG.msg==="expired")showBanner("That task session expired. Tap <b>Get Key</b> to start again.");' +
    'else if(CFG.msg==="wait")showBanner("Task not finished yet — complete the task, then come back. Wait about "+CFG.waitSec+" seconds on the task, then tap I finished the task.");' +
    'else if(CFG.completed&&CFG.monetized)showBanner("Task confirmed — now create your key below. ",true);' +
    'if(CFG.session)localStorage.setItem("slime_session_"+CFG.slug,CFG.session);' +
    'const mySession=CFG.session||localStorage.getItem("slime_session_"+CFG.slug)||"";' +
    'if(CFG.state==="waiting"&&mySession){' +
    'const ws=$("waitstatus");let tries=0,stopped=false;' +
    'async function poll(){if(stopped)return;tries++;' +
    'try{const r=await fetch("/api/key/session?slug="+encodeURIComponent(CFG.slug)+"&session="+encodeURIComponent(mySession));' +
    'const d=await r.json();' +
    'if(d.status==="completed"){stopped=true;location.href="/key/"+CFG.slug+"?session="+mySession;return;}' +
    'if(d.status==="expired"){stopped=true;location.href="/key/"+CFG.slug+"?msg=expired";return;}' +
    'if(d.status==="mismatch"){stopped=true;location.href="/key/"+CFG.slug+"?msg=mismatch";return;}' +
    'if(ws)ws.textContent="Waiting for "+CFG.providerLabel+" to confirm… (check "+tries+")";' +
    '}catch(e){if(ws)ws.textContent="Connection hiccup — still checking…";}' +
    'if(tries<100)setTimeout(poll,3000);' +
    'else if(ws)ws.textContent="Still no confirmation. Finish the task fully, then tap check now — or start again.";}' +
    'const ca=$("checkagain");if(ca)ca.onclick=()=>{tries=0;poll();};' +
    'setTimeout(poll,1200);}' +
    'const input=$("existing"),btn=$("create"),kstatus=$("kstatus");' +
    'if(input&&btn){' +
    'const saved=localStorage.getItem("slime_key_"+CFG.slug);' +
    'if(saved&&!input.value)input.value=saved;' +
    'const fmt=t=>t===null?"Permanent":new Date(t).toLocaleString([],{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"});' +
    'let timer;' +
    'function refreshLabel(){btn.textContent=input.value.trim()?"Renew Key":"Create Key";}' +
    'async function check(){refreshLabel();const key=input.value.trim();' +
    'if(!key){kstatus.textContent="";return;}' +
    'try{const r=await fetch("/api/key/status",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({slug:CFG.slug,key:key})});' +
    'const d=await r.json();' +
    'if(d.status==="active")kstatus.innerHTML="<span class=\\"green\\">This key is active until "+fmt(d.expiresAt)+". Renewing adds more time.</span>";' +
    'else if(d.status==="expired")kstatus.innerHTML="<span style=\\"color:#fbbf24\\">This key expired. Renew it to use the same key again.</span>";' +
    'else if(d.status==="revoked")kstatus.innerHTML="<span style=\\"color:#f87171\\">This key was revoked and cannot be renewed. Clear the box to create a new key.</span>";' +
    'else kstatus.innerHTML="<span style=\\"color:#f87171\\">Key not found for this script. Clear the box to create a new key.</span>";' +
    '}catch(e){}}' +
    'input.addEventListener("input",()=>{clearTimeout(timer);timer=setTimeout(check,450);refreshLabel();});' +
    'check();' +
    'btn.onclick=async()=>{btn.disabled=true;const old=btn.textContent;btn.textContent="Please wait…";' +
    'try{const r=await fetch("/api/key/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({slug:CFG.slug,existingKey:input.value.trim()||undefined,session:mySession||undefined})});' +
    'const d=await r.json();' +
    'if(!r.ok||!d.ok)throw new Error(d.error||"Something went wrong. Try again.");' +
    'localStorage.setItem("slime_key_"+CFG.slug,d.key);' +
    '$("resultkey").textContent=d.key;' +
    '$("resultexpiry").textContent=d.message||((d.renewed?"Renewed! ":"")+"Expires: "+fmt(d.expiresAt)+" ("+CFG.durationLabel+")");' +
    '$("result").hidden=false;showBanner("","");' +
    '$("result").scrollIntoView({behavior:"smooth",block:"center"});' +
    'btn.textContent="Key ready ✓";' +
    '}catch(e){showBanner(e.message);btn.disabled=false;btn.textContent=old;}};' +
    'const copy=$("copykey");' +
    'if(copy)copy.onclick=async()=>{const key=$("resultkey").textContent;' +
    'try{await navigator.clipboard.writeText(key);}catch(e){const t=document.createElement("textarea");t.value=key;document.body.appendChild(t);t.select();document.execCommand("copy");t.remove();}' +
    'copy.textContent="Copied ✓";setTimeout(()=>{copy.textContent="Copy key";},1600);};' +
    '}' +
    '</script></body></html>';
}

/* Custom raw blocker (Premium): what browsers/bypassers see
   when they open a raw loader link. In-game is unaffected. */
async function rawBlockerReply(env, owner) {
  const rec = owner ? await getUser(env, owner).catch(() => null) : null;
  const b = rec && rec.rawBlocker;
  if (!b || !isPremium(roleOf(owner, rec), rec))
    return reply(404, 'Script not exist', 'text/plain');
  if (b.mode === 'invisible')
    return reply(404, '', 'text/plain');
  if (b.mode === 'redirect' && /^https:\/\//i.test(b.mediaUrl || ''))
    return new Response(null, { status: 302, headers: { Location: b.mediaUrl } });
  const esc = s => String(s || '').replace(/[&<>"]/g,
    c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let inner = '';
  if (b.mode === 'image' && b.mediaUrl)
    inner = '<img src="' + esc(b.mediaUrl) + '" alt="" style="max-width:100vw;max-height:100vh;object-fit:contain">';
  else if (b.mode === 'video' && b.mediaUrl)
    inner = '<video src="' + esc(b.mediaUrl) + '" autoplay loop muted playsinline controls style="max-width:100vw;max-height:100vh"></video>';
  else {
    const size = b.size === 'big' ? 'clamp(3rem,14vw,10rem)' : '1.25rem';
    const weight = b.size === 'big' ? '800' : '500';
    inner = '<div style="font-size:' + size + ';font-weight:' + weight +
      ';line-height:1.15;text-align:center;padding:24px;word-break:break-word">' +
      esc(b.text || 'Script not exist') + '</div>';
  }
  const html = '<!doctype html><html><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>404</title></head><body style="margin:0;min-height:100vh;display:grid;' +
    'place-items:center;background:#0a0c0b;color:#eceeed;' +
    'font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Arial,sans-serif">' +
    inner + '</body></html>';
  return reply(404, html, 'text/html');
}


function premiumKeyPageHtml({ user, premium, provider, loops, loopsDone, durLabel, msg, waitSec }) {
  const providerName = provider === 'lootlabs' ? 'LootLabs'
    : provider === 'linkvertise' ? 'Linkvertise' : '';
  const doneAll = loops === 0 || loopsDone >= loops;
  const banner = msg === 'wait'
    ? '<div class="banner">Too fast — spend at least ' + waitSec + ' more seconds on the task, then finish it.</div>'
    : msg === 'loop' && !doneAll
    ? '<div class="banner good">Loop ' + loopsDone + ' of ' + loops + ' done. One more round!</div>'
    : doneAll && user
    ? '<div class="banner good">All loops done — claim your Premium below.</div>' : '';
  const step1 = !user
    ? '<div class="step"><span class="num">1</span><div><b>Log in first</b>' +
      '<p>Premium unlocks on your account. Create a free account or log in, then come back to this page.</p>' +
      '<a class="btn btn-primary btn-block" href="/">Log in / Create free account</a></div></div>'
    : provider === 'none'
    ? '<div class="step done"><span class="num">✓</span><div><b>No task needed</b>' +
      '<p>Premium is instant right now. Claim it below.</p></div></div>'
    : doneAll
    ? '<div class="step done"><span class="num">✓</span><div><b>Task complete</b>' +
      '<p>You finished ' + loops + ' loop(s). Now claim your Premium below.</p></div></div>'
    : '<div class="step"><span class="num">1</span><div><b>Complete the task' +
      (loops > 1 ? ' (' + loops + ' loops)' : '') + '</b>' +
      '<p>Tap Get Premium, finish the ' + providerName + ' task, and you will be sent back here automatically.' +
      (loopsDone > 0 ? ' <b>Progress: ' + loopsDone + ' of ' + loops + ' loops done.</b>' : '') + '</p>' +
      '<a class="btn btn-primary btn-block" href="/get-premium/start">Get Premium — ' +
      (loopsDone > 0 ? 'loop ' + (loopsDone + 1) + ' of ' + loops : 'complete task') + '</a></div></div>';
  const step2 = '<div class="step' + (doneAll && user ? '' : ' dim') + '">' +
    '<span class="num">2</span><div><b>Claim Premium — ' + durLabel + '</b>' +
    '<p>' + (premium ? 'You already have Premium — claiming again extends it.'
      : 'Unlocks unlimited scripts, Hub, unlimited chat size, unlimited username changes and Custom Blocker.') + '</p>' +
    '<button class="btn btn-primary btn-block" id="claim" type="button"' +
    (doneAll && user ? '' : ' disabled') + '>Claim Premium</button>' +
    '<p class="kstatus" id="kstatus"></p></div></div>';
  return '<!doctype html>\n<html lang="en"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">' +
    '<title>Free Premium — Get Key · Slime Protect</title>' +
    '<meta name="theme-color" content="#0a0c0b">' +
    '<style>' +
    ':root{color-scheme:dark;--bg:#0a0c0b;--card:#101413;--ink:#eef2f0;--mut:#9aa8a1;--dim:#6d7e74;--slime:#34d399;--edge:rgba(255,255,255,.09)}' +
    '*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}' +
    'body{margin:0;min-height:100dvh;background:var(--bg);color:var(--ink);font:16px/1.55 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif}' +
    '[hidden]{display:none!important}' +
    '.topbar{height:62px;display:flex;align-items:center;gap:11px;padding:0 18px;border-bottom:1px solid var(--edge)}' +
    '.topbar b{font-size:1.02rem}.topbar .subtitle{padding:4px 11px;border:1px solid rgba(52,211,153,.35);border-radius:999px;color:#6ee7b7;font-size:.76rem;font-weight:650}' +
    '.wrap{width:min(580px,100%);margin:0 auto;padding:30px 16px 60px}' +
    '.hero{text-align:center;margin:8px 0 4px}h1{margin:0;font-size:clamp(1.9rem,7vw,2.5rem);font-weight:800;letter-spacing:-.03em}' +
    '.sub{color:var(--mut);margin:10px 0 0;line-height:1.6}' +
    '.card{margin-top:20px;background:var(--card);border:1px solid var(--edge);border-radius:16px;padding:22px}' +
    '.step{display:flex;gap:14px;padding:6px 0}.step+.step{border-top:1px solid var(--edge);margin-top:16px;padding-top:20px}' +
    '.step .num{flex:none;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;border:1px solid var(--edge);font-weight:750}' +
    '.step.done .num{background:var(--slime);color:#04160b;border-color:var(--slime)}' +
    '.step.dim{opacity:.5}.step p{color:var(--mut);margin:4px 0 12px;font-size:.93rem}' +
    '.btn{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:12px 20px;border-radius:12px;border:1px solid var(--edge);background:rgba(255,255,255,.04);color:var(--ink);font:inherit;font-weight:650;text-decoration:none;cursor:pointer}' +
    '.btn-primary{background:var(--slime);border-color:var(--slime);color:#04160b;font-weight:700}' +
    '.btn:disabled{opacity:.45;cursor:not-allowed}.btn-block{width:100%}' +
    '.banner{margin-top:20px;padding:13px 16px;border-radius:14px;border:1px solid rgba(245,158,11,.35);color:#fcd34d;font-size:.93rem}' +
    '.banner.good{border-color:rgba(52,211,153,.4);color:#6ee7b7}' +
    '.kstatus{min-height:1.4em;font-size:.9rem;margin:8px 0!important;color:#6ee7b7}' +
    '.foot{text-align:center;color:var(--dim);font-size:.84rem;margin-top:30px}' +
    '</style></head><body>' +
    '<header class="topbar"><b>Slime Protect</b><span class="subtitle">Free Premium</span></header>' +
    '<div class="wrap"><div class="hero"><h1>Free Premium</h1>' +
    '<p class="sub">Complete the task, claim <b>' + durLabel + '</b>. No payment — the task is how the owner earns.</p></div>' +
    banner +
    '<div class="card">' + step1 + step2 + '</div>' +
    '<p class="foot">Protected by Slime Protect · <a href="/" style="color:var(--mut)">Open the app</a></p></div>' +
    '<script>const b=document.getElementById("claim"),s=document.getElementById("kstatus");' +
    'if(b)b.onclick=async()=>{b.disabled=true;s.textContent="Claiming…";' +
    'try{const r=await fetch("/api/premium/free-claim",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"});' +
    'const d=await r.json();if(!r.ok)throw new Error(d.error||"Claim failed");' +
    's.textContent="Premium unlocked. Enjoy!";b.textContent="Premium active";' +
    'setTimeout(()=>location.href="/",1200);' +
    '}catch(e){s.textContent=e.message;b.disabled=false;}};</script>' +
    '</body></html>';
}

const cleanPlayer = v => {
  const s = String(v || '').trim().slice(0, 32);
  return /^[A-Za-z0-9_]{3,20}$/.test(s) ? s : '';
};
function seenPing(slug, origin) {
  const base = luaStr(origin + '/api/seen?slug=' + encodeURIComponent(slug));
  return 'task.spawn(function() for _r=1,4 do pcall(function() local _p=game:GetService("Players").LocalPlayer '
    + 'local _u=' + base + ' .. "&player=" .. game:GetService("HttpService"):UrlEncode(_p and _p.Name or "") .. "&uid=" .. tostring(_p and _p.UserId or 0) '
    + 'local _done=false pcall(function() if request then request({Url=_u,Method="GET"}) _done=true end end) '
    + 'if not _done then pcall(function() game:HttpGet(_u) end) end end) '
    + 'if _r<4 then task.wait(_r==1 and 20 or 60) end end end)\n';
}
async function handle(req, env) {
  try { FREE_ALL = !!(await globalSettings(env)).freeAll; } catch (e) {}
  const parsed = new URL(req.url);
  const url = parsed.pathname, method = req.method, origin = parsed.origin;
  const secret = (env.ADMIN_PASSWORD && env.ADMIN_PASSWORD.length >= 12) ? env.ADMIN_PASSWORD : 'd3f7e34abf7a417992d2098166905d146540942c6a7fb8aaea4da5a9a9ce76e5';
  if (!env.SCRIPTS)
    return reply(500, 'Storage not configured.', 'text/plain');

  if (url === '/api/seen' && method === 'GET') {
    // No UA check: executor request() sends non-Roblox UAs (same as key verify).
    const foundSeen = await resolveSlug(env, parsed.searchParams.get('slug') || '');
    if (!foundSeen || foundSeen.p.published === null) return reply(404, 'Script not exist', 'text/plain');
    const player = cleanPlayer(parsed.searchParams.get('player'));
    const uid = String(parsed.searchParams.get('uid') || '').replace(/[^0-9]/g, '').slice(0, 20);
    await recordUse(env, foundSeen.id, 'Ran script',
      player ? ('@' + player + (uid && uid !== '0' ? ' (' + uid + ')' : '')) : 'Anonymous',
      clientIp(req));
    return reply(200, 'ok', 'text/plain');
  }
  const raw = /^\/raw\/([A-Za-z0-9-]{3,40})$/.exec(url);
  if (raw && method === 'GET') {
    // Uniform 404 for blocked / not-found / unpublished:
    // no enumeration oracle. Rate-limited per IP + slug.
    const rawIpHash = (await sha256hex(clientIp(req))).slice(0, 16);
    if (await windowHit(env, 'raw:' + rawIpHash + ':' + raw[1].toLowerCase(), 120, 15 * 60e3)) {
      console.log('raw rate limit:', raw[1].toLowerCase());
      return reply(404, 'Script not exist', 'text/plain');
    }
    const found = await resolveSlug(env, raw[1]);
    if (!found || found.p.published === null) return reply(404, 'Script not exist', 'text/plain');
    const rawSettings = settingsOf(found.p);
    if (!inGame(req, env)) {
      console.log('blocked raw request, User-Agent:', JSON.stringify(req.headers.get('user-agent') || ''));
      return rawBlockerReply(env, found.p.owner);
    }
    if (await ownerBlocked(env, found.p.owner)) return reply(200, blockedLua(), 'text/plain');
    await recordUse(env, found.id,
      rawSettings.keySystem ? 'Opened key UI' : 'Ran script',
      'Anonymous', clientIp(req));
    if (rawSettings.keySystem) {
      return reply(200, luaKeyUI(found.p, raw[1], origin), 'text/plain');
    }
    if (rawSettings.highProtection) {
      const dl = (await sha256hex(crypto.randomUUID() + '.' + raw[1].toLowerCase())).slice(0, 12);
      return reply(200, seenPing(raw[1], origin) + protectedLoader(found.p.published, dl), 'text/plain');
    }
    return reply(200, seenPing(raw[1], origin) + found.p.published, 'text/plain');
  }

  /* Hub loader: in-game UI listing the Hub's available scripts.
     Same gate as /raw (browsers/tools get uniform 404). Scripts
     resolve live: unpublished/deleted/other-owner projects are
     omitted, draft source is never exposed. */
  const hubRoute = /^\/hub\/([A-Za-z0-9-]{3,40})$/.exec(url);
  if (hubRoute && method === 'GET') {
    const hubIpHash = (await sha256hex(clientIp(req))).slice(0, 16);
    if (await windowHit(env, 'hub:' + hubIpHash + ':' + hubRoute[1].toLowerCase(), 120, 15 * 60e3))
      return reply(404, 'Hub not exist', 'text/plain');
    const hubId = await env.SCRIPTS.get('hs:' + hubRoute[1].toLowerCase());
    const hub = hubId ? await getHub(env, hubId) : null;
    if (!hub || !inGame(req, env))
      return reply(404, 'Hub not exist', 'text/plain');
    if (await ownerBlocked(env, hub.owner)) return reply(200, blockedLua(), 'text/plain');
    const scripts = [];
    for (const pid of (Array.isArray(hub.projectIds) ? hub.projectIds : [])) {
      const p = await getProject(env, pid);
      if (!p || !hubOwns(p, hub.owner) || typeof p.published !== 'string') continue;
      scripts.push({
        name: p.name || 'Untitled', slug: p.slug || pid,
        keySystem: settingsOf(p).keySystem
      });
    }
    return reply(200, luaHubUI(hub, scripts, origin), 'text/plain');
  }

  if (url === '/' && method === 'GET') return reply(200, PAGE, 'text/html');

  const bm = /^\/blocker-media\/([a-z0-9_]{3,20})$/.exec(url);
  if (bm && method === 'GET') {
    const meta = JSON.parse(await env.SCRIPTS.get('rbmm:' + bm[1]) || 'null');
    if (!meta) return reply(404, 'Not found', 'text/plain');
    const CHUNK = meta.chunkSize || 3 * 1024 * 1024;
    const total = meta.size;
    let start = 0, end = total - 1;
    const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get('range') || '');
    if (range) {
      if (range[1]) start = Number(range[1]);
      if (range[2]) end = Math.min(Number(range[2]), total - 1);
      if (!range[1] && range[2]) { start = Math.max(0, total - Number(range[2])); end = total - 1; }
    }
    if (start > end || start >= total)
      return new Response(null, { status: 416, headers: {
        'Content-Range': 'bytes */' + total } });
    end = Math.min(end, start + 4 * 1024 * 1024 - 1);
    const bytes = new Uint8Array(end - start + 1);
    let written = 0;
    for (let i = Math.floor(start / CHUNK); i <= Math.floor(end / CHUNK); i++) {
      const data = await env.SCRIPTS.get('rbmc:' + bm[1] + ':' + i);
      if (!data) return reply(404, 'Not found', 'text/plain');
      const bin = atob(data);
      const from = Math.max(start, i * CHUNK) - i * CHUNK;
      const to = Math.min(end, (i + 1) * CHUNK - 1) - i * CHUNK;
      for (let j = from; j <= to && written < bytes.length; j++)
        bytes[written++] = bin.charCodeAt(j);
    }
    const partial = start > 0 || end < total - 1;
    return new Response(bytes.subarray(0, written), {
      status: partial ? 206 : 200, headers: {
        'Content-Type': meta.mime,
        'Content-Length': String(written),
        'Accept-Ranges': 'bytes',
        'Cache-Control': 'public, max-age=3600',
        'X-Content-Type-Options': 'nosniff',
        ...(partial ? { 'Content-Range': 'bytes ' + start + '-' + end + '/' + total } : {})
      } });
  }



  // Raw Shield was removed: old shield loaders get a clean 404.
  // Use the one-line loader from the dashboard instead.
  if (url.startsWith('/api/shield/'))
    return reply(404, { error: 'Not found.' });

  /* Public key page + monetization flow.
     Strong mode: completion only counts when the provider confirms
     server-side (LootLabs postback / Linkvertise hash). /done alone
     grants nothing, so bypasser-extracted links are useless.
     Legacy mode (strong off): signed checkpoint cookies as before. */
  if (url === '/get-premium' && method === 'GET') { return redirect('/'); }
  if (url === '/get-premium-off' && method === 'GET') {
    const g = await globalSettings(env);
    const auth2 = await authUser(req, env, secret).catch(() => null);
    const sess = auth2
      ? JSON.parse(await env.SCRIPTS.get('psess:' + auth2.username) || 'null') : null;
    const loops = g.premProvider === 'none' || !g.premMonUrl ? 0 : g.premLoops;
    return reply(200, premiumKeyPageHtml({
      user: auth2 ? auth2.username : null,
      premium: auth2 ? isPremium(auth2.role, auth2.record) : false,
      provider: loops === 0 ? 'none' : g.premProvider,
      loops,
      loopsDone: sess && sess.expires > Date.now() ? (sess.loopsDone || 0) : 0,
      durLabel: g.premDurUnit === 'perm' ? 'Permanent Premium'
        : g.premDurValue + ' ' + g.premDurUnit + ' Premium',
      msg: parsed.searchParams.get('msg') || '',
      waitSec: parseInt(parsed.searchParams.get('wait') || '0', 10) || 0
    }), 'text/html');
  }
  if (url === '/get-premium/start' && method === 'GET') {
    const auth2 = await authUser(req, env, secret).catch(() => null);
    if (!auth2) return redirect('/get-premium');
    const g = await globalSettings(env);
    if (g.premProvider === 'none' || !g.premMonUrl) return redirect('/get-premium');
    let sess = JSON.parse(await env.SCRIPTS.get('psess:' + auth2.username) || 'null');
    if (!sess || sess.expires <= Date.now() || sess.loopsDone >= g.premLoops)
      sess = { loopsDone: 0, loopsNeeded: g.premLoops, expires: Date.now() + 2 * 3600e3 };
    sess.startedAt = Date.now();
    sess.loopsNeeded = g.premLoops;
    await env.SCRIPTS.put('psess:' + auth2.username, JSON.stringify(sess));
    return redirect(g.premMonUrl);
  }
  if (url === '/premium/done' && method === 'GET') {
    const auth2 = await authUser(req, env, secret).catch(() => null);
    if (!auth2) return redirect('/get-premium');
    const g = await globalSettings(env);
    const sess = JSON.parse(await env.SCRIPTS.get('psess:' + auth2.username) || 'null');
    if (!sess || sess.expires <= Date.now() || !sess.startedAt)
      return redirect('/get-premium?msg=loop&done=0&needed=' + g.premLoops);
    const elapsed = Date.now() - sess.startedAt;
    if (elapsed < g.premWait * 1000)
      return redirect('/get-premium?msg=wait&wait=' +
        Math.ceil((g.premWait * 1000 - elapsed) / 1000));
    sess.loopsDone = Math.min(g.premLoops, (sess.loopsDone || 0) + 1);
    sess.startedAt = null;
    await env.SCRIPTS.put('psess:' + auth2.username, JSON.stringify(sess));
    return redirect('/get-premium?msg=loop&done=' + sess.loopsDone + '&needed=' + g.premLoops);
  }

  const kp = /^\/key\/([A-Za-z0-9-]{3,40})(\/start|\/done)?$/.exec(url);
  if (kp && method === 'GET') {
    const slug = kp[1], slugLower = slug.toLowerCase();
    const found = await resolveSlug(env, slug);
    const settings = found ? settingsOf(found.p) : null;
    const blocked = found ? await ownerBlocked(env, found.p.owner) : false;
    const strong = found && !blocked && strongMode(settings);
    const active = found && !blocked && strongActive(settings);
    if (kp[2] === '/start') {
      if (!found || blocked || !monetized(settings)) return redirect('/key/' + slug);
      // Test task forces the puid session flow so the creator can
      // prove the LootLabs postback works and activate strong mode.
      const testTask = parsed.searchParams.get('test') === '1' &&
        settings.monetizeProvider === 'lootlabs';
      if (!active && !testTask)
        // Legacy checkpoint (also the LootLabs fallback until the
        // first postback): plain monetization link, NO puid/data —
        // puid blanks the LootLabs page until Postback is enabled.
        return redirect(settings.monetizeUrl,
          [await signedCookie('sp_start', 'start', slugLower, secret, 7200, await fingerprint(req))]);
      let id = await readSessionCookie(req, secret) || '';
      const existing = id ? await sessionBind(env, req, id, slugLower) : null;
      if (!existing || existing.state !== 'ok' || existing.rec.completedAt || existing.rec.consumed) {
        const created = await createKeySession(env, req, found, slugLower, settings.monetizeProvider);
        id = created.id;
      }
      const cookies = [await sessionCookie(id, secret)];
      if (settings.monetizeProvider === 'lootlabs')
        return redirect(appendQuery(settings.monetizeUrl, { puid: id }), cookies);
      return redirect(settings.monetizeUrl, cookies);
    }
    if (kp[2] === '/done') {
      if (!found || blocked || !monetized(settings)) return redirect('/key/' + slug);
      const lootSid = strong && settings.monetizeProvider === 'lootlabs'
        ? (parsed.searchParams.get('session') ||
           await readSessionCookie(req, secret) || '') : '';
      // A checkpoint task started before strong mode activated may
      // still finish through the legacy path (don't strand users).
      const preActivationStart =
        await readSignedCookie(req, 'sp_start', 'start', secret);
      const legacyInFlight = !!(preActivationStart &&
        preActivationStart.slug === slugLower &&
        (!settings.lastPostbackAt || preActivationStart.ts < settings.lastPostbackAt));
      if (strong && settings.monetizeProvider === 'lootlabs' &&
          (active || lootSid) && !legacyInFlight) {
        // Grants nothing by itself: wait for the LootLabs postback.
        const sid = lootSid;
        const bind = sid ? await sessionBind(env, req, sid, slugLower) : { state: 'missing' };
        if (bind.state === 'ok' && bind.rec.completedAt && !bind.rec.consumed)
          return redirect('/key/' + slug + '?session=' + sid + '&done=1');
        if (bind.state === 'mismatch') return redirect('/key/' + slug + '?msg=mismatch');
        if (bind.state === 'expired') return redirect('/key/' + slug + '?msg=expired');
        if (bind.state !== 'ok') return redirect('/key/' + slug + '?msg=bypass');
        return redirect('/key/' + slug + '?session=' + sid + '&msg=waiting');
      }
      if (strong && settings.monetizeProvider === 'linkvertise') {
        if (!found.p.linkvertiseToken)
          return redirect('/key/' + slug + '?msg=setup');
        const sid = await readSessionCookie(req, secret) || '';
        const bind = sid ? await sessionBind(env, req, sid, slugLower) : { state: 'missing' };
        if (bind.state === 'mismatch') return redirect('/key/' + slug + '?msg=mismatch');
        if (bind.state === 'expired') return redirect('/key/' + slug + '?msg=expired');
        if (bind.state !== 'ok') return redirect('/key/' + slug + '?msg=bypass');
        if (bind.rec.completedAt && !bind.rec.consumed)
          return redirect('/key/' + slug + '?session=' + sid + '&done=1');
        const hash = parsed.searchParams.get('hash') || '';
        if (!/^[a-f0-9]{64}$/i.test(hash))
          return redirect('/key/' + slug + '?session=' + sid + '&msg=bypass');
        // Hash is valid ~10 seconds and single-use: check immediately.
        let verdict = '';
        try {
          const ctrl = new AbortController();
          const timer = setTimeout(() => ctrl.abort(), 8000);
          try {
            const res = await fetch(
              'https://publisher.linkvertise.com/api/v1/anti_bypassing?token=' +
                encodeURIComponent(found.p.linkvertiseToken) +
                '&hash=' + encodeURIComponent(hash),
              { method: 'POST', signal: ctrl.signal });
            verdict = (await res.text()).trim().toUpperCase();
          } finally { clearTimeout(timer); }
        } catch (e) { verdict = ''; }
        if (verdict !== 'TRUE') {
          console.log('linkvertise anti-bypass rejected for', slugLower, 'verdict:', verdict.slice(0, 40));
          return redirect('/key/' + slug + '?session=' + sid + '&msg=bypass');
        }
        bind.rec.loopsDone = (bind.rec.loopsDone || 0) + 1;
        if (bind.rec.loopsDone >= (bind.rec.loopsNeeded || 1))
          bind.rec.completedAt = Date.now();
        await putKeySession(env, sid, bind.rec);
        return redirect('/key/' + slug + '?session=' + sid +
          (bind.rec.completedAt ? '&done=1'
            : '&msg=loop&done=' + bind.rec.loopsDone + '&needed=' + bind.rec.loopsNeeded));
      }
      // Legacy checkpoint mode.
      const start = await readSignedCookie(req, 'sp_start', 'start', secret);
      const fp = await fingerprint(req);
      if (!start || start.slug !== slugLower || start.fp !== fp)
        return redirect('/key/' + slug + '?msg=start');
      const elapsed = Date.now() - start.ts;
      const waitMs = settings.checkpointWait * 1000;
      if (elapsed > 7200e3) return redirect('/key/' + slug + '?msg=start');
      if (elapsed < waitMs)
        return redirect('/key/' + slug + '?msg=wait&wait=' + Math.ceil((waitMs - elapsed) / 1000));
      if (await env.SCRIPTS.get('st:' + start.nonce))
        return redirect('/key/' + slug + '?msg=start'); // start already used
      await env.SCRIPTS.put('st:' + start.nonce, String(Date.now()));
      const loopKey = 'loop:' + (await sha256hex(fp + '|' + slugLower)).slice(0, 32);
      const loopRec = JSON.parse(await env.SCRIPTS.get(loopKey) || 'null');
      const loopsDone = ((loopRec && loopRec.expires > Date.now()) ? loopRec.n : 0) + 1;
      if (loopsDone < settings.keyLoops) {
        await env.SCRIPTS.put(loopKey, JSON.stringify({
          n: loopsDone, expires: Date.now() + 2 * 3600e3
        }));
        return redirect('/key/' + slug + '?msg=loop&done=' + loopsDone +
          '&needed=' + settings.keyLoops, [
          'sp_start=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0'
        ]);
      }
      await env.SCRIPTS.delete(loopKey);
      const doneNonce = crypto.randomUUID().replaceAll('-', '').slice(0, 16);
      await env.SCRIPTS.put('cp:' + doneNonce, JSON.stringify({
        slug: slugLower, fp, expires: Date.now() + 15 * 60e3, used: false
      }));
      return redirect('/key/' + slug + '?done=1', [
        await signedCookie('sp_done', 'done', slugLower, secret, 900, fp, doneNonce),
        'sp_start=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0'
      ]);
    }
    // Key page render: figure out completion / waiting / setup state.
    let done = false, state = 'normal', sessionId = '';
    const msg = parsed.searchParams.get('msg') || '';
    if (found && !blocked && monetized(settings)) {
      if (strong && (active || parsed.searchParams.get('session') ||
          await readSessionCookie(req, secret))) {
        sessionId = parsed.searchParams.get('session') ||
          await readSessionCookie(req, secret) || '';
        if (settings.monetizeProvider === 'linkvertise' && !found.p.linkvertiseToken)
          state = 'setup';
        if (sessionId) {
          const bind = await sessionBind(env, req, sessionId, slugLower);
          if (bind.state === 'ok' && bind.rec.completedAt && !bind.rec.consumed) {
            done = true; state = 'normal';
          } else if (bind.state === 'ok' && msg === 'waiting') {
            state = 'waiting';
          } else if (bind.state !== 'ok') {
            sessionId = '';
          }
        } else if (msg === 'waiting') {
          state = 'normal';
        }
        if (msg === 'setup') state = 'setup';
      }
      if (!done) {
        // Checkpoint completion counts in fallback mode, and for
        // completions issued before strong mode activated.
        const comp = await completion(env, req, slugLower, secret);
        if (comp && (!active || !settings.lastPostbackAt ||
            comp.ts < settings.lastPostbackAt)) {
          done = true;
          if (state === 'waiting') state = 'normal';
        }
      }
    }
    return reply(200, keyPageHtml({
      slug, project: found ? found.p : null, settings, blocked,
      completed: done, msg, state, sessionId,
      loopDone: parseInt(parsed.searchParams.get('done') || '0', 10) || 0,
      loopNeeded: parseInt(parsed.searchParams.get('needed') || '0', 10) || 0,
      waitSec: Math.min(120, Math.max(0, parseInt(parsed.searchParams.get('wait') || '0', 10) || 0))
    }), 'text/html');
  }

  /* LootLabs postback: provider server confirmation (strong mode).
     URL shown in settings includes pid + per-project secret. */
  if (url === '/api/lootlabs/postback' && method === 'GET') {
    const text = t => reply(200, t, 'text/plain');
    const pid = parsed.searchParams.get('pid') || '';
    const project = /^[a-f0-9]{32}$/.test(pid) ? await getProject(env, pid) : null;
    if (!project) { console.log('lootlabs postback: unknown project'); return text('error: unknown project'); }
    const expected = await sign('lootlabs-postback.' + pid, secret);
    if (!timingSafeEqual(parsed.searchParams.get('secret') || '', expected)) {
      console.log('lootlabs postback: bad secret for', pid);
      return text('error: bad secret');
    }
    const clickId = parsed.searchParams.get('click_id') || '';
    const uniqueId = parsed.searchParams.get('unique_id') || '';
    const postbackIp = parsed.searchParams.get('ip') || '';
    const rec = await getKeySession(env, clickId);
    if (!rec || rec.projectId !== pid) {
      console.log('lootlabs postback: unknown session');
      return text('error: unknown session');
    }
    if (rec.consumed || rec.expires <= Date.now()) {
      console.log('lootlabs postback: session consumed/expired');
      return text('error: session expired');
    }
    if (rec.completedAt) return text('ok: already confirmed');
    // loops: each confirmed task counts one loop
    if (!uniqueId) return text('error: missing unique_id');
    const uidKey = 'lluid:' + await sha256hex(uniqueId);
    if (await env.SCRIPTS.get(uidKey)) {
      console.log('lootlabs postback: replayed unique_id');
      return text('error: duplicate');
    }
    if (!postbackIp || await ipHashOf(postbackIp) !== rec.ipHash) {
      console.log('lootlabs postback: ip mismatch');
      return text('error: ip mismatch');
    }
    rec.loopsDone = (rec.loopsDone || 0) + 1;
    if (rec.loopsDone >= (rec.loopsNeeded || 1)) rec.completedAt = Date.now();
    rec.uniqueId = uniqueId;
    await putKeySession(env, clickId, rec);
    await env.SCRIPTS.put(uidKey, JSON.stringify({ pid, at: Date.now() }));
    project.lastPostbackAt = Date.now();
    await putProject(env, pid, project);
    return text('ok');
  }

  /* Key session status for the waiting key page (polling). */
  if (url === '/api/key/session' && method === 'GET') {
    const slug = parsed.searchParams.get('slug') || '';
    const sid = parsed.searchParams.get('session') || '';
    const bind = await sessionBind(env, req, sid, slug.toLowerCase());
    if (bind.state === 'missing')
      return reply(200, { ok: false, status: 'missing' });
    if (bind.state === 'expired')
      return reply(200, { ok: false, status: 'expired' });
    if (bind.state === 'mismatch')
      return reply(200, { ok: false, status: 'mismatch' });
    if (bind.rec.consumed)
      return reply(200, { ok: false, status: 'consumed' });
    return reply(200, {
      ok: true,
      status: bind.rec.completedAt ? 'completed' : 'waiting'
    });
  }

  if (!url.startsWith('/api/')) return reply(404, { error: 'Not found.' });
  /* CSRF: cookie is SameSite=Lax (so Get Key task returns keep the session), and any cross-origin mutation
     that still arrives (Origin/Referer present and foreign, or
     Sec-Fetch-Site: cross-site) is refused. No-Origin API clients
     (tests, tools) carry no ambient cookie authority to abuse. */
  if (method !== 'GET' && !url.startsWith('/api/webhooks/')) {
    const reqOrigin = req.headers.get('origin');
    const referer = req.headers.get('referer');
    let foreign = req.headers.get('sec-fetch-site') === 'cross-site';
    if (reqOrigin && reqOrigin !== origin) foreign = true;
    if (!reqOrigin && referer) {
      try { if (new URL(referer).origin !== origin) foreign = true; }
      catch (e) { foreign = true; }
    }
    if (foreign) return reply(403, { error: 'Cross-site request blocked.' });
  }
  if (method !== 'GET' && method !== 'DELETE' && !(req.headers.get('content-type') || '').startsWith('application/json'))
    return reply(415, { error: 'JSON required.' });
  /* Body size cap: 64 KB normally, ~1.1 MB for script save/publish
     (500k-char source). Oversized bodies never reach JSON parsing. */
  let body = {}, rawText = '';
  if (method !== 'GET') {
    const cap = /^\/api\/projects\/[a-f0-9]{32}$/.test(url) && method === 'PUT'
      ? 5500000 : ((url === '/api/chat' || url === '/api/chat/upload' || url === '/api/profile/raw-blocker/upload') && method === 'POST' ? 5600000 : (url === '/api/profile/pfp' && method === 'POST' ? 1600000 : 65536));
    const declared = Number(req.headers.get('content-length') || 0);
    if (declared > cap)
      return reply(413, { error: 'Request too large.' });
    const text = await req.text().catch(() => '');
    rawText = text;
    if (text.length > cap)
      return reply(413, { error: 'Request too large.' });
    try { body = text ? JSON.parse(text) : {}; } catch (e) { body = {}; }
    if (!body || typeof body !== 'object' || Array.isArray(body)) body = {};
  }
  const ip = clientIp(req);


  /* Auto payment webhooks. Premium is granted ONLY after the
     gateway confirms real payment here (signature verified),
     never from a screenshot or the buyer's browser. */
  if (url === '/api/webhooks/paymongo' && method === 'POST') {
    const secretKey = env.PAYMONGO_WEBHOOK_SECRET;
    if (!secretKey) return reply(503, { error: 'PayMongo webhook not configured.' });
    const sigHeader = req.headers.get('paymongo-signature') || '';
    const parts = Object.fromEntries(sigHeader.split(',').map(s => {
      const i = s.indexOf('='); return [s.slice(0, i).trim(), s.slice(i + 1).trim()];
    }));
    if (!parts.t || !(parts.te || parts.li))
      return reply(400, { error: 'Bad signature.' });
    if (Math.abs(Date.now() / 1000 - Number(parts.t)) > 600)
      return reply(400, { error: 'Stale webhook.' });
    const key = await crypto.subtle.importKey('raw',
      new TextEncoder().encode(secretKey),
      { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
    const mac = await crypto.subtle.sign('HMAC', key,
      new TextEncoder().encode(parts.t + '.' + rawText));
    const expected = [...new Uint8Array(mac)]
      .map(b => b.toString(16).padStart(2, '0')).join('');
    if (!timingSafeEqual(expected, parts.li || '') &&
        !timingSafeEqual(expected, parts.te || ''))
      return reply(401, { error: 'Invalid signature.' });
    const event = body && body.data && body.data.attributes;
    if (event && event.type === 'checkout_session.payment.paid') {
      const session = event.data && event.data.attributes;
      const orderId = session && session.metadata && session.metadata.orderId;
      const order = orderId
        ? JSON.parse(await env.SCRIPTS.get('order:' + orderId) || 'null') : null;
      if (order && order.provider === 'gcash') {
        const paid = (session.payments || []).some(pay =>
          pay.attributes && pay.attributes.status === 'paid' &&
          pay.attributes.amount >= Math.round(order.amount * 100));
        if (paid) await grantPremium(env, order);
      }
    }
    return reply(200, { ok: true });
  }
  if (url === '/api/webhooks/paypal' && method === 'POST') {
    if (!paypalConfigured(env) || !env.PAYPAL_WEBHOOK_ID)
      return reply(503, { error: 'PayPal webhook not configured.' });
    try {
      const { base, token } = await paypalToken(env);
      const verify = await fetch(base + '/v1/notifications/verify-webhook-signature', {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          auth_algo: req.headers.get('paypal-auth-algo'),
          cert_url: req.headers.get('paypal-cert-url'),
          transmission_id: req.headers.get('paypal-transmission-id'),
          transmission_sig: req.headers.get('paypal-transmission-sig'),
          transmission_time: req.headers.get('paypal-transmission-time'),
          webhook_id: env.PAYPAL_WEBHOOK_ID,
          webhook_event: body
        })
      });
      const verdict = await verify.json().catch(() => ({}));
      if (verdict.verification_status !== 'SUCCESS')
        return reply(401, { error: 'Invalid signature.' });
    } catch (e) { return reply(502, { error: 'Verification failed.' }); }
    if (body.event_type === 'PAYMENT.CAPTURE.COMPLETED' && body.resource) {
      const orderId = body.resource.custom_id;
      const order = orderId
        ? JSON.parse(await env.SCRIPTS.get('order:' + orderId) || 'null') : null;
      const amount = body.resource.amount || {};
      if (order && order.provider === 'paypal' &&
          amount.currency_code === 'PHP' &&
          Number(amount.value) >= order.amount)
        await grantPremium(env, order);
    }
    return reply(200, { ok: true });
  }

  if (url === '/api/config' && method === 'GET') {
    const g = await globalSettings(env);
    return reply(200, { allowSignup: g.allowSignup });
  }

  /* Simple registration: username + password -> free account +
     auto-login. No email, no verification code (owner choice).
     Controlled by the admin Public signup toggle. Old email-code
     endpoints return 410; existing email accounts still log in. */
  if ((url === '/api/register' || url.startsWith('/api/register/')) && method === 'POST') {
    const g = await globalSettings(env);
    if (!g.allowSignup)
      return reply(403, { error: 'Public signup is closed right now. Contact the owner for access.' });
    // Owner (valid admin session) is exempt from 1-device + VPN
    // limits so they can create unlimited test accounts.
    const reqAuth = await authUser(req, env, secret);
    const ownerExempt = !!(reqAuth && reqAuth.role === 'admin');
    if (url === '/api/register/device-status') {
      if (!ownerExempt && await windowHit(env,
          'devstat:' + (await sha256hex(ip)).slice(0, 16), 120, 15 * 60e3))
        return reply(429, { error: 'Too many tries. Wait a few minutes.' });
      if (!validDeviceId(body.deviceId))
        return reply(400, { error: 'Could not identify this device.' });
      if (ownerExempt) return reply(200, { hasAccount: false, ownerExempt: true });
      const owner = await deviceIndex(env, await deviceHashOf(body.deviceId, secret));
      return reply(200, { hasAccount: !!(owner && owner.username && !owner.pending) });
    }
    if (url !== '/api/register')
      return reply(410, { error: 'That signup step no longer exists. Create your account with just a username + password.' });
    const username = String(body.username || '').toLowerCase();
    const password = String(body.password || '');
    if (!/^[a-z0-9_]{3,20}$/.test(username))
      return reply(400, { error: 'Username: 3 to 20 letters, numbers or _.' });
    if (RESERVED_NAMES.has(username))
      return reply(409, { error: 'That username is reserved. Pick another.' });
    if (password.length < 8 || password.length > 100)
      return reply(400, { error: 'Password must be 8 to 100 characters.' });
    if (password.toLowerCase() === username)
      return reply(400, { error: 'Password cannot be your username.' });
    // Spam-account brake per IP (owner exempt; generous for shared
    // mobile-carrier IPs, device rule is the real 1-account lock).
    if (!ownerExempt && await windowHit(env,
        'reg:' + (await sha256hex(ip)).slice(0, 16), 30, 3600e3))
      return reply(429, { error: 'Too many signups from this connection. Wait an hour and try again.' });
    if (!ownerExempt && !validDeviceId(body.deviceId))
      return reply(400, { error: 'Could not identify this device. Refresh the page and try again.' });
    const devHash = ownerExempt ? null
      : await deviceHashOf(body.deviceId, secret);
    if (!ownerExempt) {
      const devOwner = await deviceIndex(env, devHash);
      if (devOwner && devOwner.username && !devOwner.pending)
        return reply(409, { error: DEVICE_TAKEN });
      if (await vpnBlocked(env, ip))
        return reply(403, { error: VPN_ERROR });
    }
    if (await getUser(env, username))
      return reply(409, { error: 'That username is already taken. Try logging in.' });
    const salt = crypto.randomUUID();
    const record = {
      salt, hash: await hashPassword(password, salt), role: 'user',
      displayName: username, email: null, emailVerified: false,
      plan: 'free', created: Date.now(),
      createdBy: ownerExempt ? 'admin-register' : 'signup',
      expiresAt: null, banned: false, sessionVersion: 1, note: '',
      ...(devHash ? { deviceHash: devHash, deviceBoundAt: Date.now() } : {})
    };
    await putUser(env, username, record);
    if (devHash)
      await env.SCRIPTS.put(deviceIndexKey(devHash),
        JSON.stringify({ username }));
    const auth = { username, record, role: 'user', displayName: username, version: 1 };
    return reply(201, meOf(auth), undefined, {
      'Set-Cookie': await issueSession(env, username, record, secret)
    });
  }

  /* In-game key verification. Key errors return 200 with ok:false so
     executors using plain HttpGet (which throws on error statuses)
     can still read and show the message. */
  if (url === '/api/key/verify' && method === 'GET') {
    // No UA allowlist here: executor request() sends non-Roblox UAs
    // (Delta/Fluxus/empty) and the valid key + rate limit + failure
    // lockout is the credential. Only obvious browsers are blocked.
    const browserReq = req.headers.has('sec-fetch-mode') ||
      (req.headers.get('accept') || '').includes('text/html');
    if (browserReq) return reply(404, 'Script not exist', 'text/plain');
    const fmtText = parsed.searchParams.get('fmt') === 'text';
    const vErr = (message, extra = {}) => fmtText
      ? reply(200, 'ERR\n' + message, 'text/plain')
      : reply(200, { ok: false, error: message, ...extra });
    if (await limited(env, 'v:' + ip, 60))
      return fmtText
        ? reply(200, 'ERR\nToo many tries. Wait a few minutes.', 'text/plain')
        : reply(429, { ok: false, error: 'Too many tries. Wait a few minutes.' });
    const slug = parsed.searchParams.get('slug') || '';
    const found = await resolveSlug(env, slug);
    if (!found || found.p.published === null)
      return vErr('Script not found.');
    const vSettings = settingsOf(found.p);
    if (!vSettings.keySystem)
      return vErr('This script does not need a key.');
    if (await ownerBlocked(env, found.p.owner))
      return vErr('This script is unavailable. The owner account is banned or expired.');
    // Failure lockout per key + IP: 10 fails locks verify for 15 minutes.
    const suppliedHash = await sha256hex(normalizeKey(parsed.searchParams.get('key') || ''));
    const failStoreKey = 'vf:' + suppliedHash.slice(0, 16) + ':' + (await sha256hex(ip)).slice(0, 16);
    const failRec = JSON.parse(await env.SCRIPTS.get(failStoreKey) || 'null');
    if (failRec && failRec.until > Date.now() && failRec.n >= 10)
      return vErr('Too many wrong tries for this key. Wait 15 minutes and try again.');
    const noteFail = async () => {
      let f = JSON.parse(await env.SCRIPTS.get(failStoreKey) || 'null');
      if (!f || f.until < Date.now()) f = { n: 0, until: Date.now() + 15 * 60e3 };
      f.n++;
      await env.SCRIPTS.put(failStoreKey, JSON.stringify(f));
    };
    // Strict 1 key = 1 device: no device ID, no script. Ever.
    const hwid = String(parsed.searchParams.get('hwid') || '').trim().slice(0, 128);
    if (hwid.length < 6) {
      await noteFail();
      return vErr('This key is locked to 1 device, but your executor did not provide a device ID. Use a supported executor.');
    }
    const foundKey = await findKey(env, parsed.searchParams.get('key') || '');
    if (!foundKey || foundKey.rec.projectId !== found.id) {
      await noteFail();
      return vErr('Invalid key. Check the key and try again.');
    }
    const rec = foundKey.rec;
    if (rec.revoked) {
      await noteFail();
      return vErr('This key was revoked. Tap Get Key for a new one.');
    }
    if (rec.expiresAt !== null && rec.expiresAt <= Date.now()) {
      await noteFail();
      return vErr('Key expired — tap Get Key to renew.', { expired: true });
    }
    if (rec.hwid && rec.hwid !== hwid) {
      rec.hwidMismatchCount = (rec.hwidMismatchCount || 0) + 1;
      rec.lastMismatchAt = Date.now();
      await env.SCRIPTS.put('k:' + foundKey.hash, JSON.stringify(rec));
      await noteFail();
      return vErr('This key is already used on another device. Ask the creator to reset it.');
    }
    if (!rec.hwid) rec.hwid = hwid; // first device binds, forever (until creator resets)
    rec.verifyCount = (rec.verifyCount || 0) + 1;
    rec.lastVerifyAt = Date.now();
    rec.lastIpMasked = maskIp(ip);
    if (!rec.watermark) rec.watermark = await watermarkOf(foundKey.hash, rec);
    await env.SCRIPTS.put('k:' + foundKey.hash, JSON.stringify(rec));
    const vPlayer = cleanPlayer(parsed.searchParams.get('player'));
    const vUid = String(parsed.searchParams.get('uid') || '').replace(/[^0-9]/g, '').slice(0, 20);
    await recordUse(env, found.id, 'Ran script (key verified)',
      (vPlayer ? '@' + vPlayer + (vUid && vUid !== '0' ? ' (' + vUid + ')' : '') + ' · ' : '') +
      'Key SLIME-••••-••••-' + (rec.last4 || '????'), ip);
    await env.SCRIPTS.delete(failStoreKey);
    if (vSettings.highProtection) {
      const loader = protectedLoader(found.p.published, rec.watermark);
      if (fmtText) return reply(200, 'OK\n' + loader, 'text/plain');
      return reply(200, {
        ok: true, protected: true, loader,
        expiresAt: rec.expiresAt, duration: rec.duration
      });
    }
    if (fmtText) return reply(200, 'OK\n' + found.p.published, 'text/plain');
    return reply(200, { ok: true, code: found.p.published, expiresAt: rec.expiresAt, duration: rec.duration });
  }

  /* Key status for the key page (renew UX). Never returns code. */
  if (url === '/api/key/status' && method === 'POST') {
    if (await limited(env, 'ks:' + ip, 60))
      return reply(429, { ok: false, error: 'Too many tries. Wait a few minutes.' });
    const found = await resolveSlug(env, String(body.slug || ''));
    if (!found) return reply(404, { ok: false, error: 'Script not found.' });
    if (await ownerBlocked(env, found.p.owner))
      return reply(200, { ok: false, status: 'blocked' });
    const foundKey = await findKey(env, body.key || '');
    if (!foundKey || foundKey.rec.projectId !== found.id)
      return reply(200, { ok: false, status: 'invalid' });
    return reply(200, {
      ok: true, status: keyStatusOf(foundKey.rec),
      expiresAt: foundKey.rec.expiresAt, duration: foundKey.rec.duration
    });
  }

  /* Create or renew a key from the key page. */
  if (url === '/api/key/create' && method === 'POST') {
    const slug = String(body.slug || '');
    const found = await resolveSlug(env, slug);
    if (!found || found.p.published === null)
      return reply(404, { ok: false, error: 'Script not found.' });
    const settings = settingsOf(found.p);
    if (!settings.keySystem)
      return reply(400, { ok: false, error: 'This script does not need a key.' });
    if (await ownerBlocked(env, found.p.owner))
      return reply(403, { ok: false, error: 'This script is unavailable. The owner account is banned or expired.' });
    if (await vpnBlocked(env, ip))
      return reply(403, { ok: false, error: VPN_ERROR });
    if (await limited(env, 'kc:' + ip, 20))
      return reply(429, { ok: false, error: 'Too many keys created. Wait 15 minutes.' });
    // Validate a renew target before consuming the task completion.
    let renew = null;
    if (body.existingKey) {
      renew = await findKey(env, body.existingKey);
      if (!renew || renew.rec.projectId !== found.id)
        return reply(400, { ok: false, error: 'That key was not found for this script. Clear the box to create a new key.' });
      if (renew.rec.revoked)
        return reply(400, { ok: false, error: 'This key was revoked and cannot be renewed. Clear the box to create a new key.' });
    }
    // Validate (but do not consume) the task completion first, so a
    // replayed/invalid completion is a clear 403, not a cooldown error.
    let doneComp = null, strongSession = null;
    if (monetized(settings)) {
      // Checkpoint completion is accepted while LootLabs strong mode
      // is still pending its first postback (fallback), and for
      // completions issued before activation. Once a postback has
      // been received, only provider-confirmed sessions count.
      const comp = await completion(env, req, slug.toLowerCase(), secret);
      if (comp && (!strongActive(settings) || !settings.lastPostbackAt ||
          comp.ts < settings.lastPostbackAt)) {
        doneComp = comp;
      } else if (strongMode(settings)) {
        const sid = String(body.session || '') || await readSessionCookie(req, secret) || '';
        const bind = sid
          ? await sessionBind(env, req, sid, slug.toLowerCase())
          : { state: 'missing', rec: null };
        if (bind.state === 'mismatch')
          return reply(403, { ok: false, error: 'This task was started on a different device or connection. Tap Get Key and do the task on this device.' });
        if (bind.state === 'expired')
          return reply(403, { ok: false, error: 'That task session expired. Tap Get Key to start again.' });
        if (bind.state !== 'ok' || !bind.rec.completedAt || bind.rec.consumed ||
            bind.rec.projectId !== found.id)
          return reply(403, { ok: false, error: 'Task not confirmed yet. Complete the real task — bypass links do not work — then create your key.' });
        strongSession = { id: sid, rec: bind.rec };
      } else {
        return reply(403, { ok: false, error: 'Complete the task first, then create your key.' });
      }
    }
    // Anti-bypass create limits for NEW keys (renewals are exempt):
    // max 1 per IP per project per 10 minutes, max 3 per 24 hours.
    let createLogKey = null, createLog = [];
    if (!renew) {
      createLogKey = 'kcl:' + (await sha256hex(ip)).slice(0, 16) + ':' + found.id;
      createLog = (JSON.parse(await env.SCRIPTS.get(createLogKey) || '[]'))
        .filter(t => Date.now() - t < 24 * 3600e3);
      const last = createLog[createLog.length - 1];
      if (last && Date.now() - last < 10 * 60e3)
        return reply(429, { ok: false, error: 'You just created a key for this script. Wait ' +
          Math.ceil((10 * 60e3 - (Date.now() - last)) / 60e3) + ' more minute(s), or renew your existing key.' });
      if (createLog.length >= 3)
        return reply(429, { ok: false, error: 'Key limit reached for today (3 new keys). Renew your existing key instead, or come back tomorrow.' });
    }
    const duration = settings.keyDuration;
    if (renew && renew.rec.expiresAt === null)
      return reply(200, {
        ok: true, key: normalizeKey(body.existingKey), expiresAt: null,
        duration: renew.rec.duration, renewed: false,
        message: 'Your key is already permanent. No need to renew.'
      });
    const extra = {};
    if (strongSession) {
      strongSession.rec.consumed = true;
      strongSession.rec.consumedAt = Date.now();
      await putKeySession(env, strongSession.id, strongSession.rec);
      extra['Set-Cookie'] = 'sp_session=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0';
    }
    if (doneComp) {
      await env.SCRIPTS.put('c:' + doneComp.nonce, String(Date.now())); // single-use
      await env.SCRIPTS.delete('cp:' + doneComp.nonce);
      extra['Set-Cookie'] = 'sp_done=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0';
    }
    if (renew) {
      const rec = renew.rec;
      rec.expiresAt = Math.max(Date.now(), rec.expiresAt) + DUR_MS[duration];
      rec.duration = duration;
      rec.renewedAt = Date.now();
      await env.SCRIPTS.put('k:' + renew.hash, JSON.stringify(rec));
      return reply(200, {
        ok: true, key: normalizeKey(body.existingKey), expiresAt: rec.expiresAt,
        duration, renewed: true
      }, 'application/json', extra);
    }
    const { key, rec } = await storeKey(env, found.id, found.p, duration,
      monetized(settings) ? 'task' : 'free');
    if (createLogKey) {
      createLog.push(Date.now());
      await env.SCRIPTS.put(createLogKey, JSON.stringify(createLog));
    }
    return reply(201, { ok: true, key, expiresAt: rec.expiresAt, duration, renewed: false },
      'application/json', extra);
  }

  if (url === '/api/signup' && method === 'POST') {
    // Legacy alias closed: registration is /api/register.
    const g = await globalSettings(env);
    if (!g.allowSignup)
      return reply(403, { error: 'Accounts are created by the admin. Contact the owner to buy access.' });
    return reply(400, { error: 'Create your account with just a username + password on the login page.' });
  }
  if (url === '/api/login' && method === 'POST') {
    const identifier = String(body.username || body.email || '').trim().toLowerCase();
    const password = String(body.password || '');
    let user = identifier;
    if (identifier.includes('@')) {
      // Email login: resolve through the email index. Unknown email
      // still gets the generic error below (no enumeration).
      user = (await env.SCRIPTS.get(emailKey(normEmail(identifier)))) || '';
    }
    // Lockout: 10 failed logins per IP + account in 15 minutes.
    const failKey = 'lf:' + (await sha256hex(ip + '|' + identifier)).slice(0, 24);
    const failIpKey = 'lfip:' + (await sha256hex(ip)).slice(0, 16);
    if (await windowCheck(env, failKey, 10) || await windowCheck(env, failIpKey, 100))
      return reply(429, { error: 'Too many failed logins. Wait 15 minutes and try again.' });
    const fail = async () => {
      await windowNote(env, failKey, 15 * 60e3);
      await windowNote(env, failIpKey, 15 * 60e3);
      return reply(401, { error: 'Wrong username/email or password.' });
    };
    if (!/^[a-z0-9_]{3,20}$/.test(user)) return fail();
    let record = await getUser(env, user);
    let ok = false;
    if (user === 'admin' && env.ADMIN_PASSWORD && timingSafeEqual(await sign(password, secret), await sign(secret, secret))) {
      ok = true; // legacy recovery login (ADMIN_PASSWORD env, optional)
    } else if (user === ADMIN_SEED.username && !record) {
      const seed = seedCreds(env);
      if (timingSafeEqual(await hashPassword(password, seed.salt), seed.hash)) {
        record = {
          salt: seed.salt, hash: seed.hash, role: 'admin', displayName: ADMIN_SEED.displayName,
          created: Date.now(), createdBy: 'seed', expiresAt: null, banned: false,
          sessionVersion: 1, note: ''
        };
        await putUser(env, user, record);
        ok = true;
      }
    } else if (record && record.salt && record.hash) {
      ok = timingSafeEqual(await hashPassword(password, record.salt), record.hash);
    } else {
      // Unknown account: burn the same PBKDF2 work so response timing
      // does not reveal whether the username/email exists.
      await hashPassword(password, 'slime-dummy-salt');
    }
    if (!ok) return fail();
    const state = accountState(user, record);
    if (state === 'banned') return reply(403, { error: 'Account banned. Contact the owner.' });
    if (state === 'expired') return reply(403, { error: 'Account expired — contact the owner to renew.' });
    if (roleOf(user, record) !== 'admin') {
      if (await vpnBlocked(env, ip))
        return reply(403, { error: VPN_ERROR });
      if (!validDeviceId(body.deviceId))
        return reply(403, { error: 'Could not identify this device. Refresh the page and try again.' });
      const devHash = await deviceHashOf(body.deviceId, secret);
      if (record && record.deviceHash) {
        if (!timingSafeEqual(record.deviceHash, devHash))
          return reply(403, { error: DEVICE_LOCKED });
      } else if (record) {
        // Existing account: bind to this first device after update,
        // unless the device already owns a different account.
        const owner = await deviceIndex(env, devHash);
        if (owner && owner.username !== user)
          return reply(409, { error: DEVICE_TAKEN });
        record.deviceHash = devHash;
        record.deviceBoundAt = Date.now();
        await putUser(env, user, record);
        await env.SCRIPTS.put(deviceIndexKey(devHash),
          JSON.stringify({ username: user }));
      }
    }
    const auth = {
      username: user, record, role: roleOf(user, record),
      displayName: displayOf(user, record),
      version: record && record.sessionVersion ? record.sessionVersion : 1
    };
    return reply(200, meOf(auth), undefined, {
      'Set-Cookie': await issueSession(env, user, record, secret)
    });
  }

  /* Guest Premium purchase: pay first (GCash/PayPal in PHP),
     then create your Premium account with the claim link the
     checkout returns to. Claim token is stored only as a hash. */
  if (url === '/api/premium/guest-status' && method === 'GET') {
    const g = await globalSettings(env);
    return reply(200, {
      monthlyPhp: g.premiumMonthlyPhp, permPhp: g.premiumPermPhp,
      paypal: paypalConfigured(env), gcash: paymongoConfigured(env)
    });
  }
  if (url === '/api/premium/guest-checkout' && method === 'POST') {
    if (await limited(env, 'gbuy:' + ip, 20))
      return reply(429, { error: 'Too many checkout tries. Wait a few minutes.' });
    const provider = String(body.provider || '');
    const plan = body.plan === 'monthly' ? 'monthly' : 'permanent';
    const g = await globalSettings(env);
    const claim = crypto.randomUUID().replaceAll('-', '') +
      crypto.randomUUID().replaceAll('-', '');
    const order = {
      id: crypto.randomUUID().replaceAll('-', ''), user: null,
      provider, plan, status: 'pending', created: Date.now(),
      amount: plan === 'monthly' ? g.premiumMonthlyPhp : g.premiumPermPhp,
      currency: 'PHP', claimHash: await sha256hex(claim)
    };
    const back = origin + '/?premium=claim&order=' + order.id + '&claim=' + claim;
    try {
      if (provider === 'paypal') {
        if (!paypalConfigured(env))
          return reply(503, { error: 'PayPal is not set up yet. Ask the owner.' });
        const { base, token } = await paypalToken(env);
        const res = await fetch(base + '/v2/checkout/orders', {
          method: 'POST',
          headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            intent: 'CAPTURE',
            purchase_units: [{
              custom_id: order.id,
              description: 'Slime Protect Premium (' +
                (plan === 'monthly' ? '1 month' : 'permanent') + ')',
              amount: { currency_code: 'PHP', value: order.amount.toFixed(2) }
            }],
            application_context: {
              return_url: back, cancel_url: origin + '/?premium=cancelled',
              user_action: 'PAY_NOW'
            }
          })
        });
        const data = await res.json().catch(() => ({}));
        const approve = (data.links || []).find(l => l.rel === 'approve');
        if (!res.ok || !approve) throw new Error('PayPal checkout failed');
        order.providerId = data.id;
        await env.SCRIPTS.put('order:' + order.id, JSON.stringify(order));
        return reply(200, { checkoutUrl: approve.href });
      }
      if (provider === 'gcash') {
        if (!paymongoConfigured(env))
          return reply(503, { error: 'GCash auto payment is not set up yet. Ask the owner.' });
        const res = await fetch('https://api.paymongo.com/v1/checkout_sessions', {
          method: 'POST',
          headers: {
            Authorization: 'Basic ' + btoa(env.PAYMONGO_SECRET_KEY + ':'),
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ data: { attributes: {
            line_items: [{
              name: 'Slime Protect Premium (' +
                (plan === 'monthly' ? '1 month' : 'permanent') + ')',
              amount: Math.round(order.amount * 100), currency: 'PHP', quantity: 1
            }],
            payment_method_types: ['gcash', 'paymaya', 'qrph', 'card'],
            description: 'Premium account (create after payment)',
            metadata: { orderId: order.id, username: 'guest' },
            success_url: back, cancel_url: origin + '/?premium=cancelled'
          } } })
        });
        const data = await res.json().catch(() => ({}));
        const checkoutUrl = data.data && data.data.attributes &&
          data.data.attributes.checkout_url;
        if (!res.ok || !checkoutUrl) throw new Error('GCash checkout failed');
        order.providerId = data.data.id;
        await env.SCRIPTS.put('order:' + order.id, JSON.stringify(order));
        return reply(200, { checkoutUrl });
      }
      return reply(400, { error: 'Pick PayPal or GCash.' });
    } catch (e) {
      return reply(502, { error: 'Checkout failed. Try again in a minute.' });
    }
  }
  if (url === '/api/premium/claim-status' && method === 'POST') {
    const order = await claimOrder(env, body);
    if (!order) return reply(404, { error: 'Payment link not found.' });
    // PayPal guest: capture on return if not yet paid.
    if (order.status !== 'paid' && order.provider === 'paypal' && order.providerId) {
      try {
        const { base, token } = await paypalToken(env);
        const res = await fetch(base + '/v2/checkout/orders/' +
          order.providerId + '/capture', {
          method: 'POST',
          headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' }
        });
        const data = await res.json().catch(() => ({}));
        const capture = data.purchase_units && data.purchase_units[0] &&
          data.purchase_units[0].payments && data.purchase_units[0].payments.captures &&
          data.purchase_units[0].payments.captures[0];
        if (data.status === 'COMPLETED' && capture &&
            capture.status === 'COMPLETED' && capture.amount &&
            capture.amount.currency_code === 'PHP' &&
            Number(capture.amount.value) >= order.amount)
          await grantPremium(env, order);
      } catch (e) { /* webhook may still confirm */ }
    }
    const fresh = JSON.parse(await env.SCRIPTS.get('order:' + order.id) || 'null');
    return reply(200, {
      paid: !!(fresh && fresh.status === 'paid'),
      claimed: !!(fresh && fresh.claimedBy), plan: order.plan
    });
  }
  if (url === '/api/premium/claim' && method === 'POST') {
    const order = await claimOrder(env, body);
    if (!order) return reply(404, { error: 'Payment link not found.' });
    if (order.status !== 'paid')
      return reply(402, { error: 'Payment not confirmed yet. Wait a minute and try again.' });
    if (order.claimedBy)
      return reply(409, { error: 'This payment already created an account. Log in instead.' });
    const username = String(body.username || '').trim().toLowerCase();
    const password = String(body.password || '');
    if (!/^[a-z0-9_]{3,20}$/.test(username))
      return reply(400, { error: 'Username must be 3-20 letters, numbers or _.' });
    if (password.length < 8 || password.length > 100)
      return reply(400, { error: 'Password must be 8 to 100 characters.' });
    if (await getUser(env, username))
      return reply(409, { error: 'That username is already taken. Pick another.' });
    const salt = crypto.randomUUID();
    const record = {
      salt, hash: await hashPassword(password, salt), role: 'user',
      displayName: username, email: null, emailVerified: false,
      plan: 'premium', created: Date.now(), createdBy: 'premium-claim',
      expiresAt: order.plan === 'monthly' ? Date.now() + 30 * 86400e3 : null,
      banned: false, sessionVersion: 1, note: '',
      premiumSince: Date.now(), premiumOrder: order.id
    };
    await putUser(env, username, record);
    order.claimedBy = username;
    await env.SCRIPTS.put('order:' + order.id, JSON.stringify(order));
    const auth = { username, record, role: 'user', displayName: username, version: 1 };
    return reply(201, meOf(auth), undefined, {
      'Set-Cookie': await issueSession(env, username, record, secret)
    });
  }

  const auth = await authUser(req, env, secret);
  if (!auth) return reply(401, { error: 'Log in first.' });
  const user = auth.username;
  const isAdmin = auth.role === 'admin';
  // Projects made before accounts existed have no owner and belong to admin.
  const mine = p => isAdmin || p.owner === user;

  if (url === '/api/me' && method === 'GET') return reply(200, meOf(auth));

  if (url === '/api/logout' && method === 'POST') {
    if (auth.record && Array.isArray(auth.record.sessions)) {
      const jtiHash = (await sha256hex(auth.jti || '')).slice(0, 32);
      auth.record.sessions = auth.record.sessions.filter(x => x && x.h !== jtiHash);
      await putUser(env, user, auth.record);
    }
    return reply(200, {}, undefined, {
      'Set-Cookie': 'sid=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0'
    });
  }





  /* Buy Premium (auto payment): PayPal (USD) or GCash via
     PayMongo (PHP). Server sets the price; gateway webhook
     grants Premium after verified payment. */
  if (url === '/api/premium/status' && method === 'GET') {
    const g = await globalSettings(env);
    return reply(200, {
      premium: isPremium(auth.role, auth.record),
      monthlyPhp: g.premiumMonthlyPhp, permPhp: g.premiumPermPhp,
      pricePhp: g.premiumMonthlyPhp,
      paypal: paypalConfigured(env), gcash: paymongoConfigured(env),
      robux: !!(g.robuxGamepassId || g.robuxMonthlyGamepassId),
      robuxMonthly: !!g.robuxMonthlyGamepassId, robuxPerm: !!g.robuxGamepassId,
      robuxMonthlyPrice: g.robuxMonthlyPrice, robuxPermPrice: g.robuxPermPrice
    });
  }
  if (url === '/api/premium/checkout' && method === 'POST') {
    if (auth.record && auth.record.plan === 'premium' &&
        (auth.record.expiresAt === null || auth.record.expiresAt === undefined))
      return reply(400, { error: 'You already have permanent Premium.' });
    if (await limited(env, 'buy:' + user, 20))
      return reply(429, { error: 'Too many checkout tries. Wait a few minutes.' });
    const provider = String(body.provider || '');
    const plan = body.plan === 'monthly' ? 'monthly' : 'permanent';
    const g = await globalSettings(env);
    const order = {
      id: crypto.randomUUID().replaceAll('-', ''), user, provider, plan,
      status: 'pending', created: Date.now(),
      amount: plan === 'monthly' ? g.premiumMonthlyPhp : g.premiumPermPhp,
      currency: 'PHP'
    };
    try {
      if (provider === 'paypal') {
        if (!paypalConfigured(env))
          return reply(503, { error: 'PayPal is not set up yet. Ask the owner.' });
        const { base, token } = await paypalToken(env);
        const res = await fetch(base + '/v2/checkout/orders', {
          method: 'POST',
          headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            intent: 'CAPTURE',
            purchase_units: [{
              custom_id: order.id,
              description: 'Slime Protect Premium (' + (plan === 'monthly' ? '1 month' : 'permanent') + ') for @' + user,
              amount: { currency_code: 'PHP', value: order.amount.toFixed(2) }
            }],
            application_context: {
              return_url: origin + '/?premium=paypal-return',
              cancel_url: origin + '/?premium=cancelled',
              user_action: 'PAY_NOW'
            }
          })
        });
        const data = await res.json().catch(() => ({}));
        const approve = (data.links || []).find(l => l.rel === 'approve');
        if (!res.ok || !approve) throw new Error('PayPal checkout failed');
        order.providerId = data.id;
        await env.SCRIPTS.put('order:' + order.id, JSON.stringify(order));
        return reply(200, { checkoutUrl: approve.href, orderId: order.id });
      }
      if (provider === 'gcash') {
        if (!paymongoConfigured(env))
          return reply(503, { error: 'GCash auto payment is not set up yet. Ask the owner.' });
        const res = await fetch('https://api.paymongo.com/v1/checkout_sessions', {
          method: 'POST',
          headers: {
            Authorization: 'Basic ' + btoa(env.PAYMONGO_SECRET_KEY + ':'),
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ data: { attributes: {
            line_items: [{
              name: 'Slime Protect Premium (' + (plan === 'monthly' ? '1 month' : 'permanent') + ')',
              amount: Math.round(order.amount * 100), currency: 'PHP', quantity: 1
            }],
            payment_method_types: ['gcash', 'paymaya', 'qrph', 'card'],
            description: 'Premium for @' + user,
            metadata: { orderId: order.id, username: user },
            success_url: origin + '/?premium=success',
            cancel_url: origin + '/?premium=cancelled'
          } } })
        });
        const data = await res.json().catch(() => ({}));
        const checkoutUrl = data.data && data.data.attributes &&
          data.data.attributes.checkout_url;
        if (!res.ok || !checkoutUrl) throw new Error('GCash checkout failed');
        order.providerId = data.data.id;
        await env.SCRIPTS.put('order:' + order.id, JSON.stringify(order));
        return reply(200, { checkoutUrl, orderId: order.id });
      }
      return reply(400, { error: 'Pick PayPal or GCash.' });
    } catch (e) {
      return reply(502, { error: 'Checkout failed. Try again in a minute.' });
    }
  }
  if (url === '/api/premium/paypal/capture' && method === 'POST') {
    // Buyer returned from PayPal approval: capture server-side and
    // verify amount before granting (webhook is the backup path).
    const providerId = String(body.providerId || '');
    const { keys } = await env.SCRIPTS.list({ prefix: 'order:' });
    let order = null;
    for (const k of keys) {
      const rec = JSON.parse(await env.SCRIPTS.get(k.name) || 'null');
      if (rec && rec.providerId === providerId && rec.user === user) order = rec;
    }
    if (!order) return reply(404, { error: 'Order not found.' });
    if (order.status === 'paid') return reply(200, { premium: true });
    try {
      const { base, token } = await paypalToken(env);
      const res = await fetch(base + '/v2/checkout/orders/' + providerId + '/capture', {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' }
      });
      const data = await res.json().catch(() => ({}));
      const capture = data.purchase_units && data.purchase_units[0] &&
        data.purchase_units[0].payments && data.purchase_units[0].payments.captures &&
        data.purchase_units[0].payments.captures[0];
      if (data.status === 'COMPLETED' && capture && capture.status === 'COMPLETED' &&
          capture.amount && capture.amount.currency_code === 'PHP' &&
          Number(capture.amount.value) >= order.amount) {
        await grantPremium(env, order);
        return reply(200, { premium: true });
      }
      return reply(402, { error: 'Payment not completed yet.' });
    } catch (e) {
      return reply(502, { error: 'Could not verify PayPal payment yet. Wait a minute and refresh.' });
    }
  }


  /* Robux payment via Roblox gamepass. Buyer enters their
     Roblox username, buys the owner's gamepass, site verifies
     ownership through Roblox's public API, then grants Premium.
     Baseline check first: if they already own it, no new sale
     can be proven, so they must contact the owner. */
  if (url === '/api/premium/robux/start' && method === 'POST') {
    if (auth.record && auth.record.plan === 'premium' &&
        (auth.record.expiresAt === null || auth.record.expiresAt === undefined))
      return reply(400, { error: 'You already have permanent Premium.' });
    const g = await globalSettings(env);
    const plan = body.plan === 'monthly' ? 'monthly' : 'permanent';
    const gamepassId = plan === 'monthly' ? g.robuxMonthlyGamepassId : g.robuxGamepassId;
    const robuxPrice = plan === 'monthly' ? g.robuxMonthlyPrice : g.robuxPermPrice;
    if (!gamepassId)
      return reply(503, { error: 'Robux ' + plan + ' payment is not set up yet. Ask the owner.' });
    if (await limited(env, 'robux:' + user, 20))
      return reply(429, { error: 'Too many tries. Wait a few minutes.' });
    const robloxName = String(body.robloxUsername || '').trim();
    if (!/^[A-Za-z0-9_]{3,20}$/.test(robloxName))
      return reply(400, { error: 'Enter your exact Roblox username.' });
    try {
      const res = await fetch('https://users.roblox.com/v1/usernames/users', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ usernames: [robloxName], excludeBannedUsers: true })
      });
      const data = await res.json().catch(() => ({}));
      const found = data.data && data.data[0];
      if (!found) return reply(404, { error: 'Roblox user not found. Check the spelling.' });
      const ownsRes = await fetch('https://inventory.roblox.com/v1/users/' +
        found.id + '/items/GamePass/' + gamepassId);
      const ownsData = await ownsRes.json().catch(() => ({}));
      if (ownsData.data && ownsData.data.length)
        return reply(409, { error: 'That Roblox account already owns the gamepass, so a new payment cannot be verified. Contact the owner.' });
      const order = {
        id: crypto.randomUUID().replaceAll('-', ''), user,
        provider: 'robux', plan, gamepassId, status: 'pending',
        created: Date.now(), amount: robuxPrice, currency: 'R$',
        robloxUserId: found.id, robloxUsername: found.name
      };
      await env.SCRIPTS.put('order:' + order.id, JSON.stringify(order));
      return reply(200, {
        orderId: order.id, robloxUsername: found.name,
        gamepassUrl: 'https://www.roblox.com/game-pass/' + gamepassId,
        price: robuxPrice, plan
      });
    } catch (e) {
      return reply(502, { error: 'Could not reach Roblox. Try again in a minute.' });
    }
  }
  if (url === '/api/premium/robux/verify' && method === 'POST') {
    const orderId = String(body.orderId || '');
    const order = orderId
      ? JSON.parse(await env.SCRIPTS.get('order:' + orderId) || 'null') : null;
    if (!order || order.provider !== 'robux' || order.user !== user)
      return reply(404, { error: 'Order not found. Start again.' });
    if (order.status === 'paid') return reply(200, { premium: true });
    const g = await globalSettings(env);
    try {
      const res = await fetch('https://inventory.roblox.com/v1/users/' +
        order.robloxUserId + '/items/GamePass/' +
        (order.gamepassId || g.robuxGamepassId));
      const data = await res.json().catch(() => ({}));
      if (data.data && data.data.length) {
        await grantPremium(env, order);
        return reply(200, { premium: true });
      }
      return reply(200, { premium: false, waiting: true });
    } catch (e) {
      return reply(502, { error: 'Could not reach Roblox. Try again.' });
    }
  }

  if (url === '/api/premium/free-status' && method === 'GET') {
    const g = await globalSettings(env);
    const sess = JSON.parse(await env.SCRIPTS.get('psess:' + user) || 'null');
    return reply(200, {
      premium: isPremium(auth.role, auth.record),
      provider: g.premProvider, loops: g.premProvider === 'none' ? 0 : g.premLoops,
      loopsDone: sess && sess.expires > Date.now() ? (sess.loopsDone || 0) : 0,
      durValue: g.premDurValue, durUnit: g.premDurUnit
    });
  }
  if (url === '/api/premium/free-start' && method === 'POST') {
    const g = await globalSettings(env);
    if (g.premProvider === 'none' || !g.premMonUrl) {
      await env.SCRIPTS.put('psess:' + user, JSON.stringify({
        loopsDone: 0, loopsNeeded: 0, expires: Date.now() + 3600e3
      }));
      return reply(200, { claimReady: true });
    }
    let sess = JSON.parse(await env.SCRIPTS.get('psess:' + user) || 'null');
    if (!sess || sess.expires <= Date.now() || sess.loopsDone >= g.premLoops)
      sess = { loopsDone: 0, loopsNeeded: g.premLoops, expires: Date.now() + 2 * 3600e3 };
    sess.startedAt = Date.now();
    sess.loopsNeeded = g.premLoops;
    await env.SCRIPTS.put('psess:' + user, JSON.stringify(sess));
    return reply(200, { taskUrl: g.premMonUrl });
  }
  if (url === '/api/premium/free-claim' && method === 'POST') {
    const g = await globalSettings(env);
    const sess = JSON.parse(await env.SCRIPTS.get('psess:' + user) || 'null');
    const needed = g.premProvider === 'none' || !g.premMonUrl ? 0 : g.premLoops;
    if (!sess || sess.expires <= Date.now() || (sess.loopsDone || 0) < needed)
      return reply(400, { error: 'Finish all loops first (' +
        ((sess && sess.loopsDone) || 0) + ' of ' + needed + ' done).' });
    const record = await getUser(env, user);
    if (!record) return reply(404, { error: 'Account not found.' });
    const wasPerm = record.plan === 'premium' &&
      (record.expiresAt === null || record.expiresAt === undefined);
    record.plan = 'premium';
    if (g.premDurUnit === 'perm' || wasPerm) record.expiresAt = null;
    else {
      const ms = g.premDurValue * (g.premDurUnit === 'weeks' ? 7 : 1) * 86400e3;
      const base = record.expiresAt && record.expiresAt > Date.now()
        ? record.expiresAt : Date.now();
      record.expiresAt = base + ms;
    }
    record.premiumSince = Date.now();
    await putUser(env, user, record);
    await env.SCRIPTS.delete('psess:' + user);
    return reply(200, { premium: true, expiresAt: record.expiresAt });
  }
  if (url === '/api/profile/raw-blocker/upload' && method === 'POST') {
    // Gallery upload for the blocker image/video (chunked so
    // phone videos work). Premium only, max 25 MB.
    if (!isPremium(auth.role, auth.record))
      return reply(403, { error: 'Custom raw blocker is Premium only.' });
    const mime = String(body.mime || '');
    const kind = CHAT_MEDIA_TYPES[mime];
    const index = Number(body.index), totalChunks = Number(body.totalChunks);
    const size = Number(body.size), data = String(body.data || '');
    if (!kind || !Number.isInteger(index) || !Number.isInteger(totalChunks) ||
        index < 0 || totalChunks < 1 || index >= totalChunks || totalChunks > 40 ||
        !Number.isFinite(size) || size < 1 || size > 25 * 1024 * 1024 ||
        !/^[A-Za-z0-9+/=]+$/.test(data) || data.length > 4300000)
      return reply(400, { error: 'Invalid upload. Image/video up to 25 MB only.' });
    if (index === 0)
      await env.SCRIPTS.put('rbmm:' + user, JSON.stringify({
        mime, kind, size, totalChunks, chunkSize: 3 * 1024 * 1024, ts: Date.now()
      }));
    await env.SCRIPTS.put('rbmc:' + user + ':' + index, data);
    if (index === totalChunks - 1) {
      // clean old extra chunks from a previous bigger upload
      for (let i = totalChunks; i < 40; i++)
        await env.SCRIPTS.delete('rbmc:' + user + ':' + i);
    }
    return reply(200, { ok: true, index, url: '/blocker-media/' + user, kind });
  }
  if (url === '/api/profile/raw-blocker' && method === 'GET') {
    return reply(200, {
      premium: isPremium(auth.role, auth.record),
      blocker: (auth.record && auth.record.rawBlocker) || null
    });
  }
  if (url === '/api/profile/raw-blocker' && method === 'POST') {
    if (!auth.record) auth.record = { role: auth.role, plan: 'free', createdAt: Date.now() };
    const mode = String(body.mode || 'text');
    if (!['text', 'image', 'video', 'invisible', 'redirect', 'off'].includes(mode))
      return reply(400, { error: 'Pick text, image, video, invisible or off.' });
    if (mode === 'off') {
      delete auth.record.rawBlocker;
      await putUser(env, user, auth.record);
      return reply(200, { blocker: null });
    }
    const mediaUrl = String(body.mediaUrl || '').trim().slice(0, 500);
    if ((mode === 'image' || mode === 'video') &&
        !/^https:\/\//i.test(mediaUrl) &&
        !mediaUrl.startsWith('/blocker-media/' + user))
      return reply(400, { error: 'Pick a ' + mode + ' from your gallery or paste a direct https:// link.' });
    if (mode === 'redirect' && !/^https:\/\//i.test(mediaUrl))
      return reply(400, { error: 'Paste the full https:// link to redirect bypassers to.' });
    auth.record.rawBlocker = {
      mode,
      text: String(body.text || '').slice(0, 200),
      size: body.size === 'big' ? 'big' : 'normal',
      mediaUrl
    };
    await putUser(env, user, auth.record);
    return reply(200, { blocker: auth.record.rawBlocker });
  }

  /* Profile APIs: PFP editor (unlimited changes) and username
     change (free max 5, Premium unlimited; migrates all data). */
  const avatarMatch = /^\/api\/avatar\/([a-z0-9_]{3,20})$/.exec(url);
  if (avatarMatch && method === 'GET') {
    const rec = JSON.parse(await env.SCRIPTS.get('pfp:' + avatarMatch[1]) || 'null');
    if (!rec || !rec.data) return reply(404, { error: 'No profile picture.' });
    const bin = atob(rec.data);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new Response(bytes, { status: 200, headers: {
      'Content-Type': rec.mime || 'image/jpeg',
      'Cache-Control': 'private, max-age=300', ...SEC_HEADERS } });
  }
  if (url === '/api/profile/pfp' && method === 'POST') {
    const mime = String(body.mime || '');
    const data = String(body.data || '');
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(mime) ||
        !/^[A-Za-z0-9+/=]+$/.test(data) || data.length > 1400000)
      return reply(400, { error: 'Picture is invalid or too big (max 1 MB after crop).' });
    await env.SCRIPTS.put('pfp:' + user, JSON.stringify({ mime, data, ts: Date.now() }));
    if (auth.record) {
      auth.record.pfpV = Date.now();
      await putUser(env, user, auth.record);
    } else {
      // Legacy admin has no record; keep version in the pfp record.
      const rec = JSON.parse(await env.SCRIPTS.get('pfp:' + user));
      rec.v = Date.now();
      await env.SCRIPTS.put('pfp:' + user, JSON.stringify(rec));
      auth.record = { pfpV: rec.v };
    }
    return reply(200, meOf(auth));
  }
  if (url === '/api/profile/pfp' && method === 'DELETE') {
    await env.SCRIPTS.delete('pfp:' + user);
    if (auth.record && auth.record.pfpV) {
      delete auth.record.pfpV;
      await putUser(env, user, auth.record);
    }
    if (auth.record) auth.record.pfpV = 0;
    return reply(200, meOf(auth));
  }
  if (url === '/api/profile/username' && method === 'POST') {
    if (isAdmin || !auth.record)
      return reply(403, { error: 'Admin username cannot be changed.' });
    const next = String(body.username || '').toLowerCase().trim();
    if (!/^[a-z0-9_]{3,20}$/.test(next))
      return reply(400, { error: 'Username: 3 to 20 letters, numbers or _.' });
    if (RESERVED_NAMES.has(next))
      return reply(409, { error: 'That username is reserved.' });
    if (next === user) return reply(400, { error: 'That is already your username.' });
    const used = auth.record.usernameChanges || 0;
    if (!isPremium(auth.role, auth.record) && used >= 5)
      return reply(403, { error: 'Username change limit reached (5 max). Premium = unlimited username changes — buy it from the owner.' });
    if (await getUser(env, next))
      return reply(409, { error: 'That username is taken.' });
    if (await limited(env, 'uname:' + user, 20))
      return reply(429, { error: 'Too many tries. Wait a few minutes.' });
    const record = auth.record;
    record.usernameChanges = used + 1;
    if (!record.displayName || record.displayName === user)
      record.displayName = next;
    // Migrate everything owned by / referencing the old username.
    const migrate = async (prefix, fn) => {
      const { keys } = await env.SCRIPTS.list({ prefix });
      for (const k of keys) {
        const rec = JSON.parse(await env.SCRIPTS.get(k.name) || 'null');
        if (rec && fn(rec)) await env.SCRIPTS.put(k.name, JSON.stringify(rec));
      }
    };
    await migrate('p:', rec => rec.owner === user && (rec.owner = next, true));
    await migrate('h:', rec => rec.owner === user && (rec.owner = next, true));
    await migrate('cm:', rec => {
      if (rec.user !== user) return false;
      rec.user = next;
      if (rec.display === user) rec.display = next;
      return true;
    });
    await migrate('cmm:', rec => rec.owner === user && (rec.owner = next, true));
    const pfp = await env.SCRIPTS.get('pfp:' + user);
    if (pfp) {
      await env.SCRIPTS.put('pfp:' + next, pfp);
      await env.SCRIPTS.delete('pfp:' + user);
    }
    if (record.email)
      await env.SCRIPTS.put(emailKey(normEmail(record.email)), next);
    if (record.deviceHash) {
      const idx = await deviceIndex(env, record.deviceHash);
      if (idx && idx.username === user) {
        idx.username = next;
        await env.SCRIPTS.put(deviceIndexKey(record.deviceHash), JSON.stringify(idx));
      }
    }
    await putUser(env, next, record);
    await env.SCRIPTS.delete('u:' + user);
    const newAuth = { ...auth, username: next, displayName: record.displayName, record };
    return reply(200, meOf(newAuth), undefined, {
      'Set-Cookie': await issueSession(env, next, record, secret)
    });
  }

  /* Chat APIs: anyone with an account. Global room, text + picture
     + video. Media stored base64 in Blobs, served only to logged-in
     users. Own messages deletable; admin can delete any. */
  if (url === '/api/chat' && method === 'GET') {
    const after = Number(parsed.searchParams.get('after') || 0) || 0;
    const { keys } = await env.SCRIPTS.list({ prefix: 'cm:' });
    const recent = keys.map(k => k.name).sort().slice(-100);
    const messages = [];
    for (const name of recent) {
      const m = JSON.parse(await env.SCRIPTS.get(name) || 'null');
      if (m && m.ts > after) messages.push(m);
    }
    const titleCache = {};
    for (const m of messages) {
      if (!(m.user in titleCache)) {
        const rec = await getUser(env, m.user).catch(() => null);
        titleCache[m.user] = (rec && rec.title) || null;
      }
      m.title = titleCache[m.user];
    }
    const premium = isPremium(auth.role, auth.record);
    return reply(200, { messages, me: user, quota: {
      premium, perSendLimitBytes: premium ? null : FREE_CHAT_LIMIT } });
  }
  if (url === '/api/chat/upload' && method === 'POST') {
    // Chunked media upload (3 MB chunks): free accounts can send
    // anytime with a 20 MB limit per send, Premium is unlimited.
    const premium = isPremium(auth.role, auth.record);
    const uploadId = String(body.uploadId || '');
    const index = Number(body.index), totalChunks = Number(body.totalChunks);
    const size = Number(body.size), mime = String(body.mime || '');
    const data = String(body.data || '');
    if (!/^[a-f0-9]{32}$/.test(uploadId) || !CHAT_MEDIA_TYPES[mime] ||
        !Number.isInteger(index) || !Number.isInteger(totalChunks) ||
        index < 0 || totalChunks < 1 || index >= totalChunks ||
        !Number.isFinite(size) || size < 1 ||
        !/^[A-Za-z0-9+/=]+$/.test(data) || data.length > 4300000)
      return reply(400, { error: 'Invalid upload chunk.' });
    if (!premium && size > FREE_CHAT_LIMIT)
      return reply(413, { error: 'Free limit is 20 MB per send. Buy Premium from the owner for unlimited size.' });
    if (premium && size > 500 * 1024 * 1024)
      return reply(413, { error: 'File is over the 500 MB safety cap.' });
    if (index === 0)
      await env.SCRIPTS.put('cmum:' + uploadId, JSON.stringify({
        owner: user, mime, kind: CHAT_MEDIA_TYPES[mime],
        name: String(body.name || '').slice(0, 120),
        totalChunks, size, ts: Date.now()
      }));
    else {
      const meta = JSON.parse(await env.SCRIPTS.get('cmum:' + uploadId) || 'null');
      if (!meta || meta.owner !== user)
        return reply(400, { error: 'Upload expired. Try sending again.' });
    }
    await env.SCRIPTS.put('cmu:' + uploadId + ':' + index, data);
    return reply(200, { ok: true, index });
  }
  if (url === '/api/chat' && method === 'POST') {
    const mutedUntil = auth.record && auth.record.mutedUntil;
    if (mutedUntil === -1 || (mutedUntil && mutedUntil > Date.now())) {
      const left = mutedUntil === -1 ? 'permanently'
        : 'for ' + Math.max(1, Math.ceil((mutedUntil - Date.now()) / 60000)) + ' more minute(s)';
      return reply(403, { error: 'You are muted ' + left + ' by an admin.' +
        (auth.record.muteReason ? ' Reason: ' + auth.record.muteReason : '') });
    }
    if (await limited(env, 'chat:' + user, 120))
      return reply(429, { error: 'Too many messages. Wait a few minutes.' });
    const text = String(body.text || '').trim().slice(0, 500);
    let mediaId = null, kind = null, mediaName = '';
    if (body.mediaUploadId) {
      const uploadId = String(body.mediaUploadId);
      const meta = /^[a-f0-9]{32}$/.test(uploadId)
        ? JSON.parse(await env.SCRIPTS.get('cmum:' + uploadId) || 'null') : null;
      if (!meta || meta.owner !== user)
        return reply(400, { error: 'Upload expired. Try sending again.' });
      for (let i = 0; i < meta.totalChunks; i++)
        if (!(await env.SCRIPTS.get('cmu:' + uploadId + ':' + i)))
          return reply(400, { error: 'Upload incomplete. Try sending again.' });
      mediaId = crypto.randomUUID().replaceAll('-', '');
      kind = meta.kind; mediaName = meta.name || '';
      await env.SCRIPTS.put('cmm:' + mediaId, JSON.stringify({
        mime: meta.mime, kind, name: mediaName, owner: user,
        size: meta.size, chunks: meta.totalChunks, uploadId, ts: Date.now()
      }));
      await env.SCRIPTS.delete('cmum:' + uploadId);
    }
    if (body.media && typeof body.media === 'object') {
      const mime = String(body.media.mime || '');
      kind = CHAT_MEDIA_TYPES[mime] || null;
      const data = String(body.media.data || '');
      if (!kind || !/^[A-Za-z0-9+/=]+$/.test(data))
        return reply(400, { error: 'Only pictures (PNG/JPG/GIF/WebP) and videos (MP4/WebM/MOV) can be sent.' });
      const bytes = Math.floor(data.length * 3 / 4);
      if (!isPremium(auth.role, auth.record) && bytes > FREE_CHAT_LIMIT)
        return reply(413, { error: 'Free limit is 20 MB per send. Buy Premium from the owner for unlimited size.' });
      mediaId = crypto.randomUUID().replaceAll('-', '');
      mediaName = String(body.media.name || '').slice(0, 120);
      await env.SCRIPTS.put('cmm:' + mediaId, JSON.stringify({
        mime, kind, data, name: mediaName, owner: user, ts: Date.now()
      }));
    }
    if (!text && !mediaId)
      return reply(400, { error: 'Type a message or attach a picture/video first.' });
    const ts = Date.now();
    const id = ts + '-' + crypto.randomUUID().replaceAll('-', '').slice(0, 10);
    const msg = {
      id, user, display: auth.displayName, role: auth.role,
      premium: isPremium(auth.role, auth.record),
      title: (auth.record && auth.record.title) || null,
      pfpV: (auth.record && auth.record.pfpV) || 0,
      text, mediaId, kind, mediaName, ts
    };
    await env.SCRIPTS.put('cm:' + id, JSON.stringify(msg));
    // Keep the room tidy: last 300 messages, older media removed too.
    try {
      const { keys } = await env.SCRIPTS.list({ prefix: 'cm:' });
      const sorted = keys.map(k => k.name).sort();
      for (const name of sorted.slice(0, Math.max(0, sorted.length - 300))) {
        const old = JSON.parse(await env.SCRIPTS.get(name) || 'null');
        if (old && old.mediaId) {
          const mrec = JSON.parse(await env.SCRIPTS.get('cmm:' + old.mediaId) || 'null');
          if (mrec && mrec.uploadId)
            for (let i = 0; i < (mrec.chunks || 0); i++)
              await env.SCRIPTS.delete('cmu:' + mrec.uploadId + ':' + i);
          await env.SCRIPTS.delete('cmm:' + old.mediaId);
        }
        await env.SCRIPTS.delete(name);
      }
    } catch (e) { /* cleanup is best-effort */ }
    return reply(201, { message: msg });
  }
  const chatMedia = /^\/api\/chat\/media\/([a-f0-9]{32})$/.exec(url);
  if (chatMedia && method === 'GET') {
    const rec = JSON.parse(await env.SCRIPTS.get('cmm:' + chatMedia[1]) || 'null');
    if (!rec || !CHAT_MEDIA_TYPES[rec.mime])
      return reply(404, { error: 'Media not found.' });
    const CHUNK = 3 * 1024 * 1024;
    const total = rec.size || Math.floor(String(rec.data || '').length * 3 / 4);
    let start = 0, end = total - 1;
    const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get('range') || '');
    if (range) {
      if (range[1]) start = Number(range[1]);
      if (range[2]) end = Math.min(Number(range[2]), total - 1);
      if (!range[1] && range[2]) { start = Math.max(0, total - Number(range[2])); end = total - 1; }
    }
    if (start > end || start >= total)
      return new Response(null, { status: 416, headers: {
        'Content-Range': 'bytes */' + total, ...SEC_HEADERS } });
    end = Math.min(end, start + 4 * 1024 * 1024 - 1); // cap each response
    let bytes;
    if (rec.uploadId && rec.chunks) {
      bytes = new Uint8Array(end - start + 1);
      let written = 0;
      for (let i = Math.floor(start / CHUNK); i <= Math.floor(end / CHUNK); i++) {
        const data = await env.SCRIPTS.get('cmu:' + rec.uploadId + ':' + i);
        if (!data) return reply(404, { error: 'Media not found.' });
        const bin = atob(data);
        const from = Math.max(start, i * CHUNK) - i * CHUNK;
        const to = Math.min(end, (i + 1) * CHUNK - 1) - i * CHUNK;
        for (let j = from; j <= to; j++) bytes[written++] = bin.charCodeAt(j);
      }
    } else {
      const bin = atob(rec.data || '');
      bytes = new Uint8Array(end - start + 1);
      for (let i = start; i <= end; i++) bytes[i - start] = bin.charCodeAt(i);
    }
    const partial = start > 0 || end < total - 1;
    return new Response(bytes, { status: partial ? 206 : 200, headers: {
      'Content-Type': rec.mime, 'Cache-Control': 'private, max-age=86400',
      'Accept-Ranges': 'bytes',
      ...(partial ? { 'Content-Range': 'bytes ' + start + '-' + end + '/' + total } : {}),
      ...SEC_HEADERS } });
  }
  const chatDel = /^\/api\/chat\/(\d+-[a-f0-9]{10})$/.exec(url);
  if (chatDel && method === 'DELETE') {
    const m = JSON.parse(await env.SCRIPTS.get('cm:' + chatDel[1]) || 'null');
    if (!m) return reply(404, { error: 'Message not found.' });
    if (m.user !== user && !isAdmin)
      return reply(403, { error: 'You can only delete your own messages.' });
    if (m.mediaId) {
      const mrec = JSON.parse(await env.SCRIPTS.get('cmm:' + m.mediaId) || 'null');
      if (mrec && mrec.uploadId)
        for (let i = 0; i < (mrec.chunks || 0); i++)
          await env.SCRIPTS.delete('cmu:' + mrec.uploadId + ':' + i);
      await env.SCRIPTS.delete('cmm:' + m.mediaId);
    }
    await env.SCRIPTS.delete('cm:' + chatDel[1]);
    return reply(200, { ok: true });
  }
  if (url === '/api/chat' || url.startsWith('/api/chat/'))
    return reply(405, { error: 'Method not allowed.' });

  /* Live now: who executed your scripts in the last 5 minutes.
     Owner sees own scripts; admin sees all. Presence is recorded
     on /raw fetches and successful key verifies. */
  if (url === '/api/live' && method === 'GET') {
    const { keys: pKeys } = await env.SCRIPTS.list({ prefix: 'p:' });
    const scripts = [];
    const cutoff = Date.now() - 5 * 60e3;
    for (const k of pKeys) {
      const id = k.name.slice(2), proj = await getProject(env, id);
      if (!proj || !(isAdmin || proj.owner === user ||
          (isAdmin && !proj.owner))) continue;
      if (!isAdmin && proj.owner !== user) continue;
      const { keys: uKeys } = await env.SCRIPTS.list({ prefix: 'use:' + id + ':' });
      const users = [];
      for (const uk of uKeys) {
        const rec = JSON.parse(await env.SCRIPTS.get(uk.name) || 'null');
        if (!rec) continue;
        if (rec.ts < Date.now() - 30 * 60e3) {
          await env.SCRIPTS.delete(uk.name); continue;
        }
        if (rec.ts >= cutoff) users.push(rec);
      }
      users.sort((a, b) => b.ts - a.ts);
      const seenIp = new Map();
      for (const u of users) {
        const prev = seenIp.get(u.ip);
        if (!prev || (prev.who === 'Anonymous' && u.who !== 'Anonymous')) seenIp.set(u.ip, u);
      }
      users.length = 0; users.push(...[...seenIp.values()].sort((a, b) => b.ts - a.ts));
      scripts.push({
        id, name: proj.name || 'Untitled', owner: proj.owner || 'admin',
        users: users.slice(0, 50)
      });
    }
    scripts.sort((a, b) => b.users.length - a.users.length ||
      a.name.localeCompare(b.name));
    return reply(200, { scripts, windowMinutes: 5 });
  }

  /* Hub APIs (owner only). CSRF + body caps already applied to all
     /api mutations above; mutations also rate-limited per user. */
  if (url === '/api/hubs' && method === 'GET') {
    const { keys } = await env.SCRIPTS.list({ prefix: 'h:' });
    const mineHubs = [];
    for (const k of keys) {
      const hub = await getHub(env, k.name.slice(2));
      if (hub && hub.owner === user)
        mineHubs.push(await publicHub(env, hub, k.name.slice(2), origin));
    }
    mineHubs.sort((a, b) => (a.created || 0) - (b.created || 0));
    const { keys: pKeys } = await env.SCRIPTS.list({ prefix: 'p:' });
    const selectable = [];
    for (const k of pKeys) {
      const id = k.name.slice(2), p = await getProject(env, id);
      if (!p || !hubOwns(p, user)) continue;
      const st = settingsOf(p);
      selectable.push({
        id, name: p.name || 'Untitled', slug: p.slug || '',
        published: typeof p.published === 'string',
        keySystem: st.keySystem, highProtection: st.highProtection,
        updatedAt: p.updatedAt || null
      });
    }
    selectable.sort((a, b) => a.name.localeCompare(b.name));
    return reply(200, { hubs: mineHubs, projects: selectable });
  }
  if (url === '/api/hubs' && method === 'POST') {
    if (!isPremium(auth.role, auth.record))
      return reply(403, { error: 'Hub is Premium only. Buy Premium from the owner to create a Hub.' });
    if (await limited(env, 'hubapi:' + user, 100))
      return reply(429, { error: 'Too many Hub changes. Wait 15 minutes.' });
    if (!isAdmin) {
      const { keys } = await env.SCRIPTS.list({ prefix: 'h:' });
      let owned = 0;
      for (const k of keys) {
        const hub = await getHub(env, k.name.slice(2));
        if (hub && hub.owner === user) owned++;
      }
      if (owned >= 20) return reply(403, { error: 'Limit is 20 Hubs per account.' });
    }
    const v = await validateHub(env, user, body, null, null);
    if (v.error) return reply(v.status, { error: v.error });
    const id = crypto.randomUUID().replaceAll('-', '');
    const hub = {
      owner: user, name: v.name, slug: v.slug, projectIds: v.projectIds,
      created: Date.now(), updatedAt: Date.now()
    };
    await putHub(env, id, hub);
    await env.SCRIPTS.put('hs:' + v.slug.toLowerCase(), id);
    return reply(201, await publicHub(env, hub, id, origin));
  }
  const hm = /^\/api\/hubs\/([a-f0-9]{32})$/.exec(url);
  if (hm && (method === 'PATCH' || method === 'DELETE')) {
    const hub = await getHub(env, hm[1]);
    // Non-owner gets the same 404 as a missing Hub (no probing).
    if (!hub || hub.owner !== user) return reply(404, { error: 'Hub not found.' });
    if (await limited(env, 'hubapi:' + user, 100))
      return reply(429, { error: 'Too many Hub changes. Wait 15 minutes.' });
    if (method !== 'DELETE' && !isPremium(auth.role, auth.record))
      return reply(403, { error: 'Hub is Premium only. Buy Premium from the owner to use a Hub.' });
    if (method === 'DELETE') {
      const idx = await env.SCRIPTS.get('hs:' + String(hub.slug || '').toLowerCase());
      if (idx === hm[1]) await env.SCRIPTS.delete('hs:' + String(hub.slug).toLowerCase());
      await env.SCRIPTS.delete('h:' + hm[1]);
      return reply(200, { ok: true });
    }
    const v = await validateHub(env, user, body, hub, hm[1]);
    if (v.error) return reply(v.status, { error: v.error });
    if (String(hub.slug).toLowerCase() !== v.slug.toLowerCase()) {
      const idx = await env.SCRIPTS.get('hs:' + String(hub.slug).toLowerCase());
      if (idx === hm[1]) await env.SCRIPTS.delete('hs:' + String(hub.slug).toLowerCase());
      await env.SCRIPTS.put('hs:' + v.slug.toLowerCase(), hm[1]);
    }
    hub.name = v.name; hub.slug = v.slug; hub.projectIds = v.projectIds;
    hub.updatedAt = Date.now();
    await putHub(env, hm[1], hub);
    return reply(200, await publicHub(env, hub, hm[1], origin));
  }
  if (url === '/api/hubs' || url.startsWith('/api/hubs/'))
    return reply(405, { error: 'Method not allowed.' });

  /* Admin panel APIs (admin role only) */
  if (url.startsWith('/api/admin/')) {
    if (!isAdmin) return reply(403, { error: 'Admin only.' });
    if (await limited(env, 'admapi:' + user, 600))
      return reply(429, { error: 'Too many admin requests. Wait 15 minutes.' });
    if (url === '/api/admin/settings' && method === 'GET') {
      return reply(200, {
        ...(await globalSettings(env)),
        paypalConfigured: paypalConfigured(env),
        paymongoConfigured: paymongoConfigured(env)
      });
    }
    if (url === '/api/admin/settings' && method === 'PATCH') {
      const g = JSON.parse(await env.SCRIPTS.get('set:global') || 'null') || {};
      if ('freeAll' in body) g.freeAll = !!body.freeAll;
      if ('premProvider' in body) g.premProvider = ['lootlabs', 'linkvertise'].includes(body.premProvider) ? body.premProvider : 'none';
      if ('premMonUrl' in body) g.premMonUrl = String(body.premMonUrl || '').trim().slice(0, 500);
      if ('premLoops' in body) g.premLoops = Math.min(10, Math.max(1, Number(body.premLoops) || 1));
      if ('premDurValue' in body) g.premDurValue = Math.min(3650, Math.max(1, Number(body.premDurValue) || 1));
      if ('premDurUnit' in body) g.premDurUnit = ['days', 'weeks', 'perm'].includes(body.premDurUnit) ? body.premDurUnit : 'days';
      if ('premWait' in body) g.premWait = Math.min(120, Math.max(10, Number(body.premWait) || 25));
      for (const f of ['premiumMonthlyPhp', 'premiumPermPhp']) {
        if (f in body) {
          const v = Number(body[f]);
          if (!(v >= 20 && v <= 100000)) return reply(400, { error: 'Price must be ₱20 to ₱100,000.' });
          g[f] = Math.round(v);
        }
      }
      for (const f of ['robuxGamepassId', 'robuxMonthlyGamepassId']) {
        if (f in body) {
          const v = String(body[f] || '').trim();
          if (v && !/^\d{3,20}$/.test(v))
            return reply(400, { error: 'Gamepass ID must be numbers only (from the gamepass link).' });
          g[f] = v;
        }
      }
      for (const f of ['robuxMonthlyPrice', 'robuxPermPrice']) {
        if (f in body) {
          const v = Number(body[f]);
          if (!(v >= 1 && v <= 1000000)) return reply(400, { error: 'Robux price must be 1 to 1,000,000.' });
          g[f] = Math.round(v);
        }
      }
      await env.SCRIPTS.put('set:global', JSON.stringify(g));
      return reply(200, {
        ...(await globalSettings(env)),
        paypalConfigured: paypalConfigured(env),
        paymongoConfigured: paymongoConfigured(env)
      });
    }
    if (url === '/api/admin/change-password' && method === 'POST') {
      if (await limited(env, 'cpw:' + user, 10))
        return reply(429, { error: 'Too many tries. Wait 15 minutes.' });
      const currentPw = String(body.currentPassword || ''), newPw = String(body.newPassword || '');
      if (newPw.length < 8 || newPw.length > 100)
        return reply(400, { error: 'New password must be 8 to 100 characters.' });
      if (user === 'admin' && !auth.record)
        return reply(400, { error: 'The legacy admin password is your ADMIN_PASSWORD setting on Netlify. Log in as SlimePro to change the admin password here.' });
      const record = auth.record || await getUser(env, user);
      if (!record || !timingSafeEqual(await hashPassword(currentPw, record.salt), record.hash))
        return reply(401, { error: 'Current password is wrong.' });
      record.salt = crypto.randomUUID();
      record.hash = await hashPassword(newPw, record.salt);
      record.sessionVersion = (record.sessionVersion || 1) + 1;
      record.sessions = []; // every other session dies now
      await putUser(env, user, record);
      return reply(200, { ok: true }, undefined, {
        'Set-Cookie': 'sid=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0'
      });
    }
    const listAll = async prefix => {
      const { keys } = await env.SCRIPTS.list({ prefix });
      return Promise.all(keys.map(async k => ({
        name: k.name, rec: JSON.parse(await env.SCRIPTS.get(k.name) || 'null')
      })));
    };
    if (url === '/api/admin/mute' && method === 'POST') {
      const target = String(body.username || '').toLowerCase();
      const record = await getUser(env, target);
      if (!record) return reply(404, { error: 'User not found.' });
      if (roleOf(target, record) === 'admin')
        return reply(403, { error: 'Admins cannot be muted.' });
      if (body.unmute) {
        delete record.mutedUntil; delete record.muteReason;
        await putUser(env, target, record);
        return reply(200, { ok: true, mutedUntil: null });
      }
      const mins = body.permanent ? null : Number(body.minutes);
      if (!body.permanent && !(mins >= 1 && mins <= 525600))
        return reply(400, { error: 'Pick a duration: 1 minute to 365 days, or permanent.' });
      record.mutedUntil = body.permanent ? -1 : Date.now() + mins * 60000;
      record.muteReason = String(body.reason || '').slice(0, 120);
      await putUser(env, target, record);
      return reply(200, { ok: true, mutedUntil: record.mutedUntil });
    }
    if (url === '/api/admin/title' && method === 'POST') {
      const target = String(body.username || '').toLowerCase();
      const record = await getUser(env, target);
      if (!record) return reply(404, { error: 'User not found.' });
      const text = String(body.text || '').trim().slice(0, 24);
      if (!text) {
        delete record.title;
        await putUser(env, target, record);
        return reply(200, { ok: true, title: null });
      }
      const color = /^#[0-9a-fA-F]{6}$/.test(String(body.color || ''))
        ? String(body.color).toLowerCase() : '#34d399';
      record.title = { text, color };
      await putUser(env, target, record);
      return reply(200, { ok: true, title: record.title });
    }
    if (url === '/api/admin/users' && method === 'GET') {
      const [userRecs, projectRecs, keyRecs] = await Promise.all([
        listAll('u:'), listAll('p:'), listAll('k:')
      ]);
      const projects = projectRecs.filter(x => x.rec);
      const users = userRecs.filter(x => x.rec).map(({ name, rec }) => {
        const username = name.slice(2);
        return {
          username, displayName: displayOf(username, rec), role: roleOf(username, rec),
          banned: !!rec.banned, status: accountState(username, rec),
          expiresAt: rec.expiresAt === undefined ? null : rec.expiresAt,
          created: rec.created || null, createdBy: rec.createdBy || null,
          email: rec.email || null, emailVerified: !!rec.emailVerified,
          plan: rec.plan || null,
          deviceLocked: !!rec.deviceHash, deviceBoundAt: rec.deviceBoundAt || null,
          note: rec.note || '',
          mutedUntil: rec.mutedUntil || null,
          title: rec.title || null,
          projectCount: projects.filter(x => x.rec.owner === username).length
        };
      });
      users.sort((a, b) =>
        (a.role === 'admin' ? 0 : 1) - (b.role === 'admin' ? 0 : 1) ||
        (a.created || 0) - (b.created || 0));
      const buyers = users.filter(u => u.role !== 'admin');
      return reply(200, {
        users,
        stats: {
          totalUsers: users.length,
          active: buyers.filter(u => u.status === 'active').length,
          banned: buyers.filter(u => u.status === 'banned').length,
          expired: buyers.filter(u => u.status === 'expired').length,
          totalProjects: projects.length,
          totalKeys: keyRecs.filter(x => x.rec).length
        }
      });
    }
    if (url === '/api/admin/users' && method === 'POST') {
      const username = String(body.username || '').toLowerCase();
      const password = String(body.password || '');
      if (!/^[a-z0-9_]{3,20}$/.test(username))
        return reply(400, { error: 'Username: 3 to 20 letters, numbers or _.' });
      if (RESERVED_NAMES.has(username)) return reply(409, { error: 'That username is reserved.' });
      if (password.length < 8 || password.length > 100)
        return reply(400, { error: 'Password must be 8 to 100 characters.' });
      if (!(body.plan in PLAN_MS))
        return reply(400, { error: 'Pick a plan: 30 days, 90 days, 1 year, Permanent or Premium.' });
      if (await getUser(env, username)) return reply(409, { error: 'That username is taken.' });
      const email = normEmail(body.email);
      if (email && !validEmail(email))
        return reply(400, { error: 'Enter a valid email address, or leave it blank.' });
      if (email && await env.SCRIPTS.get(emailKey(email)))
        return reply(409, { error: 'That email is already registered.' });
      if (await limited(env, 'adm:' + user, 100))
        return reply(429, { error: 'Too many admin actions. Wait 15 minutes.' });
      const salt = crypto.randomUUID();
      const record = {
        salt, hash: await hashPassword(password, salt), role: 'user', displayName: username,
        created: Date.now(), createdBy: user,
        expiresAt: PLAN_MS[body.plan] === null ? null : Date.now() + PLAN_MS[body.plan],
        plan: body.plan,
        banned: false, sessionVersion: 1,
        note: String(body.note || '').slice(0, 120),
        ...(email ? { email, emailVerified: false } : {})
      };
      await putUser(env, username, record);
      if (email) await env.SCRIPTS.put(emailKey(email), username);
      return reply(201, {
        username, displayName: username, role: 'user', status: 'active',
        expiresAt: record.expiresAt, created: record.created, note: record.note,
        email: email || null, emailVerified: false
      });
    }
    const um = /^\/api\/admin\/users\/([a-z0-9_]{3,20})$/.exec(url);
    if (um && (method === 'PATCH' || method === 'DELETE')) {
      const target = um[1];
      if (RESERVED.has(target))
        return reply(403, { error: 'Admin accounts cannot be banned, deleted or reset here.' });
      const record = await getUser(env, target);
      if (!record) return reply(404, { error: 'User not found.' });
      if (roleOf(target, record) === 'admin')
        return reply(403, { error: 'Admin accounts cannot be banned, deleted or reset here.' });
      if (await limited(env, 'adm:' + user, 100))
        return reply(429, { error: 'Too many admin actions. Wait 15 minutes.' });
      if (method === 'DELETE') {
        const deleteProjects = parsed.searchParams.get('deleteProjects') !== '0';
        const projectRecs = await listAll('p:');
        const owned = projectRecs.filter(x => x.rec && x.rec.owner === target);
        if (deleteProjects) {
          const ownedIds = new Set(owned.map(x => x.name.slice(2)));
          for (const { name, rec } of owned) {
            if (rec.slug) await env.SCRIPTS.delete('s:' + rec.slug.toLowerCase());
            await env.SCRIPTS.delete(name);
          }
          const keyRecs = await listAll('k:');
          for (const { name, rec } of keyRecs)
            if (rec && ownedIds.has(rec.projectId)) await env.SCRIPTS.delete(name);
        } else {
          // Keep their scripts: they become admin-owned and keep working.
          for (const { name, rec } of owned) {
            rec.owner = 'admin';
            await env.SCRIPTS.put(name, JSON.stringify(rec));
          }
        }
        // Their Hubs go too (slug freed), whichever script option.
        const hubRecs = await listAll('h:');
        for (const { name, rec } of hubRecs) {
          if (!rec || rec.owner !== target) continue;
          const hubIdx = await env.SCRIPTS.get('hs:' + String(rec.slug || '').toLowerCase());
          if (hubIdx === name.slice(2))
            await env.SCRIPTS.delete('hs:' + String(rec.slug).toLowerCase());
          await env.SCRIPTS.delete(name);
        }
        await env.SCRIPTS.delete('u:' + target);
        if (record.deviceHash) {
          const idx = await deviceIndex(env, record.deviceHash);
          if (idx && idx.username === target)
            await env.SCRIPTS.delete(deviceIndexKey(record.deviceHash));
        }
        if (record.email) {
          await env.SCRIPTS.delete(emailKey(normEmail(record.email)));
          await env.SCRIPTS.delete(await pendingKey(normEmail(record.email)));
        }
        return reply(200, { ok: true, deletedProjects: deleteProjects ? owned.length : 0 });
      }
      // PATCH: ban/unban, extend plan, reset password, note.
      let bump = false;
      if ('banned' in body) {
        if (typeof body.banned !== 'boolean') return reply(400, { error: 'Ban must be on or off.' });
        record.banned = body.banned; bump = true;
      }
      if ('plan' in body) {
        if (!(body.plan in PLAN_MS))
          return reply(400, { error: 'Pick a plan: 30 days, 90 days, 1 year, Permanent or Premium.' });
        record.expiresAt = PLAN_MS[body.plan] === null ? null
          : Math.max(Date.now(), record.expiresAt || 0) + PLAN_MS[body.plan];
        record.plan = body.plan;
        bump = true;
      }
      if ('expiresAt' in body) {
        if (body.expiresAt !== null && !(Number.isFinite(body.expiresAt) && body.expiresAt > 0))
          return reply(400, { error: 'Invalid expiry date.' });
        record.expiresAt = body.expiresAt; bump = true;
      }
      if ('password' in body) {
        const password = String(body.password || '');
        if (password.length < 8 || password.length > 100)
          return reply(400, { error: 'Password must be 8 to 100 characters.' });
        record.salt = crypto.randomUUID();
        record.hash = await hashPassword(password, record.salt);
        bump = true;
      }
      if ('note' in body) record.note = String(body.note || '').slice(0, 120);
      if (body.resetDevice === true) {
        if (record.deviceHash) {
          const idx = await deviceIndex(env, record.deviceHash);
          if (idx && idx.username === target)
            await env.SCRIPTS.delete(deviceIndexKey(record.deviceHash));
        }
        delete record.deviceHash;
        delete record.deviceBoundAt;
      }
      if (bump) {
        record.sessionVersion = (record.sessionVersion || 1) + 1;
        record.sessions = []; // ban/reset/plan kills live sessions
      }
      await putUser(env, target, record);
      return reply(200, {
        ok: true, username: target, banned: !!record.banned,
        status: accountState(target, record),
        expiresAt: record.expiresAt === undefined ? null : record.expiresAt,
        note: record.note || '', deviceLocked: !!record.deviceHash
      });
    }
    /* Admin source check (read-only): list a user's projects and
       view protected source. Admin role only (checked above);
       no edit/delete path here — owners edit in their Projects. */
    const projMeta = (rec, id) => {
      const st = settingsOf(rec);
      const draft = typeof rec.draft === 'string' ? rec.draft : '';
      const published = typeof rec.published === 'string' ? rec.published : null;
      return {
        id, name: rec.name || 'Untitled', slug: rec.slug || '',
        owner: rec.owner || 'admin',
        published: published !== null, version: rec.version || 0,
        keySystem: st.keySystem, highProtection: st.highProtection,
        updatedAt: rec.updatedAt || null,
        size: draft.length,
        publishedSize: published === null ? 0 : published.length,
        hasUnpublishedChanges: published !== null && published !== draft
      };
    };
    const upm = /^\/api\/admin\/users\/([a-z0-9_]{3,20})\/projects$/.exec(url);
    if (upm && method === 'GET') {
      const target = upm[1];
      const projectRecs = await listAll('p:');
      const owned = projectRecs.filter(x => x.rec && (
        x.rec.owner === target ||
        // Legacy projects (no owner / owner 'admin') belong to the
        // admin account, so they show under the admin's own row.
        (RESERVED.has(target) && (!x.rec.owner || x.rec.owner === 'admin' || x.rec.owner === ADMIN_SEED.username))));
      const projects = owned.map(x => projMeta(x.rec, x.name.slice(2)))
        .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0) || a.name.localeCompare(b.name));
      return reply(200, { username: target, projects });
    }
    const spm = /^\/api\/admin\/projects\/([A-Za-z0-9-]{3,40})\/source$/.exec(url);
    if (spm && method === 'GET') {
      let id = spm[1];
      if (!/^[a-f0-9]{32}$/.test(id))
        id = await env.SCRIPTS.get('s:' + id.toLowerCase()) || '';
      const rec = id ? await getProject(env, id) : null;
      if (!rec) return reply(404, { error: 'Project not found.' });
      return reply(200, {
        ...projMeta(rec, id),
        draftSource: typeof rec.draft === 'string' ? rec.draft : '',
        publishedSource: typeof rec.published === 'string' ? rec.published : null
      });
    }
    return reply(404, { error: 'Not found.' });
  }

  if (url === '/api/projects' && method === 'GET') {
    const { keys } = await env.SCRIPTS.list({ prefix: 'p:' });
    const all = await Promise.all(keys.map(async k => {
      const id = k.name.slice(2), p = await getProject(env, id);
      if (!p || !mine(p)) return null;
      const out = await publicProject(p, id, secret, origin);
      const st = JSON.parse(await env.SCRIPTS.get('stat:' + id) || 'null') ||
        { runs: 0, players: {}, days: {} };
      const { keys: uKeys } = await env.SCRIPTS.list({ prefix: 'use:' + id + ':' });
      let liveNow = 0;
      for (const uk of uKeys) {
        const rec = JSON.parse(await env.SCRIPTS.get(uk.name) || 'null');
        if (rec && Date.now() - rec.ts < 5 * 60e3) liveNow++;
      }
      out.stats = {
        runs: st.runs || 0,
        players: Object.keys(st.players || {}).length,
        liveNow, days: st.days || {}
      };
      return out;
    }));
    return reply(200, all.filter(Boolean));
  }
  if (url === '/api/projects' && method === 'POST') {
    if (!isPremium(auth.role, auth.record)) {
      const { keys } = await env.SCRIPTS.list({ prefix: 'p:' });
      const owned = (await Promise.all(keys.map(k => getProject(env, k.name.slice(2))))).filter(p => p && p.owner === user);
      if (owned.length >= 3)
        return reply(403, { error: 'Free account limit: 3 protected scripts. Buy Premium from the owner for unlimited scripts + Hub.' });
    }
    const id = crypto.randomUUID().replaceAll('-', '');
    const p = {
      owner: user, updatedAt: Date.now(),
      name: String(body.name || 'Untitled').slice(0, 60),
      draft: 'print("hello")\n', published: null, version: 0,
      // Protect publish never creates a key system (Projects only);
      // it may only carry the High Protection choice.
      keySystem: false,
      highProtection: body.fromProtect === true && body.highProtection === true,
      checkpointWait: 25,
      strongAntiBypass: true,
      keyDuration: '24h', monetizeProvider: 'none',
      monetizeUrl: '', paypalUrl: '', paypalPrice: ''
    };
    await putProject(env, id, p);
    return reply(201, await publicProject(p, id, secret, origin));
  }


  /* One-line loader for the owner dashboard. */
  const lm = /^\/api\/projects\/([a-f0-9]{32})\/loader$/.exec(url);
  if (lm && method === 'GET') {
    const project = await getProject(env, lm[1]);
    if (!project || !mine(project)) return reply(404, { error: 'Project not found.' });
    const slug = project.slug || lm[1];
    return reply(200, {
      loader: 'loadstring(game:HttpGet("' + origin + '/raw/' + slug + '"))()'
    });
  }

  /* Keys manager (owner only) */
  const km = /^\/api\/projects\/([a-f0-9]{32})\/keys(?:\/([a-f0-9]{64})\/(revoke|reset-hwid))?$/.exec(url);
  if (km) {
    const project = await getProject(env, km[1]);
    if (!project || !mine(project)) return reply(404, { error: 'Project not found.' });
    if (!km[2] && method === 'GET') {
      const { keys } = await env.SCRIPTS.list({ prefix: 'k:' });
      const all = await Promise.all(keys.map(async k => {
        const rec = JSON.parse(await env.SCRIPTS.get(k.name) || 'null');
        return rec && rec.projectId === km[1] ? { id: k.name.slice(2), rec } : null;
      }));
      const list = await Promise.all(all.filter(Boolean)
        .sort((a, b) => b.rec.created - a.rec.created)
        .map(async ({ id, rec }) => ({
          id, masked: 'SLIME-••••-••••-' + (rec.last4 || '????'),
          source: rec.source, created: rec.created, expiresAt: rec.expiresAt,
          duration: rec.duration, status: keyStatusOf(rec), hwidBound: !!rec.hwid,
          watermark: await watermarkOf(id, rec),
          verifyCount: rec.verifyCount || 0, lastVerifyAt: rec.lastVerifyAt || null,
          lastIpMasked: rec.lastIpMasked || null,
          hwidMismatchCount: rec.hwidMismatchCount || 0
        })));
      return reply(200, list);
    }
    if (!km[2] && method === 'POST') {
      const duration = body.duration === undefined ? settingsOf(project).keyDuration : body.duration;
      if (!DUR_LABEL[duration]) return reply(400, { error: 'Pick a key time: 12 Hours, 24 Hours, 2 Days or Permanent.' });
      if (await limited(env, 'mk:' + user, 100))
        return reply(429, { error: 'Too many keys created. Wait 15 minutes.' });
      const { key, rec } = await storeKey(env, km[1], project, duration, 'manual');
      return reply(201, { key, expiresAt: rec.expiresAt, duration });
    }
    if (km[2] && method === 'POST') {
      const rec = JSON.parse(await env.SCRIPTS.get('k:' + km[2]) || 'null');
      if (!rec || rec.projectId !== km[1]) return reply(404, { error: 'Key not found.' });
      if (km[3] === 'revoke') rec.revoked = true;
      else rec.hwid = null;
      await env.SCRIPTS.put('k:' + km[2], JSON.stringify(rec));
      return reply(200, { ok: true });
    }
    return reply(405, { error: 'Method not allowed.' });
  }

  const m = /^\/api\/projects\/([a-f0-9]{32})$/.exec(url);
  const p = m && await getProject(env, m[1]);
  if (!p || !mine(p)) return reply(404, { error: 'Project not found.' });
  if (method === 'DELETE') {
    if (p.slug) await env.SCRIPTS.delete('s:' + p.slug.toLowerCase());
    await env.SCRIPTS.delete('p:' + m[1]);
    const { keys } = await env.SCRIPTS.list({ prefix: 'k:' });
    for (const k of keys) {
      const rec = JSON.parse(await env.SCRIPTS.get(k.name) || 'null');
      if (rec && rec.projectId === m[1]) await env.SCRIPTS.delete(k.name);
    }
    return reply(200, {});
  }
  if (method === 'PATCH') {
    // Protect publish must never set key-system fields: key settings
    // are added in Projects only. Strip them defense-in-depth.
    if (body.fromProtect === true) {
      for (const f of ['keySystem', 'checkpointWait', 'keyDuration',
        'monetizeProvider', 'monetizeUrl', 'paypalUrl', 'paypalPrice',
        'strongAntiBypass', 'linkvertiseToken', 'lootlabsApiToken',
        'clearLinkvertiseToken', 'clearLootlabsApiToken']) delete body[f];
    }
    // Key-system settings (all optional, validated, merged with current).
    const next = settingsOf(p);
    if ('keySystem' in body) {
      if (typeof body.keySystem !== 'boolean') return reply(400, { error: 'Key system must be on or off.' });
      next.keySystem = body.keySystem;
    }
    if ('highProtection' in body) {
      if (typeof body.highProtection !== 'boolean')
        return reply(400, { error: 'High protection must be on or off.' });
      next.highProtection = body.highProtection;
    } else if (body.keySystem === true && !p.keySystem) {
      next.highProtection = true; // default ON when key system turned on
    }
    if ('checkpointWait' in body) {
      if (!Number.isInteger(body.checkpointWait) || body.checkpointWait < 10 || body.checkpointWait > 120)
        return reply(400, { error: 'Anti-bypass wait must be 10 to 120 seconds.' });
      next.checkpointWait = body.checkpointWait;
    }
    if ('keyLoops' in body)
      next.keyLoops = Math.min(10, Math.max(1, Number(body.keyLoops) || 1));
    if ('keyDuration' in body) {
      if (!DUR_LABEL[body.keyDuration]) return reply(400, { error: 'Pick a key time: 12 Hours, 24 Hours, 2 Days or Permanent.' });
      next.keyDuration = body.keyDuration;
    }
    if ('monetizeProvider' in body) {
      if (!PROVIDER_LABEL[body.monetizeProvider]) return reply(400, { error: 'Pick None, Linkvertise or LootLabs.' });
      next.monetizeProvider = body.monetizeProvider;
    }
    if ('monetizeUrl' in body) {
      const value = String(body.monetizeUrl || '').trim();
      if (value) {
        let parsedUrl;
        try { parsedUrl = new URL(value); } catch (e) { parsedUrl = null; }
        if (!parsedUrl || parsedUrl.protocol !== 'https:' || value.length > 500 ||
            parsedUrl.username || parsedUrl.password ||
            !parsedUrl.hostname.includes('.'))
          return reply(400, { error: 'Monetization link must be a valid https:// link.' });
      }
      next.monetizeUrl = value;
    }
    if ('paypalUrl' in body) {
      const value = String(body.paypalUrl || '').trim();
      if (value) {
        let parsedUrl;
        try { parsedUrl = new URL(value); } catch (e) { parsedUrl = null; }
        if (!parsedUrl || parsedUrl.protocol !== 'https:' ||
            parsedUrl.username || parsedUrl.password ||
            !/^(www\.)?paypal\.(me|com)$/.test(parsedUrl.hostname) || value.length > 300)
          return reply(400, { error: 'PayPal link must be like https://paypal.me/yourname' });
      }
      next.paypalUrl = value;
    }
    if ('paypalPrice' in body)
      next.paypalPrice = String(body.paypalPrice || '').replace(/[<>]/g, '').trim().slice(0, 20);
    if ('strongAntiBypass' in body) {
      if (typeof body.strongAntiBypass !== 'boolean')
        return reply(400, { error: 'Strong anti-bypass must be on or off.' });
      next.strongAntiBypass = body.strongAntiBypass;
    }
    // Provider tokens: update only when a non-empty value is sent;
    // explicit clear flag removes. Never returned unmasked.
    const tokenUpdate = {};
    for (const field of ['linkvertiseToken', 'lootlabsApiToken']) {
      const clearField = field === 'linkvertiseToken'
        ? 'clearLinkvertiseToken' : 'clearLootlabsApiToken';
      if (body[clearField] === true) tokenUpdate[field] = '';
      if (field in body && String(body[field] || '').trim()) {
        const value = String(body[field]).trim();
        if (value.length < 4 || value.length > 500 || /\s/.test(value))
          return reply(400, { error: 'That token looks wrong — paste the full token with no spaces.' });
        tokenUpdate[field] = value;
      }
    }
    if (next.keySystem && next.monetizeProvider !== 'none' && !next.monetizeUrl)
      return reply(400, { error: 'Paste your ' + PROVIDER_LABEL[next.monetizeProvider] + ' link first, or choose "No task".' });
    // Slug only changes when the client sends it (settings saves must not clear it).
    if ('slug' in body) {
      const slug = String(body.slug || '');
      if (slug && !/^[A-Za-z0-9-]{3,40}$/.test(slug))
        return reply(400, { error: 'Use 3 to 40 letters, numbers or hyphens.' });
      if (slug && RESERVED_NAMES.has(slug.toLowerCase()))
        return reply(409, { error: 'That link name is reserved. Pick another.' });
      const owner = slug && await env.SCRIPTS.get('s:' + slug.toLowerCase());
      if (owner && owner !== m[1]) return reply(409, { error: 'That link name is already used.' });
      if (p.slug) await env.SCRIPTS.delete('s:' + p.slug.toLowerCase());
      if (slug) await env.SCRIPTS.put('s:' + slug.toLowerCase(), m[1]);
      p.slug = slug;
    }
    delete next.linkvertiseTokenSet; delete next.linkvertiseTokenLast4;
    delete next.lootlabsApiTokenSet; delete next.lootlabsApiTokenLast4;
    delete next.lastPostbackAt;
    Object.assign(p, next, tokenUpdate);
    // Raw Shield was removed: drop its stored fields for good.
    delete p.rawShield; delete p.shieldVersion; delete p.shieldSecret;
    p.updatedAt = Date.now();
    await putProject(env, m[1], p);
    return reply(200, await publicProject(p, m[1], secret, origin));
  }
  if (method === 'PUT') {
    if (typeof body.code !== 'string') return reply(400, { error: 'Code is missing.' });
    if (body.code.length > 4000000) return reply(400, { error: 'Script is over 4,000,000 characters.' });
    p.draft = body.code;
    p.updatedAt = Date.now();
    if (body.publish === true) { p.published = body.code; p.version++; }
    await putProject(env, m[1], p);
    return reply(200, await publicProject(p, m[1], secret, origin));
  }
  return reply(405, { error: 'Method not allowed.' });
}

export default {
  fetch: (req, env) => handle(req, env).catch(e => {
    console.log('unhandled error:', e && e.message);
    return reply(500, { error: 'Something went wrong. Try again.' });
  })
};
