const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/PcbPreview-Cy_6lFtq.js","assets/vendor-DLktNde5.js","assets/StlPreview-BH9CUluP.js","assets/three-DZ4NTaZx.js","assets/js-yaml-DW8Bub87.js","assets/jszip-B5XPD7jb.js"])))=>i.map(i=>d[i]);
var Oi=Object.defineProperty;var Mi=(e,t,o)=>t in e?Oi(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var Xe=(e,t,o)=>Mi(e,typeof t!="symbol"?t+"":t,o);import{f as St,r as u,h as ur,i as _s,j as n,k as js,y as h,l as Wi,m as Fi,n as pr,o as Ui,O as Qt,p as $s,q as Bi,t as Ti,v as Cs,w as Ss,x as Gi,z as Ki,A as Vn,B as Es,L as Rs,C as Hi,D as pn,N as fr,E as Vi,G as Ps,e as Ji,H as qi}from"./vendor-DLktNde5.js";import{j as we}from"./js-yaml-DW8Bub87.js";import{J as Jn}from"./jszip-B5XPD7jb.js";import{_ as Is}from"./three-DZ4NTaZx.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function o(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(s){if(s.ep)return;s.ep=!0;const a=o(s);fetch(s.href,a)}})();const qn=()=>{if(typeof window>"u"||!("Worker"in window))return null;try{return new Worker(new URL("/assets/ergogen.worker-C0JB13y3.js",import.meta.url),{type:"module"})}catch(e){return console.error("Failed to create worker:",e),null}},Ls=()=>{if(typeof window>"u"||!("Worker"in window))return null;try{return new Worker(new URL("/assets/jscad.worker-C8nLBdOi.js",import.meta.url),{type:"module"})}catch(e){return console.error("Failed to create JSCAD worker:",e),null}},Yi=()=>{if(typeof window>"u"||!("Worker"in window))return null;try{return new Worker(new URL("/assets/autorouter.worker-GjhIrXC0.js",import.meta.url),{type:"module"})}catch{return null}},Xi="0.21.8",en={version:Xi},Rt={GENERATION_WORKER_FAILED:{kind:"app",message:"The generation worker failed to load or threw an uncaught error.",fix:"Reload the page. If the error comes back, report it with this console output."},STL_WORKER_FAILED:{kind:"app",message:"The STL conversion worker failed to load or threw an uncaught error.",fix:"Reload the page. If the error comes back, turn off STL Preview in the settings and report the error with this console output."},STL_PREVIEW_FAILED:{kind:"app",message:"The 3D preview of a case failed to render.",fix:"Check that the browser has WebGL turned on. If the error comes back, turn off STL Preview in the settings and report the error with this console output."},CONFIG_INVALID:{kind:"config",message:"Ergogen could not generate the configuration.",fix:"Correct the configuration as the error under the editor says, then generate again."},INJECTION_INVALID:{kind:"config",message:"A custom footprint or template could not be loaded.",fix:"Correct or delete the custom footprint or template that the error names, then generate again."},UNCLASSIFIED:{kind:"app",message:"The app caught an error that has no diagnostic code.",fix:"Report the error with this console output, so that a maintainer can give it a code."}};class As extends Error{constructor(o,r){super(Rt[o].message,r);Xe(this,"code");this.name="DiagnosticError",this.code=o}}const Zi="https://github.com/ceoloide/ergogen-gui/blob/main/docs/diagnostics.md",Qi=".agents/skills/ergogen-gui-diagnostics/SKILL.md",ea=e=>e.toLowerCase(),ta=(e,t,o)=>{const r=Rt[e],s=ea(e);return[`${e}: ${r.message}`,...o===r.message?[]:[`Error: ${o}`],`Location: ${t}`,`Fix: ${r.fix}`,`Docs: ${Zi}#${s}`,`Agents: ${Qi}#${s}`].join(`
`)},Yn=e=>{const t=`v${St.version}`,o=St.version,r=St.repository,s=r.startsWith("github:")?r.replace("github:","https://github.com/"):r.replace(/^git\+/,"").replace(/\.git$/,"");if(!e)return{label:t,url:s,displayText:o,isCustom:!1,isHash:!1,isTag:!1};if(e.includes("@")){const x=e.split("@"),y=x[1]||e;return{label:e,url:e.startsWith("ergogen@")?`${s}/releases/tag/v${y}`:`https://www.npmjs.com/package/${x[0]}`,displayText:y,isCustom:!0,isHash:!1,isTag:!0}}const a=e.startsWith("github:")?e.slice(7):e,[c,d]=a.split("#"),p=c==="ergogen/ergogen",l=`https://github.com/${c}`;if(p){if(!d)return{label:"latest",url:l,displayText:o,isCustom:!1,isHash:!1,isTag:!1};if(/^v\d+\.\d+\.\d+$/.test(d))return{label:d,url:`${l}/releases/tag/${d}`,displayText:d.slice(1),isCustom:!1,isHash:!1,isTag:!0};const x=d.length===40&&/^[0-9a-fA-F]{40}$/.test(d),y=x?t:d,f=x?`${l}/commit/${d}`:`${l}/tree/${d}`;return{label:d,url:f,displayText:y,isCustom:!0,isHash:x,isTag:!x}}if(!d)return{label:a,url:l,displayText:o,isCustom:!0,isHash:!1,isTag:!1};const g=d.length===40&&/^[0-9a-fA-F]{40}$/.test(d),m=g?t:d,b=g?`${l}/commit/${d}`:`${l}/tree/${d}`;return{label:a,url:b,displayText:m,isCustom:!0,isHash:g,isTag:!g}},Xn=e=>{if(e.includes("@")){const s=e.split("@"),a=s[1]||e,c=s[0];return`github:${c==="ergogen"?"ergogen/ergogen":c}#v${a}`}const t=e.startsWith("github:")?e.slice(7):e,[o,r]=t.split("#");return r?`github:${o}#${r}`:`github:${o}#v${St.version}`},at=e=>{const o=e.replace(/^v/,"").match(/^(\d+)\.(\d+)\.(\d+)/);return o?[Number(o[1]),Number(o[2]),Number(o[3])]:null},zn=(e,t)=>{for(let o=0;o<3;o++){if(e[o]>t[o])return!0;if(e[o]<t[o])return!1}return!0},hr=e=>{const t=e.match(/(?:^|#|@|v)(\d+\.\d+\.\d+)/);return t?t[1]:null},na=e=>{const t=e.startsWith("github:")?e.slice(7):e,[o]=t.split("#");return!e.startsWith("github:")&&!e.includes("/")?!1:o!=="ergogen/ergogen"},Ds=()=>{if(typeof window>"u")return!1;const e=window.navigator;return typeof window.matchMedia=="function"&&window.matchMedia("(display-mode: standalone)").matches||e.standalone===!0},zs=e=>{if(typeof window>"u")return!0;if(window.__FORCE_ANALYTICS__===!0||e.startsWith("G-TEST"))return!1;const t=window.location.hostname;return!!(t==="localhost"||t==="127.0.0.1"||t==="[::1]"||t.endsWith(".localhost"))},oa=()=>{if(typeof document>"u"||!document.cookie)return;const e=document.cookie.split(";");for(const t of e){const o=t.indexOf("="),r=(o>-1?t.substring(0,o):t).trim();if(r.startsWith("_ga")){document.cookie=`${r}=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`;const a=window.location.hostname.split(".");for(;a.length>0;){const c=a.join(".");document.cookie=`${r}=; Path=/; Domain=.${c}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,document.cookie=`${r}=; Path=/; Domain=${c}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,a.shift()}}}},ra=()=>{if(!(typeof indexedDB>"u"))try{indexedDB.deleteDatabase("workbox-background-sync")}catch{}},Ns=()=>typeof window>"u"||!window.location?void 0:`${window.location.origin&&window.location.origin!=="null"?window.location.origin:`${window.location.protocol||"https:"}//${window.location.hostname||"localhost"}`}${window.location.pathname||"/"}`,Tt=()=>{if(typeof document>"u"||!document.referrer)return{};let e;try{e=new URL(document.referrer)}catch{return{}}return{page_referrer:e.origin===window.location.origin?`${e.origin}${e.pathname}`:document.referrer}},Os="ergogen:consent:sendUsageMetrics",sa="ergogen:config:sendUsageMetrics",ia="ergogen:settings";let Vt;const mr=e=>{const t=localStorage.getItem(e);if(t!==null)try{const o=JSON.parse(t);return typeof o=="boolean"?o:void 0}catch{return}},aa=()=>{const e=localStorage.getItem(ia);if(e!==null)try{const t=JSON.parse(e);return t&&typeof t=="object"&&typeof t.sendUsageMetrics=="boolean"?t.sendUsageMetrics:void 0}catch{return}},tn=()=>{if(typeof window>"u")return!1;if(Vt!==void 0)return Vt;try{const e=mr(Os);if(e!==void 0)return e;if(mr(sa)===!1||aa()===!1)return!1}catch{return!1}return!Ds()},ca=e=>{try{localStorage.setItem(Os,JSON.stringify(e)),Vt=void 0}catch{Vt=e}};let bt=!1;const Ms=()=>{var s;if(typeof window>"u")return;const e=tn(),t="G-46F2L343EK",o=zs(t),r=document.getElementById("gtag-script");if(r||(bt=!1),e&&t&&!o){delete window["ga-disable-"+t];const a=window,c={send_page_view:!1,allow_google_signals:!1,allow_ad_personalization_signals:!1},d=()=>{var p;return(p=a.gtag)==null?void 0:p.call(a,"set",{page_location:Ns(),...Tt()})};if(r)bt&&(d(),(s=a.gtag)==null||s.call(a,"config",t,{...c,...Tt()}),bt=!1);else{const p=document.createElement("script");p.async=!0,p.src=`https://www.googletagmanager.com/gtag/js?id=${t}`,p.id="gtag-script",document.head.appendChild(p);const l=a.dataLayer||[];a.dataLayer=l,a.gtag=function(){l.push(arguments)},a.gtag("js",new Date),d(),a.gtag("config",t,{...c,...Tt()}),bt=!1}ma()}else window["ga-disable-"+t]=!0,r&&(bt=!0),oa(),ra(),ga()},la=new Set(["yaml","yml","json","zip","ekb"]),da=e=>{const t=e.lastIndexOf("."),o=t>=0?e.slice(t+1).toLowerCase():"";return la.has(o)?o:"other"},ua=new Set(["footprint","outline","template"]),Ws=e=>ua.has(e)?e:"other",pa=100,fa=/^at\s|^[^\s@]*@\S+:\d+:\d+$/,ha=e=>{if(!e.stack)return;const t=String(e),r=(e.stack.startsWith(t)?e.stack.slice(t.length):e.stack).split(`
`).map(s=>s.trim()).filter(s=>fa.test(s));return r.length>0?r.join(" ").slice(0,pa):void 0},T=(e,t)=>{if(tn()&&!zs("G-46F2L343EK")&&window.gtag){const r={page_location:Ns(),...Tt()};window.gtag("set",r),window.gtag("event",e,{...r,gui_version:en.version,ergogen_version:Xn("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935"),is_pwa:Ds(),...t})}},Jt=(e,t,o,r="UNCLASSIFIED")=>{const s=e instanceof Error?e.message:e,a=e instanceof As?e.code:r;console.error(ta(a,o,s)),T("exception",{description:`[${o}] ${a}`,fatal:t,error_stack:e instanceof Error?ha(e):void 0,error_code:a,error_kind:Rt[a].kind,error_location:o})};let qt=!1;const Fs=e=>{Jt(e.error||e.message,!1,"unhandled_error")},Us=e=>{Jt(e.reason||"Unhandled Promise Rejection",!1,"unhandled_rejection")},ma=()=>{typeof window>"u"||qt||(window.addEventListener("error",Fs),window.addEventListener("unhandledrejection",Us),qt=!0)},ga=()=>{typeof window>"u"||qt&&(window.removeEventListener("error",Fs),window.removeEventListener("unhandledrejection",Us),qt=!1)};function ba(e){function t(l,g){return l>>>g|l<<32-g}const o=[],r=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],s=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],a=unescape(encodeURIComponent(e));for(let l=0;l<a.length;l++){const g=a.charCodeAt(l);o[l>>2]|=g<<24-l%4*8}const c=a.length;o[c>>2]|=128<<24-c%4*8;const d=(c+8>>6)+1;o[d*16-1]=c*8;for(let l=0;l<d;l++){const g=[];for(let R=0;R<16;R++)g[R]=o[l*16+R]||0;for(let R=16;R<64;R++){const I=t(g[R-15],7)^t(g[R-15],18)^g[R-15]>>>3,M=t(g[R-2],17)^t(g[R-2],19)^g[R-2]>>>10;g[R]=g[R-16]+I+g[R-7]+M|0}let m=r[0],b=r[1],x=r[2],y=r[3],f=r[4],L=r[5],E=r[6],S=r[7];for(let R=0;R<64;R++){const I=t(f,6)^t(f,11)^t(f,25),M=f&L^~f&E,W=S+I+M+s[R]+g[R]|0,A=t(m,2)^t(m,13)^t(m,22),$=m&b^m&x^b&x,U=A+$|0;S=E,E=L,L=f,f=y+W|0,y=x,x=b,b=m,m=W+U|0}r[0]=r[0]+m|0,r[1]=r[1]+b|0,r[2]=r[2]+x|0,r[3]=r[3]+y|0,r[4]=r[4]+f|0,r[5]=r[5]+L|0,r[6]=r[6]+E|0,r[7]=r[7]+S|0}let p="";for(let l=0;l<8;l++){const g=r[l];p+=(g>>>24&255).toString(16).padStart(2,"0"),p+=(g>>>16&255).toString(16).padStart(2,"0"),p+=(g>>>8&255).toString(16).padStart(2,"0"),p+=(g&255).toString(16).padStart(2,"0")}return p}function Bs(e,t){if(!e||typeof e!="object")return!1;const o=e;for(const r of t)if(o[r]===!0)return!0;for(const r of Object.keys(o))if(Bs(o[r],t))return!0;return!1}const fn=e=>Math.round((e+Number.EPSILON)*100)/100,gr=e=>{if(!e||typeof e!="object")return;const t=e.meta;if(!t||typeof t!="object")return;const o=t.zone;if(o){if(typeof o=="object"&&o!==null)return o.name;if(typeof o=="string")return o}},hn=e=>typeof e=="number"||typeof e=="string"||typeof e=="object"&&e!==null;function wa(e,t,o,r){const s=we.load(e)||{},a=we.load(t)||{},c=s.outlines||{},d=Object.keys(c),p=d.filter(J=>!J.startsWith("_")).length,l=d.length,g=Object.keys(s.pcbs||{}).length,m=Object.keys(s.cases||{}).length,b=Bs(s.pcbs,["reversible","reverse"]),x=s.meta||{},y=x.name??"no_name",f=x.author??"no_author",L=s.points||{},E=Object.keys(L.zones||{}).length,S=L.zones||{},R=Object.keys(S),I=hn(L.mirror),M=I||Object.values(S).some(J=>hn(J==null?void 0:J.mirror)),W=R.filter(J=>{const P=S[J];return P&&typeof P=="object"&&("columns"in P||"rows"in P)}),A=W.length,$=A>0;let U="",z="",v="",k=0;const D=Object.keys(a);if($){const J=[...W].sort(),P=[],G=[],ne=[];for(const re of J){const Q=S[re],de=Object.keys((Q==null?void 0:Q.columns)||{}),fe=Object.keys((Q==null?void 0:Q.rows)||{}),Se=I||hn(Q==null?void 0:Q.mirror);let ve=D.filter(ye=>{const _e=a[ye];if(gr(_e)!==re)return!1;if(_e&&typeof _e=="object"){const V=_e.meta;if(V&&typeof V=="object"&&V.mirrored===!0)return!1}return!0}).length;Se&&(ve*=2),P.push(de.length),G.push(fe.length),ne.push(ve),k+=ve}U=P.join(","),z=G.join(","),v=ne.join(",")}const F=D.map(J=>{const P=a[J],G=gr(P),re=(G?W.includes(G):!1)?"K":"A",Q=fn((P==null?void 0:P.x)??0),de=fn((P==null?void 0:P.y)??0),fe=fn((P==null?void 0:P.r)??0);return{name:J,type:re,x:Q,y:de,r:fe}});F.sort((J,P)=>J.x!==P.x?J.x-P.x:J.y!==P.y?J.y-P.y:J.r!==P.r?J.r-P.r:J.name.localeCompare(P.name));const N=F.map(J=>`${J.type}${J.x.toString()};${J.y.toString()};${J.r.toString()}`).join("|"),O=`${y}|${f}|${N}`,q=ba(O).substring(0,12),Y=!M&&b?k*2:k;return{total_generation_time_ms:o,count_outlines:p,count_raw_outlines:l,count_pcbs:g,count_cases:m,is_reversible:b,is_mirrored:M,count_zones:E,matrix_zones:A,has_matrix:$,matrix_col_counts:U,matrix_row_counts:z,matrix_key_counts:v,matrix_keys:k,keyboard_keys:Y,config_id:q,previous_config_id:r}}const lt=e=>Array.isArray(e)&&e.length===3&&typeof e[0]=="string"&&typeof e[1]=="string"&&typeof e[2]=="string",Ts=(e,t,o)=>!o||o.length===0?{hasConflict:!1}:o.some(s=>lt(s)&&s[0]===e&&s[1]===t)?{hasConflict:!0,conflictingName:t}:{hasConflict:!1},ya=(e,t)=>{if(!t||t.length===0)return[];const o=[];for(const r of e){if(!lt(r))continue;const[s,a]=r,c=Ts(s,a,t);c.hasConflict&&o.push({injection:r,conflict:c})}return o},Gs=(e,t,o)=>{if(!o||o.length===0)return t;const r=new Set(o.filter(c=>lt(c)&&c[0]===e).map(c=>c[1]));let s=1,a=`${t}_${s}`;for(;r.has(a);)s++,a=`${t}_${s}`;return a},mn=(e,t,o)=>{const r=t?[...t]:[];for(const s of e){if(!lt(s)){console.warn("[mergeInjectionArraysWithResolution] Skipping invalid injection format:",s);continue}const[a,c,d]=s;if(!Ts(a,c,r).hasConflict)r.push([a,c,d]);else{if(o==="skip")continue;if(o==="overwrite"){const l=r.findIndex(g=>lt(g)&&g[0]===a&&g[1]===c);l!==-1&&(r[l]=[a,c,d])}else if(o==="keep-both"){const l=Gs(a,c,r);r.push([a,l,d])}}}return r},nn=e=>{const[t,o]=u.useState([]),r=t.length>0?t[0]:null,[s,a]=u.useState(null),[c,d]=u.useState(null),[p,l]=u.useState(null),g=u.useCallback(async(y,f,L=null,E)=>{var A,$,U;const S=E||e.getCurrentInjections();if(y.length===0){e.setInjectionInput(S),e.setConfigInput(f),await e.generateNow(f,S,{pointsonly:!1}),await((A=e.onComplete)==null?void 0:A.call(e,f,S));return}const R=y.filter(z=>lt(z)?!0:(console.warn("[useInjectionConflictResolution] Skipping invalid injection format:",z),!1));if(R.length===0){e.setInjectionInput(S),e.setConfigInput(f),await e.generateNow(f,S,{pointsonly:!1}),await(($=e.onComplete)==null?void 0:$.call(e,f,S));return}const I=ya(R,S);if(I.length>0&&!L){const z=I.map(v=>({injection:v.injection,conflict:v.conflict}));T("conflict_encountered",{conflict_count:I.length}),o(z),a(R),d(f),l(S);return}const W=mn(R,S,L||"skip");e.setInjectionInput(W),e.setConfigInput(f),await e.generateNow(f,W,{pointsonly:!1}),await((U=e.onComplete)==null?void 0:U.call(e,f,W))},[e]),m=u.useCallback(async(y,f)=>{var L,E;if(!(!s||!c||t.length===0))if(f){T("conflict_resolved",{strategy:y,apply_to_all:!0,remaining_count:t.length});const S=mn(s,p||e.getCurrentInjections(),y);e.setInjectionInput(S),e.setConfigInput(c),await e.generateNow(c,S,{pointsonly:!1}),await((L=e.onComplete)==null?void 0:L.call(e,c,S)),o([]),a(null),d(null),l(null)}else{T("conflict_resolved",{strategy:y,apply_to_all:!1,remaining_count:t.length});const S=t[0],[R,I]=S.injection,M=S.injection,W=t.slice(1);o(W);let A=[...p||e.getCurrentInjections()],$=[...s||[]];if(y==="overwrite")A=A.filter(U=>!(U[0]===R&&U[1]===I));else if(y==="skip")$=$.filter(U=>!(U[0]===R&&U[1]===I&&U[2]===M[2]));else if(y==="keep-both"){const U=Gs(R,I,A),z=[R,U,M[2]];A=[...A,z],$=$.filter(v=>!(v[0]===R&&v[1]===I&&v[2]===M[2]))}if(l(A),a($),W.length===0){const U=mn($,A,"skip");e.setInjectionInput(U),e.setConfigInput(c),await e.generateNow(c,U,{pointsonly:!1}),await((E=e.onComplete)==null?void 0:E.call(e,c,U)),a(null),d(null),l(null)}}},[s,c,p,t,e]),b=u.useCallback(()=>{var y;T("conflict_cancelled",{remaining_count:t.length}),o([]),a(null),d(null),l(null),(y=e.setError)==null||y.call(e,"Loading cancelled by user")},[e,t.length]);return{currentConflict:u.useMemo(()=>r?{name:r.injection[1],type:r.injection[0]}:null,[r]),processInjectionsWithConflictResolution:g,handleConflictResolution:m,handleConflictCancel:b}},xa={templates:"4.3.0",outlines:"4.3.0"},Lt=()=>St.version,br=e=>{const t=e.split("-")[0].replace(/^v/,"").split(".");for(;t.length<3;)t.push("0");return t.length>3||!t.every(o=>/^\d+$/.test(o))?null:[Number(t[0]),Number(t[1]),Number(t[2])]},ka=(e,t)=>{const o=br(e),r=br(t);if(!o||!r)return!1;const[s,a,c]=o,[d,p,l]=r;return s===d&&(a>p||a===p&&c>=l)},va=(e,t)=>{const o=at(t),r=at(xa[e]);return o!==null&&r!==null?zn(o,r):!1},_a=()=>({templates:"",outlines:""}),me=e=>{if(typeof window<"u"&&window.location)try{const r=new URLSearchParams(window.location.search).get(`ff_${e}`);if(r==="true")return!0;if(r==="false")return!1}catch(o){console.warn("[FeatureFlags] Failed to check URL query parameters:",o)}const t=_a()[e];return t==="true"?!0:t==="false"?!1:va(e,Lt())},ja=50*1024*1024,$a=10*1024*1024,gn=(e,t)=>{const o=`${t}/`;let r=e;return r.startsWith(o)&&(r=r.substring(o.length)),r=r.replace(/\.(js|svg)$/,""),r},Ca=e=>{let t=e.file("config.yaml")||e.file("config.yml");if(!t){const o=e.file(/^config\.(yaml|yml)$/i);o&&o.length>0&&(t=o[0])}if(!t)throw new Error("The archive is missing a config.yaml file in the root directory.");return t},Nn=(e,t)=>{if(t&&e>ja)throw new Error(`File exceeds the maximum size limit of 50MB for archives (current size: ${(e/(1024*1024)).toFixed(1)}MB).`);if(!t&&e>$a)throw new Error(`File exceeds the maximum size limit of 10MB for text files (current size: ${(e/(1024*1024)).toFixed(1)}MB).`)},Ks=(e,t,o)=>{const r=[];return e.forEach(s=>r.push(["footprint",s.name,s.content])),t.forEach(s=>r.push(["outline",s.name,s.content])),o.forEach(s=>r.push(["template",s.name,s.content])),r},Sa=async e=>{let t;try{t=await Jn.loadAsync(e)}catch{throw new Error("The file appears to be corrupted. Please verify the file and try again.")}const r=await Ca(t).async("string"),s=[],a=[];return t.forEach((c,d)=>{if(d.dir)return;const p=c.startsWith("outlines/")&&/\.(js|svg)$/.test(c);if(!(!p&&!c.endsWith(".js"))){if(c.startsWith("footprints/")){const l=d.async("string").then(g=>{const m=gn(c,"footprints");s.push({type:"footprint",name:m,content:g})});a.push(l)}else if(p&&me("outlines")){const l=d.async("string").then(g=>{const m=gn(c,"outlines");s.push({type:"outline",name:m,content:g})});a.push(l)}else if(c.startsWith("templates/")&&me("templates")){const l=d.async("string").then(g=>{const m=gn(c,"templates");s.push({type:"template",name:m,content:g})});a.push(l)}}}),await Promise.all(a),{config:r,injections:s}},Ea=40,Ra=3;class le extends Error{constructor(t){super(t),this.name="RateLimitError"}}const Pa=/^[A-Z][a-z]{2}, \d{2} [A-Z][a-z]{2} \d{4} \d{2}:\d{2}:\d{2} GMT$/,Ia=e=>{const t=(e==null?void 0:e.trim())??"";let o;if(/^\d+$/.test(t))o=Number(t);else if(Pa.test(t))o=Math.ceil((Date.parse(t)-Date.now())/1e3);else return null;return o>0?o:null},La=e=>{const[t,o]=e<60?[e,"second"]:e<3600?[Math.ceil(e/60),"minute"]:[Math.ceil(e/3600),"hour"];return`${t} ${o}${t===1?"":"s"}`},Pt=(e,t)=>{const o=Ia(t.headers.get("Retry-After")),r=o===null?"":` ${La(o)}`;return`Too many requests to ${e}. Please wait${r} and try again.`};class It extends Error{constructor(t){super(t),this.name="NotFoundError"}}const Hs=/^https?:\/\//i,Aa=/^[a-zA-Z0-9-]+\/[a-zA-Z0-9_.-]+$/,on=e=>{const t=e.trim();return Aa.test(t)?new URL(`https://github.com/${t}`):new URL(Hs.test(t)?t:`https://${t}`)};class Da{constructor(){Xe(this,"providersByHostname",new Map);Xe(this,"otherHostsProvider",null)}register(t,o=[]){o.length===0&&(this.otherHostsProvider=t);for(const r of o)this.providersByHostname.set(r,t)}resolveHostname(t){return this.providersByHostname.get(t)??null}resolve(t){let o;try{o=on(t).hostname}catch{return null}return this.resolveHostname(o)??(Hs.test(t.trim())?this.otherHostsProvider:null)}}const dt=new Da,za=e=>{const t=[],o=e.split(`
`);let r={};for(const s of o){const a=s.trim();if(a.startsWith("[submodule"))r.path&&r.url&&t.push({path:r.path,url:r.url}),r={};else{const c=a.indexOf("=");if(c!==-1){const d=a.substring(0,c).trim(),p=a.substring(c+1).trim();d==="path"?r.path=p:d==="url"&&(r.url=p)}}}return r.path&&r.url&&t.push({path:r.path,url:r.url}),t},wr=e=>/^[A-Za-z0-9_.-]+$/.test(e)&&e!=="."&&e!=="..",Vs=e=>{if(e.length!==2)return null;const[t,o]=e,r=o.replace(/\.git$/,"");return!wr(t)||!wr(r)?null:{owner:t,repo:r}},Na=e=>e.startsWith("ssh://")||!e.includes("://")&&/^[^/]*:/.test(e),Oa=/^ssh:\/\/[\w.-]+@([^/:]+)(?::\d+)?\/(.*)$/,Ma=/^[\w.-]+@([^/:]+):(.*)$/,Wa=(e,t)=>{const r=(t.startsWith("ssh://")?Oa:Ma).exec(t);if(!r)return null;const[,s,a]=r,c=Vs(a.replace(/\/$/,"").split("/"));if(!c)return null;const d=s.toLowerCase(),p=dt.resolveHostname(d);return p instanceof At?{provider:p,host:void 0,...c}:e.host&&new URL(e.host).hostname===d?{...e,...c}:null},Fa=(e,t)=>{if(Na(t))return Wa(e,t);if(!t.startsWith("./")&&!t.startsWith("../")){const a=dt.resolve(t);if(!(a instanceof At))return null;try{const{owner:c,repo:d,host:p}=a.parseUrl(t);return{provider:a,owner:c,repo:d,host:p}}catch{return null}}const o=[e.owner,e.repo];let r=t.endsWith("/")?t.slice(0,-1):t;for(;r.startsWith("./")||r.startsWith("../");)if(r.startsWith("./"))r=r.slice(2);else{if(o.pop()===void 0)return null;r=r.slice(3)}o.push(...r.split("/"));const s=Vs(o);return s&&{...e,...s}};class At{async fetchConfig(t){const o=this.parseUrl(t),{owner:r,repo:s,branch:a,filePath:c,isRepoRoot:d}=o,p=o.host;console.log(`[GitHub] Starting fetch of ${r}/${s}`);const l=()=>({footprints:[],outlines:[],templates:[],pinnedCommits:new Map}),g=async(b,x,y,f,L,E)=>{const{footprints:S,outlines:R,templates:I,pinnedCommits:M}=b;try{const W=await this.fetchFileContent(r,s,".gitmodules",y,p),A=za(W);for(const $ of A)if($.path.includes(f)||$.path.includes(L)&&me("outlines")||$.path.includes(E)&&me("templates")){const U=$.path.includes(L),z=$.path.includes(E),v=U?L:z?E:f,k=U?R:z?I:S,D=$.path.substring($.path.indexOf(v)+v.length+1),F=Fa({provider:this,owner:r,repo:s,host:p},$.url);if(!F){console.warn(`Skipped submodule ${$.path}: the app cannot read its URL`);continue}const N=P=>F.provider.fetchFootprintsFromDirectory(F.owner,F.repo,"",P,U?[".js",".svg"]:[".js"],F.host),O=M.get($.path);let H=[],q="the listing of its folder gives no pinned commit";if(O)try{H=await N(O),q=`no file loaded at its pinned commit ${O}`}catch(P){if(P instanceof le)throw P;q=P instanceof It?`its repository has no commit ${O}`:`the read at its pinned commit ${O} failed with ${P}`}let Y="";if(H.length)Y=`at its pinned commit ${O}`;else for(const P of["main","master"])try{H=await N(P),Y=`from its branch ${P}, because ${q}`;break}catch(G){if(G instanceof le)throw G;if(!(G instanceof It)||P==="master"){console.warn(`Failed to fetch submodule footprints of ${$.path}`);break}}Y&&console.log(`[GitHub] Read submodule ${$.path} ${Y}`);const J=H.map(P=>({name:D?`${D}/${P.name}`:P.name,content:P.content}));k.push(...J)}}catch(W){if(W instanceof le)throw W}};if(!d){if(!c)throw new Error("Invalid URL. File path not specified.");const b=await this.fetchFileContent(r,s,c,a,p);Nn(b.length,!1);const x=c.split("/").pop()||"";if(!(x==="config.yaml"||x==="config.yml"))return{config:b,footprints:[],outlines:[],templates:[],configPath:x};const f=l(),{footprints:L,outlines:E,templates:S,pinnedCommits:R}=f,I=c.substring(0,c.lastIndexOf("/")),M=I?`${I}/footprints`:"footprints",W=I?`${I}/outlines`:"outlines",A=I?`${I}/templates`:"templates";try{const $=await this.fetchFootprintsFromDirectory(r,s,M,a,[".js"],p,R);L.push(...$)}catch($){if($ instanceof le)throw $}if(me("outlines"))try{const $=await this.fetchFootprintsFromDirectory(r,s,W,a,[".js",".svg"],p,R);E.push(...$)}catch($){if($ instanceof le)throw $}if(me("templates"))try{const $=await this.fetchFootprintsFromDirectory(r,s,A,a,[".js"],p,R);S.push(...$)}catch($){if($ instanceof le)throw $}return await g(f,I,a,M,W,A),{config:b,footprints:L,outlines:E,templates:S,configPath:x}}const m=async b=>{const x=l(),{footprints:y,outlines:f,templates:L,pinnedCommits:E}=x;let S="",R="",I=!0;try{S=await this.fetchFileContent(r,s,"config.yaml",b,p),R=""}catch($){if($ instanceof le)throw $;try{S=await this.fetchFileContent(r,s,"config.yml",b,p),R=""}catch(U){if(U instanceof le)throw U;try{S=await this.fetchFileContent(r,s,"ergogen/config.yaml",b,p),R="ergogen"}catch(z){if(z instanceof le)throw z;try{S=await this.fetchFileContent(r,s,"ergogen/config.yml",b,p),R="ergogen"}catch(v){if(v instanceof le)throw v;const{configYamls:k,anyYamls:D}=await this.bfsForYamlFiles(r,s,b,p);if(k.length>0){const F=k[0];S=await this.fetchFileContent(r,s,F,b,p),R=F.includes("/")?F.substring(0,F.lastIndexOf("/")):""}else if(D.length>0){const F=D[0];S=await this.fetchFileContent(r,s,F,b,p),R=F.includes("/")?F.substring(0,F.lastIndexOf("/")):"",I=!1}else throw new Error("No YAML configuration files found in repository")}}}}if(Nn(S.length,!1),!I)return{config:S,footprints:[],outlines:[],templates:[],configPath:R};const M=R?`${R}/footprints`:"footprints",W=R?`${R}/outlines`:"outlines",A=R?`${R}/templates`:"templates";try{const $=await this.fetchFootprintsFromDirectory(r,s,M,b,[".js"],p,E);y.push(...$)}catch($){if($ instanceof le)throw $}if(me("outlines"))try{const $=await this.fetchFootprintsFromDirectory(r,s,W,b,[".js",".svg"],p,E);f.push(...$)}catch($){if($ instanceof le)throw $}if(me("templates"))try{const $=await this.fetchFootprintsFromDirectory(r,s,A,b,[".js"],p,E);L.push(...$)}catch($){if($ instanceof le)throw $}return await g(x,R,b,M,W,A),{config:S,footprints:y,outlines:f,templates:L,configPath:R}};if(a!=="main")return await m(a);try{return await m("main")}catch(b){if(b instanceof le)throw b;return await m("master")}}async fetchFootprintsFromDirectory(t,o,r,s,a,c,d){const p=[],l=async g=>{try{const m=await this.listDirectory(t,o,g,s,c);for(const b of m){const x=b.path.startsWith(g)?b.path:g?`${g}/${b.path}`:b.path;if(b.type==="file"){if(a.some(f=>b.name.endsWith(f)))try{const f=await this.fetchFileContent(t,o,x,s,c),L=r?x.slice(r.length+1).replace(/\.[^/.]+$/,""):x.replace(/\.[^/.]+$/,"");console.log(`[GitHub] Loaded footprint: ${L}`),p.push({name:L,content:f})}catch(f){if(f instanceof le)throw f;const L=f;console.warn(`Failed to fetch file content: ${x}`,L.stack||L)}}else b.type==="dir"?await l(x):b.type==="submodule"&&(d==null||d.set(x,b.commit))}}catch(m){if(m instanceof le||g===r)throw m}};return await l(r),p}async bfsForYamlFiles(t,o,r,s){const a=[],c=[],d=[{path:"",depth:0}],p=new Set;let l=0;for(;d.length>0&&l<Ea;){const{path:g,depth:m}=d.shift();if(!p.has(g)){p.add(g);try{l++;const b=await this.listDirectory(t,o,g,r,s);for(const x of b)if(x.type==="file"){const y=x.name.toLowerCase();(y.endsWith(".yaml")||y.endsWith(".yml"))&&!y.startsWith(".")&&y.replace(/\.(yaml|yml)$/,"")!=="metadata"&&y.replace(/\.(yaml|yml)$/,"")!=="virtual_env"&&(x.name==="config.yaml"||x.name==="config.yml"?a.push(x.path):c.push(x.path))}else x.type==="dir"&&m<Ra&&(x.name.startsWith(".")||d.push({path:x.path,depth:m+1}));if(a.length>0||c.length>0&&(d.length===0||d[0].depth>m))break}catch(b){if(b instanceof le)throw b;continue}}}return{configYamls:a,anyYamls:c}}}const Ua=(e,t)=>{var d,p,l,g;if(!e)return{isLimitExceeded:!1,error:null};if(t.includes("raw.githubusercontent.com"))return e.status===429?(console.warn("[GitHub] Raw content rate limit exceeded (429). Please wait 30 minutes and try again."),{isLimitExceeded:!0,error:"You've reached your hourly request allowance for loading content from GitHub. Please wait 30 minutes and try again."}):{isLimitExceeded:!1,error:null};const r=((d=e.headers)==null?void 0:d.get("X-RateLimit-Limit"))||"unknown",s=((p=e.headers)==null?void 0:p.get("X-RateLimit-Remaining"))||"unknown",a=((l=e.headers)==null?void 0:l.get("X-RateLimit-Used"))||"unknown",c=((g=e.headers)==null?void 0:g.get("X-RateLimit-Reset"))||"unknown";if(console.log(`[GitHub Rate Limit] Limit: ${r}, Remaining: ${s}, Used: ${a}, Reset: ${c}`),e.status===429)return{isLimitExceeded:!0,error:Pt("api.github.com",e)};if(e.status===403&&s==="0")return console.warn("[GitHub] Rate limit exceeded. Please wait and try again in about an hour."),{isLimitExceeded:!0,error:"Cannot load from GitHub right now. You've used your hourly request allowance. Please wait about an hour and try again."};if(s!=="unknown"&&r!=="unknown"){const m=parseInt(r),b=parseInt(s),x=(m-b)/m*100;if(x>=80&&b>0)return console.warn(`[GitHub] Approaching rate limit: ${x.toFixed(1)}% used`),{isLimitExceeded:!1,error:"Loading from GitHub may become unavailable soon. You've used most of your hourly request allowance. This will reset within an hour."}}return{isLimitExceeded:!1,error:null}};class Ba extends At{constructor(){super(...arguments);Xe(this,"rateLimitWarning",null)}parseUrl(o){let r="main",s;const a=on(o).pathname.split("/").filter(Boolean);if(a.length<2)throw new Error("Invalid GitHub URL. Must contain owner and repository.");const c=a[0];let d=a[1];const p=a.length===2||a.length===4&&a[2]==="tree";return p?a.length===4&&(r=a[3]):a[2]==="blob"||a[2]==="tree"?(r=a[3],s=a.slice(4).join("/")):s=a.slice(2).join("/"),d.endsWith(".git")&&(d=d.slice(0,-4)),{owner:c,repo:d,branch:r,filePath:s,isRepoRoot:p}}async fetchFileContent(o,r,s,a){const c=`https://raw.githubusercontent.com/${o}/${r}/${a}/${s}`,d=await fetch(c);if(this.checkRateLimits(d,c),!d.ok)throw new Error(`Failed to fetch file content from GitHub: ${d.status}`);return await d.text()}async listDirectory(o,r,s,a){const c=`https://api.github.com/repos/${o}/${r}/contents/${s}?ref=${a}`,d=await fetch(c);if(this.checkRateLimits(d,c),!d.ok){const g=`Failed to list directory from GitHub: ${d.status}`;throw d.status===404?new It(g):new Error(g)}const p=await d.json();let l=[];if(Array.isArray(p))l=p;else if(p&&typeof p=="object"&&"tree"in p&&Array.isArray(p.tree))l=p.tree;else throw new Error("Target path is not a directory");return l.map(g=>{const m=g.name||g.path.split("/").pop()||"";return g.type==="file"&&g.download_url===null?{name:m,path:g.path,type:"submodule",commit:g.sha}:{name:m,path:g.path,type:g.type==="tree"?"dir":g.type==="blob"?"file":g.type}})}checkRateLimits(o,r){const s=Ua(o,r);if(s.error&&!this.rateLimitWarning&&(this.rateLimitWarning=s.error),s.isLimitExceeded)throw new le(s.error||"Rate limit exceeded")}async fetchConfig(o){this.rateLimitWarning=null;const r=await super.fetchConfig(o);return this.rateLimitWarning&&(r.rateLimitWarning=this.rateLimitWarning),r}}dt.register(new Ba,["github.com","www.github.com"]);const Js=async e=>{const t=dt.resolve(e);if(!t)throw new Error("Unsupported repository provider URL");return t.fetchConfig(e)};function qs(e){return e.get("github")||e.get("codeberg")||e.get("forgejo")||e.get("gitea")||null}const Ta="Forgejo/Gitea requires a URL including the host (e.g., host/owner/repo)";function Ys(e,t){const o=t.trim();if(o.includes("://")||o.includes("github.com")||o.includes("codeberg.org"))return{url:o};switch(e){case"github":return{url:`https://github.com/${o}`};case"codeberg":return{url:`https://codeberg.org/${o}`};case"forgejo":{const r=o.split("/");return r.length>=2&&r[0].includes(".")?{url:`https://${o}`}:{error:Ta}}}}class Ga extends At{parseUrl(t){let o="main",r;const s=on(t).pathname.split("/").filter(Boolean);if(s.length<2)throw new Error("Invalid Codeberg URL. Must contain owner and repository name.");const a=s[0];let c=s[1];const d=s.length===2||s.length===5&&s[2]==="src"&&(s[3]==="branch"||s[3]==="commit");return d?s.length===5&&(o=s[4]):s.length>=5&&s[2]==="src"&&(s[3]==="branch"||s[3]==="commit")?(o=s[4],r=s.slice(5).join("/")):r=s.slice(2).join("/"),c.endsWith(".git")&&(c=c.slice(0,-4)),{owner:a,repo:c,branch:o,filePath:r,isRepoRoot:d}}async fetchFileContent(t,o,r,s){const a=`https://codeberg.org/api/v1/repos/${t}/${o}/raw/${r}?ref=${s}`,c=await fetch(a);if(c.status===429)throw new le(Pt("codeberg.org",c));if(!c.ok)throw new Error(`Failed to fetch file content from Codeberg API: ${c.status}`);return await c.text()}async listDirectory(t,o,r,s){const a=r?`/${r}`:"",c=`https://codeberg.org/api/v1/repos/${t}/${o}/contents${a}?ref=${s}`,d=await fetch(c);if(d.status===429)throw new le(Pt("codeberg.org",d));if(!d.ok){const l=`Failed to list directory from Codeberg API: ${d.status}`;throw d.status===404?new It(l):new Error(l)}const p=await d.json();if(!Array.isArray(p))throw new Error("Target path is not a directory");return p.map(l=>{const g=l.path||l.name;return l.type==="submodule"?{name:l.name,path:g,type:"submodule",commit:l.sha}:{name:l.name,path:g,type:l.type}})}}dt.register(new Ga,["codeberg.org","www.codeberg.org"]);class Ka extends At{parseUrl(t){let o="",r="",s="main",a,c=!0;const d=on(t),p=d.origin,l=d.pathname.split("/").filter(Boolean);if(l.length<2)throw new Error("Invalid Forgejo/Gitea URL. Must contain owner and repository name.");return o=l[0],r=l[1],c=l.length===2||l.length===5&&l[2]==="src"&&(l[3]==="branch"||l[3]==="commit"),c?l.length===5&&(s=l[4]):l.length>=5&&l[2]==="src"&&(l[3]==="branch"||l[3]==="commit")?(s=l[4],a=l.slice(5).join("/")):a=l.slice(2).join("/"),r.endsWith(".git")&&(r=r.slice(0,-4)),{owner:o,repo:r,branch:s,filePath:a,isRepoRoot:c,host:p}}async fetchFileContent(t,o,r,s,a){const c=`${a}/api/v1/repos/${t}/${o}/raw/${r}?ref=${s}`,d=await fetch(c);if(d.status===429)throw new le(Pt(new URL(a).host,d));if(!d.ok)throw new Error(`Failed to fetch file content from Gitea/Forgejo API: ${d.status}`);return await d.text()}async listDirectory(t,o,r,s,a){const c=r?`/${r}`:"",d=`${a}/api/v1/repos/${t}/${o}/contents${c}?ref=${s}`,p=await fetch(d);if(p.status===429)throw new le(Pt(new URL(a).host,p));if(!p.ok){const g=`Failed to list directory from Gitea/Forgejo API: ${p.status}`;throw p.status===404?new It(g):new Error(g)}const l=await p.json();if(!Array.isArray(l))throw new Error("Target path is not a directory");return l.map(g=>{const m=g.path||g.name;return g.type==="submodule"?{name:g.name,path:m,type:"submodule",commit:g.sha}:{name:g.name,path:m,type:g.type}})}}const Ha=new Ka;dt.register(Ha);const Va=({processInjectionsWithConflictResolution:e,setError:t,showAddressError:o})=>{const[r,s]=u.useState(!1),a=u.useRef(!1);return u.useEffect(()=>{const c=async()=>{const d=new URLSearchParams(window.location.search),p=d.get("github"),l=d.get("codeberg");let g=qs(d);if(g){if(l&&!l.includes("codeberg.org"))g=`https://codeberg.org/${l}`;else if(p&&!p.includes("github.com"))g=`https://github.com/${p}`;else if(!p&&!l){const m=Ys("forgejo",g);if("error"in m){o(m.error);return}g=m.url}s(!0),console.log("[useConfigLoader] Loading from URL parameter:",g);try{const m=await Js(g);console.log("[useConfigLoader] Fetch result:",{configLength:m.config.length,footprintsCount:m.footprints.length,outlinesCount:m.outlines.length,configPath:m.configPath,rateLimitWarning:m.rateLimitWarning}),m.rateLimitWarning&&t(m.rateLimitWarning);const b=Ks(m.footprints,m.outlines,m.templates);await e(b,m.config)}catch(m){console.error("[useConfigLoader] Failed to load from remote repository:",m),o(`Failed to load from remote repository: ${m instanceof Error?m.message:String(m)}`)}finally{s(!1)}}};a.current||(a.current=!0,c())},[e,t,o]),{isLoading:r}},yr="background-preview-",Ja=()=>({version:0,active:null,settledVersion:null,settledRequestKey:null}),qa=e=>!e||!e.startsWith(yr)?null:e.slice(yr.length),Ya=(e,t,o,r)=>JSON.stringify([e,t,o,r]),Xa=(e,t,o)=>{var s;return o?(((s=e.active)==null?void 0:s.requestKey)??e.settledRequestKey)===t:!1},Za=(e,t)=>{e.version+=1;const r={requestId:`${t.isManual?"ergogen-manual":"ergogen-generate"}-${e.version}-${t.now??Date.now()}`,version:e.version,targetConfigId:t.targetConfigId,requestKey:t.requestKey,isManual:t.isManual};return e.active=r,e.settledVersion=null,e.settledRequestKey=null,r},Qa=(e,t)=>{const o=qa(t.requestId);if(o!==null)return{kind:"background-preview",configId:o};if(!e.active||t.requestId!==e.active.requestId)return{kind:"stale"};const r=e.active;return e.active=null,t.type==="error"?(e.settledVersion=null,e.settledRequestKey=null,{kind:"active-error",isManual:r.isManual}):t.type==="success"?(e.settledVersion=r.version,e.settledRequestKey=r.requestKey,{kind:"active-success",version:r.version,targetConfigId:r.targetConfigId,isManual:r.isManual}):(e.settledVersion=null,e.settledRequestKey=null,{kind:"active-unknown",isManual:r.isManual})},ec=(e,t)=>e.active===null&&e.settledVersion!==null&&t===e.settledVersion,bn=e=>{e.active=null,e.settledVersion=null,e.settledRequestKey=null},xr=e=>{e.version+=1,e.active=null,e.settledVersion=null,e.settledRequestKey=null};class Re extends Error{constructor(o,r){super(r);Xe(this,"name","AutorouteFailure");Xe(this,"reason");this.reason=o}}const tc=2e4,nc='The autorouter reads only KiCad 8 boards. Please add "template: kicad8" to your PCB definition.',oc=({name:e,message:t,code:o})=>e==="KicadPcbError"&&o==="kicad-version-unsupported"?new Re("unsupported_board",nc):e==="UnsupportedBoardError"?new Re("unsupported_board",t):e==="KicadPcbError"||e==="DsnParseError"||e==="ExtraRulesError"?new Re("parse_error",t):new Re("unknown",t),rc=(e,t,o,r,s)=>new Promise((a,c)=>{const d=new AbortController,p={signal:d.signal},l=()=>{d.abort(),s()},g=b=>{l(),c(b)},m=()=>g(new Re("worker_crash","The autorouter stopped unexpectedly."));e.addEventListener("message",b=>{const x=b.data;x.id===t.id&&(x.type==="progress"?r==null||r(x.progress):x.type==="success"?(l(),a(x.result)):g(oc(x.error)))},p),e.addEventListener("error",m,p),e.addEventListener("messageerror",m,p);for(const b of o.cancel)b.addEventListener("abort",()=>g(b.reason),p);o.timeout.addEventListener("abort",()=>g(new Re("timeout",`Routing did not finish within ${t.settings.timeLimitSeconds} seconds.`)),p);try{e.postMessage(t)}catch(b){g(b)}}),Xs=({createWorker:e=Yi,watchdog:t=o=>AbortSignal.timeout(o)}={})=>{let o,r=1;return{routePcb:async(c,{settings:d,signal:p,onProgress:l})=>{if(o)throw new Re("unknown","Another board is still being routed.");p==null||p.throwIfAborted();const g=e();if(!g)throw new Re("unavailable","This browser cannot start the autorouter.");const m=new AbortController;o=m;let b=!1;const x=()=>{b||(b=!0,g.terminate(),o===m&&(o=void 0))},y=performance.now();try{return{...await rc(g,{type:"route",id:r++,pcb:c,settings:d},{cancel:p?[p,m.signal]:[m.signal],timeout:t(d.timeLimitSeconds*1e3+tc)},l,x),durationMs:performance.now()-y}}finally{x()}},dispose:()=>o==null?void 0:o.abort()}},sc=20240108,Zs="_routed",ic=e=>{const t=e.match(/\(version\s+"?(\d+)"?\s*\)/);return t?Number(t[1]):null},Qs=(e,t,o)=>{if(e.startsWith("_")||e.endsWith(Zs)||Object.hasOwn(t,e))return"none";const r=ic(o);return r!==null&&r>=sc?"eligible":"unsupported"},ei=(e,t,o)=>Qs(e,t,o)==="eligible",ti=(e,t)=>{if(!t(e))return e;let o=2;for(;t(`${e}_${o}`);)o++;return`${e}_${o}`},ni=(e,t,o,r)=>{const s=[...Object.values(o),...Object.values(r)].find(a=>a.sourceName===e);return s?s.routedName:ti(`${e}${Zs}`,a=>t.includes(a)||Object.hasOwn(o,a)||Object.hasOwn(r,a))},oi=(e,t)=>{const o=Object.values(t);if(o.length===0)return{results:e,routedExposedNames:{}};const r=(e==null?void 0:e.pcbs)??{},s=new Set([...Object.keys(r),...o.map(l=>l.routedName)]),a={};for(const l of o){if(!Object.hasOwn(r,l.routedName)){a[l.routedName]=l.routedName;continue}const g=ti(l.routedName,m=>s.has(m));s.add(g),a[l.routedName]=g}const c={};for(const[l,g]of Object.entries(r)){c[l]=g;for(const m of o)m.sourceName===l&&(c[a[m.routedName]]=m.pcb)}for(const l of o)Object.hasOwn(r,l.sourceName)||(c[a[l.routedName]]=l.pcb);const d={},p={};for(const l of o)d[l.sourceName]=l.dsn,p[l.sourceName]=l.ses;return{results:{...e,pcbs:c,pcbDsns:d,pcbSess:p},routedExposedNames:a}},kr=e=>e.replace(/"(?:[^"\\]|\\.)*"|\((uuid|tstamp)\s+(?:"[^"]*"|[^\s()"]+)\s*\)|\((date)\s+"\d{4}-\d{2}-\d{2}"\s*\)/g,(t,o,r)=>o||r?`(${o??r})`:t),vr=new WeakMap,ac=(e,t)=>{const o=e.sourcePcb;if(t===o)return!0;const r=vr.get(e);if((r==null?void 0:r.current)===t&&r.source===o)return r.matches;const s=kr(t)===kr(o);return vr.set(e,{current:t,source:o,matches:s}),s},ri=(e,t,o)=>{if(t&&!Object.hasOwn(t,e.sourceName))return"orphaned";if(o!==e.settingsKey)return"stale";const r=t==null?void 0:t[e.sourceName];return r===void 0||ac(e,r)?"fresh":"stale"},_r=e=>`${e} has no connections left to route.`,jr=e=>e===1?"1 connection is still unrouted":`${e} connections are still unrouted`,cc=(e,t)=>{const o=`Finish ${e.unrouted===1?"it":"them"} in KiCad.`;return e.stoppedBy==="time"?`Autorouting of ${e.sourceName} stopped after ${t} seconds and delivered the best partial result (${jr(e.unrouted)}). ${o}`:`${e.routedName}.kicad_pcb is partially routed: ${jr(e.unrouted)}. ${o}`},lc={offline:"You appear to be offline, and the autorouter needs a connection the first time it runs.",reload:"If a new version of the app was released, reload the page and try again."},dc=(e,t,o)=>{const r=o?` ${lc[o]}`:"";return`Autorouting of ${e} failed: ${t.replace(/\.$/,"")}.${r} Your other outputs are unaffected.`},wn="byConfig",uc=3e3,si=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),$r=e=>typeof e=="string"&&e.length>0&&e!=="__proto__",pc=e=>si(e)&&$r(e.sourceName)&&$r(e.routedName)&&typeof e.pcb=="string"&&typeof e.sourcePcb=="string"&&typeof e.dsn=="string"&&typeof e.ses=="string"&&typeof e.settingsKey=="string"&&(e.status==="complete"||e.status==="partial")&&(e.stoppedBy==="converged"||e.stoppedBy==="passes"||e.stoppedBy==="effort"||e.stoppedBy==="time")&&typeof e.unrouted=="number"&&Number.isSafeInteger(e.unrouted)&&e.unrouted>=0&&typeof e.durationMs=="number"&&Number.isFinite(e.durationMs)&&e.durationMs>=0,fc=e=>{const t={};if(!si(e))return t;for(const[o,r]of Object.entries(e))pc(r)&&r.routedName===o&&(t[o]=r);return t},Zn=async(e,t)=>{try{return await new Promise(o=>{const r=AbortSignal.timeout(uc),s=indexedDB.open("ergogen:routed-pcbs",1);let a=!1;const c=p=>{a=!0,r.onabort=null,o(p)},d=()=>c(!1);r.onabort=d,s.addEventListener("blocked",d),s.onerror=d,s.onupgradeneeded=()=>s.result.createObjectStore(wn),s.onsuccess=()=>{const p=s.result;try{if(a)return;const l=p.transaction(wn,e);l.oncomplete=()=>c(!0),l.onabort=d,t(l.objectStore(wn))}catch{d()}finally{p.close()}}})}catch{return!1}},ii=async e=>{const t=Object.create(null);return e.length?await Zn("readonly",r=>{for(const s of e){const a=r.get(s);a.onsuccess=()=>{const c=fc(a.result);Object.keys(c).length&&(t[s]=c)}}})?t:{}:t},hc=async e=>(await ii([e]))[e]??{},Cr=async(e,t)=>{await Zn("readwrite",o=>o.put(t,e))},Sr=async e=>{await Zn("readwrite",t=>t.delete(e))},Me={trackWidthMm:.15,clearanceMm:.2,viaDiameterMm:.56,viaDrillMm:.3,edgeClearanceMm:.2,holeClearanceMm:.2,minNeckWidthMm:.15,minTrackWidthMm:.1,minClearanceMm:.1,minViaDiameterMm:.25,minViaDrillMm:.15,extraRulesJson:"",maxPasses:200,timeLimitSeconds:300,seed:1},mc=["trackWidthMm","clearanceMm","viaDiameterMm","viaDrillMm","edgeClearanceMm","holeClearanceMm","minNeckWidthMm","minTrackWidthMm","minClearanceMm","minViaDiameterMm","minViaDrillMm"],gc={maxPasses:{min:1,max:2e3},timeLimitSeconds:{min:10,max:1800},seed:{min:0,max:Number.MAX_SAFE_INTEGER}},ct=e=>Math.round(e*1e3),ai=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),bc=(e,t)=>typeof e=="number"&&Number.isFinite(ct(e))&&ct(e)>=1?e:Me[t],yn=(e,t)=>{if(typeof e!="number"||!Number.isFinite(e))return Me[t];const{min:o,max:r}=gc[t];return Math.min(r,Math.max(o,Math.round(e)))},Gt=e=>{const t=ai(e)?e:{},o=Object.fromEntries(mc.map(r=>[r,bc(t[r],r)]));return ct(o.viaDrillMm)>=ct(o.viaDiameterMm)&&(o.viaDiameterMm=Me.viaDiameterMm,o.viaDrillMm=Me.viaDrillMm),ct(o.minViaDrillMm)>=ct(o.minViaDiameterMm)&&(o.minViaDiameterMm=Me.minViaDiameterMm,o.minViaDrillMm=Me.minViaDrillMm),o.minNeckWidthMm=Math.min(o.minNeckWidthMm,o.trackWidthMm),{...o,extraRulesJson:typeof t.extraRulesJson=="string"?t.extraRulesJson:"",maxPasses:yn(t.maxPasses,"maxPasses"),timeLimitSeconds:yn(t.timeLimitSeconds,"timeLimitSeconds"),seed:yn(t.seed,"seed")}},wc=e=>{if(e.trim()==="")return{};let t;try{t=JSON.parse(e)}catch(o){return{error:`The advanced rules are not valid JSON: ${o instanceof Error?o.message:String(o)}`}}return ai(t)?{rules:t}:{error:"The advanced rules must be a JSON object."}},Qn=e=>JSON.stringify(Object.fromEntries(Object.keys(Me).map(t=>[t,e[t]]))),On="ergogen:config",Yt="ergogen:multi-config",Mn="LOCAL_STORAGE_CONFIG",Er=5e3,ci=e=>!e||!Array.isArray(e)?e:e.filter(t=>{if(!Array.isArray(t)||t.length!==3)return!0;const[o]=t;return!(o==="outline"&&!me("outlines")||o==="template"&&!me("templates"))}),yc=e=>{if(!e||!Array.isArray(e))return null;const t=e.some(a=>Array.isArray(a)&&a[0]==="outline"),o=e.some(a=>Array.isArray(a)&&a[0]==="template"),r=t&&!me("outlines"),s=o&&!me("templates");if(r||s){const a=[];return r&&a.push("outlines"),s&&a.push("templates"),`Custom ${a.join(" and ")} were skipped because the respective feature flags are disabled in settings.`}return null},xc=e=>{if(!e||typeof e!="object")return null;const t=e;if(!t.pcbs||typeof t.pcbs!="object")return null;const o=t.pcbs;for(const r of Object.values(o))if(r&&typeof r=="object"&&(!r.template||r.template==="kicad5")){const s=r.footprints;if(s&&typeof s=="object"){for(const a of Object.values(s))if(a&&typeof a=="object"&&typeof a.what=="string"&&a.what.startsWith("ceoloide"))return'KiCad 5 is deprecated. Please add "template: kicad8" to your PCB definitions to avoid errors when opening PCB files with KiCad 8 or newer.'}}return null},kc=(e,t)=>{if(e&&typeof e=="object"){const o=e;return o.points&&t?{...o,pcbs:void 0,cases:void 0}:o}return e},Wn=e=>{var t;return((t=e==null?void 0:e.getRealtimeConfigInput)==null?void 0:t.call(e))??(e==null?void 0:e.configInput)??""},Rr="Legacy Config",vc="Legacy Config (older)",xn=()=>({version:2,activeConfigId:null,configs:[]}),_c=(e,t)=>{if(!e)return{container:xn()};try{const o=JSON.parse(e);if(o&&typeof o.version=="number"){const r=(o.configs||[]).map(s=>({...s,createdAt:s.createdAt||t,updatedAt:s.updatedAt||t}));return{container:{...o,configs:r}}}}catch(o){return{container:xn(),readError:o}}return{container:xn()}},Pr=e=>{if(e===null)return"";let t;try{t=JSON.parse(e)}catch{return e}return typeof t=="string"?t:e},kn=e=>e.trim()==="",jc=(e,t,o)=>{const{container:r,readError:s}=_c(e.multiConfig,t),a=Pr(e.legacyConfig),c=Pr(e.singleConfig),d=kn(c)?a:c;if(kn(d))return{container:r,stored:e,readError:s};const p=r.configs.some(f=>f.name===Rr),l=f=>p&&r.configs.some(L=>L.config===f),g=new Set(r.configs.map(f=>f.name)),m=(f,L)=>{let E=f;for(let S=2;g.has(E);S++)E=`${f} ${S}`;return g.add(E),{id:o(),name:E,config:L,createdAt:t,updatedAt:t}},b=[{name:vc,text:a===d?"":a},{name:Rr,text:d}].filter(({text:f})=>!kn(f)&&!l(f)).map(({name:f,text:L})=>m(f,L)),x={...e,legacyConfig:null,singleConfig:null};if(b.length===0)return{container:r,stored:x,readError:s};const y={version:2,activeConfigId:p?r.activeConfigId:b[b.length-1].id,configs:[...r.configs,...b]};return{container:y,stored:{...x,multiConfig:JSON.stringify(y)},readError:s}},ot=(e,t)=>{if(typeof window>"u")return t;try{const o=localStorage.getItem(e);return o!==null?JSON.parse(o):t}catch{return t}},vn=()=>({debug:ot("ergogen:config:debug",!1),autoGen:ot("ergogen:config:autoGen",!0),autoGen3D:ot("ergogen:config:autoGen3D",!0),kicanvasPreview:ot("ergogen:config:kicanvasPreview",!0),stlPreview:ot("ergogen:config:stlPreview",!0),autorouting:ot("ergogen:config:autorouting",!1),sendUsageMetrics:tn()}),li=u.createContext(null),jt=()=>typeof window<"u"&&window.crypto&&window.crypto.randomUUID?window.crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,e=>{const t=Math.random()*16|0;return(e==="x"?t:t&3|8).toString(16)}),_n=(e,t)=>{let o=0;for(const r of e){const s=r.name.match(t);if(s){const a=parseInt(s[1],10);!isNaN(a)&&a>o&&(o=a)}}return o+1},Xt="ergogen:deleted-config",$c=e=>{try{const t=localStorage.getItem(Xt),o={version:1,configs:[]};if(t){const s=JSON.parse(t);s&&Array.isArray(s.configs)&&(o.configs=s.configs,s.version!==void 0&&(o.version=s.version))}const r={...e,deletedAt:new Date().toISOString()};o.configs.push(r),localStorage.setItem(Xt,JSON.stringify(o))}catch(t){console.error("Failed to save deleted config to storage:",t)}},Ir=()=>{try{const e=localStorage.getItem(Xt);if(!e)return;const t=JSON.parse(e);if(!t||!Array.isArray(t.configs))return;let o=t.configs;const r=Date.now(),s=90*24*60*60*1e3;o=o.filter(c=>{const d=new Date(c.deletedAt).getTime();return r-d<=s}),o.length>100&&(o.sort((c,d)=>{const p=new Date(c.updatedAt).getTime(),l=new Date(d.updatedAt).getTime();return p-l}),o=o.slice(o.length-100));const a={version:t.version||1,configs:o};localStorage.setItem(Xt,JSON.stringify(a))}catch(e){console.error("Failed to prune deleted configs:",e)}},Lr=e=>{if(!e)return;let t="";if(typeof e=="string")t=e;else if(Array.isArray(e))t=e.join("");else return;return t=t.replace(/width="[^"]+"/,'width="284px"').replace(/height="[^"]+"/,'height="134px"'),t=t.replace(/<svg/,'<svg style="background-color: rgb(51,51,51);"'),t=t.replaceAll(/stroke="#000"/g,'stroke="#AAA"'),t=t.replaceAll(/stroke:#000/g,"stroke:#AAA"),t},ke=(e,t,o=2)=>{if(typeof window>"u")return;const r={version:o,activeConfigId:t,configs:e};localStorage.setItem(Yt,JSON.stringify(r))},Cc=()=>{if(typeof window>"u")return{version:2,activeConfigId:null,configs:[]};const e={multiConfig:localStorage.getItem(Yt),legacyConfig:localStorage.getItem(Mn),singleConfig:localStorage.getItem(On)},t=jc(e,new Date().toISOString(),jt);t.readError&&console.error("Failed to parse multi-config storage:",t.readError);const o=[[Yt,"multiConfig"],[Mn,"legacyConfig"],[On,"singleConfig"]];for(const[r,s]of o){const a=t.stored[s];a!==e[s]&&(a===null?localStorage.removeItem(r):localStorage.setItem(r,a))}return t.container},Sc=({initialInjectionInput:e,hashError:t,autorouterFactory:o=Xs,children:r})=>{const[s]=u.useState(()=>{if(typeof window>"u")return!1;const w=localStorage.getItem(Mn),_=localStorage.getItem(On);return!!(w||_)}),[a]=u.useState(()=>{if(typeof window>"u")return 2;const w=localStorage.getItem(Yt);if(w)try{const _=JSON.parse(w);if(_&&typeof _.version=="number")return _.version}catch(_){console.warn("Failed to parse loaded version:",_)}return 1}),[c]=u.useState(()=>Cc()),[d,p]=u.useState(()=>c.configs),[l,g]=u.useState(()=>c.activeConfigId),[m,b]=u.useState(!1),[x,y]=u.useState(null),[f,L]=u.useState(()=>{if(c.activeConfigId){const w=c.configs.find(_=>_.id===c.activeConfigId);return w?w.config:""}return""}),E=u.useRef(d),S=u.useRef(l),R=u.useRef(m),I=u.useRef(x),M=u.useRef(f);u.useEffect(()=>{E.current=d},[d]),u.useEffect(()=>{S.current=l,R.current=m},[l,m]),u.useEffect(()=>{I.current=x},[x]),u.useEffect(()=>{M.current=f},[f]);const W=u.useRef(f);u.useEffect(()=>{W.current=f},[f]);const A=u.useCallback(w=>{W.current=w},[]),$=u.useCallback(()=>W.current,[]),U=u.useRef(void 0),z=u.useRef(null),v=u.useRef(null),k=u.useCallback(()=>{v.current&&(clearTimeout(v.current.timeoutId),v.current=null)},[]),D=u.useCallback(()=>{const w=v.current;w&&(k(),T(w.name,w.payload))},[k]),F=u.useCallback(()=>{if(D(),z.current){const{timeoutId:w,payload:_,configId:C}=z.current;clearTimeout(w),T("keyboard_generated",_),U.current=C,z.current=null}},[D]),N=u.useCallback(()=>{U.current=void 0,D(),z.current&&(clearTimeout(z.current.timeoutId),z.current=null)},[D]),[O,H]=ur("ergogen:injection",e),[q,Y]=u.useState(null),[J,P]=u.useState(null),[G,ne]=u.useState(null),[re,Q]=u.useState(null),[de,fe]=u.useState(null),Se=u.useRef(de);Se.current=de;const[Ie,ve]=u.useState(0),ye=u.useRef(Ja()),[_e,j]=u.useState({}),V=u.useRef(_e),[oe,se]=u.useState({}),X=u.useRef(oe),[je,Ge]=u.useState({}),Dt=u.useRef(null),ut=u.useRef([]),Qe=u.useRef(new Map),zt=u.useRef(!1),Ke=u.useRef(0),pt=u.useRef(null),et=u.useCallback(()=>{Ke.current+=1,pt.current=null,ut.current=[],zt.current=!1;for(const w of Qe.current.values())w.abort();Qe.current.clear(),V.current={},j({}),X.current={},se({}),Ge({})},[]),Ee=u.useCallback(()=>{xr(ye.current),fe(null),he(!1),$e(!1),et()},[et]),[ie,oo]=ur("ergogen:settings",vn()),We=(ie==null?void 0:ie.debug)??!1,Le=(ie==null?void 0:ie.autoGen)??!0,Ae=(ie==null?void 0:ie.autoGen3D)??!0,ft=(ie==null?void 0:ie.kicanvasPreview)??!0,He=(ie==null?void 0:ie.stlPreview)??!0,ro=u.useRef(He);ro.current=He;const[Fe,Pi]=u.useState(tn),Ue=u.useRef(ie);Ue.current=ie;const so=u.useRef(Le);so.current=Le;const an=u.useRef(Fe);an.current=Fe;const ue=u.useCallback(w=>{const _=Ue.current||vn(),C=w(_);Ue.current=C,oo(C)},[oo]),io=u.useCallback(w=>{ue(_=>{const C=typeof w=="function"?w(_.debug):w;return{..._,debug:C}})},[ue]),ao=u.useCallback(w=>{ue(_=>{const C=typeof w=="function"?w(_.autoGen):w;return{..._,autoGen:C}})},[ue]),co=u.useCallback(w=>{ue(_=>{const C=typeof w=="function"?w(_.autoGen3D):w;return{..._,autoGen3D:C}})},[ue]),lo=u.useCallback(w=>{ue(_=>{const C=typeof w=="function"?w(_.kicanvasPreview):w;return{..._,kicanvasPreview:C}})},[ue]),uo=u.useCallback(w=>{ue(_=>{const C=typeof w=="function"?w(_.stlPreview):w;return{..._,stlPreview:C}})},[ue]),Ve=(ie==null?void 0:ie.autorouting)??!1,po=ie==null?void 0:ie.autoroutingSettings,fo=u.useMemo(()=>Gt(po),[po]),ho=Ke.current;u.useEffect(()=>{if(!Ve||m||!l)return;const w=V.current;if(Object.keys(w).length)return;const _=hc(l).then(C=>{ho!==Ke.current||l!==S.current||w!==V.current||!Object.keys(C).length||(V.current=C,j(C))});return pt.current=_,()=>{pt.current=null}},[l,Ve,m,ho]);const Nt=u.useCallback(w=>{V.current=w,j(w);const _=S.current;!_||R.current||(Object.keys(w).length?Cr(_,w):Sr(_))},[]),mo=u.useCallback(w=>{const _=Ue.current||vn(),C=typeof w=="function"?w(_.autorouting??!1):w;ue(B=>({...B,autorouting:C})),C||et()},[ue,et]),go=u.useCallback(w=>{ue(_=>({..._,autoroutingSettings:Gt(w)}))},[ue]),bo=u.useCallback(()=>{ue(w=>({...w,autoroutingSettings:{...Me}}))},[ue]),De=u.useCallback((w,_)=>{Ge(C=>{if(_!==null)return{...C,[w]:_};if(!Object.hasOwn(C,w))return C;const{[w]:B,...ee}=C;return ee})},[]),cn=u.useCallback((w,_)=>{const C=X.current[w];C&&(X.current={...X.current,[w]:{...C,..._}},se(X.current))},[]),ht=u.useCallback(w=>{if(!Object.hasOwn(X.current,w))return;const{[w]:_,...C}=X.current;X.current=C,se(C)},[]),wo=u.useCallback(async(w,_)=>{const{sourceName:C,routedName:B}=w,ee=new AbortController;Qe.current.set(B,ee),cn(B,{state:"routing"});const Z=()=>_===Ke.current&&!ee.signal.aborted;try{Dt.current??(Dt.current=o());const K=await Dt.current.routePcb(w.sourcePcb,{settings:w.settings,signal:ee.signal,onProgress:({phase:be,pass:te,conflicts:ce,netsRouted:ze,netsTotal:Ye})=>{const Te={phase:be,pass:te,conflicts:ce,netsRouted:ze,netsTotal:Ye},Ne=X.current[B],pe=Object.keys(Te).some(Ce=>(Ne==null?void 0:Ne[Ce])!==Te[Ce]);Z()&&pe&&cn(B,Te)}});if(pt.current&&await pt.current,!Z())return;if(ht(B),K.pcb===w.sourcePcb){De(C,_r(C));return}const ae={sourceName:C,routedName:B,pcb:K.pcb,dsn:K.dsn,ses:K.ses,sourcePcb:w.sourcePcb,settingsKey:w.settingsKey,status:K.status,unrouted:K.unrouted,stoppedBy:K.stoppedBy,durationMs:K.durationMs};Nt({...V.current,[B]:ae}),T("autorouting_completed",{duration_ms:Math.round(K.durationMs),status:K.status,nets_total:K.netsTotal,unrouted:K.unrouted,stopped_by:K.stoppedBy}),De(C,K.status==="partial"?cc(ae,w.settings.timeLimitSeconds):null)}catch(K){if(!Z())return;ht(B);const ae=K instanceof Re?K.reason:"unknown";if(T("autorouting_failed",{reason:ae}),ae==="no_nets"){De(C,_r(C));return}const be=K instanceof Error?K.message:String(K),ce=typeof navigator<"u"&&navigator.onLine===!1?"offline":"reload";De(C,dc(C,be,ae==="worker_crash"?ce:void 0))}finally{Qe.current.get(B)===ee&&Qe.current.delete(B)}},[o,cn,ht,De,Nt]),yo=u.useCallback(async()=>{if(zt.current)return;zt.current=!0;const w=Ke.current;for(;w===Ke.current;){const _=ut.current.shift();if(_===void 0)break;const C=X.current[_];C&&await wo(C,w)}w===Ke.current&&(zt.current=!1)},[wo]),xo=u.useCallback(w=>{var K,ae,be;if(!(((K=Ue.current)==null?void 0:K.autorouting)??!1))return;const _=(ae=Se.current)==null?void 0:ae.pcbs,C=_==null?void 0:_[w];if(typeof C!="string"||!ei(w,V.current,C))return;const B=X.current;if(Object.values(B).some(te=>te.sourceName===w))return;const ee=Gt((be=Ue.current)==null?void 0:be.autoroutingSettings),Z=ni(w,Object.keys(_??{}),V.current,B);De(w,null),X.current={...B,[Z]:{sourceName:w,routedName:Z,sourcePcb:C,settings:ee,settingsKey:Qn(ee),state:"queued"}},se(X.current),ut.current.push(Z),yo()},[yo,De]),ko=u.useCallback(w=>{var _,C;(((_=Ue.current)==null?void 0:_.autorouting)??!1)&&(ut.current=ut.current.filter(B=>B!==w),(C=Qe.current.get(w))==null||C.abort(),ht(w))},[ht]),vo=u.useCallback(w=>{var B;if(!(((B=Ue.current)==null?void 0:B.autorouting)??!1)||!Object.hasOwn(V.current,w))return;const{[w]:_,...C}=V.current;Nt(C),De(_.sourceName,null)},[Nt,De]),_o=u.useCallback(()=>Ge({}),[]),{results:jo,routedExposedNames:$o}=u.useMemo(()=>oi(de,_e),[de,_e]),Co=Object.keys(oe).length>0,So=Object.values(je).join(`
`)||null,mt=u.useCallback((w,_,C)=>{if(k(),C||!so.current){T(w,_);return}const B=setTimeout(()=>{v.current=null,T(w,_)},Er);v.current={name:w,payload:_,timeoutId:B}},[k]),Eo=u.useCallback(w=>{const _=typeof w=="function"?w(an.current):w;an.current=_,ca(_),Pi(_),ue(C=>({...C,sendUsageMetrics:_}))},[ue]);u.useEffect(()=>{Ms()},[Fe]);const[Be,Ro]=u.useState(!1),[Po,Ii]=u.useState(!1),[Io,Lo]=u.useState(!1),[Ao,Do]=u.useState(!0),[zo,No]=u.useState(!0),[Oo,he]=u.useState(!1),[Mo,gt]=u.useState(!1),xe=u.useRef(null),Je=u.useRef(null),[Wo,$e]=u.useState(!1),Fo=u.useRef(!0),ln=u.useRef(null);u.useEffect(()=>{Ir()},[]),u.useEffect(()=>{t&&Y(t)},[t]);const dn=u.useRef(null),Li=u.useCallback(w=>{dn.current=w,Y(w)},[]),Uo=u.useCallback(()=>{dn.current=null,Y(null)},[]),Bo=u.useCallback(()=>P(null),[]),To=u.useCallback(()=>ne(null),[]),Go=u.useCallback(()=>Q(null),[]),Ko=u.useCallback(w=>{var B,ee,Z,K,ae,be;const _=w.data,C=Qa(ye.current,_);if(C.kind==="background-preview"){const te=C.configId;if(_.type==="success"&&_.results){const ce=_.results,ze=((ee=(B=ce.outlines)==null?void 0:B.preview)==null?void 0:ee.svg)||((Z=ce.demo)==null?void 0:Z.svg),Ye=Lr(ze);Ye&&p(Te=>{const Ne=Te.map(pe=>pe.id===te?{...pe,previewSvg:Ye}:pe);return ke(Ne,S.current,2),Ne})}else _.type==="error"&&console.warn(`Background generation failed for config ${te}:`,_.error);return}if(C.kind!=="stale"){if(C.kind==="active-error"){const te=_.type==="error"&&_.error||"Unknown worker error",ce=_.type==="error"?_.code:"UNCLASSIFIED";console.error("--- Ergogen worker error:",te),Y(te),he(!1),$e(!1),mt("generation_failed",{error_code:ce,error_kind:Rt[ce].kind,stored_configs_count:E.current.length,trigger:C.isManual?"manual":"auto"},C.isManual);return}if(C.kind==="active-success")if(_.type==="success"&&_.warnings&&_.warnings.length>0&&P(te=>(te?te+`
`:"")+_.warnings.join(`
`)),_.type==="success"&&_.results){const te=_.results,ce=ln.current?performance.now()-ln.current:0;mt("generation_completed",{duration_ms:Math.round(ce),points_count:te.points?Object.keys(te.points).length:0,pcbs_count:te.pcbs?Object.keys(te.pcbs).length:0,cases_count:te.cases?Object.keys(te.cases).length:0,has_outlines:!!te.outlines,stored_configs_count:E.current.length,trigger:C.isManual?"manual":"auto"},C.isManual);try{const pe=we.dump(te.canonical||{}),Ce=we.dump(te.points||{}),Oe=wa(pe,Ce,Math.round(ce),U.current);if(Oe.config_id!==U.current){z.current&&clearTimeout(z.current.timeoutId);const Ni=setTimeout(()=>{T("keyboard_generated",Oe),U.current=Oe.config_id,z.current=null},Er);z.current={timeoutId:Ni,payload:Oe,configId:Oe.config_id}}}catch(pe){console.error("Failed to generate keyboard configuration analytics:",pe)}const ze=((ae=(K=te.outlines)==null?void 0:K.preview)==null?void 0:ae.svg)||((be=te.demo)==null?void 0:be.svg),Ye=Lr(ze),Te=C.targetConfigId;Ye&&Te&&p(pe=>{const Ce=pe.map(Oe=>Oe.id===Te?{...Oe,previewSvg:Ye}:Oe);return ke(Ce,S.current,2),Ce});let Ne=!1;if(ro.current&&te.cases&&Object.keys(te.cases).length>0){for(const pe of Object.keys(te.cases)){const Ce=te.cases[pe];Ce!=null&&Ce.jscad&&(te.cases[pe].stl=void 0)}if(Je.current){Ne=!0,$e(!0);const pe={type:"batch_jscad_to_stl",results:te,configVersion:C.version};Je.current.postMessage(pe)}}fe(te),ve(pe=>pe+1),Ne||he(!1)}else he(!1);else he(!1),$e(!1)}},[mt]),Ho=u.useRef(Ko);Ho.current=Ko;const Vo=u.useCallback(w=>{const _=w.data;ec(ye.current,_.configVersion)&&(_.type==="error"?(console.error("--- JSCAD worker error:",_.error),$e(!1),he(!1)):_.type==="success"&&_.results&&(fe(_.results),ve(C=>C+1),$e(!1),he(!1)))},[]),Jo=u.useRef(Vo);Jo.current=Vo;const tt=u.useCallback(()=>{xe.current&&(xe.current.terminate(),xe.current=null,gt(!1));const w=qn();return w?(w.onmessage=_=>Ho.current(_),w.onerror=_=>{w.terminate(),xe.current===w&&(xe.current=null,gt(!1));const C=_.message||"Ergogen worker error";bn(ye.current),Y(C),he(!1),$e(!1),Jt(_.message||"Worker crash",!1,"ergogen_worker","GENERATION_WORKER_FAILED")},xe.current=w,gt(!0)):(gt(!1),console.warn("Failed to initialize Ergogen worker.")),w},[]);u.useEffect(()=>{if(xe.current||tt(),!Je.current){const w=Ls();w?(w.onmessage=_=>Jo.current(_),w.onerror=_=>{$e(!1),he(!1),Jt(_.message||"Worker crash",!1,"jscad_worker","STL_WORKER_FAILED")},Je.current=w):console.warn("Failed to initialize JSCAD worker.")}return()=>{xe.current&&(xe.current.terminate(),xe.current=null,gt(!1)),Je.current&&(Je.current.terminate(),Je.current=null),et()}},[tt,et]),u.useEffect(()=>{const w=()=>{document.visibilityState==="hidden"&&F()};return window.addEventListener("visibilitychange",w),window.addEventListener("pagehide",F),()=>{window.removeEventListener("visibilitychange",w),window.removeEventListener("pagehide",F),F()}},[F]);const un=u.useRef({debug:We,autoGen:Le,autoGen3D:Ae,kicanvasPreview:ft,stlPreview:He,autorouting:Ve,sendUsageMetrics:Fe});u.useEffect(()=>{const w={debug:We,autoGen:Le,autoGen3D:Ae,kicanvasPreview:ft,stlPreview:He,autorouting:Ve,sendUsageMetrics:Fe},{sendUsageMetrics:_,...C}=w;if(Fo.current)Fo.current=!1,un.current=w,T("settings_loaded",{...C});else{const B=un.current,ee=Object.keys(w).find(Z=>w[Z]!==B[Z]);un.current=w,T("setting_changed",{...ee?{setting_name:ee,setting_value:w[ee]}:{},...C})}},[We,Le,Ae,ft,He,Ve,Fe]);const qo=u.useCallback(w=>{let _="UNKNOWN",C=null;try{C=JSON.parse(w),_="json"}catch{}try{C=we.load(w),_="yaml"}catch{}return[_,C]},[]),Ot=u.useCallback(async(w,_,C={pointsonly:!0})=>{const B=w===void 0||w===M.current?W.current??M.current:w;if(!B)return;const ee=ci(_),Z=Ya(B,ee,!!C.pointsonly,We);if(Xa(ye.current,Z,C.skipIfCurrent))return;const[,K]=qo(B);Y(ce=>ce===dn.current?ce:null),P(null),ne(null),he(!0),ln.current=performance.now();const ae=xc(K);ae&&P(ae);const be=yc(_);be&&ne(be);const te=kc(K,C.pointsonly)||B;try{const ce=xe.current??tt();if(!ce){console.error("Worker not available for processing request."),bn(ye.current),he(!1),$e(!1),Y("Worker not available for processing request.");return}const ze=Za(ye.current,{requestKey:Z,targetConfigId:S.current,isManual:!!C.isManual});ce.postMessage({type:"generate",inputConfig:te,injectionInput:ee,requestId:ze.requestId,options:{debug:We,svg:!0}})}catch(ce){bn(ye.current),he(!1),$e(!1);const ze=typeof ce=="string"?ce:String(ce);Y(ze),mt("generation_failed",{error_code:"UNCLASSIFIED",error_kind:Rt.UNCLASSIFIED.kind,stored_configs_count:E.current.length,trigger:C.isManual?"manual":"auto"},!!C.isManual);return}},[qo,Y,P,ne,he,We,mt,tt]),nt=u.useMemo(()=>_s((w,_,C={pointsonly:!0})=>{if(xe.current)return Ot(w,_,{...C,skipIfCurrent:!0})},300),[Ot]),qe=u.useCallback(async(w,_,C={pointsonly:!0})=>{nt.cancel(),await Ot(w,_,C)},[nt,Ot]),Mt=u.useCallback(w=>{const C=`Shared Config ${_n(E.current,/^Shared\s+Config\s+(\d+)$/)}`,B=jt(),ee=new Date().toISOString(),Z={id:B,name:C,config:w,createdAt:ee,updatedAt:ee},K=[...E.current,Z];p(K),E.current=K,g(B),S.current=B,R.current=!1,b(!1),y(null),ke(K,B),Object.keys(V.current).length&&Cr(B,V.current)},[]),Wt=u.useCallback(w=>{const _=M.current,C=typeof w=="function"?w(_):w;if(C!==_)if(L(C),R.current)C!==I.current&&Mt(C||"");else{const B=S.current;if(B){const ee=E.current.map(Z=>Z.id===B?{...Z,config:C||"",updatedAt:new Date().toISOString()}:Z);p(ee),ke(ee,B)}else{const Z=`Untitled ${_n(E.current,/^Untitled\s+(\d+)$/)}`,K=jt(),ae=new Date().toISOString(),be={id:K,name:Z,config:C||"",createdAt:ae,updatedAt:ae},te=[...E.current,be];p(te),g(K),ke(te,K)}}},[Mt]),Yo=u.useCallback(w=>{if(N(),Ee(),w===null)g(null),S.current=null,b(!1),y(null),L(""),M.current="",ke(E.current,null);else{const _=E.current.find(C=>C.id===w);_&&(g(w),S.current=w,b(!1),y(null),L(_.config),M.current=_.config,ke(E.current,w),T("config_selected",{stored_configs_count:E.current.length}))}},[N,Ee]),Xo=u.useCallback((w,_)=>{N(),Ee();const C=_n(E.current,/^Untitled\s+(\d+)$/),B=_||`Untitled ${C}`,ee=jt(),Z=new Date().toISOString(),K={id:ee,name:B,config:w,createdAt:Z,updatedAt:Z},ae=[...E.current,K];return p(ae),g(ee),b(!1),y(null),L(w),T("config_created",{stored_configs_count:ae.length}),E.current=ae,S.current=ee,M.current=w,ke(ae,ee),ee},[N,Ee]),Zo=u.useCallback((w,_)=>{const C=_.trim();if(!C)return Y("Configuration name cannot be empty"),!1;const B=E.current.find(K=>K.id===w);if(!B)return!1;if(B.name===C)return!0;if(E.current.some(K=>K.id!==w&&K.name.trim().toLowerCase()===C.toLowerCase()))return Y(`A configuration named "${C}" already exists.`),!1;const Z=E.current.map(K=>K.id===w?{...K,name:C,updatedAt:new Date().toISOString()}:K);return p(Z),E.current=Z,ke(Z,S.current),T("config_renamed",{stored_configs_count:Z.length}),!0},[Y]),Qo=u.useCallback(w=>{N(),Ee();const _=E.current.find(C=>C.id===w);if(_){const C=jt(),B=new Date().toISOString(),ee={id:C,name:`${_.name} (Copy)`,config:_.config,createdAt:B,updatedAt:B},Z=[...E.current,ee];p(Z),g(C),b(!1),y(null),L(_.config),E.current=Z,S.current=C,M.current=_.config,ke(Z,C),T("config_duplicated",{stored_configs_count:Z.length})}},[N,Ee]),er=u.useCallback(w=>{N();const _=S.current,C=E.current.find(K=>K.id===w),B=E.current.filter(K=>K.id!==w);p(B),E.current=B;const ee=_===w;B.length===0||ee?(Ee(),g(null),S.current=null,L(""),M.current="",ke(B,null)):ke(B,_),C&&($c(C),Sr(w)),T("config_deleted",{stored_configs_count:B.length})},[N,Ee]),tr=u.useCallback(w=>{N(),Ee(),b(!0),y(w),L(w)},[N,Ee]),nr=u.useCallback(()=>{R.current&&Mt(M.current||"")},[Mt]),or=u.useCallback(()=>{Ir()},[]),rr=u.useMemo(()=>{if(m)return"Shared Config";if(l){const w=d.find(_=>_.id===l);return w?w.name:""}return""},[m,l,d]),Ai=u.useMemo(()=>({setInjectionInput:H,setConfigInput:Wt,generateNow:qe,getCurrentInjections:()=>O||[],setError:Y}),[O,qe,H,Wt,Y]),{currentConflict:sr,processInjectionsWithConflictResolution:Di,handleConflictResolution:ir,handleConflictCancel:ar}=nn(Ai),{isLoading:cr}=Va({processInjectionsWithConflictResolution:Di,setError:Y,showAddressError:Li}),lr=u.useRef(null);u.useEffect(()=>{if(t||cr)return;const w=new URLSearchParams(window.location.search);!qs(w)&&f&&(lr.current=S.current,qe(f,O,{pointsonly:!1}))},[cr]);const dr=u.useRef(Be);u.useEffect(()=>{dr.current&&!Be&&(xr(ye.current),he(!1),$e(!1),tt(),f&&qe(f,O,{pointsonly:!Ae})),dr.current=Be},[Be,f,O,Ae,qe,tt]),u.useEffect(()=>{localStorage.setItem("ergogen:injection",JSON.stringify(O)),Le&&!Be&&nt(f,O,{pointsonly:!Ae})},[f,O,Le,Ae,Be,nt]),u.useEffect(()=>{Mo&&(a===1||s)&&(console.log("Version 1 or legacy configuration detected on load. Triggering background preview generation for all configs missing a preview SVG..."),ke(E.current,S.current,2),E.current.forEach(w=>{var _;!w.previewSvg&&w.id!==lr.current&&(console.log(`Triggering background preview generation for: ${w.name}`),(_=xe.current)==null||_.postMessage({type:"generate",inputConfig:w.config,requestId:`background-preview-${w.id}`,options:{debug:!0,svg:!0}}))}))},[Mo,a,s]);const zi=u.useMemo(()=>({configInput:f,getRealtimeConfigInput:$,updateRealtimeConfigInput:A,setConfigInput:Wt,configs:d,activeConfigId:l,activeConfigName:rr,isPreview:m,selectConfig:Yo,createNewConfig:Xo,renameConfig:Zo,duplicateConfig:Qo,deleteConfig:er,loadPreview:tr,savePreviewConfig:nr,pruneDeletedConfigs:or,injectionInput:O,setInjectionInput:H,processInput:nt,generateNow:qe,error:q,setError:Y,clearError:Uo,deprecationWarning:J,clearWarning:Bo,skippedWarning:G,clearSkippedWarning:To,info:re,setInfo:Q,clearInfo:Go,results:jo,hasRawResults:de!==null,resultsVersion:Ie,setResultsVersion:ve,showSettings:Be,setShowSettings:Ro,isBulkDownloadOpen:Po,setIsBulkDownloadOpen:Ii,showSideNav:Io,setShowSideNav:Lo,showConfig:Ao,setShowConfig:Do,showDownloads:zo,setShowDownloads:No,debug:We,setDebug:io,autoGen:Le,setAutoGen:ao,autoGen3D:Ae,setAutoGen3D:co,kicanvasPreview:ft,setKicanvasPreview:lo,stlPreview:He,setStlPreview:uo,autorouting:Ve,setAutorouting:mo,autoroutingSettings:fo,setAutoroutingSettings:go,resetAutoroutingSettings:bo,routedPcbs:_e,routedExposedNames:$o,routingJobs:oe,routingNotices:je,routingWarning:So,clearRoutingWarning:_o,isRouting:Co,startAutoroute:xo,cancelAutoroute:ko,deleteRoutedPcb:vo,sendUsageMetrics:Fe,setSendUsageMetrics:Eo,isGenerating:Oo,setIsGenerating:he,isJscadConverting:Wo,currentConflict:sr,handleConflictResolution:ir,handleConflictCancel:ar}),[f,$,A,Wt,d,l,rr,m,Yo,Xo,Zo,Qo,er,Po,tr,nr,or,O,H,nt,qe,q,Y,Uo,J,Bo,G,To,re,Q,Go,jo,de,Ie,ve,Be,Ro,Io,Lo,Ao,Do,zo,No,We,io,Le,ao,Ae,co,ft,lo,He,uo,Ve,mo,fo,go,bo,_e,$o,oe,je,So,_o,Co,xo,ko,vo,Fe,Eo,Oo,he,Wo,sr,ir,ar]);return n.jsx(li.Provider,{value:zi,children:r})},Pe=()=>u.useContext(li),Ec=({className:e,options:t,"data-testid":o,"aria-label":r})=>{const s=Pe(),a=u.useRef(null),c={configInput:void 0,setConfigInput:E=>{},updateRealtimeConfigInput:E=>{},injectionInput:void 0,generateNow:async()=>{},activeConfigId:null},{configInput:d,updateRealtimeConfigInput:p,setConfigInput:l,injectionInput:g,generateNow:m,activeConfigId:b}=s??c,x=u.useRef({updateRealtimeConfigInput:p,setConfigInput:l,injectionInput:g,generateNow:m});x.current={updateRealtimeConfigInput:p,setConfigInput:l,injectionInput:g,generateNow:m};const y=u.useRef(_s(E=>{l(E)},500)).current;u.useEffect(()=>()=>{y.cancel()},[y]),u.useEffect(()=>{if(a.current){if(a.current.hasTextFocus())return;const E=a.current.getValue();d!==void 0&&d!==E&&a.current.setValue(d)}},[d]);const f=u.useCallback(E=>{E!==void 0&&(p(E),y(E))},[y,p]),L=(E,S)=>{a.current=E,E.onDidBlurEditorText(()=>{y.flush()}),E.addAction({id:"generate-config",label:"Generate",keybindings:[S.KeyMod.CtrlCmd|S.KeyCode.Enter],run:()=>{const{updateRealtimeConfigInput:R,setConfigInput:I,injectionInput:M,generateNow:W}=x.current,A=E.getValue();y.cancel(),R(A),I(A),T("shortcut_used",{action:"generate"}),W(A,M,{pointsonly:!1,isManual:!0})}})};return s?n.jsx("div",{className:e,"data-testid":o,"aria-label":r,children:n.jsx(js,{height:"100%",defaultLanguage:"yaml",language:"yaml",onChange:f,onMount:L,defaultValue:d,theme:"ergogen-theme",options:t||void 0},b||"preview")}):null},Rc=e=>/^\s*</.test(e),Pc=`const svg = require('../svg');

module.exports = svg.outline([
    ""  // Add your SVG path(s) here
]);`,eo=(e,t)=>e==="outline"&&Rc(t)?".svg":".js",Ic=({className:e,options:t,injection:o,setInjection:r,"data-testid":s,"aria-label":a})=>{const c=Pe(),d=async l=>{if(!l)return null;const g={...o,content:l};r(g)};if(!c)return null;const p=eo(o.type,o.content)===".svg"?"xml":"javascript";return n.jsx(Lc,{className:e,"data-testid":s,"aria-label":a,children:n.jsx(js,{height:"100%",language:p,onChange:d,value:o.content,theme:"ergogen-theme",options:t||void 0})})},Lc=h.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  margin-left: 0.5rem;
`,i={colors:{accent:"#28a745",accentDark:"#1e8e1e",accentDarker:"#1e7e34",accentSecondary:"#239923",background:"#222222",backgroundLight:"#2a2a2a",backgroundLighter:"#333333",border:"#3f3f3f",text:"#ffffff",textDark:"#ccc",textDarker:"#aaa",textDarkest:"#666",error:"#ff6d6d",errorDark:"#a31111",warning:"hsl(45, 100%, 90%)",warningDark:"hsl(32, 79%, 40%)",warningIcon:"hsl(45, 100%, 55%)",info:"hsl(206, 94%, 92%)",infoDark:"hsl(206, 100%, 30%)",success:"hsl(120, 73%, 92%)",successDark:"hsl(120, 50%, 35%)",white:"#fff",buttonHover:"#3f3f3f",badgeFootprint:"#007bff",badgeOutline:"#e83e8c",badgeTemplate:"#fd7e14",resizeHandleTint:"#e6e1ff"},fonts:{body:"'Roboto', sans-serif",code:"source-code-pro, Menlo, Monaco, Consolas, 'Courier New', monospace"},fontSizes:{xs:"0.4rem",sm:"0.8rem",base:"1rem",lg:"1.2rem",iconMedium:"16px",iconLarge:"24px",bodySmall:"13px",h1:"2.5rem",h2:"2rem",h3:"1.5rem"},fontWeights:{regular:400,semiBold:600,bold:700},spacing:{buttonGap:"10px"},buttonSizes:{large:{padding:"1rem 2rem",fontSize:"1rem"},medium:{padding:"0.7rem 1.4rem",fontSize:"1rem"},small:{padding:"8px 12px",fontSize:"0.8rem"},icon:{padding:"8px 12px",fontSize:"0.4rem"}}},di=260,Kt=8,Ar=6,Ac=h.button`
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
`,Dc=h.div`
  position: fixed;
  z-index: 1100;
  width: min(${di}px, 100vw - ${2*Kt}px);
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
`,zc=e=>{const t=Math.min(di,window.innerWidth-2*Kt),o=e.left+e.width/2-t/2,r=Math.max(Kt,Math.min(o,window.innerWidth-t-Kt));return e.top>window.innerHeight/2?{left:r,bottom:window.innerHeight-e.top+Ar}:{left:r,top:e.bottom+Ar}},Nc=({label:e,icon:t,color:o,children:r})=>{const[s,a]=u.useState(null),c=u.useRef(null),d=u.useRef(null),p=u.useRef(null),l=u.useId(),g=s!==null,m=()=>{c.current&&a(zc(c.current.getBoundingClientRect()))},b=()=>a(null);Wi(c,y=>{var f;(f=d.current)!=null&&f.contains(y.target)||b()}),Fi("Escape",()=>a(null)),pr("scroll",g?b:null,window,{capture:!0}),pr("resize",g?b:null,window);const x=()=>{const y=p.current;if(p.current=null,(y==null?void 0:y.pointerType)==="mouse"){m();return}(y?y.wasOpen:g)?b():m()};return n.jsxs(n.Fragment,{children:[n.jsx(Ac,{ref:c,type:"button","aria-label":e,"aria-expanded":g,"aria-describedby":l,$color:o,onPointerEnter:y=>{y.pointerType==="mouse"&&m()},onPointerLeave:y=>{y.pointerType==="mouse"&&b()},onPointerDown:y=>{p.current={pointerType:y.pointerType,wasOpen:g}},onClick:x,onFocus:m,onBlur:b,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:t})}),Ui.createPortal(n.jsx(Dc,{ref:d,id:l,role:"tooltip",hidden:!g,style:s??void 0,children:r}),document.body)]})},ui=Qt`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,Oc={stale:"This file was generated from a previous version of the output or autorouting settings. Refresh it to route the current board.",orphaned:"This file was generated from a previous version of the output, and its source board is no longer in the output (it was removed, or PCB generation is off). It can only be deleted."},Mc=h.div`
  display: flex;
  flex-wrap: ${e=>e.$wrap?"wrap":"nowrap"};
  justify-content: space-between;
  align-items: center;
  padding-bottom: 0.75rem;

  @media (max-width: 639px) {
    padding-bottom: 0.75rem;
  }
