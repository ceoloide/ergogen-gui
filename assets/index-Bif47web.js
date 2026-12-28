const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/PcbPreview-Cy_6lFtq.js","assets/vendor-DLktNde5.js","assets/StlPreview-ClJgCNWQ.js","assets/three-DZ4NTaZx.js","assets/js-yaml-DW8Bub87.js","assets/jszip-B5XPD7jb.js"])))=>i.map(i=>d[i]);
var Yi=Object.defineProperty;var Xi=(e,t,o)=>t in e?Yi(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var Xe=(e,t,o)=>Xi(e,typeof t!="symbol"?t+"":t,o);import{f as Rt,r as u,h as yr,i as Ds,j as n,k as As,y as f,l as Zi,m as Qi,n as xr,o as ea,O as sn,p as zs,q as ta,t as na,v as Ns,w as Os,x as oa,z as ra,A as no,B as Ms,L as Ws,C as sa,D as xn,N as kr,E as ia,G as Fs,e as aa,H as ca}from"./vendor-DLktNde5.js";import{j as _e}from"./js-yaml-DW8Bub87.js";import{J as oo}from"./jszip-B5XPD7jb.js";import{_ as Us}from"./three-DZ4NTaZx.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function o(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(s){if(s.ep)return;s.ep=!0;const a=o(s);fetch(s.href,a)}})();const ro=()=>{if(typeof window>"u"||!("Worker"in window))return null;try{return new Worker(new URL("/assets/ergogen.worker-y1VHX5n9.js",import.meta.url),{type:"module"})}catch(e){return console.error("Failed to create worker:",e),null}},Ts=()=>{if(typeof window>"u"||!("Worker"in window))return null;try{return new Worker(new URL("/assets/jscad.worker-R0xGpwkU.js",import.meta.url),{type:"module"})}catch(e){return console.error("Failed to create JSCAD worker:",e),null}},la=()=>{if(typeof window>"u"||!("Worker"in window))return null;try{return new Worker(new URL("/assets/autorouter.worker-GjhIrXC0.js",import.meta.url),{type:"module"})}catch{return null}},da="0.21.14",an={version:da},It={GENERATION_WORKER_FAILED:{kind:"app",message:"The generation worker failed to load or threw an uncaught error.",fix:"Reload the page. If the error comes back, report it with this console output."},STL_WORKER_FAILED:{kind:"app",message:"The STL conversion worker failed to load or threw an uncaught error.",fix:"Reload the page. If the error comes back, turn off STL Preview in the settings and report the error with this console output."},STL_PREVIEW_FAILED:{kind:"app",message:"The 3D preview of a case failed to render.",fix:"Check that the browser has WebGL turned on. If the error comes back, turn off STL Preview in the settings and report the error with this console output."},CONFIG_INVALID:{kind:"config",message:"Ergogen could not generate the configuration.",fix:"Correct the configuration as the error under the editor says, then generate again."},INJECTION_INVALID:{kind:"config",message:"A custom footprint or template could not be loaded.",fix:"Correct or delete the custom footprint or template that the error names, then generate again."},UNCLASSIFIED:{kind:"app",message:"The app caught an error that has no diagnostic code.",fix:"Report the error with this console output, so that a maintainer can give it a code."}};class Bs extends Error{constructor(o,r){super(It[o].message,r);Xe(this,"code");this.name="DiagnosticError",this.code=o}}const ua="https://github.com/ceoloide/ergogen-gui/blob/main/docs/diagnostics.md",pa=".agents/skills/ergogen-gui-diagnostics/SKILL.md",fa=e=>e.toLowerCase(),ha=(e,t,o)=>{const r=It[e],s=fa(e);return[`${e}: ${r.message}`,...o===r.message?[]:[`Error: ${o}`],`Location: ${t}`,`Fix: ${r.fix}`,`Docs: ${ua}#${s}`,`Agents: ${pa}#${s}`].join(`
`)},so=e=>{const t=`v${Rt.version}`,o=Rt.version,r=Rt.repository,s=r.startsWith("github:")?r.replace("github:","https://github.com/"):r.replace(/^git\+/,"").replace(/\.git$/,"");if(!e)return{label:t,url:s,displayText:o,isCustom:!1,isHash:!1,isTag:!1};if(e.includes("@")){const k=e.split("@"),v=k[1]||e;return{label:e,url:e.startsWith("ergogen@")?`${s}/releases/tag/v${v}`:`https://www.npmjs.com/package/${k[0]}`,displayText:v,isCustom:!0,isHash:!1,isTag:!0}}const a=e.startsWith("github:")?e.slice(7):e,[c,d]=a.split("#"),p=c==="ergogen/ergogen",l=`https://github.com/${c}`;if(p){if(!d)return{label:"latest",url:l,displayText:o,isCustom:!1,isHash:!1,isTag:!1};if(/^v\d+\.\d+\.\d+$/.test(d))return{label:d,url:`${l}/releases/tag/${d}`,displayText:d.slice(1),isCustom:!1,isHash:!1,isTag:!0};const k=d.length===40&&/^[0-9a-fA-F]{40}$/.test(d),v=k?t:d,h=k?`${l}/commit/${d}`:`${l}/tree/${d}`;return{label:d,url:h,displayText:v,isCustom:!0,isHash:k,isTag:!k}}if(!d)return{label:a,url:l,displayText:o,isCustom:!0,isHash:!1,isTag:!1};const m=d.length===40&&/^[0-9a-fA-F]{40}$/.test(d),g=m?t:d,b=m?`${l}/commit/${d}`:`${l}/tree/${d}`;return{label:a,url:b,displayText:g,isCustom:!0,isHash:m,isTag:!m}},io=e=>{if(e.includes("@")){const s=e.split("@"),a=s[1]||e,c=s[0];return`github:${c==="ergogen"?"ergogen/ergogen":c}#v${a}`}const t=e.startsWith("github:")?e.slice(7):e,[o,r]=t.split("#");return r?`github:${o}#${r}`:`github:${o}#v${Rt.version}`},lt=e=>{const o=e.replace(/^v/,"").match(/^(\d+)\.(\d+)\.(\d+)/);return o?[Number(o[1]),Number(o[2]),Number(o[3])]:null},Bn=(e,t)=>{for(let o=0;o<3;o++){if(e[o]>t[o])return!0;if(e[o]<t[o])return!1}return!0},vr=e=>{const t=e.match(/(?:^|#|@|v)(\d+\.\d+\.\d+)/);return t?t[1]:null},ma=e=>{const t=e.startsWith("github:")?e.slice(7):e,[o]=t.split("#");return!e.startsWith("github:")&&!e.includes("/")?!1:o!=="ergogen/ergogen"},Gs=()=>{if(typeof window>"u")return!1;const e=window.navigator;return typeof window.matchMedia=="function"&&window.matchMedia("(display-mode: standalone)").matches||e.standalone===!0},Vs=e=>{if(typeof window>"u")return!0;if(window.__FORCE_ANALYTICS__===!0||e.startsWith("G-TEST"))return!1;const t=window.location.hostname;return!!(t==="localhost"||t==="127.0.0.1"||t==="[::1]"||t.endsWith(".localhost"))},ga=()=>{if(typeof document>"u"||!document.cookie)return;const e=document.cookie.split(";");for(const t of e){const o=t.indexOf("="),r=(o>-1?t.substring(0,o):t).trim();if(r.startsWith("_ga")){document.cookie=`${r}=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`;const a=window.location.hostname.split(".");for(;a.length>0;){const c=a.join(".");document.cookie=`${r}=; Path=/; Domain=.${c}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,document.cookie=`${r}=; Path=/; Domain=${c}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,a.shift()}}}},ba=()=>{if(!(typeof indexedDB>"u"))try{indexedDB.deleteDatabase("workbox-background-sync")}catch{}},Ks=()=>typeof window>"u"||!window.location?void 0:`${window.location.origin&&window.location.origin!=="null"?window.location.origin:`${window.location.protocol||"https:"}//${window.location.hostname||"localhost"}`}${window.location.pathname||"/"}`,qt=()=>{if(typeof document>"u"||!document.referrer)return{};let e;try{e=new URL(document.referrer)}catch{return{}}return{page_referrer:e.origin===window.location.origin?`${e.origin}${e.pathname}`:document.referrer}},Hs="ergogen:consent:sendUsageMetrics",wa="ergogen:config:sendUsageMetrics",ya="ergogen:settings";let Qt;const _r=e=>{const t=localStorage.getItem(e);if(t!==null)try{const o=JSON.parse(t);return typeof o=="boolean"?o:void 0}catch{return}},xa=()=>{const e=localStorage.getItem(ya);if(e!==null)try{const t=JSON.parse(e);return t&&typeof t=="object"&&typeof t.sendUsageMetrics=="boolean"?t.sendUsageMetrics:void 0}catch{return}},cn=()=>{if(typeof window>"u")return!1;if(Qt!==void 0)return Qt;try{const e=_r(Hs);if(e!==void 0)return e;if(_r(wa)===!1||xa()===!1)return!1}catch{return!1}return!Gs()},ka=e=>{try{localStorage.setItem(Hs,JSON.stringify(e)),Qt=void 0}catch{Qt=e}};let yt=!1;const Js=()=>{var s;if(typeof window>"u")return;const e=cn(),t="G-46F2L343EK",o=Vs(t),r=document.getElementById("gtag-script");if(r||(yt=!1),e&&t&&!o){delete window["ga-disable-"+t];const a=window,c={send_page_view:!1,allow_google_signals:!1,allow_ad_personalization_signals:!1},d=()=>{var p;return(p=a.gtag)==null?void 0:p.call(a,"set",{page_location:Ks(),...qt()})};if(r)yt&&(d(),(s=a.gtag)==null||s.call(a,"config",t,{...c,...qt()}),yt=!1);else{const p=document.createElement("script");p.async=!0,p.src=`https://www.googletagmanager.com/gtag/js?id=${t}`,p.id="gtag-script",document.head.appendChild(p);const l=a.dataLayer||[];a.dataLayer=l,a.gtag=function(){l.push(arguments)},a.gtag("js",new Date),d(),a.gtag("config",t,{...c,...qt()}),yt=!1}Ea()}else window["ga-disable-"+t]=!0,r&&(yt=!0),ga(),ba(),Ra()},va=new Set(["yaml","yml","json","zip","ekb"]),_a=e=>{const t=e.lastIndexOf("."),o=t>=0?e.slice(t+1).toLowerCase():"";return va.has(o)?o:"other"},ja=new Set(["footprint","outline","template"]),qs=e=>ja.has(e)?e:"other",$a=100,Ca=/^at\s|^[^\s@]*@\S+:\d+:\d+$/,Sa=e=>{if(!e.stack)return;const t=String(e),r=(e.stack.startsWith(t)?e.stack.slice(t.length):e.stack).split(`
`).map(s=>s.trim()).filter(s=>Ca.test(s));return r.length>0?r.join(" ").slice(0,$a):void 0},G=(e,t)=>{if(cn()&&!Vs("G-46F2L343EK")&&window.gtag){const r={page_location:Ks(),...qt()};window.gtag("set",r),window.gtag("event",e,{...r,gui_version:an.version,ergogen_version:io("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935"),is_pwa:Gs(),...t})}},en=(e,t,o,r="UNCLASSIFIED")=>{const s=e instanceof Error?e.message:e,a=e instanceof Bs?e.code:r;console.error(ha(a,o,s)),G("exception",{description:`[${o}] ${a}`,fatal:t,error_stack:e instanceof Error?Sa(e):void 0,error_code:a,error_kind:It[a].kind,error_location:o})};let tn=!1;const Ys=e=>{en(e.error||e.message,!1,"unhandled_error")},Xs=e=>{en(e.reason||"Unhandled Promise Rejection",!1,"unhandled_rejection")},Ea=()=>{typeof window>"u"||tn||(window.addEventListener("error",Ys),window.addEventListener("unhandledrejection",Xs),tn=!0)},Ra=()=>{typeof window>"u"||tn&&(window.removeEventListener("error",Ys),window.removeEventListener("unhandledrejection",Xs),tn=!1)};function Pa(e){function t(l,m){return l>>>m|l<<32-m}const o=[],r=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],s=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],a=unescape(encodeURIComponent(e));for(let l=0;l<a.length;l++){const m=a.charCodeAt(l);o[l>>2]|=m<<24-l%4*8}const c=a.length;o[c>>2]|=128<<24-c%4*8;const d=(c+8>>6)+1;o[d*16-1]=c*8;for(let l=0;l<d;l++){const m=[];for(let P=0;P<16;P++)m[P]=o[l*16+P]||0;for(let P=16;P<64;P++){const j=t(m[P-15],7)^t(m[P-15],18)^m[P-15]>>>3,O=t(m[P-2],17)^t(m[P-2],19)^m[P-2]>>>10;m[P]=m[P-16]+j+m[P-7]+O|0}let g=r[0],b=r[1],k=r[2],v=r[3],h=r[4],I=r[5],E=r[6],L=r[7];for(let P=0;P<64;P++){const j=t(h,6)^t(h,11)^t(h,25),O=h&I^~h&E,M=L+j+O+s[P]+m[P]|0,N=t(g,2)^t(g,13)^t(g,22),S=g&b^g&k^b&k,F=N+S|0;L=E,E=I,I=h,h=v+M|0,v=k,k=b,b=g,g=M+F|0}r[0]=r[0]+g|0,r[1]=r[1]+b|0,r[2]=r[2]+k|0,r[3]=r[3]+v|0,r[4]=r[4]+h|0,r[5]=r[5]+I|0,r[6]=r[6]+E|0,r[7]=r[7]+L|0}let p="";for(let l=0;l<8;l++){const m=r[l];p+=(m>>>24&255).toString(16).padStart(2,"0"),p+=(m>>>16&255).toString(16).padStart(2,"0"),p+=(m>>>8&255).toString(16).padStart(2,"0"),p+=(m&255).toString(16).padStart(2,"0")}return p}function Zs(e,t){if(!e||typeof e!="object")return!1;const o=e;for(const r of t)if(o[r]===!0)return!0;for(const r of Object.keys(o))if(Zs(o[r],t))return!0;return!1}const kn=e=>Math.round((e+Number.EPSILON)*100)/100,jr=e=>{if(!e||typeof e!="object")return;const t=e.meta;if(!t||typeof t!="object")return;const o=t.zone;if(o){if(typeof o=="object"&&o!==null)return o.name;if(typeof o=="string")return o}},vn=e=>typeof e=="number"||typeof e=="string"||typeof e=="object"&&e!==null;function Ia(e,t,o,r){const s=_e.load(e)||{},a=_e.load(t)||{},c=s.outlines||{},d=Object.keys(c),p=d.filter(R=>!R.startsWith("_")).length,l=d.length,m=Object.keys(s.pcbs||{}).length,g=Object.keys(s.cases||{}).length,b=Zs(s.pcbs,["reversible","reverse"]),k=s.points||{},v=Object.keys(k.zones||{}).length,h=k.zones||{},I=Object.keys(h),E=vn(k.mirror),L=E||Object.values(h).some(R=>vn(R==null?void 0:R.mirror)),P=I.filter(R=>{const D=h[R];return D&&typeof D=="object"&&("columns"in D||"rows"in D)}),j=P.length,O=j>0;let M="",N="",S="",F=0;const z=Object.keys(a);if(O){const R=[...P].sort(),D=[],T=[],K=[];for(const re of R){const te=h[re],H=Object.keys((te==null?void 0:te.columns)||{}),W=Object.keys((te==null?void 0:te.rows)||{}),ee=E||vn(te==null?void 0:te.mirror);let ne=z.filter(le=>{const we=a[le];if(jr(we)!==re)return!1;if(we&&typeof we=="object"){const je=we.meta;if(je&&typeof je=="object"&&je.mirrored===!0)return!1}return!0}).length;ee&&(ne*=2),D.push(H.length),T.push(W.length),K.push(ne),F+=ne}M=D.join(","),N=T.join(","),S=K.join(",")}const x=z.map(R=>{const D=a[R],T=jr(D),re=(T?P.includes(T):!1)?"K":"A",te=kn((D==null?void 0:D.x)??0),H=kn((D==null?void 0:D.y)??0),W=kn((D==null?void 0:D.r)??0);return{name:R,type:re,x:te,y:H,r:W}});x.sort((R,D)=>R.x!==D.x?R.x-D.x:R.y!==D.y?R.y-D.y:R.r!==D.r?R.r-D.r:R.name.localeCompare(D.name));const y=x.map(R=>`${R.type}${R.x.toString()};${R.y.toString()};${R.r.toString()}`).join("|"),A=Pa(y).substring(0,12),U=!L&&b?F*2:F;return{total_generation_time_ms:o,count_outlines:p,count_raw_outlines:l,count_pcbs:m,count_cases:g,is_reversible:b,is_mirrored:L,count_zones:v,matrix_zones:j,has_matrix:O,matrix_col_counts:M,matrix_row_counts:N,matrix_key_counts:S,matrix_keys:F,keyboard_keys:U,config_id:A,previous_config_id:r}}const ut=e=>Array.isArray(e)&&e.length===3&&typeof e[0]=="string"&&typeof e[1]=="string"&&typeof e[2]=="string",Qs=(e,t,o)=>!o||o.length===0?{hasConflict:!1}:o.some(s=>ut(s)&&s[0]===e&&s[1]===t)?{hasConflict:!0,conflictingName:t}:{hasConflict:!1},La=(e,t)=>{if(!t||t.length===0)return[];const o=[];for(const r of e){if(!ut(r))continue;const[s,a]=r,c=Qs(s,a,t);c.hasConflict&&o.push({injection:r,conflict:c})}return o},ei=(e,t,o)=>{if(!o||o.length===0)return t;const r=new Set(o.filter(c=>ut(c)&&c[0]===e).map(c=>c[1]));let s=1,a=`${t}_${s}`;for(;r.has(a);)s++,a=`${t}_${s}`;return a},_n=(e,t,o)=>{const r=t?[...t]:[];for(const s of e){if(!ut(s)){console.warn("[mergeInjectionArraysWithResolution] Skipping invalid injection format:",s);continue}const[a,c,d]=s;if(!Qs(a,c,r).hasConflict)r.push([a,c,d]);else{if(o==="skip")continue;if(o==="overwrite"){const l=r.findIndex(m=>ut(m)&&m[0]===a&&m[1]===c);l!==-1&&(r[l]=[a,c,d])}else if(o==="keep-both"){const l=ei(a,c,r);r.push([a,l,d])}}}return r},ln=e=>{const[t,o]=u.useState([]),r=t.length>0?t[0]:null,[s,a]=u.useState(null),[c,d]=u.useState(null),[p,l]=u.useState(null),m=u.useRef(!1),g=u.useCallback(async(I,E,L=null,P)=>{var F,z,x,y;const j=P||e.getCurrentInjections();if(I.length===0){e.setInjectionInput(j),e.setConfigInput(E),await e.generateNow(E,j,{pointsonly:!1}),await((F=e.onComplete)==null?void 0:F.call(e,E,j));return}const O=I.filter(A=>ut(A)?!0:(console.warn("[useInjectionConflictResolution] Skipping invalid injection format:",A),!1));if(O.length===0){e.setInjectionInput(j),e.setConfigInput(E),await e.generateNow(E,j,{pointsonly:!1}),await((z=e.onComplete)==null?void 0:z.call(e,E,j));return}const M=La(O,j);if(M.length>0&&!L){const A=M.map(U=>({injection:U.injection,conflict:U.conflict}));G("conflict_encountered",{conflict_count:M.length}),o(A),a(O),d(E),l(j),(x=e.onConflictPause)==null||x.call(e);return}const S=_n(O,j,L||"skip");e.setInjectionInput(S),e.setConfigInput(E),await e.generateNow(E,S,{pointsonly:!1}),await((y=e.onComplete)==null?void 0:y.call(e,E,S))},[e]),b=u.useCallback(async(I,E)=>{var L,P;if(!(m.current||!s||c===null||t.length===0))if(E){m.current=!0;const j=c,O=p||e.getCurrentInjections(),M=s,N=t.length;o([]),a(null),d(null),l(null),G("conflict_resolved",{strategy:I,apply_to_all:!0,remaining_count:N});try{const S=_n(M,O,I);e.setInjectionInput(S),e.setConfigInput(j),await e.generateNow(j,S,{pointsonly:!1}),await((L=e.onComplete)==null?void 0:L.call(e,j,S))}finally{m.current=!1}}else{G("conflict_resolved",{strategy:I,apply_to_all:!1,remaining_count:t.length});const j=t[0],[O,M]=j.injection,N=j.injection,S=t.slice(1);o(S);let F=[...p||e.getCurrentInjections()],z=[...s||[]];if(I==="overwrite")F=F.filter(x=>!(x[0]===O&&x[1]===M));else if(I==="skip")z=z.filter(x=>!(x[0]===O&&x[1]===M&&x[2]===N[2]));else if(I==="keep-both"){const x=ei(O,M,F),y=[O,x,N[2]];F=[...F,y],z=z.filter(A=>!(A[0]===O&&A[1]===M&&A[2]===N[2]))}if(S.length===0){m.current=!0;const x=c;a(null),d(null),l(null);try{const y=_n(z,F,"skip");e.setInjectionInput(y),e.setConfigInput(x),await e.generateNow(x,y,{pointsonly:!1}),await((P=e.onComplete)==null?void 0:P.call(e,x,y))}finally{m.current=!1}}else l(F),a(z)}},[s,c,p,t,e]),k=u.useCallback(()=>{o([]),a(null),d(null),l(null)},[]),v=u.useCallback(()=>{var I;G("conflict_cancelled",{remaining_count:t.length}),k(),(I=e.setError)==null||I.call(e,"Loading cancelled by user")},[e,k,t.length]);return{currentConflict:u.useMemo(()=>r?{name:r.injection[1],type:r.injection[0]}:null,[r]),processInjectionsWithConflictResolution:g,handleConflictResolution:b,handleConflictCancel:v,clearConflicts:k}},Da={templates:"4.3.0",outlines:"4.3.0"},At=()=>Rt.version,$r=e=>{const t=e.split("-")[0].replace(/^v/,"").split(".");for(;t.length<3;)t.push("0");return t.length>3||!t.every(o=>/^\d+$/.test(o))?null:[Number(t[0]),Number(t[1]),Number(t[2])]},Aa=(e,t)=>{const o=$r(e),r=$r(t);if(!o||!r)return!1;const[s,a,c]=o,[d,p,l]=r;return s===d&&(a>p||a===p&&c>=l)},za=(e,t)=>{const o=lt(t),r=lt(Da[e]);return o!==null&&r!==null?Bn(o,r):!1},Na=()=>({templates:"",outlines:""}),be=e=>{if(typeof window<"u"&&window.location)try{const r=new URLSearchParams(window.location.search).get(`ff_${e}`);if(r==="true")return!0;if(r==="false")return!1}catch(o){console.warn("[FeatureFlags] Failed to check URL query parameters:",o)}const t=Na()[e];return t==="true"?!0:t==="false"?!1:za(e,At())},Oa=50*1024*1024,Ma=10*1024*1024,jn=(e,t)=>{const o=`${t}/`;let r=e;return r.startsWith(o)&&(r=r.substring(o.length)),r=r.replace(/\.(js|svg)$/,""),r},Wa=e=>{let t=e.file("config.yaml")||e.file("config.yml");if(!t){const o=e.file(/^config\.(yaml|yml)$/i);o&&o.length>0&&(t=o[0])}if(!t)throw new Error("The archive is missing a config.yaml file in the root directory.");return t},Gn=(e,t)=>{if(t&&e>Oa)throw new Error(`File exceeds the maximum size limit of 50MB for archives (current size: ${(e/(1024*1024)).toFixed(1)}MB).`);if(!t&&e>Ma)throw new Error(`File exceeds the maximum size limit of 10MB for text files (current size: ${(e/(1024*1024)).toFixed(1)}MB).`)},ti=(e,t,o)=>{const r=[];return e.forEach(s=>r.push(["footprint",s.name,s.content])),t.forEach(s=>r.push(["outline",s.name,s.content])),o.forEach(s=>r.push(["template",s.name,s.content])),r},Fa=async e=>{let t;try{t=await oo.loadAsync(e)}catch{throw new Error("The file appears to be corrupted. Please verify the file and try again.")}const r=await Wa(t).async("string"),s=[],a=[];return t.forEach((c,d)=>{if(d.dir)return;const p=c.startsWith("outlines/")&&/\.(js|svg)$/.test(c);if(!(!p&&!c.endsWith(".js"))){if(c.startsWith("footprints/")){const l=d.async("string").then(m=>{const g=jn(c,"footprints");s.push({type:"footprint",name:g,content:m})});a.push(l)}else if(p&&be("outlines")){const l=d.async("string").then(m=>{const g=jn(c,"outlines");s.push({type:"outline",name:g,content:m})});a.push(l)}else if(c.startsWith("templates/")&&be("templates")){const l=d.async("string").then(m=>{const g=jn(c,"templates");s.push({type:"template",name:g,content:m})});a.push(l)}}}),await Promise.all(a),{config:r,injections:s}},Ua=40,Ta=3;class ce extends Error{constructor(t){super(t),this.name="RateLimitError"}}const Ba=/^[A-Z][a-z]{2}, \d{2} [A-Z][a-z]{2} \d{4} \d{2}:\d{2}:\d{2} GMT$/,Ga=e=>{const t=(e==null?void 0:e.trim())??"";let o;if(/^\d+$/.test(t))o=Number(t);else if(Ba.test(t))o=Math.ceil((Date.parse(t)-Date.now())/1e3);else return null;return o>0?o:null},Va=e=>{const[t,o]=e<60?[e,"second"]:e<3600?[Math.ceil(e/60),"minute"]:[Math.ceil(e/3600),"hour"];return`${t} ${o}${t===1?"":"s"}`},Lt=(e,t)=>{const o=Ga(t.headers.get("Retry-After")),r=o===null?"":` ${Va(o)}`;return`Too many requests to ${e}. Please wait${r} and try again.`};class Dt extends Error{constructor(t){super(t),this.name="NotFoundError"}}const ni=/^https?:\/\//i,Ka=/^[a-zA-Z0-9-]+\/[a-zA-Z0-9_.-]+$/,dn=e=>{const t=e.trim();return Ka.test(t)?new URL(`https://github.com/${t}`):new URL(ni.test(t)?t:`https://${t}`)};class Ha{constructor(){Xe(this,"providersByHostname",new Map);Xe(this,"otherHostsProvider",null)}register(t,o=[]){o.length===0&&(this.otherHostsProvider=t);for(const r of o)this.providersByHostname.set(r,t)}resolveHostname(t){return this.providersByHostname.get(t)??null}resolve(t){let o;try{o=dn(t).hostname}catch{return null}return this.resolveHostname(o)??(ni.test(t.trim())?this.otherHostsProvider:null)}}const pt=new Ha,Ja=e=>{const t=[],o=e.split(`
`);let r={};for(const s of o){const a=s.trim();if(a.startsWith("[submodule"))r.path&&r.url&&t.push({path:r.path,url:r.url}),r={};else{const c=a.indexOf("=");if(c!==-1){const d=a.substring(0,c).trim(),p=a.substring(c+1).trim();d==="path"?r.path=p:d==="url"&&(r.url=p)}}}return r.path&&r.url&&t.push({path:r.path,url:r.url}),t},Cr=e=>/^[A-Za-z0-9_.-]+$/.test(e)&&e!=="."&&e!=="..",oi=e=>{if(e.length!==2)return null;const[t,o]=e,r=o.replace(/\.git$/,"");return!Cr(t)||!Cr(r)?null:{owner:t,repo:r}},qa=e=>e.startsWith("ssh://")||!e.includes("://")&&/^[^/]*:/.test(e),Ya=/^ssh:\/\/[\w.-]+@([^/:]+)(?::\d+)?\/(.*)$/,Xa=/^[\w.-]+@([^/:]+):(.*)$/,Za=(e,t)=>{const r=(t.startsWith("ssh://")?Ya:Xa).exec(t);if(!r)return null;const[,s,a]=r,c=oi(a.replace(/\/$/,"").split("/"));if(!c)return null;const d=s.toLowerCase(),p=pt.resolveHostname(d);return p instanceof zt?{provider:p,host:void 0,...c}:e.host&&new URL(e.host).hostname===d?{...e,...c}:null},Qa=(e,t)=>{if(qa(t))return Za(e,t);if(!t.startsWith("./")&&!t.startsWith("../")){const a=pt.resolve(t);if(!(a instanceof zt))return null;try{const{owner:c,repo:d,host:p}=a.parseUrl(t);return{provider:a,owner:c,repo:d,host:p}}catch{return null}}const o=[e.owner,e.repo];let r=t.endsWith("/")?t.slice(0,-1):t;for(;r.startsWith("./")||r.startsWith("../");)if(r.startsWith("./"))r=r.slice(2);else{if(o.pop()===void 0)return null;r=r.slice(3)}o.push(...r.split("/"));const s=oi(o);return s&&{...e,...s}};class zt{async fetchConfig(t){const o=this.parseUrl(t),{owner:r,repo:s,branch:a,filePath:c,isRepoRoot:d}=o,p=o.host;console.log(`[GitHub] Starting fetch of ${r}/${s}`);const l=()=>({footprints:[],outlines:[],templates:[],pinnedCommits:new Map}),m=async(b,k,v,h,I,E)=>{const{footprints:L,outlines:P,templates:j,pinnedCommits:O}=b;try{const M=await this.fetchFileContent(r,s,".gitmodules",v,p),N=Ja(M);for(const S of N)if(S.path.includes(h)||S.path.includes(I)&&be("outlines")||S.path.includes(E)&&be("templates")){const F=S.path.includes(I),z=S.path.includes(E),x=F?I:z?E:h,y=F?P:z?j:L,A=S.path.substring(S.path.indexOf(x)+x.length+1),U=Qa({provider:this,owner:r,repo:s,host:p},S.url);if(!U){console.warn(`Skipped submodule ${S.path}: the app cannot read its URL`);continue}const R=H=>U.provider.fetchFootprintsFromDirectory(U.owner,U.repo,"",H,F?[".js",".svg"]:[".js"],U.host),D=O.get(S.path);let T=[],K="the listing of its folder gives no pinned commit";if(D)try{T=await R(D),K=`no file loaded at its pinned commit ${D}`}catch(H){if(H instanceof ce)throw H;K=H instanceof Dt?`its repository has no commit ${D}`:`the read at its pinned commit ${D} failed with ${H}`}let re="";if(T.length)re=`at its pinned commit ${D}`;else for(const H of["main","master"])try{T=await R(H),re=`from its branch ${H}, because ${K}`;break}catch(W){if(W instanceof ce)throw W;if(!(W instanceof Dt)||H==="master"){console.warn(`Failed to fetch submodule footprints of ${S.path}`);break}}re&&console.log(`[GitHub] Read submodule ${S.path} ${re}`);const te=T.map(H=>({name:A?`${A}/${H.name}`:H.name,content:H.content}));y.push(...te)}}catch(M){if(M instanceof ce)throw M}};if(!d){if(!c)throw new Error("Invalid URL. File path not specified.");const b=await this.fetchFileContent(r,s,c,a,p);Gn(b.length,!1);const k=c.split("/").pop()||"";if(!(k==="config.yaml"||k==="config.yml"))return{config:b,footprints:[],outlines:[],templates:[],configPath:k};const h=l(),{footprints:I,outlines:E,templates:L,pinnedCommits:P}=h,j=c.substring(0,c.lastIndexOf("/")),O=j?`${j}/footprints`:"footprints",M=j?`${j}/outlines`:"outlines",N=j?`${j}/templates`:"templates";try{const S=await this.fetchFootprintsFromDirectory(r,s,O,a,[".js"],p,P);I.push(...S)}catch(S){if(S instanceof ce)throw S}if(be("outlines"))try{const S=await this.fetchFootprintsFromDirectory(r,s,M,a,[".js",".svg"],p,P);E.push(...S)}catch(S){if(S instanceof ce)throw S}if(be("templates"))try{const S=await this.fetchFootprintsFromDirectory(r,s,N,a,[".js"],p,P);L.push(...S)}catch(S){if(S instanceof ce)throw S}return await m(h,j,a,O,M,N),{config:b,footprints:I,outlines:E,templates:L,configPath:k}}const g=async b=>{const k=l(),{footprints:v,outlines:h,templates:I,pinnedCommits:E}=k;let L="",P="",j=!0;try{L=await this.fetchFileContent(r,s,"config.yaml",b,p),P=""}catch(S){if(S instanceof ce)throw S;try{L=await this.fetchFileContent(r,s,"config.yml",b,p),P=""}catch(F){if(F instanceof ce)throw F;try{L=await this.fetchFileContent(r,s,"ergogen/config.yaml",b,p),P="ergogen"}catch(z){if(z instanceof ce)throw z;try{L=await this.fetchFileContent(r,s,"ergogen/config.yml",b,p),P="ergogen"}catch(x){if(x instanceof ce)throw x;const{configYamls:y,anyYamls:A}=await this.bfsForYamlFiles(r,s,b,p);if(y.length>0){const U=y[0];L=await this.fetchFileContent(r,s,U,b,p),P=U.includes("/")?U.substring(0,U.lastIndexOf("/")):""}else if(A.length>0){const U=A[0];L=await this.fetchFileContent(r,s,U,b,p),P=U.includes("/")?U.substring(0,U.lastIndexOf("/")):"",j=!1}else throw new Error("No YAML configuration files found in repository")}}}}if(Gn(L.length,!1),!j)return{config:L,footprints:[],outlines:[],templates:[],configPath:P};const O=P?`${P}/footprints`:"footprints",M=P?`${P}/outlines`:"outlines",N=P?`${P}/templates`:"templates";try{const S=await this.fetchFootprintsFromDirectory(r,s,O,b,[".js"],p,E);v.push(...S)}catch(S){if(S instanceof ce)throw S}if(be("outlines"))try{const S=await this.fetchFootprintsFromDirectory(r,s,M,b,[".js",".svg"],p,E);h.push(...S)}catch(S){if(S instanceof ce)throw S}if(be("templates"))try{const S=await this.fetchFootprintsFromDirectory(r,s,N,b,[".js"],p,E);I.push(...S)}catch(S){if(S instanceof ce)throw S}return await m(k,P,b,O,M,N),{config:L,footprints:v,outlines:h,templates:I,configPath:P}};if(a!=="main")return await g(a);try{return await g("main")}catch(b){if(b instanceof ce)throw b;return await g("master")}}async fetchFootprintsFromDirectory(t,o,r,s,a,c,d){const p=[],l=async m=>{try{const g=await this.listDirectory(t,o,m,s,c);for(const b of g){const k=b.path.startsWith(m)?b.path:m?`${m}/${b.path}`:b.path;if(b.type==="file"){if(a.some(h=>b.name.endsWith(h)))try{const h=await this.fetchFileContent(t,o,k,s,c),I=r?k.slice(r.length+1).replace(/\.[^/.]+$/,""):k.replace(/\.[^/.]+$/,"");console.log(`[GitHub] Loaded footprint: ${I}`),p.push({name:I,content:h})}catch(h){if(h instanceof ce)throw h;const I=h;console.warn(`Failed to fetch file content: ${k}`,I.stack||I)}}else b.type==="dir"?await l(k):b.type==="submodule"&&(d==null||d.set(k,b.commit))}}catch(g){if(g instanceof ce||m===r)throw g}};return await l(r),p}async bfsForYamlFiles(t,o,r,s){const a=[],c=[],d=[{path:"",depth:0}],p=new Set;let l=0;for(;d.length>0&&l<Ua;){const{path:m,depth:g}=d.shift();if(!p.has(m)){p.add(m);try{l++;const b=await this.listDirectory(t,o,m,r,s);for(const k of b)if(k.type==="file"){const v=k.name.toLowerCase();(v.endsWith(".yaml")||v.endsWith(".yml"))&&!v.startsWith(".")&&v.replace(/\.(yaml|yml)$/,"")!=="metadata"&&v.replace(/\.(yaml|yml)$/,"")!=="virtual_env"&&(k.name==="config.yaml"||k.name==="config.yml"?a.push(k.path):c.push(k.path))}else k.type==="dir"&&g<Ta&&(k.name.startsWith(".")||d.push({path:k.path,depth:g+1}));if(a.length>0||c.length>0&&(d.length===0||d[0].depth>g))break}catch(b){if(b instanceof ce)throw b;continue}}}return{configYamls:a,anyYamls:c}}}const ec=(e,t)=>{var d,p,l,m;if(!e)return{isLimitExceeded:!1,error:null};if(t.includes("raw.githubusercontent.com"))return e.status===429?(console.warn("[GitHub] Raw content rate limit exceeded (429). Please wait 30 minutes and try again."),{isLimitExceeded:!0,error:"You've reached your hourly request allowance for loading content from GitHub. Please wait 30 minutes and try again."}):{isLimitExceeded:!1,error:null};const r=((d=e.headers)==null?void 0:d.get("X-RateLimit-Limit"))||"unknown",s=((p=e.headers)==null?void 0:p.get("X-RateLimit-Remaining"))||"unknown",a=((l=e.headers)==null?void 0:l.get("X-RateLimit-Used"))||"unknown",c=((m=e.headers)==null?void 0:m.get("X-RateLimit-Reset"))||"unknown";if(console.log(`[GitHub Rate Limit] Limit: ${r}, Remaining: ${s}, Used: ${a}, Reset: ${c}`),e.status===429)return{isLimitExceeded:!0,error:Lt("api.github.com",e)};if(e.status===403&&s==="0")return console.warn("[GitHub] Rate limit exceeded. Please wait and try again in about an hour."),{isLimitExceeded:!0,error:"Cannot load from GitHub right now. You've used your hourly request allowance. Please wait about an hour and try again."};if(s!=="unknown"&&r!=="unknown"){const g=parseInt(r),b=parseInt(s),k=(g-b)/g*100;if(k>=80&&b>0)return console.warn(`[GitHub] Approaching rate limit: ${k.toFixed(1)}% used`),{isLimitExceeded:!1,error:"Loading from GitHub may become unavailable soon. You've used most of your hourly request allowance. This will reset within an hour."}}return{isLimitExceeded:!1,error:null}};class tc extends zt{constructor(){super(...arguments);Xe(this,"rateLimitWarning",null)}parseUrl(o){let r="main",s;const a=dn(o).pathname.split("/").filter(Boolean);if(a.length<2)throw new Error("Invalid GitHub URL. Must contain owner and repository.");const c=a[0];let d=a[1];const p=a.length===2||a.length===4&&a[2]==="tree";return p?a.length===4&&(r=a[3]):a[2]==="blob"||a[2]==="tree"?(r=a[3],s=a.slice(4).join("/")):s=a.slice(2).join("/"),d.endsWith(".git")&&(d=d.slice(0,-4)),{owner:c,repo:d,branch:r,filePath:s,isRepoRoot:p}}async fetchFileContent(o,r,s,a){const c=`https://raw.githubusercontent.com/${o}/${r}/${a}/${s}`,d=await fetch(c);if(this.checkRateLimits(d,c),!d.ok)throw new Error(`Failed to fetch file content from GitHub: ${d.status}`);return await d.text()}async listDirectory(o,r,s,a){const c=`https://api.github.com/repos/${o}/${r}/contents/${s}?ref=${a}`,d=await fetch(c);if(this.checkRateLimits(d,c),!d.ok){const m=`Failed to list directory from GitHub: ${d.status}`;throw d.status===404?new Dt(m):new Error(m)}const p=await d.json();let l=[];if(Array.isArray(p))l=p;else if(p&&typeof p=="object"&&"tree"in p&&Array.isArray(p.tree))l=p.tree;else throw new Error("Target path is not a directory");return l.map(m=>{const g=m.name||m.path.split("/").pop()||"";return m.type==="file"&&m.download_url===null?{name:g,path:m.path,type:"submodule",commit:m.sha}:{name:g,path:m.path,type:m.type==="tree"?"dir":m.type==="blob"?"file":m.type}})}checkRateLimits(o,r){const s=ec(o,r);if(s.error&&!this.rateLimitWarning&&(this.rateLimitWarning=s.error),s.isLimitExceeded)throw new ce(s.error||"Rate limit exceeded")}async fetchConfig(o){this.rateLimitWarning=null;const r=await super.fetchConfig(o);return this.rateLimitWarning&&(r.rateLimitWarning=this.rateLimitWarning),r}}pt.register(new tc,["github.com","www.github.com"]);const ri=async e=>{const t=pt.resolve(e);if(!t)throw new Error("Unsupported repository provider URL");return t.fetchConfig(e)};function si(e){return e.get("github")||e.get("codeberg")||e.get("forgejo")||e.get("gitea")||null}const nc="Forgejo/Gitea requires a URL including the host (e.g., host/owner/repo)";function ii(e,t){const o=t.trim();if(o.includes("://")||o.includes("github.com")||o.includes("codeberg.org"))return{url:o};switch(e){case"github":return{url:`https://github.com/${o}`};case"codeberg":return{url:`https://codeberg.org/${o}`};case"forgejo":{const r=o.split("/");return r.length>=2&&r[0].includes(".")?{url:`https://${o}`}:{error:nc}}}}class oc extends zt{parseUrl(t){let o="main",r;const s=dn(t).pathname.split("/").filter(Boolean);if(s.length<2)throw new Error("Invalid Codeberg URL. Must contain owner and repository name.");const a=s[0];let c=s[1];const d=s.length===2||s.length===5&&s[2]==="src"&&(s[3]==="branch"||s[3]==="commit");return d?s.length===5&&(o=s[4]):s.length>=5&&s[2]==="src"&&(s[3]==="branch"||s[3]==="commit")?(o=s[4],r=s.slice(5).join("/")):r=s.slice(2).join("/"),c.endsWith(".git")&&(c=c.slice(0,-4)),{owner:a,repo:c,branch:o,filePath:r,isRepoRoot:d}}async fetchFileContent(t,o,r,s){const a=`https://codeberg.org/api/v1/repos/${t}/${o}/raw/${r}?ref=${s}`,c=await fetch(a);if(c.status===429)throw new ce(Lt("codeberg.org",c));if(!c.ok)throw new Error(`Failed to fetch file content from Codeberg API: ${c.status}`);return await c.text()}async listDirectory(t,o,r,s){const a=r?`/${r}`:"",c=`https://codeberg.org/api/v1/repos/${t}/${o}/contents${a}?ref=${s}`,d=await fetch(c);if(d.status===429)throw new ce(Lt("codeberg.org",d));if(!d.ok){const l=`Failed to list directory from Codeberg API: ${d.status}`;throw d.status===404?new Dt(l):new Error(l)}const p=await d.json();if(!Array.isArray(p))throw new Error("Target path is not a directory");return p.map(l=>{const m=l.path||l.name;return l.type==="submodule"?{name:l.name,path:m,type:"submodule",commit:l.sha}:{name:l.name,path:m,type:l.type}})}}pt.register(new oc,["codeberg.org","www.codeberg.org"]);class rc extends zt{parseUrl(t){let o="",r="",s="main",a,c=!0;const d=dn(t),p=d.origin,l=d.pathname.split("/").filter(Boolean);if(l.length<2)throw new Error("Invalid Forgejo/Gitea URL. Must contain owner and repository name.");return o=l[0],r=l[1],c=l.length===2||l.length===5&&l[2]==="src"&&(l[3]==="branch"||l[3]==="commit"),c?l.length===5&&(s=l[4]):l.length>=5&&l[2]==="src"&&(l[3]==="branch"||l[3]==="commit")?(s=l[4],a=l.slice(5).join("/")):a=l.slice(2).join("/"),r.endsWith(".git")&&(r=r.slice(0,-4)),{owner:o,repo:r,branch:s,filePath:a,isRepoRoot:c,host:p}}async fetchFileContent(t,o,r,s,a){const c=`${a}/api/v1/repos/${t}/${o}/raw/${r}?ref=${s}`,d=await fetch(c);if(d.status===429)throw new ce(Lt(new URL(a).host,d));if(!d.ok)throw new Error(`Failed to fetch file content from Gitea/Forgejo API: ${d.status}`);return await d.text()}async listDirectory(t,o,r,s,a){const c=r?`/${r}`:"",d=`${a}/api/v1/repos/${t}/${o}/contents${c}?ref=${s}`,p=await fetch(d);if(p.status===429)throw new ce(Lt(new URL(a).host,p));if(!p.ok){const m=`Failed to list directory from Gitea/Forgejo API: ${p.status}`;throw p.status===404?new Dt(m):new Error(m)}const l=await p.json();if(!Array.isArray(l))throw new Error("Target path is not a directory");return l.map(m=>{const g=m.path||m.name;return m.type==="submodule"?{name:m.name,path:g,type:"submodule",commit:m.sha}:{name:m.name,path:g,type:m.type}})}}const sc=new rc;pt.register(sc);const ic=({processInjectionsWithConflictResolution:e,setError:t,showAddressError:o})=>{const[r,s]=u.useState(!1),a=u.useRef(!1);return u.useEffect(()=>{const c=async()=>{const d=new URLSearchParams(window.location.search),p=d.get("github"),l=d.get("codeberg");let m=si(d);if(m){if(l&&!l.includes("codeberg.org"))m=`https://codeberg.org/${l}`;else if(p&&!p.includes("github.com"))m=`https://github.com/${p}`;else if(!p&&!l){const g=ii("forgejo",m);if("error"in g){o(g.error);return}m=g.url}s(!0),console.log("[useConfigLoader] Loading from URL parameter:",m);try{const g=await ri(m);console.log("[useConfigLoader] Fetch result:",{configLength:g.config.length,footprintsCount:g.footprints.length,outlinesCount:g.outlines.length,configPath:g.configPath,rateLimitWarning:g.rateLimitWarning}),g.rateLimitWarning&&t(g.rateLimitWarning);const b=ti(g.footprints,g.outlines,g.templates);await e(b,g.config)}catch(g){console.error("[useConfigLoader] Failed to load from remote repository:",g),o(`Failed to load from remote repository: ${g instanceof Error?g.message:String(g)}`)}finally{s(!1)}}};a.current||(a.current=!0,c())},[e,t,o]),{isLoading:r}},Sr="background-preview-",ac=()=>({version:0,active:null,settledVersion:null,settledRequestKey:null}),cc=e=>!e||!e.startsWith(Sr)?null:e.slice(Sr.length),Er=(e,t,o,r)=>JSON.stringify([e,t,o,r]),lc=(e,t,o,r)=>{var a;if(!o)return!1;const s=((a=e.active)==null?void 0:a.requestKey)??e.settledRequestKey;return s===t||r!==void 0&&s===r},dc=(e,t)=>{e.version+=1;const r={requestId:`${t.isManual?"ergogen-manual":"ergogen-generate"}-${e.version}-${t.now??Date.now()}`,version:e.version,targetConfigId:t.targetConfigId,requestKey:t.requestKey,isManual:t.isManual};return e.active=r,e.settledVersion=null,e.settledRequestKey=null,r},uc=(e,t)=>{const o=cc(t.requestId);if(o!==null)return{kind:"background-preview",configId:o};if(!e.active||t.requestId!==e.active.requestId)return{kind:"stale"};const r=e.active;return e.active=null,t.type==="error"?(e.settledVersion=null,e.settledRequestKey=null,{kind:"active-error",isManual:r.isManual}):t.type==="success"?(e.settledVersion=r.version,e.settledRequestKey=r.requestKey,{kind:"active-success",version:r.version,targetConfigId:r.targetConfigId,isManual:r.isManual}):(e.settledVersion=null,e.settledRequestKey=null,{kind:"active-unknown",isManual:r.isManual})},pc=(e,t)=>e.active===null&&e.settledVersion!==null&&t===e.settledVersion,$n=e=>{e.active=null,e.settledVersion=null,e.settledRequestKey=null},Rr=e=>{e.version+=1,e.active=null,e.settledVersion=null,e.settledRequestKey=null};class ze extends Error{constructor(o,r){super(r);Xe(this,"name","AutorouteFailure");Xe(this,"reason");this.reason=o}}const fc=2e4,hc='The autorouter reads only KiCad 8 boards. Please add "template: kicad8" to your PCB definition.',mc=({name:e,message:t,code:o})=>e==="KicadPcbError"&&o==="kicad-version-unsupported"?new ze("unsupported_board",hc):e==="UnsupportedBoardError"?new ze("unsupported_board",t):e==="KicadPcbError"||e==="DsnParseError"||e==="ExtraRulesError"?new ze("parse_error",t):new ze("unknown",t),gc=(e,t,o,r,s)=>new Promise((a,c)=>{const d=new AbortController,p={signal:d.signal},l=()=>{d.abort(),s()},m=b=>{l(),c(b)},g=()=>m(new ze("worker_crash","The autorouter stopped unexpectedly."));e.addEventListener("message",b=>{const k=b.data;k.id===t.id&&(k.type==="progress"?r==null||r(k.progress):k.type==="success"?(l(),a(k.result)):m(mc(k.error)))},p),e.addEventListener("error",g,p),e.addEventListener("messageerror",g,p);for(const b of o.cancel)b.addEventListener("abort",()=>m(b.reason),p);o.timeout.addEventListener("abort",()=>m(new ze("timeout",`Routing did not finish within ${t.settings.timeLimitSeconds} seconds.`)),p);try{e.postMessage(t)}catch(b){m(b)}}),ai=({createWorker:e=la,watchdog:t=o=>AbortSignal.timeout(o)}={})=>{let o,r=1;return{routePcb:async(c,{settings:d,signal:p,onProgress:l})=>{if(o)throw new ze("unknown","Another board is still being routed.");p==null||p.throwIfAborted();const m=e();if(!m)throw new ze("unavailable","This browser cannot start the autorouter.");const g=new AbortController;o=g;let b=!1;const k=()=>{b||(b=!0,m.terminate(),o===g&&(o=void 0))},v=performance.now();try{return{...await gc(m,{type:"route",id:r++,pcb:c,settings:d},{cancel:p?[p,g.signal]:[g.signal],timeout:t(d.timeLimitSeconds*1e3+fc)},l,k),durationMs:performance.now()-v}}finally{k()}},dispose:()=>o==null?void 0:o.abort()}},bc=20240108,ci="_routed",wc=e=>{const t=e.match(/\(version\s+"?(\d+)"?\s*\)/);return t?Number(t[1]):null},li=(e,t,o)=>{if(e.startsWith("_")||e.endsWith(ci)||Object.hasOwn(t,e))return"none";const r=wc(o);return r!==null&&r>=bc?"eligible":"unsupported"},di=(e,t,o)=>li(e,t,o)==="eligible",ui=(e,t)=>{if(!t(e))return e;let o=2;for(;t(`${e}_${o}`);)o++;return`${e}_${o}`},pi=(e,t,o,r)=>{const s=[...Object.values(o),...Object.values(r)].find(a=>a.sourceName===e);return s?s.routedName:ui(`${e}${ci}`,a=>t.includes(a)||Object.hasOwn(o,a)||Object.hasOwn(r,a))},fi=(e,t)=>{const o=Object.values(t);if(o.length===0)return{results:e,routedExposedNames:{}};const r=(e==null?void 0:e.pcbs)??{},s=new Set([...Object.keys(r),...o.map(l=>l.routedName)]),a={};for(const l of o){if(!Object.hasOwn(r,l.routedName)){a[l.routedName]=l.routedName;continue}const m=ui(l.routedName,g=>s.has(g));s.add(m),a[l.routedName]=m}const c={};for(const[l,m]of Object.entries(r)){c[l]=m;for(const g of o)g.sourceName===l&&(c[a[g.routedName]]=g.pcb)}for(const l of o)Object.hasOwn(r,l.sourceName)||(c[a[l.routedName]]=l.pcb);const d={},p={};for(const l of o)d[l.sourceName]=l.dsn,p[l.sourceName]=l.ses;return{results:{...e,pcbs:c,pcbDsns:d,pcbSess:p},routedExposedNames:a}},Pr=e=>e.replace(/"(?:[^"\\]|\\.)*"|\((uuid|tstamp)\s+(?:"[^"]*"|[^\s()"]+)\s*\)|\((date)\s+"\d{4}-\d{2}-\d{2}"\s*\)/g,(t,o,r)=>o||r?`(${o??r})`:t),Ir=new WeakMap,yc=(e,t)=>{const o=e.sourcePcb;if(t===o)return!0;const r=Ir.get(e);if((r==null?void 0:r.current)===t&&r.source===o)return r.matches;const s=Pr(t)===Pr(o);return Ir.set(e,{current:t,source:o,matches:s}),s},hi=(e,t,o)=>{if(t&&!Object.hasOwn(t,e.sourceName))return"orphaned";if(o!==e.settingsKey)return"stale";const r=t==null?void 0:t[e.sourceName];return r===void 0||yc(e,r)?"fresh":"stale"},Lr=e=>`${e} has no connections left to route.`,Dr=e=>e===1?"1 connection is still unrouted":`${e} connections are still unrouted`,xc=(e,t)=>{const o=`Finish ${e.unrouted===1?"it":"them"} in KiCad.`;return e.stoppedBy==="time"?`Autorouting of ${e.sourceName} stopped after ${t} seconds and delivered the best partial result (${Dr(e.unrouted)}). ${o}`:`${e.routedName}.kicad_pcb is partially routed: ${Dr(e.unrouted)}. ${o}`},kc={offline:"You appear to be offline, and the autorouter needs a connection the first time it runs.",reload:"If a new version of the app was released, reload the page and try again."},vc=(e,t,o)=>{const r=o?` ${kc[o]}`:"";return`Autorouting of ${e} failed: ${t.replace(/\.$/,"")}.${r} Your other outputs are unaffected.`},Cn="byConfig",mi=3e3,gi=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),Ar=e=>typeof e=="string"&&e.length>0&&e!=="__proto__",_c=e=>gi(e)&&Ar(e.sourceName)&&Ar(e.routedName)&&typeof e.pcb=="string"&&typeof e.sourcePcb=="string"&&typeof e.dsn=="string"&&typeof e.ses=="string"&&typeof e.settingsKey=="string"&&(e.status==="complete"||e.status==="partial")&&(e.stoppedBy==="converged"||e.stoppedBy==="passes"||e.stoppedBy==="effort"||e.stoppedBy==="time")&&typeof e.unrouted=="number"&&Number.isSafeInteger(e.unrouted)&&e.unrouted>=0&&typeof e.durationMs=="number"&&Number.isFinite(e.durationMs)&&e.durationMs>=0,jc=e=>{const t={};if(!gi(e))return t;for(const[o,r]of Object.entries(e))_c(r)&&r.routedName===o&&(t[o]=r);return t},Vn=async(e,t,o=AbortSignal.timeout(mi))=>{try{return o.aborted?!1:await new Promise(r=>{const s=indexedDB.open("ergogen:routed-pcbs",1);let a=!1;const c=p=>{a||(a=!0,o.removeEventListener("abort",d),r(p))},d=()=>c(!1);o.addEventListener("abort",d,{once:!0}),s.addEventListener("blocked",d),s.onerror=d,s.onupgradeneeded=()=>s.result.createObjectStore(Cn),s.onsuccess=()=>{const p=s.result;try{if(a)return;const l=p.transaction(Cn,e);l.oncomplete=()=>c(!0),l.onabort=d,t(l.objectStore(Cn))}catch{d()}finally{p.close()}}})}catch{return!1}},zr=new WeakMap,bi=()=>{try{if(typeof indexedDB!="object"||indexedDB===null)return null;let e=zr.get(indexedDB);return e||(e=new Map,zr.set(indexedDB,e)),e}catch{return null}},$c=(e,t)=>t.aborted?Promise.resolve(!1):new Promise(o=>{let r=!1;const s=c=>{r||(r=!0,t.removeEventListener("abort",a),o(c))},a=()=>s(!1);t.addEventListener("abort",a,{once:!0}),Promise.all(e).then(()=>s(!0),()=>s(!0))}),wi=(e,t)=>{const o=bi();if(!o)return Vn("readwrite",t).then(()=>{});const r=o.get(e),a=(async()=>{r&&await r,await Vn("readwrite",t)})(),c=a.catch(()=>{});return o.set(e,c),c.finally(()=>{o.get(e)===c&&o.delete(e)}),a},yi=async e=>{const t=Object.create(null);if(!e.length)return t;const o=bi();if(!o)return{};const r=AbortSignal.timeout(mi),s=e.map(c=>o.get(c)).filter(c=>c!==void 0);return s.length&&!await $c(s,r)?{}:await Vn("readonly",c=>{for(const d of e){const p=c.get(d);p.onsuccess=()=>{const l=jc(p.result);Object.keys(l).length&&(t[d]=l)}}},r)?t:{}},Cc=async e=>(await yi([e]))[e]??{},Nr=async(e,t)=>{await wi(e,o=>o.put(t,e))},Or=async e=>{await wi(e,t=>t.delete(e))},Be={trackWidthMm:.15,clearanceMm:.2,viaDiameterMm:.56,viaDrillMm:.3,edgeClearanceMm:.2,holeClearanceMm:.2,minNeckWidthMm:.15,minTrackWidthMm:.1,minClearanceMm:.1,minViaDiameterMm:.25,minViaDrillMm:.15,extraRulesJson:"",maxPasses:200,timeLimitSeconds:300,seed:1},Sc=["trackWidthMm","clearanceMm","viaDiameterMm","viaDrillMm","edgeClearanceMm","holeClearanceMm","minNeckWidthMm","minTrackWidthMm","minClearanceMm","minViaDiameterMm","minViaDrillMm"],Ec={maxPasses:{min:1,max:2e3},timeLimitSeconds:{min:10,max:1800},seed:{min:0,max:Number.MAX_SAFE_INTEGER}},dt=e=>Math.round(e*1e3),xi=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),Rc=(e,t)=>typeof e=="number"&&Number.isFinite(dt(e))&&dt(e)>=1?e:Be[t],Sn=(e,t)=>{if(typeof e!="number"||!Number.isFinite(e))return Be[t];const{min:o,max:r}=Ec[t];return Math.min(r,Math.max(o,Math.round(e)))},Yt=e=>{const t=xi(e)?e:{},o=Object.fromEntries(Sc.map(r=>[r,Rc(t[r],r)]));return dt(o.viaDrillMm)>=dt(o.viaDiameterMm)&&(o.viaDiameterMm=Be.viaDiameterMm,o.viaDrillMm=Be.viaDrillMm),dt(o.minViaDrillMm)>=dt(o.minViaDiameterMm)&&(o.minViaDiameterMm=Be.minViaDiameterMm,o.minViaDrillMm=Be.minViaDrillMm),o.minNeckWidthMm=Math.min(o.minNeckWidthMm,o.trackWidthMm),{...o,extraRulesJson:typeof t.extraRulesJson=="string"?t.extraRulesJson:"",maxPasses:Sn(t.maxPasses,"maxPasses"),timeLimitSeconds:Sn(t.timeLimitSeconds,"timeLimitSeconds"),seed:Sn(t.seed,"seed")}},Pc=e=>{if(e.trim()==="")return{};let t;try{t=JSON.parse(e)}catch(o){return{error:`The advanced rules are not valid JSON: ${o instanceof Error?o.message:String(o)}`}}return xi(t)?{rules:t}:{error:"The advanced rules must be a JSON object."}},ao=e=>JSON.stringify(Object.fromEntries(Object.keys(Be).map(t=>[t,e[t]]))),Kn="ergogen:config",nn="ergogen:multi-config",Hn="LOCAL_STORAGE_CONFIG",Mr=5e3,ki=e=>!e||!Array.isArray(e)?e:e.filter(t=>{if(!Array.isArray(t)||t.length!==3)return!0;const[o]=t;return!(o==="outline"&&!be("outlines")||o==="template"&&!be("templates"))}),Ic=e=>{if(!e||!Array.isArray(e))return null;const t=e.some(a=>Array.isArray(a)&&a[0]==="outline"),o=e.some(a=>Array.isArray(a)&&a[0]==="template"),r=t&&!be("outlines"),s=o&&!be("templates");if(r||s){const a=[];return r&&a.push("outlines"),s&&a.push("templates"),`Custom ${a.join(" and ")} were skipped because the respective feature flags are disabled in settings.`}return null},Lc=e=>{if(!e||typeof e!="object")return null;const t=e;if(!t.pcbs||typeof t.pcbs!="object")return null;const o=t.pcbs;for(const r of Object.values(o))if(r&&typeof r=="object"&&(!r.template||r.template==="kicad5")){const s=r.footprints;if(s&&typeof s=="object"){for(const a of Object.values(s))if(a&&typeof a=="object"&&typeof a.what=="string"&&a.what.startsWith("ceoloide"))return'KiCad 5 is deprecated. Please add "template: kicad8" to your PCB definitions to avoid errors when opening PCB files with KiCad 8 or newer.'}}return null},Dc=(e,t)=>{if(e&&typeof e=="object"){const o=e;return o.points&&t?{...o,pcbs:void 0,cases:void 0}:o}return e},Jn=e=>{var t;return((t=e==null?void 0:e.getRealtimeConfigInput)==null?void 0:t.call(e))??(e==null?void 0:e.configInput)??""},Wr="Legacy Config",Ac="Legacy Config (older)",En=()=>({version:2,activeConfigId:null,configs:[]}),zc=(e,t)=>{if(!e)return{container:En()};try{const o=JSON.parse(e);if(o&&typeof o.version=="number"){const r=(o.configs||[]).map(s=>({...s,createdAt:s.createdAt||t,updatedAt:s.updatedAt||t}));return{container:{...o,configs:r}}}}catch(o){return{container:En(),readError:o}}return{container:En()}},Fr=e=>{if(e===null)return"";let t;try{t=JSON.parse(e)}catch{return e}return typeof t=="string"?t:e},Rn=e=>e.trim()==="",Nc=(e,t,o)=>{const{container:r,readError:s}=zc(e.multiConfig,t),a=Fr(e.legacyConfig),c=Fr(e.singleConfig),d=Rn(c)?a:c;if(Rn(d))return{container:r,stored:e,readError:s};const p=r.configs.some(h=>h.name===Wr),l=h=>p&&r.configs.some(I=>I.config===h),m=new Set(r.configs.map(h=>h.name)),g=(h,I)=>{let E=h;for(let L=2;m.has(E);L++)E=`${h} ${L}`;return m.add(E),{id:o(),name:E,config:I,createdAt:t,updatedAt:t}},b=[{name:Ac,text:a===d?"":a},{name:Wr,text:d}].filter(({text:h})=>!Rn(h)&&!l(h)).map(({name:h,text:I})=>g(h,I)),k={...e,legacyConfig:null,singleConfig:null};if(b.length===0)return{container:r,stored:k,readError:s};const v={version:2,activeConfigId:p?r.activeConfigId:b[b.length-1].id,configs:[...r.configs,...b]};return{container:v,stored:{...k,multiConfig:JSON.stringify(v)},readError:s}},st=(e,t)=>{if(typeof window>"u")return t;try{const o=localStorage.getItem(e);return o!==null?JSON.parse(o):t}catch{return t}},Pn=()=>({debug:st("ergogen:config:debug",!1),autoGen:st("ergogen:config:autoGen",!0),autoGen3D:st("ergogen:config:autoGen3D",!0),kicanvasPreview:st("ergogen:config:kicanvasPreview",!0),stlPreview:st("ergogen:config:stlPreview",!0),autorouting:st("ergogen:config:autorouting",!1),sendUsageMetrics:cn()}),vi=u.createContext(null),Ct=()=>typeof window<"u"&&window.crypto&&window.crypto.randomUUID?window.crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,e=>{const t=Math.random()*16|0;return(e==="x"?t:t&3|8).toString(16)}),In=(e,t)=>{let o=0;for(const r of e){const s=r.name.match(t);if(s){const a=parseInt(s[1],10);!isNaN(a)&&a>o&&(o=a)}}return o+1},on="ergogen:deleted-config",Oc=e=>{try{const t=localStorage.getItem(on),o={version:1,configs:[]};if(t){const s=JSON.parse(t);s&&Array.isArray(s.configs)&&(o.configs=s.configs,s.version!==void 0&&(o.version=s.version))}const r={...e,deletedAt:new Date().toISOString()};o.configs.push(r),localStorage.setItem(on,JSON.stringify(o))}catch(t){console.error("Failed to save deleted config to storage:",t)}},Ur=()=>{try{const e=localStorage.getItem(on);if(!e)return;const t=JSON.parse(e);if(!t||!Array.isArray(t.configs))return;let o=t.configs;const r=Date.now(),s=90*24*60*60*1e3;o=o.filter(c=>{const d=new Date(c.deletedAt).getTime();return r-d<=s}),o.length>100&&(o.sort((c,d)=>{const p=new Date(c.updatedAt).getTime(),l=new Date(d.updatedAt).getTime();return p-l}),o=o.slice(o.length-100));const a={version:t.version||1,configs:o};localStorage.setItem(on,JSON.stringify(a))}catch(e){console.error("Failed to prune deleted configs:",e)}},Tr=e=>{if(!e)return;let t="";if(typeof e=="string")t=e;else if(Array.isArray(e))t=e.join("");else return;return t=t.replace(/width="[^"]+"/,'width="284px"').replace(/height="[^"]+"/,'height="134px"'),t=t.replace(/<svg/,'<svg style="background-color: rgb(51,51,51);"'),t=t.replaceAll(/stroke="#000"/g,'stroke="#AAA"'),t=t.replaceAll(/stroke:#000/g,"stroke:#AAA"),t},Ce=(e,t,o=2)=>{if(typeof window>"u")return;const r={version:o,activeConfigId:t,configs:e};localStorage.setItem(nn,JSON.stringify(r))},Mc=()=>{if(typeof window>"u")return{version:2,activeConfigId:null,configs:[]};const e={multiConfig:localStorage.getItem(nn),legacyConfig:localStorage.getItem(Hn),singleConfig:localStorage.getItem(Kn)},t=Nc(e,new Date().toISOString(),Ct);t.readError&&console.error("Failed to parse multi-config storage:",t.readError);const o=[[nn,"multiConfig"],[Hn,"legacyConfig"],[Kn,"singleConfig"]];for(const[r,s]of o){const a=t.stored[s];a!==e[s]&&(a===null?localStorage.removeItem(r):localStorage.setItem(r,a))}return t.container},Wc=({initialInjectionInput:e,hashError:t,autorouterFactory:o=ai,children:r})=>{const[s]=u.useState(()=>{if(typeof window>"u")return!1;const w=localStorage.getItem(Hn),_=localStorage.getItem(Kn);return!!(w||_)}),[a]=u.useState(()=>{if(typeof window>"u")return 2;const w=localStorage.getItem(nn);if(w)try{const _=JSON.parse(w);if(_&&typeof _.version=="number")return _.version}catch(_){console.warn("Failed to parse loaded version:",_)}return 1}),[c]=u.useState(()=>Mc()),[d,p]=u.useState(()=>c.configs),[l,m]=u.useState(()=>c.activeConfigId),[g,b]=u.useState(!1),[k,v]=u.useState(null),[h,I]=u.useState(()=>{if(c.activeConfigId){const w=c.configs.find(_=>_.id===c.activeConfigId);return w?w.config:""}return""}),E=u.useRef(d),L=u.useRef(l),P=u.useRef(g),j=u.useRef(k),O=u.useRef(h),[M,N]=u.useState(0),S=u.useRef(0),F=u.useCallback(()=>{S.current+=1,N(S.current)},[]),z=u.useCallback(()=>S.current,[]);u.useEffect(()=>{E.current=d},[d]),u.useEffect(()=>{L.current=l,P.current=g},[l,g]),u.useEffect(()=>{j.current=k},[k]),u.useEffect(()=>{O.current=h},[h]);const x=u.useRef(h);u.useEffect(()=>{x.current=h},[h]);const y=u.useCallback(w=>{x.current=w},[]),A=u.useCallback(()=>x.current,[]),U=u.useRef(void 0),R=u.useRef(null),D=u.useRef(null),T=u.useCallback(()=>{D.current&&(clearTimeout(D.current.timeoutId),D.current=null)},[]),K=u.useCallback(()=>{const w=D.current;w&&(T(),G(w.name,w.payload))},[T]),re=u.useCallback(()=>{if(K(),R.current){const{timeoutId:w,payload:_,configId:C}=R.current;clearTimeout(w),G("keyboard_generated",_),U.current=C,R.current=null}},[K]),te=u.useCallback(()=>{U.current=void 0,K(),R.current&&(clearTimeout(R.current.timeoutId),R.current=null)},[K]),[H,W]=yr("ergogen:injection",e),[ee,X]=u.useState(null),[ne,le]=u.useState(null),[we,ke]=u.useState(null),[je,Le]=u.useState(null),[De,Qe]=u.useState(null),Nt=u.useRef(De);Nt.current=De;const[Ot,et]=u.useState(0),Se=u.useRef(ac()),Mt=u.useRef(null),[$,Z]=u.useState({}),q=u.useRef($),[ie,de]=u.useState({}),oe=u.useRef(ie),[Ee,fn]=u.useState({}),Wt=u.useRef(null),ft=u.useRef([]),tt=u.useRef(new Map),Ft=u.useRef(!1),He=u.useRef(0),ht=u.useRef(null),nt=u.useCallback(()=>{He.current+=1,ht.current=null,ft.current=[],Ft.current=!1;for(const w of tt.current.values())w.abort();tt.current.clear(),q.current={},Z({}),oe.current={},de({}),fn({})},[]),Ae=u.useCallback(()=>{var w;(w=Mt.current)==null||w.cancel(),Rr(Se.current),Qe(null),he(!1),ve(!1),nt()},[nt]),[ae,po]=yr("ergogen:settings",Pn()),Oe=(ae==null?void 0:ae.debug)??!1,Me=(ae==null?void 0:ae.autoGen)??!0,We=(ae==null?void 0:ae.autoGen3D)??!0,mt=(ae==null?void 0:ae.kicanvasPreview)??!0,Je=(ae==null?void 0:ae.stlPreview)??!0,fo=u.useRef(Je);fo.current=Je;const[Ge,Bi]=u.useState(cn),Ve=u.useRef(ae);Ve.current=ae;const ho=u.useRef(Me);ho.current=Me;const hn=u.useRef(Ge);hn.current=Ge;const ue=u.useCallback(w=>{const _=Ve.current||Pn(),C=w(_);Ve.current=C,po(C)},[po]),mo=u.useCallback(w=>{ue(_=>{const C=typeof w=="function"?w(_.debug):w;return{..._,debug:C}})},[ue]),go=u.useCallback(w=>{ue(_=>{const C=typeof w=="function"?w(_.autoGen):w;return{..._,autoGen:C}})},[ue]),bo=u.useCallback(w=>{ue(_=>{const C=typeof w=="function"?w(_.autoGen3D):w;return{..._,autoGen3D:C}})},[ue]),wo=u.useCallback(w=>{ue(_=>{const C=typeof w=="function"?w(_.kicanvasPreview):w;return{..._,kicanvasPreview:C}})},[ue]),yo=u.useCallback(w=>{ue(_=>{const C=typeof w=="function"?w(_.stlPreview):w;return{..._,stlPreview:C}})},[ue]),qe=(ae==null?void 0:ae.autorouting)??!1,xo=ae==null?void 0:ae.autoroutingSettings,ko=u.useMemo(()=>Yt(xo),[xo]),vo=He.current;u.useEffect(()=>{if(!qe||g||!l)return;const w=q.current;if(Object.keys(w).length)return;const _=Cc(l).then(C=>{vo!==He.current||l!==L.current||w!==q.current||!Object.keys(C).length||(q.current=C,Z(C))});return ht.current=_,()=>{ht.current=null}},[l,qe,g,vo]);const Ut=u.useCallback(w=>{q.current=w,Z(w);const _=L.current;!_||P.current||(Object.keys(w).length?Nr(_,w):Or(_))},[]),_o=u.useCallback(w=>{const _=Ve.current||Pn(),C=typeof w=="function"?w(_.autorouting??!1):w;ue(B=>({...B,autorouting:C})),C||nt()},[ue,nt]),jo=u.useCallback(w=>{ue(_=>({..._,autoroutingSettings:Yt(w)}))},[ue]),$o=u.useCallback(()=>{ue(w=>({...w,autoroutingSettings:{...Be}}))},[ue]),Fe=u.useCallback((w,_)=>{fn(C=>{if(_!==null)return{...C,[w]:_};if(!Object.hasOwn(C,w))return C;const{[w]:B,...J}=C;return J})},[]),mn=u.useCallback((w,_)=>{const C=oe.current[w];C&&(oe.current={...oe.current,[w]:{...C,..._}},de(oe.current))},[]),gt=u.useCallback(w=>{if(!Object.hasOwn(oe.current,w))return;const{[w]:_,...C}=oe.current;oe.current=C,de(C)},[]),Co=u.useCallback(async(w,_)=>{const{sourceName:C,routedName:B}=w,J=new AbortController;tt.current.set(B,J),mn(B,{state:"routing"});const Q=()=>_===He.current&&!J.signal.aborted;try{Wt.current??(Wt.current=o());const V=await Wt.current.routePcb(w.sourcePcb,{settings:w.settings,signal:J.signal,onProgress:({phase:Y,pass:fe,conflicts:ye,netsRouted:Pe,netsTotal:rt})=>{const Te={phase:Y,pass:fe,conflicts:ye,netsRouted:Pe,netsTotal:rt},pe=oe.current[B],Ie=Object.keys(Te).some(ge=>(pe==null?void 0:pe[ge])!==Te[ge]);Q()&&Ie&&mn(B,Te)}});if(ht.current&&await ht.current,!Q())return;if(gt(B),V.pcb===w.sourcePcb){Fe(C,Lr(C));return}const se={sourceName:C,routedName:B,pcb:V.pcb,dsn:V.dsn,ses:V.ses,sourcePcb:w.sourcePcb,settingsKey:w.settingsKey,status:V.status,unrouted:V.unrouted,stoppedBy:V.stoppedBy,durationMs:V.durationMs},me={};for(const[Y,fe]of Object.entries(q.current))fe.sourceName!==C&&(me[Y]=fe);me[B]=se,Ut(me),G("autorouting_completed",{duration_ms:Math.round(V.durationMs),status:V.status,nets_total:V.netsTotal,unrouted:V.unrouted,stopped_by:V.stoppedBy}),Fe(C,V.status==="partial"?xc(se,w.settings.timeLimitSeconds):null)}catch(V){if(!Q())return;gt(B);const se=V instanceof ze?V.reason:"unknown";if(G("autorouting_failed",{reason:se}),se==="no_nets"){Fe(C,Lr(C));return}const me=V instanceof Error?V.message:String(V),fe=typeof navigator<"u"&&navigator.onLine===!1?"offline":"reload";Fe(C,vc(C,me,se==="worker_crash"?fe:void 0))}finally{tt.current.get(B)===J&&tt.current.delete(B)}},[o,mn,gt,Fe,Ut]),So=u.useCallback(async()=>{if(Ft.current)return;Ft.current=!0;const w=He.current;for(;w===He.current;){const _=ft.current.shift();if(_===void 0)break;const C=oe.current[_];C&&await Co(C,w)}w===He.current&&(Ft.current=!1)},[Co]),Eo=u.useCallback(w=>{var V,se,me;if(!(((V=Ve.current)==null?void 0:V.autorouting)??!1))return;const _=(se=Nt.current)==null?void 0:se.pcbs,C=_==null?void 0:_[w];if(typeof C!="string"||!di(w,q.current,C))return;const B=oe.current;if(Object.values(B).some(Y=>Y.sourceName===w))return;const J=Yt((me=Ve.current)==null?void 0:me.autoroutingSettings),Q=pi(w,Object.keys(_??{}),q.current,B);Fe(w,null),oe.current={...B,[Q]:{sourceName:w,routedName:Q,sourcePcb:C,settings:J,settingsKey:ao(J),state:"queued"}},de(oe.current),ft.current.push(Q),So()},[So,Fe]),Ro=u.useCallback(w=>{var _,C;(((_=Ve.current)==null?void 0:_.autorouting)??!1)&&(ft.current=ft.current.filter(B=>B!==w),(C=tt.current.get(w))==null||C.abort(),gt(w))},[gt]),Po=u.useCallback(w=>{var B;if(!(((B=Ve.current)==null?void 0:B.autorouting)??!1)||!Object.hasOwn(q.current,w))return;const{[w]:_,...C}=q.current;Ut(C),Fe(_.sourceName,null)},[Ut,Fe]),Io=u.useCallback(()=>fn({}),[]),{results:Lo,routedExposedNames:Do}=u.useMemo(()=>fi(De,$),[De,$]),Ao=Object.keys(ie).length>0,zo=Object.values(Ee).join(`
`)||null,bt=u.useCallback((w,_,C)=>{if(T(),C||!ho.current){G(w,_);return}const B=setTimeout(()=>{D.current=null,G(w,_)},Mr);D.current={name:w,payload:_,timeoutId:B}},[T]),No=u.useCallback(w=>{const _=typeof w=="function"?w(hn.current):w;hn.current=_,ka(_),Bi(_),ue(C=>({...C,sendUsageMetrics:_}))},[ue]);u.useEffect(()=>{Js()},[Ge]);const[Ke,Oo]=u.useState(!1),[Mo,Gi]=u.useState(!1),[Wo,Fo]=u.useState(!1),[Uo,To]=u.useState(!0),[Bo,Go]=u.useState(!0),[Vo,he]=u.useState(!1),[Ko,wt]=u.useState(!1),$e=u.useRef(null),Re=u.useRef(null),gn=u.useRef(!1),[Ho,ve]=u.useState(!1),Jo=u.useRef(!0),bn=u.useRef(null);u.useEffect(()=>{Ur()},[]),u.useEffect(()=>{t&&X(t)},[t]);const wn=u.useRef(null),Vi=u.useCallback(w=>{wn.current=w,X(w)},[]),qo=u.useCallback(()=>{wn.current=null,X(null)},[]),Yo=u.useCallback(()=>le(null),[]),Xo=u.useCallback(()=>ke(null),[]),Zo=u.useCallback(()=>Le(null),[]),Qo=u.useCallback(w=>{const _=w.data;pc(Se.current,_.configVersion)&&(_.type==="error"?(console.error("--- JSCAD worker error:",_.error),ve(!1),he(!1)):_.type==="success"&&_.results&&(Qe(_.results),et(C=>C+1),ve(!1),he(!1)))},[]),er=u.useRef(Qo);er.current=Qo;const Tt=u.useCallback(()=>{Re.current&&(Re.current.terminate(),Re.current=null);const w=Ts();return w?(gn.current=!1,w.onmessage=_=>er.current(_),w.onerror=_=>{w.terminate(),Re.current===w&&(Re.current=null),gn.current=!0,ve(!1),he(!1),en(_.message||"Worker crash",!1,"jscad_worker","STL_WORKER_FAILED")},Re.current=w):console.warn("Failed to initialize JSCAD worker."),w},[]),tr=u.useCallback(w=>{var B,J,Q,V,se,me;const _=w.data,C=uc(Se.current,_);if(C.kind==="background-preview"){const Y=C.configId;if(_.type==="success"&&_.results){const fe=_.results,ye=((J=(B=fe.outlines)==null?void 0:B.preview)==null?void 0:J.svg)||((Q=fe.demo)==null?void 0:Q.svg),Pe=Tr(ye);Pe&&p(rt=>{const Te=rt.map(pe=>pe.id===Y?{...pe,previewSvg:Pe}:pe);return Ce(Te,L.current,2),Te})}else _.type==="error"&&console.warn(`Background generation failed for config ${Y}:`,_.error);return}if(C.kind!=="stale"){if(C.kind==="active-error"){const Y=_.type==="error"&&_.error||"Unknown worker error",fe=_.type==="error"?_.code:"UNCLASSIFIED";console.error("--- Ergogen worker error:",Y),X(Y),he(!1),ve(!1),bt("generation_failed",{error_code:fe,error_kind:It[fe].kind,stored_configs_count:E.current.length,trigger:C.isManual?"manual":"auto"},C.isManual);return}if(C.kind==="active-success")if(_.type==="success"&&_.warnings&&_.warnings.length>0&&le(Y=>(Y?Y+`
`:"")+_.warnings.join(`
`)),_.type==="success"&&_.results){const Y=_.results,fe=bn.current?performance.now()-bn.current:0;bt("generation_completed",{duration_ms:Math.round(fe),points_count:Y.points?Object.keys(Y.points).length:0,pcbs_count:Y.pcbs?Object.keys(Y.pcbs).length:0,cases_count:Y.cases?Object.keys(Y.cases).length:0,has_outlines:!!Y.outlines,stored_configs_count:E.current.length,trigger:C.isManual?"manual":"auto"},C.isManual);try{const pe=_e.dump(Y.canonical||{}),Ie=_e.dump(Y.points||{}),ge=Ia(pe,Ie,Math.round(fe),U.current);if(ge.config_id!==U.current){R.current&&clearTimeout(R.current.timeoutId);const qi=setTimeout(()=>{G("keyboard_generated",ge),U.current=ge.config_id,R.current=null},Mr);R.current={timeoutId:qi,payload:ge,configId:ge.config_id}}}catch(pe){console.error("Failed to generate keyboard configuration analytics:",pe)}const ye=((se=(V=Y.outlines)==null?void 0:V.preview)==null?void 0:se.svg)||((me=Y.demo)==null?void 0:me.svg),Pe=Tr(ye),rt=C.targetConfigId;Pe&&rt&&p(pe=>{const Ie=pe.map(ge=>ge.id===rt?{...ge,previewSvg:Pe}:ge);return Ce(Ie,L.current,2),Ie});let Te=!1;if(fo.current&&Y.cases&&Object.keys(Y.cases).length>0){for(const Ie of Object.keys(Y.cases)){const ge=Y.cases[Ie];ge!=null&&ge.jscad&&(Y.cases[Ie].stl=void 0)}const pe=Re.current??(gn.current?Tt():null);if(pe){Te=!0,ve(!0);const Ie={type:"batch_jscad_to_stl",results:Y,configVersion:C.version};pe.postMessage(Ie)}}Qe(Y),et(pe=>pe+1),Te||(ve(!1),he(!1))}else ve(!1),he(!1);else he(!1),ve(!1)}},[bt,Tt]),nr=u.useRef(tr);nr.current=tr;const ot=u.useCallback(()=>{$e.current&&($e.current.terminate(),$e.current=null,wt(!1));const w=ro();return w?(w.onmessage=_=>nr.current(_),w.onerror=_=>{w.terminate(),$e.current===w&&($e.current=null,wt(!1));const C=_.message||"Ergogen worker error";$n(Se.current),X(C),he(!1),ve(!1),en(_.message||"Worker crash",!1,"ergogen_worker","GENERATION_WORKER_FAILED")},$e.current=w,wt(!0)):(wt(!1),console.warn("Failed to initialize Ergogen worker.")),w},[]);u.useEffect(()=>($e.current||ot(),Re.current||Tt(),()=>{$e.current&&($e.current.terminate(),$e.current=null,wt(!1)),Re.current&&(Re.current.terminate(),Re.current=null),nt()}),[ot,Tt,nt]),u.useEffect(()=>{const w=()=>{document.visibilityState==="hidden"&&re()};return window.addEventListener("visibilitychange",w),window.addEventListener("pagehide",re),()=>{window.removeEventListener("visibilitychange",w),window.removeEventListener("pagehide",re),re()}},[re]);const yn=u.useRef({debug:Oe,autoGen:Me,autoGen3D:We,kicanvasPreview:mt,stlPreview:Je,autorouting:qe,sendUsageMetrics:Ge});u.useEffect(()=>{const w={debug:Oe,autoGen:Me,autoGen3D:We,kicanvasPreview:mt,stlPreview:Je,autorouting:qe,sendUsageMetrics:Ge},{sendUsageMetrics:_,...C}=w;if(Jo.current)Jo.current=!1,yn.current=w,G("settings_loaded",{...C});else{const B=yn.current,J=Object.keys(w).find(Q=>w[Q]!==B[Q]);yn.current=w,G("setting_changed",{...J?{setting_name:J,setting_value:w[J]}:{},...C})}},[Oe,Me,We,mt,Je,qe,Ge]);const or=u.useCallback(w=>{let _="UNKNOWN",C=null;try{C=JSON.parse(w),_="json"}catch{}try{C=_e.load(w),_="yaml"}catch{}return[_,C]},[]),Bt=u.useCallback(async(w,_,C={pointsonly:!0})=>{const B=w===void 0||w===O.current?x.current??O.current:w;if(!B)return;const J=ki(_),Q=Er(B,J,!!C.pointsonly,Oe),V=C.pointsonly?Er(B,J,!1,Oe):void 0;if(lc(Se.current,Q,C.skipIfCurrent,V))return;const[,se]=or(B);X(ye=>ye===wn.current?ye:null),le(null),ke(null),ve(!1),he(!0),bn.current=performance.now();const me=Lc(se);me&&le(me);const Y=Ic(_);Y&&ke(Y);const fe=Dc(se,C.pointsonly)||B;try{const ye=$e.current??ot();if(!ye){console.error("Worker not available for processing request."),$n(Se.current),he(!1),ve(!1),X("Worker not available for processing request.");return}const Pe=dc(Se.current,{requestKey:Q,targetConfigId:P.current?null:L.current,isManual:!!C.isManual});ye.postMessage({type:"generate",inputConfig:fe,injectionInput:J,requestId:Pe.requestId,options:{debug:Oe,svg:!0}})}catch(ye){$n(Se.current),he(!1),ve(!1);const Pe=typeof ye=="string"?ye:String(ye);X(Pe),bt("generation_failed",{error_code:"UNCLASSIFIED",error_kind:It.UNCLASSIFIED.kind,stored_configs_count:E.current.length,trigger:C.isManual?"manual":"auto"},!!C.isManual);return}},[or,X,le,ke,he,Oe,bt,ot]),Ue=u.useMemo(()=>Ds((w,_,C={pointsonly:!0})=>{if($e.current)return Bt(w,_,{...C,skipIfCurrent:!0})},300),[Bt]);Mt.current=Ue;const Ye=u.useCallback(async(w,_,C={pointsonly:!0})=>{Ue.cancel(),await Bt(w,_,C)},[Ue,Bt]),Gt=u.useCallback(w=>{const C=`Shared Config ${In(E.current,/^Shared\s+Config\s+(\d+)$/)}`,B=Ct(),J=new Date().toISOString(),Q={id:B,name:C,config:w,createdAt:J,updatedAt:J},V=[...E.current,Q];p(V),E.current=V,m(B),L.current=B,P.current=!1,j.current=null,O.current=w,x.current=w,b(!1),v(null),Ce(V,B),Object.keys(q.current).length&&Nr(B,q.current)},[]),Vt=u.useCallback(w=>{const _=O.current,C=typeof w=="function"?w(_):w;if(C!==_)if(O.current=C,x.current=C,I(C),P.current)C!==j.current&&Gt(C||"");else{const B=L.current;if(B){const J=E.current.map(Q=>Q.id===B?{...Q,config:C||"",updatedAt:new Date().toISOString()}:Q);E.current=J,p(J),Ce(J,B)}else{const Q=`Untitled ${In(E.current,/^Untitled\s+(\d+)$/)}`,V=Ct(),se=new Date().toISOString(),me={id:V,name:Q,config:C||"",createdAt:se,updatedAt:se},Y=[...E.current,me];E.current=Y,L.current=V,p(Y),m(V),Ce(Y,V)}}},[Gt]),rr=u.useCallback(w=>{if(te(),Ae(),w===null)F(),m(null),L.current=null,P.current=!1,j.current=null,b(!1),v(null),I(""),O.current="",x.current="",Ce(E.current,null);else{const _=E.current.find(C=>C.id===w);_&&(F(),m(w),L.current=w,P.current=!1,j.current=null,b(!1),v(null),I(_.config),O.current=_.config,x.current=_.config,Ce(E.current,w),G("config_selected",{stored_configs_count:E.current.length}))}},[te,Ae,F]),sr=u.useCallback((w,_)=>{F(),te(),Ae();const C=In(E.current,/^Untitled\s+(\d+)$/),B=_||`Untitled ${C}`,J=Ct(),Q=new Date().toISOString(),V={id:J,name:B,config:w,createdAt:Q,updatedAt:Q},se=[...E.current,V];return p(se),m(J),b(!1),v(null),I(w),G("config_created",{stored_configs_count:se.length}),E.current=se,L.current=J,P.current=!1,j.current=null,O.current=w,x.current=w,Ce(se,J),J},[te,Ae,F]),ir=u.useCallback((w,_)=>{const C=_.trim();if(!C)return X("Configuration name cannot be empty"),!1;const B=E.current.find(V=>V.id===w);if(!B)return!1;if(B.name===C)return!0;if(E.current.some(V=>V.id!==w&&V.name.trim().toLowerCase()===C.toLowerCase()))return X(`A configuration named "${C}" already exists.`),!1;const Q=E.current.map(V=>V.id===w?{...V,name:C,updatedAt:new Date().toISOString()}:V);return p(Q),E.current=Q,Ce(Q,L.current),G("config_renamed",{stored_configs_count:Q.length}),!0},[X]),ar=u.useCallback(w=>{te(),Ae();const _=E.current.find(C=>C.id===w);if(_){F();const C=Ct(),B=new Date().toISOString(),J={id:C,name:`${_.name} (Copy)`,config:_.config,createdAt:B,updatedAt:B},Q=[...E.current,J];p(Q),m(C),b(!1),v(null),I(_.config),E.current=Q,L.current=C,P.current=!1,j.current=null,O.current=_.config,x.current=_.config,Ce(Q,C),G("config_duplicated",{stored_configs_count:Q.length})}},[te,Ae,F]),cr=u.useCallback(w=>{const _=P.current;_||te();const C=L.current,B=E.current.find(se=>se.id===w),J=E.current.filter(se=>se.id!==w);p(J),E.current=J;const Q=C===w;J.length===0||Q?(m(null),L.current=null,_||(F(),Ae(),I(""),O.current="",x.current=""),Ce(J,null)):Ce(J,C),B&&(Oc(B),Or(w)),G("config_deleted",{stored_configs_count:J.length})},[te,Ae,F]),lr=u.useCallback(w=>{F(),te(),Ae(),P.current=!0,j.current=w,O.current=w,x.current=w,b(!0),v(w),I(w)},[te,Ae,F]),dr=u.useCallback(()=>{P.current&&Gt(O.current||"")},[Gt]),ur=u.useCallback(()=>{Ur()},[]),pr=u.useMemo(()=>{if(g)return"Shared Config";if(l){const w=d.find(_=>_.id===l);return w?w.name:""}return""},[g,l,d]),Ki=u.useMemo(()=>({setInjectionInput:W,setConfigInput:Vt,generateNow:Ye,getCurrentInjections:()=>H||[],setError:X}),[H,Ye,W,Vt,X]),{currentConflict:fr,processInjectionsWithConflictResolution:Hi,handleConflictResolution:hr,handleConflictCancel:mr}=ln(Ki),{isLoading:gr}=ic({processInjectionsWithConflictResolution:Hi,setError:X,showAddressError:Vi}),br=u.useRef(null);u.useEffect(()=>{if(t||gr)return;const w=new URLSearchParams(window.location.search);!si(w)&&h&&(br.current=L.current,Ye(h,H,{pointsonly:!1}))},[gr]);const wr=u.useRef(Ke);u.useEffect(()=>{wr.current&&!Ke&&(Rr(Se.current),he(!1),ve(!1),ot(),h&&Ye(h,H,{pointsonly:!We})),wr.current=Ke},[Ke,h,H,We,Ye,ot]),u.useEffect(()=>(localStorage.setItem("ergogen:injection",JSON.stringify(H)),Me&&!Ke?Ue(h,H,{pointsonly:!We}):Ue.cancel(),()=>{Ue.cancel()}),[h,H,Me,We,Ke,Ue]),u.useEffect(()=>{Ko&&(a===1||s)&&(console.log("Version 1 or legacy configuration detected on load. Triggering background preview generation for all configs missing a preview SVG..."),Ce(E.current,L.current,2),E.current.forEach(w=>{var _;!w.previewSvg&&w.id!==br.current&&(console.log(`Triggering background preview generation for: ${w.name}`),(_=$e.current)==null||_.postMessage({type:"generate",inputConfig:w.config,requestId:`background-preview-${w.id}`,options:{debug:!0,svg:!0}}))}))},[Ko,a,s]);const Ji=u.useMemo(()=>({configInput:h,getRealtimeConfigInput:A,updateRealtimeConfigInput:y,setConfigInput:Vt,configs:d,activeConfigId:l,activeConfigName:pr,isPreview:g,documentVersion:M,getDocumentVersion:z,selectConfig:rr,createNewConfig:sr,renameConfig:ir,duplicateConfig:ar,deleteConfig:cr,loadPreview:lr,savePreviewConfig:dr,pruneDeletedConfigs:ur,injectionInput:H,setInjectionInput:W,processInput:Ue,generateNow:Ye,error:ee,setError:X,clearError:qo,deprecationWarning:ne,clearWarning:Yo,skippedWarning:we,clearSkippedWarning:Xo,info:je,setInfo:Le,clearInfo:Zo,results:Lo,hasRawResults:De!==null,resultsVersion:Ot,setResultsVersion:et,showSettings:Ke,setShowSettings:Oo,isBulkDownloadOpen:Mo,setIsBulkDownloadOpen:Gi,showSideNav:Wo,setShowSideNav:Fo,showConfig:Uo,setShowConfig:To,showDownloads:Bo,setShowDownloads:Go,debug:Oe,setDebug:mo,autoGen:Me,setAutoGen:go,autoGen3D:We,setAutoGen3D:bo,kicanvasPreview:mt,setKicanvasPreview:wo,stlPreview:Je,setStlPreview:yo,autorouting:qe,setAutorouting:_o,autoroutingSettings:ko,setAutoroutingSettings:jo,resetAutoroutingSettings:$o,routedPcbs:$,routedExposedNames:Do,routingJobs:ie,routingNotices:Ee,routingWarning:zo,clearRoutingWarning:Io,isRouting:Ao,startAutoroute:Eo,cancelAutoroute:Ro,deleteRoutedPcb:Po,sendUsageMetrics:Ge,setSendUsageMetrics:No,isGenerating:Vo,setIsGenerating:he,isJscadConverting:Ho,currentConflict:fr,handleConflictResolution:hr,handleConflictCancel:mr}),[h,A,y,Vt,d,l,pr,g,M,z,rr,sr,ir,ar,cr,Mo,lr,dr,ur,H,W,Ue,Ye,ee,X,qo,ne,Yo,we,Xo,je,Le,Zo,Lo,De,Ot,et,Ke,Oo,Wo,Fo,Uo,To,Bo,Go,Oe,mo,Me,go,We,bo,mt,wo,Je,yo,qe,_o,ko,jo,$o,$,Do,ie,Ee,zo,Io,Ao,Eo,Ro,Po,Ge,No,Vo,he,Ho,fr,hr,mr]);return n.jsx(vi.Provider,{value:Ji,children:r})},Ne=()=>u.useContext(vi),Fc=({className:e,options:t,"data-testid":o,"aria-label":r})=>{const s=Ne(),a=u.useRef(null),c={configInput:void 0,setConfigInput:j=>{},updateRealtimeConfigInput:j=>{},injectionInput:void 0,generateNow:async()=>{},activeConfigId:null,isPreview:!1,documentVersion:0,getDocumentVersion:()=>0},{configInput:d,updateRealtimeConfigInput:p,setConfigInput:l,injectionInput:m,generateNow:g,activeConfigId:b,isPreview:k,documentVersion:v=0,getDocumentVersion:h=()=>v}=s??c,I=u.useRef({updateRealtimeConfigInput:p,setConfigInput:l,injectionInput:m,generateNow:g,getDocumentVersion:h});I.current={updateRealtimeConfigInput:p,setConfigInput:l,injectionInput:m,generateNow:g,getDocumentVersion:h};const E=u.useRef(Ds((j,O)=>{I.current.getDocumentVersion()===O&&I.current.setConfigInput(j)},500)).current;u.useEffect(()=>()=>{E.cancel()},[E,b,k,v]),u.useEffect(()=>{if(a.current){if(a.current.hasTextFocus())return;const j=a.current.getValue();d!==void 0&&d!==j&&a.current.setValue(d)}},[d]);const L=u.useCallback(j=>{if(j===void 0)return;const O=I.current.getDocumentVersion();p(j),E(j,O)},[E,p]),P=(j,O)=>{a.current=j,j.onDidBlurEditorText(()=>{E.flush()}),j.addAction({id:"generate-config",label:"Generate",keybindings:[O.KeyMod.CtrlCmd|O.KeyCode.Enter],run:()=>{const{updateRealtimeConfigInput:M,setConfigInput:N,injectionInput:S,generateNow:F}=I.current,z=j.getValue();E.cancel(),M(z),N(z),G("shortcut_used",{action:"generate"}),F(z,S,{pointsonly:!1,isManual:!0})}})};return s?n.jsx("div",{className:e,"data-testid":o,"aria-label":r,children:n.jsx(As,{height:"100%",defaultLanguage:"yaml",language:"yaml",onChange:L,onMount:P,defaultValue:d,theme:"ergogen-theme",options:t||void 0},`${k?"preview":b||"preview"}-${v}`)}):null},Uc=e=>/^\s*</.test(e),Tc=`const svg = require('../svg');

module.exports = svg.outline([
    ""  // Add your SVG path(s) here
]);`,co=(e,t)=>e==="outline"&&Uc(t)?".svg":".js",Bc=({className:e,options:t,injection:o,setInjection:r,"data-testid":s,"aria-label":a})=>{const c=Ne(),d=async l=>{if(!l)return null;const m={...o,content:l};r(m)};if(!c)return null;const p=co(o.type,o.content)===".svg"?"xml":"javascript";return n.jsx(Gc,{className:e,"data-testid":s,"aria-label":a,children:n.jsx(As,{height:"100%",language:p,onChange:d,value:o.content,theme:"ergogen-theme",options:t||void 0})})},Gc=f.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  margin-left: 0.5rem;
`,i={colors:{accent:"#28a745",accentDark:"#1e8e1e",accentDarker:"#1e7e34",accentSecondary:"#239923",background:"#222222",backgroundLight:"#2a2a2a",backgroundLighter:"#333333",border:"#3f3f3f",text:"#ffffff",textDark:"#ccc",textDarker:"#aaa",textDarkest:"#666",error:"#ff6d6d",errorDark:"#a31111",warning:"hsl(45, 100%, 90%)",warningDark:"hsl(32, 79%, 40%)",warningIcon:"hsl(45, 100%, 55%)",info:"hsl(206, 94%, 92%)",infoDark:"hsl(206, 100%, 30%)",success:"hsl(120, 73%, 92%)",successDark:"hsl(120, 50%, 35%)",white:"#fff",buttonHover:"#3f3f3f",badgeFootprint:"#007bff",badgeOutline:"#e83e8c",badgeTemplate:"#fd7e14",resizeHandleTint:"#e6e1ff"},fonts:{body:"'Roboto', sans-serif",code:"source-code-pro, Menlo, Monaco, Consolas, 'Courier New', monospace"},fontSizes:{xs:"0.4rem",sm:"0.8rem",base:"1rem",lg:"1.2rem",iconMedium:"16px",iconLarge:"24px",bodySmall:"13px",h1:"2.5rem",h2:"2rem",h3:"1.5rem"},fontWeights:{regular:400,semiBold:600,bold:700},spacing:{buttonGap:"10px"},buttonSizes:{large:{padding:"1rem 2rem",fontSize:"1rem"},medium:{padding:"0.7rem 1.4rem",fontSize:"1rem"},small:{padding:"8px 12px",fontSize:"0.8rem"},icon:{padding:"8px 12px",fontSize:"0.4rem"}}},_i=260,Xt=8,Br=6,Vc=f.button`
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
`,Kc=f.div`
  position: fixed;
  z-index: 1100;
  width: min(${_i}px, 100vw - ${2*Xt}px);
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
`,Hc=e=>{const t=Math.min(_i,window.innerWidth-2*Xt),o=e.left+e.width/2-t/2,r=Math.max(Xt,Math.min(o,window.innerWidth-t-Xt));return e.top>window.innerHeight/2?{left:r,bottom:window.innerHeight-e.top+Br}:{left:r,top:e.bottom+Br}},Jc=({label:e,icon:t,color:o,children:r})=>{const[s,a]=u.useState(null),c=u.useRef(null),d=u.useRef(null),p=u.useRef(null),l=u.useId(),m=s!==null,g=()=>{c.current&&a(Hc(c.current.getBoundingClientRect()))},b=()=>a(null);Zi(c,v=>{var h;(h=d.current)!=null&&h.contains(v.target)||b()}),Qi("Escape",()=>a(null)),xr("scroll",m?b:null,window,{capture:!0}),xr("resize",m?b:null,window);const k=()=>{const v=p.current;if(p.current=null,(v==null?void 0:v.pointerType)==="mouse"){g();return}(v?v.wasOpen:m)?b():g()};return n.jsxs(n.Fragment,{children:[n.jsx(Vc,{ref:c,type:"button","aria-label":e,"aria-expanded":m,"aria-describedby":l,$color:o,onPointerEnter:v=>{v.pointerType==="mouse"&&g()},onPointerLeave:v=>{v.pointerType==="mouse"&&b()},onPointerDown:v=>{p.current={pointerType:v.pointerType,wasOpen:m}},onClick:k,onFocus:g,onBlur:b,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:t})}),ea.createPortal(n.jsx(Kc,{ref:d,id:l,role:"tooltip",hidden:!m,style:s??void 0,children:r}),document.body)]})},ji=sn`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,qc={stale:"This file was generated from a previous version of the output or autorouting settings. Refresh it to route the current board.",orphaned:"This file was generated from a previous version of the output, and its source board is no longer in the output (it was removed, or PCB generation is off). It can only be deleted."},Yc=f.div`
  display: flex;
  flex-wrap: ${e=>e.$wrap?"wrap":"nowrap"};
  justify-content: space-between;
  align-items: center;
  padding-bottom: 0.75rem;

  @media (max-width: 639px) {
    padding-bottom: 0.75rem;
  }
