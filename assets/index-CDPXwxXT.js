const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/PcbPreview-BI1R2Mfv.js","assets/vendor-DNe9Y6n2.js","assets/StlPreview-BzITwcxS.js","assets/three-Dk8hj5rH.js","assets/js-yaml-DW8Bub87.js","assets/jszip-CyTxqeGV.js"])))=>i.map(i=>d[i]);
var Xr=Object.defineProperty;var Zr=(e,n,r)=>n in e?Xr(e,n,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[n]=r;var it=(e,n,r)=>Zr(e,typeof n!="symbol"?n+"":n,r);import{f as Je,r as f,h as uo,i as or,j as t,k as rr,y as u,O as vt,p as ir,l as Qr,m as ei,n as sr,o as ar,q as ti,t as ni,v as gn,w as lr,L as cr,x as oi,z as Dt,N as po,A as ri,B as dr,e as ii,C as si}from"./vendor-DNe9Y6n2.js";import{j as ge}from"./js-yaml-DW8Bub87.js";import{J as mn}from"./jszip-CyTxqeGV.js";import{_ as ur}from"./three-Dk8hj5rH.js";(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const l of a.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&o(l)}).observe(document,{childList:!0,subtree:!0});function r(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(s){if(s.ep)return;s.ep=!0;const a=r(s);fetch(s.href,a)}})();const bn=()=>{if(typeof window>"u"||!("Worker"in window))return null;try{return new Worker(new URL("/assets/ergogen.worker-tfHrPorI.js",import.meta.url),{type:"module"})}catch(e){return console.error("Failed to create worker:",e),null}},pr=()=>{if(typeof window>"u"||!("Worker"in window))return null;try{return new Worker(new URL("/assets/jscad.worker-C8nLBdOi.js",import.meta.url),{type:"module"})}catch(e){return console.error("Failed to create JSCAD worker:",e),null}},ai="0.19.14",jt={version:ai},Xe={GENERATION_WORKER_FAILED:{kind:"app",message:"The generation worker failed to load or threw an uncaught error.",fix:"Reload the page. If the error comes back, report it with this console output."},STL_WORKER_FAILED:{kind:"app",message:"The STL conversion worker failed to load or threw an uncaught error.",fix:"Reload the page. If the error comes back, turn off STL Preview in the settings and report the error with this console output."},STL_PREVIEW_FAILED:{kind:"app",message:"The 3D preview of a case failed to render.",fix:"Check that the browser has WebGL turned on. If the error comes back, turn off STL Preview in the settings and report the error with this console output."},CONFIG_INVALID:{kind:"config",message:"Ergogen could not generate the configuration.",fix:"Correct the configuration as the error under the editor says, then generate again."},INJECTION_INVALID:{kind:"config",message:"A custom footprint, template, or outline could not be loaded.",fix:"Correct or delete the custom footprint, template, or outline that the error names, then generate again."},UNCLASSIFIED:{kind:"app",message:"The app caught an error that has no diagnostic code.",fix:"Report the error with this console output, so that a maintainer can give it a code."}};class fr extends Error{constructor(r,o){super(Xe[r].message,o);it(this,"code");this.name="DiagnosticError",this.code=r}}const li="https://github.com/ceoloide/ergogen-gui/blob/main/docs/diagnostics.md",ci=".agents/skills/ergogen-gui-diagnostics/SKILL.md",di=e=>e.toLowerCase(),ui=(e,n,r)=>{const o=Xe[e],s=di(e);return[`${e}: ${o.message}`,...r===o.message?[]:[`Error: ${r}`],`Location: ${n}`,`Fix: ${o.fix}`,`Docs: ${li}#${s}`,`Agents: ${ci}#${s}`].join(`
`)},wn=e=>{const n=`v${Je.version}`,r=Je.version,o=Je.repository,s=o.startsWith("github:")?o.replace("github:","https://github.com/"):o.replace(/^git\+/,"").replace(/\.git$/,"");if(!e)return{label:n,url:s,displayText:r,isCustom:!1,isHash:!1,isTag:!1};if(e.includes("@")){const y=e.split("@"),v=y[1]||e;return{label:e,url:e.startsWith("ergogen@")?`${s}/releases/tag/v${v}`:`https://www.npmjs.com/package/${y[0]}`,displayText:v,isCustom:!0,isHash:!1,isTag:!0}}const a=e.startsWith("github:")?e.slice(7):e,[l,c]=a.split("#"),g=l==="ergogen/ergogen",d=`https://github.com/${l}`;if(g){if(!c)return{label:"latest",url:d,displayText:r,isCustom:!1,isHash:!1,isTag:!1};const y=c.length===40&&/^[0-9a-fA-F]{40}$/.test(c),v=y?n:c,p=y?`${d}/commit/${c}`:`${d}/tree/${c}`;return{label:c,url:p,displayText:v,isCustom:!0,isHash:y,isTag:!y}}if(!c)return{label:a,url:d,displayText:r,isCustom:!0,isHash:!1,isTag:!1};const h=c.length===40&&/^[0-9a-fA-F]{40}$/.test(c),m=h?n:c,b=h?`${d}/commit/${c}`:`${d}/tree/${c}`;return{label:a,url:b,displayText:m,isCustom:!0,isHash:h,isTag:!h}},xn=e=>{if(e.includes("@")){const s=e.split("@"),a=s[1]||e,l=s[0];return`github:${l==="ergogen"?"ergogen/ergogen":l}#v${a}`}const n=e.startsWith("github:")?e.slice(7):e,[r,o]=n.split("#");return o?`github:${r}#${o}`:`github:${r}#v${Je.version}`},We=e=>{const r=e.replace(/^v/,"").match(/^(\d+)\.(\d+)\.(\d+)/);return r?[Number(r[1]),Number(r[2]),Number(r[3])]:null},tn=(e,n)=>{for(let r=0;r<3;r++){if(e[r]>n[r])return!0;if(e[r]<n[r])return!1}return!0},fo=e=>{const n=e.match(/(?:^|#|@|v)(\d+\.\d+\.\d+)/);return n?n[1]:null},pi=e=>{const n=e.startsWith("github:")?e.slice(7):e,[r]=n.split("#");return!e.startsWith("github:")&&!e.includes("/")?!1:r!=="ergogen/ergogen"},hr=()=>{if(typeof window>"u")return!1;const e=window.navigator;return typeof window.matchMedia=="function"&&window.matchMedia("(display-mode: standalone)").matches||e.standalone===!0},gr=e=>{if(typeof window>"u")return!0;if(window.__FORCE_ANALYTICS__===!0||e.startsWith("G-TEST"))return!1;const n=window.location.hostname;return!!(n==="localhost"||n==="127.0.0.1"||n==="[::1]"||n.endsWith(".localhost"))},fi=()=>{if(typeof document>"u"||!document.cookie)return;const e=document.cookie.split(";");for(const n of e){const r=n.indexOf("="),o=(r>-1?n.substring(0,r):n).trim();if(o.startsWith("_ga")){document.cookie=`${o}=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`;const a=window.location.hostname.split(".");for(;a.length>0;){const l=a.join(".");document.cookie=`${o}=; Path=/; Domain=.${l}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,document.cookie=`${o}=; Path=/; Domain=${l}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,a.shift()}}}},hi=()=>{if(!(typeof indexedDB>"u"))try{indexedDB.deleteDatabase("workbox-background-sync")}catch{}},mr=()=>typeof window>"u"||!window.location?void 0:`${window.location.origin&&window.location.origin!=="null"?window.location.origin:`${window.location.protocol||"https:"}//${window.location.hostname||"localhost"}`}${window.location.pathname||"/"}`,gt=()=>{if(typeof document>"u"||!document.referrer)return{};let e;try{e=new URL(document.referrer)}catch{return{}}return{page_referrer:e.origin===window.location.origin?`${e.origin}${e.pathname}`:document.referrer}},br="ergogen:consent:sendUsageMetrics",gi="ergogen:config:sendUsageMetrics",mi="ergogen:settings";let bt;const ho=e=>{const n=localStorage.getItem(e);if(n!==null)try{const r=JSON.parse(n);return typeof r=="boolean"?r:void 0}catch{return}},bi=()=>{const e=localStorage.getItem(mi);if(e!==null)try{const n=JSON.parse(e);return n&&typeof n=="object"&&typeof n.sendUsageMetrics=="boolean"?n.sendUsageMetrics:void 0}catch{return}},$t=()=>{if(typeof window>"u")return!1;if(bt!==void 0)return bt;try{const e=ho(br);if(e!==void 0)return e;if(ho(gi)===!1||bi()===!1)return!1}catch{return!1}return!hr()},wi=e=>{try{localStorage.setItem(br,JSON.stringify(e)),bt=void 0}catch{bt=e}};let He=!1;const wr=()=>{var s;if(typeof window>"u")return;const e=$t(),n="G-46F2L343EK",r=gr(n),o=document.getElementById("gtag-script");if(o||(He=!1),e&&n&&!r){delete window["ga-disable-"+n];const a=window,l={send_page_view:!1,allow_google_signals:!1,allow_ad_personalization_signals:!1},c=()=>{var g;return(g=a.gtag)==null?void 0:g.call(a,"set",{page_location:mr(),...gt()})};if(o)He&&(c(),(s=a.gtag)==null||s.call(a,"config",n,{...l,...gt()}),He=!1);else{const g=document.createElement("script");g.async=!0,g.src=`https://www.googletagmanager.com/gtag/js?id=${n}`,g.id="gtag-script",document.head.appendChild(g);const d=a.dataLayer||[];a.dataLayer=d,a.gtag=function(){d.push(arguments)},a.gtag("js",new Date),c(),a.gtag("config",n,{...l,...gt()}),He=!1}$i()}else window["ga-disable-"+n]=!0,o&&(He=!0),fi(),hi(),Ci()},xi=new Set(["yaml","yml","json","zip","ekb"]),yi=e=>{const n=e.lastIndexOf("."),r=n>=0?e.slice(n+1).toLowerCase():"";return xi.has(r)?r:"other"},ki=new Set(["footprint","outline","template"]),xr=e=>ki.has(e)?e:"other",_i=100,vi=/^at\s|^[^\s@]*@\S+:\d+:\d+$/,ji=e=>{if(!e.stack)return;const n=String(e),o=(e.stack.startsWith(n)?e.stack.slice(n.length):e.stack).split(`
`).map(s=>s.trim()).filter(s=>vi.test(s));return o.length>0?o.join(" ").slice(0,_i):void 0},F=(e,n)=>{if($t()&&!gr("G-46F2L343EK")&&window.gtag){const o={page_location:mr(),...gt()};window.gtag("set",o),window.gtag("event",e,{...o,gui_version:jt.version,ergogen_version:xn("github:ceoloide/ergogen#v4.3.0"),is_pwa:hr(),...n})}},wt=(e,n,r,o="UNCLASSIFIED")=>{const s=e instanceof Error?e.message:e,a=e instanceof fr?e.code:o;console.error(ui(a,r,s)),F("exception",{description:`[${r}] ${a}`,fatal:n,error_stack:e instanceof Error?ji(e):void 0,error_code:a,error_kind:Xe[a].kind,error_location:r})};let xt=!1;const yr=e=>{wt(e.error||e.message,!1,"unhandled_error")},kr=e=>{wt(e.reason||"Unhandled Promise Rejection",!1,"unhandled_rejection")},$i=()=>{typeof window>"u"||xt||(window.addEventListener("error",yr),window.addEventListener("unhandledrejection",kr),xt=!0)},Ci=()=>{typeof window>"u"||xt&&(window.removeEventListener("error",yr),window.removeEventListener("unhandledrejection",kr),xt=!1)};function Si(e){function n(d,h){return d>>>h|d<<32-h}const r=[],o=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],s=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],a=unescape(encodeURIComponent(e));for(let d=0;d<a.length;d++){const h=a.charCodeAt(d);r[d>>2]|=h<<24-d%4*8}const l=a.length;r[l>>2]|=128<<24-l%4*8;const c=(l+8>>6)+1;r[c*16-1]=l*8;for(let d=0;d<c;d++){const h=[];for(let L=0;L<16;L++)h[L]=r[d*16+L]||0;for(let L=16;L<64;L++){const A=n(h[L-15],7)^n(h[L-15],18)^h[L-15]>>>3,D=n(h[L-2],17)^n(h[L-2],19)^h[L-2]>>>10;h[L]=h[L-16]+A+h[L-7]+D|0}let m=o[0],b=o[1],y=o[2],v=o[3],p=o[4],j=o[5],$=o[6],C=o[7];for(let L=0;L<64;L++){const A=n(p,6)^n(p,11)^n(p,25),D=p&j^~p&$,P=C+A+D+s[L]+h[L]|0,I=n(m,2)^n(m,13)^n(m,22),z=m&b^m&y^b&y,U=I+z|0;C=$,$=j,j=p,p=v+P|0,v=y,y=b,b=m,m=P+U|0}o[0]=o[0]+m|0,o[1]=o[1]+b|0,o[2]=o[2]+y|0,o[3]=o[3]+v|0,o[4]=o[4]+p|0,o[5]=o[5]+j|0,o[6]=o[6]+$|0,o[7]=o[7]+C|0}let g="";for(let d=0;d<8;d++){const h=o[d];g+=(h>>>24&255).toString(16).padStart(2,"0"),g+=(h>>>16&255).toString(16).padStart(2,"0"),g+=(h>>>8&255).toString(16).padStart(2,"0"),g+=(h&255).toString(16).padStart(2,"0")}return g}function nn(e,n){if(!e||typeof e!="object")return!1;const r=e;for(const o of n)if(r[o]===!0)return!0;for(const o of Object.keys(r))if(nn(r[o],n))return!0;return!1}const Nt=e=>Math.round((e+Number.EPSILON)*100)/100,go=e=>{if(!e||typeof e!="object")return;const n=e.meta;if(!n||typeof n!="object")return;const r=n.zone;if(r){if(typeof r=="object"&&r!==null)return r.name;if(typeof r=="string")return r}};function Ei(e,n,r,o){const s=ge.load(e)||{},a=ge.load(n)||{},l=s.outlines||{},c=Object.keys(l),g=c.filter(B=>!B.startsWith("_")).length,d=c.length,h=Object.keys(s.pcbs||{}).length,m=Object.keys(s.cases||{}).length,b=nn(s.pcbs,["reversible","reverse"]),y=nn(s.points,["mirror"]),v=s.meta||{},p=v.name??"no_name",j=v.author??"no_author",$=s.points||{},C=Object.keys($.zones||{}).length,L=$.zones||{},D=Object.keys(L).filter(B=>{const T=L[B];return T&&typeof T=="object"&&("columns"in T||"rows"in T)}),P=D.length,I=P>0;let z="",U="",w="",E=0;const _=Object.keys(a);if(I){const B=[...D].sort(),T=[],W=[],H=[];for(const te of B){const K=L[te],k=Object.keys((K==null?void 0:K.columns)||{}),G=Object.keys((K==null?void 0:K.rows)||{}),X=(K==null?void 0:K.mirror)===!0||typeof(K==null?void 0:K.mirror)=="object"&&(K==null?void 0:K.mirror)!==null,re=$.mirror===!0||typeof $.mirror=="object"&&$.mirror!==null,q=X||re;let ie=_.filter(Fe=>{const me=a[Fe];if(go(me)!==te)return!1;if(me&&typeof me=="object"){const be=me.meta;if(be&&typeof be=="object"&&be.mirrored===!0)return!1}return!Fe.startsWith("mirror_")}).length;q&&(ie*=2),T.push(k.length),W.push(G.length),H.push(ie),E+=ie}z=T.join(","),U=W.join(","),w=H.join(",")}const O=_.map(B=>{const T=a[B],W=go(T),te=(W?D.includes(W):!1)?"K":"A",K=Nt((T==null?void 0:T.x)??0),k=Nt((T==null?void 0:T.y)??0),G=Nt((T==null?void 0:T.r)??0);return{name:B,type:te,x:K,y:k,r:G}});O.sort((B,T)=>B.x!==T.x?B.x-T.x:B.y!==T.y?B.y-T.y:B.r!==T.r?B.r-T.r:B.name.localeCompare(T.name));const M=O.map(B=>`${B.type}${B.x.toString()};${B.y.toString()};${B.r.toString()}`).join("|"),N=`${p}|${j}|${M}`,ee=Si(N).substring(0,12),Z=!y&&b?E*2:E;return{total_generation_time_ms:r,count_outlines:g,count_raw_outlines:d,count_pcbs:h,count_cases:m,is_reversible:b,is_mirrored:y,count_zones:C,matrix_zones:P,has_matrix:I,matrix_col_counts:z,matrix_row_counts:U,matrix_key_counts:w,matrix_keys:E,keyboard_keys:Z,config_id:ee,previous_config_id:o}}const Oe=e=>Array.isArray(e)&&e.length===3&&typeof e[0]=="string"&&typeof e[1]=="string"&&typeof e[2]=="string",_r=(e,n,r)=>!r||r.length===0?{hasConflict:!1}:r.some(s=>Oe(s)&&s[0]===e&&s[1]===n)?{hasConflict:!0,conflictingName:n}:{hasConflict:!1},Ii=(e,n)=>{if(!n||n.length===0)return[];const r=[];for(const o of e){if(!Oe(o))continue;const[s,a]=o,l=_r(s,a,n);l.hasConflict&&r.push({injection:o,conflict:l})}return r},vr=(e,n,r)=>{if(!r||r.length===0)return n;const o=new Set(r.filter(l=>Oe(l)&&l[0]===e).map(l=>l[1]));let s=1,a=`${n}_${s}`;for(;o.has(a);)s++,a=`${n}_${s}`;return a},Ut=(e,n,r)=>{const o=n?[...n]:[];for(const s of e){if(!Oe(s)){console.warn("[mergeInjectionArraysWithResolution] Skipping invalid injection format:",s);continue}const[a,l,c]=s;if(!_r(a,l,o).hasConflict)o.push([a,l,c]);else{if(r==="skip")continue;if(r==="overwrite"){const d=o.findIndex(h=>Oe(h)&&h[0]===a&&h[1]===l);d!==-1&&(o[d]=[a,l,c])}else if(r==="keep-both"){const d=vr(a,l,o);o.push([a,d,c])}}}return o},Ct=e=>{const[n,r]=f.useState([]),o=n.length>0?n[0]:null,[s,a]=f.useState(null),[l,c]=f.useState(null),[g,d]=f.useState(null),h=f.useCallback(async(v,p,j=null,$)=>{var I,z,U;const C=$||e.getCurrentInjections();if(v.length===0){e.setInjectionInput(C),e.setConfigInput(p),await e.generateNow(p,C,{pointsonly:!1}),await((I=e.onComplete)==null?void 0:I.call(e,p,C));return}const L=v.filter(w=>Oe(w)?!0:(console.warn("[useInjectionConflictResolution] Skipping invalid injection format:",w),!1));if(L.length===0){e.setInjectionInput(C),e.setConfigInput(p),await e.generateNow(p,C,{pointsonly:!1}),await((z=e.onComplete)==null?void 0:z.call(e,p,C));return}const A=Ii(L,C);if(A.length>0&&!j){const w=A.map(E=>({injection:E.injection,conflict:E.conflict}));F("conflict_encountered",{conflict_count:A.length}),r(w),a(L),c(p),d(C);return}const P=Ut(L,C,j||"skip");e.setInjectionInput(P),e.setConfigInput(p),await e.generateNow(p,P,{pointsonly:!1}),await((U=e.onComplete)==null?void 0:U.call(e,p,P))},[e]),m=f.useCallback(async(v,p)=>{var j,$;if(!(!s||!l||n.length===0))if(p){F("conflict_resolved",{strategy:v,apply_to_all:!0,remaining_count:n.length});const C=Ut(s,g||e.getCurrentInjections(),v);e.setInjectionInput(C),e.setConfigInput(l),await e.generateNow(l,C,{pointsonly:!1}),await((j=e.onComplete)==null?void 0:j.call(e,l,C)),r([]),a(null),c(null),d(null)}else{F("conflict_resolved",{strategy:v,apply_to_all:!1,remaining_count:n.length});const C=n[0],[L,A]=C.injection,D=C.injection,P=n.slice(1);r(P);let I=[...g||e.getCurrentInjections()],z=[...s||[]];if(v==="overwrite")I=I.filter(U=>!(U[0]===L&&U[1]===A));else if(v==="skip")z=z.filter(U=>!(U[0]===L&&U[1]===A&&U[2]===D[2]));else if(v==="keep-both"){const U=vr(L,A,I),w=[L,U,D[2]];I=[...I,w],z=z.filter(E=>!(E[0]===L&&E[1]===A&&E[2]===D[2]))}if(d(I),a(z),P.length===0){const U=Ut(z,I,"skip");e.setInjectionInput(U),e.setConfigInput(l),await e.generateNow(l,U,{pointsonly:!1}),await(($=e.onComplete)==null?void 0:$.call(e,l,U)),a(null),c(null),d(null)}}},[s,l,g,n,e]),b=f.useCallback(()=>{var v;F("conflict_cancelled",{remaining_count:n.length}),r([]),a(null),c(null),d(null),(v=e.setError)==null||v.call(e,"Loading cancelled by user")},[e,n.length]);return{currentConflict:f.useMemo(()=>o?{name:o.injection[1],type:o.injection[0]}:null,[o]),processInjectionsWithConflictResolution:h,handleConflictResolution:m,handleConflictCancel:b}},Pi={templates:"4.3.0",outlines:"4.3.0"},et=()=>Je.version,mo=e=>{const n=e.split("-")[0].replace(/^v/,"").split(".");for(;n.length<3;)n.push("0");return n.length>3||!n.every(r=>/^\d+$/.test(r))?null:[Number(n[0]),Number(n[1]),Number(n[2])]},Li=(e,n)=>{const r=mo(e),o=mo(n);if(!r||!o)return!1;const[s,a,l]=r,[c,g,d]=o;return s===c&&(a>g||a===g&&l>=d)},zi=(e,n)=>{const r=We(n),o=We(Pi[e]);return r!==null&&o!==null?tn(r,o):!1},Ri=()=>({templates:"",outlines:""}),ue=e=>{if(typeof window<"u"&&window.location)try{const o=new URLSearchParams(window.location.search).get(`ff_${e}`);if(o==="true")return!0;if(o==="false")return!1}catch(r){console.warn("[FeatureFlags] Failed to check URL query parameters:",r)}const n=Ri()[e];return n==="true"?!0:n==="false"?!1:zi(e,et())},Ai=50*1024*1024,Di=10*1024*1024,Wt=(e,n)=>{const r=`${n}/`;let o=e;return o.startsWith(r)&&(o=o.substring(r.length)),o=o.replace(/\.js$/,""),o},Ni=e=>{let n=e.file("config.yaml")||e.file("config.yml");if(!n){const r=e.file(/^config\.(yaml|yml)$/i);r&&r.length>0&&(n=r[0])}if(!n)throw new Error("The archive is missing a config.yaml file in the root directory.");return n},on=(e,n)=>{if(n&&e>Ai)throw new Error(`File exceeds the maximum size limit of 50MB for archives (current size: ${(e/(1024*1024)).toFixed(1)}MB).`);if(!n&&e>Di)throw new Error(`File exceeds the maximum size limit of 10MB for text files (current size: ${(e/(1024*1024)).toFixed(1)}MB).`)},jr=(e,n,r)=>{const o=[];return e.forEach(s=>o.push(["footprint",s.name,s.content])),n.forEach(s=>o.push(["outline",s.name,s.content])),r.forEach(s=>o.push(["template",s.name,s.content])),o},Ui=async e=>{let n;try{n=await mn.loadAsync(e)}catch{throw new Error("The file appears to be corrupted. Please verify the file and try again.")}const o=await Ni(n).async("string"),s=[],a=[];return n.forEach((l,c)=>{if(!(c.dir||!l.endsWith(".js"))){if(l.startsWith("footprints/")){const g=c.async("string").then(d=>{const h=Wt(l,"footprints");s.push({type:"footprint",name:h,content:d})});a.push(g)}else if(l.startsWith("outlines/")&&ue("outlines")){const g=c.async("string").then(d=>{const h=Wt(l,"outlines");s.push({type:"outline",name:h,content:d})});a.push(g)}else if(l.startsWith("templates/")&&ue("templates")){const g=c.async("string").then(d=>{const h=Wt(l,"templates");s.push({type:"template",name:h,content:d})});a.push(g)}}}),await Promise.all(a),{config:o,injections:s}},Wi=40,Oi=3;class se extends Error{constructor(n){super(n),this.name="RateLimitError"}}const Fi=/^[A-Z][a-z]{2}, \d{2} [A-Z][a-z]{2} \d{4} \d{2}:\d{2}:\d{2} GMT$/,Mi=e=>{const n=(e==null?void 0:e.trim())??"";let r;if(/^\d+$/.test(n))r=Number(n);else if(Fi.test(n))r=Math.ceil((Date.parse(n)-Date.now())/1e3);else return null;return r>0?r:null},Bi=e=>{const[n,r]=e<60?[e,"second"]:e<3600?[Math.ceil(e/60),"minute"]:[Math.ceil(e/3600),"hour"];return`${n} ${r}${n===1?"":"s"}`},Ze=(e,n)=>{const r=Mi(n.headers.get("Retry-After")),o=r===null?"":` ${Bi(r)}`;return`Too many requests to ${e}. Please wait${o} and try again.`};class Qe extends Error{constructor(n){super(n),this.name="NotFoundError"}}class Ti{constructor(){it(this,"providers",[])}register(n){this.providers.push(n)}resolve(n){const r=n.trim();for(const o of this.providers)if(o.canHandle(r))return o;return/^[a-zA-Z0-9-]+\/[a-zA-Z0-9_.-]+$/.test(r)&&this.providers[0]||null}}const tt=new Ti,Gi=e=>{const n=[],r=e.split(`
`);let o={};for(const s of r){const a=s.trim();if(a.startsWith("[submodule"))o.path&&o.url&&n.push({path:o.path,url:o.url}),o={};else{const l=a.indexOf("=");if(l!==-1){const c=a.substring(0,l).trim(),g=a.substring(l+1).trim();c==="path"?o.path=g:c==="url"&&(o.url=g)}}}return o.path&&o.url&&n.push({path:o.path,url:o.url}),n},bo=e=>/^[A-Za-z0-9_.-]+$/.test(e)&&e!=="."&&e!=="..",Vi=(e,n)=>{if(!n.startsWith("./")&&!n.startsWith("../")){const c=tt.resolve(n);if(!(c instanceof St))return null;const{owner:g,repo:d,host:h}=c.parseUrl(n);return{provider:c,owner:g,repo:d,host:h}}const r=[e.owner,e.repo];let o=n.endsWith("/")?n.slice(0,-1):n;for(;o.startsWith("./")||o.startsWith("../");)if(o.startsWith("./"))o=o.slice(2);else{if(r.pop()===void 0)return null;o=o.slice(3)}if(r.push(...o.split("/")),r.length!==2)return null;const[s,a]=r,l=a.replace(/\.git$/,"");return!bo(s)||!bo(l)?null:{...e,owner:s,repo:l}};class St{async fetchConfig(n){console.log(`[GitHub] Starting fetch from URL: ${n}`);const r=this.parseUrl(n),{owner:o,repo:s,branch:a,filePath:l,isRepoRoot:c}=r,g=r.host,d=[],h=[],m=[],b=new Map,y=async(p,j,$,C,L)=>{try{const A=await this.fetchFileContent(o,s,".gitmodules",j,g),D=Gi(A);for(const P of D)if(P.path.includes($)||P.path.includes(C)&&ue("outlines")||P.path.includes(L)&&ue("templates")){const I=P.path.includes(C),z=P.path.includes(L),U=I?C:z?L:$,w=I?h:z?m:d,E=P.path.substring(P.path.indexOf(U)+U.length+1),_=Vi({provider:this,owner:o,repo:s,host:g},P.url);if(!_){console.warn(`Skipped submodule ${P.path}: cannot resolve its URL ${P.url}`);continue}const O=B=>_.provider.fetchFootprintsFromDirectory(_.owner,_.repo,"",B,[".js"],_.host),M=b.get(P.path);let N=[],V="the listing of its folder gives no pinned commit";if(M)try{N=await O(M),V=`no file loaded at its pinned commit ${M}`}catch(B){if(B instanceof se)throw B;V=B instanceof Qe?`${P.url} has no commit ${M}`:`the read at its pinned commit ${M} failed with ${B}`}let ee="";if(N.length)ee=`at its pinned commit ${M}`;else for(const B of["main","master"])try{N=await O(B),ee=`from its branch ${B}, because ${V}`;break}catch(T){if(T instanceof se)throw T;if(!(T instanceof Qe)||B==="master"){console.warn(`Failed to fetch submodule footprints from ${P.url}`);break}}ee&&console.log(`[GitHub] Read submodule ${P.path} ${ee}`);const Z=N.map(B=>({name:E?`${E}/${B.name}`:B.name,content:B.content}));w.push(...Z)}}catch(A){if(A instanceof se)throw A}};if(!c){if(!l)throw new Error("Invalid URL. File path not specified.");const p=await this.fetchFileContent(o,s,l,a,g);on(p.length,!1);const j=l.split("/").pop()||"";if(!(j==="config.yaml"||j==="config.yml"))return{config:p,footprints:[],outlines:[],templates:[],configPath:j};const C=l.substring(0,l.lastIndexOf("/")),L=C?`${C}/footprints`:"footprints",A=C?`${C}/outlines`:"outlines",D=C?`${C}/templates`:"templates";try{const P=await this.fetchFootprintsFromDirectory(o,s,L,a,[".js"],g,b);d.push(...P)}catch(P){if(P instanceof se)throw P}if(ue("outlines"))try{const P=await this.fetchFootprintsFromDirectory(o,s,A,a,[".js",".svg"],g,b);h.push(...P)}catch(P){if(P instanceof se)throw P}if(ue("templates"))try{const P=await this.fetchFootprintsFromDirectory(o,s,D,a,[".js"],g,b);m.push(...P)}catch(P){if(P instanceof se)throw P}return await y(C,a,L,A,D),{config:p,footprints:d,outlines:h,templates:m,configPath:j}}const v=async p=>{let j="",$="",C=!0;try{j=await this.fetchFileContent(o,s,"config.yaml",p,g),$=""}catch(P){if(P instanceof se)throw P;try{j=await this.fetchFileContent(o,s,"config.yml",p,g),$=""}catch(I){if(I instanceof se)throw I;try{j=await this.fetchFileContent(o,s,"ergogen/config.yaml",p,g),$="ergogen"}catch(z){if(z instanceof se)throw z;try{j=await this.fetchFileContent(o,s,"ergogen/config.yml",p,g),$="ergogen"}catch(U){if(U instanceof se)throw U;const{configYamls:w,anyYamls:E}=await this.bfsForYamlFiles(o,s,p,g);if(w.length>0){const _=w[0];j=await this.fetchFileContent(o,s,_,p,g),$=_.includes("/")?_.substring(0,_.lastIndexOf("/")):""}else if(E.length>0){const _=E[0];j=await this.fetchFileContent(o,s,_,p,g),$=_.includes("/")?_.substring(0,_.lastIndexOf("/")):"",C=!1}else throw new Error("No YAML configuration files found in repository")}}}}if(on(j.length,!1),!C)return{config:j,footprints:[],outlines:[],templates:[],configPath:$};const L=$?`${$}/footprints`:"footprints",A=$?`${$}/outlines`:"outlines",D=$?`${$}/templates`:"templates";try{const P=await this.fetchFootprintsFromDirectory(o,s,L,p,[".js"],g,b);d.push(...P)}catch(P){if(P instanceof se)throw P}if(ue("outlines"))try{const P=await this.fetchFootprintsFromDirectory(o,s,A,p,[".js",".svg"],g,b);h.push(...P)}catch(P){if(P instanceof se)throw P}if(ue("templates"))try{const P=await this.fetchFootprintsFromDirectory(o,s,D,p,[".js"],g,b);m.push(...P)}catch(P){if(P instanceof se)throw P}return await y($,p,L,A,D),{config:j,footprints:d,outlines:h,templates:m,configPath:$}};if(a!=="main")return await v(a);try{return await v("main")}catch(p){if(p instanceof se)throw p;return await v("master")}}async fetchFootprintsFromDirectory(n,r,o,s,a,l,c){const g=[],d=async h=>{try{const m=await this.listDirectory(n,r,h,s,l);for(const b of m){const y=b.path.startsWith(h)?b.path:h?`${h}/${b.path}`:b.path;if(b.type==="file"){if(a.some(p=>b.name.endsWith(p)))try{const p=await this.fetchFileContent(n,r,y,s,l),j=o?y.slice(o.length+1).replace(/\.[^/.]+$/,""):y.replace(/\.[^/.]+$/,"");console.log(`[GitHub] Loaded footprint: ${j}`),g.push({name:j,content:p})}catch(p){if(p instanceof se)throw p;const j=p;console.warn(`Failed to fetch file content: ${y}`,j.stack||j)}}else b.type==="dir"?await d(y):b.type==="submodule"&&(c==null||c.set(y,b.commit))}}catch(m){if(m instanceof se||h===o)throw m}};return await d(o),g}async bfsForYamlFiles(n,r,o,s){const a=[],l=[],c=[{path:"",depth:0}],g=new Set;let d=0;for(;c.length>0&&d<Wi;){const{path:h,depth:m}=c.shift();if(!g.has(h)){g.add(h);try{d++;const b=await this.listDirectory(n,r,h,o,s);for(const y of b)if(y.type==="file"){const v=y.name.toLowerCase();(v.endsWith(".yaml")||v.endsWith(".yml"))&&!v.startsWith(".")&&v.replace(/\.(yaml|yml)$/,"")!=="metadata"&&v.replace(/\.(yaml|yml)$/,"")!=="virtual_env"&&(y.name==="config.yaml"||y.name==="config.yml"?a.push(y.path):l.push(y.path))}else y.type==="dir"&&m<Oi&&(y.name.startsWith(".")||c.push({path:y.path,depth:m+1}));if(a.length>0||l.length>0&&(c.length===0||c[0].depth>m))break}catch(b){if(b instanceof se)throw b;continue}}}return{configYamls:a,anyYamls:l}}}const Hi=(e,n)=>{var c,g,d,h;if(!e)return{isLimitExceeded:!1,error:null};if(n.includes("raw.githubusercontent.com"))return e.status===429?(console.warn("[GitHub] Raw content rate limit exceeded (429). Please wait 30 minutes and try again."),{isLimitExceeded:!0,error:"You've reached your hourly request allowance for loading content from GitHub. Please wait 30 minutes and try again."}):{isLimitExceeded:!1,error:null};const o=((c=e.headers)==null?void 0:c.get("X-RateLimit-Limit"))||"unknown",s=((g=e.headers)==null?void 0:g.get("X-RateLimit-Remaining"))||"unknown",a=((d=e.headers)==null?void 0:d.get("X-RateLimit-Used"))||"unknown",l=((h=e.headers)==null?void 0:h.get("X-RateLimit-Reset"))||"unknown";if(console.log(`[GitHub Rate Limit] Limit: ${o}, Remaining: ${s}, Used: ${a}, Reset: ${l}`),e.status===429)return{isLimitExceeded:!0,error:Ze("api.github.com",e)};if(e.status===403&&s==="0")return console.warn("[GitHub] Rate limit exceeded. Please wait and try again in about an hour."),{isLimitExceeded:!0,error:"Cannot load from GitHub right now. You've used your hourly request allowance. Please wait about an hour and try again."};if(s!=="unknown"&&o!=="unknown"){const m=parseInt(o),b=parseInt(s),y=(m-b)/m*100;if(y>=80&&b>0)return console.warn(`[GitHub] Approaching rate limit: ${y.toFixed(1)}% used`),{isLimitExceeded:!1,error:"Loading from GitHub may become unavailable soon. You've used most of your hourly request allowance. This will reset within an hour."}}return{isLimitExceeded:!1,error:null}};class Ki extends St{constructor(){super(...arguments);it(this,"rateLimitWarning",null)}canHandle(r){const o=r.trim();return o.includes("github.com")||/^[a-zA-Z0-9-]+\/[a-zA-Z0-9_.-]+$/.test(o)}parseUrl(r){const o=r.trim();let s="",a="",l="main",c,g=!0;const d=!o.includes("github.com");if(d){const h=o.split("/").filter(Boolean);if(h.length<2)throw new Error("Invalid GitHub repository format. Must contain owner and repository.");s=h[0],a=h[1],g=h.length===2||h.length===4&&h[2]==="tree",g?h.length===4&&(l=h[3]):h[2]==="blob"||h[2]==="tree"?(l=h[3],c=h.slice(4).join("/")):c=h.slice(2).join("/")}else{let h=o;h.match(/^(https?:\/\/)/i)||(h=`https://${h}`);const m=h.endsWith("/")?h.slice(0,-1):h,y=new URL(m).pathname.split("/").filter(Boolean);if(y.length<2)throw new Error("Invalid GitHub URL. Must contain owner and repository.");s=y[0],a=y[1],g=y.length===2||y.length===4&&y[2]==="tree",g?y.length===4&&(l=y[3]):y[2]==="blob"||y[2]==="tree"?(l=y[3],c=y.slice(4).join("/")):c=y.slice(2).join("/")}return a.endsWith(".git")&&(a=a.slice(0,-4)),{owner:s,repo:a,branch:l,filePath:c,isRepoRoot:g,baseUrl:d?`https://github.com/${s}/${a}`:o}}async fetchFileContent(r,o,s,a){const l=`https://raw.githubusercontent.com/${r}/${o}/${a}/${s}`,c=await fetch(l);if(this.checkRateLimits(c,l),!c.ok)throw new Error(`Failed to fetch file content from GitHub: ${c.status}`);return await c.text()}async listDirectory(r,o,s,a){const l=`https://api.github.com/repos/${r}/${o}/contents/${s}?ref=${a}`,c=await fetch(l);if(this.checkRateLimits(c,l),!c.ok){const h=`Failed to list directory from GitHub: ${c.status}`;throw c.status===404?new Qe(h):new Error(h)}const g=await c.json();let d=[];if(Array.isArray(g))d=g;else if(g&&typeof g=="object"&&"tree"in g&&Array.isArray(g.tree))d=g.tree;else throw new Error("Target path is not a directory");return d.map(h=>{const m=h.name||h.path.split("/").pop()||"";return h.type==="file"&&h.download_url===null?{name:m,path:h.path,type:"submodule",commit:h.sha}:{name:m,path:h.path,type:h.type==="tree"?"dir":h.type==="blob"?"file":h.type}})}checkRateLimits(r,o){const s=Hi(r,o);if(s.error&&!this.rateLimitWarning&&(this.rateLimitWarning=s.error),s.isLimitExceeded)throw new se(s.error||"Rate limit exceeded")}async fetchConfig(r){this.rateLimitWarning=null;const o=await super.fetchConfig(r);return this.rateLimitWarning&&(o.rateLimitWarning=this.rateLimitWarning),o}}tt.register(new Ki);const $r=async e=>{const n=tt.resolve(e);if(!n)throw new Error(`Unsupported repository provider URL: ${e}`);return n.fetchConfig(e)};function Cr(e){return e.get("github")||e.get("codeberg")||e.get("forgejo")||e.get("gitea")||null}const qi="Forgejo/Gitea requires a URL including the host (e.g., host/owner/repo)";function Sr(e,n){const r=n.trim();if(r.includes("://")||r.includes("github.com")||r.includes("codeberg.org"))return{url:r};switch(e){case"github":return{url:`https://github.com/${r}`};case"codeberg":return{url:`https://codeberg.org/${r}`};case"forgejo":{const o=r.split("/");return o.length>=2&&o[0].includes(".")?{url:`https://${r}`}:{error:qi}}}}class Ji extends St{canHandle(n){return n.includes("codeberg.org")}parseUrl(n){const r=n.trim();let o="",s="",a="main",l,c=!0;const g=!r.includes("codeberg.org");if(g){const d=r.split("/").filter(Boolean);if(d.length<2)throw new Error("Invalid Codeberg repository format. Must contain owner and repository.");o=d[0],s=d[1],c=d.length===2||d.length===5&&d[2]==="src"&&(d[3]==="branch"||d[3]==="commit"),c?d.length===5&&(a=d[4]):d.length>=5&&d[2]==="src"&&(d[3]==="branch"||d[3]==="commit")?(a=d[4],l=d.slice(5).join("/")):l=d.slice(2).join("/")}else{let d=r;d.match(/^(https?:\/\/)/i)||(d=`https://${d}`);const h=d.endsWith("/")?d.slice(0,-1):d,b=new URL(h).pathname.split("/").filter(Boolean);if(b.length<2)throw new Error("Invalid Codeberg URL. Must contain owner and repository name.");o=b[0],s=b[1],c=b.length===2||b.length===5&&b[2]==="src"&&(b[3]==="branch"||b[3]==="commit"),c?b.length===5&&(a=b[4]):b.length>=5&&b[2]==="src"&&(b[3]==="branch"||b[3]==="commit")?(a=b[4],l=b.slice(5).join("/")):l=b.slice(2).join("/")}return s.endsWith(".git")&&(s=s.slice(0,-4)),{owner:o,repo:s,branch:a,filePath:l,isRepoRoot:c,baseUrl:g?`https://codeberg.org/${o}/${s}`:r}}async fetchFileContent(n,r,o,s){const a=`https://codeberg.org/api/v1/repos/${n}/${r}/raw/${o}?ref=${s}`,l=await fetch(a);if(l.status===429)throw new se(Ze("codeberg.org",l));if(!l.ok)throw new Error(`Failed to fetch file content from Codeberg API: ${l.status}`);return await l.text()}async listDirectory(n,r,o,s){const a=o?`/${o}`:"",l=`https://codeberg.org/api/v1/repos/${n}/${r}/contents${a}?ref=${s}`,c=await fetch(l);if(c.status===429)throw new se(Ze("codeberg.org",c));if(!c.ok){const d=`Failed to list directory from Codeberg API: ${c.status}`;throw c.status===404?new Qe(d):new Error(d)}const g=await c.json();if(!Array.isArray(g))throw new Error("Target path is not a directory");return g.map(d=>{const h=d.path||d.name;return d.type==="submodule"?{name:d.name,path:h,type:"submodule",commit:d.sha}:{name:d.name,path:h,type:d.type}})}}tt.register(new Ji);class Yi extends St{canHandle(n){const r=n.trim();return r.match(/^(https?:\/\/)/i)?!r.includes("github.com")&&!r.includes("codeberg.org"):!1}parseUrl(n){const r=n.trim();let o="",s="",a="main",l,c=!0,g=r;g.match(/^(https?:\/\/)/i)||(g=`https://${g}`);const d=g.endsWith("/")?g.slice(0,-1):g,h=new URL(d),m=h.origin,b=h.pathname.split("/").filter(Boolean);if(b.length<2)throw new Error("Invalid Forgejo/Gitea URL. Must contain owner and repository name.");return o=b[0],s=b[1],c=b.length===2||b.length===5&&b[2]==="src"&&(b[3]==="branch"||b[3]==="commit"),c?b.length===5&&(a=b[4]):b.length>=5&&b[2]==="src"&&(b[3]==="branch"||b[3]==="commit")?(a=b[4],l=b.slice(5).join("/")):l=b.slice(2).join("/"),s.endsWith(".git")&&(s=s.slice(0,-4)),{owner:o,repo:s,branch:a,filePath:l,isRepoRoot:c,baseUrl:r,host:m}}async fetchFileContent(n,r,o,s,a){const l=`${a}/api/v1/repos/${n}/${r}/raw/${o}?ref=${s}`,c=await fetch(l);if(c.status===429)throw new se(Ze(new URL(a).host,c));if(!c.ok)throw new Error(`Failed to fetch file content from Gitea/Forgejo API: ${c.status}`);return await c.text()}async listDirectory(n,r,o,s,a){const l=o?`/${o}`:"",c=`${a}/api/v1/repos/${n}/${r}/contents${l}?ref=${s}`,g=await fetch(c);if(g.status===429)throw new se(Ze(new URL(a).host,g));if(!g.ok){const h=`Failed to list directory from Gitea/Forgejo API: ${g.status}`;throw g.status===404?new Qe(h):new Error(h)}const d=await g.json();if(!Array.isArray(d))throw new Error("Target path is not a directory");return d.map(h=>{const m=h.path||h.name;return h.type==="submodule"?{name:h.name,path:m,type:"submodule",commit:h.sha}:{name:h.name,path:m,type:h.type}})}}const Xi=new Yi;tt.register(Xi);const Zi=({processInjectionsWithConflictResolution:e,setError:n,showAddressError:r})=>{const[o,s]=f.useState(!1),a=f.useRef(!1);return f.useEffect(()=>{const l=async()=>{const c=new URLSearchParams(window.location.search),g=c.get("github"),d=c.get("codeberg");let h=Cr(c);if(h){if(d&&!d.includes("codeberg.org"))h=`https://codeberg.org/${d}`;else if(g&&!g.includes("github.com"))h=`https://github.com/${g}`;else if(!g&&!d){const m=Sr("forgejo",h);if("error"in m){r(m.error);return}h=m.url}s(!0),console.log("[useConfigLoader] Loading from URL parameter:",h);try{const m=await $r(h);console.log("[useConfigLoader] Fetch result:",{configLength:m.config.length,footprintsCount:m.footprints.length,outlinesCount:m.outlines.length,configPath:m.configPath,rateLimitWarning:m.rateLimitWarning}),m.rateLimitWarning&&n(m.rateLimitWarning);const b=jr(m.footprints,m.outlines,m.templates);await e(b,m.config)}catch(m){console.error("[useConfigLoader] Failed to load from remote repository:",m),r(`Failed to load from remote repository: ${m instanceof Error?m.message:String(m)}`)}finally{s(!1)}}};a.current||(a.current=!0,l())},[e,n,r]),{isLoading:o}},wo="background-preview-",Qi=()=>({version:0,active:null,settledVersion:null,settledRequestKey:null}),es=e=>!e||!e.startsWith(wo)?null:e.slice(wo.length),ts=(e,n,r,o)=>JSON.stringify([e,n,r,o]),ns=(e,n,r)=>{var s;return r?(((s=e.active)==null?void 0:s.requestKey)??e.settledRequestKey)===n:!1},os=(e,n)=>{e.version+=1;const o={requestId:`${n.isManual?"ergogen-manual":"ergogen-generate"}-${e.version}-${n.now??Date.now()}`,version:e.version,targetConfigId:n.targetConfigId,requestKey:n.requestKey,isManual:n.isManual};return e.active=o,e.settledVersion=null,e.settledRequestKey=null,o},rs=(e,n)=>{const r=es(n.requestId);if(r!==null)return{kind:"background-preview",configId:r};if(!e.active||n.requestId!==e.active.requestId)return{kind:"stale"};const o=e.active;return e.active=null,n.type==="error"?(e.settledVersion=null,e.settledRequestKey=null,{kind:"active-error",isManual:o.isManual}):n.type==="success"?(e.settledVersion=o.version,e.settledRequestKey=o.requestKey,{kind:"active-success",version:o.version,targetConfigId:o.targetConfigId,isManual:o.isManual}):(e.settledVersion=null,e.settledRequestKey=null,{kind:"active-unknown",isManual:o.isManual})},is=(e,n)=>e.active===null&&e.settledVersion!==null&&n===e.settledVersion,Ot=e=>{e.active=null,e.settledVersion=null,e.settledRequestKey=null},xo=e=>{e.version+=1,e.active=null,e.settledVersion=null,e.settledRequestKey=null},rn="ergogen:config",yt="ergogen:multi-config",sn="LOCAL_STORAGE_CONFIG",yo=5e3,Er=e=>!e||!Array.isArray(e)?e:e.filter(n=>{if(!Array.isArray(n)||n.length!==3)return!0;const[r]=n;return!(r==="outline"&&!ue("outlines")||r==="template"&&!ue("templates"))}),ss=e=>{if(!e||!Array.isArray(e))return null;const n=e.some(a=>Array.isArray(a)&&a[0]==="outline"),r=e.some(a=>Array.isArray(a)&&a[0]==="template"),o=n&&!ue("outlines"),s=r&&!ue("templates");if(o||s){const a=[];return o&&a.push("outlines"),s&&a.push("templates"),`Custom ${a.join(" and ")} were skipped because the respective feature flags are disabled in settings.`}return null},as=e=>{if(!e||typeof e!="object")return null;const n=e;if(!n.pcbs||typeof n.pcbs!="object")return null;const r=n.pcbs;for(const o of Object.values(r))if(o&&typeof o=="object"&&(!o.template||o.template==="kicad5")){const s=o.footprints;if(s&&typeof s=="object"){for(const a of Object.values(s))if(a&&typeof a=="object"&&typeof a.what=="string"&&a.what.startsWith("ceoloide"))return'KiCad 5 is deprecated. Please add "template: kicad8" to your PCB definitions to avoid errors when opening PCB files with KiCad 8 or newer.'}}return null},ls=(e,n)=>{if(e&&typeof e=="object"){const r=e;return r.points&&n?{...r,pcbs:void 0,cases:void 0}:r}return e},an=e=>{var n;return((n=e==null?void 0:e.getRealtimeConfigInput)==null?void 0:n.call(e))??(e==null?void 0:e.configInput)??""},ko="Legacy Config",cs="Legacy Config (older)",Ft=()=>({version:2,activeConfigId:null,configs:[]}),ds=(e,n)=>{if(!e)return{container:Ft()};try{const r=JSON.parse(e);if(r&&typeof r.version=="number"){const o=(r.configs||[]).map(s=>({...s,createdAt:s.createdAt||n,updatedAt:s.updatedAt||n}));return{container:{...r,configs:o}}}}catch(r){return{container:Ft(),readError:r}}return{container:Ft()}},_o=e=>{if(e===null)return"";let n;try{n=JSON.parse(e)}catch{return e}return typeof n=="string"?n:e},Mt=e=>e.trim()==="",us=(e,n,r)=>{const{container:o,readError:s}=ds(e.multiConfig,n),a=_o(e.legacyConfig),l=_o(e.singleConfig),c=Mt(l)?a:l;if(Mt(c))return{container:o,stored:e,readError:s};const g=o.configs.some(p=>p.name===ko),d=p=>g&&o.configs.some(j=>j.config===p),h=new Set(o.configs.map(p=>p.name)),m=(p,j)=>{let $=p;for(let C=2;h.has($);C++)$=`${p} ${C}`;return h.add($),{id:r(),name:$,config:j,createdAt:n,updatedAt:n}},b=[{name:cs,text:a===c?"":a},{name:ko,text:c}].filter(({text:p})=>!Mt(p)&&!d(p)).map(({name:p,text:j})=>m(p,j)),y={...e,legacyConfig:null,singleConfig:null};if(b.length===0)return{container:o,stored:y,readError:s};const v={version:2,activeConfigId:g?o.activeConfigId:b[b.length-1].id,configs:[...o.configs,...b]};return{container:v,stored:{...y,multiConfig:JSON.stringify(v)},readError:s}},Ke=(e,n)=>{if(typeof window>"u")return n;try{const r=localStorage.getItem(e);return r!==null?JSON.parse(r):n}catch{return n}},vo=()=>({debug:Ke("ergogen:config:debug",!1),autoGen:Ke("ergogen:config:autoGen",!0),autoGen3D:Ke("ergogen:config:autoGen3D",!0),kicanvasPreview:Ke("ergogen:config:kicanvasPreview",!0),stlPreview:Ke("ergogen:config:stlPreview",!0),sendUsageMetrics:$t()}),Ir=f.createContext(null),Ne=()=>typeof window<"u"&&window.crypto&&window.crypto.randomUUID?window.crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,e=>{const n=Math.random()*16|0;return(e==="x"?n:n&3|8).toString(16)}),st=(e,n)=>{let r=0;for(const o of e){const s=o.name.match(n);if(s){const a=parseInt(s[1],10);!isNaN(a)&&a>r&&(r=a)}}return r+1},kt="ergogen:deleted-config",ps=e=>{try{const n=localStorage.getItem(kt),r={version:1,configs:[]};if(n){const s=JSON.parse(n);s&&Array.isArray(s.configs)&&(r.configs=s.configs,s.version!==void 0&&(r.version=s.version))}const o={...e,deletedAt:new Date().toISOString()};r.configs.push(o),localStorage.setItem(kt,JSON.stringify(r))}catch(n){console.error("Failed to save deleted config to storage:",n)}},jo=()=>{try{const e=localStorage.getItem(kt);if(!e)return;const n=JSON.parse(e);if(!n||!Array.isArray(n.configs))return;let r=n.configs;const o=Date.now(),s=90*24*60*60*1e3;r=r.filter(l=>{const c=new Date(l.deletedAt).getTime();return o-c<=s}),r.length>100&&(r.sort((l,c)=>{const g=new Date(l.updatedAt).getTime(),d=new Date(c.updatedAt).getTime();return g-d}),r=r.slice(r.length-100));const a={version:n.version||1,configs:r};localStorage.setItem(kt,JSON.stringify(a))}catch(e){console.error("Failed to prune deleted configs:",e)}},$o=e=>{if(!e)return;let n="";if(typeof e=="string")n=e;else if(Array.isArray(e))n=e.join("");else return;return n=n.replace(/width="[^"]+"/,'width="284px"').replace(/height="[^"]+"/,'height="134px"'),n=n.replace(/<svg/,'<svg style="background-color: rgb(51,51,51);"'),n=n.replaceAll(/stroke="#000"/g,'stroke="#AAA"'),n=n.replaceAll(/stroke:#000/g,"stroke:#AAA"),n},he=(e,n,r=2)=>{if(typeof window>"u")return;const o={version:r,activeConfigId:n,configs:e};localStorage.setItem(yt,JSON.stringify(o))},fs=()=>{if(typeof window>"u")return{version:2,activeConfigId:null,configs:[]};const e={multiConfig:localStorage.getItem(yt),legacyConfig:localStorage.getItem(sn),singleConfig:localStorage.getItem(rn)},n=us(e,new Date().toISOString(),Ne);n.readError&&console.error("Failed to parse multi-config storage:",n.readError);const r=[[yt,"multiConfig"],[sn,"legacyConfig"],[rn,"singleConfig"]];for(const[o,s]of r){const a=n.stored[s];a!==e[s]&&(a===null?localStorage.removeItem(o):localStorage.setItem(o,a))}return n.container},hs=({initialInjectionInput:e,hashError:n,children:r})=>{const[o]=f.useState(()=>{if(typeof window>"u")return!1;const x=localStorage.getItem(sn),S=localStorage.getItem(rn);return!!(x||S)}),[s]=f.useState(()=>{if(typeof window>"u")return 2;const x=localStorage.getItem(yt);if(x)try{const S=JSON.parse(x);if(S&&typeof S.version=="number")return S.version}catch(S){console.warn("Failed to parse loaded version:",S)}return 1}),[a]=f.useState(()=>fs()),[l,c]=f.useState(()=>a.configs),[g,d]=f.useState(()=>a.activeConfigId),[h,m]=f.useState(!1),[b,y]=f.useState(null),[v,p]=f.useState(()=>{if(a.activeConfigId){const x=a.configs.find(S=>S.id===a.activeConfigId);return x?x.config:""}return""}),j=f.useRef(l),$=f.useRef(g),C=f.useRef(h),L=f.useRef(b),A=f.useRef(v);f.useEffect(()=>{j.current=l},[l]),f.useEffect(()=>{$.current=g},[g]),f.useEffect(()=>{C.current=h},[h]),f.useEffect(()=>{L.current=b},[b]),f.useEffect(()=>{A.current=v},[v]);const D=f.useRef(v);f.useEffect(()=>{D.current=v},[v]);const P=f.useCallback(x=>{D.current=x},[]),I=f.useCallback(()=>D.current,[]),z=f.useRef(void 0),U=f.useRef(null),w=f.useRef(null),E=f.useCallback(()=>{w.current&&(clearTimeout(w.current.timeoutId),w.current=null)},[]),_=f.useCallback(()=>{const x=w.current;x&&(E(),F(x.name,x.payload))},[E]),O=f.useCallback(()=>{if(_(),U.current){const{timeoutId:x,payload:S,configId:R}=U.current;clearTimeout(x),F("keyboard_generated",S),z.current=R,U.current=null}},[_]),M=f.useCallback(()=>{z.current=void 0,_(),U.current&&(clearTimeout(U.current.timeoutId),U.current=null)},[_]),[N,V]=uo("ergogen:injection",e),[ee,Z]=f.useState(null),[B,T]=f.useState(null),[W,H]=f.useState(null),[te,K]=f.useState(null),[k,G]=f.useState(null),[X,re]=f.useState(0),q=f.useRef(Qi()),ae=f.useCallback(()=>{xo(q.current),G(null),ce(!1),ye(!1)},[]),[ie,Fe]=uo("ergogen:settings",vo()),me=(ie==null?void 0:ie.debug)??!1,ke=(ie==null?void 0:ie.autoGen)??!0,be=(ie==null?void 0:ie.autoGen3D)??!0,Me=(ie==null?void 0:ie.kicanvasPreview)??!0,Ee=(ie==null?void 0:ie.stlPreview)??!0,yn=f.useRef(Ee);yn.current=Ee;const[$e,Gr]=f.useState($t),Pt=f.useRef(ie);Pt.current=ie;const kn=f.useRef(ke);kn.current=ke;const Lt=f.useRef($e);Lt.current=$e;const xe=f.useCallback(x=>{const S=Pt.current||vo(),R=x(S);Pt.current=R,Fe(R)},[Fe]),_n=f.useCallback(x=>{xe(S=>{const R=typeof x=="function"?x(S.debug):x;return{...S,debug:R}})},[xe]),vn=f.useCallback(x=>{xe(S=>{const R=typeof x=="function"?x(S.autoGen):x;return{...S,autoGen:R}})},[xe]),jn=f.useCallback(x=>{xe(S=>{const R=typeof x=="function"?x(S.autoGen3D):x;return{...S,autoGen3D:R}})},[xe]),$n=f.useCallback(x=>{xe(S=>{const R=typeof x=="function"?x(S.kicanvasPreview):x;return{...S,kicanvasPreview:R}})},[xe]),Cn=f.useCallback(x=>{xe(S=>{const R=typeof x=="function"?x(S.stlPreview):x;return{...S,stlPreview:R}})},[xe]),Be=f.useCallback((x,S,R)=>{if(E(),R||!kn.current){F(x,S);return}const J=setTimeout(()=>{w.current=null,F(x,S)},yo);w.current={name:x,payload:S,timeoutId:J}},[E]),Sn=f.useCallback(x=>{const S=typeof x=="function"?x(Lt.current):x;Lt.current=S,wi(S),Gr(S),xe(R=>({...R,sendUsageMetrics:S}))},[xe]);f.useEffect(()=>{wr()},[$e]);const[Ce,En]=f.useState(!1),[In,Vr]=f.useState(!1),[Pn,Ln]=f.useState(!1),[zn,Rn]=f.useState(!0),[An,Dn]=f.useState(!0),[Nn,ce]=f.useState(!1),[Un,Te]=f.useState(!1),we=f.useRef(null),Ie=f.useRef(null),[Wn,ye]=f.useState(!1),On=f.useRef(!0),zt=f.useRef(null);f.useEffect(()=>{jo()},[]),f.useEffect(()=>{n&&Z(n)},[n]);const Rt=f.useRef(null),Hr=f.useCallback(x=>{Rt.current=x,Z(x)},[]),Fn=f.useCallback(()=>{Rt.current=null,Z(null)},[]),Mn=f.useCallback(()=>T(null),[]),Bn=f.useCallback(()=>H(null),[]),Tn=f.useCallback(()=>K(null),[]),Gn=f.useCallback(x=>{var J,ne,Y,oe,pe,_e;const S=x.data,R=rs(q.current,S);if(R.kind==="background-preview"){const Q=R.configId;if(S.type==="success"&&S.results){const le=S.results,Le=((ne=(J=le.outlines)==null?void 0:J.preview)==null?void 0:ne.svg)||((Y=le.demo)==null?void 0:Y.svg),Ge=$o(Le);Ge&&c(rt=>{const Ve=rt.map(de=>de.id===Q?{...de,previewSvg:Ge}:de);return he(Ve,$.current,2),Ve})}else S.type==="error"&&console.warn(`Background generation failed for config ${Q}:`,S.error);return}if(R.kind!=="stale"){if(R.kind==="active-error"){const Q=S.type==="error"&&S.error||"Unknown worker error",le=S.type==="error"?S.code:"UNCLASSIFIED";console.error("--- Ergogen worker error:",Q),Z(Q),ce(!1),ye(!1),Be("generation_failed",{error_code:le,error_kind:Xe[le].kind,stored_configs_count:j.current.length,trigger:R.isManual?"manual":"auto"},R.isManual);return}if(R.kind==="active-success")if(S.type==="success"&&S.warnings&&S.warnings.length>0&&T(Q=>(Q?Q+`
`:"")+S.warnings.join(`
`)),S.type==="success"&&S.results){const Q=S.results,le=zt.current?performance.now()-zt.current:0;Be("generation_completed",{duration_ms:Math.round(le),points_count:Q.points?Object.keys(Q.points).length:0,pcbs_count:Q.pcbs?Object.keys(Q.pcbs).length:0,cases_count:Q.cases?Object.keys(Q.cases).length:0,has_outlines:!!Q.outlines,stored_configs_count:j.current.length,trigger:R.isManual?"manual":"auto"},R.isManual);try{const de=ge.dump(Q.canonical||{}),Se=ge.dump(Q.points||{}),je=Ei(de,Se,Math.round(le),z.current);if(je.config_id!==z.current){U.current&&clearTimeout(U.current.timeoutId);const Yr=setTimeout(()=>{F("keyboard_generated",je),z.current=je.config_id,U.current=null},yo);U.current={timeoutId:Yr,payload:je,configId:je.config_id}}}catch(de){console.error("Failed to generate keyboard configuration analytics:",de)}const Le=((pe=(oe=Q.outlines)==null?void 0:oe.preview)==null?void 0:pe.svg)||((_e=Q.demo)==null?void 0:_e.svg),Ge=$o(Le),rt=R.targetConfigId;Ge&&rt&&c(de=>{const Se=de.map(je=>je.id===rt?{...je,previewSvg:Ge}:je);return he(Se,$.current,2),Se});let Ve=!1;if(yn.current&&Q.cases&&Object.keys(Q.cases).length>0){for(const de of Object.keys(Q.cases)){const Se=Q.cases[de];Se!=null&&Se.jscad&&(Q.cases[de].stl=void 0)}if(Ie.current){Ve=!0,ye(!0);const de={type:"batch_jscad_to_stl",results:Q,configVersion:R.version};Ie.current.postMessage(de)}}G(Q),re(de=>de+1),Ve||ce(!1)}else ce(!1);else ce(!1),ye(!1)}},[Be]),Vn=f.useRef(Gn);Vn.current=Gn;const Hn=f.useCallback(x=>{const S=x.data;is(q.current,S.configVersion)&&(S.type==="error"?(console.error("--- JSCAD worker error:",S.error),ye(!1),ce(!1)):S.type==="success"&&S.results&&(G(S.results),re(R=>R+1),ye(!1),ce(!1)))},[]),Kn=f.useRef(Hn);Kn.current=Hn;const ze=f.useCallback(()=>{we.current&&(we.current.terminate(),we.current=null,Te(!1));const x=bn();return x?(x.onmessage=S=>Vn.current(S),x.onerror=S=>{x.terminate(),we.current===x&&(we.current=null,Te(!1));const R=S.message||"Ergogen worker error";Ot(q.current),Z(R),ce(!1),ye(!1),wt(S.message||"Worker crash",!1,"ergogen_worker","GENERATION_WORKER_FAILED")},we.current=x,Te(!0)):(Te(!1),console.warn("Failed to initialize Ergogen worker.")),x},[]);f.useEffect(()=>{if(we.current||ze(),!Ie.current){const x=pr();x?(x.onmessage=S=>Kn.current(S),x.onerror=S=>{ye(!1),ce(!1),wt(S.message||"Worker crash",!1,"jscad_worker","STL_WORKER_FAILED")},Ie.current=x):console.warn("Failed to initialize JSCAD worker.")}return()=>{we.current&&(we.current.terminate(),we.current=null,Te(!1)),Ie.current&&(Ie.current.terminate(),Ie.current=null)}},[ze]),f.useEffect(()=>{const x=()=>{document.visibilityState==="hidden"&&O()};return window.addEventListener("visibilitychange",x),window.addEventListener("pagehide",O),()=>{window.removeEventListener("visibilitychange",x),window.removeEventListener("pagehide",O),O()}},[O]);const At=f.useRef({debug:me,autoGen:ke,autoGen3D:be,kicanvasPreview:Me,stlPreview:Ee,sendUsageMetrics:$e});f.useEffect(()=>{const x={debug:me,autoGen:ke,autoGen3D:be,kicanvasPreview:Me,stlPreview:Ee,sendUsageMetrics:$e},{sendUsageMetrics:S,...R}=x;if(On.current)On.current=!1,At.current=x,F("settings_loaded",{...R});else{const J=At.current,ne=Object.keys(x).find(Y=>x[Y]!==J[Y]);At.current=x,F("setting_changed",{...ne?{setting_name:ne,setting_value:x[ne]}:{},...R})}},[me,ke,be,Me,Ee,$e]);const qn=f.useCallback(x=>{let S="UNKNOWN",R=null;try{R=JSON.parse(x),S="json"}catch{}try{R=ge.load(x),S="yaml"}catch{}return[S,R]},[]),nt=f.useCallback(async(x,S,R={pointsonly:!0})=>{const J=x===void 0||x===A.current?D.current??A.current:x;if(!J)return;const ne=Er(S),Y=ts(J,ne,!!R.pointsonly,me);if(ns(q.current,Y,R.skipIfCurrent))return;const[,oe]=qn(J);Z(le=>le===Rt.current?le:null),T(null),H(null),ce(!0),zt.current=performance.now();const pe=as(oe);pe&&T(pe);const _e=ss(S);_e&&H(_e);const Q=ls(oe,R.pointsonly)||J;try{const le=we.current??ze();if(!le){console.error("Worker not available for processing request."),Ot(q.current),ce(!1),ye(!1),Z("Worker not available for processing request.");return}const Le=os(q.current,{requestKey:Y,targetConfigId:$.current,isManual:!!R.isManual});le.postMessage({type:"generate",inputConfig:Q,injectionInput:ne,requestId:Le.requestId,options:{debug:me,svg:!0}})}catch(le){Ot(q.current),ce(!1),ye(!1);const Le=typeof le=="string"?le:String(le);Z(Le),Be("generation_failed",{error_code:"UNCLASSIFIED",error_kind:Xe.UNCLASSIFIED.kind,stored_configs_count:j.current.length,trigger:R.isManual?"manual":"auto"},!!R.isManual);return}},[qn,Z,T,H,ce,me,Be,ze]),Re=f.useMemo(()=>or((x,S,R={pointsonly:!0})=>{if(we.current)return nt(x,S,{...R,skipIfCurrent:!0})},300),[nt]),Pe=f.useCallback(async(x,S,R={pointsonly:!0})=>{Re.cancel(),await nt(x,S,R)},[Re,nt]),ot=f.useCallback(x=>{const S=A.current,R=typeof x=="function"?x(S):x;if(R!==S)if(p(R),C.current){if(R!==L.current){const ne=`Shared Config ${st(j.current,/^Shared\s+Config\s+(\d+)$/)}`,Y=Ne(),oe=new Date().toISOString(),pe={id:Y,name:ne,config:R||"",createdAt:oe,updatedAt:oe},_e=[...j.current,pe];c(_e),d(Y),m(!1),y(null),he(_e,Y)}}else{const J=$.current;if(J){const ne=j.current.map(Y=>Y.id===J?{...Y,config:R||"",updatedAt:new Date().toISOString()}:Y);c(ne),he(ne,J)}else{const Y=`Untitled ${st(j.current,/^Untitled\s+(\d+)$/)}`,oe=Ne(),pe=new Date().toISOString(),_e={id:oe,name:Y,config:R||"",createdAt:pe,updatedAt:pe},Q=[...j.current,_e];c(Q),d(oe),he(Q,oe)}}},[]),Jn=f.useCallback(x=>{if(M(),ae(),x===null)d(null),$.current=null,m(!1),y(null),p(""),A.current="",he(j.current,null);else{const S=j.current.find(R=>R.id===x);S&&(d(x),$.current=x,m(!1),y(null),p(S.config),A.current=S.config,he(j.current,x),F("config_selected",{stored_configs_count:j.current.length}))}},[M,ae]),Yn=f.useCallback((x,S)=>{M(),ae();const R=st(j.current,/^Untitled\s+(\d+)$/),J=S||`Untitled ${R}`,ne=Ne(),Y=new Date().toISOString(),oe={id:ne,name:J,config:x,createdAt:Y,updatedAt:Y},pe=[...j.current,oe];return c(pe),d(ne),m(!1),y(null),p(x),F("config_created",{stored_configs_count:pe.length}),j.current=pe,$.current=ne,A.current=x,he(pe,ne),ne},[M,ae]),Xn=f.useCallback((x,S)=>{const R=S.trim();if(!R)return Z("Configuration name cannot be empty"),!1;const J=j.current.find(oe=>oe.id===x);if(!J)return!1;if(J.name===R)return!0;if(j.current.some(oe=>oe.id!==x&&oe.name.trim().toLowerCase()===R.toLowerCase()))return Z(`A configuration named "${R}" already exists.`),!1;const Y=j.current.map(oe=>oe.id===x?{...oe,name:R,updatedAt:new Date().toISOString()}:oe);return c(Y),j.current=Y,he(Y,$.current),F("config_renamed",{stored_configs_count:Y.length}),!0},[Z]),Zn=f.useCallback(x=>{M(),ae();const S=j.current.find(R=>R.id===x);if(S){const R=Ne(),J=new Date().toISOString(),ne={id:R,name:`${S.name} (Copy)`,config:S.config,createdAt:J,updatedAt:J},Y=[...j.current,ne];c(Y),d(R),m(!1),y(null),p(S.config),j.current=Y,$.current=R,A.current=S.config,he(Y,R),F("config_duplicated",{stored_configs_count:Y.length})}},[M,ae]),Qn=f.useCallback(x=>{M();const S=$.current,R=j.current.find(oe=>oe.id===x),J=j.current.filter(oe=>oe.id!==x);c(J),j.current=J;const ne=S===x;J.length===0||ne?(ae(),d(null),$.current=null,p(""),A.current="",he(J,null)):he(J,S),R&&ps(R),F("config_deleted",{stored_configs_count:J.length})},[M,ae]),eo=f.useCallback(x=>{M(),ae(),m(!0),y(x),p(x)},[M,ae]),to=f.useCallback(()=>{if(!C.current)return;const S=`Shared Config ${st(j.current,/^Shared\s+Config\s+(\d+)$/)}`,R=Ne(),J=new Date().toISOString(),ne={id:R,name:S,config:A.current||"",createdAt:J,updatedAt:J},Y=[...j.current,ne];c(Y),j.current=Y,d(R),$.current=R,m(!1),y(null),he(Y,R)},[]),no=f.useCallback(()=>{jo()},[]),oo=f.useMemo(()=>{if(h)return"Shared Config";if(g){const x=l.find(S=>S.id===g);return x?x.name:""}return""},[h,g,l]),Kr=f.useMemo(()=>({setInjectionInput:V,setConfigInput:ot,generateNow:Pe,getCurrentInjections:()=>N||[],setError:Z}),[N,Pe,V,ot,Z]),{currentConflict:ro,processInjectionsWithConflictResolution:qr,handleConflictResolution:io,handleConflictCancel:so}=Ct(Kr),{isLoading:ao}=Zi({processInjectionsWithConflictResolution:qr,setError:Z,showAddressError:Hr}),lo=f.useRef(null);f.useEffect(()=>{if(n||ao)return;const x=new URLSearchParams(window.location.search);!Cr(x)&&v&&(lo.current=$.current,Pe(v,N,{pointsonly:!1}))},[ao]);const co=f.useRef(Ce);f.useEffect(()=>{co.current&&!Ce&&(xo(q.current),ce(!1),ye(!1),ze(),v&&Pe(v,N,{pointsonly:!be})),co.current=Ce},[Ce,v,N,be,Pe,ze]),f.useEffect(()=>{localStorage.setItem("ergogen:injection",JSON.stringify(N)),ke&&!Ce&&Re(v,N,{pointsonly:!be})},[v,N,ke,be,Ce,Re]),f.useEffect(()=>{Un&&(s===1||o)&&(console.log("Version 1 or legacy configuration detected on load. Triggering background preview generation for all configs missing a preview SVG..."),he(j.current,$.current,2),j.current.forEach(x=>{var S;!x.previewSvg&&x.id!==lo.current&&(console.log(`Triggering background preview generation for: ${x.name}`),(S=we.current)==null||S.postMessage({type:"generate",inputConfig:x.config,requestId:`background-preview-${x.id}`,options:{debug:!0,svg:!0}}))}))},[Un,s,o]);const Jr=f.useMemo(()=>({configInput:v,getRealtimeConfigInput:I,updateRealtimeConfigInput:P,setConfigInput:ot,configs:l,activeConfigId:g,activeConfigName:oo,isPreview:h,selectConfig:Jn,createNewConfig:Yn,renameConfig:Xn,duplicateConfig:Zn,deleteConfig:Qn,loadPreview:eo,savePreviewConfig:to,pruneDeletedConfigs:no,injectionInput:N,setInjectionInput:V,processInput:Re,generateNow:Pe,error:ee,setError:Z,clearError:Fn,deprecationWarning:B,clearWarning:Mn,skippedWarning:W,clearSkippedWarning:Bn,info:te,setInfo:K,clearInfo:Tn,results:k,resultsVersion:X,setResultsVersion:re,showSettings:Ce,setShowSettings:En,isBulkDownloadOpen:In,setIsBulkDownloadOpen:Vr,showSideNav:Pn,setShowSideNav:Ln,showConfig:zn,setShowConfig:Rn,showDownloads:An,setShowDownloads:Dn,debug:me,setDebug:_n,autoGen:ke,setAutoGen:vn,autoGen3D:be,setAutoGen3D:jn,kicanvasPreview:Me,setKicanvasPreview:$n,stlPreview:Ee,setStlPreview:Cn,sendUsageMetrics:$e,setSendUsageMetrics:Sn,isGenerating:Nn,setIsGenerating:ce,isJscadConverting:Wn,currentConflict:ro,handleConflictResolution:io,handleConflictCancel:so}),[v,I,P,ot,l,g,oo,h,Jn,Yn,Xn,Zn,Qn,In,eo,to,no,N,V,Re,Pe,ee,Z,Fn,B,Mn,W,Bn,te,K,Tn,k,X,re,Ce,En,Pn,Ln,zn,Rn,An,Dn,me,_n,ke,vn,be,jn,Me,$n,Ee,Cn,$e,Sn,Nn,ce,Wn,ro,io,so]);return t.jsx(Ir.Provider,{value:Jr,children:r})},ve=()=>f.useContext(Ir),gs=({className:e,options:n,"data-testid":r,"aria-label":o})=>{const s=ve(),a=f.useRef(null),l={configInput:void 0,setConfigInput:$=>{},updateRealtimeConfigInput:$=>{},injectionInput:void 0,generateNow:async()=>{},activeConfigId:null},{configInput:c,updateRealtimeConfigInput:g,setConfigInput:d,injectionInput:h,generateNow:m,activeConfigId:b}=s??l,y=f.useRef({updateRealtimeConfigInput:g,setConfigInput:d,injectionInput:h,generateNow:m});y.current={updateRealtimeConfigInput:g,setConfigInput:d,injectionInput:h,generateNow:m};const v=f.useRef(or($=>{d($)},500)).current;f.useEffect(()=>()=>{v.cancel()},[v]),f.useEffect(()=>{if(a.current){if(a.current.hasTextFocus())return;const $=a.current.getValue();c!==void 0&&c!==$&&a.current.setValue(c)}},[c]);const p=f.useCallback($=>{$!==void 0&&(g($),v($))},[v,g]),j=($,C)=>{a.current=$,$.onDidBlurEditorText(()=>{v.flush()}),$.addAction({id:"generate-config",label:"Generate",keybindings:[C.KeyMod.CtrlCmd|C.KeyCode.Enter],run:()=>{const{updateRealtimeConfigInput:L,setConfigInput:A,injectionInput:D,generateNow:P}=y.current,I=$.getValue();v.cancel(),L(I),A(I),F("shortcut_used",{action:"generate"}),P(I,D,{pointsonly:!1,isManual:!0})}})};return s?t.jsx("div",{className:e,"data-testid":r,"aria-label":o,children:t.jsx(rr,{height:"100%",defaultLanguage:"yaml",language:"yaml",onChange:p,onMount:j,defaultValue:c,theme:"ergogen-theme",options:n||void 0},b||"preview")}):null},ms=({className:e,options:n,injection:r,setInjection:o,"data-testid":s,"aria-label":a})=>{const l=ve(),c=async g=>{if(!g)return null;const d={...r,content:g};o(d)};return l?t.jsx(bs,{className:e,"data-testid":s,"aria-label":a,children:t.jsx(rr,{height:"100%",defaultLanguage:"javascript",language:"javascript",onChange:c,value:r.content,theme:"ergogen-theme",options:n||void 0})}):null},bs=u.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  margin-left: 0.5rem;
`,i={colors:{accent:"#28a745",accentDark:"#1e8e1e",accentDarker:"#1e7e34",accentSecondary:"#239923",background:"#222222",backgroundLight:"#2a2a2a",backgroundLighter:"#333333",border:"#3f3f3f",text:"#ffffff",textDark:"#ccc",textDarker:"#aaa",textDarkest:"#666",error:"#ff6d6d",errorDark:"#a31111",warning:"hsl(45, 100%, 90%)",warningDark:"hsl(32, 79%, 40%)",info:"hsl(206, 94%, 92%)",infoDark:"hsl(206, 100%, 30%)",success:"hsl(120, 73%, 92%)",successDark:"hsl(120, 50%, 35%)",white:"#fff",buttonHover:"#3f3f3f"},fonts:{body:"'Roboto', sans-serif",code:"source-code-pro, Menlo, Monaco, Consolas, 'Courier New', monospace"},fontSizes:{xs:"0.4rem",sm:"0.8rem",base:"1rem",lg:"1.2rem",iconMedium:"16px",iconLarge:"24px",bodySmall:"13px",h1:"2.5rem",h2:"2rem",h3:"1.5rem"},fontWeights:{regular:400,semiBold:600,bold:700},buttonSizes:{large:{padding:"1rem 2rem",fontSize:"1rem"},medium:{padding:"0.7rem 1.4rem",fontSize:"1rem"},small:{padding:"8px 12px",fontSize:"0.8rem"},icon:{padding:"8px 12px",fontSize:"0.4rem"}}},ws=vt`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,xs=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 0.75rem;

  @media (max-width: 639px) {
    padding-bottom: 0.75rem;
  }
`,ys=u.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${i.fontSizes.bodySmall};
  cursor: ${e=>e.$hasPreview?"pointer":"default"};
  border-bottom: ${e=>e.$active?`2px solid ${i.colors.accent}`:"2px solid transparent"};
  border-top: 2px solid transparent;
  opacity: ${e=>e.$disabled?.5:1};
  color: ${e=>e.$disabled?i.colors.textDarker:i.colors.white};
`,ks=u.div`
  white-space: nowrap;
  display: flex;
  gap: 10px;
  align-items: center;
`,_s=u.a`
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
`,vs=u.a`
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
    animation: ${ws} 1s linear infinite;
  }
`,js=({fileName:e,extension:n,content:r,preview:o,setPreview:s,previewKey:a,"data-testid":l})=>{const c=n==="stl"&&!r||n==="kicad_pcb"&&!o,g=n==="stl"&&!r,d=()=>{if(g)return;F("download_button_clicked",{download_type:n,source:"downloads_panel"});const b=document.createElement("a"),y=new Blob([r],{type:"octet/stream"}),v=URL.createObjectURL(y);b.href=v,b.download=`${e}.${n}`,document.body.appendChild(b);try{b.click()}finally{document.body.removeChild(b),URL.revokeObjectURL(v)}},h=()=>{o&&!c&&s(o)},m=l?`${l}-${n}`:void 0;return t.jsxs(xs,{"data-testid":m,children:[t.jsxs(ys,{$active:a===(o==null?void 0:o.key),$hasPreview:!!o,$disabled:c,onClick:h,"data-testid":m&&`${m}-preview`,children:[e,".",n]}),t.jsx(ks,{children:g?t.jsx(vs,{"aria-label":`Generating ${e}.${n}`,"data-testid":m&&`${m}-loading`,children:t.jsx("span",{className:"material-symbols-outlined",children:"progress_activity"})}):t.jsx(_s,{onClick:d,"aria-label":`Download ${e}.${n}`,"data-testid":m&&`${m}-download`,children:t.jsx("span",{className:"material-symbols-outlined",children:"download"})})})]})},$s=u.h3`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
  margin: 0 0 1rem;

  @media (max-width: 639px) {
    display: none;
  }
`,Cs=u.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow-y: auto;
  padding: 1rem;

  @media (max-width: 639px) {
    padding: 0.5rem;
  }
`,Ss=u.div`
  font-size: ${i.fontSizes.sm};
  color: ${i.colors.textDarkest};
  font-style: italic;
  padding: 0.5rem 0;
`,Es=({setPreview:e,previewKey:n,"data-testid":r})=>{var g,d;const o=[],s=ve();if(!s)return null;const{configInput:a,results:l}=s;if(l!=null&&l.demo&&o.push({fileName:"raw",extension:"txt",content:a??"",previewKey:"raw",preview:{key:"raw",extension:"txt",content:a??""}},{fileName:"canonical",extension:"yaml",content:ge.dump(l.canonical),previewKey:"canonical",preview:{key:"canonical",extension:"yaml",content:ge.dump(l.canonical)}},{fileName:"demo",extension:"dxf",content:((g=l.demo)==null?void 0:g.dxf)??"",previewKey:"demo.svg",preview:{key:"demo.svg",extension:"svg",content:((d=l.demo)==null?void 0:d.svg)??""}},{fileName:"points",extension:"yaml",content:ge.dump(l.points),previewKey:"points",preview:{key:"points",extension:"yaml",content:ge.dump(l.points)}},{fileName:"units",extension:"yaml",content:ge.dump(l.units),previewKey:"units",preview:{key:"units",extension:"yaml",content:ge.dump(l.units)}}),l!=null&&l.outlines)for(const[h,m]of Object.entries(l.outlines))o.push({fileName:h,extension:"dxf",content:m.dxf??"",previewKey:`outlines.${h}.svg`,preview:{key:`outlines.${h}.svg`,extension:"svg",content:m.svg??""}});if(l!=null&&l.cases){for(const[h,m]of Object.entries(l.cases))if(o.push({fileName:h,extension:"jscad",content:m.jscad??"",previewKey:`cases.${h}`,preview:{key:`cases.${h}`,extension:"jscad",content:m.jscad??""}}),s.stlPreview&&m.jscad){const b=!!m.stl;o.push({fileName:h,extension:"stl",content:m.stl??"",previewKey:b?`cases.${h}.stl`:"",preview:b?{key:`cases.${h}.stl`,extension:"stl",content:m.stl??""}:void 0})}}if(l!=null&&l.pcbs)for(const[h,m]of Object.entries(l.pcbs)){const y=String(m).match(/version "?([0-9]+)"?/),v=y&&y.length>1?Number(y[1]):-1;o.push({fileName:h,extension:"kicad_pcb",content:m,previewKey:s.kicanvasPreview&&v>20240101?`pcbs.${h}`:"",preview:s.kicanvasPreview&&v>20240101?{key:`pcbs.${h}`,extension:"kicad_pcb",content:m}:void 0})}const c=o.filter(h=>!(!s.debug&&(h.fileName.startsWith("_")||{units:"yaml",points:"yaml",canonical:"yaml",raw:"txt"}[h.fileName]===h.extension||s.stlPreview&&h.extension==="jscad")));return t.jsxs(Cs,{"data-testid":r,children:[t.jsx($s,{children:"Outputs"}),c.length>0?c.map((h,m)=>t.jsx(js,{...h,setPreview:e,previewKey:n,"data-testid":r&&`${r}-${h.fileName}`},m)):t.jsx(Ss,{children:"No outputs"})]})},Is=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem;
`,Ps=u.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${i.fontSizes.bodySmall};
  cursor: pointer;
  border-bottom: ${e=>e.$active?`2px solid ${i.colors.accent}`:"2px solid transparent"};
  border-top: 2px solid transparent;
`,Ls=u.div`
  white-space: nowrap;
  display: flex;
  gap: 6px;
  align-items: center;
`,Pr=ir`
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
`,Co=u.a`
  ${Pr}
`,zs=u.a`
  ${Pr}

  @media (min-width: 640px) {
    display: none;
  }
`,Bt=({injection:e,setInjectionToEdit:n,deleteInjection:r,previewKey:o,"data-testid":s})=>{const[a,l]=f.useState("");return f.useEffect(()=>{const c=window.URL.createObjectURL(new Blob([e.content],{type:"octet/stream"}));return l(c),()=>{window.URL.revokeObjectURL(c)}},[e.content]),t.jsxs(Is,{"data-testid":s,children:[t.jsx(Ps,{"data-testid":s&&`${s}-name`,$active:o===e.name,onClick:()=>n(e),children:e.name}),t.jsxs(Ls,{children:[t.jsx(zs,{href:"#",onClick:c=>{c.preventDefault(),n(e)},"aria-label":`edit injection ${e.name}`,"data-testid":s&&`${s}-edit`,children:t.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),t.jsx(Co,{href:"#",onClick:c=>{c.preventDefault(),r(e)},"aria-label":`delete injection ${e.name}`,"data-testid":s&&`${s}-delete`,children:t.jsx("span",{className:"material-symbols-outlined",children:"delete"})}),t.jsx(Co,{target:"_blank",rel:"noopener noreferrer",download:`${e.name.split("/").reverse()[0]}.js`,href:a||void 0,"aria-label":`download injection ${e.name}`,"data-testid":s&&`${s}-download`,children:t.jsx("span",{className:"material-symbols-outlined",children:"download"})})]})]})},Ye=u.button`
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
`,Et=u.button`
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
`,Rs=u(Et)`
  padding: ${i.buttonSizes.medium.padding};
  font-size: ${i.buttonSizes.medium.fontSize};
`,As=u(Et)`
  padding: ${i.buttonSizes.small.padding};
  font-size: ${i.buttonSizes.small.fontSize};
`,Ds=u(Et)`
  padding: ${i.buttonSizes.icon.padding};
  font-size: ${i.buttonSizes.icon.fontSize};
`,fe=({size:e,...n})=>{switch(e){case"icon":return t.jsx(Ds,{...n});case"sm":case"small":return t.jsx(As,{...n});case"md":case"medium":return t.jsx(Rs,{...n});case"lg":case"large":default:return t.jsx(Et,{...n})}},Ns=e=>e.charAt(0).toUpperCase()+e.slice(1),_t=({injectionName:e,injectionType:n,onResolve:r,onCancel:o,"data-testid":s})=>{const[a,l]=f.useState(!1),c=Ns(n);return t.jsx(Us,{"data-testid":s,children:t.jsxs(Ws,{"data-testid":s&&`${s}-box`,children:[t.jsxs(Os,{children:[c," Conflict"]}),t.jsxs(Fs,{children:["A ",n," with the name ",t.jsx("strong",{children:e})," ","already exists.",t.jsx("br",{}),"How would you like to resolve this conflict?"]}),t.jsxs(Ms,{children:[t.jsx(Bs,{type:"checkbox",id:"apply-to-all",checked:a,onChange:g=>l(g.target.checked),"data-testid":s&&`${s}-apply-to-all`,"aria-label":"Apply this choice to all conflicts"}),t.jsx(Ts,{$checked:a,onClick:()=>l(!a),role:"checkbox","aria-checked":a}),t.jsx("label",{htmlFor:"apply-to-all",children:"Apply to all conflicts"})]}),t.jsxs(Gs,{children:[t.jsx(fe,{onClick:()=>r("skip",a),size:"medium","data-testid":s&&`${s}-skip`,"aria-label":`Skip this ${n}`,children:"Skip"}),t.jsx(fe,{onClick:()=>r("overwrite",a),size:"medium","data-testid":s&&`${s}-overwrite`,"aria-label":`Overwrite existing ${n}`,children:"Overwrite"}),t.jsx(fe,{onClick:()=>r("keep-both",a),size:"medium","data-testid":s&&`${s}-keep-both`,"aria-label":`Keep both ${n}s`,children:"Keep Both"})]}),t.jsx(Vs,{onClick:o,size:"small","data-testid":s&&`${s}-cancel`,"aria-label":"Cancel loading",children:"Cancel"})]})})},Us=u.div`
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
`,Ws=u.div`
  background-color: ${i.colors.backgroundLight};
  border: 1px solid ${i.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
`,Os=u.h2`
  margin: 0 0 1rem 0;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.text};
`,Fs=u.p`
  margin: 0 0 1.5rem 0;
  font-size: ${i.fontSizes.base};
  color: ${i.colors.textDark};
  line-height: 1.5;

  strong {
    color: ${i.colors.accent};
  }
`,Ms=u.div`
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
`,Bs=u.input`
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
`,Ts=u.div`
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
`,Gs=u.div`
  display: flex;
  gap: 0.75rem;
  justify-content: space-between;
  margin-bottom: 1rem;
`,Vs=u(fe)`
  width: 100%;
  background-color: ${i.colors.backgroundLighter};
  color: ${i.colors.textDark};

  &:hover {
    background-color: ${i.colors.buttonHover};
  }
`,mt=u.h3`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
  margin: 1.5rem 0.5rem 1rem 0.5rem;
`,So=e=>{const o=new DOMParser().parseFromString(e,"image/svg+xml").querySelectorAll("path"),s=[];return o.forEach(a=>{const l=a.getAttribute("d");if(l&&l.trim()){const c=l.replace(/\\/g,"\\\\").replace(/"/g,'\\"');s.push(`        "${c}"`)}}),`const u = require('../utils');

module.exports = (config, name, points, outlines, units) => {
    const paths = [
${s.join(`,
`)}
    ];
    return u.svg_paths_to_outline(paths, config, name, points, outlines, units);
};`},Tt=u.div`
  display: flex;
  margin-left: 0.5rem;
  margin-left: 0.5rem;
  gap: 8px;
  margin-top: 0.5rem;
`,Ae=u(Ye)`
  flex-grow: 0;
  width: 34px;
  padding: 0;
`,Hs=u.div`
  display: flex;
  margin-left: 0.5rem;
  flex-direction: column;
  flex-grow: 1;
  gap: 0.5rem;
`,Ks=u.div`
  display: flex;
  margin-left: 0.5rem;
  border-bottom: 1px solid ${i.colors.border};
  margin-left: 0.5rem;
  gap: 16px;
`,Gt=u.button`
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
`,qs=({setInjectionToEdit:e,deleteInjection:n,injectionToEdit:r,onInjectionSelect:o,"data-testid":s})=>{const a=[],l=[],c=[],g=f.useRef(null),d=f.useRef(null),h=f.useCallback(w=>{d.current=w,w&&(w.setAttribute("webkitdirectory",""),w.setAttribute("directory",""))},[]),m=ve(),[b,y]=f.useState("footprint"),[v,p]=f.useState("footprints"),{currentConflict:j,processInjectionsWithConflictResolution:$,handleConflictResolution:C,handleConflictCancel:L}=Ct({setInjectionInput:w=>m==null?void 0:m.setInjectionInput(w),setConfigInput:w=>m==null?void 0:m.setConfigInput(w),generateNow:async(w,E,_)=>{await(m==null?void 0:m.generateNow(w,E,_))},getCurrentInjections:()=>(m==null?void 0:m.injectionInput)||[],setError:w=>m==null?void 0:m.setError(w)});if(!m)return null;const{injectionInput:A}=m;if(A&&Array.isArray(A)&&A.length>0)for(let w=0;w<A.length;w++){const E=A[w];if(E.length===3){let _=c;E[0]==="footprint"?_=a:E[0]==="outline"?_=l:E[0]==="template"&&(_=c),_.push({key:w,type:E[0],name:E[1],content:E[2]})}}const D=()=>{var _;const w=((_=m==null?void 0:m.injectionInput)==null?void 0:_.length)||0,E={key:w,type:"footprint",name:`custom_footprint_${w+1}`,content:`module.exports = {
  params: {
    designator: '',
  },
  body: p => \`\`
}`};F("injection_created",{injection_type:"footprint"}),e(E),o&&o()},P=()=>{var _;const w=((_=m==null?void 0:m.injectionInput)==null?void 0:_.length)||0,E={key:w,type:"outline",name:`custom_outline_${w+1}`,content:`const u = require('../utils');

module.exports = (config, name, points, outlines, units) => {
    const paths = [
        ""  // Add your SVG path(s) here
    ];
    return u.svg_paths_to_outline(paths, config, name, points, outlines, units);
};`};F("injection_created",{injection_type:"outline"}),e(E),o&&o()},I=()=>{var _;const w=((_=m==null?void 0:m.injectionInput)==null?void 0:_.length)||0,E={key:w,type:"template",name:`custom_template_${w+1}`,content:`const m = require('makerjs')
const version = require('../../package.json').version

module.exports = {
    convert_outline: (model, layer) => {
        return \`\`;  // Return your converted outlines
    },
    body: params => {
        return \`\`;  // Add your template text here
    }
}`};F("injection_created",{injection_type:"template"}),e(E),o&&o()},z=async w=>{const E=w.target.files;if(!E||E.length===0)return;const _=[];for(let O=0;O<E.length;O++){const M=E[O];if(M.name.endsWith(".js")){const N=await M.text(),V=M.name.replace(/\.js$/,"");_.push([b,V,N])}else if(b==="outline"&&M.name.endsWith(".svg")){const N=await M.text(),V=So(N),ee=M.name.replace(/\.svg$/,"");_.push([b,ee,V])}}_.length>0&&(F("injection_uploaded",{injection_type:b,source:"file",file_count:_.length}),await $(_,m.configInput||"")),w.target.value=""},U=async w=>{const E=w.target.files;if(!E||E.length===0)return;const _=[];for(let O=0;O<E.length;O++){const M=E[O];if(M.name.endsWith(".js")){const N=await M.text(),V=M.webkitRelativePath.split("/");V.shift();const ee=V.join("/").replace(/\.js$/,"");_.push([b,ee,N])}else if(b==="outline"&&M.name.endsWith(".svg")){const N=await M.text(),V=M.webkitRelativePath.split("/");V.shift();const ee=V.join("/").replace(/\.svg$/,""),Z=So(N);_.push([b,ee,Z])}}_.length>0&&(F("injection_uploaded",{injection_type:b,source:"folder",file_count:_.length}),await $(_,m.configInput||"")),w.target.value=""};return t.jsxs(Hs,{"data-testid":s,children:[j&&t.jsx(_t,{injectionName:j.name,injectionType:j.type,onResolve:C,onCancel:L,"data-testid":"conflict-resolution-dialog"}),t.jsx(mt,{children:"Custom Libraries"}),t.jsxs(Ks,{children:[t.jsx(Gt,{$active:v==="footprints",onClick:()=>{p("footprints"),y("footprint")},"data-testid":"tab-footprints",children:"Footprints"}),ue("outlines")&&t.jsx(Gt,{$active:v==="outlines",onClick:()=>{p("outlines"),y("outline")},"data-testid":"tab-outlines",children:"Outlines"}),ue("templates")&&t.jsx(Gt,{$active:v==="templates",onClick:()=>{p("templates"),y("template")},"data-testid":"tab-templates",children:"Templates"})]}),v==="footprints"&&t.jsxs(t.Fragment,{children:[a.map(w=>t.jsx(Bt,{injection:w,setInjectionToEdit:E=>{F("injection_editor_opened",{injection_type:E.type}),e(E),o&&o()},deleteInjection:n,previewKey:r.name,"data-testid":s&&`${s}-${w.name}`},w.key)),t.jsxs(Tt,{children:[t.jsx(Ye,{onClick:D,"data-testid":"add-footprint","aria-label":"Add new custom footprint",title:"Add footprint",children:t.jsx("span",{className:"material-symbols-outlined",children:"add"})}),t.jsx(Ae,{onClick:()=>{y("footprint"),setTimeout(()=>{var w;return(w=g.current)==null?void 0:w.click()},0)},"data-testid":"load-footprint-files","aria-label":"Load custom footprint files",title:"Load footprint files",children:t.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),t.jsx(Ae,{onClick:()=>{y("footprint"),setTimeout(()=>{var w;return(w=d.current)==null?void 0:w.click()},0)},"data-testid":"load-footprint-folder","aria-label":"Load custom footprint folder",title:"Load footprint folder",children:t.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),v==="outlines"&&ue("outlines")&&t.jsxs(t.Fragment,{children:[l.map(w=>t.jsx(Bt,{injection:w,setInjectionToEdit:E=>{F("injection_editor_opened",{injection_type:E.type}),e(E),o&&o()},deleteInjection:n,previewKey:r.name,"data-testid":s&&`${s}-${w.name}`},w.key)),t.jsxs(Tt,{children:[t.jsx(Ye,{onClick:P,"data-testid":"add-outline","aria-label":"Add new custom outline",title:"Add outline",children:t.jsx("span",{className:"material-symbols-outlined",children:"add"})}),t.jsx(Ae,{onClick:()=>{y("outline"),setTimeout(()=>{var w;return(w=g.current)==null?void 0:w.click()},0)},"data-testid":"load-outline-files","aria-label":"Load custom outline files",title:"Load outline files",children:t.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),t.jsx(Ae,{onClick:()=>{y("outline"),setTimeout(()=>{var w;return(w=d.current)==null?void 0:w.click()},0)},"data-testid":"load-outline-folder","aria-label":"Load custom outline folder",title:"Load outline folder",children:t.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),v==="templates"&&ue("templates")&&t.jsxs(t.Fragment,{children:[c.map(w=>t.jsx(Bt,{injection:w,setInjectionToEdit:E=>{F("injection_editor_opened",{injection_type:xr(E.type)}),e(E),o&&o()},deleteInjection:n,previewKey:r.name,"data-testid":s&&`${s}-${w.name}`},w.key)),t.jsxs(Tt,{children:[t.jsx(Ye,{onClick:I,"data-testid":"add-template","aria-label":"Add new custom template",title:"Add template",children:t.jsx("span",{className:"material-symbols-outlined",children:"add"})}),t.jsx(Ae,{onClick:()=>{y("template"),setTimeout(()=>{var w;return(w=g.current)==null?void 0:w.click()},0)},"data-testid":"load-template-files","aria-label":"Load custom template files",title:"Load template files",children:t.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),t.jsx(Ae,{onClick:()=>{y("template"),setTimeout(()=>{var w;return(w=d.current)==null?void 0:w.click()},0)},"data-testid":"load-template-folder","aria-label":"Load custom template folder",title:"Load template folder",children:t.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),t.jsx("input",{type:"file",ref:g,onChange:z,accept:b==="outline"?".js,.svg":".js",multiple:!0,style:{display:"none"}}),t.jsx("input",{type:"file",ref:h,onChange:U,accept:b==="outline"?".js,.svg":".js",style:{display:"none"}})]})},Js=u.img`
  filter: invert();
  -webkit-user-drag: none;
  -khtml-user-drag: none;
  -moz-user-drag: none;
  -o-user-drag: none;
  user-drag: none;
`,Ys=u(Qr.PanZoom)`
  overflow: hidden;
  height: 100%;

  &:focus-visible {
    outline: none;
  }
`,Xs=({svg:e,width:n,height:r,"aria-label":o,"data-testid":s})=>t.jsx(Ys,{enableBoundingBox:!0,minZoom:.8,maxZoom:5,"aria-label":o,"data-testid":s,children:t.jsx(Js,{width:n||"100%",height:r||"100%",src:`data:image/svg+xml;utf8,${encodeURIComponent(e)}`,alt:"Ergogen SVG Output preview",draggable:"false"})}),Vt=({content:e,language:n,className:r,height:o,options:s,"aria-label":a,"data-testid":l})=>t.jsx("div",{className:r,"aria-label":a,"data-testid":l,children:t.jsx(ei,{height:o||"80vh",language:n,value:e,theme:"ergogen-theme",options:s||{readOnly:!0}})}),Zs=f.lazy(()=>ur(()=>import("./PcbPreview-BI1R2Mfv.js"),__vite__mapDeps([0,1]))),Qs=f.lazy(()=>ur(()=>import("./StlPreview-BzITwcxS.js"),__vite__mapDeps([2,1,3,4,5]))),Lr=u.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: 100%;
  background-color: ${i.colors.background};
`,zr=u.img`
  width: 96px;
  height: 96px;
  opacity: 0.12;
  filter: grayscale(100%);
  -webkit-user-drag: none;
  user-drag: none;
`,ea=u.span`
  color: ${i.colors.textDarkest};
  font-size: ${i.fontSizes.sm};
  margin-top: 1rem;
  font-family: ${i.fonts.body};
  user-select: none;
`,Eo=()=>t.jsxs(Lr,{children:[t.jsx(zr,{src:"/ergogen.png",alt:"Ergogen Logo",draggable:"false"}),t.jsx(ea,{children:"Loading preview..."})]}),ta=({previewExtension:e,previewContent:n,previewKey:r,width:o="100%",height:s="100%",className:a,"data-testid":l,"aria-label":c})=>{if(!n||typeof n=="string"&&n===""||n instanceof ArrayBuffer&&n.byteLength===0||ArrayBuffer.isView(n)&&n.byteLength===0)return t.jsx(Lr,{className:a,"data-testid":l,"aria-label":c,children:t.jsx(zr,{src:"/ergogen.png",alt:"Ergogen Logo",draggable:"false"})});const d=h=>{switch(h){case"svg":return t.jsx(Xs,{svg:n,width:o,height:s,"aria-label":c||`SVG preview for ${r}`,"data-testid":l&&`${l}-svg`});case"yaml":return t.jsx(Vt,{language:"yaml",content:n,"aria-label":c||`YAML preview for ${r}`,"data-testid":l&&`${l}-yaml`});case"txt":return t.jsx(Vt,{language:"text",content:n,"aria-label":c||`Text preview for ${r}`,"data-testid":l&&`${l}-txt`});case"jscad":return t.jsx(Vt,{language:"javascript",content:n,"aria-label":c||`JSCAD code preview for ${r}`,"data-testid":l&&`${l}-jscad-text`});case"kicad_pcb":return t.jsx(f.Suspense,{fallback:t.jsx(Eo,{}),children:t.jsx(Zs,{pcb:n,previewKey:r,"aria-label":c||`PCB preview for ${r}`,"data-testid":l&&`${l}-pcb`},r)});case"stl":return t.jsx(f.Suspense,{fallback:t.jsx(Eo,{}),children:t.jsx(Qs,{stl:n,"aria-label":c||`STL preview for ${r}`,"data-testid":l&&`${l}-stl`})});default:return"No preview available"}};return t.jsx("div",{className:a,"data-testid":l,"aria-label":c,children:d(e)})},Ht=({children:e,initialWidth:n=300,minWidth:r=10,maxWidth:o="100%",side:s="left",style:a,"data-testid":l})=>{const[c,g]=f.useState(n),d=f.useRef(!1),h=f.useRef(0),m=f.useRef(n),b=f.useRef(null),y=p=>{if(typeof p=="string"&&p.includes("%")){const j=parseFloat(p)/100;return window.innerWidth*j}else return typeof p=="string"&&p.includes("px")?parseFloat(p):typeof p=="number"?p:1/0};f.useEffect(()=>{const p=L=>{if(!d.current)return;const A=s==="left"?L.clientX-h.current:h.current-L.clientX,D=m.current+A,P=y(o),I=Math.max(r,Math.min(D,P));g(I)},j=()=>{d.current&&(d.current=!1,document.body.style.cursor="",document.body.style.userSelect="")},$=L=>{if(!d.current)return;L.preventDefault();const A=L.touches[0],D=s==="left"?A.clientX-h.current:h.current-A.clientX,P=m.current+D,I=y(o),z=Math.max(r,Math.min(P,I));g(z)},C=()=>{d.current&&(d.current=!1,document.body.style.cursor="",document.body.style.userSelect="")};return window.addEventListener("mousemove",p),window.addEventListener("mouseup",j),window.addEventListener("touchmove",$,{passive:!1}),window.addEventListener("touchend",C),()=>{window.removeEventListener("mousemove",p),window.removeEventListener("mouseup",j),window.removeEventListener("touchmove",$),window.removeEventListener("touchend",C)}},[r,o,s]);const v=p=>{p.preventDefault(),p.stopPropagation(),d.current=!0,m.current=c,"touches"in p?h.current=p.touches[0].clientX:h.current=p.clientX,document.body.style.cursor="col-resize",document.body.style.userSelect="none"};return t.jsxs(na,{ref:b,$side:s,style:{width:`${c}px`,...a},"data-testid":l,children:[e,t.jsx(oa,{$side:s,onMouseDown:v,onTouchStart:v,"data-testid":l&&`${l}-resize-handle`})]})},na=u.div`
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
`,oa=u.div`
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
    background-color: color-mix(in srgb, #e6e1ff 10%, transparent);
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
`,ln=(e,n)=>{if(n===null)return null;if(e==="")return n;if(typeof n!="object")return;const r=e.split("."),o=r[0],s=r.slice(1).join(".");return Object.prototype.hasOwnProperty.call(n,o)?ln(s,n[o]):void 0},ra=new Map([["raw","raw"],["canonical","canonical"],["demo.svg","demo"],["points","points"],["units","units"]]),ia=[["outlines.","outline"],["cases.","case"],["pcbs.","pcb"]],sa=e=>{var n;return ra.get(e)??((n=ia.find(([r])=>e.startsWith(r)))==null?void 0:n[1])??"other"},aa=(e,n,r,o="")=>{let s=n,a=r,l=null;e&&(l=ln(s,e),l===void 0&&s!=="demo.svg"&&(s="demo.svg",a="svg",l=ln(s,e)));let c="";switch(a){case"svg":case"kicad_pcb":c=typeof l=="string"?l:"";break;case"stl":c=typeof l=="string"||l instanceof ArrayBuffer||ArrayBuffer.isView(l)?l:"";break;case"jscad":c=typeof(l==null?void 0:l.jscad)=="string"?l.jscad:"";break;case"yaml":c=ge.dump(l);break;case"txt":c=o;break;default:c=""}return{key:s,extension:a,content:c}};function Rr(){if(typeof navigator<"u"){if("userAgentData"in navigator&&navigator.userAgentData){const e=navigator.userAgentData;if(e.platform&&/mac/i.test(e.platform))return!0}if(/Mac|iPhone|iPad|iPod/i.test(navigator.userAgent))return!0}return!1}const la=u.input.attrs(e=>({type:"text",$size:e.$size||"0.5em"}))`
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
`,ca=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`,da=u.label`
  display: flex;
  flex-direction: column;
  flex: 1;
  cursor: ${e=>e.$disabled?"not-allowed":"pointer"};
  user-select: none;
  text-align: left;
`,ua=u.span`
  color: ${i.colors.text};
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
`,pa=u.span`
  color: ${i.colors.textDarker};
  font-size: ${i.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,fa=u.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,ha=u.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: ${e=>e.$disabled?"not-allowed":"pointer"};
  opacity: ${e=>e.$disabled?.5:1};
`,ga=u.input`
  opacity: 0;
  width: 0;
  height: 0;
`,ma=u.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?i.colors.accent:i.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,ba=u.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?"18px":"2px"};
  width: 16px;
  height: 16px;
  background-color: ${i.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,De=({optionId:e,label:n,description:r,setSelected:o,checked:s,disabled:a=!1,"aria-label":l})=>t.jsxs(ca,{children:[t.jsxs(da,{htmlFor:e,$disabled:a,children:[t.jsx(ua,{children:n}),r&&t.jsx(pa,{children:r})]}),t.jsx(fa,{children:t.jsxs(ha,{$disabled:a,htmlFor:e,children:[t.jsx(ga,{type:"checkbox",id:e,checked:s,disabled:a,onChange:c=>o(c.target.checked),"data-testid":`option-${e}`,"aria-label":l}),t.jsx(ma,{$checked:s}),t.jsx(ba,{$checked:s})]})})]}),Ue=u.button`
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
`,at=u.h4`
  font-size: ${i.fontSizes.sm};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.textDarker};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 1.5rem 0.5rem 0.5rem 0.5rem;

  &:first-of-type {
    margin-top: 0.5rem;
  }
`,lt=u.div`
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
`,wa=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`,xa=u.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  user-select: none;
  text-align: left;
`,ya=u.span`
  color: ${i.colors.text};
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
`,cn=u.span`
  color: ${i.colors.textDarker};
  font-size: ${i.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,ka=u(cn)`
  color: ${i.colors.warningDark};
`,_a=u.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,va=({isAvailable:e,isInstalled:n,isInstalling:r,onInstall:o})=>{let s,a;return n?(s=t.jsx(cn,{children:"The application is installed and available offline."}),a=t.jsx(fe,{size:"sm",disabled:!0,"data-testid":"pwa-installed-button",children:"Installed"})):e?(s=t.jsx(cn,{children:"Install the app locally to access it offline without network connectivity."}),r?a=t.jsx(fe,{size:"sm",disabled:!0,"data-testid":"pwa-installing-button",children:"Installing..."}):a=t.jsx(fe,{size:"sm",onClick:o,"data-testid":"pwa-install-button",children:"Install App"})):(s=t.jsx(ka,{children:"PWA installation is not supported by your browser or environment."}),a=t.jsx(fe,{size:"sm",disabled:!0,"data-testid":"pwa-unavailable-button",children:"Unavailable"})),t.jsxs(wa,{children:[t.jsxs(xa,{children:[t.jsx(ya,{children:"Offline App"}),s]}),t.jsx(_a,{children:a})]})},ja=(e,n,r,o)=>{const s={config:e,...n&&n.length>0?{injections:n}:{},guiVersion:jt.version,ergogenVersion:xn("github:ceoloide/ergogen#v4.3.0")},a=JSON.stringify(s);return sr.compressToEncodedURIComponent(a)},$a=()=>new URLSearchParams(window.location.search).get("debug")!==null,Ca=e=>{var r;const n=$a();try{const o=sr.decompressFromEncodedURIComponent(e);if(!o)return console.error("[Share] DECODE_ERROR: Failed to decompress encoded string"),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. The encoded data could not be decompressed."};let s;try{s=JSON.parse(o)}catch(l){return console.error("[Share] DECODE_ERROR: Failed to parse decompressed JSON",{parseError:l,decompressedLength:o.length,decompressedPreview:o.substring(0,100)}),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. The decompressed data is not valid JSON."}}if(!s||typeof s!="object"||!("config"in s)||typeof s.config!="string")return console.error("[Share] VALIDATION_ERROR: Invalid object structure",{parsed:s,hasConfig:s&&typeof s=="object"&&"config"in s,configType:s&&typeof s=="object"&&"config"in s?typeof s.config:"N/A"}),{success:!1,error:"VALIDATION_ERROR",message:"The shared configuration link does not contain a valid configuration. The decoded data is missing required fields or has an invalid structure."};const a=s;return(!a.guiVersion||typeof a.guiVersion!="string")&&(a.guiVersion="0.9.0"),(!a.ergogenVersion||typeof a.ergogenVersion!="string")&&(a.ergogenVersion="github:ergogen/ergogen#v4.2.1"),"injections"in a&&a.injections!==void 0&&(!Array.isArray(a.injections)||!a.injections.every(l=>Array.isArray(l)&&l.length===3&&typeof l[0]=="string"&&typeof l[1]=="string"&&typeof l[2]=="string"))?(console.error("[Share] VALIDATION_ERROR: Invalid injections structure",{injections:a.injections,isArray:Array.isArray(a.injections)}),{success:!1,error:"VALIDATION_ERROR",message:"The shared configuration link contains invalid injections data. Injections must be an array of [type, name, content] tuples."}):(n&&console.log("[Share] DEBUG: Decoded configuration object",{configLength:a.config.length,hasInjections:a.injections!==void 0,injectionsCount:((r=a.injections)==null?void 0:r.length)??0,fullObject:a}),{success:!0,config:a})}catch(o){return console.error("[Share] DECODE_ERROR: Unexpected error during decoding",{error:o,errorMessage:o instanceof Error?o.message:String(o),errorStack:o instanceof Error?o.stack:void 0}),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. An unexpected error occurred while decoding."}}},Sa=e=>{const{config:n,injections:r,canonical:o}=e;let s=r;if(o&&r&&r.length>0){const g=Dr(o);s=Ea(r,g)}const a=s&&s.length>0?s:void 0,l=ja(n,a);return`${window.location.origin+window.location.pathname}#${l}`},Ar=()=>{const e=window.location.hash;if(!e||e.length<=1)return null;const n=e.substring(1);return Ca(n)},Dr=e=>{const n=new Set,r=new Set,o=new Set;if(!e||typeof e!="object")return{footprints:n,templates:r,outlines:o};const s=e;if(s.pcbs&&typeof s.pcbs=="object"){for(const a of Object.values(s.pcbs))if(!(!a||typeof a!="object")&&(typeof a.template=="string"&&r.add(a.template),a.footprints&&typeof a.footprints=="object"))for(const l of Object.values(a.footprints))l&&typeof l.what=="string"&&n.add(l.what)}if(s.outlines&&typeof s.outlines=="object")for(const a of Object.values(s.outlines)){if(!a||typeof a!="object")continue;const l=Array.isArray(a)?a:Object.values(a);for(const c of l){const g=c;g&&typeof g.what=="string"&&o.add(g.what)}}return{footprints:n,templates:r,outlines:o}},Ea=(e,n)=>!e||e.length===0?[]:e.filter(r=>{const[o,s]=r;return o==="footprint"?n.footprints.has(s):o==="template"?n.templates.has(s):o==="outline"?n.outlines.has(s):!0}),Io=async(e,n,r,o)=>{try{await navigator.clipboard.writeText(e),n(!0),o==null||o(),r.current&&clearTimeout(r.current),r.current=setTimeout(()=>{n(!1)},2500)}catch(s){console.error("Failed to copy shareable URI to clipboard:",s);try{const a=document.createElement("textarea");a.value=e,a.style.position="fixed",a.style.opacity="0",document.body.appendChild(a),a.select();const l=document.execCommand("copy");if(document.body.removeChild(a),!l){console.error("Fallback copy method was rejected by the browser.");return}n(!0),o==null||o(),r.current&&clearTimeout(r.current),r.current=setTimeout(()=>{n(!1)},2500)}catch(a){console.error("Fallback copy method also failed:",a)}}},Nr=({config:e,injections:n,onClose:r,"data-testid":o})=>{const s=ar.useMemo(()=>n||[],[n]),[a,l]=f.useState(1),[c,g]=f.useState(!0),[d,h]=f.useState(!1),[m,b]=f.useState(null),[y,v]=f.useState(""),[p,j]=f.useState([]),[$,C]=f.useState(!1),[L,A]=f.useState(!1),D=f.useRef(null),P=f.useRef(null);f.useEffect(()=>{if(!c||$||s.length===0||a!==1)return;let _=!0;h(!0),b(null);const O=bn();if(!O){b("Could not initialize background worker."),h(!1);return}return O.onmessage=M=>{var V;if(!_)return;const N=M.data;if(N.type==="success"){const ee=(V=N.results)==null?void 0:V.canonical,{footprints:Z,templates:B,outlines:T}=Dr(ee),W=s.map(([H,te,K])=>{let k;return H==="footprint"?k=Z.has(te):H==="template"?k=B.has(te):H==="outline"?k=T.has(te):k=!0,{type:H,name:te,content:K,checked:k,isEligible:k}}).filter(H=>H.isEligible).map(({type:H,name:te,content:K,checked:k})=>({type:H,name:te,content:K,checked:k}));j(W),C(!0)}else N.type==="error"&&b(N.error||"Failed to analyze configuration.");h(!1),O.terminate()},O.onerror=()=>{_&&(b("Worker encountered an error during analysis."),h(!1),O.terminate())},O.postMessage({type:"generate",inputConfig:e,injectionInput:s,requestId:`share-analysis-${Date.now()}`,options:{debug:!0}}),()=>{_=!1,O.terminate()}},[c,$,s,e,a]);const I=f.useRef(0);I.current=c?p.filter(_=>_.checked).length:0;const z=f.useCallback(_=>{F("share_link_copied",{has_injections:I.current>0,injections_count:I.current,source:_})},[]);f.useEffect(()=>{a===2&&y&&Io(y,A,P,()=>{z("auto")})},[y,a,z]),f.useEffect(()=>{const _=O=>{O.key==="Escape"&&r()};return window.addEventListener("keydown",_),()=>{window.removeEventListener("keydown",_)}},[r]),f.useEffect(()=>{a===2&&D.current&&(D.current.focus(),D.current.select())},[a]),f.useEffect(()=>{const _=P;return()=>{_.current&&clearTimeout(_.current)}},[]);const U=_=>{j(O=>O.map((M,N)=>N===_?{...M,checked:!M.checked}:M))},w=()=>{const _=c?p.filter(N=>N.checked):[],O=_.length>0?_.map(N=>[N.type,N.name,N.content]):void 0,M=Sa({config:e,injections:O});v(M),l(2)},E=()=>{Io(y,A,P,()=>{z("button")})};return t.jsx(Ia,{"data-testid":o,onClick:_=>{_.target===_.currentTarget&&r()},children:t.jsxs(Pa,{"data-testid":o&&`${o}-box`,onClick:_=>_.stopPropagation(),children:[t.jsx(La,{onClick:r,"data-testid":o&&`${o}-close`,"aria-label":"Close dialog",children:t.jsx("span",{className:"material-symbols-outlined",children:"close"})}),a===1?t.jsxs(t.Fragment,{children:[t.jsx(Po,{children:"Share Configuration"}),t.jsx(Lo,{children:"Configure what content should be included when sharing your keyboard design."}),t.jsx(za,{children:t.jsxs(Ra,{htmlFor:"include-libraries-toggle",children:[t.jsx(Aa,{id:"include-libraries-toggle",type:"checkbox",checked:c,onChange:_=>{const O=_.target.checked;g(O),O||(h(!1),b(null))},"aria-label":"Include custom libraries"}),t.jsx(Da,{$checked:c}),t.jsx("span",{children:"Include custom libraries"})]})}),c&&t.jsxs(t.Fragment,{children:[d&&t.jsxs(Na,{children:[t.jsx(Ua,{}),t.jsx("span",{children:"Analyzing configuration..."})]}),m&&t.jsx(Wa,{children:m}),!d&&!m&&s.length===0&&t.jsx(zo,{children:"No custom libraries loaded."}),!d&&!m&&s.length>0&&p.length===0&&t.jsx(zo,{children:"No custom footprints or libraries are used in this configuration."}),!d&&!m&&p.length>0&&t.jsx(Oa,{children:p.map((_,O)=>t.jsxs(Fa,{children:[t.jsx(Ma,{id:`injection-${_.name}`,type:"checkbox",checked:_.checked,onChange:()=>U(O),"aria-label":_.name}),t.jsx(Ta,{$type:_.type,children:_.type}),t.jsx(Ba,{htmlFor:`injection-${_.name}`,children:_.name})]},`${_.type}-${_.name}`))})]}),t.jsx(Ro,{children:t.jsx(Ga,{onClick:w,disabled:d,children:"Share"})})]}):t.jsxs(t.Fragment,{children:[t.jsx(Po,{children:"Shareable Configuration Link"}),t.jsx(Lo,{children:"Share this link with others to let them view and use your keyboard configuration, including all of your custom footprints."}),t.jsxs(Va,{children:[t.jsx(Ha,{ref:D,type:"text",value:y,readOnly:!0,"data-testid":o&&`${o}-input`,"aria-label":"Share link"}),t.jsx(Ro,{children:t.jsxs(Ka,{onClick:E,"data-testid":o&&`${o}-copy`,"aria-label":L?"Link copied":"Copy link",children:[t.jsx("span",{className:"material-symbols-outlined",children:L?"check":"content_copy"}),L?"Link copied":"Copy link"]})})]})]})]})})},Ia=u.div`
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
`,Pa=u.div`
  background-color: ${i.colors.backgroundLight};
  border: 1px solid ${i.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 600px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  position: relative;
`,La=u.button`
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
`,Po=u.h2`
  margin: 0 0 1rem 0;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.text};
  padding-right: 3rem;
`,Lo=u.p`
  margin: 0 0 1.5rem 0;
  font-size: ${i.fontSizes.base};
  color: ${i.colors.textDark};
  line-height: 1.5;
`,za=u.div`
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
`,Ra=u.label`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  user-select: none;
  font-family: ${i.fonts.body};
  font-size: ${i.fontSizes.base};
  color: ${i.colors.text};
`,Aa=u.input`
  opacity: 0;
  width: 0;
  height: 0;
  position: absolute;
`,Da=u.span`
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
`,Na=u.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 1.5rem 0;
  color: ${i.colors.textDark};
`,Ua=u.div`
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
`,Wa=u.p`
  color: ${i.colors.error};
  font-size: ${i.fontSizes.sm};
  margin: 1rem 0;
  padding: 0.75rem;
  background-color: ${i.colors.errorDark}22;
  border: 1px solid ${i.colors.error};
  border-radius: 6px;
`,zo=u.p`
  color: ${i.colors.textDarker};
  font-size: ${i.fontSizes.sm};
  margin: 1rem 0;
  font-style: italic;
`,Oa=u.div`
  max-height: 200px;
  overflow-y: auto;
  border: 1px solid ${i.colors.border};
  border-radius: 6px;
  background-color: ${i.colors.backgroundLighter};
  margin: 1rem 0 1.5rem 0;
  padding: 0.5rem;
`,Fa=u.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem;
  border-radius: 4px;
  transition: background-color 0.15s ease;

  &:hover {
    background-color: ${i.colors.backgroundLight};
  }
`,Ma=u.input`
  cursor: pointer;
  width: 16px;
  height: 16px;
  accent-color: ${i.colors.accent};
`,Ba=u.label`
  cursor: pointer;
  flex: 1;
  color: ${i.colors.text};
  font-size: ${i.fontSizes.sm};
  user-select: none;
`,Ta=u.span`
  font-size: ${i.fontSizes.xs};
  font-weight: ${i.fontWeights.bold};
  padding: 2px 6px;
  border-radius: 4px;
  text-transform: uppercase;
  color: ${i.colors.white};
  background-color: ${e=>{switch(e.$type){case"footprint":return"#007bff";case"outline":return"#e83e8c";case"template":return"#fd7e14";default:return i.colors.border}}};
`,Ga=u.button`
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
`,Va=u.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: stretch;
`,Ro=u.div`
  display: flex;
  justify-content: center;
  width: 100%;

  @media (min-width: 500px) {
    width: auto;
  }
`,Ha=u.input`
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
`,Ka=u.button`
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
`,qa=e=>e.replace(/[/\\?%*:|"<>]/g,"_")||"Untitled",Ao=(e,n)=>{const r=qa(n);let o=r,s=1;for(;e.has(o);)o=`${r}_${s}`,s++;return e.add(o),o},dn=(e,n)=>{const r=new Map;for(const o of n){const[s,a,l]=o;let c="footprints";s==="outline"?c="outlines":s==="template"&&(c="templates");const g=e.folder(c);if(g){const d=a.split("/"),h=d.pop();let m=g,b=c;for(const y of d){const v=`${b}/${y}`;let p=r.get(v);p||(p=m.folder(y)||m,r.set(v,p)),m=p,b=v}h&&m.file(`${h}.js`,l)}}},Ur=(e,n,r,o,s)=>{var a;if((a=r.demo)!=null&&a.svg&&e.file("demo.svg",r.demo.svg),r.outlines){let l=null;for(const[c,g]of Object.entries(r.outlines))(o||!c.startsWith("_"))&&(g.dxf||g.svg)&&(l||(l=e.folder("outlines")),l&&(g.dxf&&l.file(`${c}.dxf`,g.dxf),g.svg&&l.file(`${c}.svg`,g.svg)))}if(r.pcbs&&Object.keys(r.pcbs).length>0){const l=e.folder("pcbs");if(l)for(const[c,g]of Object.entries(r.pcbs)){const d=c.endsWith(".kicad_pcb")?c:`${c}.kicad_pcb`;l.file(d,g)}}if(r.cases){let l=null;for(const[c,g]of Object.entries(r.cases)){const d=!!g.jscad,h=s&&!!g.stl;(d||h)&&(l||(l=e.folder("cases")),l&&(g.jscad&&l.file(`${c}.jscad`,g.jscad),h&&g.stl&&l.file(`${c}.stl`,g.stl)))}}if(o){const l=e.folder("debug");if(l){l.file("raw.txt",n);for(const[c,g]of Object.entries(r))["canonical","points","units"].includes(c)&&l.file(`${c}.yaml`,JSON.stringify(g,null,2))}}},un=async(e,n)=>{const r=await e.generateAsync({type:"blob",compression:"DEFLATE",compressionOptions:{level:9}}),o=new Date().toISOString().replace(/[:.]/g,"-").split("T")[0];ti.saveAs(r,`${n}-${o}.zip`)},Wr=async(e,n,r,o,s)=>{const a=new mn;a.file("config.yaml",n);const l=a.folder("outputs");l&&Ur(l,n,e,o,s),r&&r.length>0&&dn(a,r),await un(a,"ergogen")},Ja=u.span`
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
`;function Ya(){return t.jsx(t.Fragment,{children:t.jsxs("span",{children:[Rr()?"⌘":"Ctrl"," ⏎"]})})}const Xa=u.div`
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
`,Za=u.div`
  flex-grow: 1;
`,Do=u(Ue)`
  display: none;

  @media (max-width: 475px) {
    display: flex;
  }
`,Qa=u.button`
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
`,No=u.div`
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  width: 100%;
  flex-grow: 1;
`,el=u.div`
  display: flex;
  gap: 10px;
  align-items: stretch;
  padding: 10px;

  @media (max-width: 639px) {
    display: none;
  }
`,tl=u.div`
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  height: 100%;
  overflow: hidden;
  padding: 0;
`,Uo=u(ta)`
  height: 100%;
`,nl=u.div`
  height: 100%;
  overflow-y: auto;
`,ol=u(gs)`
  position: relative;
  flex-grow: 1;
  min-height: 0;
`,rl=u.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
`,il=u.div`
  height: 100%;
  overflow-y: auto;
  padding: 0.5rem;

  @media (min-width: 640px) {
    padding: 1rem;
  }
`,sl=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (min-width: 640px) {
    display: none;
  }
`,al=u.button`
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
`,Wo=u.div`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100%;
  display: flex;
  flex-direction: row;

  @media (max-width: 639px) {
    width: ${e=>e.$fullWidth?"100%":"auto"};
  }
`,Oo=u.div`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100%;
`,ll=u.div`
  display: flex;
  height: 100%;
  min-height: 0;
  width: 100%;
`,cl=({pwaState:e})=>{const n=()=>Math.max(200,window.innerWidth*.33),r=()=>Math.max(150,window.innerWidth*.15),o=()=>Math.max(350,window.innerWidth*.15),[s,a]=f.useState({key:"demo.svg",extension:"svg",content:""}),[l,c]=f.useState(!1),g=w=>{a(w),p!=null&&p.showConfig||p==null||p.setShowDownloads(!1)},[d,h]=f.useState({key:-1,type:"",name:"",content:""}),[m,b]=f.useState(!1),[y,v]=f.useState(window.innerWidth<=639),p=ve(),j=!0;f.useEffect(()=>{const w=()=>{v(window.innerWidth<=639)};return window.addEventListener("resize",w),()=>window.removeEventListener("resize",w)},[]),ni(Rr()?"meta+enter":"ctrl+enter",w=>{var E,_;(_=(E=w==null?void 0:w.target)==null?void 0:E.closest)!=null&&_.call(E,".monaco-editor")||p&&(F("shortcut_used",{action:"generate"}),p.generateNow(an(p),p.injectionInput,{pointsonly:!1,isManual:!0}))},{enableOnFormTags:!0,preventDefault:!0,ignoreEventWhen:w=>{var E,_;return!!((_=(E=w.target)==null?void 0:E.closest)!=null&&_.call(E,".monaco-editor"))}}),f.useEffect(()=>{if(d.key===-1||d.name===""||d.content==="")return;const w=[d.type,d.name,d.content];let E=[];Array.isArray(p==null?void 0:p.injectionInput)&&(E=[...p.injectionInput]);const _=E.length;if(_===0||_===d.key)E.push(w),h({...d,key:_});else{const O=E[d.key];if(O[0]===d.type&&O[1]===d.name&&O[2]===d.content)return;E=E.map((M,N)=>N===d.key?w:M)}p==null||p.setInjectionInput(E)},[p,d]);const $=an(p),C=aa(p==null?void 0:p.results,s.key,s.extension,$),L=f.useRef(null),A=!!(p!=null&&p.results);if(f.useEffect(()=>{if(!A){L.current=null;return}if(!C.key||!C.extension)return;const w=`${C.key}|${C.extension}`;L.current!==w&&(L.current=w,F("preview_loaded",{preview_type:C.extension,preview_kind:sa(C.key)}))},[C.key,C.extension,A]),!p)return null;const D=w=>{const E={...d,name:w.target.value};h(E)},P=w=>{if(!Array.isArray(p==null?void 0:p.injectionInput))return;F("injection_deleted",{injection_type:xr(w.type)});const E=[...p.injectionInput].filter((_,O)=>O!==w.key);if(p.setInjectionInput(E),d.key===w.key)h({key:-1,type:"",name:"",content:""});else if(d.key>=w.key){const _={...d,key:d.key-1};h(_)}},I=()=>{var O;const w=((O=p.getRealtimeConfigInput)==null?void 0:O.call(p))??p.configInput;if(w===void 0)return;F("download_button_clicked",{download_type:"yaml",source:"editor"});const E=document.createElement("a"),_=new Blob([w],{type:"text/yaml"});E.href=URL.createObjectURL(_),E.download="config.yaml",document.body.appendChild(E),E.click(),URL.revokeObjectURL(E.href),document.body.removeChild(E)},z=()=>{var w,E;$&&(F("share_button_clicked",{has_injections:!!((w=p.injectionInput)!=null&&w.length),injections_count:((E=p.injectionInput)==null?void 0:E.length)||0,source:"subheader"}),c(!0))},U=()=>{var w,E,_;!p.results||!$||p.isGenerating||p.isJscadConverting||(F("archive_single_downloaded",{has_injections:!!((w=p.injectionInput)!=null&&w.length),injections_count:((E=p.injectionInput)==null?void 0:E.length)||0,stored_configs_count:((_=p.configs)==null?void 0:_.length)||0,source:"subheader"}),Wr(p.results,$,p.injectionInput,p.debug,p.stlPreview))};return t.jsxs(t.Fragment,{children:[l&&t.jsx(Nr,{config:$,injections:p.injectionInput||[],onClose:()=>c(!1)}),t.jsxs(tl,{children:[!p.showSettings&&t.jsxs(Xa,{children:[t.jsx(Ue,{className:p.showConfig?"active":"",onClick:()=>p.setShowConfig(!0),"aria-label":"Show configuration panel","data-testid":"mobile-config-button",children:"Config"}),t.jsx(Ue,{className:p.showConfig?"":"active",onClick:()=>p.setShowConfig(!1),"aria-label":"Show outputs panel","data-testid":"mobile-outputs-button",children:"Outputs"}),t.jsx(Za,{}),p.showConfig&&t.jsxs(t.Fragment,{children:[t.jsx(Qa,{onClick:()=>p.generateNow($,p.injectionInput,{pointsonly:!1,isManual:!0}),"aria-label":"Generate configuration","data-testid":"mobile-generate-button",children:t.jsx("span",{className:"material-symbols-outlined",children:"refresh"})}),t.jsx(Do,{onClick:z,disabled:!$,"aria-label":"Share configuration","data-testid":"mobile-share-button",children:t.jsx("span",{className:"material-symbols-outlined",children:"share"})}),t.jsx(Ue,{onClick:I,"aria-label":"Download configuration","data-testid":"mobile-download-button",children:t.jsx("span",{className:"material-symbols-outlined",children:"download"})})]}),!p.showConfig&&t.jsxs(t.Fragment,{children:[t.jsx(Do,{onClick:U,disabled:p.isGenerating||p.isJscadConverting,"aria-label":"Download archive of all generated files","data-testid":"mobile-download-outputs-button",children:t.jsx("span",{className:"material-symbols-outlined",children:"archive"})}),t.jsx(Ue,{onClick:()=>p.setShowDownloads(!p.showDownloads),"aria-label":p.showDownloads?"Hide downloads panel":"Show downloads panel","data-testid":"mobile-downloads-toggle-button",children:t.jsx("span",{className:"material-symbols-outlined",children:p.showDownloads?"expand_content":"collapse_content"})})]})]}),t.jsx(ll,{children:p.showSettings?t.jsxs(t.Fragment,{children:[t.jsx(Ht,{initialWidth:o(),minWidth:150,maxWidth:"70%",side:"left","data-testid":"settings-panel",style:{display:m&&y?"none":void 0},children:t.jsxs(il,{children:[t.jsxs(rl,{children:[t.jsx(at,{children:"General"}),t.jsxs(lt,{children:[t.jsx(De,{optionId:"autogen",label:"Auto-generate",description:"Automatically generate new outputs and update previews on changes.",setSelected:p.setAutoGen,checked:p.autoGen,"aria-label":"Enable auto-generate"}),t.jsx(De,{optionId:"autogen3d",label:"Auto-generate PCB & 3D",description:"Build 3D models and PCB files during generation (can be slow).",setSelected:p.setAutoGen3D,checked:p.autoGen3D,"aria-label":"Enable auto-generate PCB and 3D (slow)"}),t.jsx(De,{optionId:"debug",label:"Debug",description:"Include debug files in the outputs.",setSelected:p.setDebug,checked:p.debug,"aria-label":"Enable debug mode"})]}),t.jsx(at,{children:"Previews (Experimental)"}),t.jsxs(lt,{children:[t.jsx(De,{optionId:"kicanvasPreview",label:"KiCad Preview",description:"Render interactive PCB layouts using KiCanvas.",setSelected:p.setKicanvasPreview,checked:p.kicanvasPreview,"aria-label":"Enable KiCad preview (experimental)"}),t.jsx(De,{optionId:"stlPreview",label:"STL Preview",description:"Render 3D preview of generated cases.",setSelected:p.setStlPreview,checked:p.stlPreview,"aria-label":"Enable STL preview (experimental)"})]}),t.jsx(at,{children:"Privacy"}),t.jsx(lt,{children:t.jsx(De,{optionId:"sendUsageMetrics",label:"Send Usage Metrics",description:j?"Help improve Ergogen Web UI by sharing anonymous usage statistics.":"Unavailable: this copy of Ergogen Web UI was built without an analytics tag ID, so no usage statistics are sent.",setSelected:p.setSendUsageMetrics,checked:j&&p.sendUsageMetrics,disabled:!j,"aria-label":"Send usage metrics"})}),e&&t.jsxs(t.Fragment,{children:[t.jsx(at,{children:"Offline"}),t.jsx(lt,{children:t.jsx(va,{isAvailable:e.isAvailable,isInstalled:e.isInstalled,isInstalling:e.isInstalling,onInstall:e.onInstall})})]})]}),t.jsx(qs,{setInjectionToEdit:h,deleteInjection:P,injectionToEdit:d,onInjectionSelect:()=>b(!0),"data-testid":"injections-container"})]})}),t.jsx(Wo,{$fullWidth:m&&y,children:t.jsxs(No,{children:[y&&t.jsxs(sl,{children:[t.jsxs(mt,{as:"h4",style:{marginTop:0},children:[d.type?d.type.charAt(0).toUpperCase()+d.type.slice(1):"Footprint"," ","name"]}),t.jsx(al,{onClick:()=>{b(!1),h({key:-1,type:"",name:"",content:""})},"aria-label":"Close editor","data-testid":"mobile-editor-close",children:t.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),!y&&t.jsxs(mt,{as:"h4",children:[d.type?d.type.charAt(0).toUpperCase()+d.type.slice(1):"Footprint"," ","name"]}),t.jsx(la,{value:d.name,onChange:D,disabled:d.key===-1,"aria-label":`${d.type?d.type.charAt(0).toUpperCase()+d.type.slice(1):"Footprint"} name`,"data-testid":"footprint-name-input"}),t.jsxs(mt,{as:"h4",children:[d.type?d.type.charAt(0).toUpperCase()+d.type.slice(1):"Footprint"," ","code"]}),t.jsx(ms,{injection:d,setInjection:h,options:{readOnly:d.key===-1}})]})})]}):t.jsxs(t.Fragment,{children:[p.showConfig&&t.jsx(Ht,{initialWidth:n(),minWidth:250,maxWidth:"60%",side:"left","data-testid":"config-panel",children:t.jsxs(No,{children:[t.jsx(ol,{"data-testid":"config-editor"}),t.jsxs(el,{children:[t.jsx(Ye,{onClick:()=>p.generateNow($,p.injectionInput,{pointsonly:!1,isManual:!0}),"aria-label":"Generate configuration","data-testid":"generate-button",children:t.jsxs("span",{style:{display:"flex",alignItems:"center",width:"100%",justifyContent:"center"},children:[t.jsx("span",{children:"Generate"}),t.jsx(Ja,{children:Ya()})]})}),t.jsx(Ue,{onClick:I,"aria-label":"Download configuration","data-testid":"download-config-button",children:t.jsx("span",{className:"material-symbols-outlined",children:"download"})})]})]})}),t.jsx(Wo,{$fullWidth:!p.showConfig,children:p.showDownloads?t.jsxs(t.Fragment,{children:[t.jsx(Oo,{children:t.jsx(Uo,{"data-testid":`${C.key}-file-preview`,previewExtension:C.extension,previewKey:`${C.key}-${p.resultsVersion}`,previewContent:C.content})}),t.jsx(Ht,{initialWidth:r(),minWidth:105,maxWidth:"30%",side:"right","data-testid":"downloads-panel",children:t.jsx(nl,{children:t.jsx(Es,{setPreview:g,previewKey:C.key,"data-testid":"downloads-container"})})})]}):t.jsx(Oo,{children:t.jsx(Uo,{"data-testid":`${C.key}-file-preview`,previewExtension:C.extension,previewKey:`${C.key}-${p.resultsVersion}`,previewContent:C.content})})})]})})]})]})},dl={label:"Absolem",author:"MrZealot",value:`meta:
  engine: 4.1.0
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
    distance: 223.7529778`},ul={label:"Atreus",author:"MrZealot",value:`points:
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
`},pl={label:"A. Dux",author:"tapioki",value:`meta:
  engine: 4.1.0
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
`},fl={label:"Corney Island",author:"ceoloide",value:`points:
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
          rotate: 90`},pn={label:"Empty YAML configuration",author:"ceoloide",value:`meta:
  engine: 4.1.0
units:
points:
  zones:
    matrix:
outlines:
pcbs:
cases:
`},hl={label:"Wubbo",author:"cache.works",value:`meta:
  engine: 4.1.0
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
`},gl={label:"Sweep-like",author:"jcmkk3",value:`meta:
  engine: 4.1.0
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
`},ml={label:"Reviung41",author:"jcmkk3",value:`meta:
  engine: 4.1.0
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
`},bl={label:"Tiny20",author:"enzocoralc",value:`meta:
  engine: 4.1.0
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
`},wl={label:"Alpha",author:"jcmkk3",value:`points:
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
`},xl={label:"Plank",author:"cache.works",value:`meta:
  engine: 4.1.0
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
`},yl={label:"Curly-45",author:"peterjc",value:`meta:
  engine: 4.2.1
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
`},kl={label:"Briefs 56",author:"ceoloide",value:`# Inspired by the Dygma Sonsei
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
`},_l={label:"Willy 50",author:"ceoloide",value:`# Inspired by the Keychron Orca Echo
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
`},vl=[pn],jl=[dl,ul],$l=[pl,fl,gl,ml,bl],Cl=[hl,wl,xl,yl,kl,_l],Sl=[{label:"Empty configurations",options:vl},{label:"Simple (points only)",options:jl},{label:"Complete (with pcb)",options:$l},{label:"Miscellaneous",options:Cl}],El=e=>{var o;const n=ge.load(e.value),r=((o=n==null?void 0:n.meta)==null?void 0:o.engine)??(n==null?void 0:n["meta.engine"]);return r===null?void 0:r},Il=(e,n=et())=>{const r=El(e);return r===void 0?!0:typeof r=="string"&&Li(n,r)},Pl=(e=et())=>Sl.map(n=>({...n,options:n.options.filter(r=>Il(r,e))})).filter(n=>n.options.length>0),Ll=async e=>new Promise((n,r)=>{const o=new FileReader;o.onload=s=>{var a;(a=s.target)!=null&&a.result&&typeof s.target.result=="string"?n(s.target.result):r(new Error("Failed to read file as text"))},o.onerror=()=>r(new Error("Failed to read file")),o.readAsText(e)}),zl=async e=>{const r=e.name.toLowerCase().split(".").pop(),o=r==="zip"||r==="ekb";if(on(e.size,o),r==="yaml"||r==="yml"||r==="json")return{config:await Ll(e),footprints:[],outlines:[],templates:[]};if(o){const s=await e.arrayBuffer(),a=await Ui(s),l=a.injections.filter(d=>d.type==="footprint").map(d=>({name:d.name,content:d.content})),c=a.injections.filter(d=>d.type==="outline").map(d=>({name:d.name,content:d.content})),g=a.injections.filter(d=>d.type==="template").map(d=>({name:d.name,content:d.content}));return{config:a.config,footprints:l,outlines:c,templates:g}}else throw new Error("Unsupported file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb")},fn=()=>t.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",fill:"currentColor",className:"bi bi-github",viewBox:"0 0 98 96",children:t.jsx("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z",fill:"currentColor"})}),Fo=()=>t.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 4.2333332 4.2333335",version:"1.1",fill:"currentColor",children:[t.jsxs("defs",{children:[t.jsxs("linearGradient",{id:"linearGradient6924-6",children:[t.jsx("stop",{style:{stopColor:"#ffffff",stopOpacity:0},offset:"0"}),t.jsx("stop",{offset:"0.49517274",style:{stopColor:"#ffffff",stopOpacity:.3}}),t.jsx("stop",{style:{stopColor:"#ffffff",stopOpacity:.3},offset:"1"})]}),t.jsx("linearGradient",{id:"linearGradient6918-3",x1:"42519.285",y1:"-7078.7891",x2:"42575.336",y2:"-6966.9307",gradientUnits:"userSpaceOnUse",href:"#linearGradient6924-6"})]}),t.jsxs("g",{transform:"matrix(0.06551432,0,0,0.06551432,-2.232417,-1.431776)",children:[t.jsx("path",{id:"path6733-5",style:{fontVariationSettings:"normal",opacity:1,vectorEffect:"none",fill:"url(#linearGradient6918-3)",fillOpacity:1,stroke:"none",strokeWidth:3.67846,strokeLinecap:"butt",strokeLinejoin:"miter",strokeMiterlimit:2,strokeDashoffset:0,strokeOpacity:1,paintOrder:"stroke markers fill",stopColor:"#000000",stopOpacity:1},d:"m 42519.285,-7078.7891 a 0.76086879,0.56791688 0 0 0 -0.738,0.6739 l 33.586,125.8886 a 87.182358,87.182358 0 0 0 39.381,-33.7636 l -71.565,-92.5196 a 0.76086879,0.56791688 0 0 0 -0.664,-0.2793 z",transform:"matrix(0.37058478,0,0,0.37058478,-15690.065,2662.0533)"}),t.jsx("path",{id:"path360787",style:{opacity:1,fill:"#ffffff",fillOpacity:1,strokeWidth:17.0055,paintOrder:"markers fill stroke",stopColor:"#000000"},d:"m 11249.461,-1883.6961 c -12.74,0 -23.067,10.3275 -23.067,23.0671 0,4.3335 1.22,8.5795 3.522,12.2514 l 19.232,-24.8636 c 0.138,-0.1796 0.486,-0.1796 0.624,0 l 19.233,24.8646 c 2.302,-3.6721 3.523,-7.9185 3.523,-12.2524 0,-12.7396 -10.327,-23.0671 -23.067,-23.0671 z",transform:"matrix(1.4006354,0,0,1.4006354,-15690.065,2662.0533)"})]})]}),Mo=()=>t.jsx("svg",{width:"16",height:"16",viewBox:"0 0 212 212",fill:"none",stroke:"currentColor",children:t.jsxs("g",{transform:"translate(6,6)",children:[t.jsx("path",{d:"M58 168 v-98 a50 50 0 0 1 50-50 h20",strokeWidth:"25"}),t.jsx("path",{d:"M58 168 v-30 a50 50 0 0 1 50-50 h20",strokeWidth:"25"}),t.jsx("circle",{cx:"142",cy:"20",r:"18",strokeWidth:"15"}),t.jsx("circle",{cx:"142",cy:"88",r:"18",strokeWidth:"15"}),t.jsx("circle",{cx:"58",cy:"180",r:"18",strokeWidth:"15"})]})}),hn=u.div`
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
`,Rl=u.div`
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
`,Al=u.div`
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
`,Dl=u.div`
  background-color: ${i.colors.backgroundLight};
  border: 3px dashed ${i.colors.accent};
  border-radius: 8px;
  padding: 2rem;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.text};
  text-align: center;
`,Nl=u.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;

  @media (max-width: 640px) {
    padding: 1rem 0.5rem;
  }
`,Ul=u.h1`
  font-size: ${i.fontSizes.h1};
  text-align: center;
  margin-bottom: 1rem;
`,Wl=u.p`
  font-size: ${i.fontSizes.lg};
  text-align: center;
  margin-bottom: 3rem;
  color: ${i.colors.textDark};
`,Ol=u.div`
  display: flex;
  gap: 2rem;
  margin-bottom: 3rem;
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: 900px) {
    flex-direction: column;
    gap: 1.5rem;
  }
`,Kt=u.div`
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
`,Fl=u.div`
  display: flex;
  gap: 0.5rem;
  width: 100%;
  min-width: 0;

  button {
    flex-shrink: 0;
  }
`,Ml=u.div`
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
`,Bl=u.div`
  position: relative;
  display: flex;
  align-items: center;
  flex-shrink: 0;
  user-select: none;
`,Tl=u.button`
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
`,Gl=u.div`
  width: 1px;
  background-color: ${i.colors.border};
  margin: 0.75rem 0;
  flex-shrink: 0;
`,Vl=u.input`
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
`,Hl=u.div`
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
`,qt=u.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 0.75rem;
  font-size: ${i.fontSizes.bodySmall};
  color: ${({$active:e})=>e?i.colors.white:i.colors.textDark};
  background-color: ${({$active:e})=>e?i.colors.accent:"transparent"};
  cursor: pointer;

  &:hover {
    background-color: ${({$active:e})=>e?i.colors.accent:i.colors.backgroundLighter};
    color: ${i.colors.white};
  }

  svg {
    width: 16px;
    height: 16px;
    color: currentColor;
    display: block;
  }
`,Kl=u(fe)`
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

  ${hn} {
    margin-right: 0;
  }
`,ql=u.input`
  display: none;
`,Bo=u.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
`,To=u.div`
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
`,Jl=u.img`
  width: 100%;
  height: 150px;
  object-fit: contain;
  padding: 8px;
  box-sizing: border-box;
  background-color: ${i.colors.backgroundLighter};
`,Go=u.div`
  padding: 1rem;
  font-weight: ${i.fontWeights.semiBold};
  text-align: center;
`,Yl=u.div`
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
`,Xl=u.div`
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
`,Zl=()=>{const e=et(),n=f.useMemo(()=>Pl(e).flatMap(k=>k.options).filter(k=>k.label!=="Empty YAML configuration"),[e]),r=gn(),o=ve(),[s,a]=f.useState(""),[l,c]=f.useState("github"),[g,d]=f.useState(!1),[h,m]=f.useState(!1),b=g||h,[y,v]=f.useState(!1),p=f.useRef(null),[j,$]=f.useState(!1);f.useEffect(()=>{const k=G=>{p.current&&!p.current.contains(G.target)&&$(!1)};return document.addEventListener("mousedown",k),()=>document.removeEventListener("mousedown",k)},[]);const[C,L]=f.useState(!1),A=k=>{a(k),k.includes("github.com/")?c("github"):k.includes("codeberg.org/")?c("codeberg"):(k.startsWith("http://")||k.startsWith("https://")||k.includes("/")&&!k.includes("github.com/")&&!k.includes("codeberg.org/")&&k.split("/")[0].includes("."))&&c("forgejo")},{currentConflict:D,processInjectionsWithConflictResolution:P,handleConflictResolution:I,handleConflictCancel:z}=Ct({setInjectionInput:k=>o==null?void 0:o.setInjectionInput(k),setConfigInput:k=>o==null?void 0:o.setConfigInput(k),generateNow:async(k,G,X)=>{o&&await o.generateNow(k,G,X)},getCurrentInjections:()=>(o==null?void 0:o.injectionInput)||[],onComplete:async()=>{v(!0)},setError:k=>o==null?void 0:o.setError(k)});f.useEffect(()=>{const k=new URLSearchParams(window.location.search),G=k.has("github")||k.has("codeberg")||k.has("forgejo")||k.has("gitea");(y||G)&&(o!=null&&o.configInput)&&(r("/"),v(!1))},[y,o==null?void 0:o.configInput,r]),f.useEffect(()=>{var k;(k=o==null?void 0:o.pruneDeletedConfigs)==null||k.call(o)},[o]);const U=async k=>{if(o){const G=k===pn.value;let X="unknown";if(G)X="empty_configuration";else{const re=n.find(q=>q.value===k);re&&(X=re.label.toLowerCase().replace(/\s+/g,"_"))}F("example_loaded",{example_name:X,is_empty:G}),o.createNewConfig(k),await o.generateNow(k,o.injectionInput,{pointsonly:!1}),v(!0)}},w=async k=>{if(o){const G=o.configs.find(X=>X.id===k);G&&(o.selectConfig(k),F("saved_config_loaded",{stored_configs_count:o.configs.length}),await o.generateNow(G.config,o.injectionInput,{pointsonly:!1}),v(!0))}},_=[...(o==null?void 0:o.configs)||[]].sort((k,G)=>new Date(G.updatedAt).getTime()-new Date(k.updatedAt).getTime()).slice(0,4),O=async(k,G,X,re,q=null,ae)=>{if(!o)throw new Error("Configuration context not available");const ie=jr(k,G,X);await P(ie,re,q,ae)},M=async(k,G)=>{await I(k,G)},N=()=>{z(),d(!1),m(!1),o==null||o.setIsGenerating(!1)},V=()=>{if(!s||!o)return;const{setError:k,clearError:G,setIsGenerating:X}=o;m(!0),X(!0),G(),F("repo_loaded",{provider:l});const re=Sr(l,s);if("error"in re){k(re.error),m(!1),X(!1);return}$r(re.url).then(async q=>{if(o){q.rateLimitWarning&&k(q.rateLimitWarning);try{o.createNewConfig(q.config),await O(q.footprints,q.outlines,q.templates||[],q.config)}catch(ae){throw new Error(`Failed to process footprints: ${ae instanceof Error?ae.message:"Unknown error"}`)}}}).catch(q=>{k(`Failed to load from ${l==="github"?"GitHub":l==="codeberg"?"Codeberg":"Forgejo/Gitea"} repository: ${q.message}`),o==null||o.setInfo(null),m(!1),X(!1)}).finally(()=>{m(!1)})},ee=f.useRef(null),Z=()=>{var k;(k=ee.current)==null||k.click()},B=async k=>{if(!o)return;const{setError:G,clearError:X,setIsGenerating:re}=o;d(!0),re(!0),X(),F("local_file_loaded",{file_type:yi(k.name),file_size:k.size});try{const q=await zl(k);o.createNewConfig(q.config),await O(q.footprints,q.outlines,q.templates||[],q.config)}catch(q){G(`Failed to load local file: ${q instanceof Error?q.message:"Unknown error"}`),o.setInfo(null),d(!1),re(!1)}finally{d(!1)}},T=async k=>{var X;const G=(X=k.target.files)==null?void 0:X[0];G&&(k.target.value="",await B(G))},W=k=>{k.preventDefault(),k.stopPropagation(),!b&&L(!0)},H=k=>{k.preventDefault(),k.stopPropagation()},te=k=>{if(k.preventDefault(),k.stopPropagation(),b)return;const G=k.currentTarget,X=k.relatedTarget;(!X||!G.contains(X))&&L(!1)},K=async k=>{if(k.preventDefault(),k.stopPropagation(),b)return;L(!1);const G=Array.from(k.dataTransfer.files),X=[".yaml",".yml",".json",".zip",".ekb"],re=G.find(q=>{const ae=q.name.toLowerCase();return X.some(ie=>ae.endsWith(ie))});re?await B(re):G.length>0&&o&&o.setError("Invalid file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb")};return t.jsxs(Rl,{$isDragging:C,onDragEnter:W,onDragOver:H,onDragLeave:te,onDrop:K,"data-testid":"welcome-page-wrapper",children:[t.jsx(Al,{$isVisible:C,children:t.jsx(Dl,{children:"Drop file here to load configuration"})}),D&&t.jsx(_t,{injectionName:D.name,injectionType:D.type,onResolve:M,onCancel:N,"data-testid":"conflict-dialog"}),t.jsxs(Nl,{children:[t.jsx(Ul,{children:"Ergogen Web UI"}),t.jsxs(Wl,{children:["A web-based interface for Ergogen, the ergonomic keyboard generator.",t.jsx("br",{}),"Start a new design below."]}),t.jsxs(Ol,{children:[t.jsxs(Kt,{children:[t.jsx("h2",{children:"Start Fresh"}),t.jsx("p",{children:"Begin with a completely blank slate."}),t.jsx(fe,{onClick:()=>U(pn.value),"aria-label":"Start with empty configuration","data-testid":"empty-config-button",children:"Empty Configuration"})]}),t.jsxs(Kt,{children:[t.jsx("h2",{children:"From Local File"}),t.jsx("p",{children:"Load a configuration from your computer. Supports *.yaml, *.json, *.zip, and *.ekb files."}),t.jsx(ql,{ref:ee,type:"file",accept:".yaml,.yml,.json,.zip,.ekb",onChange:T,disabled:b,"aria-label":"Select local file to load","data-testid":"local-file-input"}),t.jsx(fe,{onClick:Z,disabled:b,"aria-label":"Select local file to load","data-testid":"local-file-button",children:g?t.jsxs(t.Fragment,{children:[t.jsx(hn,{})," Loading..."]}):"Choose File"})]}),t.jsxs(Kt,{children:[t.jsx("h2",{children:"From Repo"}),t.jsx("p",{children:'Link to a YAML config file on a Git provider (e.g. GitHub, Codeberg, Forgejo), or simply a repository name like "user/repo".'}),t.jsx(Fl,{children:t.jsxs(Ml,{children:[t.jsxs(Bl,{ref:p,children:[t.jsxs(Tl,{type:"button",onClick:()=>$(!j),disabled:b,"aria-label":"Repository provider source","data-testid":"repo-provider-trigger",children:[l==="github"?t.jsx(fn,{}):l==="codeberg"?t.jsx(Fo,{}):t.jsx(Mo,{}),t.jsx("span",{className:"material-symbols-outlined",children:"arrow_drop_down"})]}),j&&t.jsxs(Hl,{children:[t.jsxs(qt,{$active:l==="github",onClick:()=>{c("github"),$(!1)},children:[t.jsx(fn,{}),"GitHub"]}),t.jsxs(qt,{$active:l==="codeberg",onClick:()=>{c("codeberg"),$(!1)},children:[t.jsx(Fo,{}),"Codeberg"]}),t.jsxs(qt,{$active:l==="forgejo",onClick:()=>{c("forgejo"),$(!1)},children:[t.jsx(Mo,{}),"Forgejo"]})]})]}),t.jsx(Gl,{}),t.jsx(Vl,{placeholder:l==="forgejo"?"host/user/repo":"user/repo",value:s,onChange:k=>A(k.target.value),onKeyDown:k=>{k.key==="Enter"&&!b&&s.trim()!==""&&(k.preventDefault(),V())},disabled:b,"aria-label":"Repository URL or path","data-testid":"repo-input"}),t.jsx(Kl,{onClick:V,disabled:b||!s,"aria-label":"Load configuration from repository","data-testid":"repo-load-button",children:h?t.jsx(hn,{}):t.jsx("span",{className:"material-symbols-outlined",style:{display:"block"},children:"cloud_download"})})]})})]})]}),_.length>0&&t.jsxs(t.Fragment,{children:[t.jsx("h2",{style:{textAlign:"center",marginBottom:"2rem",fontSize:i.fontSizes.h2},children:"Pick up where you left"}),t.jsx(Bo,{style:{marginBottom:"3rem"},children:_.map(k=>t.jsxs(To,{onClick:()=>w(k.id),"aria-label":`Load ${k.name} configuration`,"data-testid":`saved-config-${k.name.toLowerCase().replace(/\s+/g,"-")}`,children:[k.previewSvg?t.jsx(Yl,{dangerouslySetInnerHTML:{__html:k.previewSvg}}):t.jsx(Xl,{children:t.jsx("span",{className:"material-symbols-outlined",children:"keyboard_off"})}),t.jsx(Go,{children:k.name})]},k.id))})]}),t.jsx("h2",{style:{textAlign:"center",marginBottom:"2rem",fontSize:i.fontSizes.h2},children:"Or start from an example"}),t.jsx(Bo,{children:n.map(k=>t.jsxs(To,{onClick:()=>U(k.value),"aria-label":`Load ${k.label} example`,"data-testid":`example-${k.label.toLowerCase().replace(/\s+/g,"-")}`,children:[t.jsx(Jl,{src:`/images/previews/${k.label.toLowerCase().replace(/[\s()]/g,"_")}.svg`,alt:`${k.label} preview`}),t.jsx(Go,{children:k.label})]},k.label))})]})]})},Or=({versionInfo:e,"data-testid":n})=>{const[r,o]=f.useState(!1),s=f.useRef(null),a=()=>{s.current&&clearTimeout(s.current),o(!0)},l=()=>{s.current=setTimeout(()=>{o(!1)},250)},c=()=>{s.current&&clearTimeout(s.current)},g=()=>{s.current=setTimeout(()=>{o(!1)},250)},d=h=>{h.stopPropagation(),o(m=>!m)};return f.useEffect(()=>{if(!r)return;const h=()=>{o(!1)};return window.addEventListener("click",h),()=>{window.removeEventListener("click",h)}},[r]),f.useEffect(()=>()=>{s.current&&clearTimeout(s.current)},[]),t.jsxs(Ql,{onMouseEnter:a,onMouseLeave:l,"data-testid":n,children:[t.jsx(ec,{onClick:d,"data-testid":n&&`${n}-badge`,"aria-label":"Custom Ergogen version indicator",children:t.jsx("span",{className:"material-symbols-outlined",children:"science"})}),r&&t.jsxs(tc,{onMouseEnter:c,onMouseLeave:g,onClick:h=>h.stopPropagation(),"data-testid":n&&`${n}-popover`,children:[t.jsx(nc,{children:"Custom Ergogen Version"}),t.jsx(oc,{children:"This website is running a custom version of Ergogen for development and preview purposes."}),t.jsxs(rc,{href:e.url,target:"_blank",rel:"noopener noreferrer","data-testid":n&&`${n}-link`,children:[t.jsx("span",{children:e.label}),t.jsx("span",{className:"material-symbols-outlined open-icon",children:"open_in_new"})]})]})]})},Ql=u.span`
  position: relative;
  display: inline-flex;
  align-items: center;
  transform: translateY(-5px);
`,ec=u.span`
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
`,tc=u.div`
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
`,nc=u.div`
  font-size: 12px;
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
`,oc=u.div`
  font-size: 11px;
  color: ${i.colors.textDark};
  line-height: 1.4;
`,rc=u.a`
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
`,ic=vt`
  0%   { box-shadow: 0 0 0 0   ${i.colors.accent}99; }
  70%  { box-shadow: 0 0 0 6px ${i.colors.accent}00; }
  100% { box-shadow: 0 0 0 0   ${i.colors.accent}00; }
`,sc=vt`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,ac=u.button`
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
  animation: ${ic} ${e=>e.$isUpdating?"0.6s":"2s"}
    ease-out infinite;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease;

  .material-symbols-outlined {
    font-size: 14px !important;
    ${e=>e.$isUpdating&&ir`
        animation: ${sc} 1s linear infinite;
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
`,lc=({onClick:e,"data-testid":n})=>{const[r,o]=f.useState(!1),s=()=>{o(!0),e()};return t.jsxs(ac,{onClick:s,disabled:r,$isUpdating:r,"aria-label":r?"Updating version...":"Update available — click to reload and apply","data-testid":n??"update-chip",children:[t.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:r?"sync":"update"}),r?"Updating version...":"Update Available"]})},cc=u.header`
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
`,dc=u.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-direction: row;
  flex-grow: 1;
  min-width: 0;
  width: 100%;
`,uc=u.div`
  display: flex;
  align-items: center;
  gap: 10px;
`,pc=u.div`
  display: flex;
  align-items: center;
  gap: 6px;
`,fc=u.div`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
  display: flex;
  align-items: center;
  @media (max-width: 639px) {
    display: none;
  }
`,It=u.button`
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
`,hc=u(It)`
  flex-shrink: 0;
`,gc=u(It)`
  background-color: ${i.colors.accent};
  border-color: ${i.colors.accent};

  &:hover {
    background-color: ${i.colors.accentDark};
    border-color: ${i.colors.accentDarker};
  }

  @media (max-width: 375px) {
    display: none;
  }
`,mc=u.span`
  @media (max-width: 510px) {
    display: none;
  }
`,Vo=u(It)`
  @media (max-width: 475px) {
    display: none;
  }
`,bc=u(cr)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,wc=u.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,xc=({onUpdate:e})=>{const n=ve(),r=gn(),o=lr(),{activeConfigId:s,activeConfigName:a,configs:l,isPreview:c,renameConfig:g,duplicateConfig:d,deleteConfig:h,savePreviewConfig:m}=n||{},[b,y]=f.useState(!1),[v,p]=f.useState(!1),[j,$]=f.useState(""),C=()=>{a&&s&&($(a),p(!0))},L=N=>{N&&N.stopPropagation(),!(g&&s&&j.trim()&&!g(s,j.trim()))&&p(!1)},A=N=>{N&&N.stopPropagation(),p(!1)},D=N=>{N.key==="Enter"?L():N.key==="Escape"&&p(!1)},P=N=>{N.stopPropagation(),d&&s&&d(s)},I=N=>{N.stopPropagation(),s&&a&&h&&window.confirm(`Are you sure you want to delete "${a}"?`)&&(h(s),(l&&l.length<=1||s)&&r("/new"))},z=()=>{n==null||n.setShowSettings(!(n!=null&&n.showSettings))},U=()=>{n==null||n.setShowSettings(!1),n==null||n.selectConfig(null),r("/new")},w=an(n),E=()=>{var N,V,ee;!(n!=null&&n.results)||!w||n!=null&&n.isGenerating||n!=null&&n.isJscadConverting||(F("archive_single_downloaded",{has_injections:!!((N=n.injectionInput)!=null&&N.length),injections_count:((V=n.injectionInput)==null?void 0:V.length)||0,stored_configs_count:((ee=n.configs)==null?void 0:ee.length)||0,source:"header"}),Wr(n.results,w,n.injectionInput,n.debug,n.stlPreview))},_=()=>{var N,V;!n||!w||(F("share_button_clicked",{has_injections:!!((N=n.injectionInput)!=null&&N.length),injections_count:((V=n.injectionInput)==null?void 0:V.length)||0,source:"header"}),y(!0))},O=()=>{n==null||n.setShowSideNav(!(n!=null&&n.showSideNav))},M=f.useMemo(()=>wn("github:ceoloide/ergogen#v4.3.0"),[]);return t.jsxs(t.Fragment,{children:[b&&t.jsx(Nr,{config:w,injections:(n==null?void 0:n.injectionInput)||[],onClose:()=>y(!1),"data-testid":"share-dialog"}),t.jsxs(cc,{children:[t.jsxs(dc,{children:[t.jsx(hc,{onClick:O,"aria-label":n!=null&&n.showSideNav?"Hide navigation panel":"Show navigation panel","data-testid":"side-nav-toggle-button",children:t.jsx("span",{className:"material-symbols-outlined",children:"side_navigation"})}),t.jsxs(pc,{children:[t.jsx(bc,{to:"/","aria-label":"Go to home page","data-testid":"logo-button",children:t.jsx(wc,{src:"/ergogen.png",alt:"Ergogen logo"})}),t.jsxs(fc,{children:["Ergogen",M.isCustom&&t.jsx(Or,{versionInfo:M,"data-testid":"header-dev-chip"})]})]}),a&&t.jsxs(t.Fragment,{children:[t.jsx(kc,{children:"/"}),t.jsxs(yc,{"data-testid":"header-active-config-name",$isEditing:v,onClick:!v&&!c?C:void 0,children:[c&&t.jsx(vc,{"data-testid":"header-shared-icon",children:t.jsx("span",{className:"material-symbols-outlined",children:"link"})}),v?t.jsxs(t.Fragment,{children:[t.jsx(_c,{type:"text",value:j,onChange:N=>$(N.target.value),onBlur:L,onKeyDown:D,autoFocus:!0,"data-testid":"header-config-name-input","aria-label":"Edit configuration name"}),t.jsxs(Jt,{className:"header-actions-always-visible",children:[t.jsx(qe,{onMouseDown:N=>{N.preventDefault()},onClick:L,"aria-label":"Confirm rename","data-testid":"header-confirm-rename-btn",children:t.jsx("span",{className:"material-symbols-outlined",children:"check"})}),t.jsx(qe,{onMouseDown:N=>{N.preventDefault()},onClick:A,"aria-label":"Cancel rename","data-testid":"header-cancel-rename-btn",children:t.jsx("span",{className:"material-symbols-outlined",children:"close"})})]})]}):c?t.jsxs(t.Fragment,{children:[t.jsx(Ko,{"data-testid":"header-config-name-text",children:a}),t.jsx(Jt,{className:"header-actions-always-visible",children:t.jsx(qe,{onClick:N=>{N.stopPropagation(),m==null||m()},"aria-label":"Save preview configuration","data-testid":"header-save-preview-btn",children:t.jsx("span",{className:"material-symbols-outlined",children:"save"})})})]}):t.jsxs(t.Fragment,{children:[t.jsx(Ko,{title:"Click to rename","data-testid":"header-config-name-text",children:a}),t.jsxs(Jt,{className:"header-actions-hover",children:[t.jsx(qe,{onClick:C,"aria-label":"Rename configuration","data-testid":"header-rename-btn",children:t.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),t.jsx(Ho,{onClick:P,"aria-label":"Duplicate configuration","data-testid":"header-duplicate-btn",children:t.jsx("span",{className:"material-symbols-outlined",children:"content_copy"})}),t.jsx(Ho,{onClick:I,"aria-label":"Delete configuration","data-testid":"header-delete-btn",children:t.jsx("span",{className:"material-symbols-outlined",children:"delete"})})]})]})]})]})]}),t.jsxs(uc,{children:[e&&t.jsx(lc,{onClick:e,"data-testid":"header-update-chip"}),o.pathname==="/"&&t.jsxs(t.Fragment,{children:[t.jsxs(gc,{onClick:U,"aria-label":"Start new configuration","data-testid":"new-config-button",children:[t.jsx("span",{className:"material-symbols-outlined",children:"add_2"}),t.jsx(mc,{children:"New"})]}),t.jsx(Vo,{onClick:E,disabled:(n==null?void 0:n.isGenerating)||(n==null?void 0:n.isJscadConverting),"aria-label":"Download archive of all generated files","data-testid":"header-download-outputs-button",children:t.jsx("span",{className:"material-symbols-outlined",children:"archive"})}),t.jsx(Vo,{onClick:_,disabled:!(n!=null&&n.configInput),"aria-label":"Share configuration","data-testid":"header-share-button",children:t.jsx("span",{className:"material-symbols-outlined",children:"share"})})]}),o.pathname!=="/new"&&t.jsx(It,{onClick:z,"aria-label":n!=null&&n.showSettings?"Hide settings panel":"Show settings panel","data-testid":"settings-button",children:t.jsx("span",{className:"material-symbols-outlined",children:n!=null&&n.showSettings?"keyboard_alt":"settings"})})]})]})]})},yc=u.div`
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
`,Jt=u.div`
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
`,qe=u.button`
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
`,Ho=u(qe)`
  @media (max-width: 767px) {
    display: none;
  }
`,kc=u.span`
  color: ${i.colors.textDark};
  font-size: ${i.fontSizes.sm};
  font-weight: ${i.fontWeights.semiBold};
  user-select: none;
  @media (max-width: 639px) {
    display: none;
  }
`,Ko=u.span`
  font-size: ${i.fontSizes.bodySmall};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.text};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  user-select: none;
`,_c=u.input`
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
`,vc=u.div`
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
`,jc=vt`
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(400%);
  }
`,$c=u.div`
  position: fixed;
  top: 45px;
  left: 0;
  right: 0;
  width: 100%;
  height: 3px;
  background-color: transparent;
  overflow: hidden;
  z-index: 1000;
`,Cc=u.div`
  height: 100%;
  width: 25%;
  background-color: ${i.colors.accent};
  animation: ${jc} 1.5s ease-in-out infinite;
`,Sc=({visible:e,"data-testid":n})=>e?t.jsx($c,{role:"progressbar","aria-label":"Loading","data-testid":n,children:t.jsx(Cc,{})}):null,ct={info:{background:i.colors.info,text:i.colors.infoDark},warning:{background:i.colors.warning,text:i.colors.warningDark},error:{background:i.colors.error,text:i.colors.errorDark},success:{background:i.colors.success,text:i.colors.successDark}},dt=u.span.attrs({className:"material-symbols-outlined"})`
  font-size: ${i.fontSizes.iconLarge};
  margin-right: 1rem;
`,ut=u.div`
  display: flex;
  align-items: center;
  min-width: 0;
`,pt=u.p`
  margin: 0;
  overflow-wrap: anywhere;

  /* A long message scrolls inside its banner, so the close button of every
     banner stays in view on a phone. */
  @media (max-width: 639px) {
    max-height: 8rem;
    overflow-y: auto;
  }
`,ft=u.div`
  flex-shrink: 0;
  padding: 1rem 1.5rem;
  border-radius: 4px;
  display: flex;
  align-items: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  color: ${({type:e})=>ct[e].text};
  background-color: ${({type:e})=>ct[e].background};
  border: 1px solid ${({type:e})=>ct[e].text};

  .material-symbols-outlined {
    color: ${({type:e})=>ct[e].text};
  }
`,Ec=u.div`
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
`,ht=u.button`
  background: none;
  border: none;
  color: inherit;
  font-size: ${i.fontSizes.h3};
  cursor: pointer;
  padding: 0;
  line-height: 1;
  margin-left: auto;
  padding-left: 1rem;
`,Ic=()=>{const e=ve();if(!e)return null;const{error:n,deprecationWarning:r,skippedWarning:o,info:s,clearError:a,clearWarning:l,clearSkippedWarning:c,clearInfo:g}=e;return t.jsxs(Ec,{"data-testid":"banners-container",children:[s&&t.jsxs(ft,{type:"info","data-testid":"info-banner",children:[t.jsxs(ut,{children:[t.jsx(dt,{children:"info"}),t.jsx(pt,{children:s})]}),t.jsx(ht,{onClick:g,"aria-label":"Close info message","data-testid":"close-info-banner",children:"×"})]}),r&&t.jsxs(ft,{type:"warning","data-testid":"warning-banner",children:[t.jsxs(ut,{children:[t.jsx(dt,{children:"warning"}),t.jsx(pt,{children:r})]}),t.jsx(ht,{onClick:l,"aria-label":"Close warning message","data-testid":"close-warning-banner",children:"×"})]}),o&&t.jsxs(ft,{type:"warning","data-testid":"skipped-injections-banner",children:[t.jsxs(ut,{children:[t.jsx(dt,{children:"warning"}),t.jsx(pt,{children:o})]}),t.jsx(ht,{onClick:c,"aria-label":"Close feature warning message","data-testid":"close-skipped-banner",children:"×"})]}),n&&t.jsxs(ft,{type:"error","data-testid":"error-banner",children:[t.jsxs(ut,{children:[t.jsx(dt,{children:"error"}),t.jsx(pt,{children:n})]}),t.jsx(ht,{onClick:a,"aria-label":"Close error message","data-testid":"close-error-banner",children:"×"})]})]})},Pc=()=>t.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",fill:"currentColor",className:"bi bi-discord",viewBox:"0 0 16 16",children:t.jsx("path",{d:"M13.545 2.907a13.2 13.2 0 0 0-3.257-1.011.05.05 0 0 0-.052.025c-.141.25-.297.577-.406.833a12.2 12.2 0 0 0-3.658 0 8 8 0 0 0-.412-.833.05.05 0 0 0-.052-.025c-1.125.194-2.22.534-3.257 1.011a.04.04 0 0 0-.021.018C.356 6.024-.213 9.047.066 12.032q.003.022.021.037a13.3 13.3 0 0 0 3.995 2.02.05.05 0 0 0 .056-.019q.463-.63.818-1.329a.05.05 0 0 0-.01-.059l-.018-.011a9 9 0 0 1-1.248-.595.05.05 0 0 1-.02-.066l.015-.019q.127-.095.248-.195a.05.05 0 0 1 .051-.007c2.619 1.196 5.454 1.196 8.041 0a.05.05 0 0 1 .053.007q.121.1.248.195a.05.05 0 0 1-.004.085 8 8 0 0 1-1.249.594.05.05 0 0 0-.03.03.05.05 0 0 0 .003.041c.24.465.515.909.817 1.329a.05.05 0 0 0 .056.019 13.2 13.2 0 0 0 4.001-2.02.05.05 0 0 0 .021-.037c.334-3.451-.559-6.449-2.366-9.106a.03.03 0 0 0-.02-.019m-8.198 7.307c-.789 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.45.73 1.438 1.613 0 .888-.637 1.612-1.438 1.612m5.316 0c-.788 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.451.73 1.438 1.613 0 .888-.631 1.612-1.438 1.612"})}),qo=({label:e,version:n,url:r,isCustom:o=!1,"data-testid":s,devBadgeTestId:a})=>{const l=()=>{window.open(r,"_blank","noopener,noreferrer")};return t.jsxs(Lc,{onClick:l,$hasDevBadge:o,"aria-label":`View ${e==="Ergogen"?"Ergogen":`Ergogen ${e}`} ${n} on GitHub`,"data-testid":s,children:[t.jsx(fn,{}),t.jsxs(zc,{children:[t.jsx(Rc,{children:e}),t.jsx(Ac,{$isCustom:o,children:n})]}),o&&t.jsx(Dc,{"data-testid":a,children:t.jsx(Nc,{children:"DEV"})})]})},Lc=u.button`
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
`,zc=u.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  line-height: 1.1;
  min-width: 0;
`,Rc=u.span`
  font-size: 10px;
  font-weight: ${i.fontWeights.bold};
  color: ${i.colors.white};
  white-space: nowrap;
`,Ac=u.span`
  font-size: 8px;
  color: ${e=>e.$isCustom?i.colors.accent:i.colors.textDark};
  white-space: nowrap;
`,Dc=u.div`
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
`,Nc=u.span`
  font-size: 8px;
  font-weight: ${i.fontWeights.bold};
  color: ${i.colors.accent};
  transform: rotate(-90deg);
  white-space: nowrap;
  line-height: 1;
`,Uc=({isOpen:e,onClose:n,"data-testid":r})=>{const o=f.useRef(e),[s,a]=f.useState(e),[l,c]=f.useState(360),g=f.useRef(!1),d=f.useRef(0),h=f.useRef(360),m=ve(),b=gn(),y=jt.version,{configs:v,activeConfigId:p,selectConfig:j,renameConfig:$,duplicateConfig:C,deleteConfig:L,setIsBulkDownloadOpen:A}=m||{},[D,P]=f.useState(""),[I,z]=f.useState(null),[U,w]=f.useState(""),E=f.useMemo(()=>{if(!v)return[];let W=v;if(D.trim()){const H=D.toLowerCase().split(/\s+/).filter(Boolean);H.length>0&&(W=v.filter(te=>{const K=te.name.toLowerCase();return H.some(k=>K.includes(k))}))}return[...W].sort((H,te)=>{const K=H.updatedAt?new Date(H.updatedAt).getTime():0,k=te.updatedAt?new Date(te.updatedAt).getTime():0;if(K!==k)return k-K;const G=H.createdAt?new Date(H.createdAt).getTime():0,X=te.createdAt?new Date(te.createdAt).getTime():0;return G!==X?X-G:H.name.localeCompare(te.name)})},[v,D]),_=()=>{j&&j(null),b("/new"),n()},O=()=>{F("bulk_download_dialog_opened",{stored_configs_count:(v==null?void 0:v.length)||0}),A&&A(!0),n()},M=W=>{j&&(j(W),b("/"),n())},N=(W,H)=>{z(W),w(H)},V=W=>{$&&U.trim()&&!$(W,U.trim())||z(null)},ee=W=>{C&&C(W)},Z=(W,H)=>{if(window.confirm(`Are you sure you want to delete "${H}"?`)&&L){L(W);const te=p===W,K=v&&v.length<=1;(te||K)&&(b("/new"),n())}};f.useEffect(()=>{const W=o.current;e&&!W?a(!0):!e&&W&&a(!1),e||z(null),o.current=e},[e]),f.useEffect(()=>{if(!D.trim())return;const W=setTimeout(()=>{F("search_performed",{query_length:D.trim().length})},1e3);return()=>clearTimeout(W)},[D]),f.useEffect(()=>{const W=k=>{if(!g.current)return;const G=k.clientX-d.current,X=h.current+G,re=Math.min(600,window.innerWidth*.9),q=Math.max(360,Math.min(X,re));c(q)},H=()=>{g.current&&(g.current=!1,document.body.style.cursor="",document.body.style.userSelect="")},te=k=>{if(!g.current)return;k.preventDefault();const X=k.touches[0].clientX-d.current,re=h.current+X,q=Math.min(600,window.innerWidth*.9),ae=Math.max(360,Math.min(re,q));c(ae)},K=()=>{g.current&&(g.current=!1,document.body.style.cursor="",document.body.style.userSelect="")};return window.addEventListener("mousemove",W),window.addEventListener("mouseup",H),window.addEventListener("touchmove",te,{passive:!1}),window.addEventListener("touchend",K),()=>{window.removeEventListener("mousemove",W),window.removeEventListener("mouseup",H),window.removeEventListener("touchmove",te),window.removeEventListener("touchend",K)}},[]);const B=W=>{W.preventDefault(),W.stopPropagation(),g.current=!0,h.current=l,"touches"in W?d.current=W.touches[0].clientX:d.current=W.clientX,document.body.style.cursor="col-resize",document.body.style.userSelect="none"};f.useEffect(()=>{if(!e)return;const W=H=>{H.key==="Escape"&&n()};return window.addEventListener("keydown",W),()=>{window.removeEventListener("keydown",W)}},[e,n]);const T=f.useMemo(()=>wn("github:ceoloide/ergogen#v4.3.0"),[]);return f.useEffect(()=>(e?document.body.style.overflow="hidden":document.body.style.overflow="",()=>{document.body.style.overflow=""}),[e]),t.jsxs(t.Fragment,{children:[t.jsx(Wc,{"data-testid":r,onClick:n,$isOpen:e,$isOpening:s}),t.jsxs(Oc,{"data-testid":r&&`${r}-panel`,$isOpen:e,$isOpening:s,$width:l,onClick:W=>W.stopPropagation(),children:[t.jsx(dd,{onMouseDown:B,onTouchStart:B,"data-testid":r&&`${r}-resize-handle`}),t.jsxs(Fc,{children:[t.jsxs(Mc,{children:[t.jsx(Bc,{to:"/",onClick:n,"aria-label":"Go to home page","data-testid":"side-nav-logo-button",children:t.jsx(Tc,{src:"/ergogen.png",alt:"Ergogen logo"})}),t.jsxs(Gc,{onClick:n,children:["Ergogen",T.isCustom&&t.jsx(Or,{versionInfo:T,"data-testid":"sidebar-dev-chip"})]})]}),t.jsx(Vc,{onClick:n,"data-testid":r&&`${r}-close`,"aria-label":"Close navigation panel",children:t.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),t.jsxs(Hc,{children:[t.jsxs(Kc,{children:[t.jsxs(qc,{onClick:_,"aria-label":"New","data-testid":"side-nav-new-config-button",children:[t.jsx("span",{className:"material-symbols-outlined",children:"add"}),t.jsx("span",{children:"New"})]}),v&&v.length>0&&t.jsxs(Jc,{onClick:O,"aria-label":"Download All","data-testid":"side-nav-download-all-button",children:[t.jsx("span",{className:"material-symbols-outlined",children:"download"}),t.jsx("span",{children:"Download All"})]})]}),t.jsxs(Yc,{children:[t.jsx("span",{className:"material-symbols-outlined search-icon",children:"search"}),t.jsx(Xc,{type:"text",placeholder:"Search configurations...",value:D,onChange:W=>P(W.target.value),"aria-label":"Search configurations"}),D&&t.jsx(Zc,{onClick:()=>P(""),children:t.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),t.jsxs(Qc,{children:[t.jsx("span",{children:"Saved Configurations"}),t.jsx(ed,{children:E.length})]}),t.jsxs(td,{children:[E.map(W=>{const H=W.id===p,te=I===W.id;return t.jsx(nd,{$isActive:H,"data-testid":`config-item-${W.id}`,children:te?t.jsxs(id,{onSubmit:K=>{K.preventDefault(),V(W.id)},children:[t.jsx(sd,{type:"text",value:U,onChange:K=>w(K.target.value),autoFocus:!0,"aria-label":"Rename input"}),t.jsx(Jo,{type:"submit","aria-label":"Save name",children:t.jsx("span",{className:"material-symbols-outlined",children:"check"})}),t.jsx(Jo,{type:"button",onClick:()=>z(null),"aria-label":"Cancel rename",children:t.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}):t.jsxs(t.Fragment,{children:[t.jsxs(od,{onClick:()=>M(W.id),$isActive:H,title:W.name,children:[t.jsx("span",{className:"material-symbols-outlined",children:"description"}),t.jsx("span",{className:"config-title-text",children:W.name})]}),t.jsxs(rd,{$isActive:H,children:[t.jsx(Yt,{onClick:()=>N(W.id,W.name),"aria-label":`Rename configuration ${W.name}`,children:t.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),t.jsx(Yt,{onClick:()=>ee(W.id),"aria-label":`Duplicate configuration ${W.name}`,children:t.jsx("span",{className:"material-symbols-outlined",children:"content_copy"})}),t.jsx(Yt,{onClick:()=>Z(W.id,W.name),"aria-label":`Delete configuration ${W.name}`,children:t.jsx("span",{className:"material-symbols-outlined",children:"delete"})})]})]})},W.id)}),E.length===0&&t.jsx(ad,{children:"No configurations found"})]})]}),t.jsx(ld,{children:t.jsxs(cd,{children:[t.jsxs(Yo,{onClick:()=>{window.open("https://docs.ergogen.xyz/","_blank","noopener,noreferrer")},"aria-label":"Open documentation","data-testid":"side-nav-docs-button",children:[t.jsx("span",{className:"material-symbols-outlined",children:"description"}),t.jsx("span",{children:"Docs"})]}),t.jsx(Yo,{onClick:()=>{window.open("https://discord.ergogen.xyz","_blank","noopener,noreferrer")},"aria-label":"Join the Discord community","data-testid":"side-nav-discord-button",children:t.jsx(Pc,{})}),t.jsx(qo,{label:"Web UI",version:y,url:"https://github.com/ceoloide/ergogen-gui","data-testid":"side-nav-gui-version-button"}),t.jsx(qo,{label:"Ergogen",version:T.displayText,url:T.url,isCustom:T.isCustom,"data-testid":"side-nav-ergogen-version-button",devBadgeTestId:"side-nav-ergogen-dev-badge"})]})})]})]})},Wc=u.div`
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
`,Oc=u.div`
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
`,Fc=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1rem;
  height: 3em;
  flex-shrink: 0;
  position: relative;
  z-index: 10;
`,Mc=u.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1;
  min-width: 0;
`,Bc=u(cr)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,Tc=u.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,Gc=u.div`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
  cursor: pointer;
  display: flex;
  align-items: center;
`,Vc=u.button`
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
`,Hc=u.div`
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
`,Kc=u.div`
  display: flex;
  gap: 10px;
  margin-bottom: 1rem;
  flex-shrink: 0;
`,qc=u.button`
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
`,Jc=u.button`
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
`,Yc=u.div`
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
`,Xc=u.input`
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
`,Zc=u.button`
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
`,Qc=u.div`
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
`,ed=u.span`
  background-color: ${i.colors.border};
  color: ${i.colors.white};
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 10px;
  font-weight: ${i.fontWeights.semiBold};
`,td=u.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow-y: auto;
  flex: 1;
`,nd=u.div`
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
`,od=u.button`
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
`,rd=u.div.attrs({className:"item-actions-hover"})`
  display: flex;
  gap: 4px;
  opacity: ${e=>e.$isActive?1:0};
  transition: opacity 0.15s ease-in-out;

  @media (max-width: 1023px) {
    opacity: 1;
  }
`,Yt=u.button`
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
`,id=u.form`
  display: flex;
  align-items: center;
  gap: 4px;
  width: 100%;
  height: 100%;
`,sd=u.input`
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
`,Jo=u.button`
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
`,ad=u.div`
  text-align: center;
  color: ${i.colors.textDark};
  font-size: ${i.fontSizes.bodySmall};
  margin-top: 2rem;
  font-style: italic;
`,ld=u.div`
  padding: 8px 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
`,cd=u.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  width: 100%;
`,Yo=u.button`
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
`,dd=u.div`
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
`,Fr=3e4,ud=e=>{try{const n=JSON.parse(e);if(n&&typeof n=="object")return n}catch{try{const n=ge.load(e);if(n&&typeof n=="object")return n}catch{return e}}return e},pd=(e,n,r,o,s)=>new Promise((a,l)=>{if(s()){l(new Error("Aborted"));return}const c=bn();if(!c){l(new Error("Failed to create Ergogen worker"));return}o.add(c);const g=()=>{clearTimeout(d),c.terminate(),o.delete(c)},d=setTimeout(()=>{g(),l(new Error("Compilation timed out"))},Fr);c.onmessage=m=>{const b=m.data;b.type==="error"?(g(),l(new Error(b.error))):b.type==="success"&&(g(),a(b.results))},c.onerror=m=>{g(),l(m)};const h={type:"generate",inputConfig:ud(e),injectionInput:n,requestId:`export-compile-${Date.now()}`,options:{debug:r}};c.postMessage(h)}),fd=(e,n,r)=>new Promise(o=>{if(r()||!e.cases||Object.keys(e.cases).length===0){o(e);return}const s=pr();if(!s){o(e);return}n.add(s);const a=()=>{clearTimeout(l),s.terminate(),n.delete(s)},l=setTimeout(()=>{a(),o(e)},Fr);s.onmessage=c=>{const g=c.data;g.type==="success"?(a(),o(g.results)):g.type==="error"&&(a(),o(e))},s.onerror=()=>{a(),o(e)},s.postMessage({type:"batch_jscad_to_stl",results:e,configVersion:0})}),hd=async(e,n,r,o,s,a,l)=>{const c=new mn,g=new Set;if(s){for(let C=0;C<e.length;C++){if(l())return;const L=e[C];a(C,e.length,L.name);const A=Ao(g,L.name);c.file(`${A}.yaml`,L.config)}if(n&&n.length>0){if(l())return;dn(c,n)}return l()?void 0:(a(e.length,e.length,"Creating ZIP..."),await un(c,"ergogen-config-all"),{succeededCount:e.length,failedCount:0})}const d=Er(n),h=e.map(C=>({configRecord:C,folderName:Ao(g,C.name)})),m=new Set,b=new Set;let y=0,v=0,p=0;const j=Math.min(4,navigator.hardwareConcurrency||2),$=async({configRecord:C,folderName:L})=>{if(l())return;b.add(C.name),a(y,e.length,Array.from(b).join(", "));const A=c.folder(L);if(!A){b.delete(C.name),y++,a(y,e.length,Array.from(b).join(", "));return}try{const D=await pd(C.config,d,r,m,l);let P=D;if(o&&D.cases&&Object.keys(D.cases).length>0&&(P=await fd(D,m,l)),l())return;A.file("config.yaml",C.config);const I=A.folder("outputs");I&&Ur(I,C.config,P,r,o),n&&n.length>0&&dn(A,n),v++}catch(D){p++,console.error(`Failed to compile config ${C.name}:`,D),A.file("config.yaml",C.config),A.file("error.txt",`Compilation failed: ${D instanceof Error?D.message:String(D)}`)}finally{b.delete(C.name),y++,a(y,e.length,Array.from(b).join(", "))}};try{const C=[...h],L=[],A=async()=>{if(l()||C.length===0)return;const D=C.shift();await $(D),await A()};for(let D=0;D<Math.min(j,C.length);D++)L.push(A());if(await Promise.all(L),l()){m.forEach(D=>D.terminate()),m.clear();return}return a(e.length,e.length,"Creating ZIP..."),await un(c,"ergogen-export-all"),{succeededCount:v,failedCount:p}}finally{m.forEach(C=>C.terminate()),m.clear()}},gd=({isOpen:e,configs:n,injections:r,debug:o,stlPreview:s,onClose:a,"data-testid":l})=>{const[c,g]=f.useState(new Set),[d,h]=f.useState(!0),[m,b]=f.useState(!1),[y,v]=f.useState(0),[p,j]=f.useState(""),$=f.useRef(!1);if(f.useEffect(()=>{e&&(g(new Set(n.map(I=>I.id))),b(!1),v(0),j(""),$.current=!1)},[e,n]),!e)return null;const C=I=>{g(I?new Set(n.map(z=>z.id)):new Set)},L=(I,z)=>{const U=new Set(c);z?U.add(I):U.delete(I),g(U)},A=async()=>{if(c.size===0)return;b(!0),v(0),j(""),$.current=!1;const I=n.filter(z=>c.has(z.id));F("bulk_download_started",{selected_configs_count:c.size,only_configs:d});try{const z=await hd(I,r,o,s,d,(U,w,E)=>{v(U),j(E)},()=>$.current);$.current||(z&&z.succeededCount===0&&z.failedCount>0?F("bulk_download_failed",{selected_configs_count:c.size,failed_configs_count:z.failedCount,only_configs:d,failure_reason:"all_configs_failed"}):z&&z.failedCount>0?F("bulk_download_partial",{selected_configs_count:c.size,failed_configs_count:z.failedCount,only_configs:d}):F("bulk_download_completed",{selected_configs_count:c.size,only_configs:d}))}catch(z){console.error("Error during bulk download:",z),F("bulk_download_failed",{selected_configs_count:c.size,only_configs:d,failure_reason:"export_threw",...z instanceof fr?{error_code:z.code}:{}})}finally{$.current||a()}},D=()=>{m&&!$.current&&F("bulk_download_cancelled",{selected_configs_count:c.size,completed_configs_count:y,only_configs:d}),$.current=!0,a()},P=c.size>0?y/c.size*100:0;return t.jsx(md,{"data-testid":l,children:t.jsxs(bd,{"data-testid":l&&`${l}-box`,children:[t.jsx(wd,{children:"Download Configurations"}),m?t.jsxs(t.Fragment,{children:[t.jsxs(zd,{children:[t.jsx(Rd,{children:t.jsx(Ad,{style:{width:`${P}%`}})}),t.jsxs(Dd,{children:[t.jsx(Nd,{children:p?p.includes(", ")?t.jsxs("div",{children:["Generating:",t.jsx(Ud,{children:p.split(", ").map(I=>t.jsx("li",{children:I},I))})]}):t.jsxs(Qo,{children:["Generating ",p]}):t.jsx(Qo,{children:"Preparing..."})}),t.jsxs(Wd,{children:[y," / ",c.size]})]})]}),t.jsx(Zo,{children:t.jsx(Od,{onClick:D,size:"medium",children:"Cancel"})})]}):t.jsxs(t.Fragment,{children:[t.jsx(yd,{children:n.map(I=>{const z=c.has(I.id);return t.jsx(kd,{children:t.jsxs(Mr,{htmlFor:`bulk-check-${I.id}`,children:[t.jsx(vd,{id:`bulk-check-${I.id}`,checked:z,onChange:U=>L(I.id,U.target.checked)}),t.jsx(jd,{$checked:z}),t.jsx(_d,{children:I.name})]})},I.id)})}),t.jsxs(xd,{children:[t.jsx(Xo,{onClick:()=>C(!0),children:"Select All"}),t.jsx(Xo,{onClick:()=>C(!1),children:"Deselect All"})]}),t.jsxs($d,{children:[t.jsx(Cd,{children:"Only download configs"}),t.jsxs(Sd,{$checked:d,htmlFor:"only-configs-switch",children:[t.jsx(Ed,{type:"checkbox",id:"only-configs-switch",checked:d,onChange:I=>h(I.target.checked)}),t.jsx(Id,{$checked:d}),t.jsx(Pd,{$checked:d})]})]}),!d&&t.jsxs(Ld,{children:[t.jsx("span",{className:"material-symbols-outlined",children:"warning"}),t.jsx("span",{children:"Warning: Exporting generated outputs for multiple configurations may take a long time depending on the number of selected configurations, their complexity, and CPU speed."})]}),t.jsxs(Zo,{children:[t.jsx(Br,{onClick:D,size:"medium",children:"Cancel"}),t.jsxs(fe,{onClick:A,disabled:c.size===0,size:"medium",children:["Download (",c.size,")"]})]})]})]})})},md=u.div`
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
`,bd=u.div`
  background-color: ${i.colors.backgroundLight};
  border: 1px solid ${i.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,wd=u.h2`
  margin: 0 0 1rem 0;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.text};
`,xd=u.div`
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 1.5rem;
`,Xo=u.button`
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
`,yd=u.div`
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
`,kd=u.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,_d=u.span`
  color: ${i.colors.text};
  font-size: 13px;
  user-select: none;
`,Mr=u.label`
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  width: 100%;
  padding: 4px 0;
`,vd=u.input.attrs({type:"checkbox"})`
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;
`,jd=u.div`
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

  ${Mr}:hover & {
    border-color: ${i.colors.accent};
  }
`,$d=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  margin-bottom: 1rem;
`,Cd=u.span`
  color: ${i.colors.text};
  font-size: ${i.fontSizes.base};
  user-select: none;
`,Sd=u.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: pointer;
`,Ed=u.input`
  opacity: 0;
  width: 0;
  height: 0;
`,Id=u.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?i.colors.accent:i.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,Pd=u.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?"18px":"2px"};
  width: 16px;
  height: 16px;
  background-color: ${i.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,Ld=u.div`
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
`,Zo=u.div`
  display: flex;
  gap: 0.75rem;
  justify-content: flex-end;
  margin-top: auto;
`,zd=u.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 1.5rem;
`,Rd=u.div`
  background-color: ${i.colors.border};
  height: 8px;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 8px;
  width: 100%;
`,Ad=u.div`
  background-color: ${i.colors.accent};
  height: 100%;
  transition: width 0.15s ease-out;
`,Dd=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
`,Nd=u.div`
  color: ${i.colors.text};
  max-width: 80%;
`,Qo=u.span`
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Ud=u.ul`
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
`,Wd=u.span`
  color: ${i.colors.textDark};
  font-weight: ${i.fontWeights.semiBold};
`,Br=u(fe)`
  background-color: ${i.colors.backgroundLighter};
  color: ${i.colors.textDark};

  &:hover {
    background-color: ${i.colors.buttonHover};
  }
`,Od=u(Br)`
  width: 100%;
`;function Fd(){return!!(window.location.hostname==="localhost"||window.location.hostname==="[::1]"||window.location.hostname.match(/^127(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}$/))}function Md(e,n,r){e.addEventListener("statechange",()=>{var o,s;e.state==="installed"&&(navigator.serviceWorker.controller?(console.log("[SW] New content is available. Will be used when all existing tabs are closed or you reload."),(o=r==null?void 0:r.onUpdate)==null||o.call(r,n)):(console.log("[SW] Content is cached for offline use."),(s=r==null?void 0:r.onSuccess)==null||s.call(r,n)))})}async function Tr(e,n){var r;try{const o=await navigator.serviceWorker.register(e);let s=null;const a=l=>{l===null||l===s||(s=l,Md(l,o,n))};o.addEventListener("updatefound",()=>a(o.installing)),o.waiting&&navigator.serviceWorker.controller?(r=n==null?void 0:n.onUpdate)==null||r.call(n,o):a(o.installing)}catch(o){console.error("[SW] Error during service worker registration:",o)}}async function Bd(e,n){try{const r=await fetch(e,{headers:{"Service-Worker":"script"}}),o=r.headers.get("content-type");r.status===404||o!==null&&o.indexOf("javascript")===-1?(await(await navigator.serviceWorker.ready).unregister(),window.location.reload()):await Tr(e,n)}catch{console.log("[SW] No internet connection found. App is running in offline mode.")}}function Td(e){!("serviceWorker"in navigator)||new URL("/",window.location.href).origin!==window.location.origin||window.addEventListener("load",()=>{const r="/service-worker.js";Fd()?(Bd(r,e),navigator.serviceWorker.ready.then(()=>{console.log("[SW] This web app is being served cache-first by a service worker. See https://cra.link/PWA for more details.")})):Tr(r,e)})}const Gd=({report:e,onAccept:n,onCancel:r,"data-testid":o})=>t.jsx(Vd,{"data-testid":o,children:t.jsxs(Hd,{"data-testid":o&&`${o}-box`,children:[t.jsx(Kd,{children:"Version Compatibility Warning"}),t.jsx(qd,{children:"The shared link was created under a different environment. You may experience compatibility issues."}),t.jsxs(Jd,{children:[e.guiWarning&&t.jsxs(Xt,{"data-testid":o&&`${o}-gui-warning`,children:[t.jsxs(Zt,{children:["GUI Version Mismatch",t.jsx(Qt,{"data-testid":"gui-mismatch-badge",children:"Mismatch"})]}),t.jsxs(en,{children:["The shared link was created with a newer version of the GUI (",t.jsxs("strong",{children:["v",e.guiWarning.shared]}),") than your current version (",t.jsxs("strong",{children:["v",e.guiWarning.current]}),"). Some interface options or features may not function as expected."]})]}),e.ergogenWarning&&t.jsxs(Xt,{"data-testid":o&&`${o}-ergogen-warning`,children:[t.jsxs(Zt,{children:["Ergogen Version Mismatch",t.jsx(Qt,{"data-testid":"ergogen-mismatch-badge",children:"Mismatch"})]}),t.jsxs(en,{children:["The shared link was created with a newer version of Ergogen (",t.jsx("strong",{children:e.ergogenWarning.shared}),") than your current version (",t.jsx("strong",{children:e.ergogenWarning.current}),"). Some features or syntax might not be supported."]})]}),e.customErgogenWarning&&t.jsxs(Xt,{"data-testid":o&&`${o}-custom-ergogen-warning`,children:[t.jsxs(Zt,{children:["Custom Ergogen Version Used",t.jsx(Qt,{"data-testid":"custom-version-badge",children:"Custom"})]}),t.jsxs(en,{children:["The shared link was created using a custom version of Ergogen:"," ",t.jsx("strong",{children:e.customErgogenWarning.shared}),".",t.jsx("br",{}),"You can investigate the repository used here:",t.jsx("br",{}),t.jsx(Yd,{href:e.customErgogenWarning.url,target:"_blank",rel:"noopener noreferrer","data-testid":o&&`${o}-custom-repo-link`,children:e.customErgogenWarning.label})]})]})]}),t.jsxs(Xd,{children:[t.jsx(Qd,{onClick:r,size:"medium","data-testid":o&&`${o}-cancel`,"aria-label":"Cancel configuration loading",children:"Cancel"}),t.jsx(Zd,{onClick:n,size:"medium","data-testid":o&&`${o}-accept`,"aria-label":"Accept and load configuration",children:"Accept and Load"})]})]})}),Vd=u.div`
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
`,Hd=u.div`
  background-color: ${i.colors.backgroundLight};
  border: 1px solid ${i.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 550px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,Kd=u.h2`
  margin: 0 0 0.5rem 0;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.error};
`,qd=u.p`
  margin: 0 0 1.5rem 0;
  font-size: ${i.fontSizes.base};
  color: ${i.colors.textDarker};
  line-height: 1.4;
`,Jd=u.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
`,Xt=u.div`
  background-color: ${i.colors.backgroundLighter};
  border-left: 4px solid ${i.colors.warningDark};
  padding: 1rem;
  border-radius: 4px;
`,Zt=u.div`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.bold};
  color: ${i.colors.warningDark};
  margin-bottom: 0.25rem;
`,Qt=u.span`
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
`,en=u.div`
  font-size: ${i.fontSizes.bodySmall};
  color: ${i.colors.textDark};
  line-height: 1.5;

  strong {
    color: ${i.colors.text};
  }
`,Yd=u.a`
  display: inline-block;
  margin-top: 0.5rem;
  color: ${i.colors.accent};
  text-decoration: underline;
  word-break: break-all;

  &:hover {
    color: ${i.colors.accentSecondary};
  }
`,Xd=u.div`
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
`,Zd=u(fe)`
  background-color: ${i.colors.accent};
  color: ${i.colors.white};

  &:hover {
    background-color: ${i.colors.accentDark};
  }
`,Qd=u(fe)`
  background-color: ${i.colors.backgroundLighter};
  color: ${i.colors.textDark};

  &:hover {
    background-color: ${i.colors.buttonHover};
  }
`;let er=null,tr=!1;const eu=()=>{tr||(er=Ar(),tr=!0);const e=er,n=[];let r=null;const o=e!=null&&e.success?e.config:null,[s,a]=f.useState(null);return f.useEffect(()=>{a(o)},[o]),e&&(e.success||(r=e.message,console.error("[App] Failed to load shared configuration from hash",{error:e.error,message:e.message,hashLength:window.location.hash.length})),window.history.replaceState(null,"",window.location.pathname+window.location.search)),t.jsx(hs,{initialInjectionInput:n,hashError:r,children:t.jsx(ou,{hasInitialSharedConfig:o!==null,pendingSharedConfig:s})})};function tu(){const[e,n]=f.useState(null),r=new URLSearchParams(window.location.search).has("force_update");if(f.useEffect(()=>{Td({onUpdate:o=>{n(o)}})},[]),r)return()=>{console.log("[SW] Force-update triggered via ?force_update URL parameter."),window.location.reload()};if(e)return()=>{let o;if("serviceWorker"in navigator){let a=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{a||(a=!0,o&&clearTimeout(o),window.location.reload())})}const s=e.waiting;s?(s.postMessage({type:"SKIP_WAITING"}),o=setTimeout(()=>{window.location.reload()},1e3)):window.location.reload()}}function nu(){const[e,n]=f.useState(null),[r,o]=f.useState(!1),[s,a]=f.useState(!1),l=new URLSearchParams(window.location.search).has("force_install");return f.useEffect(()=>{(()=>{const b=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(display-mode: standalone)").matches,y=window.navigator.standalone===!0;a(b||y)})();const h=b=>{b.preventDefault(),n(b),console.log("[PWA] beforeinstallprompt event fired and captured.")},m=()=>{console.log("[PWA] appinstalled event fired."),a(!0),o(!1)};return window.addEventListener("beforeinstallprompt",h),window.addEventListener("appinstalled",m),()=>{window.removeEventListener("beforeinstallprompt",h),window.removeEventListener("appinstalled",m)}},[]),{onInstall:()=>{F("pwa_install_click"),o(!0),e?(e.prompt(),e.userChoice.then(d=>{d.outcome==="accepted"?(console.log("[PWA] User accepted the install prompt"),F("pwa_install_accepted"),a(!0)):(console.log("[PWA] User dismissed the install prompt"),F("pwa_install_dismissed")),o(!1),n(null)})):(console.log("[PWA] Install prompt triggered (deferredPrompt is not available on this device/browser)"),alert('PWA installation is not supported by this browser or is restricted on this device. If you are on iOS/iPadOS, please open this site in Safari and select "Add to Home Screen" from the Share menu.'),o(!1))},isAvailable:!!e||l,isInstalled:s,isInstalling:r}}const ou=({hasInitialSharedConfig:e,pendingSharedConfig:n})=>{var P;const r=ve(),o=r==null?void 0:r.configInput,s=lr(),a=tu(),l=nu(),c=f.useRef(0);c.current=((P=r==null?void 0:r.configs)==null?void 0:P.length)||0,f.useEffect(()=>{F("page_view",{page_path:s.pathname,stored_configs_count:c.current})},[s.pathname]);const g=f.useRef(!1),[d,h]=f.useState(e),{currentConflict:m,processInjectionsWithConflictResolution:b,handleConflictResolution:y,handleConflictCancel:v}=Ct({setInjectionInput:I=>r==null?void 0:r.setInjectionInput(I),setConfigInput:I=>r==null?void 0:r.loadPreview(I),generateNow:async(I,z,U)=>{r&&await r.generateNow(I,z,U)},getCurrentInjections:()=>(r==null?void 0:r.injectionInput)||[],onComplete:async(I,z)=>{localStorage.setItem("ergogen:injection",JSON.stringify(z)),r==null||r.loadPreview(I)},setError:I=>r==null?void 0:r.setError(I)}),[p,j]=f.useState(null),$=(I,z)=>{const U=jt.version,w=xn("github:ceoloide/ergogen#v4.3.0");let E=!0,_,O,M;if(I){const N=We(U),V=We(I);N&&V&&!tn(N,V)&&(E=!1,_={current:U,shared:I})}if(z){if(pi(z)&&z!==w){E=!1;const ee=wn(z);M={shared:z,url:ee.url,label:ee.label}}const N=fo(w)||et(),V=fo(z);if(V){const ee=We(N),Z=We(V);ee&&Z&&!tn(ee,Z)&&(E=!1,O={current:N,shared:V})}}return{isCompatible:E,guiWarning:_,ergogenWarning:O,customErgogenWarning:M}},C=f.useCallback((I,z)=>{r&&(z!==void 0&&z.length>0?b(z,I).catch(U=>{console.error("[App] Error processing injections:",U),r.setError(`Failed to process injections: ${U instanceof Error?U.message:"Unknown error"}`)}):(r.loadPreview(I),r.generateNow(I,r.injectionInput,{pointsonly:!1})))},[r,b]),L=()=>{var I;p&&(F("shared_config_accepted",{has_injections:!!(p.injections&&p.injections.length>0),injections_count:((I=p.injections)==null?void 0:I.length)||0}),C(p.config,p.injections),j(null))},A=()=>{var I;p&&F("shared_config_declined",{has_injections:!!(p.injections&&p.injections.length>0),injections_count:((I=p.injections)==null?void 0:I.length)||0}),j(null)};f.useEffect(()=>{if(!r||!n||g.current)return;g.current=!0,h(!1);const I=$(n.guiVersion,n.ergogenVersion);I.isCompatible?C(n.config,n.injections):j({config:n.config,injections:n.injections,report:I})},[r,n,C]),f.useEffect(()=>{if(!r)return;const I=()=>{const z=Ar();if(z)if(z.success){const U=z.config,w=$(U.guiVersion,U.ergogenVersion);w.isCompatible?C(U.config,U.injections):j({config:U.config,injections:U.injections,report:w}),window.history.replaceState(null,"",window.location.pathname+window.location.search)}else console.error("[App] Failed to load shared configuration from hash (hashchange)",{error:z.error,message:z.message,hashLength:window.location.hash.length}),r.setError(z.message),window.history.replaceState(null,"",window.location.pathname+window.location.search)};return window.addEventListener("hashchange",I),()=>{window.removeEventListener("hashchange",I)}},[r,C]);const D=d||p!==null||m!==null;return t.jsxs(t.Fragment,{children:[p&&t.jsx(Gd,{report:p.report,onAccept:L,onCancel:A,"data-testid":"share-compatibility-dialog"}),m&&t.jsx(_t,{injectionName:m.name,injectionType:m.type,onResolve:y,onCancel:v,"data-testid":"conflict-dialog"}),(r==null?void 0:r.isBulkDownloadOpen)&&t.jsx(gd,{isOpen:r.isBulkDownloadOpen,configs:r.configs,injections:r.injectionInput,debug:r.debug,stlPreview:r.stlPreview,onClose:()=>r.setIsBulkDownloadOpen(!1),"data-testid":"bulk-download-dialog"}),t.jsx(xc,{onUpdate:a}),t.jsx(Sc,{visible:(r==null?void 0:r.isGenerating)??!1,"data-testid":"loading-bar"}),t.jsx(Ic,{}),t.jsx(Uc,{isOpen:(r==null?void 0:r.showSideNav)??!1,onClose:()=>r==null?void 0:r.setShowSideNav(!1),"data-testid":"side-navigation"}),t.jsx(ru,{children:t.jsxs(oi,{children:[t.jsx(Dt,{path:"/",element:o?t.jsx(cl,{pwaState:l}):D?null:t.jsx(po,{to:{pathname:"/new",search:s.search},replace:!0})}),t.jsx(Dt,{path:"/new",element:t.jsx(Zl,{})}),t.jsx(Dt,{path:"*",element:t.jsx(po,{to:"/",replace:!0})})]})}),(r==null?void 0:r.currentConflict)&&t.jsx(_t,{injectionName:r.currentConflict.name,injectionType:r.currentConflict.type,onResolve:r.handleConflictResolution,onCancel:r.handleConflictCancel,"data-testid":"conflict-resolution-dialog"})]})},ru=u.div`
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  overflow: auto;
`;let nr=!1;const iu=e=>{nr||(e.editor.defineTheme("ergogen-theme",{base:"vs-dark",inherit:!0,rules:[],colors:{"editor.background":i.colors.backgroundLight}}),nr=!0)};wr();const su=u.div`
  display: flex;
  flex-direction: column;
  color: #ffffff;
  height: 100%;
  width: 100%;
  font-family: 'Roboto', sans-serif;
`,au=ri`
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
`;dr.config({paths:{vs:"/monaco/vs"}});dr.init().then(e=>{iu(e);const n=document.getElementById("root");ii(n).render(t.jsx(ar.StrictMode,{children:t.jsx(si,{basename:("/".startsWith("."),"/"),children:t.jsxs(su,{children:[t.jsx(au,{}),t.jsx(eu,{})]})})}))});export{wt as a,i as t};
