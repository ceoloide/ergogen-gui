const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/PcbPreview-DnP2nD9e.js","assets/vendor-DGD9fwkQ.js","assets/StlPreview-Br6HGtyY.js","assets/three-idzRVsyg.js","assets/js-yaml-B5MQNTTm.js","assets/jszip-DNlvzH8f.js"])))=>i.map(i=>d[i]);
import{f as Et,r as u,h as kr,i as Di,j as n,k as Ni,y as f,l as ea,m as ta,n as _r,o as na,O as on,p as zi,q as oa,t as ra,v as Oi,w as Mi,x as ia,z as sa,A as to,B as Fi,L as Wi,C as aa,D as wn,N as vr,E as ca,G as Ti,e as la,H as da}from"./vendor-DGD9fwkQ.js";import{j as ke}from"./js-yaml-B5MQNTTm.js";import{J as no}from"./jszip-DNlvzH8f.js";import{_ as Ui}from"./three-idzRVsyg.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function o(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(i){if(i.ep)return;i.ep=!0;const a=o(i);fetch(i.href,a)}})();const oo=()=>{if(typeof window>"u"||!("Worker"in window))return null;try{return new Worker(new URL("/assets/ergogen.worker-DrMo-OSq.js",import.meta.url),{type:"module"})}catch(e){return console.error("Failed to create worker:",e),null}},Bi=()=>{if(typeof window>"u"||!("Worker"in window))return null;try{return new Worker(new URL("/assets/jscad.worker-iusdDc3C.js",import.meta.url),{type:"module"})}catch(e){return console.error("Failed to create JSCAD worker:",e),null}},ua=()=>{if(typeof window>"u"||!("Worker"in window))return null;try{return new Worker(new URL("/assets/autorouter.worker-ehQsU3fc.js",import.meta.url),{type:"module"})}catch{return null}},fa="0.22.4",rn={version:fa},It={GENERATION_WORKER_FAILED:{kind:"app",message:"The generation worker failed to load or threw an uncaught error.",fix:"Reload the page. If the error comes back, report it with this console output."},STL_WORKER_FAILED:{kind:"app",message:"The STL conversion worker failed to load or threw an uncaught error.",fix:"Reload the page. If the error comes back, turn off STL Preview in the settings and report the error with this console output."},STL_CONVERSION_FAILED:{kind:"app",message:"The STL conversion worker could not convert a case.",fix:"Check that the case has a closed outline and an extrusion. If it does, report the error with this console output."},STL_PREVIEW_FAILED:{kind:"app",message:"The 3D preview of a case failed to render.",fix:"Check that the browser has WebGL turned on. If the error comes back, turn off STL Preview in the settings and report the error with this console output."},GENERATION_WORKER_TIMEOUT:{kind:"app",message:"The generation worker did not finish in time.",fix:"Generate the configuration alone in the editor. If it finishes there, download fewer configurations at once."},CONFIG_INVALID:{kind:"config",message:"Ergogen could not generate the configuration.",fix:"Correct the configuration as the error under the editor says, then generate again."},INJECTION_INVALID:{kind:"config",message:"A custom footprint or template could not be loaded.",fix:"Correct or delete the custom footprint or template that the error names, then generate again."},SHARE_LINK_INVALID:{kind:"config",message:"The app could not read the configuration in a share link.",fix:"Copy the whole link again, or ask its sender for a new one."},SHARE_LINK_COPY_FAILED:{kind:"app",message:"The browser did not let the app copy a share link.",fix:"Select the link in the dialog and copy it by hand, or allow clipboard access for this site."},REPOSITORY_LOAD_FAILED:{kind:"config",message:"The app could not load a configuration from a repository.",fix:"Check the address of the repository, that it is public, and that it holds an Ergogen configuration, then load it again."},LOCAL_FILE_LOAD_FAILED:{kind:"config",message:"The app could not load a configuration from a local file.",fix:"Choose a YAML or JSON file, or a ZIP or EKB archive that holds a configuration, then load it again."},AUTOROUTING_BOARD_INVALID:{kind:"config",message:"The autorouter could not read a PCB or its extra rules.",fix:"Set the template of the PCB to kicad8, and correct the extra rules in the settings as the message beside the PCB says."},AUTOROUTING_FAILED:{kind:"app",message:"The autorouter stopped before it routed a PCB.",fix:"Reload the page and route the PCB again, with a longer time limit in the settings if it ran out of time. If the error comes back, report it with this console output."},BULK_DOWNLOAD_FAILED:{kind:"app",message:"The app could not create the archive of the configurations.",fix:"Download fewer configurations at once. If the error comes back, report it with this console output."},CONFIG_STORAGE_FAILED:{kind:"app",message:"The app could not read or write the configurations in the browser storage.",fix:"Allow this site to store data, and free space if the storage is full. Do not clear the data of this site, because that deletes the configurations."},SERVICE_WORKER_FAILED:{kind:"app",message:"The browser did not register the service worker, so the app does not work offline.",fix:"Allow this site to store data, then reload the page. Private windows can block service workers."},UNCLASSIFIED:{kind:"app",message:"The app caught an error that has no diagnostic code.",fix:"Report the error with this console output, so that a maintainer can give it a code."}};class Ve extends Error{code;constructor(t,o){super(It[t].message,o),this.name="DiagnosticError",this.code=t}}const sn=e=>e instanceof Ve&&e.cause!==void 0?sn(e.cause):e instanceof Error?e.message:String(e),pa="https://github.com/ceoloide/ergogen-gui/blob/main/docs/diagnostics.md",ha=".agents/skills/ergogen-gui-diagnostics/SKILL.md",ga=e=>e.toLowerCase(),ma=(e,t,o)=>{const r=It[e],i=ga(e);return[`${e}: ${r.message}`,...o===r.message?[]:[`Error: ${o}`],`Location: ${t}`,`Fix: ${r.fix}`,`Docs: ${pa}#${i}`,`Agents: ${ha}#${i}`].join(`
`)},ro=e=>{const t=`v${Et.version}`,o=Et.version,r=Et.repository,i=r.startsWith("github:")?r.replace("github:","https://github.com/"):r.replace(/^git\+/,"").replace(/\.git$/,"");if(!e)return{label:t,url:i,displayText:o,isCustom:!1,isHash:!1,isTag:!1};if(e.includes("@")){const y=e.split("@"),_=y[1]||e;return{label:e,url:e.startsWith("ergogen@")?`${i}/releases/tag/v${_}`:`https://www.npmjs.com/package/${y[0]}`,displayText:_,isCustom:!0,isHash:!1,isTag:!0}}const a=e.startsWith("github:")?e.slice(7):e,[c,d]=a.split("#"),p=c==="ergogen/ergogen",l=`https://github.com/${c}`;if(p){if(!d)return{label:"latest",url:l,displayText:o,isCustom:!1,isHash:!1,isTag:!1};if(/^v\d+\.\d+\.\d+$/.test(d))return{label:d,url:`${l}/releases/tag/${d}`,displayText:d.slice(1),isCustom:!1,isHash:!1,isTag:!0};const y=d.length===40&&/^[0-9a-fA-F]{40}$/.test(d),_=y?t:d,g=y?`${l}/commit/${d}`:`${l}/tree/${d}`;return{label:d,url:g,displayText:_,isCustom:!0,isHash:y,isTag:!y}}if(!d)return{label:a,url:l,displayText:o,isCustom:!0,isHash:!1,isTag:!1};const h=d.length===40&&/^[0-9a-fA-F]{40}$/.test(d),x=h?t:d,m=h?`${l}/commit/${d}`:`${l}/tree/${d}`;return{label:a,url:m,displayText:x,isCustom:!0,isHash:h,isTag:!h}},io=e=>{if(e.includes("@")){const i=e.split("@"),a=i[1]||e,c=i[0];return`github:${c==="ergogen"?"ergogen/ergogen":c}#v${a}`}const t=e.startsWith("github:")?e.slice(7):e,[o,r]=t.split("#");return r?`github:${o}#${r}`:`github:${o}#v${Et.version}`},at=e=>{const o=e.replace(/^v/,"").match(/^(\d+)\.(\d+)\.(\d+)/);return o?[Number(o[1]),Number(o[2]),Number(o[3])]:null},Un=(e,t)=>{for(let o=0;o<3;o++){if(e[o]>t[o])return!0;if(e[o]<t[o])return!1}return!0},jr=e=>{const t=e.match(/(?:^|#|@|v)(\d+\.\d+\.\d+)/);return t?t[1]:null},ba=e=>{const t=e.startsWith("github:")?e.slice(7):e,[o]=t.split("#");return!e.startsWith("github:")&&!e.includes("/")?!1:o!=="ergogen/ergogen"},Gi=()=>{if(typeof window>"u")return!1;const e=window.navigator;return typeof window.matchMedia=="function"&&window.matchMedia("(display-mode: standalone)").matches||e.standalone===!0},Ki=e=>{if(typeof window>"u")return!0;if(window.__FORCE_ANALYTICS__===!0||e.startsWith("G-TEST"))return!1;const t=window.location.hostname;return!!(t==="localhost"||t==="127.0.0.1"||t==="[::1]"||t.endsWith(".localhost"))},xa=()=>{if(typeof document>"u"||!document.cookie)return;const e=document.cookie.split(";");for(const t of e){const o=t.indexOf("="),r=(o>-1?t.substring(0,o):t).trim();if(r.startsWith("_ga")){document.cookie=`${r}=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`;const a=window.location.hostname.split(".");for(;a.length>0;){const c=a.join(".");document.cookie=`${r}=; Path=/; Domain=.${c}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,document.cookie=`${r}=; Path=/; Domain=${c}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,a.shift()}}}},wa=()=>{if(!(typeof indexedDB>"u"))try{indexedDB.deleteDatabase("workbox-background-sync")}catch{}},Vi=()=>typeof window>"u"||!window.location?void 0:`${window.location.origin&&window.location.origin!=="null"?window.location.origin:`${window.location.protocol||"https:"}//${window.location.hostname||"localhost"}`}${window.location.pathname||"/"}`,Jt=()=>{if(typeof document>"u"||!document.referrer)return{};let e;try{e=new URL(document.referrer)}catch{return{}}return{page_referrer:e.origin===window.location.origin?`${e.origin}${e.pathname}`:document.referrer}},Hi="ergogen:consent:sendUsageMetrics",ya="ergogen:config:sendUsageMetrics",ka="ergogen:settings";let Zt;const $r=e=>{const t=localStorage.getItem(e);if(t!==null)try{const o=JSON.parse(t);return typeof o=="boolean"?o:void 0}catch{return}},_a=()=>{const e=localStorage.getItem(ka);if(e!==null)try{const t=JSON.parse(e);return t&&typeof t=="object"&&typeof t.sendUsageMetrics=="boolean"?t.sendUsageMetrics:void 0}catch{return}},an=()=>{if(typeof window>"u")return!1;if(Zt!==void 0)return Zt;try{const e=$r(Hi);if(e!==void 0)return e;if($r(ya)===!1||_a()===!1)return!1}catch{return!1}return!Gi()},va=e=>{try{localStorage.setItem(Hi,JSON.stringify(e)),Zt=void 0}catch{Zt=e}};let bt=!1;const Ji=()=>{if(typeof window>"u")return;const e=an(),t="G-46F2L343EK",o=Ki(t),r=document.getElementById("gtag-script");if(r||(bt=!1),e&&t&&!o){delete window["ga-disable-"+t];const i=window,a={send_page_view:!1,allow_google_signals:!1,allow_ad_personalization_signals:!1},c=()=>i.gtag?.("set",{page_location:Vi(),...Jt()});if(r)bt&&(c(),i.gtag?.("config",t,{...a,...Jt()}),bt=!1);else{const d=document.createElement("script");d.async=!0,d.src=`https://www.googletagmanager.com/gtag/js?id=${t}`,d.id="gtag-script",document.head.appendChild(d);const p=i.dataLayer||[];i.dataLayer=p,i.gtag=function(){p.push(arguments)},i.gtag("js",new Date),c(),i.gtag("config",t,{...a,...Jt()}),bt=!1}Ia()}else window["ga-disable-"+t]=!0,r&&(bt=!0),xa(),wa(),La()},ja=new Set(["yaml","yml","json","zip","ekb"]),$a=e=>{const t=e.lastIndexOf("."),o=t>=0?e.slice(t+1).toLowerCase():"";return ja.has(o)?o:"other"},Ca=new Set(["footprint","outline","template"]),qi=e=>Ca.has(e)?e:"other",Sa=100,Ea=/^at\s|^[^\s@]*@\S+:\d+:\d+$/,Ra=e=>{if(!e.stack)return;const t=String(e),r=(e.stack.startsWith(t)?e.stack.slice(t.length):e.stack).split(`
`).map(i=>i.trim()).filter(i=>Ea.test(i));return r.length>0?r.join(" ").slice(0,Sa):void 0},B=(e,t)=>{if(an()&&!Ki("G-46F2L343EK")&&window.gtag){const r={page_location:Vi(),...Jt()};window.gtag("set",r),window.gtag("event",e,{...r,gui_version:rn.version,ergogen_version:io("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935"),is_pwa:Gi(),...t})}},ne=(e,t,o,r="UNCLASSIFIED")=>{const i=e instanceof Ve?e.code:r;console.error(ma(i,o,sn(e))),B("exception",{description:`[${o}] ${i}`,fatal:t,error_stack:e instanceof Error?Ra(e):void 0,error_code:i,error_kind:It[i].kind,error_location:o})};let Qt=!1;const Yi=e=>{ne(e.error||e.message,!1,"unhandled_error")},Xi=e=>{ne(e.reason||"Unhandled Promise Rejection",!1,"unhandled_rejection")},Ia=()=>{typeof window>"u"||Qt||(window.addEventListener("error",Yi),window.addEventListener("unhandledrejection",Xi),Qt=!0)},La=()=>{typeof window>"u"||Qt&&(window.removeEventListener("error",Yi),window.removeEventListener("unhandledrejection",Xi),Qt=!1)},$e=(e,t)=>o=>{ne(o instanceof Error?o:String(o),!1,"unhandled_rejection"),e?.(`${t}: ${sn(o)}`)};function Pa(e){function t(l,h){return l>>>h|l<<32-h}const o=[],r=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],a=unescape(encodeURIComponent(e));for(let l=0;l<a.length;l++){const h=a.charCodeAt(l);o[l>>2]|=h<<24-l%4*8}const c=a.length;o[c>>2]|=128<<24-c%4*8;const d=(c+8>>6)+1;o[d*16-1]=c*8;for(let l=0;l<d;l++){const h=[];for(let C=0;C<16;C++)h[C]=o[l*16+C]||0;for(let C=16;C<64;C++){const S=t(h[C-15],7)^t(h[C-15],18)^h[C-15]>>>3,A=t(h[C-2],17)^t(h[C-2],19)^h[C-2]>>>10;h[C]=h[C-16]+S+h[C-7]+A|0}let x=r[0],m=r[1],y=r[2],_=r[3],g=r[4],L=r[5],E=r[6],R=r[7];for(let C=0;C<64;C++){const S=t(g,6)^t(g,11)^t(g,25),A=g&L^~g&E,O=R+S+A+i[C]+h[C]|0,z=t(x,2)^t(x,13)^t(x,22),v=x&m^x&y^m&y,M=z+v|0;R=E,E=L,L=g,g=_+O|0,_=y,y=m,m=x,x=O+M|0}r[0]=r[0]+x|0,r[1]=r[1]+m|0,r[2]=r[2]+y|0,r[3]=r[3]+_|0,r[4]=r[4]+g|0,r[5]=r[5]+L|0,r[6]=r[6]+E|0,r[7]=r[7]+R|0}let p="";for(let l=0;l<8;l++){const h=r[l];p+=(h>>>24&255).toString(16).padStart(2,"0"),p+=(h>>>16&255).toString(16).padStart(2,"0"),p+=(h>>>8&255).toString(16).padStart(2,"0"),p+=(h&255).toString(16).padStart(2,"0")}return p}function Zi(e,t){if(!e||typeof e!="object")return!1;const o=e;for(const r of t)if(o[r]===!0)return!0;for(const r of Object.keys(o))if(Zi(o[r],t))return!0;return!1}const yn=e=>Math.round((e+Number.EPSILON)*100)/100,Cr=e=>{if(!e||typeof e!="object")return;const t=e.meta;if(!t||typeof t!="object")return;const o=t.zone;if(o){if(typeof o=="object"&&o!==null)return o.name;if(typeof o=="string")return o}},kn=e=>typeof e=="number"||typeof e=="string"||typeof e=="object"&&e!==null;function Aa(e,t,o,r){const i=ke.load(e)||{},a=ke.load(t)||{},c=i.outlines||{},d=Object.keys(c),p=d.filter(P=>!P.startsWith("_")).length,l=d.length,h=Object.keys(i.pcbs||{}).length,x=Object.keys(i.cases||{}).length,m=Zi(i.pcbs,["reversible","reverse"]),y=i.points||{},_=Object.keys(y.zones||{}).length,g=y.zones||{},L=Object.keys(g),E=kn(y.mirror),R=E||Object.values(g).some(P=>kn(P?.mirror)),C=L.filter(P=>{const N=g[P];return N&&typeof N=="object"&&("columns"in N||"rows"in N)}),S=C.length,A=S>0;let O="",z="",v="",M=0;const F=Object.keys(a);if(A){const P=[...C].sort(),N=[],q=[],H=[];for(const Z of P){const ee=g[Z],V=Object.keys(ee?.columns||{}),U=Object.keys(ee?.rows||{}),Q=E||kn(ee?.mirror);let ae=F.filter(ue=>{const be=a[ue];if(Cr(be)!==Z)return!1;if(be&&typeof be=="object"){const _e=be.meta;if(_e&&typeof _e=="object"&&_e.mirrored===!0)return!1}return!0}).length;Q&&(ae*=2),N.push(V.length),q.push(U.length),H.push(ae),M+=ae}O=N.join(","),z=q.join(","),v=H.join(",")}const D=F.map(P=>{const N=a[P],q=Cr(N),Z=(q?C.includes(q):!1)?"K":"A",ee=yn(N?.x??0),V=yn(N?.y??0),U=yn(N?.r??0);return{name:P,type:Z,x:ee,y:V,r:U}});D.sort((P,N)=>P.x!==N.x?P.x-N.x:P.y!==N.y?P.y-N.y:P.r!==N.r?P.r-N.r:P.name.localeCompare(N.name));const w=D.map(P=>`${P.type}${P.x.toString()};${P.y.toString()};${P.r.toString()}`).join("|"),I=Pa(w).substring(0,12),W=!R&&m?M*2:M;return{total_generation_time_ms:o,count_outlines:p,count_raw_outlines:l,count_pcbs:h,count_cases:x,is_reversible:m,is_mirrored:R,count_zones:_,matrix_zones:S,has_matrix:A,matrix_col_counts:O,matrix_row_counts:z,matrix_key_counts:v,matrix_keys:M,keyboard_keys:W,config_id:I,previous_config_id:r}}const lt=e=>Array.isArray(e)&&e.length===3&&typeof e[0]=="string"&&typeof e[1]=="string"&&typeof e[2]=="string",Qi=(e,t,o)=>!o||o.length===0?{hasConflict:!1}:o.some(i=>lt(i)&&i[0]===e&&i[1]===t)?{hasConflict:!0,conflictingName:t}:{hasConflict:!1},Da=(e,t)=>{if(!t||t.length===0)return[];const o=[];for(const r of e){if(!lt(r))continue;const[i,a]=r,c=Qi(i,a,t);c.hasConflict&&o.push({injection:r,conflict:c})}return o},es=(e,t,o)=>{if(!o||o.length===0)return t;const r=new Set(o.filter(c=>lt(c)&&c[0]===e).map(c=>c[1]));let i=1,a=`${t}_${i}`;for(;r.has(a);)i++,a=`${t}_${i}`;return a},_n=(e,t,o)=>{const r=t?[...t]:[];for(const i of e){if(!lt(i)){console.warn("[mergeInjectionArraysWithResolution] Skipping invalid injection format:",i);continue}const[a,c,d]=i;if(!Qi(a,c,r).hasConflict)r.push([a,c,d]);else{if(o==="skip")continue;if(o==="overwrite"){const l=r.findIndex(h=>lt(h)&&h[0]===a&&h[1]===c);l!==-1&&(r[l]=[a,c,d])}else if(o==="keep-both"){const l=es(a,c,r);r.push([a,l,d])}}}return r},cn=e=>{const[t,o]=u.useState([]),r=t.length>0?t[0]:null,[i,a]=u.useState(null),[c,d]=u.useState(null),[p,l]=u.useState(null),h=u.useRef(!1),x=u.useCallback(async(L,E,R=null,C)=>{const S=C||e.getCurrentInjections();if(L.length===0){e.setInjectionInput(S),e.setConfigInput(E),await e.generateNow(E,S,{pointsonly:!1}),await e.onComplete?.(E,S);return}const A=L.filter(M=>lt(M)?!0:(console.warn("[useInjectionConflictResolution] Skipping invalid injection format:",M),!1));if(A.length===0){e.setInjectionInput(S),e.setConfigInput(E),await e.generateNow(E,S,{pointsonly:!1}),await e.onComplete?.(E,S);return}const O=Da(A,S);if(O.length>0&&!R){const M=O.map(F=>({injection:F.injection,conflict:F.conflict}));B("conflict_encountered",{conflict_count:O.length}),o(M),a(A),d(E),l(S),e.onConflictPause?.();return}const v=_n(A,S,R||"skip");e.setInjectionInput(v),e.setConfigInput(E),await e.generateNow(E,v,{pointsonly:!1}),await e.onComplete?.(E,v)},[e]),m=u.useCallback(async(L,E)=>{if(!(h.current||!i||c===null||t.length===0))if(E){h.current=!0;const R=c,C=p||e.getCurrentInjections(),S=i,A=t.length;o([]),a(null),d(null),l(null),B("conflict_resolved",{strategy:L,apply_to_all:!0,remaining_count:A});try{const O=_n(S,C,L);e.setInjectionInput(O),e.setConfigInput(R),await e.generateNow(R,O,{pointsonly:!1}),await e.onComplete?.(R,O)}finally{h.current=!1}}else{B("conflict_resolved",{strategy:L,apply_to_all:!1,remaining_count:t.length});const R=t[0],[C,S]=R.injection,A=R.injection,O=t.slice(1);o(O);let z=[...p||e.getCurrentInjections()],v=[...i||[]];if(L==="overwrite")z=z.filter(M=>!(M[0]===C&&M[1]===S));else if(L==="skip")v=v.filter(M=>!(M[0]===C&&M[1]===S&&M[2]===A[2]));else if(L==="keep-both"){const M=es(C,S,z),F=[C,M,A[2]];z=[...z,F],v=v.filter(D=>!(D[0]===C&&D[1]===S&&D[2]===A[2]))}if(O.length===0){h.current=!0;const M=c;a(null),d(null),l(null);try{const F=_n(v,z,"skip");e.setInjectionInput(F),e.setConfigInput(M),await e.generateNow(M,F,{pointsonly:!1}),await e.onComplete?.(M,F)}finally{h.current=!1}}else l(z),a(v)}},[i,c,p,t,e]),y=u.useCallback(()=>{o([]),a(null),d(null),l(null)},[]),_=u.useCallback(()=>{B("conflict_cancelled",{remaining_count:t.length}),y(),e.setError?.("Loading cancelled by user")},[e,y,t.length]);return{currentConflict:u.useMemo(()=>r?{name:r.injection[1],type:r.injection[0]}:null,[r]),processInjectionsWithConflictResolution:x,handleConflictResolution:m,handleConflictCancel:_,clearConflicts:y}},Na={templates:"4.3.0",outlines:"4.3.0"},At=()=>Et.version,Sr=e=>{const t=e.split("-")[0].replace(/^v/,"").split(".");for(;t.length<3;)t.push("0");return t.length>3||!t.every(o=>/^\d+$/.test(o))?null:[Number(t[0]),Number(t[1]),Number(t[2])]},za=(e,t)=>{const o=Sr(e),r=Sr(t);if(!o||!r)return!1;const[i,a,c]=o,[d,p,l]=r;return i===d&&(a>p||a===p&&c>=l)},Oa=(e,t)=>{const o=at(t),r=at(Na[e]);return o!==null&&r!==null?Un(o,r):!1},Ma=()=>({templates:"",outlines:""}),me=e=>{if(typeof window<"u"&&window.location)try{const r=new URLSearchParams(window.location.search).get(`ff_${e}`);if(r==="true")return!0;if(r==="false")return!1}catch(o){console.warn("[FeatureFlags] Failed to check URL query parameters:",o)}const t=Ma()[e];return t==="true"?!0:t==="false"?!1:Oa(e,At())},Fa=50*1024*1024,Wa=10*1024*1024,vn=(e,t)=>{const o=`${t}/`;let r=e;return r.startsWith(o)&&(r=r.substring(o.length)),r=r.replace(/\.(js|svg)$/,""),r},Ta=e=>{let t=e.file("config.yaml")||e.file("config.yml");if(!t){const o=e.file(/^config\.(yaml|yml)$/i);o&&o.length>0&&(t=o[0])}if(!t)throw new Error("The archive is missing a config.yaml file in the root directory.");return t},Bn=(e,t)=>{if(t&&e>Fa)throw new Error(`File exceeds the maximum size limit of 50MB for archives (current size: ${(e/(1024*1024)).toFixed(1)}MB).`);if(!t&&e>Wa)throw new Error(`File exceeds the maximum size limit of 10MB for text files (current size: ${(e/(1024*1024)).toFixed(1)}MB).`)},ts=(e,t,o)=>{const r=[];return e.forEach(i=>r.push(["footprint",i.name,i.content])),t.forEach(i=>r.push(["outline",i.name,i.content])),o.forEach(i=>r.push(["template",i.name,i.content])),r},Ua=async e=>{let t;try{t=await no.loadAsync(e)}catch{throw new Error("The file appears to be corrupted. Please verify the file and try again.")}const r=await Ta(t).async("string"),i=[],a=[];return t.forEach((c,d)=>{if(d.dir)return;const p=c.startsWith("outlines/")&&/\.(js|svg)$/.test(c);if(!(!p&&!c.endsWith(".js"))){if(c.startsWith("footprints/")){const l=d.async("string").then(h=>{const x=vn(c,"footprints");i.push({type:"footprint",name:x,content:h})});a.push(l)}else if(p&&me("outlines")){const l=d.async("string").then(h=>{const x=vn(c,"outlines");i.push({type:"outline",name:x,content:h})});a.push(l)}else if(c.startsWith("templates/")&&me("templates")){const l=d.async("string").then(h=>{const x=vn(c,"templates");i.push({type:"template",name:x,content:h})});a.push(l)}}}),await Promise.all(a),{config:r,injections:i}},Ba=40,Ga=3;class de extends Error{constructor(t){super(t),this.name="RateLimitError"}}const Ka=/^[A-Z][a-z]{2}, \d{2} [A-Z][a-z]{2} \d{4} \d{2}:\d{2}:\d{2} GMT$/,Va=e=>{const t=e?.trim()??"";let o;if(/^\d+$/.test(t))o=Number(t);else if(Ka.test(t))o=Math.ceil((Date.parse(t)-Date.now())/1e3);else return null;return o>0?o:null},Ha=e=>{const[t,o]=e<60?[e,"second"]:e<3600?[Math.ceil(e/60),"minute"]:[Math.ceil(e/3600),"hour"];return`${t} ${o}${t===1?"":"s"}`},Lt=(e,t)=>{const o=Va(t.headers.get("Retry-After")),r=o===null?"":` ${Ha(o)}`;return`Too many requests to ${e}. Please wait${r} and try again.`};class Pt extends Error{constructor(t){super(t),this.name="NotFoundError"}}const ns=/^https?:\/\//i,Ja=/^[a-zA-Z0-9-]+\/[a-zA-Z0-9_.-]+$/,ln=e=>{const t=e.trim();return Ja.test(t)?new URL(`https://github.com/${t}`):new URL(ns.test(t)?t:`https://${t}`)};class qa{providersByHostname=new Map;otherHostsProvider=null;register(t,o=[]){o.length===0&&(this.otherHostsProvider=t);for(const r of o)this.providersByHostname.set(r,t)}resolveHostname(t){return this.providersByHostname.get(t)??null}resolve(t){let o;try{o=ln(t).hostname}catch{return null}return this.resolveHostname(o)??(ns.test(t.trim())?this.otherHostsProvider:null)}}const dt=new qa,Ya=e=>{const t=[],o=e.split(`
`);let r={};for(const i of o){const a=i.trim();if(a.startsWith("[submodule"))r.path&&r.url&&t.push({path:r.path,url:r.url}),r={};else{const c=a.indexOf("=");if(c!==-1){const d=a.substring(0,c).trim(),p=a.substring(c+1).trim();d==="path"?r.path=p:d==="url"&&(r.url=p)}}}return r.path&&r.url&&t.push({path:r.path,url:r.url}),t},Er=e=>/^[A-Za-z0-9_.-]+$/.test(e)&&e!=="."&&e!=="..",os=e=>{if(e.length!==2)return null;const[t,o]=e,r=o.replace(/\.git$/,"");return!Er(t)||!Er(r)?null:{owner:t,repo:r}},Xa=e=>e.startsWith("ssh://")||!e.includes("://")&&/^[^/]*:/.test(e),Za=/^ssh:\/\/[\w.-]+@([^/:]+)(?::\d+)?\/(.*)$/,Qa=/^[\w.-]+@([^/:]+):(.*)$/,ec=(e,t)=>{const r=(t.startsWith("ssh://")?Za:Qa).exec(t);if(!r)return null;const[,i,a]=r,c=os(a.replace(/\/$/,"").split("/"));if(!c)return null;const d=i.toLowerCase(),p=dt.resolveHostname(d);return p instanceof Dt?{provider:p,host:void 0,...c}:e.host&&new URL(e.host).hostname===d?{...e,...c}:null},tc=(e,t)=>{if(Xa(t))return ec(e,t);if(!t.startsWith("./")&&!t.startsWith("../")){const a=dt.resolve(t);if(!(a instanceof Dt))return null;try{const{owner:c,repo:d,host:p}=a.parseUrl(t);return{provider:a,owner:c,repo:d,host:p}}catch{return null}}const o=[e.owner,e.repo];let r=t.endsWith("/")?t.slice(0,-1):t;for(;r.startsWith("./")||r.startsWith("../");)if(r.startsWith("./"))r=r.slice(2);else{if(o.pop()===void 0)return null;r=r.slice(3)}o.push(...r.split("/"));const i=os(o);return i&&{...e,...i}};class Dt{async fetchConfig(t){const o=this.parseUrl(t),{owner:r,repo:i,branch:a,filePath:c,isRepoRoot:d}=o,p=o.host;console.log(`[GitHub] Starting fetch of ${r}/${i}`);const l=()=>({footprints:[],outlines:[],templates:[],pinnedCommits:new Map}),h=async(m,y,_,g,L,E)=>{const{footprints:R,outlines:C,templates:S,pinnedCommits:A}=m;try{const O=await this.fetchFileContent(r,i,".gitmodules",_,p),z=Ya(O);for(const v of z)if(v.path.includes(g)||v.path.includes(L)&&me("outlines")||v.path.includes(E)&&me("templates")){const M=v.path.includes(L),F=v.path.includes(E),D=M?L:F?E:g,w=M?C:F?S:R,I=v.path.substring(v.path.indexOf(D)+D.length+1),W=tc({provider:this,owner:r,repo:i,host:p},v.url);if(!W){console.warn(`Skipped submodule ${v.path}: the app cannot read its URL`);continue}const P=V=>W.provider.fetchFootprintsFromDirectory(W.owner,W.repo,"",V,M?[".js",".svg"]:[".js"],W.host),N=A.get(v.path);let q=[],H="the listing of its folder gives no pinned commit";if(N)try{q=await P(N),H=`no file loaded at its pinned commit ${N}`}catch(V){if(V instanceof de)throw V;H=V instanceof Pt?`its repository has no commit ${N}`:`the read at its pinned commit ${N} failed with ${V}`}let Z="";if(q.length)Z=`at its pinned commit ${N}`;else for(const V of["main","master"])try{q=await P(V),Z=`from its branch ${V}, because ${H}`;break}catch(U){if(U instanceof de)throw U;if(!(U instanceof Pt)||V==="master"){console.warn(`Failed to fetch submodule footprints of ${v.path}`);break}}Z&&console.log(`[GitHub] Read submodule ${v.path} ${Z}`);const ee=q.map(V=>({name:I?`${I}/${V.name}`:V.name,content:V.content}));w.push(...ee)}}catch(O){if(O instanceof de)throw O}};if(!d){if(!c)throw new Error("Invalid URL. File path not specified.");const m=await this.fetchFileContent(r,i,c,a,p);Bn(m.length,!1);const y=c.split("/").pop()||"";if(!(y==="config.yaml"||y==="config.yml"))return{config:m,footprints:[],outlines:[],templates:[],configPath:y};const g=l(),{footprints:L,outlines:E,templates:R,pinnedCommits:C}=g,S=c.substring(0,c.lastIndexOf("/")),A=S?`${S}/footprints`:"footprints",O=S?`${S}/outlines`:"outlines",z=S?`${S}/templates`:"templates";try{const v=await this.fetchFootprintsFromDirectory(r,i,A,a,[".js"],p,C);L.push(...v)}catch(v){if(v instanceof de)throw v}if(me("outlines"))try{const v=await this.fetchFootprintsFromDirectory(r,i,O,a,[".js",".svg"],p,C);E.push(...v)}catch(v){if(v instanceof de)throw v}if(me("templates"))try{const v=await this.fetchFootprintsFromDirectory(r,i,z,a,[".js"],p,C);R.push(...v)}catch(v){if(v instanceof de)throw v}return await h(g,S,a,A,O,z),{config:m,footprints:L,outlines:E,templates:R,configPath:y}}const x=async m=>{const y=l(),{footprints:_,outlines:g,templates:L,pinnedCommits:E}=y;let R="",C="",S=!0;try{R=await this.fetchFileContent(r,i,"config.yaml",m,p),C=""}catch(v){if(v instanceof de)throw v;try{R=await this.fetchFileContent(r,i,"config.yml",m,p),C=""}catch(M){if(M instanceof de)throw M;try{R=await this.fetchFileContent(r,i,"ergogen/config.yaml",m,p),C="ergogen"}catch(F){if(F instanceof de)throw F;try{R=await this.fetchFileContent(r,i,"ergogen/config.yml",m,p),C="ergogen"}catch(D){if(D instanceof de)throw D;const{configYamls:w,anyYamls:I}=await this.bfsForYamlFiles(r,i,m,p);if(w.length>0){const W=w[0];R=await this.fetchFileContent(r,i,W,m,p),C=W.includes("/")?W.substring(0,W.lastIndexOf("/")):""}else if(I.length>0){const W=I[0];R=await this.fetchFileContent(r,i,W,m,p),C=W.includes("/")?W.substring(0,W.lastIndexOf("/")):"",S=!1}else throw new Error("No YAML configuration files found in repository")}}}}if(Bn(R.length,!1),!S)return{config:R,footprints:[],outlines:[],templates:[],configPath:C};const A=C?`${C}/footprints`:"footprints",O=C?`${C}/outlines`:"outlines",z=C?`${C}/templates`:"templates";try{const v=await this.fetchFootprintsFromDirectory(r,i,A,m,[".js"],p,E);_.push(...v)}catch(v){if(v instanceof de)throw v}if(me("outlines"))try{const v=await this.fetchFootprintsFromDirectory(r,i,O,m,[".js",".svg"],p,E);g.push(...v)}catch(v){if(v instanceof de)throw v}if(me("templates"))try{const v=await this.fetchFootprintsFromDirectory(r,i,z,m,[".js"],p,E);L.push(...v)}catch(v){if(v instanceof de)throw v}return await h(y,C,m,A,O,z),{config:R,footprints:_,outlines:g,templates:L,configPath:C}};if(a!=="main")return await x(a);try{return await x("main")}catch(m){if(m instanceof de)throw m;return await x("master")}}async fetchFootprintsFromDirectory(t,o,r,i,a,c,d){const p=[],l=async h=>{try{const x=await this.listDirectory(t,o,h,i,c);for(const m of x){const y=m.path.startsWith(h)?m.path:h?`${h}/${m.path}`:m.path;if(m.type==="file"){if(a.some(g=>m.name.endsWith(g)))try{const g=await this.fetchFileContent(t,o,y,i,c),L=r?y.slice(r.length+1).replace(/\.[^/.]+$/,""):y.replace(/\.[^/.]+$/,"");console.log(`[GitHub] Loaded footprint: ${L}`),p.push({name:L,content:g})}catch(g){if(g instanceof de)throw g;const L=g;console.warn(`Failed to fetch file content: ${y}`,L.stack||L)}}else m.type==="dir"?await l(y):m.type==="submodule"&&d?.set(y,m.commit)}}catch(x){if(x instanceof de||h===r)throw x}};return await l(r),p}async bfsForYamlFiles(t,o,r,i){const a=[],c=[],d=[{path:"",depth:0}],p=new Set;let l=0;for(;d.length>0&&l<Ba;){const{path:h,depth:x}=d.shift();if(!p.has(h)){p.add(h);try{l++;const m=await this.listDirectory(t,o,h,r,i);for(const y of m)if(y.type==="file"){const _=y.name.toLowerCase();(_.endsWith(".yaml")||_.endsWith(".yml"))&&!_.startsWith(".")&&_.replace(/\.(yaml|yml)$/,"")!=="metadata"&&_.replace(/\.(yaml|yml)$/,"")!=="virtual_env"&&(y.name==="config.yaml"||y.name==="config.yml"?a.push(y.path):c.push(y.path))}else y.type==="dir"&&x<Ga&&(y.name.startsWith(".")||d.push({path:y.path,depth:x+1}));if(a.length>0||c.length>0&&(d.length===0||d[0].depth>x))break}catch(m){if(m instanceof de)throw m;continue}}}return{configYamls:a,anyYamls:c}}}const nc=(e,t)=>{if(!e)return{isLimitExceeded:!1,error:null};if(t.includes("raw.githubusercontent.com"))return e.status===429?(console.warn("[GitHub] Raw content rate limit exceeded (429). Please wait 30 minutes and try again."),{isLimitExceeded:!0,error:"You've reached your hourly request allowance for loading content from GitHub. Please wait 30 minutes and try again."}):{isLimitExceeded:!1,error:null};const r=e.headers?.get("X-RateLimit-Limit")||"unknown",i=e.headers?.get("X-RateLimit-Remaining")||"unknown",a=e.headers?.get("X-RateLimit-Used")||"unknown",c=e.headers?.get("X-RateLimit-Reset")||"unknown";if(console.log(`[GitHub Rate Limit] Limit: ${r}, Remaining: ${i}, Used: ${a}, Reset: ${c}`),e.status===429)return{isLimitExceeded:!0,error:Lt("api.github.com",e)};if(e.status===403&&i==="0")return console.warn("[GitHub] Rate limit exceeded. Please wait and try again in about an hour."),{isLimitExceeded:!0,error:"Cannot load from GitHub right now. You've used your hourly request allowance. Please wait about an hour and try again."};if(i!=="unknown"&&r!=="unknown"){const d=parseInt(r),p=parseInt(i),l=(d-p)/d*100;if(l>=80&&p>0)return console.warn(`[GitHub] Approaching rate limit: ${l.toFixed(1)}% used`),{isLimitExceeded:!1,error:"Loading from GitHub may become unavailable soon. You've used most of your hourly request allowance. This will reset within an hour."}}return{isLimitExceeded:!1,error:null}};class oc extends Dt{rateLimitWarning=null;parseUrl(t){let o="main",r;const i=ln(t).pathname.split("/").filter(Boolean);if(i.length<2)throw new Error("Invalid GitHub URL. Must contain owner and repository.");const a=i[0];let c=i[1];const d=i.length===2||i.length===4&&i[2]==="tree";return d?i.length===4&&(o=i[3]):i[2]==="blob"||i[2]==="tree"?(o=i[3],r=i.slice(4).join("/")):r=i.slice(2).join("/"),c.endsWith(".git")&&(c=c.slice(0,-4)),{owner:a,repo:c,branch:o,filePath:r,isRepoRoot:d}}async fetchFileContent(t,o,r,i){const a=`https://raw.githubusercontent.com/${t}/${o}/${i}/${r}`,c=await fetch(a);if(this.checkRateLimits(c,a),!c.ok)throw new Error(`Failed to fetch file content from GitHub: ${c.status}`);return await c.text()}async listDirectory(t,o,r,i){const a=`https://api.github.com/repos/${t}/${o}/contents/${r}?ref=${i}`,c=await fetch(a);if(this.checkRateLimits(c,a),!c.ok){const l=`Failed to list directory from GitHub: ${c.status}`;throw c.status===404?new Pt(l):new Error(l)}const d=await c.json();let p=[];if(Array.isArray(d))p=d;else if(d&&typeof d=="object"&&"tree"in d&&Array.isArray(d.tree))p=d.tree;else throw new Error("Target path is not a directory");return p.map(l=>{const h=l.name||l.path.split("/").pop()||"";return l.type==="file"&&l.download_url===null?{name:h,path:l.path,type:"submodule",commit:l.sha}:{name:h,path:l.path,type:l.type==="tree"?"dir":l.type==="blob"?"file":l.type}})}checkRateLimits(t,o){const r=nc(t,o);if(r.error&&!this.rateLimitWarning&&(this.rateLimitWarning=r.error),r.isLimitExceeded)throw new de(r.error||"Rate limit exceeded")}async fetchConfig(t){this.rateLimitWarning=null;const o=await super.fetchConfig(t);return this.rateLimitWarning&&(o.rateLimitWarning=this.rateLimitWarning),o}}dt.register(new oc,["github.com","www.github.com"]);const rs=async e=>{const t=dt.resolve(e);if(!t)throw new Error("Unsupported repository provider URL");return t.fetchConfig(e)};function is(e){return e.get("github")||e.get("codeberg")||e.get("forgejo")||e.get("gitea")||null}const rc="Forgejo/Gitea requires a URL including the host (e.g., host/owner/repo)";function ss(e,t){const o=t.trim();if(o.includes("://")||o.includes("github.com")||o.includes("codeberg.org"))return{url:o};switch(e){case"github":return{url:`https://github.com/${o}`};case"codeberg":return{url:`https://codeberg.org/${o}`};case"forgejo":{const r=o.split("/");return r.length>=2&&r[0].includes(".")?{url:`https://${o}`}:{error:rc}}}}class ic extends Dt{parseUrl(t){let o="main",r;const i=ln(t).pathname.split("/").filter(Boolean);if(i.length<2)throw new Error("Invalid Codeberg URL. Must contain owner and repository name.");const a=i[0];let c=i[1];const d=i.length===2||i.length===5&&i[2]==="src"&&(i[3]==="branch"||i[3]==="commit");return d?i.length===5&&(o=i[4]):i.length>=5&&i[2]==="src"&&(i[3]==="branch"||i[3]==="commit")?(o=i[4],r=i.slice(5).join("/")):r=i.slice(2).join("/"),c.endsWith(".git")&&(c=c.slice(0,-4)),{owner:a,repo:c,branch:o,filePath:r,isRepoRoot:d}}async fetchFileContent(t,o,r,i){const a=`https://codeberg.org/api/v1/repos/${t}/${o}/raw/${r}?ref=${i}`,c=await fetch(a);if(c.status===429)throw new de(Lt("codeberg.org",c));if(!c.ok)throw new Error(`Failed to fetch file content from Codeberg API: ${c.status}`);return await c.text()}async listDirectory(t,o,r,i){const a=r?`/${r}`:"",c=`https://codeberg.org/api/v1/repos/${t}/${o}/contents${a}?ref=${i}`,d=await fetch(c);if(d.status===429)throw new de(Lt("codeberg.org",d));if(!d.ok){const l=`Failed to list directory from Codeberg API: ${d.status}`;throw d.status===404?new Pt(l):new Error(l)}const p=await d.json();if(!Array.isArray(p))throw new Error("Target path is not a directory");return p.map(l=>{const h=l.path||l.name;return l.type==="submodule"?{name:l.name,path:h,type:"submodule",commit:l.sha}:{name:l.name,path:h,type:l.type}})}}dt.register(new ic,["codeberg.org","www.codeberg.org"]);class sc extends Dt{parseUrl(t){let o="",r="",i="main",a,c=!0;const d=ln(t),p=d.origin,l=d.pathname.split("/").filter(Boolean);if(l.length<2)throw new Error("Invalid Forgejo/Gitea URL. Must contain owner and repository name.");return o=l[0],r=l[1],c=l.length===2||l.length===5&&l[2]==="src"&&(l[3]==="branch"||l[3]==="commit"),c?l.length===5&&(i=l[4]):l.length>=5&&l[2]==="src"&&(l[3]==="branch"||l[3]==="commit")?(i=l[4],a=l.slice(5).join("/")):a=l.slice(2).join("/"),r.endsWith(".git")&&(r=r.slice(0,-4)),{owner:o,repo:r,branch:i,filePath:a,isRepoRoot:c,host:p}}async fetchFileContent(t,o,r,i,a){const c=`${a}/api/v1/repos/${t}/${o}/raw/${r}?ref=${i}`,d=await fetch(c);if(d.status===429)throw new de(Lt(new URL(a).host,d));if(!d.ok)throw new Error(`Failed to fetch file content from Gitea/Forgejo API: ${d.status}`);return await d.text()}async listDirectory(t,o,r,i,a){const c=r?`/${r}`:"",d=`${a}/api/v1/repos/${t}/${o}/contents${c}?ref=${i}`,p=await fetch(d);if(p.status===429)throw new de(Lt(new URL(a).host,p));if(!p.ok){const h=`Failed to list directory from Gitea/Forgejo API: ${p.status}`;throw p.status===404?new Pt(h):new Error(h)}const l=await p.json();if(!Array.isArray(l))throw new Error("Target path is not a directory");return l.map(h=>{const x=h.path||h.name;return h.type==="submodule"?{name:h.name,path:x,type:"submodule",commit:h.sha}:{name:h.name,path:x,type:h.type}})}}const ac=new sc;dt.register(ac);const cc=({processInjectionsWithConflictResolution:e,setError:t,showAddressError:o})=>{const[r,i]=u.useState(!1),a=u.useRef(!1);return u.useEffect(()=>{const c=p=>{ne(p instanceof Error?p:String(p),!1,"repository_load","REPOSITORY_LOAD_FAILED"),o(`Failed to load from remote repository: ${p instanceof Error?p.message:String(p)}`)},d=async()=>{const p=new URLSearchParams(window.location.search),l=p.get("github"),h=p.get("codeberg");let x=is(p);if(x){if(h&&!h.includes("codeberg.org"))x=`https://codeberg.org/${h}`;else if(l&&!l.includes("github.com"))x=`https://github.com/${l}`;else if(!l&&!h){const m=ss("forgejo",x);if("error"in m){o(m.error),ne(m.error,!1,"repository_load","REPOSITORY_LOAD_FAILED");return}x=m.url}i(!0),console.log("[useConfigLoader] Loading from URL parameter:",x);try{const m=await rs(x);console.log("[useConfigLoader] Fetch result:",{configLength:m.config.length,footprintsCount:m.footprints.length,outlinesCount:m.outlines.length,configPath:m.configPath,rateLimitWarning:m.rateLimitWarning}),m.rateLimitWarning&&t(m.rateLimitWarning);const y=ts(m.footprints,m.outlines,m.templates);await e(y,m.config)}catch(m){c(m)}finally{i(!1)}}};a.current||(a.current=!0,d().catch(c))},[e,t,o]),{isLoading:r}},Rr="background-preview-",lc=()=>({version:0,active:null,settledVersion:null,settledRequestKey:null}),dc=e=>!e||!e.startsWith(Rr)?null:e.slice(Rr.length),Ir=(e,t,o,r)=>JSON.stringify([e,t,o,r]),uc=(e,t,o,r)=>{if(!o)return!1;const i=e.active?.requestKey??e.settledRequestKey;return i===t||r!==void 0&&i===r},fc=(e,t)=>{e.version+=1;const r={requestId:`${t.isManual?"ergogen-manual":"ergogen-generate"}-${e.version}-${t.now??Date.now()}`,version:e.version,targetConfigId:t.targetConfigId,requestKey:t.requestKey,isManual:t.isManual};return e.active=r,e.settledVersion=null,e.settledRequestKey=null,r},pc=(e,t)=>{const o=dc(t.requestId);if(o!==null)return{kind:"background-preview",configId:o};if(!e.active||t.requestId!==e.active.requestId)return{kind:"stale"};const r=e.active;return e.active=null,t.type==="error"?(e.settledVersion=null,e.settledRequestKey=null,{kind:"active-error",isManual:r.isManual}):t.type==="success"?(e.settledVersion=r.version,e.settledRequestKey=r.requestKey,{kind:"active-success",version:r.version,targetConfigId:r.targetConfigId,isManual:r.isManual}):(e.settledVersion=null,e.settledRequestKey=null,{kind:"active-unknown",isManual:r.isManual})},hc=(e,t)=>e.active===null&&e.settledVersion!==null&&t===e.settledVersion,jn=e=>{e.active=null,e.settledVersion=null,e.settledRequestKey=null},Lr=e=>{e.version+=1,e.active=null,e.settledVersion=null,e.settledRequestKey=null};class Ie extends Error{name="AutorouteFailure";reason;constructor(t,o){super(o),this.reason=t}}const as=e=>e instanceof Ie&&(e.reason==="unsupported_board"||e.reason==="parse_error")?"AUTOROUTING_BOARD_INVALID":"AUTOROUTING_FAILED",gc=2e4,mc='The autorouter reads only KiCad 8 boards. Please add "template: kicad8" to your PCB definition.',bc=({name:e,message:t,code:o})=>e==="KicadPcbError"&&o==="kicad-version-unsupported"?new Ie("unsupported_board",mc):e==="UnsupportedBoardError"?new Ie("unsupported_board",t):e==="KicadPcbError"||e==="DsnParseError"||e==="ExtraRulesError"?new Ie("parse_error",t):new Ie("unknown",t),xc=(e,t,o,r,i)=>new Promise((a,c)=>{const d=new AbortController,p={signal:d.signal},l=()=>{d.abort(),i()},h=m=>{l(),c(m)},x=()=>h(new Ie("worker_crash","The autorouter stopped unexpectedly."));e.addEventListener("message",m=>{const y=m.data;y.id===t.id&&(y.type==="progress"?r?.(y.progress):y.type==="success"?(l(),a(y.result)):h(bc(y.error)))},p),e.addEventListener("error",x,p),e.addEventListener("messageerror",x,p);for(const m of o.cancel)m.addEventListener("abort",()=>h(m.reason),p);o.timeout.addEventListener("abort",()=>h(new Ie("timeout",`Routing did not finish within ${t.settings.timeLimitSeconds} seconds.`)),p);try{e.postMessage(t)}catch(m){h(m)}}),cs=({createWorker:e=ua,watchdog:t=o=>AbortSignal.timeout(o)}={})=>{let o,r=1;return{routePcb:async(c,{settings:d,signal:p,onProgress:l})=>{if(o)throw new Ie("unknown","Another board is still being routed.");p?.throwIfAborted();const h=e();if(!h)throw new Ie("unavailable","This browser cannot start the autorouter.");const x=new AbortController;o=x;let m=!1;const y=()=>{m||(m=!0,h.terminate(),o===x&&(o=void 0))},_=performance.now();try{return{...await xc(h,{type:"route",id:r++,pcb:c,settings:d},{cancel:p?[p,x.signal]:[x.signal],timeout:t(d.timeLimitSeconds*1e3+gc)},l,y),durationMs:performance.now()-_}}finally{y()}},dispose:()=>o?.abort()}},wc=20240108,ls="_routed",yc=e=>{const t=e.match(/\(version\s+"?(\d+)"?\s*\)/);return t?Number(t[1]):null},ds=(e,t,o)=>{if(e.startsWith("_")||e.endsWith(ls)||Object.hasOwn(t,e))return"none";const r=yc(o);return r!==null&&r>=wc?"eligible":"unsupported"},us=(e,t,o)=>ds(e,t,o)==="eligible",fs=(e,t)=>{if(!t(e))return e;let o=2;for(;t(`${e}_${o}`);)o++;return`${e}_${o}`},ps=(e,t,o,r)=>{const i=[...Object.values(o),...Object.values(r)].find(a=>a.sourceName===e);return i?i.routedName:fs(`${e}${ls}`,a=>t.includes(a)||Object.hasOwn(o,a)||Object.hasOwn(r,a))},hs=(e,t)=>{const o=Object.values(t);if(o.length===0)return{results:e,routedExposedNames:{}};const r=e?.pcbs??{},i=new Set([...Object.keys(r),...o.map(l=>l.routedName)]),a={};for(const l of o){if(!Object.hasOwn(r,l.routedName)){a[l.routedName]=l.routedName;continue}const h=fs(l.routedName,x=>i.has(x));i.add(h),a[l.routedName]=h}const c={};for(const[l,h]of Object.entries(r)){c[l]=h;for(const x of o)x.sourceName===l&&(c[a[x.routedName]]=x.pcb)}for(const l of o)Object.hasOwn(r,l.sourceName)||(c[a[l.routedName]]=l.pcb);const d={},p={};for(const l of o)d[l.sourceName]=l.dsn,p[l.sourceName]=l.ses;return{results:{...e,pcbs:c,pcbDsns:d,pcbSess:p},routedExposedNames:a}},Pr=e=>e.replace(/"(?:[^"\\]|\\.)*"|\((uuid|tstamp)\s+(?:"[^"]*"|[^\s()"]+)\s*\)|\((date)\s+"\d{4}-\d{2}-\d{2}"\s*\)/g,(t,o,r)=>o||r?`(${o??r})`:t),Ar=new WeakMap,kc=(e,t)=>{const o=e.sourcePcb;if(t===o)return!0;const r=Ar.get(e);if(r?.current===t&&r.source===o)return r.matches;const i=Pr(t)===Pr(o);return Ar.set(e,{current:t,source:o,matches:i}),i},gs=(e,t,o)=>{if(t&&!Object.hasOwn(t,e.sourceName))return"orphaned";if(o!==e.settingsKey)return"stale";const r=t?.[e.sourceName];return r===void 0||kc(e,r)?"fresh":"stale"},Dr=e=>`${e} has no connections left to route.`,Nr=e=>e===1?"1 connection is still unrouted":`${e} connections are still unrouted`,_c=(e,t)=>{const o=`Finish ${e.unrouted===1?"it":"them"} in KiCad.`;return e.stoppedBy==="time"?`Autorouting of ${e.sourceName} stopped after ${t} seconds and delivered the best partial result (${Nr(e.unrouted)}). ${o}`:`${e.routedName}.kicad_pcb is partially routed: ${Nr(e.unrouted)}. ${o}`},vc={offline:"You appear to be offline, and the autorouter needs a connection the first time it runs.",reload:"If a new version of the app was released, reload the page and try again."},jc=(e,t,o)=>{const r=o?` ${vc[o]}`:"";return`Autorouting of ${e} failed: ${t.replace(/\.$/,"")}.${r} Your other outputs are unaffected.`},$n="byConfig",ms=3e3,bs=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),zr=e=>typeof e=="string"&&e.length>0&&e!=="__proto__",$c=e=>bs(e)&&zr(e.sourceName)&&zr(e.routedName)&&typeof e.pcb=="string"&&typeof e.sourcePcb=="string"&&typeof e.dsn=="string"&&typeof e.ses=="string"&&typeof e.settingsKey=="string"&&(e.status==="complete"||e.status==="partial")&&(e.stoppedBy==="converged"||e.stoppedBy==="passes"||e.stoppedBy==="effort"||e.stoppedBy==="time")&&typeof e.unrouted=="number"&&Number.isSafeInteger(e.unrouted)&&e.unrouted>=0&&typeof e.durationMs=="number"&&Number.isFinite(e.durationMs)&&e.durationMs>=0,Cc=e=>{const t={};if(!bs(e))return t;for(const[o,r]of Object.entries(e))$c(r)&&r.routedName===o&&(t[o]=r);return t},Gn=async(e,t,o=AbortSignal.timeout(ms))=>{try{return o.aborted?!1:await new Promise(r=>{const i=indexedDB.open("ergogen:routed-pcbs",1);let a=!1;const c=p=>{a||(a=!0,o.removeEventListener("abort",d),r(p))},d=()=>c(!1);o.addEventListener("abort",d,{once:!0}),i.addEventListener("blocked",d),i.onerror=d,i.onupgradeneeded=()=>i.result.createObjectStore($n),i.onsuccess=()=>{const p=i.result;try{if(a)return;const l=p.transaction($n,e);l.oncomplete=()=>c(!0),l.onabort=d,t(l.objectStore($n))}catch{d()}finally{p.close()}}})}catch{return!1}},Or=new WeakMap,xs=()=>{try{if(typeof indexedDB!="object"||indexedDB===null)return null;let e=Or.get(indexedDB);return e||(e=new Map,Or.set(indexedDB,e)),e}catch{return null}},Sc=(e,t)=>t.aborted?Promise.resolve(!1):new Promise(o=>{let r=!1;const i=c=>{r||(r=!0,t.removeEventListener("abort",a),o(c))},a=()=>i(!1);t.addEventListener("abort",a,{once:!0}),Promise.all(e).then(()=>i(!0),()=>i(!0))}),ws=(e,t)=>{const o=xs();if(!o)return Gn("readwrite",t).then(()=>{});const r=o.get(e),a=(async()=>{r&&await r,await Gn("readwrite",t)})(),c=a.catch(()=>{});return o.set(e,c),c.finally(()=>{o.get(e)===c&&o.delete(e)}),a},ys=async e=>{const t=Object.create(null);if(!e.length)return t;const o=xs();if(!o)return{};const r=AbortSignal.timeout(ms),i=e.map(c=>o.get(c)).filter(c=>c!==void 0);return i.length&&!await Sc(i,r)?{}:await Gn("readonly",c=>{for(const d of e){const p=c.get(d);p.onsuccess=()=>{const l=Cc(p.result);Object.keys(l).length&&(t[d]=l)}}},r)?t:{}},Ec=async e=>(await ys([e]))[e]??{},Mr=async(e,t)=>{await ws(e,o=>o.put(t,e))},Fr=async e=>{await ws(e,t=>t.delete(e))},Te={trackWidthMm:.15,clearanceMm:.2,viaDiameterMm:.56,viaDrillMm:.3,edgeClearanceMm:.2,holeClearanceMm:.2,minNeckWidthMm:.15,minTrackWidthMm:.1,minClearanceMm:.1,minViaDiameterMm:.25,minViaDrillMm:.15,extraRulesJson:"",maxPasses:200,timeLimitSeconds:300,seed:1},Rc=["trackWidthMm","clearanceMm","viaDiameterMm","viaDrillMm","edgeClearanceMm","holeClearanceMm","minNeckWidthMm","minTrackWidthMm","minClearanceMm","minViaDiameterMm","minViaDrillMm"],Ic={maxPasses:{min:1,max:2e3},timeLimitSeconds:{min:10,max:1800},seed:{min:0,max:Number.MAX_SAFE_INTEGER}},ct=e=>Math.round(e*1e3),ks=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),Lc=(e,t)=>typeof e=="number"&&Number.isFinite(ct(e))&&ct(e)>=1?e:Te[t],Cn=(e,t)=>{if(typeof e!="number"||!Number.isFinite(e))return Te[t];const{min:o,max:r}=Ic[t];return Math.min(r,Math.max(o,Math.round(e)))},qt=e=>{const t=ks(e)?e:{},o=Object.fromEntries(Rc.map(r=>[r,Lc(t[r],r)]));return ct(o.viaDrillMm)>=ct(o.viaDiameterMm)&&(o.viaDiameterMm=Te.viaDiameterMm,o.viaDrillMm=Te.viaDrillMm),ct(o.minViaDrillMm)>=ct(o.minViaDiameterMm)&&(o.minViaDiameterMm=Te.minViaDiameterMm,o.minViaDrillMm=Te.minViaDrillMm),o.minNeckWidthMm=Math.min(o.minNeckWidthMm,o.trackWidthMm),{...o,extraRulesJson:typeof t.extraRulesJson=="string"?t.extraRulesJson:"",maxPasses:Cn(t.maxPasses,"maxPasses"),timeLimitSeconds:Cn(t.timeLimitSeconds,"timeLimitSeconds"),seed:Cn(t.seed,"seed")}},Pc=e=>{if(e.trim()==="")return{};let t;try{t=JSON.parse(e)}catch(o){return{error:`The advanced rules are not valid JSON: ${o instanceof Error?o.message:String(o)}`}}return ks(t)?{rules:t}:{error:"The advanced rules must be a JSON object."}},so=e=>JSON.stringify(Object.fromEntries(Object.keys(Te).map(t=>[t,e[t]]))),Kn="ergogen:config",en="ergogen:multi-config",Vn="LOCAL_STORAGE_CONFIG",Wr=5e3,_s=e=>!e||!Array.isArray(e)?e:e.filter(t=>{if(!Array.isArray(t)||t.length!==3)return!0;const[o]=t;return!(o==="outline"&&!me("outlines")||o==="template"&&!me("templates"))}),Ac=e=>{if(!e||!Array.isArray(e))return null;const t=e.some(a=>Array.isArray(a)&&a[0]==="outline"),o=e.some(a=>Array.isArray(a)&&a[0]==="template"),r=t&&!me("outlines"),i=o&&!me("templates");if(r||i){const a=[];return r&&a.push("outlines"),i&&a.push("templates"),`Custom ${a.join(" and ")} were skipped because the respective feature flags are disabled in settings.`}return null},Dc=e=>{if(!e||typeof e!="object")return null;const t=e;if(!t.pcbs||typeof t.pcbs!="object")return null;const o=t.pcbs;for(const r of Object.values(o))if(r&&typeof r=="object"&&(!r.template||r.template==="kicad5")){const i=r.footprints;if(i&&typeof i=="object"){for(const a of Object.values(i))if(a&&typeof a=="object"&&typeof a.what=="string"&&a.what.startsWith("ceoloide"))return'KiCad 5 is deprecated. Please add "template: kicad8" to your PCB definitions to avoid errors when opening PCB files with KiCad 8 or newer.'}}return null},Nc=(e,t)=>{if(e&&typeof e=="object"){const o=e;return o.points&&t?{...o,pcbs:void 0,cases:void 0}:o}return e},Hn=e=>e?.getRealtimeConfigInput?.()??e?.configInput??"",Tr="Legacy Config",zc="Legacy Config (older)",Sn=()=>({version:2,activeConfigId:null,configs:[]}),Oc=(e,t)=>{if(!e)return{container:Sn()};try{const o=JSON.parse(e);if(o&&typeof o.version=="number"){const r=(o.configs||[]).map(i=>({...i,createdAt:i.createdAt||t,updatedAt:i.updatedAt||t}));return{container:{...o,configs:r}}}}catch(o){return{container:Sn(),readError:o}}return{container:Sn()}},Ur=e=>{if(e===null)return"";let t;try{t=JSON.parse(e)}catch{return e}return typeof t=="string"?t:e},En=e=>e.trim()==="",Mc=(e,t,o)=>{const{container:r,readError:i}=Oc(e.multiConfig,t),a=Ur(e.legacyConfig),c=Ur(e.singleConfig),d=En(c)?a:c;if(En(d))return{container:r,stored:e,readError:i};const p=r.configs.some(g=>g.name===Tr),l=g=>p&&r.configs.some(L=>L.config===g),h=new Set(r.configs.map(g=>g.name)),x=(g,L)=>{let E=g;for(let R=2;h.has(E);R++)E=`${g} ${R}`;return h.add(E),{id:o(),name:E,config:L,createdAt:t,updatedAt:t}},m=[{name:zc,text:a===d?"":a},{name:Tr,text:d}].filter(({text:g})=>!En(g)&&!l(g)).map(({name:g,text:L})=>x(g,L)),y={...e,legacyConfig:null,singleConfig:null};if(m.length===0)return{container:r,stored:y,readError:i};const _={version:2,activeConfigId:p?r.activeConfigId:m[m.length-1].id,configs:[...r.configs,...m]};return{container:_,stored:{...y,multiConfig:JSON.stringify(_)},readError:i}},ot=(e,t)=>{if(typeof window>"u")return t;try{const o=localStorage.getItem(e);return o!==null?JSON.parse(o):t}catch{return t}},Rn=()=>({debug:ot("ergogen:config:debug",!1),autoGen:ot("ergogen:config:autoGen",!0),autoGen3D:ot("ergogen:config:autoGen3D",!0),kicanvasPreview:ot("ergogen:config:kicanvasPreview",!0),stlPreview:ot("ergogen:config:stlPreview",!0),autorouting:ot("ergogen:config:autorouting",!1),sendUsageMetrics:an()}),vs=u.createContext(null),$t=()=>typeof window<"u"&&window.crypto&&window.crypto.randomUUID?window.crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,e=>{const t=Math.random()*16|0;return(e==="x"?t:t&3|8).toString(16)}),In=(e,t)=>{let o=0;for(const r of e){const i=r.name.match(t);if(i){const a=parseInt(i[1],10);!isNaN(a)&&a>o&&(o=a)}}return o+1},tn="ergogen:deleted-config",ao=e=>ne(e instanceof Error?e:String(e),!1,"config_storage","CONFIG_STORAGE_FAILED"),Fc=e=>{try{const t=localStorage.getItem(tn),o={version:1,configs:[]};if(t){const i=JSON.parse(t);i&&Array.isArray(i.configs)&&(o.configs=i.configs,i.version!==void 0&&(o.version=i.version))}const r={...e,deletedAt:new Date().toISOString()};o.configs.push(r),localStorage.setItem(tn,JSON.stringify(o))}catch(t){ao(t)}},Br=()=>{try{const e=localStorage.getItem(tn);if(!e)return;const t=JSON.parse(e);if(!t||!Array.isArray(t.configs))return;let o=t.configs;const r=Date.now(),i=2160*60*60*1e3;o=o.filter(c=>{const d=new Date(c.deletedAt).getTime();return r-d<=i}),o.length>100&&(o.sort((c,d)=>{const p=new Date(c.updatedAt).getTime(),l=new Date(d.updatedAt).getTime();return p-l}),o=o.slice(o.length-100));const a={version:t.version||1,configs:o};localStorage.setItem(tn,JSON.stringify(a))}catch(e){ao(e)}},Gr=e=>{if(!e)return;let t="";if(typeof e=="string")t=e;else if(Array.isArray(e))t=e.join("");else return;return t=t.replace(/width="[^"]+"/,'width="284px"').replace(/height="[^"]+"/,'height="134px"'),t=t.replace(/<svg/,'<svg style="background-color: rgb(51,51,51);"'),t=t.replaceAll(/stroke="#000"/g,'stroke="#AAA"'),t=t.replaceAll(/stroke:#000/g,"stroke:#AAA"),t},je=(e,t,o=2)=>{if(typeof window>"u")return;const r={version:o,activeConfigId:t,configs:e};localStorage.setItem(en,JSON.stringify(r))},Wc=()=>{if(typeof window>"u")return{version:2,activeConfigId:null,configs:[]};const e={multiConfig:localStorage.getItem(en),legacyConfig:localStorage.getItem(Vn),singleConfig:localStorage.getItem(Kn)},t=Mc(e,new Date().toISOString(),$t);t.readError&&ao(t.readError);const o=[[en,"multiConfig"],[Vn,"legacyConfig"],[Kn,"singleConfig"]];for(const[r,i]of o){const a=t.stored[i];a!==e[i]&&(a===null?localStorage.removeItem(r):localStorage.setItem(r,a))}return t.container},Tc=({initialInjectionInput:e,hashError:t,autorouterFactory:o=cs,children:r})=>{const[i]=u.useState(()=>{if(typeof window>"u")return!1;const b=localStorage.getItem(Vn),k=localStorage.getItem(Kn);return!!(b||k)}),[a]=u.useState(()=>{if(typeof window>"u")return 2;const b=localStorage.getItem(en);if(b)try{const k=JSON.parse(b);if(k&&typeof k.version=="number")return k.version}catch(k){console.warn("Failed to parse loaded version:",k)}return 1}),[c]=u.useState(()=>Wc()),[d,p]=u.useState(()=>c.configs),[l,h]=u.useState(()=>c.activeConfigId),[x,m]=u.useState(!1),[y,_]=u.useState(null),[g,L]=u.useState(()=>{if(c.activeConfigId){const b=c.configs.find(k=>k.id===c.activeConfigId);return b?b.config:""}return""}),E=u.useRef(d),R=u.useRef(l),C=u.useRef(x),S=u.useRef(y),A=u.useRef(g),[O,z]=u.useState(0),v=u.useRef(0),M=u.useCallback(()=>{v.current+=1,z(v.current)},[]),F=u.useCallback(()=>v.current,[]);u.useEffect(()=>{E.current=d},[d]),u.useEffect(()=>{R.current=l,C.current=x},[l,x]),u.useEffect(()=>{S.current=y},[y]),u.useEffect(()=>{A.current=g},[g]);const D=u.useRef(g);u.useEffect(()=>{D.current=g},[g]);const w=u.useCallback(b=>{D.current=b},[]),I=u.useCallback(()=>D.current,[]),W=u.useRef(void 0),P=u.useRef(null),N=u.useRef(null),q=u.useCallback(()=>{N.current&&(clearTimeout(N.current.timeoutId),N.current=null)},[]),H=u.useCallback(()=>{const b=N.current;b&&(q(),B(b.name,b.payload))},[q]),Z=u.useCallback(()=>{if(H(),P.current){const{timeoutId:b,payload:k,configId:$}=P.current;clearTimeout(b),B("keyboard_generated",k),W.current=$,P.current=null}},[H]),ee=u.useCallback(()=>{W.current=void 0,H(),P.current&&(clearTimeout(P.current.timeoutId),P.current=null)},[H]),[V,U]=kr("ergogen:injection",e),[Q,Y]=u.useState(null),[ae,ue]=u.useState(null),[be,we]=u.useState(null),[_e,Le]=u.useState(null),[Pe,Ze]=u.useState(null),Nt=u.useRef(Pe);Nt.current=Pe;const[zt,Qe]=u.useState(0),Se=u.useRef(lc()),Ot=u.useRef(null),[Ce,j]=u.useState({}),J=u.useRef(Ce),[oe,ce]=u.useState({}),te=u.useRef(oe),[re,Ee]=u.useState({}),fo=u.useRef(null),ut=u.useRef([]),et=u.useRef(new Map),Mt=u.useRef(!1),He=u.useRef(0),ft=u.useRef(null),tt=u.useCallback(()=>{He.current+=1,ft.current=null,ut.current=[],Mt.current=!1;for(const b of et.current.values())b.abort();et.current.clear(),J.current={},j({}),te.current={},ce({}),Ee({})},[]),Ae=u.useCallback(()=>{Ot.current?.cancel(),Lr(Se.current),Ze(null),ge(!1),ye(!1),tt()},[tt]),[Ne,po]=kr("ergogen:settings",Rn()),ze=Ne?.debug??!1,Oe=Ne?.autoGen??!0,Me=Ne?.autoGen3D??!0,pt=Ne?.kicanvasPreview??!0,Je=Ne?.stlPreview??!0,ho=u.useRef(Je);ho.current=Je;const[Ue,Ks]=u.useState(an),Be=u.useRef(Ne);Be.current=Ne;const go=u.useRef(Oe);go.current=Oe;const fn=u.useRef(Ue);fn.current=Ue;const fe=u.useCallback(b=>{const k=Be.current||Rn(),$=b(k);Be.current=$,po($)},[po]),mo=u.useCallback(b=>{fe(k=>{const $=typeof b=="function"?b(k.debug):b;return{...k,debug:$}})},[fe]),bo=u.useCallback(b=>{fe(k=>{const $=typeof b=="function"?b(k.autoGen):b;return{...k,autoGen:$}})},[fe]),xo=u.useCallback(b=>{fe(k=>{const $=typeof b=="function"?b(k.autoGen3D):b;return{...k,autoGen3D:$}})},[fe]),wo=u.useCallback(b=>{fe(k=>{const $=typeof b=="function"?b(k.kicanvasPreview):b;return{...k,kicanvasPreview:$}})},[fe]),yo=u.useCallback(b=>{fe(k=>{const $=typeof b=="function"?b(k.stlPreview):b;return{...k,stlPreview:$}})},[fe]),qe=Ne?.autorouting??!1,ko=Ne?.autoroutingSettings,_o=u.useMemo(()=>qt(ko),[ko]),vo=He.current;u.useEffect(()=>{if(!qe||x||!l)return;const b=J.current;if(Object.keys(b).length)return;const k=Ec(l).then($=>{vo!==He.current||l!==R.current||b!==J.current||!Object.keys($).length||(J.current=$,j($))});return ft.current=k,()=>{ft.current=null}},[l,qe,x,vo]);const Ft=u.useCallback(b=>{J.current=b,j(b);const k=R.current;!k||C.current||(Object.keys(b).length?Mr(k,b):Fr(k))},[]),jo=u.useCallback(b=>{const k=Be.current||Rn(),$=typeof b=="function"?b(k.autorouting??!1):b;fe(T=>({...T,autorouting:$})),$||tt()},[fe,tt]),$o=u.useCallback(b=>{fe(k=>({...k,autoroutingSettings:qt(b)}))},[fe]),Co=u.useCallback(()=>{fe(b=>({...b,autoroutingSettings:{...Te}}))},[fe]),Fe=u.useCallback((b,k)=>{Ee($=>{if(k!==null)return{...$,[b]:k};if(!Object.hasOwn($,b))return $;const{[b]:T,...K}=$;return K})},[]),pn=u.useCallback((b,k)=>{const $=te.current[b];$&&(te.current={...te.current,[b]:{...$,...k}},ce(te.current))},[]),ht=u.useCallback(b=>{if(!Object.hasOwn(te.current,b))return;const{[b]:k,...$}=te.current;te.current=$,ce($)},[]),So=u.useCallback(async(b,k)=>{const{sourceName:$,routedName:T}=b,K=new AbortController;et.current.set(T,K),pn(T,{state:"routing"});const X=()=>k===He.current&&!K.signal.aborted;try{fo.current??=o();const G=await fo.current.routePcb(b.sourcePcb,{settings:b.settings,signal:K.signal,onProgress:({phase:se,pass:pe,conflicts:le,netsRouted:Ke,netsTotal:Xs})=>{const xn={phase:se,pass:pe,conflicts:le,netsRouted:Ke,netsTotal:Xs},Zs=te.current[T],Qs=Object.keys(xn).some(yr=>Zs?.[yr]!==xn[yr]);X()&&Qs&&pn(T,xn)}});if(ft.current&&await ft.current,!X())return;if(ht(T),G.pcb===b.sourcePcb){Fe($,Dr($));return}const ie={sourceName:$,routedName:T,pcb:G.pcb,dsn:G.dsn,ses:G.ses,sourcePcb:b.sourcePcb,settingsKey:b.settingsKey,status:G.status,unrouted:G.unrouted,stoppedBy:G.stoppedBy,durationMs:G.durationMs},he={};for(const[se,pe]of Object.entries(J.current))pe.sourceName!==$&&(he[se]=pe);he[T]=ie,Ft(he),B("autorouting_completed",{duration_ms:Math.round(G.durationMs),status:G.status,nets_total:G.netsTotal,unrouted:G.unrouted,stopped_by:G.stoppedBy}),Fe($,G.status==="partial"?_c(ie,b.settings.timeLimitSeconds):null)}catch(G){if(!X())return;ht(T);const ie=G instanceof Ie?G.reason:"unknown";if(B("autorouting_failed",{reason:ie}),ie==="no_nets"){Fe($,Dr($));return}const he=G instanceof Error?G.message:String(G);ne(he,!1,"autorouter",as(G));const pe=typeof navigator<"u"&&navigator.onLine===!1?"offline":"reload";Fe($,jc($,he,ie==="worker_crash"?pe:void 0))}finally{et.current.get(T)===K&&et.current.delete(T)}},[o,pn,ht,Fe,Ft]),Eo=u.useCallback(async()=>{if(Mt.current)return;Mt.current=!0;const b=He.current;for(;b===He.current;){const k=ut.current.shift();if(k===void 0)break;const $=te.current[k];$&&await So($,b)}b===He.current&&(Mt.current=!1)},[So]),Ro=u.useCallback(b=>{if(!(Be.current?.autorouting??!1))return;const k=Nt.current?.pcbs,$=k?.[b];if(typeof $!="string"||!us(b,J.current,$))return;const T=te.current;if(Object.values(T).some(G=>G.sourceName===b))return;const K=qt(Be.current?.autoroutingSettings),X=ps(b,Object.keys(k??{}),J.current,T);Fe(b,null),te.current={...T,[X]:{sourceName:b,routedName:X,sourcePcb:$,settings:K,settingsKey:so(K),state:"queued"}},ce(te.current),ut.current.push(X),Eo()},[Eo,Fe]),Io=u.useCallback(b=>{(Be.current?.autorouting??!1)&&(ut.current=ut.current.filter(k=>k!==b),et.current.get(b)?.abort(),ht(b))},[ht]),Lo=u.useCallback(b=>{if(!(Be.current?.autorouting??!1)||!Object.hasOwn(J.current,b))return;const{[b]:k,...$}=J.current;Ft($),Fe(k.sourceName,null)},[Ft,Fe]),Po=u.useCallback(()=>Ee({}),[]),{results:Ao,routedExposedNames:Do}=u.useMemo(()=>hs(Pe,Ce),[Pe,Ce]),No=Object.keys(oe).length>0,zo=Object.values(re).join(`
`)||null,gt=u.useCallback((b,k,$)=>{if(q(),$||!go.current){B(b,k);return}const T=setTimeout(()=>{N.current=null,B(b,k)},Wr);N.current={name:b,payload:k,timeoutId:T}},[q]),Oo=u.useCallback(b=>{const k=typeof b=="function"?b(fn.current):b;fn.current=k,va(k),Ks(k),fe($=>({...$,sendUsageMetrics:k}))},[fe]);u.useEffect(()=>{Ji()},[Ue]);const[Ge,Mo]=u.useState(!1),[Fo,Vs]=u.useState(!1),[Wo,To]=u.useState(!1),[Uo,Bo]=u.useState(!0),[Go,Ko]=u.useState(!0),[Vo,ge]=u.useState(!1),[Ho,mt]=u.useState(!1),ve=u.useRef(null),Re=u.useRef(null),hn=u.useRef(!1),[Jo,ye]=u.useState(!1),qo=u.useRef(!0),gn=u.useRef(null);u.useEffect(()=>{Br()},[]),u.useEffect(()=>{t&&Y(t)},[t]);const mn=u.useRef(null),Hs=u.useCallback(b=>{mn.current=b,Y(b)},[]),Yo=u.useCallback(()=>{mn.current=null,Y(null)},[]),Xo=u.useCallback(()=>ue(null),[]),Zo=u.useCallback(()=>we(null),[]),Qo=u.useCallback(()=>Le(null),[]),er=u.useCallback(b=>{const k=b.data;hc(Se.current,k.configVersion)&&(k.type==="error"?(ne(k.error||"Unknown worker error",!1,"jscad_worker","STL_CONVERSION_FAILED"),ye(!1),ge(!1)):k.type==="success"&&k.results&&(Ze(k.results),Qe($=>$+1),ye(!1),ge(!1)))},[]),tr=u.useRef(er);tr.current=er;const Wt=u.useCallback(()=>{Re.current&&(Re.current.terminate(),Re.current=null);const b=Bi();return b?(hn.current=!1,b.onmessage=k=>tr.current(k),b.onerror=k=>{b.terminate(),Re.current===b&&(Re.current=null),hn.current=!0,ye(!1),ge(!1),ne(k.message||"Worker crash",!1,"jscad_worker","STL_WORKER_FAILED")},Re.current=b):ne("The browser cannot start a worker",!1,"jscad_worker","STL_WORKER_FAILED"),b},[]),nr=u.useCallback(b=>{const k=b.data,$=pc(Se.current,k);if($.kind==="background-preview"){const T=$.configId;if(k.type==="success"&&k.results){const K=k.results,X=K.outlines?.preview?.svg||K.demo?.svg,G=Gr(X);G&&p(ie=>{const he=ie.map(se=>se.id===T?{...se,previewSvg:G}:se);return je(he,R.current,2),he})}else k.type==="error"&&console.warn(`Background generation failed for config ${T}:`,k.error);return}if($.kind!=="stale"){if($.kind==="active-error"){const T=k.type==="error"&&k.error||"Unknown worker error",K=k.type==="error"?k.code:"UNCLASSIFIED";ne(T,!1,"ergogen_worker",K),Y(T),ge(!1),ye(!1),gt("generation_failed",{error_code:K,error_kind:It[K].kind,stored_configs_count:E.current.length,trigger:$.isManual?"manual":"auto"},$.isManual);return}if($.kind==="active-success")if(k.type==="success"&&k.warnings&&k.warnings.length>0&&ue(T=>(T?T+`
`:"")+k.warnings.join(`
`)),k.type==="success"&&k.results){const T=k.results,K=gn.current?performance.now()-gn.current:0;gt("generation_completed",{duration_ms:Math.round(K),points_count:T.points?Object.keys(T.points).length:0,pcbs_count:T.pcbs?Object.keys(T.pcbs).length:0,cases_count:T.cases?Object.keys(T.cases).length:0,has_outlines:!!T.outlines,stored_configs_count:E.current.length,trigger:$.isManual?"manual":"auto"},$.isManual);try{const se=ke.dump(T.canonical||{}),pe=ke.dump(T.points||{}),le=Aa(se,pe,Math.round(K),W.current);if(le.config_id!==W.current){P.current&&clearTimeout(P.current.timeoutId);const Ke=setTimeout(()=>{B("keyboard_generated",le),W.current=le.config_id,P.current=null},Wr);P.current={timeoutId:Ke,payload:le,configId:le.config_id}}}catch(se){console.error("Failed to generate keyboard configuration analytics:",se)}const X=T.outlines?.preview?.svg||T.demo?.svg,G=Gr(X),ie=$.targetConfigId;G&&ie&&p(se=>{const pe=se.map(le=>le.id===ie?{...le,previewSvg:G}:le);return je(pe,R.current,2),pe});let he=!1;if(ho.current&&T.cases&&Object.keys(T.cases).length>0){for(const pe of Object.keys(T.cases))T.cases[pe]?.jscad&&(T.cases[pe].stl=void 0);const se=Re.current??(hn.current?Wt():null);if(se){he=!0,ye(!0);const pe={type:"batch_jscad_to_stl",results:T,configVersion:$.version};se.postMessage(pe)}}Ze(T),Qe(se=>se+1),he||(ye(!1),ge(!1))}else ye(!1),ge(!1);else ge(!1),ye(!1)}},[gt,Wt]),or=u.useRef(nr);or.current=nr;const nt=u.useCallback(()=>{ve.current&&(ve.current.terminate(),ve.current=null,mt(!1));const b=oo();return b?(b.onmessage=k=>or.current(k),b.onerror=k=>{b.terminate(),ve.current===b&&(ve.current=null,mt(!1));const $=k.message||"Ergogen worker error";jn(Se.current),Y($),ge(!1),ye(!1),ne(k.message||"Worker crash",!1,"ergogen_worker","GENERATION_WORKER_FAILED")},ve.current=b,mt(!0)):(mt(!1),ne("The browser cannot start a worker",!1,"ergogen_worker","GENERATION_WORKER_FAILED")),b},[]);u.useEffect(()=>(ve.current||nt(),Re.current||Wt(),()=>{ve.current&&(ve.current.terminate(),ve.current=null,mt(!1)),Re.current&&(Re.current.terminate(),Re.current=null),tt()}),[nt,Wt,tt]),u.useEffect(()=>{const b=()=>{document.visibilityState==="hidden"&&Z()};return window.addEventListener("visibilitychange",b),window.addEventListener("pagehide",Z),()=>{window.removeEventListener("visibilitychange",b),window.removeEventListener("pagehide",Z),Z()}},[Z]);const bn=u.useRef({debug:ze,autoGen:Oe,autoGen3D:Me,kicanvasPreview:pt,stlPreview:Je,autorouting:qe,sendUsageMetrics:Ue});u.useEffect(()=>{const b={debug:ze,autoGen:Oe,autoGen3D:Me,kicanvasPreview:pt,stlPreview:Je,autorouting:qe,sendUsageMetrics:Ue},{sendUsageMetrics:k,...$}=b;if(qo.current)qo.current=!1,bn.current=b,B("settings_loaded",{...$});else{const T=bn.current,K=Object.keys(b).find(X=>b[X]!==T[X]);bn.current=b,B("setting_changed",{...K?{setting_name:K,setting_value:b[K]}:{},...$})}},[ze,Oe,Me,pt,Je,qe,Ue]);const rr=u.useCallback(b=>{let k="UNKNOWN",$=null;try{$=JSON.parse(b),k="json"}catch{}try{$=ke.load(b),k="yaml"}catch{}return[k,$]},[]),Tt=u.useCallback(async(b,k,$={pointsonly:!0})=>{const T=b===void 0||b===A.current?D.current??A.current:b;if(!T)return;const K=_s(k),X=Ir(T,K,!!$.pointsonly,ze),G=$.pointsonly?Ir(T,K,!1,ze):void 0;if(uc(Se.current,X,$.skipIfCurrent,G))return;const[,ie]=rr(T);Y(le=>le===mn.current?le:null),ue(null),we(null),ye(!1),ge(!0),gn.current=performance.now();const he=Dc(ie);he&&ue(he);const se=Ac(k);se&&we(se);const pe=Nc(ie,$.pointsonly)||T;try{const le=ve.current??nt();if(!le){jn(Se.current),ge(!1),ye(!1),Y("Worker not available for processing request.");return}const Ke=fc(Se.current,{requestKey:X,targetConfigId:C.current?null:R.current,isManual:!!$.isManual});le.postMessage({type:"generate",inputConfig:pe,injectionInput:K,requestId:Ke.requestId,options:{debug:ze,svg:!0}})}catch(le){jn(Se.current),ge(!1),ye(!1);const Ke=typeof le=="string"?le:String(le);Y(Ke),ne(Ke,!1,"ergogen_worker"),gt("generation_failed",{error_code:"UNCLASSIFIED",error_kind:It.UNCLASSIFIED.kind,stored_configs_count:E.current.length,trigger:$.isManual?"manual":"auto"},!!$.isManual);return}},[rr,Y,ue,we,ge,ze,gt,nt]),We=u.useMemo(()=>Di((b,k,$={pointsonly:!0})=>{ve.current&&Tt(b,k,{...$,skipIfCurrent:!0}).catch($e(Y,"Failed to generate"))},300),[Tt]);Ot.current=We;const Ye=u.useCallback(async(b,k,$={pointsonly:!0})=>{We.cancel(),await Tt(b,k,$)},[We,Tt]),Ut=u.useCallback(b=>{const $=`Shared Config ${In(E.current,/^Shared\s+Config\s+(\d+)$/)}`,T=$t(),K=new Date().toISOString(),X={id:T,name:$,config:b,createdAt:K,updatedAt:K},G=[...E.current,X];p(G),E.current=G,h(T),R.current=T,C.current=!1,S.current=null,A.current=b,D.current=b,m(!1),_(null),je(G,T),Object.keys(J.current).length&&Mr(T,J.current)},[]),Bt=u.useCallback(b=>{const k=A.current,$=typeof b=="function"?b(k):b;if($!==k)if(A.current=$,D.current=$,L($),C.current)$!==S.current&&Ut($||"");else{const T=R.current;if(T){const K=E.current.map(X=>X.id===T?{...X,config:$||"",updatedAt:new Date().toISOString()}:X);E.current=K,p(K),je(K,T)}else{const X=`Untitled ${In(E.current,/^Untitled\s+(\d+)$/)}`,G=$t(),ie=new Date().toISOString(),he={id:G,name:X,config:$||"",createdAt:ie,updatedAt:ie},se=[...E.current,he];E.current=se,R.current=G,p(se),h(G),je(se,G)}}},[Ut]),ir=u.useCallback(b=>{if(ee(),Ae(),b===null)M(),h(null),R.current=null,C.current=!1,S.current=null,m(!1),_(null),L(""),A.current="",D.current="",je(E.current,null);else{const k=E.current.find($=>$.id===b);k&&(M(),h(b),R.current=b,C.current=!1,S.current=null,m(!1),_(null),L(k.config),A.current=k.config,D.current=k.config,je(E.current,b),B("config_selected",{stored_configs_count:E.current.length}))}},[ee,Ae,M]),sr=u.useCallback((b,k)=>{M(),ee(),Ae();const $=In(E.current,/^Untitled\s+(\d+)$/),T=k||`Untitled ${$}`,K=$t(),X=new Date().toISOString(),G={id:K,name:T,config:b,createdAt:X,updatedAt:X},ie=[...E.current,G];return p(ie),h(K),m(!1),_(null),L(b),B("config_created",{stored_configs_count:ie.length}),E.current=ie,R.current=K,C.current=!1,S.current=null,A.current=b,D.current=b,je(ie,K),K},[ee,Ae,M]),ar=u.useCallback((b,k)=>{const $=k.trim();if(!$)return Y("Configuration name cannot be empty"),!1;const T=E.current.find(G=>G.id===b);if(!T)return!1;if(T.name===$)return!0;if(E.current.some(G=>G.id!==b&&G.name.trim().toLowerCase()===$.toLowerCase()))return Y(`A configuration named "${$}" already exists.`),!1;const X=E.current.map(G=>G.id===b?{...G,name:$,updatedAt:new Date().toISOString()}:G);return p(X),E.current=X,je(X,R.current),B("config_renamed",{stored_configs_count:X.length}),!0},[Y]),cr=u.useCallback(b=>{ee(),Ae();const k=E.current.find($=>$.id===b);if(k){M();const $=$t(),T=new Date().toISOString(),K={id:$,name:`${k.name} (Copy)`,config:k.config,createdAt:T,updatedAt:T},X=[...E.current,K];p(X),h($),m(!1),_(null),L(k.config),E.current=X,R.current=$,C.current=!1,S.current=null,A.current=k.config,D.current=k.config,je(X,$),B("config_duplicated",{stored_configs_count:X.length})}},[ee,Ae,M]),lr=u.useCallback(b=>{const k=C.current;k||ee();const $=R.current,T=E.current.find(ie=>ie.id===b),K=E.current.filter(ie=>ie.id!==b);p(K),E.current=K;const X=$===b;K.length===0||X?(h(null),R.current=null,k||(M(),Ae(),L(""),A.current="",D.current=""),je(K,null)):je(K,$),T&&(Fc(T),Fr(b)),B("config_deleted",{stored_configs_count:K.length})},[ee,Ae,M]),dr=u.useCallback(b=>{M(),ee(),Ae(),C.current=!0,S.current=b,A.current=b,D.current=b,m(!0),_(b),L(b)},[ee,Ae,M]),ur=u.useCallback(()=>{C.current&&Ut(A.current||"")},[Ut]),fr=u.useCallback(()=>{Br()},[]),pr=u.useMemo(()=>{if(x)return"Shared Config";if(l){const b=d.find(k=>k.id===l);return b?b.name:""}return""},[x,l,d]),Js=u.useMemo(()=>({setInjectionInput:U,setConfigInput:Bt,generateNow:Ye,getCurrentInjections:()=>V||[],setError:Y}),[V,Ye,U,Bt,Y]),{currentConflict:hr,processInjectionsWithConflictResolution:qs,handleConflictResolution:gr,handleConflictCancel:mr}=cn(Js),{isLoading:br}=cc({processInjectionsWithConflictResolution:qs,setError:Y,showAddressError:Hs}),xr=u.useRef(null);u.useEffect(()=>{if(t||br)return;const b=new URLSearchParams(window.location.search);!is(b)&&g&&(xr.current=R.current,Ye(g,V,{pointsonly:!1}).catch($e(Y,"Failed to generate")))},[br]);const wr=u.useRef(Ge);u.useEffect(()=>{wr.current&&!Ge&&(Lr(Se.current),ge(!1),ye(!1),nt(),g&&Ye(g,V,{pointsonly:!Me}).catch($e(Y,"Failed to generate"))),wr.current=Ge},[Ge,g,V,Me,Ye,nt]),u.useEffect(()=>(localStorage.setItem("ergogen:injection",JSON.stringify(V)),Oe&&!Ge?We(g,V,{pointsonly:!Me}):We.cancel(),()=>{We.cancel()}),[g,V,Oe,Me,Ge,We]),u.useEffect(()=>{Ho&&(a===1||i)&&(console.log("Version 1 or legacy configuration detected on load. Triggering background preview generation for all configs missing a preview SVG..."),je(E.current,R.current,2),E.current.forEach(b=>{!b.previewSvg&&b.id!==xr.current&&(console.log(`Triggering background preview generation for: ${b.name}`),ve.current?.postMessage({type:"generate",inputConfig:b.config,requestId:`background-preview-${b.id}`,options:{debug:!0,svg:!0}}))}))},[Ho,a,i]);const Ys=u.useMemo(()=>({configInput:g,getRealtimeConfigInput:I,updateRealtimeConfigInput:w,setConfigInput:Bt,configs:d,activeConfigId:l,activeConfigName:pr,isPreview:x,documentVersion:O,getDocumentVersion:F,selectConfig:ir,createNewConfig:sr,renameConfig:ar,duplicateConfig:cr,deleteConfig:lr,loadPreview:dr,savePreviewConfig:ur,pruneDeletedConfigs:fr,injectionInput:V,setInjectionInput:U,processInput:We,generateNow:Ye,error:Q,setError:Y,clearError:Yo,deprecationWarning:ae,clearWarning:Xo,skippedWarning:be,clearSkippedWarning:Zo,info:_e,setInfo:Le,clearInfo:Qo,results:Ao,hasRawResults:Pe!==null,resultsVersion:zt,setResultsVersion:Qe,showSettings:Ge,setShowSettings:Mo,isBulkDownloadOpen:Fo,setIsBulkDownloadOpen:Vs,showSideNav:Wo,setShowSideNav:To,showConfig:Uo,setShowConfig:Bo,showDownloads:Go,setShowDownloads:Ko,debug:ze,setDebug:mo,autoGen:Oe,setAutoGen:bo,autoGen3D:Me,setAutoGen3D:xo,kicanvasPreview:pt,setKicanvasPreview:wo,stlPreview:Je,setStlPreview:yo,autorouting:qe,setAutorouting:jo,autoroutingSettings:_o,setAutoroutingSettings:$o,resetAutoroutingSettings:Co,routedPcbs:Ce,routedExposedNames:Do,routingJobs:oe,routingNotices:re,routingWarning:zo,clearRoutingWarning:Po,isRouting:No,startAutoroute:Ro,cancelAutoroute:Io,deleteRoutedPcb:Lo,sendUsageMetrics:Ue,setSendUsageMetrics:Oo,isGenerating:Vo,setIsGenerating:ge,isJscadConverting:Jo,currentConflict:hr,handleConflictResolution:gr,handleConflictCancel:mr}),[g,I,w,Bt,d,l,pr,x,O,F,ir,sr,ar,cr,lr,Fo,dr,ur,fr,V,U,We,Ye,Q,Y,Yo,ae,Xo,be,Zo,_e,Le,Qo,Ao,Pe,zt,Qe,Ge,Mo,Wo,To,Uo,Bo,Go,Ko,ze,mo,Oe,bo,Me,xo,pt,wo,Je,yo,qe,jo,_o,$o,Co,Ce,Do,oe,re,zo,Po,No,Ro,Io,Lo,Ue,Oo,Vo,ge,Jo,hr,gr,mr]);return n.jsx(vs.Provider,{value:Ys,children:r})},De=()=>u.useContext(vs),Uc=({className:e,options:t,"data-testid":o,"aria-label":r})=>{const i=De(),a=u.useRef(null),c={configInput:void 0,setConfigInput:(A=>{}),updateRealtimeConfigInput:A=>{},injectionInput:void 0,generateNow:(async()=>{}),setError:A=>{},activeConfigId:null,isPreview:!1,documentVersion:0,getDocumentVersion:()=>0},{configInput:d,updateRealtimeConfigInput:p,setConfigInput:l,injectionInput:h,generateNow:x,setError:m,activeConfigId:y,isPreview:_,documentVersion:g=0,getDocumentVersion:L=()=>g}=i??c,E=u.useRef({updateRealtimeConfigInput:p,setConfigInput:l,injectionInput:h,generateNow:x,setError:m,getDocumentVersion:L});E.current={updateRealtimeConfigInput:p,setConfigInput:l,injectionInput:h,generateNow:x,setError:m,getDocumentVersion:L};const R=u.useRef(Di((A,O)=>{E.current.getDocumentVersion()===O&&E.current.setConfigInput(A)},500)).current;u.useEffect(()=>()=>{R.cancel()},[R,y,_,g]),u.useEffect(()=>{if(a.current){if(a.current.hasTextFocus())return;const A=a.current.getValue();d!==void 0&&d!==A&&a.current.setValue(d)}},[d]);const C=u.useCallback(A=>{if(A===void 0)return;const O=E.current.getDocumentVersion();p(A),R(A,O)},[R,p]),S=(A,O)=>{a.current=A,A.onDidBlurEditorText(()=>{R.flush()}),A.addAction({id:"generate-config",label:"Generate",keybindings:[O.KeyMod.CtrlCmd|O.KeyCode.Enter],run:()=>{const{updateRealtimeConfigInput:z,setConfigInput:v,injectionInput:M,generateNow:F,setError:D}=E.current,w=A.getValue();R.cancel(),z(w),v(w),B("shortcut_used",{action:"generate"}),F(w,M,{pointsonly:!1,isManual:!0}).catch($e(D,"Failed to generate"))}})};return i?n.jsx("div",{className:e,"data-testid":o,"aria-label":r,children:n.jsx(Ni,{height:"100%",defaultLanguage:"yaml",language:"yaml",onChange:C,onMount:S,defaultValue:d,theme:"ergogen-theme",options:t||void 0},`${_?"preview":y||"preview"}-${g}`)}):null},Bc=e=>/^\s*</.test(e),Gc=`const svg = require('../svg');