`,Xc=f.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${i.fontSizes.bodySmall};
  cursor: ${e=>e.$hasPreview?"pointer":"default"};
  border-bottom: ${e=>e.$active?`2px solid ${i.colors.accent}`:"2px solid transparent"};
  border-top: 2px solid transparent;
  opacity: ${e=>e.$disabled?.5:1};
  color: ${e=>e.$disabled||e.$stale?i.colors.textDarker:i.colors.white};
`,Zc=f.div`
  white-space: nowrap;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  margin-left: auto;
  gap: ${i.spacing.buttonGap};
  align-items: center;
`,Qc=f.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: ${i.spacing.buttonGap};
  align-items: center;
`,el=f.a`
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
`,Kt=f.button`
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
    animation: ${ji} 1s linear infinite;
  }
`,tl=f.span`
  font-size: ${i.fontSizes.bodySmall};
  color: ${i.colors.textDarker};
  white-space: normal;
  text-align: right;
`,nl=f.a`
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
    animation: ${ji} 1s linear infinite;
  }
`,ol=({fileName:e,extension:t,content:o,preview:r,setPreview:s,previewKey:a,pending:c,freshness:d,onAutoroute:p,autorouteDisabled:l,onRefresh:m,onDelete:g,onCancel:b,progressLabel:k,"data-testid":v})=>{const h=`${e}.${t}`,I=c??(t==="stl"&&!o),E=I||t==="kicad_pcb"&&!r,L=()=>{if(I)return;G("download_button_clicked",{download_type:t,source:"downloads_panel"});const M=document.createElement("a"),N=new Blob([o],{type:"octet/stream"}),S=URL.createObjectURL(N);M.href=S,M.download=`${e}.${t}`,document.body.appendChild(M);try{M.click()}finally{document.body.removeChild(M),URL.revokeObjectURL(S)}},P=()=>{r&&!E&&s(r)},j=v?`${v}-${t}`:void 0,O=!!(d||k||p||m||g||b);return n.jsxs(Yc,{"data-testid":j,$wrap:O,children:[n.jsxs(Xc,{$active:a===(r==null?void 0:r.key),$hasPreview:!!r,$disabled:E,$stale:d!==void 0,onClick:P,"data-testid":j&&`${j}-preview`,children:[e,".",t]}),n.jsxs(Zc,{children:[k&&n.jsx(tl,{children:k}),n.jsxs(Qc,{children:[d&&n.jsx(Jc,{label:`Why ${h} is out of date`,icon:"warning",color:i.colors.warningIcon,children:qc[d]}),p&&n.jsx(Kt,{type:"button",onClick:p,disabled:l!==void 0,"aria-busy":l==="busy"||void 0,title:l==="unsupported"?"Requires the kicad8 template":void 0,"aria-label":`Autoroute ${h}`,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:l==="busy"?"progress_activity":"route"})}),m&&n.jsx(Kt,{type:"button",onClick:m,"aria-label":`Refresh ${h}`,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:"refresh"})}),g&&n.jsx(Kt,{type:"button",onClick:g,"aria-label":`Delete ${h}`,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:"delete"})}),b&&n.jsx(Kt,{type:"button",onClick:b,"aria-label":`Cancel autorouting ${h}`,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:"close"})}),I?n.jsx(nl,{"aria-label":`${c?"Routing":"Generating"} ${h}`,"data-testid":j&&`${j}-loading`,children:n.jsx("span",{className:"material-symbols-outlined",children:"progress_activity"})}):n.jsx(el,{onClick:L,"aria-label":`Download ${e}.${t}`,"data-testid":j&&`${j}-download`,children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]})]})]})},rl=f.h3`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
  margin: 0 0 1rem;

  @media (max-width: 639px) {
    display: none;
  }
