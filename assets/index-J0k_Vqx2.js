const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/PcbPreview-BcTmwr0-.js","assets/vendor-CCPy0fnL.js","assets/StlPreview-C-Yd3dof.js","assets/three-BvQpXqwP.js","assets/js-yaml-DW8Bub87.js","assets/jszip-CKn-oq_Y.js"])))=>i.map(i=>d[i]);
var ni=Object.defineProperty;var oi=(e,t,o)=>t in e?ni(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var Ve=(e,t,o)=>oi(e,typeof t!="symbol"?t+"":t,o);import{f as Xe,r as h,h as po,i as rr,j as n,k as ir,y as u,O as jt,p as sr,l as ri,m as ii,n as ar,o as cr,q as si,t as ai,v as mn,w as lr,L as dr,x as ci,z as Nt,N as ho,A as li,B as ur,e as di,C as ui}from"./vendor-CCPy0fnL.js";import{j as ge}from"./js-yaml-DW8Bub87.js";import{J as wn}from"./jszip-CKn-oq_Y.js";import{_ as pr}from"./three-BvQpXqwP.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function o(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(i){if(i.ep)return;i.ep=!0;const a=o(i);fetch(i.href,a)}})();const bn=()=>{if(typeof window>"u"||!("Worker"in window))return null;try{return new Worker(new URL("/assets/ergogen.worker-B4nr-jz0.js",import.meta.url),{type:"module"})}catch(e){return console.error("Failed to create worker:",e),null}},hr=()=>{if(typeof window>"u"||!("Worker"in window))return null;try{return new Worker(new URL("/assets/jscad.worker-C8nLBdOi.js",import.meta.url),{type:"module"})}catch(e){return console.error("Failed to create JSCAD worker:",e),null}},pi="0.19.18",$t={version:pi},Qe={GENERATION_WORKER_FAILED:{kind:"app",message:"The generation worker failed to load or threw an uncaught error.",fix:"Reload the page. If the error comes back, report it with this console output."},STL_WORKER_FAILED:{kind:"app",message:"The STL conversion worker failed to load or threw an uncaught error.",fix:"Reload the page. If the error comes back, turn off STL Preview in the settings and report the error with this console output."},STL_PREVIEW_FAILED:{kind:"app",message:"The 3D preview of a case failed to render.",fix:"Check that the browser has WebGL turned on. If the error comes back, turn off STL Preview in the settings and report the error with this console output."},CONFIG_INVALID:{kind:"config",message:"Ergogen could not generate the configuration.",fix:"Correct the configuration as the error under the editor says, then generate again."},INJECTION_INVALID:{kind:"config",message:"A custom footprint, template, or outline could not be loaded.",fix:"Correct or delete the custom footprint, template, or outline that the error names, then generate again."},UNCLASSIFIED:{kind:"app",message:"The app caught an error that has no diagnostic code.",fix:"Report the error with this console output, so that a maintainer can give it a code."}};class fr extends Error{constructor(o,r){super(Qe[o].message,r);Ve(this,"code");this.name="DiagnosticError",this.code=o}}const hi="https://github.com/ceoloide/ergogen-gui/blob/main/docs/diagnostics.md",fi=".agents/skills/ergogen-gui-diagnostics/SKILL.md",gi=e=>e.toLowerCase(),mi=(e,t,o)=>{const r=Qe[e],i=gi(e);return[`${e}: ${r.message}`,...o===r.message?[]:[`Error: ${o}`],`Location: ${t}`,`Fix: ${r.fix}`,`Docs: ${hi}#${i}`,`Agents: ${fi}#${i}`].join(`
`)},xn=e=>{const t=`v${Xe.version}`,o=Xe.version,r=Xe.repository,i=r.startsWith("github:")?r.replace("github:","https://github.com/"):r.replace(/^git\+/,"").replace(/\.git$/,"");if(!e)return{label:t,url:i,displayText:o,isCustom:!1,isHash:!1,isTag:!1};if(e.includes("@")){const y=e.split("@"),j=y[1]||e;return{label:e,url:e.startsWith("ergogen@")?`${i}/releases/tag/v${j}`:`https://www.npmjs.com/package/${y[0]}`,displayText:j,isCustom:!0,isHash:!1,isTag:!0}}const a=e.startsWith("github:")?e.slice(7):e,[c,l]=a.split("#"),f=c==="ergogen/ergogen",d=`https://github.com/${c}`;if(f){if(!l)return{label:"latest",url:d,displayText:o,isCustom:!1,isHash:!1,isTag:!1};if(/^v\d+\.\d+\.\d+$/.test(l))return{label:l,url:`${d}/releases/tag/${l}`,displayText:l.slice(1),isCustom:!1,isHash:!1,isTag:!0};const y=l.length===40&&/^[0-9a-fA-F]{40}$/.test(l),j=y?t:l,p=y?`${d}/commit/${l}`:`${d}/tree/${l}`;return{label:l,url:p,displayText:j,isCustom:!0,isHash:y,isTag:!y}}if(!l)return{label:a,url:d,displayText:o,isCustom:!0,isHash:!1,isTag:!1};const g=l.length===40&&/^[0-9a-fA-F]{40}$/.test(l),m=g?t:l,x=g?`${d}/commit/${l}`:`${d}/tree/${l}`;return{label:a,url:x,displayText:m,isCustom:!0,isHash:g,isTag:!g}},yn=e=>{if(e.includes("@")){const i=e.split("@"),a=i[1]||e,c=i[0];return`github:${c==="ergogen"?"ergogen/ergogen":c}#v${a}`}const t=e.startsWith("github:")?e.slice(7):e,[o,r]=t.split("#");return r?`github:${o}#${r}`:`github:${o}#v${Xe.version}`},Oe=e=>{const o=e.replace(/^v/,"").match(/^(\d+)\.(\d+)\.(\d+)/);return o?[Number(o[1]),Number(o[2]),Number(o[3])]:null},nn=(e,t)=>{for(let o=0;o<3;o++){if(e[o]>t[o])return!0;if(e[o]<t[o])return!1}return!0},fo=e=>{const t=e.match(/(?:^|#|@|v)(\d+\.\d+\.\d+)/);return t?t[1]:null},wi=e=>{const t=e.startsWith("github:")?e.slice(7):e,[o]=t.split("#");return!e.startsWith("github:")&&!e.includes("/")?!1:o!=="ergogen/ergogen"},gr=()=>{if(typeof window>"u")return!1;const e=window.navigator;return typeof window.matchMedia=="function"&&window.matchMedia("(display-mode: standalone)").matches||e.standalone===!0},mr=e=>{if(typeof window>"u")return!0;if(window.__FORCE_ANALYTICS__===!0||e.startsWith("G-TEST"))return!1;const t=window.location.hostname;return!!(t==="localhost"||t==="127.0.0.1"||t==="[::1]"||t.endsWith(".localhost"))},bi=()=>{if(typeof document>"u"||!document.cookie)return;const e=document.cookie.split(";");for(const t of e){const o=t.indexOf("="),r=(o>-1?t.substring(0,o):t).trim();if(r.startsWith("_ga")){document.cookie=`${r}=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`;const a=window.location.hostname.split(".");for(;a.length>0;){const c=a.join(".");document.cookie=`${r}=; Path=/; Domain=.${c}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,document.cookie=`${r}=; Path=/; Domain=${c}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,a.shift()}}}},xi=()=>{if(!(typeof indexedDB>"u"))try{indexedDB.deleteDatabase("workbox-background-sync")}catch{}},wr=()=>typeof window>"u"||!window.location?void 0:`${window.location.origin&&window.location.origin!=="null"?window.location.origin:`${window.location.protocol||"https:"}//${window.location.hostname||"localhost"}`}${window.location.pathname||"/"}`,mt=()=>{if(typeof document>"u"||!document.referrer)return{};let e;try{e=new URL(document.referrer)}catch{return{}}return{page_referrer:e.origin===window.location.origin?`${e.origin}${e.pathname}`:document.referrer}},br="ergogen:consent:sendUsageMetrics",yi="ergogen:config:sendUsageMetrics",ki="ergogen:settings";let bt;const go=e=>{const t=localStorage.getItem(e);if(t!==null)try{const o=JSON.parse(t);return typeof o=="boolean"?o:void 0}catch{return}},_i=()=>{const e=localStorage.getItem(ki);if(e!==null)try{const t=JSON.parse(e);return t&&typeof t=="object"&&typeof t.sendUsageMetrics=="boolean"?t.sendUsageMetrics:void 0}catch{return}},Ct=()=>{if(typeof window>"u")return!1;if(bt!==void 0)return bt;try{const e=go(br);if(e!==void 0)return e;if(go(yi)===!1||_i()===!1)return!1}catch{return!1}return!gr()},vi=e=>{try{localStorage.setItem(br,JSON.stringify(e)),bt=void 0}catch{bt=e}};let qe=!1;const xr=()=>{var i;if(typeof window>"u")return;const e=Ct(),t="G-46F2L343EK",o=mr(t),r=document.getElementById("gtag-script");if(r||(qe=!1),e&&t&&!o){delete window["ga-disable-"+t];const a=window,c={send_page_view:!1,allow_google_signals:!1,allow_ad_personalization_signals:!1},l=()=>{var f;return(f=a.gtag)==null?void 0:f.call(a,"set",{page_location:wr(),...mt()})};if(r)qe&&(l(),(i=a.gtag)==null||i.call(a,"config",t,{...c,...mt()}),qe=!1);else{const f=document.createElement("script");f.async=!0,f.src=`https://www.googletagmanager.com/gtag/js?id=${t}`,f.id="gtag-script",document.head.appendChild(f);const d=a.dataLayer||[];a.dataLayer=d,a.gtag=function(){d.push(arguments)},a.gtag("js",new Date),l(),a.gtag("config",t,{...c,...mt()}),qe=!1}Pi()}else window["ga-disable-"+t]=!0,r&&(qe=!0),bi(),xi(),Li()},ji=new Set(["yaml","yml","json","zip","ekb"]),$i=e=>{const t=e.lastIndexOf("."),o=t>=0?e.slice(t+1).toLowerCase():"";return ji.has(o)?o:"other"},Ci=new Set(["footprint","outline","template"]),yr=e=>Ci.has(e)?e:"other",Si=100,Ei=/^at\s|^[^\s@]*@\S+:\d+:\d+$/,Ii=e=>{if(!e.stack)return;const t=String(e),r=(e.stack.startsWith(t)?e.stack.slice(t.length):e.stack).split(`
`).map(i=>i.trim()).filter(i=>Ei.test(i));return r.length>0?r.join(" ").slice(0,Si):void 0},M=(e,t)=>{if(Ct()&&!mr("G-46F2L343EK")&&window.gtag){const r={page_location:wr(),...mt()};window.gtag("set",r),window.gtag("event",e,{...r,gui_version:$t.version,ergogen_version:yn("github:ergogen/ergogen#v4.3.0"),is_pwa:gr(),...t})}},xt=(e,t,o,r="UNCLASSIFIED")=>{const i=e instanceof Error?e.message:e,a=e instanceof fr?e.code:r;console.error(mi(a,o,i)),M("exception",{description:`[${o}] ${a}`,fatal:t,error_stack:e instanceof Error?Ii(e):void 0,error_code:a,error_kind:Qe[a].kind,error_location:o})};let yt=!1;const kr=e=>{xt(e.error||e.message,!1,"unhandled_error")},_r=e=>{xt(e.reason||"Unhandled Promise Rejection",!1,"unhandled_rejection")},Pi=()=>{typeof window>"u"||yt||(window.addEventListener("error",kr),window.addEventListener("unhandledrejection",_r),yt=!0)},Li=()=>{typeof window>"u"||yt&&(window.removeEventListener("error",kr),window.removeEventListener("unhandledrejection",_r),yt=!1)};function zi(e){function t(d,g){return d>>>g|d<<32-g}const o=[],r=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],a=unescape(encodeURIComponent(e));for(let d=0;d<a.length;d++){const g=a.charCodeAt(d);o[d>>2]|=g<<24-d%4*8}const c=a.length;o[c>>2]|=128<<24-c%4*8;const l=(c+8>>6)+1;o[l*16-1]=c*8;for(let d=0;d<l;d++){const g=[];for(let L=0;L<16;L++)g[L]=o[d*16+L]||0;for(let L=16;L<64;L++){const D=t(g[L-15],7)^t(g[L-15],18)^g[L-15]>>>3,N=t(g[L-2],17)^t(g[L-2],19)^g[L-2]>>>10;g[L]=g[L-16]+D+g[L-7]+N|0}let m=r[0],x=r[1],y=r[2],j=r[3],p=r[4],_=r[5],$=r[6],k=r[7];for(let L=0;L<64;L++){const D=t(p,6)^t(p,11)^t(p,25),N=p&_^~p&$,P=k+D+N+i[L]+g[L]|0,I=t(m,2)^t(m,13)^t(m,22),z=m&x^m&y^x&y,W=I+z|0;k=$,$=_,_=p,p=j+P|0,j=y,y=x,x=m,m=P+W|0}r[0]=r[0]+m|0,r[1]=r[1]+x|0,r[2]=r[2]+y|0,r[3]=r[3]+j|0,r[4]=r[4]+p|0,r[5]=r[5]+_|0,r[6]=r[6]+$|0,r[7]=r[7]+k|0}let f="";for(let d=0;d<8;d++){const g=r[d];f+=(g>>>24&255).toString(16).padStart(2,"0"),f+=(g>>>16&255).toString(16).padStart(2,"0"),f+=(g>>>8&255).toString(16).padStart(2,"0"),f+=(g&255).toString(16).padStart(2,"0")}return f}function on(e,t){if(!e||typeof e!="object")return!1;const o=e;for(const r of t)if(o[r]===!0)return!0;for(const r of Object.keys(o))if(on(o[r],t))return!0;return!1}const Wt=e=>Math.round((e+Number.EPSILON)*100)/100,mo=e=>{if(!e||typeof e!="object")return;const t=e.meta;if(!t||typeof t!="object")return;const o=t.zone;if(o){if(typeof o=="object"&&o!==null)return o.name;if(typeof o=="string")return o}};function Ri(e,t,o,r){const i=ge.load(e)||{},a=ge.load(t)||{},c=i.outlines||{},l=Object.keys(c),f=l.filter(T=>!T.startsWith("_")).length,d=l.length,g=Object.keys(i.pcbs||{}).length,m=Object.keys(i.cases||{}).length,x=on(i.pcbs,["reversible","reverse"]),y=on(i.points,["mirror"]),j=i.meta||{},p=j.name??"no_name",_=j.author??"no_author",$=i.points||{},k=Object.keys($.zones||{}).length,L=$.zones||{},N=Object.keys(L).filter(T=>{const B=L[T];return B&&typeof B=="object"&&("columns"in B||"rows"in B)}),P=N.length,I=P>0;let z="",W="",w="",E=0;const v=Object.keys(a);if(I){const T=[...N].sort(),B=[],U=[],G=[];for(const te of T){const K=L[te],ie=Object.keys((K==null?void 0:K.columns)||{}),C=Object.keys((K==null?void 0:K.rows)||{}),V=(K==null?void 0:K.mirror)===!0||typeof(K==null?void 0:K.mirror)=="object"&&(K==null?void 0:K.mirror)!==null,X=$.mirror===!0||typeof $.mirror=="object"&&$.mirror!==null,ne=V||X;let oe=v.filter(je=>{const me=a[je];if(mo(me)!==te)return!1;if(me&&typeof me=="object"){const we=me.meta;if(we&&typeof we=="object"&&we.mirrored===!0)return!1}return!je.startsWith("mirror_")}).length;ne&&(oe*=2),B.push(ie.length),U.push(C.length),G.push(oe),E+=oe}z=B.join(","),W=U.join(","),w=G.join(",")}const O=v.map(T=>{const B=a[T],U=mo(B),te=(U?N.includes(U):!1)?"K":"A",K=Wt((B==null?void 0:B.x)??0),ie=Wt((B==null?void 0:B.y)??0),C=Wt((B==null?void 0:B.r)??0);return{name:T,type:te,x:K,y:ie,r:C}});O.sort((T,B)=>T.x!==B.x?T.x-B.x:T.y!==B.y?T.y-B.y:T.r!==B.r?T.r-B.r:T.name.localeCompare(B.name));const F=O.map(T=>`${T.type}${T.x.toString()};${T.y.toString()};${T.r.toString()}`).join("|"),A=`${p}|${_}|${F}`,ee=zi(A).substring(0,12),Z=!y&&x?E*2:E;return{total_generation_time_ms:o,count_outlines:f,count_raw_outlines:d,count_pcbs:g,count_cases:m,is_reversible:x,is_mirrored:y,count_zones:k,matrix_zones:P,has_matrix:I,matrix_col_counts:z,matrix_row_counts:W,matrix_key_counts:w,matrix_keys:E,keyboard_keys:Z,config_id:ee,previous_config_id:r}}const Fe=e=>Array.isArray(e)&&e.length===3&&typeof e[0]=="string"&&typeof e[1]=="string"&&typeof e[2]=="string",vr=(e,t,o)=>!o||o.length===0?{hasConflict:!1}:o.some(i=>Fe(i)&&i[0]===e&&i[1]===t)?{hasConflict:!0,conflictingName:t}:{hasConflict:!1},Di=(e,t)=>{if(!t||t.length===0)return[];const o=[];for(const r of e){if(!Fe(r))continue;const[i,a]=r,c=vr(i,a,t);c.hasConflict&&o.push({injection:r,conflict:c})}return o},jr=(e,t,o)=>{if(!o||o.length===0)return t;const r=new Set(o.filter(c=>Fe(c)&&c[0]===e).map(c=>c[1]));let i=1,a=`${t}_${i}`;for(;r.has(a);)i++,a=`${t}_${i}`;return a},Ut=(e,t,o)=>{const r=t?[...t]:[];for(const i of e){if(!Fe(i)){console.warn("[mergeInjectionArraysWithResolution] Skipping invalid injection format:",i);continue}const[a,c,l]=i;if(!vr(a,c,r).hasConflict)r.push([a,c,l]);else{if(o==="skip")continue;if(o==="overwrite"){const d=r.findIndex(g=>Fe(g)&&g[0]===a&&g[1]===c);d!==-1&&(r[d]=[a,c,l])}else if(o==="keep-both"){const d=jr(a,c,r);r.push([a,d,l])}}}return r},St=e=>{const[t,o]=h.useState([]),r=t.length>0?t[0]:null,[i,a]=h.useState(null),[c,l]=h.useState(null),[f,d]=h.useState(null),g=h.useCallback(async(j,p,_=null,$)=>{var I,z,W;const k=$||e.getCurrentInjections();if(j.length===0){e.setInjectionInput(k),e.setConfigInput(p),await e.generateNow(p,k,{pointsonly:!1}),await((I=e.onComplete)==null?void 0:I.call(e,p,k));return}const L=j.filter(w=>Fe(w)?!0:(console.warn("[useInjectionConflictResolution] Skipping invalid injection format:",w),!1));if(L.length===0){e.setInjectionInput(k),e.setConfigInput(p),await e.generateNow(p,k,{pointsonly:!1}),await((z=e.onComplete)==null?void 0:z.call(e,p,k));return}const D=Di(L,k);if(D.length>0&&!_){const w=D.map(E=>({injection:E.injection,conflict:E.conflict}));M("conflict_encountered",{conflict_count:D.length}),o(w),a(L),l(p),d(k);return}const P=Ut(L,k,_||"skip");e.setInjectionInput(P),e.setConfigInput(p),await e.generateNow(p,P,{pointsonly:!1}),await((W=e.onComplete)==null?void 0:W.call(e,p,P))},[e]),m=h.useCallback(async(j,p)=>{var _,$;if(!(!i||!c||t.length===0))if(p){M("conflict_resolved",{strategy:j,apply_to_all:!0,remaining_count:t.length});const k=Ut(i,f||e.getCurrentInjections(),j);e.setInjectionInput(k),e.setConfigInput(c),await e.generateNow(c,k,{pointsonly:!1}),await((_=e.onComplete)==null?void 0:_.call(e,c,k)),o([]),a(null),l(null),d(null)}else{M("conflict_resolved",{strategy:j,apply_to_all:!1,remaining_count:t.length});const k=t[0],[L,D]=k.injection,N=k.injection,P=t.slice(1);o(P);let I=[...f||e.getCurrentInjections()],z=[...i||[]];if(j==="overwrite")I=I.filter(W=>!(W[0]===L&&W[1]===D));else if(j==="skip")z=z.filter(W=>!(W[0]===L&&W[1]===D&&W[2]===N[2]));else if(j==="keep-both"){const W=jr(L,D,I),w=[L,W,N[2]];I=[...I,w],z=z.filter(E=>!(E[0]===L&&E[1]===D&&E[2]===N[2]))}if(d(I),a(z),P.length===0){const W=Ut(z,I,"skip");e.setInjectionInput(W),e.setConfigInput(c),await e.generateNow(c,W,{pointsonly:!1}),await(($=e.onComplete)==null?void 0:$.call(e,c,W)),a(null),l(null),d(null)}}},[i,c,f,t,e]),x=h.useCallback(()=>{var j;M("conflict_cancelled",{remaining_count:t.length}),o([]),a(null),l(null),d(null),(j=e.setError)==null||j.call(e,"Loading cancelled by user")},[e,t.length]);return{currentConflict:h.useMemo(()=>r?{name:r.injection[1],type:r.injection[0]}:null,[r]),processInjectionsWithConflictResolution:g,handleConflictResolution:m,handleConflictCancel:x}},Ai={templates:"4.3.0",outlines:"4.3.0"},nt=()=>Xe.version,wo=e=>{const t=e.split("-")[0].replace(/^v/,"").split(".");for(;t.length<3;)t.push("0");return t.length>3||!t.every(o=>/^\d+$/.test(o))?null:[Number(t[0]),Number(t[1]),Number(t[2])]},Ni=(e,t)=>{const o=wo(e),r=wo(t);if(!o||!r)return!1;const[i,a,c]=o,[l,f,d]=r;return i===l&&(a>f||a===f&&c>=d)},Wi=(e,t)=>{const o=Oe(t),r=Oe(Ai[e]);return o!==null&&r!==null?nn(o,r):!1},Ui=()=>({templates:"",outlines:""}),ue=e=>{if(typeof window<"u"&&window.location)try{const r=new URLSearchParams(window.location.search).get(`ff_${e}`);if(r==="true")return!0;if(r==="false")return!1}catch(o){console.warn("[FeatureFlags] Failed to check URL query parameters:",o)}const t=Ui()[e];return t==="true"?!0:t==="false"?!1:Wi(e,nt())},Oi=50*1024*1024,Fi=10*1024*1024,Ot=(e,t)=>{const o=`${t}/`;let r=e;return r.startsWith(o)&&(r=r.substring(o.length)),r=r.replace(/\.js$/,""),r},Mi=e=>{let t=e.file("config.yaml")||e.file("config.yml");if(!t){const o=e.file(/^config\.(yaml|yml)$/i);o&&o.length>0&&(t=o[0])}if(!t)throw new Error("The archive is missing a config.yaml file in the root directory.");return t},rn=(e,t)=>{if(t&&e>Oi)throw new Error(`File exceeds the maximum size limit of 50MB for archives (current size: ${(e/(1024*1024)).toFixed(1)}MB).`);if(!t&&e>Fi)throw new Error(`File exceeds the maximum size limit of 10MB for text files (current size: ${(e/(1024*1024)).toFixed(1)}MB).`)},$r=(e,t,o)=>{const r=[];return e.forEach(i=>r.push(["footprint",i.name,i.content])),t.forEach(i=>r.push(["outline",i.name,i.content])),o.forEach(i=>r.push(["template",i.name,i.content])),r},Bi=async e=>{let t;try{t=await wn.loadAsync(e)}catch{throw new Error("The file appears to be corrupted. Please verify the file and try again.")}const r=await Mi(t).async("string"),i=[],a=[];return t.forEach((c,l)=>{if(!(l.dir||!c.endsWith(".js"))){if(c.startsWith("footprints/")){const f=l.async("string").then(d=>{const g=Ot(c,"footprints");i.push({type:"footprint",name:g,content:d})});a.push(f)}else if(c.startsWith("outlines/")&&ue("outlines")){const f=l.async("string").then(d=>{const g=Ot(c,"outlines");i.push({type:"outline",name:g,content:d})});a.push(f)}else if(c.startsWith("templates/")&&ue("templates")){const f=l.async("string").then(d=>{const g=Ot(c,"templates");i.push({type:"template",name:g,content:d})});a.push(f)}}}),await Promise.all(a),{config:r,injections:i}},Ti=40,Gi=3;class ae extends Error{constructor(t){super(t),this.name="RateLimitError"}}const Hi=/^[A-Z][a-z]{2}, \d{2} [A-Z][a-z]{2} \d{4} \d{2}:\d{2}:\d{2} GMT$/,Ki=e=>{const t=(e==null?void 0:e.trim())??"";let o;if(/^\d+$/.test(t))o=Number(t);else if(Hi.test(t))o=Math.ceil((Date.parse(t)-Date.now())/1e3);else return null;return o>0?o:null},Vi=e=>{const[t,o]=e<60?[e,"second"]:e<3600?[Math.ceil(e/60),"minute"]:[Math.ceil(e/3600),"hour"];return`${t} ${o}${t===1?"":"s"}`},et=(e,t)=>{const o=Ki(t.headers.get("Retry-After")),r=o===null?"":` ${Vi(o)}`;return`Too many requests to ${e}. Please wait${r} and try again.`};class tt extends Error{constructor(t){super(t),this.name="NotFoundError"}}const Cr=/^https?:\/\//i,qi=/^[a-zA-Z0-9-]+\/[a-zA-Z0-9_.-]+$/,Et=e=>{const t=e.trim();return qi.test(t)?new URL(`https://github.com/${t}`):new URL(Cr.test(t)?t:`https://${t}`)};class Ji{constructor(){Ve(this,"providersByHostname",new Map);Ve(this,"otherHostsProvider",null)}register(t,o=[]){o.length===0&&(this.otherHostsProvider=t);for(const r of o)this.providersByHostname.set(r,t)}resolveHostname(t){return this.providersByHostname.get(t)??null}resolve(t){let o;try{o=Et(t).hostname}catch{return null}return this.resolveHostname(o)??(Cr.test(t.trim())?this.otherHostsProvider:null)}}const Me=new Ji,Yi=e=>{const t=[],o=e.split(`
`);let r={};for(const i of o){const a=i.trim();if(a.startsWith("[submodule"))r.path&&r.url&&t.push({path:r.path,url:r.url}),r={};else{const c=a.indexOf("=");if(c!==-1){const l=a.substring(0,c).trim(),f=a.substring(c+1).trim();l==="path"?r.path=f:l==="url"&&(r.url=f)}}}return r.path&&r.url&&t.push({path:r.path,url:r.url}),t},bo=e=>/^[A-Za-z0-9_.-]+$/.test(e)&&e!=="."&&e!=="..",Sr=e=>{if(e.length!==2)return null;const[t,o]=e,r=o.replace(/\.git$/,"");return!bo(t)||!bo(r)?null:{owner:t,repo:r}},Xi=e=>e.startsWith("ssh://")||!e.includes("://")&&/^[^/]*:/.test(e),Zi=/^ssh:\/\/[\w.-]+@([^/:]+)(?::\d+)?\/(.*)$/,Qi=/^[\w.-]+@([^/:]+):(.*)$/,es=(e,t)=>{const r=(t.startsWith("ssh://")?Zi:Qi).exec(t);if(!r)return null;const[,i,a]=r,c=Sr(a.replace(/\/$/,"").split("/"));if(!c)return null;const l=i.toLowerCase(),f=Me.resolveHostname(l);return f instanceof ot?{provider:f,host:void 0,...c}:e.host&&new URL(e.host).hostname===l?{...e,...c}:null},ts=(e,t)=>{if(Xi(t))return es(e,t);if(!t.startsWith("./")&&!t.startsWith("../")){const a=Me.resolve(t);if(!(a instanceof ot))return null;try{const{owner:c,repo:l,host:f}=a.parseUrl(t);return{provider:a,owner:c,repo:l,host:f}}catch{return null}}const o=[e.owner,e.repo];let r=t.endsWith("/")?t.slice(0,-1):t;for(;r.startsWith("./")||r.startsWith("../");)if(r.startsWith("./"))r=r.slice(2);else{if(o.pop()===void 0)return null;r=r.slice(3)}o.push(...r.split("/"));const i=Sr(o);return i&&{...e,...i}};class ot{async fetchConfig(t){const o=this.parseUrl(t),{owner:r,repo:i,branch:a,filePath:c,isRepoRoot:l}=o,f=o.host;console.log(`[GitHub] Starting fetch of ${r}/${i}`);const d=[],g=[],m=[],x=new Map,y=async(p,_,$,k,L)=>{try{const D=await this.fetchFileContent(r,i,".gitmodules",_,f),N=Yi(D);for(const P of N)if(P.path.includes($)||P.path.includes(k)&&ue("outlines")||P.path.includes(L)&&ue("templates")){const I=P.path.includes(k),z=P.path.includes(L),W=I?k:z?L:$,w=I?g:z?m:d,E=P.path.substring(P.path.indexOf(W)+W.length+1),v=ts({provider:this,owner:r,repo:i,host:f},P.url);if(!v){console.warn(`Skipped submodule ${P.path}: the app cannot read its URL`);continue}const O=T=>v.provider.fetchFootprintsFromDirectory(v.owner,v.repo,"",T,[".js"],v.host),F=x.get(P.path);let A=[],H="the listing of its folder gives no pinned commit";if(F)try{A=await O(F),H=`no file loaded at its pinned commit ${F}`}catch(T){if(T instanceof ae)throw T;H=T instanceof tt?`its repository has no commit ${F}`:`the read at its pinned commit ${F} failed with ${T}`}let ee="";if(A.length)ee=`at its pinned commit ${F}`;else for(const T of["main","master"])try{A=await O(T),ee=`from its branch ${T}, because ${H}`;break}catch(B){if(B instanceof ae)throw B;if(!(B instanceof tt)||T==="master"){console.warn(`Failed to fetch submodule footprints of ${P.path}`);break}}ee&&console.log(`[GitHub] Read submodule ${P.path} ${ee}`);const Z=A.map(T=>({name:E?`${E}/${T.name}`:T.name,content:T.content}));w.push(...Z)}}catch(D){if(D instanceof ae)throw D}};if(!l){if(!c)throw new Error("Invalid URL. File path not specified.");const p=await this.fetchFileContent(r,i,c,a,f);rn(p.length,!1);const _=c.split("/").pop()||"";if(!(_==="config.yaml"||_==="config.yml"))return{config:p,footprints:[],outlines:[],templates:[],configPath:_};const k=c.substring(0,c.lastIndexOf("/")),L=k?`${k}/footprints`:"footprints",D=k?`${k}/outlines`:"outlines",N=k?`${k}/templates`:"templates";try{const P=await this.fetchFootprintsFromDirectory(r,i,L,a,[".js"],f,x);d.push(...P)}catch(P){if(P instanceof ae)throw P}if(ue("outlines"))try{const P=await this.fetchFootprintsFromDirectory(r,i,D,a,[".js",".svg"],f,x);g.push(...P)}catch(P){if(P instanceof ae)throw P}if(ue("templates"))try{const P=await this.fetchFootprintsFromDirectory(r,i,N,a,[".js"],f,x);m.push(...P)}catch(P){if(P instanceof ae)throw P}return await y(k,a,L,D,N),{config:p,footprints:d,outlines:g,templates:m,configPath:_}}const j=async p=>{let _="",$="",k=!0;try{_=await this.fetchFileContent(r,i,"config.yaml",p,f),$=""}catch(P){if(P instanceof ae)throw P;try{_=await this.fetchFileContent(r,i,"config.yml",p,f),$=""}catch(I){if(I instanceof ae)throw I;try{_=await this.fetchFileContent(r,i,"ergogen/config.yaml",p,f),$="ergogen"}catch(z){if(z instanceof ae)throw z;try{_=await this.fetchFileContent(r,i,"ergogen/config.yml",p,f),$="ergogen"}catch(W){if(W instanceof ae)throw W;const{configYamls:w,anyYamls:E}=await this.bfsForYamlFiles(r,i,p,f);if(w.length>0){const v=w[0];_=await this.fetchFileContent(r,i,v,p,f),$=v.includes("/")?v.substring(0,v.lastIndexOf("/")):""}else if(E.length>0){const v=E[0];_=await this.fetchFileContent(r,i,v,p,f),$=v.includes("/")?v.substring(0,v.lastIndexOf("/")):"",k=!1}else throw new Error("No YAML configuration files found in repository")}}}}if(rn(_.length,!1),!k)return{config:_,footprints:[],outlines:[],templates:[],configPath:$};const L=$?`${$}/footprints`:"footprints",D=$?`${$}/outlines`:"outlines",N=$?`${$}/templates`:"templates";try{const P=await this.fetchFootprintsFromDirectory(r,i,L,p,[".js"],f,x);d.push(...P)}catch(P){if(P instanceof ae)throw P}if(ue("outlines"))try{const P=await this.fetchFootprintsFromDirectory(r,i,D,p,[".js",".svg"],f,x);g.push(...P)}catch(P){if(P instanceof ae)throw P}if(ue("templates"))try{const P=await this.fetchFootprintsFromDirectory(r,i,N,p,[".js"],f,x);m.push(...P)}catch(P){if(P instanceof ae)throw P}return await y($,p,L,D,N),{config:_,footprints:d,outlines:g,templates:m,configPath:$}};if(a!=="main")return await j(a);try{return await j("main")}catch(p){if(p instanceof ae)throw p;return await j("master")}}async fetchFootprintsFromDirectory(t,o,r,i,a,c,l){const f=[],d=async g=>{try{const m=await this.listDirectory(t,o,g,i,c);for(const x of m){const y=x.path.startsWith(g)?x.path:g?`${g}/${x.path}`:x.path;if(x.type==="file"){if(a.some(p=>x.name.endsWith(p)))try{const p=await this.fetchFileContent(t,o,y,i,c),_=r?y.slice(r.length+1).replace(/\.[^/.]+$/,""):y.replace(/\.[^/.]+$/,"");console.log(`[GitHub] Loaded footprint: ${_}`),f.push({name:_,content:p})}catch(p){if(p instanceof ae)throw p;const _=p;console.warn(`Failed to fetch file content: ${y}`,_.stack||_)}}else x.type==="dir"?await d(y):x.type==="submodule"&&(l==null||l.set(y,x.commit))}}catch(m){if(m instanceof ae||g===r)throw m}};return await d(r),f}async bfsForYamlFiles(t,o,r,i){const a=[],c=[],l=[{path:"",depth:0}],f=new Set;let d=0;for(;l.length>0&&d<Ti;){const{path:g,depth:m}=l.shift();if(!f.has(g)){f.add(g);try{d++;const x=await this.listDirectory(t,o,g,r,i);for(const y of x)if(y.type==="file"){const j=y.name.toLowerCase();(j.endsWith(".yaml")||j.endsWith(".yml"))&&!j.startsWith(".")&&j.replace(/\.(yaml|yml)$/,"")!=="metadata"&&j.replace(/\.(yaml|yml)$/,"")!=="virtual_env"&&(y.name==="config.yaml"||y.name==="config.yml"?a.push(y.path):c.push(y.path))}else y.type==="dir"&&m<Gi&&(y.name.startsWith(".")||l.push({path:y.path,depth:m+1}));if(a.length>0||c.length>0&&(l.length===0||l[0].depth>m))break}catch(x){if(x instanceof ae)throw x;continue}}}return{configYamls:a,anyYamls:c}}}const ns=(e,t)=>{var l,f,d,g;if(!e)return{isLimitExceeded:!1,error:null};if(t.includes("raw.githubusercontent.com"))return e.status===429?(console.warn("[GitHub] Raw content rate limit exceeded (429). Please wait 30 minutes and try again."),{isLimitExceeded:!0,error:"You've reached your hourly request allowance for loading content from GitHub. Please wait 30 minutes and try again."}):{isLimitExceeded:!1,error:null};const r=((l=e.headers)==null?void 0:l.get("X-RateLimit-Limit"))||"unknown",i=((f=e.headers)==null?void 0:f.get("X-RateLimit-Remaining"))||"unknown",a=((d=e.headers)==null?void 0:d.get("X-RateLimit-Used"))||"unknown",c=((g=e.headers)==null?void 0:g.get("X-RateLimit-Reset"))||"unknown";if(console.log(`[GitHub Rate Limit] Limit: ${r}, Remaining: ${i}, Used: ${a}, Reset: ${c}`),e.status===429)return{isLimitExceeded:!0,error:et("api.github.com",e)};if(e.status===403&&i==="0")return console.warn("[GitHub] Rate limit exceeded. Please wait and try again in about an hour."),{isLimitExceeded:!0,error:"Cannot load from GitHub right now. You've used your hourly request allowance. Please wait about an hour and try again."};if(i!=="unknown"&&r!=="unknown"){const m=parseInt(r),x=parseInt(i),y=(m-x)/m*100;if(y>=80&&x>0)return console.warn(`[GitHub] Approaching rate limit: ${y.toFixed(1)}% used`),{isLimitExceeded:!1,error:"Loading from GitHub may become unavailable soon. You've used most of your hourly request allowance. This will reset within an hour."}}return{isLimitExceeded:!1,error:null}};class os extends ot{constructor(){super(...arguments);Ve(this,"rateLimitWarning",null)}parseUrl(o){let r="main",i;const a=Et(o).pathname.split("/").filter(Boolean);if(a.length<2)throw new Error("Invalid GitHub URL. Must contain owner and repository.");const c=a[0];let l=a[1];const f=a.length===2||a.length===4&&a[2]==="tree";return f?a.length===4&&(r=a[3]):a[2]==="blob"||a[2]==="tree"?(r=a[3],i=a.slice(4).join("/")):i=a.slice(2).join("/"),l.endsWith(".git")&&(l=l.slice(0,-4)),{owner:c,repo:l,branch:r,filePath:i,isRepoRoot:f}}async fetchFileContent(o,r,i,a){const c=`https://raw.githubusercontent.com/${o}/${r}/${a}/${i}`,l=await fetch(c);if(this.checkRateLimits(l,c),!l.ok)throw new Error(`Failed to fetch file content from GitHub: ${l.status}`);return await l.text()}async listDirectory(o,r,i,a){const c=`https://api.github.com/repos/${o}/${r}/contents/${i}?ref=${a}`,l=await fetch(c);if(this.checkRateLimits(l,c),!l.ok){const g=`Failed to list directory from GitHub: ${l.status}`;throw l.status===404?new tt(g):new Error(g)}const f=await l.json();let d=[];if(Array.isArray(f))d=f;else if(f&&typeof f=="object"&&"tree"in f&&Array.isArray(f.tree))d=f.tree;else throw new Error("Target path is not a directory");return d.map(g=>{const m=g.name||g.path.split("/").pop()||"";return g.type==="file"&&g.download_url===null?{name:m,path:g.path,type:"submodule",commit:g.sha}:{name:m,path:g.path,type:g.type==="tree"?"dir":g.type==="blob"?"file":g.type}})}checkRateLimits(o,r){const i=ns(o,r);if(i.error&&!this.rateLimitWarning&&(this.rateLimitWarning=i.error),i.isLimitExceeded)throw new ae(i.error||"Rate limit exceeded")}async fetchConfig(o){this.rateLimitWarning=null;const r=await super.fetchConfig(o);return this.rateLimitWarning&&(r.rateLimitWarning=this.rateLimitWarning),r}}Me.register(new os,["github.com","www.github.com"]);const Er=async e=>{const t=Me.resolve(e);if(!t)throw new Error("Unsupported repository provider URL");return t.fetchConfig(e)};function Ir(e){return e.get("github")||e.get("codeberg")||e.get("forgejo")||e.get("gitea")||null}const rs="Forgejo/Gitea requires a URL including the host (e.g., host/owner/repo)";function Pr(e,t){const o=t.trim();if(o.includes("://")||o.includes("github.com")||o.includes("codeberg.org"))return{url:o};switch(e){case"github":return{url:`https://github.com/${o}`};case"codeberg":return{url:`https://codeberg.org/${o}`};case"forgejo":{const r=o.split("/");return r.length>=2&&r[0].includes(".")?{url:`https://${o}`}:{error:rs}}}}class is extends ot{parseUrl(t){let o="main",r;const i=Et(t).pathname.split("/").filter(Boolean);if(i.length<2)throw new Error("Invalid Codeberg URL. Must contain owner and repository name.");const a=i[0];let c=i[1];const l=i.length===2||i.length===5&&i[2]==="src"&&(i[3]==="branch"||i[3]==="commit");return l?i.length===5&&(o=i[4]):i.length>=5&&i[2]==="src"&&(i[3]==="branch"||i[3]==="commit")?(o=i[4],r=i.slice(5).join("/")):r=i.slice(2).join("/"),c.endsWith(".git")&&(c=c.slice(0,-4)),{owner:a,repo:c,branch:o,filePath:r,isRepoRoot:l}}async fetchFileContent(t,o,r,i){const a=`https://codeberg.org/api/v1/repos/${t}/${o}/raw/${r}?ref=${i}`,c=await fetch(a);if(c.status===429)throw new ae(et("codeberg.org",c));if(!c.ok)throw new Error(`Failed to fetch file content from Codeberg API: ${c.status}`);return await c.text()}async listDirectory(t,o,r,i){const a=r?`/${r}`:"",c=`https://codeberg.org/api/v1/repos/${t}/${o}/contents${a}?ref=${i}`,l=await fetch(c);if(l.status===429)throw new ae(et("codeberg.org",l));if(!l.ok){const d=`Failed to list directory from Codeberg API: ${l.status}`;throw l.status===404?new tt(d):new Error(d)}const f=await l.json();if(!Array.isArray(f))throw new Error("Target path is not a directory");return f.map(d=>{const g=d.path||d.name;return d.type==="submodule"?{name:d.name,path:g,type:"submodule",commit:d.sha}:{name:d.name,path:g,type:d.type}})}}Me.register(new is,["codeberg.org","www.codeberg.org"]);class ss extends ot{parseUrl(t){let o="",r="",i="main",a,c=!0;const l=Et(t),f=l.origin,d=l.pathname.split("/").filter(Boolean);if(d.length<2)throw new Error("Invalid Forgejo/Gitea URL. Must contain owner and repository name.");return o=d[0],r=d[1],c=d.length===2||d.length===5&&d[2]==="src"&&(d[3]==="branch"||d[3]==="commit"),c?d.length===5&&(i=d[4]):d.length>=5&&d[2]==="src"&&(d[3]==="branch"||d[3]==="commit")?(i=d[4],a=d.slice(5).join("/")):a=d.slice(2).join("/"),r.endsWith(".git")&&(r=r.slice(0,-4)),{owner:o,repo:r,branch:i,filePath:a,isRepoRoot:c,host:f}}async fetchFileContent(t,o,r,i,a){const c=`${a}/api/v1/repos/${t}/${o}/raw/${r}?ref=${i}`,l=await fetch(c);if(l.status===429)throw new ae(et(new URL(a).host,l));if(!l.ok)throw new Error(`Failed to fetch file content from Gitea/Forgejo API: ${l.status}`);return await l.text()}async listDirectory(t,o,r,i,a){const c=r?`/${r}`:"",l=`${a}/api/v1/repos/${t}/${o}/contents${c}?ref=${i}`,f=await fetch(l);if(f.status===429)throw new ae(et(new URL(a).host,f));if(!f.ok){const g=`Failed to list directory from Gitea/Forgejo API: ${f.status}`;throw f.status===404?new tt(g):new Error(g)}const d=await f.json();if(!Array.isArray(d))throw new Error("Target path is not a directory");return d.map(g=>{const m=g.path||g.name;return g.type==="submodule"?{name:g.name,path:m,type:"submodule",commit:g.sha}:{name:g.name,path:m,type:g.type}})}}const as=new ss;Me.register(as);const cs=({processInjectionsWithConflictResolution:e,setError:t,showAddressError:o})=>{const[r,i]=h.useState(!1),a=h.useRef(!1);return h.useEffect(()=>{const c=async()=>{const l=new URLSearchParams(window.location.search),f=l.get("github"),d=l.get("codeberg");let g=Ir(l);if(g){if(d&&!d.includes("codeberg.org"))g=`https://codeberg.org/${d}`;else if(f&&!f.includes("github.com"))g=`https://github.com/${f}`;else if(!f&&!d){const m=Pr("forgejo",g);if("error"in m){o(m.error);return}g=m.url}i(!0),console.log("[useConfigLoader] Loading from URL parameter:",g);try{const m=await Er(g);console.log("[useConfigLoader] Fetch result:",{configLength:m.config.length,footprintsCount:m.footprints.length,outlinesCount:m.outlines.length,configPath:m.configPath,rateLimitWarning:m.rateLimitWarning}),m.rateLimitWarning&&t(m.rateLimitWarning);const x=$r(m.footprints,m.outlines,m.templates);await e(x,m.config)}catch(m){console.error("[useConfigLoader] Failed to load from remote repository:",m),o(`Failed to load from remote repository: ${m instanceof Error?m.message:String(m)}`)}finally{i(!1)}}};a.current||(a.current=!0,c())},[e,t,o]),{isLoading:r}},xo="background-preview-",ls=()=>({version:0,active:null,settledVersion:null,settledRequestKey:null}),ds=e=>!e||!e.startsWith(xo)?null:e.slice(xo.length),us=(e,t,o,r)=>JSON.stringify([e,t,o,r]),ps=(e,t,o)=>{var i;return o?(((i=e.active)==null?void 0:i.requestKey)??e.settledRequestKey)===t:!1},hs=(e,t)=>{e.version+=1;const r={requestId:`${t.isManual?"ergogen-manual":"ergogen-generate"}-${e.version}-${t.now??Date.now()}`,version:e.version,targetConfigId:t.targetConfigId,requestKey:t.requestKey,isManual:t.isManual};return e.active=r,e.settledVersion=null,e.settledRequestKey=null,r},fs=(e,t)=>{const o=ds(t.requestId);if(o!==null)return{kind:"background-preview",configId:o};if(!e.active||t.requestId!==e.active.requestId)return{kind:"stale"};const r=e.active;return e.active=null,t.type==="error"?(e.settledVersion=null,e.settledRequestKey=null,{kind:"active-error",isManual:r.isManual}):t.type==="success"?(e.settledVersion=r.version,e.settledRequestKey=r.requestKey,{kind:"active-success",version:r.version,targetConfigId:r.targetConfigId,isManual:r.isManual}):(e.settledVersion=null,e.settledRequestKey=null,{kind:"active-unknown",isManual:r.isManual})},gs=(e,t)=>e.active===null&&e.settledVersion!==null&&t===e.settledVersion,Ft=e=>{e.active=null,e.settledVersion=null,e.settledRequestKey=null},yo=e=>{e.version+=1,e.active=null,e.settledVersion=null,e.settledRequestKey=null},sn="ergogen:config",kt="ergogen:multi-config",an="LOCAL_STORAGE_CONFIG",ko=5e3,Lr=e=>!e||!Array.isArray(e)?e:e.filter(t=>{if(!Array.isArray(t)||t.length!==3)return!0;const[o]=t;return!(o==="outline"&&!ue("outlines")||o==="template"&&!ue("templates"))}),ms=e=>{if(!e||!Array.isArray(e))return null;const t=e.some(a=>Array.isArray(a)&&a[0]==="outline"),o=e.some(a=>Array.isArray(a)&&a[0]==="template"),r=t&&!ue("outlines"),i=o&&!ue("templates");if(r||i){const a=[];return r&&a.push("outlines"),i&&a.push("templates"),`Custom ${a.join(" and ")} were skipped because the respective feature flags are disabled in settings.`}return null},ws=e=>{if(!e||typeof e!="object")return null;const t=e;if(!t.pcbs||typeof t.pcbs!="object")return null;const o=t.pcbs;for(const r of Object.values(o))if(r&&typeof r=="object"&&(!r.template||r.template==="kicad5")){const i=r.footprints;if(i&&typeof i=="object"){for(const a of Object.values(i))if(a&&typeof a=="object"&&typeof a.what=="string"&&a.what.startsWith("ceoloide"))return'KiCad 5 is deprecated. Please add "template: kicad8" to your PCB definitions to avoid errors when opening PCB files with KiCad 8 or newer.'}}return null},bs=(e,t)=>{if(e&&typeof e=="object"){const o=e;return o.points&&t?{...o,pcbs:void 0,cases:void 0}:o}return e},cn=e=>{var t;return((t=e==null?void 0:e.getRealtimeConfigInput)==null?void 0:t.call(e))??(e==null?void 0:e.configInput)??""},_o="Legacy Config",xs="Legacy Config (older)",Mt=()=>({version:2,activeConfigId:null,configs:[]}),ys=(e,t)=>{if(!e)return{container:Mt()};try{const o=JSON.parse(e);if(o&&typeof o.version=="number"){const r=(o.configs||[]).map(i=>({...i,createdAt:i.createdAt||t,updatedAt:i.updatedAt||t}));return{container:{...o,configs:r}}}}catch(o){return{container:Mt(),readError:o}}return{container:Mt()}},vo=e=>{if(e===null)return"";let t;try{t=JSON.parse(e)}catch{return e}return typeof t=="string"?t:e},Bt=e=>e.trim()==="",ks=(e,t,o)=>{const{container:r,readError:i}=ys(e.multiConfig,t),a=vo(e.legacyConfig),c=vo(e.singleConfig),l=Bt(c)?a:c;if(Bt(l))return{container:r,stored:e,readError:i};const f=r.configs.some(p=>p.name===_o),d=p=>f&&r.configs.some(_=>_.config===p),g=new Set(r.configs.map(p=>p.name)),m=(p,_)=>{let $=p;for(let k=2;g.has($);k++)$=`${p} ${k}`;return g.add($),{id:o(),name:$,config:_,createdAt:t,updatedAt:t}},x=[{name:xs,text:a===l?"":a},{name:_o,text:l}].filter(({text:p})=>!Bt(p)&&!d(p)).map(({name:p,text:_})=>m(p,_)),y={...e,legacyConfig:null,singleConfig:null};if(x.length===0)return{container:r,stored:y,readError:i};const j={version:2,activeConfigId:f?r.activeConfigId:x[x.length-1].id,configs:[...r.configs,...x]};return{container:j,stored:{...y,multiConfig:JSON.stringify(j)},readError:i}},Je=(e,t)=>{if(typeof window>"u")return t;try{const o=localStorage.getItem(e);return o!==null?JSON.parse(o):t}catch{return t}},jo=()=>({debug:Je("ergogen:config:debug",!1),autoGen:Je("ergogen:config:autoGen",!0),autoGen3D:Je("ergogen:config:autoGen3D",!0),kicanvasPreview:Je("ergogen:config:kicanvasPreview",!0),stlPreview:Je("ergogen:config:stlPreview",!0),sendUsageMetrics:Ct()}),zr=h.createContext(null),We=()=>typeof window<"u"&&window.crypto&&window.crypto.randomUUID?window.crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,e=>{const t=Math.random()*16|0;return(e==="x"?t:t&3|8).toString(16)}),at=(e,t)=>{let o=0;for(const r of e){const i=r.name.match(t);if(i){const a=parseInt(i[1],10);!isNaN(a)&&a>o&&(o=a)}}return o+1},_t="ergogen:deleted-config",_s=e=>{try{const t=localStorage.getItem(_t),o={version:1,configs:[]};if(t){const i=JSON.parse(t);i&&Array.isArray(i.configs)&&(o.configs=i.configs,i.version!==void 0&&(o.version=i.version))}const r={...e,deletedAt:new Date().toISOString()};o.configs.push(r),localStorage.setItem(_t,JSON.stringify(o))}catch(t){console.error("Failed to save deleted config to storage:",t)}},$o=()=>{try{const e=localStorage.getItem(_t);if(!e)return;const t=JSON.parse(e);if(!t||!Array.isArray(t.configs))return;let o=t.configs;const r=Date.now(),i=90*24*60*60*1e3;o=o.filter(c=>{const l=new Date(c.deletedAt).getTime();return r-l<=i}),o.length>100&&(o.sort((c,l)=>{const f=new Date(c.updatedAt).getTime(),d=new Date(l.updatedAt).getTime();return f-d}),o=o.slice(o.length-100));const a={version:t.version||1,configs:o};localStorage.setItem(_t,JSON.stringify(a))}catch(e){console.error("Failed to prune deleted configs:",e)}},Co=e=>{if(!e)return;let t="";if(typeof e=="string")t=e;else if(Array.isArray(e))t=e.join("");else return;return t=t.replace(/width="[^"]+"/,'width="284px"').replace(/height="[^"]+"/,'height="134px"'),t=t.replace(/<svg/,'<svg style="background-color: rgb(51,51,51);"'),t=t.replaceAll(/stroke="#000"/g,'stroke="#AAA"'),t=t.replaceAll(/stroke:#000/g,"stroke:#AAA"),t},fe=(e,t,o=2)=>{if(typeof window>"u")return;const r={version:o,activeConfigId:t,configs:e};localStorage.setItem(kt,JSON.stringify(r))},vs=()=>{if(typeof window>"u")return{version:2,activeConfigId:null,configs:[]};const e={multiConfig:localStorage.getItem(kt),legacyConfig:localStorage.getItem(an),singleConfig:localStorage.getItem(sn)},t=ks(e,new Date().toISOString(),We);t.readError&&console.error("Failed to parse multi-config storage:",t.readError);const o=[[kt,"multiConfig"],[an,"legacyConfig"],[sn,"singleConfig"]];for(const[r,i]of o){const a=t.stored[i];a!==e[i]&&(a===null?localStorage.removeItem(r):localStorage.setItem(r,a))}return t.container},js=({initialInjectionInput:e,hashError:t,children:o})=>{const[r]=h.useState(()=>{if(typeof window>"u")return!1;const b=localStorage.getItem(an),S=localStorage.getItem(sn);return!!(b||S)}),[i]=h.useState(()=>{if(typeof window>"u")return 2;const b=localStorage.getItem(kt);if(b)try{const S=JSON.parse(b);if(S&&typeof S.version=="number")return S.version}catch(S){console.warn("Failed to parse loaded version:",S)}return 1}),[a]=h.useState(()=>vs()),[c,l]=h.useState(()=>a.configs),[f,d]=h.useState(()=>a.activeConfigId),[g,m]=h.useState(!1),[x,y]=h.useState(null),[j,p]=h.useState(()=>{if(a.activeConfigId){const b=a.configs.find(S=>S.id===a.activeConfigId);return b?b.config:""}return""}),_=h.useRef(c),$=h.useRef(f),k=h.useRef(g),L=h.useRef(x),D=h.useRef(j);h.useEffect(()=>{_.current=c},[c]),h.useEffect(()=>{$.current=f},[f]),h.useEffect(()=>{k.current=g},[g]),h.useEffect(()=>{L.current=x},[x]),h.useEffect(()=>{D.current=j},[j]);const N=h.useRef(j);h.useEffect(()=>{N.current=j},[j]);const P=h.useCallback(b=>{N.current=b},[]),I=h.useCallback(()=>N.current,[]),z=h.useRef(void 0),W=h.useRef(null),w=h.useRef(null),E=h.useCallback(()=>{w.current&&(clearTimeout(w.current.timeoutId),w.current=null)},[]),v=h.useCallback(()=>{const b=w.current;b&&(E(),M(b.name,b.payload))},[E]),O=h.useCallback(()=>{if(v(),W.current){const{timeoutId:b,payload:S,configId:R}=W.current;clearTimeout(b),M("keyboard_generated",S),z.current=R,W.current=null}},[v]),F=h.useCallback(()=>{z.current=void 0,v(),W.current&&(clearTimeout(W.current.timeoutId),W.current=null)},[v]),[A,H]=po("ergogen:injection",e),[ee,Z]=h.useState(null),[T,B]=h.useState(null),[U,G]=h.useState(null),[te,K]=h.useState(null),[ie,C]=h.useState(null),[V,X]=h.useState(0),ne=h.useRef(ls()),q=h.useCallback(()=>{yo(ne.current),C(null),le(!1),ye(!1)},[]),[oe,je]=po("ergogen:settings",jo()),me=(oe==null?void 0:oe.debug)??!1,ke=(oe==null?void 0:oe.autoGen)??!0,we=(oe==null?void 0:oe.autoGen3D)??!0,Be=(oe==null?void 0:oe.kicanvasPreview)??!0,Ie=(oe==null?void 0:oe.stlPreview)??!0,kn=h.useRef(Ie);kn.current=Ie;const[Ce,Jr]=h.useState(Ct),Lt=h.useRef(oe);Lt.current=oe;const _n=h.useRef(ke);_n.current=ke;const zt=h.useRef(Ce);zt.current=Ce;const xe=h.useCallback(b=>{const S=Lt.current||jo(),R=b(S);Lt.current=R,je(R)},[je]),vn=h.useCallback(b=>{xe(S=>{const R=typeof b=="function"?b(S.debug):b;return{...S,debug:R}})},[xe]),jn=h.useCallback(b=>{xe(S=>{const R=typeof b=="function"?b(S.autoGen):b;return{...S,autoGen:R}})},[xe]),$n=h.useCallback(b=>{xe(S=>{const R=typeof b=="function"?b(S.autoGen3D):b;return{...S,autoGen3D:R}})},[xe]),Cn=h.useCallback(b=>{xe(S=>{const R=typeof b=="function"?b(S.kicanvasPreview):b;return{...S,kicanvasPreview:R}})},[xe]),Sn=h.useCallback(b=>{xe(S=>{const R=typeof b=="function"?b(S.stlPreview):b;return{...S,stlPreview:R}})},[xe]),Te=h.useCallback((b,S,R)=>{if(E(),R||!_n.current){M(b,S);return}const J=setTimeout(()=>{w.current=null,M(b,S)},ko);w.current={name:b,payload:S,timeoutId:J}},[E]),En=h.useCallback(b=>{const S=typeof b=="function"?b(zt.current):b;zt.current=S,vi(S),Jr(S),xe(R=>({...R,sendUsageMetrics:S}))},[xe]);h.useEffect(()=>{xr()},[Ce]);const[Se,In]=h.useState(!1),[Pn,Yr]=h.useState(!1),[Ln,zn]=h.useState(!1),[Rn,Dn]=h.useState(!0),[An,Nn]=h.useState(!0),[Wn,le]=h.useState(!1),[Un,Ge]=h.useState(!1),be=h.useRef(null),Pe=h.useRef(null),[On,ye]=h.useState(!1),Fn=h.useRef(!0),Rt=h.useRef(null);h.useEffect(()=>{$o()},[]),h.useEffect(()=>{t&&Z(t)},[t]);const Dt=h.useRef(null),Xr=h.useCallback(b=>{Dt.current=b,Z(b)},[]),Mn=h.useCallback(()=>{Dt.current=null,Z(null)},[]),Bn=h.useCallback(()=>B(null),[]),Tn=h.useCallback(()=>G(null),[]),Gn=h.useCallback(()=>K(null),[]),Hn=h.useCallback(b=>{var J,re,Y,se,pe,_e;const S=b.data,R=fs(ne.current,S);if(R.kind==="background-preview"){const Q=R.configId;if(S.type==="success"&&S.results){const ce=S.results,ze=((re=(J=ce.outlines)==null?void 0:J.preview)==null?void 0:re.svg)||((Y=ce.demo)==null?void 0:Y.svg),He=Co(ze);He&&l(st=>{const Ke=st.map(de=>de.id===Q?{...de,previewSvg:He}:de);return fe(Ke,$.current,2),Ke})}else S.type==="error"&&console.warn(`Background generation failed for config ${Q}:`,S.error);return}if(R.kind!=="stale"){if(R.kind==="active-error"){const Q=S.type==="error"&&S.error||"Unknown worker error",ce=S.type==="error"?S.code:"UNCLASSIFIED";console.error("--- Ergogen worker error:",Q),Z(Q),le(!1),ye(!1),Te("generation_failed",{error_code:ce,error_kind:Qe[ce].kind,stored_configs_count:_.current.length,trigger:R.isManual?"manual":"auto"},R.isManual);return}if(R.kind==="active-success")if(S.type==="success"&&S.warnings&&S.warnings.length>0&&B(Q=>(Q?Q+`
`:"")+S.warnings.join(`
`)),S.type==="success"&&S.results){const Q=S.results,ce=Rt.current?performance.now()-Rt.current:0;Te("generation_completed",{duration_ms:Math.round(ce),points_count:Q.points?Object.keys(Q.points).length:0,pcbs_count:Q.pcbs?Object.keys(Q.pcbs).length:0,cases_count:Q.cases?Object.keys(Q.cases).length:0,has_outlines:!!Q.outlines,stored_configs_count:_.current.length,trigger:R.isManual?"manual":"auto"},R.isManual);try{const de=ge.dump(Q.canonical||{}),Ee=ge.dump(Q.points||{}),$e=Ri(de,Ee,Math.round(ce),z.current);if($e.config_id!==z.current){W.current&&clearTimeout(W.current.timeoutId);const ti=setTimeout(()=>{M("keyboard_generated",$e),z.current=$e.config_id,W.current=null},ko);W.current={timeoutId:ti,payload:$e,configId:$e.config_id}}}catch(de){console.error("Failed to generate keyboard configuration analytics:",de)}const ze=((pe=(se=Q.outlines)==null?void 0:se.preview)==null?void 0:pe.svg)||((_e=Q.demo)==null?void 0:_e.svg),He=Co(ze),st=R.targetConfigId;He&&st&&l(de=>{const Ee=de.map($e=>$e.id===st?{...$e,previewSvg:He}:$e);return fe(Ee,$.current,2),Ee});let Ke=!1;if(kn.current&&Q.cases&&Object.keys(Q.cases).length>0){for(const de of Object.keys(Q.cases)){const Ee=Q.cases[de];Ee!=null&&Ee.jscad&&(Q.cases[de].stl=void 0)}if(Pe.current){Ke=!0,ye(!0);const de={type:"batch_jscad_to_stl",results:Q,configVersion:R.version};Pe.current.postMessage(de)}}C(Q),X(de=>de+1),Ke||le(!1)}else le(!1);else le(!1),ye(!1)}},[Te]),Kn=h.useRef(Hn);Kn.current=Hn;const Vn=h.useCallback(b=>{const S=b.data;gs(ne.current,S.configVersion)&&(S.type==="error"?(console.error("--- JSCAD worker error:",S.error),ye(!1),le(!1)):S.type==="success"&&S.results&&(C(S.results),X(R=>R+1),ye(!1),le(!1)))},[]),qn=h.useRef(Vn);qn.current=Vn;const Re=h.useCallback(()=>{be.current&&(be.current.terminate(),be.current=null,Ge(!1));const b=bn();return b?(b.onmessage=S=>Kn.current(S),b.onerror=S=>{b.terminate(),be.current===b&&(be.current=null,Ge(!1));const R=S.message||"Ergogen worker error";Ft(ne.current),Z(R),le(!1),ye(!1),xt(S.message||"Worker crash",!1,"ergogen_worker","GENERATION_WORKER_FAILED")},be.current=b,Ge(!0)):(Ge(!1),console.warn("Failed to initialize Ergogen worker.")),b},[]);h.useEffect(()=>{if(be.current||Re(),!Pe.current){const b=hr();b?(b.onmessage=S=>qn.current(S),b.onerror=S=>{ye(!1),le(!1),xt(S.message||"Worker crash",!1,"jscad_worker","STL_WORKER_FAILED")},Pe.current=b):console.warn("Failed to initialize JSCAD worker.")}return()=>{be.current&&(be.current.terminate(),be.current=null,Ge(!1)),Pe.current&&(Pe.current.terminate(),Pe.current=null)}},[Re]),h.useEffect(()=>{const b=()=>{document.visibilityState==="hidden"&&O()};return window.addEventListener("visibilitychange",b),window.addEventListener("pagehide",O),()=>{window.removeEventListener("visibilitychange",b),window.removeEventListener("pagehide",O),O()}},[O]);const At=h.useRef({debug:me,autoGen:ke,autoGen3D:we,kicanvasPreview:Be,stlPreview:Ie,sendUsageMetrics:Ce});h.useEffect(()=>{const b={debug:me,autoGen:ke,autoGen3D:we,kicanvasPreview:Be,stlPreview:Ie,sendUsageMetrics:Ce},{sendUsageMetrics:S,...R}=b;if(Fn.current)Fn.current=!1,At.current=b,M("settings_loaded",{...R});else{const J=At.current,re=Object.keys(b).find(Y=>b[Y]!==J[Y]);At.current=b,M("setting_changed",{...re?{setting_name:re,setting_value:b[re]}:{},...R})}},[me,ke,we,Be,Ie,Ce]);const Jn=h.useCallback(b=>{let S="UNKNOWN",R=null;try{R=JSON.parse(b),S="json"}catch{}try{R=ge.load(b),S="yaml"}catch{}return[S,R]},[]),rt=h.useCallback(async(b,S,R={pointsonly:!0})=>{const J=b===void 0||b===D.current?N.current??D.current:b;if(!J)return;const re=Lr(S),Y=us(J,re,!!R.pointsonly,me);if(ps(ne.current,Y,R.skipIfCurrent))return;const[,se]=Jn(J);Z(ce=>ce===Dt.current?ce:null),B(null),G(null),le(!0),Rt.current=performance.now();const pe=ws(se);pe&&B(pe);const _e=ms(S);_e&&G(_e);const Q=bs(se,R.pointsonly)||J;try{const ce=be.current??Re();if(!ce){console.error("Worker not available for processing request."),Ft(ne.current),le(!1),ye(!1),Z("Worker not available for processing request.");return}const ze=hs(ne.current,{requestKey:Y,targetConfigId:$.current,isManual:!!R.isManual});ce.postMessage({type:"generate",inputConfig:Q,injectionInput:re,requestId:ze.requestId,options:{debug:me,svg:!0}})}catch(ce){Ft(ne.current),le(!1),ye(!1);const ze=typeof ce=="string"?ce:String(ce);Z(ze),Te("generation_failed",{error_code:"UNCLASSIFIED",error_kind:Qe.UNCLASSIFIED.kind,stored_configs_count:_.current.length,trigger:R.isManual?"manual":"auto"},!!R.isManual);return}},[Jn,Z,B,G,le,me,Te,Re]),De=h.useMemo(()=>rr((b,S,R={pointsonly:!0})=>{if(be.current)return rt(b,S,{...R,skipIfCurrent:!0})},300),[rt]),Le=h.useCallback(async(b,S,R={pointsonly:!0})=>{De.cancel(),await rt(b,S,R)},[De,rt]),it=h.useCallback(b=>{const S=D.current,R=typeof b=="function"?b(S):b;if(R!==S)if(p(R),k.current){if(R!==L.current){const re=`Shared Config ${at(_.current,/^Shared\s+Config\s+(\d+)$/)}`,Y=We(),se=new Date().toISOString(),pe={id:Y,name:re,config:R||"",createdAt:se,updatedAt:se},_e=[..._.current,pe];l(_e),d(Y),m(!1),y(null),fe(_e,Y)}}else{const J=$.current;if(J){const re=_.current.map(Y=>Y.id===J?{...Y,config:R||"",updatedAt:new Date().toISOString()}:Y);l(re),fe(re,J)}else{const Y=`Untitled ${at(_.current,/^Untitled\s+(\d+)$/)}`,se=We(),pe=new Date().toISOString(),_e={id:se,name:Y,config:R||"",createdAt:pe,updatedAt:pe},Q=[..._.current,_e];l(Q),d(se),fe(Q,se)}}},[]),Yn=h.useCallback(b=>{if(F(),q(),b===null)d(null),$.current=null,m(!1),y(null),p(""),D.current="",fe(_.current,null);else{const S=_.current.find(R=>R.id===b);S&&(d(b),$.current=b,m(!1),y(null),p(S.config),D.current=S.config,fe(_.current,b),M("config_selected",{stored_configs_count:_.current.length}))}},[F,q]),Xn=h.useCallback((b,S)=>{F(),q();const R=at(_.current,/^Untitled\s+(\d+)$/),J=S||`Untitled ${R}`,re=We(),Y=new Date().toISOString(),se={id:re,name:J,config:b,createdAt:Y,updatedAt:Y},pe=[..._.current,se];return l(pe),d(re),m(!1),y(null),p(b),M("config_created",{stored_configs_count:pe.length}),_.current=pe,$.current=re,D.current=b,fe(pe,re),re},[F,q]),Zn=h.useCallback((b,S)=>{const R=S.trim();if(!R)return Z("Configuration name cannot be empty"),!1;const J=_.current.find(se=>se.id===b);if(!J)return!1;if(J.name===R)return!0;if(_.current.some(se=>se.id!==b&&se.name.trim().toLowerCase()===R.toLowerCase()))return Z(`A configuration named "${R}" already exists.`),!1;const Y=_.current.map(se=>se.id===b?{...se,name:R,updatedAt:new Date().toISOString()}:se);return l(Y),_.current=Y,fe(Y,$.current),M("config_renamed",{stored_configs_count:Y.length}),!0},[Z]),Qn=h.useCallback(b=>{F(),q();const S=_.current.find(R=>R.id===b);if(S){const R=We(),J=new Date().toISOString(),re={id:R,name:`${S.name} (Copy)`,config:S.config,createdAt:J,updatedAt:J},Y=[..._.current,re];l(Y),d(R),m(!1),y(null),p(S.config),_.current=Y,$.current=R,D.current=S.config,fe(Y,R),M("config_duplicated",{stored_configs_count:Y.length})}},[F,q]),eo=h.useCallback(b=>{F();const S=$.current,R=_.current.find(se=>se.id===b),J=_.current.filter(se=>se.id!==b);l(J),_.current=J;const re=S===b;J.length===0||re?(q(),d(null),$.current=null,p(""),D.current="",fe(J,null)):fe(J,S),R&&_s(R),M("config_deleted",{stored_configs_count:J.length})},[F,q]),to=h.useCallback(b=>{F(),q(),m(!0),y(b),p(b)},[F,q]),no=h.useCallback(()=>{if(!k.current)return;const S=`Shared Config ${at(_.current,/^Shared\s+Config\s+(\d+)$/)}`,R=We(),J=new Date().toISOString(),re={id:R,name:S,config:D.current||"",createdAt:J,updatedAt:J},Y=[..._.current,re];l(Y),_.current=Y,d(R),$.current=R,m(!1),y(null),fe(Y,R)},[]),oo=h.useCallback(()=>{$o()},[]),ro=h.useMemo(()=>{if(g)return"Shared Config";if(f){const b=c.find(S=>S.id===f);return b?b.name:""}return""},[g,f,c]),Zr=h.useMemo(()=>({setInjectionInput:H,setConfigInput:it,generateNow:Le,getCurrentInjections:()=>A||[],setError:Z}),[A,Le,H,it,Z]),{currentConflict:io,processInjectionsWithConflictResolution:Qr,handleConflictResolution:so,handleConflictCancel:ao}=St(Zr),{isLoading:co}=cs({processInjectionsWithConflictResolution:Qr,setError:Z,showAddressError:Xr}),lo=h.useRef(null);h.useEffect(()=>{if(t||co)return;const b=new URLSearchParams(window.location.search);!Ir(b)&&j&&(lo.current=$.current,Le(j,A,{pointsonly:!1}))},[co]);const uo=h.useRef(Se);h.useEffect(()=>{uo.current&&!Se&&(yo(ne.current),le(!1),ye(!1),Re(),j&&Le(j,A,{pointsonly:!we})),uo.current=Se},[Se,j,A,we,Le,Re]),h.useEffect(()=>{localStorage.setItem("ergogen:injection",JSON.stringify(A)),ke&&!Se&&De(j,A,{pointsonly:!we})},[j,A,ke,we,Se,De]),h.useEffect(()=>{Un&&(i===1||r)&&(console.log("Version 1 or legacy configuration detected on load. Triggering background preview generation for all configs missing a preview SVG..."),fe(_.current,$.current,2),_.current.forEach(b=>{var S;!b.previewSvg&&b.id!==lo.current&&(console.log(`Triggering background preview generation for: ${b.name}`),(S=be.current)==null||S.postMessage({type:"generate",inputConfig:b.config,requestId:`background-preview-${b.id}`,options:{debug:!0,svg:!0}}))}))},[Un,i,r]);const ei=h.useMemo(()=>({configInput:j,getRealtimeConfigInput:I,updateRealtimeConfigInput:P,setConfigInput:it,configs:c,activeConfigId:f,activeConfigName:ro,isPreview:g,selectConfig:Yn,createNewConfig:Xn,renameConfig:Zn,duplicateConfig:Qn,deleteConfig:eo,loadPreview:to,savePreviewConfig:no,pruneDeletedConfigs:oo,injectionInput:A,setInjectionInput:H,processInput:De,generateNow:Le,error:ee,setError:Z,clearError:Mn,deprecationWarning:T,clearWarning:Bn,skippedWarning:U,clearSkippedWarning:Tn,info:te,setInfo:K,clearInfo:Gn,results:ie,resultsVersion:V,setResultsVersion:X,showSettings:Se,setShowSettings:In,isBulkDownloadOpen:Pn,setIsBulkDownloadOpen:Yr,showSideNav:Ln,setShowSideNav:zn,showConfig:Rn,setShowConfig:Dn,showDownloads:An,setShowDownloads:Nn,debug:me,setDebug:vn,autoGen:ke,setAutoGen:jn,autoGen3D:we,setAutoGen3D:$n,kicanvasPreview:Be,setKicanvasPreview:Cn,stlPreview:Ie,setStlPreview:Sn,sendUsageMetrics:Ce,setSendUsageMetrics:En,isGenerating:Wn,setIsGenerating:le,isJscadConverting:On,currentConflict:io,handleConflictResolution:so,handleConflictCancel:ao}),[j,I,P,it,c,f,ro,g,Yn,Xn,Zn,Qn,eo,Pn,to,no,oo,A,H,De,Le,ee,Z,Mn,T,Bn,U,Tn,te,K,Gn,ie,V,X,Se,In,Ln,zn,Rn,Dn,An,Nn,me,vn,ke,jn,we,$n,Be,Cn,Ie,Sn,Ce,En,Wn,le,On,io,so,ao]);return n.jsx(zr.Provider,{value:ei,children:o})},ve=()=>h.useContext(zr),$s=({className:e,options:t,"data-testid":o,"aria-label":r})=>{const i=ve(),a=h.useRef(null),c={configInput:void 0,setConfigInput:$=>{},updateRealtimeConfigInput:$=>{},injectionInput:void 0,generateNow:async()=>{},activeConfigId:null},{configInput:l,updateRealtimeConfigInput:f,setConfigInput:d,injectionInput:g,generateNow:m,activeConfigId:x}=i??c,y=h.useRef({updateRealtimeConfigInput:f,setConfigInput:d,injectionInput:g,generateNow:m});y.current={updateRealtimeConfigInput:f,setConfigInput:d,injectionInput:g,generateNow:m};const j=h.useRef(rr($=>{d($)},500)).current;h.useEffect(()=>()=>{j.cancel()},[j]),h.useEffect(()=>{if(a.current){if(a.current.hasTextFocus())return;const $=a.current.getValue();l!==void 0&&l!==$&&a.current.setValue(l)}},[l]);const p=h.useCallback($=>{$!==void 0&&(f($),j($))},[j,f]),_=($,k)=>{a.current=$,$.onDidBlurEditorText(()=>{j.flush()}),$.addAction({id:"generate-config",label:"Generate",keybindings:[k.KeyMod.CtrlCmd|k.KeyCode.Enter],run:()=>{const{updateRealtimeConfigInput:L,setConfigInput:D,injectionInput:N,generateNow:P}=y.current,I=$.getValue();j.cancel(),L(I),D(I),M("shortcut_used",{action:"generate"}),P(I,N,{pointsonly:!1,isManual:!0})}})};return i?n.jsx("div",{className:e,"data-testid":o,"aria-label":r,children:n.jsx(ir,{height:"100%",defaultLanguage:"yaml",language:"yaml",onChange:p,onMount:_,defaultValue:l,theme:"ergogen-theme",options:t||void 0},x||"preview")}):null},Cs=({className:e,options:t,injection:o,setInjection:r,"data-testid":i,"aria-label":a})=>{const c=ve(),l=async f=>{if(!f)return null;const d={...o,content:f};r(d)};return c?n.jsx(Ss,{className:e,"data-testid":i,"aria-label":a,children:n.jsx(ir,{height:"100%",defaultLanguage:"javascript",language:"javascript",onChange:l,value:o.content,theme:"ergogen-theme",options:t||void 0})}):null},Ss=u.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  margin-left: 0.5rem;
`,s={colors:{accent:"#28a745",accentDark:"#1e8e1e",accentDarker:"#1e7e34",accentSecondary:"#239923",background:"#222222",backgroundLight:"#2a2a2a",backgroundLighter:"#333333",border:"#3f3f3f",text:"#ffffff",textDark:"#ccc",textDarker:"#aaa",textDarkest:"#666",error:"#ff6d6d",errorDark:"#a31111",warning:"hsl(45, 100%, 90%)",warningDark:"hsl(32, 79%, 40%)",info:"hsl(206, 94%, 92%)",infoDark:"hsl(206, 100%, 30%)",success:"hsl(120, 73%, 92%)",successDark:"hsl(120, 50%, 35%)",white:"#fff",buttonHover:"#3f3f3f"},fonts:{body:"'Roboto', sans-serif",code:"source-code-pro, Menlo, Monaco, Consolas, 'Courier New', monospace"},fontSizes:{xs:"0.4rem",sm:"0.8rem",base:"1rem",lg:"1.2rem",iconMedium:"16px",iconLarge:"24px",bodySmall:"13px",h1:"2.5rem",h2:"2rem",h3:"1.5rem"},fontWeights:{regular:400,semiBold:600,bold:700},buttonSizes:{large:{padding:"1rem 2rem",fontSize:"1rem"},medium:{padding:"0.7rem 1.4rem",fontSize:"1rem"},small:{padding:"8px 12px",fontSize:"0.8rem"},icon:{padding:"8px 12px",fontSize:"0.4rem"}}},Es=jt`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,Is=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 0.75rem;

  @media (max-width: 639px) {
    padding-bottom: 0.75rem;
  }
`,Ps=u.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${s.fontSizes.bodySmall};
  cursor: ${e=>e.$hasPreview?"pointer":"default"};
  border-bottom: ${e=>e.$active?`2px solid ${s.colors.accent}`:"2px solid transparent"};
  border-top: 2px solid transparent;
  opacity: ${e=>e.$disabled?.5:1};
  color: ${e=>e.$disabled?s.colors.textDarker:s.colors.white};
`,Ls=u.div`
  white-space: nowrap;
  display: flex;
  gap: 10px;
  align-items: center;
`,zs=u.a`
  background-color: ${s.colors.background};
  border: none;
  border-radius: 6px;
  color: ${s.colors.white};
  display: flex;
  align-items: center;
  padding: 4px 6px;
  text-decoration: none;
  cursor: pointer;
  font-size: ${s.fontSizes.bodySmall};
  line-height: 16px;
  height: 28px;

  .material-symbols-outlined {
    font-size: ${s.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${s.colors.buttonHover};
  }
`,Rs=u.a`
  background-color: ${s.colors.background};
  border: none;
  border-radius: 6px;
  color: ${s.colors.white};
  display: flex;
  align-items: center;
  padding: 4px 6px;
  text-decoration: none;
  cursor: not-allowed;
  font-size: ${s.fontSizes.bodySmall};
  line-height: 16px;
  height: 28px;
  opacity: 0.5;

  .material-symbols-outlined {
    font-size: ${s.fontSizes.iconMedium} !important;
    animation: ${Es} 1s linear infinite;
  }
`,Ds=({fileName:e,extension:t,content:o,preview:r,setPreview:i,previewKey:a,"data-testid":c})=>{const l=t==="stl"&&!o||t==="kicad_pcb"&&!r,f=t==="stl"&&!o,d=()=>{if(f)return;M("download_button_clicked",{download_type:t,source:"downloads_panel"});const x=document.createElement("a"),y=new Blob([o],{type:"octet/stream"}),j=URL.createObjectURL(y);x.href=j,x.download=`${e}.${t}`,document.body.appendChild(x);try{x.click()}finally{document.body.removeChild(x),URL.revokeObjectURL(j)}},g=()=>{r&&!l&&i(r)},m=c?`${c}-${t}`:void 0;return n.jsxs(Is,{"data-testid":m,children:[n.jsxs(Ps,{$active:a===(r==null?void 0:r.key),$hasPreview:!!r,$disabled:l,onClick:g,"data-testid":m&&`${m}-preview`,children:[e,".",t]}),n.jsx(Ls,{children:f?n.jsx(Rs,{"aria-label":`Generating ${e}.${t}`,"data-testid":m&&`${m}-loading`,children:n.jsx("span",{className:"material-symbols-outlined",children:"progress_activity"})}):n.jsx(zs,{onClick:d,"aria-label":`Download ${e}.${t}`,"data-testid":m&&`${m}-download`,children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})})]})},As=u.h3`
  font-size: ${s.fontSizes.base};
  font-weight: ${s.fontWeights.semiBold};
  color: ${s.colors.white};
  margin: 0 0 1rem;

  @media (max-width: 639px) {
    display: none;
  }
`,Ns=u.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow-y: auto;
  padding: 1rem;

  @media (max-width: 639px) {
    padding: 0.5rem;
  }
`,Ws=u.div`
  font-size: ${s.fontSizes.sm};
  color: ${s.colors.textDarkest};
  font-style: italic;
  padding: 0.5rem 0;
`,Us=({setPreview:e,previewKey:t,"data-testid":o})=>{var f,d;const r=[],i=ve();if(!i)return null;const{configInput:a,results:c}=i;if(c!=null&&c.demo&&r.push({fileName:"raw",extension:"txt",content:a??"",previewKey:"raw",preview:{key:"raw",extension:"txt",content:a??""}},{fileName:"canonical",extension:"yaml",content:ge.dump(c.canonical),previewKey:"canonical",preview:{key:"canonical",extension:"yaml",content:ge.dump(c.canonical)}},{fileName:"demo",extension:"dxf",content:((f=c.demo)==null?void 0:f.dxf)??"",previewKey:"demo.svg",preview:{key:"demo.svg",extension:"svg",content:((d=c.demo)==null?void 0:d.svg)??""}},{fileName:"points",extension:"yaml",content:ge.dump(c.points),previewKey:"points",preview:{key:"points",extension:"yaml",content:ge.dump(c.points)}},{fileName:"units",extension:"yaml",content:ge.dump(c.units),previewKey:"units",preview:{key:"units",extension:"yaml",content:ge.dump(c.units)}}),c!=null&&c.outlines)for(const[g,m]of Object.entries(c.outlines))r.push({fileName:g,extension:"dxf",content:m.dxf??"",previewKey:`outlines.${g}.svg`,preview:{key:`outlines.${g}.svg`,extension:"svg",content:m.svg??""}});if(c!=null&&c.cases){for(const[g,m]of Object.entries(c.cases))if(r.push({fileName:g,extension:"jscad",content:m.jscad??"",previewKey:`cases.${g}`,preview:{key:`cases.${g}`,extension:"jscad",content:m.jscad??""}}),i.stlPreview&&m.jscad){const x=!!m.stl;r.push({fileName:g,extension:"stl",content:m.stl??"",previewKey:x?`cases.${g}.stl`:"",preview:x?{key:`cases.${g}.stl`,extension:"stl",content:m.stl??""}:void 0})}}if(c!=null&&c.pcbs)for(const[g,m]of Object.entries(c.pcbs)){const y=String(m).match(/version "?([0-9]+)"?/),j=y&&y.length>1?Number(y[1]):-1;r.push({fileName:g,extension:"kicad_pcb",content:m,previewKey:i.kicanvasPreview&&j>20240101?`pcbs.${g}`:"",preview:i.kicanvasPreview&&j>20240101?{key:`pcbs.${g}`,extension:"kicad_pcb",content:m}:void 0})}const l=r.filter(g=>!(!i.debug&&(g.fileName.startsWith("_")||{units:"yaml",points:"yaml",canonical:"yaml",raw:"txt"}[g.fileName]===g.extension||i.stlPreview&&g.extension==="jscad")));return n.jsxs(Ns,{"data-testid":o,children:[n.jsx(As,{children:"Outputs"}),l.length>0?l.map((g,m)=>n.jsx(Ds,{...g,setPreview:e,previewKey:t,"data-testid":o&&`${o}-${g.fileName}`},m)):n.jsx(Ws,{children:"No outputs"})]})},Os=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem;
`,Fs=u.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${s.fontSizes.bodySmall};
  cursor: pointer;
  border-bottom: ${e=>e.$active?`2px solid ${s.colors.accent}`:"2px solid transparent"};
  border-top: 2px solid transparent;
`,Ms=u.div`
  white-space: nowrap;
  display: flex;
  gap: 6px;
  align-items: center;
`,Rr=sr`
  background-color: ${s.colors.background};
  border: none;
  border-radius: 6px;
  color: ${s.colors.white};
  display: flex;
  align-items: center;
  padding: 4px 6px;
  text-decoration: none;
  cursor: pointer;
  font-size: ${s.fontSizes.bodySmall};
  line-height: 16px;
  gap: 6px;

  .material-symbols-outlined {
    font-size: ${s.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${s.colors.buttonHover};
  }
`,So=u.a`
  ${Rr}
`,Bs=u.a`
  ${Rr}

  @media (min-width: 640px) {
    display: none;
  }
`,Tt=({injection:e,setInjectionToEdit:t,deleteInjection:o,previewKey:r,"data-testid":i})=>{const[a,c]=h.useState("");return h.useEffect(()=>{const l=window.URL.createObjectURL(new Blob([e.content],{type:"octet/stream"}));return c(l),()=>{window.URL.revokeObjectURL(l)}},[e.content]),n.jsxs(Os,{"data-testid":i,children:[n.jsx(Fs,{"data-testid":i&&`${i}-name`,$active:r===e.name,onClick:()=>t(e),children:e.name}),n.jsxs(Ms,{children:[n.jsx(Bs,{href:"#",onClick:l=>{l.preventDefault(),t(e)},"aria-label":`edit injection ${e.name}`,"data-testid":i&&`${i}-edit`,children:n.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),n.jsx(So,{href:"#",onClick:l=>{l.preventDefault(),o(e)},"aria-label":`delete injection ${e.name}`,"data-testid":i&&`${i}-delete`,children:n.jsx("span",{className:"material-symbols-outlined",children:"delete"})}),n.jsx(So,{target:"_blank",rel:"noopener noreferrer",download:`${e.name.split("/").reverse()[0]}.js`,href:a||void 0,"aria-label":`download injection ${e.name}`,"data-testid":i&&`${i}-download`,children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]})]})},Ze=u.button`
  background-color: ${s.colors.accentSecondary};
  transition: background-color 0.15s ease-in-out;
  border: none;
  border-radius: 6px;
  color: ${s.colors.white};
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  cursor: pointer;
  height: 34px;
  font-family: ${s.fonts.body};
  flex-grow: 1;

  .material-symbols-outlined {
    font-size: ${s.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${s.colors.accentDark};
  }
`,It=u.button`
  display: inline-block;
  border: none;
  padding: ${s.buttonSizes.large.padding};
  margin: 0;
  text-decoration: none;
  background-color: ${s.colors.accent};
  border-radius: 0.25rem;
  transition:
    color 0.15s ease-in-out,
    background-color 0.15s ease-in-out,
    border-color 0.15s ease-in-out,
    box-shadow 0.15s ease-in-out;
  color: ${s.colors.white};
  font-family: ${s.fonts.body};
  font-size: ${s.buttonSizes.large.fontSize};
  cursor: pointer;
  text-align: center;
  -webkit-appearance: none;
  -moz-appearance: none;

  &:hover {
    background-color: ${s.colors.accentDark};
    border-color: ${s.colors.accentDarker};
  }

  &:active {
    transform: scale(0.98);
    outline: 2px solid ${s.colors.white};
    outline-offset: -5px;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,Ts=u(It)`
  padding: ${s.buttonSizes.medium.padding};
  font-size: ${s.buttonSizes.medium.fontSize};
`,Gs=u(It)`
  padding: ${s.buttonSizes.small.padding};
  font-size: ${s.buttonSizes.small.fontSize};
`,Hs=u(It)`
  padding: ${s.buttonSizes.icon.padding};
  font-size: ${s.buttonSizes.icon.fontSize};
`,he=({size:e,...t})=>{switch(e){case"icon":return n.jsx(Hs,{...t});case"sm":case"small":return n.jsx(Gs,{...t});case"md":case"medium":return n.jsx(Ts,{...t});case"lg":case"large":default:return n.jsx(It,{...t})}},Ks=e=>e.charAt(0).toUpperCase()+e.slice(1),vt=({injectionName:e,injectionType:t,onResolve:o,onCancel:r,"data-testid":i})=>{const[a,c]=h.useState(!1),l=Ks(t);return n.jsx(Vs,{"data-testid":i,children:n.jsxs(qs,{"data-testid":i&&`${i}-box`,children:[n.jsxs(Js,{children:[l," Conflict"]}),n.jsxs(Ys,{children:["A ",t," with the name ",n.jsx("strong",{children:e})," ","already exists.",n.jsx("br",{}),"How would you like to resolve this conflict?"]}),n.jsxs(Xs,{children:[n.jsx(Zs,{type:"checkbox",id:"apply-to-all",checked:a,onChange:f=>c(f.target.checked),"data-testid":i&&`${i}-apply-to-all`,"aria-label":"Apply this choice to all conflicts"}),n.jsx(Qs,{$checked:a,onClick:()=>c(!a),role:"checkbox","aria-checked":a}),n.jsx("label",{htmlFor:"apply-to-all",children:"Apply to all conflicts"})]}),n.jsxs(ea,{children:[n.jsx(he,{onClick:()=>o("skip",a),size:"medium","data-testid":i&&`${i}-skip`,"aria-label":`Skip this ${t}`,children:"Skip"}),n.jsx(he,{onClick:()=>o("overwrite",a),size:"medium","data-testid":i&&`${i}-overwrite`,"aria-label":`Overwrite existing ${t}`,children:"Overwrite"}),n.jsx(he,{onClick:()=>o("keep-both",a),size:"medium","data-testid":i&&`${i}-keep-both`,"aria-label":`Keep both ${t}s`,children:"Keep Both"})]}),n.jsx(ta,{onClick:r,size:"small","data-testid":i&&`${i}-cancel`,"aria-label":"Cancel loading",children:"Cancel"})]})})},Vs=u.div`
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
`,qs=u.div`
  background-color: ${s.colors.backgroundLight};
  border: 1px solid ${s.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
`,Js=u.h2`
  margin: 0 0 1rem 0;
  font-size: ${s.fontSizes.h3};
  color: ${s.colors.text};
`,Ys=u.p`
  margin: 0 0 1.5rem 0;
  font-size: ${s.fontSizes.base};
  color: ${s.colors.textDark};
  line-height: 1.5;

  strong {
    color: ${s.colors.accent};
  }
`,Xs=u.div`
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
  gap: 0.75rem;

  label {
    cursor: pointer;
    font-size: ${s.fontSizes.base};
    color: ${s.colors.textDark};
    user-select: none;
  }
`,Zs=u.input`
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
`,Qs=u.div`
  position: relative;
  width: 44px;
  height: 22px;
  background-color: ${e=>e.$checked?s.colors.accent:s.colors.backgroundLighter};
  border: 1px solid ${s.colors.border};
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
    background-color: ${s.colors.text};
    border-radius: 50%;
    transition: left 0.2s ease-in-out;
  }
`,ea=u.div`
  display: flex;
  gap: 0.75rem;
  justify-content: space-between;
  margin-bottom: 1rem;
`,ta=u(he)`
  width: 100%;
  background-color: ${s.colors.backgroundLighter};
  color: ${s.colors.textDark};

  &:hover {
    background-color: ${s.colors.buttonHover};
  }
`,wt=u.h3`
  font-size: ${s.fontSizes.base};
  font-weight: ${s.fontWeights.semiBold};
  color: ${s.colors.white};
  margin: 1.5rem 0.5rem 1rem 0.5rem;
`,Eo=e=>{const r=new DOMParser().parseFromString(e,"image/svg+xml").querySelectorAll("path"),i=[];return r.forEach(a=>{const c=a.getAttribute("d");if(c&&c.trim()){const l=c.replace(/\\/g,"\\\\").replace(/"/g,'\\"');i.push(`    "${l}"`)}}),`const svg = require('../svg');

module.exports = svg.outline([
${i.join(`,
`)}
]);`},Gt=u.div`
  display: flex;
  margin-left: 0.5rem;
  margin-left: 0.5rem;
  gap: 8px;
  margin-top: 0.5rem;
`,Ae=u(Ze)`
  flex-grow: 0;
  width: 34px;
  padding: 0;
`,na=u.div`
  display: flex;
  margin-left: 0.5rem;
  flex-direction: column;
  flex-grow: 1;
  gap: 0.5rem;
`,oa=u.div`
  display: flex;
  margin-left: 0.5rem;
  border-bottom: 1px solid ${s.colors.border};
  margin-left: 0.5rem;
  gap: 16px;
`,Ht=u.button`
  background: none;
  border: none;
  color: ${e=>e.$active?s.colors.text:s.colors.textDark};
  padding: 0.75rem 0;
  cursor: pointer;
  font-size: ${s.fontSizes.bodySmall};
  font-weight: ${s.fontWeights.semiBold};
  border-bottom: 2px solid
    ${e=>e.$active?s.colors.accent:"transparent"};
  transition: all 0.2s ease-in-out;

  &:hover {
    color: ${s.colors.text};
  }
`,ra=({setInjectionToEdit:e,deleteInjection:t,injectionToEdit:o,onInjectionSelect:r,"data-testid":i})=>{const a=[],c=[],l=[],f=h.useRef(null),d=h.useRef(null),g=h.useCallback(w=>{d.current=w,w&&(w.setAttribute("webkitdirectory",""),w.setAttribute("directory",""))},[]),m=ve(),[x,y]=h.useState("footprint"),[j,p]=h.useState("footprints"),{currentConflict:_,processInjectionsWithConflictResolution:$,handleConflictResolution:k,handleConflictCancel:L}=St({setInjectionInput:w=>m==null?void 0:m.setInjectionInput(w),setConfigInput:w=>m==null?void 0:m.setConfigInput(w),generateNow:async(w,E,v)=>{await(m==null?void 0:m.generateNow(w,E,v))},getCurrentInjections:()=>(m==null?void 0:m.injectionInput)||[],setError:w=>m==null?void 0:m.setError(w)});if(!m)return null;const{injectionInput:D}=m;if(D&&Array.isArray(D)&&D.length>0)for(let w=0;w<D.length;w++){const E=D[w];if(E.length===3){let v=l;E[0]==="footprint"?v=a:E[0]==="outline"?v=c:E[0]==="template"&&(v=l),v.push({key:w,type:E[0],name:E[1],content:E[2]})}}const N=()=>{var v;const w=((v=m==null?void 0:m.injectionInput)==null?void 0:v.length)||0,E={key:w,type:"footprint",name:`custom_footprint_${w+1}`,content:`module.exports = {
  params: {
    designator: '',
  },
  body: p => \`\`
}`};M("injection_created",{injection_type:"footprint"}),e(E),r&&r()},P=()=>{var v;const w=((v=m==null?void 0:m.injectionInput)==null?void 0:v.length)||0,E={key:w,type:"outline",name:`custom_outline_${w+1}`,content:`const svg = require('../svg');

module.exports = svg.outline([
    ""  // Add your SVG path(s) here
]);`};M("injection_created",{injection_type:"outline"}),e(E),r&&r()},I=()=>{var v;const w=((v=m==null?void 0:m.injectionInput)==null?void 0:v.length)||0,E={key:w,type:"template",name:`custom_template_${w+1}`,content:`const m = require('makerjs')
const version = require('../../package.json').version

module.exports = {
    convert_outline: (model, layer) => {
        return \`\`;  // Return your converted outlines
    },
    body: params => {
        return \`\`;  // Add your template text here
    }
}`};M("injection_created",{injection_type:"template"}),e(E),r&&r()},z=async w=>{const E=w.target.files;if(!E||E.length===0)return;const v=[];for(let O=0;O<E.length;O++){const F=E[O];if(F.name.endsWith(".js")){const A=await F.text(),H=F.name.replace(/\.js$/,"");v.push([x,H,A])}else if(x==="outline"&&F.name.endsWith(".svg")){const A=await F.text(),H=Eo(A),ee=F.name.replace(/\.svg$/,"");v.push([x,ee,H])}}v.length>0&&(M("injection_uploaded",{injection_type:x,source:"file",file_count:v.length}),await $(v,m.configInput||"")),w.target.value=""},W=async w=>{const E=w.target.files;if(!E||E.length===0)return;const v=[];for(let O=0;O<E.length;O++){const F=E[O];if(F.name.endsWith(".js")){const A=await F.text(),H=F.webkitRelativePath.split("/");H.shift();const ee=H.join("/").replace(/\.js$/,"");v.push([x,ee,A])}else if(x==="outline"&&F.name.endsWith(".svg")){const A=await F.text(),H=F.webkitRelativePath.split("/");H.shift();const ee=H.join("/").replace(/\.svg$/,""),Z=Eo(A);v.push([x,ee,Z])}}v.length>0&&(M("injection_uploaded",{injection_type:x,source:"folder",file_count:v.length}),await $(v,m.configInput||"")),w.target.value=""};return n.jsxs(na,{"data-testid":i,children:[_&&n.jsx(vt,{injectionName:_.name,injectionType:_.type,onResolve:k,onCancel:L,"data-testid":"conflict-resolution-dialog"}),n.jsx(wt,{children:"Custom Libraries"}),n.jsxs(oa,{children:[n.jsx(Ht,{$active:j==="footprints",onClick:()=>{p("footprints"),y("footprint")},"data-testid":"tab-footprints",children:"Footprints"}),ue("outlines")&&n.jsx(Ht,{$active:j==="outlines",onClick:()=>{p("outlines"),y("outline")},"data-testid":"tab-outlines",children:"Outlines"}),ue("templates")&&n.jsx(Ht,{$active:j==="templates",onClick:()=>{p("templates"),y("template")},"data-testid":"tab-templates",children:"Templates"})]}),j==="footprints"&&n.jsxs(n.Fragment,{children:[a.map(w=>n.jsx(Tt,{injection:w,setInjectionToEdit:E=>{M("injection_editor_opened",{injection_type:E.type}),e(E),r&&r()},deleteInjection:t,previewKey:o.name,"data-testid":i&&`${i}-${w.name}`},w.key)),n.jsxs(Gt,{children:[n.jsx(Ze,{onClick:N,"data-testid":"add-footprint","aria-label":"Add new custom footprint",title:"Add footprint",children:n.jsx("span",{className:"material-symbols-outlined",children:"add"})}),n.jsx(Ae,{onClick:()=>{y("footprint"),setTimeout(()=>{var w;return(w=f.current)==null?void 0:w.click()},0)},"data-testid":"load-footprint-files","aria-label":"Load custom footprint files",title:"Load footprint files",children:n.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),n.jsx(Ae,{onClick:()=>{y("footprint"),setTimeout(()=>{var w;return(w=d.current)==null?void 0:w.click()},0)},"data-testid":"load-footprint-folder","aria-label":"Load custom footprint folder",title:"Load footprint folder",children:n.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),j==="outlines"&&ue("outlines")&&n.jsxs(n.Fragment,{children:[c.map(w=>n.jsx(Tt,{injection:w,setInjectionToEdit:E=>{M("injection_editor_opened",{injection_type:E.type}),e(E),r&&r()},deleteInjection:t,previewKey:o.name,"data-testid":i&&`${i}-${w.name}`},w.key)),n.jsxs(Gt,{children:[n.jsx(Ze,{onClick:P,"data-testid":"add-outline","aria-label":"Add new custom outline",title:"Add outline",children:n.jsx("span",{className:"material-symbols-outlined",children:"add"})}),n.jsx(Ae,{onClick:()=>{y("outline"),setTimeout(()=>{var w;return(w=f.current)==null?void 0:w.click()},0)},"data-testid":"load-outline-files","aria-label":"Load custom outline files",title:"Load outline files",children:n.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),n.jsx(Ae,{onClick:()=>{y("outline"),setTimeout(()=>{var w;return(w=d.current)==null?void 0:w.click()},0)},"data-testid":"load-outline-folder","aria-label":"Load custom outline folder",title:"Load outline folder",children:n.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),j==="templates"&&ue("templates")&&n.jsxs(n.Fragment,{children:[l.map(w=>n.jsx(Tt,{injection:w,setInjectionToEdit:E=>{M("injection_editor_opened",{injection_type:yr(E.type)}),e(E),r&&r()},deleteInjection:t,previewKey:o.name,"data-testid":i&&`${i}-${w.name}`},w.key)),n.jsxs(Gt,{children:[n.jsx(Ze,{onClick:I,"data-testid":"add-template","aria-label":"Add new custom template",title:"Add template",children:n.jsx("span",{className:"material-symbols-outlined",children:"add"})}),n.jsx(Ae,{onClick:()=>{y("template"),setTimeout(()=>{var w;return(w=f.current)==null?void 0:w.click()},0)},"data-testid":"load-template-files","aria-label":"Load custom template files",title:"Load template files",children:n.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),n.jsx(Ae,{onClick:()=>{y("template"),setTimeout(()=>{var w;return(w=d.current)==null?void 0:w.click()},0)},"data-testid":"load-template-folder","aria-label":"Load custom template folder",title:"Load template folder",children:n.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),n.jsx("input",{type:"file",ref:f,onChange:z,accept:x==="outline"?".js,.svg":".js",multiple:!0,style:{display:"none"}}),n.jsx("input",{type:"file",ref:g,onChange:W,accept:x==="outline"?".js,.svg":".js",style:{display:"none"}})]})},ia=u.img`
  filter: invert();
  -webkit-user-drag: none;
  -khtml-user-drag: none;
  -moz-user-drag: none;
  -o-user-drag: none;
  user-drag: none;
`,sa=u(ri.PanZoom)`
  overflow: hidden;
  height: 100%;

  &:focus-visible {
    outline: none;
  }
`,aa=({svg:e,width:t,height:o,"aria-label":r,"data-testid":i})=>n.jsx(sa,{enableBoundingBox:!0,minZoom:.8,maxZoom:5,"aria-label":r,"data-testid":i,children:n.jsx(ia,{width:t||"100%",height:o||"100%",src:`data:image/svg+xml;utf8,${encodeURIComponent(e)}`,alt:"Ergogen SVG Output preview",draggable:"false"})}),Kt=({content:e,language:t,className:o,height:r,options:i,"aria-label":a,"data-testid":c})=>n.jsx("div",{className:o,"aria-label":a,"data-testid":c,children:n.jsx(ii,{height:r||"80vh",language:t,value:e,theme:"ergogen-theme",options:i||{readOnly:!0}})}),ca=h.lazy(()=>pr(()=>import("./PcbPreview-BcTmwr0-.js"),__vite__mapDeps([0,1]))),la=h.lazy(()=>pr(()=>import("./StlPreview-C-Yd3dof.js"),__vite__mapDeps([2,1,3,4,5]))),Dr=u.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: 100%;
  background-color: ${s.colors.background};
`,Ar=u.img`
  width: 96px;
  height: 96px;
  opacity: 0.12;
  filter: grayscale(100%);
  -webkit-user-drag: none;
  user-drag: none;
`,da=u.span`
  color: ${s.colors.textDarkest};
  font-size: ${s.fontSizes.sm};
  margin-top: 1rem;
  font-family: ${s.fonts.body};
  user-select: none;
`,Io=()=>n.jsxs(Dr,{children:[n.jsx(Ar,{src:"/ergogen.png",alt:"Ergogen Logo",draggable:"false"}),n.jsx(da,{children:"Loading preview..."})]}),ua=({previewExtension:e,previewContent:t,previewKey:o,width:r="100%",height:i="100%",className:a,"data-testid":c,"aria-label":l})=>{if(!t||typeof t=="string"&&t===""||t instanceof ArrayBuffer&&t.byteLength===0||ArrayBuffer.isView(t)&&t.byteLength===0)return n.jsx(Dr,{className:a,"data-testid":c,"aria-label":l,children:n.jsx(Ar,{src:"/ergogen.png",alt:"Ergogen Logo",draggable:"false"})});const d=g=>{switch(g){case"svg":return n.jsx(aa,{svg:t,width:r,height:i,"aria-label":l||`SVG preview for ${o}`,"data-testid":c&&`${c}-svg`});case"yaml":return n.jsx(Kt,{language:"yaml",content:t,"aria-label":l||`YAML preview for ${o}`,"data-testid":c&&`${c}-yaml`});case"txt":return n.jsx(Kt,{language:"text",content:t,"aria-label":l||`Text preview for ${o}`,"data-testid":c&&`${c}-txt`});case"jscad":return n.jsx(Kt,{language:"javascript",content:t,"aria-label":l||`JSCAD code preview for ${o}`,"data-testid":c&&`${c}-jscad-text`});case"kicad_pcb":return n.jsx(h.Suspense,{fallback:n.jsx(Io,{}),children:n.jsx(ca,{pcb:t,previewKey:o,"aria-label":l||`PCB preview for ${o}`,"data-testid":c&&`${c}-pcb`},o)});case"stl":return n.jsx(h.Suspense,{fallback:n.jsx(Io,{}),children:n.jsx(la,{stl:t,"aria-label":l||`STL preview for ${o}`,"data-testid":c&&`${c}-stl`})});default:return"No preview available"}};return n.jsx("div",{className:a,"data-testid":c,"aria-label":l,children:d(e)})},Vt=({children:e,initialWidth:t=300,minWidth:o=10,maxWidth:r="100%",side:i="left",style:a,"data-testid":c})=>{const[l,f]=h.useState(t),d=h.useRef(!1),g=h.useRef(0),m=h.useRef(t),x=h.useRef(null),y=p=>{if(typeof p=="string"&&p.includes("%")){const _=parseFloat(p)/100;return window.innerWidth*_}else return typeof p=="string"&&p.includes("px")?parseFloat(p):typeof p=="number"?p:1/0};h.useEffect(()=>{const p=L=>{if(!d.current)return;const D=i==="left"?L.clientX-g.current:g.current-L.clientX,N=m.current+D,P=y(r),I=Math.max(o,Math.min(N,P));f(I)},_=()=>{d.current&&(d.current=!1,document.body.style.cursor="",document.body.style.userSelect="")},$=L=>{if(!d.current)return;L.preventDefault();const D=L.touches[0],N=i==="left"?D.clientX-g.current:g.current-D.clientX,P=m.current+N,I=y(r),z=Math.max(o,Math.min(P,I));f(z)},k=()=>{d.current&&(d.current=!1,document.body.style.cursor="",document.body.style.userSelect="")};return window.addEventListener("mousemove",p),window.addEventListener("mouseup",_),window.addEventListener("touchmove",$,{passive:!1}),window.addEventListener("touchend",k),()=>{window.removeEventListener("mousemove",p),window.removeEventListener("mouseup",_),window.removeEventListener("touchmove",$),window.removeEventListener("touchend",k)}},[o,r,i]);const j=p=>{p.preventDefault(),p.stopPropagation(),d.current=!0,m.current=l,"touches"in p?g.current=p.touches[0].clientX:g.current=p.clientX,document.body.style.cursor="col-resize",document.body.style.userSelect="none"};return n.jsxs(pa,{ref:x,$side:i,style:{width:`${l}px`,...a},"data-testid":c,children:[e,n.jsx(ha,{$side:i,onMouseDown:j,onTouchStart:j,"data-testid":c&&`${c}-resize-handle`})]})},pa=u.div`
  position: relative;
  flex-shrink: 0;
  flex-grow: 0;
  height: 100%;
  overflow: visible;
  border-right: ${e=>e.$side==="left"?`1px solid ${s.colors.border}`:"none"};
  border-left: ${e=>e.$side==="right"?`1px solid ${s.colors.border}`:"none"};

  @media (max-width: 639px) {
    width: 100% !important;
    border-right: none;
    border-left: none;
  }
`,ha=u.div`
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
  --active-color: ${s.colors.accent};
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
      0 -8px 0 0 ${s.colors.backgroundLight},
      0 8px 0 0 ${s.colors.backgroundLight};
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
`,ln=(e,t)=>{if(t===null)return null;if(e==="")return t;if(typeof t!="object")return;const o=e.split("."),r=o[0],i=o.slice(1).join(".");return Object.prototype.hasOwnProperty.call(t,r)?ln(i,t[r]):void 0},fa=new Map([["raw","raw"],["canonical","canonical"],["demo.svg","demo"],["points","points"],["units","units"]]),ga=[["outlines.","outline"],["cases.","case"],["pcbs.","pcb"]],ma=e=>{var t;return fa.get(e)??((t=ga.find(([o])=>e.startsWith(o)))==null?void 0:t[1])??"other"},wa=(e,t,o,r="")=>{let i=t,a=o,c=null;e&&(c=ln(i,e),c===void 0&&i!=="demo.svg"&&(i="demo.svg",a="svg",c=ln(i,e)));let l="";switch(a){case"svg":case"kicad_pcb":l=typeof c=="string"?c:"";break;case"stl":l=typeof c=="string"||c instanceof ArrayBuffer||ArrayBuffer.isView(c)?c:"";break;case"jscad":l=typeof(c==null?void 0:c.jscad)=="string"?c.jscad:"";break;case"yaml":l=ge.dump(c);break;case"txt":l=r;break;default:l=""}return{key:i,extension:a,content:l}};function Nr(){if(typeof navigator<"u"){if("userAgentData"in navigator&&navigator.userAgentData){const e=navigator.userAgentData;if(e.platform&&/mac/i.test(e.platform))return!0}if(/Mac|iPhone|iPad|iPod/i.test(navigator.userAgent))return!0}return!1}const ba=u.input.attrs(e=>({type:"text",$size:e.$size||"0.5em"}))`
  font-size: ${s.fontSizes.base};
  background-color: ${s.colors.backgroundLighter};
  border: 1px solid ${s.colors.border};
  border-radius: 6px;
  padding: 0.75rem 1rem;
  color: ${s.colors.text};
  font-family: ${s.fonts.body};
  outline: none;
  transition: border-color 0.15s ease-in-out;
  /* here we use the dynamically computed prop */
  margin: ${e=>e.$size};

  &:focus {
    border-color: ${s.colors.accent};
  }

  &::selection {
    background-color: ${s.colors.accent};
    color: ${s.colors.white};
  }
`,xa=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`,ya=u.label`
  display: flex;
  flex-direction: column;
  flex: 1;
  cursor: ${e=>e.$disabled?"not-allowed":"pointer"};
  user-select: none;
  text-align: left;
`,ka=u.span`
  color: ${s.colors.text};
  font-size: ${s.fontSizes.base};
  font-weight: ${s.fontWeights.semiBold};
`,_a=u.span`
  color: ${s.colors.textDarker};
  font-size: ${s.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,va=u.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,ja=u.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: ${e=>e.$disabled?"not-allowed":"pointer"};
  opacity: ${e=>e.$disabled?.5:1};
`,$a=u.input`
  opacity: 0;
  width: 0;
  height: 0;
`,Ca=u.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?s.colors.accent:s.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,Sa=u.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?"18px":"2px"};
  width: 16px;
  height: 16px;
  background-color: ${s.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,Ne=({optionId:e,label:t,description:o,setSelected:r,checked:i,disabled:a=!1,"aria-label":c})=>n.jsxs(xa,{children:[n.jsxs(ya,{htmlFor:e,$disabled:a,children:[n.jsx(ka,{children:t}),o&&n.jsx(_a,{children:o})]}),n.jsx(va,{children:n.jsxs(ja,{$disabled:a,htmlFor:e,children:[n.jsx($a,{type:"checkbox",id:e,checked:i,disabled:a,onChange:l=>r(l.target.checked),"data-testid":`option-${e}`,"aria-label":c}),n.jsx(Ca,{$checked:i}),n.jsx(Sa,{$checked:i})]})})]}),Ue=u.button`
  background-color: transparent;
  transition:
    color 0.15s ease-in-out,
    background-color 0.15s ease-in-out,
    border-color 0.15s ease-in-out,
    box-shadow 0.15s ease-in-out;
  border: 1px solid ${s.colors.border};
  border-radius: 6px;
  color: ${s.colors.white};
  display: flex;
  align-items: center;
  padding: 8px 12px;
  text-decoration: none;
  cursor: pointer;
  font-size: ${s.fontSizes.bodySmall};
  line-height: 16px;
  gap: 6px;
  height: 34px;
  font-family: ${s.fonts.body};

  .material-symbols-outlined {
    font-size: ${s.fontSizes.iconMedium} !important;
  }

  &:hover,
  &.active {
    background-color: ${s.colors.buttonHover};
  }
`,ct=u.h4`
  font-size: ${s.fontSizes.sm};
  font-weight: ${s.fontWeights.semiBold};
  color: ${s.colors.textDarker};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 1.5rem 0.5rem 0.5rem 0.5rem;

  &:first-of-type {
    margin-top: 0.5rem;
  }
`,lt=u.div`
  background-color: ${s.colors.backgroundLight};
  border: 1px solid ${s.colors.border};
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  margin-bottom: 1rem;
  width: 100%;

  & > div {
    border-bottom: 1px solid ${s.colors.border};
    &:last-child {
      border-bottom: none;
    }
  }
`,Ea=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`,Ia=u.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  user-select: none;
  text-align: left;
`,Pa=u.span`
  color: ${s.colors.text};
  font-size: ${s.fontSizes.base};
  font-weight: ${s.fontWeights.semiBold};
`,dn=u.span`
  color: ${s.colors.textDarker};
  font-size: ${s.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,La=u(dn)`
  color: ${s.colors.warningDark};
`,za=u.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,Ra=({isAvailable:e,isInstalled:t,isInstalling:o,onInstall:r})=>{let i,a;return t?(i=n.jsx(dn,{children:"The application is installed and available offline."}),a=n.jsx(he,{size:"sm",disabled:!0,"data-testid":"pwa-installed-button",children:"Installed"})):e?(i=n.jsx(dn,{children:"Install the app locally to access it offline without network connectivity."}),o?a=n.jsx(he,{size:"sm",disabled:!0,"data-testid":"pwa-installing-button",children:"Installing..."}):a=n.jsx(he,{size:"sm",onClick:r,"data-testid":"pwa-install-button",children:"Install App"})):(i=n.jsx(La,{children:"PWA installation is not supported by your browser or environment."}),a=n.jsx(he,{size:"sm",disabled:!0,"data-testid":"pwa-unavailable-button",children:"Unavailable"})),n.jsxs(Ea,{children:[n.jsxs(Ia,{children:[n.jsx(Pa,{children:"Offline App"}),i]}),n.jsx(za,{children:a})]})},Da=(e,t,o,r)=>{const i={config:e,...t&&t.length>0?{injections:t}:{},guiVersion:$t.version,ergogenVersion:yn("github:ergogen/ergogen#v4.3.0")},a=JSON.stringify(i);return ar.compressToEncodedURIComponent(a)},Aa=()=>new URLSearchParams(window.location.search).get("debug")!==null,Na=e=>{var o;const t=Aa();try{const r=ar.decompressFromEncodedURIComponent(e);if(!r)return console.error("[Share] DECODE_ERROR: Failed to decompress encoded string"),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. The encoded data could not be decompressed."};let i;try{i=JSON.parse(r)}catch(c){return console.error("[Share] DECODE_ERROR: Failed to parse decompressed JSON",{parseError:c,decompressedLength:r.length,decompressedPreview:r.substring(0,100)}),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. The decompressed data is not valid JSON."}}if(!i||typeof i!="object"||!("config"in i)||typeof i.config!="string")return console.error("[Share] VALIDATION_ERROR: Invalid object structure",{parsed:i,hasConfig:i&&typeof i=="object"&&"config"in i,configType:i&&typeof i=="object"&&"config"in i?typeof i.config:"N/A"}),{success:!1,error:"VALIDATION_ERROR",message:"The shared configuration link does not contain a valid configuration. The decoded data is missing required fields or has an invalid structure."};const a=i;return(!a.guiVersion||typeof a.guiVersion!="string")&&(a.guiVersion="0.9.0"),(!a.ergogenVersion||typeof a.ergogenVersion!="string")&&(a.ergogenVersion="github:ergogen/ergogen#v4.2.1"),"injections"in a&&a.injections!==void 0&&(!Array.isArray(a.injections)||!a.injections.every(c=>Array.isArray(c)&&c.length===3&&typeof c[0]=="string"&&typeof c[1]=="string"&&typeof c[2]=="string"))?(console.error("[Share] VALIDATION_ERROR: Invalid injections structure",{injections:a.injections,isArray:Array.isArray(a.injections)}),{success:!1,error:"VALIDATION_ERROR",message:"The shared configuration link contains invalid injections data. Injections must be an array of [type, name, content] tuples."}):(t&&console.log("[Share] DEBUG: Decoded configuration object",{configLength:a.config.length,hasInjections:a.injections!==void 0,injectionsCount:((o=a.injections)==null?void 0:o.length)??0,fullObject:a}),{success:!0,config:a})}catch(r){return console.error("[Share] DECODE_ERROR: Unexpected error during decoding",{error:r,errorMessage:r instanceof Error?r.message:String(r),errorStack:r instanceof Error?r.stack:void 0}),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. An unexpected error occurred while decoding."}}},Wa=e=>{const{config:t,injections:o,canonical:r}=e;let i=o;if(r&&o&&o.length>0){const f=Ur(r);i=Ua(o,f)}const a=i&&i.length>0?i:void 0,c=Da(t,a);return`${window.location.origin+window.location.pathname}#${c}`},Wr=()=>{const e=window.location.hash;if(!e||e.length<=1)return null;const t=e.substring(1);return Na(t)},Ur=e=>{const t=new Set,o=new Set,r=new Set;if(!e||typeof e!="object")return{footprints:t,templates:o,outlines:r};const i=e;if(i.pcbs&&typeof i.pcbs=="object"){for(const a of Object.values(i.pcbs))if(!(!a||typeof a!="object")&&(typeof a.template=="string"&&o.add(a.template),a.footprints&&typeof a.footprints=="object"))for(const c of Object.values(a.footprints))c&&typeof c.what=="string"&&t.add(c.what)}if(i.outlines&&typeof i.outlines=="object")for(const a of Object.values(i.outlines)){if(!a||typeof a!="object")continue;const c=Array.isArray(a)?a:Object.values(a);for(const l of c){const f=l;f&&typeof f.what=="string"&&r.add(f.what)}}return{footprints:t,templates:o,outlines:r}},Ua=(e,t)=>!e||e.length===0?[]:e.filter(o=>{const[r,i]=o;return r==="footprint"?t.footprints.has(i):r==="template"?t.templates.has(i):r==="outline"?t.outlines.has(i):!0}),Po=async(e,t,o,r)=>{try{await navigator.clipboard.writeText(e),t(!0),r==null||r(),o.current&&clearTimeout(o.current),o.current=setTimeout(()=>{t(!1)},2500)}catch(i){console.error("Failed to copy shareable URI to clipboard:",i);try{const a=document.createElement("textarea");a.value=e,a.style.position="fixed",a.style.opacity="0",document.body.appendChild(a),a.select();const c=document.execCommand("copy");if(document.body.removeChild(a),!c){console.error("Fallback copy method was rejected by the browser.");return}t(!0),r==null||r(),o.current&&clearTimeout(o.current),o.current=setTimeout(()=>{t(!1)},2500)}catch(a){console.error("Fallback copy method also failed:",a)}}},Or=({config:e,injections:t,onClose:o,"data-testid":r})=>{const i=cr.useMemo(()=>t||[],[t]),[a,c]=h.useState(1),[l,f]=h.useState(!0),[d,g]=h.useState(!1),[m,x]=h.useState(null),[y,j]=h.useState(""),[p,_]=h.useState([]),[$,k]=h.useState(!1),[L,D]=h.useState(!1),N=h.useRef(null),P=h.useRef(null);h.useEffect(()=>{if(!l||$||i.length===0||a!==1)return;let v=!0;g(!0),x(null);const O=bn();if(!O){x("Could not initialize background worker."),g(!1);return}return O.onmessage=F=>{var H;if(!v)return;const A=F.data;if(A.type==="success"){const ee=(H=A.results)==null?void 0:H.canonical,{footprints:Z,templates:T,outlines:B}=Ur(ee),U=i.map(([G,te,K])=>{let ie;return G==="footprint"?ie=Z.has(te):G==="template"?ie=T.has(te):G==="outline"?ie=B.has(te):ie=!0,{type:G,name:te,content:K,checked:ie,isEligible:ie}}).filter(G=>G.isEligible).map(({type:G,name:te,content:K,checked:ie})=>({type:G,name:te,content:K,checked:ie}));_(U),k(!0)}else A.type==="error"&&x(A.error||"Failed to analyze configuration.");g(!1),O.terminate()},O.onerror=()=>{v&&(x("Worker encountered an error during analysis."),g(!1),O.terminate())},O.postMessage({type:"generate",inputConfig:e,injectionInput:i,requestId:`share-analysis-${Date.now()}`,options:{debug:!0}}),()=>{v=!1,O.terminate()}},[l,$,i,e,a]);const I=h.useRef(0);I.current=l?p.filter(v=>v.checked).length:0;const z=h.useCallback(v=>{M("share_link_copied",{has_injections:I.current>0,injections_count:I.current,source:v})},[]);h.useEffect(()=>{a===2&&y&&Po(y,D,P,()=>{z("auto")})},[y,a,z]),h.useEffect(()=>{const v=O=>{O.key==="Escape"&&o()};return window.addEventListener("keydown",v),()=>{window.removeEventListener("keydown",v)}},[o]),h.useEffect(()=>{a===2&&N.current&&(N.current.focus(),N.current.select())},[a]),h.useEffect(()=>{const v=P;return()=>{v.current&&clearTimeout(v.current)}},[]);const W=v=>{_(O=>O.map((F,A)=>A===v?{...F,checked:!F.checked}:F))},w=()=>{const v=l?p.filter(A=>A.checked):[],O=v.length>0?v.map(A=>[A.type,A.name,A.content]):void 0,F=Wa({config:e,injections:O});j(F),c(2)},E=()=>{Po(y,D,P,()=>{z("button")})};return n.jsx(Oa,{"data-testid":r,onClick:v=>{v.target===v.currentTarget&&o()},children:n.jsxs(Fa,{"data-testid":r&&`${r}-box`,onClick:v=>v.stopPropagation(),children:[n.jsx(Ma,{onClick:o,"data-testid":r&&`${r}-close`,"aria-label":"Close dialog",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})}),a===1?n.jsxs(n.Fragment,{children:[n.jsx(Lo,{children:"Share Configuration"}),n.jsx(zo,{children:"Configure what content should be included when sharing your keyboard design."}),n.jsx(Ba,{children:n.jsxs(Ta,{htmlFor:"include-libraries-toggle",children:[n.jsx(Ga,{id:"include-libraries-toggle",type:"checkbox",checked:l,onChange:v=>{const O=v.target.checked;f(O),O||(g(!1),x(null))},"aria-label":"Include custom libraries"}),n.jsx(Ha,{$checked:l}),n.jsx("span",{children:"Include custom libraries"})]})}),l&&n.jsxs(n.Fragment,{children:[d&&n.jsxs(Ka,{children:[n.jsx(Va,{}),n.jsx("span",{children:"Analyzing configuration..."})]}),m&&n.jsx(qa,{children:m}),!d&&!m&&i.length===0&&n.jsx(Ro,{children:"No custom libraries loaded."}),!d&&!m&&i.length>0&&p.length===0&&n.jsx(Ro,{children:"No custom footprints or libraries are used in this configuration."}),!d&&!m&&p.length>0&&n.jsx(Ja,{children:p.map((v,O)=>n.jsxs(Ya,{children:[n.jsx(Xa,{id:`injection-${v.name}`,type:"checkbox",checked:v.checked,onChange:()=>W(O),"aria-label":v.name}),n.jsx(Qa,{$type:v.type,children:v.type}),n.jsx(Za,{htmlFor:`injection-${v.name}`,children:v.name})]},`${v.type}-${v.name}`))})]}),n.jsx(Do,{children:n.jsx(ec,{onClick:w,disabled:d,children:"Share"})})]}):n.jsxs(n.Fragment,{children:[n.jsx(Lo,{children:"Shareable Configuration Link"}),n.jsx(zo,{children:"Share this link with others to let them view and use your keyboard configuration, including all of your custom footprints."}),n.jsxs(tc,{children:[n.jsx(nc,{ref:N,type:"text",value:y,readOnly:!0,"data-testid":r&&`${r}-input`,"aria-label":"Share link"}),n.jsx(Do,{children:n.jsxs(oc,{onClick:E,"data-testid":r&&`${r}-copy`,"aria-label":L?"Link copied":"Copy link",children:[n.jsx("span",{className:"material-symbols-outlined",children:L?"check":"content_copy"}),L?"Link copied":"Copy link"]})})]})]})]})})},Oa=u.div`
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
`,Fa=u.div`
  background-color: ${s.colors.backgroundLight};
  border: 1px solid ${s.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 600px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  position: relative;
`,Ma=u.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: none;
  border: none;
  color: ${s.colors.textDark};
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
    font-size: ${s.fontSizes.iconLarge};
  }

  &:hover {
    background-color: ${s.colors.buttonHover};
    color: ${s.colors.text};
  }
`,Lo=u.h2`
  margin: 0 0 1rem 0;
  font-size: ${s.fontSizes.h3};
  color: ${s.colors.text};
  padding-right: 3rem;
`,zo=u.p`
  margin: 0 0 1.5rem 0;
  font-size: ${s.fontSizes.base};
  color: ${s.colors.textDark};
  line-height: 1.5;
`,Ba=u.div`
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
`,Ta=u.label`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  user-select: none;
  font-family: ${s.fonts.body};
  font-size: ${s.fontSizes.base};
  color: ${s.colors.text};
`,Ga=u.input`
  opacity: 0;
  width: 0;
  height: 0;
  position: absolute;
`,Ha=u.span`
  position: relative;
  display: inline-block;
  width: 44px;
  height: 22px;
  background-color: ${e=>e.$checked?s.colors.accent:s.colors.backgroundLighter};
  border: 1px solid ${s.colors.border};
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
    background-color: ${s.colors.white};
    border-radius: 50%;
    transition: transform 0.2s ease;
    transform: ${e=>e.$checked?"translateX(22px)":"translateX(0)"};
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
  }
`,Ka=u.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 1.5rem 0;
  color: ${s.colors.textDark};
`,Va=u.div`
  width: 20px;
  height: 20px;
  border: 2px solid ${s.colors.border};
  border-top: 2px solid ${s.colors.accent};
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
`,qa=u.p`
  color: ${s.colors.error};
  font-size: ${s.fontSizes.sm};
  margin: 1rem 0;
  padding: 0.75rem;
  background-color: ${s.colors.errorDark}22;
  border: 1px solid ${s.colors.error};
  border-radius: 6px;
`,Ro=u.p`
  color: ${s.colors.textDarker};
  font-size: ${s.fontSizes.sm};
  margin: 1rem 0;
  font-style: italic;
`,Ja=u.div`
  max-height: 200px;
  overflow-y: auto;
  border: 1px solid ${s.colors.border};
  border-radius: 6px;
  background-color: ${s.colors.backgroundLighter};
  margin: 1rem 0 1.5rem 0;
  padding: 0.5rem;
`,Ya=u.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem;
  border-radius: 4px;
  transition: background-color 0.15s ease;

  &:hover {
    background-color: ${s.colors.backgroundLight};
  }
`,Xa=u.input`
  cursor: pointer;
  width: 16px;
  height: 16px;
  accent-color: ${s.colors.accent};
`,Za=u.label`
  cursor: pointer;
  flex: 1;
  color: ${s.colors.text};
  font-size: ${s.fontSizes.sm};
  user-select: none;
`,Qa=u.span`
  font-size: ${s.fontSizes.xs};
  font-weight: ${s.fontWeights.bold};
  padding: 2px 6px;
  border-radius: 4px;
  text-transform: uppercase;
  color: ${s.colors.white};
  background-color: ${e=>{switch(e.$type){case"footprint":return"#007bff";case"outline":return"#e83e8c";case"template":return"#fd7e14";default:return s.colors.border}}};
`,ec=u.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  background-color: ${s.colors.accent};
  border: none;
  border-radius: 6px;
  padding: 0.75rem 1.5rem;
  color: ${s.colors.white};
  font-family: ${s.fonts.body};
  font-size: ${s.fontSizes.base};
  font-weight: ${s.fontWeights.semiBold};
  cursor: pointer;
  transition:
    background-color 0.15s ease-in-out,
    transform 0.15s ease-in-out;
  margin-top: 1rem;

  &:hover {
    background-color: ${s.colors.accentDark};
  }

  &:active {
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,tc=u.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: stretch;
`,Do=u.div`
  display: flex;
  justify-content: center;
  width: 100%;

  @media (min-width: 500px) {
    width: auto;
  }
`,nc=u.input`
  flex: 1;
  background-color: ${s.colors.backgroundLighter};
  border: 1px solid ${s.colors.border};
  border-radius: 6px;
  padding: 0.75rem 1rem;
  color: ${s.colors.text};
  font-family: ${s.fonts.body};
  font-size: ${s.fontSizes.base};
  outline: none;
  transition: border-color 0.15s ease-in-out;

  &:focus {
    border-color: ${s.colors.accent};
  }

  &::selection {
    background-color: ${s.colors.accent};
    color: ${s.colors.white};
  }
`,oc=u.button`
  white-space: nowrap;
  flex-shrink: 0;
  width: 125px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  background-color: ${s.colors.accent};
  border: none;
  border-radius: 6px;
  padding: 0.75rem 1rem;
  color: ${s.colors.white};
  font-family: ${s.fonts.body};
  font-size: ${s.fontSizes.base};
  cursor: pointer;
  transition:
    background-color 0.15s ease-in-out,
    transform 0.15s ease-in-out;

  .material-symbols-outlined {
    font-size: ${s.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${s.colors.accentDark};
  }

  &:active {
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,rc=e=>e.replace(/[/\\?%*:|"<>]/g,"_")||"Untitled",Ao=(e,t)=>{const o=rc(t);let r=o,i=1;for(;e.has(r);)r=`${o}_${i}`,i++;return e.add(r),r},un=(e,t)=>{const o=new Map;for(const r of t){const[i,a,c]=r;let l="footprints";i==="outline"?l="outlines":i==="template"&&(l="templates");const f=e.folder(l);if(f){const d=a.split("/"),g=d.pop();let m=f,x=l;for(const y of d){const j=`${x}/${y}`;let p=o.get(j);p||(p=m.folder(y)||m,o.set(j,p)),m=p,x=j}g&&m.file(`${g}.js`,c)}}},Fr=(e,t,o,r,i)=>{var a;if((a=o.demo)!=null&&a.svg&&e.file("demo.svg",o.demo.svg),o.outlines){let c=null;for(const[l,f]of Object.entries(o.outlines))(r||!l.startsWith("_"))&&(f.dxf||f.svg)&&(c||(c=e.folder("outlines")),c&&(f.dxf&&c.file(`${l}.dxf`,f.dxf),f.svg&&c.file(`${l}.svg`,f.svg)))}if(o.pcbs&&Object.keys(o.pcbs).length>0){const c=e.folder("pcbs");if(c)for(const[l,f]of Object.entries(o.pcbs)){const d=l.endsWith(".kicad_pcb")?l:`${l}.kicad_pcb`;c.file(d,f)}}if(o.cases){let c=null;for(const[l,f]of Object.entries(o.cases)){const d=!!f.jscad,g=i&&!!f.stl;(d||g)&&(c||(c=e.folder("cases")),c&&(f.jscad&&c.file(`${l}.jscad`,f.jscad),g&&f.stl&&c.file(`${l}.stl`,f.stl)))}}if(r){const c=e.folder("debug");if(c){c.file("raw.txt",t);for(const[l,f]of Object.entries(o))["canonical","points","units"].includes(l)&&c.file(`${l}.yaml`,JSON.stringify(f,null,2))}}},pn=async(e,t)=>{const o=await e.generateAsync({type:"blob",compression:"DEFLATE",compressionOptions:{level:9}}),r=new Date().toISOString().replace(/[:.]/g,"-").split("T")[0];si.saveAs(o,`${t}-${r}.zip`)},Mr=async(e,t,o,r,i)=>{const a=new wn;a.file("config.yaml",t);const c=a.folder("outputs");c&&Fr(c,t,e,r,i),o&&o.length>0&&un(a,o),await pn(a,"ergogen")},ic=u.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${s.colors.accentSecondary};
  border-radius: 6px;
  padding: 0 0.5em;
  margin-left: 1em;
  font-family: ${s.fonts.body};
  font-size: ${s.fontSizes.bodySmall};
  height: 1.7em;
  min-width: 2.2em;
  color: ${s.colors.white};
  box-sizing: border-box;
  user-select: none;
`;function sc(){return n.jsx(n.Fragment,{children:n.jsxs("span",{children:[Nr()?"⌘":"Ctrl"," ⏎"]})})}const ac=u.div`
  width: 100%;
  height: 3em;
  display: none;
  align-items: center;
  border-bottom: 1px solid ${s.colors.border};
  flex-direction: row;
  gap: 10px;
  padding: 0 1rem;
  flex-shrink: 0;

  @media (max-width: 639px) {
    display: flex;
    padding: 0 0.5rem;
  }
`,cc=u.div`
  flex-grow: 1;
`,No=u(Ue)`
  display: none;

  @media (max-width: 475px) {
    display: flex;
  }
`,lc=u.button`
  background-color: ${s.colors.accentSecondary};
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
  font-family: ${s.fonts.body};
  padding: 8px 12px !important;

  .material-symbols-outlined {
    font-size: ${s.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${s.colors.accentDark};
  }
`,Wo=u.div`
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  width: 100%;
  flex-grow: 1;
`,dc=u.div`
  display: flex;
  gap: 10px;
  align-items: stretch;
  padding: 10px;

  @media (max-width: 639px) {
    display: none;
  }
`,uc=u.div`
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  height: 100%;
  overflow: hidden;
  padding: 0;
`,Uo=u(ua)`
  height: 100%;
`,pc=u.div`
  height: 100%;
  overflow-y: auto;
`,hc=u($s)`
  position: relative;
  flex-grow: 1;
  min-height: 0;
`,fc=u.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
`,gc=u.div`
  height: 100%;
  overflow-y: auto;
  padding: 0.5rem;

  @media (min-width: 640px) {
    padding: 1rem;
  }
`,mc=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (min-width: 640px) {
    display: none;
  }
`,wc=u.button`
  background: none;
  border: none;
  color: ${s.colors.textDark};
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
    font-size: ${s.fontSizes.iconLarge};
  }

  &:hover {
    background-color: ${s.colors.buttonHover};
    color: ${s.colors.text};
  }

  @media (min-width: 640px) {
    display: none;
  }
`,Oo=u.div`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100%;
  display: flex;
  flex-direction: row;

  @media (max-width: 639px) {
    width: ${e=>e.$fullWidth?"100%":"auto"};
  }
`,Fo=u.div`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100%;
`,bc=u.div`
  display: flex;
  height: 100%;
  min-height: 0;
  width: 100%;
`,xc=({pwaState:e})=>{const t=()=>Math.max(200,window.innerWidth*.33),o=()=>Math.max(150,window.innerWidth*.15),r=()=>Math.max(350,window.innerWidth*.15),[i,a]=h.useState({key:"demo.svg",extension:"svg",content:""}),[c,l]=h.useState(!1),f=w=>{a(w),p!=null&&p.showConfig||p==null||p.setShowDownloads(!1)},[d,g]=h.useState({key:-1,type:"",name:"",content:""}),[m,x]=h.useState(!1),[y,j]=h.useState(window.innerWidth<=639),p=ve(),_=!0;h.useEffect(()=>{const w=()=>{j(window.innerWidth<=639)};return window.addEventListener("resize",w),()=>window.removeEventListener("resize",w)},[]),ai(Nr()?"meta+enter":"ctrl+enter",w=>{var E,v;(v=(E=w==null?void 0:w.target)==null?void 0:E.closest)!=null&&v.call(E,".monaco-editor")||p&&(M("shortcut_used",{action:"generate"}),p.generateNow(cn(p),p.injectionInput,{pointsonly:!1,isManual:!0}))},{enableOnFormTags:!0,preventDefault:!0,ignoreEventWhen:w=>{var E,v;return!!((v=(E=w.target)==null?void 0:E.closest)!=null&&v.call(E,".monaco-editor"))}}),h.useEffect(()=>{if(d.key===-1||d.name===""||d.content==="")return;const w=[d.type,d.name,d.content];let E=[];Array.isArray(p==null?void 0:p.injectionInput)&&(E=[...p.injectionInput]);const v=E.length;if(v===0||v===d.key)E.push(w),g({...d,key:v});else{const O=E[d.key];if(O[0]===d.type&&O[1]===d.name&&O[2]===d.content)return;E=E.map((F,A)=>A===d.key?w:F)}p==null||p.setInjectionInput(E)},[p,d]);const $=cn(p),k=wa(p==null?void 0:p.results,i.key,i.extension,$),L=h.useRef(null),D=!!(p!=null&&p.results);if(h.useEffect(()=>{if(!D){L.current=null;return}if(!k.key||!k.extension)return;const w=`${k.key}|${k.extension}`;L.current!==w&&(L.current=w,M("preview_loaded",{preview_type:k.extension,preview_kind:ma(k.key)}))},[k.key,k.extension,D]),!p)return null;const N=w=>{const E={...d,name:w.target.value};g(E)},P=w=>{if(!Array.isArray(p==null?void 0:p.injectionInput))return;M("injection_deleted",{injection_type:yr(w.type)});const E=[...p.injectionInput].filter((v,O)=>O!==w.key);if(p.setInjectionInput(E),d.key===w.key)g({key:-1,type:"",name:"",content:""});else if(d.key>=w.key){const v={...d,key:d.key-1};g(v)}},I=()=>{var O;const w=((O=p.getRealtimeConfigInput)==null?void 0:O.call(p))??p.configInput;if(w===void 0)return;M("download_button_clicked",{download_type:"yaml",source:"editor"});const E=document.createElement("a"),v=new Blob([w],{type:"text/yaml"});E.href=URL.createObjectURL(v),E.download="config.yaml",document.body.appendChild(E),E.click(),URL.revokeObjectURL(E.href),document.body.removeChild(E)},z=()=>{var w,E;$&&(M("share_button_clicked",{has_injections:!!((w=p.injectionInput)!=null&&w.length),injections_count:((E=p.injectionInput)==null?void 0:E.length)||0,source:"subheader"}),l(!0))},W=()=>{var w,E,v;!p.results||!$||p.isGenerating||p.isJscadConverting||(M("archive_single_downloaded",{has_injections:!!((w=p.injectionInput)!=null&&w.length),injections_count:((E=p.injectionInput)==null?void 0:E.length)||0,stored_configs_count:((v=p.configs)==null?void 0:v.length)||0,source:"subheader"}),Mr(p.results,$,p.injectionInput,p.debug,p.stlPreview))};return n.jsxs(n.Fragment,{children:[c&&n.jsx(Or,{config:$,injections:p.injectionInput||[],onClose:()=>l(!1)}),n.jsxs(uc,{children:[!p.showSettings&&n.jsxs(ac,{children:[n.jsx(Ue,{className:p.showConfig?"active":"",onClick:()=>p.setShowConfig(!0),"aria-label":"Show configuration panel","data-testid":"mobile-config-button",children:"Config"}),n.jsx(Ue,{className:p.showConfig?"":"active",onClick:()=>p.setShowConfig(!1),"aria-label":"Show outputs panel","data-testid":"mobile-outputs-button",children:"Outputs"}),n.jsx(cc,{}),p.showConfig&&n.jsxs(n.Fragment,{children:[n.jsx(lc,{onClick:()=>p.generateNow($,p.injectionInput,{pointsonly:!1,isManual:!0}),"aria-label":"Generate configuration","data-testid":"mobile-generate-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"refresh"})}),n.jsx(No,{onClick:z,disabled:!$,"aria-label":"Share configuration","data-testid":"mobile-share-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"share"})}),n.jsx(Ue,{onClick:I,"aria-label":"Download configuration","data-testid":"mobile-download-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]}),!p.showConfig&&n.jsxs(n.Fragment,{children:[n.jsx(No,{onClick:W,disabled:p.isGenerating||p.isJscadConverting,"aria-label":"Download archive of all generated files","data-testid":"mobile-download-outputs-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"archive"})}),n.jsx(Ue,{onClick:()=>p.setShowDownloads(!p.showDownloads),"aria-label":p.showDownloads?"Hide downloads panel":"Show downloads panel","data-testid":"mobile-downloads-toggle-button",children:n.jsx("span",{className:"material-symbols-outlined",children:p.showDownloads?"expand_content":"collapse_content"})})]})]}),n.jsx(bc,{children:p.showSettings?n.jsxs(n.Fragment,{children:[n.jsx(Vt,{initialWidth:r(),minWidth:150,maxWidth:"70%",side:"left","data-testid":"settings-panel",style:{display:m&&y?"none":void 0},children:n.jsxs(gc,{children:[n.jsxs(fc,{children:[n.jsx(ct,{children:"General"}),n.jsxs(lt,{children:[n.jsx(Ne,{optionId:"autogen",label:"Auto-generate",description:"Automatically generate new outputs and update previews on changes.",setSelected:p.setAutoGen,checked:p.autoGen,"aria-label":"Enable auto-generate"}),n.jsx(Ne,{optionId:"autogen3d",label:"Auto-generate PCB & 3D",description:"Build 3D models and PCB files during generation (can be slow).",setSelected:p.setAutoGen3D,checked:p.autoGen3D,"aria-label":"Enable auto-generate PCB and 3D (slow)"}),n.jsx(Ne,{optionId:"debug",label:"Debug",description:"Include debug files in the outputs.",setSelected:p.setDebug,checked:p.debug,"aria-label":"Enable debug mode"})]}),n.jsx(ct,{children:"Previews (Experimental)"}),n.jsxs(lt,{children:[n.jsx(Ne,{optionId:"kicanvasPreview",label:"KiCad Preview",description:"Render interactive PCB layouts using KiCanvas.",setSelected:p.setKicanvasPreview,checked:p.kicanvasPreview,"aria-label":"Enable KiCad preview (experimental)"}),n.jsx(Ne,{optionId:"stlPreview",label:"STL Preview",description:"Render 3D preview of generated cases.",setSelected:p.setStlPreview,checked:p.stlPreview,"aria-label":"Enable STL preview (experimental)"})]}),n.jsx(ct,{children:"Privacy"}),n.jsx(lt,{children:n.jsx(Ne,{optionId:"sendUsageMetrics",label:"Send Usage Metrics",description:_?"Help improve Ergogen Web UI by sharing anonymous usage statistics.":"Unavailable: this copy of Ergogen Web UI was built without an analytics tag ID, so no usage statistics are sent.",setSelected:p.setSendUsageMetrics,checked:_&&p.sendUsageMetrics,disabled:!_,"aria-label":"Send usage metrics"})}),e&&n.jsxs(n.Fragment,{children:[n.jsx(ct,{children:"Offline"}),n.jsx(lt,{children:n.jsx(Ra,{isAvailable:e.isAvailable,isInstalled:e.isInstalled,isInstalling:e.isInstalling,onInstall:e.onInstall})})]})]}),n.jsx(ra,{setInjectionToEdit:g,deleteInjection:P,injectionToEdit:d,onInjectionSelect:()=>x(!0),"data-testid":"injections-container"})]})}),n.jsx(Oo,{$fullWidth:m&&y,children:n.jsxs(Wo,{children:[y&&n.jsxs(mc,{children:[n.jsxs(wt,{as:"h4",style:{marginTop:0},children:[d.type?d.type.charAt(0).toUpperCase()+d.type.slice(1):"Footprint"," ","name"]}),n.jsx(wc,{onClick:()=>{x(!1),g({key:-1,type:"",name:"",content:""})},"aria-label":"Close editor","data-testid":"mobile-editor-close",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),!y&&n.jsxs(wt,{as:"h4",children:[d.type?d.type.charAt(0).toUpperCase()+d.type.slice(1):"Footprint"," ","name"]}),n.jsx(ba,{value:d.name,onChange:N,disabled:d.key===-1,"aria-label":`${d.type?d.type.charAt(0).toUpperCase()+d.type.slice(1):"Footprint"} name`,"data-testid":"footprint-name-input"}),n.jsxs(wt,{as:"h4",children:[d.type?d.type.charAt(0).toUpperCase()+d.type.slice(1):"Footprint"," ","code"]}),n.jsx(Cs,{injection:d,setInjection:g,options:{readOnly:d.key===-1}})]})})]}):n.jsxs(n.Fragment,{children:[p.showConfig&&n.jsx(Vt,{initialWidth:t(),minWidth:250,maxWidth:"60%",side:"left","data-testid":"config-panel",children:n.jsxs(Wo,{children:[n.jsx(hc,{"data-testid":"config-editor"}),n.jsxs(dc,{children:[n.jsx(Ze,{onClick:()=>p.generateNow($,p.injectionInput,{pointsonly:!1,isManual:!0}),"aria-label":"Generate configuration","data-testid":"generate-button",children:n.jsxs("span",{style:{display:"flex",alignItems:"center",width:"100%",justifyContent:"center"},children:[n.jsx("span",{children:"Generate"}),n.jsx(ic,{children:sc()})]})}),n.jsx(Ue,{onClick:I,"aria-label":"Download configuration","data-testid":"download-config-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]})]})}),n.jsx(Oo,{$fullWidth:!p.showConfig,children:p.showDownloads?n.jsxs(n.Fragment,{children:[n.jsx(Fo,{children:n.jsx(Uo,{"data-testid":`${k.key}-file-preview`,previewExtension:k.extension,previewKey:`${k.key}-${p.resultsVersion}`,previewContent:k.content})}),n.jsx(Vt,{initialWidth:o(),minWidth:105,maxWidth:"30%",side:"right","data-testid":"downloads-panel",children:n.jsx(pc,{children:n.jsx(Us,{setPreview:f,previewKey:k.key,"data-testid":"downloads-container"})})})]}):n.jsx(Fo,{children:n.jsx(Uo,{"data-testid":`${k.key}-file-preview`,previewExtension:k.extension,previewKey:`${k.key}-${p.resultsVersion}`,previewContent:k.content})})})]})})]})]})},Br=e=>`meta:
  engine: ${e}
units:
points:
  zones:
    matrix:
outlines:
pcbs:
cases:
`,hn={label:"Empty YAML configuration",author:"ceoloide",value:Br("4.3.0")},yc={label:"Absolem",author:"MrZealot",value:`meta:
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
    distance: 223.7529778`},kc={label:"Atreus",author:"MrZealot",value:`meta:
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
`},_c={label:"A. Dux",author:"tapioki",value:`meta:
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
`},vc={label:"Corney Island",author:"ceoloide",value:`meta:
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
          rotate: 90`},jc={label:"Wubbo",author:"cache.works",value:`meta:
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
`},$c={label:"Sweep-like",author:"jcmkk3",value:`meta:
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
`},Cc={label:"Reviung41",author:"jcmkk3",value:`meta:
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
`},Sc={label:"Tiny20",author:"enzocoralc",value:`meta:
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
`},Ec={label:"Alpha",author:"jcmkk3",value:`meta:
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
`},Ic={label:"Plank",author:"cache.works",value:`meta:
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
`},Pc={label:"Curly-45",author:"peterjc",value:`meta:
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
`},Lc={label:"Briefs 56",author:"ceoloide",value:`# Inspired by the Dygma Sonsei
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
`},zc={label:"Willy 50",author:"ceoloide",value:`# Inspired by the Keychron Orca Echo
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
`},Rc=[hn],Dc=[yc,kc],Ac=[_c,vc,$c,Cc,Sc],Nc=[jc,Ec,Ic,Pc,Lc,zc],Wc=[{label:"Empty configurations",options:Rc},{label:"Simple (points only)",options:Dc},{label:"Complete (with pcb)",options:Ac},{label:"Miscellaneous",options:Nc}],Uc=e=>{var r;const t=ge.load(e.value),o=((r=t==null?void 0:t.meta)==null?void 0:r.engine)??(t==null?void 0:t["meta.engine"]);return o===null?void 0:o},Tr=(e,t=nt())=>{const o=Uc(e);return o===void 0?!0:typeof o=="string"&&Ni(t,o)},Oc=(e=nt())=>Wc.map(t=>({...t,options:t.options.filter(o=>Tr(o,e))})).filter(t=>t.options.length>0),Fc=e=>Tr(hn,e)?hn.value:Br(e),Mc=async e=>new Promise((t,o)=>{const r=new FileReader;r.onload=i=>{var a;(a=i.target)!=null&&a.result&&typeof i.target.result=="string"?t(i.target.result):o(new Error("Failed to read file as text"))},r.onerror=()=>o(new Error("Failed to read file")),r.readAsText(e)}),Bc=async e=>{const o=e.name.toLowerCase().split(".").pop(),r=o==="zip"||o==="ekb";if(rn(e.size,r),o==="yaml"||o==="yml"||o==="json")return{config:await Mc(e),footprints:[],outlines:[],templates:[]};if(r){const i=await e.arrayBuffer(),a=await Bi(i),c=a.injections.filter(d=>d.type==="footprint").map(d=>({name:d.name,content:d.content})),l=a.injections.filter(d=>d.type==="outline").map(d=>({name:d.name,content:d.content})),f=a.injections.filter(d=>d.type==="template").map(d=>({name:d.name,content:d.content}));return{config:a.config,footprints:c,outlines:l,templates:f}}else throw new Error("Unsupported file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb")},fn=()=>n.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",fill:"currentColor",className:"bi bi-github",viewBox:"0 0 98 96",children:n.jsx("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z",fill:"currentColor"})}),Mo=()=>n.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 4.2333332 4.2333335",version:"1.1",fill:"currentColor",children:[n.jsxs("defs",{children:[n.jsxs("linearGradient",{id:"linearGradient6924-6",children:[n.jsx("stop",{style:{stopColor:"#ffffff",stopOpacity:0},offset:"0"}),n.jsx("stop",{offset:"0.49517274",style:{stopColor:"#ffffff",stopOpacity:.3}}),n.jsx("stop",{style:{stopColor:"#ffffff",stopOpacity:.3},offset:"1"})]}),n.jsx("linearGradient",{id:"linearGradient6918-3",x1:"42519.285",y1:"-7078.7891",x2:"42575.336",y2:"-6966.9307",gradientUnits:"userSpaceOnUse",href:"#linearGradient6924-6"})]}),n.jsxs("g",{transform:"matrix(0.06551432,0,0,0.06551432,-2.232417,-1.431776)",children:[n.jsx("path",{id:"path6733-5",style:{fontVariationSettings:"normal",opacity:1,vectorEffect:"none",fill:"url(#linearGradient6918-3)",fillOpacity:1,stroke:"none",strokeWidth:3.67846,strokeLinecap:"butt",strokeLinejoin:"miter",strokeMiterlimit:2,strokeDashoffset:0,strokeOpacity:1,paintOrder:"stroke markers fill",stopColor:"#000000",stopOpacity:1},d:"m 42519.285,-7078.7891 a 0.76086879,0.56791688 0 0 0 -0.738,0.6739 l 33.586,125.8886 a 87.182358,87.182358 0 0 0 39.381,-33.7636 l -71.565,-92.5196 a 0.76086879,0.56791688 0 0 0 -0.664,-0.2793 z",transform:"matrix(0.37058478,0,0,0.37058478,-15690.065,2662.0533)"}),n.jsx("path",{id:"path360787",style:{opacity:1,fill:"#ffffff",fillOpacity:1,strokeWidth:17.0055,paintOrder:"markers fill stroke",stopColor:"#000000"},d:"m 11249.461,-1883.6961 c -12.74,0 -23.067,10.3275 -23.067,23.0671 0,4.3335 1.22,8.5795 3.522,12.2514 l 19.232,-24.8636 c 0.138,-0.1796 0.486,-0.1796 0.624,0 l 19.233,24.8646 c 2.302,-3.6721 3.523,-7.9185 3.523,-12.2524 0,-12.7396 -10.327,-23.0671 -23.067,-23.0671 z",transform:"matrix(1.4006354,0,0,1.4006354,-15690.065,2662.0533)"})]})]}),Bo=()=>n.jsx("svg",{width:"16",height:"16",viewBox:"0 0 212 212",fill:"none",stroke:"currentColor",children:n.jsxs("g",{transform:"translate(6,6)",children:[n.jsx("path",{d:"M58 168 v-98 a50 50 0 0 1 50-50 h20",strokeWidth:"25"}),n.jsx("path",{d:"M58 168 v-30 a50 50 0 0 1 50-50 h20",strokeWidth:"25"}),n.jsx("circle",{cx:"142",cy:"20",r:"18",strokeWidth:"15"}),n.jsx("circle",{cx:"142",cy:"88",r:"18",strokeWidth:"15"}),n.jsx("circle",{cx:"58",cy:"180",r:"18",strokeWidth:"15"})]})}),gn=u.div`
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top: 3px solid ${s.colors.accent};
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
`,Tc=u.div`
  background-color: ${s.colors.background};
  color: ${s.colors.white};
  flex-grow: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  position: relative;
  transition: border-color 0.2s ease;

  ${e=>e.$isDragging&&`
    border: 3px dashed ${s.colors.accent};
    border-radius: 8px;
  `}
`,Gc=u.div`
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
`,Hc=u.div`
  background-color: ${s.colors.backgroundLight};
  border: 3px dashed ${s.colors.accent};
  border-radius: 8px;
  padding: 2rem;
  font-size: ${s.fontSizes.h3};
  color: ${s.colors.text};
  text-align: center;
`,Kc=u.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;

  @media (max-width: 640px) {
    padding: 1rem 0.5rem;
  }
`,Vc=u.h1`
  font-size: ${s.fontSizes.h1};
  text-align: center;
  margin-bottom: 1rem;
`,qc=u.p`
  font-size: ${s.fontSizes.lg};
  text-align: center;
  margin-bottom: 3rem;
  color: ${s.colors.textDark};
`,Jc=u.div`
  display: flex;
  gap: 2rem;
  margin-bottom: 3rem;
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: 900px) {
    flex-direction: column;
    gap: 1.5rem;
  }
`,qt=u.div`
  background-color: ${s.colors.backgroundLight};
  padding: 2rem;
  border-radius: 8px;
  border: 1px solid ${s.colors.border};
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
    color: ${s.colors.textDarker};
    margin-bottom: 1.5rem;
    flex-grow: 1;
  }
`,Yc=u.div`
  display: flex;
  gap: 0.5rem;
  width: 100%;
  min-width: 0;

  button {
    flex-shrink: 0;
  }
`,Xc=u.div`
  display: flex;
  align-items: stretch;
  flex: 1;
  min-width: 0;
  background-color: ${s.colors.backgroundLighter};
  border: 1px solid ${s.colors.border};
  border-radius: 6px;
  box-sizing: border-box;
  transition: border-color 0.15s ease-in-out;

  &:focus-within {
    border-color: ${s.colors.accent};
  }
`,Zc=u.div`
  position: relative;
  display: flex;
  align-items: center;
  flex-shrink: 0;
  user-select: none;
`,Qc=u.button`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  background: transparent;
  border: none;
  padding: 0 0.5rem 0 0.75rem;
  cursor: pointer;
  height: 100%;
  color: ${s.colors.white};

  transition: background-color 0.15s ease-in-out;
  border-top-left-radius: 5px;
  border-bottom-left-radius: 5px;

  &:hover {
    background-color: ${s.colors.buttonHover};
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
    color: ${s.colors.textDarker};
    display: block;
    margin-right: -0.15rem;
  }
`,el=u.div`
  width: 1px;
  background-color: ${s.colors.border};
  margin: 0.75rem 0;
  flex-shrink: 0;
`,tl=u.input`
  flex: 1;
  min-width: 0;
  background: transparent;
  border: none;
  padding: 1rem 1rem 1rem 0.5rem;
  color: ${s.colors.text};
  font-family: ${s.fonts.body};
  font-size: ${s.fontSizes.base};
  outline: none;

  &::selection {
    background-color: ${s.colors.accent};
    color: ${s.colors.white};
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
`,nl=u.div`
  position: absolute;
  top: 105%;
  left: 0;
  background-color: ${s.colors.backgroundLight};
  border: 1px solid ${s.colors.border};
  border-radius: 6px;
  padding: 0.25rem 0;
  min-width: 130px;
  z-index: 105;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
`,Jt=u.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 0.75rem;
  font-size: ${s.fontSizes.bodySmall};
  color: ${({$active:e})=>e?s.colors.white:s.colors.textDark};
  background-color: ${({$active:e})=>e?s.colors.accent:"transparent"};
  cursor: pointer;

  &:hover {
    background-color: ${({$active:e})=>e?s.colors.accent:s.colors.backgroundLighter};
    color: ${s.colors.white};
  }

  svg {
    width: 16px;
    height: 16px;
    color: currentColor;
    display: block;
  }
`,ol=u(he)`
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

  ${gn} {
    margin-right: 0;
  }
`,rl=u.input`
  display: none;
`,To=u.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
`,Go=u.div`
  background-color: ${s.colors.backgroundLight};
  border-radius: 8px;
  border: 1px solid ${s.colors.border};
  cursor: pointer;
  transition:
    transform 0.2s,
    box-shadow 0.2s;
  overflow: hidden;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  }
`,il=u.img`
  width: 100%;
  height: 150px;
  object-fit: contain;
  padding: 8px;
  box-sizing: border-box;
  background-color: ${s.colors.backgroundLighter};
`,Ho=u.div`
  padding: 1rem;
  font-weight: ${s.fontWeights.semiBold};
  text-align: center;
`,sl=u.div`
  width: 100%;
  height: 150px;
  padding: 8px;
  box-sizing: border-box;
  background-color: ${s.colors.backgroundLighter};
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }
`,al=u.div`
  width: 100%;
  height: 150px;
  box-sizing: border-box;
  background-color: ${s.colors.backgroundLighter};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${s.colors.textDarker};

  .material-symbols-outlined {
    font-size: 4rem;
  }
`,cl=()=>{const e=nt(),t=h.useMemo(()=>Oc(e).flatMap(C=>C.options).filter(C=>C.label!=="Empty YAML configuration"),[e]),o=Fc(e),r=mn(),i=ve(),[a,c]=h.useState(""),[l,f]=h.useState("github"),[d,g]=h.useState(!1),[m,x]=h.useState(!1),y=d||m,[j,p]=h.useState(!1),_=h.useRef(null),[$,k]=h.useState(!1);h.useEffect(()=>{const C=V=>{_.current&&!_.current.contains(V.target)&&k(!1)};return document.addEventListener("mousedown",C),()=>document.removeEventListener("mousedown",C)},[]);const[L,D]=h.useState(!1),N=C=>{c(C),C.includes("github.com/")?f("github"):C.includes("codeberg.org/")?f("codeberg"):(C.startsWith("http://")||C.startsWith("https://")||C.includes("/")&&!C.includes("github.com/")&&!C.includes("codeberg.org/")&&C.split("/")[0].includes("."))&&f("forgejo")},{currentConflict:P,processInjectionsWithConflictResolution:I,handleConflictResolution:z,handleConflictCancel:W}=St({setInjectionInput:C=>i==null?void 0:i.setInjectionInput(C),setConfigInput:C=>i==null?void 0:i.setConfigInput(C),generateNow:async(C,V,X)=>{i&&await i.generateNow(C,V,X)},getCurrentInjections:()=>(i==null?void 0:i.injectionInput)||[],onComplete:async()=>{p(!0)},setError:C=>i==null?void 0:i.setError(C)});h.useEffect(()=>{const C=new URLSearchParams(window.location.search),V=C.has("github")||C.has("codeberg")||C.has("forgejo")||C.has("gitea");(j||V)&&(i!=null&&i.configInput)&&(r("/"),p(!1))},[j,i==null?void 0:i.configInput,r]),h.useEffect(()=>{var C;(C=i==null?void 0:i.pruneDeletedConfigs)==null||C.call(i)},[i]);const w=async C=>{if(i){const V=C===o;let X="unknown";if(V)X="empty_configuration";else{const ne=t.find(q=>q.value===C);ne&&(X=ne.label.toLowerCase().replace(/\s+/g,"_"))}M("example_loaded",{example_name:X,is_empty:V}),i.createNewConfig(C),await i.generateNow(C,i.injectionInput,{pointsonly:!1}),p(!0)}},E=async C=>{if(i){const V=i.configs.find(X=>X.id===C);V&&(i.selectConfig(C),M("saved_config_loaded",{stored_configs_count:i.configs.length}),await i.generateNow(V.config,i.injectionInput,{pointsonly:!1}),p(!0))}},O=[...(i==null?void 0:i.configs)||[]].sort((C,V)=>new Date(V.updatedAt).getTime()-new Date(C.updatedAt).getTime()).slice(0,4),F=async(C,V,X,ne,q=null,oe)=>{if(!i)throw new Error("Configuration context not available");const je=$r(C,V,X);await I(je,ne,q,oe)},A=async(C,V)=>{await z(C,V)},H=()=>{W(),g(!1),x(!1),i==null||i.setIsGenerating(!1)},ee=()=>{if(!a||!i)return;const{setError:C,clearError:V,setIsGenerating:X}=i;x(!0),X(!0),V(),M("repo_loaded",{provider:l});const ne=Pr(l,a);if("error"in ne){C(ne.error),x(!1),X(!1);return}Er(ne.url).then(async q=>{if(i){q.rateLimitWarning&&C(q.rateLimitWarning);try{i.createNewConfig(q.config),await F(q.footprints,q.outlines,q.templates||[],q.config)}catch(oe){throw new Error(`Failed to process footprints: ${oe instanceof Error?oe.message:"Unknown error"}`)}}}).catch(q=>{C(`Failed to load from ${l==="github"?"GitHub":l==="codeberg"?"Codeberg":"Forgejo/Gitea"} repository: ${q.message}`),i==null||i.setInfo(null),x(!1),X(!1)}).finally(()=>{x(!1)})},Z=h.useRef(null),T=()=>{var C;(C=Z.current)==null||C.click()},B=async C=>{if(!i)return;const{setError:V,clearError:X,setIsGenerating:ne}=i;g(!0),ne(!0),X(),M("local_file_loaded",{file_type:$i(C.name),file_size:C.size});try{const q=await Bc(C);i.createNewConfig(q.config),await F(q.footprints,q.outlines,q.templates||[],q.config)}catch(q){V(`Failed to load local file: ${q instanceof Error?q.message:"Unknown error"}`),i.setInfo(null),g(!1),ne(!1)}finally{g(!1)}},U=async C=>{var X;const V=(X=C.target.files)==null?void 0:X[0];V&&(C.target.value="",await B(V))},G=C=>{C.preventDefault(),C.stopPropagation(),!y&&D(!0)},te=C=>{C.preventDefault(),C.stopPropagation()},K=C=>{if(C.preventDefault(),C.stopPropagation(),y)return;const V=C.currentTarget,X=C.relatedTarget;(!X||!V.contains(X))&&D(!1)},ie=async C=>{if(C.preventDefault(),C.stopPropagation(),y)return;D(!1);const V=Array.from(C.dataTransfer.files),X=[".yaml",".yml",".json",".zip",".ekb"],ne=V.find(q=>{const oe=q.name.toLowerCase();return X.some(je=>oe.endsWith(je))});ne?await B(ne):V.length>0&&i&&i.setError("Invalid file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb")};return n.jsxs(Tc,{$isDragging:L,onDragEnter:G,onDragOver:te,onDragLeave:K,onDrop:ie,"data-testid":"welcome-page-wrapper",children:[n.jsx(Gc,{$isVisible:L,children:n.jsx(Hc,{children:"Drop file here to load configuration"})}),P&&n.jsx(vt,{injectionName:P.name,injectionType:P.type,onResolve:A,onCancel:H,"data-testid":"conflict-dialog"}),n.jsxs(Kc,{children:[n.jsx(Vc,{children:"Ergogen Web UI"}),n.jsxs(qc,{children:["A web-based interface for Ergogen, the ergonomic keyboard generator.",n.jsx("br",{}),"Start a new design below."]}),n.jsxs(Jc,{children:[n.jsxs(qt,{children:[n.jsx("h2",{children:"Start Fresh"}),n.jsx("p",{children:"Begin with a completely blank slate."}),n.jsx(he,{onClick:()=>w(o),"aria-label":"Start with empty configuration","data-testid":"empty-config-button",children:"Empty Configuration"})]}),n.jsxs(qt,{children:[n.jsx("h2",{children:"From Local File"}),n.jsx("p",{children:"Load a configuration from your computer. Supports *.yaml, *.json, *.zip, and *.ekb files."}),n.jsx(rl,{ref:Z,type:"file",accept:".yaml,.yml,.json,.zip,.ekb",onChange:U,disabled:y,"aria-label":"Select local file to load","data-testid":"local-file-input"}),n.jsx(he,{onClick:T,disabled:y,"aria-label":"Select local file to load","data-testid":"local-file-button",children:d?n.jsxs(n.Fragment,{children:[n.jsx(gn,{})," Loading..."]}):"Choose File"})]}),n.jsxs(qt,{children:[n.jsx("h2",{children:"From Repo"}),n.jsx("p",{children:'Link to a YAML config file on a Git provider (e.g. GitHub, Codeberg, Forgejo), or simply a repository name like "user/repo".'}),n.jsx(Yc,{children:n.jsxs(Xc,{children:[n.jsxs(Zc,{ref:_,children:[n.jsxs(Qc,{type:"button",onClick:()=>k(!$),disabled:y,"aria-label":"Repository provider source","data-testid":"repo-provider-trigger",children:[l==="github"?n.jsx(fn,{}):l==="codeberg"?n.jsx(Mo,{}):n.jsx(Bo,{}),n.jsx("span",{className:"material-symbols-outlined",children:"arrow_drop_down"})]}),$&&n.jsxs(nl,{children:[n.jsxs(Jt,{$active:l==="github",onClick:()=>{f("github"),k(!1)},children:[n.jsx(fn,{}),"GitHub"]}),n.jsxs(Jt,{$active:l==="codeberg",onClick:()=>{f("codeberg"),k(!1)},children:[n.jsx(Mo,{}),"Codeberg"]}),n.jsxs(Jt,{$active:l==="forgejo",onClick:()=>{f("forgejo"),k(!1)},children:[n.jsx(Bo,{}),"Forgejo"]})]})]}),n.jsx(el,{}),n.jsx(tl,{placeholder:l==="forgejo"?"host/user/repo":"user/repo",value:a,onChange:C=>N(C.target.value),onKeyDown:C=>{C.key==="Enter"&&!y&&a.trim()!==""&&(C.preventDefault(),ee())},disabled:y,"aria-label":"Repository URL or path","data-testid":"repo-input"}),n.jsx(ol,{onClick:ee,disabled:y||!a,"aria-label":"Load configuration from repository","data-testid":"repo-load-button",children:m?n.jsx(gn,{}):n.jsx("span",{className:"material-symbols-outlined",style:{display:"block"},children:"cloud_download"})})]})})]})]}),O.length>0&&n.jsxs(n.Fragment,{children:[n.jsx("h2",{style:{textAlign:"center",marginBottom:"2rem",fontSize:s.fontSizes.h2},children:"Pick up where you left"}),n.jsx(To,{style:{marginBottom:"3rem"},children:O.map(C=>n.jsxs(Go,{onClick:()=>E(C.id),"aria-label":`Load ${C.name} configuration`,"data-testid":`saved-config-${C.name.toLowerCase().replace(/\s+/g,"-")}`,children:[C.previewSvg?n.jsx(sl,{dangerouslySetInnerHTML:{__html:C.previewSvg}}):n.jsx(al,{children:n.jsx("span",{className:"material-symbols-outlined",children:"keyboard_off"})}),n.jsx(Ho,{children:C.name})]},C.id))})]}),t.length>0&&n.jsxs(n.Fragment,{children:[n.jsx("h2",{style:{textAlign:"center",marginBottom:"2rem",fontSize:s.fontSizes.h2},children:"Or start from an example"}),n.jsx(To,{children:t.map(C=>n.jsxs(Go,{onClick:()=>w(C.value),"aria-label":`Load ${C.label} example`,"data-testid":`example-${C.label.toLowerCase().replace(/\s+/g,"-")}`,children:[n.jsx(il,{src:`/images/previews/${C.label.toLowerCase().replace(/[\s()]/g,"_")}.svg`,alt:`${C.label} preview`}),n.jsx(Ho,{children:C.label})]},C.label))})]})]})]})},Gr=({versionInfo:e,"data-testid":t})=>{const[o,r]=h.useState(!1),i=h.useRef(null),a=()=>{i.current&&clearTimeout(i.current),r(!0)},c=()=>{i.current=setTimeout(()=>{r(!1)},250)},l=()=>{i.current&&clearTimeout(i.current)},f=()=>{i.current=setTimeout(()=>{r(!1)},250)},d=g=>{g.stopPropagation(),r(m=>!m)};return h.useEffect(()=>{if(!o)return;const g=()=>{r(!1)};return window.addEventListener("click",g),()=>{window.removeEventListener("click",g)}},[o]),h.useEffect(()=>()=>{i.current&&clearTimeout(i.current)},[]),n.jsxs(ll,{onMouseEnter:a,onMouseLeave:c,"data-testid":t,children:[n.jsx(dl,{onClick:d,"data-testid":t&&`${t}-badge`,"aria-label":"Custom Ergogen version indicator",children:n.jsx("span",{className:"material-symbols-outlined",children:"science"})}),o&&n.jsxs(ul,{onMouseEnter:l,onMouseLeave:f,onClick:g=>g.stopPropagation(),"data-testid":t&&`${t}-popover`,children:[n.jsx(pl,{children:"Custom Ergogen Version"}),n.jsx(hl,{children:"This website is running a custom version of Ergogen for development and preview purposes."}),n.jsxs(fl,{href:e.url,target:"_blank",rel:"noopener noreferrer","data-testid":t&&`${t}-link`,children:[n.jsx("span",{children:e.label}),n.jsx("span",{className:"material-symbols-outlined open-icon",children:"open_in_new"})]})]})]})},ll=u.span`
  position: relative;
  display: inline-flex;
  align-items: center;
  transform: translateY(-5px);
`,dl=u.span`
  background-color: ${s.colors.accent};
  color: ${s.colors.white};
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
    background-color: ${s.colors.accentDark};
  }
`,ul=u.div`
  position: absolute;
  top: 100%;
  left: 4px;
  margin-top: 6px;
  background-color: ${s.colors.backgroundLight};
  border: 1px solid ${s.colors.border};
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
`,pl=u.div`
  font-size: 12px;
  font-weight: ${s.fontWeights.semiBold};
  color: ${s.colors.white};
`,hl=u.div`
  font-size: 11px;
  color: ${s.colors.textDark};
  line-height: 1.4;
`,fl=u.a`
  font-size: 11px;
  color: ${s.colors.accent};
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-top: 2px;
  font-weight: ${s.fontWeights.semiBold};
  align-self: flex-start;
  word-break: break-all;

  .open-icon {
    font-size: 11px !important;
  }

  &:hover {
    color: ${s.colors.accentDark};
    text-decoration: underline;
  }
`,gl=jt`
  0%   { box-shadow: 0 0 0 0   ${s.colors.accent}99; }
  70%  { box-shadow: 0 0 0 6px ${s.colors.accent}00; }
  100% { box-shadow: 0 0 0 0   ${s.colors.accent}00; }
`,ml=jt`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,wl=u.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0 10px;
  height: 28px;
  background-color: ${s.colors.backgroundLight};
  border: 1px solid ${s.colors.border};
  border-radius: 6px;
  color: ${s.colors.white};
  font-size: 11px;
  font-weight: ${s.fontWeights.semiBold};
  cursor: pointer;
  white-space: nowrap;
  animation: ${gl} ${e=>e.$isUpdating?"0.6s":"2s"}
    ease-out infinite;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease;

  .material-symbols-outlined {
    font-size: 14px !important;
    ${e=>e.$isUpdating&&sr`
        animation: ${ml} 1s linear infinite;
      `}
  }

  &:hover {
    background-color: ${s.colors.backgroundLighter};
  }

  &:disabled {
    cursor: default;
    background-color: ${s.colors.backgroundLight};
    opacity: 0.95;
  }
`,bl=({onClick:e,"data-testid":t})=>{const[o,r]=h.useState(!1),i=()=>{r(!0),e()};return n.jsxs(wl,{onClick:i,disabled:o,$isUpdating:o,"aria-label":o?"Updating version...":"Update available — click to reload and apply","data-testid":t??"update-chip",children:[n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:o?"sync":"update"}),o?"Updating version...":"Update Available"]})},xl=u.header`
  width: 100%;
  height: 3em;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1rem;
  background-color: ${s.colors.background};
  flex-shrink: 0;
  position: relative;
  z-index: 100;
  border-bottom: 1px solid ${s.colors.border};

  @media (max-width: 639px) {
    padding: 0 0.5rem;
    border-bottom: none;
  }
`,yl=u.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-direction: row;
  flex-grow: 1;
  min-width: 0;
  width: 100%;
`,kl=u.div`
  display: flex;
  align-items: center;
  gap: 10px;
`,_l=u.div`
  display: flex;
  align-items: center;
  gap: 6px;
`,vl=u.div`
  font-size: ${s.fontSizes.base};
  font-weight: ${s.fontWeights.semiBold};
  color: ${s.colors.white};
  display: flex;
  align-items: center;
  @media (max-width: 639px) {
    display: none;
  }
`,Pt=u.button`
  background-color: transparent;
  transition:
    color 0.15s ease-in-out,
    background-color 0.15s ease-in-out,
    border-color 0.15s ease-in-out,
    box-shadow 0.15s ease-in-out;
  border: 1px solid ${s.colors.border};
  border-radius: 6px;
  color: ${s.colors.white};
  display: flex;
  align-items: center;
  padding: 8px 12px;
  text-decoration: none;
  cursor: pointer;
  font-size: ${s.fontSizes.bodySmall};
  line-height: 16px;
  gap: 6px;
  height: 34px;

  .material-symbols-outlined {
    font-size: ${s.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${s.colors.buttonHover};
  }
`,jl=u(Pt)`
  flex-shrink: 0;
`,$l=u(Pt)`
  background-color: ${s.colors.accent};
  border-color: ${s.colors.accent};

  &:hover {
    background-color: ${s.colors.accentDark};
    border-color: ${s.colors.accentDarker};
  }

  @media (max-width: 375px) {
    display: none;
  }
`,Cl=u.span`
  @media (max-width: 510px) {
    display: none;
  }
`,Ko=u(Pt)`
  @media (max-width: 475px) {
    display: none;
  }
`,Sl=u(dr)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,El=u.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,Il=({onUpdate:e})=>{const t=ve(),o=mn(),r=lr(),{activeConfigId:i,activeConfigName:a,configs:c,isPreview:l,renameConfig:f,duplicateConfig:d,deleteConfig:g,savePreviewConfig:m}=t||{},[x,y]=h.useState(!1),[j,p]=h.useState(!1),[_,$]=h.useState(""),k=()=>{a&&i&&($(a),p(!0))},L=A=>{A&&A.stopPropagation(),!(f&&i&&_.trim()&&!f(i,_.trim()))&&p(!1)},D=A=>{A&&A.stopPropagation(),p(!1)},N=A=>{A.key==="Enter"?L():A.key==="Escape"&&p(!1)},P=A=>{A.stopPropagation(),d&&i&&d(i)},I=A=>{A.stopPropagation(),i&&a&&g&&window.confirm(`Are you sure you want to delete "${a}"?`)&&(g(i),(c&&c.length<=1||i)&&o("/new"))},z=()=>{t==null||t.setShowSettings(!(t!=null&&t.showSettings))},W=()=>{t==null||t.setShowSettings(!1),t==null||t.selectConfig(null),o("/new")},w=cn(t),E=()=>{var A,H,ee;!(t!=null&&t.results)||!w||t!=null&&t.isGenerating||t!=null&&t.isJscadConverting||(M("archive_single_downloaded",{has_injections:!!((A=t.injectionInput)!=null&&A.length),injections_count:((H=t.injectionInput)==null?void 0:H.length)||0,stored_configs_count:((ee=t.configs)==null?void 0:ee.length)||0,source:"header"}),Mr(t.results,w,t.injectionInput,t.debug,t.stlPreview))},v=()=>{var A,H;!t||!w||(M("share_button_clicked",{has_injections:!!((A=t.injectionInput)!=null&&A.length),injections_count:((H=t.injectionInput)==null?void 0:H.length)||0,source:"header"}),y(!0))},O=()=>{t==null||t.setShowSideNav(!(t!=null&&t.showSideNav))},F=h.useMemo(()=>xn("github:ergogen/ergogen#v4.3.0"),[]);return n.jsxs(n.Fragment,{children:[x&&n.jsx(Or,{config:w,injections:(t==null?void 0:t.injectionInput)||[],onClose:()=>y(!1),"data-testid":"share-dialog"}),n.jsxs(xl,{children:[n.jsxs(yl,{children:[n.jsx(jl,{onClick:O,"aria-label":t!=null&&t.showSideNav?"Hide navigation panel":"Show navigation panel","data-testid":"side-nav-toggle-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"side_navigation"})}),n.jsxs(_l,{children:[n.jsx(Sl,{to:"/","aria-label":"Go to home page","data-testid":"logo-button",children:n.jsx(El,{src:"/ergogen.png",alt:"Ergogen logo"})}),n.jsxs(vl,{children:["Ergogen",F.isCustom&&n.jsx(Gr,{versionInfo:F,"data-testid":"header-dev-chip"})]})]}),a&&n.jsxs(n.Fragment,{children:[n.jsx(Ll,{children:"/"}),n.jsxs(Pl,{"data-testid":"header-active-config-name",$isEditing:j,onClick:!j&&!l?k:void 0,children:[l&&n.jsx(Rl,{"data-testid":"header-shared-icon",children:n.jsx("span",{className:"material-symbols-outlined",children:"link"})}),j?n.jsxs(n.Fragment,{children:[n.jsx(zl,{type:"text",value:_,onChange:A=>$(A.target.value),onBlur:L,onKeyDown:N,autoFocus:!0,"data-testid":"header-config-name-input","aria-label":"Edit configuration name"}),n.jsxs(Yt,{className:"header-actions-always-visible",children:[n.jsx(Ye,{onMouseDown:A=>{A.preventDefault()},onClick:L,"aria-label":"Confirm rename","data-testid":"header-confirm-rename-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"check"})}),n.jsx(Ye,{onMouseDown:A=>{A.preventDefault()},onClick:D,"aria-label":"Cancel rename","data-testid":"header-cancel-rename-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]})]}):l?n.jsxs(n.Fragment,{children:[n.jsx(qo,{"data-testid":"header-config-name-text",children:a}),n.jsx(Yt,{className:"header-actions-always-visible",children:n.jsx(Ye,{onClick:A=>{A.stopPropagation(),m==null||m()},"aria-label":"Save preview configuration","data-testid":"header-save-preview-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"save"})})})]}):n.jsxs(n.Fragment,{children:[n.jsx(qo,{title:"Click to rename","data-testid":"header-config-name-text",children:a}),n.jsxs(Yt,{className:"header-actions-hover",children:[n.jsx(Ye,{onClick:k,"aria-label":"Rename configuration","data-testid":"header-rename-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),n.jsx(Vo,{onClick:P,"aria-label":"Duplicate configuration","data-testid":"header-duplicate-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"content_copy"})}),n.jsx(Vo,{onClick:I,"aria-label":"Delete configuration","data-testid":"header-delete-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"delete"})})]})]})]})]})]}),n.jsxs(kl,{children:[e&&n.jsx(bl,{onClick:e,"data-testid":"header-update-chip"}),r.pathname==="/"&&n.jsxs(n.Fragment,{children:[n.jsxs($l,{onClick:W,"aria-label":"Start new configuration","data-testid":"new-config-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"add_2"}),n.jsx(Cl,{children:"New"})]}),n.jsx(Ko,{onClick:E,disabled:(t==null?void 0:t.isGenerating)||(t==null?void 0:t.isJscadConverting),"aria-label":"Download archive of all generated files","data-testid":"header-download-outputs-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"archive"})}),n.jsx(Ko,{onClick:v,disabled:!(t!=null&&t.configInput),"aria-label":"Share configuration","data-testid":"header-share-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"share"})})]}),r.pathname!=="/new"&&n.jsx(Pt,{onClick:z,"aria-label":t!=null&&t.showSettings?"Hide settings panel":"Show settings panel","data-testid":"settings-button",children:n.jsx("span",{className:"material-symbols-outlined",children:t!=null&&t.showSettings?"keyboard_alt":"settings"})})]})]})]})},Pl=u.div`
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
    ${e=>e.$isEditing?s.colors.accent:"transparent"};
  background-color: ${e=>e.$isEditing?s.colors.backgroundLight:"transparent"};
  width: 220px;
  box-sizing: border-box;

  &:hover {
    background-color: ${e=>e.$isEditing?s.colors.backgroundLight:s.colors.buttonHover};
    .header-actions-hover {
      opacity: 1;
    }
  }

  @media (max-width: 767px) {
    width: 160px;
    border-color: ${e=>e.$isEditing?s.colors.accent:s.colors.border};
  }
`,Yt=u.div`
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
  color: ${s.colors.textDark};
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
    background-color: ${s.colors.buttonHover};
    color: ${s.colors.white};
  }
`,Vo=u(Ye)`
  @media (max-width: 767px) {
    display: none;
  }
`,Ll=u.span`
  color: ${s.colors.textDark};
  font-size: ${s.fontSizes.sm};
  font-weight: ${s.fontWeights.semiBold};
  user-select: none;
  @media (max-width: 639px) {
    display: none;
  }
`,qo=u.span`
  font-size: ${s.fontSizes.bodySmall};
  font-weight: ${s.fontWeights.semiBold};
  color: ${s.colors.text};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  user-select: none;
`,zl=u.input`
  background: transparent;
  border: none;
  color: ${s.colors.white};
  font-size: ${s.fontSizes.bodySmall};
  font-weight: ${s.fontWeights.semiBold};
  padding: 0;
  flex: 1;
  outline: none;
  height: 100%;
  min-width: 0;
`,Rl=u.div`
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${s.colors.accent};
  color: ${s.colors.white};
  padding: 4px;
  border-radius: 4px;
  flex-shrink: 0;
  user-select: none;

  .material-symbols-outlined {
    font-size: 16px !important;
  }
`,Dl=jt`
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(400%);
  }
`,Al=u.div`
  position: fixed;
  top: 45px;
  left: 0;
  right: 0;
  width: 100%;
  height: 3px;
  background-color: transparent;
  overflow: hidden;
  z-index: 1000;
`,Nl=u.div`
  height: 100%;
  width: 25%;
  background-color: ${s.colors.accent};
  animation: ${Dl} 1.5s ease-in-out infinite;
`,Wl=({visible:e,"data-testid":t})=>e?n.jsx(Al,{role:"progressbar","aria-label":"Loading","data-testid":t,children:n.jsx(Nl,{})}):null,dt={info:{background:s.colors.info,text:s.colors.infoDark},warning:{background:s.colors.warning,text:s.colors.warningDark},error:{background:s.colors.error,text:s.colors.errorDark},success:{background:s.colors.success,text:s.colors.successDark}},ut=u.span.attrs({className:"material-symbols-outlined"})`
  font-size: ${s.fontSizes.iconLarge};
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
`,Ul=u.div`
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
  font-size: ${s.fontSizes.h3};
  cursor: pointer;
  padding: 0;
  line-height: 1;
  margin-left: auto;
  padding-left: 1rem;
`,Ol=()=>{const e=ve();if(!e)return null;const{error:t,deprecationWarning:o,skippedWarning:r,info:i,clearError:a,clearWarning:c,clearSkippedWarning:l,clearInfo:f}=e;return n.jsxs(Ul,{"data-testid":"banners-container",children:[i&&n.jsxs(ft,{type:"info","data-testid":"info-banner",children:[n.jsxs(pt,{children:[n.jsx(ut,{children:"info"}),n.jsx(ht,{children:i})]}),n.jsx(gt,{onClick:f,"aria-label":"Close info message","data-testid":"close-info-banner",children:"×"})]}),o&&n.jsxs(ft,{type:"warning","data-testid":"warning-banner",children:[n.jsxs(pt,{children:[n.jsx(ut,{children:"warning"}),n.jsx(ht,{children:o})]}),n.jsx(gt,{onClick:c,"aria-label":"Close warning message","data-testid":"close-warning-banner",children:"×"})]}),r&&n.jsxs(ft,{type:"warning","data-testid":"skipped-injections-banner",children:[n.jsxs(pt,{children:[n.jsx(ut,{children:"warning"}),n.jsx(ht,{children:r})]}),n.jsx(gt,{onClick:l,"aria-label":"Close feature warning message","data-testid":"close-skipped-banner",children:"×"})]}),t&&n.jsxs(ft,{type:"error","data-testid":"error-banner",children:[n.jsxs(pt,{children:[n.jsx(ut,{children:"error"}),n.jsx(ht,{children:t})]}),n.jsx(gt,{onClick:a,"aria-label":"Close error message","data-testid":"close-error-banner",children:"×"})]})]})},Fl=()=>n.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",fill:"currentColor",className:"bi bi-discord",viewBox:"0 0 16 16",children:n.jsx("path",{d:"M13.545 2.907a13.2 13.2 0 0 0-3.257-1.011.05.05 0 0 0-.052.025c-.141.25-.297.577-.406.833a12.2 12.2 0 0 0-3.658 0 8 8 0 0 0-.412-.833.05.05 0 0 0-.052-.025c-1.125.194-2.22.534-3.257 1.011a.04.04 0 0 0-.021.018C.356 6.024-.213 9.047.066 12.032q.003.022.021.037a13.3 13.3 0 0 0 3.995 2.02.05.05 0 0 0 .056-.019q.463-.63.818-1.329a.05.05 0 0 0-.01-.059l-.018-.011a9 9 0 0 1-1.248-.595.05.05 0 0 1-.02-.066l.015-.019q.127-.095.248-.195a.05.05 0 0 1 .051-.007c2.619 1.196 5.454 1.196 8.041 0a.05.05 0 0 1 .053.007q.121.1.248.195a.05.05 0 0 1-.004.085 8 8 0 0 1-1.249.594.05.05 0 0 0-.03.03.05.05 0 0 0 .003.041c.24.465.515.909.817 1.329a.05.05 0 0 0 .056.019 13.2 13.2 0 0 0 4.001-2.02.05.05 0 0 0 .021-.037c.334-3.451-.559-6.449-2.366-9.106a.03.03 0 0 0-.02-.019m-8.198 7.307c-.789 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.45.73 1.438 1.613 0 .888-.637 1.612-1.438 1.612m5.316 0c-.788 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.451.73 1.438 1.613 0 .888-.631 1.612-1.438 1.612"})}),Jo=({label:e,version:t,url:o,isCustom:r=!1,"data-testid":i,devBadgeTestId:a})=>{const c=()=>{window.open(o,"_blank","noopener,noreferrer")};return n.jsxs(Ml,{onClick:c,$hasDevBadge:r,"aria-label":`View ${e==="Ergogen"?"Ergogen":`Ergogen ${e}`} ${t} on GitHub`,"data-testid":i,children:[n.jsx(fn,{}),n.jsxs(Bl,{children:[n.jsx(Tl,{children:e}),n.jsx(Gl,{$isCustom:r,children:t})]}),r&&n.jsx(Hl,{"data-testid":a,children:n.jsx(Kl,{children:"DEV"})})]})},Ml=u.button`
  background-color: transparent;
  transition:
    color 0.15s ease-in-out,
    background-color 0.15s ease-in-out,
    border-color 0.15s ease-in-out,
    box-shadow 0.15s ease-in-out;
  border: 1px solid ${s.colors.border};
  border-radius: 6px;
  color: ${s.colors.white};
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
    background-color: ${s.colors.buttonHover};
  }
`,Bl=u.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  line-height: 1.1;
  min-width: 0;
`,Tl=u.span`
  font-size: 10px;
  font-weight: ${s.fontWeights.bold};
  color: ${s.colors.white};
  white-space: nowrap;
`,Gl=u.span`
  font-size: 8px;
  color: ${e=>e.$isCustom?s.colors.accent:s.colors.textDark};
  white-space: nowrap;
`,Hl=u.div`
  position: absolute;
  right: 0;
  top: 0;
  bottom: 0;
  width: 16px;
  background-color: ${s.colors.backgroundLighter};
  border-left: 1px solid ${s.colors.border};
  border-top-right-radius: 5px;
  border-bottom-right-radius: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
`,Kl=u.span`
  font-size: 8px;
  font-weight: ${s.fontWeights.bold};
  color: ${s.colors.accent};
  transform: rotate(-90deg);
  white-space: nowrap;
  line-height: 1;
`,Vl=({isOpen:e,onClose:t,"data-testid":o})=>{const r=h.useRef(e),[i,a]=h.useState(e),[c,l]=h.useState(360),f=h.useRef(!1),d=h.useRef(0),g=h.useRef(360),m=ve(),x=mn(),y=$t.version,{configs:j,activeConfigId:p,selectConfig:_,renameConfig:$,duplicateConfig:k,deleteConfig:L,setIsBulkDownloadOpen:D}=m||{},[N,P]=h.useState(""),[I,z]=h.useState(null),[W,w]=h.useState(""),E=h.useMemo(()=>{if(!j)return[];let U=j;if(N.trim()){const G=N.toLowerCase().split(/\s+/).filter(Boolean);G.length>0&&(U=j.filter(te=>{const K=te.name.toLowerCase();return G.some(ie=>K.includes(ie))}))}return[...U].sort((G,te)=>{const K=G.updatedAt?new Date(G.updatedAt).getTime():0,ie=te.updatedAt?new Date(te.updatedAt).getTime():0;if(K!==ie)return ie-K;const C=G.createdAt?new Date(G.createdAt).getTime():0,V=te.createdAt?new Date(te.createdAt).getTime():0;return C!==V?V-C:G.name.localeCompare(te.name)})},[j,N]),v=()=>{_&&_(null),x("/new"),t()},O=()=>{M("bulk_download_dialog_opened",{stored_configs_count:(j==null?void 0:j.length)||0}),D&&D(!0),t()},F=U=>{_&&(_(U),x("/"),t())},A=(U,G)=>{z(U),w(G)},H=U=>{$&&W.trim()&&!$(U,W.trim())||z(null)},ee=U=>{k&&k(U)},Z=(U,G)=>{if(window.confirm(`Are you sure you want to delete "${G}"?`)&&L){L(U);const te=p===U,K=j&&j.length<=1;(te||K)&&(x("/new"),t())}};h.useEffect(()=>{const U=r.current;e&&!U?a(!0):!e&&U&&a(!1),e||z(null),r.current=e},[e]),h.useEffect(()=>{if(!N.trim())return;const U=setTimeout(()=>{M("search_performed",{query_length:N.trim().length})},1e3);return()=>clearTimeout(U)},[N]),h.useEffect(()=>{const U=ie=>{if(!f.current)return;const C=ie.clientX-d.current,V=g.current+C,X=Math.min(600,window.innerWidth*.9),ne=Math.max(360,Math.min(V,X));l(ne)},G=()=>{f.current&&(f.current=!1,document.body.style.cursor="",document.body.style.userSelect="")},te=ie=>{if(!f.current)return;ie.preventDefault();const V=ie.touches[0].clientX-d.current,X=g.current+V,ne=Math.min(600,window.innerWidth*.9),q=Math.max(360,Math.min(X,ne));l(q)},K=()=>{f.current&&(f.current=!1,document.body.style.cursor="",document.body.style.userSelect="")};return window.addEventListener("mousemove",U),window.addEventListener("mouseup",G),window.addEventListener("touchmove",te,{passive:!1}),window.addEventListener("touchend",K),()=>{window.removeEventListener("mousemove",U),window.removeEventListener("mouseup",G),window.removeEventListener("touchmove",te),window.removeEventListener("touchend",K)}},[]);const T=U=>{U.preventDefault(),U.stopPropagation(),f.current=!0,g.current=c,"touches"in U?d.current=U.touches[0].clientX:d.current=U.clientX,document.body.style.cursor="col-resize",document.body.style.userSelect="none"};h.useEffect(()=>{if(!e)return;const U=G=>{G.key==="Escape"&&t()};return window.addEventListener("keydown",U),()=>{window.removeEventListener("keydown",U)}},[e,t]);const B=h.useMemo(()=>xn("github:ergogen/ergogen#v4.3.0"),[]);return h.useEffect(()=>(e?document.body.style.overflow="hidden":document.body.style.overflow="",()=>{document.body.style.overflow=""}),[e]),n.jsxs(n.Fragment,{children:[n.jsx(ql,{"data-testid":o,onClick:t,$isOpen:e,$isOpening:i}),n.jsxs(Jl,{"data-testid":o&&`${o}-panel`,$isOpen:e,$isOpening:i,$width:c,onClick:U=>U.stopPropagation(),children:[n.jsx(yd,{onMouseDown:T,onTouchStart:T,"data-testid":o&&`${o}-resize-handle`}),n.jsxs(Yl,{children:[n.jsxs(Xl,{children:[n.jsx(Zl,{to:"/",onClick:t,"aria-label":"Go to home page","data-testid":"side-nav-logo-button",children:n.jsx(Ql,{src:"/ergogen.png",alt:"Ergogen logo"})}),n.jsxs(ed,{onClick:t,children:["Ergogen",B.isCustom&&n.jsx(Gr,{versionInfo:B,"data-testid":"sidebar-dev-chip"})]})]}),n.jsx(td,{onClick:t,"data-testid":o&&`${o}-close`,"aria-label":"Close navigation panel",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),n.jsxs(nd,{children:[n.jsxs(od,{children:[n.jsxs(rd,{onClick:v,"aria-label":"New","data-testid":"side-nav-new-config-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"add"}),n.jsx("span",{children:"New"})]}),j&&j.length>0&&n.jsxs(id,{onClick:O,"aria-label":"Download All","data-testid":"side-nav-download-all-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"download"}),n.jsx("span",{children:"Download All"})]})]}),n.jsxs(sd,{children:[n.jsx("span",{className:"material-symbols-outlined search-icon",children:"search"}),n.jsx(ad,{type:"text",placeholder:"Search configurations...",value:N,onChange:U=>P(U.target.value),"aria-label":"Search configurations"}),N&&n.jsx(cd,{onClick:()=>P(""),children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),n.jsxs(ld,{children:[n.jsx("span",{children:"Saved Configurations"}),n.jsx(dd,{children:E.length})]}),n.jsxs(ud,{children:[E.map(U=>{const G=U.id===p,te=I===U.id;return n.jsx(pd,{$isActive:G,"data-testid":`config-item-${U.id}`,children:te?n.jsxs(gd,{onSubmit:K=>{K.preventDefault(),H(U.id)},children:[n.jsx(md,{type:"text",value:W,onChange:K=>w(K.target.value),autoFocus:!0,"aria-label":"Rename input"}),n.jsx(Yo,{type:"submit","aria-label":"Save name",children:n.jsx("span",{className:"material-symbols-outlined",children:"check"})}),n.jsx(Yo,{type:"button",onClick:()=>z(null),"aria-label":"Cancel rename",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}):n.jsxs(n.Fragment,{children:[n.jsxs(hd,{onClick:()=>F(U.id),$isActive:G,title:U.name,children:[n.jsx("span",{className:"material-symbols-outlined",children:"description"}),n.jsx("span",{className:"config-title-text",children:U.name})]}),n.jsxs(fd,{$isActive:G,children:[n.jsx(Xt,{onClick:()=>A(U.id,U.name),"aria-label":`Rename configuration ${U.name}`,children:n.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),n.jsx(Xt,{onClick:()=>ee(U.id),"aria-label":`Duplicate configuration ${U.name}`,children:n.jsx("span",{className:"material-symbols-outlined",children:"content_copy"})}),n.jsx(Xt,{onClick:()=>Z(U.id,U.name),"aria-label":`Delete configuration ${U.name}`,children:n.jsx("span",{className:"material-symbols-outlined",children:"delete"})})]})]})},U.id)}),E.length===0&&n.jsx(wd,{children:"No configurations found"})]})]}),n.jsx(bd,{children:n.jsxs(xd,{children:[n.jsxs(Xo,{onClick:()=>{window.open("https://docs.ergogen.xyz/","_blank","noopener,noreferrer")},"aria-label":"Open documentation","data-testid":"side-nav-docs-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"description"}),n.jsx("span",{children:"Docs"})]}),n.jsx(Xo,{onClick:()=>{window.open("https://discord.ergogen.xyz","_blank","noopener,noreferrer")},"aria-label":"Join the Discord community","data-testid":"side-nav-discord-button",children:n.jsx(Fl,{})}),n.jsx(Jo,{label:"Web UI",version:y,url:"https://github.com/ceoloide/ergogen-gui","data-testid":"side-nav-gui-version-button"}),n.jsx(Jo,{label:"Ergogen",version:B.displayText,url:B.url,isCustom:B.isCustom,"data-testid":"side-nav-ergogen-version-button",devBadgeTestId:"side-nav-ergogen-dev-badge"})]})})]})]})},ql=u.div`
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
`,Jl=u.div`
  position: fixed;
  top: 0;
  left: 0;
  height: 100%;
  width: ${e=>e.$width}px;
  max-width: min(600px, 90vw);
  background-color: ${s.colors.backgroundLight};
  border-right: 1px solid ${s.colors.border};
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
`,Yl=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1rem;
  height: 3em;
  flex-shrink: 0;
  position: relative;
  z-index: 10;
`,Xl=u.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1;
  min-width: 0;
`,Zl=u(dr)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,Ql=u.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,ed=u.div`
  font-size: ${s.fontSizes.base};
  font-weight: ${s.fontWeights.semiBold};
  color: ${s.colors.white};
  cursor: pointer;
  display: flex;
  align-items: center;
`,td=u.button`
  background: none;
  border: none;
  color: ${s.colors.textDark};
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
    font-size: ${s.fontSizes.iconLarge};
  }

  &:hover {
    background-color: ${s.colors.buttonHover};
    color: ${s.colors.text};
  }
`,nd=u.div`
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
`,od=u.div`
  display: flex;
  gap: 10px;
  margin-bottom: 1rem;
  flex-shrink: 0;
`,rd=u.button`
  flex: 1;
  background-color: ${s.colors.accent};
  color: ${s.colors.white};
  border: none;
  border-radius: 6px;
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: ${s.fontSizes.bodySmall};
  font-weight: ${s.fontWeights.regular};
  cursor: pointer;
  transition: background-color 0.15s ease-in-out;
  padding: 0 6px;

  .material-symbols-outlined {
    font-size: 20px;
  }

  &:hover {
    background-color: ${s.colors.accentDark};
  }
`,id=u.button`
  flex: 1;
  background-color: transparent;
  color: ${s.colors.white};
  border: 1px solid ${s.colors.border};
  border-radius: 6px;
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: ${s.fontSizes.bodySmall};
  font-weight: ${s.fontWeights.regular};
  cursor: pointer;
  transition: background-color 0.15s ease-in-out;
  padding: 0 6px;

  .material-symbols-outlined {
    font-size: 20px;
  }

  &:hover {
    background-color: ${s.colors.buttonHover};
  }
`,sd=u.div`
  position: relative;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  flex-shrink: 0;

  .search-icon {
    position: absolute;
    left: 8px;
    color: ${s.colors.textDark};
    pointer-events: none;
    font-size: 18px;
  }
`,ad=u.input`
  width: 100%;
  background-color: ${s.colors.backgroundLighter};
  border: 1px solid ${s.colors.border};
  border-radius: 6px;
  height: 36px;
  padding: 0 34px;
  color: ${s.colors.white};
  font-size: ${s.fontSizes.bodySmall};

  &:focus {
    outline: none;
    border-color: ${s.colors.accent};
  }
`,cd=u.button`
  position: absolute;
  right: 8px;
  background: none;
  border: none;
  color: ${s.colors.textDark};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;

  .material-symbols-outlined {
    font-size: 16px;
  }

  &:hover {
    color: ${s.colors.white};
  }
`,ld=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.5rem;
  font-size: ${s.fontSizes.bodySmall};
  color: ${s.colors.textDark};
  font-weight: ${s.fontWeights.semiBold};
  text-transform: uppercase;
  letter-spacing: 0.5px;
  flex-shrink: 0;
`,dd=u.span`
  background-color: ${s.colors.border};
  color: ${s.colors.white};
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 10px;
  font-weight: ${s.fontWeights.semiBold};
`,ud=u.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow-y: auto;
  flex: 1;
`,pd=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-radius: 6px;
  background-color: transparent;
  border: 1px solid
    ${e=>e.$isActive?s.colors.accent:"transparent"};
  padding: 2px 6px;
  height: 38px;
  min-width: 0;
  flex-shrink: 0;

  &:hover {
    background-color: ${s.colors.buttonHover};

    /* Show action buttons on hover */
    .item-actions-hover {
      opacity: 1;
    }
  }
`,hd=u.button`
  flex: 1;
  background: none;
  border: none;
  display: flex;
  align-items: center;
  gap: 8px;
  color: ${e=>e.$isActive?s.colors.white:s.colors.textDark};
  font-weight: ${e=>e.$isActive?s.fontWeights.semiBold:s.fontWeights.regular};
  font-size: ${s.fontSizes.bodySmall};
  text-align: left;
  cursor: pointer;
  min-width: 0;
  padding: 0;
  height: 100%;

  .material-symbols-outlined {
    font-size: 18px;
    color: ${e=>e.$isActive?s.colors.accent:s.colors.textDark};
  }

  .config-title-text {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &:hover {
    color: ${s.colors.white};
  }
`,fd=u.div.attrs({className:"item-actions-hover"})`
  display: flex;
  gap: 4px;
  opacity: ${e=>e.$isActive?1:0};
  transition: opacity 0.15s ease-in-out;

  @media (max-width: 1023px) {
    opacity: 1;
  }
`,Xt=u.button`
  background: none;
  border: none;
  color: ${s.colors.textDark};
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
    background-color: ${s.colors.border};
    color: ${s.colors.white};
  }
`,gd=u.form`
  display: flex;
  align-items: center;
  gap: 4px;
  width: 100%;
  height: 100%;
`,md=u.input`
  flex: 1;
  background: transparent;
  border: none;
  height: 100%;
  padding: 0;
  color: ${s.colors.white};
  font-size: ${s.fontSizes.bodySmall};
  font-weight: ${s.fontWeights.semiBold};

  &:focus {
    outline: none;
  }
`,Yo=u.button`
  background: none;
  border: none;
  color: ${s.colors.textDark};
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
    color: ${s.colors.white};
  }
`,wd=u.div`
  text-align: center;
  color: ${s.colors.textDark};
  font-size: ${s.fontSizes.bodySmall};
  margin-top: 2rem;
  font-style: italic;
`,bd=u.div`
  padding: 8px 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
`,xd=u.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  width: 100%;
`,Xo=u.button`
  background-color: transparent;
  transition:
    color 0.15s ease-in-out,
    background-color 0.15s ease-in-out,
    border-color 0.15s ease-in-out,
    box-shadow 0.15s ease-in-out;
  border: 1px solid ${s.colors.border};
  border-radius: 6px;
  color: ${s.colors.white};
  display: flex;
  align-items: center;
  padding: 8px 12px;
  text-decoration: none;
  cursor: pointer;
  font-size: ${s.fontSizes.bodySmall};
  line-height: 16px;
  gap: 6px;
  height: 34px;

  .material-symbols-outlined {
    font-size: ${s.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${s.colors.buttonHover};
  }
`,yd=u.div`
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
    background-color: ${s.colors.accent};
  }

  @media (max-width: 639px) {
    display: none;
  }
`,Hr=3e4,kd=e=>{try{const t=JSON.parse(e);if(t&&typeof t=="object")return t}catch{try{const t=ge.load(e);if(t&&typeof t=="object")return t}catch{return e}}return e},_d=(e,t,o,r,i)=>new Promise((a,c)=>{if(i()){c(new Error("Aborted"));return}const l=bn();if(!l){c(new Error("Failed to create Ergogen worker"));return}r.add(l);const f=()=>{clearTimeout(d),l.terminate(),r.delete(l)},d=setTimeout(()=>{f(),c(new Error("Compilation timed out"))},Hr);l.onmessage=m=>{const x=m.data;x.type==="error"?(f(),c(new Error(x.error))):x.type==="success"&&(f(),a(x.results))},l.onerror=m=>{f(),c(m)};const g={type:"generate",inputConfig:kd(e),injectionInput:t,requestId:`export-compile-${Date.now()}`,options:{debug:o}};l.postMessage(g)}),vd=(e,t,o)=>new Promise(r=>{if(o()||!e.cases||Object.keys(e.cases).length===0){r(e);return}const i=hr();if(!i){r(e);return}t.add(i);const a=()=>{clearTimeout(c),i.terminate(),t.delete(i)},c=setTimeout(()=>{a(),r(e)},Hr);i.onmessage=l=>{const f=l.data;f.type==="success"?(a(),r(f.results)):f.type==="error"&&(a(),r(e))},i.onerror=()=>{a(),r(e)},i.postMessage({type:"batch_jscad_to_stl",results:e,configVersion:0})}),jd=async(e,t,o,r,i,a,c)=>{const l=new wn,f=new Set;if(i){for(let k=0;k<e.length;k++){if(c())return;const L=e[k];a(k,e.length,L.name);const D=Ao(f,L.name);l.file(`${D}.yaml`,L.config)}if(t&&t.length>0){if(c())return;un(l,t)}return c()?void 0:(a(e.length,e.length,"Creating ZIP..."),await pn(l,"ergogen-config-all"),{succeededCount:e.length,failedCount:0})}const d=Lr(t),g=e.map(k=>({configRecord:k,folderName:Ao(f,k.name)})),m=new Set,x=new Set;let y=0,j=0,p=0;const _=Math.min(4,navigator.hardwareConcurrency||2),$=async({configRecord:k,folderName:L})=>{if(c())return;x.add(k.name),a(y,e.length,Array.from(x).join(", "));const D=l.folder(L);if(!D){x.delete(k.name),y++,a(y,e.length,Array.from(x).join(", "));return}try{const N=await _d(k.config,d,o,m,c);let P=N;if(r&&N.cases&&Object.keys(N.cases).length>0&&(P=await vd(N,m,c)),c())return;D.file("config.yaml",k.config);const I=D.folder("outputs");I&&Fr(I,k.config,P,o,r),t&&t.length>0&&un(D,t),j++}catch(N){p++,console.error(`Failed to compile config ${k.name}:`,N),D.file("config.yaml",k.config),D.file("error.txt",`Compilation failed: ${N instanceof Error?N.message:String(N)}`)}finally{x.delete(k.name),y++,a(y,e.length,Array.from(x).join(", "))}};try{const k=[...g],L=[],D=async()=>{if(c()||k.length===0)return;const N=k.shift();await $(N),await D()};for(let N=0;N<Math.min(_,k.length);N++)L.push(D());if(await Promise.all(L),c()){m.forEach(N=>N.terminate()),m.clear();return}return a(e.length,e.length,"Creating ZIP..."),await pn(l,"ergogen-export-all"),{succeededCount:j,failedCount:p}}finally{m.forEach(k=>k.terminate()),m.clear()}},$d=({isOpen:e,configs:t,injections:o,debug:r,stlPreview:i,onClose:a,"data-testid":c})=>{const[l,f]=h.useState(new Set),[d,g]=h.useState(!0),[m,x]=h.useState(!1),[y,j]=h.useState(0),[p,_]=h.useState(""),$=h.useRef(!1);if(h.useEffect(()=>{e&&(f(new Set(t.map(I=>I.id))),x(!1),j(0),_(""),$.current=!1)},[e,t]),!e)return null;const k=I=>{f(I?new Set(t.map(z=>z.id)):new Set)},L=(I,z)=>{const W=new Set(l);z?W.add(I):W.delete(I),f(W)},D=async()=>{if(l.size===0)return;x(!0),j(0),_(""),$.current=!1;const I=t.filter(z=>l.has(z.id));M("bulk_download_started",{selected_configs_count:l.size,only_configs:d});try{const z=await jd(I,o,r,i,d,(W,w,E)=>{j(W),_(E)},()=>$.current);$.current||(z&&z.succeededCount===0&&z.failedCount>0?M("bulk_download_failed",{selected_configs_count:l.size,failed_configs_count:z.failedCount,only_configs:d,failure_reason:"all_configs_failed"}):z&&z.failedCount>0?M("bulk_download_partial",{selected_configs_count:l.size,failed_configs_count:z.failedCount,only_configs:d}):M("bulk_download_completed",{selected_configs_count:l.size,only_configs:d}))}catch(z){console.error("Error during bulk download:",z),M("bulk_download_failed",{selected_configs_count:l.size,only_configs:d,failure_reason:"export_threw",...z instanceof fr?{error_code:z.code}:{}})}finally{$.current||a()}},N=()=>{m&&!$.current&&M("bulk_download_cancelled",{selected_configs_count:l.size,completed_configs_count:y,only_configs:d}),$.current=!0,a()},P=l.size>0?y/l.size*100:0;return n.jsx(Cd,{"data-testid":c,children:n.jsxs(Sd,{"data-testid":c&&`${c}-box`,children:[n.jsx(Ed,{children:"Download Configurations"}),m?n.jsxs(n.Fragment,{children:[n.jsxs(Bd,{children:[n.jsx(Td,{children:n.jsx(Gd,{style:{width:`${P}%`}})}),n.jsxs(Hd,{children:[n.jsx(Kd,{children:p?p.includes(", ")?n.jsxs("div",{children:["Generating:",n.jsx(Vd,{children:p.split(", ").map(I=>n.jsx("li",{children:I},I))})]}):n.jsxs(er,{children:["Generating ",p]}):n.jsx(er,{children:"Preparing..."})}),n.jsxs(qd,{children:[y," / ",l.size]})]})]}),n.jsx(Qo,{children:n.jsx(Jd,{onClick:N,size:"medium",children:"Cancel"})})]}):n.jsxs(n.Fragment,{children:[n.jsx(Pd,{children:t.map(I=>{const z=l.has(I.id);return n.jsx(Ld,{children:n.jsxs(Kr,{htmlFor:`bulk-check-${I.id}`,children:[n.jsx(Rd,{id:`bulk-check-${I.id}`,checked:z,onChange:W=>L(I.id,W.target.checked)}),n.jsx(Dd,{$checked:z}),n.jsx(zd,{children:I.name})]})},I.id)})}),n.jsxs(Id,{children:[n.jsx(Zo,{onClick:()=>k(!0),children:"Select All"}),n.jsx(Zo,{onClick:()=>k(!1),children:"Deselect All"})]}),n.jsxs(Ad,{children:[n.jsx(Nd,{children:"Only download configs"}),n.jsxs(Wd,{$checked:d,htmlFor:"only-configs-switch",children:[n.jsx(Ud,{type:"checkbox",id:"only-configs-switch",checked:d,onChange:I=>g(I.target.checked)}),n.jsx(Od,{$checked:d}),n.jsx(Fd,{$checked:d})]})]}),!d&&n.jsxs(Md,{children:[n.jsx("span",{className:"material-symbols-outlined",children:"warning"}),n.jsx("span",{children:"Warning: Exporting generated outputs for multiple configurations may take a long time depending on the number of selected configurations, their complexity, and CPU speed."})]}),n.jsxs(Qo,{children:[n.jsx(Vr,{onClick:N,size:"medium",children:"Cancel"}),n.jsxs(he,{onClick:D,disabled:l.size===0,size:"medium",children:["Download (",l.size,")"]})]})]})]})})},Cd=u.div`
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
`,Sd=u.div`
  background-color: ${s.colors.backgroundLight};
  border: 1px solid ${s.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,Ed=u.h2`
  margin: 0 0 1rem 0;
  font-size: ${s.fontSizes.h3};
  color: ${s.colors.text};
`,Id=u.div`
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 1.5rem;
`,Zo=u.button`
  background: none;
  border: none;
  color: ${s.colors.textDark};
  font-size: 11px;
  font-weight: ${s.fontWeights.regular};
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s ease;

  &:hover {
    background-color: ${s.colors.border};
    color: ${s.colors.white};
  }
`,Pd=u.div`
  border: 1px solid ${s.colors.border};
  background-color: ${s.colors.background};
  border-radius: 6px;
  padding: 0.5rem;
  max-height: 200px;
  overflow-y: auto;
  margin-bottom: 0.5rem;
  display: flex;
  flex-direction: column;
  gap: 6px;
`,Ld=u.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,zd=u.span`
  color: ${s.colors.text};
  font-size: 13px;
  user-select: none;
`,Kr=u.label`
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  width: 100%;
  padding: 4px 0;
`,Rd=u.input.attrs({type:"checkbox"})`
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;
`,Dd=u.div`
  width: 16px;
  height: 16px;
  background-color: ${e=>e.$checked?s.colors.accent:"transparent"};
  border: 2px solid
    ${e=>e.$checked?s.colors.accent:s.colors.border};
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
    border: solid ${s.colors.white};
    border-width: 0 2px 2px 0;
    transform: rotate(45deg) translate(-0.5px, -1px);
  }

  ${Kr}:hover & {
    border-color: ${s.colors.accent};
  }
`,Ad=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  margin-bottom: 1rem;
`,Nd=u.span`
  color: ${s.colors.text};
  font-size: ${s.fontSizes.base};
  user-select: none;
`,Wd=u.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: pointer;
`,Ud=u.input`
  opacity: 0;
  width: 0;
  height: 0;
`,Od=u.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?s.colors.accent:s.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,Fd=u.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?"18px":"2px"};
  width: 16px;
  height: 16px;
  background-color: ${s.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,Md=u.div`
  background-color: ${s.colors.warning};
  border: 1px solid ${s.colors.warningDark};
  border-radius: 6px;
  padding: 10px 12px;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  color: ${s.colors.warningDark};
  font-size: 13px;
  line-height: 1.4;

  .material-symbols-outlined {
    font-size: 18px;
    flex-shrink: 0;
    margin-top: 1px;
    color: ${s.colors.warningDark};
  }
`,Qo=u.div`
  display: flex;
  gap: 0.75rem;
  justify-content: flex-end;
  margin-top: auto;
`,Bd=u.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 1.5rem;
`,Td=u.div`
  background-color: ${s.colors.border};
  height: 8px;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 8px;
  width: 100%;
`,Gd=u.div`
  background-color: ${s.colors.accent};
  height: 100%;
  transition: width 0.15s ease-out;
`,Hd=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
`,Kd=u.div`
  color: ${s.colors.text};
  max-width: 80%;
`,er=u.span`
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Vd=u.ul`
  margin: 4px 0 0 16px;
  padding: 0;
  list-style-type: disc;
  color: ${s.colors.textDark};
  font-size: 13px;
  text-align: left;
  max-height: 80px;
  overflow-y: auto;

  li {
    margin-bottom: 2px;
  }
`,qd=u.span`
  color: ${s.colors.textDark};
  font-weight: ${s.fontWeights.semiBold};
`,Vr=u(he)`
  background-color: ${s.colors.backgroundLighter};
  color: ${s.colors.textDark};

  &:hover {
    background-color: ${s.colors.buttonHover};
  }
`,Jd=u(Vr)`
  width: 100%;
`;function Yd(){return!!(window.location.hostname==="localhost"||window.location.hostname==="[::1]"||window.location.hostname.match(/^127(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}$/))}function Xd(e,t,o){e.addEventListener("statechange",()=>{var r,i;e.state==="installed"&&(navigator.serviceWorker.controller?(console.log("[SW] New content is available. Will be used when all existing tabs are closed or you reload."),(r=o==null?void 0:o.onUpdate)==null||r.call(o,t)):(console.log("[SW] Content is cached for offline use."),(i=o==null?void 0:o.onSuccess)==null||i.call(o,t)))})}async function qr(e,t){var o;try{const r=await navigator.serviceWorker.register(e);let i=null;const a=c=>{c===null||c===i||(i=c,Xd(c,r,t))};r.addEventListener("updatefound",()=>a(r.installing)),r.waiting&&navigator.serviceWorker.controller?(o=t==null?void 0:t.onUpdate)==null||o.call(t,r):a(r.installing)}catch(r){console.error("[SW] Error during service worker registration:",r)}}async function Zd(e,t){try{const o=await fetch(e,{headers:{"Service-Worker":"script"}}),r=o.headers.get("content-type");o.status===404||r!==null&&r.indexOf("javascript")===-1?(await(await navigator.serviceWorker.ready).unregister(),window.location.reload()):await qr(e,t)}catch{console.log("[SW] No internet connection found. App is running in offline mode.")}}function Qd(e){!("serviceWorker"in navigator)||new URL("/",window.location.href).origin!==window.location.origin||window.addEventListener("load",()=>{const o="/service-worker.js";Yd()?(Zd(o,e),navigator.serviceWorker.ready.then(()=>{console.log("[SW] This web app is being served cache-first by a service worker. See https://cra.link/PWA for more details.")})):qr(o,e)})}const eu=({report:e,onAccept:t,onCancel:o,"data-testid":r})=>n.jsx(tu,{"data-testid":r,children:n.jsxs(nu,{"data-testid":r&&`${r}-box`,children:[n.jsx(ou,{children:"Version Compatibility Warning"}),n.jsx(ru,{children:"The shared link was created under a different environment. You may experience compatibility issues."}),n.jsxs(iu,{children:[e.guiWarning&&n.jsxs(Zt,{"data-testid":r&&`${r}-gui-warning`,children:[n.jsxs(Qt,{children:["GUI Version Mismatch",n.jsx(en,{"data-testid":"gui-mismatch-badge",children:"Mismatch"})]}),n.jsxs(tn,{children:["The shared link was created with a newer version of the GUI (",n.jsxs("strong",{children:["v",e.guiWarning.shared]}),") than your current version (",n.jsxs("strong",{children:["v",e.guiWarning.current]}),"). Some interface options or features may not function as expected."]})]}),e.ergogenWarning&&n.jsxs(Zt,{"data-testid":r&&`${r}-ergogen-warning`,children:[n.jsxs(Qt,{children:["Ergogen Version Mismatch",n.jsx(en,{"data-testid":"ergogen-mismatch-badge",children:"Mismatch"})]}),n.jsxs(tn,{children:["The shared link was created with a newer version of Ergogen (",n.jsx("strong",{children:e.ergogenWarning.shared}),") than your current version (",n.jsx("strong",{children:e.ergogenWarning.current}),"). Some features or syntax might not be supported."]})]}),e.customErgogenWarning&&n.jsxs(Zt,{"data-testid":r&&`${r}-custom-ergogen-warning`,children:[n.jsxs(Qt,{children:["Custom Ergogen Version Used",n.jsx(en,{"data-testid":"custom-version-badge",children:"Custom"})]}),n.jsxs(tn,{children:["The shared link was created using a custom version of Ergogen:"," ",n.jsx("strong",{children:e.customErgogenWarning.shared}),".",n.jsx("br",{}),"You can investigate the repository used here:",n.jsx("br",{}),n.jsx(su,{href:e.customErgogenWarning.url,target:"_blank",rel:"noopener noreferrer","data-testid":r&&`${r}-custom-repo-link`,children:e.customErgogenWarning.label})]})]})]}),n.jsxs(au,{children:[n.jsx(lu,{onClick:o,size:"medium","data-testid":r&&`${r}-cancel`,"aria-label":"Cancel configuration loading",children:"Cancel"}),n.jsx(cu,{onClick:t,size:"medium","data-testid":r&&`${r}-accept`,"aria-label":"Accept and load configuration",children:"Accept and Load"})]})]})}),tu=u.div`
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
`,nu=u.div`
  background-color: ${s.colors.backgroundLight};
  border: 1px solid ${s.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 550px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,ou=u.h2`
  margin: 0 0 0.5rem 0;
  font-size: ${s.fontSizes.h3};
  color: ${s.colors.error};
`,ru=u.p`
  margin: 0 0 1.5rem 0;
  font-size: ${s.fontSizes.base};
  color: ${s.colors.textDarker};
  line-height: 1.4;
`,iu=u.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
`,Zt=u.div`
  background-color: ${s.colors.backgroundLighter};
  border-left: 4px solid ${s.colors.warningDark};
  padding: 1rem;
  border-radius: 4px;
`,Qt=u.div`
  font-size: ${s.fontSizes.base};
  font-weight: ${s.fontWeights.bold};
  color: ${s.colors.warningDark};
  margin-bottom: 0.25rem;
`,en=u.span`
  background-color: ${s.colors.warningDark};
  color: ${s.colors.white};
  font-size: 10px;
  padding: 2px 6px;
  border-radius: 4px;
  margin-left: 8px;
  font-weight: ${s.fontWeights.semiBold};
  text-transform: uppercase;
  display: inline-block;
  vertical-align: middle;
`,tn=u.div`
  font-size: ${s.fontSizes.bodySmall};
  color: ${s.colors.textDark};
  line-height: 1.5;

  strong {
    color: ${s.colors.text};
  }
`,su=u.a`
  display: inline-block;
  margin-top: 0.5rem;
  color: ${s.colors.accent};
  text-decoration: underline;
  word-break: break-all;

  &:hover {
    color: ${s.colors.accentSecondary};
  }
`,au=u.div`
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
`,cu=u(he)`
  background-color: ${s.colors.accent};
  color: ${s.colors.white};

  &:hover {
    background-color: ${s.colors.accentDark};
  }
`,lu=u(he)`
  background-color: ${s.colors.backgroundLighter};
  color: ${s.colors.textDark};

  &:hover {
    background-color: ${s.colors.buttonHover};
  }
`;let tr=null,nr=!1;const du=()=>{nr||(tr=Wr(),nr=!0);const e=tr,t=[];let o=null;const r=e!=null&&e.success?e.config:null,[i,a]=h.useState(null);return h.useEffect(()=>{a(r)},[r]),e&&(e.success||(o=e.message,console.error("[App] Failed to load shared configuration from hash",{error:e.error,message:e.message,hashLength:window.location.hash.length})),window.history.replaceState(null,"",window.location.pathname+window.location.search)),n.jsx(js,{initialInjectionInput:t,hashError:o,children:n.jsx(hu,{hasInitialSharedConfig:r!==null,pendingSharedConfig:i})})};function uu(){const[e,t]=h.useState(null),o=new URLSearchParams(window.location.search).has("force_update");if(h.useEffect(()=>{Qd({onUpdate:r=>{t(r)}})},[]),o)return()=>{console.log("[SW] Force-update triggered via ?force_update URL parameter."),window.location.reload()};if(e)return()=>{let r;if("serviceWorker"in navigator){let a=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{a||(a=!0,r&&clearTimeout(r),window.location.reload())})}const i=e.waiting;i?(i.postMessage({type:"SKIP_WAITING"}),r=setTimeout(()=>{window.location.reload()},1e3)):window.location.reload()}}function pu(){const[e,t]=h.useState(null),[o,r]=h.useState(!1),[i,a]=h.useState(!1),c=new URLSearchParams(window.location.search).has("force_install");return h.useEffect(()=>{(()=>{const x=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(display-mode: standalone)").matches,y=window.navigator.standalone===!0;a(x||y)})();const g=x=>{x.preventDefault(),t(x),console.log("[PWA] beforeinstallprompt event fired and captured.")},m=()=>{console.log("[PWA] appinstalled event fired."),a(!0),r(!1)};return window.addEventListener("beforeinstallprompt",g),window.addEventListener("appinstalled",m),()=>{window.removeEventListener("beforeinstallprompt",g),window.removeEventListener("appinstalled",m)}},[]),{onInstall:()=>{M("pwa_install_click"),r(!0),e?(e.prompt(),e.userChoice.then(d=>{d.outcome==="accepted"?(console.log("[PWA] User accepted the install prompt"),M("pwa_install_accepted"),a(!0)):(console.log("[PWA] User dismissed the install prompt"),M("pwa_install_dismissed")),r(!1),t(null)})):(console.log("[PWA] Install prompt triggered (deferredPrompt is not available on this device/browser)"),alert('PWA installation is not supported by this browser or is restricted on this device. If you are on iOS/iPadOS, please open this site in Safari and select "Add to Home Screen" from the Share menu.'),r(!1))},isAvailable:!!e||c,isInstalled:i,isInstalling:o}}const hu=({hasInitialSharedConfig:e,pendingSharedConfig:t})=>{var P;const o=ve(),r=o==null?void 0:o.configInput,i=lr(),a=uu(),c=pu(),l=h.useRef(0);l.current=((P=o==null?void 0:o.configs)==null?void 0:P.length)||0,h.useEffect(()=>{M("page_view",{page_path:i.pathname,stored_configs_count:l.current})},[i.pathname]);const f=h.useRef(!1),[d,g]=h.useState(e),{currentConflict:m,processInjectionsWithConflictResolution:x,handleConflictResolution:y,handleConflictCancel:j}=St({setInjectionInput:I=>o==null?void 0:o.setInjectionInput(I),setConfigInput:I=>o==null?void 0:o.loadPreview(I),generateNow:async(I,z,W)=>{o&&await o.generateNow(I,z,W)},getCurrentInjections:()=>(o==null?void 0:o.injectionInput)||[],onComplete:async(I,z)=>{localStorage.setItem("ergogen:injection",JSON.stringify(z)),o==null||o.loadPreview(I)},setError:I=>o==null?void 0:o.setError(I)}),[p,_]=h.useState(null),$=(I,z)=>{const W=$t.version,w=yn("github:ergogen/ergogen#v4.3.0");let E=!0,v,O,F;if(I){const A=Oe(W),H=Oe(I);A&&H&&!nn(A,H)&&(E=!1,v={current:W,shared:I})}if(z){if(wi(z)&&z!==w){E=!1;const ee=xn(z);F={shared:z,url:ee.url,label:ee.label}}const A=fo(w)||nt(),H=fo(z);if(H){const ee=Oe(A),Z=Oe(H);ee&&Z&&!nn(ee,Z)&&(E=!1,O={current:A,shared:H})}}return{isCompatible:E,guiWarning:v,ergogenWarning:O,customErgogenWarning:F}},k=h.useCallback((I,z)=>{o&&(z!==void 0&&z.length>0?x(z,I).catch(W=>{console.error("[App] Error processing injections:",W),o.setError(`Failed to process injections: ${W instanceof Error?W.message:"Unknown error"}`)}):(o.loadPreview(I),o.generateNow(I,o.injectionInput,{pointsonly:!1})))},[o,x]),L=()=>{var I;p&&(M("shared_config_accepted",{has_injections:!!(p.injections&&p.injections.length>0),injections_count:((I=p.injections)==null?void 0:I.length)||0}),k(p.config,p.injections),_(null))},D=()=>{var I;p&&M("shared_config_declined",{has_injections:!!(p.injections&&p.injections.length>0),injections_count:((I=p.injections)==null?void 0:I.length)||0}),_(null)};h.useEffect(()=>{if(!o||!t||f.current)return;f.current=!0,g(!1);const I=$(t.guiVersion,t.ergogenVersion);I.isCompatible?k(t.config,t.injections):_({config:t.config,injections:t.injections,report:I})},[o,t,k]),h.useEffect(()=>{if(!o)return;const I=()=>{const z=Wr();if(z)if(z.success){const W=z.config,w=$(W.guiVersion,W.ergogenVersion);w.isCompatible?k(W.config,W.injections):_({config:W.config,injections:W.injections,report:w}),window.history.replaceState(null,"",window.location.pathname+window.location.search)}else console.error("[App] Failed to load shared configuration from hash (hashchange)",{error:z.error,message:z.message,hashLength:window.location.hash.length}),o.setError(z.message),window.history.replaceState(null,"",window.location.pathname+window.location.search)};return window.addEventListener("hashchange",I),()=>{window.removeEventListener("hashchange",I)}},[o,k]);const N=d||p!==null||m!==null;return n.jsxs(n.Fragment,{children:[p&&n.jsx(eu,{report:p.report,onAccept:L,onCancel:D,"data-testid":"share-compatibility-dialog"}),m&&n.jsx(vt,{injectionName:m.name,injectionType:m.type,onResolve:y,onCancel:j,"data-testid":"conflict-dialog"}),(o==null?void 0:o.isBulkDownloadOpen)&&n.jsx($d,{isOpen:o.isBulkDownloadOpen,configs:o.configs,injections:o.injectionInput,debug:o.debug,stlPreview:o.stlPreview,onClose:()=>o.setIsBulkDownloadOpen(!1),"data-testid":"bulk-download-dialog"}),n.jsx(Il,{onUpdate:a}),n.jsx(Wl,{visible:(o==null?void 0:o.isGenerating)??!1,"data-testid":"loading-bar"}),n.jsx(Ol,{}),n.jsx(Vl,{isOpen:(o==null?void 0:o.showSideNav)??!1,onClose:()=>o==null?void 0:o.setShowSideNav(!1),"data-testid":"side-navigation"}),n.jsx(fu,{children:n.jsxs(ci,{children:[n.jsx(Nt,{path:"/",element:r?n.jsx(xc,{pwaState:c}):N?null:n.jsx(ho,{to:{pathname:"/new",search:i.search},replace:!0})}),n.jsx(Nt,{path:"/new",element:n.jsx(cl,{})}),n.jsx(Nt,{path:"*",element:n.jsx(ho,{to:"/",replace:!0})})]})}),(o==null?void 0:o.currentConflict)&&n.jsx(vt,{injectionName:o.currentConflict.name,injectionType:o.currentConflict.type,onResolve:o.handleConflictResolution,onCancel:o.handleConflictCancel,"data-testid":"conflict-resolution-dialog"})]})},fu=u.div`
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  overflow: auto;
`;let or=!1;const gu=e=>{or||(e.editor.defineTheme("ergogen-theme",{base:"vs-dark",inherit:!0,rules:[],colors:{"editor.background":s.colors.backgroundLight}}),or=!0)};xr();const mu=u.div`
  display: flex;
  flex-direction: column;
  color: #ffffff;
  height: 100%;
  width: 100%;
  font-family: 'Roboto', sans-serif;
`,wu=li`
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
    font-family: ${s.fonts.body};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    color: ${s.colors.text};
  }

  code {
    font-family: ${s.fonts.code};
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
`;ur.config({paths:{vs:"/monaco/vs"}});ur.init().then(e=>{gu(e);const t=document.getElementById("root");di.createRoot(t).render(n.jsx(cr.StrictMode,{children:n.jsx(ui,{basename:("/".startsWith("."),"/"),children:n.jsxs(mu,{children:[n.jsx(wu,{}),n.jsx(du,{})]})})}))});export{xt as a,s as t};