module.exports = svg.outline([
    ""  // Add your SVG path(s) here
]);`,co=(e,t)=>e==="outline"&&Bc(t)?".svg":".js",Kc=({className:e,options:t,injection:o,setInjection:r,"data-testid":i,"aria-label":a})=>{const c=De(),d=l=>{if(!l)return;const h={...o,content:l};r(h)};if(!c)return null;const p=co(o.type,o.content)===".svg"?"xml":"javascript";return n.jsx(Vc,{className:e,"data-testid":i,"aria-label":a,children:n.jsx(Ni,{height:"100%",language:p,onChange:d,value:o.content,theme:"ergogen-theme",options:t||void 0})})},Vc=f.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  margin-left: 0.5rem;
`,s={colors:{accent:"#28a745",accentDark:"#1e8e1e",accentDarker:"#1e7e34",accentSecondary:"#239923",background:"#222222",backgroundLight:"#2a2a2a",backgroundLighter:"#333333",border:"#3f3f3f",text:"#ffffff",textDark:"#ccc",textDarker:"#aaa",textDarkest:"#666",error:"#ff6d6d",errorDark:"#a31111",warning:"hsl(45, 100%, 90%)",warningDark:"hsl(32, 79%, 40%)",warningIcon:"hsl(45, 100%, 55%)",info:"hsl(206, 94%, 92%)",infoDark:"hsl(206, 100%, 30%)",success:"hsl(120, 73%, 92%)",successDark:"hsl(120, 50%, 35%)",white:"#fff",buttonHover:"#3f3f3f",badgeFootprint:"#007bff",badgeOutline:"#e83e8c",badgeTemplate:"#fd7e14",resizeHandleTint:"#e6e1ff"},fonts:{body:"'Roboto', sans-serif",code:"source-code-pro, Menlo, Monaco, Consolas, 'Courier New', monospace"},fontSizes:{xs:"0.4rem",sm:"0.8rem",base:"1rem",lg:"1.2rem",iconMedium:"16px",iconLarge:"24px",bodySmall:"13px",h1:"2.5rem",h2:"2rem",h3:"1.5rem"},fontWeights:{regular:400,semiBold:600,bold:700},spacing:{buttonGap:"10px"},buttonSizes:{large:{padding:"1rem 2rem",fontSize:"1rem"},medium:{padding:"0.7rem 1.4rem",fontSize:"1rem"},small:{padding:"8px 12px",fontSize:"0.8rem"},icon:{padding:"8px 12px",fontSize:"0.4rem"}}},js=260,Yt=8,Kr=6,Hc=f.button`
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
`,Jc=f.div`
  position: fixed;
  z-index: 1100;
  width: min(${js}px, 100vw - ${2*Yt}px);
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
`,qc=e=>{const t=Math.min(js,window.innerWidth-2*Yt),o=e.left+e.width/2-t/2,r=Math.max(Yt,Math.min(o,window.innerWidth-t-Yt));return e.top>window.innerHeight/2?{left:r,bottom:window.innerHeight-e.top+Kr}:{left:r,top:e.bottom+Kr}},Yc=({label:e,icon:t,color:o,children:r})=>{const[i,a]=u.useState(null),c=u.useRef(null),d=u.useRef(null),p=u.useRef(null),l=u.useId(),h=i!==null,x=()=>{c.current&&a(qc(c.current.getBoundingClientRect()))},m=()=>a(null);ea(c,_=>{d.current?.contains(_.target)||m()}),ta("Escape",()=>a(null)),_r("scroll",h?m:null,window,{capture:!0}),_r("resize",h?m:null,window);const y=()=>{const _=p.current;if(p.current=null,_?.pointerType==="mouse"){x();return}(_?_.wasOpen:h)?m():x()};return n.jsxs(n.Fragment,{children:[n.jsx(Hc,{ref:c,type:"button","aria-label":e,"aria-expanded":h,"aria-describedby":l,$color:o,onPointerEnter:_=>{_.pointerType==="mouse"&&x()},onPointerLeave:_=>{_.pointerType==="mouse"&&m()},onPointerDown:_=>{p.current={pointerType:_.pointerType,wasOpen:h}},onClick:y,onFocus:x,onBlur:m,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:t})}),na.createPortal(n.jsx(Jc,{ref:d,id:l,role:"tooltip",hidden:!h,style:i??void 0,children:r}),document.body)]})},$s=on`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,Xc={stale:"This file was generated from a previous version of the output or autorouting settings. Refresh it to route the current board.",orphaned:"This file was generated from a previous version of the output, and its source board is no longer in the output (it was removed, or PCB generation is off). It can only be deleted."},Zc=f.div`
  display: flex;
  flex-wrap: ${e=>e.$wrap?"wrap":"nowrap"};
  justify-content: space-between;
  align-items: center;
  padding-bottom: 0.75rem;

  @media (max-width: 639px) {
    padding-bottom: 0.75rem;
  }
