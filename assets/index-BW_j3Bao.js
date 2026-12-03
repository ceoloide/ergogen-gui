const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/PcbPreview-BcTmwr0-.js","assets/vendor-CCPy0fnL.js","assets/StlPreview-BjK3krzh.js","assets/three-BvQpXqwP.js","assets/js-yaml-DW8Bub87.js","assets/jszip-CKn-oq_Y.js"])))=>i.map(i=>d[i]);
var ei=Object.defineProperty;var ti=(e,t,r)=>t in e?ei(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var Ke=(e,t,r)=>ti(e,typeof t!="symbol"?t+"":t,r);import{f as Xe,r as h,h as po,i as rr,j as n,k as ir,y as u,O as jt,p as sr,l as ni,m as oi,n as ar,o as cr,q as ri,t as ii,v as mn,w as lr,L as dr,x as si,z as Nt,N as ho,A as ai,B as ur,e as ci,C as li}from"./vendor-CCPy0fnL.js";import{j as ge}from"./js-yaml-DW8Bub87.js";import{J as wn}from"./jszip-CKn-oq_Y.js";import{_ as pr}from"./three-BvQpXqwP.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&o(c)}).observe(document,{childList:!0,subtree:!0});function r(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(s){if(s.ep)return;s.ep=!0;const a=r(s);fetch(s.href,a)}})();const bn=()=>{if(typeof window>"u"||!("Worker"in window))return null;try{return new Worker(new URL("/assets/ergogen.worker-B_vgI66D.js",import.meta.url),{type:"module"})}catch(e){return console.error("Failed to create worker:",e),null}},hr=()=>{if(typeof window>"u"||!("Worker"in window))return null;try{return new Worker(new URL("/assets/jscad.worker-C8nLBdOi.js",import.meta.url),{type:"module"})}catch(e){return console.error("Failed to create JSCAD worker:",e),null}},di="0.19.17",$t={version:di},Qe={GENERATION_WORKER_FAILED:{kind:"app",message:"The generation worker failed to load or threw an uncaught error.",fix:"Reload the page. If the error comes back, report it with this console output."},STL_WORKER_FAILED:{kind:"app",message:"The STL conversion worker failed to load or threw an uncaught error.",fix:"Reload the page. If the error comes back, turn off STL Preview in the settings and report the error with this console output."},STL_PREVIEW_FAILED:{kind:"app",message:"The 3D preview of a case failed to render.",fix:"Check that the browser has WebGL turned on. If the error comes back, turn off STL Preview in the settings and report the error with this console output."},CONFIG_INVALID:{kind:"config",message:"Ergogen could not generate the configuration.",fix:"Correct the configuration as the error under the editor says, then generate again."},INJECTION_INVALID:{kind:"config",message:"A custom footprint, template, or outline could not be loaded.",fix:"Correct or delete the custom footprint, template, or outline that the error names, then generate again."},UNCLASSIFIED:{kind:"app",message:"The app caught an error that has no diagnostic code.",fix:"Report the error with this console output, so that a maintainer can give it a code."}};class fr extends Error{constructor(r,o){super(Qe[r].message,o);Ke(this,"code");this.name="DiagnosticError",this.code=r}}const ui="https://github.com/ceoloide/ergogen-gui/blob/main/docs/diagnostics.md",pi=".agents/skills/ergogen-gui-diagnostics/SKILL.md",hi=e=>e.toLowerCase(),fi=(e,t,r)=>{const o=Qe[e],s=hi(e);return[`${e}: ${o.message}`,...r===o.message?[]:[`Error: ${r}`],`Location: ${t}`,`Fix: ${o.fix}`,`Docs: ${ui}#${s}`,`Agents: ${pi}#${s}`].join(`
`)},xn=e=>{const t=`v${Xe.version}`,r=Xe.version,o=Xe.repository,s=o.startsWith("github:")?o.replace("github:","https://github.com/"):o.replace(/^git\+/,"").replace(/\.git$/,"");if(!e)return{label:t,url:s,displayText:r,isCustom:!1,isHash:!1,isTag:!1};if(e.includes("@")){const S=e.split("@"),_=S[1]||e;return{label:e,url:e.startsWith("ergogen@")?`${s}/releases/tag/v${_}`:`https://www.npmjs.com/package/${S[0]}`,displayText:_,isCustom:!0,isHash:!1,isTag:!0}}const a=e.startsWith("github:")?e.slice(7):e,[c,l]=a.split("#"),f=c==="ergogen/ergogen",d=`https://github.com/${c}`;if(f){if(!l)return{label:"latest",url:d,displayText:r,isCustom:!1,isHash:!1,isTag:!1};const S=l.length===40&&/^[0-9a-fA-F]{40}$/.test(l),_=S?t:l,p=S?`${d}/commit/${l}`:`${d}/tree/${l}`;return{label:l,url:p,displayText:_,isCustom:!0,isHash:S,isTag:!S}}if(!l)return{label:a,url:d,displayText:r,isCustom:!0,isHash:!1,isTag:!1};const g=l.length===40&&/^[0-9a-fA-F]{40}$/.test(l),m=g?t:l,b=g?`${d}/commit/${l}`:`${d}/tree/${l}`;return{label:a,url:b,displayText:m,isCustom:!0,isHash:g,isTag:!g}},yn=e=>{if(e.includes("@")){const s=e.split("@"),a=s[1]||e,c=s[0];return`github:${c==="ergogen"?"ergogen/ergogen":c}#v${a}`}const t=e.startsWith("github:")?e.slice(7):e,[r,o]=t.split("#");return o?`github:${r}#${o}`:`github:${r}#v${Xe.version}`},Ue=e=>{const r=e.replace(/^v/,"").match(/^(\d+)\.(\d+)\.(\d+)/);return r?[Number(r[1]),Number(r[2]),Number(r[3])]:null},nn=(e,t)=>{for(let r=0;r<3;r++){if(e[r]>t[r])return!0;if(e[r]<t[r])return!1}return!0},fo=e=>{const t=e.match(/(?:^|#|@|v)(\d+\.\d+\.\d+)/);return t?t[1]:null},gi=e=>{const t=e.startsWith("github:")?e.slice(7):e,[r]=t.split("#");return!e.startsWith("github:")&&!e.includes("/")?!1:r!=="ergogen/ergogen"},gr=()=>{if(typeof window>"u")return!1;const e=window.navigator;return typeof window.matchMedia=="function"&&window.matchMedia("(display-mode: standalone)").matches||e.standalone===!0},mr=e=>{if(typeof window>"u")return!0;if(window.__FORCE_ANALYTICS__===!0||e.startsWith("G-TEST"))return!1;const t=window.location.hostname;return!!(t==="localhost"||t==="127.0.0.1"||t==="[::1]"||t.endsWith(".localhost"))},mi=()=>{if(typeof document>"u"||!document.cookie)return;const e=document.cookie.split(";");for(const t of e){const r=t.indexOf("="),o=(r>-1?t.substring(0,r):t).trim();if(o.startsWith("_ga")){document.cookie=`${o}=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`;const a=window.location.hostname.split(".");for(;a.length>0;){const c=a.join(".");document.cookie=`${o}=; Path=/; Domain=.${c}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,document.cookie=`${o}=; Path=/; Domain=${c}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,a.shift()}}}},wi=()=>{if(!(typeof indexedDB>"u"))try{indexedDB.deleteDatabase("workbox-background-sync")}catch{}},wr=()=>typeof window>"u"||!window.location?void 0:`${window.location.origin&&window.location.origin!=="null"?window.location.origin:`${window.location.protocol||"https:"}//${window.location.hostname||"localhost"}`}${window.location.pathname||"/"}`,mt=()=>{if(typeof document>"u"||!document.referrer)return{};let e;try{e=new URL(document.referrer)}catch{return{}}return{page_referrer:e.origin===window.location.origin?`${e.origin}${e.pathname}`:document.referrer}},br="ergogen:consent:sendUsageMetrics",bi="ergogen:config:sendUsageMetrics",xi="ergogen:settings";let bt;const go=e=>{const t=localStorage.getItem(e);if(t!==null)try{const r=JSON.parse(t);return typeof r=="boolean"?r:void 0}catch{return}},yi=()=>{const e=localStorage.getItem(xi);if(e!==null)try{const t=JSON.parse(e);return t&&typeof t=="object"&&typeof t.sendUsageMetrics=="boolean"?t.sendUsageMetrics:void 0}catch{return}},Ct=()=>{if(typeof window>"u")return!1;if(bt!==void 0)return bt;try{const e=go(br);if(e!==void 0)return e;if(go(bi)===!1||yi()===!1)return!1}catch{return!1}return!gr()},ki=e=>{try{localStorage.setItem(br,JSON.stringify(e)),bt=void 0}catch{bt=e}};let qe=!1;const xr=()=>{var s;if(typeof window>"u")return;const e=Ct(),t="G-46F2L343EK",r=mr(t),o=document.getElementById("gtag-script");if(o||(qe=!1),e&&t&&!r){delete window["ga-disable-"+t];const a=window,c={send_page_view:!1,allow_google_signals:!1,allow_ad_personalization_signals:!1},l=()=>{var f;return(f=a.gtag)==null?void 0:f.call(a,"set",{page_location:wr(),...mt()})};if(o)qe&&(l(),(s=a.gtag)==null||s.call(a,"config",t,{...c,...mt()}),qe=!1);else{const f=document.createElement("script");f.async=!0,f.src=`https://www.googletagmanager.com/gtag/js?id=${t}`,f.id="gtag-script",document.head.appendChild(f);const d=a.dataLayer||[];a.dataLayer=d,a.gtag=function(){d.push(arguments)},a.gtag("js",new Date),l(),a.gtag("config",t,{...c,...mt()}),qe=!1}Ei()}else window["ga-disable-"+t]=!0,o&&(qe=!0),mi(),wi(),Ii()},_i=new Set(["yaml","yml","json","zip","ekb"]),vi=e=>{const t=e.lastIndexOf("."),r=t>=0?e.slice(t+1).toLowerCase():"";return _i.has(r)?r:"other"},ji=new Set(["footprint","outline","template"]),yr=e=>ji.has(e)?e:"other",$i=100,Ci=/^at\s|^[^\s@]*@\S+:\d+:\d+$/,Si=e=>{if(!e.stack)return;const t=String(e),o=(e.stack.startsWith(t)?e.stack.slice(t.length):e.stack).split(`
`).map(s=>s.trim()).filter(s=>Ci.test(s));return o.length>0?o.join(" ").slice(0,$i):void 0},F=(e,t)=>{if(Ct()&&!mr("G-46F2L343EK")&&window.gtag){const o={page_location:wr(),...mt()};window.gtag("set",o),window.gtag("event",e,{...o,gui_version:$t.version,ergogen_version:yn("github:ceoloide/ergogen#v4.3.0"),is_pwa:gr(),...t})}},xt=(e,t,r,o="UNCLASSIFIED")=>{const s=e instanceof Error?e.message:e,a=e instanceof fr?e.code:o;console.error(fi(a,r,s)),F("exception",{description:`[${r}] ${a}`,fatal:t,error_stack:e instanceof Error?Si(e):void 0,error_code:a,error_kind:Qe[a].kind,error_location:r})};let yt=!1;const kr=e=>{xt(e.error||e.message,!1,"unhandled_error")},_r=e=>{xt(e.reason||"Unhandled Promise Rejection",!1,"unhandled_rejection")},Ei=()=>{typeof window>"u"||yt||(window.addEventListener("error",kr),window.addEventListener("unhandledrejection",_r),yt=!0)},Ii=()=>{typeof window>"u"||yt&&(window.removeEventListener("error",kr),window.removeEventListener("unhandledrejection",_r),yt=!1)};function Pi(e){function t(d,g){return d>>>g|d<<32-g}const r=[],o=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],s=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],a=unescape(encodeURIComponent(e));for(let d=0;d<a.length;d++){const g=a.charCodeAt(d);r[d>>2]|=g<<24-d%4*8}const c=a.length;r[c>>2]|=128<<24-c%4*8;const l=(c+8>>6)+1;r[l*16-1]=c*8;for(let d=0;d<l;d++){const g=[];for(let P=0;P<16;P++)g[P]=r[d*16+P]||0;for(let P=16;P<64;P++){const D=t(g[P-15],7)^t(g[P-15],18)^g[P-15]>>>3,A=t(g[P-2],17)^t(g[P-2],19)^g[P-2]>>>10;g[P]=g[P-16]+D+g[P-7]+A|0}let m=o[0],b=o[1],S=o[2],_=o[3],p=o[4],v=o[5],j=o[6],$=o[7];for(let P=0;P<64;P++){const D=t(p,6)^t(p,11)^t(p,25),A=p&v^~p&j,L=$+D+A+s[P]+g[P]|0,I=t(m,2)^t(m,13)^t(m,22),z=m&b^m&S^b&S,W=I+z|0;$=j,j=v,v=p,p=_+L|0,_=S,S=b,b=m,m=L+W|0}o[0]=o[0]+m|0,o[1]=o[1]+b|0,o[2]=o[2]+S|0,o[3]=o[3]+_|0,o[4]=o[4]+p|0,o[5]=o[5]+v|0,o[6]=o[6]+j|0,o[7]=o[7]+$|0}let f="";for(let d=0;d<8;d++){const g=o[d];f+=(g>>>24&255).toString(16).padStart(2,"0"),f+=(g>>>16&255).toString(16).padStart(2,"0"),f+=(g>>>8&255).toString(16).padStart(2,"0"),f+=(g&255).toString(16).padStart(2,"0")}return f}function on(e,t){if(!e||typeof e!="object")return!1;const r=e;for(const o of t)if(r[o]===!0)return!0;for(const o of Object.keys(r))if(on(r[o],t))return!0;return!1}const Wt=e=>Math.round((e+Number.EPSILON)*100)/100,mo=e=>{if(!e||typeof e!="object")return;const t=e.meta;if(!t||typeof t!="object")return;const r=t.zone;if(r){if(typeof r=="object"&&r!==null)return r.name;if(typeof r=="string")return r}};function Li(e,t,r,o){const s=ge.load(e)||{},a=ge.load(t)||{},c=s.outlines||{},l=Object.keys(c),f=l.filter(B=>!B.startsWith("_")).length,d=l.length,g=Object.keys(s.pcbs||{}).length,m=Object.keys(s.cases||{}).length,b=on(s.pcbs,["reversible","reverse"]),S=on(s.points,["mirror"]),_=s.meta||{},p=_.name??"no_name",v=_.author??"no_author",j=s.points||{},$=Object.keys(j.zones||{}).length,P=j.zones||{},A=Object.keys(P).filter(B=>{const T=P[B];return T&&typeof T=="object"&&("columns"in T||"rows"in T)}),L=A.length,I=L>0;let z="",W="",w="",E=0;const k=Object.keys(a);if(I){const B=[...A].sort(),T=[],U=[],V=[];for(const te of B){const K=P[te],y=Object.keys((K==null?void 0:K.columns)||{}),G=Object.keys((K==null?void 0:K.rows)||{}),X=(K==null?void 0:K.mirror)===!0||typeof(K==null?void 0:K.mirror)=="object"&&(K==null?void 0:K.mirror)!==null,re=j.mirror===!0||typeof j.mirror=="object"&&j.mirror!==null,q=X||re;let ie=k.filter(Me=>{const me=a[Me];if(mo(me)!==te)return!1;if(me&&typeof me=="object"){const we=me.meta;if(we&&typeof we=="object"&&we.mirrored===!0)return!1}return!Me.startsWith("mirror_")}).length;q&&(ie*=2),T.push(y.length),U.push(G.length),V.push(ie),E+=ie}z=T.join(","),W=U.join(","),w=V.join(",")}const O=k.map(B=>{const T=a[B],U=mo(T),te=(U?A.includes(U):!1)?"K":"A",K=Wt((T==null?void 0:T.x)??0),y=Wt((T==null?void 0:T.y)??0),G=Wt((T==null?void 0:T.r)??0);return{name:B,type:te,x:K,y,r:G}});O.sort((B,T)=>B.x!==T.x?B.x-T.x:B.y!==T.y?B.y-T.y:B.r!==T.r?B.r-T.r:B.name.localeCompare(T.name));const M=O.map(B=>`${B.type}${B.x.toString()};${B.y.toString()};${B.r.toString()}`).join("|"),N=`${p}|${v}|${M}`,ee=Pi(N).substring(0,12),Z=!S&&b?E*2:E;return{total_generation_time_ms:r,count_outlines:f,count_raw_outlines:d,count_pcbs:g,count_cases:m,is_reversible:b,is_mirrored:S,count_zones:$,matrix_zones:L,has_matrix:I,matrix_col_counts:z,matrix_row_counts:W,matrix_key_counts:w,matrix_keys:E,keyboard_keys:Z,config_id:ee,previous_config_id:o}}const Oe=e=>Array.isArray(e)&&e.length===3&&typeof e[0]=="string"&&typeof e[1]=="string"&&typeof e[2]=="string",vr=(e,t,r)=>!r||r.length===0?{hasConflict:!1}:r.some(s=>Oe(s)&&s[0]===e&&s[1]===t)?{hasConflict:!0,conflictingName:t}:{hasConflict:!1},zi=(e,t)=>{if(!t||t.length===0)return[];const r=[];for(const o of e){if(!Oe(o))continue;const[s,a]=o,c=vr(s,a,t);c.hasConflict&&r.push({injection:o,conflict:c})}return r},jr=(e,t,r)=>{if(!r||r.length===0)return t;const o=new Set(r.filter(c=>Oe(c)&&c[0]===e).map(c=>c[1]));let s=1,a=`${t}_${s}`;for(;o.has(a);)s++,a=`${t}_${s}`;return a},Ut=(e,t,r)=>{const o=t?[...t]:[];for(const s of e){if(!Oe(s)){console.warn("[mergeInjectionArraysWithResolution] Skipping invalid injection format:",s);continue}const[a,c,l]=s;if(!vr(a,c,o).hasConflict)o.push([a,c,l]);else{if(r==="skip")continue;if(r==="overwrite"){const d=o.findIndex(g=>Oe(g)&&g[0]===a&&g[1]===c);d!==-1&&(o[d]=[a,c,l])}else if(r==="keep-both"){const d=jr(a,c,o);o.push([a,d,l])}}}return o},St=e=>{const[t,r]=h.useState([]),o=t.length>0?t[0]:null,[s,a]=h.useState(null),[c,l]=h.useState(null),[f,d]=h.useState(null),g=h.useCallback(async(_,p,v=null,j)=>{var I,z,W;const $=j||e.getCurrentInjections();if(_.length===0){e.setInjectionInput($),e.setConfigInput(p),await e.generateNow(p,$,{pointsonly:!1}),await((I=e.onComplete)==null?void 0:I.call(e,p,$));return}const P=_.filter(w=>Oe(w)?!0:(console.warn("[useInjectionConflictResolution] Skipping invalid injection format:",w),!1));if(P.length===0){e.setInjectionInput($),e.setConfigInput(p),await e.generateNow(p,$,{pointsonly:!1}),await((z=e.onComplete)==null?void 0:z.call(e,p,$));return}const D=zi(P,$);if(D.length>0&&!v){const w=D.map(E=>({injection:E.injection,conflict:E.conflict}));F("conflict_encountered",{conflict_count:D.length}),r(w),a(P),l(p),d($);return}const L=Ut(P,$,v||"skip");e.setInjectionInput(L),e.setConfigInput(p),await e.generateNow(p,L,{pointsonly:!1}),await((W=e.onComplete)==null?void 0:W.call(e,p,L))},[e]),m=h.useCallback(async(_,p)=>{var v,j;if(!(!s||!c||t.length===0))if(p){F("conflict_resolved",{strategy:_,apply_to_all:!0,remaining_count:t.length});const $=Ut(s,f||e.getCurrentInjections(),_);e.setInjectionInput($),e.setConfigInput(c),await e.generateNow(c,$,{pointsonly:!1}),await((v=e.onComplete)==null?void 0:v.call(e,c,$)),r([]),a(null),l(null),d(null)}else{F("conflict_resolved",{strategy:_,apply_to_all:!1,remaining_count:t.length});const $=t[0],[P,D]=$.injection,A=$.injection,L=t.slice(1);r(L);let I=[...f||e.getCurrentInjections()],z=[...s||[]];if(_==="overwrite")I=I.filter(W=>!(W[0]===P&&W[1]===D));else if(_==="skip")z=z.filter(W=>!(W[0]===P&&W[1]===D&&W[2]===A[2]));else if(_==="keep-both"){const W=jr(P,D,I),w=[P,W,A[2]];I=[...I,w],z=z.filter(E=>!(E[0]===P&&E[1]===D&&E[2]===A[2]))}if(d(I),a(z),L.length===0){const W=Ut(z,I,"skip");e.setInjectionInput(W),e.setConfigInput(c),await e.generateNow(c,W,{pointsonly:!1}),await((j=e.onComplete)==null?void 0:j.call(e,c,W)),a(null),l(null),d(null)}}},[s,c,f,t,e]),b=h.useCallback(()=>{var _;F("conflict_cancelled",{remaining_count:t.length}),r([]),a(null),l(null),d(null),(_=e.setError)==null||_.call(e,"Loading cancelled by user")},[e,t.length]);return{currentConflict:h.useMemo(()=>o?{name:o.injection[1],type:o.injection[0]}:null,[o]),processInjectionsWithConflictResolution:g,handleConflictResolution:m,handleConflictCancel:b}},Ri={templates:"4.3.0",outlines:"4.3.0"},nt=()=>Xe.version,wo=e=>{const t=e.split("-")[0].replace(/^v/,"").split(".");for(;t.length<3;)t.push("0");return t.length>3||!t.every(r=>/^\d+$/.test(r))?null:[Number(t[0]),Number(t[1]),Number(t[2])]},Di=(e,t)=>{const r=wo(e),o=wo(t);if(!r||!o)return!1;const[s,a,c]=r,[l,f,d]=o;return s===l&&(a>f||a===f&&c>=d)},Ai=(e,t)=>{const r=Ue(t),o=Ue(Ri[e]);return r!==null&&o!==null?nn(r,o):!1},Ni=()=>({templates:"",outlines:""}),ue=e=>{if(typeof window<"u"&&window.location)try{const o=new URLSearchParams(window.location.search).get(`ff_${e}`);if(o==="true")return!0;if(o==="false")return!1}catch(r){console.warn("[FeatureFlags] Failed to check URL query parameters:",r)}const t=Ni()[e];return t==="true"?!0:t==="false"?!1:Ai(e,nt())},Wi=50*1024*1024,Ui=10*1024*1024,Ot=(e,t)=>{const r=`${t}/`;let o=e;return o.startsWith(r)&&(o=o.substring(r.length)),o=o.replace(/\.js$/,""),o},Oi=e=>{let t=e.file("config.yaml")||e.file("config.yml");if(!t){const r=e.file(/^config\.(yaml|yml)$/i);r&&r.length>0&&(t=r[0])}if(!t)throw new Error("The archive is missing a config.yaml file in the root directory.");return t},rn=(e,t)=>{if(t&&e>Wi)throw new Error(`File exceeds the maximum size limit of 50MB for archives (current size: ${(e/(1024*1024)).toFixed(1)}MB).`);if(!t&&e>Ui)throw new Error(`File exceeds the maximum size limit of 10MB for text files (current size: ${(e/(1024*1024)).toFixed(1)}MB).`)},$r=(e,t,r)=>{const o=[];return e.forEach(s=>o.push(["footprint",s.name,s.content])),t.forEach(s=>o.push(["outline",s.name,s.content])),r.forEach(s=>o.push(["template",s.name,s.content])),o},Fi=async e=>{let t;try{t=await wn.loadAsync(e)}catch{throw new Error("The file appears to be corrupted. Please verify the file and try again.")}const o=await Oi(t).async("string"),s=[],a=[];return t.forEach((c,l)=>{if(!(l.dir||!c.endsWith(".js"))){if(c.startsWith("footprints/")){const f=l.async("string").then(d=>{const g=Ot(c,"footprints");s.push({type:"footprint",name:g,content:d})});a.push(f)}else if(c.startsWith("outlines/")&&ue("outlines")){const f=l.async("string").then(d=>{const g=Ot(c,"outlines");s.push({type:"outline",name:g,content:d})});a.push(f)}else if(c.startsWith("templates/")&&ue("templates")){const f=l.async("string").then(d=>{const g=Ot(c,"templates");s.push({type:"template",name:g,content:d})});a.push(f)}}}),await Promise.all(a),{config:o,injections:s}},Mi=40,Bi=3;class se extends Error{constructor(t){super(t),this.name="RateLimitError"}}const Ti=/^[A-Z][a-z]{2}, \d{2} [A-Z][a-z]{2} \d{4} \d{2}:\d{2}:\d{2} GMT$/,Gi=e=>{const t=(e==null?void 0:e.trim())??"";let r;if(/^\d+$/.test(t))r=Number(t);else if(Ti.test(t))r=Math.ceil((Date.parse(t)-Date.now())/1e3);else return null;return r>0?r:null},Hi=e=>{const[t,r]=e<60?[e,"second"]:e<3600?[Math.ceil(e/60),"minute"]:[Math.ceil(e/3600),"hour"];return`${t} ${r}${t===1?"":"s"}`},et=(e,t)=>{const r=Gi(t.headers.get("Retry-After")),o=r===null?"":` ${Hi(r)}`;return`Too many requests to ${e}. Please wait${o} and try again.`};class tt extends Error{constructor(t){super(t),this.name="NotFoundError"}}const Cr=/^https?:\/\//i,Vi=/^[a-zA-Z0-9-]+\/[a-zA-Z0-9_.-]+$/,Et=e=>{const t=e.trim();return Vi.test(t)?new URL(`https://github.com/${t}`):new URL(Cr.test(t)?t:`https://${t}`)};class Ki{constructor(){Ke(this,"providersByHostname",new Map);Ke(this,"otherHostsProvider",null)}register(t,r=[]){r.length===0&&(this.otherHostsProvider=t);for(const o of r)this.providersByHostname.set(o,t)}resolveHostname(t){return this.providersByHostname.get(t)??null}resolve(t){let r;try{r=Et(t).hostname}catch{return null}return this.resolveHostname(r)??(Cr.test(t.trim())?this.otherHostsProvider:null)}}const Fe=new Ki,qi=e=>{const t=[],r=e.split(`
`);let o={};for(const s of r){const a=s.trim();if(a.startsWith("[submodule"))o.path&&o.url&&t.push({path:o.path,url:o.url}),o={};else{const c=a.indexOf("=");if(c!==-1){const l=a.substring(0,c).trim(),f=a.substring(c+1).trim();l==="path"?o.path=f:l==="url"&&(o.url=f)}}}return o.path&&o.url&&t.push({path:o.path,url:o.url}),t},bo=e=>/^[A-Za-z0-9_.-]+$/.test(e)&&e!=="."&&e!=="..",Sr=e=>{if(e.length!==2)return null;const[t,r]=e,o=r.replace(/\.git$/,"");return!bo(t)||!bo(o)?null:{owner:t,repo:o}},Ji=e=>e.startsWith("ssh://")||!e.includes("://")&&/^[^/]*:/.test(e),Yi=/^ssh:\/\/[\w.-]+@([^/:]+)(?::\d+)?\/(.*)$/,Xi=/^[\w.-]+@([^/:]+):(.*)$/,Zi=(e,t)=>{const o=(t.startsWith("ssh://")?Yi:Xi).exec(t);if(!o)return null;const[,s,a]=o,c=Sr(a.replace(/\/$/,"").split("/"));if(!c)return null;const l=s.toLowerCase(),f=Fe.resolveHostname(l);return f instanceof ot?{provider:f,host:void 0,...c}:e.host&&new URL(e.host).hostname===l?{...e,...c}:null},Qi=(e,t)=>{if(Ji(t))return Zi(e,t);if(!t.startsWith("./")&&!t.startsWith("../")){const a=Fe.resolve(t);if(!(a instanceof ot))return null;try{const{owner:c,repo:l,host:f}=a.parseUrl(t);return{provider:a,owner:c,repo:l,host:f}}catch{return null}}const r=[e.owner,e.repo];let o=t.endsWith("/")?t.slice(0,-1):t;for(;o.startsWith("./")||o.startsWith("../");)if(o.startsWith("./"))o=o.slice(2);else{if(r.pop()===void 0)return null;o=o.slice(3)}r.push(...o.split("/"));const s=Sr(r);return s&&{...e,...s}};class ot{async fetchConfig(t){const r=this.parseUrl(t),{owner:o,repo:s,branch:a,filePath:c,isRepoRoot:l}=r,f=r.host;console.log(`[GitHub] Starting fetch of ${o}/${s}`);const d=[],g=[],m=[],b=new Map,S=async(p,v,j,$,P)=>{try{const D=await this.fetchFileContent(o,s,".gitmodules",v,f),A=qi(D);for(const L of A)if(L.path.includes(j)||L.path.includes($)&&ue("outlines")||L.path.includes(P)&&ue("templates")){const I=L.path.includes($),z=L.path.includes(P),W=I?$:z?P:j,w=I?g:z?m:d,E=L.path.substring(L.path.indexOf(W)+W.length+1),k=Qi({provider:this,owner:o,repo:s,host:f},L.url);if(!k){console.warn(`Skipped submodule ${L.path}: the app cannot read its URL`);continue}const O=B=>k.provider.fetchFootprintsFromDirectory(k.owner,k.repo,"",B,[".js"],k.host),M=b.get(L.path);let N=[],H="the listing of its folder gives no pinned commit";if(M)try{N=await O(M),H=`no file loaded at its pinned commit ${M}`}catch(B){if(B instanceof se)throw B;H=B instanceof tt?`its repository has no commit ${M}`:`the read at its pinned commit ${M} failed with ${B}`}let ee="";if(N.length)ee=`at its pinned commit ${M}`;else for(const B of["main","master"])try{N=await O(B),ee=`from its branch ${B}, because ${H}`;break}catch(T){if(T instanceof se)throw T;if(!(T instanceof tt)||B==="master"){console.warn(`Failed to fetch submodule footprints of ${L.path}`);break}}ee&&console.log(`[GitHub] Read submodule ${L.path} ${ee}`);const Z=N.map(B=>({name:E?`${E}/${B.name}`:B.name,content:B.content}));w.push(...Z)}}catch(D){if(D instanceof se)throw D}};if(!l){if(!c)throw new Error("Invalid URL. File path not specified.");const p=await this.fetchFileContent(o,s,c,a,f);rn(p.length,!1);const v=c.split("/").pop()||"";if(!(v==="config.yaml"||v==="config.yml"))return{config:p,footprints:[],outlines:[],templates:[],configPath:v};const $=c.substring(0,c.lastIndexOf("/")),P=$?`${$}/footprints`:"footprints",D=$?`${$}/outlines`:"outlines",A=$?`${$}/templates`:"templates";try{const L=await this.fetchFootprintsFromDirectory(o,s,P,a,[".js"],f,b);d.push(...L)}catch(L){if(L instanceof se)throw L}if(ue("outlines"))try{const L=await this.fetchFootprintsFromDirectory(o,s,D,a,[".js",".svg"],f,b);g.push(...L)}catch(L){if(L instanceof se)throw L}if(ue("templates"))try{const L=await this.fetchFootprintsFromDirectory(o,s,A,a,[".js"],f,b);m.push(...L)}catch(L){if(L instanceof se)throw L}return await S($,a,P,D,A),{config:p,footprints:d,outlines:g,templates:m,configPath:v}}const _=async p=>{let v="",j="",$=!0;try{v=await this.fetchFileContent(o,s,"config.yaml",p,f),j=""}catch(L){if(L instanceof se)throw L;try{v=await this.fetchFileContent(o,s,"config.yml",p,f),j=""}catch(I){if(I instanceof se)throw I;try{v=await this.fetchFileContent(o,s,"ergogen/config.yaml",p,f),j="ergogen"}catch(z){if(z instanceof se)throw z;try{v=await this.fetchFileContent(o,s,"ergogen/config.yml",p,f),j="ergogen"}catch(W){if(W instanceof se)throw W;const{configYamls:w,anyYamls:E}=await this.bfsForYamlFiles(o,s,p,f);if(w.length>0){const k=w[0];v=await this.fetchFileContent(o,s,k,p,f),j=k.includes("/")?k.substring(0,k.lastIndexOf("/")):""}else if(E.length>0){const k=E[0];v=await this.fetchFileContent(o,s,k,p,f),j=k.includes("/")?k.substring(0,k.lastIndexOf("/")):"",$=!1}else throw new Error("No YAML configuration files found in repository")}}}}if(rn(v.length,!1),!$)return{config:v,footprints:[],outlines:[],templates:[],configPath:j};const P=j?`${j}/footprints`:"footprints",D=j?`${j}/outlines`:"outlines",A=j?`${j}/templates`:"templates";try{const L=await this.fetchFootprintsFromDirectory(o,s,P,p,[".js"],f,b);d.push(...L)}catch(L){if(L instanceof se)throw L}if(ue("outlines"))try{const L=await this.fetchFootprintsFromDirectory(o,s,D,p,[".js",".svg"],f,b);g.push(...L)}catch(L){if(L instanceof se)throw L}if(ue("templates"))try{const L=await this.fetchFootprintsFromDirectory(o,s,A,p,[".js"],f,b);m.push(...L)}catch(L){if(L instanceof se)throw L}return await S(j,p,P,D,A),{config:v,footprints:d,outlines:g,templates:m,configPath:j}};if(a!=="main")return await _(a);try{return await _("main")}catch(p){if(p instanceof se)throw p;return await _("master")}}async fetchFootprintsFromDirectory(t,r,o,s,a,c,l){const f=[],d=async g=>{try{const m=await this.listDirectory(t,r,g,s,c);for(const b of m){const S=b.path.startsWith(g)?b.path:g?`${g}/${b.path}`:b.path;if(b.type==="file"){if(a.some(p=>b.name.endsWith(p)))try{const p=await this.fetchFileContent(t,r,S,s,c),v=o?S.slice(o.length+1).replace(/\.[^/.]+$/,""):S.replace(/\.[^/.]+$/,"");console.log(`[GitHub] Loaded footprint: ${v}`),f.push({name:v,content:p})}catch(p){if(p instanceof se)throw p;const v=p;console.warn(`Failed to fetch file content: ${S}`,v.stack||v)}}else b.type==="dir"?await d(S):b.type==="submodule"&&(l==null||l.set(S,b.commit))}}catch(m){if(m instanceof se||g===o)throw m}};return await d(o),f}async bfsForYamlFiles(t,r,o,s){const a=[],c=[],l=[{path:"",depth:0}],f=new Set;let d=0;for(;l.length>0&&d<Mi;){const{path:g,depth:m}=l.shift();if(!f.has(g)){f.add(g);try{d++;const b=await this.listDirectory(t,r,g,o,s);for(const S of b)if(S.type==="file"){const _=S.name.toLowerCase();(_.endsWith(".yaml")||_.endsWith(".yml"))&&!_.startsWith(".")&&_.replace(/\.(yaml|yml)$/,"")!=="metadata"&&_.replace(/\.(yaml|yml)$/,"")!=="virtual_env"&&(S.name==="config.yaml"||S.name==="config.yml"?a.push(S.path):c.push(S.path))}else S.type==="dir"&&m<Bi&&(S.name.startsWith(".")||l.push({path:S.path,depth:m+1}));if(a.length>0||c.length>0&&(l.length===0||l[0].depth>m))break}catch(b){if(b instanceof se)throw b;continue}}}return{configYamls:a,anyYamls:c}}}const es=(e,t)=>{var l,f,d,g;if(!e)return{isLimitExceeded:!1,error:null};if(t.includes("raw.githubusercontent.com"))return e.status===429?(console.warn("[GitHub] Raw content rate limit exceeded (429). Please wait 30 minutes and try again."),{isLimitExceeded:!0,error:"You've reached your hourly request allowance for loading content from GitHub. Please wait 30 minutes and try again."}):{isLimitExceeded:!1,error:null};const o=((l=e.headers)==null?void 0:l.get("X-RateLimit-Limit"))||"unknown",s=((f=e.headers)==null?void 0:f.get("X-RateLimit-Remaining"))||"unknown",a=((d=e.headers)==null?void 0:d.get("X-RateLimit-Used"))||"unknown",c=((g=e.headers)==null?void 0:g.get("X-RateLimit-Reset"))||"unknown";if(console.log(`[GitHub Rate Limit] Limit: ${o}, Remaining: ${s}, Used: ${a}, Reset: ${c}`),e.status===429)return{isLimitExceeded:!0,error:et("api.github.com",e)};if(e.status===403&&s==="0")return console.warn("[GitHub] Rate limit exceeded. Please wait and try again in about an hour."),{isLimitExceeded:!0,error:"Cannot load from GitHub right now. You've used your hourly request allowance. Please wait about an hour and try again."};if(s!=="unknown"&&o!=="unknown"){const m=parseInt(o),b=parseInt(s),S=(m-b)/m*100;if(S>=80&&b>0)return console.warn(`[GitHub] Approaching rate limit: ${S.toFixed(1)}% used`),{isLimitExceeded:!1,error:"Loading from GitHub may become unavailable soon. You've used most of your hourly request allowance. This will reset within an hour."}}return{isLimitExceeded:!1,error:null}};class ts extends ot{constructor(){super(...arguments);Ke(this,"rateLimitWarning",null)}parseUrl(r){let o="main",s;const a=Et(r).pathname.split("/").filter(Boolean);if(a.length<2)throw new Error("Invalid GitHub URL. Must contain owner and repository.");const c=a[0];let l=a[1];const f=a.length===2||a.length===4&&a[2]==="tree";return f?a.length===4&&(o=a[3]):a[2]==="blob"||a[2]==="tree"?(o=a[3],s=a.slice(4).join("/")):s=a.slice(2).join("/"),l.endsWith(".git")&&(l=l.slice(0,-4)),{owner:c,repo:l,branch:o,filePath:s,isRepoRoot:f}}async fetchFileContent(r,o,s,a){const c=`https://raw.githubusercontent.com/${r}/${o}/${a}/${s}`,l=await fetch(c);if(this.checkRateLimits(l,c),!l.ok)throw new Error(`Failed to fetch file content from GitHub: ${l.status}`);return await l.text()}async listDirectory(r,o,s,a){const c=`https://api.github.com/repos/${r}/${o}/contents/${s}?ref=${a}`,l=await fetch(c);if(this.checkRateLimits(l,c),!l.ok){const g=`Failed to list directory from GitHub: ${l.status}`;throw l.status===404?new tt(g):new Error(g)}const f=await l.json();let d=[];if(Array.isArray(f))d=f;else if(f&&typeof f=="object"&&"tree"in f&&Array.isArray(f.tree))d=f.tree;else throw new Error("Target path is not a directory");return d.map(g=>{const m=g.name||g.path.split("/").pop()||"";return g.type==="file"&&g.download_url===null?{name:m,path:g.path,type:"submodule",commit:g.sha}:{name:m,path:g.path,type:g.type==="tree"?"dir":g.type==="blob"?"file":g.type}})}checkRateLimits(r,o){const s=es(r,o);if(s.error&&!this.rateLimitWarning&&(this.rateLimitWarning=s.error),s.isLimitExceeded)throw new se(s.error||"Rate limit exceeded")}async fetchConfig(r){this.rateLimitWarning=null;const o=await super.fetchConfig(r);return this.rateLimitWarning&&(o.rateLimitWarning=this.rateLimitWarning),o}}Fe.register(new ts,["github.com","www.github.com"]);const Er=async e=>{const t=Fe.resolve(e);if(!t)throw new Error("Unsupported repository provider URL");return t.fetchConfig(e)};function Ir(e){return e.get("github")||e.get("codeberg")||e.get("forgejo")||e.get("gitea")||null}const ns="Forgejo/Gitea requires a URL including the host (e.g., host/owner/repo)";function Pr(e,t){const r=t.trim();if(r.includes("://")||r.includes("github.com")||r.includes("codeberg.org"))return{url:r};switch(e){case"github":return{url:`https://github.com/${r}`};case"codeberg":return{url:`https://codeberg.org/${r}`};case"forgejo":{const o=r.split("/");return o.length>=2&&o[0].includes(".")?{url:`https://${r}`}:{error:ns}}}}class os extends ot{parseUrl(t){let r="main",o;const s=Et(t).pathname.split("/").filter(Boolean);if(s.length<2)throw new Error("Invalid Codeberg URL. Must contain owner and repository name.");const a=s[0];let c=s[1];const l=s.length===2||s.length===5&&s[2]==="src"&&(s[3]==="branch"||s[3]==="commit");return l?s.length===5&&(r=s[4]):s.length>=5&&s[2]==="src"&&(s[3]==="branch"||s[3]==="commit")?(r=s[4],o=s.slice(5).join("/")):o=s.slice(2).join("/"),c.endsWith(".git")&&(c=c.slice(0,-4)),{owner:a,repo:c,branch:r,filePath:o,isRepoRoot:l}}async fetchFileContent(t,r,o,s){const a=`https://codeberg.org/api/v1/repos/${t}/${r}/raw/${o}?ref=${s}`,c=await fetch(a);if(c.status===429)throw new se(et("codeberg.org",c));if(!c.ok)throw new Error(`Failed to fetch file content from Codeberg API: ${c.status}`);return await c.text()}async listDirectory(t,r,o,s){const a=o?`/${o}`:"",c=`https://codeberg.org/api/v1/repos/${t}/${r}/contents${a}?ref=${s}`,l=await fetch(c);if(l.status===429)throw new se(et("codeberg.org",l));if(!l.ok){const d=`Failed to list directory from Codeberg API: ${l.status}`;throw l.status===404?new tt(d):new Error(d)}const f=await l.json();if(!Array.isArray(f))throw new Error("Target path is not a directory");return f.map(d=>{const g=d.path||d.name;return d.type==="submodule"?{name:d.name,path:g,type:"submodule",commit:d.sha}:{name:d.name,path:g,type:d.type}})}}Fe.register(new os,["codeberg.org","www.codeberg.org"]);class rs extends ot{parseUrl(t){let r="",o="",s="main",a,c=!0;const l=Et(t),f=l.origin,d=l.pathname.split("/").filter(Boolean);if(d.length<2)throw new Error("Invalid Forgejo/Gitea URL. Must contain owner and repository name.");return r=d[0],o=d[1],c=d.length===2||d.length===5&&d[2]==="src"&&(d[3]==="branch"||d[3]==="commit"),c?d.length===5&&(s=d[4]):d.length>=5&&d[2]==="src"&&(d[3]==="branch"||d[3]==="commit")?(s=d[4],a=d.slice(5).join("/")):a=d.slice(2).join("/"),o.endsWith(".git")&&(o=o.slice(0,-4)),{owner:r,repo:o,branch:s,filePath:a,isRepoRoot:c,host:f}}async fetchFileContent(t,r,o,s,a){const c=`${a}/api/v1/repos/${t}/${r}/raw/${o}?ref=${s}`,l=await fetch(c);if(l.status===429)throw new se(et(new URL(a).host,l));if(!l.ok)throw new Error(`Failed to fetch file content from Gitea/Forgejo API: ${l.status}`);return await l.text()}async listDirectory(t,r,o,s,a){const c=o?`/${o}`:"",l=`${a}/api/v1/repos/${t}/${r}/contents${c}?ref=${s}`,f=await fetch(l);if(f.status===429)throw new se(et(new URL(a).host,f));if(!f.ok){const g=`Failed to list directory from Gitea/Forgejo API: ${f.status}`;throw f.status===404?new tt(g):new Error(g)}const d=await f.json();if(!Array.isArray(d))throw new Error("Target path is not a directory");return d.map(g=>{const m=g.path||g.name;return g.type==="submodule"?{name:g.name,path:m,type:"submodule",commit:g.sha}:{name:g.name,path:m,type:g.type}})}}const is=new rs;Fe.register(is);const ss=({processInjectionsWithConflictResolution:e,setError:t,showAddressError:r})=>{const[o,s]=h.useState(!1),a=h.useRef(!1);return h.useEffect(()=>{const c=async()=>{const l=new URLSearchParams(window.location.search),f=l.get("github"),d=l.get("codeberg");let g=Ir(l);if(g){if(d&&!d.includes("codeberg.org"))g=`https://codeberg.org/${d}`;else if(f&&!f.includes("github.com"))g=`https://github.com/${f}`;else if(!f&&!d){const m=Pr("forgejo",g);if("error"in m){r(m.error);return}g=m.url}s(!0),console.log("[useConfigLoader] Loading from URL parameter:",g);try{const m=await Er(g);console.log("[useConfigLoader] Fetch result:",{configLength:m.config.length,footprintsCount:m.footprints.length,outlinesCount:m.outlines.length,configPath:m.configPath,rateLimitWarning:m.rateLimitWarning}),m.rateLimitWarning&&t(m.rateLimitWarning);const b=$r(m.footprints,m.outlines,m.templates);await e(b,m.config)}catch(m){console.error("[useConfigLoader] Failed to load from remote repository:",m),r(`Failed to load from remote repository: ${m instanceof Error?m.message:String(m)}`)}finally{s(!1)}}};a.current||(a.current=!0,c())},[e,t,r]),{isLoading:o}},xo="background-preview-",as=()=>({version:0,active:null,settledVersion:null,settledRequestKey:null}),cs=e=>!e||!e.startsWith(xo)?null:e.slice(xo.length),ls=(e,t,r,o)=>JSON.stringify([e,t,r,o]),ds=(e,t,r)=>{var s;return r?(((s=e.active)==null?void 0:s.requestKey)??e.settledRequestKey)===t:!1},us=(e,t)=>{e.version+=1;const o={requestId:`${t.isManual?"ergogen-manual":"ergogen-generate"}-${e.version}-${t.now??Date.now()}`,version:e.version,targetConfigId:t.targetConfigId,requestKey:t.requestKey,isManual:t.isManual};return e.active=o,e.settledVersion=null,e.settledRequestKey=null,o},ps=(e,t)=>{const r=cs(t.requestId);if(r!==null)return{kind:"background-preview",configId:r};if(!e.active||t.requestId!==e.active.requestId)return{kind:"stale"};const o=e.active;return e.active=null,t.type==="error"?(e.settledVersion=null,e.settledRequestKey=null,{kind:"active-error",isManual:o.isManual}):t.type==="success"?(e.settledVersion=o.version,e.settledRequestKey=o.requestKey,{kind:"active-success",version:o.version,targetConfigId:o.targetConfigId,isManual:o.isManual}):(e.settledVersion=null,e.settledRequestKey=null,{kind:"active-unknown",isManual:o.isManual})},hs=(e,t)=>e.active===null&&e.settledVersion!==null&&t===e.settledVersion,Ft=e=>{e.active=null,e.settledVersion=null,e.settledRequestKey=null},yo=e=>{e.version+=1,e.active=null,e.settledVersion=null,e.settledRequestKey=null},sn="ergogen:config",kt="ergogen:multi-config",an="LOCAL_STORAGE_CONFIG",ko=5e3,Lr=e=>!e||!Array.isArray(e)?e:e.filter(t=>{if(!Array.isArray(t)||t.length!==3)return!0;const[r]=t;return!(r==="outline"&&!ue("outlines")||r==="template"&&!ue("templates"))}),fs=e=>{if(!e||!Array.isArray(e))return null;const t=e.some(a=>Array.isArray(a)&&a[0]==="outline"),r=e.some(a=>Array.isArray(a)&&a[0]==="template"),o=t&&!ue("outlines"),s=r&&!ue("templates");if(o||s){const a=[];return o&&a.push("outlines"),s&&a.push("templates"),`Custom ${a.join(" and ")} were skipped because the respective feature flags are disabled in settings.`}return null},gs=e=>{if(!e||typeof e!="object")return null;const t=e;if(!t.pcbs||typeof t.pcbs!="object")return null;const r=t.pcbs;for(const o of Object.values(r))if(o&&typeof o=="object"&&(!o.template||o.template==="kicad5")){const s=o.footprints;if(s&&typeof s=="object"){for(const a of Object.values(s))if(a&&typeof a=="object"&&typeof a.what=="string"&&a.what.startsWith("ceoloide"))return'KiCad 5 is deprecated. Please add "template: kicad8" to your PCB definitions to avoid errors when opening PCB files with KiCad 8 or newer.'}}return null},ms=(e,t)=>{if(e&&typeof e=="object"){const r=e;return r.points&&t?{...r,pcbs:void 0,cases:void 0}:r}return e},cn=e=>{var t;return((t=e==null?void 0:e.getRealtimeConfigInput)==null?void 0:t.call(e))??(e==null?void 0:e.configInput)??""},_o="Legacy Config",ws="Legacy Config (older)",Mt=()=>({version:2,activeConfigId:null,configs:[]}),bs=(e,t)=>{if(!e)return{container:Mt()};try{const r=JSON.parse(e);if(r&&typeof r.version=="number"){const o=(r.configs||[]).map(s=>({...s,createdAt:s.createdAt||t,updatedAt:s.updatedAt||t}));return{container:{...r,configs:o}}}}catch(r){return{container:Mt(),readError:r}}return{container:Mt()}},vo=e=>{if(e===null)return"";let t;try{t=JSON.parse(e)}catch{return e}return typeof t=="string"?t:e},Bt=e=>e.trim()==="",xs=(e,t,r)=>{const{container:o,readError:s}=bs(e.multiConfig,t),a=vo(e.legacyConfig),c=vo(e.singleConfig),l=Bt(c)?a:c;if(Bt(l))return{container:o,stored:e,readError:s};const f=o.configs.some(p=>p.name===_o),d=p=>f&&o.configs.some(v=>v.config===p),g=new Set(o.configs.map(p=>p.name)),m=(p,v)=>{let j=p;for(let $=2;g.has(j);$++)j=`${p} ${$}`;return g.add(j),{id:r(),name:j,config:v,createdAt:t,updatedAt:t}},b=[{name:ws,text:a===l?"":a},{name:_o,text:l}].filter(({text:p})=>!Bt(p)&&!d(p)).map(({name:p,text:v})=>m(p,v)),S={...e,legacyConfig:null,singleConfig:null};if(b.length===0)return{container:o,stored:S,readError:s};const _={version:2,activeConfigId:f?o.activeConfigId:b[b.length-1].id,configs:[...o.configs,...b]};return{container:_,stored:{...S,multiConfig:JSON.stringify(_)},readError:s}},Je=(e,t)=>{if(typeof window>"u")return t;try{const r=localStorage.getItem(e);return r!==null?JSON.parse(r):t}catch{return t}},jo=()=>({debug:Je("ergogen:config:debug",!1),autoGen:Je("ergogen:config:autoGen",!0),autoGen3D:Je("ergogen:config:autoGen3D",!0),kicanvasPreview:Je("ergogen:config:kicanvasPreview",!0),stlPreview:Je("ergogen:config:stlPreview",!0),sendUsageMetrics:Ct()}),zr=h.createContext(null),Ne=()=>typeof window<"u"&&window.crypto&&window.crypto.randomUUID?window.crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,e=>{const t=Math.random()*16|0;return(e==="x"?t:t&3|8).toString(16)}),at=(e,t)=>{let r=0;for(const o of e){const s=o.name.match(t);if(s){const a=parseInt(s[1],10);!isNaN(a)&&a>r&&(r=a)}}return r+1},_t="ergogen:deleted-config",ys=e=>{try{const t=localStorage.getItem(_t),r={version:1,configs:[]};if(t){const s=JSON.parse(t);s&&Array.isArray(s.configs)&&(r.configs=s.configs,s.version!==void 0&&(r.version=s.version))}const o={...e,deletedAt:new Date().toISOString()};r.configs.push(o),localStorage.setItem(_t,JSON.stringify(r))}catch(t){console.error("Failed to save deleted config to storage:",t)}},$o=()=>{try{const e=localStorage.getItem(_t);if(!e)return;const t=JSON.parse(e);if(!t||!Array.isArray(t.configs))return;let r=t.configs;const o=Date.now(),s=90*24*60*60*1e3;r=r.filter(c=>{const l=new Date(c.deletedAt).getTime();return o-l<=s}),r.length>100&&(r.sort((c,l)=>{const f=new Date(c.updatedAt).getTime(),d=new Date(l.updatedAt).getTime();return f-d}),r=r.slice(r.length-100));const a={version:t.version||1,configs:r};localStorage.setItem(_t,JSON.stringify(a))}catch(e){console.error("Failed to prune deleted configs:",e)}},Co=e=>{if(!e)return;let t="";if(typeof e=="string")t=e;else if(Array.isArray(e))t=e.join("");else return;return t=t.replace(/width="[^"]+"/,'width="284px"').replace(/height="[^"]+"/,'height="134px"'),t=t.replace(/<svg/,'<svg style="background-color: rgb(51,51,51);"'),t=t.replaceAll(/stroke="#000"/g,'stroke="#AAA"'),t=t.replaceAll(/stroke:#000/g,"stroke:#AAA"),t},fe=(e,t,r=2)=>{if(typeof window>"u")return;const o={version:r,activeConfigId:t,configs:e};localStorage.setItem(kt,JSON.stringify(o))},ks=()=>{if(typeof window>"u")return{version:2,activeConfigId:null,configs:[]};const e={multiConfig:localStorage.getItem(kt),legacyConfig:localStorage.getItem(an),singleConfig:localStorage.getItem(sn)},t=xs(e,new Date().toISOString(),Ne);t.readError&&console.error("Failed to parse multi-config storage:",t.readError);const r=[[kt,"multiConfig"],[an,"legacyConfig"],[sn,"singleConfig"]];for(const[o,s]of r){const a=t.stored[s];a!==e[s]&&(a===null?localStorage.removeItem(o):localStorage.setItem(o,a))}return t.container},_s=({initialInjectionInput:e,hashError:t,children:r})=>{const[o]=h.useState(()=>{if(typeof window>"u")return!1;const x=localStorage.getItem(an),C=localStorage.getItem(sn);return!!(x||C)}),[s]=h.useState(()=>{if(typeof window>"u")return 2;const x=localStorage.getItem(kt);if(x)try{const C=JSON.parse(x);if(C&&typeof C.version=="number")return C.version}catch(C){console.warn("Failed to parse loaded version:",C)}return 1}),[a]=h.useState(()=>ks()),[c,l]=h.useState(()=>a.configs),[f,d]=h.useState(()=>a.activeConfigId),[g,m]=h.useState(!1),[b,S]=h.useState(null),[_,p]=h.useState(()=>{if(a.activeConfigId){const x=a.configs.find(C=>C.id===a.activeConfigId);return x?x.config:""}return""}),v=h.useRef(c),j=h.useRef(f),$=h.useRef(g),P=h.useRef(b),D=h.useRef(_);h.useEffect(()=>{v.current=c},[c]),h.useEffect(()=>{j.current=f},[f]),h.useEffect(()=>{$.current=g},[g]),h.useEffect(()=>{P.current=b},[b]),h.useEffect(()=>{D.current=_},[_]);const A=h.useRef(_);h.useEffect(()=>{A.current=_},[_]);const L=h.useCallback(x=>{A.current=x},[]),I=h.useCallback(()=>A.current,[]),z=h.useRef(void 0),W=h.useRef(null),w=h.useRef(null),E=h.useCallback(()=>{w.current&&(clearTimeout(w.current.timeoutId),w.current=null)},[]),k=h.useCallback(()=>{const x=w.current;x&&(E(),F(x.name,x.payload))},[E]),O=h.useCallback(()=>{if(k(),W.current){const{timeoutId:x,payload:C,configId:R}=W.current;clearTimeout(x),F("keyboard_generated",C),z.current=R,W.current=null}},[k]),M=h.useCallback(()=>{z.current=void 0,k(),W.current&&(clearTimeout(W.current.timeoutId),W.current=null)},[k]),[N,H]=po("ergogen:injection",e),[ee,Z]=h.useState(null),[B,T]=h.useState(null),[U,V]=h.useState(null),[te,K]=h.useState(null),[y,G]=h.useState(null),[X,re]=h.useState(0),q=h.useRef(as()),ae=h.useCallback(()=>{yo(q.current),G(null),le(!1),ye(!1)},[]),[ie,Me]=po("ergogen:settings",jo()),me=(ie==null?void 0:ie.debug)??!1,ke=(ie==null?void 0:ie.autoGen)??!0,we=(ie==null?void 0:ie.autoGen3D)??!0,Be=(ie==null?void 0:ie.kicanvasPreview)??!0,Ee=(ie==null?void 0:ie.stlPreview)??!0,kn=h.useRef(Ee);kn.current=Ee;const[$e,Kr]=h.useState(Ct),Lt=h.useRef(ie);Lt.current=ie;const _n=h.useRef(ke);_n.current=ke;const zt=h.useRef($e);zt.current=$e;const xe=h.useCallback(x=>{const C=Lt.current||jo(),R=x(C);Lt.current=R,Me(R)},[Me]),vn=h.useCallback(x=>{xe(C=>{const R=typeof x=="function"?x(C.debug):x;return{...C,debug:R}})},[xe]),jn=h.useCallback(x=>{xe(C=>{const R=typeof x=="function"?x(C.autoGen):x;return{...C,autoGen:R}})},[xe]),$n=h.useCallback(x=>{xe(C=>{const R=typeof x=="function"?x(C.autoGen3D):x;return{...C,autoGen3D:R}})},[xe]),Cn=h.useCallback(x=>{xe(C=>{const R=typeof x=="function"?x(C.kicanvasPreview):x;return{...C,kicanvasPreview:R}})},[xe]),Sn=h.useCallback(x=>{xe(C=>{const R=typeof x=="function"?x(C.stlPreview):x;return{...C,stlPreview:R}})},[xe]),Te=h.useCallback((x,C,R)=>{if(E(),R||!_n.current){F(x,C);return}const J=setTimeout(()=>{w.current=null,F(x,C)},ko);w.current={name:x,payload:C,timeoutId:J}},[E]),En=h.useCallback(x=>{const C=typeof x=="function"?x(zt.current):x;zt.current=C,ki(C),Kr(C),xe(R=>({...R,sendUsageMetrics:C}))},[xe]);h.useEffect(()=>{xr()},[$e]);const[Ce,In]=h.useState(!1),[Pn,qr]=h.useState(!1),[Ln,zn]=h.useState(!1),[Rn,Dn]=h.useState(!0),[An,Nn]=h.useState(!0),[Wn,le]=h.useState(!1),[Un,Ge]=h.useState(!1),be=h.useRef(null),Ie=h.useRef(null),[On,ye]=h.useState(!1),Fn=h.useRef(!0),Rt=h.useRef(null);h.useEffect(()=>{$o()},[]),h.useEffect(()=>{t&&Z(t)},[t]);const Dt=h.useRef(null),Jr=h.useCallback(x=>{Dt.current=x,Z(x)},[]),Mn=h.useCallback(()=>{Dt.current=null,Z(null)},[]),Bn=h.useCallback(()=>T(null),[]),Tn=h.useCallback(()=>V(null),[]),Gn=h.useCallback(()=>K(null),[]),Hn=h.useCallback(x=>{var J,ne,Y,oe,pe,_e;const C=x.data,R=ps(q.current,C);if(R.kind==="background-preview"){const Q=R.configId;if(C.type==="success"&&C.results){const ce=C.results,Le=((ne=(J=ce.outlines)==null?void 0:J.preview)==null?void 0:ne.svg)||((Y=ce.demo)==null?void 0:Y.svg),He=Co(Le);He&&l(st=>{const Ve=st.map(de=>de.id===Q?{...de,previewSvg:He}:de);return fe(Ve,j.current,2),Ve})}else C.type==="error"&&console.warn(`Background generation failed for config ${Q}:`,C.error);return}if(R.kind!=="stale"){if(R.kind==="active-error"){const Q=C.type==="error"&&C.error||"Unknown worker error",ce=C.type==="error"?C.code:"UNCLASSIFIED";console.error("--- Ergogen worker error:",Q),Z(Q),le(!1),ye(!1),Te("generation_failed",{error_code:ce,error_kind:Qe[ce].kind,stored_configs_count:v.current.length,trigger:R.isManual?"manual":"auto"},R.isManual);return}if(R.kind==="active-success")if(C.type==="success"&&C.warnings&&C.warnings.length>0&&T(Q=>(Q?Q+`
`:"")+C.warnings.join(`
`)),C.type==="success"&&C.results){const Q=C.results,ce=Rt.current?performance.now()-Rt.current:0;Te("generation_completed",{duration_ms:Math.round(ce),points_count:Q.points?Object.keys(Q.points).length:0,pcbs_count:Q.pcbs?Object.keys(Q.pcbs).length:0,cases_count:Q.cases?Object.keys(Q.cases).length:0,has_outlines:!!Q.outlines,stored_configs_count:v.current.length,trigger:R.isManual?"manual":"auto"},R.isManual);try{const de=ge.dump(Q.canonical||{}),Se=ge.dump(Q.points||{}),je=Li(de,Se,Math.round(ce),z.current);if(je.config_id!==z.current){W.current&&clearTimeout(W.current.timeoutId);const Qr=setTimeout(()=>{F("keyboard_generated",je),z.current=je.config_id,W.current=null},ko);W.current={timeoutId:Qr,payload:je,configId:je.config_id}}}catch(de){console.error("Failed to generate keyboard configuration analytics:",de)}const Le=((pe=(oe=Q.outlines)==null?void 0:oe.preview)==null?void 0:pe.svg)||((_e=Q.demo)==null?void 0:_e.svg),He=Co(Le),st=R.targetConfigId;He&&st&&l(de=>{const Se=de.map(je=>je.id===st?{...je,previewSvg:He}:je);return fe(Se,j.current,2),Se});let Ve=!1;if(kn.current&&Q.cases&&Object.keys(Q.cases).length>0){for(const de of Object.keys(Q.cases)){const Se=Q.cases[de];Se!=null&&Se.jscad&&(Q.cases[de].stl=void 0)}if(Ie.current){Ve=!0,ye(!0);const de={type:"batch_jscad_to_stl",results:Q,configVersion:R.version};Ie.current.postMessage(de)}}G(Q),re(de=>de+1),Ve||le(!1)}else le(!1);else le(!1),ye(!1)}},[Te]),Vn=h.useRef(Hn);Vn.current=Hn;const Kn=h.useCallback(x=>{const C=x.data;hs(q.current,C.configVersion)&&(C.type==="error"?(console.error("--- JSCAD worker error:",C.error),ye(!1),le(!1)):C.type==="success"&&C.results&&(G(C.results),re(R=>R+1),ye(!1),le(!1)))},[]),qn=h.useRef(Kn);qn.current=Kn;const ze=h.useCallback(()=>{be.current&&(be.current.terminate(),be.current=null,Ge(!1));const x=bn();return x?(x.onmessage=C=>Vn.current(C),x.onerror=C=>{x.terminate(),be.current===x&&(be.current=null,Ge(!1));const R=C.message||"Ergogen worker error";Ft(q.current),Z(R),le(!1),ye(!1),xt(C.message||"Worker crash",!1,"ergogen_worker","GENERATION_WORKER_FAILED")},be.current=x,Ge(!0)):(Ge(!1),console.warn("Failed to initialize Ergogen worker.")),x},[]);h.useEffect(()=>{if(be.current||ze(),!Ie.current){const x=hr();x?(x.onmessage=C=>qn.current(C),x.onerror=C=>{ye(!1),le(!1),xt(C.message||"Worker crash",!1,"jscad_worker","STL_WORKER_FAILED")},Ie.current=x):console.warn("Failed to initialize JSCAD worker.")}return()=>{be.current&&(be.current.terminate(),be.current=null,Ge(!1)),Ie.current&&(Ie.current.terminate(),Ie.current=null)}},[ze]),h.useEffect(()=>{const x=()=>{document.visibilityState==="hidden"&&O()};return window.addEventListener("visibilitychange",x),window.addEventListener("pagehide",O),()=>{window.removeEventListener("visibilitychange",x),window.removeEventListener("pagehide",O),O()}},[O]);const At=h.useRef({debug:me,autoGen:ke,autoGen3D:we,kicanvasPreview:Be,stlPreview:Ee,sendUsageMetrics:$e});h.useEffect(()=>{const x={debug:me,autoGen:ke,autoGen3D:we,kicanvasPreview:Be,stlPreview:Ee,sendUsageMetrics:$e},{sendUsageMetrics:C,...R}=x;if(Fn.current)Fn.current=!1,At.current=x,F("settings_loaded",{...R});else{const J=At.current,ne=Object.keys(x).find(Y=>x[Y]!==J[Y]);At.current=x,F("setting_changed",{...ne?{setting_name:ne,setting_value:x[ne]}:{},...R})}},[me,ke,we,Be,Ee,$e]);const Jn=h.useCallback(x=>{let C="UNKNOWN",R=null;try{R=JSON.parse(x),C="json"}catch{}try{R=ge.load(x),C="yaml"}catch{}return[C,R]},[]),rt=h.useCallback(async(x,C,R={pointsonly:!0})=>{const J=x===void 0||x===D.current?A.current??D.current:x;if(!J)return;const ne=Lr(C),Y=ls(J,ne,!!R.pointsonly,me);if(ds(q.current,Y,R.skipIfCurrent))return;const[,oe]=Jn(J);Z(ce=>ce===Dt.current?ce:null),T(null),V(null),le(!0),Rt.current=performance.now();const pe=gs(oe);pe&&T(pe);const _e=fs(C);_e&&V(_e);const Q=ms(oe,R.pointsonly)||J;try{const ce=be.current??ze();if(!ce){console.error("Worker not available for processing request."),Ft(q.current),le(!1),ye(!1),Z("Worker not available for processing request.");return}const Le=us(q.current,{requestKey:Y,targetConfigId:j.current,isManual:!!R.isManual});ce.postMessage({type:"generate",inputConfig:Q,injectionInput:ne,requestId:Le.requestId,options:{debug:me,svg:!0}})}catch(ce){Ft(q.current),le(!1),ye(!1);const Le=typeof ce=="string"?ce:String(ce);Z(Le),Te("generation_failed",{error_code:"UNCLASSIFIED",error_kind:Qe.UNCLASSIFIED.kind,stored_configs_count:v.current.length,trigger:R.isManual?"manual":"auto"},!!R.isManual);return}},[Jn,Z,T,V,le,me,Te,ze]),Re=h.useMemo(()=>rr((x,C,R={pointsonly:!0})=>{if(be.current)return rt(x,C,{...R,skipIfCurrent:!0})},300),[rt]),Pe=h.useCallback(async(x,C,R={pointsonly:!0})=>{Re.cancel(),await rt(x,C,R)},[Re,rt]),it=h.useCallback(x=>{const C=D.current,R=typeof x=="function"?x(C):x;if(R!==C)if(p(R),$.current){if(R!==P.current){const ne=`Shared Config ${at(v.current,/^Shared\s+Config\s+(\d+)$/)}`,Y=Ne(),oe=new Date().toISOString(),pe={id:Y,name:ne,config:R||"",createdAt:oe,updatedAt:oe},_e=[...v.current,pe];l(_e),d(Y),m(!1),S(null),fe(_e,Y)}}else{const J=j.current;if(J){const ne=v.current.map(Y=>Y.id===J?{...Y,config:R||"",updatedAt:new Date().toISOString()}:Y);l(ne),fe(ne,J)}else{const Y=`Untitled ${at(v.current,/^Untitled\s+(\d+)$/)}`,oe=Ne(),pe=new Date().toISOString(),_e={id:oe,name:Y,config:R||"",createdAt:pe,updatedAt:pe},Q=[...v.current,_e];l(Q),d(oe),fe(Q,oe)}}},[]),Yn=h.useCallback(x=>{if(M(),ae(),x===null)d(null),j.current=null,m(!1),S(null),p(""),D.current="",fe(v.current,null);else{const C=v.current.find(R=>R.id===x);C&&(d(x),j.current=x,m(!1),S(null),p(C.config),D.current=C.config,fe(v.current,x),F("config_selected",{stored_configs_count:v.current.length}))}},[M,ae]),Xn=h.useCallback((x,C)=>{M(),ae();const R=at(v.current,/^Untitled\s+(\d+)$/),J=C||`Untitled ${R}`,ne=Ne(),Y=new Date().toISOString(),oe={id:ne,name:J,config:x,createdAt:Y,updatedAt:Y},pe=[...v.current,oe];return l(pe),d(ne),m(!1),S(null),p(x),F("config_created",{stored_configs_count:pe.length}),v.current=pe,j.current=ne,D.current=x,fe(pe,ne),ne},[M,ae]),Zn=h.useCallback((x,C)=>{const R=C.trim();if(!R)return Z("Configuration name cannot be empty"),!1;const J=v.current.find(oe=>oe.id===x);if(!J)return!1;if(J.name===R)return!0;if(v.current.some(oe=>oe.id!==x&&oe.name.trim().toLowerCase()===R.toLowerCase()))return Z(`A configuration named "${R}" already exists.`),!1;const Y=v.current.map(oe=>oe.id===x?{...oe,name:R,updatedAt:new Date().toISOString()}:oe);return l(Y),v.current=Y,fe(Y,j.current),F("config_renamed",{stored_configs_count:Y.length}),!0},[Z]),Qn=h.useCallback(x=>{M(),ae();const C=v.current.find(R=>R.id===x);if(C){const R=Ne(),J=new Date().toISOString(),ne={id:R,name:`${C.name} (Copy)`,config:C.config,createdAt:J,updatedAt:J},Y=[...v.current,ne];l(Y),d(R),m(!1),S(null),p(C.config),v.current=Y,j.current=R,D.current=C.config,fe(Y,R),F("config_duplicated",{stored_configs_count:Y.length})}},[M,ae]),eo=h.useCallback(x=>{M();const C=j.current,R=v.current.find(oe=>oe.id===x),J=v.current.filter(oe=>oe.id!==x);l(J),v.current=J;const ne=C===x;J.length===0||ne?(ae(),d(null),j.current=null,p(""),D.current="",fe(J,null)):fe(J,C),R&&ys(R),F("config_deleted",{stored_configs_count:J.length})},[M,ae]),to=h.useCallback(x=>{M(),ae(),m(!0),S(x),p(x)},[M,ae]),no=h.useCallback(()=>{if(!$.current)return;const C=`Shared Config ${at(v.current,/^Shared\s+Config\s+(\d+)$/)}`,R=Ne(),J=new Date().toISOString(),ne={id:R,name:C,config:D.current||"",createdAt:J,updatedAt:J},Y=[...v.current,ne];l(Y),v.current=Y,d(R),j.current=R,m(!1),S(null),fe(Y,R)},[]),oo=h.useCallback(()=>{$o()},[]),ro=h.useMemo(()=>{if(g)return"Shared Config";if(f){const x=c.find(C=>C.id===f);return x?x.name:""}return""},[g,f,c]),Yr=h.useMemo(()=>({setInjectionInput:H,setConfigInput:it,generateNow:Pe,getCurrentInjections:()=>N||[],setError:Z}),[N,Pe,H,it,Z]),{currentConflict:io,processInjectionsWithConflictResolution:Xr,handleConflictResolution:so,handleConflictCancel:ao}=St(Yr),{isLoading:co}=ss({processInjectionsWithConflictResolution:Xr,setError:Z,showAddressError:Jr}),lo=h.useRef(null);h.useEffect(()=>{if(t||co)return;const x=new URLSearchParams(window.location.search);!Ir(x)&&_&&(lo.current=j.current,Pe(_,N,{pointsonly:!1}))},[co]);const uo=h.useRef(Ce);h.useEffect(()=>{uo.current&&!Ce&&(yo(q.current),le(!1),ye(!1),ze(),_&&Pe(_,N,{pointsonly:!we})),uo.current=Ce},[Ce,_,N,we,Pe,ze]),h.useEffect(()=>{localStorage.setItem("ergogen:injection",JSON.stringify(N)),ke&&!Ce&&Re(_,N,{pointsonly:!we})},[_,N,ke,we,Ce,Re]),h.useEffect(()=>{Un&&(s===1||o)&&(console.log("Version 1 or legacy configuration detected on load. Triggering background preview generation for all configs missing a preview SVG..."),fe(v.current,j.current,2),v.current.forEach(x=>{var C;!x.previewSvg&&x.id!==lo.current&&(console.log(`Triggering background preview generation for: ${x.name}`),(C=be.current)==null||C.postMessage({type:"generate",inputConfig:x.config,requestId:`background-preview-${x.id}`,options:{debug:!0,svg:!0}}))}))},[Un,s,o]);const Zr=h.useMemo(()=>({configInput:_,getRealtimeConfigInput:I,updateRealtimeConfigInput:L,setConfigInput:it,configs:c,activeConfigId:f,activeConfigName:ro,isPreview:g,selectConfig:Yn,createNewConfig:Xn,renameConfig:Zn,duplicateConfig:Qn,deleteConfig:eo,loadPreview:to,savePreviewConfig:no,pruneDeletedConfigs:oo,injectionInput:N,setInjectionInput:H,processInput:Re,generateNow:Pe,error:ee,setError:Z,clearError:Mn,deprecationWarning:B,clearWarning:Bn,skippedWarning:U,clearSkippedWarning:Tn,info:te,setInfo:K,clearInfo:Gn,results:y,resultsVersion:X,setResultsVersion:re,showSettings:Ce,setShowSettings:In,isBulkDownloadOpen:Pn,setIsBulkDownloadOpen:qr,showSideNav:Ln,setShowSideNav:zn,showConfig:Rn,setShowConfig:Dn,showDownloads:An,setShowDownloads:Nn,debug:me,setDebug:vn,autoGen:ke,setAutoGen:jn,autoGen3D:we,setAutoGen3D:$n,kicanvasPreview:Be,setKicanvasPreview:Cn,stlPreview:Ee,setStlPreview:Sn,sendUsageMetrics:$e,setSendUsageMetrics:En,isGenerating:Wn,setIsGenerating:le,isJscadConverting:On,currentConflict:io,handleConflictResolution:so,handleConflictCancel:ao}),[_,I,L,it,c,f,ro,g,Yn,Xn,Zn,Qn,eo,Pn,to,no,oo,N,H,Re,Pe,ee,Z,Mn,B,Bn,U,Tn,te,K,Gn,y,X,re,Ce,In,Ln,zn,Rn,Dn,An,Nn,me,vn,ke,jn,we,$n,Be,Cn,Ee,Sn,$e,En,Wn,le,On,io,so,ao]);return n.jsx(zr.Provider,{value:Zr,children:r})},ve=()=>h.useContext(zr),vs=({className:e,options:t,"data-testid":r,"aria-label":o})=>{const s=ve(),a=h.useRef(null),c={configInput:void 0,setConfigInput:j=>{},updateRealtimeConfigInput:j=>{},injectionInput:void 0,generateNow:async()=>{},activeConfigId:null},{configInput:l,updateRealtimeConfigInput:f,setConfigInput:d,injectionInput:g,generateNow:m,activeConfigId:b}=s??c,S=h.useRef({updateRealtimeConfigInput:f,setConfigInput:d,injectionInput:g,generateNow:m});S.current={updateRealtimeConfigInput:f,setConfigInput:d,injectionInput:g,generateNow:m};const _=h.useRef(rr(j=>{d(j)},500)).current;h.useEffect(()=>()=>{_.cancel()},[_]),h.useEffect(()=>{if(a.current){if(a.current.hasTextFocus())return;const j=a.current.getValue();l!==void 0&&l!==j&&a.current.setValue(l)}},[l]);const p=h.useCallback(j=>{j!==void 0&&(f(j),_(j))},[_,f]),v=(j,$)=>{a.current=j,j.onDidBlurEditorText(()=>{_.flush()}),j.addAction({id:"generate-config",label:"Generate",keybindings:[$.KeyMod.CtrlCmd|$.KeyCode.Enter],run:()=>{const{updateRealtimeConfigInput:P,setConfigInput:D,injectionInput:A,generateNow:L}=S.current,I=j.getValue();_.cancel(),P(I),D(I),F("shortcut_used",{action:"generate"}),L(I,A,{pointsonly:!1,isManual:!0})}})};return s?n.jsx("div",{className:e,"data-testid":r,"aria-label":o,children:n.jsx(ir,{height:"100%",defaultLanguage:"yaml",language:"yaml",onChange:p,onMount:v,defaultValue:l,theme:"ergogen-theme",options:t||void 0},b||"preview")}):null},js=({className:e,options:t,injection:r,setInjection:o,"data-testid":s,"aria-label":a})=>{const c=ve(),l=async f=>{if(!f)return null;const d={...r,content:f};o(d)};return c?n.jsx($s,{className:e,"data-testid":s,"aria-label":a,children:n.jsx(ir,{height:"100%",defaultLanguage:"javascript",language:"javascript",onChange:l,value:r.content,theme:"ergogen-theme",options:t||void 0})}):null},$s=u.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  margin-left: 0.5rem;
`,i={colors:{accent:"#28a745",accentDark:"#1e8e1e",accentDarker:"#1e7e34",accentSecondary:"#239923",background:"#222222",backgroundLight:"#2a2a2a",backgroundLighter:"#333333",border:"#3f3f3f",text:"#ffffff",textDark:"#ccc",textDarker:"#aaa",textDarkest:"#666",error:"#ff6d6d",errorDark:"#a31111",warning:"hsl(45, 100%, 90%)",warningDark:"hsl(32, 79%, 40%)",info:"hsl(206, 94%, 92%)",infoDark:"hsl(206, 100%, 30%)",success:"hsl(120, 73%, 92%)",successDark:"hsl(120, 50%, 35%)",white:"#fff",buttonHover:"#3f3f3f"},fonts:{body:"'Roboto', sans-serif",code:"source-code-pro, Menlo, Monaco, Consolas, 'Courier New', monospace"},fontSizes:{xs:"0.4rem",sm:"0.8rem",base:"1rem",lg:"1.2rem",iconMedium:"16px",iconLarge:"24px",bodySmall:"13px",h1:"2.5rem",h2:"2rem",h3:"1.5rem"},fontWeights:{regular:400,semiBold:600,bold:700},buttonSizes:{large:{padding:"1rem 2rem",fontSize:"1rem"},medium:{padding:"0.7rem 1.4rem",fontSize:"1rem"},small:{padding:"8px 12px",fontSize:"0.8rem"},icon:{padding:"8px 12px",fontSize:"0.4rem"}}},Cs=jt`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,Ss=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 0.75rem;

  @media (max-width: 639px) {
    padding-bottom: 0.75rem;
  }
`,Es=u.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${i.fontSizes.bodySmall};
  cursor: ${e=>e.$hasPreview?"pointer":"default"};
  border-bottom: ${e=>e.$active?`2px solid ${i.colors.accent}`:"2px solid transparent"};
  border-top: 2px solid transparent;
  opacity: ${e=>e.$disabled?.5:1};
  color: ${e=>e.$disabled?i.colors.textDarker:i.colors.white};
`,Is=u.div`
  white-space: nowrap;
  display: flex;
  gap: 10px;
  align-items: center;
`,Ps=u.a`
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
`,Ls=u.a`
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
    animation: ${Cs} 1s linear infinite;
  }