`,Wc=h.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${i.fontSizes.bodySmall};
  cursor: ${e=>e.$hasPreview?"pointer":"default"};
  border-bottom: ${e=>e.$active?`2px solid ${i.colors.accent}`:"2px solid transparent"};
  border-top: 2px solid transparent;
  opacity: ${e=>e.$disabled?.5:1};
  color: ${e=>e.$disabled||e.$stale?i.colors.textDarker:i.colors.white};
`,Fc=h.div`
  white-space: nowrap;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  margin-left: auto;
  gap: ${i.spacing.buttonGap};
  align-items: center;
`,Uc=h.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: ${i.spacing.buttonGap};
  align-items: center;
`,Bc=h.a`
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
`,Ft=h.button`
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
    animation: ${ui} 1s linear infinite;
  }
`,Tc=h.span`
  font-size: ${i.fontSizes.bodySmall};
  color: ${i.colors.textDarker};
  white-space: normal;
  text-align: right;
`,Gc=h.a`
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
    animation: ${ui} 1s linear infinite;
  }
`,Kc=({fileName:e,extension:t,content:o,preview:r,setPreview:s,previewKey:a,pending:c,freshness:d,onAutoroute:p,autorouteDisabled:l,onRefresh:g,onDelete:m,onCancel:b,progressLabel:x,"data-testid":y})=>{const f=`${e}.${t}`,L=c??(t==="stl"&&!o),E=L||t==="kicad_pcb"&&!r,S=()=>{if(L)return;T("download_button_clicked",{download_type:t,source:"downloads_panel"});const W=document.createElement("a"),A=new Blob([o],{type:"octet/stream"}),$=URL.createObjectURL(A);W.href=$,W.download=`${e}.${t}`,document.body.appendChild(W);try{W.click()}finally{document.body.removeChild(W),URL.revokeObjectURL($)}},R=()=>{r&&!E&&s(r)},I=y?`${y}-${t}`:void 0,M=!!(d||x||p||g||m||b);return n.jsxs(Mc,{"data-testid":I,$wrap:M,children:[n.jsxs(Wc,{$active:a===(r==null?void 0:r.key),$hasPreview:!!r,$disabled:E,$stale:d!==void 0,onClick:R,"data-testid":I&&`${I}-preview`,children:[e,".",t]}),n.jsxs(Fc,{children:[x&&n.jsx(Tc,{children:x}),n.jsxs(Uc,{children:[d&&n.jsx(Nc,{label:`Why ${f} is out of date`,icon:"warning",color:i.colors.warningIcon,children:Oc[d]}),p&&n.jsx(Ft,{type:"button",onClick:p,disabled:l!==void 0,"aria-busy":l==="busy"||void 0,title:l==="unsupported"?"Requires the kicad8 template":void 0,"aria-label":`Autoroute ${f}`,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:l==="busy"?"progress_activity":"route"})}),g&&n.jsx(Ft,{type:"button",onClick:g,"aria-label":`Refresh ${f}`,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:"refresh"})}),m&&n.jsx(Ft,{type:"button",onClick:m,"aria-label":`Delete ${f}`,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:"delete"})}),b&&n.jsx(Ft,{type:"button",onClick:b,"aria-label":`Cancel autorouting ${f}`,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:"close"})}),L?n.jsx(Gc,{"aria-label":`${c?"Routing":"Generating"} ${f}`,"data-testid":I&&`${I}-loading`,children:n.jsx("span",{className:"material-symbols-outlined",children:"progress_activity"})}):n.jsx(Bc,{onClick:S,"aria-label":`Download ${e}.${t}`,"data-testid":I&&`${I}-download`,children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]})]})]})},Hc=h.h3`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
  margin: 0 0 1rem;

  @media (max-width: 639px) {
    display: none;
  }
