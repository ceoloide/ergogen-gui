const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/PcbPreview-Cy_6lFtq.js","assets/vendor-DLktNde5.js","assets/StlPreview-BRlOGd83.js","assets/three-DZ4NTaZx.js","assets/js-yaml-DW8Bub87.js","assets/jszip-B5XPD7jb.js"])))=>i.map(i=>d[i]);
var hs=Object.defineProperty;var gs=(e,t,o)=>t in e?hs(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var Te=(e,t,o)=>gs(e,typeof t!="symbol"?t+"":t,o);import{f as vt,r as p,h as sr,i as ci,j as n,k as li,y as f,l as ms,m as bs,n as ar,o as ws,O as Jt,p as di,q as xs,t as ys,v as ui,w as pi,x as ks,z as vs,A as Kn,B as fi,L as hi,C as _s,D as ln,N as cr,E as js,G as gi,e as $s,H as Cs}from"./vendor-DLktNde5.js";import{j as we}from"./js-yaml-DW8Bub87.js";import{J as Hn}from"./jszip-B5XPD7jb.js";import{_ as mi}from"./three-DZ4NTaZx.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function o(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(i){if(i.ep)return;i.ep=!0;const a=o(i);fetch(i.href,a)}})();const Vn=()=>{if(typeof window>"u"||!("Worker"in window))return null;try{return new Worker(new URL("/assets/ergogen.worker-C0JB13y3.js",import.meta.url),{type:"module"})}catch(e){return console.error("Failed to create worker:",e),null}},bi=()=>{if(typeof window>"u"||!("Worker"in window))return null;try{return new Worker(new URL("/assets/jscad.worker-C8nLBdOi.js",import.meta.url),{type:"module"})}catch(e){return console.error("Failed to create JSCAD worker:",e),null}},Ss=()=>{if(typeof window>"u"||!("Worker"in window))return null;try{return new Worker(new URL("/assets/autorouter.worker-GjhIrXC0.js",import.meta.url),{type:"module"})}catch{return null}},Es="0.20.6",qt={version:Es},jt={GENERATION_WORKER_FAILED:{kind:"app",message:"The generation worker failed to load or threw an uncaught error.",fix:"Reload the page. If the error comes back, report it with this console output."},STL_WORKER_FAILED:{kind:"app",message:"The STL conversion worker failed to load or threw an uncaught error.",fix:"Reload the page. If the error comes back, turn off STL Preview in the settings and report the error with this console output."},STL_PREVIEW_FAILED:{kind:"app",message:"The 3D preview of a case failed to render.",fix:"Check that the browser has WebGL turned on. If the error comes back, turn off STL Preview in the settings and report the error with this console output."},CONFIG_INVALID:{kind:"config",message:"Ergogen could not generate the configuration.",fix:"Correct the configuration as the error under the editor says, then generate again."},INJECTION_INVALID:{kind:"config",message:"A custom footprint or template could not be loaded.",fix:"Correct or delete the custom footprint or template that the error names, then generate again."},UNCLASSIFIED:{kind:"app",message:"The app caught an error that has no diagnostic code.",fix:"Report the error with this console output, so that a maintainer can give it a code."}};class wi extends Error{constructor(o,r){super(jt[o].message,r);Te(this,"code");this.name="DiagnosticError",this.code=o}}const Is="https://github.com/ceoloide/ergogen-gui/blob/main/docs/diagnostics.md",Ps=".agents/skills/ergogen-gui-diagnostics/SKILL.md",Rs=e=>e.toLowerCase(),Ls=(e,t,o)=>{const r=jt[e],i=Rs(e);return[`${e}: ${r.message}`,...o===r.message?[]:[`Error: ${o}`],`Location: ${t}`,`Fix: ${r.fix}`,`Docs: ${Is}#${i}`,`Agents: ${Ps}#${i}`].join(`
`)},Jn=e=>{const t=`v${vt.version}`,o=vt.version,r=vt.repository,i=r.startsWith("github:")?r.replace("github:","https://github.com/"):r.replace(/^git\+/,"").replace(/\.git$/,"");if(!e)return{label:t,url:i,displayText:o,isCustom:!1,isHash:!1,isTag:!1};if(e.includes("@")){const y=e.split("@"),k=y[1]||e;return{label:e,url:e.startsWith("ergogen@")?`${i}/releases/tag/v${k}`:`https://www.npmjs.com/package/${y[0]}`,displayText:k,isCustom:!0,isHash:!1,isTag:!0}}const a=e.startsWith("github:")?e.slice(7):e,[c,l]=a.split("#"),h=c==="ergogen/ergogen",d=`https://github.com/${c}`;if(h){if(!l)return{label:"latest",url:d,displayText:o,isCustom:!1,isHash:!1,isTag:!1};if(/^v\d+\.\d+\.\d+$/.test(l))return{label:l,url:`${d}/releases/tag/${l}`,displayText:l.slice(1),isCustom:!1,isHash:!1,isTag:!0};const y=l.length===40&&/^[0-9a-fA-F]{40}$/.test(l),k=y?t:l,u=y?`${d}/commit/${l}`:`${d}/tree/${l}`;return{label:l,url:u,displayText:k,isCustom:!0,isHash:y,isTag:!y}}if(!l)return{label:a,url:d,displayText:o,isCustom:!0,isHash:!1,isTag:!1};const m=l.length===40&&/^[0-9a-fA-F]{40}$/.test(l),g=m?t:l,b=m?`${d}/commit/${l}`:`${d}/tree/${l}`;return{label:a,url:b,displayText:g,isCustom:!0,isHash:m,isTag:!m}},qn=e=>{if(e.includes("@")){const i=e.split("@"),a=i[1]||e,c=i[0];return`github:${c==="ergogen"?"ergogen/ergogen":c}#v${a}`}const t=e.startsWith("github:")?e.slice(7):e,[o,r]=t.split("#");return r?`github:${o}#${r}`:`github:${o}#v${vt.version}`},et=e=>{const o=e.replace(/^v/,"").match(/^(\d+)\.(\d+)\.(\d+)/);return o?[Number(o[1]),Number(o[2]),Number(o[3])]:null},Rn=(e,t)=>{for(let o=0;o<3;o++){if(e[o]>t[o])return!0;if(e[o]<t[o])return!1}return!0},lr=e=>{const t=e.match(/(?:^|#|@|v)(\d+\.\d+\.\d+)/);return t?t[1]:null},Ds=e=>{const t=e.startsWith("github:")?e.slice(7):e,[o]=t.split("#");return!e.startsWith("github:")&&!e.includes("/")?!1:o!=="ergogen/ergogen"},xi=()=>{if(typeof window>"u")return!1;const e=window.navigator;return typeof window.matchMedia=="function"&&window.matchMedia("(display-mode: standalone)").matches||e.standalone===!0},yi=e=>{if(typeof window>"u")return!0;if(window.__FORCE_ANALYTICS__===!0||e.startsWith("G-TEST"))return!1;const t=window.location.hostname;return!!(t==="localhost"||t==="127.0.0.1"||t==="[::1]"||t.endsWith(".localhost"))},zs=()=>{if(typeof document>"u"||!document.cookie)return;const e=document.cookie.split(";");for(const t of e){const o=t.indexOf("="),r=(o>-1?t.substring(0,o):t).trim();if(r.startsWith("_ga")){document.cookie=`${r}=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`;const a=window.location.hostname.split(".");for(;a.length>0;){const c=a.join(".");document.cookie=`${r}=; Path=/; Domain=.${c}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,document.cookie=`${r}=; Path=/; Domain=${c}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,a.shift()}}}},As=()=>{if(!(typeof indexedDB>"u"))try{indexedDB.deleteDatabase("workbox-background-sync")}catch{}},ki=()=>typeof window>"u"||!window.location?void 0:`${window.location.origin&&window.location.origin!=="null"?window.location.origin:`${window.location.protocol||"https:"}//${window.location.hostname||"localhost"}`}${window.location.pathname||"/"}`,Wt=()=>{if(typeof document>"u"||!document.referrer)return{};let e;try{e=new URL(document.referrer)}catch{return{}}return{page_referrer:e.origin===window.location.origin?`${e.origin}${e.pathname}`:document.referrer}},vi="ergogen:consent:sendUsageMetrics",Ns="ergogen:config:sendUsageMetrics",Os="ergogen:settings";let Bt;const dr=e=>{const t=localStorage.getItem(e);if(t!==null)try{const o=JSON.parse(t);return typeof o=="boolean"?o:void 0}catch{return}},Ms=()=>{const e=localStorage.getItem(Os);if(e!==null)try{const t=JSON.parse(e);return t&&typeof t=="object"&&typeof t.sendUsageMetrics=="boolean"?t.sendUsageMetrics:void 0}catch{return}},Yt=()=>{if(typeof window>"u")return!1;if(Bt!==void 0)return Bt;try{const e=dr(vi);if(e!==void 0)return e;if(dr(Ns)===!1||Ms()===!1)return!1}catch{return!1}return!xi()},Ws=e=>{try{localStorage.setItem(vi,JSON.stringify(e)),Bt=void 0}catch{Bt=e}};let ft=!1;const _i=()=>{var i;if(typeof window>"u")return;const e=Yt(),t="G-46F2L343EK",o=yi(t),r=document.getElementById("gtag-script");if(r||(ft=!1),e&&t&&!o){delete window["ga-disable-"+t];const a=window,c={send_page_view:!1,allow_google_signals:!1,allow_ad_personalization_signals:!1},l=()=>{var h;return(h=a.gtag)==null?void 0:h.call(a,"set",{page_location:ki(),...Wt()})};if(r)ft&&(l(),(i=a.gtag)==null||i.call(a,"config",t,{...c,...Wt()}),ft=!1);else{const h=document.createElement("script");h.async=!0,h.src=`https://www.googletagmanager.com/gtag/js?id=${t}`,h.id="gtag-script",document.head.appendChild(h);const d=a.dataLayer||[];a.dataLayer=d,a.gtag=function(){d.push(arguments)},a.gtag("js",new Date),l(),a.gtag("config",t,{...c,...Wt()}),ft=!1}Hs()}else window["ga-disable-"+t]=!0,r&&(ft=!0),zs(),As(),Vs()},Fs=new Set(["yaml","yml","json","zip","ekb"]),Us=e=>{const t=e.lastIndexOf("."),o=t>=0?e.slice(t+1).toLowerCase():"";return Fs.has(o)?o:"other"},Bs=new Set(["footprint","outline","template"]),ji=e=>Bs.has(e)?e:"other",Ts=100,Gs=/^at\s|^[^\s@]*@\S+:\d+:\d+$/,Ks=e=>{if(!e.stack)return;const t=String(e),r=(e.stack.startsWith(t)?e.stack.slice(t.length):e.stack).split(`
`).map(i=>i.trim()).filter(i=>Gs.test(i));return r.length>0?r.join(" ").slice(0,Ts):void 0},B=(e,t)=>{if(Yt()&&!yi("G-46F2L343EK")&&window.gtag){const r={page_location:ki(),...Wt()};window.gtag("set",r),window.gtag("event",e,{...r,gui_version:qt.version,ergogen_version:qn("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935"),is_pwa:xi(),...t})}},Tt=(e,t,o,r="UNCLASSIFIED")=>{const i=e instanceof Error?e.message:e,a=e instanceof wi?e.code:r;console.error(Ls(a,o,i)),B("exception",{description:`[${o}] ${a}`,fatal:t,error_stack:e instanceof Error?Ks(e):void 0,error_code:a,error_kind:jt[a].kind,error_location:o})};let Gt=!1;const $i=e=>{Tt(e.error||e.message,!1,"unhandled_error")},Ci=e=>{Tt(e.reason||"Unhandled Promise Rejection",!1,"unhandled_rejection")},Hs=()=>{typeof window>"u"||Gt||(window.addEventListener("error",$i),window.addEventListener("unhandledrejection",Ci),Gt=!0)},Vs=()=>{typeof window>"u"||Gt&&(window.removeEventListener("error",$i),window.removeEventListener("unhandledrejection",Ci),Gt=!1)};function Js(e){function t(d,m){return d>>>m|d<<32-m}const o=[],r=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],a=unescape(encodeURIComponent(e));for(let d=0;d<a.length;d++){const m=a.charCodeAt(d);o[d>>2]|=m<<24-d%4*8}const c=a.length;o[c>>2]|=128<<24-c%4*8;const l=(c+8>>6)+1;o[l*16-1]=c*8;for(let d=0;d<l;d++){const m=[];for(let R=0;R<16;R++)m[R]=o[d*16+R]||0;for(let R=16;R<64;R++){const P=t(m[R-15],7)^t(m[R-15],18)^m[R-15]>>>3,z=t(m[R-2],17)^t(m[R-2],19)^m[R-2]>>>10;m[R]=m[R-16]+P+m[R-7]+z|0}let g=r[0],b=r[1],y=r[2],k=r[3],u=r[4],L=r[5],_=r[6],j=r[7];for(let R=0;R<64;R++){const P=t(u,6)^t(u,11)^t(u,25),z=u&L^~u&_,I=j+P+z+i[R]+m[R]|0,S=t(g,2)^t(g,13)^t(g,22),D=g&b^g&y^b&y,M=S+D|0;j=_,_=L,L=u,u=k+I|0,k=y,y=b,b=g,g=I+M|0}r[0]=r[0]+g|0,r[1]=r[1]+b|0,r[2]=r[2]+y|0,r[3]=r[3]+k|0,r[4]=r[4]+u|0,r[5]=r[5]+L|0,r[6]=r[6]+_|0,r[7]=r[7]+j|0}let h="";for(let d=0;d<8;d++){const m=r[d];h+=(m>>>24&255).toString(16).padStart(2,"0"),h+=(m>>>16&255).toString(16).padStart(2,"0"),h+=(m>>>8&255).toString(16).padStart(2,"0"),h+=(m&255).toString(16).padStart(2,"0")}return h}function Ln(e,t){if(!e||typeof e!="object")return!1;const o=e;for(const r of t)if(o[r]===!0)return!0;for(const r of Object.keys(o))if(Ln(o[r],t))return!0;return!1}const dn=e=>Math.round((e+Number.EPSILON)*100)/100,ur=e=>{if(!e||typeof e!="object")return;const t=e.meta;if(!t||typeof t!="object")return;const o=t.zone;if(o){if(typeof o=="object"&&o!==null)return o.name;if(typeof o=="string")return o}};function qs(e,t,o,r){const i=we.load(e)||{},a=we.load(t)||{},c=i.outlines||{},l=Object.keys(c),h=l.filter(F=>!F.startsWith("_")).length,d=l.length,m=Object.keys(i.pcbs||{}).length,g=Object.keys(i.cases||{}).length,b=Ln(i.pcbs,["reversible","reverse"]),y=Ln(i.points,["mirror"]),k=i.meta||{},u=k.name??"no_name",L=k.author??"no_author",_=i.points||{},j=Object.keys(_.zones||{}).length,R=_.zones||{},z=Object.keys(R).filter(F=>{const K=R[F];return K&&typeof K=="object"&&("columns"in K||"rows"in K)}),I=z.length,S=I>0;let D="",M="",A="",x=0;const $=Object.keys(a);if(S){const F=[...z].sort(),K=[],W=[],q=[];for(const Q of F){const Y=R[Q],oe=Object.keys((Y==null?void 0:Y.columns)||{}),E=Object.keys((Y==null?void 0:Y.rows)||{}),V=(Y==null?void 0:Y.mirror)===!0||typeof(Y==null?void 0:Y.mirror)=="object"&&(Y==null?void 0:Y.mirror)!==null,te=_.mirror===!0||typeof _.mirror=="object"&&_.mirror!==null,se=V||te;let le=$.filter(ke=>{const Re=a[ke];if(ur(Re)!==Q)return!1;if(Re&&typeof Re=="object"){const Le=Re.meta;if(Le&&typeof Le=="object"&&Le.mirrored===!0)return!1}return!ke.startsWith("mirror_")}).length;se&&(le*=2),K.push(oe.length),W.push(E.length),q.push(le),x+=le}D=K.join(","),M=W.join(","),A=q.join(",")}const N=$.map(F=>{const K=a[F],W=ur(K),Q=(W?z.includes(W):!1)?"K":"A",Y=dn((K==null?void 0:K.x)??0),oe=dn((K==null?void 0:K.y)??0),E=dn((K==null?void 0:K.r)??0);return{name:F,type:Q,x:Y,y:oe,r:E}});N.sort((F,K)=>F.x!==K.x?F.x-K.x:F.y!==K.y?F.y-K.y:F.r!==K.r?F.r-K.r:F.name.localeCompare(K.name));const T=N.map(F=>`${F.type}${F.x.toString()};${F.y.toString()};${F.r.toString()}`).join("|"),O=`${u}|${L}|${T}`,ee=Js(O).substring(0,12),de=!y&&b?x*2:x;return{total_generation_time_ms:o,count_outlines:h,count_raw_outlines:d,count_pcbs:m,count_cases:g,is_reversible:b,is_mirrored:y,count_zones:j,matrix_zones:I,has_matrix:S,matrix_col_counts:D,matrix_row_counts:M,matrix_key_counts:A,matrix_keys:x,keyboard_keys:de,config_id:ee,previous_config_id:r}}const nt=e=>Array.isArray(e)&&e.length===3&&typeof e[0]=="string"&&typeof e[1]=="string"&&typeof e[2]=="string",Si=(e,t,o)=>!o||o.length===0?{hasConflict:!1}:o.some(i=>nt(i)&&i[0]===e&&i[1]===t)?{hasConflict:!0,conflictingName:t}:{hasConflict:!1},Ys=(e,t)=>{if(!t||t.length===0)return[];const o=[];for(const r of e){if(!nt(r))continue;const[i,a]=r,c=Si(i,a,t);c.hasConflict&&o.push({injection:r,conflict:c})}return o},Ei=(e,t,o)=>{if(!o||o.length===0)return t;const r=new Set(o.filter(c=>nt(c)&&c[0]===e).map(c=>c[1]));let i=1,a=`${t}_${i}`;for(;r.has(a);)i++,a=`${t}_${i}`;return a},un=(e,t,o)=>{const r=t?[...t]:[];for(const i of e){if(!nt(i)){console.warn("[mergeInjectionArraysWithResolution] Skipping invalid injection format:",i);continue}const[a,c,l]=i;if(!Si(a,c,r).hasConflict)r.push([a,c,l]);else{if(o==="skip")continue;if(o==="overwrite"){const d=r.findIndex(m=>nt(m)&&m[0]===a&&m[1]===c);d!==-1&&(r[d]=[a,c,l])}else if(o==="keep-both"){const d=Ei(a,c,r);r.push([a,d,l])}}}return r},Xt=e=>{const[t,o]=p.useState([]),r=t.length>0?t[0]:null,[i,a]=p.useState(null),[c,l]=p.useState(null),[h,d]=p.useState(null),m=p.useCallback(async(k,u,L=null,_)=>{var S,D,M;const j=_||e.getCurrentInjections();if(k.length===0){e.setInjectionInput(j),e.setConfigInput(u),await e.generateNow(u,j,{pointsonly:!1}),await((S=e.onComplete)==null?void 0:S.call(e,u,j));return}const R=k.filter(A=>nt(A)?!0:(console.warn("[useInjectionConflictResolution] Skipping invalid injection format:",A),!1));if(R.length===0){e.setInjectionInput(j),e.setConfigInput(u),await e.generateNow(u,j,{pointsonly:!1}),await((D=e.onComplete)==null?void 0:D.call(e,u,j));return}const P=Ys(R,j);if(P.length>0&&!L){const A=P.map(x=>({injection:x.injection,conflict:x.conflict}));B("conflict_encountered",{conflict_count:P.length}),o(A),a(R),l(u),d(j);return}const I=un(R,j,L||"skip");e.setInjectionInput(I),e.setConfigInput(u),await e.generateNow(u,I,{pointsonly:!1}),await((M=e.onComplete)==null?void 0:M.call(e,u,I))},[e]),g=p.useCallback(async(k,u)=>{var L,_;if(!(!i||!c||t.length===0))if(u){B("conflict_resolved",{strategy:k,apply_to_all:!0,remaining_count:t.length});const j=un(i,h||e.getCurrentInjections(),k);e.setInjectionInput(j),e.setConfigInput(c),await e.generateNow(c,j,{pointsonly:!1}),await((L=e.onComplete)==null?void 0:L.call(e,c,j)),o([]),a(null),l(null),d(null)}else{B("conflict_resolved",{strategy:k,apply_to_all:!1,remaining_count:t.length});const j=t[0],[R,P]=j.injection,z=j.injection,I=t.slice(1);o(I);let S=[...h||e.getCurrentInjections()],D=[...i||[]];if(k==="overwrite")S=S.filter(M=>!(M[0]===R&&M[1]===P));else if(k==="skip")D=D.filter(M=>!(M[0]===R&&M[1]===P&&M[2]===z[2]));else if(k==="keep-both"){const M=Ei(R,P,S),A=[R,M,z[2]];S=[...S,A],D=D.filter(x=>!(x[0]===R&&x[1]===P&&x[2]===z[2]))}if(d(S),a(D),I.length===0){const M=un(D,S,"skip");e.setInjectionInput(M),e.setConfigInput(c),await e.generateNow(c,M,{pointsonly:!1}),await((_=e.onComplete)==null?void 0:_.call(e,c,M)),a(null),l(null),d(null)}}},[i,c,h,t,e]),b=p.useCallback(()=>{var k;B("conflict_cancelled",{remaining_count:t.length}),o([]),a(null),l(null),d(null),(k=e.setError)==null||k.call(e,"Loading cancelled by user")},[e,t.length]);return{currentConflict:p.useMemo(()=>r?{name:r.injection[1],type:r.injection[0]}:null,[r]),processInjectionsWithConflictResolution:m,handleConflictResolution:g,handleConflictCancel:b}},Xs={templates:"4.3.0",outlines:"4.3.0"},St=()=>vt.version,pr=e=>{const t=e.split("-")[0].replace(/^v/,"").split(".");for(;t.length<3;)t.push("0");return t.length>3||!t.every(o=>/^\d+$/.test(o))?null:[Number(t[0]),Number(t[1]),Number(t[2])]},Zs=(e,t)=>{const o=pr(e),r=pr(t);if(!o||!r)return!1;const[i,a,c]=o,[l,h,d]=r;return i===l&&(a>h||a===h&&c>=d)},Qs=(e,t)=>{const o=et(t),r=et(Xs[e]);return o!==null&&r!==null?Rn(o,r):!1},ea=()=>({templates:"",outlines:""}),ge=e=>{if(typeof window<"u"&&window.location)try{const r=new URLSearchParams(window.location.search).get(`ff_${e}`);if(r==="true")return!0;if(r==="false")return!1}catch(o){console.warn("[FeatureFlags] Failed to check URL query parameters:",o)}const t=ea()[e];return t==="true"?!0:t==="false"?!1:Qs(e,St())},ta=50*1024*1024,na=10*1024*1024,pn=(e,t)=>{const o=`${t}/`;let r=e;return r.startsWith(o)&&(r=r.substring(o.length)),r=r.replace(/\.(js|svg)$/,""),r},oa=e=>{let t=e.file("config.yaml")||e.file("config.yml");if(!t){const o=e.file(/^config\.(yaml|yml)$/i);o&&o.length>0&&(t=o[0])}if(!t)throw new Error("The archive is missing a config.yaml file in the root directory.");return t},Dn=(e,t)=>{if(t&&e>ta)throw new Error(`File exceeds the maximum size limit of 50MB for archives (current size: ${(e/(1024*1024)).toFixed(1)}MB).`);if(!t&&e>na)throw new Error(`File exceeds the maximum size limit of 10MB for text files (current size: ${(e/(1024*1024)).toFixed(1)}MB).`)},Ii=(e,t,o)=>{const r=[];return e.forEach(i=>r.push(["footprint",i.name,i.content])),t.forEach(i=>r.push(["outline",i.name,i.content])),o.forEach(i=>r.push(["template",i.name,i.content])),r},ra=async e=>{let t;try{t=await Hn.loadAsync(e)}catch{throw new Error("The file appears to be corrupted. Please verify the file and try again.")}const r=await oa(t).async("string"),i=[],a=[];return t.forEach((c,l)=>{if(l.dir)return;const h=c.startsWith("outlines/")&&/\.(js|svg)$/.test(c);if(!(!h&&!c.endsWith(".js"))){if(c.startsWith("footprints/")){const d=l.async("string").then(m=>{const g=pn(c,"footprints");i.push({type:"footprint",name:g,content:m})});a.push(d)}else if(h&&ge("outlines")){const d=l.async("string").then(m=>{const g=pn(c,"outlines");i.push({type:"outline",name:g,content:m})});a.push(d)}else if(c.startsWith("templates/")&&ge("templates")){const d=l.async("string").then(m=>{const g=pn(c,"templates");i.push({type:"template",name:g,content:m})});a.push(d)}}}),await Promise.all(a),{config:r,injections:i}},ia=40,sa=3;class ce extends Error{constructor(t){super(t),this.name="RateLimitError"}}const aa=/^[A-Z][a-z]{2}, \d{2} [A-Z][a-z]{2} \d{4} \d{2}:\d{2}:\d{2} GMT$/,ca=e=>{const t=(e==null?void 0:e.trim())??"";let o;if(/^\d+$/.test(t))o=Number(t);else if(aa.test(t))o=Math.ceil((Date.parse(t)-Date.now())/1e3);else return null;return o>0?o:null},la=e=>{const[t,o]=e<60?[e,"second"]:e<3600?[Math.ceil(e/60),"minute"]:[Math.ceil(e/3600),"hour"];return`${t} ${o}${t===1?"":"s"}`},$t=(e,t)=>{const o=ca(t.headers.get("Retry-After")),r=o===null?"":` ${la(o)}`;return`Too many requests to ${e}. Please wait${r} and try again.`};class Ct extends Error{constructor(t){super(t),this.name="NotFoundError"}}const Pi=/^https?:\/\//i,da=/^[a-zA-Z0-9-]+\/[a-zA-Z0-9_.-]+$/,Zt=e=>{const t=e.trim();return da.test(t)?new URL(`https://github.com/${t}`):new URL(Pi.test(t)?t:`https://${t}`)};class ua{constructor(){Te(this,"providersByHostname",new Map);Te(this,"otherHostsProvider",null)}register(t,o=[]){o.length===0&&(this.otherHostsProvider=t);for(const r of o)this.providersByHostname.set(r,t)}resolveHostname(t){return this.providersByHostname.get(t)??null}resolve(t){let o;try{o=Zt(t).hostname}catch{return null}return this.resolveHostname(o)??(Pi.test(t.trim())?this.otherHostsProvider:null)}}const ot=new ua,pa=e=>{const t=[],o=e.split(`
`);let r={};for(const i of o){const a=i.trim();if(a.startsWith("[submodule"))r.path&&r.url&&t.push({path:r.path,url:r.url}),r={};else{const c=a.indexOf("=");if(c!==-1){const l=a.substring(0,c).trim(),h=a.substring(c+1).trim();l==="path"?r.path=h:l==="url"&&(r.url=h)}}}return r.path&&r.url&&t.push({path:r.path,url:r.url}),t},fr=e=>/^[A-Za-z0-9_.-]+$/.test(e)&&e!=="."&&e!=="..",Ri=e=>{if(e.length!==2)return null;const[t,o]=e,r=o.replace(/\.git$/,"");return!fr(t)||!fr(r)?null:{owner:t,repo:r}},fa=e=>e.startsWith("ssh://")||!e.includes("://")&&/^[^/]*:/.test(e),ha=/^ssh:\/\/[\w.-]+@([^/:]+)(?::\d+)?\/(.*)$/,ga=/^[\w.-]+@([^/:]+):(.*)$/,ma=(e,t)=>{const r=(t.startsWith("ssh://")?ha:ga).exec(t);if(!r)return null;const[,i,a]=r,c=Ri(a.replace(/\/$/,"").split("/"));if(!c)return null;const l=i.toLowerCase(),h=ot.resolveHostname(l);return h instanceof Et?{provider:h,host:void 0,...c}:e.host&&new URL(e.host).hostname===l?{...e,...c}:null},ba=(e,t)=>{if(fa(t))return ma(e,t);if(!t.startsWith("./")&&!t.startsWith("../")){const a=ot.resolve(t);if(!(a instanceof Et))return null;try{const{owner:c,repo:l,host:h}=a.parseUrl(t);return{provider:a,owner:c,repo:l,host:h}}catch{return null}}const o=[e.owner,e.repo];let r=t.endsWith("/")?t.slice(0,-1):t;for(;r.startsWith("./")||r.startsWith("../");)if(r.startsWith("./"))r=r.slice(2);else{if(o.pop()===void 0)return null;r=r.slice(3)}o.push(...r.split("/"));const i=Ri(o);return i&&{...e,...i}};class Et{async fetchConfig(t){const o=this.parseUrl(t),{owner:r,repo:i,branch:a,filePath:c,isRepoRoot:l}=o,h=o.host;console.log(`[GitHub] Starting fetch of ${r}/${i}`);const d=[],m=[],g=[],b=new Map,y=async(u,L,_,j,R)=>{try{const P=await this.fetchFileContent(r,i,".gitmodules",L,h),z=pa(P);for(const I of z)if(I.path.includes(_)||I.path.includes(j)&&ge("outlines")||I.path.includes(R)&&ge("templates")){const S=I.path.includes(j),D=I.path.includes(R),M=S?j:D?R:_,A=S?m:D?g:d,x=I.path.substring(I.path.indexOf(M)+M.length+1),$=ba({provider:this,owner:r,repo:i,host:h},I.url);if(!$){console.warn(`Skipped submodule ${I.path}: the app cannot read its URL`);continue}const N=F=>$.provider.fetchFootprintsFromDirectory($.owner,$.repo,"",F,S?[".js",".svg"]:[".js"],$.host),T=b.get(I.path);let O=[],J="the listing of its folder gives no pinned commit";if(T)try{O=await N(T),J=`no file loaded at its pinned commit ${T}`}catch(F){if(F instanceof ce)throw F;J=F instanceof Ct?`its repository has no commit ${T}`:`the read at its pinned commit ${T} failed with ${F}`}let ee="";if(O.length)ee=`at its pinned commit ${T}`;else for(const F of["main","master"])try{O=await N(F),ee=`from its branch ${F}, because ${J}`;break}catch(K){if(K instanceof ce)throw K;if(!(K instanceof Ct)||F==="master"){console.warn(`Failed to fetch submodule footprints of ${I.path}`);break}}ee&&console.log(`[GitHub] Read submodule ${I.path} ${ee}`);const de=O.map(F=>({name:x?`${x}/${F.name}`:F.name,content:F.content}));A.push(...de)}}catch(P){if(P instanceof ce)throw P}};if(!l){if(!c)throw new Error("Invalid URL. File path not specified.");const u=await this.fetchFileContent(r,i,c,a,h);Dn(u.length,!1);const L=c.split("/").pop()||"";if(!(L==="config.yaml"||L==="config.yml"))return{config:u,footprints:[],outlines:[],templates:[],configPath:L};const j=c.substring(0,c.lastIndexOf("/")),R=j?`${j}/footprints`:"footprints",P=j?`${j}/outlines`:"outlines",z=j?`${j}/templates`:"templates";try{const I=await this.fetchFootprintsFromDirectory(r,i,R,a,[".js"],h,b);d.push(...I)}catch(I){if(I instanceof ce)throw I}if(ge("outlines"))try{const I=await this.fetchFootprintsFromDirectory(r,i,P,a,[".js",".svg"],h,b);m.push(...I)}catch(I){if(I instanceof ce)throw I}if(ge("templates"))try{const I=await this.fetchFootprintsFromDirectory(r,i,z,a,[".js"],h,b);g.push(...I)}catch(I){if(I instanceof ce)throw I}return await y(j,a,R,P,z),{config:u,footprints:d,outlines:m,templates:g,configPath:L}}const k=async u=>{let L="",_="",j=!0;try{L=await this.fetchFileContent(r,i,"config.yaml",u,h),_=""}catch(I){if(I instanceof ce)throw I;try{L=await this.fetchFileContent(r,i,"config.yml",u,h),_=""}catch(S){if(S instanceof ce)throw S;try{L=await this.fetchFileContent(r,i,"ergogen/config.yaml",u,h),_="ergogen"}catch(D){if(D instanceof ce)throw D;try{L=await this.fetchFileContent(r,i,"ergogen/config.yml",u,h),_="ergogen"}catch(M){if(M instanceof ce)throw M;const{configYamls:A,anyYamls:x}=await this.bfsForYamlFiles(r,i,u,h);if(A.length>0){const $=A[0];L=await this.fetchFileContent(r,i,$,u,h),_=$.includes("/")?$.substring(0,$.lastIndexOf("/")):""}else if(x.length>0){const $=x[0];L=await this.fetchFileContent(r,i,$,u,h),_=$.includes("/")?$.substring(0,$.lastIndexOf("/")):"",j=!1}else throw new Error("No YAML configuration files found in repository")}}}}if(Dn(L.length,!1),!j)return{config:L,footprints:[],outlines:[],templates:[],configPath:_};const R=_?`${_}/footprints`:"footprints",P=_?`${_}/outlines`:"outlines",z=_?`${_}/templates`:"templates";try{const I=await this.fetchFootprintsFromDirectory(r,i,R,u,[".js"],h,b);d.push(...I)}catch(I){if(I instanceof ce)throw I}if(ge("outlines"))try{const I=await this.fetchFootprintsFromDirectory(r,i,P,u,[".js",".svg"],h,b);m.push(...I)}catch(I){if(I instanceof ce)throw I}if(ge("templates"))try{const I=await this.fetchFootprintsFromDirectory(r,i,z,u,[".js"],h,b);g.push(...I)}catch(I){if(I instanceof ce)throw I}return await y(_,u,R,P,z),{config:L,footprints:d,outlines:m,templates:g,configPath:_}};if(a!=="main")return await k(a);try{return await k("main")}catch(u){if(u instanceof ce)throw u;return await k("master")}}async fetchFootprintsFromDirectory(t,o,r,i,a,c,l){const h=[],d=async m=>{try{const g=await this.listDirectory(t,o,m,i,c);for(const b of g){const y=b.path.startsWith(m)?b.path:m?`${m}/${b.path}`:b.path;if(b.type==="file"){if(a.some(u=>b.name.endsWith(u)))try{const u=await this.fetchFileContent(t,o,y,i,c),L=r?y.slice(r.length+1).replace(/\.[^/.]+$/,""):y.replace(/\.[^/.]+$/,"");console.log(`[GitHub] Loaded footprint: ${L}`),h.push({name:L,content:u})}catch(u){if(u instanceof ce)throw u;const L=u;console.warn(`Failed to fetch file content: ${y}`,L.stack||L)}}else b.type==="dir"?await d(y):b.type==="submodule"&&(l==null||l.set(y,b.commit))}}catch(g){if(g instanceof ce||m===r)throw g}};return await d(r),h}async bfsForYamlFiles(t,o,r,i){const a=[],c=[],l=[{path:"",depth:0}],h=new Set;let d=0;for(;l.length>0&&d<ia;){const{path:m,depth:g}=l.shift();if(!h.has(m)){h.add(m);try{d++;const b=await this.listDirectory(t,o,m,r,i);for(const y of b)if(y.type==="file"){const k=y.name.toLowerCase();(k.endsWith(".yaml")||k.endsWith(".yml"))&&!k.startsWith(".")&&k.replace(/\.(yaml|yml)$/,"")!=="metadata"&&k.replace(/\.(yaml|yml)$/,"")!=="virtual_env"&&(y.name==="config.yaml"||y.name==="config.yml"?a.push(y.path):c.push(y.path))}else y.type==="dir"&&g<sa&&(y.name.startsWith(".")||l.push({path:y.path,depth:g+1}));if(a.length>0||c.length>0&&(l.length===0||l[0].depth>g))break}catch(b){if(b instanceof ce)throw b;continue}}}return{configYamls:a,anyYamls:c}}}const wa=(e,t)=>{var l,h,d,m;if(!e)return{isLimitExceeded:!1,error:null};if(t.includes("raw.githubusercontent.com"))return e.status===429?(console.warn("[GitHub] Raw content rate limit exceeded (429). Please wait 30 minutes and try again."),{isLimitExceeded:!0,error:"You've reached your hourly request allowance for loading content from GitHub. Please wait 30 minutes and try again."}):{isLimitExceeded:!1,error:null};const r=((l=e.headers)==null?void 0:l.get("X-RateLimit-Limit"))||"unknown",i=((h=e.headers)==null?void 0:h.get("X-RateLimit-Remaining"))||"unknown",a=((d=e.headers)==null?void 0:d.get("X-RateLimit-Used"))||"unknown",c=((m=e.headers)==null?void 0:m.get("X-RateLimit-Reset"))||"unknown";if(console.log(`[GitHub Rate Limit] Limit: ${r}, Remaining: ${i}, Used: ${a}, Reset: ${c}`),e.status===429)return{isLimitExceeded:!0,error:$t("api.github.com",e)};if(e.status===403&&i==="0")return console.warn("[GitHub] Rate limit exceeded. Please wait and try again in about an hour."),{isLimitExceeded:!0,error:"Cannot load from GitHub right now. You've used your hourly request allowance. Please wait about an hour and try again."};if(i!=="unknown"&&r!=="unknown"){const g=parseInt(r),b=parseInt(i),y=(g-b)/g*100;if(y>=80&&b>0)return console.warn(`[GitHub] Approaching rate limit: ${y.toFixed(1)}% used`),{isLimitExceeded:!1,error:"Loading from GitHub may become unavailable soon. You've used most of your hourly request allowance. This will reset within an hour."}}return{isLimitExceeded:!1,error:null}};class xa extends Et{constructor(){super(...arguments);Te(this,"rateLimitWarning",null)}parseUrl(o){let r="main",i;const a=Zt(o).pathname.split("/").filter(Boolean);if(a.length<2)throw new Error("Invalid GitHub URL. Must contain owner and repository.");const c=a[0];let l=a[1];const h=a.length===2||a.length===4&&a[2]==="tree";return h?a.length===4&&(r=a[3]):a[2]==="blob"||a[2]==="tree"?(r=a[3],i=a.slice(4).join("/")):i=a.slice(2).join("/"),l.endsWith(".git")&&(l=l.slice(0,-4)),{owner:c,repo:l,branch:r,filePath:i,isRepoRoot:h}}async fetchFileContent(o,r,i,a){const c=`https://raw.githubusercontent.com/${o}/${r}/${a}/${i}`,l=await fetch(c);if(this.checkRateLimits(l,c),!l.ok)throw new Error(`Failed to fetch file content from GitHub: ${l.status}`);return await l.text()}async listDirectory(o,r,i,a){const c=`https://api.github.com/repos/${o}/${r}/contents/${i}?ref=${a}`,l=await fetch(c);if(this.checkRateLimits(l,c),!l.ok){const m=`Failed to list directory from GitHub: ${l.status}`;throw l.status===404?new Ct(m):new Error(m)}const h=await l.json();let d=[];if(Array.isArray(h))d=h;else if(h&&typeof h=="object"&&"tree"in h&&Array.isArray(h.tree))d=h.tree;else throw new Error("Target path is not a directory");return d.map(m=>{const g=m.name||m.path.split("/").pop()||"";return m.type==="file"&&m.download_url===null?{name:g,path:m.path,type:"submodule",commit:m.sha}:{name:g,path:m.path,type:m.type==="tree"?"dir":m.type==="blob"?"file":m.type}})}checkRateLimits(o,r){const i=wa(o,r);if(i.error&&!this.rateLimitWarning&&(this.rateLimitWarning=i.error),i.isLimitExceeded)throw new ce(i.error||"Rate limit exceeded")}async fetchConfig(o){this.rateLimitWarning=null;const r=await super.fetchConfig(o);return this.rateLimitWarning&&(r.rateLimitWarning=this.rateLimitWarning),r}}ot.register(new xa,["github.com","www.github.com"]);const Li=async e=>{const t=ot.resolve(e);if(!t)throw new Error("Unsupported repository provider URL");return t.fetchConfig(e)};function Di(e){return e.get("github")||e.get("codeberg")||e.get("forgejo")||e.get("gitea")||null}const ya="Forgejo/Gitea requires a URL including the host (e.g., host/owner/repo)";function zi(e,t){const o=t.trim();if(o.includes("://")||o.includes("github.com")||o.includes("codeberg.org"))return{url:o};switch(e){case"github":return{url:`https://github.com/${o}`};case"codeberg":return{url:`https://codeberg.org/${o}`};case"forgejo":{const r=o.split("/");return r.length>=2&&r[0].includes(".")?{url:`https://${o}`}:{error:ya}}}}class ka extends Et{parseUrl(t){let o="main",r;const i=Zt(t).pathname.split("/").filter(Boolean);if(i.length<2)throw new Error("Invalid Codeberg URL. Must contain owner and repository name.");const a=i[0];let c=i[1];const l=i.length===2||i.length===5&&i[2]==="src"&&(i[3]==="branch"||i[3]==="commit");return l?i.length===5&&(o=i[4]):i.length>=5&&i[2]==="src"&&(i[3]==="branch"||i[3]==="commit")?(o=i[4],r=i.slice(5).join("/")):r=i.slice(2).join("/"),c.endsWith(".git")&&(c=c.slice(0,-4)),{owner:a,repo:c,branch:o,filePath:r,isRepoRoot:l}}async fetchFileContent(t,o,r,i){const a=`https://codeberg.org/api/v1/repos/${t}/${o}/raw/${r}?ref=${i}`,c=await fetch(a);if(c.status===429)throw new ce($t("codeberg.org",c));if(!c.ok)throw new Error(`Failed to fetch file content from Codeberg API: ${c.status}`);return await c.text()}async listDirectory(t,o,r,i){const a=r?`/${r}`:"",c=`https://codeberg.org/api/v1/repos/${t}/${o}/contents${a}?ref=${i}`,l=await fetch(c);if(l.status===429)throw new ce($t("codeberg.org",l));if(!l.ok){const d=`Failed to list directory from Codeberg API: ${l.status}`;throw l.status===404?new Ct(d):new Error(d)}const h=await l.json();if(!Array.isArray(h))throw new Error("Target path is not a directory");return h.map(d=>{const m=d.path||d.name;return d.type==="submodule"?{name:d.name,path:m,type:"submodule",commit:d.sha}:{name:d.name,path:m,type:d.type}})}}ot.register(new ka,["codeberg.org","www.codeberg.org"]);class va extends Et{parseUrl(t){let o="",r="",i="main",a,c=!0;const l=Zt(t),h=l.origin,d=l.pathname.split("/").filter(Boolean);if(d.length<2)throw new Error("Invalid Forgejo/Gitea URL. Must contain owner and repository name.");return o=d[0],r=d[1],c=d.length===2||d.length===5&&d[2]==="src"&&(d[3]==="branch"||d[3]==="commit"),c?d.length===5&&(i=d[4]):d.length>=5&&d[2]==="src"&&(d[3]==="branch"||d[3]==="commit")?(i=d[4],a=d.slice(5).join("/")):a=d.slice(2).join("/"),r.endsWith(".git")&&(r=r.slice(0,-4)),{owner:o,repo:r,branch:i,filePath:a,isRepoRoot:c,host:h}}async fetchFileContent(t,o,r,i,a){const c=`${a}/api/v1/repos/${t}/${o}/raw/${r}?ref=${i}`,l=await fetch(c);if(l.status===429)throw new ce($t(new URL(a).host,l));if(!l.ok)throw new Error(`Failed to fetch file content from Gitea/Forgejo API: ${l.status}`);return await l.text()}async listDirectory(t,o,r,i,a){const c=r?`/${r}`:"",l=`${a}/api/v1/repos/${t}/${o}/contents${c}?ref=${i}`,h=await fetch(l);if(h.status===429)throw new ce($t(new URL(a).host,h));if(!h.ok){const m=`Failed to list directory from Gitea/Forgejo API: ${h.status}`;throw h.status===404?new Ct(m):new Error(m)}const d=await h.json();if(!Array.isArray(d))throw new Error("Target path is not a directory");return d.map(m=>{const g=m.path||m.name;return m.type==="submodule"?{name:m.name,path:g,type:"submodule",commit:m.sha}:{name:m.name,path:g,type:m.type}})}}const _a=new va;ot.register(_a);const ja=({processInjectionsWithConflictResolution:e,setError:t,showAddressError:o})=>{const[r,i]=p.useState(!1),a=p.useRef(!1);return p.useEffect(()=>{const c=async()=>{const l=new URLSearchParams(window.location.search),h=l.get("github"),d=l.get("codeberg");let m=Di(l);if(m){if(d&&!d.includes("codeberg.org"))m=`https://codeberg.org/${d}`;else if(h&&!h.includes("github.com"))m=`https://github.com/${h}`;else if(!h&&!d){const g=zi("forgejo",m);if("error"in g){o(g.error);return}m=g.url}i(!0),console.log("[useConfigLoader] Loading from URL parameter:",m);try{const g=await Li(m);console.log("[useConfigLoader] Fetch result:",{configLength:g.config.length,footprintsCount:g.footprints.length,outlinesCount:g.outlines.length,configPath:g.configPath,rateLimitWarning:g.rateLimitWarning}),g.rateLimitWarning&&t(g.rateLimitWarning);const b=Ii(g.footprints,g.outlines,g.templates);await e(b,g.config)}catch(g){console.error("[useConfigLoader] Failed to load from remote repository:",g),o(`Failed to load from remote repository: ${g instanceof Error?g.message:String(g)}`)}finally{i(!1)}}};a.current||(a.current=!0,c())},[e,t,o]),{isLoading:r}},hr="background-preview-",$a=()=>({version:0,active:null,settledVersion:null,settledRequestKey:null}),Ca=e=>!e||!e.startsWith(hr)?null:e.slice(hr.length),Sa=(e,t,o,r)=>JSON.stringify([e,t,o,r]),Ea=(e,t,o)=>{var i;return o?(((i=e.active)==null?void 0:i.requestKey)??e.settledRequestKey)===t:!1},Ia=(e,t)=>{e.version+=1;const r={requestId:`${t.isManual?"ergogen-manual":"ergogen-generate"}-${e.version}-${t.now??Date.now()}`,version:e.version,targetConfigId:t.targetConfigId,requestKey:t.requestKey,isManual:t.isManual};return e.active=r,e.settledVersion=null,e.settledRequestKey=null,r},Pa=(e,t)=>{const o=Ca(t.requestId);if(o!==null)return{kind:"background-preview",configId:o};if(!e.active||t.requestId!==e.active.requestId)return{kind:"stale"};const r=e.active;return e.active=null,t.type==="error"?(e.settledVersion=null,e.settledRequestKey=null,{kind:"active-error",isManual:r.isManual}):t.type==="success"?(e.settledVersion=r.version,e.settledRequestKey=r.requestKey,{kind:"active-success",version:r.version,targetConfigId:r.targetConfigId,isManual:r.isManual}):(e.settledVersion=null,e.settledRequestKey=null,{kind:"active-unknown",isManual:r.isManual})},Ra=(e,t)=>e.active===null&&e.settledVersion!==null&&t===e.settledVersion,fn=e=>{e.active=null,e.settledVersion=null,e.settledRequestKey=null},gr=e=>{e.version+=1,e.active=null,e.settledVersion=null,e.settledRequestKey=null};class Ie extends Error{constructor(o,r){super(r);Te(this,"name","AutorouteFailure");Te(this,"reason");this.reason=o}}const La=2e4,Da='The autorouter reads only KiCad 8 boards. Please add "template: kicad8" to your PCB definition.',za=({name:e,message:t,code:o})=>e==="KicadPcbError"&&o==="kicad-version-unsupported"?new Ie("unsupported_board",Da):e==="UnsupportedBoardError"?new Ie("unsupported_board",t):e==="KicadPcbError"||e==="DsnParseError"||e==="ExtraRulesError"?new Ie("parse_error",t):new Ie("unknown",t),Aa=(e,t,o,r,i)=>new Promise((a,c)=>{const l=new AbortController,h={signal:l.signal},d=()=>{l.abort(),i()},m=b=>{d(),c(b)},g=()=>m(new Ie("worker_crash","The autorouter stopped unexpectedly."));e.addEventListener("message",b=>{const y=b.data;y.id===t.id&&(y.type==="progress"?r==null||r(y.progress):y.type==="success"?(d(),a(y.result)):m(za(y.error)))},h),e.addEventListener("error",g,h),e.addEventListener("messageerror",g,h);for(const b of o.cancel)b.addEventListener("abort",()=>m(b.reason),h);o.timeout.addEventListener("abort",()=>m(new Ie("timeout",`Routing did not finish within ${t.settings.timeLimitSeconds} seconds.`)),h);try{e.postMessage(t)}catch(b){m(b)}}),Na=({createWorker:e=Ss,watchdog:t=o=>AbortSignal.timeout(o)}={})=>{let o,r=1;return{routePcb:async(c,{settings:l,signal:h,onProgress:d})=>{if(o)throw new Ie("unknown","Another board is still being routed.");h==null||h.throwIfAborted();const m=e();if(!m)throw new Ie("unavailable","This browser cannot start the autorouter.");const g=new AbortController;o=g;let b=!1;const y=()=>{b||(b=!0,m.terminate(),o===g&&(o=void 0))},k=performance.now();try{return{...await Aa(m,{type:"route",id:r++,pcb:c,settings:l},{cancel:h?[h,g.signal]:[g.signal],timeout:t(l.timeLimitSeconds*1e3+La)},d,y),durationMs:performance.now()-k}}finally{y()}},dispose:()=>o==null?void 0:o.abort()}},Oa=20240108,Ai="_routed",Ma=e=>{const t=e.match(/\(version\s+"?(\d+)"?\s*\)/);return t?Number(t[1]):null},Ni=(e,t,o)=>{if(e.startsWith("_")||e.endsWith(Ai)||Object.hasOwn(t,e))return"none";const r=Ma(o);return r!==null&&r>=Oa?"eligible":"unsupported"},Wa=(e,t,o)=>Ni(e,t,o)==="eligible",Oi=(e,t)=>{if(!t(e))return e;let o=2;for(;t(`${e}_${o}`);)o++;return`${e}_${o}`},Fa=(e,t,o,r)=>{const i=[...Object.values(o),...Object.values(r)].find(a=>a.sourceName===e);return i?i.routedName:Oi(`${e}${Ai}`,a=>t.includes(a)||Object.hasOwn(o,a)||Object.hasOwn(r,a))},Ua=(e,t)=>{const o=Object.values(t);if(e===null||o.length===0)return{results:e,routedExposedNames:{}};const r=e.pcbs??{},i=new Set([...Object.keys(r),...o.map(d=>d.routedName)]),a={};for(const d of o){if(!Object.hasOwn(r,d.routedName)){a[d.routedName]=d.routedName;continue}const m=Oi(d.routedName,g=>i.has(g));i.add(m),a[d.routedName]=m}const c={};for(const[d,m]of Object.entries(r)){c[d]=m;for(const g of o)g.sourceName===d&&(c[a[g.routedName]]=g.pcb)}for(const d of o)Object.hasOwn(r,d.sourceName)||(c[a[d.routedName]]=d.pcb);const l={},h={};for(const d of o)l[d.sourceName]=d.dsn,h[d.sourceName]=d.ses;return{results:{...e,pcbs:c,pcbDsns:l,pcbSess:h},routedExposedNames:a}},Ba=(e,t,o)=>{const r=t==null?void 0:t[e.sourceName];return r===void 0?"orphaned":r===e.sourcePcb&&o===e.settingsKey?"fresh":"stale"},mr=e=>`${e} has no connections left to route.`,br=e=>e===1?"1 connection is still unrouted":`${e} connections are still unrouted`,Ta=(e,t)=>{const o=`Finish ${e.unrouted===1?"it":"them"} in KiCad.`;return e.stoppedBy==="time"?`Autorouting of ${e.sourceName} stopped after ${t} seconds and delivered the best partial result (${br(e.unrouted)}). ${o}`:`${e.routedName}.kicad_pcb is partially routed: ${br(e.unrouted)}. ${o}`},Ga={offline:"You appear to be offline, and the autorouter needs a connection the first time it runs.",reload:"If a new version of the app was released, reload the page and try again."},Ka=(e,t,o)=>{const r=o?` ${Ga[o]}`:"";return`Autorouting of ${e} failed: ${t.replace(/\.$/,"")}.${r} Your other outputs are unaffected.`},Pe={trackWidthMm:.15,clearanceMm:.2,viaDiameterMm:.56,viaDrillMm:.3,edgeClearanceMm:.2,holeClearanceMm:.2,minNeckWidthMm:.15,minTrackWidthMm:.1,minClearanceMm:.1,minViaDiameterMm:.25,minViaDrillMm:.15,extraRulesJson:"",maxPasses:200,timeLimitSeconds:300,seed:1},Ha=["trackWidthMm","clearanceMm","viaDiameterMm","viaDrillMm","edgeClearanceMm","holeClearanceMm","minNeckWidthMm","minTrackWidthMm","minClearanceMm","minViaDiameterMm","minViaDrillMm"],Va={maxPasses:{min:1,max:2e3},timeLimitSeconds:{min:10,max:1800},seed:{min:0,max:Number.MAX_SAFE_INTEGER}},tt=e=>Math.round(e*1e3),Mi=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),Ja=(e,t)=>typeof e=="number"&&Number.isFinite(tt(e))&&tt(e)>=1?e:Pe[t],hn=(e,t)=>{if(typeof e!="number"||!Number.isFinite(e))return Pe[t];const{min:o,max:r}=Va[t];return Math.min(r,Math.max(o,Math.round(e)))},gn=e=>{const t=Mi(e)?e:{},o=Object.fromEntries(Ha.map(r=>[r,Ja(t[r],r)]));return tt(o.viaDrillMm)>=tt(o.viaDiameterMm)&&(o.viaDiameterMm=Pe.viaDiameterMm,o.viaDrillMm=Pe.viaDrillMm),tt(o.minViaDrillMm)>=tt(o.minViaDiameterMm)&&(o.minViaDiameterMm=Pe.minViaDiameterMm,o.minViaDrillMm=Pe.minViaDrillMm),o.minNeckWidthMm=Math.min(o.minNeckWidthMm,o.trackWidthMm),{...o,extraRulesJson:typeof t.extraRulesJson=="string"?t.extraRulesJson:"",maxPasses:hn(t.maxPasses,"maxPasses"),timeLimitSeconds:hn(t.timeLimitSeconds,"timeLimitSeconds"),seed:hn(t.seed,"seed")}},qa=e=>{if(e.trim()==="")return{};let t;try{t=JSON.parse(e)}catch(o){return{error:`The advanced rules are not valid JSON: ${o instanceof Error?o.message:String(o)}`}}return Mi(t)?{rules:t}:{error:"The advanced rules must be a JSON object."}},Wi=e=>JSON.stringify(Object.fromEntries(Object.keys(Pe).map(t=>[t,e[t]]))),zn="ergogen:config",Kt="ergogen:multi-config",An="LOCAL_STORAGE_CONFIG",wr=5e3,Fi=e=>!e||!Array.isArray(e)?e:e.filter(t=>{if(!Array.isArray(t)||t.length!==3)return!0;const[o]=t;return!(o==="outline"&&!ge("outlines")||o==="template"&&!ge("templates"))}),Ya=e=>{if(!e||!Array.isArray(e))return null;const t=e.some(a=>Array.isArray(a)&&a[0]==="outline"),o=e.some(a=>Array.isArray(a)&&a[0]==="template"),r=t&&!ge("outlines"),i=o&&!ge("templates");if(r||i){const a=[];return r&&a.push("outlines"),i&&a.push("templates"),`Custom ${a.join(" and ")} were skipped because the respective feature flags are disabled in settings.`}return null},Xa=e=>{if(!e||typeof e!="object")return null;const t=e;if(!t.pcbs||typeof t.pcbs!="object")return null;const o=t.pcbs;for(const r of Object.values(o))if(r&&typeof r=="object"&&(!r.template||r.template==="kicad5")){const i=r.footprints;if(i&&typeof i=="object"){for(const a of Object.values(i))if(a&&typeof a=="object"&&typeof a.what=="string"&&a.what.startsWith("ceoloide"))return'KiCad 5 is deprecated. Please add "template: kicad8" to your PCB definitions to avoid errors when opening PCB files with KiCad 8 or newer.'}}return null},Za=(e,t)=>{if(e&&typeof e=="object"){const o=e;return o.points&&t?{...o,pcbs:void 0,cases:void 0}:o}return e},Nn=e=>{var t;return((t=e==null?void 0:e.getRealtimeConfigInput)==null?void 0:t.call(e))??(e==null?void 0:e.configInput)??""},xr="Legacy Config",Qa="Legacy Config (older)",mn=()=>({version:2,activeConfigId:null,configs:[]}),ec=(e,t)=>{if(!e)return{container:mn()};try{const o=JSON.parse(e);if(o&&typeof o.version=="number"){const r=(o.configs||[]).map(i=>({...i,createdAt:i.createdAt||t,updatedAt:i.updatedAt||t}));return{container:{...o,configs:r}}}}catch(o){return{container:mn(),readError:o}}return{container:mn()}},yr=e=>{if(e===null)return"";let t;try{t=JSON.parse(e)}catch{return e}return typeof t=="string"?t:e},bn=e=>e.trim()==="",tc=(e,t,o)=>{const{container:r,readError:i}=ec(e.multiConfig,t),a=yr(e.legacyConfig),c=yr(e.singleConfig),l=bn(c)?a:c;if(bn(l))return{container:r,stored:e,readError:i};const h=r.configs.some(u=>u.name===xr),d=u=>h&&r.configs.some(L=>L.config===u),m=new Set(r.configs.map(u=>u.name)),g=(u,L)=>{let _=u;for(let j=2;m.has(_);j++)_=`${u} ${j}`;return m.add(_),{id:o(),name:_,config:L,createdAt:t,updatedAt:t}},b=[{name:Qa,text:a===l?"":a},{name:xr,text:l}].filter(({text:u})=>!bn(u)&&!d(u)).map(({name:u,text:L})=>g(u,L)),y={...e,legacyConfig:null,singleConfig:null};if(b.length===0)return{container:r,stored:y,readError:i};const k={version:2,activeConfigId:h?r.activeConfigId:b[b.length-1].id,configs:[...r.configs,...b]};return{container:k,stored:{...y,multiConfig:JSON.stringify(k)},readError:i}},qe=(e,t)=>{if(typeof window>"u")return t;try{const o=localStorage.getItem(e);return o!==null?JSON.parse(o):t}catch{return t}},wn=()=>({debug:qe("ergogen:config:debug",!1),autoGen:qe("ergogen:config:autoGen",!0),autoGen3D:qe("ergogen:config:autoGen3D",!0),kicanvasPreview:qe("ergogen:config:kicanvasPreview",!0),stlPreview:qe("ergogen:config:stlPreview",!0),autorouting:qe("ergogen:config:autorouting",!1),sendUsageMetrics:Yt()}),Ui=p.createContext(null),Xe=()=>typeof window<"u"&&window.crypto&&window.crypto.randomUUID?window.crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,e=>{const t=Math.random()*16|0;return(e==="x"?t:t&3|8).toString(16)}),At=(e,t)=>{let o=0;for(const r of e){const i=r.name.match(t);if(i){const a=parseInt(i[1],10);!isNaN(a)&&a>o&&(o=a)}}return o+1},Ht="ergogen:deleted-config",nc=e=>{try{const t=localStorage.getItem(Ht),o={version:1,configs:[]};if(t){const i=JSON.parse(t);i&&Array.isArray(i.configs)&&(o.configs=i.configs,i.version!==void 0&&(o.version=i.version))}const r={...e,deletedAt:new Date().toISOString()};o.configs.push(r),localStorage.setItem(Ht,JSON.stringify(o))}catch(t){console.error("Failed to save deleted config to storage:",t)}},kr=()=>{try{const e=localStorage.getItem(Ht);if(!e)return;const t=JSON.parse(e);if(!t||!Array.isArray(t.configs))return;let o=t.configs;const r=Date.now(),i=90*24*60*60*1e3;o=o.filter(c=>{const l=new Date(c.deletedAt).getTime();return r-l<=i}),o.length>100&&(o.sort((c,l)=>{const h=new Date(c.updatedAt).getTime(),d=new Date(l.updatedAt).getTime();return h-d}),o=o.slice(o.length-100));const a={version:t.version||1,configs:o};localStorage.setItem(Ht,JSON.stringify(a))}catch(e){console.error("Failed to prune deleted configs:",e)}},vr=e=>{if(!e)return;let t="";if(typeof e=="string")t=e;else if(Array.isArray(e))t=e.join("");else return;return t=t.replace(/width="[^"]+"/,'width="284px"').replace(/height="[^"]+"/,'height="134px"'),t=t.replace(/<svg/,'<svg style="background-color: rgb(51,51,51);"'),t=t.replaceAll(/stroke="#000"/g,'stroke="#AAA"'),t=t.replaceAll(/stroke:#000/g,"stroke:#AAA"),t},be=(e,t,o=2)=>{if(typeof window>"u")return;const r={version:o,activeConfigId:t,configs:e};localStorage.setItem(Kt,JSON.stringify(r))},oc=()=>{if(typeof window>"u")return{version:2,activeConfigId:null,configs:[]};const e={multiConfig:localStorage.getItem(Kt),legacyConfig:localStorage.getItem(An),singleConfig:localStorage.getItem(zn)},t=tc(e,new Date().toISOString(),Xe);t.readError&&console.error("Failed to parse multi-config storage:",t.readError);const o=[[Kt,"multiConfig"],[An,"legacyConfig"],[zn,"singleConfig"]];for(const[r,i]of o){const a=t.stored[i];a!==e[i]&&(a===null?localStorage.removeItem(r):localStorage.setItem(r,a))}return t.container},rc=({initialInjectionInput:e,hashError:t,autorouterFactory:o=Na,children:r})=>{const[i]=p.useState(()=>{if(typeof window>"u")return!1;const w=localStorage.getItem(An),v=localStorage.getItem(zn);return!!(w||v)}),[a]=p.useState(()=>{if(typeof window>"u")return 2;const w=localStorage.getItem(Kt);if(w)try{const v=JSON.parse(w);if(v&&typeof v.version=="number")return v.version}catch(v){console.warn("Failed to parse loaded version:",v)}return 1}),[c]=p.useState(()=>oc()),[l,h]=p.useState(()=>c.configs),[d,m]=p.useState(()=>c.activeConfigId),[g,b]=p.useState(!1),[y,k]=p.useState(null),[u,L]=p.useState(()=>{if(c.activeConfigId){const w=c.configs.find(v=>v.id===c.activeConfigId);return w?w.config:""}return""}),_=p.useRef(l),j=p.useRef(d),R=p.useRef(g),P=p.useRef(y),z=p.useRef(u);p.useEffect(()=>{_.current=l},[l]),p.useEffect(()=>{j.current=d},[d]),p.useEffect(()=>{R.current=g},[g]),p.useEffect(()=>{P.current=y},[y]),p.useEffect(()=>{z.current=u},[u]);const I=p.useRef(u);p.useEffect(()=>{I.current=u},[u]);const S=p.useCallback(w=>{I.current=w},[]),D=p.useCallback(()=>I.current,[]),M=p.useRef(void 0),A=p.useRef(null),x=p.useRef(null),$=p.useCallback(()=>{x.current&&(clearTimeout(x.current.timeoutId),x.current=null)},[]),N=p.useCallback(()=>{const w=x.current;w&&($(),B(w.name,w.payload))},[$]),T=p.useCallback(()=>{if(N(),A.current){const{timeoutId:w,payload:v,configId:C}=A.current;clearTimeout(w),B("keyboard_generated",v),M.current=C,A.current=null}},[N]),O=p.useCallback(()=>{M.current=void 0,N(),A.current&&(clearTimeout(A.current.timeoutId),A.current=null)},[N]),[J,ee]=sr("ergogen:injection",e),[de,F]=p.useState(null),[K,W]=p.useState(null),[q,Q]=p.useState(null),[Y,oe]=p.useState(null),[E,V]=p.useState(null),te=p.useRef(E);te.current=E;const[se,ne]=p.useState(0),le=p.useRef($a()),[ke,Re]=p.useState({}),_e=p.useRef(ke),[Le,It]=p.useState({}),xe=p.useRef(Le),[tn,nn]=p.useState({}),Pt=p.useRef(null),rt=p.useRef([]),Ke=p.useRef(new Map),Rt=p.useRef(!1),it=p.useRef(0),He=p.useCallback(()=>{it.current+=1,rt.current=[],Rt.current=!1;for(const w of Ke.current.values())w.abort();Ke.current.clear(),_e.current={},Re({}),xe.current={},It({}),nn({})},[]),je=p.useCallback(()=>{gr(le.current),V(null),fe(!1),ve(!1),He()},[He]),[ae,Qn]=sr("ergogen:settings",wn()),De=(ae==null?void 0:ae.debug)??!1,Ce=(ae==null?void 0:ae.autoGen)??!0,Se=(ae==null?void 0:ae.autoGen3D)??!0,st=(ae==null?void 0:ae.kicanvasPreview)??!0,Me=(ae==null?void 0:ae.stlPreview)??!0,eo=p.useRef(Me);eo.current=Me;const[ze,as]=p.useState(Yt),Ae=p.useRef(ae);Ae.current=ae;const to=p.useRef(Ce);to.current=Ce;const on=p.useRef(ze);on.current=ze;const ue=p.useCallback(w=>{const v=Ae.current||wn(),C=w(v);Ae.current=C,Qn(C)},[Qn]),no=p.useCallback(w=>{ue(v=>{const C=typeof w=="function"?w(v.debug):w;return{...v,debug:C}})},[ue]),oo=p.useCallback(w=>{ue(v=>{const C=typeof w=="function"?w(v.autoGen):w;return{...v,autoGen:C}})},[ue]),ro=p.useCallback(w=>{ue(v=>{const C=typeof w=="function"?w(v.autoGen3D):w;return{...v,autoGen3D:C}})},[ue]),io=p.useCallback(w=>{ue(v=>{const C=typeof w=="function"?w(v.kicanvasPreview):w;return{...v,kicanvasPreview:C}})},[ue]),so=p.useCallback(w=>{ue(v=>{const C=typeof w=="function"?w(v.stlPreview):w;return{...v,stlPreview:C}})},[ue]),at=(ae==null?void 0:ae.autorouting)??!1,ao=ae==null?void 0:ae.autoroutingSettings,co=p.useMemo(()=>gn(ao),[ao]),lo=p.useCallback(w=>{const v=Ae.current||wn(),C=typeof w=="function"?w(v.autorouting??!1):w;ue(U=>({...U,autorouting:C})),C||He()},[ue,He]),uo=p.useCallback(w=>{ue(v=>({...v,autoroutingSettings:gn(w)}))},[ue]),po=p.useCallback(()=>{ue(w=>({...w,autoroutingSettings:{...Pe}}))},[ue]),We=p.useCallback((w,v)=>{nn(C=>{if(v!==null)return{...C,[w]:v};if(!Object.hasOwn(C,w))return C;const{[w]:U,...X}=C;return X})},[]),rn=p.useCallback((w,v)=>{const C=xe.current[w];C&&(xe.current={...xe.current,[w]:{...C,...v}},It(xe.current))},[]),ct=p.useCallback(w=>{if(!Object.hasOwn(xe.current,w))return;const{[w]:v,...C}=xe.current;xe.current=C,It(C)},[]),fo=p.useCallback(async(w,v)=>{const{sourceName:C,routedName:U}=w,X=new AbortController;Ke.current.set(U,X),rn(U,{state:"routing"});const H=()=>v===it.current&&!X.signal.aborted;try{Pt.current??(Pt.current=o());const G=await Pt.current.routePcb(w.sourcePcb,{settings:w.settings,signal:X.signal,onProgress:({netsRouted:pe,netsTotal:Z})=>{const re=xe.current[U];H()&&((re==null?void 0:re.netsRouted)!==pe||(re==null?void 0:re.netsTotal)!==Z)&&rn(U,{netsRouted:pe,netsTotal:Z})}});if(!H())return;if(ct(U),G.pcb===w.sourcePcb){We(C,mr(C));return}const ie={sourceName:C,routedName:U,pcb:G.pcb,dsn:G.dsn,ses:G.ses,sourcePcb:w.sourcePcb,settingsKey:w.settingsKey,status:G.status,unrouted:G.unrouted,stoppedBy:G.stoppedBy,durationMs:G.durationMs};_e.current={..._e.current,[U]:ie},Re(_e.current),B("autorouting_completed",{duration_ms:Math.round(G.durationMs),status:G.status,nets_total:G.netsTotal,unrouted:G.unrouted,stopped_by:G.stoppedBy}),We(C,G.status==="partial"?Ta(ie,w.settings.timeLimitSeconds):null)}catch(G){if(!H())return;ct(U);const ie=G instanceof Ie?G.reason:"unknown";if(B("autorouting_failed",{reason:ie}),ie==="no_nets"){We(C,mr(C));return}const pe=G instanceof Error?G.message:String(G),re=typeof navigator<"u"&&navigator.onLine===!1?"offline":"reload";We(C,Ka(C,pe,ie==="worker_crash"?re:void 0))}finally{Ke.current.get(U)===X&&Ke.current.delete(U)}},[o,rn,ct,We]),ho=p.useCallback(async()=>{if(Rt.current)return;Rt.current=!0;const w=it.current;for(;w===it.current;){const v=rt.current.shift();if(v===void 0)break;const C=xe.current[v];C&&await fo(C,w)}w===it.current&&(Rt.current=!1)},[fo]),go=p.useCallback(w=>{var G,ie,pe;if(!(((G=Ae.current)==null?void 0:G.autorouting)??!1))return;const v=(ie=te.current)==null?void 0:ie.pcbs,C=v==null?void 0:v[w];if(typeof C!="string"||!Wa(w,_e.current,C))return;const U=xe.current;if(Object.values(U).some(Z=>Z.sourceName===w))return;const X=gn((pe=Ae.current)==null?void 0:pe.autoroutingSettings),H=Fa(w,Object.keys(v??{}),_e.current,U);We(w,null),xe.current={...U,[H]:{sourceName:w,routedName:H,sourcePcb:C,settings:X,settingsKey:Wi(X),state:"queued"}},It(xe.current),rt.current.push(H),ho()},[ho,We]),mo=p.useCallback(w=>{var v,C;(((v=Ae.current)==null?void 0:v.autorouting)??!1)&&(rt.current=rt.current.filter(U=>U!==w),(C=Ke.current.get(w))==null||C.abort(),ct(w))},[ct]),bo=p.useCallback(w=>{var U;if(!(((U=Ae.current)==null?void 0:U.autorouting)??!1)||!Object.hasOwn(_e.current,w))return;const{[w]:v,...C}=_e.current;_e.current=C,Re(C)},[]),wo=p.useCallback(()=>nn({}),[]),{results:xo,routedExposedNames:yo}=p.useMemo(()=>Ua(E,ke),[E,ke]),ko=Object.keys(Le).length>0,vo=Object.values(tn).join(`
`)||null,lt=p.useCallback((w,v,C)=>{if($(),C||!to.current){B(w,v);return}const U=setTimeout(()=>{x.current=null,B(w,v)},wr);x.current={name:w,payload:v,timeoutId:U}},[$]),_o=p.useCallback(w=>{const v=typeof w=="function"?w(on.current):w;on.current=v,Ws(v),as(v),ue(C=>({...C,sendUsageMetrics:v}))},[ue]);p.useEffect(()=>{_i()},[ze]);const[Ne,jo]=p.useState(!1),[$o,cs]=p.useState(!1),[Co,So]=p.useState(!1),[Eo,Io]=p.useState(!0),[Po,Ro]=p.useState(!0),[Lo,fe]=p.useState(!1),[Do,dt]=p.useState(!1),ye=p.useRef(null),Fe=p.useRef(null),[zo,ve]=p.useState(!1),Ao=p.useRef(!0),sn=p.useRef(null);p.useEffect(()=>{kr()},[]),p.useEffect(()=>{t&&F(t)},[t]);const an=p.useRef(null),ls=p.useCallback(w=>{an.current=w,F(w)},[]),No=p.useCallback(()=>{an.current=null,F(null)},[]),Oo=p.useCallback(()=>W(null),[]),Mo=p.useCallback(()=>Q(null),[]),Wo=p.useCallback(()=>oe(null),[]),Fo=p.useCallback(w=>{var U,X,H,G,ie,pe;const v=w.data,C=Pa(le.current,v);if(C.kind==="background-preview"){const Z=C.configId;if(v.type==="success"&&v.results){const re=v.results,Be=((X=(U=re.outlines)==null?void 0:U.preview)==null?void 0:X.svg)||((H=re.demo)==null?void 0:H.svg),ut=vr(Be);ut&&h(zt=>{const pt=zt.map(he=>he.id===Z?{...he,previewSvg:ut}:he);return be(pt,j.current,2),pt})}else v.type==="error"&&console.warn(`Background generation failed for config ${Z}:`,v.error);return}if(C.kind!=="stale"){if(C.kind==="active-error"){const Z=v.type==="error"&&v.error||"Unknown worker error",re=v.type==="error"?v.code:"UNCLASSIFIED";console.error("--- Ergogen worker error:",Z),F(Z),fe(!1),ve(!1),lt("generation_failed",{error_code:re,error_kind:jt[re].kind,stored_configs_count:_.current.length,trigger:C.isManual?"manual":"auto"},C.isManual);return}if(C.kind==="active-success")if(v.type==="success"&&v.warnings&&v.warnings.length>0&&W(Z=>(Z?Z+`
`:"")+v.warnings.join(`
`)),v.type==="success"&&v.results){const Z=v.results,re=sn.current?performance.now()-sn.current:0;lt("generation_completed",{duration_ms:Math.round(re),points_count:Z.points?Object.keys(Z.points).length:0,pcbs_count:Z.pcbs?Object.keys(Z.pcbs).length:0,cases_count:Z.cases?Object.keys(Z.cases).length:0,has_outlines:!!Z.outlines,stored_configs_count:_.current.length,trigger:C.isManual?"manual":"auto"},C.isManual);try{const he=we.dump(Z.canonical||{}),Oe=we.dump(Z.points||{}),Ee=qs(he,Oe,Math.round(re),M.current);if(Ee.config_id!==M.current){A.current&&clearTimeout(A.current.timeoutId);const fs=setTimeout(()=>{B("keyboard_generated",Ee),M.current=Ee.config_id,A.current=null},wr);A.current={timeoutId:fs,payload:Ee,configId:Ee.config_id}}}catch(he){console.error("Failed to generate keyboard configuration analytics:",he)}const Be=((ie=(G=Z.outlines)==null?void 0:G.preview)==null?void 0:ie.svg)||((pe=Z.demo)==null?void 0:pe.svg),ut=vr(Be),zt=C.targetConfigId;ut&&zt&&h(he=>{const Oe=he.map(Ee=>Ee.id===zt?{...Ee,previewSvg:ut}:Ee);return be(Oe,j.current,2),Oe});let pt=!1;if(eo.current&&Z.cases&&Object.keys(Z.cases).length>0){for(const he of Object.keys(Z.cases)){const Oe=Z.cases[he];Oe!=null&&Oe.jscad&&(Z.cases[he].stl=void 0)}if(Fe.current){pt=!0,ve(!0);const he={type:"batch_jscad_to_stl",results:Z,configVersion:C.version};Fe.current.postMessage(he)}}V(Z),ne(he=>he+1),pt||fe(!1)}else fe(!1);else fe(!1),ve(!1)}},[lt]),Uo=p.useRef(Fo);Uo.current=Fo;const Bo=p.useCallback(w=>{const v=w.data;Ra(le.current,v.configVersion)&&(v.type==="error"?(console.error("--- JSCAD worker error:",v.error),ve(!1),fe(!1)):v.type==="success"&&v.results&&(V(v.results),ne(C=>C+1),ve(!1),fe(!1)))},[]),To=p.useRef(Bo);To.current=Bo;const Ve=p.useCallback(()=>{ye.current&&(ye.current.terminate(),ye.current=null,dt(!1));const w=Vn();return w?(w.onmessage=v=>Uo.current(v),w.onerror=v=>{w.terminate(),ye.current===w&&(ye.current=null,dt(!1));const C=v.message||"Ergogen worker error";fn(le.current),F(C),fe(!1),ve(!1),Tt(v.message||"Worker crash",!1,"ergogen_worker","GENERATION_WORKER_FAILED")},ye.current=w,dt(!0)):(dt(!1),console.warn("Failed to initialize Ergogen worker.")),w},[]);p.useEffect(()=>{if(ye.current||Ve(),!Fe.current){const w=bi();w?(w.onmessage=v=>To.current(v),w.onerror=v=>{ve(!1),fe(!1),Tt(v.message||"Worker crash",!1,"jscad_worker","STL_WORKER_FAILED")},Fe.current=w):console.warn("Failed to initialize JSCAD worker.")}return()=>{ye.current&&(ye.current.terminate(),ye.current=null,dt(!1)),Fe.current&&(Fe.current.terminate(),Fe.current=null),He()}},[Ve,He]),p.useEffect(()=>{const w=()=>{document.visibilityState==="hidden"&&T()};return window.addEventListener("visibilitychange",w),window.addEventListener("pagehide",T),()=>{window.removeEventListener("visibilitychange",w),window.removeEventListener("pagehide",T),T()}},[T]);const cn=p.useRef({debug:De,autoGen:Ce,autoGen3D:Se,kicanvasPreview:st,stlPreview:Me,autorouting:at,sendUsageMetrics:ze});p.useEffect(()=>{const w={debug:De,autoGen:Ce,autoGen3D:Se,kicanvasPreview:st,stlPreview:Me,autorouting:at,sendUsageMetrics:ze},{sendUsageMetrics:v,...C}=w;if(Ao.current)Ao.current=!1,cn.current=w,B("settings_loaded",{...C});else{const U=cn.current,X=Object.keys(w).find(H=>w[H]!==U[H]);cn.current=w,B("setting_changed",{...X?{setting_name:X,setting_value:w[X]}:{},...C})}},[De,Ce,Se,st,Me,at,ze]);const Go=p.useCallback(w=>{let v="UNKNOWN",C=null;try{C=JSON.parse(w),v="json"}catch{}try{C=we.load(w),v="yaml"}catch{}return[v,C]},[]),Lt=p.useCallback(async(w,v,C={pointsonly:!0})=>{const U=w===void 0||w===z.current?I.current??z.current:w;if(!U)return;const X=Fi(v),H=Sa(U,X,!!C.pointsonly,De);if(Ea(le.current,H,C.skipIfCurrent))return;const[,G]=Go(U);F(re=>re===an.current?re:null),W(null),Q(null),fe(!0),sn.current=performance.now();const ie=Xa(G);ie&&W(ie);const pe=Ya(v);pe&&Q(pe);const Z=Za(G,C.pointsonly)||U;try{const re=ye.current??Ve();if(!re){console.error("Worker not available for processing request."),fn(le.current),fe(!1),ve(!1),F("Worker not available for processing request.");return}const Be=Ia(le.current,{requestKey:H,targetConfigId:j.current,isManual:!!C.isManual});re.postMessage({type:"generate",inputConfig:Z,injectionInput:X,requestId:Be.requestId,options:{debug:De,svg:!0}})}catch(re){fn(le.current),fe(!1),ve(!1);const Be=typeof re=="string"?re:String(re);F(Be),lt("generation_failed",{error_code:"UNCLASSIFIED",error_kind:jt.UNCLASSIFIED.kind,stored_configs_count:_.current.length,trigger:C.isManual?"manual":"auto"},!!C.isManual);return}},[Go,F,W,Q,fe,De,lt,Ve]),Je=p.useMemo(()=>ci((w,v,C={pointsonly:!0})=>{if(ye.current)return Lt(w,v,{...C,skipIfCurrent:!0})},300),[Lt]),Ue=p.useCallback(async(w,v,C={pointsonly:!0})=>{Je.cancel(),await Lt(w,v,C)},[Je,Lt]),Dt=p.useCallback(w=>{const v=z.current,C=typeof w=="function"?w(v):w;if(C!==v)if(L(C),R.current){if(C!==P.current){const X=`Shared Config ${At(_.current,/^Shared\s+Config\s+(\d+)$/)}`,H=Xe(),G=new Date().toISOString(),ie={id:H,name:X,config:C||"",createdAt:G,updatedAt:G},pe=[..._.current,ie];h(pe),m(H),b(!1),k(null),be(pe,H)}}else{const U=j.current;if(U){const X=_.current.map(H=>H.id===U?{...H,config:C||"",updatedAt:new Date().toISOString()}:H);h(X),be(X,U)}else{const H=`Untitled ${At(_.current,/^Untitled\s+(\d+)$/)}`,G=Xe(),ie=new Date().toISOString(),pe={id:G,name:H,config:C||"",createdAt:ie,updatedAt:ie},Z=[..._.current,pe];h(Z),m(G),be(Z,G)}}},[]),Ko=p.useCallback(w=>{if(O(),je(),w===null)m(null),j.current=null,b(!1),k(null),L(""),z.current="",be(_.current,null);else{const v=_.current.find(C=>C.id===w);v&&(m(w),j.current=w,b(!1),k(null),L(v.config),z.current=v.config,be(_.current,w),B("config_selected",{stored_configs_count:_.current.length}))}},[O,je]),Ho=p.useCallback((w,v)=>{O(),je();const C=At(_.current,/^Untitled\s+(\d+)$/),U=v||`Untitled ${C}`,X=Xe(),H=new Date().toISOString(),G={id:X,name:U,config:w,createdAt:H,updatedAt:H},ie=[..._.current,G];return h(ie),m(X),b(!1),k(null),L(w),B("config_created",{stored_configs_count:ie.length}),_.current=ie,j.current=X,z.current=w,be(ie,X),X},[O,je]),Vo=p.useCallback((w,v)=>{const C=v.trim();if(!C)return F("Configuration name cannot be empty"),!1;const U=_.current.find(G=>G.id===w);if(!U)return!1;if(U.name===C)return!0;if(_.current.some(G=>G.id!==w&&G.name.trim().toLowerCase()===C.toLowerCase()))return F(`A configuration named "${C}" already exists.`),!1;const H=_.current.map(G=>G.id===w?{...G,name:C,updatedAt:new Date().toISOString()}:G);return h(H),_.current=H,be(H,j.current),B("config_renamed",{stored_configs_count:H.length}),!0},[F]),Jo=p.useCallback(w=>{O(),je();const v=_.current.find(C=>C.id===w);if(v){const C=Xe(),U=new Date().toISOString(),X={id:C,name:`${v.name} (Copy)`,config:v.config,createdAt:U,updatedAt:U},H=[..._.current,X];h(H),m(C),b(!1),k(null),L(v.config),_.current=H,j.current=C,z.current=v.config,be(H,C),B("config_duplicated",{stored_configs_count:H.length})}},[O,je]),qo=p.useCallback(w=>{O();const v=j.current,C=_.current.find(G=>G.id===w),U=_.current.filter(G=>G.id!==w);h(U),_.current=U;const X=v===w;U.length===0||X?(je(),m(null),j.current=null,L(""),z.current="",be(U,null)):be(U,v),C&&nc(C),B("config_deleted",{stored_configs_count:U.length})},[O,je]),Yo=p.useCallback(w=>{O(),je(),b(!0),k(w),L(w)},[O,je]),Xo=p.useCallback(()=>{if(!R.current)return;const v=`Shared Config ${At(_.current,/^Shared\s+Config\s+(\d+)$/)}`,C=Xe(),U=new Date().toISOString(),X={id:C,name:v,config:z.current||"",createdAt:U,updatedAt:U},H=[..._.current,X];h(H),_.current=H,m(C),j.current=C,b(!1),k(null),be(H,C)},[]),Zo=p.useCallback(()=>{kr()},[]),Qo=p.useMemo(()=>{if(g)return"Shared Config";if(d){const w=l.find(v=>v.id===d);return w?w.name:""}return""},[g,d,l]),ds=p.useMemo(()=>({setInjectionInput:ee,setConfigInput:Dt,generateNow:Ue,getCurrentInjections:()=>J||[],setError:F}),[J,Ue,ee,Dt,F]),{currentConflict:er,processInjectionsWithConflictResolution:us,handleConflictResolution:tr,handleConflictCancel:nr}=Xt(ds),{isLoading:or}=ja({processInjectionsWithConflictResolution:us,setError:F,showAddressError:ls}),rr=p.useRef(null);p.useEffect(()=>{if(t||or)return;const w=new URLSearchParams(window.location.search);!Di(w)&&u&&(rr.current=j.current,Ue(u,J,{pointsonly:!1}))},[or]);const ir=p.useRef(Ne);p.useEffect(()=>{ir.current&&!Ne&&(gr(le.current),fe(!1),ve(!1),Ve(),u&&Ue(u,J,{pointsonly:!Se})),ir.current=Ne},[Ne,u,J,Se,Ue,Ve]),p.useEffect(()=>{localStorage.setItem("ergogen:injection",JSON.stringify(J)),Ce&&!Ne&&Je(u,J,{pointsonly:!Se})},[u,J,Ce,Se,Ne,Je]),p.useEffect(()=>{Do&&(a===1||i)&&(console.log("Version 1 or legacy configuration detected on load. Triggering background preview generation for all configs missing a preview SVG..."),be(_.current,j.current,2),_.current.forEach(w=>{var v;!w.previewSvg&&w.id!==rr.current&&(console.log(`Triggering background preview generation for: ${w.name}`),(v=ye.current)==null||v.postMessage({type:"generate",inputConfig:w.config,requestId:`background-preview-${w.id}`,options:{debug:!0,svg:!0}}))}))},[Do,a,i]);const ps=p.useMemo(()=>({configInput:u,getRealtimeConfigInput:D,updateRealtimeConfigInput:S,setConfigInput:Dt,configs:l,activeConfigId:d,activeConfigName:Qo,isPreview:g,selectConfig:Ko,createNewConfig:Ho,renameConfig:Vo,duplicateConfig:Jo,deleteConfig:qo,loadPreview:Yo,savePreviewConfig:Xo,pruneDeletedConfigs:Zo,injectionInput:J,setInjectionInput:ee,processInput:Je,generateNow:Ue,error:de,setError:F,clearError:No,deprecationWarning:K,clearWarning:Oo,skippedWarning:q,clearSkippedWarning:Mo,info:Y,setInfo:oe,clearInfo:Wo,results:xo,resultsVersion:se,setResultsVersion:ne,showSettings:Ne,setShowSettings:jo,isBulkDownloadOpen:$o,setIsBulkDownloadOpen:cs,showSideNav:Co,setShowSideNav:So,showConfig:Eo,setShowConfig:Io,showDownloads:Po,setShowDownloads:Ro,debug:De,setDebug:no,autoGen:Ce,setAutoGen:oo,autoGen3D:Se,setAutoGen3D:ro,kicanvasPreview:st,setKicanvasPreview:io,stlPreview:Me,setStlPreview:so,autorouting:at,setAutorouting:lo,autoroutingSettings:co,setAutoroutingSettings:uo,resetAutoroutingSettings:po,routedPcbs:ke,routedExposedNames:yo,routingJobs:Le,routingNotices:tn,routingWarning:vo,clearRoutingWarning:wo,isRouting:ko,startAutoroute:go,cancelAutoroute:mo,deleteRoutedPcb:bo,sendUsageMetrics:ze,setSendUsageMetrics:_o,isGenerating:Lo,setIsGenerating:fe,isJscadConverting:zo,currentConflict:er,handleConflictResolution:tr,handleConflictCancel:nr}),[u,D,S,Dt,l,d,Qo,g,Ko,Ho,Vo,Jo,qo,$o,Yo,Xo,Zo,J,ee,Je,Ue,de,F,No,K,Oo,q,Mo,Y,oe,Wo,xo,se,ne,Ne,jo,Co,So,Eo,Io,Po,Ro,De,no,Ce,oo,Se,ro,st,io,Me,so,at,lo,co,uo,po,ke,yo,Le,tn,vo,wo,ko,go,mo,bo,ze,_o,Lo,fe,zo,er,tr,nr]);return n.jsx(Ui.Provider,{value:ps,children:r})},$e=()=>p.useContext(Ui),ic=({className:e,options:t,"data-testid":o,"aria-label":r})=>{const i=$e(),a=p.useRef(null),c={configInput:void 0,setConfigInput:_=>{},updateRealtimeConfigInput:_=>{},injectionInput:void 0,generateNow:async()=>{},activeConfigId:null},{configInput:l,updateRealtimeConfigInput:h,setConfigInput:d,injectionInput:m,generateNow:g,activeConfigId:b}=i??c,y=p.useRef({updateRealtimeConfigInput:h,setConfigInput:d,injectionInput:m,generateNow:g});y.current={updateRealtimeConfigInput:h,setConfigInput:d,injectionInput:m,generateNow:g};const k=p.useRef(ci(_=>{d(_)},500)).current;p.useEffect(()=>()=>{k.cancel()},[k]),p.useEffect(()=>{if(a.current){if(a.current.hasTextFocus())return;const _=a.current.getValue();l!==void 0&&l!==_&&a.current.setValue(l)}},[l]);const u=p.useCallback(_=>{_!==void 0&&(h(_),k(_))},[k,h]),L=(_,j)=>{a.current=_,_.onDidBlurEditorText(()=>{k.flush()}),_.addAction({id:"generate-config",label:"Generate",keybindings:[j.KeyMod.CtrlCmd|j.KeyCode.Enter],run:()=>{const{updateRealtimeConfigInput:R,setConfigInput:P,injectionInput:z,generateNow:I}=y.current,S=_.getValue();k.cancel(),R(S),P(S),B("shortcut_used",{action:"generate"}),I(S,z,{pointsonly:!1,isManual:!0})}})};return i?n.jsx("div",{className:e,"data-testid":o,"aria-label":r,children:n.jsx(li,{height:"100%",defaultLanguage:"yaml",language:"yaml",onChange:u,onMount:L,defaultValue:l,theme:"ergogen-theme",options:t||void 0},b||"preview")}):null},sc=e=>/^\s*</.test(e),ac=`const svg = require('../svg');

module.exports = svg.outline([
    ""  // Add your SVG path(s) here
]);`,Yn=(e,t)=>e==="outline"&&sc(t)?".svg":".js",cc=({className:e,options:t,injection:o,setInjection:r,"data-testid":i,"aria-label":a})=>{const c=$e(),l=async d=>{if(!d)return null;const m={...o,content:d};r(m)};if(!c)return null;const h=Yn(o.type,o.content)===".svg"?"xml":"javascript";return n.jsx(lc,{className:e,"data-testid":i,"aria-label":a,children:n.jsx(li,{height:"100%",language:h,onChange:l,value:o.content,theme:"ergogen-theme",options:t||void 0})})},lc=f.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  margin-left: 0.5rem;
`,s={colors:{accent:"#28a745",accentDark:"#1e8e1e",accentDarker:"#1e7e34",accentSecondary:"#239923",background:"#222222",backgroundLight:"#2a2a2a",backgroundLighter:"#333333",border:"#3f3f3f",text:"#ffffff",textDark:"#ccc",textDarker:"#aaa",textDarkest:"#666",error:"#ff6d6d",errorDark:"#a31111",warning:"hsl(45, 100%, 90%)",warningDark:"hsl(32, 79%, 40%)",warningIcon:"hsl(45, 100%, 55%)",info:"hsl(206, 94%, 92%)",infoDark:"hsl(206, 100%, 30%)",success:"hsl(120, 73%, 92%)",successDark:"hsl(120, 50%, 35%)",white:"#fff",buttonHover:"#3f3f3f"},fonts:{body:"'Roboto', sans-serif",code:"source-code-pro, Menlo, Monaco, Consolas, 'Courier New', monospace"},fontSizes:{xs:"0.4rem",sm:"0.8rem",base:"1rem",lg:"1.2rem",iconMedium:"16px",iconLarge:"24px",bodySmall:"13px",h1:"2.5rem",h2:"2rem",h3:"1.5rem"},fontWeights:{regular:400,semiBold:600,bold:700},buttonSizes:{large:{padding:"1rem 2rem",fontSize:"1rem"},medium:{padding:"0.7rem 1.4rem",fontSize:"1rem"},small:{padding:"8px 12px",fontSize:"0.8rem"},icon:{padding:"8px 12px",fontSize:"0.4rem"}}},Bi=260,Ft=8,_r=6,dc=f.button`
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
`,uc=f.div`
  position: fixed;
  z-index: 1100;
  width: min(${Bi}px, 100vw - ${2*Ft}px);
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
`,pc=e=>{const t=Math.min(Bi,window.innerWidth-2*Ft),o=e.left+e.width/2-t/2,r=Math.max(Ft,Math.min(o,window.innerWidth-t-Ft));return e.top>window.innerHeight/2?{left:r,bottom:window.innerHeight-e.top+_r}:{left:r,top:e.bottom+_r}},fc=({label:e,icon:t,color:o,children:r})=>{const[i,a]=p.useState(null),c=p.useRef(null),l=p.useRef(null),h=p.useRef(null),d=p.useId(),m=i!==null,g=()=>{c.current&&a(pc(c.current.getBoundingClientRect()))},b=()=>a(null);ms(c,k=>{var u;(u=l.current)!=null&&u.contains(k.target)||b()}),bs("Escape",()=>a(null)),ar("scroll",m?b:null,window,{capture:!0}),ar("resize",m?b:null,window);const y=()=>{const k=h.current;if(h.current=null,(k==null?void 0:k.pointerType)==="mouse"){g();return}(k?k.wasOpen:m)?b():g()};return n.jsxs(n.Fragment,{children:[n.jsx(dc,{ref:c,type:"button","aria-label":e,"aria-expanded":m,"aria-describedby":d,$color:o,onPointerEnter:k=>{k.pointerType==="mouse"&&g()},onPointerLeave:k=>{k.pointerType==="mouse"&&b()},onPointerDown:k=>{h.current={pointerType:k.pointerType,wasOpen:m}},onClick:y,onFocus:g,onBlur:b,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:t})}),ws.createPortal(n.jsx(uc,{ref:l,id:d,role:"tooltip",hidden:!m,style:i??void 0,children:r}),document.body)]})},Ti=Jt`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,hc={stale:"This file was generated from a previous version of the output or autorouting settings. Refresh it to route the current board.",orphaned:"This file was generated from a previous version of the output, and its source board is no longer in the output (it was removed, or PCB generation is off). It can only be deleted."},gc=f.div`
  display: flex;
  flex-wrap: ${e=>e.$wrap?"wrap":"nowrap"};
  justify-content: space-between;
  align-items: center;
  padding-bottom: 0.75rem;

  @media (max-width: 639px) {
    padding-bottom: 0.75rem;
  }