`,zs=({fileName:e,extension:t,content:r,preview:o,setPreview:s,previewKey:a,"data-testid":c})=>{const l=t==="stl"&&!r||t==="kicad_pcb"&&!o,f=t==="stl"&&!r,d=()=>{if(f)return;F("download_button_clicked",{download_type:t,source:"downloads_panel"});const b=document.createElement("a"),S=new Blob([r],{type:"octet/stream"}),_=URL.createObjectURL(S);b.href=_,b.download=`${e}.${t}`,document.body.appendChild(b);try{b.click()}finally{document.body.removeChild(b),URL.revokeObjectURL(_)}},g=()=>{o&&!l&&s(o)},m=c?`${c}-${t}`:void 0;return n.jsxs(Ss,{"data-testid":m,children:[n.jsxs(Es,{$active:a===(o==null?void 0:o.key),$hasPreview:!!o,$disabled:l,onClick:g,"data-testid":m&&`${m}-preview`,children:[e,".",t]}),n.jsx(Is,{children:f?n.jsx(Ls,{"aria-label":`Generating ${e}.${t}`,"data-testid":m&&`${m}-loading`,children:n.jsx("span",{className:"material-symbols-outlined",children:"progress_activity"})}):n.jsx(Ps,{onClick:d,"aria-label":`Download ${e}.${t}`,"data-testid":m&&`${m}-download`,children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})})]})},Rs=u.h3`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
  margin: 0 0 1rem;

  @media (max-width: 639px) {
    display: none;
  }
