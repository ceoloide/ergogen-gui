const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/PcbPreview-DE4793TW.js","assets/vendor-VmiblGc0.js","assets/StlPreview-BQVWsboR.js","assets/three-DkNIYOZC.js","assets/js-yaml-DW8Bub87.js","assets/jszip-DM5kEkwd.js"])))=>i.map(i=>d[i]);
var ni=Object.defineProperty;var oi=(e,t,o)=>t in e?ni(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var Ve=(e,t,o)=>oi(e,typeof t!="symbol"?t+"":t,o);import{f as Xe,r as f,h as fo,i as rr,j as n,k as ir,y as u,O as jt,p as sr,l as ri,m as ii,n as ar,o as cr,q as si,t as ai,v as mn,w as lr,L as dr,x as ci,z as Nt,N as ho,A as li,B as ur,e as di,C as ui}from"./vendor-VmiblGc0.js";import{j as ge}from"./js-yaml-DW8Bub87.js";import{J as bn}from"./jszip-DM5kEkwd.js";import{_ as pr}from"./three-DkNIYOZC.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function o(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(i){if(i.ep)return;i.ep=!0;const a=o(i);fetch(i.href,a)}})();const wn=()=>{if(typeof window>"u"||!("Worker"in window))return null;try{return new Worker(new URL("/assets/ergogen.worker-C0JB13y3.js",import.meta.url),{type:"module"})}catch(e){return console.error("Failed to create worker:",e),null}},fr=()=>{if(typeof window>"u"||!("Worker"in window))return null;try{return new Worker(new URL("/assets/jscad.worker-C8nLBdOi.js",import.meta.url),{type:"module"})}catch(e){return console.error("Failed to create JSCAD worker:",e),null}},pi="0.20.1",$t={version:pi},Qe={GENERATION_WORKER_FAILED:{kind:"app",message:"The generation worker failed to load or threw an uncaught error.",fix:"Reload the page. If the error comes back, report it with this console output."},STL_WORKER_FAILED:{kind:"app",message:"The STL conversion worker failed to load or threw an uncaught error.",fix:"Reload the page. If the error comes back, turn off STL Preview in the settings and report the error with this console output."},STL_PREVIEW_FAILED:{kind:"app",message:"The 3D preview of a case failed to render.",fix:"Check that the browser has WebGL turned on. If the error comes back, turn off STL Preview in the settings and report the error with this console output."},CONFIG_INVALID:{kind:"config",message:"Ergogen could not generate the configuration.",fix:"Correct the configuration as the error under the editor says, then generate again."},INJECTION_INVALID:{kind:"config",message:"A custom footprint or template could not be loaded.",fix:"Correct or delete the custom footprint or template that the error names, then generate again."},UNCLASSIFIED:{kind:"app",message:"The app caught an error that has no diagnostic code.",fix:"Report the error with this console output, so that a maintainer can give it a code."}};class hr extends Error{constructor(o,r){super(Qe[o].message,r);Ve(this,"code");this.name="DiagnosticError",this.code=o}}const fi="https://github.com/ceoloide/ergogen-gui/blob/main/docs/diagnostics.md",hi=".agents/skills/ergogen-gui-diagnostics/SKILL.md",gi=e=>e.toLowerCase(),mi=(e,t,o)=>{const r=Qe[e],i=gi(e);return[`${e}: ${r.message}`,...o===r.message?[]:[`Error: ${o}`],`Location: ${t}`,`Fix: ${r.fix}`,`Docs: ${fi}#${i}`,`Agents: ${hi}#${i}`].join(`
`)},xn=e=>{const t=`v${Xe.version}`,o=Xe.version,r=Xe.repository,i=r.startsWith("github:")?r.replace("github:","https://github.com/"):r.replace(/^git\+/,"").replace(/\.git$/,"");if(!e)return{label:t,url:i,displayText:o,isCustom:!1,isHash:!1,isTag:!1};if(e.includes("@")){const k=e.split("@"),j=k[1]||e;return{label:e,url:e.startsWith("ergogen@")?`${i}/releases/tag/v${j}`:`https://www.npmjs.com/package/${k[0]}`,displayText:j,isCustom:!0,isHash:!1,isTag:!0}}const a=e.startsWith("github:")?e.slice(7):e,[c,l]=a.split("#"),h=c==="ergogen/ergogen",d=`https://github.com/${c}`;if(h){if(!l)return{label:"latest",url:d,displayText:o,isCustom:!1,isHash:!1,isTag:!1};if(/^v\d+\.\d+\.\d+$/.test(l))return{label:l,url:`${d}/releases/tag/${l}`,displayText:l.slice(1),isCustom:!1,isHash:!1,isTag:!0};const k=l.length===40&&/^[0-9a-fA-F]{40}$/.test(l),j=k?t:l,p=k?`${d}/commit/${l}`:`${d}/tree/${l}`;return{label:l,url:p,displayText:j,isCustom:!0,isHash:k,isTag:!k}}if(!l)return{label:a,url:d,displayText:o,isCustom:!0,isHash:!1,isTag:!1};const g=l.length===40&&/^[0-9a-fA-F]{40}$/.test(l),m=g?t:l,y=g?`${d}/commit/${l}`:`${d}/tree/${l}`;return{label:a,url:y,displayText:m,isCustom:!0,isHash:g,isTag:!g}},yn=e=>{if(e.includes("@")){const i=e.split("@"),a=i[1]||e,c=i[0];return`github:${c==="ergogen"?"ergogen/ergogen":c}#v${a}`}const t=e.startsWith("github:")?e.slice(7):e,[o,r]=t.split("#");return r?`github:${o}#${r}`:`github:${o}#v${Xe.version}`},Oe=e=>{const o=e.replace(/^v/,"").match(/^(\d+)\.(\d+)\.(\d+)/);return o?[Number(o[1]),Number(o[2]),Number(o[3])]:null},nn=(e,t)=>{for(let o=0;o<3;o++){if(e[o]>t[o])return!0;if(e[o]<t[o])return!1}return!0},go=e=>{const t=e.match(/(?:^|#|@|v)(\d+\.\d+\.\d+)/);return t?t[1]:null},bi=e=>{const t=e.startsWith("github:")?e.slice(7):e,[o]=t.split("#");return!e.startsWith("github:")&&!e.includes("/")?!1:o!=="ergogen/ergogen"},gr=()=>{if(typeof window>"u")return!1;const e=window.navigator;return typeof window.matchMedia=="function"&&window.matchMedia("(display-mode: standalone)").matches||e.standalone===!0},mr=e=>{if(typeof window>"u")return!0;if(window.__FORCE_ANALYTICS__===!0||e.startsWith("G-TEST"))return!1;const t=window.location.hostname;return!!(t==="localhost"||t==="127.0.0.1"||t==="[::1]"||t.endsWith(".localhost"))},wi=()=>{if(typeof document>"u"||!document.cookie)return;const e=document.cookie.split(";");for(const t of e){const o=t.indexOf("="),r=(o>-1?t.substring(0,o):t).trim();if(r.startsWith("_ga")){document.cookie=`${r}=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`;const a=window.location.hostname.split(".");for(;a.length>0;){const c=a.join(".");document.cookie=`${r}=; Path=/; Domain=.${c}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,document.cookie=`${r}=; Path=/; Domain=${c}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,a.shift()}}}},xi=()=>{if(!(typeof indexedDB>"u"))try{indexedDB.deleteDatabase("workbox-background-sync")}catch{}},br=()=>typeof window>"u"||!window.location?void 0:`${window.location.origin&&window.location.origin!=="null"?window.location.origin:`${window.location.protocol||"https:"}//${window.location.hostname||"localhost"}`}${window.location.pathname||"/"}`,mt=()=>{if(typeof document>"u"||!document.referrer)return{};let e;try{e=new URL(document.referrer)}catch{return{}}return{page_referrer:e.origin===window.location.origin?`${e.origin}${e.pathname}`:document.referrer}},wr="ergogen:consent:sendUsageMetrics",yi="ergogen:config:sendUsageMetrics",ki="ergogen:settings";let wt;const mo=e=>{const t=localStorage.getItem(e);if(t!==null)try{const o=JSON.parse(t);return typeof o=="boolean"?o:void 0}catch{return}},_i=()=>{const e=localStorage.getItem(ki);if(e!==null)try{const t=JSON.parse(e);return t&&typeof t=="object"&&typeof t.sendUsageMetrics=="boolean"?t.sendUsageMetrics:void 0}catch{return}},Ct=()=>{if(typeof window>"u")return!1;if(wt!==void 0)return wt;try{const e=mo(wr);if(e!==void 0)return e;if(mo(yi)===!1||_i()===!1)return!1}catch{return!1}return!gr()},vi=e=>{try{localStorage.setItem(wr,JSON.stringify(e)),wt=void 0}catch{wt=e}};let qe=!1;const xr=()=>{var i;if(typeof window>"u")return;const e=Ct(),t="G-46F2L343EK",o=mr(t),r=document.getElementById("gtag-script");if(r||(qe=!1),e&&t&&!o){delete window["ga-disable-"+t];const a=window,c={send_page_view:!1,allow_google_signals:!1,allow_ad_personalization_signals:!1},l=()=>{var h;return(h=a.gtag)==null?void 0:h.call(a,"set",{page_location:br(),...mt()})};if(r)qe&&(l(),(i=a.gtag)==null||i.call(a,"config",t,{...c,...mt()}),qe=!1);else{const h=document.createElement("script");h.async=!0,h.src=`https://www.googletagmanager.com/gtag/js?id=${t}`,h.id="gtag-script",document.head.appendChild(h);const d=a.dataLayer||[];a.dataLayer=d,a.gtag=function(){d.push(arguments)},a.gtag("js",new Date),l(),a.gtag("config",t,{...c,...mt()}),qe=!1}Pi()}else window["ga-disable-"+t]=!0,r&&(qe=!0),wi(),xi(),Li()},ji=new Set(["yaml","yml","json","zip","ekb"]),$i=e=>{const t=e.lastIndexOf("."),o=t>=0?e.slice(t+1).toLowerCase():"";return ji.has(o)?o:"other"},Ci=new Set(["footprint","outline","template"]),yr=e=>Ci.has(e)?e:"other",Si=100,Ei=/^at\s|^[^\s@]*@\S+:\d+:\d+$/,Ii=e=>{if(!e.stack)return;const t=String(e),r=(e.stack.startsWith(t)?e.stack.slice(t.length):e.stack).split(`
`).map(i=>i.trim()).filter(i=>Ei.test(i));return r.length>0?r.join(" ").slice(0,Si):void 0},F=(e,t)=>{if(Ct()&&!mr("G-46F2L343EK")&&window.gtag){const r={page_location:br(),...mt()};window.gtag("set",r),window.gtag("event",e,{...r,gui_version:$t.version,ergogen_version:yn("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935"),is_pwa:gr(),...t})}},xt=(e,t,o,r="UNCLASSIFIED")=>{const i=e instanceof Error?e.message:e,a=e instanceof hr?e.code:r;console.error(mi(a,o,i)),F("exception",{description:`[${o}] ${a}`,fatal:t,error_stack:e instanceof Error?Ii(e):void 0,error_code:a,error_kind:Qe[a].kind,error_location:o})};let yt=!1;const kr=e=>{xt(e.error||e.message,!1,"unhandled_error")},_r=e=>{xt(e.reason||"Unhandled Promise Rejection",!1,"unhandled_rejection")},Pi=()=>{typeof window>"u"||yt||(window.addEventListener("error",kr),window.addEventListener("unhandledrejection",_r),yt=!0)},Li=()=>{typeof window>"u"||yt&&(window.removeEventListener("error",kr),window.removeEventListener("unhandledrejection",_r),yt=!1)};function zi(e){function t(d,g){return d>>>g|d<<32-g}const o=[],r=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],a=unescape(encodeURIComponent(e));for(let d=0;d<a.length;d++){const g=a.charCodeAt(d);o[d>>2]|=g<<24-d%4*8}const c=a.length;o[c>>2]|=128<<24-c%4*8;const l=(c+8>>6)+1;o[l*16-1]=c*8;for(let d=0;d<l;d++){const g=[];for(let P=0;P<16;P++)g[P]=o[d*16+P]||0;for(let P=16;P<64;P++){const R=t(g[P-15],7)^t(g[P-15],18)^g[P-15]>>>3,N=t(g[P-2],17)^t(g[P-2],19)^g[P-2]>>>10;g[P]=g[P-16]+R+g[P-7]+N|0}let m=r[0],y=r[1],k=r[2],j=r[3],p=r[4],v=r[5],$=r[6],_=r[7];for(let P=0;P<64;P++){const R=t(p,6)^t(p,11)^t(p,25),N=p&v^~p&$,I=_+R+N+i[P]+g[P]|0,E=t(m,2)^t(m,13)^t(m,22),L=m&y^m&k^y&k,W=E+L|0;_=$,$=v,v=p,p=j+I|0,j=k,k=y,y=m,m=I+W|0}r[0]=r[0]+m|0,r[1]=r[1]+y|0,r[2]=r[2]+k|0,r[3]=r[3]+j|0,r[4]=r[4]+p|0,r[5]=r[5]+v|0,r[6]=r[6]+$|0,r[7]=r[7]+_|0}let h="";for(let d=0;d<8;d++){const g=r[d];h+=(g>>>24&255).toString(16).padStart(2,"0"),h+=(g>>>16&255).toString(16).padStart(2,"0"),h+=(g>>>8&255).toString(16).padStart(2,"0"),h+=(g&255).toString(16).padStart(2,"0")}return h}function on(e,t){if(!e||typeof e!="object")return!1;const o=e;for(const r of t)if(o[r]===!0)return!0;for(const r of Object.keys(o))if(on(o[r],t))return!0;return!1}const Wt=e=>Math.round((e+Number.EPSILON)*100)/100,bo=e=>{if(!e||typeof e!="object")return;const t=e.meta;if(!t||typeof t!="object")return;const o=t.zone;if(o){if(typeof o=="object"&&o!==null)return o.name;if(typeof o=="string")return o}};function Ri(e,t,o,r){const i=ge.load(e)||{},a=ge.load(t)||{},c=i.outlines||{},l=Object.keys(c),h=l.filter(T=>!T.startsWith("_")).length,d=l.length,g=Object.keys(i.pcbs||{}).length,m=Object.keys(i.cases||{}).length,y=on(i.pcbs,["reversible","reverse"]),k=on(i.points,["mirror"]),j=i.meta||{},p=j.name??"no_name",v=j.author??"no_author",$=i.points||{},_=Object.keys($.zones||{}).length,P=$.zones||{},N=Object.keys(P).filter(T=>{const B=P[T];return B&&typeof B=="object"&&("columns"in B||"rows"in B)}),I=N.length,E=I>0;let L="",W="",A="",b=0;const x=Object.keys(a);if(E){const T=[...N].sort(),B=[],O=[],G=[];for(const ee of T){const H=P[ee],ie=Object.keys((H==null?void 0:H.columns)||{}),C=Object.keys((H==null?void 0:H.rows)||{}),K=(H==null?void 0:H.mirror)===!0||typeof(H==null?void 0:H.mirror)=="object"&&(H==null?void 0:H.mirror)!==null,X=$.mirror===!0||typeof $.mirror=="object"&&$.mirror!==null,ne=K||X;let oe=x.filter(je=>{const me=a[je];if(bo(me)!==ee)return!1;if(me&&typeof me=="object"){const be=me.meta;if(be&&typeof be=="object"&&be.mirrored===!0)return!1}return!je.startsWith("mirror_")}).length;ne&&(oe*=2),B.push(ie.length),O.push(C.length),G.push(oe),b+=oe}L=B.join(","),W=O.join(","),A=G.join(",")}const U=x.map(T=>{const B=a[T],O=bo(B),ee=(O?N.includes(O):!1)?"K":"A",H=Wt((B==null?void 0:B.x)??0),ie=Wt((B==null?void 0:B.y)??0),C=Wt((B==null?void 0:B.r)??0);return{name:T,type:ee,x:H,y:ie,r:C}});U.sort((T,B)=>T.x!==B.x?T.x-B.x:T.y!==B.y?T.y-B.y:T.r!==B.r?T.r-B.r:T.name.localeCompare(B.name));const M=U.map(T=>`${T.type}${T.x.toString()};${T.y.toString()};${T.r.toString()}`).join("|"),D=`${p}|${v}|${M}`,te=zi(D).substring(0,12),Z=!k&&y?b*2:b;return{total_generation_time_ms:o,count_outlines:h,count_raw_outlines:d,count_pcbs:g,count_cases:m,is_reversible:y,is_mirrored:k,count_zones:_,matrix_zones:I,has_matrix:E,matrix_col_counts:L,matrix_row_counts:W,matrix_key_counts:A,matrix_keys:b,keyboard_keys:Z,config_id:te,previous_config_id:r}}const Fe=e=>Array.isArray(e)&&e.length===3&&typeof e[0]=="string"&&typeof e[1]=="string"&&typeof e[2]=="string",vr=(e,t,o)=>!o||o.length===0?{hasConflict:!1}:o.some(i=>Fe(i)&&i[0]===e&&i[1]===t)?{hasConflict:!0,conflictingName:t}:{hasConflict:!1},Di=(e,t)=>{if(!t||t.length===0)return[];const o=[];for(const r of e){if(!Fe(r))continue;const[i,a]=r,c=vr(i,a,t);c.hasConflict&&o.push({injection:r,conflict:c})}return o},jr=(e,t,o)=>{if(!o||o.length===0)return t;const r=new Set(o.filter(c=>Fe(c)&&c[0]===e).map(c=>c[1]));let i=1,a=`${t}_${i}`;for(;r.has(a);)i++,a=`${t}_${i}`;return a},Ut=(e,t,o)=>{const r=t?[...t]:[];for(const i of e){if(!Fe(i)){console.warn("[mergeInjectionArraysWithResolution] Skipping invalid injection format:",i);continue}const[a,c,l]=i;if(!vr(a,c,r).hasConflict)r.push([a,c,l]);else{if(o==="skip")continue;if(o==="overwrite"){const d=r.findIndex(g=>Fe(g)&&g[0]===a&&g[1]===c);d!==-1&&(r[d]=[a,c,l])}else if(o==="keep-both"){const d=jr(a,c,r);r.push([a,d,l])}}}return r},St=e=>{const[t,o]=f.useState([]),r=t.length>0?t[0]:null,[i,a]=f.useState(null),[c,l]=f.useState(null),[h,d]=f.useState(null),g=f.useCallback(async(j,p,v=null,$)=>{var E,L,W;const _=$||e.getCurrentInjections();if(j.length===0){e.setInjectionInput(_),e.setConfigInput(p),await e.generateNow(p,_,{pointsonly:!1}),await((E=e.onComplete)==null?void 0:E.call(e,p,_));return}const P=j.filter(A=>Fe(A)?!0:(console.warn("[useInjectionConflictResolution] Skipping invalid injection format:",A),!1));if(P.length===0){e.setInjectionInput(_),e.setConfigInput(p),await e.generateNow(p,_,{pointsonly:!1}),await((L=e.onComplete)==null?void 0:L.call(e,p,_));return}const R=Di(P,_);if(R.length>0&&!v){const A=R.map(b=>({injection:b.injection,conflict:b.conflict}));F("conflict_encountered",{conflict_count:R.length}),o(A),a(P),l(p),d(_);return}const I=Ut(P,_,v||"skip");e.setInjectionInput(I),e.setConfigInput(p),await e.generateNow(p,I,{pointsonly:!1}),await((W=e.onComplete)==null?void 0:W.call(e,p,I))},[e]),m=f.useCallback(async(j,p)=>{var v,$;if(!(!i||!c||t.length===0))if(p){F("conflict_resolved",{strategy:j,apply_to_all:!0,remaining_count:t.length});const _=Ut(i,h||e.getCurrentInjections(),j);e.setInjectionInput(_),e.setConfigInput(c),await e.generateNow(c,_,{pointsonly:!1}),await((v=e.onComplete)==null?void 0:v.call(e,c,_)),o([]),a(null),l(null),d(null)}else{F("conflict_resolved",{strategy:j,apply_to_all:!1,remaining_count:t.length});const _=t[0],[P,R]=_.injection,N=_.injection,I=t.slice(1);o(I);let E=[...h||e.getCurrentInjections()],L=[...i||[]];if(j==="overwrite")E=E.filter(W=>!(W[0]===P&&W[1]===R));else if(j==="skip")L=L.filter(W=>!(W[0]===P&&W[1]===R&&W[2]===N[2]));else if(j==="keep-both"){const W=jr(P,R,E),A=[P,W,N[2]];E=[...E,A],L=L.filter(b=>!(b[0]===P&&b[1]===R&&b[2]===N[2]))}if(d(E),a(L),I.length===0){const W=Ut(L,E,"skip");e.setInjectionInput(W),e.setConfigInput(c),await e.generateNow(c,W,{pointsonly:!1}),await(($=e.onComplete)==null?void 0:$.call(e,c,W)),a(null),l(null),d(null)}}},[i,c,h,t,e]),y=f.useCallback(()=>{var j;F("conflict_cancelled",{remaining_count:t.length}),o([]),a(null),l(null),d(null),(j=e.setError)==null||j.call(e,"Loading cancelled by user")},[e,t.length]);return{currentConflict:f.useMemo(()=>r?{name:r.injection[1],type:r.injection[0]}:null,[r]),processInjectionsWithConflictResolution:g,handleConflictResolution:m,handleConflictCancel:y}},Ai={templates:"4.3.0",outlines:"4.3.0"},nt=()=>Xe.version,wo=e=>{const t=e.split("-")[0].replace(/^v/,"").split(".");for(;t.length<3;)t.push("0");return t.length>3||!t.every(o=>/^\d+$/.test(o))?null:[Number(t[0]),Number(t[1]),Number(t[2])]},Ni=(e,t)=>{const o=wo(e),r=wo(t);if(!o||!r)return!1;const[i,a,c]=o,[l,h,d]=r;return i===l&&(a>h||a===h&&c>=d)},Wi=(e,t)=>{const o=Oe(t),r=Oe(Ai[e]);return o!==null&&r!==null?nn(o,r):!1},Ui=()=>({templates:"",outlines:""}),ue=e=>{if(typeof window<"u"&&window.location)try{const r=new URLSearchParams(window.location.search).get(`ff_${e}`);if(r==="true")return!0;if(r==="false")return!1}catch(o){console.warn("[FeatureFlags] Failed to check URL query parameters:",o)}const t=Ui()[e];return t==="true"?!0:t==="false"?!1:Wi(e,nt())},Oi=50*1024*1024,Fi=10*1024*1024,Ot=(e,t)=>{const o=`${t}/`;let r=e;return r.startsWith(o)&&(r=r.substring(o.length)),r=r.replace(/\.(js|svg)$/,""),r},Mi=e=>{let t=e.file("config.yaml")||e.file("config.yml");if(!t){const o=e.file(/^config\.(yaml|yml)$/i);o&&o.length>0&&(t=o[0])}if(!t)throw new Error("The archive is missing a config.yaml file in the root directory.");return t},rn=(e,t)=>{if(t&&e>Oi)throw new Error(`File exceeds the maximum size limit of 50MB for archives (current size: ${(e/(1024*1024)).toFixed(1)}MB).`);if(!t&&e>Fi)throw new Error(`File exceeds the maximum size limit of 10MB for text files (current size: ${(e/(1024*1024)).toFixed(1)}MB).`)},$r=(e,t,o)=>{const r=[];return e.forEach(i=>r.push(["footprint",i.name,i.content])),t.forEach(i=>r.push(["outline",i.name,i.content])),o.forEach(i=>r.push(["template",i.name,i.content])),r},Bi=async e=>{let t;try{t=await bn.loadAsync(e)}catch{throw new Error("The file appears to be corrupted. Please verify the file and try again.")}const r=await Mi(t).async("string"),i=[],a=[];return t.forEach((c,l)=>{if(l.dir)return;const h=c.startsWith("outlines/")&&/\.(js|svg)$/.test(c);if(!(!h&&!c.endsWith(".js"))){if(c.startsWith("footprints/")){const d=l.async("string").then(g=>{const m=Ot(c,"footprints");i.push({type:"footprint",name:m,content:g})});a.push(d)}else if(h&&ue("outlines")){const d=l.async("string").then(g=>{const m=Ot(c,"outlines");i.push({type:"outline",name:m,content:g})});a.push(d)}else if(c.startsWith("templates/")&&ue("templates")){const d=l.async("string").then(g=>{const m=Ot(c,"templates");i.push({type:"template",name:m,content:g})});a.push(d)}}}),await Promise.all(a),{config:r,injections:i}},Ti=40,Gi=3;class ae extends Error{constructor(t){super(t),this.name="RateLimitError"}}const Hi=/^[A-Z][a-z]{2}, \d{2} [A-Z][a-z]{2} \d{4} \d{2}:\d{2}:\d{2} GMT$/,Ki=e=>{const t=(e==null?void 0:e.trim())??"";let o;if(/^\d+$/.test(t))o=Number(t);else if(Hi.test(t))o=Math.ceil((Date.parse(t)-Date.now())/1e3);else return null;return o>0?o:null},Vi=e=>{const[t,o]=e<60?[e,"second"]:e<3600?[Math.ceil(e/60),"minute"]:[Math.ceil(e/3600),"hour"];return`${t} ${o}${t===1?"":"s"}`},et=(e,t)=>{const o=Ki(t.headers.get("Retry-After")),r=o===null?"":` ${Vi(o)}`;return`Too many requests to ${e}. Please wait${r} and try again.`};class tt extends Error{constructor(t){super(t),this.name="NotFoundError"}}const Cr=/^https?:\/\//i,qi=/^[a-zA-Z0-9-]+\/[a-zA-Z0-9_.-]+$/,Et=e=>{const t=e.trim();return qi.test(t)?new URL(`https://github.com/${t}`):new URL(Cr.test(t)?t:`https://${t}`)};class Ji{constructor(){Ve(this,"providersByHostname",new Map);Ve(this,"otherHostsProvider",null)}register(t,o=[]){o.length===0&&(this.otherHostsProvider=t);for(const r of o)this.providersByHostname.set(r,t)}resolveHostname(t){return this.providersByHostname.get(t)??null}resolve(t){let o;try{o=Et(t).hostname}catch{return null}return this.resolveHostname(o)??(Cr.test(t.trim())?this.otherHostsProvider:null)}}const Me=new Ji,Yi=e=>{const t=[],o=e.split(`
`);let r={};for(const i of o){const a=i.trim();if(a.startsWith("[submodule"))r.path&&r.url&&t.push({path:r.path,url:r.url}),r={};else{const c=a.indexOf("=");if(c!==-1){const l=a.substring(0,c).trim(),h=a.substring(c+1).trim();l==="path"?r.path=h:l==="url"&&(r.url=h)}}}return r.path&&r.url&&t.push({path:r.path,url:r.url}),t},xo=e=>/^[A-Za-z0-9_.-]+$/.test(e)&&e!=="."&&e!=="..",Sr=e=>{if(e.length!==2)return null;const[t,o]=e,r=o.replace(/\.git$/,"");return!xo(t)||!xo(r)?null:{owner:t,repo:r}},Xi=e=>e.startsWith("ssh://")||!e.includes("://")&&/^[^/]*:/.test(e),Zi=/^ssh:\/\/[\w.-]+@([^/:]+)(?::\d+)?\/(.*)$/,Qi=/^[\w.-]+@([^/:]+):(.*)$/,es=(e,t)=>{const r=(t.startsWith("ssh://")?Zi:Qi).exec(t);if(!r)return null;const[,i,a]=r,c=Sr(a.replace(/\/$/,"").split("/"));if(!c)return null;const l=i.toLowerCase(),h=Me.resolveHostname(l);return h instanceof ot?{provider:h,host:void 0,...c}:e.host&&new URL(e.host).hostname===l?{...e,...c}:null},ts=(e,t)=>{if(Xi(t))return es(e,t);if(!t.startsWith("./")&&!t.startsWith("../")){const a=Me.resolve(t);if(!(a instanceof ot))return null;try{const{owner:c,repo:l,host:h}=a.parseUrl(t);return{provider:a,owner:c,repo:l,host:h}}catch{return null}}const o=[e.owner,e.repo];let r=t.endsWith("/")?t.slice(0,-1):t;for(;r.startsWith("./")||r.startsWith("../");)if(r.startsWith("./"))r=r.slice(2);else{if(o.pop()===void 0)return null;r=r.slice(3)}o.push(...r.split("/"));const i=Sr(o);return i&&{...e,...i}};class ot{async fetchConfig(t){const o=this.parseUrl(t),{owner:r,repo:i,branch:a,filePath:c,isRepoRoot:l}=o,h=o.host;console.log(`[GitHub] Starting fetch of ${r}/${i}`);const d=[],g=[],m=[],y=new Map,k=async(p,v,$,_,P)=>{try{const R=await this.fetchFileContent(r,i,".gitmodules",v,h),N=Yi(R);for(const I of N)if(I.path.includes($)||I.path.includes(_)&&ue("outlines")||I.path.includes(P)&&ue("templates")){const E=I.path.includes(_),L=I.path.includes(P),W=E?_:L?P:$,A=E?g:L?m:d,b=I.path.substring(I.path.indexOf(W)+W.length+1),x=ts({provider:this,owner:r,repo:i,host:h},I.url);if(!x){console.warn(`Skipped submodule ${I.path}: the app cannot read its URL`);continue}const U=T=>x.provider.fetchFootprintsFromDirectory(x.owner,x.repo,"",T,E?[".js",".svg"]:[".js"],x.host),M=y.get(I.path);let D=[],Y="the listing of its folder gives no pinned commit";if(M)try{D=await U(M),Y=`no file loaded at its pinned commit ${M}`}catch(T){if(T instanceof ae)throw T;Y=T instanceof tt?`its repository has no commit ${M}`:`the read at its pinned commit ${M} failed with ${T}`}let te="";if(D.length)te=`at its pinned commit ${M}`;else for(const T of["main","master"])try{D=await U(T),te=`from its branch ${T}, because ${Y}`;break}catch(B){if(B instanceof ae)throw B;if(!(B instanceof tt)||T==="master"){console.warn(`Failed to fetch submodule footprints of ${I.path}`);break}}te&&console.log(`[GitHub] Read submodule ${I.path} ${te}`);const Z=D.map(T=>({name:b?`${b}/${T.name}`:T.name,content:T.content}));A.push(...Z)}}catch(R){if(R instanceof ae)throw R}};if(!l){if(!c)throw new Error("Invalid URL. File path not specified.");const p=await this.fetchFileContent(r,i,c,a,h);rn(p.length,!1);const v=c.split("/").pop()||"";if(!(v==="config.yaml"||v==="config.yml"))return{config:p,footprints:[],outlines:[],templates:[],configPath:v};const _=c.substring(0,c.lastIndexOf("/")),P=_?`${_}/footprints`:"footprints",R=_?`${_}/outlines`:"outlines",N=_?`${_}/templates`:"templates";try{const I=await this.fetchFootprintsFromDirectory(r,i,P,a,[".js"],h,y);d.push(...I)}catch(I){if(I instanceof ae)throw I}if(ue("outlines"))try{const I=await this.fetchFootprintsFromDirectory(r,i,R,a,[".js",".svg"],h,y);g.push(...I)}catch(I){if(I instanceof ae)throw I}if(ue("templates"))try{const I=await this.fetchFootprintsFromDirectory(r,i,N,a,[".js"],h,y);m.push(...I)}catch(I){if(I instanceof ae)throw I}return await k(_,a,P,R,N),{config:p,footprints:d,outlines:g,templates:m,configPath:v}}const j=async p=>{let v="",$="",_=!0;try{v=await this.fetchFileContent(r,i,"config.yaml",p,h),$=""}catch(I){if(I instanceof ae)throw I;try{v=await this.fetchFileContent(r,i,"config.yml",p,h),$=""}catch(E){if(E instanceof ae)throw E;try{v=await this.fetchFileContent(r,i,"ergogen/config.yaml",p,h),$="ergogen"}catch(L){if(L instanceof ae)throw L;try{v=await this.fetchFileContent(r,i,"ergogen/config.yml",p,h),$="ergogen"}catch(W){if(W instanceof ae)throw W;const{configYamls:A,anyYamls:b}=await this.bfsForYamlFiles(r,i,p,h);if(A.length>0){const x=A[0];v=await this.fetchFileContent(r,i,x,p,h),$=x.includes("/")?x.substring(0,x.lastIndexOf("/")):""}else if(b.length>0){const x=b[0];v=await this.fetchFileContent(r,i,x,p,h),$=x.includes("/")?x.substring(0,x.lastIndexOf("/")):"",_=!1}else throw new Error("No YAML configuration files found in repository")}}}}if(rn(v.length,!1),!_)return{config:v,footprints:[],outlines:[],templates:[],configPath:$};const P=$?`${$}/footprints`:"footprints",R=$?`${$}/outlines`:"outlines",N=$?`${$}/templates`:"templates";try{const I=await this.fetchFootprintsFromDirectory(r,i,P,p,[".js"],h,y);d.push(...I)}catch(I){if(I instanceof ae)throw I}if(ue("outlines"))try{const I=await this.fetchFootprintsFromDirectory(r,i,R,p,[".js",".svg"],h,y);g.push(...I)}catch(I){if(I instanceof ae)throw I}if(ue("templates"))try{const I=await this.fetchFootprintsFromDirectory(r,i,N,p,[".js"],h,y);m.push(...I)}catch(I){if(I instanceof ae)throw I}return await k($,p,P,R,N),{config:v,footprints:d,outlines:g,templates:m,configPath:$}};if(a!=="main")return await j(a);try{return await j("main")}catch(p){if(p instanceof ae)throw p;return await j("master")}}async fetchFootprintsFromDirectory(t,o,r,i,a,c,l){const h=[],d=async g=>{try{const m=await this.listDirectory(t,o,g,i,c);for(const y of m){const k=y.path.startsWith(g)?y.path:g?`${g}/${y.path}`:y.path;if(y.type==="file"){if(a.some(p=>y.name.endsWith(p)))try{const p=await this.fetchFileContent(t,o,k,i,c),v=r?k.slice(r.length+1).replace(/\.[^/.]+$/,""):k.replace(/\.[^/.]+$/,"");console.log(`[GitHub] Loaded footprint: ${v}`),h.push({name:v,content:p})}catch(p){if(p instanceof ae)throw p;const v=p;console.warn(`Failed to fetch file content: ${k}`,v.stack||v)}}else y.type==="dir"?await d(k):y.type==="submodule"&&(l==null||l.set(k,y.commit))}}catch(m){if(m instanceof ae||g===r)throw m}};return await d(r),h}async bfsForYamlFiles(t,o,r,i){const a=[],c=[],l=[{path:"",depth:0}],h=new Set;let d=0;for(;l.length>0&&d<Ti;){const{path:g,depth:m}=l.shift();if(!h.has(g)){h.add(g);try{d++;const y=await this.listDirectory(t,o,g,r,i);for(const k of y)if(k.type==="file"){const j=k.name.toLowerCase();(j.endsWith(".yaml")||j.endsWith(".yml"))&&!j.startsWith(".")&&j.replace(/\.(yaml|yml)$/,"")!=="metadata"&&j.replace(/\.(yaml|yml)$/,"")!=="virtual_env"&&(k.name==="config.yaml"||k.name==="config.yml"?a.push(k.path):c.push(k.path))}else k.type==="dir"&&m<Gi&&(k.name.startsWith(".")||l.push({path:k.path,depth:m+1}));if(a.length>0||c.length>0&&(l.length===0||l[0].depth>m))break}catch(y){if(y instanceof ae)throw y;continue}}}return{configYamls:a,anyYamls:c}}}const ns=(e,t)=>{var l,h,d,g;if(!e)return{isLimitExceeded:!1,error:null};if(t.includes("raw.githubusercontent.com"))return e.status===429?(console.warn("[GitHub] Raw content rate limit exceeded (429). Please wait 30 minutes and try again."),{isLimitExceeded:!0,error:"You've reached your hourly request allowance for loading content from GitHub. Please wait 30 minutes and try again."}):{isLimitExceeded:!1,error:null};const r=((l=e.headers)==null?void 0:l.get("X-RateLimit-Limit"))||"unknown",i=((h=e.headers)==null?void 0:h.get("X-RateLimit-Remaining"))||"unknown",a=((d=e.headers)==null?void 0:d.get("X-RateLimit-Used"))||"unknown",c=((g=e.headers)==null?void 0:g.get("X-RateLimit-Reset"))||"unknown";if(console.log(`[GitHub Rate Limit] Limit: ${r}, Remaining: ${i}, Used: ${a}, Reset: ${c}`),e.status===429)return{isLimitExceeded:!0,error:et("api.github.com",e)};if(e.status===403&&i==="0")return console.warn("[GitHub] Rate limit exceeded. Please wait and try again in about an hour."),{isLimitExceeded:!0,error:"Cannot load from GitHub right now. You've used your hourly request allowance. Please wait about an hour and try again."};if(i!=="unknown"&&r!=="unknown"){const m=parseInt(r),y=parseInt(i),k=(m-y)/m*100;if(k>=80&&y>0)return console.warn(`[GitHub] Approaching rate limit: ${k.toFixed(1)}% used`),{isLimitExceeded:!1,error:"Loading from GitHub may become unavailable soon. You've used most of your hourly request allowance. This will reset within an hour."}}return{isLimitExceeded:!1,error:null}};class os extends ot{constructor(){super(...arguments);Ve(this,"rateLimitWarning",null)}parseUrl(o){let r="main",i;const a=Et(o).pathname.split("/").filter(Boolean);if(a.length<2)throw new Error("Invalid GitHub URL. Must contain owner and repository.");const c=a[0];let l=a[1];const h=a.length===2||a.length===4&&a[2]==="tree";return h?a.length===4&&(r=a[3]):a[2]==="blob"||a[2]==="tree"?(r=a[3],i=a.slice(4).join("/")):i=a.slice(2).join("/"),l.endsWith(".git")&&(l=l.slice(0,-4)),{owner:c,repo:l,branch:r,filePath:i,isRepoRoot:h}}async fetchFileContent(o,r,i,a){const c=`https://raw.githubusercontent.com/${o}/${r}/${a}/${i}`,l=await fetch(c);if(this.checkRateLimits(l,c),!l.ok)throw new Error(`Failed to fetch file content from GitHub: ${l.status}`);return await l.text()}async listDirectory(o,r,i,a){const c=`https://api.github.com/repos/${o}/${r}/contents/${i}?ref=${a}`,l=await fetch(c);if(this.checkRateLimits(l,c),!l.ok){const g=`Failed to list directory from GitHub: ${l.status}`;throw l.status===404?new tt(g):new Error(g)}const h=await l.json();let d=[];if(Array.isArray(h))d=h;else if(h&&typeof h=="object"&&"tree"in h&&Array.isArray(h.tree))d=h.tree;else throw new Error("Target path is not a directory");return d.map(g=>{const m=g.name||g.path.split("/").pop()||"";return g.type==="file"&&g.download_url===null?{name:m,path:g.path,type:"submodule",commit:g.sha}:{name:m,path:g.path,type:g.type==="tree"?"dir":g.type==="blob"?"file":g.type}})}checkRateLimits(o,r){const i=ns(o,r);if(i.error&&!this.rateLimitWarning&&(this.rateLimitWarning=i.error),i.isLimitExceeded)throw new ae(i.error||"Rate limit exceeded")}async fetchConfig(o){this.rateLimitWarning=null;const r=await super.fetchConfig(o);return this.rateLimitWarning&&(r.rateLimitWarning=this.rateLimitWarning),r}}Me.register(new os,["github.com","www.github.com"]);const Er=async e=>{const t=Me.resolve(e);if(!t)throw new Error("Unsupported repository provider URL");return t.fetchConfig(e)};function Ir(e){return e.get("github")||e.get("codeberg")||e.get("forgejo")||e.get("gitea")||null}const rs="Forgejo/Gitea requires a URL including the host (e.g., host/owner/repo)";function Pr(e,t){const o=t.trim();if(o.includes("://")||o.includes("github.com")||o.includes("codeberg.org"))return{url:o};switch(e){case"github":return{url:`https://github.com/${o}`};case"codeberg":return{url:`https://codeberg.org/${o}`};case"forgejo":{const r=o.split("/");return r.length>=2&&r[0].includes(".")?{url:`https://${o}`}:{error:rs}}}}class is extends ot{parseUrl(t){let o="main",r;const i=Et(t).pathname.split("/").filter(Boolean);if(i.length<2)throw new Error("Invalid Codeberg URL. Must contain owner and repository name.");const a=i[0];let c=i[1];const l=i.length===2||i.length===5&&i[2]==="src"&&(i[3]==="branch"||i[3]==="commit");return l?i.length===5&&(o=i[4]):i.length>=5&&i[2]==="src"&&(i[3]==="branch"||i[3]==="commit")?(o=i[4],r=i.slice(5).join("/")):r=i.slice(2).join("/"),c.endsWith(".git")&&(c=c.slice(0,-4)),{owner:a,repo:c,branch:o,filePath:r,isRepoRoot:l}}async fetchFileContent(t,o,r,i){const a=`https://codeberg.org/api/v1/repos/${t}/${o}/raw/${r}?ref=${i}`,c=await fetch(a);if(c.status===429)throw new ae(et("codeberg.org",c));if(!c.ok)throw new Error(`Failed to fetch file content from Codeberg API: ${c.status}`);return await c.text()}async listDirectory(t,o,r,i){const a=r?`/${r}`:"",c=`https://codeberg.org/api/v1/repos/${t}/${o}/contents${a}?ref=${i}`,l=await fetch(c);if(l.status===429)throw new ae(et("codeberg.org",l));if(!l.ok){const d=`Failed to list directory from Codeberg API: ${l.status}`;throw l.status===404?new tt(d):new Error(d)}const h=await l.json();if(!Array.isArray(h))throw new Error("Target path is not a directory");return h.map(d=>{const g=d.path||d.name;return d.type==="submodule"?{name:d.name,path:g,type:"submodule",commit:d.sha}:{name:d.name,path:g,type:d.type}})}}Me.register(new is,["codeberg.org","www.codeberg.org"]);class ss extends ot{parseUrl(t){let o="",r="",i="main",a,c=!0;const l=Et(t),h=l.origin,d=l.pathname.split("/").filter(Boolean);if(d.length<2)throw new Error("Invalid Forgejo/Gitea URL. Must contain owner and repository name.");return o=d[0],r=d[1],c=d.length===2||d.length===5&&d[2]==="src"&&(d[3]==="branch"||d[3]==="commit"),c?d.length===5&&(i=d[4]):d.length>=5&&d[2]==="src"&&(d[3]==="branch"||d[3]==="commit")?(i=d[4],a=d.slice(5).join("/")):a=d.slice(2).join("/"),r.endsWith(".git")&&(r=r.slice(0,-4)),{owner:o,repo:r,branch:i,filePath:a,isRepoRoot:c,host:h}}async fetchFileContent(t,o,r,i,a){const c=`${a}/api/v1/repos/${t}/${o}/raw/${r}?ref=${i}`,l=await fetch(c);if(l.status===429)throw new ae(et(new URL(a).host,l));if(!l.ok)throw new Error(`Failed to fetch file content from Gitea/Forgejo API: ${l.status}`);return await l.text()}async listDirectory(t,o,r,i,a){const c=r?`/${r}`:"",l=`${a}/api/v1/repos/${t}/${o}/contents${c}?ref=${i}`,h=await fetch(l);if(h.status===429)throw new ae(et(new URL(a).host,h));if(!h.ok){const g=`Failed to list directory from Gitea/Forgejo API: ${h.status}`;throw h.status===404?new tt(g):new Error(g)}const d=await h.json();if(!Array.isArray(d))throw new Error("Target path is not a directory");return d.map(g=>{const m=g.path||g.name;return g.type==="submodule"?{name:g.name,path:m,type:"submodule",commit:g.sha}:{name:g.name,path:m,type:g.type}})}}const as=new ss;Me.register(as);const cs=({processInjectionsWithConflictResolution:e,setError:t,showAddressError:o})=>{const[r,i]=f.useState(!1),a=f.useRef(!1);return f.useEffect(()=>{const c=async()=>{const l=new URLSearchParams(window.location.search),h=l.get("github"),d=l.get("codeberg");let g=Ir(l);if(g){if(d&&!d.includes("codeberg.org"))g=`https://codeberg.org/${d}`;else if(h&&!h.includes("github.com"))g=`https://github.com/${h}`;else if(!h&&!d){const m=Pr("forgejo",g);if("error"in m){o(m.error);return}g=m.url}i(!0),console.log("[useConfigLoader] Loading from URL parameter:",g);try{const m=await Er(g);console.log("[useConfigLoader] Fetch result:",{configLength:m.config.length,footprintsCount:m.footprints.length,outlinesCount:m.outlines.length,configPath:m.configPath,rateLimitWarning:m.rateLimitWarning}),m.rateLimitWarning&&t(m.rateLimitWarning);const y=$r(m.footprints,m.outlines,m.templates);await e(y,m.config)}catch(m){console.error("[useConfigLoader] Failed to load from remote repository:",m),o(`Failed to load from remote repository: ${m instanceof Error?m.message:String(m)}`)}finally{i(!1)}}};a.current||(a.current=!0,c())},[e,t,o]),{isLoading:r}},yo="background-preview-",ls=()=>({version:0,active:null,settledVersion:null,settledRequestKey:null}),ds=e=>!e||!e.startsWith(yo)?null:e.slice(yo.length),us=(e,t,o,r)=>JSON.stringify([e,t,o,r]),ps=(e,t,o)=>{var i;return o?(((i=e.active)==null?void 0:i.requestKey)??e.settledRequestKey)===t:!1},fs=(e,t)=>{e.version+=1;const r={requestId:`${t.isManual?"ergogen-manual":"ergogen-generate"}-${e.version}-${t.now??Date.now()}`,version:e.version,targetConfigId:t.targetConfigId,requestKey:t.requestKey,isManual:t.isManual};return e.active=r,e.settledVersion=null,e.settledRequestKey=null,r},hs=(e,t)=>{const o=ds(t.requestId);if(o!==null)return{kind:"background-preview",configId:o};if(!e.active||t.requestId!==e.active.requestId)return{kind:"stale"};const r=e.active;return e.active=null,t.type==="error"?(e.settledVersion=null,e.settledRequestKey=null,{kind:"active-error",isManual:r.isManual}):t.type==="success"?(e.settledVersion=r.version,e.settledRequestKey=r.requestKey,{kind:"active-success",version:r.version,targetConfigId:r.targetConfigId,isManual:r.isManual}):(e.settledVersion=null,e.settledRequestKey=null,{kind:"active-unknown",isManual:r.isManual})},gs=(e,t)=>e.active===null&&e.settledVersion!==null&&t===e.settledVersion,Ft=e=>{e.active=null,e.settledVersion=null,e.settledRequestKey=null},ko=e=>{e.version+=1,e.active=null,e.settledVersion=null,e.settledRequestKey=null},sn="ergogen:config",kt="ergogen:multi-config",an="LOCAL_STORAGE_CONFIG",_o=5e3,Lr=e=>!e||!Array.isArray(e)?e:e.filter(t=>{if(!Array.isArray(t)||t.length!==3)return!0;const[o]=t;return!(o==="outline"&&!ue("outlines")||o==="template"&&!ue("templates"))}),ms=e=>{if(!e||!Array.isArray(e))return null;const t=e.some(a=>Array.isArray(a)&&a[0]==="outline"),o=e.some(a=>Array.isArray(a)&&a[0]==="template"),r=t&&!ue("outlines"),i=o&&!ue("templates");if(r||i){const a=[];return r&&a.push("outlines"),i&&a.push("templates"),`Custom ${a.join(" and ")} were skipped because the respective feature flags are disabled in settings.`}return null},bs=e=>{if(!e||typeof e!="object")return null;const t=e;if(!t.pcbs||typeof t.pcbs!="object")return null;const o=t.pcbs;for(const r of Object.values(o))if(r&&typeof r=="object"&&(!r.template||r.template==="kicad5")){const i=r.footprints;if(i&&typeof i=="object"){for(const a of Object.values(i))if(a&&typeof a=="object"&&typeof a.what=="string"&&a.what.startsWith("ceoloide"))return'KiCad 5 is deprecated. Please add "template: kicad8" to your PCB definitions to avoid errors when opening PCB files with KiCad 8 or newer.'}}return null},ws=(e,t)=>{if(e&&typeof e=="object"){const o=e;return o.points&&t?{...o,pcbs:void 0,cases:void 0}:o}return e},cn=e=>{var t;return((t=e==null?void 0:e.getRealtimeConfigInput)==null?void 0:t.call(e))??(e==null?void 0:e.configInput)??""},vo="Legacy Config",xs="Legacy Config (older)",Mt=()=>({version:2,activeConfigId:null,configs:[]}),ys=(e,t)=>{if(!e)return{container:Mt()};try{const o=JSON.parse(e);if(o&&typeof o.version=="number"){const r=(o.configs||[]).map(i=>({...i,createdAt:i.createdAt||t,updatedAt:i.updatedAt||t}));return{container:{...o,configs:r}}}}catch(o){return{container:Mt(),readError:o}}return{container:Mt()}},jo=e=>{if(e===null)return"";let t;try{t=JSON.parse(e)}catch{return e}return typeof t=="string"?t:e},Bt=e=>e.trim()==="",ks=(e,t,o)=>{const{container:r,readError:i}=ys(e.multiConfig,t),a=jo(e.legacyConfig),c=jo(e.singleConfig),l=Bt(c)?a:c;if(Bt(l))return{container:r,stored:e,readError:i};const h=r.configs.some(p=>p.name===vo),d=p=>h&&r.configs.some(v=>v.config===p),g=new Set(r.configs.map(p=>p.name)),m=(p,v)=>{let $=p;for(let _=2;g.has($);_++)$=`${p} ${_}`;return g.add($),{id:o(),name:$,config:v,createdAt:t,updatedAt:t}},y=[{name:xs,text:a===l?"":a},{name:vo,text:l}].filter(({text:p})=>!Bt(p)&&!d(p)).map(({name:p,text:v})=>m(p,v)),k={...e,legacyConfig:null,singleConfig:null};if(y.length===0)return{container:r,stored:k,readError:i};const j={version:2,activeConfigId:h?r.activeConfigId:y[y.length-1].id,configs:[...r.configs,...y]};return{container:j,stored:{...k,multiConfig:JSON.stringify(j)},readError:i}},Je=(e,t)=>{if(typeof window>"u")return t;try{const o=localStorage.getItem(e);return o!==null?JSON.parse(o):t}catch{return t}},$o=()=>({debug:Je("ergogen:config:debug",!1),autoGen:Je("ergogen:config:autoGen",!0),autoGen3D:Je("ergogen:config:autoGen3D",!0),kicanvasPreview:Je("ergogen:config:kicanvasPreview",!0),stlPreview:Je("ergogen:config:stlPreview",!0),sendUsageMetrics:Ct()}),zr=f.createContext(null),We=()=>typeof window<"u"&&window.crypto&&window.crypto.randomUUID?window.crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,e=>{const t=Math.random()*16|0;return(e==="x"?t:t&3|8).toString(16)}),at=(e,t)=>{let o=0;for(const r of e){const i=r.name.match(t);if(i){const a=parseInt(i[1],10);!isNaN(a)&&a>o&&(o=a)}}return o+1},_t="ergogen:deleted-config",_s=e=>{try{const t=localStorage.getItem(_t),o={version:1,configs:[]};if(t){const i=JSON.parse(t);i&&Array.isArray(i.configs)&&(o.configs=i.configs,i.version!==void 0&&(o.version=i.version))}const r={...e,deletedAt:new Date().toISOString()};o.configs.push(r),localStorage.setItem(_t,JSON.stringify(o))}catch(t){console.error("Failed to save deleted config to storage:",t)}},Co=()=>{try{const e=localStorage.getItem(_t);if(!e)return;const t=JSON.parse(e);if(!t||!Array.isArray(t.configs))return;let o=t.configs;const r=Date.now(),i=90*24*60*60*1e3;o=o.filter(c=>{const l=new Date(c.deletedAt).getTime();return r-l<=i}),o.length>100&&(o.sort((c,l)=>{const h=new Date(c.updatedAt).getTime(),d=new Date(l.updatedAt).getTime();return h-d}),o=o.slice(o.length-100));const a={version:t.version||1,configs:o};localStorage.setItem(_t,JSON.stringify(a))}catch(e){console.error("Failed to prune deleted configs:",e)}},So=e=>{if(!e)return;let t="";if(typeof e=="string")t=e;else if(Array.isArray(e))t=e.join("");else return;return t=t.replace(/width="[^"]+"/,'width="284px"').replace(/height="[^"]+"/,'height="134px"'),t=t.replace(/<svg/,'<svg style="background-color: rgb(51,51,51);"'),t=t.replaceAll(/stroke="#000"/g,'stroke="#AAA"'),t=t.replaceAll(/stroke:#000/g,"stroke:#AAA"),t},he=(e,t,o=2)=>{if(typeof window>"u")return;const r={version:o,activeConfigId:t,configs:e};localStorage.setItem(kt,JSON.stringify(r))},vs=()=>{if(typeof window>"u")return{version:2,activeConfigId:null,configs:[]};const e={multiConfig:localStorage.getItem(kt),legacyConfig:localStorage.getItem(an),singleConfig:localStorage.getItem(sn)},t=ks(e,new Date().toISOString(),We);t.readError&&console.error("Failed to parse multi-config storage:",t.readError);const o=[[kt,"multiConfig"],[an,"legacyConfig"],[sn,"singleConfig"]];for(const[r,i]of o){const a=t.stored[i];a!==e[i]&&(a===null?localStorage.removeItem(r):localStorage.setItem(r,a))}return t.container},js=({initialInjectionInput:e,hashError:t,children:o})=>{const[r]=f.useState(()=>{if(typeof window>"u")return!1;const w=localStorage.getItem(an),S=localStorage.getItem(sn);return!!(w||S)}),[i]=f.useState(()=>{if(typeof window>"u")return 2;const w=localStorage.getItem(kt);if(w)try{const S=JSON.parse(w);if(S&&typeof S.version=="number")return S.version}catch(S){console.warn("Failed to parse loaded version:",S)}return 1}),[a]=f.useState(()=>vs()),[c,l]=f.useState(()=>a.configs),[h,d]=f.useState(()=>a.activeConfigId),[g,m]=f.useState(!1),[y,k]=f.useState(null),[j,p]=f.useState(()=>{if(a.activeConfigId){const w=a.configs.find(S=>S.id===a.activeConfigId);return w?w.config:""}return""}),v=f.useRef(c),$=f.useRef(h),_=f.useRef(g),P=f.useRef(y),R=f.useRef(j);f.useEffect(()=>{v.current=c},[c]),f.useEffect(()=>{$.current=h},[h]),f.useEffect(()=>{_.current=g},[g]),f.useEffect(()=>{P.current=y},[y]),f.useEffect(()=>{R.current=j},[j]);const N=f.useRef(j);f.useEffect(()=>{N.current=j},[j]);const I=f.useCallback(w=>{N.current=w},[]),E=f.useCallback(()=>N.current,[]),L=f.useRef(void 0),W=f.useRef(null),A=f.useRef(null),b=f.useCallback(()=>{A.current&&(clearTimeout(A.current.timeoutId),A.current=null)},[]),x=f.useCallback(()=>{const w=A.current;w&&(b(),F(w.name,w.payload))},[b]),U=f.useCallback(()=>{if(x(),W.current){const{timeoutId:w,payload:S,configId:z}=W.current;clearTimeout(w),F("keyboard_generated",S),L.current=z,W.current=null}},[x]),M=f.useCallback(()=>{L.current=void 0,x(),W.current&&(clearTimeout(W.current.timeoutId),W.current=null)},[x]),[D,Y]=fo("ergogen:injection",e),[te,Z]=f.useState(null),[T,B]=f.useState(null),[O,G]=f.useState(null),[ee,H]=f.useState(null),[ie,C]=f.useState(null),[K,X]=f.useState(0),ne=f.useRef(ls()),V=f.useCallback(()=>{ko(ne.current),C(null),le(!1),ye(!1)},[]),[oe,je]=fo("ergogen:settings",$o()),me=(oe==null?void 0:oe.debug)??!1,ke=(oe==null?void 0:oe.autoGen)??!0,be=(oe==null?void 0:oe.autoGen3D)??!0,Be=(oe==null?void 0:oe.kicanvasPreview)??!0,Ie=(oe==null?void 0:oe.stlPreview)??!0,_n=f.useRef(Ie);_n.current=Ie;const[Ce,Jr]=f.useState(Ct),Lt=f.useRef(oe);Lt.current=oe;const vn=f.useRef(ke);vn.current=ke;const zt=f.useRef(Ce);zt.current=Ce;const xe=f.useCallback(w=>{const S=Lt.current||$o(),z=w(S);Lt.current=z,je(z)},[je]),jn=f.useCallback(w=>{xe(S=>{const z=typeof w=="function"?w(S.debug):w;return{...S,debug:z}})},[xe]),$n=f.useCallback(w=>{xe(S=>{const z=typeof w=="function"?w(S.autoGen):w;return{...S,autoGen:z}})},[xe]),Cn=f.useCallback(w=>{xe(S=>{const z=typeof w=="function"?w(S.autoGen3D):w;return{...S,autoGen3D:z}})},[xe]),Sn=f.useCallback(w=>{xe(S=>{const z=typeof w=="function"?w(S.kicanvasPreview):w;return{...S,kicanvasPreview:z}})},[xe]),En=f.useCallback(w=>{xe(S=>{const z=typeof w=="function"?w(S.stlPreview):w;return{...S,stlPreview:z}})},[xe]),Te=f.useCallback((w,S,z)=>{if(b(),z||!vn.current){F(w,S);return}const q=setTimeout(()=>{A.current=null,F(w,S)},_o);A.current={name:w,payload:S,timeoutId:q}},[b]),In=f.useCallback(w=>{const S=typeof w=="function"?w(zt.current):w;zt.current=S,vi(S),Jr(S),xe(z=>({...z,sendUsageMetrics:S}))},[xe]);f.useEffect(()=>{xr()},[Ce]);const[Se,Pn]=f.useState(!1),[Ln,Yr]=f.useState(!1),[zn,Rn]=f.useState(!1),[Dn,An]=f.useState(!0),[Nn,Wn]=f.useState(!0),[Un,le]=f.useState(!1),[On,Ge]=f.useState(!1),we=f.useRef(null),Pe=f.useRef(null),[Fn,ye]=f.useState(!1),Mn=f.useRef(!0),Rt=f.useRef(null);f.useEffect(()=>{Co()},[]),f.useEffect(()=>{t&&Z(t)},[t]);const Dt=f.useRef(null),Xr=f.useCallback(w=>{Dt.current=w,Z(w)},[]),Bn=f.useCallback(()=>{Dt.current=null,Z(null)},[]),Tn=f.useCallback(()=>B(null),[]),Gn=f.useCallback(()=>G(null),[]),Hn=f.useCallback(()=>H(null),[]),Kn=f.useCallback(w=>{var q,re,J,se,pe,_e;const S=w.data,z=hs(ne.current,S);if(z.kind==="background-preview"){const Q=z.configId;if(S.type==="success"&&S.results){const ce=S.results,ze=((re=(q=ce.outlines)==null?void 0:q.preview)==null?void 0:re.svg)||((J=ce.demo)==null?void 0:J.svg),He=So(ze);He&&l(st=>{const Ke=st.map(de=>de.id===Q?{...de,previewSvg:He}:de);return he(Ke,$.current,2),Ke})}else S.type==="error"&&console.warn(`Background generation failed for config ${Q}:`,S.error);return}if(z.kind!=="stale"){if(z.kind==="active-error"){const Q=S.type==="error"&&S.error||"Unknown worker error",ce=S.type==="error"?S.code:"UNCLASSIFIED";console.error("--- Ergogen worker error:",Q),Z(Q),le(!1),ye(!1),Te("generation_failed",{error_code:ce,error_kind:Qe[ce].kind,stored_configs_count:v.current.length,trigger:z.isManual?"manual":"auto"},z.isManual);return}if(z.kind==="active-success")if(S.type==="success"&&S.warnings&&S.warnings.length>0&&B(Q=>(Q?Q+`
`:"")+S.warnings.join(`
`)),S.type==="success"&&S.results){const Q=S.results,ce=Rt.current?performance.now()-Rt.current:0;Te("generation_completed",{duration_ms:Math.round(ce),points_count:Q.points?Object.keys(Q.points).length:0,pcbs_count:Q.pcbs?Object.keys(Q.pcbs).length:0,cases_count:Q.cases?Object.keys(Q.cases).length:0,has_outlines:!!Q.outlines,stored_configs_count:v.current.length,trigger:z.isManual?"manual":"auto"},z.isManual);try{const de=ge.dump(Q.canonical||{}),Ee=ge.dump(Q.points||{}),$e=Ri(de,Ee,Math.round(ce),L.current);if($e.config_id!==L.current){W.current&&clearTimeout(W.current.timeoutId);const ti=setTimeout(()=>{F("keyboard_generated",$e),L.current=$e.config_id,W.current=null},_o);W.current={timeoutId:ti,payload:$e,configId:$e.config_id}}}catch(de){console.error("Failed to generate keyboard configuration analytics:",de)}const ze=((pe=(se=Q.outlines)==null?void 0:se.preview)==null?void 0:pe.svg)||((_e=Q.demo)==null?void 0:_e.svg),He=So(ze),st=z.targetConfigId;He&&st&&l(de=>{const Ee=de.map($e=>$e.id===st?{...$e,previewSvg:He}:$e);return he(Ee,$.current,2),Ee});let Ke=!1;if(_n.current&&Q.cases&&Object.keys(Q.cases).length>0){for(const de of Object.keys(Q.cases)){const Ee=Q.cases[de];Ee!=null&&Ee.jscad&&(Q.cases[de].stl=void 0)}if(Pe.current){Ke=!0,ye(!0);const de={type:"batch_jscad_to_stl",results:Q,configVersion:z.version};Pe.current.postMessage(de)}}C(Q),X(de=>de+1),Ke||le(!1)}else le(!1);else le(!1),ye(!1)}},[Te]),Vn=f.useRef(Kn);Vn.current=Kn;const qn=f.useCallback(w=>{const S=w.data;gs(ne.current,S.configVersion)&&(S.type==="error"?(console.error("--- JSCAD worker error:",S.error),ye(!1),le(!1)):S.type==="success"&&S.results&&(C(S.results),X(z=>z+1),ye(!1),le(!1)))},[]),Jn=f.useRef(qn);Jn.current=qn;const Re=f.useCallback(()=>{we.current&&(we.current.terminate(),we.current=null,Ge(!1));const w=wn();return w?(w.onmessage=S=>Vn.current(S),w.onerror=S=>{w.terminate(),we.current===w&&(we.current=null,Ge(!1));const z=S.message||"Ergogen worker error";Ft(ne.current),Z(z),le(!1),ye(!1),xt(S.message||"Worker crash",!1,"ergogen_worker","GENERATION_WORKER_FAILED")},we.current=w,Ge(!0)):(Ge(!1),console.warn("Failed to initialize Ergogen worker.")),w},[]);f.useEffect(()=>{if(we.current||Re(),!Pe.current){const w=fr();w?(w.onmessage=S=>Jn.current(S),w.onerror=S=>{ye(!1),le(!1),xt(S.message||"Worker crash",!1,"jscad_worker","STL_WORKER_FAILED")},Pe.current=w):console.warn("Failed to initialize JSCAD worker.")}return()=>{we.current&&(we.current.terminate(),we.current=null,Ge(!1)),Pe.current&&(Pe.current.terminate(),Pe.current=null)}},[Re]),f.useEffect(()=>{const w=()=>{document.visibilityState==="hidden"&&U()};return window.addEventListener("visibilitychange",w),window.addEventListener("pagehide",U),()=>{window.removeEventListener("visibilitychange",w),window.removeEventListener("pagehide",U),U()}},[U]);const At=f.useRef({debug:me,autoGen:ke,autoGen3D:be,kicanvasPreview:Be,stlPreview:Ie,sendUsageMetrics:Ce});f.useEffect(()=>{const w={debug:me,autoGen:ke,autoGen3D:be,kicanvasPreview:Be,stlPreview:Ie,sendUsageMetrics:Ce},{sendUsageMetrics:S,...z}=w;if(Mn.current)Mn.current=!1,At.current=w,F("settings_loaded",{...z});else{const q=At.current,re=Object.keys(w).find(J=>w[J]!==q[J]);At.current=w,F("setting_changed",{...re?{setting_name:re,setting_value:w[re]}:{},...z})}},[me,ke,be,Be,Ie,Ce]);const Yn=f.useCallback(w=>{let S="UNKNOWN",z=null;try{z=JSON.parse(w),S="json"}catch{}try{z=ge.load(w),S="yaml"}catch{}return[S,z]},[]),rt=f.useCallback(async(w,S,z={pointsonly:!0})=>{const q=w===void 0||w===R.current?N.current??R.current:w;if(!q)return;const re=Lr(S),J=us(q,re,!!z.pointsonly,me);if(ps(ne.current,J,z.skipIfCurrent))return;const[,se]=Yn(q);Z(ce=>ce===Dt.current?ce:null),B(null),G(null),le(!0),Rt.current=performance.now();const pe=bs(se);pe&&B(pe);const _e=ms(S);_e&&G(_e);const Q=ws(se,z.pointsonly)||q;try{const ce=we.current??Re();if(!ce){console.error("Worker not available for processing request."),Ft(ne.current),le(!1),ye(!1),Z("Worker not available for processing request.");return}const ze=fs(ne.current,{requestKey:J,targetConfigId:$.current,isManual:!!z.isManual});ce.postMessage({type:"generate",inputConfig:Q,injectionInput:re,requestId:ze.requestId,options:{debug:me,svg:!0}})}catch(ce){Ft(ne.current),le(!1),ye(!1);const ze=typeof ce=="string"?ce:String(ce);Z(ze),Te("generation_failed",{error_code:"UNCLASSIFIED",error_kind:Qe.UNCLASSIFIED.kind,stored_configs_count:v.current.length,trigger:z.isManual?"manual":"auto"},!!z.isManual);return}},[Yn,Z,B,G,le,me,Te,Re]),De=f.useMemo(()=>rr((w,S,z={pointsonly:!0})=>{if(we.current)return rt(w,S,{...z,skipIfCurrent:!0})},300),[rt]),Le=f.useCallback(async(w,S,z={pointsonly:!0})=>{De.cancel(),await rt(w,S,z)},[De,rt]),it=f.useCallback(w=>{const S=R.current,z=typeof w=="function"?w(S):w;if(z!==S)if(p(z),_.current){if(z!==P.current){const re=`Shared Config ${at(v.current,/^Shared\s+Config\s+(\d+)$/)}`,J=We(),se=new Date().toISOString(),pe={id:J,name:re,config:z||"",createdAt:se,updatedAt:se},_e=[...v.current,pe];l(_e),d(J),m(!1),k(null),he(_e,J)}}else{const q=$.current;if(q){const re=v.current.map(J=>J.id===q?{...J,config:z||"",updatedAt:new Date().toISOString()}:J);l(re),he(re,q)}else{const J=`Untitled ${at(v.current,/^Untitled\s+(\d+)$/)}`,se=We(),pe=new Date().toISOString(),_e={id:se,name:J,config:z||"",createdAt:pe,updatedAt:pe},Q=[...v.current,_e];l(Q),d(se),he(Q,se)}}},[]),Xn=f.useCallback(w=>{if(M(),V(),w===null)d(null),$.current=null,m(!1),k(null),p(""),R.current="",he(v.current,null);else{const S=v.current.find(z=>z.id===w);S&&(d(w),$.current=w,m(!1),k(null),p(S.config),R.current=S.config,he(v.current,w),F("config_selected",{stored_configs_count:v.current.length}))}},[M,V]),Zn=f.useCallback((w,S)=>{M(),V();const z=at(v.current,/^Untitled\s+(\d+)$/),q=S||`Untitled ${z}`,re=We(),J=new Date().toISOString(),se={id:re,name:q,config:w,createdAt:J,updatedAt:J},pe=[...v.current,se];return l(pe),d(re),m(!1),k(null),p(w),F("config_created",{stored_configs_count:pe.length}),v.current=pe,$.current=re,R.current=w,he(pe,re),re},[M,V]),Qn=f.useCallback((w,S)=>{const z=S.trim();if(!z)return Z("Configuration name cannot be empty"),!1;const q=v.current.find(se=>se.id===w);if(!q)return!1;if(q.name===z)return!0;if(v.current.some(se=>se.id!==w&&se.name.trim().toLowerCase()===z.toLowerCase()))return Z(`A configuration named "${z}" already exists.`),!1;const J=v.current.map(se=>se.id===w?{...se,name:z,updatedAt:new Date().toISOString()}:se);return l(J),v.current=J,he(J,$.current),F("config_renamed",{stored_configs_count:J.length}),!0},[Z]),eo=f.useCallback(w=>{M(),V();const S=v.current.find(z=>z.id===w);if(S){const z=We(),q=new Date().toISOString(),re={id:z,name:`${S.name} (Copy)`,config:S.config,createdAt:q,updatedAt:q},J=[...v.current,re];l(J),d(z),m(!1),k(null),p(S.config),v.current=J,$.current=z,R.current=S.config,he(J,z),F("config_duplicated",{stored_configs_count:J.length})}},[M,V]),to=f.useCallback(w=>{M();const S=$.current,z=v.current.find(se=>se.id===w),q=v.current.filter(se=>se.id!==w);l(q),v.current=q;const re=S===w;q.length===0||re?(V(),d(null),$.current=null,p(""),R.current="",he(q,null)):he(q,S),z&&_s(z),F("config_deleted",{stored_configs_count:q.length})},[M,V]),no=f.useCallback(w=>{M(),V(),m(!0),k(w),p(w)},[M,V]),oo=f.useCallback(()=>{if(!_.current)return;const S=`Shared Config ${at(v.current,/^Shared\s+Config\s+(\d+)$/)}`,z=We(),q=new Date().toISOString(),re={id:z,name:S,config:R.current||"",createdAt:q,updatedAt:q},J=[...v.current,re];l(J),v.current=J,d(z),$.current=z,m(!1),k(null),he(J,z)},[]),ro=f.useCallback(()=>{Co()},[]),io=f.useMemo(()=>{if(g)return"Shared Config";if(h){const w=c.find(S=>S.id===h);return w?w.name:""}return""},[g,h,c]),Zr=f.useMemo(()=>({setInjectionInput:Y,setConfigInput:it,generateNow:Le,getCurrentInjections:()=>D||[],setError:Z}),[D,Le,Y,it,Z]),{currentConflict:so,processInjectionsWithConflictResolution:Qr,handleConflictResolution:ao,handleConflictCancel:co}=St(Zr),{isLoading:lo}=cs({processInjectionsWithConflictResolution:Qr,setError:Z,showAddressError:Xr}),uo=f.useRef(null);f.useEffect(()=>{if(t||lo)return;const w=new URLSearchParams(window.location.search);!Ir(w)&&j&&(uo.current=$.current,Le(j,D,{pointsonly:!1}))},[lo]);const po=f.useRef(Se);f.useEffect(()=>{po.current&&!Se&&(ko(ne.current),le(!1),ye(!1),Re(),j&&Le(j,D,{pointsonly:!be})),po.current=Se},[Se,j,D,be,Le,Re]),f.useEffect(()=>{localStorage.setItem("ergogen:injection",JSON.stringify(D)),ke&&!Se&&De(j,D,{pointsonly:!be})},[j,D,ke,be,Se,De]),f.useEffect(()=>{On&&(i===1||r)&&(console.log("Version 1 or legacy configuration detected on load. Triggering background preview generation for all configs missing a preview SVG..."),he(v.current,$.current,2),v.current.forEach(w=>{var S;!w.previewSvg&&w.id!==uo.current&&(console.log(`Triggering background preview generation for: ${w.name}`),(S=we.current)==null||S.postMessage({type:"generate",inputConfig:w.config,requestId:`background-preview-${w.id}`,options:{debug:!0,svg:!0}}))}))},[On,i,r]);const ei=f.useMemo(()=>({configInput:j,getRealtimeConfigInput:E,updateRealtimeConfigInput:I,setConfigInput:it,configs:c,activeConfigId:h,activeConfigName:io,isPreview:g,selectConfig:Xn,createNewConfig:Zn,renameConfig:Qn,duplicateConfig:eo,deleteConfig:to,loadPreview:no,savePreviewConfig:oo,pruneDeletedConfigs:ro,injectionInput:D,setInjectionInput:Y,processInput:De,generateNow:Le,error:te,setError:Z,clearError:Bn,deprecationWarning:T,clearWarning:Tn,skippedWarning:O,clearSkippedWarning:Gn,info:ee,setInfo:H,clearInfo:Hn,results:ie,resultsVersion:K,setResultsVersion:X,showSettings:Se,setShowSettings:Pn,isBulkDownloadOpen:Ln,setIsBulkDownloadOpen:Yr,showSideNav:zn,setShowSideNav:Rn,showConfig:Dn,setShowConfig:An,showDownloads:Nn,setShowDownloads:Wn,debug:me,setDebug:jn,autoGen:ke,setAutoGen:$n,autoGen3D:be,setAutoGen3D:Cn,kicanvasPreview:Be,setKicanvasPreview:Sn,stlPreview:Ie,setStlPreview:En,sendUsageMetrics:Ce,setSendUsageMetrics:In,isGenerating:Un,setIsGenerating:le,isJscadConverting:Fn,currentConflict:so,handleConflictResolution:ao,handleConflictCancel:co}),[j,E,I,it,c,h,io,g,Xn,Zn,Qn,eo,to,Ln,no,oo,ro,D,Y,De,Le,te,Z,Bn,T,Tn,O,Gn,ee,H,Hn,ie,K,X,Se,Pn,zn,Rn,Dn,An,Nn,Wn,me,jn,ke,$n,be,Cn,Be,Sn,Ie,En,Ce,In,Un,le,Fn,so,ao,co]);return n.jsx(zr.Provider,{value:ei,children:o})},ve=()=>f.useContext(zr),$s=({className:e,options:t,"data-testid":o,"aria-label":r})=>{const i=ve(),a=f.useRef(null),c={configInput:void 0,setConfigInput:$=>{},updateRealtimeConfigInput:$=>{},injectionInput:void 0,generateNow:async()=>{},activeConfigId:null},{configInput:l,updateRealtimeConfigInput:h,setConfigInput:d,injectionInput:g,generateNow:m,activeConfigId:y}=i??c,k=f.useRef({updateRealtimeConfigInput:h,setConfigInput:d,injectionInput:g,generateNow:m});k.current={updateRealtimeConfigInput:h,setConfigInput:d,injectionInput:g,generateNow:m};const j=f.useRef(rr($=>{d($)},500)).current;f.useEffect(()=>()=>{j.cancel()},[j]),f.useEffect(()=>{if(a.current){if(a.current.hasTextFocus())return;const $=a.current.getValue();l!==void 0&&l!==$&&a.current.setValue(l)}},[l]);const p=f.useCallback($=>{$!==void 0&&(h($),j($))},[j,h]),v=($,_)=>{a.current=$,$.onDidBlurEditorText(()=>{j.flush()}),$.addAction({id:"generate-config",label:"Generate",keybindings:[_.KeyMod.CtrlCmd|_.KeyCode.Enter],run:()=>{const{updateRealtimeConfigInput:P,setConfigInput:R,injectionInput:N,generateNow:I}=k.current,E=$.getValue();j.cancel(),P(E),R(E),F("shortcut_used",{action:"generate"}),I(E,N,{pointsonly:!1,isManual:!0})}})};return i?n.jsx("div",{className:e,"data-testid":o,"aria-label":r,children:n.jsx(ir,{height:"100%",defaultLanguage:"yaml",language:"yaml",onChange:p,onMount:v,defaultValue:l,theme:"ergogen-theme",options:t||void 0},y||"preview")}):null},Cs=e=>/^\s*</.test(e),Ss=`const svg = require('../svg');

module.exports = svg.outline([
    ""  // Add your SVG path(s) here
]);`,kn=(e,t)=>e==="outline"&&Cs(t)?".svg":".js",Es=({className:e,options:t,injection:o,setInjection:r,"data-testid":i,"aria-label":a})=>{const c=ve(),l=async d=>{if(!d)return null;const g={...o,content:d};r(g)};if(!c)return null;const h=kn(o.type,o.content)===".svg"?"xml":"javascript";return n.jsx(Is,{className:e,"data-testid":i,"aria-label":a,children:n.jsx(ir,{height:"100%",language:h,onChange:l,value:o.content,theme:"ergogen-theme",options:t||void 0})})},Is=u.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  margin-left: 0.5rem;
`,s={colors:{accent:"#28a745",accentDark:"#1e8e1e",accentDarker:"#1e7e34",accentSecondary:"#239923",background:"#222222",backgroundLight:"#2a2a2a",backgroundLighter:"#333333",border:"#3f3f3f",text:"#ffffff",textDark:"#ccc",textDarker:"#aaa",textDarkest:"#666",error:"#ff6d6d",errorDark:"#a31111",warning:"hsl(45, 100%, 90%)",warningDark:"hsl(32, 79%, 40%)",info:"hsl(206, 94%, 92%)",infoDark:"hsl(206, 100%, 30%)",success:"hsl(120, 73%, 92%)",successDark:"hsl(120, 50%, 35%)",white:"#fff",buttonHover:"#3f3f3f"},fonts:{body:"'Roboto', sans-serif",code:"source-code-pro, Menlo, Monaco, Consolas, 'Courier New', monospace"},fontSizes:{xs:"0.4rem",sm:"0.8rem",base:"1rem",lg:"1.2rem",iconMedium:"16px",iconLarge:"24px",bodySmall:"13px",h1:"2.5rem",h2:"2rem",h3:"1.5rem"},fontWeights:{regular:400,semiBold:600,bold:700},buttonSizes:{large:{padding:"1rem 2rem",fontSize:"1rem"},medium:{padding:"0.7rem 1.4rem",fontSize:"1rem"},small:{padding:"8px 12px",fontSize:"0.8rem"},icon:{padding:"8px 12px",fontSize:"0.4rem"}}},Ps=jt`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,Ls=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 0.75rem;

  @media (max-width: 639px) {
    padding-bottom: 0.75rem;
  }
`,zs=u.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${s.fontSizes.bodySmall};
  cursor: ${e=>e.$hasPreview?"pointer":"default"};
  border-bottom: ${e=>e.$active?`2px solid ${s.colors.accent}`:"2px solid transparent"};
  border-top: 2px solid transparent;
  opacity: ${e=>e.$disabled?.5:1};
  color: ${e=>e.$disabled?s.colors.textDarker:s.colors.white};
`,Rs=u.div`
  white-space: nowrap;
  display: flex;
  gap: 10px;
  align-items: center;
`,Ds=u.a`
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
`,As=u.a`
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
    animation: ${Ps} 1s linear infinite;
  }