`,Vc=h.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow-y: auto;
  padding: 1rem;

  @media (max-width: 639px) {
    padding: 0.5rem;
  }
`,Jc=h.div`
  font-size: ${i.fontSizes.sm};
  color: ${i.colors.textDarkest};
  font-style: italic;
  padding: 0.5rem 0;
`,qc=e=>e.replaceAll(" "," "),Yc=e=>e===0?"no conflicts":e===1?"1 conflict":`${e} conflicts`,Xc=e=>{if(e.state==="queued")return"Queued";const{phase:t,pass:o=0,conflicts:r=0,netsRouted:s=0,netsTotal:a}=e;if(t==="prepare")return"Preparing";if(t==="finalize")return"Finalizing";if(a===void 0)return"Routing";const c=`${s}/${a} nets`;if(o<=1)return c;const d=[`Pass ${o}`,Yc(r)];return s<a&&d.push(c),d.map(qc).join(" · ")},Zc=({setPreview:e,previewKey:t,"data-testid":o})=>{var l,g;const r=[],s=Pe();if(!s)return null;const{configInput:a,results:c}=s;if(c!=null&&c.demo&&r.push({rowKey:"meta:raw.txt",fileName:"raw",extension:"txt",content:a??"",previewKey:"raw",preview:{key:"raw",extension:"txt",content:a??""}},{rowKey:"meta:canonical.yaml",fileName:"canonical",extension:"yaml",content:we.dump(c.canonical),previewKey:"canonical",preview:{key:"canonical",extension:"yaml",content:we.dump(c.canonical)}},{rowKey:"demo:demo.dxf",fileName:"demo",extension:"dxf",content:((l=c.demo)==null?void 0:l.dxf)??"",previewKey:"demo.svg",preview:{key:"demo.svg",extension:"svg",content:((g=c.demo)==null?void 0:g.svg)??""}},{rowKey:"meta:points.yaml",fileName:"points",extension:"yaml",content:we.dump(c.points),previewKey:"points",preview:{key:"points",extension:"yaml",content:we.dump(c.points)}},{rowKey:"meta:units.yaml",fileName:"units",extension:"yaml",content:we.dump(c.units),previewKey:"units",preview:{key:"units",extension:"yaml",content:we.dump(c.units)}}),c!=null&&c.outlines)for(const[m,b]of Object.entries(c.outlines))r.push({rowKey:`outline:${m}.dxf`,fileName:m,extension:"dxf",content:b.dxf??"",previewKey:`outlines.${m}.svg`,preview:{key:`outlines.${m}.svg`,extension:"svg",content:b.svg??""}});if(c!=null&&c.cases){for(const[m,b]of Object.entries(c.cases))if(r.push({rowKey:`case:${m}.jscad`,fileName:m,extension:"jscad",content:b.jscad??"",previewKey:`cases.${m}`,preview:{key:`cases.${m}`,extension:"jscad",content:b.jscad??""}}),s.stlPreview&&b.jscad){const x=!!b.stl;r.push({rowKey:`case:${m}.stl`,fileName:m,extension:"stl",content:b.stl??"",previewKey:x?`cases.${m}.stl`:"",preview:x?{key:`cases.${m}.stl`,extension:"stl",content:b.stl??""}:void 0})}}const d=(m,b)=>{const y=String(b).match(/version "?([0-9]+)"?/),f=y&&y.length>1?Number(y[1]):-1;return{rowKey:`pcb:${m}.kicad_pcb`,fileName:m,extension:"kicad_pcb",content:b,previewKey:s.kicanvasPreview&&f>20240101?`pcbs.${m}`:"",preview:s.kicanvasPreview&&f>20240101?{key:`pcbs.${m}`,extension:"kicad_pcb",content:b}:void 0}};if(s.autorouting)r.push(...el(s,d));else for(const[m,b]of Object.entries((c==null?void 0:c.pcbs)??{}))r.push(d(m,b));const p=r.filter(m=>!(!s.debug&&(m.fileName.startsWith("_")||{units:"yaml",points:"yaml",canonical:"yaml",raw:"txt"}[m.fileName]===m.extension||s.stlPreview&&m.extension==="jscad")));return n.jsxs(Vc,{"data-testid":o,children:[n.jsx(Hc,{children:"Outputs"}),p.length>0?Qc(p).map(({key:m,row:b})=>n.jsx(Kc,{...b,setPreview:e,previewKey:t,"data-testid":o&&`${o}-${b.fileName}`},m)):n.jsx(Jc,{children:"No outputs"})]})},Qc=e=>{const t=new Map;return e.map(({rowKey:o,...r})=>{const s=(t.get(o)??0)+1;return t.set(o,s),{key:s===1?o:`${o}#${s}`,row:r}})},Dr=e=>`routed:${e}.kicad_pcb`,el=(e,t)=>{const{results:o,debug:r,routedPcbs:s,routedExposedNames:a,routingJobs:c,autoroutingSettings:d,startAutoroute:p,cancelAutoroute:l,deleteRoutedPcb:g}=e,m=new Map(Object.entries(a).map(([I,M])=>[M,I])),b=Object.entries((o==null?void 0:o.pcbs)??{}),x=Object.fromEntries(b.filter(([I])=>!m.has(I))),y=Qn(d),f=Object.values(c),L=I=>({pending:!0,progressLabel:Xc(I),onCancel:()=>l(I.routedName)}),E=I=>({rowKey:Dr(I.routedName),fileName:I.routedName,extension:"kicad_pcb",content:"",...L(I)}),S=I=>!Object.hasOwn(s,I.routedName),R=[];for(const[I,M]of b){const W=m.get(I);if(W===void 0){const k=Qs(I,s,M),D=f.some(F=>F.sourceName===I);R.push(k==="none"?t(I,M):{...t(I,M),onAutoroute:()=>p(I),autorouteDisabled:k==="unsupported"?"unsupported":D?"busy":void 0}),R.push(...f.filter(F=>F.sourceName===I&&S(F)).map(E));continue}const A=s[W],$=c[W],U={...t(I,M),rowKey:Dr(W)};if($){R.push({...U,...L($)});continue}const z=ri(A,e.hasRawResults?x:void 0,y),v=z==="fresh"?void 0:z;if(R.push({...U,freshness:v,onRefresh:z==="stale"&&x[A.sourceName]?()=>p(A.sourceName):void 0,onDelete:()=>g(W)}),r)for(const[k,D,F]of[["dsn",A.dsn,`pcbDsns.${A.sourceName}`],["ses",A.ses,`pcbSess.${A.sourceName}`]])R.push({rowKey:`companion:${A.sourceName}.${k}`,fileName:A.sourceName,extension:k,content:D,previewKey:F,preview:{key:F,extension:k,content:D},freshness:v})}return R.push(...f.filter(I=>!Object.hasOwn(x,I.sourceName)&&S(I)).map(E)),R},tl=h.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem;
`,nl=h.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${i.fontSizes.bodySmall};
  cursor: pointer;
  border-bottom: ${e=>e.$active?`2px solid ${i.colors.accent}`:"2px solid transparent"};
  border-top: 2px solid transparent;
`,ol=h.div`
  white-space: nowrap;
  display: flex;
  gap: 6px;
  align-items: center;
`,pi=$s`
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
`,zr=h.a`
  ${pi}
`,rl=h.a`
  ${pi}

  @media (min-width: 640px) {
    display: none;
  }
`,jn=({injection:e,setInjectionToEdit:t,deleteInjection:o,previewKey:r,"data-testid":s})=>{const[a,c]=u.useState("");u.useEffect(()=>{const p=window.URL.createObjectURL(new Blob([e.content],{type:"octet/stream"}));return c(p),()=>{window.URL.revokeObjectURL(p)}},[e.content]);const d=e.name.split("/").reverse()[0]+eo(e.type,e.content);return n.jsxs(tl,{"data-testid":s,children:[n.jsx(nl,{"data-testid":s&&`${s}-name`,$active:r===e.name,onClick:()=>t(e),children:e.name}),n.jsxs(ol,{children:[n.jsx(rl,{href:"#",onClick:p=>{p.preventDefault(),t(e)},"aria-label":`edit injection ${e.name}`,"data-testid":s&&`${s}-edit`,children:n.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),n.jsx(zr,{href:"#",onClick:p=>{p.preventDefault(),o(e)},"aria-label":`delete injection ${e.name}`,"data-testid":s&&`${s}-delete`,children:n.jsx("span",{className:"material-symbols-outlined",children:"delete"})}),n.jsx(zr,{target:"_blank",rel:"noopener noreferrer",download:d,href:a||void 0,"aria-label":`download injection ${e.name}`,"data-testid":s&&`${s}-download`,children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]})]})},Et=h.button`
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
`,rn=h.button`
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
`,sl=h(rn)`
  padding: ${i.buttonSizes.medium.padding};
  font-size: ${i.buttonSizes.medium.fontSize};
`,il=h(rn)`
  padding: ${i.buttonSizes.small.padding};
  font-size: ${i.buttonSizes.small.fontSize};
`,al=h(rn)`
  padding: ${i.buttonSizes.icon.padding};
  font-size: ${i.buttonSizes.icon.fontSize};
`,ge=({size:e,...t})=>{switch(e){case"icon":return n.jsx(al,{...t});case"sm":case"small":return n.jsx(il,{...t});case"md":case"medium":return n.jsx(sl,{...t});case"lg":case"large":default:return n.jsx(rn,{...t})}},cl=e=>e.charAt(0).toUpperCase()+e.slice(1),Zt=({injectionName:e,injectionType:t,onResolve:o,onCancel:r,"data-testid":s})=>{const[a,c]=u.useState(!1),d=cl(t);return n.jsx(ll,{"data-testid":s,children:n.jsxs(dl,{"data-testid":s&&`${s}-box`,children:[n.jsxs(ul,{children:[d," Conflict"]}),n.jsxs(pl,{children:["A ",t," with the name ",n.jsx("strong",{children:e})," ","already exists.",n.jsx("br",{}),"How would you like to resolve this conflict?"]}),n.jsxs(fl,{children:[n.jsx(hl,{type:"checkbox",id:"apply-to-all",checked:a,onChange:p=>c(p.target.checked),"data-testid":s&&`${s}-apply-to-all`,"aria-label":"Apply this choice to all conflicts"}),n.jsx(ml,{$checked:a,onClick:()=>c(!a),role:"checkbox","aria-checked":a}),n.jsx("label",{htmlFor:"apply-to-all",children:"Apply to all conflicts"})]}),n.jsxs(gl,{children:[n.jsx(ge,{onClick:()=>o("skip",a),size:"medium","data-testid":s&&`${s}-skip`,"aria-label":`Skip this ${t}`,children:"Skip"}),n.jsx(ge,{onClick:()=>o("overwrite",a),size:"medium","data-testid":s&&`${s}-overwrite`,"aria-label":`Overwrite existing ${t}`,children:"Overwrite"}),n.jsx(ge,{onClick:()=>o("keep-both",a),size:"medium","data-testid":s&&`${s}-keep-both`,"aria-label":`Keep both ${t}s`,children:"Keep Both"})]}),n.jsx(bl,{onClick:r,size:"small","data-testid":s&&`${s}-cancel`,"aria-label":"Cancel loading",children:"Cancel"})]})})},ll=h.div`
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
`,dl=h.div`
  background-color: ${i.colors.backgroundLight};
  border: 1px solid ${i.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
`,ul=h.h2`
  margin: 0 0 1rem 0;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.text};
`,pl=h.p`
  margin: 0 0 1.5rem 0;
  font-size: ${i.fontSizes.base};
  color: ${i.colors.textDark};
  line-height: 1.5;

  strong {
    color: ${i.colors.accent};
  }
`,fl=h.div`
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
`,hl=h.input`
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
`,gl=h.div`
  display: flex;
  gap: 0.75rem;
  justify-content: space-between;
  margin-bottom: 1rem;
`,bl=h(ge)`
  width: 100%;
  background-color: ${i.colors.backgroundLighter};
  color: ${i.colors.textDark};

  &:hover {
    background-color: ${i.colors.buttonHover};
  }
`,Ht=h.h3`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
  margin: 1.5rem 0.5rem 1rem 0.5rem;
`,$n=h.div`
  display: flex;
  margin-left: 0.5rem;
  margin-left: 0.5rem;
  gap: 8px;
  margin-top: 0.5rem;
`,rt=h(Et)`
  flex-grow: 0;
  width: 34px;
  padding: 0;
`,wl=h.div`
  display: flex;
  margin-left: 0.5rem;
  flex-direction: column;
  flex-grow: 1;
  gap: 0.5rem;
`,yl=h.div`
  display: flex;
  margin-left: 0.5rem;
  border-bottom: 1px solid ${i.colors.border};
  margin-left: 0.5rem;
  gap: 16px;
`,Cn=h.button`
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
`,xl=({setInjectionToEdit:e,deleteInjection:t,injectionToEdit:o,onInjectionSelect:r,"data-testid":s})=>{const a=[],c=[],d=[],p=u.useRef(null),l=u.useRef(null),g=u.useCallback(v=>{l.current=v,v&&(v.setAttribute("webkitdirectory",""),v.setAttribute("directory",""))},[]),m=Pe(),[b,x]=u.useState("footprint"),[y,f]=u.useState("footprints"),{currentConflict:L,processInjectionsWithConflictResolution:E,handleConflictResolution:S,handleConflictCancel:R}=nn({setInjectionInput:v=>m==null?void 0:m.setInjectionInput(v),setConfigInput:v=>m==null?void 0:m.setConfigInput(v),generateNow:async(v,k,D)=>{await(m==null?void 0:m.generateNow(v,k,D))},getCurrentInjections:()=>(m==null?void 0:m.injectionInput)||[],setError:v=>m==null?void 0:m.setError(v)});if(!m)return null;const{injectionInput:I}=m;if(I&&Array.isArray(I)&&I.length>0)for(let v=0;v<I.length;v++){const k=I[v];if(k.length===3){let D=d;k[0]==="footprint"?D=a:k[0]==="outline"?D=c:k[0]==="template"&&(D=d),D.push({key:v,type:k[0],name:k[1],content:k[2]})}}const M=()=>{var D;const v=((D=m==null?void 0:m.injectionInput)==null?void 0:D.length)||0,k={key:v,type:"footprint",name:`custom_footprint_${v+1}`,content:`module.exports = {
  params: {
    designator: '',
  },
  body: p => \`\`
}`};T("injection_created",{injection_type:"footprint"}),e(k),r&&r()},W=()=>{var D;const v=((D=m==null?void 0:m.injectionInput)==null?void 0:D.length)||0,k={key:v,type:"outline",name:`custom_outline_${v+1}`,content:Pc};T("injection_created",{injection_type:"outline"}),e(k),r&&r()},A=()=>{var D;const v=((D=m==null?void 0:m.injectionInput)==null?void 0:D.length)||0,k={key:v,type:"template",name:`custom_template_${v+1}`,content:`const m = require('makerjs')
const version = require('../../package.json').version

module.exports = {
    convert_outline: (model, layer) => {
        return \`\`;  // Return your converted outlines
    },
    body: params => {
        return \`\`;  // Add your template text here
    }
}`};T("injection_created",{injection_type:"template"}),e(k),r&&r()},$=v=>v.name.endsWith(".js")||b==="outline"&&v.name.endsWith(".svg"),U=async v=>{const k=v.target.files;if(!k||k.length===0)return;const D=[];for(let F=0;F<k.length;F++){const N=k[F];if($(N)){const O=await N.text(),H=N.name.replace(/\.(js|svg)$/,"");D.push([b,H,O])}}D.length>0&&(T("injection_uploaded",{injection_type:b,source:"file",file_count:D.length}),await E(D,m.configInput||"")),v.target.value=""},z=async v=>{const k=v.target.files;if(!k||k.length===0)return;const D=[];for(let F=0;F<k.length;F++){const N=k[F];if($(N)){const O=await N.text(),H=N.webkitRelativePath.split("/");H.shift();const q=H.join("/").replace(/\.(js|svg)$/,"");D.push([b,q,O])}}D.length>0&&(T("injection_uploaded",{injection_type:b,source:"folder",file_count:D.length}),await E(D,m.configInput||"")),v.target.value=""};return n.jsxs(wl,{"data-testid":s,children:[L&&n.jsx(Zt,{injectionName:L.name,injectionType:L.type,onResolve:S,onCancel:R,"data-testid":"conflict-resolution-dialog"}),n.jsx(Ht,{children:"Custom Libraries"}),n.jsxs(yl,{children:[n.jsx(Cn,{$active:y==="footprints",onClick:()=>{f("footprints"),x("footprint")},"data-testid":"tab-footprints",children:"Footprints"}),me("outlines")&&n.jsx(Cn,{$active:y==="outlines",onClick:()=>{f("outlines"),x("outline")},"data-testid":"tab-outlines",children:"Outlines"}),me("templates")&&n.jsx(Cn,{$active:y==="templates",onClick:()=>{f("templates"),x("template")},"data-testid":"tab-templates",children:"Templates"})]}),y==="footprints"&&n.jsxs(n.Fragment,{children:[a.map(v=>n.jsx(jn,{injection:v,setInjectionToEdit:k=>{T("injection_editor_opened",{injection_type:k.type}),e(k),r&&r()},deleteInjection:t,previewKey:o.name,"data-testid":s&&`${s}-${v.name}`},v.key)),n.jsxs($n,{children:[n.jsx(Et,{onClick:M,"data-testid":"add-footprint","aria-label":"Add new custom footprint",title:"Add footprint",children:n.jsx("span",{className:"material-symbols-outlined",children:"add"})}),n.jsx(rt,{onClick:()=>{x("footprint"),setTimeout(()=>{var v;return(v=p.current)==null?void 0:v.click()},0)},"data-testid":"load-footprint-files","aria-label":"Load custom footprint files",title:"Load footprint files",children:n.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),n.jsx(rt,{onClick:()=>{x("footprint"),setTimeout(()=>{var v;return(v=l.current)==null?void 0:v.click()},0)},"data-testid":"load-footprint-folder","aria-label":"Load custom footprint folder",title:"Load footprint folder",children:n.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),y==="outlines"&&me("outlines")&&n.jsxs(n.Fragment,{children:[c.map(v=>n.jsx(jn,{injection:v,setInjectionToEdit:k=>{T("injection_editor_opened",{injection_type:k.type}),e(k),r&&r()},deleteInjection:t,previewKey:o.name,"data-testid":s&&`${s}-${v.name}`},v.key)),n.jsxs($n,{children:[n.jsx(Et,{onClick:W,"data-testid":"add-outline","aria-label":"Add new custom outline",title:"Add outline",children:n.jsx("span",{className:"material-symbols-outlined",children:"add"})}),n.jsx(rt,{onClick:()=>{x("outline"),setTimeout(()=>{var v;return(v=p.current)==null?void 0:v.click()},0)},"data-testid":"load-outline-files","aria-label":"Load custom outline files",title:"Load outline files",children:n.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),n.jsx(rt,{onClick:()=>{x("outline"),setTimeout(()=>{var v;return(v=l.current)==null?void 0:v.click()},0)},"data-testid":"load-outline-folder","aria-label":"Load custom outline folder",title:"Load outline folder",children:n.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),y==="templates"&&me("templates")&&n.jsxs(n.Fragment,{children:[d.map(v=>n.jsx(jn,{injection:v,setInjectionToEdit:k=>{T("injection_editor_opened",{injection_type:Ws(k.type)}),e(k),r&&r()},deleteInjection:t,previewKey:o.name,"data-testid":s&&`${s}-${v.name}`},v.key)),n.jsxs($n,{children:[n.jsx(Et,{onClick:A,"data-testid":"add-template","aria-label":"Add new custom template",title:"Add template",children:n.jsx("span",{className:"material-symbols-outlined",children:"add"})}),n.jsx(rt,{onClick:()=>{x("template"),setTimeout(()=>{var v;return(v=p.current)==null?void 0:v.click()},0)},"data-testid":"load-template-files","aria-label":"Load custom template files",title:"Load template files",children:n.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),n.jsx(rt,{onClick:()=>{x("template"),setTimeout(()=>{var v;return(v=l.current)==null?void 0:v.click()},0)},"data-testid":"load-template-folder","aria-label":"Load custom template folder",title:"Load template folder",children:n.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),n.jsx("input",{type:"file",ref:p,onChange:U,accept:b==="outline"?".js,.svg":".js",multiple:!0,"aria-label":"Upload custom library files",style:{display:"none"}}),n.jsx("input",{type:"file",ref:g,onChange:z,accept:b==="outline"?".js,.svg":".js","aria-label":"Upload custom library folder",style:{display:"none"}})]})},kl=h.img`
  filter: invert();
  -webkit-user-drag: none;
  -khtml-user-drag: none;
  -moz-user-drag: none;
  -o-user-drag: none;
  user-drag: none;
`,vl=h(Bi.PanZoom)`
  overflow: hidden;
  height: 100%;

  &:focus-visible {
    outline: none;
  }
`,_l=({svg:e,width:t,height:o,"aria-label":r,"data-testid":s})=>n.jsx(vl,{enableBoundingBox:!0,minZoom:.8,maxZoom:5,"aria-label":r,"data-testid":s,children:n.jsx(kl,{width:t||"100%",height:o||"100%",src:`data:image/svg+xml;utf8,${encodeURIComponent(e)}`,alt:"Ergogen SVG Output preview",draggable:"false"})}),Ut=({content:e,language:t,className:o,height:r,options:s,"aria-label":a,"data-testid":c})=>n.jsx("div",{className:o,"aria-label":a,"data-testid":c,children:n.jsx(Ti,{height:r||"80vh",language:t,value:e,theme:"ergogen-theme",options:s||{readOnly:!0}})}),jl=u.lazy(()=>Is(()=>import("./PcbPreview-Cy_6lFtq.js"),__vite__mapDeps([0,1]))),$l=u.lazy(()=>Is(()=>import("./StlPreview-BH9CUluP.js"),__vite__mapDeps([2,1,3,4,5]))),fi=h.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: 100%;
  background-color: ${i.colors.background};
`,hi=h.img`
  width: 96px;
  height: 96px;
  opacity: 0.12;
  filter: grayscale(100%);
  -webkit-user-drag: none;
  user-drag: none;
`,Cl=h.span`
  color: ${i.colors.textDarkest};
  font-size: ${i.fontSizes.sm};
  margin-top: 1rem;
  font-family: ${i.fonts.body};
  user-select: none;
`,Nr=()=>n.jsxs(fi,{children:[n.jsx(hi,{src:"/ergogen.png",alt:"Ergogen Logo",draggable:"false"}),n.jsx(Cl,{children:"Loading preview..."})]}),Sl=({previewExtension:e,previewContent:t,previewKey:o,width:r="100%",height:s="100%",className:a,"data-testid":c,"aria-label":d})=>{if(!t||typeof t=="string"&&t===""||t instanceof ArrayBuffer&&t.byteLength===0||ArrayBuffer.isView(t)&&t.byteLength===0)return n.jsx(fi,{className:a,"data-testid":c,"aria-label":d,children:n.jsx(hi,{src:"/ergogen.png",alt:"Ergogen Logo",draggable:"false"})});const l=g=>{switch(g){case"svg":return n.jsx(_l,{svg:t,width:r,height:s,"aria-label":d||`SVG preview for ${o}`,"data-testid":c&&`${c}-svg`});case"yaml":return n.jsx(Ut,{language:"yaml",content:t,"aria-label":d||`YAML preview for ${o}`,"data-testid":c&&`${c}-yaml`});case"txt":return n.jsx(Ut,{language:"text",content:t,"aria-label":d||`Text preview for ${o}`,"data-testid":c&&`${c}-txt`});case"dsn":case"ses":return n.jsx(Ut,{language:"text",content:t,"aria-label":d||`Text preview for ${o}`});case"jscad":return n.jsx(Ut,{language:"javascript",content:t,"aria-label":d||`JSCAD code preview for ${o}`,"data-testid":c&&`${c}-jscad-text`});case"kicad_pcb":return n.jsx(u.Suspense,{fallback:n.jsx(Nr,{}),children:n.jsx(jl,{pcb:t,"aria-label":d||`PCB preview for ${o}`,"data-testid":c&&`${c}-pcb`})});case"stl":return n.jsx(u.Suspense,{fallback:n.jsx(Nr,{}),children:n.jsx($l,{stl:t,"aria-label":d||`STL preview for ${o}`,"data-testid":c&&`${c}-stl`})});default:return"No preview available"}};return n.jsx("div",{className:a,"data-testid":c,"aria-label":d,children:l(e)})},Sn=({children:e,initialWidth:t=300,minWidth:o=10,maxWidth:r="100%",side:s="left",style:a,"data-testid":c})=>{const[d,p]=u.useState(t),l=u.useRef(!1),g=u.useRef(0),m=u.useRef(t),b=u.useRef(null),x=f=>{if(typeof f=="string"&&f.includes("%")){const L=parseFloat(f)/100;return window.innerWidth*L}else return typeof f=="string"&&f.includes("px")?parseFloat(f):typeof f=="number"?f:1/0};u.useEffect(()=>{const f=R=>{if(!l.current)return;const I=s==="left"?R.clientX-g.current:g.current-R.clientX,M=m.current+I,W=x(r),A=Math.max(o,Math.min(M,W));p(A)},L=()=>{l.current&&(l.current=!1,document.body.style.cursor="",document.body.style.userSelect="")},E=R=>{if(!l.current)return;R.preventDefault();const I=R.touches[0],M=s==="left"?I.clientX-g.current:g.current-I.clientX,W=m.current+M,A=x(r),$=Math.max(o,Math.min(W,A));p($)},S=()=>{l.current&&(l.current=!1,document.body.style.cursor="",document.body.style.userSelect="")};return window.addEventListener("mousemove",f),window.addEventListener("mouseup",L),window.addEventListener("touchmove",E,{passive:!1}),window.addEventListener("touchend",S),window.addEventListener("touchcancel",S),()=>{window.removeEventListener("mousemove",f),window.removeEventListener("mouseup",L),window.removeEventListener("touchmove",E),window.removeEventListener("touchend",S),window.removeEventListener("touchcancel",S),l.current&&(l.current=!1,document.body.style.cursor="",document.body.style.userSelect="")}},[o,r,s]);const y=f=>{f.preventDefault(),f.stopPropagation(),l.current=!0,m.current=d,"touches"in f?g.current=f.touches[0].clientX:g.current=f.clientX,document.body.style.cursor="col-resize",document.body.style.userSelect="none"};return n.jsxs(El,{ref:b,$side:s,style:{width:`${d}px`,...a},"data-testid":c,children:[e,n.jsx(Rl,{$side:s,onMouseDown:y,onTouchStart:y,"data-testid":c&&`${c}-resize-handle`})]})},El=h.div`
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
`,Fn=(e,t)=>{if(t===null)return null;if(e==="")return t;if(typeof t!="object")return;const o=e.split("."),r=o[0],s=o.slice(1).join(".");return Object.prototype.hasOwnProperty.call(t,r)?Fn(s,t[r]):void 0},Pl=new Map([["raw","raw"],["canonical","canonical"],["demo.svg","demo"],["points","points"],["units","units"]]),Il=[["outlines.","outline"],["cases.","case"],["pcbs.","pcb"]],Ll=e=>{var t;return Pl.get(e)??((t=Il.find(([o])=>e.startsWith(o)))==null?void 0:t[1])??"other"},Al=(e,t,o,r="")=>{let s=t,a=o,c=null;(e||["kicad_pcb","dsn","ses"].includes(a))&&(c=Fn(s,e??{}),c===void 0&&s!=="demo.svg"&&(s="demo.svg",a="svg",c=Fn(s,e)));let d="";switch(a){case"svg":case"kicad_pcb":case"dsn":case"ses":d=typeof c=="string"?c:"";break;case"stl":d=typeof c=="string"||c instanceof ArrayBuffer||ArrayBuffer.isView(c)?c:"";break;case"jscad":d=typeof(c==null?void 0:c.jscad)=="string"?c.jscad:"";break;case"yaml":d=we.dump(c);break;case"txt":d=r;break;default:d=""}return{key:s,extension:a,content:d}};function mi(){if(typeof navigator<"u"){if("userAgentData"in navigator&&navigator.userAgentData){const e=navigator.userAgentData;if(e.platform&&/mac/i.test(e.platform))return!0}if(/Mac|iPhone|iPad|iPod/i.test(navigator.userAgent))return!0}return!1}const Dl=h.input.attrs(e=>({type:"text",$size:e.$size||"0.5em"}))`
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
`,zl=h.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`,Nl=h.label`
  display: flex;
  flex-direction: column;
  flex: 1;
  cursor: ${e=>e.$disabled?"not-allowed":"pointer"};
  user-select: none;
  text-align: left;
`,Ol=h.span`
  color: ${i.colors.text};
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
`,Ml=h.span`
  color: ${i.colors.textDarker};
  font-size: ${i.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,Wl=h.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,Fl=h.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: ${e=>e.$disabled?"not-allowed":"pointer"};
  opacity: ${e=>e.$disabled?.5:1};
`,Ul=h.input`
  opacity: 0;
  width: 0;
  height: 0;
`,Bl=h.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?i.colors.accent:i.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,Tl=h.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?"18px":"2px"};
  width: 16px;
  height: 16px;
  background-color: ${i.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,Ze=({optionId:e,label:t,description:o,setSelected:r,checked:s,disabled:a=!1,"aria-label":c})=>n.jsxs(zl,{children:[n.jsxs(Nl,{htmlFor:e,$disabled:a,children:[n.jsx(Ol,{children:t}),o&&n.jsx(Ml,{children:o})]}),n.jsx(Wl,{children:n.jsxs(Fl,{$disabled:a,htmlFor:e,children:[n.jsx(Ul,{type:"checkbox",id:e,checked:s,disabled:a,onChange:d=>r(d.target.checked),"data-testid":`option-${e}`,"aria-label":c}),n.jsx(Bl,{$checked:s}),n.jsx(Tl,{$checked:s})]})})]}),st=h.button`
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
`,wt=h.h4`
  font-size: ${i.fontSizes.sm};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.textDarker};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 1.5rem 0.5rem 0.5rem 0.5rem;

  &:first-of-type {
    margin-top: 0.5rem;
  }
`,it=h.div`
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
`,Gl=h.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`,Kl=h.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  user-select: none;
  text-align: left;
`,Hl=h.span`
  color: ${i.colors.text};
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
`,Un=h.span`
  color: ${i.colors.textDarker};
  font-size: ${i.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,Vl=h(Un)`
  color: ${i.colors.warningDark};
`,Jl=h.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,ql=({isAvailable:e,isInstalled:t,isInstalling:o,onInstall:r})=>{let s,a;return t?(s=n.jsx(Un,{children:"The application is installed and available offline."}),a=n.jsx(ge,{size:"sm",disabled:!0,"data-testid":"pwa-installed-button",children:"Installed"})):e?(s=n.jsx(Un,{children:"Install the app locally to access it offline without network connectivity."}),o?a=n.jsx(ge,{size:"sm",disabled:!0,"data-testid":"pwa-installing-button",children:"Installing..."}):a=n.jsx(ge,{size:"sm",onClick:r,"data-testid":"pwa-install-button",children:"Install App"})):(s=n.jsx(Vl,{children:"PWA installation is not supported by your browser or environment."}),a=n.jsx(ge,{size:"sm",disabled:!0,"data-testid":"pwa-unavailable-button",children:"Unavailable"})),n.jsxs(Gl,{children:[n.jsxs(Kl,{children:[n.jsx(Hl,{children:"Offline App"}),s]}),n.jsx(Jl,{children:a})]})},Yl=(e,t,o,r)=>{const s={config:e,...t&&t.length>0?{injections:t}:{},guiVersion:en.version,ergogenVersion:Xn("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935")},a=JSON.stringify(s);return Cs.compressToEncodedURIComponent(a)},Xl=()=>new URLSearchParams(window.location.search).get("debug")!==null,Zl=e=>{var o;const t=Xl();try{const r=Cs.decompressFromEncodedURIComponent(e);if(!r)return console.error("[Share] DECODE_ERROR: Failed to decompress encoded string"),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. The encoded data could not be decompressed."};let s;try{s=JSON.parse(r)}catch(c){return console.error("[Share] DECODE_ERROR: Failed to parse decompressed JSON",{parseError:c,decompressedLength:r.length,decompressedPreview:r.substring(0,100)}),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. The decompressed data is not valid JSON."}}if(!s||typeof s!="object"||!("config"in s)||typeof s.config!="string")return console.error("[Share] VALIDATION_ERROR: Invalid object structure",{parsed:s,hasConfig:s&&typeof s=="object"&&"config"in s,configType:s&&typeof s=="object"&&"config"in s?typeof s.config:"N/A"}),{success:!1,error:"VALIDATION_ERROR",message:"The shared configuration link does not contain a valid configuration. The decoded data is missing required fields or has an invalid structure."};const a=s;return(!a.guiVersion||typeof a.guiVersion!="string")&&(a.guiVersion="0.9.0"),(!a.ergogenVersion||typeof a.ergogenVersion!="string")&&(a.ergogenVersion="github:ergogen/ergogen#v4.2.1"),"injections"in a&&a.injections!==void 0&&(!Array.isArray(a.injections)||!a.injections.every(c=>Array.isArray(c)&&c.length===3&&typeof c[0]=="string"&&typeof c[1]=="string"&&typeof c[2]=="string"))?(console.error("[Share] VALIDATION_ERROR: Invalid injections structure",{injections:a.injections,isArray:Array.isArray(a.injections)}),{success:!1,error:"VALIDATION_ERROR",message:"The shared configuration link contains invalid injections data. Injections must be an array of [type, name, content] tuples."}):(t&&console.log("[Share] DEBUG: Decoded configuration object",{configLength:a.config.length,hasInjections:a.injections!==void 0,injectionsCount:((o=a.injections)==null?void 0:o.length)??0,fullObject:a}),{success:!0,config:a})}catch(r){return console.error("[Share] DECODE_ERROR: Unexpected error during decoding",{error:r,errorMessage:r instanceof Error?r.message:String(r),errorStack:r instanceof Error?r.stack:void 0}),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. An unexpected error occurred while decoding."}}},Ql=e=>{const{config:t,injections:o,canonical:r}=e;let s=o;if(r&&o&&o.length>0){const p=bi(r);s=ed(o,p)}const a=s&&s.length>0?s:void 0,c=Yl(t,a);return`${window.location.origin+window.location.pathname}#${c}`},gi=()=>{const e=window.location.hash;if(!e||e.length<=1)return null;const t=e.substring(1);return Zl(t)},bi=e=>{const t=new Set,o=new Set,r=new Set;if(!e||typeof e!="object")return{footprints:t,templates:o,outlines:r};const s=e;if(s.pcbs&&typeof s.pcbs=="object"){for(const a of Object.values(s.pcbs))if(!(!a||typeof a!="object")&&(typeof a.template=="string"&&o.add(a.template),a.footprints&&typeof a.footprints=="object"))for(const c of Object.values(a.footprints))c&&typeof c.what=="string"&&t.add(c.what)}if(s.outlines&&typeof s.outlines=="object")for(const a of Object.values(s.outlines)){if(!a||typeof a!="object")continue;const c=Array.isArray(a)?a:Object.values(a);for(const d of c){const p=d;p&&typeof p.what=="string"&&r.add(p.what)}}return{footprints:t,templates:o,outlines:r}},ed=(e,t)=>!e||e.length===0?[]:e.filter(o=>{const[r,s]=o;return r==="footprint"?t.footprints.has(s):r==="template"?t.templates.has(s):r==="outline"?t.outlines.has(s):!0}),Or=async(e,t,o,r)=>{try{await navigator.clipboard.writeText(e),t(!0),r==null||r(),o.current&&clearTimeout(o.current),o.current=setTimeout(()=>{t(!1)},2500)}catch(s){console.error("Failed to copy shareable URI to clipboard:",s);try{const a=document.createElement("textarea");a.value=e,a.style.position="fixed",a.style.opacity="0",document.body.appendChild(a),a.select();const c=document.execCommand("copy");if(document.body.removeChild(a),!c){console.error("Fallback copy method was rejected by the browser.");return}t(!0),r==null||r(),o.current&&clearTimeout(o.current),o.current=setTimeout(()=>{t(!1)},2500)}catch(a){console.error("Fallback copy method also failed:",a)}}},wi=({config:e,injections:t,onClose:o,"data-testid":r})=>{const s=Ss.useMemo(()=>t||[],[t]),[a,c]=u.useState(1),[d,p]=u.useState(!0),[l,g]=u.useState(!1),[m,b]=u.useState(null),[x,y]=u.useState(""),[f,L]=u.useState([]),[E,S]=u.useState(!1),[R,I]=u.useState(!1),M=u.useRef(null),W=u.useRef(null);u.useEffect(()=>{if(!d||E||s.length===0||a!==1)return;let k=!0;g(!0),b(null);const D=qn();if(!D){b("Could not initialize background worker."),g(!1);return}return D.onmessage=F=>{var O;if(!k)return;const N=F.data;if(N.type==="success"){const H=(O=N.results)==null?void 0:O.canonical,{footprints:q,templates:Y,outlines:J}=bi(H),P=s.map(([G,ne,re])=>{let Q;return G==="footprint"?Q=q.has(ne):G==="template"?Q=Y.has(ne):G==="outline"?Q=J.has(ne):Q=!0,{type:G,name:ne,content:re,checked:Q,isEligible:Q}}).filter(G=>G.isEligible).map(({type:G,name:ne,content:re,checked:Q})=>({type:G,name:ne,content:re,checked:Q}));L(P),S(!0)}else N.type==="error"&&b(N.error||"Failed to analyze configuration.");g(!1),D.terminate()},D.onerror=()=>{k&&(b("Worker encountered an error during analysis."),g(!1),D.terminate())},D.postMessage({type:"generate",inputConfig:e,injectionInput:s,requestId:`share-analysis-${Date.now()}`,options:{debug:!0}}),()=>{k=!1,D.terminate()}},[d,E,s,e,a]);const A=u.useRef(0);A.current=d?f.filter(k=>k.checked).length:0;const $=u.useCallback(k=>{T("share_link_copied",{has_injections:A.current>0,injections_count:A.current,source:k})},[]);u.useEffect(()=>{a===2&&x&&Or(x,I,W,()=>{$("auto")})},[x,a,$]),u.useEffect(()=>{const k=D=>{D.key==="Escape"&&o()};return window.addEventListener("keydown",k),()=>{window.removeEventListener("keydown",k)}},[o]),u.useEffect(()=>{a===2&&M.current&&(M.current.focus(),M.current.select())},[a]),u.useEffect(()=>{const k=W;return()=>{k.current&&clearTimeout(k.current)}},[]);const U=k=>{L(D=>D.map((F,N)=>N===k?{...F,checked:!F.checked}:F))},z=()=>{const k=d?f.filter(N=>N.checked):[],D=k.length>0?k.map(N=>[N.type,N.name,N.content]):void 0,F=Ql({config:e,injections:D});y(F),c(2)},v=()=>{Or(x,I,W,()=>{$("button")})};return n.jsx(td,{"data-testid":r,onClick:k=>{k.target===k.currentTarget&&o()},children:n.jsxs(nd,{"data-testid":r&&`${r}-box`,onClick:k=>k.stopPropagation(),children:[n.jsx(od,{onClick:o,"data-testid":r&&`${r}-close`,"aria-label":"Close dialog",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})}),a===1?n.jsxs(n.Fragment,{children:[n.jsx(Mr,{children:"Share Configuration"}),n.jsx(Wr,{children:"Configure what content should be included when sharing your keyboard design."}),n.jsx(rd,{children:n.jsxs(sd,{htmlFor:"include-libraries-toggle",children:[n.jsx(id,{id:"include-libraries-toggle",type:"checkbox",checked:d,onChange:k=>{const D=k.target.checked;p(D),D||(g(!1),b(null))},"aria-label":"Include custom libraries"}),n.jsx(ad,{$checked:d}),n.jsx("span",{children:"Include custom libraries"})]})}),d&&n.jsxs(n.Fragment,{children:[l&&n.jsxs(cd,{children:[n.jsx(ld,{}),n.jsx("span",{children:"Analyzing configuration..."})]}),m&&n.jsx(dd,{children:m}),!l&&!m&&s.length===0&&n.jsx(Fr,{children:"No custom libraries loaded."}),!l&&!m&&s.length>0&&f.length===0&&n.jsx(Fr,{children:"No custom footprints or libraries are used in this configuration."}),!l&&!m&&f.length>0&&n.jsx(ud,{children:f.map((k,D)=>n.jsxs(pd,{children:[n.jsx(fd,{id:`injection-${k.name}`,type:"checkbox",checked:k.checked,onChange:()=>U(D),"aria-label":k.name}),n.jsx(md,{$type:k.type,children:k.type}),n.jsx(hd,{htmlFor:`injection-${k.name}`,children:k.name})]},`${k.type}-${k.name}`))})]}),n.jsx(Ur,{children:n.jsx(gd,{onClick:z,disabled:l,children:"Share"})})]}):n.jsxs(n.Fragment,{children:[n.jsx(Mr,{children:"Shareable Configuration Link"}),n.jsx(Wr,{children:"Share this link with others to let them view and use your keyboard configuration, including all of your custom footprints."}),n.jsxs(bd,{children:[n.jsx(wd,{ref:M,type:"text",value:x,readOnly:!0,"data-testid":r&&`${r}-input`,"aria-label":"Share link"}),n.jsx(Ur,{children:n.jsxs(yd,{onClick:v,"data-testid":r&&`${r}-copy`,"aria-label":R?"Link copied":"Copy link",children:[n.jsx("span",{className:"material-symbols-outlined",children:R?"check":"content_copy"}),R?"Link copied":"Copy link"]})})]})]})]})})},td=h.div`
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
`,nd=h.div`
  background-color: ${i.colors.backgroundLight};
  border: 1px solid ${i.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 600px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  position: relative;
`,od=h.button`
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
`,Mr=h.h2`
  margin: 0 0 1rem 0;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.text};
  padding-right: 3rem;
`,Wr=h.p`
  margin: 0 0 1.5rem 0;
  font-size: ${i.fontSizes.base};
  color: ${i.colors.textDark};
  line-height: 1.5;
`,rd=h.div`
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
`,sd=h.label`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  user-select: none;
  font-family: ${i.fonts.body};
  font-size: ${i.fontSizes.base};
  color: ${i.colors.text};
`,id=h.input`
  opacity: 0;
  width: 0;
  height: 0;
  position: absolute;
`,ad=h.span`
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
`,cd=h.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 1.5rem 0;
  color: ${i.colors.textDark};
`,ld=h.div`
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
`,dd=h.p`
  color: ${i.colors.error};
  font-size: ${i.fontSizes.sm};
  margin: 1rem 0;
  padding: 0.75rem;
  background-color: ${i.colors.errorDark}22;
  border: 1px solid ${i.colors.error};
  border-radius: 6px;
`,Fr=h.p`
  color: ${i.colors.textDarker};
  font-size: ${i.fontSizes.sm};
  margin: 1rem 0;
  font-style: italic;
`,ud=h.div`
  max-height: 200px;
  overflow-y: auto;
  border: 1px solid ${i.colors.border};
  border-radius: 6px;
  background-color: ${i.colors.backgroundLighter};
  margin: 1rem 0 1.5rem 0;
  padding: 0.5rem;
`,pd=h.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem;
  border-radius: 4px;
  transition: background-color 0.15s ease;

  &:hover {
    background-color: ${i.colors.backgroundLight};
  }
`,fd=h.input`
  cursor: pointer;
  width: 16px;
  height: 16px;
  accent-color: ${i.colors.accent};
`,hd=h.label`
  cursor: pointer;
  flex: 1;
  color: ${i.colors.text};
  font-size: ${i.fontSizes.sm};
  user-select: none;
`,md=h.span`
  font-size: ${i.fontSizes.xs};
  font-weight: ${i.fontWeights.bold};
  padding: 2px 6px;
  border-radius: 4px;
  text-transform: uppercase;
  color: ${i.colors.white};
  background-color: ${e=>{switch(e.$type){case"footprint":return i.colors.badgeFootprint;case"outline":return i.colors.badgeOutline;case"template":return i.colors.badgeTemplate;default:return i.colors.border}}};
`,gd=h.button`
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
`,bd=h.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: stretch;
`,Ur=h.div`
  display: flex;
  justify-content: center;
  width: 100%;

  @media (min-width: 500px) {
    width: auto;
  }
`,wd=h.input`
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
`,yd=h.button`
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
`,to=[{key:"trackWidthMm",label:"Track width"},{key:"clearanceMm",label:"Clearance"},{key:"viaDiameterMm",label:"Via diameter"},{key:"viaDrillMm",label:"Via drill"},{key:"edgeClearanceMm",label:"Edge clearance"},{key:"holeClearanceMm",label:"Hole clearance"},{key:"minNeckWidthMm",label:"Min neck width"},{key:"minTrackWidthMm",label:"Min track width"},{key:"minClearanceMm",label:"Min clearance"},{key:"minViaDiameterMm",label:"Min via diameter"},{key:"minViaDrillMm",label:"Min via drill"}],no=[{key:"maxPasses",label:"Max passes",min:1,max:2e3},{key:"timeLimitSeconds",label:"Time limit (s)",min:10,max:1800},{key:"seed",label:"Seed",min:0,max:2147483647}],xd=e=>{const t=e.toFixed(2);return Number(t)===e?t:String(e)},Br=e=>({...Object.fromEntries(to.map(({key:t})=>[t,xd(e[t])])),...Object.fromEntries(no.map(({key:t})=>[t,String(e[t])])),extraRulesJson:e.extraRulesJson}),Tr=e=>e.trim()===""?Number.NaN:Number(e),yt=e=>Math.round(e*1e3),Gr=e=>{const t={},o={};for(const{key:g,label:m}of to){const b=Tr(e[g]);Number.isFinite(b)&&yt(b)>=1?o[g]=b:t[g]=`${m} must be a number of at least 0.001 mm.`}for(const{key:g,label:m,min:b,max:x}of no){const y=Tr(e[g]);Number.isInteger(y)&&y>=b&&y<=x?o[g]=y:t[g]=`${m} must be a whole number from ${b} to ${x}.`}const{viaDrillMm:r,viaDiameterMm:s,minViaDrillMm:a,minViaDiameterMm:c}=o;r!==void 0&&s!==void 0&&yt(r)>=yt(s)&&(t.viaDrillMm="The via drill must be smaller than the via diameter."),a!==void 0&&c!==void 0&&yt(a)>=yt(c)&&(t.minViaDrillMm="The min via drill must be smaller than the min via diameter.");const{minNeckWidthMm:d,trackWidthMm:p}=o;d!==void 0&&p!==void 0&&d>p&&(t.minNeckWidthMm="The min neck width must not be wider than the track width.");const l=wc(e.extraRulesJson).error;return l!==void 0&&(t.extraRulesJson=l),Object.keys(t).length>0?{errors:t}:{settings:{...o,extraRulesJson:e.extraRulesJson},errors:t}},kd=h.p`
  margin: 0;
  padding: 0.75rem 1rem 0;
  color: ${i.colors.textDarker};
  font-size: ${i.fontSizes.sm};
  line-height: 1.4;
`,Kr=h.h5`
  margin: 0;
  padding: 0.75rem 1rem 0;
  color: ${i.colors.text};
  font-size: ${i.fontSizes.sm};
  font-weight: ${i.fontWeights.semiBold};
`,Hr=h.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
  gap: 0.75rem;
  padding: 0.5rem 1rem 0;
`,Bn=h.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
`,Vr=h.label`
  color: ${i.colors.textDark};
  font-size: ${i.fontSizes.sm};
`,yi=`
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
`,vd=h.input`
  ${yi}
`,_d=h.textarea`
  ${yi}
  min-height: 6rem;
  font-family: ${i.fonts.code};
  resize: vertical;
`,Jr=h.span`
  color: ${i.colors.error};
  font-size: ${i.fontSizes.sm};
`,jd=h.details`
  padding: 0.75rem 1rem 0;
  color: ${i.colors.textDark};
  font-size: ${i.fontSizes.sm};

  summary {
    cursor: pointer;
    color: ${i.colors.text};
    font-weight: ${i.fontWeights.semiBold};
  }

  ${Bn} {
    margin-top: 0.5rem;
  }
`,$d=h.div`
  display: flex;
  justify-content: flex-end;
  padding: 0.75rem 1rem;
`,Cd=h.button`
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
`,Sd=({settings:e,onChange:t,onReset:o})=>{const[r,s]=u.useState(()=>Br(e)),a=u.useId(),{errors:c}=Gr(r),d=(m,b)=>{const x={...r,[m]:b};s(x);const y=Gr(x);y.settings&&t(y.settings)},p=()=>{s(Br(Me)),o()},l=(m,b,x)=>{const y=`${a}-${m}`,f=`${y}-error`;return n.jsxs(Bn,{children:[n.jsx(Vr,{htmlFor:y,children:b}),n.jsx(vd,{id:y,type:"number",inputMode:"decimal",min:x.min,max:x.max,step:x.step,value:r[m],"aria-invalid":c[m]!==void 0,"aria-describedby":c[m]?f:void 0,onChange:L=>d(m,L.target.value)}),c[m]&&n.jsx(Jr,{id:f,children:c[m]})]},m)},g=`${a}-extraRulesJson`;return n.jsxs(it,{children:[n.jsx(kd,{children:"The rules of the routed tracks and vias. The defaults are the two-layer capabilities of JLCPCB."}),n.jsx(Kr,{children:"Rules (mm)"}),n.jsx(Hr,{children:to.map(({key:m,label:b})=>l(m,b,{min:.001,step:.01}))}),n.jsx(Kr,{children:"Router"}),n.jsx(Hr,{children:no.map(({key:m,label:b,min:x,max:y})=>l(m,b,{min:x,max:y,step:1}))}),n.jsxs(jd,{children:[n.jsx("summary",{children:"Advanced rules (JSON)"}),n.jsxs(Bn,{children:[n.jsx(Vr,{htmlFor:g,children:"Autorouter rule options laid over the rules above"}),n.jsx(_d,{id:g,value:r.extraRulesJson,placeholder:'{"allowStackedVias": false}',spellCheck:!1,"aria-invalid":c.extraRulesJson!==void 0,"aria-describedby":c.extraRulesJson?`${g}-error`:void 0,onChange:m=>d("extraRulesJson",m.target.value)}),c.extraRulesJson&&n.jsx(Jr,{id:`${g}-error`,children:c.extraRulesJson})]})]}),n.jsx($d,{children:n.jsx(Cd,{type:"button",onClick:p,children:"Reset to JLCPCB Defaults"})})]})},Ed=e=>e.replace(/[/\\?%*:|"<>]/g,"_")||"Untitled",qr=(e,t)=>{const o=Ed(t);let r=o,s=1;for(;e.has(r);)r=`${o}_${s}`,s++;return e.add(r),r},Tn=(e,t)=>{const o=new Map;for(const r of t){const[s,a,c]=r;let d="footprints";s==="outline"?d="outlines":s==="template"&&(d="templates");const p=e.folder(d);if(p){const l=a.split("/"),g=l.pop();let m=p,b=d;for(const x of l){const y=`${b}/${x}`;let f=o.get(y);f||(f=m.folder(x)||m,o.set(y,f)),m=f,b=y}g&&m.file(`${g}${eo(s,c)}`,c)}}},xi=(e,t,o,r,s)=>{var a;if((a=o.demo)!=null&&a.svg&&e.file("demo.svg",o.demo.svg),o.outlines){let c=null;for(const[d,p]of Object.entries(o.outlines))(r||!d.startsWith("_"))&&(p.dxf||p.svg)&&(c||(c=e.folder("outlines")),c&&(p.dxf&&c.file(`${d}.dxf`,p.dxf),p.svg&&c.file(`${d}.svg`,p.svg)))}if(o.pcbs&&Object.keys(o.pcbs).length>0){const c=e.folder("pcbs");if(c){for(const[d,p]of Object.entries(o.pcbs)){const l=d.endsWith(".kicad_pcb")?d:`${d}.kicad_pcb`;c.file(l,p)}if(r){for(const[d,p]of Object.entries(o.pcbDsns??{}))c.file(`${d}.dsn`,p);for(const[d,p]of Object.entries(o.pcbSess??{}))c.file(`${d}.ses`,p)}}}if(o.cases){let c=null;for(const[d,p]of Object.entries(o.cases)){const l=!!p.jscad,g=s&&!!p.stl;(l||g)&&(c||(c=e.folder("cases")),c&&(p.jscad&&c.file(`${d}.jscad`,p.jscad),g&&p.stl&&c.file(`${d}.stl`,p.stl)))}}if(r){const c=e.folder("debug");if(c){c.file("raw.txt",t);for(const[d,p]of Object.entries(o))["canonical","points","units"].includes(d)&&c.file(`${d}.yaml`,JSON.stringify(p,null,2))}}},Gn=async(e,t)=>{const o=await e.generateAsync({type:"blob",compression:"DEFLATE",compressionOptions:{level:9}}),r=new Date().toISOString().replace(/[:.]/g,"-").split("T")[0];Gi.saveAs(o,`${t}-${r}.zip`)},ki=async(e,t,o,r,s)=>{const a=new Jn;a.file("config.yaml",t);const c=a.folder("outputs");c&&xi(c,t,e,r,s),o&&o.length>0&&Tn(a,o),await Gn(a,"ergogen")},Rd=h.span`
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
`;function Pd(){return n.jsx(n.Fragment,{children:n.jsxs("span",{children:[mi()?"⌘":"Ctrl"," ⏎"]})})}const Id=h.div`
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
`,Ld=h.div`
  flex-grow: 1;
`,Yr=h(st)`
  display: none;

  @media (max-width: 475px) {
    display: flex;
  }
`,Ad=h.button`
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
`,Xr=h.div`
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  width: 100%;
  flex-grow: 1;
`,Dd=h.div`
  display: flex;
  gap: 10px;
  align-items: stretch;
  padding: 10px;

  @media (max-width: 639px) {
    display: none;
  }
`,zd=h.div`
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  height: 100%;
  overflow: hidden;
  padding: 0;
`,Zr=h(Sl)`
  height: 100%;
`,Nd=h.div`
  height: 100%;
  overflow-y: auto;
`,Od=h(Ec)`
  position: relative;
  flex-grow: 1;
  min-height: 0;
`,Md=h.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
`,Wd=h.div`
  height: 100%;
  overflow-y: auto;
  padding: 0.5rem;

  @media (min-width: 640px) {
    padding: 1rem;
  }
`,Fd=h.p`
  margin: 0;
  padding: 0 1rem 0.75rem;
  color: ${i.colors.textDarker};
  font-size: ${i.fontSizes.sm};
  line-height: 1.4;
`,Ud=h.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (min-width: 640px) {
    display: none;
  }
`,Bd=h.button`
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
`,Qr=h.div`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100%;
  display: flex;
  flex-direction: row;

  @media (max-width: 639px) {
    width: ${e=>e.$fullWidth?"100%":"auto"};
  }
`,es=h.div`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100%;
`,Td=h.div`
  display: flex;
  height: 100%;
  min-height: 0;
  width: 100%;
`,Gd=({pwaState:e})=>{const t=()=>Math.max(200,window.innerWidth*.33),o=()=>Math.max(150,window.innerWidth*.15),r=()=>Math.max(350,window.innerWidth*.15),[s,a]=u.useState({key:"demo.svg",extension:"svg",content:""}),[c,d]=u.useState(!1),p=z=>{a(z),f!=null&&f.showConfig||f==null||f.setShowDownloads(!1)},[l,g]=u.useState({key:-1,type:"",name:"",content:""}),[m,b]=u.useState(!1),[x,y]=u.useState(window.innerWidth<=639),f=Pe(),L=!0;u.useEffect(()=>{const z=()=>{y(window.innerWidth<=639)};return window.addEventListener("resize",z),()=>window.removeEventListener("resize",z)},[]),Ki(mi()?"meta+enter":"ctrl+enter",z=>{var v,k;(k=(v=z==null?void 0:z.target)==null?void 0:v.closest)!=null&&k.call(v,".monaco-editor")||f&&(T("shortcut_used",{action:"generate"}),f.generateNow(Wn(f),f.injectionInput,{pointsonly:!1,isManual:!0}))},{enableOnFormTags:!0,preventDefault:!0,ignoreEventWhen:z=>{var v,k;return!!((k=(v=z.target)==null?void 0:v.closest)!=null&&k.call(v,".monaco-editor"))}}),u.useEffect(()=>{if(l.key===-1||l.name===""||l.content==="")return;const z=[l.type,l.name,l.content];let v=[];Array.isArray(f==null?void 0:f.injectionInput)&&(v=[...f.injectionInput]);const k=v.length;if(k===0||k===l.key)v.push(z),g({...l,key:k});else{const D=v[l.key];if(!D||D[0]===l.type&&D[1]===l.name&&D[2]===l.content)return;v=v.map((F,N)=>N===l.key?z:F)}f==null||f.setInjectionInput(v)},[f,l]);const E=Wn(f),S=Al(f==null?void 0:f.results,s.key,s.extension,E),R=u.useRef(null),I=!!(f!=null&&f.results);if(u.useEffect(()=>{if(!I){R.current=null;return}if(!S.key||!S.extension)return;const z=`${S.key}|${S.extension}`;R.current!==z&&(R.current=z,T("preview_loaded",{preview_type:S.extension,preview_kind:Ll(S.key)}))},[S.key,S.extension,I]),!f)return null;const M=z=>{const v={...l,name:z.target.value};g(v)},W=z=>{if(!Array.isArray(f==null?void 0:f.injectionInput))return;T("injection_deleted",{injection_type:Ws(z.type)});const v=[...f.injectionInput].filter((k,D)=>D!==z.key);if(f.setInjectionInput(v),l.key===z.key)g({key:-1,type:"",name:"",content:""});else if(l.key>=z.key){const k={...l,key:l.key-1};g(k)}},A=()=>{var D;const z=((D=f.getRealtimeConfigInput)==null?void 0:D.call(f))??f.configInput;if(z===void 0)return;T("download_button_clicked",{download_type:"yaml",source:"editor"});const v=document.createElement("a"),k=new Blob([z],{type:"text/yaml"});v.href=URL.createObjectURL(k),v.download="config.yaml",document.body.appendChild(v),v.click(),URL.revokeObjectURL(v.href),document.body.removeChild(v)},$=()=>{var z,v;E&&(T("share_button_clicked",{has_injections:!!((z=f.injectionInput)!=null&&z.length),injections_count:((v=f.injectionInput)==null?void 0:v.length)||0,source:"subheader"}),d(!0))},U=()=>{var z,v,k;!f.results||!E||f.isGenerating||f.isJscadConverting||(T("archive_single_downloaded",{has_injections:!!((z=f.injectionInput)!=null&&z.length),injections_count:((v=f.injectionInput)==null?void 0:v.length)||0,stored_configs_count:((k=f.configs)==null?void 0:k.length)||0,source:"subheader"}),ki(f.results,E,f.injectionInput,f.debug,f.stlPreview))};return n.jsxs(n.Fragment,{children:[c&&n.jsx(wi,{config:E,injections:f.injectionInput||[],onClose:()=>d(!1)}),n.jsxs(zd,{children:[!f.showSettings&&n.jsxs(Id,{children:[n.jsx(st,{className:f.showConfig?"active":"",onClick:()=>f.setShowConfig(!0),"aria-label":"Show configuration panel","data-testid":"mobile-config-button",children:"Config"}),n.jsx(st,{className:f.showConfig?"":"active",onClick:()=>f.setShowConfig(!1),"aria-label":"Show outputs panel","data-testid":"mobile-outputs-button",children:"Outputs"}),n.jsx(Ld,{}),f.showConfig&&n.jsxs(n.Fragment,{children:[n.jsx(Ad,{onClick:()=>f.generateNow(E,f.injectionInput,{pointsonly:!1,isManual:!0}),"aria-label":"Generate configuration","data-testid":"mobile-generate-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"refresh"})}),n.jsx(Yr,{onClick:$,disabled:!E,"aria-label":"Share configuration","data-testid":"mobile-share-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"share"})}),n.jsx(st,{onClick:A,"aria-label":"Download configuration","data-testid":"mobile-download-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]}),!f.showConfig&&n.jsxs(n.Fragment,{children:[n.jsx(Yr,{onClick:U,disabled:f.isGenerating||f.isJscadConverting,"aria-label":"Download archive of all generated files","data-testid":"mobile-download-outputs-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"archive"})}),n.jsx(st,{onClick:()=>f.setShowDownloads(!f.showDownloads),"aria-label":f.showDownloads?"Hide downloads panel":"Show downloads panel","data-testid":"mobile-downloads-toggle-button",children:n.jsx("span",{className:"material-symbols-outlined",children:f.showDownloads?"expand_content":"collapse_content"})})]})]}),n.jsx(Td,{children:f.showSettings?n.jsxs(n.Fragment,{children:[n.jsx(Sn,{initialWidth:r(),minWidth:150,maxWidth:"70%",side:"left","data-testid":"settings-panel",style:{display:m&&x?"none":void 0},children:n.jsxs(Wd,{children:[n.jsxs(Md,{children:[n.jsx(wt,{children:"General"}),n.jsxs(it,{children:[n.jsx(Ze,{optionId:"autogen",label:"Auto-generate",description:"Automatically generate new outputs and update previews on changes.",setSelected:f.setAutoGen,checked:f.autoGen,"aria-label":"Enable auto-generate"}),n.jsx(Ze,{optionId:"autogen3d",label:"Auto-generate PCB & 3D",description:"Build 3D models and PCB files during generation (can be slow).",setSelected:f.setAutoGen3D,checked:f.autoGen3D,"aria-label":"Enable auto-generate PCB and 3D (slow)"}),n.jsx(Ze,{optionId:"debug",label:"Debug",description:"Include debug files in the outputs.",setSelected:f.setDebug,checked:f.debug,"aria-label":"Enable debug mode"})]}),n.jsx(wt,{children:"Previews (Experimental)"}),n.jsxs(it,{children:[n.jsx(Ze,{optionId:"kicanvasPreview",label:"KiCad Preview",description:"Render interactive PCB layouts using KiCanvas.",setSelected:f.setKicanvasPreview,checked:f.kicanvasPreview,"aria-label":"Enable KiCad preview (experimental)"}),n.jsx(Ze,{optionId:"stlPreview",label:"STL Preview",description:"Render 3D preview of generated cases.",setSelected:f.setStlPreview,checked:f.stlPreview,"aria-label":"Enable STL preview (experimental)"})]}),n.jsx(wt,{children:"Experimental"}),n.jsxs(it,{children:[n.jsx(Ze,{optionId:"autorouting",label:"Autorouting",description:"Route the tracks of a KiCad 8 PCB in your browser, on demand, with the Autoroute button of the PCB in Outputs.",setSelected:f.setAutorouting,checked:f.autorouting,"aria-label":"Enable autorouting (experimental)"}),f.autorouting&&!f.autoGen3D&&n.jsx(Fd,{children:"With Auto-generate PCB & 3D off, PCBs to route come only from Generate."})]}),f.autorouting&&n.jsx(Sd,{settings:f.autoroutingSettings,onChange:f.setAutoroutingSettings,onReset:f.resetAutoroutingSettings}),n.jsx(wt,{children:"Privacy"}),n.jsx(it,{children:n.jsx(Ze,{optionId:"sendUsageMetrics",label:"Send Usage Metrics",description:L?"Help improve Ergogen Web UI by sharing anonymous usage statistics.":"Unavailable: this copy of Ergogen Web UI was built without an analytics tag ID, so no usage statistics are sent.",setSelected:f.setSendUsageMetrics,checked:L&&f.sendUsageMetrics,disabled:!L,"aria-label":"Send usage metrics"})}),e&&n.jsxs(n.Fragment,{children:[n.jsx(wt,{children:"Offline"}),n.jsx(it,{children:n.jsx(ql,{isAvailable:e.isAvailable,isInstalled:e.isInstalled,isInstalling:e.isInstalling,onInstall:e.onInstall})})]})]}),n.jsx(xl,{setInjectionToEdit:g,deleteInjection:W,injectionToEdit:l,onInjectionSelect:()=>b(!0),"data-testid":"injections-container"})]})}),n.jsx(Qr,{$fullWidth:m&&x,children:n.jsxs(Xr,{children:[x&&n.jsxs(Ud,{children:[n.jsxs(Ht,{as:"h4",style:{marginTop:0},children:[l.type?l.type.charAt(0).toUpperCase()+l.type.slice(1):"Footprint"," ","name"]}),n.jsx(Bd,{onClick:()=>{b(!1),g({key:-1,type:"",name:"",content:""})},"aria-label":"Close editor","data-testid":"mobile-editor-close",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),!x&&n.jsxs(Ht,{as:"h4",children:[l.type?l.type.charAt(0).toUpperCase()+l.type.slice(1):"Footprint"," ","name"]}),n.jsx(Dl,{value:l.name,onChange:M,disabled:l.key===-1,"aria-label":`${l.type?l.type.charAt(0).toUpperCase()+l.type.slice(1):"Footprint"} name`,"data-testid":"footprint-name-input"}),n.jsxs(Ht,{as:"h4",children:[l.type?l.type.charAt(0).toUpperCase()+l.type.slice(1):"Footprint"," ","code"]}),n.jsx(Ic,{injection:l,setInjection:g,options:{readOnly:l.key===-1}})]})})]}):n.jsxs(n.Fragment,{children:[f.showConfig&&n.jsx(Sn,{initialWidth:t(),minWidth:250,maxWidth:"60%",side:"left","data-testid":"config-panel",children:n.jsxs(Xr,{children:[n.jsx(Od,{"data-testid":"config-editor"}),n.jsxs(Dd,{children:[n.jsx(Et,{onClick:()=>f.generateNow(E,f.injectionInput,{pointsonly:!1,isManual:!0}),"aria-label":"Generate configuration","data-testid":"generate-button",children:n.jsxs("span",{style:{display:"flex",alignItems:"center",width:"100%",justifyContent:"center"},children:[n.jsx("span",{children:"Generate"}),n.jsx(Rd,{children:Pd()})]})}),n.jsx(st,{onClick:A,"aria-label":"Download configuration","data-testid":"download-config-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]})]})}),n.jsx(Qr,{$fullWidth:!f.showConfig,children:f.showDownloads?n.jsxs(n.Fragment,{children:[n.jsx(es,{children:n.jsx(Zr,{"data-testid":`${S.key}-file-preview`,previewExtension:S.extension,previewKey:`${S.key}-${f.resultsVersion}`,previewContent:S.content})}),n.jsx(Sn,{initialWidth:o(),minWidth:105,maxWidth:"30%",side:"right","data-testid":"downloads-panel",children:n.jsx(Nd,{children:n.jsx(Zc,{setPreview:p,previewKey:S.key,"data-testid":"downloads-container"})})})]}):n.jsx(es,{children:n.jsx(Zr,{"data-testid":`${S.key}-file-preview`,previewExtension:S.extension,previewKey:`${S.key}-${f.resultsVersion}`,previewContent:S.content})})})]})})]})]})},vi=e=>`meta:
  engine: ${e}
units:
points:
  zones:
    matrix:
outlines:
pcbs:
cases:
`,Kn={label:"Empty YAML configuration",author:"ceoloide",value:vi("4.3.0")},Kd={label:"Absolem",author:"MrZealot",value:`meta:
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
    distance: 223.7529778`},Hd={label:"Atreus",author:"MrZealot",value:`meta:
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
`},Vd={label:"A. Dux",author:"tapioki",value:`meta:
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
`},Jd={label:"Corney Island",author:"ceoloide",value:`meta:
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
          rotate: 90`},qd={label:"Wubbo",author:"cache.works",value:`meta:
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
`},Yd={label:"Sweep-like",author:"jcmkk3",value:`meta:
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
`},Xd={label:"Reviung41",author:"jcmkk3",value:`meta:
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
`},Zd={label:"Tiny20",author:"enzocoralc",value:`meta:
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
`},Qd={label:"Alpha",author:"jcmkk3",value:`meta:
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
`},eu={label:"Plank",author:"cache.works",value:`meta:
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
`},tu={label:"Curly-45",author:"peterjc",value:`meta:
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
`},nu={label:"Briefs 56",author:"ceoloide",value:`# Inspired by the Dygma Sonsei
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
`},ou={label:"Willy 50",author:"ceoloide",value:`# Inspired by the Keychron Orca Echo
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
`},ru=[Kn],su=[Kd,Hd],iu=[Vd,Jd,Yd,Xd,Zd],au=[qd,Qd,eu,tu,nu,ou],cu=[{label:"Empty configurations",options:ru},{label:"Simple (points only)",options:su},{label:"Complete (with pcb)",options:iu},{label:"Miscellaneous",options:au}],lu=e=>{var r;const t=we.load(e.value),o=((r=t==null?void 0:t.meta)==null?void 0:r.engine)??(t==null?void 0:t["meta.engine"]);return o===null?void 0:o},_i=(e,t=Lt())=>{const o=lu(e);return o===void 0?!0:typeof o=="string"&&ka(t,o)},du=(e=Lt())=>cu.map(t=>({...t,options:t.options.filter(o=>_i(o,e))})).filter(t=>t.options.length>0),uu=e=>_i(Kn,e)?Kn.value:vi(e),pu=async e=>new Promise((t,o)=>{const r=new FileReader;r.onload=s=>{var a;(a=s.target)!=null&&a.result&&typeof s.target.result=="string"?t(s.target.result):o(new Error("Failed to read file as text"))},r.onerror=()=>o(new Error("Failed to read file")),r.readAsText(e)}),fu=async e=>{const o=e.name.toLowerCase().split(".").pop(),r=o==="zip"||o==="ekb";if(Nn(e.size,r),o==="yaml"||o==="yml"||o==="json")return{config:await pu(e),footprints:[],outlines:[],templates:[]};if(r){const s=await e.arrayBuffer(),a=await Sa(s),c=a.injections.filter(l=>l.type==="footprint").map(l=>({name:l.name,content:l.content})),d=a.injections.filter(l=>l.type==="outline").map(l=>({name:l.name,content:l.content})),p=a.injections.filter(l=>l.type==="template").map(l=>({name:l.name,content:l.content}));return{config:a.config,footprints:c,outlines:d,templates:p}}else throw new Error("Unsupported file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb")},ji=()=>n.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",fill:"currentColor",className:"bi bi-github",viewBox:"0 0 98 96",children:n.jsx("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z",fill:"currentColor"})}),hu=()=>n.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 4.2333332 4.2333335",version:"1.1",fill:"currentColor",children:[n.jsxs("defs",{children:[n.jsxs("linearGradient",{id:"linearGradient6924-6",children:[n.jsx("stop",{style:{stopColor:"#ffffff",stopOpacity:0},offset:"0"}),n.jsx("stop",{offset:"0.49517274",style:{stopColor:"#ffffff",stopOpacity:.3}}),n.jsx("stop",{style:{stopColor:"#ffffff",stopOpacity:.3},offset:"1"})]}),n.jsx("linearGradient",{id:"linearGradient6918-3",x1:"42519.285",y1:"-7078.7891",x2:"42575.336",y2:"-6966.9307",gradientUnits:"userSpaceOnUse",href:"#linearGradient6924-6"})]}),n.jsxs("g",{transform:"matrix(0.06551432,0,0,0.06551432,-2.232417,-1.431776)",children:[n.jsx("path",{id:"path6733-5",style:{fontVariationSettings:"normal",opacity:1,vectorEffect:"none",fill:"url(#linearGradient6918-3)",fillOpacity:1,stroke:"none",strokeWidth:3.67846,strokeLinecap:"butt",strokeLinejoin:"miter",strokeMiterlimit:2,strokeDashoffset:0,strokeOpacity:1,paintOrder:"stroke markers fill",stopColor:"#000000",stopOpacity:1},d:"m 42519.285,-7078.7891 a 0.76086879,0.56791688 0 0 0 -0.738,0.6739 l 33.586,125.8886 a 87.182358,87.182358 0 0 0 39.381,-33.7636 l -71.565,-92.5196 a 0.76086879,0.56791688 0 0 0 -0.664,-0.2793 z",transform:"matrix(0.37058478,0,0,0.37058478,-15690.065,2662.0533)"}),n.jsx("path",{id:"path360787",style:{opacity:1,fill:"#ffffff",fillOpacity:1,strokeWidth:17.0055,paintOrder:"markers fill stroke",stopColor:"#000000"},d:"m 11249.461,-1883.6961 c -12.74,0 -23.067,10.3275 -23.067,23.0671 0,4.3335 1.22,8.5795 3.522,12.2514 l 19.232,-24.8636 c 0.138,-0.1796 0.486,-0.1796 0.624,0 l 19.233,24.8646 c 2.302,-3.6721 3.523,-7.9185 3.523,-12.2524 0,-12.7396 -10.327,-23.0671 -23.067,-23.0671 z",transform:"matrix(1.4006354,0,0,1.4006354,-15690.065,2662.0533)"})]})]}),mu=()=>n.jsx("svg",{width:"16",height:"16",viewBox:"0 0 212 212",fill:"none",stroke:"currentColor",children:n.jsxs("g",{transform:"translate(6,6)",children:[n.jsx("path",{d:"M58 168 v-98 a50 50 0 0 1 50-50 h20",strokeWidth:"25"}),n.jsx("path",{d:"M58 168 v-30 a50 50 0 0 1 50-50 h20",strokeWidth:"25"}),n.jsx("circle",{cx:"142",cy:"20",r:"18",strokeWidth:"15"}),n.jsx("circle",{cx:"142",cy:"88",r:"18",strokeWidth:"15"}),n.jsx("circle",{cx:"58",cy:"180",r:"18",strokeWidth:"15"})]})}),Hn=h.div`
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
`,gu=h.div`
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
`,bu=h.div`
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
`,wu=h.div`
  background-color: ${i.colors.backgroundLight};
  border: 3px dashed ${i.colors.accent};
  border-radius: 8px;
  padding: 2rem;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.text};
  text-align: center;
`,yu=h.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;

  @media (max-width: 640px) {
    padding: 1rem 0.5rem;
  }
`,xu=h.h1`
  font-size: ${i.fontSizes.h1};
  text-align: center;
  margin-bottom: 1rem;
`,ku=h.p`
  font-size: ${i.fontSizes.lg};
  text-align: center;
  margin-bottom: 3rem;
  color: ${i.colors.textDark};
`,vu=h.div`
  display: flex;
  gap: 2rem;
  margin-bottom: 3rem;
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: 900px) {
    flex-direction: column;
    gap: 1.5rem;
  }
`,En=h.div`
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
`,_u=h.div`
  display: flex;
  gap: 0.5rem;
  width: 100%;
  min-width: 0;

  button {
    flex-shrink: 0;
  }
`,ju=h.div`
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
`,$u=h.div`
  position: relative;
  display: flex;
  align-items: center;
  flex-shrink: 0;
  user-select: none;
`,Cu=h.button`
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
`,Su=h.div`
  width: 1px;
  background-color: ${i.colors.border};
  margin: 0.75rem 0;
  flex-shrink: 0;
`,Eu=h.input`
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
`,Ru=h.div`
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
`,Pu=h.div`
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
`,Iu=h(ge)`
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

  ${Hn} {
    margin-right: 0;
  }
`,Lu=h.input`
  display: none;
`,ts=h.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
`,ns=h.div`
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
`,Au=h.img`
  width: 100%;
  height: 150px;
  object-fit: contain;
  padding: 8px;
  box-sizing: border-box;
  background-color: ${i.colors.backgroundLighter};
`,os=h.div`
  padding: 1rem;
  font-weight: ${i.fontWeights.semiBold};
  text-align: center;
`,Du=h.div`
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
`,zu=h.div`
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
`,rs=[{value:"github",name:"GitHub",Icon:ji},{value:"codeberg",name:"Codeberg",Icon:hu},{value:"forgejo",name:"Forgejo",Icon:mu}],Nu=e=>e==null?void 0:e.focus(),Ou=()=>{const e=Lt(),t=u.useMemo(()=>du(e).flatMap(j=>j.options).filter(j=>j.label!=="Empty YAML configuration"),[e]),o=uu(e),r=Vn(),s=Pe(),[a,c]=u.useState(""),[d,p]=u.useState("github"),[l,g]=u.useState(!1),[m,b]=u.useState(!1),x=l||m,[y,f]=u.useState(!1),L=u.useRef(null),E=u.useRef(null),[S,R]=u.useState(!1),{name:I,Icon:M}=rs.find(({value:j})=>j===d),W=()=>{var j;(j=E.current)==null||j.focus(),R(!1)},A=j=>{p(j),W()},$=j=>{(j.key==="ArrowDown"||j.key==="ArrowUp")&&(j.preventDefault(),R(!0))},U=(j,V)=>{if(j.key==="Tab"){W();return}const{previousElementSibling:oe,nextElementSibling:se}=j.currentTarget;switch(j.key){case"ArrowDown":se==null||se.focus();break;case"ArrowUp":oe==null||oe.focus();break;case"Enter":case" ":A(V);break;case"Escape":W();break;default:return}j.preventDefault()};u.useEffect(()=>{const j=V=>{L.current&&!L.current.contains(V.target)&&R(!1)};return document.addEventListener("mousedown",j),()=>document.removeEventListener("mousedown",j)},[]);const[z,v]=u.useState(!1),k=j=>{c(j),j.includes("github.com/")?p("github"):j.includes("codeberg.org/")?p("codeberg"):(j.startsWith("http://")||j.startsWith("https://")||j.includes("/")&&!j.includes("github.com/")&&!j.includes("codeberg.org/")&&j.split("/")[0].includes("."))&&p("forgejo")},{currentConflict:D,processInjectionsWithConflictResolution:F,handleConflictResolution:N,handleConflictCancel:O}=nn({setInjectionInput:j=>s==null?void 0:s.setInjectionInput(j),setConfigInput:j=>s==null?void 0:s.setConfigInput(j),generateNow:async(j,V,oe)=>{s&&await s.generateNow(j,V,oe)},getCurrentInjections:()=>(s==null?void 0:s.injectionInput)||[],onComplete:async()=>{f(!0)},setError:j=>s==null?void 0:s.setError(j)});u.useEffect(()=>{const j=new URLSearchParams(window.location.search),V=j.has("github")||j.has("codeberg")||j.has("forgejo")||j.has("gitea");(y||V)&&(s!=null&&s.configInput)&&(r("/"),f(!1))},[y,s==null?void 0:s.configInput,r]),u.useEffect(()=>{var j;(j=s==null?void 0:s.pruneDeletedConfigs)==null||j.call(s)},[s]);const H=async j=>{if(s){const V=j===o;let oe="unknown";if(V)oe="empty_configuration";else{const se=t.find(X=>X.value===j);se&&(oe=se.label.toLowerCase().replace(/\s+/g,"_"))}T("example_loaded",{example_name:oe,is_empty:V}),s.createNewConfig(j),await s.generateNow(j,s.injectionInput,{pointsonly:!1}),f(!0)}},q=async j=>{if(s){const V=s.configs.find(oe=>oe.id===j);V&&(s.selectConfig(j),T("saved_config_loaded",{stored_configs_count:s.configs.length}),await s.generateNow(V.config,s.injectionInput,{pointsonly:!1}),f(!0))}},J=[...(s==null?void 0:s.configs)||[]].sort((j,V)=>new Date(V.updatedAt).getTime()-new Date(j.updatedAt).getTime()).slice(0,4),P=async(j,V,oe,se,X=null,je)=>{if(!s)throw new Error("Configuration context not available");const Ge=Ks(j,V,oe);await F(Ge,se,X,je)},G=async(j,V)=>{await N(j,V)},ne=()=>{O(),g(!1),b(!1),s==null||s.setIsGenerating(!1)},re=()=>{if(!a||!s)return;const{setError:j,clearError:V,setIsGenerating:oe}=s;b(!0),oe(!0),V(),T("repo_loaded",{provider:d});const se=Ys(d,a);if("error"in se){j(se.error),b(!1),oe(!1);return}Js(se.url).then(async X=>{if(s){X.rateLimitWarning&&j(X.rateLimitWarning);try{s.createNewConfig(X.config),await P(X.footprints,X.outlines,X.templates||[],X.config)}catch(je){throw new Error(`Failed to process footprints: ${je instanceof Error?je.message:"Unknown error"}`)}}}).catch(X=>{j(`Failed to load from ${d==="github"?"GitHub":d==="codeberg"?"Codeberg":"Forgejo/Gitea"} repository: ${X.message}`),s==null||s.setInfo(null),b(!1),oe(!1)}).finally(()=>{b(!1)})},Q=u.useRef(null),de=()=>{var j;(j=Q.current)==null||j.click()},fe=async j=>{if(!s)return;const{setError:V,clearError:oe,setIsGenerating:se}=s;g(!0),se(!0),oe(),T("local_file_loaded",{file_type:da(j.name),file_size:j.size});try{const X=await fu(j);s.createNewConfig(X.config),await P(X.footprints,X.outlines,X.templates||[],X.config)}catch(X){V(`Failed to load local file: ${X instanceof Error?X.message:"Unknown error"}`),s.setInfo(null),g(!1),se(!1)}finally{g(!1)}},Se=async j=>{var oe;const V=(oe=j.target.files)==null?void 0:oe[0];V&&(j.target.value="",await fe(V))},Ie=j=>{j.preventDefault(),j.stopPropagation(),!x&&v(!0)},ve=j=>{j.preventDefault(),j.stopPropagation()},ye=j=>{if(j.preventDefault(),j.stopPropagation(),x)return;const V=j.currentTarget,oe=j.relatedTarget;(!oe||!V.contains(oe))&&v(!1)},_e=async j=>{if(j.preventDefault(),j.stopPropagation(),x)return;v(!1);const V=Array.from(j.dataTransfer.files),oe=[".yaml",".yml",".json",".zip",".ekb"],se=V.find(X=>{const je=X.name.toLowerCase();return oe.some(Ge=>je.endsWith(Ge))});se?await fe(se):V.length>0&&s&&s.setError("Invalid file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb")};return n.jsxs(gu,{$isDragging:z,onDragEnter:Ie,onDragOver:ve,onDragLeave:ye,onDrop:_e,"data-testid":"welcome-page-wrapper",children:[n.jsx(bu,{$isVisible:z,children:n.jsx(wu,{children:"Drop file here to load configuration"})}),D&&n.jsx(Zt,{injectionName:D.name,injectionType:D.type,onResolve:G,onCancel:ne,"data-testid":"conflict-dialog"}),n.jsxs(yu,{children:[n.jsx(xu,{children:"Ergogen Web UI"}),n.jsxs(ku,{children:["A web-based interface for Ergogen, the ergonomic keyboard generator.",n.jsx("br",{}),"Start a new design below."]}),n.jsxs(vu,{children:[n.jsxs(En,{children:[n.jsx("h2",{children:"Start Fresh"}),n.jsx("p",{children:"Begin with a completely blank slate."}),n.jsx(ge,{onClick:()=>H(o),"aria-label":"Start with empty configuration","data-testid":"empty-config-button",children:"Empty Configuration"})]}),n.jsxs(En,{children:[n.jsx("h2",{children:"From Local File"}),n.jsx("p",{children:"Load a configuration from your computer. Supports *.yaml, *.json, *.zip, and *.ekb files."}),n.jsx(Lu,{ref:Q,type:"file",accept:".yaml,.yml,.json,.zip,.ekb",onChange:Se,disabled:x,"aria-label":"Select local file to load","data-testid":"local-file-input"}),n.jsx(ge,{onClick:de,disabled:x,"aria-label":"Select local file to load","data-testid":"local-file-button",children:l?n.jsxs(n.Fragment,{children:[n.jsx(Hn,{})," Loading..."]}):"Choose File"})]}),n.jsxs(En,{children:[n.jsx("h2",{children:"From Repo"}),n.jsx("p",{children:'Link to a YAML config file on a Git provider (e.g. GitHub, Codeberg, Forgejo), or simply a repository name like "user/repo".'}),n.jsx(_u,{children:n.jsxs(ju,{children:[n.jsxs($u,{ref:L,children:[n.jsxs(Cu,{ref:E,type:"button",onClick:()=>R(!S),onKeyDown:$,disabled:x,"aria-label":`Repository provider source: ${I}`,"aria-haspopup":"listbox","aria-expanded":S,children:[n.jsx(M,{}),n.jsx("span",{className:"material-symbols-outlined",children:"arrow_drop_down"})]}),S&&n.jsx(Ru,{role:"listbox","aria-label":"Repository provider source",children:rs.map(({value:j,name:V,Icon:oe})=>n.jsxs(Pu,{ref:j===d?Nu:void 0,role:"option","aria-selected":j===d,tabIndex:-1,$active:j===d,onClick:()=>A(j),onKeyDown:se=>U(se,j),children:[n.jsx(oe,{}),V]},j))})]}),n.jsx(Su,{}),n.jsx(Eu,{placeholder:d==="forgejo"?"host/user/repo":"user/repo",value:a,onChange:j=>k(j.target.value),onKeyDown:j=>{j.key==="Enter"&&!x&&a.trim()!==""&&(j.preventDefault(),re())},disabled:x,"aria-label":"Repository URL or path","data-testid":"repo-input"}),n.jsx(Iu,{onClick:re,disabled:x||!a,"aria-label":"Load configuration from repository","data-testid":"repo-load-button",children:m?n.jsx(Hn,{}):n.jsx("span",{className:"material-symbols-outlined",style:{display:"block"},children:"cloud_download"})})]})})]})]}),J.length>0&&n.jsxs(n.Fragment,{children:[n.jsx("h2",{style:{textAlign:"center",marginBottom:"2rem",fontSize:i.fontSizes.h2},children:"Pick up where you left"}),n.jsx(ts,{style:{marginBottom:"3rem"},children:J.map(j=>n.jsxs(ns,{onClick:()=>q(j.id),"aria-label":`Load ${j.name} configuration`,"data-testid":`saved-config-${j.name.toLowerCase().replace(/\s+/g,"-")}`,children:[j.previewSvg?n.jsx(Du,{dangerouslySetInnerHTML:{__html:j.previewSvg}}):n.jsx(zu,{children:n.jsx("span",{className:"material-symbols-outlined",children:"keyboard_off"})}),n.jsx(os,{children:j.name})]},j.id))})]}),t.length>0&&n.jsxs(n.Fragment,{children:[n.jsx("h2",{style:{textAlign:"center",marginBottom:"2rem",fontSize:i.fontSizes.h2},children:"Or start from an example"}),n.jsx(ts,{children:t.map(j=>n.jsxs(ns,{onClick:()=>H(j.value),"aria-label":`Load ${j.label} example`,"data-testid":`example-${j.label.toLowerCase().replace(/\s+/g,"-")}`,children:[n.jsx(Au,{src:`/images/previews/${j.label.toLowerCase().replace(/[\s()]/g,"_")}.svg`,alt:`${j.label} preview`}),n.jsx(os,{children:j.label})]},j.label))})]})]})]})},$i=({versionInfo:e,"data-testid":t})=>{const[o,r]=u.useState(!1),s=u.useRef(null),a=()=>{s.current&&clearTimeout(s.current),r(!0)},c=()=>{s.current=setTimeout(()=>{r(!1)},250)},d=()=>{s.current&&clearTimeout(s.current)},p=()=>{s.current=setTimeout(()=>{r(!1)},250)},l=g=>{g.stopPropagation(),r(m=>!m)};return u.useEffect(()=>{if(!o)return;const g=()=>{r(!1)};return window.addEventListener("click",g),()=>{window.removeEventListener("click",g)}},[o]),u.useEffect(()=>()=>{s.current&&clearTimeout(s.current)},[]),n.jsxs(Mu,{onMouseEnter:a,onMouseLeave:c,"data-testid":t,children:[n.jsx(Wu,{onClick:l,"data-testid":t&&`${t}-badge`,"aria-label":"Custom Ergogen version indicator",children:n.jsx("span",{className:"material-symbols-outlined",children:"science"})}),o&&n.jsxs(Fu,{onMouseEnter:d,onMouseLeave:p,onClick:g=>g.stopPropagation(),"data-testid":t&&`${t}-popover`,children:[n.jsx(Uu,{children:"Custom Ergogen Version"}),n.jsx(Bu,{children:"This website is running a custom version of Ergogen for development and preview purposes."}),n.jsxs(Tu,{href:e.url,target:"_blank",rel:"noopener noreferrer","data-testid":t&&`${t}-link`,children:[n.jsx("span",{children:e.label}),n.jsx("span",{className:"material-symbols-outlined open-icon",children:"open_in_new"})]})]})]})},Mu=h.span`
  position: relative;
  display: inline-flex;
  align-items: center;
  transform: translateY(-5px);
`,Wu=h.span`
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
`,Fu=h.div`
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
`,Uu=h.div`
  font-size: 12px;
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
`,Bu=h.div`
  font-size: 11px;
  color: ${i.colors.textDark};
  line-height: 1.4;
`,Tu=h.a`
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
`,Gu=Qt`
  0%   { box-shadow: 0 0 0 0   ${i.colors.accent}99; }
  70%  { box-shadow: 0 0 0 6px ${i.colors.accent}00; }
  100% { box-shadow: 0 0 0 0   ${i.colors.accent}00; }
`,Ku=Qt`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,Hu=h.button`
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
  animation: ${Gu} ${e=>e.$isUpdating?"0.6s":"2s"}
    ease-out infinite;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease;

  .material-symbols-outlined {
    font-size: 14px !important;
    ${e=>e.$isUpdating&&$s`
        animation: ${Ku} 1s linear infinite;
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
`,Vu=({onClick:e,"data-testid":t})=>{const[o,r]=u.useState(!1),s=()=>{r(!0),e()};return n.jsxs(Hu,{onClick:s,disabled:o,$isUpdating:o,"aria-label":o?"Updating version...":"Update available — click to reload and apply","data-testid":t??"update-chip",children:[n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:o?"sync":"update"}),o?"Updating version...":"Update Available"]})},Ju=h.header`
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
`,qu=h.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-direction: row;
  flex-grow: 1;
  min-width: 0;
  width: 100%;
`,Yu=h.div`
  display: flex;
  align-items: center;
  gap: 10px;
`,Xu=h.div`
  display: flex;
  align-items: center;
  gap: 6px;
`,Zu=h.div`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
  display: flex;
  align-items: center;
  @media (max-width: 639px) {
    display: none;
  }
`,sn=h.button`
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
`,Qu=h(sn)`
  flex-shrink: 0;
`,ep=h(sn)`
  background-color: ${i.colors.accent};
  border-color: ${i.colors.accent};

  &:hover {
    background-color: ${i.colors.accentDark};
    border-color: ${i.colors.accentDarker};
  }

  @media (max-width: 375px) {
    display: none;
  }
`,tp=h.span`
  @media (max-width: 510px) {
    display: none;
  }
`,ss=h(sn)`
  @media (max-width: 475px) {
    display: none;
  }
`,np=h(Rs)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,op=h.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,rp=({onUpdate:e})=>{const t=Pe(),o=Vn(),r=Es(),{activeConfigId:s,activeConfigName:a,configs:c,isPreview:d,renameConfig:p,duplicateConfig:l,deleteConfig:g,savePreviewConfig:m}=t||{},[b,x]=u.useState(!1),[y,f]=u.useState(!1),[L,E]=u.useState(""),S=()=>{a&&s&&(E(a),f(!0))},R=N=>{N&&N.stopPropagation(),!(p&&s&&L.trim()&&!p(s,L.trim()))&&f(!1)},I=N=>{N&&N.stopPropagation(),f(!1)},M=N=>{N.key==="Enter"?R():N.key==="Escape"&&f(!1)},W=N=>{N.stopPropagation(),l&&s&&l(s)},A=N=>{N.stopPropagation(),s&&a&&g&&window.confirm(`Are you sure you want to delete "${a}"?`)&&(g(s),(c&&c.length<=1||s)&&o("/new"))},$=()=>{t==null||t.setShowSettings(!(t!=null&&t.showSettings))},U=()=>{t==null||t.setShowSettings(!1),t==null||t.selectConfig(null),o("/new")},z=Wn(t),v=()=>{var N,O,H;!(t!=null&&t.results)||!z||t!=null&&t.isGenerating||t!=null&&t.isJscadConverting||(T("archive_single_downloaded",{has_injections:!!((N=t.injectionInput)!=null&&N.length),injections_count:((O=t.injectionInput)==null?void 0:O.length)||0,stored_configs_count:((H=t.configs)==null?void 0:H.length)||0,source:"header"}),ki(t.results,z,t.injectionInput,t.debug,t.stlPreview))},k=()=>{var N,O;!t||!z||(T("share_button_clicked",{has_injections:!!((N=t.injectionInput)!=null&&N.length),injections_count:((O=t.injectionInput)==null?void 0:O.length)||0,source:"header"}),x(!0))},D=()=>{t==null||t.setShowSideNav(!(t!=null&&t.showSideNav))},F=u.useMemo(()=>Yn("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935"),[]);return n.jsxs(n.Fragment,{children:[b&&n.jsx(wi,{config:z,injections:(t==null?void 0:t.injectionInput)||[],onClose:()=>x(!1),"data-testid":"share-dialog"}),n.jsxs(Ju,{children:[n.jsxs(qu,{children:[n.jsx(Qu,{onClick:D,"aria-label":t!=null&&t.showSideNav?"Hide navigation panel":"Show navigation panel","data-testid":"side-nav-toggle-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"side_navigation"})}),n.jsxs(Xu,{children:[n.jsx(np,{to:"/","aria-label":"Go to home page","data-testid":"logo-button",children:n.jsx(op,{src:"/ergogen.png",alt:"Ergogen logo"})}),n.jsxs(Zu,{children:["Ergogen",F.isCustom&&n.jsx($i,{versionInfo:F,"data-testid":"header-dev-chip"})]})]}),a&&n.jsxs(n.Fragment,{children:[n.jsx(ip,{children:"/"}),n.jsxs(sp,{"data-testid":"header-active-config-name",$isEditing:y,onClick:!y&&!d?S:void 0,children:[d&&n.jsx(cp,{"data-testid":"header-shared-icon",children:n.jsx("span",{className:"material-symbols-outlined",children:"link"})}),y?n.jsxs(n.Fragment,{children:[n.jsx(ap,{type:"text",value:L,onChange:N=>E(N.target.value),onBlur:R,onKeyDown:M,autoFocus:!0,"data-testid":"header-config-name-input","aria-label":"Edit configuration name"}),n.jsxs(Rn,{className:"header-actions-always-visible",children:[n.jsx($t,{onMouseDown:N=>{N.preventDefault()},onClick:R,"aria-label":"Confirm rename","data-testid":"header-confirm-rename-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"check"})}),n.jsx($t,{onMouseDown:N=>{N.preventDefault()},onClick:I,"aria-label":"Cancel rename","data-testid":"header-cancel-rename-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]})]}):d?n.jsxs(n.Fragment,{children:[n.jsx(as,{"data-testid":"header-config-name-text",children:a}),n.jsx(Rn,{className:"header-actions-always-visible",children:n.jsx($t,{onClick:N=>{N.stopPropagation(),m==null||m()},"aria-label":"Save preview configuration","data-testid":"header-save-preview-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"save"})})})]}):n.jsxs(n.Fragment,{children:[n.jsx(as,{title:"Click to rename","data-testid":"header-config-name-text",children:a}),n.jsxs(Rn,{className:"header-actions-hover",children:[n.jsx($t,{onClick:S,"aria-label":"Rename configuration","data-testid":"header-rename-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),n.jsx(is,{onClick:W,"aria-label":"Duplicate configuration","data-testid":"header-duplicate-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"content_copy"})}),n.jsx(is,{onClick:A,"aria-label":"Delete configuration","data-testid":"header-delete-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"delete"})})]})]})]})]})]}),n.jsxs(Yu,{children:[e&&n.jsx(Vu,{onClick:e,"data-testid":"header-update-chip"}),r.pathname==="/"&&n.jsxs(n.Fragment,{children:[n.jsxs(ep,{onClick:U,"aria-label":"Start new configuration","data-testid":"new-config-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"add_2"}),n.jsx(tp,{children:"New"})]}),n.jsx(ss,{onClick:v,disabled:(t==null?void 0:t.isGenerating)||(t==null?void 0:t.isJscadConverting),"aria-label":"Download archive of all generated files","data-testid":"header-download-outputs-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"archive"})}),n.jsx(ss,{onClick:k,disabled:!(t!=null&&t.configInput),"aria-label":"Share configuration","data-testid":"header-share-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"share"})})]}),r.pathname!=="/new"&&n.jsx(sn,{onClick:$,"aria-label":t!=null&&t.showSettings?"Hide settings panel":"Show settings panel","data-testid":"settings-button",children:n.jsx("span",{className:"material-symbols-outlined",children:t!=null&&t.showSettings?"keyboard_alt":"settings"})})]})]})]})},sp=h.div`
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
`,Rn=h.div`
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
`,$t=h.button`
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
`,is=h($t)`
  @media (max-width: 767px) {
    display: none;
  }
`,ip=h.span`
  color: ${i.colors.textDark};
  font-size: ${i.fontSizes.sm};
  font-weight: ${i.fontWeights.semiBold};
  user-select: none;
  @media (max-width: 639px) {
    display: none;
  }
`,as=h.span`
  font-size: ${i.fontSizes.bodySmall};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.text};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  user-select: none;
`,ap=h.input`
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
`,cp=h.div`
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
`,lp=Qt`
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(400%);
  }
`,dp=h.div`
  position: fixed;
  top: 45px;
  left: 0;
  right: 0;
  width: 100%;
  height: 3px;
  background-color: transparent;
  overflow: hidden;
  z-index: 1000;
`,up=h.div`
  height: 100%;
  width: 25%;
  background-color: ${i.colors.accent};
  animation: ${lp} 1.5s ease-in-out infinite;
`,pp=({visible:e,"data-testid":t})=>e?n.jsx(dp,{role:"progressbar","aria-label":"Loading","data-testid":t,children:n.jsx(up,{})}):null,Bt={info:{background:i.colors.info,text:i.colors.infoDark},warning:{background:i.colors.warning,text:i.colors.warningDark},error:{background:i.colors.error,text:i.colors.errorDark},success:{background:i.colors.success,text:i.colors.successDark}},xt=h.span.attrs({className:"material-symbols-outlined"})`
  font-size: ${i.fontSizes.iconLarge};
  margin-right: 1rem;
`,kt=h.div`
  display: flex;
  align-items: center;
  min-width: 0;
`,Ct=h.p`
  margin: 0;
  overflow-wrap: anywhere;

  /* A long message scrolls inside its banner, so the close button of every
     banner stays in view on a phone. */
  @media (max-width: 639px) {
    max-height: 8rem;
    overflow-y: auto;
  }
`,fp=h(Ct)`
  white-space: pre-line;
`,vt=h.div`
  flex-shrink: 0;
  padding: 1rem 1.5rem;
  border-radius: 4px;
  display: flex;
  align-items: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  color: ${({$type:e})=>Bt[e].text};
  background-color: ${({$type:e})=>Bt[e].background};
  border: 1px solid ${({$type:e})=>Bt[e].text};

  .material-symbols-outlined {
    color: ${({$type:e})=>Bt[e].text};
  }
`,hp=h.div`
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
`,_t=h.button`
  background: none;
  border: none;
  color: inherit;
  font-size: ${i.fontSizes.h3};
  cursor: pointer;
  padding: 0;
  line-height: 1;
  margin-left: auto;
  padding-left: 1rem;
`,mp=()=>{const e=Pe();if(!e)return null;const{error:t,deprecationWarning:o,skippedWarning:r,routingWarning:s,info:a,clearError:c,clearWarning:d,clearSkippedWarning:p,clearRoutingWarning:l,clearInfo:g}=e;return n.jsxs(hp,{"data-testid":"banners-container",children:[a&&n.jsxs(vt,{$type:"info","data-testid":"info-banner",children:[n.jsxs(kt,{children:[n.jsx(xt,{children:"info"}),n.jsx(Ct,{children:a})]}),n.jsx(_t,{onClick:g,"aria-label":"Close info message","data-testid":"close-info-banner",children:"×"})]}),o&&n.jsxs(vt,{$type:"warning","data-testid":"warning-banner",children:[n.jsxs(kt,{children:[n.jsx(xt,{children:"warning"}),n.jsx(Ct,{children:o})]}),n.jsx(_t,{onClick:d,"aria-label":"Close warning message","data-testid":"close-warning-banner",children:"×"})]}),r&&n.jsxs(vt,{$type:"warning","data-testid":"skipped-injections-banner",children:[n.jsxs(kt,{children:[n.jsx(xt,{children:"warning"}),n.jsx(Ct,{children:r})]}),n.jsx(_t,{onClick:p,"aria-label":"Close feature warning message","data-testid":"close-skipped-banner",children:"×"})]}),s&&n.jsxs(vt,{$type:"warning",role:"status",children:[n.jsxs(kt,{children:[n.jsx(xt,{children:"warning"}),n.jsx(fp,{children:s})]}),n.jsx(_t,{type:"button",onClick:l,"aria-label":"Close autorouting message",children:"×"})]}),t&&n.jsxs(vt,{$type:"error","data-testid":"error-banner",children:[n.jsxs(kt,{children:[n.jsx(xt,{children:"error"}),n.jsx(Ct,{children:t})]}),n.jsx(_t,{onClick:c,"aria-label":"Close error message","data-testid":"close-error-banner",children:"×"})]})]})},gp=()=>n.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",fill:"currentColor",className:"bi bi-discord",viewBox:"0 0 16 16",children:n.jsx("path",{d:"M13.545 2.907a13.2 13.2 0 0 0-3.257-1.011.05.05 0 0 0-.052.025c-.141.25-.297.577-.406.833a12.2 12.2 0 0 0-3.658 0 8 8 0 0 0-.412-.833.05.05 0 0 0-.052-.025c-1.125.194-2.22.534-3.257 1.011a.04.04 0 0 0-.021.018C.356 6.024-.213 9.047.066 12.032q.003.022.021.037a13.3 13.3 0 0 0 3.995 2.02.05.05 0 0 0 .056-.019q.463-.63.818-1.329a.05.05 0 0 0-.01-.059l-.018-.011a9 9 0 0 1-1.248-.595.05.05 0 0 1-.02-.066l.015-.019q.127-.095.248-.195a.05.05 0 0 1 .051-.007c2.619 1.196 5.454 1.196 8.041 0a.05.05 0 0 1 .053.007q.121.1.248.195a.05.05 0 0 1-.004.085 8 8 0 0 1-1.249.594.05.05 0 0 0-.03.03.05.05 0 0 0 .003.041c.24.465.515.909.817 1.329a.05.05 0 0 0 .056.019 13.2 13.2 0 0 0 4.001-2.02.05.05 0 0 0 .021-.037c.334-3.451-.559-6.449-2.366-9.106a.03.03 0 0 0-.02-.019m-8.198 7.307c-.789 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.45.73 1.438 1.613 0 .888-.637 1.612-1.438 1.612m5.316 0c-.788 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.451.73 1.438 1.613 0 .888-.631 1.612-1.438 1.612"})}),cs=({label:e,version:t,url:o,isCustom:r=!1,"data-testid":s,devBadgeTestId:a})=>{const c=()=>{window.open(o,"_blank","noopener,noreferrer")};return n.jsxs(bp,{onClick:c,$hasDevBadge:r,"aria-label":`View ${e==="Ergogen"?"Ergogen":`Ergogen ${e}`} ${t} on GitHub`,"data-testid":s,children:[n.jsx(ji,{}),n.jsxs(wp,{children:[n.jsx(yp,{children:e}),n.jsx(xp,{$isCustom:r,children:t})]}),r&&n.jsx(kp,{"data-testid":a,children:n.jsx(vp,{children:"DEV"})})]})},bp=h.button`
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
`,wp=h.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  line-height: 1.1;
  min-width: 0;
`,yp=h.span`
  font-size: 10px;
  font-weight: ${i.fontWeights.bold};
  color: ${i.colors.white};
  white-space: nowrap;
`,xp=h.span`
  font-size: 8px;
  color: ${e=>e.$isCustom?i.colors.accent:i.colors.textDark};
  white-space: nowrap;
`,kp=h.div`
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
`,vp=h.span`
  font-size: 8px;
  font-weight: ${i.fontWeights.bold};
  color: ${i.colors.accent};
  transform: rotate(-90deg);
  white-space: nowrap;
  line-height: 1;
`,_p=({isOpen:e,onClose:t,"data-testid":o})=>{const r=u.useRef(e),[s,a]=u.useState(e),[c,d]=u.useState(360),p=u.useRef(!1),l=u.useRef(0),g=u.useRef(360),m=Pe(),b=Vn(),x=en.version,{configs:y,activeConfigId:f,selectConfig:L,renameConfig:E,duplicateConfig:S,deleteConfig:R,setIsBulkDownloadOpen:I}=m||{},[M,W]=u.useState(""),[A,$]=u.useState(null),[U,z]=u.useState(""),v=u.useMemo(()=>{if(!y)return[];let P=y;if(M.trim()){const G=M.toLowerCase().split(/\s+/).filter(Boolean);G.length>0&&(P=y.filter(ne=>{const re=ne.name.toLowerCase();return G.some(Q=>re.includes(Q))}))}return[...P].sort((G,ne)=>{const re=G.updatedAt?new Date(G.updatedAt).getTime():0,Q=ne.updatedAt?new Date(ne.updatedAt).getTime():0;if(re!==Q)return Q-re;const de=G.createdAt?new Date(G.createdAt).getTime():0,fe=ne.createdAt?new Date(ne.createdAt).getTime():0;return de!==fe?fe-de:G.name.localeCompare(ne.name)})},[y,M]),k=()=>{L&&L(null),b("/new"),t()},D=()=>{T("bulk_download_dialog_opened",{stored_configs_count:(y==null?void 0:y.length)||0}),I&&I(!0),t()},F=P=>{L&&(L(P),b("/"),t())},N=(P,G)=>{$(P),z(G)},O=P=>{E&&U.trim()&&!E(P,U.trim())||$(null)},H=P=>{S&&S(P)},q=(P,G)=>{if(window.confirm(`Are you sure you want to delete "${G}"?`)&&R){R(P);const ne=f===P,re=y&&y.length<=1;(ne||re)&&(b("/new"),t())}};u.useEffect(()=>{const P=r.current;e&&!P?a(!0):!e&&P&&a(!1),e||($(null),p.current&&(p.current=!1,document.body.style.cursor="",document.body.style.userSelect="")),r.current=e},[e]),u.useEffect(()=>{if(!M.trim())return;const P=setTimeout(()=>{T("search_performed",{query_length:M.trim().length})},1e3);return()=>clearTimeout(P)},[M]),u.useEffect(()=>{const P=Q=>{if(!p.current)return;const de=Q.clientX-l.current,fe=g.current+de,Se=Math.min(600,window.innerWidth*.9),Ie=Math.max(360,Math.min(fe,Se));d(Ie)},G=()=>{p.current&&(p.current=!1,document.body.style.cursor="",document.body.style.userSelect="")},ne=Q=>{if(!p.current)return;Q.preventDefault();const fe=Q.touches[0].clientX-l.current,Se=g.current+fe,Ie=Math.min(600,window.innerWidth*.9),ve=Math.max(360,Math.min(Se,Ie));d(ve)},re=()=>{p.current&&(p.current=!1,document.body.style.cursor="",document.body.style.userSelect="")};return window.addEventListener("mousemove",P),window.addEventListener("mouseup",G),window.addEventListener("touchmove",ne,{passive:!1}),window.addEventListener("touchend",re),window.addEventListener("touchcancel",re),()=>{window.removeEventListener("mousemove",P),window.removeEventListener("mouseup",G),window.removeEventListener("touchmove",ne),window.removeEventListener("touchend",re),window.removeEventListener("touchcancel",re),p.current&&(p.current=!1,document.body.style.cursor="",document.body.style.userSelect="")}},[]);const Y=P=>{P.preventDefault(),P.stopPropagation(),p.current=!0,g.current=c,"touches"in P?l.current=P.touches[0].clientX:l.current=P.clientX,document.body.style.cursor="col-resize",document.body.style.userSelect="none"};u.useEffect(()=>{if(!e)return;const P=G=>{G.key==="Escape"&&t()};return window.addEventListener("keydown",P),()=>{window.removeEventListener("keydown",P)}},[e,t]);const J=u.useMemo(()=>Yn("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935"),[]);return u.useEffect(()=>(e?document.body.style.overflow="hidden":document.body.style.overflow="",()=>{document.body.style.overflow=""}),[e]),n.jsxs(n.Fragment,{children:[n.jsx(jp,{"data-testid":o,onClick:t,$isOpen:e,$isOpening:s}),n.jsxs($p,{"data-testid":o&&`${o}-panel`,$isOpen:e,$isOpening:s,$width:c,onClick:P=>P.stopPropagation(),children:[n.jsx(Yp,{onMouseDown:Y,onTouchStart:Y,"data-testid":o&&`${o}-resize-handle`}),n.jsxs(Cp,{children:[n.jsxs(Sp,{children:[n.jsx(Ep,{to:"/",onClick:t,"aria-label":"Go to home page","data-testid":"side-nav-logo-button",children:n.jsx(Rp,{src:"/ergogen.png",alt:"Ergogen logo"})}),n.jsxs(Pp,{onClick:t,children:["Ergogen",J.isCustom&&n.jsx($i,{versionInfo:J,"data-testid":"sidebar-dev-chip"})]})]}),n.jsx(Ip,{onClick:t,"data-testid":o&&`${o}-close`,"aria-label":"Close navigation panel",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),n.jsxs(Lp,{children:[n.jsxs(Ap,{children:[n.jsxs(Dp,{onClick:k,"aria-label":"New","data-testid":"side-nav-new-config-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"add"}),n.jsx("span",{children:"New"})]}),y&&y.length>0&&n.jsxs(zp,{onClick:D,"aria-label":"Download All","data-testid":"side-nav-download-all-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"download"}),n.jsx("span",{children:"Download All"})]})]}),n.jsxs(Np,{children:[n.jsx("span",{className:"material-symbols-outlined search-icon",children:"search"}),n.jsx(Op,{type:"text",placeholder:"Search configurations...",value:M,onChange:P=>W(P.target.value),"aria-label":"Search configurations"}),M&&n.jsx(Mp,{onClick:()=>W(""),children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),n.jsxs(Wp,{children:[n.jsx("span",{children:"Saved Configurations"}),n.jsx(Fp,{children:v.length})]}),n.jsxs(Up,{children:[v.map(P=>{const G=P.id===f,ne=A===P.id;return n.jsx(Bp,{$isActive:G,"data-testid":`config-item-${P.id}`,children:ne?n.jsxs(Kp,{onSubmit:re=>{re.preventDefault(),O(P.id)},children:[n.jsx(Hp,{type:"text",value:U,onChange:re=>z(re.target.value),autoFocus:!0,"aria-label":"Rename input"}),n.jsx(ls,{type:"submit","aria-label":"Save name",children:n.jsx("span",{className:"material-symbols-outlined",children:"check"})}),n.jsx(ls,{type:"button",onClick:()=>$(null),"aria-label":"Cancel rename",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}):n.jsxs(n.Fragment,{children:[n.jsxs(Tp,{onClick:()=>F(P.id),$isActive:G,title:P.name,children:[n.jsx("span",{className:"material-symbols-outlined",children:"description"}),n.jsx("span",{className:"config-title-text",children:P.name})]}),n.jsxs(Gp,{$isActive:G,children:[n.jsx(Pn,{onClick:()=>N(P.id,P.name),"aria-label":`Rename configuration ${P.name}`,children:n.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),n.jsx(Pn,{onClick:()=>H(P.id),"aria-label":`Duplicate configuration ${P.name}`,children:n.jsx("span",{className:"material-symbols-outlined",children:"content_copy"})}),n.jsx(Pn,{onClick:()=>q(P.id,P.name),"aria-label":`Delete configuration ${P.name}`,children:n.jsx("span",{className:"material-symbols-outlined",children:"delete"})})]})]})},P.id)}),v.length===0&&n.jsx(Vp,{children:"No configurations found"})]})]}),n.jsx(Jp,{children:n.jsxs(qp,{children:[n.jsxs(ds,{onClick:()=>{window.open("https://docs.ergogen.xyz/","_blank","noopener,noreferrer")},"aria-label":"Open documentation","data-testid":"side-nav-docs-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"description"}),n.jsx("span",{children:"Docs"})]}),n.jsx(ds,{onClick:()=>{window.open("https://discord.ergogen.xyz","_blank","noopener,noreferrer")},"aria-label":"Join the Discord community","data-testid":"side-nav-discord-button",children:n.jsx(gp,{})}),n.jsx(cs,{label:"Web UI",version:x,url:"https://github.com/ceoloide/ergogen-gui","data-testid":"side-nav-gui-version-button"}),n.jsx(cs,{label:"Ergogen",version:J.displayText,url:J.url,isCustom:J.isCustom,"data-testid":"side-nav-ergogen-version-button",devBadgeTestId:"side-nav-ergogen-dev-badge"})]})})]})]})},jp=h.div`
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
`,$p=h.div`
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
`,Cp=h.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1rem;
  height: 3em;
  flex-shrink: 0;
  position: relative;
  z-index: 10;
`,Sp=h.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1;
  min-width: 0;
`,Ep=h(Rs)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,Rp=h.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,Pp=h.div`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
  cursor: pointer;
  display: flex;
  align-items: center;
`,Ip=h.button`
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
`,Lp=h.div`
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
`,Ap=h.div`
  display: flex;
  gap: 10px;
  margin-bottom: 1rem;
  flex-shrink: 0;
`,Dp=h.button`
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
`,zp=h.button`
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
`,Np=h.div`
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
`,Op=h.input`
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
`,Mp=h.button`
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
`,Wp=h.div`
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
`,Fp=h.span`
  background-color: ${i.colors.border};
  color: ${i.colors.white};
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 10px;
  font-weight: ${i.fontWeights.semiBold};
`,Up=h.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow-y: auto;
  flex: 1;
`,Bp=h.div`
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
`,Tp=h.button`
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
`,Gp=h.div.attrs({className:"item-actions-hover"})`
  display: flex;
  gap: 4px;
  opacity: ${e=>e.$isActive?1:0};
  transition: opacity 0.15s ease-in-out;

  @media (max-width: 1023px) {
    opacity: 1;
  }
`,Pn=h.button`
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
`,Kp=h.form`
  display: flex;
  align-items: center;
  gap: 4px;
  width: 100%;
  height: 100%;
`,Hp=h.input`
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
`,ls=h.button`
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
`,Vp=h.div`
  text-align: center;
  color: ${i.colors.textDark};
  font-size: ${i.fontSizes.bodySmall};
  margin-top: 2rem;
  font-style: italic;
`,Jp=h.div`
  padding: 8px 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
`,qp=h.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  width: 100%;
`,ds=h.button`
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
`,Yp=h.div`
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
`,Ci=3e4,Xp=e=>{try{const t=JSON.parse(e);if(t&&typeof t=="object")return t}catch{try{const t=we.load(e);if(t&&typeof t=="object")return t}catch{return e}}return e},Zp=(e,t,o,r,s,a)=>new Promise((c,d)=>{if(s()){d(new Error("Aborted"));return}const p=qn();if(!p){d(new Error("Failed to create Ergogen worker"));return}r.add(p);let l=!1;const g=()=>{l||(l=!0,m(),d(new Error("Aborted")))},m=()=>{clearTimeout(b),a==null||a.removeEventListener("abort",g),p.terminate(),r.delete(p)};a==null||a.addEventListener("abort",g,{once:!0});const b=setTimeout(()=>{l||(l=!0,m(),d(new Error("Compilation timed out")))},Ci);p.onmessage=y=>{if(l)return;const f=y.data;f.type==="error"?(l=!0,m(),d(new Error(f.error))):f.type==="success"&&(l=!0,m(),c(f.results))},p.onerror=y=>{l||(l=!0,m(),d(y))};const x={type:"generate",inputConfig:Xp(e),injectionInput:t,requestId:`export-compile-${Date.now()}`,options:{debug:o}};p.postMessage(x)}),Qp=(e,t,o,r)=>new Promise(s=>{if(o()||!e.cases||Object.keys(e.cases).length===0){s(e);return}const a=Ls();if(!a){s(e);return}t.add(a);let c=!1;const d=()=>{c||(c=!0,p(),s(e))},p=()=>{clearTimeout(l),r==null||r.removeEventListener("abort",d),a.terminate(),t.delete(a)};r==null||r.addEventListener("abort",d,{once:!0});const l=setTimeout(()=>{c||(c=!0,p(),s(e))},Ci);a.onmessage=g=>{if(c)return;const m=g.data;m.type==="success"?(c=!0,p(),s(m.results)):m.type==="error"&&(c=!0,p(),s(e))},a.onerror=()=>{c||(c=!0,p(),s(e))},a.postMessage({type:"batch_jscad_to_stl",results:e,configVersion:0})}),ef=async(e,t,o,r,s)=>{const a=Qn(o),c={...t},d=[];for(const[p,l]of Object.entries(e)){if(s())break;const g=Object.values(c).find(b=>b.sourceName===p);if(g&&ri(g,e,a)==="fresh"||!ei(p,c,l))continue;const m=ni(p,Object.keys(e),c,{});try{const b=await r(l);if(b.pcb===l)continue;c[m]={sourceName:p,routedName:m,pcb:b.pcb,dsn:b.dsn,ses:b.ses,sourcePcb:l,settingsKey:a,status:b.status,unrouted:b.unrouted,stoppedBy:b.stoppedBy,durationMs:b.durationMs}}catch(b){if(s())break;if(b instanceof Re&&b.reason==="no_nets")continue;d.push({routedName:m,message:b instanceof Error?b.message:String(b)})}}return{entries:c,failures:d}},tf=async(e,t,o,r,s,a,c,d={})=>{var z,v;const p=new Jn,l=new Set,g=()=>{var k;return c()||((k=d.signal)==null?void 0:k.aborted)===!0};if(s){for(let k=0;k<e.length;k++){if(g())return;const D=e[k];a(k,e.length,D.name);const F=qr(l,D.name);p.file(`${F}.yaml`,D.config)}if(t&&t.length>0){if(g())return;Tn(p,t)}return g()?void 0:(a(e.length,e.length,"Creating ZIP..."),await Gn(p,"ergogen-config-all"),{succeededCount:e.length,failedCount:0})}const m=ci(t),b=e.map(k=>({configRecord:k,folderName:qr(l,k.name)})),x=new Set,y=new AbortController,f=()=>y.abort();(z=d.signal)==null||z.addEventListener("abort",f,{once:!0});const L=Gt(d.settings);let E,S=Promise.resolve();const R=k=>{const D=S.then(()=>{if(g())throw new Error("Aborted");return E??(E=Xs()),E.routePcb(k,{settings:L,signal:y.signal})});return S=D.catch(()=>{}),D},I=new Set;let M=0,W=0,A=0;const $=Math.min(4,navigator.hardwareConcurrency||2),U=async({configRecord:k,folderName:D})=>{var N,O;if(g())return;I.add(k.name),a(M,e.length,Array.from(I).join(", "));const F=p.folder(D);if(!F){I.delete(k.name),M++,a(M,e.length,Array.from(I).join(", "));return}try{const H=await Zp(k.config,m,o,x,g,y.signal);let q=H;if(r&&H.cases&&Object.keys(H.cases).length>0&&(q=await Qp(H,x,g,y.signal)),g())return;const Y=k.id!==void 0&&((N=d.existingRoutedByConfigId)==null?void 0:N[k.id])||{},{entries:J,failures:P}=d.autorouteUnrouted?await ef(q.pcbs??{},Y,L,R,g):{entries:Y,failures:[]};if(g())return;F.file("config.yaml",k.config);const G=F.folder("outputs");if(G){xi(G,k.config,oi(q,J).results??q,o,r);for(const{routedName:ne,message:re}of P)(O=G.folder("pcbs"))==null||O.file(`${ne}.error.txt`,`Autorouting failed: ${re}`)}t&&t.length>0&&Tn(F,t),W++}catch(H){if(g())return;A++,console.error(`Failed to compile config ${k.name}:`,H),F.file("config.yaml",k.config),F.file("error.txt",`Compilation failed: ${H instanceof Error?H.message:String(H)}`)}finally{I.delete(k.name),M++,g()||a(M,e.length,Array.from(I).join(", "))}};try{const k=[...b],D=[],F=async()=>{if(g()||k.length===0)return;const N=k.shift();await U(N),await F()};for(let N=0;N<Math.min($,k.length);N++)D.push(F());if(await Promise.all(D),g()){x.forEach(N=>N.terminate()),x.clear();return}return a(e.length,e.length,"Creating ZIP..."),await Gn(p,"ergogen-export-all"),{succeededCount:W,failedCount:A}}finally{f(),(v=d.signal)==null||v.removeEventListener("abort",f),x.forEach(k=>k.terminate()),x.clear()}},nf=({isOpen:e,configs:t,injections:o,debug:r=!1,stlPreview:s,onClose:a,autorouting:c=!1,isPreview:d=!1,activeConfigId:p,routedPcbs:l,autoroutingSettings:g,"data-testid":m})=>{const[b,x]=u.useState(new Set),[y,f]=u.useState(!0),[L,E]=u.useState(!1),[S,R]=u.useState(!1),[I,M]=u.useState(0),[W,A]=u.useState(""),$=u.useRef(!1),U=u.useRef(null),z=u.useRef(t);if(z.current=t,u.useEffect(()=>(e&&(x(new Set(z.current.map(O=>O.id))),R(!1),M(0),A(""),$.current=!1),()=>{var O;$.current=!0,(O=U.current)==null||O.abort()}),[e]),!e)return null;const v=O=>{x(O?new Set(t.map(H=>H.id)):new Set)},k=(O,H)=>{const q=new Set(b);H?q.add(O):q.delete(O),x(q)},D=async()=>{if(b.size===0)return;R(!0),M(0),A(""),$.current=!1;const O=new AbortController;U.current=O;const H=t.filter(q=>b.has(q.id));T("bulk_download_started",{selected_configs_count:b.size,only_configs:y});try{const q=c&&!y&&!d?await ii(H.map(({id:J})=>J)):void 0;if(O.signal.aborted)return;q&&p&&b.has(p)&&l&&(q[p]={...q[p],...l});const Y=await tf(H,o,r,s,y,(J,P,G)=>{O.signal.aborted||(M(J),A(G))},()=>$.current,{existingRoutedByConfigId:q,autorouteUnrouted:c&&L,settings:g,signal:O.signal});O.signal.aborted||(Y&&Y.succeededCount===0&&Y.failedCount>0?T("bulk_download_failed",{selected_configs_count:b.size,failed_configs_count:Y.failedCount,only_configs:y,failure_reason:"all_configs_failed"}):Y&&Y.failedCount>0?T("bulk_download_partial",{selected_configs_count:b.size,failed_configs_count:Y.failedCount,only_configs:y}):T("bulk_download_completed",{selected_configs_count:b.size,only_configs:y}))}catch(q){O.signal.aborted||(console.error("Error during bulk download:",q),T("bulk_download_failed",{selected_configs_count:b.size,only_configs:y,failure_reason:"export_threw",...q instanceof As?{error_code:q.code}:{}}))}finally{O.signal.aborted||a()}},F=()=>{var O;S&&!$.current&&T("bulk_download_cancelled",{selected_configs_count:b.size,completed_configs_count:I,only_configs:y}),$.current=!0,(O=U.current)==null||O.abort(),a()},N=b.size>0?I/b.size*100:0;return n.jsx(of,{"data-testid":m,children:n.jsxs(rf,{"data-testid":m&&`${m}-box`,children:[n.jsx(sf,{children:"Download Configurations"}),S?n.jsxs(n.Fragment,{children:[n.jsxs(hf,{children:[n.jsx(mf,{children:n.jsx(gf,{style:{width:`${N}%`}})}),n.jsxs(bf,{children:[n.jsx(wf,{children:W?W.includes(", ")?n.jsxs("div",{children:["Generating:",n.jsx(yf,{children:W.split(", ").map(O=>n.jsx("li",{children:O},O))})]}):n.jsxs(ys,{children:["Generating ",W]}):n.jsx(ys,{children:"Preparing..."})}),n.jsxs(xf,{children:[I," / ",b.size]})]})]}),n.jsx(ws,{children:n.jsx(kf,{onClick:F,size:"medium",children:"Cancel"})})]}):n.jsxs(n.Fragment,{children:[n.jsx(cf,{children:t.map(O=>{const H=b.has(O.id);return n.jsx(lf,{children:n.jsxs(Si,{htmlFor:`bulk-check-${O.id}`,children:[n.jsx(uf,{id:`bulk-check-${O.id}`,checked:H,onChange:q=>k(O.id,q.target.checked)}),n.jsx(pf,{$checked:H}),n.jsx(df,{children:O.name})]})},O.id)})}),n.jsxs(af,{children:[n.jsx(us,{onClick:()=>v(!0),children:"Select All"}),n.jsx(us,{onClick:()=>v(!1),children:"Deselect All"})]}),n.jsxs(ps,{children:[n.jsx(fs,{children:"Only download configs"}),n.jsxs(hs,{$checked:y,htmlFor:"only-configs-switch",children:[n.jsx(ms,{type:"checkbox",id:"only-configs-switch",checked:y,onChange:O=>f(O.target.checked)}),n.jsx(gs,{$checked:y}),n.jsx(bs,{$checked:y})]})]}),c&&!y&&n.jsxs(ps,{children:[n.jsx(fs,{id:"autoroute-pcbs-label",children:"Autoroute PCBs"}),n.jsxs(hs,{$checked:L,htmlFor:"autoroute-pcbs-switch",children:[n.jsx(ms,{type:"checkbox",role:"switch",id:"autoroute-pcbs-switch","aria-labelledby":"autoroute-pcbs-label",checked:L,onChange:O=>E(O.target.checked)}),n.jsx(gs,{$checked:L}),n.jsx(bs,{$checked:L})]})]}),!y&&n.jsxs(ff,{children:[n.jsx("span",{className:"material-symbols-outlined",children:"warning"}),n.jsxs("span",{children:["Warning: Exporting generated outputs for multiple configurations may take a long time depending on the number of selected configurations, their complexity, and CPU speed.",c&&L&&" Autorouting can take several minutes per board."]})]}),n.jsxs(ws,{children:[n.jsx(Ei,{onClick:F,size:"medium",children:"Cancel"}),n.jsxs(ge,{onClick:D,disabled:b.size===0,size:"medium",children:["Download (",b.size,")"]})]})]})]})})},of=h.div`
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
`,rf=h.div`
  background-color: ${i.colors.backgroundLight};
  border: 1px solid ${i.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,sf=h.h2`
  margin: 0 0 1rem 0;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.text};
`,af=h.div`
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 1.5rem;
`,us=h.button`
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
`,cf=h.div`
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
`,lf=h.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,df=h.span`
  color: ${i.colors.text};
  font-size: 13px;
  user-select: none;
`,Si=h.label`
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  width: 100%;
  padding: 4px 0;
`,uf=h.input.attrs({type:"checkbox"})`
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;
`,pf=h.div`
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

  ${Si}:hover & {
    border-color: ${i.colors.accent};
  }
`,ps=h.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  margin-bottom: 1rem;
`,fs=h.span`
  color: ${i.colors.text};
  font-size: ${i.fontSizes.base};
  user-select: none;
`,hs=h.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: pointer;
`,ms=h.input`
  opacity: 0;
  width: 0;
  height: 0;
`,gs=h.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?i.colors.accent:i.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,bs=h.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?"18px":"2px"};
  width: 16px;
  height: 16px;
  background-color: ${i.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,ff=h.div`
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
`,ws=h.div`
  display: flex;
  gap: 0.75rem;
  justify-content: flex-end;
  margin-top: auto;
`,hf=h.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 1.5rem;
`,mf=h.div`
  background-color: ${i.colors.border};
  height: 8px;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 8px;
  width: 100%;
`,gf=h.div`
  background-color: ${i.colors.accent};
  height: 100%;
  transition: width 0.15s ease-out;
`,bf=h.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
`,wf=h.div`
  color: ${i.colors.text};
  max-width: 80%;
`,ys=h.span`
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,yf=h.ul`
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
`,xf=h.span`
  color: ${i.colors.textDark};
  font-weight: ${i.fontWeights.semiBold};
`,Ei=h(ge)`
  background-color: ${i.colors.backgroundLighter};
  color: ${i.colors.textDark};

  &:hover {
    background-color: ${i.colors.buttonHover};
  }
`,kf=h(Ei)`
  width: 100%;
`;function vf(){return!!(window.location.hostname==="localhost"||window.location.hostname==="[::1]"||window.location.hostname.match(/^127(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}$/))}function _f(e,t,o){e.addEventListener("statechange",()=>{var r,s;e.state==="installed"&&(navigator.serviceWorker.controller?(console.log("[SW] New content is available. Will be used when all existing tabs are closed or you reload."),(r=o==null?void 0:o.onUpdate)==null||r.call(o,t)):(console.log("[SW] Content is cached for offline use."),(s=o==null?void 0:o.onSuccess)==null||s.call(o,t)))})}async function Ri(e,t){var o;try{const r=await navigator.serviceWorker.register(e);let s=null;const a=c=>{c===null||c===s||(s=c,_f(c,r,t))};r.addEventListener("updatefound",()=>a(r.installing)),r.waiting&&navigator.serviceWorker.controller?(o=t==null?void 0:t.onUpdate)==null||o.call(t,r):a(r.installing)}catch(r){console.error("[SW] Error during service worker registration:",r)}}async function jf(e,t){try{const o=await fetch(e,{headers:{"Service-Worker":"script"}}),r=o.headers.get("content-type");o.status===404||r!==null&&r.indexOf("javascript")===-1?(await(await navigator.serviceWorker.ready).unregister(),window.location.reload()):await Ri(e,t)}catch{console.log("[SW] No internet connection found. App is running in offline mode.")}}function $f(e){if(!("serviceWorker"in navigator)||new URL("/",window.location.href).origin!==window.location.origin)return;const o=()=>{const r="/service-worker.js";vf()?(jf(r,e),navigator.serviceWorker.ready.then(()=>{console.log("[SW] This web app is being served cache-first by a service worker. See https://cra.link/PWA for more details.")})):Ri(r,e)};document.readyState==="complete"?o():window.addEventListener("load",o,{once:!0})}const Cf=({report:e,onAccept:t,onCancel:o,"data-testid":r})=>n.jsx(Sf,{"data-testid":r,children:n.jsxs(Ef,{"data-testid":r&&`${r}-box`,children:[n.jsx(Rf,{children:"Version Compatibility Warning"}),n.jsx(Pf,{children:"The shared link was created under a different environment. You may experience compatibility issues."}),n.jsxs(If,{children:[e.guiWarning&&n.jsxs(In,{"data-testid":r&&`${r}-gui-warning`,children:[n.jsxs(Ln,{children:["GUI Version Mismatch",n.jsx(An,{"data-testid":"gui-mismatch-badge",children:"Mismatch"})]}),n.jsxs(Dn,{children:["The shared link was created with a newer version of the GUI (",n.jsxs("strong",{children:["v",e.guiWarning.shared]}),") than your current version (",n.jsxs("strong",{children:["v",e.guiWarning.current]}),"). Some interface options or features may not function as expected."]})]}),e.ergogenWarning&&n.jsxs(In,{"data-testid":r&&`${r}-ergogen-warning`,children:[n.jsxs(Ln,{children:["Ergogen Version Mismatch",n.jsx(An,{"data-testid":"ergogen-mismatch-badge",children:"Mismatch"})]}),n.jsxs(Dn,{children:["The shared link was created with a newer version of Ergogen (",n.jsx("strong",{children:e.ergogenWarning.shared}),") than your current version (",n.jsx("strong",{children:e.ergogenWarning.current}),"). Some features or syntax might not be supported."]})]}),e.customErgogenWarning&&n.jsxs(In,{"data-testid":r&&`${r}-custom-ergogen-warning`,children:[n.jsxs(Ln,{children:["Custom Ergogen Version Used",n.jsx(An,{"data-testid":"custom-version-badge",children:"Custom"})]}),n.jsxs(Dn,{children:["The shared link was created using a custom version of Ergogen:"," ",n.jsx("strong",{children:e.customErgogenWarning.shared}),".",n.jsx("br",{}),"You can investigate the repository used here:",n.jsx("br",{}),n.jsx(Lf,{href:e.customErgogenWarning.url,target:"_blank",rel:"noopener noreferrer","data-testid":r&&`${r}-custom-repo-link`,children:e.customErgogenWarning.label})]})]})]}),n.jsxs(Af,{children:[n.jsx(zf,{onClick:o,size:"medium","data-testid":r&&`${r}-cancel`,"aria-label":"Cancel configuration loading",children:"Cancel"}),n.jsx(Df,{onClick:t,size:"medium","data-testid":r&&`${r}-accept`,"aria-label":"Accept and load configuration",children:"Accept and Load"})]})]})}),Sf=h.div`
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
`,Ef=h.div`
  background-color: ${i.colors.backgroundLight};
  border: 1px solid ${i.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 550px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,Rf=h.h2`
  margin: 0 0 0.5rem 0;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.error};
`,Pf=h.p`
  margin: 0 0 1.5rem 0;
  font-size: ${i.fontSizes.base};
  color: ${i.colors.textDarker};
  line-height: 1.4;
`,If=h.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
`,In=h.div`
  background-color: ${i.colors.backgroundLighter};
  border-left: 4px solid ${i.colors.warningDark};
  padding: 1rem;
  border-radius: 4px;
`,Ln=h.div`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.bold};
  color: ${i.colors.warningDark};
  margin-bottom: 0.25rem;
`,An=h.span`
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
`,Dn=h.div`
  font-size: ${i.fontSizes.bodySmall};
  color: ${i.colors.textDark};
  line-height: 1.5;

  strong {
    color: ${i.colors.text};
  }
`,Lf=h.a`
  display: inline-block;
  margin-top: 0.5rem;
  color: ${i.colors.accent};
  text-decoration: underline;
  word-break: break-all;

  &:hover {
    color: ${i.colors.accentSecondary};
  }
`,Af=h.div`
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
`,Df=h(ge)`
  background-color: ${i.colors.accent};
  color: ${i.colors.white};

  &:hover {
    background-color: ${i.colors.accentDark};
  }
`,zf=h(ge)`
  background-color: ${i.colors.backgroundLighter};
  color: ${i.colors.textDark};

  &:hover {
    background-color: ${i.colors.buttonHover};
  }
`;let xs=null,ks=!1;const Nf=()=>{ks||(xs=gi(),ks=!0);const e=xs,t=[];let o=null;const r=e!=null&&e.success?e.config:null,[s,a]=u.useState(null);return u.useEffect(()=>{a(r)},[r]),e&&(e.success||(o=e.message,console.error("[App] Failed to load shared configuration from hash",{error:e.error,message:e.message,hashLength:window.location.hash.length})),window.history.replaceState(null,"",window.location.pathname+window.location.search)),n.jsx(Sc,{initialInjectionInput:t,hashError:o,children:n.jsx(Wf,{hasInitialSharedConfig:r!==null,pendingSharedConfig:s})})};function Of(){const[e,t]=u.useState(null),o=u.useRef(!1),r=new URLSearchParams(window.location.search).has("force_update");if(u.useEffect(()=>{$f({onUpdate:s=>{t(s)}})},[]),r)return()=>{console.log("[SW] Force-update triggered via ?force_update URL parameter."),window.location.reload()};if(e)return()=>{if(o.current)return;o.current=!0;let s;if("serviceWorker"in navigator){let c=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{c||(c=!0,s&&clearTimeout(s),window.location.reload())})}const a=e.waiting;a?(a.postMessage({type:"SKIP_WAITING"}),s=setTimeout(()=>{window.location.reload()},1e3)):window.location.reload()}}function Mf(){const[e,t]=u.useState(null),[o,r]=u.useState(!1),s=u.useRef(!1),[a,c]=u.useState(!1),d=new URLSearchParams(window.location.search).has("force_install");return u.useEffect(()=>{(()=>{const x=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(display-mode: standalone)").matches,y=window.navigator.standalone===!0;c(x||y)})();const m=x=>{x.preventDefault(),t(x),console.log("[PWA] beforeinstallprompt event fired and captured.")},b=()=>{console.log("[PWA] appinstalled event fired."),c(!0),s.current=!1,r(!1)};return window.addEventListener("beforeinstallprompt",m),window.addEventListener("appinstalled",b),()=>{window.removeEventListener("beforeinstallprompt",m),window.removeEventListener("appinstalled",b)}},[]),{onInstall:()=>{if(!s.current)if(T("pwa_install_click"),s.current=!0,r(!0),e){const g=e;Promise.resolve().then(()=>g.prompt()).then(()=>g.userChoice).then(m=>{m.outcome==="accepted"?(console.log("[PWA] User accepted the install prompt"),T("pwa_install_accepted"),c(!0)):(console.log("[PWA] User dismissed the install prompt"),T("pwa_install_dismissed"))}).catch(()=>{}).finally(()=>{s.current=!1,r(!1),t(null)})}else console.log("[PWA] Install prompt triggered (deferredPrompt is not available on this device/browser)"),alert('PWA installation is not supported by this browser or is restricted on this device. If you are on iOS/iPadOS, please open this site in Safari and select "Add to Home Screen" from the Share menu.'),s.current=!1,r(!1)},isAvailable:!!e||d,isInstalled:a,isInstalling:o}}const Wf=({hasInitialSharedConfig:e,pendingSharedConfig:t})=>{var W;const o=Pe(),r=o==null?void 0:o.configInput,s=Es(),a=Of(),c=Mf(),d=u.useRef(0);d.current=((W=o==null?void 0:o.configs)==null?void 0:W.length)||0,u.useEffect(()=>{T("page_view",{page_path:s.pathname,stored_configs_count:d.current})},[s.pathname]);const p=u.useRef(!1),[l,g]=u.useState(e),{currentConflict:m,processInjectionsWithConflictResolution:b,handleConflictResolution:x,handleConflictCancel:y}=nn({setInjectionInput:A=>o==null?void 0:o.setInjectionInput(A),setConfigInput:A=>o==null?void 0:o.loadPreview(A),generateNow:async(A,$,U)=>{o&&await o.generateNow(A,$,U)},getCurrentInjections:()=>(o==null?void 0:o.injectionInput)||[],onComplete:async(A,$)=>{localStorage.setItem("ergogen:injection",JSON.stringify($)),o==null||o.loadPreview(A)},setError:A=>o==null?void 0:o.setError(A)}),[f,L]=u.useState(null),E=(A,$)=>{const U=en.version,z=Xn("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935");let v=!0,k,D,F;if(A){const N=at(U),O=at(A);N&&O&&!zn(N,O)&&(v=!1,k={current:U,shared:A})}if($){if(na($)&&$!==z){v=!1;const H=Yn($);F={shared:$,url:H.url,label:H.label}}const N=hr(z)||Lt(),O=hr($);if(O){const H=at(N),q=at(O);H&&q&&!zn(H,q)&&(v=!1,D={current:N,shared:O})}}return{isCompatible:v,guiWarning:k,ergogenWarning:D,customErgogenWarning:F}},S=u.useCallback((A,$)=>{o&&($!==void 0&&$.length>0?b($,A).catch(U=>{console.error("[App] Error processing injections:",U),o.setError(`Failed to process injections: ${U instanceof Error?U.message:"Unknown error"}`)}):(o.loadPreview(A),o.generateNow(A,o.injectionInput,{pointsonly:!1})))},[o,b]),R=()=>{var A;f&&(T("shared_config_accepted",{has_injections:!!(f.injections&&f.injections.length>0),injections_count:((A=f.injections)==null?void 0:A.length)||0}),S(f.config,f.injections),L(null))},I=()=>{var A;f&&T("shared_config_declined",{has_injections:!!(f.injections&&f.injections.length>0),injections_count:((A=f.injections)==null?void 0:A.length)||0}),L(null)};u.useEffect(()=>{if(!o||!t||p.current)return;p.current=!0,g(!1);const A=E(t.guiVersion,t.ergogenVersion);A.isCompatible?S(t.config,t.injections):L({config:t.config,injections:t.injections,report:A})},[o,t,S]),u.useEffect(()=>{if(!o)return;const A=()=>{const $=gi();if($)if($.success){const U=$.config,z=E(U.guiVersion,U.ergogenVersion);z.isCompatible?S(U.config,U.injections):L({config:U.config,injections:U.injections,report:z}),window.history.replaceState(null,"",window.location.pathname+window.location.search)}else console.error("[App] Failed to load shared configuration from hash (hashchange)",{error:$.error,message:$.message,hashLength:window.location.hash.length}),o.setError($.message),window.history.replaceState(null,"",window.location.pathname+window.location.search)};return window.addEventListener("hashchange",A),()=>{window.removeEventListener("hashchange",A)}},[o,S]);const M=l||f!==null||m!==null;return n.jsxs(n.Fragment,{children:[f&&n.jsx(Cf,{report:f.report,onAccept:R,onCancel:I,"data-testid":"share-compatibility-dialog"}),m&&n.jsx(Zt,{injectionName:m.name,injectionType:m.type,onResolve:x,onCancel:y,"data-testid":"conflict-dialog"}),(o==null?void 0:o.isBulkDownloadOpen)&&n.jsx(nf,{isOpen:o.isBulkDownloadOpen,configs:o.configs,injections:o.injectionInput,debug:o.debug,stlPreview:o.stlPreview,autorouting:o.autorouting,isPreview:o.isPreview,activeConfigId:o.activeConfigId??void 0,routedPcbs:o.routedPcbs,autoroutingSettings:o.autoroutingSettings,onClose:()=>o.setIsBulkDownloadOpen(!1),"data-testid":"bulk-download-dialog"}),n.jsx(rp,{onUpdate:a}),n.jsx(pp,{visible:(o==null?void 0:o.isGenerating)??!1,"data-testid":"loading-bar"}),n.jsx(mp,{}),n.jsx(_p,{isOpen:(o==null?void 0:o.showSideNav)??!1,onClose:()=>o==null?void 0:o.setShowSideNav(!1),"data-testid":"side-navigation"}),n.jsx(Ff,{children:n.jsxs(Hi,{children:[n.jsx(pn,{path:"/",element:r?n.jsx(Gd,{pwaState:c}):M?null:n.jsx(fr,{to:{pathname:"/new",search:s.search},replace:!0})}),n.jsx(pn,{path:"/new",element:n.jsx(Ou,{})}),n.jsx(pn,{path:"*",element:n.jsx(fr,{to:"/",replace:!0})})]})}),(o==null?void 0:o.currentConflict)&&n.jsx(Zt,{injectionName:o.currentConflict.name,injectionType:o.currentConflict.type,onResolve:o.handleConflictResolution,onCancel:o.handleConflictCancel,"data-testid":"conflict-resolution-dialog"})]})},Ff=h.div`
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  overflow: auto;
`;let vs=!1;const Uf=e=>{vs||(e.editor.defineTheme("ergogen-theme",{base:"vs-dark",inherit:!0,rules:[],colors:{"editor.background":i.colors.backgroundLight}}),vs=!0)};Ms();const Bf=h.div`
  display: flex;
  flex-direction: column;
  color: ${i.colors.text};
  height: 100%;
  width: 100%;
  font-family: ${i.fonts.body};
`,Tf=Vi`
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
`;Ps.config({paths:{vs:"/monaco/vs"}});Ps.init().then(e=>{Uf(e);const t=document.getElementById("root");Ji.createRoot(t).render(n.jsx(Ss.StrictMode,{children:n.jsx(qi,{basename:("/".startsWith("."),"/"),children:n.jsxs(Bf,{children:[n.jsx(Tf,{}),n.jsx(Nf,{})]})})}))});export{Jt as a,i as t};