`,mc=f.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${s.fontSizes.bodySmall};
  cursor: ${e=>e.$hasPreview?"pointer":"default"};
  border-bottom: ${e=>e.$active?`2px solid ${s.colors.accent}`:"2px solid transparent"};
  border-top: 2px solid transparent;
  opacity: ${e=>e.$disabled?.5:1};
  color: ${e=>e.$disabled||e.$stale?s.colors.textDarker:s.colors.white};
`,bc=f.div`
  white-space: nowrap;
  display: flex;
  margin-left: auto;
  gap: 10px;
  align-items: center;
`,wc=f.a`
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
`,Nt=f.button`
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
    animation: ${Ti} 1s linear infinite;
  }
`,xc=f.span`
  font-size: ${s.fontSizes.bodySmall};
  color: ${s.colors.textDarker};
`,yc=f.a`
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
    animation: ${Ti} 1s linear infinite;
  }
`,kc=({fileName:e,extension:t,content:o,preview:r,setPreview:i,previewKey:a,pending:c,freshness:l,onAutoroute:h,autorouteDisabled:d,onRefresh:m,onDelete:g,onCancel:b,progressLabel:y,"data-testid":k})=>{const u=`${e}.${t}`,L=c??(t==="stl"&&!o),_=L||t==="kicad_pcb"&&!r,j=()=>{if(L)return;B("download_button_clicked",{download_type:t,source:"downloads_panel"});const I=document.createElement("a"),S=new Blob([o],{type:"octet/stream"}),D=URL.createObjectURL(S);I.href=D,I.download=`${e}.${t}`,document.body.appendChild(I);try{I.click()}finally{document.body.removeChild(I),URL.revokeObjectURL(D)}},R=()=>{r&&!_&&i(r)},P=k?`${k}-${t}`:void 0,z=!!(l||y||h||m||g||b);return n.jsxs(gc,{"data-testid":P,$wrap:z,children:[n.jsxs(mc,{$active:a===(r==null?void 0:r.key),$hasPreview:!!r,$disabled:_,$stale:l!==void 0,onClick:R,"data-testid":P&&`${P}-preview`,children:[e,".",t]}),n.jsxs(bc,{children:[l&&n.jsx(fc,{label:`Why ${u} is out of date`,icon:"warning",color:s.colors.warningIcon,children:hc[l]}),y&&n.jsx(xc,{children:y}),h&&n.jsx(Nt,{type:"button",onClick:h,disabled:d!==void 0,"aria-busy":d==="busy"||void 0,title:d==="unsupported"?"Requires the kicad8 template":void 0,"aria-label":`Autoroute ${u}`,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:d==="busy"?"progress_activity":"route"})}),m&&n.jsx(Nt,{type:"button",onClick:m,"aria-label":`Refresh ${u}`,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:"refresh"})}),g&&n.jsx(Nt,{type:"button",onClick:g,"aria-label":`Delete ${u}`,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:"delete"})}),b&&n.jsx(Nt,{type:"button",onClick:b,"aria-label":`Cancel autorouting ${u}`,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:"close"})}),L?n.jsx(yc,{"aria-label":`${c?"Routing":"Generating"} ${u}`,"data-testid":P&&`${P}-loading`,children:n.jsx("span",{className:"material-symbols-outlined",children:"progress_activity"})}):n.jsx(wc,{onClick:j,"aria-label":`Download ${e}.${t}`,"data-testid":P&&`${P}-download`,children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]})]})},vc=f.h3`
  font-size: ${s.fontSizes.base};
  font-weight: ${s.fontWeights.semiBold};
  color: ${s.colors.white};
  margin: 0 0 1rem;

  @media (max-width: 639px) {
    display: none;
  }
`,_c=f.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow-y: auto;
  padding: 1rem;

  @media (max-width: 639px) {
    padding: 0.5rem;
  }