`,Ns=({fileName:e,extension:t,content:o,preview:r,setPreview:i,previewKey:a,"data-testid":c})=>{const l=t==="stl"&&!o||t==="kicad_pcb"&&!r,h=t==="stl"&&!o,d=()=>{if(h)return;F("download_button_clicked",{download_type:t,source:"downloads_panel"});const y=document.createElement("a"),k=new Blob([o],{type:"octet/stream"}),j=URL.createObjectURL(k);y.href=j,y.download=`${e}.${t}`,document.body.appendChild(y);try{y.click()}finally{document.body.removeChild(y),URL.revokeObjectURL(j)}},g=()=>{r&&!l&&i(r)},m=c?`${c}-${t}`:void 0;return n.jsxs(Ls,{"data-testid":m,children:[n.jsxs(zs,{$active:a===(r==null?void 0:r.key),$hasPreview:!!r,$disabled:l,onClick:g,"data-testid":m&&`${m}-preview`,children:[e,".",t]}),n.jsx(Rs,{children:h?n.jsx(As,{"aria-label":`Generating ${e}.${t}`,"data-testid":m&&`${m}-loading`,children:n.jsx("span",{className:"material-symbols-outlined",children:"progress_activity"})}):n.jsx(Ds,{onClick:d,"aria-label":`Download ${e}.${t}`,"data-testid":m&&`${m}-download`,children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})})]})},Ws=u.h3`
  font-size: ${s.fontSizes.base};
  font-weight: ${s.fontWeights.semiBold};
  color: ${s.colors.white};
  margin: 0 0 1rem;

  @media (max-width: 639px) {
    display: none;
  }