`,sl=f.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow-y: auto;
  padding: 1rem;

  @media (max-width: 639px) {
    padding: 0.5rem;
  }
`,il=f.div`
  font-size: ${i.fontSizes.sm};
  color: ${i.colors.textDarkest};
  font-style: italic;
  padding: 0.5rem 0;
`,al=e=>e.replaceAll(" "," "),cl=e=>e===0?"no conflicts":e===1?"1 conflict":`${e} conflicts`,ll=e=>{if(e.state==="queued")return"Queued";const{phase:t,pass:o=0,conflicts:r=0,netsRouted:s=0,netsTotal:a}=e;if(t==="prepare")return"Preparing";if(t==="finalize")return"Finalizing";if(a===void 0)return"Routing";const c=`${s}/${a} nets`;if(o<=1)return c;const d=[`Pass ${o}`,cl(r)];return s<a&&d.push(c),d.map(al).join(" · ")},dl=({setPreview:e,previewKey:t,"data-testid":o})=>{var l,m;const r=[],s=Ne();if(!s)return null;const{configInput:a,results:c}=s;if(c!=null&&c.demo&&r.push({rowKey:"meta:raw.txt",fileName:"raw",extension:"txt",content:a??"",previewKey:"raw",preview:{key:"raw",extension:"txt",content:a??""}},{rowKey:"meta:canonical.yaml",fileName:"canonical",extension:"yaml",content:_e.dump(c.canonical),previewKey:"canonical",preview:{key:"canonical",extension:"yaml",content:_e.dump(c.canonical)}},{rowKey:"demo:demo.dxf",fileName:"demo",extension:"dxf",content:((l=c.demo)==null?void 0:l.dxf)??"",previewKey:"demo.svg",preview:{key:"demo.svg",extension:"svg",content:((m=c.demo)==null?void 0:m.svg)??""}},{rowKey:"meta:points.yaml",fileName:"points",extension:"yaml",content:_e.dump(c.points),previewKey:"points",preview:{key:"points",extension:"yaml",content:_e.dump(c.points)}},{rowKey:"meta:units.yaml",fileName:"units",extension:"yaml",content:_e.dump(c.units),previewKey:"units",preview:{key:"units",extension:"yaml",content:_e.dump(c.units)}}),c!=null&&c.outlines)for(const[g,b]of Object.entries(c.outlines))r.push({rowKey:`outline:${g}.dxf`,fileName:g,extension:"dxf",content:b.dxf??"",previewKey:`outlines.${g}.svg`,preview:{key:`outlines.${g}.svg`,extension:"svg",content:b.svg??""}});if(c!=null&&c.cases){for(const[g,b]of Object.entries(c.cases))if(r.push({rowKey:`case:${g}.jscad`,fileName:g,extension:"jscad",content:b.jscad??"",previewKey:`cases.${g}`,preview:{key:`cases.${g}`,extension:"jscad",content:b.jscad??""}}),s.stlPreview&&b.jscad){const k=!!b.stl;r.push({rowKey:`case:${g}.stl`,fileName:g,extension:"stl",content:b.stl??"",previewKey:k?`cases.${g}.stl`:"",preview:k?{key:`cases.${g}.stl`,extension:"stl",content:b.stl??""}:void 0})}}const d=(g,b)=>{const v=String(b).match(/version "?([0-9]+)"?/),h=v&&v.length>1?Number(v[1]):-1;return{rowKey:`pcb:${g}.kicad_pcb`,fileName:g,extension:"kicad_pcb",content:b,previewKey:s.kicanvasPreview&&h>20240101?`pcbs.${g}`:"",preview:s.kicanvasPreview&&h>20240101?{key:`pcbs.${g}`,extension:"kicad_pcb",content:b}:void 0}};if(s.autorouting)r.push(...pl(s,d));else for(const[g,b]of Object.entries((c==null?void 0:c.pcbs)??{}))r.push(d(g,b));const p=r.filter(g=>!(!s.debug&&(g.fileName.startsWith("_")||{units:"yaml",points:"yaml",canonical:"yaml",raw:"txt"}[g.fileName]===g.extension||s.stlPreview&&g.extension==="jscad")));return n.jsxs(sl,{"data-testid":o,children:[n.jsx(rl,{children:"Outputs"}),p.length>0?ul(p).map(({key:g,row:b})=>n.jsx(ol,{...b,setPreview:e,previewKey:t,"data-testid":o&&`${o}-${b.fileName}`},g)):n.jsx(il,{children:"No outputs"})]})},ul=e=>{const t=new Map;return e.map(({rowKey:o,...r})=>{const s=(t.get(o)??0)+1;return t.set(o,s),{key:s===1?o:`${o}#${s}`,row:r}})},Gr=e=>`routed:${e}.kicad_pcb`,pl=(e,t)=>{const{results:o,debug:r,routedPcbs:s,routedExposedNames:a,routingJobs:c,autoroutingSettings:d,startAutoroute:p,cancelAutoroute:l,deleteRoutedPcb:m}=e,g=new Map(Object.entries(a).map(([j,O])=>[O,j])),b=Object.entries((o==null?void 0:o.pcbs)??{}),k=Object.fromEntries(b.filter(([j])=>!g.has(j))),v=ao(d),h=Object.values(c),I=j=>({pending:!0,progressLabel:ll(j),onCancel:()=>l(j.routedName)}),E=j=>({rowKey:Gr(j.routedName),fileName:j.routedName,extension:"kicad_pcb",content:"",...I(j)}),L=j=>!Object.hasOwn(s,j.routedName),P=[];for(const[j,O]of b){const M=g.get(j);if(M===void 0){const y=li(j,s,O),A=h.some(U=>U.sourceName===j);P.push(y==="none"?t(j,O):{...t(j,O),onAutoroute:()=>p(j),autorouteDisabled:y==="unsupported"?"unsupported":A?"busy":void 0}),P.push(...h.filter(U=>U.sourceName===j&&L(U)).map(E));continue}const N=s[M],S=c[M],F={...t(j,O),rowKey:Gr(M)};if(S){P.push({...F,...I(S)});continue}const z=hi(N,e.hasRawResults?k:void 0,v),x=z==="fresh"?void 0:z;if(P.push({...F,freshness:x,onRefresh:z==="stale"&&k[N.sourceName]?()=>p(N.sourceName):void 0,onDelete:()=>m(M)}),r)for(const[y,A,U]of[["dsn",N.dsn,`pcbDsns.${N.sourceName}`],["ses",N.ses,`pcbSess.${N.sourceName}`]])P.push({rowKey:`companion:${N.sourceName}.${y}`,fileName:N.sourceName,extension:y,content:A,previewKey:U,preview:{key:U,extension:y,content:A},freshness:x})}return P.push(...h.filter(j=>!Object.hasOwn(k,j.sourceName)&&L(j)).map(E)),P},fl=f.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem;
`,hl=f.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${i.fontSizes.bodySmall};
  cursor: pointer;
  border-bottom: ${e=>e.$active?`2px solid ${i.colors.accent}`:"2px solid transparent"};
  border-top: 2px solid transparent;
`,ml=f.div`
  white-space: nowrap;
  display: flex;
  gap: 6px;
  align-items: center;
`,$i=zs`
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
`,Vr=f.a`
  ${$i}
`,gl=f.a`
  ${$i}

  @media (min-width: 640px) {
    display: none;
  }
`,Ln=({injection:e,setInjectionToEdit:t,deleteInjection:o,previewKey:r,"data-testid":s})=>{const[a,c]=u.useState("");u.useEffect(()=>{const p=window.URL.createObjectURL(new Blob([e.content],{type:"octet/stream"}));return c(p),()=>{window.URL.revokeObjectURL(p)}},[e.content]);const d=e.name.split("/").reverse()[0]+co(e.type,e.content);return n.jsxs(fl,{"data-testid":s,children:[n.jsx(hl,{"data-testid":s&&`${s}-name`,$active:r===e.name,onClick:()=>t(e),children:e.name}),n.jsxs(ml,{children:[n.jsx(gl,{href:"#",onClick:p=>{p.preventDefault(),t(e)},"aria-label":`edit injection ${e.name}`,"data-testid":s&&`${s}-edit`,children:n.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),n.jsx(Vr,{href:"#",onClick:p=>{p.preventDefault(),o(e)},"aria-label":`delete injection ${e.name}`,"data-testid":s&&`${s}-delete`,children:n.jsx("span",{className:"material-symbols-outlined",children:"delete"})}),n.jsx(Vr,{target:"_blank",rel:"noopener noreferrer",download:d,href:a||void 0,"aria-label":`download injection ${e.name}`,"data-testid":s&&`${s}-download`,children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]})]})},Pt=f.button`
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
`,un=f.button`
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
`,bl=f(un)`
  padding: ${i.buttonSizes.medium.padding};
  font-size: ${i.buttonSizes.medium.fontSize};
`,wl=f(un)`
  padding: ${i.buttonSizes.small.padding};
  font-size: ${i.buttonSizes.small.fontSize};
`,yl=f(un)`
  padding: ${i.buttonSizes.icon.padding};
  font-size: ${i.buttonSizes.icon.fontSize};
`,xe=({size:e,...t})=>{switch(e){case"icon":return n.jsx(yl,{...t});case"sm":case"small":return n.jsx(wl,{...t});case"md":case"medium":return n.jsx(bl,{...t});case"lg":case"large":default:return n.jsx(un,{...t})}},xl=e=>e.charAt(0).toUpperCase()+e.slice(1),rn=({injectionName:e,injectionType:t,onResolve:o,onCancel:r,"data-testid":s})=>{const[a,c]=u.useState(!1),d=xl(t);return n.jsx(kl,{"data-testid":s,children:n.jsxs(vl,{"data-testid":s&&`${s}-box`,children:[n.jsxs(_l,{children:[d," Conflict"]}),n.jsxs(jl,{children:["A ",t," with the name ",n.jsx("strong",{children:e})," ","already exists.",n.jsx("br",{}),"How would you like to resolve this conflict?"]}),n.jsxs($l,{children:[n.jsx(Cl,{type:"checkbox",id:"apply-to-all",checked:a,onChange:p=>c(p.target.checked),"data-testid":s&&`${s}-apply-to-all`,"aria-label":"Apply this choice to all conflicts"}),n.jsx(Sl,{$checked:a,onClick:()=>c(!a),role:"checkbox","aria-checked":a}),n.jsx("label",{htmlFor:"apply-to-all",children:"Apply to all conflicts"})]}),n.jsxs(El,{children:[n.jsx(xe,{onClick:()=>o("skip",a),size:"medium","data-testid":s&&`${s}-skip`,"aria-label":`Skip this ${t}`,children:"Skip"}),n.jsx(xe,{onClick:()=>o("overwrite",a),size:"medium","data-testid":s&&`${s}-overwrite`,"aria-label":`Overwrite existing ${t}`,children:"Overwrite"}),n.jsx(xe,{onClick:()=>o("keep-both",a),size:"medium","data-testid":s&&`${s}-keep-both`,"aria-label":`Keep both ${t}s`,children:"Keep Both"})]}),n.jsx(Rl,{onClick:r,size:"small","data-testid":s&&`${s}-cancel`,"aria-label":"Cancel loading",children:"Cancel"})]})})},kl=f.div`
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
`,vl=f.div`
  background-color: ${i.colors.backgroundLight};
  border: 1px solid ${i.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
`,_l=f.h2`
  margin: 0 0 1rem 0;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.text};
`,jl=f.p`
  margin: 0 0 1.5rem 0;
  font-size: ${i.fontSizes.base};
  color: ${i.colors.textDark};
  line-height: 1.5;

  strong {
    color: ${i.colors.accent};
  }
`,$l=f.div`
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
`,Cl=f.input`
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
`,Sl=f.div`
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
`,El=f.div`
  display: flex;
  gap: 0.75rem;
  justify-content: space-between;
  margin-bottom: 1rem;
`,Rl=f(xe)`
  width: 100%;
  background-color: ${i.colors.backgroundLighter};
  color: ${i.colors.textDark};

  &:hover {
    background-color: ${i.colors.buttonHover};
  }
`,Zt=f.h3`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
  margin: 1.5rem 0.5rem 1rem 0.5rem;
`,Dn=f.div`
  display: flex;
  margin-left: 0.5rem;
  margin-left: 0.5rem;
  gap: 8px;
  margin-top: 0.5rem;
`,it=f(Pt)`
  flex-grow: 0;
  width: 34px;
  padding: 0;
`,Pl=f.div`
  display: flex;
  margin-left: 0.5rem;
  flex-direction: column;
  flex-grow: 1;
  gap: 0.5rem;
`,Il=f.div`
  display: flex;
  margin-left: 0.5rem;
  border-bottom: 1px solid ${i.colors.border};
  margin-left: 0.5rem;
  gap: 16px;
`,An=f.button`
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
`,Ll=({setInjectionToEdit:e,deleteInjection:t,injectionToEdit:o,onInjectionSelect:r,"data-testid":s})=>{const a=[],c=[],d=[],p=u.useRef(null),l=u.useRef(null),m=u.useCallback(x=>{l.current=x,x&&(x.setAttribute("webkitdirectory",""),x.setAttribute("directory",""))},[]),g=Ne(),[b,k]=u.useState("footprint"),[v,h]=u.useState("footprints"),{currentConflict:I,processInjectionsWithConflictResolution:E,handleConflictResolution:L,handleConflictCancel:P}=ln({setInjectionInput:x=>g==null?void 0:g.setInjectionInput(x),setConfigInput:x=>g==null?void 0:g.setConfigInput(x),generateNow:async(x,y,A)=>{await(g==null?void 0:g.generateNow(x,y,A))},getCurrentInjections:()=>(g==null?void 0:g.injectionInput)||[],setError:x=>g==null?void 0:g.setError(x)});if(!g)return null;const{injectionInput:j}=g;if(j&&Array.isArray(j)&&j.length>0)for(let x=0;x<j.length;x++){const y=j[x];if(y.length===3){let A=d;y[0]==="footprint"?A=a:y[0]==="outline"?A=c:y[0]==="template"&&(A=d),A.push({key:x,type:y[0],name:y[1],content:y[2]})}}const O=()=>{var A;const x=((A=g==null?void 0:g.injectionInput)==null?void 0:A.length)||0,y={key:x,type:"footprint",name:`custom_footprint_${x+1}`,content:`module.exports = {
  params: {
    designator: '',
  },
  body: p => \`\`
}`};G("injection_created",{injection_type:"footprint"}),e(y),r&&r()},M=()=>{var A;const x=((A=g==null?void 0:g.injectionInput)==null?void 0:A.length)||0,y={key:x,type:"outline",name:`custom_outline_${x+1}`,content:Tc};G("injection_created",{injection_type:"outline"}),e(y),r&&r()},N=()=>{var A;const x=((A=g==null?void 0:g.injectionInput)==null?void 0:A.length)||0,y={key:x,type:"template",name:`custom_template_${x+1}`,content:`const m = require('makerjs')
const version = require('../../package.json').version

module.exports = {
    convert_outline: (model, layer) => {
        return \`\`;  // Return your converted outlines
    },
    body: params => {
        return \`\`;  // Add your template text here
    }
}`};G("injection_created",{injection_type:"template"}),e(y),r&&r()},S=x=>x.name.endsWith(".js")||b==="outline"&&x.name.endsWith(".svg"),F=async x=>{const y=x.target.files;if(!y||y.length===0)return;const A=[];for(let U=0;U<y.length;U++){const R=y[U];if(S(R)){const D=await R.text(),T=R.name.replace(/\.(js|svg)$/,"");A.push([b,T,D])}}A.length>0&&(G("injection_uploaded",{injection_type:b,source:"file",file_count:A.length}),await E(A,g.configInput||"")),x.target.value=""},z=async x=>{const y=x.target.files;if(!y||y.length===0)return;const A=[];for(let U=0;U<y.length;U++){const R=y[U];if(S(R)){const D=await R.text(),T=R.webkitRelativePath.split("/");T.shift();const K=T.join("/").replace(/\.(js|svg)$/,"");A.push([b,K,D])}}A.length>0&&(G("injection_uploaded",{injection_type:b,source:"folder",file_count:A.length}),await E(A,g.configInput||"")),x.target.value=""};return n.jsxs(Pl,{"data-testid":s,children:[I&&n.jsx(rn,{injectionName:I.name,injectionType:I.type,onResolve:L,onCancel:P,"data-testid":"conflict-resolution-dialog"}),n.jsx(Zt,{children:"Custom Libraries"}),n.jsxs(Il,{children:[n.jsx(An,{$active:v==="footprints",onClick:()=>{h("footprints"),k("footprint")},"data-testid":"tab-footprints",children:"Footprints"}),be("outlines")&&n.jsx(An,{$active:v==="outlines",onClick:()=>{h("outlines"),k("outline")},"data-testid":"tab-outlines",children:"Outlines"}),be("templates")&&n.jsx(An,{$active:v==="templates",onClick:()=>{h("templates"),k("template")},"data-testid":"tab-templates",children:"Templates"})]}),v==="footprints"&&n.jsxs(n.Fragment,{children:[a.map(x=>n.jsx(Ln,{injection:x,setInjectionToEdit:y=>{G("injection_editor_opened",{injection_type:y.type}),e(y),r&&r()},deleteInjection:t,previewKey:o.name,"data-testid":s&&`${s}-${x.name}`},x.key)),n.jsxs(Dn,{children:[n.jsx(Pt,{onClick:O,"data-testid":"add-footprint","aria-label":"Add new custom footprint",title:"Add footprint",children:n.jsx("span",{className:"material-symbols-outlined",children:"add"})}),n.jsx(it,{onClick:()=>{k("footprint"),setTimeout(()=>{var x;return(x=p.current)==null?void 0:x.click()},0)},"data-testid":"load-footprint-files","aria-label":"Load custom footprint files",title:"Load footprint files",children:n.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),n.jsx(it,{onClick:()=>{k("footprint"),setTimeout(()=>{var x;return(x=l.current)==null?void 0:x.click()},0)},"data-testid":"load-footprint-folder","aria-label":"Load custom footprint folder",title:"Load footprint folder",children:n.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),v==="outlines"&&be("outlines")&&n.jsxs(n.Fragment,{children:[c.map(x=>n.jsx(Ln,{injection:x,setInjectionToEdit:y=>{G("injection_editor_opened",{injection_type:y.type}),e(y),r&&r()},deleteInjection:t,previewKey:o.name,"data-testid":s&&`${s}-${x.name}`},x.key)),n.jsxs(Dn,{children:[n.jsx(Pt,{onClick:M,"data-testid":"add-outline","aria-label":"Add new custom outline",title:"Add outline",children:n.jsx("span",{className:"material-symbols-outlined",children:"add"})}),n.jsx(it,{onClick:()=>{k("outline"),setTimeout(()=>{var x;return(x=p.current)==null?void 0:x.click()},0)},"data-testid":"load-outline-files","aria-label":"Load custom outline files",title:"Load outline files",children:n.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),n.jsx(it,{onClick:()=>{k("outline"),setTimeout(()=>{var x;return(x=l.current)==null?void 0:x.click()},0)},"data-testid":"load-outline-folder","aria-label":"Load custom outline folder",title:"Load outline folder",children:n.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),v==="templates"&&be("templates")&&n.jsxs(n.Fragment,{children:[d.map(x=>n.jsx(Ln,{injection:x,setInjectionToEdit:y=>{G("injection_editor_opened",{injection_type:qs(y.type)}),e(y),r&&r()},deleteInjection:t,previewKey:o.name,"data-testid":s&&`${s}-${x.name}`},x.key)),n.jsxs(Dn,{children:[n.jsx(Pt,{onClick:N,"data-testid":"add-template","aria-label":"Add new custom template",title:"Add template",children:n.jsx("span",{className:"material-symbols-outlined",children:"add"})}),n.jsx(it,{onClick:()=>{k("template"),setTimeout(()=>{var x;return(x=p.current)==null?void 0:x.click()},0)},"data-testid":"load-template-files","aria-label":"Load custom template files",title:"Load template files",children:n.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),n.jsx(it,{onClick:()=>{k("template"),setTimeout(()=>{var x;return(x=l.current)==null?void 0:x.click()},0)},"data-testid":"load-template-folder","aria-label":"Load custom template folder",title:"Load template folder",children:n.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),n.jsx("input",{type:"file",ref:p,onChange:F,accept:b==="outline"?".js,.svg":".js",multiple:!0,"aria-label":"Upload custom library files",style:{display:"none"}}),n.jsx("input",{type:"file",ref:m,onChange:z,accept:b==="outline"?".js,.svg":".js","aria-label":"Upload custom library folder",style:{display:"none"}})]})},Dl=f.img`
  filter: invert();
  -webkit-user-drag: none;
  -khtml-user-drag: none;
  -moz-user-drag: none;
  -o-user-drag: none;
  user-drag: none;
`,Al=f(ta.PanZoom)`
  overflow: hidden;
  height: 100%;

  &:focus-visible {
    outline: none;
  }
`,zl=({svg:e,width:t,height:o,"aria-label":r,"data-testid":s})=>n.jsx(Al,{enableBoundingBox:!0,minZoom:.8,maxZoom:5,"aria-label":r,"data-testid":s,children:n.jsx(Dl,{width:t||"100%",height:o||"100%",src:`data:image/svg+xml;utf8,${encodeURIComponent(e)}`,alt:"Ergogen SVG Output preview",draggable:"false"})}),Ht=({content:e,language:t,className:o,height:r,options:s,"aria-label":a,"data-testid":c})=>n.jsx("div",{className:o,"aria-label":a,"data-testid":c,children:n.jsx(na,{height:r||"80vh",language:t,value:e,theme:"ergogen-theme",options:s||{readOnly:!0}})}),Nl=u.lazy(()=>Us(()=>import("./PcbPreview-Cy_6lFtq.js"),__vite__mapDeps([0,1]))),Ol=u.lazy(()=>Us(()=>import("./StlPreview-ClJgCNWQ.js"),__vite__mapDeps([2,1,3,4,5]))),Ci=f.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: 100%;
  background-color: ${i.colors.background};
`,Si=f.img`
  width: 96px;
  height: 96px;
  opacity: 0.12;
  filter: grayscale(100%);
  -webkit-user-drag: none;
  user-drag: none;
`,Ml=f.span`
  color: ${i.colors.textDarkest};
  font-size: ${i.fontSizes.sm};
  margin-top: 1rem;
  font-family: ${i.fonts.body};
  user-select: none;
`,Kr=()=>n.jsxs(Ci,{children:[n.jsx(Si,{src:"/ergogen.png",alt:"Ergogen Logo",draggable:"false"}),n.jsx(Ml,{children:"Loading preview..."})]}),Wl=({previewExtension:e,previewContent:t,previewKey:o,width:r="100%",height:s="100%",className:a,"data-testid":c,"aria-label":d})=>{if(!t||typeof t=="string"&&t===""||t instanceof ArrayBuffer&&t.byteLength===0||ArrayBuffer.isView(t)&&t.byteLength===0)return n.jsx(Ci,{className:a,"data-testid":c,"aria-label":d,children:n.jsx(Si,{src:"/ergogen.png",alt:"Ergogen Logo",draggable:"false"})});const l=m=>{switch(m){case"svg":return n.jsx(zl,{svg:t,width:r,height:s,"aria-label":d||`SVG preview for ${o}`,"data-testid":c&&`${c}-svg`});case"yaml":return n.jsx(Ht,{language:"yaml",content:t,"aria-label":d||`YAML preview for ${o}`,"data-testid":c&&`${c}-yaml`});case"txt":return n.jsx(Ht,{language:"text",content:t,"aria-label":d||`Text preview for ${o}`,"data-testid":c&&`${c}-txt`});case"dsn":case"ses":return n.jsx(Ht,{language:"text",content:t,"aria-label":d||`Text preview for ${o}`});case"jscad":return n.jsx(Ht,{language:"javascript",content:t,"aria-label":d||`JSCAD code preview for ${o}`,"data-testid":c&&`${c}-jscad-text`});case"kicad_pcb":return n.jsx(u.Suspense,{fallback:n.jsx(Kr,{}),children:n.jsx(Nl,{pcb:t,"aria-label":d||`PCB preview for ${o}`,"data-testid":c&&`${c}-pcb`})});case"stl":return n.jsx(u.Suspense,{fallback:n.jsx(Kr,{}),children:n.jsx(Ol,{stl:t,"aria-label":d||`STL preview for ${o}`,"data-testid":c&&`${c}-stl`})});default:return"No preview available"}};return n.jsx("div",{className:a,"data-testid":c,"aria-label":d,children:l(e)})},zn=({children:e,initialWidth:t=300,minWidth:o=10,maxWidth:r="100%",side:s="left",style:a,"data-testid":c})=>{const[d,p]=u.useState(t),l=u.useRef(!1),m=u.useRef(0),g=u.useRef(t),b=u.useRef(null),k=h=>{if(typeof h=="string"&&h.includes("%")){const I=parseFloat(h)/100;return window.innerWidth*I}else return typeof h=="string"&&h.includes("px")?parseFloat(h):typeof h=="number"?h:1/0};u.useEffect(()=>{const h=P=>{if(!l.current)return;const j=s==="left"?P.clientX-m.current:m.current-P.clientX,O=g.current+j,M=k(r),N=Math.max(o,Math.min(O,M));p(N)},I=()=>{l.current&&(l.current=!1,document.body.style.cursor="",document.body.style.userSelect="")},E=P=>{if(!l.current)return;P.preventDefault();const j=P.touches[0],O=s==="left"?j.clientX-m.current:m.current-j.clientX,M=g.current+O,N=k(r),S=Math.max(o,Math.min(M,N));p(S)},L=()=>{l.current&&(l.current=!1,document.body.style.cursor="",document.body.style.userSelect="")};return window.addEventListener("mousemove",h),window.addEventListener("mouseup",I),window.addEventListener("touchmove",E,{passive:!1}),window.addEventListener("touchend",L),window.addEventListener("touchcancel",L),()=>{window.removeEventListener("mousemove",h),window.removeEventListener("mouseup",I),window.removeEventListener("touchmove",E),window.removeEventListener("touchend",L),window.removeEventListener("touchcancel",L),l.current&&(l.current=!1,document.body.style.cursor="",document.body.style.userSelect="")}},[o,r,s]);const v=h=>{h.preventDefault(),h.stopPropagation(),l.current=!0,g.current=d,"touches"in h?m.current=h.touches[0].clientX:m.current=h.clientX,document.body.style.cursor="col-resize",document.body.style.userSelect="none"};return n.jsxs(Fl,{ref:b,$side:s,style:{width:`${d}px`,...a},"data-testid":c,children:[e,n.jsx(Ul,{$side:s,onMouseDown:v,onTouchStart:v,"data-testid":c&&`${c}-resize-handle`})]})},Fl=f.div`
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
`,Ul=f.div`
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
`,qn=(e,t)=>{if(t===null)return null;if(e==="")return t;if(typeof t!="object")return;const o=e.split("."),r=o[0],s=o.slice(1).join(".");return Object.prototype.hasOwnProperty.call(t,r)?qn(s,t[r]):void 0},Tl=new Map([["raw","raw"],["canonical","canonical"],["demo.svg","demo"],["points","points"],["units","units"]]),Bl=[["outlines.","outline"],["cases.","case"],["pcbs.","pcb"]],Gl=e=>{var t;return Tl.get(e)??((t=Bl.find(([o])=>e.startsWith(o)))==null?void 0:t[1])??"other"},Vl=(e,t,o,r="")=>{let s=t,a=o,c=null;(e||["kicad_pcb","dsn","ses"].includes(a))&&(c=qn(s,e??{}),c===void 0&&s!=="demo.svg"&&(s="demo.svg",a="svg",c=qn(s,e)));let d="";switch(a){case"svg":case"kicad_pcb":case"dsn":case"ses":d=typeof c=="string"?c:"";break;case"stl":d=typeof c=="string"||c instanceof ArrayBuffer||ArrayBuffer.isView(c)?c:"";break;case"jscad":d=typeof(c==null?void 0:c.jscad)=="string"?c.jscad:"";break;case"yaml":d=_e.dump(c);break;case"txt":d=r;break;default:d=""}return{key:s,extension:a,content:d}};function Ei(){if(typeof navigator<"u"){if("userAgentData"in navigator&&navigator.userAgentData){const e=navigator.userAgentData;if(e.platform&&/mac/i.test(e.platform))return!0}if(/Mac|iPhone|iPad|iPod/i.test(navigator.userAgent))return!0}return!1}const Kl=f.input.attrs(e=>({type:"text",$size:e.$size||"0.5em"}))`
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
`,Hl=f.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`,Jl=f.label`
  display: flex;
  flex-direction: column;
  flex: 1;
  cursor: ${e=>e.$disabled?"not-allowed":"pointer"};
  user-select: none;
  text-align: left;
`,ql=f.span`
  color: ${i.colors.text};
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
`,Yl=f.span`
  color: ${i.colors.textDarker};
  font-size: ${i.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,Xl=f.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,Zl=f.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: ${e=>e.$disabled?"not-allowed":"pointer"};
  opacity: ${e=>e.$disabled?.5:1};
`,Ql=f.input`
  opacity: 0;
  width: 0;
  height: 0;
`,ed=f.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?i.colors.accent:i.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,td=f.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?"18px":"2px"};
  width: 16px;
  height: 16px;
  background-color: ${i.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,Ze=({optionId:e,label:t,description:o,setSelected:r,checked:s,disabled:a=!1,"aria-label":c})=>n.jsxs(Hl,{children:[n.jsxs(Jl,{htmlFor:e,$disabled:a,children:[n.jsx(ql,{children:t}),o&&n.jsx(Yl,{children:o})]}),n.jsx(Xl,{children:n.jsxs(Zl,{$disabled:a,htmlFor:e,children:[n.jsx(Ql,{type:"checkbox",id:e,checked:s,disabled:a,onChange:d=>r(d.target.checked),"data-testid":`option-${e}`,"aria-label":c}),n.jsx(ed,{$checked:s}),n.jsx(td,{$checked:s})]})})]}),at=f.button`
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
`,xt=f.h4`
  font-size: ${i.fontSizes.sm};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.textDarker};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 1.5rem 0.5rem 0.5rem 0.5rem;

  &:first-of-type {
    margin-top: 0.5rem;
  }
`,ct=f.div`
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
`,nd=f.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`,od=f.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  user-select: none;
  text-align: left;
`,rd=f.span`
  color: ${i.colors.text};
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
`,Yn=f.span`
  color: ${i.colors.textDarker};
  font-size: ${i.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,sd=f(Yn)`
  color: ${i.colors.warningDark};
`,id=f.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,ad=({isAvailable:e,isInstalled:t,isInstalling:o,onInstall:r})=>{let s,a;return t?(s=n.jsx(Yn,{children:"The application is installed and available offline."}),a=n.jsx(xe,{size:"sm",disabled:!0,"data-testid":"pwa-installed-button",children:"Installed"})):e?(s=n.jsx(Yn,{children:"Install the app locally to access it offline without network connectivity."}),o?a=n.jsx(xe,{size:"sm",disabled:!0,"data-testid":"pwa-installing-button",children:"Installing..."}):a=n.jsx(xe,{size:"sm",onClick:r,"data-testid":"pwa-install-button",children:"Install App"})):(s=n.jsx(sd,{children:"PWA installation is not supported by your browser or environment."}),a=n.jsx(xe,{size:"sm",disabled:!0,"data-testid":"pwa-unavailable-button",children:"Unavailable"})),n.jsxs(nd,{children:[n.jsxs(od,{children:[n.jsx(rd,{children:"Offline App"}),s]}),n.jsx(id,{children:a})]})},cd=(e,t,o,r)=>{const s={config:e,...t&&t.length>0?{injections:t}:{},guiVersion:an.version,ergogenVersion:io("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935")},a=JSON.stringify(s);return Ns.compressToEncodedURIComponent(a)},ld=()=>new URLSearchParams(window.location.search).get("debug")!==null,dd=e=>{var o;const t=ld();try{const r=Ns.decompressFromEncodedURIComponent(e);if(!r)return console.error("[Share] DECODE_ERROR: Failed to decompress encoded string"),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. The encoded data could not be decompressed."};let s;try{s=JSON.parse(r)}catch(c){return console.error("[Share] DECODE_ERROR: Failed to parse decompressed JSON",{parseError:c,decompressedLength:r.length,decompressedPreview:r.substring(0,100)}),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. The decompressed data is not valid JSON."}}if(!s||typeof s!="object"||!("config"in s)||typeof s.config!="string")return console.error("[Share] VALIDATION_ERROR: Invalid object structure",{parsed:s,hasConfig:s&&typeof s=="object"&&"config"in s,configType:s&&typeof s=="object"&&"config"in s?typeof s.config:"N/A"}),{success:!1,error:"VALIDATION_ERROR",message:"The shared configuration link does not contain a valid configuration. The decoded data is missing required fields or has an invalid structure."};const a=s;return(!a.guiVersion||typeof a.guiVersion!="string")&&(a.guiVersion="0.9.0"),(!a.ergogenVersion||typeof a.ergogenVersion!="string")&&(a.ergogenVersion="github:ergogen/ergogen#v4.2.1"),"injections"in a&&a.injections!==void 0&&(!Array.isArray(a.injections)||!a.injections.every(c=>Array.isArray(c)&&c.length===3&&typeof c[0]=="string"&&typeof c[1]=="string"&&typeof c[2]=="string"))?(console.error("[Share] VALIDATION_ERROR: Invalid injections structure",{injections:a.injections,isArray:Array.isArray(a.injections)}),{success:!1,error:"VALIDATION_ERROR",message:"The shared configuration link contains invalid injections data. Injections must be an array of [type, name, content] tuples."}):(t&&console.log("[Share] DEBUG: Decoded configuration object",{configLength:a.config.length,hasInjections:a.injections!==void 0,injectionsCount:((o=a.injections)==null?void 0:o.length)??0,fullObject:a}),{success:!0,config:a})}catch(r){return console.error("[Share] DECODE_ERROR: Unexpected error during decoding",{error:r,errorMessage:r instanceof Error?r.message:String(r),errorStack:r instanceof Error?r.stack:void 0}),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. An unexpected error occurred while decoding."}}},ud=e=>{const{config:t,injections:o,canonical:r}=e;let s=o;if(r&&o&&o.length>0){const p=Pi(r);s=pd(o,p)}const a=s&&s.length>0?s:void 0,c=cd(t,a);return`${window.location.origin+window.location.pathname}#${c}`},Ri=()=>{const e=window.location.hash;if(!e||e.length<=1)return null;const t=e.substring(1);return dd(t)},Pi=e=>{const t=new Set,o=new Set,r=new Set;if(!e||typeof e!="object")return{footprints:t,templates:o,outlines:r};const s=e;if(s.pcbs&&typeof s.pcbs=="object"){for(const a of Object.values(s.pcbs))if(!(!a||typeof a!="object")&&(typeof a.template=="string"&&o.add(a.template),a.footprints&&typeof a.footprints=="object"))for(const c of Object.values(a.footprints))c&&typeof c.what=="string"&&t.add(c.what)}if(s.outlines&&typeof s.outlines=="object")for(const a of Object.values(s.outlines)){if(!a||typeof a!="object")continue;const c=Array.isArray(a)?a:Object.values(a);for(const d of c){const p=d;p&&typeof p.what=="string"&&r.add(p.what)}}return{footprints:t,templates:o,outlines:r}},pd=(e,t)=>!e||e.length===0?[]:e.filter(o=>{const[r,s]=o;return r==="footprint"?t.footprints.has(s):r==="template"?t.templates.has(s):r==="outline"?t.outlines.has(s):!0}),Hr=async(e,t,o,r)=>{try{await navigator.clipboard.writeText(e),t(!0),r==null||r(),o.current&&clearTimeout(o.current),o.current=setTimeout(()=>{t(!1)},2500)}catch(s){console.error("Failed to copy shareable URI to clipboard:",s);try{const a=document.createElement("textarea");a.value=e,a.style.position="fixed",a.style.opacity="0",document.body.appendChild(a),a.select();const c=document.execCommand("copy");if(document.body.removeChild(a),!c){console.error("Fallback copy method was rejected by the browser.");return}t(!0),r==null||r(),o.current&&clearTimeout(o.current),o.current=setTimeout(()=>{t(!1)},2500)}catch(a){console.error("Fallback copy method also failed:",a)}}},Ii=({config:e,injections:t,onClose:o,"data-testid":r})=>{const s=Os.useMemo(()=>t||[],[t]),[a,c]=u.useState(1),[d,p]=u.useState(!0),[l,m]=u.useState(!1),[g,b]=u.useState(null),[k,v]=u.useState(""),[h,I]=u.useState([]),[E,L]=u.useState(!1),[P,j]=u.useState(!1),O=u.useRef(null),M=u.useRef(null);u.useEffect(()=>{if(!d||E||s.length===0||a!==1)return;let y=!0;m(!0),b(null);const A=ro();if(!A){b("Could not initialize background worker."),m(!1);return}return A.onmessage=U=>{var D;if(!y)return;const R=U.data;if(R.type==="success"){const T=(D=R.results)==null?void 0:D.canonical,{footprints:K,templates:re,outlines:te}=Pi(T),H=s.map(([W,ee,X])=>{let ne;return W==="footprint"?ne=K.has(ee):W==="template"?ne=re.has(ee):W==="outline"?ne=te.has(ee):ne=!0,{type:W,name:ee,content:X,checked:ne,isEligible:ne}}).filter(W=>W.isEligible).map(({type:W,name:ee,content:X,checked:ne})=>({type:W,name:ee,content:X,checked:ne}));I(H),L(!0)}else R.type==="error"&&b(R.error||"Failed to analyze configuration.");m(!1),A.terminate()},A.onerror=()=>{y&&(b("Worker encountered an error during analysis."),m(!1),A.terminate())},A.postMessage({type:"generate",inputConfig:e,injectionInput:s,requestId:`share-analysis-${Date.now()}`,options:{debug:!0}}),()=>{y=!1,A.terminate()}},[d,E,s,e,a]);const N=u.useRef(0);N.current=d?h.filter(y=>y.checked).length:0;const S=u.useCallback(y=>{G("share_link_copied",{has_injections:N.current>0,injections_count:N.current,source:y})},[]);u.useEffect(()=>{a===2&&k&&Hr(k,j,M,()=>{S("auto")})},[k,a,S]),u.useEffect(()=>{const y=A=>{A.key==="Escape"&&o()};return window.addEventListener("keydown",y),()=>{window.removeEventListener("keydown",y)}},[o]),u.useEffect(()=>{a===2&&O.current&&(O.current.focus(),O.current.select())},[a]),u.useEffect(()=>{const y=M;return()=>{y.current&&clearTimeout(y.current)}},[]);const F=y=>{I(A=>A.map((U,R)=>R===y?{...U,checked:!U.checked}:U))},z=()=>{const y=d?h.filter(R=>R.checked):[],A=y.length>0?y.map(R=>[R.type,R.name,R.content]):void 0,U=ud({config:e,injections:A});v(U),c(2)},x=()=>{Hr(k,j,M,()=>{S("button")})};return n.jsx(fd,{"data-testid":r,onClick:y=>{y.target===y.currentTarget&&o()},children:n.jsxs(hd,{"data-testid":r&&`${r}-box`,onClick:y=>y.stopPropagation(),children:[n.jsx(md,{onClick:o,"data-testid":r&&`${r}-close`,"aria-label":"Close dialog",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})}),a===1?n.jsxs(n.Fragment,{children:[n.jsx(Jr,{children:"Share Configuration"}),n.jsx(qr,{children:"Configure what content should be included when sharing your keyboard design."}),n.jsx(gd,{children:n.jsxs(bd,{htmlFor:"include-libraries-toggle",children:[n.jsx(wd,{id:"include-libraries-toggle",type:"checkbox",checked:d,onChange:y=>{const A=y.target.checked;p(A),A||(m(!1),b(null))},"aria-label":"Include custom libraries"}),n.jsx(yd,{$checked:d}),n.jsx("span",{children:"Include custom libraries"})]})}),d&&n.jsxs(n.Fragment,{children:[l&&n.jsxs(xd,{children:[n.jsx(kd,{}),n.jsx("span",{children:"Analyzing configuration..."})]}),g&&n.jsx(vd,{children:g}),!l&&!g&&s.length===0&&n.jsx(Yr,{children:"No custom libraries loaded."}),!l&&!g&&s.length>0&&h.length===0&&n.jsx(Yr,{children:"No custom footprints or libraries are used in this configuration."}),!l&&!g&&h.length>0&&n.jsx(_d,{children:h.map((y,A)=>n.jsxs(jd,{children:[n.jsx($d,{id:`injection-${y.name}`,type:"checkbox",checked:y.checked,onChange:()=>F(A),"aria-label":y.name}),n.jsx(Sd,{$type:y.type,children:y.type}),n.jsx(Cd,{htmlFor:`injection-${y.name}`,children:y.name})]},`${y.type}-${y.name}`))})]}),n.jsx(Xr,{children:n.jsx(Ed,{onClick:z,disabled:l,children:"Share"})})]}):n.jsxs(n.Fragment,{children:[n.jsx(Jr,{children:"Shareable Configuration Link"}),n.jsx(qr,{children:"Share this link with others to let them view and use your keyboard configuration, including all of your custom footprints."}),n.jsxs(Rd,{children:[n.jsx(Pd,{ref:O,type:"text",value:k,readOnly:!0,"data-testid":r&&`${r}-input`,"aria-label":"Share link"}),n.jsx(Xr,{children:n.jsxs(Id,{onClick:x,"data-testid":r&&`${r}-copy`,"aria-label":P?"Link copied":"Copy link",children:[n.jsx("span",{className:"material-symbols-outlined",children:P?"check":"content_copy"}),P?"Link copied":"Copy link"]})})]})]})]})})},fd=f.div`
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
`,hd=f.div`
  background-color: ${i.colors.backgroundLight};
  border: 1px solid ${i.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 600px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  position: relative;
`,md=f.button`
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
`,Jr=f.h2`
  margin: 0 0 1rem 0;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.text};
  padding-right: 3rem;
`,qr=f.p`
  margin: 0 0 1.5rem 0;
  font-size: ${i.fontSizes.base};
  color: ${i.colors.textDark};
  line-height: 1.5;
`,gd=f.div`
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
`,bd=f.label`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  user-select: none;
  font-family: ${i.fonts.body};
  font-size: ${i.fontSizes.base};
  color: ${i.colors.text};
`,wd=f.input`
  opacity: 0;
  width: 0;
  height: 0;
  position: absolute;
`,yd=f.span`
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
`,xd=f.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 1.5rem 0;
  color: ${i.colors.textDark};
`,kd=f.div`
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
`,vd=f.p`
  color: ${i.colors.error};
  font-size: ${i.fontSizes.sm};
  margin: 1rem 0;
  padding: 0.75rem;
  background-color: ${i.colors.errorDark}22;
  border: 1px solid ${i.colors.error};
  border-radius: 6px;
`,Yr=f.p`
  color: ${i.colors.textDarker};
  font-size: ${i.fontSizes.sm};
  margin: 1rem 0;
  font-style: italic;
`,_d=f.div`
  max-height: 200px;
  overflow-y: auto;
  border: 1px solid ${i.colors.border};
  border-radius: 6px;
  background-color: ${i.colors.backgroundLighter};
  margin: 1rem 0 1.5rem 0;
  padding: 0.5rem;
`,jd=f.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem;
  border-radius: 4px;
  transition: background-color 0.15s ease;

  &:hover {
    background-color: ${i.colors.backgroundLight};
  }
`,$d=f.input`
  cursor: pointer;
  width: 16px;
  height: 16px;
  accent-color: ${i.colors.accent};
`,Cd=f.label`
  cursor: pointer;
  flex: 1;
  color: ${i.colors.text};
  font-size: ${i.fontSizes.sm};
  user-select: none;
`,Sd=f.span`
  font-size: ${i.fontSizes.xs};
  font-weight: ${i.fontWeights.bold};
  padding: 2px 6px;
  border-radius: 4px;
  text-transform: uppercase;
  color: ${i.colors.white};
  background-color: ${e=>{switch(e.$type){case"footprint":return i.colors.badgeFootprint;case"outline":return i.colors.badgeOutline;case"template":return i.colors.badgeTemplate;default:return i.colors.border}}};
`,Ed=f.button`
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
`,Rd=f.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: stretch;
`,Xr=f.div`
  display: flex;
  justify-content: center;
  width: 100%;

  @media (min-width: 500px) {
    width: auto;
  }
`,Pd=f.input`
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
`,Id=f.button`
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
`,lo=[{key:"trackWidthMm",label:"Track width"},{key:"clearanceMm",label:"Clearance"},{key:"viaDiameterMm",label:"Via diameter"},{key:"viaDrillMm",label:"Via drill"},{key:"edgeClearanceMm",label:"Edge clearance"},{key:"holeClearanceMm",label:"Hole clearance"},{key:"minNeckWidthMm",label:"Min neck width"},{key:"minTrackWidthMm",label:"Min track width"},{key:"minClearanceMm",label:"Min clearance"},{key:"minViaDiameterMm",label:"Min via diameter"},{key:"minViaDrillMm",label:"Min via drill"}],uo=[{key:"maxPasses",label:"Max passes",min:1,max:2e3},{key:"timeLimitSeconds",label:"Time limit (s)",min:10,max:1800},{key:"seed",label:"Seed",min:0,max:2147483647}],Ld=e=>{const t=e.toFixed(2);return Number(t)===e?t:String(e)},Zr=e=>({...Object.fromEntries(lo.map(({key:t})=>[t,Ld(e[t])])),...Object.fromEntries(uo.map(({key:t})=>[t,String(e[t])])),extraRulesJson:e.extraRulesJson}),Qr=e=>e.trim()===""?Number.NaN:Number(e),kt=e=>Math.round(e*1e3),es=e=>{const t={},o={};for(const{key:m,label:g}of lo){const b=Qr(e[m]);Number.isFinite(b)&&kt(b)>=1?o[m]=b:t[m]=`${g} must be a number of at least 0.001 mm.`}for(const{key:m,label:g,min:b,max:k}of uo){const v=Qr(e[m]);Number.isInteger(v)&&v>=b&&v<=k?o[m]=v:t[m]=`${g} must be a whole number from ${b} to ${k}.`}const{viaDrillMm:r,viaDiameterMm:s,minViaDrillMm:a,minViaDiameterMm:c}=o;r!==void 0&&s!==void 0&&kt(r)>=kt(s)&&(t.viaDrillMm="The via drill must be smaller than the via diameter."),a!==void 0&&c!==void 0&&kt(a)>=kt(c)&&(t.minViaDrillMm="The min via drill must be smaller than the min via diameter.");const{minNeckWidthMm:d,trackWidthMm:p}=o;d!==void 0&&p!==void 0&&d>p&&(t.minNeckWidthMm="The min neck width must not be wider than the track width.");const l=Pc(e.extraRulesJson).error;return l!==void 0&&(t.extraRulesJson=l),Object.keys(t).length>0?{errors:t}:{settings:{...o,extraRulesJson:e.extraRulesJson},errors:t}},Dd=f.p`
  margin: 0;
  padding: 0.75rem 1rem 0;
  color: ${i.colors.textDarker};
  font-size: ${i.fontSizes.sm};
  line-height: 1.4;
`,ts=f.h5`
  margin: 0;
  padding: 0.75rem 1rem 0;
  color: ${i.colors.text};
  font-size: ${i.fontSizes.sm};
  font-weight: ${i.fontWeights.semiBold};
`,ns=f.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
  gap: 0.75rem;
  padding: 0.5rem 1rem 0;
`,Xn=f.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
`,os=f.label`
  color: ${i.colors.textDark};
  font-size: ${i.fontSizes.sm};
`,Li=`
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
`,Ad=f.input`
  ${Li}
`,zd=f.textarea`
  ${Li}
  min-height: 6rem;
  font-family: ${i.fonts.code};
  resize: vertical;
`,rs=f.span`
  color: ${i.colors.error};
  font-size: ${i.fontSizes.sm};
`,Nd=f.details`
  padding: 0.75rem 1rem 0;
  color: ${i.colors.textDark};
  font-size: ${i.fontSizes.sm};

  summary {
    cursor: pointer;
    color: ${i.colors.text};
    font-weight: ${i.fontWeights.semiBold};
  }

  ${Xn} {
    margin-top: 0.5rem;
  }
`,Od=f.div`
  display: flex;
  justify-content: flex-end;
  padding: 0.75rem 1rem;
`,Md=f.button`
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
`,Wd=({settings:e,onChange:t,onReset:o})=>{const[r,s]=u.useState(()=>Zr(e)),a=u.useId(),{errors:c}=es(r),d=(g,b)=>{const k={...r,[g]:b};s(k);const v=es(k);v.settings&&t(v.settings)},p=()=>{s(Zr(Be)),o()},l=(g,b,k)=>{const v=`${a}-${g}`,h=`${v}-error`;return n.jsxs(Xn,{children:[n.jsx(os,{htmlFor:v,children:b}),n.jsx(Ad,{id:v,type:"number",inputMode:"decimal",min:k.min,max:k.max,step:k.step,value:r[g],"aria-invalid":c[g]!==void 0,"aria-describedby":c[g]?h:void 0,onChange:I=>d(g,I.target.value)}),c[g]&&n.jsx(rs,{id:h,children:c[g]})]},g)},m=`${a}-extraRulesJson`;return n.jsxs(ct,{children:[n.jsx(Dd,{children:"The rules of the routed tracks and vias. The defaults are the two-layer capabilities of JLCPCB."}),n.jsx(ts,{children:"Rules (mm)"}),n.jsx(ns,{children:lo.map(({key:g,label:b})=>l(g,b,{min:.001,step:.01}))}),n.jsx(ts,{children:"Router"}),n.jsx(ns,{children:uo.map(({key:g,label:b,min:k,max:v})=>l(g,b,{min:k,max:v,step:1}))}),n.jsxs(Nd,{children:[n.jsx("summary",{children:"Advanced rules (JSON)"}),n.jsxs(Xn,{children:[n.jsx(os,{htmlFor:m,children:"Autorouter rule options laid over the rules above"}),n.jsx(zd,{id:m,value:r.extraRulesJson,placeholder:'{"allowStackedVias": false}',spellCheck:!1,"aria-invalid":c.extraRulesJson!==void 0,"aria-describedby":c.extraRulesJson?`${m}-error`:void 0,onChange:g=>d("extraRulesJson",g.target.value)}),c.extraRulesJson&&n.jsx(rs,{id:`${m}-error`,children:c.extraRulesJson})]})]}),n.jsx(Od,{children:n.jsx(Md,{type:"button",onClick:p,children:"Reset to JLCPCB Defaults"})})]})},Fd=e=>e.replace(/[/\\?%*:|"<>]/g,"_")||"Untitled",ss=(e,t)=>{const o=Fd(t);let r=o,s=1;for(;e.has(r);)r=`${o}_${s}`,s++;return e.add(r),r},Zn=(e,t)=>{const o=new Map;for(const r of t){const[s,a,c]=r;let d="footprints";s==="outline"?d="outlines":s==="template"&&(d="templates");const p=e.folder(d);if(p){const l=a.split("/"),m=l.pop();let g=p,b=d;for(const k of l){const v=`${b}/${k}`;let h=o.get(v);h||(h=g.folder(k)||g,o.set(v,h)),g=h,b=v}m&&g.file(`${m}${co(s,c)}`,c)}}},Di=(e,t,o,r,s)=>{var a;if((a=o.demo)!=null&&a.svg&&e.file("demo.svg",o.demo.svg),o.outlines){let c=null;for(const[d,p]of Object.entries(o.outlines))(r||!d.startsWith("_"))&&(p.dxf||p.svg)&&(c||(c=e.folder("outlines")),c&&(p.dxf&&c.file(`${d}.dxf`,p.dxf),p.svg&&c.file(`${d}.svg`,p.svg)))}if(o.pcbs&&Object.keys(o.pcbs).length>0){const c=e.folder("pcbs");if(c){for(const[d,p]of Object.entries(o.pcbs)){const l=d.endsWith(".kicad_pcb")?d:`${d}.kicad_pcb`;c.file(l,p)}if(r){for(const[d,p]of Object.entries(o.pcbDsns??{}))c.file(`${d}.dsn`,p);for(const[d,p]of Object.entries(o.pcbSess??{}))c.file(`${d}.ses`,p)}}}if(o.cases){let c=null;for(const[d,p]of Object.entries(o.cases)){const l=!!p.jscad,m=s&&!!p.stl;(l||m)&&(c||(c=e.folder("cases")),c&&(p.jscad&&c.file(`${d}.jscad`,p.jscad),m&&p.stl&&c.file(`${d}.stl`,p.stl)))}}if(r){const c=e.folder("debug");if(c){c.file("raw.txt",t);for(const[d,p]of Object.entries(o))["canonical","points","units"].includes(d)&&c.file(`${d}.yaml`,JSON.stringify(p,null,2))}}},Qn=async(e,t)=>{const o=await e.generateAsync({type:"blob",compression:"DEFLATE",compressionOptions:{level:9}}),r=new Date().toISOString().replace(/[:.]/g,"-").split("T")[0];oa.saveAs(o,`${t}-${r}.zip`)},Ai=async(e,t,o,r,s)=>{const a=new oo;a.file("config.yaml",t);const c=a.folder("outputs");c&&Di(c,t,e,r,s),o&&o.length>0&&Zn(a,o),await Qn(a,"ergogen")},Ud=f.span`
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
`;function Td(){return n.jsx(n.Fragment,{children:n.jsxs("span",{children:[Ei()?"⌘":"Ctrl"," ⏎"]})})}const Bd=f.div`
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
`,Gd=f.div`
  flex-grow: 1;
`,is=f(at)`
  display: none;

  @media (max-width: 475px) {
    display: flex;
  }
`,Vd=f.button`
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
`,as=f.div`
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  width: 100%;
  flex-grow: 1;
`,Kd=f.div`
  display: flex;
  gap: 10px;
  align-items: stretch;
  padding: 10px;

  @media (max-width: 639px) {
    display: none;
  }
`,Hd=f.div`
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  height: 100%;
  overflow: hidden;
  padding: 0;
`,cs=f(Wl)`
  height: 100%;
`,Jd=f.div`
  height: 100%;
  overflow-y: auto;
`,qd=f(Fc)`
  position: relative;
  flex-grow: 1;
  min-height: 0;
`,Yd=f.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
`,Xd=f.div`
  height: 100%;
  overflow-y: auto;
  padding: 0.5rem;

  @media (min-width: 640px) {
    padding: 1rem;
  }
`,Zd=f.p`
  margin: 0;
  padding: 0 1rem 0.75rem;
  color: ${i.colors.textDarker};
  font-size: ${i.fontSizes.sm};
  line-height: 1.4;
`,Qd=f.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (min-width: 640px) {
    display: none;
  }
`,eu=f.button`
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
`,ls=f.div`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100%;
  display: flex;
  flex-direction: row;

  @media (max-width: 639px) {
    width: ${e=>e.$fullWidth?"100%":"auto"};
  }
`,ds=f.div`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100%;
`,tu=f.div`
  display: flex;
  height: 100%;
  min-height: 0;
  width: 100%;
`,nu=({pwaState:e})=>{const t=()=>Math.max(200,window.innerWidth*.33),o=()=>Math.max(150,window.innerWidth*.15),r=()=>Math.max(350,window.innerWidth*.15),[s,a]=u.useState({key:"demo.svg",extension:"svg",content:""}),[c,d]=u.useState(!1),p=z=>{a(z),h!=null&&h.showConfig||h==null||h.setShowDownloads(!1)},[l,m]=u.useState({key:-1,type:"",name:"",content:""}),[g,b]=u.useState(!1),[k,v]=u.useState(window.innerWidth<=639),h=Ne(),I=!0;u.useEffect(()=>{const z=()=>{v(window.innerWidth<=639)};return window.addEventListener("resize",z),()=>window.removeEventListener("resize",z)},[]),ra(Ei()?"meta+enter":"ctrl+enter",z=>{var x,y;(y=(x=z==null?void 0:z.target)==null?void 0:x.closest)!=null&&y.call(x,".monaco-editor")||h&&(G("shortcut_used",{action:"generate"}),h.generateNow(Jn(h),h.injectionInput,{pointsonly:!1,isManual:!0}))},{enableOnFormTags:!0,preventDefault:!0,ignoreEventWhen:z=>{var x,y;return!!((y=(x=z.target)==null?void 0:x.closest)!=null&&y.call(x,".monaco-editor"))}}),u.useEffect(()=>{if(l.key===-1||l.name===""||l.content==="")return;const z=[l.type,l.name,l.content];let x=[];Array.isArray(h==null?void 0:h.injectionInput)&&(x=[...h.injectionInput]);const y=x.length;if(y===0||y===l.key)x.push(z),m({...l,key:y});else{const A=x[l.key];if(!A||A[0]===l.type&&A[1]===l.name&&A[2]===l.content)return;x=x.map((U,R)=>R===l.key?z:U)}h==null||h.setInjectionInput(x)},[h,l]);const E=Jn(h),L=Vl(h==null?void 0:h.results,s.key,s.extension,E),P=u.useRef(null),j=!!(h!=null&&h.results);if(u.useEffect(()=>{if(!j){P.current=null;return}if(!L.key||!L.extension)return;const z=`${L.key}|${L.extension}`;P.current!==z&&(P.current=z,G("preview_loaded",{preview_type:L.extension,preview_kind:Gl(L.key)}))},[L.key,L.extension,j]),!h)return null;const O=z=>{const x={...l,name:z.target.value};m(x)},M=z=>{if(!Array.isArray(h==null?void 0:h.injectionInput))return;G("injection_deleted",{injection_type:qs(z.type)});const x=[...h.injectionInput].filter((y,A)=>A!==z.key);if(h.setInjectionInput(x),l.key===z.key)m({key:-1,type:"",name:"",content:""});else if(l.key>=z.key){const y={...l,key:l.key-1};m(y)}},N=()=>{var A;const z=((A=h.getRealtimeConfigInput)==null?void 0:A.call(h))??h.configInput;if(z===void 0)return;G("download_button_clicked",{download_type:"yaml",source:"editor"});const x=document.createElement("a"),y=new Blob([z],{type:"text/yaml"});x.href=URL.createObjectURL(y),x.download="config.yaml",document.body.appendChild(x),x.click(),URL.revokeObjectURL(x.href),document.body.removeChild(x)},S=()=>{var z,x;E&&(G("share_button_clicked",{has_injections:!!((z=h.injectionInput)!=null&&z.length),injections_count:((x=h.injectionInput)==null?void 0:x.length)||0,source:"subheader"}),d(!0))},F=()=>{var z,x,y;!h.results||!E||h.isGenerating||h.isJscadConverting||(G("archive_single_downloaded",{has_injections:!!((z=h.injectionInput)!=null&&z.length),injections_count:((x=h.injectionInput)==null?void 0:x.length)||0,stored_configs_count:((y=h.configs)==null?void 0:y.length)||0,source:"subheader"}),Ai(h.results,E,h.injectionInput,h.debug,h.stlPreview))};return n.jsxs(n.Fragment,{children:[c&&n.jsx(Ii,{config:E,injections:h.injectionInput||[],onClose:()=>d(!1)}),n.jsxs(Hd,{children:[!h.showSettings&&n.jsxs(Bd,{children:[n.jsx(at,{className:h.showConfig?"active":"",onClick:()=>h.setShowConfig(!0),"aria-label":"Show configuration panel","data-testid":"mobile-config-button",children:"Config"}),n.jsx(at,{className:h.showConfig?"":"active",onClick:()=>h.setShowConfig(!1),"aria-label":"Show outputs panel","data-testid":"mobile-outputs-button",children:"Outputs"}),n.jsx(Gd,{}),h.showConfig&&n.jsxs(n.Fragment,{children:[n.jsx(Vd,{onClick:()=>h.generateNow(E,h.injectionInput,{pointsonly:!1,isManual:!0}),"aria-label":"Generate configuration","data-testid":"mobile-generate-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"refresh"})}),n.jsx(is,{onClick:S,disabled:!E,"aria-label":"Share configuration","data-testid":"mobile-share-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"share"})}),n.jsx(at,{onClick:N,"aria-label":"Download configuration","data-testid":"mobile-download-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]}),!h.showConfig&&n.jsxs(n.Fragment,{children:[n.jsx(is,{onClick:F,disabled:h.isGenerating||h.isJscadConverting,"aria-label":"Download archive of all generated files","data-testid":"mobile-download-outputs-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"archive"})}),n.jsx(at,{onClick:()=>h.setShowDownloads(!h.showDownloads),"aria-label":h.showDownloads?"Hide downloads panel":"Show downloads panel","data-testid":"mobile-downloads-toggle-button",children:n.jsx("span",{className:"material-symbols-outlined",children:h.showDownloads?"expand_content":"collapse_content"})})]})]}),n.jsx(tu,{children:h.showSettings?n.jsxs(n.Fragment,{children:[n.jsx(zn,{initialWidth:r(),minWidth:150,maxWidth:"70%",side:"left","data-testid":"settings-panel",style:{display:g&&k?"none":void 0},children:n.jsxs(Xd,{children:[n.jsxs(Yd,{children:[n.jsx(xt,{children:"General"}),n.jsxs(ct,{children:[n.jsx(Ze,{optionId:"autogen",label:"Auto-generate",description:"Automatically generate new outputs and update previews on changes.",setSelected:h.setAutoGen,checked:h.autoGen,"aria-label":"Enable auto-generate"}),n.jsx(Ze,{optionId:"autogen3d",label:"Auto-generate PCB & 3D",description:"Build 3D models and PCB files during generation (can be slow).",setSelected:h.setAutoGen3D,checked:h.autoGen3D,"aria-label":"Enable auto-generate PCB and 3D (slow)"}),n.jsx(Ze,{optionId:"debug",label:"Debug",description:"Include debug files in the outputs.",setSelected:h.setDebug,checked:h.debug,"aria-label":"Enable debug mode"})]}),n.jsx(xt,{children:"Previews (Experimental)"}),n.jsxs(ct,{children:[n.jsx(Ze,{optionId:"kicanvasPreview",label:"KiCad Preview",description:"Render interactive PCB layouts using KiCanvas.",setSelected:h.setKicanvasPreview,checked:h.kicanvasPreview,"aria-label":"Enable KiCad preview (experimental)"}),n.jsx(Ze,{optionId:"stlPreview",label:"STL Preview",description:"Render 3D preview of generated cases.",setSelected:h.setStlPreview,checked:h.stlPreview,"aria-label":"Enable STL preview (experimental)"})]}),n.jsx(xt,{children:"Experimental"}),n.jsxs(ct,{children:[n.jsx(Ze,{optionId:"autorouting",label:"Autorouting",description:"Route the tracks of a KiCad 8 PCB in your browser, on demand, with the Autoroute button of the PCB in Outputs.",setSelected:h.setAutorouting,checked:h.autorouting,"aria-label":"Enable autorouting (experimental)"}),h.autorouting&&!h.autoGen3D&&n.jsx(Zd,{children:"With Auto-generate PCB & 3D off, PCBs to route come only from Generate."})]}),h.autorouting&&n.jsx(Wd,{settings:h.autoroutingSettings,onChange:h.setAutoroutingSettings,onReset:h.resetAutoroutingSettings}),n.jsx(xt,{children:"Privacy"}),n.jsx(ct,{children:n.jsx(Ze,{optionId:"sendUsageMetrics",label:"Send Usage Metrics",description:I?"Help improve Ergogen Web UI by sharing usage statistics and telemetry. Your configs are not sent.":"Unavailable: this copy of Ergogen Web UI was built without an analytics tag ID, so no usage statistics are sent.",setSelected:h.setSendUsageMetrics,checked:I&&h.sendUsageMetrics,disabled:!I,"aria-label":"Send usage metrics"})}),e&&n.jsxs(n.Fragment,{children:[n.jsx(xt,{children:"Offline"}),n.jsx(ct,{children:n.jsx(ad,{isAvailable:e.isAvailable,isInstalled:e.isInstalled,isInstalling:e.isInstalling,onInstall:e.onInstall})})]})]}),n.jsx(Ll,{setInjectionToEdit:m,deleteInjection:M,injectionToEdit:l,onInjectionSelect:()=>b(!0),"data-testid":"injections-container"})]})}),n.jsx(ls,{$fullWidth:g&&k,children:n.jsxs(as,{children:[k&&n.jsxs(Qd,{children:[n.jsxs(Zt,{as:"h4",style:{marginTop:0},children:[l.type?l.type.charAt(0).toUpperCase()+l.type.slice(1):"Footprint"," ","name"]}),n.jsx(eu,{onClick:()=>{b(!1),m({key:-1,type:"",name:"",content:""})},"aria-label":"Close editor","data-testid":"mobile-editor-close",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),!k&&n.jsxs(Zt,{as:"h4",children:[l.type?l.type.charAt(0).toUpperCase()+l.type.slice(1):"Footprint"," ","name"]}),n.jsx(Kl,{value:l.name,onChange:O,disabled:l.key===-1,"aria-label":`${l.type?l.type.charAt(0).toUpperCase()+l.type.slice(1):"Footprint"} name`,"data-testid":"footprint-name-input"}),n.jsxs(Zt,{as:"h4",children:[l.type?l.type.charAt(0).toUpperCase()+l.type.slice(1):"Footprint"," ","code"]}),n.jsx(Bc,{injection:l,setInjection:m,options:{readOnly:l.key===-1}})]})})]}):n.jsxs(n.Fragment,{children:[h.showConfig&&n.jsx(zn,{initialWidth:t(),minWidth:250,maxWidth:"60%",side:"left","data-testid":"config-panel",children:n.jsxs(as,{children:[n.jsx(qd,{"data-testid":"config-editor"}),n.jsxs(Kd,{children:[n.jsx(Pt,{onClick:()=>h.generateNow(E,h.injectionInput,{pointsonly:!1,isManual:!0}),"aria-label":"Generate configuration","data-testid":"generate-button",children:n.jsxs("span",{style:{display:"flex",alignItems:"center",width:"100%",justifyContent:"center"},children:[n.jsx("span",{children:"Generate"}),n.jsx(Ud,{children:Td()})]})}),n.jsx(at,{onClick:N,"aria-label":"Download configuration","data-testid":"download-config-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]})]})}),n.jsx(ls,{$fullWidth:!h.showConfig,children:h.showDownloads?n.jsxs(n.Fragment,{children:[n.jsx(ds,{children:n.jsx(cs,{"data-testid":`${L.key}-file-preview`,previewExtension:L.extension,previewKey:`${L.key}-${h.resultsVersion}`,previewContent:L.content})}),n.jsx(zn,{initialWidth:o(),minWidth:105,maxWidth:"30%",side:"right","data-testid":"downloads-panel",children:n.jsx(Jd,{children:n.jsx(dl,{setPreview:p,previewKey:L.key,"data-testid":"downloads-container"})})})]}):n.jsx(ds,{children:n.jsx(cs,{"data-testid":`${L.key}-file-preview`,previewExtension:L.extension,previewKey:`${L.key}-${h.resultsVersion}`,previewContent:L.content})})})]})})]})]})},zi=e=>`meta:
  engine: ${e}
units:
points:
  zones:
    matrix:
outlines:
pcbs:
cases:
`,eo={label:"Empty YAML configuration",author:"ceoloide",value:zi("4.3.0")},ou={label:"Absolem",author:"MrZealot",value:`meta:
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
    distance: 223.7529778`},ru={label:"Atreus",author:"MrZealot",value:`meta:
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
`},su={label:"A. Dux",author:"tapioki",value:`meta:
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
`},iu={label:"Corney Island",author:"ceoloide",value:`meta:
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
          rotate: 90`},au={label:"Wubbo",author:"cache.works",value:`meta:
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
`},cu={label:"Sweep-like",author:"jcmkk3",value:`meta:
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
`},lu={label:"Reviung41",author:"jcmkk3",value:`meta:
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
`},du={label:"Tiny20",author:"enzocoralc",value:`meta:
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
`},uu={label:"Alpha",author:"jcmkk3",value:`meta:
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
`},pu={label:"Plank",author:"cache.works",value:`meta:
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
`},fu={label:"Curly-45",author:"peterjc",value:`meta:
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
`},hu={label:"Briefs 56",author:"ceoloide",value:`# Inspired by the Dygma Sonsei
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
`},mu={label:"Willy 50",author:"ceoloide",value:`# Inspired by the Keychron Orca Echo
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
`},gu=[eo],bu=[ou,ru],wu=[su,iu,cu,lu,du],yu=[au,uu,pu,fu,hu,mu],xu=[{label:"Empty configurations",options:gu},{label:"Simple (points only)",options:bu},{label:"Complete (with pcb)",options:wu},{label:"Miscellaneous",options:yu}],ku=e=>{var r;const t=_e.load(e.value),o=((r=t==null?void 0:t.meta)==null?void 0:r.engine)??(t==null?void 0:t["meta.engine"]);return o===null?void 0:o},Ni=(e,t=At())=>{const o=ku(e);return o===void 0?!0:typeof o=="string"&&Aa(t,o)},vu=(e=At())=>xu.map(t=>({...t,options:t.options.filter(o=>Ni(o,e))})).filter(t=>t.options.length>0),_u=e=>Ni(eo,e)?eo.value:zi(e),ju=async e=>new Promise((t,o)=>{const r=new FileReader;r.onload=s=>{var a;(a=s.target)!=null&&a.result&&typeof s.target.result=="string"?t(s.target.result):o(new Error("Failed to read file as text"))},r.onerror=()=>o(new Error("Failed to read file")),r.readAsText(e)}),$u=async e=>{const o=e.name.toLowerCase().split(".").pop(),r=o==="zip"||o==="ekb";if(Gn(e.size,r),o==="yaml"||o==="yml"||o==="json")return{config:await ju(e),footprints:[],outlines:[],templates:[]};if(r){const s=await e.arrayBuffer(),a=await Fa(s),c=a.injections.filter(l=>l.type==="footprint").map(l=>({name:l.name,content:l.content})),d=a.injections.filter(l=>l.type==="outline").map(l=>({name:l.name,content:l.content})),p=a.injections.filter(l=>l.type==="template").map(l=>({name:l.name,content:l.content}));return{config:a.config,footprints:c,outlines:d,templates:p}}else throw new Error("Unsupported file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb")},Oi=()=>n.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",fill:"currentColor",className:"bi bi-github",viewBox:"0 0 98 96",children:n.jsx("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z",fill:"currentColor"})}),Cu=()=>n.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 4.2333332 4.2333335",version:"1.1",fill:"currentColor",children:[n.jsxs("defs",{children:[n.jsxs("linearGradient",{id:"linearGradient6924-6",children:[n.jsx("stop",{style:{stopColor:"#ffffff",stopOpacity:0},offset:"0"}),n.jsx("stop",{offset:"0.49517274",style:{stopColor:"#ffffff",stopOpacity:.3}}),n.jsx("stop",{style:{stopColor:"#ffffff",stopOpacity:.3},offset:"1"})]}),n.jsx("linearGradient",{id:"linearGradient6918-3",x1:"42519.285",y1:"-7078.7891",x2:"42575.336",y2:"-6966.9307",gradientUnits:"userSpaceOnUse",href:"#linearGradient6924-6"})]}),n.jsxs("g",{transform:"matrix(0.06551432,0,0,0.06551432,-2.232417,-1.431776)",children:[n.jsx("path",{id:"path6733-5",style:{fontVariationSettings:"normal",opacity:1,vectorEffect:"none",fill:"url(#linearGradient6918-3)",fillOpacity:1,stroke:"none",strokeWidth:3.67846,strokeLinecap:"butt",strokeLinejoin:"miter",strokeMiterlimit:2,strokeDashoffset:0,strokeOpacity:1,paintOrder:"stroke markers fill",stopColor:"#000000",stopOpacity:1},d:"m 42519.285,-7078.7891 a 0.76086879,0.56791688 0 0 0 -0.738,0.6739 l 33.586,125.8886 a 87.182358,87.182358 0 0 0 39.381,-33.7636 l -71.565,-92.5196 a 0.76086879,0.56791688 0 0 0 -0.664,-0.2793 z",transform:"matrix(0.37058478,0,0,0.37058478,-15690.065,2662.0533)"}),n.jsx("path",{id:"path360787",style:{opacity:1,fill:"#ffffff",fillOpacity:1,strokeWidth:17.0055,paintOrder:"markers fill stroke",stopColor:"#000000"},d:"m 11249.461,-1883.6961 c -12.74,0 -23.067,10.3275 -23.067,23.0671 0,4.3335 1.22,8.5795 3.522,12.2514 l 19.232,-24.8636 c 0.138,-0.1796 0.486,-0.1796 0.624,0 l 19.233,24.8646 c 2.302,-3.6721 3.523,-7.9185 3.523,-12.2524 0,-12.7396 -10.327,-23.0671 -23.067,-23.0671 z",transform:"matrix(1.4006354,0,0,1.4006354,-15690.065,2662.0533)"})]})]}),Su=()=>n.jsx("svg",{width:"16",height:"16",viewBox:"0 0 212 212",fill:"none",stroke:"currentColor",children:n.jsxs("g",{transform:"translate(6,6)",children:[n.jsx("path",{d:"M58 168 v-98 a50 50 0 0 1 50-50 h20",strokeWidth:"25"}),n.jsx("path",{d:"M58 168 v-30 a50 50 0 0 1 50-50 h20",strokeWidth:"25"}),n.jsx("circle",{cx:"142",cy:"20",r:"18",strokeWidth:"15"}),n.jsx("circle",{cx:"142",cy:"88",r:"18",strokeWidth:"15"}),n.jsx("circle",{cx:"58",cy:"180",r:"18",strokeWidth:"15"})]})}),to=f.div`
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
`,Eu=f.div`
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
`,Ru=f.div`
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
`,Pu=f.div`
  background-color: ${i.colors.backgroundLight};
  border: 3px dashed ${i.colors.accent};
  border-radius: 8px;
  padding: 2rem;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.text};
  text-align: center;
`,Iu=f.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;

  @media (max-width: 640px) {
    padding: 1rem 0.5rem;
  }
`,Lu=f.h1`
  font-size: ${i.fontSizes.h1};
  text-align: center;
  margin-bottom: 1rem;
`,Du=f.p`
  font-size: ${i.fontSizes.lg};
  text-align: center;
  margin-bottom: 3rem;
  color: ${i.colors.textDark};
`,Au=f.div`
  display: flex;
  gap: 2rem;
  margin-bottom: 3rem;
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: 900px) {
    flex-direction: column;
    gap: 1.5rem;
  }
`,Nn=f.div`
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
`,zu=f.div`
  display: flex;
  gap: 0.5rem;
  width: 100%;
  min-width: 0;

  button {
    flex-shrink: 0;
  }
`,Nu=f.div`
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
`,Ou=f.div`
  position: relative;
  display: flex;
  align-items: center;
  flex-shrink: 0;
  user-select: none;
`,Mu=f.button`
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
`,Wu=f.div`
  width: 1px;
  background-color: ${i.colors.border};
  margin: 0.75rem 0;
  flex-shrink: 0;
`,Fu=f.input`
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
`,Uu=f.div`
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
`,Tu=f.div`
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
`,Bu=f(xe)`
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

  ${to} {
    margin-right: 0;
  }
`,Gu=f.input`
  display: none;
`,us=f.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
`,ps=f.div`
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
`,Vu=f.img`
  width: 100%;
  height: 150px;
  object-fit: contain;
  padding: 8px;
  box-sizing: border-box;
  background-color: ${i.colors.backgroundLighter};
`,fs=f.div`
  padding: 1rem;
  font-weight: ${i.fontWeights.semiBold};
  text-align: center;
`,Ku=f.div`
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
`,Hu=f.div`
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
`,hs=[{value:"github",name:"GitHub",Icon:Oi},{value:"codeberg",name:"Codeberg",Icon:Cu},{value:"forgejo",name:"Forgejo",Icon:Su}],Ju=e=>e==null?void 0:e.focus(),qu=()=>{const e=At(),t=u.useMemo(()=>vu(e).flatMap($=>$.options).filter($=>$.label!=="Empty YAML configuration"),[e]),o=_u(e),r=no(),s=Ne(),[a,c]=u.useState(""),[d,p]=u.useState("github"),[l,m]=u.useState(!1),[g,b]=u.useState(!1),k=l||g,[v,h]=u.useState(!1),I=u.useRef(null),E=u.useRef(null),[L,P]=u.useState(!1),{name:j,Icon:O}=hs.find(({value:$})=>$===d),M=()=>{var $;($=E.current)==null||$.focus(),P(!1)},N=$=>{p($),M()},S=$=>{($.key==="ArrowDown"||$.key==="ArrowUp")&&($.preventDefault(),P(!0))},F=($,Z)=>{if($.key==="Tab"){M();return}const{previousElementSibling:q,nextElementSibling:ie}=$.currentTarget;switch($.key){case"ArrowDown":ie==null||ie.focus();break;case"ArrowUp":q==null||q.focus();break;case"Enter":case" ":N(Z);break;case"Escape":M();break;default:return}$.preventDefault()},z=u.useRef(!0),x=u.useRef(0),y=u.useRef(!1),A=u.useRef(s);A.current=s,u.useEffect(()=>{z.current=!0;const $=Z=>{I.current&&!I.current.contains(Z.target)&&P(!1)};return document.addEventListener("mousedown",$),()=>{var Z;z.current=!1,y.current&&(y.current=!1,(Z=A.current)==null||Z.setIsGenerating(!1)),document.removeEventListener("mousedown",$)}},[]);const[U,R]=u.useState(!1),D=$=>{c($),$.includes("github.com/")?p("github"):$.includes("codeberg.org/")?p("codeberg"):($.startsWith("http://")||$.startsWith("https://")||$.includes("/")&&!$.includes("github.com/")&&!$.includes("codeberg.org/")&&$.split("/")[0].includes("."))&&p("forgejo")},{currentConflict:T,processInjectionsWithConflictResolution:K,handleConflictResolution:re,handleConflictCancel:te,clearConflicts:H}=ln({setInjectionInput:$=>s==null?void 0:s.setInjectionInput($),setConfigInput:$=>{s==null||s.createNewConfig($)},generateNow:async($,Z,q)=>{y.current=!1,s&&($||s.setIsGenerating(!1),await s.generateNow($,Z,q))},getCurrentInjections:()=>(s==null?void 0:s.injectionInput)||[],onConflictPause:()=>{y.current=!1,s==null||s.setIsGenerating(!1)},onComplete:async()=>{h(!0)},setError:$=>s==null?void 0:s.setError($)});u.useEffect(()=>{const $=new URLSearchParams(window.location.search),Z=$.has("github")||$.has("codeberg")||$.has("forgejo")||$.has("gitea");!T&&(v||Z)&&(s!=null&&s.configInput)&&(r("/"),h(!1))},[v,T,s==null?void 0:s.configInput,r]),u.useEffect(()=>{var $;($=s==null?void 0:s.pruneDeletedConfigs)==null||$.call(s)},[s]);const W=async $=>{if(s){x.current+=1,H(),b(!1),m(!1),y.current&&(y.current=!1,s.setIsGenerating(!1));const Z=$===o;let q="unknown";if(Z)q="empty_configuration";else{const ie=t.find(de=>de.value===$);ie&&(q=ie.label.toLowerCase().replace(/\s+/g,"_"))}G("example_loaded",{example_name:q,is_empty:Z}),s.createNewConfig($),await s.generateNow($,s.injectionInput,{pointsonly:!1}),h(!0)}},ee=async $=>{if(s){const Z=s.configs.find(q=>q.id===$);Z&&(x.current+=1,H(),b(!1),m(!1),y.current&&(y.current=!1,s.setIsGenerating(!1)),s.selectConfig($),G("saved_config_loaded",{stored_configs_count:s.configs.length}),await s.generateNow(Z.config,s.injectionInput,{pointsonly:!1}),h(!0))}},ne=[...(s==null?void 0:s.configs)||[]].sort(($,Z)=>new Date(Z.updatedAt).getTime()-new Date($.updatedAt).getTime()).slice(0,4),le=async($,Z,q,ie,de=null,oe)=>{if(!s)throw new Error("Configuration context not available");const Ee=ti($,Z,q);await K(Ee,ie,de,oe)},we=async($,Z)=>{await re($,Z)},ke=()=>{y.current=!1,te(),m(!1),b(!1),s==null||s.setIsGenerating(!1)},je=()=>{if(!a||!s)return;const{setError:$,clearError:Z,setIsGenerating:q}=s,ie=++x.current;H(),m(!1),b(!0),q(!0),Z(),G("repo_loaded",{provider:d});const de=ii(d,a);if("error"in de){y.current=!1,$(de.error),b(!1),q(!1);return}y.current=!0,ri(de.url).then(async oe=>{if(!(!z.current||ie!==x.current)&&s){oe.rateLimitWarning&&$(oe.rateLimitWarning);try{await le(oe.footprints,oe.outlines,oe.templates||[],oe.config)}catch(Ee){throw new Error(`Failed to process footprints: ${Ee instanceof Error?Ee.message:"Unknown error"}`)}}}).catch(oe=>{if(!z.current||ie!==x.current)return;y.current=!1,$(`Failed to load from ${d==="github"?"GitHub":d==="codeberg"?"Codeberg":"Forgejo/Gitea"} repository: ${oe.message}`),s==null||s.setInfo(null),b(!1),q(!1)}).finally(()=>{z.current&&ie===x.current&&b(!1)})},Le=u.useRef(null),De=()=>{var $;($=Le.current)==null||$.click()},Qe=async $=>{if(!s)return;const{setError:Z,clearError:q,setIsGenerating:ie}=s,de=++x.current;H(),b(!1),m(!0),ie(!0),y.current=!0,q(),G("local_file_loaded",{file_type:_a($.name),file_size:$.size});try{const oe=await $u($);if(!z.current||de!==x.current)return;await le(oe.footprints,oe.outlines,oe.templates||[],oe.config)}catch(oe){if(!z.current||de!==x.current)return;y.current=!1,Z(`Failed to load local file: ${oe instanceof Error?oe.message:"Unknown error"}`),s.setInfo(null),m(!1),ie(!1)}finally{z.current&&de===x.current&&m(!1)}},Nt=async $=>{var q;const Z=(q=$.target.files)==null?void 0:q[0];Z&&($.target.value="",await Qe(Z))},Ot=$=>{$.preventDefault(),$.stopPropagation(),!k&&R(!0)},et=$=>{$.preventDefault(),$.stopPropagation()},Se=$=>{if($.preventDefault(),$.stopPropagation(),k)return;const Z=$.currentTarget,q=$.relatedTarget;(!q||!Z.contains(q))&&R(!1)},Mt=async $=>{if($.preventDefault(),$.stopPropagation(),k)return;R(!1);const Z=Array.from($.dataTransfer.files),q=[".yaml",".yml",".json",".zip",".ekb"],ie=Z.find(de=>{const oe=de.name.toLowerCase();return q.some(Ee=>oe.endsWith(Ee))});ie?await Qe(ie):Z.length>0&&s&&s.setError("Invalid file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb")};return n.jsxs(Eu,{$isDragging:U,onDragEnter:Ot,onDragOver:et,onDragLeave:Se,onDrop:Mt,"data-testid":"welcome-page-wrapper",children:[n.jsx(Ru,{$isVisible:U,children:n.jsx(Pu,{children:"Drop file here to load configuration"})}),T&&n.jsx(rn,{injectionName:T.name,injectionType:T.type,onResolve:we,onCancel:ke,"data-testid":"conflict-dialog"}),n.jsxs(Iu,{children:[n.jsx(Lu,{children:"Ergogen Web UI"}),n.jsxs(Du,{children:["A web-based interface for Ergogen, the ergonomic keyboard generator.",n.jsx("br",{}),"Start a new design below."]}),n.jsxs(Au,{children:[n.jsxs(Nn,{children:[n.jsx("h2",{children:"Start Fresh"}),n.jsx("p",{children:"Begin with a completely blank slate."}),n.jsx(xe,{onClick:()=>W(o),"aria-label":"Start with empty configuration","data-testid":"empty-config-button",children:"Empty Configuration"})]}),n.jsxs(Nn,{children:[n.jsx("h2",{children:"From Local File"}),n.jsx("p",{children:"Load a configuration from your computer. Supports *.yaml, *.json, *.zip, and *.ekb files."}),n.jsx(Gu,{ref:Le,type:"file",accept:".yaml,.yml,.json,.zip,.ekb",onChange:Nt,disabled:k,"aria-label":"Select local file to load","data-testid":"local-file-input"}),n.jsx(xe,{onClick:De,disabled:k,"aria-label":"Select local file to load","data-testid":"local-file-button",children:l?n.jsxs(n.Fragment,{children:[n.jsx(to,{})," Loading..."]}):"Choose File"})]}),n.jsxs(Nn,{children:[n.jsx("h2",{children:"From Repo"}),n.jsx("p",{children:'Link to a YAML config file on a Git provider (e.g. GitHub, Codeberg, Forgejo), or simply a repository name like "user/repo".'}),n.jsx(zu,{children:n.jsxs(Nu,{children:[n.jsxs(Ou,{ref:I,children:[n.jsxs(Mu,{ref:E,type:"button",onClick:()=>P(!L),onKeyDown:S,disabled:k,"aria-label":`Repository provider source: ${j}`,"aria-haspopup":"listbox","aria-expanded":L,children:[n.jsx(O,{}),n.jsx("span",{className:"material-symbols-outlined",children:"arrow_drop_down"})]}),L&&n.jsx(Uu,{role:"listbox","aria-label":"Repository provider source",children:hs.map(({value:$,name:Z,Icon:q})=>n.jsxs(Tu,{ref:$===d?Ju:void 0,role:"option","aria-selected":$===d,tabIndex:-1,$active:$===d,onClick:()=>N($),onKeyDown:ie=>F(ie,$),children:[n.jsx(q,{}),Z]},$))})]}),n.jsx(Wu,{}),n.jsx(Fu,{placeholder:d==="forgejo"?"host/user/repo":"user/repo",value:a,onChange:$=>D($.target.value),onKeyDown:$=>{$.key==="Enter"&&!k&&a.trim()!==""&&($.preventDefault(),je())},disabled:k,"aria-label":"Repository URL or path","data-testid":"repo-input"}),n.jsx(Bu,{onClick:je,disabled:k||!a,"aria-label":"Load configuration from repository","data-testid":"repo-load-button",children:g?n.jsx(to,{}):n.jsx("span",{className:"material-symbols-outlined",style:{display:"block"},children:"cloud_download"})})]})})]})]}),ne.length>0&&n.jsxs(n.Fragment,{children:[n.jsx("h2",{style:{textAlign:"center",marginBottom:"2rem",fontSize:i.fontSizes.h2},children:"Pick up where you left"}),n.jsx(us,{style:{marginBottom:"3rem"},children:ne.map($=>n.jsxs(ps,{onClick:()=>ee($.id),"aria-label":`Load ${$.name} configuration`,"data-testid":`saved-config-${$.name.toLowerCase().replace(/\s+/g,"-")}`,children:[$.previewSvg?n.jsx(Ku,{dangerouslySetInnerHTML:{__html:$.previewSvg}}):n.jsx(Hu,{children:n.jsx("span",{className:"material-symbols-outlined",children:"keyboard_off"})}),n.jsx(fs,{children:$.name})]},$.id))})]}),t.length>0&&n.jsxs(n.Fragment,{children:[n.jsx("h2",{style:{textAlign:"center",marginBottom:"2rem",fontSize:i.fontSizes.h2},children:"Or start from an example"}),n.jsx(us,{children:t.map($=>n.jsxs(ps,{onClick:()=>W($.value),"aria-label":`Load ${$.label} example`,"data-testid":`example-${$.label.toLowerCase().replace(/\s+/g,"-")}`,children:[n.jsx(Vu,{src:`/images/previews/${$.label.toLowerCase().replace(/[\s()]/g,"_")}.svg`,alt:`${$.label} preview`}),n.jsx(fs,{children:$.label})]},$.label))})]})]})]})},Mi=({versionInfo:e,"data-testid":t})=>{const[o,r]=u.useState(!1),s=u.useRef(null),a=()=>{s.current&&clearTimeout(s.current),r(!0)},c=()=>{s.current=setTimeout(()=>{r(!1)},250)},d=()=>{s.current&&clearTimeout(s.current)},p=()=>{s.current=setTimeout(()=>{r(!1)},250)},l=m=>{m.stopPropagation(),r(g=>!g)};return u.useEffect(()=>{if(!o)return;const m=()=>{r(!1)};return window.addEventListener("click",m),()=>{window.removeEventListener("click",m)}},[o]),u.useEffect(()=>()=>{s.current&&clearTimeout(s.current)},[]),n.jsxs(Yu,{onMouseEnter:a,onMouseLeave:c,"data-testid":t,children:[n.jsx(Xu,{onClick:l,"data-testid":t&&`${t}-badge`,"aria-label":"Custom Ergogen version indicator",children:n.jsx("span",{className:"material-symbols-outlined",children:"science"})}),o&&n.jsxs(Zu,{onMouseEnter:d,onMouseLeave:p,onClick:m=>m.stopPropagation(),"data-testid":t&&`${t}-popover`,children:[n.jsx(Qu,{children:"Custom Ergogen Version"}),n.jsx(ep,{children:"This website is running a custom version of Ergogen for development and preview purposes."}),n.jsxs(tp,{href:e.url,target:"_blank",rel:"noopener noreferrer","data-testid":t&&`${t}-link`,children:[n.jsx("span",{children:e.label}),n.jsx("span",{className:"material-symbols-outlined open-icon",children:"open_in_new"})]})]})]})},Yu=f.span`
  position: relative;
  display: inline-flex;
  align-items: center;
  transform: translateY(-5px);
`,Xu=f.span`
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
`,Zu=f.div`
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
`,Qu=f.div`
  font-size: 12px;
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
`,ep=f.div`
  font-size: 11px;
  color: ${i.colors.textDark};
  line-height: 1.4;
`,tp=f.a`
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
`,np=sn`
  0%   { box-shadow: 0 0 0 0   ${i.colors.accent}99; }
  70%  { box-shadow: 0 0 0 6px ${i.colors.accent}00; }
  100% { box-shadow: 0 0 0 0   ${i.colors.accent}00; }
`,op=sn`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,rp=f.button`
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
  animation: ${np} ${e=>e.$isUpdating?"0.6s":"2s"}
    ease-out infinite;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease;

  .material-symbols-outlined {
    font-size: 14px !important;
    ${e=>e.$isUpdating&&zs`
        animation: ${op} 1s linear infinite;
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
`,sp=({onClick:e,"data-testid":t})=>{const[o,r]=u.useState(!1),s=()=>{r(!0),e()};return n.jsxs(rp,{onClick:s,disabled:o,$isUpdating:o,"aria-label":o?"Updating version...":"Update available — click to reload and apply","data-testid":t??"update-chip",children:[n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:o?"sync":"update"}),o?"Updating version...":"Update Available"]})},ip=f.header`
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
`,ap=f.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-direction: row;
  flex-grow: 1;
  min-width: 0;
  width: 100%;
`,cp=f.div`
  display: flex;
  align-items: center;
  gap: 10px;
`,lp=f.div`
  display: flex;
  align-items: center;
  gap: 6px;
`,dp=f.div`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
  display: flex;
  align-items: center;
  @media (max-width: 639px) {
    display: none;
  }
`,pn=f.button`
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
`,up=f(pn)`
  flex-shrink: 0;
`,pp=f(pn)`
  background-color: ${i.colors.accent};
  border-color: ${i.colors.accent};

  &:hover {
    background-color: ${i.colors.accentDark};
    border-color: ${i.colors.accentDarker};
  }

  @media (max-width: 375px) {
    display: none;
  }
`,fp=f.span`
  @media (max-width: 510px) {
    display: none;
  }
`,ms=f(pn)`
  @media (max-width: 475px) {
    display: none;
  }
`,hp=f(Ws)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,mp=f.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,gp=({onUpdate:e})=>{const t=Ne(),o=no(),r=Ms(),{activeConfigId:s,activeConfigName:a,configs:c,isPreview:d,renameConfig:p,duplicateConfig:l,deleteConfig:m,savePreviewConfig:g}=t||{},[b,k]=u.useState(!1),[v,h]=u.useState(!1),[I,E]=u.useState(""),L=()=>{a&&s&&(E(a),h(!0))},P=R=>{R&&R.stopPropagation(),!(p&&s&&I.trim()&&!p(s,I.trim()))&&h(!1)},j=R=>{R&&R.stopPropagation(),h(!1)},O=R=>{R.key==="Enter"?P():R.key==="Escape"&&h(!1)},M=R=>{R.stopPropagation(),l&&s&&l(s)},N=R=>{R.stopPropagation(),s&&a&&m&&window.confirm(`Are you sure you want to delete "${a}"?`)&&(m(s),(c&&c.length<=1||s)&&o("/new"))},S=()=>{t==null||t.setShowSettings(!(t!=null&&t.showSettings))},F=()=>{t==null||t.setShowSettings(!1),t==null||t.selectConfig(null),o("/new")},z=Jn(t),x=()=>{var R,D,T;!(t!=null&&t.results)||!z||t!=null&&t.isGenerating||t!=null&&t.isJscadConverting||(G("archive_single_downloaded",{has_injections:!!((R=t.injectionInput)!=null&&R.length),injections_count:((D=t.injectionInput)==null?void 0:D.length)||0,stored_configs_count:((T=t.configs)==null?void 0:T.length)||0,source:"header"}),Ai(t.results,z,t.injectionInput,t.debug,t.stlPreview))},y=()=>{var R,D;!t||!z||(G("share_button_clicked",{has_injections:!!((R=t.injectionInput)!=null&&R.length),injections_count:((D=t.injectionInput)==null?void 0:D.length)||0,source:"header"}),k(!0))},A=()=>{t==null||t.setShowSideNav(!(t!=null&&t.showSideNav))},U=u.useMemo(()=>so("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935"),[]);return n.jsxs(n.Fragment,{children:[b&&n.jsx(Ii,{config:z,injections:(t==null?void 0:t.injectionInput)||[],onClose:()=>k(!1),"data-testid":"share-dialog"}),n.jsxs(ip,{children:[n.jsxs(ap,{children:[n.jsx(up,{onClick:A,"aria-label":t!=null&&t.showSideNav?"Hide navigation panel":"Show navigation panel","data-testid":"side-nav-toggle-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"side_navigation"})}),n.jsxs(lp,{children:[n.jsx(hp,{to:"/","aria-label":"Go to home page","data-testid":"logo-button",children:n.jsx(mp,{src:"/ergogen.png",alt:"Ergogen logo"})}),n.jsxs(dp,{children:["Ergogen",U.isCustom&&n.jsx(Mi,{versionInfo:U,"data-testid":"header-dev-chip"})]})]}),a&&n.jsxs(n.Fragment,{children:[n.jsx(wp,{children:"/"}),n.jsxs(bp,{"data-testid":"header-active-config-name",$isEditing:v,onClick:!v&&!d?L:void 0,children:[d&&n.jsx(xp,{"data-testid":"header-shared-icon",children:n.jsx("span",{className:"material-symbols-outlined",children:"link"})}),v?n.jsxs(n.Fragment,{children:[n.jsx(yp,{type:"text",value:I,onChange:R=>E(R.target.value),onBlur:P,onKeyDown:O,autoFocus:!0,"data-testid":"header-config-name-input","aria-label":"Edit configuration name"}),n.jsxs(On,{className:"header-actions-always-visible",children:[n.jsx(St,{onMouseDown:R=>{R.preventDefault()},onClick:P,"aria-label":"Confirm rename","data-testid":"header-confirm-rename-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"check"})}),n.jsx(St,{onMouseDown:R=>{R.preventDefault()},onClick:j,"aria-label":"Cancel rename","data-testid":"header-cancel-rename-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]})]}):d?n.jsxs(n.Fragment,{children:[n.jsx(bs,{"data-testid":"header-config-name-text",children:a}),n.jsx(On,{className:"header-actions-always-visible",children:n.jsx(St,{onClick:R=>{R.stopPropagation(),g==null||g()},"aria-label":"Save preview configuration","data-testid":"header-save-preview-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"save"})})})]}):n.jsxs(n.Fragment,{children:[n.jsx(bs,{title:"Click to rename","data-testid":"header-config-name-text",children:a}),n.jsxs(On,{className:"header-actions-hover",children:[n.jsx(St,{onClick:L,"aria-label":"Rename configuration","data-testid":"header-rename-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),n.jsx(gs,{onClick:M,"aria-label":"Duplicate configuration","data-testid":"header-duplicate-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"content_copy"})}),n.jsx(gs,{onClick:N,"aria-label":"Delete configuration","data-testid":"header-delete-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"delete"})})]})]})]})]})]}),n.jsxs(cp,{children:[e&&n.jsx(sp,{onClick:e,"data-testid":"header-update-chip"}),r.pathname==="/"&&n.jsxs(n.Fragment,{children:[n.jsxs(pp,{onClick:F,"aria-label":"Start new configuration","data-testid":"new-config-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"add_2"}),n.jsx(fp,{children:"New"})]}),n.jsx(ms,{onClick:x,disabled:(t==null?void 0:t.isGenerating)||(t==null?void 0:t.isJscadConverting),"aria-label":"Download archive of all generated files","data-testid":"header-download-outputs-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"archive"})}),n.jsx(ms,{onClick:y,disabled:!(t!=null&&t.configInput),"aria-label":"Share configuration","data-testid":"header-share-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"share"})})]}),r.pathname!=="/new"&&n.jsx(pn,{onClick:S,"aria-label":t!=null&&t.showSettings?"Hide settings panel":"Show settings panel","data-testid":"settings-button",children:n.jsx("span",{className:"material-symbols-outlined",children:t!=null&&t.showSettings?"keyboard_alt":"settings"})})]})]})]})},bp=f.div`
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
`,On=f.div`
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
`,St=f.button`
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
`,gs=f(St)`
  @media (max-width: 767px) {
    display: none;
  }
`,wp=f.span`
  color: ${i.colors.textDark};
  font-size: ${i.fontSizes.sm};
  font-weight: ${i.fontWeights.semiBold};
  user-select: none;
  @media (max-width: 639px) {
    display: none;
  }
`,bs=f.span`
  font-size: ${i.fontSizes.bodySmall};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.text};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  user-select: none;
`,yp=f.input`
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
`,xp=f.div`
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
`,kp=sn`
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(400%);
  }
`,vp=f.div`
  position: fixed;
  top: 45px;
  left: 0;
  right: 0;
  width: 100%;
  height: 3px;
  background-color: transparent;
  overflow: hidden;
  z-index: 1000;
`,_p=f.div`
  height: 100%;
  width: 25%;
  background-color: ${i.colors.accent};
  animation: ${kp} 1.5s ease-in-out infinite;
`,jp=({visible:e,"data-testid":t})=>e?n.jsx(vp,{role:"progressbar","aria-label":"Loading","data-testid":t,children:n.jsx(_p,{})}):null,Jt={info:{background:i.colors.info,text:i.colors.infoDark},warning:{background:i.colors.warning,text:i.colors.warningDark},error:{background:i.colors.error,text:i.colors.errorDark},success:{background:i.colors.success,text:i.colors.successDark}},vt=f.span.attrs({className:"material-symbols-outlined"})`
  font-size: ${i.fontSizes.iconLarge};
  margin-right: 1rem;
`,_t=f.div`
  display: flex;
  align-items: center;
  min-width: 0;
`,Et=f.p`
  margin: 0;
  overflow-wrap: anywhere;

  /* A long message scrolls inside its banner, so the close button of every
     banner stays in view on a phone. */
  @media (max-width: 639px) {
    max-height: 8rem;
    overflow-y: auto;
  }
`,$p=f(Et)`
  white-space: pre-line;
`,jt=f.div`
  flex-shrink: 0;
  padding: 1rem 1.5rem;
  border-radius: 4px;
  display: flex;
  align-items: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  color: ${({$type:e})=>Jt[e].text};
  background-color: ${({$type:e})=>Jt[e].background};
  border: 1px solid ${({$type:e})=>Jt[e].text};

  .material-symbols-outlined {
    color: ${({$type:e})=>Jt[e].text};
  }
`,Cp=f.div`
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
`,$t=f.button`
  background: none;
  border: none;
  color: inherit;
  font-size: ${i.fontSizes.h3};
  cursor: pointer;
  padding: 0;
  line-height: 1;
  margin-left: auto;
  padding-left: 1rem;
`,Sp=()=>{const e=Ne();if(!e)return null;const{error:t,deprecationWarning:o,skippedWarning:r,routingWarning:s,info:a,clearError:c,clearWarning:d,clearSkippedWarning:p,clearRoutingWarning:l,clearInfo:m}=e;return n.jsxs(Cp,{"data-testid":"banners-container",children:[a&&n.jsxs(jt,{$type:"info","data-testid":"info-banner",children:[n.jsxs(_t,{children:[n.jsx(vt,{children:"info"}),n.jsx(Et,{children:a})]}),n.jsx($t,{onClick:m,"aria-label":"Close info message","data-testid":"close-info-banner",children:"×"})]}),o&&n.jsxs(jt,{$type:"warning","data-testid":"warning-banner",children:[n.jsxs(_t,{children:[n.jsx(vt,{children:"warning"}),n.jsx(Et,{children:o})]}),n.jsx($t,{onClick:d,"aria-label":"Close warning message","data-testid":"close-warning-banner",children:"×"})]}),r&&n.jsxs(jt,{$type:"warning","data-testid":"skipped-injections-banner",children:[n.jsxs(_t,{children:[n.jsx(vt,{children:"warning"}),n.jsx(Et,{children:r})]}),n.jsx($t,{onClick:p,"aria-label":"Close feature warning message","data-testid":"close-skipped-banner",children:"×"})]}),s&&n.jsxs(jt,{$type:"warning",role:"status",children:[n.jsxs(_t,{children:[n.jsx(vt,{children:"warning"}),n.jsx($p,{children:s})]}),n.jsx($t,{type:"button",onClick:l,"aria-label":"Close autorouting message",children:"×"})]}),t&&n.jsxs(jt,{$type:"error","data-testid":"error-banner",children:[n.jsxs(_t,{children:[n.jsx(vt,{children:"error"}),n.jsx(Et,{children:t})]}),n.jsx($t,{onClick:c,"aria-label":"Close error message","data-testid":"close-error-banner",children:"×"})]})]})},Ep=()=>n.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",fill:"currentColor",className:"bi bi-discord",viewBox:"0 0 16 16",children:n.jsx("path",{d:"M13.545 2.907a13.2 13.2 0 0 0-3.257-1.011.05.05 0 0 0-.052.025c-.141.25-.297.577-.406.833a12.2 12.2 0 0 0-3.658 0 8 8 0 0 0-.412-.833.05.05 0 0 0-.052-.025c-1.125.194-2.22.534-3.257 1.011a.04.04 0 0 0-.021.018C.356 6.024-.213 9.047.066 12.032q.003.022.021.037a13.3 13.3 0 0 0 3.995 2.02.05.05 0 0 0 .056-.019q.463-.63.818-1.329a.05.05 0 0 0-.01-.059l-.018-.011a9 9 0 0 1-1.248-.595.05.05 0 0 1-.02-.066l.015-.019q.127-.095.248-.195a.05.05 0 0 1 .051-.007c2.619 1.196 5.454 1.196 8.041 0a.05.05 0 0 1 .053.007q.121.1.248.195a.05.05 0 0 1-.004.085 8 8 0 0 1-1.249.594.05.05 0 0 0-.03.03.05.05 0 0 0 .003.041c.24.465.515.909.817 1.329a.05.05 0 0 0 .056.019 13.2 13.2 0 0 0 4.001-2.02.05.05 0 0 0 .021-.037c.334-3.451-.559-6.449-2.366-9.106a.03.03 0 0 0-.02-.019m-8.198 7.307c-.789 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.45.73 1.438 1.613 0 .888-.637 1.612-1.438 1.612m5.316 0c-.788 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.451.73 1.438 1.613 0 .888-.631 1.612-1.438 1.612"})}),ws=({label:e,version:t,url:o,isCustom:r=!1,"data-testid":s,devBadgeTestId:a})=>{const c=()=>{window.open(o,"_blank","noopener,noreferrer")};return n.jsxs(Rp,{onClick:c,$hasDevBadge:r,"aria-label":`View ${e==="Ergogen"?"Ergogen":`Ergogen ${e}`} ${t} on GitHub`,"data-testid":s,children:[n.jsx(Oi,{}),n.jsxs(Pp,{children:[n.jsx(Ip,{children:e}),n.jsx(Lp,{$isCustom:r,children:t})]}),r&&n.jsx(Dp,{"data-testid":a,children:n.jsx(Ap,{children:"DEV"})})]})},Rp=f.button`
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
`,Pp=f.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  line-height: 1.1;
  min-width: 0;
`,Ip=f.span`
  font-size: 10px;
  font-weight: ${i.fontWeights.bold};
  color: ${i.colors.white};
  white-space: nowrap;
`,Lp=f.span`
  font-size: 8px;
  color: ${e=>e.$isCustom?i.colors.accent:i.colors.textDark};
  white-space: nowrap;
`,Dp=f.div`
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
`,Ap=f.span`
  font-size: 8px;
  font-weight: ${i.fontWeights.bold};
  color: ${i.colors.accent};
  transform: rotate(-90deg);
  white-space: nowrap;
  line-height: 1;
`,zp=({isOpen:e,onClose:t,"data-testid":o})=>{const r=u.useRef(e),[s,a]=u.useState(e),[c,d]=u.useState(360),p=u.useRef(!1),l=u.useRef(0),m=u.useRef(360),g=Ne(),b=no(),k=an.version,{configs:v,activeConfigId:h,isPreview:I,selectConfig:E,renameConfig:L,duplicateConfig:P,deleteConfig:j,setIsBulkDownloadOpen:O}=g||{},[M,N]=u.useState(""),[S,F]=u.useState(null),[z,x]=u.useState(""),y=u.useMemo(()=>{if(!v)return[];let W=v;if(M.trim()){const ee=M.toLowerCase().split(/\s+/).filter(Boolean);ee.length>0&&(W=v.filter(X=>{const ne=X.name.toLowerCase();return ee.some(le=>ne.includes(le))}))}return[...W].sort((ee,X)=>{const ne=ee.updatedAt?new Date(ee.updatedAt).getTime():0,le=X.updatedAt?new Date(X.updatedAt).getTime():0;if(ne!==le)return le-ne;const we=ee.createdAt?new Date(ee.createdAt).getTime():0,ke=X.createdAt?new Date(X.createdAt).getTime():0;return we!==ke?ke-we:ee.name.localeCompare(X.name)})},[v,M]),A=()=>{E&&E(null),b("/new"),t()},U=()=>{G("bulk_download_dialog_opened",{stored_configs_count:(v==null?void 0:v.length)||0}),O&&O(!0),t()},R=W=>{E&&(E(W),b("/"),t())},D=(W,ee)=>{F(W),x(ee)},T=W=>{L&&z.trim()&&!L(W,z.trim())||F(null)},K=W=>{P&&P(W)},re=(W,ee)=>{if(window.confirm(`Are you sure you want to delete "${ee}"?`)&&j){j(W);const X=h===W,ne=v&&v.length<=1;!I&&(X||ne)&&(b("/new"),t())}};u.useEffect(()=>{const W=r.current;e&&!W?a(!0):!e&&W&&a(!1),e||(F(null),p.current&&(p.current=!1,document.body.style.cursor="",document.body.style.userSelect="")),r.current=e},[e]),u.useEffect(()=>{if(!M.trim())return;const W=setTimeout(()=>{G("search_performed",{query_length:M.trim().length})},1e3);return()=>clearTimeout(W)},[M]),u.useEffect(()=>{const W=le=>{if(!p.current)return;const we=le.clientX-l.current,ke=m.current+we,je=Math.min(600,window.innerWidth*.9),Le=Math.max(360,Math.min(ke,je));d(Le)},ee=()=>{p.current&&(p.current=!1,document.body.style.cursor="",document.body.style.userSelect="")},X=le=>{if(!p.current)return;le.preventDefault();const ke=le.touches[0].clientX-l.current,je=m.current+ke,Le=Math.min(600,window.innerWidth*.9),De=Math.max(360,Math.min(je,Le));d(De)},ne=()=>{p.current&&(p.current=!1,document.body.style.cursor="",document.body.style.userSelect="")};return window.addEventListener("mousemove",W),window.addEventListener("mouseup",ee),window.addEventListener("touchmove",X,{passive:!1}),window.addEventListener("touchend",ne),window.addEventListener("touchcancel",ne),()=>{window.removeEventListener("mousemove",W),window.removeEventListener("mouseup",ee),window.removeEventListener("touchmove",X),window.removeEventListener("touchend",ne),window.removeEventListener("touchcancel",ne),p.current&&(p.current=!1,document.body.style.cursor="",document.body.style.userSelect="")}},[]);const te=W=>{W.preventDefault(),W.stopPropagation(),p.current=!0,m.current=c,"touches"in W?l.current=W.touches[0].clientX:l.current=W.clientX,document.body.style.cursor="col-resize",document.body.style.userSelect="none"};u.useEffect(()=>{if(!e)return;const W=ee=>{ee.key==="Escape"&&t()};return window.addEventListener("keydown",W),()=>{window.removeEventListener("keydown",W)}},[e,t]);const H=u.useMemo(()=>so("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935"),[]);return u.useEffect(()=>(e?document.body.style.overflow="hidden":document.body.style.overflow="",()=>{document.body.style.overflow=""}),[e]),n.jsxs(n.Fragment,{children:[n.jsx(Np,{"data-testid":o,onClick:t,$isOpen:e,$isOpening:s}),n.jsxs(Op,{"data-testid":o&&`${o}-panel`,$isOpen:e,$isOpening:s,$width:c,onClick:W=>W.stopPropagation(),children:[n.jsx(lf,{onMouseDown:te,onTouchStart:te,"data-testid":o&&`${o}-resize-handle`}),n.jsxs(Mp,{children:[n.jsxs(Wp,{children:[n.jsx(Fp,{to:"/",onClick:t,"aria-label":"Go to home page","data-testid":"side-nav-logo-button",children:n.jsx(Up,{src:"/ergogen.png",alt:"Ergogen logo"})}),n.jsxs(Tp,{onClick:t,children:["Ergogen",H.isCustom&&n.jsx(Mi,{versionInfo:H,"data-testid":"sidebar-dev-chip"})]})]}),n.jsx(Bp,{onClick:t,"data-testid":o&&`${o}-close`,"aria-label":"Close navigation panel",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),n.jsxs(Gp,{children:[n.jsxs(Vp,{children:[n.jsxs(Kp,{onClick:A,"aria-label":"New","data-testid":"side-nav-new-config-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"add"}),n.jsx("span",{children:"New"})]}),v&&v.length>0&&n.jsxs(Hp,{onClick:U,"aria-label":"Download All","data-testid":"side-nav-download-all-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"download"}),n.jsx("span",{children:"Download All"})]})]}),n.jsxs(Jp,{children:[n.jsx("span",{className:"material-symbols-outlined search-icon",children:"search"}),n.jsx(qp,{type:"text",placeholder:"Search configurations...",value:M,onChange:W=>N(W.target.value),"aria-label":"Search configurations"}),M&&n.jsx(Yp,{onClick:()=>N(""),children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),n.jsxs(Xp,{children:[n.jsx("span",{children:"Saved Configurations"}),n.jsx(Zp,{children:y.length})]}),n.jsxs(Qp,{children:[y.map(W=>{const ee=!I&&W.id===h,X=S===W.id;return n.jsx(ef,{$isActive:ee,"data-testid":`config-item-${W.id}`,children:X?n.jsxs(of,{onSubmit:ne=>{ne.preventDefault(),T(W.id)},children:[n.jsx(rf,{type:"text",value:z,onChange:ne=>x(ne.target.value),autoFocus:!0,"aria-label":"Rename input"}),n.jsx(ys,{type:"submit","aria-label":"Save name",children:n.jsx("span",{className:"material-symbols-outlined",children:"check"})}),n.jsx(ys,{type:"button",onClick:()=>F(null),"aria-label":"Cancel rename",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}):n.jsxs(n.Fragment,{children:[n.jsxs(tf,{onClick:()=>R(W.id),$isActive:ee,title:W.name,children:[n.jsx("span",{className:"material-symbols-outlined",children:"description"}),n.jsx("span",{className:"config-title-text",children:W.name})]}),n.jsxs(nf,{$isActive:ee,children:[n.jsx(Mn,{onClick:()=>D(W.id,W.name),"aria-label":`Rename configuration ${W.name}`,children:n.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),n.jsx(Mn,{onClick:()=>K(W.id),"aria-label":`Duplicate configuration ${W.name}`,children:n.jsx("span",{className:"material-symbols-outlined",children:"content_copy"})}),n.jsx(Mn,{onClick:()=>re(W.id,W.name),"aria-label":`Delete configuration ${W.name}`,children:n.jsx("span",{className:"material-symbols-outlined",children:"delete"})})]})]})},W.id)}),y.length===0&&n.jsx(sf,{children:"No configurations found"})]})]}),n.jsx(af,{children:n.jsxs(cf,{children:[n.jsxs(xs,{onClick:()=>{window.open("https://docs.ergogen.xyz/","_blank","noopener,noreferrer")},"aria-label":"Open documentation","data-testid":"side-nav-docs-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"description"}),n.jsx("span",{children:"Docs"})]}),n.jsx(xs,{onClick:()=>{window.open("https://discord.ergogen.xyz","_blank","noopener,noreferrer")},"aria-label":"Join the Discord community","data-testid":"side-nav-discord-button",children:n.jsx(Ep,{})}),n.jsx(ws,{label:"Web UI",version:k,url:"https://github.com/ceoloide/ergogen-gui","data-testid":"side-nav-gui-version-button"}),n.jsx(ws,{label:"Ergogen",version:H.displayText,url:H.url,isCustom:H.isCustom,"data-testid":"side-nav-ergogen-version-button",devBadgeTestId:"side-nav-ergogen-dev-badge"})]})})]})]})},Np=f.div`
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
`,Op=f.div`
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
`,Mp=f.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1rem;
  height: 3em;
  flex-shrink: 0;
  position: relative;
  z-index: 10;
`,Wp=f.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1;
  min-width: 0;
`,Fp=f(Ws)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,Up=f.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,Tp=f.div`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
  cursor: pointer;
  display: flex;
  align-items: center;
`,Bp=f.button`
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
`,Gp=f.div`
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
`,Vp=f.div`
  display: flex;
  gap: 10px;
  margin-bottom: 1rem;
  flex-shrink: 0;
`,Kp=f.button`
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
`,Hp=f.button`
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
`,Jp=f.div`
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
`,qp=f.input`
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
`,Yp=f.button`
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
`,Xp=f.div`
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
`,Zp=f.span`
  background-color: ${i.colors.border};
  color: ${i.colors.white};
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 10px;
  font-weight: ${i.fontWeights.semiBold};
`,Qp=f.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow-y: auto;
  flex: 1;
`,ef=f.div`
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
`,tf=f.button`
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
`,nf=f.div.attrs({className:"item-actions-hover"})`
  display: flex;
  gap: 4px;
  opacity: ${e=>e.$isActive?1:0};
  transition: opacity 0.15s ease-in-out;

  @media (max-width: 1023px) {
    opacity: 1;
  }
`,Mn=f.button`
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
`,of=f.form`
  display: flex;
  align-items: center;
  gap: 4px;
  width: 100%;
  height: 100%;
`,rf=f.input`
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
`,ys=f.button`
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
`,sf=f.div`
  text-align: center;
  color: ${i.colors.textDark};
  font-size: ${i.fontSizes.bodySmall};
  margin-top: 2rem;
  font-style: italic;
`,af=f.div`
  padding: 8px 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
`,cf=f.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  width: 100%;
`,xs=f.button`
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
`,lf=f.div`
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
`,Wi=3e4,df=e=>{try{const t=JSON.parse(e);if(t&&typeof t=="object")return t}catch{try{const t=_e.load(e);if(t&&typeof t=="object")return t}catch{return e}}return e},uf=(e,t,o,r,s,a)=>new Promise((c,d)=>{if(s()){d(new Error("Aborted"));return}const p=ro();if(!p){d(new Error("Failed to create Ergogen worker"));return}r.add(p);let l=!1;const m=()=>{l||(l=!0,g(),d(new Error("Aborted")))},g=()=>{clearTimeout(b),a==null||a.removeEventListener("abort",m),p.terminate(),r.delete(p)};a==null||a.addEventListener("abort",m,{once:!0});const b=setTimeout(()=>{l||(l=!0,g(),d(new Error("Compilation timed out")))},Wi);p.onmessage=v=>{if(l)return;const h=v.data;h.type==="error"?(l=!0,g(),d(new Error(h.error))):h.type==="success"&&(l=!0,g(),c(h.results))},p.onerror=v=>{l||(l=!0,g(),d(v))};const k={type:"generate",inputConfig:df(e),injectionInput:t,requestId:`export-compile-${Date.now()}`,options:{debug:o}};p.postMessage(k)}),pf=(e,t,o,r)=>new Promise(s=>{if(o()||!e.cases||Object.keys(e.cases).length===0){s(e);return}const a=Ts();if(!a){s(e);return}t.add(a);let c=!1;const d=()=>{c||(c=!0,p(),s(e))},p=()=>{clearTimeout(l),r==null||r.removeEventListener("abort",d),a.terminate(),t.delete(a)};r==null||r.addEventListener("abort",d,{once:!0});const l=setTimeout(()=>{c||(c=!0,p(),s(e))},Wi);a.onmessage=m=>{if(c)return;const g=m.data;g.type==="success"?(c=!0,p(),s(g.results)):g.type==="error"&&(c=!0,p(),s(e))},a.onerror=()=>{c||(c=!0,p(),s(e))},a.postMessage({type:"batch_jscad_to_stl",results:e,configVersion:0})}),ff=async(e,t,o,r,s)=>{const a=ao(o),c={...t},d=[];for(const[p,l]of Object.entries(e)){if(s())break;const m=Object.values(c).find(b=>b.sourceName===p);if(m&&hi(m,e,a)==="fresh"||!di(p,c,l))continue;const g=pi(p,Object.keys(e),c,{});try{const b=await r(l);if(b.pcb===l)continue;c[g]={sourceName:p,routedName:g,pcb:b.pcb,dsn:b.dsn,ses:b.ses,sourcePcb:l,settingsKey:a,status:b.status,unrouted:b.unrouted,stoppedBy:b.stoppedBy,durationMs:b.durationMs}}catch(b){if(s())break;if(b instanceof ze&&b.reason==="no_nets")continue;d.push({routedName:g,message:b instanceof Error?b.message:String(b)})}}return{entries:c,failures:d}},hf=async(e,t,o,r,s,a,c,d={})=>{var z,x;const p=new oo,l=new Set,m=()=>{var y;return c()||((y=d.signal)==null?void 0:y.aborted)===!0};if(s){for(let y=0;y<e.length;y++){if(m())return;const A=e[y];a(y,e.length,A.name);const U=ss(l,A.name);p.file(`${U}.yaml`,A.config)}if(t&&t.length>0){if(m())return;Zn(p,t)}return m()?void 0:(a(e.length,e.length,"Creating ZIP..."),await Qn(p,"ergogen-config-all"),{succeededCount:e.length,failedCount:0})}const g=ki(t),b=e.map(y=>({configRecord:y,folderName:ss(l,y.name)})),k=new Set,v=new AbortController,h=()=>v.abort();(z=d.signal)==null||z.addEventListener("abort",h,{once:!0});const I=Yt(d.settings);let E,L=Promise.resolve();const P=y=>{const A=L.then(()=>{if(m())throw new Error("Aborted");return E??(E=ai()),E.routePcb(y,{settings:I,signal:v.signal})});return L=A.catch(()=>{}),A},j=new Set;let O=0,M=0,N=0;const S=Math.min(4,navigator.hardwareConcurrency||2),F=async({configRecord:y,folderName:A})=>{var R,D;if(m())return;j.add(y.name),a(O,e.length,Array.from(j).join(", "));const U=p.folder(A);if(!U){j.delete(y.name),O++,a(O,e.length,Array.from(j).join(", "));return}try{const T=await uf(y.config,g,o,k,m,v.signal);let K=T;if(r&&T.cases&&Object.keys(T.cases).length>0&&(K=await pf(T,k,m,v.signal)),m())return;const re=y.id!==void 0&&((R=d.existingRoutedByConfigId)==null?void 0:R[y.id])||{},{entries:te,failures:H}=d.autorouteUnrouted?await ff(K.pcbs??{},re,I,P,m):{entries:re,failures:[]};if(m())return;U.file("config.yaml",y.config);const W=U.folder("outputs");if(W){Di(W,y.config,fi(K,te).results??K,o,r);for(const{routedName:ee,message:X}of H)(D=W.folder("pcbs"))==null||D.file(`${ee}.error.txt`,`Autorouting failed: ${X}`)}t&&t.length>0&&Zn(U,t),M++}catch(T){if(m())return;N++,console.error(`Failed to compile config ${y.name}:`,T),U.file("config.yaml",y.config),U.file("error.txt",`Compilation failed: ${T instanceof Error?T.message:String(T)}`)}finally{j.delete(y.name),O++,m()||a(O,e.length,Array.from(j).join(", "))}};try{const y=[...b],A=[],U=async()=>{if(m()||y.length===0)return;const R=y.shift();await F(R),await U()};for(let R=0;R<Math.min(S,y.length);R++)A.push(U());if(await Promise.all(A),m()){k.forEach(R=>R.terminate()),k.clear();return}return a(e.length,e.length,"Creating ZIP..."),await Qn(p,"ergogen-export-all"),{succeededCount:M,failedCount:N}}finally{h(),(x=d.signal)==null||x.removeEventListener("abort",h),k.forEach(y=>y.terminate()),k.clear()}},mf=({isOpen:e,configs:t,injections:o,debug:r=!1,stlPreview:s,onClose:a,autorouting:c=!1,isPreview:d=!1,activeConfigId:p,routedPcbs:l,autoroutingSettings:m,"data-testid":g})=>{const[b,k]=u.useState(new Set),[v,h]=u.useState(!0),[I,E]=u.useState(!1),[L,P]=u.useState(!1),[j,O]=u.useState(0),[M,N]=u.useState(""),S=u.useRef(!1),F=u.useRef(null),z=u.useRef(t);if(z.current=t,u.useEffect(()=>(e&&(k(new Set(z.current.map(D=>D.id))),P(!1),O(0),N(""),S.current=!1),()=>{var D;S.current=!0,(D=F.current)==null||D.abort()}),[e]),!e)return null;const x=D=>{k(D?new Set(t.map(T=>T.id)):new Set)},y=(D,T)=>{const K=new Set(b);T?K.add(D):K.delete(D),k(K)},A=async()=>{if(b.size===0)return;P(!0),O(0),N(""),S.current=!1;const D=new AbortController;F.current=D;const T=t.filter(K=>b.has(K.id));G("bulk_download_started",{selected_configs_count:b.size,only_configs:v});try{const K=c&&!v&&!d?await yi(T.map(({id:te})=>te)):void 0;if(D.signal.aborted)return;K&&p&&b.has(p)&&l&&(K[p]={...K[p],...l});const re=await hf(T,o,r,s,v,(te,H,W)=>{D.signal.aborted||(O(te),N(W))},()=>S.current,{existingRoutedByConfigId:K,autorouteUnrouted:c&&I,settings:m,signal:D.signal});D.signal.aborted||(re&&re.succeededCount===0&&re.failedCount>0?G("bulk_download_failed",{selected_configs_count:b.size,failed_configs_count:re.failedCount,only_configs:v,failure_reason:"all_configs_failed"}):re&&re.failedCount>0?G("bulk_download_partial",{selected_configs_count:b.size,failed_configs_count:re.failedCount,only_configs:v}):G("bulk_download_completed",{selected_configs_count:b.size,only_configs:v}))}catch(K){D.signal.aborted||(console.error("Error during bulk download:",K),G("bulk_download_failed",{selected_configs_count:b.size,only_configs:v,failure_reason:"export_threw",...K instanceof Bs?{error_code:K.code}:{}}))}finally{D.signal.aborted||a()}},U=()=>{var D;L&&!S.current&&G("bulk_download_cancelled",{selected_configs_count:b.size,completed_configs_count:j,only_configs:v}),S.current=!0,(D=F.current)==null||D.abort(),a()},R=b.size>0?j/b.size*100:0;return n.jsx(gf,{"data-testid":g,children:n.jsxs(bf,{"data-testid":g&&`${g}-box`,children:[n.jsx(wf,{children:"Download Configurations"}),L?n.jsxs(n.Fragment,{children:[n.jsxs(Cf,{children:[n.jsx(Sf,{children:n.jsx(Ef,{style:{width:`${R}%`}})}),n.jsxs(Rf,{children:[n.jsx(Pf,{children:M?M.includes(", ")?n.jsxs("div",{children:["Generating:",n.jsx(If,{children:M.split(", ").map(D=>n.jsx("li",{children:D},D))})]}):n.jsxs(Rs,{children:["Generating ",M]}):n.jsx(Rs,{children:"Preparing..."})}),n.jsxs(Lf,{children:[j," / ",b.size]})]})]}),n.jsx(Es,{children:n.jsx(Df,{onClick:U,size:"medium",children:"Cancel"})})]}):n.jsxs(n.Fragment,{children:[n.jsx(xf,{children:t.map(D=>{const T=b.has(D.id);return n.jsx(kf,{children:n.jsxs(Fi,{htmlFor:`bulk-check-${D.id}`,children:[n.jsx(_f,{id:`bulk-check-${D.id}`,checked:T,onChange:K=>y(D.id,K.target.checked)}),n.jsx(jf,{$checked:T}),n.jsx(vf,{children:D.name})]})},D.id)})}),n.jsxs(yf,{children:[n.jsx(ks,{onClick:()=>x(!0),children:"Select All"}),n.jsx(ks,{onClick:()=>x(!1),children:"Deselect All"})]}),n.jsxs(vs,{children:[n.jsx(_s,{children:"Only download configs"}),n.jsxs(js,{$checked:v,htmlFor:"only-configs-switch",children:[n.jsx($s,{type:"checkbox",id:"only-configs-switch",checked:v,onChange:D=>h(D.target.checked)}),n.jsx(Cs,{$checked:v}),n.jsx(Ss,{$checked:v})]})]}),c&&!v&&n.jsxs(vs,{children:[n.jsx(_s,{id:"autoroute-pcbs-label",children:"Autoroute PCBs"}),n.jsxs(js,{$checked:I,htmlFor:"autoroute-pcbs-switch",children:[n.jsx($s,{type:"checkbox",role:"switch",id:"autoroute-pcbs-switch","aria-labelledby":"autoroute-pcbs-label",checked:I,onChange:D=>E(D.target.checked)}),n.jsx(Cs,{$checked:I}),n.jsx(Ss,{$checked:I})]})]}),!v&&n.jsxs($f,{children:[n.jsx("span",{className:"material-symbols-outlined",children:"warning"}),n.jsxs("span",{children:["Warning: Exporting generated outputs for multiple configurations may take a long time depending on the number of selected configurations, their complexity, and CPU speed.",c&&I&&" Autorouting can take several minutes per board."]})]}),n.jsxs(Es,{children:[n.jsx(Ui,{onClick:U,size:"medium",children:"Cancel"}),n.jsxs(xe,{onClick:A,disabled:b.size===0,size:"medium",children:["Download (",b.size,")"]})]})]})]})})},gf=f.div`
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
`,bf=f.div`
  background-color: ${i.colors.backgroundLight};
  border: 1px solid ${i.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,wf=f.h2`
  margin: 0 0 1rem 0;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.text};
`,yf=f.div`
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 1.5rem;
`,ks=f.button`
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
`,xf=f.div`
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
`,kf=f.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,vf=f.span`
  color: ${i.colors.text};
  font-size: 13px;
  user-select: none;
`,Fi=f.label`
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  width: 100%;
  padding: 4px 0;
`,_f=f.input.attrs({type:"checkbox"})`
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;
`,jf=f.div`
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

  ${Fi}:hover & {
    border-color: ${i.colors.accent};
  }
`,vs=f.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  margin-bottom: 1rem;
`,_s=f.span`
  color: ${i.colors.text};
  font-size: ${i.fontSizes.base};
  user-select: none;
`,js=f.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: pointer;
`,$s=f.input`
  opacity: 0;
  width: 0;
  height: 0;
`,Cs=f.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?i.colors.accent:i.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,Ss=f.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?"18px":"2px"};
  width: 16px;
  height: 16px;
  background-color: ${i.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,$f=f.div`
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
`,Es=f.div`
  display: flex;
  gap: 0.75rem;
  justify-content: flex-end;
  margin-top: auto;
`,Cf=f.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 1.5rem;
`,Sf=f.div`
  background-color: ${i.colors.border};
  height: 8px;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 8px;
  width: 100%;
`,Ef=f.div`
  background-color: ${i.colors.accent};
  height: 100%;
  transition: width 0.15s ease-out;
`,Rf=f.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
`,Pf=f.div`
  color: ${i.colors.text};
  max-width: 80%;
`,Rs=f.span`
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,If=f.ul`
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
`,Lf=f.span`
  color: ${i.colors.textDark};
  font-weight: ${i.fontWeights.semiBold};
`,Ui=f(xe)`
  background-color: ${i.colors.backgroundLighter};
  color: ${i.colors.textDark};

  &:hover {
    background-color: ${i.colors.buttonHover};
  }
`,Df=f(Ui)`
  width: 100%;
`;function Af(){return!!(window.location.hostname==="localhost"||window.location.hostname==="[::1]"||window.location.hostname.match(/^127(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}$/))}function zf(e,t,o){e.addEventListener("statechange",()=>{var r,s;e.state==="installed"&&(navigator.serviceWorker.controller?(console.log("[SW] New content is available. Will be used when all existing tabs are closed or you reload."),(r=o==null?void 0:o.onUpdate)==null||r.call(o,t)):(console.log("[SW] Content is cached for offline use."),(s=o==null?void 0:o.onSuccess)==null||s.call(o,t)))})}async function Ti(e,t){var o;try{const r=await navigator.serviceWorker.register(e);let s=null;const a=c=>{c===null||c===s||(s=c,zf(c,r,t))};r.addEventListener("updatefound",()=>a(r.installing)),r.waiting&&navigator.serviceWorker.controller?(o=t==null?void 0:t.onUpdate)==null||o.call(t,r):a(r.installing)}catch(r){console.error("[SW] Error during service worker registration:",r)}}async function Nf(e,t){try{const o=await fetch(e,{headers:{"Service-Worker":"script"}}),r=o.headers.get("content-type");o.status===404||r!==null&&r.indexOf("javascript")===-1?(await(await navigator.serviceWorker.ready).unregister(),window.location.reload()):await Ti(e,t)}catch{console.log("[SW] No internet connection found. App is running in offline mode.")}}function Of(e){if(!("serviceWorker"in navigator)||new URL("/",window.location.href).origin!==window.location.origin)return;const o=()=>{const r="/service-worker.js";Af()?(Nf(r,e),navigator.serviceWorker.ready.then(()=>{console.log("[SW] This web app is being served cache-first by a service worker. See https://cra.link/PWA for more details.")})):Ti(r,e)};document.readyState==="complete"?o():window.addEventListener("load",o,{once:!0})}const Mf=({report:e,onAccept:t,onCancel:o,"data-testid":r})=>n.jsx(Wf,{"data-testid":r,children:n.jsxs(Ff,{"data-testid":r&&`${r}-box`,children:[n.jsx(Uf,{children:"Version Compatibility Warning"}),n.jsx(Tf,{children:"The shared link was created under a different environment. You may experience compatibility issues."}),n.jsxs(Bf,{children:[e.guiWarning&&n.jsxs(Wn,{"data-testid":r&&`${r}-gui-warning`,children:[n.jsxs(Fn,{children:["GUI Version Mismatch",n.jsx(Un,{"data-testid":"gui-mismatch-badge",children:"Mismatch"})]}),n.jsxs(Tn,{children:["The shared link was created with a newer version of the GUI (",n.jsxs("strong",{children:["v",e.guiWarning.shared]}),") than your current version (",n.jsxs("strong",{children:["v",e.guiWarning.current]}),"). Some interface options or features may not function as expected."]})]}),e.ergogenWarning&&n.jsxs(Wn,{"data-testid":r&&`${r}-ergogen-warning`,children:[n.jsxs(Fn,{children:["Ergogen Version Mismatch",n.jsx(Un,{"data-testid":"ergogen-mismatch-badge",children:"Mismatch"})]}),n.jsxs(Tn,{children:["The shared link was created with a newer version of Ergogen (",n.jsx("strong",{children:e.ergogenWarning.shared}),") than your current version (",n.jsx("strong",{children:e.ergogenWarning.current}),"). Some features or syntax might not be supported."]})]}),e.customErgogenWarning&&n.jsxs(Wn,{"data-testid":r&&`${r}-custom-ergogen-warning`,children:[n.jsxs(Fn,{children:["Custom Ergogen Version Used",n.jsx(Un,{"data-testid":"custom-version-badge",children:"Custom"})]}),n.jsxs(Tn,{children:["The shared link was created using a custom version of Ergogen:"," ",n.jsx("strong",{children:e.customErgogenWarning.shared}),".",n.jsx("br",{}),"You can investigate the repository used here:",n.jsx("br",{}),n.jsx(Gf,{href:e.customErgogenWarning.url,target:"_blank",rel:"noopener noreferrer","data-testid":r&&`${r}-custom-repo-link`,children:e.customErgogenWarning.label})]})]})]}),n.jsxs(Vf,{children:[n.jsx(Hf,{onClick:o,size:"medium","data-testid":r&&`${r}-cancel`,"aria-label":"Cancel configuration loading",children:"Cancel"}),n.jsx(Kf,{onClick:t,size:"medium","data-testid":r&&`${r}-accept`,"aria-label":"Accept and load configuration",children:"Accept and Load"})]})]})}),Wf=f.div`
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
`,Ff=f.div`
  background-color: ${i.colors.backgroundLight};
  border: 1px solid ${i.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 550px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,Uf=f.h2`
  margin: 0 0 0.5rem 0;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.error};
`,Tf=f.p`
  margin: 0 0 1.5rem 0;
  font-size: ${i.fontSizes.base};
  color: ${i.colors.textDarker};
  line-height: 1.4;
`,Bf=f.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
`,Wn=f.div`
  background-color: ${i.colors.backgroundLighter};
  border-left: 4px solid ${i.colors.warningDark};
  padding: 1rem;
  border-radius: 4px;
`,Fn=f.div`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.bold};
  color: ${i.colors.warningDark};
  margin-bottom: 0.25rem;
`,Un=f.span`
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
`,Tn=f.div`
  font-size: ${i.fontSizes.bodySmall};
  color: ${i.colors.textDark};
  line-height: 1.5;

  strong {
    color: ${i.colors.text};
  }
`,Gf=f.a`
  display: inline-block;
  margin-top: 0.5rem;
  color: ${i.colors.accent};
  text-decoration: underline;
  word-break: break-all;

  &:hover {
    color: ${i.colors.accentSecondary};
  }
`,Vf=f.div`
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
`,Kf=f(xe)`
  background-color: ${i.colors.accent};
  color: ${i.colors.white};

  &:hover {
    background-color: ${i.colors.accentDark};
  }
`,Hf=f(xe)`
  background-color: ${i.colors.backgroundLighter};
  color: ${i.colors.textDark};

  &:hover {
    background-color: ${i.colors.buttonHover};
  }
`;let Ps=null,Is=!1;const Jf=()=>{Is||(Ps=Ri(),Is=!0);const e=Ps,t=[];let o=null;const r=e!=null&&e.success?e.config:null,[s,a]=u.useState(null);return u.useEffect(()=>{a(r)},[r]),e&&(e.success||(o=e.message,console.error("[App] Failed to load shared configuration from hash",{error:e.error,message:e.message,hashLength:window.location.hash.length})),window.history.replaceState(null,"",window.location.pathname+window.location.search)),n.jsx(Wc,{initialInjectionInput:t,hashError:o,children:n.jsx(Xf,{hasInitialSharedConfig:r!==null,pendingSharedConfig:s})})};function qf(){const[e,t]=u.useState(null),o=u.useRef(!1),r=new URLSearchParams(window.location.search).has("force_update");if(u.useEffect(()=>{Of({onUpdate:s=>{t(s)}})},[]),r)return()=>{console.log("[SW] Force-update triggered via ?force_update URL parameter."),window.location.reload()};if(e)return()=>{if(o.current)return;o.current=!0;let s;if("serviceWorker"in navigator){let c=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{c||(c=!0,s&&clearTimeout(s),window.location.reload())})}const a=e.waiting;a?(a.postMessage({type:"SKIP_WAITING"}),s=setTimeout(()=>{window.location.reload()},1e3)):window.location.reload()}}function Yf(){const[e,t]=u.useState(null),[o,r]=u.useState(!1),s=u.useRef(!1),[a,c]=u.useState(!1),d=new URLSearchParams(window.location.search).has("force_install");return u.useEffect(()=>{(()=>{const k=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(display-mode: standalone)").matches,v=window.navigator.standalone===!0;c(k||v)})();const g=k=>{k.preventDefault(),t(k),console.log("[PWA] beforeinstallprompt event fired and captured.")},b=()=>{console.log("[PWA] appinstalled event fired."),c(!0),s.current=!1,r(!1)};return window.addEventListener("beforeinstallprompt",g),window.addEventListener("appinstalled",b),()=>{window.removeEventListener("beforeinstallprompt",g),window.removeEventListener("appinstalled",b)}},[]),{onInstall:()=>{if(!s.current)if(G("pwa_install_click"),s.current=!0,r(!0),e){const m=e;Promise.resolve().then(()=>m.prompt()).then(()=>m.userChoice).then(g=>{g.outcome==="accepted"?(console.log("[PWA] User accepted the install prompt"),G("pwa_install_accepted"),c(!0)):(console.log("[PWA] User dismissed the install prompt"),G("pwa_install_dismissed"))}).catch(()=>{}).finally(()=>{s.current=!1,r(!1),t(null)})}else console.log("[PWA] Install prompt triggered (deferredPrompt is not available on this device/browser)"),alert('PWA installation is not supported by this browser or is restricted on this device. If you are on iOS/iPadOS, please open this site in Safari and select "Add to Home Screen" from the Share menu.'),s.current=!1,r(!1)},isAvailable:!!e||d,isInstalled:a,isInstalling:o}}const Xf=({hasInitialSharedConfig:e,pendingSharedConfig:t})=>{var M;const o=Ne(),r=o==null?void 0:o.configInput,s=Ms(),a=qf(),c=Yf(),d=u.useRef(0);d.current=((M=o==null?void 0:o.configs)==null?void 0:M.length)||0,u.useEffect(()=>{G("page_view",{page_path:s.pathname,stored_configs_count:d.current})},[s.pathname]);const p=u.useRef(!1),[l,m]=u.useState(e),{currentConflict:g,processInjectionsWithConflictResolution:b,handleConflictResolution:k,handleConflictCancel:v}=ln({setInjectionInput:N=>o==null?void 0:o.setInjectionInput(N),setConfigInput:N=>o==null?void 0:o.loadPreview(N),generateNow:async(N,S,F)=>{o&&await o.generateNow(N,S,F)},getCurrentInjections:()=>(o==null?void 0:o.injectionInput)||[],onComplete:async(N,S)=>{localStorage.setItem("ergogen:injection",JSON.stringify(S))},setError:N=>o==null?void 0:o.setError(N)}),[h,I]=u.useState(null),E=(N,S)=>{const F=an.version,z=io("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935");let x=!0,y,A,U;if(N){const R=lt(F),D=lt(N);R&&D&&!Bn(R,D)&&(x=!1,y={current:F,shared:N})}if(S){if(ma(S)&&S!==z){x=!1;const T=so(S);U={shared:S,url:T.url,label:T.label}}const R=vr(z)||At(),D=vr(S);if(D){const T=lt(R),K=lt(D);T&&K&&!Bn(T,K)&&(x=!1,A={current:R,shared:D})}}return{isCompatible:x,guiWarning:y,ergogenWarning:A,customErgogenWarning:U}},L=u.useCallback((N,S)=>{o&&(S!==void 0&&S.length>0?b(S,N).catch(F=>{console.error("[App] Error processing injections:",F),o.setError(`Failed to process injections: ${F instanceof Error?F.message:"Unknown error"}`)}):(o.loadPreview(N),o.generateNow(N,o.injectionInput,{pointsonly:!1})))},[o,b]),P=()=>{var N;h&&(G("shared_config_accepted",{has_injections:!!(h.injections&&h.injections.length>0),injections_count:((N=h.injections)==null?void 0:N.length)||0}),L(h.config,h.injections),I(null))},j=()=>{var N;h&&G("shared_config_declined",{has_injections:!!(h.injections&&h.injections.length>0),injections_count:((N=h.injections)==null?void 0:N.length)||0}),I(null)};u.useEffect(()=>{if(!o||!t||p.current)return;p.current=!0,m(!1);const N=E(t.guiVersion,t.ergogenVersion);N.isCompatible?L(t.config,t.injections):I({config:t.config,injections:t.injections,report:N})},[o,t,L]),u.useEffect(()=>{if(!o)return;const N=()=>{const S=Ri();if(S)if(S.success){const F=S.config,z=E(F.guiVersion,F.ergogenVersion);z.isCompatible?L(F.config,F.injections):I({config:F.config,injections:F.injections,report:z}),window.history.replaceState(null,"",window.location.pathname+window.location.search)}else console.error("[App] Failed to load shared configuration from hash (hashchange)",{error:S.error,message:S.message,hashLength:window.location.hash.length}),o.setError(S.message),window.history.replaceState(null,"",window.location.pathname+window.location.search)};return window.addEventListener("hashchange",N),()=>{window.removeEventListener("hashchange",N)}},[o,L]);const O=l||h!==null||g!==null;return n.jsxs(n.Fragment,{children:[h&&n.jsx(Mf,{report:h.report,onAccept:P,onCancel:j,"data-testid":"share-compatibility-dialog"}),g&&n.jsx(rn,{injectionName:g.name,injectionType:g.type,onResolve:k,onCancel:v,"data-testid":"conflict-dialog"}),(o==null?void 0:o.isBulkDownloadOpen)&&n.jsx(mf,{isOpen:o.isBulkDownloadOpen,configs:o.configs,injections:o.injectionInput,debug:o.debug,stlPreview:o.stlPreview,autorouting:o.autorouting,isPreview:o.isPreview,activeConfigId:o.activeConfigId??void 0,routedPcbs:o.routedPcbs,autoroutingSettings:o.autoroutingSettings,onClose:()=>o.setIsBulkDownloadOpen(!1),"data-testid":"bulk-download-dialog"}),n.jsx(gp,{onUpdate:a}),n.jsx(jp,{visible:(o==null?void 0:o.isGenerating)??!1,"data-testid":"loading-bar"}),n.jsx(Sp,{}),n.jsx(zp,{isOpen:(o==null?void 0:o.showSideNav)??!1,onClose:()=>o==null?void 0:o.setShowSideNav(!1),"data-testid":"side-navigation"}),n.jsx(Zf,{children:n.jsxs(sa,{children:[n.jsx(xn,{path:"/",element:r?n.jsx(nu,{pwaState:c}):O?null:n.jsx(kr,{to:{pathname:"/new",search:s.search},replace:!0})}),n.jsx(xn,{path:"/new",element:n.jsx(qu,{})}),n.jsx(xn,{path:"*",element:n.jsx(kr,{to:"/",replace:!0})})]})}),(o==null?void 0:o.currentConflict)&&n.jsx(rn,{injectionName:o.currentConflict.name,injectionType:o.currentConflict.type,onResolve:o.handleConflictResolution,onCancel:o.handleConflictCancel,"data-testid":"conflict-resolution-dialog"})]})},Zf=f.div`
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  overflow: auto;
`;let Ls=!1;const Qf=e=>{Ls||(e.editor.defineTheme("ergogen-theme",{base:"vs-dark",inherit:!0,rules:[],colors:{"editor.background":i.colors.backgroundLight}}),Ls=!0)};Js();const eh=f.div`
  display: flex;
  flex-direction: column;
  color: ${i.colors.text};
  height: 100%;
  width: 100%;
  font-family: ${i.fonts.body};
`,th=ia`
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
`;Fs.config({paths:{vs:"/monaco/vs"}});Fs.init().then(e=>{Qf(e);const t=document.getElementById("root");aa.createRoot(t).render(n.jsx(Os.StrictMode,{children:n.jsx(ca,{basename:("/".startsWith("."),"/"),children:n.jsxs(eh,{children:[n.jsx(th,{}),n.jsx(Jf,{})]})})}))});export{en as a,i as t};
