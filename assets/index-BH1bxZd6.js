const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/PcbPreview-Cy_6lFtq.js","assets/vendor-DLktNde5.js","assets/StlPreview-iEdHsq0A.js","assets/three-DZ4NTaZx.js","assets/js-yaml-DW8Bub87.js","assets/jszip-B5XPD7jb.js"])))=>i.map(i=>d[i]);
var Ms=Object.defineProperty;var Ws=(e,t,o)=>t in e?Ms(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var Je=(e,t,o)=>Ws(e,typeof t!="symbol"?t+"":t,o);import{f as jt,r as p,h as fr,i as Ci,j as n,k as Si,y as h,l as Fs,m as Us,n as hr,o as Bs,O as Xt,p as Ei,q as Ts,t as Gs,v as Pi,w as Ri,x as Ks,z as Hs,A as qn,B as Ii,L as Li,C as Vs,D as pn,N as gr,E as Js,G as Ai,e as qs,H as Ys}from"./vendor-DLktNde5.js";import{j as be}from"./js-yaml-DW8Bub87.js";import{J as Yn}from"./jszip-B5XPD7jb.js";import{_ as Di}from"./three-DZ4NTaZx.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function o(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(i){if(i.ep)return;i.ep=!0;const a=o(i);fetch(i.href,a)}})();const Xn=()=>{if(typeof window>"u"||!("Worker"in window))return null;try{return new Worker(new URL("/assets/ergogen.worker-C0JB13y3.js",import.meta.url),{type:"module"})}catch(e){return console.error("Failed to create worker:",e),null}},zi=()=>{if(typeof window>"u"||!("Worker"in window))return null;try{return new Worker(new URL("/assets/jscad.worker-C8nLBdOi.js",import.meta.url),{type:"module"})}catch(e){return console.error("Failed to create JSCAD worker:",e),null}},Xs=()=>{if(typeof window>"u"||!("Worker"in window))return null;try{return new Worker(new URL("/assets/autorouter.worker-GjhIrXC0.js",import.meta.url),{type:"module"})}catch{return null}},Zs="0.21.4",Zt={version:Zs},Ct={GENERATION_WORKER_FAILED:{kind:"app",message:"The generation worker failed to load or threw an uncaught error.",fix:"Reload the page. If the error comes back, report it with this console output."},STL_WORKER_FAILED:{kind:"app",message:"The STL conversion worker failed to load or threw an uncaught error.",fix:"Reload the page. If the error comes back, turn off STL Preview in the settings and report the error with this console output."},STL_PREVIEW_FAILED:{kind:"app",message:"The 3D preview of a case failed to render.",fix:"Check that the browser has WebGL turned on. If the error comes back, turn off STL Preview in the settings and report the error with this console output."},CONFIG_INVALID:{kind:"config",message:"Ergogen could not generate the configuration.",fix:"Correct the configuration as the error under the editor says, then generate again."},INJECTION_INVALID:{kind:"config",message:"A custom footprint or template could not be loaded.",fix:"Correct or delete the custom footprint or template that the error names, then generate again."},UNCLASSIFIED:{kind:"app",message:"The app caught an error that has no diagnostic code.",fix:"Report the error with this console output, so that a maintainer can give it a code."}};class Ni extends Error{constructor(o,r){super(Ct[o].message,r);Je(this,"code");this.name="DiagnosticError",this.code=o}}const Qs="https://github.com/ceoloide/ergogen-gui/blob/main/docs/diagnostics.md",ea=".agents/skills/ergogen-gui-diagnostics/SKILL.md",ta=e=>e.toLowerCase(),na=(e,t,o)=>{const r=Ct[e],i=ta(e);return[`${e}: ${r.message}`,...o===r.message?[]:[`Error: ${o}`],`Location: ${t}`,`Fix: ${r.fix}`,`Docs: ${Qs}#${i}`,`Agents: ${ea}#${i}`].join(`
`)},Zn=e=>{const t=`v${jt.version}`,o=jt.version,r=jt.repository,i=r.startsWith("github:")?r.replace("github:","https://github.com/"):r.replace(/^git\+/,"").replace(/\.git$/,"");if(!e)return{label:t,url:i,displayText:o,isCustom:!1,isHash:!1,isTag:!1};if(e.includes("@")){const v=e.split("@"),y=v[1]||e;return{label:e,url:e.startsWith("ergogen@")?`${i}/releases/tag/v${y}`:`https://www.npmjs.com/package/${v[0]}`,displayText:y,isCustom:!0,isHash:!1,isTag:!0}}const a=e.startsWith("github:")?e.slice(7):e,[c,d]=a.split("#"),f=c==="ergogen/ergogen",l=`https://github.com/${c}`;if(f){if(!d)return{label:"latest",url:l,displayText:o,isCustom:!1,isHash:!1,isTag:!1};if(/^v\d+\.\d+\.\d+$/.test(d))return{label:d,url:`${l}/releases/tag/${d}`,displayText:d.slice(1),isCustom:!1,isHash:!1,isTag:!0};const v=d.length===40&&/^[0-9a-fA-F]{40}$/.test(d),y=v?t:d,u=v?`${l}/commit/${d}`:`${l}/tree/${d}`;return{label:d,url:u,displayText:y,isCustom:!0,isHash:v,isTag:!v}}if(!d)return{label:a,url:l,displayText:o,isCustom:!0,isHash:!1,isTag:!1};const m=d.length===40&&/^[0-9a-fA-F]{40}$/.test(d),g=m?t:d,b=m?`${l}/commit/${d}`:`${l}/tree/${d}`;return{label:a,url:b,displayText:g,isCustom:!0,isHash:m,isTag:!m}},Qn=e=>{if(e.includes("@")){const i=e.split("@"),a=i[1]||e,c=i[0];return`github:${c==="ergogen"?"ergogen/ergogen":c}#v${a}`}const t=e.startsWith("github:")?e.slice(7):e,[o,r]=t.split("#");return r?`github:${o}#${r}`:`github:${o}#v${jt.version}`},rt=e=>{const o=e.replace(/^v/,"").match(/^(\d+)\.(\d+)\.(\d+)/);return o?[Number(o[1]),Number(o[2]),Number(o[3])]:null},zn=(e,t)=>{for(let o=0;o<3;o++){if(e[o]>t[o])return!0;if(e[o]<t[o])return!1}return!0},mr=e=>{const t=e.match(/(?:^|#|@|v)(\d+\.\d+\.\d+)/);return t?t[1]:null},oa=e=>{const t=e.startsWith("github:")?e.slice(7):e,[o]=t.split("#");return!e.startsWith("github:")&&!e.includes("/")?!1:o!=="ergogen/ergogen"},Oi=()=>{if(typeof window>"u")return!1;const e=window.navigator;return typeof window.matchMedia=="function"&&window.matchMedia("(display-mode: standalone)").matches||e.standalone===!0},Mi=e=>{if(typeof window>"u")return!0;if(window.__FORCE_ANALYTICS__===!0||e.startsWith("G-TEST"))return!1;const t=window.location.hostname;return!!(t==="localhost"||t==="127.0.0.1"||t==="[::1]"||t.endsWith(".localhost"))},ra=()=>{if(typeof document>"u"||!document.cookie)return;const e=document.cookie.split(";");for(const t of e){const o=t.indexOf("="),r=(o>-1?t.substring(0,o):t).trim();if(r.startsWith("_ga")){document.cookie=`${r}=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`;const a=window.location.hostname.split(".");for(;a.length>0;){const c=a.join(".");document.cookie=`${r}=; Path=/; Domain=.${c}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,document.cookie=`${r}=; Path=/; Domain=${c}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,a.shift()}}}},ia=()=>{if(!(typeof indexedDB>"u"))try{indexedDB.deleteDatabase("workbox-background-sync")}catch{}},Wi=()=>typeof window>"u"||!window.location?void 0:`${window.location.origin&&window.location.origin!=="null"?window.location.origin:`${window.location.protocol||"https:"}//${window.location.hostname||"localhost"}`}${window.location.pathname||"/"}`,Ut=()=>{if(typeof document>"u"||!document.referrer)return{};let e;try{e=new URL(document.referrer)}catch{return{}}return{page_referrer:e.origin===window.location.origin?`${e.origin}${e.pathname}`:document.referrer}},Fi="ergogen:consent:sendUsageMetrics",sa="ergogen:config:sendUsageMetrics",aa="ergogen:settings";let Kt;const br=e=>{const t=localStorage.getItem(e);if(t!==null)try{const o=JSON.parse(t);return typeof o=="boolean"?o:void 0}catch{return}},ca=()=>{const e=localStorage.getItem(aa);if(e!==null)try{const t=JSON.parse(e);return t&&typeof t=="object"&&typeof t.sendUsageMetrics=="boolean"?t.sendUsageMetrics:void 0}catch{return}},Qt=()=>{if(typeof window>"u")return!1;if(Kt!==void 0)return Kt;try{const e=br(Fi);if(e!==void 0)return e;if(br(sa)===!1||ca()===!1)return!1}catch{return!1}return!Oi()},la=e=>{try{localStorage.setItem(Fi,JSON.stringify(e)),Kt=void 0}catch{Kt=e}};let ht=!1;const Ui=()=>{var i;if(typeof window>"u")return;const e=Qt(),t="G-46F2L343EK",o=Mi(t),r=document.getElementById("gtag-script");if(r||(ht=!1),e&&t&&!o){delete window["ga-disable-"+t];const a=window,c={send_page_view:!1,allow_google_signals:!1,allow_ad_personalization_signals:!1},d=()=>{var f;return(f=a.gtag)==null?void 0:f.call(a,"set",{page_location:Wi(),...Ut()})};if(r)ht&&(d(),(i=a.gtag)==null||i.call(a,"config",t,{...c,...Ut()}),ht=!1);else{const f=document.createElement("script");f.async=!0,f.src=`https://www.googletagmanager.com/gtag/js?id=${t}`,f.id="gtag-script",document.head.appendChild(f);const l=a.dataLayer||[];a.dataLayer=l,a.gtag=function(){l.push(arguments)},a.gtag("js",new Date),d(),a.gtag("config",t,{...c,...Ut()}),ht=!1}ma()}else window["ga-disable-"+t]=!0,r&&(ht=!0),ra(),ia(),ba()},da=new Set(["yaml","yml","json","zip","ekb"]),ua=e=>{const t=e.lastIndexOf("."),o=t>=0?e.slice(t+1).toLowerCase():"";return da.has(o)?o:"other"},pa=new Set(["footprint","outline","template"]),Bi=e=>pa.has(e)?e:"other",fa=100,ha=/^at\s|^[^\s@]*@\S+:\d+:\d+$/,ga=e=>{if(!e.stack)return;const t=String(e),r=(e.stack.startsWith(t)?e.stack.slice(t.length):e.stack).split(`
`).map(i=>i.trim()).filter(i=>ha.test(i));return r.length>0?r.join(" ").slice(0,fa):void 0},G=(e,t)=>{if(Qt()&&!Mi("G-46F2L343EK")&&window.gtag){const r={page_location:Wi(),...Ut()};window.gtag("set",r),window.gtag("event",e,{...r,gui_version:Zt.version,ergogen_version:Qn("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935"),is_pwa:Oi(),...t})}},Ht=(e,t,o,r="UNCLASSIFIED")=>{const i=e instanceof Error?e.message:e,a=e instanceof Ni?e.code:r;console.error(na(a,o,i)),G("exception",{description:`[${o}] ${a}`,fatal:t,error_stack:e instanceof Error?ga(e):void 0,error_code:a,error_kind:Ct[a].kind,error_location:o})};let Vt=!1;const Ti=e=>{Ht(e.error||e.message,!1,"unhandled_error")},Gi=e=>{Ht(e.reason||"Unhandled Promise Rejection",!1,"unhandled_rejection")},ma=()=>{typeof window>"u"||Vt||(window.addEventListener("error",Ti),window.addEventListener("unhandledrejection",Gi),Vt=!0)},ba=()=>{typeof window>"u"||Vt&&(window.removeEventListener("error",Ti),window.removeEventListener("unhandledrejection",Gi),Vt=!1)};function wa(e){function t(l,m){return l>>>m|l<<32-m}const o=[],r=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],a=unescape(encodeURIComponent(e));for(let l=0;l<a.length;l++){const m=a.charCodeAt(l);o[l>>2]|=m<<24-l%4*8}const c=a.length;o[c>>2]|=128<<24-c%4*8;const d=(c+8>>6)+1;o[d*16-1]=c*8;for(let l=0;l<d;l++){const m=[];for(let I=0;I<16;I++)m[I]=o[l*16+I]||0;for(let I=16;I<64;I++){const R=t(m[I-15],7)^t(m[I-15],18)^m[I-15]>>>3,N=t(m[I-2],17)^t(m[I-2],19)^m[I-2]>>>10;m[I]=m[I-16]+R+m[I-7]+N|0}let g=r[0],b=r[1],v=r[2],y=r[3],u=r[4],P=r[5],j=r[6],C=r[7];for(let I=0;I<64;I++){const R=t(u,6)^t(u,11)^t(u,25),N=u&P^~u&j,E=C+R+N+i[I]+m[I]|0,L=t(g,2)^t(g,13)^t(g,22),O=g&b^g&v^b&v,F=L+O|0;C=j,j=P,P=u,u=y+E|0,y=v,v=b,b=g,g=E+F|0}r[0]=r[0]+g|0,r[1]=r[1]+b|0,r[2]=r[2]+v|0,r[3]=r[3]+y|0,r[4]=r[4]+u|0,r[5]=r[5]+P|0,r[6]=r[6]+j|0,r[7]=r[7]+C|0}let f="";for(let l=0;l<8;l++){const m=r[l];f+=(m>>>24&255).toString(16).padStart(2,"0"),f+=(m>>>16&255).toString(16).padStart(2,"0"),f+=(m>>>8&255).toString(16).padStart(2,"0"),f+=(m&255).toString(16).padStart(2,"0")}return f}function Nn(e,t){if(!e||typeof e!="object")return!1;const o=e;for(const r of t)if(o[r]===!0)return!0;for(const r of Object.keys(o))if(Nn(o[r],t))return!0;return!1}const fn=e=>Math.round((e+Number.EPSILON)*100)/100,wr=e=>{if(!e||typeof e!="object")return;const t=e.meta;if(!t||typeof t!="object")return;const o=t.zone;if(o){if(typeof o=="object"&&o!==null)return o.name;if(typeof o=="string")return o}};function xa(e,t,o,r){const i=be.load(e)||{},a=be.load(t)||{},c=i.outlines||{},d=Object.keys(c),f=d.filter(W=>!W.startsWith("_")).length,l=d.length,m=Object.keys(i.pcbs||{}).length,g=Object.keys(i.cases||{}).length,b=Nn(i.pcbs,["reversible","reverse"]),v=Nn(i.points,["mirror"]),y=i.meta||{},u=y.name??"no_name",P=y.author??"no_author",j=i.points||{},C=Object.keys(j.zones||{}).length,I=j.zones||{},N=Object.keys(I).filter(W=>{const V=I[W];return V&&typeof V=="object"&&("columns"in V||"rows"in V)}),E=N.length,L=E>0;let O="",F="",D="",k=0;const x=Object.keys(a);if(L){const W=[...N].sort(),V=[],U=[],J=[];for(const te of W){const q=I[te],re=Object.keys((q==null?void 0:q.columns)||{}),S=Object.keys((q==null?void 0:q.rows)||{}),Y=(q==null?void 0:q.mirror)===!0||typeof(q==null?void 0:q.mirror)=="object"&&(q==null?void 0:q.mirror)!==null,ne=j.mirror===!0||typeof j.mirror=="object"&&j.mirror!==null,ie=Y||ne;let de=x.filter(ve=>{const ze=a[ve];if(wr(ze)!==te)return!1;if(ze&&typeof ze=="object"){const Ne=ze.meta;if(Ne&&typeof Ne=="object"&&Ne.mirrored===!0)return!1}return!ve.startsWith("mirror_")}).length;ie&&(de*=2),V.push(re.length),U.push(S.length),J.push(de),k+=de}O=V.join(","),F=U.join(","),D=J.join(",")}const A=x.map(W=>{const V=a[W],U=wr(V),te=(U?N.includes(U):!1)?"K":"A",q=fn((V==null?void 0:V.x)??0),re=fn((V==null?void 0:V.y)??0),S=fn((V==null?void 0:V.r)??0);return{name:W,type:te,x:q,y:re,r:S}});A.sort((W,V)=>W.x!==V.x?W.x-V.x:W.y!==V.y?W.y-V.y:W.r!==V.r?W.r-V.r:W.name.localeCompare(V.name));const B=A.map(W=>`${W.type}${W.x.toString()};${W.y.toString()};${W.r.toString()}`).join("|"),z=`${u}|${P}|${B}`,K=wa(z).substring(0,12),X=!v&&b?k*2:k;return{total_generation_time_ms:o,count_outlines:f,count_raw_outlines:l,count_pcbs:m,count_cases:g,is_reversible:b,is_mirrored:v,count_zones:C,matrix_zones:E,has_matrix:L,matrix_col_counts:O,matrix_row_counts:F,matrix_key_counts:D,matrix_keys:k,keyboard_keys:X,config_id:K,previous_config_id:r}}const st=e=>Array.isArray(e)&&e.length===3&&typeof e[0]=="string"&&typeof e[1]=="string"&&typeof e[2]=="string",Ki=(e,t,o)=>!o||o.length===0?{hasConflict:!1}:o.some(i=>st(i)&&i[0]===e&&i[1]===t)?{hasConflict:!0,conflictingName:t}:{hasConflict:!1},ya=(e,t)=>{if(!t||t.length===0)return[];const o=[];for(const r of e){if(!st(r))continue;const[i,a]=r,c=Ki(i,a,t);c.hasConflict&&o.push({injection:r,conflict:c})}return o},Hi=(e,t,o)=>{if(!o||o.length===0)return t;const r=new Set(o.filter(c=>st(c)&&c[0]===e).map(c=>c[1]));let i=1,a=`${t}_${i}`;for(;r.has(a);)i++,a=`${t}_${i}`;return a},hn=(e,t,o)=>{const r=t?[...t]:[];for(const i of e){if(!st(i)){console.warn("[mergeInjectionArraysWithResolution] Skipping invalid injection format:",i);continue}const[a,c,d]=i;if(!Ki(a,c,r).hasConflict)r.push([a,c,d]);else{if(o==="skip")continue;if(o==="overwrite"){const l=r.findIndex(m=>st(m)&&m[0]===a&&m[1]===c);l!==-1&&(r[l]=[a,c,d])}else if(o==="keep-both"){const l=Hi(a,c,r);r.push([a,l,d])}}}return r},en=e=>{const[t,o]=p.useState([]),r=t.length>0?t[0]:null,[i,a]=p.useState(null),[c,d]=p.useState(null),[f,l]=p.useState(null),m=p.useCallback(async(y,u,P=null,j)=>{var L,O,F;const C=j||e.getCurrentInjections();if(y.length===0){e.setInjectionInput(C),e.setConfigInput(u),await e.generateNow(u,C,{pointsonly:!1}),await((L=e.onComplete)==null?void 0:L.call(e,u,C));return}const I=y.filter(D=>st(D)?!0:(console.warn("[useInjectionConflictResolution] Skipping invalid injection format:",D),!1));if(I.length===0){e.setInjectionInput(C),e.setConfigInput(u),await e.generateNow(u,C,{pointsonly:!1}),await((O=e.onComplete)==null?void 0:O.call(e,u,C));return}const R=ya(I,C);if(R.length>0&&!P){const D=R.map(k=>({injection:k.injection,conflict:k.conflict}));G("conflict_encountered",{conflict_count:R.length}),o(D),a(I),d(u),l(C);return}const E=hn(I,C,P||"skip");e.setInjectionInput(E),e.setConfigInput(u),await e.generateNow(u,E,{pointsonly:!1}),await((F=e.onComplete)==null?void 0:F.call(e,u,E))},[e]),g=p.useCallback(async(y,u)=>{var P,j;if(!(!i||!c||t.length===0))if(u){G("conflict_resolved",{strategy:y,apply_to_all:!0,remaining_count:t.length});const C=hn(i,f||e.getCurrentInjections(),y);e.setInjectionInput(C),e.setConfigInput(c),await e.generateNow(c,C,{pointsonly:!1}),await((P=e.onComplete)==null?void 0:P.call(e,c,C)),o([]),a(null),d(null),l(null)}else{G("conflict_resolved",{strategy:y,apply_to_all:!1,remaining_count:t.length});const C=t[0],[I,R]=C.injection,N=C.injection,E=t.slice(1);o(E);let L=[...f||e.getCurrentInjections()],O=[...i||[]];if(y==="overwrite")L=L.filter(F=>!(F[0]===I&&F[1]===R));else if(y==="skip")O=O.filter(F=>!(F[0]===I&&F[1]===R&&F[2]===N[2]));else if(y==="keep-both"){const F=Hi(I,R,L),D=[I,F,N[2]];L=[...L,D],O=O.filter(k=>!(k[0]===I&&k[1]===R&&k[2]===N[2]))}if(l(L),a(O),E.length===0){const F=hn(O,L,"skip");e.setInjectionInput(F),e.setConfigInput(c),await e.generateNow(c,F,{pointsonly:!1}),await((j=e.onComplete)==null?void 0:j.call(e,c,F)),a(null),d(null),l(null)}}},[i,c,f,t,e]),b=p.useCallback(()=>{var y;G("conflict_cancelled",{remaining_count:t.length}),o([]),a(null),d(null),l(null),(y=e.setError)==null||y.call(e,"Loading cancelled by user")},[e,t.length]);return{currentConflict:p.useMemo(()=>r?{name:r.injection[1],type:r.injection[0]}:null,[r]),processInjectionsWithConflictResolution:m,handleConflictResolution:g,handleConflictCancel:b}},ka={templates:"4.3.0",outlines:"4.3.0"},Pt=()=>jt.version,xr=e=>{const t=e.split("-")[0].replace(/^v/,"").split(".");for(;t.length<3;)t.push("0");return t.length>3||!t.every(o=>/^\d+$/.test(o))?null:[Number(t[0]),Number(t[1]),Number(t[2])]},va=(e,t)=>{const o=xr(e),r=xr(t);if(!o||!r)return!1;const[i,a,c]=o,[d,f,l]=r;return i===d&&(a>f||a===f&&c>=l)},_a=(e,t)=>{const o=rt(t),r=rt(ka[e]);return o!==null&&r!==null?zn(o,r):!1},ja=()=>({templates:"",outlines:""}),he=e=>{if(typeof window<"u"&&window.location)try{const r=new URLSearchParams(window.location.search).get(`ff_${e}`);if(r==="true")return!0;if(r==="false")return!1}catch(o){console.warn("[FeatureFlags] Failed to check URL query parameters:",o)}const t=ja()[e];return t==="true"?!0:t==="false"?!1:_a(e,Pt())},$a=50*1024*1024,Ca=10*1024*1024,gn=(e,t)=>{const o=`${t}/`;let r=e;return r.startsWith(o)&&(r=r.substring(o.length)),r=r.replace(/\.(js|svg)$/,""),r},Sa=e=>{let t=e.file("config.yaml")||e.file("config.yml");if(!t){const o=e.file(/^config\.(yaml|yml)$/i);o&&o.length>0&&(t=o[0])}if(!t)throw new Error("The archive is missing a config.yaml file in the root directory.");return t},On=(e,t)=>{if(t&&e>$a)throw new Error(`File exceeds the maximum size limit of 50MB for archives (current size: ${(e/(1024*1024)).toFixed(1)}MB).`);if(!t&&e>Ca)throw new Error(`File exceeds the maximum size limit of 10MB for text files (current size: ${(e/(1024*1024)).toFixed(1)}MB).`)},Vi=(e,t,o)=>{const r=[];return e.forEach(i=>r.push(["footprint",i.name,i.content])),t.forEach(i=>r.push(["outline",i.name,i.content])),o.forEach(i=>r.push(["template",i.name,i.content])),r},Ea=async e=>{let t;try{t=await Yn.loadAsync(e)}catch{throw new Error("The file appears to be corrupted. Please verify the file and try again.")}const r=await Sa(t).async("string"),i=[],a=[];return t.forEach((c,d)=>{if(d.dir)return;const f=c.startsWith("outlines/")&&/\.(js|svg)$/.test(c);if(!(!f&&!c.endsWith(".js"))){if(c.startsWith("footprints/")){const l=d.async("string").then(m=>{const g=gn(c,"footprints");i.push({type:"footprint",name:g,content:m})});a.push(l)}else if(f&&he("outlines")){const l=d.async("string").then(m=>{const g=gn(c,"outlines");i.push({type:"outline",name:g,content:m})});a.push(l)}else if(c.startsWith("templates/")&&he("templates")){const l=d.async("string").then(m=>{const g=gn(c,"templates");i.push({type:"template",name:g,content:m})});a.push(l)}}}),await Promise.all(a),{config:r,injections:i}},Pa=40,Ra=3;class le extends Error{constructor(t){super(t),this.name="RateLimitError"}}const Ia=/^[A-Z][a-z]{2}, \d{2} [A-Z][a-z]{2} \d{4} \d{2}:\d{2}:\d{2} GMT$/,La=e=>{const t=(e==null?void 0:e.trim())??"";let o;if(/^\d+$/.test(t))o=Number(t);else if(Ia.test(t))o=Math.ceil((Date.parse(t)-Date.now())/1e3);else return null;return o>0?o:null},Aa=e=>{const[t,o]=e<60?[e,"second"]:e<3600?[Math.ceil(e/60),"minute"]:[Math.ceil(e/3600),"hour"];return`${t} ${o}${t===1?"":"s"}`},St=(e,t)=>{const o=La(t.headers.get("Retry-After")),r=o===null?"":` ${Aa(o)}`;return`Too many requests to ${e}. Please wait${r} and try again.`};class Et extends Error{constructor(t){super(t),this.name="NotFoundError"}}const Ji=/^https?:\/\//i,Da=/^[a-zA-Z0-9-]+\/[a-zA-Z0-9_.-]+$/,tn=e=>{const t=e.trim();return Da.test(t)?new URL(`https://github.com/${t}`):new URL(Ji.test(t)?t:`https://${t}`)};class za{constructor(){Je(this,"providersByHostname",new Map);Je(this,"otherHostsProvider",null)}register(t,o=[]){o.length===0&&(this.otherHostsProvider=t);for(const r of o)this.providersByHostname.set(r,t)}resolveHostname(t){return this.providersByHostname.get(t)??null}resolve(t){let o;try{o=tn(t).hostname}catch{return null}return this.resolveHostname(o)??(Ji.test(t.trim())?this.otherHostsProvider:null)}}const at=new za,Na=e=>{const t=[],o=e.split(`
`);let r={};for(const i of o){const a=i.trim();if(a.startsWith("[submodule"))r.path&&r.url&&t.push({path:r.path,url:r.url}),r={};else{const c=a.indexOf("=");if(c!==-1){const d=a.substring(0,c).trim(),f=a.substring(c+1).trim();d==="path"?r.path=f:d==="url"&&(r.url=f)}}}return r.path&&r.url&&t.push({path:r.path,url:r.url}),t},yr=e=>/^[A-Za-z0-9_.-]+$/.test(e)&&e!=="."&&e!=="..",qi=e=>{if(e.length!==2)return null;const[t,o]=e,r=o.replace(/\.git$/,"");return!yr(t)||!yr(r)?null:{owner:t,repo:r}},Oa=e=>e.startsWith("ssh://")||!e.includes("://")&&/^[^/]*:/.test(e),Ma=/^ssh:\/\/[\w.-]+@([^/:]+)(?::\d+)?\/(.*)$/,Wa=/^[\w.-]+@([^/:]+):(.*)$/,Fa=(e,t)=>{const r=(t.startsWith("ssh://")?Ma:Wa).exec(t);if(!r)return null;const[,i,a]=r,c=qi(a.replace(/\/$/,"").split("/"));if(!c)return null;const d=i.toLowerCase(),f=at.resolveHostname(d);return f instanceof Rt?{provider:f,host:void 0,...c}:e.host&&new URL(e.host).hostname===d?{...e,...c}:null},Ua=(e,t)=>{if(Oa(t))return Fa(e,t);if(!t.startsWith("./")&&!t.startsWith("../")){const a=at.resolve(t);if(!(a instanceof Rt))return null;try{const{owner:c,repo:d,host:f}=a.parseUrl(t);return{provider:a,owner:c,repo:d,host:f}}catch{return null}}const o=[e.owner,e.repo];let r=t.endsWith("/")?t.slice(0,-1):t;for(;r.startsWith("./")||r.startsWith("../");)if(r.startsWith("./"))r=r.slice(2);else{if(o.pop()===void 0)return null;r=r.slice(3)}o.push(...r.split("/"));const i=qi(o);return i&&{...e,...i}};class Rt{async fetchConfig(t){const o=this.parseUrl(t),{owner:r,repo:i,branch:a,filePath:c,isRepoRoot:d}=o,f=o.host;console.log(`[GitHub] Starting fetch of ${r}/${i}`);const l=[],m=[],g=[],b=new Map,v=async(u,P,j,C,I)=>{try{const R=await this.fetchFileContent(r,i,".gitmodules",P,f),N=Na(R);for(const E of N)if(E.path.includes(j)||E.path.includes(C)&&he("outlines")||E.path.includes(I)&&he("templates")){const L=E.path.includes(C),O=E.path.includes(I),F=L?C:O?I:j,D=L?m:O?g:l,k=E.path.substring(E.path.indexOf(F)+F.length+1),x=Ua({provider:this,owner:r,repo:i,host:f},E.url);if(!x){console.warn(`Skipped submodule ${E.path}: the app cannot read its URL`);continue}const A=W=>x.provider.fetchFootprintsFromDirectory(x.owner,x.repo,"",W,L?[".js",".svg"]:[".js"],x.host),B=b.get(E.path);let z=[],M="the listing of its folder gives no pinned commit";if(B)try{z=await A(B),M=`no file loaded at its pinned commit ${B}`}catch(W){if(W instanceof le)throw W;M=W instanceof Et?`its repository has no commit ${B}`:`the read at its pinned commit ${B} failed with ${W}`}let K="";if(z.length)K=`at its pinned commit ${B}`;else for(const W of["main","master"])try{z=await A(W),K=`from its branch ${W}, because ${M}`;break}catch(V){if(V instanceof le)throw V;if(!(V instanceof Et)||W==="master"){console.warn(`Failed to fetch submodule footprints of ${E.path}`);break}}K&&console.log(`[GitHub] Read submodule ${E.path} ${K}`);const X=z.map(W=>({name:k?`${k}/${W.name}`:W.name,content:W.content}));D.push(...X)}}catch(R){if(R instanceof le)throw R}};if(!d){if(!c)throw new Error("Invalid URL. File path not specified.");const u=await this.fetchFileContent(r,i,c,a,f);On(u.length,!1);const P=c.split("/").pop()||"";if(!(P==="config.yaml"||P==="config.yml"))return{config:u,footprints:[],outlines:[],templates:[],configPath:P};const C=c.substring(0,c.lastIndexOf("/")),I=C?`${C}/footprints`:"footprints",R=C?`${C}/outlines`:"outlines",N=C?`${C}/templates`:"templates";try{const E=await this.fetchFootprintsFromDirectory(r,i,I,a,[".js"],f,b);l.push(...E)}catch(E){if(E instanceof le)throw E}if(he("outlines"))try{const E=await this.fetchFootprintsFromDirectory(r,i,R,a,[".js",".svg"],f,b);m.push(...E)}catch(E){if(E instanceof le)throw E}if(he("templates"))try{const E=await this.fetchFootprintsFromDirectory(r,i,N,a,[".js"],f,b);g.push(...E)}catch(E){if(E instanceof le)throw E}return await v(C,a,I,R,N),{config:u,footprints:l,outlines:m,templates:g,configPath:P}}const y=async u=>{let P="",j="",C=!0;try{P=await this.fetchFileContent(r,i,"config.yaml",u,f),j=""}catch(E){if(E instanceof le)throw E;try{P=await this.fetchFileContent(r,i,"config.yml",u,f),j=""}catch(L){if(L instanceof le)throw L;try{P=await this.fetchFileContent(r,i,"ergogen/config.yaml",u,f),j="ergogen"}catch(O){if(O instanceof le)throw O;try{P=await this.fetchFileContent(r,i,"ergogen/config.yml",u,f),j="ergogen"}catch(F){if(F instanceof le)throw F;const{configYamls:D,anyYamls:k}=await this.bfsForYamlFiles(r,i,u,f);if(D.length>0){const x=D[0];P=await this.fetchFileContent(r,i,x,u,f),j=x.includes("/")?x.substring(0,x.lastIndexOf("/")):""}else if(k.length>0){const x=k[0];P=await this.fetchFileContent(r,i,x,u,f),j=x.includes("/")?x.substring(0,x.lastIndexOf("/")):"",C=!1}else throw new Error("No YAML configuration files found in repository")}}}}if(On(P.length,!1),!C)return{config:P,footprints:[],outlines:[],templates:[],configPath:j};const I=j?`${j}/footprints`:"footprints",R=j?`${j}/outlines`:"outlines",N=j?`${j}/templates`:"templates";try{const E=await this.fetchFootprintsFromDirectory(r,i,I,u,[".js"],f,b);l.push(...E)}catch(E){if(E instanceof le)throw E}if(he("outlines"))try{const E=await this.fetchFootprintsFromDirectory(r,i,R,u,[".js",".svg"],f,b);m.push(...E)}catch(E){if(E instanceof le)throw E}if(he("templates"))try{const E=await this.fetchFootprintsFromDirectory(r,i,N,u,[".js"],f,b);g.push(...E)}catch(E){if(E instanceof le)throw E}return await v(j,u,I,R,N),{config:P,footprints:l,outlines:m,templates:g,configPath:j}};if(a!=="main")return await y(a);try{return await y("main")}catch(u){if(u instanceof le)throw u;return await y("master")}}async fetchFootprintsFromDirectory(t,o,r,i,a,c,d){const f=[],l=async m=>{try{const g=await this.listDirectory(t,o,m,i,c);for(const b of g){const v=b.path.startsWith(m)?b.path:m?`${m}/${b.path}`:b.path;if(b.type==="file"){if(a.some(u=>b.name.endsWith(u)))try{const u=await this.fetchFileContent(t,o,v,i,c),P=r?v.slice(r.length+1).replace(/\.[^/.]+$/,""):v.replace(/\.[^/.]+$/,"");console.log(`[GitHub] Loaded footprint: ${P}`),f.push({name:P,content:u})}catch(u){if(u instanceof le)throw u;const P=u;console.warn(`Failed to fetch file content: ${v}`,P.stack||P)}}else b.type==="dir"?await l(v):b.type==="submodule"&&(d==null||d.set(v,b.commit))}}catch(g){if(g instanceof le||m===r)throw g}};return await l(r),f}async bfsForYamlFiles(t,o,r,i){const a=[],c=[],d=[{path:"",depth:0}],f=new Set;let l=0;for(;d.length>0&&l<Pa;){const{path:m,depth:g}=d.shift();if(!f.has(m)){f.add(m);try{l++;const b=await this.listDirectory(t,o,m,r,i);for(const v of b)if(v.type==="file"){const y=v.name.toLowerCase();(y.endsWith(".yaml")||y.endsWith(".yml"))&&!y.startsWith(".")&&y.replace(/\.(yaml|yml)$/,"")!=="metadata"&&y.replace(/\.(yaml|yml)$/,"")!=="virtual_env"&&(v.name==="config.yaml"||v.name==="config.yml"?a.push(v.path):c.push(v.path))}else v.type==="dir"&&g<Ra&&(v.name.startsWith(".")||d.push({path:v.path,depth:g+1}));if(a.length>0||c.length>0&&(d.length===0||d[0].depth>g))break}catch(b){if(b instanceof le)throw b;continue}}}return{configYamls:a,anyYamls:c}}}const Ba=(e,t)=>{var d,f,l,m;if(!e)return{isLimitExceeded:!1,error:null};if(t.includes("raw.githubusercontent.com"))return e.status===429?(console.warn("[GitHub] Raw content rate limit exceeded (429). Please wait 30 minutes and try again."),{isLimitExceeded:!0,error:"You've reached your hourly request allowance for loading content from GitHub. Please wait 30 minutes and try again."}):{isLimitExceeded:!1,error:null};const r=((d=e.headers)==null?void 0:d.get("X-RateLimit-Limit"))||"unknown",i=((f=e.headers)==null?void 0:f.get("X-RateLimit-Remaining"))||"unknown",a=((l=e.headers)==null?void 0:l.get("X-RateLimit-Used"))||"unknown",c=((m=e.headers)==null?void 0:m.get("X-RateLimit-Reset"))||"unknown";if(console.log(`[GitHub Rate Limit] Limit: ${r}, Remaining: ${i}, Used: ${a}, Reset: ${c}`),e.status===429)return{isLimitExceeded:!0,error:St("api.github.com",e)};if(e.status===403&&i==="0")return console.warn("[GitHub] Rate limit exceeded. Please wait and try again in about an hour."),{isLimitExceeded:!0,error:"Cannot load from GitHub right now. You've used your hourly request allowance. Please wait about an hour and try again."};if(i!=="unknown"&&r!=="unknown"){const g=parseInt(r),b=parseInt(i),v=(g-b)/g*100;if(v>=80&&b>0)return console.warn(`[GitHub] Approaching rate limit: ${v.toFixed(1)}% used`),{isLimitExceeded:!1,error:"Loading from GitHub may become unavailable soon. You've used most of your hourly request allowance. This will reset within an hour."}}return{isLimitExceeded:!1,error:null}};class Ta extends Rt{constructor(){super(...arguments);Je(this,"rateLimitWarning",null)}parseUrl(o){let r="main",i;const a=tn(o).pathname.split("/").filter(Boolean);if(a.length<2)throw new Error("Invalid GitHub URL. Must contain owner and repository.");const c=a[0];let d=a[1];const f=a.length===2||a.length===4&&a[2]==="tree";return f?a.length===4&&(r=a[3]):a[2]==="blob"||a[2]==="tree"?(r=a[3],i=a.slice(4).join("/")):i=a.slice(2).join("/"),d.endsWith(".git")&&(d=d.slice(0,-4)),{owner:c,repo:d,branch:r,filePath:i,isRepoRoot:f}}async fetchFileContent(o,r,i,a){const c=`https://raw.githubusercontent.com/${o}/${r}/${a}/${i}`,d=await fetch(c);if(this.checkRateLimits(d,c),!d.ok)throw new Error(`Failed to fetch file content from GitHub: ${d.status}`);return await d.text()}async listDirectory(o,r,i,a){const c=`https://api.github.com/repos/${o}/${r}/contents/${i}?ref=${a}`,d=await fetch(c);if(this.checkRateLimits(d,c),!d.ok){const m=`Failed to list directory from GitHub: ${d.status}`;throw d.status===404?new Et(m):new Error(m)}const f=await d.json();let l=[];if(Array.isArray(f))l=f;else if(f&&typeof f=="object"&&"tree"in f&&Array.isArray(f.tree))l=f.tree;else throw new Error("Target path is not a directory");return l.map(m=>{const g=m.name||m.path.split("/").pop()||"";return m.type==="file"&&m.download_url===null?{name:g,path:m.path,type:"submodule",commit:m.sha}:{name:g,path:m.path,type:m.type==="tree"?"dir":m.type==="blob"?"file":m.type}})}checkRateLimits(o,r){const i=Ba(o,r);if(i.error&&!this.rateLimitWarning&&(this.rateLimitWarning=i.error),i.isLimitExceeded)throw new le(i.error||"Rate limit exceeded")}async fetchConfig(o){this.rateLimitWarning=null;const r=await super.fetchConfig(o);return this.rateLimitWarning&&(r.rateLimitWarning=this.rateLimitWarning),r}}at.register(new Ta,["github.com","www.github.com"]);const Yi=async e=>{const t=at.resolve(e);if(!t)throw new Error("Unsupported repository provider URL");return t.fetchConfig(e)};function Xi(e){return e.get("github")||e.get("codeberg")||e.get("forgejo")||e.get("gitea")||null}const Ga="Forgejo/Gitea requires a URL including the host (e.g., host/owner/repo)";function Zi(e,t){const o=t.trim();if(o.includes("://")||o.includes("github.com")||o.includes("codeberg.org"))return{url:o};switch(e){case"github":return{url:`https://github.com/${o}`};case"codeberg":return{url:`https://codeberg.org/${o}`};case"forgejo":{const r=o.split("/");return r.length>=2&&r[0].includes(".")?{url:`https://${o}`}:{error:Ga}}}}class Ka extends Rt{parseUrl(t){let o="main",r;const i=tn(t).pathname.split("/").filter(Boolean);if(i.length<2)throw new Error("Invalid Codeberg URL. Must contain owner and repository name.");const a=i[0];let c=i[1];const d=i.length===2||i.length===5&&i[2]==="src"&&(i[3]==="branch"||i[3]==="commit");return d?i.length===5&&(o=i[4]):i.length>=5&&i[2]==="src"&&(i[3]==="branch"||i[3]==="commit")?(o=i[4],r=i.slice(5).join("/")):r=i.slice(2).join("/"),c.endsWith(".git")&&(c=c.slice(0,-4)),{owner:a,repo:c,branch:o,filePath:r,isRepoRoot:d}}async fetchFileContent(t,o,r,i){const a=`https://codeberg.org/api/v1/repos/${t}/${o}/raw/${r}?ref=${i}`,c=await fetch(a);if(c.status===429)throw new le(St("codeberg.org",c));if(!c.ok)throw new Error(`Failed to fetch file content from Codeberg API: ${c.status}`);return await c.text()}async listDirectory(t,o,r,i){const a=r?`/${r}`:"",c=`https://codeberg.org/api/v1/repos/${t}/${o}/contents${a}?ref=${i}`,d=await fetch(c);if(d.status===429)throw new le(St("codeberg.org",d));if(!d.ok){const l=`Failed to list directory from Codeberg API: ${d.status}`;throw d.status===404?new Et(l):new Error(l)}const f=await d.json();if(!Array.isArray(f))throw new Error("Target path is not a directory");return f.map(l=>{const m=l.path||l.name;return l.type==="submodule"?{name:l.name,path:m,type:"submodule",commit:l.sha}:{name:l.name,path:m,type:l.type}})}}at.register(new Ka,["codeberg.org","www.codeberg.org"]);class Ha extends Rt{parseUrl(t){let o="",r="",i="main",a,c=!0;const d=tn(t),f=d.origin,l=d.pathname.split("/").filter(Boolean);if(l.length<2)throw new Error("Invalid Forgejo/Gitea URL. Must contain owner and repository name.");return o=l[0],r=l[1],c=l.length===2||l.length===5&&l[2]==="src"&&(l[3]==="branch"||l[3]==="commit"),c?l.length===5&&(i=l[4]):l.length>=5&&l[2]==="src"&&(l[3]==="branch"||l[3]==="commit")?(i=l[4],a=l.slice(5).join("/")):a=l.slice(2).join("/"),r.endsWith(".git")&&(r=r.slice(0,-4)),{owner:o,repo:r,branch:i,filePath:a,isRepoRoot:c,host:f}}async fetchFileContent(t,o,r,i,a){const c=`${a}/api/v1/repos/${t}/${o}/raw/${r}?ref=${i}`,d=await fetch(c);if(d.status===429)throw new le(St(new URL(a).host,d));if(!d.ok)throw new Error(`Failed to fetch file content from Gitea/Forgejo API: ${d.status}`);return await d.text()}async listDirectory(t,o,r,i,a){const c=r?`/${r}`:"",d=`${a}/api/v1/repos/${t}/${o}/contents${c}?ref=${i}`,f=await fetch(d);if(f.status===429)throw new le(St(new URL(a).host,f));if(!f.ok){const m=`Failed to list directory from Gitea/Forgejo API: ${f.status}`;throw f.status===404?new Et(m):new Error(m)}const l=await f.json();if(!Array.isArray(l))throw new Error("Target path is not a directory");return l.map(m=>{const g=m.path||m.name;return m.type==="submodule"?{name:m.name,path:g,type:"submodule",commit:m.sha}:{name:m.name,path:g,type:m.type}})}}const Va=new Ha;at.register(Va);const Ja=({processInjectionsWithConflictResolution:e,setError:t,showAddressError:o})=>{const[r,i]=p.useState(!1),a=p.useRef(!1);return p.useEffect(()=>{const c=async()=>{const d=new URLSearchParams(window.location.search),f=d.get("github"),l=d.get("codeberg");let m=Xi(d);if(m){if(l&&!l.includes("codeberg.org"))m=`https://codeberg.org/${l}`;else if(f&&!f.includes("github.com"))m=`https://github.com/${f}`;else if(!f&&!l){const g=Zi("forgejo",m);if("error"in g){o(g.error);return}m=g.url}i(!0),console.log("[useConfigLoader] Loading from URL parameter:",m);try{const g=await Yi(m);console.log("[useConfigLoader] Fetch result:",{configLength:g.config.length,footprintsCount:g.footprints.length,outlinesCount:g.outlines.length,configPath:g.configPath,rateLimitWarning:g.rateLimitWarning}),g.rateLimitWarning&&t(g.rateLimitWarning);const b=Vi(g.footprints,g.outlines,g.templates);await e(b,g.config)}catch(g){console.error("[useConfigLoader] Failed to load from remote repository:",g),o(`Failed to load from remote repository: ${g instanceof Error?g.message:String(g)}`)}finally{i(!1)}}};a.current||(a.current=!0,c())},[e,t,o]),{isLoading:r}},kr="background-preview-",qa=()=>({version:0,active:null,settledVersion:null,settledRequestKey:null}),Ya=e=>!e||!e.startsWith(kr)?null:e.slice(kr.length),Xa=(e,t,o,r)=>JSON.stringify([e,t,o,r]),Za=(e,t,o)=>{var i;return o?(((i=e.active)==null?void 0:i.requestKey)??e.settledRequestKey)===t:!1},Qa=(e,t)=>{e.version+=1;const r={requestId:`${t.isManual?"ergogen-manual":"ergogen-generate"}-${e.version}-${t.now??Date.now()}`,version:e.version,targetConfigId:t.targetConfigId,requestKey:t.requestKey,isManual:t.isManual};return e.active=r,e.settledVersion=null,e.settledRequestKey=null,r},ec=(e,t)=>{const o=Ya(t.requestId);if(o!==null)return{kind:"background-preview",configId:o};if(!e.active||t.requestId!==e.active.requestId)return{kind:"stale"};const r=e.active;return e.active=null,t.type==="error"?(e.settledVersion=null,e.settledRequestKey=null,{kind:"active-error",isManual:r.isManual}):t.type==="success"?(e.settledVersion=r.version,e.settledRequestKey=r.requestKey,{kind:"active-success",version:r.version,targetConfigId:r.targetConfigId,isManual:r.isManual}):(e.settledVersion=null,e.settledRequestKey=null,{kind:"active-unknown",isManual:r.isManual})},tc=(e,t)=>e.active===null&&e.settledVersion!==null&&t===e.settledVersion,mn=e=>{e.active=null,e.settledVersion=null,e.settledRequestKey=null},vr=e=>{e.version+=1,e.active=null,e.settledVersion=null,e.settledRequestKey=null};class Ce extends Error{constructor(o,r){super(r);Je(this,"name","AutorouteFailure");Je(this,"reason");this.reason=o}}const nc=2e4,oc='The autorouter reads only KiCad 8 boards. Please add "template: kicad8" to your PCB definition.',rc=({name:e,message:t,code:o})=>e==="KicadPcbError"&&o==="kicad-version-unsupported"?new Ce("unsupported_board",oc):e==="UnsupportedBoardError"?new Ce("unsupported_board",t):e==="KicadPcbError"||e==="DsnParseError"||e==="ExtraRulesError"?new Ce("parse_error",t):new Ce("unknown",t),ic=(e,t,o,r,i)=>new Promise((a,c)=>{const d=new AbortController,f={signal:d.signal},l=()=>{d.abort(),i()},m=b=>{l(),c(b)},g=()=>m(new Ce("worker_crash","The autorouter stopped unexpectedly."));e.addEventListener("message",b=>{const v=b.data;v.id===t.id&&(v.type==="progress"?r==null||r(v.progress):v.type==="success"?(l(),a(v.result)):m(rc(v.error)))},f),e.addEventListener("error",g,f),e.addEventListener("messageerror",g,f);for(const b of o.cancel)b.addEventListener("abort",()=>m(b.reason),f);o.timeout.addEventListener("abort",()=>m(new Ce("timeout",`Routing did not finish within ${t.settings.timeLimitSeconds} seconds.`)),f);try{e.postMessage(t)}catch(b){m(b)}}),Qi=({createWorker:e=Xs,watchdog:t=o=>AbortSignal.timeout(o)}={})=>{let o,r=1;return{routePcb:async(c,{settings:d,signal:f,onProgress:l})=>{if(o)throw new Ce("unknown","Another board is still being routed.");f==null||f.throwIfAborted();const m=e();if(!m)throw new Ce("unavailable","This browser cannot start the autorouter.");const g=new AbortController;o=g;let b=!1;const v=()=>{b||(b=!0,m.terminate(),o===g&&(o=void 0))},y=performance.now();try{return{...await ic(m,{type:"route",id:r++,pcb:c,settings:d},{cancel:f?[f,g.signal]:[g.signal],timeout:t(d.timeLimitSeconds*1e3+nc)},l,v),durationMs:performance.now()-y}}finally{v()}},dispose:()=>o==null?void 0:o.abort()}},sc=20240108,es="_routed",ac=e=>{const t=e.match(/\(version\s+"?(\d+)"?\s*\)/);return t?Number(t[1]):null},ts=(e,t,o)=>{if(e.startsWith("_")||e.endsWith(es)||Object.hasOwn(t,e))return"none";const r=ac(o);return r!==null&&r>=sc?"eligible":"unsupported"},ns=(e,t,o)=>ts(e,t,o)==="eligible",os=(e,t)=>{if(!t(e))return e;let o=2;for(;t(`${e}_${o}`);)o++;return`${e}_${o}`},rs=(e,t,o,r)=>{const i=[...Object.values(o),...Object.values(r)].find(a=>a.sourceName===e);return i?i.routedName:os(`${e}${es}`,a=>t.includes(a)||Object.hasOwn(o,a)||Object.hasOwn(r,a))},is=(e,t)=>{const o=Object.values(t);if(o.length===0)return{results:e,routedExposedNames:{}};const r=(e==null?void 0:e.pcbs)??{},i=new Set([...Object.keys(r),...o.map(l=>l.routedName)]),a={};for(const l of o){if(!Object.hasOwn(r,l.routedName)){a[l.routedName]=l.routedName;continue}const m=os(l.routedName,g=>i.has(g));i.add(m),a[l.routedName]=m}const c={};for(const[l,m]of Object.entries(r)){c[l]=m;for(const g of o)g.sourceName===l&&(c[a[g.routedName]]=g.pcb)}for(const l of o)Object.hasOwn(r,l.sourceName)||(c[a[l.routedName]]=l.pcb);const d={},f={};for(const l of o)d[l.sourceName]=l.dsn,f[l.sourceName]=l.ses;return{results:{...e,pcbs:c,pcbDsns:d,pcbSess:f},routedExposedNames:a}},_r=e=>e.replace(/"(?:[^"\\]|\\.)*"|\((uuid|tstamp)\s+(?:"[^"]*"|[^\s()"]+)\s*\)|\((date)\s+"\d{4}-\d{2}-\d{2}"\s*\)/g,(t,o,r)=>o||r?`(${o??r})`:t),jr=new WeakMap,cc=(e,t)=>{const o=e.sourcePcb;if(t===o)return!0;const r=jr.get(e);if((r==null?void 0:r.current)===t&&r.source===o)return r.matches;const i=_r(t)===_r(o);return jr.set(e,{current:t,source:o,matches:i}),i},ss=(e,t,o)=>{if(t&&!Object.hasOwn(t,e.sourceName))return"orphaned";if(o!==e.settingsKey)return"stale";const r=t==null?void 0:t[e.sourceName];return r===void 0||cc(e,r)?"fresh":"stale"},$r=e=>`${e} has no connections left to route.`,Cr=e=>e===1?"1 connection is still unrouted":`${e} connections are still unrouted`,lc=(e,t)=>{const o=`Finish ${e.unrouted===1?"it":"them"} in KiCad.`;return e.stoppedBy==="time"?`Autorouting of ${e.sourceName} stopped after ${t} seconds and delivered the best partial result (${Cr(e.unrouted)}). ${o}`:`${e.routedName}.kicad_pcb is partially routed: ${Cr(e.unrouted)}. ${o}`},dc={offline:"You appear to be offline, and the autorouter needs a connection the first time it runs.",reload:"If a new version of the app was released, reload the page and try again."},uc=(e,t,o)=>{const r=o?` ${dc[o]}`:"";return`Autorouting of ${e} failed: ${t.replace(/\.$/,"")}.${r} Your other outputs are unaffected.`},bn="byConfig",pc=3e3,as=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),Sr=e=>typeof e=="string"&&e.length>0&&e!=="__proto__",fc=e=>as(e)&&Sr(e.sourceName)&&Sr(e.routedName)&&typeof e.pcb=="string"&&typeof e.sourcePcb=="string"&&typeof e.dsn=="string"&&typeof e.ses=="string"&&typeof e.settingsKey=="string"&&(e.status==="complete"||e.status==="partial")&&(e.stoppedBy==="converged"||e.stoppedBy==="passes"||e.stoppedBy==="effort"||e.stoppedBy==="time")&&typeof e.unrouted=="number"&&Number.isSafeInteger(e.unrouted)&&e.unrouted>=0&&typeof e.durationMs=="number"&&Number.isFinite(e.durationMs)&&e.durationMs>=0,hc=e=>{const t={};if(!as(e))return t;for(const[o,r]of Object.entries(e))fc(r)&&r.routedName===o&&(t[o]=r);return t},eo=async(e,t)=>{try{return await new Promise(o=>{const r=AbortSignal.timeout(pc),i=indexedDB.open("ergogen:routed-pcbs",1);let a=!1;const c=f=>{a=!0,r.onabort=null,o(f)},d=()=>c(!1);r.onabort=d,i.addEventListener("blocked",d),i.onerror=d,i.onupgradeneeded=()=>i.result.createObjectStore(bn),i.onsuccess=()=>{const f=i.result;try{if(a)return;const l=f.transaction(bn,e);l.oncomplete=()=>c(!0),l.onabort=d,t(l.objectStore(bn))}catch{d()}finally{f.close()}}})}catch{return!1}},cs=async e=>{const t=Object.create(null);return e.length?await eo("readonly",r=>{for(const i of e){const a=r.get(i);a.onsuccess=()=>{const c=hc(a.result);Object.keys(c).length&&(t[i]=c)}}})?t:{}:t},gc=async e=>(await cs([e]))[e]??{},Er=async(e,t)=>{await eo("readwrite",o=>o.put(t,e))},Pr=async e=>{await eo("readwrite",t=>t.delete(e))},De={trackWidthMm:.15,clearanceMm:.2,viaDiameterMm:.56,viaDrillMm:.3,edgeClearanceMm:.2,holeClearanceMm:.2,minNeckWidthMm:.15,minTrackWidthMm:.1,minClearanceMm:.1,minViaDiameterMm:.25,minViaDrillMm:.15,extraRulesJson:"",maxPasses:200,timeLimitSeconds:300,seed:1},mc=["trackWidthMm","clearanceMm","viaDiameterMm","viaDrillMm","edgeClearanceMm","holeClearanceMm","minNeckWidthMm","minTrackWidthMm","minClearanceMm","minViaDiameterMm","minViaDrillMm"],bc={maxPasses:{min:1,max:2e3},timeLimitSeconds:{min:10,max:1800},seed:{min:0,max:Number.MAX_SAFE_INTEGER}},it=e=>Math.round(e*1e3),ls=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),wc=(e,t)=>typeof e=="number"&&Number.isFinite(it(e))&&it(e)>=1?e:De[t],wn=(e,t)=>{if(typeof e!="number"||!Number.isFinite(e))return De[t];const{min:o,max:r}=bc[t];return Math.min(r,Math.max(o,Math.round(e)))},Bt=e=>{const t=ls(e)?e:{},o=Object.fromEntries(mc.map(r=>[r,wc(t[r],r)]));return it(o.viaDrillMm)>=it(o.viaDiameterMm)&&(o.viaDiameterMm=De.viaDiameterMm,o.viaDrillMm=De.viaDrillMm),it(o.minViaDrillMm)>=it(o.minViaDiameterMm)&&(o.minViaDiameterMm=De.minViaDiameterMm,o.minViaDrillMm=De.minViaDrillMm),o.minNeckWidthMm=Math.min(o.minNeckWidthMm,o.trackWidthMm),{...o,extraRulesJson:typeof t.extraRulesJson=="string"?t.extraRulesJson:"",maxPasses:wn(t.maxPasses,"maxPasses"),timeLimitSeconds:wn(t.timeLimitSeconds,"timeLimitSeconds"),seed:wn(t.seed,"seed")}},xc=e=>{if(e.trim()==="")return{};let t;try{t=JSON.parse(e)}catch(o){return{error:`The advanced rules are not valid JSON: ${o instanceof Error?o.message:String(o)}`}}return ls(t)?{rules:t}:{error:"The advanced rules must be a JSON object."}},to=e=>JSON.stringify(Object.fromEntries(Object.keys(De).map(t=>[t,e[t]]))),Mn="ergogen:config",Jt="ergogen:multi-config",Wn="LOCAL_STORAGE_CONFIG",Rr=5e3,ds=e=>!e||!Array.isArray(e)?e:e.filter(t=>{if(!Array.isArray(t)||t.length!==3)return!0;const[o]=t;return!(o==="outline"&&!he("outlines")||o==="template"&&!he("templates"))}),yc=e=>{if(!e||!Array.isArray(e))return null;const t=e.some(a=>Array.isArray(a)&&a[0]==="outline"),o=e.some(a=>Array.isArray(a)&&a[0]==="template"),r=t&&!he("outlines"),i=o&&!he("templates");if(r||i){const a=[];return r&&a.push("outlines"),i&&a.push("templates"),`Custom ${a.join(" and ")} were skipped because the respective feature flags are disabled in settings.`}return null},kc=e=>{if(!e||typeof e!="object")return null;const t=e;if(!t.pcbs||typeof t.pcbs!="object")return null;const o=t.pcbs;for(const r of Object.values(o))if(r&&typeof r=="object"&&(!r.template||r.template==="kicad5")){const i=r.footprints;if(i&&typeof i=="object"){for(const a of Object.values(i))if(a&&typeof a=="object"&&typeof a.what=="string"&&a.what.startsWith("ceoloide"))return'KiCad 5 is deprecated. Please add "template: kicad8" to your PCB definitions to avoid errors when opening PCB files with KiCad 8 or newer.'}}return null},vc=(e,t)=>{if(e&&typeof e=="object"){const o=e;return o.points&&t?{...o,pcbs:void 0,cases:void 0}:o}return e},Fn=e=>{var t;return((t=e==null?void 0:e.getRealtimeConfigInput)==null?void 0:t.call(e))??(e==null?void 0:e.configInput)??""},Ir="Legacy Config",_c="Legacy Config (older)",xn=()=>({version:2,activeConfigId:null,configs:[]}),jc=(e,t)=>{if(!e)return{container:xn()};try{const o=JSON.parse(e);if(o&&typeof o.version=="number"){const r=(o.configs||[]).map(i=>({...i,createdAt:i.createdAt||t,updatedAt:i.updatedAt||t}));return{container:{...o,configs:r}}}}catch(o){return{container:xn(),readError:o}}return{container:xn()}},Lr=e=>{if(e===null)return"";let t;try{t=JSON.parse(e)}catch{return e}return typeof t=="string"?t:e},yn=e=>e.trim()==="",$c=(e,t,o)=>{const{container:r,readError:i}=jc(e.multiConfig,t),a=Lr(e.legacyConfig),c=Lr(e.singleConfig),d=yn(c)?a:c;if(yn(d))return{container:r,stored:e,readError:i};const f=r.configs.some(u=>u.name===Ir),l=u=>f&&r.configs.some(P=>P.config===u),m=new Set(r.configs.map(u=>u.name)),g=(u,P)=>{let j=u;for(let C=2;m.has(j);C++)j=`${u} ${C}`;return m.add(j),{id:o(),name:j,config:P,createdAt:t,updatedAt:t}},b=[{name:_c,text:a===d?"":a},{name:Ir,text:d}].filter(({text:u})=>!yn(u)&&!l(u)).map(({name:u,text:P})=>g(u,P)),v={...e,legacyConfig:null,singleConfig:null};if(b.length===0)return{container:r,stored:v,readError:i};const y={version:2,activeConfigId:f?r.activeConfigId:b[b.length-1].id,configs:[...r.configs,...b]};return{container:y,stored:{...v,multiConfig:JSON.stringify(y)},readError:i}},et=(e,t)=>{if(typeof window>"u")return t;try{const o=localStorage.getItem(e);return o!==null?JSON.parse(o):t}catch{return t}},kn=()=>({debug:et("ergogen:config:debug",!1),autoGen:et("ergogen:config:autoGen",!0),autoGen3D:et("ergogen:config:autoGen3D",!0),kicanvasPreview:et("ergogen:config:kicanvasPreview",!0),stlPreview:et("ergogen:config:stlPreview",!0),autorouting:et("ergogen:config:autorouting",!1),sendUsageMetrics:Qt()}),us=p.createContext(null),kt=()=>typeof window<"u"&&window.crypto&&window.crypto.randomUUID?window.crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,e=>{const t=Math.random()*16|0;return(e==="x"?t:t&3|8).toString(16)}),vn=(e,t)=>{let o=0;for(const r of e){const i=r.name.match(t);if(i){const a=parseInt(i[1],10);!isNaN(a)&&a>o&&(o=a)}}return o+1},qt="ergogen:deleted-config",Cc=e=>{try{const t=localStorage.getItem(qt),o={version:1,configs:[]};if(t){const i=JSON.parse(t);i&&Array.isArray(i.configs)&&(o.configs=i.configs,i.version!==void 0&&(o.version=i.version))}const r={...e,deletedAt:new Date().toISOString()};o.configs.push(r),localStorage.setItem(qt,JSON.stringify(o))}catch(t){console.error("Failed to save deleted config to storage:",t)}},Ar=()=>{try{const e=localStorage.getItem(qt);if(!e)return;const t=JSON.parse(e);if(!t||!Array.isArray(t.configs))return;let o=t.configs;const r=Date.now(),i=90*24*60*60*1e3;o=o.filter(c=>{const d=new Date(c.deletedAt).getTime();return r-d<=i}),o.length>100&&(o.sort((c,d)=>{const f=new Date(c.updatedAt).getTime(),l=new Date(d.updatedAt).getTime();return f-l}),o=o.slice(o.length-100));const a={version:t.version||1,configs:o};localStorage.setItem(qt,JSON.stringify(a))}catch(e){console.error("Failed to prune deleted configs:",e)}},Dr=e=>{if(!e)return;let t="";if(typeof e=="string")t=e;else if(Array.isArray(e))t=e.join("");else return;return t=t.replace(/width="[^"]+"/,'width="284px"').replace(/height="[^"]+"/,'height="134px"'),t=t.replace(/<svg/,'<svg style="background-color: rgb(51,51,51);"'),t=t.replaceAll(/stroke="#000"/g,'stroke="#AAA"'),t=t.replaceAll(/stroke:#000/g,"stroke:#AAA"),t},ke=(e,t,o=2)=>{if(typeof window>"u")return;const r={version:o,activeConfigId:t,configs:e};localStorage.setItem(Jt,JSON.stringify(r))},Sc=()=>{if(typeof window>"u")return{version:2,activeConfigId:null,configs:[]};const e={multiConfig:localStorage.getItem(Jt),legacyConfig:localStorage.getItem(Wn),singleConfig:localStorage.getItem(Mn)},t=$c(e,new Date().toISOString(),kt);t.readError&&console.error("Failed to parse multi-config storage:",t.readError);const o=[[Jt,"multiConfig"],[Wn,"legacyConfig"],[Mn,"singleConfig"]];for(const[r,i]of o){const a=t.stored[i];a!==e[i]&&(a===null?localStorage.removeItem(r):localStorage.setItem(r,a))}return t.container},Ec=({initialInjectionInput:e,hashError:t,autorouterFactory:o=Qi,children:r})=>{const[i]=p.useState(()=>{if(typeof window>"u")return!1;const w=localStorage.getItem(Wn),_=localStorage.getItem(Mn);return!!(w||_)}),[a]=p.useState(()=>{if(typeof window>"u")return 2;const w=localStorage.getItem(Jt);if(w)try{const _=JSON.parse(w);if(_&&typeof _.version=="number")return _.version}catch(_){console.warn("Failed to parse loaded version:",_)}return 1}),[c]=p.useState(()=>Sc()),[d,f]=p.useState(()=>c.configs),[l,m]=p.useState(()=>c.activeConfigId),[g,b]=p.useState(!1),[v,y]=p.useState(null),[u,P]=p.useState(()=>{if(c.activeConfigId){const w=c.configs.find(_=>_.id===c.activeConfigId);return w?w.config:""}return""}),j=p.useRef(d),C=p.useRef(l),I=p.useRef(g),R=p.useRef(v),N=p.useRef(u);p.useEffect(()=>{j.current=d},[d]),p.useEffect(()=>{C.current=l,I.current=g},[l,g]),p.useEffect(()=>{R.current=v},[v]),p.useEffect(()=>{N.current=u},[u]);const E=p.useRef(u);p.useEffect(()=>{E.current=u},[u]);const L=p.useCallback(w=>{E.current=w},[]),O=p.useCallback(()=>E.current,[]),F=p.useRef(void 0),D=p.useRef(null),k=p.useRef(null),x=p.useCallback(()=>{k.current&&(clearTimeout(k.current.timeoutId),k.current=null)},[]),A=p.useCallback(()=>{const w=k.current;w&&(x(),G(w.name,w.payload))},[x]),B=p.useCallback(()=>{if(A(),D.current){const{timeoutId:w,payload:_,configId:$}=D.current;clearTimeout(w),G("keyboard_generated",_),F.current=$,D.current=null}},[A]),z=p.useCallback(()=>{F.current=void 0,A(),D.current&&(clearTimeout(D.current.timeoutId),D.current=null)},[A]),[M,K]=fr("ergogen:injection",e),[X,W]=p.useState(null),[V,U]=p.useState(null),[J,te]=p.useState(null),[q,re]=p.useState(null),[S,Y]=p.useState(null),ne=p.useRef(S);ne.current=S;const[ie,oe]=p.useState(0),de=p.useRef(qa()),[ve,ze]=p.useState({}),we=p.useRef(ve),[Ne,It]=p.useState({}),xe=p.useRef(Ne),[rn,sn]=p.useState({}),Lt=p.useRef(null),ct=p.useRef([]),Ye=p.useRef(new Map),At=p.useRef(!1),Be=p.useRef(0),lt=p.useRef(null),Xe=p.useCallback(()=>{Be.current+=1,lt.current=null,ct.current=[],At.current=!1;for(const w of Ye.current.values())w.abort();Ye.current.clear(),we.current={},ze({}),xe.current={},It({}),sn({})},[]),$e=p.useCallback(()=>{vr(de.current),Y(null),fe(!1),_e(!1),Xe()},[Xe]),[se,io]=fr("ergogen:settings",kn()),Oe=(se==null?void 0:se.debug)??!1,Ee=(se==null?void 0:se.autoGen)??!0,Pe=(se==null?void 0:se.autoGen3D)??!0,dt=(se==null?void 0:se.kicanvasPreview)??!0,Te=(se==null?void 0:se.stlPreview)??!0,so=p.useRef(Te);so.current=Te;const[Me,Is]=p.useState(Qt),We=p.useRef(se);We.current=se;const ao=p.useRef(Ee);ao.current=Ee;const an=p.useRef(Me);an.current=Me;const ue=p.useCallback(w=>{const _=We.current||kn(),$=w(_);We.current=$,io($)},[io]),co=p.useCallback(w=>{ue(_=>{const $=typeof w=="function"?w(_.debug):w;return{..._,debug:$}})},[ue]),lo=p.useCallback(w=>{ue(_=>{const $=typeof w=="function"?w(_.autoGen):w;return{..._,autoGen:$}})},[ue]),uo=p.useCallback(w=>{ue(_=>{const $=typeof w=="function"?w(_.autoGen3D):w;return{..._,autoGen3D:$}})},[ue]),po=p.useCallback(w=>{ue(_=>{const $=typeof w=="function"?w(_.kicanvasPreview):w;return{..._,kicanvasPreview:$}})},[ue]),fo=p.useCallback(w=>{ue(_=>{const $=typeof w=="function"?w(_.stlPreview):w;return{..._,stlPreview:$}})},[ue]),Ge=(se==null?void 0:se.autorouting)??!1,ho=se==null?void 0:se.autoroutingSettings,go=p.useMemo(()=>Bt(ho),[ho]),mo=Be.current;p.useEffect(()=>{if(!Ge||g||!l)return;const w=we.current;if(Object.keys(w).length)return;const _=gc(l).then($=>{mo!==Be.current||l!==C.current||w!==we.current||!Object.keys($).length||(we.current=$,ze($))});return lt.current=_,()=>{lt.current=null}},[l,Ge,g,mo]);const Dt=p.useCallback(w=>{we.current=w,ze(w);const _=C.current;!_||I.current||(Object.keys(w).length?Er(_,w):Pr(_))},[]),bo=p.useCallback(w=>{const _=We.current||kn(),$=typeof w=="function"?w(_.autorouting??!1):w;ue(T=>({...T,autorouting:$})),$||Xe()},[ue,Xe]),wo=p.useCallback(w=>{ue(_=>({..._,autoroutingSettings:Bt(w)}))},[ue]),xo=p.useCallback(()=>{ue(w=>({...w,autoroutingSettings:{...De}}))},[ue]),Re=p.useCallback((w,_)=>{sn($=>{if(_!==null)return{...$,[w]:_};if(!Object.hasOwn($,w))return $;const{[w]:T,...Q}=$;return Q})},[]),cn=p.useCallback((w,_)=>{const $=xe.current[w];$&&(xe.current={...xe.current,[w]:{...$,..._}},It(xe.current))},[]),ut=p.useCallback(w=>{if(!Object.hasOwn(xe.current,w))return;const{[w]:_,...$}=xe.current;xe.current=$,It($)},[]),yo=p.useCallback(async(w,_)=>{const{sourceName:$,routedName:T}=w,Q=new AbortController;Ye.current.set(T,Q),cn(T,{state:"routing"});const Z=()=>_===Be.current&&!Q.signal.aborted;try{Lt.current??(Lt.current=o());const H=await Lt.current.routePcb(w.sourcePcb,{settings:w.settings,signal:Q.signal,onProgress:({phase:me,pass:ee,conflicts:ce,netsRouted:Ie,netsTotal:Ve})=>{const Ue={phase:me,pass:ee,conflicts:ce,netsRouted:Ie,netsTotal:Ve},Le=xe.current[T],pe=Object.keys(Ue).some(je=>(Le==null?void 0:Le[je])!==Ue[je]);Z()&&pe&&cn(T,Ue)}});if(lt.current&&await lt.current,!Z())return;if(ut(T),H.pcb===w.sourcePcb){Re($,$r($));return}const ae={sourceName:$,routedName:T,pcb:H.pcb,dsn:H.dsn,ses:H.ses,sourcePcb:w.sourcePcb,settingsKey:w.settingsKey,status:H.status,unrouted:H.unrouted,stoppedBy:H.stoppedBy,durationMs:H.durationMs};Dt({...we.current,[T]:ae}),G("autorouting_completed",{duration_ms:Math.round(H.durationMs),status:H.status,nets_total:H.netsTotal,unrouted:H.unrouted,stopped_by:H.stoppedBy}),Re($,H.status==="partial"?lc(ae,w.settings.timeLimitSeconds):null)}catch(H){if(!Z())return;ut(T);const ae=H instanceof Ce?H.reason:"unknown";if(G("autorouting_failed",{reason:ae}),ae==="no_nets"){Re($,$r($));return}const me=H instanceof Error?H.message:String(H),ce=typeof navigator<"u"&&navigator.onLine===!1?"offline":"reload";Re($,uc($,me,ae==="worker_crash"?ce:void 0))}finally{Ye.current.get(T)===Q&&Ye.current.delete(T)}},[o,cn,ut,Re,Dt]),ko=p.useCallback(async()=>{if(At.current)return;At.current=!0;const w=Be.current;for(;w===Be.current;){const _=ct.current.shift();if(_===void 0)break;const $=xe.current[_];$&&await yo($,w)}w===Be.current&&(At.current=!1)},[yo]),vo=p.useCallback(w=>{var H,ae,me;if(!(((H=We.current)==null?void 0:H.autorouting)??!1))return;const _=(ae=ne.current)==null?void 0:ae.pcbs,$=_==null?void 0:_[w];if(typeof $!="string"||!ns(w,we.current,$))return;const T=xe.current;if(Object.values(T).some(ee=>ee.sourceName===w))return;const Q=Bt((me=We.current)==null?void 0:me.autoroutingSettings),Z=rs(w,Object.keys(_??{}),we.current,T);Re(w,null),xe.current={...T,[Z]:{sourceName:w,routedName:Z,sourcePcb:$,settings:Q,settingsKey:to(Q),state:"queued"}},It(xe.current),ct.current.push(Z),ko()},[ko,Re]),_o=p.useCallback(w=>{var _,$;(((_=We.current)==null?void 0:_.autorouting)??!1)&&(ct.current=ct.current.filter(T=>T!==w),($=Ye.current.get(w))==null||$.abort(),ut(w))},[ut]),jo=p.useCallback(w=>{var T;if(!(((T=We.current)==null?void 0:T.autorouting)??!1)||!Object.hasOwn(we.current,w))return;const{[w]:_,...$}=we.current;Dt($),Re(_.sourceName,null)},[Dt,Re]),$o=p.useCallback(()=>sn({}),[]),{results:Co,routedExposedNames:So}=p.useMemo(()=>is(S,ve),[S,ve]),Eo=Object.keys(Ne).length>0,Po=Object.values(rn).join(`
`)||null,pt=p.useCallback((w,_,$)=>{if(x(),$||!ao.current){G(w,_);return}const T=setTimeout(()=>{k.current=null,G(w,_)},Rr);k.current={name:w,payload:_,timeoutId:T}},[x]),Ro=p.useCallback(w=>{const _=typeof w=="function"?w(an.current):w;an.current=_,la(_),Is(_),ue($=>({...$,sendUsageMetrics:_}))},[ue]);p.useEffect(()=>{Ui()},[Me]);const[Fe,Io]=p.useState(!1),[Lo,Ls]=p.useState(!1),[Ao,Do]=p.useState(!1),[zo,No]=p.useState(!0),[Oo,Mo]=p.useState(!0),[Wo,fe]=p.useState(!1),[Fo,ft]=p.useState(!1),ye=p.useRef(null),Ke=p.useRef(null),[Uo,_e]=p.useState(!1),Bo=p.useRef(!0),ln=p.useRef(null);p.useEffect(()=>{Ar()},[]),p.useEffect(()=>{t&&W(t)},[t]);const dn=p.useRef(null),As=p.useCallback(w=>{dn.current=w,W(w)},[]),To=p.useCallback(()=>{dn.current=null,W(null)},[]),Go=p.useCallback(()=>U(null),[]),Ko=p.useCallback(()=>te(null),[]),Ho=p.useCallback(()=>re(null),[]),Vo=p.useCallback(w=>{var T,Q,Z,H,ae,me;const _=w.data,$=ec(de.current,_);if($.kind==="background-preview"){const ee=$.configId;if(_.type==="success"&&_.results){const ce=_.results,Ie=((Q=(T=ce.outlines)==null?void 0:T.preview)==null?void 0:Q.svg)||((Z=ce.demo)==null?void 0:Z.svg),Ve=Dr(Ie);Ve&&f(Ue=>{const Le=Ue.map(pe=>pe.id===ee?{...pe,previewSvg:Ve}:pe);return ke(Le,C.current,2),Le})}else _.type==="error"&&console.warn(`Background generation failed for config ${ee}:`,_.error);return}if($.kind!=="stale"){if($.kind==="active-error"){const ee=_.type==="error"&&_.error||"Unknown worker error",ce=_.type==="error"?_.code:"UNCLASSIFIED";console.error("--- Ergogen worker error:",ee),W(ee),fe(!1),_e(!1),pt("generation_failed",{error_code:ce,error_kind:Ct[ce].kind,stored_configs_count:j.current.length,trigger:$.isManual?"manual":"auto"},$.isManual);return}if($.kind==="active-success")if(_.type==="success"&&_.warnings&&_.warnings.length>0&&U(ee=>(ee?ee+`
`:"")+_.warnings.join(`
`)),_.type==="success"&&_.results){const ee=_.results,ce=ln.current?performance.now()-ln.current:0;pt("generation_completed",{duration_ms:Math.round(ce),points_count:ee.points?Object.keys(ee.points).length:0,pcbs_count:ee.pcbs?Object.keys(ee.pcbs).length:0,cases_count:ee.cases?Object.keys(ee.cases).length:0,has_outlines:!!ee.outlines,stored_configs_count:j.current.length,trigger:$.isManual?"manual":"auto"},$.isManual);try{const pe=be.dump(ee.canonical||{}),je=be.dump(ee.points||{}),Ae=xa(pe,je,Math.round(ce),F.current);if(Ae.config_id!==F.current){D.current&&clearTimeout(D.current.timeoutId);const Os=setTimeout(()=>{G("keyboard_generated",Ae),F.current=Ae.config_id,D.current=null},Rr);D.current={timeoutId:Os,payload:Ae,configId:Ae.config_id}}}catch(pe){console.error("Failed to generate keyboard configuration analytics:",pe)}const Ie=((ae=(H=ee.outlines)==null?void 0:H.preview)==null?void 0:ae.svg)||((me=ee.demo)==null?void 0:me.svg),Ve=Dr(Ie),Ue=$.targetConfigId;Ve&&Ue&&f(pe=>{const je=pe.map(Ae=>Ae.id===Ue?{...Ae,previewSvg:Ve}:Ae);return ke(je,C.current,2),je});let Le=!1;if(so.current&&ee.cases&&Object.keys(ee.cases).length>0){for(const pe of Object.keys(ee.cases)){const je=ee.cases[pe];je!=null&&je.jscad&&(ee.cases[pe].stl=void 0)}if(Ke.current){Le=!0,_e(!0);const pe={type:"batch_jscad_to_stl",results:ee,configVersion:$.version};Ke.current.postMessage(pe)}}Y(ee),oe(pe=>pe+1),Le||fe(!1)}else fe(!1);else fe(!1),_e(!1)}},[pt]),Jo=p.useRef(Vo);Jo.current=Vo;const qo=p.useCallback(w=>{const _=w.data;tc(de.current,_.configVersion)&&(_.type==="error"?(console.error("--- JSCAD worker error:",_.error),_e(!1),fe(!1)):_.type==="success"&&_.results&&(Y(_.results),oe($=>$+1),_e(!1),fe(!1)))},[]),Yo=p.useRef(qo);Yo.current=qo;const Ze=p.useCallback(()=>{ye.current&&(ye.current.terminate(),ye.current=null,ft(!1));const w=Xn();return w?(w.onmessage=_=>Jo.current(_),w.onerror=_=>{w.terminate(),ye.current===w&&(ye.current=null,ft(!1));const $=_.message||"Ergogen worker error";mn(de.current),W($),fe(!1),_e(!1),Ht(_.message||"Worker crash",!1,"ergogen_worker","GENERATION_WORKER_FAILED")},ye.current=w,ft(!0)):(ft(!1),console.warn("Failed to initialize Ergogen worker.")),w},[]);p.useEffect(()=>{if(ye.current||Ze(),!Ke.current){const w=zi();w?(w.onmessage=_=>Yo.current(_),w.onerror=_=>{_e(!1),fe(!1),Ht(_.message||"Worker crash",!1,"jscad_worker","STL_WORKER_FAILED")},Ke.current=w):console.warn("Failed to initialize JSCAD worker.")}return()=>{ye.current&&(ye.current.terminate(),ye.current=null,ft(!1)),Ke.current&&(Ke.current.terminate(),Ke.current=null),Xe()}},[Ze,Xe]),p.useEffect(()=>{const w=()=>{document.visibilityState==="hidden"&&B()};return window.addEventListener("visibilitychange",w),window.addEventListener("pagehide",B),()=>{window.removeEventListener("visibilitychange",w),window.removeEventListener("pagehide",B),B()}},[B]);const un=p.useRef({debug:Oe,autoGen:Ee,autoGen3D:Pe,kicanvasPreview:dt,stlPreview:Te,autorouting:Ge,sendUsageMetrics:Me});p.useEffect(()=>{const w={debug:Oe,autoGen:Ee,autoGen3D:Pe,kicanvasPreview:dt,stlPreview:Te,autorouting:Ge,sendUsageMetrics:Me},{sendUsageMetrics:_,...$}=w;if(Bo.current)Bo.current=!1,un.current=w,G("settings_loaded",{...$});else{const T=un.current,Q=Object.keys(w).find(Z=>w[Z]!==T[Z]);un.current=w,G("setting_changed",{...Q?{setting_name:Q,setting_value:w[Q]}:{},...$})}},[Oe,Ee,Pe,dt,Te,Ge,Me]);const Xo=p.useCallback(w=>{let _="UNKNOWN",$=null;try{$=JSON.parse(w),_="json"}catch{}try{$=be.load(w),_="yaml"}catch{}return[_,$]},[]),zt=p.useCallback(async(w,_,$={pointsonly:!0})=>{const T=w===void 0||w===N.current?E.current??N.current:w;if(!T)return;const Q=ds(_),Z=Xa(T,Q,!!$.pointsonly,Oe);if(Za(de.current,Z,$.skipIfCurrent))return;const[,H]=Xo(T);W(ce=>ce===dn.current?ce:null),U(null),te(null),fe(!0),ln.current=performance.now();const ae=kc(H);ae&&U(ae);const me=yc(_);me&&te(me);const ee=vc(H,$.pointsonly)||T;try{const ce=ye.current??Ze();if(!ce){console.error("Worker not available for processing request."),mn(de.current),fe(!1),_e(!1),W("Worker not available for processing request.");return}const Ie=Qa(de.current,{requestKey:Z,targetConfigId:C.current,isManual:!!$.isManual});ce.postMessage({type:"generate",inputConfig:ee,injectionInput:Q,requestId:Ie.requestId,options:{debug:Oe,svg:!0}})}catch(ce){mn(de.current),fe(!1),_e(!1);const Ie=typeof ce=="string"?ce:String(ce);W(Ie),pt("generation_failed",{error_code:"UNCLASSIFIED",error_kind:Ct.UNCLASSIFIED.kind,stored_configs_count:j.current.length,trigger:$.isManual?"manual":"auto"},!!$.isManual);return}},[Xo,W,U,te,fe,Oe,pt,Ze]),Qe=p.useMemo(()=>Ci((w,_,$={pointsonly:!0})=>{if(ye.current)return zt(w,_,{...$,skipIfCurrent:!0})},300),[zt]),He=p.useCallback(async(w,_,$={pointsonly:!0})=>{Qe.cancel(),await zt(w,_,$)},[Qe,zt]),Nt=p.useCallback(w=>{const $=`Shared Config ${vn(j.current,/^Shared\s+Config\s+(\d+)$/)}`,T=kt(),Q=new Date().toISOString(),Z={id:T,name:$,config:w,createdAt:Q,updatedAt:Q},H=[...j.current,Z];f(H),j.current=H,m(T),C.current=T,I.current=!1,b(!1),y(null),ke(H,T),Object.keys(we.current).length&&Er(T,we.current)},[]),Ot=p.useCallback(w=>{const _=N.current,$=typeof w=="function"?w(_):w;if($!==_)if(P($),I.current)$!==R.current&&Nt($||"");else{const T=C.current;if(T){const Q=j.current.map(Z=>Z.id===T?{...Z,config:$||"",updatedAt:new Date().toISOString()}:Z);f(Q),ke(Q,T)}else{const Z=`Untitled ${vn(j.current,/^Untitled\s+(\d+)$/)}`,H=kt(),ae=new Date().toISOString(),me={id:H,name:Z,config:$||"",createdAt:ae,updatedAt:ae},ee=[...j.current,me];f(ee),m(H),ke(ee,H)}}},[Nt]),Zo=p.useCallback(w=>{if(z(),$e(),w===null)m(null),C.current=null,b(!1),y(null),P(""),N.current="",ke(j.current,null);else{const _=j.current.find($=>$.id===w);_&&(m(w),C.current=w,b(!1),y(null),P(_.config),N.current=_.config,ke(j.current,w),G("config_selected",{stored_configs_count:j.current.length}))}},[z,$e]),Qo=p.useCallback((w,_)=>{z(),$e();const $=vn(j.current,/^Untitled\s+(\d+)$/),T=_||`Untitled ${$}`,Q=kt(),Z=new Date().toISOString(),H={id:Q,name:T,config:w,createdAt:Z,updatedAt:Z},ae=[...j.current,H];return f(ae),m(Q),b(!1),y(null),P(w),G("config_created",{stored_configs_count:ae.length}),j.current=ae,C.current=Q,N.current=w,ke(ae,Q),Q},[z,$e]),er=p.useCallback((w,_)=>{const $=_.trim();if(!$)return W("Configuration name cannot be empty"),!1;const T=j.current.find(H=>H.id===w);if(!T)return!1;if(T.name===$)return!0;if(j.current.some(H=>H.id!==w&&H.name.trim().toLowerCase()===$.toLowerCase()))return W(`A configuration named "${$}" already exists.`),!1;const Z=j.current.map(H=>H.id===w?{...H,name:$,updatedAt:new Date().toISOString()}:H);return f(Z),j.current=Z,ke(Z,C.current),G("config_renamed",{stored_configs_count:Z.length}),!0},[W]),tr=p.useCallback(w=>{z(),$e();const _=j.current.find($=>$.id===w);if(_){const $=kt(),T=new Date().toISOString(),Q={id:$,name:`${_.name} (Copy)`,config:_.config,createdAt:T,updatedAt:T},Z=[...j.current,Q];f(Z),m($),b(!1),y(null),P(_.config),j.current=Z,C.current=$,N.current=_.config,ke(Z,$),G("config_duplicated",{stored_configs_count:Z.length})}},[z,$e]),nr=p.useCallback(w=>{z();const _=C.current,$=j.current.find(H=>H.id===w),T=j.current.filter(H=>H.id!==w);f(T),j.current=T;const Q=_===w;T.length===0||Q?($e(),m(null),C.current=null,P(""),N.current="",ke(T,null)):ke(T,_),$&&(Cc($),Pr(w)),G("config_deleted",{stored_configs_count:T.length})},[z,$e]),or=p.useCallback(w=>{z(),$e(),b(!0),y(w),P(w)},[z,$e]),rr=p.useCallback(()=>{I.current&&Nt(N.current||"")},[Nt]),ir=p.useCallback(()=>{Ar()},[]),sr=p.useMemo(()=>{if(g)return"Shared Config";if(l){const w=d.find(_=>_.id===l);return w?w.name:""}return""},[g,l,d]),Ds=p.useMemo(()=>({setInjectionInput:K,setConfigInput:Ot,generateNow:He,getCurrentInjections:()=>M||[],setError:W}),[M,He,K,Ot,W]),{currentConflict:ar,processInjectionsWithConflictResolution:zs,handleConflictResolution:cr,handleConflictCancel:lr}=en(Ds),{isLoading:dr}=Ja({processInjectionsWithConflictResolution:zs,setError:W,showAddressError:As}),ur=p.useRef(null);p.useEffect(()=>{if(t||dr)return;const w=new URLSearchParams(window.location.search);!Xi(w)&&u&&(ur.current=C.current,He(u,M,{pointsonly:!1}))},[dr]);const pr=p.useRef(Fe);p.useEffect(()=>{pr.current&&!Fe&&(vr(de.current),fe(!1),_e(!1),Ze(),u&&He(u,M,{pointsonly:!Pe})),pr.current=Fe},[Fe,u,M,Pe,He,Ze]),p.useEffect(()=>{localStorage.setItem("ergogen:injection",JSON.stringify(M)),Ee&&!Fe&&Qe(u,M,{pointsonly:!Pe})},[u,M,Ee,Pe,Fe,Qe]),p.useEffect(()=>{Fo&&(a===1||i)&&(console.log("Version 1 or legacy configuration detected on load. Triggering background preview generation for all configs missing a preview SVG..."),ke(j.current,C.current,2),j.current.forEach(w=>{var _;!w.previewSvg&&w.id!==ur.current&&(console.log(`Triggering background preview generation for: ${w.name}`),(_=ye.current)==null||_.postMessage({type:"generate",inputConfig:w.config,requestId:`background-preview-${w.id}`,options:{debug:!0,svg:!0}}))}))},[Fo,a,i]);const Ns=p.useMemo(()=>({configInput:u,getRealtimeConfigInput:O,updateRealtimeConfigInput:L,setConfigInput:Ot,configs:d,activeConfigId:l,activeConfigName:sr,isPreview:g,selectConfig:Zo,createNewConfig:Qo,renameConfig:er,duplicateConfig:tr,deleteConfig:nr,loadPreview:or,savePreviewConfig:rr,pruneDeletedConfigs:ir,injectionInput:M,setInjectionInput:K,processInput:Qe,generateNow:He,error:X,setError:W,clearError:To,deprecationWarning:V,clearWarning:Go,skippedWarning:J,clearSkippedWarning:Ko,info:q,setInfo:re,clearInfo:Ho,results:Co,hasRawResults:S!==null,resultsVersion:ie,setResultsVersion:oe,showSettings:Fe,setShowSettings:Io,isBulkDownloadOpen:Lo,setIsBulkDownloadOpen:Ls,showSideNav:Ao,setShowSideNav:Do,showConfig:zo,setShowConfig:No,showDownloads:Oo,setShowDownloads:Mo,debug:Oe,setDebug:co,autoGen:Ee,setAutoGen:lo,autoGen3D:Pe,setAutoGen3D:uo,kicanvasPreview:dt,setKicanvasPreview:po,stlPreview:Te,setStlPreview:fo,autorouting:Ge,setAutorouting:bo,autoroutingSettings:go,setAutoroutingSettings:wo,resetAutoroutingSettings:xo,routedPcbs:ve,routedExposedNames:So,routingJobs:Ne,routingNotices:rn,routingWarning:Po,clearRoutingWarning:$o,isRouting:Eo,startAutoroute:vo,cancelAutoroute:_o,deleteRoutedPcb:jo,sendUsageMetrics:Me,setSendUsageMetrics:Ro,isGenerating:Wo,setIsGenerating:fe,isJscadConverting:Uo,currentConflict:ar,handleConflictResolution:cr,handleConflictCancel:lr}),[u,O,L,Ot,d,l,sr,g,Zo,Qo,er,tr,nr,Lo,or,rr,ir,M,K,Qe,He,X,W,To,V,Go,J,Ko,q,re,Ho,Co,S,ie,oe,Fe,Io,Ao,Do,zo,No,Oo,Mo,Oe,co,Ee,lo,Pe,uo,dt,po,Te,fo,Ge,bo,go,wo,xo,ve,So,Ne,rn,Po,$o,Eo,vo,_o,jo,Me,Ro,Wo,fe,Uo,ar,cr,lr]);return n.jsx(us.Provider,{value:Ns,children:r})},Se=()=>p.useContext(us),Pc=({className:e,options:t,"data-testid":o,"aria-label":r})=>{const i=Se(),a=p.useRef(null),c={configInput:void 0,setConfigInput:j=>{},updateRealtimeConfigInput:j=>{},injectionInput:void 0,generateNow:async()=>{},activeConfigId:null},{configInput:d,updateRealtimeConfigInput:f,setConfigInput:l,injectionInput:m,generateNow:g,activeConfigId:b}=i??c,v=p.useRef({updateRealtimeConfigInput:f,setConfigInput:l,injectionInput:m,generateNow:g});v.current={updateRealtimeConfigInput:f,setConfigInput:l,injectionInput:m,generateNow:g};const y=p.useRef(Ci(j=>{l(j)},500)).current;p.useEffect(()=>()=>{y.cancel()},[y]),p.useEffect(()=>{if(a.current){if(a.current.hasTextFocus())return;const j=a.current.getValue();d!==void 0&&d!==j&&a.current.setValue(d)}},[d]);const u=p.useCallback(j=>{j!==void 0&&(f(j),y(j))},[y,f]),P=(j,C)=>{a.current=j,j.onDidBlurEditorText(()=>{y.flush()}),j.addAction({id:"generate-config",label:"Generate",keybindings:[C.KeyMod.CtrlCmd|C.KeyCode.Enter],run:()=>{const{updateRealtimeConfigInput:I,setConfigInput:R,injectionInput:N,generateNow:E}=v.current,L=j.getValue();y.cancel(),I(L),R(L),G("shortcut_used",{action:"generate"}),E(L,N,{pointsonly:!1,isManual:!0})}})};return i?n.jsx("div",{className:e,"data-testid":o,"aria-label":r,children:n.jsx(Si,{height:"100%",defaultLanguage:"yaml",language:"yaml",onChange:u,onMount:P,defaultValue:d,theme:"ergogen-theme",options:t||void 0},b||"preview")}):null},Rc=e=>/^\s*</.test(e),Ic=`const svg = require('../svg');

module.exports = svg.outline([
    ""  // Add your SVG path(s) here
]);`,no=(e,t)=>e==="outline"&&Rc(t)?".svg":".js",Lc=({className:e,options:t,injection:o,setInjection:r,"data-testid":i,"aria-label":a})=>{const c=Se(),d=async l=>{if(!l)return null;const m={...o,content:l};r(m)};if(!c)return null;const f=no(o.type,o.content)===".svg"?"xml":"javascript";return n.jsx(Ac,{className:e,"data-testid":i,"aria-label":a,children:n.jsx(Si,{height:"100%",language:f,onChange:d,value:o.content,theme:"ergogen-theme",options:t||void 0})})},Ac=h.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  margin-left: 0.5rem;
`,s={colors:{accent:"#28a745",accentDark:"#1e8e1e",accentDarker:"#1e7e34",accentSecondary:"#239923",background:"#222222",backgroundLight:"#2a2a2a",backgroundLighter:"#333333",border:"#3f3f3f",text:"#ffffff",textDark:"#ccc",textDarker:"#aaa",textDarkest:"#666",error:"#ff6d6d",errorDark:"#a31111",warning:"hsl(45, 100%, 90%)",warningDark:"hsl(32, 79%, 40%)",warningIcon:"hsl(45, 100%, 55%)",info:"hsl(206, 94%, 92%)",infoDark:"hsl(206, 100%, 30%)",success:"hsl(120, 73%, 92%)",successDark:"hsl(120, 50%, 35%)",white:"#fff",buttonHover:"#3f3f3f",badgeFootprint:"#007bff",badgeOutline:"#e83e8c",badgeTemplate:"#fd7e14",resizeHandleTint:"#e6e1ff"},fonts:{body:"'Roboto', sans-serif",code:"source-code-pro, Menlo, Monaco, Consolas, 'Courier New', monospace"},fontSizes:{xs:"0.4rem",sm:"0.8rem",base:"1rem",lg:"1.2rem",iconMedium:"16px",iconLarge:"24px",bodySmall:"13px",h1:"2.5rem",h2:"2rem",h3:"1.5rem"},fontWeights:{regular:400,semiBold:600,bold:700},spacing:{buttonGap:"10px"},buttonSizes:{large:{padding:"1rem 2rem",fontSize:"1rem"},medium:{padding:"0.7rem 1.4rem",fontSize:"1rem"},small:{padding:"8px 12px",fontSize:"0.8rem"},icon:{padding:"8px 12px",fontSize:"0.4rem"}}},ps=260,Tt=8,zr=6,Dc=h.button`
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
    font-size: ${s.fontSizes.iconMedium};
  }
`,zc=h.div`
  position: fixed;
  z-index: 1100;
  width: min(${ps}px, 100vw - ${2*Tt}px);
  box-sizing: border-box;
  padding: 0.5rem 0.75rem;
  border-radius: 6px;
  border: 1px solid ${s.colors.border};
  background-color: ${s.colors.backgroundLighter};
  color: ${s.colors.text};
  font-family: ${s.fonts.body};
  font-size: ${s.fontSizes.bodySmall};
  line-height: 1.4;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
`,Nc=e=>{const t=Math.min(ps,window.innerWidth-2*Tt),o=e.left+e.width/2-t/2,r=Math.max(Tt,Math.min(o,window.innerWidth-t-Tt));return e.top>window.innerHeight/2?{left:r,bottom:window.innerHeight-e.top+zr}:{left:r,top:e.bottom+zr}},Oc=({label:e,icon:t,color:o,children:r})=>{const[i,a]=p.useState(null),c=p.useRef(null),d=p.useRef(null),f=p.useRef(null),l=p.useId(),m=i!==null,g=()=>{c.current&&a(Nc(c.current.getBoundingClientRect()))},b=()=>a(null);Fs(c,y=>{var u;(u=d.current)!=null&&u.contains(y.target)||b()}),Us("Escape",()=>a(null)),hr("scroll",m?b:null,window,{capture:!0}),hr("resize",m?b:null,window);const v=()=>{const y=f.current;if(f.current=null,(y==null?void 0:y.pointerType)==="mouse"){g();return}(y?y.wasOpen:m)?b():g()};return n.jsxs(n.Fragment,{children:[n.jsx(Dc,{ref:c,type:"button","aria-label":e,"aria-expanded":m,"aria-describedby":l,$color:o,onPointerEnter:y=>{y.pointerType==="mouse"&&g()},onPointerLeave:y=>{y.pointerType==="mouse"&&b()},onPointerDown:y=>{f.current={pointerType:y.pointerType,wasOpen:m}},onClick:v,onFocus:g,onBlur:b,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:t})}),Bs.createPortal(n.jsx(zc,{ref:d,id:l,role:"tooltip",hidden:!m,style:i??void 0,children:r}),document.body)]})},fs=Xt`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,Mc={stale:"This file was generated from a previous version of the output or autorouting settings. Refresh it to route the current board.",orphaned:"This file was generated from a previous version of the output, and its source board is no longer in the output (it was removed, or PCB generation is off). It can only be deleted."},Wc=h.div`
  display: flex;
  flex-wrap: ${e=>e.$wrap?"wrap":"nowrap"};
  justify-content: space-between;
  align-items: center;
  padding-bottom: 0.75rem;

  @media (max-width: 639px) {
    padding-bottom: 0.75rem;
  }