`,Qc=f.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${s.fontSizes.bodySmall};
  cursor: ${e=>e.$hasPreview?"pointer":"default"};
  border-bottom: ${e=>e.$active?`2px solid ${s.colors.accent}`:"2px solid transparent"};
  border-top: 2px solid transparent;
  opacity: ${e=>e.$disabled?.5:1};
  color: ${e=>e.$disabled||e.$stale?s.colors.textDarker:s.colors.white};
`,el=f.div`
  white-space: nowrap;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  margin-left: auto;
  gap: ${s.spacing.buttonGap};
  align-items: center;
`,tl=f.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: ${s.spacing.buttonGap};
  align-items: center;
`,nl=f.a`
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
`,Gt=f.button`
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
    animation: ${$s} 1s linear infinite;
  }
`,ol=f.span`
  font-size: ${s.fontSizes.bodySmall};
  color: ${s.colors.textDarker};
  white-space: normal;
  text-align: right;
`,rl=f.a`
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
    animation: ${$s} 1s linear infinite;
  }
`,il=({fileName:e,extension:t,content:o,preview:r,setPreview:i,previewKey:a,pending:c,freshness:d,onAutoroute:p,autorouteDisabled:l,onRefresh:h,onDelete:x,onCancel:m,progressLabel:y,"data-testid":_})=>{const g=`${e}.${t}`,L=c??(t==="stl"&&!o),E=L||t==="kicad_pcb"&&!r,R=()=>{if(L)return;B("download_button_clicked",{download_type:t,source:"downloads_panel"});const O=document.createElement("a"),z=new Blob([o],{type:"octet/stream"}),v=URL.createObjectURL(z);O.href=v,O.download=`${e}.${t}`,document.body.appendChild(O);try{O.click()}finally{document.body.removeChild(O),URL.revokeObjectURL(v)}},C=()=>{r&&!E&&i(r)},S=_?`${_}-${t}`:void 0,A=!!(d||y||p||h||x||m);return n.jsxs(Zc,{"data-testid":S,$wrap:A,children:[n.jsxs(Qc,{$active:a===r?.key,$hasPreview:!!r,$disabled:E,$stale:d!==void 0,onClick:C,"data-testid":S&&`${S}-preview`,children:[e,".",t]}),n.jsxs(el,{children:[y&&n.jsx(ol,{children:y}),n.jsxs(tl,{children:[d&&n.jsx(Yc,{label:`Why ${g} is out of date`,icon:"warning",color:s.colors.warningIcon,children:Xc[d]}),p&&n.jsx(Gt,{type:"button",onClick:p,disabled:l!==void 0,"aria-busy":l==="busy"||void 0,title:l==="unsupported"?"Requires the kicad8 template":void 0,"aria-label":`Autoroute ${g}`,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:l==="busy"?"progress_activity":"route"})}),h&&n.jsx(Gt,{type:"button",onClick:h,"aria-label":`Refresh ${g}`,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:"refresh"})}),x&&n.jsx(Gt,{type:"button",onClick:x,"aria-label":`Delete ${g}`,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:"delete"})}),m&&n.jsx(Gt,{type:"button",onClick:m,"aria-label":`Cancel autorouting ${g}`,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:"close"})}),L?n.jsx(rl,{"aria-label":`${c?"Routing":"Generating"} ${g}`,"data-testid":S&&`${S}-loading`,children:n.jsx("span",{className:"material-symbols-outlined",children:"progress_activity"})}):n.jsx(nl,{onClick:R,"aria-label":`Download ${e}.${t}`,"data-testid":S&&`${S}-download`,children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]})]})]})},sl=f.h3`
  font-size: ${s.fontSizes.base};
  font-weight: ${s.fontWeights.semiBold};
  color: ${s.colors.white};
  margin: 0 0 1rem;

  @media (max-width: 639px) {
    display: none;
  }
