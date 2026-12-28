const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/PcbPreview-Cy_6lFtq.js","assets/vendor-DLktNde5.js","assets/StlPreview-Bs3zagCT.js","assets/three-DZ4NTaZx.js","assets/js-yaml-DW8Bub87.js","assets/jszip-B5XPD7jb.js"])))=>i.map(i=>d[i]);
var ta=Object.defineProperty;var na=(e,t,o)=>t in e?ta(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var Qe=(e,t,o)=>na(e,typeof t!="symbol"?t+"":t,o);import{f as Pt,r as u,h as jr,i as Os,j as n,k as Ms,y as p,l as oa,m as ra,n as $r,o as sa,O as ln,p as Ws,q as ia,t as aa,v as Fs,w as Ts,x as ca,z as la,A as so,B as Us,L as Bs,C as da,D as vn,N as Sr,E as ua,G as Gs,e as fa,H as pa}from"./vendor-DLktNde5.js";import{j as je}from"./js-yaml-DW8Bub87.js";import{J as io}from"./jszip-B5XPD7jb.js";import{_ as Ks}from"./three-DZ4NTaZx.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function o(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(s){if(s.ep)return;s.ep=!0;const a=o(s);fetch(s.href,a)}})();const ao=()=>{if(typeof window>"u"||!("Worker"in window))return null;try{return new Worker(new URL("/assets/ergogen.worker-y1VHX5n9.js",import.meta.url),{type:"module"})}catch(e){return console.error("Failed to create worker:",e),null}},Vs=()=>{if(typeof window>"u"||!("Worker"in window))return null;try{return new Worker(new URL("/assets/jscad.worker-O-K7YclJ.js",import.meta.url),{type:"module"})}catch(e){return console.error("Failed to create JSCAD worker:",e),null}},ha=()=>{if(typeof window>"u"||!("Worker"in window))return null;try{return new Worker(new URL("/assets/autorouter.worker-GjhIrXC0.js",import.meta.url),{type:"module"})}catch{return null}},ga="0.21.15",dn={version:ga},Dt={GENERATION_WORKER_FAILED:{kind:"app",message:"The generation worker failed to load or threw an uncaught error.",fix:"Reload the page. If the error comes back, report it with this console output."},STL_WORKER_FAILED:{kind:"app",message:"The STL conversion worker failed to load or threw an uncaught error.",fix:"Reload the page. If the error comes back, turn off STL Preview in the settings and report the error with this console output."},STL_CONVERSION_FAILED:{kind:"app",message:"The STL conversion worker could not convert a case.",fix:"Check that the case has a closed outline and an extrusion. If it does, report the error with this console output."},STL_PREVIEW_FAILED:{kind:"app",message:"The 3D preview of a case failed to render.",fix:"Check that the browser has WebGL turned on. If the error comes back, turn off STL Preview in the settings and report the error with this console output."},GENERATION_WORKER_TIMEOUT:{kind:"app",message:"The generation worker did not finish in time.",fix:"Generate the configuration alone in the editor. If it finishes there, download fewer configurations at once."},CONFIG_INVALID:{kind:"config",message:"Ergogen could not generate the configuration.",fix:"Correct the configuration as the error under the editor says, then generate again."},INJECTION_INVALID:{kind:"config",message:"A custom footprint or template could not be loaded.",fix:"Correct or delete the custom footprint or template that the error names, then generate again."},SHARE_LINK_INVALID:{kind:"config",message:"The app could not read the configuration in a share link.",fix:"Copy the whole link again, or ask its sender for a new one."},SHARE_LINK_COPY_FAILED:{kind:"app",message:"The browser did not let the app copy a share link.",fix:"Select the link in the dialog and copy it by hand, or allow clipboard access for this site."},REPOSITORY_LOAD_FAILED:{kind:"config",message:"The app could not load a configuration from a repository.",fix:"Check the address of the repository, that it is public, and that it holds an Ergogen configuration, then load it again."},LOCAL_FILE_LOAD_FAILED:{kind:"config",message:"The app could not load a configuration from a local file.",fix:"Choose a YAML or JSON file, or a ZIP or EKB archive that holds a configuration, then load it again."},AUTOROUTING_BOARD_INVALID:{kind:"config",message:"The autorouter could not read a PCB or its extra rules.",fix:"Set the template of the PCB to kicad8, and correct the extra rules in the settings as the message beside the PCB says."},AUTOROUTING_FAILED:{kind:"app",message:"The autorouter stopped before it routed a PCB.",fix:"Reload the page and route the PCB again, with a longer time limit in the settings if it ran out of time. If the error comes back, report it with this console output."},BULK_DOWNLOAD_FAILED:{kind:"app",message:"The app could not create the archive of the configurations.",fix:"Download fewer configurations at once. If the error comes back, report it with this console output."},CONFIG_STORAGE_FAILED:{kind:"app",message:"The app could not read or write the configurations in the browser storage.",fix:"Allow this site to store data, and free space if the storage is full. Do not clear the data of this site, because that deletes the configurations."},SERVICE_WORKER_FAILED:{kind:"app",message:"The browser did not register the service worker, so the app does not work offline.",fix:"Allow this site to store data, then reload the page. Private windows can block service workers."},UNCLASSIFIED:{kind:"app",message:"The app caught an error that has no diagnostic code.",fix:"Report the error with this console output, so that a maintainer can give it a code."}};class Je extends Error{constructor(o,r){super(Dt[o].message,r);Qe(this,"code");this.name="DiagnosticError",this.code=o}}const co=e=>e instanceof Je&&e.cause!==void 0?co(e.cause):e instanceof Error?e.message:String(e),ma="https://github.com/ceoloide/ergogen-gui/blob/main/docs/diagnostics.md",ba=".agents/skills/ergogen-gui-diagnostics/SKILL.md",wa=e=>e.toLowerCase(),ya=(e,t,o)=>{const r=Dt[e],s=wa(e);return[`${e}: ${r.message}`,...o===r.message?[]:[`Error: ${o}`],`Location: ${t}`,`Fix: ${r.fix}`,`Docs: ${ma}#${s}`,`Agents: ${ba}#${s}`].join(`
`)},lo=e=>{const t=`v${Pt.version}`,o=Pt.version,r=Pt.repository,s=r.startsWith("github:")?r.replace("github:","https://github.com/"):r.replace(/^git\+/,"").replace(/\.git$/,"");if(!e)return{label:t,url:s,displayText:o,isCustom:!1,isHash:!1,isTag:!1};if(e.includes("@")){const k=e.split("@"),_=k[1]||e;return{label:e,url:e.startsWith("ergogen@")?`${s}/releases/tag/v${_}`:`https://www.npmjs.com/package/${k[0]}`,displayText:_,isCustom:!0,isHash:!1,isTag:!0}}const a=e.startsWith("github:")?e.slice(7):e,[c,d]=a.split("#"),f=c==="ergogen/ergogen",l=`https://github.com/${c}`;if(f){if(!d)return{label:"latest",url:l,displayText:o,isCustom:!1,isHash:!1,isTag:!1};if(/^v\d+\.\d+\.\d+$/.test(d))return{label:d,url:`${l}/releases/tag/${d}`,displayText:d.slice(1),isCustom:!1,isHash:!1,isTag:!0};const k=d.length===40&&/^[0-9a-fA-F]{40}$/.test(d),_=k?t:d,h=k?`${l}/commit/${d}`:`${l}/tree/${d}`;return{label:d,url:h,displayText:_,isCustom:!0,isHash:k,isTag:!k}}if(!d)return{label:a,url:l,displayText:o,isCustom:!0,isHash:!1,isTag:!1};const m=d.length===40&&/^[0-9a-fA-F]{40}$/.test(d),g=m?t:d,b=m?`${l}/commit/${d}`:`${l}/tree/${d}`;return{label:a,url:b,displayText:g,isCustom:!0,isHash:m,isTag:!m}},uo=e=>{if(e.includes("@")){const s=e.split("@"),a=s[1]||e,c=s[0];return`github:${c==="ergogen"?"ergogen/ergogen":c}#v${a}`}const t=e.startsWith("github:")?e.slice(7):e,[o,r]=t.split("#");return r?`github:${o}#${r}`:`github:${o}#v${Pt.version}`},ut=e=>{const o=e.replace(/^v/,"").match(/^(\d+)\.(\d+)\.(\d+)/);return o?[Number(o[1]),Number(o[2]),Number(o[3])]:null},Vn=(e,t)=>{for(let o=0;o<3;o++){if(e[o]>t[o])return!0;if(e[o]<t[o])return!1}return!0},Cr=e=>{const t=e.match(/(?:^|#|@|v)(\d+\.\d+\.\d+)/);return t?t[1]:null},xa=e=>{const t=e.startsWith("github:")?e.slice(7):e,[o]=t.split("#");return!e.startsWith("github:")&&!e.includes("/")?!1:o!=="ergogen/ergogen"},Hs=()=>{if(typeof window>"u")return!1;const e=window.navigator;return typeof window.matchMedia=="function"&&window.matchMedia("(display-mode: standalone)").matches||e.standalone===!0},Js=e=>{if(typeof window>"u")return!0;if(window.__FORCE_ANALYTICS__===!0||e.startsWith("G-TEST"))return!1;const t=window.location.hostname;return!!(t==="localhost"||t==="127.0.0.1"||t==="[::1]"||t.endsWith(".localhost"))},ka=()=>{if(typeof document>"u"||!document.cookie)return;const e=document.cookie.split(";");for(const t of e){const o=t.indexOf("="),r=(o>-1?t.substring(0,o):t).trim();if(r.startsWith("_ga")){document.cookie=`${r}=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`;const a=window.location.hostname.split(".");for(;a.length>0;){const c=a.join(".");document.cookie=`${r}=; Path=/; Domain=.${c}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,document.cookie=`${r}=; Path=/; Domain=${c}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,a.shift()}}}},_a=()=>{if(!(typeof indexedDB>"u"))try{indexedDB.deleteDatabase("workbox-background-sync")}catch{}},qs=()=>typeof window>"u"||!window.location?void 0:`${window.location.origin&&window.location.origin!=="null"?window.location.origin:`${window.location.protocol||"https:"}//${window.location.hostname||"localhost"}`}${window.location.pathname||"/"}`,Qt=()=>{if(typeof document>"u"||!document.referrer)return{};let e;try{e=new URL(document.referrer)}catch{return{}}return{page_referrer:e.origin===window.location.origin?`${e.origin}${e.pathname}`:document.referrer}},Ys="ergogen:consent:sendUsageMetrics",va="ergogen:config:sendUsageMetrics",ja="ergogen:settings";let on;const Er=e=>{const t=localStorage.getItem(e);if(t!==null)try{const o=JSON.parse(t);return typeof o=="boolean"?o:void 0}catch{return}},$a=()=>{const e=localStorage.getItem(ja);if(e!==null)try{const t=JSON.parse(e);return t&&typeof t=="object"&&typeof t.sendUsageMetrics=="boolean"?t.sendUsageMetrics:void 0}catch{return}},un=()=>{if(typeof window>"u")return!1;if(on!==void 0)return on;try{const e=Er(Ys);if(e!==void 0)return e;if(Er(va)===!1||$a()===!1)return!1}catch{return!1}return!Hs()},Sa=e=>{try{localStorage.setItem(Ys,JSON.stringify(e)),on=void 0}catch{on=e}};let kt=!1;const Xs=()=>{var s;if(typeof window>"u")return;const e=un(),t="G-46F2L343EK",o=Js(t),r=document.getElementById("gtag-script");if(r||(kt=!1),e&&t&&!o){delete window["ga-disable-"+t];const a=window,c={send_page_view:!1,allow_google_signals:!1,allow_ad_personalization_signals:!1},d=()=>{var f;return(f=a.gtag)==null?void 0:f.call(a,"set",{page_location:qs(),...Qt()})};if(r)kt&&(d(),(s=a.gtag)==null||s.call(a,"config",t,{...c,...Qt()}),kt=!1);else{const f=document.createElement("script");f.async=!0,f.src=`https://www.googletagmanager.com/gtag/js?id=${t}`,f.id="gtag-script",document.head.appendChild(f);const l=a.dataLayer||[];a.dataLayer=l,a.gtag=function(){l.push(arguments)},a.gtag("js",new Date),d(),a.gtag("config",t,{...c,...Qt()}),kt=!1}Aa()}else window["ga-disable-"+t]=!0,r&&(kt=!0),ka(),_a(),Da()},Ca=new Set(["yaml","yml","json","zip","ekb"]),Ea=e=>{const t=e.lastIndexOf("."),o=t>=0?e.slice(t+1).toLowerCase():"";return Ca.has(o)?o:"other"},Ra=new Set(["footprint","outline","template"]),Zs=e=>Ra.has(e)?e:"other",Ia=100,La=/^at\s|^[^\s@]*@\S+:\d+:\d+$/,Pa=e=>{if(!e.stack)return;const t=String(e),r=(e.stack.startsWith(t)?e.stack.slice(t.length):e.stack).split(`
`).map(s=>s.trim()).filter(s=>La.test(s));return r.length>0?r.join(" ").slice(0,Ia):void 0},G=(e,t)=>{if(un()&&!Js("G-46F2L343EK")&&window.gtag){const r={page_location:qs(),...Qt()};window.gtag("set",r),window.gtag("event",e,{...r,gui_version:dn.version,ergogen_version:uo("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935"),is_pwa:Hs(),...t})}},se=(e,t,o,r="UNCLASSIFIED")=>{const s=e instanceof Je?e.code:r;console.error(ya(s,o,co(e))),G("exception",{description:`[${o}] ${s}`,fatal:t,error_stack:e instanceof Error?Pa(e):void 0,error_code:s,error_kind:Dt[s].kind,error_location:o})};let rn=!1;const Qs=e=>{se(e.error||e.message,!1,"unhandled_error")},ei=e=>{se(e.reason||"Unhandled Promise Rejection",!1,"unhandled_rejection")},Aa=()=>{typeof window>"u"||rn||(window.addEventListener("error",Qs),window.addEventListener("unhandledrejection",ei),rn=!0)},Da=()=>{typeof window>"u"||rn&&(window.removeEventListener("error",Qs),window.removeEventListener("unhandledrejection",ei),rn=!1)};function Na(e){function t(l,m){return l>>>m|l<<32-m}const o=[],r=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],s=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],a=unescape(encodeURIComponent(e));for(let l=0;l<a.length;l++){const m=a.charCodeAt(l);o[l>>2]|=m<<24-l%4*8}const c=a.length;o[c>>2]|=128<<24-c%4*8;const d=(c+8>>6)+1;o[d*16-1]=c*8;for(let l=0;l<d;l++){const m=[];for(let I=0;I<16;I++)m[I]=o[l*16+I]||0;for(let I=16;I<64;I++){const j=t(m[I-15],7)^t(m[I-15],18)^m[I-15]>>>3,O=t(m[I-2],17)^t(m[I-2],19)^m[I-2]>>>10;m[I]=m[I-16]+j+m[I-7]+O|0}let g=r[0],b=r[1],k=r[2],_=r[3],h=r[4],L=r[5],E=r[6],P=r[7];for(let I=0;I<64;I++){const j=t(h,6)^t(h,11)^t(h,25),O=h&L^~h&E,M=P+j+O+s[I]+m[I]|0,z=t(g,2)^t(g,13)^t(g,22),C=g&b^g&k^b&k,F=z+C|0;P=E,E=L,L=h,h=_+M|0,_=k,k=b,b=g,g=M+F|0}r[0]=r[0]+g|0,r[1]=r[1]+b|0,r[2]=r[2]+k|0,r[3]=r[3]+_|0,r[4]=r[4]+h|0,r[5]=r[5]+L|0,r[6]=r[6]+E|0,r[7]=r[7]+P|0}let f="";for(let l=0;l<8;l++){const m=r[l];f+=(m>>>24&255).toString(16).padStart(2,"0"),f+=(m>>>16&255).toString(16).padStart(2,"0"),f+=(m>>>8&255).toString(16).padStart(2,"0"),f+=(m&255).toString(16).padStart(2,"0")}return f}function ti(e,t){if(!e||typeof e!="object")return!1;const o=e;for(const r of t)if(o[r]===!0)return!0;for(const r of Object.keys(o))if(ti(o[r],t))return!0;return!1}const jn=e=>Math.round((e+Number.EPSILON)*100)/100,Rr=e=>{if(!e||typeof e!="object")return;const t=e.meta;if(!t||typeof t!="object")return;const o=t.zone;if(o){if(typeof o=="object"&&o!==null)return o.name;if(typeof o=="string")return o}},$n=e=>typeof e=="number"||typeof e=="string"||typeof e=="object"&&e!==null;function za(e,t,o,r){const s=je.load(e)||{},a=je.load(t)||{},c=s.outlines||{},d=Object.keys(c),f=d.filter(R=>!R.startsWith("_")).length,l=d.length,m=Object.keys(s.pcbs||{}).length,g=Object.keys(s.cases||{}).length,b=ti(s.pcbs,["reversible","reverse"]),k=s.points||{},_=Object.keys(k.zones||{}).length,h=k.zones||{},L=Object.keys(h),E=$n(k.mirror),P=E||Object.values(h).some(R=>$n(R==null?void 0:R.mirror)),I=L.filter(R=>{const A=h[R];return A&&typeof A=="object"&&("columns"in A||"rows"in A)}),j=I.length,O=j>0;let M="",z="",C="",F=0;const N=Object.keys(a);if(O){const R=[...I].sort(),A=[],U=[],K=[];for(const re of R){const ne=h[re],H=Object.keys((ne==null?void 0:ne.columns)||{}),W=Object.keys((ne==null?void 0:ne.rows)||{}),ee=E||$n(ne==null?void 0:ne.mirror);let oe=N.filter(ue=>{const ye=a[ue];if(Rr(ye)!==re)return!1;if(ye&&typeof ye=="object"){const $e=ye.meta;if($e&&typeof $e=="object"&&$e.mirrored===!0)return!1}return!0}).length;ee&&(oe*=2),A.push(H.length),U.push(W.length),K.push(oe),F+=oe}M=A.join(","),z=U.join(","),C=K.join(",")}const x=N.map(R=>{const A=a[R],U=Rr(A),re=(U?I.includes(U):!1)?"K":"A",ne=jn((A==null?void 0:A.x)??0),H=jn((A==null?void 0:A.y)??0),W=jn((A==null?void 0:A.r)??0);return{name:R,type:re,x:ne,y:H,r:W}});x.sort((R,A)=>R.x!==A.x?R.x-A.x:R.y!==A.y?R.y-A.y:R.r!==A.r?R.r-A.r:R.name.localeCompare(A.name));const y=x.map(R=>`${R.type}${R.x.toString()};${R.y.toString()};${R.r.toString()}`).join("|"),D=Na(y).substring(0,12),T=!P&&b?F*2:F;return{total_generation_time_ms:o,count_outlines:f,count_raw_outlines:l,count_pcbs:m,count_cases:g,is_reversible:b,is_mirrored:P,count_zones:_,matrix_zones:j,has_matrix:O,matrix_col_counts:M,matrix_row_counts:z,matrix_key_counts:C,matrix_keys:F,keyboard_keys:T,config_id:D,previous_config_id:r}}const pt=e=>Array.isArray(e)&&e.length===3&&typeof e[0]=="string"&&typeof e[1]=="string"&&typeof e[2]=="string",ni=(e,t,o)=>!o||o.length===0?{hasConflict:!1}:o.some(s=>pt(s)&&s[0]===e&&s[1]===t)?{hasConflict:!0,conflictingName:t}:{hasConflict:!1},Oa=(e,t)=>{if(!t||t.length===0)return[];const o=[];for(const r of e){if(!pt(r))continue;const[s,a]=r,c=ni(s,a,t);c.hasConflict&&o.push({injection:r,conflict:c})}return o},oi=(e,t,o)=>{if(!o||o.length===0)return t;const r=new Set(o.filter(c=>pt(c)&&c[0]===e).map(c=>c[1]));let s=1,a=`${t}_${s}`;for(;r.has(a);)s++,a=`${t}_${s}`;return a},Sn=(e,t,o)=>{const r=t?[...t]:[];for(const s of e){if(!pt(s)){console.warn("[mergeInjectionArraysWithResolution] Skipping invalid injection format:",s);continue}const[a,c,d]=s;if(!ni(a,c,r).hasConflict)r.push([a,c,d]);else{if(o==="skip")continue;if(o==="overwrite"){const l=r.findIndex(m=>pt(m)&&m[0]===a&&m[1]===c);l!==-1&&(r[l]=[a,c,d])}else if(o==="keep-both"){const l=oi(a,c,r);r.push([a,l,d])}}}return r},fn=e=>{const[t,o]=u.useState([]),r=t.length>0?t[0]:null,[s,a]=u.useState(null),[c,d]=u.useState(null),[f,l]=u.useState(null),m=u.useRef(!1),g=u.useCallback(async(L,E,P=null,I)=>{var F,N,x,y;const j=I||e.getCurrentInjections();if(L.length===0){e.setInjectionInput(j),e.setConfigInput(E),await e.generateNow(E,j,{pointsonly:!1}),await((F=e.onComplete)==null?void 0:F.call(e,E,j));return}const O=L.filter(D=>pt(D)?!0:(console.warn("[useInjectionConflictResolution] Skipping invalid injection format:",D),!1));if(O.length===0){e.setInjectionInput(j),e.setConfigInput(E),await e.generateNow(E,j,{pointsonly:!1}),await((N=e.onComplete)==null?void 0:N.call(e,E,j));return}const M=Oa(O,j);if(M.length>0&&!P){const D=M.map(T=>({injection:T.injection,conflict:T.conflict}));G("conflict_encountered",{conflict_count:M.length}),o(D),a(O),d(E),l(j),(x=e.onConflictPause)==null||x.call(e);return}const C=Sn(O,j,P||"skip");e.setInjectionInput(C),e.setConfigInput(E),await e.generateNow(E,C,{pointsonly:!1}),await((y=e.onComplete)==null?void 0:y.call(e,E,C))},[e]),b=u.useCallback(async(L,E)=>{var P,I;if(!(m.current||!s||c===null||t.length===0))if(E){m.current=!0;const j=c,O=f||e.getCurrentInjections(),M=s,z=t.length;o([]),a(null),d(null),l(null),G("conflict_resolved",{strategy:L,apply_to_all:!0,remaining_count:z});try{const C=Sn(M,O,L);e.setInjectionInput(C),e.setConfigInput(j),await e.generateNow(j,C,{pointsonly:!1}),await((P=e.onComplete)==null?void 0:P.call(e,j,C))}finally{m.current=!1}}else{G("conflict_resolved",{strategy:L,apply_to_all:!1,remaining_count:t.length});const j=t[0],[O,M]=j.injection,z=j.injection,C=t.slice(1);o(C);let F=[...f||e.getCurrentInjections()],N=[...s||[]];if(L==="overwrite")F=F.filter(x=>!(x[0]===O&&x[1]===M));else if(L==="skip")N=N.filter(x=>!(x[0]===O&&x[1]===M&&x[2]===z[2]));else if(L==="keep-both"){const x=oi(O,M,F),y=[O,x,z[2]];F=[...F,y],N=N.filter(D=>!(D[0]===O&&D[1]===M&&D[2]===z[2]))}if(C.length===0){m.current=!0;const x=c;a(null),d(null),l(null);try{const y=Sn(N,F,"skip");e.setInjectionInput(y),e.setConfigInput(x),await e.generateNow(x,y,{pointsonly:!1}),await((I=e.onComplete)==null?void 0:I.call(e,x,y))}finally{m.current=!1}}else l(F),a(N)}},[s,c,f,t,e]),k=u.useCallback(()=>{o([]),a(null),d(null),l(null)},[]),_=u.useCallback(()=>{var L;G("conflict_cancelled",{remaining_count:t.length}),k(),(L=e.setError)==null||L.call(e,"Loading cancelled by user")},[e,k,t.length]);return{currentConflict:u.useMemo(()=>r?{name:r.injection[1],type:r.injection[0]}:null,[r]),processInjectionsWithConflictResolution:g,handleConflictResolution:b,handleConflictCancel:_,clearConflicts:k}},Ma={templates:"4.3.0",outlines:"4.3.0"},Ot=()=>Pt.version,Ir=e=>{const t=e.split("-")[0].replace(/^v/,"").split(".");for(;t.length<3;)t.push("0");return t.length>3||!t.every(o=>/^\d+$/.test(o))?null:[Number(t[0]),Number(t[1]),Number(t[2])]},Wa=(e,t)=>{const o=Ir(e),r=Ir(t);if(!o||!r)return!1;const[s,a,c]=o,[d,f,l]=r;return s===d&&(a>f||a===f&&c>=l)},Fa=(e,t)=>{const o=ut(t),r=ut(Ma[e]);return o!==null&&r!==null?Vn(o,r):!1},Ta=()=>({templates:"",outlines:""}),we=e=>{if(typeof window<"u"&&window.location)try{const r=new URLSearchParams(window.location.search).get(`ff_${e}`);if(r==="true")return!0;if(r==="false")return!1}catch(o){console.warn("[FeatureFlags] Failed to check URL query parameters:",o)}const t=Ta()[e];return t==="true"?!0:t==="false"?!1:Fa(e,Ot())},Ua=50*1024*1024,Ba=10*1024*1024,Cn=(e,t)=>{const o=`${t}/`;let r=e;return r.startsWith(o)&&(r=r.substring(o.length)),r=r.replace(/\.(js|svg)$/,""),r},Ga=e=>{let t=e.file("config.yaml")||e.file("config.yml");if(!t){const o=e.file(/^config\.(yaml|yml)$/i);o&&o.length>0&&(t=o[0])}if(!t)throw new Error("The archive is missing a config.yaml file in the root directory.");return t},Hn=(e,t)=>{if(t&&e>Ua)throw new Error(`File exceeds the maximum size limit of 50MB for archives (current size: ${(e/(1024*1024)).toFixed(1)}MB).`);if(!t&&e>Ba)throw new Error(`File exceeds the maximum size limit of 10MB for text files (current size: ${(e/(1024*1024)).toFixed(1)}MB).`)},ri=(e,t,o)=>{const r=[];return e.forEach(s=>r.push(["footprint",s.name,s.content])),t.forEach(s=>r.push(["outline",s.name,s.content])),o.forEach(s=>r.push(["template",s.name,s.content])),r},Ka=async e=>{let t;try{t=await io.loadAsync(e)}catch{throw new Error("The file appears to be corrupted. Please verify the file and try again.")}const r=await Ga(t).async("string"),s=[],a=[];return t.forEach((c,d)=>{if(d.dir)return;const f=c.startsWith("outlines/")&&/\.(js|svg)$/.test(c);if(!(!f&&!c.endsWith(".js"))){if(c.startsWith("footprints/")){const l=d.async("string").then(m=>{const g=Cn(c,"footprints");s.push({type:"footprint",name:g,content:m})});a.push(l)}else if(f&&we("outlines")){const l=d.async("string").then(m=>{const g=Cn(c,"outlines");s.push({type:"outline",name:g,content:m})});a.push(l)}else if(c.startsWith("templates/")&&we("templates")){const l=d.async("string").then(m=>{const g=Cn(c,"templates");s.push({type:"template",name:g,content:m})});a.push(l)}}}),await Promise.all(a),{config:r,injections:s}},Va=40,Ha=3;class de extends Error{constructor(t){super(t),this.name="RateLimitError"}}const Ja=/^[A-Z][a-z]{2}, \d{2} [A-Z][a-z]{2} \d{4} \d{2}:\d{2}:\d{2} GMT$/,qa=e=>{const t=(e==null?void 0:e.trim())??"";let o;if(/^\d+$/.test(t))o=Number(t);else if(Ja.test(t))o=Math.ceil((Date.parse(t)-Date.now())/1e3);else return null;return o>0?o:null},Ya=e=>{const[t,o]=e<60?[e,"second"]:e<3600?[Math.ceil(e/60),"minute"]:[Math.ceil(e/3600),"hour"];return`${t} ${o}${t===1?"":"s"}`},Nt=(e,t)=>{const o=qa(t.headers.get("Retry-After")),r=o===null?"":` ${Ya(o)}`;return`Too many requests to ${e}. Please wait${r} and try again.`};class zt extends Error{constructor(t){super(t),this.name="NotFoundError"}}const si=/^https?:\/\//i,Xa=/^[a-zA-Z0-9-]+\/[a-zA-Z0-9_.-]+$/,pn=e=>{const t=e.trim();return Xa.test(t)?new URL(`https://github.com/${t}`):new URL(si.test(t)?t:`https://${t}`)};class Za{constructor(){Qe(this,"providersByHostname",new Map);Qe(this,"otherHostsProvider",null)}register(t,o=[]){o.length===0&&(this.otherHostsProvider=t);for(const r of o)this.providersByHostname.set(r,t)}resolveHostname(t){return this.providersByHostname.get(t)??null}resolve(t){let o;try{o=pn(t).hostname}catch{return null}return this.resolveHostname(o)??(si.test(t.trim())?this.otherHostsProvider:null)}}const ht=new Za,Qa=e=>{const t=[],o=e.split(`
`);let r={};for(const s of o){const a=s.trim();if(a.startsWith("[submodule"))r.path&&r.url&&t.push({path:r.path,url:r.url}),r={};else{const c=a.indexOf("=");if(c!==-1){const d=a.substring(0,c).trim(),f=a.substring(c+1).trim();d==="path"?r.path=f:d==="url"&&(r.url=f)}}}return r.path&&r.url&&t.push({path:r.path,url:r.url}),t},Lr=e=>/^[A-Za-z0-9_.-]+$/.test(e)&&e!=="."&&e!=="..",ii=e=>{if(e.length!==2)return null;const[t,o]=e,r=o.replace(/\.git$/,"");return!Lr(t)||!Lr(r)?null:{owner:t,repo:r}},ec=e=>e.startsWith("ssh://")||!e.includes("://")&&/^[^/]*:/.test(e),tc=/^ssh:\/\/[\w.-]+@([^/:]+)(?::\d+)?\/(.*)$/,nc=/^[\w.-]+@([^/:]+):(.*)$/,oc=(e,t)=>{const r=(t.startsWith("ssh://")?tc:nc).exec(t);if(!r)return null;const[,s,a]=r,c=ii(a.replace(/\/$/,"").split("/"));if(!c)return null;const d=s.toLowerCase(),f=ht.resolveHostname(d);return f instanceof Mt?{provider:f,host:void 0,...c}:e.host&&new URL(e.host).hostname===d?{...e,...c}:null},rc=(e,t)=>{if(ec(t))return oc(e,t);if(!t.startsWith("./")&&!t.startsWith("../")){const a=ht.resolve(t);if(!(a instanceof Mt))return null;try{const{owner:c,repo:d,host:f}=a.parseUrl(t);return{provider:a,owner:c,repo:d,host:f}}catch{return null}}const o=[e.owner,e.repo];let r=t.endsWith("/")?t.slice(0,-1):t;for(;r.startsWith("./")||r.startsWith("../");)if(r.startsWith("./"))r=r.slice(2);else{if(o.pop()===void 0)return null;r=r.slice(3)}o.push(...r.split("/"));const s=ii(o);return s&&{...e,...s}};class Mt{async fetchConfig(t){const o=this.parseUrl(t),{owner:r,repo:s,branch:a,filePath:c,isRepoRoot:d}=o,f=o.host;console.log(`[GitHub] Starting fetch of ${r}/${s}`);const l=()=>({footprints:[],outlines:[],templates:[],pinnedCommits:new Map}),m=async(b,k,_,h,L,E)=>{const{footprints:P,outlines:I,templates:j,pinnedCommits:O}=b;try{const M=await this.fetchFileContent(r,s,".gitmodules",_,f),z=Qa(M);for(const C of z)if(C.path.includes(h)||C.path.includes(L)&&we("outlines")||C.path.includes(E)&&we("templates")){const F=C.path.includes(L),N=C.path.includes(E),x=F?L:N?E:h,y=F?I:N?j:P,D=C.path.substring(C.path.indexOf(x)+x.length+1),T=rc({provider:this,owner:r,repo:s,host:f},C.url);if(!T){console.warn(`Skipped submodule ${C.path}: the app cannot read its URL`);continue}const R=H=>T.provider.fetchFootprintsFromDirectory(T.owner,T.repo,"",H,F?[".js",".svg"]:[".js"],T.host),A=O.get(C.path);let U=[],K="the listing of its folder gives no pinned commit";if(A)try{U=await R(A),K=`no file loaded at its pinned commit ${A}`}catch(H){if(H instanceof de)throw H;K=H instanceof zt?`its repository has no commit ${A}`:`the read at its pinned commit ${A} failed with ${H}`}let re="";if(U.length)re=`at its pinned commit ${A}`;else for(const H of["main","master"])try{U=await R(H),re=`from its branch ${H}, because ${K}`;break}catch(W){if(W instanceof de)throw W;if(!(W instanceof zt)||H==="master"){console.warn(`Failed to fetch submodule footprints of ${C.path}`);break}}re&&console.log(`[GitHub] Read submodule ${C.path} ${re}`);const ne=U.map(H=>({name:D?`${D}/${H.name}`:H.name,content:H.content}));y.push(...ne)}}catch(M){if(M instanceof de)throw M}};if(!d){if(!c)throw new Error("Invalid URL. File path not specified.");const b=await this.fetchFileContent(r,s,c,a,f);Hn(b.length,!1);const k=c.split("/").pop()||"";if(!(k==="config.yaml"||k==="config.yml"))return{config:b,footprints:[],outlines:[],templates:[],configPath:k};const h=l(),{footprints:L,outlines:E,templates:P,pinnedCommits:I}=h,j=c.substring(0,c.lastIndexOf("/")),O=j?`${j}/footprints`:"footprints",M=j?`${j}/outlines`:"outlines",z=j?`${j}/templates`:"templates";try{const C=await this.fetchFootprintsFromDirectory(r,s,O,a,[".js"],f,I);L.push(...C)}catch(C){if(C instanceof de)throw C}if(we("outlines"))try{const C=await this.fetchFootprintsFromDirectory(r,s,M,a,[".js",".svg"],f,I);E.push(...C)}catch(C){if(C instanceof de)throw C}if(we("templates"))try{const C=await this.fetchFootprintsFromDirectory(r,s,z,a,[".js"],f,I);P.push(...C)}catch(C){if(C instanceof de)throw C}return await m(h,j,a,O,M,z),{config:b,footprints:L,outlines:E,templates:P,configPath:k}}const g=async b=>{const k=l(),{footprints:_,outlines:h,templates:L,pinnedCommits:E}=k;let P="",I="",j=!0;try{P=await this.fetchFileContent(r,s,"config.yaml",b,f),I=""}catch(C){if(C instanceof de)throw C;try{P=await this.fetchFileContent(r,s,"config.yml",b,f),I=""}catch(F){if(F instanceof de)throw F;try{P=await this.fetchFileContent(r,s,"ergogen/config.yaml",b,f),I="ergogen"}catch(N){if(N instanceof de)throw N;try{P=await this.fetchFileContent(r,s,"ergogen/config.yml",b,f),I="ergogen"}catch(x){if(x instanceof de)throw x;const{configYamls:y,anyYamls:D}=await this.bfsForYamlFiles(r,s,b,f);if(y.length>0){const T=y[0];P=await this.fetchFileContent(r,s,T,b,f),I=T.includes("/")?T.substring(0,T.lastIndexOf("/")):""}else if(D.length>0){const T=D[0];P=await this.fetchFileContent(r,s,T,b,f),I=T.includes("/")?T.substring(0,T.lastIndexOf("/")):"",j=!1}else throw new Error("No YAML configuration files found in repository")}}}}if(Hn(P.length,!1),!j)return{config:P,footprints:[],outlines:[],templates:[],configPath:I};const O=I?`${I}/footprints`:"footprints",M=I?`${I}/outlines`:"outlines",z=I?`${I}/templates`:"templates";try{const C=await this.fetchFootprintsFromDirectory(r,s,O,b,[".js"],f,E);_.push(...C)}catch(C){if(C instanceof de)throw C}if(we("outlines"))try{const C=await this.fetchFootprintsFromDirectory(r,s,M,b,[".js",".svg"],f,E);h.push(...C)}catch(C){if(C instanceof de)throw C}if(we("templates"))try{const C=await this.fetchFootprintsFromDirectory(r,s,z,b,[".js"],f,E);L.push(...C)}catch(C){if(C instanceof de)throw C}return await m(k,I,b,O,M,z),{config:P,footprints:_,outlines:h,templates:L,configPath:I}};if(a!=="main")return await g(a);try{return await g("main")}catch(b){if(b instanceof de)throw b;return await g("master")}}async fetchFootprintsFromDirectory(t,o,r,s,a,c,d){const f=[],l=async m=>{try{const g=await this.listDirectory(t,o,m,s,c);for(const b of g){const k=b.path.startsWith(m)?b.path:m?`${m}/${b.path}`:b.path;if(b.type==="file"){if(a.some(h=>b.name.endsWith(h)))try{const h=await this.fetchFileContent(t,o,k,s,c),L=r?k.slice(r.length+1).replace(/\.[^/.]+$/,""):k.replace(/\.[^/.]+$/,"");console.log(`[GitHub] Loaded footprint: ${L}`),f.push({name:L,content:h})}catch(h){if(h instanceof de)throw h;const L=h;console.warn(`Failed to fetch file content: ${k}`,L.stack||L)}}else b.type==="dir"?await l(k):b.type==="submodule"&&(d==null||d.set(k,b.commit))}}catch(g){if(g instanceof de||m===r)throw g}};return await l(r),f}async bfsForYamlFiles(t,o,r,s){const a=[],c=[],d=[{path:"",depth:0}],f=new Set;let l=0;for(;d.length>0&&l<Va;){const{path:m,depth:g}=d.shift();if(!f.has(m)){f.add(m);try{l++;const b=await this.listDirectory(t,o,m,r,s);for(const k of b)if(k.type==="file"){const _=k.name.toLowerCase();(_.endsWith(".yaml")||_.endsWith(".yml"))&&!_.startsWith(".")&&_.replace(/\.(yaml|yml)$/,"")!=="metadata"&&_.replace(/\.(yaml|yml)$/,"")!=="virtual_env"&&(k.name==="config.yaml"||k.name==="config.yml"?a.push(k.path):c.push(k.path))}else k.type==="dir"&&g<Ha&&(k.name.startsWith(".")||d.push({path:k.path,depth:g+1}));if(a.length>0||c.length>0&&(d.length===0||d[0].depth>g))break}catch(b){if(b instanceof de)throw b;continue}}}return{configYamls:a,anyYamls:c}}}const sc=(e,t)=>{var d,f,l,m;if(!e)return{isLimitExceeded:!1,error:null};if(t.includes("raw.githubusercontent.com"))return e.status===429?(console.warn("[GitHub] Raw content rate limit exceeded (429). Please wait 30 minutes and try again."),{isLimitExceeded:!0,error:"You've reached your hourly request allowance for loading content from GitHub. Please wait 30 minutes and try again."}):{isLimitExceeded:!1,error:null};const r=((d=e.headers)==null?void 0:d.get("X-RateLimit-Limit"))||"unknown",s=((f=e.headers)==null?void 0:f.get("X-RateLimit-Remaining"))||"unknown",a=((l=e.headers)==null?void 0:l.get("X-RateLimit-Used"))||"unknown",c=((m=e.headers)==null?void 0:m.get("X-RateLimit-Reset"))||"unknown";if(console.log(`[GitHub Rate Limit] Limit: ${r}, Remaining: ${s}, Used: ${a}, Reset: ${c}`),e.status===429)return{isLimitExceeded:!0,error:Nt("api.github.com",e)};if(e.status===403&&s==="0")return console.warn("[GitHub] Rate limit exceeded. Please wait and try again in about an hour."),{isLimitExceeded:!0,error:"Cannot load from GitHub right now. You've used your hourly request allowance. Please wait about an hour and try again."};if(s!=="unknown"&&r!=="unknown"){const g=parseInt(r),b=parseInt(s),k=(g-b)/g*100;if(k>=80&&b>0)return console.warn(`[GitHub] Approaching rate limit: ${k.toFixed(1)}% used`),{isLimitExceeded:!1,error:"Loading from GitHub may become unavailable soon. You've used most of your hourly request allowance. This will reset within an hour."}}return{isLimitExceeded:!1,error:null}};class ic extends Mt{constructor(){super(...arguments);Qe(this,"rateLimitWarning",null)}parseUrl(o){let r="main",s;const a=pn(o).pathname.split("/").filter(Boolean);if(a.length<2)throw new Error("Invalid GitHub URL. Must contain owner and repository.");const c=a[0];let d=a[1];const f=a.length===2||a.length===4&&a[2]==="tree";return f?a.length===4&&(r=a[3]):a[2]==="blob"||a[2]==="tree"?(r=a[3],s=a.slice(4).join("/")):s=a.slice(2).join("/"),d.endsWith(".git")&&(d=d.slice(0,-4)),{owner:c,repo:d,branch:r,filePath:s,isRepoRoot:f}}async fetchFileContent(o,r,s,a){const c=`https://raw.githubusercontent.com/${o}/${r}/${a}/${s}`,d=await fetch(c);if(this.checkRateLimits(d,c),!d.ok)throw new Error(`Failed to fetch file content from GitHub: ${d.status}`);return await d.text()}async listDirectory(o,r,s,a){const c=`https://api.github.com/repos/${o}/${r}/contents/${s}?ref=${a}`,d=await fetch(c);if(this.checkRateLimits(d,c),!d.ok){const m=`Failed to list directory from GitHub: ${d.status}`;throw d.status===404?new zt(m):new Error(m)}const f=await d.json();let l=[];if(Array.isArray(f))l=f;else if(f&&typeof f=="object"&&"tree"in f&&Array.isArray(f.tree))l=f.tree;else throw new Error("Target path is not a directory");return l.map(m=>{const g=m.name||m.path.split("/").pop()||"";return m.type==="file"&&m.download_url===null?{name:g,path:m.path,type:"submodule",commit:m.sha}:{name:g,path:m.path,type:m.type==="tree"?"dir":m.type==="blob"?"file":m.type}})}checkRateLimits(o,r){const s=sc(o,r);if(s.error&&!this.rateLimitWarning&&(this.rateLimitWarning=s.error),s.isLimitExceeded)throw new de(s.error||"Rate limit exceeded")}async fetchConfig(o){this.rateLimitWarning=null;const r=await super.fetchConfig(o);return this.rateLimitWarning&&(r.rateLimitWarning=this.rateLimitWarning),r}}ht.register(new ic,["github.com","www.github.com"]);const ai=async e=>{const t=ht.resolve(e);if(!t)throw new Error("Unsupported repository provider URL");return t.fetchConfig(e)};function ci(e){return e.get("github")||e.get("codeberg")||e.get("forgejo")||e.get("gitea")||null}const ac="Forgejo/Gitea requires a URL including the host (e.g., host/owner/repo)";function li(e,t){const o=t.trim();if(o.includes("://")||o.includes("github.com")||o.includes("codeberg.org"))return{url:o};switch(e){case"github":return{url:`https://github.com/${o}`};case"codeberg":return{url:`https://codeberg.org/${o}`};case"forgejo":{const r=o.split("/");return r.length>=2&&r[0].includes(".")?{url:`https://${o}`}:{error:ac}}}}class cc extends Mt{parseUrl(t){let o="main",r;const s=pn(t).pathname.split("/").filter(Boolean);if(s.length<2)throw new Error("Invalid Codeberg URL. Must contain owner and repository name.");const a=s[0];let c=s[1];const d=s.length===2||s.length===5&&s[2]==="src"&&(s[3]==="branch"||s[3]==="commit");return d?s.length===5&&(o=s[4]):s.length>=5&&s[2]==="src"&&(s[3]==="branch"||s[3]==="commit")?(o=s[4],r=s.slice(5).join("/")):r=s.slice(2).join("/"),c.endsWith(".git")&&(c=c.slice(0,-4)),{owner:a,repo:c,branch:o,filePath:r,isRepoRoot:d}}async fetchFileContent(t,o,r,s){const a=`https://codeberg.org/api/v1/repos/${t}/${o}/raw/${r}?ref=${s}`,c=await fetch(a);if(c.status===429)throw new de(Nt("codeberg.org",c));if(!c.ok)throw new Error(`Failed to fetch file content from Codeberg API: ${c.status}`);return await c.text()}async listDirectory(t,o,r,s){const a=r?`/${r}`:"",c=`https://codeberg.org/api/v1/repos/${t}/${o}/contents${a}?ref=${s}`,d=await fetch(c);if(d.status===429)throw new de(Nt("codeberg.org",d));if(!d.ok){const l=`Failed to list directory from Codeberg API: ${d.status}`;throw d.status===404?new zt(l):new Error(l)}const f=await d.json();if(!Array.isArray(f))throw new Error("Target path is not a directory");return f.map(l=>{const m=l.path||l.name;return l.type==="submodule"?{name:l.name,path:m,type:"submodule",commit:l.sha}:{name:l.name,path:m,type:l.type}})}}ht.register(new cc,["codeberg.org","www.codeberg.org"]);class lc extends Mt{parseUrl(t){let o="",r="",s="main",a,c=!0;const d=pn(t),f=d.origin,l=d.pathname.split("/").filter(Boolean);if(l.length<2)throw new Error("Invalid Forgejo/Gitea URL. Must contain owner and repository name.");return o=l[0],r=l[1],c=l.length===2||l.length===5&&l[2]==="src"&&(l[3]==="branch"||l[3]==="commit"),c?l.length===5&&(s=l[4]):l.length>=5&&l[2]==="src"&&(l[3]==="branch"||l[3]==="commit")?(s=l[4],a=l.slice(5).join("/")):a=l.slice(2).join("/"),r.endsWith(".git")&&(r=r.slice(0,-4)),{owner:o,repo:r,branch:s,filePath:a,isRepoRoot:c,host:f}}async fetchFileContent(t,o,r,s,a){const c=`${a}/api/v1/repos/${t}/${o}/raw/${r}?ref=${s}`,d=await fetch(c);if(d.status===429)throw new de(Nt(new URL(a).host,d));if(!d.ok)throw new Error(`Failed to fetch file content from Gitea/Forgejo API: ${d.status}`);return await d.text()}async listDirectory(t,o,r,s,a){const c=r?`/${r}`:"",d=`${a}/api/v1/repos/${t}/${o}/contents${c}?ref=${s}`,f=await fetch(d);if(f.status===429)throw new de(Nt(new URL(a).host,f));if(!f.ok){const m=`Failed to list directory from Gitea/Forgejo API: ${f.status}`;throw f.status===404?new zt(m):new Error(m)}const l=await f.json();if(!Array.isArray(l))throw new Error("Target path is not a directory");return l.map(m=>{const g=m.path||m.name;return m.type==="submodule"?{name:m.name,path:g,type:"submodule",commit:m.sha}:{name:m.name,path:g,type:m.type}})}}const dc=new lc;ht.register(dc);const uc=({processInjectionsWithConflictResolution:e,setError:t,showAddressError:o})=>{const[r,s]=u.useState(!1),a=u.useRef(!1);return u.useEffect(()=>{const c=async()=>{const d=new URLSearchParams(window.location.search),f=d.get("github"),l=d.get("codeberg");let m=ci(d);if(m){if(l&&!l.includes("codeberg.org"))m=`https://codeberg.org/${l}`;else if(f&&!f.includes("github.com"))m=`https://github.com/${f}`;else if(!f&&!l){const g=li("forgejo",m);if("error"in g){o(g.error),se(g.error,!1,"repository_load","REPOSITORY_LOAD_FAILED");return}m=g.url}s(!0),console.log("[useConfigLoader] Loading from URL parameter:",m);try{const g=await ai(m);console.log("[useConfigLoader] Fetch result:",{configLength:g.config.length,footprintsCount:g.footprints.length,outlinesCount:g.outlines.length,configPath:g.configPath,rateLimitWarning:g.rateLimitWarning}),g.rateLimitWarning&&t(g.rateLimitWarning);const b=ri(g.footprints,g.outlines,g.templates);await e(b,g.config)}catch(g){se(g instanceof Error?g:String(g),!1,"repository_load","REPOSITORY_LOAD_FAILED"),o(`Failed to load from remote repository: ${g instanceof Error?g.message:String(g)}`)}finally{s(!1)}}};a.current||(a.current=!0,c())},[e,t,o]),{isLoading:r}},Pr="background-preview-",fc=()=>({version:0,active:null,settledVersion:null,settledRequestKey:null}),pc=e=>!e||!e.startsWith(Pr)?null:e.slice(Pr.length),Ar=(e,t,o,r)=>JSON.stringify([e,t,o,r]),hc=(e,t,o,r)=>{var a;if(!o)return!1;const s=((a=e.active)==null?void 0:a.requestKey)??e.settledRequestKey;return s===t||r!==void 0&&s===r},gc=(e,t)=>{e.version+=1;const r={requestId:`${t.isManual?"ergogen-manual":"ergogen-generate"}-${e.version}-${t.now??Date.now()}`,version:e.version,targetConfigId:t.targetConfigId,requestKey:t.requestKey,isManual:t.isManual};return e.active=r,e.settledVersion=null,e.settledRequestKey=null,r},mc=(e,t)=>{const o=pc(t.requestId);if(o!==null)return{kind:"background-preview",configId:o};if(!e.active||t.requestId!==e.active.requestId)return{kind:"stale"};const r=e.active;return e.active=null,t.type==="error"?(e.settledVersion=null,e.settledRequestKey=null,{kind:"active-error",isManual:r.isManual}):t.type==="success"?(e.settledVersion=r.version,e.settledRequestKey=r.requestKey,{kind:"active-success",version:r.version,targetConfigId:r.targetConfigId,isManual:r.isManual}):(e.settledVersion=null,e.settledRequestKey=null,{kind:"active-unknown",isManual:r.isManual})},bc=(e,t)=>e.active===null&&e.settledVersion!==null&&t===e.settledVersion,En=e=>{e.active=null,e.settledVersion=null,e.settledRequestKey=null},Dr=e=>{e.version+=1,e.active=null,e.settledVersion=null,e.settledRequestKey=null};class Ae extends Error{constructor(o,r){super(r);Qe(this,"name","AutorouteFailure");Qe(this,"reason");this.reason=o}}const di=e=>e instanceof Ae&&(e.reason==="unsupported_board"||e.reason==="parse_error")?"AUTOROUTING_BOARD_INVALID":"AUTOROUTING_FAILED",wc=2e4,yc='The autorouter reads only KiCad 8 boards. Please add "template: kicad8" to your PCB definition.',xc=({name:e,message:t,code:o})=>e==="KicadPcbError"&&o==="kicad-version-unsupported"?new Ae("unsupported_board",yc):e==="UnsupportedBoardError"?new Ae("unsupported_board",t):e==="KicadPcbError"||e==="DsnParseError"||e==="ExtraRulesError"?new Ae("parse_error",t):new Ae("unknown",t),kc=(e,t,o,r,s)=>new Promise((a,c)=>{const d=new AbortController,f={signal:d.signal},l=()=>{d.abort(),s()},m=b=>{l(),c(b)},g=()=>m(new Ae("worker_crash","The autorouter stopped unexpectedly."));e.addEventListener("message",b=>{const k=b.data;k.id===t.id&&(k.type==="progress"?r==null||r(k.progress):k.type==="success"?(l(),a(k.result)):m(xc(k.error)))},f),e.addEventListener("error",g,f),e.addEventListener("messageerror",g,f);for(const b of o.cancel)b.addEventListener("abort",()=>m(b.reason),f);o.timeout.addEventListener("abort",()=>m(new Ae("timeout",`Routing did not finish within ${t.settings.timeLimitSeconds} seconds.`)),f);try{e.postMessage(t)}catch(b){m(b)}}),ui=({createWorker:e=ha,watchdog:t=o=>AbortSignal.timeout(o)}={})=>{let o,r=1;return{routePcb:async(c,{settings:d,signal:f,onProgress:l})=>{if(o)throw new Ae("unknown","Another board is still being routed.");f==null||f.throwIfAborted();const m=e();if(!m)throw new Ae("unavailable","This browser cannot start the autorouter.");const g=new AbortController;o=g;let b=!1;const k=()=>{b||(b=!0,m.terminate(),o===g&&(o=void 0))},_=performance.now();try{return{...await kc(m,{type:"route",id:r++,pcb:c,settings:d},{cancel:f?[f,g.signal]:[g.signal],timeout:t(d.timeLimitSeconds*1e3+wc)},l,k),durationMs:performance.now()-_}}finally{k()}},dispose:()=>o==null?void 0:o.abort()}},_c=20240108,fi="_routed",vc=e=>{const t=e.match(/\(version\s+"?(\d+)"?\s*\)/);return t?Number(t[1]):null},pi=(e,t,o)=>{if(e.startsWith("_")||e.endsWith(fi)||Object.hasOwn(t,e))return"none";const r=vc(o);return r!==null&&r>=_c?"eligible":"unsupported"},hi=(e,t,o)=>pi(e,t,o)==="eligible",gi=(e,t)=>{if(!t(e))return e;let o=2;for(;t(`${e}_${o}`);)o++;return`${e}_${o}`},mi=(e,t,o,r)=>{const s=[...Object.values(o),...Object.values(r)].find(a=>a.sourceName===e);return s?s.routedName:gi(`${e}${fi}`,a=>t.includes(a)||Object.hasOwn(o,a)||Object.hasOwn(r,a))},bi=(e,t)=>{const o=Object.values(t);if(o.length===0)return{results:e,routedExposedNames:{}};const r=(e==null?void 0:e.pcbs)??{},s=new Set([...Object.keys(r),...o.map(l=>l.routedName)]),a={};for(const l of o){if(!Object.hasOwn(r,l.routedName)){a[l.routedName]=l.routedName;continue}const m=gi(l.routedName,g=>s.has(g));s.add(m),a[l.routedName]=m}const c={};for(const[l,m]of Object.entries(r)){c[l]=m;for(const g of o)g.sourceName===l&&(c[a[g.routedName]]=g.pcb)}for(const l of o)Object.hasOwn(r,l.sourceName)||(c[a[l.routedName]]=l.pcb);const d={},f={};for(const l of o)d[l.sourceName]=l.dsn,f[l.sourceName]=l.ses;return{results:{...e,pcbs:c,pcbDsns:d,pcbSess:f},routedExposedNames:a}},Nr=e=>e.replace(/"(?:[^"\\]|\\.)*"|\((uuid|tstamp)\s+(?:"[^"]*"|[^\s()"]+)\s*\)|\((date)\s+"\d{4}-\d{2}-\d{2}"\s*\)/g,(t,o,r)=>o||r?`(${o??r})`:t),zr=new WeakMap,jc=(e,t)=>{const o=e.sourcePcb;if(t===o)return!0;const r=zr.get(e);if((r==null?void 0:r.current)===t&&r.source===o)return r.matches;const s=Nr(t)===Nr(o);return zr.set(e,{current:t,source:o,matches:s}),s},wi=(e,t,o)=>{if(t&&!Object.hasOwn(t,e.sourceName))return"orphaned";if(o!==e.settingsKey)return"stale";const r=t==null?void 0:t[e.sourceName];return r===void 0||jc(e,r)?"fresh":"stale"},Or=e=>`${e} has no connections left to route.`,Mr=e=>e===1?"1 connection is still unrouted":`${e} connections are still unrouted`,$c=(e,t)=>{const o=`Finish ${e.unrouted===1?"it":"them"} in KiCad.`;return e.stoppedBy==="time"?`Autorouting of ${e.sourceName} stopped after ${t} seconds and delivered the best partial result (${Mr(e.unrouted)}). ${o}`:`${e.routedName}.kicad_pcb is partially routed: ${Mr(e.unrouted)}. ${o}`},Sc={offline:"You appear to be offline, and the autorouter needs a connection the first time it runs.",reload:"If a new version of the app was released, reload the page and try again."},Cc=(e,t,o)=>{const r=o?` ${Sc[o]}`:"";return`Autorouting of ${e} failed: ${t.replace(/\.$/,"")}.${r} Your other outputs are unaffected.`},Rn="byConfig",yi=3e3,xi=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),Wr=e=>typeof e=="string"&&e.length>0&&e!=="__proto__",Ec=e=>xi(e)&&Wr(e.sourceName)&&Wr(e.routedName)&&typeof e.pcb=="string"&&typeof e.sourcePcb=="string"&&typeof e.dsn=="string"&&typeof e.ses=="string"&&typeof e.settingsKey=="string"&&(e.status==="complete"||e.status==="partial")&&(e.stoppedBy==="converged"||e.stoppedBy==="passes"||e.stoppedBy==="effort"||e.stoppedBy==="time")&&typeof e.unrouted=="number"&&Number.isSafeInteger(e.unrouted)&&e.unrouted>=0&&typeof e.durationMs=="number"&&Number.isFinite(e.durationMs)&&e.durationMs>=0,Rc=e=>{const t={};if(!xi(e))return t;for(const[o,r]of Object.entries(e))Ec(r)&&r.routedName===o&&(t[o]=r);return t},Jn=async(e,t,o=AbortSignal.timeout(yi))=>{try{return o.aborted?!1:await new Promise(r=>{const s=indexedDB.open("ergogen:routed-pcbs",1);let a=!1;const c=f=>{a||(a=!0,o.removeEventListener("abort",d),r(f))},d=()=>c(!1);o.addEventListener("abort",d,{once:!0}),s.addEventListener("blocked",d),s.onerror=d,s.onupgradeneeded=()=>s.result.createObjectStore(Rn),s.onsuccess=()=>{const f=s.result;try{if(a)return;const l=f.transaction(Rn,e);l.oncomplete=()=>c(!0),l.onabort=d,t(l.objectStore(Rn))}catch{d()}finally{f.close()}}})}catch{return!1}},Fr=new WeakMap,ki=()=>{try{if(typeof indexedDB!="object"||indexedDB===null)return null;let e=Fr.get(indexedDB);return e||(e=new Map,Fr.set(indexedDB,e)),e}catch{return null}},Ic=(e,t)=>t.aborted?Promise.resolve(!1):new Promise(o=>{let r=!1;const s=c=>{r||(r=!0,t.removeEventListener("abort",a),o(c))},a=()=>s(!1);t.addEventListener("abort",a,{once:!0}),Promise.all(e).then(()=>s(!0),()=>s(!0))}),_i=(e,t)=>{const o=ki();if(!o)return Jn("readwrite",t).then(()=>{});const r=o.get(e),a=(async()=>{r&&await r,await Jn("readwrite",t)})(),c=a.catch(()=>{});return o.set(e,c),c.finally(()=>{o.get(e)===c&&o.delete(e)}),a},vi=async e=>{const t=Object.create(null);if(!e.length)return t;const o=ki();if(!o)return{};const r=AbortSignal.timeout(yi),s=e.map(c=>o.get(c)).filter(c=>c!==void 0);return s.length&&!await Ic(s,r)?{}:await Jn("readonly",c=>{for(const d of e){const f=c.get(d);f.onsuccess=()=>{const l=Rc(f.result);Object.keys(l).length&&(t[d]=l)}}},r)?t:{}},Lc=async e=>(await vi([e]))[e]??{},Tr=async(e,t)=>{await _i(e,o=>o.put(t,e))},Ur=async e=>{await _i(e,t=>t.delete(e))},Ge={trackWidthMm:.15,clearanceMm:.2,viaDiameterMm:.56,viaDrillMm:.3,edgeClearanceMm:.2,holeClearanceMm:.2,minNeckWidthMm:.15,minTrackWidthMm:.1,minClearanceMm:.1,minViaDiameterMm:.25,minViaDrillMm:.15,extraRulesJson:"",maxPasses:200,timeLimitSeconds:300,seed:1},Pc=["trackWidthMm","clearanceMm","viaDiameterMm","viaDrillMm","edgeClearanceMm","holeClearanceMm","minNeckWidthMm","minTrackWidthMm","minClearanceMm","minViaDiameterMm","minViaDrillMm"],Ac={maxPasses:{min:1,max:2e3},timeLimitSeconds:{min:10,max:1800},seed:{min:0,max:Number.MAX_SAFE_INTEGER}},ft=e=>Math.round(e*1e3),ji=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),Dc=(e,t)=>typeof e=="number"&&Number.isFinite(ft(e))&&ft(e)>=1?e:Ge[t],In=(e,t)=>{if(typeof e!="number"||!Number.isFinite(e))return Ge[t];const{min:o,max:r}=Ac[t];return Math.min(r,Math.max(o,Math.round(e)))},en=e=>{const t=ji(e)?e:{},o=Object.fromEntries(Pc.map(r=>[r,Dc(t[r],r)]));return ft(o.viaDrillMm)>=ft(o.viaDiameterMm)&&(o.viaDiameterMm=Ge.viaDiameterMm,o.viaDrillMm=Ge.viaDrillMm),ft(o.minViaDrillMm)>=ft(o.minViaDiameterMm)&&(o.minViaDiameterMm=Ge.minViaDiameterMm,o.minViaDrillMm=Ge.minViaDrillMm),o.minNeckWidthMm=Math.min(o.minNeckWidthMm,o.trackWidthMm),{...o,extraRulesJson:typeof t.extraRulesJson=="string"?t.extraRulesJson:"",maxPasses:In(t.maxPasses,"maxPasses"),timeLimitSeconds:In(t.timeLimitSeconds,"timeLimitSeconds"),seed:In(t.seed,"seed")}},Nc=e=>{if(e.trim()==="")return{};let t;try{t=JSON.parse(e)}catch(o){return{error:`The advanced rules are not valid JSON: ${o instanceof Error?o.message:String(o)}`}}return ji(t)?{rules:t}:{error:"The advanced rules must be a JSON object."}},fo=e=>JSON.stringify(Object.fromEntries(Object.keys(Ge).map(t=>[t,e[t]]))),qn="ergogen:config",sn="ergogen:multi-config",Yn="LOCAL_STORAGE_CONFIG",Br=5e3,$i=e=>!e||!Array.isArray(e)?e:e.filter(t=>{if(!Array.isArray(t)||t.length!==3)return!0;const[o]=t;return!(o==="outline"&&!we("outlines")||o==="template"&&!we("templates"))}),zc=e=>{if(!e||!Array.isArray(e))return null;const t=e.some(a=>Array.isArray(a)&&a[0]==="outline"),o=e.some(a=>Array.isArray(a)&&a[0]==="template"),r=t&&!we("outlines"),s=o&&!we("templates");if(r||s){const a=[];return r&&a.push("outlines"),s&&a.push("templates"),`Custom ${a.join(" and ")} were skipped because the respective feature flags are disabled in settings.`}return null},Oc=e=>{if(!e||typeof e!="object")return null;const t=e;if(!t.pcbs||typeof t.pcbs!="object")return null;const o=t.pcbs;for(const r of Object.values(o))if(r&&typeof r=="object"&&(!r.template||r.template==="kicad5")){const s=r.footprints;if(s&&typeof s=="object"){for(const a of Object.values(s))if(a&&typeof a=="object"&&typeof a.what=="string"&&a.what.startsWith("ceoloide"))return'KiCad 5 is deprecated. Please add "template: kicad8" to your PCB definitions to avoid errors when opening PCB files with KiCad 8 or newer.'}}return null},Mc=(e,t)=>{if(e&&typeof e=="object"){const o=e;return o.points&&t?{...o,pcbs:void 0,cases:void 0}:o}return e},Xn=e=>{var t;return((t=e==null?void 0:e.getRealtimeConfigInput)==null?void 0:t.call(e))??(e==null?void 0:e.configInput)??""},Gr="Legacy Config",Wc="Legacy Config (older)",Ln=()=>({version:2,activeConfigId:null,configs:[]}),Fc=(e,t)=>{if(!e)return{container:Ln()};try{const o=JSON.parse(e);if(o&&typeof o.version=="number"){const r=(o.configs||[]).map(s=>({...s,createdAt:s.createdAt||t,updatedAt:s.updatedAt||t}));return{container:{...o,configs:r}}}}catch(o){return{container:Ln(),readError:o}}return{container:Ln()}},Kr=e=>{if(e===null)return"";let t;try{t=JSON.parse(e)}catch{return e}return typeof t=="string"?t:e},Pn=e=>e.trim()==="",Tc=(e,t,o)=>{const{container:r,readError:s}=Fc(e.multiConfig,t),a=Kr(e.legacyConfig),c=Kr(e.singleConfig),d=Pn(c)?a:c;if(Pn(d))return{container:r,stored:e,readError:s};const f=r.configs.some(h=>h.name===Gr),l=h=>f&&r.configs.some(L=>L.config===h),m=new Set(r.configs.map(h=>h.name)),g=(h,L)=>{let E=h;for(let P=2;m.has(E);P++)E=`${h} ${P}`;return m.add(E),{id:o(),name:E,config:L,createdAt:t,updatedAt:t}},b=[{name:Wc,text:a===d?"":a},{name:Gr,text:d}].filter(({text:h})=>!Pn(h)&&!l(h)).map(({name:h,text:L})=>g(h,L)),k={...e,legacyConfig:null,singleConfig:null};if(b.length===0)return{container:r,stored:k,readError:s};const _={version:2,activeConfigId:f?r.activeConfigId:b[b.length-1].id,configs:[...r.configs,...b]};return{container:_,stored:{...k,multiConfig:JSON.stringify(_)},readError:s}},at=(e,t)=>{if(typeof window>"u")return t;try{const o=localStorage.getItem(e);return o!==null?JSON.parse(o):t}catch{return t}},An=()=>({debug:at("ergogen:config:debug",!1),autoGen:at("ergogen:config:autoGen",!0),autoGen3D:at("ergogen:config:autoGen3D",!0),kicanvasPreview:at("ergogen:config:kicanvasPreview",!0),stlPreview:at("ergogen:config:stlPreview",!0),autorouting:at("ergogen:config:autorouting",!1),sendUsageMetrics:un()}),Si=u.createContext(null),Rt=()=>typeof window<"u"&&window.crypto&&window.crypto.randomUUID?window.crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,e=>{const t=Math.random()*16|0;return(e==="x"?t:t&3|8).toString(16)}),Dn=(e,t)=>{let o=0;for(const r of e){const s=r.name.match(t);if(s){const a=parseInt(s[1],10);!isNaN(a)&&a>o&&(o=a)}}return o+1},an="ergogen:deleted-config",po=e=>se(e instanceof Error?e:String(e),!1,"config_storage","CONFIG_STORAGE_FAILED"),Uc=e=>{try{const t=localStorage.getItem(an),o={version:1,configs:[]};if(t){const s=JSON.parse(t);s&&Array.isArray(s.configs)&&(o.configs=s.configs,s.version!==void 0&&(o.version=s.version))}const r={...e,deletedAt:new Date().toISOString()};o.configs.push(r),localStorage.setItem(an,JSON.stringify(o))}catch(t){po(t)}},Vr=()=>{try{const e=localStorage.getItem(an);if(!e)return;const t=JSON.parse(e);if(!t||!Array.isArray(t.configs))return;let o=t.configs;const r=Date.now(),s=90*24*60*60*1e3;o=o.filter(c=>{const d=new Date(c.deletedAt).getTime();return r-d<=s}),o.length>100&&(o.sort((c,d)=>{const f=new Date(c.updatedAt).getTime(),l=new Date(d.updatedAt).getTime();return f-l}),o=o.slice(o.length-100));const a={version:t.version||1,configs:o};localStorage.setItem(an,JSON.stringify(a))}catch(e){po(e)}},Hr=e=>{if(!e)return;let t="";if(typeof e=="string")t=e;else if(Array.isArray(e))t=e.join("");else return;return t=t.replace(/width="[^"]+"/,'width="284px"').replace(/height="[^"]+"/,'height="134px"'),t=t.replace(/<svg/,'<svg style="background-color: rgb(51,51,51);"'),t=t.replaceAll(/stroke="#000"/g,'stroke="#AAA"'),t=t.replaceAll(/stroke:#000/g,"stroke:#AAA"),t},Ce=(e,t,o=2)=>{if(typeof window>"u")return;const r={version:o,activeConfigId:t,configs:e};localStorage.setItem(sn,JSON.stringify(r))},Bc=()=>{if(typeof window>"u")return{version:2,activeConfigId:null,configs:[]};const e={multiConfig:localStorage.getItem(sn),legacyConfig:localStorage.getItem(Yn),singleConfig:localStorage.getItem(qn)},t=Tc(e,new Date().toISOString(),Rt);t.readError&&po(t.readError);const o=[[sn,"multiConfig"],[Yn,"legacyConfig"],[qn,"singleConfig"]];for(const[r,s]of o){const a=t.stored[s];a!==e[s]&&(a===null?localStorage.removeItem(r):localStorage.setItem(r,a))}return t.container},Gc=({initialInjectionInput:e,hashError:t,autorouterFactory:o=ui,children:r})=>{const[s]=u.useState(()=>{if(typeof window>"u")return!1;const w=localStorage.getItem(Yn),v=localStorage.getItem(qn);return!!(w||v)}),[a]=u.useState(()=>{if(typeof window>"u")return 2;const w=localStorage.getItem(sn);if(w)try{const v=JSON.parse(w);if(v&&typeof v.version=="number")return v.version}catch(v){console.warn("Failed to parse loaded version:",v)}return 1}),[c]=u.useState(()=>Bc()),[d,f]=u.useState(()=>c.configs),[l,m]=u.useState(()=>c.activeConfigId),[g,b]=u.useState(!1),[k,_]=u.useState(null),[h,L]=u.useState(()=>{if(c.activeConfigId){const w=c.configs.find(v=>v.id===c.activeConfigId);return w?w.config:""}return""}),E=u.useRef(d),P=u.useRef(l),I=u.useRef(g),j=u.useRef(k),O=u.useRef(h),[M,z]=u.useState(0),C=u.useRef(0),F=u.useCallback(()=>{C.current+=1,z(C.current)},[]),N=u.useCallback(()=>C.current,[]);u.useEffect(()=>{E.current=d},[d]),u.useEffect(()=>{P.current=l,I.current=g},[l,g]),u.useEffect(()=>{j.current=k},[k]),u.useEffect(()=>{O.current=h},[h]);const x=u.useRef(h);u.useEffect(()=>{x.current=h},[h]);const y=u.useCallback(w=>{x.current=w},[]),D=u.useCallback(()=>x.current,[]),T=u.useRef(void 0),R=u.useRef(null),A=u.useRef(null),U=u.useCallback(()=>{A.current&&(clearTimeout(A.current.timeoutId),A.current=null)},[]),K=u.useCallback(()=>{const w=A.current;w&&(U(),G(w.name,w.payload))},[U]),re=u.useCallback(()=>{if(K(),R.current){const{timeoutId:w,payload:v,configId:S}=R.current;clearTimeout(w),G("keyboard_generated",v),T.current=S,R.current=null}},[K]),ne=u.useCallback(()=>{T.current=void 0,K(),R.current&&(clearTimeout(R.current.timeoutId),R.current=null)},[K]),[H,W]=jr("ergogen:injection",e),[ee,X]=u.useState(null),[oe,ue]=u.useState(null),[ye,_e]=u.useState(null),[$e,De]=u.useState(null),[Ne,tt]=u.useState(null),Wt=u.useRef(Ne);Wt.current=Ne;const[Ft,nt]=u.useState(0),Re=u.useRef(fc()),Tt=u.useRef(null),[$,Z]=u.useState({}),q=u.useRef($),[ae,le]=u.useState({}),te=u.useRef(ae),[Ie,mn]=u.useState({}),Ut=u.useRef(null),gt=u.useRef([]),ot=u.useRef(new Map),Bt=u.useRef(!1),qe=u.useRef(0),mt=u.useRef(null),rt=u.useCallback(()=>{qe.current+=1,mt.current=null,gt.current=[],Bt.current=!1;for(const w of ot.current.values())w.abort();ot.current.clear(),q.current={},Z({}),te.current={},le({}),mn({})},[]),ze=u.useCallback(()=>{var w;(w=Tt.current)==null||w.cancel(),Dr(Re.current),tt(null),me(!1),ve(!1),rt()},[rt]),[ce,bo]=jr("ergogen:settings",An()),Me=(ce==null?void 0:ce.debug)??!1,We=(ce==null?void 0:ce.autoGen)??!0,Fe=(ce==null?void 0:ce.autoGen3D)??!0,bt=(ce==null?void 0:ce.kicanvasPreview)??!0,Ye=(ce==null?void 0:ce.stlPreview)??!0,wo=u.useRef(Ye);wo.current=Ye;const[Ke,Ji]=u.useState(un),Ve=u.useRef(ce);Ve.current=ce;const yo=u.useRef(We);yo.current=We;const bn=u.useRef(Ke);bn.current=Ke;const fe=u.useCallback(w=>{const v=Ve.current||An(),S=w(v);Ve.current=S,bo(S)},[bo]),xo=u.useCallback(w=>{fe(v=>{const S=typeof w=="function"?w(v.debug):w;return{...v,debug:S}})},[fe]),ko=u.useCallback(w=>{fe(v=>{const S=typeof w=="function"?w(v.autoGen):w;return{...v,autoGen:S}})},[fe]),_o=u.useCallback(w=>{fe(v=>{const S=typeof w=="function"?w(v.autoGen3D):w;return{...v,autoGen3D:S}})},[fe]),vo=u.useCallback(w=>{fe(v=>{const S=typeof w=="function"?w(v.kicanvasPreview):w;return{...v,kicanvasPreview:S}})},[fe]),jo=u.useCallback(w=>{fe(v=>{const S=typeof w=="function"?w(v.stlPreview):w;return{...v,stlPreview:S}})},[fe]),Xe=(ce==null?void 0:ce.autorouting)??!1,$o=ce==null?void 0:ce.autoroutingSettings,So=u.useMemo(()=>en($o),[$o]),Co=qe.current;u.useEffect(()=>{if(!Xe||g||!l)return;const w=q.current;if(Object.keys(w).length)return;const v=Lc(l).then(S=>{Co!==qe.current||l!==P.current||w!==q.current||!Object.keys(S).length||(q.current=S,Z(S))});return mt.current=v,()=>{mt.current=null}},[l,Xe,g,Co]);const Gt=u.useCallback(w=>{q.current=w,Z(w);const v=P.current;!v||I.current||(Object.keys(w).length?Tr(v,w):Ur(v))},[]),Eo=u.useCallback(w=>{const v=Ve.current||An(),S=typeof w=="function"?w(v.autorouting??!1):w;fe(B=>({...B,autorouting:S})),S||rt()},[fe,rt]),Ro=u.useCallback(w=>{fe(v=>({...v,autoroutingSettings:en(w)}))},[fe]),Io=u.useCallback(()=>{fe(w=>({...w,autoroutingSettings:{...Ge}}))},[fe]),Te=u.useCallback((w,v)=>{mn(S=>{if(v!==null)return{...S,[w]:v};if(!Object.hasOwn(S,w))return S;const{[w]:B,...J}=S;return J})},[]),wn=u.useCallback((w,v)=>{const S=te.current[w];S&&(te.current={...te.current,[w]:{...S,...v}},le(te.current))},[]),wt=u.useCallback(w=>{if(!Object.hasOwn(te.current,w))return;const{[w]:v,...S}=te.current;te.current=S,le(S)},[]),Lo=u.useCallback(async(w,v)=>{const{sourceName:S,routedName:B}=w,J=new AbortController;ot.current.set(B,J),wn(B,{state:"routing"});const Q=()=>v===qe.current&&!J.signal.aborted;try{Ut.current??(Ut.current=o());const V=await Ut.current.routePcb(w.sourcePcb,{settings:w.settings,signal:J.signal,onProgress:({phase:Y,pass:pe,conflicts:xe,netsRouted:Ee,netsTotal:it})=>{const Be={phase:Y,pass:pe,conflicts:xe,netsRouted:Ee,netsTotal:it},he=te.current[B],Pe=Object.keys(Be).some(be=>(he==null?void 0:he[be])!==Be[be]);Q()&&Pe&&wn(B,Be)}});if(mt.current&&await mt.current,!Q())return;if(wt(B),V.pcb===w.sourcePcb){Te(S,Or(S));return}const ie={sourceName:S,routedName:B,pcb:V.pcb,dsn:V.dsn,ses:V.ses,sourcePcb:w.sourcePcb,settingsKey:w.settingsKey,status:V.status,unrouted:V.unrouted,stoppedBy:V.stoppedBy,durationMs:V.durationMs},ge={};for(const[Y,pe]of Object.entries(q.current))pe.sourceName!==S&&(ge[Y]=pe);ge[B]=ie,Gt(ge),G("autorouting_completed",{duration_ms:Math.round(V.durationMs),status:V.status,nets_total:V.netsTotal,unrouted:V.unrouted,stopped_by:V.stoppedBy}),Te(S,V.status==="partial"?$c(ie,w.settings.timeLimitSeconds):null)}catch(V){if(!Q())return;wt(B);const ie=V instanceof Ae?V.reason:"unknown";if(G("autorouting_failed",{reason:ie}),ie==="no_nets"){Te(S,Or(S));return}const ge=V instanceof Error?V.message:String(V);se(ge,!1,"autorouter",di(V));const pe=typeof navigator<"u"&&navigator.onLine===!1?"offline":"reload";Te(S,Cc(S,ge,ie==="worker_crash"?pe:void 0))}finally{ot.current.get(B)===J&&ot.current.delete(B)}},[o,wn,wt,Te,Gt]),Po=u.useCallback(async()=>{if(Bt.current)return;Bt.current=!0;const w=qe.current;for(;w===qe.current;){const v=gt.current.shift();if(v===void 0)break;const S=te.current[v];S&&await Lo(S,w)}w===qe.current&&(Bt.current=!1)},[Lo]),Ao=u.useCallback(w=>{var V,ie,ge;if(!(((V=Ve.current)==null?void 0:V.autorouting)??!1))return;const v=(ie=Wt.current)==null?void 0:ie.pcbs,S=v==null?void 0:v[w];if(typeof S!="string"||!hi(w,q.current,S))return;const B=te.current;if(Object.values(B).some(Y=>Y.sourceName===w))return;const J=en((ge=Ve.current)==null?void 0:ge.autoroutingSettings),Q=mi(w,Object.keys(v??{}),q.current,B);Te(w,null),te.current={...B,[Q]:{sourceName:w,routedName:Q,sourcePcb:S,settings:J,settingsKey:fo(J),state:"queued"}},le(te.current),gt.current.push(Q),Po()},[Po,Te]),Do=u.useCallback(w=>{var v,S;(((v=Ve.current)==null?void 0:v.autorouting)??!1)&&(gt.current=gt.current.filter(B=>B!==w),(S=ot.current.get(w))==null||S.abort(),wt(w))},[wt]),No=u.useCallback(w=>{var B;if(!(((B=Ve.current)==null?void 0:B.autorouting)??!1)||!Object.hasOwn(q.current,w))return;const{[w]:v,...S}=q.current;Gt(S),Te(v.sourceName,null)},[Gt,Te]),zo=u.useCallback(()=>mn({}),[]),{results:Oo,routedExposedNames:Mo}=u.useMemo(()=>bi(Ne,$),[Ne,$]),Wo=Object.keys(ae).length>0,Fo=Object.values(Ie).join(`
`)||null,yt=u.useCallback((w,v,S)=>{if(U(),S||!yo.current){G(w,v);return}const B=setTimeout(()=>{A.current=null,G(w,v)},Br);A.current={name:w,payload:v,timeoutId:B}},[U]),To=u.useCallback(w=>{const v=typeof w=="function"?w(bn.current):w;bn.current=v,Sa(v),Ji(v),fe(S=>({...S,sendUsageMetrics:v}))},[fe]);u.useEffect(()=>{Xs()},[Ke]);const[He,Uo]=u.useState(!1),[Bo,qi]=u.useState(!1),[Go,Ko]=u.useState(!1),[Vo,Ho]=u.useState(!0),[Jo,qo]=u.useState(!0),[Yo,me]=u.useState(!1),[Xo,xt]=u.useState(!1),Se=u.useRef(null),Le=u.useRef(null),yn=u.useRef(!1),[Zo,ve]=u.useState(!1),Qo=u.useRef(!0),xn=u.useRef(null);u.useEffect(()=>{Vr()},[]),u.useEffect(()=>{t&&X(t)},[t]);const kn=u.useRef(null),Yi=u.useCallback(w=>{kn.current=w,X(w)},[]),er=u.useCallback(()=>{kn.current=null,X(null)},[]),tr=u.useCallback(()=>ue(null),[]),nr=u.useCallback(()=>_e(null),[]),or=u.useCallback(()=>De(null),[]),rr=u.useCallback(w=>{const v=w.data;bc(Re.current,v.configVersion)&&(v.type==="error"?(se(v.error||"Unknown worker error",!1,"jscad_worker","STL_CONVERSION_FAILED"),ve(!1),me(!1)):v.type==="success"&&v.results&&(tt(v.results),nt(S=>S+1),ve(!1),me(!1)))},[]),sr=u.useRef(rr);sr.current=rr;const Kt=u.useCallback(()=>{Le.current&&(Le.current.terminate(),Le.current=null);const w=Vs();return w?(yn.current=!1,w.onmessage=v=>sr.current(v),w.onerror=v=>{w.terminate(),Le.current===w&&(Le.current=null),yn.current=!0,ve(!1),me(!1),se(v.message||"Worker crash",!1,"jscad_worker","STL_WORKER_FAILED")},Le.current=w):se("The browser cannot start a worker",!1,"jscad_worker","STL_WORKER_FAILED"),w},[]),ir=u.useCallback(w=>{var B,J,Q,V,ie,ge;const v=w.data,S=mc(Re.current,v);if(S.kind==="background-preview"){const Y=S.configId;if(v.type==="success"&&v.results){const pe=v.results,xe=((J=(B=pe.outlines)==null?void 0:B.preview)==null?void 0:J.svg)||((Q=pe.demo)==null?void 0:Q.svg),Ee=Hr(xe);Ee&&f(it=>{const Be=it.map(he=>he.id===Y?{...he,previewSvg:Ee}:he);return Ce(Be,P.current,2),Be})}else v.type==="error"&&console.warn(`Background generation failed for config ${Y}:`,v.error);return}if(S.kind!=="stale"){if(S.kind==="active-error"){const Y=v.type==="error"&&v.error||"Unknown worker error",pe=v.type==="error"?v.code:"UNCLASSIFIED";se(Y,!1,"ergogen_worker",pe),X(Y),me(!1),ve(!1),yt("generation_failed",{error_code:pe,error_kind:Dt[pe].kind,stored_configs_count:E.current.length,trigger:S.isManual?"manual":"auto"},S.isManual);return}if(S.kind==="active-success")if(v.type==="success"&&v.warnings&&v.warnings.length>0&&ue(Y=>(Y?Y+`
`:"")+v.warnings.join(`
`)),v.type==="success"&&v.results){const Y=v.results,pe=xn.current?performance.now()-xn.current:0;yt("generation_completed",{duration_ms:Math.round(pe),points_count:Y.points?Object.keys(Y.points).length:0,pcbs_count:Y.pcbs?Object.keys(Y.pcbs).length:0,cases_count:Y.cases?Object.keys(Y.cases).length:0,has_outlines:!!Y.outlines,stored_configs_count:E.current.length,trigger:S.isManual?"manual":"auto"},S.isManual);try{const he=je.dump(Y.canonical||{}),Pe=je.dump(Y.points||{}),be=za(he,Pe,Math.round(pe),T.current);if(be.config_id!==T.current){R.current&&clearTimeout(R.current.timeoutId);const ea=setTimeout(()=>{G("keyboard_generated",be),T.current=be.config_id,R.current=null},Br);R.current={timeoutId:ea,payload:be,configId:be.config_id}}}catch(he){console.error("Failed to generate keyboard configuration analytics:",he)}const xe=((ie=(V=Y.outlines)==null?void 0:V.preview)==null?void 0:ie.svg)||((ge=Y.demo)==null?void 0:ge.svg),Ee=Hr(xe),it=S.targetConfigId;Ee&&it&&f(he=>{const Pe=he.map(be=>be.id===it?{...be,previewSvg:Ee}:be);return Ce(Pe,P.current,2),Pe});let Be=!1;if(wo.current&&Y.cases&&Object.keys(Y.cases).length>0){for(const Pe of Object.keys(Y.cases)){const be=Y.cases[Pe];be!=null&&be.jscad&&(Y.cases[Pe].stl=void 0)}const he=Le.current??(yn.current?Kt():null);if(he){Be=!0,ve(!0);const Pe={type:"batch_jscad_to_stl",results:Y,configVersion:S.version};he.postMessage(Pe)}}tt(Y),nt(he=>he+1),Be||(ve(!1),me(!1))}else ve(!1),me(!1);else me(!1),ve(!1)}},[yt,Kt]),ar=u.useRef(ir);ar.current=ir;const st=u.useCallback(()=>{Se.current&&(Se.current.terminate(),Se.current=null,xt(!1));const w=ao();return w?(w.onmessage=v=>ar.current(v),w.onerror=v=>{w.terminate(),Se.current===w&&(Se.current=null,xt(!1));const S=v.message||"Ergogen worker error";En(Re.current),X(S),me(!1),ve(!1),se(v.message||"Worker crash",!1,"ergogen_worker","GENERATION_WORKER_FAILED")},Se.current=w,xt(!0)):(xt(!1),se("The browser cannot start a worker",!1,"ergogen_worker","GENERATION_WORKER_FAILED")),w},[]);u.useEffect(()=>(Se.current||st(),Le.current||Kt(),()=>{Se.current&&(Se.current.terminate(),Se.current=null,xt(!1)),Le.current&&(Le.current.terminate(),Le.current=null),rt()}),[st,Kt,rt]),u.useEffect(()=>{const w=()=>{document.visibilityState==="hidden"&&re()};return window.addEventListener("visibilitychange",w),window.addEventListener("pagehide",re),()=>{window.removeEventListener("visibilitychange",w),window.removeEventListener("pagehide",re),re()}},[re]);const _n=u.useRef({debug:Me,autoGen:We,autoGen3D:Fe,kicanvasPreview:bt,stlPreview:Ye,autorouting:Xe,sendUsageMetrics:Ke});u.useEffect(()=>{const w={debug:Me,autoGen:We,autoGen3D:Fe,kicanvasPreview:bt,stlPreview:Ye,autorouting:Xe,sendUsageMetrics:Ke},{sendUsageMetrics:v,...S}=w;if(Qo.current)Qo.current=!1,_n.current=w,G("settings_loaded",{...S});else{const B=_n.current,J=Object.keys(w).find(Q=>w[Q]!==B[Q]);_n.current=w,G("setting_changed",{...J?{setting_name:J,setting_value:w[J]}:{},...S})}},[Me,We,Fe,bt,Ye,Xe,Ke]);const cr=u.useCallback(w=>{let v="UNKNOWN",S=null;try{S=JSON.parse(w),v="json"}catch{}try{S=je.load(w),v="yaml"}catch{}return[v,S]},[]),Vt=u.useCallback(async(w,v,S={pointsonly:!0})=>{const B=w===void 0||w===O.current?x.current??O.current:w;if(!B)return;const J=$i(v),Q=Ar(B,J,!!S.pointsonly,Me),V=S.pointsonly?Ar(B,J,!1,Me):void 0;if(hc(Re.current,Q,S.skipIfCurrent,V))return;const[,ie]=cr(B);X(xe=>xe===kn.current?xe:null),ue(null),_e(null),ve(!1),me(!0),xn.current=performance.now();const ge=Oc(ie);ge&&ue(ge);const Y=zc(v);Y&&_e(Y);const pe=Mc(ie,S.pointsonly)||B;try{const xe=Se.current??st();if(!xe){En(Re.current),me(!1),ve(!1),X("Worker not available for processing request.");return}const Ee=gc(Re.current,{requestKey:Q,targetConfigId:I.current?null:P.current,isManual:!!S.isManual});xe.postMessage({type:"generate",inputConfig:pe,injectionInput:J,requestId:Ee.requestId,options:{debug:Me,svg:!0}})}catch(xe){En(Re.current),me(!1),ve(!1);const Ee=typeof xe=="string"?xe:String(xe);X(Ee),se(Ee,!1,"ergogen_worker"),yt("generation_failed",{error_code:"UNCLASSIFIED",error_kind:Dt.UNCLASSIFIED.kind,stored_configs_count:E.current.length,trigger:S.isManual?"manual":"auto"},!!S.isManual);return}},[cr,X,ue,_e,me,Me,yt,st]),Ue=u.useMemo(()=>Os((w,v,S={pointsonly:!0})=>{if(Se.current)return Vt(w,v,{...S,skipIfCurrent:!0})},300),[Vt]);Tt.current=Ue;const Ze=u.useCallback(async(w,v,S={pointsonly:!0})=>{Ue.cancel(),await Vt(w,v,S)},[Ue,Vt]),Ht=u.useCallback(w=>{const S=`Shared Config ${Dn(E.current,/^Shared\s+Config\s+(\d+)$/)}`,B=Rt(),J=new Date().toISOString(),Q={id:B,name:S,config:w,createdAt:J,updatedAt:J},V=[...E.current,Q];f(V),E.current=V,m(B),P.current=B,I.current=!1,j.current=null,O.current=w,x.current=w,b(!1),_(null),Ce(V,B),Object.keys(q.current).length&&Tr(B,q.current)},[]),Jt=u.useCallback(w=>{const v=O.current,S=typeof w=="function"?w(v):w;if(S!==v)if(O.current=S,x.current=S,L(S),I.current)S!==j.current&&Ht(S||"");else{const B=P.current;if(B){const J=E.current.map(Q=>Q.id===B?{...Q,config:S||"",updatedAt:new Date().toISOString()}:Q);E.current=J,f(J),Ce(J,B)}else{const Q=`Untitled ${Dn(E.current,/^Untitled\s+(\d+)$/)}`,V=Rt(),ie=new Date().toISOString(),ge={id:V,name:Q,config:S||"",createdAt:ie,updatedAt:ie},Y=[...E.current,ge];E.current=Y,P.current=V,f(Y),m(V),Ce(Y,V)}}},[Ht]),lr=u.useCallback(w=>{if(ne(),ze(),w===null)F(),m(null),P.current=null,I.current=!1,j.current=null,b(!1),_(null),L(""),O.current="",x.current="",Ce(E.current,null);else{const v=E.current.find(S=>S.id===w);v&&(F(),m(w),P.current=w,I.current=!1,j.current=null,b(!1),_(null),L(v.config),O.current=v.config,x.current=v.config,Ce(E.current,w),G("config_selected",{stored_configs_count:E.current.length}))}},[ne,ze,F]),dr=u.useCallback((w,v)=>{F(),ne(),ze();const S=Dn(E.current,/^Untitled\s+(\d+)$/),B=v||`Untitled ${S}`,J=Rt(),Q=new Date().toISOString(),V={id:J,name:B,config:w,createdAt:Q,updatedAt:Q},ie=[...E.current,V];return f(ie),m(J),b(!1),_(null),L(w),G("config_created",{stored_configs_count:ie.length}),E.current=ie,P.current=J,I.current=!1,j.current=null,O.current=w,x.current=w,Ce(ie,J),J},[ne,ze,F]),ur=u.useCallback((w,v)=>{const S=v.trim();if(!S)return X("Configuration name cannot be empty"),!1;const B=E.current.find(V=>V.id===w);if(!B)return!1;if(B.name===S)return!0;if(E.current.some(V=>V.id!==w&&V.name.trim().toLowerCase()===S.toLowerCase()))return X(`A configuration named "${S}" already exists.`),!1;const Q=E.current.map(V=>V.id===w?{...V,name:S,updatedAt:new Date().toISOString()}:V);return f(Q),E.current=Q,Ce(Q,P.current),G("config_renamed",{stored_configs_count:Q.length}),!0},[X]),fr=u.useCallback(w=>{ne(),ze();const v=E.current.find(S=>S.id===w);if(v){F();const S=Rt(),B=new Date().toISOString(),J={id:S,name:`${v.name} (Copy)`,config:v.config,createdAt:B,updatedAt:B},Q=[...E.current,J];f(Q),m(S),b(!1),_(null),L(v.config),E.current=Q,P.current=S,I.current=!1,j.current=null,O.current=v.config,x.current=v.config,Ce(Q,S),G("config_duplicated",{stored_configs_count:Q.length})}},[ne,ze,F]),pr=u.useCallback(w=>{const v=I.current;v||ne();const S=P.current,B=E.current.find(ie=>ie.id===w),J=E.current.filter(ie=>ie.id!==w);f(J),E.current=J;const Q=S===w;J.length===0||Q?(m(null),P.current=null,v||(F(),ze(),L(""),O.current="",x.current=""),Ce(J,null)):Ce(J,S),B&&(Uc(B),Ur(w)),G("config_deleted",{stored_configs_count:J.length})},[ne,ze,F]),hr=u.useCallback(w=>{F(),ne(),ze(),I.current=!0,j.current=w,O.current=w,x.current=w,b(!0),_(w),L(w)},[ne,ze,F]),gr=u.useCallback(()=>{I.current&&Ht(O.current||"")},[Ht]),mr=u.useCallback(()=>{Vr()},[]),br=u.useMemo(()=>{if(g)return"Shared Config";if(l){const w=d.find(v=>v.id===l);return w?w.name:""}return""},[g,l,d]),Xi=u.useMemo(()=>({setInjectionInput:W,setConfigInput:Jt,generateNow:Ze,getCurrentInjections:()=>H||[],setError:X}),[H,Ze,W,Jt,X]),{currentConflict:wr,processInjectionsWithConflictResolution:Zi,handleConflictResolution:yr,handleConflictCancel:xr}=fn(Xi),{isLoading:kr}=uc({processInjectionsWithConflictResolution:Zi,setError:X,showAddressError:Yi}),_r=u.useRef(null);u.useEffect(()=>{if(t||kr)return;const w=new URLSearchParams(window.location.search);!ci(w)&&h&&(_r.current=P.current,Ze(h,H,{pointsonly:!1}))},[kr]);const vr=u.useRef(He);u.useEffect(()=>{vr.current&&!He&&(Dr(Re.current),me(!1),ve(!1),st(),h&&Ze(h,H,{pointsonly:!Fe})),vr.current=He},[He,h,H,Fe,Ze,st]),u.useEffect(()=>(localStorage.setItem("ergogen:injection",JSON.stringify(H)),We&&!He?Ue(h,H,{pointsonly:!Fe}):Ue.cancel(),()=>{Ue.cancel()}),[h,H,We,Fe,He,Ue]),u.useEffect(()=>{Xo&&(a===1||s)&&(console.log("Version 1 or legacy configuration detected on load. Triggering background preview generation for all configs missing a preview SVG..."),Ce(E.current,P.current,2),E.current.forEach(w=>{var v;!w.previewSvg&&w.id!==_r.current&&(console.log(`Triggering background preview generation for: ${w.name}`),(v=Se.current)==null||v.postMessage({type:"generate",inputConfig:w.config,requestId:`background-preview-${w.id}`,options:{debug:!0,svg:!0}}))}))},[Xo,a,s]);const Qi=u.useMemo(()=>({configInput:h,getRealtimeConfigInput:D,updateRealtimeConfigInput:y,setConfigInput:Jt,configs:d,activeConfigId:l,activeConfigName:br,isPreview:g,documentVersion:M,getDocumentVersion:N,selectConfig:lr,createNewConfig:dr,renameConfig:ur,duplicateConfig:fr,deleteConfig:pr,loadPreview:hr,savePreviewConfig:gr,pruneDeletedConfigs:mr,injectionInput:H,setInjectionInput:W,processInput:Ue,generateNow:Ze,error:ee,setError:X,clearError:er,deprecationWarning:oe,clearWarning:tr,skippedWarning:ye,clearSkippedWarning:nr,info:$e,setInfo:De,clearInfo:or,results:Oo,hasRawResults:Ne!==null,resultsVersion:Ft,setResultsVersion:nt,showSettings:He,setShowSettings:Uo,isBulkDownloadOpen:Bo,setIsBulkDownloadOpen:qi,showSideNav:Go,setShowSideNav:Ko,showConfig:Vo,setShowConfig:Ho,showDownloads:Jo,setShowDownloads:qo,debug:Me,setDebug:xo,autoGen:We,setAutoGen:ko,autoGen3D:Fe,setAutoGen3D:_o,kicanvasPreview:bt,setKicanvasPreview:vo,stlPreview:Ye,setStlPreview:jo,autorouting:Xe,setAutorouting:Eo,autoroutingSettings:So,setAutoroutingSettings:Ro,resetAutoroutingSettings:Io,routedPcbs:$,routedExposedNames:Mo,routingJobs:ae,routingNotices:Ie,routingWarning:Fo,clearRoutingWarning:zo,isRouting:Wo,startAutoroute:Ao,cancelAutoroute:Do,deleteRoutedPcb:No,sendUsageMetrics:Ke,setSendUsageMetrics:To,isGenerating:Yo,setIsGenerating:me,isJscadConverting:Zo,currentConflict:wr,handleConflictResolution:yr,handleConflictCancel:xr}),[h,D,y,Jt,d,l,br,g,M,N,lr,dr,ur,fr,pr,Bo,hr,gr,mr,H,W,Ue,Ze,ee,X,er,oe,tr,ye,nr,$e,De,or,Oo,Ne,Ft,nt,He,Uo,Go,Ko,Vo,Ho,Jo,qo,Me,xo,We,ko,Fe,_o,bt,vo,Ye,jo,Xe,Eo,So,Ro,Io,$,Mo,ae,Ie,Fo,zo,Wo,Ao,Do,No,Ke,To,Yo,me,Zo,wr,yr,xr]);return n.jsx(Si.Provider,{value:Qi,children:r})},Oe=()=>u.useContext(Si),Kc=({className:e,options:t,"data-testid":o,"aria-label":r})=>{const s=Oe(),a=u.useRef(null),c={configInput:void 0,setConfigInput:j=>{},updateRealtimeConfigInput:j=>{},injectionInput:void 0,generateNow:async()=>{},activeConfigId:null,isPreview:!1,documentVersion:0,getDocumentVersion:()=>0},{configInput:d,updateRealtimeConfigInput:f,setConfigInput:l,injectionInput:m,generateNow:g,activeConfigId:b,isPreview:k,documentVersion:_=0,getDocumentVersion:h=()=>_}=s??c,L=u.useRef({updateRealtimeConfigInput:f,setConfigInput:l,injectionInput:m,generateNow:g,getDocumentVersion:h});L.current={updateRealtimeConfigInput:f,setConfigInput:l,injectionInput:m,generateNow:g,getDocumentVersion:h};const E=u.useRef(Os((j,O)=>{L.current.getDocumentVersion()===O&&L.current.setConfigInput(j)},500)).current;u.useEffect(()=>()=>{E.cancel()},[E,b,k,_]),u.useEffect(()=>{if(a.current){if(a.current.hasTextFocus())return;const j=a.current.getValue();d!==void 0&&d!==j&&a.current.setValue(d)}},[d]);const P=u.useCallback(j=>{if(j===void 0)return;const O=L.current.getDocumentVersion();f(j),E(j,O)},[E,f]),I=(j,O)=>{a.current=j,j.onDidBlurEditorText(()=>{E.flush()}),j.addAction({id:"generate-config",label:"Generate",keybindings:[O.KeyMod.CtrlCmd|O.KeyCode.Enter],run:()=>{const{updateRealtimeConfigInput:M,setConfigInput:z,injectionInput:C,generateNow:F}=L.current,N=j.getValue();E.cancel(),M(N),z(N),G("shortcut_used",{action:"generate"}),F(N,C,{pointsonly:!1,isManual:!0})}})};return s?n.jsx("div",{className:e,"data-testid":o,"aria-label":r,children:n.jsx(Ms,{height:"100%",defaultLanguage:"yaml",language:"yaml",onChange:P,onMount:I,defaultValue:d,theme:"ergogen-theme",options:t||void 0},`${k?"preview":b||"preview"}-${_}`)}):null},Vc=e=>/^\s*</.test(e),Hc=`const svg = require('../svg');

module.exports = svg.outline([
    ""  // Add your SVG path(s) here
]);`,ho=(e,t)=>e==="outline"&&Vc(t)?".svg":".js",Jc=({className:e,options:t,injection:o,setInjection:r,"data-testid":s,"aria-label":a})=>{const c=Oe(),d=async l=>{if(!l)return null;const m={...o,content:l};r(m)};if(!c)return null;const f=ho(o.type,o.content)===".svg"?"xml":"javascript";return n.jsx(qc,{className:e,"data-testid":s,"aria-label":a,children:n.jsx(Ms,{height:"100%",language:f,onChange:d,value:o.content,theme:"ergogen-theme",options:t||void 0})})},qc=p.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  margin-left: 0.5rem;
`,i={colors:{accent:"#28a745",accentDark:"#1e8e1e",accentDarker:"#1e7e34",accentSecondary:"#239923",background:"#222222",backgroundLight:"#2a2a2a",backgroundLighter:"#333333",border:"#3f3f3f",text:"#ffffff",textDark:"#ccc",textDarker:"#aaa",textDarkest:"#666",error:"#ff6d6d",errorDark:"#a31111",warning:"hsl(45, 100%, 90%)",warningDark:"hsl(32, 79%, 40%)",warningIcon:"hsl(45, 100%, 55%)",info:"hsl(206, 94%, 92%)",infoDark:"hsl(206, 100%, 30%)",success:"hsl(120, 73%, 92%)",successDark:"hsl(120, 50%, 35%)",white:"#fff",buttonHover:"#3f3f3f",badgeFootprint:"#007bff",badgeOutline:"#e83e8c",badgeTemplate:"#fd7e14",resizeHandleTint:"#e6e1ff"},fonts:{body:"'Roboto', sans-serif",code:"source-code-pro, Menlo, Monaco, Consolas, 'Courier New', monospace"},fontSizes:{xs:"0.4rem",sm:"0.8rem",base:"1rem",lg:"1.2rem",iconMedium:"16px",iconLarge:"24px",bodySmall:"13px",h1:"2.5rem",h2:"2rem",h3:"1.5rem"},fontWeights:{regular:400,semiBold:600,bold:700},spacing:{buttonGap:"10px"},buttonSizes:{large:{padding:"1rem 2rem",fontSize:"1rem"},medium:{padding:"0.7rem 1.4rem",fontSize:"1rem"},small:{padding:"8px 12px",fontSize:"0.8rem"},icon:{padding:"8px 12px",fontSize:"0.4rem"}}},Ci=260,tn=8,Jr=6,Yc=p.button`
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
`,Xc=p.div`
  position: fixed;
  z-index: 1100;
  width: min(${Ci}px, 100vw - ${2*tn}px);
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
`,Zc=e=>{const t=Math.min(Ci,window.innerWidth-2*tn),o=e.left+e.width/2-t/2,r=Math.max(tn,Math.min(o,window.innerWidth-t-tn));return e.top>window.innerHeight/2?{left:r,bottom:window.innerHeight-e.top+Jr}:{left:r,top:e.bottom+Jr}},Qc=({label:e,icon:t,color:o,children:r})=>{const[s,a]=u.useState(null),c=u.useRef(null),d=u.useRef(null),f=u.useRef(null),l=u.useId(),m=s!==null,g=()=>{c.current&&a(Zc(c.current.getBoundingClientRect()))},b=()=>a(null);oa(c,_=>{var h;(h=d.current)!=null&&h.contains(_.target)||b()}),ra("Escape",()=>a(null)),$r("scroll",m?b:null,window,{capture:!0}),$r("resize",m?b:null,window);const k=()=>{const _=f.current;if(f.current=null,(_==null?void 0:_.pointerType)==="mouse"){g();return}(_?_.wasOpen:m)?b():g()};return n.jsxs(n.Fragment,{children:[n.jsx(Yc,{ref:c,type:"button","aria-label":e,"aria-expanded":m,"aria-describedby":l,$color:o,onPointerEnter:_=>{_.pointerType==="mouse"&&g()},onPointerLeave:_=>{_.pointerType==="mouse"&&b()},onPointerDown:_=>{f.current={pointerType:_.pointerType,wasOpen:m}},onClick:k,onFocus:g,onBlur:b,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:t})}),sa.createPortal(n.jsx(Xc,{ref:d,id:l,role:"tooltip",hidden:!m,style:s??void 0,children:r}),document.body)]})},Ei=ln`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,el={stale:"This file was generated from a previous version of the output or autorouting settings. Refresh it to route the current board.",orphaned:"This file was generated from a previous version of the output, and its source board is no longer in the output (it was removed, or PCB generation is off). It can only be deleted."},tl=p.div`
  display: flex;
  flex-wrap: ${e=>e.$wrap?"wrap":"nowrap"};
  justify-content: space-between;
  align-items: center;
  padding-bottom: 0.75rem;

  @media (max-width: 639px) {
    padding-bottom: 0.75rem;
  }