`,Fc=h.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${s.fontSizes.bodySmall};
  cursor: ${e=>e.$hasPreview?"pointer":"default"};
  border-bottom: ${e=>e.$active?`2px solid ${s.colors.accent}`:"2px solid transparent"};
  border-top: 2px solid transparent;
  opacity: ${e=>e.$disabled?.5:1};
  color: ${e=>e.$disabled||e.$stale?s.colors.textDarker:s.colors.white};
`,Uc=h.div`
  white-space: nowrap;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  margin-left: auto;
  gap: ${s.spacing.buttonGap};
  align-items: center;
`,Bc=h.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: ${s.spacing.buttonGap};
  align-items: center;
`,Tc=h.a`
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
`,Mt=h.button`
  background-color: ${s.colors.background};
  border: none;
  border-radius: 6px;
  color: ${s.colors.white};
  display: flex;
  align-items: center;
  padding: 4px 6px;
  cursor: pointer;
  font-size: ${s.fontSizes.bodySmall};
  line-height: 16px;
  height: 28px;

  .material-symbols-outlined {
    font-size: ${s.fontSizes.iconMedium} !important;
  }

  &:hover:not(:disabled) {
    background-color: ${s.colors.buttonHover};
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  &[aria-busy='true'] .material-symbols-outlined {
    animation: ${fs} 1s linear infinite;
  }
`,Gc=h.span`
  font-size: ${s.fontSizes.bodySmall};
  color: ${s.colors.textDarker};
  white-space: normal;
  text-align: right;
`,Kc=h.a`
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
    animation: ${fs} 1s linear infinite;
  }