`,Ds=u.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow-y: auto;
  padding: 1rem;

  @media (max-width: 639px) {
    padding: 0.5rem;
  }
`,As=u.div`
  font-size: ${i.fontSizes.sm};
  color: ${i.colors.textDarkest};
  font-style: italic;
  padding: 0.5rem 0;
`,Ns=({setPreview:e,previewKey:t,"data-testid":r})=>{var f,d;const o=[],s=ve();if(!s)return null;const{configInput:a,results:c}=s;if(c!=null&&c.demo&&o.push({fileName:"raw",extension:"txt",content:a??"",previewKey:"raw",preview:{key:"raw",extension:"txt",content:a??""}},{fileName:"canonical",extension:"yaml",content:ge.dump(c.canonical),previewKey:"canonical",preview:{key:"canonical",extension:"yaml",content:ge.dump(c.canonical)}},{fileName:"demo",extension:"dxf",content:((f=c.demo)==null?void 0:f.dxf)??"",previewKey:"demo.svg",preview:{key:"demo.svg",extension:"svg",content:((d=c.demo)==null?void 0:d.svg)??""}},{fileName:"points",extension:"yaml",content:ge.dump(c.points),previewKey:"points",preview:{key:"points",extension:"yaml",content:ge.dump(c.points)}},{fileName:"units",extension:"yaml",content:ge.dump(c.units),previewKey:"units",preview:{key:"units",extension:"yaml",content:ge.dump(c.units)}}),c!=null&&c.outlines)for(const[g,m]of Object.entries(c.outlines))o.push({fileName:g,extension:"dxf",content:m.dxf??"",previewKey:`outlines.${g}.svg`,preview:{key:`outlines.${g}.svg`,extension:"svg",content:m.svg??""}});if(c!=null&&c.cases){for(const[g,m]of Object.entries(c.cases))if(o.push({fileName:g,extension:"jscad",content:m.jscad??"",previewKey:`cases.${g}`,preview:{key:`cases.${g}`,extension:"jscad",content:m.jscad??""}}),s.stlPreview&&m.jscad){const b=!!m.stl;o.push({fileName:g,extension:"stl",content:m.stl??"",previewKey:b?`cases.${g}.stl`:"",preview:b?{key:`cases.${g}.stl`,extension:"stl",content:m.stl??""}:void 0})}}if(c!=null&&c.pcbs)for(const[g,m]of Object.entries(c.pcbs)){const S=String(m).match(/version "?([0-9]+)"?/),_=S&&S.length>1?Number(S[1]):-1;o.push({fileName:g,extension:"kicad_pcb",content:m,previewKey:s.kicanvasPreview&&_>20240101?`pcbs.${g}`:"",preview:s.kicanvasPreview&&_>20240101?{key:`pcbs.${g}`,extension:"kicad_pcb",content:m}:void 0})}const l=o.filter(g=>!(!s.debug&&(g.fileName.startsWith("_")||{units:"yaml",points:"yaml",canonical:"yaml",raw:"txt"}[g.fileName]===g.extension||s.stlPreview&&g.extension==="jscad")));return n.jsxs(Ds,{"data-testid":r,children:[n.jsx(Rs,{children:"Outputs"}),l.length>0?l.map((g,m)=>n.jsx(zs,{...g,setPreview:e,previewKey:t,"data-testid":r&&`${r}-${g.fileName}`},m)):n.jsx(As,{children:"No outputs"})]})},Ws=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem;
`,Us=u.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${i.fontSizes.bodySmall};
  cursor: pointer;
  border-bottom: ${e=>e.$active?`2px solid ${i.colors.accent}`:"2px solid transparent"};
  border-top: 2px solid transparent;
`,Os=u.div`
  white-space: nowrap;
  display: flex;
  gap: 6px;
  align-items: center;
`,Rr=sr`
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
`,So=u.a`
  ${Rr}
`,Fs=u.a`
  ${Rr}

  @media (min-width: 640px) {
    display: none;
  }
`,Tt=({injection:e,setInjectionToEdit:t,deleteInjection:r,previewKey:o,"data-testid":s})=>{const[a,c]=h.useState("");return h.useEffect(()=>{const l=window.URL.createObjectURL(new Blob([e.content],{type:"octet/stream"}));return c(l),()=>{window.URL.revokeObjectURL(l)}},[e.content]),n.jsxs(Ws,{"data-testid":s,children:[n.jsx(Us,{"data-testid":s&&`${s}-name`,$active:o===e.name,onClick:()=>t(e),children:e.name}),n.jsxs(Os,{children:[n.jsx(Fs,{href:"#",onClick:l=>{l.preventDefault(),t(e)},"aria-label":`edit injection ${e.name}`,"data-testid":s&&`${s}-edit`,children:n.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),n.jsx(So,{href:"#",onClick:l=>{l.preventDefault(),r(e)},"aria-label":`delete injection ${e.name}`,"data-testid":s&&`${s}-delete`,children:n.jsx("span",{className:"material-symbols-outlined",children:"delete"})}),n.jsx(So,{target:"_blank",rel:"noopener noreferrer",download:`${e.name.split("/").reverse()[0]}.js`,href:a||void 0,"aria-label":`download injection ${e.name}`,"data-testid":s&&`${s}-download`,children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]})]})},Ze=u.button`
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
`,It=u.button`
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
`,Ms=u(It)`
  padding: ${i.buttonSizes.medium.padding};
  font-size: ${i.buttonSizes.medium.fontSize};
`,Bs=u(It)`
  padding: ${i.buttonSizes.small.padding};
  font-size: ${i.buttonSizes.small.fontSize};
`,Ts=u(It)`
  padding: ${i.buttonSizes.icon.padding};
  font-size: ${i.buttonSizes.icon.fontSize};
`,he=({size:e,...t})=>{switch(e){case"icon":return n.jsx(Ts,{...t});case"sm":case"small":return n.jsx(Bs,{...t});case"md":case"medium":return n.jsx(Ms,{...t});case"lg":case"large":default:return n.jsx(It,{...t})}},Gs=e=>e.charAt(0).toUpperCase()+e.slice(1),vt=({injectionName:e,injectionType:t,onResolve:r,onCancel:o,"data-testid":s})=>{const[a,c]=h.useState(!1),l=Gs(t);return n.jsx(Hs,{"data-testid":s,children:n.jsxs(Vs,{"data-testid":s&&`${s}-box`,children:[n.jsxs(Ks,{children:[l," Conflict"]}),n.jsxs(qs,{children:["A ",t," with the name ",n.jsx("strong",{children:e})," ","already exists.",n.jsx("br",{}),"How would you like to resolve this conflict?"]}),n.jsxs(Js,{children:[n.jsx(Ys,{type:"checkbox",id:"apply-to-all",checked:a,onChange:f=>c(f.target.checked),"data-testid":s&&`${s}-apply-to-all`,"aria-label":"Apply this choice to all conflicts"}),n.jsx(Xs,{$checked:a,onClick:()=>c(!a),role:"checkbox","aria-checked":a}),n.jsx("label",{htmlFor:"apply-to-all",children:"Apply to all conflicts"})]}),n.jsxs(Zs,{children:[n.jsx(he,{onClick:()=>r("skip",a),size:"medium","data-testid":s&&`${s}-skip`,"aria-label":`Skip this ${t}`,children:"Skip"}),n.jsx(he,{onClick:()=>r("overwrite",a),size:"medium","data-testid":s&&`${s}-overwrite`,"aria-label":`Overwrite existing ${t}`,children:"Overwrite"}),n.jsx(he,{onClick:()=>r("keep-both",a),size:"medium","data-testid":s&&`${s}-keep-both`,"aria-label":`Keep both ${t}s`,children:"Keep Both"})]}),n.jsx(Qs,{onClick:o,size:"small","data-testid":s&&`${s}-cancel`,"aria-label":"Cancel loading",children:"Cancel"})]})})},Hs=u.div`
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
`,Vs=u.div`
  background-color: ${i.colors.backgroundLight};
  border: 1px solid ${i.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
`,Ks=u.h2`
  margin: 0 0 1rem 0;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.text};
`,qs=u.p`
  margin: 0 0 1.5rem 0;
  font-size: ${i.fontSizes.base};
  color: ${i.colors.textDark};
  line-height: 1.5;

  strong {
    color: ${i.colors.accent};
  }
`,Js=u.div`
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
`,Ys=u.input`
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
`,Xs=u.div`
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
`,Zs=u.div`
  display: flex;
  gap: 0.75rem;
  justify-content: space-between;
  margin-bottom: 1rem;
`,Qs=u(he)`
  width: 100%;
  background-color: ${i.colors.backgroundLighter};
  color: ${i.colors.textDark};

  &:hover {
    background-color: ${i.colors.buttonHover};
  }
`,wt=u.h3`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
  margin: 1.5rem 0.5rem 1rem 0.5rem;
`,Eo=e=>{const o=new DOMParser().parseFromString(e,"image/svg+xml").querySelectorAll("path"),s=[];return o.forEach(a=>{const c=a.getAttribute("d");if(c&&c.trim()){const l=c.replace(/\\/g,"\\\\").replace(/"/g,'\\"');s.push(`        "${l}"`)}}),`const u = require('../utils');

module.exports = (config, name, points, outlines, units) => {
    const paths = [
${s.join(`,
`)}
    ];
    return u.svg_paths_to_outline(paths, config, name, points, outlines, units);
};`},Gt=u.div`
  display: flex;
  margin-left: 0.5rem;
  margin-left: 0.5rem;
  gap: 8px;
  margin-top: 0.5rem;
`,De=u(Ze)`
  flex-grow: 0;
  width: 34px;
  padding: 0;
`,ea=u.div`
  display: flex;
  margin-left: 0.5rem;
  flex-direction: column;
  flex-grow: 1;
  gap: 0.5rem;
`,ta=u.div`
  display: flex;
  margin-left: 0.5rem;
  border-bottom: 1px solid ${i.colors.border};
  margin-left: 0.5rem;
  gap: 16px;
`,Ht=u.button`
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
`,na=({setInjectionToEdit:e,deleteInjection:t,injectionToEdit:r,onInjectionSelect:o,"data-testid":s})=>{const a=[],c=[],l=[],f=h.useRef(null),d=h.useRef(null),g=h.useCallback(w=>{d.current=w,w&&(w.setAttribute("webkitdirectory",""),w.setAttribute("directory",""))},[]),m=ve(),[b,S]=h.useState("footprint"),[_,p]=h.useState("footprints"),{currentConflict:v,processInjectionsWithConflictResolution:j,handleConflictResolution:$,handleConflictCancel:P}=St({setInjectionInput:w=>m==null?void 0:m.setInjectionInput(w),setConfigInput:w=>m==null?void 0:m.setConfigInput(w),generateNow:async(w,E,k)=>{await(m==null?void 0:m.generateNow(w,E,k))},getCurrentInjections:()=>(m==null?void 0:m.injectionInput)||[],setError:w=>m==null?void 0:m.setError(w)});if(!m)return null;const{injectionInput:D}=m;if(D&&Array.isArray(D)&&D.length>0)for(let w=0;w<D.length;w++){const E=D[w];if(E.length===3){let k=l;E[0]==="footprint"?k=a:E[0]==="outline"?k=c:E[0]==="template"&&(k=l),k.push({key:w,type:E[0],name:E[1],content:E[2]})}}const A=()=>{var k;const w=((k=m==null?void 0:m.injectionInput)==null?void 0:k.length)||0,E={key:w,type:"footprint",name:`custom_footprint_${w+1}`,content:`module.exports = {
  params: {
    designator: '',
  },
  body: p => \`\`
}`};F("injection_created",{injection_type:"footprint"}),e(E),o&&o()},L=()=>{var k;const w=((k=m==null?void 0:m.injectionInput)==null?void 0:k.length)||0,E={key:w,type:"outline",name:`custom_outline_${w+1}`,content:`const u = require('../utils');

module.exports = (config, name, points, outlines, units) => {
    const paths = [
        ""  // Add your SVG path(s) here
    ];
    return u.svg_paths_to_outline(paths, config, name, points, outlines, units);
};`};F("injection_created",{injection_type:"outline"}),e(E),o&&o()},I=()=>{var k;const w=((k=m==null?void 0:m.injectionInput)==null?void 0:k.length)||0,E={key:w,type:"template",name:`custom_template_${w+1}`,content:`const m = require('makerjs')
const version = require('../../package.json').version

module.exports = {
    convert_outline: (model, layer) => {
        return \`\`;  // Return your converted outlines
    },
    body: params => {
        return \`\`;  // Add your template text here
    }
}`};F("injection_created",{injection_type:"template"}),e(E),o&&o()},z=async w=>{const E=w.target.files;if(!E||E.length===0)return;const k=[];for(let O=0;O<E.length;O++){const M=E[O];if(M.name.endsWith(".js")){const N=await M.text(),H=M.name.replace(/\.js$/,"");k.push([b,H,N])}else if(b==="outline"&&M.name.endsWith(".svg")){const N=await M.text(),H=Eo(N),ee=M.name.replace(/\.svg$/,"");k.push([b,ee,H])}}k.length>0&&(F("injection_uploaded",{injection_type:b,source:"file",file_count:k.length}),await j(k,m.configInput||"")),w.target.value=""},W=async w=>{const E=w.target.files;if(!E||E.length===0)return;const k=[];for(let O=0;O<E.length;O++){const M=E[O];if(M.name.endsWith(".js")){const N=await M.text(),H=M.webkitRelativePath.split("/");H.shift();const ee=H.join("/").replace(/\.js$/,"");k.push([b,ee,N])}else if(b==="outline"&&M.name.endsWith(".svg")){const N=await M.text(),H=M.webkitRelativePath.split("/");H.shift();const ee=H.join("/").replace(/\.svg$/,""),Z=Eo(N);k.push([b,ee,Z])}}k.length>0&&(F("injection_uploaded",{injection_type:b,source:"folder",file_count:k.length}),await j(k,m.configInput||"")),w.target.value=""};return n.jsxs(ea,{"data-testid":s,children:[v&&n.jsx(vt,{injectionName:v.name,injectionType:v.type,onResolve:$,onCancel:P,"data-testid":"conflict-resolution-dialog"}),n.jsx(wt,{children:"Custom Libraries"}),n.jsxs(ta,{children:[n.jsx(Ht,{$active:_==="footprints",onClick:()=>{p("footprints"),S("footprint")},"data-testid":"tab-footprints",children:"Footprints"}),ue("outlines")&&n.jsx(Ht,{$active:_==="outlines",onClick:()=>{p("outlines"),S("outline")},"data-testid":"tab-outlines",children:"Outlines"}),ue("templates")&&n.jsx(Ht,{$active:_==="templates",onClick:()=>{p("templates"),S("template")},"data-testid":"tab-templates",children:"Templates"})]}),_==="footprints"&&n.jsxs(n.Fragment,{children:[a.map(w=>n.jsx(Tt,{injection:w,setInjectionToEdit:E=>{F("injection_editor_opened",{injection_type:E.type}),e(E),o&&o()},deleteInjection:t,previewKey:r.name,"data-testid":s&&`${s}-${w.name}`},w.key)),n.jsxs(Gt,{children:[n.jsx(Ze,{onClick:A,"data-testid":"add-footprint","aria-label":"Add new custom footprint",title:"Add footprint",children:n.jsx("span",{className:"material-symbols-outlined",children:"add"})}),n.jsx(De,{onClick:()=>{S("footprint"),setTimeout(()=>{var w;return(w=f.current)==null?void 0:w.click()},0)},"data-testid":"load-footprint-files","aria-label":"Load custom footprint files",title:"Load footprint files",children:n.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),n.jsx(De,{onClick:()=>{S("footprint"),setTimeout(()=>{var w;return(w=d.current)==null?void 0:w.click()},0)},"data-testid":"load-footprint-folder","aria-label":"Load custom footprint folder",title:"Load footprint folder",children:n.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),_==="outlines"&&ue("outlines")&&n.jsxs(n.Fragment,{children:[c.map(w=>n.jsx(Tt,{injection:w,setInjectionToEdit:E=>{F("injection_editor_opened",{injection_type:E.type}),e(E),o&&o()},deleteInjection:t,previewKey:r.name,"data-testid":s&&`${s}-${w.name}`},w.key)),n.jsxs(Gt,{children:[n.jsx(Ze,{onClick:L,"data-testid":"add-outline","aria-label":"Add new custom outline",title:"Add outline",children:n.jsx("span",{className:"material-symbols-outlined",children:"add"})}),n.jsx(De,{onClick:()=>{S("outline"),setTimeout(()=>{var w;return(w=f.current)==null?void 0:w.click()},0)},"data-testid":"load-outline-files","aria-label":"Load custom outline files",title:"Load outline files",children:n.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),n.jsx(De,{onClick:()=>{S("outline"),setTimeout(()=>{var w;return(w=d.current)==null?void 0:w.click()},0)},"data-testid":"load-outline-folder","aria-label":"Load custom outline folder",title:"Load outline folder",children:n.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),_==="templates"&&ue("templates")&&n.jsxs(n.Fragment,{children:[l.map(w=>n.jsx(Tt,{injection:w,setInjectionToEdit:E=>{F("injection_editor_opened",{injection_type:yr(E.type)}),e(E),o&&o()},deleteInjection:t,previewKey:r.name,"data-testid":s&&`${s}-${w.name}`},w.key)),n.jsxs(Gt,{children:[n.jsx(Ze,{onClick:I,"data-testid":"add-template","aria-label":"Add new custom template",title:"Add template",children:n.jsx("span",{className:"material-symbols-outlined",children:"add"})}),n.jsx(De,{onClick:()=>{S("template"),setTimeout(()=>{var w;return(w=f.current)==null?void 0:w.click()},0)},"data-testid":"load-template-files","aria-label":"Load custom template files",title:"Load template files",children:n.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),n.jsx(De,{onClick:()=>{S("template"),setTimeout(()=>{var w;return(w=d.current)==null?void 0:w.click()},0)},"data-testid":"load-template-folder","aria-label":"Load custom template folder",title:"Load template folder",children:n.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),n.jsx("input",{type:"file",ref:f,onChange:z,accept:b==="outline"?".js,.svg":".js",multiple:!0,style:{display:"none"}}),n.jsx("input",{type:"file",ref:g,onChange:W,accept:b==="outline"?".js,.svg":".js",style:{display:"none"}})]})},oa=u.img`
  filter: invert();
  -webkit-user-drag: none;
  -khtml-user-drag: none;
  -moz-user-drag: none;
  -o-user-drag: none;
  user-drag: none;
`,ra=u(ni.PanZoom)`
  overflow: hidden;
  height: 100%;

  &:focus-visible {
    outline: none;
  }
`,ia=({svg:e,width:t,height:r,"aria-label":o,"data-testid":s})=>n.jsx(ra,{enableBoundingBox:!0,minZoom:.8,maxZoom:5,"aria-label":o,"data-testid":s,children:n.jsx(oa,{width:t||"100%",height:r||"100%",src:`data:image/svg+xml;utf8,${encodeURIComponent(e)}`,alt:"Ergogen SVG Output preview",draggable:"false"})}),Vt=({content:e,language:t,className:r,height:o,options:s,"aria-label":a,"data-testid":c})=>n.jsx("div",{className:r,"aria-label":a,"data-testid":c,children:n.jsx(oi,{height:o||"80vh",language:t,value:e,theme:"ergogen-theme",options:s||{readOnly:!0}})}),sa=h.lazy(()=>pr(()=>import("./PcbPreview-BcTmwr0-.js"),__vite__mapDeps([0,1]))),aa=h.lazy(()=>pr(()=>import("./StlPreview-BjK3krzh.js"),__vite__mapDeps([2,1,3,4,5]))),Dr=u.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: 100%;
  background-color: ${i.colors.background};
`,Ar=u.img`
  width: 96px;
  height: 96px;
  opacity: 0.12;
  filter: grayscale(100%);
  -webkit-user-drag: none;
  user-drag: none;
`,ca=u.span`
  color: ${i.colors.textDarkest};
  font-size: ${i.fontSizes.sm};
  margin-top: 1rem;
  font-family: ${i.fonts.body};
  user-select: none;
`,Io=()=>n.jsxs(Dr,{children:[n.jsx(Ar,{src:"/ergogen.png",alt:"Ergogen Logo",draggable:"false"}),n.jsx(ca,{children:"Loading preview..."})]}),la=({previewExtension:e,previewContent:t,previewKey:r,width:o="100%",height:s="100%",className:a,"data-testid":c,"aria-label":l})=>{if(!t||typeof t=="string"&&t===""||t instanceof ArrayBuffer&&t.byteLength===0||ArrayBuffer.isView(t)&&t.byteLength===0)return n.jsx(Dr,{className:a,"data-testid":c,"aria-label":l,children:n.jsx(Ar,{src:"/ergogen.png",alt:"Ergogen Logo",draggable:"false"})});const d=g=>{switch(g){case"svg":return n.jsx(ia,{svg:t,width:o,height:s,"aria-label":l||`SVG preview for ${r}`,"data-testid":c&&`${c}-svg`});case"yaml":return n.jsx(Vt,{language:"yaml",content:t,"aria-label":l||`YAML preview for ${r}`,"data-testid":c&&`${c}-yaml`});case"txt":return n.jsx(Vt,{language:"text",content:t,"aria-label":l||`Text preview for ${r}`,"data-testid":c&&`${c}-txt`});case"jscad":return n.jsx(Vt,{language:"javascript",content:t,"aria-label":l||`JSCAD code preview for ${r}`,"data-testid":c&&`${c}-jscad-text`});case"kicad_pcb":return n.jsx(h.Suspense,{fallback:n.jsx(Io,{}),children:n.jsx(sa,{pcb:t,previewKey:r,"aria-label":l||`PCB preview for ${r}`,"data-testid":c&&`${c}-pcb`},r)});case"stl":return n.jsx(h.Suspense,{fallback:n.jsx(Io,{}),children:n.jsx(aa,{stl:t,"aria-label":l||`STL preview for ${r}`,"data-testid":c&&`${c}-stl`})});default:return"No preview available"}};return n.jsx("div",{className:a,"data-testid":c,"aria-label":l,children:d(e)})},Kt=({children:e,initialWidth:t=300,minWidth:r=10,maxWidth:o="100%",side:s="left",style:a,"data-testid":c})=>{const[l,f]=h.useState(t),d=h.useRef(!1),g=h.useRef(0),m=h.useRef(t),b=h.useRef(null),S=p=>{if(typeof p=="string"&&p.includes("%")){const v=parseFloat(p)/100;return window.innerWidth*v}else return typeof p=="string"&&p.includes("px")?parseFloat(p):typeof p=="number"?p:1/0};h.useEffect(()=>{const p=P=>{if(!d.current)return;const D=s==="left"?P.clientX-g.current:g.current-P.clientX,A=m.current+D,L=S(o),I=Math.max(r,Math.min(A,L));f(I)},v=()=>{d.current&&(d.current=!1,document.body.style.cursor="",document.body.style.userSelect="")},j=P=>{if(!d.current)return;P.preventDefault();const D=P.touches[0],A=s==="left"?D.clientX-g.current:g.current-D.clientX,L=m.current+A,I=S(o),z=Math.max(r,Math.min(L,I));f(z)},$=()=>{d.current&&(d.current=!1,document.body.style.cursor="",document.body.style.userSelect="")};return window.addEventListener("mousemove",p),window.addEventListener("mouseup",v),window.addEventListener("touchmove",j,{passive:!1}),window.addEventListener("touchend",$),()=>{window.removeEventListener("mousemove",p),window.removeEventListener("mouseup",v),window.removeEventListener("touchmove",j),window.removeEventListener("touchend",$)}},[r,o,s]);const _=p=>{p.preventDefault(),p.stopPropagation(),d.current=!0,m.current=l,"touches"in p?g.current=p.touches[0].clientX:g.current=p.clientX,document.body.style.cursor="col-resize",document.body.style.userSelect="none"};return n.jsxs(da,{ref:b,$side:s,style:{width:`${l}px`,...a},"data-testid":c,children:[e,n.jsx(ua,{$side:s,onMouseDown:_,onTouchStart:_,"data-testid":c&&`${c}-resize-handle`})]})},da=u.div`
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
`,ua=u.div`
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
`,ln=(e,t)=>{if(t===null)return null;if(e==="")return t;if(typeof t!="object")return;const r=e.split("."),o=r[0],s=r.slice(1).join(".");return Object.prototype.hasOwnProperty.call(t,o)?ln(s,t[o]):void 0},pa=new Map([["raw","raw"],["canonical","canonical"],["demo.svg","demo"],["points","points"],["units","units"]]),ha=[["outlines.","outline"],["cases.","case"],["pcbs.","pcb"]],fa=e=>{var t;return pa.get(e)??((t=ha.find(([r])=>e.startsWith(r)))==null?void 0:t[1])??"other"},ga=(e,t,r,o="")=>{let s=t,a=r,c=null;e&&(c=ln(s,e),c===void 0&&s!=="demo.svg"&&(s="demo.svg",a="svg",c=ln(s,e)));let l="";switch(a){case"svg":case"kicad_pcb":l=typeof c=="string"?c:"";break;case"stl":l=typeof c=="string"||c instanceof ArrayBuffer||ArrayBuffer.isView(c)?c:"";break;case"jscad":l=typeof(c==null?void 0:c.jscad)=="string"?c.jscad:"";break;case"yaml":l=ge.dump(c);break;case"txt":l=o;break;default:l=""}return{key:s,extension:a,content:l}};function Nr(){if(typeof navigator<"u"){if("userAgentData"in navigator&&navigator.userAgentData){const e=navigator.userAgentData;if(e.platform&&/mac/i.test(e.platform))return!0}if(/Mac|iPhone|iPad|iPod/i.test(navigator.userAgent))return!0}return!1}const ma=u.input.attrs(e=>({type:"text",$size:e.$size||"0.5em"}))`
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
`,wa=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`,ba=u.label`
  display: flex;
  flex-direction: column;
  flex: 1;
  cursor: ${e=>e.$disabled?"not-allowed":"pointer"};
  user-select: none;
  text-align: left;
`,xa=u.span`
  color: ${i.colors.text};
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
`,ya=u.span`
  color: ${i.colors.textDarker};
  font-size: ${i.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,ka=u.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,_a=u.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: ${e=>e.$disabled?"not-allowed":"pointer"};
  opacity: ${e=>e.$disabled?.5:1};
`,va=u.input`
  opacity: 0;
  width: 0;
  height: 0;
`,ja=u.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?i.colors.accent:i.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,$a=u.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?"18px":"2px"};
  width: 16px;
  height: 16px;
  background-color: ${i.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,Ae=({optionId:e,label:t,description:r,setSelected:o,checked:s,disabled:a=!1,"aria-label":c})=>n.jsxs(wa,{children:[n.jsxs(ba,{htmlFor:e,$disabled:a,children:[n.jsx(xa,{children:t}),r&&n.jsx(ya,{children:r})]}),n.jsx(ka,{children:n.jsxs(_a,{$disabled:a,htmlFor:e,children:[n.jsx(va,{type:"checkbox",id:e,checked:s,disabled:a,onChange:l=>o(l.target.checked),"data-testid":`option-${e}`,"aria-label":c}),n.jsx(ja,{$checked:s}),n.jsx($a,{$checked:s})]})})]}),We=u.button`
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
`,Ca=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`,Sa=u.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  user-select: none;
  text-align: left;
`,Ea=u.span`
  color: ${i.colors.text};
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
`,dn=u.span`
  color: ${i.colors.textDarker};
  font-size: ${i.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,Ia=u(dn)`
  color: ${i.colors.warningDark};
`,Pa=u.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,La=({isAvailable:e,isInstalled:t,isInstalling:r,onInstall:o})=>{let s,a;return t?(s=n.jsx(dn,{children:"The application is installed and available offline."}),a=n.jsx(he,{size:"sm",disabled:!0,"data-testid":"pwa-installed-button",children:"Installed"})):e?(s=n.jsx(dn,{children:"Install the app locally to access it offline without network connectivity."}),r?a=n.jsx(he,{size:"sm",disabled:!0,"data-testid":"pwa-installing-button",children:"Installing..."}):a=n.jsx(he,{size:"sm",onClick:o,"data-testid":"pwa-install-button",children:"Install App"})):(s=n.jsx(Ia,{children:"PWA installation is not supported by your browser or environment."}),a=n.jsx(he,{size:"sm",disabled:!0,"data-testid":"pwa-unavailable-button",children:"Unavailable"})),n.jsxs(Ca,{children:[n.jsxs(Sa,{children:[n.jsx(Ea,{children:"Offline App"}),s]}),n.jsx(Pa,{children:a})]})},za=(e,t,r,o)=>{const s={config:e,...t&&t.length>0?{injections:t}:{},guiVersion:$t.version,ergogenVersion:yn("github:ceoloide/ergogen#v4.3.0")},a=JSON.stringify(s);return ar.compressToEncodedURIComponent(a)},Ra=()=>new URLSearchParams(window.location.search).get("debug")!==null,Da=e=>{var r;const t=Ra();try{const o=ar.decompressFromEncodedURIComponent(e);if(!o)return console.error("[Share] DECODE_ERROR: Failed to decompress encoded string"),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. The encoded data could not be decompressed."};let s;try{s=JSON.parse(o)}catch(c){return console.error("[Share] DECODE_ERROR: Failed to parse decompressed JSON",{parseError:c,decompressedLength:o.length,decompressedPreview:o.substring(0,100)}),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. The decompressed data is not valid JSON."}}if(!s||typeof s!="object"||!("config"in s)||typeof s.config!="string")return console.error("[Share] VALIDATION_ERROR: Invalid object structure",{parsed:s,hasConfig:s&&typeof s=="object"&&"config"in s,configType:s&&typeof s=="object"&&"config"in s?typeof s.config:"N/A"}),{success:!1,error:"VALIDATION_ERROR",message:"The shared configuration link does not contain a valid configuration. The decoded data is missing required fields or has an invalid structure."};const a=s;return(!a.guiVersion||typeof a.guiVersion!="string")&&(a.guiVersion="0.9.0"),(!a.ergogenVersion||typeof a.ergogenVersion!="string")&&(a.ergogenVersion="github:ergogen/ergogen#v4.2.1"),"injections"in a&&a.injections!==void 0&&(!Array.isArray(a.injections)||!a.injections.every(c=>Array.isArray(c)&&c.length===3&&typeof c[0]=="string"&&typeof c[1]=="string"&&typeof c[2]=="string"))?(console.error("[Share] VALIDATION_ERROR: Invalid injections structure",{injections:a.injections,isArray:Array.isArray(a.injections)}),{success:!1,error:"VALIDATION_ERROR",message:"The shared configuration link contains invalid injections data. Injections must be an array of [type, name, content] tuples."}):(t&&console.log("[Share] DEBUG: Decoded configuration object",{configLength:a.config.length,hasInjections:a.injections!==void 0,injectionsCount:((r=a.injections)==null?void 0:r.length)??0,fullObject:a}),{success:!0,config:a})}catch(o){return console.error("[Share] DECODE_ERROR: Unexpected error during decoding",{error:o,errorMessage:o instanceof Error?o.message:String(o),errorStack:o instanceof Error?o.stack:void 0}),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. An unexpected error occurred while decoding."}}},Aa=e=>{const{config:t,injections:r,canonical:o}=e;let s=r;if(o&&r&&r.length>0){const f=Ur(o);s=Na(r,f)}const a=s&&s.length>0?s:void 0,c=za(t,a);return`${window.location.origin+window.location.pathname}#${c}`},Wr=()=>{const e=window.location.hash;if(!e||e.length<=1)return null;const t=e.substring(1);return Da(t)},Ur=e=>{const t=new Set,r=new Set,o=new Set;if(!e||typeof e!="object")return{footprints:t,templates:r,outlines:o};const s=e;if(s.pcbs&&typeof s.pcbs=="object"){for(const a of Object.values(s.pcbs))if(!(!a||typeof a!="object")&&(typeof a.template=="string"&&r.add(a.template),a.footprints&&typeof a.footprints=="object"))for(const c of Object.values(a.footprints))c&&typeof c.what=="string"&&t.add(c.what)}if(s.outlines&&typeof s.outlines=="object")for(const a of Object.values(s.outlines)){if(!a||typeof a!="object")continue;const c=Array.isArray(a)?a:Object.values(a);for(const l of c){const f=l;f&&typeof f.what=="string"&&o.add(f.what)}}return{footprints:t,templates:r,outlines:o}},Na=(e,t)=>!e||e.length===0?[]:e.filter(r=>{const[o,s]=r;return o==="footprint"?t.footprints.has(s):o==="template"?t.templates.has(s):o==="outline"?t.outlines.has(s):!0}),Po=async(e,t,r,o)=>{try{await navigator.clipboard.writeText(e),t(!0),o==null||o(),r.current&&clearTimeout(r.current),r.current=setTimeout(()=>{t(!1)},2500)}catch(s){console.error("Failed to copy shareable URI to clipboard:",s);try{const a=document.createElement("textarea");a.value=e,a.style.position="fixed",a.style.opacity="0",document.body.appendChild(a),a.select();const c=document.execCommand("copy");if(document.body.removeChild(a),!c){console.error("Fallback copy method was rejected by the browser.");return}t(!0),o==null||o(),r.current&&clearTimeout(r.current),r.current=setTimeout(()=>{t(!1)},2500)}catch(a){console.error("Fallback copy method also failed:",a)}}},Or=({config:e,injections:t,onClose:r,"data-testid":o})=>{const s=cr.useMemo(()=>t||[],[t]),[a,c]=h.useState(1),[l,f]=h.useState(!0),[d,g]=h.useState(!1),[m,b]=h.useState(null),[S,_]=h.useState(""),[p,v]=h.useState([]),[j,$]=h.useState(!1),[P,D]=h.useState(!1),A=h.useRef(null),L=h.useRef(null);h.useEffect(()=>{if(!l||j||s.length===0||a!==1)return;let k=!0;g(!0),b(null);const O=bn();if(!O){b("Could not initialize background worker."),g(!1);return}return O.onmessage=M=>{var H;if(!k)return;const N=M.data;if(N.type==="success"){const ee=(H=N.results)==null?void 0:H.canonical,{footprints:Z,templates:B,outlines:T}=Ur(ee),U=s.map(([V,te,K])=>{let y;return V==="footprint"?y=Z.has(te):V==="template"?y=B.has(te):V==="outline"?y=T.has(te):y=!0,{type:V,name:te,content:K,checked:y,isEligible:y}}).filter(V=>V.isEligible).map(({type:V,name:te,content:K,checked:y})=>({type:V,name:te,content:K,checked:y}));v(U),$(!0)}else N.type==="error"&&b(N.error||"Failed to analyze configuration.");g(!1),O.terminate()},O.onerror=()=>{k&&(b("Worker encountered an error during analysis."),g(!1),O.terminate())},O.postMessage({type:"generate",inputConfig:e,injectionInput:s,requestId:`share-analysis-${Date.now()}`,options:{debug:!0}}),()=>{k=!1,O.terminate()}},[l,j,s,e,a]);const I=h.useRef(0);I.current=l?p.filter(k=>k.checked).length:0;const z=h.useCallback(k=>{F("share_link_copied",{has_injections:I.current>0,injections_count:I.current,source:k})},[]);h.useEffect(()=>{a===2&&S&&Po(S,D,L,()=>{z("auto")})},[S,a,z]),h.useEffect(()=>{const k=O=>{O.key==="Escape"&&r()};return window.addEventListener("keydown",k),()=>{window.removeEventListener("keydown",k)}},[r]),h.useEffect(()=>{a===2&&A.current&&(A.current.focus(),A.current.select())},[a]),h.useEffect(()=>{const k=L;return()=>{k.current&&clearTimeout(k.current)}},[]);const W=k=>{v(O=>O.map((M,N)=>N===k?{...M,checked:!M.checked}:M))},w=()=>{const k=l?p.filter(N=>N.checked):[],O=k.length>0?k.map(N=>[N.type,N.name,N.content]):void 0,M=Aa({config:e,injections:O});_(M),c(2)},E=()=>{Po(S,D,L,()=>{z("button")})};return n.jsx(Wa,{"data-testid":o,onClick:k=>{k.target===k.currentTarget&&r()},children:n.jsxs(Ua,{"data-testid":o&&`${o}-box`,onClick:k=>k.stopPropagation(),children:[n.jsx(Oa,{onClick:r,"data-testid":o&&`${o}-close`,"aria-label":"Close dialog",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})}),a===1?n.jsxs(n.Fragment,{children:[n.jsx(Lo,{children:"Share Configuration"}),n.jsx(zo,{children:"Configure what content should be included when sharing your keyboard design."}),n.jsx(Fa,{children:n.jsxs(Ma,{htmlFor:"include-libraries-toggle",children:[n.jsx(Ba,{id:"include-libraries-toggle",type:"checkbox",checked:l,onChange:k=>{const O=k.target.checked;f(O),O||(g(!1),b(null))},"aria-label":"Include custom libraries"}),n.jsx(Ta,{$checked:l}),n.jsx("span",{children:"Include custom libraries"})]})}),l&&n.jsxs(n.Fragment,{children:[d&&n.jsxs(Ga,{children:[n.jsx(Ha,{}),n.jsx("span",{children:"Analyzing configuration..."})]}),m&&n.jsx(Va,{children:m}),!d&&!m&&s.length===0&&n.jsx(Ro,{children:"No custom libraries loaded."}),!d&&!m&&s.length>0&&p.length===0&&n.jsx(Ro,{children:"No custom footprints or libraries are used in this configuration."}),!d&&!m&&p.length>0&&n.jsx(Ka,{children:p.map((k,O)=>n.jsxs(qa,{children:[n.jsx(Ja,{id:`injection-${k.name}`,type:"checkbox",checked:k.checked,onChange:()=>W(O),"aria-label":k.name}),n.jsx(Xa,{$type:k.type,children:k.type}),n.jsx(Ya,{htmlFor:`injection-${k.name}`,children:k.name})]},`${k.type}-${k.name}`))})]}),n.jsx(Do,{children:n.jsx(Za,{onClick:w,disabled:d,children:"Share"})})]}):n.jsxs(n.Fragment,{children:[n.jsx(Lo,{children:"Shareable Configuration Link"}),n.jsx(zo,{children:"Share this link with others to let them view and use your keyboard configuration, including all of your custom footprints."}),n.jsxs(Qa,{children:[n.jsx(ec,{ref:A,type:"text",value:S,readOnly:!0,"data-testid":o&&`${o}-input`,"aria-label":"Share link"}),n.jsx(Do,{children:n.jsxs(tc,{onClick:E,"data-testid":o&&`${o}-copy`,"aria-label":P?"Link copied":"Copy link",children:[n.jsx("span",{className:"material-symbols-outlined",children:P?"check":"content_copy"}),P?"Link copied":"Copy link"]})})]})]})]})})},Wa=u.div`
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
`,Ua=u.div`
  background-color: ${i.colors.backgroundLight};
  border: 1px solid ${i.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 600px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  position: relative;
`,Oa=u.button`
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
`,Lo=u.h2`
  margin: 0 0 1rem 0;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.text};
  padding-right: 3rem;
`,zo=u.p`
  margin: 0 0 1.5rem 0;
  font-size: ${i.fontSizes.base};
  color: ${i.colors.textDark};
  line-height: 1.5;
`,Fa=u.div`
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
`,Ma=u.label`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  user-select: none;
  font-family: ${i.fonts.body};
  font-size: ${i.fontSizes.base};
  color: ${i.colors.text};
`,Ba=u.input`
  opacity: 0;
  width: 0;
  height: 0;
  position: absolute;
`,Ta=u.span`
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
`,Ga=u.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 1.5rem 0;
  color: ${i.colors.textDark};
`,Ha=u.div`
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
`,Va=u.p`
  color: ${i.colors.error};
  font-size: ${i.fontSizes.sm};
  margin: 1rem 0;
  padding: 0.75rem;
  background-color: ${i.colors.errorDark}22;
  border: 1px solid ${i.colors.error};
  border-radius: 6px;
`,Ro=u.p`
  color: ${i.colors.textDarker};
  font-size: ${i.fontSizes.sm};
  margin: 1rem 0;
  font-style: italic;
`,Ka=u.div`
  max-height: 200px;
  overflow-y: auto;
  border: 1px solid ${i.colors.border};
  border-radius: 6px;
  background-color: ${i.colors.backgroundLighter};
  margin: 1rem 0 1.5rem 0;
  padding: 0.5rem;
`,qa=u.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem;
  border-radius: 4px;
  transition: background-color 0.15s ease;

  &:hover {
    background-color: ${i.colors.backgroundLight};
  }
`,Ja=u.input`
  cursor: pointer;
  width: 16px;
  height: 16px;
  accent-color: ${i.colors.accent};
`,Ya=u.label`
  cursor: pointer;
  flex: 1;
  color: ${i.colors.text};
  font-size: ${i.fontSizes.sm};
  user-select: none;
`,Xa=u.span`
  font-size: ${i.fontSizes.xs};
  font-weight: ${i.fontWeights.bold};
  padding: 2px 6px;
  border-radius: 4px;
  text-transform: uppercase;
  color: ${i.colors.white};
  background-color: ${e=>{switch(e.$type){case"footprint":return"#007bff";case"outline":return"#e83e8c";case"template":return"#fd7e14";default:return i.colors.border}}};
`,Za=u.button`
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
`,Qa=u.div`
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
`,ec=u.input`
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
`,tc=u.button`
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
`,nc=e=>e.replace(/[/\\?%*:|"<>]/g,"_")||"Untitled",Ao=(e,t)=>{const r=nc(t);let o=r,s=1;for(;e.has(o);)o=`${r}_${s}`,s++;return e.add(o),o},un=(e,t)=>{const r=new Map;for(const o of t){const[s,a,c]=o;let l="footprints";s==="outline"?l="outlines":s==="template"&&(l="templates");const f=e.folder(l);if(f){const d=a.split("/"),g=d.pop();let m=f,b=l;for(const S of d){const _=`${b}/${S}`;let p=r.get(_);p||(p=m.folder(S)||m,r.set(_,p)),m=p,b=_}g&&m.file(`${g}.js`,c)}}},Fr=(e,t,r,o,s)=>{var a;if((a=r.demo)!=null&&a.svg&&e.file("demo.svg",r.demo.svg),r.outlines){let c=null;for(const[l,f]of Object.entries(r.outlines))(o||!l.startsWith("_"))&&(f.dxf||f.svg)&&(c||(c=e.folder("outlines")),c&&(f.dxf&&c.file(`${l}.dxf`,f.dxf),f.svg&&c.file(`${l}.svg`,f.svg)))}if(r.pcbs&&Object.keys(r.pcbs).length>0){const c=e.folder("pcbs");if(c)for(const[l,f]of Object.entries(r.pcbs)){const d=l.endsWith(".kicad_pcb")?l:`${l}.kicad_pcb`;c.file(d,f)}}if(r.cases){let c=null;for(const[l,f]of Object.entries(r.cases)){const d=!!f.jscad,g=s&&!!f.stl;(d||g)&&(c||(c=e.folder("cases")),c&&(f.jscad&&c.file(`${l}.jscad`,f.jscad),g&&f.stl&&c.file(`${l}.stl`,f.stl)))}}if(o){const c=e.folder("debug");if(c){c.file("raw.txt",t);for(const[l,f]of Object.entries(r))["canonical","points","units"].includes(l)&&c.file(`${l}.yaml`,JSON.stringify(f,null,2))}}},pn=async(e,t)=>{const r=await e.generateAsync({type:"blob",compression:"DEFLATE",compressionOptions:{level:9}}),o=new Date().toISOString().replace(/[:.]/g,"-").split("T")[0];ri.saveAs(r,`${t}-${o}.zip`)},Mr=async(e,t,r,o,s)=>{const a=new wn;a.file("config.yaml",t);const c=a.folder("outputs");c&&Fr(c,t,e,o,s),r&&r.length>0&&un(a,r),await pn(a,"ergogen")},oc=u.span`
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
`;function rc(){return n.jsx(n.Fragment,{children:n.jsxs("span",{children:[Nr()?"⌘":"Ctrl"," ⏎"]})})}const ic=u.div`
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
`,sc=u.div`
  flex-grow: 1;
`,No=u(We)`
  display: none;

  @media (max-width: 475px) {
    display: flex;
  }
`,ac=u.button`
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
`,Wo=u.div`
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  width: 100%;
  flex-grow: 1;
`,cc=u.div`
  display: flex;
  gap: 10px;
  align-items: stretch;
  padding: 10px;

  @media (max-width: 639px) {
    display: none;
  }
`,lc=u.div`
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  height: 100%;
  overflow: hidden;
  padding: 0;
`,Uo=u(la)`
  height: 100%;
`,dc=u.div`
  height: 100%;
  overflow-y: auto;
`,uc=u(vs)`
  position: relative;
  flex-grow: 1;
  min-height: 0;
`,pc=u.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
`,hc=u.div`
  height: 100%;
  overflow-y: auto;
  padding: 0.5rem;

  @media (min-width: 640px) {
    padding: 1rem;
  }
`,fc=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (min-width: 640px) {
    display: none;
  }
`,gc=u.button`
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
`,mc=u.div`
  display: flex;
  height: 100%;
  min-height: 0;
  width: 100%;
`,wc=({pwaState:e})=>{const t=()=>Math.max(200,window.innerWidth*.33),r=()=>Math.max(150,window.innerWidth*.15),o=()=>Math.max(350,window.innerWidth*.15),[s,a]=h.useState({key:"demo.svg",extension:"svg",content:""}),[c,l]=h.useState(!1),f=w=>{a(w),p!=null&&p.showConfig||p==null||p.setShowDownloads(!1)},[d,g]=h.useState({key:-1,type:"",name:"",content:""}),[m,b]=h.useState(!1),[S,_]=h.useState(window.innerWidth<=639),p=ve(),v=!0;h.useEffect(()=>{const w=()=>{_(window.innerWidth<=639)};return window.addEventListener("resize",w),()=>window.removeEventListener("resize",w)},[]),ii(Nr()?"meta+enter":"ctrl+enter",w=>{var E,k;(k=(E=w==null?void 0:w.target)==null?void 0:E.closest)!=null&&k.call(E,".monaco-editor")||p&&(F("shortcut_used",{action:"generate"}),p.generateNow(cn(p),p.injectionInput,{pointsonly:!1,isManual:!0}))},{enableOnFormTags:!0,preventDefault:!0,ignoreEventWhen:w=>{var E,k;return!!((k=(E=w.target)==null?void 0:E.closest)!=null&&k.call(E,".monaco-editor"))}}),h.useEffect(()=>{if(d.key===-1||d.name===""||d.content==="")return;const w=[d.type,d.name,d.content];let E=[];Array.isArray(p==null?void 0:p.injectionInput)&&(E=[...p.injectionInput]);const k=E.length;if(k===0||k===d.key)E.push(w),g({...d,key:k});else{const O=E[d.key];if(O[0]===d.type&&O[1]===d.name&&O[2]===d.content)return;E=E.map((M,N)=>N===d.key?w:M)}p==null||p.setInjectionInput(E)},[p,d]);const j=cn(p),$=ga(p==null?void 0:p.results,s.key,s.extension,j),P=h.useRef(null),D=!!(p!=null&&p.results);if(h.useEffect(()=>{if(!D){P.current=null;return}if(!$.key||!$.extension)return;const w=`${$.key}|${$.extension}`;P.current!==w&&(P.current=w,F("preview_loaded",{preview_type:$.extension,preview_kind:fa($.key)}))},[$.key,$.extension,D]),!p)return null;const A=w=>{const E={...d,name:w.target.value};g(E)},L=w=>{if(!Array.isArray(p==null?void 0:p.injectionInput))return;F("injection_deleted",{injection_type:yr(w.type)});const E=[...p.injectionInput].filter((k,O)=>O!==w.key);if(p.setInjectionInput(E),d.key===w.key)g({key:-1,type:"",name:"",content:""});else if(d.key>=w.key){const k={...d,key:d.key-1};g(k)}},I=()=>{var O;const w=((O=p.getRealtimeConfigInput)==null?void 0:O.call(p))??p.configInput;if(w===void 0)return;F("download_button_clicked",{download_type:"yaml",source:"editor"});const E=document.createElement("a"),k=new Blob([w],{type:"text/yaml"});E.href=URL.createObjectURL(k),E.download="config.yaml",document.body.appendChild(E),E.click(),URL.revokeObjectURL(E.href),document.body.removeChild(E)},z=()=>{var w,E;j&&(F("share_button_clicked",{has_injections:!!((w=p.injectionInput)!=null&&w.length),injections_count:((E=p.injectionInput)==null?void 0:E.length)||0,source:"subheader"}),l(!0))},W=()=>{var w,E,k;!p.results||!j||p.isGenerating||p.isJscadConverting||(F("archive_single_downloaded",{has_injections:!!((w=p.injectionInput)!=null&&w.length),injections_count:((E=p.injectionInput)==null?void 0:E.length)||0,stored_configs_count:((k=p.configs)==null?void 0:k.length)||0,source:"subheader"}),Mr(p.results,j,p.injectionInput,p.debug,p.stlPreview))};return n.jsxs(n.Fragment,{children:[c&&n.jsx(Or,{config:j,injections:p.injectionInput||[],onClose:()=>l(!1)}),n.jsxs(lc,{children:[!p.showSettings&&n.jsxs(ic,{children:[n.jsx(We,{className:p.showConfig?"active":"",onClick:()=>p.setShowConfig(!0),"aria-label":"Show configuration panel","data-testid":"mobile-config-button",children:"Config"}),n.jsx(We,{className:p.showConfig?"":"active",onClick:()=>p.setShowConfig(!1),"aria-label":"Show outputs panel","data-testid":"mobile-outputs-button",children:"Outputs"}),n.jsx(sc,{}),p.showConfig&&n.jsxs(n.Fragment,{children:[n.jsx(ac,{onClick:()=>p.generateNow(j,p.injectionInput,{pointsonly:!1,isManual:!0}),"aria-label":"Generate configuration","data-testid":"mobile-generate-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"refresh"})}),n.jsx(No,{onClick:z,disabled:!j,"aria-label":"Share configuration","data-testid":"mobile-share-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"share"})}),n.jsx(We,{onClick:I,"aria-label":"Download configuration","data-testid":"mobile-download-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]}),!p.showConfig&&n.jsxs(n.Fragment,{children:[n.jsx(No,{onClick:W,disabled:p.isGenerating||p.isJscadConverting,"aria-label":"Download archive of all generated files","data-testid":"mobile-download-outputs-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"archive"})}),n.jsx(We,{onClick:()=>p.setShowDownloads(!p.showDownloads),"aria-label":p.showDownloads?"Hide downloads panel":"Show downloads panel","data-testid":"mobile-downloads-toggle-button",children:n.jsx("span",{className:"material-symbols-outlined",children:p.showDownloads?"expand_content":"collapse_content"})})]})]}),n.jsx(mc,{children:p.showSettings?n.jsxs(n.Fragment,{children:[n.jsx(Kt,{initialWidth:o(),minWidth:150,maxWidth:"70%",side:"left","data-testid":"settings-panel",style:{display:m&&S?"none":void 0},children:n.jsxs(hc,{children:[n.jsxs(pc,{children:[n.jsx(ct,{children:"General"}),n.jsxs(lt,{children:[n.jsx(Ae,{optionId:"autogen",label:"Auto-generate",description:"Automatically generate new outputs and update previews on changes.",setSelected:p.setAutoGen,checked:p.autoGen,"aria-label":"Enable auto-generate"}),n.jsx(Ae,{optionId:"autogen3d",label:"Auto-generate PCB & 3D",description:"Build 3D models and PCB files during generation (can be slow).",setSelected:p.setAutoGen3D,checked:p.autoGen3D,"aria-label":"Enable auto-generate PCB and 3D (slow)"}),n.jsx(Ae,{optionId:"debug",label:"Debug",description:"Include debug files in the outputs.",setSelected:p.setDebug,checked:p.debug,"aria-label":"Enable debug mode"})]}),n.jsx(ct,{children:"Previews (Experimental)"}),n.jsxs(lt,{children:[n.jsx(Ae,{optionId:"kicanvasPreview",label:"KiCad Preview",description:"Render interactive PCB layouts using KiCanvas.",setSelected:p.setKicanvasPreview,checked:p.kicanvasPreview,"aria-label":"Enable KiCad preview (experimental)"}),n.jsx(Ae,{optionId:"stlPreview",label:"STL Preview",description:"Render 3D preview of generated cases.",setSelected:p.setStlPreview,checked:p.stlPreview,"aria-label":"Enable STL preview (experimental)"})]}),n.jsx(ct,{children:"Privacy"}),n.jsx(lt,{children:n.jsx(Ae,{optionId:"sendUsageMetrics",label:"Send Usage Metrics",description:v?"Help improve Ergogen Web UI by sharing anonymous usage statistics.":"Unavailable: this copy of Ergogen Web UI was built without an analytics tag ID, so no usage statistics are sent.",setSelected:p.setSendUsageMetrics,checked:v&&p.sendUsageMetrics,disabled:!v,"aria-label":"Send usage metrics"})}),e&&n.jsxs(n.Fragment,{children:[n.jsx(ct,{children:"Offline"}),n.jsx(lt,{children:n.jsx(La,{isAvailable:e.isAvailable,isInstalled:e.isInstalled,isInstalling:e.isInstalling,onInstall:e.onInstall})})]})]}),n.jsx(na,{setInjectionToEdit:g,deleteInjection:L,injectionToEdit:d,onInjectionSelect:()=>b(!0),"data-testid":"injections-container"})]})}),n.jsx(Oo,{$fullWidth:m&&S,children:n.jsxs(Wo,{children:[S&&n.jsxs(fc,{children:[n.jsxs(wt,{as:"h4",style:{marginTop:0},children:[d.type?d.type.charAt(0).toUpperCase()+d.type.slice(1):"Footprint"," ","name"]}),n.jsx(gc,{onClick:()=>{b(!1),g({key:-1,type:"",name:"",content:""})},"aria-label":"Close editor","data-testid":"mobile-editor-close",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),!S&&n.jsxs(wt,{as:"h4",children:[d.type?d.type.charAt(0).toUpperCase()+d.type.slice(1):"Footprint"," ","name"]}),n.jsx(ma,{value:d.name,onChange:A,disabled:d.key===-1,"aria-label":`${d.type?d.type.charAt(0).toUpperCase()+d.type.slice(1):"Footprint"} name`,"data-testid":"footprint-name-input"}),n.jsxs(wt,{as:"h4",children:[d.type?d.type.charAt(0).toUpperCase()+d.type.slice(1):"Footprint"," ","code"]}),n.jsx(js,{injection:d,setInjection:g,options:{readOnly:d.key===-1}})]})})]}):n.jsxs(n.Fragment,{children:[p.showConfig&&n.jsx(Kt,{initialWidth:t(),minWidth:250,maxWidth:"60%",side:"left","data-testid":"config-panel",children:n.jsxs(Wo,{children:[n.jsx(uc,{"data-testid":"config-editor"}),n.jsxs(cc,{children:[n.jsx(Ze,{onClick:()=>p.generateNow(j,p.injectionInput,{pointsonly:!1,isManual:!0}),"aria-label":"Generate configuration","data-testid":"generate-button",children:n.jsxs("span",{style:{display:"flex",alignItems:"center",width:"100%",justifyContent:"center"},children:[n.jsx("span",{children:"Generate"}),n.jsx(oc,{children:rc()})]})}),n.jsx(We,{onClick:I,"aria-label":"Download configuration","data-testid":"download-config-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]})]})}),n.jsx(Oo,{$fullWidth:!p.showConfig,children:p.showDownloads?n.jsxs(n.Fragment,{children:[n.jsx(Fo,{children:n.jsx(Uo,{"data-testid":`${$.key}-file-preview`,previewExtension:$.extension,previewKey:`${$.key}-${p.resultsVersion}`,previewContent:$.content})}),n.jsx(Kt,{initialWidth:r(),minWidth:105,maxWidth:"30%",side:"right","data-testid":"downloads-panel",children:n.jsx(dc,{children:n.jsx(Ns,{setPreview:f,previewKey:$.key,"data-testid":"downloads-container"})})})]}):n.jsx(Fo,{children:n.jsx(Uo,{"data-testid":`${$.key}-file-preview`,previewExtension:$.extension,previewKey:`${$.key}-${p.resultsVersion}`,previewContent:$.content})})})]})})]})]})},bc={label:"Absolem",author:"MrZealot",value:`meta:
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
    distance: 223.7529778`},xc={label:"Atreus",author:"MrZealot",value:`points:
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
`},yc={label:"A. Dux",author:"tapioki",value:`meta:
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
`},kc={label:"Corney Island",author:"ceoloide",value:`points:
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
          rotate: 90`},hn={label:"Empty YAML configuration",author:"ceoloide",value:`meta:
  engine: 4.1.0
units:
points:
  zones:
    matrix:
outlines:
pcbs:
cases:
`},_c={label:"Wubbo",author:"cache.works",value:`meta:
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
`},vc={label:"Sweep-like",author:"jcmkk3",value:`meta:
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
`},jc={label:"Reviung41",author:"jcmkk3",value:`meta:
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
`},$c={label:"Tiny20",author:"enzocoralc",value:`meta:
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
`},Cc={label:"Alpha",author:"jcmkk3",value:`points:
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
`},Sc={label:"Plank",author:"cache.works",value:`meta:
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
`},Ec={label:"Curly-45",author:"peterjc",value:`meta:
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
`},Ic={label:"Briefs 56",author:"ceoloide",value:`# Inspired by the Dygma Sonsei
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
`},Pc={label:"Willy 50",author:"ceoloide",value:`# Inspired by the Keychron Orca Echo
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
`},Lc=[hn],zc=[bc,xc],Rc=[yc,kc,vc,jc,$c],Dc=[_c,Cc,Sc,Ec,Ic,Pc],Ac=[{label:"Empty configurations",options:Lc},{label:"Simple (points only)",options:zc},{label:"Complete (with pcb)",options:Rc},{label:"Miscellaneous",options:Dc}],Nc=e=>{var o;const t=ge.load(e.value),r=((o=t==null?void 0:t.meta)==null?void 0:o.engine)??(t==null?void 0:t["meta.engine"]);return r===null?void 0:r},Wc=(e,t=nt())=>{const r=Nc(e);return r===void 0?!0:typeof r=="string"&&Di(t,r)},Uc=(e=nt())=>Ac.map(t=>({...t,options:t.options.filter(r=>Wc(r,e))})).filter(t=>t.options.length>0),Oc=async e=>new Promise((t,r)=>{const o=new FileReader;o.onload=s=>{var a;(a=s.target)!=null&&a.result&&typeof s.target.result=="string"?t(s.target.result):r(new Error("Failed to read file as text"))},o.onerror=()=>r(new Error("Failed to read file")),o.readAsText(e)}),Fc=async e=>{const r=e.name.toLowerCase().split(".").pop(),o=r==="zip"||r==="ekb";if(rn(e.size,o),r==="yaml"||r==="yml"||r==="json")return{config:await Oc(e),footprints:[],outlines:[],templates:[]};if(o){const s=await e.arrayBuffer(),a=await Fi(s),c=a.injections.filter(d=>d.type==="footprint").map(d=>({name:d.name,content:d.content})),l=a.injections.filter(d=>d.type==="outline").map(d=>({name:d.name,content:d.content})),f=a.injections.filter(d=>d.type==="template").map(d=>({name:d.name,content:d.content}));return{config:a.config,footprints:c,outlines:l,templates:f}}else throw new Error("Unsupported file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb")},fn=()=>n.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",fill:"currentColor",className:"bi bi-github",viewBox:"0 0 98 96",children:n.jsx("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z",fill:"currentColor"})}),Mo=()=>n.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 4.2333332 4.2333335",version:"1.1",fill:"currentColor",children:[n.jsxs("defs",{children:[n.jsxs("linearGradient",{id:"linearGradient6924-6",children:[n.jsx("stop",{style:{stopColor:"#ffffff",stopOpacity:0},offset:"0"}),n.jsx("stop",{offset:"0.49517274",style:{stopColor:"#ffffff",stopOpacity:.3}}),n.jsx("stop",{style:{stopColor:"#ffffff",stopOpacity:.3},offset:"1"})]}),n.jsx("linearGradient",{id:"linearGradient6918-3",x1:"42519.285",y1:"-7078.7891",x2:"42575.336",y2:"-6966.9307",gradientUnits:"userSpaceOnUse",href:"#linearGradient6924-6"})]}),n.jsxs("g",{transform:"matrix(0.06551432,0,0,0.06551432,-2.232417,-1.431776)",children:[n.jsx("path",{id:"path6733-5",style:{fontVariationSettings:"normal",opacity:1,vectorEffect:"none",fill:"url(#linearGradient6918-3)",fillOpacity:1,stroke:"none",strokeWidth:3.67846,strokeLinecap:"butt",strokeLinejoin:"miter",strokeMiterlimit:2,strokeDashoffset:0,strokeOpacity:1,paintOrder:"stroke markers fill",stopColor:"#000000",stopOpacity:1},d:"m 42519.285,-7078.7891 a 0.76086879,0.56791688 0 0 0 -0.738,0.6739 l 33.586,125.8886 a 87.182358,87.182358 0 0 0 39.381,-33.7636 l -71.565,-92.5196 a 0.76086879,0.56791688 0 0 0 -0.664,-0.2793 z",transform:"matrix(0.37058478,0,0,0.37058478,-15690.065,2662.0533)"}),n.jsx("path",{id:"path360787",style:{opacity:1,fill:"#ffffff",fillOpacity:1,strokeWidth:17.0055,paintOrder:"markers fill stroke",stopColor:"#000000"},d:"m 11249.461,-1883.6961 c -12.74,0 -23.067,10.3275 -23.067,23.0671 0,4.3335 1.22,8.5795 3.522,12.2514 l 19.232,-24.8636 c 0.138,-0.1796 0.486,-0.1796 0.624,0 l 19.233,24.8646 c 2.302,-3.6721 3.523,-7.9185 3.523,-12.2524 0,-12.7396 -10.327,-23.0671 -23.067,-23.0671 z",transform:"matrix(1.4006354,0,0,1.4006354,-15690.065,2662.0533)"})]})]}),Bo=()=>n.jsx("svg",{width:"16",height:"16",viewBox:"0 0 212 212",fill:"none",stroke:"currentColor",children:n.jsxs("g",{transform:"translate(6,6)",children:[n.jsx("path",{d:"M58 168 v-98 a50 50 0 0 1 50-50 h20",strokeWidth:"25"}),n.jsx("path",{d:"M58 168 v-30 a50 50 0 0 1 50-50 h20",strokeWidth:"25"}),n.jsx("circle",{cx:"142",cy:"20",r:"18",strokeWidth:"15"}),n.jsx("circle",{cx:"142",cy:"88",r:"18",strokeWidth:"15"}),n.jsx("circle",{cx:"58",cy:"180",r:"18",strokeWidth:"15"})]})}),gn=u.div`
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
`,Mc=u.div`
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
`,Bc=u.div`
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
`,Tc=u.div`
  background-color: ${i.colors.backgroundLight};
  border: 3px dashed ${i.colors.accent};
  border-radius: 8px;
  padding: 2rem;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.text};
  text-align: center;
`,Gc=u.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;

  @media (max-width: 640px) {
    padding: 1rem 0.5rem;
  }
`,Hc=u.h1`
  font-size: ${i.fontSizes.h1};
  text-align: center;
  margin-bottom: 1rem;
`,Vc=u.p`
  font-size: ${i.fontSizes.lg};
  text-align: center;
  margin-bottom: 3rem;
  color: ${i.colors.textDark};
`,Kc=u.div`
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
`,qc=u.div`
  display: flex;
  gap: 0.5rem;
  width: 100%;
  min-width: 0;

  button {
    flex-shrink: 0;
  }
`,Jc=u.div`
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
`,Yc=u.div`
  position: relative;
  display: flex;
  align-items: center;
  flex-shrink: 0;
  user-select: none;
`,Xc=u.button`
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
`,Zc=u.div`
  width: 1px;
  background-color: ${i.colors.border};
  margin: 0.75rem 0;
  flex-shrink: 0;
`,Qc=u.input`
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
`,el=u.div`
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
`,Jt=u.div`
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
`,tl=u(he)`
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
`,nl=u.input`
  display: none;
`,To=u.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
`,Go=u.div`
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
`,ol=u.img`
  width: 100%;
  height: 150px;
  object-fit: contain;
  padding: 8px;
  box-sizing: border-box;
  background-color: ${i.colors.backgroundLighter};
`,Ho=u.div`
  padding: 1rem;
  font-weight: ${i.fontWeights.semiBold};
  text-align: center;
`,rl=u.div`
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
`,il=u.div`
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
`,sl=()=>{const e=nt(),t=h.useMemo(()=>Uc(e).flatMap(y=>y.options).filter(y=>y.label!=="Empty YAML configuration"),[e]),r=mn(),o=ve(),[s,a]=h.useState(""),[c,l]=h.useState("github"),[f,d]=h.useState(!1),[g,m]=h.useState(!1),b=f||g,[S,_]=h.useState(!1),p=h.useRef(null),[v,j]=h.useState(!1);h.useEffect(()=>{const y=G=>{p.current&&!p.current.contains(G.target)&&j(!1)};return document.addEventListener("mousedown",y),()=>document.removeEventListener("mousedown",y)},[]);const[$,P]=h.useState(!1),D=y=>{a(y),y.includes("github.com/")?l("github"):y.includes("codeberg.org/")?l("codeberg"):(y.startsWith("http://")||y.startsWith("https://")||y.includes("/")&&!y.includes("github.com/")&&!y.includes("codeberg.org/")&&y.split("/")[0].includes("."))&&l("forgejo")},{currentConflict:A,processInjectionsWithConflictResolution:L,handleConflictResolution:I,handleConflictCancel:z}=St({setInjectionInput:y=>o==null?void 0:o.setInjectionInput(y),setConfigInput:y=>o==null?void 0:o.setConfigInput(y),generateNow:async(y,G,X)=>{o&&await o.generateNow(y,G,X)},getCurrentInjections:()=>(o==null?void 0:o.injectionInput)||[],onComplete:async()=>{_(!0)},setError:y=>o==null?void 0:o.setError(y)});h.useEffect(()=>{const y=new URLSearchParams(window.location.search),G=y.has("github")||y.has("codeberg")||y.has("forgejo")||y.has("gitea");(S||G)&&(o!=null&&o.configInput)&&(r("/"),_(!1))},[S,o==null?void 0:o.configInput,r]),h.useEffect(()=>{var y;(y=o==null?void 0:o.pruneDeletedConfigs)==null||y.call(o)},[o]);const W=async y=>{if(o){const G=y===hn.value;let X="unknown";if(G)X="empty_configuration";else{const re=t.find(q=>q.value===y);re&&(X=re.label.toLowerCase().replace(/\s+/g,"_"))}F("example_loaded",{example_name:X,is_empty:G}),o.createNewConfig(y),await o.generateNow(y,o.injectionInput,{pointsonly:!1}),_(!0)}},w=async y=>{if(o){const G=o.configs.find(X=>X.id===y);G&&(o.selectConfig(y),F("saved_config_loaded",{stored_configs_count:o.configs.length}),await o.generateNow(G.config,o.injectionInput,{pointsonly:!1}),_(!0))}},k=[...(o==null?void 0:o.configs)||[]].sort((y,G)=>new Date(G.updatedAt).getTime()-new Date(y.updatedAt).getTime()).slice(0,4),O=async(y,G,X,re,q=null,ae)=>{if(!o)throw new Error("Configuration context not available");const ie=$r(y,G,X);await L(ie,re,q,ae)},M=async(y,G)=>{await I(y,G)},N=()=>{z(),d(!1),m(!1),o==null||o.setIsGenerating(!1)},H=()=>{if(!s||!o)return;const{setError:y,clearError:G,setIsGenerating:X}=o;m(!0),X(!0),G(),F("repo_loaded",{provider:c});const re=Pr(c,s);if("error"in re){y(re.error),m(!1),X(!1);return}Er(re.url).then(async q=>{if(o){q.rateLimitWarning&&y(q.rateLimitWarning);try{o.createNewConfig(q.config),await O(q.footprints,q.outlines,q.templates||[],q.config)}catch(ae){throw new Error(`Failed to process footprints: ${ae instanceof Error?ae.message:"Unknown error"}`)}}}).catch(q=>{y(`Failed to load from ${c==="github"?"GitHub":c==="codeberg"?"Codeberg":"Forgejo/Gitea"} repository: ${q.message}`),o==null||o.setInfo(null),m(!1),X(!1)}).finally(()=>{m(!1)})},ee=h.useRef(null),Z=()=>{var y;(y=ee.current)==null||y.click()},B=async y=>{if(!o)return;const{setError:G,clearError:X,setIsGenerating:re}=o;d(!0),re(!0),X(),F("local_file_loaded",{file_type:vi(y.name),file_size:y.size});try{const q=await Fc(y);o.createNewConfig(q.config),await O(q.footprints,q.outlines,q.templates||[],q.config)}catch(q){G(`Failed to load local file: ${q instanceof Error?q.message:"Unknown error"}`),o.setInfo(null),d(!1),re(!1)}finally{d(!1)}},T=async y=>{var X;const G=(X=y.target.files)==null?void 0:X[0];G&&(y.target.value="",await B(G))},U=y=>{y.preventDefault(),y.stopPropagation(),!b&&P(!0)},V=y=>{y.preventDefault(),y.stopPropagation()},te=y=>{if(y.preventDefault(),y.stopPropagation(),b)return;const G=y.currentTarget,X=y.relatedTarget;(!X||!G.contains(X))&&P(!1)},K=async y=>{if(y.preventDefault(),y.stopPropagation(),b)return;P(!1);const G=Array.from(y.dataTransfer.files),X=[".yaml",".yml",".json",".zip",".ekb"],re=G.find(q=>{const ae=q.name.toLowerCase();return X.some(ie=>ae.endsWith(ie))});re?await B(re):G.length>0&&o&&o.setError("Invalid file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb")};return n.jsxs(Mc,{$isDragging:$,onDragEnter:U,onDragOver:V,onDragLeave:te,onDrop:K,"data-testid":"welcome-page-wrapper",children:[n.jsx(Bc,{$isVisible:$,children:n.jsx(Tc,{children:"Drop file here to load configuration"})}),A&&n.jsx(vt,{injectionName:A.name,injectionType:A.type,onResolve:M,onCancel:N,"data-testid":"conflict-dialog"}),n.jsxs(Gc,{children:[n.jsx(Hc,{children:"Ergogen Web UI"}),n.jsxs(Vc,{children:["A web-based interface for Ergogen, the ergonomic keyboard generator.",n.jsx("br",{}),"Start a new design below."]}),n.jsxs(Kc,{children:[n.jsxs(qt,{children:[n.jsx("h2",{children:"Start Fresh"}),n.jsx("p",{children:"Begin with a completely blank slate."}),n.jsx(he,{onClick:()=>W(hn.value),"aria-label":"Start with empty configuration","data-testid":"empty-config-button",children:"Empty Configuration"})]}),n.jsxs(qt,{children:[n.jsx("h2",{children:"From Local File"}),n.jsx("p",{children:"Load a configuration from your computer. Supports *.yaml, *.json, *.zip, and *.ekb files."}),n.jsx(nl,{ref:ee,type:"file",accept:".yaml,.yml,.json,.zip,.ekb",onChange:T,disabled:b,"aria-label":"Select local file to load","data-testid":"local-file-input"}),n.jsx(he,{onClick:Z,disabled:b,"aria-label":"Select local file to load","data-testid":"local-file-button",children:f?n.jsxs(n.Fragment,{children:[n.jsx(gn,{})," Loading..."]}):"Choose File"})]}),n.jsxs(qt,{children:[n.jsx("h2",{children:"From Repo"}),n.jsx("p",{children:'Link to a YAML config file on a Git provider (e.g. GitHub, Codeberg, Forgejo), or simply a repository name like "user/repo".'}),n.jsx(qc,{children:n.jsxs(Jc,{children:[n.jsxs(Yc,{ref:p,children:[n.jsxs(Xc,{type:"button",onClick:()=>j(!v),disabled:b,"aria-label":"Repository provider source","data-testid":"repo-provider-trigger",children:[c==="github"?n.jsx(fn,{}):c==="codeberg"?n.jsx(Mo,{}):n.jsx(Bo,{}),n.jsx("span",{className:"material-symbols-outlined",children:"arrow_drop_down"})]}),v&&n.jsxs(el,{children:[n.jsxs(Jt,{$active:c==="github",onClick:()=>{l("github"),j(!1)},children:[n.jsx(fn,{}),"GitHub"]}),n.jsxs(Jt,{$active:c==="codeberg",onClick:()=>{l("codeberg"),j(!1)},children:[n.jsx(Mo,{}),"Codeberg"]}),n.jsxs(Jt,{$active:c==="forgejo",onClick:()=>{l("forgejo"),j(!1)},children:[n.jsx(Bo,{}),"Forgejo"]})]})]}),n.jsx(Zc,{}),n.jsx(Qc,{placeholder:c==="forgejo"?"host/user/repo":"user/repo",value:s,onChange:y=>D(y.target.value),onKeyDown:y=>{y.key==="Enter"&&!b&&s.trim()!==""&&(y.preventDefault(),H())},disabled:b,"aria-label":"Repository URL or path","data-testid":"repo-input"}),n.jsx(tl,{onClick:H,disabled:b||!s,"aria-label":"Load configuration from repository","data-testid":"repo-load-button",children:g?n.jsx(gn,{}):n.jsx("span",{className:"material-symbols-outlined",style:{display:"block"},children:"cloud_download"})})]})})]})]}),k.length>0&&n.jsxs(n.Fragment,{children:[n.jsx("h2",{style:{textAlign:"center",marginBottom:"2rem",fontSize:i.fontSizes.h2},children:"Pick up where you left"}),n.jsx(To,{style:{marginBottom:"3rem"},children:k.map(y=>n.jsxs(Go,{onClick:()=>w(y.id),"aria-label":`Load ${y.name} configuration`,"data-testid":`saved-config-${y.name.toLowerCase().replace(/\s+/g,"-")}`,children:[y.previewSvg?n.jsx(rl,{dangerouslySetInnerHTML:{__html:y.previewSvg}}):n.jsx(il,{children:n.jsx("span",{className:"material-symbols-outlined",children:"keyboard_off"})}),n.jsx(Ho,{children:y.name})]},y.id))})]}),n.jsx("h2",{style:{textAlign:"center",marginBottom:"2rem",fontSize:i.fontSizes.h2},children:"Or start from an example"}),n.jsx(To,{children:t.map(y=>n.jsxs(Go,{onClick:()=>W(y.value),"aria-label":`Load ${y.label} example`,"data-testid":`example-${y.label.toLowerCase().replace(/\s+/g,"-")}`,children:[n.jsx(ol,{src:`/images/previews/${y.label.toLowerCase().replace(/[\s()]/g,"_")}.svg`,alt:`${y.label} preview`}),n.jsx(Ho,{children:y.label})]},y.label))})]})]})},Br=({versionInfo:e,"data-testid":t})=>{const[r,o]=h.useState(!1),s=h.useRef(null),a=()=>{s.current&&clearTimeout(s.current),o(!0)},c=()=>{s.current=setTimeout(()=>{o(!1)},250)},l=()=>{s.current&&clearTimeout(s.current)},f=()=>{s.current=setTimeout(()=>{o(!1)},250)},d=g=>{g.stopPropagation(),o(m=>!m)};return h.useEffect(()=>{if(!r)return;const g=()=>{o(!1)};return window.addEventListener("click",g),()=>{window.removeEventListener("click",g)}},[r]),h.useEffect(()=>()=>{s.current&&clearTimeout(s.current)},[]),n.jsxs(al,{onMouseEnter:a,onMouseLeave:c,"data-testid":t,children:[n.jsx(cl,{onClick:d,"data-testid":t&&`${t}-badge`,"aria-label":"Custom Ergogen version indicator",children:n.jsx("span",{className:"material-symbols-outlined",children:"science"})}),r&&n.jsxs(ll,{onMouseEnter:l,onMouseLeave:f,onClick:g=>g.stopPropagation(),"data-testid":t&&`${t}-popover`,children:[n.jsx(dl,{children:"Custom Ergogen Version"}),n.jsx(ul,{children:"This website is running a custom version of Ergogen for development and preview purposes."}),n.jsxs(pl,{href:e.url,target:"_blank",rel:"noopener noreferrer","data-testid":t&&`${t}-link`,children:[n.jsx("span",{children:e.label}),n.jsx("span",{className:"material-symbols-outlined open-icon",children:"open_in_new"})]})]})]})},al=u.span`
  position: relative;
  display: inline-flex;
  align-items: center;
  transform: translateY(-5px);
`,cl=u.span`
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
`,ll=u.div`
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
`,dl=u.div`
  font-size: 12px;
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
`,ul=u.div`
  font-size: 11px;
  color: ${i.colors.textDark};
  line-height: 1.4;
`,pl=u.a`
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
`,hl=jt`
  0%   { box-shadow: 0 0 0 0   ${i.colors.accent}99; }
  70%  { box-shadow: 0 0 0 6px ${i.colors.accent}00; }
  100% { box-shadow: 0 0 0 0   ${i.colors.accent}00; }
`,fl=jt`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,gl=u.button`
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
  animation: ${hl} ${e=>e.$isUpdating?"0.6s":"2s"}
    ease-out infinite;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease;

  .material-symbols-outlined {
    font-size: 14px !important;
    ${e=>e.$isUpdating&&sr`
        animation: ${fl} 1s linear infinite;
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
`,ml=({onClick:e,"data-testid":t})=>{const[r,o]=h.useState(!1),s=()=>{o(!0),e()};return n.jsxs(gl,{onClick:s,disabled:r,$isUpdating:r,"aria-label":r?"Updating version...":"Update available — click to reload and apply","data-testid":t??"update-chip",children:[n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:r?"sync":"update"}),r?"Updating version...":"Update Available"]})},wl=u.header`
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
`,bl=u.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-direction: row;
  flex-grow: 1;
  min-width: 0;
  width: 100%;
`,xl=u.div`
  display: flex;
  align-items: center;
  gap: 10px;
`,yl=u.div`
  display: flex;
  align-items: center;
  gap: 6px;
`,kl=u.div`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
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
`,_l=u(Pt)`
  flex-shrink: 0;
`,vl=u(Pt)`
  background-color: ${i.colors.accent};
  border-color: ${i.colors.accent};

  &:hover {
    background-color: ${i.colors.accentDark};
    border-color: ${i.colors.accentDarker};
  }

  @media (max-width: 375px) {
    display: none;
  }
`,jl=u.span`
  @media (max-width: 510px) {
    display: none;
  }
`,Vo=u(Pt)`
  @media (max-width: 475px) {
    display: none;
  }
`,$l=u(dr)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,Cl=u.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,Sl=({onUpdate:e})=>{const t=ve(),r=mn(),o=lr(),{activeConfigId:s,activeConfigName:a,configs:c,isPreview:l,renameConfig:f,duplicateConfig:d,deleteConfig:g,savePreviewConfig:m}=t||{},[b,S]=h.useState(!1),[_,p]=h.useState(!1),[v,j]=h.useState(""),$=()=>{a&&s&&(j(a),p(!0))},P=N=>{N&&N.stopPropagation(),!(f&&s&&v.trim()&&!f(s,v.trim()))&&p(!1)},D=N=>{N&&N.stopPropagation(),p(!1)},A=N=>{N.key==="Enter"?P():N.key==="Escape"&&p(!1)},L=N=>{N.stopPropagation(),d&&s&&d(s)},I=N=>{N.stopPropagation(),s&&a&&g&&window.confirm(`Are you sure you want to delete "${a}"?`)&&(g(s),(c&&c.length<=1||s)&&r("/new"))},z=()=>{t==null||t.setShowSettings(!(t!=null&&t.showSettings))},W=()=>{t==null||t.setShowSettings(!1),t==null||t.selectConfig(null),r("/new")},w=cn(t),E=()=>{var N,H,ee;!(t!=null&&t.results)||!w||t!=null&&t.isGenerating||t!=null&&t.isJscadConverting||(F("archive_single_downloaded",{has_injections:!!((N=t.injectionInput)!=null&&N.length),injections_count:((H=t.injectionInput)==null?void 0:H.length)||0,stored_configs_count:((ee=t.configs)==null?void 0:ee.length)||0,source:"header"}),Mr(t.results,w,t.injectionInput,t.debug,t.stlPreview))},k=()=>{var N,H;!t||!w||(F("share_button_clicked",{has_injections:!!((N=t.injectionInput)!=null&&N.length),injections_count:((H=t.injectionInput)==null?void 0:H.length)||0,source:"header"}),S(!0))},O=()=>{t==null||t.setShowSideNav(!(t!=null&&t.showSideNav))},M=h.useMemo(()=>xn("github:ceoloide/ergogen#v4.3.0"),[]);return n.jsxs(n.Fragment,{children:[b&&n.jsx(Or,{config:w,injections:(t==null?void 0:t.injectionInput)||[],onClose:()=>S(!1),"data-testid":"share-dialog"}),n.jsxs(wl,{children:[n.jsxs(bl,{children:[n.jsx(_l,{onClick:O,"aria-label":t!=null&&t.showSideNav?"Hide navigation panel":"Show navigation panel","data-testid":"side-nav-toggle-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"side_navigation"})}),n.jsxs(yl,{children:[n.jsx($l,{to:"/","aria-label":"Go to home page","data-testid":"logo-button",children:n.jsx(Cl,{src:"/ergogen.png",alt:"Ergogen logo"})}),n.jsxs(kl,{children:["Ergogen",M.isCustom&&n.jsx(Br,{versionInfo:M,"data-testid":"header-dev-chip"})]})]}),a&&n.jsxs(n.Fragment,{children:[n.jsx(Il,{children:"/"}),n.jsxs(El,{"data-testid":"header-active-config-name",$isEditing:_,onClick:!_&&!l?$:void 0,children:[l&&n.jsx(Ll,{"data-testid":"header-shared-icon",children:n.jsx("span",{className:"material-symbols-outlined",children:"link"})}),_?n.jsxs(n.Fragment,{children:[n.jsx(Pl,{type:"text",value:v,onChange:N=>j(N.target.value),onBlur:P,onKeyDown:A,autoFocus:!0,"data-testid":"header-config-name-input","aria-label":"Edit configuration name"}),n.jsxs(Yt,{className:"header-actions-always-visible",children:[n.jsx(Ye,{onMouseDown:N=>{N.preventDefault()},onClick:P,"aria-label":"Confirm rename","data-testid":"header-confirm-rename-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"check"})}),n.jsx(Ye,{onMouseDown:N=>{N.preventDefault()},onClick:D,"aria-label":"Cancel rename","data-testid":"header-cancel-rename-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]})]}):l?n.jsxs(n.Fragment,{children:[n.jsx(qo,{"data-testid":"header-config-name-text",children:a}),n.jsx(Yt,{className:"header-actions-always-visible",children:n.jsx(Ye,{onClick:N=>{N.stopPropagation(),m==null||m()},"aria-label":"Save preview configuration","data-testid":"header-save-preview-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"save"})})})]}):n.jsxs(n.Fragment,{children:[n.jsx(qo,{title:"Click to rename","data-testid":"header-config-name-text",children:a}),n.jsxs(Yt,{className:"header-actions-hover",children:[n.jsx(Ye,{onClick:$,"aria-label":"Rename configuration","data-testid":"header-rename-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),n.jsx(Ko,{onClick:L,"aria-label":"Duplicate configuration","data-testid":"header-duplicate-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"content_copy"})}),n.jsx(Ko,{onClick:I,"aria-label":"Delete configuration","data-testid":"header-delete-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"delete"})})]})]})]})]})]}),n.jsxs(xl,{children:[e&&n.jsx(ml,{onClick:e,"data-testid":"header-update-chip"}),o.pathname==="/"&&n.jsxs(n.Fragment,{children:[n.jsxs(vl,{onClick:W,"aria-label":"Start new configuration","data-testid":"new-config-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"add_2"}),n.jsx(jl,{children:"New"})]}),n.jsx(Vo,{onClick:E,disabled:(t==null?void 0:t.isGenerating)||(t==null?void 0:t.isJscadConverting),"aria-label":"Download archive of all generated files","data-testid":"header-download-outputs-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"archive"})}),n.jsx(Vo,{onClick:k,disabled:!(t!=null&&t.configInput),"aria-label":"Share configuration","data-testid":"header-share-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"share"})})]}),o.pathname!=="/new"&&n.jsx(Pt,{onClick:z,"aria-label":t!=null&&t.showSettings?"Hide settings panel":"Show settings panel","data-testid":"settings-button",children:n.jsx("span",{className:"material-symbols-outlined",children:t!=null&&t.showSettings?"keyboard_alt":"settings"})})]})]})]})},El=u.div`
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
`,Ko=u(Ye)`
  @media (max-width: 767px) {
    display: none;
  }
`,Il=u.span`
  color: ${i.colors.textDark};
  font-size: ${i.fontSizes.sm};
  font-weight: ${i.fontWeights.semiBold};
  user-select: none;
  @media (max-width: 639px) {
    display: none;
  }
`,qo=u.span`
  font-size: ${i.fontSizes.bodySmall};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.text};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  user-select: none;
`,Pl=u.input`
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
`,Ll=u.div`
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
`,zl=jt`
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(400%);
  }
`,Rl=u.div`
  position: fixed;
  top: 45px;
  left: 0;
  right: 0;
  width: 100%;
  height: 3px;
  background-color: transparent;
  overflow: hidden;
  z-index: 1000;
`,Dl=u.div`
  height: 100%;
  width: 25%;
  background-color: ${i.colors.accent};
  animation: ${zl} 1.5s ease-in-out infinite;
`,Al=({visible:e,"data-testid":t})=>e?n.jsx(Rl,{role:"progressbar","aria-label":"Loading","data-testid":t,children:n.jsx(Dl,{})}):null,dt={info:{background:i.colors.info,text:i.colors.infoDark},warning:{background:i.colors.warning,text:i.colors.warningDark},error:{background:i.colors.error,text:i.colors.errorDark},success:{background:i.colors.success,text:i.colors.successDark}},ut=u.span.attrs({className:"material-symbols-outlined"})`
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
`,Nl=u.div`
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
`,Wl=()=>{const e=ve();if(!e)return null;const{error:t,deprecationWarning:r,skippedWarning:o,info:s,clearError:a,clearWarning:c,clearSkippedWarning:l,clearInfo:f}=e;return n.jsxs(Nl,{"data-testid":"banners-container",children:[s&&n.jsxs(ft,{type:"info","data-testid":"info-banner",children:[n.jsxs(pt,{children:[n.jsx(ut,{children:"info"}),n.jsx(ht,{children:s})]}),n.jsx(gt,{onClick:f,"aria-label":"Close info message","data-testid":"close-info-banner",children:"×"})]}),r&&n.jsxs(ft,{type:"warning","data-testid":"warning-banner",children:[n.jsxs(pt,{children:[n.jsx(ut,{children:"warning"}),n.jsx(ht,{children:r})]}),n.jsx(gt,{onClick:c,"aria-label":"Close warning message","data-testid":"close-warning-banner",children:"×"})]}),o&&n.jsxs(ft,{type:"warning","data-testid":"skipped-injections-banner",children:[n.jsxs(pt,{children:[n.jsx(ut,{children:"warning"}),n.jsx(ht,{children:o})]}),n.jsx(gt,{onClick:l,"aria-label":"Close feature warning message","data-testid":"close-skipped-banner",children:"×"})]}),t&&n.jsxs(ft,{type:"error","data-testid":"error-banner",children:[n.jsxs(pt,{children:[n.jsx(ut,{children:"error"}),n.jsx(ht,{children:t})]}),n.jsx(gt,{onClick:a,"aria-label":"Close error message","data-testid":"close-error-banner",children:"×"})]})]})},Ul=()=>n.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",fill:"currentColor",className:"bi bi-discord",viewBox:"0 0 16 16",children:n.jsx("path",{d:"M13.545 2.907a13.2 13.2 0 0 0-3.257-1.011.05.05 0 0 0-.052.025c-.141.25-.297.577-.406.833a12.2 12.2 0 0 0-3.658 0 8 8 0 0 0-.412-.833.05.05 0 0 0-.052-.025c-1.125.194-2.22.534-3.257 1.011a.04.04 0 0 0-.021.018C.356 6.024-.213 9.047.066 12.032q.003.022.021.037a13.3 13.3 0 0 0 3.995 2.02.05.05 0 0 0 .056-.019q.463-.63.818-1.329a.05.05 0 0 0-.01-.059l-.018-.011a9 9 0 0 1-1.248-.595.05.05 0 0 1-.02-.066l.015-.019q.127-.095.248-.195a.05.05 0 0 1 .051-.007c2.619 1.196 5.454 1.196 8.041 0a.05.05 0 0 1 .053.007q.121.1.248.195a.05.05 0 0 1-.004.085 8 8 0 0 1-1.249.594.05.05 0 0 0-.03.03.05.05 0 0 0 .003.041c.24.465.515.909.817 1.329a.05.05 0 0 0 .056.019 13.2 13.2 0 0 0 4.001-2.02.05.05 0 0 0 .021-.037c.334-3.451-.559-6.449-2.366-9.106a.03.03 0 0 0-.02-.019m-8.198 7.307c-.789 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.45.73 1.438 1.613 0 .888-.637 1.612-1.438 1.612m5.316 0c-.788 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.451.73 1.438 1.613 0 .888-.631 1.612-1.438 1.612"})}),Jo=({label:e,version:t,url:r,isCustom:o=!1,"data-testid":s,devBadgeTestId:a})=>{const c=()=>{window.open(r,"_blank","noopener,noreferrer")};return n.jsxs(Ol,{onClick:c,$hasDevBadge:o,"aria-label":`View ${e==="Ergogen"?"Ergogen":`Ergogen ${e}`} ${t} on GitHub`,"data-testid":s,children:[n.jsx(fn,{}),n.jsxs(Fl,{children:[n.jsx(Ml,{children:e}),n.jsx(Bl,{$isCustom:o,children:t})]}),o&&n.jsx(Tl,{"data-testid":a,children:n.jsx(Gl,{children:"DEV"})})]})},Ol=u.button`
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
`,Fl=u.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  line-height: 1.1;
  min-width: 0;
`,Ml=u.span`
  font-size: 10px;
  font-weight: ${i.fontWeights.bold};
  color: ${i.colors.white};
  white-space: nowrap;
`,Bl=u.span`
  font-size: 8px;
  color: ${e=>e.$isCustom?i.colors.accent:i.colors.textDark};
  white-space: nowrap;
`,Tl=u.div`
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
`,Gl=u.span`
  font-size: 8px;
  font-weight: ${i.fontWeights.bold};
  color: ${i.colors.accent};
  transform: rotate(-90deg);
  white-space: nowrap;
  line-height: 1;
`,Hl=({isOpen:e,onClose:t,"data-testid":r})=>{const o=h.useRef(e),[s,a]=h.useState(e),[c,l]=h.useState(360),f=h.useRef(!1),d=h.useRef(0),g=h.useRef(360),m=ve(),b=mn(),S=$t.version,{configs:_,activeConfigId:p,selectConfig:v,renameConfig:j,duplicateConfig:$,deleteConfig:P,setIsBulkDownloadOpen:D}=m||{},[A,L]=h.useState(""),[I,z]=h.useState(null),[W,w]=h.useState(""),E=h.useMemo(()=>{if(!_)return[];let U=_;if(A.trim()){const V=A.toLowerCase().split(/\s+/).filter(Boolean);V.length>0&&(U=_.filter(te=>{const K=te.name.toLowerCase();return V.some(y=>K.includes(y))}))}return[...U].sort((V,te)=>{const K=V.updatedAt?new Date(V.updatedAt).getTime():0,y=te.updatedAt?new Date(te.updatedAt).getTime():0;if(K!==y)return y-K;const G=V.createdAt?new Date(V.createdAt).getTime():0,X=te.createdAt?new Date(te.createdAt).getTime():0;return G!==X?X-G:V.name.localeCompare(te.name)})},[_,A]),k=()=>{v&&v(null),b("/new"),t()},O=()=>{F("bulk_download_dialog_opened",{stored_configs_count:(_==null?void 0:_.length)||0}),D&&D(!0),t()},M=U=>{v&&(v(U),b("/"),t())},N=(U,V)=>{z(U),w(V)},H=U=>{j&&W.trim()&&!j(U,W.trim())||z(null)},ee=U=>{$&&$(U)},Z=(U,V)=>{if(window.confirm(`Are you sure you want to delete "${V}"?`)&&P){P(U);const te=p===U,K=_&&_.length<=1;(te||K)&&(b("/new"),t())}};h.useEffect(()=>{const U=o.current;e&&!U?a(!0):!e&&U&&a(!1),e||z(null),o.current=e},[e]),h.useEffect(()=>{if(!A.trim())return;const U=setTimeout(()=>{F("search_performed",{query_length:A.trim().length})},1e3);return()=>clearTimeout(U)},[A]),h.useEffect(()=>{const U=y=>{if(!f.current)return;const G=y.clientX-d.current,X=g.current+G,re=Math.min(600,window.innerWidth*.9),q=Math.max(360,Math.min(X,re));l(q)},V=()=>{f.current&&(f.current=!1,document.body.style.cursor="",document.body.style.userSelect="")},te=y=>{if(!f.current)return;y.preventDefault();const X=y.touches[0].clientX-d.current,re=g.current+X,q=Math.min(600,window.innerWidth*.9),ae=Math.max(360,Math.min(re,q));l(ae)},K=()=>{f.current&&(f.current=!1,document.body.style.cursor="",document.body.style.userSelect="")};return window.addEventListener("mousemove",U),window.addEventListener("mouseup",V),window.addEventListener("touchmove",te,{passive:!1}),window.addEventListener("touchend",K),()=>{window.removeEventListener("mousemove",U),window.removeEventListener("mouseup",V),window.removeEventListener("touchmove",te),window.removeEventListener("touchend",K)}},[]);const B=U=>{U.preventDefault(),U.stopPropagation(),f.current=!0,g.current=c,"touches"in U?d.current=U.touches[0].clientX:d.current=U.clientX,document.body.style.cursor="col-resize",document.body.style.userSelect="none"};h.useEffect(()=>{if(!e)return;const U=V=>{V.key==="Escape"&&t()};return window.addEventListener("keydown",U),()=>{window.removeEventListener("keydown",U)}},[e,t]);const T=h.useMemo(()=>xn("github:ceoloide/ergogen#v4.3.0"),[]);return h.useEffect(()=>(e?document.body.style.overflow="hidden":document.body.style.overflow="",()=>{document.body.style.overflow=""}),[e]),n.jsxs(n.Fragment,{children:[n.jsx(Vl,{"data-testid":r,onClick:t,$isOpen:e,$isOpening:s}),n.jsxs(Kl,{"data-testid":r&&`${r}-panel`,$isOpen:e,$isOpening:s,$width:c,onClick:U=>U.stopPropagation(),children:[n.jsx(bd,{onMouseDown:B,onTouchStart:B,"data-testid":r&&`${r}-resize-handle`}),n.jsxs(ql,{children:[n.jsxs(Jl,{children:[n.jsx(Yl,{to:"/",onClick:t,"aria-label":"Go to home page","data-testid":"side-nav-logo-button",children:n.jsx(Xl,{src:"/ergogen.png",alt:"Ergogen logo"})}),n.jsxs(Zl,{onClick:t,children:["Ergogen",T.isCustom&&n.jsx(Br,{versionInfo:T,"data-testid":"sidebar-dev-chip"})]})]}),n.jsx(Ql,{onClick:t,"data-testid":r&&`${r}-close`,"aria-label":"Close navigation panel",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),n.jsxs(ed,{children:[n.jsxs(td,{children:[n.jsxs(nd,{onClick:k,"aria-label":"New","data-testid":"side-nav-new-config-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"add"}),n.jsx("span",{children:"New"})]}),_&&_.length>0&&n.jsxs(od,{onClick:O,"aria-label":"Download All","data-testid":"side-nav-download-all-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"download"}),n.jsx("span",{children:"Download All"})]})]}),n.jsxs(rd,{children:[n.jsx("span",{className:"material-symbols-outlined search-icon",children:"search"}),n.jsx(id,{type:"text",placeholder:"Search configurations...",value:A,onChange:U=>L(U.target.value),"aria-label":"Search configurations"}),A&&n.jsx(sd,{onClick:()=>L(""),children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),n.jsxs(ad,{children:[n.jsx("span",{children:"Saved Configurations"}),n.jsx(cd,{children:E.length})]}),n.jsxs(ld,{children:[E.map(U=>{const V=U.id===p,te=I===U.id;return n.jsx(dd,{$isActive:V,"data-testid":`config-item-${U.id}`,children:te?n.jsxs(hd,{onSubmit:K=>{K.preventDefault(),H(U.id)},children:[n.jsx(fd,{type:"text",value:W,onChange:K=>w(K.target.value),autoFocus:!0,"aria-label":"Rename input"}),n.jsx(Yo,{type:"submit","aria-label":"Save name",children:n.jsx("span",{className:"material-symbols-outlined",children:"check"})}),n.jsx(Yo,{type:"button",onClick:()=>z(null),"aria-label":"Cancel rename",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}):n.jsxs(n.Fragment,{children:[n.jsxs(ud,{onClick:()=>M(U.id),$isActive:V,title:U.name,children:[n.jsx("span",{className:"material-symbols-outlined",children:"description"}),n.jsx("span",{className:"config-title-text",children:U.name})]}),n.jsxs(pd,{$isActive:V,children:[n.jsx(Xt,{onClick:()=>N(U.id,U.name),"aria-label":`Rename configuration ${U.name}`,children:n.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),n.jsx(Xt,{onClick:()=>ee(U.id),"aria-label":`Duplicate configuration ${U.name}`,children:n.jsx("span",{className:"material-symbols-outlined",children:"content_copy"})}),n.jsx(Xt,{onClick:()=>Z(U.id,U.name),"aria-label":`Delete configuration ${U.name}`,children:n.jsx("span",{className:"material-symbols-outlined",children:"delete"})})]})]})},U.id)}),E.length===0&&n.jsx(gd,{children:"No configurations found"})]})]}),n.jsx(md,{children:n.jsxs(wd,{children:[n.jsxs(Xo,{onClick:()=>{window.open("https://docs.ergogen.xyz/","_blank","noopener,noreferrer")},"aria-label":"Open documentation","data-testid":"side-nav-docs-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"description"}),n.jsx("span",{children:"Docs"})]}),n.jsx(Xo,{onClick:()=>{window.open("https://discord.ergogen.xyz","_blank","noopener,noreferrer")},"aria-label":"Join the Discord community","data-testid":"side-nav-discord-button",children:n.jsx(Ul,{})}),n.jsx(Jo,{label:"Web UI",version:S,url:"https://github.com/ceoloide/ergogen-gui","data-testid":"side-nav-gui-version-button"}),n.jsx(Jo,{label:"Ergogen",version:T.displayText,url:T.url,isCustom:T.isCustom,"data-testid":"side-nav-ergogen-version-button",devBadgeTestId:"side-nav-ergogen-dev-badge"})]})})]})]})},Vl=u.div`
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
`,Kl=u.div`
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
`,ql=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1rem;
  height: 3em;
  flex-shrink: 0;
  position: relative;
  z-index: 10;
`,Jl=u.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1;
  min-width: 0;
`,Yl=u(dr)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,Xl=u.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,Zl=u.div`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
  cursor: pointer;
  display: flex;
  align-items: center;
`,Ql=u.button`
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
`,ed=u.div`
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
`,td=u.div`
  display: flex;
  gap: 10px;
  margin-bottom: 1rem;
  flex-shrink: 0;
`,nd=u.button`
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
`,od=u.button`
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
`,rd=u.div`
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
`,id=u.input`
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
`,sd=u.button`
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
`,ad=u.div`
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
`,cd=u.span`
  background-color: ${i.colors.border};
  color: ${i.colors.white};
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 10px;
  font-weight: ${i.fontWeights.semiBold};
`,ld=u.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow-y: auto;
  flex: 1;
`,dd=u.div`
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
`,ud=u.button`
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
`,pd=u.div.attrs({className:"item-actions-hover"})`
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
`,hd=u.form`
  display: flex;
  align-items: center;
  gap: 4px;
  width: 100%;
  height: 100%;
`,fd=u.input`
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
`,Yo=u.button`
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
`,gd=u.div`
  text-align: center;
  color: ${i.colors.textDark};
  font-size: ${i.fontSizes.bodySmall};
  margin-top: 2rem;
  font-style: italic;
`,md=u.div`
  padding: 8px 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
`,wd=u.div`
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
`,bd=u.div`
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
`,Tr=3e4,xd=e=>{try{const t=JSON.parse(e);if(t&&typeof t=="object")return t}catch{try{const t=ge.load(e);if(t&&typeof t=="object")return t}catch{return e}}return e},yd=(e,t,r,o,s)=>new Promise((a,c)=>{if(s()){c(new Error("Aborted"));return}const l=bn();if(!l){c(new Error("Failed to create Ergogen worker"));return}o.add(l);const f=()=>{clearTimeout(d),l.terminate(),o.delete(l)},d=setTimeout(()=>{f(),c(new Error("Compilation timed out"))},Tr);l.onmessage=m=>{const b=m.data;b.type==="error"?(f(),c(new Error(b.error))):b.type==="success"&&(f(),a(b.results))},l.onerror=m=>{f(),c(m)};const g={type:"generate",inputConfig:xd(e),injectionInput:t,requestId:`export-compile-${Date.now()}`,options:{debug:r}};l.postMessage(g)}),kd=(e,t,r)=>new Promise(o=>{if(r()||!e.cases||Object.keys(e.cases).length===0){o(e);return}const s=hr();if(!s){o(e);return}t.add(s);const a=()=>{clearTimeout(c),s.terminate(),t.delete(s)},c=setTimeout(()=>{a(),o(e)},Tr);s.onmessage=l=>{const f=l.data;f.type==="success"?(a(),o(f.results)):f.type==="error"&&(a(),o(e))},s.onerror=()=>{a(),o(e)},s.postMessage({type:"batch_jscad_to_stl",results:e,configVersion:0})}),_d=async(e,t,r,o,s,a,c)=>{const l=new wn,f=new Set;if(s){for(let $=0;$<e.length;$++){if(c())return;const P=e[$];a($,e.length,P.name);const D=Ao(f,P.name);l.file(`${D}.yaml`,P.config)}if(t&&t.length>0){if(c())return;un(l,t)}return c()?void 0:(a(e.length,e.length,"Creating ZIP..."),await pn(l,"ergogen-config-all"),{succeededCount:e.length,failedCount:0})}const d=Lr(t),g=e.map($=>({configRecord:$,folderName:Ao(f,$.name)})),m=new Set,b=new Set;let S=0,_=0,p=0;const v=Math.min(4,navigator.hardwareConcurrency||2),j=async({configRecord:$,folderName:P})=>{if(c())return;b.add($.name),a(S,e.length,Array.from(b).join(", "));const D=l.folder(P);if(!D){b.delete($.name),S++,a(S,e.length,Array.from(b).join(", "));return}try{const A=await yd($.config,d,r,m,c);let L=A;if(o&&A.cases&&Object.keys(A.cases).length>0&&(L=await kd(A,m,c)),c())return;D.file("config.yaml",$.config);const I=D.folder("outputs");I&&Fr(I,$.config,L,r,o),t&&t.length>0&&un(D,t),_++}catch(A){p++,console.error(`Failed to compile config ${$.name}:`,A),D.file("config.yaml",$.config),D.file("error.txt",`Compilation failed: ${A instanceof Error?A.message:String(A)}`)}finally{b.delete($.name),S++,a(S,e.length,Array.from(b).join(", "))}};try{const $=[...g],P=[],D=async()=>{if(c()||$.length===0)return;const A=$.shift();await j(A),await D()};for(let A=0;A<Math.min(v,$.length);A++)P.push(D());if(await Promise.all(P),c()){m.forEach(A=>A.terminate()),m.clear();return}return a(e.length,e.length,"Creating ZIP..."),await pn(l,"ergogen-export-all"),{succeededCount:_,failedCount:p}}finally{m.forEach($=>$.terminate()),m.clear()}},vd=({isOpen:e,configs:t,injections:r,debug:o,stlPreview:s,onClose:a,"data-testid":c})=>{const[l,f]=h.useState(new Set),[d,g]=h.useState(!0),[m,b]=h.useState(!1),[S,_]=h.useState(0),[p,v]=h.useState(""),j=h.useRef(!1);if(h.useEffect(()=>{e&&(f(new Set(t.map(I=>I.id))),b(!1),_(0),v(""),j.current=!1)},[e,t]),!e)return null;const $=I=>{f(I?new Set(t.map(z=>z.id)):new Set)},P=(I,z)=>{const W=new Set(l);z?W.add(I):W.delete(I),f(W)},D=async()=>{if(l.size===0)return;b(!0),_(0),v(""),j.current=!1;const I=t.filter(z=>l.has(z.id));F("bulk_download_started",{selected_configs_count:l.size,only_configs:d});try{const z=await _d(I,r,o,s,d,(W,w,E)=>{_(W),v(E)},()=>j.current);j.current||(z&&z.succeededCount===0&&z.failedCount>0?F("bulk_download_failed",{selected_configs_count:l.size,failed_configs_count:z.failedCount,only_configs:d,failure_reason:"all_configs_failed"}):z&&z.failedCount>0?F("bulk_download_partial",{selected_configs_count:l.size,failed_configs_count:z.failedCount,only_configs:d}):F("bulk_download_completed",{selected_configs_count:l.size,only_configs:d}))}catch(z){console.error("Error during bulk download:",z),F("bulk_download_failed",{selected_configs_count:l.size,only_configs:d,failure_reason:"export_threw",...z instanceof fr?{error_code:z.code}:{}})}finally{j.current||a()}},A=()=>{m&&!j.current&&F("bulk_download_cancelled",{selected_configs_count:l.size,completed_configs_count:S,only_configs:d}),j.current=!0,a()},L=l.size>0?S/l.size*100:0;return n.jsx(jd,{"data-testid":c,children:n.jsxs($d,{"data-testid":c&&`${c}-box`,children:[n.jsx(Cd,{children:"Download Configurations"}),m?n.jsxs(n.Fragment,{children:[n.jsxs(Fd,{children:[n.jsx(Md,{children:n.jsx(Bd,{style:{width:`${L}%`}})}),n.jsxs(Td,{children:[n.jsx(Gd,{children:p?p.includes(", ")?n.jsxs("div",{children:["Generating:",n.jsx(Hd,{children:p.split(", ").map(I=>n.jsx("li",{children:I},I))})]}):n.jsxs(er,{children:["Generating ",p]}):n.jsx(er,{children:"Preparing..."})}),n.jsxs(Vd,{children:[S," / ",l.size]})]})]}),n.jsx(Qo,{children:n.jsx(Kd,{onClick:A,size:"medium",children:"Cancel"})})]}):n.jsxs(n.Fragment,{children:[n.jsx(Ed,{children:t.map(I=>{const z=l.has(I.id);return n.jsx(Id,{children:n.jsxs(Gr,{htmlFor:`bulk-check-${I.id}`,children:[n.jsx(Ld,{id:`bulk-check-${I.id}`,checked:z,onChange:W=>P(I.id,W.target.checked)}),n.jsx(zd,{$checked:z}),n.jsx(Pd,{children:I.name})]})},I.id)})}),n.jsxs(Sd,{children:[n.jsx(Zo,{onClick:()=>$(!0),children:"Select All"}),n.jsx(Zo,{onClick:()=>$(!1),children:"Deselect All"})]}),n.jsxs(Rd,{children:[n.jsx(Dd,{children:"Only download configs"}),n.jsxs(Ad,{$checked:d,htmlFor:"only-configs-switch",children:[n.jsx(Nd,{type:"checkbox",id:"only-configs-switch",checked:d,onChange:I=>g(I.target.checked)}),n.jsx(Wd,{$checked:d}),n.jsx(Ud,{$checked:d})]})]}),!d&&n.jsxs(Od,{children:[n.jsx("span",{className:"material-symbols-outlined",children:"warning"}),n.jsx("span",{children:"Warning: Exporting generated outputs for multiple configurations may take a long time depending on the number of selected configurations, their complexity, and CPU speed."})]}),n.jsxs(Qo,{children:[n.jsx(Hr,{onClick:A,size:"medium",children:"Cancel"}),n.jsxs(he,{onClick:D,disabled:l.size===0,size:"medium",children:["Download (",l.size,")"]})]})]})]})})},jd=u.div`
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
`,$d=u.div`
  background-color: ${i.colors.backgroundLight};
  border: 1px solid ${i.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,Cd=u.h2`
  margin: 0 0 1rem 0;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.text};
`,Sd=u.div`
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 1.5rem;
`,Zo=u.button`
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
`,Ed=u.div`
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
`,Id=u.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,Pd=u.span`
  color: ${i.colors.text};
  font-size: 13px;
  user-select: none;
`,Gr=u.label`
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  width: 100%;
  padding: 4px 0;
`,Ld=u.input.attrs({type:"checkbox"})`
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;
`,zd=u.div`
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

  ${Gr}:hover & {
    border-color: ${i.colors.accent};
  }
`,Rd=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  margin-bottom: 1rem;
`,Dd=u.span`
  color: ${i.colors.text};
  font-size: ${i.fontSizes.base};
  user-select: none;
`,Ad=u.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: pointer;
`,Nd=u.input`
  opacity: 0;
  width: 0;
  height: 0;
`,Wd=u.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?i.colors.accent:i.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,Ud=u.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?"18px":"2px"};
  width: 16px;
  height: 16px;
  background-color: ${i.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,Od=u.div`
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
`,Qo=u.div`
  display: flex;
  gap: 0.75rem;
  justify-content: flex-end;
  margin-top: auto;
`,Fd=u.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 1.5rem;
`,Md=u.div`
  background-color: ${i.colors.border};
  height: 8px;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 8px;
  width: 100%;
`,Bd=u.div`
  background-color: ${i.colors.accent};
  height: 100%;
  transition: width 0.15s ease-out;
`,Td=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
`,Gd=u.div`
  color: ${i.colors.text};
  max-width: 80%;
`,er=u.span`
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Hd=u.ul`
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
`,Vd=u.span`
  color: ${i.colors.textDark};
  font-weight: ${i.fontWeights.semiBold};
`,Hr=u(he)`
  background-color: ${i.colors.backgroundLighter};
  color: ${i.colors.textDark};

  &:hover {
    background-color: ${i.colors.buttonHover};
  }
`,Kd=u(Hr)`
  width: 100%;
`;function qd(){return!!(window.location.hostname==="localhost"||window.location.hostname==="[::1]"||window.location.hostname.match(/^127(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}$/))}function Jd(e,t,r){e.addEventListener("statechange",()=>{var o,s;e.state==="installed"&&(navigator.serviceWorker.controller?(console.log("[SW] New content is available. Will be used when all existing tabs are closed or you reload."),(o=r==null?void 0:r.onUpdate)==null||o.call(r,t)):(console.log("[SW] Content is cached for offline use."),(s=r==null?void 0:r.onSuccess)==null||s.call(r,t)))})}async function Vr(e,t){var r;try{const o=await navigator.serviceWorker.register(e);let s=null;const a=c=>{c===null||c===s||(s=c,Jd(c,o,t))};o.addEventListener("updatefound",()=>a(o.installing)),o.waiting&&navigator.serviceWorker.controller?(r=t==null?void 0:t.onUpdate)==null||r.call(t,o):a(o.installing)}catch(o){console.error("[SW] Error during service worker registration:",o)}}async function Yd(e,t){try{const r=await fetch(e,{headers:{"Service-Worker":"script"}}),o=r.headers.get("content-type");r.status===404||o!==null&&o.indexOf("javascript")===-1?(await(await navigator.serviceWorker.ready).unregister(),window.location.reload()):await Vr(e,t)}catch{console.log("[SW] No internet connection found. App is running in offline mode.")}}function Xd(e){!("serviceWorker"in navigator)||new URL("/",window.location.href).origin!==window.location.origin||window.addEventListener("load",()=>{const r="/service-worker.js";qd()?(Yd(r,e),navigator.serviceWorker.ready.then(()=>{console.log("[SW] This web app is being served cache-first by a service worker. See https://cra.link/PWA for more details.")})):Vr(r,e)})}const Zd=({report:e,onAccept:t,onCancel:r,"data-testid":o})=>n.jsx(Qd,{"data-testid":o,children:n.jsxs(eu,{"data-testid":o&&`${o}-box`,children:[n.jsx(tu,{children:"Version Compatibility Warning"}),n.jsx(nu,{children:"The shared link was created under a different environment. You may experience compatibility issues."}),n.jsxs(ou,{children:[e.guiWarning&&n.jsxs(Zt,{"data-testid":o&&`${o}-gui-warning`,children:[n.jsxs(Qt,{children:["GUI Version Mismatch",n.jsx(en,{"data-testid":"gui-mismatch-badge",children:"Mismatch"})]}),n.jsxs(tn,{children:["The shared link was created with a newer version of the GUI (",n.jsxs("strong",{children:["v",e.guiWarning.shared]}),") than your current version (",n.jsxs("strong",{children:["v",e.guiWarning.current]}),"). Some interface options or features may not function as expected."]})]}),e.ergogenWarning&&n.jsxs(Zt,{"data-testid":o&&`${o}-ergogen-warning`,children:[n.jsxs(Qt,{children:["Ergogen Version Mismatch",n.jsx(en,{"data-testid":"ergogen-mismatch-badge",children:"Mismatch"})]}),n.jsxs(tn,{children:["The shared link was created with a newer version of Ergogen (",n.jsx("strong",{children:e.ergogenWarning.shared}),") than your current version (",n.jsx("strong",{children:e.ergogenWarning.current}),"). Some features or syntax might not be supported."]})]}),e.customErgogenWarning&&n.jsxs(Zt,{"data-testid":o&&`${o}-custom-ergogen-warning`,children:[n.jsxs(Qt,{children:["Custom Ergogen Version Used",n.jsx(en,{"data-testid":"custom-version-badge",children:"Custom"})]}),n.jsxs(tn,{children:["The shared link was created using a custom version of Ergogen:"," ",n.jsx("strong",{children:e.customErgogenWarning.shared}),".",n.jsx("br",{}),"You can investigate the repository used here:",n.jsx("br",{}),n.jsx(ru,{href:e.customErgogenWarning.url,target:"_blank",rel:"noopener noreferrer","data-testid":o&&`${o}-custom-repo-link`,children:e.customErgogenWarning.label})]})]})]}),n.jsxs(iu,{children:[n.jsx(au,{onClick:r,size:"medium","data-testid":o&&`${o}-cancel`,"aria-label":"Cancel configuration loading",children:"Cancel"}),n.jsx(su,{onClick:t,size:"medium","data-testid":o&&`${o}-accept`,"aria-label":"Accept and load configuration",children:"Accept and Load"})]})]})}),Qd=u.div`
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
`,eu=u.div`
  background-color: ${i.colors.backgroundLight};
  border: 1px solid ${i.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 550px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,tu=u.h2`
  margin: 0 0 0.5rem 0;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.error};
`,nu=u.p`
  margin: 0 0 1.5rem 0;
  font-size: ${i.fontSizes.base};
  color: ${i.colors.textDarker};
  line-height: 1.4;
`,ou=u.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
`,Zt=u.div`
  background-color: ${i.colors.backgroundLighter};
  border-left: 4px solid ${i.colors.warningDark};
  padding: 1rem;
  border-radius: 4px;
`,Qt=u.div`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.bold};
  color: ${i.colors.warningDark};
  margin-bottom: 0.25rem;
`,en=u.span`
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
`,tn=u.div`
  font-size: ${i.fontSizes.bodySmall};
  color: ${i.colors.textDark};
  line-height: 1.5;

  strong {
    color: ${i.colors.text};
  }
`,ru=u.a`
  display: inline-block;
  margin-top: 0.5rem;
  color: ${i.colors.accent};
  text-decoration: underline;
  word-break: break-all;

  &:hover {
    color: ${i.colors.accentSecondary};
  }
`,iu=u.div`
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
`,su=u(he)`
  background-color: ${i.colors.accent};
  color: ${i.colors.white};

  &:hover {
    background-color: ${i.colors.accentDark};
  }
`,au=u(he)`
  background-color: ${i.colors.backgroundLighter};
  color: ${i.colors.textDark};

  &:hover {
    background-color: ${i.colors.buttonHover};
  }
`;let tr=null,nr=!1;const cu=()=>{nr||(tr=Wr(),nr=!0);const e=tr,t=[];let r=null;const o=e!=null&&e.success?e.config:null,[s,a]=h.useState(null);return h.useEffect(()=>{a(o)},[o]),e&&(e.success||(r=e.message,console.error("[App] Failed to load shared configuration from hash",{error:e.error,message:e.message,hashLength:window.location.hash.length})),window.history.replaceState(null,"",window.location.pathname+window.location.search)),n.jsx(_s,{initialInjectionInput:t,hashError:r,children:n.jsx(uu,{hasInitialSharedConfig:o!==null,pendingSharedConfig:s})})};function lu(){const[e,t]=h.useState(null),r=new URLSearchParams(window.location.search).has("force_update");if(h.useEffect(()=>{Xd({onUpdate:o=>{t(o)}})},[]),r)return()=>{console.log("[SW] Force-update triggered via ?force_update URL parameter."),window.location.reload()};if(e)return()=>{let o;if("serviceWorker"in navigator){let a=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{a||(a=!0,o&&clearTimeout(o),window.location.reload())})}const s=e.waiting;s?(s.postMessage({type:"SKIP_WAITING"}),o=setTimeout(()=>{window.location.reload()},1e3)):window.location.reload()}}function du(){const[e,t]=h.useState(null),[r,o]=h.useState(!1),[s,a]=h.useState(!1),c=new URLSearchParams(window.location.search).has("force_install");return h.useEffect(()=>{(()=>{const b=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(display-mode: standalone)").matches,S=window.navigator.standalone===!0;a(b||S)})();const g=b=>{b.preventDefault(),t(b),console.log("[PWA] beforeinstallprompt event fired and captured.")},m=()=>{console.log("[PWA] appinstalled event fired."),a(!0),o(!1)};return window.addEventListener("beforeinstallprompt",g),window.addEventListener("appinstalled",m),()=>{window.removeEventListener("beforeinstallprompt",g),window.removeEventListener("appinstalled",m)}},[]),{onInstall:()=>{F("pwa_install_click"),o(!0),e?(e.prompt(),e.userChoice.then(d=>{d.outcome==="accepted"?(console.log("[PWA] User accepted the install prompt"),F("pwa_install_accepted"),a(!0)):(console.log("[PWA] User dismissed the install prompt"),F("pwa_install_dismissed")),o(!1),t(null)})):(console.log("[PWA] Install prompt triggered (deferredPrompt is not available on this device/browser)"),alert('PWA installation is not supported by this browser or is restricted on this device. If you are on iOS/iPadOS, please open this site in Safari and select "Add to Home Screen" from the Share menu.'),o(!1))},isAvailable:!!e||c,isInstalled:s,isInstalling:r}}const uu=({hasInitialSharedConfig:e,pendingSharedConfig:t})=>{var L;const r=ve(),o=r==null?void 0:r.configInput,s=lr(),a=lu(),c=du(),l=h.useRef(0);l.current=((L=r==null?void 0:r.configs)==null?void 0:L.length)||0,h.useEffect(()=>{F("page_view",{page_path:s.pathname,stored_configs_count:l.current})},[s.pathname]);const f=h.useRef(!1),[d,g]=h.useState(e),{currentConflict:m,processInjectionsWithConflictResolution:b,handleConflictResolution:S,handleConflictCancel:_}=St({setInjectionInput:I=>r==null?void 0:r.setInjectionInput(I),setConfigInput:I=>r==null?void 0:r.loadPreview(I),generateNow:async(I,z,W)=>{r&&await r.generateNow(I,z,W)},getCurrentInjections:()=>(r==null?void 0:r.injectionInput)||[],onComplete:async(I,z)=>{localStorage.setItem("ergogen:injection",JSON.stringify(z)),r==null||r.loadPreview(I)},setError:I=>r==null?void 0:r.setError(I)}),[p,v]=h.useState(null),j=(I,z)=>{const W=$t.version,w=yn("github:ceoloide/ergogen#v4.3.0");let E=!0,k,O,M;if(I){const N=Ue(W),H=Ue(I);N&&H&&!nn(N,H)&&(E=!1,k={current:W,shared:I})}if(z){if(gi(z)&&z!==w){E=!1;const ee=xn(z);M={shared:z,url:ee.url,label:ee.label}}const N=fo(w)||nt(),H=fo(z);if(H){const ee=Ue(N),Z=Ue(H);ee&&Z&&!nn(ee,Z)&&(E=!1,O={current:N,shared:H})}}return{isCompatible:E,guiWarning:k,ergogenWarning:O,customErgogenWarning:M}},$=h.useCallback((I,z)=>{r&&(z!==void 0&&z.length>0?b(z,I).catch(W=>{console.error("[App] Error processing injections:",W),r.setError(`Failed to process injections: ${W instanceof Error?W.message:"Unknown error"}`)}):(r.loadPreview(I),r.generateNow(I,r.injectionInput,{pointsonly:!1})))},[r,b]),P=()=>{var I;p&&(F("shared_config_accepted",{has_injections:!!(p.injections&&p.injections.length>0),injections_count:((I=p.injections)==null?void 0:I.length)||0}),$(p.config,p.injections),v(null))},D=()=>{var I;p&&F("shared_config_declined",{has_injections:!!(p.injections&&p.injections.length>0),injections_count:((I=p.injections)==null?void 0:I.length)||0}),v(null)};h.useEffect(()=>{if(!r||!t||f.current)return;f.current=!0,g(!1);const I=j(t.guiVersion,t.ergogenVersion);I.isCompatible?$(t.config,t.injections):v({config:t.config,injections:t.injections,report:I})},[r,t,$]),h.useEffect(()=>{if(!r)return;const I=()=>{const z=Wr();if(z)if(z.success){const W=z.config,w=j(W.guiVersion,W.ergogenVersion);w.isCompatible?$(W.config,W.injections):v({config:W.config,injections:W.injections,report:w}),window.history.replaceState(null,"",window.location.pathname+window.location.search)}else console.error("[App] Failed to load shared configuration from hash (hashchange)",{error:z.error,message:z.message,hashLength:window.location.hash.length}),r.setError(z.message),window.history.replaceState(null,"",window.location.pathname+window.location.search)};return window.addEventListener("hashchange",I),()=>{window.removeEventListener("hashchange",I)}},[r,$]);const A=d||p!==null||m!==null;return n.jsxs(n.Fragment,{children:[p&&n.jsx(Zd,{report:p.report,onAccept:P,onCancel:D,"data-testid":"share-compatibility-dialog"}),m&&n.jsx(vt,{injectionName:m.name,injectionType:m.type,onResolve:S,onCancel:_,"data-testid":"conflict-dialog"}),(r==null?void 0:r.isBulkDownloadOpen)&&n.jsx(vd,{isOpen:r.isBulkDownloadOpen,configs:r.configs,injections:r.injectionInput,debug:r.debug,stlPreview:r.stlPreview,onClose:()=>r.setIsBulkDownloadOpen(!1),"data-testid":"bulk-download-dialog"}),n.jsx(Sl,{onUpdate:a}),n.jsx(Al,{visible:(r==null?void 0:r.isGenerating)??!1,"data-testid":"loading-bar"}),n.jsx(Wl,{}),n.jsx(Hl,{isOpen:(r==null?void 0:r.showSideNav)??!1,onClose:()=>r==null?void 0:r.setShowSideNav(!1),"data-testid":"side-navigation"}),n.jsx(pu,{children:n.jsxs(si,{children:[n.jsx(Nt,{path:"/",element:o?n.jsx(wc,{pwaState:c}):A?null:n.jsx(ho,{to:{pathname:"/new",search:s.search},replace:!0})}),n.jsx(Nt,{path:"/new",element:n.jsx(sl,{})}),n.jsx(Nt,{path:"*",element:n.jsx(ho,{to:"/",replace:!0})})]})}),(r==null?void 0:r.currentConflict)&&n.jsx(vt,{injectionName:r.currentConflict.name,injectionType:r.currentConflict.type,onResolve:r.handleConflictResolution,onCancel:r.handleConflictCancel,"data-testid":"conflict-resolution-dialog"})]})},pu=u.div`
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  overflow: auto;
`;let or=!1;const hu=e=>{or||(e.editor.defineTheme("ergogen-theme",{base:"vs-dark",inherit:!0,rules:[],colors:{"editor.background":i.colors.backgroundLight}}),or=!0)};xr();const fu=u.div`
  display: flex;
  flex-direction: column;
  color: #ffffff;
  height: 100%;
  width: 100%;
  font-family: 'Roboto', sans-serif;
`,gu=ai`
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
`;ur.config({paths:{vs:"/monaco/vs"}});ur.init().then(e=>{hu(e);const t=document.getElementById("root");ci.createRoot(t).render(n.jsx(cr.StrictMode,{children:n.jsx(li,{basename:("/".startsWith("."),"/"),children:n.jsxs(fu,{children:[n.jsx(gu,{}),n.jsx(cu,{})]})})}))});export{xt as a,i as t};