`,nl=p.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${i.fontSizes.bodySmall};
  cursor: ${e=>e.$hasPreview?"pointer":"default"};
  border-bottom: ${e=>e.$active?`2px solid ${i.colors.accent}`:"2px solid transparent"};
  border-top: 2px solid transparent;
  opacity: ${e=>e.$disabled?.5:1};
  color: ${e=>e.$disabled||e.$stale?i.colors.textDarker:i.colors.white};
`,ol=p.div`
  white-space: nowrap;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  margin-left: auto;
  gap: ${i.spacing.buttonGap};
  align-items: center;
`,rl=p.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: ${i.spacing.buttonGap};
  align-items: center;
`,sl=p.a`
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
`,qt=p.button`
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
    animation: ${Ei} 1s linear infinite;
  }
`,il=p.span`
  font-size: ${i.fontSizes.bodySmall};
  color: ${i.colors.textDarker};
  white-space: normal;
  text-align: right;
`,al=p.a`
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
    animation: ${Ei} 1s linear infinite;
  }
`,cl=({fileName:e,extension:t,content:o,preview:r,setPreview:s,previewKey:a,pending:c,freshness:d,onAutoroute:f,autorouteDisabled:l,onRefresh:m,onDelete:g,onCancel:b,progressLabel:k,"data-testid":_})=>{const h=`${e}.${t}`,L=c??(t==="stl"&&!o),E=L||t==="kicad_pcb"&&!r,P=()=>{if(L)return;G("download_button_clicked",{download_type:t,source:"downloads_panel"});const M=document.createElement("a"),z=new Blob([o],{type:"octet/stream"}),C=URL.createObjectURL(z);M.href=C,M.download=`${e}.${t}`,document.body.appendChild(M);try{M.click()}finally{document.body.removeChild(M),URL.revokeObjectURL(C)}},I=()=>{r&&!E&&s(r)},j=_?`${_}-${t}`:void 0,O=!!(d||k||f||m||g||b);return n.jsxs(tl,{"data-testid":j,$wrap:O,children:[n.jsxs(nl,{$active:a===(r==null?void 0:r.key),$hasPreview:!!r,$disabled:E,$stale:d!==void 0,onClick:I,"data-testid":j&&`${j}-preview`,children:[e,".",t]}),n.jsxs(ol,{children:[k&&n.jsx(il,{children:k}),n.jsxs(rl,{children:[d&&n.jsx(Qc,{label:`Why ${h} is out of date`,icon:"warning",color:i.colors.warningIcon,children:el[d]}),f&&n.jsx(qt,{type:"button",onClick:f,disabled:l!==void 0,"aria-busy":l==="busy"||void 0,title:l==="unsupported"?"Requires the kicad8 template":void 0,"aria-label":`Autoroute ${h}`,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:l==="busy"?"progress_activity":"route"})}),m&&n.jsx(qt,{type:"button",onClick:m,"aria-label":`Refresh ${h}`,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:"refresh"})}),g&&n.jsx(qt,{type:"button",onClick:g,"aria-label":`Delete ${h}`,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:"delete"})}),b&&n.jsx(qt,{type:"button",onClick:b,"aria-label":`Cancel autorouting ${h}`,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:"close"})}),L?n.jsx(al,{"aria-label":`${c?"Routing":"Generating"} ${h}`,"data-testid":j&&`${j}-loading`,children:n.jsx("span",{className:"material-symbols-outlined",children:"progress_activity"})}):n.jsx(sl,{onClick:P,"aria-label":`Download ${e}.${t}`,"data-testid":j&&`${j}-download`,children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]})]})]})},ll=p.h3`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
  margin: 0 0 1rem;

  @media (max-width: 639px) {
    display: none;
  }