`,al=f.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow-y: auto;
  padding: 1rem;

  @media (max-width: 639px) {
    padding: 0.5rem;
  }
`,cl=f.div`
  font-size: ${s.fontSizes.sm};
  color: ${s.colors.textDarkest};
  font-style: italic;
  padding: 0.5rem 0;
`,ll=e=>e.replaceAll(" "," "),dl=e=>e===0?"no conflicts":e===1?"1 conflict":`${e} conflicts`,ul=e=>{if(e.state==="queued")return"Queued";const{phase:t,pass:o=0,conflicts:r=0,netsRouted:i=0,netsTotal:a}=e;if(t==="prepare")return"Preparing";if(t==="finalize")return"Finalizing";if(a===void 0)return"Routing";const c=`${i}/${a} nets`;if(o<=1)return c;const d=[`Pass ${o}`,dl(r)];return i<a&&d.push(c),d.map(ll).join(" · ")},fl=({setPreview:e,previewKey:t,"data-testid":o})=>{const r=[],i=De();if(!i)return null;const{configInput:a,results:c}=i;if(c?.demo&&r.push({rowKey:"meta:raw.txt",fileName:"raw",extension:"txt",content:a??"",previewKey:"raw",preview:{key:"raw",extension:"txt",content:a??""}},{rowKey:"meta:canonical.yaml",fileName:"canonical",extension:"yaml",content:ke.dump(c.canonical),previewKey:"canonical",preview:{key:"canonical",extension:"yaml",content:ke.dump(c.canonical)}},{rowKey:"demo:demo.dxf",fileName:"demo",extension:"dxf",content:c.demo?.dxf??"",previewKey:"demo.svg",preview:{key:"demo.svg",extension:"svg",content:c.demo?.svg??""}},{rowKey:"meta:points.yaml",fileName:"points",extension:"yaml",content:ke.dump(c.points),previewKey:"points",preview:{key:"points",extension:"yaml",content:ke.dump(c.points)}},{rowKey:"meta:units.yaml",fileName:"units",extension:"yaml",content:ke.dump(c.units),previewKey:"units",preview:{key:"units",extension:"yaml",content:ke.dump(c.units)}}),c?.outlines)for(const[l,h]of Object.entries(c.outlines))r.push({rowKey:`outline:${l}.dxf`,fileName:l,extension:"dxf",content:h.dxf??"",previewKey:`outlines.${l}.svg`,preview:{key:`outlines.${l}.svg`,extension:"svg",content:h.svg??""}});if(c?.cases){for(const[l,h]of Object.entries(c.cases))if(r.push({rowKey:`case:${l}.jscad`,fileName:l,extension:"jscad",content:h.jscad??"",previewKey:`cases.${l}`,preview:{key:`cases.${l}`,extension:"jscad",content:h.jscad??""}}),i.stlPreview&&h.jscad){const x=!!h.stl;r.push({rowKey:`case:${l}.stl`,fileName:l,extension:"stl",content:h.stl??"",previewKey:x?`cases.${l}.stl`:"",preview:x?{key:`cases.${l}.stl`,extension:"stl",content:h.stl??""}:void 0})}}const d=(l,h)=>{const m=String(h).match(/version "?([0-9]+)"?/),y=m&&m.length>1?Number(m[1]):-1;return{rowKey:`pcb:${l}.kicad_pcb`,fileName:l,extension:"kicad_pcb",content:h,previewKey:i.kicanvasPreview&&y>20240101?`pcbs.${l}`:"",preview:i.kicanvasPreview&&y>20240101?{key:`pcbs.${l}`,extension:"kicad_pcb",content:h}:void 0}};if(i.autorouting)r.push(...hl(i,d));else for(const[l,h]of Object.entries(c?.pcbs??{}))r.push(d(l,h));const p=r.filter(l=>!(!i.debug&&(l.fileName.startsWith("_")||{units:"yaml",points:"yaml",canonical:"yaml",raw:"txt"}[l.fileName]===l.extension||i.stlPreview&&l.extension==="jscad")));return n.jsxs(al,{"data-testid":o,children:[n.jsx(sl,{children:"Outputs"}),p.length>0?pl(p).map(({key:l,row:h})=>n.jsx(il,{...h,setPreview:e,previewKey:t,"data-testid":o&&`${o}-${h.fileName}`},l)):n.jsx(cl,{children:"No outputs"})]})},pl=e=>{const t=new Map;return e.map(({rowKey:o,...r})=>{const i=(t.get(o)??0)+1;return t.set(o,i),{key:i===1?o:`${o}#${i}`,row:r}})},Vr=e=>`routed:${e}.kicad_pcb`,hl=(e,t)=>{const{results:o,debug:r,routedPcbs:i,routedExposedNames:a,routingJobs:c,autoroutingSettings:d,startAutoroute:p,cancelAutoroute:l,deleteRoutedPcb:h}=e,x=new Map(Object.entries(a).map(([S,A])=>[A,S])),m=Object.entries(o?.pcbs??{}),y=Object.fromEntries(m.filter(([S])=>!x.has(S))),_=so(d),g=Object.values(c),L=S=>({pending:!0,progressLabel:ul(S),onCancel:()=>l(S.routedName)}),E=S=>({rowKey:Vr(S.routedName),fileName:S.routedName,extension:"kicad_pcb",content:"",...L(S)}),R=S=>!Object.hasOwn(i,S.routedName),C=[];for(const[S,A]of m){const O=x.get(S);if(O===void 0){const w=ds(S,i,A),I=g.some(W=>W.sourceName===S);C.push(w==="none"?t(S,A):{...t(S,A),onAutoroute:()=>p(S),autorouteDisabled:w==="unsupported"?"unsupported":I?"busy":void 0}),C.push(...g.filter(W=>W.sourceName===S&&R(W)).map(E));continue}const z=i[O],v=c[O],M={...t(S,A),rowKey:Vr(O)};if(v){C.push({...M,...L(v)});continue}const F=gs(z,e.hasRawResults?y:void 0,_),D=F==="fresh"?void 0:F;if(C.push({...M,freshness:D,onRefresh:F==="stale"&&y[z.sourceName]?()=>p(z.sourceName):void 0,onDelete:()=>h(O)}),r)for(const[w,I,W]of[["dsn",z.dsn,`pcbDsns.${z.sourceName}`],["ses",z.ses,`pcbSess.${z.sourceName}`]])C.push({rowKey:`companion:${z.sourceName}.${w}`,fileName:z.sourceName,extension:w,content:I,previewKey:W,preview:{key:W,extension:w,content:I},freshness:D})}return C.push(...g.filter(S=>!Object.hasOwn(y,S.sourceName)&&R(S)).map(E)),C},gl=f.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem;
`,ml=f.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${s.fontSizes.bodySmall};
  cursor: pointer;
  border-bottom: ${e=>e.$active?`2px solid ${s.colors.accent}`:"2px solid transparent"};
  border-top: 2px solid transparent;
`,bl=f.div`
  white-space: nowrap;
  display: flex;
  gap: 6px;
  align-items: center;
`,Cs=zi`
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
`,Hr=f.a`
  ${Cs}
`,xl=f.a`
  ${Cs}

  @media (min-width: 640px) {
    display: none;
  }
`,Ln=({injection:e,setInjectionToEdit:t,deleteInjection:o,previewKey:r,"data-testid":i})=>{const[a,c]=u.useState("");u.useEffect(()=>{const p=window.URL.createObjectURL(new Blob([e.content],{type:"octet/stream"}));return c(p),()=>{window.URL.revokeObjectURL(p)}},[e.content]);const d=e.name.split("/").reverse()[0]+co(e.type,e.content);return n.jsxs(gl,{"data-testid":i,children:[n.jsx(ml,{"data-testid":i&&`${i}-name`,$active:r===e.name,onClick:()=>t(e),children:e.name}),n.jsxs(bl,{children:[n.jsx(xl,{href:"#",onClick:p=>{p.preventDefault(),t(e)},"aria-label":`edit injection ${e.name}`,"data-testid":i&&`${i}-edit`,children:n.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),n.jsx(Hr,{href:"#",onClick:p=>{p.preventDefault(),o(e)},"aria-label":`delete injection ${e.name}`,"data-testid":i&&`${i}-delete`,children:n.jsx("span",{className:"material-symbols-outlined",children:"delete"})}),n.jsx(Hr,{target:"_blank",rel:"noopener noreferrer",download:d,href:a||void 0,"aria-label":`download injection ${e.name}`,"data-testid":i&&`${i}-download`,children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]})]})},Rt=f.button`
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
`,dn=f.button`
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
`,wl=f(dn)`
  padding: ${s.buttonSizes.medium.padding};
  font-size: ${s.buttonSizes.medium.fontSize};
`,yl=f(dn)`
  padding: ${s.buttonSizes.small.padding};
  font-size: ${s.buttonSizes.small.fontSize};
`,kl=f(dn)`
  padding: ${s.buttonSizes.icon.padding};
  font-size: ${s.buttonSizes.icon.fontSize};
`,xe=({size:e="large",...t})=>{switch(e){case"icon":return n.jsx(kl,{...t});case"sm":case"small":return n.jsx(yl,{...t});case"md":case"medium":return n.jsx(wl,{...t});default:return n.jsx(dn,{...t})}},_l=e=>e.charAt(0).toUpperCase()+e.slice(1),nn=({injectionName:e,injectionType:t,onResolve:o,onCancel:r,"data-testid":i})=>{const[a,c]=u.useState(!1),d=_l(t);return n.jsx(vl,{"data-testid":i,children:n.jsxs(jl,{"data-testid":i&&`${i}-box`,children:[n.jsxs($l,{children:[d," Conflict"]}),n.jsxs(Cl,{children:["A ",t," with the name ",n.jsx("strong",{children:e})," ","already exists.",n.jsx("br",{}),"How would you like to resolve this conflict?"]}),n.jsxs(Sl,{children:[n.jsx(El,{type:"checkbox",id:"apply-to-all",checked:a,onChange:p=>c(p.target.checked),"data-testid":i&&`${i}-apply-to-all`,"aria-label":"Apply this choice to all conflicts"}),n.jsx(Rl,{$checked:a,onClick:()=>c(!a),role:"checkbox","aria-checked":a}),n.jsx("label",{htmlFor:"apply-to-all",children:"Apply to all conflicts"})]}),n.jsxs(Il,{children:[n.jsx(xe,{onClick:()=>o("skip",a),size:"medium","data-testid":i&&`${i}-skip`,"aria-label":`Skip this ${t}`,children:"Skip"}),n.jsx(xe,{onClick:()=>o("overwrite",a),size:"medium","data-testid":i&&`${i}-overwrite`,"aria-label":`Overwrite existing ${t}`,children:"Overwrite"}),n.jsx(xe,{onClick:()=>o("keep-both",a),size:"medium","data-testid":i&&`${i}-keep-both`,"aria-label":`Keep both ${t}s`,children:"Keep Both"})]}),n.jsx(Ll,{onClick:r,size:"small","data-testid":i&&`${i}-cancel`,"aria-label":"Cancel loading",children:"Cancel"})]})})},vl=f.div`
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
`,jl=f.div`
  background-color: ${s.colors.backgroundLight};
  border: 1px solid ${s.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
`,$l=f.h2`
  margin: 0 0 1rem 0;
  font-size: ${s.fontSizes.h3};
  color: ${s.colors.text};
`,Cl=f.p`
  margin: 0 0 1.5rem 0;
  font-size: ${s.fontSizes.base};
  color: ${s.colors.textDark};
  line-height: 1.5;

  strong {
    color: ${s.colors.accent};
  }
`,Sl=f.div`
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
`,El=f.input`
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
`,Rl=f.div`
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
`,Il=f.div`
  display: flex;
  gap: 0.75rem;
  justify-content: space-between;
  margin-bottom: 1rem;
`,Ll=f(xe)`
  width: 100%;
  background-color: ${s.colors.backgroundLighter};
  color: ${s.colors.textDark};

  &:hover {
    background-color: ${s.colors.buttonHover};
  }
`,Xt=f.h3`
  font-size: ${s.fontSizes.base};
  font-weight: ${s.fontWeights.semiBold};
  color: ${s.colors.white};
  margin: 1.5rem 0.5rem 1rem 0.5rem;
`,Pn=f.div`
  display: flex;
  margin-left: 0.5rem;
  margin-left: 0.5rem;
  gap: 8px;
  margin-top: 0.5rem;
`,rt=f(Rt)`
  flex-grow: 0;
  width: 34px;
  padding: 0;
`,Pl=f.div`
  display: flex;
  margin-left: 0.5rem;
  flex-direction: column;
  flex-grow: 1;
  gap: 0.5rem;
`,Al=f.div`
  display: flex;
  margin-left: 0.5rem;
  border-bottom: 1px solid ${s.colors.border};
  margin-left: 0.5rem;
  gap: 16px;
`,An=f.button`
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
`,Dl=({setInjectionToEdit:e,deleteInjection:t,injectionToEdit:o,onInjectionSelect:r,"data-testid":i})=>{const a=[],c=[],d=[],p=u.useRef(null),l=u.useRef(null),h=u.useCallback(w=>{l.current=w,w&&(w.setAttribute("webkitdirectory",""),w.setAttribute("directory",""))},[]),x=De(),[m,y]=u.useState("footprint"),[_,g]=u.useState("footprints"),{currentConflict:L,processInjectionsWithConflictResolution:E,handleConflictResolution:R,handleConflictCancel:C}=cn({setInjectionInput:w=>x?.setInjectionInput(w),setConfigInput:w=>x?.setConfigInput(w),generateNow:async(w,I,W)=>{await x?.generateNow(w,I,W)},getCurrentInjections:()=>x?.injectionInput||[],setError:w=>x?.setError(w)});if(!x)return null;const{injectionInput:S}=x;if(S&&Array.isArray(S)&&S.length>0)for(let w=0;w<S.length;w++){const I=S[w];if(I.length===3){let W=d;I[0]==="footprint"?W=a:I[0]==="outline"?W=c:I[0]==="template"&&(W=d),W.push({key:w,type:I[0],name:I[1],content:I[2]})}}const A=()=>{const w=x?.injectionInput?.length||0,I={key:w,type:"footprint",name:`custom_footprint_${w+1}`,content:`module.exports = {
  params: {
    designator: '',
  },
  body: p => \`\`
}`};B("injection_created",{injection_type:"footprint"}),e(I),r&&r()},O=()=>{const w=x?.injectionInput?.length||0,I={key:w,type:"outline",name:`custom_outline_${w+1}`,content:Gc};B("injection_created",{injection_type:"outline"}),e(I),r&&r()},z=()=>{const w=x?.injectionInput?.length||0,I={key:w,type:"template",name:`custom_template_${w+1}`,content:`const m = require('makerjs')
const version = require('../../package.json').version

module.exports = {
    convert_outline: (model, layer) => {
        return \`\`;  // Return your converted outlines
    },
    body: params => {
        return \`\`;  // Add your template text here
    }
}`};B("injection_created",{injection_type:"template"}),e(I),r&&r()},v=w=>w.name.endsWith(".js")||m==="outline"&&w.name.endsWith(".svg"),M=async w=>{const I=w.target.files;if(!I||I.length===0)return;const W=[];for(let P=0;P<I.length;P++){const N=I[P];if(v(N)){const q=await N.text(),H=N.name.replace(/\.(js|svg)$/,"");W.push([m,H,q])}}W.length>0&&(B("injection_uploaded",{injection_type:m,source:"file",file_count:W.length}),await E(W,x.configInput||"")),w.target.value=""},F=async w=>{const I=w.target.files;if(!I||I.length===0)return;const W=[];for(let P=0;P<I.length;P++){const N=I[P];if(v(N)){const q=await N.text(),H=N.webkitRelativePath.split("/");H.shift();const Z=H.join("/").replace(/\.(js|svg)$/,"");W.push([m,Z,q])}}W.length>0&&(B("injection_uploaded",{injection_type:m,source:"folder",file_count:W.length}),await E(W,x.configInput||"")),w.target.value=""},D=$e(x.setError,"Failed to load the custom libraries");return n.jsxs(Pl,{"data-testid":i,children:[L&&n.jsx(nn,{injectionName:L.name,injectionType:L.type,onResolve:(w,I)=>{R(w,I).catch($e(x.setError,"Failed to resolve the library conflict"))},onCancel:C,"data-testid":"conflict-resolution-dialog"}),n.jsx(Xt,{children:"Custom Libraries"}),n.jsxs(Al,{children:[n.jsx(An,{$active:_==="footprints",onClick:()=>{g("footprints"),y("footprint")},"data-testid":"tab-footprints",children:"Footprints"}),me("outlines")&&n.jsx(An,{$active:_==="outlines",onClick:()=>{g("outlines"),y("outline")},"data-testid":"tab-outlines",children:"Outlines"}),me("templates")&&n.jsx(An,{$active:_==="templates",onClick:()=>{g("templates"),y("template")},"data-testid":"tab-templates",children:"Templates"})]}),_==="footprints"&&n.jsxs(n.Fragment,{children:[a.map(w=>n.jsx(Ln,{injection:w,setInjectionToEdit:I=>{B("injection_editor_opened",{injection_type:I.type}),e(I),r&&r()},deleteInjection:t,previewKey:o.name,"data-testid":i&&`${i}-${w.name}`},w.key)),n.jsxs(Pn,{children:[n.jsx(Rt,{onClick:A,"data-testid":"add-footprint","aria-label":"Add new custom footprint",title:"Add footprint",children:n.jsx("span",{className:"material-symbols-outlined",children:"add"})}),n.jsx(rt,{onClick:()=>{y("footprint"),setTimeout(()=>p.current?.click(),0)},"data-testid":"load-footprint-files","aria-label":"Load custom footprint files",title:"Load footprint files",children:n.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),n.jsx(rt,{onClick:()=>{y("footprint"),setTimeout(()=>l.current?.click(),0)},"data-testid":"load-footprint-folder","aria-label":"Load custom footprint folder",title:"Load footprint folder",children:n.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),_==="outlines"&&me("outlines")&&n.jsxs(n.Fragment,{children:[c.map(w=>n.jsx(Ln,{injection:w,setInjectionToEdit:I=>{B("injection_editor_opened",{injection_type:I.type}),e(I),r&&r()},deleteInjection:t,previewKey:o.name,"data-testid":i&&`${i}-${w.name}`},w.key)),n.jsxs(Pn,{children:[n.jsx(Rt,{onClick:O,"data-testid":"add-outline","aria-label":"Add new custom outline",title:"Add outline",children:n.jsx("span",{className:"material-symbols-outlined",children:"add"})}),n.jsx(rt,{onClick:()=>{y("outline"),setTimeout(()=>p.current?.click(),0)},"data-testid":"load-outline-files","aria-label":"Load custom outline files",title:"Load outline files",children:n.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),n.jsx(rt,{onClick:()=>{y("outline"),setTimeout(()=>l.current?.click(),0)},"data-testid":"load-outline-folder","aria-label":"Load custom outline folder",title:"Load outline folder",children:n.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),_==="templates"&&me("templates")&&n.jsxs(n.Fragment,{children:[d.map(w=>n.jsx(Ln,{injection:w,setInjectionToEdit:I=>{B("injection_editor_opened",{injection_type:qi(I.type)}),e(I),r&&r()},deleteInjection:t,previewKey:o.name,"data-testid":i&&`${i}-${w.name}`},w.key)),n.jsxs(Pn,{children:[n.jsx(Rt,{onClick:z,"data-testid":"add-template","aria-label":"Add new custom template",title:"Add template",children:n.jsx("span",{className:"material-symbols-outlined",children:"add"})}),n.jsx(rt,{onClick:()=>{y("template"),setTimeout(()=>p.current?.click(),0)},"data-testid":"load-template-files","aria-label":"Load custom template files",title:"Load template files",children:n.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),n.jsx(rt,{onClick:()=>{y("template"),setTimeout(()=>l.current?.click(),0)},"data-testid":"load-template-folder","aria-label":"Load custom template folder",title:"Load template folder",children:n.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),n.jsx("input",{type:"file",ref:p,onChange:w=>{M(w).catch(D)},accept:m==="outline"?".js,.svg":".js",multiple:!0,"aria-label":"Upload custom library files",style:{display:"none"}}),n.jsx("input",{type:"file",ref:h,onChange:w=>{F(w).catch(D)},accept:m==="outline"?".js,.svg":".js","aria-label":"Upload custom library folder",style:{display:"none"}})]})},Nl=f.img`
  filter: invert();
  -webkit-user-drag: none;
  -khtml-user-drag: none;
  -moz-user-drag: none;
  -o-user-drag: none;
  user-drag: none;
`,zl=f(oa.PanZoom)`
  overflow: hidden;
  height: 100%;

  &:focus-visible {
    outline: none;
  }
`,Ol=({svg:e,width:t,height:o,"aria-label":r,"data-testid":i})=>n.jsx(zl,{enableBoundingBox:!0,minZoom:.8,maxZoom:5,"aria-label":r,"data-testid":i,children:n.jsx(Nl,{width:t||"100%",height:o||"100%",src:`data:image/svg+xml;utf8,${encodeURIComponent(e)}`,alt:"Ergogen SVG Output preview",draggable:"false"})}),Kt=({content:e,language:t,className:o,height:r,options:i,"aria-label":a,"data-testid":c})=>n.jsx("div",{className:o,"aria-label":a,"data-testid":c,children:n.jsx(ra,{height:r||"80vh",language:t,value:e,theme:"ergogen-theme",options:i||{readOnly:!0}})}),Ml=u.lazy(()=>Ui(()=>import("./PcbPreview-DnP2nD9e.js"),__vite__mapDeps([0,1]))),Fl=u.lazy(()=>Ui(()=>import("./StlPreview-Br6HGtyY.js"),__vite__mapDeps([2,1,3,4,5]))),Ss=f.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: 100%;
  background-color: ${s.colors.background};
`,Es=f.img`
  width: 96px;
  height: 96px;
  opacity: 0.12;
  filter: grayscale(100%);
  -webkit-user-drag: none;
  user-drag: none;
`,Wl=f.span`
  color: ${s.colors.textDarkest};
  font-size: ${s.fontSizes.sm};
  margin-top: 1rem;
  font-family: ${s.fonts.body};
  user-select: none;
`,Jr=()=>n.jsxs(Ss,{children:[n.jsx(Es,{src:"/ergogen.png",alt:"Ergogen Logo",draggable:"false"}),n.jsx(Wl,{children:"Loading preview..."})]}),Tl=({previewExtension:e,previewContent:t,previewKey:o,width:r="100%",height:i="100%",className:a,"data-testid":c,"aria-label":d})=>{if(!t||typeof t=="string"&&t===""||t instanceof ArrayBuffer&&t.byteLength===0||ArrayBuffer.isView(t)&&t.byteLength===0)return n.jsx(Ss,{className:a,"data-testid":c,"aria-label":d,children:n.jsx(Es,{src:"/ergogen.png",alt:"Ergogen Logo",draggable:"false"})});const l=h=>{switch(h){case"svg":return n.jsx(Ol,{svg:t,width:r,height:i,"aria-label":d||`SVG preview for ${o}`,"data-testid":c&&`${c}-svg`});case"yaml":return n.jsx(Kt,{language:"yaml",content:t,"aria-label":d||`YAML preview for ${o}`,"data-testid":c&&`${c}-yaml`});case"txt":return n.jsx(Kt,{language:"text",content:t,"aria-label":d||`Text preview for ${o}`,"data-testid":c&&`${c}-txt`});case"dsn":case"ses":return n.jsx(Kt,{language:"text",content:t,"aria-label":d||`Text preview for ${o}`});case"jscad":return n.jsx(Kt,{language:"javascript",content:t,"aria-label":d||`JSCAD code preview for ${o}`,"data-testid":c&&`${c}-jscad-text`});case"kicad_pcb":return n.jsx(u.Suspense,{fallback:n.jsx(Jr,{}),children:n.jsx(Ml,{pcb:t,"aria-label":d||`PCB preview for ${o}`,"data-testid":c&&`${c}-pcb`})});case"stl":return n.jsx(u.Suspense,{fallback:n.jsx(Jr,{}),children:n.jsx(Fl,{stl:t,"aria-label":d||`STL preview for ${o}`,"data-testid":c&&`${c}-stl`})});default:return"No preview available"}};return n.jsx("div",{className:a,"data-testid":c,"aria-label":d,children:l(e)})},Dn=({children:e,initialWidth:t=300,minWidth:o=10,maxWidth:r="100%",side:i="left",style:a,"data-testid":c})=>{const[d,p]=u.useState(t),l=u.useRef(!1),h=u.useRef(0),x=u.useRef(t),m=u.useRef(null),y=g=>{if(typeof g=="string"&&g.includes("%")){const L=parseFloat(g)/100;return window.innerWidth*L}else return typeof g=="string"&&g.includes("px")?parseFloat(g):typeof g=="number"?g:1/0};u.useEffect(()=>{const g=C=>{if(!l.current)return;const S=i==="left"?C.clientX-h.current:h.current-C.clientX,A=x.current+S,O=y(r),z=Math.max(o,Math.min(A,O));p(z)},L=()=>{l.current&&(l.current=!1,document.body.style.cursor="",document.body.style.userSelect="")},E=C=>{if(!l.current)return;C.preventDefault();const S=C.touches[0],A=i==="left"?S.clientX-h.current:h.current-S.clientX,O=x.current+A,z=y(r),v=Math.max(o,Math.min(O,z));p(v)},R=()=>{l.current&&(l.current=!1,document.body.style.cursor="",document.body.style.userSelect="")};return window.addEventListener("mousemove",g),window.addEventListener("mouseup",L),window.addEventListener("touchmove",E,{passive:!1}),window.addEventListener("touchend",R),window.addEventListener("touchcancel",R),()=>{window.removeEventListener("mousemove",g),window.removeEventListener("mouseup",L),window.removeEventListener("touchmove",E),window.removeEventListener("touchend",R),window.removeEventListener("touchcancel",R),l.current&&(l.current=!1,document.body.style.cursor="",document.body.style.userSelect="")}},[o,r,i]);const _=g=>{g.preventDefault(),g.stopPropagation(),l.current=!0,x.current=d,"touches"in g?h.current=g.touches[0].clientX:h.current=g.clientX,document.body.style.cursor="col-resize",document.body.style.userSelect="none"};return n.jsxs(Ul,{ref:m,$side:i,style:{width:`${d}px`,...a},"data-testid":c,children:[e,n.jsx(Bl,{$side:i,onMouseDown:_,onTouchStart:_,"data-testid":c&&`${c}-resize-handle`})]})},Ul=f.div`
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
`,Bl=f.div`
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
`,Jn=(e,t)=>{if(t===null)return null;if(e==="")return t;if(typeof t!="object")return;const o=e.split("."),r=o[0],i=o.slice(1).join(".");return Object.prototype.hasOwnProperty.call(t,r)?Jn(i,t[r]):void 0},Gl=new Map([["raw","raw"],["canonical","canonical"],["demo.svg","demo"],["points","points"],["units","units"]]),Kl=[["outlines.","outline"],["cases.","case"],["pcbs.","pcb"]],Vl=e=>Gl.get(e)??Kl.find(([t])=>e.startsWith(t))?.[1]??"other",Hl=(e,t,o,r="")=>{let i=t,a=o,c=null;(e||["kicad_pcb","dsn","ses"].includes(a))&&(c=Jn(i,e??{}),c===void 0&&i!=="demo.svg"&&(i="demo.svg",a="svg",c=Jn(i,e)));let d="";switch(a){case"svg":case"kicad_pcb":case"dsn":case"ses":d=typeof c=="string"?c:"";break;case"stl":d=typeof c=="string"||c instanceof ArrayBuffer||ArrayBuffer.isView(c)?c:"";break;case"jscad":d=typeof c?.jscad=="string"?c.jscad:"";break;case"yaml":d=ke.dump(c);break;case"txt":d=r;break;default:d=""}return{key:i,extension:a,content:d}};function Rs(){if(typeof navigator<"u"){if("userAgentData"in navigator&&navigator.userAgentData){const e=navigator.userAgentData;if(e.platform&&/mac/i.test(e.platform))return!0}if(/Mac|iPhone|iPad|iPod/i.test(navigator.userAgent))return!0}return!1}const Jl=f.input.attrs(e=>({type:"text",$size:e.$size||"0.5em"}))`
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
`,ql=f.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`,Yl=f.label`
  display: flex;
  flex-direction: column;
  flex: 1;
  cursor: ${e=>e.$disabled?"not-allowed":"pointer"};
  user-select: none;
  text-align: left;
`,Xl=f.span`
  color: ${s.colors.text};
  font-size: ${s.fontSizes.base};
  font-weight: ${s.fontWeights.semiBold};
`,Zl=f.span`
  color: ${s.colors.textDarker};
  font-size: ${s.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,Ql=f.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,ed=f.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: ${e=>e.$disabled?"not-allowed":"pointer"};
  opacity: ${e=>e.$disabled?.5:1};
`,td=f.input`
  opacity: 0;
  width: 0;
  height: 0;
`,nd=f.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?s.colors.accent:s.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,od=f.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?"18px":"2px"};
  width: 16px;
  height: 16px;
  background-color: ${s.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,Xe=({optionId:e,label:t,description:o,setSelected:r,checked:i,disabled:a=!1,"aria-label":c})=>n.jsxs(ql,{children:[n.jsxs(Yl,{htmlFor:e,$disabled:a,children:[n.jsx(Xl,{children:t}),o&&n.jsx(Zl,{children:o})]}),n.jsx(Ql,{children:n.jsxs(ed,{$disabled:a,htmlFor:e,children:[n.jsx(td,{type:"checkbox",id:e,checked:i,disabled:a,onChange:d=>r(d.target.checked),"data-testid":`option-${e}`,"aria-label":c}),n.jsx(nd,{$checked:i}),n.jsx(od,{$checked:i})]})})]}),it=f.button`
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
`,xt=f.h4`
  font-size: ${s.fontSizes.sm};
  font-weight: ${s.fontWeights.semiBold};
  color: ${s.colors.textDarker};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 1.5rem 0.5rem 0.5rem 0.5rem;

  &:first-of-type {
    margin-top: 0.5rem;
  }
`,st=f.div`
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
`,rd=f.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`,id=f.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  user-select: none;
  text-align: left;
`,sd=f.span`
  color: ${s.colors.text};
  font-size: ${s.fontSizes.base};
  font-weight: ${s.fontWeights.semiBold};
`,qn=f.span`
  color: ${s.colors.textDarker};
  font-size: ${s.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,ad=f(qn)`
  color: ${s.colors.warningDark};
`,cd=f.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,ld=({isAvailable:e,isInstalled:t,isInstalling:o,onInstall:r})=>{let i,a;return t?(i=n.jsx(qn,{children:"The application is installed and available offline."}),a=n.jsx(xe,{size:"sm",disabled:!0,"data-testid":"pwa-installed-button",children:"Installed"})):e?(i=n.jsx(qn,{children:"Install the app locally to access it offline without network connectivity."}),o?a=n.jsx(xe,{size:"sm",disabled:!0,"data-testid":"pwa-installing-button",children:"Installing..."}):a=n.jsx(xe,{size:"sm",onClick:r,"data-testid":"pwa-install-button",children:"Install App"})):(i=n.jsx(ad,{children:"PWA installation is not supported by your browser or environment."}),a=n.jsx(xe,{size:"sm",disabled:!0,"data-testid":"pwa-unavailable-button",children:"Unavailable"})),n.jsxs(rd,{children:[n.jsxs(id,{children:[n.jsx(sd,{children:"Offline App"}),i]}),n.jsx(cd,{children:a})]})},dd=(e,t,o,r)=>{const i={config:e,...t&&t.length>0?{injections:t}:{},guiVersion:rn.version,ergogenVersion:io("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935")},a=JSON.stringify(i);return Oi.compressToEncodedURIComponent(a)},ud=()=>new URLSearchParams(window.location.search).get("debug")!==null,fd=e=>{const t=ud();try{const o=Oi.decompressFromEncodedURIComponent(e);if(!o)return console.error("[Share] DECODE_ERROR: Failed to decompress encoded string"),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. The encoded data could not be decompressed."};let r;try{r=JSON.parse(o)}catch(a){return console.error("[Share] DECODE_ERROR: Failed to parse decompressed JSON",{parseError:a,decompressedLength:o.length,decompressedPreview:o.substring(0,100)}),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. The decompressed data is not valid JSON."}}if(!r||typeof r!="object"||!("config"in r)||typeof r.config!="string")return console.error("[Share] VALIDATION_ERROR: Invalid object structure",{parsed:r,hasConfig:r&&typeof r=="object"&&"config"in r,configType:r&&typeof r=="object"&&"config"in r?typeof r.config:"N/A"}),{success:!1,error:"VALIDATION_ERROR",message:"The shared configuration link does not contain a valid configuration. The decoded data is missing required fields or has an invalid structure."};const i=r;return(!i.guiVersion||typeof i.guiVersion!="string")&&(i.guiVersion="0.9.0"),(!i.ergogenVersion||typeof i.ergogenVersion!="string")&&(i.ergogenVersion="github:ergogen/ergogen#v4.2.1"),"injections"in i&&i.injections!==void 0&&(!Array.isArray(i.injections)||!i.injections.every(a=>Array.isArray(a)&&a.length===3&&typeof a[0]=="string"&&typeof a[1]=="string"&&typeof a[2]=="string"))?(console.error("[Share] VALIDATION_ERROR: Invalid injections structure",{injections:i.injections,isArray:Array.isArray(i.injections)}),{success:!1,error:"VALIDATION_ERROR",message:"The shared configuration link contains invalid injections data. Injections must be an array of [type, name, content] tuples."}):(t&&console.log("[Share] DEBUG: Decoded configuration object",{configLength:i.config.length,hasInjections:i.injections!==void 0,injectionsCount:i.injections?.length??0,fullObject:i}),{success:!0,config:i})}catch(o){return console.error("[Share] DECODE_ERROR: Unexpected error during decoding",{error:o,errorMessage:o instanceof Error?o.message:String(o),errorStack:o instanceof Error?o.stack:void 0}),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. An unexpected error occurred while decoding."}}},pd=e=>{const{config:t,injections:o,canonical:r}=e;let i=o;if(r&&o&&o.length>0){const p=Ls(r);i=hd(o,p)}const a=i&&i.length>0?i:void 0,c=dd(t,a);return`${window.location.origin+window.location.pathname}#${c}`},Is=()=>{const e=window.location.hash;if(!e||e.length<=1)return null;const t=e.substring(1);return fd(t)},Ls=e=>{const t=new Set,o=new Set,r=new Set;if(!e||typeof e!="object")return{footprints:t,templates:o,outlines:r};const i=e;if(i.pcbs&&typeof i.pcbs=="object"){for(const a of Object.values(i.pcbs))if(!(!a||typeof a!="object")&&(typeof a.template=="string"&&o.add(a.template),a.footprints&&typeof a.footprints=="object"))for(const c of Object.values(a.footprints))c&&typeof c.what=="string"&&t.add(c.what)}if(i.outlines&&typeof i.outlines=="object")for(const a of Object.values(i.outlines)){if(!a||typeof a!="object")continue;const c=Array.isArray(a)?a:Object.values(a);for(const d of c){const p=d;p&&typeof p.what=="string"&&r.add(p.what)}}return{footprints:t,templates:o,outlines:r}},hd=(e,t)=>!e||e.length===0?[]:e.filter(o=>{const[r,i]=o;return r==="footprint"?t.footprints.has(i):r==="template"?t.templates.has(i):r==="outline"?t.outlines.has(i):!0}),qr=async(e,t,o,r)=>{try{await navigator.clipboard.writeText(e),t(!0),r?.(),o.current&&clearTimeout(o.current),o.current=setTimeout(()=>{t(!1)},2500)}catch(i){console.error("Failed to copy shareable URI to clipboard:",i);try{const a=document.createElement("textarea");a.value=e,a.style.position="fixed",a.style.opacity="0",document.body.appendChild(a),a.select();const c=document.execCommand("copy");if(document.body.removeChild(a),!c){ne("The browser rejected the copy command",!1,"share_dialog","SHARE_LINK_COPY_FAILED");return}t(!0),r?.(),o.current&&clearTimeout(o.current),o.current=setTimeout(()=>{t(!1)},2500)}catch(a){ne(a instanceof Error?a:String(a),!1,"share_dialog","SHARE_LINK_COPY_FAILED")}}},Ps=({config:e,injections:t,onClose:o,"data-testid":r})=>{const i=Mi.useMemo(()=>t||[],[t]),[a,c]=u.useState(1),[d,p]=u.useState(!0),[l,h]=u.useState(!1),[x,m]=u.useState(null),[y,_]=u.useState(""),[g,L]=u.useState([]),[E,R]=u.useState(!1),[C,S]=u.useState(!1),A=u.useRef(null),O=u.useRef(null);u.useEffect(()=>{if(!d||E||i.length===0||a!==1)return;let w=!0;h(!0),m(null);const I=oo();if(!I){m("Could not initialize background worker."),ne("The browser cannot start a worker",!1,"share_dialog","GENERATION_WORKER_FAILED"),h(!1);return}return I.onmessage=W=>{if(!w)return;const P=W.data;if(P.type==="success"){const N=P.results?.canonical,{footprints:q,templates:H,outlines:Z}=Ls(N),ee=i.map(([V,U,Q])=>{let Y;return V==="footprint"?Y=q.has(U):V==="template"?Y=H.has(U):V==="outline"?Y=Z.has(U):Y=!0,{type:V,name:U,content:Q,checked:Y,isEligible:Y}}).filter(V=>V.isEligible).map(({type:V,name:U,content:Q,checked:Y})=>({type:V,name:U,content:Q,checked:Y}));L(ee),R(!0)}else if(P.type==="error"){const N=P.error||"Failed to analyze configuration.";m(N),ne(N,!1,"share_dialog",P.code)}h(!1),I.terminate()},I.onerror=W=>{w&&(m("Worker encountered an error during analysis."),ne(W.message||"Worker crash",!1,"share_dialog","GENERATION_WORKER_FAILED"),h(!1),I.terminate())},I.postMessage({type:"generate",inputConfig:e,injectionInput:i,requestId:`share-analysis-${Date.now()}`,options:{debug:!0}}),()=>{w=!1,I.terminate()}},[d,E,i,e,a]);const z=u.useRef(0);z.current=d?g.filter(w=>w.checked).length:0;const v=u.useCallback(w=>{B("share_link_copied",{has_injections:z.current>0,injections_count:z.current,source:w})},[]);u.useEffect(()=>{a===2&&y&&qr(y,S,O,()=>{v("auto")})},[y,a,v]),u.useEffect(()=>{const w=I=>{I.key==="Escape"&&o()};return window.addEventListener("keydown",w),()=>{window.removeEventListener("keydown",w)}},[o]),u.useEffect(()=>{a===2&&A.current&&(A.current.focus(),A.current.select())},[a]),u.useEffect(()=>{const w=O;return()=>{w.current&&clearTimeout(w.current)}},[]);const M=w=>{L(I=>I.map((W,P)=>P===w?{...W,checked:!W.checked}:W))},F=()=>{const w=d?g.filter(P=>P.checked):[],I=w.length>0?w.map(P=>[P.type,P.name,P.content]):void 0,W=pd({config:e,injections:I});_(W),c(2)},D=()=>{qr(y,S,O,()=>{v("button")})};return n.jsx(gd,{"data-testid":r,onClick:w=>{w.target===w.currentTarget&&o()},children:n.jsxs(md,{"data-testid":r&&`${r}-box`,onClick:w=>w.stopPropagation(),children:[n.jsx(bd,{onClick:o,"data-testid":r&&`${r}-close`,"aria-label":"Close dialog",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})}),a===1?n.jsxs(n.Fragment,{children:[n.jsx(Yr,{children:"Share Configuration"}),n.jsx(Xr,{children:"Configure what content should be included when sharing your keyboard design."}),n.jsx(xd,{children:n.jsxs(wd,{htmlFor:"include-libraries-toggle",children:[n.jsx(yd,{id:"include-libraries-toggle",type:"checkbox",checked:d,onChange:w=>{const I=w.target.checked;p(I),I||(h(!1),m(null))},"aria-label":"Include custom libraries"}),n.jsx(kd,{$checked:d}),n.jsx("span",{children:"Include custom libraries"})]})}),d&&n.jsxs(n.Fragment,{children:[l&&n.jsxs(_d,{children:[n.jsx(vd,{}),n.jsx("span",{children:"Analyzing configuration..."})]}),x&&n.jsx(jd,{children:x}),!l&&!x&&i.length===0&&n.jsx(Zr,{children:"No custom libraries loaded."}),!l&&!x&&i.length>0&&g.length===0&&n.jsx(Zr,{children:"No custom footprints or libraries are used in this configuration."}),!l&&!x&&g.length>0&&n.jsx($d,{children:g.map((w,I)=>n.jsxs(Cd,{children:[n.jsx(Sd,{id:`injection-${w.name}`,type:"checkbox",checked:w.checked,onChange:()=>M(I),"aria-label":w.name}),n.jsx(Rd,{$type:w.type,children:w.type}),n.jsx(Ed,{htmlFor:`injection-${w.name}`,children:w.name})]},`${w.type}-${w.name}`))})]}),n.jsx(Qr,{children:n.jsx(Id,{onClick:F,disabled:l,children:"Share"})})]}):n.jsxs(n.Fragment,{children:[n.jsx(Yr,{children:"Shareable Configuration Link"}),n.jsx(Xr,{children:"Share this link with others to let them view and use your keyboard configuration, including all of your custom footprints."}),n.jsxs(Ld,{children:[n.jsx(Pd,{ref:A,type:"text",value:y,readOnly:!0,"data-testid":r&&`${r}-input`,"aria-label":"Share link"}),n.jsx(Qr,{children:n.jsxs(Ad,{onClick:D,"data-testid":r&&`${r}-copy`,"aria-label":C?"Link copied":"Copy link",children:[n.jsx("span",{className:"material-symbols-outlined",children:C?"check":"content_copy"}),C?"Link copied":"Copy link"]})})]})]})]})})},gd=f.div`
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
`,md=f.div`
  background-color: ${s.colors.backgroundLight};
  border: 1px solid ${s.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 600px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  position: relative;
`,bd=f.button`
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
`,Yr=f.h2`
  margin: 0 0 1rem 0;
  font-size: ${s.fontSizes.h3};
  color: ${s.colors.text};
  padding-right: 3rem;
`,Xr=f.p`
  margin: 0 0 1.5rem 0;
  font-size: ${s.fontSizes.base};
  color: ${s.colors.textDark};
  line-height: 1.5;
`,xd=f.div`
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
`,wd=f.label`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  user-select: none;
  font-family: ${s.fonts.body};
  font-size: ${s.fontSizes.base};
  color: ${s.colors.text};
`,yd=f.input`
  opacity: 0;
  width: 0;
  height: 0;
  position: absolute;
`,kd=f.span`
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
`,_d=f.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 1.5rem 0;
  color: ${s.colors.textDark};
`,vd=f.div`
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
`,jd=f.p`
  color: ${s.colors.error};
  font-size: ${s.fontSizes.sm};
  margin: 1rem 0;
  padding: 0.75rem;
  background-color: ${s.colors.errorDark}22;
  border: 1px solid ${s.colors.error};
  border-radius: 6px;
`,Zr=f.p`
  color: ${s.colors.textDarker};
  font-size: ${s.fontSizes.sm};
  margin: 1rem 0;
  font-style: italic;
`,$d=f.div`
  max-height: 200px;
  overflow-y: auto;
  border: 1px solid ${s.colors.border};
  border-radius: 6px;
  background-color: ${s.colors.backgroundLighter};
  margin: 1rem 0 1.5rem 0;
  padding: 0.5rem;
`,Cd=f.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem;
  border-radius: 4px;
  transition: background-color 0.15s ease;

  &:hover {
    background-color: ${s.colors.backgroundLight};
  }
`,Sd=f.input`
  cursor: pointer;
  width: 16px;
  height: 16px;
  accent-color: ${s.colors.accent};
`,Ed=f.label`
  cursor: pointer;
  flex: 1;
  color: ${s.colors.text};
  font-size: ${s.fontSizes.sm};
  user-select: none;
`,Rd=f.span`
  font-size: ${s.fontSizes.xs};
  font-weight: ${s.fontWeights.bold};
  padding: 2px 6px;
  border-radius: 4px;
  text-transform: uppercase;
  color: ${s.colors.white};
  background-color: ${e=>{switch(e.$type){case"footprint":return s.colors.badgeFootprint;case"outline":return s.colors.badgeOutline;case"template":return s.colors.badgeTemplate;default:return s.colors.border}}};
`,Id=f.button`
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
`,Ld=f.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: stretch;
`,Qr=f.div`
  display: flex;
  justify-content: center;
  width: 100%;

  @media (min-width: 500px) {
    width: auto;
  }
`,Pd=f.input`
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
`,Ad=f.button`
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
`,lo=[{key:"trackWidthMm",label:"Track width"},{key:"clearanceMm",label:"Clearance"},{key:"viaDiameterMm",label:"Via diameter"},{key:"viaDrillMm",label:"Via drill"},{key:"edgeClearanceMm",label:"Edge clearance"},{key:"holeClearanceMm",label:"Hole clearance"},{key:"minNeckWidthMm",label:"Min neck width"},{key:"minTrackWidthMm",label:"Min track width"},{key:"minClearanceMm",label:"Min clearance"},{key:"minViaDiameterMm",label:"Min via diameter"},{key:"minViaDrillMm",label:"Min via drill"}],uo=[{key:"maxPasses",label:"Max passes",min:1,max:2e3},{key:"timeLimitSeconds",label:"Time limit (s)",min:10,max:1800},{key:"seed",label:"Seed",min:0,max:2147483647}],Dd=e=>{const t=e.toFixed(2);return Number(t)===e?t:String(e)},ei=e=>({...Object.fromEntries(lo.map(({key:t})=>[t,Dd(e[t])])),...Object.fromEntries(uo.map(({key:t})=>[t,String(e[t])])),extraRulesJson:e.extraRulesJson}),ti=e=>e.trim()===""?Number.NaN:Number(e),wt=e=>Math.round(e*1e3),ni=e=>{const t={},o={};for(const{key:h,label:x}of lo){const m=ti(e[h]);Number.isFinite(m)&&wt(m)>=1?o[h]=m:t[h]=`${x} must be a number of at least 0.001 mm.`}for(const{key:h,label:x,min:m,max:y}of uo){const _=ti(e[h]);Number.isInteger(_)&&_>=m&&_<=y?o[h]=_:t[h]=`${x} must be a whole number from ${m} to ${y}.`}const{viaDrillMm:r,viaDiameterMm:i,minViaDrillMm:a,minViaDiameterMm:c}=o;r!==void 0&&i!==void 0&&wt(r)>=wt(i)&&(t.viaDrillMm="The via drill must be smaller than the via diameter."),a!==void 0&&c!==void 0&&wt(a)>=wt(c)&&(t.minViaDrillMm="The min via drill must be smaller than the min via diameter.");const{minNeckWidthMm:d,trackWidthMm:p}=o;d!==void 0&&p!==void 0&&d>p&&(t.minNeckWidthMm="The min neck width must not be wider than the track width.");const l=Pc(e.extraRulesJson).error;return l!==void 0&&(t.extraRulesJson=l),Object.keys(t).length>0?{errors:t}:{settings:{...o,extraRulesJson:e.extraRulesJson},errors:t}},Nd=f.p`
  margin: 0;
  padding: 0.75rem 1rem 0;
  color: ${s.colors.textDarker};
  font-size: ${s.fontSizes.sm};
  line-height: 1.4;
`,oi=f.h5`
  margin: 0;
  padding: 0.75rem 1rem 0;
  color: ${s.colors.text};
  font-size: ${s.fontSizes.sm};
  font-weight: ${s.fontWeights.semiBold};
`,ri=f.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
  gap: 0.75rem;
  padding: 0.5rem 1rem 0;
`,Yn=f.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
`,ii=f.label`
  color: ${s.colors.textDark};
  font-size: ${s.fontSizes.sm};
`,As=`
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
`,zd=f.input`
  ${As}
`,Od=f.textarea`
  ${As}
  min-height: 6rem;
  font-family: ${s.fonts.code};
  resize: vertical;
`,si=f.span`
  color: ${s.colors.error};
  font-size: ${s.fontSizes.sm};
`,Md=f.details`
  padding: 0.75rem 1rem 0;
  color: ${s.colors.textDark};
  font-size: ${s.fontSizes.sm};

  summary {
    cursor: pointer;
    color: ${s.colors.text};
    font-weight: ${s.fontWeights.semiBold};
  }

  ${Yn} {
    margin-top: 0.5rem;
  }
`,Fd=f.div`
  display: flex;
  justify-content: flex-end;
  padding: 0.75rem 1rem;
`,Wd=f.button`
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
`,Td=({settings:e,onChange:t,onReset:o})=>{const[r,i]=u.useState(()=>ei(e)),a=u.useId(),{errors:c}=ni(r),d=(x,m)=>{const y={...r,[x]:m};i(y);const _=ni(y);_.settings&&t(_.settings)},p=()=>{i(ei(Te)),o()},l=(x,m,y)=>{const _=`${a}-${x}`,g=`${_}-error`;return n.jsxs(Yn,{children:[n.jsx(ii,{htmlFor:_,children:m}),n.jsx(zd,{id:_,type:"number",inputMode:"decimal",min:y.min,max:y.max,step:y.step,value:r[x],"aria-invalid":c[x]!==void 0,"aria-describedby":c[x]?g:void 0,onChange:L=>d(x,L.target.value)}),c[x]&&n.jsx(si,{id:g,children:c[x]})]},x)},h=`${a}-extraRulesJson`;return n.jsxs(st,{children:[n.jsx(Nd,{children:"The rules of the routed tracks and vias. The defaults are the two-layer capabilities of JLCPCB."}),n.jsx(oi,{children:"Rules (mm)"}),n.jsx(ri,{children:lo.map(({key:x,label:m})=>l(x,m,{min:.001,step:.01}))}),n.jsx(oi,{children:"Router"}),n.jsx(ri,{children:uo.map(({key:x,label:m,min:y,max:_})=>l(x,m,{min:y,max:_,step:1}))}),n.jsxs(Md,{children:[n.jsx("summary",{children:"Advanced rules (JSON)"}),n.jsxs(Yn,{children:[n.jsx(ii,{htmlFor:h,children:"Autorouter rule options laid over the rules above"}),n.jsx(Od,{id:h,value:r.extraRulesJson,placeholder:'{"allowStackedVias": false}',spellCheck:!1,"aria-invalid":c.extraRulesJson!==void 0,"aria-describedby":c.extraRulesJson?`${h}-error`:void 0,onChange:x=>d("extraRulesJson",x.target.value)}),c.extraRulesJson&&n.jsx(si,{id:`${h}-error`,children:c.extraRulesJson})]})]}),n.jsx(Fd,{children:n.jsx(Wd,{type:"button",onClick:p,children:"Reset to JLCPCB Defaults"})})]})},Ud=e=>e.replace(/[/\\?%*:|"<>]/g,"_")||"Untitled",ai=(e,t)=>{const o=Ud(t);let r=o,i=1;for(;e.has(r);)r=`${o}_${i}`,i++;return e.add(r),r},Xn=(e,t)=>{const o=new Map;for(const r of t){const[i,a,c]=r;let d="footprints";i==="outline"?d="outlines":i==="template"&&(d="templates");const p=e.folder(d);if(p){const l=a.split("/"),h=l.pop();let x=p,m=d;for(const y of l){const _=`${m}/${y}`;let g=o.get(_);g||(g=x.folder(y)||x,o.set(_,g)),x=g,m=_}h&&x.file(`${h}${co(i,c)}`,c)}}},Ds=(e,t,o,r,i)=>{if(o.demo?.svg&&e.file("demo.svg",o.demo.svg),o.outlines){let a=null;for(const[c,d]of Object.entries(o.outlines))(r||!c.startsWith("_"))&&(d.dxf||d.svg)&&(a||(a=e.folder("outlines")),a&&(d.dxf&&a.file(`${c}.dxf`,d.dxf),d.svg&&a.file(`${c}.svg`,d.svg)))}if(o.pcbs&&Object.keys(o.pcbs).length>0){const a=e.folder("pcbs");if(a){for(const[c,d]of Object.entries(o.pcbs)){const p=c.endsWith(".kicad_pcb")?c:`${c}.kicad_pcb`;a.file(p,d)}if(r){for(const[c,d]of Object.entries(o.pcbDsns??{}))a.file(`${c}.dsn`,d);for(const[c,d]of Object.entries(o.pcbSess??{}))a.file(`${c}.ses`,d)}}}if(o.cases){let a=null;for(const[c,d]of Object.entries(o.cases)){const p=!!d.jscad,l=i&&!!d.stl;(p||l)&&(a||(a=e.folder("cases")),a&&(d.jscad&&a.file(`${c}.jscad`,d.jscad),l&&d.stl&&a.file(`${c}.stl`,d.stl)))}}if(r){const a=e.folder("debug");if(a){a.file("raw.txt",t);for(const[c,d]of Object.entries(o))["canonical","points","units"].includes(c)&&a.file(`${c}.yaml`,JSON.stringify(d,null,2))}}},Zn=async(e,t)=>{const o=await e.generateAsync({type:"blob",compression:"DEFLATE",compressionOptions:{level:9}}),r=new Date().toISOString().replace(/[:.]/g,"-").split("T")[0];ia.saveAs(o,`${t}-${r}.zip`)},Ns=async(e,t,o,r,i)=>{const a=new no;a.file("config.yaml",t);const c=a.folder("outputs");c&&Ds(c,t,e,r,i),o&&o.length>0&&Xn(a,o),await Zn(a,"ergogen")},Bd=f.span`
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
`;function Gd(){return n.jsx(n.Fragment,{children:n.jsxs("span",{children:[Rs()?"⌘":"Ctrl"," ⏎"]})})}const Kd=f.div`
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
`,Vd=f.div`
  flex-grow: 1;
`,ci=f(it)`
  display: none;

  @media (max-width: 475px) {
    display: flex;
  }
`,Hd=f.button`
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
`,li=f.div`
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  width: 100%;
  flex-grow: 1;
`,Jd=f.div`
  display: flex;
  gap: 10px;
  align-items: stretch;
  padding: 10px;

  @media (max-width: 639px) {
    display: none;
  }
`,qd=f.div`
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  height: 100%;
  overflow: hidden;
  padding: 0;
`,di=f(Tl)`
  height: 100%;
`,Yd=f.div`
  height: 100%;
  overflow-y: auto;
`,Xd=f(Uc)`
  position: relative;
  flex-grow: 1;
  min-height: 0;
`,Zd=f.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
`,Qd=f.div`
  height: 100%;
  overflow-y: auto;
  padding: 0.5rem;

  @media (min-width: 640px) {
    padding: 1rem;
  }
`,eu=f.p`
  margin: 0;
  padding: 0 1rem 0.75rem;
  color: ${s.colors.textDarker};
  font-size: ${s.fontSizes.sm};
  line-height: 1.4;
`,tu=f.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (min-width: 640px) {
    display: none;
  }
`,nu=f.button`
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
`,ui=f.div`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100%;
  display: flex;
  flex-direction: row;

  @media (max-width: 639px) {
    width: ${e=>e.$fullWidth?"100%":"auto"};
  }
`,fi=f.div`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100%;
`,ou=f.div`
  display: flex;
  height: 100%;
  min-height: 0;
  width: 100%;
`,ru=({pwaState:e})=>{const t=()=>Math.max(200,window.innerWidth*.33),o=()=>Math.max(150,window.innerWidth*.15),r=()=>Math.max(350,window.innerWidth*.15),[i,a]=u.useState({key:"demo.svg",extension:"svg",content:""}),[c,d]=u.useState(!1),p=D=>{a(D),g?.showConfig||g?.setShowDownloads(!1)},[l,h]=u.useState({key:-1,type:"",name:"",content:""}),[x,m]=u.useState(!1),[y,_]=u.useState(window.innerWidth<=639),g=De(),L=!0;u.useEffect(()=>{const D=()=>{_(window.innerWidth<=639)};return window.addEventListener("resize",D),()=>window.removeEventListener("resize",D)},[]),sa(Rs()?"meta+enter":"ctrl+enter",D=>{D?.target?.closest?.(".monaco-editor")||g&&(B("shortcut_used",{action:"generate"}),g.generateNow(Hn(g),g.injectionInput,{pointsonly:!1,isManual:!0}).catch($e(g.setError,"Failed to generate")))},{enableOnFormTags:!0,preventDefault:!0,ignoreEventWhen:D=>!!D.target?.closest?.(".monaco-editor")}),u.useEffect(()=>{if(l.key===-1||l.name===""||l.content==="")return;const D=[l.type,l.name,l.content];let w=[];Array.isArray(g?.injectionInput)&&(w=[...g.injectionInput]);const I=w.length;if(I===0||I===l.key)w.push(D),h({...l,key:I});else{const W=w[l.key];if(!W||W[0]===l.type&&W[1]===l.name&&W[2]===l.content)return;w=w.map((P,N)=>N===l.key?D:P)}g?.setInjectionInput(w)},[g,l]);const E=Hn(g),R=Hl(g?.results,i.key,i.extension,E),C=u.useRef(null),S=!!g?.results;if(u.useEffect(()=>{if(!S){C.current=null;return}if(!R.key||!R.extension)return;const D=`${R.key}|${R.extension}`;C.current!==D&&(C.current=D,B("preview_loaded",{preview_type:R.extension,preview_kind:Vl(R.key)}))},[R.key,R.extension,S]),!g)return null;const A=D=>{const w={...l,name:D.target.value};h(w)},O=D=>{if(!Array.isArray(g?.injectionInput))return;B("injection_deleted",{injection_type:qi(D.type)});const w=[...g.injectionInput].filter((I,W)=>W!==D.key);if(g.setInjectionInput(w),l.key===D.key)h({key:-1,type:"",name:"",content:""});else if(l.key>=D.key){const I={...l,key:l.key-1};h(I)}},z=()=>{const D=g.getRealtimeConfigInput?.()??g.configInput;if(D===void 0)return;B("download_button_clicked",{download_type:"yaml",source:"editor"});const w=document.createElement("a"),I=new Blob([D],{type:"text/yaml"});w.href=URL.createObjectURL(I),w.download="config.yaml",document.body.appendChild(w),w.click(),URL.revokeObjectURL(w.href),document.body.removeChild(w)},v=()=>{E&&(B("share_button_clicked",{has_injections:!!g.injectionInput?.length,injections_count:g.injectionInput?.length||0,source:"subheader"}),d(!0))},M=()=>{!g.results||!E||g.isGenerating||g.isJscadConverting||(B("archive_single_downloaded",{has_injections:!!g.injectionInput?.length,injections_count:g.injectionInput?.length||0,stored_configs_count:g.configs?.length||0,source:"subheader"}),Ns(g.results,E,g.injectionInput,g.debug,g.stlPreview).catch($e(g.setError,"Failed to create the archive")))},F=()=>{g.generateNow(E,g.injectionInput,{pointsonly:!1,isManual:!0}).catch($e(g.setError,"Failed to generate"))};return n.jsxs(n.Fragment,{children:[c&&n.jsx(Ps,{config:E,injections:g.injectionInput||[],onClose:()=>d(!1)}),n.jsxs(qd,{children:[!g.showSettings&&n.jsxs(Kd,{children:[n.jsx(it,{className:g.showConfig?"active":"",onClick:()=>g.setShowConfig(!0),"aria-label":"Show configuration panel","data-testid":"mobile-config-button",children:"Config"}),n.jsx(it,{className:g.showConfig?"":"active",onClick:()=>g.setShowConfig(!1),"aria-label":"Show outputs panel","data-testid":"mobile-outputs-button",children:"Outputs"}),n.jsx(Vd,{}),g.showConfig&&n.jsxs(n.Fragment,{children:[n.jsx(Hd,{onClick:F,"aria-label":"Generate configuration","data-testid":"mobile-generate-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"refresh"})}),n.jsx(ci,{onClick:v,disabled:!E,"aria-label":"Share configuration","data-testid":"mobile-share-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"share"})}),n.jsx(it,{onClick:z,"aria-label":"Download configuration","data-testid":"mobile-download-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]}),!g.showConfig&&n.jsxs(n.Fragment,{children:[n.jsx(ci,{onClick:M,disabled:g.isGenerating||g.isJscadConverting,"aria-label":"Download archive of all generated files","data-testid":"mobile-download-outputs-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"archive"})}),n.jsx(it,{onClick:()=>g.setShowDownloads(!g.showDownloads),"aria-label":g.showDownloads?"Hide downloads panel":"Show downloads panel","data-testid":"mobile-downloads-toggle-button",children:n.jsx("span",{className:"material-symbols-outlined",children:g.showDownloads?"expand_content":"collapse_content"})})]})]}),n.jsx(ou,{children:g.showSettings?n.jsxs(n.Fragment,{children:[n.jsx(Dn,{initialWidth:r(),minWidth:150,maxWidth:"70%",side:"left","data-testid":"settings-panel",style:{display:x&&y?"none":void 0},children:n.jsxs(Qd,{children:[n.jsxs(Zd,{children:[n.jsx(xt,{children:"General"}),n.jsxs(st,{children:[n.jsx(Xe,{optionId:"autogen",label:"Auto-generate",description:"Automatically generate new outputs and update previews on changes.",setSelected:g.setAutoGen,checked:g.autoGen,"aria-label":"Enable auto-generate"}),n.jsx(Xe,{optionId:"autogen3d",label:"Auto-generate PCB & 3D",description:"Build 3D models and PCB files during generation (can be slow).",setSelected:g.setAutoGen3D,checked:g.autoGen3D,"aria-label":"Enable auto-generate PCB and 3D (slow)"}),n.jsx(Xe,{optionId:"debug",label:"Debug",description:"Include debug files in the outputs.",setSelected:g.setDebug,checked:g.debug,"aria-label":"Enable debug mode"})]}),n.jsx(xt,{children:"Previews (Experimental)"}),n.jsxs(st,{children:[n.jsx(Xe,{optionId:"kicanvasPreview",label:"KiCad Preview",description:"Render interactive PCB layouts using KiCanvas.",setSelected:g.setKicanvasPreview,checked:g.kicanvasPreview,"aria-label":"Enable KiCad preview (experimental)"}),n.jsx(Xe,{optionId:"stlPreview",label:"STL Preview",description:"Render 3D preview of generated cases.",setSelected:g.setStlPreview,checked:g.stlPreview,"aria-label":"Enable STL preview (experimental)"})]}),n.jsx(xt,{children:"Experimental"}),n.jsxs(st,{children:[n.jsx(Xe,{optionId:"autorouting",label:"Autorouting",description:"Route the tracks of a KiCad 8 PCB in your browser, on demand, with the Autoroute button of the PCB in Outputs.",setSelected:g.setAutorouting,checked:g.autorouting,"aria-label":"Enable autorouting (experimental)"}),g.autorouting&&!g.autoGen3D&&n.jsx(eu,{children:"With Auto-generate PCB & 3D off, PCBs to route come only from Generate."})]}),g.autorouting&&n.jsx(Td,{settings:g.autoroutingSettings,onChange:g.setAutoroutingSettings,onReset:g.resetAutoroutingSettings}),n.jsx(xt,{children:"Privacy"}),n.jsx(st,{children:n.jsx(Xe,{optionId:"sendUsageMetrics",label:"Send Usage Metrics",description:L?"Help improve Ergogen Web UI by sharing usage statistics and telemetry. Your configs are not sent.":"Unavailable: this copy of Ergogen Web UI was built without an analytics tag ID, so no usage statistics are sent.",setSelected:g.setSendUsageMetrics,checked:L&&g.sendUsageMetrics,disabled:!L,"aria-label":"Send usage metrics"})}),e&&n.jsxs(n.Fragment,{children:[n.jsx(xt,{children:"Offline"}),n.jsx(st,{children:n.jsx(ld,{isAvailable:e.isAvailable,isInstalled:e.isInstalled,isInstalling:e.isInstalling,onInstall:e.onInstall})})]})]}),n.jsx(Dl,{setInjectionToEdit:h,deleteInjection:O,injectionToEdit:l,onInjectionSelect:()=>m(!0),"data-testid":"injections-container"})]})}),n.jsx(ui,{$fullWidth:x&&y,children:n.jsxs(li,{children:[y&&n.jsxs(tu,{children:[n.jsxs(Xt,{as:"h4",style:{marginTop:0},children:[l.type?l.type.charAt(0).toUpperCase()+l.type.slice(1):"Footprint"," ","name"]}),n.jsx(nu,{onClick:()=>{m(!1),h({key:-1,type:"",name:"",content:""})},"aria-label":"Close editor","data-testid":"mobile-editor-close",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),!y&&n.jsxs(Xt,{as:"h4",children:[l.type?l.type.charAt(0).toUpperCase()+l.type.slice(1):"Footprint"," ","name"]}),n.jsx(Jl,{value:l.name,onChange:A,disabled:l.key===-1,"aria-label":`${l.type?l.type.charAt(0).toUpperCase()+l.type.slice(1):"Footprint"} name`,"data-testid":"footprint-name-input"}),n.jsxs(Xt,{as:"h4",children:[l.type?l.type.charAt(0).toUpperCase()+l.type.slice(1):"Footprint"," ","code"]}),n.jsx(Kc,{injection:l,setInjection:h,options:{readOnly:l.key===-1}})]})})]}):n.jsxs(n.Fragment,{children:[g.showConfig&&n.jsx(Dn,{initialWidth:t(),minWidth:250,maxWidth:"60%",side:"left","data-testid":"config-panel",children:n.jsxs(li,{children:[n.jsx(Xd,{"data-testid":"config-editor"}),n.jsxs(Jd,{children:[n.jsx(Rt,{onClick:F,"aria-label":"Generate configuration","data-testid":"generate-button",children:n.jsxs("span",{style:{display:"flex",alignItems:"center",width:"100%",justifyContent:"center"},children:[n.jsx("span",{children:"Generate"}),n.jsx(Bd,{children:Gd()})]})}),n.jsx(it,{onClick:z,"aria-label":"Download configuration","data-testid":"download-config-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]})]})}),n.jsx(ui,{$fullWidth:!g.showConfig,children:g.showDownloads?n.jsxs(n.Fragment,{children:[n.jsx(fi,{children:n.jsx(di,{"data-testid":`${R.key}-file-preview`,previewExtension:R.extension,previewKey:`${R.key}-${g.resultsVersion}`,previewContent:R.content})}),n.jsx(Dn,{initialWidth:o(),minWidth:105,maxWidth:"30%",side:"right","data-testid":"downloads-panel",children:n.jsx(Yd,{children:n.jsx(fl,{setPreview:p,previewKey:R.key,"data-testid":"downloads-container"})})})]}):n.jsx(fi,{children:n.jsx(di,{"data-testid":`${R.key}-file-preview`,previewExtension:R.extension,previewKey:`${R.key}-${g.resultsVersion}`,previewContent:R.content})})})]})})]})]})},zs=e=>`meta:
  engine: ${e}
units:
points:
  zones:
    matrix:
outlines:
pcbs:
cases:
`,Qn={label:"Empty YAML configuration",author:"ceoloide",value:zs("4.3.0")},iu={label:"Absolem",author:"MrZealot",value:`meta:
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
    distance: 223.7529778`},su={label:"Atreus",author:"MrZealot",value:`meta:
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
`},au={label:"A. Dux",author:"tapioki",value:`meta:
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
`},cu={label:"Corney Island",author:"ceoloide",value:`meta:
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
          rotate: 90`},lu={label:"Wubbo",author:"cache.works",value:`meta:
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
`},du={label:"Sweep-like",author:"jcmkk3",value:`meta:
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
`},uu={label:"Reviung41",author:"jcmkk3",value:`meta:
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
`},fu={label:"Tiny20",author:"enzocoralc",value:`meta:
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
`},pu={label:"Alpha",author:"jcmkk3",value:`meta:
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
`},hu={label:"Plank",author:"cache.works",value:`meta:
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
`},gu={label:"Curly-45",author:"peterjc",value:`meta:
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
`},mu={label:"Briefs 56",author:"ceoloide",value:`# Inspired by the Dygma Sonsei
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
`},bu={label:"Willy 50",author:"ceoloide",value:`# Inspired by the Keychron Orca Echo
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
`},xu=[Qn],wu=[iu,su],yu=[au,cu,du,uu,fu],ku=[lu,pu,hu,gu,mu,bu],_u=[{label:"Empty configurations",options:xu},{label:"Simple (points only)",options:wu},{label:"Complete (with pcb)",options:yu},{label:"Miscellaneous",options:ku}],vu=e=>{const t=ke.load(e.value),o=t?.meta?.engine??t?.["meta.engine"];return o===null?void 0:o},Os=(e,t=At())=>{const o=vu(e);return o===void 0?!0:typeof o=="string"&&za(t,o)},ju=(e=At())=>_u.map(t=>({...t,options:t.options.filter(o=>Os(o,e))})).filter(t=>t.options.length>0),$u=e=>Os(Qn,e)?Qn.value:zs(e),Cu=async e=>new Promise((t,o)=>{const r=new FileReader;r.onload=i=>{i.target?.result&&typeof i.target.result=="string"?t(i.target.result):o(new Error("Failed to read file as text"))},r.onerror=()=>o(new Error("Failed to read file")),r.readAsText(e)}),Su=async e=>{const o=e.name.toLowerCase().split(".").pop(),r=o==="zip"||o==="ekb";if(Bn(e.size,r),o==="yaml"||o==="yml"||o==="json")return{config:await Cu(e),footprints:[],outlines:[],templates:[]};if(r){const i=await e.arrayBuffer(),a=await Ua(i),c=a.injections.filter(l=>l.type==="footprint").map(l=>({name:l.name,content:l.content})),d=a.injections.filter(l=>l.type==="outline").map(l=>({name:l.name,content:l.content})),p=a.injections.filter(l=>l.type==="template").map(l=>({name:l.name,content:l.content}));return{config:a.config,footprints:c,outlines:d,templates:p}}else throw new Error("Unsupported file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb")},Ms=()=>n.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",fill:"currentColor",className:"bi bi-github",viewBox:"0 0 98 96",children:n.jsx("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z",fill:"currentColor"})}),Eu=()=>n.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 4.2333332 4.2333335",version:"1.1",fill:"currentColor",children:[n.jsxs("defs",{children:[n.jsxs("linearGradient",{id:"linearGradient6924-6",children:[n.jsx("stop",{style:{stopColor:"#ffffff",stopOpacity:0},offset:"0"}),n.jsx("stop",{offset:"0.49517274",style:{stopColor:"#ffffff",stopOpacity:.3}}),n.jsx("stop",{style:{stopColor:"#ffffff",stopOpacity:.3},offset:"1"})]}),n.jsx("linearGradient",{id:"linearGradient6918-3",x1:"42519.285",y1:"-7078.7891",x2:"42575.336",y2:"-6966.9307",gradientUnits:"userSpaceOnUse",href:"#linearGradient6924-6"})]}),n.jsxs("g",{transform:"matrix(0.06551432,0,0,0.06551432,-2.232417,-1.431776)",children:[n.jsx("path",{id:"path6733-5",style:{fontVariationSettings:"normal",opacity:1,vectorEffect:"none",fill:"url(#linearGradient6918-3)",fillOpacity:1,stroke:"none",strokeWidth:3.67846,strokeLinecap:"butt",strokeLinejoin:"miter",strokeMiterlimit:2,strokeDashoffset:0,strokeOpacity:1,paintOrder:"stroke markers fill",stopColor:"#000000",stopOpacity:1},d:"m 42519.285,-7078.7891 a 0.76086879,0.56791688 0 0 0 -0.738,0.6739 l 33.586,125.8886 a 87.182358,87.182358 0 0 0 39.381,-33.7636 l -71.565,-92.5196 a 0.76086879,0.56791688 0 0 0 -0.664,-0.2793 z",transform:"matrix(0.37058478,0,0,0.37058478,-15690.065,2662.0533)"}),n.jsx("path",{id:"path360787",style:{opacity:1,fill:"#ffffff",fillOpacity:1,strokeWidth:17.0055,paintOrder:"markers fill stroke",stopColor:"#000000"},d:"m 11249.461,-1883.6961 c -12.74,0 -23.067,10.3275 -23.067,23.0671 0,4.3335 1.22,8.5795 3.522,12.2514 l 19.232,-24.8636 c 0.138,-0.1796 0.486,-0.1796 0.624,0 l 19.233,24.8646 c 2.302,-3.6721 3.523,-7.9185 3.523,-12.2524 0,-12.7396 -10.327,-23.0671 -23.067,-23.0671 z",transform:"matrix(1.4006354,0,0,1.4006354,-15690.065,2662.0533)"})]})]}),Ru=()=>n.jsx("svg",{width:"16",height:"16",viewBox:"0 0 212 212",fill:"none",stroke:"currentColor",children:n.jsxs("g",{transform:"translate(6,6)",children:[n.jsx("path",{d:"M58 168 v-98 a50 50 0 0 1 50-50 h20",strokeWidth:"25"}),n.jsx("path",{d:"M58 168 v-30 a50 50 0 0 1 50-50 h20",strokeWidth:"25"}),n.jsx("circle",{cx:"142",cy:"20",r:"18",strokeWidth:"15"}),n.jsx("circle",{cx:"142",cy:"88",r:"18",strokeWidth:"15"}),n.jsx("circle",{cx:"58",cy:"180",r:"18",strokeWidth:"15"})]})}),eo=f.div`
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
`,Iu=f.div`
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
`,Lu=f.div`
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
  background-color: ${s.colors.backgroundLight};
  border: 3px dashed ${s.colors.accent};
  border-radius: 8px;
  padding: 2rem;
  font-size: ${s.fontSizes.h3};
  color: ${s.colors.text};
  text-align: center;
`,Au=f.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;

  @media (max-width: 640px) {
    padding: 1rem 0.5rem;
  }
`,Du=f.h1`
  font-size: ${s.fontSizes.h1};
  text-align: center;
  margin-bottom: 1rem;
`,Nu=f.p`
  font-size: ${s.fontSizes.lg};
  text-align: center;
  margin-bottom: 3rem;
  color: ${s.colors.textDark};
`,zu=f.div`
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
`,Ou=f.div`
  display: flex;
  gap: 0.5rem;
  width: 100%;
  min-width: 0;

  button {
    flex-shrink: 0;
  }
`,Mu=f.div`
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
`,Fu=f.div`
  position: relative;
  display: flex;
  align-items: center;
  flex-shrink: 0;
  user-select: none;
`,Wu=f.button`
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
`,Tu=f.div`
  width: 1px;
  background-color: ${s.colors.border};
  margin: 0.75rem 0;
  flex-shrink: 0;
`,Uu=f.input`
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
`,Bu=f.div`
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
`,Gu=f.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 0.75rem;
  font-size: ${s.fontSizes.bodySmall};
  color: ${({$active:e})=>e?s.colors.white:s.colors.textDark};
  background-color: ${({$active:e})=>e?s.colors.accent:"transparent"};
  cursor: pointer;

  &:hover,
  &:focus-visible {
    background-color: ${({$active:e})=>e?s.colors.accent:s.colors.backgroundLighter};
    color: ${s.colors.white};
  }

  svg {
    width: 16px;
    height: 16px;
    color: currentColor;
    display: block;
  }
`,Ku=f(xe)`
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

  ${eo} {
    margin-right: 0;
  }
`,Vu=f.input`
  display: none;
`,pi=f.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
`,hi=f.div`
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
`,Hu=f.img`
  width: 100%;
  height: 150px;
  object-fit: contain;
  padding: 8px;
  box-sizing: border-box;
  background-color: ${s.colors.backgroundLighter};
`,gi=f.div`
  padding: 1rem;
  font-weight: ${s.fontWeights.semiBold};
  text-align: center;
`,Ju=f.div`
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
`,qu=f.div`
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
`,mi=[{value:"github",name:"GitHub",Icon:Ms},{value:"codeberg",name:"Codeberg",Icon:Eu},{value:"forgejo",name:"Forgejo",Icon:Ru}],Yu=e=>e?.focus(),Xu=()=>{const e=At(),t=u.useMemo(()=>ju(e).flatMap(j=>j.options).filter(j=>j.label!=="Empty YAML configuration"),[e]),o=$u(e),r=to(),i=De(),[a,c]=u.useState(""),[d,p]=u.useState("github"),[l,h]=u.useState(!1),[x,m]=u.useState(!1),y=l||x,[_,g]=u.useState(!1),L=u.useRef(null),E=u.useRef(null),[R,C]=u.useState(!1),{name:S,Icon:A}=mi.find(({value:j})=>j===d),O=()=>{E.current?.focus(),C(!1)},z=j=>{p(j),O()},v=j=>{(j.key==="ArrowDown"||j.key==="ArrowUp")&&(j.preventDefault(),C(!0))},M=(j,J)=>{if(j.key==="Tab"){O();return}const{previousElementSibling:oe,nextElementSibling:ce}=j.currentTarget;switch(j.key){case"ArrowDown":ce?.focus();break;case"ArrowUp":oe?.focus();break;case"Enter":case" ":z(J);break;case"Escape":O();break;default:return}j.preventDefault()},F=u.useRef(!0),D=u.useRef(0),w=u.useRef(!1),I=u.useRef(i);I.current=i,u.useEffect(()=>{F.current=!0;const j=J=>{L.current&&!L.current.contains(J.target)&&C(!1)};return document.addEventListener("mousedown",j),()=>{F.current=!1,w.current&&(w.current=!1,I.current?.setIsGenerating(!1)),document.removeEventListener("mousedown",j)}},[]);const[W,P]=u.useState(!1),N=j=>{c(j),j.includes("github.com/")?p("github"):j.includes("codeberg.org/")?p("codeberg"):(j.startsWith("http://")||j.startsWith("https://")||j.includes("/")&&!j.includes("github.com/")&&!j.includes("codeberg.org/")&&j.split("/")[0].includes("."))&&p("forgejo")},{currentConflict:q,processInjectionsWithConflictResolution:H,handleConflictResolution:Z,handleConflictCancel:ee,clearConflicts:V}=cn({setInjectionInput:j=>i?.setInjectionInput(j),setConfigInput:j=>{i?.createNewConfig(j)},generateNow:async(j,J,oe)=>{w.current=!1,i&&(j||i.setIsGenerating(!1),await i.generateNow(j,J,oe))},getCurrentInjections:()=>i?.injectionInput||[],onConflictPause:()=>{w.current=!1,i?.setIsGenerating(!1)},onComplete:async()=>{g(!0)},setError:j=>i?.setError(j)});u.useEffect(()=>{const j=new URLSearchParams(window.location.search),J=j.has("github")||j.has("codeberg")||j.has("forgejo")||j.has("gitea");!q&&(_||J)&&i?.configInput&&(r("/"),g(!1))},[_,q,i?.configInput,r]),u.useEffect(()=>{i?.pruneDeletedConfigs?.()},[i]);const U=async j=>{if(i){D.current+=1,V(),m(!1),h(!1),w.current&&(w.current=!1,i.setIsGenerating(!1));const J=j===o;let oe="unknown";if(J)oe="empty_configuration";else{const ce=t.find(te=>te.value===j);ce&&(oe=ce.label.toLowerCase().replace(/\s+/g,"_"))}B("example_loaded",{example_name:oe,is_empty:J}),i.createNewConfig(j),await i.generateNow(j,i.injectionInput,{pointsonly:!1}),g(!0)}},Q=async j=>{if(i){const J=i.configs.find(oe=>oe.id===j);J&&(D.current+=1,V(),m(!1),h(!1),w.current&&(w.current=!1,i.setIsGenerating(!1)),i.selectConfig(j),B("saved_config_loaded",{stored_configs_count:i.configs.length}),await i.generateNow(J.config,i.injectionInput,{pointsonly:!1}),g(!0))}},ae=[...i?.configs||[]].sort((j,J)=>new Date(J.updatedAt).getTime()-new Date(j.updatedAt).getTime()).slice(0,4),ue=async(j,J,oe,ce,te=null,re)=>{if(!i)throw new Error("Configuration context not available");const Ee=ts(j,J,oe);await H(Ee,ce,te,re)},be=async(j,J)=>{await Z(j,J)},we=()=>{w.current=!1,ee(),h(!1),m(!1),i?.setIsGenerating(!1)},_e=()=>{if(!a||!i)return;const{setError:j,clearError:J,setIsGenerating:oe}=i,ce=++D.current;V(),h(!1),m(!0),oe(!0),J(),B("repo_loaded",{provider:d});const te=ss(d,a);if("error"in te){w.current=!1,j(te.error),ne(te.error,!1,"repository_load","REPOSITORY_LOAD_FAILED"),m(!1),oe(!1);return}w.current=!0,rs(te.url).then(async re=>{if(!(!F.current||ce!==D.current)&&i){re.rateLimitWarning&&j(re.rateLimitWarning);try{await ue(re.footprints,re.outlines,re.templates||[],re.config)}catch(Ee){throw new Error(`Failed to process footprints: ${Ee instanceof Error?Ee.message:"Unknown error"}`)}}}).catch(re=>{if(!F.current||ce!==D.current)return;w.current=!1,j(`Failed to load from ${d==="github"?"GitHub":d==="codeberg"?"Codeberg":"Forgejo/Gitea"} repository: ${re.message}`),ne(re,!1,"repository_load","REPOSITORY_LOAD_FAILED"),i?.setInfo(null),m(!1),oe(!1)}).finally(()=>{F.current&&ce===D.current&&m(!1)})},Le=u.useRef(null),Pe=()=>{Le.current?.click()},Ze=async j=>{if(!i)return;const{setError:J,clearError:oe,setIsGenerating:ce}=i,te=++D.current;V(),m(!1),h(!0),ce(!0),w.current=!0,oe(),B("local_file_loaded",{file_type:$a(j.name),file_size:j.size});try{const re=await Su(j);if(!F.current||te!==D.current)return;await ue(re.footprints,re.outlines,re.templates||[],re.config)}catch(re){if(!F.current||te!==D.current)return;w.current=!1,J(`Failed to load local file: ${re instanceof Error?re.message:"Unknown error"}`),ne(re instanceof Error?re:String(re),!1,"local_file","LOCAL_FILE_LOAD_FAILED"),i.setInfo(null),h(!1),ce(!1)}finally{F.current&&te===D.current&&h(!1)}},Nt=async j=>{const J=j.target.files?.[0];J&&(j.target.value="",await Ze(J))},zt=j=>{j.preventDefault(),j.stopPropagation(),!y&&P(!0)},Qe=j=>{j.preventDefault(),j.stopPropagation()},Se=j=>{if(j.preventDefault(),j.stopPropagation(),y)return;const J=j.currentTarget,oe=j.relatedTarget;(!oe||!J.contains(oe))&&P(!1)},Ot=async j=>{if(j.preventDefault(),j.stopPropagation(),y)return;P(!1);const J=Array.from(j.dataTransfer.files),oe=[".yaml",".yml",".json",".zip",".ekb"],ce=J.find(te=>{const re=te.name.toLowerCase();return oe.some(Ee=>re.endsWith(Ee))});if(ce)await Ze(ce);else if(J.length>0&&i){const te="Invalid file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb";i.setError(te),ne(te,!1,"local_file","LOCAL_FILE_LOAD_FAILED")}},Ce=$e(i?.setError,"Failed to load the configuration");return n.jsxs(Iu,{$isDragging:W,onDragEnter:zt,onDragOver:Qe,onDragLeave:Se,onDrop:j=>{Ot(j).catch(Ce)},"data-testid":"welcome-page-wrapper",children:[n.jsx(Lu,{$isVisible:W,children:n.jsx(Pu,{children:"Drop file here to load configuration"})}),q&&n.jsx(nn,{injectionName:q.name,injectionType:q.type,onResolve:(j,J)=>{be(j,J).catch(Ce)},onCancel:we,"data-testid":"conflict-dialog"}),n.jsxs(Au,{children:[n.jsx(Du,{children:"Ergogen Web UI"}),n.jsxs(Nu,{children:["A web-based interface for Ergogen, the ergonomic keyboard generator.",n.jsx("br",{}),"Start a new design below."]}),n.jsxs(zu,{children:[n.jsxs(Nn,{children:[n.jsx("h2",{children:"Start Fresh"}),n.jsx("p",{children:"Begin with a completely blank slate."}),n.jsx(xe,{onClick:()=>{U(o).catch(Ce)},"aria-label":"Start with empty configuration","data-testid":"empty-config-button",children:"Empty Configuration"})]}),n.jsxs(Nn,{children:[n.jsx("h2",{children:"From Local File"}),n.jsx("p",{children:"Load a configuration from your computer. Supports *.yaml, *.json, *.zip, and *.ekb files."}),n.jsx(Vu,{ref:Le,type:"file",accept:".yaml,.yml,.json,.zip,.ekb",onChange:j=>{Nt(j).catch(Ce)},disabled:y,"aria-label":"Select local file to load","data-testid":"local-file-input"}),n.jsx(xe,{onClick:Pe,disabled:y,"aria-label":"Select local file to load","data-testid":"local-file-button",children:l?n.jsxs(n.Fragment,{children:[n.jsx(eo,{})," Loading..."]}):"Choose File"})]}),n.jsxs(Nn,{children:[n.jsx("h2",{children:"From Repo"}),n.jsx("p",{children:'Link to a YAML config file on a Git provider (e.g. GitHub, Codeberg, Forgejo), or simply a repository name like "user/repo".'}),n.jsx(Ou,{children:n.jsxs(Mu,{children:[n.jsxs(Fu,{ref:L,children:[n.jsxs(Wu,{ref:E,type:"button",onClick:()=>C(!R),onKeyDown:v,disabled:y,"aria-label":`Repository provider source: ${S}`,"aria-haspopup":"listbox","aria-expanded":R,children:[n.jsx(A,{}),n.jsx("span",{className:"material-symbols-outlined",children:"arrow_drop_down"})]}),R&&n.jsx(Bu,{role:"listbox","aria-label":"Repository provider source",children:mi.map(({value:j,name:J,Icon:oe})=>n.jsxs(Gu,{ref:j===d?Yu:void 0,role:"option","aria-selected":j===d,tabIndex:-1,$active:j===d,onClick:()=>z(j),onKeyDown:ce=>M(ce,j),children:[n.jsx(oe,{}),J]},j))})]}),n.jsx(Tu,{}),n.jsx(Uu,{placeholder:d==="forgejo"?"host/user/repo":"user/repo",value:a,onChange:j=>N(j.target.value),onKeyDown:j=>{j.key==="Enter"&&!y&&a.trim()!==""&&(j.preventDefault(),_e())},disabled:y,"aria-label":"Repository URL or path","data-testid":"repo-input"}),n.jsx(Ku,{onClick:_e,disabled:y||!a,"aria-label":"Load configuration from repository","data-testid":"repo-load-button",children:x?n.jsx(eo,{}):n.jsx("span",{className:"material-symbols-outlined",style:{display:"block"},children:"cloud_download"})})]})})]})]}),ae.length>0&&n.jsxs(n.Fragment,{children:[n.jsx("h2",{style:{textAlign:"center",marginBottom:"2rem",fontSize:s.fontSizes.h2},children:"Pick up where you left"}),n.jsx(pi,{style:{marginBottom:"3rem"},children:ae.map(j=>n.jsxs(hi,{onClick:()=>{Q(j.id).catch(Ce)},"aria-label":`Load ${j.name} configuration`,"data-testid":`saved-config-${j.name.toLowerCase().replace(/\s+/g,"-")}`,children:[j.previewSvg?n.jsx(Ju,{dangerouslySetInnerHTML:{__html:j.previewSvg}}):n.jsx(qu,{children:n.jsx("span",{className:"material-symbols-outlined",children:"keyboard_off"})}),n.jsx(gi,{children:j.name})]},j.id))})]}),t.length>0&&n.jsxs(n.Fragment,{children:[n.jsx("h2",{style:{textAlign:"center",marginBottom:"2rem",fontSize:s.fontSizes.h2},children:"Or start from an example"}),n.jsx(pi,{children:t.map(j=>n.jsxs(hi,{onClick:()=>{U(j.value).catch(Ce)},"aria-label":`Load ${j.label} example`,"data-testid":`example-${j.label.toLowerCase().replace(/\s+/g,"-")}`,children:[n.jsx(Hu,{src:`/images/previews/${j.label.toLowerCase().replace(/[\s()]/g,"_")}.svg`,alt:`${j.label} preview`}),n.jsx(gi,{children:j.label})]},j.label))})]})]})]})},Fs=({versionInfo:e,"data-testid":t})=>{const[o,r]=u.useState(!1),i=u.useRef(null),a=()=>{i.current&&clearTimeout(i.current),r(!0)},c=()=>{i.current=setTimeout(()=>{r(!1)},250)},d=()=>{i.current&&clearTimeout(i.current)},p=()=>{i.current=setTimeout(()=>{r(!1)},250)},l=h=>{h.stopPropagation(),r(x=>!x)};return u.useEffect(()=>{if(!o)return;const h=()=>{r(!1)};return window.addEventListener("click",h),()=>{window.removeEventListener("click",h)}},[o]),u.useEffect(()=>()=>{i.current&&clearTimeout(i.current)},[]),n.jsxs(Zu,{onMouseEnter:a,onMouseLeave:c,"data-testid":t,children:[n.jsx(Qu,{onClick:l,"data-testid":t&&`${t}-badge`,"aria-label":"Custom Ergogen version indicator",children:n.jsx("span",{className:"material-symbols-outlined",children:"science"})}),o&&n.jsxs(ef,{onMouseEnter:d,onMouseLeave:p,onClick:h=>h.stopPropagation(),"data-testid":t&&`${t}-popover`,children:[n.jsx(tf,{children:"Custom Ergogen Version"}),n.jsx(nf,{children:"This website is running a custom version of Ergogen for development and preview purposes."}),n.jsxs(of,{href:e.url,target:"_blank",rel:"noopener noreferrer","data-testid":t&&`${t}-link`,children:[n.jsx("span",{children:e.label}),n.jsx("span",{className:"material-symbols-outlined open-icon",children:"open_in_new"})]})]})]})},Zu=f.span`
  position: relative;
  display: inline-flex;
  align-items: center;
  transform: translateY(-5px);
`,Qu=f.span`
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
`,ef=f.div`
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
`,tf=f.div`
  font-size: 12px;
  font-weight: ${s.fontWeights.semiBold};
  color: ${s.colors.white};
`,nf=f.div`
  font-size: 11px;
  color: ${s.colors.textDark};
  line-height: 1.4;
`,of=f.a`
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
`,rf=on`
  0%   { box-shadow: 0 0 0 0   ${s.colors.accent}99; }
  70%  { box-shadow: 0 0 0 6px ${s.colors.accent}00; }
  100% { box-shadow: 0 0 0 0   ${s.colors.accent}00; }
`,sf=on`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,af=f.button`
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
  animation: ${rf} ${e=>e.$isUpdating?"0.6s":"2s"}
    ease-out infinite;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease;

  .material-symbols-outlined {
    font-size: 14px !important;
    ${e=>e.$isUpdating&&zi`
        animation: ${sf} 1s linear infinite;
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
`,cf=({onClick:e,"data-testid":t})=>{const[o,r]=u.useState(!1),i=()=>{r(!0),e()};return n.jsxs(af,{onClick:i,disabled:o,$isUpdating:o,"aria-label":o?"Updating version...":"Update available — click to reload and apply","data-testid":t??"update-chip",children:[n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:o?"sync":"update"}),o?"Updating version...":"Update Available"]})},lf=f.header`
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
`,df=f.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-direction: row;
  flex-grow: 1;
  min-width: 0;
  width: 100%;
`,uf=f.div`
  display: flex;
  align-items: center;
  gap: 10px;
`,ff=f.div`
  display: flex;
  align-items: center;
  gap: 6px;
`,pf=f.div`
  font-size: ${s.fontSizes.base};
  font-weight: ${s.fontWeights.semiBold};
  color: ${s.colors.white};
  display: flex;
  align-items: center;
  @media (max-width: 639px) {
    display: none;
  }
`,un=f.button`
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
`,hf=f(un)`
  flex-shrink: 0;
`,gf=f(un)`
  background-color: ${s.colors.accent};
  border-color: ${s.colors.accent};

  &:hover {
    background-color: ${s.colors.accentDark};
    border-color: ${s.colors.accentDarker};
  }

  @media (max-width: 375px) {
    display: none;
  }
`,mf=f.span`
  @media (max-width: 510px) {
    display: none;
  }
`,bi=f(un)`
  @media (max-width: 475px) {
    display: none;
  }
`,bf=f(Wi)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,xf=f.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,wf=({onUpdate:e})=>{const t=De(),o=to(),r=Fi(),{activeConfigId:i,activeConfigName:a,configs:c,isPreview:d,renameConfig:p,duplicateConfig:l,deleteConfig:h,savePreviewConfig:x}=t||{},[m,y]=u.useState(!1),[_,g]=u.useState(!1),[L,E]=u.useState(""),R=()=>{a&&i&&(E(a),g(!0))},C=P=>{P&&P.stopPropagation(),!(p&&i&&L.trim()&&!p(i,L.trim()))&&g(!1)},S=P=>{P&&P.stopPropagation(),g(!1)},A=P=>{P.key==="Enter"?C():P.key==="Escape"&&g(!1)},O=P=>{P.stopPropagation(),l&&i&&l(i)},z=P=>{P.stopPropagation(),i&&a&&h&&window.confirm(`Are you sure you want to delete "${a}"?`)&&(h(i),(c&&c.length<=1||i)&&o("/new"))},v=()=>{t?.setShowSettings(!t?.showSettings)},M=()=>{t?.setShowSettings(!1),t?.selectConfig(null),o("/new")},F=Hn(t),D=()=>{!t?.results||!F||t?.isGenerating||t?.isJscadConverting||(B("archive_single_downloaded",{has_injections:!!t.injectionInput?.length,injections_count:t.injectionInput?.length||0,stored_configs_count:t.configs?.length||0,source:"header"}),Ns(t.results,F,t.injectionInput,t.debug,t.stlPreview).catch($e(t.setError,"Failed to create the archive")))},w=()=>{!t||!F||(B("share_button_clicked",{has_injections:!!t.injectionInput?.length,injections_count:t.injectionInput?.length||0,source:"header"}),y(!0))},I=()=>{t?.setShowSideNav(!t?.showSideNav)},W=u.useMemo(()=>ro("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935"),[]);return n.jsxs(n.Fragment,{children:[m&&n.jsx(Ps,{config:F,injections:t?.injectionInput||[],onClose:()=>y(!1),"data-testid":"share-dialog"}),n.jsxs(lf,{children:[n.jsxs(df,{children:[n.jsx(hf,{onClick:I,"aria-label":t?.showSideNav?"Hide navigation panel":"Show navigation panel","data-testid":"side-nav-toggle-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"side_navigation"})}),n.jsxs(ff,{children:[n.jsx(bf,{to:"/","aria-label":"Go to home page","data-testid":"logo-button",children:n.jsx(xf,{src:"/ergogen.png",alt:"Ergogen logo"})}),n.jsxs(pf,{children:["Ergogen",W.isCustom&&n.jsx(Fs,{versionInfo:W,"data-testid":"header-dev-chip"})]})]}),a&&n.jsxs(n.Fragment,{children:[n.jsx(kf,{children:"/"}),n.jsxs(yf,{"data-testid":"header-active-config-name",$isEditing:_,onClick:!_&&!d?R:void 0,children:[d&&n.jsx(vf,{"data-testid":"header-shared-icon",children:n.jsx("span",{className:"material-symbols-outlined",children:"link"})}),_?n.jsxs(n.Fragment,{children:[n.jsx(_f,{type:"text",value:L,onChange:P=>E(P.target.value),onBlur:C,onKeyDown:A,autoFocus:!0,"data-testid":"header-config-name-input","aria-label":"Edit configuration name"}),n.jsxs(zn,{className:"header-actions-always-visible",children:[n.jsx(Ct,{onMouseDown:P=>{P.preventDefault()},onClick:C,"aria-label":"Confirm rename","data-testid":"header-confirm-rename-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"check"})}),n.jsx(Ct,{onMouseDown:P=>{P.preventDefault()},onClick:S,"aria-label":"Cancel rename","data-testid":"header-cancel-rename-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]})]}):d?n.jsxs(n.Fragment,{children:[n.jsx(wi,{"data-testid":"header-config-name-text",children:a}),n.jsx(zn,{className:"header-actions-always-visible",children:n.jsx(Ct,{onClick:P=>{P.stopPropagation(),x?.()},"aria-label":"Save preview configuration","data-testid":"header-save-preview-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"save"})})})]}):n.jsxs(n.Fragment,{children:[n.jsx(wi,{title:"Click to rename","data-testid":"header-config-name-text",children:a}),n.jsxs(zn,{className:"header-actions-hover",children:[n.jsx(Ct,{onClick:R,"aria-label":"Rename configuration","data-testid":"header-rename-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),n.jsx(xi,{onClick:O,"aria-label":"Duplicate configuration","data-testid":"header-duplicate-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"content_copy"})}),n.jsx(xi,{onClick:z,"aria-label":"Delete configuration","data-testid":"header-delete-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"delete"})})]})]})]})]})]}),n.jsxs(uf,{children:[e&&n.jsx(cf,{onClick:e,"data-testid":"header-update-chip"}),r.pathname==="/"&&n.jsxs(n.Fragment,{children:[n.jsxs(gf,{onClick:M,"aria-label":"Start new configuration","data-testid":"new-config-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"add_2"}),n.jsx(mf,{children:"New"})]}),n.jsx(bi,{onClick:D,disabled:t?.isGenerating||t?.isJscadConverting,"aria-label":"Download archive of all generated files","data-testid":"header-download-outputs-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"archive"})}),n.jsx(bi,{onClick:w,disabled:!t?.configInput,"aria-label":"Share configuration","data-testid":"header-share-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"share"})})]}),r.pathname!=="/new"&&n.jsx(un,{onClick:v,"aria-label":t?.showSettings?"Hide settings panel":"Show settings panel","data-testid":"settings-button",children:n.jsx("span",{className:"material-symbols-outlined",children:t?.showSettings?"keyboard_alt":"settings"})})]})]})]})},yf=f.div`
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
`,zn=f.div`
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
`,Ct=f.button`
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
`,xi=f(Ct)`
  @media (max-width: 767px) {
    display: none;
  }
`,kf=f.span`
  color: ${s.colors.textDark};
  font-size: ${s.fontSizes.sm};
  font-weight: ${s.fontWeights.semiBold};
  user-select: none;
  @media (max-width: 639px) {
    display: none;
  }
`,wi=f.span`
  font-size: ${s.fontSizes.bodySmall};
  font-weight: ${s.fontWeights.semiBold};
  color: ${s.colors.text};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  user-select: none;
`,_f=f.input`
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
`,vf=f.div`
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
`,jf=on`
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(400%);
  }
`,$f=f.div`
  position: fixed;
  top: 45px;
  left: 0;
  right: 0;
  width: 100%;
  height: 3px;
  background-color: transparent;
  overflow: hidden;
  z-index: 1000;
`,Cf=f.div`
  height: 100%;
  width: 25%;
  background-color: ${s.colors.accent};
  animation: ${jf} 1.5s ease-in-out infinite;
`,Sf=({visible:e,"data-testid":t})=>e?n.jsx($f,{role:"progressbar","aria-label":"Loading","data-testid":t,children:n.jsx(Cf,{})}):null,Vt={info:{background:s.colors.info,text:s.colors.infoDark},warning:{background:s.colors.warning,text:s.colors.warningDark},error:{background:s.colors.error,text:s.colors.errorDark},success:{background:s.colors.success,text:s.colors.successDark}},yt=f.span.attrs({className:"material-symbols-outlined"})`
  font-size: ${s.fontSizes.iconLarge};
  margin-right: 1rem;
`,kt=f.div`
  display: flex;
  align-items: center;
  min-width: 0;
`,St=f.p`
  margin: 0;
  overflow-wrap: anywhere;

  /* A long message scrolls inside its banner, so the close button of every
     banner stays in view on a phone. */
  @media (max-width: 639px) {
    max-height: 8rem;
    overflow-y: auto;
  }
`,Ef=f(St)`
  white-space: pre-line;
`,_t=f.div`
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
`,Rf=f.div`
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
`,vt=f.button`
  background: none;
  border: none;
  color: inherit;
  font-size: ${s.fontSizes.h3};
  cursor: pointer;
  padding: 0;
  line-height: 1;
  margin-left: auto;
  padding-left: 1rem;
`,If=()=>{const e=De();if(!e)return null;const{error:t,deprecationWarning:o,skippedWarning:r,routingWarning:i,info:a,clearError:c,clearWarning:d,clearSkippedWarning:p,clearRoutingWarning:l,clearInfo:h}=e;return n.jsxs(Rf,{"data-testid":"banners-container",children:[a&&n.jsxs(_t,{$type:"info","data-testid":"info-banner",children:[n.jsxs(kt,{children:[n.jsx(yt,{children:"info"}),n.jsx(St,{children:a})]}),n.jsx(vt,{onClick:h,"aria-label":"Close info message","data-testid":"close-info-banner",children:"×"})]}),o&&n.jsxs(_t,{$type:"warning","data-testid":"warning-banner",children:[n.jsxs(kt,{children:[n.jsx(yt,{children:"warning"}),n.jsx(St,{children:o})]}),n.jsx(vt,{onClick:d,"aria-label":"Close warning message","data-testid":"close-warning-banner",children:"×"})]}),r&&n.jsxs(_t,{$type:"warning","data-testid":"skipped-injections-banner",children:[n.jsxs(kt,{children:[n.jsx(yt,{children:"warning"}),n.jsx(St,{children:r})]}),n.jsx(vt,{onClick:p,"aria-label":"Close feature warning message","data-testid":"close-skipped-banner",children:"×"})]}),i&&n.jsxs(_t,{$type:"warning",role:"status",children:[n.jsxs(kt,{children:[n.jsx(yt,{children:"warning"}),n.jsx(Ef,{children:i})]}),n.jsx(vt,{type:"button",onClick:l,"aria-label":"Close autorouting message",children:"×"})]}),t&&n.jsxs(_t,{$type:"error","data-testid":"error-banner",children:[n.jsxs(kt,{children:[n.jsx(yt,{children:"error"}),n.jsx(St,{children:t})]}),n.jsx(vt,{onClick:c,"aria-label":"Close error message","data-testid":"close-error-banner",children:"×"})]})]})},Lf=()=>n.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",fill:"currentColor",className:"bi bi-discord",viewBox:"0 0 16 16",children:n.jsx("path",{d:"M13.545 2.907a13.2 13.2 0 0 0-3.257-1.011.05.05 0 0 0-.052.025c-.141.25-.297.577-.406.833a12.2 12.2 0 0 0-3.658 0 8 8 0 0 0-.412-.833.05.05 0 0 0-.052-.025c-1.125.194-2.22.534-3.257 1.011a.04.04 0 0 0-.021.018C.356 6.024-.213 9.047.066 12.032q.003.022.021.037a13.3 13.3 0 0 0 3.995 2.02.05.05 0 0 0 .056-.019q.463-.63.818-1.329a.05.05 0 0 0-.01-.059l-.018-.011a9 9 0 0 1-1.248-.595.05.05 0 0 1-.02-.066l.015-.019q.127-.095.248-.195a.05.05 0 0 1 .051-.007c2.619 1.196 5.454 1.196 8.041 0a.05.05 0 0 1 .053.007q.121.1.248.195a.05.05 0 0 1-.004.085 8 8 0 0 1-1.249.594.05.05 0 0 0-.03.03.05.05 0 0 0 .003.041c.24.465.515.909.817 1.329a.05.05 0 0 0 .056.019 13.2 13.2 0 0 0 4.001-2.02.05.05 0 0 0 .021-.037c.334-3.451-.559-6.449-2.366-9.106a.03.03 0 0 0-.02-.019m-8.198 7.307c-.789 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.45.73 1.438 1.613 0 .888-.637 1.612-1.438 1.612m5.316 0c-.788 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.451.73 1.438 1.613 0 .888-.631 1.612-1.438 1.612"})}),yi=({label:e,version:t,url:o,isCustom:r=!1,"data-testid":i,devBadgeTestId:a})=>{const c=()=>{window.open(o,"_blank","noopener,noreferrer")};return n.jsxs(Pf,{onClick:c,$hasDevBadge:r,"aria-label":`View ${e==="Ergogen"?"Ergogen":`Ergogen ${e}`} ${t} on GitHub`,"data-testid":i,children:[n.jsx(Ms,{}),n.jsxs(Af,{children:[n.jsx(Df,{children:e}),n.jsx(Nf,{$isCustom:r,children:t})]}),r&&n.jsx(zf,{"data-testid":a,children:n.jsx(Of,{children:"DEV"})})]})},Pf=f.button`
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
`,Af=f.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  line-height: 1.1;
  min-width: 0;
`,Df=f.span`
  font-size: 10px;
  font-weight: ${s.fontWeights.bold};
  color: ${s.colors.white};
  white-space: nowrap;
`,Nf=f.span`
  font-size: 8px;
  color: ${e=>e.$isCustom?s.colors.accent:s.colors.textDark};
  white-space: nowrap;
`,zf=f.div`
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
`,Of=f.span`
  font-size: 8px;
  font-weight: ${s.fontWeights.bold};
  color: ${s.colors.accent};
  transform: rotate(-90deg);
  white-space: nowrap;
  line-height: 1;
`,Mf=({isOpen:e,onClose:t,"data-testid":o})=>{const r=u.useRef(e),[i,a]=u.useState(e),[c,d]=u.useState(360),p=u.useRef(!1),l=u.useRef(0),h=u.useRef(360),x=De(),m=to(),y=rn.version,{configs:_,activeConfigId:g,isPreview:L,selectConfig:E,renameConfig:R,duplicateConfig:C,deleteConfig:S,setIsBulkDownloadOpen:A}=x||{},[O,z]=u.useState(""),[v,M]=u.useState(null),[F,D]=u.useState(""),w=u.useMemo(()=>{if(!_)return[];let U=_;if(O.trim()){const Q=O.toLowerCase().split(/\s+/).filter(Boolean);Q.length>0&&(U=_.filter(Y=>{const ae=Y.name.toLowerCase();return Q.some(ue=>ae.includes(ue))}))}return[...U].sort((Q,Y)=>{const ae=Q.updatedAt?new Date(Q.updatedAt).getTime():0,ue=Y.updatedAt?new Date(Y.updatedAt).getTime():0;if(ae!==ue)return ue-ae;const be=Q.createdAt?new Date(Q.createdAt).getTime():0,we=Y.createdAt?new Date(Y.createdAt).getTime():0;return be!==we?we-be:Q.name.localeCompare(Y.name)})},[_,O]),I=()=>{E&&E(null),m("/new"),t()},W=()=>{B("bulk_download_dialog_opened",{stored_configs_count:_?.length||0}),A&&A(!0),t()},P=U=>{E&&(E(U),m("/"),t())},N=(U,Q)=>{M(U),D(Q)},q=U=>{R&&F.trim()&&!R(U,F.trim())||M(null)},H=U=>{C&&C(U)},Z=(U,Q)=>{if(window.confirm(`Are you sure you want to delete "${Q}"?`)&&S){S(U);const Y=g===U,ae=_&&_.length<=1;!L&&(Y||ae)&&(m("/new"),t())}};u.useEffect(()=>{const U=r.current;e&&!U?a(!0):!e&&U&&a(!1),e||(M(null),p.current&&(p.current=!1,document.body.style.cursor="",document.body.style.userSelect="")),r.current=e},[e]),u.useEffect(()=>{if(!O.trim())return;const U=setTimeout(()=>{B("search_performed",{query_length:O.trim().length})},1e3);return()=>clearTimeout(U)},[O]),u.useEffect(()=>{const U=ue=>{if(!p.current)return;const be=ue.clientX-l.current,we=h.current+be,_e=Math.min(600,window.innerWidth*.9),Le=Math.max(360,Math.min(we,_e));d(Le)},Q=()=>{p.current&&(p.current=!1,document.body.style.cursor="",document.body.style.userSelect="")},Y=ue=>{if(!p.current)return;ue.preventDefault();const we=ue.touches[0].clientX-l.current,_e=h.current+we,Le=Math.min(600,window.innerWidth*.9),Pe=Math.max(360,Math.min(_e,Le));d(Pe)},ae=()=>{p.current&&(p.current=!1,document.body.style.cursor="",document.body.style.userSelect="")};return window.addEventListener("mousemove",U),window.addEventListener("mouseup",Q),window.addEventListener("touchmove",Y,{passive:!1}),window.addEventListener("touchend",ae),window.addEventListener("touchcancel",ae),()=>{window.removeEventListener("mousemove",U),window.removeEventListener("mouseup",Q),window.removeEventListener("touchmove",Y),window.removeEventListener("touchend",ae),window.removeEventListener("touchcancel",ae),p.current&&(p.current=!1,document.body.style.cursor="",document.body.style.userSelect="")}},[]);const ee=U=>{U.preventDefault(),U.stopPropagation(),p.current=!0,h.current=c,"touches"in U?l.current=U.touches[0].clientX:l.current=U.clientX,document.body.style.cursor="col-resize",document.body.style.userSelect="none"};u.useEffect(()=>{if(!e)return;const U=Q=>{Q.key==="Escape"&&t()};return window.addEventListener("keydown",U),()=>{window.removeEventListener("keydown",U)}},[e,t]);const V=u.useMemo(()=>ro("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935"),[]);return u.useEffect(()=>(e?document.body.style.overflow="hidden":document.body.style.overflow="",()=>{document.body.style.overflow=""}),[e]),n.jsxs(n.Fragment,{children:[n.jsx(Ff,{"data-testid":o,onClick:t,$isOpen:e,$isOpening:i}),n.jsxs(Wf,{"data-testid":o&&`${o}-panel`,$isOpen:e,$isOpening:i,$width:c,onClick:U=>U.stopPropagation(),children:[n.jsx(up,{onMouseDown:ee,onTouchStart:ee,"data-testid":o&&`${o}-resize-handle`}),n.jsxs(Tf,{children:[n.jsxs(Uf,{children:[n.jsx(Bf,{to:"/",onClick:t,"aria-label":"Go to home page","data-testid":"side-nav-logo-button",children:n.jsx(Gf,{src:"/ergogen.png",alt:"Ergogen logo"})}),n.jsxs(Kf,{onClick:t,children:["Ergogen",V.isCustom&&n.jsx(Fs,{versionInfo:V,"data-testid":"sidebar-dev-chip"})]})]}),n.jsx(Vf,{onClick:t,"data-testid":o&&`${o}-close`,"aria-label":"Close navigation panel",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),n.jsxs(Hf,{children:[n.jsxs(Jf,{children:[n.jsxs(qf,{onClick:I,"aria-label":"New","data-testid":"side-nav-new-config-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"add"}),n.jsx("span",{children:"New"})]}),_&&_.length>0&&n.jsxs(Yf,{onClick:W,"aria-label":"Download All","data-testid":"side-nav-download-all-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"download"}),n.jsx("span",{children:"Download All"})]})]}),n.jsxs(Xf,{children:[n.jsx("span",{className:"material-symbols-outlined search-icon",children:"search"}),n.jsx(Zf,{type:"text",placeholder:"Search configurations...",value:O,onChange:U=>z(U.target.value),"aria-label":"Search configurations"}),O&&n.jsx(Qf,{onClick:()=>z(""),children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),n.jsxs(ep,{children:[n.jsx("span",{children:"Saved Configurations"}),n.jsx(tp,{children:w.length})]}),n.jsxs(np,{children:[w.map(U=>{const Q=!L&&U.id===g,Y=v===U.id;return n.jsx(op,{$isActive:Q,"data-testid":`config-item-${U.id}`,children:Y?n.jsxs(sp,{onSubmit:ae=>{ae.preventDefault(),q(U.id)},children:[n.jsx(ap,{type:"text",value:F,onChange:ae=>D(ae.target.value),autoFocus:!0,"aria-label":"Rename input"}),n.jsx(ki,{type:"submit","aria-label":"Save name",children:n.jsx("span",{className:"material-symbols-outlined",children:"check"})}),n.jsx(ki,{type:"button",onClick:()=>M(null),"aria-label":"Cancel rename",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}):n.jsxs(n.Fragment,{children:[n.jsxs(rp,{onClick:()=>P(U.id),$isActive:Q,title:U.name,children:[n.jsx("span",{className:"material-symbols-outlined",children:"description"}),n.jsx("span",{className:"config-title-text",children:U.name})]}),n.jsxs(ip,{$isActive:Q,children:[n.jsx(On,{onClick:()=>N(U.id,U.name),"aria-label":`Rename configuration ${U.name}`,children:n.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),n.jsx(On,{onClick:()=>H(U.id),"aria-label":`Duplicate configuration ${U.name}`,children:n.jsx("span",{className:"material-symbols-outlined",children:"content_copy"})}),n.jsx(On,{onClick:()=>Z(U.id,U.name),"aria-label":`Delete configuration ${U.name}`,children:n.jsx("span",{className:"material-symbols-outlined",children:"delete"})})]})]})},U.id)}),w.length===0&&n.jsx(cp,{children:"No configurations found"})]})]}),n.jsx(lp,{children:n.jsxs(dp,{children:[n.jsxs(_i,{onClick:()=>{window.open("https://docs.ergogen.xyz/","_blank","noopener,noreferrer")},"aria-label":"Open documentation","data-testid":"side-nav-docs-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"description"}),n.jsx("span",{children:"Docs"})]}),n.jsx(_i,{onClick:()=>{window.open("https://discord.ergogen.xyz","_blank","noopener,noreferrer")},"aria-label":"Join the Discord community","data-testid":"side-nav-discord-button",children:n.jsx(Lf,{})}),n.jsx(yi,{label:"Web UI",version:y,url:"https://github.com/ceoloide/ergogen-gui","data-testid":"side-nav-gui-version-button"}),n.jsx(yi,{label:"Ergogen",version:V.displayText,url:V.url,isCustom:V.isCustom,"data-testid":"side-nav-ergogen-version-button",devBadgeTestId:"side-nav-ergogen-dev-badge"})]})})]})]})},Ff=f.div`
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
`,Wf=f.div`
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
`,Tf=f.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1rem;
  height: 3em;
  flex-shrink: 0;
  position: relative;
  z-index: 10;
`,Uf=f.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1;
  min-width: 0;
`,Bf=f(Wi)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,Gf=f.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,Kf=f.div`
  font-size: ${s.fontSizes.base};
  font-weight: ${s.fontWeights.semiBold};
  color: ${s.colors.white};
  cursor: pointer;
  display: flex;
  align-items: center;
`,Vf=f.button`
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
`,Hf=f.div`
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
`,Jf=f.div`
  display: flex;
  gap: 10px;
  margin-bottom: 1rem;
  flex-shrink: 0;
`,qf=f.button`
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
`,Yf=f.button`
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
`,Xf=f.div`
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
`,Zf=f.input`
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
`,Qf=f.button`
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
`,ep=f.div`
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
`,tp=f.span`
  background-color: ${s.colors.border};
  color: ${s.colors.white};
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 10px;
  font-weight: ${s.fontWeights.semiBold};
`,np=f.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow-y: auto;
  flex: 1;
`,op=f.div`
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
`,rp=f.button`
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
`,ip=f.div.attrs({className:"item-actions-hover"})`
  display: flex;
  gap: 4px;
  opacity: ${e=>e.$isActive?1:0};
  transition: opacity 0.15s ease-in-out;

  @media (max-width: 1023px) {
    opacity: 1;
  }
`,On=f.button`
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
`,sp=f.form`
  display: flex;
  align-items: center;
  gap: 4px;
  width: 100%;
  height: 100%;
`,ap=f.input`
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
`,ki=f.button`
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
`,cp=f.div`
  text-align: center;
  color: ${s.colors.textDark};
  font-size: ${s.fontSizes.bodySmall};
  margin-top: 2rem;
  font-style: italic;
`,lp=f.div`
  padding: 8px 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
`,dp=f.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  width: 100%;
`,_i=f.button`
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
`,up=f.div`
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
`,Ws=3e4,fp=e=>{try{const t=JSON.parse(e);if(t&&typeof t=="object")return t}catch{try{const t=ke.load(e);if(t&&typeof t=="object")return t}catch{return e}}return e},pp=(e,t,o,r,i,a)=>new Promise((c,d)=>{if(i()){d(new Error("Aborted"));return}const p=oo();if(!p){d(new Ve("GENERATION_WORKER_FAILED",{cause:"Failed to create Ergogen worker"}));return}r.add(p);let l=!1;const h=()=>{l||(l=!0,x(),d(new Error("Aborted")))},x=()=>{clearTimeout(m),a?.removeEventListener("abort",h),p.terminate(),r.delete(p)};a?.addEventListener("abort",h,{once:!0});const m=setTimeout(()=>{l||(l=!0,x(),d(new Ve("GENERATION_WORKER_TIMEOUT",{cause:"Compilation timed out"})))},Ws);p.onmessage=_=>{if(l)return;const g=_.data;g.type==="error"?(l=!0,x(),d(new Ve(g.code,{cause:g.error}))):g.type==="success"&&(l=!0,x(),c(g.results))},p.onerror=_=>{l||(l=!0,x(),d(new Ve("GENERATION_WORKER_FAILED",{cause:_.message||"Worker crash"})))};const y={type:"generate",inputConfig:fp(e),injectionInput:t,requestId:`export-compile-${Date.now()}`,options:{debug:o}};p.postMessage(y)}),Ht=(e,t)=>ne(t,!1,"bulk_download",e),hp=(e,t,o,r)=>new Promise(i=>{if(o()||!e.cases||Object.keys(e.cases).length===0){i(e);return}const a=Bi();if(!a){Ht("STL_WORKER_FAILED","Failed to create JSCAD worker"),i(e);return}t.add(a);let c=!1;const d=()=>{c||(c=!0,p(),i(e))},p=()=>{clearTimeout(l),r?.removeEventListener("abort",d),a.terminate(),t.delete(a)};r?.addEventListener("abort",d,{once:!0});const l=setTimeout(()=>{c||(c=!0,p(),Ht("STL_CONVERSION_FAILED","Conversion timed out"),i(e))},Ws);a.onmessage=h=>{if(c)return;const x=h.data;x.type==="success"?(c=!0,p(),i(x.results)):x.type==="error"&&(c=!0,p(),Ht("STL_CONVERSION_FAILED",x.error),i(e))},a.onerror=h=>{c||(c=!0,p(),Ht("STL_WORKER_FAILED",h.message||"Worker crash"),i(e))},a.postMessage({type:"batch_jscad_to_stl",results:e,configVersion:0})}),gp=async(e,t,o,r,i)=>{const a=so(o),c={...t},d=[];for(const[p,l]of Object.entries(e)){if(i())break;const h=Object.values(c).find(m=>m.sourceName===p);if(h&&gs(h,e,a)==="fresh"||!us(p,c,l))continue;const x=ps(p,Object.keys(e),c,{});try{const m=await r(l);if(m.pcb===l)continue;c[x]={sourceName:p,routedName:x,pcb:m.pcb,dsn:m.dsn,ses:m.ses,sourcePcb:l,settingsKey:a,status:m.status,unrouted:m.unrouted,stoppedBy:m.stoppedBy,durationMs:m.durationMs}}catch(m){if(i())break;if(m instanceof Ie&&m.reason==="no_nets")continue;const y=m instanceof Error?m.message:String(m);ne(y,!1,"bulk_download",as(m)),d.push({routedName:x,message:y})}}return{entries:c,failures:d}},mp=async(e,t,o,r,i,a,c,d={})=>{const p=new no,l=new Set,h=()=>c()||d.signal?.aborted===!0;if(i){for(let F=0;F<e.length;F++){if(h())return;const D=e[F];a(F,e.length,D.name);const w=ai(l,D.name);p.file(`${w}.yaml`,D.config)}if(t&&t.length>0){if(h())return;Xn(p,t)}return h()?void 0:(a(e.length,e.length,"Creating ZIP..."),await Zn(p,"ergogen-config-all"),{succeededCount:e.length,failedCount:0})}const x=_s(t),m=e.map(F=>({configRecord:F,folderName:ai(l,F.name)})),y=new Set,_=new AbortController,g=()=>_.abort();d.signal?.addEventListener("abort",g,{once:!0});const L=qt(d.settings);let E,R=Promise.resolve();const C=F=>{const D=R.then(()=>{if(h())throw new Error("Aborted");return E??=cs(),E.routePcb(F,{settings:L,signal:_.signal})});return R=D.catch(()=>{}),D},S=new Set;let A=0,O=0,z=0;const v=Math.min(4,navigator.hardwareConcurrency||2),M=async({configRecord:F,folderName:D})=>{if(h())return;S.add(F.name),a(A,e.length,Array.from(S).join(", "));const w=p.folder(D);if(!w){S.delete(F.name),A++,a(A,e.length,Array.from(S).join(", "));return}try{const I=await pp(F.config,x,o,y,h,_.signal);let W=I;if(r&&I.cases&&Object.keys(I.cases).length>0&&(W=await hp(I,y,h,_.signal)),h())return;const P=F.id!==void 0&&d.existingRoutedByConfigId?.[F.id]||{},{entries:N,failures:q}=d.autorouteUnrouted?await gp(W.pcbs??{},P,L,C,h):{entries:P,failures:[]};if(h())return;w.file("config.yaml",F.config);const H=w.folder("outputs");if(H){Ds(H,F.config,hs(W,N).results??W,o,r);for(const{routedName:Z,message:ee}of q)H.folder("pcbs")?.file(`${Z}.error.txt`,`Autorouting failed: ${ee}`)}t&&t.length>0&&Xn(w,t),O++}catch(I){if(h())return;z++;const W=sn(I);ne(`Failed to compile config ${F.name}: ${W}`,!1,"bulk_download",I instanceof Ve?I.code:void 0),w.file("config.yaml",F.config),w.file("error.txt",`Compilation failed: ${W}`)}finally{S.delete(F.name),A++,h()||a(A,e.length,Array.from(S).join(", "))}};try{const F=[...m],D=[],w=async()=>{if(h()||F.length===0)return;const I=F.shift();await M(I),await w()};for(let I=0;I<Math.min(v,F.length);I++)D.push(w());if(await Promise.all(D),h()){y.forEach(I=>I.terminate()),y.clear();return}return a(e.length,e.length,"Creating ZIP..."),await Zn(p,"ergogen-export-all"),{succeededCount:O,failedCount:z}}finally{g(),d.signal?.removeEventListener("abort",g),y.forEach(F=>F.terminate()),y.clear()}},bp=({isOpen:e,configs:t,injections:o,debug:r=!1,stlPreview:i,onClose:a,autorouting:c=!1,isPreview:d=!1,activeConfigId:p,routedPcbs:l,autoroutingSettings:h,"data-testid":x})=>{const[m,y]=u.useState(new Set),[_,g]=u.useState(!0),[L,E]=u.useState(!1),[R,C]=u.useState(!1),[S,A]=u.useState(0),[O,z]=u.useState(""),v=u.useRef(!1),M=u.useRef(null),F=u.useRef(t);if(F.current=t,u.useEffect(()=>(e&&(y(new Set(F.current.map(N=>N.id))),C(!1),A(0),z(""),v.current=!1),()=>{v.current=!0,M.current?.abort()}),[e]),!e)return null;const D=N=>{y(N?new Set(t.map(q=>q.id)):new Set)},w=(N,q)=>{const H=new Set(m);q?H.add(N):H.delete(N),y(H)},I=async()=>{if(m.size===0)return;C(!0),A(0),z(""),v.current=!1;const N=new AbortController;M.current=N;const q=t.filter(H=>m.has(H.id));B("bulk_download_started",{selected_configs_count:m.size,only_configs:_});try{const H=c&&!_&&!d?await ys(q.map(({id:ee})=>ee)):void 0;if(N.signal.aborted)return;H&&p&&m.has(p)&&l&&(H[p]={...H[p],...l});const Z=await mp(q,o,r,i,_,(ee,V,U)=>{N.signal.aborted||(A(ee),z(U))},()=>v.current,{existingRoutedByConfigId:H,autorouteUnrouted:c&&L,settings:h,signal:N.signal});N.signal.aborted||(Z&&Z.succeededCount===0&&Z.failedCount>0?B("bulk_download_failed",{selected_configs_count:m.size,failed_configs_count:Z.failedCount,only_configs:_,failure_reason:"all_configs_failed"}):Z&&Z.failedCount>0?B("bulk_download_partial",{selected_configs_count:m.size,failed_configs_count:Z.failedCount,only_configs:_}):B("bulk_download_completed",{selected_configs_count:m.size,only_configs:_}))}catch(H){N.signal.aborted||(ne(H instanceof Error?H:String(H),!1,"bulk_download","BULK_DOWNLOAD_FAILED"),B("bulk_download_failed",{selected_configs_count:m.size,only_configs:_,failure_reason:"export_threw",...H instanceof Ve?{error_code:H.code}:{}}))}finally{N.signal.aborted||a()}},W=()=>{R&&!v.current&&B("bulk_download_cancelled",{selected_configs_count:m.size,completed_configs_count:S,only_configs:_}),v.current=!0,M.current?.abort(),a()},P=m.size>0?S/m.size*100:0;return n.jsx(xp,{"data-testid":x,children:n.jsxs(wp,{"data-testid":x&&`${x}-box`,children:[n.jsx(yp,{children:"Download Configurations"}),R?n.jsxs(n.Fragment,{children:[n.jsxs(Ep,{children:[n.jsx(Rp,{children:n.jsx(Ip,{style:{width:`${P}%`}})}),n.jsxs(Lp,{children:[n.jsx(Pp,{children:O?O.includes(", ")?n.jsxs("div",{children:["Generating:",n.jsx(Ap,{children:O.split(", ").map(N=>n.jsx("li",{children:N},N))})]}):n.jsxs(Li,{children:["Generating ",O]}):n.jsx(Li,{children:"Preparing..."})}),n.jsxs(Dp,{children:[S," / ",m.size]})]})]}),n.jsx(Ii,{children:n.jsx(Np,{onClick:W,size:"medium",children:"Cancel"})})]}):n.jsxs(n.Fragment,{children:[n.jsx(_p,{children:t.map(N=>{const q=m.has(N.id);return n.jsx(vp,{children:n.jsxs(Ts,{htmlFor:`bulk-check-${N.id}`,children:[n.jsx($p,{id:`bulk-check-${N.id}`,checked:q,onChange:H=>w(N.id,H.target.checked)}),n.jsx(Cp,{$checked:q}),n.jsx(jp,{children:N.name})]})},N.id)})}),n.jsxs(kp,{children:[n.jsx(vi,{onClick:()=>D(!0),children:"Select All"}),n.jsx(vi,{onClick:()=>D(!1),children:"Deselect All"})]}),n.jsxs(ji,{children:[n.jsx($i,{children:"Only download configs"}),n.jsxs(Ci,{$checked:_,htmlFor:"only-configs-switch",children:[n.jsx(Si,{type:"checkbox",id:"only-configs-switch",checked:_,onChange:N=>g(N.target.checked)}),n.jsx(Ei,{$checked:_}),n.jsx(Ri,{$checked:_})]})]}),c&&!_&&n.jsxs(ji,{children:[n.jsx($i,{id:"autoroute-pcbs-label",children:"Autoroute PCBs"}),n.jsxs(Ci,{$checked:L,htmlFor:"autoroute-pcbs-switch",children:[n.jsx(Si,{type:"checkbox",role:"switch",id:"autoroute-pcbs-switch","aria-labelledby":"autoroute-pcbs-label",checked:L,onChange:N=>E(N.target.checked)}),n.jsx(Ei,{$checked:L}),n.jsx(Ri,{$checked:L})]})]}),!_&&n.jsxs(Sp,{children:[n.jsx("span",{className:"material-symbols-outlined",children:"warning"}),n.jsxs("span",{children:["Warning: Exporting generated outputs for multiple configurations may take a long time depending on the number of selected configurations, their complexity, and CPU speed.",c&&L&&" Autorouting can take several minutes per board."]})]}),n.jsxs(Ii,{children:[n.jsx(Us,{onClick:W,size:"medium",children:"Cancel"}),n.jsxs(xe,{onClick:()=>{I()},disabled:m.size===0,size:"medium",children:["Download (",m.size,")"]})]})]})]})})},xp=f.div`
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
`,wp=f.div`
  background-color: ${s.colors.backgroundLight};
  border: 1px solid ${s.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,yp=f.h2`
  margin: 0 0 1rem 0;
  font-size: ${s.fontSizes.h3};
  color: ${s.colors.text};
`,kp=f.div`
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 1.5rem;
`,vi=f.button`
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
`,_p=f.div`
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
`,vp=f.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,jp=f.span`
  color: ${s.colors.text};
  font-size: 13px;
  user-select: none;
`,Ts=f.label`
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  width: 100%;
  padding: 4px 0;
`,$p=f.input.attrs({type:"checkbox"})`
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;
`,Cp=f.div`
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

  ${Ts}:hover & {
    border-color: ${s.colors.accent};
  }
`,ji=f.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  margin-bottom: 1rem;
`,$i=f.span`
  color: ${s.colors.text};
  font-size: ${s.fontSizes.base};
  user-select: none;
`,Ci=f.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: pointer;
`,Si=f.input`
  opacity: 0;
  width: 0;
  height: 0;
`,Ei=f.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?s.colors.accent:s.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,Ri=f.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?"18px":"2px"};
  width: 16px;
  height: 16px;
  background-color: ${s.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,Sp=f.div`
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
`,Ii=f.div`
  display: flex;
  gap: 0.75rem;
  justify-content: flex-end;
  margin-top: auto;
`,Ep=f.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 1.5rem;
`,Rp=f.div`
  background-color: ${s.colors.border};
  height: 8px;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 8px;
  width: 100%;
`,Ip=f.div`
  background-color: ${s.colors.accent};
  height: 100%;
  transition: width 0.15s ease-out;
`,Lp=f.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
`,Pp=f.div`
  color: ${s.colors.text};
  max-width: 80%;
`,Li=f.span`
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Ap=f.ul`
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
`,Dp=f.span`
  color: ${s.colors.textDark};
  font-weight: ${s.fontWeights.semiBold};
`,Us=f(xe)`
  background-color: ${s.colors.backgroundLighter};
  color: ${s.colors.textDark};

  &:hover {
    background-color: ${s.colors.buttonHover};
  }
`,Np=f(Us)`
  width: 100%;
`;function zp(){return!!(window.location.hostname==="localhost"||window.location.hostname==="[::1]"||window.location.hostname.match(/^127(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}$/))}function Op(e,t,o){e.addEventListener("statechange",()=>{e.state==="installed"&&(navigator.serviceWorker.controller?(console.log("[SW] New content is available. Will be used when all existing tabs are closed or you reload."),o?.onUpdate?.(t)):(console.log("[SW] Content is cached for offline use."),o?.onSuccess?.(t)))})}async function Bs(e,t){try{const o=await navigator.serviceWorker.register(e);let r=null;const i=a=>{a===null||a===r||(r=a,Op(a,o,t))};o.addEventListener("updatefound",()=>i(o.installing)),o.waiting&&navigator.serviceWorker.controller?t?.onUpdate?.(o):i(o.installing)}catch(o){ne(o instanceof Error?o:String(o),!1,"service_worker","SERVICE_WORKER_FAILED")}}async function Mp(e,t){try{const o=await fetch(e,{headers:{"Service-Worker":"script"}}),r=o.headers.get("content-type");o.status===404||r!==null&&r.indexOf("javascript")===-1?(await(await navigator.serviceWorker.ready).unregister(),window.location.reload()):await Bs(e,t)}catch{console.log("[SW] No internet connection found. App is running in offline mode.")}}function Fp(e){if(!("serviceWorker"in navigator)||new URL("/",window.location.href).origin!==window.location.origin)return;const o=()=>{const r="/service-worker.js";zp()?(Mp(r,e),navigator.serviceWorker.ready.then(()=>{console.log("[SW] This web app is being served cache-first by a service worker. See https://cra.link/PWA for more details.")})):Bs(r,e)};document.readyState==="complete"?o():window.addEventListener("load",o,{once:!0})}const Wp=({report:e,onAccept:t,onCancel:o,"data-testid":r})=>n.jsx(Tp,{"data-testid":r,children:n.jsxs(Up,{"data-testid":r&&`${r}-box`,children:[n.jsx(Bp,{children:"Version Compatibility Warning"}),n.jsx(Gp,{children:"The shared link was created under a different environment. You may experience compatibility issues."}),n.jsxs(Kp,{children:[e.guiWarning&&n.jsxs(Mn,{"data-testid":r&&`${r}-gui-warning`,children:[n.jsxs(Fn,{children:["GUI Version Mismatch",n.jsx(Wn,{"data-testid":"gui-mismatch-badge",children:"Mismatch"})]}),n.jsxs(Tn,{children:["The shared link was created with a newer version of the GUI (",n.jsxs("strong",{children:["v",e.guiWarning.shared]}),") than your current version (",n.jsxs("strong",{children:["v",e.guiWarning.current]}),"). Some interface options or features may not function as expected."]})]}),e.ergogenWarning&&n.jsxs(Mn,{"data-testid":r&&`${r}-ergogen-warning`,children:[n.jsxs(Fn,{children:["Ergogen Version Mismatch",n.jsx(Wn,{"data-testid":"ergogen-mismatch-badge",children:"Mismatch"})]}),n.jsxs(Tn,{children:["The shared link was created with a newer version of Ergogen (",n.jsx("strong",{children:e.ergogenWarning.shared}),") than your current version (",n.jsx("strong",{children:e.ergogenWarning.current}),"). Some features or syntax might not be supported."]})]}),e.customErgogenWarning&&n.jsxs(Mn,{"data-testid":r&&`${r}-custom-ergogen-warning`,children:[n.jsxs(Fn,{children:["Custom Ergogen Version Used",n.jsx(Wn,{"data-testid":"custom-version-badge",children:"Custom"})]}),n.jsxs(Tn,{children:["The shared link was created using a custom version of Ergogen:"," ",n.jsx("strong",{children:e.customErgogenWarning.shared}),".",n.jsx("br",{}),"You can investigate the repository used here:",n.jsx("br",{}),n.jsx(Vp,{href:e.customErgogenWarning.url,target:"_blank",rel:"noopener noreferrer","data-testid":r&&`${r}-custom-repo-link`,children:e.customErgogenWarning.label})]})]})]}),n.jsxs(Hp,{children:[n.jsx(qp,{onClick:o,size:"medium","data-testid":r&&`${r}-cancel`,"aria-label":"Cancel configuration loading",children:"Cancel"}),n.jsx(Jp,{onClick:t,size:"medium","data-testid":r&&`${r}-accept`,"aria-label":"Accept and load configuration",children:"Accept and Load"})]})]})}),Tp=f.div`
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
`,Up=f.div`
  background-color: ${s.colors.backgroundLight};
  border: 1px solid ${s.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 550px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,Bp=f.h2`
  margin: 0 0 0.5rem 0;
  font-size: ${s.fontSizes.h3};
  color: ${s.colors.error};
`,Gp=f.p`
  margin: 0 0 1.5rem 0;
  font-size: ${s.fontSizes.base};
  color: ${s.colors.textDarker};
  line-height: 1.4;
`,Kp=f.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
`,Mn=f.div`
  background-color: ${s.colors.backgroundLighter};
  border-left: 4px solid ${s.colors.warningDark};
  padding: 1rem;
  border-radius: 4px;
`,Fn=f.div`
  font-size: ${s.fontSizes.base};
  font-weight: ${s.fontWeights.bold};
  color: ${s.colors.warningDark};
  margin-bottom: 0.25rem;
`,Wn=f.span`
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
`,Tn=f.div`
  font-size: ${s.fontSizes.bodySmall};
  color: ${s.colors.textDark};
  line-height: 1.5;

  strong {
    color: ${s.colors.text};
  }
`,Vp=f.a`
  display: inline-block;
  margin-top: 0.5rem;
  color: ${s.colors.accent};
  text-decoration: underline;
  word-break: break-all;

  &:hover {
    color: ${s.colors.accentSecondary};
  }
`,Hp=f.div`
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
`,Jp=f(xe)`
  background-color: ${s.colors.accent};
  color: ${s.colors.white};

  &:hover {
    background-color: ${s.colors.accentDark};
  }
`,qp=f(xe)`
  background-color: ${s.colors.backgroundLighter};
  color: ${s.colors.textDark};

  &:hover {
    background-color: ${s.colors.buttonHover};
  }
`;let jt=null,Pi=!1;const Gs=e=>ne(e,!1,"share_link","SHARE_LINK_INVALID"),Yp=()=>{Pi||(jt=Is(),Pi=!0,jt&&!jt.success&&Gs(jt.message));const e=jt,t=[];let o=null;const r=e?.success?e.config:null,[i,a]=u.useState(null);return u.useEffect(()=>{a(r)},[r]),e&&(e.success||(o=e.message),window.history.replaceState(null,"",window.location.pathname+window.location.search)),n.jsx(Tc,{initialInjectionInput:t,hashError:o,children:n.jsx(Qp,{hasInitialSharedConfig:r!==null,pendingSharedConfig:i})})};function Xp(){const[e,t]=u.useState(null),o=u.useRef(!1),r=new URLSearchParams(window.location.search).has("force_update");if(u.useEffect(()=>{Fp({onUpdate:i=>{t(i)}})},[]),r)return()=>{console.log("[SW] Force-update triggered via ?force_update URL parameter."),window.location.reload()};if(e)return()=>{if(o.current)return;o.current=!0;let i;if("serviceWorker"in navigator){let c=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{c||(c=!0,i&&clearTimeout(i),window.location.reload())})}const a=e.waiting;a?(a.postMessage({type:"SKIP_WAITING"}),i=setTimeout(()=>{window.location.reload()},1e3)):window.location.reload()}}function Zp(){const[e,t]=u.useState(null),[o,r]=u.useState(!1),i=u.useRef(!1),[a,c]=u.useState(!1),d=new URLSearchParams(window.location.search).has("force_install");return u.useEffect(()=>{(()=>{const y=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(display-mode: standalone)").matches,_=window.navigator.standalone===!0;c(y||_)})();const x=y=>{y.preventDefault(),t(y),console.log("[PWA] beforeinstallprompt event fired and captured.")},m=()=>{console.log("[PWA] appinstalled event fired."),c(!0),i.current=!1,r(!1)};return window.addEventListener("beforeinstallprompt",x),window.addEventListener("appinstalled",m),()=>{window.removeEventListener("beforeinstallprompt",x),window.removeEventListener("appinstalled",m)}},[]),{onInstall:()=>{if(!i.current)if(B("pwa_install_click"),i.current=!0,r(!0),e){const h=e;Promise.resolve().then(()=>h.prompt()).then(()=>h.userChoice).then(x=>{x.outcome==="accepted"?(console.log("[PWA] User accepted the install prompt"),B("pwa_install_accepted"),c(!0)):(console.log("[PWA] User dismissed the install prompt"),B("pwa_install_dismissed"))}).catch(()=>{}).finally(()=>{i.current=!1,r(!1),t(null)})}else console.log("[PWA] Install prompt triggered (deferredPrompt is not available on this device/browser)"),alert('PWA installation is not supported by this browser or is restricted on this device. If you are on iOS/iPadOS, please open this site in Safari and select "Add to Home Screen" from the Share menu.'),i.current=!1,r(!1)},isAvailable:!!e||d,isInstalled:a,isInstalling:o}}const Qp=({hasInitialSharedConfig:e,pendingSharedConfig:t})=>{const o=De(),r=o?.configInput,i=Fi(),a=Xp(),c=Zp(),d=u.useRef(0);d.current=o?.configs?.length||0,u.useEffect(()=>{B("page_view",{page_path:i.pathname,stored_configs_count:d.current})},[i.pathname]);const p=u.useRef(!1),[l,h]=u.useState(e),{currentConflict:x,processInjectionsWithConflictResolution:m,handleConflictResolution:y,handleConflictCancel:_}=cn({setInjectionInput:z=>o?.setInjectionInput(z),setConfigInput:z=>o?.loadPreview(z),generateNow:async(z,v,M)=>{o&&await o.generateNow(z,v,M)},getCurrentInjections:()=>o?.injectionInput||[],onComplete:async(z,v)=>{localStorage.setItem("ergogen:injection",JSON.stringify(v))},setError:z=>o?.setError(z)}),[g,L]=u.useState(null),E=(z,v)=>{const M=rn.version,F=io("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935");let D=!0,w,I,W;if(z){const P=at(M),N=at(z);P&&N&&!Un(P,N)&&(D=!1,w={current:M,shared:z})}if(v){if(ba(v)&&v!==F){D=!1;const q=ro(v);W={shared:v,url:q.url,label:q.label}}const P=jr(F)||At(),N=jr(v);if(N){const q=at(P),H=at(N);q&&H&&!Un(q,H)&&(D=!1,I={current:P,shared:N})}}return{isCompatible:D,guiWarning:w,ergogenWarning:I,customErgogenWarning:W}},R=u.useCallback((z,v)=>{o&&(v!==void 0&&v.length>0?m(v,z).catch(M=>{ne(M instanceof Error?M:String(M),!1,"share_link"),o.setError(`Failed to process injections: ${M instanceof Error?M.message:"Unknown error"}`)}):(o.loadPreview(z),o.generateNow(z,o.injectionInput,{pointsonly:!1}).catch($e(o.setError,"Failed to generate"))))},[o,m]),C=()=>{g&&(B("shared_config_accepted",{has_injections:!!(g.injections&&g.injections.length>0),injections_count:g.injections?.length||0}),R(g.config,g.injections),L(null))},S=()=>{g&&B("shared_config_declined",{has_injections:!!(g.injections&&g.injections.length>0),injections_count:g.injections?.length||0}),L(null)};u.useEffect(()=>{if(!o||!t||p.current)return;p.current=!0,h(!1);const z=E(t.guiVersion,t.ergogenVersion);z.isCompatible?R(t.config,t.injections):L({config:t.config,injections:t.injections,report:z})},[o,t,R]),u.useEffect(()=>{if(!o)return;const z=()=>{const v=Is();if(v)if(v.success){const M=v.config,F=E(M.guiVersion,M.ergogenVersion);F.isCompatible?R(M.config,M.injections):L({config:M.config,injections:M.injections,report:F}),window.history.replaceState(null,"",window.location.pathname+window.location.search)}else Gs(v.message),o.setError(v.message),window.history.replaceState(null,"",window.location.pathname+window.location.search)};return window.addEventListener("hashchange",z),()=>{window.removeEventListener("hashchange",z)}},[o,R]);const A=l||g!==null||x!==null,O=$e(o?.setError,"Failed to resolve the library conflict");return n.jsxs(n.Fragment,{children:[g&&n.jsx(Wp,{report:g.report,onAccept:C,onCancel:S,"data-testid":"share-compatibility-dialog"}),x&&n.jsx(nn,{injectionName:x.name,injectionType:x.type,onResolve:(z,v)=>{y(z,v).catch(O)},onCancel:_,"data-testid":"conflict-dialog"}),o?.isBulkDownloadOpen&&n.jsx(bp,{isOpen:o.isBulkDownloadOpen,configs:o.configs,injections:o.injectionInput,debug:o.debug,stlPreview:o.stlPreview,autorouting:o.autorouting,isPreview:o.isPreview,activeConfigId:o.activeConfigId??void 0,routedPcbs:o.routedPcbs,autoroutingSettings:o.autoroutingSettings,onClose:()=>o.setIsBulkDownloadOpen(!1),"data-testid":"bulk-download-dialog"}),n.jsx(wf,{onUpdate:a}),n.jsx(Sf,{visible:o?.isGenerating??!1,"data-testid":"loading-bar"}),n.jsx(If,{}),n.jsx(Mf,{isOpen:o?.showSideNav??!1,onClose:()=>o?.setShowSideNav(!1),"data-testid":"side-navigation"}),n.jsx(eh,{children:n.jsxs(aa,{children:[n.jsx(wn,{path:"/",element:r?n.jsx(ru,{pwaState:c}):A?null:n.jsx(vr,{to:{pathname:"/new",search:i.search},replace:!0})}),n.jsx(wn,{path:"/new",element:n.jsx(Xu,{})}),n.jsx(wn,{path:"*",element:n.jsx(vr,{to:"/",replace:!0})})]})}),o?.currentConflict&&n.jsx(nn,{injectionName:o.currentConflict.name,injectionType:o.currentConflict.type,onResolve:(z,v)=>{o.handleConflictResolution(z,v).catch(O)},onCancel:o.handleConflictCancel,"data-testid":"conflict-resolution-dialog"})]})},eh=f.div`
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  overflow: auto;
`;let Ai=!1;const th=e=>{Ai||(e.editor.defineTheme("ergogen-theme",{base:"vs-dark",inherit:!0,rules:[],colors:{"editor.background":s.colors.backgroundLight}}),Ai=!0)};Ji();const nh=f.div`
  display: flex;
  flex-direction: column;
  color: ${s.colors.text};
  height: 100%;
  width: 100%;
  font-family: ${s.fonts.body};
`,oh=ca`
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
`;Ti.config({paths:{vs:"/monaco/vs"}});const rh=e=>{th(e);const t=document.getElementById("root");la.createRoot(t).render(n.jsx(Mi.StrictMode,{children:n.jsx(da,{basename:("/".startsWith("."),"/"),children:n.jsxs(nh,{children:[n.jsx(oh,{}),n.jsx(Yp,{})]})})}))};Ti.init().then(rh).catch(e=>{ne(e instanceof Error?e:String(e),!0,"unhandled_rejection")});export{ne as a,s as t};