`,jc=f.div`
  font-size: ${s.fontSizes.sm};
  color: ${s.colors.textDarkest};
  font-style: italic;
  padding: 0.5rem 0;
`,$c=e=>e.state==="queued"?"Queued":e.netsTotal===void 0?"Routing":`${e.netsRouted??0}/${e.netsTotal} nets`,Cc=({setPreview:e,previewKey:t,"data-testid":o})=>{var d,m;const r=[],i=$e();if(!i)return null;const{configInput:a,results:c}=i;if(c!=null&&c.demo&&r.push({rowKey:"meta:raw.txt",fileName:"raw",extension:"txt",content:a??"",previewKey:"raw",preview:{key:"raw",extension:"txt",content:a??""}},{rowKey:"meta:canonical.yaml",fileName:"canonical",extension:"yaml",content:we.dump(c.canonical),previewKey:"canonical",preview:{key:"canonical",extension:"yaml",content:we.dump(c.canonical)}},{rowKey:"demo:demo.dxf",fileName:"demo",extension:"dxf",content:((d=c.demo)==null?void 0:d.dxf)??"",previewKey:"demo.svg",preview:{key:"demo.svg",extension:"svg",content:((m=c.demo)==null?void 0:m.svg)??""}},{rowKey:"meta:points.yaml",fileName:"points",extension:"yaml",content:we.dump(c.points),previewKey:"points",preview:{key:"points",extension:"yaml",content:we.dump(c.points)}},{rowKey:"meta:units.yaml",fileName:"units",extension:"yaml",content:we.dump(c.units),previewKey:"units",preview:{key:"units",extension:"yaml",content:we.dump(c.units)}}),c!=null&&c.outlines)for(const[g,b]of Object.entries(c.outlines))r.push({rowKey:`outline:${g}.dxf`,fileName:g,extension:"dxf",content:b.dxf??"",previewKey:`outlines.${g}.svg`,preview:{key:`outlines.${g}.svg`,extension:"svg",content:b.svg??""}});if(c!=null&&c.cases){for(const[g,b]of Object.entries(c.cases))if(r.push({rowKey:`case:${g}.jscad`,fileName:g,extension:"jscad",content:b.jscad??"",previewKey:`cases.${g}`,preview:{key:`cases.${g}`,extension:"jscad",content:b.jscad??""}}),i.stlPreview&&b.jscad){const y=!!b.stl;r.push({rowKey:`case:${g}.stl`,fileName:g,extension:"stl",content:b.stl??"",previewKey:y?`cases.${g}.stl`:"",preview:y?{key:`cases.${g}.stl`,extension:"stl",content:b.stl??""}:void 0})}}const l=(g,b)=>{const k=String(b).match(/version "?([0-9]+)"?/),u=k&&k.length>1?Number(k[1]):-1;return{rowKey:`pcb:${g}.kicad_pcb`,fileName:g,extension:"kicad_pcb",content:b,previewKey:i.kicanvasPreview&&u>20240101?`pcbs.${g}`:"",preview:i.kicanvasPreview&&u>20240101?{key:`pcbs.${g}`,extension:"kicad_pcb",content:b}:void 0}};if(i.autorouting)r.push(...Ec(i,l));else for(const[g,b]of Object.entries((c==null?void 0:c.pcbs)??{}))r.push(l(g,b));const h=r.filter(g=>!(!i.debug&&(g.fileName.startsWith("_")||{units:"yaml",points:"yaml",canonical:"yaml",raw:"txt"}[g.fileName]===g.extension||i.stlPreview&&g.extension==="jscad")));return n.jsxs(_c,{"data-testid":o,children:[n.jsx(vc,{children:"Outputs"}),h.length>0?Sc(h).map(({key:g,row:b})=>n.jsx(kc,{...b,setPreview:e,previewKey:t,"data-testid":o&&`${o}-${b.fileName}`},g)):n.jsx(jc,{children:"No outputs"})]})},Sc=e=>{const t=new Map;return e.map(({rowKey:o,...r})=>{const i=(t.get(o)??0)+1;return t.set(o,i),{key:i===1?o:`${o}#${i}`,row:r}})},jr=e=>`routed:${e}.kicad_pcb`,Ec=(e,t)=>{const{results:o,debug:r,routedPcbs:i,routedExposedNames:a,routingJobs:c,autoroutingSettings:l,startAutoroute:h,cancelAutoroute:d,deleteRoutedPcb:m}=e,g=new Map(Object.entries(a).map(([P,z])=>[z,P])),b=Object.entries((o==null?void 0:o.pcbs)??{}),y=Object.fromEntries(b.filter(([P])=>!g.has(P))),k=Wi(l),u=Object.values(c),L=P=>({pending:!0,progressLabel:$c(P),onCancel:()=>d(P.routedName)}),_=P=>({rowKey:jr(P.routedName),fileName:P.routedName,extension:"kicad_pcb",content:"",...L(P)}),j=P=>!Object.hasOwn(i,P.routedName),R=[];for(const[P,z]of b){const I=g.get(P);if(I===void 0){const $=Ni(P,i,z),N=u.some(T=>T.sourceName===P);R.push($==="none"?t(P,z):{...t(P,z),onAutoroute:()=>h(P),autorouteDisabled:$==="unsupported"?"unsupported":N?"busy":void 0}),R.push(...u.filter(T=>T.sourceName===P&&j(T)).map(_));continue}const S=i[I],D=c[I],M={...t(P,z),rowKey:jr(I)};if(D){R.push({...M,...L(D)});continue}const A=Ba(S,y,k),x=A==="fresh"?void 0:A;if(R.push({...M,freshness:x,onRefresh:A==="stale"?()=>h(S.sourceName):void 0,onDelete:A==="orphaned"?()=>m(I):void 0}),r)for(const[$,N,T]of[["dsn",S.dsn,`pcbDsns.${S.sourceName}`],["ses",S.ses,`pcbSess.${S.sourceName}`]])R.push({rowKey:`companion:${S.sourceName}.${$}`,fileName:S.sourceName,extension:$,content:N,previewKey:T,preview:{key:T,extension:$,content:N},freshness:x})}return R.push(...u.filter(P=>!Object.hasOwn(y,P.sourceName)&&j(P)).map(_)),R},Ic=f.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem;
`,Pc=f.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${s.fontSizes.bodySmall};
  cursor: pointer;
  border-bottom: ${e=>e.$active?`2px solid ${s.colors.accent}`:"2px solid transparent"};
  border-top: 2px solid transparent;
`,Rc=f.div`
  white-space: nowrap;
  display: flex;
  gap: 6px;
  align-items: center;
`,Gi=di`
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
`,$r=f.a`
  ${Gi}
`,Lc=f.a`
  ${Gi}

  @media (min-width: 640px) {
    display: none;
  }
`,xn=({injection:e,setInjectionToEdit:t,deleteInjection:o,previewKey:r,"data-testid":i})=>{const[a,c]=p.useState("");p.useEffect(()=>{const h=window.URL.createObjectURL(new Blob([e.content],{type:"octet/stream"}));return c(h),()=>{window.URL.revokeObjectURL(h)}},[e.content]);const l=e.name.split("/").reverse()[0]+Yn(e.type,e.content);return n.jsxs(Ic,{"data-testid":i,children:[n.jsx(Pc,{"data-testid":i&&`${i}-name`,$active:r===e.name,onClick:()=>t(e),children:e.name}),n.jsxs(Rc,{children:[n.jsx(Lc,{href:"#",onClick:h=>{h.preventDefault(),t(e)},"aria-label":`edit injection ${e.name}`,"data-testid":i&&`${i}-edit`,children:n.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),n.jsx($r,{href:"#",onClick:h=>{h.preventDefault(),o(e)},"aria-label":`delete injection ${e.name}`,"data-testid":i&&`${i}-delete`,children:n.jsx("span",{className:"material-symbols-outlined",children:"delete"})}),n.jsx($r,{target:"_blank",rel:"noopener noreferrer",download:l,href:a||void 0,"aria-label":`download injection ${e.name}`,"data-testid":i&&`${i}-download`,children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]})]})},_t=f.button`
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
`,Qt=f.button`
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
`,Dc=f(Qt)`
  padding: ${s.buttonSizes.medium.padding};
  font-size: ${s.buttonSizes.medium.fontSize};
`,zc=f(Qt)`
  padding: ${s.buttonSizes.small.padding};
  font-size: ${s.buttonSizes.small.fontSize};
`,Ac=f(Qt)`
  padding: ${s.buttonSizes.icon.padding};
  font-size: ${s.buttonSizes.icon.fontSize};
`,me=({size:e,...t})=>{switch(e){case"icon":return n.jsx(Ac,{...t});case"sm":case"small":return n.jsx(zc,{...t});case"md":case"medium":return n.jsx(Dc,{...t});case"lg":case"large":default:return n.jsx(Qt,{...t})}},Nc=e=>e.charAt(0).toUpperCase()+e.slice(1),Vt=({injectionName:e,injectionType:t,onResolve:o,onCancel:r,"data-testid":i})=>{const[a,c]=p.useState(!1),l=Nc(t);return n.jsx(Oc,{"data-testid":i,children:n.jsxs(Mc,{"data-testid":i&&`${i}-box`,children:[n.jsxs(Wc,{children:[l," Conflict"]}),n.jsxs(Fc,{children:["A ",t," with the name ",n.jsx("strong",{children:e})," ","already exists.",n.jsx("br",{}),"How would you like to resolve this conflict?"]}),n.jsxs(Uc,{children:[n.jsx(Bc,{type:"checkbox",id:"apply-to-all",checked:a,onChange:h=>c(h.target.checked),"data-testid":i&&`${i}-apply-to-all`,"aria-label":"Apply this choice to all conflicts"}),n.jsx(Tc,{$checked:a,onClick:()=>c(!a),role:"checkbox","aria-checked":a}),n.jsx("label",{htmlFor:"apply-to-all",children:"Apply to all conflicts"})]}),n.jsxs(Gc,{children:[n.jsx(me,{onClick:()=>o("skip",a),size:"medium","data-testid":i&&`${i}-skip`,"aria-label":`Skip this ${t}`,children:"Skip"}),n.jsx(me,{onClick:()=>o("overwrite",a),size:"medium","data-testid":i&&`${i}-overwrite`,"aria-label":`Overwrite existing ${t}`,children:"Overwrite"}),n.jsx(me,{onClick:()=>o("keep-both",a),size:"medium","data-testid":i&&`${i}-keep-both`,"aria-label":`Keep both ${t}s`,children:"Keep Both"})]}),n.jsx(Kc,{onClick:r,size:"small","data-testid":i&&`${i}-cancel`,"aria-label":"Cancel loading",children:"Cancel"})]})})},Oc=f.div`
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
`,Mc=f.div`
  background-color: ${s.colors.backgroundLight};
  border: 1px solid ${s.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
`,Wc=f.h2`
  margin: 0 0 1rem 0;
  font-size: ${s.fontSizes.h3};
  color: ${s.colors.text};
`,Fc=f.p`
  margin: 0 0 1.5rem 0;
  font-size: ${s.fontSizes.base};
  color: ${s.colors.textDark};
  line-height: 1.5;

  strong {
    color: ${s.colors.accent};
  }
`,Uc=f.div`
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
`,Bc=f.input`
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
`,Tc=f.div`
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
`,Gc=f.div`
  display: flex;
  gap: 0.75rem;
  justify-content: space-between;
  margin-bottom: 1rem;
`,Kc=f(me)`
  width: 100%;
  background-color: ${s.colors.backgroundLighter};
  color: ${s.colors.textDark};

  &:hover {
    background-color: ${s.colors.buttonHover};
  }
`,Ut=f.h3`
  font-size: ${s.fontSizes.base};
  font-weight: ${s.fontWeights.semiBold};
  color: ${s.colors.white};
  margin: 1.5rem 0.5rem 1rem 0.5rem;
`,yn=f.div`
  display: flex;
  margin-left: 0.5rem;
  margin-left: 0.5rem;
  gap: 8px;
  margin-top: 0.5rem;
`,Ye=f(_t)`
  flex-grow: 0;
  width: 34px;
  padding: 0;
`,Hc=f.div`
  display: flex;
  margin-left: 0.5rem;
  flex-direction: column;
  flex-grow: 1;
  gap: 0.5rem;
`,Vc=f.div`
  display: flex;
  margin-left: 0.5rem;
  border-bottom: 1px solid ${s.colors.border};
  margin-left: 0.5rem;
  gap: 16px;
`,kn=f.button`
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
`,Jc=({setInjectionToEdit:e,deleteInjection:t,injectionToEdit:o,onInjectionSelect:r,"data-testid":i})=>{const a=[],c=[],l=[],h=p.useRef(null),d=p.useRef(null),m=p.useCallback(x=>{d.current=x,x&&(x.setAttribute("webkitdirectory",""),x.setAttribute("directory",""))},[]),g=$e(),[b,y]=p.useState("footprint"),[k,u]=p.useState("footprints"),{currentConflict:L,processInjectionsWithConflictResolution:_,handleConflictResolution:j,handleConflictCancel:R}=Xt({setInjectionInput:x=>g==null?void 0:g.setInjectionInput(x),setConfigInput:x=>g==null?void 0:g.setConfigInput(x),generateNow:async(x,$,N)=>{await(g==null?void 0:g.generateNow(x,$,N))},getCurrentInjections:()=>(g==null?void 0:g.injectionInput)||[],setError:x=>g==null?void 0:g.setError(x)});if(!g)return null;const{injectionInput:P}=g;if(P&&Array.isArray(P)&&P.length>0)for(let x=0;x<P.length;x++){const $=P[x];if($.length===3){let N=l;$[0]==="footprint"?N=a:$[0]==="outline"?N=c:$[0]==="template"&&(N=l),N.push({key:x,type:$[0],name:$[1],content:$[2]})}}const z=()=>{var N;const x=((N=g==null?void 0:g.injectionInput)==null?void 0:N.length)||0,$={key:x,type:"footprint",name:`custom_footprint_${x+1}`,content:`module.exports = {
  params: {
    designator: '',
  },
  body: p => \`\`
}`};B("injection_created",{injection_type:"footprint"}),e($),r&&r()},I=()=>{var N;const x=((N=g==null?void 0:g.injectionInput)==null?void 0:N.length)||0,$={key:x,type:"outline",name:`custom_outline_${x+1}`,content:ac};B("injection_created",{injection_type:"outline"}),e($),r&&r()},S=()=>{var N;const x=((N=g==null?void 0:g.injectionInput)==null?void 0:N.length)||0,$={key:x,type:"template",name:`custom_template_${x+1}`,content:`const m = require('makerjs')
const version = require('../../package.json').version

module.exports = {
    convert_outline: (model, layer) => {
        return \`\`;  // Return your converted outlines
    },
    body: params => {
        return \`\`;  // Add your template text here
    }
}`};B("injection_created",{injection_type:"template"}),e($),r&&r()},D=x=>x.name.endsWith(".js")||b==="outline"&&x.name.endsWith(".svg"),M=async x=>{const $=x.target.files;if(!$||$.length===0)return;const N=[];for(let T=0;T<$.length;T++){const O=$[T];if(D(O)){const J=await O.text(),ee=O.name.replace(/\.(js|svg)$/,"");N.push([b,ee,J])}}N.length>0&&(B("injection_uploaded",{injection_type:b,source:"file",file_count:N.length}),await _(N,g.configInput||"")),x.target.value=""},A=async x=>{const $=x.target.files;if(!$||$.length===0)return;const N=[];for(let T=0;T<$.length;T++){const O=$[T];if(D(O)){const J=await O.text(),ee=O.webkitRelativePath.split("/");ee.shift();const de=ee.join("/").replace(/\.(js|svg)$/,"");N.push([b,de,J])}}N.length>0&&(B("injection_uploaded",{injection_type:b,source:"folder",file_count:N.length}),await _(N,g.configInput||"")),x.target.value=""};return n.jsxs(Hc,{"data-testid":i,children:[L&&n.jsx(Vt,{injectionName:L.name,injectionType:L.type,onResolve:j,onCancel:R,"data-testid":"conflict-resolution-dialog"}),n.jsx(Ut,{children:"Custom Libraries"}),n.jsxs(Vc,{children:[n.jsx(kn,{$active:k==="footprints",onClick:()=>{u("footprints"),y("footprint")},"data-testid":"tab-footprints",children:"Footprints"}),ge("outlines")&&n.jsx(kn,{$active:k==="outlines",onClick:()=>{u("outlines"),y("outline")},"data-testid":"tab-outlines",children:"Outlines"}),ge("templates")&&n.jsx(kn,{$active:k==="templates",onClick:()=>{u("templates"),y("template")},"data-testid":"tab-templates",children:"Templates"})]}),k==="footprints"&&n.jsxs(n.Fragment,{children:[a.map(x=>n.jsx(xn,{injection:x,setInjectionToEdit:$=>{B("injection_editor_opened",{injection_type:$.type}),e($),r&&r()},deleteInjection:t,previewKey:o.name,"data-testid":i&&`${i}-${x.name}`},x.key)),n.jsxs(yn,{children:[n.jsx(_t,{onClick:z,"data-testid":"add-footprint","aria-label":"Add new custom footprint",title:"Add footprint",children:n.jsx("span",{className:"material-symbols-outlined",children:"add"})}),n.jsx(Ye,{onClick:()=>{y("footprint"),setTimeout(()=>{var x;return(x=h.current)==null?void 0:x.click()},0)},"data-testid":"load-footprint-files","aria-label":"Load custom footprint files",title:"Load footprint files",children:n.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),n.jsx(Ye,{onClick:()=>{y("footprint"),setTimeout(()=>{var x;return(x=d.current)==null?void 0:x.click()},0)},"data-testid":"load-footprint-folder","aria-label":"Load custom footprint folder",title:"Load footprint folder",children:n.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),k==="outlines"&&ge("outlines")&&n.jsxs(n.Fragment,{children:[c.map(x=>n.jsx(xn,{injection:x,setInjectionToEdit:$=>{B("injection_editor_opened",{injection_type:$.type}),e($),r&&r()},deleteInjection:t,previewKey:o.name,"data-testid":i&&`${i}-${x.name}`},x.key)),n.jsxs(yn,{children:[n.jsx(_t,{onClick:I,"data-testid":"add-outline","aria-label":"Add new custom outline",title:"Add outline",children:n.jsx("span",{className:"material-symbols-outlined",children:"add"})}),n.jsx(Ye,{onClick:()=>{y("outline"),setTimeout(()=>{var x;return(x=h.current)==null?void 0:x.click()},0)},"data-testid":"load-outline-files","aria-label":"Load custom outline files",title:"Load outline files",children:n.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),n.jsx(Ye,{onClick:()=>{y("outline"),setTimeout(()=>{var x;return(x=d.current)==null?void 0:x.click()},0)},"data-testid":"load-outline-folder","aria-label":"Load custom outline folder",title:"Load outline folder",children:n.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),k==="templates"&&ge("templates")&&n.jsxs(n.Fragment,{children:[l.map(x=>n.jsx(xn,{injection:x,setInjectionToEdit:$=>{B("injection_editor_opened",{injection_type:ji($.type)}),e($),r&&r()},deleteInjection:t,previewKey:o.name,"data-testid":i&&`${i}-${x.name}`},x.key)),n.jsxs(yn,{children:[n.jsx(_t,{onClick:S,"data-testid":"add-template","aria-label":"Add new custom template",title:"Add template",children:n.jsx("span",{className:"material-symbols-outlined",children:"add"})}),n.jsx(Ye,{onClick:()=>{y("template"),setTimeout(()=>{var x;return(x=h.current)==null?void 0:x.click()},0)},"data-testid":"load-template-files","aria-label":"Load custom template files",title:"Load template files",children:n.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),n.jsx(Ye,{onClick:()=>{y("template"),setTimeout(()=>{var x;return(x=d.current)==null?void 0:x.click()},0)},"data-testid":"load-template-folder","aria-label":"Load custom template folder",title:"Load template folder",children:n.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),n.jsx("input",{type:"file",ref:h,onChange:M,accept:b==="outline"?".js,.svg":".js",multiple:!0,style:{display:"none"}}),n.jsx("input",{type:"file",ref:m,onChange:A,accept:b==="outline"?".js,.svg":".js",style:{display:"none"}})]})},qc=f.img`
  filter: invert();
  -webkit-user-drag: none;
  -khtml-user-drag: none;
  -moz-user-drag: none;
  -o-user-drag: none;
  user-drag: none;
`,Yc=f(xs.PanZoom)`
  overflow: hidden;
  height: 100%;

  &:focus-visible {
    outline: none;
  }
`,Xc=({svg:e,width:t,height:o,"aria-label":r,"data-testid":i})=>n.jsx(Yc,{enableBoundingBox:!0,minZoom:.8,maxZoom:5,"aria-label":r,"data-testid":i,children:n.jsx(qc,{width:t||"100%",height:o||"100%",src:`data:image/svg+xml;utf8,${encodeURIComponent(e)}`,alt:"Ergogen SVG Output preview",draggable:"false"})}),Ot=({content:e,language:t,className:o,height:r,options:i,"aria-label":a,"data-testid":c})=>n.jsx("div",{className:o,"aria-label":a,"data-testid":c,children:n.jsx(ys,{height:r||"80vh",language:t,value:e,theme:"ergogen-theme",options:i||{readOnly:!0}})}),Zc=p.lazy(()=>mi(()=>import("./PcbPreview-Cy_6lFtq.js"),__vite__mapDeps([0,1]))),Qc=p.lazy(()=>mi(()=>import("./StlPreview-BRlOGd83.js"),__vite__mapDeps([2,1,3,4,5]))),Ki=f.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: 100%;
  background-color: ${s.colors.background};
`,Hi=f.img`
  width: 96px;
  height: 96px;
  opacity: 0.12;
  filter: grayscale(100%);
  -webkit-user-drag: none;
  user-drag: none;
`,el=f.span`
  color: ${s.colors.textDarkest};
  font-size: ${s.fontSizes.sm};
  margin-top: 1rem;
  font-family: ${s.fonts.body};
  user-select: none;
`,Cr=()=>n.jsxs(Ki,{children:[n.jsx(Hi,{src:"/ergogen.png",alt:"Ergogen Logo",draggable:"false"}),n.jsx(el,{children:"Loading preview..."})]}),tl=({previewExtension:e,previewContent:t,previewKey:o,width:r="100%",height:i="100%",className:a,"data-testid":c,"aria-label":l})=>{if(!t||typeof t=="string"&&t===""||t instanceof ArrayBuffer&&t.byteLength===0||ArrayBuffer.isView(t)&&t.byteLength===0)return n.jsx(Ki,{className:a,"data-testid":c,"aria-label":l,children:n.jsx(Hi,{src:"/ergogen.png",alt:"Ergogen Logo",draggable:"false"})});const d=m=>{switch(m){case"svg":return n.jsx(Xc,{svg:t,width:r,height:i,"aria-label":l||`SVG preview for ${o}`,"data-testid":c&&`${c}-svg`});case"yaml":return n.jsx(Ot,{language:"yaml",content:t,"aria-label":l||`YAML preview for ${o}`,"data-testid":c&&`${c}-yaml`});case"txt":return n.jsx(Ot,{language:"text",content:t,"aria-label":l||`Text preview for ${o}`,"data-testid":c&&`${c}-txt`});case"dsn":case"ses":return n.jsx(Ot,{language:"text",content:t,"aria-label":l||`Text preview for ${o}`});case"jscad":return n.jsx(Ot,{language:"javascript",content:t,"aria-label":l||`JSCAD code preview for ${o}`,"data-testid":c&&`${c}-jscad-text`});case"kicad_pcb":return n.jsx(p.Suspense,{fallback:n.jsx(Cr,{}),children:n.jsx(Zc,{pcb:t,"aria-label":l||`PCB preview for ${o}`,"data-testid":c&&`${c}-pcb`})});case"stl":return n.jsx(p.Suspense,{fallback:n.jsx(Cr,{}),children:n.jsx(Qc,{stl:t,"aria-label":l||`STL preview for ${o}`,"data-testid":c&&`${c}-stl`})});default:return"No preview available"}};return n.jsx("div",{className:a,"data-testid":c,"aria-label":l,children:d(e)})},vn=({children:e,initialWidth:t=300,minWidth:o=10,maxWidth:r="100%",side:i="left",style:a,"data-testid":c})=>{const[l,h]=p.useState(t),d=p.useRef(!1),m=p.useRef(0),g=p.useRef(t),b=p.useRef(null),y=u=>{if(typeof u=="string"&&u.includes("%")){const L=parseFloat(u)/100;return window.innerWidth*L}else return typeof u=="string"&&u.includes("px")?parseFloat(u):typeof u=="number"?u:1/0};p.useEffect(()=>{const u=R=>{if(!d.current)return;const P=i==="left"?R.clientX-m.current:m.current-R.clientX,z=g.current+P,I=y(r),S=Math.max(o,Math.min(z,I));h(S)},L=()=>{d.current&&(d.current=!1,document.body.style.cursor="",document.body.style.userSelect="")},_=R=>{if(!d.current)return;R.preventDefault();const P=R.touches[0],z=i==="left"?P.clientX-m.current:m.current-P.clientX,I=g.current+z,S=y(r),D=Math.max(o,Math.min(I,S));h(D)},j=()=>{d.current&&(d.current=!1,document.body.style.cursor="",document.body.style.userSelect="")};return window.addEventListener("mousemove",u),window.addEventListener("mouseup",L),window.addEventListener("touchmove",_,{passive:!1}),window.addEventListener("touchend",j),()=>{window.removeEventListener("mousemove",u),window.removeEventListener("mouseup",L),window.removeEventListener("touchmove",_),window.removeEventListener("touchend",j)}},[o,r,i]);const k=u=>{u.preventDefault(),u.stopPropagation(),d.current=!0,g.current=l,"touches"in u?m.current=u.touches[0].clientX:m.current=u.clientX,document.body.style.cursor="col-resize",document.body.style.userSelect="none"};return n.jsxs(nl,{ref:b,$side:i,style:{width:`${l}px`,...a},"data-testid":c,children:[e,n.jsx(ol,{$side:i,onMouseDown:k,onTouchStart:k,"data-testid":c&&`${c}-resize-handle`})]})},nl=f.div`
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
`,ol=f.div`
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
`,On=(e,t)=>{if(t===null)return null;if(e==="")return t;if(typeof t!="object")return;const o=e.split("."),r=o[0],i=o.slice(1).join(".");return Object.prototype.hasOwnProperty.call(t,r)?On(i,t[r]):void 0},rl=new Map([["raw","raw"],["canonical","canonical"],["demo.svg","demo"],["points","points"],["units","units"]]),il=[["outlines.","outline"],["cases.","case"],["pcbs.","pcb"]],sl=e=>{var t;return rl.get(e)??((t=il.find(([o])=>e.startsWith(o)))==null?void 0:t[1])??"other"},al=(e,t,o,r="")=>{let i=t,a=o,c=null;e&&(c=On(i,e),c===void 0&&i!=="demo.svg"&&(i="demo.svg",a="svg",c=On(i,e)));let l="";switch(a){case"svg":case"kicad_pcb":case"dsn":case"ses":l=typeof c=="string"?c:"";break;case"stl":l=typeof c=="string"||c instanceof ArrayBuffer||ArrayBuffer.isView(c)?c:"";break;case"jscad":l=typeof(c==null?void 0:c.jscad)=="string"?c.jscad:"";break;case"yaml":l=we.dump(c);break;case"txt":l=r;break;default:l=""}return{key:i,extension:a,content:l}};function Vi(){if(typeof navigator<"u"){if("userAgentData"in navigator&&navigator.userAgentData){const e=navigator.userAgentData;if(e.platform&&/mac/i.test(e.platform))return!0}if(/Mac|iPhone|iPad|iPod/i.test(navigator.userAgent))return!0}return!1}const cl=f.input.attrs(e=>({type:"text",$size:e.$size||"0.5em"}))`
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
`,ll=f.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`,dl=f.label`
  display: flex;
  flex-direction: column;
  flex: 1;
  cursor: ${e=>e.$disabled?"not-allowed":"pointer"};
  user-select: none;
  text-align: left;
`,ul=f.span`
  color: ${s.colors.text};
  font-size: ${s.fontSizes.base};
  font-weight: ${s.fontWeights.semiBold};
`,pl=f.span`
  color: ${s.colors.textDarker};
  font-size: ${s.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,fl=f.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,hl=f.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: ${e=>e.$disabled?"not-allowed":"pointer"};
  opacity: ${e=>e.$disabled?.5:1};
`,gl=f.input`
  opacity: 0;
  width: 0;
  height: 0;
`,ml=f.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?s.colors.accent:s.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,bl=f.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?"18px":"2px"};
  width: 16px;
  height: 16px;
  background-color: ${s.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,Ge=({optionId:e,label:t,description:o,setSelected:r,checked:i,disabled:a=!1,"aria-label":c})=>n.jsxs(ll,{children:[n.jsxs(dl,{htmlFor:e,$disabled:a,children:[n.jsx(ul,{children:t}),o&&n.jsx(pl,{children:o})]}),n.jsx(fl,{children:n.jsxs(hl,{$disabled:a,htmlFor:e,children:[n.jsx(gl,{type:"checkbox",id:e,checked:i,disabled:a,onChange:l=>r(l.target.checked),"data-testid":`option-${e}`,"aria-label":c}),n.jsx(ml,{$checked:i}),n.jsx(bl,{$checked:i})]})})]}),Ze=f.button`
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
`,ht=f.h4`
  font-size: ${s.fontSizes.sm};
  font-weight: ${s.fontWeights.semiBold};
  color: ${s.colors.textDarker};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 1.5rem 0.5rem 0.5rem 0.5rem;

  &:first-of-type {
    margin-top: 0.5rem;
  }
`,Qe=f.div`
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
`,wl=f.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`,xl=f.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  user-select: none;
  text-align: left;
`,yl=f.span`
  color: ${s.colors.text};
  font-size: ${s.fontSizes.base};
  font-weight: ${s.fontWeights.semiBold};
`,Mn=f.span`
  color: ${s.colors.textDarker};
  font-size: ${s.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,kl=f(Mn)`
  color: ${s.colors.warningDark};
`,vl=f.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,_l=({isAvailable:e,isInstalled:t,isInstalling:o,onInstall:r})=>{let i,a;return t?(i=n.jsx(Mn,{children:"The application is installed and available offline."}),a=n.jsx(me,{size:"sm",disabled:!0,"data-testid":"pwa-installed-button",children:"Installed"})):e?(i=n.jsx(Mn,{children:"Install the app locally to access it offline without network connectivity."}),o?a=n.jsx(me,{size:"sm",disabled:!0,"data-testid":"pwa-installing-button",children:"Installing..."}):a=n.jsx(me,{size:"sm",onClick:r,"data-testid":"pwa-install-button",children:"Install App"})):(i=n.jsx(kl,{children:"PWA installation is not supported by your browser or environment."}),a=n.jsx(me,{size:"sm",disabled:!0,"data-testid":"pwa-unavailable-button",children:"Unavailable"})),n.jsxs(wl,{children:[n.jsxs(xl,{children:[n.jsx(yl,{children:"Offline App"}),i]}),n.jsx(vl,{children:a})]})},jl=(e,t,o,r)=>{const i={config:e,...t&&t.length>0?{injections:t}:{},guiVersion:qt.version,ergogenVersion:qn("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935")},a=JSON.stringify(i);return ui.compressToEncodedURIComponent(a)},$l=()=>new URLSearchParams(window.location.search).get("debug")!==null,Cl=e=>{var o;const t=$l();try{const r=ui.decompressFromEncodedURIComponent(e);if(!r)return console.error("[Share] DECODE_ERROR: Failed to decompress encoded string"),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. The encoded data could not be decompressed."};let i;try{i=JSON.parse(r)}catch(c){return console.error("[Share] DECODE_ERROR: Failed to parse decompressed JSON",{parseError:c,decompressedLength:r.length,decompressedPreview:r.substring(0,100)}),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. The decompressed data is not valid JSON."}}if(!i||typeof i!="object"||!("config"in i)||typeof i.config!="string")return console.error("[Share] VALIDATION_ERROR: Invalid object structure",{parsed:i,hasConfig:i&&typeof i=="object"&&"config"in i,configType:i&&typeof i=="object"&&"config"in i?typeof i.config:"N/A"}),{success:!1,error:"VALIDATION_ERROR",message:"The shared configuration link does not contain a valid configuration. The decoded data is missing required fields or has an invalid structure."};const a=i;return(!a.guiVersion||typeof a.guiVersion!="string")&&(a.guiVersion="0.9.0"),(!a.ergogenVersion||typeof a.ergogenVersion!="string")&&(a.ergogenVersion="github:ergogen/ergogen#v4.2.1"),"injections"in a&&a.injections!==void 0&&(!Array.isArray(a.injections)||!a.injections.every(c=>Array.isArray(c)&&c.length===3&&typeof c[0]=="string"&&typeof c[1]=="string"&&typeof c[2]=="string"))?(console.error("[Share] VALIDATION_ERROR: Invalid injections structure",{injections:a.injections,isArray:Array.isArray(a.injections)}),{success:!1,error:"VALIDATION_ERROR",message:"The shared configuration link contains invalid injections data. Injections must be an array of [type, name, content] tuples."}):(t&&console.log("[Share] DEBUG: Decoded configuration object",{configLength:a.config.length,hasInjections:a.injections!==void 0,injectionsCount:((o=a.injections)==null?void 0:o.length)??0,fullObject:a}),{success:!0,config:a})}catch(r){return console.error("[Share] DECODE_ERROR: Unexpected error during decoding",{error:r,errorMessage:r instanceof Error?r.message:String(r),errorStack:r instanceof Error?r.stack:void 0}),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. An unexpected error occurred while decoding."}}},Sl=e=>{const{config:t,injections:o,canonical:r}=e;let i=o;if(r&&o&&o.length>0){const h=qi(r);i=El(o,h)}const a=i&&i.length>0?i:void 0,c=jl(t,a);return`${window.location.origin+window.location.pathname}#${c}`},Ji=()=>{const e=window.location.hash;if(!e||e.length<=1)return null;const t=e.substring(1);return Cl(t)},qi=e=>{const t=new Set,o=new Set,r=new Set;if(!e||typeof e!="object")return{footprints:t,templates:o,outlines:r};const i=e;if(i.pcbs&&typeof i.pcbs=="object"){for(const a of Object.values(i.pcbs))if(!(!a||typeof a!="object")&&(typeof a.template=="string"&&o.add(a.template),a.footprints&&typeof a.footprints=="object"))for(const c of Object.values(a.footprints))c&&typeof c.what=="string"&&t.add(c.what)}if(i.outlines&&typeof i.outlines=="object")for(const a of Object.values(i.outlines)){if(!a||typeof a!="object")continue;const c=Array.isArray(a)?a:Object.values(a);for(const l of c){const h=l;h&&typeof h.what=="string"&&r.add(h.what)}}return{footprints:t,templates:o,outlines:r}},El=(e,t)=>!e||e.length===0?[]:e.filter(o=>{const[r,i]=o;return r==="footprint"?t.footprints.has(i):r==="template"?t.templates.has(i):r==="outline"?t.outlines.has(i):!0}),Sr=async(e,t,o,r)=>{try{await navigator.clipboard.writeText(e),t(!0),r==null||r(),o.current&&clearTimeout(o.current),o.current=setTimeout(()=>{t(!1)},2500)}catch(i){console.error("Failed to copy shareable URI to clipboard:",i);try{const a=document.createElement("textarea");a.value=e,a.style.position="fixed",a.style.opacity="0",document.body.appendChild(a),a.select();const c=document.execCommand("copy");if(document.body.removeChild(a),!c){console.error("Fallback copy method was rejected by the browser.");return}t(!0),r==null||r(),o.current&&clearTimeout(o.current),o.current=setTimeout(()=>{t(!1)},2500)}catch(a){console.error("Fallback copy method also failed:",a)}}},Yi=({config:e,injections:t,onClose:o,"data-testid":r})=>{const i=pi.useMemo(()=>t||[],[t]),[a,c]=p.useState(1),[l,h]=p.useState(!0),[d,m]=p.useState(!1),[g,b]=p.useState(null),[y,k]=p.useState(""),[u,L]=p.useState([]),[_,j]=p.useState(!1),[R,P]=p.useState(!1),z=p.useRef(null),I=p.useRef(null);p.useEffect(()=>{if(!l||_||i.length===0||a!==1)return;let $=!0;m(!0),b(null);const N=Vn();if(!N){b("Could not initialize background worker."),m(!1);return}return N.onmessage=T=>{var J;if(!$)return;const O=T.data;if(O.type==="success"){const ee=(J=O.results)==null?void 0:J.canonical,{footprints:de,templates:F,outlines:K}=qi(ee),W=i.map(([q,Q,Y])=>{let oe;return q==="footprint"?oe=de.has(Q):q==="template"?oe=F.has(Q):q==="outline"?oe=K.has(Q):oe=!0,{type:q,name:Q,content:Y,checked:oe,isEligible:oe}}).filter(q=>q.isEligible).map(({type:q,name:Q,content:Y,checked:oe})=>({type:q,name:Q,content:Y,checked:oe}));L(W),j(!0)}else O.type==="error"&&b(O.error||"Failed to analyze configuration.");m(!1),N.terminate()},N.onerror=()=>{$&&(b("Worker encountered an error during analysis."),m(!1),N.terminate())},N.postMessage({type:"generate",inputConfig:e,injectionInput:i,requestId:`share-analysis-${Date.now()}`,options:{debug:!0}}),()=>{$=!1,N.terminate()}},[l,_,i,e,a]);const S=p.useRef(0);S.current=l?u.filter($=>$.checked).length:0;const D=p.useCallback($=>{B("share_link_copied",{has_injections:S.current>0,injections_count:S.current,source:$})},[]);p.useEffect(()=>{a===2&&y&&Sr(y,P,I,()=>{D("auto")})},[y,a,D]),p.useEffect(()=>{const $=N=>{N.key==="Escape"&&o()};return window.addEventListener("keydown",$),()=>{window.removeEventListener("keydown",$)}},[o]),p.useEffect(()=>{a===2&&z.current&&(z.current.focus(),z.current.select())},[a]),p.useEffect(()=>{const $=I;return()=>{$.current&&clearTimeout($.current)}},[]);const M=$=>{L(N=>N.map((T,O)=>O===$?{...T,checked:!T.checked}:T))},A=()=>{const $=l?u.filter(O=>O.checked):[],N=$.length>0?$.map(O=>[O.type,O.name,O.content]):void 0,T=Sl({config:e,injections:N});k(T),c(2)},x=()=>{Sr(y,P,I,()=>{D("button")})};return n.jsx(Il,{"data-testid":r,onClick:$=>{$.target===$.currentTarget&&o()},children:n.jsxs(Pl,{"data-testid":r&&`${r}-box`,onClick:$=>$.stopPropagation(),children:[n.jsx(Rl,{onClick:o,"data-testid":r&&`${r}-close`,"aria-label":"Close dialog",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})}),a===1?n.jsxs(n.Fragment,{children:[n.jsx(Er,{children:"Share Configuration"}),n.jsx(Ir,{children:"Configure what content should be included when sharing your keyboard design."}),n.jsx(Ll,{children:n.jsxs(Dl,{htmlFor:"include-libraries-toggle",children:[n.jsx(zl,{id:"include-libraries-toggle",type:"checkbox",checked:l,onChange:$=>{const N=$.target.checked;h(N),N||(m(!1),b(null))},"aria-label":"Include custom libraries"}),n.jsx(Al,{$checked:l}),n.jsx("span",{children:"Include custom libraries"})]})}),l&&n.jsxs(n.Fragment,{children:[d&&n.jsxs(Nl,{children:[n.jsx(Ol,{}),n.jsx("span",{children:"Analyzing configuration..."})]}),g&&n.jsx(Ml,{children:g}),!d&&!g&&i.length===0&&n.jsx(Pr,{children:"No custom libraries loaded."}),!d&&!g&&i.length>0&&u.length===0&&n.jsx(Pr,{children:"No custom footprints or libraries are used in this configuration."}),!d&&!g&&u.length>0&&n.jsx(Wl,{children:u.map(($,N)=>n.jsxs(Fl,{children:[n.jsx(Ul,{id:`injection-${$.name}`,type:"checkbox",checked:$.checked,onChange:()=>M(N),"aria-label":$.name}),n.jsx(Tl,{$type:$.type,children:$.type}),n.jsx(Bl,{htmlFor:`injection-${$.name}`,children:$.name})]},`${$.type}-${$.name}`))})]}),n.jsx(Rr,{children:n.jsx(Gl,{onClick:A,disabled:d,children:"Share"})})]}):n.jsxs(n.Fragment,{children:[n.jsx(Er,{children:"Shareable Configuration Link"}),n.jsx(Ir,{children:"Share this link with others to let them view and use your keyboard configuration, including all of your custom footprints."}),n.jsxs(Kl,{children:[n.jsx(Hl,{ref:z,type:"text",value:y,readOnly:!0,"data-testid":r&&`${r}-input`,"aria-label":"Share link"}),n.jsx(Rr,{children:n.jsxs(Vl,{onClick:x,"data-testid":r&&`${r}-copy`,"aria-label":R?"Link copied":"Copy link",children:[n.jsx("span",{className:"material-symbols-outlined",children:R?"check":"content_copy"}),R?"Link copied":"Copy link"]})})]})]})]})})},Il=f.div`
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
`,Pl=f.div`
  background-color: ${s.colors.backgroundLight};
  border: 1px solid ${s.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 600px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  position: relative;
`,Rl=f.button`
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
`,Er=f.h2`
  margin: 0 0 1rem 0;
  font-size: ${s.fontSizes.h3};
  color: ${s.colors.text};
  padding-right: 3rem;
`,Ir=f.p`
  margin: 0 0 1.5rem 0;
  font-size: ${s.fontSizes.base};
  color: ${s.colors.textDark};
  line-height: 1.5;
`,Ll=f.div`
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
`,Dl=f.label`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  user-select: none;
  font-family: ${s.fonts.body};
  font-size: ${s.fontSizes.base};
  color: ${s.colors.text};
`,zl=f.input`
  opacity: 0;
  width: 0;
  height: 0;
  position: absolute;
`,Al=f.span`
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
`,Nl=f.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 1.5rem 0;
  color: ${s.colors.textDark};
`,Ol=f.div`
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
`,Ml=f.p`
  color: ${s.colors.error};
  font-size: ${s.fontSizes.sm};
  margin: 1rem 0;
  padding: 0.75rem;
  background-color: ${s.colors.errorDark}22;
  border: 1px solid ${s.colors.error};
  border-radius: 6px;
`,Pr=f.p`
  color: ${s.colors.textDarker};
  font-size: ${s.fontSizes.sm};
  margin: 1rem 0;
  font-style: italic;
`,Wl=f.div`
  max-height: 200px;
  overflow-y: auto;
  border: 1px solid ${s.colors.border};
  border-radius: 6px;
  background-color: ${s.colors.backgroundLighter};
  margin: 1rem 0 1.5rem 0;
  padding: 0.5rem;
`,Fl=f.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem;
  border-radius: 4px;
  transition: background-color 0.15s ease;

  &:hover {
    background-color: ${s.colors.backgroundLight};
  }
`,Ul=f.input`
  cursor: pointer;
  width: 16px;
  height: 16px;
  accent-color: ${s.colors.accent};
`,Bl=f.label`
  cursor: pointer;
  flex: 1;
  color: ${s.colors.text};
  font-size: ${s.fontSizes.sm};
  user-select: none;
`,Tl=f.span`
  font-size: ${s.fontSizes.xs};
  font-weight: ${s.fontWeights.bold};
  padding: 2px 6px;
  border-radius: 4px;
  text-transform: uppercase;
  color: ${s.colors.white};
  background-color: ${e=>{switch(e.$type){case"footprint":return"#007bff";case"outline":return"#e83e8c";case"template":return"#fd7e14";default:return s.colors.border}}};
`,Gl=f.button`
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
`,Kl=f.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: stretch;
`,Rr=f.div`
  display: flex;
  justify-content: center;
  width: 100%;

  @media (min-width: 500px) {
    width: auto;
  }
`,Hl=f.input`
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
`,Vl=f.button`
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
`,Xn=[{key:"trackWidthMm",label:"Track width"},{key:"clearanceMm",label:"Clearance"},{key:"viaDiameterMm",label:"Via diameter"},{key:"viaDrillMm",label:"Via drill"},{key:"edgeClearanceMm",label:"Edge clearance"},{key:"holeClearanceMm",label:"Hole clearance"},{key:"minNeckWidthMm",label:"Min neck width"},{key:"minTrackWidthMm",label:"Min track width"},{key:"minClearanceMm",label:"Min clearance"},{key:"minViaDiameterMm",label:"Min via diameter"},{key:"minViaDrillMm",label:"Min via drill"}],Zn=[{key:"maxPasses",label:"Max passes",min:1,max:2e3},{key:"timeLimitSeconds",label:"Time limit (s)",min:10,max:1800},{key:"seed",label:"Seed",min:0,max:2147483647}],Jl=e=>{const t=e.toFixed(2);return Number(t)===e?t:String(e)},Lr=e=>({...Object.fromEntries(Xn.map(({key:t})=>[t,Jl(e[t])])),...Object.fromEntries(Zn.map(({key:t})=>[t,String(e[t])])),extraRulesJson:e.extraRulesJson}),Dr=e=>e.trim()===""?Number.NaN:Number(e),gt=e=>Math.round(e*1e3),zr=e=>{const t={},o={};for(const{key:m,label:g}of Xn){const b=Dr(e[m]);Number.isFinite(b)&&gt(b)>=1?o[m]=b:t[m]=`${g} must be a number of at least 0.001 mm.`}for(const{key:m,label:g,min:b,max:y}of Zn){const k=Dr(e[m]);Number.isInteger(k)&&k>=b&&k<=y?o[m]=k:t[m]=`${g} must be a whole number from ${b} to ${y}.`}const{viaDrillMm:r,viaDiameterMm:i,minViaDrillMm:a,minViaDiameterMm:c}=o;r!==void 0&&i!==void 0&&gt(r)>=gt(i)&&(t.viaDrillMm="The via drill must be smaller than the via diameter."),a!==void 0&&c!==void 0&&gt(a)>=gt(c)&&(t.minViaDrillMm="The min via drill must be smaller than the min via diameter.");const{minNeckWidthMm:l,trackWidthMm:h}=o;l!==void 0&&h!==void 0&&l>h&&(t.minNeckWidthMm="The min neck width must not be wider than the track width.");const d=qa(e.extraRulesJson).error;return d!==void 0&&(t.extraRulesJson=d),Object.keys(t).length>0?{errors:t}:{settings:{...o,extraRulesJson:e.extraRulesJson},errors:t}},ql=f.p`
  margin: 0;
  padding: 0.75rem 1rem 0;
  color: ${s.colors.textDarker};
  font-size: ${s.fontSizes.sm};
  line-height: 1.4;
`,Ar=f.h5`
  margin: 0;
  padding: 0.75rem 1rem 0;
  color: ${s.colors.text};
  font-size: ${s.fontSizes.sm};
  font-weight: ${s.fontWeights.semiBold};
`,Nr=f.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
  gap: 0.75rem;
  padding: 0.5rem 1rem 0;
`,Wn=f.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
`,Or=f.label`
  color: ${s.colors.textDark};
  font-size: ${s.fontSizes.sm};
`,Xi=`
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
`,Yl=f.input`
  ${Xi}
`,Xl=f.textarea`
  ${Xi}
  min-height: 6rem;
  font-family: ${s.fonts.code};
  resize: vertical;
`,Mr=f.span`
  color: ${s.colors.error};
  font-size: ${s.fontSizes.sm};
`,Zl=f.details`
  padding: 0.75rem 1rem 0;
  color: ${s.colors.textDark};
  font-size: ${s.fontSizes.sm};

  summary {
    cursor: pointer;
    color: ${s.colors.text};
    font-weight: ${s.fontWeights.semiBold};
  }

  ${Wn} {
    margin-top: 0.5rem;
  }
`,Ql=f.div`
  display: flex;
  justify-content: flex-end;
  padding: 0.75rem 1rem;
`,ed=f.button`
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
`,td=({settings:e,onChange:t,onReset:o})=>{const[r,i]=p.useState(()=>Lr(e)),a=p.useId(),{errors:c}=zr(r),l=(g,b)=>{const y={...r,[g]:b};i(y);const k=zr(y);k.settings&&t(k.settings)},h=()=>{i(Lr(Pe)),o()},d=(g,b,y)=>{const k=`${a}-${g}`,u=`${k}-error`;return n.jsxs(Wn,{children:[n.jsx(Or,{htmlFor:k,children:b}),n.jsx(Yl,{id:k,type:"number",inputMode:"decimal",min:y.min,max:y.max,step:y.step,value:r[g],"aria-invalid":c[g]!==void 0,"aria-describedby":c[g]?u:void 0,onChange:L=>l(g,L.target.value)}),c[g]&&n.jsx(Mr,{id:u,children:c[g]})]},g)},m=`${a}-extraRulesJson`;return n.jsxs(Qe,{children:[n.jsx(ql,{children:"The rules of the routed tracks and vias. The defaults are the two-layer capabilities of JLCPCB."}),n.jsx(Ar,{children:"Rules (mm)"}),n.jsx(Nr,{children:Xn.map(({key:g,label:b})=>d(g,b,{min:.001,step:.01}))}),n.jsx(Ar,{children:"Router"}),n.jsx(Nr,{children:Zn.map(({key:g,label:b,min:y,max:k})=>d(g,b,{min:y,max:k,step:1}))}),n.jsxs(Zl,{children:[n.jsx("summary",{children:"Advanced rules (JSON)"}),n.jsxs(Wn,{children:[n.jsx(Or,{htmlFor:m,children:"Autorouter rule options laid over the rules above"}),n.jsx(Xl,{id:m,value:r.extraRulesJson,placeholder:'{"allowStackedVias": false}',spellCheck:!1,"aria-invalid":c.extraRulesJson!==void 0,"aria-describedby":c.extraRulesJson?`${m}-error`:void 0,onChange:g=>l("extraRulesJson",g.target.value)}),c.extraRulesJson&&n.jsx(Mr,{id:`${m}-error`,children:c.extraRulesJson})]})]}),n.jsx(Ql,{children:n.jsx(ed,{type:"button",onClick:h,children:"Reset to JLCPCB Defaults"})})]})},nd=e=>e.replace(/[/\\?%*:|"<>]/g,"_")||"Untitled",Wr=(e,t)=>{const o=nd(t);let r=o,i=1;for(;e.has(r);)r=`${o}_${i}`,i++;return e.add(r),r},Fn=(e,t)=>{const o=new Map;for(const r of t){const[i,a,c]=r;let l="footprints";i==="outline"?l="outlines":i==="template"&&(l="templates");const h=e.folder(l);if(h){const d=a.split("/"),m=d.pop();let g=h,b=l;for(const y of d){const k=`${b}/${y}`;let u=o.get(k);u||(u=g.folder(y)||g,o.set(k,u)),g=u,b=k}m&&g.file(`${m}${Yn(i,c)}`,c)}}},Zi=(e,t,o,r,i)=>{var a;if((a=o.demo)!=null&&a.svg&&e.file("demo.svg",o.demo.svg),o.outlines){let c=null;for(const[l,h]of Object.entries(o.outlines))(r||!l.startsWith("_"))&&(h.dxf||h.svg)&&(c||(c=e.folder("outlines")),c&&(h.dxf&&c.file(`${l}.dxf`,h.dxf),h.svg&&c.file(`${l}.svg`,h.svg)))}if(o.pcbs&&Object.keys(o.pcbs).length>0){const c=e.folder("pcbs");if(c){for(const[l,h]of Object.entries(o.pcbs)){const d=l.endsWith(".kicad_pcb")?l:`${l}.kicad_pcb`;c.file(d,h)}if(r){for(const[l,h]of Object.entries(o.pcbDsns??{}))c.file(`${l}.dsn`,h);for(const[l,h]of Object.entries(o.pcbSess??{}))c.file(`${l}.ses`,h)}}}if(o.cases){let c=null;for(const[l,h]of Object.entries(o.cases)){const d=!!h.jscad,m=i&&!!h.stl;(d||m)&&(c||(c=e.folder("cases")),c&&(h.jscad&&c.file(`${l}.jscad`,h.jscad),m&&h.stl&&c.file(`${l}.stl`,h.stl)))}}if(r){const c=e.folder("debug");if(c){c.file("raw.txt",t);for(const[l,h]of Object.entries(o))["canonical","points","units"].includes(l)&&c.file(`${l}.yaml`,JSON.stringify(h,null,2))}}},Un=async(e,t)=>{const o=await e.generateAsync({type:"blob",compression:"DEFLATE",compressionOptions:{level:9}}),r=new Date().toISOString().replace(/[:.]/g,"-").split("T")[0];ks.saveAs(o,`${t}-${r}.zip`)},Qi=async(e,t,o,r,i)=>{const a=new Hn;a.file("config.yaml",t);const c=a.folder("outputs");c&&Zi(c,t,e,r,i),o&&o.length>0&&Fn(a,o),await Un(a,"ergogen")},od=f.span`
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
`;function rd(){return n.jsx(n.Fragment,{children:n.jsxs("span",{children:[Vi()?"⌘":"Ctrl"," ⏎"]})})}const id=f.div`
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
`,sd=f.div`
  flex-grow: 1;
`,Fr=f(Ze)`
  display: none;

  @media (max-width: 475px) {
    display: flex;
  }
`,ad=f.button`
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
`,Ur=f.div`
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  width: 100%;
  flex-grow: 1;
`,cd=f.div`
  display: flex;
  gap: 10px;
  align-items: stretch;
  padding: 10px;

  @media (max-width: 639px) {
    display: none;
  }
`,ld=f.div`
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  height: 100%;
  overflow: hidden;
  padding: 0;
`,Br=f(tl)`
  height: 100%;
`,dd=f.div`
  height: 100%;
  overflow-y: auto;
`,ud=f(ic)`
  position: relative;
  flex-grow: 1;
  min-height: 0;
`,pd=f.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
`,fd=f.div`
  height: 100%;
  overflow-y: auto;
  padding: 0.5rem;

  @media (min-width: 640px) {
    padding: 1rem;
  }
`,hd=f.p`
  margin: 0;
  padding: 0 1rem 0.75rem;
  color: ${s.colors.textDarker};
  font-size: ${s.fontSizes.sm};
  line-height: 1.4;
`,gd=f.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (min-width: 640px) {
    display: none;
  }
`,md=f.button`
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
`,Tr=f.div`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100%;
  display: flex;
  flex-direction: row;

  @media (max-width: 639px) {
    width: ${e=>e.$fullWidth?"100%":"auto"};
  }
`,Gr=f.div`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100%;
`,bd=f.div`
  display: flex;
  height: 100%;
  min-height: 0;
  width: 100%;
`,wd=({pwaState:e})=>{const t=()=>Math.max(200,window.innerWidth*.33),o=()=>Math.max(150,window.innerWidth*.15),r=()=>Math.max(350,window.innerWidth*.15),[i,a]=p.useState({key:"demo.svg",extension:"svg",content:""}),[c,l]=p.useState(!1),h=A=>{a(A),u!=null&&u.showConfig||u==null||u.setShowDownloads(!1)},[d,m]=p.useState({key:-1,type:"",name:"",content:""}),[g,b]=p.useState(!1),[y,k]=p.useState(window.innerWidth<=639),u=$e(),L=!0;p.useEffect(()=>{const A=()=>{k(window.innerWidth<=639)};return window.addEventListener("resize",A),()=>window.removeEventListener("resize",A)},[]),vs(Vi()?"meta+enter":"ctrl+enter",A=>{var x,$;($=(x=A==null?void 0:A.target)==null?void 0:x.closest)!=null&&$.call(x,".monaco-editor")||u&&(B("shortcut_used",{action:"generate"}),u.generateNow(Nn(u),u.injectionInput,{pointsonly:!1,isManual:!0}))},{enableOnFormTags:!0,preventDefault:!0,ignoreEventWhen:A=>{var x,$;return!!(($=(x=A.target)==null?void 0:x.closest)!=null&&$.call(x,".monaco-editor"))}}),p.useEffect(()=>{if(d.key===-1||d.name===""||d.content==="")return;const A=[d.type,d.name,d.content];let x=[];Array.isArray(u==null?void 0:u.injectionInput)&&(x=[...u.injectionInput]);const $=x.length;if($===0||$===d.key)x.push(A),m({...d,key:$});else{const N=x[d.key];if(N[0]===d.type&&N[1]===d.name&&N[2]===d.content)return;x=x.map((T,O)=>O===d.key?A:T)}u==null||u.setInjectionInput(x)},[u,d]);const _=Nn(u),j=al(u==null?void 0:u.results,i.key,i.extension,_),R=p.useRef(null),P=!!(u!=null&&u.results);if(p.useEffect(()=>{if(!P){R.current=null;return}if(!j.key||!j.extension)return;const A=`${j.key}|${j.extension}`;R.current!==A&&(R.current=A,B("preview_loaded",{preview_type:j.extension,preview_kind:sl(j.key)}))},[j.key,j.extension,P]),!u)return null;const z=A=>{const x={...d,name:A.target.value};m(x)},I=A=>{if(!Array.isArray(u==null?void 0:u.injectionInput))return;B("injection_deleted",{injection_type:ji(A.type)});const x=[...u.injectionInput].filter(($,N)=>N!==A.key);if(u.setInjectionInput(x),d.key===A.key)m({key:-1,type:"",name:"",content:""});else if(d.key>=A.key){const $={...d,key:d.key-1};m($)}},S=()=>{var N;const A=((N=u.getRealtimeConfigInput)==null?void 0:N.call(u))??u.configInput;if(A===void 0)return;B("download_button_clicked",{download_type:"yaml",source:"editor"});const x=document.createElement("a"),$=new Blob([A],{type:"text/yaml"});x.href=URL.createObjectURL($),x.download="config.yaml",document.body.appendChild(x),x.click(),URL.revokeObjectURL(x.href),document.body.removeChild(x)},D=()=>{var A,x;_&&(B("share_button_clicked",{has_injections:!!((A=u.injectionInput)!=null&&A.length),injections_count:((x=u.injectionInput)==null?void 0:x.length)||0,source:"subheader"}),l(!0))},M=()=>{var A,x,$;!u.results||!_||u.isGenerating||u.isJscadConverting||(B("archive_single_downloaded",{has_injections:!!((A=u.injectionInput)!=null&&A.length),injections_count:((x=u.injectionInput)==null?void 0:x.length)||0,stored_configs_count:(($=u.configs)==null?void 0:$.length)||0,source:"subheader"}),Qi(u.results,_,u.injectionInput,u.debug,u.stlPreview))};return n.jsxs(n.Fragment,{children:[c&&n.jsx(Yi,{config:_,injections:u.injectionInput||[],onClose:()=>l(!1)}),n.jsxs(ld,{children:[!u.showSettings&&n.jsxs(id,{children:[n.jsx(Ze,{className:u.showConfig?"active":"",onClick:()=>u.setShowConfig(!0),"aria-label":"Show configuration panel","data-testid":"mobile-config-button",children:"Config"}),n.jsx(Ze,{className:u.showConfig?"":"active",onClick:()=>u.setShowConfig(!1),"aria-label":"Show outputs panel","data-testid":"mobile-outputs-button",children:"Outputs"}),n.jsx(sd,{}),u.showConfig&&n.jsxs(n.Fragment,{children:[n.jsx(ad,{onClick:()=>u.generateNow(_,u.injectionInput,{pointsonly:!1,isManual:!0}),"aria-label":"Generate configuration","data-testid":"mobile-generate-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"refresh"})}),n.jsx(Fr,{onClick:D,disabled:!_,"aria-label":"Share configuration","data-testid":"mobile-share-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"share"})}),n.jsx(Ze,{onClick:S,"aria-label":"Download configuration","data-testid":"mobile-download-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]}),!u.showConfig&&n.jsxs(n.Fragment,{children:[n.jsx(Fr,{onClick:M,disabled:u.isGenerating||u.isJscadConverting,"aria-label":"Download archive of all generated files","data-testid":"mobile-download-outputs-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"archive"})}),n.jsx(Ze,{onClick:()=>u.setShowDownloads(!u.showDownloads),"aria-label":u.showDownloads?"Hide downloads panel":"Show downloads panel","data-testid":"mobile-downloads-toggle-button",children:n.jsx("span",{className:"material-symbols-outlined",children:u.showDownloads?"expand_content":"collapse_content"})})]})]}),n.jsx(bd,{children:u.showSettings?n.jsxs(n.Fragment,{children:[n.jsx(vn,{initialWidth:r(),minWidth:150,maxWidth:"70%",side:"left","data-testid":"settings-panel",style:{display:g&&y?"none":void 0},children:n.jsxs(fd,{children:[n.jsxs(pd,{children:[n.jsx(ht,{children:"General"}),n.jsxs(Qe,{children:[n.jsx(Ge,{optionId:"autogen",label:"Auto-generate",description:"Automatically generate new outputs and update previews on changes.",setSelected:u.setAutoGen,checked:u.autoGen,"aria-label":"Enable auto-generate"}),n.jsx(Ge,{optionId:"autogen3d",label:"Auto-generate PCB & 3D",description:"Build 3D models and PCB files during generation (can be slow).",setSelected:u.setAutoGen3D,checked:u.autoGen3D,"aria-label":"Enable auto-generate PCB and 3D (slow)"}),n.jsx(Ge,{optionId:"debug",label:"Debug",description:"Include debug files in the outputs.",setSelected:u.setDebug,checked:u.debug,"aria-label":"Enable debug mode"})]}),n.jsx(ht,{children:"Previews (Experimental)"}),n.jsxs(Qe,{children:[n.jsx(Ge,{optionId:"kicanvasPreview",label:"KiCad Preview",description:"Render interactive PCB layouts using KiCanvas.",setSelected:u.setKicanvasPreview,checked:u.kicanvasPreview,"aria-label":"Enable KiCad preview (experimental)"}),n.jsx(Ge,{optionId:"stlPreview",label:"STL Preview",description:"Render 3D preview of generated cases.",setSelected:u.setStlPreview,checked:u.stlPreview,"aria-label":"Enable STL preview (experimental)"})]}),n.jsx(ht,{children:"Experimental"}),n.jsxs(Qe,{children:[n.jsx(Ge,{optionId:"autorouting",label:"Autorouting",description:"Route the tracks of a KiCad 8 PCB in your browser, on demand, with the Autoroute button of the PCB in Outputs.",setSelected:u.setAutorouting,checked:u.autorouting,"aria-label":"Enable autorouting (experimental)"}),u.autorouting&&!u.autoGen3D&&n.jsx(hd,{children:"With Auto-generate PCB & 3D off, PCBs to route come only from Generate."})]}),u.autorouting&&n.jsx(td,{settings:u.autoroutingSettings,onChange:u.setAutoroutingSettings,onReset:u.resetAutoroutingSettings}),n.jsx(ht,{children:"Privacy"}),n.jsx(Qe,{children:n.jsx(Ge,{optionId:"sendUsageMetrics",label:"Send Usage Metrics",description:L?"Help improve Ergogen Web UI by sharing anonymous usage statistics.":"Unavailable: this copy of Ergogen Web UI was built without an analytics tag ID, so no usage statistics are sent.",setSelected:u.setSendUsageMetrics,checked:L&&u.sendUsageMetrics,disabled:!L,"aria-label":"Send usage metrics"})}),e&&n.jsxs(n.Fragment,{children:[n.jsx(ht,{children:"Offline"}),n.jsx(Qe,{children:n.jsx(_l,{isAvailable:e.isAvailable,isInstalled:e.isInstalled,isInstalling:e.isInstalling,onInstall:e.onInstall})})]})]}),n.jsx(Jc,{setInjectionToEdit:m,deleteInjection:I,injectionToEdit:d,onInjectionSelect:()=>b(!0),"data-testid":"injections-container"})]})}),n.jsx(Tr,{$fullWidth:g&&y,children:n.jsxs(Ur,{children:[y&&n.jsxs(gd,{children:[n.jsxs(Ut,{as:"h4",style:{marginTop:0},children:[d.type?d.type.charAt(0).toUpperCase()+d.type.slice(1):"Footprint"," ","name"]}),n.jsx(md,{onClick:()=>{b(!1),m({key:-1,type:"",name:"",content:""})},"aria-label":"Close editor","data-testid":"mobile-editor-close",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),!y&&n.jsxs(Ut,{as:"h4",children:[d.type?d.type.charAt(0).toUpperCase()+d.type.slice(1):"Footprint"," ","name"]}),n.jsx(cl,{value:d.name,onChange:z,disabled:d.key===-1,"aria-label":`${d.type?d.type.charAt(0).toUpperCase()+d.type.slice(1):"Footprint"} name`,"data-testid":"footprint-name-input"}),n.jsxs(Ut,{as:"h4",children:[d.type?d.type.charAt(0).toUpperCase()+d.type.slice(1):"Footprint"," ","code"]}),n.jsx(cc,{injection:d,setInjection:m,options:{readOnly:d.key===-1}})]})})]}):n.jsxs(n.Fragment,{children:[u.showConfig&&n.jsx(vn,{initialWidth:t(),minWidth:250,maxWidth:"60%",side:"left","data-testid":"config-panel",children:n.jsxs(Ur,{children:[n.jsx(ud,{"data-testid":"config-editor"}),n.jsxs(cd,{children:[n.jsx(_t,{onClick:()=>u.generateNow(_,u.injectionInput,{pointsonly:!1,isManual:!0}),"aria-label":"Generate configuration","data-testid":"generate-button",children:n.jsxs("span",{style:{display:"flex",alignItems:"center",width:"100%",justifyContent:"center"},children:[n.jsx("span",{children:"Generate"}),n.jsx(od,{children:rd()})]})}),n.jsx(Ze,{onClick:S,"aria-label":"Download configuration","data-testid":"download-config-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]})]})}),n.jsx(Tr,{$fullWidth:!u.showConfig,children:u.showDownloads?n.jsxs(n.Fragment,{children:[n.jsx(Gr,{children:n.jsx(Br,{"data-testid":`${j.key}-file-preview`,previewExtension:j.extension,previewKey:`${j.key}-${u.resultsVersion}`,previewContent:j.content})}),n.jsx(vn,{initialWidth:o(),minWidth:105,maxWidth:"30%",side:"right","data-testid":"downloads-panel",children:n.jsx(dd,{children:n.jsx(Cc,{setPreview:h,previewKey:j.key,"data-testid":"downloads-container"})})})]}):n.jsx(Gr,{children:n.jsx(Br,{"data-testid":`${j.key}-file-preview`,previewExtension:j.extension,previewKey:`${j.key}-${u.resultsVersion}`,previewContent:j.content})})})]})})]})]})},es=e=>`meta:
  engine: ${e}
units:
points:
  zones:
    matrix:
outlines:
pcbs:
cases:
`,Bn={label:"Empty YAML configuration",author:"ceoloide",value:es("4.3.0")},xd={label:"Absolem",author:"MrZealot",value:`meta:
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
    distance: 223.7529778`},yd={label:"Atreus",author:"MrZealot",value:`meta:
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
`},kd={label:"A. Dux",author:"tapioki",value:`meta:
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
`},vd={label:"Corney Island",author:"ceoloide",value:`meta:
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
          rotate: 90`},_d={label:"Wubbo",author:"cache.works",value:`meta:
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
`},jd={label:"Sweep-like",author:"jcmkk3",value:`meta:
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
`},$d={label:"Reviung41",author:"jcmkk3",value:`meta:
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
`},Cd={label:"Tiny20",author:"enzocoralc",value:`meta:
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
`},Sd={label:"Alpha",author:"jcmkk3",value:`meta:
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
`},Ed={label:"Plank",author:"cache.works",value:`meta:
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
`},Id={label:"Curly-45",author:"peterjc",value:`meta:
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
`},Pd={label:"Briefs 56",author:"ceoloide",value:`# Inspired by the Dygma Sonsei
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
`},Rd={label:"Willy 50",author:"ceoloide",value:`# Inspired by the Keychron Orca Echo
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
`},Ld=[Bn],Dd=[xd,yd],zd=[kd,vd,jd,$d,Cd],Ad=[_d,Sd,Ed,Id,Pd,Rd],Nd=[{label:"Empty configurations",options:Ld},{label:"Simple (points only)",options:Dd},{label:"Complete (with pcb)",options:zd},{label:"Miscellaneous",options:Ad}],Od=e=>{var r;const t=we.load(e.value),o=((r=t==null?void 0:t.meta)==null?void 0:r.engine)??(t==null?void 0:t["meta.engine"]);return o===null?void 0:o},ts=(e,t=St())=>{const o=Od(e);return o===void 0?!0:typeof o=="string"&&Zs(t,o)},Md=(e=St())=>Nd.map(t=>({...t,options:t.options.filter(o=>ts(o,e))})).filter(t=>t.options.length>0),Wd=e=>ts(Bn,e)?Bn.value:es(e),Fd=async e=>new Promise((t,o)=>{const r=new FileReader;r.onload=i=>{var a;(a=i.target)!=null&&a.result&&typeof i.target.result=="string"?t(i.target.result):o(new Error("Failed to read file as text"))},r.onerror=()=>o(new Error("Failed to read file")),r.readAsText(e)}),Ud=async e=>{const o=e.name.toLowerCase().split(".").pop(),r=o==="zip"||o==="ekb";if(Dn(e.size,r),o==="yaml"||o==="yml"||o==="json")return{config:await Fd(e),footprints:[],outlines:[],templates:[]};if(r){const i=await e.arrayBuffer(),a=await ra(i),c=a.injections.filter(d=>d.type==="footprint").map(d=>({name:d.name,content:d.content})),l=a.injections.filter(d=>d.type==="outline").map(d=>({name:d.name,content:d.content})),h=a.injections.filter(d=>d.type==="template").map(d=>({name:d.name,content:d.content}));return{config:a.config,footprints:c,outlines:l,templates:h}}else throw new Error("Unsupported file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb")},Tn=()=>n.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",fill:"currentColor",className:"bi bi-github",viewBox:"0 0 98 96",children:n.jsx("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z",fill:"currentColor"})}),Kr=()=>n.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 4.2333332 4.2333335",version:"1.1",fill:"currentColor",children:[n.jsxs("defs",{children:[n.jsxs("linearGradient",{id:"linearGradient6924-6",children:[n.jsx("stop",{style:{stopColor:"#ffffff",stopOpacity:0},offset:"0"}),n.jsx("stop",{offset:"0.49517274",style:{stopColor:"#ffffff",stopOpacity:.3}}),n.jsx("stop",{style:{stopColor:"#ffffff",stopOpacity:.3},offset:"1"})]}),n.jsx("linearGradient",{id:"linearGradient6918-3",x1:"42519.285",y1:"-7078.7891",x2:"42575.336",y2:"-6966.9307",gradientUnits:"userSpaceOnUse",href:"#linearGradient6924-6"})]}),n.jsxs("g",{transform:"matrix(0.06551432,0,0,0.06551432,-2.232417,-1.431776)",children:[n.jsx("path",{id:"path6733-5",style:{fontVariationSettings:"normal",opacity:1,vectorEffect:"none",fill:"url(#linearGradient6918-3)",fillOpacity:1,stroke:"none",strokeWidth:3.67846,strokeLinecap:"butt",strokeLinejoin:"miter",strokeMiterlimit:2,strokeDashoffset:0,strokeOpacity:1,paintOrder:"stroke markers fill",stopColor:"#000000",stopOpacity:1},d:"m 42519.285,-7078.7891 a 0.76086879,0.56791688 0 0 0 -0.738,0.6739 l 33.586,125.8886 a 87.182358,87.182358 0 0 0 39.381,-33.7636 l -71.565,-92.5196 a 0.76086879,0.56791688 0 0 0 -0.664,-0.2793 z",transform:"matrix(0.37058478,0,0,0.37058478,-15690.065,2662.0533)"}),n.jsx("path",{id:"path360787",style:{opacity:1,fill:"#ffffff",fillOpacity:1,strokeWidth:17.0055,paintOrder:"markers fill stroke",stopColor:"#000000"},d:"m 11249.461,-1883.6961 c -12.74,0 -23.067,10.3275 -23.067,23.0671 0,4.3335 1.22,8.5795 3.522,12.2514 l 19.232,-24.8636 c 0.138,-0.1796 0.486,-0.1796 0.624,0 l 19.233,24.8646 c 2.302,-3.6721 3.523,-7.9185 3.523,-12.2524 0,-12.7396 -10.327,-23.0671 -23.067,-23.0671 z",transform:"matrix(1.4006354,0,0,1.4006354,-15690.065,2662.0533)"})]})]}),Hr=()=>n.jsx("svg",{width:"16",height:"16",viewBox:"0 0 212 212",fill:"none",stroke:"currentColor",children:n.jsxs("g",{transform:"translate(6,6)",children:[n.jsx("path",{d:"M58 168 v-98 a50 50 0 0 1 50-50 h20",strokeWidth:"25"}),n.jsx("path",{d:"M58 168 v-30 a50 50 0 0 1 50-50 h20",strokeWidth:"25"}),n.jsx("circle",{cx:"142",cy:"20",r:"18",strokeWidth:"15"}),n.jsx("circle",{cx:"142",cy:"88",r:"18",strokeWidth:"15"}),n.jsx("circle",{cx:"58",cy:"180",r:"18",strokeWidth:"15"})]})}),Gn=f.div`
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
`,Bd=f.div`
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
`,Td=f.div`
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
`,Gd=f.div`
  background-color: ${s.colors.backgroundLight};
  border: 3px dashed ${s.colors.accent};
  border-radius: 8px;
  padding: 2rem;
  font-size: ${s.fontSizes.h3};
  color: ${s.colors.text};
  text-align: center;
`,Kd=f.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;

  @media (max-width: 640px) {
    padding: 1rem 0.5rem;
  }
`,Hd=f.h1`
  font-size: ${s.fontSizes.h1};
  text-align: center;
  margin-bottom: 1rem;
`,Vd=f.p`
  font-size: ${s.fontSizes.lg};
  text-align: center;
  margin-bottom: 3rem;
  color: ${s.colors.textDark};
`,Jd=f.div`
  display: flex;
  gap: 2rem;
  margin-bottom: 3rem;
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: 900px) {
    flex-direction: column;
    gap: 1.5rem;
  }
`,_n=f.div`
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
`,qd=f.div`
  display: flex;
  gap: 0.5rem;
  width: 100%;
  min-width: 0;

  button {
    flex-shrink: 0;
  }
`,Yd=f.div`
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
`,Xd=f.div`
  position: relative;
  display: flex;
  align-items: center;
  flex-shrink: 0;
  user-select: none;
`,Zd=f.button`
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
`,Qd=f.div`
  width: 1px;
  background-color: ${s.colors.border};
  margin: 0.75rem 0;
  flex-shrink: 0;
`,eu=f.input`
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
`,tu=f.div`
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
`,jn=f.div`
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
`,nu=f(me)`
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

  ${Gn} {
    margin-right: 0;
  }
`,ou=f.input`
  display: none;
`,Vr=f.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
`,Jr=f.div`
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
`,ru=f.img`
  width: 100%;
  height: 150px;
  object-fit: contain;
  padding: 8px;
  box-sizing: border-box;
  background-color: ${s.colors.backgroundLighter};
`,qr=f.div`
  padding: 1rem;
  font-weight: ${s.fontWeights.semiBold};
  text-align: center;
`,iu=f.div`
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
`,su=f.div`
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
`,au=()=>{const e=St(),t=p.useMemo(()=>Md(e).flatMap(E=>E.options).filter(E=>E.label!=="Empty YAML configuration"),[e]),o=Wd(e),r=Kn(),i=$e(),[a,c]=p.useState(""),[l,h]=p.useState("github"),[d,m]=p.useState(!1),[g,b]=p.useState(!1),y=d||g,[k,u]=p.useState(!1),L=p.useRef(null),[_,j]=p.useState(!1);p.useEffect(()=>{const E=V=>{L.current&&!L.current.contains(V.target)&&j(!1)};return document.addEventListener("mousedown",E),()=>document.removeEventListener("mousedown",E)},[]);const[R,P]=p.useState(!1),z=E=>{c(E),E.includes("github.com/")?h("github"):E.includes("codeberg.org/")?h("codeberg"):(E.startsWith("http://")||E.startsWith("https://")||E.includes("/")&&!E.includes("github.com/")&&!E.includes("codeberg.org/")&&E.split("/")[0].includes("."))&&h("forgejo")},{currentConflict:I,processInjectionsWithConflictResolution:S,handleConflictResolution:D,handleConflictCancel:M}=Xt({setInjectionInput:E=>i==null?void 0:i.setInjectionInput(E),setConfigInput:E=>i==null?void 0:i.setConfigInput(E),generateNow:async(E,V,te)=>{i&&await i.generateNow(E,V,te)},getCurrentInjections:()=>(i==null?void 0:i.injectionInput)||[],onComplete:async()=>{u(!0)},setError:E=>i==null?void 0:i.setError(E)});p.useEffect(()=>{const E=new URLSearchParams(window.location.search),V=E.has("github")||E.has("codeberg")||E.has("forgejo")||E.has("gitea");(k||V)&&(i!=null&&i.configInput)&&(r("/"),u(!1))},[k,i==null?void 0:i.configInput,r]),p.useEffect(()=>{var E;(E=i==null?void 0:i.pruneDeletedConfigs)==null||E.call(i)},[i]);const A=async E=>{if(i){const V=E===o;let te="unknown";if(V)te="empty_configuration";else{const se=t.find(ne=>ne.value===E);se&&(te=se.label.toLowerCase().replace(/\s+/g,"_"))}B("example_loaded",{example_name:te,is_empty:V}),i.createNewConfig(E),await i.generateNow(E,i.injectionInput,{pointsonly:!1}),u(!0)}},x=async E=>{if(i){const V=i.configs.find(te=>te.id===E);V&&(i.selectConfig(E),B("saved_config_loaded",{stored_configs_count:i.configs.length}),await i.generateNow(V.config,i.injectionInput,{pointsonly:!1}),u(!0))}},N=[...(i==null?void 0:i.configs)||[]].sort((E,V)=>new Date(V.updatedAt).getTime()-new Date(E.updatedAt).getTime()).slice(0,4),T=async(E,V,te,se,ne=null,le)=>{if(!i)throw new Error("Configuration context not available");const ke=Ii(E,V,te);await S(ke,se,ne,le)},O=async(E,V)=>{await D(E,V)},J=()=>{M(),m(!1),b(!1),i==null||i.setIsGenerating(!1)},ee=()=>{if(!a||!i)return;const{setError:E,clearError:V,setIsGenerating:te}=i;b(!0),te(!0),V(),B("repo_loaded",{provider:l});const se=zi(l,a);if("error"in se){E(se.error),b(!1),te(!1);return}Li(se.url).then(async ne=>{if(i){ne.rateLimitWarning&&E(ne.rateLimitWarning);try{i.createNewConfig(ne.config),await T(ne.footprints,ne.outlines,ne.templates||[],ne.config)}catch(le){throw new Error(`Failed to process footprints: ${le instanceof Error?le.message:"Unknown error"}`)}}}).catch(ne=>{E(`Failed to load from ${l==="github"?"GitHub":l==="codeberg"?"Codeberg":"Forgejo/Gitea"} repository: ${ne.message}`),i==null||i.setInfo(null),b(!1),te(!1)}).finally(()=>{b(!1)})},de=p.useRef(null),F=()=>{var E;(E=de.current)==null||E.click()},K=async E=>{if(!i)return;const{setError:V,clearError:te,setIsGenerating:se}=i;m(!0),se(!0),te(),B("local_file_loaded",{file_type:Us(E.name),file_size:E.size});try{const ne=await Ud(E);i.createNewConfig(ne.config),await T(ne.footprints,ne.outlines,ne.templates||[],ne.config)}catch(ne){V(`Failed to load local file: ${ne instanceof Error?ne.message:"Unknown error"}`),i.setInfo(null),m(!1),se(!1)}finally{m(!1)}},W=async E=>{var te;const V=(te=E.target.files)==null?void 0:te[0];V&&(E.target.value="",await K(V))},q=E=>{E.preventDefault(),E.stopPropagation(),!y&&P(!0)},Q=E=>{E.preventDefault(),E.stopPropagation()},Y=E=>{if(E.preventDefault(),E.stopPropagation(),y)return;const V=E.currentTarget,te=E.relatedTarget;(!te||!V.contains(te))&&P(!1)},oe=async E=>{if(E.preventDefault(),E.stopPropagation(),y)return;P(!1);const V=Array.from(E.dataTransfer.files),te=[".yaml",".yml",".json",".zip",".ekb"],se=V.find(ne=>{const le=ne.name.toLowerCase();return te.some(ke=>le.endsWith(ke))});se?await K(se):V.length>0&&i&&i.setError("Invalid file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb")};return n.jsxs(Bd,{$isDragging:R,onDragEnter:q,onDragOver:Q,onDragLeave:Y,onDrop:oe,"data-testid":"welcome-page-wrapper",children:[n.jsx(Td,{$isVisible:R,children:n.jsx(Gd,{children:"Drop file here to load configuration"})}),I&&n.jsx(Vt,{injectionName:I.name,injectionType:I.type,onResolve:O,onCancel:J,"data-testid":"conflict-dialog"}),n.jsxs(Kd,{children:[n.jsx(Hd,{children:"Ergogen Web UI"}),n.jsxs(Vd,{children:["A web-based interface for Ergogen, the ergonomic keyboard generator.",n.jsx("br",{}),"Start a new design below."]}),n.jsxs(Jd,{children:[n.jsxs(_n,{children:[n.jsx("h2",{children:"Start Fresh"}),n.jsx("p",{children:"Begin with a completely blank slate."}),n.jsx(me,{onClick:()=>A(o),"aria-label":"Start with empty configuration","data-testid":"empty-config-button",children:"Empty Configuration"})]}),n.jsxs(_n,{children:[n.jsx("h2",{children:"From Local File"}),n.jsx("p",{children:"Load a configuration from your computer. Supports *.yaml, *.json, *.zip, and *.ekb files."}),n.jsx(ou,{ref:de,type:"file",accept:".yaml,.yml,.json,.zip,.ekb",onChange:W,disabled:y,"aria-label":"Select local file to load","data-testid":"local-file-input"}),n.jsx(me,{onClick:F,disabled:y,"aria-label":"Select local file to load","data-testid":"local-file-button",children:d?n.jsxs(n.Fragment,{children:[n.jsx(Gn,{})," Loading..."]}):"Choose File"})]}),n.jsxs(_n,{children:[n.jsx("h2",{children:"From Repo"}),n.jsx("p",{children:'Link to a YAML config file on a Git provider (e.g. GitHub, Codeberg, Forgejo), or simply a repository name like "user/repo".'}),n.jsx(qd,{children:n.jsxs(Yd,{children:[n.jsxs(Xd,{ref:L,children:[n.jsxs(Zd,{type:"button",onClick:()=>j(!_),disabled:y,"aria-label":"Repository provider source","data-testid":"repo-provider-trigger",children:[l==="github"?n.jsx(Tn,{}):l==="codeberg"?n.jsx(Kr,{}):n.jsx(Hr,{}),n.jsx("span",{className:"material-symbols-outlined",children:"arrow_drop_down"})]}),_&&n.jsxs(tu,{children:[n.jsxs(jn,{$active:l==="github",onClick:()=>{h("github"),j(!1)},children:[n.jsx(Tn,{}),"GitHub"]}),n.jsxs(jn,{$active:l==="codeberg",onClick:()=>{h("codeberg"),j(!1)},children:[n.jsx(Kr,{}),"Codeberg"]}),n.jsxs(jn,{$active:l==="forgejo",onClick:()=>{h("forgejo"),j(!1)},children:[n.jsx(Hr,{}),"Forgejo"]})]})]}),n.jsx(Qd,{}),n.jsx(eu,{placeholder:l==="forgejo"?"host/user/repo":"user/repo",value:a,onChange:E=>z(E.target.value),onKeyDown:E=>{E.key==="Enter"&&!y&&a.trim()!==""&&(E.preventDefault(),ee())},disabled:y,"aria-label":"Repository URL or path","data-testid":"repo-input"}),n.jsx(nu,{onClick:ee,disabled:y||!a,"aria-label":"Load configuration from repository","data-testid":"repo-load-button",children:g?n.jsx(Gn,{}):n.jsx("span",{className:"material-symbols-outlined",style:{display:"block"},children:"cloud_download"})})]})})]})]}),N.length>0&&n.jsxs(n.Fragment,{children:[n.jsx("h2",{style:{textAlign:"center",marginBottom:"2rem",fontSize:s.fontSizes.h2},children:"Pick up where you left"}),n.jsx(Vr,{style:{marginBottom:"3rem"},children:N.map(E=>n.jsxs(Jr,{onClick:()=>x(E.id),"aria-label":`Load ${E.name} configuration`,"data-testid":`saved-config-${E.name.toLowerCase().replace(/\s+/g,"-")}`,children:[E.previewSvg?n.jsx(iu,{dangerouslySetInnerHTML:{__html:E.previewSvg}}):n.jsx(su,{children:n.jsx("span",{className:"material-symbols-outlined",children:"keyboard_off"})}),n.jsx(qr,{children:E.name})]},E.id))})]}),t.length>0&&n.jsxs(n.Fragment,{children:[n.jsx("h2",{style:{textAlign:"center",marginBottom:"2rem",fontSize:s.fontSizes.h2},children:"Or start from an example"}),n.jsx(Vr,{children:t.map(E=>n.jsxs(Jr,{onClick:()=>A(E.value),"aria-label":`Load ${E.label} example`,"data-testid":`example-${E.label.toLowerCase().replace(/\s+/g,"-")}`,children:[n.jsx(ru,{src:`/images/previews/${E.label.toLowerCase().replace(/[\s()]/g,"_")}.svg`,alt:`${E.label} preview`}),n.jsx(qr,{children:E.label})]},E.label))})]})]})]})},ns=({versionInfo:e,"data-testid":t})=>{const[o,r]=p.useState(!1),i=p.useRef(null),a=()=>{i.current&&clearTimeout(i.current),r(!0)},c=()=>{i.current=setTimeout(()=>{r(!1)},250)},l=()=>{i.current&&clearTimeout(i.current)},h=()=>{i.current=setTimeout(()=>{r(!1)},250)},d=m=>{m.stopPropagation(),r(g=>!g)};return p.useEffect(()=>{if(!o)return;const m=()=>{r(!1)};return window.addEventListener("click",m),()=>{window.removeEventListener("click",m)}},[o]),p.useEffect(()=>()=>{i.current&&clearTimeout(i.current)},[]),n.jsxs(cu,{onMouseEnter:a,onMouseLeave:c,"data-testid":t,children:[n.jsx(lu,{onClick:d,"data-testid":t&&`${t}-badge`,"aria-label":"Custom Ergogen version indicator",children:n.jsx("span",{className:"material-symbols-outlined",children:"science"})}),o&&n.jsxs(du,{onMouseEnter:l,onMouseLeave:h,onClick:m=>m.stopPropagation(),"data-testid":t&&`${t}-popover`,children:[n.jsx(uu,{children:"Custom Ergogen Version"}),n.jsx(pu,{children:"This website is running a custom version of Ergogen for development and preview purposes."}),n.jsxs(fu,{href:e.url,target:"_blank",rel:"noopener noreferrer","data-testid":t&&`${t}-link`,children:[n.jsx("span",{children:e.label}),n.jsx("span",{className:"material-symbols-outlined open-icon",children:"open_in_new"})]})]})]})},cu=f.span`
  position: relative;
  display: inline-flex;
  align-items: center;
  transform: translateY(-5px);
`,lu=f.span`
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
`,du=f.div`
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
`,uu=f.div`
  font-size: 12px;
  font-weight: ${s.fontWeights.semiBold};
  color: ${s.colors.white};
`,pu=f.div`
  font-size: 11px;
  color: ${s.colors.textDark};
  line-height: 1.4;
`,fu=f.a`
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
`,hu=Jt`
  0%   { box-shadow: 0 0 0 0   ${s.colors.accent}99; }
  70%  { box-shadow: 0 0 0 6px ${s.colors.accent}00; }
  100% { box-shadow: 0 0 0 0   ${s.colors.accent}00; }
`,gu=Jt`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,mu=f.button`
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
  animation: ${hu} ${e=>e.$isUpdating?"0.6s":"2s"}
    ease-out infinite;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease;

  .material-symbols-outlined {
    font-size: 14px !important;
    ${e=>e.$isUpdating&&di`
        animation: ${gu} 1s linear infinite;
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
`,bu=({onClick:e,"data-testid":t})=>{const[o,r]=p.useState(!1),i=()=>{r(!0),e()};return n.jsxs(mu,{onClick:i,disabled:o,$isUpdating:o,"aria-label":o?"Updating version...":"Update available — click to reload and apply","data-testid":t??"update-chip",children:[n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:o?"sync":"update"}),o?"Updating version...":"Update Available"]})},wu=f.header`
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
`,xu=f.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-direction: row;
  flex-grow: 1;
  min-width: 0;
  width: 100%;
`,yu=f.div`
  display: flex;
  align-items: center;
  gap: 10px;
`,ku=f.div`
  display: flex;
  align-items: center;
  gap: 6px;
`,vu=f.div`
  font-size: ${s.fontSizes.base};
  font-weight: ${s.fontWeights.semiBold};
  color: ${s.colors.white};
  display: flex;
  align-items: center;
  @media (max-width: 639px) {
    display: none;
  }
`,en=f.button`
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
`,_u=f(en)`
  flex-shrink: 0;
`,ju=f(en)`
  background-color: ${s.colors.accent};
  border-color: ${s.colors.accent};

  &:hover {
    background-color: ${s.colors.accentDark};
    border-color: ${s.colors.accentDarker};
  }

  @media (max-width: 375px) {
    display: none;
  }
`,$u=f.span`
  @media (max-width: 510px) {
    display: none;
  }
`,Yr=f(en)`
  @media (max-width: 475px) {
    display: none;
  }
`,Cu=f(hi)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,Su=f.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,Eu=({onUpdate:e})=>{const t=$e(),o=Kn(),r=fi(),{activeConfigId:i,activeConfigName:a,configs:c,isPreview:l,renameConfig:h,duplicateConfig:d,deleteConfig:m,savePreviewConfig:g}=t||{},[b,y]=p.useState(!1),[k,u]=p.useState(!1),[L,_]=p.useState(""),j=()=>{a&&i&&(_(a),u(!0))},R=O=>{O&&O.stopPropagation(),!(h&&i&&L.trim()&&!h(i,L.trim()))&&u(!1)},P=O=>{O&&O.stopPropagation(),u(!1)},z=O=>{O.key==="Enter"?R():O.key==="Escape"&&u(!1)},I=O=>{O.stopPropagation(),d&&i&&d(i)},S=O=>{O.stopPropagation(),i&&a&&m&&window.confirm(`Are you sure you want to delete "${a}"?`)&&(m(i),(c&&c.length<=1||i)&&o("/new"))},D=()=>{t==null||t.setShowSettings(!(t!=null&&t.showSettings))},M=()=>{t==null||t.setShowSettings(!1),t==null||t.selectConfig(null),o("/new")},A=Nn(t),x=()=>{var O,J,ee;!(t!=null&&t.results)||!A||t!=null&&t.isGenerating||t!=null&&t.isJscadConverting||(B("archive_single_downloaded",{has_injections:!!((O=t.injectionInput)!=null&&O.length),injections_count:((J=t.injectionInput)==null?void 0:J.length)||0,stored_configs_count:((ee=t.configs)==null?void 0:ee.length)||0,source:"header"}),Qi(t.results,A,t.injectionInput,t.debug,t.stlPreview))},$=()=>{var O,J;!t||!A||(B("share_button_clicked",{has_injections:!!((O=t.injectionInput)!=null&&O.length),injections_count:((J=t.injectionInput)==null?void 0:J.length)||0,source:"header"}),y(!0))},N=()=>{t==null||t.setShowSideNav(!(t!=null&&t.showSideNav))},T=p.useMemo(()=>Jn("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935"),[]);return n.jsxs(n.Fragment,{children:[b&&n.jsx(Yi,{config:A,injections:(t==null?void 0:t.injectionInput)||[],onClose:()=>y(!1),"data-testid":"share-dialog"}),n.jsxs(wu,{children:[n.jsxs(xu,{children:[n.jsx(_u,{onClick:N,"aria-label":t!=null&&t.showSideNav?"Hide navigation panel":"Show navigation panel","data-testid":"side-nav-toggle-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"side_navigation"})}),n.jsxs(ku,{children:[n.jsx(Cu,{to:"/","aria-label":"Go to home page","data-testid":"logo-button",children:n.jsx(Su,{src:"/ergogen.png",alt:"Ergogen logo"})}),n.jsxs(vu,{children:["Ergogen",T.isCustom&&n.jsx(ns,{versionInfo:T,"data-testid":"header-dev-chip"})]})]}),a&&n.jsxs(n.Fragment,{children:[n.jsx(Pu,{children:"/"}),n.jsxs(Iu,{"data-testid":"header-active-config-name",$isEditing:k,onClick:!k&&!l?j:void 0,children:[l&&n.jsx(Lu,{"data-testid":"header-shared-icon",children:n.jsx("span",{className:"material-symbols-outlined",children:"link"})}),k?n.jsxs(n.Fragment,{children:[n.jsx(Ru,{type:"text",value:L,onChange:O=>_(O.target.value),onBlur:R,onKeyDown:z,autoFocus:!0,"data-testid":"header-config-name-input","aria-label":"Edit configuration name"}),n.jsxs($n,{className:"header-actions-always-visible",children:[n.jsx(yt,{onMouseDown:O=>{O.preventDefault()},onClick:R,"aria-label":"Confirm rename","data-testid":"header-confirm-rename-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"check"})}),n.jsx(yt,{onMouseDown:O=>{O.preventDefault()},onClick:P,"aria-label":"Cancel rename","data-testid":"header-cancel-rename-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]})]}):l?n.jsxs(n.Fragment,{children:[n.jsx(Zr,{"data-testid":"header-config-name-text",children:a}),n.jsx($n,{className:"header-actions-always-visible",children:n.jsx(yt,{onClick:O=>{O.stopPropagation(),g==null||g()},"aria-label":"Save preview configuration","data-testid":"header-save-preview-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"save"})})})]}):n.jsxs(n.Fragment,{children:[n.jsx(Zr,{title:"Click to rename","data-testid":"header-config-name-text",children:a}),n.jsxs($n,{className:"header-actions-hover",children:[n.jsx(yt,{onClick:j,"aria-label":"Rename configuration","data-testid":"header-rename-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),n.jsx(Xr,{onClick:I,"aria-label":"Duplicate configuration","data-testid":"header-duplicate-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"content_copy"})}),n.jsx(Xr,{onClick:S,"aria-label":"Delete configuration","data-testid":"header-delete-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"delete"})})]})]})]})]})]}),n.jsxs(yu,{children:[e&&n.jsx(bu,{onClick:e,"data-testid":"header-update-chip"}),r.pathname==="/"&&n.jsxs(n.Fragment,{children:[n.jsxs(ju,{onClick:M,"aria-label":"Start new configuration","data-testid":"new-config-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"add_2"}),n.jsx($u,{children:"New"})]}),n.jsx(Yr,{onClick:x,disabled:(t==null?void 0:t.isGenerating)||(t==null?void 0:t.isJscadConverting),"aria-label":"Download archive of all generated files","data-testid":"header-download-outputs-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"archive"})}),n.jsx(Yr,{onClick:$,disabled:!(t!=null&&t.configInput),"aria-label":"Share configuration","data-testid":"header-share-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"share"})})]}),r.pathname!=="/new"&&n.jsx(en,{onClick:D,"aria-label":t!=null&&t.showSettings?"Hide settings panel":"Show settings panel","data-testid":"settings-button",children:n.jsx("span",{className:"material-symbols-outlined",children:t!=null&&t.showSettings?"keyboard_alt":"settings"})})]})]})]})},Iu=f.div`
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
`,$n=f.div`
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
`,yt=f.button`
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
`,Xr=f(yt)`
  @media (max-width: 767px) {
    display: none;
  }
`,Pu=f.span`
  color: ${s.colors.textDark};
  font-size: ${s.fontSizes.sm};
  font-weight: ${s.fontWeights.semiBold};
  user-select: none;
  @media (max-width: 639px) {
    display: none;
  }
`,Zr=f.span`
  font-size: ${s.fontSizes.bodySmall};
  font-weight: ${s.fontWeights.semiBold};
  color: ${s.colors.text};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  user-select: none;
`,Ru=f.input`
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
`,Lu=f.div`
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
`,Du=Jt`
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(400%);
  }
`,zu=f.div`
  position: fixed;
  top: 45px;
  left: 0;
  right: 0;
  width: 100%;
  height: 3px;
  background-color: transparent;
  overflow: hidden;
  z-index: 1000;
`,Au=f.div`
  height: 100%;
  width: 25%;
  background-color: ${s.colors.accent};
  animation: ${Du} 1.5s ease-in-out infinite;
`,Nu=({visible:e,"data-testid":t})=>e?n.jsx(zu,{role:"progressbar","aria-label":"Loading","data-testid":t,children:n.jsx(Au,{})}):null,Mt={info:{background:s.colors.info,text:s.colors.infoDark},warning:{background:s.colors.warning,text:s.colors.warningDark},error:{background:s.colors.error,text:s.colors.errorDark},success:{background:s.colors.success,text:s.colors.successDark}},mt=f.span.attrs({className:"material-symbols-outlined"})`
  font-size: ${s.fontSizes.iconLarge};
  margin-right: 1rem;
`,bt=f.div`
  display: flex;
  align-items: center;
  min-width: 0;
`,kt=f.p`
  margin: 0;
  overflow-wrap: anywhere;

  /* A long message scrolls inside its banner, so the close button of every
     banner stays in view on a phone. */
  @media (max-width: 639px) {
    max-height: 8rem;
    overflow-y: auto;
  }
`,Ou=f(kt)`
  white-space: pre-line;
`,wt=f.div`
  flex-shrink: 0;
  padding: 1rem 1.5rem;
  border-radius: 4px;
  display: flex;
  align-items: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  color: ${({type:e})=>Mt[e].text};
  background-color: ${({type:e})=>Mt[e].background};
  border: 1px solid ${({type:e})=>Mt[e].text};

  .material-symbols-outlined {
    color: ${({type:e})=>Mt[e].text};
  }
`,Mu=f.div`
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
`,xt=f.button`
  background: none;
  border: none;
  color: inherit;
  font-size: ${s.fontSizes.h3};
  cursor: pointer;
  padding: 0;
  line-height: 1;
  margin-left: auto;
  padding-left: 1rem;
`,Wu=()=>{const e=$e();if(!e)return null;const{error:t,deprecationWarning:o,skippedWarning:r,routingWarning:i,info:a,clearError:c,clearWarning:l,clearSkippedWarning:h,clearRoutingWarning:d,clearInfo:m}=e;return n.jsxs(Mu,{"data-testid":"banners-container",children:[a&&n.jsxs(wt,{type:"info","data-testid":"info-banner",children:[n.jsxs(bt,{children:[n.jsx(mt,{children:"info"}),n.jsx(kt,{children:a})]}),n.jsx(xt,{onClick:m,"aria-label":"Close info message","data-testid":"close-info-banner",children:"×"})]}),o&&n.jsxs(wt,{type:"warning","data-testid":"warning-banner",children:[n.jsxs(bt,{children:[n.jsx(mt,{children:"warning"}),n.jsx(kt,{children:o})]}),n.jsx(xt,{onClick:l,"aria-label":"Close warning message","data-testid":"close-warning-banner",children:"×"})]}),r&&n.jsxs(wt,{type:"warning","data-testid":"skipped-injections-banner",children:[n.jsxs(bt,{children:[n.jsx(mt,{children:"warning"}),n.jsx(kt,{children:r})]}),n.jsx(xt,{onClick:h,"aria-label":"Close feature warning message","data-testid":"close-skipped-banner",children:"×"})]}),i&&n.jsxs(wt,{type:"warning",role:"status",children:[n.jsxs(bt,{children:[n.jsx(mt,{children:"warning"}),n.jsx(Ou,{children:i})]}),n.jsx(xt,{type:"button",onClick:d,"aria-label":"Close autorouting message",children:"×"})]}),t&&n.jsxs(wt,{type:"error","data-testid":"error-banner",children:[n.jsxs(bt,{children:[n.jsx(mt,{children:"error"}),n.jsx(kt,{children:t})]}),n.jsx(xt,{onClick:c,"aria-label":"Close error message","data-testid":"close-error-banner",children:"×"})]})]})},Fu=()=>n.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",fill:"currentColor",className:"bi bi-discord",viewBox:"0 0 16 16",children:n.jsx("path",{d:"M13.545 2.907a13.2 13.2 0 0 0-3.257-1.011.05.05 0 0 0-.052.025c-.141.25-.297.577-.406.833a12.2 12.2 0 0 0-3.658 0 8 8 0 0 0-.412-.833.05.05 0 0 0-.052-.025c-1.125.194-2.22.534-3.257 1.011a.04.04 0 0 0-.021.018C.356 6.024-.213 9.047.066 12.032q.003.022.021.037a13.3 13.3 0 0 0 3.995 2.02.05.05 0 0 0 .056-.019q.463-.63.818-1.329a.05.05 0 0 0-.01-.059l-.018-.011a9 9 0 0 1-1.248-.595.05.05 0 0 1-.02-.066l.015-.019q.127-.095.248-.195a.05.05 0 0 1 .051-.007c2.619 1.196 5.454 1.196 8.041 0a.05.05 0 0 1 .053.007q.121.1.248.195a.05.05 0 0 1-.004.085 8 8 0 0 1-1.249.594.05.05 0 0 0-.03.03.05.05 0 0 0 .003.041c.24.465.515.909.817 1.329a.05.05 0 0 0 .056.019 13.2 13.2 0 0 0 4.001-2.02.05.05 0 0 0 .021-.037c.334-3.451-.559-6.449-2.366-9.106a.03.03 0 0 0-.02-.019m-8.198 7.307c-.789 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.45.73 1.438 1.613 0 .888-.637 1.612-1.438 1.612m5.316 0c-.788 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.451.73 1.438 1.613 0 .888-.631 1.612-1.438 1.612"})}),Qr=({label:e,version:t,url:o,isCustom:r=!1,"data-testid":i,devBadgeTestId:a})=>{const c=()=>{window.open(o,"_blank","noopener,noreferrer")};return n.jsxs(Uu,{onClick:c,$hasDevBadge:r,"aria-label":`View ${e==="Ergogen"?"Ergogen":`Ergogen ${e}`} ${t} on GitHub`,"data-testid":i,children:[n.jsx(Tn,{}),n.jsxs(Bu,{children:[n.jsx(Tu,{children:e}),n.jsx(Gu,{$isCustom:r,children:t})]}),r&&n.jsx(Ku,{"data-testid":a,children:n.jsx(Hu,{children:"DEV"})})]})},Uu=f.button`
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
`,Bu=f.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  line-height: 1.1;
  min-width: 0;
`,Tu=f.span`
  font-size: 10px;
  font-weight: ${s.fontWeights.bold};
  color: ${s.colors.white};
  white-space: nowrap;
`,Gu=f.span`
  font-size: 8px;
  color: ${e=>e.$isCustom?s.colors.accent:s.colors.textDark};
  white-space: nowrap;
`,Ku=f.div`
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
`,Hu=f.span`
  font-size: 8px;
  font-weight: ${s.fontWeights.bold};
  color: ${s.colors.accent};
  transform: rotate(-90deg);
  white-space: nowrap;
  line-height: 1;
`,Vu=({isOpen:e,onClose:t,"data-testid":o})=>{const r=p.useRef(e),[i,a]=p.useState(e),[c,l]=p.useState(360),h=p.useRef(!1),d=p.useRef(0),m=p.useRef(360),g=$e(),b=Kn(),y=qt.version,{configs:k,activeConfigId:u,selectConfig:L,renameConfig:_,duplicateConfig:j,deleteConfig:R,setIsBulkDownloadOpen:P}=g||{},[z,I]=p.useState(""),[S,D]=p.useState(null),[M,A]=p.useState(""),x=p.useMemo(()=>{if(!k)return[];let W=k;if(z.trim()){const q=z.toLowerCase().split(/\s+/).filter(Boolean);q.length>0&&(W=k.filter(Q=>{const Y=Q.name.toLowerCase();return q.some(oe=>Y.includes(oe))}))}return[...W].sort((q,Q)=>{const Y=q.updatedAt?new Date(q.updatedAt).getTime():0,oe=Q.updatedAt?new Date(Q.updatedAt).getTime():0;if(Y!==oe)return oe-Y;const E=q.createdAt?new Date(q.createdAt).getTime():0,V=Q.createdAt?new Date(Q.createdAt).getTime():0;return E!==V?V-E:q.name.localeCompare(Q.name)})},[k,z]),$=()=>{L&&L(null),b("/new"),t()},N=()=>{B("bulk_download_dialog_opened",{stored_configs_count:(k==null?void 0:k.length)||0}),P&&P(!0),t()},T=W=>{L&&(L(W),b("/"),t())},O=(W,q)=>{D(W),A(q)},J=W=>{_&&M.trim()&&!_(W,M.trim())||D(null)},ee=W=>{j&&j(W)},de=(W,q)=>{if(window.confirm(`Are you sure you want to delete "${q}"?`)&&R){R(W);const Q=u===W,Y=k&&k.length<=1;(Q||Y)&&(b("/new"),t())}};p.useEffect(()=>{const W=r.current;e&&!W?a(!0):!e&&W&&a(!1),e||D(null),r.current=e},[e]),p.useEffect(()=>{if(!z.trim())return;const W=setTimeout(()=>{B("search_performed",{query_length:z.trim().length})},1e3);return()=>clearTimeout(W)},[z]),p.useEffect(()=>{const W=oe=>{if(!h.current)return;const E=oe.clientX-d.current,V=m.current+E,te=Math.min(600,window.innerWidth*.9),se=Math.max(360,Math.min(V,te));l(se)},q=()=>{h.current&&(h.current=!1,document.body.style.cursor="",document.body.style.userSelect="")},Q=oe=>{if(!h.current)return;oe.preventDefault();const V=oe.touches[0].clientX-d.current,te=m.current+V,se=Math.min(600,window.innerWidth*.9),ne=Math.max(360,Math.min(te,se));l(ne)},Y=()=>{h.current&&(h.current=!1,document.body.style.cursor="",document.body.style.userSelect="")};return window.addEventListener("mousemove",W),window.addEventListener("mouseup",q),window.addEventListener("touchmove",Q,{passive:!1}),window.addEventListener("touchend",Y),()=>{window.removeEventListener("mousemove",W),window.removeEventListener("mouseup",q),window.removeEventListener("touchmove",Q),window.removeEventListener("touchend",Y)}},[]);const F=W=>{W.preventDefault(),W.stopPropagation(),h.current=!0,m.current=c,"touches"in W?d.current=W.touches[0].clientX:d.current=W.clientX,document.body.style.cursor="col-resize",document.body.style.userSelect="none"};p.useEffect(()=>{if(!e)return;const W=q=>{q.key==="Escape"&&t()};return window.addEventListener("keydown",W),()=>{window.removeEventListener("keydown",W)}},[e,t]);const K=p.useMemo(()=>Jn("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935"),[]);return p.useEffect(()=>(e?document.body.style.overflow="hidden":document.body.style.overflow="",()=>{document.body.style.overflow=""}),[e]),n.jsxs(n.Fragment,{children:[n.jsx(Ju,{"data-testid":o,onClick:t,$isOpen:e,$isOpening:i}),n.jsxs(qu,{"data-testid":o&&`${o}-panel`,$isOpen:e,$isOpening:i,$width:c,onClick:W=>W.stopPropagation(),children:[n.jsx(yp,{onMouseDown:F,onTouchStart:F,"data-testid":o&&`${o}-resize-handle`}),n.jsxs(Yu,{children:[n.jsxs(Xu,{children:[n.jsx(Zu,{to:"/",onClick:t,"aria-label":"Go to home page","data-testid":"side-nav-logo-button",children:n.jsx(Qu,{src:"/ergogen.png",alt:"Ergogen logo"})}),n.jsxs(ep,{onClick:t,children:["Ergogen",K.isCustom&&n.jsx(ns,{versionInfo:K,"data-testid":"sidebar-dev-chip"})]})]}),n.jsx(tp,{onClick:t,"data-testid":o&&`${o}-close`,"aria-label":"Close navigation panel",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),n.jsxs(np,{children:[n.jsxs(op,{children:[n.jsxs(rp,{onClick:$,"aria-label":"New","data-testid":"side-nav-new-config-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"add"}),n.jsx("span",{children:"New"})]}),k&&k.length>0&&n.jsxs(ip,{onClick:N,"aria-label":"Download All","data-testid":"side-nav-download-all-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"download"}),n.jsx("span",{children:"Download All"})]})]}),n.jsxs(sp,{children:[n.jsx("span",{className:"material-symbols-outlined search-icon",children:"search"}),n.jsx(ap,{type:"text",placeholder:"Search configurations...",value:z,onChange:W=>I(W.target.value),"aria-label":"Search configurations"}),z&&n.jsx(cp,{onClick:()=>I(""),children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),n.jsxs(lp,{children:[n.jsx("span",{children:"Saved Configurations"}),n.jsx(dp,{children:x.length})]}),n.jsxs(up,{children:[x.map(W=>{const q=W.id===u,Q=S===W.id;return n.jsx(pp,{$isActive:q,"data-testid":`config-item-${W.id}`,children:Q?n.jsxs(gp,{onSubmit:Y=>{Y.preventDefault(),J(W.id)},children:[n.jsx(mp,{type:"text",value:M,onChange:Y=>A(Y.target.value),autoFocus:!0,"aria-label":"Rename input"}),n.jsx(ei,{type:"submit","aria-label":"Save name",children:n.jsx("span",{className:"material-symbols-outlined",children:"check"})}),n.jsx(ei,{type:"button",onClick:()=>D(null),"aria-label":"Cancel rename",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}):n.jsxs(n.Fragment,{children:[n.jsxs(fp,{onClick:()=>T(W.id),$isActive:q,title:W.name,children:[n.jsx("span",{className:"material-symbols-outlined",children:"description"}),n.jsx("span",{className:"config-title-text",children:W.name})]}),n.jsxs(hp,{$isActive:q,children:[n.jsx(Cn,{onClick:()=>O(W.id,W.name),"aria-label":`Rename configuration ${W.name}`,children:n.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),n.jsx(Cn,{onClick:()=>ee(W.id),"aria-label":`Duplicate configuration ${W.name}`,children:n.jsx("span",{className:"material-symbols-outlined",children:"content_copy"})}),n.jsx(Cn,{onClick:()=>de(W.id,W.name),"aria-label":`Delete configuration ${W.name}`,children:n.jsx("span",{className:"material-symbols-outlined",children:"delete"})})]})]})},W.id)}),x.length===0&&n.jsx(bp,{children:"No configurations found"})]})]}),n.jsx(wp,{children:n.jsxs(xp,{children:[n.jsxs(ti,{onClick:()=>{window.open("https://docs.ergogen.xyz/","_blank","noopener,noreferrer")},"aria-label":"Open documentation","data-testid":"side-nav-docs-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"description"}),n.jsx("span",{children:"Docs"})]}),n.jsx(ti,{onClick:()=>{window.open("https://discord.ergogen.xyz","_blank","noopener,noreferrer")},"aria-label":"Join the Discord community","data-testid":"side-nav-discord-button",children:n.jsx(Fu,{})}),n.jsx(Qr,{label:"Web UI",version:y,url:"https://github.com/ceoloide/ergogen-gui","data-testid":"side-nav-gui-version-button"}),n.jsx(Qr,{label:"Ergogen",version:K.displayText,url:K.url,isCustom:K.isCustom,"data-testid":"side-nav-ergogen-version-button",devBadgeTestId:"side-nav-ergogen-dev-badge"})]})})]})]})},Ju=f.div`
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
`,qu=f.div`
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
`,Yu=f.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1rem;
  height: 3em;
  flex-shrink: 0;
  position: relative;
  z-index: 10;
`,Xu=f.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1;
  min-width: 0;
`,Zu=f(hi)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,Qu=f.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,ep=f.div`
  font-size: ${s.fontSizes.base};
  font-weight: ${s.fontWeights.semiBold};
  color: ${s.colors.white};
  cursor: pointer;
  display: flex;
  align-items: center;
`,tp=f.button`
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
`,np=f.div`
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
`,op=f.div`
  display: flex;
  gap: 10px;
  margin-bottom: 1rem;
  flex-shrink: 0;
`,rp=f.button`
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
`,ip=f.button`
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
`,sp=f.div`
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
`,ap=f.input`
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
`,cp=f.button`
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
`,lp=f.div`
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
`,dp=f.span`
  background-color: ${s.colors.border};
  color: ${s.colors.white};
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 10px;
  font-weight: ${s.fontWeights.semiBold};
`,up=f.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow-y: auto;
  flex: 1;
`,pp=f.div`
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
`,fp=f.button`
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
`,hp=f.div.attrs({className:"item-actions-hover"})`
  display: flex;
  gap: 4px;
  opacity: ${e=>e.$isActive?1:0};
  transition: opacity 0.15s ease-in-out;

  @media (max-width: 1023px) {
    opacity: 1;
  }
`,Cn=f.button`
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
`,gp=f.form`
  display: flex;
  align-items: center;
  gap: 4px;
  width: 100%;
  height: 100%;
`,mp=f.input`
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
`,ei=f.button`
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
`,bp=f.div`
  text-align: center;
  color: ${s.colors.textDark};
  font-size: ${s.fontSizes.bodySmall};
  margin-top: 2rem;
  font-style: italic;
`,wp=f.div`
  padding: 8px 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
`,xp=f.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  width: 100%;
`,ti=f.button`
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
`,yp=f.div`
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
`,os=3e4,kp=e=>{try{const t=JSON.parse(e);if(t&&typeof t=="object")return t}catch{try{const t=we.load(e);if(t&&typeof t=="object")return t}catch{return e}}return e},vp=(e,t,o,r,i)=>new Promise((a,c)=>{if(i()){c(new Error("Aborted"));return}const l=Vn();if(!l){c(new Error("Failed to create Ergogen worker"));return}r.add(l);const h=()=>{clearTimeout(d),l.terminate(),r.delete(l)},d=setTimeout(()=>{h(),c(new Error("Compilation timed out"))},os);l.onmessage=g=>{const b=g.data;b.type==="error"?(h(),c(new Error(b.error))):b.type==="success"&&(h(),a(b.results))},l.onerror=g=>{h(),c(g)};const m={type:"generate",inputConfig:kp(e),injectionInput:t,requestId:`export-compile-${Date.now()}`,options:{debug:o}};l.postMessage(m)}),_p=(e,t,o)=>new Promise(r=>{if(o()||!e.cases||Object.keys(e.cases).length===0){r(e);return}const i=bi();if(!i){r(e);return}t.add(i);const a=()=>{clearTimeout(c),i.terminate(),t.delete(i)},c=setTimeout(()=>{a(),r(e)},os);i.onmessage=l=>{const h=l.data;h.type==="success"?(a(),r(h.results)):h.type==="error"&&(a(),r(e))},i.onerror=()=>{a(),r(e)},i.postMessage({type:"batch_jscad_to_stl",results:e,configVersion:0})}),jp=async(e,t,o,r,i,a,c)=>{const l=new Hn,h=new Set;if(i){for(let j=0;j<e.length;j++){if(c())return;const R=e[j];a(j,e.length,R.name);const P=Wr(h,R.name);l.file(`${P}.yaml`,R.config)}if(t&&t.length>0){if(c())return;Fn(l,t)}return c()?void 0:(a(e.length,e.length,"Creating ZIP..."),await Un(l,"ergogen-config-all"),{succeededCount:e.length,failedCount:0})}const d=Fi(t),m=e.map(j=>({configRecord:j,folderName:Wr(h,j.name)})),g=new Set,b=new Set;let y=0,k=0,u=0;const L=Math.min(4,navigator.hardwareConcurrency||2),_=async({configRecord:j,folderName:R})=>{if(c())return;b.add(j.name),a(y,e.length,Array.from(b).join(", "));const P=l.folder(R);if(!P){b.delete(j.name),y++,a(y,e.length,Array.from(b).join(", "));return}try{const z=await vp(j.config,d,o,g,c);let I=z;if(r&&z.cases&&Object.keys(z.cases).length>0&&(I=await _p(z,g,c)),c())return;P.file("config.yaml",j.config);const S=P.folder("outputs");S&&Zi(S,j.config,I,o,r),t&&t.length>0&&Fn(P,t),k++}catch(z){u++,console.error(`Failed to compile config ${j.name}:`,z),P.file("config.yaml",j.config),P.file("error.txt",`Compilation failed: ${z instanceof Error?z.message:String(z)}`)}finally{b.delete(j.name),y++,a(y,e.length,Array.from(b).join(", "))}};try{const j=[...m],R=[],P=async()=>{if(c()||j.length===0)return;const z=j.shift();await _(z),await P()};for(let z=0;z<Math.min(L,j.length);z++)R.push(P());if(await Promise.all(R),c()){g.forEach(z=>z.terminate()),g.clear();return}return a(e.length,e.length,"Creating ZIP..."),await Un(l,"ergogen-export-all"),{succeededCount:k,failedCount:u}}finally{g.forEach(j=>j.terminate()),g.clear()}},$p=({isOpen:e,configs:t,injections:o,debug:r,stlPreview:i,onClose:a,"data-testid":c})=>{const[l,h]=p.useState(new Set),[d,m]=p.useState(!0),[g,b]=p.useState(!1),[y,k]=p.useState(0),[u,L]=p.useState(""),_=p.useRef(!1);if(p.useEffect(()=>{e&&(h(new Set(t.map(S=>S.id))),b(!1),k(0),L(""),_.current=!1)},[e,t]),!e)return null;const j=S=>{h(S?new Set(t.map(D=>D.id)):new Set)},R=(S,D)=>{const M=new Set(l);D?M.add(S):M.delete(S),h(M)},P=async()=>{if(l.size===0)return;b(!0),k(0),L(""),_.current=!1;const S=t.filter(D=>l.has(D.id));B("bulk_download_started",{selected_configs_count:l.size,only_configs:d});try{const D=await jp(S,o,r,i,d,(M,A,x)=>{k(M),L(x)},()=>_.current);_.current||(D&&D.succeededCount===0&&D.failedCount>0?B("bulk_download_failed",{selected_configs_count:l.size,failed_configs_count:D.failedCount,only_configs:d,failure_reason:"all_configs_failed"}):D&&D.failedCount>0?B("bulk_download_partial",{selected_configs_count:l.size,failed_configs_count:D.failedCount,only_configs:d}):B("bulk_download_completed",{selected_configs_count:l.size,only_configs:d}))}catch(D){console.error("Error during bulk download:",D),B("bulk_download_failed",{selected_configs_count:l.size,only_configs:d,failure_reason:"export_threw",...D instanceof wi?{error_code:D.code}:{}})}finally{_.current||a()}},z=()=>{g&&!_.current&&B("bulk_download_cancelled",{selected_configs_count:l.size,completed_configs_count:y,only_configs:d}),_.current=!0,a()},I=l.size>0?y/l.size*100:0;return n.jsx(Cp,{"data-testid":c,children:n.jsxs(Sp,{"data-testid":c&&`${c}-box`,children:[n.jsx(Ep,{children:"Download Configurations"}),g?n.jsxs(n.Fragment,{children:[n.jsxs(Bp,{children:[n.jsx(Tp,{children:n.jsx(Gp,{style:{width:`${I}%`}})}),n.jsxs(Kp,{children:[n.jsx(Hp,{children:u?u.includes(", ")?n.jsxs("div",{children:["Generating:",n.jsx(Vp,{children:u.split(", ").map(S=>n.jsx("li",{children:S},S))})]}):n.jsxs(ri,{children:["Generating ",u]}):n.jsx(ri,{children:"Preparing..."})}),n.jsxs(Jp,{children:[y," / ",l.size]})]})]}),n.jsx(oi,{children:n.jsx(qp,{onClick:z,size:"medium",children:"Cancel"})})]}):n.jsxs(n.Fragment,{children:[n.jsx(Pp,{children:t.map(S=>{const D=l.has(S.id);return n.jsx(Rp,{children:n.jsxs(rs,{htmlFor:`bulk-check-${S.id}`,children:[n.jsx(Dp,{id:`bulk-check-${S.id}`,checked:D,onChange:M=>R(S.id,M.target.checked)}),n.jsx(zp,{$checked:D}),n.jsx(Lp,{children:S.name})]})},S.id)})}),n.jsxs(Ip,{children:[n.jsx(ni,{onClick:()=>j(!0),children:"Select All"}),n.jsx(ni,{onClick:()=>j(!1),children:"Deselect All"})]}),n.jsxs(Ap,{children:[n.jsx(Np,{children:"Only download configs"}),n.jsxs(Op,{$checked:d,htmlFor:"only-configs-switch",children:[n.jsx(Mp,{type:"checkbox",id:"only-configs-switch",checked:d,onChange:S=>m(S.target.checked)}),n.jsx(Wp,{$checked:d}),n.jsx(Fp,{$checked:d})]})]}),!d&&n.jsxs(Up,{children:[n.jsx("span",{className:"material-symbols-outlined",children:"warning"}),n.jsx("span",{children:"Warning: Exporting generated outputs for multiple configurations may take a long time depending on the number of selected configurations, their complexity, and CPU speed."})]}),n.jsxs(oi,{children:[n.jsx(is,{onClick:z,size:"medium",children:"Cancel"}),n.jsxs(me,{onClick:P,disabled:l.size===0,size:"medium",children:["Download (",l.size,")"]})]})]})]})})},Cp=f.div`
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
`,Sp=f.div`
  background-color: ${s.colors.backgroundLight};
  border: 1px solid ${s.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,Ep=f.h2`
  margin: 0 0 1rem 0;
  font-size: ${s.fontSizes.h3};
  color: ${s.colors.text};
`,Ip=f.div`
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 1.5rem;
`,ni=f.button`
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
`,Pp=f.div`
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
`,Rp=f.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,Lp=f.span`
  color: ${s.colors.text};
  font-size: 13px;
  user-select: none;
`,rs=f.label`
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  width: 100%;
  padding: 4px 0;
`,Dp=f.input.attrs({type:"checkbox"})`
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;
`,zp=f.div`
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

  ${rs}:hover & {
    border-color: ${s.colors.accent};
  }
`,Ap=f.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  margin-bottom: 1rem;
`,Np=f.span`
  color: ${s.colors.text};
  font-size: ${s.fontSizes.base};
  user-select: none;
`,Op=f.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: pointer;
`,Mp=f.input`
  opacity: 0;
  width: 0;
  height: 0;
`,Wp=f.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?s.colors.accent:s.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,Fp=f.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?"18px":"2px"};
  width: 16px;
  height: 16px;
  background-color: ${s.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,Up=f.div`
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
`,oi=f.div`
  display: flex;
  gap: 0.75rem;
  justify-content: flex-end;
  margin-top: auto;
`,Bp=f.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 1.5rem;
`,Tp=f.div`
  background-color: ${s.colors.border};
  height: 8px;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 8px;
  width: 100%;
`,Gp=f.div`
  background-color: ${s.colors.accent};
  height: 100%;
  transition: width 0.15s ease-out;
`,Kp=f.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
`,Hp=f.div`
  color: ${s.colors.text};
  max-width: 80%;
`,ri=f.span`
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Vp=f.ul`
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
`,Jp=f.span`
  color: ${s.colors.textDark};
  font-weight: ${s.fontWeights.semiBold};
`,is=f(me)`
  background-color: ${s.colors.backgroundLighter};
  color: ${s.colors.textDark};

  &:hover {
    background-color: ${s.colors.buttonHover};
  }
`,qp=f(is)`
  width: 100%;
`;function Yp(){return!!(window.location.hostname==="localhost"||window.location.hostname==="[::1]"||window.location.hostname.match(/^127(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}$/))}function Xp(e,t,o){e.addEventListener("statechange",()=>{var r,i;e.state==="installed"&&(navigator.serviceWorker.controller?(console.log("[SW] New content is available. Will be used when all existing tabs are closed or you reload."),(r=o==null?void 0:o.onUpdate)==null||r.call(o,t)):(console.log("[SW] Content is cached for offline use."),(i=o==null?void 0:o.onSuccess)==null||i.call(o,t)))})}async function ss(e,t){var o;try{const r=await navigator.serviceWorker.register(e);let i=null;const a=c=>{c===null||c===i||(i=c,Xp(c,r,t))};r.addEventListener("updatefound",()=>a(r.installing)),r.waiting&&navigator.serviceWorker.controller?(o=t==null?void 0:t.onUpdate)==null||o.call(t,r):a(r.installing)}catch(r){console.error("[SW] Error during service worker registration:",r)}}async function Zp(e,t){try{const o=await fetch(e,{headers:{"Service-Worker":"script"}}),r=o.headers.get("content-type");o.status===404||r!==null&&r.indexOf("javascript")===-1?(await(await navigator.serviceWorker.ready).unregister(),window.location.reload()):await ss(e,t)}catch{console.log("[SW] No internet connection found. App is running in offline mode.")}}function Qp(e){!("serviceWorker"in navigator)||new URL("/",window.location.href).origin!==window.location.origin||window.addEventListener("load",()=>{const o="/service-worker.js";Yp()?(Zp(o,e),navigator.serviceWorker.ready.then(()=>{console.log("[SW] This web app is being served cache-first by a service worker. See https://cra.link/PWA for more details.")})):ss(o,e)})}const ef=({report:e,onAccept:t,onCancel:o,"data-testid":r})=>n.jsx(tf,{"data-testid":r,children:n.jsxs(nf,{"data-testid":r&&`${r}-box`,children:[n.jsx(of,{children:"Version Compatibility Warning"}),n.jsx(rf,{children:"The shared link was created under a different environment. You may experience compatibility issues."}),n.jsxs(sf,{children:[e.guiWarning&&n.jsxs(Sn,{"data-testid":r&&`${r}-gui-warning`,children:[n.jsxs(En,{children:["GUI Version Mismatch",n.jsx(In,{"data-testid":"gui-mismatch-badge",children:"Mismatch"})]}),n.jsxs(Pn,{children:["The shared link was created with a newer version of the GUI (",n.jsxs("strong",{children:["v",e.guiWarning.shared]}),") than your current version (",n.jsxs("strong",{children:["v",e.guiWarning.current]}),"). Some interface options or features may not function as expected."]})]}),e.ergogenWarning&&n.jsxs(Sn,{"data-testid":r&&`${r}-ergogen-warning`,children:[n.jsxs(En,{children:["Ergogen Version Mismatch",n.jsx(In,{"data-testid":"ergogen-mismatch-badge",children:"Mismatch"})]}),n.jsxs(Pn,{children:["The shared link was created with a newer version of Ergogen (",n.jsx("strong",{children:e.ergogenWarning.shared}),") than your current version (",n.jsx("strong",{children:e.ergogenWarning.current}),"). Some features or syntax might not be supported."]})]}),e.customErgogenWarning&&n.jsxs(Sn,{"data-testid":r&&`${r}-custom-ergogen-warning`,children:[n.jsxs(En,{children:["Custom Ergogen Version Used",n.jsx(In,{"data-testid":"custom-version-badge",children:"Custom"})]}),n.jsxs(Pn,{children:["The shared link was created using a custom version of Ergogen:"," ",n.jsx("strong",{children:e.customErgogenWarning.shared}),".",n.jsx("br",{}),"You can investigate the repository used here:",n.jsx("br",{}),n.jsx(af,{href:e.customErgogenWarning.url,target:"_blank",rel:"noopener noreferrer","data-testid":r&&`${r}-custom-repo-link`,children:e.customErgogenWarning.label})]})]})]}),n.jsxs(cf,{children:[n.jsx(df,{onClick:o,size:"medium","data-testid":r&&`${r}-cancel`,"aria-label":"Cancel configuration loading",children:"Cancel"}),n.jsx(lf,{onClick:t,size:"medium","data-testid":r&&`${r}-accept`,"aria-label":"Accept and load configuration",children:"Accept and Load"})]})]})}),tf=f.div`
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
`,nf=f.div`
  background-color: ${s.colors.backgroundLight};
  border: 1px solid ${s.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 550px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,of=f.h2`
  margin: 0 0 0.5rem 0;
  font-size: ${s.fontSizes.h3};
  color: ${s.colors.error};
`,rf=f.p`
  margin: 0 0 1.5rem 0;
  font-size: ${s.fontSizes.base};
  color: ${s.colors.textDarker};
  line-height: 1.4;
`,sf=f.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
`,Sn=f.div`
  background-color: ${s.colors.backgroundLighter};
  border-left: 4px solid ${s.colors.warningDark};
  padding: 1rem;
  border-radius: 4px;
`,En=f.div`
  font-size: ${s.fontSizes.base};
  font-weight: ${s.fontWeights.bold};
  color: ${s.colors.warningDark};
  margin-bottom: 0.25rem;
`,In=f.span`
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
`,Pn=f.div`
  font-size: ${s.fontSizes.bodySmall};
  color: ${s.colors.textDark};
  line-height: 1.5;

  strong {
    color: ${s.colors.text};
  }
`,af=f.a`
  display: inline-block;
  margin-top: 0.5rem;
  color: ${s.colors.accent};
  text-decoration: underline;
  word-break: break-all;

  &:hover {
    color: ${s.colors.accentSecondary};
  }
`,cf=f.div`
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
`,lf=f(me)`
  background-color: ${s.colors.accent};
  color: ${s.colors.white};

  &:hover {
    background-color: ${s.colors.accentDark};
  }
`,df=f(me)`
  background-color: ${s.colors.backgroundLighter};
  color: ${s.colors.textDark};

  &:hover {
    background-color: ${s.colors.buttonHover};
  }
`;let ii=null,si=!1;const uf=()=>{si||(ii=Ji(),si=!0);const e=ii,t=[];let o=null;const r=e!=null&&e.success?e.config:null,[i,a]=p.useState(null);return p.useEffect(()=>{a(r)},[r]),e&&(e.success||(o=e.message,console.error("[App] Failed to load shared configuration from hash",{error:e.error,message:e.message,hashLength:window.location.hash.length})),window.history.replaceState(null,"",window.location.pathname+window.location.search)),n.jsx(rc,{initialInjectionInput:t,hashError:o,children:n.jsx(hf,{hasInitialSharedConfig:r!==null,pendingSharedConfig:i})})};function pf(){const[e,t]=p.useState(null),o=new URLSearchParams(window.location.search).has("force_update");if(p.useEffect(()=>{Qp({onUpdate:r=>{t(r)}})},[]),o)return()=>{console.log("[SW] Force-update triggered via ?force_update URL parameter."),window.location.reload()};if(e)return()=>{let r;if("serviceWorker"in navigator){let a=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{a||(a=!0,r&&clearTimeout(r),window.location.reload())})}const i=e.waiting;i?(i.postMessage({type:"SKIP_WAITING"}),r=setTimeout(()=>{window.location.reload()},1e3)):window.location.reload()}}function ff(){const[e,t]=p.useState(null),[o,r]=p.useState(!1),[i,a]=p.useState(!1),c=new URLSearchParams(window.location.search).has("force_install");return p.useEffect(()=>{(()=>{const b=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(display-mode: standalone)").matches,y=window.navigator.standalone===!0;a(b||y)})();const m=b=>{b.preventDefault(),t(b),console.log("[PWA] beforeinstallprompt event fired and captured.")},g=()=>{console.log("[PWA] appinstalled event fired."),a(!0),r(!1)};return window.addEventListener("beforeinstallprompt",m),window.addEventListener("appinstalled",g),()=>{window.removeEventListener("beforeinstallprompt",m),window.removeEventListener("appinstalled",g)}},[]),{onInstall:()=>{B("pwa_install_click"),r(!0),e?(e.prompt(),e.userChoice.then(d=>{d.outcome==="accepted"?(console.log("[PWA] User accepted the install prompt"),B("pwa_install_accepted"),a(!0)):(console.log("[PWA] User dismissed the install prompt"),B("pwa_install_dismissed")),r(!1),t(null)})):(console.log("[PWA] Install prompt triggered (deferredPrompt is not available on this device/browser)"),alert('PWA installation is not supported by this browser or is restricted on this device. If you are on iOS/iPadOS, please open this site in Safari and select "Add to Home Screen" from the Share menu.'),r(!1))},isAvailable:!!e||c,isInstalled:i,isInstalling:o}}const hf=({hasInitialSharedConfig:e,pendingSharedConfig:t})=>{var I;const o=$e(),r=o==null?void 0:o.configInput,i=fi(),a=pf(),c=ff(),l=p.useRef(0);l.current=((I=o==null?void 0:o.configs)==null?void 0:I.length)||0,p.useEffect(()=>{B("page_view",{page_path:i.pathname,stored_configs_count:l.current})},[i.pathname]);const h=p.useRef(!1),[d,m]=p.useState(e),{currentConflict:g,processInjectionsWithConflictResolution:b,handleConflictResolution:y,handleConflictCancel:k}=Xt({setInjectionInput:S=>o==null?void 0:o.setInjectionInput(S),setConfigInput:S=>o==null?void 0:o.loadPreview(S),generateNow:async(S,D,M)=>{o&&await o.generateNow(S,D,M)},getCurrentInjections:()=>(o==null?void 0:o.injectionInput)||[],onComplete:async(S,D)=>{localStorage.setItem("ergogen:injection",JSON.stringify(D)),o==null||o.loadPreview(S)},setError:S=>o==null?void 0:o.setError(S)}),[u,L]=p.useState(null),_=(S,D)=>{const M=qt.version,A=qn("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935");let x=!0,$,N,T;if(S){const O=et(M),J=et(S);O&&J&&!Rn(O,J)&&(x=!1,$={current:M,shared:S})}if(D){if(Ds(D)&&D!==A){x=!1;const ee=Jn(D);T={shared:D,url:ee.url,label:ee.label}}const O=lr(A)||St(),J=lr(D);if(J){const ee=et(O),de=et(J);ee&&de&&!Rn(ee,de)&&(x=!1,N={current:O,shared:J})}}return{isCompatible:x,guiWarning:$,ergogenWarning:N,customErgogenWarning:T}},j=p.useCallback((S,D)=>{o&&(D!==void 0&&D.length>0?b(D,S).catch(M=>{console.error("[App] Error processing injections:",M),o.setError(`Failed to process injections: ${M instanceof Error?M.message:"Unknown error"}`)}):(o.loadPreview(S),o.generateNow(S,o.injectionInput,{pointsonly:!1})))},[o,b]),R=()=>{var S;u&&(B("shared_config_accepted",{has_injections:!!(u.injections&&u.injections.length>0),injections_count:((S=u.injections)==null?void 0:S.length)||0}),j(u.config,u.injections),L(null))},P=()=>{var S;u&&B("shared_config_declined",{has_injections:!!(u.injections&&u.injections.length>0),injections_count:((S=u.injections)==null?void 0:S.length)||0}),L(null)};p.useEffect(()=>{if(!o||!t||h.current)return;h.current=!0,m(!1);const S=_(t.guiVersion,t.ergogenVersion);S.isCompatible?j(t.config,t.injections):L({config:t.config,injections:t.injections,report:S})},[o,t,j]),p.useEffect(()=>{if(!o)return;const S=()=>{const D=Ji();if(D)if(D.success){const M=D.config,A=_(M.guiVersion,M.ergogenVersion);A.isCompatible?j(M.config,M.injections):L({config:M.config,injections:M.injections,report:A}),window.history.replaceState(null,"",window.location.pathname+window.location.search)}else console.error("[App] Failed to load shared configuration from hash (hashchange)",{error:D.error,message:D.message,hashLength:window.location.hash.length}),o.setError(D.message),window.history.replaceState(null,"",window.location.pathname+window.location.search)};return window.addEventListener("hashchange",S),()=>{window.removeEventListener("hashchange",S)}},[o,j]);const z=d||u!==null||g!==null;return n.jsxs(n.Fragment,{children:[u&&n.jsx(ef,{report:u.report,onAccept:R,onCancel:P,"data-testid":"share-compatibility-dialog"}),g&&n.jsx(Vt,{injectionName:g.name,injectionType:g.type,onResolve:y,onCancel:k,"data-testid":"conflict-dialog"}),(o==null?void 0:o.isBulkDownloadOpen)&&n.jsx($p,{isOpen:o.isBulkDownloadOpen,configs:o.configs,injections:o.injectionInput,debug:o.debug,stlPreview:o.stlPreview,onClose:()=>o.setIsBulkDownloadOpen(!1),"data-testid":"bulk-download-dialog"}),n.jsx(Eu,{onUpdate:a}),n.jsx(Nu,{visible:(o==null?void 0:o.isGenerating)??!1,"data-testid":"loading-bar"}),n.jsx(Wu,{}),n.jsx(Vu,{isOpen:(o==null?void 0:o.showSideNav)??!1,onClose:()=>o==null?void 0:o.setShowSideNav(!1),"data-testid":"side-navigation"}),n.jsx(gf,{children:n.jsxs(_s,{children:[n.jsx(ln,{path:"/",element:r?n.jsx(wd,{pwaState:c}):z?null:n.jsx(cr,{to:{pathname:"/new",search:i.search},replace:!0})}),n.jsx(ln,{path:"/new",element:n.jsx(au,{})}),n.jsx(ln,{path:"*",element:n.jsx(cr,{to:"/",replace:!0})})]})}),(o==null?void 0:o.currentConflict)&&n.jsx(Vt,{injectionName:o.currentConflict.name,injectionType:o.currentConflict.type,onResolve:o.handleConflictResolution,onCancel:o.handleConflictCancel,"data-testid":"conflict-resolution-dialog"})]})},gf=f.div`
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  overflow: auto;
`;let ai=!1;const mf=e=>{ai||(e.editor.defineTheme("ergogen-theme",{base:"vs-dark",inherit:!0,rules:[],colors:{"editor.background":s.colors.backgroundLight}}),ai=!0)};_i();const bf=f.div`
  display: flex;
  flex-direction: column;
  color: #ffffff;
  height: 100%;
  width: 100%;
  font-family: 'Roboto', sans-serif;
`,wf=js`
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
`;gi.config({paths:{vs:"/monaco/vs"}});gi.init().then(e=>{mf(e);const t=document.getElementById("root");$s.createRoot(t).render(n.jsx(pi.StrictMode,{children:n.jsx(Cs,{basename:("/".startsWith("."),"/"),children:n.jsxs(bf,{children:[n.jsx(wf,{}),n.jsx(uf,{})]})})}))});export{Tt as a,s as t};