`,dl=p.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow-y: auto;
  padding: 1rem;

  @media (max-width: 639px) {
    padding: 0.5rem;
  }
`,ul=p.div`
  font-size: ${i.fontSizes.sm};
  color: ${i.colors.textDarkest};
  font-style: italic;
  padding: 0.5rem 0;
`,fl=e=>e.replaceAll(" "," "),pl=e=>e===0?"no conflicts":e===1?"1 conflict":`${e} conflicts`,hl=e=>{if(e.state==="queued")return"Queued";const{phase:t,pass:o=0,conflicts:r=0,netsRouted:s=0,netsTotal:a}=e;if(t==="prepare")return"Preparing";if(t==="finalize")return"Finalizing";if(a===void 0)return"Routing";const c=`${s}/${a} nets`;if(o<=1)return c;const d=[`Pass ${o}`,pl(r)];return s<a&&d.push(c),d.map(fl).join(" · ")},gl=({setPreview:e,previewKey:t,"data-testid":o})=>{var l,m;const r=[],s=Oe();if(!s)return null;const{configInput:a,results:c}=s;if(c!=null&&c.demo&&r.push({rowKey:"meta:raw.txt",fileName:"raw",extension:"txt",content:a??"",previewKey:"raw",preview:{key:"raw",extension:"txt",content:a??""}},{rowKey:"meta:canonical.yaml",fileName:"canonical",extension:"yaml",content:je.dump(c.canonical),previewKey:"canonical",preview:{key:"canonical",extension:"yaml",content:je.dump(c.canonical)}},{rowKey:"demo:demo.dxf",fileName:"demo",extension:"dxf",content:((l=c.demo)==null?void 0:l.dxf)??"",previewKey:"demo.svg",preview:{key:"demo.svg",extension:"svg",content:((m=c.demo)==null?void 0:m.svg)??""}},{rowKey:"meta:points.yaml",fileName:"points",extension:"yaml",content:je.dump(c.points),previewKey:"points",preview:{key:"points",extension:"yaml",content:je.dump(c.points)}},{rowKey:"meta:units.yaml",fileName:"units",extension:"yaml",content:je.dump(c.units),previewKey:"units",preview:{key:"units",extension:"yaml",content:je.dump(c.units)}}),c!=null&&c.outlines)for(const[g,b]of Object.entries(c.outlines))r.push({rowKey:`outline:${g}.dxf`,fileName:g,extension:"dxf",content:b.dxf??"",previewKey:`outlines.${g}.svg`,preview:{key:`outlines.${g}.svg`,extension:"svg",content:b.svg??""}});if(c!=null&&c.cases){for(const[g,b]of Object.entries(c.cases))if(r.push({rowKey:`case:${g}.jscad`,fileName:g,extension:"jscad",content:b.jscad??"",previewKey:`cases.${g}`,preview:{key:`cases.${g}`,extension:"jscad",content:b.jscad??""}}),s.stlPreview&&b.jscad){const k=!!b.stl;r.push({rowKey:`case:${g}.stl`,fileName:g,extension:"stl",content:b.stl??"",previewKey:k?`cases.${g}.stl`:"",preview:k?{key:`cases.${g}.stl`,extension:"stl",content:b.stl??""}:void 0})}}const d=(g,b)=>{const _=String(b).match(/version "?([0-9]+)"?/),h=_&&_.length>1?Number(_[1]):-1;return{rowKey:`pcb:${g}.kicad_pcb`,fileName:g,extension:"kicad_pcb",content:b,previewKey:s.kicanvasPreview&&h>20240101?`pcbs.${g}`:"",preview:s.kicanvasPreview&&h>20240101?{key:`pcbs.${g}`,extension:"kicad_pcb",content:b}:void 0}};if(s.autorouting)r.push(...bl(s,d));else for(const[g,b]of Object.entries((c==null?void 0:c.pcbs)??{}))r.push(d(g,b));const f=r.filter(g=>!(!s.debug&&(g.fileName.startsWith("_")||{units:"yaml",points:"yaml",canonical:"yaml",raw:"txt"}[g.fileName]===g.extension||s.stlPreview&&g.extension==="jscad")));return n.jsxs(dl,{"data-testid":o,children:[n.jsx(ll,{children:"Outputs"}),f.length>0?ml(f).map(({key:g,row:b})=>n.jsx(cl,{...b,setPreview:e,previewKey:t,"data-testid":o&&`${o}-${b.fileName}`},g)):n.jsx(ul,{children:"No outputs"})]})},ml=e=>{const t=new Map;return e.map(({rowKey:o,...r})=>{const s=(t.get(o)??0)+1;return t.set(o,s),{key:s===1?o:`${o}#${s}`,row:r}})},qr=e=>`routed:${e}.kicad_pcb`,bl=(e,t)=>{const{results:o,debug:r,routedPcbs:s,routedExposedNames:a,routingJobs:c,autoroutingSettings:d,startAutoroute:f,cancelAutoroute:l,deleteRoutedPcb:m}=e,g=new Map(Object.entries(a).map(([j,O])=>[O,j])),b=Object.entries((o==null?void 0:o.pcbs)??{}),k=Object.fromEntries(b.filter(([j])=>!g.has(j))),_=fo(d),h=Object.values(c),L=j=>({pending:!0,progressLabel:hl(j),onCancel:()=>l(j.routedName)}),E=j=>({rowKey:qr(j.routedName),fileName:j.routedName,extension:"kicad_pcb",content:"",...L(j)}),P=j=>!Object.hasOwn(s,j.routedName),I=[];for(const[j,O]of b){const M=g.get(j);if(M===void 0){const y=pi(j,s,O),D=h.some(T=>T.sourceName===j);I.push(y==="none"?t(j,O):{...t(j,O),onAutoroute:()=>f(j),autorouteDisabled:y==="unsupported"?"unsupported":D?"busy":void 0}),I.push(...h.filter(T=>T.sourceName===j&&P(T)).map(E));continue}const z=s[M],C=c[M],F={...t(j,O),rowKey:qr(M)};if(C){I.push({...F,...L(C)});continue}const N=wi(z,e.hasRawResults?k:void 0,_),x=N==="fresh"?void 0:N;if(I.push({...F,freshness:x,onRefresh:N==="stale"&&k[z.sourceName]?()=>f(z.sourceName):void 0,onDelete:()=>m(M)}),r)for(const[y,D,T]of[["dsn",z.dsn,`pcbDsns.${z.sourceName}`],["ses",z.ses,`pcbSess.${z.sourceName}`]])I.push({rowKey:`companion:${z.sourceName}.${y}`,fileName:z.sourceName,extension:y,content:D,previewKey:T,preview:{key:T,extension:y,content:D},freshness:x})}return I.push(...h.filter(j=>!Object.hasOwn(k,j.sourceName)&&P(j)).map(E)),I},wl=p.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem;
`,yl=p.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${i.fontSizes.bodySmall};
  cursor: pointer;
  border-bottom: ${e=>e.$active?`2px solid ${i.colors.accent}`:"2px solid transparent"};
  border-top: 2px solid transparent;
`,xl=p.div`
  white-space: nowrap;
  display: flex;
  gap: 6px;
  align-items: center;
`,Ri=Ws`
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
`,Yr=p.a`
  ${Ri}
`,kl=p.a`
  ${Ri}

  @media (min-width: 640px) {
    display: none;
  }
`,Nn=({injection:e,setInjectionToEdit:t,deleteInjection:o,previewKey:r,"data-testid":s})=>{const[a,c]=u.useState("");u.useEffect(()=>{const f=window.URL.createObjectURL(new Blob([e.content],{type:"octet/stream"}));return c(f),()=>{window.URL.revokeObjectURL(f)}},[e.content]);const d=e.name.split("/").reverse()[0]+ho(e.type,e.content);return n.jsxs(wl,{"data-testid":s,children:[n.jsx(yl,{"data-testid":s&&`${s}-name`,$active:r===e.name,onClick:()=>t(e),children:e.name}),n.jsxs(xl,{children:[n.jsx(kl,{href:"#",onClick:f=>{f.preventDefault(),t(e)},"aria-label":`edit injection ${e.name}`,"data-testid":s&&`${s}-edit`,children:n.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),n.jsx(Yr,{href:"#",onClick:f=>{f.preventDefault(),o(e)},"aria-label":`delete injection ${e.name}`,"data-testid":s&&`${s}-delete`,children:n.jsx("span",{className:"material-symbols-outlined",children:"delete"})}),n.jsx(Yr,{target:"_blank",rel:"noopener noreferrer",download:d,href:a||void 0,"aria-label":`download injection ${e.name}`,"data-testid":s&&`${s}-download`,children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]})]})},At=p.button`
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
`,hn=p.button`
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
`,_l=p(hn)`
  padding: ${i.buttonSizes.medium.padding};
  font-size: ${i.buttonSizes.medium.fontSize};
`,vl=p(hn)`
  padding: ${i.buttonSizes.small.padding};
  font-size: ${i.buttonSizes.small.fontSize};
`,jl=p(hn)`
  padding: ${i.buttonSizes.icon.padding};
  font-size: ${i.buttonSizes.icon.fontSize};
`,ke=({size:e,...t})=>{switch(e){case"icon":return n.jsx(jl,{...t});case"sm":case"small":return n.jsx(vl,{...t});case"md":case"medium":return n.jsx(_l,{...t});case"lg":case"large":default:return n.jsx(hn,{...t})}},$l=e=>e.charAt(0).toUpperCase()+e.slice(1),cn=({injectionName:e,injectionType:t,onResolve:o,onCancel:r,"data-testid":s})=>{const[a,c]=u.useState(!1),d=$l(t);return n.jsx(Sl,{"data-testid":s,children:n.jsxs(Cl,{"data-testid":s&&`${s}-box`,children:[n.jsxs(El,{children:[d," Conflict"]}),n.jsxs(Rl,{children:["A ",t," with the name ",n.jsx("strong",{children:e})," ","already exists.",n.jsx("br",{}),"How would you like to resolve this conflict?"]}),n.jsxs(Il,{children:[n.jsx(Ll,{type:"checkbox",id:"apply-to-all",checked:a,onChange:f=>c(f.target.checked),"data-testid":s&&`${s}-apply-to-all`,"aria-label":"Apply this choice to all conflicts"}),n.jsx(Pl,{$checked:a,onClick:()=>c(!a),role:"checkbox","aria-checked":a}),n.jsx("label",{htmlFor:"apply-to-all",children:"Apply to all conflicts"})]}),n.jsxs(Al,{children:[n.jsx(ke,{onClick:()=>o("skip",a),size:"medium","data-testid":s&&`${s}-skip`,"aria-label":`Skip this ${t}`,children:"Skip"}),n.jsx(ke,{onClick:()=>o("overwrite",a),size:"medium","data-testid":s&&`${s}-overwrite`,"aria-label":`Overwrite existing ${t}`,children:"Overwrite"}),n.jsx(ke,{onClick:()=>o("keep-both",a),size:"medium","data-testid":s&&`${s}-keep-both`,"aria-label":`Keep both ${t}s`,children:"Keep Both"})]}),n.jsx(Dl,{onClick:r,size:"small","data-testid":s&&`${s}-cancel`,"aria-label":"Cancel loading",children:"Cancel"})]})})},Sl=p.div`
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
`,Cl=p.div`
  background-color: ${i.colors.backgroundLight};
  border: 1px solid ${i.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
`,El=p.h2`
  margin: 0 0 1rem 0;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.text};
`,Rl=p.p`
  margin: 0 0 1.5rem 0;
  font-size: ${i.fontSizes.base};
  color: ${i.colors.textDark};
  line-height: 1.5;

  strong {
    color: ${i.colors.accent};
  }
`,Il=p.div`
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
`,Ll=p.input`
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
`,Pl=p.div`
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
`,Al=p.div`
  display: flex;
  gap: 0.75rem;
  justify-content: space-between;
  margin-bottom: 1rem;
`,Dl=p(ke)`
  width: 100%;
  background-color: ${i.colors.backgroundLighter};
  color: ${i.colors.textDark};

  &:hover {
    background-color: ${i.colors.buttonHover};
  }
`,nn=p.h3`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
  margin: 1.5rem 0.5rem 1rem 0.5rem;
`,zn=p.div`
  display: flex;
  margin-left: 0.5rem;
  margin-left: 0.5rem;
  gap: 8px;
  margin-top: 0.5rem;
`,ct=p(At)`
  flex-grow: 0;
  width: 34px;
  padding: 0;
`,Nl=p.div`
  display: flex;
  margin-left: 0.5rem;
  flex-direction: column;
  flex-grow: 1;
  gap: 0.5rem;
`,zl=p.div`
  display: flex;
  margin-left: 0.5rem;
  border-bottom: 1px solid ${i.colors.border};
  margin-left: 0.5rem;
  gap: 16px;
`,On=p.button`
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
`,Ol=({setInjectionToEdit:e,deleteInjection:t,injectionToEdit:o,onInjectionSelect:r,"data-testid":s})=>{const a=[],c=[],d=[],f=u.useRef(null),l=u.useRef(null),m=u.useCallback(x=>{l.current=x,x&&(x.setAttribute("webkitdirectory",""),x.setAttribute("directory",""))},[]),g=Oe(),[b,k]=u.useState("footprint"),[_,h]=u.useState("footprints"),{currentConflict:L,processInjectionsWithConflictResolution:E,handleConflictResolution:P,handleConflictCancel:I}=fn({setInjectionInput:x=>g==null?void 0:g.setInjectionInput(x),setConfigInput:x=>g==null?void 0:g.setConfigInput(x),generateNow:async(x,y,D)=>{await(g==null?void 0:g.generateNow(x,y,D))},getCurrentInjections:()=>(g==null?void 0:g.injectionInput)||[],setError:x=>g==null?void 0:g.setError(x)});if(!g)return null;const{injectionInput:j}=g;if(j&&Array.isArray(j)&&j.length>0)for(let x=0;x<j.length;x++){const y=j[x];if(y.length===3){let D=d;y[0]==="footprint"?D=a:y[0]==="outline"?D=c:y[0]==="template"&&(D=d),D.push({key:x,type:y[0],name:y[1],content:y[2]})}}const O=()=>{var D;const x=((D=g==null?void 0:g.injectionInput)==null?void 0:D.length)||0,y={key:x,type:"footprint",name:`custom_footprint_${x+1}`,content:`module.exports = {
  params: {
    designator: '',
  },
  body: p => \`\`
}`};G("injection_created",{injection_type:"footprint"}),e(y),r&&r()},M=()=>{var D;const x=((D=g==null?void 0:g.injectionInput)==null?void 0:D.length)||0,y={key:x,type:"outline",name:`custom_outline_${x+1}`,content:Hc};G("injection_created",{injection_type:"outline"}),e(y),r&&r()},z=()=>{var D;const x=((D=g==null?void 0:g.injectionInput)==null?void 0:D.length)||0,y={key:x,type:"template",name:`custom_template_${x+1}`,content:`const m = require('makerjs')
const version = require('../../package.json').version

module.exports = {
    convert_outline: (model, layer) => {
        return \`\`;  // Return your converted outlines
    },
    body: params => {
        return \`\`;  // Add your template text here
    }
}`};G("injection_created",{injection_type:"template"}),e(y),r&&r()},C=x=>x.name.endsWith(".js")||b==="outline"&&x.name.endsWith(".svg"),F=async x=>{const y=x.target.files;if(!y||y.length===0)return;const D=[];for(let T=0;T<y.length;T++){const R=y[T];if(C(R)){const A=await R.text(),U=R.name.replace(/\.(js|svg)$/,"");D.push([b,U,A])}}D.length>0&&(G("injection_uploaded",{injection_type:b,source:"file",file_count:D.length}),await E(D,g.configInput||"")),x.target.value=""},N=async x=>{const y=x.target.files;if(!y||y.length===0)return;const D=[];for(let T=0;T<y.length;T++){const R=y[T];if(C(R)){const A=await R.text(),U=R.webkitRelativePath.split("/");U.shift();const K=U.join("/").replace(/\.(js|svg)$/,"");D.push([b,K,A])}}D.length>0&&(G("injection_uploaded",{injection_type:b,source:"folder",file_count:D.length}),await E(D,g.configInput||"")),x.target.value=""};return n.jsxs(Nl,{"data-testid":s,children:[L&&n.jsx(cn,{injectionName:L.name,injectionType:L.type,onResolve:P,onCancel:I,"data-testid":"conflict-resolution-dialog"}),n.jsx(nn,{children:"Custom Libraries"}),n.jsxs(zl,{children:[n.jsx(On,{$active:_==="footprints",onClick:()=>{h("footprints"),k("footprint")},"data-testid":"tab-footprints",children:"Footprints"}),we("outlines")&&n.jsx(On,{$active:_==="outlines",onClick:()=>{h("outlines"),k("outline")},"data-testid":"tab-outlines",children:"Outlines"}),we("templates")&&n.jsx(On,{$active:_==="templates",onClick:()=>{h("templates"),k("template")},"data-testid":"tab-templates",children:"Templates"})]}),_==="footprints"&&n.jsxs(n.Fragment,{children:[a.map(x=>n.jsx(Nn,{injection:x,setInjectionToEdit:y=>{G("injection_editor_opened",{injection_type:y.type}),e(y),r&&r()},deleteInjection:t,previewKey:o.name,"data-testid":s&&`${s}-${x.name}`},x.key)),n.jsxs(zn,{children:[n.jsx(At,{onClick:O,"data-testid":"add-footprint","aria-label":"Add new custom footprint",title:"Add footprint",children:n.jsx("span",{className:"material-symbols-outlined",children:"add"})}),n.jsx(ct,{onClick:()=>{k("footprint"),setTimeout(()=>{var x;return(x=f.current)==null?void 0:x.click()},0)},"data-testid":"load-footprint-files","aria-label":"Load custom footprint files",title:"Load footprint files",children:n.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),n.jsx(ct,{onClick:()=>{k("footprint"),setTimeout(()=>{var x;return(x=l.current)==null?void 0:x.click()},0)},"data-testid":"load-footprint-folder","aria-label":"Load custom footprint folder",title:"Load footprint folder",children:n.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),_==="outlines"&&we("outlines")&&n.jsxs(n.Fragment,{children:[c.map(x=>n.jsx(Nn,{injection:x,setInjectionToEdit:y=>{G("injection_editor_opened",{injection_type:y.type}),e(y),r&&r()},deleteInjection:t,previewKey:o.name,"data-testid":s&&`${s}-${x.name}`},x.key)),n.jsxs(zn,{children:[n.jsx(At,{onClick:M,"data-testid":"add-outline","aria-label":"Add new custom outline",title:"Add outline",children:n.jsx("span",{className:"material-symbols-outlined",children:"add"})}),n.jsx(ct,{onClick:()=>{k("outline"),setTimeout(()=>{var x;return(x=f.current)==null?void 0:x.click()},0)},"data-testid":"load-outline-files","aria-label":"Load custom outline files",title:"Load outline files",children:n.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),n.jsx(ct,{onClick:()=>{k("outline"),setTimeout(()=>{var x;return(x=l.current)==null?void 0:x.click()},0)},"data-testid":"load-outline-folder","aria-label":"Load custom outline folder",title:"Load outline folder",children:n.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),_==="templates"&&we("templates")&&n.jsxs(n.Fragment,{children:[d.map(x=>n.jsx(Nn,{injection:x,setInjectionToEdit:y=>{G("injection_editor_opened",{injection_type:Zs(y.type)}),e(y),r&&r()},deleteInjection:t,previewKey:o.name,"data-testid":s&&`${s}-${x.name}`},x.key)),n.jsxs(zn,{children:[n.jsx(At,{onClick:z,"data-testid":"add-template","aria-label":"Add new custom template",title:"Add template",children:n.jsx("span",{className:"material-symbols-outlined",children:"add"})}),n.jsx(ct,{onClick:()=>{k("template"),setTimeout(()=>{var x;return(x=f.current)==null?void 0:x.click()},0)},"data-testid":"load-template-files","aria-label":"Load custom template files",title:"Load template files",children:n.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),n.jsx(ct,{onClick:()=>{k("template"),setTimeout(()=>{var x;return(x=l.current)==null?void 0:x.click()},0)},"data-testid":"load-template-folder","aria-label":"Load custom template folder",title:"Load template folder",children:n.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),n.jsx("input",{type:"file",ref:f,onChange:F,accept:b==="outline"?".js,.svg":".js",multiple:!0,"aria-label":"Upload custom library files",style:{display:"none"}}),n.jsx("input",{type:"file",ref:m,onChange:N,accept:b==="outline"?".js,.svg":".js","aria-label":"Upload custom library folder",style:{display:"none"}})]})},Ml=p.img`
  filter: invert();
  -webkit-user-drag: none;
  -khtml-user-drag: none;
  -moz-user-drag: none;
  -o-user-drag: none;
  user-drag: none;
`,Wl=p(ia.PanZoom)`
  overflow: hidden;
  height: 100%;

  &:focus-visible {
    outline: none;
  }
`,Fl=({svg:e,width:t,height:o,"aria-label":r,"data-testid":s})=>n.jsx(Wl,{enableBoundingBox:!0,minZoom:.8,maxZoom:5,"aria-label":r,"data-testid":s,children:n.jsx(Ml,{width:t||"100%",height:o||"100%",src:`data:image/svg+xml;utf8,${encodeURIComponent(e)}`,alt:"Ergogen SVG Output preview",draggable:"false"})}),Yt=({content:e,language:t,className:o,height:r,options:s,"aria-label":a,"data-testid":c})=>n.jsx("div",{className:o,"aria-label":a,"data-testid":c,children:n.jsx(aa,{height:r||"80vh",language:t,value:e,theme:"ergogen-theme",options:s||{readOnly:!0}})}),Tl=u.lazy(()=>Ks(()=>import("./PcbPreview-Cy_6lFtq.js"),__vite__mapDeps([0,1]))),Ul=u.lazy(()=>Ks(()=>import("./StlPreview-Bs3zagCT.js"),__vite__mapDeps([2,1,3,4,5]))),Ii=p.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: 100%;
  background-color: ${i.colors.background};
`,Li=p.img`
  width: 96px;
  height: 96px;
  opacity: 0.12;
  filter: grayscale(100%);
  -webkit-user-drag: none;
  user-drag: none;
`,Bl=p.span`
  color: ${i.colors.textDarkest};
  font-size: ${i.fontSizes.sm};
  margin-top: 1rem;
  font-family: ${i.fonts.body};
  user-select: none;
`,Xr=()=>n.jsxs(Ii,{children:[n.jsx(Li,{src:"/ergogen.png",alt:"Ergogen Logo",draggable:"false"}),n.jsx(Bl,{children:"Loading preview..."})]}),Gl=({previewExtension:e,previewContent:t,previewKey:o,width:r="100%",height:s="100%",className:a,"data-testid":c,"aria-label":d})=>{if(!t||typeof t=="string"&&t===""||t instanceof ArrayBuffer&&t.byteLength===0||ArrayBuffer.isView(t)&&t.byteLength===0)return n.jsx(Ii,{className:a,"data-testid":c,"aria-label":d,children:n.jsx(Li,{src:"/ergogen.png",alt:"Ergogen Logo",draggable:"false"})});const l=m=>{switch(m){case"svg":return n.jsx(Fl,{svg:t,width:r,height:s,"aria-label":d||`SVG preview for ${o}`,"data-testid":c&&`${c}-svg`});case"yaml":return n.jsx(Yt,{language:"yaml",content:t,"aria-label":d||`YAML preview for ${o}`,"data-testid":c&&`${c}-yaml`});case"txt":return n.jsx(Yt,{language:"text",content:t,"aria-label":d||`Text preview for ${o}`,"data-testid":c&&`${c}-txt`});case"dsn":case"ses":return n.jsx(Yt,{language:"text",content:t,"aria-label":d||`Text preview for ${o}`});case"jscad":return n.jsx(Yt,{language:"javascript",content:t,"aria-label":d||`JSCAD code preview for ${o}`,"data-testid":c&&`${c}-jscad-text`});case"kicad_pcb":return n.jsx(u.Suspense,{fallback:n.jsx(Xr,{}),children:n.jsx(Tl,{pcb:t,"aria-label":d||`PCB preview for ${o}`,"data-testid":c&&`${c}-pcb`})});case"stl":return n.jsx(u.Suspense,{fallback:n.jsx(Xr,{}),children:n.jsx(Ul,{stl:t,"aria-label":d||`STL preview for ${o}`,"data-testid":c&&`${c}-stl`})});default:return"No preview available"}};return n.jsx("div",{className:a,"data-testid":c,"aria-label":d,children:l(e)})},Mn=({children:e,initialWidth:t=300,minWidth:o=10,maxWidth:r="100%",side:s="left",style:a,"data-testid":c})=>{const[d,f]=u.useState(t),l=u.useRef(!1),m=u.useRef(0),g=u.useRef(t),b=u.useRef(null),k=h=>{if(typeof h=="string"&&h.includes("%")){const L=parseFloat(h)/100;return window.innerWidth*L}else return typeof h=="string"&&h.includes("px")?parseFloat(h):typeof h=="number"?h:1/0};u.useEffect(()=>{const h=I=>{if(!l.current)return;const j=s==="left"?I.clientX-m.current:m.current-I.clientX,O=g.current+j,M=k(r),z=Math.max(o,Math.min(O,M));f(z)},L=()=>{l.current&&(l.current=!1,document.body.style.cursor="",document.body.style.userSelect="")},E=I=>{if(!l.current)return;I.preventDefault();const j=I.touches[0],O=s==="left"?j.clientX-m.current:m.current-j.clientX,M=g.current+O,z=k(r),C=Math.max(o,Math.min(M,z));f(C)},P=()=>{l.current&&(l.current=!1,document.body.style.cursor="",document.body.style.userSelect="")};return window.addEventListener("mousemove",h),window.addEventListener("mouseup",L),window.addEventListener("touchmove",E,{passive:!1}),window.addEventListener("touchend",P),window.addEventListener("touchcancel",P),()=>{window.removeEventListener("mousemove",h),window.removeEventListener("mouseup",L),window.removeEventListener("touchmove",E),window.removeEventListener("touchend",P),window.removeEventListener("touchcancel",P),l.current&&(l.current=!1,document.body.style.cursor="",document.body.style.userSelect="")}},[o,r,s]);const _=h=>{h.preventDefault(),h.stopPropagation(),l.current=!0,g.current=d,"touches"in h?m.current=h.touches[0].clientX:m.current=h.clientX,document.body.style.cursor="col-resize",document.body.style.userSelect="none"};return n.jsxs(Kl,{ref:b,$side:s,style:{width:`${d}px`,...a},"data-testid":c,children:[e,n.jsx(Vl,{$side:s,onMouseDown:_,onTouchStart:_,"data-testid":c&&`${c}-resize-handle`})]})},Kl=p.div`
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
`,Vl=p.div`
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
`,Zn=(e,t)=>{if(t===null)return null;if(e==="")return t;if(typeof t!="object")return;const o=e.split("."),r=o[0],s=o.slice(1).join(".");return Object.prototype.hasOwnProperty.call(t,r)?Zn(s,t[r]):void 0},Hl=new Map([["raw","raw"],["canonical","canonical"],["demo.svg","demo"],["points","points"],["units","units"]]),Jl=[["outlines.","outline"],["cases.","case"],["pcbs.","pcb"]],ql=e=>{var t;return Hl.get(e)??((t=Jl.find(([o])=>e.startsWith(o)))==null?void 0:t[1])??"other"},Yl=(e,t,o,r="")=>{let s=t,a=o,c=null;(e||["kicad_pcb","dsn","ses"].includes(a))&&(c=Zn(s,e??{}),c===void 0&&s!=="demo.svg"&&(s="demo.svg",a="svg",c=Zn(s,e)));let d="";switch(a){case"svg":case"kicad_pcb":case"dsn":case"ses":d=typeof c=="string"?c:"";break;case"stl":d=typeof c=="string"||c instanceof ArrayBuffer||ArrayBuffer.isView(c)?c:"";break;case"jscad":d=typeof(c==null?void 0:c.jscad)=="string"?c.jscad:"";break;case"yaml":d=je.dump(c);break;case"txt":d=r;break;default:d=""}return{key:s,extension:a,content:d}};function Pi(){if(typeof navigator<"u"){if("userAgentData"in navigator&&navigator.userAgentData){const e=navigator.userAgentData;if(e.platform&&/mac/i.test(e.platform))return!0}if(/Mac|iPhone|iPad|iPod/i.test(navigator.userAgent))return!0}return!1}const Xl=p.input.attrs(e=>({type:"text",$size:e.$size||"0.5em"}))`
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
`,Zl=p.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`,Ql=p.label`
  display: flex;
  flex-direction: column;
  flex: 1;
  cursor: ${e=>e.$disabled?"not-allowed":"pointer"};
  user-select: none;
  text-align: left;
`,ed=p.span`
  color: ${i.colors.text};
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
`,td=p.span`
  color: ${i.colors.textDarker};
  font-size: ${i.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,nd=p.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,od=p.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: ${e=>e.$disabled?"not-allowed":"pointer"};
  opacity: ${e=>e.$disabled?.5:1};
`,rd=p.input`
  opacity: 0;
  width: 0;
  height: 0;
`,sd=p.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?i.colors.accent:i.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,id=p.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?"18px":"2px"};
  width: 16px;
  height: 16px;
  background-color: ${i.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,et=({optionId:e,label:t,description:o,setSelected:r,checked:s,disabled:a=!1,"aria-label":c})=>n.jsxs(Zl,{children:[n.jsxs(Ql,{htmlFor:e,$disabled:a,children:[n.jsx(ed,{children:t}),o&&n.jsx(td,{children:o})]}),n.jsx(nd,{children:n.jsxs(od,{$disabled:a,htmlFor:e,children:[n.jsx(rd,{type:"checkbox",id:e,checked:s,disabled:a,onChange:d=>r(d.target.checked),"data-testid":`option-${e}`,"aria-label":c}),n.jsx(sd,{$checked:s}),n.jsx(id,{$checked:s})]})})]}),lt=p.button`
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
`,_t=p.h4`
  font-size: ${i.fontSizes.sm};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.textDarker};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 1.5rem 0.5rem 0.5rem 0.5rem;

  &:first-of-type {
    margin-top: 0.5rem;
  }
`,dt=p.div`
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
`,ad=p.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`,cd=p.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  user-select: none;
  text-align: left;
`,ld=p.span`
  color: ${i.colors.text};
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
`,Qn=p.span`
  color: ${i.colors.textDarker};
  font-size: ${i.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,dd=p(Qn)`
  color: ${i.colors.warningDark};
`,ud=p.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,fd=({isAvailable:e,isInstalled:t,isInstalling:o,onInstall:r})=>{let s,a;return t?(s=n.jsx(Qn,{children:"The application is installed and available offline."}),a=n.jsx(ke,{size:"sm",disabled:!0,"data-testid":"pwa-installed-button",children:"Installed"})):e?(s=n.jsx(Qn,{children:"Install the app locally to access it offline without network connectivity."}),o?a=n.jsx(ke,{size:"sm",disabled:!0,"data-testid":"pwa-installing-button",children:"Installing..."}):a=n.jsx(ke,{size:"sm",onClick:r,"data-testid":"pwa-install-button",children:"Install App"})):(s=n.jsx(dd,{children:"PWA installation is not supported by your browser or environment."}),a=n.jsx(ke,{size:"sm",disabled:!0,"data-testid":"pwa-unavailable-button",children:"Unavailable"})),n.jsxs(ad,{children:[n.jsxs(cd,{children:[n.jsx(ld,{children:"Offline App"}),s]}),n.jsx(ud,{children:a})]})},pd=(e,t,o,r)=>{const s={config:e,...t&&t.length>0?{injections:t}:{},guiVersion:dn.version,ergogenVersion:uo("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935")},a=JSON.stringify(s);return Fs.compressToEncodedURIComponent(a)},hd=()=>new URLSearchParams(window.location.search).get("debug")!==null,gd=e=>{var o;const t=hd();try{const r=Fs.decompressFromEncodedURIComponent(e);if(!r)return console.error("[Share] DECODE_ERROR: Failed to decompress encoded string"),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. The encoded data could not be decompressed."};let s;try{s=JSON.parse(r)}catch(c){return console.error("[Share] DECODE_ERROR: Failed to parse decompressed JSON",{parseError:c,decompressedLength:r.length,decompressedPreview:r.substring(0,100)}),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. The decompressed data is not valid JSON."}}if(!s||typeof s!="object"||!("config"in s)||typeof s.config!="string")return console.error("[Share] VALIDATION_ERROR: Invalid object structure",{parsed:s,hasConfig:s&&typeof s=="object"&&"config"in s,configType:s&&typeof s=="object"&&"config"in s?typeof s.config:"N/A"}),{success:!1,error:"VALIDATION_ERROR",message:"The shared configuration link does not contain a valid configuration. The decoded data is missing required fields or has an invalid structure."};const a=s;return(!a.guiVersion||typeof a.guiVersion!="string")&&(a.guiVersion="0.9.0"),(!a.ergogenVersion||typeof a.ergogenVersion!="string")&&(a.ergogenVersion="github:ergogen/ergogen#v4.2.1"),"injections"in a&&a.injections!==void 0&&(!Array.isArray(a.injections)||!a.injections.every(c=>Array.isArray(c)&&c.length===3&&typeof c[0]=="string"&&typeof c[1]=="string"&&typeof c[2]=="string"))?(console.error("[Share] VALIDATION_ERROR: Invalid injections structure",{injections:a.injections,isArray:Array.isArray(a.injections)}),{success:!1,error:"VALIDATION_ERROR",message:"The shared configuration link contains invalid injections data. Injections must be an array of [type, name, content] tuples."}):(t&&console.log("[Share] DEBUG: Decoded configuration object",{configLength:a.config.length,hasInjections:a.injections!==void 0,injectionsCount:((o=a.injections)==null?void 0:o.length)??0,fullObject:a}),{success:!0,config:a})}catch(r){return console.error("[Share] DECODE_ERROR: Unexpected error during decoding",{error:r,errorMessage:r instanceof Error?r.message:String(r),errorStack:r instanceof Error?r.stack:void 0}),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. An unexpected error occurred while decoding."}}},md=e=>{const{config:t,injections:o,canonical:r}=e;let s=o;if(r&&o&&o.length>0){const f=Di(r);s=bd(o,f)}const a=s&&s.length>0?s:void 0,c=pd(t,a);return`${window.location.origin+window.location.pathname}#${c}`},Ai=()=>{const e=window.location.hash;if(!e||e.length<=1)return null;const t=e.substring(1);return gd(t)},Di=e=>{const t=new Set,o=new Set,r=new Set;if(!e||typeof e!="object")return{footprints:t,templates:o,outlines:r};const s=e;if(s.pcbs&&typeof s.pcbs=="object"){for(const a of Object.values(s.pcbs))if(!(!a||typeof a!="object")&&(typeof a.template=="string"&&o.add(a.template),a.footprints&&typeof a.footprints=="object"))for(const c of Object.values(a.footprints))c&&typeof c.what=="string"&&t.add(c.what)}if(s.outlines&&typeof s.outlines=="object")for(const a of Object.values(s.outlines)){if(!a||typeof a!="object")continue;const c=Array.isArray(a)?a:Object.values(a);for(const d of c){const f=d;f&&typeof f.what=="string"&&r.add(f.what)}}return{footprints:t,templates:o,outlines:r}},bd=(e,t)=>!e||e.length===0?[]:e.filter(o=>{const[r,s]=o;return r==="footprint"?t.footprints.has(s):r==="template"?t.templates.has(s):r==="outline"?t.outlines.has(s):!0}),Zr=async(e,t,o,r)=>{try{await navigator.clipboard.writeText(e),t(!0),r==null||r(),o.current&&clearTimeout(o.current),o.current=setTimeout(()=>{t(!1)},2500)}catch(s){console.error("Failed to copy shareable URI to clipboard:",s);try{const a=document.createElement("textarea");a.value=e,a.style.position="fixed",a.style.opacity="0",document.body.appendChild(a),a.select();const c=document.execCommand("copy");if(document.body.removeChild(a),!c){se("The browser rejected the copy command",!1,"share_dialog","SHARE_LINK_COPY_FAILED");return}t(!0),r==null||r(),o.current&&clearTimeout(o.current),o.current=setTimeout(()=>{t(!1)},2500)}catch(a){se(a instanceof Error?a:String(a),!1,"share_dialog","SHARE_LINK_COPY_FAILED")}}},Ni=({config:e,injections:t,onClose:o,"data-testid":r})=>{const s=Ts.useMemo(()=>t||[],[t]),[a,c]=u.useState(1),[d,f]=u.useState(!0),[l,m]=u.useState(!1),[g,b]=u.useState(null),[k,_]=u.useState(""),[h,L]=u.useState([]),[E,P]=u.useState(!1),[I,j]=u.useState(!1),O=u.useRef(null),M=u.useRef(null);u.useEffect(()=>{if(!d||E||s.length===0||a!==1)return;let y=!0;m(!0),b(null);const D=ao();if(!D){b("Could not initialize background worker."),se("The browser cannot start a worker",!1,"share_dialog","GENERATION_WORKER_FAILED"),m(!1);return}return D.onmessage=T=>{var A;if(!y)return;const R=T.data;if(R.type==="success"){const U=(A=R.results)==null?void 0:A.canonical,{footprints:K,templates:re,outlines:ne}=Di(U),H=s.map(([W,ee,X])=>{let oe;return W==="footprint"?oe=K.has(ee):W==="template"?oe=re.has(ee):W==="outline"?oe=ne.has(ee):oe=!0,{type:W,name:ee,content:X,checked:oe,isEligible:oe}}).filter(W=>W.isEligible).map(({type:W,name:ee,content:X,checked:oe})=>({type:W,name:ee,content:X,checked:oe}));L(H),P(!0)}else if(R.type==="error"){const U=R.error||"Failed to analyze configuration.";b(U),se(U,!1,"share_dialog",R.code)}m(!1),D.terminate()},D.onerror=T=>{y&&(b("Worker encountered an error during analysis."),se(T.message||"Worker crash",!1,"share_dialog","GENERATION_WORKER_FAILED"),m(!1),D.terminate())},D.postMessage({type:"generate",inputConfig:e,injectionInput:s,requestId:`share-analysis-${Date.now()}`,options:{debug:!0}}),()=>{y=!1,D.terminate()}},[d,E,s,e,a]);const z=u.useRef(0);z.current=d?h.filter(y=>y.checked).length:0;const C=u.useCallback(y=>{G("share_link_copied",{has_injections:z.current>0,injections_count:z.current,source:y})},[]);u.useEffect(()=>{a===2&&k&&Zr(k,j,M,()=>{C("auto")})},[k,a,C]),u.useEffect(()=>{const y=D=>{D.key==="Escape"&&o()};return window.addEventListener("keydown",y),()=>{window.removeEventListener("keydown",y)}},[o]),u.useEffect(()=>{a===2&&O.current&&(O.current.focus(),O.current.select())},[a]),u.useEffect(()=>{const y=M;return()=>{y.current&&clearTimeout(y.current)}},[]);const F=y=>{L(D=>D.map((T,R)=>R===y?{...T,checked:!T.checked}:T))},N=()=>{const y=d?h.filter(R=>R.checked):[],D=y.length>0?y.map(R=>[R.type,R.name,R.content]):void 0,T=md({config:e,injections:D});_(T),c(2)},x=()=>{Zr(k,j,M,()=>{C("button")})};return n.jsx(wd,{"data-testid":r,onClick:y=>{y.target===y.currentTarget&&o()},children:n.jsxs(yd,{"data-testid":r&&`${r}-box`,onClick:y=>y.stopPropagation(),children:[n.jsx(xd,{onClick:o,"data-testid":r&&`${r}-close`,"aria-label":"Close dialog",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})}),a===1?n.jsxs(n.Fragment,{children:[n.jsx(Qr,{children:"Share Configuration"}),n.jsx(es,{children:"Configure what content should be included when sharing your keyboard design."}),n.jsx(kd,{children:n.jsxs(_d,{htmlFor:"include-libraries-toggle",children:[n.jsx(vd,{id:"include-libraries-toggle",type:"checkbox",checked:d,onChange:y=>{const D=y.target.checked;f(D),D||(m(!1),b(null))},"aria-label":"Include custom libraries"}),n.jsx(jd,{$checked:d}),n.jsx("span",{children:"Include custom libraries"})]})}),d&&n.jsxs(n.Fragment,{children:[l&&n.jsxs($d,{children:[n.jsx(Sd,{}),n.jsx("span",{children:"Analyzing configuration..."})]}),g&&n.jsx(Cd,{children:g}),!l&&!g&&s.length===0&&n.jsx(ts,{children:"No custom libraries loaded."}),!l&&!g&&s.length>0&&h.length===0&&n.jsx(ts,{children:"No custom footprints or libraries are used in this configuration."}),!l&&!g&&h.length>0&&n.jsx(Ed,{children:h.map((y,D)=>n.jsxs(Rd,{children:[n.jsx(Id,{id:`injection-${y.name}`,type:"checkbox",checked:y.checked,onChange:()=>F(D),"aria-label":y.name}),n.jsx(Pd,{$type:y.type,children:y.type}),n.jsx(Ld,{htmlFor:`injection-${y.name}`,children:y.name})]},`${y.type}-${y.name}`))})]}),n.jsx(ns,{children:n.jsx(Ad,{onClick:N,disabled:l,children:"Share"})})]}):n.jsxs(n.Fragment,{children:[n.jsx(Qr,{children:"Shareable Configuration Link"}),n.jsx(es,{children:"Share this link with others to let them view and use your keyboard configuration, including all of your custom footprints."}),n.jsxs(Dd,{children:[n.jsx(Nd,{ref:O,type:"text",value:k,readOnly:!0,"data-testid":r&&`${r}-input`,"aria-label":"Share link"}),n.jsx(ns,{children:n.jsxs(zd,{onClick:x,"data-testid":r&&`${r}-copy`,"aria-label":I?"Link copied":"Copy link",children:[n.jsx("span",{className:"material-symbols-outlined",children:I?"check":"content_copy"}),I?"Link copied":"Copy link"]})})]})]})]})})},wd=p.div`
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
`,yd=p.div`
  background-color: ${i.colors.backgroundLight};
  border: 1px solid ${i.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 600px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  position: relative;
`,xd=p.button`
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
`,Qr=p.h2`
  margin: 0 0 1rem 0;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.text};
  padding-right: 3rem;
`,es=p.p`
  margin: 0 0 1.5rem 0;
  font-size: ${i.fontSizes.base};
  color: ${i.colors.textDark};
  line-height: 1.5;
`,kd=p.div`
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
`,_d=p.label`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  user-select: none;
  font-family: ${i.fonts.body};
  font-size: ${i.fontSizes.base};
  color: ${i.colors.text};
`,vd=p.input`
  opacity: 0;
  width: 0;
  height: 0;
  position: absolute;
`,jd=p.span`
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
`,$d=p.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 1.5rem 0;
  color: ${i.colors.textDark};
`,Sd=p.div`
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
`,Cd=p.p`
  color: ${i.colors.error};
  font-size: ${i.fontSizes.sm};
  margin: 1rem 0;
  padding: 0.75rem;
  background-color: ${i.colors.errorDark}22;
  border: 1px solid ${i.colors.error};
  border-radius: 6px;
`,ts=p.p`
  color: ${i.colors.textDarker};
  font-size: ${i.fontSizes.sm};
  margin: 1rem 0;
  font-style: italic;
`,Ed=p.div`
  max-height: 200px;
  overflow-y: auto;
  border: 1px solid ${i.colors.border};
  border-radius: 6px;
  background-color: ${i.colors.backgroundLighter};
  margin: 1rem 0 1.5rem 0;
  padding: 0.5rem;
`,Rd=p.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem;
  border-radius: 4px;
  transition: background-color 0.15s ease;

  &:hover {
    background-color: ${i.colors.backgroundLight};
  }
`,Id=p.input`
  cursor: pointer;
  width: 16px;
  height: 16px;
  accent-color: ${i.colors.accent};
`,Ld=p.label`
  cursor: pointer;
  flex: 1;
  color: ${i.colors.text};
  font-size: ${i.fontSizes.sm};
  user-select: none;
`,Pd=p.span`
  font-size: ${i.fontSizes.xs};
  font-weight: ${i.fontWeights.bold};
  padding: 2px 6px;
  border-radius: 4px;
  text-transform: uppercase;
  color: ${i.colors.white};
  background-color: ${e=>{switch(e.$type){case"footprint":return i.colors.badgeFootprint;case"outline":return i.colors.badgeOutline;case"template":return i.colors.badgeTemplate;default:return i.colors.border}}};
`,Ad=p.button`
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
`,Dd=p.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: stretch;
`,ns=p.div`
  display: flex;
  justify-content: center;
  width: 100%;

  @media (min-width: 500px) {
    width: auto;
  }
`,Nd=p.input`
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
`,zd=p.button`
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
`,go=[{key:"trackWidthMm",label:"Track width"},{key:"clearanceMm",label:"Clearance"},{key:"viaDiameterMm",label:"Via diameter"},{key:"viaDrillMm",label:"Via drill"},{key:"edgeClearanceMm",label:"Edge clearance"},{key:"holeClearanceMm",label:"Hole clearance"},{key:"minNeckWidthMm",label:"Min neck width"},{key:"minTrackWidthMm",label:"Min track width"},{key:"minClearanceMm",label:"Min clearance"},{key:"minViaDiameterMm",label:"Min via diameter"},{key:"minViaDrillMm",label:"Min via drill"}],mo=[{key:"maxPasses",label:"Max passes",min:1,max:2e3},{key:"timeLimitSeconds",label:"Time limit (s)",min:10,max:1800},{key:"seed",label:"Seed",min:0,max:2147483647}],Od=e=>{const t=e.toFixed(2);return Number(t)===e?t:String(e)},os=e=>({...Object.fromEntries(go.map(({key:t})=>[t,Od(e[t])])),...Object.fromEntries(mo.map(({key:t})=>[t,String(e[t])])),extraRulesJson:e.extraRulesJson}),rs=e=>e.trim()===""?Number.NaN:Number(e),vt=e=>Math.round(e*1e3),ss=e=>{const t={},o={};for(const{key:m,label:g}of go){const b=rs(e[m]);Number.isFinite(b)&&vt(b)>=1?o[m]=b:t[m]=`${g} must be a number of at least 0.001 mm.`}for(const{key:m,label:g,min:b,max:k}of mo){const _=rs(e[m]);Number.isInteger(_)&&_>=b&&_<=k?o[m]=_:t[m]=`${g} must be a whole number from ${b} to ${k}.`}const{viaDrillMm:r,viaDiameterMm:s,minViaDrillMm:a,minViaDiameterMm:c}=o;r!==void 0&&s!==void 0&&vt(r)>=vt(s)&&(t.viaDrillMm="The via drill must be smaller than the via diameter."),a!==void 0&&c!==void 0&&vt(a)>=vt(c)&&(t.minViaDrillMm="The min via drill must be smaller than the min via diameter.");const{minNeckWidthMm:d,trackWidthMm:f}=o;d!==void 0&&f!==void 0&&d>f&&(t.minNeckWidthMm="The min neck width must not be wider than the track width.");const l=Nc(e.extraRulesJson).error;return l!==void 0&&(t.extraRulesJson=l),Object.keys(t).length>0?{errors:t}:{settings:{...o,extraRulesJson:e.extraRulesJson},errors:t}},Md=p.p`
  margin: 0;
  padding: 0.75rem 1rem 0;
  color: ${i.colors.textDarker};
  font-size: ${i.fontSizes.sm};
  line-height: 1.4;
`,is=p.h5`
  margin: 0;
  padding: 0.75rem 1rem 0;
  color: ${i.colors.text};
  font-size: ${i.fontSizes.sm};
  font-weight: ${i.fontWeights.semiBold};
`,as=p.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
  gap: 0.75rem;
  padding: 0.5rem 1rem 0;
`,eo=p.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
`,cs=p.label`
  color: ${i.colors.textDark};
  font-size: ${i.fontSizes.sm};
`,zi=`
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
`,Wd=p.input`
  ${zi}
`,Fd=p.textarea`
  ${zi}
  min-height: 6rem;
  font-family: ${i.fonts.code};
  resize: vertical;
`,ls=p.span`
  color: ${i.colors.error};
  font-size: ${i.fontSizes.sm};
`,Td=p.details`
  padding: 0.75rem 1rem 0;
  color: ${i.colors.textDark};
  font-size: ${i.fontSizes.sm};

  summary {
    cursor: pointer;
    color: ${i.colors.text};
    font-weight: ${i.fontWeights.semiBold};
  }

  ${eo} {
    margin-top: 0.5rem;
  }
`,Ud=p.div`
  display: flex;
  justify-content: flex-end;
  padding: 0.75rem 1rem;
`,Bd=p.button`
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
`,Gd=({settings:e,onChange:t,onReset:o})=>{const[r,s]=u.useState(()=>os(e)),a=u.useId(),{errors:c}=ss(r),d=(g,b)=>{const k={...r,[g]:b};s(k);const _=ss(k);_.settings&&t(_.settings)},f=()=>{s(os(Ge)),o()},l=(g,b,k)=>{const _=`${a}-${g}`,h=`${_}-error`;return n.jsxs(eo,{children:[n.jsx(cs,{htmlFor:_,children:b}),n.jsx(Wd,{id:_,type:"number",inputMode:"decimal",min:k.min,max:k.max,step:k.step,value:r[g],"aria-invalid":c[g]!==void 0,"aria-describedby":c[g]?h:void 0,onChange:L=>d(g,L.target.value)}),c[g]&&n.jsx(ls,{id:h,children:c[g]})]},g)},m=`${a}-extraRulesJson`;return n.jsxs(dt,{children:[n.jsx(Md,{children:"The rules of the routed tracks and vias. The defaults are the two-layer capabilities of JLCPCB."}),n.jsx(is,{children:"Rules (mm)"}),n.jsx(as,{children:go.map(({key:g,label:b})=>l(g,b,{min:.001,step:.01}))}),n.jsx(is,{children:"Router"}),n.jsx(as,{children:mo.map(({key:g,label:b,min:k,max:_})=>l(g,b,{min:k,max:_,step:1}))}),n.jsxs(Td,{children:[n.jsx("summary",{children:"Advanced rules (JSON)"}),n.jsxs(eo,{children:[n.jsx(cs,{htmlFor:m,children:"Autorouter rule options laid over the rules above"}),n.jsx(Fd,{id:m,value:r.extraRulesJson,placeholder:'{"allowStackedVias": false}',spellCheck:!1,"aria-invalid":c.extraRulesJson!==void 0,"aria-describedby":c.extraRulesJson?`${m}-error`:void 0,onChange:g=>d("extraRulesJson",g.target.value)}),c.extraRulesJson&&n.jsx(ls,{id:`${m}-error`,children:c.extraRulesJson})]})]}),n.jsx(Ud,{children:n.jsx(Bd,{type:"button",onClick:f,children:"Reset to JLCPCB Defaults"})})]})},Kd=e=>e.replace(/[/\\?%*:|"<>]/g,"_")||"Untitled",ds=(e,t)=>{const o=Kd(t);let r=o,s=1;for(;e.has(r);)r=`${o}_${s}`,s++;return e.add(r),r},to=(e,t)=>{const o=new Map;for(const r of t){const[s,a,c]=r;let d="footprints";s==="outline"?d="outlines":s==="template"&&(d="templates");const f=e.folder(d);if(f){const l=a.split("/"),m=l.pop();let g=f,b=d;for(const k of l){const _=`${b}/${k}`;let h=o.get(_);h||(h=g.folder(k)||g,o.set(_,h)),g=h,b=_}m&&g.file(`${m}${ho(s,c)}`,c)}}},Oi=(e,t,o,r,s)=>{var a;if((a=o.demo)!=null&&a.svg&&e.file("demo.svg",o.demo.svg),o.outlines){let c=null;for(const[d,f]of Object.entries(o.outlines))(r||!d.startsWith("_"))&&(f.dxf||f.svg)&&(c||(c=e.folder("outlines")),c&&(f.dxf&&c.file(`${d}.dxf`,f.dxf),f.svg&&c.file(`${d}.svg`,f.svg)))}if(o.pcbs&&Object.keys(o.pcbs).length>0){const c=e.folder("pcbs");if(c){for(const[d,f]of Object.entries(o.pcbs)){const l=d.endsWith(".kicad_pcb")?d:`${d}.kicad_pcb`;c.file(l,f)}if(r){for(const[d,f]of Object.entries(o.pcbDsns??{}))c.file(`${d}.dsn`,f);for(const[d,f]of Object.entries(o.pcbSess??{}))c.file(`${d}.ses`,f)}}}if(o.cases){let c=null;for(const[d,f]of Object.entries(o.cases)){const l=!!f.jscad,m=s&&!!f.stl;(l||m)&&(c||(c=e.folder("cases")),c&&(f.jscad&&c.file(`${d}.jscad`,f.jscad),m&&f.stl&&c.file(`${d}.stl`,f.stl)))}}if(r){const c=e.folder("debug");if(c){c.file("raw.txt",t);for(const[d,f]of Object.entries(o))["canonical","points","units"].includes(d)&&c.file(`${d}.yaml`,JSON.stringify(f,null,2))}}},no=async(e,t)=>{const o=await e.generateAsync({type:"blob",compression:"DEFLATE",compressionOptions:{level:9}}),r=new Date().toISOString().replace(/[:.]/g,"-").split("T")[0];ca.saveAs(o,`${t}-${r}.zip`)},Mi=async(e,t,o,r,s)=>{const a=new io;a.file("config.yaml",t);const c=a.folder("outputs");c&&Oi(c,t,e,r,s),o&&o.length>0&&to(a,o),await no(a,"ergogen")},Vd=p.span`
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
`;function Hd(){return n.jsx(n.Fragment,{children:n.jsxs("span",{children:[Pi()?"⌘":"Ctrl"," ⏎"]})})}const Jd=p.div`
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
`,qd=p.div`
  flex-grow: 1;
`,us=p(lt)`
  display: none;

  @media (max-width: 475px) {
    display: flex;
  }
`,Yd=p.button`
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
`,fs=p.div`
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  width: 100%;
  flex-grow: 1;
`,Xd=p.div`
  display: flex;
  gap: 10px;
  align-items: stretch;
  padding: 10px;

  @media (max-width: 639px) {
    display: none;
  }
`,Zd=p.div`
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  height: 100%;
  overflow: hidden;
  padding: 0;
`,ps=p(Gl)`
  height: 100%;
`,Qd=p.div`
  height: 100%;
  overflow-y: auto;
`,eu=p(Kc)`
  position: relative;
  flex-grow: 1;
  min-height: 0;
`,tu=p.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
`,nu=p.div`
  height: 100%;
  overflow-y: auto;
  padding: 0.5rem;

  @media (min-width: 640px) {
    padding: 1rem;
  }
`,ou=p.p`
  margin: 0;
  padding: 0 1rem 0.75rem;
  color: ${i.colors.textDarker};
  font-size: ${i.fontSizes.sm};
  line-height: 1.4;
`,ru=p.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (min-width: 640px) {
    display: none;
  }
`,su=p.button`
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
`,hs=p.div`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100%;
  display: flex;
  flex-direction: row;

  @media (max-width: 639px) {
    width: ${e=>e.$fullWidth?"100%":"auto"};
  }
`,gs=p.div`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100%;
`,iu=p.div`
  display: flex;
  height: 100%;
  min-height: 0;
  width: 100%;
`,au=({pwaState:e})=>{const t=()=>Math.max(200,window.innerWidth*.33),o=()=>Math.max(150,window.innerWidth*.15),r=()=>Math.max(350,window.innerWidth*.15),[s,a]=u.useState({key:"demo.svg",extension:"svg",content:""}),[c,d]=u.useState(!1),f=N=>{a(N),h!=null&&h.showConfig||h==null||h.setShowDownloads(!1)},[l,m]=u.useState({key:-1,type:"",name:"",content:""}),[g,b]=u.useState(!1),[k,_]=u.useState(window.innerWidth<=639),h=Oe(),L=!0;u.useEffect(()=>{const N=()=>{_(window.innerWidth<=639)};return window.addEventListener("resize",N),()=>window.removeEventListener("resize",N)},[]),la(Pi()?"meta+enter":"ctrl+enter",N=>{var x,y;(y=(x=N==null?void 0:N.target)==null?void 0:x.closest)!=null&&y.call(x,".monaco-editor")||h&&(G("shortcut_used",{action:"generate"}),h.generateNow(Xn(h),h.injectionInput,{pointsonly:!1,isManual:!0}))},{enableOnFormTags:!0,preventDefault:!0,ignoreEventWhen:N=>{var x,y;return!!((y=(x=N.target)==null?void 0:x.closest)!=null&&y.call(x,".monaco-editor"))}}),u.useEffect(()=>{if(l.key===-1||l.name===""||l.content==="")return;const N=[l.type,l.name,l.content];let x=[];Array.isArray(h==null?void 0:h.injectionInput)&&(x=[...h.injectionInput]);const y=x.length;if(y===0||y===l.key)x.push(N),m({...l,key:y});else{const D=x[l.key];if(!D||D[0]===l.type&&D[1]===l.name&&D[2]===l.content)return;x=x.map((T,R)=>R===l.key?N:T)}h==null||h.setInjectionInput(x)},[h,l]);const E=Xn(h),P=Yl(h==null?void 0:h.results,s.key,s.extension,E),I=u.useRef(null),j=!!(h!=null&&h.results);if(u.useEffect(()=>{if(!j){I.current=null;return}if(!P.key||!P.extension)return;const N=`${P.key}|${P.extension}`;I.current!==N&&(I.current=N,G("preview_loaded",{preview_type:P.extension,preview_kind:ql(P.key)}))},[P.key,P.extension,j]),!h)return null;const O=N=>{const x={...l,name:N.target.value};m(x)},M=N=>{if(!Array.isArray(h==null?void 0:h.injectionInput))return;G("injection_deleted",{injection_type:Zs(N.type)});const x=[...h.injectionInput].filter((y,D)=>D!==N.key);if(h.setInjectionInput(x),l.key===N.key)m({key:-1,type:"",name:"",content:""});else if(l.key>=N.key){const y={...l,key:l.key-1};m(y)}},z=()=>{var D;const N=((D=h.getRealtimeConfigInput)==null?void 0:D.call(h))??h.configInput;if(N===void 0)return;G("download_button_clicked",{download_type:"yaml",source:"editor"});const x=document.createElement("a"),y=new Blob([N],{type:"text/yaml"});x.href=URL.createObjectURL(y),x.download="config.yaml",document.body.appendChild(x),x.click(),URL.revokeObjectURL(x.href),document.body.removeChild(x)},C=()=>{var N,x;E&&(G("share_button_clicked",{has_injections:!!((N=h.injectionInput)!=null&&N.length),injections_count:((x=h.injectionInput)==null?void 0:x.length)||0,source:"subheader"}),d(!0))},F=()=>{var N,x,y;!h.results||!E||h.isGenerating||h.isJscadConverting||(G("archive_single_downloaded",{has_injections:!!((N=h.injectionInput)!=null&&N.length),injections_count:((x=h.injectionInput)==null?void 0:x.length)||0,stored_configs_count:((y=h.configs)==null?void 0:y.length)||0,source:"subheader"}),Mi(h.results,E,h.injectionInput,h.debug,h.stlPreview))};return n.jsxs(n.Fragment,{children:[c&&n.jsx(Ni,{config:E,injections:h.injectionInput||[],onClose:()=>d(!1)}),n.jsxs(Zd,{children:[!h.showSettings&&n.jsxs(Jd,{children:[n.jsx(lt,{className:h.showConfig?"active":"",onClick:()=>h.setShowConfig(!0),"aria-label":"Show configuration panel","data-testid":"mobile-config-button",children:"Config"}),n.jsx(lt,{className:h.showConfig?"":"active",onClick:()=>h.setShowConfig(!1),"aria-label":"Show outputs panel","data-testid":"mobile-outputs-button",children:"Outputs"}),n.jsx(qd,{}),h.showConfig&&n.jsxs(n.Fragment,{children:[n.jsx(Yd,{onClick:()=>h.generateNow(E,h.injectionInput,{pointsonly:!1,isManual:!0}),"aria-label":"Generate configuration","data-testid":"mobile-generate-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"refresh"})}),n.jsx(us,{onClick:C,disabled:!E,"aria-label":"Share configuration","data-testid":"mobile-share-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"share"})}),n.jsx(lt,{onClick:z,"aria-label":"Download configuration","data-testid":"mobile-download-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]}),!h.showConfig&&n.jsxs(n.Fragment,{children:[n.jsx(us,{onClick:F,disabled:h.isGenerating||h.isJscadConverting,"aria-label":"Download archive of all generated files","data-testid":"mobile-download-outputs-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"archive"})}),n.jsx(lt,{onClick:()=>h.setShowDownloads(!h.showDownloads),"aria-label":h.showDownloads?"Hide downloads panel":"Show downloads panel","data-testid":"mobile-downloads-toggle-button",children:n.jsx("span",{className:"material-symbols-outlined",children:h.showDownloads?"expand_content":"collapse_content"})})]})]}),n.jsx(iu,{children:h.showSettings?n.jsxs(n.Fragment,{children:[n.jsx(Mn,{initialWidth:r(),minWidth:150,maxWidth:"70%",side:"left","data-testid":"settings-panel",style:{display:g&&k?"none":void 0},children:n.jsxs(nu,{children:[n.jsxs(tu,{children:[n.jsx(_t,{children:"General"}),n.jsxs(dt,{children:[n.jsx(et,{optionId:"autogen",label:"Auto-generate",description:"Automatically generate new outputs and update previews on changes.",setSelected:h.setAutoGen,checked:h.autoGen,"aria-label":"Enable auto-generate"}),n.jsx(et,{optionId:"autogen3d",label:"Auto-generate PCB & 3D",description:"Build 3D models and PCB files during generation (can be slow).",setSelected:h.setAutoGen3D,checked:h.autoGen3D,"aria-label":"Enable auto-generate PCB and 3D (slow)"}),n.jsx(et,{optionId:"debug",label:"Debug",description:"Include debug files in the outputs.",setSelected:h.setDebug,checked:h.debug,"aria-label":"Enable debug mode"})]}),n.jsx(_t,{children:"Previews (Experimental)"}),n.jsxs(dt,{children:[n.jsx(et,{optionId:"kicanvasPreview",label:"KiCad Preview",description:"Render interactive PCB layouts using KiCanvas.",setSelected:h.setKicanvasPreview,checked:h.kicanvasPreview,"aria-label":"Enable KiCad preview (experimental)"}),n.jsx(et,{optionId:"stlPreview",label:"STL Preview",description:"Render 3D preview of generated cases.",setSelected:h.setStlPreview,checked:h.stlPreview,"aria-label":"Enable STL preview (experimental)"})]}),n.jsx(_t,{children:"Experimental"}),n.jsxs(dt,{children:[n.jsx(et,{optionId:"autorouting",label:"Autorouting",description:"Route the tracks of a KiCad 8 PCB in your browser, on demand, with the Autoroute button of the PCB in Outputs.",setSelected:h.setAutorouting,checked:h.autorouting,"aria-label":"Enable autorouting (experimental)"}),h.autorouting&&!h.autoGen3D&&n.jsx(ou,{children:"With Auto-generate PCB & 3D off, PCBs to route come only from Generate."})]}),h.autorouting&&n.jsx(Gd,{settings:h.autoroutingSettings,onChange:h.setAutoroutingSettings,onReset:h.resetAutoroutingSettings}),n.jsx(_t,{children:"Privacy"}),n.jsx(dt,{children:n.jsx(et,{optionId:"sendUsageMetrics",label:"Send Usage Metrics",description:L?"Help improve Ergogen Web UI by sharing usage statistics and telemetry. Your configs are not sent.":"Unavailable: this copy of Ergogen Web UI was built without an analytics tag ID, so no usage statistics are sent.",setSelected:h.setSendUsageMetrics,checked:L&&h.sendUsageMetrics,disabled:!L,"aria-label":"Send usage metrics"})}),e&&n.jsxs(n.Fragment,{children:[n.jsx(_t,{children:"Offline"}),n.jsx(dt,{children:n.jsx(fd,{isAvailable:e.isAvailable,isInstalled:e.isInstalled,isInstalling:e.isInstalling,onInstall:e.onInstall})})]})]}),n.jsx(Ol,{setInjectionToEdit:m,deleteInjection:M,injectionToEdit:l,onInjectionSelect:()=>b(!0),"data-testid":"injections-container"})]})}),n.jsx(hs,{$fullWidth:g&&k,children:n.jsxs(fs,{children:[k&&n.jsxs(ru,{children:[n.jsxs(nn,{as:"h4",style:{marginTop:0},children:[l.type?l.type.charAt(0).toUpperCase()+l.type.slice(1):"Footprint"," ","name"]}),n.jsx(su,{onClick:()=>{b(!1),m({key:-1,type:"",name:"",content:""})},"aria-label":"Close editor","data-testid":"mobile-editor-close",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),!k&&n.jsxs(nn,{as:"h4",children:[l.type?l.type.charAt(0).toUpperCase()+l.type.slice(1):"Footprint"," ","name"]}),n.jsx(Xl,{value:l.name,onChange:O,disabled:l.key===-1,"aria-label":`${l.type?l.type.charAt(0).toUpperCase()+l.type.slice(1):"Footprint"} name`,"data-testid":"footprint-name-input"}),n.jsxs(nn,{as:"h4",children:[l.type?l.type.charAt(0).toUpperCase()+l.type.slice(1):"Footprint"," ","code"]}),n.jsx(Jc,{injection:l,setInjection:m,options:{readOnly:l.key===-1}})]})})]}):n.jsxs(n.Fragment,{children:[h.showConfig&&n.jsx(Mn,{initialWidth:t(),minWidth:250,maxWidth:"60%",side:"left","data-testid":"config-panel",children:n.jsxs(fs,{children:[n.jsx(eu,{"data-testid":"config-editor"}),n.jsxs(Xd,{children:[n.jsx(At,{onClick:()=>h.generateNow(E,h.injectionInput,{pointsonly:!1,isManual:!0}),"aria-label":"Generate configuration","data-testid":"generate-button",children:n.jsxs("span",{style:{display:"flex",alignItems:"center",width:"100%",justifyContent:"center"},children:[n.jsx("span",{children:"Generate"}),n.jsx(Vd,{children:Hd()})]})}),n.jsx(lt,{onClick:z,"aria-label":"Download configuration","data-testid":"download-config-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]})]})}),n.jsx(hs,{$fullWidth:!h.showConfig,children:h.showDownloads?n.jsxs(n.Fragment,{children:[n.jsx(gs,{children:n.jsx(ps,{"data-testid":`${P.key}-file-preview`,previewExtension:P.extension,previewKey:`${P.key}-${h.resultsVersion}`,previewContent:P.content})}),n.jsx(Mn,{initialWidth:o(),minWidth:105,maxWidth:"30%",side:"right","data-testid":"downloads-panel",children:n.jsx(Qd,{children:n.jsx(gl,{setPreview:f,previewKey:P.key,"data-testid":"downloads-container"})})})]}):n.jsx(gs,{children:n.jsx(ps,{"data-testid":`${P.key}-file-preview`,previewExtension:P.extension,previewKey:`${P.key}-${h.resultsVersion}`,previewContent:P.content})})})]})})]})]})},Wi=e=>`meta:
  engine: ${e}
units:
points:
  zones:
    matrix:
outlines:
pcbs:
cases:
`,oo={label:"Empty YAML configuration",author:"ceoloide",value:Wi("4.3.0")},cu={label:"Absolem",author:"MrZealot",value:`meta:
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
    distance: 223.7529778`},lu={label:"Atreus",author:"MrZealot",value:`meta:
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
`},du={label:"A. Dux",author:"tapioki",value:`meta:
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
`},uu={label:"Corney Island",author:"ceoloide",value:`meta:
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
          rotate: 90`},fu={label:"Wubbo",author:"cache.works",value:`meta:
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
`},pu={label:"Sweep-like",author:"jcmkk3",value:`meta:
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
`},hu={label:"Reviung41",author:"jcmkk3",value:`meta:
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
`},gu={label:"Tiny20",author:"enzocoralc",value:`meta:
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
`},mu={label:"Alpha",author:"jcmkk3",value:`meta:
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
`},bu={label:"Plank",author:"cache.works",value:`meta:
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
`},wu={label:"Curly-45",author:"peterjc",value:`meta:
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
`},yu={label:"Briefs 56",author:"ceoloide",value:`# Inspired by the Dygma Sonsei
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
`},xu={label:"Willy 50",author:"ceoloide",value:`# Inspired by the Keychron Orca Echo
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
`},ku=[oo],_u=[cu,lu],vu=[du,uu,pu,hu,gu],ju=[fu,mu,bu,wu,yu,xu],$u=[{label:"Empty configurations",options:ku},{label:"Simple (points only)",options:_u},{label:"Complete (with pcb)",options:vu},{label:"Miscellaneous",options:ju}],Su=e=>{var r;const t=je.load(e.value),o=((r=t==null?void 0:t.meta)==null?void 0:r.engine)??(t==null?void 0:t["meta.engine"]);return o===null?void 0:o},Fi=(e,t=Ot())=>{const o=Su(e);return o===void 0?!0:typeof o=="string"&&Wa(t,o)},Cu=(e=Ot())=>$u.map(t=>({...t,options:t.options.filter(o=>Fi(o,e))})).filter(t=>t.options.length>0),Eu=e=>Fi(oo,e)?oo.value:Wi(e),Ru=async e=>new Promise((t,o)=>{const r=new FileReader;r.onload=s=>{var a;(a=s.target)!=null&&a.result&&typeof s.target.result=="string"?t(s.target.result):o(new Error("Failed to read file as text"))},r.onerror=()=>o(new Error("Failed to read file")),r.readAsText(e)}),Iu=async e=>{const o=e.name.toLowerCase().split(".").pop(),r=o==="zip"||o==="ekb";if(Hn(e.size,r),o==="yaml"||o==="yml"||o==="json")return{config:await Ru(e),footprints:[],outlines:[],templates:[]};if(r){const s=await e.arrayBuffer(),a=await Ka(s),c=a.injections.filter(l=>l.type==="footprint").map(l=>({name:l.name,content:l.content})),d=a.injections.filter(l=>l.type==="outline").map(l=>({name:l.name,content:l.content})),f=a.injections.filter(l=>l.type==="template").map(l=>({name:l.name,content:l.content}));return{config:a.config,footprints:c,outlines:d,templates:f}}else throw new Error("Unsupported file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb")},Ti=()=>n.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",fill:"currentColor",className:"bi bi-github",viewBox:"0 0 98 96",children:n.jsx("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z",fill:"currentColor"})}),Lu=()=>n.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 4.2333332 4.2333335",version:"1.1",fill:"currentColor",children:[n.jsxs("defs",{children:[n.jsxs("linearGradient",{id:"linearGradient6924-6",children:[n.jsx("stop",{style:{stopColor:"#ffffff",stopOpacity:0},offset:"0"}),n.jsx("stop",{offset:"0.49517274",style:{stopColor:"#ffffff",stopOpacity:.3}}),n.jsx("stop",{style:{stopColor:"#ffffff",stopOpacity:.3},offset:"1"})]}),n.jsx("linearGradient",{id:"linearGradient6918-3",x1:"42519.285",y1:"-7078.7891",x2:"42575.336",y2:"-6966.9307",gradientUnits:"userSpaceOnUse",href:"#linearGradient6924-6"})]}),n.jsxs("g",{transform:"matrix(0.06551432,0,0,0.06551432,-2.232417,-1.431776)",children:[n.jsx("path",{id:"path6733-5",style:{fontVariationSettings:"normal",opacity:1,vectorEffect:"none",fill:"url(#linearGradient6918-3)",fillOpacity:1,stroke:"none",strokeWidth:3.67846,strokeLinecap:"butt",strokeLinejoin:"miter",strokeMiterlimit:2,strokeDashoffset:0,strokeOpacity:1,paintOrder:"stroke markers fill",stopColor:"#000000",stopOpacity:1},d:"m 42519.285,-7078.7891 a 0.76086879,0.56791688 0 0 0 -0.738,0.6739 l 33.586,125.8886 a 87.182358,87.182358 0 0 0 39.381,-33.7636 l -71.565,-92.5196 a 0.76086879,0.56791688 0 0 0 -0.664,-0.2793 z",transform:"matrix(0.37058478,0,0,0.37058478,-15690.065,2662.0533)"}),n.jsx("path",{id:"path360787",style:{opacity:1,fill:"#ffffff",fillOpacity:1,strokeWidth:17.0055,paintOrder:"markers fill stroke",stopColor:"#000000"},d:"m 11249.461,-1883.6961 c -12.74,0 -23.067,10.3275 -23.067,23.0671 0,4.3335 1.22,8.5795 3.522,12.2514 l 19.232,-24.8636 c 0.138,-0.1796 0.486,-0.1796 0.624,0 l 19.233,24.8646 c 2.302,-3.6721 3.523,-7.9185 3.523,-12.2524 0,-12.7396 -10.327,-23.0671 -23.067,-23.0671 z",transform:"matrix(1.4006354,0,0,1.4006354,-15690.065,2662.0533)"})]})]}),Pu=()=>n.jsx("svg",{width:"16",height:"16",viewBox:"0 0 212 212",fill:"none",stroke:"currentColor",children:n.jsxs("g",{transform:"translate(6,6)",children:[n.jsx("path",{d:"M58 168 v-98 a50 50 0 0 1 50-50 h20",strokeWidth:"25"}),n.jsx("path",{d:"M58 168 v-30 a50 50 0 0 1 50-50 h20",strokeWidth:"25"}),n.jsx("circle",{cx:"142",cy:"20",r:"18",strokeWidth:"15"}),n.jsx("circle",{cx:"142",cy:"88",r:"18",strokeWidth:"15"}),n.jsx("circle",{cx:"58",cy:"180",r:"18",strokeWidth:"15"})]})}),ro=p.div`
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
`,Au=p.div`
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
`,Du=p.div`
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
`,Nu=p.div`
  background-color: ${i.colors.backgroundLight};
  border: 3px dashed ${i.colors.accent};
  border-radius: 8px;
  padding: 2rem;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.text};
  text-align: center;
`,zu=p.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;

  @media (max-width: 640px) {
    padding: 1rem 0.5rem;
  }
`,Ou=p.h1`
  font-size: ${i.fontSizes.h1};
  text-align: center;
  margin-bottom: 1rem;
`,Mu=p.p`
  font-size: ${i.fontSizes.lg};
  text-align: center;
  margin-bottom: 3rem;
  color: ${i.colors.textDark};
`,Wu=p.div`
  display: flex;
  gap: 2rem;
  margin-bottom: 3rem;
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: 900px) {
    flex-direction: column;
    gap: 1.5rem;
  }
`,Wn=p.div`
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
`,Fu=p.div`
  display: flex;
  gap: 0.5rem;
  width: 100%;
  min-width: 0;

  button {
    flex-shrink: 0;
  }
`,Tu=p.div`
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
`,Uu=p.div`
  position: relative;
  display: flex;
  align-items: center;
  flex-shrink: 0;
  user-select: none;
`,Bu=p.button`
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
`,Gu=p.div`
  width: 1px;
  background-color: ${i.colors.border};
  margin: 0.75rem 0;
  flex-shrink: 0;
`,Ku=p.input`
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
`,Vu=p.div`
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
`,Hu=p.div`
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
`,Ju=p(ke)`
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

  ${ro} {
    margin-right: 0;
  }
`,qu=p.input`
  display: none;
`,ms=p.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
`,bs=p.div`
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
`,Yu=p.img`
  width: 100%;
  height: 150px;
  object-fit: contain;
  padding: 8px;
  box-sizing: border-box;
  background-color: ${i.colors.backgroundLighter};
`,ws=p.div`
  padding: 1rem;
  font-weight: ${i.fontWeights.semiBold};
  text-align: center;
`,Xu=p.div`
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
`,Zu=p.div`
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
`,ys=[{value:"github",name:"GitHub",Icon:Ti},{value:"codeberg",name:"Codeberg",Icon:Lu},{value:"forgejo",name:"Forgejo",Icon:Pu}],Qu=e=>e==null?void 0:e.focus(),ef=()=>{const e=Ot(),t=u.useMemo(()=>Cu(e).flatMap($=>$.options).filter($=>$.label!=="Empty YAML configuration"),[e]),o=Eu(e),r=so(),s=Oe(),[a,c]=u.useState(""),[d,f]=u.useState("github"),[l,m]=u.useState(!1),[g,b]=u.useState(!1),k=l||g,[_,h]=u.useState(!1),L=u.useRef(null),E=u.useRef(null),[P,I]=u.useState(!1),{name:j,Icon:O}=ys.find(({value:$})=>$===d),M=()=>{var $;($=E.current)==null||$.focus(),I(!1)},z=$=>{f($),M()},C=$=>{($.key==="ArrowDown"||$.key==="ArrowUp")&&($.preventDefault(),I(!0))},F=($,Z)=>{if($.key==="Tab"){M();return}const{previousElementSibling:q,nextElementSibling:ae}=$.currentTarget;switch($.key){case"ArrowDown":ae==null||ae.focus();break;case"ArrowUp":q==null||q.focus();break;case"Enter":case" ":z(Z);break;case"Escape":M();break;default:return}$.preventDefault()},N=u.useRef(!0),x=u.useRef(0),y=u.useRef(!1),D=u.useRef(s);D.current=s,u.useEffect(()=>{N.current=!0;const $=Z=>{L.current&&!L.current.contains(Z.target)&&I(!1)};return document.addEventListener("mousedown",$),()=>{var Z;N.current=!1,y.current&&(y.current=!1,(Z=D.current)==null||Z.setIsGenerating(!1)),document.removeEventListener("mousedown",$)}},[]);const[T,R]=u.useState(!1),A=$=>{c($),$.includes("github.com/")?f("github"):$.includes("codeberg.org/")?f("codeberg"):($.startsWith("http://")||$.startsWith("https://")||$.includes("/")&&!$.includes("github.com/")&&!$.includes("codeberg.org/")&&$.split("/")[0].includes("."))&&f("forgejo")},{currentConflict:U,processInjectionsWithConflictResolution:K,handleConflictResolution:re,handleConflictCancel:ne,clearConflicts:H}=fn({setInjectionInput:$=>s==null?void 0:s.setInjectionInput($),setConfigInput:$=>{s==null||s.createNewConfig($)},generateNow:async($,Z,q)=>{y.current=!1,s&&($||s.setIsGenerating(!1),await s.generateNow($,Z,q))},getCurrentInjections:()=>(s==null?void 0:s.injectionInput)||[],onConflictPause:()=>{y.current=!1,s==null||s.setIsGenerating(!1)},onComplete:async()=>{h(!0)},setError:$=>s==null?void 0:s.setError($)});u.useEffect(()=>{const $=new URLSearchParams(window.location.search),Z=$.has("github")||$.has("codeberg")||$.has("forgejo")||$.has("gitea");!U&&(_||Z)&&(s!=null&&s.configInput)&&(r("/"),h(!1))},[_,U,s==null?void 0:s.configInput,r]),u.useEffect(()=>{var $;($=s==null?void 0:s.pruneDeletedConfigs)==null||$.call(s)},[s]);const W=async $=>{if(s){x.current+=1,H(),b(!1),m(!1),y.current&&(y.current=!1,s.setIsGenerating(!1));const Z=$===o;let q="unknown";if(Z)q="empty_configuration";else{const ae=t.find(le=>le.value===$);ae&&(q=ae.label.toLowerCase().replace(/\s+/g,"_"))}G("example_loaded",{example_name:q,is_empty:Z}),s.createNewConfig($),await s.generateNow($,s.injectionInput,{pointsonly:!1}),h(!0)}},ee=async $=>{if(s){const Z=s.configs.find(q=>q.id===$);Z&&(x.current+=1,H(),b(!1),m(!1),y.current&&(y.current=!1,s.setIsGenerating(!1)),s.selectConfig($),G("saved_config_loaded",{stored_configs_count:s.configs.length}),await s.generateNow(Z.config,s.injectionInput,{pointsonly:!1}),h(!0))}},oe=[...(s==null?void 0:s.configs)||[]].sort(($,Z)=>new Date(Z.updatedAt).getTime()-new Date($.updatedAt).getTime()).slice(0,4),ue=async($,Z,q,ae,le=null,te)=>{if(!s)throw new Error("Configuration context not available");const Ie=ri($,Z,q);await K(Ie,ae,le,te)},ye=async($,Z)=>{await re($,Z)},_e=()=>{y.current=!1,ne(),m(!1),b(!1),s==null||s.setIsGenerating(!1)},$e=()=>{if(!a||!s)return;const{setError:$,clearError:Z,setIsGenerating:q}=s,ae=++x.current;H(),m(!1),b(!0),q(!0),Z(),G("repo_loaded",{provider:d});const le=li(d,a);if("error"in le){y.current=!1,$(le.error),se(le.error,!1,"repository_load","REPOSITORY_LOAD_FAILED"),b(!1),q(!1);return}y.current=!0,ai(le.url).then(async te=>{if(!(!N.current||ae!==x.current)&&s){te.rateLimitWarning&&$(te.rateLimitWarning);try{await ue(te.footprints,te.outlines,te.templates||[],te.config)}catch(Ie){throw new Error(`Failed to process footprints: ${Ie instanceof Error?Ie.message:"Unknown error"}`)}}}).catch(te=>{if(!N.current||ae!==x.current)return;y.current=!1,$(`Failed to load from ${d==="github"?"GitHub":d==="codeberg"?"Codeberg":"Forgejo/Gitea"} repository: ${te.message}`),se(te,!1,"repository_load","REPOSITORY_LOAD_FAILED"),s==null||s.setInfo(null),b(!1),q(!1)}).finally(()=>{N.current&&ae===x.current&&b(!1)})},De=u.useRef(null),Ne=()=>{var $;($=De.current)==null||$.click()},tt=async $=>{if(!s)return;const{setError:Z,clearError:q,setIsGenerating:ae}=s,le=++x.current;H(),b(!1),m(!0),ae(!0),y.current=!0,q(),G("local_file_loaded",{file_type:Ea($.name),file_size:$.size});try{const te=await Iu($);if(!N.current||le!==x.current)return;await ue(te.footprints,te.outlines,te.templates||[],te.config)}catch(te){if(!N.current||le!==x.current)return;y.current=!1,Z(`Failed to load local file: ${te instanceof Error?te.message:"Unknown error"}`),se(te instanceof Error?te:String(te),!1,"local_file","LOCAL_FILE_LOAD_FAILED"),s.setInfo(null),m(!1),ae(!1)}finally{N.current&&le===x.current&&m(!1)}},Wt=async $=>{var q;const Z=(q=$.target.files)==null?void 0:q[0];Z&&($.target.value="",await tt(Z))},Ft=$=>{$.preventDefault(),$.stopPropagation(),!k&&R(!0)},nt=$=>{$.preventDefault(),$.stopPropagation()},Re=$=>{if($.preventDefault(),$.stopPropagation(),k)return;const Z=$.currentTarget,q=$.relatedTarget;(!q||!Z.contains(q))&&R(!1)},Tt=async $=>{if($.preventDefault(),$.stopPropagation(),k)return;R(!1);const Z=Array.from($.dataTransfer.files),q=[".yaml",".yml",".json",".zip",".ekb"],ae=Z.find(le=>{const te=le.name.toLowerCase();return q.some(Ie=>te.endsWith(Ie))});if(ae)await tt(ae);else if(Z.length>0&&s){const le="Invalid file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb";s.setError(le),se(le,!1,"local_file","LOCAL_FILE_LOAD_FAILED")}};return n.jsxs(Au,{$isDragging:T,onDragEnter:Ft,onDragOver:nt,onDragLeave:Re,onDrop:Tt,"data-testid":"welcome-page-wrapper",children:[n.jsx(Du,{$isVisible:T,children:n.jsx(Nu,{children:"Drop file here to load configuration"})}),U&&n.jsx(cn,{injectionName:U.name,injectionType:U.type,onResolve:ye,onCancel:_e,"data-testid":"conflict-dialog"}),n.jsxs(zu,{children:[n.jsx(Ou,{children:"Ergogen Web UI"}),n.jsxs(Mu,{children:["A web-based interface for Ergogen, the ergonomic keyboard generator.",n.jsx("br",{}),"Start a new design below."]}),n.jsxs(Wu,{children:[n.jsxs(Wn,{children:[n.jsx("h2",{children:"Start Fresh"}),n.jsx("p",{children:"Begin with a completely blank slate."}),n.jsx(ke,{onClick:()=>W(o),"aria-label":"Start with empty configuration","data-testid":"empty-config-button",children:"Empty Configuration"})]}),n.jsxs(Wn,{children:[n.jsx("h2",{children:"From Local File"}),n.jsx("p",{children:"Load a configuration from your computer. Supports *.yaml, *.json, *.zip, and *.ekb files."}),n.jsx(qu,{ref:De,type:"file",accept:".yaml,.yml,.json,.zip,.ekb",onChange:Wt,disabled:k,"aria-label":"Select local file to load","data-testid":"local-file-input"}),n.jsx(ke,{onClick:Ne,disabled:k,"aria-label":"Select local file to load","data-testid":"local-file-button",children:l?n.jsxs(n.Fragment,{children:[n.jsx(ro,{})," Loading..."]}):"Choose File"})]}),n.jsxs(Wn,{children:[n.jsx("h2",{children:"From Repo"}),n.jsx("p",{children:'Link to a YAML config file on a Git provider (e.g. GitHub, Codeberg, Forgejo), or simply a repository name like "user/repo".'}),n.jsx(Fu,{children:n.jsxs(Tu,{children:[n.jsxs(Uu,{ref:L,children:[n.jsxs(Bu,{ref:E,type:"button",onClick:()=>I(!P),onKeyDown:C,disabled:k,"aria-label":`Repository provider source: ${j}`,"aria-haspopup":"listbox","aria-expanded":P,children:[n.jsx(O,{}),n.jsx("span",{className:"material-symbols-outlined",children:"arrow_drop_down"})]}),P&&n.jsx(Vu,{role:"listbox","aria-label":"Repository provider source",children:ys.map(({value:$,name:Z,Icon:q})=>n.jsxs(Hu,{ref:$===d?Qu:void 0,role:"option","aria-selected":$===d,tabIndex:-1,$active:$===d,onClick:()=>z($),onKeyDown:ae=>F(ae,$),children:[n.jsx(q,{}),Z]},$))})]}),n.jsx(Gu,{}),n.jsx(Ku,{placeholder:d==="forgejo"?"host/user/repo":"user/repo",value:a,onChange:$=>A($.target.value),onKeyDown:$=>{$.key==="Enter"&&!k&&a.trim()!==""&&($.preventDefault(),$e())},disabled:k,"aria-label":"Repository URL or path","data-testid":"repo-input"}),n.jsx(Ju,{onClick:$e,disabled:k||!a,"aria-label":"Load configuration from repository","data-testid":"repo-load-button",children:g?n.jsx(ro,{}):n.jsx("span",{className:"material-symbols-outlined",style:{display:"block"},children:"cloud_download"})})]})})]})]}),oe.length>0&&n.jsxs(n.Fragment,{children:[n.jsx("h2",{style:{textAlign:"center",marginBottom:"2rem",fontSize:i.fontSizes.h2},children:"Pick up where you left"}),n.jsx(ms,{style:{marginBottom:"3rem"},children:oe.map($=>n.jsxs(bs,{onClick:()=>ee($.id),"aria-label":`Load ${$.name} configuration`,"data-testid":`saved-config-${$.name.toLowerCase().replace(/\s+/g,"-")}`,children:[$.previewSvg?n.jsx(Xu,{dangerouslySetInnerHTML:{__html:$.previewSvg}}):n.jsx(Zu,{children:n.jsx("span",{className:"material-symbols-outlined",children:"keyboard_off"})}),n.jsx(ws,{children:$.name})]},$.id))})]}),t.length>0&&n.jsxs(n.Fragment,{children:[n.jsx("h2",{style:{textAlign:"center",marginBottom:"2rem",fontSize:i.fontSizes.h2},children:"Or start from an example"}),n.jsx(ms,{children:t.map($=>n.jsxs(bs,{onClick:()=>W($.value),"aria-label":`Load ${$.label} example`,"data-testid":`example-${$.label.toLowerCase().replace(/\s+/g,"-")}`,children:[n.jsx(Yu,{src:`/images/previews/${$.label.toLowerCase().replace(/[\s()]/g,"_")}.svg`,alt:`${$.label} preview`}),n.jsx(ws,{children:$.label})]},$.label))})]})]})]})},Ui=({versionInfo:e,"data-testid":t})=>{const[o,r]=u.useState(!1),s=u.useRef(null),a=()=>{s.current&&clearTimeout(s.current),r(!0)},c=()=>{s.current=setTimeout(()=>{r(!1)},250)},d=()=>{s.current&&clearTimeout(s.current)},f=()=>{s.current=setTimeout(()=>{r(!1)},250)},l=m=>{m.stopPropagation(),r(g=>!g)};return u.useEffect(()=>{if(!o)return;const m=()=>{r(!1)};return window.addEventListener("click",m),()=>{window.removeEventListener("click",m)}},[o]),u.useEffect(()=>()=>{s.current&&clearTimeout(s.current)},[]),n.jsxs(tf,{onMouseEnter:a,onMouseLeave:c,"data-testid":t,children:[n.jsx(nf,{onClick:l,"data-testid":t&&`${t}-badge`,"aria-label":"Custom Ergogen version indicator",children:n.jsx("span",{className:"material-symbols-outlined",children:"science"})}),o&&n.jsxs(of,{onMouseEnter:d,onMouseLeave:f,onClick:m=>m.stopPropagation(),"data-testid":t&&`${t}-popover`,children:[n.jsx(rf,{children:"Custom Ergogen Version"}),n.jsx(sf,{children:"This website is running a custom version of Ergogen for development and preview purposes."}),n.jsxs(af,{href:e.url,target:"_blank",rel:"noopener noreferrer","data-testid":t&&`${t}-link`,children:[n.jsx("span",{children:e.label}),n.jsx("span",{className:"material-symbols-outlined open-icon",children:"open_in_new"})]})]})]})},tf=p.span`
  position: relative;
  display: inline-flex;
  align-items: center;
  transform: translateY(-5px);
`,nf=p.span`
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
`,of=p.div`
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
`,rf=p.div`
  font-size: 12px;
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
`,sf=p.div`
  font-size: 11px;
  color: ${i.colors.textDark};
  line-height: 1.4;
`,af=p.a`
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
`,cf=ln`
  0%   { box-shadow: 0 0 0 0   ${i.colors.accent}99; }
  70%  { box-shadow: 0 0 0 6px ${i.colors.accent}00; }
  100% { box-shadow: 0 0 0 0   ${i.colors.accent}00; }
`,lf=ln`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,df=p.button`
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
  animation: ${cf} ${e=>e.$isUpdating?"0.6s":"2s"}
    ease-out infinite;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease;

  .material-symbols-outlined {
    font-size: 14px !important;
    ${e=>e.$isUpdating&&Ws`
        animation: ${lf} 1s linear infinite;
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
`,uf=({onClick:e,"data-testid":t})=>{const[o,r]=u.useState(!1),s=()=>{r(!0),e()};return n.jsxs(df,{onClick:s,disabled:o,$isUpdating:o,"aria-label":o?"Updating version...":"Update available — click to reload and apply","data-testid":t??"update-chip",children:[n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:o?"sync":"update"}),o?"Updating version...":"Update Available"]})},ff=p.header`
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
`,pf=p.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-direction: row;
  flex-grow: 1;
  min-width: 0;
  width: 100%;
`,hf=p.div`
  display: flex;
  align-items: center;
  gap: 10px;
`,gf=p.div`
  display: flex;
  align-items: center;
  gap: 6px;
`,mf=p.div`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
  display: flex;
  align-items: center;
  @media (max-width: 639px) {
    display: none;
  }
`,gn=p.button`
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
`,bf=p(gn)`
  flex-shrink: 0;
`,wf=p(gn)`
  background-color: ${i.colors.accent};
  border-color: ${i.colors.accent};

  &:hover {
    background-color: ${i.colors.accentDark};
    border-color: ${i.colors.accentDarker};
  }

  @media (max-width: 375px) {
    display: none;
  }
`,yf=p.span`
  @media (max-width: 510px) {
    display: none;
  }
`,xs=p(gn)`
  @media (max-width: 475px) {
    display: none;
  }
`,xf=p(Bs)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,kf=p.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,_f=({onUpdate:e})=>{const t=Oe(),o=so(),r=Us(),{activeConfigId:s,activeConfigName:a,configs:c,isPreview:d,renameConfig:f,duplicateConfig:l,deleteConfig:m,savePreviewConfig:g}=t||{},[b,k]=u.useState(!1),[_,h]=u.useState(!1),[L,E]=u.useState(""),P=()=>{a&&s&&(E(a),h(!0))},I=R=>{R&&R.stopPropagation(),!(f&&s&&L.trim()&&!f(s,L.trim()))&&h(!1)},j=R=>{R&&R.stopPropagation(),h(!1)},O=R=>{R.key==="Enter"?I():R.key==="Escape"&&h(!1)},M=R=>{R.stopPropagation(),l&&s&&l(s)},z=R=>{R.stopPropagation(),s&&a&&m&&window.confirm(`Are you sure you want to delete "${a}"?`)&&(m(s),(c&&c.length<=1||s)&&o("/new"))},C=()=>{t==null||t.setShowSettings(!(t!=null&&t.showSettings))},F=()=>{t==null||t.setShowSettings(!1),t==null||t.selectConfig(null),o("/new")},N=Xn(t),x=()=>{var R,A,U;!(t!=null&&t.results)||!N||t!=null&&t.isGenerating||t!=null&&t.isJscadConverting||(G("archive_single_downloaded",{has_injections:!!((R=t.injectionInput)!=null&&R.length),injections_count:((A=t.injectionInput)==null?void 0:A.length)||0,stored_configs_count:((U=t.configs)==null?void 0:U.length)||0,source:"header"}),Mi(t.results,N,t.injectionInput,t.debug,t.stlPreview))},y=()=>{var R,A;!t||!N||(G("share_button_clicked",{has_injections:!!((R=t.injectionInput)!=null&&R.length),injections_count:((A=t.injectionInput)==null?void 0:A.length)||0,source:"header"}),k(!0))},D=()=>{t==null||t.setShowSideNav(!(t!=null&&t.showSideNav))},T=u.useMemo(()=>lo("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935"),[]);return n.jsxs(n.Fragment,{children:[b&&n.jsx(Ni,{config:N,injections:(t==null?void 0:t.injectionInput)||[],onClose:()=>k(!1),"data-testid":"share-dialog"}),n.jsxs(ff,{children:[n.jsxs(pf,{children:[n.jsx(bf,{onClick:D,"aria-label":t!=null&&t.showSideNav?"Hide navigation panel":"Show navigation panel","data-testid":"side-nav-toggle-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"side_navigation"})}),n.jsxs(gf,{children:[n.jsx(xf,{to:"/","aria-label":"Go to home page","data-testid":"logo-button",children:n.jsx(kf,{src:"/ergogen.png",alt:"Ergogen logo"})}),n.jsxs(mf,{children:["Ergogen",T.isCustom&&n.jsx(Ui,{versionInfo:T,"data-testid":"header-dev-chip"})]})]}),a&&n.jsxs(n.Fragment,{children:[n.jsx(jf,{children:"/"}),n.jsxs(vf,{"data-testid":"header-active-config-name",$isEditing:_,onClick:!_&&!d?P:void 0,children:[d&&n.jsx(Sf,{"data-testid":"header-shared-icon",children:n.jsx("span",{className:"material-symbols-outlined",children:"link"})}),_?n.jsxs(n.Fragment,{children:[n.jsx($f,{type:"text",value:L,onChange:R=>E(R.target.value),onBlur:I,onKeyDown:O,autoFocus:!0,"data-testid":"header-config-name-input","aria-label":"Edit configuration name"}),n.jsxs(Fn,{className:"header-actions-always-visible",children:[n.jsx(It,{onMouseDown:R=>{R.preventDefault()},onClick:I,"aria-label":"Confirm rename","data-testid":"header-confirm-rename-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"check"})}),n.jsx(It,{onMouseDown:R=>{R.preventDefault()},onClick:j,"aria-label":"Cancel rename","data-testid":"header-cancel-rename-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]})]}):d?n.jsxs(n.Fragment,{children:[n.jsx(_s,{"data-testid":"header-config-name-text",children:a}),n.jsx(Fn,{className:"header-actions-always-visible",children:n.jsx(It,{onClick:R=>{R.stopPropagation(),g==null||g()},"aria-label":"Save preview configuration","data-testid":"header-save-preview-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"save"})})})]}):n.jsxs(n.Fragment,{children:[n.jsx(_s,{title:"Click to rename","data-testid":"header-config-name-text",children:a}),n.jsxs(Fn,{className:"header-actions-hover",children:[n.jsx(It,{onClick:P,"aria-label":"Rename configuration","data-testid":"header-rename-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),n.jsx(ks,{onClick:M,"aria-label":"Duplicate configuration","data-testid":"header-duplicate-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"content_copy"})}),n.jsx(ks,{onClick:z,"aria-label":"Delete configuration","data-testid":"header-delete-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"delete"})})]})]})]})]})]}),n.jsxs(hf,{children:[e&&n.jsx(uf,{onClick:e,"data-testid":"header-update-chip"}),r.pathname==="/"&&n.jsxs(n.Fragment,{children:[n.jsxs(wf,{onClick:F,"aria-label":"Start new configuration","data-testid":"new-config-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"add_2"}),n.jsx(yf,{children:"New"})]}),n.jsx(xs,{onClick:x,disabled:(t==null?void 0:t.isGenerating)||(t==null?void 0:t.isJscadConverting),"aria-label":"Download archive of all generated files","data-testid":"header-download-outputs-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"archive"})}),n.jsx(xs,{onClick:y,disabled:!(t!=null&&t.configInput),"aria-label":"Share configuration","data-testid":"header-share-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"share"})})]}),r.pathname!=="/new"&&n.jsx(gn,{onClick:C,"aria-label":t!=null&&t.showSettings?"Hide settings panel":"Show settings panel","data-testid":"settings-button",children:n.jsx("span",{className:"material-symbols-outlined",children:t!=null&&t.showSettings?"keyboard_alt":"settings"})})]})]})]})},vf=p.div`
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
`,Fn=p.div`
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
`,It=p.button`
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
`,ks=p(It)`
  @media (max-width: 767px) {
    display: none;
  }
`,jf=p.span`
  color: ${i.colors.textDark};
  font-size: ${i.fontSizes.sm};
  font-weight: ${i.fontWeights.semiBold};
  user-select: none;
  @media (max-width: 639px) {
    display: none;
  }
`,_s=p.span`
  font-size: ${i.fontSizes.bodySmall};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.text};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  user-select: none;
`,$f=p.input`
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
`,Sf=p.div`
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
`,Cf=ln`
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(400%);
  }
`,Ef=p.div`
  position: fixed;
  top: 45px;
  left: 0;
  right: 0;
  width: 100%;
  height: 3px;
  background-color: transparent;
  overflow: hidden;
  z-index: 1000;
`,Rf=p.div`
  height: 100%;
  width: 25%;
  background-color: ${i.colors.accent};
  animation: ${Cf} 1.5s ease-in-out infinite;
`,If=({visible:e,"data-testid":t})=>e?n.jsx(Ef,{role:"progressbar","aria-label":"Loading","data-testid":t,children:n.jsx(Rf,{})}):null,Xt={info:{background:i.colors.info,text:i.colors.infoDark},warning:{background:i.colors.warning,text:i.colors.warningDark},error:{background:i.colors.error,text:i.colors.errorDark},success:{background:i.colors.success,text:i.colors.successDark}},jt=p.span.attrs({className:"material-symbols-outlined"})`
  font-size: ${i.fontSizes.iconLarge};
  margin-right: 1rem;
`,$t=p.div`
  display: flex;
  align-items: center;
  min-width: 0;
`,Lt=p.p`
  margin: 0;
  overflow-wrap: anywhere;

  /* A long message scrolls inside its banner, so the close button of every
     banner stays in view on a phone. */
  @media (max-width: 639px) {
    max-height: 8rem;
    overflow-y: auto;
  }
`,Lf=p(Lt)`
  white-space: pre-line;
`,St=p.div`
  flex-shrink: 0;
  padding: 1rem 1.5rem;
  border-radius: 4px;
  display: flex;
  align-items: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  color: ${({$type:e})=>Xt[e].text};
  background-color: ${({$type:e})=>Xt[e].background};
  border: 1px solid ${({$type:e})=>Xt[e].text};

  .material-symbols-outlined {
    color: ${({$type:e})=>Xt[e].text};
  }
`,Pf=p.div`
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
`,Ct=p.button`
  background: none;
  border: none;
  color: inherit;
  font-size: ${i.fontSizes.h3};
  cursor: pointer;
  padding: 0;
  line-height: 1;
  margin-left: auto;
  padding-left: 1rem;
`,Af=()=>{const e=Oe();if(!e)return null;const{error:t,deprecationWarning:o,skippedWarning:r,routingWarning:s,info:a,clearError:c,clearWarning:d,clearSkippedWarning:f,clearRoutingWarning:l,clearInfo:m}=e;return n.jsxs(Pf,{"data-testid":"banners-container",children:[a&&n.jsxs(St,{$type:"info","data-testid":"info-banner",children:[n.jsxs($t,{children:[n.jsx(jt,{children:"info"}),n.jsx(Lt,{children:a})]}),n.jsx(Ct,{onClick:m,"aria-label":"Close info message","data-testid":"close-info-banner",children:"×"})]}),o&&n.jsxs(St,{$type:"warning","data-testid":"warning-banner",children:[n.jsxs($t,{children:[n.jsx(jt,{children:"warning"}),n.jsx(Lt,{children:o})]}),n.jsx(Ct,{onClick:d,"aria-label":"Close warning message","data-testid":"close-warning-banner",children:"×"})]}),r&&n.jsxs(St,{$type:"warning","data-testid":"skipped-injections-banner",children:[n.jsxs($t,{children:[n.jsx(jt,{children:"warning"}),n.jsx(Lt,{children:r})]}),n.jsx(Ct,{onClick:f,"aria-label":"Close feature warning message","data-testid":"close-skipped-banner",children:"×"})]}),s&&n.jsxs(St,{$type:"warning",role:"status",children:[n.jsxs($t,{children:[n.jsx(jt,{children:"warning"}),n.jsx(Lf,{children:s})]}),n.jsx(Ct,{type:"button",onClick:l,"aria-label":"Close autorouting message",children:"×"})]}),t&&n.jsxs(St,{$type:"error","data-testid":"error-banner",children:[n.jsxs($t,{children:[n.jsx(jt,{children:"error"}),n.jsx(Lt,{children:t})]}),n.jsx(Ct,{onClick:c,"aria-label":"Close error message","data-testid":"close-error-banner",children:"×"})]})]})},Df=()=>n.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",fill:"currentColor",className:"bi bi-discord",viewBox:"0 0 16 16",children:n.jsx("path",{d:"M13.545 2.907a13.2 13.2 0 0 0-3.257-1.011.05.05 0 0 0-.052.025c-.141.25-.297.577-.406.833a12.2 12.2 0 0 0-3.658 0 8 8 0 0 0-.412-.833.05.05 0 0 0-.052-.025c-1.125.194-2.22.534-3.257 1.011a.04.04 0 0 0-.021.018C.356 6.024-.213 9.047.066 12.032q.003.022.021.037a13.3 13.3 0 0 0 3.995 2.02.05.05 0 0 0 .056-.019q.463-.63.818-1.329a.05.05 0 0 0-.01-.059l-.018-.011a9 9 0 0 1-1.248-.595.05.05 0 0 1-.02-.066l.015-.019q.127-.095.248-.195a.05.05 0 0 1 .051-.007c2.619 1.196 5.454 1.196 8.041 0a.05.05 0 0 1 .053.007q.121.1.248.195a.05.05 0 0 1-.004.085 8 8 0 0 1-1.249.594.05.05 0 0 0-.03.03.05.05 0 0 0 .003.041c.24.465.515.909.817 1.329a.05.05 0 0 0 .056.019 13.2 13.2 0 0 0 4.001-2.02.05.05 0 0 0 .021-.037c.334-3.451-.559-6.449-2.366-9.106a.03.03 0 0 0-.02-.019m-8.198 7.307c-.789 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.45.73 1.438 1.613 0 .888-.637 1.612-1.438 1.612m5.316 0c-.788 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.451.73 1.438 1.613 0 .888-.631 1.612-1.438 1.612"})}),vs=({label:e,version:t,url:o,isCustom:r=!1,"data-testid":s,devBadgeTestId:a})=>{const c=()=>{window.open(o,"_blank","noopener,noreferrer")};return n.jsxs(Nf,{onClick:c,$hasDevBadge:r,"aria-label":`View ${e==="Ergogen"?"Ergogen":`Ergogen ${e}`} ${t} on GitHub`,"data-testid":s,children:[n.jsx(Ti,{}),n.jsxs(zf,{children:[n.jsx(Of,{children:e}),n.jsx(Mf,{$isCustom:r,children:t})]}),r&&n.jsx(Wf,{"data-testid":a,children:n.jsx(Ff,{children:"DEV"})})]})},Nf=p.button`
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
`,zf=p.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  line-height: 1.1;
  min-width: 0;
`,Of=p.span`
  font-size: 10px;
  font-weight: ${i.fontWeights.bold};
  color: ${i.colors.white};
  white-space: nowrap;
`,Mf=p.span`
  font-size: 8px;
  color: ${e=>e.$isCustom?i.colors.accent:i.colors.textDark};
  white-space: nowrap;
`,Wf=p.div`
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
`,Ff=p.span`
  font-size: 8px;
  font-weight: ${i.fontWeights.bold};
  color: ${i.colors.accent};
  transform: rotate(-90deg);
  white-space: nowrap;
  line-height: 1;
`,Tf=({isOpen:e,onClose:t,"data-testid":o})=>{const r=u.useRef(e),[s,a]=u.useState(e),[c,d]=u.useState(360),f=u.useRef(!1),l=u.useRef(0),m=u.useRef(360),g=Oe(),b=so(),k=dn.version,{configs:_,activeConfigId:h,isPreview:L,selectConfig:E,renameConfig:P,duplicateConfig:I,deleteConfig:j,setIsBulkDownloadOpen:O}=g||{},[M,z]=u.useState(""),[C,F]=u.useState(null),[N,x]=u.useState(""),y=u.useMemo(()=>{if(!_)return[];let W=_;if(M.trim()){const ee=M.toLowerCase().split(/\s+/).filter(Boolean);ee.length>0&&(W=_.filter(X=>{const oe=X.name.toLowerCase();return ee.some(ue=>oe.includes(ue))}))}return[...W].sort((ee,X)=>{const oe=ee.updatedAt?new Date(ee.updatedAt).getTime():0,ue=X.updatedAt?new Date(X.updatedAt).getTime():0;if(oe!==ue)return ue-oe;const ye=ee.createdAt?new Date(ee.createdAt).getTime():0,_e=X.createdAt?new Date(X.createdAt).getTime():0;return ye!==_e?_e-ye:ee.name.localeCompare(X.name)})},[_,M]),D=()=>{E&&E(null),b("/new"),t()},T=()=>{G("bulk_download_dialog_opened",{stored_configs_count:(_==null?void 0:_.length)||0}),O&&O(!0),t()},R=W=>{E&&(E(W),b("/"),t())},A=(W,ee)=>{F(W),x(ee)},U=W=>{P&&N.trim()&&!P(W,N.trim())||F(null)},K=W=>{I&&I(W)},re=(W,ee)=>{if(window.confirm(`Are you sure you want to delete "${ee}"?`)&&j){j(W);const X=h===W,oe=_&&_.length<=1;!L&&(X||oe)&&(b("/new"),t())}};u.useEffect(()=>{const W=r.current;e&&!W?a(!0):!e&&W&&a(!1),e||(F(null),f.current&&(f.current=!1,document.body.style.cursor="",document.body.style.userSelect="")),r.current=e},[e]),u.useEffect(()=>{if(!M.trim())return;const W=setTimeout(()=>{G("search_performed",{query_length:M.trim().length})},1e3);return()=>clearTimeout(W)},[M]),u.useEffect(()=>{const W=ue=>{if(!f.current)return;const ye=ue.clientX-l.current,_e=m.current+ye,$e=Math.min(600,window.innerWidth*.9),De=Math.max(360,Math.min(_e,$e));d(De)},ee=()=>{f.current&&(f.current=!1,document.body.style.cursor="",document.body.style.userSelect="")},X=ue=>{if(!f.current)return;ue.preventDefault();const _e=ue.touches[0].clientX-l.current,$e=m.current+_e,De=Math.min(600,window.innerWidth*.9),Ne=Math.max(360,Math.min($e,De));d(Ne)},oe=()=>{f.current&&(f.current=!1,document.body.style.cursor="",document.body.style.userSelect="")};return window.addEventListener("mousemove",W),window.addEventListener("mouseup",ee),window.addEventListener("touchmove",X,{passive:!1}),window.addEventListener("touchend",oe),window.addEventListener("touchcancel",oe),()=>{window.removeEventListener("mousemove",W),window.removeEventListener("mouseup",ee),window.removeEventListener("touchmove",X),window.removeEventListener("touchend",oe),window.removeEventListener("touchcancel",oe),f.current&&(f.current=!1,document.body.style.cursor="",document.body.style.userSelect="")}},[]);const ne=W=>{W.preventDefault(),W.stopPropagation(),f.current=!0,m.current=c,"touches"in W?l.current=W.touches[0].clientX:l.current=W.clientX,document.body.style.cursor="col-resize",document.body.style.userSelect="none"};u.useEffect(()=>{if(!e)return;const W=ee=>{ee.key==="Escape"&&t()};return window.addEventListener("keydown",W),()=>{window.removeEventListener("keydown",W)}},[e,t]);const H=u.useMemo(()=>lo("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935"),[]);return u.useEffect(()=>(e?document.body.style.overflow="hidden":document.body.style.overflow="",()=>{document.body.style.overflow=""}),[e]),n.jsxs(n.Fragment,{children:[n.jsx(Uf,{"data-testid":o,onClick:t,$isOpen:e,$isOpening:s}),n.jsxs(Bf,{"data-testid":o&&`${o}-panel`,$isOpen:e,$isOpening:s,$width:c,onClick:W=>W.stopPropagation(),children:[n.jsx(hp,{onMouseDown:ne,onTouchStart:ne,"data-testid":o&&`${o}-resize-handle`}),n.jsxs(Gf,{children:[n.jsxs(Kf,{children:[n.jsx(Vf,{to:"/",onClick:t,"aria-label":"Go to home page","data-testid":"side-nav-logo-button",children:n.jsx(Hf,{src:"/ergogen.png",alt:"Ergogen logo"})}),n.jsxs(Jf,{onClick:t,children:["Ergogen",H.isCustom&&n.jsx(Ui,{versionInfo:H,"data-testid":"sidebar-dev-chip"})]})]}),n.jsx(qf,{onClick:t,"data-testid":o&&`${o}-close`,"aria-label":"Close navigation panel",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),n.jsxs(Yf,{children:[n.jsxs(Xf,{children:[n.jsxs(Zf,{onClick:D,"aria-label":"New","data-testid":"side-nav-new-config-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"add"}),n.jsx("span",{children:"New"})]}),_&&_.length>0&&n.jsxs(Qf,{onClick:T,"aria-label":"Download All","data-testid":"side-nav-download-all-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"download"}),n.jsx("span",{children:"Download All"})]})]}),n.jsxs(ep,{children:[n.jsx("span",{className:"material-symbols-outlined search-icon",children:"search"}),n.jsx(tp,{type:"text",placeholder:"Search configurations...",value:M,onChange:W=>z(W.target.value),"aria-label":"Search configurations"}),M&&n.jsx(np,{onClick:()=>z(""),children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),n.jsxs(op,{children:[n.jsx("span",{children:"Saved Configurations"}),n.jsx(rp,{children:y.length})]}),n.jsxs(sp,{children:[y.map(W=>{const ee=!L&&W.id===h,X=C===W.id;return n.jsx(ip,{$isActive:ee,"data-testid":`config-item-${W.id}`,children:X?n.jsxs(lp,{onSubmit:oe=>{oe.preventDefault(),U(W.id)},children:[n.jsx(dp,{type:"text",value:N,onChange:oe=>x(oe.target.value),autoFocus:!0,"aria-label":"Rename input"}),n.jsx(js,{type:"submit","aria-label":"Save name",children:n.jsx("span",{className:"material-symbols-outlined",children:"check"})}),n.jsx(js,{type:"button",onClick:()=>F(null),"aria-label":"Cancel rename",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}):n.jsxs(n.Fragment,{children:[n.jsxs(ap,{onClick:()=>R(W.id),$isActive:ee,title:W.name,children:[n.jsx("span",{className:"material-symbols-outlined",children:"description"}),n.jsx("span",{className:"config-title-text",children:W.name})]}),n.jsxs(cp,{$isActive:ee,children:[n.jsx(Tn,{onClick:()=>A(W.id,W.name),"aria-label":`Rename configuration ${W.name}`,children:n.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),n.jsx(Tn,{onClick:()=>K(W.id),"aria-label":`Duplicate configuration ${W.name}`,children:n.jsx("span",{className:"material-symbols-outlined",children:"content_copy"})}),n.jsx(Tn,{onClick:()=>re(W.id,W.name),"aria-label":`Delete configuration ${W.name}`,children:n.jsx("span",{className:"material-symbols-outlined",children:"delete"})})]})]})},W.id)}),y.length===0&&n.jsx(up,{children:"No configurations found"})]})]}),n.jsx(fp,{children:n.jsxs(pp,{children:[n.jsxs($s,{onClick:()=>{window.open("https://docs.ergogen.xyz/","_blank","noopener,noreferrer")},"aria-label":"Open documentation","data-testid":"side-nav-docs-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"description"}),n.jsx("span",{children:"Docs"})]}),n.jsx($s,{onClick:()=>{window.open("https://discord.ergogen.xyz","_blank","noopener,noreferrer")},"aria-label":"Join the Discord community","data-testid":"side-nav-discord-button",children:n.jsx(Df,{})}),n.jsx(vs,{label:"Web UI",version:k,url:"https://github.com/ceoloide/ergogen-gui","data-testid":"side-nav-gui-version-button"}),n.jsx(vs,{label:"Ergogen",version:H.displayText,url:H.url,isCustom:H.isCustom,"data-testid":"side-nav-ergogen-version-button",devBadgeTestId:"side-nav-ergogen-dev-badge"})]})})]})]})},Uf=p.div`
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
`,Bf=p.div`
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
`,Gf=p.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1rem;
  height: 3em;
  flex-shrink: 0;
  position: relative;
  z-index: 10;
`,Kf=p.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1;
  min-width: 0;
`,Vf=p(Bs)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,Hf=p.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,Jf=p.div`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
  cursor: pointer;
  display: flex;
  align-items: center;
`,qf=p.button`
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
`,Yf=p.div`
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
`,Xf=p.div`
  display: flex;
  gap: 10px;
  margin-bottom: 1rem;
  flex-shrink: 0;
`,Zf=p.button`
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
`,Qf=p.button`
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
`,ep=p.div`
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
`,tp=p.input`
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
`,np=p.button`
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
`,op=p.div`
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
`,rp=p.span`
  background-color: ${i.colors.border};
  color: ${i.colors.white};
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 10px;
  font-weight: ${i.fontWeights.semiBold};
`,sp=p.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow-y: auto;
  flex: 1;
`,ip=p.div`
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
`,ap=p.button`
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
`,cp=p.div.attrs({className:"item-actions-hover"})`
  display: flex;
  gap: 4px;
  opacity: ${e=>e.$isActive?1:0};
  transition: opacity 0.15s ease-in-out;

  @media (max-width: 1023px) {
    opacity: 1;
  }
`,Tn=p.button`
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
`,lp=p.form`
  display: flex;
  align-items: center;
  gap: 4px;
  width: 100%;
  height: 100%;
`,dp=p.input`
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
`,js=p.button`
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
`,up=p.div`
  text-align: center;
  color: ${i.colors.textDark};
  font-size: ${i.fontSizes.bodySmall};
  margin-top: 2rem;
  font-style: italic;
`,fp=p.div`
  padding: 8px 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
`,pp=p.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  width: 100%;
`,$s=p.button`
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
`,hp=p.div`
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
`,Bi=3e4,gp=e=>{try{const t=JSON.parse(e);if(t&&typeof t=="object")return t}catch{try{const t=je.load(e);if(t&&typeof t=="object")return t}catch{return e}}return e},mp=(e,t,o,r,s,a)=>new Promise((c,d)=>{if(s()){d(new Error("Aborted"));return}const f=ao();if(!f){d(new Je("GENERATION_WORKER_FAILED",{cause:"Failed to create Ergogen worker"}));return}r.add(f);let l=!1;const m=()=>{l||(l=!0,g(),d(new Error("Aborted")))},g=()=>{clearTimeout(b),a==null||a.removeEventListener("abort",m),f.terminate(),r.delete(f)};a==null||a.addEventListener("abort",m,{once:!0});const b=setTimeout(()=>{l||(l=!0,g(),d(new Je("GENERATION_WORKER_TIMEOUT",{cause:"Compilation timed out"})))},Bi);f.onmessage=_=>{if(l)return;const h=_.data;h.type==="error"?(l=!0,g(),d(new Je(h.code,{cause:h.error}))):h.type==="success"&&(l=!0,g(),c(h.results))},f.onerror=_=>{l||(l=!0,g(),d(new Je("GENERATION_WORKER_FAILED",{cause:_.message||"Worker crash"})))};const k={type:"generate",inputConfig:gp(e),injectionInput:t,requestId:`export-compile-${Date.now()}`,options:{debug:o}};f.postMessage(k)}),Zt=(e,t)=>se(t,!1,"bulk_download",e),bp=(e,t,o,r)=>new Promise(s=>{if(o()||!e.cases||Object.keys(e.cases).length===0){s(e);return}const a=Vs();if(!a){Zt("STL_WORKER_FAILED","Failed to create JSCAD worker"),s(e);return}t.add(a);let c=!1;const d=()=>{c||(c=!0,f(),s(e))},f=()=>{clearTimeout(l),r==null||r.removeEventListener("abort",d),a.terminate(),t.delete(a)};r==null||r.addEventListener("abort",d,{once:!0});const l=setTimeout(()=>{c||(c=!0,f(),Zt("STL_CONVERSION_FAILED","Conversion timed out"),s(e))},Bi);a.onmessage=m=>{if(c)return;const g=m.data;g.type==="success"?(c=!0,f(),s(g.results)):g.type==="error"&&(c=!0,f(),Zt("STL_CONVERSION_FAILED",g.error),s(e))},a.onerror=m=>{c||(c=!0,f(),Zt("STL_WORKER_FAILED",m.message||"Worker crash"),s(e))},a.postMessage({type:"batch_jscad_to_stl",results:e,configVersion:0})}),wp=async(e,t,o,r,s)=>{const a=fo(o),c={...t},d=[];for(const[f,l]of Object.entries(e)){if(s())break;const m=Object.values(c).find(b=>b.sourceName===f);if(m&&wi(m,e,a)==="fresh"||!hi(f,c,l))continue;const g=mi(f,Object.keys(e),c,{});try{const b=await r(l);if(b.pcb===l)continue;c[g]={sourceName:f,routedName:g,pcb:b.pcb,dsn:b.dsn,ses:b.ses,sourcePcb:l,settingsKey:a,status:b.status,unrouted:b.unrouted,stoppedBy:b.stoppedBy,durationMs:b.durationMs}}catch(b){if(s())break;if(b instanceof Ae&&b.reason==="no_nets")continue;const k=b instanceof Error?b.message:String(b);se(k,!1,"bulk_download",di(b)),d.push({routedName:g,message:k})}}return{entries:c,failures:d}},yp=async(e,t,o,r,s,a,c,d={})=>{var N,x;const f=new io,l=new Set,m=()=>{var y;return c()||((y=d.signal)==null?void 0:y.aborted)===!0};if(s){for(let y=0;y<e.length;y++){if(m())return;const D=e[y];a(y,e.length,D.name);const T=ds(l,D.name);f.file(`${T}.yaml`,D.config)}if(t&&t.length>0){if(m())return;to(f,t)}return m()?void 0:(a(e.length,e.length,"Creating ZIP..."),await no(f,"ergogen-config-all"),{succeededCount:e.length,failedCount:0})}const g=$i(t),b=e.map(y=>({configRecord:y,folderName:ds(l,y.name)})),k=new Set,_=new AbortController,h=()=>_.abort();(N=d.signal)==null||N.addEventListener("abort",h,{once:!0});const L=en(d.settings);let E,P=Promise.resolve();const I=y=>{const D=P.then(()=>{if(m())throw new Error("Aborted");return E??(E=ui()),E.routePcb(y,{settings:L,signal:_.signal})});return P=D.catch(()=>{}),D},j=new Set;let O=0,M=0,z=0;const C=Math.min(4,navigator.hardwareConcurrency||2),F=async({configRecord:y,folderName:D})=>{var R,A;if(m())return;j.add(y.name),a(O,e.length,Array.from(j).join(", "));const T=f.folder(D);if(!T){j.delete(y.name),O++,a(O,e.length,Array.from(j).join(", "));return}try{const U=await mp(y.config,g,o,k,m,_.signal);let K=U;if(r&&U.cases&&Object.keys(U.cases).length>0&&(K=await bp(U,k,m,_.signal)),m())return;const re=y.id!==void 0&&((R=d.existingRoutedByConfigId)==null?void 0:R[y.id])||{},{entries:ne,failures:H}=d.autorouteUnrouted?await wp(K.pcbs??{},re,L,I,m):{entries:re,failures:[]};if(m())return;T.file("config.yaml",y.config);const W=T.folder("outputs");if(W){Oi(W,y.config,bi(K,ne).results??K,o,r);for(const{routedName:ee,message:X}of H)(A=W.folder("pcbs"))==null||A.file(`${ee}.error.txt`,`Autorouting failed: ${X}`)}t&&t.length>0&&to(T,t),M++}catch(U){if(m())return;z++;const K=co(U);se(`Failed to compile config ${y.name}: ${K}`,!1,"bulk_download",U instanceof Je?U.code:void 0),T.file("config.yaml",y.config),T.file("error.txt",`Compilation failed: ${K}`)}finally{j.delete(y.name),O++,m()||a(O,e.length,Array.from(j).join(", "))}};try{const y=[...b],D=[],T=async()=>{if(m()||y.length===0)return;const R=y.shift();await F(R),await T()};for(let R=0;R<Math.min(C,y.length);R++)D.push(T());if(await Promise.all(D),m()){k.forEach(R=>R.terminate()),k.clear();return}return a(e.length,e.length,"Creating ZIP..."),await no(f,"ergogen-export-all"),{succeededCount:M,failedCount:z}}finally{h(),(x=d.signal)==null||x.removeEventListener("abort",h),k.forEach(y=>y.terminate()),k.clear()}},xp=({isOpen:e,configs:t,injections:o,debug:r=!1,stlPreview:s,onClose:a,autorouting:c=!1,isPreview:d=!1,activeConfigId:f,routedPcbs:l,autoroutingSettings:m,"data-testid":g})=>{const[b,k]=u.useState(new Set),[_,h]=u.useState(!0),[L,E]=u.useState(!1),[P,I]=u.useState(!1),[j,O]=u.useState(0),[M,z]=u.useState(""),C=u.useRef(!1),F=u.useRef(null),N=u.useRef(t);if(N.current=t,u.useEffect(()=>(e&&(k(new Set(N.current.map(A=>A.id))),I(!1),O(0),z(""),C.current=!1),()=>{var A;C.current=!0,(A=F.current)==null||A.abort()}),[e]),!e)return null;const x=A=>{k(A?new Set(t.map(U=>U.id)):new Set)},y=(A,U)=>{const K=new Set(b);U?K.add(A):K.delete(A),k(K)},D=async()=>{if(b.size===0)return;I(!0),O(0),z(""),C.current=!1;const A=new AbortController;F.current=A;const U=t.filter(K=>b.has(K.id));G("bulk_download_started",{selected_configs_count:b.size,only_configs:_});try{const K=c&&!_&&!d?await vi(U.map(({id:ne})=>ne)):void 0;if(A.signal.aborted)return;K&&f&&b.has(f)&&l&&(K[f]={...K[f],...l});const re=await yp(U,o,r,s,_,(ne,H,W)=>{A.signal.aborted||(O(ne),z(W))},()=>C.current,{existingRoutedByConfigId:K,autorouteUnrouted:c&&L,settings:m,signal:A.signal});A.signal.aborted||(re&&re.succeededCount===0&&re.failedCount>0?G("bulk_download_failed",{selected_configs_count:b.size,failed_configs_count:re.failedCount,only_configs:_,failure_reason:"all_configs_failed"}):re&&re.failedCount>0?G("bulk_download_partial",{selected_configs_count:b.size,failed_configs_count:re.failedCount,only_configs:_}):G("bulk_download_completed",{selected_configs_count:b.size,only_configs:_}))}catch(K){A.signal.aborted||(se(K instanceof Error?K:String(K),!1,"bulk_download","BULK_DOWNLOAD_FAILED"),G("bulk_download_failed",{selected_configs_count:b.size,only_configs:_,failure_reason:"export_threw",...K instanceof Je?{error_code:K.code}:{}}))}finally{A.signal.aborted||a()}},T=()=>{var A;P&&!C.current&&G("bulk_download_cancelled",{selected_configs_count:b.size,completed_configs_count:j,only_configs:_}),C.current=!0,(A=F.current)==null||A.abort(),a()},R=b.size>0?j/b.size*100:0;return n.jsx(kp,{"data-testid":g,children:n.jsxs(_p,{"data-testid":g&&`${g}-box`,children:[n.jsx(vp,{children:"Download Configurations"}),P?n.jsxs(n.Fragment,{children:[n.jsxs(Lp,{children:[n.jsx(Pp,{children:n.jsx(Ap,{style:{width:`${R}%`}})}),n.jsxs(Dp,{children:[n.jsx(Np,{children:M?M.includes(", ")?n.jsxs("div",{children:["Generating:",n.jsx(zp,{children:M.split(", ").map(A=>n.jsx("li",{children:A},A))})]}):n.jsxs(Ds,{children:["Generating ",M]}):n.jsx(Ds,{children:"Preparing..."})}),n.jsxs(Op,{children:[j," / ",b.size]})]})]}),n.jsx(As,{children:n.jsx(Mp,{onClick:T,size:"medium",children:"Cancel"})})]}):n.jsxs(n.Fragment,{children:[n.jsx($p,{children:t.map(A=>{const U=b.has(A.id);return n.jsx(Sp,{children:n.jsxs(Gi,{htmlFor:`bulk-check-${A.id}`,children:[n.jsx(Ep,{id:`bulk-check-${A.id}`,checked:U,onChange:K=>y(A.id,K.target.checked)}),n.jsx(Rp,{$checked:U}),n.jsx(Cp,{children:A.name})]})},A.id)})}),n.jsxs(jp,{children:[n.jsx(Ss,{onClick:()=>x(!0),children:"Select All"}),n.jsx(Ss,{onClick:()=>x(!1),children:"Deselect All"})]}),n.jsxs(Cs,{children:[n.jsx(Es,{children:"Only download configs"}),n.jsxs(Rs,{$checked:_,htmlFor:"only-configs-switch",children:[n.jsx(Is,{type:"checkbox",id:"only-configs-switch",checked:_,onChange:A=>h(A.target.checked)}),n.jsx(Ls,{$checked:_}),n.jsx(Ps,{$checked:_})]})]}),c&&!_&&n.jsxs(Cs,{children:[n.jsx(Es,{id:"autoroute-pcbs-label",children:"Autoroute PCBs"}),n.jsxs(Rs,{$checked:L,htmlFor:"autoroute-pcbs-switch",children:[n.jsx(Is,{type:"checkbox",role:"switch",id:"autoroute-pcbs-switch","aria-labelledby":"autoroute-pcbs-label",checked:L,onChange:A=>E(A.target.checked)}),n.jsx(Ls,{$checked:L}),n.jsx(Ps,{$checked:L})]})]}),!_&&n.jsxs(Ip,{children:[n.jsx("span",{className:"material-symbols-outlined",children:"warning"}),n.jsxs("span",{children:["Warning: Exporting generated outputs for multiple configurations may take a long time depending on the number of selected configurations, their complexity, and CPU speed.",c&&L&&" Autorouting can take several minutes per board."]})]}),n.jsxs(As,{children:[n.jsx(Ki,{onClick:T,size:"medium",children:"Cancel"}),n.jsxs(ke,{onClick:D,disabled:b.size===0,size:"medium",children:["Download (",b.size,")"]})]})]})]})})},kp=p.div`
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
`,_p=p.div`
  background-color: ${i.colors.backgroundLight};
  border: 1px solid ${i.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,vp=p.h2`
  margin: 0 0 1rem 0;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.text};
`,jp=p.div`
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 1.5rem;
`,Ss=p.button`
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
`,$p=p.div`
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
`,Sp=p.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,Cp=p.span`
  color: ${i.colors.text};
  font-size: 13px;
  user-select: none;
`,Gi=p.label`
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  width: 100%;
  padding: 4px 0;
`,Ep=p.input.attrs({type:"checkbox"})`
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;
`,Rp=p.div`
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

  ${Gi}:hover & {
    border-color: ${i.colors.accent};
  }
`,Cs=p.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  margin-bottom: 1rem;
`,Es=p.span`
  color: ${i.colors.text};
  font-size: ${i.fontSizes.base};
  user-select: none;
`,Rs=p.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: pointer;
`,Is=p.input`
  opacity: 0;
  width: 0;
  height: 0;
`,Ls=p.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?i.colors.accent:i.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,Ps=p.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?"18px":"2px"};
  width: 16px;
  height: 16px;
  background-color: ${i.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,Ip=p.div`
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
`,As=p.div`
  display: flex;
  gap: 0.75rem;
  justify-content: flex-end;
  margin-top: auto;
`,Lp=p.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 1.5rem;
`,Pp=p.div`
  background-color: ${i.colors.border};
  height: 8px;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 8px;
  width: 100%;
`,Ap=p.div`
  background-color: ${i.colors.accent};
  height: 100%;
  transition: width 0.15s ease-out;
`,Dp=p.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
`,Np=p.div`
  color: ${i.colors.text};
  max-width: 80%;
`,Ds=p.span`
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,zp=p.ul`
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
`,Op=p.span`
  color: ${i.colors.textDark};
  font-weight: ${i.fontWeights.semiBold};
`,Ki=p(ke)`
  background-color: ${i.colors.backgroundLighter};
  color: ${i.colors.textDark};

  &:hover {
    background-color: ${i.colors.buttonHover};
  }
`,Mp=p(Ki)`
  width: 100%;
`;function Wp(){return!!(window.location.hostname==="localhost"||window.location.hostname==="[::1]"||window.location.hostname.match(/^127(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}$/))}function Fp(e,t,o){e.addEventListener("statechange",()=>{var r,s;e.state==="installed"&&(navigator.serviceWorker.controller?(console.log("[SW] New content is available. Will be used when all existing tabs are closed or you reload."),(r=o==null?void 0:o.onUpdate)==null||r.call(o,t)):(console.log("[SW] Content is cached for offline use."),(s=o==null?void 0:o.onSuccess)==null||s.call(o,t)))})}async function Vi(e,t){var o;try{const r=await navigator.serviceWorker.register(e);let s=null;const a=c=>{c===null||c===s||(s=c,Fp(c,r,t))};r.addEventListener("updatefound",()=>a(r.installing)),r.waiting&&navigator.serviceWorker.controller?(o=t==null?void 0:t.onUpdate)==null||o.call(t,r):a(r.installing)}catch(r){se(r instanceof Error?r:String(r),!1,"service_worker","SERVICE_WORKER_FAILED")}}async function Tp(e,t){try{const o=await fetch(e,{headers:{"Service-Worker":"script"}}),r=o.headers.get("content-type");o.status===404||r!==null&&r.indexOf("javascript")===-1?(await(await navigator.serviceWorker.ready).unregister(),window.location.reload()):await Vi(e,t)}catch{console.log("[SW] No internet connection found. App is running in offline mode.")}}function Up(e){if(!("serviceWorker"in navigator)||new URL("/",window.location.href).origin!==window.location.origin)return;const o=()=>{const r="/service-worker.js";Wp()?(Tp(r,e),navigator.serviceWorker.ready.then(()=>{console.log("[SW] This web app is being served cache-first by a service worker. See https://cra.link/PWA for more details.")})):Vi(r,e)};document.readyState==="complete"?o():window.addEventListener("load",o,{once:!0})}const Bp=({report:e,onAccept:t,onCancel:o,"data-testid":r})=>n.jsx(Gp,{"data-testid":r,children:n.jsxs(Kp,{"data-testid":r&&`${r}-box`,children:[n.jsx(Vp,{children:"Version Compatibility Warning"}),n.jsx(Hp,{children:"The shared link was created under a different environment. You may experience compatibility issues."}),n.jsxs(Jp,{children:[e.guiWarning&&n.jsxs(Un,{"data-testid":r&&`${r}-gui-warning`,children:[n.jsxs(Bn,{children:["GUI Version Mismatch",n.jsx(Gn,{"data-testid":"gui-mismatch-badge",children:"Mismatch"})]}),n.jsxs(Kn,{children:["The shared link was created with a newer version of the GUI (",n.jsxs("strong",{children:["v",e.guiWarning.shared]}),") than your current version (",n.jsxs("strong",{children:["v",e.guiWarning.current]}),"). Some interface options or features may not function as expected."]})]}),e.ergogenWarning&&n.jsxs(Un,{"data-testid":r&&`${r}-ergogen-warning`,children:[n.jsxs(Bn,{children:["Ergogen Version Mismatch",n.jsx(Gn,{"data-testid":"ergogen-mismatch-badge",children:"Mismatch"})]}),n.jsxs(Kn,{children:["The shared link was created with a newer version of Ergogen (",n.jsx("strong",{children:e.ergogenWarning.shared}),") than your current version (",n.jsx("strong",{children:e.ergogenWarning.current}),"). Some features or syntax might not be supported."]})]}),e.customErgogenWarning&&n.jsxs(Un,{"data-testid":r&&`${r}-custom-ergogen-warning`,children:[n.jsxs(Bn,{children:["Custom Ergogen Version Used",n.jsx(Gn,{"data-testid":"custom-version-badge",children:"Custom"})]}),n.jsxs(Kn,{children:["The shared link was created using a custom version of Ergogen:"," ",n.jsx("strong",{children:e.customErgogenWarning.shared}),".",n.jsx("br",{}),"You can investigate the repository used here:",n.jsx("br",{}),n.jsx(qp,{href:e.customErgogenWarning.url,target:"_blank",rel:"noopener noreferrer","data-testid":r&&`${r}-custom-repo-link`,children:e.customErgogenWarning.label})]})]})]}),n.jsxs(Yp,{children:[n.jsx(Zp,{onClick:o,size:"medium","data-testid":r&&`${r}-cancel`,"aria-label":"Cancel configuration loading",children:"Cancel"}),n.jsx(Xp,{onClick:t,size:"medium","data-testid":r&&`${r}-accept`,"aria-label":"Accept and load configuration",children:"Accept and Load"})]})]})}),Gp=p.div`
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
`,Kp=p.div`
  background-color: ${i.colors.backgroundLight};
  border: 1px solid ${i.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 550px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,Vp=p.h2`
  margin: 0 0 0.5rem 0;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.error};
`,Hp=p.p`
  margin: 0 0 1.5rem 0;
  font-size: ${i.fontSizes.base};
  color: ${i.colors.textDarker};
  line-height: 1.4;
`,Jp=p.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
`,Un=p.div`
  background-color: ${i.colors.backgroundLighter};
  border-left: 4px solid ${i.colors.warningDark};
  padding: 1rem;
  border-radius: 4px;
`,Bn=p.div`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.bold};
  color: ${i.colors.warningDark};
  margin-bottom: 0.25rem;
`,Gn=p.span`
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
`,Kn=p.div`
  font-size: ${i.fontSizes.bodySmall};
  color: ${i.colors.textDark};
  line-height: 1.5;

  strong {
    color: ${i.colors.text};
  }
`,qp=p.a`
  display: inline-block;
  margin-top: 0.5rem;
  color: ${i.colors.accent};
  text-decoration: underline;
  word-break: break-all;

  &:hover {
    color: ${i.colors.accentSecondary};
  }
`,Yp=p.div`
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
`,Xp=p(ke)`
  background-color: ${i.colors.accent};
  color: ${i.colors.white};

  &:hover {
    background-color: ${i.colors.accentDark};
  }
`,Zp=p(ke)`
  background-color: ${i.colors.backgroundLighter};
  color: ${i.colors.textDark};

  &:hover {
    background-color: ${i.colors.buttonHover};
  }
`;let Et=null,Ns=!1;const Hi=e=>se(e,!1,"share_link","SHARE_LINK_INVALID"),Qp=()=>{Ns||(Et=Ai(),Ns=!0,Et&&!Et.success&&Hi(Et.message));const e=Et,t=[];let o=null;const r=e!=null&&e.success?e.config:null,[s,a]=u.useState(null);return u.useEffect(()=>{a(r)},[r]),e&&(e.success||(o=e.message),window.history.replaceState(null,"",window.location.pathname+window.location.search)),n.jsx(Gc,{initialInjectionInput:t,hashError:o,children:n.jsx(nh,{hasInitialSharedConfig:r!==null,pendingSharedConfig:s})})};function eh(){const[e,t]=u.useState(null),o=u.useRef(!1),r=new URLSearchParams(window.location.search).has("force_update");if(u.useEffect(()=>{Up({onUpdate:s=>{t(s)}})},[]),r)return()=>{console.log("[SW] Force-update triggered via ?force_update URL parameter."),window.location.reload()};if(e)return()=>{if(o.current)return;o.current=!0;let s;if("serviceWorker"in navigator){let c=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{c||(c=!0,s&&clearTimeout(s),window.location.reload())})}const a=e.waiting;a?(a.postMessage({type:"SKIP_WAITING"}),s=setTimeout(()=>{window.location.reload()},1e3)):window.location.reload()}}function th(){const[e,t]=u.useState(null),[o,r]=u.useState(!1),s=u.useRef(!1),[a,c]=u.useState(!1),d=new URLSearchParams(window.location.search).has("force_install");return u.useEffect(()=>{(()=>{const k=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(display-mode: standalone)").matches,_=window.navigator.standalone===!0;c(k||_)})();const g=k=>{k.preventDefault(),t(k),console.log("[PWA] beforeinstallprompt event fired and captured.")},b=()=>{console.log("[PWA] appinstalled event fired."),c(!0),s.current=!1,r(!1)};return window.addEventListener("beforeinstallprompt",g),window.addEventListener("appinstalled",b),()=>{window.removeEventListener("beforeinstallprompt",g),window.removeEventListener("appinstalled",b)}},[]),{onInstall:()=>{if(!s.current)if(G("pwa_install_click"),s.current=!0,r(!0),e){const m=e;Promise.resolve().then(()=>m.prompt()).then(()=>m.userChoice).then(g=>{g.outcome==="accepted"?(console.log("[PWA] User accepted the install prompt"),G("pwa_install_accepted"),c(!0)):(console.log("[PWA] User dismissed the install prompt"),G("pwa_install_dismissed"))}).catch(()=>{}).finally(()=>{s.current=!1,r(!1),t(null)})}else console.log("[PWA] Install prompt triggered (deferredPrompt is not available on this device/browser)"),alert('PWA installation is not supported by this browser or is restricted on this device. If you are on iOS/iPadOS, please open this site in Safari and select "Add to Home Screen" from the Share menu.'),s.current=!1,r(!1)},isAvailable:!!e||d,isInstalled:a,isInstalling:o}}const nh=({hasInitialSharedConfig:e,pendingSharedConfig:t})=>{var M;const o=Oe(),r=o==null?void 0:o.configInput,s=Us(),a=eh(),c=th(),d=u.useRef(0);d.current=((M=o==null?void 0:o.configs)==null?void 0:M.length)||0,u.useEffect(()=>{G("page_view",{page_path:s.pathname,stored_configs_count:d.current})},[s.pathname]);const f=u.useRef(!1),[l,m]=u.useState(e),{currentConflict:g,processInjectionsWithConflictResolution:b,handleConflictResolution:k,handleConflictCancel:_}=fn({setInjectionInput:z=>o==null?void 0:o.setInjectionInput(z),setConfigInput:z=>o==null?void 0:o.loadPreview(z),generateNow:async(z,C,F)=>{o&&await o.generateNow(z,C,F)},getCurrentInjections:()=>(o==null?void 0:o.injectionInput)||[],onComplete:async(z,C)=>{localStorage.setItem("ergogen:injection",JSON.stringify(C))},setError:z=>o==null?void 0:o.setError(z)}),[h,L]=u.useState(null),E=(z,C)=>{const F=dn.version,N=uo("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935");let x=!0,y,D,T;if(z){const R=ut(F),A=ut(z);R&&A&&!Vn(R,A)&&(x=!1,y={current:F,shared:z})}if(C){if(xa(C)&&C!==N){x=!1;const U=lo(C);T={shared:C,url:U.url,label:U.label}}const R=Cr(N)||Ot(),A=Cr(C);if(A){const U=ut(R),K=ut(A);U&&K&&!Vn(U,K)&&(x=!1,D={current:R,shared:A})}}return{isCompatible:x,guiWarning:y,ergogenWarning:D,customErgogenWarning:T}},P=u.useCallback((z,C)=>{o&&(C!==void 0&&C.length>0?b(C,z).catch(F=>{se(F instanceof Error?F:String(F),!1,"share_link"),o.setError(`Failed to process injections: ${F instanceof Error?F.message:"Unknown error"}`)}):(o.loadPreview(z),o.generateNow(z,o.injectionInput,{pointsonly:!1})))},[o,b]),I=()=>{var z;h&&(G("shared_config_accepted",{has_injections:!!(h.injections&&h.injections.length>0),injections_count:((z=h.injections)==null?void 0:z.length)||0}),P(h.config,h.injections),L(null))},j=()=>{var z;h&&G("shared_config_declined",{has_injections:!!(h.injections&&h.injections.length>0),injections_count:((z=h.injections)==null?void 0:z.length)||0}),L(null)};u.useEffect(()=>{if(!o||!t||f.current)return;f.current=!0,m(!1);const z=E(t.guiVersion,t.ergogenVersion);z.isCompatible?P(t.config,t.injections):L({config:t.config,injections:t.injections,report:z})},[o,t,P]),u.useEffect(()=>{if(!o)return;const z=()=>{const C=Ai();if(C)if(C.success){const F=C.config,N=E(F.guiVersion,F.ergogenVersion);N.isCompatible?P(F.config,F.injections):L({config:F.config,injections:F.injections,report:N}),window.history.replaceState(null,"",window.location.pathname+window.location.search)}else Hi(C.message),o.setError(C.message),window.history.replaceState(null,"",window.location.pathname+window.location.search)};return window.addEventListener("hashchange",z),()=>{window.removeEventListener("hashchange",z)}},[o,P]);const O=l||h!==null||g!==null;return n.jsxs(n.Fragment,{children:[h&&n.jsx(Bp,{report:h.report,onAccept:I,onCancel:j,"data-testid":"share-compatibility-dialog"}),g&&n.jsx(cn,{injectionName:g.name,injectionType:g.type,onResolve:k,onCancel:_,"data-testid":"conflict-dialog"}),(o==null?void 0:o.isBulkDownloadOpen)&&n.jsx(xp,{isOpen:o.isBulkDownloadOpen,configs:o.configs,injections:o.injectionInput,debug:o.debug,stlPreview:o.stlPreview,autorouting:o.autorouting,isPreview:o.isPreview,activeConfigId:o.activeConfigId??void 0,routedPcbs:o.routedPcbs,autoroutingSettings:o.autoroutingSettings,onClose:()=>o.setIsBulkDownloadOpen(!1),"data-testid":"bulk-download-dialog"}),n.jsx(_f,{onUpdate:a}),n.jsx(If,{visible:(o==null?void 0:o.isGenerating)??!1,"data-testid":"loading-bar"}),n.jsx(Af,{}),n.jsx(Tf,{isOpen:(o==null?void 0:o.showSideNav)??!1,onClose:()=>o==null?void 0:o.setShowSideNav(!1),"data-testid":"side-navigation"}),n.jsx(oh,{children:n.jsxs(da,{children:[n.jsx(vn,{path:"/",element:r?n.jsx(au,{pwaState:c}):O?null:n.jsx(Sr,{to:{pathname:"/new",search:s.search},replace:!0})}),n.jsx(vn,{path:"/new",element:n.jsx(ef,{})}),n.jsx(vn,{path:"*",element:n.jsx(Sr,{to:"/",replace:!0})})]})}),(o==null?void 0:o.currentConflict)&&n.jsx(cn,{injectionName:o.currentConflict.name,injectionType:o.currentConflict.type,onResolve:o.handleConflictResolution,onCancel:o.handleConflictCancel,"data-testid":"conflict-resolution-dialog"})]})},oh=p.div`
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  overflow: auto;
`;let zs=!1;const rh=e=>{zs||(e.editor.defineTheme("ergogen-theme",{base:"vs-dark",inherit:!0,rules:[],colors:{"editor.background":i.colors.backgroundLight}}),zs=!0)};Xs();const sh=p.div`
  display: flex;
  flex-direction: column;
  color: ${i.colors.text};
  height: 100%;
  width: 100%;
  font-family: ${i.fonts.body};
`,ih=ua`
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
`;Gs.config({paths:{vs:"/monaco/vs"}});Gs.init().then(e=>{rh(e);const t=document.getElementById("root");fa.createRoot(t).render(n.jsx(Ts.StrictMode,{children:n.jsx(pa,{basename:("/".startsWith("."),"/"),children:n.jsxs(sh,{children:[n.jsx(ih,{}),n.jsx(Qp,{})]})})}))});export{se as a,i as t};