`,Us=u.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow-y: auto;
  padding: 1rem;

  @media (max-width: 639px) {
    padding: 0.5rem;
  }
`,Os=u.div`
  font-size: ${s.fontSizes.sm};
  color: ${s.colors.textDarkest};
  font-style: italic;
  padding: 0.5rem 0;
`,Fs=({setPreview:e,previewKey:t,"data-testid":o})=>{var h,d;const r=[],i=ve();if(!i)return null;const{configInput:a,results:c}=i;if(c!=null&&c.demo&&r.push({fileName:"raw",extension:"txt",content:a??"",previewKey:"raw",preview:{key:"raw",extension:"txt",content:a??""}},{fileName:"canonical",extension:"yaml",content:ge.dump(c.canonical),previewKey:"canonical",preview:{key:"canonical",extension:"yaml",content:ge.dump(c.canonical)}},{fileName:"demo",extension:"dxf",content:((h=c.demo)==null?void 0:h.dxf)??"",previewKey:"demo.svg",preview:{key:"demo.svg",extension:"svg",content:((d=c.demo)==null?void 0:d.svg)??""}},{fileName:"points",extension:"yaml",content:ge.dump(c.points),previewKey:"points",preview:{key:"points",extension:"yaml",content:ge.dump(c.points)}},{fileName:"units",extension:"yaml",content:ge.dump(c.units),previewKey:"units",preview:{key:"units",extension:"yaml",content:ge.dump(c.units)}}),c!=null&&c.outlines)for(const[g,m]of Object.entries(c.outlines))r.push({fileName:g,extension:"dxf",content:m.dxf??"",previewKey:`outlines.${g}.svg`,preview:{key:`outlines.${g}.svg`,extension:"svg",content:m.svg??""}});if(c!=null&&c.cases){for(const[g,m]of Object.entries(c.cases))if(r.push({fileName:g,extension:"jscad",content:m.jscad??"",previewKey:`cases.${g}`,preview:{key:`cases.${g}`,extension:"jscad",content:m.jscad??""}}),i.stlPreview&&m.jscad){const y=!!m.stl;r.push({fileName:g,extension:"stl",content:m.stl??"",previewKey:y?`cases.${g}.stl`:"",preview:y?{key:`cases.${g}.stl`,extension:"stl",content:m.stl??""}:void 0})}}if(c!=null&&c.pcbs)for(const[g,m]of Object.entries(c.pcbs)){const k=String(m).match(/version "?([0-9]+)"?/),j=k&&k.length>1?Number(k[1]):-1;r.push({fileName:g,extension:"kicad_pcb",content:m,previewKey:i.kicanvasPreview&&j>20240101?`pcbs.${g}`:"",preview:i.kicanvasPreview&&j>20240101?{key:`pcbs.${g}`,extension:"kicad_pcb",content:m}:void 0})}const l=r.filter(g=>!(!i.debug&&(g.fileName.startsWith("_")||{units:"yaml",points:"yaml",canonical:"yaml",raw:"txt"}[g.fileName]===g.extension||i.stlPreview&&g.extension==="jscad")));return n.jsxs(Us,{"data-testid":o,children:[n.jsx(Ws,{children:"Outputs"}),l.length>0?l.map((g,m)=>n.jsx(Ns,{...g,setPreview:e,previewKey:t,"data-testid":o&&`${o}-${g.fileName}`},m)):n.jsx(Os,{children:"No outputs"})]})},Ms=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem;
`,Bs=u.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${s.fontSizes.bodySmall};
  cursor: pointer;
  border-bottom: ${e=>e.$active?`2px solid ${s.colors.accent}`:"2px solid transparent"};
  border-top: 2px solid transparent;
`,Ts=u.div`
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
`,Eo=u.a`
  ${Rr}
`,Gs=u.a`
  ${Rr}

  @media (min-width: 640px) {
    display: none;
  }
`,Tt=({injection:e,setInjectionToEdit:t,deleteInjection:o,previewKey:r,"data-testid":i})=>{const[a,c]=f.useState("");f.useEffect(()=>{const h=window.URL.createObjectURL(new Blob([e.content],{type:"octet/stream"}));return c(h),()=>{window.URL.revokeObjectURL(h)}},[e.content]);const l=e.name.split("/").reverse()[0]+kn(e.type,e.content);return n.jsxs(Ms,{"data-testid":i,children:[n.jsx(Bs,{"data-testid":i&&`${i}-name`,$active:r===e.name,onClick:()=>t(e),children:e.name}),n.jsxs(Ts,{children:[n.jsx(Gs,{href:"#",onClick:h=>{h.preventDefault(),t(e)},"aria-label":`edit injection ${e.name}`,"data-testid":i&&`${i}-edit`,children:n.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),n.jsx(Eo,{href:"#",onClick:h=>{h.preventDefault(),o(e)},"aria-label":`delete injection ${e.name}`,"data-testid":i&&`${i}-delete`,children:n.jsx("span",{className:"material-symbols-outlined",children:"delete"})}),n.jsx(Eo,{target:"_blank",rel:"noopener noreferrer",download:l,href:a||void 0,"aria-label":`download injection ${e.name}`,"data-testid":i&&`${i}-download`,children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]})]})},Ze=u.button`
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
`,Hs=u(It)`
  padding: ${s.buttonSizes.medium.padding};
  font-size: ${s.buttonSizes.medium.fontSize};
`,Ks=u(It)`
  padding: ${s.buttonSizes.small.padding};
  font-size: ${s.buttonSizes.small.fontSize};
`,Vs=u(It)`
  padding: ${s.buttonSizes.icon.padding};
  font-size: ${s.buttonSizes.icon.fontSize};
`,fe=({size:e,...t})=>{switch(e){case"icon":return n.jsx(Vs,{...t});case"sm":case"small":return n.jsx(Ks,{...t});case"md":case"medium":return n.jsx(Hs,{...t});case"lg":case"large":default:return n.jsx(It,{...t})}},qs=e=>e.charAt(0).toUpperCase()+e.slice(1),vt=({injectionName:e,injectionType:t,onResolve:o,onCancel:r,"data-testid":i})=>{const[a,c]=f.useState(!1),l=qs(t);return n.jsx(Js,{"data-testid":i,children:n.jsxs(Ys,{"data-testid":i&&`${i}-box`,children:[n.jsxs(Xs,{children:[l," Conflict"]}),n.jsxs(Zs,{children:["A ",t," with the name ",n.jsx("strong",{children:e})," ","already exists.",n.jsx("br",{}),"How would you like to resolve this conflict?"]}),n.jsxs(Qs,{children:[n.jsx(ea,{type:"checkbox",id:"apply-to-all",checked:a,onChange:h=>c(h.target.checked),"data-testid":i&&`${i}-apply-to-all`,"aria-label":"Apply this choice to all conflicts"}),n.jsx(ta,{$checked:a,onClick:()=>c(!a),role:"checkbox","aria-checked":a}),n.jsx("label",{htmlFor:"apply-to-all",children:"Apply to all conflicts"})]}),n.jsxs(na,{children:[n.jsx(fe,{onClick:()=>o("skip",a),size:"medium","data-testid":i&&`${i}-skip`,"aria-label":`Skip this ${t}`,children:"Skip"}),n.jsx(fe,{onClick:()=>o("overwrite",a),size:"medium","data-testid":i&&`${i}-overwrite`,"aria-label":`Overwrite existing ${t}`,children:"Overwrite"}),n.jsx(fe,{onClick:()=>o("keep-both",a),size:"medium","data-testid":i&&`${i}-keep-both`,"aria-label":`Keep both ${t}s`,children:"Keep Both"})]}),n.jsx(oa,{onClick:r,size:"small","data-testid":i&&`${i}-cancel`,"aria-label":"Cancel loading",children:"Cancel"})]})})},Js=u.div`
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
`,Ys=u.div`
  background-color: ${s.colors.backgroundLight};
  border: 1px solid ${s.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
`,Xs=u.h2`
  margin: 0 0 1rem 0;
  font-size: ${s.fontSizes.h3};
  color: ${s.colors.text};
`,Zs=u.p`
  margin: 0 0 1.5rem 0;
  font-size: ${s.fontSizes.base};
  color: ${s.colors.textDark};
  line-height: 1.5;

  strong {
    color: ${s.colors.accent};
  }
`,Qs=u.div`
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
`,ea=u.input`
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
`,ta=u.div`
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
`,na=u.div`
  display: flex;
  gap: 0.75rem;
  justify-content: space-between;
  margin-bottom: 1rem;
`,oa=u(fe)`
  width: 100%;
  background-color: ${s.colors.backgroundLighter};
  color: ${s.colors.textDark};

  &:hover {
    background-color: ${s.colors.buttonHover};
  }
`,bt=u.h3`
  font-size: ${s.fontSizes.base};
  font-weight: ${s.fontWeights.semiBold};
  color: ${s.colors.white};
  margin: 1.5rem 0.5rem 1rem 0.5rem;
`,Gt=u.div`
  display: flex;
  margin-left: 0.5rem;
  margin-left: 0.5rem;
  gap: 8px;
  margin-top: 0.5rem;
`,Ae=u(Ze)`
  flex-grow: 0;
  width: 34px;
  padding: 0;
`,ra=u.div`
  display: flex;
  margin-left: 0.5rem;
  flex-direction: column;
  flex-grow: 1;
  gap: 0.5rem;
`,ia=u.div`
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
`,sa=({setInjectionToEdit:e,deleteInjection:t,injectionToEdit:o,onInjectionSelect:r,"data-testid":i})=>{const a=[],c=[],l=[],h=f.useRef(null),d=f.useRef(null),g=f.useCallback(b=>{d.current=b,b&&(b.setAttribute("webkitdirectory",""),b.setAttribute("directory",""))},[]),m=ve(),[y,k]=f.useState("footprint"),[j,p]=f.useState("footprints"),{currentConflict:v,processInjectionsWithConflictResolution:$,handleConflictResolution:_,handleConflictCancel:P}=St({setInjectionInput:b=>m==null?void 0:m.setInjectionInput(b),setConfigInput:b=>m==null?void 0:m.setConfigInput(b),generateNow:async(b,x,U)=>{await(m==null?void 0:m.generateNow(b,x,U))},getCurrentInjections:()=>(m==null?void 0:m.injectionInput)||[],setError:b=>m==null?void 0:m.setError(b)});if(!m)return null;const{injectionInput:R}=m;if(R&&Array.isArray(R)&&R.length>0)for(let b=0;b<R.length;b++){const x=R[b];if(x.length===3){let U=l;x[0]==="footprint"?U=a:x[0]==="outline"?U=c:x[0]==="template"&&(U=l),U.push({key:b,type:x[0],name:x[1],content:x[2]})}}const N=()=>{var U;const b=((U=m==null?void 0:m.injectionInput)==null?void 0:U.length)||0,x={key:b,type:"footprint",name:`custom_footprint_${b+1}`,content:`module.exports = {
  params: {
    designator: '',
  },
  body: p => \`\`
}`};F("injection_created",{injection_type:"footprint"}),e(x),r&&r()},I=()=>{var U;const b=((U=m==null?void 0:m.injectionInput)==null?void 0:U.length)||0,x={key:b,type:"outline",name:`custom_outline_${b+1}`,content:Ss};F("injection_created",{injection_type:"outline"}),e(x),r&&r()},E=()=>{var U;const b=((U=m==null?void 0:m.injectionInput)==null?void 0:U.length)||0,x={key:b,type:"template",name:`custom_template_${b+1}`,content:`const m = require('makerjs')
const version = require('../../package.json').version

module.exports = {
    convert_outline: (model, layer) => {
        return \`\`;  // Return your converted outlines
    },
    body: params => {
        return \`\`;  // Add your template text here
    }
}`};F("injection_created",{injection_type:"template"}),e(x),r&&r()},L=b=>b.name.endsWith(".js")||y==="outline"&&b.name.endsWith(".svg"),W=async b=>{const x=b.target.files;if(!x||x.length===0)return;const U=[];for(let M=0;M<x.length;M++){const D=x[M];if(L(D)){const Y=await D.text(),te=D.name.replace(/\.(js|svg)$/,"");U.push([y,te,Y])}}U.length>0&&(F("injection_uploaded",{injection_type:y,source:"file",file_count:U.length}),await $(U,m.configInput||"")),b.target.value=""},A=async b=>{const x=b.target.files;if(!x||x.length===0)return;const U=[];for(let M=0;M<x.length;M++){const D=x[M];if(L(D)){const Y=await D.text(),te=D.webkitRelativePath.split("/");te.shift();const Z=te.join("/").replace(/\.(js|svg)$/,"");U.push([y,Z,Y])}}U.length>0&&(F("injection_uploaded",{injection_type:y,source:"folder",file_count:U.length}),await $(U,m.configInput||"")),b.target.value=""};return n.jsxs(ra,{"data-testid":i,children:[v&&n.jsx(vt,{injectionName:v.name,injectionType:v.type,onResolve:_,onCancel:P,"data-testid":"conflict-resolution-dialog"}),n.jsx(bt,{children:"Custom Libraries"}),n.jsxs(ia,{children:[n.jsx(Ht,{$active:j==="footprints",onClick:()=>{p("footprints"),k("footprint")},"data-testid":"tab-footprints",children:"Footprints"}),ue("outlines")&&n.jsx(Ht,{$active:j==="outlines",onClick:()=>{p("outlines"),k("outline")},"data-testid":"tab-outlines",children:"Outlines"}),ue("templates")&&n.jsx(Ht,{$active:j==="templates",onClick:()=>{p("templates"),k("template")},"data-testid":"tab-templates",children:"Templates"})]}),j==="footprints"&&n.jsxs(n.Fragment,{children:[a.map(b=>n.jsx(Tt,{injection:b,setInjectionToEdit:x=>{F("injection_editor_opened",{injection_type:x.type}),e(x),r&&r()},deleteInjection:t,previewKey:o.name,"data-testid":i&&`${i}-${b.name}`},b.key)),n.jsxs(Gt,{children:[n.jsx(Ze,{onClick:N,"data-testid":"add-footprint","aria-label":"Add new custom footprint",title:"Add footprint",children:n.jsx("span",{className:"material-symbols-outlined",children:"add"})}),n.jsx(Ae,{onClick:()=>{k("footprint"),setTimeout(()=>{var b;return(b=h.current)==null?void 0:b.click()},0)},"data-testid":"load-footprint-files","aria-label":"Load custom footprint files",title:"Load footprint files",children:n.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),n.jsx(Ae,{onClick:()=>{k("footprint"),setTimeout(()=>{var b;return(b=d.current)==null?void 0:b.click()},0)},"data-testid":"load-footprint-folder","aria-label":"Load custom footprint folder",title:"Load footprint folder",children:n.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),j==="outlines"&&ue("outlines")&&n.jsxs(n.Fragment,{children:[c.map(b=>n.jsx(Tt,{injection:b,setInjectionToEdit:x=>{F("injection_editor_opened",{injection_type:x.type}),e(x),r&&r()},deleteInjection:t,previewKey:o.name,"data-testid":i&&`${i}-${b.name}`},b.key)),n.jsxs(Gt,{children:[n.jsx(Ze,{onClick:I,"data-testid":"add-outline","aria-label":"Add new custom outline",title:"Add outline",children:n.jsx("span",{className:"material-symbols-outlined",children:"add"})}),n.jsx(Ae,{onClick:()=>{k("outline"),setTimeout(()=>{var b;return(b=h.current)==null?void 0:b.click()},0)},"data-testid":"load-outline-files","aria-label":"Load custom outline files",title:"Load outline files",children:n.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),n.jsx(Ae,{onClick:()=>{k("outline"),setTimeout(()=>{var b;return(b=d.current)==null?void 0:b.click()},0)},"data-testid":"load-outline-folder","aria-label":"Load custom outline folder",title:"Load outline folder",children:n.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),j==="templates"&&ue("templates")&&n.jsxs(n.Fragment,{children:[l.map(b=>n.jsx(Tt,{injection:b,setInjectionToEdit:x=>{F("injection_editor_opened",{injection_type:yr(x.type)}),e(x),r&&r()},deleteInjection:t,previewKey:o.name,"data-testid":i&&`${i}-${b.name}`},b.key)),n.jsxs(Gt,{children:[n.jsx(Ze,{onClick:E,"data-testid":"add-template","aria-label":"Add new custom template",title:"Add template",children:n.jsx("span",{className:"material-symbols-outlined",children:"add"})}),n.jsx(Ae,{onClick:()=>{k("template"),setTimeout(()=>{var b;return(b=h.current)==null?void 0:b.click()},0)},"data-testid":"load-template-files","aria-label":"Load custom template files",title:"Load template files",children:n.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),n.jsx(Ae,{onClick:()=>{k("template"),setTimeout(()=>{var b;return(b=d.current)==null?void 0:b.click()},0)},"data-testid":"load-template-folder","aria-label":"Load custom template folder",title:"Load template folder",children:n.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),n.jsx("input",{type:"file",ref:h,onChange:W,accept:y==="outline"?".js,.svg":".js",multiple:!0,style:{display:"none"}}),n.jsx("input",{type:"file",ref:g,onChange:A,accept:y==="outline"?".js,.svg":".js",style:{display:"none"}})]})},aa=u.img`
  filter: invert();
  -webkit-user-drag: none;
  -khtml-user-drag: none;
  -moz-user-drag: none;
  -o-user-drag: none;
  user-drag: none;
`,ca=u(ri.PanZoom)`
  overflow: hidden;
  height: 100%;

  &:focus-visible {
    outline: none;
  }
`,la=({svg:e,width:t,height:o,"aria-label":r,"data-testid":i})=>n.jsx(ca,{enableBoundingBox:!0,minZoom:.8,maxZoom:5,"aria-label":r,"data-testid":i,children:n.jsx(aa,{width:t||"100%",height:o||"100%",src:`data:image/svg+xml;utf8,${encodeURIComponent(e)}`,alt:"Ergogen SVG Output preview",draggable:"false"})}),Kt=({content:e,language:t,className:o,height:r,options:i,"aria-label":a,"data-testid":c})=>n.jsx("div",{className:o,"aria-label":a,"data-testid":c,children:n.jsx(ii,{height:r||"80vh",language:t,value:e,theme:"ergogen-theme",options:i||{readOnly:!0}})}),da=f.lazy(()=>pr(()=>import("./PcbPreview-DE4793TW.js"),__vite__mapDeps([0,1]))),ua=f.lazy(()=>pr(()=>import("./StlPreview-BQVWsboR.js"),__vite__mapDeps([2,1,3,4,5]))),Dr=u.div`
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
`,pa=u.span`
  color: ${s.colors.textDarkest};
  font-size: ${s.fontSizes.sm};
  margin-top: 1rem;
  font-family: ${s.fonts.body};
  user-select: none;
`,Io=()=>n.jsxs(Dr,{children:[n.jsx(Ar,{src:"/ergogen.png",alt:"Ergogen Logo",draggable:"false"}),n.jsx(pa,{children:"Loading preview..."})]}),fa=({previewExtension:e,previewContent:t,previewKey:o,width:r="100%",height:i="100%",className:a,"data-testid":c,"aria-label":l})=>{if(!t||typeof t=="string"&&t===""||t instanceof ArrayBuffer&&t.byteLength===0||ArrayBuffer.isView(t)&&t.byteLength===0)return n.jsx(Dr,{className:a,"data-testid":c,"aria-label":l,children:n.jsx(Ar,{src:"/ergogen.png",alt:"Ergogen Logo",draggable:"false"})});const d=g=>{switch(g){case"svg":return n.jsx(la,{svg:t,width:r,height:i,"aria-label":l||`SVG preview for ${o}`,"data-testid":c&&`${c}-svg`});case"yaml":return n.jsx(Kt,{language:"yaml",content:t,"aria-label":l||`YAML preview for ${o}`,"data-testid":c&&`${c}-yaml`});case"txt":return n.jsx(Kt,{language:"text",content:t,"aria-label":l||`Text preview for ${o}`,"data-testid":c&&`${c}-txt`});case"jscad":return n.jsx(Kt,{language:"javascript",content:t,"aria-label":l||`JSCAD code preview for ${o}`,"data-testid":c&&`${c}-jscad-text`});case"kicad_pcb":return n.jsx(f.Suspense,{fallback:n.jsx(Io,{}),children:n.jsx(da,{pcb:t,previewKey:o,"aria-label":l||`PCB preview for ${o}`,"data-testid":c&&`${c}-pcb`},o)});case"stl":return n.jsx(f.Suspense,{fallback:n.jsx(Io,{}),children:n.jsx(ua,{stl:t,"aria-label":l||`STL preview for ${o}`,"data-testid":c&&`${c}-stl`})});default:return"No preview available"}};return n.jsx("div",{className:a,"data-testid":c,"aria-label":l,children:d(e)})},Vt=({children:e,initialWidth:t=300,minWidth:o=10,maxWidth:r="100%",side:i="left",style:a,"data-testid":c})=>{const[l,h]=f.useState(t),d=f.useRef(!1),g=f.useRef(0),m=f.useRef(t),y=f.useRef(null),k=p=>{if(typeof p=="string"&&p.includes("%")){const v=parseFloat(p)/100;return window.innerWidth*v}else return typeof p=="string"&&p.includes("px")?parseFloat(p):typeof p=="number"?p:1/0};f.useEffect(()=>{const p=P=>{if(!d.current)return;const R=i==="left"?P.clientX-g.current:g.current-P.clientX,N=m.current+R,I=k(r),E=Math.max(o,Math.min(N,I));h(E)},v=()=>{d.current&&(d.current=!1,document.body.style.cursor="",document.body.style.userSelect="")},$=P=>{if(!d.current)return;P.preventDefault();const R=P.touches[0],N=i==="left"?R.clientX-g.current:g.current-R.clientX,I=m.current+N,E=k(r),L=Math.max(o,Math.min(I,E));h(L)},_=()=>{d.current&&(d.current=!1,document.body.style.cursor="",document.body.style.userSelect="")};return window.addEventListener("mousemove",p),window.addEventListener("mouseup",v),window.addEventListener("touchmove",$,{passive:!1}),window.addEventListener("touchend",_),()=>{window.removeEventListener("mousemove",p),window.removeEventListener("mouseup",v),window.removeEventListener("touchmove",$),window.removeEventListener("touchend",_)}},[o,r,i]);const j=p=>{p.preventDefault(),p.stopPropagation(),d.current=!0,m.current=l,"touches"in p?g.current=p.touches[0].clientX:g.current=p.clientX,document.body.style.cursor="col-resize",document.body.style.userSelect="none"};return n.jsxs(ha,{ref:y,$side:i,style:{width:`${l}px`,...a},"data-testid":c,children:[e,n.jsx(ga,{$side:i,onMouseDown:j,onTouchStart:j,"data-testid":c&&`${c}-resize-handle`})]})},ha=u.div`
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
`,ga=u.div`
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
`,ln=(e,t)=>{if(t===null)return null;if(e==="")return t;if(typeof t!="object")return;const o=e.split("."),r=o[0],i=o.slice(1).join(".");return Object.prototype.hasOwnProperty.call(t,r)?ln(i,t[r]):void 0},ma=new Map([["raw","raw"],["canonical","canonical"],["demo.svg","demo"],["points","points"],["units","units"]]),ba=[["outlines.","outline"],["cases.","case"],["pcbs.","pcb"]],wa=e=>{var t;return ma.get(e)??((t=ba.find(([o])=>e.startsWith(o)))==null?void 0:t[1])??"other"},xa=(e,t,o,r="")=>{let i=t,a=o,c=null;e&&(c=ln(i,e),c===void 0&&i!=="demo.svg"&&(i="demo.svg",a="svg",c=ln(i,e)));let l="";switch(a){case"svg":case"kicad_pcb":l=typeof c=="string"?c:"";break;case"stl":l=typeof c=="string"||c instanceof ArrayBuffer||ArrayBuffer.isView(c)?c:"";break;case"jscad":l=typeof(c==null?void 0:c.jscad)=="string"?c.jscad:"";break;case"yaml":l=ge.dump(c);break;case"txt":l=r;break;default:l=""}return{key:i,extension:a,content:l}};function Nr(){if(typeof navigator<"u"){if("userAgentData"in navigator&&navigator.userAgentData){const e=navigator.userAgentData;if(e.platform&&/mac/i.test(e.platform))return!0}if(/Mac|iPhone|iPad|iPod/i.test(navigator.userAgent))return!0}return!1}const ya=u.input.attrs(e=>({type:"text",$size:e.$size||"0.5em"}))`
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
`,ka=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`,_a=u.label`
  display: flex;
  flex-direction: column;
  flex: 1;
  cursor: ${e=>e.$disabled?"not-allowed":"pointer"};
  user-select: none;
  text-align: left;
`,va=u.span`
  color: ${s.colors.text};
  font-size: ${s.fontSizes.base};
  font-weight: ${s.fontWeights.semiBold};
`,ja=u.span`
  color: ${s.colors.textDarker};
  font-size: ${s.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,$a=u.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,Ca=u.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: ${e=>e.$disabled?"not-allowed":"pointer"};
  opacity: ${e=>e.$disabled?.5:1};
`,Sa=u.input`
  opacity: 0;
  width: 0;
  height: 0;
`,Ea=u.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?s.colors.accent:s.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,Ia=u.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?"18px":"2px"};
  width: 16px;
  height: 16px;
  background-color: ${s.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,Ne=({optionId:e,label:t,description:o,setSelected:r,checked:i,disabled:a=!1,"aria-label":c})=>n.jsxs(ka,{children:[n.jsxs(_a,{htmlFor:e,$disabled:a,children:[n.jsx(va,{children:t}),o&&n.jsx(ja,{children:o})]}),n.jsx($a,{children:n.jsxs(Ca,{$disabled:a,htmlFor:e,children:[n.jsx(Sa,{type:"checkbox",id:e,checked:i,disabled:a,onChange:l=>r(l.target.checked),"data-testid":`option-${e}`,"aria-label":c}),n.jsx(Ea,{$checked:i}),n.jsx(Ia,{$checked:i})]})})]}),Ue=u.button`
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
`,Pa=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`,La=u.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  user-select: none;
  text-align: left;
`,za=u.span`
  color: ${s.colors.text};
  font-size: ${s.fontSizes.base};
  font-weight: ${s.fontWeights.semiBold};
`,dn=u.span`
  color: ${s.colors.textDarker};
  font-size: ${s.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,Ra=u(dn)`
  color: ${s.colors.warningDark};
`,Da=u.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,Aa=({isAvailable:e,isInstalled:t,isInstalling:o,onInstall:r})=>{let i,a;return t?(i=n.jsx(dn,{children:"The application is installed and available offline."}),a=n.jsx(fe,{size:"sm",disabled:!0,"data-testid":"pwa-installed-button",children:"Installed"})):e?(i=n.jsx(dn,{children:"Install the app locally to access it offline without network connectivity."}),o?a=n.jsx(fe,{size:"sm",disabled:!0,"data-testid":"pwa-installing-button",children:"Installing..."}):a=n.jsx(fe,{size:"sm",onClick:r,"data-testid":"pwa-install-button",children:"Install App"})):(i=n.jsx(Ra,{children:"PWA installation is not supported by your browser or environment."}),a=n.jsx(fe,{size:"sm",disabled:!0,"data-testid":"pwa-unavailable-button",children:"Unavailable"})),n.jsxs(Pa,{children:[n.jsxs(La,{children:[n.jsx(za,{children:"Offline App"}),i]}),n.jsx(Da,{children:a})]})},Na=(e,t,o,r)=>{const i={config:e,...t&&t.length>0?{injections:t}:{},guiVersion:$t.version,ergogenVersion:yn("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935")},a=JSON.stringify(i);return ar.compressToEncodedURIComponent(a)},Wa=()=>new URLSearchParams(window.location.search).get("debug")!==null,Ua=e=>{var o;const t=Wa();try{const r=ar.decompressFromEncodedURIComponent(e);if(!r)return console.error("[Share] DECODE_ERROR: Failed to decompress encoded string"),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. The encoded data could not be decompressed."};let i;try{i=JSON.parse(r)}catch(c){return console.error("[Share] DECODE_ERROR: Failed to parse decompressed JSON",{parseError:c,decompressedLength:r.length,decompressedPreview:r.substring(0,100)}),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. The decompressed data is not valid JSON."}}if(!i||typeof i!="object"||!("config"in i)||typeof i.config!="string")return console.error("[Share] VALIDATION_ERROR: Invalid object structure",{parsed:i,hasConfig:i&&typeof i=="object"&&"config"in i,configType:i&&typeof i=="object"&&"config"in i?typeof i.config:"N/A"}),{success:!1,error:"VALIDATION_ERROR",message:"The shared configuration link does not contain a valid configuration. The decoded data is missing required fields or has an invalid structure."};const a=i;return(!a.guiVersion||typeof a.guiVersion!="string")&&(a.guiVersion="0.9.0"),(!a.ergogenVersion||typeof a.ergogenVersion!="string")&&(a.ergogenVersion="github:ergogen/ergogen#v4.2.1"),"injections"in a&&a.injections!==void 0&&(!Array.isArray(a.injections)||!a.injections.every(c=>Array.isArray(c)&&c.length===3&&typeof c[0]=="string"&&typeof c[1]=="string"&&typeof c[2]=="string"))?(console.error("[Share] VALIDATION_ERROR: Invalid injections structure",{injections:a.injections,isArray:Array.isArray(a.injections)}),{success:!1,error:"VALIDATION_ERROR",message:"The shared configuration link contains invalid injections data. Injections must be an array of [type, name, content] tuples."}):(t&&console.log("[Share] DEBUG: Decoded configuration object",{configLength:a.config.length,hasInjections:a.injections!==void 0,injectionsCount:((o=a.injections)==null?void 0:o.length)??0,fullObject:a}),{success:!0,config:a})}catch(r){return console.error("[Share] DECODE_ERROR: Unexpected error during decoding",{error:r,errorMessage:r instanceof Error?r.message:String(r),errorStack:r instanceof Error?r.stack:void 0}),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. An unexpected error occurred while decoding."}}},Oa=e=>{const{config:t,injections:o,canonical:r}=e;let i=o;if(r&&o&&o.length>0){const h=Ur(r);i=Fa(o,h)}const a=i&&i.length>0?i:void 0,c=Na(t,a);return`${window.location.origin+window.location.pathname}#${c}`},Wr=()=>{const e=window.location.hash;if(!e||e.length<=1)return null;const t=e.substring(1);return Ua(t)},Ur=e=>{const t=new Set,o=new Set,r=new Set;if(!e||typeof e!="object")return{footprints:t,templates:o,outlines:r};const i=e;if(i.pcbs&&typeof i.pcbs=="object"){for(const a of Object.values(i.pcbs))if(!(!a||typeof a!="object")&&(typeof a.template=="string"&&o.add(a.template),a.footprints&&typeof a.footprints=="object"))for(const c of Object.values(a.footprints))c&&typeof c.what=="string"&&t.add(c.what)}if(i.outlines&&typeof i.outlines=="object")for(const a of Object.values(i.outlines)){if(!a||typeof a!="object")continue;const c=Array.isArray(a)?a:Object.values(a);for(const l of c){const h=l;h&&typeof h.what=="string"&&r.add(h.what)}}return{footprints:t,templates:o,outlines:r}},Fa=(e,t)=>!e||e.length===0?[]:e.filter(o=>{const[r,i]=o;return r==="footprint"?t.footprints.has(i):r==="template"?t.templates.has(i):r==="outline"?t.outlines.has(i):!0}),Po=async(e,t,o,r)=>{try{await navigator.clipboard.writeText(e),t(!0),r==null||r(),o.current&&clearTimeout(o.current),o.current=setTimeout(()=>{t(!1)},2500)}catch(i){console.error("Failed to copy shareable URI to clipboard:",i);try{const a=document.createElement("textarea");a.value=e,a.style.position="fixed",a.style.opacity="0",document.body.appendChild(a),a.select();const c=document.execCommand("copy");if(document.body.removeChild(a),!c){console.error("Fallback copy method was rejected by the browser.");return}t(!0),r==null||r(),o.current&&clearTimeout(o.current),o.current=setTimeout(()=>{t(!1)},2500)}catch(a){console.error("Fallback copy method also failed:",a)}}},Or=({config:e,injections:t,onClose:o,"data-testid":r})=>{const i=cr.useMemo(()=>t||[],[t]),[a,c]=f.useState(1),[l,h]=f.useState(!0),[d,g]=f.useState(!1),[m,y]=f.useState(null),[k,j]=f.useState(""),[p,v]=f.useState([]),[$,_]=f.useState(!1),[P,R]=f.useState(!1),N=f.useRef(null),I=f.useRef(null);f.useEffect(()=>{if(!l||$||i.length===0||a!==1)return;let x=!0;g(!0),y(null);const U=wn();if(!U){y("Could not initialize background worker."),g(!1);return}return U.onmessage=M=>{var Y;if(!x)return;const D=M.data;if(D.type==="success"){const te=(Y=D.results)==null?void 0:Y.canonical,{footprints:Z,templates:T,outlines:B}=Ur(te),O=i.map(([G,ee,H])=>{let ie;return G==="footprint"?ie=Z.has(ee):G==="template"?ie=T.has(ee):G==="outline"?ie=B.has(ee):ie=!0,{type:G,name:ee,content:H,checked:ie,isEligible:ie}}).filter(G=>G.isEligible).map(({type:G,name:ee,content:H,checked:ie})=>({type:G,name:ee,content:H,checked:ie}));v(O),_(!0)}else D.type==="error"&&y(D.error||"Failed to analyze configuration.");g(!1),U.terminate()},U.onerror=()=>{x&&(y("Worker encountered an error during analysis."),g(!1),U.terminate())},U.postMessage({type:"generate",inputConfig:e,injectionInput:i,requestId:`share-analysis-${Date.now()}`,options:{debug:!0}}),()=>{x=!1,U.terminate()}},[l,$,i,e,a]);const E=f.useRef(0);E.current=l?p.filter(x=>x.checked).length:0;const L=f.useCallback(x=>{F("share_link_copied",{has_injections:E.current>0,injections_count:E.current,source:x})},[]);f.useEffect(()=>{a===2&&k&&Po(k,R,I,()=>{L("auto")})},[k,a,L]),f.useEffect(()=>{const x=U=>{U.key==="Escape"&&o()};return window.addEventListener("keydown",x),()=>{window.removeEventListener("keydown",x)}},[o]),f.useEffect(()=>{a===2&&N.current&&(N.current.focus(),N.current.select())},[a]),f.useEffect(()=>{const x=I;return()=>{x.current&&clearTimeout(x.current)}},[]);const W=x=>{v(U=>U.map((M,D)=>D===x?{...M,checked:!M.checked}:M))},A=()=>{const x=l?p.filter(D=>D.checked):[],U=x.length>0?x.map(D=>[D.type,D.name,D.content]):void 0,M=Oa({config:e,injections:U});j(M),c(2)},b=()=>{Po(k,R,I,()=>{L("button")})};return n.jsx(Ma,{"data-testid":r,onClick:x=>{x.target===x.currentTarget&&o()},children:n.jsxs(Ba,{"data-testid":r&&`${r}-box`,onClick:x=>x.stopPropagation(),children:[n.jsx(Ta,{onClick:o,"data-testid":r&&`${r}-close`,"aria-label":"Close dialog",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})}),a===1?n.jsxs(n.Fragment,{children:[n.jsx(Lo,{children:"Share Configuration"}),n.jsx(zo,{children:"Configure what content should be included when sharing your keyboard design."}),n.jsx(Ga,{children:n.jsxs(Ha,{htmlFor:"include-libraries-toggle",children:[n.jsx(Ka,{id:"include-libraries-toggle",type:"checkbox",checked:l,onChange:x=>{const U=x.target.checked;h(U),U||(g(!1),y(null))},"aria-label":"Include custom libraries"}),n.jsx(Va,{$checked:l}),n.jsx("span",{children:"Include custom libraries"})]})}),l&&n.jsxs(n.Fragment,{children:[d&&n.jsxs(qa,{children:[n.jsx(Ja,{}),n.jsx("span",{children:"Analyzing configuration..."})]}),m&&n.jsx(Ya,{children:m}),!d&&!m&&i.length===0&&n.jsx(Ro,{children:"No custom libraries loaded."}),!d&&!m&&i.length>0&&p.length===0&&n.jsx(Ro,{children:"No custom footprints or libraries are used in this configuration."}),!d&&!m&&p.length>0&&n.jsx(Xa,{children:p.map((x,U)=>n.jsxs(Za,{children:[n.jsx(Qa,{id:`injection-${x.name}`,type:"checkbox",checked:x.checked,onChange:()=>W(U),"aria-label":x.name}),n.jsx(tc,{$type:x.type,children:x.type}),n.jsx(ec,{htmlFor:`injection-${x.name}`,children:x.name})]},`${x.type}-${x.name}`))})]}),n.jsx(Do,{children:n.jsx(nc,{onClick:A,disabled:d,children:"Share"})})]}):n.jsxs(n.Fragment,{children:[n.jsx(Lo,{children:"Shareable Configuration Link"}),n.jsx(zo,{children:"Share this link with others to let them view and use your keyboard configuration, including all of your custom footprints."}),n.jsxs(oc,{children:[n.jsx(rc,{ref:N,type:"text",value:k,readOnly:!0,"data-testid":r&&`${r}-input`,"aria-label":"Share link"}),n.jsx(Do,{children:n.jsxs(ic,{onClick:b,"data-testid":r&&`${r}-copy`,"aria-label":P?"Link copied":"Copy link",children:[n.jsx("span",{className:"material-symbols-outlined",children:P?"check":"content_copy"}),P?"Link copied":"Copy link"]})})]})]})]})})},Ma=u.div`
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
`,Ba=u.div`
  background-color: ${s.colors.backgroundLight};
  border: 1px solid ${s.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 600px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  position: relative;
`,Ta=u.button`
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
`,Ga=u.div`
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
`,Ha=u.label`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  user-select: none;
  font-family: ${s.fonts.body};
  font-size: ${s.fontSizes.base};
  color: ${s.colors.text};
`,Ka=u.input`
  opacity: 0;
  width: 0;
  height: 0;
  position: absolute;
`,Va=u.span`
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
`,qa=u.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 1.5rem 0;
  color: ${s.colors.textDark};
`,Ja=u.div`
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
`,Ya=u.p`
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
`,Xa=u.div`
  max-height: 200px;
  overflow-y: auto;
  border: 1px solid ${s.colors.border};
  border-radius: 6px;
  background-color: ${s.colors.backgroundLighter};
  margin: 1rem 0 1.5rem 0;
  padding: 0.5rem;
`,Za=u.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem;
  border-radius: 4px;
  transition: background-color 0.15s ease;

  &:hover {
    background-color: ${s.colors.backgroundLight};
  }
`,Qa=u.input`
  cursor: pointer;
  width: 16px;
  height: 16px;
  accent-color: ${s.colors.accent};
`,ec=u.label`
  cursor: pointer;
  flex: 1;
  color: ${s.colors.text};
  font-size: ${s.fontSizes.sm};
  user-select: none;
`,tc=u.span`
  font-size: ${s.fontSizes.xs};
  font-weight: ${s.fontWeights.bold};
  padding: 2px 6px;
  border-radius: 4px;
  text-transform: uppercase;
  color: ${s.colors.white};
  background-color: ${e=>{switch(e.$type){case"footprint":return"#007bff";case"outline":return"#e83e8c";case"template":return"#fd7e14";default:return s.colors.border}}};
`,nc=u.button`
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
`,oc=u.div`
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
`,rc=u.input`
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
`,ic=u.button`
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
`,sc=e=>e.replace(/[/\\?%*:|"<>]/g,"_")||"Untitled",Ao=(e,t)=>{const o=sc(t);let r=o,i=1;for(;e.has(r);)r=`${o}_${i}`,i++;return e.add(r),r},un=(e,t)=>{const o=new Map;for(const r of t){const[i,a,c]=r;let l="footprints";i==="outline"?l="outlines":i==="template"&&(l="templates");const h=e.folder(l);if(h){const d=a.split("/"),g=d.pop();let m=h,y=l;for(const k of d){const j=`${y}/${k}`;let p=o.get(j);p||(p=m.folder(k)||m,o.set(j,p)),m=p,y=j}g&&m.file(`${g}${kn(i,c)}`,c)}}},Fr=(e,t,o,r,i)=>{var a;if((a=o.demo)!=null&&a.svg&&e.file("demo.svg",o.demo.svg),o.outlines){let c=null;for(const[l,h]of Object.entries(o.outlines))(r||!l.startsWith("_"))&&(h.dxf||h.svg)&&(c||(c=e.folder("outlines")),c&&(h.dxf&&c.file(`${l}.dxf`,h.dxf),h.svg&&c.file(`${l}.svg`,h.svg)))}if(o.pcbs&&Object.keys(o.pcbs).length>0){const c=e.folder("pcbs");if(c)for(const[l,h]of Object.entries(o.pcbs)){const d=l.endsWith(".kicad_pcb")?l:`${l}.kicad_pcb`;c.file(d,h)}}if(o.cases){let c=null;for(const[l,h]of Object.entries(o.cases)){const d=!!h.jscad,g=i&&!!h.stl;(d||g)&&(c||(c=e.folder("cases")),c&&(h.jscad&&c.file(`${l}.jscad`,h.jscad),g&&h.stl&&c.file(`${l}.stl`,h.stl)))}}if(r){const c=e.folder("debug");if(c){c.file("raw.txt",t);for(const[l,h]of Object.entries(o))["canonical","points","units"].includes(l)&&c.file(`${l}.yaml`,JSON.stringify(h,null,2))}}},pn=async(e,t)=>{const o=await e.generateAsync({type:"blob",compression:"DEFLATE",compressionOptions:{level:9}}),r=new Date().toISOString().replace(/[:.]/g,"-").split("T")[0];si.saveAs(o,`${t}-${r}.zip`)},Mr=async(e,t,o,r,i)=>{const a=new bn;a.file("config.yaml",t);const c=a.folder("outputs");c&&Fr(c,t,e,r,i),o&&o.length>0&&un(a,o),await pn(a,"ergogen")},ac=u.span`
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
`;function cc(){return n.jsx(n.Fragment,{children:n.jsxs("span",{children:[Nr()?"⌘":"Ctrl"," ⏎"]})})}const lc=u.div`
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
`,dc=u.div`
  flex-grow: 1;
`,No=u(Ue)`
  display: none;

  @media (max-width: 475px) {
    display: flex;
  }
`,uc=u.button`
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
`,pc=u.div`
  display: flex;
  gap: 10px;
  align-items: stretch;
  padding: 10px;

  @media (max-width: 639px) {
    display: none;
  }
`,fc=u.div`
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  height: 100%;
  overflow: hidden;
  padding: 0;
`,Uo=u(fa)`
  height: 100%;
`,hc=u.div`
  height: 100%;
  overflow-y: auto;
`,gc=u($s)`
  position: relative;
  flex-grow: 1;
  min-height: 0;
`,mc=u.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
`,bc=u.div`
  height: 100%;
  overflow-y: auto;
  padding: 0.5rem;

  @media (min-width: 640px) {
    padding: 1rem;
  }
`,wc=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (min-width: 640px) {
    display: none;
  }
`,xc=u.button`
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
`,yc=u.div`
  display: flex;
  height: 100%;
  min-height: 0;
  width: 100%;
`,kc=({pwaState:e})=>{const t=()=>Math.max(200,window.innerWidth*.33),o=()=>Math.max(150,window.innerWidth*.15),r=()=>Math.max(350,window.innerWidth*.15),[i,a]=f.useState({key:"demo.svg",extension:"svg",content:""}),[c,l]=f.useState(!1),h=A=>{a(A),p!=null&&p.showConfig||p==null||p.setShowDownloads(!1)},[d,g]=f.useState({key:-1,type:"",name:"",content:""}),[m,y]=f.useState(!1),[k,j]=f.useState(window.innerWidth<=639),p=ve(),v=!0;f.useEffect(()=>{const A=()=>{j(window.innerWidth<=639)};return window.addEventListener("resize",A),()=>window.removeEventListener("resize",A)},[]),ai(Nr()?"meta+enter":"ctrl+enter",A=>{var b,x;(x=(b=A==null?void 0:A.target)==null?void 0:b.closest)!=null&&x.call(b,".monaco-editor")||p&&(F("shortcut_used",{action:"generate"}),p.generateNow(cn(p),p.injectionInput,{pointsonly:!1,isManual:!0}))},{enableOnFormTags:!0,preventDefault:!0,ignoreEventWhen:A=>{var b,x;return!!((x=(b=A.target)==null?void 0:b.closest)!=null&&x.call(b,".monaco-editor"))}}),f.useEffect(()=>{if(d.key===-1||d.name===""||d.content==="")return;const A=[d.type,d.name,d.content];let b=[];Array.isArray(p==null?void 0:p.injectionInput)&&(b=[...p.injectionInput]);const x=b.length;if(x===0||x===d.key)b.push(A),g({...d,key:x});else{const U=b[d.key];if(U[0]===d.type&&U[1]===d.name&&U[2]===d.content)return;b=b.map((M,D)=>D===d.key?A:M)}p==null||p.setInjectionInput(b)},[p,d]);const $=cn(p),_=xa(p==null?void 0:p.results,i.key,i.extension,$),P=f.useRef(null),R=!!(p!=null&&p.results);if(f.useEffect(()=>{if(!R){P.current=null;return}if(!_.key||!_.extension)return;const A=`${_.key}|${_.extension}`;P.current!==A&&(P.current=A,F("preview_loaded",{preview_type:_.extension,preview_kind:wa(_.key)}))},[_.key,_.extension,R]),!p)return null;const N=A=>{const b={...d,name:A.target.value};g(b)},I=A=>{if(!Array.isArray(p==null?void 0:p.injectionInput))return;F("injection_deleted",{injection_type:yr(A.type)});const b=[...p.injectionInput].filter((x,U)=>U!==A.key);if(p.setInjectionInput(b),d.key===A.key)g({key:-1,type:"",name:"",content:""});else if(d.key>=A.key){const x={...d,key:d.key-1};g(x)}},E=()=>{var U;const A=((U=p.getRealtimeConfigInput)==null?void 0:U.call(p))??p.configInput;if(A===void 0)return;F("download_button_clicked",{download_type:"yaml",source:"editor"});const b=document.createElement("a"),x=new Blob([A],{type:"text/yaml"});b.href=URL.createObjectURL(x),b.download="config.yaml",document.body.appendChild(b),b.click(),URL.revokeObjectURL(b.href),document.body.removeChild(b)},L=()=>{var A,b;$&&(F("share_button_clicked",{has_injections:!!((A=p.injectionInput)!=null&&A.length),injections_count:((b=p.injectionInput)==null?void 0:b.length)||0,source:"subheader"}),l(!0))},W=()=>{var A,b,x;!p.results||!$||p.isGenerating||p.isJscadConverting||(F("archive_single_downloaded",{has_injections:!!((A=p.injectionInput)!=null&&A.length),injections_count:((b=p.injectionInput)==null?void 0:b.length)||0,stored_configs_count:((x=p.configs)==null?void 0:x.length)||0,source:"subheader"}),Mr(p.results,$,p.injectionInput,p.debug,p.stlPreview))};return n.jsxs(n.Fragment,{children:[c&&n.jsx(Or,{config:$,injections:p.injectionInput||[],onClose:()=>l(!1)}),n.jsxs(fc,{children:[!p.showSettings&&n.jsxs(lc,{children:[n.jsx(Ue,{className:p.showConfig?"active":"",onClick:()=>p.setShowConfig(!0),"aria-label":"Show configuration panel","data-testid":"mobile-config-button",children:"Config"}),n.jsx(Ue,{className:p.showConfig?"":"active",onClick:()=>p.setShowConfig(!1),"aria-label":"Show outputs panel","data-testid":"mobile-outputs-button",children:"Outputs"}),n.jsx(dc,{}),p.showConfig&&n.jsxs(n.Fragment,{children:[n.jsx(uc,{onClick:()=>p.generateNow($,p.injectionInput,{pointsonly:!1,isManual:!0}),"aria-label":"Generate configuration","data-testid":"mobile-generate-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"refresh"})}),n.jsx(No,{onClick:L,disabled:!$,"aria-label":"Share configuration","data-testid":"mobile-share-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"share"})}),n.jsx(Ue,{onClick:E,"aria-label":"Download configuration","data-testid":"mobile-download-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]}),!p.showConfig&&n.jsxs(n.Fragment,{children:[n.jsx(No,{onClick:W,disabled:p.isGenerating||p.isJscadConverting,"aria-label":"Download archive of all generated files","data-testid":"mobile-download-outputs-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"archive"})}),n.jsx(Ue,{onClick:()=>p.setShowDownloads(!p.showDownloads),"aria-label":p.showDownloads?"Hide downloads panel":"Show downloads panel","data-testid":"mobile-downloads-toggle-button",children:n.jsx("span",{className:"material-symbols-outlined",children:p.showDownloads?"expand_content":"collapse_content"})})]})]}),n.jsx(yc,{children:p.showSettings?n.jsxs(n.Fragment,{children:[n.jsx(Vt,{initialWidth:r(),minWidth:150,maxWidth:"70%",side:"left","data-testid":"settings-panel",style:{display:m&&k?"none":void 0},children:n.jsxs(bc,{children:[n.jsxs(mc,{children:[n.jsx(ct,{children:"General"}),n.jsxs(lt,{children:[n.jsx(Ne,{optionId:"autogen",label:"Auto-generate",description:"Automatically generate new outputs and update previews on changes.",setSelected:p.setAutoGen,checked:p.autoGen,"aria-label":"Enable auto-generate"}),n.jsx(Ne,{optionId:"autogen3d",label:"Auto-generate PCB & 3D",description:"Build 3D models and PCB files during generation (can be slow).",setSelected:p.setAutoGen3D,checked:p.autoGen3D,"aria-label":"Enable auto-generate PCB and 3D (slow)"}),n.jsx(Ne,{optionId:"debug",label:"Debug",description:"Include debug files in the outputs.",setSelected:p.setDebug,checked:p.debug,"aria-label":"Enable debug mode"})]}),n.jsx(ct,{children:"Previews (Experimental)"}),n.jsxs(lt,{children:[n.jsx(Ne,{optionId:"kicanvasPreview",label:"KiCad Preview",description:"Render interactive PCB layouts using KiCanvas.",setSelected:p.setKicanvasPreview,checked:p.kicanvasPreview,"aria-label":"Enable KiCad preview (experimental)"}),n.jsx(Ne,{optionId:"stlPreview",label:"STL Preview",description:"Render 3D preview of generated cases.",setSelected:p.setStlPreview,checked:p.stlPreview,"aria-label":"Enable STL preview (experimental)"})]}),n.jsx(ct,{children:"Privacy"}),n.jsx(lt,{children:n.jsx(Ne,{optionId:"sendUsageMetrics",label:"Send Usage Metrics",description:v?"Help improve Ergogen Web UI by sharing anonymous usage statistics.":"Unavailable: this copy of Ergogen Web UI was built without an analytics tag ID, so no usage statistics are sent.",setSelected:p.setSendUsageMetrics,checked:v&&p.sendUsageMetrics,disabled:!v,"aria-label":"Send usage metrics"})}),e&&n.jsxs(n.Fragment,{children:[n.jsx(ct,{children:"Offline"}),n.jsx(lt,{children:n.jsx(Aa,{isAvailable:e.isAvailable,isInstalled:e.isInstalled,isInstalling:e.isInstalling,onInstall:e.onInstall})})]})]}),n.jsx(sa,{setInjectionToEdit:g,deleteInjection:I,injectionToEdit:d,onInjectionSelect:()=>y(!0),"data-testid":"injections-container"})]})}),n.jsx(Oo,{$fullWidth:m&&k,children:n.jsxs(Wo,{children:[k&&n.jsxs(wc,{children:[n.jsxs(bt,{as:"h4",style:{marginTop:0},children:[d.type?d.type.charAt(0).toUpperCase()+d.type.slice(1):"Footprint"," ","name"]}),n.jsx(xc,{onClick:()=>{y(!1),g({key:-1,type:"",name:"",content:""})},"aria-label":"Close editor","data-testid":"mobile-editor-close",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),!k&&n.jsxs(bt,{as:"h4",children:[d.type?d.type.charAt(0).toUpperCase()+d.type.slice(1):"Footprint"," ","name"]}),n.jsx(ya,{value:d.name,onChange:N,disabled:d.key===-1,"aria-label":`${d.type?d.type.charAt(0).toUpperCase()+d.type.slice(1):"Footprint"} name`,"data-testid":"footprint-name-input"}),n.jsxs(bt,{as:"h4",children:[d.type?d.type.charAt(0).toUpperCase()+d.type.slice(1):"Footprint"," ","code"]}),n.jsx(Es,{injection:d,setInjection:g,options:{readOnly:d.key===-1}})]})})]}):n.jsxs(n.Fragment,{children:[p.showConfig&&n.jsx(Vt,{initialWidth:t(),minWidth:250,maxWidth:"60%",side:"left","data-testid":"config-panel",children:n.jsxs(Wo,{children:[n.jsx(gc,{"data-testid":"config-editor"}),n.jsxs(pc,{children:[n.jsx(Ze,{onClick:()=>p.generateNow($,p.injectionInput,{pointsonly:!1,isManual:!0}),"aria-label":"Generate configuration","data-testid":"generate-button",children:n.jsxs("span",{style:{display:"flex",alignItems:"center",width:"100%",justifyContent:"center"},children:[n.jsx("span",{children:"Generate"}),n.jsx(ac,{children:cc()})]})}),n.jsx(Ue,{onClick:E,"aria-label":"Download configuration","data-testid":"download-config-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]})]})}),n.jsx(Oo,{$fullWidth:!p.showConfig,children:p.showDownloads?n.jsxs(n.Fragment,{children:[n.jsx(Fo,{children:n.jsx(Uo,{"data-testid":`${_.key}-file-preview`,previewExtension:_.extension,previewKey:`${_.key}-${p.resultsVersion}`,previewContent:_.content})}),n.jsx(Vt,{initialWidth:o(),minWidth:105,maxWidth:"30%",side:"right","data-testid":"downloads-panel",children:n.jsx(hc,{children:n.jsx(Fs,{setPreview:h,previewKey:_.key,"data-testid":"downloads-container"})})})]}):n.jsx(Fo,{children:n.jsx(Uo,{"data-testid":`${_.key}-file-preview`,previewExtension:_.extension,previewKey:`${_.key}-${p.resultsVersion}`,previewContent:_.content})})})]})})]})]})},Br=e=>`meta:
  engine: ${e}
units:
points:
  zones:
    matrix:
outlines:
pcbs:
cases:
`,fn={label:"Empty YAML configuration",author:"ceoloide",value:Br("4.3.0")},_c={label:"Absolem",author:"MrZealot",value:`meta:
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
    distance: 223.7529778`},vc={label:"Atreus",author:"MrZealot",value:`meta:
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
`},jc={label:"A. Dux",author:"tapioki",value:`meta:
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
`},$c={label:"Corney Island",author:"ceoloide",value:`meta:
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
          rotate: 90`},Cc={label:"Wubbo",author:"cache.works",value:`meta:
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
`},Sc={label:"Sweep-like",author:"jcmkk3",value:`meta:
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
`},Ec={label:"Reviung41",author:"jcmkk3",value:`meta:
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
`},Ic={label:"Tiny20",author:"enzocoralc",value:`meta:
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
`},Pc={label:"Alpha",author:"jcmkk3",value:`meta:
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
`},Lc={label:"Plank",author:"cache.works",value:`meta:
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
`},zc={label:"Curly-45",author:"peterjc",value:`meta:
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
`},Rc={label:"Briefs 56",author:"ceoloide",value:`# Inspired by the Dygma Sonsei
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
`},Dc={label:"Willy 50",author:"ceoloide",value:`# Inspired by the Keychron Orca Echo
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
`},Ac=[fn],Nc=[_c,vc],Wc=[jc,$c,Sc,Ec,Ic],Uc=[Cc,Pc,Lc,zc,Rc,Dc],Oc=[{label:"Empty configurations",options:Ac},{label:"Simple (points only)",options:Nc},{label:"Complete (with pcb)",options:Wc},{label:"Miscellaneous",options:Uc}],Fc=e=>{var r;const t=ge.load(e.value),o=((r=t==null?void 0:t.meta)==null?void 0:r.engine)??(t==null?void 0:t["meta.engine"]);return o===null?void 0:o},Tr=(e,t=nt())=>{const o=Fc(e);return o===void 0?!0:typeof o=="string"&&Ni(t,o)},Mc=(e=nt())=>Oc.map(t=>({...t,options:t.options.filter(o=>Tr(o,e))})).filter(t=>t.options.length>0),Bc=e=>Tr(fn,e)?fn.value:Br(e),Tc=async e=>new Promise((t,o)=>{const r=new FileReader;r.onload=i=>{var a;(a=i.target)!=null&&a.result&&typeof i.target.result=="string"?t(i.target.result):o(new Error("Failed to read file as text"))},r.onerror=()=>o(new Error("Failed to read file")),r.readAsText(e)}),Gc=async e=>{const o=e.name.toLowerCase().split(".").pop(),r=o==="zip"||o==="ekb";if(rn(e.size,r),o==="yaml"||o==="yml"||o==="json")return{config:await Tc(e),footprints:[],outlines:[],templates:[]};if(r){const i=await e.arrayBuffer(),a=await Bi(i),c=a.injections.filter(d=>d.type==="footprint").map(d=>({name:d.name,content:d.content})),l=a.injections.filter(d=>d.type==="outline").map(d=>({name:d.name,content:d.content})),h=a.injections.filter(d=>d.type==="template").map(d=>({name:d.name,content:d.content}));return{config:a.config,footprints:c,outlines:l,templates:h}}else throw new Error("Unsupported file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb")},hn=()=>n.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",fill:"currentColor",className:"bi bi-github",viewBox:"0 0 98 96",children:n.jsx("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z",fill:"currentColor"})}),Mo=()=>n.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 4.2333332 4.2333335",version:"1.1",fill:"currentColor",children:[n.jsxs("defs",{children:[n.jsxs("linearGradient",{id:"linearGradient6924-6",children:[n.jsx("stop",{style:{stopColor:"#ffffff",stopOpacity:0},offset:"0"}),n.jsx("stop",{offset:"0.49517274",style:{stopColor:"#ffffff",stopOpacity:.3}}),n.jsx("stop",{style:{stopColor:"#ffffff",stopOpacity:.3},offset:"1"})]}),n.jsx("linearGradient",{id:"linearGradient6918-3",x1:"42519.285",y1:"-7078.7891",x2:"42575.336",y2:"-6966.9307",gradientUnits:"userSpaceOnUse",href:"#linearGradient6924-6"})]}),n.jsxs("g",{transform:"matrix(0.06551432,0,0,0.06551432,-2.232417,-1.431776)",children:[n.jsx("path",{id:"path6733-5",style:{fontVariationSettings:"normal",opacity:1,vectorEffect:"none",fill:"url(#linearGradient6918-3)",fillOpacity:1,stroke:"none",strokeWidth:3.67846,strokeLinecap:"butt",strokeLinejoin:"miter",strokeMiterlimit:2,strokeDashoffset:0,strokeOpacity:1,paintOrder:"stroke markers fill",stopColor:"#000000",stopOpacity:1},d:"m 42519.285,-7078.7891 a 0.76086879,0.56791688 0 0 0 -0.738,0.6739 l 33.586,125.8886 a 87.182358,87.182358 0 0 0 39.381,-33.7636 l -71.565,-92.5196 a 0.76086879,0.56791688 0 0 0 -0.664,-0.2793 z",transform:"matrix(0.37058478,0,0,0.37058478,-15690.065,2662.0533)"}),n.jsx("path",{id:"path360787",style:{opacity:1,fill:"#ffffff",fillOpacity:1,strokeWidth:17.0055,paintOrder:"markers fill stroke",stopColor:"#000000"},d:"m 11249.461,-1883.6961 c -12.74,0 -23.067,10.3275 -23.067,23.0671 0,4.3335 1.22,8.5795 3.522,12.2514 l 19.232,-24.8636 c 0.138,-0.1796 0.486,-0.1796 0.624,0 l 19.233,24.8646 c 2.302,-3.6721 3.523,-7.9185 3.523,-12.2524 0,-12.7396 -10.327,-23.0671 -23.067,-23.0671 z",transform:"matrix(1.4006354,0,0,1.4006354,-15690.065,2662.0533)"})]})]}),Bo=()=>n.jsx("svg",{width:"16",height:"16",viewBox:"0 0 212 212",fill:"none",stroke:"currentColor",children:n.jsxs("g",{transform:"translate(6,6)",children:[n.jsx("path",{d:"M58 168 v-98 a50 50 0 0 1 50-50 h20",strokeWidth:"25"}),n.jsx("path",{d:"M58 168 v-30 a50 50 0 0 1 50-50 h20",strokeWidth:"25"}),n.jsx("circle",{cx:"142",cy:"20",r:"18",strokeWidth:"15"}),n.jsx("circle",{cx:"142",cy:"88",r:"18",strokeWidth:"15"}),n.jsx("circle",{cx:"58",cy:"180",r:"18",strokeWidth:"15"})]})}),gn=u.div`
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
`,Hc=u.div`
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
`,Kc=u.div`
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
`,Vc=u.div`
  background-color: ${s.colors.backgroundLight};
  border: 3px dashed ${s.colors.accent};
  border-radius: 8px;
  padding: 2rem;
  font-size: ${s.fontSizes.h3};
  color: ${s.colors.text};
  text-align: center;
`,qc=u.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;

  @media (max-width: 640px) {
    padding: 1rem 0.5rem;
  }
`,Jc=u.h1`
  font-size: ${s.fontSizes.h1};
  text-align: center;
  margin-bottom: 1rem;
`,Yc=u.p`
  font-size: ${s.fontSizes.lg};
  text-align: center;
  margin-bottom: 3rem;
  color: ${s.colors.textDark};
`,Xc=u.div`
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
`,Zc=u.div`
  display: flex;
  gap: 0.5rem;
  width: 100%;
  min-width: 0;

  button {
    flex-shrink: 0;
  }
`,Qc=u.div`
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
`,el=u.div`
  position: relative;
  display: flex;
  align-items: center;
  flex-shrink: 0;
  user-select: none;
`,tl=u.button`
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
`,nl=u.div`
  width: 1px;
  background-color: ${s.colors.border};
  margin: 0.75rem 0;
  flex-shrink: 0;
`,ol=u.input`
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
`,rl=u.div`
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
`,il=u(fe)`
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
`,sl=u.input`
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
`,al=u.img`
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
`,cl=u.div`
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
`,ll=u.div`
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
`,dl=()=>{const e=nt(),t=f.useMemo(()=>Mc(e).flatMap(C=>C.options).filter(C=>C.label!=="Empty YAML configuration"),[e]),o=Bc(e),r=mn(),i=ve(),[a,c]=f.useState(""),[l,h]=f.useState("github"),[d,g]=f.useState(!1),[m,y]=f.useState(!1),k=d||m,[j,p]=f.useState(!1),v=f.useRef(null),[$,_]=f.useState(!1);f.useEffect(()=>{const C=K=>{v.current&&!v.current.contains(K.target)&&_(!1)};return document.addEventListener("mousedown",C),()=>document.removeEventListener("mousedown",C)},[]);const[P,R]=f.useState(!1),N=C=>{c(C),C.includes("github.com/")?h("github"):C.includes("codeberg.org/")?h("codeberg"):(C.startsWith("http://")||C.startsWith("https://")||C.includes("/")&&!C.includes("github.com/")&&!C.includes("codeberg.org/")&&C.split("/")[0].includes("."))&&h("forgejo")},{currentConflict:I,processInjectionsWithConflictResolution:E,handleConflictResolution:L,handleConflictCancel:W}=St({setInjectionInput:C=>i==null?void 0:i.setInjectionInput(C),setConfigInput:C=>i==null?void 0:i.setConfigInput(C),generateNow:async(C,K,X)=>{i&&await i.generateNow(C,K,X)},getCurrentInjections:()=>(i==null?void 0:i.injectionInput)||[],onComplete:async()=>{p(!0)},setError:C=>i==null?void 0:i.setError(C)});f.useEffect(()=>{const C=new URLSearchParams(window.location.search),K=C.has("github")||C.has("codeberg")||C.has("forgejo")||C.has("gitea");(j||K)&&(i!=null&&i.configInput)&&(r("/"),p(!1))},[j,i==null?void 0:i.configInput,r]),f.useEffect(()=>{var C;(C=i==null?void 0:i.pruneDeletedConfigs)==null||C.call(i)},[i]);const A=async C=>{if(i){const K=C===o;let X="unknown";if(K)X="empty_configuration";else{const ne=t.find(V=>V.value===C);ne&&(X=ne.label.toLowerCase().replace(/\s+/g,"_"))}F("example_loaded",{example_name:X,is_empty:K}),i.createNewConfig(C),await i.generateNow(C,i.injectionInput,{pointsonly:!1}),p(!0)}},b=async C=>{if(i){const K=i.configs.find(X=>X.id===C);K&&(i.selectConfig(C),F("saved_config_loaded",{stored_configs_count:i.configs.length}),await i.generateNow(K.config,i.injectionInput,{pointsonly:!1}),p(!0))}},U=[...(i==null?void 0:i.configs)||[]].sort((C,K)=>new Date(K.updatedAt).getTime()-new Date(C.updatedAt).getTime()).slice(0,4),M=async(C,K,X,ne,V=null,oe)=>{if(!i)throw new Error("Configuration context not available");const je=$r(C,K,X);await E(je,ne,V,oe)},D=async(C,K)=>{await L(C,K)},Y=()=>{W(),g(!1),y(!1),i==null||i.setIsGenerating(!1)},te=()=>{if(!a||!i)return;const{setError:C,clearError:K,setIsGenerating:X}=i;y(!0),X(!0),K(),F("repo_loaded",{provider:l});const ne=Pr(l,a);if("error"in ne){C(ne.error),y(!1),X(!1);return}Er(ne.url).then(async V=>{if(i){V.rateLimitWarning&&C(V.rateLimitWarning);try{i.createNewConfig(V.config),await M(V.footprints,V.outlines,V.templates||[],V.config)}catch(oe){throw new Error(`Failed to process footprints: ${oe instanceof Error?oe.message:"Unknown error"}`)}}}).catch(V=>{C(`Failed to load from ${l==="github"?"GitHub":l==="codeberg"?"Codeberg":"Forgejo/Gitea"} repository: ${V.message}`),i==null||i.setInfo(null),y(!1),X(!1)}).finally(()=>{y(!1)})},Z=f.useRef(null),T=()=>{var C;(C=Z.current)==null||C.click()},B=async C=>{if(!i)return;const{setError:K,clearError:X,setIsGenerating:ne}=i;g(!0),ne(!0),X(),F("local_file_loaded",{file_type:$i(C.name),file_size:C.size});try{const V=await Gc(C);i.createNewConfig(V.config),await M(V.footprints,V.outlines,V.templates||[],V.config)}catch(V){K(`Failed to load local file: ${V instanceof Error?V.message:"Unknown error"}`),i.setInfo(null),g(!1),ne(!1)}finally{g(!1)}},O=async C=>{var X;const K=(X=C.target.files)==null?void 0:X[0];K&&(C.target.value="",await B(K))},G=C=>{C.preventDefault(),C.stopPropagation(),!k&&R(!0)},ee=C=>{C.preventDefault(),C.stopPropagation()},H=C=>{if(C.preventDefault(),C.stopPropagation(),k)return;const K=C.currentTarget,X=C.relatedTarget;(!X||!K.contains(X))&&R(!1)},ie=async C=>{if(C.preventDefault(),C.stopPropagation(),k)return;R(!1);const K=Array.from(C.dataTransfer.files),X=[".yaml",".yml",".json",".zip",".ekb"],ne=K.find(V=>{const oe=V.name.toLowerCase();return X.some(je=>oe.endsWith(je))});ne?await B(ne):K.length>0&&i&&i.setError("Invalid file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb")};return n.jsxs(Hc,{$isDragging:P,onDragEnter:G,onDragOver:ee,onDragLeave:H,onDrop:ie,"data-testid":"welcome-page-wrapper",children:[n.jsx(Kc,{$isVisible:P,children:n.jsx(Vc,{children:"Drop file here to load configuration"})}),I&&n.jsx(vt,{injectionName:I.name,injectionType:I.type,onResolve:D,onCancel:Y,"data-testid":"conflict-dialog"}),n.jsxs(qc,{children:[n.jsx(Jc,{children:"Ergogen Web UI"}),n.jsxs(Yc,{children:["A web-based interface for Ergogen, the ergonomic keyboard generator.",n.jsx("br",{}),"Start a new design below."]}),n.jsxs(Xc,{children:[n.jsxs(qt,{children:[n.jsx("h2",{children:"Start Fresh"}),n.jsx("p",{children:"Begin with a completely blank slate."}),n.jsx(fe,{onClick:()=>A(o),"aria-label":"Start with empty configuration","data-testid":"empty-config-button",children:"Empty Configuration"})]}),n.jsxs(qt,{children:[n.jsx("h2",{children:"From Local File"}),n.jsx("p",{children:"Load a configuration from your computer. Supports *.yaml, *.json, *.zip, and *.ekb files."}),n.jsx(sl,{ref:Z,type:"file",accept:".yaml,.yml,.json,.zip,.ekb",onChange:O,disabled:k,"aria-label":"Select local file to load","data-testid":"local-file-input"}),n.jsx(fe,{onClick:T,disabled:k,"aria-label":"Select local file to load","data-testid":"local-file-button",children:d?n.jsxs(n.Fragment,{children:[n.jsx(gn,{})," Loading..."]}):"Choose File"})]}),n.jsxs(qt,{children:[n.jsx("h2",{children:"From Repo"}),n.jsx("p",{children:'Link to a YAML config file on a Git provider (e.g. GitHub, Codeberg, Forgejo), or simply a repository name like "user/repo".'}),n.jsx(Zc,{children:n.jsxs(Qc,{children:[n.jsxs(el,{ref:v,children:[n.jsxs(tl,{type:"button",onClick:()=>_(!$),disabled:k,"aria-label":"Repository provider source","data-testid":"repo-provider-trigger",children:[l==="github"?n.jsx(hn,{}):l==="codeberg"?n.jsx(Mo,{}):n.jsx(Bo,{}),n.jsx("span",{className:"material-symbols-outlined",children:"arrow_drop_down"})]}),$&&n.jsxs(rl,{children:[n.jsxs(Jt,{$active:l==="github",onClick:()=>{h("github"),_(!1)},children:[n.jsx(hn,{}),"GitHub"]}),n.jsxs(Jt,{$active:l==="codeberg",onClick:()=>{h("codeberg"),_(!1)},children:[n.jsx(Mo,{}),"Codeberg"]}),n.jsxs(Jt,{$active:l==="forgejo",onClick:()=>{h("forgejo"),_(!1)},children:[n.jsx(Bo,{}),"Forgejo"]})]})]}),n.jsx(nl,{}),n.jsx(ol,{placeholder:l==="forgejo"?"host/user/repo":"user/repo",value:a,onChange:C=>N(C.target.value),onKeyDown:C=>{C.key==="Enter"&&!k&&a.trim()!==""&&(C.preventDefault(),te())},disabled:k,"aria-label":"Repository URL or path","data-testid":"repo-input"}),n.jsx(il,{onClick:te,disabled:k||!a,"aria-label":"Load configuration from repository","data-testid":"repo-load-button",children:m?n.jsx(gn,{}):n.jsx("span",{className:"material-symbols-outlined",style:{display:"block"},children:"cloud_download"})})]})})]})]}),U.length>0&&n.jsxs(n.Fragment,{children:[n.jsx("h2",{style:{textAlign:"center",marginBottom:"2rem",fontSize:s.fontSizes.h2},children:"Pick up where you left"}),n.jsx(To,{style:{marginBottom:"3rem"},children:U.map(C=>n.jsxs(Go,{onClick:()=>b(C.id),"aria-label":`Load ${C.name} configuration`,"data-testid":`saved-config-${C.name.toLowerCase().replace(/\s+/g,"-")}`,children:[C.previewSvg?n.jsx(cl,{dangerouslySetInnerHTML:{__html:C.previewSvg}}):n.jsx(ll,{children:n.jsx("span",{className:"material-symbols-outlined",children:"keyboard_off"})}),n.jsx(Ho,{children:C.name})]},C.id))})]}),t.length>0&&n.jsxs(n.Fragment,{children:[n.jsx("h2",{style:{textAlign:"center",marginBottom:"2rem",fontSize:s.fontSizes.h2},children:"Or start from an example"}),n.jsx(To,{children:t.map(C=>n.jsxs(Go,{onClick:()=>A(C.value),"aria-label":`Load ${C.label} example`,"data-testid":`example-${C.label.toLowerCase().replace(/\s+/g,"-")}`,children:[n.jsx(al,{src:`/images/previews/${C.label.toLowerCase().replace(/[\s()]/g,"_")}.svg`,alt:`${C.label} preview`}),n.jsx(Ho,{children:C.label})]},C.label))})]})]})]})},Gr=({versionInfo:e,"data-testid":t})=>{const[o,r]=f.useState(!1),i=f.useRef(null),a=()=>{i.current&&clearTimeout(i.current),r(!0)},c=()=>{i.current=setTimeout(()=>{r(!1)},250)},l=()=>{i.current&&clearTimeout(i.current)},h=()=>{i.current=setTimeout(()=>{r(!1)},250)},d=g=>{g.stopPropagation(),r(m=>!m)};return f.useEffect(()=>{if(!o)return;const g=()=>{r(!1)};return window.addEventListener("click",g),()=>{window.removeEventListener("click",g)}},[o]),f.useEffect(()=>()=>{i.current&&clearTimeout(i.current)},[]),n.jsxs(ul,{onMouseEnter:a,onMouseLeave:c,"data-testid":t,children:[n.jsx(pl,{onClick:d,"data-testid":t&&`${t}-badge`,"aria-label":"Custom Ergogen version indicator",children:n.jsx("span",{className:"material-symbols-outlined",children:"science"})}),o&&n.jsxs(fl,{onMouseEnter:l,onMouseLeave:h,onClick:g=>g.stopPropagation(),"data-testid":t&&`${t}-popover`,children:[n.jsx(hl,{children:"Custom Ergogen Version"}),n.jsx(gl,{children:"This website is running a custom version of Ergogen for development and preview purposes."}),n.jsxs(ml,{href:e.url,target:"_blank",rel:"noopener noreferrer","data-testid":t&&`${t}-link`,children:[n.jsx("span",{children:e.label}),n.jsx("span",{className:"material-symbols-outlined open-icon",children:"open_in_new"})]})]})]})},ul=u.span`
  position: relative;
  display: inline-flex;
  align-items: center;
  transform: translateY(-5px);
`,pl=u.span`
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
`,fl=u.div`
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
`,hl=u.div`
  font-size: 12px;
  font-weight: ${s.fontWeights.semiBold};
  color: ${s.colors.white};
`,gl=u.div`
  font-size: 11px;
  color: ${s.colors.textDark};
  line-height: 1.4;
`,ml=u.a`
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
`,bl=jt`
  0%   { box-shadow: 0 0 0 0   ${s.colors.accent}99; }
  70%  { box-shadow: 0 0 0 6px ${s.colors.accent}00; }
  100% { box-shadow: 0 0 0 0   ${s.colors.accent}00; }
`,wl=jt`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,xl=u.button`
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
  animation: ${bl} ${e=>e.$isUpdating?"0.6s":"2s"}
    ease-out infinite;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease;

  .material-symbols-outlined {
    font-size: 14px !important;
    ${e=>e.$isUpdating&&sr`
        animation: ${wl} 1s linear infinite;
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
`,yl=({onClick:e,"data-testid":t})=>{const[o,r]=f.useState(!1),i=()=>{r(!0),e()};return n.jsxs(xl,{onClick:i,disabled:o,$isUpdating:o,"aria-label":o?"Updating version...":"Update available — click to reload and apply","data-testid":t??"update-chip",children:[n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:o?"sync":"update"}),o?"Updating version...":"Update Available"]})},kl=u.header`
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
`,_l=u.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-direction: row;
  flex-grow: 1;
  min-width: 0;
  width: 100%;
`,vl=u.div`
  display: flex;
  align-items: center;
  gap: 10px;
`,jl=u.div`
  display: flex;
  align-items: center;
  gap: 6px;
`,$l=u.div`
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
`,Cl=u(Pt)`
  flex-shrink: 0;
`,Sl=u(Pt)`
  background-color: ${s.colors.accent};
  border-color: ${s.colors.accent};

  &:hover {
    background-color: ${s.colors.accentDark};
    border-color: ${s.colors.accentDarker};
  }

  @media (max-width: 375px) {
    display: none;
  }
`,El=u.span`
  @media (max-width: 510px) {
    display: none;
  }
`,Ko=u(Pt)`
  @media (max-width: 475px) {
    display: none;
  }
`,Il=u(dr)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,Pl=u.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,Ll=({onUpdate:e})=>{const t=ve(),o=mn(),r=lr(),{activeConfigId:i,activeConfigName:a,configs:c,isPreview:l,renameConfig:h,duplicateConfig:d,deleteConfig:g,savePreviewConfig:m}=t||{},[y,k]=f.useState(!1),[j,p]=f.useState(!1),[v,$]=f.useState(""),_=()=>{a&&i&&($(a),p(!0))},P=D=>{D&&D.stopPropagation(),!(h&&i&&v.trim()&&!h(i,v.trim()))&&p(!1)},R=D=>{D&&D.stopPropagation(),p(!1)},N=D=>{D.key==="Enter"?P():D.key==="Escape"&&p(!1)},I=D=>{D.stopPropagation(),d&&i&&d(i)},E=D=>{D.stopPropagation(),i&&a&&g&&window.confirm(`Are you sure you want to delete "${a}"?`)&&(g(i),(c&&c.length<=1||i)&&o("/new"))},L=()=>{t==null||t.setShowSettings(!(t!=null&&t.showSettings))},W=()=>{t==null||t.setShowSettings(!1),t==null||t.selectConfig(null),o("/new")},A=cn(t),b=()=>{var D,Y,te;!(t!=null&&t.results)||!A||t!=null&&t.isGenerating||t!=null&&t.isJscadConverting||(F("archive_single_downloaded",{has_injections:!!((D=t.injectionInput)!=null&&D.length),injections_count:((Y=t.injectionInput)==null?void 0:Y.length)||0,stored_configs_count:((te=t.configs)==null?void 0:te.length)||0,source:"header"}),Mr(t.results,A,t.injectionInput,t.debug,t.stlPreview))},x=()=>{var D,Y;!t||!A||(F("share_button_clicked",{has_injections:!!((D=t.injectionInput)!=null&&D.length),injections_count:((Y=t.injectionInput)==null?void 0:Y.length)||0,source:"header"}),k(!0))},U=()=>{t==null||t.setShowSideNav(!(t!=null&&t.showSideNav))},M=f.useMemo(()=>xn("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935"),[]);return n.jsxs(n.Fragment,{children:[y&&n.jsx(Or,{config:A,injections:(t==null?void 0:t.injectionInput)||[],onClose:()=>k(!1),"data-testid":"share-dialog"}),n.jsxs(kl,{children:[n.jsxs(_l,{children:[n.jsx(Cl,{onClick:U,"aria-label":t!=null&&t.showSideNav?"Hide navigation panel":"Show navigation panel","data-testid":"side-nav-toggle-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"side_navigation"})}),n.jsxs(jl,{children:[n.jsx(Il,{to:"/","aria-label":"Go to home page","data-testid":"logo-button",children:n.jsx(Pl,{src:"/ergogen.png",alt:"Ergogen logo"})}),n.jsxs($l,{children:["Ergogen",M.isCustom&&n.jsx(Gr,{versionInfo:M,"data-testid":"header-dev-chip"})]})]}),a&&n.jsxs(n.Fragment,{children:[n.jsx(Rl,{children:"/"}),n.jsxs(zl,{"data-testid":"header-active-config-name",$isEditing:j,onClick:!j&&!l?_:void 0,children:[l&&n.jsx(Al,{"data-testid":"header-shared-icon",children:n.jsx("span",{className:"material-symbols-outlined",children:"link"})}),j?n.jsxs(n.Fragment,{children:[n.jsx(Dl,{type:"text",value:v,onChange:D=>$(D.target.value),onBlur:P,onKeyDown:N,autoFocus:!0,"data-testid":"header-config-name-input","aria-label":"Edit configuration name"}),n.jsxs(Yt,{className:"header-actions-always-visible",children:[n.jsx(Ye,{onMouseDown:D=>{D.preventDefault()},onClick:P,"aria-label":"Confirm rename","data-testid":"header-confirm-rename-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"check"})}),n.jsx(Ye,{onMouseDown:D=>{D.preventDefault()},onClick:R,"aria-label":"Cancel rename","data-testid":"header-cancel-rename-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]})]}):l?n.jsxs(n.Fragment,{children:[n.jsx(qo,{"data-testid":"header-config-name-text",children:a}),n.jsx(Yt,{className:"header-actions-always-visible",children:n.jsx(Ye,{onClick:D=>{D.stopPropagation(),m==null||m()},"aria-label":"Save preview configuration","data-testid":"header-save-preview-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"save"})})})]}):n.jsxs(n.Fragment,{children:[n.jsx(qo,{title:"Click to rename","data-testid":"header-config-name-text",children:a}),n.jsxs(Yt,{className:"header-actions-hover",children:[n.jsx(Ye,{onClick:_,"aria-label":"Rename configuration","data-testid":"header-rename-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),n.jsx(Vo,{onClick:I,"aria-label":"Duplicate configuration","data-testid":"header-duplicate-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"content_copy"})}),n.jsx(Vo,{onClick:E,"aria-label":"Delete configuration","data-testid":"header-delete-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"delete"})})]})]})]})]})]}),n.jsxs(vl,{children:[e&&n.jsx(yl,{onClick:e,"data-testid":"header-update-chip"}),r.pathname==="/"&&n.jsxs(n.Fragment,{children:[n.jsxs(Sl,{onClick:W,"aria-label":"Start new configuration","data-testid":"new-config-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"add_2"}),n.jsx(El,{children:"New"})]}),n.jsx(Ko,{onClick:b,disabled:(t==null?void 0:t.isGenerating)||(t==null?void 0:t.isJscadConverting),"aria-label":"Download archive of all generated files","data-testid":"header-download-outputs-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"archive"})}),n.jsx(Ko,{onClick:x,disabled:!(t!=null&&t.configInput),"aria-label":"Share configuration","data-testid":"header-share-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"share"})})]}),r.pathname!=="/new"&&n.jsx(Pt,{onClick:L,"aria-label":t!=null&&t.showSettings?"Hide settings panel":"Show settings panel","data-testid":"settings-button",children:n.jsx("span",{className:"material-symbols-outlined",children:t!=null&&t.showSettings?"keyboard_alt":"settings"})})]})]})]})},zl=u.div`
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
`,Rl=u.span`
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
`,Dl=u.input`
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
`,Al=u.div`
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
`,Nl=jt`
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(400%);
  }
`,Wl=u.div`
  position: fixed;
  top: 45px;
  left: 0;
  right: 0;
  width: 100%;
  height: 3px;
  background-color: transparent;
  overflow: hidden;
  z-index: 1000;
`,Ul=u.div`
  height: 100%;
  width: 25%;
  background-color: ${s.colors.accent};
  animation: ${Nl} 1.5s ease-in-out infinite;
`,Ol=({visible:e,"data-testid":t})=>e?n.jsx(Wl,{role:"progressbar","aria-label":"Loading","data-testid":t,children:n.jsx(Ul,{})}):null,dt={info:{background:s.colors.info,text:s.colors.infoDark},warning:{background:s.colors.warning,text:s.colors.warningDark},error:{background:s.colors.error,text:s.colors.errorDark},success:{background:s.colors.success,text:s.colors.successDark}},ut=u.span.attrs({className:"material-symbols-outlined"})`
  font-size: ${s.fontSizes.iconLarge};
  margin-right: 1rem;
`,pt=u.div`
  display: flex;
  align-items: center;
  min-width: 0;
`,ft=u.p`
  margin: 0;
  overflow-wrap: anywhere;

  /* A long message scrolls inside its banner, so the close button of every
     banner stays in view on a phone. */
  @media (max-width: 639px) {
    max-height: 8rem;
    overflow-y: auto;
  }
`,ht=u.div`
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
`,Fl=u.div`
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
`,Ml=()=>{const e=ve();if(!e)return null;const{error:t,deprecationWarning:o,skippedWarning:r,info:i,clearError:a,clearWarning:c,clearSkippedWarning:l,clearInfo:h}=e;return n.jsxs(Fl,{"data-testid":"banners-container",children:[i&&n.jsxs(ht,{type:"info","data-testid":"info-banner",children:[n.jsxs(pt,{children:[n.jsx(ut,{children:"info"}),n.jsx(ft,{children:i})]}),n.jsx(gt,{onClick:h,"aria-label":"Close info message","data-testid":"close-info-banner",children:"×"})]}),o&&n.jsxs(ht,{type:"warning","data-testid":"warning-banner",children:[n.jsxs(pt,{children:[n.jsx(ut,{children:"warning"}),n.jsx(ft,{children:o})]}),n.jsx(gt,{onClick:c,"aria-label":"Close warning message","data-testid":"close-warning-banner",children:"×"})]}),r&&n.jsxs(ht,{type:"warning","data-testid":"skipped-injections-banner",children:[n.jsxs(pt,{children:[n.jsx(ut,{children:"warning"}),n.jsx(ft,{children:r})]}),n.jsx(gt,{onClick:l,"aria-label":"Close feature warning message","data-testid":"close-skipped-banner",children:"×"})]}),t&&n.jsxs(ht,{type:"error","data-testid":"error-banner",children:[n.jsxs(pt,{children:[n.jsx(ut,{children:"error"}),n.jsx(ft,{children:t})]}),n.jsx(gt,{onClick:a,"aria-label":"Close error message","data-testid":"close-error-banner",children:"×"})]})]})},Bl=()=>n.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",fill:"currentColor",className:"bi bi-discord",viewBox:"0 0 16 16",children:n.jsx("path",{d:"M13.545 2.907a13.2 13.2 0 0 0-3.257-1.011.05.05 0 0 0-.052.025c-.141.25-.297.577-.406.833a12.2 12.2 0 0 0-3.658 0 8 8 0 0 0-.412-.833.05.05 0 0 0-.052-.025c-1.125.194-2.22.534-3.257 1.011a.04.04 0 0 0-.021.018C.356 6.024-.213 9.047.066 12.032q.003.022.021.037a13.3 13.3 0 0 0 3.995 2.02.05.05 0 0 0 .056-.019q.463-.63.818-1.329a.05.05 0 0 0-.01-.059l-.018-.011a9 9 0 0 1-1.248-.595.05.05 0 0 1-.02-.066l.015-.019q.127-.095.248-.195a.05.05 0 0 1 .051-.007c2.619 1.196 5.454 1.196 8.041 0a.05.05 0 0 1 .053.007q.121.1.248.195a.05.05 0 0 1-.004.085 8 8 0 0 1-1.249.594.05.05 0 0 0-.03.03.05.05 0 0 0 .003.041c.24.465.515.909.817 1.329a.05.05 0 0 0 .056.019 13.2 13.2 0 0 0 4.001-2.02.05.05 0 0 0 .021-.037c.334-3.451-.559-6.449-2.366-9.106a.03.03 0 0 0-.02-.019m-8.198 7.307c-.789 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.45.73 1.438 1.613 0 .888-.637 1.612-1.438 1.612m5.316 0c-.788 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.451.73 1.438 1.613 0 .888-.631 1.612-1.438 1.612"})}),Jo=({label:e,version:t,url:o,isCustom:r=!1,"data-testid":i,devBadgeTestId:a})=>{const c=()=>{window.open(o,"_blank","noopener,noreferrer")};return n.jsxs(Tl,{onClick:c,$hasDevBadge:r,"aria-label":`View ${e==="Ergogen"?"Ergogen":`Ergogen ${e}`} ${t} on GitHub`,"data-testid":i,children:[n.jsx(hn,{}),n.jsxs(Gl,{children:[n.jsx(Hl,{children:e}),n.jsx(Kl,{$isCustom:r,children:t})]}),r&&n.jsx(Vl,{"data-testid":a,children:n.jsx(ql,{children:"DEV"})})]})},Tl=u.button`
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
`,Gl=u.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  line-height: 1.1;
  min-width: 0;
`,Hl=u.span`
  font-size: 10px;
  font-weight: ${s.fontWeights.bold};
  color: ${s.colors.white};
  white-space: nowrap;
`,Kl=u.span`
  font-size: 8px;
  color: ${e=>e.$isCustom?s.colors.accent:s.colors.textDark};
  white-space: nowrap;
`,Vl=u.div`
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
`,ql=u.span`
  font-size: 8px;
  font-weight: ${s.fontWeights.bold};
  color: ${s.colors.accent};
  transform: rotate(-90deg);
  white-space: nowrap;
  line-height: 1;
`,Jl=({isOpen:e,onClose:t,"data-testid":o})=>{const r=f.useRef(e),[i,a]=f.useState(e),[c,l]=f.useState(360),h=f.useRef(!1),d=f.useRef(0),g=f.useRef(360),m=ve(),y=mn(),k=$t.version,{configs:j,activeConfigId:p,selectConfig:v,renameConfig:$,duplicateConfig:_,deleteConfig:P,setIsBulkDownloadOpen:R}=m||{},[N,I]=f.useState(""),[E,L]=f.useState(null),[W,A]=f.useState(""),b=f.useMemo(()=>{if(!j)return[];let O=j;if(N.trim()){const G=N.toLowerCase().split(/\s+/).filter(Boolean);G.length>0&&(O=j.filter(ee=>{const H=ee.name.toLowerCase();return G.some(ie=>H.includes(ie))}))}return[...O].sort((G,ee)=>{const H=G.updatedAt?new Date(G.updatedAt).getTime():0,ie=ee.updatedAt?new Date(ee.updatedAt).getTime():0;if(H!==ie)return ie-H;const C=G.createdAt?new Date(G.createdAt).getTime():0,K=ee.createdAt?new Date(ee.createdAt).getTime():0;return C!==K?K-C:G.name.localeCompare(ee.name)})},[j,N]),x=()=>{v&&v(null),y("/new"),t()},U=()=>{F("bulk_download_dialog_opened",{stored_configs_count:(j==null?void 0:j.length)||0}),R&&R(!0),t()},M=O=>{v&&(v(O),y("/"),t())},D=(O,G)=>{L(O),A(G)},Y=O=>{$&&W.trim()&&!$(O,W.trim())||L(null)},te=O=>{_&&_(O)},Z=(O,G)=>{if(window.confirm(`Are you sure you want to delete "${G}"?`)&&P){P(O);const ee=p===O,H=j&&j.length<=1;(ee||H)&&(y("/new"),t())}};f.useEffect(()=>{const O=r.current;e&&!O?a(!0):!e&&O&&a(!1),e||L(null),r.current=e},[e]),f.useEffect(()=>{if(!N.trim())return;const O=setTimeout(()=>{F("search_performed",{query_length:N.trim().length})},1e3);return()=>clearTimeout(O)},[N]),f.useEffect(()=>{const O=ie=>{if(!h.current)return;const C=ie.clientX-d.current,K=g.current+C,X=Math.min(600,window.innerWidth*.9),ne=Math.max(360,Math.min(K,X));l(ne)},G=()=>{h.current&&(h.current=!1,document.body.style.cursor="",document.body.style.userSelect="")},ee=ie=>{if(!h.current)return;ie.preventDefault();const K=ie.touches[0].clientX-d.current,X=g.current+K,ne=Math.min(600,window.innerWidth*.9),V=Math.max(360,Math.min(X,ne));l(V)},H=()=>{h.current&&(h.current=!1,document.body.style.cursor="",document.body.style.userSelect="")};return window.addEventListener("mousemove",O),window.addEventListener("mouseup",G),window.addEventListener("touchmove",ee,{passive:!1}),window.addEventListener("touchend",H),()=>{window.removeEventListener("mousemove",O),window.removeEventListener("mouseup",G),window.removeEventListener("touchmove",ee),window.removeEventListener("touchend",H)}},[]);const T=O=>{O.preventDefault(),O.stopPropagation(),h.current=!0,g.current=c,"touches"in O?d.current=O.touches[0].clientX:d.current=O.clientX,document.body.style.cursor="col-resize",document.body.style.userSelect="none"};f.useEffect(()=>{if(!e)return;const O=G=>{G.key==="Escape"&&t()};return window.addEventListener("keydown",O),()=>{window.removeEventListener("keydown",O)}},[e,t]);const B=f.useMemo(()=>xn("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935"),[]);return f.useEffect(()=>(e?document.body.style.overflow="hidden":document.body.style.overflow="",()=>{document.body.style.overflow=""}),[e]),n.jsxs(n.Fragment,{children:[n.jsx(Yl,{"data-testid":o,onClick:t,$isOpen:e,$isOpening:i}),n.jsxs(Xl,{"data-testid":o&&`${o}-panel`,$isOpen:e,$isOpening:i,$width:c,onClick:O=>O.stopPropagation(),children:[n.jsx(_d,{onMouseDown:T,onTouchStart:T,"data-testid":o&&`${o}-resize-handle`}),n.jsxs(Zl,{children:[n.jsxs(Ql,{children:[n.jsx(ed,{to:"/",onClick:t,"aria-label":"Go to home page","data-testid":"side-nav-logo-button",children:n.jsx(td,{src:"/ergogen.png",alt:"Ergogen logo"})}),n.jsxs(nd,{onClick:t,children:["Ergogen",B.isCustom&&n.jsx(Gr,{versionInfo:B,"data-testid":"sidebar-dev-chip"})]})]}),n.jsx(od,{onClick:t,"data-testid":o&&`${o}-close`,"aria-label":"Close navigation panel",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),n.jsxs(rd,{children:[n.jsxs(id,{children:[n.jsxs(sd,{onClick:x,"aria-label":"New","data-testid":"side-nav-new-config-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"add"}),n.jsx("span",{children:"New"})]}),j&&j.length>0&&n.jsxs(ad,{onClick:U,"aria-label":"Download All","data-testid":"side-nav-download-all-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"download"}),n.jsx("span",{children:"Download All"})]})]}),n.jsxs(cd,{children:[n.jsx("span",{className:"material-symbols-outlined search-icon",children:"search"}),n.jsx(ld,{type:"text",placeholder:"Search configurations...",value:N,onChange:O=>I(O.target.value),"aria-label":"Search configurations"}),N&&n.jsx(dd,{onClick:()=>I(""),children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),n.jsxs(ud,{children:[n.jsx("span",{children:"Saved Configurations"}),n.jsx(pd,{children:b.length})]}),n.jsxs(fd,{children:[b.map(O=>{const G=O.id===p,ee=E===O.id;return n.jsx(hd,{$isActive:G,"data-testid":`config-item-${O.id}`,children:ee?n.jsxs(bd,{onSubmit:H=>{H.preventDefault(),Y(O.id)},children:[n.jsx(wd,{type:"text",value:W,onChange:H=>A(H.target.value),autoFocus:!0,"aria-label":"Rename input"}),n.jsx(Yo,{type:"submit","aria-label":"Save name",children:n.jsx("span",{className:"material-symbols-outlined",children:"check"})}),n.jsx(Yo,{type:"button",onClick:()=>L(null),"aria-label":"Cancel rename",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}):n.jsxs(n.Fragment,{children:[n.jsxs(gd,{onClick:()=>M(O.id),$isActive:G,title:O.name,children:[n.jsx("span",{className:"material-symbols-outlined",children:"description"}),n.jsx("span",{className:"config-title-text",children:O.name})]}),n.jsxs(md,{$isActive:G,children:[n.jsx(Xt,{onClick:()=>D(O.id,O.name),"aria-label":`Rename configuration ${O.name}`,children:n.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),n.jsx(Xt,{onClick:()=>te(O.id),"aria-label":`Duplicate configuration ${O.name}`,children:n.jsx("span",{className:"material-symbols-outlined",children:"content_copy"})}),n.jsx(Xt,{onClick:()=>Z(O.id,O.name),"aria-label":`Delete configuration ${O.name}`,children:n.jsx("span",{className:"material-symbols-outlined",children:"delete"})})]})]})},O.id)}),b.length===0&&n.jsx(xd,{children:"No configurations found"})]})]}),n.jsx(yd,{children:n.jsxs(kd,{children:[n.jsxs(Xo,{onClick:()=>{window.open("https://docs.ergogen.xyz/","_blank","noopener,noreferrer")},"aria-label":"Open documentation","data-testid":"side-nav-docs-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"description"}),n.jsx("span",{children:"Docs"})]}),n.jsx(Xo,{onClick:()=>{window.open("https://discord.ergogen.xyz","_blank","noopener,noreferrer")},"aria-label":"Join the Discord community","data-testid":"side-nav-discord-button",children:n.jsx(Bl,{})}),n.jsx(Jo,{label:"Web UI",version:k,url:"https://github.com/ceoloide/ergogen-gui","data-testid":"side-nav-gui-version-button"}),n.jsx(Jo,{label:"Ergogen",version:B.displayText,url:B.url,isCustom:B.isCustom,"data-testid":"side-nav-ergogen-version-button",devBadgeTestId:"side-nav-ergogen-dev-badge"})]})})]})]})},Yl=u.div`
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
`,Xl=u.div`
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
`,Zl=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1rem;
  height: 3em;
  flex-shrink: 0;
  position: relative;
  z-index: 10;
`,Ql=u.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1;
  min-width: 0;
`,ed=u(dr)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,td=u.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,nd=u.div`
  font-size: ${s.fontSizes.base};
  font-weight: ${s.fontWeights.semiBold};
  color: ${s.colors.white};
  cursor: pointer;
  display: flex;
  align-items: center;
`,od=u.button`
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
`,rd=u.div`
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
`,id=u.div`
  display: flex;
  gap: 10px;
  margin-bottom: 1rem;
  flex-shrink: 0;
`,sd=u.button`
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
`,ad=u.button`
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
`,cd=u.div`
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
`,ld=u.input`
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
`,dd=u.button`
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
`,ud=u.div`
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
`,pd=u.span`
  background-color: ${s.colors.border};
  color: ${s.colors.white};
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 10px;
  font-weight: ${s.fontWeights.semiBold};
`,fd=u.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow-y: auto;
  flex: 1;
`,hd=u.div`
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
`,gd=u.button`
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
`,md=u.div.attrs({className:"item-actions-hover"})`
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
`,bd=u.form`
  display: flex;
  align-items: center;
  gap: 4px;
  width: 100%;
  height: 100%;
`,wd=u.input`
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
`,xd=u.div`
  text-align: center;
  color: ${s.colors.textDark};
  font-size: ${s.fontSizes.bodySmall};
  margin-top: 2rem;
  font-style: italic;
`,yd=u.div`
  padding: 8px 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
`,kd=u.div`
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
`,_d=u.div`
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
`,Hr=3e4,vd=e=>{try{const t=JSON.parse(e);if(t&&typeof t=="object")return t}catch{try{const t=ge.load(e);if(t&&typeof t=="object")return t}catch{return e}}return e},jd=(e,t,o,r,i)=>new Promise((a,c)=>{if(i()){c(new Error("Aborted"));return}const l=wn();if(!l){c(new Error("Failed to create Ergogen worker"));return}r.add(l);const h=()=>{clearTimeout(d),l.terminate(),r.delete(l)},d=setTimeout(()=>{h(),c(new Error("Compilation timed out"))},Hr);l.onmessage=m=>{const y=m.data;y.type==="error"?(h(),c(new Error(y.error))):y.type==="success"&&(h(),a(y.results))},l.onerror=m=>{h(),c(m)};const g={type:"generate",inputConfig:vd(e),injectionInput:t,requestId:`export-compile-${Date.now()}`,options:{debug:o}};l.postMessage(g)}),$d=(e,t,o)=>new Promise(r=>{if(o()||!e.cases||Object.keys(e.cases).length===0){r(e);return}const i=fr();if(!i){r(e);return}t.add(i);const a=()=>{clearTimeout(c),i.terminate(),t.delete(i)},c=setTimeout(()=>{a(),r(e)},Hr);i.onmessage=l=>{const h=l.data;h.type==="success"?(a(),r(h.results)):h.type==="error"&&(a(),r(e))},i.onerror=()=>{a(),r(e)},i.postMessage({type:"batch_jscad_to_stl",results:e,configVersion:0})}),Cd=async(e,t,o,r,i,a,c)=>{const l=new bn,h=new Set;if(i){for(let _=0;_<e.length;_++){if(c())return;const P=e[_];a(_,e.length,P.name);const R=Ao(h,P.name);l.file(`${R}.yaml`,P.config)}if(t&&t.length>0){if(c())return;un(l,t)}return c()?void 0:(a(e.length,e.length,"Creating ZIP..."),await pn(l,"ergogen-config-all"),{succeededCount:e.length,failedCount:0})}const d=Lr(t),g=e.map(_=>({configRecord:_,folderName:Ao(h,_.name)})),m=new Set,y=new Set;let k=0,j=0,p=0;const v=Math.min(4,navigator.hardwareConcurrency||2),$=async({configRecord:_,folderName:P})=>{if(c())return;y.add(_.name),a(k,e.length,Array.from(y).join(", "));const R=l.folder(P);if(!R){y.delete(_.name),k++,a(k,e.length,Array.from(y).join(", "));return}try{const N=await jd(_.config,d,o,m,c);let I=N;if(r&&N.cases&&Object.keys(N.cases).length>0&&(I=await $d(N,m,c)),c())return;R.file("config.yaml",_.config);const E=R.folder("outputs");E&&Fr(E,_.config,I,o,r),t&&t.length>0&&un(R,t),j++}catch(N){p++,console.error(`Failed to compile config ${_.name}:`,N),R.file("config.yaml",_.config),R.file("error.txt",`Compilation failed: ${N instanceof Error?N.message:String(N)}`)}finally{y.delete(_.name),k++,a(k,e.length,Array.from(y).join(", "))}};try{const _=[...g],P=[],R=async()=>{if(c()||_.length===0)return;const N=_.shift();await $(N),await R()};for(let N=0;N<Math.min(v,_.length);N++)P.push(R());if(await Promise.all(P),c()){m.forEach(N=>N.terminate()),m.clear();return}return a(e.length,e.length,"Creating ZIP..."),await pn(l,"ergogen-export-all"),{succeededCount:j,failedCount:p}}finally{m.forEach(_=>_.terminate()),m.clear()}},Sd=({isOpen:e,configs:t,injections:o,debug:r,stlPreview:i,onClose:a,"data-testid":c})=>{const[l,h]=f.useState(new Set),[d,g]=f.useState(!0),[m,y]=f.useState(!1),[k,j]=f.useState(0),[p,v]=f.useState(""),$=f.useRef(!1);if(f.useEffect(()=>{e&&(h(new Set(t.map(E=>E.id))),y(!1),j(0),v(""),$.current=!1)},[e,t]),!e)return null;const _=E=>{h(E?new Set(t.map(L=>L.id)):new Set)},P=(E,L)=>{const W=new Set(l);L?W.add(E):W.delete(E),h(W)},R=async()=>{if(l.size===0)return;y(!0),j(0),v(""),$.current=!1;const E=t.filter(L=>l.has(L.id));F("bulk_download_started",{selected_configs_count:l.size,only_configs:d});try{const L=await Cd(E,o,r,i,d,(W,A,b)=>{j(W),v(b)},()=>$.current);$.current||(L&&L.succeededCount===0&&L.failedCount>0?F("bulk_download_failed",{selected_configs_count:l.size,failed_configs_count:L.failedCount,only_configs:d,failure_reason:"all_configs_failed"}):L&&L.failedCount>0?F("bulk_download_partial",{selected_configs_count:l.size,failed_configs_count:L.failedCount,only_configs:d}):F("bulk_download_completed",{selected_configs_count:l.size,only_configs:d}))}catch(L){console.error("Error during bulk download:",L),F("bulk_download_failed",{selected_configs_count:l.size,only_configs:d,failure_reason:"export_threw",...L instanceof hr?{error_code:L.code}:{}})}finally{$.current||a()}},N=()=>{m&&!$.current&&F("bulk_download_cancelled",{selected_configs_count:l.size,completed_configs_count:k,only_configs:d}),$.current=!0,a()},I=l.size>0?k/l.size*100:0;return n.jsx(Ed,{"data-testid":c,children:n.jsxs(Id,{"data-testid":c&&`${c}-box`,children:[n.jsx(Pd,{children:"Download Configurations"}),m?n.jsxs(n.Fragment,{children:[n.jsxs(Gd,{children:[n.jsx(Hd,{children:n.jsx(Kd,{style:{width:`${I}%`}})}),n.jsxs(Vd,{children:[n.jsx(qd,{children:p?p.includes(", ")?n.jsxs("div",{children:["Generating:",n.jsx(Jd,{children:p.split(", ").map(E=>n.jsx("li",{children:E},E))})]}):n.jsxs(er,{children:["Generating ",p]}):n.jsx(er,{children:"Preparing..."})}),n.jsxs(Yd,{children:[k," / ",l.size]})]})]}),n.jsx(Qo,{children:n.jsx(Xd,{onClick:N,size:"medium",children:"Cancel"})})]}):n.jsxs(n.Fragment,{children:[n.jsx(zd,{children:t.map(E=>{const L=l.has(E.id);return n.jsx(Rd,{children:n.jsxs(Kr,{htmlFor:`bulk-check-${E.id}`,children:[n.jsx(Ad,{id:`bulk-check-${E.id}`,checked:L,onChange:W=>P(E.id,W.target.checked)}),n.jsx(Nd,{$checked:L}),n.jsx(Dd,{children:E.name})]})},E.id)})}),n.jsxs(Ld,{children:[n.jsx(Zo,{onClick:()=>_(!0),children:"Select All"}),n.jsx(Zo,{onClick:()=>_(!1),children:"Deselect All"})]}),n.jsxs(Wd,{children:[n.jsx(Ud,{children:"Only download configs"}),n.jsxs(Od,{$checked:d,htmlFor:"only-configs-switch",children:[n.jsx(Fd,{type:"checkbox",id:"only-configs-switch",checked:d,onChange:E=>g(E.target.checked)}),n.jsx(Md,{$checked:d}),n.jsx(Bd,{$checked:d})]})]}),!d&&n.jsxs(Td,{children:[n.jsx("span",{className:"material-symbols-outlined",children:"warning"}),n.jsx("span",{children:"Warning: Exporting generated outputs for multiple configurations may take a long time depending on the number of selected configurations, their complexity, and CPU speed."})]}),n.jsxs(Qo,{children:[n.jsx(Vr,{onClick:N,size:"medium",children:"Cancel"}),n.jsxs(fe,{onClick:R,disabled:l.size===0,size:"medium",children:["Download (",l.size,")"]})]})]})]})})},Ed=u.div`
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
`,Id=u.div`
  background-color: ${s.colors.backgroundLight};
  border: 1px solid ${s.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,Pd=u.h2`
  margin: 0 0 1rem 0;
  font-size: ${s.fontSizes.h3};
  color: ${s.colors.text};
`,Ld=u.div`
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
`,zd=u.div`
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
`,Rd=u.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,Dd=u.span`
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
`,Ad=u.input.attrs({type:"checkbox"})`
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;
`,Nd=u.div`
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
`,Wd=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  margin-bottom: 1rem;
`,Ud=u.span`
  color: ${s.colors.text};
  font-size: ${s.fontSizes.base};
  user-select: none;
`,Od=u.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: pointer;
`,Fd=u.input`
  opacity: 0;
  width: 0;
  height: 0;
`,Md=u.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?s.colors.accent:s.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,Bd=u.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?"18px":"2px"};
  width: 16px;
  height: 16px;
  background-color: ${s.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,Td=u.div`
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
`,Gd=u.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 1.5rem;
`,Hd=u.div`
  background-color: ${s.colors.border};
  height: 8px;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 8px;
  width: 100%;
`,Kd=u.div`
  background-color: ${s.colors.accent};
  height: 100%;
  transition: width 0.15s ease-out;
`,Vd=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
`,qd=u.div`
  color: ${s.colors.text};
  max-width: 80%;
`,er=u.span`
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Jd=u.ul`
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
`,Yd=u.span`
  color: ${s.colors.textDark};
  font-weight: ${s.fontWeights.semiBold};
`,Vr=u(fe)`
  background-color: ${s.colors.backgroundLighter};
  color: ${s.colors.textDark};

  &:hover {
    background-color: ${s.colors.buttonHover};
  }
`,Xd=u(Vr)`
  width: 100%;
`;function Zd(){return!!(window.location.hostname==="localhost"||window.location.hostname==="[::1]"||window.location.hostname.match(/^127(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}$/))}function Qd(e,t,o){e.addEventListener("statechange",()=>{var r,i;e.state==="installed"&&(navigator.serviceWorker.controller?(console.log("[SW] New content is available. Will be used when all existing tabs are closed or you reload."),(r=o==null?void 0:o.onUpdate)==null||r.call(o,t)):(console.log("[SW] Content is cached for offline use."),(i=o==null?void 0:o.onSuccess)==null||i.call(o,t)))})}async function qr(e,t){var o;try{const r=await navigator.serviceWorker.register(e);let i=null;const a=c=>{c===null||c===i||(i=c,Qd(c,r,t))};r.addEventListener("updatefound",()=>a(r.installing)),r.waiting&&navigator.serviceWorker.controller?(o=t==null?void 0:t.onUpdate)==null||o.call(t,r):a(r.installing)}catch(r){console.error("[SW] Error during service worker registration:",r)}}async function eu(e,t){try{const o=await fetch(e,{headers:{"Service-Worker":"script"}}),r=o.headers.get("content-type");o.status===404||r!==null&&r.indexOf("javascript")===-1?(await(await navigator.serviceWorker.ready).unregister(),window.location.reload()):await qr(e,t)}catch{console.log("[SW] No internet connection found. App is running in offline mode.")}}function tu(e){!("serviceWorker"in navigator)||new URL("/",window.location.href).origin!==window.location.origin||window.addEventListener("load",()=>{const o="/service-worker.js";Zd()?(eu(o,e),navigator.serviceWorker.ready.then(()=>{console.log("[SW] This web app is being served cache-first by a service worker. See https://cra.link/PWA for more details.")})):qr(o,e)})}const nu=({report:e,onAccept:t,onCancel:o,"data-testid":r})=>n.jsx(ou,{"data-testid":r,children:n.jsxs(ru,{"data-testid":r&&`${r}-box`,children:[n.jsx(iu,{children:"Version Compatibility Warning"}),n.jsx(su,{children:"The shared link was created under a different environment. You may experience compatibility issues."}),n.jsxs(au,{children:[e.guiWarning&&n.jsxs(Zt,{"data-testid":r&&`${r}-gui-warning`,children:[n.jsxs(Qt,{children:["GUI Version Mismatch",n.jsx(en,{"data-testid":"gui-mismatch-badge",children:"Mismatch"})]}),n.jsxs(tn,{children:["The shared link was created with a newer version of the GUI (",n.jsxs("strong",{children:["v",e.guiWarning.shared]}),") than your current version (",n.jsxs("strong",{children:["v",e.guiWarning.current]}),"). Some interface options or features may not function as expected."]})]}),e.ergogenWarning&&n.jsxs(Zt,{"data-testid":r&&`${r}-ergogen-warning`,children:[n.jsxs(Qt,{children:["Ergogen Version Mismatch",n.jsx(en,{"data-testid":"ergogen-mismatch-badge",children:"Mismatch"})]}),n.jsxs(tn,{children:["The shared link was created with a newer version of Ergogen (",n.jsx("strong",{children:e.ergogenWarning.shared}),") than your current version (",n.jsx("strong",{children:e.ergogenWarning.current}),"). Some features or syntax might not be supported."]})]}),e.customErgogenWarning&&n.jsxs(Zt,{"data-testid":r&&`${r}-custom-ergogen-warning`,children:[n.jsxs(Qt,{children:["Custom Ergogen Version Used",n.jsx(en,{"data-testid":"custom-version-badge",children:"Custom"})]}),n.jsxs(tn,{children:["The shared link was created using a custom version of Ergogen:"," ",n.jsx("strong",{children:e.customErgogenWarning.shared}),".",n.jsx("br",{}),"You can investigate the repository used here:",n.jsx("br",{}),n.jsx(cu,{href:e.customErgogenWarning.url,target:"_blank",rel:"noopener noreferrer","data-testid":r&&`${r}-custom-repo-link`,children:e.customErgogenWarning.label})]})]})]}),n.jsxs(lu,{children:[n.jsx(uu,{onClick:o,size:"medium","data-testid":r&&`${r}-cancel`,"aria-label":"Cancel configuration loading",children:"Cancel"}),n.jsx(du,{onClick:t,size:"medium","data-testid":r&&`${r}-accept`,"aria-label":"Accept and load configuration",children:"Accept and Load"})]})]})}),ou=u.div`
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
`,ru=u.div`
  background-color: ${s.colors.backgroundLight};
  border: 1px solid ${s.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 550px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,iu=u.h2`
  margin: 0 0 0.5rem 0;
  font-size: ${s.fontSizes.h3};
  color: ${s.colors.error};
`,su=u.p`
  margin: 0 0 1.5rem 0;
  font-size: ${s.fontSizes.base};
  color: ${s.colors.textDarker};
  line-height: 1.4;
`,au=u.div`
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
`,cu=u.a`
  display: inline-block;
  margin-top: 0.5rem;
  color: ${s.colors.accent};
  text-decoration: underline;
  word-break: break-all;

  &:hover {
    color: ${s.colors.accentSecondary};
  }
`,lu=u.div`
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
`,du=u(fe)`
  background-color: ${s.colors.accent};
  color: ${s.colors.white};

  &:hover {
    background-color: ${s.colors.accentDark};
  }
`,uu=u(fe)`
  background-color: ${s.colors.backgroundLighter};
  color: ${s.colors.textDark};

  &:hover {
    background-color: ${s.colors.buttonHover};
  }
`;let tr=null,nr=!1;const pu=()=>{nr||(tr=Wr(),nr=!0);const e=tr,t=[];let o=null;const r=e!=null&&e.success?e.config:null,[i,a]=f.useState(null);return f.useEffect(()=>{a(r)},[r]),e&&(e.success||(o=e.message,console.error("[App] Failed to load shared configuration from hash",{error:e.error,message:e.message,hashLength:window.location.hash.length})),window.history.replaceState(null,"",window.location.pathname+window.location.search)),n.jsx(js,{initialInjectionInput:t,hashError:o,children:n.jsx(gu,{hasInitialSharedConfig:r!==null,pendingSharedConfig:i})})};function fu(){const[e,t]=f.useState(null),o=new URLSearchParams(window.location.search).has("force_update");if(f.useEffect(()=>{tu({onUpdate:r=>{t(r)}})},[]),o)return()=>{console.log("[SW] Force-update triggered via ?force_update URL parameter."),window.location.reload()};if(e)return()=>{let r;if("serviceWorker"in navigator){let a=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{a||(a=!0,r&&clearTimeout(r),window.location.reload())})}const i=e.waiting;i?(i.postMessage({type:"SKIP_WAITING"}),r=setTimeout(()=>{window.location.reload()},1e3)):window.location.reload()}}function hu(){const[e,t]=f.useState(null),[o,r]=f.useState(!1),[i,a]=f.useState(!1),c=new URLSearchParams(window.location.search).has("force_install");return f.useEffect(()=>{(()=>{const y=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(display-mode: standalone)").matches,k=window.navigator.standalone===!0;a(y||k)})();const g=y=>{y.preventDefault(),t(y),console.log("[PWA] beforeinstallprompt event fired and captured.")},m=()=>{console.log("[PWA] appinstalled event fired."),a(!0),r(!1)};return window.addEventListener("beforeinstallprompt",g),window.addEventListener("appinstalled",m),()=>{window.removeEventListener("beforeinstallprompt",g),window.removeEventListener("appinstalled",m)}},[]),{onInstall:()=>{F("pwa_install_click"),r(!0),e?(e.prompt(),e.userChoice.then(d=>{d.outcome==="accepted"?(console.log("[PWA] User accepted the install prompt"),F("pwa_install_accepted"),a(!0)):(console.log("[PWA] User dismissed the install prompt"),F("pwa_install_dismissed")),r(!1),t(null)})):(console.log("[PWA] Install prompt triggered (deferredPrompt is not available on this device/browser)"),alert('PWA installation is not supported by this browser or is restricted on this device. If you are on iOS/iPadOS, please open this site in Safari and select "Add to Home Screen" from the Share menu.'),r(!1))},isAvailable:!!e||c,isInstalled:i,isInstalling:o}}const gu=({hasInitialSharedConfig:e,pendingSharedConfig:t})=>{var I;const o=ve(),r=o==null?void 0:o.configInput,i=lr(),a=fu(),c=hu(),l=f.useRef(0);l.current=((I=o==null?void 0:o.configs)==null?void 0:I.length)||0,f.useEffect(()=>{F("page_view",{page_path:i.pathname,stored_configs_count:l.current})},[i.pathname]);const h=f.useRef(!1),[d,g]=f.useState(e),{currentConflict:m,processInjectionsWithConflictResolution:y,handleConflictResolution:k,handleConflictCancel:j}=St({setInjectionInput:E=>o==null?void 0:o.setInjectionInput(E),setConfigInput:E=>o==null?void 0:o.loadPreview(E),generateNow:async(E,L,W)=>{o&&await o.generateNow(E,L,W)},getCurrentInjections:()=>(o==null?void 0:o.injectionInput)||[],onComplete:async(E,L)=>{localStorage.setItem("ergogen:injection",JSON.stringify(L)),o==null||o.loadPreview(E)},setError:E=>o==null?void 0:o.setError(E)}),[p,v]=f.useState(null),$=(E,L)=>{const W=$t.version,A=yn("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935");let b=!0,x,U,M;if(E){const D=Oe(W),Y=Oe(E);D&&Y&&!nn(D,Y)&&(b=!1,x={current:W,shared:E})}if(L){if(bi(L)&&L!==A){b=!1;const te=xn(L);M={shared:L,url:te.url,label:te.label}}const D=go(A)||nt(),Y=go(L);if(Y){const te=Oe(D),Z=Oe(Y);te&&Z&&!nn(te,Z)&&(b=!1,U={current:D,shared:Y})}}return{isCompatible:b,guiWarning:x,ergogenWarning:U,customErgogenWarning:M}},_=f.useCallback((E,L)=>{o&&(L!==void 0&&L.length>0?y(L,E).catch(W=>{console.error("[App] Error processing injections:",W),o.setError(`Failed to process injections: ${W instanceof Error?W.message:"Unknown error"}`)}):(o.loadPreview(E),o.generateNow(E,o.injectionInput,{pointsonly:!1})))},[o,y]),P=()=>{var E;p&&(F("shared_config_accepted",{has_injections:!!(p.injections&&p.injections.length>0),injections_count:((E=p.injections)==null?void 0:E.length)||0}),_(p.config,p.injections),v(null))},R=()=>{var E;p&&F("shared_config_declined",{has_injections:!!(p.injections&&p.injections.length>0),injections_count:((E=p.injections)==null?void 0:E.length)||0}),v(null)};f.useEffect(()=>{if(!o||!t||h.current)return;h.current=!0,g(!1);const E=$(t.guiVersion,t.ergogenVersion);E.isCompatible?_(t.config,t.injections):v({config:t.config,injections:t.injections,report:E})},[o,t,_]),f.useEffect(()=>{if(!o)return;const E=()=>{const L=Wr();if(L)if(L.success){const W=L.config,A=$(W.guiVersion,W.ergogenVersion);A.isCompatible?_(W.config,W.injections):v({config:W.config,injections:W.injections,report:A}),window.history.replaceState(null,"",window.location.pathname+window.location.search)}else console.error("[App] Failed to load shared configuration from hash (hashchange)",{error:L.error,message:L.message,hashLength:window.location.hash.length}),o.setError(L.message),window.history.replaceState(null,"",window.location.pathname+window.location.search)};return window.addEventListener("hashchange",E),()=>{window.removeEventListener("hashchange",E)}},[o,_]);const N=d||p!==null||m!==null;return n.jsxs(n.Fragment,{children:[p&&n.jsx(nu,{report:p.report,onAccept:P,onCancel:R,"data-testid":"share-compatibility-dialog"}),m&&n.jsx(vt,{injectionName:m.name,injectionType:m.type,onResolve:k,onCancel:j,"data-testid":"conflict-dialog"}),(o==null?void 0:o.isBulkDownloadOpen)&&n.jsx(Sd,{isOpen:o.isBulkDownloadOpen,configs:o.configs,injections:o.injectionInput,debug:o.debug,stlPreview:o.stlPreview,onClose:()=>o.setIsBulkDownloadOpen(!1),"data-testid":"bulk-download-dialog"}),n.jsx(Ll,{onUpdate:a}),n.jsx(Ol,{visible:(o==null?void 0:o.isGenerating)??!1,"data-testid":"loading-bar"}),n.jsx(Ml,{}),n.jsx(Jl,{isOpen:(o==null?void 0:o.showSideNav)??!1,onClose:()=>o==null?void 0:o.setShowSideNav(!1),"data-testid":"side-navigation"}),n.jsx(mu,{children:n.jsxs(ci,{children:[n.jsx(Nt,{path:"/",element:r?n.jsx(kc,{pwaState:c}):N?null:n.jsx(ho,{to:{pathname:"/new",search:i.search},replace:!0})}),n.jsx(Nt,{path:"/new",element:n.jsx(dl,{})}),n.jsx(Nt,{path:"*",element:n.jsx(ho,{to:"/",replace:!0})})]})}),(o==null?void 0:o.currentConflict)&&n.jsx(vt,{injectionName:o.currentConflict.name,injectionType:o.currentConflict.type,onResolve:o.handleConflictResolution,onCancel:o.handleConflictCancel,"data-testid":"conflict-resolution-dialog"})]})},mu=u.div`
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  overflow: auto;
`;let or=!1;const bu=e=>{or||(e.editor.defineTheme("ergogen-theme",{base:"vs-dark",inherit:!0,rules:[],colors:{"editor.background":s.colors.backgroundLight}}),or=!0)};xr();const wu=u.div`
  display: flex;
  flex-direction: column;
  color: #ffffff;
  height: 100%;
  width: 100%;
  font-family: 'Roboto', sans-serif;
`,xu=li`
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
`;ur.config({paths:{vs:"/monaco/vs"}});ur.init().then(e=>{bu(e);const t=document.getElementById("root");di.createRoot(t).render(n.jsx(cr.StrictMode,{children:n.jsx(ui,{basename:("/".startsWith("."),"/"),children:n.jsxs(wu,{children:[n.jsx(xu,{}),n.jsx(pu,{})]})})}))});export{xt as a,s as t};