`,Hc=({fileName:e,extension:t,content:o,preview:r,setPreview:i,previewKey:a,pending:c,freshness:d,onAutoroute:f,autorouteDisabled:l,onRefresh:m,onDelete:g,onCancel:b,progressLabel:v,"data-testid":y})=>{const u=`${e}.${t}`,P=c??(t==="stl"&&!o),j=P||t==="kicad_pcb"&&!r,C=()=>{if(P)return;G("download_button_clicked",{download_type:t,source:"downloads_panel"});const E=document.createElement("a"),L=new Blob([o],{type:"octet/stream"}),O=URL.createObjectURL(L);E.href=O,E.download=`${e}.${t}`,document.body.appendChild(E);try{E.click()}finally{document.body.removeChild(E),URL.revokeObjectURL(O)}},I=()=>{r&&!j&&i(r)},R=y?`${y}-${t}`:void 0,N=!!(d||v||f||m||g||b);return n.jsxs(Wc,{"data-testid":R,$wrap:N,children:[n.jsxs(Fc,{$active:a===(r==null?void 0:r.key),$hasPreview:!!r,$disabled:j,$stale:d!==void 0,onClick:I,"data-testid":R&&`${R}-preview`,children:[e,".",t]}),n.jsxs(Uc,{children:[v&&n.jsx(Gc,{children:v}),n.jsxs(Bc,{children:[d&&n.jsx(Oc,{label:`Why ${u} is out of date`,icon:"warning",color:s.colors.warningIcon,children:Mc[d]}),f&&n.jsx(Mt,{type:"button",onClick:f,disabled:l!==void 0,"aria-busy":l==="busy"||void 0,title:l==="unsupported"?"Requires the kicad8 template":void 0,"aria-label":`Autoroute ${u}`,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:l==="busy"?"progress_activity":"route"})}),m&&n.jsx(Mt,{type:"button",onClick:m,"aria-label":`Refresh ${u}`,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:"refresh"})}),g&&n.jsx(Mt,{type:"button",onClick:g,"aria-label":`Delete ${u}`,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:"delete"})}),b&&n.jsx(Mt,{type:"button",onClick:b,"aria-label":`Cancel autorouting ${u}`,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:"close"})}),P?n.jsx(Kc,{"aria-label":`${c?"Routing":"Generating"} ${u}`,"data-testid":R&&`${R}-loading`,children:n.jsx("span",{className:"material-symbols-outlined",children:"progress_activity"})}):n.jsx(Tc,{onClick:C,"aria-label":`Download ${e}.${t}`,"data-testid":R&&`${R}-download`,children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]})]})]})},Vc=h.h3`
  font-size: ${s.fontSizes.base};
  font-weight: ${s.fontWeights.semiBold};
  color: ${s.colors.white};
  margin: 0 0 1rem;

  @media (max-width: 639px) {
    display: none;
  }
