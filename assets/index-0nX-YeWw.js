const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/PcbPreview-BcTmwr0-.js","assets/vendor-CCPy0fnL.js","assets/StlPreview-oqCy7bvA.js","assets/three-BvQpXqwP.js","assets/js-yaml-DW8Bub87.js","assets/jszip-CKn-oq_Y.js"])))=>i.map(i=>d[i]);
var Zr=Object.defineProperty;var Qr=(e,t,r)=>t in e?Zr(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var Ke=(e,t,r)=>Qr(e,typeof t!="symbol"?t+"":t,r);import{f as Xe,r as h,h as uo,i as or,j as n,k as rr,y as u,O as jt,p as ir,l as ei,m as ti,n as sr,o as ar,q as ni,t as oi,v as gn,w as cr,L as lr,x as ri,z as Dt,N as po,A as ii,B as dr,e as si,C as ai}from"./vendor-CCPy0fnL.js";import{j as ge}from"./js-yaml-DW8Bub87.js";import{J as mn}from"./jszip-CKn-oq_Y.js";import{_ as ur}from"./three-BvQpXqwP.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&o(c)}).observe(document,{childList:!0,subtree:!0});function r(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(s){if(s.ep)return;s.ep=!0;const a=r(s);fetch(s.href,a)}})();const bn=()=>{if(typeof window>"u"||!("Worker"in window))return null;try{return new Worker(new URL("/assets/ergogen.worker-B_vgI66D.js",import.meta.url),{type:"module"})}catch(e){return console.error("Failed to create worker:",e),null}},pr=()=>{if(typeof window>"u"||!("Worker"in window))return null;try{return new Worker(new URL("/assets/jscad.worker-C8nLBdOi.js",import.meta.url),{type:"module"})}catch(e){return console.error("Failed to create JSCAD worker:",e),null}},ci="0.19.16",$t={version:ci},Qe={GENERATION_WORKER_FAILED:{kind:"app",message:"The generation worker failed to load or threw an uncaught error.",fix:"Reload the page. If the error comes back, report it with this console output."},STL_WORKER_FAILED:{kind:"app",message:"The STL conversion worker failed to load or threw an uncaught error.",fix:"Reload the page. If the error comes back, turn off STL Preview in the settings and report the error with this console output."},STL_PREVIEW_FAILED:{kind:"app",message:"The 3D preview of a case failed to render.",fix:"Check that the browser has WebGL turned on. If the error comes back, turn off STL Preview in the settings and report the error with this console output."},CONFIG_INVALID:{kind:"config",message:"Ergogen could not generate the configuration.",fix:"Correct the configuration as the error under the editor says, then generate again."},INJECTION_INVALID:{kind:"config",message:"A custom footprint, template, or outline could not be loaded.",fix:"Correct or delete the custom footprint, template, or outline that the error names, then generate again."},UNCLASSIFIED:{kind:"app",message:"The app caught an error that has no diagnostic code.",fix:"Report the error with this console output, so that a maintainer can give it a code."}};class hr extends Error{constructor(r,o){super(Qe[r].message,o);Ke(this,"code");this.name="DiagnosticError",this.code=r}}const li="https://github.com/ceoloide/ergogen-gui/blob/main/docs/diagnostics.md",di=".agents/skills/ergogen-gui-diagnostics/SKILL.md",ui=e=>e.toLowerCase(),pi=(e,t,r)=>{const o=Qe[e],s=ui(e);return[`${e}: ${o.message}`,...r===o.message?[]:[`Error: ${r}`],`Location: ${t}`,`Fix: ${o.fix}`,`Docs: ${li}#${s}`,`Agents: ${di}#${s}`].join(`
`)},wn=e=>{const t=`v${Xe.version}`,r=Xe.version,o=Xe.repository,s=o.startsWith("github:")?o.replace("github:","https://github.com/"):o.replace(/^git\+/,"").replace(/\.git$/,"");if(!e)return{label:t,url:s,displayText:r,isCustom:!1,isHash:!1,isTag:!1};if(e.includes("@")){const y=e.split("@"),v=y[1]||e;return{label:e,url:e.startsWith("ergogen@")?`${s}/releases/tag/v${v}`:`https://www.npmjs.com/package/${y[0]}`,displayText:v,isCustom:!0,isHash:!1,isTag:!0}}const a=e.startsWith("github:")?e.slice(7):e,[c,l]=a.split("#"),g=c==="ergogen/ergogen",d=`https://github.com/${c}`;if(g){if(!l)return{label:"latest",url:d,displayText:r,isCustom:!1,isHash:!1,isTag:!1};const y=l.length===40&&/^[0-9a-fA-F]{40}$/.test(l),v=y?t:l,p=y?`${d}/commit/${l}`:`${d}/tree/${l}`;return{label:l,url:p,displayText:v,isCustom:!0,isHash:y,isTag:!y}}if(!l)return{label:a,url:d,displayText:r,isCustom:!0,isHash:!1,isTag:!1};const f=l.length===40&&/^[0-9a-fA-F]{40}$/.test(l),m=f?t:l,b=f?`${d}/commit/${l}`:`${d}/tree/${l}`;return{label:a,url:b,displayText:m,isCustom:!0,isHash:f,isTag:!f}},xn=e=>{if(e.includes("@")){const s=e.split("@"),a=s[1]||e,c=s[0];return`github:${c==="ergogen"?"ergogen/ergogen":c}#v${a}`}const t=e.startsWith("github:")?e.slice(7):e,[r,o]=t.split("#");return o?`github:${r}#${o}`:`github:${r}#v${Xe.version}`},We=e=>{const r=e.replace(/^v/,"").match(/^(\d+)\.(\d+)\.(\d+)/);return r?[Number(r[1]),Number(r[2]),Number(r[3])]:null},tn=(e,t)=>{for(let r=0;r<3;r++){if(e[r]>t[r])return!0;if(e[r]<t[r])return!1}return!0},ho=e=>{const t=e.match(/(?:^|#|@|v)(\d+\.\d+\.\d+)/);return t?t[1]:null},hi=e=>{const t=e.startsWith("github:")?e.slice(7):e,[r]=t.split("#");return!e.startsWith("github:")&&!e.includes("/")?!1:r!=="ergogen/ergogen"},fr=()=>{if(typeof window>"u")return!1;const e=window.navigator;return typeof window.matchMedia=="function"&&window.matchMedia("(display-mode: standalone)").matches||e.standalone===!0},gr=e=>{if(typeof window>"u")return!0;if(window.__FORCE_ANALYTICS__===!0||e.startsWith("G-TEST"))return!1;const t=window.location.hostname;return!!(t==="localhost"||t==="127.0.0.1"||t==="[::1]"||t.endsWith(".localhost"))},fi=()=>{if(typeof document>"u"||!document.cookie)return;const e=document.cookie.split(";");for(const t of e){const r=t.indexOf("="),o=(r>-1?t.substring(0,r):t).trim();if(o.startsWith("_ga")){document.cookie=`${o}=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`;const a=window.location.hostname.split(".");for(;a.length>0;){const c=a.join(".");document.cookie=`${o}=; Path=/; Domain=.${c}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,document.cookie=`${o}=; Path=/; Domain=${c}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,a.shift()}}}},gi=()=>{if(!(typeof indexedDB>"u"))try{indexedDB.deleteDatabase("workbox-background-sync")}catch{}},mr=()=>typeof window>"u"||!window.location?void 0:`${window.location.origin&&window.location.origin!=="null"?window.location.origin:`${window.location.protocol||"https:"}//${window.location.hostname||"localhost"}`}${window.location.pathname||"/"}`,mt=()=>{if(typeof document>"u"||!document.referrer)return{};let e;try{e=new URL(document.referrer)}catch{return{}}return{page_referrer:e.origin===window.location.origin?`${e.origin}${e.pathname}`:document.referrer}},br="ergogen:consent:sendUsageMetrics",mi="ergogen:config:sendUsageMetrics",bi="ergogen:settings";let wt;const fo=e=>{const t=localStorage.getItem(e);if(t!==null)try{const r=JSON.parse(t);return typeof r=="boolean"?r:void 0}catch{return}},wi=()=>{const e=localStorage.getItem(bi);if(e!==null)try{const t=JSON.parse(e);return t&&typeof t=="object"&&typeof t.sendUsageMetrics=="boolean"?t.sendUsageMetrics:void 0}catch{return}},Ct=()=>{if(typeof window>"u")return!1;if(wt!==void 0)return wt;try{const e=fo(br);if(e!==void 0)return e;if(fo(mi)===!1||wi()===!1)return!1}catch{return!1}return!fr()},xi=e=>{try{localStorage.setItem(br,JSON.stringify(e)),wt=void 0}catch{wt=e}};let qe=!1;const wr=()=>{var s;if(typeof window>"u")return;const e=Ct(),t="G-46F2L343EK",r=gr(t),o=document.getElementById("gtag-script");if(o||(qe=!1),e&&t&&!r){delete window["ga-disable-"+t];const a=window,c={send_page_view:!1,allow_google_signals:!1,allow_ad_personalization_signals:!1},l=()=>{var g;return(g=a.gtag)==null?void 0:g.call(a,"set",{page_location:mr(),...mt()})};if(o)qe&&(l(),(s=a.gtag)==null||s.call(a,"config",t,{...c,...mt()}),qe=!1);else{const g=document.createElement("script");g.async=!0,g.src=`https://www.googletagmanager.com/gtag/js?id=${t}`,g.id="gtag-script",document.head.appendChild(g);const d=a.dataLayer||[];a.dataLayer=d,a.gtag=function(){d.push(arguments)},a.gtag("js",new Date),l(),a.gtag("config",t,{...c,...mt()}),qe=!1}Ci()}else window["ga-disable-"+t]=!0,o&&(qe=!0),fi(),gi(),Si()},yi=new Set(["yaml","yml","json","zip","ekb"]),ki=e=>{const t=e.lastIndexOf("."),r=t>=0?e.slice(t+1).toLowerCase():"";return yi.has(r)?r:"other"},_i=new Set(["footprint","outline","template"]),xr=e=>_i.has(e)?e:"other",vi=100,ji=/^at\s|^[^\s@]*@\S+:\d+:\d+$/,$i=e=>{if(!e.stack)return;const t=String(e),o=(e.stack.startsWith(t)?e.stack.slice(t.length):e.stack).split(`
`).map(s=>s.trim()).filter(s=>ji.test(s));return o.length>0?o.join(" ").slice(0,vi):void 0},F=(e,t)=>{if(Ct()&&!gr("G-46F2L343EK")&&window.gtag){const o={page_location:mr(),...mt()};window.gtag("set",o),window.gtag("event",e,{...o,gui_version:$t.version,ergogen_version:xn("github:ceoloide/ergogen#v4.3.0"),is_pwa:fr(),...t})}},xt=(e,t,r,o="UNCLASSIFIED")=>{const s=e instanceof Error?e.message:e,a=e instanceof hr?e.code:o;console.error(pi(a,r,s)),F("exception",{description:`[${r}] ${a}`,fatal:t,error_stack:e instanceof Error?$i(e):void 0,error_code:a,error_kind:Qe[a].kind,error_location:r})};let yt=!1;const yr=e=>{xt(e.error||e.message,!1,"unhandled_error")},kr=e=>{xt(e.reason||"Unhandled Promise Rejection",!1,"unhandled_rejection")},Ci=()=>{typeof window>"u"||yt||(window.addEventListener("error",yr),window.addEventListener("unhandledrejection",kr),yt=!0)},Si=()=>{typeof window>"u"||yt&&(window.removeEventListener("error",yr),window.removeEventListener("unhandledrejection",kr),yt=!1)};function Ei(e){function t(d,f){return d>>>f|d<<32-f}const r=[],o=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],s=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],a=unescape(encodeURIComponent(e));for(let d=0;d<a.length;d++){const f=a.charCodeAt(d);r[d>>2]|=f<<24-d%4*8}const c=a.length;r[c>>2]|=128<<24-c%4*8;const l=(c+8>>6)+1;r[l*16-1]=c*8;for(let d=0;d<l;d++){const f=[];for(let P=0;P<16;P++)f[P]=r[d*16+P]||0;for(let P=16;P<64;P++){const A=t(f[P-15],7)^t(f[P-15],18)^f[P-15]>>>3,D=t(f[P-2],17)^t(f[P-2],19)^f[P-2]>>>10;f[P]=f[P-16]+A+f[P-7]+D|0}let m=o[0],b=o[1],y=o[2],v=o[3],p=o[4],j=o[5],$=o[6],C=o[7];for(let P=0;P<64;P++){const A=t(p,6)^t(p,11)^t(p,25),D=p&j^~p&$,L=C+A+D+s[P]+f[P]|0,I=t(m,2)^t(m,13)^t(m,22),z=m&b^m&y^b&y,U=I+z|0;C=$,$=j,j=p,p=v+L|0,v=y,y=b,b=m,m=L+U|0}o[0]=o[0]+m|0,o[1]=o[1]+b|0,o[2]=o[2]+y|0,o[3]=o[3]+v|0,o[4]=o[4]+p|0,o[5]=o[5]+j|0,o[6]=o[6]+$|0,o[7]=o[7]+C|0}let g="";for(let d=0;d<8;d++){const f=o[d];g+=(f>>>24&255).toString(16).padStart(2,"0"),g+=(f>>>16&255).toString(16).padStart(2,"0"),g+=(f>>>8&255).toString(16).padStart(2,"0"),g+=(f&255).toString(16).padStart(2,"0")}return g}function nn(e,t){if(!e||typeof e!="object")return!1;const r=e;for(const o of t)if(r[o]===!0)return!0;for(const o of Object.keys(r))if(nn(r[o],t))return!0;return!1}const Nt=e=>Math.round((e+Number.EPSILON)*100)/100,go=e=>{if(!e||typeof e!="object")return;const t=e.meta;if(!t||typeof t!="object")return;const r=t.zone;if(r){if(typeof r=="object"&&r!==null)return r.name;if(typeof r=="string")return r}};function Ii(e,t,r,o){const s=ge.load(e)||{},a=ge.load(t)||{},c=s.outlines||{},l=Object.keys(c),g=l.filter(B=>!B.startsWith("_")).length,d=l.length,f=Object.keys(s.pcbs||{}).length,m=Object.keys(s.cases||{}).length,b=nn(s.pcbs,["reversible","reverse"]),y=nn(s.points,["mirror"]),v=s.meta||{},p=v.name??"no_name",j=v.author??"no_author",$=s.points||{},C=Object.keys($.zones||{}).length,P=$.zones||{},D=Object.keys(P).filter(B=>{const T=P[B];return T&&typeof T=="object"&&("columns"in T||"rows"in T)}),L=D.length,I=L>0;let z="",U="",w="",E=0;const _=Object.keys(a);if(I){const B=[...D].sort(),T=[],W=[],V=[];for(const te of B){const K=P[te],k=Object.keys((K==null?void 0:K.columns)||{}),G=Object.keys((K==null?void 0:K.rows)||{}),X=(K==null?void 0:K.mirror)===!0||typeof(K==null?void 0:K.mirror)=="object"&&(K==null?void 0:K.mirror)!==null,re=$.mirror===!0||typeof $.mirror=="object"&&$.mirror!==null,q=X||re;let ie=_.filter(Me=>{const me=a[Me];if(go(me)!==te)return!1;if(me&&typeof me=="object"){const be=me.meta;if(be&&typeof be=="object"&&be.mirrored===!0)return!1}return!Me.startsWith("mirror_")}).length;q&&(ie*=2),T.push(k.length),W.push(G.length),V.push(ie),E+=ie}z=T.join(","),U=W.join(","),w=V.join(",")}const O=_.map(B=>{const T=a[B],W=go(T),te=(W?D.includes(W):!1)?"K":"A",K=Nt((T==null?void 0:T.x)??0),k=Nt((T==null?void 0:T.y)??0),G=Nt((T==null?void 0:T.r)??0);return{name:B,type:te,x:K,y:k,r:G}});O.sort((B,T)=>B.x!==T.x?B.x-T.x:B.y!==T.y?B.y-T.y:B.r!==T.r?B.r-T.r:B.name.localeCompare(T.name));const M=O.map(B=>`${B.type}${B.x.toString()};${B.y.toString()};${B.r.toString()}`).join("|"),N=`${p}|${j}|${M}`,ee=Ei(N).substring(0,12),Z=!y&&b?E*2:E;return{total_generation_time_ms:r,count_outlines:g,count_raw_outlines:d,count_pcbs:f,count_cases:m,is_reversible:b,is_mirrored:y,count_zones:C,matrix_zones:L,has_matrix:I,matrix_col_counts:z,matrix_row_counts:U,matrix_key_counts:w,matrix_keys:E,keyboard_keys:Z,config_id:ee,previous_config_id:o}}const Oe=e=>Array.isArray(e)&&e.length===3&&typeof e[0]=="string"&&typeof e[1]=="string"&&typeof e[2]=="string",_r=(e,t,r)=>!r||r.length===0?{hasConflict:!1}:r.some(s=>Oe(s)&&s[0]===e&&s[1]===t)?{hasConflict:!0,conflictingName:t}:{hasConflict:!1},Pi=(e,t)=>{if(!t||t.length===0)return[];const r=[];for(const o of e){if(!Oe(o))continue;const[s,a]=o,c=_r(s,a,t);c.hasConflict&&r.push({injection:o,conflict:c})}return r},vr=(e,t,r)=>{if(!r||r.length===0)return t;const o=new Set(r.filter(c=>Oe(c)&&c[0]===e).map(c=>c[1]));let s=1,a=`${t}_${s}`;for(;o.has(a);)s++,a=`${t}_${s}`;return a},Ut=(e,t,r)=>{const o=t?[...t]:[];for(const s of e){if(!Oe(s)){console.warn("[mergeInjectionArraysWithResolution] Skipping invalid injection format:",s);continue}const[a,c,l]=s;if(!_r(a,c,o).hasConflict)o.push([a,c,l]);else{if(r==="skip")continue;if(r==="overwrite"){const d=o.findIndex(f=>Oe(f)&&f[0]===a&&f[1]===c);d!==-1&&(o[d]=[a,c,l])}else if(r==="keep-both"){const d=vr(a,c,o);o.push([a,d,l])}}}return o},St=e=>{const[t,r]=h.useState([]),o=t.length>0?t[0]:null,[s,a]=h.useState(null),[c,l]=h.useState(null),[g,d]=h.useState(null),f=h.useCallback(async(v,p,j=null,$)=>{var I,z,U;const C=$||e.getCurrentInjections();if(v.length===0){e.setInjectionInput(C),e.setConfigInput(p),await e.generateNow(p,C,{pointsonly:!1}),await((I=e.onComplete)==null?void 0:I.call(e,p,C));return}const P=v.filter(w=>Oe(w)?!0:(console.warn("[useInjectionConflictResolution] Skipping invalid injection format:",w),!1));if(P.length===0){e.setInjectionInput(C),e.setConfigInput(p),await e.generateNow(p,C,{pointsonly:!1}),await((z=e.onComplete)==null?void 0:z.call(e,p,C));return}const A=Pi(P,C);if(A.length>0&&!j){const w=A.map(E=>({injection:E.injection,conflict:E.conflict}));F("conflict_encountered",{conflict_count:A.length}),r(w),a(P),l(p),d(C);return}const L=Ut(P,C,j||"skip");e.setInjectionInput(L),e.setConfigInput(p),await e.generateNow(p,L,{pointsonly:!1}),await((U=e.onComplete)==null?void 0:U.call(e,p,L))},[e]),m=h.useCallback(async(v,p)=>{var j,$;if(!(!s||!c||t.length===0))if(p){F("conflict_resolved",{strategy:v,apply_to_all:!0,remaining_count:t.length});const C=Ut(s,g||e.getCurrentInjections(),v);e.setInjectionInput(C),e.setConfigInput(c),await e.generateNow(c,C,{pointsonly:!1}),await((j=e.onComplete)==null?void 0:j.call(e,c,C)),r([]),a(null),l(null),d(null)}else{F("conflict_resolved",{strategy:v,apply_to_all:!1,remaining_count:t.length});const C=t[0],[P,A]=C.injection,D=C.injection,L=t.slice(1);r(L);let I=[...g||e.getCurrentInjections()],z=[...s||[]];if(v==="overwrite")I=I.filter(U=>!(U[0]===P&&U[1]===A));else if(v==="skip")z=z.filter(U=>!(U[0]===P&&U[1]===A&&U[2]===D[2]));else if(v==="keep-both"){const U=vr(P,A,I),w=[P,U,D[2]];I=[...I,w],z=z.filter(E=>!(E[0]===P&&E[1]===A&&E[2]===D[2]))}if(d(I),a(z),L.length===0){const U=Ut(z,I,"skip");e.setInjectionInput(U),e.setConfigInput(c),await e.generateNow(c,U,{pointsonly:!1}),await(($=e.onComplete)==null?void 0:$.call(e,c,U)),a(null),l(null),d(null)}}},[s,c,g,t,e]),b=h.useCallback(()=>{var v;F("conflict_cancelled",{remaining_count:t.length}),r([]),a(null),l(null),d(null),(v=e.setError)==null||v.call(e,"Loading cancelled by user")},[e,t.length]);return{currentConflict:h.useMemo(()=>o?{name:o.injection[1],type:o.injection[0]}:null,[o]),processInjectionsWithConflictResolution:f,handleConflictResolution:m,handleConflictCancel:b}},Li={templates:"4.3.0",outlines:"4.3.0"},nt=()=>Xe.version,mo=e=>{const t=e.split("-")[0].replace(/^v/,"").split(".");for(;t.length<3;)t.push("0");return t.length>3||!t.every(r=>/^\d+$/.test(r))?null:[Number(t[0]),Number(t[1]),Number(t[2])]},zi=(e,t)=>{const r=mo(e),o=mo(t);if(!r||!o)return!1;const[s,a,c]=r,[l,g,d]=o;return s===l&&(a>g||a===g&&c>=d)},Ri=(e,t)=>{const r=We(t),o=We(Li[e]);return r!==null&&o!==null?tn(r,o):!1},Ai=()=>({templates:"",outlines:""}),ue=e=>{if(typeof window<"u"&&window.location)try{const o=new URLSearchParams(window.location.search).get(`ff_${e}`);if(o==="true")return!0;if(o==="false")return!1}catch(r){console.warn("[FeatureFlags] Failed to check URL query parameters:",r)}const t=Ai()[e];return t==="true"?!0:t==="false"?!1:Ri(e,nt())},Di=50*1024*1024,Ni=10*1024*1024,Wt=(e,t)=>{const r=`${t}/`;let o=e;return o.startsWith(r)&&(o=o.substring(r.length)),o=o.replace(/\.js$/,""),o},Ui=e=>{let t=e.file("config.yaml")||e.file("config.yml");if(!t){const r=e.file(/^config\.(yaml|yml)$/i);r&&r.length>0&&(t=r[0])}if(!t)throw new Error("The archive is missing a config.yaml file in the root directory.");return t},on=(e,t)=>{if(t&&e>Di)throw new Error(`File exceeds the maximum size limit of 50MB for archives (current size: ${(e/(1024*1024)).toFixed(1)}MB).`);if(!t&&e>Ni)throw new Error(`File exceeds the maximum size limit of 10MB for text files (current size: ${(e/(1024*1024)).toFixed(1)}MB).`)},jr=(e,t,r)=>{const o=[];return e.forEach(s=>o.push(["footprint",s.name,s.content])),t.forEach(s=>o.push(["outline",s.name,s.content])),r.forEach(s=>o.push(["template",s.name,s.content])),o},Wi=async e=>{let t;try{t=await mn.loadAsync(e)}catch{throw new Error("The file appears to be corrupted. Please verify the file and try again.")}const o=await Ui(t).async("string"),s=[],a=[];return t.forEach((c,l)=>{if(!(l.dir||!c.endsWith(".js"))){if(c.startsWith("footprints/")){const g=l.async("string").then(d=>{const f=Wt(c,"footprints");s.push({type:"footprint",name:f,content:d})});a.push(g)}else if(c.startsWith("outlines/")&&ue("outlines")){const g=l.async("string").then(d=>{const f=Wt(c,"outlines");s.push({type:"outline",name:f,content:d})});a.push(g)}else if(c.startsWith("templates/")&&ue("templates")){const g=l.async("string").then(d=>{const f=Wt(c,"templates");s.push({type:"template",name:f,content:d})});a.push(g)}}}),await Promise.all(a),{config:o,injections:s}},Oi=40,Fi=3;class se extends Error{constructor(t){super(t),this.name="RateLimitError"}}const Mi=/^[A-Z][a-z]{2}, \d{2} [A-Z][a-z]{2} \d{4} \d{2}:\d{2}:\d{2} GMT$/,Bi=e=>{const t=(e==null?void 0:e.trim())??"";let r;if(/^\d+$/.test(t))r=Number(t);else if(Mi.test(t))r=Math.ceil((Date.parse(t)-Date.now())/1e3);else return null;return r>0?r:null},Ti=e=>{const[t,r]=e<60?[e,"second"]:e<3600?[Math.ceil(e/60),"minute"]:[Math.ceil(e/3600),"hour"];return`${t} ${r}${t===1?"":"s"}`},et=(e,t)=>{const r=Bi(t.headers.get("Retry-After")),o=r===null?"":` ${Ti(r)}`;return`Too many requests to ${e}. Please wait${o} and try again.`};class tt extends Error{constructor(t){super(t),this.name="NotFoundError"}}class Gi{constructor(){Ke(this,"providers",[]);Ke(this,"providersByHostname",new Map)}register(t,r){this.providers.push(t),r&&this.providersByHostname.set(r,t)}resolveHostname(t){return this.providersByHostname.get(t)??null}resolve(t){const r=t.trim();for(const o of this.providers)if(o.canHandle(r))return o;return/^[a-zA-Z0-9-]+\/[a-zA-Z0-9_.-]+$/.test(r)&&this.providers[0]||null}}const Fe=new Gi,Hi=e=>{const t=[],r=e.split(`
`);let o={};for(const s of r){const a=s.trim();if(a.startsWith("[submodule"))o.path&&o.url&&t.push({path:o.path,url:o.url}),o={};else{const c=a.indexOf("=");if(c!==-1){const l=a.substring(0,c).trim(),g=a.substring(c+1).trim();l==="path"?o.path=g:l==="url"&&(o.url=g)}}}return o.path&&o.url&&t.push({path:o.path,url:o.url}),t},bo=e=>/^[A-Za-z0-9_.-]+$/.test(e)&&e!=="."&&e!=="..",$r=e=>{if(e.length!==2)return null;const[t,r]=e,o=r.replace(/\.git$/,"");return!bo(t)||!bo(o)?null:{owner:t,repo:o}},Vi=e=>e.startsWith("ssh://")||!e.includes("://")&&/^[^/]*:/.test(e),Ki=/^ssh:\/\/[\w.-]+@([^/:]+)(?::\d+)?\/(.*)$/,qi=/^[\w.-]+@([^/:]+):(.*)$/,Ji=(e,t)=>{const o=(t.startsWith("ssh://")?Ki:qi).exec(t);if(!o)return null;const[,s,a]=o,c=$r(a.replace(/\/$/,"").split("/"));if(!c)return null;const l=s.toLowerCase(),g=Fe.resolveHostname(l);return g instanceof ot?{provider:g,host:void 0,...c}:e.host&&new URL(e.host).hostname===l?{...e,...c}:null},Yi=(e,t)=>{if(Vi(t))return Ji(e,t);if(!t.startsWith("./")&&!t.startsWith("../")){const a=Fe.resolve(t);if(!(a instanceof ot))return null;try{const{owner:c,repo:l,host:g}=a.parseUrl(t);return{provider:a,owner:c,repo:l,host:g}}catch{return null}}const r=[e.owner,e.repo];let o=t.endsWith("/")?t.slice(0,-1):t;for(;o.startsWith("./")||o.startsWith("../");)if(o.startsWith("./"))o=o.slice(2);else{if(r.pop()===void 0)return null;o=o.slice(3)}r.push(...o.split("/"));const s=$r(r);return s&&{...e,...s}};class ot{async fetchConfig(t){console.log(`[GitHub] Starting fetch from URL: ${t}`);const r=this.parseUrl(t),{owner:o,repo:s,branch:a,filePath:c,isRepoRoot:l}=r,g=r.host,d=[],f=[],m=[],b=new Map,y=async(p,j,$,C,P)=>{try{const A=await this.fetchFileContent(o,s,".gitmodules",j,g),D=Hi(A);for(const L of D)if(L.path.includes($)||L.path.includes(C)&&ue("outlines")||L.path.includes(P)&&ue("templates")){const I=L.path.includes(C),z=L.path.includes(P),U=I?C:z?P:$,w=I?f:z?m:d,E=L.path.substring(L.path.indexOf(U)+U.length+1),_=Yi({provider:this,owner:o,repo:s,host:g},L.url);if(!_){console.warn(`Skipped submodule ${L.path}: the app cannot read its URL`);continue}const O=B=>_.provider.fetchFootprintsFromDirectory(_.owner,_.repo,"",B,[".js"],_.host),M=b.get(L.path);let N=[],H="the listing of its folder gives no pinned commit";if(M)try{N=await O(M),H=`no file loaded at its pinned commit ${M}`}catch(B){if(B instanceof se)throw B;H=B instanceof tt?`${L.url} has no commit ${M}`:`the read at its pinned commit ${M} failed with ${B}`}let ee="";if(N.length)ee=`at its pinned commit ${M}`;else for(const B of["main","master"])try{N=await O(B),ee=`from its branch ${B}, because ${H}`;break}catch(T){if(T instanceof se)throw T;if(!(T instanceof tt)||B==="master"){console.warn(`Failed to fetch submodule footprints from ${L.url}`);break}}ee&&console.log(`[GitHub] Read submodule ${L.path} ${ee}`);const Z=N.map(B=>({name:E?`${E}/${B.name}`:B.name,content:B.content}));w.push(...Z)}}catch(A){if(A instanceof se)throw A}};if(!l){if(!c)throw new Error("Invalid URL. File path not specified.");const p=await this.fetchFileContent(o,s,c,a,g);on(p.length,!1);const j=c.split("/").pop()||"";if(!(j==="config.yaml"||j==="config.yml"))return{config:p,footprints:[],outlines:[],templates:[],configPath:j};const C=c.substring(0,c.lastIndexOf("/")),P=C?`${C}/footprints`:"footprints",A=C?`${C}/outlines`:"outlines",D=C?`${C}/templates`:"templates";try{const L=await this.fetchFootprintsFromDirectory(o,s,P,a,[".js"],g,b);d.push(...L)}catch(L){if(L instanceof se)throw L}if(ue("outlines"))try{const L=await this.fetchFootprintsFromDirectory(o,s,A,a,[".js",".svg"],g,b);f.push(...L)}catch(L){if(L instanceof se)throw L}if(ue("templates"))try{const L=await this.fetchFootprintsFromDirectory(o,s,D,a,[".js"],g,b);m.push(...L)}catch(L){if(L instanceof se)throw L}return await y(C,a,P,A,D),{config:p,footprints:d,outlines:f,templates:m,configPath:j}}const v=async p=>{let j="",$="",C=!0;try{j=await this.fetchFileContent(o,s,"config.yaml",p,g),$=""}catch(L){if(L instanceof se)throw L;try{j=await this.fetchFileContent(o,s,"config.yml",p,g),$=""}catch(I){if(I instanceof se)throw I;try{j=await this.fetchFileContent(o,s,"ergogen/config.yaml",p,g),$="ergogen"}catch(z){if(z instanceof se)throw z;try{j=await this.fetchFileContent(o,s,"ergogen/config.yml",p,g),$="ergogen"}catch(U){if(U instanceof se)throw U;const{configYamls:w,anyYamls:E}=await this.bfsForYamlFiles(o,s,p,g);if(w.length>0){const _=w[0];j=await this.fetchFileContent(o,s,_,p,g),$=_.includes("/")?_.substring(0,_.lastIndexOf("/")):""}else if(E.length>0){const _=E[0];j=await this.fetchFileContent(o,s,_,p,g),$=_.includes("/")?_.substring(0,_.lastIndexOf("/")):"",C=!1}else throw new Error("No YAML configuration files found in repository")}}}}if(on(j.length,!1),!C)return{config:j,footprints:[],outlines:[],templates:[],configPath:$};const P=$?`${$}/footprints`:"footprints",A=$?`${$}/outlines`:"outlines",D=$?`${$}/templates`:"templates";try{const L=await this.fetchFootprintsFromDirectory(o,s,P,p,[".js"],g,b);d.push(...L)}catch(L){if(L instanceof se)throw L}if(ue("outlines"))try{const L=await this.fetchFootprintsFromDirectory(o,s,A,p,[".js",".svg"],g,b);f.push(...L)}catch(L){if(L instanceof se)throw L}if(ue("templates"))try{const L=await this.fetchFootprintsFromDirectory(o,s,D,p,[".js"],g,b);m.push(...L)}catch(L){if(L instanceof se)throw L}return await y($,p,P,A,D),{config:j,footprints:d,outlines:f,templates:m,configPath:$}};if(a!=="main")return await v(a);try{return await v("main")}catch(p){if(p instanceof se)throw p;return await v("master")}}async fetchFootprintsFromDirectory(t,r,o,s,a,c,l){const g=[],d=async f=>{try{const m=await this.listDirectory(t,r,f,s,c);for(const b of m){const y=b.path.startsWith(f)?b.path:f?`${f}/${b.path}`:b.path;if(b.type==="file"){if(a.some(p=>b.name.endsWith(p)))try{const p=await this.fetchFileContent(t,r,y,s,c),j=o?y.slice(o.length+1).replace(/\.[^/.]+$/,""):y.replace(/\.[^/.]+$/,"");console.log(`[GitHub] Loaded footprint: ${j}`),g.push({name:j,content:p})}catch(p){if(p instanceof se)throw p;const j=p;console.warn(`Failed to fetch file content: ${y}`,j.stack||j)}}else b.type==="dir"?await d(y):b.type==="submodule"&&(l==null||l.set(y,b.commit))}}catch(m){if(m instanceof se||f===o)throw m}};return await d(o),g}async bfsForYamlFiles(t,r,o,s){const a=[],c=[],l=[{path:"",depth:0}],g=new Set;let d=0;for(;l.length>0&&d<Oi;){const{path:f,depth:m}=l.shift();if(!g.has(f)){g.add(f);try{d++;const b=await this.listDirectory(t,r,f,o,s);for(const y of b)if(y.type==="file"){const v=y.name.toLowerCase();(v.endsWith(".yaml")||v.endsWith(".yml"))&&!v.startsWith(".")&&v.replace(/\.(yaml|yml)$/,"")!=="metadata"&&v.replace(/\.(yaml|yml)$/,"")!=="virtual_env"&&(y.name==="config.yaml"||y.name==="config.yml"?a.push(y.path):c.push(y.path))}else y.type==="dir"&&m<Fi&&(y.name.startsWith(".")||l.push({path:y.path,depth:m+1}));if(a.length>0||c.length>0&&(l.length===0||l[0].depth>m))break}catch(b){if(b instanceof se)throw b;continue}}}return{configYamls:a,anyYamls:c}}}const Xi=(e,t)=>{var l,g,d,f;if(!e)return{isLimitExceeded:!1,error:null};if(t.includes("raw.githubusercontent.com"))return e.status===429?(console.warn("[GitHub] Raw content rate limit exceeded (429). Please wait 30 minutes and try again."),{isLimitExceeded:!0,error:"You've reached your hourly request allowance for loading content from GitHub. Please wait 30 minutes and try again."}):{isLimitExceeded:!1,error:null};const o=((l=e.headers)==null?void 0:l.get("X-RateLimit-Limit"))||"unknown",s=((g=e.headers)==null?void 0:g.get("X-RateLimit-Remaining"))||"unknown",a=((d=e.headers)==null?void 0:d.get("X-RateLimit-Used"))||"unknown",c=((f=e.headers)==null?void 0:f.get("X-RateLimit-Reset"))||"unknown";if(console.log(`[GitHub Rate Limit] Limit: ${o}, Remaining: ${s}, Used: ${a}, Reset: ${c}`),e.status===429)return{isLimitExceeded:!0,error:et("api.github.com",e)};if(e.status===403&&s==="0")return console.warn("[GitHub] Rate limit exceeded. Please wait and try again in about an hour."),{isLimitExceeded:!0,error:"Cannot load from GitHub right now. You've used your hourly request allowance. Please wait about an hour and try again."};if(s!=="unknown"&&o!=="unknown"){const m=parseInt(o),b=parseInt(s),y=(m-b)/m*100;if(y>=80&&b>0)return console.warn(`[GitHub] Approaching rate limit: ${y.toFixed(1)}% used`),{isLimitExceeded:!1,error:"Loading from GitHub may become unavailable soon. You've used most of your hourly request allowance. This will reset within an hour."}}return{isLimitExceeded:!1,error:null}};class Zi extends ot{constructor(){super(...arguments);Ke(this,"rateLimitWarning",null)}canHandle(r){const o=r.trim();return o.includes("github.com")||/^[a-zA-Z0-9-]+\/[a-zA-Z0-9_.-]+$/.test(o)}parseUrl(r){const o=r.trim();let s="",a="",c="main",l,g=!0;const d=!o.includes("github.com");if(d){const f=o.split("/").filter(Boolean);if(f.length<2)throw new Error("Invalid GitHub repository format. Must contain owner and repository.");s=f[0],a=f[1],g=f.length===2||f.length===4&&f[2]==="tree",g?f.length===4&&(c=f[3]):f[2]==="blob"||f[2]==="tree"?(c=f[3],l=f.slice(4).join("/")):l=f.slice(2).join("/")}else{let f=o;f.match(/^(https?:\/\/)/i)||(f=`https://${f}`);const m=f.endsWith("/")?f.slice(0,-1):f,y=new URL(m).pathname.split("/").filter(Boolean);if(y.length<2)throw new Error("Invalid GitHub URL. Must contain owner and repository.");s=y[0],a=y[1],g=y.length===2||y.length===4&&y[2]==="tree",g?y.length===4&&(c=y[3]):y[2]==="blob"||y[2]==="tree"?(c=y[3],l=y.slice(4).join("/")):l=y.slice(2).join("/")}return a.endsWith(".git")&&(a=a.slice(0,-4)),{owner:s,repo:a,branch:c,filePath:l,isRepoRoot:g,baseUrl:d?`https://github.com/${s}/${a}`:o}}async fetchFileContent(r,o,s,a){const c=`https://raw.githubusercontent.com/${r}/${o}/${a}/${s}`,l=await fetch(c);if(this.checkRateLimits(l,c),!l.ok)throw new Error(`Failed to fetch file content from GitHub: ${l.status}`);return await l.text()}async listDirectory(r,o,s,a){const c=`https://api.github.com/repos/${r}/${o}/contents/${s}?ref=${a}`,l=await fetch(c);if(this.checkRateLimits(l,c),!l.ok){const f=`Failed to list directory from GitHub: ${l.status}`;throw l.status===404?new tt(f):new Error(f)}const g=await l.json();let d=[];if(Array.isArray(g))d=g;else if(g&&typeof g=="object"&&"tree"in g&&Array.isArray(g.tree))d=g.tree;else throw new Error("Target path is not a directory");return d.map(f=>{const m=f.name||f.path.split("/").pop()||"";return f.type==="file"&&f.download_url===null?{name:m,path:f.path,type:"submodule",commit:f.sha}:{name:m,path:f.path,type:f.type==="tree"?"dir":f.type==="blob"?"file":f.type}})}checkRateLimits(r,o){const s=Xi(r,o);if(s.error&&!this.rateLimitWarning&&(this.rateLimitWarning=s.error),s.isLimitExceeded)throw new se(s.error||"Rate limit exceeded")}async fetchConfig(r){this.rateLimitWarning=null;const o=await super.fetchConfig(r);return this.rateLimitWarning&&(o.rateLimitWarning=this.rateLimitWarning),o}}Fe.register(new Zi,"github.com");const Cr=async e=>{const t=Fe.resolve(e);if(!t)throw new Error(`Unsupported repository provider URL: ${e}`);return t.fetchConfig(e)};function Sr(e){return e.get("github")||e.get("codeberg")||e.get("forgejo")||e.get("gitea")||null}const Qi="Forgejo/Gitea requires a URL including the host (e.g., host/owner/repo)";function Er(e,t){const r=t.trim();if(r.includes("://")||r.includes("github.com")||r.includes("codeberg.org"))return{url:r};switch(e){case"github":return{url:`https://github.com/${r}`};case"codeberg":return{url:`https://codeberg.org/${r}`};case"forgejo":{const o=r.split("/");return o.length>=2&&o[0].includes(".")?{url:`https://${r}`}:{error:Qi}}}}class es extends ot{canHandle(t){return t.includes("codeberg.org")}parseUrl(t){const r=t.trim();let o="",s="",a="main",c,l=!0;const g=!r.includes("codeberg.org");if(g){const d=r.split("/").filter(Boolean);if(d.length<2)throw new Error("Invalid Codeberg repository format. Must contain owner and repository.");o=d[0],s=d[1],l=d.length===2||d.length===5&&d[2]==="src"&&(d[3]==="branch"||d[3]==="commit"),l?d.length===5&&(a=d[4]):d.length>=5&&d[2]==="src"&&(d[3]==="branch"||d[3]==="commit")?(a=d[4],c=d.slice(5).join("/")):c=d.slice(2).join("/")}else{let d=r;d.match(/^(https?:\/\/)/i)||(d=`https://${d}`);const f=d.endsWith("/")?d.slice(0,-1):d,b=new URL(f).pathname.split("/").filter(Boolean);if(b.length<2)throw new Error("Invalid Codeberg URL. Must contain owner and repository name.");o=b[0],s=b[1],l=b.length===2||b.length===5&&b[2]==="src"&&(b[3]==="branch"||b[3]==="commit"),l?b.length===5&&(a=b[4]):b.length>=5&&b[2]==="src"&&(b[3]==="branch"||b[3]==="commit")?(a=b[4],c=b.slice(5).join("/")):c=b.slice(2).join("/")}return s.endsWith(".git")&&(s=s.slice(0,-4)),{owner:o,repo:s,branch:a,filePath:c,isRepoRoot:l,baseUrl:g?`https://codeberg.org/${o}/${s}`:r}}async fetchFileContent(t,r,o,s){const a=`https://codeberg.org/api/v1/repos/${t}/${r}/raw/${o}?ref=${s}`,c=await fetch(a);if(c.status===429)throw new se(et("codeberg.org",c));if(!c.ok)throw new Error(`Failed to fetch file content from Codeberg API: ${c.status}`);return await c.text()}async listDirectory(t,r,o,s){const a=o?`/${o}`:"",c=`https://codeberg.org/api/v1/repos/${t}/${r}/contents${a}?ref=${s}`,l=await fetch(c);if(l.status===429)throw new se(et("codeberg.org",l));if(!l.ok){const d=`Failed to list directory from Codeberg API: ${l.status}`;throw l.status===404?new tt(d):new Error(d)}const g=await l.json();if(!Array.isArray(g))throw new Error("Target path is not a directory");return g.map(d=>{const f=d.path||d.name;return d.type==="submodule"?{name:d.name,path:f,type:"submodule",commit:d.sha}:{name:d.name,path:f,type:d.type}})}}Fe.register(new es,"codeberg.org");class ts extends ot{canHandle(t){const r=t.trim();return r.match(/^(https?:\/\/)/i)?!r.includes("github.com")&&!r.includes("codeberg.org"):!1}parseUrl(t){const r=t.trim();let o="",s="",a="main",c,l=!0,g=r;g.match(/^(https?:\/\/)/i)||(g=`https://${g}`);const d=g.endsWith("/")?g.slice(0,-1):g,f=new URL(d),m=f.origin,b=f.pathname.split("/").filter(Boolean);if(b.length<2)throw new Error("Invalid Forgejo/Gitea URL. Must contain owner and repository name.");return o=b[0],s=b[1],l=b.length===2||b.length===5&&b[2]==="src"&&(b[3]==="branch"||b[3]==="commit"),l?b.length===5&&(a=b[4]):b.length>=5&&b[2]==="src"&&(b[3]==="branch"||b[3]==="commit")?(a=b[4],c=b.slice(5).join("/")):c=b.slice(2).join("/"),s.endsWith(".git")&&(s=s.slice(0,-4)),{owner:o,repo:s,branch:a,filePath:c,isRepoRoot:l,baseUrl:r,host:m}}async fetchFileContent(t,r,o,s,a){const c=`${a}/api/v1/repos/${t}/${r}/raw/${o}?ref=${s}`,l=await fetch(c);if(l.status===429)throw new se(et(new URL(a).host,l));if(!l.ok)throw new Error(`Failed to fetch file content from Gitea/Forgejo API: ${l.status}`);return await l.text()}async listDirectory(t,r,o,s,a){const c=o?`/${o}`:"",l=`${a}/api/v1/repos/${t}/${r}/contents${c}?ref=${s}`,g=await fetch(l);if(g.status===429)throw new se(et(new URL(a).host,g));if(!g.ok){const f=`Failed to list directory from Gitea/Forgejo API: ${g.status}`;throw g.status===404?new tt(f):new Error(f)}const d=await g.json();if(!Array.isArray(d))throw new Error("Target path is not a directory");return d.map(f=>{const m=f.path||f.name;return f.type==="submodule"?{name:f.name,path:m,type:"submodule",commit:f.sha}:{name:f.name,path:m,type:f.type}})}}const ns=new ts;Fe.register(ns);const os=({processInjectionsWithConflictResolution:e,setError:t,showAddressError:r})=>{const[o,s]=h.useState(!1),a=h.useRef(!1);return h.useEffect(()=>{const c=async()=>{const l=new URLSearchParams(window.location.search),g=l.get("github"),d=l.get("codeberg");let f=Sr(l);if(f){if(d&&!d.includes("codeberg.org"))f=`https://codeberg.org/${d}`;else if(g&&!g.includes("github.com"))f=`https://github.com/${g}`;else if(!g&&!d){const m=Er("forgejo",f);if("error"in m){r(m.error);return}f=m.url}s(!0),console.log("[useConfigLoader] Loading from URL parameter:",f);try{const m=await Cr(f);console.log("[useConfigLoader] Fetch result:",{configLength:m.config.length,footprintsCount:m.footprints.length,outlinesCount:m.outlines.length,configPath:m.configPath,rateLimitWarning:m.rateLimitWarning}),m.rateLimitWarning&&t(m.rateLimitWarning);const b=jr(m.footprints,m.outlines,m.templates);await e(b,m.config)}catch(m){console.error("[useConfigLoader] Failed to load from remote repository:",m),r(`Failed to load from remote repository: ${m instanceof Error?m.message:String(m)}`)}finally{s(!1)}}};a.current||(a.current=!0,c())},[e,t,r]),{isLoading:o}},wo="background-preview-",rs=()=>({version:0,active:null,settledVersion:null,settledRequestKey:null}),is=e=>!e||!e.startsWith(wo)?null:e.slice(wo.length),ss=(e,t,r,o)=>JSON.stringify([e,t,r,o]),as=(e,t,r)=>{var s;return r?(((s=e.active)==null?void 0:s.requestKey)??e.settledRequestKey)===t:!1},cs=(e,t)=>{e.version+=1;const o={requestId:`${t.isManual?"ergogen-manual":"ergogen-generate"}-${e.version}-${t.now??Date.now()}`,version:e.version,targetConfigId:t.targetConfigId,requestKey:t.requestKey,isManual:t.isManual};return e.active=o,e.settledVersion=null,e.settledRequestKey=null,o},ls=(e,t)=>{const r=is(t.requestId);if(r!==null)return{kind:"background-preview",configId:r};if(!e.active||t.requestId!==e.active.requestId)return{kind:"stale"};const o=e.active;return e.active=null,t.type==="error"?(e.settledVersion=null,e.settledRequestKey=null,{kind:"active-error",isManual:o.isManual}):t.type==="success"?(e.settledVersion=o.version,e.settledRequestKey=o.requestKey,{kind:"active-success",version:o.version,targetConfigId:o.targetConfigId,isManual:o.isManual}):(e.settledVersion=null,e.settledRequestKey=null,{kind:"active-unknown",isManual:o.isManual})},ds=(e,t)=>e.active===null&&e.settledVersion!==null&&t===e.settledVersion,Ot=e=>{e.active=null,e.settledVersion=null,e.settledRequestKey=null},xo=e=>{e.version+=1,e.active=null,e.settledVersion=null,e.settledRequestKey=null},rn="ergogen:config",kt="ergogen:multi-config",sn="LOCAL_STORAGE_CONFIG",yo=5e3,Ir=e=>!e||!Array.isArray(e)?e:e.filter(t=>{if(!Array.isArray(t)||t.length!==3)return!0;const[r]=t;return!(r==="outline"&&!ue("outlines")||r==="template"&&!ue("templates"))}),us=e=>{if(!e||!Array.isArray(e))return null;const t=e.some(a=>Array.isArray(a)&&a[0]==="outline"),r=e.some(a=>Array.isArray(a)&&a[0]==="template"),o=t&&!ue("outlines"),s=r&&!ue("templates");if(o||s){const a=[];return o&&a.push("outlines"),s&&a.push("templates"),`Custom ${a.join(" and ")} were skipped because the respective feature flags are disabled in settings.`}return null},ps=e=>{if(!e||typeof e!="object")return null;const t=e;if(!t.pcbs||typeof t.pcbs!="object")return null;const r=t.pcbs;for(const o of Object.values(r))if(o&&typeof o=="object"&&(!o.template||o.template==="kicad5")){const s=o.footprints;if(s&&typeof s=="object"){for(const a of Object.values(s))if(a&&typeof a=="object"&&typeof a.what=="string"&&a.what.startsWith("ceoloide"))return'KiCad 5 is deprecated. Please add "template: kicad8" to your PCB definitions to avoid errors when opening PCB files with KiCad 8 or newer.'}}return null},hs=(e,t)=>{if(e&&typeof e=="object"){const r=e;return r.points&&t?{...r,pcbs:void 0,cases:void 0}:r}return e},an=e=>{var t;return((t=e==null?void 0:e.getRealtimeConfigInput)==null?void 0:t.call(e))??(e==null?void 0:e.configInput)??""},ko="Legacy Config",fs="Legacy Config (older)",Ft=()=>({version:2,activeConfigId:null,configs:[]}),gs=(e,t)=>{if(!e)return{container:Ft()};try{const r=JSON.parse(e);if(r&&typeof r.version=="number"){const o=(r.configs||[]).map(s=>({...s,createdAt:s.createdAt||t,updatedAt:s.updatedAt||t}));return{container:{...r,configs:o}}}}catch(r){return{container:Ft(),readError:r}}return{container:Ft()}},_o=e=>{if(e===null)return"";let t;try{t=JSON.parse(e)}catch{return e}return typeof t=="string"?t:e},Mt=e=>e.trim()==="",ms=(e,t,r)=>{const{container:o,readError:s}=gs(e.multiConfig,t),a=_o(e.legacyConfig),c=_o(e.singleConfig),l=Mt(c)?a:c;if(Mt(l))return{container:o,stored:e,readError:s};const g=o.configs.some(p=>p.name===ko),d=p=>g&&o.configs.some(j=>j.config===p),f=new Set(o.configs.map(p=>p.name)),m=(p,j)=>{let $=p;for(let C=2;f.has($);C++)$=`${p} ${C}`;return f.add($),{id:r(),name:$,config:j,createdAt:t,updatedAt:t}},b=[{name:fs,text:a===l?"":a},{name:ko,text:l}].filter(({text:p})=>!Mt(p)&&!d(p)).map(({name:p,text:j})=>m(p,j)),y={...e,legacyConfig:null,singleConfig:null};if(b.length===0)return{container:o,stored:y,readError:s};const v={version:2,activeConfigId:g?o.activeConfigId:b[b.length-1].id,configs:[...o.configs,...b]};return{container:v,stored:{...y,multiConfig:JSON.stringify(v)},readError:s}},Je=(e,t)=>{if(typeof window>"u")return t;try{const r=localStorage.getItem(e);return r!==null?JSON.parse(r):t}catch{return t}},vo=()=>({debug:Je("ergogen:config:debug",!1),autoGen:Je("ergogen:config:autoGen",!0),autoGen3D:Je("ergogen:config:autoGen3D",!0),kicanvasPreview:Je("ergogen:config:kicanvasPreview",!0),stlPreview:Je("ergogen:config:stlPreview",!0),sendUsageMetrics:Ct()}),Pr=h.createContext(null),Ne=()=>typeof window<"u"&&window.crypto&&window.crypto.randomUUID?window.crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,e=>{const t=Math.random()*16|0;return(e==="x"?t:t&3|8).toString(16)}),at=(e,t)=>{let r=0;for(const o of e){const s=o.name.match(t);if(s){const a=parseInt(s[1],10);!isNaN(a)&&a>r&&(r=a)}}return r+1},_t="ergogen:deleted-config",bs=e=>{try{const t=localStorage.getItem(_t),r={version:1,configs:[]};if(t){const s=JSON.parse(t);s&&Array.isArray(s.configs)&&(r.configs=s.configs,s.version!==void 0&&(r.version=s.version))}const o={...e,deletedAt:new Date().toISOString()};r.configs.push(o),localStorage.setItem(_t,JSON.stringify(r))}catch(t){console.error("Failed to save deleted config to storage:",t)}},jo=()=>{try{const e=localStorage.getItem(_t);if(!e)return;const t=JSON.parse(e);if(!t||!Array.isArray(t.configs))return;let r=t.configs;const o=Date.now(),s=90*24*60*60*1e3;r=r.filter(c=>{const l=new Date(c.deletedAt).getTime();return o-l<=s}),r.length>100&&(r.sort((c,l)=>{const g=new Date(c.updatedAt).getTime(),d=new Date(l.updatedAt).getTime();return g-d}),r=r.slice(r.length-100));const a={version:t.version||1,configs:r};localStorage.setItem(_t,JSON.stringify(a))}catch(e){console.error("Failed to prune deleted configs:",e)}},$o=e=>{if(!e)return;let t="";if(typeof e=="string")t=e;else if(Array.isArray(e))t=e.join("");else return;return t=t.replace(/width="[^"]+"/,'width="284px"').replace(/height="[^"]+"/,'height="134px"'),t=t.replace(/<svg/,'<svg style="background-color: rgb(51,51,51);"'),t=t.replaceAll(/stroke="#000"/g,'stroke="#AAA"'),t=t.replaceAll(/stroke:#000/g,"stroke:#AAA"),t},fe=(e,t,r=2)=>{if(typeof window>"u")return;const o={version:r,activeConfigId:t,configs:e};localStorage.setItem(kt,JSON.stringify(o))},ws=()=>{if(typeof window>"u")return{version:2,activeConfigId:null,configs:[]};const e={multiConfig:localStorage.getItem(kt),legacyConfig:localStorage.getItem(sn),singleConfig:localStorage.getItem(rn)},t=ms(e,new Date().toISOString(),Ne);t.readError&&console.error("Failed to parse multi-config storage:",t.readError);const r=[[kt,"multiConfig"],[sn,"legacyConfig"],[rn,"singleConfig"]];for(const[o,s]of r){const a=t.stored[s];a!==e[s]&&(a===null?localStorage.removeItem(o):localStorage.setItem(o,a))}return t.container},xs=({initialInjectionInput:e,hashError:t,children:r})=>{const[o]=h.useState(()=>{if(typeof window>"u")return!1;const x=localStorage.getItem(sn),S=localStorage.getItem(rn);return!!(x||S)}),[s]=h.useState(()=>{if(typeof window>"u")return 2;const x=localStorage.getItem(kt);if(x)try{const S=JSON.parse(x);if(S&&typeof S.version=="number")return S.version}catch(S){console.warn("Failed to parse loaded version:",S)}return 1}),[a]=h.useState(()=>ws()),[c,l]=h.useState(()=>a.configs),[g,d]=h.useState(()=>a.activeConfigId),[f,m]=h.useState(!1),[b,y]=h.useState(null),[v,p]=h.useState(()=>{if(a.activeConfigId){const x=a.configs.find(S=>S.id===a.activeConfigId);return x?x.config:""}return""}),j=h.useRef(c),$=h.useRef(g),C=h.useRef(f),P=h.useRef(b),A=h.useRef(v);h.useEffect(()=>{j.current=c},[c]),h.useEffect(()=>{$.current=g},[g]),h.useEffect(()=>{C.current=f},[f]),h.useEffect(()=>{P.current=b},[b]),h.useEffect(()=>{A.current=v},[v]);const D=h.useRef(v);h.useEffect(()=>{D.current=v},[v]);const L=h.useCallback(x=>{D.current=x},[]),I=h.useCallback(()=>D.current,[]),z=h.useRef(void 0),U=h.useRef(null),w=h.useRef(null),E=h.useCallback(()=>{w.current&&(clearTimeout(w.current.timeoutId),w.current=null)},[]),_=h.useCallback(()=>{const x=w.current;x&&(E(),F(x.name,x.payload))},[E]),O=h.useCallback(()=>{if(_(),U.current){const{timeoutId:x,payload:S,configId:R}=U.current;clearTimeout(x),F("keyboard_generated",S),z.current=R,U.current=null}},[_]),M=h.useCallback(()=>{z.current=void 0,_(),U.current&&(clearTimeout(U.current.timeoutId),U.current=null)},[_]),[N,H]=uo("ergogen:injection",e),[ee,Z]=h.useState(null),[B,T]=h.useState(null),[W,V]=h.useState(null),[te,K]=h.useState(null),[k,G]=h.useState(null),[X,re]=h.useState(0),q=h.useRef(rs()),ae=h.useCallback(()=>{xo(q.current),G(null),le(!1),ye(!1)},[]),[ie,Me]=uo("ergogen:settings",vo()),me=(ie==null?void 0:ie.debug)??!1,ke=(ie==null?void 0:ie.autoGen)??!0,be=(ie==null?void 0:ie.autoGen3D)??!0,Be=(ie==null?void 0:ie.kicanvasPreview)??!0,Ee=(ie==null?void 0:ie.stlPreview)??!0,yn=h.useRef(Ee);yn.current=Ee;const[$e,Hr]=h.useState(Ct),Pt=h.useRef(ie);Pt.current=ie;const kn=h.useRef(ke);kn.current=ke;const Lt=h.useRef($e);Lt.current=$e;const xe=h.useCallback(x=>{const S=Pt.current||vo(),R=x(S);Pt.current=R,Me(R)},[Me]),_n=h.useCallback(x=>{xe(S=>{const R=typeof x=="function"?x(S.debug):x;return{...S,debug:R}})},[xe]),vn=h.useCallback(x=>{xe(S=>{const R=typeof x=="function"?x(S.autoGen):x;return{...S,autoGen:R}})},[xe]),jn=h.useCallback(x=>{xe(S=>{const R=typeof x=="function"?x(S.autoGen3D):x;return{...S,autoGen3D:R}})},[xe]),$n=h.useCallback(x=>{xe(S=>{const R=typeof x=="function"?x(S.kicanvasPreview):x;return{...S,kicanvasPreview:R}})},[xe]),Cn=h.useCallback(x=>{xe(S=>{const R=typeof x=="function"?x(S.stlPreview):x;return{...S,stlPreview:R}})},[xe]),Te=h.useCallback((x,S,R)=>{if(E(),R||!kn.current){F(x,S);return}const J=setTimeout(()=>{w.current=null,F(x,S)},yo);w.current={name:x,payload:S,timeoutId:J}},[E]),Sn=h.useCallback(x=>{const S=typeof x=="function"?x(Lt.current):x;Lt.current=S,xi(S),Hr(S),xe(R=>({...R,sendUsageMetrics:S}))},[xe]);h.useEffect(()=>{wr()},[$e]);const[Ce,En]=h.useState(!1),[In,Vr]=h.useState(!1),[Pn,Ln]=h.useState(!1),[zn,Rn]=h.useState(!0),[An,Dn]=h.useState(!0),[Nn,le]=h.useState(!1),[Un,Ge]=h.useState(!1),we=h.useRef(null),Ie=h.useRef(null),[Wn,ye]=h.useState(!1),On=h.useRef(!0),zt=h.useRef(null);h.useEffect(()=>{jo()},[]),h.useEffect(()=>{t&&Z(t)},[t]);const Rt=h.useRef(null),Kr=h.useCallback(x=>{Rt.current=x,Z(x)},[]),Fn=h.useCallback(()=>{Rt.current=null,Z(null)},[]),Mn=h.useCallback(()=>T(null),[]),Bn=h.useCallback(()=>V(null),[]),Tn=h.useCallback(()=>K(null),[]),Gn=h.useCallback(x=>{var J,ne,Y,oe,pe,_e;const S=x.data,R=ls(q.current,S);if(R.kind==="background-preview"){const Q=R.configId;if(S.type==="success"&&S.results){const ce=S.results,Le=((ne=(J=ce.outlines)==null?void 0:J.preview)==null?void 0:ne.svg)||((Y=ce.demo)==null?void 0:Y.svg),He=$o(Le);He&&l(st=>{const Ve=st.map(de=>de.id===Q?{...de,previewSvg:He}:de);return fe(Ve,$.current,2),Ve})}else S.type==="error"&&console.warn(`Background generation failed for config ${Q}:`,S.error);return}if(R.kind!=="stale"){if(R.kind==="active-error"){const Q=S.type==="error"&&S.error||"Unknown worker error",ce=S.type==="error"?S.code:"UNCLASSIFIED";console.error("--- Ergogen worker error:",Q),Z(Q),le(!1),ye(!1),Te("generation_failed",{error_code:ce,error_kind:Qe[ce].kind,stored_configs_count:j.current.length,trigger:R.isManual?"manual":"auto"},R.isManual);return}if(R.kind==="active-success")if(S.type==="success"&&S.warnings&&S.warnings.length>0&&T(Q=>(Q?Q+`
`:"")+S.warnings.join(`
`)),S.type==="success"&&S.results){const Q=S.results,ce=zt.current?performance.now()-zt.current:0;Te("generation_completed",{duration_ms:Math.round(ce),points_count:Q.points?Object.keys(Q.points).length:0,pcbs_count:Q.pcbs?Object.keys(Q.pcbs).length:0,cases_count:Q.cases?Object.keys(Q.cases).length:0,has_outlines:!!Q.outlines,stored_configs_count:j.current.length,trigger:R.isManual?"manual":"auto"},R.isManual);try{const de=ge.dump(Q.canonical||{}),Se=ge.dump(Q.points||{}),je=Ii(de,Se,Math.round(ce),z.current);if(je.config_id!==z.current){U.current&&clearTimeout(U.current.timeoutId);const Xr=setTimeout(()=>{F("keyboard_generated",je),z.current=je.config_id,U.current=null},yo);U.current={timeoutId:Xr,payload:je,configId:je.config_id}}}catch(de){console.error("Failed to generate keyboard configuration analytics:",de)}const Le=((pe=(oe=Q.outlines)==null?void 0:oe.preview)==null?void 0:pe.svg)||((_e=Q.demo)==null?void 0:_e.svg),He=$o(Le),st=R.targetConfigId;He&&st&&l(de=>{const Se=de.map(je=>je.id===st?{...je,previewSvg:He}:je);return fe(Se,$.current,2),Se});let Ve=!1;if(yn.current&&Q.cases&&Object.keys(Q.cases).length>0){for(const de of Object.keys(Q.cases)){const Se=Q.cases[de];Se!=null&&Se.jscad&&(Q.cases[de].stl=void 0)}if(Ie.current){Ve=!0,ye(!0);const de={type:"batch_jscad_to_stl",results:Q,configVersion:R.version};Ie.current.postMessage(de)}}G(Q),re(de=>de+1),Ve||le(!1)}else le(!1);else le(!1),ye(!1)}},[Te]),Hn=h.useRef(Gn);Hn.current=Gn;const Vn=h.useCallback(x=>{const S=x.data;ds(q.current,S.configVersion)&&(S.type==="error"?(console.error("--- JSCAD worker error:",S.error),ye(!1),le(!1)):S.type==="success"&&S.results&&(G(S.results),re(R=>R+1),ye(!1),le(!1)))},[]),Kn=h.useRef(Vn);Kn.current=Vn;const ze=h.useCallback(()=>{we.current&&(we.current.terminate(),we.current=null,Ge(!1));const x=bn();return x?(x.onmessage=S=>Hn.current(S),x.onerror=S=>{x.terminate(),we.current===x&&(we.current=null,Ge(!1));const R=S.message||"Ergogen worker error";Ot(q.current),Z(R),le(!1),ye(!1),xt(S.message||"Worker crash",!1,"ergogen_worker","GENERATION_WORKER_FAILED")},we.current=x,Ge(!0)):(Ge(!1),console.warn("Failed to initialize Ergogen worker.")),x},[]);h.useEffect(()=>{if(we.current||ze(),!Ie.current){const x=pr();x?(x.onmessage=S=>Kn.current(S),x.onerror=S=>{ye(!1),le(!1),xt(S.message||"Worker crash",!1,"jscad_worker","STL_WORKER_FAILED")},Ie.current=x):console.warn("Failed to initialize JSCAD worker.")}return()=>{we.current&&(we.current.terminate(),we.current=null,Ge(!1)),Ie.current&&(Ie.current.terminate(),Ie.current=null)}},[ze]),h.useEffect(()=>{const x=()=>{document.visibilityState==="hidden"&&O()};return window.addEventListener("visibilitychange",x),window.addEventListener("pagehide",O),()=>{window.removeEventListener("visibilitychange",x),window.removeEventListener("pagehide",O),O()}},[O]);const At=h.useRef({debug:me,autoGen:ke,autoGen3D:be,kicanvasPreview:Be,stlPreview:Ee,sendUsageMetrics:$e});h.useEffect(()=>{const x={debug:me,autoGen:ke,autoGen3D:be,kicanvasPreview:Be,stlPreview:Ee,sendUsageMetrics:$e},{sendUsageMetrics:S,...R}=x;if(On.current)On.current=!1,At.current=x,F("settings_loaded",{...R});else{const J=At.current,ne=Object.keys(x).find(Y=>x[Y]!==J[Y]);At.current=x,F("setting_changed",{...ne?{setting_name:ne,setting_value:x[ne]}:{},...R})}},[me,ke,be,Be,Ee,$e]);const qn=h.useCallback(x=>{let S="UNKNOWN",R=null;try{R=JSON.parse(x),S="json"}catch{}try{R=ge.load(x),S="yaml"}catch{}return[S,R]},[]),rt=h.useCallback(async(x,S,R={pointsonly:!0})=>{const J=x===void 0||x===A.current?D.current??A.current:x;if(!J)return;const ne=Ir(S),Y=ss(J,ne,!!R.pointsonly,me);if(as(q.current,Y,R.skipIfCurrent))return;const[,oe]=qn(J);Z(ce=>ce===Rt.current?ce:null),T(null),V(null),le(!0),zt.current=performance.now();const pe=ps(oe);pe&&T(pe);const _e=us(S);_e&&V(_e);const Q=hs(oe,R.pointsonly)||J;try{const ce=we.current??ze();if(!ce){console.error("Worker not available for processing request."),Ot(q.current),le(!1),ye(!1),Z("Worker not available for processing request.");return}const Le=cs(q.current,{requestKey:Y,targetConfigId:$.current,isManual:!!R.isManual});ce.postMessage({type:"generate",inputConfig:Q,injectionInput:ne,requestId:Le.requestId,options:{debug:me,svg:!0}})}catch(ce){Ot(q.current),le(!1),ye(!1);const Le=typeof ce=="string"?ce:String(ce);Z(Le),Te("generation_failed",{error_code:"UNCLASSIFIED",error_kind:Qe.UNCLASSIFIED.kind,stored_configs_count:j.current.length,trigger:R.isManual?"manual":"auto"},!!R.isManual);return}},[qn,Z,T,V,le,me,Te,ze]),Re=h.useMemo(()=>or((x,S,R={pointsonly:!0})=>{if(we.current)return rt(x,S,{...R,skipIfCurrent:!0})},300),[rt]),Pe=h.useCallback(async(x,S,R={pointsonly:!0})=>{Re.cancel(),await rt(x,S,R)},[Re,rt]),it=h.useCallback(x=>{const S=A.current,R=typeof x=="function"?x(S):x;if(R!==S)if(p(R),C.current){if(R!==P.current){const ne=`Shared Config ${at(j.current,/^Shared\s+Config\s+(\d+)$/)}`,Y=Ne(),oe=new Date().toISOString(),pe={id:Y,name:ne,config:R||"",createdAt:oe,updatedAt:oe},_e=[...j.current,pe];l(_e),d(Y),m(!1),y(null),fe(_e,Y)}}else{const J=$.current;if(J){const ne=j.current.map(Y=>Y.id===J?{...Y,config:R||"",updatedAt:new Date().toISOString()}:Y);l(ne),fe(ne,J)}else{const Y=`Untitled ${at(j.current,/^Untitled\s+(\d+)$/)}`,oe=Ne(),pe=new Date().toISOString(),_e={id:oe,name:Y,config:R||"",createdAt:pe,updatedAt:pe},Q=[...j.current,_e];l(Q),d(oe),fe(Q,oe)}}},[]),Jn=h.useCallback(x=>{if(M(),ae(),x===null)d(null),$.current=null,m(!1),y(null),p(""),A.current="",fe(j.current,null);else{const S=j.current.find(R=>R.id===x);S&&(d(x),$.current=x,m(!1),y(null),p(S.config),A.current=S.config,fe(j.current,x),F("config_selected",{stored_configs_count:j.current.length}))}},[M,ae]),Yn=h.useCallback((x,S)=>{M(),ae();const R=at(j.current,/^Untitled\s+(\d+)$/),J=S||`Untitled ${R}`,ne=Ne(),Y=new Date().toISOString(),oe={id:ne,name:J,config:x,createdAt:Y,updatedAt:Y},pe=[...j.current,oe];return l(pe),d(ne),m(!1),y(null),p(x),F("config_created",{stored_configs_count:pe.length}),j.current=pe,$.current=ne,A.current=x,fe(pe,ne),ne},[M,ae]),Xn=h.useCallback((x,S)=>{const R=S.trim();if(!R)return Z("Configuration name cannot be empty"),!1;const J=j.current.find(oe=>oe.id===x);if(!J)return!1;if(J.name===R)return!0;if(j.current.some(oe=>oe.id!==x&&oe.name.trim().toLowerCase()===R.toLowerCase()))return Z(`A configuration named "${R}" already exists.`),!1;const Y=j.current.map(oe=>oe.id===x?{...oe,name:R,updatedAt:new Date().toISOString()}:oe);return l(Y),j.current=Y,fe(Y,$.current),F("config_renamed",{stored_configs_count:Y.length}),!0},[Z]),Zn=h.useCallback(x=>{M(),ae();const S=j.current.find(R=>R.id===x);if(S){const R=Ne(),J=new Date().toISOString(),ne={id:R,name:`${S.name} (Copy)`,config:S.config,createdAt:J,updatedAt:J},Y=[...j.current,ne];l(Y),d(R),m(!1),y(null),p(S.config),j.current=Y,$.current=R,A.current=S.config,fe(Y,R),F("config_duplicated",{stored_configs_count:Y.length})}},[M,ae]),Qn=h.useCallback(x=>{M();const S=$.current,R=j.current.find(oe=>oe.id===x),J=j.current.filter(oe=>oe.id!==x);l(J),j.current=J;const ne=S===x;J.length===0||ne?(ae(),d(null),$.current=null,p(""),A.current="",fe(J,null)):fe(J,S),R&&bs(R),F("config_deleted",{stored_configs_count:J.length})},[M,ae]),eo=h.useCallback(x=>{M(),ae(),m(!0),y(x),p(x)},[M,ae]),to=h.useCallback(()=>{if(!C.current)return;const S=`Shared Config ${at(j.current,/^Shared\s+Config\s+(\d+)$/)}`,R=Ne(),J=new Date().toISOString(),ne={id:R,name:S,config:A.current||"",createdAt:J,updatedAt:J},Y=[...j.current,ne];l(Y),j.current=Y,d(R),$.current=R,m(!1),y(null),fe(Y,R)},[]),no=h.useCallback(()=>{jo()},[]),oo=h.useMemo(()=>{if(f)return"Shared Config";if(g){const x=c.find(S=>S.id===g);return x?x.name:""}return""},[f,g,c]),qr=h.useMemo(()=>({setInjectionInput:H,setConfigInput:it,generateNow:Pe,getCurrentInjections:()=>N||[],setError:Z}),[N,Pe,H,it,Z]),{currentConflict:ro,processInjectionsWithConflictResolution:Jr,handleConflictResolution:io,handleConflictCancel:so}=St(qr),{isLoading:ao}=os({processInjectionsWithConflictResolution:Jr,setError:Z,showAddressError:Kr}),co=h.useRef(null);h.useEffect(()=>{if(t||ao)return;const x=new URLSearchParams(window.location.search);!Sr(x)&&v&&(co.current=$.current,Pe(v,N,{pointsonly:!1}))},[ao]);const lo=h.useRef(Ce);h.useEffect(()=>{lo.current&&!Ce&&(xo(q.current),le(!1),ye(!1),ze(),v&&Pe(v,N,{pointsonly:!be})),lo.current=Ce},[Ce,v,N,be,Pe,ze]),h.useEffect(()=>{localStorage.setItem("ergogen:injection",JSON.stringify(N)),ke&&!Ce&&Re(v,N,{pointsonly:!be})},[v,N,ke,be,Ce,Re]),h.useEffect(()=>{Un&&(s===1||o)&&(console.log("Version 1 or legacy configuration detected on load. Triggering background preview generation for all configs missing a preview SVG..."),fe(j.current,$.current,2),j.current.forEach(x=>{var S;!x.previewSvg&&x.id!==co.current&&(console.log(`Triggering background preview generation for: ${x.name}`),(S=we.current)==null||S.postMessage({type:"generate",inputConfig:x.config,requestId:`background-preview-${x.id}`,options:{debug:!0,svg:!0}}))}))},[Un,s,o]);const Yr=h.useMemo(()=>({configInput:v,getRealtimeConfigInput:I,updateRealtimeConfigInput:L,setConfigInput:it,configs:c,activeConfigId:g,activeConfigName:oo,isPreview:f,selectConfig:Jn,createNewConfig:Yn,renameConfig:Xn,duplicateConfig:Zn,deleteConfig:Qn,loadPreview:eo,savePreviewConfig:to,pruneDeletedConfigs:no,injectionInput:N,setInjectionInput:H,processInput:Re,generateNow:Pe,error:ee,setError:Z,clearError:Fn,deprecationWarning:B,clearWarning:Mn,skippedWarning:W,clearSkippedWarning:Bn,info:te,setInfo:K,clearInfo:Tn,results:k,resultsVersion:X,setResultsVersion:re,showSettings:Ce,setShowSettings:En,isBulkDownloadOpen:In,setIsBulkDownloadOpen:Vr,showSideNav:Pn,setShowSideNav:Ln,showConfig:zn,setShowConfig:Rn,showDownloads:An,setShowDownloads:Dn,debug:me,setDebug:_n,autoGen:ke,setAutoGen:vn,autoGen3D:be,setAutoGen3D:jn,kicanvasPreview:Be,setKicanvasPreview:$n,stlPreview:Ee,setStlPreview:Cn,sendUsageMetrics:$e,setSendUsageMetrics:Sn,isGenerating:Nn,setIsGenerating:le,isJscadConverting:Wn,currentConflict:ro,handleConflictResolution:io,handleConflictCancel:so}),[v,I,L,it,c,g,oo,f,Jn,Yn,Xn,Zn,Qn,In,eo,to,no,N,H,Re,Pe,ee,Z,Fn,B,Mn,W,Bn,te,K,Tn,k,X,re,Ce,En,Pn,Ln,zn,Rn,An,Dn,me,_n,ke,vn,be,jn,Be,$n,Ee,Cn,$e,Sn,Nn,le,Wn,ro,io,so]);return n.jsx(Pr.Provider,{value:Yr,children:r})},ve=()=>h.useContext(Pr),ys=({className:e,options:t,"data-testid":r,"aria-label":o})=>{const s=ve(),a=h.useRef(null),c={configInput:void 0,setConfigInput:$=>{},updateRealtimeConfigInput:$=>{},injectionInput:void 0,generateNow:async()=>{},activeConfigId:null},{configInput:l,updateRealtimeConfigInput:g,setConfigInput:d,injectionInput:f,generateNow:m,activeConfigId:b}=s??c,y=h.useRef({updateRealtimeConfigInput:g,setConfigInput:d,injectionInput:f,generateNow:m});y.current={updateRealtimeConfigInput:g,setConfigInput:d,injectionInput:f,generateNow:m};const v=h.useRef(or($=>{d($)},500)).current;h.useEffect(()=>()=>{v.cancel()},[v]),h.useEffect(()=>{if(a.current){if(a.current.hasTextFocus())return;const $=a.current.getValue();l!==void 0&&l!==$&&a.current.setValue(l)}},[l]);const p=h.useCallback($=>{$!==void 0&&(g($),v($))},[v,g]),j=($,C)=>{a.current=$,$.onDidBlurEditorText(()=>{v.flush()}),$.addAction({id:"generate-config",label:"Generate",keybindings:[C.KeyMod.CtrlCmd|C.KeyCode.Enter],run:()=>{const{updateRealtimeConfigInput:P,setConfigInput:A,injectionInput:D,generateNow:L}=y.current,I=$.getValue();v.cancel(),P(I),A(I),F("shortcut_used",{action:"generate"}),L(I,D,{pointsonly:!1,isManual:!0})}})};return s?n.jsx("div",{className:e,"data-testid":r,"aria-label":o,children:n.jsx(rr,{height:"100%",defaultLanguage:"yaml",language:"yaml",onChange:p,onMount:j,defaultValue:l,theme:"ergogen-theme",options:t||void 0},b||"preview")}):null},ks=({className:e,options:t,injection:r,setInjection:o,"data-testid":s,"aria-label":a})=>{const c=ve(),l=async g=>{if(!g)return null;const d={...r,content:g};o(d)};return c?n.jsx(_s,{className:e,"data-testid":s,"aria-label":a,children:n.jsx(rr,{height:"100%",defaultLanguage:"javascript",language:"javascript",onChange:l,value:r.content,theme:"ergogen-theme",options:t||void 0})}):null},_s=u.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  margin-left: 0.5rem;
`,i={colors:{accent:"#28a745",accentDark:"#1e8e1e",accentDarker:"#1e7e34",accentSecondary:"#239923",background:"#222222",backgroundLight:"#2a2a2a",backgroundLighter:"#333333",border:"#3f3f3f",text:"#ffffff",textDark:"#ccc",textDarker:"#aaa",textDarkest:"#666",error:"#ff6d6d",errorDark:"#a31111",warning:"hsl(45, 100%, 90%)",warningDark:"hsl(32, 79%, 40%)",info:"hsl(206, 94%, 92%)",infoDark:"hsl(206, 100%, 30%)",success:"hsl(120, 73%, 92%)",successDark:"hsl(120, 50%, 35%)",white:"#fff",buttonHover:"#3f3f3f"},fonts:{body:"'Roboto', sans-serif",code:"source-code-pro, Menlo, Monaco, Consolas, 'Courier New', monospace"},fontSizes:{xs:"0.4rem",sm:"0.8rem",base:"1rem",lg:"1.2rem",iconMedium:"16px",iconLarge:"24px",bodySmall:"13px",h1:"2.5rem",h2:"2rem",h3:"1.5rem"},fontWeights:{regular:400,semiBold:600,bold:700},buttonSizes:{large:{padding:"1rem 2rem",fontSize:"1rem"},medium:{padding:"0.7rem 1.4rem",fontSize:"1rem"},small:{padding:"8px 12px",fontSize:"0.8rem"},icon:{padding:"8px 12px",fontSize:"0.4rem"}}},vs=jt`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,js=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 0.75rem;

  @media (max-width: 639px) {
    padding-bottom: 0.75rem;
  }
`,$s=u.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${i.fontSizes.bodySmall};
  cursor: ${e=>e.$hasPreview?"pointer":"default"};
  border-bottom: ${e=>e.$active?`2px solid ${i.colors.accent}`:"2px solid transparent"};
  border-top: 2px solid transparent;
  opacity: ${e=>e.$disabled?.5:1};
  color: ${e=>e.$disabled?i.colors.textDarker:i.colors.white};
`,Cs=u.div`
  white-space: nowrap;
  display: flex;
  gap: 10px;
  align-items: center;
`,Ss=u.a`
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
`,Es=u.a`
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
    animation: ${vs} 1s linear infinite;
  }
