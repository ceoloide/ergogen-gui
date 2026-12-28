const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/PcbPreview-Cy_6lFtq.js","assets/vendor-DLktNde5.js","assets/StlPreview-CvXd_VM-.js","assets/three-DZ4NTaZx.js","assets/js-yaml-DW8Bub87.js","assets/jszip-B5XPD7jb.js"])))=>i.map(i=>d[i]);
var Bi=Object.defineProperty;var Gi=(e,t,o)=>t in e?Bi(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var Ze=(e,t,o)=>Gi(e,typeof t!="symbol"?t+"":t,o);import{f as Et,r as u,h as gr,i as Rs,j as n,k as Ps,y as h,l as Vi,m as Ki,n as br,o as Hi,O as nn,p as Is,q as Ji,t as qi,v as Ls,w as As,x as Yi,z as Xi,A as Zn,B as Ds,L as zs,C as Zi,D as bn,N as wr,E as Qi,G as Ns,e as ea,H as ta}from"./vendor-DLktNde5.js";import{j as ke}from"./js-yaml-DW8Bub87.js";import{J as Qn}from"./jszip-B5XPD7jb.js";import{_ as Os}from"./three-DZ4NTaZx.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function o(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(s){if(s.ep)return;s.ep=!0;const a=o(s);fetch(s.href,a)}})();const eo=()=>{if(typeof window>"u"||!("Worker"in window))return null;try{return new Worker(new URL("/assets/ergogen.worker-C0JB13y3.js",import.meta.url),{type:"module"})}catch(e){return console.error("Failed to create worker:",e),null}},Ms=()=>{if(typeof window>"u"||!("Worker"in window))return null;try{return new Worker(new URL("/assets/jscad.worker-C8nLBdOi.js",import.meta.url),{type:"module"})}catch(e){return console.error("Failed to create JSCAD worker:",e),null}},na=()=>{if(typeof window>"u"||!("Worker"in window))return null;try{return new Worker(new URL("/assets/autorouter.worker-GjhIrXC0.js",import.meta.url),{type:"module"})}catch{return null}},oa="0.21.9",on={version:oa},Pt={GENERATION_WORKER_FAILED:{kind:"app",message:"The generation worker failed to load or threw an uncaught error.",fix:"Reload the page. If the error comes back, report it with this console output."},STL_WORKER_FAILED:{kind:"app",message:"The STL conversion worker failed to load or threw an uncaught error.",fix:"Reload the page. If the error comes back, turn off STL Preview in the settings and report the error with this console output."},STL_PREVIEW_FAILED:{kind:"app",message:"The 3D preview of a case failed to render.",fix:"Check that the browser has WebGL turned on. If the error comes back, turn off STL Preview in the settings and report the error with this console output."},CONFIG_INVALID:{kind:"config",message:"Ergogen could not generate the configuration.",fix:"Correct the configuration as the error under the editor says, then generate again."},INJECTION_INVALID:{kind:"config",message:"A custom footprint or template could not be loaded.",fix:"Correct or delete the custom footprint or template that the error names, then generate again."},UNCLASSIFIED:{kind:"app",message:"The app caught an error that has no diagnostic code.",fix:"Report the error with this console output, so that a maintainer can give it a code."}};class Ws extends Error{constructor(o,r){super(Pt[o].message,r);Ze(this,"code");this.name="DiagnosticError",this.code=o}}const ra="https://github.com/ceoloide/ergogen-gui/blob/main/docs/diagnostics.md",sa=".agents/skills/ergogen-gui-diagnostics/SKILL.md",ia=e=>e.toLowerCase(),aa=(e,t,o)=>{const r=Pt[e],s=ia(e);return[`${e}: ${r.message}`,...o===r.message?[]:[`Error: ${o}`],`Location: ${t}`,`Fix: ${r.fix}`,`Docs: ${ra}#${s}`,`Agents: ${sa}#${s}`].join(`
`)},to=e=>{const t=`v${Et.version}`,o=Et.version,r=Et.repository,s=r.startsWith("github:")?r.replace("github:","https://github.com/"):r.replace(/^git\+/,"").replace(/\.git$/,"");if(!e)return{label:t,url:s,displayText:o,isCustom:!1,isHash:!1,isTag:!1};if(e.includes("@")){const y=e.split("@"),x=y[1]||e;return{label:e,url:e.startsWith("ergogen@")?`${s}/releases/tag/v${x}`:`https://www.npmjs.com/package/${y[0]}`,displayText:x,isCustom:!0,isHash:!1,isTag:!0}}const a=e.startsWith("github:")?e.slice(7):e,[c,d]=a.split("#"),p=c==="ergogen/ergogen",l=`https://github.com/${c}`;if(p){if(!d)return{label:"latest",url:l,displayText:o,isCustom:!1,isHash:!1,isTag:!1};if(/^v\d+\.\d+\.\d+$/.test(d))return{label:d,url:`${l}/releases/tag/${d}`,displayText:d.slice(1),isCustom:!1,isHash:!1,isTag:!0};const y=d.length===40&&/^[0-9a-fA-F]{40}$/.test(d),x=y?t:d,f=y?`${l}/commit/${d}`:`${l}/tree/${d}`;return{label:d,url:f,displayText:x,isCustom:!0,isHash:y,isTag:!y}}if(!d)return{label:a,url:l,displayText:o,isCustom:!0,isHash:!1,isTag:!1};const g=d.length===40&&/^[0-9a-fA-F]{40}$/.test(d),m=g?t:d,b=g?`${l}/commit/${d}`:`${l}/tree/${d}`;return{label:a,url:b,displayText:m,isCustom:!0,isHash:g,isTag:!g}},no=e=>{if(e.includes("@")){const s=e.split("@"),a=s[1]||e,c=s[0];return`github:${c==="ergogen"?"ergogen/ergogen":c}#v${a}`}const t=e.startsWith("github:")?e.slice(7):e,[o,r]=t.split("#");return r?`github:${o}#${r}`:`github:${o}#v${Et.version}`},ct=e=>{const o=e.replace(/^v/,"").match(/^(\d+)\.(\d+)\.(\d+)/);return o?[Number(o[1]),Number(o[2]),Number(o[3])]:null},Fn=(e,t)=>{for(let o=0;o<3;o++){if(e[o]>t[o])return!0;if(e[o]<t[o])return!1}return!0},yr=e=>{const t=e.match(/(?:^|#|@|v)(\d+\.\d+\.\d+)/);return t?t[1]:null},ca=e=>{const t=e.startsWith("github:")?e.slice(7):e,[o]=t.split("#");return!e.startsWith("github:")&&!e.includes("/")?!1:o!=="ergogen/ergogen"},Fs=()=>{if(typeof window>"u")return!1;const e=window.navigator;return typeof window.matchMedia=="function"&&window.matchMedia("(display-mode: standalone)").matches||e.standalone===!0},Us=e=>{if(typeof window>"u")return!0;if(window.__FORCE_ANALYTICS__===!0||e.startsWith("G-TEST"))return!1;const t=window.location.hostname;return!!(t==="localhost"||t==="127.0.0.1"||t==="[::1]"||t.endsWith(".localhost"))},la=()=>{if(typeof document>"u"||!document.cookie)return;const e=document.cookie.split(";");for(const t of e){const o=t.indexOf("="),r=(o>-1?t.substring(0,o):t).trim();if(r.startsWith("_ga")){document.cookie=`${r}=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`;const a=window.location.hostname.split(".");for(;a.length>0;){const c=a.join(".");document.cookie=`${r}=; Path=/; Domain=.${c}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,document.cookie=`${r}=; Path=/; Domain=${c}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,a.shift()}}}},da=()=>{if(!(typeof indexedDB>"u"))try{indexedDB.deleteDatabase("workbox-background-sync")}catch{}},Ts=()=>typeof window>"u"||!window.location?void 0:`${window.location.origin&&window.location.origin!=="null"?window.location.origin:`${window.location.protocol||"https:"}//${window.location.hostname||"localhost"}`}${window.location.pathname||"/"}`,Kt=()=>{if(typeof document>"u"||!document.referrer)return{};let e;try{e=new URL(document.referrer)}catch{return{}}return{page_referrer:e.origin===window.location.origin?`${e.origin}${e.pathname}`:document.referrer}},Bs="ergogen:consent:sendUsageMetrics",ua="ergogen:config:sendUsageMetrics",pa="ergogen:settings";let Yt;const xr=e=>{const t=localStorage.getItem(e);if(t!==null)try{const o=JSON.parse(t);return typeof o=="boolean"?o:void 0}catch{return}},fa=()=>{const e=localStorage.getItem(pa);if(e!==null)try{const t=JSON.parse(e);return t&&typeof t=="object"&&typeof t.sendUsageMetrics=="boolean"?t.sendUsageMetrics:void 0}catch{return}},rn=()=>{if(typeof window>"u")return!1;if(Yt!==void 0)return Yt;try{const e=xr(Bs);if(e!==void 0)return e;if(xr(ua)===!1||fa()===!1)return!1}catch{return!1}return!Fs()},ha=e=>{try{localStorage.setItem(Bs,JSON.stringify(e)),Yt=void 0}catch{Yt=e}};let wt=!1;const Gs=()=>{var s;if(typeof window>"u")return;const e=rn(),t="G-46F2L343EK",o=Us(t),r=document.getElementById("gtag-script");if(r||(wt=!1),e&&t&&!o){delete window["ga-disable-"+t];const a=window,c={send_page_view:!1,allow_google_signals:!1,allow_ad_personalization_signals:!1},d=()=>{var p;return(p=a.gtag)==null?void 0:p.call(a,"set",{page_location:Ts(),...Kt()})};if(r)wt&&(d(),(s=a.gtag)==null||s.call(a,"config",t,{...c,...Kt()}),wt=!1);else{const p=document.createElement("script");p.async=!0,p.src=`https://www.googletagmanager.com/gtag/js?id=${t}`,p.id="gtag-script",document.head.appendChild(p);const l=a.dataLayer||[];a.dataLayer=l,a.gtag=function(){l.push(arguments)},a.gtag("js",new Date),d(),a.gtag("config",t,{...c,...Kt()}),wt=!1}ka()}else window["ga-disable-"+t]=!0,r&&(wt=!0),la(),da(),va()},ma=new Set(["yaml","yml","json","zip","ekb"]),ga=e=>{const t=e.lastIndexOf("."),o=t>=0?e.slice(t+1).toLowerCase():"";return ma.has(o)?o:"other"},ba=new Set(["footprint","outline","template"]),Vs=e=>ba.has(e)?e:"other",wa=100,ya=/^at\s|^[^\s@]*@\S+:\d+:\d+$/,xa=e=>{if(!e.stack)return;const t=String(e),r=(e.stack.startsWith(t)?e.stack.slice(t.length):e.stack).split(`
`).map(s=>s.trim()).filter(s=>ya.test(s));return r.length>0?r.join(" ").slice(0,wa):void 0},G=(e,t)=>{if(rn()&&!Us("G-46F2L343EK")&&window.gtag){const r={page_location:Ts(),...Kt()};window.gtag("set",r),window.gtag("event",e,{...r,gui_version:on.version,ergogen_version:no("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935"),is_pwa:Fs(),...t})}},Xt=(e,t,o,r="UNCLASSIFIED")=>{const s=e instanceof Error?e.message:e,a=e instanceof Ws?e.code:r;console.error(aa(a,o,s)),G("exception",{description:`[${o}] ${a}`,fatal:t,error_stack:e instanceof Error?xa(e):void 0,error_code:a,error_kind:Pt[a].kind,error_location:o})};let Zt=!1;const Ks=e=>{Xt(e.error||e.message,!1,"unhandled_error")},Hs=e=>{Xt(e.reason||"Unhandled Promise Rejection",!1,"unhandled_rejection")},ka=()=>{typeof window>"u"||Zt||(window.addEventListener("error",Ks),window.addEventListener("unhandledrejection",Hs),Zt=!0)},va=()=>{typeof window>"u"||Zt&&(window.removeEventListener("error",Ks),window.removeEventListener("unhandledrejection",Hs),Zt=!1)};function _a(e){function t(l,g){return l>>>g|l<<32-g}const o=[],r=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],s=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],a=unescape(encodeURIComponent(e));for(let l=0;l<a.length;l++){const g=a.charCodeAt(l);o[l>>2]|=g<<24-l%4*8}const c=a.length;o[c>>2]|=128<<24-c%4*8;const d=(c+8>>6)+1;o[d*16-1]=c*8;for(let l=0;l<d;l++){const g=[];for(let R=0;R<16;R++)g[R]=o[l*16+R]||0;for(let R=16;R<64;R++){const C=t(g[R-15],7)^t(g[R-15],18)^g[R-15]>>>3,O=t(g[R-2],17)^t(g[R-2],19)^g[R-2]>>>10;g[R]=g[R-16]+C+g[R-7]+O|0}let m=r[0],b=r[1],y=r[2],x=r[3],f=r[4],I=r[5],P=r[6],E=r[7];for(let R=0;R<64;R++){const C=t(f,6)^t(f,11)^t(f,25),O=f&I^~f&P,W=E+C+O+s[R]+g[R]|0,L=t(m,2)^t(m,13)^t(m,22),S=m&b^m&y^b&y,M=L+S|0;E=P,P=I,I=f,f=x+W|0,x=y,y=b,b=m,m=W+M|0}r[0]=r[0]+m|0,r[1]=r[1]+b|0,r[2]=r[2]+y|0,r[3]=r[3]+x|0,r[4]=r[4]+f|0,r[5]=r[5]+I|0,r[6]=r[6]+P|0,r[7]=r[7]+E|0}let p="";for(let l=0;l<8;l++){const g=r[l];p+=(g>>>24&255).toString(16).padStart(2,"0"),p+=(g>>>16&255).toString(16).padStart(2,"0"),p+=(g>>>8&255).toString(16).padStart(2,"0"),p+=(g&255).toString(16).padStart(2,"0")}return p}function Js(e,t){if(!e||typeof e!="object")return!1;const o=e;for(const r of t)if(o[r]===!0)return!0;for(const r of Object.keys(o))if(Js(o[r],t))return!0;return!1}const wn=e=>Math.round((e+Number.EPSILON)*100)/100,kr=e=>{if(!e||typeof e!="object")return;const t=e.meta;if(!t||typeof t!="object")return;const o=t.zone;if(o){if(typeof o=="object"&&o!==null)return o.name;if(typeof o=="string")return o}},yn=e=>typeof e=="number"||typeof e=="string"||typeof e=="object"&&e!==null;function ja(e,t,o,r){const s=ke.load(e)||{},a=ke.load(t)||{},c=s.outlines||{},d=Object.keys(c),p=d.filter(V=>!V.startsWith("_")).length,l=d.length,g=Object.keys(s.pcbs||{}).length,m=Object.keys(s.cases||{}).length,b=Js(s.pcbs,["reversible","reverse"]),y=s.meta||{},x=y.name??"no_name",f=y.author??"no_author",I=s.points||{},P=Object.keys(I.zones||{}).length,E=I.zones||{},R=Object.keys(E),C=yn(I.mirror),O=C||Object.values(E).some(V=>yn(V==null?void 0:V.mirror)),W=R.filter(V=>{const T=E[V];return T&&typeof T=="object"&&("columns"in T||"rows"in T)}),L=W.length,S=L>0;let M="",D="",k="",v=0;const A=Object.keys(a);if(S){const V=[...W].sort(),T=[],N=[],Z=[];for(const J of V){const X=E[J],le=Object.keys((X==null?void 0:X.columns)||{}),me=Object.keys((X==null?void 0:X.rows)||{}),ge=C||yn(X==null?void 0:X.mirror);let ve=A.filter(Ce=>{const Ie=a[Ce];if(kr(Ie)!==J)return!1;if(Ie&&typeof Ie=="object"){const Q=Ie.meta;if(Q&&typeof Q=="object"&&Q.mirrored===!0)return!1}return!0}).length;ge&&(ve*=2),T.push(le.length),N.push(me.length),Z.push(ve),v+=ve}M=T.join(","),D=N.join(","),k=Z.join(",")}const U=A.map(V=>{const T=a[V],N=kr(T),J=(N?W.includes(N):!1)?"K":"A",X=wn((T==null?void 0:T.x)??0),le=wn((T==null?void 0:T.y)??0),me=wn((T==null?void 0:T.r)??0);return{name:V,type:J,x:X,y:le,r:me}});U.sort((V,T)=>V.x!==T.x?V.x-T.x:V.y!==T.y?V.y-T.y:V.r!==T.r?V.r-T.r:V.name.localeCompare(T.name));const z=U.map(V=>`${V.type}${V.x.toString()};${V.y.toString()};${V.r.toString()}`).join("|"),F=`${x}|${f}|${z}`,Y=_a(F).substring(0,12),se=!O&&b?v*2:v;return{total_generation_time_ms:o,count_outlines:p,count_raw_outlines:l,count_pcbs:g,count_cases:m,is_reversible:b,is_mirrored:O,count_zones:P,matrix_zones:L,has_matrix:S,matrix_col_counts:M,matrix_row_counts:D,matrix_key_counts:k,matrix_keys:v,keyboard_keys:se,config_id:Y,previous_config_id:r}}const dt=e=>Array.isArray(e)&&e.length===3&&typeof e[0]=="string"&&typeof e[1]=="string"&&typeof e[2]=="string",qs=(e,t,o)=>!o||o.length===0?{hasConflict:!1}:o.some(s=>dt(s)&&s[0]===e&&s[1]===t)?{hasConflict:!0,conflictingName:t}:{hasConflict:!1},$a=(e,t)=>{if(!t||t.length===0)return[];const o=[];for(const r of e){if(!dt(r))continue;const[s,a]=r,c=qs(s,a,t);c.hasConflict&&o.push({injection:r,conflict:c})}return o},Ys=(e,t,o)=>{if(!o||o.length===0)return t;const r=new Set(o.filter(c=>dt(c)&&c[0]===e).map(c=>c[1]));let s=1,a=`${t}_${s}`;for(;r.has(a);)s++,a=`${t}_${s}`;return a},xn=(e,t,o)=>{const r=t?[...t]:[];for(const s of e){if(!dt(s)){console.warn("[mergeInjectionArraysWithResolution] Skipping invalid injection format:",s);continue}const[a,c,d]=s;if(!qs(a,c,r).hasConflict)r.push([a,c,d]);else{if(o==="skip")continue;if(o==="overwrite"){const l=r.findIndex(g=>dt(g)&&g[0]===a&&g[1]===c);l!==-1&&(r[l]=[a,c,d])}else if(o==="keep-both"){const l=Ys(a,c,r);r.push([a,l,d])}}}return r},sn=e=>{const[t,o]=u.useState([]),r=t.length>0?t[0]:null,[s,a]=u.useState(null),[c,d]=u.useState(null),[p,l]=u.useState(null),g=u.useCallback(async(x,f,I=null,P)=>{var L,S,M;const E=P||e.getCurrentInjections();if(x.length===0){e.setInjectionInput(E),e.setConfigInput(f),await e.generateNow(f,E,{pointsonly:!1}),await((L=e.onComplete)==null?void 0:L.call(e,f,E));return}const R=x.filter(D=>dt(D)?!0:(console.warn("[useInjectionConflictResolution] Skipping invalid injection format:",D),!1));if(R.length===0){e.setInjectionInput(E),e.setConfigInput(f),await e.generateNow(f,E,{pointsonly:!1}),await((S=e.onComplete)==null?void 0:S.call(e,f,E));return}const C=$a(R,E);if(C.length>0&&!I){const D=C.map(k=>({injection:k.injection,conflict:k.conflict}));G("conflict_encountered",{conflict_count:C.length}),o(D),a(R),d(f),l(E);return}const W=xn(R,E,I||"skip");e.setInjectionInput(W),e.setConfigInput(f),await e.generateNow(f,W,{pointsonly:!1}),await((M=e.onComplete)==null?void 0:M.call(e,f,W))},[e]),m=u.useCallback(async(x,f)=>{var I,P;if(!(!s||!c||t.length===0))if(f){G("conflict_resolved",{strategy:x,apply_to_all:!0,remaining_count:t.length});const E=xn(s,p||e.getCurrentInjections(),x);e.setInjectionInput(E),e.setConfigInput(c),await e.generateNow(c,E,{pointsonly:!1}),await((I=e.onComplete)==null?void 0:I.call(e,c,E)),o([]),a(null),d(null),l(null)}else{G("conflict_resolved",{strategy:x,apply_to_all:!1,remaining_count:t.length});const E=t[0],[R,C]=E.injection,O=E.injection,W=t.slice(1);o(W);let L=[...p||e.getCurrentInjections()],S=[...s||[]];if(x==="overwrite")L=L.filter(M=>!(M[0]===R&&M[1]===C));else if(x==="skip")S=S.filter(M=>!(M[0]===R&&M[1]===C&&M[2]===O[2]));else if(x==="keep-both"){const M=Ys(R,C,L),D=[R,M,O[2]];L=[...L,D],S=S.filter(k=>!(k[0]===R&&k[1]===C&&k[2]===O[2]))}if(l(L),a(S),W.length===0){const M=xn(S,L,"skip");e.setInjectionInput(M),e.setConfigInput(c),await e.generateNow(c,M,{pointsonly:!1}),await((P=e.onComplete)==null?void 0:P.call(e,c,M)),a(null),d(null),l(null)}}},[s,c,p,t,e]),b=u.useCallback(()=>{var x;G("conflict_cancelled",{remaining_count:t.length}),o([]),a(null),d(null),l(null),(x=e.setError)==null||x.call(e,"Loading cancelled by user")},[e,t.length]);return{currentConflict:u.useMemo(()=>r?{name:r.injection[1],type:r.injection[0]}:null,[r]),processInjectionsWithConflictResolution:g,handleConflictResolution:m,handleConflictCancel:b}},Ca={templates:"4.3.0",outlines:"4.3.0"},At=()=>Et.version,vr=e=>{const t=e.split("-")[0].replace(/^v/,"").split(".");for(;t.length<3;)t.push("0");return t.length>3||!t.every(o=>/^\d+$/.test(o))?null:[Number(t[0]),Number(t[1]),Number(t[2])]},Sa=(e,t)=>{const o=vr(e),r=vr(t);if(!o||!r)return!1;const[s,a,c]=o,[d,p,l]=r;return s===d&&(a>p||a===p&&c>=l)},Ea=(e,t)=>{const o=ct(t),r=ct(Ca[e]);return o!==null&&r!==null?Fn(o,r):!1},Ra=()=>({templates:"",outlines:""}),he=e=>{if(typeof window<"u"&&window.location)try{const r=new URLSearchParams(window.location.search).get(`ff_${e}`);if(r==="true")return!0;if(r==="false")return!1}catch(o){console.warn("[FeatureFlags] Failed to check URL query parameters:",o)}const t=Ra()[e];return t==="true"?!0:t==="false"?!1:Ea(e,At())},Pa=50*1024*1024,Ia=10*1024*1024,kn=(e,t)=>{const o=`${t}/`;let r=e;return r.startsWith(o)&&(r=r.substring(o.length)),r=r.replace(/\.(js|svg)$/,""),r},La=e=>{let t=e.file("config.yaml")||e.file("config.yml");if(!t){const o=e.file(/^config\.(yaml|yml)$/i);o&&o.length>0&&(t=o[0])}if(!t)throw new Error("The archive is missing a config.yaml file in the root directory.");return t},Un=(e,t)=>{if(t&&e>Pa)throw new Error(`File exceeds the maximum size limit of 50MB for archives (current size: ${(e/(1024*1024)).toFixed(1)}MB).`);if(!t&&e>Ia)throw new Error(`File exceeds the maximum size limit of 10MB for text files (current size: ${(e/(1024*1024)).toFixed(1)}MB).`)},Xs=(e,t,o)=>{const r=[];return e.forEach(s=>r.push(["footprint",s.name,s.content])),t.forEach(s=>r.push(["outline",s.name,s.content])),o.forEach(s=>r.push(["template",s.name,s.content])),r},Aa=async e=>{let t;try{t=await Qn.loadAsync(e)}catch{throw new Error("The file appears to be corrupted. Please verify the file and try again.")}const r=await La(t).async("string"),s=[],a=[];return t.forEach((c,d)=>{if(d.dir)return;const p=c.startsWith("outlines/")&&/\.(js|svg)$/.test(c);if(!(!p&&!c.endsWith(".js"))){if(c.startsWith("footprints/")){const l=d.async("string").then(g=>{const m=kn(c,"footprints");s.push({type:"footprint",name:m,content:g})});a.push(l)}else if(p&&he("outlines")){const l=d.async("string").then(g=>{const m=kn(c,"outlines");s.push({type:"outline",name:m,content:g})});a.push(l)}else if(c.startsWith("templates/")&&he("templates")){const l=d.async("string").then(g=>{const m=kn(c,"templates");s.push({type:"template",name:m,content:g})});a.push(l)}}}),await Promise.all(a),{config:r,injections:s}},Da=40,za=3;class ce extends Error{constructor(t){super(t),this.name="RateLimitError"}}const Na=/^[A-Z][a-z]{2}, \d{2} [A-Z][a-z]{2} \d{4} \d{2}:\d{2}:\d{2} GMT$/,Oa=e=>{const t=(e==null?void 0:e.trim())??"";let o;if(/^\d+$/.test(t))o=Number(t);else if(Na.test(t))o=Math.ceil((Date.parse(t)-Date.now())/1e3);else return null;return o>0?o:null},Ma=e=>{const[t,o]=e<60?[e,"second"]:e<3600?[Math.ceil(e/60),"minute"]:[Math.ceil(e/3600),"hour"];return`${t} ${o}${t===1?"":"s"}`},It=(e,t)=>{const o=Oa(t.headers.get("Retry-After")),r=o===null?"":` ${Ma(o)}`;return`Too many requests to ${e}. Please wait${r} and try again.`};class Lt extends Error{constructor(t){super(t),this.name="NotFoundError"}}const Zs=/^https?:\/\//i,Wa=/^[a-zA-Z0-9-]+\/[a-zA-Z0-9_.-]+$/,an=e=>{const t=e.trim();return Wa.test(t)?new URL(`https://github.com/${t}`):new URL(Zs.test(t)?t:`https://${t}`)};class Fa{constructor(){Ze(this,"providersByHostname",new Map);Ze(this,"otherHostsProvider",null)}register(t,o=[]){o.length===0&&(this.otherHostsProvider=t);for(const r of o)this.providersByHostname.set(r,t)}resolveHostname(t){return this.providersByHostname.get(t)??null}resolve(t){let o;try{o=an(t).hostname}catch{return null}return this.resolveHostname(o)??(Zs.test(t.trim())?this.otherHostsProvider:null)}}const ut=new Fa,Ua=e=>{const t=[],o=e.split(`
`);let r={};for(const s of o){const a=s.trim();if(a.startsWith("[submodule"))r.path&&r.url&&t.push({path:r.path,url:r.url}),r={};else{const c=a.indexOf("=");if(c!==-1){const d=a.substring(0,c).trim(),p=a.substring(c+1).trim();d==="path"?r.path=p:d==="url"&&(r.url=p)}}}return r.path&&r.url&&t.push({path:r.path,url:r.url}),t},_r=e=>/^[A-Za-z0-9_.-]+$/.test(e)&&e!=="."&&e!=="..",Qs=e=>{if(e.length!==2)return null;const[t,o]=e,r=o.replace(/\.git$/,"");return!_r(t)||!_r(r)?null:{owner:t,repo:r}},Ta=e=>e.startsWith("ssh://")||!e.includes("://")&&/^[^/]*:/.test(e),Ba=/^ssh:\/\/[\w.-]+@([^/:]+)(?::\d+)?\/(.*)$/,Ga=/^[\w.-]+@([^/:]+):(.*)$/,Va=(e,t)=>{const r=(t.startsWith("ssh://")?Ba:Ga).exec(t);if(!r)return null;const[,s,a]=r,c=Qs(a.replace(/\/$/,"").split("/"));if(!c)return null;const d=s.toLowerCase(),p=ut.resolveHostname(d);return p instanceof Dt?{provider:p,host:void 0,...c}:e.host&&new URL(e.host).hostname===d?{...e,...c}:null},Ka=(e,t)=>{if(Ta(t))return Va(e,t);if(!t.startsWith("./")&&!t.startsWith("../")){const a=ut.resolve(t);if(!(a instanceof Dt))return null;try{const{owner:c,repo:d,host:p}=a.parseUrl(t);return{provider:a,owner:c,repo:d,host:p}}catch{return null}}const o=[e.owner,e.repo];let r=t.endsWith("/")?t.slice(0,-1):t;for(;r.startsWith("./")||r.startsWith("../");)if(r.startsWith("./"))r=r.slice(2);else{if(o.pop()===void 0)return null;r=r.slice(3)}o.push(...r.split("/"));const s=Qs(o);return s&&{...e,...s}};class Dt{async fetchConfig(t){const o=this.parseUrl(t),{owner:r,repo:s,branch:a,filePath:c,isRepoRoot:d}=o,p=o.host;console.log(`[GitHub] Starting fetch of ${r}/${s}`);const l=()=>({footprints:[],outlines:[],templates:[],pinnedCommits:new Map}),g=async(b,y,x,f,I,P)=>{const{footprints:E,outlines:R,templates:C,pinnedCommits:O}=b;try{const W=await this.fetchFileContent(r,s,".gitmodules",x,p),L=Ua(W);for(const S of L)if(S.path.includes(f)||S.path.includes(I)&&he("outlines")||S.path.includes(P)&&he("templates")){const M=S.path.includes(I),D=S.path.includes(P),k=M?I:D?P:f,v=M?R:D?C:E,A=S.path.substring(S.path.indexOf(k)+k.length+1),U=Ka({provider:this,owner:r,repo:s,host:p},S.url);if(!U){console.warn(`Skipped submodule ${S.path}: the app cannot read its URL`);continue}const z=T=>U.provider.fetchFootprintsFromDirectory(U.owner,U.repo,"",T,M?[".js",".svg"]:[".js"],U.host),F=O.get(S.path);let K=[],Y="the listing of its folder gives no pinned commit";if(F)try{K=await z(F),Y=`no file loaded at its pinned commit ${F}`}catch(T){if(T instanceof ce)throw T;Y=T instanceof Lt?`its repository has no commit ${F}`:`the read at its pinned commit ${F} failed with ${T}`}let se="";if(K.length)se=`at its pinned commit ${F}`;else for(const T of["main","master"])try{K=await z(T),se=`from its branch ${T}, because ${Y}`;break}catch(N){if(N instanceof ce)throw N;if(!(N instanceof Lt)||T==="master"){console.warn(`Failed to fetch submodule footprints of ${S.path}`);break}}se&&console.log(`[GitHub] Read submodule ${S.path} ${se}`);const V=K.map(T=>({name:A?`${A}/${T.name}`:T.name,content:T.content}));v.push(...V)}}catch(W){if(W instanceof ce)throw W}};if(!d){if(!c)throw new Error("Invalid URL. File path not specified.");const b=await this.fetchFileContent(r,s,c,a,p);Un(b.length,!1);const y=c.split("/").pop()||"";if(!(y==="config.yaml"||y==="config.yml"))return{config:b,footprints:[],outlines:[],templates:[],configPath:y};const f=l(),{footprints:I,outlines:P,templates:E,pinnedCommits:R}=f,C=c.substring(0,c.lastIndexOf("/")),O=C?`${C}/footprints`:"footprints",W=C?`${C}/outlines`:"outlines",L=C?`${C}/templates`:"templates";try{const S=await this.fetchFootprintsFromDirectory(r,s,O,a,[".js"],p,R);I.push(...S)}catch(S){if(S instanceof ce)throw S}if(he("outlines"))try{const S=await this.fetchFootprintsFromDirectory(r,s,W,a,[".js",".svg"],p,R);P.push(...S)}catch(S){if(S instanceof ce)throw S}if(he("templates"))try{const S=await this.fetchFootprintsFromDirectory(r,s,L,a,[".js"],p,R);E.push(...S)}catch(S){if(S instanceof ce)throw S}return await g(f,C,a,O,W,L),{config:b,footprints:I,outlines:P,templates:E,configPath:y}}const m=async b=>{const y=l(),{footprints:x,outlines:f,templates:I,pinnedCommits:P}=y;let E="",R="",C=!0;try{E=await this.fetchFileContent(r,s,"config.yaml",b,p),R=""}catch(S){if(S instanceof ce)throw S;try{E=await this.fetchFileContent(r,s,"config.yml",b,p),R=""}catch(M){if(M instanceof ce)throw M;try{E=await this.fetchFileContent(r,s,"ergogen/config.yaml",b,p),R="ergogen"}catch(D){if(D instanceof ce)throw D;try{E=await this.fetchFileContent(r,s,"ergogen/config.yml",b,p),R="ergogen"}catch(k){if(k instanceof ce)throw k;const{configYamls:v,anyYamls:A}=await this.bfsForYamlFiles(r,s,b,p);if(v.length>0){const U=v[0];E=await this.fetchFileContent(r,s,U,b,p),R=U.includes("/")?U.substring(0,U.lastIndexOf("/")):""}else if(A.length>0){const U=A[0];E=await this.fetchFileContent(r,s,U,b,p),R=U.includes("/")?U.substring(0,U.lastIndexOf("/")):"",C=!1}else throw new Error("No YAML configuration files found in repository")}}}}if(Un(E.length,!1),!C)return{config:E,footprints:[],outlines:[],templates:[],configPath:R};const O=R?`${R}/footprints`:"footprints",W=R?`${R}/outlines`:"outlines",L=R?`${R}/templates`:"templates";try{const S=await this.fetchFootprintsFromDirectory(r,s,O,b,[".js"],p,P);x.push(...S)}catch(S){if(S instanceof ce)throw S}if(he("outlines"))try{const S=await this.fetchFootprintsFromDirectory(r,s,W,b,[".js",".svg"],p,P);f.push(...S)}catch(S){if(S instanceof ce)throw S}if(he("templates"))try{const S=await this.fetchFootprintsFromDirectory(r,s,L,b,[".js"],p,P);I.push(...S)}catch(S){if(S instanceof ce)throw S}return await g(y,R,b,O,W,L),{config:E,footprints:x,outlines:f,templates:I,configPath:R}};if(a!=="main")return await m(a);try{return await m("main")}catch(b){if(b instanceof ce)throw b;return await m("master")}}async fetchFootprintsFromDirectory(t,o,r,s,a,c,d){const p=[],l=async g=>{try{const m=await this.listDirectory(t,o,g,s,c);for(const b of m){const y=b.path.startsWith(g)?b.path:g?`${g}/${b.path}`:b.path;if(b.type==="file"){if(a.some(f=>b.name.endsWith(f)))try{const f=await this.fetchFileContent(t,o,y,s,c),I=r?y.slice(r.length+1).replace(/\.[^/.]+$/,""):y.replace(/\.[^/.]+$/,"");console.log(`[GitHub] Loaded footprint: ${I}`),p.push({name:I,content:f})}catch(f){if(f instanceof ce)throw f;const I=f;console.warn(`Failed to fetch file content: ${y}`,I.stack||I)}}else b.type==="dir"?await l(y):b.type==="submodule"&&(d==null||d.set(y,b.commit))}}catch(m){if(m instanceof ce||g===r)throw m}};return await l(r),p}async bfsForYamlFiles(t,o,r,s){const a=[],c=[],d=[{path:"",depth:0}],p=new Set;let l=0;for(;d.length>0&&l<Da;){const{path:g,depth:m}=d.shift();if(!p.has(g)){p.add(g);try{l++;const b=await this.listDirectory(t,o,g,r,s);for(const y of b)if(y.type==="file"){const x=y.name.toLowerCase();(x.endsWith(".yaml")||x.endsWith(".yml"))&&!x.startsWith(".")&&x.replace(/\.(yaml|yml)$/,"")!=="metadata"&&x.replace(/\.(yaml|yml)$/,"")!=="virtual_env"&&(y.name==="config.yaml"||y.name==="config.yml"?a.push(y.path):c.push(y.path))}else y.type==="dir"&&m<za&&(y.name.startsWith(".")||d.push({path:y.path,depth:m+1}));if(a.length>0||c.length>0&&(d.length===0||d[0].depth>m))break}catch(b){if(b instanceof ce)throw b;continue}}}return{configYamls:a,anyYamls:c}}}const Ha=(e,t)=>{var d,p,l,g;if(!e)return{isLimitExceeded:!1,error:null};if(t.includes("raw.githubusercontent.com"))return e.status===429?(console.warn("[GitHub] Raw content rate limit exceeded (429). Please wait 30 minutes and try again."),{isLimitExceeded:!0,error:"You've reached your hourly request allowance for loading content from GitHub. Please wait 30 minutes and try again."}):{isLimitExceeded:!1,error:null};const r=((d=e.headers)==null?void 0:d.get("X-RateLimit-Limit"))||"unknown",s=((p=e.headers)==null?void 0:p.get("X-RateLimit-Remaining"))||"unknown",a=((l=e.headers)==null?void 0:l.get("X-RateLimit-Used"))||"unknown",c=((g=e.headers)==null?void 0:g.get("X-RateLimit-Reset"))||"unknown";if(console.log(`[GitHub Rate Limit] Limit: ${r}, Remaining: ${s}, Used: ${a}, Reset: ${c}`),e.status===429)return{isLimitExceeded:!0,error:It("api.github.com",e)};if(e.status===403&&s==="0")return console.warn("[GitHub] Rate limit exceeded. Please wait and try again in about an hour."),{isLimitExceeded:!0,error:"Cannot load from GitHub right now. You've used your hourly request allowance. Please wait about an hour and try again."};if(s!=="unknown"&&r!=="unknown"){const m=parseInt(r),b=parseInt(s),y=(m-b)/m*100;if(y>=80&&b>0)return console.warn(`[GitHub] Approaching rate limit: ${y.toFixed(1)}% used`),{isLimitExceeded:!1,error:"Loading from GitHub may become unavailable soon. You've used most of your hourly request allowance. This will reset within an hour."}}return{isLimitExceeded:!1,error:null}};class Ja extends Dt{constructor(){super(...arguments);Ze(this,"rateLimitWarning",null)}parseUrl(o){let r="main",s;const a=an(o).pathname.split("/").filter(Boolean);if(a.length<2)throw new Error("Invalid GitHub URL. Must contain owner and repository.");const c=a[0];let d=a[1];const p=a.length===2||a.length===4&&a[2]==="tree";return p?a.length===4&&(r=a[3]):a[2]==="blob"||a[2]==="tree"?(r=a[3],s=a.slice(4).join("/")):s=a.slice(2).join("/"),d.endsWith(".git")&&(d=d.slice(0,-4)),{owner:c,repo:d,branch:r,filePath:s,isRepoRoot:p}}async fetchFileContent(o,r,s,a){const c=`https://raw.githubusercontent.com/${o}/${r}/${a}/${s}`,d=await fetch(c);if(this.checkRateLimits(d,c),!d.ok)throw new Error(`Failed to fetch file content from GitHub: ${d.status}`);return await d.text()}async listDirectory(o,r,s,a){const c=`https://api.github.com/repos/${o}/${r}/contents/${s}?ref=${a}`,d=await fetch(c);if(this.checkRateLimits(d,c),!d.ok){const g=`Failed to list directory from GitHub: ${d.status}`;throw d.status===404?new Lt(g):new Error(g)}const p=await d.json();let l=[];if(Array.isArray(p))l=p;else if(p&&typeof p=="object"&&"tree"in p&&Array.isArray(p.tree))l=p.tree;else throw new Error("Target path is not a directory");return l.map(g=>{const m=g.name||g.path.split("/").pop()||"";return g.type==="file"&&g.download_url===null?{name:m,path:g.path,type:"submodule",commit:g.sha}:{name:m,path:g.path,type:g.type==="tree"?"dir":g.type==="blob"?"file":g.type}})}checkRateLimits(o,r){const s=Ha(o,r);if(s.error&&!this.rateLimitWarning&&(this.rateLimitWarning=s.error),s.isLimitExceeded)throw new ce(s.error||"Rate limit exceeded")}async fetchConfig(o){this.rateLimitWarning=null;const r=await super.fetchConfig(o);return this.rateLimitWarning&&(r.rateLimitWarning=this.rateLimitWarning),r}}ut.register(new Ja,["github.com","www.github.com"]);const ei=async e=>{const t=ut.resolve(e);if(!t)throw new Error("Unsupported repository provider URL");return t.fetchConfig(e)};function ti(e){return e.get("github")||e.get("codeberg")||e.get("forgejo")||e.get("gitea")||null}const qa="Forgejo/Gitea requires a URL including the host (e.g., host/owner/repo)";function ni(e,t){const o=t.trim();if(o.includes("://")||o.includes("github.com")||o.includes("codeberg.org"))return{url:o};switch(e){case"github":return{url:`https://github.com/${o}`};case"codeberg":return{url:`https://codeberg.org/${o}`};case"forgejo":{const r=o.split("/");return r.length>=2&&r[0].includes(".")?{url:`https://${o}`}:{error:qa}}}}class Ya extends Dt{parseUrl(t){let o="main",r;const s=an(t).pathname.split("/").filter(Boolean);if(s.length<2)throw new Error("Invalid Codeberg URL. Must contain owner and repository name.");const a=s[0];let c=s[1];const d=s.length===2||s.length===5&&s[2]==="src"&&(s[3]==="branch"||s[3]==="commit");return d?s.length===5&&(o=s[4]):s.length>=5&&s[2]==="src"&&(s[3]==="branch"||s[3]==="commit")?(o=s[4],r=s.slice(5).join("/")):r=s.slice(2).join("/"),c.endsWith(".git")&&(c=c.slice(0,-4)),{owner:a,repo:c,branch:o,filePath:r,isRepoRoot:d}}async fetchFileContent(t,o,r,s){const a=`https://codeberg.org/api/v1/repos/${t}/${o}/raw/${r}?ref=${s}`,c=await fetch(a);if(c.status===429)throw new ce(It("codeberg.org",c));if(!c.ok)throw new Error(`Failed to fetch file content from Codeberg API: ${c.status}`);return await c.text()}async listDirectory(t,o,r,s){const a=r?`/${r}`:"",c=`https://codeberg.org/api/v1/repos/${t}/${o}/contents${a}?ref=${s}`,d=await fetch(c);if(d.status===429)throw new ce(It("codeberg.org",d));if(!d.ok){const l=`Failed to list directory from Codeberg API: ${d.status}`;throw d.status===404?new Lt(l):new Error(l)}const p=await d.json();if(!Array.isArray(p))throw new Error("Target path is not a directory");return p.map(l=>{const g=l.path||l.name;return l.type==="submodule"?{name:l.name,path:g,type:"submodule",commit:l.sha}:{name:l.name,path:g,type:l.type}})}}ut.register(new Ya,["codeberg.org","www.codeberg.org"]);class Xa extends Dt{parseUrl(t){let o="",r="",s="main",a,c=!0;const d=an(t),p=d.origin,l=d.pathname.split("/").filter(Boolean);if(l.length<2)throw new Error("Invalid Forgejo/Gitea URL. Must contain owner and repository name.");return o=l[0],r=l[1],c=l.length===2||l.length===5&&l[2]==="src"&&(l[3]==="branch"||l[3]==="commit"),c?l.length===5&&(s=l[4]):l.length>=5&&l[2]==="src"&&(l[3]==="branch"||l[3]==="commit")?(s=l[4],a=l.slice(5).join("/")):a=l.slice(2).join("/"),r.endsWith(".git")&&(r=r.slice(0,-4)),{owner:o,repo:r,branch:s,filePath:a,isRepoRoot:c,host:p}}async fetchFileContent(t,o,r,s,a){const c=`${a}/api/v1/repos/${t}/${o}/raw/${r}?ref=${s}`,d=await fetch(c);if(d.status===429)throw new ce(It(new URL(a).host,d));if(!d.ok)throw new Error(`Failed to fetch file content from Gitea/Forgejo API: ${d.status}`);return await d.text()}async listDirectory(t,o,r,s,a){const c=r?`/${r}`:"",d=`${a}/api/v1/repos/${t}/${o}/contents${c}?ref=${s}`,p=await fetch(d);if(p.status===429)throw new ce(It(new URL(a).host,p));if(!p.ok){const g=`Failed to list directory from Gitea/Forgejo API: ${p.status}`;throw p.status===404?new Lt(g):new Error(g)}const l=await p.json();if(!Array.isArray(l))throw new Error("Target path is not a directory");return l.map(g=>{const m=g.path||g.name;return g.type==="submodule"?{name:g.name,path:m,type:"submodule",commit:g.sha}:{name:g.name,path:m,type:g.type}})}}const Za=new Xa;ut.register(Za);const Qa=({processInjectionsWithConflictResolution:e,setError:t,showAddressError:o})=>{const[r,s]=u.useState(!1),a=u.useRef(!1);return u.useEffect(()=>{const c=async()=>{const d=new URLSearchParams(window.location.search),p=d.get("github"),l=d.get("codeberg");let g=ti(d);if(g){if(l&&!l.includes("codeberg.org"))g=`https://codeberg.org/${l}`;else if(p&&!p.includes("github.com"))g=`https://github.com/${p}`;else if(!p&&!l){const m=ni("forgejo",g);if("error"in m){o(m.error);return}g=m.url}s(!0),console.log("[useConfigLoader] Loading from URL parameter:",g);try{const m=await ei(g);console.log("[useConfigLoader] Fetch result:",{configLength:m.config.length,footprintsCount:m.footprints.length,outlinesCount:m.outlines.length,configPath:m.configPath,rateLimitWarning:m.rateLimitWarning}),m.rateLimitWarning&&t(m.rateLimitWarning);const b=Xs(m.footprints,m.outlines,m.templates);await e(b,m.config)}catch(m){console.error("[useConfigLoader] Failed to load from remote repository:",m),o(`Failed to load from remote repository: ${m instanceof Error?m.message:String(m)}`)}finally{s(!1)}}};a.current||(a.current=!0,c())},[e,t,o]),{isLoading:r}},jr="background-preview-",ec=()=>({version:0,active:null,settledVersion:null,settledRequestKey:null}),tc=e=>!e||!e.startsWith(jr)?null:e.slice(jr.length),$r=(e,t,o,r)=>JSON.stringify([e,t,o,r]),nc=(e,t,o,r)=>{var a;if(!o)return!1;const s=((a=e.active)==null?void 0:a.requestKey)??e.settledRequestKey;return s===t||r!==void 0&&s===r},oc=(e,t)=>{e.version+=1;const r={requestId:`${t.isManual?"ergogen-manual":"ergogen-generate"}-${e.version}-${t.now??Date.now()}`,version:e.version,targetConfigId:t.targetConfigId,requestKey:t.requestKey,isManual:t.isManual};return e.active=r,e.settledVersion=null,e.settledRequestKey=null,r},rc=(e,t)=>{const o=tc(t.requestId);if(o!==null)return{kind:"background-preview",configId:o};if(!e.active||t.requestId!==e.active.requestId)return{kind:"stale"};const r=e.active;return e.active=null,t.type==="error"?(e.settledVersion=null,e.settledRequestKey=null,{kind:"active-error",isManual:r.isManual}):t.type==="success"?(e.settledVersion=r.version,e.settledRequestKey=r.requestKey,{kind:"active-success",version:r.version,targetConfigId:r.targetConfigId,isManual:r.isManual}):(e.settledVersion=null,e.settledRequestKey=null,{kind:"active-unknown",isManual:r.isManual})},sc=(e,t)=>e.active===null&&e.settledVersion!==null&&t===e.settledVersion,vn=e=>{e.active=null,e.settledVersion=null,e.settledRequestKey=null},Cr=e=>{e.version+=1,e.active=null,e.settledVersion=null,e.settledRequestKey=null};class Ae extends Error{constructor(o,r){super(r);Ze(this,"name","AutorouteFailure");Ze(this,"reason");this.reason=o}}const ic=2e4,ac='The autorouter reads only KiCad 8 boards. Please add "template: kicad8" to your PCB definition.',cc=({name:e,message:t,code:o})=>e==="KicadPcbError"&&o==="kicad-version-unsupported"?new Ae("unsupported_board",ac):e==="UnsupportedBoardError"?new Ae("unsupported_board",t):e==="KicadPcbError"||e==="DsnParseError"||e==="ExtraRulesError"?new Ae("parse_error",t):new Ae("unknown",t),lc=(e,t,o,r,s)=>new Promise((a,c)=>{const d=new AbortController,p={signal:d.signal},l=()=>{d.abort(),s()},g=b=>{l(),c(b)},m=()=>g(new Ae("worker_crash","The autorouter stopped unexpectedly."));e.addEventListener("message",b=>{const y=b.data;y.id===t.id&&(y.type==="progress"?r==null||r(y.progress):y.type==="success"?(l(),a(y.result)):g(cc(y.error)))},p),e.addEventListener("error",m,p),e.addEventListener("messageerror",m,p);for(const b of o.cancel)b.addEventListener("abort",()=>g(b.reason),p);o.timeout.addEventListener("abort",()=>g(new Ae("timeout",`Routing did not finish within ${t.settings.timeLimitSeconds} seconds.`)),p);try{e.postMessage(t)}catch(b){g(b)}}),oi=({createWorker:e=na,watchdog:t=o=>AbortSignal.timeout(o)}={})=>{let o,r=1;return{routePcb:async(c,{settings:d,signal:p,onProgress:l})=>{if(o)throw new Ae("unknown","Another board is still being routed.");p==null||p.throwIfAborted();const g=e();if(!g)throw new Ae("unavailable","This browser cannot start the autorouter.");const m=new AbortController;o=m;let b=!1;const y=()=>{b||(b=!0,g.terminate(),o===m&&(o=void 0))},x=performance.now();try{return{...await lc(g,{type:"route",id:r++,pcb:c,settings:d},{cancel:p?[p,m.signal]:[m.signal],timeout:t(d.timeLimitSeconds*1e3+ic)},l,y),durationMs:performance.now()-x}}finally{y()}},dispose:()=>o==null?void 0:o.abort()}},dc=20240108,ri="_routed",uc=e=>{const t=e.match(/\(version\s+"?(\d+)"?\s*\)/);return t?Number(t[1]):null},si=(e,t,o)=>{if(e.startsWith("_")||e.endsWith(ri)||Object.hasOwn(t,e))return"none";const r=uc(o);return r!==null&&r>=dc?"eligible":"unsupported"},ii=(e,t,o)=>si(e,t,o)==="eligible",ai=(e,t)=>{if(!t(e))return e;let o=2;for(;t(`${e}_${o}`);)o++;return`${e}_${o}`},ci=(e,t,o,r)=>{const s=[...Object.values(o),...Object.values(r)].find(a=>a.sourceName===e);return s?s.routedName:ai(`${e}${ri}`,a=>t.includes(a)||Object.hasOwn(o,a)||Object.hasOwn(r,a))},li=(e,t)=>{const o=Object.values(t);if(o.length===0)return{results:e,routedExposedNames:{}};const r=(e==null?void 0:e.pcbs)??{},s=new Set([...Object.keys(r),...o.map(l=>l.routedName)]),a={};for(const l of o){if(!Object.hasOwn(r,l.routedName)){a[l.routedName]=l.routedName;continue}const g=ai(l.routedName,m=>s.has(m));s.add(g),a[l.routedName]=g}const c={};for(const[l,g]of Object.entries(r)){c[l]=g;for(const m of o)m.sourceName===l&&(c[a[m.routedName]]=m.pcb)}for(const l of o)Object.hasOwn(r,l.sourceName)||(c[a[l.routedName]]=l.pcb);const d={},p={};for(const l of o)d[l.sourceName]=l.dsn,p[l.sourceName]=l.ses;return{results:{...e,pcbs:c,pcbDsns:d,pcbSess:p},routedExposedNames:a}},Sr=e=>e.replace(/"(?:[^"\\]|\\.)*"|\((uuid|tstamp)\s+(?:"[^"]*"|[^\s()"]+)\s*\)|\((date)\s+"\d{4}-\d{2}-\d{2}"\s*\)/g,(t,o,r)=>o||r?`(${o??r})`:t),Er=new WeakMap,pc=(e,t)=>{const o=e.sourcePcb;if(t===o)return!0;const r=Er.get(e);if((r==null?void 0:r.current)===t&&r.source===o)return r.matches;const s=Sr(t)===Sr(o);return Er.set(e,{current:t,source:o,matches:s}),s},di=(e,t,o)=>{if(t&&!Object.hasOwn(t,e.sourceName))return"orphaned";if(o!==e.settingsKey)return"stale";const r=t==null?void 0:t[e.sourceName];return r===void 0||pc(e,r)?"fresh":"stale"},Rr=e=>`${e} has no connections left to route.`,Pr=e=>e===1?"1 connection is still unrouted":`${e} connections are still unrouted`,fc=(e,t)=>{const o=`Finish ${e.unrouted===1?"it":"them"} in KiCad.`;return e.stoppedBy==="time"?`Autorouting of ${e.sourceName} stopped after ${t} seconds and delivered the best partial result (${Pr(e.unrouted)}). ${o}`:`${e.routedName}.kicad_pcb is partially routed: ${Pr(e.unrouted)}. ${o}`},hc={offline:"You appear to be offline, and the autorouter needs a connection the first time it runs.",reload:"If a new version of the app was released, reload the page and try again."},mc=(e,t,o)=>{const r=o?` ${hc[o]}`:"";return`Autorouting of ${e} failed: ${t.replace(/\.$/,"")}.${r} Your other outputs are unaffected.`},_n="byConfig",gc=3e3,ui=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),Ir=e=>typeof e=="string"&&e.length>0&&e!=="__proto__",bc=e=>ui(e)&&Ir(e.sourceName)&&Ir(e.routedName)&&typeof e.pcb=="string"&&typeof e.sourcePcb=="string"&&typeof e.dsn=="string"&&typeof e.ses=="string"&&typeof e.settingsKey=="string"&&(e.status==="complete"||e.status==="partial")&&(e.stoppedBy==="converged"||e.stoppedBy==="passes"||e.stoppedBy==="effort"||e.stoppedBy==="time")&&typeof e.unrouted=="number"&&Number.isSafeInteger(e.unrouted)&&e.unrouted>=0&&typeof e.durationMs=="number"&&Number.isFinite(e.durationMs)&&e.durationMs>=0,wc=e=>{const t={};if(!ui(e))return t;for(const[o,r]of Object.entries(e))bc(r)&&r.routedName===o&&(t[o]=r);return t},oo=async(e,t)=>{try{return await new Promise(o=>{const r=AbortSignal.timeout(gc),s=indexedDB.open("ergogen:routed-pcbs",1);let a=!1;const c=p=>{a=!0,r.onabort=null,o(p)},d=()=>c(!1);r.onabort=d,s.addEventListener("blocked",d),s.onerror=d,s.onupgradeneeded=()=>s.result.createObjectStore(_n),s.onsuccess=()=>{const p=s.result;try{if(a)return;const l=p.transaction(_n,e);l.oncomplete=()=>c(!0),l.onabort=d,t(l.objectStore(_n))}catch{d()}finally{p.close()}}})}catch{return!1}},pi=async e=>{const t=Object.create(null);return e.length?await oo("readonly",r=>{for(const s of e){const a=r.get(s);a.onsuccess=()=>{const c=wc(a.result);Object.keys(c).length&&(t[s]=c)}}})?t:{}:t},yc=async e=>(await pi([e]))[e]??{},Lr=async(e,t)=>{await oo("readwrite",o=>o.put(t,e))},Ar=async e=>{await oo("readwrite",t=>t.delete(e))},Te={trackWidthMm:.15,clearanceMm:.2,viaDiameterMm:.56,viaDrillMm:.3,edgeClearanceMm:.2,holeClearanceMm:.2,minNeckWidthMm:.15,minTrackWidthMm:.1,minClearanceMm:.1,minViaDiameterMm:.25,minViaDrillMm:.15,extraRulesJson:"",maxPasses:200,timeLimitSeconds:300,seed:1},xc=["trackWidthMm","clearanceMm","viaDiameterMm","viaDrillMm","edgeClearanceMm","holeClearanceMm","minNeckWidthMm","minTrackWidthMm","minClearanceMm","minViaDiameterMm","minViaDrillMm"],kc={maxPasses:{min:1,max:2e3},timeLimitSeconds:{min:10,max:1800},seed:{min:0,max:Number.MAX_SAFE_INTEGER}},lt=e=>Math.round(e*1e3),fi=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),vc=(e,t)=>typeof e=="number"&&Number.isFinite(lt(e))&&lt(e)>=1?e:Te[t],jn=(e,t)=>{if(typeof e!="number"||!Number.isFinite(e))return Te[t];const{min:o,max:r}=kc[t];return Math.min(r,Math.max(o,Math.round(e)))},Ht=e=>{const t=fi(e)?e:{},o=Object.fromEntries(xc.map(r=>[r,vc(t[r],r)]));return lt(o.viaDrillMm)>=lt(o.viaDiameterMm)&&(o.viaDiameterMm=Te.viaDiameterMm,o.viaDrillMm=Te.viaDrillMm),lt(o.minViaDrillMm)>=lt(o.minViaDiameterMm)&&(o.minViaDiameterMm=Te.minViaDiameterMm,o.minViaDrillMm=Te.minViaDrillMm),o.minNeckWidthMm=Math.min(o.minNeckWidthMm,o.trackWidthMm),{...o,extraRulesJson:typeof t.extraRulesJson=="string"?t.extraRulesJson:"",maxPasses:jn(t.maxPasses,"maxPasses"),timeLimitSeconds:jn(t.timeLimitSeconds,"timeLimitSeconds"),seed:jn(t.seed,"seed")}},_c=e=>{if(e.trim()==="")return{};let t;try{t=JSON.parse(e)}catch(o){return{error:`The advanced rules are not valid JSON: ${o instanceof Error?o.message:String(o)}`}}return fi(t)?{rules:t}:{error:"The advanced rules must be a JSON object."}},ro=e=>JSON.stringify(Object.fromEntries(Object.keys(Te).map(t=>[t,e[t]]))),Tn="ergogen:config",Qt="ergogen:multi-config",Bn="LOCAL_STORAGE_CONFIG",Dr=5e3,hi=e=>!e||!Array.isArray(e)?e:e.filter(t=>{if(!Array.isArray(t)||t.length!==3)return!0;const[o]=t;return!(o==="outline"&&!he("outlines")||o==="template"&&!he("templates"))}),jc=e=>{if(!e||!Array.isArray(e))return null;const t=e.some(a=>Array.isArray(a)&&a[0]==="outline"),o=e.some(a=>Array.isArray(a)&&a[0]==="template"),r=t&&!he("outlines"),s=o&&!he("templates");if(r||s){const a=[];return r&&a.push("outlines"),s&&a.push("templates"),`Custom ${a.join(" and ")} were skipped because the respective feature flags are disabled in settings.`}return null},$c=e=>{if(!e||typeof e!="object")return null;const t=e;if(!t.pcbs||typeof t.pcbs!="object")return null;const o=t.pcbs;for(const r of Object.values(o))if(r&&typeof r=="object"&&(!r.template||r.template==="kicad5")){const s=r.footprints;if(s&&typeof s=="object"){for(const a of Object.values(s))if(a&&typeof a=="object"&&typeof a.what=="string"&&a.what.startsWith("ceoloide"))return'KiCad 5 is deprecated. Please add "template: kicad8" to your PCB definitions to avoid errors when opening PCB files with KiCad 8 or newer.'}}return null},Cc=(e,t)=>{if(e&&typeof e=="object"){const o=e;return o.points&&t?{...o,pcbs:void 0,cases:void 0}:o}return e},Gn=e=>{var t;return((t=e==null?void 0:e.getRealtimeConfigInput)==null?void 0:t.call(e))??(e==null?void 0:e.configInput)??""},zr="Legacy Config",Sc="Legacy Config (older)",$n=()=>({version:2,activeConfigId:null,configs:[]}),Ec=(e,t)=>{if(!e)return{container:$n()};try{const o=JSON.parse(e);if(o&&typeof o.version=="number"){const r=(o.configs||[]).map(s=>({...s,createdAt:s.createdAt||t,updatedAt:s.updatedAt||t}));return{container:{...o,configs:r}}}}catch(o){return{container:$n(),readError:o}}return{container:$n()}},Nr=e=>{if(e===null)return"";let t;try{t=JSON.parse(e)}catch{return e}return typeof t=="string"?t:e},Cn=e=>e.trim()==="",Rc=(e,t,o)=>{const{container:r,readError:s}=Ec(e.multiConfig,t),a=Nr(e.legacyConfig),c=Nr(e.singleConfig),d=Cn(c)?a:c;if(Cn(d))return{container:r,stored:e,readError:s};const p=r.configs.some(f=>f.name===zr),l=f=>p&&r.configs.some(I=>I.config===f),g=new Set(r.configs.map(f=>f.name)),m=(f,I)=>{let P=f;for(let E=2;g.has(P);E++)P=`${f} ${E}`;return g.add(P),{id:o(),name:P,config:I,createdAt:t,updatedAt:t}},b=[{name:Sc,text:a===d?"":a},{name:zr,text:d}].filter(({text:f})=>!Cn(f)&&!l(f)).map(({name:f,text:I})=>m(f,I)),y={...e,legacyConfig:null,singleConfig:null};if(b.length===0)return{container:r,stored:y,readError:s};const x={version:2,activeConfigId:p?r.activeConfigId:b[b.length-1].id,configs:[...r.configs,...b]};return{container:x,stored:{...y,multiConfig:JSON.stringify(x)},readError:s}},rt=(e,t)=>{if(typeof window>"u")return t;try{const o=localStorage.getItem(e);return o!==null?JSON.parse(o):t}catch{return t}},Sn=()=>({debug:rt("ergogen:config:debug",!1),autoGen:rt("ergogen:config:autoGen",!0),autoGen3D:rt("ergogen:config:autoGen3D",!0),kicanvasPreview:rt("ergogen:config:kicanvasPreview",!0),stlPreview:rt("ergogen:config:stlPreview",!0),autorouting:rt("ergogen:config:autorouting",!1),sendUsageMetrics:rn()}),mi=u.createContext(null),$t=()=>typeof window<"u"&&window.crypto&&window.crypto.randomUUID?window.crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,e=>{const t=Math.random()*16|0;return(e==="x"?t:t&3|8).toString(16)}),En=(e,t)=>{let o=0;for(const r of e){const s=r.name.match(t);if(s){const a=parseInt(s[1],10);!isNaN(a)&&a>o&&(o=a)}}return o+1},en="ergogen:deleted-config",Pc=e=>{try{const t=localStorage.getItem(en),o={version:1,configs:[]};if(t){const s=JSON.parse(t);s&&Array.isArray(s.configs)&&(o.configs=s.configs,s.version!==void 0&&(o.version=s.version))}const r={...e,deletedAt:new Date().toISOString()};o.configs.push(r),localStorage.setItem(en,JSON.stringify(o))}catch(t){console.error("Failed to save deleted config to storage:",t)}},Or=()=>{try{const e=localStorage.getItem(en);if(!e)return;const t=JSON.parse(e);if(!t||!Array.isArray(t.configs))return;let o=t.configs;const r=Date.now(),s=90*24*60*60*1e3;o=o.filter(c=>{const d=new Date(c.deletedAt).getTime();return r-d<=s}),o.length>100&&(o.sort((c,d)=>{const p=new Date(c.updatedAt).getTime(),l=new Date(d.updatedAt).getTime();return p-l}),o=o.slice(o.length-100));const a={version:t.version||1,configs:o};localStorage.setItem(en,JSON.stringify(a))}catch(e){console.error("Failed to prune deleted configs:",e)}},Mr=e=>{if(!e)return;let t="";if(typeof e=="string")t=e;else if(Array.isArray(e))t=e.join("");else return;return t=t.replace(/width="[^"]+"/,'width="284px"').replace(/height="[^"]+"/,'height="134px"'),t=t.replace(/<svg/,'<svg style="background-color: rgb(51,51,51);"'),t=t.replaceAll(/stroke="#000"/g,'stroke="#AAA"'),t=t.replaceAll(/stroke:#000/g,"stroke:#AAA"),t},$e=(e,t,o=2)=>{if(typeof window>"u")return;const r={version:o,activeConfigId:t,configs:e};localStorage.setItem(Qt,JSON.stringify(r))},Ic=()=>{if(typeof window>"u")return{version:2,activeConfigId:null,configs:[]};const e={multiConfig:localStorage.getItem(Qt),legacyConfig:localStorage.getItem(Bn),singleConfig:localStorage.getItem(Tn)},t=Rc(e,new Date().toISOString(),$t);t.readError&&console.error("Failed to parse multi-config storage:",t.readError);const o=[[Qt,"multiConfig"],[Bn,"legacyConfig"],[Tn,"singleConfig"]];for(const[r,s]of o){const a=t.stored[s];a!==e[s]&&(a===null?localStorage.removeItem(r):localStorage.setItem(r,a))}return t.container},Lc=({initialInjectionInput:e,hashError:t,autorouterFactory:o=oi,children:r})=>{const[s]=u.useState(()=>{if(typeof window>"u")return!1;const w=localStorage.getItem(Bn),_=localStorage.getItem(Tn);return!!(w||_)}),[a]=u.useState(()=>{if(typeof window>"u")return 2;const w=localStorage.getItem(Qt);if(w)try{const _=JSON.parse(w);if(_&&typeof _.version=="number")return _.version}catch(_){console.warn("Failed to parse loaded version:",_)}return 1}),[c]=u.useState(()=>Ic()),[d,p]=u.useState(()=>c.configs),[l,g]=u.useState(()=>c.activeConfigId),[m,b]=u.useState(!1),[y,x]=u.useState(null),[f,I]=u.useState(()=>{if(c.activeConfigId){const w=c.configs.find(_=>_.id===c.activeConfigId);return w?w.config:""}return""}),P=u.useRef(d),E=u.useRef(l),R=u.useRef(m),C=u.useRef(y),O=u.useRef(f),[W,L]=u.useState(0),S=u.useRef(0),M=u.useCallback(()=>{S.current+=1,L(S.current)},[]),D=u.useCallback(()=>S.current,[]);u.useEffect(()=>{P.current=d},[d]),u.useEffect(()=>{E.current=l,R.current=m},[l,m]),u.useEffect(()=>{C.current=y},[y]),u.useEffect(()=>{O.current=f},[f]);const k=u.useRef(f);u.useEffect(()=>{k.current=f},[f]);const v=u.useCallback(w=>{k.current=w},[]),A=u.useCallback(()=>k.current,[]),U=u.useRef(void 0),z=u.useRef(null),F=u.useRef(null),K=u.useCallback(()=>{F.current&&(clearTimeout(F.current.timeoutId),F.current=null)},[]),Y=u.useCallback(()=>{const w=F.current;w&&(K(),G(w.name,w.payload))},[K]),se=u.useCallback(()=>{if(Y(),z.current){const{timeoutId:w,payload:_,configId:$}=z.current;clearTimeout(w),G("keyboard_generated",_),U.current=$,z.current=null}},[Y]),V=u.useCallback(()=>{U.current=void 0,Y(),z.current&&(clearTimeout(z.current.timeoutId),z.current=null)},[Y]),[T,N]=gr("ergogen:injection",e),[Z,J]=u.useState(null),[X,le]=u.useState(null),[me,ge]=u.useState(null),[ze,ve]=u.useState(null),[Ce,Ie]=u.useState(null),j=u.useRef(Ce);j.current=Ce;const[Q,ne]=u.useState(0),oe=u.useRef(ec()),[re,Se]=u.useState({}),pe=u.useRef(re),[zt,Nt]=u.useState({}),_e=u.useRef(zt),[dn,un]=u.useState({}),Ot=u.useRef(null),pt=u.useRef([]),et=u.useRef(new Map),Mt=u.useRef(!1),He=u.useRef(0),ft=u.useRef(null),tt=u.useCallback(()=>{He.current+=1,ft.current=null,pt.current=[],Mt.current=!1;for(const w of et.current.values())w.abort();et.current.clear(),pe.current={},Se({}),_e.current={},Nt({}),un({})},[]),Le=u.useCallback(()=>{Cr(oe.current),Ie(null),fe(!1),Ee(!1),tt()},[tt]),[ae,co]=gr("ergogen:settings",Sn()),Ne=(ae==null?void 0:ae.debug)??!1,Oe=(ae==null?void 0:ae.autoGen)??!0,Me=(ae==null?void 0:ae.autoGen3D)??!0,ht=(ae==null?void 0:ae.kicanvasPreview)??!0,Je=(ae==null?void 0:ae.stlPreview)??!0,lo=u.useRef(Je);lo.current=Je;const[Be,Ni]=u.useState(rn),Ge=u.useRef(ae);Ge.current=ae;const uo=u.useRef(Oe);uo.current=Oe;const pn=u.useRef(Be);pn.current=Be;const de=u.useCallback(w=>{const _=Ge.current||Sn(),$=w(_);Ge.current=$,co($)},[co]),po=u.useCallback(w=>{de(_=>{const $=typeof w=="function"?w(_.debug):w;return{..._,debug:$}})},[de]),fo=u.useCallback(w=>{de(_=>{const $=typeof w=="function"?w(_.autoGen):w;return{..._,autoGen:$}})},[de]),ho=u.useCallback(w=>{de(_=>{const $=typeof w=="function"?w(_.autoGen3D):w;return{..._,autoGen3D:$}})},[de]),mo=u.useCallback(w=>{de(_=>{const $=typeof w=="function"?w(_.kicanvasPreview):w;return{..._,kicanvasPreview:$}})},[de]),go=u.useCallback(w=>{de(_=>{const $=typeof w=="function"?w(_.stlPreview):w;return{..._,stlPreview:$}})},[de]),qe=(ae==null?void 0:ae.autorouting)??!1,bo=ae==null?void 0:ae.autoroutingSettings,wo=u.useMemo(()=>Ht(bo),[bo]),yo=He.current;u.useEffect(()=>{if(!qe||m||!l)return;const w=pe.current;if(Object.keys(w).length)return;const _=yc(l).then($=>{yo!==He.current||l!==E.current||w!==pe.current||!Object.keys($).length||(pe.current=$,Se($))});return ft.current=_,()=>{ft.current=null}},[l,qe,m,yo]);const Wt=u.useCallback(w=>{pe.current=w,Se(w);const _=E.current;!_||R.current||(Object.keys(w).length?Lr(_,w):Ar(_))},[]),xo=u.useCallback(w=>{const _=Ge.current||Sn(),$=typeof w=="function"?w(_.autorouting??!1):w;de(B=>({...B,autorouting:$})),$||tt()},[de,tt]),ko=u.useCallback(w=>{de(_=>({..._,autoroutingSettings:Ht(w)}))},[de]),vo=u.useCallback(()=>{de(w=>({...w,autoroutingSettings:{...Te}}))},[de]),We=u.useCallback((w,_)=>{un($=>{if(_!==null)return{...$,[w]:_};if(!Object.hasOwn($,w))return $;const{[w]:B,...q}=$;return q})},[]),fn=u.useCallback((w,_)=>{const $=_e.current[w];$&&(_e.current={..._e.current,[w]:{...$,..._}},Nt(_e.current))},[]),mt=u.useCallback(w=>{if(!Object.hasOwn(_e.current,w))return;const{[w]:_,...$}=_e.current;_e.current=$,Nt($)},[]),_o=u.useCallback(async(w,_)=>{const{sourceName:$,routedName:B}=w,q=new AbortController;et.current.set(B,q),fn(B,{state:"routing"});const ee=()=>_===He.current&&!q.signal.aborted;try{Ot.current??(Ot.current=o());const H=await Ot.current.routePcb(w.sourcePcb,{settings:w.settings,signal:q.signal,onProgress:({phase:ye,pass:te,conflicts:xe,netsRouted:be,netsTotal:Re})=>{const Ke={phase:ye,pass:te,conflicts:xe,netsRouted:be,netsTotal:Re},Fe=_e.current[B],ue=Object.keys(Ke).some(Pe=>(Fe==null?void 0:Fe[Pe])!==Ke[Pe]);ee()&&ue&&fn(B,Ke)}});if(ft.current&&await ft.current,!ee())return;if(mt(B),H.pcb===w.sourcePcb){We($,Rr($));return}const ie={sourceName:$,routedName:B,pcb:H.pcb,dsn:H.dsn,ses:H.ses,sourcePcb:w.sourcePcb,settingsKey:w.settingsKey,status:H.status,unrouted:H.unrouted,stoppedBy:H.stoppedBy,durationMs:H.durationMs};Wt({...pe.current,[B]:ie}),G("autorouting_completed",{duration_ms:Math.round(H.durationMs),status:H.status,nets_total:H.netsTotal,unrouted:H.unrouted,stopped_by:H.stoppedBy}),We($,H.status==="partial"?fc(ie,w.settings.timeLimitSeconds):null)}catch(H){if(!ee())return;mt(B);const ie=H instanceof Ae?H.reason:"unknown";if(G("autorouting_failed",{reason:ie}),ie==="no_nets"){We($,Rr($));return}const ye=H instanceof Error?H.message:String(H),xe=typeof navigator<"u"&&navigator.onLine===!1?"offline":"reload";We($,mc($,ye,ie==="worker_crash"?xe:void 0))}finally{et.current.get(B)===q&&et.current.delete(B)}},[o,fn,mt,We,Wt]),jo=u.useCallback(async()=>{if(Mt.current)return;Mt.current=!0;const w=He.current;for(;w===He.current;){const _=pt.current.shift();if(_===void 0)break;const $=_e.current[_];$&&await _o($,w)}w===He.current&&(Mt.current=!1)},[_o]),$o=u.useCallback(w=>{var H,ie,ye;if(!(((H=Ge.current)==null?void 0:H.autorouting)??!1))return;const _=(ie=j.current)==null?void 0:ie.pcbs,$=_==null?void 0:_[w];if(typeof $!="string"||!ii(w,pe.current,$))return;const B=_e.current;if(Object.values(B).some(te=>te.sourceName===w))return;const q=Ht((ye=Ge.current)==null?void 0:ye.autoroutingSettings),ee=ci(w,Object.keys(_??{}),pe.current,B);We(w,null),_e.current={...B,[ee]:{sourceName:w,routedName:ee,sourcePcb:$,settings:q,settingsKey:ro(q),state:"queued"}},Nt(_e.current),pt.current.push(ee),jo()},[jo,We]),Co=u.useCallback(w=>{var _,$;(((_=Ge.current)==null?void 0:_.autorouting)??!1)&&(pt.current=pt.current.filter(B=>B!==w),($=et.current.get(w))==null||$.abort(),mt(w))},[mt]),So=u.useCallback(w=>{var B;if(!(((B=Ge.current)==null?void 0:B.autorouting)??!1)||!Object.hasOwn(pe.current,w))return;const{[w]:_,...$}=pe.current;Wt($),We(_.sourceName,null)},[Wt,We]),Eo=u.useCallback(()=>un({}),[]),{results:Ro,routedExposedNames:Po}=u.useMemo(()=>li(Ce,re),[Ce,re]),Io=Object.keys(zt).length>0,Lo=Object.values(dn).join(`
`)||null,gt=u.useCallback((w,_,$)=>{if(K(),$||!uo.current){G(w,_);return}const B=setTimeout(()=>{F.current=null,G(w,_)},Dr);F.current={name:w,payload:_,timeoutId:B}},[K]),Ao=u.useCallback(w=>{const _=typeof w=="function"?w(pn.current):w;pn.current=_,ha(_),Ni(_),de($=>({...$,sendUsageMetrics:_}))},[de]);u.useEffect(()=>{Gs()},[Be]);const[Ve,Do]=u.useState(!1),[zo,Oi]=u.useState(!1),[No,Oo]=u.useState(!1),[Mo,Wo]=u.useState(!0),[Fo,Uo]=u.useState(!0),[To,fe]=u.useState(!1),[Bo,bt]=u.useState(!1),je=u.useRef(null),Ye=u.useRef(null),[Go,Ee]=u.useState(!1),Vo=u.useRef(!0),hn=u.useRef(null);u.useEffect(()=>{Or()},[]),u.useEffect(()=>{t&&J(t)},[t]);const mn=u.useRef(null),Mi=u.useCallback(w=>{mn.current=w,J(w)},[]),Ko=u.useCallback(()=>{mn.current=null,J(null)},[]),Ho=u.useCallback(()=>le(null),[]),Jo=u.useCallback(()=>ge(null),[]),qo=u.useCallback(()=>ve(null),[]),Yo=u.useCallback(w=>{var B,q,ee,H,ie,ye;const _=w.data,$=rc(oe.current,_);if($.kind==="background-preview"){const te=$.configId;if(_.type==="success"&&_.results){const xe=_.results,be=((q=(B=xe.outlines)==null?void 0:B.preview)==null?void 0:q.svg)||((ee=xe.demo)==null?void 0:ee.svg),Re=Mr(be);Re&&p(Ke=>{const Fe=Ke.map(ue=>ue.id===te?{...ue,previewSvg:Re}:ue);return $e(Fe,E.current,2),Fe})}else _.type==="error"&&console.warn(`Background generation failed for config ${te}:`,_.error);return}if($.kind!=="stale"){if($.kind==="active-error"){const te=_.type==="error"&&_.error||"Unknown worker error",xe=_.type==="error"?_.code:"UNCLASSIFIED";console.error("--- Ergogen worker error:",te),J(te),fe(!1),Ee(!1),gt("generation_failed",{error_code:xe,error_kind:Pt[xe].kind,stored_configs_count:P.current.length,trigger:$.isManual?"manual":"auto"},$.isManual);return}if($.kind==="active-success")if(_.type==="success"&&_.warnings&&_.warnings.length>0&&le(te=>(te?te+`
`:"")+_.warnings.join(`
`)),_.type==="success"&&_.results){const te=_.results,xe=hn.current?performance.now()-hn.current:0;gt("generation_completed",{duration_ms:Math.round(xe),points_count:te.points?Object.keys(te.points).length:0,pcbs_count:te.pcbs?Object.keys(te.pcbs).length:0,cases_count:te.cases?Object.keys(te.cases).length:0,has_outlines:!!te.outlines,stored_configs_count:P.current.length,trigger:$.isManual?"manual":"auto"},$.isManual);try{const ue=ke.dump(te.canonical||{}),Pe=ke.dump(te.points||{}),Ue=ja(ue,Pe,Math.round(xe),U.current);if(Ue.config_id!==U.current){z.current&&clearTimeout(z.current.timeoutId);const Ti=setTimeout(()=>{G("keyboard_generated",Ue),U.current=Ue.config_id,z.current=null},Dr);z.current={timeoutId:Ti,payload:Ue,configId:Ue.config_id}}}catch(ue){console.error("Failed to generate keyboard configuration analytics:",ue)}const be=((ie=(H=te.outlines)==null?void 0:H.preview)==null?void 0:ie.svg)||((ye=te.demo)==null?void 0:ye.svg),Re=Mr(be),Ke=$.targetConfigId;Re&&Ke&&p(ue=>{const Pe=ue.map(Ue=>Ue.id===Ke?{...Ue,previewSvg:Re}:Ue);return $e(Pe,E.current,2),Pe});let Fe=!1;if(lo.current&&te.cases&&Object.keys(te.cases).length>0){for(const ue of Object.keys(te.cases)){const Pe=te.cases[ue];Pe!=null&&Pe.jscad&&(te.cases[ue].stl=void 0)}if(Ye.current){Fe=!0,Ee(!0);const ue={type:"batch_jscad_to_stl",results:te,configVersion:$.version};Ye.current.postMessage(ue)}}Ie(te),ne(ue=>ue+1),Fe||fe(!1)}else fe(!1);else fe(!1),Ee(!1)}},[gt]),Xo=u.useRef(Yo);Xo.current=Yo;const Zo=u.useCallback(w=>{const _=w.data;sc(oe.current,_.configVersion)&&(_.type==="error"?(console.error("--- JSCAD worker error:",_.error),Ee(!1),fe(!1)):_.type==="success"&&_.results&&(Ie(_.results),ne($=>$+1),Ee(!1),fe(!1)))},[]),Qo=u.useRef(Zo);Qo.current=Zo;const nt=u.useCallback(()=>{je.current&&(je.current.terminate(),je.current=null,bt(!1));const w=eo();return w?(w.onmessage=_=>Xo.current(_),w.onerror=_=>{w.terminate(),je.current===w&&(je.current=null,bt(!1));const $=_.message||"Ergogen worker error";vn(oe.current),J($),fe(!1),Ee(!1),Xt(_.message||"Worker crash",!1,"ergogen_worker","GENERATION_WORKER_FAILED")},je.current=w,bt(!0)):(bt(!1),console.warn("Failed to initialize Ergogen worker.")),w},[]);u.useEffect(()=>{if(je.current||nt(),!Ye.current){const w=Ms();w?(w.onmessage=_=>Qo.current(_),w.onerror=_=>{Ee(!1),fe(!1),Xt(_.message||"Worker crash",!1,"jscad_worker","STL_WORKER_FAILED")},Ye.current=w):console.warn("Failed to initialize JSCAD worker.")}return()=>{je.current&&(je.current.terminate(),je.current=null,bt(!1)),Ye.current&&(Ye.current.terminate(),Ye.current=null),tt()}},[nt,tt]),u.useEffect(()=>{const w=()=>{document.visibilityState==="hidden"&&se()};return window.addEventListener("visibilitychange",w),window.addEventListener("pagehide",se),()=>{window.removeEventListener("visibilitychange",w),window.removeEventListener("pagehide",se),se()}},[se]);const gn=u.useRef({debug:Ne,autoGen:Oe,autoGen3D:Me,kicanvasPreview:ht,stlPreview:Je,autorouting:qe,sendUsageMetrics:Be});u.useEffect(()=>{const w={debug:Ne,autoGen:Oe,autoGen3D:Me,kicanvasPreview:ht,stlPreview:Je,autorouting:qe,sendUsageMetrics:Be},{sendUsageMetrics:_,...$}=w;if(Vo.current)Vo.current=!1,gn.current=w,G("settings_loaded",{...$});else{const B=gn.current,q=Object.keys(w).find(ee=>w[ee]!==B[ee]);gn.current=w,G("setting_changed",{...q?{setting_name:q,setting_value:w[q]}:{},...$})}},[Ne,Oe,Me,ht,Je,qe,Be]);const er=u.useCallback(w=>{let _="UNKNOWN",$=null;try{$=JSON.parse(w),_="json"}catch{}try{$=ke.load(w),_="yaml"}catch{}return[_,$]},[]),Ft=u.useCallback(async(w,_,$={pointsonly:!0})=>{const B=w===void 0||w===O.current?k.current??O.current:w;if(!B)return;const q=hi(_),ee=$r(B,q,!!$.pointsonly,Ne),H=$.pointsonly?$r(B,q,!1,Ne):void 0;if(nc(oe.current,ee,$.skipIfCurrent,H))return;const[,ie]=er(B);J(be=>be===mn.current?be:null),le(null),ge(null),fe(!0),hn.current=performance.now();const ye=$c(ie);ye&&le(ye);const te=jc(_);te&&ge(te);const xe=Cc(ie,$.pointsonly)||B;try{const be=je.current??nt();if(!be){console.error("Worker not available for processing request."),vn(oe.current),fe(!1),Ee(!1),J("Worker not available for processing request.");return}const Re=oc(oe.current,{requestKey:ee,targetConfigId:R.current?null:E.current,isManual:!!$.isManual});be.postMessage({type:"generate",inputConfig:xe,injectionInput:q,requestId:Re.requestId,options:{debug:Ne,svg:!0}})}catch(be){vn(oe.current),fe(!1),Ee(!1);const Re=typeof be=="string"?be:String(be);J(Re),gt("generation_failed",{error_code:"UNCLASSIFIED",error_kind:Pt.UNCLASSIFIED.kind,stored_configs_count:P.current.length,trigger:$.isManual?"manual":"auto"},!!$.isManual);return}},[er,J,le,ge,fe,Ne,gt,nt]),ot=u.useMemo(()=>Rs((w,_,$={pointsonly:!0})=>{if(je.current)return Ft(w,_,{...$,skipIfCurrent:!0})},300),[Ft]),Xe=u.useCallback(async(w,_,$={pointsonly:!0})=>{ot.cancel(),await Ft(w,_,$)},[ot,Ft]),Ut=u.useCallback(w=>{const $=`Shared Config ${En(P.current,/^Shared\s+Config\s+(\d+)$/)}`,B=$t(),q=new Date().toISOString(),ee={id:B,name:$,config:w,createdAt:q,updatedAt:q},H=[...P.current,ee];p(H),P.current=H,g(B),E.current=B,R.current=!1,C.current=null,O.current=w,k.current=w,b(!1),x(null),$e(H,B),Object.keys(pe.current).length&&Lr(B,pe.current)},[]),Tt=u.useCallback(w=>{const _=O.current,$=typeof w=="function"?w(_):w;if($!==_)if(O.current=$,k.current=$,I($),R.current)$!==C.current&&Ut($||"");else{const B=E.current;if(B){const q=P.current.map(ee=>ee.id===B?{...ee,config:$||"",updatedAt:new Date().toISOString()}:ee);P.current=q,p(q),$e(q,B)}else{const ee=`Untitled ${En(P.current,/^Untitled\s+(\d+)$/)}`,H=$t(),ie=new Date().toISOString(),ye={id:H,name:ee,config:$||"",createdAt:ie,updatedAt:ie},te=[...P.current,ye];P.current=te,E.current=H,p(te),g(H),$e(te,H)}}},[Ut]),tr=u.useCallback(w=>{if(V(),Le(),w===null)M(),g(null),E.current=null,R.current=!1,C.current=null,b(!1),x(null),I(""),O.current="",k.current="",$e(P.current,null);else{const _=P.current.find($=>$.id===w);_&&(M(),g(w),E.current=w,R.current=!1,C.current=null,b(!1),x(null),I(_.config),O.current=_.config,k.current=_.config,$e(P.current,w),G("config_selected",{stored_configs_count:P.current.length}))}},[V,Le,M]),nr=u.useCallback((w,_)=>{M(),V(),Le();const $=En(P.current,/^Untitled\s+(\d+)$/),B=_||`Untitled ${$}`,q=$t(),ee=new Date().toISOString(),H={id:q,name:B,config:w,createdAt:ee,updatedAt:ee},ie=[...P.current,H];return p(ie),g(q),b(!1),x(null),I(w),G("config_created",{stored_configs_count:ie.length}),P.current=ie,E.current=q,R.current=!1,C.current=null,O.current=w,k.current=w,$e(ie,q),q},[V,Le,M]),or=u.useCallback((w,_)=>{const $=_.trim();if(!$)return J("Configuration name cannot be empty"),!1;const B=P.current.find(H=>H.id===w);if(!B)return!1;if(B.name===$)return!0;if(P.current.some(H=>H.id!==w&&H.name.trim().toLowerCase()===$.toLowerCase()))return J(`A configuration named "${$}" already exists.`),!1;const ee=P.current.map(H=>H.id===w?{...H,name:$,updatedAt:new Date().toISOString()}:H);return p(ee),P.current=ee,$e(ee,E.current),G("config_renamed",{stored_configs_count:ee.length}),!0},[J]),rr=u.useCallback(w=>{V(),Le();const _=P.current.find($=>$.id===w);if(_){M();const $=$t(),B=new Date().toISOString(),q={id:$,name:`${_.name} (Copy)`,config:_.config,createdAt:B,updatedAt:B},ee=[...P.current,q];p(ee),g($),b(!1),x(null),I(_.config),P.current=ee,E.current=$,R.current=!1,C.current=null,O.current=_.config,k.current=_.config,$e(ee,$),G("config_duplicated",{stored_configs_count:ee.length})}},[V,Le,M]),sr=u.useCallback(w=>{const _=R.current;_||V();const $=E.current,B=P.current.find(ie=>ie.id===w),q=P.current.filter(ie=>ie.id!==w);p(q),P.current=q;const ee=$===w;q.length===0||ee?(g(null),E.current=null,_||(M(),Le(),I(""),O.current="",k.current=""),$e(q,null)):$e(q,$),B&&(Pc(B),Ar(w)),G("config_deleted",{stored_configs_count:q.length})},[V,Le,M]),ir=u.useCallback(w=>{M(),V(),Le(),R.current=!0,C.current=w,O.current=w,k.current=w,b(!0),x(w),I(w)},[V,Le,M]),ar=u.useCallback(()=>{R.current&&Ut(O.current||"")},[Ut]),cr=u.useCallback(()=>{Or()},[]),lr=u.useMemo(()=>{if(m)return"Shared Config";if(l){const w=d.find(_=>_.id===l);return w?w.name:""}return""},[m,l,d]),Wi=u.useMemo(()=>({setInjectionInput:N,setConfigInput:Tt,generateNow:Xe,getCurrentInjections:()=>T||[],setError:J}),[T,Xe,N,Tt,J]),{currentConflict:dr,processInjectionsWithConflictResolution:Fi,handleConflictResolution:ur,handleConflictCancel:pr}=sn(Wi),{isLoading:fr}=Qa({processInjectionsWithConflictResolution:Fi,setError:J,showAddressError:Mi}),hr=u.useRef(null);u.useEffect(()=>{if(t||fr)return;const w=new URLSearchParams(window.location.search);!ti(w)&&f&&(hr.current=E.current,Xe(f,T,{pointsonly:!1}))},[fr]);const mr=u.useRef(Ve);u.useEffect(()=>{mr.current&&!Ve&&(Cr(oe.current),fe(!1),Ee(!1),nt(),f&&Xe(f,T,{pointsonly:!Me})),mr.current=Ve},[Ve,f,T,Me,Xe,nt]),u.useEffect(()=>{localStorage.setItem("ergogen:injection",JSON.stringify(T)),Oe&&!Ve&&ot(f,T,{pointsonly:!Me})},[f,T,Oe,Me,Ve,ot]),u.useEffect(()=>{Bo&&(a===1||s)&&(console.log("Version 1 or legacy configuration detected on load. Triggering background preview generation for all configs missing a preview SVG..."),$e(P.current,E.current,2),P.current.forEach(w=>{var _;!w.previewSvg&&w.id!==hr.current&&(console.log(`Triggering background preview generation for: ${w.name}`),(_=je.current)==null||_.postMessage({type:"generate",inputConfig:w.config,requestId:`background-preview-${w.id}`,options:{debug:!0,svg:!0}}))}))},[Bo,a,s]);const Ui=u.useMemo(()=>({configInput:f,getRealtimeConfigInput:A,updateRealtimeConfigInput:v,setConfigInput:Tt,configs:d,activeConfigId:l,activeConfigName:lr,isPreview:m,documentVersion:W,getDocumentVersion:D,selectConfig:tr,createNewConfig:nr,renameConfig:or,duplicateConfig:rr,deleteConfig:sr,loadPreview:ir,savePreviewConfig:ar,pruneDeletedConfigs:cr,injectionInput:T,setInjectionInput:N,processInput:ot,generateNow:Xe,error:Z,setError:J,clearError:Ko,deprecationWarning:X,clearWarning:Ho,skippedWarning:me,clearSkippedWarning:Jo,info:ze,setInfo:ve,clearInfo:qo,results:Ro,hasRawResults:Ce!==null,resultsVersion:Q,setResultsVersion:ne,showSettings:Ve,setShowSettings:Do,isBulkDownloadOpen:zo,setIsBulkDownloadOpen:Oi,showSideNav:No,setShowSideNav:Oo,showConfig:Mo,setShowConfig:Wo,showDownloads:Fo,setShowDownloads:Uo,debug:Ne,setDebug:po,autoGen:Oe,setAutoGen:fo,autoGen3D:Me,setAutoGen3D:ho,kicanvasPreview:ht,setKicanvasPreview:mo,stlPreview:Je,setStlPreview:go,autorouting:qe,setAutorouting:xo,autoroutingSettings:wo,setAutoroutingSettings:ko,resetAutoroutingSettings:vo,routedPcbs:re,routedExposedNames:Po,routingJobs:zt,routingNotices:dn,routingWarning:Lo,clearRoutingWarning:Eo,isRouting:Io,startAutoroute:$o,cancelAutoroute:Co,deleteRoutedPcb:So,sendUsageMetrics:Be,setSendUsageMetrics:Ao,isGenerating:To,setIsGenerating:fe,isJscadConverting:Go,currentConflict:dr,handleConflictResolution:ur,handleConflictCancel:pr}),[f,A,v,Tt,d,l,lr,m,W,D,tr,nr,or,rr,sr,zo,ir,ar,cr,T,N,ot,Xe,Z,J,Ko,X,Ho,me,Jo,ze,ve,qo,Ro,Ce,Q,ne,Ve,Do,No,Oo,Mo,Wo,Fo,Uo,Ne,po,Oe,fo,Me,ho,ht,mo,Je,go,qe,xo,wo,ko,vo,re,Po,zt,dn,Lo,Eo,Io,$o,Co,So,Be,Ao,To,fe,Go,dr,ur,pr]);return n.jsx(mi.Provider,{value:Ui,children:r})},De=()=>u.useContext(mi),Ac=({className:e,options:t,"data-testid":o,"aria-label":r})=>{const s=De(),a=u.useRef(null),c={configInput:void 0,setConfigInput:C=>{},updateRealtimeConfigInput:C=>{},injectionInput:void 0,generateNow:async()=>{},activeConfigId:null,isPreview:!1,documentVersion:0,getDocumentVersion:()=>0},{configInput:d,updateRealtimeConfigInput:p,setConfigInput:l,injectionInput:g,generateNow:m,activeConfigId:b,isPreview:y,documentVersion:x=0,getDocumentVersion:f=()=>x}=s??c,I=u.useRef({updateRealtimeConfigInput:p,setConfigInput:l,injectionInput:g,generateNow:m,getDocumentVersion:f});I.current={updateRealtimeConfigInput:p,setConfigInput:l,injectionInput:g,generateNow:m,getDocumentVersion:f};const P=u.useRef(Rs((C,O)=>{I.current.getDocumentVersion()===O&&I.current.setConfigInput(C)},500)).current;u.useEffect(()=>()=>{P.cancel()},[P,b,y,x]),u.useEffect(()=>{if(a.current){if(a.current.hasTextFocus())return;const C=a.current.getValue();d!==void 0&&d!==C&&a.current.setValue(d)}},[d]);const E=u.useCallback(C=>{if(C===void 0)return;const O=I.current.getDocumentVersion();p(C),P(C,O)},[P,p]),R=(C,O)=>{a.current=C,C.onDidBlurEditorText(()=>{P.flush()}),C.addAction({id:"generate-config",label:"Generate",keybindings:[O.KeyMod.CtrlCmd|O.KeyCode.Enter],run:()=>{const{updateRealtimeConfigInput:W,setConfigInput:L,injectionInput:S,generateNow:M}=I.current,D=C.getValue();P.cancel(),W(D),L(D),G("shortcut_used",{action:"generate"}),M(D,S,{pointsonly:!1,isManual:!0})}})};return s?n.jsx("div",{className:e,"data-testid":o,"aria-label":r,children:n.jsx(Ps,{height:"100%",defaultLanguage:"yaml",language:"yaml",onChange:E,onMount:R,defaultValue:d,theme:"ergogen-theme",options:t||void 0},`${y?"preview":b||"preview"}-${x}`)}):null},Dc=e=>/^\s*</.test(e),zc=`const svg = require('../svg');

module.exports = svg.outline([
    ""  // Add your SVG path(s) here
]);`,so=(e,t)=>e==="outline"&&Dc(t)?".svg":".js",Nc=({className:e,options:t,injection:o,setInjection:r,"data-testid":s,"aria-label":a})=>{const c=De(),d=async l=>{if(!l)return null;const g={...o,content:l};r(g)};if(!c)return null;const p=so(o.type,o.content)===".svg"?"xml":"javascript";return n.jsx(Oc,{className:e,"data-testid":s,"aria-label":a,children:n.jsx(Ps,{height:"100%",language:p,onChange:d,value:o.content,theme:"ergogen-theme",options:t||void 0})})},Oc=h.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  margin-left: 0.5rem;
`,i={colors:{accent:"#28a745",accentDark:"#1e8e1e",accentDarker:"#1e7e34",accentSecondary:"#239923",background:"#222222",backgroundLight:"#2a2a2a",backgroundLighter:"#333333",border:"#3f3f3f",text:"#ffffff",textDark:"#ccc",textDarker:"#aaa",textDarkest:"#666",error:"#ff6d6d",errorDark:"#a31111",warning:"hsl(45, 100%, 90%)",warningDark:"hsl(32, 79%, 40%)",warningIcon:"hsl(45, 100%, 55%)",info:"hsl(206, 94%, 92%)",infoDark:"hsl(206, 100%, 30%)",success:"hsl(120, 73%, 92%)",successDark:"hsl(120, 50%, 35%)",white:"#fff",buttonHover:"#3f3f3f",badgeFootprint:"#007bff",badgeOutline:"#e83e8c",badgeTemplate:"#fd7e14",resizeHandleTint:"#e6e1ff"},fonts:{body:"'Roboto', sans-serif",code:"source-code-pro, Menlo, Monaco, Consolas, 'Courier New', monospace"},fontSizes:{xs:"0.4rem",sm:"0.8rem",base:"1rem",lg:"1.2rem",iconMedium:"16px",iconLarge:"24px",bodySmall:"13px",h1:"2.5rem",h2:"2rem",h3:"1.5rem"},fontWeights:{regular:400,semiBold:600,bold:700},spacing:{buttonGap:"10px"},buttonSizes:{large:{padding:"1rem 2rem",fontSize:"1rem"},medium:{padding:"0.7rem 1.4rem",fontSize:"1rem"},small:{padding:"8px 12px",fontSize:"0.8rem"},icon:{padding:"8px 12px",fontSize:"0.4rem"}}},gi=260,Jt=8,Wr=6,Mc=h.button`
  background: none;
  border: none;
  padding: 0;
  margin-left: 0.25rem;
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  cursor: pointer;
  color: ${e=>e.$color};

  .material-symbols-outlined {
    font-size: ${i.fontSizes.iconMedium};
  }
`,Wc=h.div`
  position: fixed;
  z-index: 1100;
  width: min(${gi}px, 100vw - ${2*Jt}px);
  box-sizing: border-box;
  padding: 0.5rem 0.75rem;
  border-radius: 6px;
  border: 1px solid ${i.colors.border};
  background-color: ${i.colors.backgroundLighter};
  color: ${i.colors.text};
  font-family: ${i.fonts.body};
  font-size: ${i.fontSizes.bodySmall};
  line-height: 1.4;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
`,Fc=e=>{const t=Math.min(gi,window.innerWidth-2*Jt),o=e.left+e.width/2-t/2,r=Math.max(Jt,Math.min(o,window.innerWidth-t-Jt));return e.top>window.innerHeight/2?{left:r,bottom:window.innerHeight-e.top+Wr}:{left:r,top:e.bottom+Wr}},Uc=({label:e,icon:t,color:o,children:r})=>{const[s,a]=u.useState(null),c=u.useRef(null),d=u.useRef(null),p=u.useRef(null),l=u.useId(),g=s!==null,m=()=>{c.current&&a(Fc(c.current.getBoundingClientRect()))},b=()=>a(null);Vi(c,x=>{var f;(f=d.current)!=null&&f.contains(x.target)||b()}),Ki("Escape",()=>a(null)),br("scroll",g?b:null,window,{capture:!0}),br("resize",g?b:null,window);const y=()=>{const x=p.current;if(p.current=null,(x==null?void 0:x.pointerType)==="mouse"){m();return}(x?x.wasOpen:g)?b():m()};return n.jsxs(n.Fragment,{children:[n.jsx(Mc,{ref:c,type:"button","aria-label":e,"aria-expanded":g,"aria-describedby":l,$color:o,onPointerEnter:x=>{x.pointerType==="mouse"&&m()},onPointerLeave:x=>{x.pointerType==="mouse"&&b()},onPointerDown:x=>{p.current={pointerType:x.pointerType,wasOpen:g}},onClick:y,onFocus:m,onBlur:b,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:t})}),Hi.createPortal(n.jsx(Wc,{ref:d,id:l,role:"tooltip",hidden:!g,style:s??void 0,children:r}),document.body)]})},bi=nn`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,Tc={stale:"This file was generated from a previous version of the output or autorouting settings. Refresh it to route the current board.",orphaned:"This file was generated from a previous version of the output, and its source board is no longer in the output (it was removed, or PCB generation is off). It can only be deleted."},Bc=h.div`
  display: flex;
  flex-wrap: ${e=>e.$wrap?"wrap":"nowrap"};
  justify-content: space-between;
  align-items: center;
  padding-bottom: 0.75rem;

  @media (max-width: 639px) {
    padding-bottom: 0.75rem;
  }
`,Gc=h.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${i.fontSizes.bodySmall};
  cursor: ${e=>e.$hasPreview?"pointer":"default"};
  border-bottom: ${e=>e.$active?`2px solid ${i.colors.accent}`:"2px solid transparent"};
  border-top: 2px solid transparent;
  opacity: ${e=>e.$disabled?.5:1};
  color: ${e=>e.$disabled||e.$stale?i.colors.textDarker:i.colors.white};
`,Vc=h.div`
  white-space: nowrap;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  margin-left: auto;
  gap: ${i.spacing.buttonGap};
  align-items: center;
`,Kc=h.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: ${i.spacing.buttonGap};
  align-items: center;
`,Hc=h.a`
  background-color: ${i.colors.background};
  border: none;
  border-radius: 6px;
  color: ${i.colors.white};
  display: flex;
  align-items: center;
  padding: 4px 6px;
  text-decoration: none;
  cursor: pointer;
  font-size: ${i.fontSizes.bodySmall};
  line-height: 16px;
  height: 28px;

  .material-symbols-outlined {
    font-size: ${i.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${i.colors.buttonHover};
  }
`,Bt=h.button`
  background-color: ${i.colors.background};
  border: none;
  border-radius: 6px;
  color: ${i.colors.white};
  display: flex;
  align-items: center;
  padding: 4px 6px;
  cursor: pointer;
  font-size: ${i.fontSizes.bodySmall};
  line-height: 16px;
  height: 28px;

  .material-symbols-outlined {
    font-size: ${i.fontSizes.iconMedium} !important;
  }

  &:hover:not(:disabled) {
    background-color: ${i.colors.buttonHover};
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  &[aria-busy='true'] .material-symbols-outlined {
    animation: ${bi} 1s linear infinite;
  }
`,Jc=h.span`
  font-size: ${i.fontSizes.bodySmall};
  color: ${i.colors.textDarker};
  white-space: normal;
  text-align: right;
`,qc=h.a`
  background-color: ${i.colors.background};
  border: none;
  border-radius: 6px;
  color: ${i.colors.white};
  display: flex;
  align-items: center;
  padding: 4px 6px;
  text-decoration: none;
  cursor: not-allowed;
  font-size: ${i.fontSizes.bodySmall};
  line-height: 16px;
  height: 28px;
  opacity: 0.5;

  .material-symbols-outlined {
    font-size: ${i.fontSizes.iconMedium} !important;
    animation: ${bi} 1s linear infinite;
  }
`,Yc=({fileName:e,extension:t,content:o,preview:r,setPreview:s,previewKey:a,pending:c,freshness:d,onAutoroute:p,autorouteDisabled:l,onRefresh:g,onDelete:m,onCancel:b,progressLabel:y,"data-testid":x})=>{const f=`${e}.${t}`,I=c??(t==="stl"&&!o),P=I||t==="kicad_pcb"&&!r,E=()=>{if(I)return;G("download_button_clicked",{download_type:t,source:"downloads_panel"});const W=document.createElement("a"),L=new Blob([o],{type:"octet/stream"}),S=URL.createObjectURL(L);W.href=S,W.download=`${e}.${t}`,document.body.appendChild(W);try{W.click()}finally{document.body.removeChild(W),URL.revokeObjectURL(S)}},R=()=>{r&&!P&&s(r)},C=x?`${x}-${t}`:void 0,O=!!(d||y||p||g||m||b);return n.jsxs(Bc,{"data-testid":C,$wrap:O,children:[n.jsxs(Gc,{$active:a===(r==null?void 0:r.key),$hasPreview:!!r,$disabled:P,$stale:d!==void 0,onClick:R,"data-testid":C&&`${C}-preview`,children:[e,".",t]}),n.jsxs(Vc,{children:[y&&n.jsx(Jc,{children:y}),n.jsxs(Kc,{children:[d&&n.jsx(Uc,{label:`Why ${f} is out of date`,icon:"warning",color:i.colors.warningIcon,children:Tc[d]}),p&&n.jsx(Bt,{type:"button",onClick:p,disabled:l!==void 0,"aria-busy":l==="busy"||void 0,title:l==="unsupported"?"Requires the kicad8 template":void 0,"aria-label":`Autoroute ${f}`,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:l==="busy"?"progress_activity":"route"})}),g&&n.jsx(Bt,{type:"button",onClick:g,"aria-label":`Refresh ${f}`,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:"refresh"})}),m&&n.jsx(Bt,{type:"button",onClick:m,"aria-label":`Delete ${f}`,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:"delete"})}),b&&n.jsx(Bt,{type:"button",onClick:b,"aria-label":`Cancel autorouting ${f}`,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:"close"})}),I?n.jsx(qc,{"aria-label":`${c?"Routing":"Generating"} ${f}`,"data-testid":C&&`${C}-loading`,children:n.jsx("span",{className:"material-symbols-outlined",children:"progress_activity"})}):n.jsx(Hc,{onClick:E,"aria-label":`Download ${e}.${t}`,"data-testid":C&&`${C}-download`,children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]})]})]})},Xc=h.h3`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
  margin: 0 0 1rem;

  @media (max-width: 639px) {
    display: none;
  }
`,Zc=h.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow-y: auto;
  padding: 1rem;

  @media (max-width: 639px) {
    padding: 0.5rem;
  }
`,Qc=h.div`
  font-size: ${i.fontSizes.sm};
  color: ${i.colors.textDarkest};
  font-style: italic;
  padding: 0.5rem 0;
`,el=e=>e.replaceAll(" "," "),tl=e=>e===0?"no conflicts":e===1?"1 conflict":`${e} conflicts`,nl=e=>{if(e.state==="queued")return"Queued";const{phase:t,pass:o=0,conflicts:r=0,netsRouted:s=0,netsTotal:a}=e;if(t==="prepare")return"Preparing";if(t==="finalize")return"Finalizing";if(a===void 0)return"Routing";const c=`${s}/${a} nets`;if(o<=1)return c;const d=[`Pass ${o}`,tl(r)];return s<a&&d.push(c),d.map(el).join(" · ")},ol=({setPreview:e,previewKey:t,"data-testid":o})=>{var l,g;const r=[],s=De();if(!s)return null;const{configInput:a,results:c}=s;if(c!=null&&c.demo&&r.push({rowKey:"meta:raw.txt",fileName:"raw",extension:"txt",content:a??"",previewKey:"raw",preview:{key:"raw",extension:"txt",content:a??""}},{rowKey:"meta:canonical.yaml",fileName:"canonical",extension:"yaml",content:ke.dump(c.canonical),previewKey:"canonical",preview:{key:"canonical",extension:"yaml",content:ke.dump(c.canonical)}},{rowKey:"demo:demo.dxf",fileName:"demo",extension:"dxf",content:((l=c.demo)==null?void 0:l.dxf)??"",previewKey:"demo.svg",preview:{key:"demo.svg",extension:"svg",content:((g=c.demo)==null?void 0:g.svg)??""}},{rowKey:"meta:points.yaml",fileName:"points",extension:"yaml",content:ke.dump(c.points),previewKey:"points",preview:{key:"points",extension:"yaml",content:ke.dump(c.points)}},{rowKey:"meta:units.yaml",fileName:"units",extension:"yaml",content:ke.dump(c.units),previewKey:"units",preview:{key:"units",extension:"yaml",content:ke.dump(c.units)}}),c!=null&&c.outlines)for(const[m,b]of Object.entries(c.outlines))r.push({rowKey:`outline:${m}.dxf`,fileName:m,extension:"dxf",content:b.dxf??"",previewKey:`outlines.${m}.svg`,preview:{key:`outlines.${m}.svg`,extension:"svg",content:b.svg??""}});if(c!=null&&c.cases){for(const[m,b]of Object.entries(c.cases))if(r.push({rowKey:`case:${m}.jscad`,fileName:m,extension:"jscad",content:b.jscad??"",previewKey:`cases.${m}`,preview:{key:`cases.${m}`,extension:"jscad",content:b.jscad??""}}),s.stlPreview&&b.jscad){const y=!!b.stl;r.push({rowKey:`case:${m}.stl`,fileName:m,extension:"stl",content:b.stl??"",previewKey:y?`cases.${m}.stl`:"",preview:y?{key:`cases.${m}.stl`,extension:"stl",content:b.stl??""}:void 0})}}const d=(m,b)=>{const x=String(b).match(/version "?([0-9]+)"?/),f=x&&x.length>1?Number(x[1]):-1;return{rowKey:`pcb:${m}.kicad_pcb`,fileName:m,extension:"kicad_pcb",content:b,previewKey:s.kicanvasPreview&&f>20240101?`pcbs.${m}`:"",preview:s.kicanvasPreview&&f>20240101?{key:`pcbs.${m}`,extension:"kicad_pcb",content:b}:void 0}};if(s.autorouting)r.push(...sl(s,d));else for(const[m,b]of Object.entries((c==null?void 0:c.pcbs)??{}))r.push(d(m,b));const p=r.filter(m=>!(!s.debug&&(m.fileName.startsWith("_")||{units:"yaml",points:"yaml",canonical:"yaml",raw:"txt"}[m.fileName]===m.extension||s.stlPreview&&m.extension==="jscad")));return n.jsxs(Zc,{"data-testid":o,children:[n.jsx(Xc,{children:"Outputs"}),p.length>0?rl(p).map(({key:m,row:b})=>n.jsx(Yc,{...b,setPreview:e,previewKey:t,"data-testid":o&&`${o}-${b.fileName}`},m)):n.jsx(Qc,{children:"No outputs"})]})},rl=e=>{const t=new Map;return e.map(({rowKey:o,...r})=>{const s=(t.get(o)??0)+1;return t.set(o,s),{key:s===1?o:`${o}#${s}`,row:r}})},Fr=e=>`routed:${e}.kicad_pcb`,sl=(e,t)=>{const{results:o,debug:r,routedPcbs:s,routedExposedNames:a,routingJobs:c,autoroutingSettings:d,startAutoroute:p,cancelAutoroute:l,deleteRoutedPcb:g}=e,m=new Map(Object.entries(a).map(([C,O])=>[O,C])),b=Object.entries((o==null?void 0:o.pcbs)??{}),y=Object.fromEntries(b.filter(([C])=>!m.has(C))),x=ro(d),f=Object.values(c),I=C=>({pending:!0,progressLabel:nl(C),onCancel:()=>l(C.routedName)}),P=C=>({rowKey:Fr(C.routedName),fileName:C.routedName,extension:"kicad_pcb",content:"",...I(C)}),E=C=>!Object.hasOwn(s,C.routedName),R=[];for(const[C,O]of b){const W=m.get(C);if(W===void 0){const v=si(C,s,O),A=f.some(U=>U.sourceName===C);R.push(v==="none"?t(C,O):{...t(C,O),onAutoroute:()=>p(C),autorouteDisabled:v==="unsupported"?"unsupported":A?"busy":void 0}),R.push(...f.filter(U=>U.sourceName===C&&E(U)).map(P));continue}const L=s[W],S=c[W],M={...t(C,O),rowKey:Fr(W)};if(S){R.push({...M,...I(S)});continue}const D=di(L,e.hasRawResults?y:void 0,x),k=D==="fresh"?void 0:D;if(R.push({...M,freshness:k,onRefresh:D==="stale"&&y[L.sourceName]?()=>p(L.sourceName):void 0,onDelete:()=>g(W)}),r)for(const[v,A,U]of[["dsn",L.dsn,`pcbDsns.${L.sourceName}`],["ses",L.ses,`pcbSess.${L.sourceName}`]])R.push({rowKey:`companion:${L.sourceName}.${v}`,fileName:L.sourceName,extension:v,content:A,previewKey:U,preview:{key:U,extension:v,content:A},freshness:k})}return R.push(...f.filter(C=>!Object.hasOwn(y,C.sourceName)&&E(C)).map(P)),R},il=h.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem;
`,al=h.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${i.fontSizes.bodySmall};
  cursor: pointer;
  border-bottom: ${e=>e.$active?`2px solid ${i.colors.accent}`:"2px solid transparent"};
  border-top: 2px solid transparent;
`,cl=h.div`
  white-space: nowrap;
  display: flex;
  gap: 6px;
  align-items: center;
`,wi=Is`
  background-color: ${i.colors.background};
  border: none;
  border-radius: 6px;
  color: ${i.colors.white};
  display: flex;
  align-items: center;
  padding: 4px 6px;
  text-decoration: none;
  cursor: pointer;
  font-size: ${i.fontSizes.bodySmall};
  line-height: 16px;
  gap: 6px;

  .material-symbols-outlined {
    font-size: ${i.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${i.colors.buttonHover};
  }
`,Ur=h.a`
  ${wi}
`,ll=h.a`
  ${wi}

  @media (min-width: 640px) {
    display: none;
  }
`,Rn=({injection:e,setInjectionToEdit:t,deleteInjection:o,previewKey:r,"data-testid":s})=>{const[a,c]=u.useState("");u.useEffect(()=>{const p=window.URL.createObjectURL(new Blob([e.content],{type:"octet/stream"}));return c(p),()=>{window.URL.revokeObjectURL(p)}},[e.content]);const d=e.name.split("/").reverse()[0]+so(e.type,e.content);return n.jsxs(il,{"data-testid":s,children:[n.jsx(al,{"data-testid":s&&`${s}-name`,$active:r===e.name,onClick:()=>t(e),children:e.name}),n.jsxs(cl,{children:[n.jsx(ll,{href:"#",onClick:p=>{p.preventDefault(),t(e)},"aria-label":`edit injection ${e.name}`,"data-testid":s&&`${s}-edit`,children:n.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),n.jsx(Ur,{href:"#",onClick:p=>{p.preventDefault(),o(e)},"aria-label":`delete injection ${e.name}`,"data-testid":s&&`${s}-delete`,children:n.jsx("span",{className:"material-symbols-outlined",children:"delete"})}),n.jsx(Ur,{target:"_blank",rel:"noopener noreferrer",download:d,href:a||void 0,"aria-label":`download injection ${e.name}`,"data-testid":s&&`${s}-download`,children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]})]})},Rt=h.button`
  background-color: ${i.colors.accentSecondary};
  transition: background-color 0.15s ease-in-out;
  border: none;
  border-radius: 6px;
  color: ${i.colors.white};
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  cursor: pointer;
  height: 34px;
  font-family: ${i.fonts.body};
  flex-grow: 1;

  .material-symbols-outlined {
    font-size: ${i.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${i.colors.accentDark};
  }
`,cn=h.button`
  display: inline-block;
  border: none;
  padding: ${i.buttonSizes.large.padding};
  margin: 0;
  text-decoration: none;
  background-color: ${i.colors.accent};
  border-radius: 0.25rem;
  transition:
    color 0.15s ease-in-out,
    background-color 0.15s ease-in-out,
    border-color 0.15s ease-in-out,
    box-shadow 0.15s ease-in-out;
  color: ${i.colors.white};
  font-family: ${i.fonts.body};
  font-size: ${i.buttonSizes.large.fontSize};
  cursor: pointer;
  text-align: center;
  -webkit-appearance: none;
  -moz-appearance: none;

  &:hover {
    background-color: ${i.colors.accentDark};
    border-color: ${i.colors.accentDarker};
  }

  &:active {
    transform: scale(0.98);
    outline: 2px solid ${i.colors.white};
    outline-offset: -5px;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,dl=h(cn)`
  padding: ${i.buttonSizes.medium.padding};
  font-size: ${i.buttonSizes.medium.fontSize};
`,ul=h(cn)`
  padding: ${i.buttonSizes.small.padding};
  font-size: ${i.buttonSizes.small.fontSize};
`,pl=h(cn)`
  padding: ${i.buttonSizes.icon.padding};
  font-size: ${i.buttonSizes.icon.fontSize};
`,we=({size:e,...t})=>{switch(e){case"icon":return n.jsx(pl,{...t});case"sm":case"small":return n.jsx(ul,{...t});case"md":case"medium":return n.jsx(dl,{...t});case"lg":case"large":default:return n.jsx(cn,{...t})}},fl=e=>e.charAt(0).toUpperCase()+e.slice(1),tn=({injectionName:e,injectionType:t,onResolve:o,onCancel:r,"data-testid":s})=>{const[a,c]=u.useState(!1),d=fl(t);return n.jsx(hl,{"data-testid":s,children:n.jsxs(ml,{"data-testid":s&&`${s}-box`,children:[n.jsxs(gl,{children:[d," Conflict"]}),n.jsxs(bl,{children:["A ",t," with the name ",n.jsx("strong",{children:e})," ","already exists.",n.jsx("br",{}),"How would you like to resolve this conflict?"]}),n.jsxs(wl,{children:[n.jsx(yl,{type:"checkbox",id:"apply-to-all",checked:a,onChange:p=>c(p.target.checked),"data-testid":s&&`${s}-apply-to-all`,"aria-label":"Apply this choice to all conflicts"}),n.jsx(xl,{$checked:a,onClick:()=>c(!a),role:"checkbox","aria-checked":a}),n.jsx("label",{htmlFor:"apply-to-all",children:"Apply to all conflicts"})]}),n.jsxs(kl,{children:[n.jsx(we,{onClick:()=>o("skip",a),size:"medium","data-testid":s&&`${s}-skip`,"aria-label":`Skip this ${t}`,children:"Skip"}),n.jsx(we,{onClick:()=>o("overwrite",a),size:"medium","data-testid":s&&`${s}-overwrite`,"aria-label":`Overwrite existing ${t}`,children:"Overwrite"}),n.jsx(we,{onClick:()=>o("keep-both",a),size:"medium","data-testid":s&&`${s}-keep-both`,"aria-label":`Keep both ${t}s`,children:"Keep Both"})]}),n.jsx(vl,{onClick:r,size:"small","data-testid":s&&`${s}-cancel`,"aria-label":"Cancel loading",children:"Cancel"})]})})},hl=h.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`,ml=h.div`
  background-color: ${i.colors.backgroundLight};
  border: 1px solid ${i.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
`,gl=h.h2`
  margin: 0 0 1rem 0;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.text};
`,bl=h.p`
  margin: 0 0 1.5rem 0;
  font-size: ${i.fontSizes.base};
  color: ${i.colors.textDark};
  line-height: 1.5;

  strong {
    color: ${i.colors.accent};
  }
`,wl=h.div`
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
  gap: 0.75rem;

  label {
    cursor: pointer;
    font-size: ${i.fontSizes.base};
    color: ${i.colors.textDark};
    user-select: none;
  }
`,yl=h.input`
  border: 0;
  clip: rect(0 0 0 0);
  clippath: inset(50%);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  white-space: nowrap;
  width: 1px;
`,xl=h.div`
  position: relative;
  width: 44px;
  height: 22px;
  background-color: ${e=>e.$checked?i.colors.accent:i.colors.backgroundLighter};
  border: 1px solid ${i.colors.border};
  border-radius: 11px;
  cursor: pointer;
  transition: background-color 0.2s ease-in-out;

  &::after {
    content: '';
    position: absolute;
    top: 2px;
    left: ${e=>e.$checked?"24px":"2px"};
    width: 16px;
    height: 16px;
    background-color: ${i.colors.text};
    border-radius: 50%;
    transition: left 0.2s ease-in-out;
  }
`,kl=h.div`
  display: flex;
  gap: 0.75rem;
  justify-content: space-between;
  margin-bottom: 1rem;
`,vl=h(we)`
  width: 100%;
  background-color: ${i.colors.backgroundLighter};
  color: ${i.colors.textDark};

  &:hover {
    background-color: ${i.colors.buttonHover};
  }
`,qt=h.h3`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
  margin: 1.5rem 0.5rem 1rem 0.5rem;
`,Pn=h.div`
  display: flex;
  margin-left: 0.5rem;
  margin-left: 0.5rem;
  gap: 8px;
  margin-top: 0.5rem;
`,st=h(Rt)`
  flex-grow: 0;
  width: 34px;
  padding: 0;
`,_l=h.div`
  display: flex;
  margin-left: 0.5rem;
  flex-direction: column;
  flex-grow: 1;
  gap: 0.5rem;
`,jl=h.div`
  display: flex;
  margin-left: 0.5rem;
  border-bottom: 1px solid ${i.colors.border};
  margin-left: 0.5rem;
  gap: 16px;
`,In=h.button`
  background: none;
  border: none;
  color: ${e=>e.$active?i.colors.text:i.colors.textDark};
  padding: 0.75rem 0;
  cursor: pointer;
  font-size: ${i.fontSizes.bodySmall};
  font-weight: ${i.fontWeights.semiBold};
  border-bottom: 2px solid
    ${e=>e.$active?i.colors.accent:"transparent"};
  transition: all 0.2s ease-in-out;

  &:hover {
    color: ${i.colors.text};
  }
`,$l=({setInjectionToEdit:e,deleteInjection:t,injectionToEdit:o,onInjectionSelect:r,"data-testid":s})=>{const a=[],c=[],d=[],p=u.useRef(null),l=u.useRef(null),g=u.useCallback(k=>{l.current=k,k&&(k.setAttribute("webkitdirectory",""),k.setAttribute("directory",""))},[]),m=De(),[b,y]=u.useState("footprint"),[x,f]=u.useState("footprints"),{currentConflict:I,processInjectionsWithConflictResolution:P,handleConflictResolution:E,handleConflictCancel:R}=sn({setInjectionInput:k=>m==null?void 0:m.setInjectionInput(k),setConfigInput:k=>m==null?void 0:m.setConfigInput(k),generateNow:async(k,v,A)=>{await(m==null?void 0:m.generateNow(k,v,A))},getCurrentInjections:()=>(m==null?void 0:m.injectionInput)||[],setError:k=>m==null?void 0:m.setError(k)});if(!m)return null;const{injectionInput:C}=m;if(C&&Array.isArray(C)&&C.length>0)for(let k=0;k<C.length;k++){const v=C[k];if(v.length===3){let A=d;v[0]==="footprint"?A=a:v[0]==="outline"?A=c:v[0]==="template"&&(A=d),A.push({key:k,type:v[0],name:v[1],content:v[2]})}}const O=()=>{var A;const k=((A=m==null?void 0:m.injectionInput)==null?void 0:A.length)||0,v={key:k,type:"footprint",name:`custom_footprint_${k+1}`,content:`module.exports = {
  params: {
    designator: '',
  },
  body: p => \`\`
}`};G("injection_created",{injection_type:"footprint"}),e(v),r&&r()},W=()=>{var A;const k=((A=m==null?void 0:m.injectionInput)==null?void 0:A.length)||0,v={key:k,type:"outline",name:`custom_outline_${k+1}`,content:zc};G("injection_created",{injection_type:"outline"}),e(v),r&&r()},L=()=>{var A;const k=((A=m==null?void 0:m.injectionInput)==null?void 0:A.length)||0,v={key:k,type:"template",name:`custom_template_${k+1}`,content:`const m = require('makerjs')
const version = require('../../package.json').version

module.exports = {
    convert_outline: (model, layer) => {
        return \`\`;  // Return your converted outlines
    },
    body: params => {
        return \`\`;  // Add your template text here
    }
}`};G("injection_created",{injection_type:"template"}),e(v),r&&r()},S=k=>k.name.endsWith(".js")||b==="outline"&&k.name.endsWith(".svg"),M=async k=>{const v=k.target.files;if(!v||v.length===0)return;const A=[];for(let U=0;U<v.length;U++){const z=v[U];if(S(z)){const F=await z.text(),K=z.name.replace(/\.(js|svg)$/,"");A.push([b,K,F])}}A.length>0&&(G("injection_uploaded",{injection_type:b,source:"file",file_count:A.length}),await P(A,m.configInput||"")),k.target.value=""},D=async k=>{const v=k.target.files;if(!v||v.length===0)return;const A=[];for(let U=0;U<v.length;U++){const z=v[U];if(S(z)){const F=await z.text(),K=z.webkitRelativePath.split("/");K.shift();const Y=K.join("/").replace(/\.(js|svg)$/,"");A.push([b,Y,F])}}A.length>0&&(G("injection_uploaded",{injection_type:b,source:"folder",file_count:A.length}),await P(A,m.configInput||"")),k.target.value=""};return n.jsxs(_l,{"data-testid":s,children:[I&&n.jsx(tn,{injectionName:I.name,injectionType:I.type,onResolve:E,onCancel:R,"data-testid":"conflict-resolution-dialog"}),n.jsx(qt,{children:"Custom Libraries"}),n.jsxs(jl,{children:[n.jsx(In,{$active:x==="footprints",onClick:()=>{f("footprints"),y("footprint")},"data-testid":"tab-footprints",children:"Footprints"}),he("outlines")&&n.jsx(In,{$active:x==="outlines",onClick:()=>{f("outlines"),y("outline")},"data-testid":"tab-outlines",children:"Outlines"}),he("templates")&&n.jsx(In,{$active:x==="templates",onClick:()=>{f("templates"),y("template")},"data-testid":"tab-templates",children:"Templates"})]}),x==="footprints"&&n.jsxs(n.Fragment,{children:[a.map(k=>n.jsx(Rn,{injection:k,setInjectionToEdit:v=>{G("injection_editor_opened",{injection_type:v.type}),e(v),r&&r()},deleteInjection:t,previewKey:o.name,"data-testid":s&&`${s}-${k.name}`},k.key)),n.jsxs(Pn,{children:[n.jsx(Rt,{onClick:O,"data-testid":"add-footprint","aria-label":"Add new custom footprint",title:"Add footprint",children:n.jsx("span",{className:"material-symbols-outlined",children:"add"})}),n.jsx(st,{onClick:()=>{y("footprint"),setTimeout(()=>{var k;return(k=p.current)==null?void 0:k.click()},0)},"data-testid":"load-footprint-files","aria-label":"Load custom footprint files",title:"Load footprint files",children:n.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),n.jsx(st,{onClick:()=>{y("footprint"),setTimeout(()=>{var k;return(k=l.current)==null?void 0:k.click()},0)},"data-testid":"load-footprint-folder","aria-label":"Load custom footprint folder",title:"Load footprint folder",children:n.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),x==="outlines"&&he("outlines")&&n.jsxs(n.Fragment,{children:[c.map(k=>n.jsx(Rn,{injection:k,setInjectionToEdit:v=>{G("injection_editor_opened",{injection_type:v.type}),e(v),r&&r()},deleteInjection:t,previewKey:o.name,"data-testid":s&&`${s}-${k.name}`},k.key)),n.jsxs(Pn,{children:[n.jsx(Rt,{onClick:W,"data-testid":"add-outline","aria-label":"Add new custom outline",title:"Add outline",children:n.jsx("span",{className:"material-symbols-outlined",children:"add"})}),n.jsx(st,{onClick:()=>{y("outline"),setTimeout(()=>{var k;return(k=p.current)==null?void 0:k.click()},0)},"data-testid":"load-outline-files","aria-label":"Load custom outline files",title:"Load outline files",children:n.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),n.jsx(st,{onClick:()=>{y("outline"),setTimeout(()=>{var k;return(k=l.current)==null?void 0:k.click()},0)},"data-testid":"load-outline-folder","aria-label":"Load custom outline folder",title:"Load outline folder",children:n.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),x==="templates"&&he("templates")&&n.jsxs(n.Fragment,{children:[d.map(k=>n.jsx(Rn,{injection:k,setInjectionToEdit:v=>{G("injection_editor_opened",{injection_type:Vs(v.type)}),e(v),r&&r()},deleteInjection:t,previewKey:o.name,"data-testid":s&&`${s}-${k.name}`},k.key)),n.jsxs(Pn,{children:[n.jsx(Rt,{onClick:L,"data-testid":"add-template","aria-label":"Add new custom template",title:"Add template",children:n.jsx("span",{className:"material-symbols-outlined",children:"add"})}),n.jsx(st,{onClick:()=>{y("template"),setTimeout(()=>{var k;return(k=p.current)==null?void 0:k.click()},0)},"data-testid":"load-template-files","aria-label":"Load custom template files",title:"Load template files",children:n.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),n.jsx(st,{onClick:()=>{y("template"),setTimeout(()=>{var k;return(k=l.current)==null?void 0:k.click()},0)},"data-testid":"load-template-folder","aria-label":"Load custom template folder",title:"Load template folder",children:n.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),n.jsx("input",{type:"file",ref:p,onChange:M,accept:b==="outline"?".js,.svg":".js",multiple:!0,"aria-label":"Upload custom library files",style:{display:"none"}}),n.jsx("input",{type:"file",ref:g,onChange:D,accept:b==="outline"?".js,.svg":".js","aria-label":"Upload custom library folder",style:{display:"none"}})]})},Cl=h.img`
  filter: invert();
  -webkit-user-drag: none;
  -khtml-user-drag: none;
  -moz-user-drag: none;
  -o-user-drag: none;
  user-drag: none;
`,Sl=h(Ji.PanZoom)`
  overflow: hidden;
  height: 100%;

  &:focus-visible {
    outline: none;
  }
`,El=({svg:e,width:t,height:o,"aria-label":r,"data-testid":s})=>n.jsx(Sl,{enableBoundingBox:!0,minZoom:.8,maxZoom:5,"aria-label":r,"data-testid":s,children:n.jsx(Cl,{width:t||"100%",height:o||"100%",src:`data:image/svg+xml;utf8,${encodeURIComponent(e)}`,alt:"Ergogen SVG Output preview",draggable:"false"})}),Gt=({content:e,language:t,className:o,height:r,options:s,"aria-label":a,"data-testid":c})=>n.jsx("div",{className:o,"aria-label":a,"data-testid":c,children:n.jsx(qi,{height:r||"80vh",language:t,value:e,theme:"ergogen-theme",options:s||{readOnly:!0}})}),Rl=u.lazy(()=>Os(()=>import("./PcbPreview-Cy_6lFtq.js"),__vite__mapDeps([0,1]))),Pl=u.lazy(()=>Os(()=>import("./StlPreview-CvXd_VM-.js"),__vite__mapDeps([2,1,3,4,5]))),yi=h.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: 100%;
  background-color: ${i.colors.background};
`,xi=h.img`
  width: 96px;
  height: 96px;
  opacity: 0.12;
  filter: grayscale(100%);
  -webkit-user-drag: none;
  user-drag: none;
`,Il=h.span`
  color: ${i.colors.textDarkest};
  font-size: ${i.fontSizes.sm};
  margin-top: 1rem;
  font-family: ${i.fonts.body};
  user-select: none;
`,Tr=()=>n.jsxs(yi,{children:[n.jsx(xi,{src:"/ergogen.png",alt:"Ergogen Logo",draggable:"false"}),n.jsx(Il,{children:"Loading preview..."})]}),Ll=({previewExtension:e,previewContent:t,previewKey:o,width:r="100%",height:s="100%",className:a,"data-testid":c,"aria-label":d})=>{if(!t||typeof t=="string"&&t===""||t instanceof ArrayBuffer&&t.byteLength===0||ArrayBuffer.isView(t)&&t.byteLength===0)return n.jsx(yi,{className:a,"data-testid":c,"aria-label":d,children:n.jsx(xi,{src:"/ergogen.png",alt:"Ergogen Logo",draggable:"false"})});const l=g=>{switch(g){case"svg":return n.jsx(El,{svg:t,width:r,height:s,"aria-label":d||`SVG preview for ${o}`,"data-testid":c&&`${c}-svg`});case"yaml":return n.jsx(Gt,{language:"yaml",content:t,"aria-label":d||`YAML preview for ${o}`,"data-testid":c&&`${c}-yaml`});case"txt":return n.jsx(Gt,{language:"text",content:t,"aria-label":d||`Text preview for ${o}`,"data-testid":c&&`${c}-txt`});case"dsn":case"ses":return n.jsx(Gt,{language:"text",content:t,"aria-label":d||`Text preview for ${o}`});case"jscad":return n.jsx(Gt,{language:"javascript",content:t,"aria-label":d||`JSCAD code preview for ${o}`,"data-testid":c&&`${c}-jscad-text`});case"kicad_pcb":return n.jsx(u.Suspense,{fallback:n.jsx(Tr,{}),children:n.jsx(Rl,{pcb:t,"aria-label":d||`PCB preview for ${o}`,"data-testid":c&&`${c}-pcb`})});case"stl":return n.jsx(u.Suspense,{fallback:n.jsx(Tr,{}),children:n.jsx(Pl,{stl:t,"aria-label":d||`STL preview for ${o}`,"data-testid":c&&`${c}-stl`})});default:return"No preview available"}};return n.jsx("div",{className:a,"data-testid":c,"aria-label":d,children:l(e)})},Ln=({children:e,initialWidth:t=300,minWidth:o=10,maxWidth:r="100%",side:s="left",style:a,"data-testid":c})=>{const[d,p]=u.useState(t),l=u.useRef(!1),g=u.useRef(0),m=u.useRef(t),b=u.useRef(null),y=f=>{if(typeof f=="string"&&f.includes("%")){const I=parseFloat(f)/100;return window.innerWidth*I}else return typeof f=="string"&&f.includes("px")?parseFloat(f):typeof f=="number"?f:1/0};u.useEffect(()=>{const f=R=>{if(!l.current)return;const C=s==="left"?R.clientX-g.current:g.current-R.clientX,O=m.current+C,W=y(r),L=Math.max(o,Math.min(O,W));p(L)},I=()=>{l.current&&(l.current=!1,document.body.style.cursor="",document.body.style.userSelect="")},P=R=>{if(!l.current)return;R.preventDefault();const C=R.touches[0],O=s==="left"?C.clientX-g.current:g.current-C.clientX,W=m.current+O,L=y(r),S=Math.max(o,Math.min(W,L));p(S)},E=()=>{l.current&&(l.current=!1,document.body.style.cursor="",document.body.style.userSelect="")};return window.addEventListener("mousemove",f),window.addEventListener("mouseup",I),window.addEventListener("touchmove",P,{passive:!1}),window.addEventListener("touchend",E),window.addEventListener("touchcancel",E),()=>{window.removeEventListener("mousemove",f),window.removeEventListener("mouseup",I),window.removeEventListener("touchmove",P),window.removeEventListener("touchend",E),window.removeEventListener("touchcancel",E),l.current&&(l.current=!1,document.body.style.cursor="",document.body.style.userSelect="")}},[o,r,s]);const x=f=>{f.preventDefault(),f.stopPropagation(),l.current=!0,m.current=d,"touches"in f?g.current=f.touches[0].clientX:g.current=f.clientX,document.body.style.cursor="col-resize",document.body.style.userSelect="none"};return n.jsxs(Al,{ref:b,$side:s,style:{width:`${d}px`,...a},"data-testid":c,children:[e,n.jsx(Dl,{$side:s,onMouseDown:x,onTouchStart:x,"data-testid":c&&`${c}-resize-handle`})]})},Al=h.div`
  position: relative;
  flex-shrink: 0;
  flex-grow: 0;
  height: 100%;
  overflow: visible;
  border-right: ${e=>e.$side==="left"?`1px solid ${i.colors.border}`:"none"};
  border-left: ${e=>e.$side==="right"?`1px solid ${i.colors.border}`:"none"};

  @media (max-width: 639px) {
    width: 100% !important;
    border-right: none;
    border-left: none;
  }
`,Dl=h.div`
  position: absolute;
  top: 0;
  ${e=>e.$side==="left"?"right: -4px;":"left: -4px;"}
  width: 8px;
  height: 100%;
  cursor: col-resize;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: auto;
  transition:
    height 0.2s cubic-bezier(0.2, 1.7, 0.3, 1) var(--transition-delay),
    background-color 0.2s ease var(--transition-delay);
  --active-color: ${i.colors.accent};
  --transition-delay: 0s;

  &:hover {
    --transition-delay: 0.05s;
  }

  &:hover::before,
  &:hover::after {
    background-color: var(--active-color);
  }

  &:hover::after {
    height: 64px;
  }

  &::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 3px;
    height: 48px;
    background-color: color-mix(
      in srgb,
      ${i.colors.resizeHandleTint} 10%,
      transparent
    );
    transition:
      height 0.2s cubic-bezier(0.2, 1.7, 0.3, 1) var(--transition-delay),
      background-color 0.2s ease var(--transition-delay);
    pointer-events: none;
    box-shadow:
      0 -8px 0 0 ${i.colors.backgroundLight},
      0 8px 0 0 ${i.colors.backgroundLight};
    opacity: 1;
    border-radius: 99px;
  }

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 50%;
    width: 1px;
    height: 100%;
    background-color: transparent;
    transform: translateX(-50%);
    transition: background-color 0.2s ease var(--transition-delay);
    pointer-events: none;
  }

  @media (max-width: 639px) {
    display: none;
  }
`,Vn=(e,t)=>{if(t===null)return null;if(e==="")return t;if(typeof t!="object")return;const o=e.split("."),r=o[0],s=o.slice(1).join(".");return Object.prototype.hasOwnProperty.call(t,r)?Vn(s,t[r]):void 0},zl=new Map([["raw","raw"],["canonical","canonical"],["demo.svg","demo"],["points","points"],["units","units"]]),Nl=[["outlines.","outline"],["cases.","case"],["pcbs.","pcb"]],Ol=e=>{var t;return zl.get(e)??((t=Nl.find(([o])=>e.startsWith(o)))==null?void 0:t[1])??"other"},Ml=(e,t,o,r="")=>{let s=t,a=o,c=null;(e||["kicad_pcb","dsn","ses"].includes(a))&&(c=Vn(s,e??{}),c===void 0&&s!=="demo.svg"&&(s="demo.svg",a="svg",c=Vn(s,e)));let d="";switch(a){case"svg":case"kicad_pcb":case"dsn":case"ses":d=typeof c=="string"?c:"";break;case"stl":d=typeof c=="string"||c instanceof ArrayBuffer||ArrayBuffer.isView(c)?c:"";break;case"jscad":d=typeof(c==null?void 0:c.jscad)=="string"?c.jscad:"";break;case"yaml":d=ke.dump(c);break;case"txt":d=r;break;default:d=""}return{key:s,extension:a,content:d}};function ki(){if(typeof navigator<"u"){if("userAgentData"in navigator&&navigator.userAgentData){const e=navigator.userAgentData;if(e.platform&&/mac/i.test(e.platform))return!0}if(/Mac|iPhone|iPad|iPod/i.test(navigator.userAgent))return!0}return!1}const Wl=h.input.attrs(e=>({type:"text",$size:e.$size||"0.5em"}))`
  font-size: ${i.fontSizes.base};
  background-color: ${i.colors.backgroundLighter};
  border: 1px solid ${i.colors.border};
  border-radius: 6px;
  padding: 0.75rem 1rem;
  color: ${i.colors.text};
  font-family: ${i.fonts.body};
  outline: none;
  transition: border-color 0.15s ease-in-out;
  /* here we use the dynamically computed prop */
  margin: ${e=>e.$size};

  &:focus {
    border-color: ${i.colors.accent};
  }

  &::selection {
    background-color: ${i.colors.accent};
    color: ${i.colors.white};
  }
`,Fl=h.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`,Ul=h.label`
  display: flex;
  flex-direction: column;
  flex: 1;
  cursor: ${e=>e.$disabled?"not-allowed":"pointer"};
  user-select: none;
  text-align: left;
`,Tl=h.span`
  color: ${i.colors.text};
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
`,Bl=h.span`
  color: ${i.colors.textDarker};
  font-size: ${i.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,Gl=h.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,Vl=h.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: ${e=>e.$disabled?"not-allowed":"pointer"};
  opacity: ${e=>e.$disabled?.5:1};
`,Kl=h.input`
  opacity: 0;
  width: 0;
  height: 0;
`,Hl=h.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?i.colors.accent:i.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,Jl=h.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?"18px":"2px"};
  width: 16px;
  height: 16px;
  background-color: ${i.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,Qe=({optionId:e,label:t,description:o,setSelected:r,checked:s,disabled:a=!1,"aria-label":c})=>n.jsxs(Fl,{children:[n.jsxs(Ul,{htmlFor:e,$disabled:a,children:[n.jsx(Tl,{children:t}),o&&n.jsx(Bl,{children:o})]}),n.jsx(Gl,{children:n.jsxs(Vl,{$disabled:a,htmlFor:e,children:[n.jsx(Kl,{type:"checkbox",id:e,checked:s,disabled:a,onChange:d=>r(d.target.checked),"data-testid":`option-${e}`,"aria-label":c}),n.jsx(Hl,{$checked:s}),n.jsx(Jl,{$checked:s})]})})]}),it=h.button`
  background-color: transparent;
  transition:
    color 0.15s ease-in-out,
    background-color 0.15s ease-in-out,
    border-color 0.15s ease-in-out,
    box-shadow 0.15s ease-in-out;
  border: 1px solid ${i.colors.border};
  border-radius: 6px;
  color: ${i.colors.white};
  display: flex;
  align-items: center;
  padding: 8px 12px;
  text-decoration: none;
  cursor: pointer;
  font-size: ${i.fontSizes.bodySmall};
  line-height: 16px;
  gap: 6px;
  height: 34px;
  font-family: ${i.fonts.body};

  .material-symbols-outlined {
    font-size: ${i.fontSizes.iconMedium} !important;
  }

  &:hover,
  &.active {
    background-color: ${i.colors.buttonHover};
  }
`,yt=h.h4`
  font-size: ${i.fontSizes.sm};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.textDarker};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 1.5rem 0.5rem 0.5rem 0.5rem;

  &:first-of-type {
    margin-top: 0.5rem;
  }
`,at=h.div`
  background-color: ${i.colors.backgroundLight};
  border: 1px solid ${i.colors.border};
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  margin-bottom: 1rem;
  width: 100%;

  & > div {
    border-bottom: 1px solid ${i.colors.border};
    &:last-child {
      border-bottom: none;
    }
  }
`,ql=h.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`,Yl=h.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  user-select: none;
  text-align: left;
`,Xl=h.span`
  color: ${i.colors.text};
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
`,Kn=h.span`
  color: ${i.colors.textDarker};
  font-size: ${i.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,Zl=h(Kn)`
  color: ${i.colors.warningDark};
`,Ql=h.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,ed=({isAvailable:e,isInstalled:t,isInstalling:o,onInstall:r})=>{let s,a;return t?(s=n.jsx(Kn,{children:"The application is installed and available offline."}),a=n.jsx(we,{size:"sm",disabled:!0,"data-testid":"pwa-installed-button",children:"Installed"})):e?(s=n.jsx(Kn,{children:"Install the app locally to access it offline without network connectivity."}),o?a=n.jsx(we,{size:"sm",disabled:!0,"data-testid":"pwa-installing-button",children:"Installing..."}):a=n.jsx(we,{size:"sm",onClick:r,"data-testid":"pwa-install-button",children:"Install App"})):(s=n.jsx(Zl,{children:"PWA installation is not supported by your browser or environment."}),a=n.jsx(we,{size:"sm",disabled:!0,"data-testid":"pwa-unavailable-button",children:"Unavailable"})),n.jsxs(ql,{children:[n.jsxs(Yl,{children:[n.jsx(Xl,{children:"Offline App"}),s]}),n.jsx(Ql,{children:a})]})},td=(e,t,o,r)=>{const s={config:e,...t&&t.length>0?{injections:t}:{},guiVersion:on.version,ergogenVersion:no("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935")},a=JSON.stringify(s);return Ls.compressToEncodedURIComponent(a)},nd=()=>new URLSearchParams(window.location.search).get("debug")!==null,od=e=>{var o;const t=nd();try{const r=Ls.decompressFromEncodedURIComponent(e);if(!r)return console.error("[Share] DECODE_ERROR: Failed to decompress encoded string"),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. The encoded data could not be decompressed."};let s;try{s=JSON.parse(r)}catch(c){return console.error("[Share] DECODE_ERROR: Failed to parse decompressed JSON",{parseError:c,decompressedLength:r.length,decompressedPreview:r.substring(0,100)}),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. The decompressed data is not valid JSON."}}if(!s||typeof s!="object"||!("config"in s)||typeof s.config!="string")return console.error("[Share] VALIDATION_ERROR: Invalid object structure",{parsed:s,hasConfig:s&&typeof s=="object"&&"config"in s,configType:s&&typeof s=="object"&&"config"in s?typeof s.config:"N/A"}),{success:!1,error:"VALIDATION_ERROR",message:"The shared configuration link does not contain a valid configuration. The decoded data is missing required fields or has an invalid structure."};const a=s;return(!a.guiVersion||typeof a.guiVersion!="string")&&(a.guiVersion="0.9.0"),(!a.ergogenVersion||typeof a.ergogenVersion!="string")&&(a.ergogenVersion="github:ergogen/ergogen#v4.2.1"),"injections"in a&&a.injections!==void 0&&(!Array.isArray(a.injections)||!a.injections.every(c=>Array.isArray(c)&&c.length===3&&typeof c[0]=="string"&&typeof c[1]=="string"&&typeof c[2]=="string"))?(console.error("[Share] VALIDATION_ERROR: Invalid injections structure",{injections:a.injections,isArray:Array.isArray(a.injections)}),{success:!1,error:"VALIDATION_ERROR",message:"The shared configuration link contains invalid injections data. Injections must be an array of [type, name, content] tuples."}):(t&&console.log("[Share] DEBUG: Decoded configuration object",{configLength:a.config.length,hasInjections:a.injections!==void 0,injectionsCount:((o=a.injections)==null?void 0:o.length)??0,fullObject:a}),{success:!0,config:a})}catch(r){return console.error("[Share] DECODE_ERROR: Unexpected error during decoding",{error:r,errorMessage:r instanceof Error?r.message:String(r),errorStack:r instanceof Error?r.stack:void 0}),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. An unexpected error occurred while decoding."}}},rd=e=>{const{config:t,injections:o,canonical:r}=e;let s=o;if(r&&o&&o.length>0){const p=_i(r);s=sd(o,p)}const a=s&&s.length>0?s:void 0,c=td(t,a);return`${window.location.origin+window.location.pathname}#${c}`},vi=()=>{const e=window.location.hash;if(!e||e.length<=1)return null;const t=e.substring(1);return od(t)},_i=e=>{const t=new Set,o=new Set,r=new Set;if(!e||typeof e!="object")return{footprints:t,templates:o,outlines:r};const s=e;if(s.pcbs&&typeof s.pcbs=="object"){for(const a of Object.values(s.pcbs))if(!(!a||typeof a!="object")&&(typeof a.template=="string"&&o.add(a.template),a.footprints&&typeof a.footprints=="object"))for(const c of Object.values(a.footprints))c&&typeof c.what=="string"&&t.add(c.what)}if(s.outlines&&typeof s.outlines=="object")for(const a of Object.values(s.outlines)){if(!a||typeof a!="object")continue;const c=Array.isArray(a)?a:Object.values(a);for(const d of c){const p=d;p&&typeof p.what=="string"&&r.add(p.what)}}return{footprints:t,templates:o,outlines:r}},sd=(e,t)=>!e||e.length===0?[]:e.filter(o=>{const[r,s]=o;return r==="footprint"?t.footprints.has(s):r==="template"?t.templates.has(s):r==="outline"?t.outlines.has(s):!0}),Br=async(e,t,o,r)=>{try{await navigator.clipboard.writeText(e),t(!0),r==null||r(),o.current&&clearTimeout(o.current),o.current=setTimeout(()=>{t(!1)},2500)}catch(s){console.error("Failed to copy shareable URI to clipboard:",s);try{const a=document.createElement("textarea");a.value=e,a.style.position="fixed",a.style.opacity="0",document.body.appendChild(a),a.select();const c=document.execCommand("copy");if(document.body.removeChild(a),!c){console.error("Fallback copy method was rejected by the browser.");return}t(!0),r==null||r(),o.current&&clearTimeout(o.current),o.current=setTimeout(()=>{t(!1)},2500)}catch(a){console.error("Fallback copy method also failed:",a)}}},ji=({config:e,injections:t,onClose:o,"data-testid":r})=>{const s=As.useMemo(()=>t||[],[t]),[a,c]=u.useState(1),[d,p]=u.useState(!0),[l,g]=u.useState(!1),[m,b]=u.useState(null),[y,x]=u.useState(""),[f,I]=u.useState([]),[P,E]=u.useState(!1),[R,C]=u.useState(!1),O=u.useRef(null),W=u.useRef(null);u.useEffect(()=>{if(!d||P||s.length===0||a!==1)return;let v=!0;g(!0),b(null);const A=eo();if(!A){b("Could not initialize background worker."),g(!1);return}return A.onmessage=U=>{var F;if(!v)return;const z=U.data;if(z.type==="success"){const K=(F=z.results)==null?void 0:F.canonical,{footprints:Y,templates:se,outlines:V}=_i(K),T=s.map(([N,Z,J])=>{let X;return N==="footprint"?X=Y.has(Z):N==="template"?X=se.has(Z):N==="outline"?X=V.has(Z):X=!0,{type:N,name:Z,content:J,checked:X,isEligible:X}}).filter(N=>N.isEligible).map(({type:N,name:Z,content:J,checked:X})=>({type:N,name:Z,content:J,checked:X}));I(T),E(!0)}else z.type==="error"&&b(z.error||"Failed to analyze configuration.");g(!1),A.terminate()},A.onerror=()=>{v&&(b("Worker encountered an error during analysis."),g(!1),A.terminate())},A.postMessage({type:"generate",inputConfig:e,injectionInput:s,requestId:`share-analysis-${Date.now()}`,options:{debug:!0}}),()=>{v=!1,A.terminate()}},[d,P,s,e,a]);const L=u.useRef(0);L.current=d?f.filter(v=>v.checked).length:0;const S=u.useCallback(v=>{G("share_link_copied",{has_injections:L.current>0,injections_count:L.current,source:v})},[]);u.useEffect(()=>{a===2&&y&&Br(y,C,W,()=>{S("auto")})},[y,a,S]),u.useEffect(()=>{const v=A=>{A.key==="Escape"&&o()};return window.addEventListener("keydown",v),()=>{window.removeEventListener("keydown",v)}},[o]),u.useEffect(()=>{a===2&&O.current&&(O.current.focus(),O.current.select())},[a]),u.useEffect(()=>{const v=W;return()=>{v.current&&clearTimeout(v.current)}},[]);const M=v=>{I(A=>A.map((U,z)=>z===v?{...U,checked:!U.checked}:U))},D=()=>{const v=d?f.filter(z=>z.checked):[],A=v.length>0?v.map(z=>[z.type,z.name,z.content]):void 0,U=rd({config:e,injections:A});x(U),c(2)},k=()=>{Br(y,C,W,()=>{S("button")})};return n.jsx(id,{"data-testid":r,onClick:v=>{v.target===v.currentTarget&&o()},children:n.jsxs(ad,{"data-testid":r&&`${r}-box`,onClick:v=>v.stopPropagation(),children:[n.jsx(cd,{onClick:o,"data-testid":r&&`${r}-close`,"aria-label":"Close dialog",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})}),a===1?n.jsxs(n.Fragment,{children:[n.jsx(Gr,{children:"Share Configuration"}),n.jsx(Vr,{children:"Configure what content should be included when sharing your keyboard design."}),n.jsx(ld,{children:n.jsxs(dd,{htmlFor:"include-libraries-toggle",children:[n.jsx(ud,{id:"include-libraries-toggle",type:"checkbox",checked:d,onChange:v=>{const A=v.target.checked;p(A),A||(g(!1),b(null))},"aria-label":"Include custom libraries"}),n.jsx(pd,{$checked:d}),n.jsx("span",{children:"Include custom libraries"})]})}),d&&n.jsxs(n.Fragment,{children:[l&&n.jsxs(fd,{children:[n.jsx(hd,{}),n.jsx("span",{children:"Analyzing configuration..."})]}),m&&n.jsx(md,{children:m}),!l&&!m&&s.length===0&&n.jsx(Kr,{children:"No custom libraries loaded."}),!l&&!m&&s.length>0&&f.length===0&&n.jsx(Kr,{children:"No custom footprints or libraries are used in this configuration."}),!l&&!m&&f.length>0&&n.jsx(gd,{children:f.map((v,A)=>n.jsxs(bd,{children:[n.jsx(wd,{id:`injection-${v.name}`,type:"checkbox",checked:v.checked,onChange:()=>M(A),"aria-label":v.name}),n.jsx(xd,{$type:v.type,children:v.type}),n.jsx(yd,{htmlFor:`injection-${v.name}`,children:v.name})]},`${v.type}-${v.name}`))})]}),n.jsx(Hr,{children:n.jsx(kd,{onClick:D,disabled:l,children:"Share"})})]}):n.jsxs(n.Fragment,{children:[n.jsx(Gr,{children:"Shareable Configuration Link"}),n.jsx(Vr,{children:"Share this link with others to let them view and use your keyboard configuration, including all of your custom footprints."}),n.jsxs(vd,{children:[n.jsx(_d,{ref:O,type:"text",value:y,readOnly:!0,"data-testid":r&&`${r}-input`,"aria-label":"Share link"}),n.jsx(Hr,{children:n.jsxs(jd,{onClick:k,"data-testid":r&&`${r}-copy`,"aria-label":R?"Link copied":"Copy link",children:[n.jsx("span",{className:"material-symbols-outlined",children:R?"check":"content_copy"}),R?"Link copied":"Copy link"]})})]})]})]})})},id=h.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`,ad=h.div`
  background-color: ${i.colors.backgroundLight};
  border: 1px solid ${i.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 600px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  position: relative;
`,cd=h.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: none;
  border: none;
  color: ${i.colors.textDark};
  cursor: pointer;
  padding: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  transition:
    background-color 0.15s ease-in-out,
    color 0.15s ease-in-out;

  .material-symbols-outlined {
    font-size: ${i.fontSizes.iconLarge};
  }

  &:hover {
    background-color: ${i.colors.buttonHover};
    color: ${i.colors.text};
  }
`,Gr=h.h2`
  margin: 0 0 1rem 0;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.text};
  padding-right: 3rem;
`,Vr=h.p`
  margin: 0 0 1.5rem 0;
  font-size: ${i.fontSizes.base};
  color: ${i.colors.textDark};
  line-height: 1.5;
`,ld=h.div`
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
`,dd=h.label`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  user-select: none;
  font-family: ${i.fonts.body};
  font-size: ${i.fontSizes.base};
  color: ${i.colors.text};
`,ud=h.input`
  opacity: 0;
  width: 0;
  height: 0;
  position: absolute;
`,pd=h.span`
  position: relative;
  display: inline-block;
  width: 44px;
  height: 22px;
  background-color: ${e=>e.$checked?i.colors.accent:i.colors.backgroundLighter};
  border: 1px solid ${i.colors.border};
  border-radius: 22px;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease;

  &::before {
    content: '';
    position: absolute;
    height: 16px;
    width: 16px;
    left: 2px;
    bottom: 2px;
    background-color: ${i.colors.white};
    border-radius: 50%;
    transition: transform 0.2s ease;
    transform: ${e=>e.$checked?"translateX(22px)":"translateX(0)"};
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
  }
`,fd=h.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 1.5rem 0;
  color: ${i.colors.textDark};
`,hd=h.div`
  width: 20px;
  height: 20px;
  border: 2px solid ${i.colors.border};
  border-top: 2px solid ${i.colors.accent};
  border-radius: 50%;
  animation: spin 0.8s linear infinite;

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
`,md=h.p`
  color: ${i.colors.error};
  font-size: ${i.fontSizes.sm};
  margin: 1rem 0;
  padding: 0.75rem;
  background-color: ${i.colors.errorDark}22;
  border: 1px solid ${i.colors.error};
  border-radius: 6px;
`,Kr=h.p`
  color: ${i.colors.textDarker};
  font-size: ${i.fontSizes.sm};
  margin: 1rem 0;
  font-style: italic;
`,gd=h.div`
  max-height: 200px;
  overflow-y: auto;
  border: 1px solid ${i.colors.border};
  border-radius: 6px;
  background-color: ${i.colors.backgroundLighter};
  margin: 1rem 0 1.5rem 0;
  padding: 0.5rem;
`,bd=h.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem;
  border-radius: 4px;
  transition: background-color 0.15s ease;

  &:hover {
    background-color: ${i.colors.backgroundLight};
  }
`,wd=h.input`
  cursor: pointer;
  width: 16px;
  height: 16px;
  accent-color: ${i.colors.accent};
`,yd=h.label`
  cursor: pointer;
  flex: 1;
  color: ${i.colors.text};
  font-size: ${i.fontSizes.sm};
  user-select: none;
`,xd=h.span`
  font-size: ${i.fontSizes.xs};
  font-weight: ${i.fontWeights.bold};
  padding: 2px 6px;
  border-radius: 4px;
  text-transform: uppercase;
  color: ${i.colors.white};
  background-color: ${e=>{switch(e.$type){case"footprint":return i.colors.badgeFootprint;case"outline":return i.colors.badgeOutline;case"template":return i.colors.badgeTemplate;default:return i.colors.border}}};
`,kd=h.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  background-color: ${i.colors.accent};
  border: none;
  border-radius: 6px;
  padding: 0.75rem 1.5rem;
  color: ${i.colors.white};
  font-family: ${i.fonts.body};
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
  cursor: pointer;
  transition:
    background-color 0.15s ease-in-out,
    transform 0.15s ease-in-out;
  margin-top: 1rem;

  &:hover {
    background-color: ${i.colors.accentDark};
  }

  &:active {
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,vd=h.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: stretch;
`,Hr=h.div`
  display: flex;
  justify-content: center;
  width: 100%;

  @media (min-width: 500px) {
    width: auto;
  }
`,_d=h.input`
  flex: 1;
  background-color: ${i.colors.backgroundLighter};
  border: 1px solid ${i.colors.border};
  border-radius: 6px;
  padding: 0.75rem 1rem;
  color: ${i.colors.text};
  font-family: ${i.fonts.body};
  font-size: ${i.fontSizes.base};
  outline: none;
  transition: border-color 0.15s ease-in-out;

  &:focus {
    border-color: ${i.colors.accent};
  }

  &::selection {
    background-color: ${i.colors.accent};
    color: ${i.colors.white};
  }
`,jd=h.button`
  white-space: nowrap;
  flex-shrink: 0;
  width: 125px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  background-color: ${i.colors.accent};
  border: none;
  border-radius: 6px;
  padding: 0.75rem 1rem;
  color: ${i.colors.white};
  font-family: ${i.fonts.body};
  font-size: ${i.fontSizes.base};
  cursor: pointer;
  transition:
    background-color 0.15s ease-in-out,
    transform 0.15s ease-in-out;

  .material-symbols-outlined {
    font-size: ${i.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${i.colors.accentDark};
  }

  &:active {
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,io=[{key:"trackWidthMm",label:"Track width"},{key:"clearanceMm",label:"Clearance"},{key:"viaDiameterMm",label:"Via diameter"},{key:"viaDrillMm",label:"Via drill"},{key:"edgeClearanceMm",label:"Edge clearance"},{key:"holeClearanceMm",label:"Hole clearance"},{key:"minNeckWidthMm",label:"Min neck width"},{key:"minTrackWidthMm",label:"Min track width"},{key:"minClearanceMm",label:"Min clearance"},{key:"minViaDiameterMm",label:"Min via diameter"},{key:"minViaDrillMm",label:"Min via drill"}],ao=[{key:"maxPasses",label:"Max passes",min:1,max:2e3},{key:"timeLimitSeconds",label:"Time limit (s)",min:10,max:1800},{key:"seed",label:"Seed",min:0,max:2147483647}],$d=e=>{const t=e.toFixed(2);return Number(t)===e?t:String(e)},Jr=e=>({...Object.fromEntries(io.map(({key:t})=>[t,$d(e[t])])),...Object.fromEntries(ao.map(({key:t})=>[t,String(e[t])])),extraRulesJson:e.extraRulesJson}),qr=e=>e.trim()===""?Number.NaN:Number(e),xt=e=>Math.round(e*1e3),Yr=e=>{const t={},o={};for(const{key:g,label:m}of io){const b=qr(e[g]);Number.isFinite(b)&&xt(b)>=1?o[g]=b:t[g]=`${m} must be a number of at least 0.001 mm.`}for(const{key:g,label:m,min:b,max:y}of ao){const x=qr(e[g]);Number.isInteger(x)&&x>=b&&x<=y?o[g]=x:t[g]=`${m} must be a whole number from ${b} to ${y}.`}const{viaDrillMm:r,viaDiameterMm:s,minViaDrillMm:a,minViaDiameterMm:c}=o;r!==void 0&&s!==void 0&&xt(r)>=xt(s)&&(t.viaDrillMm="The via drill must be smaller than the via diameter."),a!==void 0&&c!==void 0&&xt(a)>=xt(c)&&(t.minViaDrillMm="The min via drill must be smaller than the min via diameter.");const{minNeckWidthMm:d,trackWidthMm:p}=o;d!==void 0&&p!==void 0&&d>p&&(t.minNeckWidthMm="The min neck width must not be wider than the track width.");const l=_c(e.extraRulesJson).error;return l!==void 0&&(t.extraRulesJson=l),Object.keys(t).length>0?{errors:t}:{settings:{...o,extraRulesJson:e.extraRulesJson},errors:t}},Cd=h.p`
  margin: 0;
  padding: 0.75rem 1rem 0;
  color: ${i.colors.textDarker};
  font-size: ${i.fontSizes.sm};
  line-height: 1.4;
`,Xr=h.h5`
  margin: 0;
  padding: 0.75rem 1rem 0;
  color: ${i.colors.text};
  font-size: ${i.fontSizes.sm};
  font-weight: ${i.fontWeights.semiBold};
`,Zr=h.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
  gap: 0.75rem;
  padding: 0.5rem 1rem 0;
`,Hn=h.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
`,Qr=h.label`
  color: ${i.colors.textDark};
  font-size: ${i.fontSizes.sm};
`,$i=`
  box-sizing: border-box;
  width: 100%;
  padding: 0.35rem 0.5rem;
  border-radius: 4px;
  border: 1px solid ${i.colors.border};
  background-color: ${i.colors.background};
  color: ${i.colors.text};
  font-size: ${i.fontSizes.bodySmall};

  &[aria-invalid='true'] {
    border-color: ${i.colors.error};
  }
`,Sd=h.input`
  ${$i}
`,Ed=h.textarea`
  ${$i}
  min-height: 6rem;
  font-family: ${i.fonts.code};
  resize: vertical;
`,es=h.span`
  color: ${i.colors.error};
  font-size: ${i.fontSizes.sm};
`,Rd=h.details`
  padding: 0.75rem 1rem 0;
  color: ${i.colors.textDark};
  font-size: ${i.fontSizes.sm};

  summary {
    cursor: pointer;
    color: ${i.colors.text};
    font-weight: ${i.fontWeights.semiBold};
  }

  ${Hn} {
    margin-top: 0.5rem;
  }
`,Pd=h.div`
  display: flex;
  justify-content: flex-end;
  padding: 0.75rem 1rem;
`,Id=h.button`
  background-color: ${i.colors.backgroundLighter};
  border: 1px solid ${i.colors.border};
  border-radius: 6px;
  color: ${i.colors.text};
  cursor: pointer;
  font-size: ${i.fontSizes.sm};
  padding: ${i.buttonSizes.small.padding};

  &:hover {
    background-color: ${i.colors.buttonHover};
  }
`,Ld=({settings:e,onChange:t,onReset:o})=>{const[r,s]=u.useState(()=>Jr(e)),a=u.useId(),{errors:c}=Yr(r),d=(m,b)=>{const y={...r,[m]:b};s(y);const x=Yr(y);x.settings&&t(x.settings)},p=()=>{s(Jr(Te)),o()},l=(m,b,y)=>{const x=`${a}-${m}`,f=`${x}-error`;return n.jsxs(Hn,{children:[n.jsx(Qr,{htmlFor:x,children:b}),n.jsx(Sd,{id:x,type:"number",inputMode:"decimal",min:y.min,max:y.max,step:y.step,value:r[m],"aria-invalid":c[m]!==void 0,"aria-describedby":c[m]?f:void 0,onChange:I=>d(m,I.target.value)}),c[m]&&n.jsx(es,{id:f,children:c[m]})]},m)},g=`${a}-extraRulesJson`;return n.jsxs(at,{children:[n.jsx(Cd,{children:"The rules of the routed tracks and vias. The defaults are the two-layer capabilities of JLCPCB."}),n.jsx(Xr,{children:"Rules (mm)"}),n.jsx(Zr,{children:io.map(({key:m,label:b})=>l(m,b,{min:.001,step:.01}))}),n.jsx(Xr,{children:"Router"}),n.jsx(Zr,{children:ao.map(({key:m,label:b,min:y,max:x})=>l(m,b,{min:y,max:x,step:1}))}),n.jsxs(Rd,{children:[n.jsx("summary",{children:"Advanced rules (JSON)"}),n.jsxs(Hn,{children:[n.jsx(Qr,{htmlFor:g,children:"Autorouter rule options laid over the rules above"}),n.jsx(Ed,{id:g,value:r.extraRulesJson,placeholder:'{"allowStackedVias": false}',spellCheck:!1,"aria-invalid":c.extraRulesJson!==void 0,"aria-describedby":c.extraRulesJson?`${g}-error`:void 0,onChange:m=>d("extraRulesJson",m.target.value)}),c.extraRulesJson&&n.jsx(es,{id:`${g}-error`,children:c.extraRulesJson})]})]}),n.jsx(Pd,{children:n.jsx(Id,{type:"button",onClick:p,children:"Reset to JLCPCB Defaults"})})]})},Ad=e=>e.replace(/[/\\?%*:|"<>]/g,"_")||"Untitled",ts=(e,t)=>{const o=Ad(t);let r=o,s=1;for(;e.has(r);)r=`${o}_${s}`,s++;return e.add(r),r},Jn=(e,t)=>{const o=new Map;for(const r of t){const[s,a,c]=r;let d="footprints";s==="outline"?d="outlines":s==="template"&&(d="templates");const p=e.folder(d);if(p){const l=a.split("/"),g=l.pop();let m=p,b=d;for(const y of l){const x=`${b}/${y}`;let f=o.get(x);f||(f=m.folder(y)||m,o.set(x,f)),m=f,b=x}g&&m.file(`${g}${so(s,c)}`,c)}}},Ci=(e,t,o,r,s)=>{var a;if((a=o.demo)!=null&&a.svg&&e.file("demo.svg",o.demo.svg),o.outlines){let c=null;for(const[d,p]of Object.entries(o.outlines))(r||!d.startsWith("_"))&&(p.dxf||p.svg)&&(c||(c=e.folder("outlines")),c&&(p.dxf&&c.file(`${d}.dxf`,p.dxf),p.svg&&c.file(`${d}.svg`,p.svg)))}if(o.pcbs&&Object.keys(o.pcbs).length>0){const c=e.folder("pcbs");if(c){for(const[d,p]of Object.entries(o.pcbs)){const l=d.endsWith(".kicad_pcb")?d:`${d}.kicad_pcb`;c.file(l,p)}if(r){for(const[d,p]of Object.entries(o.pcbDsns??{}))c.file(`${d}.dsn`,p);for(const[d,p]of Object.entries(o.pcbSess??{}))c.file(`${d}.ses`,p)}}}if(o.cases){let c=null;for(const[d,p]of Object.entries(o.cases)){const l=!!p.jscad,g=s&&!!p.stl;(l||g)&&(c||(c=e.folder("cases")),c&&(p.jscad&&c.file(`${d}.jscad`,p.jscad),g&&p.stl&&c.file(`${d}.stl`,p.stl)))}}if(r){const c=e.folder("debug");if(c){c.file("raw.txt",t);for(const[d,p]of Object.entries(o))["canonical","points","units"].includes(d)&&c.file(`${d}.yaml`,JSON.stringify(p,null,2))}}},qn=async(e,t)=>{const o=await e.generateAsync({type:"blob",compression:"DEFLATE",compressionOptions:{level:9}}),r=new Date().toISOString().replace(/[:.]/g,"-").split("T")[0];Yi.saveAs(o,`${t}-${r}.zip`)},Si=async(e,t,o,r,s)=>{const a=new Qn;a.file("config.yaml",t);const c=a.folder("outputs");c&&Ci(c,t,e,r,s),o&&o.length>0&&Jn(a,o),await qn(a,"ergogen")},Dd=h.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${i.colors.accentSecondary};
  border-radius: 6px;
  padding: 0 0.5em;
  margin-left: 1em;
  font-family: ${i.fonts.body};
  font-size: ${i.fontSizes.bodySmall};
  height: 1.7em;
  min-width: 2.2em;
  color: ${i.colors.white};
  box-sizing: border-box;
  user-select: none;
`;function zd(){return n.jsx(n.Fragment,{children:n.jsxs("span",{children:[ki()?"⌘":"Ctrl"," ⏎"]})})}const Nd=h.div`
  width: 100%;
  height: 3em;
  display: none;
  align-items: center;
  border-bottom: 1px solid ${i.colors.border};
  flex-direction: row;
  gap: 10px;
  padding: 0 1rem;
  flex-shrink: 0;

  @media (max-width: 639px) {
    display: flex;
    padding: 0 0.5rem;
  }
`,Od=h.div`
  flex-grow: 1;
`,ns=h(it)`
  display: none;

  @media (max-width: 475px) {
    display: flex;
  }
`,Md=h.button`
  background-color: ${i.colors.accentSecondary};
  transition: background-color 0.15s ease-in-out;
  border: none;
  border-radius: 6px;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  cursor: pointer;
  height: 34px;
  font-family: ${i.fonts.body};
  padding: 8px 12px !important;

  .material-symbols-outlined {
    font-size: ${i.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${i.colors.accentDark};
  }
`,os=h.div`
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  width: 100%;
  flex-grow: 1;
`,Wd=h.div`
  display: flex;
  gap: 10px;
  align-items: stretch;
  padding: 10px;

  @media (max-width: 639px) {
    display: none;
  }
`,Fd=h.div`
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  height: 100%;
  overflow: hidden;
  padding: 0;
`,rs=h(Ll)`
  height: 100%;
`,Ud=h.div`
  height: 100%;
  overflow-y: auto;
`,Td=h(Ac)`
  position: relative;
  flex-grow: 1;
  min-height: 0;
`,Bd=h.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
`,Gd=h.div`
  height: 100%;
  overflow-y: auto;
  padding: 0.5rem;

  @media (min-width: 640px) {
    padding: 1rem;
  }
`,Vd=h.p`
  margin: 0;
  padding: 0 1rem 0.75rem;
  color: ${i.colors.textDarker};
  font-size: ${i.fontSizes.sm};
  line-height: 1.4;
`,Kd=h.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (min-width: 640px) {
    display: none;
  }
`,Hd=h.button`
  background: none;
  border: none;
  color: ${i.colors.textDark};
  cursor: pointer;
  padding: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  transition:
    background-color 0.15s ease-in-out,
    color 0.15s ease-in-out;

  .material-symbols-outlined {
    font-size: ${i.fontSizes.iconLarge};
  }

  &:hover {
    background-color: ${i.colors.buttonHover};
    color: ${i.colors.text};
  }

  @media (min-width: 640px) {
    display: none;
  }
`,ss=h.div`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100%;
  display: flex;
  flex-direction: row;

  @media (max-width: 639px) {
    width: ${e=>e.$fullWidth?"100%":"auto"};
  }
`,is=h.div`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100%;
`,Jd=h.div`
  display: flex;
  height: 100%;
  min-height: 0;
  width: 100%;
`,qd=({pwaState:e})=>{const t=()=>Math.max(200,window.innerWidth*.33),o=()=>Math.max(150,window.innerWidth*.15),r=()=>Math.max(350,window.innerWidth*.15),[s,a]=u.useState({key:"demo.svg",extension:"svg",content:""}),[c,d]=u.useState(!1),p=D=>{a(D),f!=null&&f.showConfig||f==null||f.setShowDownloads(!1)},[l,g]=u.useState({key:-1,type:"",name:"",content:""}),[m,b]=u.useState(!1),[y,x]=u.useState(window.innerWidth<=639),f=De(),I=!0;u.useEffect(()=>{const D=()=>{x(window.innerWidth<=639)};return window.addEventListener("resize",D),()=>window.removeEventListener("resize",D)},[]),Xi(ki()?"meta+enter":"ctrl+enter",D=>{var k,v;(v=(k=D==null?void 0:D.target)==null?void 0:k.closest)!=null&&v.call(k,".monaco-editor")||f&&(G("shortcut_used",{action:"generate"}),f.generateNow(Gn(f),f.injectionInput,{pointsonly:!1,isManual:!0}))},{enableOnFormTags:!0,preventDefault:!0,ignoreEventWhen:D=>{var k,v;return!!((v=(k=D.target)==null?void 0:k.closest)!=null&&v.call(k,".monaco-editor"))}}),u.useEffect(()=>{if(l.key===-1||l.name===""||l.content==="")return;const D=[l.type,l.name,l.content];let k=[];Array.isArray(f==null?void 0:f.injectionInput)&&(k=[...f.injectionInput]);const v=k.length;if(v===0||v===l.key)k.push(D),g({...l,key:v});else{const A=k[l.key];if(!A||A[0]===l.type&&A[1]===l.name&&A[2]===l.content)return;k=k.map((U,z)=>z===l.key?D:U)}f==null||f.setInjectionInput(k)},[f,l]);const P=Gn(f),E=Ml(f==null?void 0:f.results,s.key,s.extension,P),R=u.useRef(null),C=!!(f!=null&&f.results);if(u.useEffect(()=>{if(!C){R.current=null;return}if(!E.key||!E.extension)return;const D=`${E.key}|${E.extension}`;R.current!==D&&(R.current=D,G("preview_loaded",{preview_type:E.extension,preview_kind:Ol(E.key)}))},[E.key,E.extension,C]),!f)return null;const O=D=>{const k={...l,name:D.target.value};g(k)},W=D=>{if(!Array.isArray(f==null?void 0:f.injectionInput))return;G("injection_deleted",{injection_type:Vs(D.type)});const k=[...f.injectionInput].filter((v,A)=>A!==D.key);if(f.setInjectionInput(k),l.key===D.key)g({key:-1,type:"",name:"",content:""});else if(l.key>=D.key){const v={...l,key:l.key-1};g(v)}},L=()=>{var A;const D=((A=f.getRealtimeConfigInput)==null?void 0:A.call(f))??f.configInput;if(D===void 0)return;G("download_button_clicked",{download_type:"yaml",source:"editor"});const k=document.createElement("a"),v=new Blob([D],{type:"text/yaml"});k.href=URL.createObjectURL(v),k.download="config.yaml",document.body.appendChild(k),k.click(),URL.revokeObjectURL(k.href),document.body.removeChild(k)},S=()=>{var D,k;P&&(G("share_button_clicked",{has_injections:!!((D=f.injectionInput)!=null&&D.length),injections_count:((k=f.injectionInput)==null?void 0:k.length)||0,source:"subheader"}),d(!0))},M=()=>{var D,k,v;!f.results||!P||f.isGenerating||f.isJscadConverting||(G("archive_single_downloaded",{has_injections:!!((D=f.injectionInput)!=null&&D.length),injections_count:((k=f.injectionInput)==null?void 0:k.length)||0,stored_configs_count:((v=f.configs)==null?void 0:v.length)||0,source:"subheader"}),Si(f.results,P,f.injectionInput,f.debug,f.stlPreview))};return n.jsxs(n.Fragment,{children:[c&&n.jsx(ji,{config:P,injections:f.injectionInput||[],onClose:()=>d(!1)}),n.jsxs(Fd,{children:[!f.showSettings&&n.jsxs(Nd,{children:[n.jsx(it,{className:f.showConfig?"active":"",onClick:()=>f.setShowConfig(!0),"aria-label":"Show configuration panel","data-testid":"mobile-config-button",children:"Config"}),n.jsx(it,{className:f.showConfig?"":"active",onClick:()=>f.setShowConfig(!1),"aria-label":"Show outputs panel","data-testid":"mobile-outputs-button",children:"Outputs"}),n.jsx(Od,{}),f.showConfig&&n.jsxs(n.Fragment,{children:[n.jsx(Md,{onClick:()=>f.generateNow(P,f.injectionInput,{pointsonly:!1,isManual:!0}),"aria-label":"Generate configuration","data-testid":"mobile-generate-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"refresh"})}),n.jsx(ns,{onClick:S,disabled:!P,"aria-label":"Share configuration","data-testid":"mobile-share-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"share"})}),n.jsx(it,{onClick:L,"aria-label":"Download configuration","data-testid":"mobile-download-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]}),!f.showConfig&&n.jsxs(n.Fragment,{children:[n.jsx(ns,{onClick:M,disabled:f.isGenerating||f.isJscadConverting,"aria-label":"Download archive of all generated files","data-testid":"mobile-download-outputs-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"archive"})}),n.jsx(it,{onClick:()=>f.setShowDownloads(!f.showDownloads),"aria-label":f.showDownloads?"Hide downloads panel":"Show downloads panel","data-testid":"mobile-downloads-toggle-button",children:n.jsx("span",{className:"material-symbols-outlined",children:f.showDownloads?"expand_content":"collapse_content"})})]})]}),n.jsx(Jd,{children:f.showSettings?n.jsxs(n.Fragment,{children:[n.jsx(Ln,{initialWidth:r(),minWidth:150,maxWidth:"70%",side:"left","data-testid":"settings-panel",style:{display:m&&y?"none":void 0},children:n.jsxs(Gd,{children:[n.jsxs(Bd,{children:[n.jsx(yt,{children:"General"}),n.jsxs(at,{children:[n.jsx(Qe,{optionId:"autogen",label:"Auto-generate",description:"Automatically generate new outputs and update previews on changes.",setSelected:f.setAutoGen,checked:f.autoGen,"aria-label":"Enable auto-generate"}),n.jsx(Qe,{optionId:"autogen3d",label:"Auto-generate PCB & 3D",description:"Build 3D models and PCB files during generation (can be slow).",setSelected:f.setAutoGen3D,checked:f.autoGen3D,"aria-label":"Enable auto-generate PCB and 3D (slow)"}),n.jsx(Qe,{optionId:"debug",label:"Debug",description:"Include debug files in the outputs.",setSelected:f.setDebug,checked:f.debug,"aria-label":"Enable debug mode"})]}),n.jsx(yt,{children:"Previews (Experimental)"}),n.jsxs(at,{children:[n.jsx(Qe,{optionId:"kicanvasPreview",label:"KiCad Preview",description:"Render interactive PCB layouts using KiCanvas.",setSelected:f.setKicanvasPreview,checked:f.kicanvasPreview,"aria-label":"Enable KiCad preview (experimental)"}),n.jsx(Qe,{optionId:"stlPreview",label:"STL Preview",description:"Render 3D preview of generated cases.",setSelected:f.setStlPreview,checked:f.stlPreview,"aria-label":"Enable STL preview (experimental)"})]}),n.jsx(yt,{children:"Experimental"}),n.jsxs(at,{children:[n.jsx(Qe,{optionId:"autorouting",label:"Autorouting",description:"Route the tracks of a KiCad 8 PCB in your browser, on demand, with the Autoroute button of the PCB in Outputs.",setSelected:f.setAutorouting,checked:f.autorouting,"aria-label":"Enable autorouting (experimental)"}),f.autorouting&&!f.autoGen3D&&n.jsx(Vd,{children:"With Auto-generate PCB & 3D off, PCBs to route come only from Generate."})]}),f.autorouting&&n.jsx(Ld,{settings:f.autoroutingSettings,onChange:f.setAutoroutingSettings,onReset:f.resetAutoroutingSettings}),n.jsx(yt,{children:"Privacy"}),n.jsx(at,{children:n.jsx(Qe,{optionId:"sendUsageMetrics",label:"Send Usage Metrics",description:I?"Help improve Ergogen Web UI by sharing anonymous usage statistics.":"Unavailable: this copy of Ergogen Web UI was built without an analytics tag ID, so no usage statistics are sent.",setSelected:f.setSendUsageMetrics,checked:I&&f.sendUsageMetrics,disabled:!I,"aria-label":"Send usage metrics"})}),e&&n.jsxs(n.Fragment,{children:[n.jsx(yt,{children:"Offline"}),n.jsx(at,{children:n.jsx(ed,{isAvailable:e.isAvailable,isInstalled:e.isInstalled,isInstalling:e.isInstalling,onInstall:e.onInstall})})]})]}),n.jsx($l,{setInjectionToEdit:g,deleteInjection:W,injectionToEdit:l,onInjectionSelect:()=>b(!0),"data-testid":"injections-container"})]})}),n.jsx(ss,{$fullWidth:m&&y,children:n.jsxs(os,{children:[y&&n.jsxs(Kd,{children:[n.jsxs(qt,{as:"h4",style:{marginTop:0},children:[l.type?l.type.charAt(0).toUpperCase()+l.type.slice(1):"Footprint"," ","name"]}),n.jsx(Hd,{onClick:()=>{b(!1),g({key:-1,type:"",name:"",content:""})},"aria-label":"Close editor","data-testid":"mobile-editor-close",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),!y&&n.jsxs(qt,{as:"h4",children:[l.type?l.type.charAt(0).toUpperCase()+l.type.slice(1):"Footprint"," ","name"]}),n.jsx(Wl,{value:l.name,onChange:O,disabled:l.key===-1,"aria-label":`${l.type?l.type.charAt(0).toUpperCase()+l.type.slice(1):"Footprint"} name`,"data-testid":"footprint-name-input"}),n.jsxs(qt,{as:"h4",children:[l.type?l.type.charAt(0).toUpperCase()+l.type.slice(1):"Footprint"," ","code"]}),n.jsx(Nc,{injection:l,setInjection:g,options:{readOnly:l.key===-1}})]})})]}):n.jsxs(n.Fragment,{children:[f.showConfig&&n.jsx(Ln,{initialWidth:t(),minWidth:250,maxWidth:"60%",side:"left","data-testid":"config-panel",children:n.jsxs(os,{children:[n.jsx(Td,{"data-testid":"config-editor"}),n.jsxs(Wd,{children:[n.jsx(Rt,{onClick:()=>f.generateNow(P,f.injectionInput,{pointsonly:!1,isManual:!0}),"aria-label":"Generate configuration","data-testid":"generate-button",children:n.jsxs("span",{style:{display:"flex",alignItems:"center",width:"100%",justifyContent:"center"},children:[n.jsx("span",{children:"Generate"}),n.jsx(Dd,{children:zd()})]})}),n.jsx(it,{onClick:L,"aria-label":"Download configuration","data-testid":"download-config-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]})]})}),n.jsx(ss,{$fullWidth:!f.showConfig,children:f.showDownloads?n.jsxs(n.Fragment,{children:[n.jsx(is,{children:n.jsx(rs,{"data-testid":`${E.key}-file-preview`,previewExtension:E.extension,previewKey:`${E.key}-${f.resultsVersion}`,previewContent:E.content})}),n.jsx(Ln,{initialWidth:o(),minWidth:105,maxWidth:"30%",side:"right","data-testid":"downloads-panel",children:n.jsx(Ud,{children:n.jsx(ol,{setPreview:p,previewKey:E.key,"data-testid":"downloads-container"})})})]}):n.jsx(is,{children:n.jsx(rs,{"data-testid":`${E.key}-file-preview`,previewExtension:E.extension,previewKey:`${E.key}-${f.resultsVersion}`,previewContent:E.content})})})]})})]})]})},Ei=e=>`meta:
  engine: ${e}
units:
points:
  zones:
    matrix:
outlines:
pcbs:
cases:
`,Yn={label:"Empty YAML configuration",author:"ceoloide",value:Ei("4.3.0")},Yd={label:"Absolem",author:"MrZealot",value:`meta:
  engine: 4.3.0
points:
  zones:
    matrix:
      anchor:
        rotate: 5
      columns:
        pinky:
        ring:
          key.splay: -5
          key.origin: [-12, -19]
          key.stagger: 12
        middle:
          key.stagger: 5
        index:
          key.stagger: -6
        inner:
          key.stagger: -2
      rows:
        bottom:
        home:
        top:
    thumbfan:
      anchor:
        ref: matrix_inner_bottom
        shift: [-7, -19]
      columns:
        near:
        home:
          key.spread: 21.25
          key.splay: -28
          key.origin: [-11.75, -9]
        far:
          key.spread: 21.25
          key.splay: -28
          key.origin: [-9.5, -9]
      rows:
        thumb:
  rotate: -20
  mirror:
    ref: matrix_pinky_home
    distance: 223.7529778`},Xd={label:"Atreus",author:"MrZealot",value:`meta:
  engine: 4.3.0
points:
  zones:
    matrix:
      columns:
        pinky:
        ring:
          key.stagger: 3
        middle:
          key.stagger: 5
        index:
          key.stagger: -5
        inner:
          key.stagger: -6
        thumb:
          key.skip: true
          key.stagger: 10
          rows:
            home.skip: false
      rows:
        bottom:
        home:
        top:
        num:
  rotate: -10
  mirror:
    ref: matrix_thumb_home
    distance: 22
`},Zd={label:"A. Dux",author:"tapioki",value:`meta:
  engine: 4.3.0
points:
  zones:
    matrix:
      anchor.shift: [50,-100] # Fix KiCad placement
      columns:
        pinky:
          key:
            spread: 18
            splay: 15
            origin: [0, -17]
          rows:
            bottom:
              bind: [5, 0, 0, 0]
              column_net: P7
            home:
              bind: [0, 12, 0, 0]
              column_net: P6
            top:
              bind: [0, 8, 5, 0]
              column_net: P5 
        ring:
          key:
            spread: 18
            stagger: 17
            splay: -10
            origin: [0, -17]
          rows:
            bottom:
              bind: [0, 0, 2, 10]
              column_net: P4
            home:
              bind: [5, 0, 5, 0]
              column_net: P3
            top:
              bind: [0, 6, 0, 0]
              column_net: P0
        middle:
          key:
            shift: [0.2, 0]
            spread: 18
            stagger: 17/3
            splay: -5
            origin: [0, -17]
          rows:
            bottom:
              bind: [0, 10, 0, 5]
              column_net: P1
            home:
              bind: 5
              column_net: P19
            top:
              bind: [0, 0, 0, 0]
              column_net: P18
        index:
          key:
            spread: 18
            stagger: -17/3
            splay: -5
            origin: [0, -17]
          rows:
            bottom:
              bind: [0, 5, 0, 0]
              column_net: P15
            home:
              bind: [5, 0, 5, 0]
              column_net: P14
            top:
              bind: [0, 0, 0, 6]
              column_net: P16
        inner:
          key:
            spread: 18
            stagger: -17/6
            origin: [0, -17]
          rows: 
            bottom:
              bind: [5, 19, 20, 2]
              column_net: P10
            home:
              bind: [0, 27, 0, 5]
              column_net: P20
            top:
              bind: [0, 0, 5, 5]
              column_net: P21
      rows:
        bottom:
          padding: 17
        home:
          padding: 17
        top:
    thumb:
      anchor:
        ref: matrix_inner_bottom
        shift: [0,-24]
      columns:
        first:
          key:
            splay: -15
          rows:
            only:
              column_net: P8
              bind: [10, 1, 0, 70]
        second:
          key:
            spread: 18
            splay: -10
            origin: [-9, -9.5]
          rows:
            only:
              column_net: P9
              bind: [0, 0, 0, 5]
      rows:
        only:
          padding: 17
      key:
        footprints:
outlines:
  _raw:
    - what: rectangle
      where: true
      bound: true
      asym: left
      size: [18,17]
      corner: 1
  _first:
    - what: outline
      name: _raw
      fillet: 3
  _second:
    - what: outline
      name: _first
      fillet: 2
  _third:
    - what: outline
      name: _second
      fillet: 1
  bottom:
    - what: outline
      name: _third
      fillet: 0.5
  _key_slot_negative:
    - what: rectangle
      where: true
      size: 13.8
  _key_snap:
    - what: outline
      name: _key_slot_negative
      expand: 1.2
    - what: outline
      name: _key_slot_negative
      operation: subtract
  _prototype_plate:
    - what: outline
      name: bottom
    - what: outline
      name: _key_slot_negative
      operation: subtract
  _mounting_plate:
    - what: hull
      points: 
        - matrix_pinky_bottom
        - matrix_pinky_home
        - matrix_pinky_top
        - matrix_ring_bottom
        - matrix_ring_home
        - matrix_ring_top
        - matrix_middle_bottom
        - matrix_middle_home
        - matrix_middle_top
        - matrix_index_bottom
        - matrix_index_home
        - matrix_index_top
        - matrix_inner_bottom
        - matrix_inner_home
        - matrix_inner_top
        - thumb_first_only
        - thumb_second_only
      concavity: 50
      expand: -0.5
    - what: outline
      name: bottom
      operation: intersect
      fillet: 5
    - what: outline
      name: _key_slot_negative
      operation: subtract
pcbs:
  architeuthis_dux:
    template: kicad8
    outlines:
      main:
        outline: bottom
    footprints:
      choc_hotswap:
        what: ceoloide/switch_choc_v1_v2
        where: true
        params:
          from: =column_net
          to: GND
          include_corner_marks: true
          include_keycap: true
          keycap_height: 16.5
          keycap_width: 17.5
          reversible: true
          solder: true
          hotswap: true
          choc_v2_support: false
          outer_pad_width_front: 2.0
          outer_pad_width_back: 2.0
      mcu:
        what: ceoloide/mcu_nice_nano
        where:
          ref: matrix_inner_home
        params:
          reverse_mount: true
          reversible: true
          only_required_jumpers: true
        adjust:
          shift: [19, -8.5]
      trrs:
        what: ceoloide/trrs_pj320a
        where:
          ref: matrix_inner_home
          shift: [32, 6.5]
        params:
          SL: GND
          R2: P2
          TP: VCC # Tip and Ring 1 are joined together
          reversible: true
          symmetric: true
      jlcpcb_order_number_text:
        what: ceoloide/utility_text
        where: matrix_inner_bottom
        params:
          text: JLCJLCJLCJLC
          reversible: true
        adjust:
          shift: [0,-u/2 - 1.5]
      ergogen_logo:
        what: ceoloide/utility_ergogen_logo
        where: matrix_middle_bottom
        params:
          scale: 2.5
          reversible: true
        adjust:
          shift: [0,-1u]  
cases:
  prototype:
    - what: outline
      name: _prototype_plate
      extrude: 1.6
    - what: outline
      name: _key_snap
      extrude: 1.6 + 5
  mounting_plate:
    - what: outline
      name: _mounting_plate
      extrude: 1.2
`},Qd={label:"Corney Island",author:"ceoloide",value:`meta:
  engine: 4.3.0
points:
  key.tags: 
    - key
  zones:
    matrix:
      anchor:
        shift: [150, -150] # Fix KiCad placement
      columns:
        c1:
        c2:
        c3.key.stagger: u/4
        c4.key.stagger: u/8
        c5.key.stagger: -u/8
        c6.key.stagger: -u/8
      rows:
        r3:
        r2:
        r1:
    thumbfan:
      anchor:
        - ref: matrix_c4_r3
          shift: [9.5,-22]
      columns:
        c4:
        c5.key:
          splay: -15
          stagger: -2.7
          spread: u + 2
        c6.key:
          splay: 75
          stagger: 2
          spread: u + 3.5
          tags:
            - key_1_5u
      rows:
        r0:
    mcu:
      key.tags:
        - helper
      anchor:
        - ref: matrix_c6_r1
          shift: [u/2+18/2+1.6,u/2-33/2]
    display:
      key.tags:
        - helper
      anchor:
        - ref: mcu
          shift: [0,-3.5]
    corne_screw_1:
      key.tags:
        - helper
        - corne_screw
      anchor: 
        aggregate.parts:
          - ref: matrix_c1_r1
          - ref: matrix_c2_r1
          - ref: matrix_c1_r2
          - ref: matrix_c2_r2
    corne_screw_2:
      key.tags:
        - helper
        - corne_screw
      anchor: 
        aggregate.parts:
          - ref: matrix_c5_r1
          - ref: matrix_c5_r2
          - ref: matrix_c6_r1
          - ref: matrix_c6_r2
    corne_screw_3:
      key.tags:
        - helper
        - corne_screw
      anchor: 
        aggregate.parts:
          - ref: matrix_c1_r2
          - ref: matrix_c1_r3
          - ref: matrix_c2_r2
          - ref: matrix_c2_r3
    corne_screw_4:
      key.tags:
        - helper
        - corne_screw
      anchor: 
        aggregate.parts:
          - ref: matrix_c3_r3
          - ref: thumbfan_c4_r0
        shift: [0.4,-2.675]
    corne_screw_5:
      key.tags:
        - helper
        - corne_screw
      anchor:
        ref: thumbfan_c6_r0
        shift: [0,12]
outlines:
  _keycaps:
    - what: rectangle
      where: [key]
      size: 18
      fillet: 3
    - what: rectangle
      where: [key_1_5u]
      size: [18*1.5,18]
      fillet: 3
  _mcu:
    - what: rectangle
      where: [mcu]
      size: [17.78,33]
      fillet: 1
    - what: rectangle
      where: [mcu]
      size: [8.94,7.35]
      fillet: 0.1
      operation: stack
      adjust:
        shift: [0,33/2-7.35/2+0.7]
  _display:
    - what: rectangle
      where: [display]
      size: [14,36]
      fillet: 0.5
    - what: rectangle
      where: [display]
      size: [12.82,2.66]
      operation: stack
      fillet: 0.1
      adjust:
        shift: [0,-16.7]
    - what: rectangle
      where: [display]
      size: [10.8,24.6]
      operation: stack
      adjust:
        shift: [0,-0.75]
  _mcu_cluster:
    - what: outline
      name: _mcu
      operation: stack
    - what: outline
      name: _display
      operation: stack
  _keys:
    - what: rectangle
      where: /matrix/
      size: u
    - what: polygon
      points:
        - ref: matrix_c3_r1
          shift: [u/2,-u/2]
        - ref: thumbfan_c4_r0
          shift: [-u/2,u/2]
          affect: [x]
        - ref: thumbfan_c4_r0
          shift: [-u/2,u/2]
          affect: [y]
        - ref: thumbfan_c5_r0
          shift: [u/2,u/2]
          affect: [x,y]
        - ref: matrix_c6_r3
          shift: [u/2,-u]
        - ref: matrix_c6_r3
          shift: [u/2,-u/2]
  _corne_screw_heads:
    - what: circle
      where: [corne_screw]
      radius: 4.3/2
  corne:
    - what: rectangle
      where: [key]
      size: u
    - what: rectangle
      where: [matrix_c6_r1]
      size: [1.6,3u]
      adjust:
        shift: [u/2+1.6/2,-u]
    - what: rectangle
      where: [mcu]
      size: [18,33]
    - what: rectangle
      where: [display]
      size: [18,36]
    - what: polygon
      points:
        - ref: matrix_c2_r3
          shift: [u/2,-u/2]
        - ref: matrix_c3_r3
          shift: [u/2,-u/2-u/4]
        - ref: thumbfan_c4_r0
          shift: [-u/2,-u/2]
          affect: [x,y]
        - ref: thumbfan_c5_r0
          shift: [u/2,-u/2]
          affect: [x,y]
        - ref: thumbfan_c6_r0
          shift: [-1.5u/2,-u/2]
          affect: [x,y]
        - ref: thumbfan_c6_r0
          shift: [1.5u/2,-u/2]
          affect: [x,y]
        - ref: mcu
          shift: [0,33/2]
          affect: [y]
        - ref: matrix_c6_r2
          shift: [-u/2,0]
          affect: [x]
        - ref: matrix_c2_r2
          shift: [u/2,u/2]
          affect: [x,y]
  preview:
    - what: outline
      name: corne
    - what: outline
      name: _keycaps
      operation: stack
    - what: outline
      name: _mcu_cluster
      operation: stack
    - what: outline
      name: _corne_screw_heads
      operation: stack
pcbs:
  corne_pcb:
    template: kicad8
    outlines:
      board:
        outline: corne
    footprints:
      m2_screws:
        what: ceoloide/mounting_hole_npth
        where: /corne_screw/
        params:
          hole_size: 4.6
          hole_drill: 2.2
      inner_switches:
        what: ceoloide/switch_choc_v1_v2
        where:
          - /matrix_c[2-6]_r[0-4]/
          - /thumbfan_c[4-5]_r0/
        params:  &switches
          from: "{{colrow}}"
          to: "{{col.name}}"
          choc_v1_support: false
          include_plated_holes: false
          hotswap: true
          reversible: true
          include_stabilizer_pad: false
        adjust:
          rotate: 180
      outer_switches_left:
        what: ceoloide/switch_choc_v1_v2
        where:
          - /matrix_c1_r[0-4]/
        params: 
          <<: *switches
          outer_pad_width_back: 2
        adjust:
          rotate: 180
      outer_switches_right:
        what: ceoloide/switch_choc_v1_v2
        where:
          - thumbfan_c6_r0
        params: 
          <<: *switches
          outer_pad_width_front: 2
        adjust:
          rotate: 180
      diodes:
        what: ceoloide/diode_tht_sod123
        where: /key/
        params:
          from: "{{colrow}}"
          to: "{{row}}"
          reversible: true
        adjust:
          shift: [5.7,0]
          rotate: 180
      mcu:
        what: ceoloide/mcu_supermini_nrf52840
        where: mcu
        params:
          reversible: true
          only_required_jumpers: true
          P10: "r0"
          P3: "r1"
          P4: "r2"
          P5: "r3"
          P2: "c1"
          P15: "c2"
          P18: "c3"
          P16: "c4"
          P8: "c5"
          P9: "c6"
          P6: "DA"
          P7: "CL"
          P14: "CS"
          P19_label: " "
          P20_label: " "
          P21_label: " "
          use_rectangular_jumpers: false
      display:
        what: ceoloide/display_nice_view
        where: display
        params:
          reversible: true
          invert_jumpers_position: true
          MOSI: "DA"
          SCK: "CL"
      battery_connector:
        what: ceoloide/battery_connector_jst_ph_2
        where: display
        params:
          reversible: true
        adjust:
          shift: [-6,-25]
          rotate: 90
      on_off_switch:
        what: ceoloide/power_switch_smd_side
        where: matrix_c6_r1
        params:
          from: BAT_P
          to: RAW
          reversible: true
        adjust:
          shift: [-1.5,u/2 - 1.75]
          rotate: 90
      reset_switch:
        what: ceoloide/reset_switch_tht_top
        where: display
        params:
          reversible: true
        adjust:
          shift: [6.75,-25]
          rotate: 90`},eu={label:"Wubbo",author:"cache.works",value:`meta:
  engine: 4.3.0
units:
  # Parameters
  row_spacing: 1cy

  pinky_rotation: 5 # degrees rotation relative to zone rotation
  pinky_stagger: 0 # mm, relative to previous column
  pinky_spread: 1cx # mm, relative to previous column

  ring_rotation: 3
  ring_stagger: 0.45cy
  ring_spread: 1.05cx

  middle_rotation: 0
  middle_stagger: 1
  middle_spread: 1.1cx

  index_rotation: -1
  index_stagger: -3
  index_spread: 1cx

  inner_rotation: -2
  inner_stagger: -5
  inner_spread: 1cx

  usb_cutout_x:  51.64
  usb_cutout_y: 2.10
  usb_cutout_r: -15.5

  # Constants
  choc_cap_x: 17.5
  choc_cap_y: 16.5

  choc_plate_thickness: 1.2
  mx_plate_thickness: 1.5

points:
  rotate: 0
  key: # each key across all zones will have these properties
    bind: 5
    width: choc_cap_x
    height: choc_cap_y
    tags:
      1u: true
    footprints: # These footprints will be added for each of the points
      choc_hotswap:
        type: choc
        nets:
          to: "{{key_net}}"
          from: GND
        params:
          reverse: false
          hotswap: true
          # Don't show a model for this since 'choc' already loads the model
          model: false
          keycaps: false
      choc:
        type: choc
        anchor:
          rotate: 180
        nets:
          to: "{{key_net}}"
          from: GND
        params:
          keycaps: true
          reverse: false
  zones:
    alphas:
      rows:
        bottom.padding: row_spacing
        home.padding: row_spacing
        top.padding: row_spacing
      columns:
        pinkycluster:
          key:
            splay: pinky_rotation
          rows:
            bottom.skip: true
            home.key_net: P106
            top.skip: true
        pinky:
          key:
            splay: pinky_rotation - pinky_rotation
            stagger: pinky_stagger
            spread: pinky_spread
          rows:
            bottom.key_net: P104
            home.key_net: P102
            top.skip: true
        ring:
          key:
            splay: ring_rotation - pinky_rotation
            stagger: ring_stagger
            spread: ring_spread
          rows:
            bottom.key_net: P101
            home.key_net: P103
            top.key_net: P100
        middle:
          key:
            splay: middle_rotation - ring_rotation
            stagger: middle_stagger
            spread: middle_spread
          rows:
            bottom.key_net: P022
            home.key_net: P029
            top.key_net: P030
        index:
          key:
            splay: index_rotation - middle_rotation
            stagger: index_stagger
            spread: index_spread
          rows:
            bottom.key_net: P031
            home.key_net: P004
            top.key_net: P005
        inner:
          key:
            splay: inner_rotation - index_rotation
            stagger: inner_stagger
            spread: inner_spread
          rows:
            bottom.key_net: P007
            home.key_net: P109
            top.key_net: P012
    thumbkeys:
      anchor:
        ref: alphas_index_bottom
        shift: [ 0.5cx, -1cy - 2]
      columns:
        near:
          key:
            splay: -10
            stagger: -5
            origin: [ 0, -0.5cy ]
            key_net: P009
        home:
          key:
            spread: 19
            stagger: 0.25cy # Move up by 0.25cy so a 1.5cy keycap lines up with the bottom
            splay: -15 # -25 degrees cumulative
            origin: [-0.5choc_cap_y, -0.75choc_cap_x] # Pivot at the lower left corner of a 1.5u choc key
            height: choc_cap_x
            width: 1.5choc_cap_y
            rotate: 90
            tags:
              15u: true
              1u: false
            key_net: P010
      rows:
        thumb:
          padding: 0
outlines:
  _bottom_arch_circle:
    - what: circle
      radius: 500
      where:
        ref: alphas_middle_bottom
        shift: [-95, -525]
  _top_arch_circle:
    - what: circle
      radius: 200
      where:
        ref: alphas_middle_bottom
        shift: [0, -155]
  _main_body_circle:
    - what: circle
      radius: 70
      where:
        ref: alphas_middle_bottom
        shift: [0, 0]
  _usb_c_cutout:
    - what: rectangle
      size: [9.28, 6.67]
      where: &usbanchor
        ref: alphas_middle_top
        shift: [ usb_cutout_x, usb_cutout_y ]
        rotate: usb_cutout_r
  # Make a crescent by overlapping two circles then cut the main body with a third circle
  _main: [
      +_top_arch_circle,
      -_bottom_arch_circle,
      ~_main_body_circle
  ]
  _fillet:
    - what: outline
      name: _main
      fillet: 6
  combined: [
      _fillet,
      -_usb_c_cutout
  ]
  _switch_cutouts:
    - what: rectangle
      where: true
      asym: source
      size: 14 # Plate cutouts are 14mm * 14mm for both MX and Choc
      bound: false
  switch_plate:
    [ combined, -_switch_cutouts]
cases:
  switchplate:
    - what: outline
      name: switch_plate
      extrude: choc_plate_thickness
  bottom:
    - what: outline
      name: combined
      extrude: choc_plate_thickness
`},tu={label:"Sweep-like",author:"jcmkk3",value:`meta:
  engine: 4.3.0
# U is a predefined unit of measure that means 19.05mm, which is MX spacing (u is 19.00mm)
points:
  zones:
    matrix:
      anchor.shift: [50,-100] # Fix KiCad placement
      columns:
        pinky:
        ring.key.stagger: 0.66U
        middle.key.stagger: 0.25U
        index.key.stagger: -0.25U
        inner.key.stagger: -0.15U
      rows:
        bottom.padding: U
        home.padding: U
        top.padding: U
    thumb:
      anchor:
        ref: matrix_index_bottom
        shift: [0.66U, -1.25U]
        rotate: -10
      columns:
        tucky:
          key.name: thumb_tucky
        reachy:
          key.spread: U
          key.splay: -15
          key.origin: [-0.5U, -0.5U]
          key.name: thumb_reachy
pcbs:
  simple_split:
    template: kicad8
    footprints:
      keys:
        what: ceoloide/switch_mx
        where: true
        params:
          from: GND
          to: "{{name}}"
          reversible: true
          solder: true
          include_keycap: true
      mcu:
        what: ceoloide/mcu_nice_nano
        where:
          - ref: matrix_inner_home
            shift: [1U, 0.5U]
        params:
          reversible: true
          only_required_jumpers: true
          P7: matrix_pinky_top
          P7_label: P7
          P18: matrix_ring_top
          P18_label: P18
          P19: matrix_middle_top
          P19_label: P19
          P20: matrix_index_top
          P20_label: P20
          P21: matrix_inner_top
          P21_label: P21
          P15: matrix_pinky_home
          P15_label: P15
          P14: matrix_ring_home
          P14_label: P14
          P16: matrix_middle_home
          P16_label: P16
          P10: matrix_index_home
          P10_label: P10
          P1: matrix_inner_home
          P1_label: P1
          P2: matrix_pinky_bottom
          P2_label: P2
          P3: matrix_ring_bottom
          P3_label: P3
          P4: matrix_middle_bottom
          P4_label: P4
          P5: matrix_index_bottom
          P5_label: P5
          P6: matrix_inner_bottom
          P6_label: P6
          P8: thumb_tucky
          P8_label: P8
          P9: thumb_reachy
          P9_label: P9
`},nu={label:"Reviung41",author:"jcmkk3",value:`meta:
  engine: 4.3.0
units:
  # U is a predefined unit of measure that means 19.05mm, which is MX spacing (u is 19.00mm)
  angle: -8
points:
  zones:
    matrix:
      anchor.shift: [50,-100] # Fix KiCad placement
      rotate: angle
      mirror: &mirror
        ref: matrix_inner_bottom
        shift: [0, -U]
        distance: 2.25U
      columns:
        outer:
          key:
            column_net: P4
            mirror.column_net: P9
        pinky:
          key:
            stagger: 0.25U
            column_net: P5
            mirror.column_net: P8
        ring:
          key:
            stagger: 0.25U
            column_net: P6
            mirror.column_net: P7
        middle:
          key:
            stagger: 0.25U
            column_net: P7
            mirror.column_net: P6
        index:
          key:
            stagger: -0.25U
            column_net: P8
            mirror.column_net: P5
        inner:
          key:
            stagger: -0.25U
            column_net: P9
            mirror.column_net: P4
      rows:
        bottom:
          row_net: P21
          mirror.row_net: P18
        home:
          row_net: P20
          mirror.row_net: P15
        top:
          row_net: P19
          mirror.row_net: P14
    thumb_middle:
      anchor:
        aggregate.parts:
          - ref: matrix_inner_bottom
          - ref: mirror_matrix_inner_bottom
        shift: [0, -1.15U]
      key:
        name: thumb_middle
        width: 2.25U
        row_net: P16
        column_net: P6
    thumb_reachy:
      mirror: *mirror
      anchor:
        ref: thumb_middle
        shift: [-3.5U / 2 - 2 , 0.12U]
        rotate: angle
      key:
        name: thumb_reachy
        width: 1.25U
        row_net: P16
        column_net: P20
        mirror.column_net: P15
    thumb_tucky:
      mirror: *mirror
      anchor:
        ref: thumb_reachy
        shift: [-1.25U - 2, 0.4U]
        rotate: -angle
      key:
        name: thumb_tucky
        width: 1.25U
        row_net: P16
        column_net: P21
        mirror.column_net: P14
pcbs:
  simple_reviung41:
    template: kicad8
    footprints:
      keys:
        what: ceoloide/switch_mx
        where: true
        params:
          to: "{{column_net}}"
          from: "{{colrow}}"
          include_keycap: true
          hotswap: true
      diodes:
        what: ceoloide/diode_tht_sod123
        where: true
        adjust:
          shift: [0, -4.7]
          rotate: 180
        params:
          from: "{{colrow}}"
          to: "{{row_net}}"
      mcu:
        what: ceoloide/mcu_nice_nano
        where:
          aggregate.parts:
            - ref: matrix_inner_top
            - ref: mirror_matrix_inner_top
          shift: [0, 22]
          rotate: angle + 90  
`},ou={label:"Tiny20",author:"enzocoralc",value:`meta:
  engine: 4.3.0
points:
  zones:
    matrix:
      anchor:
        rotate: 5
        shift: [50,-75] # Fix KiCad placement
      columns:
        pinky:
          key:
            spread: 18
          rows:
            bottom:
              column_net: P21
            home:
              column_net: P20
        ring:
          key:
            spread: 18
            splay: -5
            origin: [-12, -19]
            stagger: 16
          rows:
            bottom:
              column_net: P19
            home:
              column_net: P18
        middle:
          key:
            spread: 18
            stagger: 5
          rows:
            bottom:
              column_net: P15
            home:
              column_net: P14
        index:
          key:
            spread: 18
            stagger: -6
          rows:
            bottom:
              column_net: P26
            home:
              column_net: P10
      rows:
        bottom:
          padding: 17
        home:
          padding: 17
    thumb:
      anchor:
        ref: matrix_index_bottom
        shift: [2, -20]
        rotate: 90
      columns:
        near:
          key:
            splay: -90
            origin: [0,0]
          rows:
            home:
              rotate: -90
              column_net: P8
        home:
          key:
            spread: 17
            rotate: 90
            origin: [0,0]
          rows:
            home:
              column_net: P9

outlines:
  plate:
    - what: rectangle
      where: true
      asym: source
      size: 18
      corner: 3
    - what: rectangle
      where: true
      asym: source
      size: 14
      bound: false
      operation: subtract
  _pcb_perimeter_raw:
    - what: rectangle
      where: true
      asym: source
      size: 18
      corner: 1
  _polygon:
    - what: polygon # all borders
      operation: stack
      points:
        - ref: matrix_pinky_bottom
          shift: [-9,-9]
        - ref: matrix_pinky_home
          shift: [-9,1.3u]
        - ref: matrix_middle_home
          shift: [-9,9]
        - ref: matrix_middle_home
          shift: [9,9]
        - ref: matrix_index_home
          shift: [1.45u,9]
        - ref: thumb_home_home
          shift: [8,-9]
        - ref: thumb_near_home
          shift: [9,-9]
  pcb_perimeter:
    - what: outline # keys
      name: _pcb_perimeter_raw
    - what: outline
      name: _polygon
      operation: add

pcbs:
  tiny20:
    template: kicad8
    outlines:
      main:
        outline: pcb_perimeter
    footprints:
      keys:
        what: ceoloide/switch_choc_v1_v2
        where: true
        params:
          from: GND
          to: "{{column_net}}"
          include_keycap: true
          keycap_width: 17.5
          keycap_height: 16.5
          reversible: true
          hotswap: false
          solder: true
          choc_v2_support: false
      promicro:
        what: ceoloide/mcu_nice_nano
        where: matrix_index_home
        params:
          reverse_mount: true
          reversible: true
          only_required_jumpers: true
        adjust.shift: [0.95u, -0.5u]
      trrs:
        what: ceoloide/trrs_pj320a
        where:
          ref: matrix_pinky_home
          shift: [0, 1.2u]
          rotate: 0
        params:
          SL: GND
          R2: P1
          TP: VCC # Tip and Ring 1 are joined togetherue
          symmetric: true
          reversible: true
      reset:
        what: ceoloide/reset_switch_tht_top
        where: matrix_ring_home
        params:
          from: RST
          to: GND
          reversible: true
        adjust:
          shift: [-0.7u, 0]
          rotate: 90
      jlcpcb_order_number_text:
        what: ceoloide/utility_text
        where: matrix_middle_bottom
        params:
          text: JLCJLCJLCJLC
          reversible: true
        adjust:
          shift: [0,-u/2]
      ergogen_logo:
        what: ceoloide/utility_ergogen_logo
        where: matrix_middle_bottom
        params:
          scale: 2.5
          reversible: true
        adjust:
          shift: [0,-1.25u]
`},ru={label:"Alpha",author:"jcmkk3",value:`meta:
  engine: 4.3.0
points:
  mirror:
    ref: ortho_inner_home
    distance: 1U
  zones:
    ortho:
      columns:
        pinky:
        ring:
        middle:
        index:
        inner:
      rows:
        home.padding: 1U
        top.padding: 1U
    stagger:
      anchor:
        ref: ortho_pinky_home
        shift: [0.5U, -1U]
      columns:
        pinky:
        ring:
        middle:
        index:
          key.asym: left
        space:
          key:
            spread: 0.5U
            asym: right
            width: 2*(u-1)
      rows:
        bottom.padding: 1U
`},su={label:"Plank",author:"cache.works",value:`meta:
  engine: 4.3.0
units:
  visual_x: 17.5
  visual_y: 16.5
points:
  zones:
    matrix:
      anchor:
        shift: [50, -100] # Fix KiCad placement
      columns:
        one:
          key:
            column_net: P1
            column_mark: 1
        two:
          key:
            spread: 1cx
            column_net: P0
            column_mark: 2
        three:
          key:
            spread: 1cx
            column_net: P14
            column_mark: 3
        four:
          key:
            spread: 1cx
            column_net: P20
            column_mark: 4
        five:
          key:
            spread:  1cx
            column_net: P2
            column_mark: 5
        six:
          key:
            spread:  1cx
            column_net: P3
            column_mark: 6
        seven:
          key:
            spread:  1cx
            column_net: P4
            column_mark: 7
          rows:
            2uspacebar:
              skip: false
              shift: [-0.5cx, 1cy]
              rotate: 180
            modrow:
              shift: [-0.5cx, -1cy]
              rotate: 180
        eight:
          key:
            spread:  1cx
            column_net: P5
            column_mark: 8
        nine:
          key:
            spread:  1cx
            column_net: P6
            column_mark: 9
        ten:
          key:
            spread:  1cx
            column_net: P7
            column_mark: 10
        eleven:
          key:
            spread:  1cx
            column_net: P8
            column_mark: 11
        twelve:
          key:
            spread:  1cx
            column_net: P9
            column_mark: 12
      rows:
        2uspacebar:
          padding: 1cy
          row_net: P19
          skip: true
        modrow:
          padding: 1cy
          row_net: P19
        bottom:
          padding: 1cy
          row_net: P18
        home:
          padding: 1cy
          row_net: P15
        top:
          padding: 1cy
          row_net: P21
  key:
    bind: 2
outlines:
  _raw:
    - what: rectangle
      where: true
      asym: left
      size: [1cx,1cy]
  panel:
    - what: outline
      name: _raw
      expand: 1.6
  _switch_cutouts:
    - what: rectangle
      where: true
      asym: left
      size: 14
      bound: false
  switch_plate:
    main:
      what: outline
      name: panel
    keyholes:
      what: outline
      name: _switch_cutouts
      operation: subtract
pcbs:
  plank:
    template: kicad8
    outlines:
      main:
        outline: panel
    footprints:
      choc:
        what: ceoloide/switch_choc_v1_v2
        where: true
        params:
          from: "{{colrow}}"
          to: "{{column_net}}"
          include_keycap: true
          keycap_width: 17.5
          keycap_height: 16.5
          choc_v2_support: false
          solder: true
          hotswap: false
      diode:
        what: ceoloide/diode_tht_sod123
        where: true
        adjust:
          rotate: 0
          shift: [ 0, -4.5 ]
        params:
          from: "{{colrow}}"
          to: "{{row_net}}"
      promicro:
        what: ceoloide/mcu_nice_nano
        where:
          ref: matrix_seven_top
          shift: [-0.5cx, 1]
          rotate: 90
        params:
          reverse_mount: true
      powerswitch:
        what: ceoloide/power_switch_smd_side
        where:
          ref: matrix_four_top
          shift: [0.5cx+2, cy/2 - 1.8 + 1.6]
          rotate: 90
        params:
          from: RAW
          to: BAT_P
          side: B
      jstph:
        what: ceoloide/battery_connector_jst_ph_2
        where:
          ref: matrix_four_top
          shift: [0.5cx, -1.5cy]
          rotate: 180
        params:
          BAT_P: BAT
          BAT_N: GND
          side: B
      jlcpcb_order_number_text:
        what: ceoloide/utility_text
        where: matrix_seven_2uspacebar
        params:
          text: JLCJLCJLCJLC
          reversible: true
        adjust:
          shift: [0,-u/2]
      ergogen_logo:
        what: ceoloide/utility_ergogen_logo
        where: matrix_seven_2uspacebar
        params:
          scale: 1.75
          reversible: true
        adjust:
          shift: [0,-1.5cy-2]
`},iu={label:"Curly-45",author:"peterjc",value:`meta:
  engine: 4.3.0
  version: 1.0.0
  author: peterjc
points:
  mirror:
    ref: top_inner_sole
    distance: 2U
  # Using one zone per row, and starting from the inner column
  # (negative spread, so right to left unlike the default).
  zones:
    top:
      key:
        splay: 5.5
        origin: [0.5*U,-0.5*U]
        spread: -U
      columns:
        inner:
          key:
           splay: -22
        index:
        middle:
        ring:
        pinky:
        outer:
          # Backtick on left, open bracket on right
          key:
           splay: 0
        outer2:
          # Escape on left, close bracket on right
          key:
           splay: 0
        backspace:
          key:
           asym: right
           splay: 0
      rows:
        sole.padding: 1U
    middle:
      anchor:
        ref: top_inner_sole
        shift: [0, -U]
      key:
        splay: 6
        origin: [0.5*U,-0.5*U]
        spread: -U
      columns:
        inner:
          key:
           splay: 0
        index:
          key:
           splay: 6.5
        middle:
        ring:
        pinky:
          key:
           splay: 3.5
        tab:
          # Tab (or maybe ctrl) on left (1.5U)
          key:
            asym: left
            splay: 0
            width: 1.5*u
            # Adjust as wide key:
            spread: -1.27*U
        quote:
          # Quote on right
          key:
           asym: right
           splay: 0
           # avoid dead space from ghost tab
           spread: 0.27*U
        enter:
          # Enter (or maybe backslash/pipe) on right (1.5U)
          key:
           asym: right
           splay: 0
           width: 1.5*u
           spread: -1.27*U
      rows:
        sole.padding: 1U
    bottom:
      anchor:
        ref: middle_inner_sole
        shift: [0, -U]
      key:
        splay: 7
        origin: [0.5*U,-0.5*U]
        spread: -U
      columns:
        inner:
          key:
           splay: 0
        index:
          key:
           splay: 7
        middle:
        ring:
        pinky:
          key:
           splay: 1
        outer:
          # ISO style ackslash/pipe or shift on left, maybe hyhen or shift on right?
          key:
           splay: 0
        outer2:
          # Maybe equals or layer on right?
          key:
           asym: right
           splay: 0
      rows:
        sole.padding: 1U
    thumbs:
      anchor:
        ref: bottom_inner_sole
        shift: [0.5*U, -U]
      columns:
        splayed:
          key:
           splay: -2
        tucked:
          key:
           splay: 7
           origin: [0.5*U,-0.5*U]
           spread: -U
      rows:
        sole.padding: 1U
`},au={label:"Briefs 56",author:"ceoloide",value:`# Inspired by the Dygma Sonsei
meta:
  name: Briefs 56
  author: ceoloide
  engine: 4.3.0
  version: 1.0.0
units:
  keycap: 18
points:
  mirror: 0
  zones:
    matrix:
      anchor:
        shift: [-6.85u, -3.85u]
        rotate: -13
      columns:
        outer:
        pinky:
        ring:
          key.stagger: 0.45u
        middle:
          key.stagger: 0.15u
        index:
          key.stagger: -0.25u
        inner:
          key.stagger: 0.05u
      rows:
        bottom:
        home:
        top:
        number:
    thumbs:
      anchor:
        ref: matrix_middle_bottom
        shift: [0.3u, -1.25u]
      columns:
        outer:
        middle:
        inner:
          key:
            spread: 1.15u
            stagger: -0.19u
            splay: -19
        tip:
          key:
            spread: 1.1u
            stagger: -0.115u
            splay: -12
      rows:
        thumb:
outlines:
  keys:
    - what: rectangle
      where: true
      size: keycap
      corner: 1.5
  body:
    - what: polygon
      points:
        - shift: [-7.8u, 0]
        - shift: [15.6u, 0]
        - shift: [0, -5u]
        - shift: [-5.35u, -1.1u]
        - shift: [-1.55u, -1.2u]
        - shift: [-1.8u, 0]
        - shift: [-1.55u, 1.2u]
        - shift: [-5.35u, 1.1u]
      fillet: 5
  center:
    - what: polygon
      points:
        - shift: [-0.5u, -1.3u]
        - shift: [0.5u, -0.1u]
        - shift: [0.5u, 0.1u]
        - shift: [0.85u, -4u]
        - shift: [-1.35u, -1.15u]
        - shift: [-1.35u, 1.15u]
      fillet: 2
  preview:
    - what: outline
      name: body
    - what: outline
      name: center
      operation: stack
    - what: outline
      name: keys
      operation: stack
`},cu={label:"Willy 50",author:"ceoloide",value:`# Inspired by the Keychron Orca Echo
meta:
  name: Willy 50
  author: ceoloide
  engine: 4.3.0
  version: 1.0.0
units:
  keycap: 18
  wheel_width: 0.75u
  wheel_height: u
points:
  zones:
    matrix:
      columns:
        outer:
        pinky:
        ring:
          key.stagger: 0.25u
        middle:
          key.stagger: 0.15u
        index:
          key.stagger: -0.15u
        inner:
          key.stagger: -0.1u
          rows.mod.skip: true
      rows:
        mod:
        bottom:
        home:
        top:
    extra:
      anchor:
        ref: matrix_inner_bottom
        shift: [u, -0.1u]
      columns:
        inner:
      rows:
        key:
    thumb:
      anchor:
        ref: matrix_index_mod
        shift: [1.15u, -0.35u]
        rotate: -24
      columns:
        inner:
      rows:
        key:
    wheel:
      anchor:
        ref: thumb_inner_key
        shift: [0.95u, 0]
      key:
        width: wheel_width
        height: wheel_height
      columns:
        scroll:
      rows:
        key:
outlines:
  keys:
    - what: rectangle
      where: -wheel_scroll_key
      size: keycap
      corner: 1.5
  # Use wheel_scroll_key as the anchor for a future scroll-wheel footprint.
  wheel:
    - what: rectangle
      where: wheel_scroll_key
      size: [wheel_width, wheel_height]
      corner: 1
    # Grip ribs distinguish the scroll wheel from a keycap.
    - what: rectangle
      operation: stack
      where:
        ref: wheel_scroll_key
        shift: [-0.3u, 0]
      size: [0.025u, 0.85u]
    - what: rectangle
      operation: stack
      where:
        ref: wheel_scroll_key
        shift: [-0.15u, 0]
      size: [0.025u, 0.85u]
    - what: rectangle
      operation: stack
      where:
        ref: wheel_scroll_key
        shift: [0u, 0]
      size: [0.025u, 0.85u]
    - what: rectangle
      operation: stack
      where:
        ref: wheel_scroll_key
        shift: [0.15u, 0]
      size: [0.025u, 0.85u]
    - what: rectangle
      operation: stack
      where:
        ref: wheel_scroll_key
        shift: [0.3u, 0]
      size: [0.025u, 0.85u]
  body:
    - what: polygon
      where: matrix_outer_mod
      points:
        - shift: [-0.75u, -0.75u]
        - shift: [2.4u, 0]
        - shift: [0.2u, 0.25u]
        - shift: [2.35u, 0]
        - shift: [1.85u, -0.8u]
        - shift: [0.75u, 1.7u]
        - shift: [0, 3.5u]
        - shift: [-2.05u, 0]
        - shift: [-0.35u, 0.15u]
        - shift: [-0.9u, 0]
        - shift: [-0.2u, 0.1u]
        - shift: [-0.9u, 0]
        - shift: [-0.25u, -0.15u]
        - shift: [-0.9u, 0]
        - shift: [-0.15u, -0.25u]
        - shift: [-1.85u, 0]
      fillet: 1
  preview:
    - what: outline
      name: body
    - what: outline
      name: keys
      operation: stack
    - what: outline
      name: wheel
      operation: stack
`},lu=[Yn],du=[Yd,Xd],uu=[Zd,Qd,tu,nu,ou],pu=[eu,ru,su,iu,au,cu],fu=[{label:"Empty configurations",options:lu},{label:"Simple (points only)",options:du},{label:"Complete (with pcb)",options:uu},{label:"Miscellaneous",options:pu}],hu=e=>{var r;const t=ke.load(e.value),o=((r=t==null?void 0:t.meta)==null?void 0:r.engine)??(t==null?void 0:t["meta.engine"]);return o===null?void 0:o},Ri=(e,t=At())=>{const o=hu(e);return o===void 0?!0:typeof o=="string"&&Sa(t,o)},mu=(e=At())=>fu.map(t=>({...t,options:t.options.filter(o=>Ri(o,e))})).filter(t=>t.options.length>0),gu=e=>Ri(Yn,e)?Yn.value:Ei(e),bu=async e=>new Promise((t,o)=>{const r=new FileReader;r.onload=s=>{var a;(a=s.target)!=null&&a.result&&typeof s.target.result=="string"?t(s.target.result):o(new Error("Failed to read file as text"))},r.onerror=()=>o(new Error("Failed to read file")),r.readAsText(e)}),wu=async e=>{const o=e.name.toLowerCase().split(".").pop(),r=o==="zip"||o==="ekb";if(Un(e.size,r),o==="yaml"||o==="yml"||o==="json")return{config:await bu(e),footprints:[],outlines:[],templates:[]};if(r){const s=await e.arrayBuffer(),a=await Aa(s),c=a.injections.filter(l=>l.type==="footprint").map(l=>({name:l.name,content:l.content})),d=a.injections.filter(l=>l.type==="outline").map(l=>({name:l.name,content:l.content})),p=a.injections.filter(l=>l.type==="template").map(l=>({name:l.name,content:l.content}));return{config:a.config,footprints:c,outlines:d,templates:p}}else throw new Error("Unsupported file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb")},Pi=()=>n.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",fill:"currentColor",className:"bi bi-github",viewBox:"0 0 98 96",children:n.jsx("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z",fill:"currentColor"})}),yu=()=>n.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 4.2333332 4.2333335",version:"1.1",fill:"currentColor",children:[n.jsxs("defs",{children:[n.jsxs("linearGradient",{id:"linearGradient6924-6",children:[n.jsx("stop",{style:{stopColor:"#ffffff",stopOpacity:0},offset:"0"}),n.jsx("stop",{offset:"0.49517274",style:{stopColor:"#ffffff",stopOpacity:.3}}),n.jsx("stop",{style:{stopColor:"#ffffff",stopOpacity:.3},offset:"1"})]}),n.jsx("linearGradient",{id:"linearGradient6918-3",x1:"42519.285",y1:"-7078.7891",x2:"42575.336",y2:"-6966.9307",gradientUnits:"userSpaceOnUse",href:"#linearGradient6924-6"})]}),n.jsxs("g",{transform:"matrix(0.06551432,0,0,0.06551432,-2.232417,-1.431776)",children:[n.jsx("path",{id:"path6733-5",style:{fontVariationSettings:"normal",opacity:1,vectorEffect:"none",fill:"url(#linearGradient6918-3)",fillOpacity:1,stroke:"none",strokeWidth:3.67846,strokeLinecap:"butt",strokeLinejoin:"miter",strokeMiterlimit:2,strokeDashoffset:0,strokeOpacity:1,paintOrder:"stroke markers fill",stopColor:"#000000",stopOpacity:1},d:"m 42519.285,-7078.7891 a 0.76086879,0.56791688 0 0 0 -0.738,0.6739 l 33.586,125.8886 a 87.182358,87.182358 0 0 0 39.381,-33.7636 l -71.565,-92.5196 a 0.76086879,0.56791688 0 0 0 -0.664,-0.2793 z",transform:"matrix(0.37058478,0,0,0.37058478,-15690.065,2662.0533)"}),n.jsx("path",{id:"path360787",style:{opacity:1,fill:"#ffffff",fillOpacity:1,strokeWidth:17.0055,paintOrder:"markers fill stroke",stopColor:"#000000"},d:"m 11249.461,-1883.6961 c -12.74,0 -23.067,10.3275 -23.067,23.0671 0,4.3335 1.22,8.5795 3.522,12.2514 l 19.232,-24.8636 c 0.138,-0.1796 0.486,-0.1796 0.624,0 l 19.233,24.8646 c 2.302,-3.6721 3.523,-7.9185 3.523,-12.2524 0,-12.7396 -10.327,-23.0671 -23.067,-23.0671 z",transform:"matrix(1.4006354,0,0,1.4006354,-15690.065,2662.0533)"})]})]}),xu=()=>n.jsx("svg",{width:"16",height:"16",viewBox:"0 0 212 212",fill:"none",stroke:"currentColor",children:n.jsxs("g",{transform:"translate(6,6)",children:[n.jsx("path",{d:"M58 168 v-98 a50 50 0 0 1 50-50 h20",strokeWidth:"25"}),n.jsx("path",{d:"M58 168 v-30 a50 50 0 0 1 50-50 h20",strokeWidth:"25"}),n.jsx("circle",{cx:"142",cy:"20",r:"18",strokeWidth:"15"}),n.jsx("circle",{cx:"142",cy:"88",r:"18",strokeWidth:"15"}),n.jsx("circle",{cx:"58",cy:"180",r:"18",strokeWidth:"15"})]})}),Xn=h.div`
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top: 3px solid ${i.colors.accent};
  width: 1.2rem;
  height: 1.2rem;
  animation: spin 1s linear infinite;
  display: inline-block;
  vertical-align: middle;
  margin-right: 0.5rem;

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
`,ku=h.div`
  background-color: ${i.colors.background};
  color: ${i.colors.white};
  flex-grow: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  position: relative;
  transition: border-color 0.2s ease;

  ${e=>e.$isDragging&&`
    border: 3px dashed ${i.colors.accent};
    border-radius: 8px;
  `}
`,vu=h.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: ${e=>e.$isVisible?"flex":"none"};
  align-items: center;
  justify-content: center;
  z-index: 999;
  pointer-events: none;
`,_u=h.div`
  background-color: ${i.colors.backgroundLight};
  border: 3px dashed ${i.colors.accent};
  border-radius: 8px;
  padding: 2rem;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.text};
  text-align: center;
`,ju=h.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;

  @media (max-width: 640px) {
    padding: 1rem 0.5rem;
  }
`,$u=h.h1`
  font-size: ${i.fontSizes.h1};
  text-align: center;
  margin-bottom: 1rem;
`,Cu=h.p`
  font-size: ${i.fontSizes.lg};
  text-align: center;
  margin-bottom: 3rem;
  color: ${i.colors.textDark};
`,Su=h.div`
  display: flex;
  gap: 2rem;
  margin-bottom: 3rem;
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: 900px) {
    flex-direction: column;
    gap: 1.5rem;
  }
`,An=h.div`
  background-color: ${i.colors.backgroundLight};
  padding: 2rem;
  border-radius: 8px;
  border: 1px solid ${i.colors.border};
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;

  @media (max-width: 900px) {
    width: 100%;
    padding: 1.5rem 1rem;
  }

  @media (min-width: 901px) {
    max-width: 350px;
  }

  h2 {
    margin-top: 0;
    margin-bottom: 1rem;
  }

  p {
    color: ${i.colors.textDarker};
    margin-bottom: 1.5rem;
    flex-grow: 1;
  }
`,Eu=h.div`
  display: flex;
  gap: 0.5rem;
  width: 100%;
  min-width: 0;

  button {
    flex-shrink: 0;
  }
`,Ru=h.div`
  display: flex;
  align-items: stretch;
  flex: 1;
  min-width: 0;
  background-color: ${i.colors.backgroundLighter};
  border: 1px solid ${i.colors.border};
  border-radius: 6px;
  box-sizing: border-box;
  transition: border-color 0.15s ease-in-out;

  &:focus-within {
    border-color: ${i.colors.accent};
  }
`,Pu=h.div`
  position: relative;
  display: flex;
  align-items: center;
  flex-shrink: 0;
  user-select: none;
`,Iu=h.button`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  background: transparent;
  border: none;
  padding: 0 0.5rem 0 0.75rem;
  cursor: pointer;
  height: 100%;
  color: ${i.colors.white};

  transition: background-color 0.15s ease-in-out;
  border-top-left-radius: 5px;
  border-bottom-left-radius: 5px;

  &:hover {
    background-color: ${i.colors.buttonHover};
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  svg {
    width: 18px;
    height: 18px;
    display: block;
  }

  .material-symbols-outlined {
    font-size: 18px;
    color: ${i.colors.textDarker};
    display: block;
    margin-right: -0.15rem;
  }
`,Lu=h.div`
  width: 1px;
  background-color: ${i.colors.border};
  margin: 0.75rem 0;
  flex-shrink: 0;
`,Au=h.input`
  flex: 1;
  min-width: 0;
  background: transparent;
  border: none;
  padding: 1rem 1rem 1rem 0.5rem;
  color: ${i.colors.text};
  font-family: ${i.fonts.body};
  font-size: ${i.fontSizes.base};
  outline: none;

  &::selection {
    background-color: ${i.colors.accent};
    color: ${i.colors.white};
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
`,Du=h.div`
  position: absolute;
  top: 105%;
  left: 0;
  background-color: ${i.colors.backgroundLight};
  border: 1px solid ${i.colors.border};
  border-radius: 6px;
  padding: 0.25rem 0;
  min-width: 130px;
  z-index: 105;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
`,zu=h.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 0.75rem;
  font-size: ${i.fontSizes.bodySmall};
  color: ${({$active:e})=>e?i.colors.white:i.colors.textDark};
  background-color: ${({$active:e})=>e?i.colors.accent:"transparent"};
  cursor: pointer;

  &:hover,
  &:focus-visible {
    background-color: ${({$active:e})=>e?i.colors.accent:i.colors.backgroundLighter};
    color: ${i.colors.white};
  }

  svg {
    width: 16px;
    height: 16px;
    color: currentColor;
    display: block;
  }
`,Nu=h(we)`
  aspect-ratio: 1 / 1;
  padding: 1rem;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border-radius: 0 5px 5px 0;
  height: 100%;

  &:active {
    transform: none;
    outline: none;
  }

  svg,
  .material-symbols-outlined {
    display: block;
    font-size: 18px;
  }

  ${Xn} {
    margin-right: 0;
  }
`,Ou=h.input`
  display: none;
`,as=h.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
`,cs=h.div`
  background-color: ${i.colors.backgroundLight};
  border-radius: 8px;
  border: 1px solid ${i.colors.border};
  cursor: pointer;
  transition:
    transform 0.2s,
    box-shadow 0.2s;
  overflow: hidden;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  }
`,Mu=h.img`
  width: 100%;
  height: 150px;
  object-fit: contain;
  padding: 8px;
  box-sizing: border-box;
  background-color: ${i.colors.backgroundLighter};
`,ls=h.div`
  padding: 1rem;
  font-weight: ${i.fontWeights.semiBold};
  text-align: center;
`,Wu=h.div`
  width: 100%;
  height: 150px;
  padding: 8px;
  box-sizing: border-box;
  background-color: ${i.colors.backgroundLighter};
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }
`,Fu=h.div`
  width: 100%;
  height: 150px;
  box-sizing: border-box;
  background-color: ${i.colors.backgroundLighter};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${i.colors.textDarker};

  .material-symbols-outlined {
    font-size: 4rem;
  }
`,ds=[{value:"github",name:"GitHub",Icon:Pi},{value:"codeberg",name:"Codeberg",Icon:yu},{value:"forgejo",name:"Forgejo",Icon:xu}],Uu=e=>e==null?void 0:e.focus(),Tu=()=>{const e=At(),t=u.useMemo(()=>mu(e).flatMap(j=>j.options).filter(j=>j.label!=="Empty YAML configuration"),[e]),o=gu(e),r=Zn(),s=De(),[a,c]=u.useState(""),[d,p]=u.useState("github"),[l,g]=u.useState(!1),[m,b]=u.useState(!1),y=l||m,[x,f]=u.useState(!1),I=u.useRef(null),P=u.useRef(null),[E,R]=u.useState(!1),{name:C,Icon:O}=ds.find(({value:j})=>j===d),W=()=>{var j;(j=P.current)==null||j.focus(),R(!1)},L=j=>{p(j),W()},S=j=>{(j.key==="ArrowDown"||j.key==="ArrowUp")&&(j.preventDefault(),R(!0))},M=(j,Q)=>{if(j.key==="Tab"){W();return}const{previousElementSibling:ne,nextElementSibling:oe}=j.currentTarget;switch(j.key){case"ArrowDown":oe==null||oe.focus();break;case"ArrowUp":ne==null||ne.focus();break;case"Enter":case" ":L(Q);break;case"Escape":W();break;default:return}j.preventDefault()};u.useEffect(()=>{const j=Q=>{I.current&&!I.current.contains(Q.target)&&R(!1)};return document.addEventListener("mousedown",j),()=>document.removeEventListener("mousedown",j)},[]);const[D,k]=u.useState(!1),v=j=>{c(j),j.includes("github.com/")?p("github"):j.includes("codeberg.org/")?p("codeberg"):(j.startsWith("http://")||j.startsWith("https://")||j.includes("/")&&!j.includes("github.com/")&&!j.includes("codeberg.org/")&&j.split("/")[0].includes("."))&&p("forgejo")},{currentConflict:A,processInjectionsWithConflictResolution:U,handleConflictResolution:z,handleConflictCancel:F}=sn({setInjectionInput:j=>s==null?void 0:s.setInjectionInput(j),setConfigInput:j=>s==null?void 0:s.setConfigInput(j),generateNow:async(j,Q,ne)=>{s&&await s.generateNow(j,Q,ne)},getCurrentInjections:()=>(s==null?void 0:s.injectionInput)||[],onComplete:async()=>{f(!0)},setError:j=>s==null?void 0:s.setError(j)});u.useEffect(()=>{const j=new URLSearchParams(window.location.search),Q=j.has("github")||j.has("codeberg")||j.has("forgejo")||j.has("gitea");(x||Q)&&(s!=null&&s.configInput)&&(r("/"),f(!1))},[x,s==null?void 0:s.configInput,r]),u.useEffect(()=>{var j;(j=s==null?void 0:s.pruneDeletedConfigs)==null||j.call(s)},[s]);const K=async j=>{if(s){const Q=j===o;let ne="unknown";if(Q)ne="empty_configuration";else{const oe=t.find(re=>re.value===j);oe&&(ne=oe.label.toLowerCase().replace(/\s+/g,"_"))}G("example_loaded",{example_name:ne,is_empty:Q}),s.createNewConfig(j),await s.generateNow(j,s.injectionInput,{pointsonly:!1}),f(!0)}},Y=async j=>{if(s){const Q=s.configs.find(ne=>ne.id===j);Q&&(s.selectConfig(j),G("saved_config_loaded",{stored_configs_count:s.configs.length}),await s.generateNow(Q.config,s.injectionInput,{pointsonly:!1}),f(!0))}},V=[...(s==null?void 0:s.configs)||[]].sort((j,Q)=>new Date(Q.updatedAt).getTime()-new Date(j.updatedAt).getTime()).slice(0,4),T=async(j,Q,ne,oe,re=null,Se)=>{if(!s)throw new Error("Configuration context not available");const pe=Xs(j,Q,ne);await U(pe,oe,re,Se)},N=async(j,Q)=>{await z(j,Q)},Z=()=>{F(),g(!1),b(!1),s==null||s.setIsGenerating(!1)},J=()=>{if(!a||!s)return;const{setError:j,clearError:Q,setIsGenerating:ne}=s;b(!0),ne(!0),Q(),G("repo_loaded",{provider:d});const oe=ni(d,a);if("error"in oe){j(oe.error),b(!1),ne(!1);return}ei(oe.url).then(async re=>{if(s){re.rateLimitWarning&&j(re.rateLimitWarning);try{s.createNewConfig(re.config),await T(re.footprints,re.outlines,re.templates||[],re.config)}catch(Se){throw new Error(`Failed to process footprints: ${Se instanceof Error?Se.message:"Unknown error"}`)}}}).catch(re=>{j(`Failed to load from ${d==="github"?"GitHub":d==="codeberg"?"Codeberg":"Forgejo/Gitea"} repository: ${re.message}`),s==null||s.setInfo(null),b(!1),ne(!1)}).finally(()=>{b(!1)})},X=u.useRef(null),le=()=>{var j;(j=X.current)==null||j.click()},me=async j=>{if(!s)return;const{setError:Q,clearError:ne,setIsGenerating:oe}=s;g(!0),oe(!0),ne(),G("local_file_loaded",{file_type:ga(j.name),file_size:j.size});try{const re=await wu(j);s.createNewConfig(re.config),await T(re.footprints,re.outlines,re.templates||[],re.config)}catch(re){Q(`Failed to load local file: ${re instanceof Error?re.message:"Unknown error"}`),s.setInfo(null),g(!1),oe(!1)}finally{g(!1)}},ge=async j=>{var ne;const Q=(ne=j.target.files)==null?void 0:ne[0];Q&&(j.target.value="",await me(Q))},ze=j=>{j.preventDefault(),j.stopPropagation(),!y&&k(!0)},ve=j=>{j.preventDefault(),j.stopPropagation()},Ce=j=>{if(j.preventDefault(),j.stopPropagation(),y)return;const Q=j.currentTarget,ne=j.relatedTarget;(!ne||!Q.contains(ne))&&k(!1)},Ie=async j=>{if(j.preventDefault(),j.stopPropagation(),y)return;k(!1);const Q=Array.from(j.dataTransfer.files),ne=[".yaml",".yml",".json",".zip",".ekb"],oe=Q.find(re=>{const Se=re.name.toLowerCase();return ne.some(pe=>Se.endsWith(pe))});oe?await me(oe):Q.length>0&&s&&s.setError("Invalid file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb")};return n.jsxs(ku,{$isDragging:D,onDragEnter:ze,onDragOver:ve,onDragLeave:Ce,onDrop:Ie,"data-testid":"welcome-page-wrapper",children:[n.jsx(vu,{$isVisible:D,children:n.jsx(_u,{children:"Drop file here to load configuration"})}),A&&n.jsx(tn,{injectionName:A.name,injectionType:A.type,onResolve:N,onCancel:Z,"data-testid":"conflict-dialog"}),n.jsxs(ju,{children:[n.jsx($u,{children:"Ergogen Web UI"}),n.jsxs(Cu,{children:["A web-based interface for Ergogen, the ergonomic keyboard generator.",n.jsx("br",{}),"Start a new design below."]}),n.jsxs(Su,{children:[n.jsxs(An,{children:[n.jsx("h2",{children:"Start Fresh"}),n.jsx("p",{children:"Begin with a completely blank slate."}),n.jsx(we,{onClick:()=>K(o),"aria-label":"Start with empty configuration","data-testid":"empty-config-button",children:"Empty Configuration"})]}),n.jsxs(An,{children:[n.jsx("h2",{children:"From Local File"}),n.jsx("p",{children:"Load a configuration from your computer. Supports *.yaml, *.json, *.zip, and *.ekb files."}),n.jsx(Ou,{ref:X,type:"file",accept:".yaml,.yml,.json,.zip,.ekb",onChange:ge,disabled:y,"aria-label":"Select local file to load","data-testid":"local-file-input"}),n.jsx(we,{onClick:le,disabled:y,"aria-label":"Select local file to load","data-testid":"local-file-button",children:l?n.jsxs(n.Fragment,{children:[n.jsx(Xn,{})," Loading..."]}):"Choose File"})]}),n.jsxs(An,{children:[n.jsx("h2",{children:"From Repo"}),n.jsx("p",{children:'Link to a YAML config file on a Git provider (e.g. GitHub, Codeberg, Forgejo), or simply a repository name like "user/repo".'}),n.jsx(Eu,{children:n.jsxs(Ru,{children:[n.jsxs(Pu,{ref:I,children:[n.jsxs(Iu,{ref:P,type:"button",onClick:()=>R(!E),onKeyDown:S,disabled:y,"aria-label":`Repository provider source: ${C}`,"aria-haspopup":"listbox","aria-expanded":E,children:[n.jsx(O,{}),n.jsx("span",{className:"material-symbols-outlined",children:"arrow_drop_down"})]}),E&&n.jsx(Du,{role:"listbox","aria-label":"Repository provider source",children:ds.map(({value:j,name:Q,Icon:ne})=>n.jsxs(zu,{ref:j===d?Uu:void 0,role:"option","aria-selected":j===d,tabIndex:-1,$active:j===d,onClick:()=>L(j),onKeyDown:oe=>M(oe,j),children:[n.jsx(ne,{}),Q]},j))})]}),n.jsx(Lu,{}),n.jsx(Au,{placeholder:d==="forgejo"?"host/user/repo":"user/repo",value:a,onChange:j=>v(j.target.value),onKeyDown:j=>{j.key==="Enter"&&!y&&a.trim()!==""&&(j.preventDefault(),J())},disabled:y,"aria-label":"Repository URL or path","data-testid":"repo-input"}),n.jsx(Nu,{onClick:J,disabled:y||!a,"aria-label":"Load configuration from repository","data-testid":"repo-load-button",children:m?n.jsx(Xn,{}):n.jsx("span",{className:"material-symbols-outlined",style:{display:"block"},children:"cloud_download"})})]})})]})]}),V.length>0&&n.jsxs(n.Fragment,{children:[n.jsx("h2",{style:{textAlign:"center",marginBottom:"2rem",fontSize:i.fontSizes.h2},children:"Pick up where you left"}),n.jsx(as,{style:{marginBottom:"3rem"},children:V.map(j=>n.jsxs(cs,{onClick:()=>Y(j.id),"aria-label":`Load ${j.name} configuration`,"data-testid":`saved-config-${j.name.toLowerCase().replace(/\s+/g,"-")}`,children:[j.previewSvg?n.jsx(Wu,{dangerouslySetInnerHTML:{__html:j.previewSvg}}):n.jsx(Fu,{children:n.jsx("span",{className:"material-symbols-outlined",children:"keyboard_off"})}),n.jsx(ls,{children:j.name})]},j.id))})]}),t.length>0&&n.jsxs(n.Fragment,{children:[n.jsx("h2",{style:{textAlign:"center",marginBottom:"2rem",fontSize:i.fontSizes.h2},children:"Or start from an example"}),n.jsx(as,{children:t.map(j=>n.jsxs(cs,{onClick:()=>K(j.value),"aria-label":`Load ${j.label} example`,"data-testid":`example-${j.label.toLowerCase().replace(/\s+/g,"-")}`,children:[n.jsx(Mu,{src:`/images/previews/${j.label.toLowerCase().replace(/[\s()]/g,"_")}.svg`,alt:`${j.label} preview`}),n.jsx(ls,{children:j.label})]},j.label))})]})]})]})},Ii=({versionInfo:e,"data-testid":t})=>{const[o,r]=u.useState(!1),s=u.useRef(null),a=()=>{s.current&&clearTimeout(s.current),r(!0)},c=()=>{s.current=setTimeout(()=>{r(!1)},250)},d=()=>{s.current&&clearTimeout(s.current)},p=()=>{s.current=setTimeout(()=>{r(!1)},250)},l=g=>{g.stopPropagation(),r(m=>!m)};return u.useEffect(()=>{if(!o)return;const g=()=>{r(!1)};return window.addEventListener("click",g),()=>{window.removeEventListener("click",g)}},[o]),u.useEffect(()=>()=>{s.current&&clearTimeout(s.current)},[]),n.jsxs(Bu,{onMouseEnter:a,onMouseLeave:c,"data-testid":t,children:[n.jsx(Gu,{onClick:l,"data-testid":t&&`${t}-badge`,"aria-label":"Custom Ergogen version indicator",children:n.jsx("span",{className:"material-symbols-outlined",children:"science"})}),o&&n.jsxs(Vu,{onMouseEnter:d,onMouseLeave:p,onClick:g=>g.stopPropagation(),"data-testid":t&&`${t}-popover`,children:[n.jsx(Ku,{children:"Custom Ergogen Version"}),n.jsx(Hu,{children:"This website is running a custom version of Ergogen for development and preview purposes."}),n.jsxs(Ju,{href:e.url,target:"_blank",rel:"noopener noreferrer","data-testid":t&&`${t}-link`,children:[n.jsx("span",{children:e.label}),n.jsx("span",{className:"material-symbols-outlined open-icon",children:"open_in_new"})]})]})]})},Bu=h.span`
  position: relative;
  display: inline-flex;
  align-items: center;
  transform: translateY(-5px);
`,Gu=h.span`
  background-color: ${i.colors.accent};
  color: ${i.colors.white};
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  user-select: none;
  margin-left: 4px;
  width: 16px;
  height: 16px;
  line-height: 1;

  .material-symbols-outlined {
    font-size: 11px !important;
  }

  &:hover {
    background-color: ${i.colors.accentDark};
  }
`,Vu=h.div`
  position: absolute;
  top: 100%;
  left: 4px;
  margin-top: 6px;
  background-color: ${i.colors.backgroundLight};
  border: 1px solid ${i.colors.border};
  border-radius: 6px;
  padding: 10px 12px;
  width: 240px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
  z-index: 2000;
  display: flex;
  flex-direction: column;
  gap: 6px;
  cursor: default;
  text-align: left;
`,Ku=h.div`
  font-size: 12px;
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
`,Hu=h.div`
  font-size: 11px;
  color: ${i.colors.textDark};
  line-height: 1.4;
`,Ju=h.a`
  font-size: 11px;
  color: ${i.colors.accent};
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-top: 2px;
  font-weight: ${i.fontWeights.semiBold};
  align-self: flex-start;
  word-break: break-all;

  .open-icon {
    font-size: 11px !important;
  }

  &:hover {
    color: ${i.colors.accentDark};
    text-decoration: underline;
  }
`,qu=nn`
  0%   { box-shadow: 0 0 0 0   ${i.colors.accent}99; }
  70%  { box-shadow: 0 0 0 6px ${i.colors.accent}00; }
  100% { box-shadow: 0 0 0 0   ${i.colors.accent}00; }
`,Yu=nn`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,Xu=h.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0 10px;
  height: 28px;
  background-color: ${i.colors.backgroundLight};
  border: 1px solid ${i.colors.border};
  border-radius: 6px;
  color: ${i.colors.white};
  font-size: 11px;
  font-weight: ${i.fontWeights.semiBold};
  cursor: pointer;
  white-space: nowrap;
  animation: ${qu} ${e=>e.$isUpdating?"0.6s":"2s"}
    ease-out infinite;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease;

  .material-symbols-outlined {
    font-size: 14px !important;
    ${e=>e.$isUpdating&&Is`
        animation: ${Yu} 1s linear infinite;
      `}
  }

  &:hover {
    background-color: ${i.colors.backgroundLighter};
  }

  &:disabled {
    cursor: default;
    background-color: ${i.colors.backgroundLight};
    opacity: 0.95;
  }
`,Zu=({onClick:e,"data-testid":t})=>{const[o,r]=u.useState(!1),s=()=>{r(!0),e()};return n.jsxs(Xu,{onClick:s,disabled:o,$isUpdating:o,"aria-label":o?"Updating version...":"Update available — click to reload and apply","data-testid":t??"update-chip",children:[n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:o?"sync":"update"}),o?"Updating version...":"Update Available"]})},Qu=h.header`
  width: 100%;
  height: 3em;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1rem;
  background-color: ${i.colors.background};
  flex-shrink: 0;
  position: relative;
  z-index: 100;
  border-bottom: 1px solid ${i.colors.border};

  @media (max-width: 639px) {
    padding: 0 0.5rem;
    border-bottom: none;
  }
`,ep=h.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-direction: row;
  flex-grow: 1;
  min-width: 0;
  width: 100%;
`,tp=h.div`
  display: flex;
  align-items: center;
  gap: 10px;
`,np=h.div`
  display: flex;
  align-items: center;
  gap: 6px;
`,op=h.div`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
  display: flex;
  align-items: center;
  @media (max-width: 639px) {
    display: none;
  }
`,ln=h.button`
  background-color: transparent;
  transition:
    color 0.15s ease-in-out,
    background-color 0.15s ease-in-out,
    border-color 0.15s ease-in-out,
    box-shadow 0.15s ease-in-out;
  border: 1px solid ${i.colors.border};
  border-radius: 6px;
  color: ${i.colors.white};
  display: flex;
  align-items: center;
  padding: 8px 12px;
  text-decoration: none;
  cursor: pointer;
  font-size: ${i.fontSizes.bodySmall};
  line-height: 16px;
  gap: 6px;
  height: 34px;

  .material-symbols-outlined {
    font-size: ${i.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${i.colors.buttonHover};
  }
`,rp=h(ln)`
  flex-shrink: 0;
`,sp=h(ln)`
  background-color: ${i.colors.accent};
  border-color: ${i.colors.accent};

  &:hover {
    background-color: ${i.colors.accentDark};
    border-color: ${i.colors.accentDarker};
  }

  @media (max-width: 375px) {
    display: none;
  }
`,ip=h.span`
  @media (max-width: 510px) {
    display: none;
  }
`,us=h(ln)`
  @media (max-width: 475px) {
    display: none;
  }
`,ap=h(zs)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,cp=h.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,lp=({onUpdate:e})=>{const t=De(),o=Zn(),r=Ds(),{activeConfigId:s,activeConfigName:a,configs:c,isPreview:d,renameConfig:p,duplicateConfig:l,deleteConfig:g,savePreviewConfig:m}=t||{},[b,y]=u.useState(!1),[x,f]=u.useState(!1),[I,P]=u.useState(""),E=()=>{a&&s&&(P(a),f(!0))},R=z=>{z&&z.stopPropagation(),!(p&&s&&I.trim()&&!p(s,I.trim()))&&f(!1)},C=z=>{z&&z.stopPropagation(),f(!1)},O=z=>{z.key==="Enter"?R():z.key==="Escape"&&f(!1)},W=z=>{z.stopPropagation(),l&&s&&l(s)},L=z=>{z.stopPropagation(),s&&a&&g&&window.confirm(`Are you sure you want to delete "${a}"?`)&&(g(s),(c&&c.length<=1||s)&&o("/new"))},S=()=>{t==null||t.setShowSettings(!(t!=null&&t.showSettings))},M=()=>{t==null||t.setShowSettings(!1),t==null||t.selectConfig(null),o("/new")},D=Gn(t),k=()=>{var z,F,K;!(t!=null&&t.results)||!D||t!=null&&t.isGenerating||t!=null&&t.isJscadConverting||(G("archive_single_downloaded",{has_injections:!!((z=t.injectionInput)!=null&&z.length),injections_count:((F=t.injectionInput)==null?void 0:F.length)||0,stored_configs_count:((K=t.configs)==null?void 0:K.length)||0,source:"header"}),Si(t.results,D,t.injectionInput,t.debug,t.stlPreview))},v=()=>{var z,F;!t||!D||(G("share_button_clicked",{has_injections:!!((z=t.injectionInput)!=null&&z.length),injections_count:((F=t.injectionInput)==null?void 0:F.length)||0,source:"header"}),y(!0))},A=()=>{t==null||t.setShowSideNav(!(t!=null&&t.showSideNav))},U=u.useMemo(()=>to("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935"),[]);return n.jsxs(n.Fragment,{children:[b&&n.jsx(ji,{config:D,injections:(t==null?void 0:t.injectionInput)||[],onClose:()=>y(!1),"data-testid":"share-dialog"}),n.jsxs(Qu,{children:[n.jsxs(ep,{children:[n.jsx(rp,{onClick:A,"aria-label":t!=null&&t.showSideNav?"Hide navigation panel":"Show navigation panel","data-testid":"side-nav-toggle-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"side_navigation"})}),n.jsxs(np,{children:[n.jsx(ap,{to:"/","aria-label":"Go to home page","data-testid":"logo-button",children:n.jsx(cp,{src:"/ergogen.png",alt:"Ergogen logo"})}),n.jsxs(op,{children:["Ergogen",U.isCustom&&n.jsx(Ii,{versionInfo:U,"data-testid":"header-dev-chip"})]})]}),a&&n.jsxs(n.Fragment,{children:[n.jsx(up,{children:"/"}),n.jsxs(dp,{"data-testid":"header-active-config-name",$isEditing:x,onClick:!x&&!d?E:void 0,children:[d&&n.jsx(fp,{"data-testid":"header-shared-icon",children:n.jsx("span",{className:"material-symbols-outlined",children:"link"})}),x?n.jsxs(n.Fragment,{children:[n.jsx(pp,{type:"text",value:I,onChange:z=>P(z.target.value),onBlur:R,onKeyDown:O,autoFocus:!0,"data-testid":"header-config-name-input","aria-label":"Edit configuration name"}),n.jsxs(Dn,{className:"header-actions-always-visible",children:[n.jsx(Ct,{onMouseDown:z=>{z.preventDefault()},onClick:R,"aria-label":"Confirm rename","data-testid":"header-confirm-rename-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"check"})}),n.jsx(Ct,{onMouseDown:z=>{z.preventDefault()},onClick:C,"aria-label":"Cancel rename","data-testid":"header-cancel-rename-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]})]}):d?n.jsxs(n.Fragment,{children:[n.jsx(fs,{"data-testid":"header-config-name-text",children:a}),n.jsx(Dn,{className:"header-actions-always-visible",children:n.jsx(Ct,{onClick:z=>{z.stopPropagation(),m==null||m()},"aria-label":"Save preview configuration","data-testid":"header-save-preview-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"save"})})})]}):n.jsxs(n.Fragment,{children:[n.jsx(fs,{title:"Click to rename","data-testid":"header-config-name-text",children:a}),n.jsxs(Dn,{className:"header-actions-hover",children:[n.jsx(Ct,{onClick:E,"aria-label":"Rename configuration","data-testid":"header-rename-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),n.jsx(ps,{onClick:W,"aria-label":"Duplicate configuration","data-testid":"header-duplicate-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"content_copy"})}),n.jsx(ps,{onClick:L,"aria-label":"Delete configuration","data-testid":"header-delete-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"delete"})})]})]})]})]})]}),n.jsxs(tp,{children:[e&&n.jsx(Zu,{onClick:e,"data-testid":"header-update-chip"}),r.pathname==="/"&&n.jsxs(n.Fragment,{children:[n.jsxs(sp,{onClick:M,"aria-label":"Start new configuration","data-testid":"new-config-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"add_2"}),n.jsx(ip,{children:"New"})]}),n.jsx(us,{onClick:k,disabled:(t==null?void 0:t.isGenerating)||(t==null?void 0:t.isJscadConverting),"aria-label":"Download archive of all generated files","data-testid":"header-download-outputs-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"archive"})}),n.jsx(us,{onClick:v,disabled:!(t!=null&&t.configInput),"aria-label":"Share configuration","data-testid":"header-share-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"share"})})]}),r.pathname!=="/new"&&n.jsx(ln,{onClick:S,"aria-label":t!=null&&t.showSettings?"Hide settings panel":"Show settings panel","data-testid":"settings-button",children:n.jsx("span",{className:"material-symbols-outlined",children:t!=null&&t.showSettings?"keyboard_alt":"settings"})})]})]})]})},dp=h.div`
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  overflow: hidden;
  height: 34px;
  border-radius: 6px;
  padding: 0 8px;
  transition:
    background-color 0.15s ease-in-out,
    border-color 0.15s ease-in-out;
  cursor: ${e=>e.$isEditing?"default":"pointer"};
  border: 1px solid
    ${e=>e.$isEditing?i.colors.accent:"transparent"};
  background-color: ${e=>e.$isEditing?i.colors.backgroundLight:"transparent"};
  width: 220px;
  box-sizing: border-box;

  &:hover {
    background-color: ${e=>e.$isEditing?i.colors.backgroundLight:i.colors.buttonHover};
    .header-actions-hover {
      opacity: 1;
    }
  }

  @media (max-width: 767px) {
    width: 160px;
    border-color: ${e=>e.$isEditing?i.colors.accent:i.colors.border};
  }
`,Dn=h.div`
  display: flex;
  gap: 4px;
  opacity: 0;
  transition: opacity 0.15s ease-in-out;
  margin-left: 4px;

  &.header-actions-always-visible {
    opacity: 1;
  }

  @media (max-width: 1023px) {
    opacity: 1;
  }
`,Ct=h.button`
  background: none;
  border: none;
  color: ${i.colors.textDark};
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;

  .material-symbols-outlined {
    font-size: 16px !important;
  }

  &:hover {
    background-color: ${i.colors.buttonHover};
    color: ${i.colors.white};
  }
`,ps=h(Ct)`
  @media (max-width: 767px) {
    display: none;
  }
`,up=h.span`
  color: ${i.colors.textDark};
  font-size: ${i.fontSizes.sm};
  font-weight: ${i.fontWeights.semiBold};
  user-select: none;
  @media (max-width: 639px) {
    display: none;
  }
`,fs=h.span`
  font-size: ${i.fontSizes.bodySmall};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.text};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  user-select: none;
`,pp=h.input`
  background: transparent;
  border: none;
  color: ${i.colors.white};
  font-size: ${i.fontSizes.bodySmall};
  font-weight: ${i.fontWeights.semiBold};
  padding: 0;
  flex: 1;
  outline: none;
  height: 100%;
  min-width: 0;
`,fp=h.div`
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${i.colors.accent};
  color: ${i.colors.white};
  padding: 4px;
  border-radius: 4px;
  flex-shrink: 0;
  user-select: none;

  .material-symbols-outlined {
    font-size: 16px !important;
  }
`,hp=nn`
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(400%);
  }
`,mp=h.div`
  position: fixed;
  top: 45px;
  left: 0;
  right: 0;
  width: 100%;
  height: 3px;
  background-color: transparent;
  overflow: hidden;
  z-index: 1000;
`,gp=h.div`
  height: 100%;
  width: 25%;
  background-color: ${i.colors.accent};
  animation: ${hp} 1.5s ease-in-out infinite;
`,bp=({visible:e,"data-testid":t})=>e?n.jsx(mp,{role:"progressbar","aria-label":"Loading","data-testid":t,children:n.jsx(gp,{})}):null,Vt={info:{background:i.colors.info,text:i.colors.infoDark},warning:{background:i.colors.warning,text:i.colors.warningDark},error:{background:i.colors.error,text:i.colors.errorDark},success:{background:i.colors.success,text:i.colors.successDark}},kt=h.span.attrs({className:"material-symbols-outlined"})`
  font-size: ${i.fontSizes.iconLarge};
  margin-right: 1rem;
`,vt=h.div`
  display: flex;
  align-items: center;
  min-width: 0;
`,St=h.p`
  margin: 0;
  overflow-wrap: anywhere;

  /* A long message scrolls inside its banner, so the close button of every
     banner stays in view on a phone. */
  @media (max-width: 639px) {
    max-height: 8rem;
    overflow-y: auto;
  }
`,wp=h(St)`
  white-space: pre-line;
`,_t=h.div`
  flex-shrink: 0;
  padding: 1rem 1.5rem;
  border-radius: 4px;
  display: flex;
  align-items: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  color: ${({$type:e})=>Vt[e].text};
  background-color: ${({$type:e})=>Vt[e].background};
  border: 1px solid ${({$type:e})=>Vt[e].text};

  .material-symbols-outlined {
    color: ${({$type:e})=>Vt[e].text};
  }
`,yp=h.div`
  position: fixed;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1000;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
  max-width: 800px;
  padding: 0 1rem;

  /* On a phone the banners sit in the page flow, between the header and the
     page. They push the page down instead of covering the header or the
     sub-header, so every button stays reachable while a banner shows. They
     leave the stack (z-index: auto), so a dialog of z-index 1000 that the app
     mounts before them stays on top of them. */
  @media (max-width: 639px) {
    position: relative;
    z-index: auto;
    top: auto;
    left: auto;
    transform: none;
    max-width: none;
    flex-shrink: 0;
    max-height: 50%;
    overflow-y: auto;
    gap: 0.5rem;
    padding: 0 0.5rem;

    &:not(:empty) {
      padding-bottom: 0.5rem;
    }
  }
`,jt=h.button`
  background: none;
  border: none;
  color: inherit;
  font-size: ${i.fontSizes.h3};
  cursor: pointer;
  padding: 0;
  line-height: 1;
  margin-left: auto;
  padding-left: 1rem;
`,xp=()=>{const e=De();if(!e)return null;const{error:t,deprecationWarning:o,skippedWarning:r,routingWarning:s,info:a,clearError:c,clearWarning:d,clearSkippedWarning:p,clearRoutingWarning:l,clearInfo:g}=e;return n.jsxs(yp,{"data-testid":"banners-container",children:[a&&n.jsxs(_t,{$type:"info","data-testid":"info-banner",children:[n.jsxs(vt,{children:[n.jsx(kt,{children:"info"}),n.jsx(St,{children:a})]}),n.jsx(jt,{onClick:g,"aria-label":"Close info message","data-testid":"close-info-banner",children:"×"})]}),o&&n.jsxs(_t,{$type:"warning","data-testid":"warning-banner",children:[n.jsxs(vt,{children:[n.jsx(kt,{children:"warning"}),n.jsx(St,{children:o})]}),n.jsx(jt,{onClick:d,"aria-label":"Close warning message","data-testid":"close-warning-banner",children:"×"})]}),r&&n.jsxs(_t,{$type:"warning","data-testid":"skipped-injections-banner",children:[n.jsxs(vt,{children:[n.jsx(kt,{children:"warning"}),n.jsx(St,{children:r})]}),n.jsx(jt,{onClick:p,"aria-label":"Close feature warning message","data-testid":"close-skipped-banner",children:"×"})]}),s&&n.jsxs(_t,{$type:"warning",role:"status",children:[n.jsxs(vt,{children:[n.jsx(kt,{children:"warning"}),n.jsx(wp,{children:s})]}),n.jsx(jt,{type:"button",onClick:l,"aria-label":"Close autorouting message",children:"×"})]}),t&&n.jsxs(_t,{$type:"error","data-testid":"error-banner",children:[n.jsxs(vt,{children:[n.jsx(kt,{children:"error"}),n.jsx(St,{children:t})]}),n.jsx(jt,{onClick:c,"aria-label":"Close error message","data-testid":"close-error-banner",children:"×"})]})]})},kp=()=>n.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",fill:"currentColor",className:"bi bi-discord",viewBox:"0 0 16 16",children:n.jsx("path",{d:"M13.545 2.907a13.2 13.2 0 0 0-3.257-1.011.05.05 0 0 0-.052.025c-.141.25-.297.577-.406.833a12.2 12.2 0 0 0-3.658 0 8 8 0 0 0-.412-.833.05.05 0 0 0-.052-.025c-1.125.194-2.22.534-3.257 1.011a.04.04 0 0 0-.021.018C.356 6.024-.213 9.047.066 12.032q.003.022.021.037a13.3 13.3 0 0 0 3.995 2.02.05.05 0 0 0 .056-.019q.463-.63.818-1.329a.05.05 0 0 0-.01-.059l-.018-.011a9 9 0 0 1-1.248-.595.05.05 0 0 1-.02-.066l.015-.019q.127-.095.248-.195a.05.05 0 0 1 .051-.007c2.619 1.196 5.454 1.196 8.041 0a.05.05 0 0 1 .053.007q.121.1.248.195a.05.05 0 0 1-.004.085 8 8 0 0 1-1.249.594.05.05 0 0 0-.03.03.05.05 0 0 0 .003.041c.24.465.515.909.817 1.329a.05.05 0 0 0 .056.019 13.2 13.2 0 0 0 4.001-2.02.05.05 0 0 0 .021-.037c.334-3.451-.559-6.449-2.366-9.106a.03.03 0 0 0-.02-.019m-8.198 7.307c-.789 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.45.73 1.438 1.613 0 .888-.637 1.612-1.438 1.612m5.316 0c-.788 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.451.73 1.438 1.613 0 .888-.631 1.612-1.438 1.612"})}),hs=({label:e,version:t,url:o,isCustom:r=!1,"data-testid":s,devBadgeTestId:a})=>{const c=()=>{window.open(o,"_blank","noopener,noreferrer")};return n.jsxs(vp,{onClick:c,$hasDevBadge:r,"aria-label":`View ${e==="Ergogen"?"Ergogen":`Ergogen ${e}`} ${t} on GitHub`,"data-testid":s,children:[n.jsx(Pi,{}),n.jsxs(_p,{children:[n.jsx(jp,{children:e}),n.jsx($p,{$isCustom:r,children:t})]}),r&&n.jsx(Cp,{"data-testid":a,children:n.jsx(Sp,{children:"DEV"})})]})},vp=h.button`
  background-color: transparent;
  transition:
    color 0.15s ease-in-out,
    background-color 0.15s ease-in-out,
    border-color 0.15s ease-in-out,
    box-shadow 0.15s ease-in-out;
  border: 1px solid ${i.colors.border};
  border-radius: 6px;
  color: ${i.colors.white};
  display: flex;
  align-items: center;
  padding: 8px ${e=>e.$hasDevBadge?"22px":"10px"} 8px 10px;
  text-decoration: none;
  cursor: pointer;
  height: 34px;
  position: relative;
  flex: 0 0 auto;
  gap: 6px;

  svg {
    flex-shrink: 0;
    width: 16px;
    height: 16px;
  }

  &:hover {
    background-color: ${i.colors.buttonHover};
  }
`,_p=h.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  line-height: 1.1;
  min-width: 0;
`,jp=h.span`
  font-size: 10px;
  font-weight: ${i.fontWeights.bold};
  color: ${i.colors.white};
  white-space: nowrap;
`,$p=h.span`
  font-size: 8px;
  color: ${e=>e.$isCustom?i.colors.accent:i.colors.textDark};
  white-space: nowrap;
`,Cp=h.div`
  position: absolute;
  right: 0;
  top: 0;
  bottom: 0;
  width: 16px;
  background-color: ${i.colors.backgroundLighter};
  border-left: 1px solid ${i.colors.border};
  border-top-right-radius: 5px;
  border-bottom-right-radius: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
`,Sp=h.span`
  font-size: 8px;
  font-weight: ${i.fontWeights.bold};
  color: ${i.colors.accent};
  transform: rotate(-90deg);
  white-space: nowrap;
  line-height: 1;
`,Ep=({isOpen:e,onClose:t,"data-testid":o})=>{const r=u.useRef(e),[s,a]=u.useState(e),[c,d]=u.useState(360),p=u.useRef(!1),l=u.useRef(0),g=u.useRef(360),m=De(),b=Zn(),y=on.version,{configs:x,activeConfigId:f,isPreview:I,selectConfig:P,renameConfig:E,duplicateConfig:R,deleteConfig:C,setIsBulkDownloadOpen:O}=m||{},[W,L]=u.useState(""),[S,M]=u.useState(null),[D,k]=u.useState(""),v=u.useMemo(()=>{if(!x)return[];let N=x;if(W.trim()){const Z=W.toLowerCase().split(/\s+/).filter(Boolean);Z.length>0&&(N=x.filter(J=>{const X=J.name.toLowerCase();return Z.some(le=>X.includes(le))}))}return[...N].sort((Z,J)=>{const X=Z.updatedAt?new Date(Z.updatedAt).getTime():0,le=J.updatedAt?new Date(J.updatedAt).getTime():0;if(X!==le)return le-X;const me=Z.createdAt?new Date(Z.createdAt).getTime():0,ge=J.createdAt?new Date(J.createdAt).getTime():0;return me!==ge?ge-me:Z.name.localeCompare(J.name)})},[x,W]),A=()=>{P&&P(null),b("/new"),t()},U=()=>{G("bulk_download_dialog_opened",{stored_configs_count:(x==null?void 0:x.length)||0}),O&&O(!0),t()},z=N=>{P&&(P(N),b("/"),t())},F=(N,Z)=>{M(N),k(Z)},K=N=>{E&&D.trim()&&!E(N,D.trim())||M(null)},Y=N=>{R&&R(N)},se=(N,Z)=>{if(window.confirm(`Are you sure you want to delete "${Z}"?`)&&C){C(N);const J=f===N,X=x&&x.length<=1;!I&&(J||X)&&(b("/new"),t())}};u.useEffect(()=>{const N=r.current;e&&!N?a(!0):!e&&N&&a(!1),e||(M(null),p.current&&(p.current=!1,document.body.style.cursor="",document.body.style.userSelect="")),r.current=e},[e]),u.useEffect(()=>{if(!W.trim())return;const N=setTimeout(()=>{G("search_performed",{query_length:W.trim().length})},1e3);return()=>clearTimeout(N)},[W]),u.useEffect(()=>{const N=le=>{if(!p.current)return;const me=le.clientX-l.current,ge=g.current+me,ze=Math.min(600,window.innerWidth*.9),ve=Math.max(360,Math.min(ge,ze));d(ve)},Z=()=>{p.current&&(p.current=!1,document.body.style.cursor="",document.body.style.userSelect="")},J=le=>{if(!p.current)return;le.preventDefault();const ge=le.touches[0].clientX-l.current,ze=g.current+ge,ve=Math.min(600,window.innerWidth*.9),Ce=Math.max(360,Math.min(ze,ve));d(Ce)},X=()=>{p.current&&(p.current=!1,document.body.style.cursor="",document.body.style.userSelect="")};return window.addEventListener("mousemove",N),window.addEventListener("mouseup",Z),window.addEventListener("touchmove",J,{passive:!1}),window.addEventListener("touchend",X),window.addEventListener("touchcancel",X),()=>{window.removeEventListener("mousemove",N),window.removeEventListener("mouseup",Z),window.removeEventListener("touchmove",J),window.removeEventListener("touchend",X),window.removeEventListener("touchcancel",X),p.current&&(p.current=!1,document.body.style.cursor="",document.body.style.userSelect="")}},[]);const V=N=>{N.preventDefault(),N.stopPropagation(),p.current=!0,g.current=c,"touches"in N?l.current=N.touches[0].clientX:l.current=N.clientX,document.body.style.cursor="col-resize",document.body.style.userSelect="none"};u.useEffect(()=>{if(!e)return;const N=Z=>{Z.key==="Escape"&&t()};return window.addEventListener("keydown",N),()=>{window.removeEventListener("keydown",N)}},[e,t]);const T=u.useMemo(()=>to("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935"),[]);return u.useEffect(()=>(e?document.body.style.overflow="hidden":document.body.style.overflow="",()=>{document.body.style.overflow=""}),[e]),n.jsxs(n.Fragment,{children:[n.jsx(Rp,{"data-testid":o,onClick:t,$isOpen:e,$isOpening:s}),n.jsxs(Pp,{"data-testid":o&&`${o}-panel`,$isOpen:e,$isOpening:s,$width:c,onClick:N=>N.stopPropagation(),children:[n.jsx(tf,{onMouseDown:V,onTouchStart:V,"data-testid":o&&`${o}-resize-handle`}),n.jsxs(Ip,{children:[n.jsxs(Lp,{children:[n.jsx(Ap,{to:"/",onClick:t,"aria-label":"Go to home page","data-testid":"side-nav-logo-button",children:n.jsx(Dp,{src:"/ergogen.png",alt:"Ergogen logo"})}),n.jsxs(zp,{onClick:t,children:["Ergogen",T.isCustom&&n.jsx(Ii,{versionInfo:T,"data-testid":"sidebar-dev-chip"})]})]}),n.jsx(Np,{onClick:t,"data-testid":o&&`${o}-close`,"aria-label":"Close navigation panel",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),n.jsxs(Op,{children:[n.jsxs(Mp,{children:[n.jsxs(Wp,{onClick:A,"aria-label":"New","data-testid":"side-nav-new-config-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"add"}),n.jsx("span",{children:"New"})]}),x&&x.length>0&&n.jsxs(Fp,{onClick:U,"aria-label":"Download All","data-testid":"side-nav-download-all-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"download"}),n.jsx("span",{children:"Download All"})]})]}),n.jsxs(Up,{children:[n.jsx("span",{className:"material-symbols-outlined search-icon",children:"search"}),n.jsx(Tp,{type:"text",placeholder:"Search configurations...",value:W,onChange:N=>L(N.target.value),"aria-label":"Search configurations"}),W&&n.jsx(Bp,{onClick:()=>L(""),children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),n.jsxs(Gp,{children:[n.jsx("span",{children:"Saved Configurations"}),n.jsx(Vp,{children:v.length})]}),n.jsxs(Kp,{children:[v.map(N=>{const Z=!I&&N.id===f,J=S===N.id;return n.jsx(Hp,{$isActive:Z,"data-testid":`config-item-${N.id}`,children:J?n.jsxs(Yp,{onSubmit:X=>{X.preventDefault(),K(N.id)},children:[n.jsx(Xp,{type:"text",value:D,onChange:X=>k(X.target.value),autoFocus:!0,"aria-label":"Rename input"}),n.jsx(ms,{type:"submit","aria-label":"Save name",children:n.jsx("span",{className:"material-symbols-outlined",children:"check"})}),n.jsx(ms,{type:"button",onClick:()=>M(null),"aria-label":"Cancel rename",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}):n.jsxs(n.Fragment,{children:[n.jsxs(Jp,{onClick:()=>z(N.id),$isActive:Z,title:N.name,children:[n.jsx("span",{className:"material-symbols-outlined",children:"description"}),n.jsx("span",{className:"config-title-text",children:N.name})]}),n.jsxs(qp,{$isActive:Z,children:[n.jsx(zn,{onClick:()=>F(N.id,N.name),"aria-label":`Rename configuration ${N.name}`,children:n.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),n.jsx(zn,{onClick:()=>Y(N.id),"aria-label":`Duplicate configuration ${N.name}`,children:n.jsx("span",{className:"material-symbols-outlined",children:"content_copy"})}),n.jsx(zn,{onClick:()=>se(N.id,N.name),"aria-label":`Delete configuration ${N.name}`,children:n.jsx("span",{className:"material-symbols-outlined",children:"delete"})})]})]})},N.id)}),v.length===0&&n.jsx(Zp,{children:"No configurations found"})]})]}),n.jsx(Qp,{children:n.jsxs(ef,{children:[n.jsxs(gs,{onClick:()=>{window.open("https://docs.ergogen.xyz/","_blank","noopener,noreferrer")},"aria-label":"Open documentation","data-testid":"side-nav-docs-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"description"}),n.jsx("span",{children:"Docs"})]}),n.jsx(gs,{onClick:()=>{window.open("https://discord.ergogen.xyz","_blank","noopener,noreferrer")},"aria-label":"Join the Discord community","data-testid":"side-nav-discord-button",children:n.jsx(kp,{})}),n.jsx(hs,{label:"Web UI",version:y,url:"https://github.com/ceoloide/ergogen-gui","data-testid":"side-nav-gui-version-button"}),n.jsx(hs,{label:"Ergogen",version:T.displayText,url:T.url,isCustom:T.isCustom,"data-testid":"side-nav-ergogen-version-button",devBadgeTestId:"side-nav-ergogen-dev-badge"})]})})]})]})},Rp=h.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.7);
  z-index: 999;
  opacity: ${e=>e.$isOpen?1:0};
  transition: opacity ${e=>e.$isOpening?"0.2s":"0.1s"}
    ease-in-out;
  pointer-events: ${e=>e.$isOpen?"auto":"none"};
`,Pp=h.div`
  position: fixed;
  top: 0;
  left: 0;
  height: 100%;
  width: ${e=>e.$width}px;
  max-width: min(600px, 90vw);
  background-color: ${i.colors.backgroundLight};
  border-right: 1px solid ${i.colors.border};
  box-shadow: ${e=>e.$isOpen?"4px 0 20px rgba(0, 0, 0, 0.5)":"none"};
  z-index: 1000;
  display: flex;
  flex-direction: column;
  transform: translateX(${e=>e.$isOpen?"0":"-100%"});
  transition:
    transform ${e=>e.$isOpening?"0.2s":"0.1s"} ease-in-out,
    box-shadow ${e=>e.$isOpening?"0.2s":"0.1s"} ease-in-out;

  @media (max-width: 639px) {
    width: 100%;
    max-width: 100%;
  }
`,Ip=h.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1rem;
  height: 3em;
  flex-shrink: 0;
  position: relative;
  z-index: 10;
`,Lp=h.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1;
  min-width: 0;
`,Ap=h(zs)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,Dp=h.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,zp=h.div`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
  cursor: pointer;
  display: flex;
  align-items: center;
`,Np=h.button`
  background: none;
  border: none;
  color: ${i.colors.textDark};
  cursor: pointer;
  padding: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  transition:
    background-color 0.15s ease-in-out,
    color 0.15s ease-in-out;
  flex-shrink: 0;

  .material-symbols-outlined {
    font-size: ${i.fontSizes.iconLarge};
  }

  &:hover {
    background-color: ${i.colors.buttonHover};
    color: ${i.colors.text};
  }
`,Op=h.div`
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
`,Mp=h.div`
  display: flex;
  gap: 10px;
  margin-bottom: 1rem;
  flex-shrink: 0;
`,Wp=h.button`
  flex: 1;
  background-color: ${i.colors.accent};
  color: ${i.colors.white};
  border: none;
  border-radius: 6px;
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: ${i.fontSizes.bodySmall};
  font-weight: ${i.fontWeights.regular};
  cursor: pointer;
  transition: background-color 0.15s ease-in-out;
  padding: 0 6px;

  .material-symbols-outlined {
    font-size: 20px;
  }

  &:hover {
    background-color: ${i.colors.accentDark};
  }
`,Fp=h.button`
  flex: 1;
  background-color: transparent;
  color: ${i.colors.white};
  border: 1px solid ${i.colors.border};
  border-radius: 6px;
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: ${i.fontSizes.bodySmall};
  font-weight: ${i.fontWeights.regular};
  cursor: pointer;
  transition: background-color 0.15s ease-in-out;
  padding: 0 6px;

  .material-symbols-outlined {
    font-size: 20px;
  }

  &:hover {
    background-color: ${i.colors.buttonHover};
  }
`,Up=h.div`
  position: relative;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  flex-shrink: 0;

  .search-icon {
    position: absolute;
    left: 8px;
    color: ${i.colors.textDark};
    pointer-events: none;
    font-size: 18px;
  }
`,Tp=h.input`
  width: 100%;
  background-color: ${i.colors.backgroundLighter};
  border: 1px solid ${i.colors.border};
  border-radius: 6px;
  height: 36px;
  padding: 0 34px;
  color: ${i.colors.white};
  font-size: ${i.fontSizes.bodySmall};

  &:focus {
    outline: none;
    border-color: ${i.colors.accent};
  }
`,Bp=h.button`
  position: absolute;
  right: 8px;
  background: none;
  border: none;
  color: ${i.colors.textDark};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;

  .material-symbols-outlined {
    font-size: 16px;
  }

  &:hover {
    color: ${i.colors.white};
  }
`,Gp=h.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.5rem;
  font-size: ${i.fontSizes.bodySmall};
  color: ${i.colors.textDark};
  font-weight: ${i.fontWeights.semiBold};
  text-transform: uppercase;
  letter-spacing: 0.5px;
  flex-shrink: 0;
`,Vp=h.span`
  background-color: ${i.colors.border};
  color: ${i.colors.white};
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 10px;
  font-weight: ${i.fontWeights.semiBold};
`,Kp=h.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow-y: auto;
  flex: 1;
`,Hp=h.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-radius: 6px;
  background-color: transparent;
  border: 1px solid
    ${e=>e.$isActive?i.colors.accent:"transparent"};
  padding: 2px 6px;
  height: 38px;
  min-width: 0;
  flex-shrink: 0;

  &:hover {
    background-color: ${i.colors.buttonHover};

    /* Show action buttons on hover */
    .item-actions-hover {
      opacity: 1;
    }
  }
`,Jp=h.button`
  flex: 1;
  background: none;
  border: none;
  display: flex;
  align-items: center;
  gap: 8px;
  color: ${e=>e.$isActive?i.colors.white:i.colors.textDark};
  font-weight: ${e=>e.$isActive?i.fontWeights.semiBold:i.fontWeights.regular};
  font-size: ${i.fontSizes.bodySmall};
  text-align: left;
  cursor: pointer;
  min-width: 0;
  padding: 0;
  height: 100%;

  .material-symbols-outlined {
    font-size: 18px;
    color: ${e=>e.$isActive?i.colors.accent:i.colors.textDark};
  }

  .config-title-text {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &:hover {
    color: ${i.colors.white};
  }
`,qp=h.div.attrs({className:"item-actions-hover"})`
  display: flex;
  gap: 4px;
  opacity: ${e=>e.$isActive?1:0};
  transition: opacity 0.15s ease-in-out;

  @media (max-width: 1023px) {
    opacity: 1;
  }
`,zn=h.button`
  background: none;
  border: none;
  color: ${i.colors.textDark};
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;

  .material-symbols-outlined {
    font-size: 16px;
  }

  &:hover {
    background-color: ${i.colors.border};
    color: ${i.colors.white};
  }
`,Yp=h.form`
  display: flex;
  align-items: center;
  gap: 4px;
  width: 100%;
  height: 100%;
`,Xp=h.input`
  flex: 1;
  background: transparent;
  border: none;
  height: 100%;
  padding: 0;
  color: ${i.colors.white};
  font-size: ${i.fontSizes.bodySmall};
  font-weight: ${i.fontWeights.semiBold};

  &:focus {
    outline: none;
  }
`,ms=h.button`
  background: none;
  border: none;
  color: ${i.colors.textDark};
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;

  .material-symbols-outlined {
    font-size: 18px;
  }

  &:hover {
    color: ${i.colors.white};
  }
`,Zp=h.div`
  text-align: center;
  color: ${i.colors.textDark};
  font-size: ${i.fontSizes.bodySmall};
  margin-top: 2rem;
  font-style: italic;
`,Qp=h.div`
  padding: 8px 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
`,ef=h.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  width: 100%;
`,gs=h.button`
  background-color: transparent;
  transition:
    color 0.15s ease-in-out,
    background-color 0.15s ease-in-out,
    border-color 0.15s ease-in-out,
    box-shadow 0.15s ease-in-out;
  border: 1px solid ${i.colors.border};
  border-radius: 6px;
  color: ${i.colors.white};
  display: flex;
  align-items: center;
  padding: 8px 12px;
  text-decoration: none;
  cursor: pointer;
  font-size: ${i.fontSizes.bodySmall};
  line-height: 16px;
  gap: 6px;
  height: 34px;

  .material-symbols-outlined {
    font-size: ${i.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${i.colors.buttonHover};
  }
`,tf=h.div`
  position: absolute;
  top: 0;
  right: 0;
  width: 4px;
  height: 100%;
  cursor: col-resize;
  z-index: 1001;
  background-color: transparent;
  transition: background-color 0.15s ease-in-out;

  &:hover {
    background-color: ${i.colors.accent};
  }

  @media (max-width: 639px) {
    display: none;
  }
`,Li=3e4,nf=e=>{try{const t=JSON.parse(e);if(t&&typeof t=="object")return t}catch{try{const t=ke.load(e);if(t&&typeof t=="object")return t}catch{return e}}return e},of=(e,t,o,r,s,a)=>new Promise((c,d)=>{if(s()){d(new Error("Aborted"));return}const p=eo();if(!p){d(new Error("Failed to create Ergogen worker"));return}r.add(p);let l=!1;const g=()=>{l||(l=!0,m(),d(new Error("Aborted")))},m=()=>{clearTimeout(b),a==null||a.removeEventListener("abort",g),p.terminate(),r.delete(p)};a==null||a.addEventListener("abort",g,{once:!0});const b=setTimeout(()=>{l||(l=!0,m(),d(new Error("Compilation timed out")))},Li);p.onmessage=x=>{if(l)return;const f=x.data;f.type==="error"?(l=!0,m(),d(new Error(f.error))):f.type==="success"&&(l=!0,m(),c(f.results))},p.onerror=x=>{l||(l=!0,m(),d(x))};const y={type:"generate",inputConfig:nf(e),injectionInput:t,requestId:`export-compile-${Date.now()}`,options:{debug:o}};p.postMessage(y)}),rf=(e,t,o,r)=>new Promise(s=>{if(o()||!e.cases||Object.keys(e.cases).length===0){s(e);return}const a=Ms();if(!a){s(e);return}t.add(a);let c=!1;const d=()=>{c||(c=!0,p(),s(e))},p=()=>{clearTimeout(l),r==null||r.removeEventListener("abort",d),a.terminate(),t.delete(a)};r==null||r.addEventListener("abort",d,{once:!0});const l=setTimeout(()=>{c||(c=!0,p(),s(e))},Li);a.onmessage=g=>{if(c)return;const m=g.data;m.type==="success"?(c=!0,p(),s(m.results)):m.type==="error"&&(c=!0,p(),s(e))},a.onerror=()=>{c||(c=!0,p(),s(e))},a.postMessage({type:"batch_jscad_to_stl",results:e,configVersion:0})}),sf=async(e,t,o,r,s)=>{const a=ro(o),c={...t},d=[];for(const[p,l]of Object.entries(e)){if(s())break;const g=Object.values(c).find(b=>b.sourceName===p);if(g&&di(g,e,a)==="fresh"||!ii(p,c,l))continue;const m=ci(p,Object.keys(e),c,{});try{const b=await r(l);if(b.pcb===l)continue;c[m]={sourceName:p,routedName:m,pcb:b.pcb,dsn:b.dsn,ses:b.ses,sourcePcb:l,settingsKey:a,status:b.status,unrouted:b.unrouted,stoppedBy:b.stoppedBy,durationMs:b.durationMs}}catch(b){if(s())break;if(b instanceof Ae&&b.reason==="no_nets")continue;d.push({routedName:m,message:b instanceof Error?b.message:String(b)})}}return{entries:c,failures:d}},af=async(e,t,o,r,s,a,c,d={})=>{var D,k;const p=new Qn,l=new Set,g=()=>{var v;return c()||((v=d.signal)==null?void 0:v.aborted)===!0};if(s){for(let v=0;v<e.length;v++){if(g())return;const A=e[v];a(v,e.length,A.name);const U=ts(l,A.name);p.file(`${U}.yaml`,A.config)}if(t&&t.length>0){if(g())return;Jn(p,t)}return g()?void 0:(a(e.length,e.length,"Creating ZIP..."),await qn(p,"ergogen-config-all"),{succeededCount:e.length,failedCount:0})}const m=hi(t),b=e.map(v=>({configRecord:v,folderName:ts(l,v.name)})),y=new Set,x=new AbortController,f=()=>x.abort();(D=d.signal)==null||D.addEventListener("abort",f,{once:!0});const I=Ht(d.settings);let P,E=Promise.resolve();const R=v=>{const A=E.then(()=>{if(g())throw new Error("Aborted");return P??(P=oi()),P.routePcb(v,{settings:I,signal:x.signal})});return E=A.catch(()=>{}),A},C=new Set;let O=0,W=0,L=0;const S=Math.min(4,navigator.hardwareConcurrency||2),M=async({configRecord:v,folderName:A})=>{var z,F;if(g())return;C.add(v.name),a(O,e.length,Array.from(C).join(", "));const U=p.folder(A);if(!U){C.delete(v.name),O++,a(O,e.length,Array.from(C).join(", "));return}try{const K=await of(v.config,m,o,y,g,x.signal);let Y=K;if(r&&K.cases&&Object.keys(K.cases).length>0&&(Y=await rf(K,y,g,x.signal)),g())return;const se=v.id!==void 0&&((z=d.existingRoutedByConfigId)==null?void 0:z[v.id])||{},{entries:V,failures:T}=d.autorouteUnrouted?await sf(Y.pcbs??{},se,I,R,g):{entries:se,failures:[]};if(g())return;U.file("config.yaml",v.config);const N=U.folder("outputs");if(N){Ci(N,v.config,li(Y,V).results??Y,o,r);for(const{routedName:Z,message:J}of T)(F=N.folder("pcbs"))==null||F.file(`${Z}.error.txt`,`Autorouting failed: ${J}`)}t&&t.length>0&&Jn(U,t),W++}catch(K){if(g())return;L++,console.error(`Failed to compile config ${v.name}:`,K),U.file("config.yaml",v.config),U.file("error.txt",`Compilation failed: ${K instanceof Error?K.message:String(K)}`)}finally{C.delete(v.name),O++,g()||a(O,e.length,Array.from(C).join(", "))}};try{const v=[...b],A=[],U=async()=>{if(g()||v.length===0)return;const z=v.shift();await M(z),await U()};for(let z=0;z<Math.min(S,v.length);z++)A.push(U());if(await Promise.all(A),g()){y.forEach(z=>z.terminate()),y.clear();return}return a(e.length,e.length,"Creating ZIP..."),await qn(p,"ergogen-export-all"),{succeededCount:W,failedCount:L}}finally{f(),(k=d.signal)==null||k.removeEventListener("abort",f),y.forEach(v=>v.terminate()),y.clear()}},cf=({isOpen:e,configs:t,injections:o,debug:r=!1,stlPreview:s,onClose:a,autorouting:c=!1,isPreview:d=!1,activeConfigId:p,routedPcbs:l,autoroutingSettings:g,"data-testid":m})=>{const[b,y]=u.useState(new Set),[x,f]=u.useState(!0),[I,P]=u.useState(!1),[E,R]=u.useState(!1),[C,O]=u.useState(0),[W,L]=u.useState(""),S=u.useRef(!1),M=u.useRef(null),D=u.useRef(t);if(D.current=t,u.useEffect(()=>(e&&(y(new Set(D.current.map(F=>F.id))),R(!1),O(0),L(""),S.current=!1),()=>{var F;S.current=!0,(F=M.current)==null||F.abort()}),[e]),!e)return null;const k=F=>{y(F?new Set(t.map(K=>K.id)):new Set)},v=(F,K)=>{const Y=new Set(b);K?Y.add(F):Y.delete(F),y(Y)},A=async()=>{if(b.size===0)return;R(!0),O(0),L(""),S.current=!1;const F=new AbortController;M.current=F;const K=t.filter(Y=>b.has(Y.id));G("bulk_download_started",{selected_configs_count:b.size,only_configs:x});try{const Y=c&&!x&&!d?await pi(K.map(({id:V})=>V)):void 0;if(F.signal.aborted)return;Y&&p&&b.has(p)&&l&&(Y[p]={...Y[p],...l});const se=await af(K,o,r,s,x,(V,T,N)=>{F.signal.aborted||(O(V),L(N))},()=>S.current,{existingRoutedByConfigId:Y,autorouteUnrouted:c&&I,settings:g,signal:F.signal});F.signal.aborted||(se&&se.succeededCount===0&&se.failedCount>0?G("bulk_download_failed",{selected_configs_count:b.size,failed_configs_count:se.failedCount,only_configs:x,failure_reason:"all_configs_failed"}):se&&se.failedCount>0?G("bulk_download_partial",{selected_configs_count:b.size,failed_configs_count:se.failedCount,only_configs:x}):G("bulk_download_completed",{selected_configs_count:b.size,only_configs:x}))}catch(Y){F.signal.aborted||(console.error("Error during bulk download:",Y),G("bulk_download_failed",{selected_configs_count:b.size,only_configs:x,failure_reason:"export_threw",...Y instanceof Ws?{error_code:Y.code}:{}}))}finally{F.signal.aborted||a()}},U=()=>{var F;E&&!S.current&&G("bulk_download_cancelled",{selected_configs_count:b.size,completed_configs_count:C,only_configs:x}),S.current=!0,(F=M.current)==null||F.abort(),a()},z=b.size>0?C/b.size*100:0;return n.jsx(lf,{"data-testid":m,children:n.jsxs(df,{"data-testid":m&&`${m}-box`,children:[n.jsx(uf,{children:"Download Configurations"}),E?n.jsxs(n.Fragment,{children:[n.jsxs(yf,{children:[n.jsx(xf,{children:n.jsx(kf,{style:{width:`${z}%`}})}),n.jsxs(vf,{children:[n.jsx(_f,{children:W?W.includes(", ")?n.jsxs("div",{children:["Generating:",n.jsx(jf,{children:W.split(", ").map(F=>n.jsx("li",{children:F},F))})]}):n.jsxs($s,{children:["Generating ",W]}):n.jsx($s,{children:"Preparing..."})}),n.jsxs($f,{children:[C," / ",b.size]})]})]}),n.jsx(js,{children:n.jsx(Cf,{onClick:U,size:"medium",children:"Cancel"})})]}):n.jsxs(n.Fragment,{children:[n.jsx(ff,{children:t.map(F=>{const K=b.has(F.id);return n.jsx(hf,{children:n.jsxs(Ai,{htmlFor:`bulk-check-${F.id}`,children:[n.jsx(gf,{id:`bulk-check-${F.id}`,checked:K,onChange:Y=>v(F.id,Y.target.checked)}),n.jsx(bf,{$checked:K}),n.jsx(mf,{children:F.name})]})},F.id)})}),n.jsxs(pf,{children:[n.jsx(bs,{onClick:()=>k(!0),children:"Select All"}),n.jsx(bs,{onClick:()=>k(!1),children:"Deselect All"})]}),n.jsxs(ws,{children:[n.jsx(ys,{children:"Only download configs"}),n.jsxs(xs,{$checked:x,htmlFor:"only-configs-switch",children:[n.jsx(ks,{type:"checkbox",id:"only-configs-switch",checked:x,onChange:F=>f(F.target.checked)}),n.jsx(vs,{$checked:x}),n.jsx(_s,{$checked:x})]})]}),c&&!x&&n.jsxs(ws,{children:[n.jsx(ys,{id:"autoroute-pcbs-label",children:"Autoroute PCBs"}),n.jsxs(xs,{$checked:I,htmlFor:"autoroute-pcbs-switch",children:[n.jsx(ks,{type:"checkbox",role:"switch",id:"autoroute-pcbs-switch","aria-labelledby":"autoroute-pcbs-label",checked:I,onChange:F=>P(F.target.checked)}),n.jsx(vs,{$checked:I}),n.jsx(_s,{$checked:I})]})]}),!x&&n.jsxs(wf,{children:[n.jsx("span",{className:"material-symbols-outlined",children:"warning"}),n.jsxs("span",{children:["Warning: Exporting generated outputs for multiple configurations may take a long time depending on the number of selected configurations, their complexity, and CPU speed.",c&&I&&" Autorouting can take several minutes per board."]})]}),n.jsxs(js,{children:[n.jsx(Di,{onClick:U,size:"medium",children:"Cancel"}),n.jsxs(we,{onClick:A,disabled:b.size===0,size:"medium",children:["Download (",b.size,")"]})]})]})]})})},lf=h.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`,df=h.div`
  background-color: ${i.colors.backgroundLight};
  border: 1px solid ${i.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,uf=h.h2`
  margin: 0 0 1rem 0;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.text};
`,pf=h.div`
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 1.5rem;
`,bs=h.button`
  background: none;
  border: none;
  color: ${i.colors.textDark};
  font-size: 11px;
  font-weight: ${i.fontWeights.regular};
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s ease;

  &:hover {
    background-color: ${i.colors.border};
    color: ${i.colors.white};
  }
`,ff=h.div`
  border: 1px solid ${i.colors.border};
  background-color: ${i.colors.background};
  border-radius: 6px;
  padding: 0.5rem;
  max-height: 200px;
  overflow-y: auto;
  margin-bottom: 0.5rem;
  display: flex;
  flex-direction: column;
  gap: 6px;
`,hf=h.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,mf=h.span`
  color: ${i.colors.text};
  font-size: 13px;
  user-select: none;
`,Ai=h.label`
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  width: 100%;
  padding: 4px 0;
`,gf=h.input.attrs({type:"checkbox"})`
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;
`,bf=h.div`
  width: 16px;
  height: 16px;
  background-color: ${e=>e.$checked?i.colors.accent:"transparent"};
  border: 2px solid
    ${e=>e.$checked?i.colors.accent:i.colors.border};
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s ease;
  flex-shrink: 0;

  &::after {
    content: '';
    display: ${e=>e.$checked?"block":"none"};
    width: 3px;
    height: 6px;
    border: solid ${i.colors.white};
    border-width: 0 2px 2px 0;
    transform: rotate(45deg) translate(-0.5px, -1px);
  }

  ${Ai}:hover & {
    border-color: ${i.colors.accent};
  }
`,ws=h.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  margin-bottom: 1rem;
`,ys=h.span`
  color: ${i.colors.text};
  font-size: ${i.fontSizes.base};
  user-select: none;
`,xs=h.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: pointer;
`,ks=h.input`
  opacity: 0;
  width: 0;
  height: 0;
`,vs=h.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?i.colors.accent:i.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,_s=h.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?"18px":"2px"};
  width: 16px;
  height: 16px;
  background-color: ${i.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,wf=h.div`
  background-color: ${i.colors.warning};
  border: 1px solid ${i.colors.warningDark};
  border-radius: 6px;
  padding: 10px 12px;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  color: ${i.colors.warningDark};
  font-size: 13px;
  line-height: 1.4;

  .material-symbols-outlined {
    font-size: 18px;
    flex-shrink: 0;
    margin-top: 1px;
    color: ${i.colors.warningDark};
  }
`,js=h.div`
  display: flex;
  gap: 0.75rem;
  justify-content: flex-end;
  margin-top: auto;
`,yf=h.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 1.5rem;
`,xf=h.div`
  background-color: ${i.colors.border};
  height: 8px;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 8px;
  width: 100%;
`,kf=h.div`
  background-color: ${i.colors.accent};
  height: 100%;
  transition: width 0.15s ease-out;
`,vf=h.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
`,_f=h.div`
  color: ${i.colors.text};
  max-width: 80%;
`,$s=h.span`
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,jf=h.ul`
  margin: 4px 0 0 16px;
  padding: 0;
  list-style-type: disc;
  color: ${i.colors.textDark};
  font-size: 13px;
  text-align: left;
  max-height: 80px;
  overflow-y: auto;

  li {
    margin-bottom: 2px;
  }
`,$f=h.span`
  color: ${i.colors.textDark};
  font-weight: ${i.fontWeights.semiBold};
`,Di=h(we)`
  background-color: ${i.colors.backgroundLighter};
  color: ${i.colors.textDark};

  &:hover {
    background-color: ${i.colors.buttonHover};
  }
`,Cf=h(Di)`
  width: 100%;
`;function Sf(){return!!(window.location.hostname==="localhost"||window.location.hostname==="[::1]"||window.location.hostname.match(/^127(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}$/))}function Ef(e,t,o){e.addEventListener("statechange",()=>{var r,s;e.state==="installed"&&(navigator.serviceWorker.controller?(console.log("[SW] New content is available. Will be used when all existing tabs are closed or you reload."),(r=o==null?void 0:o.onUpdate)==null||r.call(o,t)):(console.log("[SW] Content is cached for offline use."),(s=o==null?void 0:o.onSuccess)==null||s.call(o,t)))})}async function zi(e,t){var o;try{const r=await navigator.serviceWorker.register(e);let s=null;const a=c=>{c===null||c===s||(s=c,Ef(c,r,t))};r.addEventListener("updatefound",()=>a(r.installing)),r.waiting&&navigator.serviceWorker.controller?(o=t==null?void 0:t.onUpdate)==null||o.call(t,r):a(r.installing)}catch(r){console.error("[SW] Error during service worker registration:",r)}}async function Rf(e,t){try{const o=await fetch(e,{headers:{"Service-Worker":"script"}}),r=o.headers.get("content-type");o.status===404||r!==null&&r.indexOf("javascript")===-1?(await(await navigator.serviceWorker.ready).unregister(),window.location.reload()):await zi(e,t)}catch{console.log("[SW] No internet connection found. App is running in offline mode.")}}function Pf(e){if(!("serviceWorker"in navigator)||new URL("/",window.location.href).origin!==window.location.origin)return;const o=()=>{const r="/service-worker.js";Sf()?(Rf(r,e),navigator.serviceWorker.ready.then(()=>{console.log("[SW] This web app is being served cache-first by a service worker. See https://cra.link/PWA for more details.")})):zi(r,e)};document.readyState==="complete"?o():window.addEventListener("load",o,{once:!0})}const If=({report:e,onAccept:t,onCancel:o,"data-testid":r})=>n.jsx(Lf,{"data-testid":r,children:n.jsxs(Af,{"data-testid":r&&`${r}-box`,children:[n.jsx(Df,{children:"Version Compatibility Warning"}),n.jsx(zf,{children:"The shared link was created under a different environment. You may experience compatibility issues."}),n.jsxs(Nf,{children:[e.guiWarning&&n.jsxs(Nn,{"data-testid":r&&`${r}-gui-warning`,children:[n.jsxs(On,{children:["GUI Version Mismatch",n.jsx(Mn,{"data-testid":"gui-mismatch-badge",children:"Mismatch"})]}),n.jsxs(Wn,{children:["The shared link was created with a newer version of the GUI (",n.jsxs("strong",{children:["v",e.guiWarning.shared]}),") than your current version (",n.jsxs("strong",{children:["v",e.guiWarning.current]}),"). Some interface options or features may not function as expected."]})]}),e.ergogenWarning&&n.jsxs(Nn,{"data-testid":r&&`${r}-ergogen-warning`,children:[n.jsxs(On,{children:["Ergogen Version Mismatch",n.jsx(Mn,{"data-testid":"ergogen-mismatch-badge",children:"Mismatch"})]}),n.jsxs(Wn,{children:["The shared link was created with a newer version of Ergogen (",n.jsx("strong",{children:e.ergogenWarning.shared}),") than your current version (",n.jsx("strong",{children:e.ergogenWarning.current}),"). Some features or syntax might not be supported."]})]}),e.customErgogenWarning&&n.jsxs(Nn,{"data-testid":r&&`${r}-custom-ergogen-warning`,children:[n.jsxs(On,{children:["Custom Ergogen Version Used",n.jsx(Mn,{"data-testid":"custom-version-badge",children:"Custom"})]}),n.jsxs(Wn,{children:["The shared link was created using a custom version of Ergogen:"," ",n.jsx("strong",{children:e.customErgogenWarning.shared}),".",n.jsx("br",{}),"You can investigate the repository used here:",n.jsx("br",{}),n.jsx(Of,{href:e.customErgogenWarning.url,target:"_blank",rel:"noopener noreferrer","data-testid":r&&`${r}-custom-repo-link`,children:e.customErgogenWarning.label})]})]})]}),n.jsxs(Mf,{children:[n.jsx(Ff,{onClick:o,size:"medium","data-testid":r&&`${r}-cancel`,"aria-label":"Cancel configuration loading",children:"Cancel"}),n.jsx(Wf,{onClick:t,size:"medium","data-testid":r&&`${r}-accept`,"aria-label":"Accept and load configuration",children:"Accept and Load"})]})]})}),Lf=h.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`,Af=h.div`
  background-color: ${i.colors.backgroundLight};
  border: 1px solid ${i.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 550px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,Df=h.h2`
  margin: 0 0 0.5rem 0;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.error};
`,zf=h.p`
  margin: 0 0 1.5rem 0;
  font-size: ${i.fontSizes.base};
  color: ${i.colors.textDarker};
  line-height: 1.4;
`,Nf=h.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
`,Nn=h.div`
  background-color: ${i.colors.backgroundLighter};
  border-left: 4px solid ${i.colors.warningDark};
  padding: 1rem;
  border-radius: 4px;
`,On=h.div`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.bold};
  color: ${i.colors.warningDark};
  margin-bottom: 0.25rem;
`,Mn=h.span`
  background-color: ${i.colors.warningDark};
  color: ${i.colors.white};
  font-size: 10px;
  padding: 2px 6px;
  border-radius: 4px;
  margin-left: 8px;
  font-weight: ${i.fontWeights.semiBold};
  text-transform: uppercase;
  display: inline-block;
  vertical-align: middle;
`,Wn=h.div`
  font-size: ${i.fontSizes.bodySmall};
  color: ${i.colors.textDark};
  line-height: 1.5;

  strong {
    color: ${i.colors.text};
  }
`,Of=h.a`
  display: inline-block;
  margin-top: 0.5rem;
  color: ${i.colors.accent};
  text-decoration: underline;
  word-break: break-all;

  &:hover {
    color: ${i.colors.accentSecondary};
  }
`,Mf=h.div`
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
`,Wf=h(we)`
  background-color: ${i.colors.accent};
  color: ${i.colors.white};

  &:hover {
    background-color: ${i.colors.accentDark};
  }
`,Ff=h(we)`
  background-color: ${i.colors.backgroundLighter};
  color: ${i.colors.textDark};

  &:hover {
    background-color: ${i.colors.buttonHover};
  }
`;let Cs=null,Ss=!1;const Uf=()=>{Ss||(Cs=vi(),Ss=!0);const e=Cs,t=[];let o=null;const r=e!=null&&e.success?e.config:null,[s,a]=u.useState(null);return u.useEffect(()=>{a(r)},[r]),e&&(e.success||(o=e.message,console.error("[App] Failed to load shared configuration from hash",{error:e.error,message:e.message,hashLength:window.location.hash.length})),window.history.replaceState(null,"",window.location.pathname+window.location.search)),n.jsx(Lc,{initialInjectionInput:t,hashError:o,children:n.jsx(Gf,{hasInitialSharedConfig:r!==null,pendingSharedConfig:s})})};function Tf(){const[e,t]=u.useState(null),o=u.useRef(!1),r=new URLSearchParams(window.location.search).has("force_update");if(u.useEffect(()=>{Pf({onUpdate:s=>{t(s)}})},[]),r)return()=>{console.log("[SW] Force-update triggered via ?force_update URL parameter."),window.location.reload()};if(e)return()=>{if(o.current)return;o.current=!0;let s;if("serviceWorker"in navigator){let c=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{c||(c=!0,s&&clearTimeout(s),window.location.reload())})}const a=e.waiting;a?(a.postMessage({type:"SKIP_WAITING"}),s=setTimeout(()=>{window.location.reload()},1e3)):window.location.reload()}}function Bf(){const[e,t]=u.useState(null),[o,r]=u.useState(!1),s=u.useRef(!1),[a,c]=u.useState(!1),d=new URLSearchParams(window.location.search).has("force_install");return u.useEffect(()=>{(()=>{const y=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(display-mode: standalone)").matches,x=window.navigator.standalone===!0;c(y||x)})();const m=y=>{y.preventDefault(),t(y),console.log("[PWA] beforeinstallprompt event fired and captured.")},b=()=>{console.log("[PWA] appinstalled event fired."),c(!0),s.current=!1,r(!1)};return window.addEventListener("beforeinstallprompt",m),window.addEventListener("appinstalled",b),()=>{window.removeEventListener("beforeinstallprompt",m),window.removeEventListener("appinstalled",b)}},[]),{onInstall:()=>{if(!s.current)if(G("pwa_install_click"),s.current=!0,r(!0),e){const g=e;Promise.resolve().then(()=>g.prompt()).then(()=>g.userChoice).then(m=>{m.outcome==="accepted"?(console.log("[PWA] User accepted the install prompt"),G("pwa_install_accepted"),c(!0)):(console.log("[PWA] User dismissed the install prompt"),G("pwa_install_dismissed"))}).catch(()=>{}).finally(()=>{s.current=!1,r(!1),t(null)})}else console.log("[PWA] Install prompt triggered (deferredPrompt is not available on this device/browser)"),alert('PWA installation is not supported by this browser or is restricted on this device. If you are on iOS/iPadOS, please open this site in Safari and select "Add to Home Screen" from the Share menu.'),s.current=!1,r(!1)},isAvailable:!!e||d,isInstalled:a,isInstalling:o}}const Gf=({hasInitialSharedConfig:e,pendingSharedConfig:t})=>{var W;const o=De(),r=o==null?void 0:o.configInput,s=Ds(),a=Tf(),c=Bf(),d=u.useRef(0);d.current=((W=o==null?void 0:o.configs)==null?void 0:W.length)||0,u.useEffect(()=>{G("page_view",{page_path:s.pathname,stored_configs_count:d.current})},[s.pathname]);const p=u.useRef(!1),[l,g]=u.useState(e),{currentConflict:m,processInjectionsWithConflictResolution:b,handleConflictResolution:y,handleConflictCancel:x}=sn({setInjectionInput:L=>o==null?void 0:o.setInjectionInput(L),setConfigInput:L=>o==null?void 0:o.loadPreview(L),generateNow:async(L,S,M)=>{o&&await o.generateNow(L,S,M)},getCurrentInjections:()=>(o==null?void 0:o.injectionInput)||[],onComplete:async(L,S)=>{localStorage.setItem("ergogen:injection",JSON.stringify(S))},setError:L=>o==null?void 0:o.setError(L)}),[f,I]=u.useState(null),P=(L,S)=>{const M=on.version,D=no("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935");let k=!0,v,A,U;if(L){const z=ct(M),F=ct(L);z&&F&&!Fn(z,F)&&(k=!1,v={current:M,shared:L})}if(S){if(ca(S)&&S!==D){k=!1;const K=to(S);U={shared:S,url:K.url,label:K.label}}const z=yr(D)||At(),F=yr(S);if(F){const K=ct(z),Y=ct(F);K&&Y&&!Fn(K,Y)&&(k=!1,A={current:z,shared:F})}}return{isCompatible:k,guiWarning:v,ergogenWarning:A,customErgogenWarning:U}},E=u.useCallback((L,S)=>{o&&(S!==void 0&&S.length>0?b(S,L).catch(M=>{console.error("[App] Error processing injections:",M),o.setError(`Failed to process injections: ${M instanceof Error?M.message:"Unknown error"}`)}):(o.loadPreview(L),o.generateNow(L,o.injectionInput,{pointsonly:!1})))},[o,b]),R=()=>{var L;f&&(G("shared_config_accepted",{has_injections:!!(f.injections&&f.injections.length>0),injections_count:((L=f.injections)==null?void 0:L.length)||0}),E(f.config,f.injections),I(null))},C=()=>{var L;f&&G("shared_config_declined",{has_injections:!!(f.injections&&f.injections.length>0),injections_count:((L=f.injections)==null?void 0:L.length)||0}),I(null)};u.useEffect(()=>{if(!o||!t||p.current)return;p.current=!0,g(!1);const L=P(t.guiVersion,t.ergogenVersion);L.isCompatible?E(t.config,t.injections):I({config:t.config,injections:t.injections,report:L})},[o,t,E]),u.useEffect(()=>{if(!o)return;const L=()=>{const S=vi();if(S)if(S.success){const M=S.config,D=P(M.guiVersion,M.ergogenVersion);D.isCompatible?E(M.config,M.injections):I({config:M.config,injections:M.injections,report:D}),window.history.replaceState(null,"",window.location.pathname+window.location.search)}else console.error("[App] Failed to load shared configuration from hash (hashchange)",{error:S.error,message:S.message,hashLength:window.location.hash.length}),o.setError(S.message),window.history.replaceState(null,"",window.location.pathname+window.location.search)};return window.addEventListener("hashchange",L),()=>{window.removeEventListener("hashchange",L)}},[o,E]);const O=l||f!==null||m!==null;return n.jsxs(n.Fragment,{children:[f&&n.jsx(If,{report:f.report,onAccept:R,onCancel:C,"data-testid":"share-compatibility-dialog"}),m&&n.jsx(tn,{injectionName:m.name,injectionType:m.type,onResolve:y,onCancel:x,"data-testid":"conflict-dialog"}),(o==null?void 0:o.isBulkDownloadOpen)&&n.jsx(cf,{isOpen:o.isBulkDownloadOpen,configs:o.configs,injections:o.injectionInput,debug:o.debug,stlPreview:o.stlPreview,autorouting:o.autorouting,isPreview:o.isPreview,activeConfigId:o.activeConfigId??void 0,routedPcbs:o.routedPcbs,autoroutingSettings:o.autoroutingSettings,onClose:()=>o.setIsBulkDownloadOpen(!1),"data-testid":"bulk-download-dialog"}),n.jsx(lp,{onUpdate:a}),n.jsx(bp,{visible:(o==null?void 0:o.isGenerating)??!1,"data-testid":"loading-bar"}),n.jsx(xp,{}),n.jsx(Ep,{isOpen:(o==null?void 0:o.showSideNav)??!1,onClose:()=>o==null?void 0:o.setShowSideNav(!1),"data-testid":"side-navigation"}),n.jsx(Vf,{children:n.jsxs(Zi,{children:[n.jsx(bn,{path:"/",element:r?n.jsx(qd,{pwaState:c}):O?null:n.jsx(wr,{to:{pathname:"/new",search:s.search},replace:!0})}),n.jsx(bn,{path:"/new",element:n.jsx(Tu,{})}),n.jsx(bn,{path:"*",element:n.jsx(wr,{to:"/",replace:!0})})]})}),(o==null?void 0:o.currentConflict)&&n.jsx(tn,{injectionName:o.currentConflict.name,injectionType:o.currentConflict.type,onResolve:o.handleConflictResolution,onCancel:o.handleConflictCancel,"data-testid":"conflict-resolution-dialog"})]})},Vf=h.div`
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  overflow: auto;
`;let Es=!1;const Kf=e=>{Es||(e.editor.defineTheme("ergogen-theme",{base:"vs-dark",inherit:!0,rules:[],colors:{"editor.background":i.colors.backgroundLight}}),Es=!0)};Gs();const Hf=h.div`
  display: flex;
  flex-direction: column;
  color: ${i.colors.text};
  height: 100%;
  width: 100%;
  font-family: ${i.fonts.body};
`,Jf=Qi`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  html,
  body,
  #root {
    height: 100%;
    width: 100%;
    display: flex;
  }

  body {
    margin: 0;
    font-family: ${i.fonts.body};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    color: ${i.colors.text};
  }

  code {
    font-family: ${i.fonts.code};
  }

  /* KiCanvas paints an aqua :host background, which this rule overrides. */
  kicanvas-embed {
    background-color: transparent;
  }

  @media (max-width: 639px) {
    .show-config > .gutter,
    .show-config > div:last-of-type {
      display: none;
    }

    .show-config > div:first-of-type {
      width: 100% !important;
      padding-right: 0 !important;
    }

    .show-outputs > .gutter,
    .show-outputs > div:first-of-type {
      display: none;
    }

    .show-outputs > div:last-of-type {
      width: 100% !important;
      padding-left: 0 !important;
    }
  }
`;Ns.config({paths:{vs:"/monaco/vs"}});Ns.init().then(e=>{Kf(e);const t=document.getElementById("root");ea.createRoot(t).render(n.jsx(As.StrictMode,{children:n.jsx(ta,{basename:("/".startsWith("."),"/"),children:n.jsxs(Hf,{children:[n.jsx(Jf,{}),n.jsx(Uf,{})]})})}))});export{Xt as a,i as t};