`,Jc=h.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow-y: auto;
  padding: 1rem;

  @media (max-width: 639px) {
    padding: 0.5rem;
  }
`,qc=h.div`
  font-size: ${s.fontSizes.sm};
  color: ${s.colors.textDarkest};
  font-style: italic;
  padding: 0.5rem 0;
`,Yc=e=>e.replaceAll(" "," "),Xc=e=>e===0?"no conflicts":e===1?"1 conflict":`${e} conflicts`,Zc=e=>{if(e.state==="queued")return"Queued";const{phase:t,pass:o=0,conflicts:r=0,netsRouted:i=0,netsTotal:a}=e;if(t==="prepare")return"Preparing";if(t==="finalize")return"Finalizing";if(a===void 0)return"Routing";const c=`${i}/${a} nets`;if(o<=1)return c;const d=[`Pass ${o}`,Xc(r)];return i<a&&d.push(c),d.map(Yc).join(" · ")},Qc=({setPreview:e,previewKey:t,"data-testid":o})=>{var l,m;const r=[],i=Se();if(!i)return null;const{configInput:a,results:c}=i;if(c!=null&&c.demo&&r.push({rowKey:"meta:raw.txt",fileName:"raw",extension:"txt",content:a??"",previewKey:"raw",preview:{key:"raw",extension:"txt",content:a??""}},{rowKey:"meta:canonical.yaml",fileName:"canonical",extension:"yaml",content:be.dump(c.canonical),previewKey:"canonical",preview:{key:"canonical",extension:"yaml",content:be.dump(c.canonical)}},{rowKey:"demo:demo.dxf",fileName:"demo",extension:"dxf",content:((l=c.demo)==null?void 0:l.dxf)??"",previewKey:"demo.svg",preview:{key:"demo.svg",extension:"svg",content:((m=c.demo)==null?void 0:m.svg)??""}},{rowKey:"meta:points.yaml",fileName:"points",extension:"yaml",content:be.dump(c.points),previewKey:"points",preview:{key:"points",extension:"yaml",content:be.dump(c.points)}},{rowKey:"meta:units.yaml",fileName:"units",extension:"yaml",content:be.dump(c.units),previewKey:"units",preview:{key:"units",extension:"yaml",content:be.dump(c.units)}}),c!=null&&c.outlines)for(const[g,b]of Object.entries(c.outlines))r.push({rowKey:`outline:${g}.dxf`,fileName:g,extension:"dxf",content:b.dxf??"",previewKey:`outlines.${g}.svg`,preview:{key:`outlines.${g}.svg`,extension:"svg",content:b.svg??""}});if(c!=null&&c.cases){for(const[g,b]of Object.entries(c.cases))if(r.push({rowKey:`case:${g}.jscad`,fileName:g,extension:"jscad",content:b.jscad??"",previewKey:`cases.${g}`,preview:{key:`cases.${g}`,extension:"jscad",content:b.jscad??""}}),i.stlPreview&&b.jscad){const v=!!b.stl;r.push({rowKey:`case:${g}.stl`,fileName:g,extension:"stl",content:b.stl??"",previewKey:v?`cases.${g}.stl`:"",preview:v?{key:`cases.${g}.stl`,extension:"stl",content:b.stl??""}:void 0})}}const d=(g,b)=>{const y=String(b).match(/version "?([0-9]+)"?/),u=y&&y.length>1?Number(y[1]):-1;return{rowKey:`pcb:${g}.kicad_pcb`,fileName:g,extension:"kicad_pcb",content:b,previewKey:i.kicanvasPreview&&u>20240101?`pcbs.${g}`:"",preview:i.kicanvasPreview&&u>20240101?{key:`pcbs.${g}`,extension:"kicad_pcb",content:b}:void 0}};if(i.autorouting)r.push(...tl(i,d));else for(const[g,b]of Object.entries((c==null?void 0:c.pcbs)??{}))r.push(d(g,b));const f=r.filter(g=>!(!i.debug&&(g.fileName.startsWith("_")||{units:"yaml",points:"yaml",canonical:"yaml",raw:"txt"}[g.fileName]===g.extension||i.stlPreview&&g.extension==="jscad")));return n.jsxs(Jc,{"data-testid":o,children:[n.jsx(Vc,{children:"Outputs"}),f.length>0?el(f).map(({key:g,row:b})=>n.jsx(Hc,{...b,setPreview:e,previewKey:t,"data-testid":o&&`${o}-${b.fileName}`},g)):n.jsx(qc,{children:"No outputs"})]})},el=e=>{const t=new Map;return e.map(({rowKey:o,...r})=>{const i=(t.get(o)??0)+1;return t.set(o,i),{key:i===1?o:`${o}#${i}`,row:r}})},Nr=e=>`routed:${e}.kicad_pcb`,tl=(e,t)=>{const{results:o,debug:r,routedPcbs:i,routedExposedNames:a,routingJobs:c,autoroutingSettings:d,startAutoroute:f,cancelAutoroute:l,deleteRoutedPcb:m}=e,g=new Map(Object.entries(a).map(([R,N])=>[N,R])),b=Object.entries((o==null?void 0:o.pcbs)??{}),v=Object.fromEntries(b.filter(([R])=>!g.has(R))),y=to(d),u=Object.values(c),P=R=>({pending:!0,progressLabel:Zc(R),onCancel:()=>l(R.routedName)}),j=R=>({rowKey:Nr(R.routedName),fileName:R.routedName,extension:"kicad_pcb",content:"",...P(R)}),C=R=>!Object.hasOwn(i,R.routedName),I=[];for(const[R,N]of b){const E=g.get(R);if(E===void 0){const x=ts(R,i,N),A=u.some(B=>B.sourceName===R);I.push(x==="none"?t(R,N):{...t(R,N),onAutoroute:()=>f(R),autorouteDisabled:x==="unsupported"?"unsupported":A?"busy":void 0}),I.push(...u.filter(B=>B.sourceName===R&&C(B)).map(j));continue}const L=i[E],O=c[E],F={...t(R,N),rowKey:Nr(E)};if(O){I.push({...F,...P(O)});continue}const D=ss(L,e.hasRawResults?v:void 0,y),k=D==="fresh"?void 0:D;if(I.push({...F,freshness:k,onRefresh:D==="stale"&&v[L.sourceName]?()=>f(L.sourceName):void 0,onDelete:()=>m(E)}),r)for(const[x,A,B]of[["dsn",L.dsn,`pcbDsns.${L.sourceName}`],["ses",L.ses,`pcbSess.${L.sourceName}`]])I.push({rowKey:`companion:${L.sourceName}.${x}`,fileName:L.sourceName,extension:x,content:A,previewKey:B,preview:{key:B,extension:x,content:A},freshness:k})}return I.push(...u.filter(R=>!Object.hasOwn(v,R.sourceName)&&C(R)).map(j)),I},nl=h.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem;
`,ol=h.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${s.fontSizes.bodySmall};
  cursor: pointer;
  border-bottom: ${e=>e.$active?`2px solid ${s.colors.accent}`:"2px solid transparent"};
  border-top: 2px solid transparent;
`,rl=h.div`
  white-space: nowrap;
  display: flex;
  gap: 6px;
  align-items: center;
`,hs=Ei`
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
`,Or=h.a`
  ${hs}
`,il=h.a`
  ${hs}

  @media (min-width: 640px) {
    display: none;
  }
`,_n=({injection:e,setInjectionToEdit:t,deleteInjection:o,previewKey:r,"data-testid":i})=>{const[a,c]=p.useState("");p.useEffect(()=>{const f=window.URL.createObjectURL(new Blob([e.content],{type:"octet/stream"}));return c(f),()=>{window.URL.revokeObjectURL(f)}},[e.content]);const d=e.name.split("/").reverse()[0]+no(e.type,e.content);return n.jsxs(nl,{"data-testid":i,children:[n.jsx(ol,{"data-testid":i&&`${i}-name`,$active:r===e.name,onClick:()=>t(e),children:e.name}),n.jsxs(rl,{children:[n.jsx(il,{href:"#",onClick:f=>{f.preventDefault(),t(e)},"aria-label":`edit injection ${e.name}`,"data-testid":i&&`${i}-edit`,children:n.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),n.jsx(Or,{href:"#",onClick:f=>{f.preventDefault(),o(e)},"aria-label":`delete injection ${e.name}`,"data-testid":i&&`${i}-delete`,children:n.jsx("span",{className:"material-symbols-outlined",children:"delete"})}),n.jsx(Or,{target:"_blank",rel:"noopener noreferrer",download:d,href:a||void 0,"aria-label":`download injection ${e.name}`,"data-testid":i&&`${i}-download`,children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]})]})},$t=h.button`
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
`,nn=h.button`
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
`,sl=h(nn)`
  padding: ${s.buttonSizes.medium.padding};
  font-size: ${s.buttonSizes.medium.fontSize};
`,al=h(nn)`
  padding: ${s.buttonSizes.small.padding};
  font-size: ${s.buttonSizes.small.fontSize};
`,cl=h(nn)`
  padding: ${s.buttonSizes.icon.padding};
  font-size: ${s.buttonSizes.icon.fontSize};
`,ge=({size:e,...t})=>{switch(e){case"icon":return n.jsx(cl,{...t});case"sm":case"small":return n.jsx(al,{...t});case"md":case"medium":return n.jsx(sl,{...t});case"lg":case"large":default:return n.jsx(nn,{...t})}},ll=e=>e.charAt(0).toUpperCase()+e.slice(1),Yt=({injectionName:e,injectionType:t,onResolve:o,onCancel:r,"data-testid":i})=>{const[a,c]=p.useState(!1),d=ll(t);return n.jsx(dl,{"data-testid":i,children:n.jsxs(ul,{"data-testid":i&&`${i}-box`,children:[n.jsxs(pl,{children:[d," Conflict"]}),n.jsxs(fl,{children:["A ",t," with the name ",n.jsx("strong",{children:e})," ","already exists.",n.jsx("br",{}),"How would you like to resolve this conflict?"]}),n.jsxs(hl,{children:[n.jsx(gl,{type:"checkbox",id:"apply-to-all",checked:a,onChange:f=>c(f.target.checked),"data-testid":i&&`${i}-apply-to-all`,"aria-label":"Apply this choice to all conflicts"}),n.jsx(ml,{$checked:a,onClick:()=>c(!a),role:"checkbox","aria-checked":a}),n.jsx("label",{htmlFor:"apply-to-all",children:"Apply to all conflicts"})]}),n.jsxs(bl,{children:[n.jsx(ge,{onClick:()=>o("skip",a),size:"medium","data-testid":i&&`${i}-skip`,"aria-label":`Skip this ${t}`,children:"Skip"}),n.jsx(ge,{onClick:()=>o("overwrite",a),size:"medium","data-testid":i&&`${i}-overwrite`,"aria-label":`Overwrite existing ${t}`,children:"Overwrite"}),n.jsx(ge,{onClick:()=>o("keep-both",a),size:"medium","data-testid":i&&`${i}-keep-both`,"aria-label":`Keep both ${t}s`,children:"Keep Both"})]}),n.jsx(wl,{onClick:r,size:"small","data-testid":i&&`${i}-cancel`,"aria-label":"Cancel loading",children:"Cancel"})]})})},dl=h.div`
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
`,ul=h.div`
  background-color: ${s.colors.backgroundLight};
  border: 1px solid ${s.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
`,pl=h.h2`
  margin: 0 0 1rem 0;
  font-size: ${s.fontSizes.h3};
  color: ${s.colors.text};
`,fl=h.p`
  margin: 0 0 1.5rem 0;
  font-size: ${s.fontSizes.base};
  color: ${s.colors.textDark};
  line-height: 1.5;

  strong {
    color: ${s.colors.accent};
  }
`,hl=h.div`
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
`,gl=h.input`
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
`,ml=h.div`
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
`,bl=h.div`
  display: flex;
  gap: 0.75rem;
  justify-content: space-between;
  margin-bottom: 1rem;
`,wl=h(ge)`
  width: 100%;
  background-color: ${s.colors.backgroundLighter};
  color: ${s.colors.textDark};

  &:hover {
    background-color: ${s.colors.buttonHover};
  }
`,Gt=h.h3`
  font-size: ${s.fontSizes.base};
  font-weight: ${s.fontWeights.semiBold};
  color: ${s.colors.white};
  margin: 1.5rem 0.5rem 1rem 0.5rem;
`,jn=h.div`
  display: flex;
  margin-left: 0.5rem;
  margin-left: 0.5rem;
  gap: 8px;
  margin-top: 0.5rem;
`,tt=h($t)`
  flex-grow: 0;
  width: 34px;
  padding: 0;
`,xl=h.div`
  display: flex;
  margin-left: 0.5rem;
  flex-direction: column;
  flex-grow: 1;
  gap: 0.5rem;
`,yl=h.div`
  display: flex;
  margin-left: 0.5rem;
  border-bottom: 1px solid ${s.colors.border};
  margin-left: 0.5rem;
  gap: 16px;
`,$n=h.button`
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
`,kl=({setInjectionToEdit:e,deleteInjection:t,injectionToEdit:o,onInjectionSelect:r,"data-testid":i})=>{const a=[],c=[],d=[],f=p.useRef(null),l=p.useRef(null),m=p.useCallback(k=>{l.current=k,k&&(k.setAttribute("webkitdirectory",""),k.setAttribute("directory",""))},[]),g=Se(),[b,v]=p.useState("footprint"),[y,u]=p.useState("footprints"),{currentConflict:P,processInjectionsWithConflictResolution:j,handleConflictResolution:C,handleConflictCancel:I}=en({setInjectionInput:k=>g==null?void 0:g.setInjectionInput(k),setConfigInput:k=>g==null?void 0:g.setConfigInput(k),generateNow:async(k,x,A)=>{await(g==null?void 0:g.generateNow(k,x,A))},getCurrentInjections:()=>(g==null?void 0:g.injectionInput)||[],setError:k=>g==null?void 0:g.setError(k)});if(!g)return null;const{injectionInput:R}=g;if(R&&Array.isArray(R)&&R.length>0)for(let k=0;k<R.length;k++){const x=R[k];if(x.length===3){let A=d;x[0]==="footprint"?A=a:x[0]==="outline"?A=c:x[0]==="template"&&(A=d),A.push({key:k,type:x[0],name:x[1],content:x[2]})}}const N=()=>{var A;const k=((A=g==null?void 0:g.injectionInput)==null?void 0:A.length)||0,x={key:k,type:"footprint",name:`custom_footprint_${k+1}`,content:`module.exports = {
  params: {
    designator: '',
  },
  body: p => \`\`
}`};G("injection_created",{injection_type:"footprint"}),e(x),r&&r()},E=()=>{var A;const k=((A=g==null?void 0:g.injectionInput)==null?void 0:A.length)||0,x={key:k,type:"outline",name:`custom_outline_${k+1}`,content:Ic};G("injection_created",{injection_type:"outline"}),e(x),r&&r()},L=()=>{var A;const k=((A=g==null?void 0:g.injectionInput)==null?void 0:A.length)||0,x={key:k,type:"template",name:`custom_template_${k+1}`,content:`const m = require('makerjs')
const version = require('../../package.json').version

module.exports = {
    convert_outline: (model, layer) => {
        return \`\`;  // Return your converted outlines
    },
    body: params => {
        return \`\`;  // Add your template text here
    }
}`};G("injection_created",{injection_type:"template"}),e(x),r&&r()},O=k=>k.name.endsWith(".js")||b==="outline"&&k.name.endsWith(".svg"),F=async k=>{const x=k.target.files;if(!x||x.length===0)return;const A=[];for(let B=0;B<x.length;B++){const z=x[B];if(O(z)){const M=await z.text(),K=z.name.replace(/\.(js|svg)$/,"");A.push([b,K,M])}}A.length>0&&(G("injection_uploaded",{injection_type:b,source:"file",file_count:A.length}),await j(A,g.configInput||"")),k.target.value=""},D=async k=>{const x=k.target.files;if(!x||x.length===0)return;const A=[];for(let B=0;B<x.length;B++){const z=x[B];if(O(z)){const M=await z.text(),K=z.webkitRelativePath.split("/");K.shift();const X=K.join("/").replace(/\.(js|svg)$/,"");A.push([b,X,M])}}A.length>0&&(G("injection_uploaded",{injection_type:b,source:"folder",file_count:A.length}),await j(A,g.configInput||"")),k.target.value=""};return n.jsxs(xl,{"data-testid":i,children:[P&&n.jsx(Yt,{injectionName:P.name,injectionType:P.type,onResolve:C,onCancel:I,"data-testid":"conflict-resolution-dialog"}),n.jsx(Gt,{children:"Custom Libraries"}),n.jsxs(yl,{children:[n.jsx($n,{$active:y==="footprints",onClick:()=>{u("footprints"),v("footprint")},"data-testid":"tab-footprints",children:"Footprints"}),he("outlines")&&n.jsx($n,{$active:y==="outlines",onClick:()=>{u("outlines"),v("outline")},"data-testid":"tab-outlines",children:"Outlines"}),he("templates")&&n.jsx($n,{$active:y==="templates",onClick:()=>{u("templates"),v("template")},"data-testid":"tab-templates",children:"Templates"})]}),y==="footprints"&&n.jsxs(n.Fragment,{children:[a.map(k=>n.jsx(_n,{injection:k,setInjectionToEdit:x=>{G("injection_editor_opened",{injection_type:x.type}),e(x),r&&r()},deleteInjection:t,previewKey:o.name,"data-testid":i&&`${i}-${k.name}`},k.key)),n.jsxs(jn,{children:[n.jsx($t,{onClick:N,"data-testid":"add-footprint","aria-label":"Add new custom footprint",title:"Add footprint",children:n.jsx("span",{className:"material-symbols-outlined",children:"add"})}),n.jsx(tt,{onClick:()=>{v("footprint"),setTimeout(()=>{var k;return(k=f.current)==null?void 0:k.click()},0)},"data-testid":"load-footprint-files","aria-label":"Load custom footprint files",title:"Load footprint files",children:n.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),n.jsx(tt,{onClick:()=>{v("footprint"),setTimeout(()=>{var k;return(k=l.current)==null?void 0:k.click()},0)},"data-testid":"load-footprint-folder","aria-label":"Load custom footprint folder",title:"Load footprint folder",children:n.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),y==="outlines"&&he("outlines")&&n.jsxs(n.Fragment,{children:[c.map(k=>n.jsx(_n,{injection:k,setInjectionToEdit:x=>{G("injection_editor_opened",{injection_type:x.type}),e(x),r&&r()},deleteInjection:t,previewKey:o.name,"data-testid":i&&`${i}-${k.name}`},k.key)),n.jsxs(jn,{children:[n.jsx($t,{onClick:E,"data-testid":"add-outline","aria-label":"Add new custom outline",title:"Add outline",children:n.jsx("span",{className:"material-symbols-outlined",children:"add"})}),n.jsx(tt,{onClick:()=>{v("outline"),setTimeout(()=>{var k;return(k=f.current)==null?void 0:k.click()},0)},"data-testid":"load-outline-files","aria-label":"Load custom outline files",title:"Load outline files",children:n.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),n.jsx(tt,{onClick:()=>{v("outline"),setTimeout(()=>{var k;return(k=l.current)==null?void 0:k.click()},0)},"data-testid":"load-outline-folder","aria-label":"Load custom outline folder",title:"Load outline folder",children:n.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),y==="templates"&&he("templates")&&n.jsxs(n.Fragment,{children:[d.map(k=>n.jsx(_n,{injection:k,setInjectionToEdit:x=>{G("injection_editor_opened",{injection_type:Bi(x.type)}),e(x),r&&r()},deleteInjection:t,previewKey:o.name,"data-testid":i&&`${i}-${k.name}`},k.key)),n.jsxs(jn,{children:[n.jsx($t,{onClick:L,"data-testid":"add-template","aria-label":"Add new custom template",title:"Add template",children:n.jsx("span",{className:"material-symbols-outlined",children:"add"})}),n.jsx(tt,{onClick:()=>{v("template"),setTimeout(()=>{var k;return(k=f.current)==null?void 0:k.click()},0)},"data-testid":"load-template-files","aria-label":"Load custom template files",title:"Load template files",children:n.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),n.jsx(tt,{onClick:()=>{v("template"),setTimeout(()=>{var k;return(k=l.current)==null?void 0:k.click()},0)},"data-testid":"load-template-folder","aria-label":"Load custom template folder",title:"Load template folder",children:n.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),n.jsx("input",{type:"file",ref:f,onChange:F,accept:b==="outline"?".js,.svg":".js",multiple:!0,"aria-label":"Upload custom library files",style:{display:"none"}}),n.jsx("input",{type:"file",ref:m,onChange:D,accept:b==="outline"?".js,.svg":".js","aria-label":"Upload custom library folder",style:{display:"none"}})]})},vl=h.img`
  filter: invert();
  -webkit-user-drag: none;
  -khtml-user-drag: none;
  -moz-user-drag: none;
  -o-user-drag: none;
  user-drag: none;
`,_l=h(Ts.PanZoom)`
  overflow: hidden;
  height: 100%;

  &:focus-visible {
    outline: none;
  }
`,jl=({svg:e,width:t,height:o,"aria-label":r,"data-testid":i})=>n.jsx(_l,{enableBoundingBox:!0,minZoom:.8,maxZoom:5,"aria-label":r,"data-testid":i,children:n.jsx(vl,{width:t||"100%",height:o||"100%",src:`data:image/svg+xml;utf8,${encodeURIComponent(e)}`,alt:"Ergogen SVG Output preview",draggable:"false"})}),Wt=({content:e,language:t,className:o,height:r,options:i,"aria-label":a,"data-testid":c})=>n.jsx("div",{className:o,"aria-label":a,"data-testid":c,children:n.jsx(Gs,{height:r||"80vh",language:t,value:e,theme:"ergogen-theme",options:i||{readOnly:!0}})}),$l=p.lazy(()=>Di(()=>import("./PcbPreview-Cy_6lFtq.js"),__vite__mapDeps([0,1]))),Cl=p.lazy(()=>Di(()=>import("./StlPreview-iEdHsq0A.js"),__vite__mapDeps([2,1,3,4,5]))),gs=h.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: 100%;
  background-color: ${s.colors.background};
`,ms=h.img`
  width: 96px;
  height: 96px;
  opacity: 0.12;
  filter: grayscale(100%);
  -webkit-user-drag: none;
  user-drag: none;
`,Sl=h.span`
  color: ${s.colors.textDarkest};
  font-size: ${s.fontSizes.sm};
  margin-top: 1rem;
  font-family: ${s.fonts.body};
  user-select: none;
`,Mr=()=>n.jsxs(gs,{children:[n.jsx(ms,{src:"/ergogen.png",alt:"Ergogen Logo",draggable:"false"}),n.jsx(Sl,{children:"Loading preview..."})]}),El=({previewExtension:e,previewContent:t,previewKey:o,width:r="100%",height:i="100%",className:a,"data-testid":c,"aria-label":d})=>{if(!t||typeof t=="string"&&t===""||t instanceof ArrayBuffer&&t.byteLength===0||ArrayBuffer.isView(t)&&t.byteLength===0)return n.jsx(gs,{className:a,"data-testid":c,"aria-label":d,children:n.jsx(ms,{src:"/ergogen.png",alt:"Ergogen Logo",draggable:"false"})});const l=m=>{switch(m){case"svg":return n.jsx(jl,{svg:t,width:r,height:i,"aria-label":d||`SVG preview for ${o}`,"data-testid":c&&`${c}-svg`});case"yaml":return n.jsx(Wt,{language:"yaml",content:t,"aria-label":d||`YAML preview for ${o}`,"data-testid":c&&`${c}-yaml`});case"txt":return n.jsx(Wt,{language:"text",content:t,"aria-label":d||`Text preview for ${o}`,"data-testid":c&&`${c}-txt`});case"dsn":case"ses":return n.jsx(Wt,{language:"text",content:t,"aria-label":d||`Text preview for ${o}`});case"jscad":return n.jsx(Wt,{language:"javascript",content:t,"aria-label":d||`JSCAD code preview for ${o}`,"data-testid":c&&`${c}-jscad-text`});case"kicad_pcb":return n.jsx(p.Suspense,{fallback:n.jsx(Mr,{}),children:n.jsx($l,{pcb:t,"aria-label":d||`PCB preview for ${o}`,"data-testid":c&&`${c}-pcb`})});case"stl":return n.jsx(p.Suspense,{fallback:n.jsx(Mr,{}),children:n.jsx(Cl,{stl:t,"aria-label":d||`STL preview for ${o}`,"data-testid":c&&`${c}-stl`})});default:return"No preview available"}};return n.jsx("div",{className:a,"data-testid":c,"aria-label":d,children:l(e)})},Cn=({children:e,initialWidth:t=300,minWidth:o=10,maxWidth:r="100%",side:i="left",style:a,"data-testid":c})=>{const[d,f]=p.useState(t),l=p.useRef(!1),m=p.useRef(0),g=p.useRef(t),b=p.useRef(null),v=u=>{if(typeof u=="string"&&u.includes("%")){const P=parseFloat(u)/100;return window.innerWidth*P}else return typeof u=="string"&&u.includes("px")?parseFloat(u):typeof u=="number"?u:1/0};p.useEffect(()=>{const u=I=>{if(!l.current)return;const R=i==="left"?I.clientX-m.current:m.current-I.clientX,N=g.current+R,E=v(r),L=Math.max(o,Math.min(N,E));f(L)},P=()=>{l.current&&(l.current=!1,document.body.style.cursor="",document.body.style.userSelect="")},j=I=>{if(!l.current)return;I.preventDefault();const R=I.touches[0],N=i==="left"?R.clientX-m.current:m.current-R.clientX,E=g.current+N,L=v(r),O=Math.max(o,Math.min(E,L));f(O)},C=()=>{l.current&&(l.current=!1,document.body.style.cursor="",document.body.style.userSelect="")};return window.addEventListener("mousemove",u),window.addEventListener("mouseup",P),window.addEventListener("touchmove",j,{passive:!1}),window.addEventListener("touchend",C),()=>{window.removeEventListener("mousemove",u),window.removeEventListener("mouseup",P),window.removeEventListener("touchmove",j),window.removeEventListener("touchend",C)}},[o,r,i]);const y=u=>{u.preventDefault(),u.stopPropagation(),l.current=!0,g.current=d,"touches"in u?m.current=u.touches[0].clientX:m.current=u.clientX,document.body.style.cursor="col-resize",document.body.style.userSelect="none"};return n.jsxs(Pl,{ref:b,$side:i,style:{width:`${d}px`,...a},"data-testid":c,children:[e,n.jsx(Rl,{$side:i,onMouseDown:y,onTouchStart:y,"data-testid":c&&`${c}-resize-handle`})]})},Pl=h.div`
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
`,Rl=h.div`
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
    background-color: color-mix(
      in srgb,
      ${s.colors.resizeHandleTint} 10%,
      transparent
    );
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
`,Un=(e,t)=>{if(t===null)return null;if(e==="")return t;if(typeof t!="object")return;const o=e.split("."),r=o[0],i=o.slice(1).join(".");return Object.prototype.hasOwnProperty.call(t,r)?Un(i,t[r]):void 0},Il=new Map([["raw","raw"],["canonical","canonical"],["demo.svg","demo"],["points","points"],["units","units"]]),Ll=[["outlines.","outline"],["cases.","case"],["pcbs.","pcb"]],Al=e=>{var t;return Il.get(e)??((t=Ll.find(([o])=>e.startsWith(o)))==null?void 0:t[1])??"other"},Dl=(e,t,o,r="")=>{let i=t,a=o,c=null;(e||["kicad_pcb","dsn","ses"].includes(a))&&(c=Un(i,e??{}),c===void 0&&i!=="demo.svg"&&(i="demo.svg",a="svg",c=Un(i,e)));let d="";switch(a){case"svg":case"kicad_pcb":case"dsn":case"ses":d=typeof c=="string"?c:"";break;case"stl":d=typeof c=="string"||c instanceof ArrayBuffer||ArrayBuffer.isView(c)?c:"";break;case"jscad":d=typeof(c==null?void 0:c.jscad)=="string"?c.jscad:"";break;case"yaml":d=be.dump(c);break;case"txt":d=r;break;default:d=""}return{key:i,extension:a,content:d}};function bs(){if(typeof navigator<"u"){if("userAgentData"in navigator&&navigator.userAgentData){const e=navigator.userAgentData;if(e.platform&&/mac/i.test(e.platform))return!0}if(/Mac|iPhone|iPad|iPod/i.test(navigator.userAgent))return!0}return!1}const zl=h.input.attrs(e=>({type:"text",$size:e.$size||"0.5em"}))`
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
`,Nl=h.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`,Ol=h.label`
  display: flex;
  flex-direction: column;
  flex: 1;
  cursor: ${e=>e.$disabled?"not-allowed":"pointer"};
  user-select: none;
  text-align: left;
`,Ml=h.span`
  color: ${s.colors.text};
  font-size: ${s.fontSizes.base};
  font-weight: ${s.fontWeights.semiBold};
`,Wl=h.span`
  color: ${s.colors.textDarker};
  font-size: ${s.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,Fl=h.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,Ul=h.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: ${e=>e.$disabled?"not-allowed":"pointer"};
  opacity: ${e=>e.$disabled?.5:1};
`,Bl=h.input`
  opacity: 0;
  width: 0;
  height: 0;
`,Tl=h.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?s.colors.accent:s.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,Gl=h.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?"18px":"2px"};
  width: 16px;
  height: 16px;
  background-color: ${s.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,qe=({optionId:e,label:t,description:o,setSelected:r,checked:i,disabled:a=!1,"aria-label":c})=>n.jsxs(Nl,{children:[n.jsxs(Ol,{htmlFor:e,$disabled:a,children:[n.jsx(Ml,{children:t}),o&&n.jsx(Wl,{children:o})]}),n.jsx(Fl,{children:n.jsxs(Ul,{$disabled:a,htmlFor:e,children:[n.jsx(Bl,{type:"checkbox",id:e,checked:i,disabled:a,onChange:d=>r(d.target.checked),"data-testid":`option-${e}`,"aria-label":c}),n.jsx(Tl,{$checked:i}),n.jsx(Gl,{$checked:i})]})})]}),nt=h.button`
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
`,gt=h.h4`
  font-size: ${s.fontSizes.sm};
  font-weight: ${s.fontWeights.semiBold};
  color: ${s.colors.textDarker};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 1.5rem 0.5rem 0.5rem 0.5rem;

  &:first-of-type {
    margin-top: 0.5rem;
  }
`,ot=h.div`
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
`,Kl=h.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`,Hl=h.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  user-select: none;
  text-align: left;
`,Vl=h.span`
  color: ${s.colors.text};
  font-size: ${s.fontSizes.base};
  font-weight: ${s.fontWeights.semiBold};
`,Bn=h.span`
  color: ${s.colors.textDarker};
  font-size: ${s.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,Jl=h(Bn)`
  color: ${s.colors.warningDark};
`,ql=h.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,Yl=({isAvailable:e,isInstalled:t,isInstalling:o,onInstall:r})=>{let i,a;return t?(i=n.jsx(Bn,{children:"The application is installed and available offline."}),a=n.jsx(ge,{size:"sm",disabled:!0,"data-testid":"pwa-installed-button",children:"Installed"})):e?(i=n.jsx(Bn,{children:"Install the app locally to access it offline without network connectivity."}),o?a=n.jsx(ge,{size:"sm",disabled:!0,"data-testid":"pwa-installing-button",children:"Installing..."}):a=n.jsx(ge,{size:"sm",onClick:r,"data-testid":"pwa-install-button",children:"Install App"})):(i=n.jsx(Jl,{children:"PWA installation is not supported by your browser or environment."}),a=n.jsx(ge,{size:"sm",disabled:!0,"data-testid":"pwa-unavailable-button",children:"Unavailable"})),n.jsxs(Kl,{children:[n.jsxs(Hl,{children:[n.jsx(Vl,{children:"Offline App"}),i]}),n.jsx(ql,{children:a})]})},Xl=(e,t,o,r)=>{const i={config:e,...t&&t.length>0?{injections:t}:{},guiVersion:Zt.version,ergogenVersion:Qn("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935")},a=JSON.stringify(i);return Pi.compressToEncodedURIComponent(a)},Zl=()=>new URLSearchParams(window.location.search).get("debug")!==null,Ql=e=>{var o;const t=Zl();try{const r=Pi.decompressFromEncodedURIComponent(e);if(!r)return console.error("[Share] DECODE_ERROR: Failed to decompress encoded string"),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. The encoded data could not be decompressed."};let i;try{i=JSON.parse(r)}catch(c){return console.error("[Share] DECODE_ERROR: Failed to parse decompressed JSON",{parseError:c,decompressedLength:r.length,decompressedPreview:r.substring(0,100)}),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. The decompressed data is not valid JSON."}}if(!i||typeof i!="object"||!("config"in i)||typeof i.config!="string")return console.error("[Share] VALIDATION_ERROR: Invalid object structure",{parsed:i,hasConfig:i&&typeof i=="object"&&"config"in i,configType:i&&typeof i=="object"&&"config"in i?typeof i.config:"N/A"}),{success:!1,error:"VALIDATION_ERROR",message:"The shared configuration link does not contain a valid configuration. The decoded data is missing required fields or has an invalid structure."};const a=i;return(!a.guiVersion||typeof a.guiVersion!="string")&&(a.guiVersion="0.9.0"),(!a.ergogenVersion||typeof a.ergogenVersion!="string")&&(a.ergogenVersion="github:ergogen/ergogen#v4.2.1"),"injections"in a&&a.injections!==void 0&&(!Array.isArray(a.injections)||!a.injections.every(c=>Array.isArray(c)&&c.length===3&&typeof c[0]=="string"&&typeof c[1]=="string"&&typeof c[2]=="string"))?(console.error("[Share] VALIDATION_ERROR: Invalid injections structure",{injections:a.injections,isArray:Array.isArray(a.injections)}),{success:!1,error:"VALIDATION_ERROR",message:"The shared configuration link contains invalid injections data. Injections must be an array of [type, name, content] tuples."}):(t&&console.log("[Share] DEBUG: Decoded configuration object",{configLength:a.config.length,hasInjections:a.injections!==void 0,injectionsCount:((o=a.injections)==null?void 0:o.length)??0,fullObject:a}),{success:!0,config:a})}catch(r){return console.error("[Share] DECODE_ERROR: Unexpected error during decoding",{error:r,errorMessage:r instanceof Error?r.message:String(r),errorStack:r instanceof Error?r.stack:void 0}),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. An unexpected error occurred while decoding."}}},ed=e=>{const{config:t,injections:o,canonical:r}=e;let i=o;if(r&&o&&o.length>0){const f=xs(r);i=td(o,f)}const a=i&&i.length>0?i:void 0,c=Xl(t,a);return`${window.location.origin+window.location.pathname}#${c}`},ws=()=>{const e=window.location.hash;if(!e||e.length<=1)return null;const t=e.substring(1);return Ql(t)},xs=e=>{const t=new Set,o=new Set,r=new Set;if(!e||typeof e!="object")return{footprints:t,templates:o,outlines:r};const i=e;if(i.pcbs&&typeof i.pcbs=="object"){for(const a of Object.values(i.pcbs))if(!(!a||typeof a!="object")&&(typeof a.template=="string"&&o.add(a.template),a.footprints&&typeof a.footprints=="object"))for(const c of Object.values(a.footprints))c&&typeof c.what=="string"&&t.add(c.what)}if(i.outlines&&typeof i.outlines=="object")for(const a of Object.values(i.outlines)){if(!a||typeof a!="object")continue;const c=Array.isArray(a)?a:Object.values(a);for(const d of c){const f=d;f&&typeof f.what=="string"&&r.add(f.what)}}return{footprints:t,templates:o,outlines:r}},td=(e,t)=>!e||e.length===0?[]:e.filter(o=>{const[r,i]=o;return r==="footprint"?t.footprints.has(i):r==="template"?t.templates.has(i):r==="outline"?t.outlines.has(i):!0}),Wr=async(e,t,o,r)=>{try{await navigator.clipboard.writeText(e),t(!0),r==null||r(),o.current&&clearTimeout(o.current),o.current=setTimeout(()=>{t(!1)},2500)}catch(i){console.error("Failed to copy shareable URI to clipboard:",i);try{const a=document.createElement("textarea");a.value=e,a.style.position="fixed",a.style.opacity="0",document.body.appendChild(a),a.select();const c=document.execCommand("copy");if(document.body.removeChild(a),!c){console.error("Fallback copy method was rejected by the browser.");return}t(!0),r==null||r(),o.current&&clearTimeout(o.current),o.current=setTimeout(()=>{t(!1)},2500)}catch(a){console.error("Fallback copy method also failed:",a)}}},ys=({config:e,injections:t,onClose:o,"data-testid":r})=>{const i=Ri.useMemo(()=>t||[],[t]),[a,c]=p.useState(1),[d,f]=p.useState(!0),[l,m]=p.useState(!1),[g,b]=p.useState(null),[v,y]=p.useState(""),[u,P]=p.useState([]),[j,C]=p.useState(!1),[I,R]=p.useState(!1),N=p.useRef(null),E=p.useRef(null);p.useEffect(()=>{if(!d||j||i.length===0||a!==1)return;let x=!0;m(!0),b(null);const A=Xn();if(!A){b("Could not initialize background worker."),m(!1);return}return A.onmessage=B=>{var M;if(!x)return;const z=B.data;if(z.type==="success"){const K=(M=z.results)==null?void 0:M.canonical,{footprints:X,templates:W,outlines:V}=xs(K),U=i.map(([J,te,q])=>{let re;return J==="footprint"?re=X.has(te):J==="template"?re=W.has(te):J==="outline"?re=V.has(te):re=!0,{type:J,name:te,content:q,checked:re,isEligible:re}}).filter(J=>J.isEligible).map(({type:J,name:te,content:q,checked:re})=>({type:J,name:te,content:q,checked:re}));P(U),C(!0)}else z.type==="error"&&b(z.error||"Failed to analyze configuration.");m(!1),A.terminate()},A.onerror=()=>{x&&(b("Worker encountered an error during analysis."),m(!1),A.terminate())},A.postMessage({type:"generate",inputConfig:e,injectionInput:i,requestId:`share-analysis-${Date.now()}`,options:{debug:!0}}),()=>{x=!1,A.terminate()}},[d,j,i,e,a]);const L=p.useRef(0);L.current=d?u.filter(x=>x.checked).length:0;const O=p.useCallback(x=>{G("share_link_copied",{has_injections:L.current>0,injections_count:L.current,source:x})},[]);p.useEffect(()=>{a===2&&v&&Wr(v,R,E,()=>{O("auto")})},[v,a,O]),p.useEffect(()=>{const x=A=>{A.key==="Escape"&&o()};return window.addEventListener("keydown",x),()=>{window.removeEventListener("keydown",x)}},[o]),p.useEffect(()=>{a===2&&N.current&&(N.current.focus(),N.current.select())},[a]),p.useEffect(()=>{const x=E;return()=>{x.current&&clearTimeout(x.current)}},[]);const F=x=>{P(A=>A.map((B,z)=>z===x?{...B,checked:!B.checked}:B))},D=()=>{const x=d?u.filter(z=>z.checked):[],A=x.length>0?x.map(z=>[z.type,z.name,z.content]):void 0,B=ed({config:e,injections:A});y(B),c(2)},k=()=>{Wr(v,R,E,()=>{O("button")})};return n.jsx(nd,{"data-testid":r,onClick:x=>{x.target===x.currentTarget&&o()},children:n.jsxs(od,{"data-testid":r&&`${r}-box`,onClick:x=>x.stopPropagation(),children:[n.jsx(rd,{onClick:o,"data-testid":r&&`${r}-close`,"aria-label":"Close dialog",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})}),a===1?n.jsxs(n.Fragment,{children:[n.jsx(Fr,{children:"Share Configuration"}),n.jsx(Ur,{children:"Configure what content should be included when sharing your keyboard design."}),n.jsx(id,{children:n.jsxs(sd,{htmlFor:"include-libraries-toggle",children:[n.jsx(ad,{id:"include-libraries-toggle",type:"checkbox",checked:d,onChange:x=>{const A=x.target.checked;f(A),A||(m(!1),b(null))},"aria-label":"Include custom libraries"}),n.jsx(cd,{$checked:d}),n.jsx("span",{children:"Include custom libraries"})]})}),d&&n.jsxs(n.Fragment,{children:[l&&n.jsxs(ld,{children:[n.jsx(dd,{}),n.jsx("span",{children:"Analyzing configuration..."})]}),g&&n.jsx(ud,{children:g}),!l&&!g&&i.length===0&&n.jsx(Br,{children:"No custom libraries loaded."}),!l&&!g&&i.length>0&&u.length===0&&n.jsx(Br,{children:"No custom footprints or libraries are used in this configuration."}),!l&&!g&&u.length>0&&n.jsx(pd,{children:u.map((x,A)=>n.jsxs(fd,{children:[n.jsx(hd,{id:`injection-${x.name}`,type:"checkbox",checked:x.checked,onChange:()=>F(A),"aria-label":x.name}),n.jsx(md,{$type:x.type,children:x.type}),n.jsx(gd,{htmlFor:`injection-${x.name}`,children:x.name})]},`${x.type}-${x.name}`))})]}),n.jsx(Tr,{children:n.jsx(bd,{onClick:D,disabled:l,children:"Share"})})]}):n.jsxs(n.Fragment,{children:[n.jsx(Fr,{children:"Shareable Configuration Link"}),n.jsx(Ur,{children:"Share this link with others to let them view and use your keyboard configuration, including all of your custom footprints."}),n.jsxs(wd,{children:[n.jsx(xd,{ref:N,type:"text",value:v,readOnly:!0,"data-testid":r&&`${r}-input`,"aria-label":"Share link"}),n.jsx(Tr,{children:n.jsxs(yd,{onClick:k,"data-testid":r&&`${r}-copy`,"aria-label":I?"Link copied":"Copy link",children:[n.jsx("span",{className:"material-symbols-outlined",children:I?"check":"content_copy"}),I?"Link copied":"Copy link"]})})]})]})]})})},nd=h.div`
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
`,od=h.div`
  background-color: ${s.colors.backgroundLight};
  border: 1px solid ${s.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 600px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  position: relative;
`,rd=h.button`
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
`,Fr=h.h2`
  margin: 0 0 1rem 0;
  font-size: ${s.fontSizes.h3};
  color: ${s.colors.text};
  padding-right: 3rem;
`,Ur=h.p`
  margin: 0 0 1.5rem 0;
  font-size: ${s.fontSizes.base};
  color: ${s.colors.textDark};
  line-height: 1.5;
`,id=h.div`
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
`,sd=h.label`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  user-select: none;
  font-family: ${s.fonts.body};
  font-size: ${s.fontSizes.base};
  color: ${s.colors.text};
`,ad=h.input`
  opacity: 0;
  width: 0;
  height: 0;
  position: absolute;
`,cd=h.span`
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
`,ld=h.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 1.5rem 0;
  color: ${s.colors.textDark};
`,dd=h.div`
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
`,ud=h.p`
  color: ${s.colors.error};
  font-size: ${s.fontSizes.sm};
  margin: 1rem 0;
  padding: 0.75rem;
  background-color: ${s.colors.errorDark}22;
  border: 1px solid ${s.colors.error};
  border-radius: 6px;
`,Br=h.p`
  color: ${s.colors.textDarker};
  font-size: ${s.fontSizes.sm};
  margin: 1rem 0;
  font-style: italic;
`,pd=h.div`
  max-height: 200px;
  overflow-y: auto;
  border: 1px solid ${s.colors.border};
  border-radius: 6px;
  background-color: ${s.colors.backgroundLighter};
  margin: 1rem 0 1.5rem 0;
  padding: 0.5rem;
`,fd=h.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem;
  border-radius: 4px;
  transition: background-color 0.15s ease;

  &:hover {
    background-color: ${s.colors.backgroundLight};
  }
`,hd=h.input`
  cursor: pointer;
  width: 16px;
  height: 16px;
  accent-color: ${s.colors.accent};
`,gd=h.label`
  cursor: pointer;
  flex: 1;
  color: ${s.colors.text};
  font-size: ${s.fontSizes.sm};
  user-select: none;
`,md=h.span`
  font-size: ${s.fontSizes.xs};
  font-weight: ${s.fontWeights.bold};
  padding: 2px 6px;
  border-radius: 4px;
  text-transform: uppercase;
  color: ${s.colors.white};
  background-color: ${e=>{switch(e.$type){case"footprint":return s.colors.badgeFootprint;case"outline":return s.colors.badgeOutline;case"template":return s.colors.badgeTemplate;default:return s.colors.border}}};
`,bd=h.button`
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
`,wd=h.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: stretch;
`,Tr=h.div`
  display: flex;
  justify-content: center;
  width: 100%;

  @media (min-width: 500px) {
    width: auto;
  }
`,xd=h.input`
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
`,yd=h.button`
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
`,oo=[{key:"trackWidthMm",label:"Track width"},{key:"clearanceMm",label:"Clearance"},{key:"viaDiameterMm",label:"Via diameter"},{key:"viaDrillMm",label:"Via drill"},{key:"edgeClearanceMm",label:"Edge clearance"},{key:"holeClearanceMm",label:"Hole clearance"},{key:"minNeckWidthMm",label:"Min neck width"},{key:"minTrackWidthMm",label:"Min track width"},{key:"minClearanceMm",label:"Min clearance"},{key:"minViaDiameterMm",label:"Min via diameter"},{key:"minViaDrillMm",label:"Min via drill"}],ro=[{key:"maxPasses",label:"Max passes",min:1,max:2e3},{key:"timeLimitSeconds",label:"Time limit (s)",min:10,max:1800},{key:"seed",label:"Seed",min:0,max:2147483647}],kd=e=>{const t=e.toFixed(2);return Number(t)===e?t:String(e)},Gr=e=>({...Object.fromEntries(oo.map(({key:t})=>[t,kd(e[t])])),...Object.fromEntries(ro.map(({key:t})=>[t,String(e[t])])),extraRulesJson:e.extraRulesJson}),Kr=e=>e.trim()===""?Number.NaN:Number(e),mt=e=>Math.round(e*1e3),Hr=e=>{const t={},o={};for(const{key:m,label:g}of oo){const b=Kr(e[m]);Number.isFinite(b)&&mt(b)>=1?o[m]=b:t[m]=`${g} must be a number of at least 0.001 mm.`}for(const{key:m,label:g,min:b,max:v}of ro){const y=Kr(e[m]);Number.isInteger(y)&&y>=b&&y<=v?o[m]=y:t[m]=`${g} must be a whole number from ${b} to ${v}.`}const{viaDrillMm:r,viaDiameterMm:i,minViaDrillMm:a,minViaDiameterMm:c}=o;r!==void 0&&i!==void 0&&mt(r)>=mt(i)&&(t.viaDrillMm="The via drill must be smaller than the via diameter."),a!==void 0&&c!==void 0&&mt(a)>=mt(c)&&(t.minViaDrillMm="The min via drill must be smaller than the min via diameter.");const{minNeckWidthMm:d,trackWidthMm:f}=o;d!==void 0&&f!==void 0&&d>f&&(t.minNeckWidthMm="The min neck width must not be wider than the track width.");const l=xc(e.extraRulesJson).error;return l!==void 0&&(t.extraRulesJson=l),Object.keys(t).length>0?{errors:t}:{settings:{...o,extraRulesJson:e.extraRulesJson},errors:t}},vd=h.p`
  margin: 0;
  padding: 0.75rem 1rem 0;
  color: ${s.colors.textDarker};
  font-size: ${s.fontSizes.sm};
  line-height: 1.4;
`,Vr=h.h5`
  margin: 0;
  padding: 0.75rem 1rem 0;
  color: ${s.colors.text};
  font-size: ${s.fontSizes.sm};
  font-weight: ${s.fontWeights.semiBold};
`,Jr=h.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
  gap: 0.75rem;
  padding: 0.5rem 1rem 0;
`,Tn=h.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
`,qr=h.label`
  color: ${s.colors.textDark};
  font-size: ${s.fontSizes.sm};
`,ks=`
  box-sizing: border-box;
  width: 100%;
  padding: 0.35rem 0.5rem;
  border-radius: 4px;
  border: 1px solid ${s.colors.border};
  background-color: ${s.colors.background};
  color: ${s.colors.text};
  font-size: ${s.fontSizes.bodySmall};

  &[aria-invalid='true'] {
    border-color: ${s.colors.error};
  }
`,_d=h.input`
  ${ks}
`,jd=h.textarea`
  ${ks}
  min-height: 6rem;
  font-family: ${s.fonts.code};
  resize: vertical;
`,Yr=h.span`
  color: ${s.colors.error};
  font-size: ${s.fontSizes.sm};
`,$d=h.details`
  padding: 0.75rem 1rem 0;
  color: ${s.colors.textDark};
  font-size: ${s.fontSizes.sm};

  summary {
    cursor: pointer;
    color: ${s.colors.text};
    font-weight: ${s.fontWeights.semiBold};
  }

  ${Tn} {
    margin-top: 0.5rem;
  }
`,Cd=h.div`
  display: flex;
  justify-content: flex-end;
  padding: 0.75rem 1rem;
`,Sd=h.button`
  background-color: ${s.colors.backgroundLighter};
  border: 1px solid ${s.colors.border};
  border-radius: 6px;
  color: ${s.colors.text};
  cursor: pointer;
  font-size: ${s.fontSizes.sm};
  padding: ${s.buttonSizes.small.padding};

  &:hover {
    background-color: ${s.colors.buttonHover};
  }
`,Ed=({settings:e,onChange:t,onReset:o})=>{const[r,i]=p.useState(()=>Gr(e)),a=p.useId(),{errors:c}=Hr(r),d=(g,b)=>{const v={...r,[g]:b};i(v);const y=Hr(v);y.settings&&t(y.settings)},f=()=>{i(Gr(De)),o()},l=(g,b,v)=>{const y=`${a}-${g}`,u=`${y}-error`;return n.jsxs(Tn,{children:[n.jsx(qr,{htmlFor:y,children:b}),n.jsx(_d,{id:y,type:"number",inputMode:"decimal",min:v.min,max:v.max,step:v.step,value:r[g],"aria-invalid":c[g]!==void 0,"aria-describedby":c[g]?u:void 0,onChange:P=>d(g,P.target.value)}),c[g]&&n.jsx(Yr,{id:u,children:c[g]})]},g)},m=`${a}-extraRulesJson`;return n.jsxs(ot,{children:[n.jsx(vd,{children:"The rules of the routed tracks and vias. The defaults are the two-layer capabilities of JLCPCB."}),n.jsx(Vr,{children:"Rules (mm)"}),n.jsx(Jr,{children:oo.map(({key:g,label:b})=>l(g,b,{min:.001,step:.01}))}),n.jsx(Vr,{children:"Router"}),n.jsx(Jr,{children:ro.map(({key:g,label:b,min:v,max:y})=>l(g,b,{min:v,max:y,step:1}))}),n.jsxs($d,{children:[n.jsx("summary",{children:"Advanced rules (JSON)"}),n.jsxs(Tn,{children:[n.jsx(qr,{htmlFor:m,children:"Autorouter rule options laid over the rules above"}),n.jsx(jd,{id:m,value:r.extraRulesJson,placeholder:'{"allowStackedVias": false}',spellCheck:!1,"aria-invalid":c.extraRulesJson!==void 0,"aria-describedby":c.extraRulesJson?`${m}-error`:void 0,onChange:g=>d("extraRulesJson",g.target.value)}),c.extraRulesJson&&n.jsx(Yr,{id:`${m}-error`,children:c.extraRulesJson})]})]}),n.jsx(Cd,{children:n.jsx(Sd,{type:"button",onClick:f,children:"Reset to JLCPCB Defaults"})})]})},Pd=e=>e.replace(/[/\\?%*:|"<>]/g,"_")||"Untitled",Xr=(e,t)=>{const o=Pd(t);let r=o,i=1;for(;e.has(r);)r=`${o}_${i}`,i++;return e.add(r),r},Gn=(e,t)=>{const o=new Map;for(const r of t){const[i,a,c]=r;let d="footprints";i==="outline"?d="outlines":i==="template"&&(d="templates");const f=e.folder(d);if(f){const l=a.split("/"),m=l.pop();let g=f,b=d;for(const v of l){const y=`${b}/${v}`;let u=o.get(y);u||(u=g.folder(v)||g,o.set(y,u)),g=u,b=y}m&&g.file(`${m}${no(i,c)}`,c)}}},vs=(e,t,o,r,i)=>{var a;if((a=o.demo)!=null&&a.svg&&e.file("demo.svg",o.demo.svg),o.outlines){let c=null;for(const[d,f]of Object.entries(o.outlines))(r||!d.startsWith("_"))&&(f.dxf||f.svg)&&(c||(c=e.folder("outlines")),c&&(f.dxf&&c.file(`${d}.dxf`,f.dxf),f.svg&&c.file(`${d}.svg`,f.svg)))}if(o.pcbs&&Object.keys(o.pcbs).length>0){const c=e.folder("pcbs");if(c){for(const[d,f]of Object.entries(o.pcbs)){const l=d.endsWith(".kicad_pcb")?d:`${d}.kicad_pcb`;c.file(l,f)}if(r){for(const[d,f]of Object.entries(o.pcbDsns??{}))c.file(`${d}.dsn`,f);for(const[d,f]of Object.entries(o.pcbSess??{}))c.file(`${d}.ses`,f)}}}if(o.cases){let c=null;for(const[d,f]of Object.entries(o.cases)){const l=!!f.jscad,m=i&&!!f.stl;(l||m)&&(c||(c=e.folder("cases")),c&&(f.jscad&&c.file(`${d}.jscad`,f.jscad),m&&f.stl&&c.file(`${d}.stl`,f.stl)))}}if(r){const c=e.folder("debug");if(c){c.file("raw.txt",t);for(const[d,f]of Object.entries(o))["canonical","points","units"].includes(d)&&c.file(`${d}.yaml`,JSON.stringify(f,null,2))}}},Kn=async(e,t)=>{const o=await e.generateAsync({type:"blob",compression:"DEFLATE",compressionOptions:{level:9}}),r=new Date().toISOString().replace(/[:.]/g,"-").split("T")[0];Ks.saveAs(o,`${t}-${r}.zip`)},_s=async(e,t,o,r,i)=>{const a=new Yn;a.file("config.yaml",t);const c=a.folder("outputs");c&&vs(c,t,e,r,i),o&&o.length>0&&Gn(a,o),await Kn(a,"ergogen")},Rd=h.span`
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
`;function Id(){return n.jsx(n.Fragment,{children:n.jsxs("span",{children:[bs()?"⌘":"Ctrl"," ⏎"]})})}const Ld=h.div`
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
`,Ad=h.div`
  flex-grow: 1;
`,Zr=h(nt)`
  display: none;

  @media (max-width: 475px) {
    display: flex;
  }
`,Dd=h.button`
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
`,Qr=h.div`
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  width: 100%;
  flex-grow: 1;
`,zd=h.div`
  display: flex;
  gap: 10px;
  align-items: stretch;
  padding: 10px;

  @media (max-width: 639px) {
    display: none;
  }
`,Nd=h.div`
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  height: 100%;
  overflow: hidden;
  padding: 0;
`,ei=h(El)`
  height: 100%;
`,Od=h.div`
  height: 100%;
  overflow-y: auto;
`,Md=h(Pc)`
  position: relative;
  flex-grow: 1;
  min-height: 0;
`,Wd=h.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
`,Fd=h.div`
  height: 100%;
  overflow-y: auto;
  padding: 0.5rem;

  @media (min-width: 640px) {
    padding: 1rem;
  }
`,Ud=h.p`
  margin: 0;
  padding: 0 1rem 0.75rem;
  color: ${s.colors.textDarker};
  font-size: ${s.fontSizes.sm};
  line-height: 1.4;
`,Bd=h.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (min-width: 640px) {
    display: none;
  }
`,Td=h.button`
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
`,ti=h.div`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100%;
  display: flex;
  flex-direction: row;

  @media (max-width: 639px) {
    width: ${e=>e.$fullWidth?"100%":"auto"};
  }
`,ni=h.div`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100%;
`,Gd=h.div`
  display: flex;
  height: 100%;
  min-height: 0;
  width: 100%;
`,Kd=({pwaState:e})=>{const t=()=>Math.max(200,window.innerWidth*.33),o=()=>Math.max(150,window.innerWidth*.15),r=()=>Math.max(350,window.innerWidth*.15),[i,a]=p.useState({key:"demo.svg",extension:"svg",content:""}),[c,d]=p.useState(!1),f=D=>{a(D),u!=null&&u.showConfig||u==null||u.setShowDownloads(!1)},[l,m]=p.useState({key:-1,type:"",name:"",content:""}),[g,b]=p.useState(!1),[v,y]=p.useState(window.innerWidth<=639),u=Se(),P=!0;p.useEffect(()=>{const D=()=>{y(window.innerWidth<=639)};return window.addEventListener("resize",D),()=>window.removeEventListener("resize",D)},[]),Hs(bs()?"meta+enter":"ctrl+enter",D=>{var k,x;(x=(k=D==null?void 0:D.target)==null?void 0:k.closest)!=null&&x.call(k,".monaco-editor")||u&&(G("shortcut_used",{action:"generate"}),u.generateNow(Fn(u),u.injectionInput,{pointsonly:!1,isManual:!0}))},{enableOnFormTags:!0,preventDefault:!0,ignoreEventWhen:D=>{var k,x;return!!((x=(k=D.target)==null?void 0:k.closest)!=null&&x.call(k,".monaco-editor"))}}),p.useEffect(()=>{if(l.key===-1||l.name===""||l.content==="")return;const D=[l.type,l.name,l.content];let k=[];Array.isArray(u==null?void 0:u.injectionInput)&&(k=[...u.injectionInput]);const x=k.length;if(x===0||x===l.key)k.push(D),m({...l,key:x});else{const A=k[l.key];if(A[0]===l.type&&A[1]===l.name&&A[2]===l.content)return;k=k.map((B,z)=>z===l.key?D:B)}u==null||u.setInjectionInput(k)},[u,l]);const j=Fn(u),C=Dl(u==null?void 0:u.results,i.key,i.extension,j),I=p.useRef(null),R=!!(u!=null&&u.results);if(p.useEffect(()=>{if(!R){I.current=null;return}if(!C.key||!C.extension)return;const D=`${C.key}|${C.extension}`;I.current!==D&&(I.current=D,G("preview_loaded",{preview_type:C.extension,preview_kind:Al(C.key)}))},[C.key,C.extension,R]),!u)return null;const N=D=>{const k={...l,name:D.target.value};m(k)},E=D=>{if(!Array.isArray(u==null?void 0:u.injectionInput))return;G("injection_deleted",{injection_type:Bi(D.type)});const k=[...u.injectionInput].filter((x,A)=>A!==D.key);if(u.setInjectionInput(k),l.key===D.key)m({key:-1,type:"",name:"",content:""});else if(l.key>=D.key){const x={...l,key:l.key-1};m(x)}},L=()=>{var A;const D=((A=u.getRealtimeConfigInput)==null?void 0:A.call(u))??u.configInput;if(D===void 0)return;G("download_button_clicked",{download_type:"yaml",source:"editor"});const k=document.createElement("a"),x=new Blob([D],{type:"text/yaml"});k.href=URL.createObjectURL(x),k.download="config.yaml",document.body.appendChild(k),k.click(),URL.revokeObjectURL(k.href),document.body.removeChild(k)},O=()=>{var D,k;j&&(G("share_button_clicked",{has_injections:!!((D=u.injectionInput)!=null&&D.length),injections_count:((k=u.injectionInput)==null?void 0:k.length)||0,source:"subheader"}),d(!0))},F=()=>{var D,k,x;!u.results||!j||u.isGenerating||u.isJscadConverting||(G("archive_single_downloaded",{has_injections:!!((D=u.injectionInput)!=null&&D.length),injections_count:((k=u.injectionInput)==null?void 0:k.length)||0,stored_configs_count:((x=u.configs)==null?void 0:x.length)||0,source:"subheader"}),_s(u.results,j,u.injectionInput,u.debug,u.stlPreview))};return n.jsxs(n.Fragment,{children:[c&&n.jsx(ys,{config:j,injections:u.injectionInput||[],onClose:()=>d(!1)}),n.jsxs(Nd,{children:[!u.showSettings&&n.jsxs(Ld,{children:[n.jsx(nt,{className:u.showConfig?"active":"",onClick:()=>u.setShowConfig(!0),"aria-label":"Show configuration panel","data-testid":"mobile-config-button",children:"Config"}),n.jsx(nt,{className:u.showConfig?"":"active",onClick:()=>u.setShowConfig(!1),"aria-label":"Show outputs panel","data-testid":"mobile-outputs-button",children:"Outputs"}),n.jsx(Ad,{}),u.showConfig&&n.jsxs(n.Fragment,{children:[n.jsx(Dd,{onClick:()=>u.generateNow(j,u.injectionInput,{pointsonly:!1,isManual:!0}),"aria-label":"Generate configuration","data-testid":"mobile-generate-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"refresh"})}),n.jsx(Zr,{onClick:O,disabled:!j,"aria-label":"Share configuration","data-testid":"mobile-share-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"share"})}),n.jsx(nt,{onClick:L,"aria-label":"Download configuration","data-testid":"mobile-download-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]}),!u.showConfig&&n.jsxs(n.Fragment,{children:[n.jsx(Zr,{onClick:F,disabled:u.isGenerating||u.isJscadConverting,"aria-label":"Download archive of all generated files","data-testid":"mobile-download-outputs-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"archive"})}),n.jsx(nt,{onClick:()=>u.setShowDownloads(!u.showDownloads),"aria-label":u.showDownloads?"Hide downloads panel":"Show downloads panel","data-testid":"mobile-downloads-toggle-button",children:n.jsx("span",{className:"material-symbols-outlined",children:u.showDownloads?"expand_content":"collapse_content"})})]})]}),n.jsx(Gd,{children:u.showSettings?n.jsxs(n.Fragment,{children:[n.jsx(Cn,{initialWidth:r(),minWidth:150,maxWidth:"70%",side:"left","data-testid":"settings-panel",style:{display:g&&v?"none":void 0},children:n.jsxs(Fd,{children:[n.jsxs(Wd,{children:[n.jsx(gt,{children:"General"}),n.jsxs(ot,{children:[n.jsx(qe,{optionId:"autogen",label:"Auto-generate",description:"Automatically generate new outputs and update previews on changes.",setSelected:u.setAutoGen,checked:u.autoGen,"aria-label":"Enable auto-generate"}),n.jsx(qe,{optionId:"autogen3d",label:"Auto-generate PCB & 3D",description:"Build 3D models and PCB files during generation (can be slow).",setSelected:u.setAutoGen3D,checked:u.autoGen3D,"aria-label":"Enable auto-generate PCB and 3D (slow)"}),n.jsx(qe,{optionId:"debug",label:"Debug",description:"Include debug files in the outputs.",setSelected:u.setDebug,checked:u.debug,"aria-label":"Enable debug mode"})]}),n.jsx(gt,{children:"Previews (Experimental)"}),n.jsxs(ot,{children:[n.jsx(qe,{optionId:"kicanvasPreview",label:"KiCad Preview",description:"Render interactive PCB layouts using KiCanvas.",setSelected:u.setKicanvasPreview,checked:u.kicanvasPreview,"aria-label":"Enable KiCad preview (experimental)"}),n.jsx(qe,{optionId:"stlPreview",label:"STL Preview",description:"Render 3D preview of generated cases.",setSelected:u.setStlPreview,checked:u.stlPreview,"aria-label":"Enable STL preview (experimental)"})]}),n.jsx(gt,{children:"Experimental"}),n.jsxs(ot,{children:[n.jsx(qe,{optionId:"autorouting",label:"Autorouting",description:"Route the tracks of a KiCad 8 PCB in your browser, on demand, with the Autoroute button of the PCB in Outputs.",setSelected:u.setAutorouting,checked:u.autorouting,"aria-label":"Enable autorouting (experimental)"}),u.autorouting&&!u.autoGen3D&&n.jsx(Ud,{children:"With Auto-generate PCB & 3D off, PCBs to route come only from Generate."})]}),u.autorouting&&n.jsx(Ed,{settings:u.autoroutingSettings,onChange:u.setAutoroutingSettings,onReset:u.resetAutoroutingSettings}),n.jsx(gt,{children:"Privacy"}),n.jsx(ot,{children:n.jsx(qe,{optionId:"sendUsageMetrics",label:"Send Usage Metrics",description:P?"Help improve Ergogen Web UI by sharing anonymous usage statistics.":"Unavailable: this copy of Ergogen Web UI was built without an analytics tag ID, so no usage statistics are sent.",setSelected:u.setSendUsageMetrics,checked:P&&u.sendUsageMetrics,disabled:!P,"aria-label":"Send usage metrics"})}),e&&n.jsxs(n.Fragment,{children:[n.jsx(gt,{children:"Offline"}),n.jsx(ot,{children:n.jsx(Yl,{isAvailable:e.isAvailable,isInstalled:e.isInstalled,isInstalling:e.isInstalling,onInstall:e.onInstall})})]})]}),n.jsx(kl,{setInjectionToEdit:m,deleteInjection:E,injectionToEdit:l,onInjectionSelect:()=>b(!0),"data-testid":"injections-container"})]})}),n.jsx(ti,{$fullWidth:g&&v,children:n.jsxs(Qr,{children:[v&&n.jsxs(Bd,{children:[n.jsxs(Gt,{as:"h4",style:{marginTop:0},children:[l.type?l.type.charAt(0).toUpperCase()+l.type.slice(1):"Footprint"," ","name"]}),n.jsx(Td,{onClick:()=>{b(!1),m({key:-1,type:"",name:"",content:""})},"aria-label":"Close editor","data-testid":"mobile-editor-close",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),!v&&n.jsxs(Gt,{as:"h4",children:[l.type?l.type.charAt(0).toUpperCase()+l.type.slice(1):"Footprint"," ","name"]}),n.jsx(zl,{value:l.name,onChange:N,disabled:l.key===-1,"aria-label":`${l.type?l.type.charAt(0).toUpperCase()+l.type.slice(1):"Footprint"} name`,"data-testid":"footprint-name-input"}),n.jsxs(Gt,{as:"h4",children:[l.type?l.type.charAt(0).toUpperCase()+l.type.slice(1):"Footprint"," ","code"]}),n.jsx(Lc,{injection:l,setInjection:m,options:{readOnly:l.key===-1}})]})})]}):n.jsxs(n.Fragment,{children:[u.showConfig&&n.jsx(Cn,{initialWidth:t(),minWidth:250,maxWidth:"60%",side:"left","data-testid":"config-panel",children:n.jsxs(Qr,{children:[n.jsx(Md,{"data-testid":"config-editor"}),n.jsxs(zd,{children:[n.jsx($t,{onClick:()=>u.generateNow(j,u.injectionInput,{pointsonly:!1,isManual:!0}),"aria-label":"Generate configuration","data-testid":"generate-button",children:n.jsxs("span",{style:{display:"flex",alignItems:"center",width:"100%",justifyContent:"center"},children:[n.jsx("span",{children:"Generate"}),n.jsx(Rd,{children:Id()})]})}),n.jsx(nt,{onClick:L,"aria-label":"Download configuration","data-testid":"download-config-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]})]})}),n.jsx(ti,{$fullWidth:!u.showConfig,children:u.showDownloads?n.jsxs(n.Fragment,{children:[n.jsx(ni,{children:n.jsx(ei,{"data-testid":`${C.key}-file-preview`,previewExtension:C.extension,previewKey:`${C.key}-${u.resultsVersion}`,previewContent:C.content})}),n.jsx(Cn,{initialWidth:o(),minWidth:105,maxWidth:"30%",side:"right","data-testid":"downloads-panel",children:n.jsx(Od,{children:n.jsx(Qc,{setPreview:f,previewKey:C.key,"data-testid":"downloads-container"})})})]}):n.jsx(ni,{children:n.jsx(ei,{"data-testid":`${C.key}-file-preview`,previewExtension:C.extension,previewKey:`${C.key}-${u.resultsVersion}`,previewContent:C.content})})})]})})]})]})},js=e=>`meta:
  engine: ${e}
units:
points:
  zones:
    matrix:
outlines:
pcbs:
cases:
`,Hn={label:"Empty YAML configuration",author:"ceoloide",value:js("4.3.0")},Hd={label:"Absolem",author:"MrZealot",value:`meta:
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
    distance: 223.7529778`},Vd={label:"Atreus",author:"MrZealot",value:`meta:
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
`},Jd={label:"A. Dux",author:"tapioki",value:`meta:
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
`},qd={label:"Corney Island",author:"ceoloide",value:`meta:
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
          rotate: 90`},Yd={label:"Wubbo",author:"cache.works",value:`meta:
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
`},Xd={label:"Sweep-like",author:"jcmkk3",value:`meta:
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
`},Zd={label:"Reviung41",author:"jcmkk3",value:`meta:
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
`},Qd={label:"Tiny20",author:"enzocoralc",value:`meta:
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
`},eu={label:"Alpha",author:"jcmkk3",value:`meta:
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
`},tu={label:"Plank",author:"cache.works",value:`meta:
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
`},nu={label:"Curly-45",author:"peterjc",value:`meta:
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
`},ou={label:"Briefs 56",author:"ceoloide",value:`# Inspired by the Dygma Sonsei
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
`},ru={label:"Willy 50",author:"ceoloide",value:`# Inspired by the Keychron Orca Echo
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
`},iu=[Hn],su=[Hd,Vd],au=[Jd,qd,Xd,Zd,Qd],cu=[Yd,eu,tu,nu,ou,ru],lu=[{label:"Empty configurations",options:iu},{label:"Simple (points only)",options:su},{label:"Complete (with pcb)",options:au},{label:"Miscellaneous",options:cu}],du=e=>{var r;const t=be.load(e.value),o=((r=t==null?void 0:t.meta)==null?void 0:r.engine)??(t==null?void 0:t["meta.engine"]);return o===null?void 0:o},$s=(e,t=Pt())=>{const o=du(e);return o===void 0?!0:typeof o=="string"&&va(t,o)},uu=(e=Pt())=>lu.map(t=>({...t,options:t.options.filter(o=>$s(o,e))})).filter(t=>t.options.length>0),pu=e=>$s(Hn,e)?Hn.value:js(e),fu=async e=>new Promise((t,o)=>{const r=new FileReader;r.onload=i=>{var a;(a=i.target)!=null&&a.result&&typeof i.target.result=="string"?t(i.target.result):o(new Error("Failed to read file as text"))},r.onerror=()=>o(new Error("Failed to read file")),r.readAsText(e)}),hu=async e=>{const o=e.name.toLowerCase().split(".").pop(),r=o==="zip"||o==="ekb";if(On(e.size,r),o==="yaml"||o==="yml"||o==="json")return{config:await fu(e),footprints:[],outlines:[],templates:[]};if(r){const i=await e.arrayBuffer(),a=await Ea(i),c=a.injections.filter(l=>l.type==="footprint").map(l=>({name:l.name,content:l.content})),d=a.injections.filter(l=>l.type==="outline").map(l=>({name:l.name,content:l.content})),f=a.injections.filter(l=>l.type==="template").map(l=>({name:l.name,content:l.content}));return{config:a.config,footprints:c,outlines:d,templates:f}}else throw new Error("Unsupported file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb")},Vn=()=>n.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",fill:"currentColor",className:"bi bi-github",viewBox:"0 0 98 96",children:n.jsx("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z",fill:"currentColor"})}),oi=()=>n.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 4.2333332 4.2333335",version:"1.1",fill:"currentColor",children:[n.jsxs("defs",{children:[n.jsxs("linearGradient",{id:"linearGradient6924-6",children:[n.jsx("stop",{style:{stopColor:"#ffffff",stopOpacity:0},offset:"0"}),n.jsx("stop",{offset:"0.49517274",style:{stopColor:"#ffffff",stopOpacity:.3}}),n.jsx("stop",{style:{stopColor:"#ffffff",stopOpacity:.3},offset:"1"})]}),n.jsx("linearGradient",{id:"linearGradient6918-3",x1:"42519.285",y1:"-7078.7891",x2:"42575.336",y2:"-6966.9307",gradientUnits:"userSpaceOnUse",href:"#linearGradient6924-6"})]}),n.jsxs("g",{transform:"matrix(0.06551432,0,0,0.06551432,-2.232417,-1.431776)",children:[n.jsx("path",{id:"path6733-5",style:{fontVariationSettings:"normal",opacity:1,vectorEffect:"none",fill:"url(#linearGradient6918-3)",fillOpacity:1,stroke:"none",strokeWidth:3.67846,strokeLinecap:"butt",strokeLinejoin:"miter",strokeMiterlimit:2,strokeDashoffset:0,strokeOpacity:1,paintOrder:"stroke markers fill",stopColor:"#000000",stopOpacity:1},d:"m 42519.285,-7078.7891 a 0.76086879,0.56791688 0 0 0 -0.738,0.6739 l 33.586,125.8886 a 87.182358,87.182358 0 0 0 39.381,-33.7636 l -71.565,-92.5196 a 0.76086879,0.56791688 0 0 0 -0.664,-0.2793 z",transform:"matrix(0.37058478,0,0,0.37058478,-15690.065,2662.0533)"}),n.jsx("path",{id:"path360787",style:{opacity:1,fill:"#ffffff",fillOpacity:1,strokeWidth:17.0055,paintOrder:"markers fill stroke",stopColor:"#000000"},d:"m 11249.461,-1883.6961 c -12.74,0 -23.067,10.3275 -23.067,23.0671 0,4.3335 1.22,8.5795 3.522,12.2514 l 19.232,-24.8636 c 0.138,-0.1796 0.486,-0.1796 0.624,0 l 19.233,24.8646 c 2.302,-3.6721 3.523,-7.9185 3.523,-12.2524 0,-12.7396 -10.327,-23.0671 -23.067,-23.0671 z",transform:"matrix(1.4006354,0,0,1.4006354,-15690.065,2662.0533)"})]})]}),ri=()=>n.jsx("svg",{width:"16",height:"16",viewBox:"0 0 212 212",fill:"none",stroke:"currentColor",children:n.jsxs("g",{transform:"translate(6,6)",children:[n.jsx("path",{d:"M58 168 v-98 a50 50 0 0 1 50-50 h20",strokeWidth:"25"}),n.jsx("path",{d:"M58 168 v-30 a50 50 0 0 1 50-50 h20",strokeWidth:"25"}),n.jsx("circle",{cx:"142",cy:"20",r:"18",strokeWidth:"15"}),n.jsx("circle",{cx:"142",cy:"88",r:"18",strokeWidth:"15"}),n.jsx("circle",{cx:"58",cy:"180",r:"18",strokeWidth:"15"})]})}),Jn=h.div`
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
`,gu=h.div`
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
`,mu=h.div`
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
`,bu=h.div`
  background-color: ${s.colors.backgroundLight};
  border: 3px dashed ${s.colors.accent};
  border-radius: 8px;
  padding: 2rem;
  font-size: ${s.fontSizes.h3};
  color: ${s.colors.text};
  text-align: center;
`,wu=h.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;

  @media (max-width: 640px) {
    padding: 1rem 0.5rem;
  }
`,xu=h.h1`
  font-size: ${s.fontSizes.h1};
  text-align: center;
  margin-bottom: 1rem;
`,yu=h.p`
  font-size: ${s.fontSizes.lg};
  text-align: center;
  margin-bottom: 3rem;
  color: ${s.colors.textDark};
`,ku=h.div`
  display: flex;
  gap: 2rem;
  margin-bottom: 3rem;
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: 900px) {
    flex-direction: column;
    gap: 1.5rem;
  }
`,Sn=h.div`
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
`,vu=h.div`
  display: flex;
  gap: 0.5rem;
  width: 100%;
  min-width: 0;

  button {
    flex-shrink: 0;
  }
`,_u=h.div`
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
`,ju=h.div`
  position: relative;
  display: flex;
  align-items: center;
  flex-shrink: 0;
  user-select: none;
`,$u=h.button`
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
`,Cu=h.div`
  width: 1px;
  background-color: ${s.colors.border};
  margin: 0.75rem 0;
  flex-shrink: 0;
`,Su=h.input`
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
`,Eu=h.div`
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
`,En=h.div`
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
`,Pu=h(ge)`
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

  ${Jn} {
    margin-right: 0;
  }
`,Ru=h.input`
  display: none;
`,ii=h.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
`,si=h.div`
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
`,Iu=h.img`
  width: 100%;
  height: 150px;
  object-fit: contain;
  padding: 8px;
  box-sizing: border-box;
  background-color: ${s.colors.backgroundLighter};
`,ai=h.div`
  padding: 1rem;
  font-weight: ${s.fontWeights.semiBold};
  text-align: center;
`,Lu=h.div`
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
`,Au=h.div`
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
`,Du=()=>{const e=Pt(),t=p.useMemo(()=>uu(e).flatMap(S=>S.options).filter(S=>S.label!=="Empty YAML configuration"),[e]),o=pu(e),r=qn(),i=Se(),[a,c]=p.useState(""),[d,f]=p.useState("github"),[l,m]=p.useState(!1),[g,b]=p.useState(!1),v=l||g,[y,u]=p.useState(!1),P=p.useRef(null),[j,C]=p.useState(!1);p.useEffect(()=>{const S=Y=>{P.current&&!P.current.contains(Y.target)&&C(!1)};return document.addEventListener("mousedown",S),()=>document.removeEventListener("mousedown",S)},[]);const[I,R]=p.useState(!1),N=S=>{c(S),S.includes("github.com/")?f("github"):S.includes("codeberg.org/")?f("codeberg"):(S.startsWith("http://")||S.startsWith("https://")||S.includes("/")&&!S.includes("github.com/")&&!S.includes("codeberg.org/")&&S.split("/")[0].includes("."))&&f("forgejo")},{currentConflict:E,processInjectionsWithConflictResolution:L,handleConflictResolution:O,handleConflictCancel:F}=en({setInjectionInput:S=>i==null?void 0:i.setInjectionInput(S),setConfigInput:S=>i==null?void 0:i.setConfigInput(S),generateNow:async(S,Y,ne)=>{i&&await i.generateNow(S,Y,ne)},getCurrentInjections:()=>(i==null?void 0:i.injectionInput)||[],onComplete:async()=>{u(!0)},setError:S=>i==null?void 0:i.setError(S)});p.useEffect(()=>{const S=new URLSearchParams(window.location.search),Y=S.has("github")||S.has("codeberg")||S.has("forgejo")||S.has("gitea");(y||Y)&&(i!=null&&i.configInput)&&(r("/"),u(!1))},[y,i==null?void 0:i.configInput,r]),p.useEffect(()=>{var S;(S=i==null?void 0:i.pruneDeletedConfigs)==null||S.call(i)},[i]);const D=async S=>{if(i){const Y=S===o;let ne="unknown";if(Y)ne="empty_configuration";else{const ie=t.find(oe=>oe.value===S);ie&&(ne=ie.label.toLowerCase().replace(/\s+/g,"_"))}G("example_loaded",{example_name:ne,is_empty:Y}),i.createNewConfig(S),await i.generateNow(S,i.injectionInput,{pointsonly:!1}),u(!0)}},k=async S=>{if(i){const Y=i.configs.find(ne=>ne.id===S);Y&&(i.selectConfig(S),G("saved_config_loaded",{stored_configs_count:i.configs.length}),await i.generateNow(Y.config,i.injectionInput,{pointsonly:!1}),u(!0))}},A=[...(i==null?void 0:i.configs)||[]].sort((S,Y)=>new Date(Y.updatedAt).getTime()-new Date(S.updatedAt).getTime()).slice(0,4),B=async(S,Y,ne,ie,oe=null,de)=>{if(!i)throw new Error("Configuration context not available");const ve=Vi(S,Y,ne);await L(ve,ie,oe,de)},z=async(S,Y)=>{await O(S,Y)},M=()=>{F(),m(!1),b(!1),i==null||i.setIsGenerating(!1)},K=()=>{if(!a||!i)return;const{setError:S,clearError:Y,setIsGenerating:ne}=i;b(!0),ne(!0),Y(),G("repo_loaded",{provider:d});const ie=Zi(d,a);if("error"in ie){S(ie.error),b(!1),ne(!1);return}Yi(ie.url).then(async oe=>{if(i){oe.rateLimitWarning&&S(oe.rateLimitWarning);try{i.createNewConfig(oe.config),await B(oe.footprints,oe.outlines,oe.templates||[],oe.config)}catch(de){throw new Error(`Failed to process footprints: ${de instanceof Error?de.message:"Unknown error"}`)}}}).catch(oe=>{S(`Failed to load from ${d==="github"?"GitHub":d==="codeberg"?"Codeberg":"Forgejo/Gitea"} repository: ${oe.message}`),i==null||i.setInfo(null),b(!1),ne(!1)}).finally(()=>{b(!1)})},X=p.useRef(null),W=()=>{var S;(S=X.current)==null||S.click()},V=async S=>{if(!i)return;const{setError:Y,clearError:ne,setIsGenerating:ie}=i;m(!0),ie(!0),ne(),G("local_file_loaded",{file_type:ua(S.name),file_size:S.size});try{const oe=await hu(S);i.createNewConfig(oe.config),await B(oe.footprints,oe.outlines,oe.templates||[],oe.config)}catch(oe){Y(`Failed to load local file: ${oe instanceof Error?oe.message:"Unknown error"}`),i.setInfo(null),m(!1),ie(!1)}finally{m(!1)}},U=async S=>{var ne;const Y=(ne=S.target.files)==null?void 0:ne[0];Y&&(S.target.value="",await V(Y))},J=S=>{S.preventDefault(),S.stopPropagation(),!v&&R(!0)},te=S=>{S.preventDefault(),S.stopPropagation()},q=S=>{if(S.preventDefault(),S.stopPropagation(),v)return;const Y=S.currentTarget,ne=S.relatedTarget;(!ne||!Y.contains(ne))&&R(!1)},re=async S=>{if(S.preventDefault(),S.stopPropagation(),v)return;R(!1);const Y=Array.from(S.dataTransfer.files),ne=[".yaml",".yml",".json",".zip",".ekb"],ie=Y.find(oe=>{const de=oe.name.toLowerCase();return ne.some(ve=>de.endsWith(ve))});ie?await V(ie):Y.length>0&&i&&i.setError("Invalid file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb")};return n.jsxs(gu,{$isDragging:I,onDragEnter:J,onDragOver:te,onDragLeave:q,onDrop:re,"data-testid":"welcome-page-wrapper",children:[n.jsx(mu,{$isVisible:I,children:n.jsx(bu,{children:"Drop file here to load configuration"})}),E&&n.jsx(Yt,{injectionName:E.name,injectionType:E.type,onResolve:z,onCancel:M,"data-testid":"conflict-dialog"}),n.jsxs(wu,{children:[n.jsx(xu,{children:"Ergogen Web UI"}),n.jsxs(yu,{children:["A web-based interface for Ergogen, the ergonomic keyboard generator.",n.jsx("br",{}),"Start a new design below."]}),n.jsxs(ku,{children:[n.jsxs(Sn,{children:[n.jsx("h2",{children:"Start Fresh"}),n.jsx("p",{children:"Begin with a completely blank slate."}),n.jsx(ge,{onClick:()=>D(o),"aria-label":"Start with empty configuration","data-testid":"empty-config-button",children:"Empty Configuration"})]}),n.jsxs(Sn,{children:[n.jsx("h2",{children:"From Local File"}),n.jsx("p",{children:"Load a configuration from your computer. Supports *.yaml, *.json, *.zip, and *.ekb files."}),n.jsx(Ru,{ref:X,type:"file",accept:".yaml,.yml,.json,.zip,.ekb",onChange:U,disabled:v,"aria-label":"Select local file to load","data-testid":"local-file-input"}),n.jsx(ge,{onClick:W,disabled:v,"aria-label":"Select local file to load","data-testid":"local-file-button",children:l?n.jsxs(n.Fragment,{children:[n.jsx(Jn,{})," Loading..."]}):"Choose File"})]}),n.jsxs(Sn,{children:[n.jsx("h2",{children:"From Repo"}),n.jsx("p",{children:'Link to a YAML config file on a Git provider (e.g. GitHub, Codeberg, Forgejo), or simply a repository name like "user/repo".'}),n.jsx(vu,{children:n.jsxs(_u,{children:[n.jsxs(ju,{ref:P,children:[n.jsxs($u,{type:"button",onClick:()=>C(!j),disabled:v,"aria-label":"Repository provider source","data-testid":"repo-provider-trigger",children:[d==="github"?n.jsx(Vn,{}):d==="codeberg"?n.jsx(oi,{}):n.jsx(ri,{}),n.jsx("span",{className:"material-symbols-outlined",children:"arrow_drop_down"})]}),j&&n.jsxs(Eu,{children:[n.jsxs(En,{$active:d==="github",onClick:()=>{f("github"),C(!1)},children:[n.jsx(Vn,{}),"GitHub"]}),n.jsxs(En,{$active:d==="codeberg",onClick:()=>{f("codeberg"),C(!1)},children:[n.jsx(oi,{}),"Codeberg"]}),n.jsxs(En,{$active:d==="forgejo",onClick:()=>{f("forgejo"),C(!1)},children:[n.jsx(ri,{}),"Forgejo"]})]})]}),n.jsx(Cu,{}),n.jsx(Su,{placeholder:d==="forgejo"?"host/user/repo":"user/repo",value:a,onChange:S=>N(S.target.value),onKeyDown:S=>{S.key==="Enter"&&!v&&a.trim()!==""&&(S.preventDefault(),K())},disabled:v,"aria-label":"Repository URL or path","data-testid":"repo-input"}),n.jsx(Pu,{onClick:K,disabled:v||!a,"aria-label":"Load configuration from repository","data-testid":"repo-load-button",children:g?n.jsx(Jn,{}):n.jsx("span",{className:"material-symbols-outlined",style:{display:"block"},children:"cloud_download"})})]})})]})]}),A.length>0&&n.jsxs(n.Fragment,{children:[n.jsx("h2",{style:{textAlign:"center",marginBottom:"2rem",fontSize:s.fontSizes.h2},children:"Pick up where you left"}),n.jsx(ii,{style:{marginBottom:"3rem"},children:A.map(S=>n.jsxs(si,{onClick:()=>k(S.id),"aria-label":`Load ${S.name} configuration`,"data-testid":`saved-config-${S.name.toLowerCase().replace(/\s+/g,"-")}`,children:[S.previewSvg?n.jsx(Lu,{dangerouslySetInnerHTML:{__html:S.previewSvg}}):n.jsx(Au,{children:n.jsx("span",{className:"material-symbols-outlined",children:"keyboard_off"})}),n.jsx(ai,{children:S.name})]},S.id))})]}),t.length>0&&n.jsxs(n.Fragment,{children:[n.jsx("h2",{style:{textAlign:"center",marginBottom:"2rem",fontSize:s.fontSizes.h2},children:"Or start from an example"}),n.jsx(ii,{children:t.map(S=>n.jsxs(si,{onClick:()=>D(S.value),"aria-label":`Load ${S.label} example`,"data-testid":`example-${S.label.toLowerCase().replace(/\s+/g,"-")}`,children:[n.jsx(Iu,{src:`/images/previews/${S.label.toLowerCase().replace(/[\s()]/g,"_")}.svg`,alt:`${S.label} preview`}),n.jsx(ai,{children:S.label})]},S.label))})]})]})]})},Cs=({versionInfo:e,"data-testid":t})=>{const[o,r]=p.useState(!1),i=p.useRef(null),a=()=>{i.current&&clearTimeout(i.current),r(!0)},c=()=>{i.current=setTimeout(()=>{r(!1)},250)},d=()=>{i.current&&clearTimeout(i.current)},f=()=>{i.current=setTimeout(()=>{r(!1)},250)},l=m=>{m.stopPropagation(),r(g=>!g)};return p.useEffect(()=>{if(!o)return;const m=()=>{r(!1)};return window.addEventListener("click",m),()=>{window.removeEventListener("click",m)}},[o]),p.useEffect(()=>()=>{i.current&&clearTimeout(i.current)},[]),n.jsxs(zu,{onMouseEnter:a,onMouseLeave:c,"data-testid":t,children:[n.jsx(Nu,{onClick:l,"data-testid":t&&`${t}-badge`,"aria-label":"Custom Ergogen version indicator",children:n.jsx("span",{className:"material-symbols-outlined",children:"science"})}),o&&n.jsxs(Ou,{onMouseEnter:d,onMouseLeave:f,onClick:m=>m.stopPropagation(),"data-testid":t&&`${t}-popover`,children:[n.jsx(Mu,{children:"Custom Ergogen Version"}),n.jsx(Wu,{children:"This website is running a custom version of Ergogen for development and preview purposes."}),n.jsxs(Fu,{href:e.url,target:"_blank",rel:"noopener noreferrer","data-testid":t&&`${t}-link`,children:[n.jsx("span",{children:e.label}),n.jsx("span",{className:"material-symbols-outlined open-icon",children:"open_in_new"})]})]})]})},zu=h.span`
  position: relative;
  display: inline-flex;
  align-items: center;
  transform: translateY(-5px);
`,Nu=h.span`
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
`,Ou=h.div`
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
`,Mu=h.div`
  font-size: 12px;
  font-weight: ${s.fontWeights.semiBold};
  color: ${s.colors.white};
`,Wu=h.div`
  font-size: 11px;
  color: ${s.colors.textDark};
  line-height: 1.4;
`,Fu=h.a`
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
`,Uu=Xt`
  0%   { box-shadow: 0 0 0 0   ${s.colors.accent}99; }
  70%  { box-shadow: 0 0 0 6px ${s.colors.accent}00; }
  100% { box-shadow: 0 0 0 0   ${s.colors.accent}00; }
`,Bu=Xt`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,Tu=h.button`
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
  animation: ${Uu} ${e=>e.$isUpdating?"0.6s":"2s"}
    ease-out infinite;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease;

  .material-symbols-outlined {
    font-size: 14px !important;
    ${e=>e.$isUpdating&&Ei`
        animation: ${Bu} 1s linear infinite;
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
`,Gu=({onClick:e,"data-testid":t})=>{const[o,r]=p.useState(!1),i=()=>{r(!0),e()};return n.jsxs(Tu,{onClick:i,disabled:o,$isUpdating:o,"aria-label":o?"Updating version...":"Update available — click to reload and apply","data-testid":t??"update-chip",children:[n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:o?"sync":"update"}),o?"Updating version...":"Update Available"]})},Ku=h.header`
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
`,Hu=h.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-direction: row;
  flex-grow: 1;
  min-width: 0;
  width: 100%;
`,Vu=h.div`
  display: flex;
  align-items: center;
  gap: 10px;
`,Ju=h.div`
  display: flex;
  align-items: center;
  gap: 6px;
`,qu=h.div`
  font-size: ${s.fontSizes.base};
  font-weight: ${s.fontWeights.semiBold};
  color: ${s.colors.white};
  display: flex;
  align-items: center;
  @media (max-width: 639px) {
    display: none;
  }
`,on=h.button`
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
`,Yu=h(on)`
  flex-shrink: 0;
`,Xu=h(on)`
  background-color: ${s.colors.accent};
  border-color: ${s.colors.accent};

  &:hover {
    background-color: ${s.colors.accentDark};
    border-color: ${s.colors.accentDarker};
  }

  @media (max-width: 375px) {
    display: none;
  }
`,Zu=h.span`
  @media (max-width: 510px) {
    display: none;
  }
`,ci=h(on)`
  @media (max-width: 475px) {
    display: none;
  }
`,Qu=h(Li)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,ep=h.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,tp=({onUpdate:e})=>{const t=Se(),o=qn(),r=Ii(),{activeConfigId:i,activeConfigName:a,configs:c,isPreview:d,renameConfig:f,duplicateConfig:l,deleteConfig:m,savePreviewConfig:g}=t||{},[b,v]=p.useState(!1),[y,u]=p.useState(!1),[P,j]=p.useState(""),C=()=>{a&&i&&(j(a),u(!0))},I=z=>{z&&z.stopPropagation(),!(f&&i&&P.trim()&&!f(i,P.trim()))&&u(!1)},R=z=>{z&&z.stopPropagation(),u(!1)},N=z=>{z.key==="Enter"?I():z.key==="Escape"&&u(!1)},E=z=>{z.stopPropagation(),l&&i&&l(i)},L=z=>{z.stopPropagation(),i&&a&&m&&window.confirm(`Are you sure you want to delete "${a}"?`)&&(m(i),(c&&c.length<=1||i)&&o("/new"))},O=()=>{t==null||t.setShowSettings(!(t!=null&&t.showSettings))},F=()=>{t==null||t.setShowSettings(!1),t==null||t.selectConfig(null),o("/new")},D=Fn(t),k=()=>{var z,M,K;!(t!=null&&t.results)||!D||t!=null&&t.isGenerating||t!=null&&t.isJscadConverting||(G("archive_single_downloaded",{has_injections:!!((z=t.injectionInput)!=null&&z.length),injections_count:((M=t.injectionInput)==null?void 0:M.length)||0,stored_configs_count:((K=t.configs)==null?void 0:K.length)||0,source:"header"}),_s(t.results,D,t.injectionInput,t.debug,t.stlPreview))},x=()=>{var z,M;!t||!D||(G("share_button_clicked",{has_injections:!!((z=t.injectionInput)!=null&&z.length),injections_count:((M=t.injectionInput)==null?void 0:M.length)||0,source:"header"}),v(!0))},A=()=>{t==null||t.setShowSideNav(!(t!=null&&t.showSideNav))},B=p.useMemo(()=>Zn("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935"),[]);return n.jsxs(n.Fragment,{children:[b&&n.jsx(ys,{config:D,injections:(t==null?void 0:t.injectionInput)||[],onClose:()=>v(!1),"data-testid":"share-dialog"}),n.jsxs(Ku,{children:[n.jsxs(Hu,{children:[n.jsx(Yu,{onClick:A,"aria-label":t!=null&&t.showSideNav?"Hide navigation panel":"Show navigation panel","data-testid":"side-nav-toggle-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"side_navigation"})}),n.jsxs(Ju,{children:[n.jsx(Qu,{to:"/","aria-label":"Go to home page","data-testid":"logo-button",children:n.jsx(ep,{src:"/ergogen.png",alt:"Ergogen logo"})}),n.jsxs(qu,{children:["Ergogen",B.isCustom&&n.jsx(Cs,{versionInfo:B,"data-testid":"header-dev-chip"})]})]}),a&&n.jsxs(n.Fragment,{children:[n.jsx(op,{children:"/"}),n.jsxs(np,{"data-testid":"header-active-config-name",$isEditing:y,onClick:!y&&!d?C:void 0,children:[d&&n.jsx(ip,{"data-testid":"header-shared-icon",children:n.jsx("span",{className:"material-symbols-outlined",children:"link"})}),y?n.jsxs(n.Fragment,{children:[n.jsx(rp,{type:"text",value:P,onChange:z=>j(z.target.value),onBlur:I,onKeyDown:N,autoFocus:!0,"data-testid":"header-config-name-input","aria-label":"Edit configuration name"}),n.jsxs(Pn,{className:"header-actions-always-visible",children:[n.jsx(vt,{onMouseDown:z=>{z.preventDefault()},onClick:I,"aria-label":"Confirm rename","data-testid":"header-confirm-rename-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"check"})}),n.jsx(vt,{onMouseDown:z=>{z.preventDefault()},onClick:R,"aria-label":"Cancel rename","data-testid":"header-cancel-rename-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]})]}):d?n.jsxs(n.Fragment,{children:[n.jsx(di,{"data-testid":"header-config-name-text",children:a}),n.jsx(Pn,{className:"header-actions-always-visible",children:n.jsx(vt,{onClick:z=>{z.stopPropagation(),g==null||g()},"aria-label":"Save preview configuration","data-testid":"header-save-preview-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"save"})})})]}):n.jsxs(n.Fragment,{children:[n.jsx(di,{title:"Click to rename","data-testid":"header-config-name-text",children:a}),n.jsxs(Pn,{className:"header-actions-hover",children:[n.jsx(vt,{onClick:C,"aria-label":"Rename configuration","data-testid":"header-rename-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),n.jsx(li,{onClick:E,"aria-label":"Duplicate configuration","data-testid":"header-duplicate-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"content_copy"})}),n.jsx(li,{onClick:L,"aria-label":"Delete configuration","data-testid":"header-delete-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"delete"})})]})]})]})]})]}),n.jsxs(Vu,{children:[e&&n.jsx(Gu,{onClick:e,"data-testid":"header-update-chip"}),r.pathname==="/"&&n.jsxs(n.Fragment,{children:[n.jsxs(Xu,{onClick:F,"aria-label":"Start new configuration","data-testid":"new-config-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"add_2"}),n.jsx(Zu,{children:"New"})]}),n.jsx(ci,{onClick:k,disabled:(t==null?void 0:t.isGenerating)||(t==null?void 0:t.isJscadConverting),"aria-label":"Download archive of all generated files","data-testid":"header-download-outputs-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"archive"})}),n.jsx(ci,{onClick:x,disabled:!(t!=null&&t.configInput),"aria-label":"Share configuration","data-testid":"header-share-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"share"})})]}),r.pathname!=="/new"&&n.jsx(on,{onClick:O,"aria-label":t!=null&&t.showSettings?"Hide settings panel":"Show settings panel","data-testid":"settings-button",children:n.jsx("span",{className:"material-symbols-outlined",children:t!=null&&t.showSettings?"keyboard_alt":"settings"})})]})]})]})},np=h.div`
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
`,Pn=h.div`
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
`,vt=h.button`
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
`,li=h(vt)`
  @media (max-width: 767px) {
    display: none;
  }
`,op=h.span`
  color: ${s.colors.textDark};
  font-size: ${s.fontSizes.sm};
  font-weight: ${s.fontWeights.semiBold};
  user-select: none;
  @media (max-width: 639px) {
    display: none;
  }
`,di=h.span`
  font-size: ${s.fontSizes.bodySmall};
  font-weight: ${s.fontWeights.semiBold};
  color: ${s.colors.text};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  user-select: none;
`,rp=h.input`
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
`,ip=h.div`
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
`,sp=Xt`
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(400%);
  }
`,ap=h.div`
  position: fixed;
  top: 45px;
  left: 0;
  right: 0;
  width: 100%;
  height: 3px;
  background-color: transparent;
  overflow: hidden;
  z-index: 1000;
`,cp=h.div`
  height: 100%;
  width: 25%;
  background-color: ${s.colors.accent};
  animation: ${sp} 1.5s ease-in-out infinite;
`,lp=({visible:e,"data-testid":t})=>e?n.jsx(ap,{role:"progressbar","aria-label":"Loading","data-testid":t,children:n.jsx(cp,{})}):null,Ft={info:{background:s.colors.info,text:s.colors.infoDark},warning:{background:s.colors.warning,text:s.colors.warningDark},error:{background:s.colors.error,text:s.colors.errorDark},success:{background:s.colors.success,text:s.colors.successDark}},bt=h.span.attrs({className:"material-symbols-outlined"})`
  font-size: ${s.fontSizes.iconLarge};
  margin-right: 1rem;
`,wt=h.div`
  display: flex;
  align-items: center;
  min-width: 0;
`,_t=h.p`
  margin: 0;
  overflow-wrap: anywhere;

  /* A long message scrolls inside its banner, so the close button of every
     banner stays in view on a phone. */
  @media (max-width: 639px) {
    max-height: 8rem;
    overflow-y: auto;
  }
`,dp=h(_t)`
  white-space: pre-line;
`,xt=h.div`
  flex-shrink: 0;
  padding: 1rem 1.5rem;
  border-radius: 4px;
  display: flex;
  align-items: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  color: ${({$type:e})=>Ft[e].text};
  background-color: ${({$type:e})=>Ft[e].background};
  border: 1px solid ${({$type:e})=>Ft[e].text};

  .material-symbols-outlined {
    color: ${({$type:e})=>Ft[e].text};
  }
`,up=h.div`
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
`,yt=h.button`
  background: none;
  border: none;
  color: inherit;
  font-size: ${s.fontSizes.h3};
  cursor: pointer;
  padding: 0;
  line-height: 1;
  margin-left: auto;
  padding-left: 1rem;
`,pp=()=>{const e=Se();if(!e)return null;const{error:t,deprecationWarning:o,skippedWarning:r,routingWarning:i,info:a,clearError:c,clearWarning:d,clearSkippedWarning:f,clearRoutingWarning:l,clearInfo:m}=e;return n.jsxs(up,{"data-testid":"banners-container",children:[a&&n.jsxs(xt,{$type:"info","data-testid":"info-banner",children:[n.jsxs(wt,{children:[n.jsx(bt,{children:"info"}),n.jsx(_t,{children:a})]}),n.jsx(yt,{onClick:m,"aria-label":"Close info message","data-testid":"close-info-banner",children:"×"})]}),o&&n.jsxs(xt,{$type:"warning","data-testid":"warning-banner",children:[n.jsxs(wt,{children:[n.jsx(bt,{children:"warning"}),n.jsx(_t,{children:o})]}),n.jsx(yt,{onClick:d,"aria-label":"Close warning message","data-testid":"close-warning-banner",children:"×"})]}),r&&n.jsxs(xt,{$type:"warning","data-testid":"skipped-injections-banner",children:[n.jsxs(wt,{children:[n.jsx(bt,{children:"warning"}),n.jsx(_t,{children:r})]}),n.jsx(yt,{onClick:f,"aria-label":"Close feature warning message","data-testid":"close-skipped-banner",children:"×"})]}),i&&n.jsxs(xt,{$type:"warning",role:"status",children:[n.jsxs(wt,{children:[n.jsx(bt,{children:"warning"}),n.jsx(dp,{children:i})]}),n.jsx(yt,{type:"button",onClick:l,"aria-label":"Close autorouting message",children:"×"})]}),t&&n.jsxs(xt,{$type:"error","data-testid":"error-banner",children:[n.jsxs(wt,{children:[n.jsx(bt,{children:"error"}),n.jsx(_t,{children:t})]}),n.jsx(yt,{onClick:c,"aria-label":"Close error message","data-testid":"close-error-banner",children:"×"})]})]})},fp=()=>n.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",fill:"currentColor",className:"bi bi-discord",viewBox:"0 0 16 16",children:n.jsx("path",{d:"M13.545 2.907a13.2 13.2 0 0 0-3.257-1.011.05.05 0 0 0-.052.025c-.141.25-.297.577-.406.833a12.2 12.2 0 0 0-3.658 0 8 8 0 0 0-.412-.833.05.05 0 0 0-.052-.025c-1.125.194-2.22.534-3.257 1.011a.04.04 0 0 0-.021.018C.356 6.024-.213 9.047.066 12.032q.003.022.021.037a13.3 13.3 0 0 0 3.995 2.02.05.05 0 0 0 .056-.019q.463-.63.818-1.329a.05.05 0 0 0-.01-.059l-.018-.011a9 9 0 0 1-1.248-.595.05.05 0 0 1-.02-.066l.015-.019q.127-.095.248-.195a.05.05 0 0 1 .051-.007c2.619 1.196 5.454 1.196 8.041 0a.05.05 0 0 1 .053.007q.121.1.248.195a.05.05 0 0 1-.004.085 8 8 0 0 1-1.249.594.05.05 0 0 0-.03.03.05.05 0 0 0 .003.041c.24.465.515.909.817 1.329a.05.05 0 0 0 .056.019 13.2 13.2 0 0 0 4.001-2.02.05.05 0 0 0 .021-.037c.334-3.451-.559-6.449-2.366-9.106a.03.03 0 0 0-.02-.019m-8.198 7.307c-.789 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.45.73 1.438 1.613 0 .888-.637 1.612-1.438 1.612m5.316 0c-.788 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.451.73 1.438 1.613 0 .888-.631 1.612-1.438 1.612"})}),ui=({label:e,version:t,url:o,isCustom:r=!1,"data-testid":i,devBadgeTestId:a})=>{const c=()=>{window.open(o,"_blank","noopener,noreferrer")};return n.jsxs(hp,{onClick:c,$hasDevBadge:r,"aria-label":`View ${e==="Ergogen"?"Ergogen":`Ergogen ${e}`} ${t} on GitHub`,"data-testid":i,children:[n.jsx(Vn,{}),n.jsxs(gp,{children:[n.jsx(mp,{children:e}),n.jsx(bp,{$isCustom:r,children:t})]}),r&&n.jsx(wp,{"data-testid":a,children:n.jsx(xp,{children:"DEV"})})]})},hp=h.button`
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
`,gp=h.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  line-height: 1.1;
  min-width: 0;
`,mp=h.span`
  font-size: 10px;
  font-weight: ${s.fontWeights.bold};
  color: ${s.colors.white};
  white-space: nowrap;
`,bp=h.span`
  font-size: 8px;
  color: ${e=>e.$isCustom?s.colors.accent:s.colors.textDark};
  white-space: nowrap;
`,wp=h.div`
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
`,xp=h.span`
  font-size: 8px;
  font-weight: ${s.fontWeights.bold};
  color: ${s.colors.accent};
  transform: rotate(-90deg);
  white-space: nowrap;
  line-height: 1;
`,yp=({isOpen:e,onClose:t,"data-testid":o})=>{const r=p.useRef(e),[i,a]=p.useState(e),[c,d]=p.useState(360),f=p.useRef(!1),l=p.useRef(0),m=p.useRef(360),g=Se(),b=qn(),v=Zt.version,{configs:y,activeConfigId:u,selectConfig:P,renameConfig:j,duplicateConfig:C,deleteConfig:I,setIsBulkDownloadOpen:R}=g||{},[N,E]=p.useState(""),[L,O]=p.useState(null),[F,D]=p.useState(""),k=p.useMemo(()=>{if(!y)return[];let U=y;if(N.trim()){const J=N.toLowerCase().split(/\s+/).filter(Boolean);J.length>0&&(U=y.filter(te=>{const q=te.name.toLowerCase();return J.some(re=>q.includes(re))}))}return[...U].sort((J,te)=>{const q=J.updatedAt?new Date(J.updatedAt).getTime():0,re=te.updatedAt?new Date(te.updatedAt).getTime():0;if(q!==re)return re-q;const S=J.createdAt?new Date(J.createdAt).getTime():0,Y=te.createdAt?new Date(te.createdAt).getTime():0;return S!==Y?Y-S:J.name.localeCompare(te.name)})},[y,N]),x=()=>{P&&P(null),b("/new"),t()},A=()=>{G("bulk_download_dialog_opened",{stored_configs_count:(y==null?void 0:y.length)||0}),R&&R(!0),t()},B=U=>{P&&(P(U),b("/"),t())},z=(U,J)=>{O(U),D(J)},M=U=>{j&&F.trim()&&!j(U,F.trim())||O(null)},K=U=>{C&&C(U)},X=(U,J)=>{if(window.confirm(`Are you sure you want to delete "${J}"?`)&&I){I(U);const te=u===U,q=y&&y.length<=1;(te||q)&&(b("/new"),t())}};p.useEffect(()=>{const U=r.current;e&&!U?a(!0):!e&&U&&a(!1),e||O(null),r.current=e},[e]),p.useEffect(()=>{if(!N.trim())return;const U=setTimeout(()=>{G("search_performed",{query_length:N.trim().length})},1e3);return()=>clearTimeout(U)},[N]),p.useEffect(()=>{const U=re=>{if(!f.current)return;const S=re.clientX-l.current,Y=m.current+S,ne=Math.min(600,window.innerWidth*.9),ie=Math.max(360,Math.min(Y,ne));d(ie)},J=()=>{f.current&&(f.current=!1,document.body.style.cursor="",document.body.style.userSelect="")},te=re=>{if(!f.current)return;re.preventDefault();const Y=re.touches[0].clientX-l.current,ne=m.current+Y,ie=Math.min(600,window.innerWidth*.9),oe=Math.max(360,Math.min(ne,ie));d(oe)},q=()=>{f.current&&(f.current=!1,document.body.style.cursor="",document.body.style.userSelect="")};return window.addEventListener("mousemove",U),window.addEventListener("mouseup",J),window.addEventListener("touchmove",te,{passive:!1}),window.addEventListener("touchend",q),()=>{window.removeEventListener("mousemove",U),window.removeEventListener("mouseup",J),window.removeEventListener("touchmove",te),window.removeEventListener("touchend",q)}},[]);const W=U=>{U.preventDefault(),U.stopPropagation(),f.current=!0,m.current=c,"touches"in U?l.current=U.touches[0].clientX:l.current=U.clientX,document.body.style.cursor="col-resize",document.body.style.userSelect="none"};p.useEffect(()=>{if(!e)return;const U=J=>{J.key==="Escape"&&t()};return window.addEventListener("keydown",U),()=>{window.removeEventListener("keydown",U)}},[e,t]);const V=p.useMemo(()=>Zn("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935"),[]);return p.useEffect(()=>(e?document.body.style.overflow="hidden":document.body.style.overflow="",()=>{document.body.style.overflow=""}),[e]),n.jsxs(n.Fragment,{children:[n.jsx(kp,{"data-testid":o,onClick:t,$isOpen:e,$isOpening:i}),n.jsxs(vp,{"data-testid":o&&`${o}-panel`,$isOpen:e,$isOpening:i,$width:c,onClick:U=>U.stopPropagation(),children:[n.jsx(Vp,{onMouseDown:W,onTouchStart:W,"data-testid":o&&`${o}-resize-handle`}),n.jsxs(_p,{children:[n.jsxs(jp,{children:[n.jsx($p,{to:"/",onClick:t,"aria-label":"Go to home page","data-testid":"side-nav-logo-button",children:n.jsx(Cp,{src:"/ergogen.png",alt:"Ergogen logo"})}),n.jsxs(Sp,{onClick:t,children:["Ergogen",V.isCustom&&n.jsx(Cs,{versionInfo:V,"data-testid":"sidebar-dev-chip"})]})]}),n.jsx(Ep,{onClick:t,"data-testid":o&&`${o}-close`,"aria-label":"Close navigation panel",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),n.jsxs(Pp,{children:[n.jsxs(Rp,{children:[n.jsxs(Ip,{onClick:x,"aria-label":"New","data-testid":"side-nav-new-config-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"add"}),n.jsx("span",{children:"New"})]}),y&&y.length>0&&n.jsxs(Lp,{onClick:A,"aria-label":"Download All","data-testid":"side-nav-download-all-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"download"}),n.jsx("span",{children:"Download All"})]})]}),n.jsxs(Ap,{children:[n.jsx("span",{className:"material-symbols-outlined search-icon",children:"search"}),n.jsx(Dp,{type:"text",placeholder:"Search configurations...",value:N,onChange:U=>E(U.target.value),"aria-label":"Search configurations"}),N&&n.jsx(zp,{onClick:()=>E(""),children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),n.jsxs(Np,{children:[n.jsx("span",{children:"Saved Configurations"}),n.jsx(Op,{children:k.length})]}),n.jsxs(Mp,{children:[k.map(U=>{const J=U.id===u,te=L===U.id;return n.jsx(Wp,{$isActive:J,"data-testid":`config-item-${U.id}`,children:te?n.jsxs(Bp,{onSubmit:q=>{q.preventDefault(),M(U.id)},children:[n.jsx(Tp,{type:"text",value:F,onChange:q=>D(q.target.value),autoFocus:!0,"aria-label":"Rename input"}),n.jsx(pi,{type:"submit","aria-label":"Save name",children:n.jsx("span",{className:"material-symbols-outlined",children:"check"})}),n.jsx(pi,{type:"button",onClick:()=>O(null),"aria-label":"Cancel rename",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}):n.jsxs(n.Fragment,{children:[n.jsxs(Fp,{onClick:()=>B(U.id),$isActive:J,title:U.name,children:[n.jsx("span",{className:"material-symbols-outlined",children:"description"}),n.jsx("span",{className:"config-title-text",children:U.name})]}),n.jsxs(Up,{$isActive:J,children:[n.jsx(Rn,{onClick:()=>z(U.id,U.name),"aria-label":`Rename configuration ${U.name}`,children:n.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),n.jsx(Rn,{onClick:()=>K(U.id),"aria-label":`Duplicate configuration ${U.name}`,children:n.jsx("span",{className:"material-symbols-outlined",children:"content_copy"})}),n.jsx(Rn,{onClick:()=>X(U.id,U.name),"aria-label":`Delete configuration ${U.name}`,children:n.jsx("span",{className:"material-symbols-outlined",children:"delete"})})]})]})},U.id)}),k.length===0&&n.jsx(Gp,{children:"No configurations found"})]})]}),n.jsx(Kp,{children:n.jsxs(Hp,{children:[n.jsxs(fi,{onClick:()=>{window.open("https://docs.ergogen.xyz/","_blank","noopener,noreferrer")},"aria-label":"Open documentation","data-testid":"side-nav-docs-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"description"}),n.jsx("span",{children:"Docs"})]}),n.jsx(fi,{onClick:()=>{window.open("https://discord.ergogen.xyz","_blank","noopener,noreferrer")},"aria-label":"Join the Discord community","data-testid":"side-nav-discord-button",children:n.jsx(fp,{})}),n.jsx(ui,{label:"Web UI",version:v,url:"https://github.com/ceoloide/ergogen-gui","data-testid":"side-nav-gui-version-button"}),n.jsx(ui,{label:"Ergogen",version:V.displayText,url:V.url,isCustom:V.isCustom,"data-testid":"side-nav-ergogen-version-button",devBadgeTestId:"side-nav-ergogen-dev-badge"})]})})]})]})},kp=h.div`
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
`,vp=h.div`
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
`,_p=h.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1rem;
  height: 3em;
  flex-shrink: 0;
  position: relative;
  z-index: 10;
`,jp=h.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1;
  min-width: 0;
`,$p=h(Li)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,Cp=h.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,Sp=h.div`
  font-size: ${s.fontSizes.base};
  font-weight: ${s.fontWeights.semiBold};
  color: ${s.colors.white};
  cursor: pointer;
  display: flex;
  align-items: center;
`,Ep=h.button`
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
`,Pp=h.div`
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
`,Rp=h.div`
  display: flex;
  gap: 10px;
  margin-bottom: 1rem;
  flex-shrink: 0;
`,Ip=h.button`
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
`,Lp=h.button`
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
`,Ap=h.div`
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
`,Dp=h.input`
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
`,zp=h.button`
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
`,Np=h.div`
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
`,Op=h.span`
  background-color: ${s.colors.border};
  color: ${s.colors.white};
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 10px;
  font-weight: ${s.fontWeights.semiBold};
`,Mp=h.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow-y: auto;
  flex: 1;
`,Wp=h.div`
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
`,Fp=h.button`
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
`,Up=h.div.attrs({className:"item-actions-hover"})`
  display: flex;
  gap: 4px;
  opacity: ${e=>e.$isActive?1:0};
  transition: opacity 0.15s ease-in-out;

  @media (max-width: 1023px) {
    opacity: 1;
  }
`,Rn=h.button`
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
`,Bp=h.form`
  display: flex;
  align-items: center;
  gap: 4px;
  width: 100%;
  height: 100%;
`,Tp=h.input`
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
`,pi=h.button`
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
`,Gp=h.div`
  text-align: center;
  color: ${s.colors.textDark};
  font-size: ${s.fontSizes.bodySmall};
  margin-top: 2rem;
  font-style: italic;
`,Kp=h.div`
  padding: 8px 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
`,Hp=h.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  width: 100%;
`,fi=h.button`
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
`,Vp=h.div`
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
`,Ss=3e4,Jp=e=>{try{const t=JSON.parse(e);if(t&&typeof t=="object")return t}catch{try{const t=be.load(e);if(t&&typeof t=="object")return t}catch{return e}}return e},qp=(e,t,o,r,i,a)=>new Promise((c,d)=>{if(i()){d(new Error("Aborted"));return}const f=Xn();if(!f){d(new Error("Failed to create Ergogen worker"));return}r.add(f);let l=!1;const m=()=>{l||(l=!0,g(),d(new Error("Aborted")))},g=()=>{clearTimeout(b),a==null||a.removeEventListener("abort",m),f.terminate(),r.delete(f)};a==null||a.addEventListener("abort",m,{once:!0});const b=setTimeout(()=>{l||(l=!0,g(),d(new Error("Compilation timed out")))},Ss);f.onmessage=y=>{if(l)return;const u=y.data;u.type==="error"?(l=!0,g(),d(new Error(u.error))):u.type==="success"&&(l=!0,g(),c(u.results))},f.onerror=y=>{l||(l=!0,g(),d(y))};const v={type:"generate",inputConfig:Jp(e),injectionInput:t,requestId:`export-compile-${Date.now()}`,options:{debug:o}};f.postMessage(v)}),Yp=(e,t,o,r)=>new Promise(i=>{if(o()||!e.cases||Object.keys(e.cases).length===0){i(e);return}const a=zi();if(!a){i(e);return}t.add(a);let c=!1;const d=()=>{c||(c=!0,f(),i(e))},f=()=>{clearTimeout(l),r==null||r.removeEventListener("abort",d),a.terminate(),t.delete(a)};r==null||r.addEventListener("abort",d,{once:!0});const l=setTimeout(()=>{c||(c=!0,f(),i(e))},Ss);a.onmessage=m=>{if(c)return;const g=m.data;g.type==="success"?(c=!0,f(),i(g.results)):g.type==="error"&&(c=!0,f(),i(e))},a.onerror=()=>{c||(c=!0,f(),i(e))},a.postMessage({type:"batch_jscad_to_stl",results:e,configVersion:0})}),Xp=async(e,t,o,r,i)=>{const a=to(o),c={...t},d=[];for(const[f,l]of Object.entries(e)){if(i())break;const m=Object.values(c).find(b=>b.sourceName===f);if(m&&ss(m,e,a)==="fresh"||!ns(f,c,l))continue;const g=rs(f,Object.keys(e),c,{});try{const b=await r(l);if(b.pcb===l)continue;c[g]={sourceName:f,routedName:g,pcb:b.pcb,dsn:b.dsn,ses:b.ses,sourcePcb:l,settingsKey:a,status:b.status,unrouted:b.unrouted,stoppedBy:b.stoppedBy,durationMs:b.durationMs}}catch(b){if(i())break;if(b instanceof Ce&&b.reason==="no_nets")continue;d.push({routedName:g,message:b instanceof Error?b.message:String(b)})}}return{entries:c,failures:d}},Zp=async(e,t,o,r,i,a,c,d={})=>{var D,k;const f=new Yn,l=new Set,m=()=>{var x;return c()||((x=d.signal)==null?void 0:x.aborted)===!0};if(i){for(let x=0;x<e.length;x++){if(m())return;const A=e[x];a(x,e.length,A.name);const B=Xr(l,A.name);f.file(`${B}.yaml`,A.config)}if(t&&t.length>0){if(m())return;Gn(f,t)}return m()?void 0:(a(e.length,e.length,"Creating ZIP..."),await Kn(f,"ergogen-config-all"),{succeededCount:e.length,failedCount:0})}const g=ds(t),b=e.map(x=>({configRecord:x,folderName:Xr(l,x.name)})),v=new Set,y=new AbortController,u=()=>y.abort();(D=d.signal)==null||D.addEventListener("abort",u,{once:!0});const P=Bt(d.settings);let j,C=Promise.resolve();const I=x=>{const A=C.then(()=>{if(m())throw new Error("Aborted");return j??(j=Qi()),j.routePcb(x,{settings:P,signal:y.signal})});return C=A.catch(()=>{}),A},R=new Set;let N=0,E=0,L=0;const O=Math.min(4,navigator.hardwareConcurrency||2),F=async({configRecord:x,folderName:A})=>{var z,M;if(m())return;R.add(x.name),a(N,e.length,Array.from(R).join(", "));const B=f.folder(A);if(!B){R.delete(x.name),N++,a(N,e.length,Array.from(R).join(", "));return}try{const K=await qp(x.config,g,o,v,m,y.signal);let X=K;if(r&&K.cases&&Object.keys(K.cases).length>0&&(X=await Yp(K,v,m,y.signal)),m())return;const W=x.id!==void 0&&((z=d.existingRoutedByConfigId)==null?void 0:z[x.id])||{},{entries:V,failures:U}=d.autorouteUnrouted?await Xp(X.pcbs??{},W,P,I,m):{entries:W,failures:[]};if(m())return;B.file("config.yaml",x.config);const J=B.folder("outputs");if(J){vs(J,x.config,is(X,V).results??X,o,r);for(const{routedName:te,message:q}of U)(M=J.folder("pcbs"))==null||M.file(`${te}.error.txt`,`Autorouting failed: ${q}`)}t&&t.length>0&&Gn(B,t),E++}catch(K){if(m())return;L++,console.error(`Failed to compile config ${x.name}:`,K),B.file("config.yaml",x.config),B.file("error.txt",`Compilation failed: ${K instanceof Error?K.message:String(K)}`)}finally{R.delete(x.name),N++,m()||a(N,e.length,Array.from(R).join(", "))}};try{const x=[...b],A=[],B=async()=>{if(m()||x.length===0)return;const z=x.shift();await F(z),await B()};for(let z=0;z<Math.min(O,x.length);z++)A.push(B());if(await Promise.all(A),m()){v.forEach(z=>z.terminate()),v.clear();return}return a(e.length,e.length,"Creating ZIP..."),await Kn(f,"ergogen-export-all"),{succeededCount:E,failedCount:L}}finally{u(),(k=d.signal)==null||k.removeEventListener("abort",u),v.forEach(x=>x.terminate()),v.clear()}},Qp=({isOpen:e,configs:t,injections:o,debug:r=!1,stlPreview:i,onClose:a,autorouting:c=!1,isPreview:d=!1,activeConfigId:f,routedPcbs:l,autoroutingSettings:m,"data-testid":g})=>{const[b,v]=p.useState(new Set),[y,u]=p.useState(!0),[P,j]=p.useState(!1),[C,I]=p.useState(!1),[R,N]=p.useState(0),[E,L]=p.useState(""),O=p.useRef(!1),F=p.useRef(null),D=p.useRef(t);if(D.current=t,p.useEffect(()=>(e&&(v(new Set(D.current.map(M=>M.id))),I(!1),N(0),L(""),O.current=!1),()=>{var M;O.current=!0,(M=F.current)==null||M.abort()}),[e]),!e)return null;const k=M=>{v(M?new Set(t.map(K=>K.id)):new Set)},x=(M,K)=>{const X=new Set(b);K?X.add(M):X.delete(M),v(X)},A=async()=>{if(b.size===0)return;I(!0),N(0),L(""),O.current=!1;const M=new AbortController;F.current=M;const K=t.filter(X=>b.has(X.id));G("bulk_download_started",{selected_configs_count:b.size,only_configs:y});try{const X=c&&!y&&!d?await cs(K.map(({id:V})=>V)):void 0;if(M.signal.aborted)return;X&&f&&b.has(f)&&l&&(X[f]={...X[f],...l});const W=await Zp(K,o,r,i,y,(V,U,J)=>{M.signal.aborted||(N(V),L(J))},()=>O.current,{existingRoutedByConfigId:X,autorouteUnrouted:c&&P,settings:m,signal:M.signal});M.signal.aborted||(W&&W.succeededCount===0&&W.failedCount>0?G("bulk_download_failed",{selected_configs_count:b.size,failed_configs_count:W.failedCount,only_configs:y,failure_reason:"all_configs_failed"}):W&&W.failedCount>0?G("bulk_download_partial",{selected_configs_count:b.size,failed_configs_count:W.failedCount,only_configs:y}):G("bulk_download_completed",{selected_configs_count:b.size,only_configs:y}))}catch(X){M.signal.aborted||(console.error("Error during bulk download:",X),G("bulk_download_failed",{selected_configs_count:b.size,only_configs:y,failure_reason:"export_threw",...X instanceof Ni?{error_code:X.code}:{}}))}finally{M.signal.aborted||a()}},B=()=>{var M;C&&!O.current&&G("bulk_download_cancelled",{selected_configs_count:b.size,completed_configs_count:R,only_configs:y}),O.current=!0,(M=F.current)==null||M.abort(),a()},z=b.size>0?R/b.size*100:0;return n.jsx(ef,{"data-testid":g,children:n.jsxs(tf,{"data-testid":g&&`${g}-box`,children:[n.jsx(nf,{children:"Download Configurations"}),C?n.jsxs(n.Fragment,{children:[n.jsxs(uf,{children:[n.jsx(pf,{children:n.jsx(ff,{style:{width:`${z}%`}})}),n.jsxs(hf,{children:[n.jsx(gf,{children:E?E.includes(", ")?n.jsxs("div",{children:["Generating:",n.jsx(mf,{children:E.split(", ").map(M=>n.jsx("li",{children:M},M))})]}):n.jsxs(vi,{children:["Generating ",E]}):n.jsx(vi,{children:"Preparing..."})}),n.jsxs(bf,{children:[R," / ",b.size]})]})]}),n.jsx(ki,{children:n.jsx(wf,{onClick:B,size:"medium",children:"Cancel"})})]}):n.jsxs(n.Fragment,{children:[n.jsx(rf,{children:t.map(M=>{const K=b.has(M.id);return n.jsx(sf,{children:n.jsxs(Es,{htmlFor:`bulk-check-${M.id}`,children:[n.jsx(cf,{id:`bulk-check-${M.id}`,checked:K,onChange:X=>x(M.id,X.target.checked)}),n.jsx(lf,{$checked:K}),n.jsx(af,{children:M.name})]})},M.id)})}),n.jsxs(of,{children:[n.jsx(hi,{onClick:()=>k(!0),children:"Select All"}),n.jsx(hi,{onClick:()=>k(!1),children:"Deselect All"})]}),n.jsxs(gi,{children:[n.jsx(mi,{children:"Only download configs"}),n.jsxs(bi,{$checked:y,htmlFor:"only-configs-switch",children:[n.jsx(wi,{type:"checkbox",id:"only-configs-switch",checked:y,onChange:M=>u(M.target.checked)}),n.jsx(xi,{$checked:y}),n.jsx(yi,{$checked:y})]})]}),c&&!y&&n.jsxs(gi,{children:[n.jsx(mi,{id:"autoroute-pcbs-label",children:"Autoroute PCBs"}),n.jsxs(bi,{$checked:P,htmlFor:"autoroute-pcbs-switch",children:[n.jsx(wi,{type:"checkbox",role:"switch",id:"autoroute-pcbs-switch","aria-labelledby":"autoroute-pcbs-label",checked:P,onChange:M=>j(M.target.checked)}),n.jsx(xi,{$checked:P}),n.jsx(yi,{$checked:P})]})]}),!y&&n.jsxs(df,{children:[n.jsx("span",{className:"material-symbols-outlined",children:"warning"}),n.jsxs("span",{children:["Warning: Exporting generated outputs for multiple configurations may take a long time depending on the number of selected configurations, their complexity, and CPU speed.",c&&P&&" Autorouting can take several minutes per board."]})]}),n.jsxs(ki,{children:[n.jsx(Ps,{onClick:B,size:"medium",children:"Cancel"}),n.jsxs(ge,{onClick:A,disabled:b.size===0,size:"medium",children:["Download (",b.size,")"]})]})]})]})})},ef=h.div`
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
`,tf=h.div`
  background-color: ${s.colors.backgroundLight};
  border: 1px solid ${s.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,nf=h.h2`
  margin: 0 0 1rem 0;
  font-size: ${s.fontSizes.h3};
  color: ${s.colors.text};
`,of=h.div`
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 1.5rem;
`,hi=h.button`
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
`,rf=h.div`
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
`,sf=h.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,af=h.span`
  color: ${s.colors.text};
  font-size: 13px;
  user-select: none;
`,Es=h.label`
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  width: 100%;
  padding: 4px 0;
`,cf=h.input.attrs({type:"checkbox"})`
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;
`,lf=h.div`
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

  ${Es}:hover & {
    border-color: ${s.colors.accent};
  }
`,gi=h.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  margin-bottom: 1rem;
`,mi=h.span`
  color: ${s.colors.text};
  font-size: ${s.fontSizes.base};
  user-select: none;
`,bi=h.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: pointer;
`,wi=h.input`
  opacity: 0;
  width: 0;
  height: 0;
`,xi=h.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?s.colors.accent:s.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,yi=h.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?"18px":"2px"};
  width: 16px;
  height: 16px;
  background-color: ${s.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,df=h.div`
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
`,ki=h.div`
  display: flex;
  gap: 0.75rem;
  justify-content: flex-end;
  margin-top: auto;
`,uf=h.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 1.5rem;
`,pf=h.div`
  background-color: ${s.colors.border};
  height: 8px;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 8px;
  width: 100%;
`,ff=h.div`
  background-color: ${s.colors.accent};
  height: 100%;
  transition: width 0.15s ease-out;
`,hf=h.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
`,gf=h.div`
  color: ${s.colors.text};
  max-width: 80%;
`,vi=h.span`
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,mf=h.ul`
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
`,bf=h.span`
  color: ${s.colors.textDark};
  font-weight: ${s.fontWeights.semiBold};
`,Ps=h(ge)`
  background-color: ${s.colors.backgroundLighter};
  color: ${s.colors.textDark};

  &:hover {
    background-color: ${s.colors.buttonHover};
  }
`,wf=h(Ps)`
  width: 100%;
`;function xf(){return!!(window.location.hostname==="localhost"||window.location.hostname==="[::1]"||window.location.hostname.match(/^127(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}$/))}function yf(e,t,o){e.addEventListener("statechange",()=>{var r,i;e.state==="installed"&&(navigator.serviceWorker.controller?(console.log("[SW] New content is available. Will be used when all existing tabs are closed or you reload."),(r=o==null?void 0:o.onUpdate)==null||r.call(o,t)):(console.log("[SW] Content is cached for offline use."),(i=o==null?void 0:o.onSuccess)==null||i.call(o,t)))})}async function Rs(e,t){var o;try{const r=await navigator.serviceWorker.register(e);let i=null;const a=c=>{c===null||c===i||(i=c,yf(c,r,t))};r.addEventListener("updatefound",()=>a(r.installing)),r.waiting&&navigator.serviceWorker.controller?(o=t==null?void 0:t.onUpdate)==null||o.call(t,r):a(r.installing)}catch(r){console.error("[SW] Error during service worker registration:",r)}}async function kf(e,t){try{const o=await fetch(e,{headers:{"Service-Worker":"script"}}),r=o.headers.get("content-type");o.status===404||r!==null&&r.indexOf("javascript")===-1?(await(await navigator.serviceWorker.ready).unregister(),window.location.reload()):await Rs(e,t)}catch{console.log("[SW] No internet connection found. App is running in offline mode.")}}function vf(e){!("serviceWorker"in navigator)||new URL("/",window.location.href).origin!==window.location.origin||window.addEventListener("load",()=>{const o="/service-worker.js";xf()?(kf(o,e),navigator.serviceWorker.ready.then(()=>{console.log("[SW] This web app is being served cache-first by a service worker. See https://cra.link/PWA for more details.")})):Rs(o,e)})}const _f=({report:e,onAccept:t,onCancel:o,"data-testid":r})=>n.jsx(jf,{"data-testid":r,children:n.jsxs($f,{"data-testid":r&&`${r}-box`,children:[n.jsx(Cf,{children:"Version Compatibility Warning"}),n.jsx(Sf,{children:"The shared link was created under a different environment. You may experience compatibility issues."}),n.jsxs(Ef,{children:[e.guiWarning&&n.jsxs(In,{"data-testid":r&&`${r}-gui-warning`,children:[n.jsxs(Ln,{children:["GUI Version Mismatch",n.jsx(An,{"data-testid":"gui-mismatch-badge",children:"Mismatch"})]}),n.jsxs(Dn,{children:["The shared link was created with a newer version of the GUI (",n.jsxs("strong",{children:["v",e.guiWarning.shared]}),") than your current version (",n.jsxs("strong",{children:["v",e.guiWarning.current]}),"). Some interface options or features may not function as expected."]})]}),e.ergogenWarning&&n.jsxs(In,{"data-testid":r&&`${r}-ergogen-warning`,children:[n.jsxs(Ln,{children:["Ergogen Version Mismatch",n.jsx(An,{"data-testid":"ergogen-mismatch-badge",children:"Mismatch"})]}),n.jsxs(Dn,{children:["The shared link was created with a newer version of Ergogen (",n.jsx("strong",{children:e.ergogenWarning.shared}),") than your current version (",n.jsx("strong",{children:e.ergogenWarning.current}),"). Some features or syntax might not be supported."]})]}),e.customErgogenWarning&&n.jsxs(In,{"data-testid":r&&`${r}-custom-ergogen-warning`,children:[n.jsxs(Ln,{children:["Custom Ergogen Version Used",n.jsx(An,{"data-testid":"custom-version-badge",children:"Custom"})]}),n.jsxs(Dn,{children:["The shared link was created using a custom version of Ergogen:"," ",n.jsx("strong",{children:e.customErgogenWarning.shared}),".",n.jsx("br",{}),"You can investigate the repository used here:",n.jsx("br",{}),n.jsx(Pf,{href:e.customErgogenWarning.url,target:"_blank",rel:"noopener noreferrer","data-testid":r&&`${r}-custom-repo-link`,children:e.customErgogenWarning.label})]})]})]}),n.jsxs(Rf,{children:[n.jsx(Lf,{onClick:o,size:"medium","data-testid":r&&`${r}-cancel`,"aria-label":"Cancel configuration loading",children:"Cancel"}),n.jsx(If,{onClick:t,size:"medium","data-testid":r&&`${r}-accept`,"aria-label":"Accept and load configuration",children:"Accept and Load"})]})]})}),jf=h.div`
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
`,$f=h.div`
  background-color: ${s.colors.backgroundLight};
  border: 1px solid ${s.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 550px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,Cf=h.h2`
  margin: 0 0 0.5rem 0;
  font-size: ${s.fontSizes.h3};
  color: ${s.colors.error};
`,Sf=h.p`
  margin: 0 0 1.5rem 0;
  font-size: ${s.fontSizes.base};
  color: ${s.colors.textDarker};
  line-height: 1.4;
`,Ef=h.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
`,In=h.div`
  background-color: ${s.colors.backgroundLighter};
  border-left: 4px solid ${s.colors.warningDark};
  padding: 1rem;
  border-radius: 4px;
`,Ln=h.div`
  font-size: ${s.fontSizes.base};
  font-weight: ${s.fontWeights.bold};
  color: ${s.colors.warningDark};
  margin-bottom: 0.25rem;
`,An=h.span`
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
`,Dn=h.div`
  font-size: ${s.fontSizes.bodySmall};
  color: ${s.colors.textDark};
  line-height: 1.5;

  strong {
    color: ${s.colors.text};
  }
`,Pf=h.a`
  display: inline-block;
  margin-top: 0.5rem;
  color: ${s.colors.accent};
  text-decoration: underline;
  word-break: break-all;

  &:hover {
    color: ${s.colors.accentSecondary};
  }
`,Rf=h.div`
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
`,If=h(ge)`
  background-color: ${s.colors.accent};
  color: ${s.colors.white};

  &:hover {
    background-color: ${s.colors.accentDark};
  }
`,Lf=h(ge)`
  background-color: ${s.colors.backgroundLighter};
  color: ${s.colors.textDark};

  &:hover {
    background-color: ${s.colors.buttonHover};
  }
`;let _i=null,ji=!1;const Af=()=>{ji||(_i=ws(),ji=!0);const e=_i,t=[];let o=null;const r=e!=null&&e.success?e.config:null,[i,a]=p.useState(null);return p.useEffect(()=>{a(r)},[r]),e&&(e.success||(o=e.message,console.error("[App] Failed to load shared configuration from hash",{error:e.error,message:e.message,hashLength:window.location.hash.length})),window.history.replaceState(null,"",window.location.pathname+window.location.search)),n.jsx(Ec,{initialInjectionInput:t,hashError:o,children:n.jsx(Nf,{hasInitialSharedConfig:r!==null,pendingSharedConfig:i})})};function Df(){const[e,t]=p.useState(null),o=new URLSearchParams(window.location.search).has("force_update");if(p.useEffect(()=>{vf({onUpdate:r=>{t(r)}})},[]),o)return()=>{console.log("[SW] Force-update triggered via ?force_update URL parameter."),window.location.reload()};if(e)return()=>{let r;if("serviceWorker"in navigator){let a=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{a||(a=!0,r&&clearTimeout(r),window.location.reload())})}const i=e.waiting;i?(i.postMessage({type:"SKIP_WAITING"}),r=setTimeout(()=>{window.location.reload()},1e3)):window.location.reload()}}function zf(){const[e,t]=p.useState(null),[o,r]=p.useState(!1),[i,a]=p.useState(!1),c=new URLSearchParams(window.location.search).has("force_install");return p.useEffect(()=>{(()=>{const b=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(display-mode: standalone)").matches,v=window.navigator.standalone===!0;a(b||v)})();const m=b=>{b.preventDefault(),t(b),console.log("[PWA] beforeinstallprompt event fired and captured.")},g=()=>{console.log("[PWA] appinstalled event fired."),a(!0),r(!1)};return window.addEventListener("beforeinstallprompt",m),window.addEventListener("appinstalled",g),()=>{window.removeEventListener("beforeinstallprompt",m),window.removeEventListener("appinstalled",g)}},[]),{onInstall:()=>{G("pwa_install_click"),r(!0),e?(e.prompt(),e.userChoice.then(l=>{l.outcome==="accepted"?(console.log("[PWA] User accepted the install prompt"),G("pwa_install_accepted"),a(!0)):(console.log("[PWA] User dismissed the install prompt"),G("pwa_install_dismissed")),r(!1),t(null)})):(console.log("[PWA] Install prompt triggered (deferredPrompt is not available on this device/browser)"),alert('PWA installation is not supported by this browser or is restricted on this device. If you are on iOS/iPadOS, please open this site in Safari and select "Add to Home Screen" from the Share menu.'),r(!1))},isAvailable:!!e||c,isInstalled:i,isInstalling:o}}const Nf=({hasInitialSharedConfig:e,pendingSharedConfig:t})=>{var E;const o=Se(),r=o==null?void 0:o.configInput,i=Ii(),a=Df(),c=zf(),d=p.useRef(0);d.current=((E=o==null?void 0:o.configs)==null?void 0:E.length)||0,p.useEffect(()=>{G("page_view",{page_path:i.pathname,stored_configs_count:d.current})},[i.pathname]);const f=p.useRef(!1),[l,m]=p.useState(e),{currentConflict:g,processInjectionsWithConflictResolution:b,handleConflictResolution:v,handleConflictCancel:y}=en({setInjectionInput:L=>o==null?void 0:o.setInjectionInput(L),setConfigInput:L=>o==null?void 0:o.loadPreview(L),generateNow:async(L,O,F)=>{o&&await o.generateNow(L,O,F)},getCurrentInjections:()=>(o==null?void 0:o.injectionInput)||[],onComplete:async(L,O)=>{localStorage.setItem("ergogen:injection",JSON.stringify(O)),o==null||o.loadPreview(L)},setError:L=>o==null?void 0:o.setError(L)}),[u,P]=p.useState(null),j=(L,O)=>{const F=Zt.version,D=Qn("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935");let k=!0,x,A,B;if(L){const z=rt(F),M=rt(L);z&&M&&!zn(z,M)&&(k=!1,x={current:F,shared:L})}if(O){if(oa(O)&&O!==D){k=!1;const K=Zn(O);B={shared:O,url:K.url,label:K.label}}const z=mr(D)||Pt(),M=mr(O);if(M){const K=rt(z),X=rt(M);K&&X&&!zn(K,X)&&(k=!1,A={current:z,shared:M})}}return{isCompatible:k,guiWarning:x,ergogenWarning:A,customErgogenWarning:B}},C=p.useCallback((L,O)=>{o&&(O!==void 0&&O.length>0?b(O,L).catch(F=>{console.error("[App] Error processing injections:",F),o.setError(`Failed to process injections: ${F instanceof Error?F.message:"Unknown error"}`)}):(o.loadPreview(L),o.generateNow(L,o.injectionInput,{pointsonly:!1})))},[o,b]),I=()=>{var L;u&&(G("shared_config_accepted",{has_injections:!!(u.injections&&u.injections.length>0),injections_count:((L=u.injections)==null?void 0:L.length)||0}),C(u.config,u.injections),P(null))},R=()=>{var L;u&&G("shared_config_declined",{has_injections:!!(u.injections&&u.injections.length>0),injections_count:((L=u.injections)==null?void 0:L.length)||0}),P(null)};p.useEffect(()=>{if(!o||!t||f.current)return;f.current=!0,m(!1);const L=j(t.guiVersion,t.ergogenVersion);L.isCompatible?C(t.config,t.injections):P({config:t.config,injections:t.injections,report:L})},[o,t,C]),p.useEffect(()=>{if(!o)return;const L=()=>{const O=ws();if(O)if(O.success){const F=O.config,D=j(F.guiVersion,F.ergogenVersion);D.isCompatible?C(F.config,F.injections):P({config:F.config,injections:F.injections,report:D}),window.history.replaceState(null,"",window.location.pathname+window.location.search)}else console.error("[App] Failed to load shared configuration from hash (hashchange)",{error:O.error,message:O.message,hashLength:window.location.hash.length}),o.setError(O.message),window.history.replaceState(null,"",window.location.pathname+window.location.search)};return window.addEventListener("hashchange",L),()=>{window.removeEventListener("hashchange",L)}},[o,C]);const N=l||u!==null||g!==null;return n.jsxs(n.Fragment,{children:[u&&n.jsx(_f,{report:u.report,onAccept:I,onCancel:R,"data-testid":"share-compatibility-dialog"}),g&&n.jsx(Yt,{injectionName:g.name,injectionType:g.type,onResolve:v,onCancel:y,"data-testid":"conflict-dialog"}),(o==null?void 0:o.isBulkDownloadOpen)&&n.jsx(Qp,{isOpen:o.isBulkDownloadOpen,configs:o.configs,injections:o.injectionInput,debug:o.debug,stlPreview:o.stlPreview,autorouting:o.autorouting,isPreview:o.isPreview,activeConfigId:o.activeConfigId??void 0,routedPcbs:o.routedPcbs,autoroutingSettings:o.autoroutingSettings,onClose:()=>o.setIsBulkDownloadOpen(!1),"data-testid":"bulk-download-dialog"}),n.jsx(tp,{onUpdate:a}),n.jsx(lp,{visible:(o==null?void 0:o.isGenerating)??!1,"data-testid":"loading-bar"}),n.jsx(pp,{}),n.jsx(yp,{isOpen:(o==null?void 0:o.showSideNav)??!1,onClose:()=>o==null?void 0:o.setShowSideNav(!1),"data-testid":"side-navigation"}),n.jsx(Of,{children:n.jsxs(Vs,{children:[n.jsx(pn,{path:"/",element:r?n.jsx(Kd,{pwaState:c}):N?null:n.jsx(gr,{to:{pathname:"/new",search:i.search},replace:!0})}),n.jsx(pn,{path:"/new",element:n.jsx(Du,{})}),n.jsx(pn,{path:"*",element:n.jsx(gr,{to:"/",replace:!0})})]})}),(o==null?void 0:o.currentConflict)&&n.jsx(Yt,{injectionName:o.currentConflict.name,injectionType:o.currentConflict.type,onResolve:o.handleConflictResolution,onCancel:o.handleConflictCancel,"data-testid":"conflict-resolution-dialog"})]})},Of=h.div`
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  overflow: auto;
`;let $i=!1;const Mf=e=>{$i||(e.editor.defineTheme("ergogen-theme",{base:"vs-dark",inherit:!0,rules:[],colors:{"editor.background":s.colors.backgroundLight}}),$i=!0)};Ui();const Wf=h.div`
  display: flex;
  flex-direction: column;
  color: ${s.colors.text};
  height: 100%;
  width: 100%;
  font-family: ${s.fonts.body};
`,Ff=Js`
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
`;Ai.config({paths:{vs:"/monaco/vs"}});Ai.init().then(e=>{Mf(e);const t=document.getElementById("root");qs.createRoot(t).render(n.jsx(Ri.StrictMode,{children:n.jsx(Ys,{basename:("/".startsWith("."),"/"),children:n.jsxs(Wf,{children:[n.jsx(Ff,{}),n.jsx(Af,{})]})})}))});export{Ht as a,s as t};