`,Is=({fileName:e,extension:t,content:r,preview:o,setPreview:s,previewKey:a,"data-testid":c})=>{const l=t==="stl"&&!r||t==="kicad_pcb"&&!o,g=t==="stl"&&!r,d=()=>{if(g)return;F("download_button_clicked",{download_type:t,source:"downloads_panel"});const b=document.createElement("a"),y=new Blob([r],{type:"octet/stream"}),v=URL.createObjectURL(y);b.href=v,b.download=`${e}.${t}`,document.body.appendChild(b);try{b.click()}finally{document.body.removeChild(b),URL.revokeObjectURL(v)}},f=()=>{o&&!l&&s(o)},m=c?`${c}-${t}`:void 0;return n.jsxs(js,{"data-testid":m,children:[n.jsxs($s,{$active:a===(o==null?void 0:o.key),$hasPreview:!!o,$disabled:l,onClick:f,"data-testid":m&&`${m}-preview`,children:[e,".",t]}),n.jsx(Cs,{children:g?n.jsx(Es,{"aria-label":`Generating ${e}.${t}`,"data-testid":m&&`${m}-loading`,children:n.jsx("span",{className:"material-symbols-outlined",children:"progress_activity"})}):n.jsx(Ss,{onClick:d,"aria-label":`Download ${e}.${t}`,"data-testid":m&&`${m}-download`,children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})})]})},Ps=u.h3`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
  margin: 0 0 1rem;

  @media (max-width: 639px) {
    display: none;
  }
`,Ls=u.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow-y: auto;
  padding: 1rem;

  @media (max-width: 639px) {
    padding: 0.5rem;
  }
`,zs=u.div`
  font-size: ${i.fontSizes.sm};
  color: ${i.colors.textDarkest};
  font-style: italic;
  padding: 0.5rem 0;
`,Rs=({setPreview:e,previewKey:t,"data-testid":r})=>{var g,d;const o=[],s=ve();if(!s)return null;const{configInput:a,results:c}=s;if(c!=null&&c.demo&&o.push({fileName:"raw",extension:"txt",content:a??"",previewKey:"raw",preview:{key:"raw",extension:"txt",content:a??""}},{fileName:"canonical",extension:"yaml",content:ge.dump(c.canonical),previewKey:"canonical",preview:{key:"canonical",extension:"yaml",content:ge.dump(c.canonical)}},{fileName:"demo",extension:"dxf",content:((g=c.demo)==null?void 0:g.dxf)??"",previewKey:"demo.svg",preview:{key:"demo.svg",extension:"svg",content:((d=c.demo)==null?void 0:d.svg)??""}},{fileName:"points",extension:"yaml",content:ge.dump(c.points),previewKey:"points",preview:{key:"points",extension:"yaml",content:ge.dump(c.points)}},{fileName:"units",extension:"yaml",content:ge.dump(c.units),previewKey:"units",preview:{key:"units",extension:"yaml",content:ge.dump(c.units)}}),c!=null&&c.outlines)for(const[f,m]of Object.entries(c.outlines))o.push({fileName:f,extension:"dxf",content:m.dxf??"",previewKey:`outlines.${f}.svg`,preview:{key:`outlines.${f}.svg`,extension:"svg",content:m.svg??""}});if(c!=null&&c.cases){for(const[f,m]of Object.entries(c.cases))if(o.push({fileName:f,extension:"jscad",content:m.jscad??"",previewKey:`cases.${f}`,preview:{key:`cases.${f}`,extension:"jscad",content:m.jscad??""}}),s.stlPreview&&m.jscad){const b=!!m.stl;o.push({fileName:f,extension:"stl",content:m.stl??"",previewKey:b?`cases.${f}.stl`:"",preview:b?{key:`cases.${f}.stl`,extension:"stl",content:m.stl??""}:void 0})}}if(c!=null&&c.pcbs)for(const[f,m]of Object.entries(c.pcbs)){const y=String(m).match(/version "?([0-9]+)"?/),v=y&&y.length>1?Number(y[1]):-1;o.push({fileName:f,extension:"kicad_pcb",content:m,previewKey:s.kicanvasPreview&&v>20240101?`pcbs.${f}`:"",preview:s.kicanvasPreview&&v>20240101?{key:`pcbs.${f}`,extension:"kicad_pcb",content:m}:void 0})}const l=o.filter(f=>!(!s.debug&&(f.fileName.startsWith("_")||{units:"yaml",points:"yaml",canonical:"yaml",raw:"txt"}[f.fileName]===f.extension||s.stlPreview&&f.extension==="jscad")));return n.jsxs(Ls,{"data-testid":r,children:[n.jsx(Ps,{children:"Outputs"}),l.length>0?l.map((f,m)=>n.jsx(Is,{...f,setPreview:e,previewKey:t,"data-testid":r&&`${r}-${f.fileName}`},m)):n.jsx(zs,{children:"No outputs"})]})},As=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem;
`,Ds=u.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${i.fontSizes.bodySmall};
  cursor: pointer;
  border-bottom: ${e=>e.$active?`2px solid ${i.colors.accent}`:"2px solid transparent"};
  border-top: 2px solid transparent;
`,Ns=u.div`
  white-space: nowrap;
  display: flex;
  gap: 6px;
  align-items: center;
`,Lr=ir`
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
  ${Lr}
`,Us=u.a`
  ${Lr}

  @media (min-width: 640px) {
    display: none;
  }
`,Bt=({injection:e,setInjectionToEdit:t,deleteInjection:r,previewKey:o,"data-testid":s})=>{const[a,c]=h.useState("");return h.useEffect(()=>{const l=window.URL.createObjectURL(new Blob([e.content],{type:"octet/stream"}));return c(l),()=>{window.URL.revokeObjectURL(l)}},[e.content]),n.jsxs(As,{"data-testid":s,children:[n.jsx(Ds,{"data-testid":s&&`${s}-name`,$active:o===e.name,onClick:()=>t(e),children:e.name}),n.jsxs(Ns,{children:[n.jsx(Us,{href:"#",onClick:l=>{l.preventDefault(),t(e)},"aria-label":`edit injection ${e.name}`,"data-testid":s&&`${s}-edit`,children:n.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),n.jsx(Co,{href:"#",onClick:l=>{l.preventDefault(),r(e)},"aria-label":`delete injection ${e.name}`,"data-testid":s&&`${s}-delete`,children:n.jsx("span",{className:"material-symbols-outlined",children:"delete"})}),n.jsx(Co,{target:"_blank",rel:"noopener noreferrer",download:`${e.name.split("/").reverse()[0]}.js`,href:a||void 0,"aria-label":`download injection ${e.name}`,"data-testid":s&&`${s}-download`,children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]})]})},Ze=u.button`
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
`,Ws=u(Et)`
  padding: ${i.buttonSizes.medium.padding};
  font-size: ${i.buttonSizes.medium.fontSize};
`,Os=u(Et)`
  padding: ${i.buttonSizes.small.padding};
  font-size: ${i.buttonSizes.small.fontSize};
`,Fs=u(Et)`
  padding: ${i.buttonSizes.icon.padding};
  font-size: ${i.buttonSizes.icon.fontSize};
`,he=({size:e,...t})=>{switch(e){case"icon":return n.jsx(Fs,{...t});case"sm":case"small":return n.jsx(Os,{...t});case"md":case"medium":return n.jsx(Ws,{...t});case"lg":case"large":default:return n.jsx(Et,{...t})}},Ms=e=>e.charAt(0).toUpperCase()+e.slice(1),vt=({injectionName:e,injectionType:t,onResolve:r,onCancel:o,"data-testid":s})=>{const[a,c]=h.useState(!1),l=Ms(t);return n.jsx(Bs,{"data-testid":s,children:n.jsxs(Ts,{"data-testid":s&&`${s}-box`,children:[n.jsxs(Gs,{children:[l," Conflict"]}),n.jsxs(Hs,{children:["A ",t," with the name ",n.jsx("strong",{children:e})," ","already exists.",n.jsx("br",{}),"How would you like to resolve this conflict?"]}),n.jsxs(Vs,{children:[n.jsx(Ks,{type:"checkbox",id:"apply-to-all",checked:a,onChange:g=>c(g.target.checked),"data-testid":s&&`${s}-apply-to-all`,"aria-label":"Apply this choice to all conflicts"}),n.jsx(qs,{$checked:a,onClick:()=>c(!a),role:"checkbox","aria-checked":a}),n.jsx("label",{htmlFor:"apply-to-all",children:"Apply to all conflicts"})]}),n.jsxs(Js,{children:[n.jsx(he,{onClick:()=>r("skip",a),size:"medium","data-testid":s&&`${s}-skip`,"aria-label":`Skip this ${t}`,children:"Skip"}),n.jsx(he,{onClick:()=>r("overwrite",a),size:"medium","data-testid":s&&`${s}-overwrite`,"aria-label":`Overwrite existing ${t}`,children:"Overwrite"}),n.jsx(he,{onClick:()=>r("keep-both",a),size:"medium","data-testid":s&&`${s}-keep-both`,"aria-label":`Keep both ${t}s`,children:"Keep Both"})]}),n.jsx(Ys,{onClick:o,size:"small","data-testid":s&&`${s}-cancel`,"aria-label":"Cancel loading",children:"Cancel"})]})})},Bs=u.div`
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
`,Ts=u.div`
  background-color: ${i.colors.backgroundLight};
  border: 1px solid ${i.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
`,Gs=u.h2`
  margin: 0 0 1rem 0;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.text};
`,Hs=u.p`
  margin: 0 0 1.5rem 0;
  font-size: ${i.fontSizes.base};
  color: ${i.colors.textDark};
  line-height: 1.5;

  strong {
    color: ${i.colors.accent};
  }
`,Vs=u.div`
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
`,Ks=u.input`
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
`,qs=u.div`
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
`,Js=u.div`
  display: flex;
  gap: 0.75rem;
  justify-content: space-between;
  margin-bottom: 1rem;
`,Ys=u(he)`
  width: 100%;
  background-color: ${i.colors.backgroundLighter};
  color: ${i.colors.textDark};

  &:hover {
    background-color: ${i.colors.buttonHover};
  }
`,bt=u.h3`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
  margin: 1.5rem 0.5rem 1rem 0.5rem;
`,So=e=>{const o=new DOMParser().parseFromString(e,"image/svg+xml").querySelectorAll("path"),s=[];return o.forEach(a=>{const c=a.getAttribute("d");if(c&&c.trim()){const l=c.replace(/\\/g,"\\\\").replace(/"/g,'\\"');s.push(`        "${l}"`)}}),`const u = require('../utils');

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
`,Ae=u(Ze)`
  flex-grow: 0;
  width: 34px;
  padding: 0;
`,Xs=u.div`
  display: flex;
  margin-left: 0.5rem;
  flex-direction: column;
  flex-grow: 1;
  gap: 0.5rem;
`,Zs=u.div`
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
`,Qs=({setInjectionToEdit:e,deleteInjection:t,injectionToEdit:r,onInjectionSelect:o,"data-testid":s})=>{const a=[],c=[],l=[],g=h.useRef(null),d=h.useRef(null),f=h.useCallback(w=>{d.current=w,w&&(w.setAttribute("webkitdirectory",""),w.setAttribute("directory",""))},[]),m=ve(),[b,y]=h.useState("footprint"),[v,p]=h.useState("footprints"),{currentConflict:j,processInjectionsWithConflictResolution:$,handleConflictResolution:C,handleConflictCancel:P}=St({setInjectionInput:w=>m==null?void 0:m.setInjectionInput(w),setConfigInput:w=>m==null?void 0:m.setConfigInput(w),generateNow:async(w,E,_)=>{await(m==null?void 0:m.generateNow(w,E,_))},getCurrentInjections:()=>(m==null?void 0:m.injectionInput)||[],setError:w=>m==null?void 0:m.setError(w)});if(!m)return null;const{injectionInput:A}=m;if(A&&Array.isArray(A)&&A.length>0)for(let w=0;w<A.length;w++){const E=A[w];if(E.length===3){let _=l;E[0]==="footprint"?_=a:E[0]==="outline"?_=c:E[0]==="template"&&(_=l),_.push({key:w,type:E[0],name:E[1],content:E[2]})}}const D=()=>{var _;const w=((_=m==null?void 0:m.injectionInput)==null?void 0:_.length)||0,E={key:w,type:"footprint",name:`custom_footprint_${w+1}`,content:`module.exports = {
  params: {
    designator: '',
  },
  body: p => \`\`
}`};F("injection_created",{injection_type:"footprint"}),e(E),o&&o()},L=()=>{var _;const w=((_=m==null?void 0:m.injectionInput)==null?void 0:_.length)||0,E={key:w,type:"outline",name:`custom_outline_${w+1}`,content:`const u = require('../utils');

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
}`};F("injection_created",{injection_type:"template"}),e(E),o&&o()},z=async w=>{const E=w.target.files;if(!E||E.length===0)return;const _=[];for(let O=0;O<E.length;O++){const M=E[O];if(M.name.endsWith(".js")){const N=await M.text(),H=M.name.replace(/\.js$/,"");_.push([b,H,N])}else if(b==="outline"&&M.name.endsWith(".svg")){const N=await M.text(),H=So(N),ee=M.name.replace(/\.svg$/,"");_.push([b,ee,H])}}_.length>0&&(F("injection_uploaded",{injection_type:b,source:"file",file_count:_.length}),await $(_,m.configInput||"")),w.target.value=""},U=async w=>{const E=w.target.files;if(!E||E.length===0)return;const _=[];for(let O=0;O<E.length;O++){const M=E[O];if(M.name.endsWith(".js")){const N=await M.text(),H=M.webkitRelativePath.split("/");H.shift();const ee=H.join("/").replace(/\.js$/,"");_.push([b,ee,N])}else if(b==="outline"&&M.name.endsWith(".svg")){const N=await M.text(),H=M.webkitRelativePath.split("/");H.shift();const ee=H.join("/").replace(/\.svg$/,""),Z=So(N);_.push([b,ee,Z])}}_.length>0&&(F("injection_uploaded",{injection_type:b,source:"folder",file_count:_.length}),await $(_,m.configInput||"")),w.target.value=""};return n.jsxs(Xs,{"data-testid":s,children:[j&&n.jsx(vt,{injectionName:j.name,injectionType:j.type,onResolve:C,onCancel:P,"data-testid":"conflict-resolution-dialog"}),n.jsx(bt,{children:"Custom Libraries"}),n.jsxs(Zs,{children:[n.jsx(Gt,{$active:v==="footprints",onClick:()=>{p("footprints"),y("footprint")},"data-testid":"tab-footprints",children:"Footprints"}),ue("outlines")&&n.jsx(Gt,{$active:v==="outlines",onClick:()=>{p("outlines"),y("outline")},"data-testid":"tab-outlines",children:"Outlines"}),ue("templates")&&n.jsx(Gt,{$active:v==="templates",onClick:()=>{p("templates"),y("template")},"data-testid":"tab-templates",children:"Templates"})]}),v==="footprints"&&n.jsxs(n.Fragment,{children:[a.map(w=>n.jsx(Bt,{injection:w,setInjectionToEdit:E=>{F("injection_editor_opened",{injection_type:E.type}),e(E),o&&o()},deleteInjection:t,previewKey:r.name,"data-testid":s&&`${s}-${w.name}`},w.key)),n.jsxs(Tt,{children:[n.jsx(Ze,{onClick:D,"data-testid":"add-footprint","aria-label":"Add new custom footprint",title:"Add footprint",children:n.jsx("span",{className:"material-symbols-outlined",children:"add"})}),n.jsx(Ae,{onClick:()=>{y("footprint"),setTimeout(()=>{var w;return(w=g.current)==null?void 0:w.click()},0)},"data-testid":"load-footprint-files","aria-label":"Load custom footprint files",title:"Load footprint files",children:n.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),n.jsx(Ae,{onClick:()=>{y("footprint"),setTimeout(()=>{var w;return(w=d.current)==null?void 0:w.click()},0)},"data-testid":"load-footprint-folder","aria-label":"Load custom footprint folder",title:"Load footprint folder",children:n.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),v==="outlines"&&ue("outlines")&&n.jsxs(n.Fragment,{children:[c.map(w=>n.jsx(Bt,{injection:w,setInjectionToEdit:E=>{F("injection_editor_opened",{injection_type:E.type}),e(E),o&&o()},deleteInjection:t,previewKey:r.name,"data-testid":s&&`${s}-${w.name}`},w.key)),n.jsxs(Tt,{children:[n.jsx(Ze,{onClick:L,"data-testid":"add-outline","aria-label":"Add new custom outline",title:"Add outline",children:n.jsx("span",{className:"material-symbols-outlined",children:"add"})}),n.jsx(Ae,{onClick:()=>{y("outline"),setTimeout(()=>{var w;return(w=g.current)==null?void 0:w.click()},0)},"data-testid":"load-outline-files","aria-label":"Load custom outline files",title:"Load outline files",children:n.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),n.jsx(Ae,{onClick:()=>{y("outline"),setTimeout(()=>{var w;return(w=d.current)==null?void 0:w.click()},0)},"data-testid":"load-outline-folder","aria-label":"Load custom outline folder",title:"Load outline folder",children:n.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),v==="templates"&&ue("templates")&&n.jsxs(n.Fragment,{children:[l.map(w=>n.jsx(Bt,{injection:w,setInjectionToEdit:E=>{F("injection_editor_opened",{injection_type:xr(E.type)}),e(E),o&&o()},deleteInjection:t,previewKey:r.name,"data-testid":s&&`${s}-${w.name}`},w.key)),n.jsxs(Tt,{children:[n.jsx(Ze,{onClick:I,"data-testid":"add-template","aria-label":"Add new custom template",title:"Add template",children:n.jsx("span",{className:"material-symbols-outlined",children:"add"})}),n.jsx(Ae,{onClick:()=>{y("template"),setTimeout(()=>{var w;return(w=g.current)==null?void 0:w.click()},0)},"data-testid":"load-template-files","aria-label":"Load custom template files",title:"Load template files",children:n.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),n.jsx(Ae,{onClick:()=>{y("template"),setTimeout(()=>{var w;return(w=d.current)==null?void 0:w.click()},0)},"data-testid":"load-template-folder","aria-label":"Load custom template folder",title:"Load template folder",children:n.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),n.jsx("input",{type:"file",ref:g,onChange:z,accept:b==="outline"?".js,.svg":".js",multiple:!0,style:{display:"none"}}),n.jsx("input",{type:"file",ref:f,onChange:U,accept:b==="outline"?".js,.svg":".js",style:{display:"none"}})]})},ea=u.img`
  filter: invert();
  -webkit-user-drag: none;
  -khtml-user-drag: none;
  -moz-user-drag: none;
  -o-user-drag: none;
  user-drag: none;
`,ta=u(ei.PanZoom)`
  overflow: hidden;
  height: 100%;

  &:focus-visible {
    outline: none;
  }
`,na=({svg:e,width:t,height:r,"aria-label":o,"data-testid":s})=>n.jsx(ta,{enableBoundingBox:!0,minZoom:.8,maxZoom:5,"aria-label":o,"data-testid":s,children:n.jsx(ea,{width:t||"100%",height:r||"100%",src:`data:image/svg+xml;utf8,${encodeURIComponent(e)}`,alt:"Ergogen SVG Output preview",draggable:"false"})}),Ht=({content:e,language:t,className:r,height:o,options:s,"aria-label":a,"data-testid":c})=>n.jsx("div",{className:r,"aria-label":a,"data-testid":c,children:n.jsx(ti,{height:o||"80vh",language:t,value:e,theme:"ergogen-theme",options:s||{readOnly:!0}})}),oa=h.lazy(()=>ur(()=>import("./PcbPreview-BcTmwr0-.js"),__vite__mapDeps([0,1]))),ra=h.lazy(()=>ur(()=>import("./StlPreview-oqCy7bvA.js"),__vite__mapDeps([2,1,3,4,5]))),zr=u.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: 100%;
  background-color: ${i.colors.background};
`,Rr=u.img`
  width: 96px;
  height: 96px;
  opacity: 0.12;
  filter: grayscale(100%);
  -webkit-user-drag: none;
  user-drag: none;
`,ia=u.span`
  color: ${i.colors.textDarkest};
  font-size: ${i.fontSizes.sm};
  margin-top: 1rem;
  font-family: ${i.fonts.body};
  user-select: none;
`,Eo=()=>n.jsxs(zr,{children:[n.jsx(Rr,{src:"/ergogen.png",alt:"Ergogen Logo",draggable:"false"}),n.jsx(ia,{children:"Loading preview..."})]}),sa=({previewExtension:e,previewContent:t,previewKey:r,width:o="100%",height:s="100%",className:a,"data-testid":c,"aria-label":l})=>{if(!t||typeof t=="string"&&t===""||t instanceof ArrayBuffer&&t.byteLength===0||ArrayBuffer.isView(t)&&t.byteLength===0)return n.jsx(zr,{className:a,"data-testid":c,"aria-label":l,children:n.jsx(Rr,{src:"/ergogen.png",alt:"Ergogen Logo",draggable:"false"})});const d=f=>{switch(f){case"svg":return n.jsx(na,{svg:t,width:o,height:s,"aria-label":l||`SVG preview for ${r}`,"data-testid":c&&`${c}-svg`});case"yaml":return n.jsx(Ht,{language:"yaml",content:t,"aria-label":l||`YAML preview for ${r}`,"data-testid":c&&`${c}-yaml`});case"txt":return n.jsx(Ht,{language:"text",content:t,"aria-label":l||`Text preview for ${r}`,"data-testid":c&&`${c}-txt`});case"jscad":return n.jsx(Ht,{language:"javascript",content:t,"aria-label":l||`JSCAD code preview for ${r}`,"data-testid":c&&`${c}-jscad-text`});case"kicad_pcb":return n.jsx(h.Suspense,{fallback:n.jsx(Eo,{}),children:n.jsx(oa,{pcb:t,previewKey:r,"aria-label":l||`PCB preview for ${r}`,"data-testid":c&&`${c}-pcb`},r)});case"stl":return n.jsx(h.Suspense,{fallback:n.jsx(Eo,{}),children:n.jsx(ra,{stl:t,"aria-label":l||`STL preview for ${r}`,"data-testid":c&&`${c}-stl`})});default:return"No preview available"}};return n.jsx("div",{className:a,"data-testid":c,"aria-label":l,children:d(e)})},Vt=({children:e,initialWidth:t=300,minWidth:r=10,maxWidth:o="100%",side:s="left",style:a,"data-testid":c})=>{const[l,g]=h.useState(t),d=h.useRef(!1),f=h.useRef(0),m=h.useRef(t),b=h.useRef(null),y=p=>{if(typeof p=="string"&&p.includes("%")){const j=parseFloat(p)/100;return window.innerWidth*j}else return typeof p=="string"&&p.includes("px")?parseFloat(p):typeof p=="number"?p:1/0};h.useEffect(()=>{const p=P=>{if(!d.current)return;const A=s==="left"?P.clientX-f.current:f.current-P.clientX,D=m.current+A,L=y(o),I=Math.max(r,Math.min(D,L));g(I)},j=()=>{d.current&&(d.current=!1,document.body.style.cursor="",document.body.style.userSelect="")},$=P=>{if(!d.current)return;P.preventDefault();const A=P.touches[0],D=s==="left"?A.clientX-f.current:f.current-A.clientX,L=m.current+D,I=y(o),z=Math.max(r,Math.min(L,I));g(z)},C=()=>{d.current&&(d.current=!1,document.body.style.cursor="",document.body.style.userSelect="")};return window.addEventListener("mousemove",p),window.addEventListener("mouseup",j),window.addEventListener("touchmove",$,{passive:!1}),window.addEventListener("touchend",C),()=>{window.removeEventListener("mousemove",p),window.removeEventListener("mouseup",j),window.removeEventListener("touchmove",$),window.removeEventListener("touchend",C)}},[r,o,s]);const v=p=>{p.preventDefault(),p.stopPropagation(),d.current=!0,m.current=l,"touches"in p?f.current=p.touches[0].clientX:f.current=p.clientX,document.body.style.cursor="col-resize",document.body.style.userSelect="none"};return n.jsxs(aa,{ref:b,$side:s,style:{width:`${l}px`,...a},"data-testid":c,children:[e,n.jsx(ca,{$side:s,onMouseDown:v,onTouchStart:v,"data-testid":c&&`${c}-resize-handle`})]})},aa=u.div`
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
`,ca=u.div`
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
`,cn=(e,t)=>{if(t===null)return null;if(e==="")return t;if(typeof t!="object")return;const r=e.split("."),o=r[0],s=r.slice(1).join(".");return Object.prototype.hasOwnProperty.call(t,o)?cn(s,t[o]):void 0},la=new Map([["raw","raw"],["canonical","canonical"],["demo.svg","demo"],["points","points"],["units","units"]]),da=[["outlines.","outline"],["cases.","case"],["pcbs.","pcb"]],ua=e=>{var t;return la.get(e)??((t=da.find(([r])=>e.startsWith(r)))==null?void 0:t[1])??"other"},pa=(e,t,r,o="")=>{let s=t,a=r,c=null;e&&(c=cn(s,e),c===void 0&&s!=="demo.svg"&&(s="demo.svg",a="svg",c=cn(s,e)));let l="";switch(a){case"svg":case"kicad_pcb":l=typeof c=="string"?c:"";break;case"stl":l=typeof c=="string"||c instanceof ArrayBuffer||ArrayBuffer.isView(c)?c:"";break;case"jscad":l=typeof(c==null?void 0:c.jscad)=="string"?c.jscad:"";break;case"yaml":l=ge.dump(c);break;case"txt":l=o;break;default:l=""}return{key:s,extension:a,content:l}};function Ar(){if(typeof navigator<"u"){if("userAgentData"in navigator&&navigator.userAgentData){const e=navigator.userAgentData;if(e.platform&&/mac/i.test(e.platform))return!0}if(/Mac|iPhone|iPad|iPod/i.test(navigator.userAgent))return!0}return!1}const ha=u.input.attrs(e=>({type:"text",$size:e.$size||"0.5em"}))`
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
`,fa=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`,ga=u.label`
  display: flex;
  flex-direction: column;
  flex: 1;
  cursor: ${e=>e.$disabled?"not-allowed":"pointer"};
  user-select: none;
  text-align: left;
`,ma=u.span`
  color: ${i.colors.text};
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
`,ba=u.span`
  color: ${i.colors.textDarker};
  font-size: ${i.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,wa=u.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,xa=u.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: ${e=>e.$disabled?"not-allowed":"pointer"};
  opacity: ${e=>e.$disabled?.5:1};
`,ya=u.input`
  opacity: 0;
  width: 0;
  height: 0;
`,ka=u.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?i.colors.accent:i.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,_a=u.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?"18px":"2px"};
  width: 16px;
  height: 16px;
  background-color: ${i.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,De=({optionId:e,label:t,description:r,setSelected:o,checked:s,disabled:a=!1,"aria-label":c})=>n.jsxs(fa,{children:[n.jsxs(ga,{htmlFor:e,$disabled:a,children:[n.jsx(ma,{children:t}),r&&n.jsx(ba,{children:r})]}),n.jsx(wa,{children:n.jsxs(xa,{$disabled:a,htmlFor:e,children:[n.jsx(ya,{type:"checkbox",id:e,checked:s,disabled:a,onChange:l=>o(l.target.checked),"data-testid":`option-${e}`,"aria-label":c}),n.jsx(ka,{$checked:s}),n.jsx(_a,{$checked:s})]})})]}),Ue=u.button`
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
`,ct=u.h4`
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
`,va=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`,ja=u.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  user-select: none;
  text-align: left;
`,$a=u.span`
  color: ${i.colors.text};
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
`,ln=u.span`
  color: ${i.colors.textDarker};
  font-size: ${i.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,Ca=u(ln)`
  color: ${i.colors.warningDark};
`,Sa=u.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,Ea=({isAvailable:e,isInstalled:t,isInstalling:r,onInstall:o})=>{let s,a;return t?(s=n.jsx(ln,{children:"The application is installed and available offline."}),a=n.jsx(he,{size:"sm",disabled:!0,"data-testid":"pwa-installed-button",children:"Installed"})):e?(s=n.jsx(ln,{children:"Install the app locally to access it offline without network connectivity."}),r?a=n.jsx(he,{size:"sm",disabled:!0,"data-testid":"pwa-installing-button",children:"Installing..."}):a=n.jsx(he,{size:"sm",onClick:o,"data-testid":"pwa-install-button",children:"Install App"})):(s=n.jsx(Ca,{children:"PWA installation is not supported by your browser or environment."}),a=n.jsx(he,{size:"sm",disabled:!0,"data-testid":"pwa-unavailable-button",children:"Unavailable"})),n.jsxs(va,{children:[n.jsxs(ja,{children:[n.jsx($a,{children:"Offline App"}),s]}),n.jsx(Sa,{children:a})]})},Ia=(e,t,r,o)=>{const s={config:e,...t&&t.length>0?{injections:t}:{},guiVersion:$t.version,ergogenVersion:xn("github:ceoloide/ergogen#v4.3.0")},a=JSON.stringify(s);return sr.compressToEncodedURIComponent(a)},Pa=()=>new URLSearchParams(window.location.search).get("debug")!==null,La=e=>{var r;const t=Pa();try{const o=sr.decompressFromEncodedURIComponent(e);if(!o)return console.error("[Share] DECODE_ERROR: Failed to decompress encoded string"),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. The encoded data could not be decompressed."};let s;try{s=JSON.parse(o)}catch(c){return console.error("[Share] DECODE_ERROR: Failed to parse decompressed JSON",{parseError:c,decompressedLength:o.length,decompressedPreview:o.substring(0,100)}),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. The decompressed data is not valid JSON."}}if(!s||typeof s!="object"||!("config"in s)||typeof s.config!="string")return console.error("[Share] VALIDATION_ERROR: Invalid object structure",{parsed:s,hasConfig:s&&typeof s=="object"&&"config"in s,configType:s&&typeof s=="object"&&"config"in s?typeof s.config:"N/A"}),{success:!1,error:"VALIDATION_ERROR",message:"The shared configuration link does not contain a valid configuration. The decoded data is missing required fields or has an invalid structure."};const a=s;return(!a.guiVersion||typeof a.guiVersion!="string")&&(a.guiVersion="0.9.0"),(!a.ergogenVersion||typeof a.ergogenVersion!="string")&&(a.ergogenVersion="github:ergogen/ergogen#v4.2.1"),"injections"in a&&a.injections!==void 0&&(!Array.isArray(a.injections)||!a.injections.every(c=>Array.isArray(c)&&c.length===3&&typeof c[0]=="string"&&typeof c[1]=="string"&&typeof c[2]=="string"))?(console.error("[Share] VALIDATION_ERROR: Invalid injections structure",{injections:a.injections,isArray:Array.isArray(a.injections)}),{success:!1,error:"VALIDATION_ERROR",message:"The shared configuration link contains invalid injections data. Injections must be an array of [type, name, content] tuples."}):(t&&console.log("[Share] DEBUG: Decoded configuration object",{configLength:a.config.length,hasInjections:a.injections!==void 0,injectionsCount:((r=a.injections)==null?void 0:r.length)??0,fullObject:a}),{success:!0,config:a})}catch(o){return console.error("[Share] DECODE_ERROR: Unexpected error during decoding",{error:o,errorMessage:o instanceof Error?o.message:String(o),errorStack:o instanceof Error?o.stack:void 0}),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. An unexpected error occurred while decoding."}}},za=e=>{const{config:t,injections:r,canonical:o}=e;let s=r;if(o&&r&&r.length>0){const g=Nr(o);s=Ra(r,g)}const a=s&&s.length>0?s:void 0,c=Ia(t,a);return`${window.location.origin+window.location.pathname}#${c}`},Dr=()=>{const e=window.location.hash;if(!e||e.length<=1)return null;const t=e.substring(1);return La(t)},Nr=e=>{const t=new Set,r=new Set,o=new Set;if(!e||typeof e!="object")return{footprints:t,templates:r,outlines:o};const s=e;if(s.pcbs&&typeof s.pcbs=="object"){for(const a of Object.values(s.pcbs))if(!(!a||typeof a!="object")&&(typeof a.template=="string"&&r.add(a.template),a.footprints&&typeof a.footprints=="object"))for(const c of Object.values(a.footprints))c&&typeof c.what=="string"&&t.add(c.what)}if(s.outlines&&typeof s.outlines=="object")for(const a of Object.values(s.outlines)){if(!a||typeof a!="object")continue;const c=Array.isArray(a)?a:Object.values(a);for(const l of c){const g=l;g&&typeof g.what=="string"&&o.add(g.what)}}return{footprints:t,templates:r,outlines:o}},Ra=(e,t)=>!e||e.length===0?[]:e.filter(r=>{const[o,s]=r;return o==="footprint"?t.footprints.has(s):o==="template"?t.templates.has(s):o==="outline"?t.outlines.has(s):!0}),Io=async(e,t,r,o)=>{try{await navigator.clipboard.writeText(e),t(!0),o==null||o(),r.current&&clearTimeout(r.current),r.current=setTimeout(()=>{t(!1)},2500)}catch(s){console.error("Failed to copy shareable URI to clipboard:",s);try{const a=document.createElement("textarea");a.value=e,a.style.position="fixed",a.style.opacity="0",document.body.appendChild(a),a.select();const c=document.execCommand("copy");if(document.body.removeChild(a),!c){console.error("Fallback copy method was rejected by the browser.");return}t(!0),o==null||o(),r.current&&clearTimeout(r.current),r.current=setTimeout(()=>{t(!1)},2500)}catch(a){console.error("Fallback copy method also failed:",a)}}},Ur=({config:e,injections:t,onClose:r,"data-testid":o})=>{const s=ar.useMemo(()=>t||[],[t]),[a,c]=h.useState(1),[l,g]=h.useState(!0),[d,f]=h.useState(!1),[m,b]=h.useState(null),[y,v]=h.useState(""),[p,j]=h.useState([]),[$,C]=h.useState(!1),[P,A]=h.useState(!1),D=h.useRef(null),L=h.useRef(null);h.useEffect(()=>{if(!l||$||s.length===0||a!==1)return;let _=!0;f(!0),b(null);const O=bn();if(!O){b("Could not initialize background worker."),f(!1);return}return O.onmessage=M=>{var H;if(!_)return;const N=M.data;if(N.type==="success"){const ee=(H=N.results)==null?void 0:H.canonical,{footprints:Z,templates:B,outlines:T}=Nr(ee),W=s.map(([V,te,K])=>{let k;return V==="footprint"?k=Z.has(te):V==="template"?k=B.has(te):V==="outline"?k=T.has(te):k=!0,{type:V,name:te,content:K,checked:k,isEligible:k}}).filter(V=>V.isEligible).map(({type:V,name:te,content:K,checked:k})=>({type:V,name:te,content:K,checked:k}));j(W),C(!0)}else N.type==="error"&&b(N.error||"Failed to analyze configuration.");f(!1),O.terminate()},O.onerror=()=>{_&&(b("Worker encountered an error during analysis."),f(!1),O.terminate())},O.postMessage({type:"generate",inputConfig:e,injectionInput:s,requestId:`share-analysis-${Date.now()}`,options:{debug:!0}}),()=>{_=!1,O.terminate()}},[l,$,s,e,a]);const I=h.useRef(0);I.current=l?p.filter(_=>_.checked).length:0;const z=h.useCallback(_=>{F("share_link_copied",{has_injections:I.current>0,injections_count:I.current,source:_})},[]);h.useEffect(()=>{a===2&&y&&Io(y,A,L,()=>{z("auto")})},[y,a,z]),h.useEffect(()=>{const _=O=>{O.key==="Escape"&&r()};return window.addEventListener("keydown",_),()=>{window.removeEventListener("keydown",_)}},[r]),h.useEffect(()=>{a===2&&D.current&&(D.current.focus(),D.current.select())},[a]),h.useEffect(()=>{const _=L;return()=>{_.current&&clearTimeout(_.current)}},[]);const U=_=>{j(O=>O.map((M,N)=>N===_?{...M,checked:!M.checked}:M))},w=()=>{const _=l?p.filter(N=>N.checked):[],O=_.length>0?_.map(N=>[N.type,N.name,N.content]):void 0,M=za({config:e,injections:O});v(M),c(2)},E=()=>{Io(y,A,L,()=>{z("button")})};return n.jsx(Aa,{"data-testid":o,onClick:_=>{_.target===_.currentTarget&&r()},children:n.jsxs(Da,{"data-testid":o&&`${o}-box`,onClick:_=>_.stopPropagation(),children:[n.jsx(Na,{onClick:r,"data-testid":o&&`${o}-close`,"aria-label":"Close dialog",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})}),a===1?n.jsxs(n.Fragment,{children:[n.jsx(Po,{children:"Share Configuration"}),n.jsx(Lo,{children:"Configure what content should be included when sharing your keyboard design."}),n.jsx(Ua,{children:n.jsxs(Wa,{htmlFor:"include-libraries-toggle",children:[n.jsx(Oa,{id:"include-libraries-toggle",type:"checkbox",checked:l,onChange:_=>{const O=_.target.checked;g(O),O||(f(!1),b(null))},"aria-label":"Include custom libraries"}),n.jsx(Fa,{$checked:l}),n.jsx("span",{children:"Include custom libraries"})]})}),l&&n.jsxs(n.Fragment,{children:[d&&n.jsxs(Ma,{children:[n.jsx(Ba,{}),n.jsx("span",{children:"Analyzing configuration..."})]}),m&&n.jsx(Ta,{children:m}),!d&&!m&&s.length===0&&n.jsx(zo,{children:"No custom libraries loaded."}),!d&&!m&&s.length>0&&p.length===0&&n.jsx(zo,{children:"No custom footprints or libraries are used in this configuration."}),!d&&!m&&p.length>0&&n.jsx(Ga,{children:p.map((_,O)=>n.jsxs(Ha,{children:[n.jsx(Va,{id:`injection-${_.name}`,type:"checkbox",checked:_.checked,onChange:()=>U(O),"aria-label":_.name}),n.jsx(qa,{$type:_.type,children:_.type}),n.jsx(Ka,{htmlFor:`injection-${_.name}`,children:_.name})]},`${_.type}-${_.name}`))})]}),n.jsx(Ro,{children:n.jsx(Ja,{onClick:w,disabled:d,children:"Share"})})]}):n.jsxs(n.Fragment,{children:[n.jsx(Po,{children:"Shareable Configuration Link"}),n.jsx(Lo,{children:"Share this link with others to let them view and use your keyboard configuration, including all of your custom footprints."}),n.jsxs(Ya,{children:[n.jsx(Xa,{ref:D,type:"text",value:y,readOnly:!0,"data-testid":o&&`${o}-input`,"aria-label":"Share link"}),n.jsx(Ro,{children:n.jsxs(Za,{onClick:E,"data-testid":o&&`${o}-copy`,"aria-label":P?"Link copied":"Copy link",children:[n.jsx("span",{className:"material-symbols-outlined",children:P?"check":"content_copy"}),P?"Link copied":"Copy link"]})})]})]})]})})},Aa=u.div`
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
`,Da=u.div`
  background-color: ${i.colors.backgroundLight};
  border: 1px solid ${i.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 600px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  position: relative;
`,Na=u.button`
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
`,Ua=u.div`
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
`,Wa=u.label`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  user-select: none;
  font-family: ${i.fonts.body};
  font-size: ${i.fontSizes.base};
  color: ${i.colors.text};
`,Oa=u.input`
  opacity: 0;
  width: 0;
  height: 0;
  position: absolute;
`,Fa=u.span`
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
`,Ma=u.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 1.5rem 0;
  color: ${i.colors.textDark};
`,Ba=u.div`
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
`,Ta=u.p`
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
`,Ga=u.div`
  max-height: 200px;
  overflow-y: auto;
  border: 1px solid ${i.colors.border};
  border-radius: 6px;
  background-color: ${i.colors.backgroundLighter};
  margin: 1rem 0 1.5rem 0;
  padding: 0.5rem;
`,Ha=u.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem;
  border-radius: 4px;
  transition: background-color 0.15s ease;

  &:hover {
    background-color: ${i.colors.backgroundLight};
  }
`,Va=u.input`
  cursor: pointer;
  width: 16px;
  height: 16px;
  accent-color: ${i.colors.accent};
`,Ka=u.label`
  cursor: pointer;
  flex: 1;
  color: ${i.colors.text};
  font-size: ${i.fontSizes.sm};
  user-select: none;
`,qa=u.span`
  font-size: ${i.fontSizes.xs};
  font-weight: ${i.fontWeights.bold};
  padding: 2px 6px;
  border-radius: 4px;
  text-transform: uppercase;
  color: ${i.colors.white};
  background-color: ${e=>{switch(e.$type){case"footprint":return"#007bff";case"outline":return"#e83e8c";case"template":return"#fd7e14";default:return i.colors.border}}};
`,Ja=u.button`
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
`,Ya=u.div`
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
`,Xa=u.input`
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
`,Za=u.button`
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
`,Qa=e=>e.replace(/[/\\?%*:|"<>]/g,"_")||"Untitled",Ao=(e,t)=>{const r=Qa(t);let o=r,s=1;for(;e.has(o);)o=`${r}_${s}`,s++;return e.add(o),o},dn=(e,t)=>{const r=new Map;for(const o of t){const[s,a,c]=o;let l="footprints";s==="outline"?l="outlines":s==="template"&&(l="templates");const g=e.folder(l);if(g){const d=a.split("/"),f=d.pop();let m=g,b=l;for(const y of d){const v=`${b}/${y}`;let p=r.get(v);p||(p=m.folder(y)||m,r.set(v,p)),m=p,b=v}f&&m.file(`${f}.js`,c)}}},Wr=(e,t,r,o,s)=>{var a;if((a=r.demo)!=null&&a.svg&&e.file("demo.svg",r.demo.svg),r.outlines){let c=null;for(const[l,g]of Object.entries(r.outlines))(o||!l.startsWith("_"))&&(g.dxf||g.svg)&&(c||(c=e.folder("outlines")),c&&(g.dxf&&c.file(`${l}.dxf`,g.dxf),g.svg&&c.file(`${l}.svg`,g.svg)))}if(r.pcbs&&Object.keys(r.pcbs).length>0){const c=e.folder("pcbs");if(c)for(const[l,g]of Object.entries(r.pcbs)){const d=l.endsWith(".kicad_pcb")?l:`${l}.kicad_pcb`;c.file(d,g)}}if(r.cases){let c=null;for(const[l,g]of Object.entries(r.cases)){const d=!!g.jscad,f=s&&!!g.stl;(d||f)&&(c||(c=e.folder("cases")),c&&(g.jscad&&c.file(`${l}.jscad`,g.jscad),f&&g.stl&&c.file(`${l}.stl`,g.stl)))}}if(o){const c=e.folder("debug");if(c){c.file("raw.txt",t);for(const[l,g]of Object.entries(r))["canonical","points","units"].includes(l)&&c.file(`${l}.yaml`,JSON.stringify(g,null,2))}}},un=async(e,t)=>{const r=await e.generateAsync({type:"blob",compression:"DEFLATE",compressionOptions:{level:9}}),o=new Date().toISOString().replace(/[:.]/g,"-").split("T")[0];ni.saveAs(r,`${t}-${o}.zip`)},Or=async(e,t,r,o,s)=>{const a=new mn;a.file("config.yaml",t);const c=a.folder("outputs");c&&Wr(c,t,e,o,s),r&&r.length>0&&dn(a,r),await un(a,"ergogen")},ec=u.span`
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
`;function tc(){return n.jsx(n.Fragment,{children:n.jsxs("span",{children:[Ar()?"⌘":"Ctrl"," ⏎"]})})}const nc=u.div`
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
`,oc=u.div`
  flex-grow: 1;
`,Do=u(Ue)`
  display: none;

  @media (max-width: 475px) {
    display: flex;
  }
`,rc=u.button`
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
`,ic=u.div`
  display: flex;
  gap: 10px;
  align-items: stretch;
  padding: 10px;

  @media (max-width: 639px) {
    display: none;
  }
`,sc=u.div`
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  height: 100%;
  overflow: hidden;
  padding: 0;
`,Uo=u(sa)`
  height: 100%;
`,ac=u.div`
  height: 100%;
  overflow-y: auto;
`,cc=u(ys)`
  position: relative;
  flex-grow: 1;
  min-height: 0;
`,lc=u.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
`,dc=u.div`
  height: 100%;
  overflow-y: auto;
  padding: 0.5rem;

  @media (min-width: 640px) {
    padding: 1rem;
  }
`,uc=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (min-width: 640px) {
    display: none;
  }
`,pc=u.button`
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
`,hc=u.div`
  display: flex;
  height: 100%;
  min-height: 0;
  width: 100%;
`,fc=({pwaState:e})=>{const t=()=>Math.max(200,window.innerWidth*.33),r=()=>Math.max(150,window.innerWidth*.15),o=()=>Math.max(350,window.innerWidth*.15),[s,a]=h.useState({key:"demo.svg",extension:"svg",content:""}),[c,l]=h.useState(!1),g=w=>{a(w),p!=null&&p.showConfig||p==null||p.setShowDownloads(!1)},[d,f]=h.useState({key:-1,type:"",name:"",content:""}),[m,b]=h.useState(!1),[y,v]=h.useState(window.innerWidth<=639),p=ve(),j=!0;h.useEffect(()=>{const w=()=>{v(window.innerWidth<=639)};return window.addEventListener("resize",w),()=>window.removeEventListener("resize",w)},[]),oi(Ar()?"meta+enter":"ctrl+enter",w=>{var E,_;(_=(E=w==null?void 0:w.target)==null?void 0:E.closest)!=null&&_.call(E,".monaco-editor")||p&&(F("shortcut_used",{action:"generate"}),p.generateNow(an(p),p.injectionInput,{pointsonly:!1,isManual:!0}))},{enableOnFormTags:!0,preventDefault:!0,ignoreEventWhen:w=>{var E,_;return!!((_=(E=w.target)==null?void 0:E.closest)!=null&&_.call(E,".monaco-editor"))}}),h.useEffect(()=>{if(d.key===-1||d.name===""||d.content==="")return;const w=[d.type,d.name,d.content];let E=[];Array.isArray(p==null?void 0:p.injectionInput)&&(E=[...p.injectionInput]);const _=E.length;if(_===0||_===d.key)E.push(w),f({...d,key:_});else{const O=E[d.key];if(O[0]===d.type&&O[1]===d.name&&O[2]===d.content)return;E=E.map((M,N)=>N===d.key?w:M)}p==null||p.setInjectionInput(E)},[p,d]);const $=an(p),C=pa(p==null?void 0:p.results,s.key,s.extension,$),P=h.useRef(null),A=!!(p!=null&&p.results);if(h.useEffect(()=>{if(!A){P.current=null;return}if(!C.key||!C.extension)return;const w=`${C.key}|${C.extension}`;P.current!==w&&(P.current=w,F("preview_loaded",{preview_type:C.extension,preview_kind:ua(C.key)}))},[C.key,C.extension,A]),!p)return null;const D=w=>{const E={...d,name:w.target.value};f(E)},L=w=>{if(!Array.isArray(p==null?void 0:p.injectionInput))return;F("injection_deleted",{injection_type:xr(w.type)});const E=[...p.injectionInput].filter((_,O)=>O!==w.key);if(p.setInjectionInput(E),d.key===w.key)f({key:-1,type:"",name:"",content:""});else if(d.key>=w.key){const _={...d,key:d.key-1};f(_)}},I=()=>{var O;const w=((O=p.getRealtimeConfigInput)==null?void 0:O.call(p))??p.configInput;if(w===void 0)return;F("download_button_clicked",{download_type:"yaml",source:"editor"});const E=document.createElement("a"),_=new Blob([w],{type:"text/yaml"});E.href=URL.createObjectURL(_),E.download="config.yaml",document.body.appendChild(E),E.click(),URL.revokeObjectURL(E.href),document.body.removeChild(E)},z=()=>{var w,E;$&&(F("share_button_clicked",{has_injections:!!((w=p.injectionInput)!=null&&w.length),injections_count:((E=p.injectionInput)==null?void 0:E.length)||0,source:"subheader"}),l(!0))},U=()=>{var w,E,_;!p.results||!$||p.isGenerating||p.isJscadConverting||(F("archive_single_downloaded",{has_injections:!!((w=p.injectionInput)!=null&&w.length),injections_count:((E=p.injectionInput)==null?void 0:E.length)||0,stored_configs_count:((_=p.configs)==null?void 0:_.length)||0,source:"subheader"}),Or(p.results,$,p.injectionInput,p.debug,p.stlPreview))};return n.jsxs(n.Fragment,{children:[c&&n.jsx(Ur,{config:$,injections:p.injectionInput||[],onClose:()=>l(!1)}),n.jsxs(sc,{children:[!p.showSettings&&n.jsxs(nc,{children:[n.jsx(Ue,{className:p.showConfig?"active":"",onClick:()=>p.setShowConfig(!0),"aria-label":"Show configuration panel","data-testid":"mobile-config-button",children:"Config"}),n.jsx(Ue,{className:p.showConfig?"":"active",onClick:()=>p.setShowConfig(!1),"aria-label":"Show outputs panel","data-testid":"mobile-outputs-button",children:"Outputs"}),n.jsx(oc,{}),p.showConfig&&n.jsxs(n.Fragment,{children:[n.jsx(rc,{onClick:()=>p.generateNow($,p.injectionInput,{pointsonly:!1,isManual:!0}),"aria-label":"Generate configuration","data-testid":"mobile-generate-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"refresh"})}),n.jsx(Do,{onClick:z,disabled:!$,"aria-label":"Share configuration","data-testid":"mobile-share-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"share"})}),n.jsx(Ue,{onClick:I,"aria-label":"Download configuration","data-testid":"mobile-download-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]}),!p.showConfig&&n.jsxs(n.Fragment,{children:[n.jsx(Do,{onClick:U,disabled:p.isGenerating||p.isJscadConverting,"aria-label":"Download archive of all generated files","data-testid":"mobile-download-outputs-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"archive"})}),n.jsx(Ue,{onClick:()=>p.setShowDownloads(!p.showDownloads),"aria-label":p.showDownloads?"Hide downloads panel":"Show downloads panel","data-testid":"mobile-downloads-toggle-button",children:n.jsx("span",{className:"material-symbols-outlined",children:p.showDownloads?"expand_content":"collapse_content"})})]})]}),n.jsx(hc,{children:p.showSettings?n.jsxs(n.Fragment,{children:[n.jsx(Vt,{initialWidth:o(),minWidth:150,maxWidth:"70%",side:"left","data-testid":"settings-panel",style:{display:m&&y?"none":void 0},children:n.jsxs(dc,{children:[n.jsxs(lc,{children:[n.jsx(ct,{children:"General"}),n.jsxs(lt,{children:[n.jsx(De,{optionId:"autogen",label:"Auto-generate",description:"Automatically generate new outputs and update previews on changes.",setSelected:p.setAutoGen,checked:p.autoGen,"aria-label":"Enable auto-generate"}),n.jsx(De,{optionId:"autogen3d",label:"Auto-generate PCB & 3D",description:"Build 3D models and PCB files during generation (can be slow).",setSelected:p.setAutoGen3D,checked:p.autoGen3D,"aria-label":"Enable auto-generate PCB and 3D (slow)"}),n.jsx(De,{optionId:"debug",label:"Debug",description:"Include debug files in the outputs.",setSelected:p.setDebug,checked:p.debug,"aria-label":"Enable debug mode"})]}),n.jsx(ct,{children:"Previews (Experimental)"}),n.jsxs(lt,{children:[n.jsx(De,{optionId:"kicanvasPreview",label:"KiCad Preview",description:"Render interactive PCB layouts using KiCanvas.",setSelected:p.setKicanvasPreview,checked:p.kicanvasPreview,"aria-label":"Enable KiCad preview (experimental)"}),n.jsx(De,{optionId:"stlPreview",label:"STL Preview",description:"Render 3D preview of generated cases.",setSelected:p.setStlPreview,checked:p.stlPreview,"aria-label":"Enable STL preview (experimental)"})]}),n.jsx(ct,{children:"Privacy"}),n.jsx(lt,{children:n.jsx(De,{optionId:"sendUsageMetrics",label:"Send Usage Metrics",description:j?"Help improve Ergogen Web UI by sharing anonymous usage statistics.":"Unavailable: this copy of Ergogen Web UI was built without an analytics tag ID, so no usage statistics are sent.",setSelected:p.setSendUsageMetrics,checked:j&&p.sendUsageMetrics,disabled:!j,"aria-label":"Send usage metrics"})}),e&&n.jsxs(n.Fragment,{children:[n.jsx(ct,{children:"Offline"}),n.jsx(lt,{children:n.jsx(Ea,{isAvailable:e.isAvailable,isInstalled:e.isInstalled,isInstalling:e.isInstalling,onInstall:e.onInstall})})]})]}),n.jsx(Qs,{setInjectionToEdit:f,deleteInjection:L,injectionToEdit:d,onInjectionSelect:()=>b(!0),"data-testid":"injections-container"})]})}),n.jsx(Wo,{$fullWidth:m&&y,children:n.jsxs(No,{children:[y&&n.jsxs(uc,{children:[n.jsxs(bt,{as:"h4",style:{marginTop:0},children:[d.type?d.type.charAt(0).toUpperCase()+d.type.slice(1):"Footprint"," ","name"]}),n.jsx(pc,{onClick:()=>{b(!1),f({key:-1,type:"",name:"",content:""})},"aria-label":"Close editor","data-testid":"mobile-editor-close",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),!y&&n.jsxs(bt,{as:"h4",children:[d.type?d.type.charAt(0).toUpperCase()+d.type.slice(1):"Footprint"," ","name"]}),n.jsx(ha,{value:d.name,onChange:D,disabled:d.key===-1,"aria-label":`${d.type?d.type.charAt(0).toUpperCase()+d.type.slice(1):"Footprint"} name`,"data-testid":"footprint-name-input"}),n.jsxs(bt,{as:"h4",children:[d.type?d.type.charAt(0).toUpperCase()+d.type.slice(1):"Footprint"," ","code"]}),n.jsx(ks,{injection:d,setInjection:f,options:{readOnly:d.key===-1}})]})})]}):n.jsxs(n.Fragment,{children:[p.showConfig&&n.jsx(Vt,{initialWidth:t(),minWidth:250,maxWidth:"60%",side:"left","data-testid":"config-panel",children:n.jsxs(No,{children:[n.jsx(cc,{"data-testid":"config-editor"}),n.jsxs(ic,{children:[n.jsx(Ze,{onClick:()=>p.generateNow($,p.injectionInput,{pointsonly:!1,isManual:!0}),"aria-label":"Generate configuration","data-testid":"generate-button",children:n.jsxs("span",{style:{display:"flex",alignItems:"center",width:"100%",justifyContent:"center"},children:[n.jsx("span",{children:"Generate"}),n.jsx(ec,{children:tc()})]})}),n.jsx(Ue,{onClick:I,"aria-label":"Download configuration","data-testid":"download-config-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]})]})}),n.jsx(Wo,{$fullWidth:!p.showConfig,children:p.showDownloads?n.jsxs(n.Fragment,{children:[n.jsx(Oo,{children:n.jsx(Uo,{"data-testid":`${C.key}-file-preview`,previewExtension:C.extension,previewKey:`${C.key}-${p.resultsVersion}`,previewContent:C.content})}),n.jsx(Vt,{initialWidth:r(),minWidth:105,maxWidth:"30%",side:"right","data-testid":"downloads-panel",children:n.jsx(ac,{children:n.jsx(Rs,{setPreview:g,previewKey:C.key,"data-testid":"downloads-container"})})})]}):n.jsx(Oo,{children:n.jsx(Uo,{"data-testid":`${C.key}-file-preview`,previewExtension:C.extension,previewKey:`${C.key}-${p.resultsVersion}`,previewContent:C.content})})})]})})]})]})},gc={label:"Absolem",author:"MrZealot",value:`meta:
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
    distance: 223.7529778`},mc={label:"Atreus",author:"MrZealot",value:`points:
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
`},bc={label:"A. Dux",author:"tapioki",value:`meta:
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
`},wc={label:"Corney Island",author:"ceoloide",value:`points:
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
`},xc={label:"Wubbo",author:"cache.works",value:`meta:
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
`},yc={label:"Sweep-like",author:"jcmkk3",value:`meta:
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
`},kc={label:"Reviung41",author:"jcmkk3",value:`meta:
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
`},_c={label:"Tiny20",author:"enzocoralc",value:`meta:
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
`},vc={label:"Alpha",author:"jcmkk3",value:`points:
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
`},jc={label:"Plank",author:"cache.works",value:`meta:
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
`},$c={label:"Curly-45",author:"peterjc",value:`meta:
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
`},Cc={label:"Briefs 56",author:"ceoloide",value:`# Inspired by the Dygma Sonsei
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
`},Sc={label:"Willy 50",author:"ceoloide",value:`# Inspired by the Keychron Orca Echo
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
`},Ec=[pn],Ic=[gc,mc],Pc=[bc,wc,yc,kc,_c],Lc=[xc,vc,jc,$c,Cc,Sc],zc=[{label:"Empty configurations",options:Ec},{label:"Simple (points only)",options:Ic},{label:"Complete (with pcb)",options:Pc},{label:"Miscellaneous",options:Lc}],Rc=e=>{var o;const t=ge.load(e.value),r=((o=t==null?void 0:t.meta)==null?void 0:o.engine)??(t==null?void 0:t["meta.engine"]);return r===null?void 0:r},Ac=(e,t=nt())=>{const r=Rc(e);return r===void 0?!0:typeof r=="string"&&zi(t,r)},Dc=(e=nt())=>zc.map(t=>({...t,options:t.options.filter(r=>Ac(r,e))})).filter(t=>t.options.length>0),Nc=async e=>new Promise((t,r)=>{const o=new FileReader;o.onload=s=>{var a;(a=s.target)!=null&&a.result&&typeof s.target.result=="string"?t(s.target.result):r(new Error("Failed to read file as text"))},o.onerror=()=>r(new Error("Failed to read file")),o.readAsText(e)}),Uc=async e=>{const r=e.name.toLowerCase().split(".").pop(),o=r==="zip"||r==="ekb";if(on(e.size,o),r==="yaml"||r==="yml"||r==="json")return{config:await Nc(e),footprints:[],outlines:[],templates:[]};if(o){const s=await e.arrayBuffer(),a=await Wi(s),c=a.injections.filter(d=>d.type==="footprint").map(d=>({name:d.name,content:d.content})),l=a.injections.filter(d=>d.type==="outline").map(d=>({name:d.name,content:d.content})),g=a.injections.filter(d=>d.type==="template").map(d=>({name:d.name,content:d.content}));return{config:a.config,footprints:c,outlines:l,templates:g}}else throw new Error("Unsupported file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb")},hn=()=>n.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",fill:"currentColor",className:"bi bi-github",viewBox:"0 0 98 96",children:n.jsx("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z",fill:"currentColor"})}),Fo=()=>n.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 4.2333332 4.2333335",version:"1.1",fill:"currentColor",children:[n.jsxs("defs",{children:[n.jsxs("linearGradient",{id:"linearGradient6924-6",children:[n.jsx("stop",{style:{stopColor:"#ffffff",stopOpacity:0},offset:"0"}),n.jsx("stop",{offset:"0.49517274",style:{stopColor:"#ffffff",stopOpacity:.3}}),n.jsx("stop",{style:{stopColor:"#ffffff",stopOpacity:.3},offset:"1"})]}),n.jsx("linearGradient",{id:"linearGradient6918-3",x1:"42519.285",y1:"-7078.7891",x2:"42575.336",y2:"-6966.9307",gradientUnits:"userSpaceOnUse",href:"#linearGradient6924-6"})]}),n.jsxs("g",{transform:"matrix(0.06551432,0,0,0.06551432,-2.232417,-1.431776)",children:[n.jsx("path",{id:"path6733-5",style:{fontVariationSettings:"normal",opacity:1,vectorEffect:"none",fill:"url(#linearGradient6918-3)",fillOpacity:1,stroke:"none",strokeWidth:3.67846,strokeLinecap:"butt",strokeLinejoin:"miter",strokeMiterlimit:2,strokeDashoffset:0,strokeOpacity:1,paintOrder:"stroke markers fill",stopColor:"#000000",stopOpacity:1},d:"m 42519.285,-7078.7891 a 0.76086879,0.56791688 0 0 0 -0.738,0.6739 l 33.586,125.8886 a 87.182358,87.182358 0 0 0 39.381,-33.7636 l -71.565,-92.5196 a 0.76086879,0.56791688 0 0 0 -0.664,-0.2793 z",transform:"matrix(0.37058478,0,0,0.37058478,-15690.065,2662.0533)"}),n.jsx("path",{id:"path360787",style:{opacity:1,fill:"#ffffff",fillOpacity:1,strokeWidth:17.0055,paintOrder:"markers fill stroke",stopColor:"#000000"},d:"m 11249.461,-1883.6961 c -12.74,0 -23.067,10.3275 -23.067,23.0671 0,4.3335 1.22,8.5795 3.522,12.2514 l 19.232,-24.8636 c 0.138,-0.1796 0.486,-0.1796 0.624,0 l 19.233,24.8646 c 2.302,-3.6721 3.523,-7.9185 3.523,-12.2524 0,-12.7396 -10.327,-23.0671 -23.067,-23.0671 z",transform:"matrix(1.4006354,0,0,1.4006354,-15690.065,2662.0533)"})]})]}),Mo=()=>n.jsx("svg",{width:"16",height:"16",viewBox:"0 0 212 212",fill:"none",stroke:"currentColor",children:n.jsxs("g",{transform:"translate(6,6)",children:[n.jsx("path",{d:"M58 168 v-98 a50 50 0 0 1 50-50 h20",strokeWidth:"25"}),n.jsx("path",{d:"M58 168 v-30 a50 50 0 0 1 50-50 h20",strokeWidth:"25"}),n.jsx("circle",{cx:"142",cy:"20",r:"18",strokeWidth:"15"}),n.jsx("circle",{cx:"142",cy:"88",r:"18",strokeWidth:"15"}),n.jsx("circle",{cx:"58",cy:"180",r:"18",strokeWidth:"15"})]})}),fn=u.div`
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
`,Wc=u.div`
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
`,Oc=u.div`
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
`,Fc=u.div`
  background-color: ${i.colors.backgroundLight};
  border: 3px dashed ${i.colors.accent};
  border-radius: 8px;
  padding: 2rem;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.text};
  text-align: center;
`,Mc=u.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;

  @media (max-width: 640px) {
    padding: 1rem 0.5rem;
  }
`,Bc=u.h1`
  font-size: ${i.fontSizes.h1};
  text-align: center;
  margin-bottom: 1rem;
`,Tc=u.p`
  font-size: ${i.fontSizes.lg};
  text-align: center;
  margin-bottom: 3rem;
  color: ${i.colors.textDark};
`,Gc=u.div`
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
`,Hc=u.div`
  display: flex;
  gap: 0.5rem;
  width: 100%;
  min-width: 0;

  button {
    flex-shrink: 0;
  }
`,Vc=u.div`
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
`,Kc=u.div`
  position: relative;
  display: flex;
  align-items: center;
  flex-shrink: 0;
  user-select: none;
`,qc=u.button`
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
`,Jc=u.div`
  width: 1px;
  background-color: ${i.colors.border};
  margin: 0.75rem 0;
  flex-shrink: 0;
`,Yc=u.input`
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
`,Xc=u.div`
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
`,Zc=u(he)`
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

  ${fn} {
    margin-right: 0;
  }
`,Qc=u.input`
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
`,el=u.img`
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
`,tl=u.div`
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
`,nl=u.div`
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
`,ol=()=>{const e=nt(),t=h.useMemo(()=>Dc(e).flatMap(k=>k.options).filter(k=>k.label!=="Empty YAML configuration"),[e]),r=gn(),o=ve(),[s,a]=h.useState(""),[c,l]=h.useState("github"),[g,d]=h.useState(!1),[f,m]=h.useState(!1),b=g||f,[y,v]=h.useState(!1),p=h.useRef(null),[j,$]=h.useState(!1);h.useEffect(()=>{const k=G=>{p.current&&!p.current.contains(G.target)&&$(!1)};return document.addEventListener("mousedown",k),()=>document.removeEventListener("mousedown",k)},[]);const[C,P]=h.useState(!1),A=k=>{a(k),k.includes("github.com/")?l("github"):k.includes("codeberg.org/")?l("codeberg"):(k.startsWith("http://")||k.startsWith("https://")||k.includes("/")&&!k.includes("github.com/")&&!k.includes("codeberg.org/")&&k.split("/")[0].includes("."))&&l("forgejo")},{currentConflict:D,processInjectionsWithConflictResolution:L,handleConflictResolution:I,handleConflictCancel:z}=St({setInjectionInput:k=>o==null?void 0:o.setInjectionInput(k),setConfigInput:k=>o==null?void 0:o.setConfigInput(k),generateNow:async(k,G,X)=>{o&&await o.generateNow(k,G,X)},getCurrentInjections:()=>(o==null?void 0:o.injectionInput)||[],onComplete:async()=>{v(!0)},setError:k=>o==null?void 0:o.setError(k)});h.useEffect(()=>{const k=new URLSearchParams(window.location.search),G=k.has("github")||k.has("codeberg")||k.has("forgejo")||k.has("gitea");(y||G)&&(o!=null&&o.configInput)&&(r("/"),v(!1))},[y,o==null?void 0:o.configInput,r]),h.useEffect(()=>{var k;(k=o==null?void 0:o.pruneDeletedConfigs)==null||k.call(o)},[o]);const U=async k=>{if(o){const G=k===pn.value;let X="unknown";if(G)X="empty_configuration";else{const re=t.find(q=>q.value===k);re&&(X=re.label.toLowerCase().replace(/\s+/g,"_"))}F("example_loaded",{example_name:X,is_empty:G}),o.createNewConfig(k),await o.generateNow(k,o.injectionInput,{pointsonly:!1}),v(!0)}},w=async k=>{if(o){const G=o.configs.find(X=>X.id===k);G&&(o.selectConfig(k),F("saved_config_loaded",{stored_configs_count:o.configs.length}),await o.generateNow(G.config,o.injectionInput,{pointsonly:!1}),v(!0))}},_=[...(o==null?void 0:o.configs)||[]].sort((k,G)=>new Date(G.updatedAt).getTime()-new Date(k.updatedAt).getTime()).slice(0,4),O=async(k,G,X,re,q=null,ae)=>{if(!o)throw new Error("Configuration context not available");const ie=jr(k,G,X);await L(ie,re,q,ae)},M=async(k,G)=>{await I(k,G)},N=()=>{z(),d(!1),m(!1),o==null||o.setIsGenerating(!1)},H=()=>{if(!s||!o)return;const{setError:k,clearError:G,setIsGenerating:X}=o;m(!0),X(!0),G(),F("repo_loaded",{provider:c});const re=Er(c,s);if("error"in re){k(re.error),m(!1),X(!1);return}Cr(re.url).then(async q=>{if(o){q.rateLimitWarning&&k(q.rateLimitWarning);try{o.createNewConfig(q.config),await O(q.footprints,q.outlines,q.templates||[],q.config)}catch(ae){throw new Error(`Failed to process footprints: ${ae instanceof Error?ae.message:"Unknown error"}`)}}}).catch(q=>{k(`Failed to load from ${c==="github"?"GitHub":c==="codeberg"?"Codeberg":"Forgejo/Gitea"} repository: ${q.message}`),o==null||o.setInfo(null),m(!1),X(!1)}).finally(()=>{m(!1)})},ee=h.useRef(null),Z=()=>{var k;(k=ee.current)==null||k.click()},B=async k=>{if(!o)return;const{setError:G,clearError:X,setIsGenerating:re}=o;d(!0),re(!0),X(),F("local_file_loaded",{file_type:ki(k.name),file_size:k.size});try{const q=await Uc(k);o.createNewConfig(q.config),await O(q.footprints,q.outlines,q.templates||[],q.config)}catch(q){G(`Failed to load local file: ${q instanceof Error?q.message:"Unknown error"}`),o.setInfo(null),d(!1),re(!1)}finally{d(!1)}},T=async k=>{var X;const G=(X=k.target.files)==null?void 0:X[0];G&&(k.target.value="",await B(G))},W=k=>{k.preventDefault(),k.stopPropagation(),!b&&P(!0)},V=k=>{k.preventDefault(),k.stopPropagation()},te=k=>{if(k.preventDefault(),k.stopPropagation(),b)return;const G=k.currentTarget,X=k.relatedTarget;(!X||!G.contains(X))&&P(!1)},K=async k=>{if(k.preventDefault(),k.stopPropagation(),b)return;P(!1);const G=Array.from(k.dataTransfer.files),X=[".yaml",".yml",".json",".zip",".ekb"],re=G.find(q=>{const ae=q.name.toLowerCase();return X.some(ie=>ae.endsWith(ie))});re?await B(re):G.length>0&&o&&o.setError("Invalid file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb")};return n.jsxs(Wc,{$isDragging:C,onDragEnter:W,onDragOver:V,onDragLeave:te,onDrop:K,"data-testid":"welcome-page-wrapper",children:[n.jsx(Oc,{$isVisible:C,children:n.jsx(Fc,{children:"Drop file here to load configuration"})}),D&&n.jsx(vt,{injectionName:D.name,injectionType:D.type,onResolve:M,onCancel:N,"data-testid":"conflict-dialog"}),n.jsxs(Mc,{children:[n.jsx(Bc,{children:"Ergogen Web UI"}),n.jsxs(Tc,{children:["A web-based interface for Ergogen, the ergonomic keyboard generator.",n.jsx("br",{}),"Start a new design below."]}),n.jsxs(Gc,{children:[n.jsxs(Kt,{children:[n.jsx("h2",{children:"Start Fresh"}),n.jsx("p",{children:"Begin with a completely blank slate."}),n.jsx(he,{onClick:()=>U(pn.value),"aria-label":"Start with empty configuration","data-testid":"empty-config-button",children:"Empty Configuration"})]}),n.jsxs(Kt,{children:[n.jsx("h2",{children:"From Local File"}),n.jsx("p",{children:"Load a configuration from your computer. Supports *.yaml, *.json, *.zip, and *.ekb files."}),n.jsx(Qc,{ref:ee,type:"file",accept:".yaml,.yml,.json,.zip,.ekb",onChange:T,disabled:b,"aria-label":"Select local file to load","data-testid":"local-file-input"}),n.jsx(he,{onClick:Z,disabled:b,"aria-label":"Select local file to load","data-testid":"local-file-button",children:g?n.jsxs(n.Fragment,{children:[n.jsx(fn,{})," Loading..."]}):"Choose File"})]}),n.jsxs(Kt,{children:[n.jsx("h2",{children:"From Repo"}),n.jsx("p",{children:'Link to a YAML config file on a Git provider (e.g. GitHub, Codeberg, Forgejo), or simply a repository name like "user/repo".'}),n.jsx(Hc,{children:n.jsxs(Vc,{children:[n.jsxs(Kc,{ref:p,children:[n.jsxs(qc,{type:"button",onClick:()=>$(!j),disabled:b,"aria-label":"Repository provider source","data-testid":"repo-provider-trigger",children:[c==="github"?n.jsx(hn,{}):c==="codeberg"?n.jsx(Fo,{}):n.jsx(Mo,{}),n.jsx("span",{className:"material-symbols-outlined",children:"arrow_drop_down"})]}),j&&n.jsxs(Xc,{children:[n.jsxs(qt,{$active:c==="github",onClick:()=>{l("github"),$(!1)},children:[n.jsx(hn,{}),"GitHub"]}),n.jsxs(qt,{$active:c==="codeberg",onClick:()=>{l("codeberg"),$(!1)},children:[n.jsx(Fo,{}),"Codeberg"]}),n.jsxs(qt,{$active:c==="forgejo",onClick:()=>{l("forgejo"),$(!1)},children:[n.jsx(Mo,{}),"Forgejo"]})]})]}),n.jsx(Jc,{}),n.jsx(Yc,{placeholder:c==="forgejo"?"host/user/repo":"user/repo",value:s,onChange:k=>A(k.target.value),onKeyDown:k=>{k.key==="Enter"&&!b&&s.trim()!==""&&(k.preventDefault(),H())},disabled:b,"aria-label":"Repository URL or path","data-testid":"repo-input"}),n.jsx(Zc,{onClick:H,disabled:b||!s,"aria-label":"Load configuration from repository","data-testid":"repo-load-button",children:f?n.jsx(fn,{}):n.jsx("span",{className:"material-symbols-outlined",style:{display:"block"},children:"cloud_download"})})]})})]})]}),_.length>0&&n.jsxs(n.Fragment,{children:[n.jsx("h2",{style:{textAlign:"center",marginBottom:"2rem",fontSize:i.fontSizes.h2},children:"Pick up where you left"}),n.jsx(Bo,{style:{marginBottom:"3rem"},children:_.map(k=>n.jsxs(To,{onClick:()=>w(k.id),"aria-label":`Load ${k.name} configuration`,"data-testid":`saved-config-${k.name.toLowerCase().replace(/\s+/g,"-")}`,children:[k.previewSvg?n.jsx(tl,{dangerouslySetInnerHTML:{__html:k.previewSvg}}):n.jsx(nl,{children:n.jsx("span",{className:"material-symbols-outlined",children:"keyboard_off"})}),n.jsx(Go,{children:k.name})]},k.id))})]}),n.jsx("h2",{style:{textAlign:"center",marginBottom:"2rem",fontSize:i.fontSizes.h2},children:"Or start from an example"}),n.jsx(Bo,{children:t.map(k=>n.jsxs(To,{onClick:()=>U(k.value),"aria-label":`Load ${k.label} example`,"data-testid":`example-${k.label.toLowerCase().replace(/\s+/g,"-")}`,children:[n.jsx(el,{src:`/images/previews/${k.label.toLowerCase().replace(/[\s()]/g,"_")}.svg`,alt:`${k.label} preview`}),n.jsx(Go,{children:k.label})]},k.label))})]})]})},Fr=({versionInfo:e,"data-testid":t})=>{const[r,o]=h.useState(!1),s=h.useRef(null),a=()=>{s.current&&clearTimeout(s.current),o(!0)},c=()=>{s.current=setTimeout(()=>{o(!1)},250)},l=()=>{s.current&&clearTimeout(s.current)},g=()=>{s.current=setTimeout(()=>{o(!1)},250)},d=f=>{f.stopPropagation(),o(m=>!m)};return h.useEffect(()=>{if(!r)return;const f=()=>{o(!1)};return window.addEventListener("click",f),()=>{window.removeEventListener("click",f)}},[r]),h.useEffect(()=>()=>{s.current&&clearTimeout(s.current)},[]),n.jsxs(rl,{onMouseEnter:a,onMouseLeave:c,"data-testid":t,children:[n.jsx(il,{onClick:d,"data-testid":t&&`${t}-badge`,"aria-label":"Custom Ergogen version indicator",children:n.jsx("span",{className:"material-symbols-outlined",children:"science"})}),r&&n.jsxs(sl,{onMouseEnter:l,onMouseLeave:g,onClick:f=>f.stopPropagation(),"data-testid":t&&`${t}-popover`,children:[n.jsx(al,{children:"Custom Ergogen Version"}),n.jsx(cl,{children:"This website is running a custom version of Ergogen for development and preview purposes."}),n.jsxs(ll,{href:e.url,target:"_blank",rel:"noopener noreferrer","data-testid":t&&`${t}-link`,children:[n.jsx("span",{children:e.label}),n.jsx("span",{className:"material-symbols-outlined open-icon",children:"open_in_new"})]})]})]})},rl=u.span`
  position: relative;
  display: inline-flex;
  align-items: center;
  transform: translateY(-5px);
`,il=u.span`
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
`,sl=u.div`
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
`,al=u.div`
  font-size: 12px;
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
`,cl=u.div`
  font-size: 11px;
  color: ${i.colors.textDark};
  line-height: 1.4;
`,ll=u.a`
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
`,dl=jt`
  0%   { box-shadow: 0 0 0 0   ${i.colors.accent}99; }
  70%  { box-shadow: 0 0 0 6px ${i.colors.accent}00; }
  100% { box-shadow: 0 0 0 0   ${i.colors.accent}00; }
`,ul=jt`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,pl=u.button`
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
  animation: ${dl} ${e=>e.$isUpdating?"0.6s":"2s"}
    ease-out infinite;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease;

  .material-symbols-outlined {
    font-size: 14px !important;
    ${e=>e.$isUpdating&&ir`
        animation: ${ul} 1s linear infinite;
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
`,hl=({onClick:e,"data-testid":t})=>{const[r,o]=h.useState(!1),s=()=>{o(!0),e()};return n.jsxs(pl,{onClick:s,disabled:r,$isUpdating:r,"aria-label":r?"Updating version...":"Update available — click to reload and apply","data-testid":t??"update-chip",children:[n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:r?"sync":"update"}),r?"Updating version...":"Update Available"]})},fl=u.header`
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
`,gl=u.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-direction: row;
  flex-grow: 1;
  min-width: 0;
  width: 100%;
`,ml=u.div`
  display: flex;
  align-items: center;
  gap: 10px;
`,bl=u.div`
  display: flex;
  align-items: center;
  gap: 6px;
`,wl=u.div`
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
`,xl=u(It)`
  flex-shrink: 0;
`,yl=u(It)`
  background-color: ${i.colors.accent};
  border-color: ${i.colors.accent};

  &:hover {
    background-color: ${i.colors.accentDark};
    border-color: ${i.colors.accentDarker};
  }

  @media (max-width: 375px) {
    display: none;
  }
`,kl=u.span`
  @media (max-width: 510px) {
    display: none;
  }
`,Ho=u(It)`
  @media (max-width: 475px) {
    display: none;
  }
`,_l=u(lr)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,vl=u.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,jl=({onUpdate:e})=>{const t=ve(),r=gn(),o=cr(),{activeConfigId:s,activeConfigName:a,configs:c,isPreview:l,renameConfig:g,duplicateConfig:d,deleteConfig:f,savePreviewConfig:m}=t||{},[b,y]=h.useState(!1),[v,p]=h.useState(!1),[j,$]=h.useState(""),C=()=>{a&&s&&($(a),p(!0))},P=N=>{N&&N.stopPropagation(),!(g&&s&&j.trim()&&!g(s,j.trim()))&&p(!1)},A=N=>{N&&N.stopPropagation(),p(!1)},D=N=>{N.key==="Enter"?P():N.key==="Escape"&&p(!1)},L=N=>{N.stopPropagation(),d&&s&&d(s)},I=N=>{N.stopPropagation(),s&&a&&f&&window.confirm(`Are you sure you want to delete "${a}"?`)&&(f(s),(c&&c.length<=1||s)&&r("/new"))},z=()=>{t==null||t.setShowSettings(!(t!=null&&t.showSettings))},U=()=>{t==null||t.setShowSettings(!1),t==null||t.selectConfig(null),r("/new")},w=an(t),E=()=>{var N,H,ee;!(t!=null&&t.results)||!w||t!=null&&t.isGenerating||t!=null&&t.isJscadConverting||(F("archive_single_downloaded",{has_injections:!!((N=t.injectionInput)!=null&&N.length),injections_count:((H=t.injectionInput)==null?void 0:H.length)||0,stored_configs_count:((ee=t.configs)==null?void 0:ee.length)||0,source:"header"}),Or(t.results,w,t.injectionInput,t.debug,t.stlPreview))},_=()=>{var N,H;!t||!w||(F("share_button_clicked",{has_injections:!!((N=t.injectionInput)!=null&&N.length),injections_count:((H=t.injectionInput)==null?void 0:H.length)||0,source:"header"}),y(!0))},O=()=>{t==null||t.setShowSideNav(!(t!=null&&t.showSideNav))},M=h.useMemo(()=>wn("github:ceoloide/ergogen#v4.3.0"),[]);return n.jsxs(n.Fragment,{children:[b&&n.jsx(Ur,{config:w,injections:(t==null?void 0:t.injectionInput)||[],onClose:()=>y(!1),"data-testid":"share-dialog"}),n.jsxs(fl,{children:[n.jsxs(gl,{children:[n.jsx(xl,{onClick:O,"aria-label":t!=null&&t.showSideNav?"Hide navigation panel":"Show navigation panel","data-testid":"side-nav-toggle-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"side_navigation"})}),n.jsxs(bl,{children:[n.jsx(_l,{to:"/","aria-label":"Go to home page","data-testid":"logo-button",children:n.jsx(vl,{src:"/ergogen.png",alt:"Ergogen logo"})}),n.jsxs(wl,{children:["Ergogen",M.isCustom&&n.jsx(Fr,{versionInfo:M,"data-testid":"header-dev-chip"})]})]}),a&&n.jsxs(n.Fragment,{children:[n.jsx(Cl,{children:"/"}),n.jsxs($l,{"data-testid":"header-active-config-name",$isEditing:v,onClick:!v&&!l?C:void 0,children:[l&&n.jsx(El,{"data-testid":"header-shared-icon",children:n.jsx("span",{className:"material-symbols-outlined",children:"link"})}),v?n.jsxs(n.Fragment,{children:[n.jsx(Sl,{type:"text",value:j,onChange:N=>$(N.target.value),onBlur:P,onKeyDown:D,autoFocus:!0,"data-testid":"header-config-name-input","aria-label":"Edit configuration name"}),n.jsxs(Jt,{className:"header-actions-always-visible",children:[n.jsx(Ye,{onMouseDown:N=>{N.preventDefault()},onClick:P,"aria-label":"Confirm rename","data-testid":"header-confirm-rename-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"check"})}),n.jsx(Ye,{onMouseDown:N=>{N.preventDefault()},onClick:A,"aria-label":"Cancel rename","data-testid":"header-cancel-rename-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]})]}):l?n.jsxs(n.Fragment,{children:[n.jsx(Ko,{"data-testid":"header-config-name-text",children:a}),n.jsx(Jt,{className:"header-actions-always-visible",children:n.jsx(Ye,{onClick:N=>{N.stopPropagation(),m==null||m()},"aria-label":"Save preview configuration","data-testid":"header-save-preview-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"save"})})})]}):n.jsxs(n.Fragment,{children:[n.jsx(Ko,{title:"Click to rename","data-testid":"header-config-name-text",children:a}),n.jsxs(Jt,{className:"header-actions-hover",children:[n.jsx(Ye,{onClick:C,"aria-label":"Rename configuration","data-testid":"header-rename-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),n.jsx(Vo,{onClick:L,"aria-label":"Duplicate configuration","data-testid":"header-duplicate-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"content_copy"})}),n.jsx(Vo,{onClick:I,"aria-label":"Delete configuration","data-testid":"header-delete-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"delete"})})]})]})]})]})]}),n.jsxs(ml,{children:[e&&n.jsx(hl,{onClick:e,"data-testid":"header-update-chip"}),o.pathname==="/"&&n.jsxs(n.Fragment,{children:[n.jsxs(yl,{onClick:U,"aria-label":"Start new configuration","data-testid":"new-config-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"add_2"}),n.jsx(kl,{children:"New"})]}),n.jsx(Ho,{onClick:E,disabled:(t==null?void 0:t.isGenerating)||(t==null?void 0:t.isJscadConverting),"aria-label":"Download archive of all generated files","data-testid":"header-download-outputs-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"archive"})}),n.jsx(Ho,{onClick:_,disabled:!(t!=null&&t.configInput),"aria-label":"Share configuration","data-testid":"header-share-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"share"})})]}),o.pathname!=="/new"&&n.jsx(It,{onClick:z,"aria-label":t!=null&&t.showSettings?"Hide settings panel":"Show settings panel","data-testid":"settings-button",children:n.jsx("span",{className:"material-symbols-outlined",children:t!=null&&t.showSettings?"keyboard_alt":"settings"})})]})]})]})},$l=u.div`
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
`,Ye=u.button`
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
`,Vo=u(Ye)`
  @media (max-width: 767px) {
    display: none;
  }
`,Cl=u.span`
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
`,Sl=u.input`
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
`,El=u.div`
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
`,Il=jt`
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(400%);
  }
`,Pl=u.div`
  position: fixed;
  top: 45px;
  left: 0;
  right: 0;
  width: 100%;
  height: 3px;
  background-color: transparent;
  overflow: hidden;
  z-index: 1000;
`,Ll=u.div`
  height: 100%;
  width: 25%;
  background-color: ${i.colors.accent};
  animation: ${Il} 1.5s ease-in-out infinite;
`,zl=({visible:e,"data-testid":t})=>e?n.jsx(Pl,{role:"progressbar","aria-label":"Loading","data-testid":t,children:n.jsx(Ll,{})}):null,dt={info:{background:i.colors.info,text:i.colors.infoDark},warning:{background:i.colors.warning,text:i.colors.warningDark},error:{background:i.colors.error,text:i.colors.errorDark},success:{background:i.colors.success,text:i.colors.successDark}},ut=u.span.attrs({className:"material-symbols-outlined"})`
  font-size: ${i.fontSizes.iconLarge};
  margin-right: 1rem;
`,pt=u.div`
  display: flex;
  align-items: center;
  min-width: 0;
`,ht=u.p`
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
  color: ${({type:e})=>dt[e].text};
  background-color: ${({type:e})=>dt[e].background};
  border: 1px solid ${({type:e})=>dt[e].text};

  .material-symbols-outlined {
    color: ${({type:e})=>dt[e].text};
  }
`,Rl=u.div`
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
`,gt=u.button`
  background: none;
  border: none;
  color: inherit;
  font-size: ${i.fontSizes.h3};
  cursor: pointer;
  padding: 0;
  line-height: 1;
  margin-left: auto;
  padding-left: 1rem;
`,Al=()=>{const e=ve();if(!e)return null;const{error:t,deprecationWarning:r,skippedWarning:o,info:s,clearError:a,clearWarning:c,clearSkippedWarning:l,clearInfo:g}=e;return n.jsxs(Rl,{"data-testid":"banners-container",children:[s&&n.jsxs(ft,{type:"info","data-testid":"info-banner",children:[n.jsxs(pt,{children:[n.jsx(ut,{children:"info"}),n.jsx(ht,{children:s})]}),n.jsx(gt,{onClick:g,"aria-label":"Close info message","data-testid":"close-info-banner",children:"×"})]}),r&&n.jsxs(ft,{type:"warning","data-testid":"warning-banner",children:[n.jsxs(pt,{children:[n.jsx(ut,{children:"warning"}),n.jsx(ht,{children:r})]}),n.jsx(gt,{onClick:c,"aria-label":"Close warning message","data-testid":"close-warning-banner",children:"×"})]}),o&&n.jsxs(ft,{type:"warning","data-testid":"skipped-injections-banner",children:[n.jsxs(pt,{children:[n.jsx(ut,{children:"warning"}),n.jsx(ht,{children:o})]}),n.jsx(gt,{onClick:l,"aria-label":"Close feature warning message","data-testid":"close-skipped-banner",children:"×"})]}),t&&n.jsxs(ft,{type:"error","data-testid":"error-banner",children:[n.jsxs(pt,{children:[n.jsx(ut,{children:"error"}),n.jsx(ht,{children:t})]}),n.jsx(gt,{onClick:a,"aria-label":"Close error message","data-testid":"close-error-banner",children:"×"})]})]})},Dl=()=>n.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",fill:"currentColor",className:"bi bi-discord",viewBox:"0 0 16 16",children:n.jsx("path",{d:"M13.545 2.907a13.2 13.2 0 0 0-3.257-1.011.05.05 0 0 0-.052.025c-.141.25-.297.577-.406.833a12.2 12.2 0 0 0-3.658 0 8 8 0 0 0-.412-.833.05.05 0 0 0-.052-.025c-1.125.194-2.22.534-3.257 1.011a.04.04 0 0 0-.021.018C.356 6.024-.213 9.047.066 12.032q.003.022.021.037a13.3 13.3 0 0 0 3.995 2.02.05.05 0 0 0 .056-.019q.463-.63.818-1.329a.05.05 0 0 0-.01-.059l-.018-.011a9 9 0 0 1-1.248-.595.05.05 0 0 1-.02-.066l.015-.019q.127-.095.248-.195a.05.05 0 0 1 .051-.007c2.619 1.196 5.454 1.196 8.041 0a.05.05 0 0 1 .053.007q.121.1.248.195a.05.05 0 0 1-.004.085 8 8 0 0 1-1.249.594.05.05 0 0 0-.03.03.05.05 0 0 0 .003.041c.24.465.515.909.817 1.329a.05.05 0 0 0 .056.019 13.2 13.2 0 0 0 4.001-2.02.05.05 0 0 0 .021-.037c.334-3.451-.559-6.449-2.366-9.106a.03.03 0 0 0-.02-.019m-8.198 7.307c-.789 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.45.73 1.438 1.613 0 .888-.637 1.612-1.438 1.612m5.316 0c-.788 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.451.73 1.438 1.613 0 .888-.631 1.612-1.438 1.612"})}),qo=({label:e,version:t,url:r,isCustom:o=!1,"data-testid":s,devBadgeTestId:a})=>{const c=()=>{window.open(r,"_blank","noopener,noreferrer")};return n.jsxs(Nl,{onClick:c,$hasDevBadge:o,"aria-label":`View ${e==="Ergogen"?"Ergogen":`Ergogen ${e}`} ${t} on GitHub`,"data-testid":s,children:[n.jsx(hn,{}),n.jsxs(Ul,{children:[n.jsx(Wl,{children:e}),n.jsx(Ol,{$isCustom:o,children:t})]}),o&&n.jsx(Fl,{"data-testid":a,children:n.jsx(Ml,{children:"DEV"})})]})},Nl=u.button`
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
`,Ul=u.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  line-height: 1.1;
  min-width: 0;
`,Wl=u.span`
  font-size: 10px;
  font-weight: ${i.fontWeights.bold};
  color: ${i.colors.white};
  white-space: nowrap;
`,Ol=u.span`
  font-size: 8px;
  color: ${e=>e.$isCustom?i.colors.accent:i.colors.textDark};
  white-space: nowrap;
`,Fl=u.div`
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
`,Ml=u.span`
  font-size: 8px;
  font-weight: ${i.fontWeights.bold};
  color: ${i.colors.accent};
  transform: rotate(-90deg);
  white-space: nowrap;
  line-height: 1;
`,Bl=({isOpen:e,onClose:t,"data-testid":r})=>{const o=h.useRef(e),[s,a]=h.useState(e),[c,l]=h.useState(360),g=h.useRef(!1),d=h.useRef(0),f=h.useRef(360),m=ve(),b=gn(),y=$t.version,{configs:v,activeConfigId:p,selectConfig:j,renameConfig:$,duplicateConfig:C,deleteConfig:P,setIsBulkDownloadOpen:A}=m||{},[D,L]=h.useState(""),[I,z]=h.useState(null),[U,w]=h.useState(""),E=h.useMemo(()=>{if(!v)return[];let W=v;if(D.trim()){const V=D.toLowerCase().split(/\s+/).filter(Boolean);V.length>0&&(W=v.filter(te=>{const K=te.name.toLowerCase();return V.some(k=>K.includes(k))}))}return[...W].sort((V,te)=>{const K=V.updatedAt?new Date(V.updatedAt).getTime():0,k=te.updatedAt?new Date(te.updatedAt).getTime():0;if(K!==k)return k-K;const G=V.createdAt?new Date(V.createdAt).getTime():0,X=te.createdAt?new Date(te.createdAt).getTime():0;return G!==X?X-G:V.name.localeCompare(te.name)})},[v,D]),_=()=>{j&&j(null),b("/new"),t()},O=()=>{F("bulk_download_dialog_opened",{stored_configs_count:(v==null?void 0:v.length)||0}),A&&A(!0),t()},M=W=>{j&&(j(W),b("/"),t())},N=(W,V)=>{z(W),w(V)},H=W=>{$&&U.trim()&&!$(W,U.trim())||z(null)},ee=W=>{C&&C(W)},Z=(W,V)=>{if(window.confirm(`Are you sure you want to delete "${V}"?`)&&P){P(W);const te=p===W,K=v&&v.length<=1;(te||K)&&(b("/new"),t())}};h.useEffect(()=>{const W=o.current;e&&!W?a(!0):!e&&W&&a(!1),e||z(null),o.current=e},[e]),h.useEffect(()=>{if(!D.trim())return;const W=setTimeout(()=>{F("search_performed",{query_length:D.trim().length})},1e3);return()=>clearTimeout(W)},[D]),h.useEffect(()=>{const W=k=>{if(!g.current)return;const G=k.clientX-d.current,X=f.current+G,re=Math.min(600,window.innerWidth*.9),q=Math.max(360,Math.min(X,re));l(q)},V=()=>{g.current&&(g.current=!1,document.body.style.cursor="",document.body.style.userSelect="")},te=k=>{if(!g.current)return;k.preventDefault();const X=k.touches[0].clientX-d.current,re=f.current+X,q=Math.min(600,window.innerWidth*.9),ae=Math.max(360,Math.min(re,q));l(ae)},K=()=>{g.current&&(g.current=!1,document.body.style.cursor="",document.body.style.userSelect="")};return window.addEventListener("mousemove",W),window.addEventListener("mouseup",V),window.addEventListener("touchmove",te,{passive:!1}),window.addEventListener("touchend",K),()=>{window.removeEventListener("mousemove",W),window.removeEventListener("mouseup",V),window.removeEventListener("touchmove",te),window.removeEventListener("touchend",K)}},[]);const B=W=>{W.preventDefault(),W.stopPropagation(),g.current=!0,f.current=c,"touches"in W?d.current=W.touches[0].clientX:d.current=W.clientX,document.body.style.cursor="col-resize",document.body.style.userSelect="none"};h.useEffect(()=>{if(!e)return;const W=V=>{V.key==="Escape"&&t()};return window.addEventListener("keydown",W),()=>{window.removeEventListener("keydown",W)}},[e,t]);const T=h.useMemo(()=>wn("github:ceoloide/ergogen#v4.3.0"),[]);return h.useEffect(()=>(e?document.body.style.overflow="hidden":document.body.style.overflow="",()=>{document.body.style.overflow=""}),[e]),n.jsxs(n.Fragment,{children:[n.jsx(Tl,{"data-testid":r,onClick:t,$isOpen:e,$isOpening:s}),n.jsxs(Gl,{"data-testid":r&&`${r}-panel`,$isOpen:e,$isOpening:s,$width:c,onClick:W=>W.stopPropagation(),children:[n.jsx(gd,{onMouseDown:B,onTouchStart:B,"data-testid":r&&`${r}-resize-handle`}),n.jsxs(Hl,{children:[n.jsxs(Vl,{children:[n.jsx(Kl,{to:"/",onClick:t,"aria-label":"Go to home page","data-testid":"side-nav-logo-button",children:n.jsx(ql,{src:"/ergogen.png",alt:"Ergogen logo"})}),n.jsxs(Jl,{onClick:t,children:["Ergogen",T.isCustom&&n.jsx(Fr,{versionInfo:T,"data-testid":"sidebar-dev-chip"})]})]}),n.jsx(Yl,{onClick:t,"data-testid":r&&`${r}-close`,"aria-label":"Close navigation panel",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),n.jsxs(Xl,{children:[n.jsxs(Zl,{children:[n.jsxs(Ql,{onClick:_,"aria-label":"New","data-testid":"side-nav-new-config-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"add"}),n.jsx("span",{children:"New"})]}),v&&v.length>0&&n.jsxs(ed,{onClick:O,"aria-label":"Download All","data-testid":"side-nav-download-all-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"download"}),n.jsx("span",{children:"Download All"})]})]}),n.jsxs(td,{children:[n.jsx("span",{className:"material-symbols-outlined search-icon",children:"search"}),n.jsx(nd,{type:"text",placeholder:"Search configurations...",value:D,onChange:W=>L(W.target.value),"aria-label":"Search configurations"}),D&&n.jsx(od,{onClick:()=>L(""),children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),n.jsxs(rd,{children:[n.jsx("span",{children:"Saved Configurations"}),n.jsx(id,{children:E.length})]}),n.jsxs(sd,{children:[E.map(W=>{const V=W.id===p,te=I===W.id;return n.jsx(ad,{$isActive:V,"data-testid":`config-item-${W.id}`,children:te?n.jsxs(dd,{onSubmit:K=>{K.preventDefault(),H(W.id)},children:[n.jsx(ud,{type:"text",value:U,onChange:K=>w(K.target.value),autoFocus:!0,"aria-label":"Rename input"}),n.jsx(Jo,{type:"submit","aria-label":"Save name",children:n.jsx("span",{className:"material-symbols-outlined",children:"check"})}),n.jsx(Jo,{type:"button",onClick:()=>z(null),"aria-label":"Cancel rename",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}):n.jsxs(n.Fragment,{children:[n.jsxs(cd,{onClick:()=>M(W.id),$isActive:V,title:W.name,children:[n.jsx("span",{className:"material-symbols-outlined",children:"description"}),n.jsx("span",{className:"config-title-text",children:W.name})]}),n.jsxs(ld,{$isActive:V,children:[n.jsx(Yt,{onClick:()=>N(W.id,W.name),"aria-label":`Rename configuration ${W.name}`,children:n.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),n.jsx(Yt,{onClick:()=>ee(W.id),"aria-label":`Duplicate configuration ${W.name}`,children:n.jsx("span",{className:"material-symbols-outlined",children:"content_copy"})}),n.jsx(Yt,{onClick:()=>Z(W.id,W.name),"aria-label":`Delete configuration ${W.name}`,children:n.jsx("span",{className:"material-symbols-outlined",children:"delete"})})]})]})},W.id)}),E.length===0&&n.jsx(pd,{children:"No configurations found"})]})]}),n.jsx(hd,{children:n.jsxs(fd,{children:[n.jsxs(Yo,{onClick:()=>{window.open("https://docs.ergogen.xyz/","_blank","noopener,noreferrer")},"aria-label":"Open documentation","data-testid":"side-nav-docs-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"description"}),n.jsx("span",{children:"Docs"})]}),n.jsx(Yo,{onClick:()=>{window.open("https://discord.ergogen.xyz","_blank","noopener,noreferrer")},"aria-label":"Join the Discord community","data-testid":"side-nav-discord-button",children:n.jsx(Dl,{})}),n.jsx(qo,{label:"Web UI",version:y,url:"https://github.com/ceoloide/ergogen-gui","data-testid":"side-nav-gui-version-button"}),n.jsx(qo,{label:"Ergogen",version:T.displayText,url:T.url,isCustom:T.isCustom,"data-testid":"side-nav-ergogen-version-button",devBadgeTestId:"side-nav-ergogen-dev-badge"})]})})]})]})},Tl=u.div`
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
`,Gl=u.div`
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
`,Hl=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1rem;
  height: 3em;
  flex-shrink: 0;
  position: relative;
  z-index: 10;
`,Vl=u.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1;
  min-width: 0;
`,Kl=u(lr)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,ql=u.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,Jl=u.div`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
  cursor: pointer;
  display: flex;
  align-items: center;
`,Yl=u.button`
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
`,Xl=u.div`
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
`,Zl=u.div`
  display: flex;
  gap: 10px;
  margin-bottom: 1rem;
  flex-shrink: 0;
`,Ql=u.button`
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
`,ed=u.button`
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
`,td=u.div`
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
`,nd=u.input`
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
`,od=u.button`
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
`,rd=u.div`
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
`,id=u.span`
  background-color: ${i.colors.border};
  color: ${i.colors.white};
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 10px;
  font-weight: ${i.fontWeights.semiBold};
`,sd=u.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow-y: auto;
  flex: 1;
`,ad=u.div`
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
`,cd=u.button`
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
`,ld=u.div.attrs({className:"item-actions-hover"})`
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
`,dd=u.form`
  display: flex;
  align-items: center;
  gap: 4px;
  width: 100%;
  height: 100%;
`,ud=u.input`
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
`,pd=u.div`
  text-align: center;
  color: ${i.colors.textDark};
  font-size: ${i.fontSizes.bodySmall};
  margin-top: 2rem;
  font-style: italic;
`,hd=u.div`
  padding: 8px 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
`,fd=u.div`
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
`,gd=u.div`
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
`,Mr=3e4,md=e=>{try{const t=JSON.parse(e);if(t&&typeof t=="object")return t}catch{try{const t=ge.load(e);if(t&&typeof t=="object")return t}catch{return e}}return e},bd=(e,t,r,o,s)=>new Promise((a,c)=>{if(s()){c(new Error("Aborted"));return}const l=bn();if(!l){c(new Error("Failed to create Ergogen worker"));return}o.add(l);const g=()=>{clearTimeout(d),l.terminate(),o.delete(l)},d=setTimeout(()=>{g(),c(new Error("Compilation timed out"))},Mr);l.onmessage=m=>{const b=m.data;b.type==="error"?(g(),c(new Error(b.error))):b.type==="success"&&(g(),a(b.results))},l.onerror=m=>{g(),c(m)};const f={type:"generate",inputConfig:md(e),injectionInput:t,requestId:`export-compile-${Date.now()}`,options:{debug:r}};l.postMessage(f)}),wd=(e,t,r)=>new Promise(o=>{if(r()||!e.cases||Object.keys(e.cases).length===0){o(e);return}const s=pr();if(!s){o(e);return}t.add(s);const a=()=>{clearTimeout(c),s.terminate(),t.delete(s)},c=setTimeout(()=>{a(),o(e)},Mr);s.onmessage=l=>{const g=l.data;g.type==="success"?(a(),o(g.results)):g.type==="error"&&(a(),o(e))},s.onerror=()=>{a(),o(e)},s.postMessage({type:"batch_jscad_to_stl",results:e,configVersion:0})}),xd=async(e,t,r,o,s,a,c)=>{const l=new mn,g=new Set;if(s){for(let C=0;C<e.length;C++){if(c())return;const P=e[C];a(C,e.length,P.name);const A=Ao(g,P.name);l.file(`${A}.yaml`,P.config)}if(t&&t.length>0){if(c())return;dn(l,t)}return c()?void 0:(a(e.length,e.length,"Creating ZIP..."),await un(l,"ergogen-config-all"),{succeededCount:e.length,failedCount:0})}const d=Ir(t),f=e.map(C=>({configRecord:C,folderName:Ao(g,C.name)})),m=new Set,b=new Set;let y=0,v=0,p=0;const j=Math.min(4,navigator.hardwareConcurrency||2),$=async({configRecord:C,folderName:P})=>{if(c())return;b.add(C.name),a(y,e.length,Array.from(b).join(", "));const A=l.folder(P);if(!A){b.delete(C.name),y++,a(y,e.length,Array.from(b).join(", "));return}try{const D=await bd(C.config,d,r,m,c);let L=D;if(o&&D.cases&&Object.keys(D.cases).length>0&&(L=await wd(D,m,c)),c())return;A.file("config.yaml",C.config);const I=A.folder("outputs");I&&Wr(I,C.config,L,r,o),t&&t.length>0&&dn(A,t),v++}catch(D){p++,console.error(`Failed to compile config ${C.name}:`,D),A.file("config.yaml",C.config),A.file("error.txt",`Compilation failed: ${D instanceof Error?D.message:String(D)}`)}finally{b.delete(C.name),y++,a(y,e.length,Array.from(b).join(", "))}};try{const C=[...f],P=[],A=async()=>{if(c()||C.length===0)return;const D=C.shift();await $(D),await A()};for(let D=0;D<Math.min(j,C.length);D++)P.push(A());if(await Promise.all(P),c()){m.forEach(D=>D.terminate()),m.clear();return}return a(e.length,e.length,"Creating ZIP..."),await un(l,"ergogen-export-all"),{succeededCount:v,failedCount:p}}finally{m.forEach(C=>C.terminate()),m.clear()}},yd=({isOpen:e,configs:t,injections:r,debug:o,stlPreview:s,onClose:a,"data-testid":c})=>{const[l,g]=h.useState(new Set),[d,f]=h.useState(!0),[m,b]=h.useState(!1),[y,v]=h.useState(0),[p,j]=h.useState(""),$=h.useRef(!1);if(h.useEffect(()=>{e&&(g(new Set(t.map(I=>I.id))),b(!1),v(0),j(""),$.current=!1)},[e,t]),!e)return null;const C=I=>{g(I?new Set(t.map(z=>z.id)):new Set)},P=(I,z)=>{const U=new Set(l);z?U.add(I):U.delete(I),g(U)},A=async()=>{if(l.size===0)return;b(!0),v(0),j(""),$.current=!1;const I=t.filter(z=>l.has(z.id));F("bulk_download_started",{selected_configs_count:l.size,only_configs:d});try{const z=await xd(I,r,o,s,d,(U,w,E)=>{v(U),j(E)},()=>$.current);$.current||(z&&z.succeededCount===0&&z.failedCount>0?F("bulk_download_failed",{selected_configs_count:l.size,failed_configs_count:z.failedCount,only_configs:d,failure_reason:"all_configs_failed"}):z&&z.failedCount>0?F("bulk_download_partial",{selected_configs_count:l.size,failed_configs_count:z.failedCount,only_configs:d}):F("bulk_download_completed",{selected_configs_count:l.size,only_configs:d}))}catch(z){console.error("Error during bulk download:",z),F("bulk_download_failed",{selected_configs_count:l.size,only_configs:d,failure_reason:"export_threw",...z instanceof hr?{error_code:z.code}:{}})}finally{$.current||a()}},D=()=>{m&&!$.current&&F("bulk_download_cancelled",{selected_configs_count:l.size,completed_configs_count:y,only_configs:d}),$.current=!0,a()},L=l.size>0?y/l.size*100:0;return n.jsx(kd,{"data-testid":c,children:n.jsxs(_d,{"data-testid":c&&`${c}-box`,children:[n.jsx(vd,{children:"Download Configurations"}),m?n.jsxs(n.Fragment,{children:[n.jsxs(Ud,{children:[n.jsx(Wd,{children:n.jsx(Od,{style:{width:`${L}%`}})}),n.jsxs(Fd,{children:[n.jsx(Md,{children:p?p.includes(", ")?n.jsxs("div",{children:["Generating:",n.jsx(Bd,{children:p.split(", ").map(I=>n.jsx("li",{children:I},I))})]}):n.jsxs(Qo,{children:["Generating ",p]}):n.jsx(Qo,{children:"Preparing..."})}),n.jsxs(Td,{children:[y," / ",l.size]})]})]}),n.jsx(Zo,{children:n.jsx(Gd,{onClick:D,size:"medium",children:"Cancel"})})]}):n.jsxs(n.Fragment,{children:[n.jsx($d,{children:t.map(I=>{const z=l.has(I.id);return n.jsx(Cd,{children:n.jsxs(Br,{htmlFor:`bulk-check-${I.id}`,children:[n.jsx(Ed,{id:`bulk-check-${I.id}`,checked:z,onChange:U=>P(I.id,U.target.checked)}),n.jsx(Id,{$checked:z}),n.jsx(Sd,{children:I.name})]})},I.id)})}),n.jsxs(jd,{children:[n.jsx(Xo,{onClick:()=>C(!0),children:"Select All"}),n.jsx(Xo,{onClick:()=>C(!1),children:"Deselect All"})]}),n.jsxs(Pd,{children:[n.jsx(Ld,{children:"Only download configs"}),n.jsxs(zd,{$checked:d,htmlFor:"only-configs-switch",children:[n.jsx(Rd,{type:"checkbox",id:"only-configs-switch",checked:d,onChange:I=>f(I.target.checked)}),n.jsx(Ad,{$checked:d}),n.jsx(Dd,{$checked:d})]})]}),!d&&n.jsxs(Nd,{children:[n.jsx("span",{className:"material-symbols-outlined",children:"warning"}),n.jsx("span",{children:"Warning: Exporting generated outputs for multiple configurations may take a long time depending on the number of selected configurations, their complexity, and CPU speed."})]}),n.jsxs(Zo,{children:[n.jsx(Tr,{onClick:D,size:"medium",children:"Cancel"}),n.jsxs(he,{onClick:A,disabled:l.size===0,size:"medium",children:["Download (",l.size,")"]})]})]})]})})},kd=u.div`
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
`,_d=u.div`
  background-color: ${i.colors.backgroundLight};
  border: 1px solid ${i.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,vd=u.h2`
  margin: 0 0 1rem 0;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.text};
`,jd=u.div`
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
`,$d=u.div`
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
`,Cd=u.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,Sd=u.span`
  color: ${i.colors.text};
  font-size: 13px;
  user-select: none;
`,Br=u.label`
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  width: 100%;
  padding: 4px 0;
`,Ed=u.input.attrs({type:"checkbox"})`
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;
`,Id=u.div`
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

  ${Br}:hover & {
    border-color: ${i.colors.accent};
  }
`,Pd=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  margin-bottom: 1rem;
`,Ld=u.span`
  color: ${i.colors.text};
  font-size: ${i.fontSizes.base};
  user-select: none;
`,zd=u.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: pointer;
`,Rd=u.input`
  opacity: 0;
  width: 0;
  height: 0;
`,Ad=u.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?i.colors.accent:i.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,Dd=u.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?"18px":"2px"};
  width: 16px;
  height: 16px;
  background-color: ${i.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,Nd=u.div`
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
`,Ud=u.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 1.5rem;
`,Wd=u.div`
  background-color: ${i.colors.border};
  height: 8px;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 8px;
  width: 100%;
`,Od=u.div`
  background-color: ${i.colors.accent};
  height: 100%;
  transition: width 0.15s ease-out;
`,Fd=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
`,Md=u.div`
  color: ${i.colors.text};
  max-width: 80%;
`,Qo=u.span`
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Bd=u.ul`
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
`,Td=u.span`
  color: ${i.colors.textDark};
  font-weight: ${i.fontWeights.semiBold};
`,Tr=u(he)`
  background-color: ${i.colors.backgroundLighter};
  color: ${i.colors.textDark};

  &:hover {
    background-color: ${i.colors.buttonHover};
  }
`,Gd=u(Tr)`
  width: 100%;
`;function Hd(){return!!(window.location.hostname==="localhost"||window.location.hostname==="[::1]"||window.location.hostname.match(/^127(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}$/))}function Vd(e,t,r){e.addEventListener("statechange",()=>{var o,s;e.state==="installed"&&(navigator.serviceWorker.controller?(console.log("[SW] New content is available. Will be used when all existing tabs are closed or you reload."),(o=r==null?void 0:r.onUpdate)==null||o.call(r,t)):(console.log("[SW] Content is cached for offline use."),(s=r==null?void 0:r.onSuccess)==null||s.call(r,t)))})}async function Gr(e,t){var r;try{const o=await navigator.serviceWorker.register(e);let s=null;const a=c=>{c===null||c===s||(s=c,Vd(c,o,t))};o.addEventListener("updatefound",()=>a(o.installing)),o.waiting&&navigator.serviceWorker.controller?(r=t==null?void 0:t.onUpdate)==null||r.call(t,o):a(o.installing)}catch(o){console.error("[SW] Error during service worker registration:",o)}}async function Kd(e,t){try{const r=await fetch(e,{headers:{"Service-Worker":"script"}}),o=r.headers.get("content-type");r.status===404||o!==null&&o.indexOf("javascript")===-1?(await(await navigator.serviceWorker.ready).unregister(),window.location.reload()):await Gr(e,t)}catch{console.log("[SW] No internet connection found. App is running in offline mode.")}}function qd(e){!("serviceWorker"in navigator)||new URL("/",window.location.href).origin!==window.location.origin||window.addEventListener("load",()=>{const r="/service-worker.js";Hd()?(Kd(r,e),navigator.serviceWorker.ready.then(()=>{console.log("[SW] This web app is being served cache-first by a service worker. See https://cra.link/PWA for more details.")})):Gr(r,e)})}const Jd=({report:e,onAccept:t,onCancel:r,"data-testid":o})=>n.jsx(Yd,{"data-testid":o,children:n.jsxs(Xd,{"data-testid":o&&`${o}-box`,children:[n.jsx(Zd,{children:"Version Compatibility Warning"}),n.jsx(Qd,{children:"The shared link was created under a different environment. You may experience compatibility issues."}),n.jsxs(eu,{children:[e.guiWarning&&n.jsxs(Xt,{"data-testid":o&&`${o}-gui-warning`,children:[n.jsxs(Zt,{children:["GUI Version Mismatch",n.jsx(Qt,{"data-testid":"gui-mismatch-badge",children:"Mismatch"})]}),n.jsxs(en,{children:["The shared link was created with a newer version of the GUI (",n.jsxs("strong",{children:["v",e.guiWarning.shared]}),") than your current version (",n.jsxs("strong",{children:["v",e.guiWarning.current]}),"). Some interface options or features may not function as expected."]})]}),e.ergogenWarning&&n.jsxs(Xt,{"data-testid":o&&`${o}-ergogen-warning`,children:[n.jsxs(Zt,{children:["Ergogen Version Mismatch",n.jsx(Qt,{"data-testid":"ergogen-mismatch-badge",children:"Mismatch"})]}),n.jsxs(en,{children:["The shared link was created with a newer version of Ergogen (",n.jsx("strong",{children:e.ergogenWarning.shared}),") than your current version (",n.jsx("strong",{children:e.ergogenWarning.current}),"). Some features or syntax might not be supported."]})]}),e.customErgogenWarning&&n.jsxs(Xt,{"data-testid":o&&`${o}-custom-ergogen-warning`,children:[n.jsxs(Zt,{children:["Custom Ergogen Version Used",n.jsx(Qt,{"data-testid":"custom-version-badge",children:"Custom"})]}),n.jsxs(en,{children:["The shared link was created using a custom version of Ergogen:"," ",n.jsx("strong",{children:e.customErgogenWarning.shared}),".",n.jsx("br",{}),"You can investigate the repository used here:",n.jsx("br",{}),n.jsx(tu,{href:e.customErgogenWarning.url,target:"_blank",rel:"noopener noreferrer","data-testid":o&&`${o}-custom-repo-link`,children:e.customErgogenWarning.label})]})]})]}),n.jsxs(nu,{children:[n.jsx(ru,{onClick:r,size:"medium","data-testid":o&&`${o}-cancel`,"aria-label":"Cancel configuration loading",children:"Cancel"}),n.jsx(ou,{onClick:t,size:"medium","data-testid":o&&`${o}-accept`,"aria-label":"Accept and load configuration",children:"Accept and Load"})]})]})}),Yd=u.div`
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
`,Xd=u.div`
  background-color: ${i.colors.backgroundLight};
  border: 1px solid ${i.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 550px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,Zd=u.h2`
  margin: 0 0 0.5rem 0;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.error};
`,Qd=u.p`
  margin: 0 0 1.5rem 0;
  font-size: ${i.fontSizes.base};
  color: ${i.colors.textDarker};
  line-height: 1.4;
`,eu=u.div`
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
`,tu=u.a`
  display: inline-block;
  margin-top: 0.5rem;
  color: ${i.colors.accent};
  text-decoration: underline;
  word-break: break-all;

  &:hover {
    color: ${i.colors.accentSecondary};
  }
`,nu=u.div`
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
`,ou=u(he)`
  background-color: ${i.colors.accent};
  color: ${i.colors.white};

  &:hover {
    background-color: ${i.colors.accentDark};
  }
`,ru=u(he)`
  background-color: ${i.colors.backgroundLighter};
  color: ${i.colors.textDark};

  &:hover {
    background-color: ${i.colors.buttonHover};
  }
`;let er=null,tr=!1;const iu=()=>{tr||(er=Dr(),tr=!0);const e=er,t=[];let r=null;const o=e!=null&&e.success?e.config:null,[s,a]=h.useState(null);return h.useEffect(()=>{a(o)},[o]),e&&(e.success||(r=e.message,console.error("[App] Failed to load shared configuration from hash",{error:e.error,message:e.message,hashLength:window.location.hash.length})),window.history.replaceState(null,"",window.location.pathname+window.location.search)),n.jsx(xs,{initialInjectionInput:t,hashError:r,children:n.jsx(cu,{hasInitialSharedConfig:o!==null,pendingSharedConfig:s})})};function su(){const[e,t]=h.useState(null),r=new URLSearchParams(window.location.search).has("force_update");if(h.useEffect(()=>{qd({onUpdate:o=>{t(o)}})},[]),r)return()=>{console.log("[SW] Force-update triggered via ?force_update URL parameter."),window.location.reload()};if(e)return()=>{let o;if("serviceWorker"in navigator){let a=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{a||(a=!0,o&&clearTimeout(o),window.location.reload())})}const s=e.waiting;s?(s.postMessage({type:"SKIP_WAITING"}),o=setTimeout(()=>{window.location.reload()},1e3)):window.location.reload()}}function au(){const[e,t]=h.useState(null),[r,o]=h.useState(!1),[s,a]=h.useState(!1),c=new URLSearchParams(window.location.search).has("force_install");return h.useEffect(()=>{(()=>{const b=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(display-mode: standalone)").matches,y=window.navigator.standalone===!0;a(b||y)})();const f=b=>{b.preventDefault(),t(b),console.log("[PWA] beforeinstallprompt event fired and captured.")},m=()=>{console.log("[PWA] appinstalled event fired."),a(!0),o(!1)};return window.addEventListener("beforeinstallprompt",f),window.addEventListener("appinstalled",m),()=>{window.removeEventListener("beforeinstallprompt",f),window.removeEventListener("appinstalled",m)}},[]),{onInstall:()=>{F("pwa_install_click"),o(!0),e?(e.prompt(),e.userChoice.then(d=>{d.outcome==="accepted"?(console.log("[PWA] User accepted the install prompt"),F("pwa_install_accepted"),a(!0)):(console.log("[PWA] User dismissed the install prompt"),F("pwa_install_dismissed")),o(!1),t(null)})):(console.log("[PWA] Install prompt triggered (deferredPrompt is not available on this device/browser)"),alert('PWA installation is not supported by this browser or is restricted on this device. If you are on iOS/iPadOS, please open this site in Safari and select "Add to Home Screen" from the Share menu.'),o(!1))},isAvailable:!!e||c,isInstalled:s,isInstalling:r}}const cu=({hasInitialSharedConfig:e,pendingSharedConfig:t})=>{var L;const r=ve(),o=r==null?void 0:r.configInput,s=cr(),a=su(),c=au(),l=h.useRef(0);l.current=((L=r==null?void 0:r.configs)==null?void 0:L.length)||0,h.useEffect(()=>{F("page_view",{page_path:s.pathname,stored_configs_count:l.current})},[s.pathname]);const g=h.useRef(!1),[d,f]=h.useState(e),{currentConflict:m,processInjectionsWithConflictResolution:b,handleConflictResolution:y,handleConflictCancel:v}=St({setInjectionInput:I=>r==null?void 0:r.setInjectionInput(I),setConfigInput:I=>r==null?void 0:r.loadPreview(I),generateNow:async(I,z,U)=>{r&&await r.generateNow(I,z,U)},getCurrentInjections:()=>(r==null?void 0:r.injectionInput)||[],onComplete:async(I,z)=>{localStorage.setItem("ergogen:injection",JSON.stringify(z)),r==null||r.loadPreview(I)},setError:I=>r==null?void 0:r.setError(I)}),[p,j]=h.useState(null),$=(I,z)=>{const U=$t.version,w=xn("github:ceoloide/ergogen#v4.3.0");let E=!0,_,O,M;if(I){const N=We(U),H=We(I);N&&H&&!tn(N,H)&&(E=!1,_={current:U,shared:I})}if(z){if(hi(z)&&z!==w){E=!1;const ee=wn(z);M={shared:z,url:ee.url,label:ee.label}}const N=ho(w)||nt(),H=ho(z);if(H){const ee=We(N),Z=We(H);ee&&Z&&!tn(ee,Z)&&(E=!1,O={current:N,shared:H})}}return{isCompatible:E,guiWarning:_,ergogenWarning:O,customErgogenWarning:M}},C=h.useCallback((I,z)=>{r&&(z!==void 0&&z.length>0?b(z,I).catch(U=>{console.error("[App] Error processing injections:",U),r.setError(`Failed to process injections: ${U instanceof Error?U.message:"Unknown error"}`)}):(r.loadPreview(I),r.generateNow(I,r.injectionInput,{pointsonly:!1})))},[r,b]),P=()=>{var I;p&&(F("shared_config_accepted",{has_injections:!!(p.injections&&p.injections.length>0),injections_count:((I=p.injections)==null?void 0:I.length)||0}),C(p.config,p.injections),j(null))},A=()=>{var I;p&&F("shared_config_declined",{has_injections:!!(p.injections&&p.injections.length>0),injections_count:((I=p.injections)==null?void 0:I.length)||0}),j(null)};h.useEffect(()=>{if(!r||!t||g.current)return;g.current=!0,f(!1);const I=$(t.guiVersion,t.ergogenVersion);I.isCompatible?C(t.config,t.injections):j({config:t.config,injections:t.injections,report:I})},[r,t,C]),h.useEffect(()=>{if(!r)return;const I=()=>{const z=Dr();if(z)if(z.success){const U=z.config,w=$(U.guiVersion,U.ergogenVersion);w.isCompatible?C(U.config,U.injections):j({config:U.config,injections:U.injections,report:w}),window.history.replaceState(null,"",window.location.pathname+window.location.search)}else console.error("[App] Failed to load shared configuration from hash (hashchange)",{error:z.error,message:z.message,hashLength:window.location.hash.length}),r.setError(z.message),window.history.replaceState(null,"",window.location.pathname+window.location.search)};return window.addEventListener("hashchange",I),()=>{window.removeEventListener("hashchange",I)}},[r,C]);const D=d||p!==null||m!==null;return n.jsxs(n.Fragment,{children:[p&&n.jsx(Jd,{report:p.report,onAccept:P,onCancel:A,"data-testid":"share-compatibility-dialog"}),m&&n.jsx(vt,{injectionName:m.name,injectionType:m.type,onResolve:y,onCancel:v,"data-testid":"conflict-dialog"}),(r==null?void 0:r.isBulkDownloadOpen)&&n.jsx(yd,{isOpen:r.isBulkDownloadOpen,configs:r.configs,injections:r.injectionInput,debug:r.debug,stlPreview:r.stlPreview,onClose:()=>r.setIsBulkDownloadOpen(!1),"data-testid":"bulk-download-dialog"}),n.jsx(jl,{onUpdate:a}),n.jsx(zl,{visible:(r==null?void 0:r.isGenerating)??!1,"data-testid":"loading-bar"}),n.jsx(Al,{}),n.jsx(Bl,{isOpen:(r==null?void 0:r.showSideNav)??!1,onClose:()=>r==null?void 0:r.setShowSideNav(!1),"data-testid":"side-navigation"}),n.jsx(lu,{children:n.jsxs(ri,{children:[n.jsx(Dt,{path:"/",element:o?n.jsx(fc,{pwaState:c}):D?null:n.jsx(po,{to:{pathname:"/new",search:s.search},replace:!0})}),n.jsx(Dt,{path:"/new",element:n.jsx(ol,{})}),n.jsx(Dt,{path:"*",element:n.jsx(po,{to:"/",replace:!0})})]})}),(r==null?void 0:r.currentConflict)&&n.jsx(vt,{injectionName:r.currentConflict.name,injectionType:r.currentConflict.type,onResolve:r.handleConflictResolution,onCancel:r.handleConflictCancel,"data-testid":"conflict-resolution-dialog"})]})},lu=u.div`
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  overflow: auto;
`;let nr=!1;const du=e=>{nr||(e.editor.defineTheme("ergogen-theme",{base:"vs-dark",inherit:!0,rules:[],colors:{"editor.background":i.colors.backgroundLight}}),nr=!0)};wr();const uu=u.div`
  display: flex;
  flex-direction: column;
  color: #ffffff;
  height: 100%;
  width: 100%;
  font-family: 'Roboto', sans-serif;
`,pu=ii`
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
`;dr.config({paths:{vs:"/monaco/vs"}});dr.init().then(e=>{du(e);const t=document.getElementById("root");si.createRoot(t).render(n.jsx(ar.StrictMode,{children:n.jsx(ai,{basename:("/".startsWith("."),"/"),children:n.jsxs(uu,{children:[n.jsx(pu,{}),n.jsx(iu,{})]})})}))});export{xt as a,i as t};
