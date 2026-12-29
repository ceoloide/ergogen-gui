const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/PcbPreview-DnP2nD9e.js","assets/vendor-DGD9fwkQ.js","assets/StlPreview-DIFLc8rt.js","assets/three-idzRVsyg.js","assets/js-yaml-B5MQNTTm.js","assets/jszip-DNlvzH8f.js"])))=>i.map(i=>d[i]);
import{f as Ct,r as u,h as yr,i as As,j as n,k as Ds,y as f,l as Qi,m as ea,n as kr,o as ta,O as tn,p as Ns,q as na,t as oa,v as zs,w as Os,x as ra,z as sa,A as Qn,B as Ms,L as Ws,C as ia,D as bn,N as _r,E as aa,G as Fs,e as ca,H as la}from"./vendor-DGD9fwkQ.js";import{j as ke}from"./js-yaml-B5MQNTTm.js";import{J as eo}from"./jszip-DNlvzH8f.js";import{_ as Ts}from"./three-idzRVsyg.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function o(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(s){if(s.ep)return;s.ep=!0;const a=o(s);fetch(s.href,a)}})();const to=()=>{if(typeof window>"u"||!("Worker"in window))return null;try{return new Worker(new URL("/assets/ergogen.worker-DrMo-OSq.js",import.meta.url),{type:"module"})}catch(e){return console.error("Failed to create worker:",e),null}},Us=()=>{if(typeof window>"u"||!("Worker"in window))return null;try{return new Worker(new URL("/assets/jscad.worker-iusdDc3C.js",import.meta.url),{type:"module"})}catch(e){return console.error("Failed to create JSCAD worker:",e),null}},da=()=>{if(typeof window>"u"||!("Worker"in window))return null;try{return new Worker(new URL("/assets/autorouter.worker-ehQsU3fc.js",import.meta.url),{type:"module"})}catch{return null}},ua="0.22.3",nn={version:ua},Et={GENERATION_WORKER_FAILED:{kind:"app",message:"The generation worker failed to load or threw an uncaught error.",fix:"Reload the page. If the error comes back, report it with this console output."},STL_WORKER_FAILED:{kind:"app",message:"The STL conversion worker failed to load or threw an uncaught error.",fix:"Reload the page. If the error comes back, turn off STL Preview in the settings and report the error with this console output."},STL_CONVERSION_FAILED:{kind:"app",message:"The STL conversion worker could not convert a case.",fix:"Check that the case has a closed outline and an extrusion. If it does, report the error with this console output."},STL_PREVIEW_FAILED:{kind:"app",message:"The 3D preview of a case failed to render.",fix:"Check that the browser has WebGL turned on. If the error comes back, turn off STL Preview in the settings and report the error with this console output."},GENERATION_WORKER_TIMEOUT:{kind:"app",message:"The generation worker did not finish in time.",fix:"Generate the configuration alone in the editor. If it finishes there, download fewer configurations at once."},CONFIG_INVALID:{kind:"config",message:"Ergogen could not generate the configuration.",fix:"Correct the configuration as the error under the editor says, then generate again."},INJECTION_INVALID:{kind:"config",message:"A custom footprint or template could not be loaded.",fix:"Correct or delete the custom footprint or template that the error names, then generate again."},SHARE_LINK_INVALID:{kind:"config",message:"The app could not read the configuration in a share link.",fix:"Copy the whole link again, or ask its sender for a new one."},SHARE_LINK_COPY_FAILED:{kind:"app",message:"The browser did not let the app copy a share link.",fix:"Select the link in the dialog and copy it by hand, or allow clipboard access for this site."},REPOSITORY_LOAD_FAILED:{kind:"config",message:"The app could not load a configuration from a repository.",fix:"Check the address of the repository, that it is public, and that it holds an Ergogen configuration, then load it again."},LOCAL_FILE_LOAD_FAILED:{kind:"config",message:"The app could not load a configuration from a local file.",fix:"Choose a YAML or JSON file, or a ZIP or EKB archive that holds a configuration, then load it again."},AUTOROUTING_BOARD_INVALID:{kind:"config",message:"The autorouter could not read a PCB or its extra rules.",fix:"Set the template of the PCB to kicad8, and correct the extra rules in the settings as the message beside the PCB says."},AUTOROUTING_FAILED:{kind:"app",message:"The autorouter stopped before it routed a PCB.",fix:"Reload the page and route the PCB again, with a longer time limit in the settings if it ran out of time. If the error comes back, report it with this console output."},BULK_DOWNLOAD_FAILED:{kind:"app",message:"The app could not create the archive of the configurations.",fix:"Download fewer configurations at once. If the error comes back, report it with this console output."},CONFIG_STORAGE_FAILED:{kind:"app",message:"The app could not read or write the configurations in the browser storage.",fix:"Allow this site to store data, and free space if the storage is full. Do not clear the data of this site, because that deletes the configurations."},SERVICE_WORKER_FAILED:{kind:"app",message:"The browser did not register the service worker, so the app does not work offline.",fix:"Allow this site to store data, then reload the page. Private windows can block service workers."},UNCLASSIFIED:{kind:"app",message:"The app caught an error that has no diagnostic code.",fix:"Report the error with this console output, so that a maintainer can give it a code."}};class Ge extends Error{code;constructor(t,o){super(Et[t].message,o),this.name="DiagnosticError",this.code=t}}const no=e=>e instanceof Ge&&e.cause!==void 0?no(e.cause):e instanceof Error?e.message:String(e),fa="https://github.com/ceoloide/ergogen-gui/blob/main/docs/diagnostics.md",pa=".agents/skills/ergogen-gui-diagnostics/SKILL.md",ha=e=>e.toLowerCase(),ga=(e,t,o)=>{const r=Et[e],s=ha(e);return[`${e}: ${r.message}`,...o===r.message?[]:[`Error: ${o}`],`Location: ${t}`,`Fix: ${r.fix}`,`Docs: ${fa}#${s}`,`Agents: ${pa}#${s}`].join(`
`)},oo=e=>{const t=`v${Ct.version}`,o=Ct.version,r=Ct.repository,s=r.startsWith("github:")?r.replace("github:","https://github.com/"):r.replace(/^git\+/,"").replace(/\.git$/,"");if(!e)return{label:t,url:s,displayText:o,isCustom:!1,isHash:!1,isTag:!1};if(e.includes("@")){const w=e.split("@"),k=w[1]||e;return{label:e,url:e.startsWith("ergogen@")?`${s}/releases/tag/v${k}`:`https://www.npmjs.com/package/${w[0]}`,displayText:k,isCustom:!0,isHash:!1,isTag:!0}}const a=e.startsWith("github:")?e.slice(7):e,[c,d]=a.split("#"),h=c==="ergogen/ergogen",l=`https://github.com/${c}`;if(h){if(!d)return{label:"latest",url:l,displayText:o,isCustom:!1,isHash:!1,isTag:!1};if(/^v\d+\.\d+\.\d+$/.test(d))return{label:d,url:`${l}/releases/tag/${d}`,displayText:d.slice(1),isCustom:!1,isHash:!1,isTag:!0};const w=d.length===40&&/^[0-9a-fA-F]{40}$/.test(d),k=w?t:d,g=w?`${l}/commit/${d}`:`${l}/tree/${d}`;return{label:d,url:g,displayText:k,isCustom:!0,isHash:w,isTag:!w}}if(!d)return{label:a,url:l,displayText:o,isCustom:!0,isHash:!1,isTag:!1};const p=d.length===40&&/^[0-9a-fA-F]{40}$/.test(d),m=p?t:d,b=p?`${l}/commit/${d}`:`${l}/tree/${d}`;return{label:a,url:b,displayText:m,isCustom:!0,isHash:p,isTag:!p}},ro=e=>{if(e.includes("@")){const s=e.split("@"),a=s[1]||e,c=s[0];return`github:${c==="ergogen"?"ergogen/ergogen":c}#v${a}`}const t=e.startsWith("github:")?e.slice(7):e,[o,r]=t.split("#");return r?`github:${o}#${r}`:`github:${o}#v${Ct.version}`},st=e=>{const o=e.replace(/^v/,"").match(/^(\d+)\.(\d+)\.(\d+)/);return o?[Number(o[1]),Number(o[2]),Number(o[3])]:null},Fn=(e,t)=>{for(let o=0;o<3;o++){if(e[o]>t[o])return!0;if(e[o]<t[o])return!1}return!0},vr=e=>{const t=e.match(/(?:^|#|@|v)(\d+\.\d+\.\d+)/);return t?t[1]:null},ma=e=>{const t=e.startsWith("github:")?e.slice(7):e,[o]=t.split("#");return!e.startsWith("github:")&&!e.includes("/")?!1:o!=="ergogen/ergogen"},Bs=()=>{if(typeof window>"u")return!1;const e=window.navigator;return typeof window.matchMedia=="function"&&window.matchMedia("(display-mode: standalone)").matches||e.standalone===!0},Gs=e=>{if(typeof window>"u")return!0;if(window.__FORCE_ANALYTICS__===!0||e.startsWith("G-TEST"))return!1;const t=window.location.hostname;return!!(t==="localhost"||t==="127.0.0.1"||t==="[::1]"||t.endsWith(".localhost"))},ba=()=>{if(typeof document>"u"||!document.cookie)return;const e=document.cookie.split(";");for(const t of e){const o=t.indexOf("="),r=(o>-1?t.substring(0,o):t).trim();if(r.startsWith("_ga")){document.cookie=`${r}=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`;const a=window.location.hostname.split(".");for(;a.length>0;){const c=a.join(".");document.cookie=`${r}=; Path=/; Domain=.${c}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,document.cookie=`${r}=; Path=/; Domain=${c}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,a.shift()}}}},xa=()=>{if(!(typeof indexedDB>"u"))try{indexedDB.deleteDatabase("workbox-background-sync")}catch{}},Ks=()=>typeof window>"u"||!window.location?void 0:`${window.location.origin&&window.location.origin!=="null"?window.location.origin:`${window.location.protocol||"https:"}//${window.location.hostname||"localhost"}`}${window.location.pathname||"/"}`,Vt=()=>{if(typeof document>"u"||!document.referrer)return{};let e;try{e=new URL(document.referrer)}catch{return{}}return{page_referrer:e.origin===window.location.origin?`${e.origin}${e.pathname}`:document.referrer}},Vs="ergogen:consent:sendUsageMetrics",wa="ergogen:config:sendUsageMetrics",ya="ergogen:settings";let Yt;const jr=e=>{const t=localStorage.getItem(e);if(t!==null)try{const o=JSON.parse(t);return typeof o=="boolean"?o:void 0}catch{return}},ka=()=>{const e=localStorage.getItem(ya);if(e!==null)try{const t=JSON.parse(e);return t&&typeof t=="object"&&typeof t.sendUsageMetrics=="boolean"?t.sendUsageMetrics:void 0}catch{return}},on=()=>{if(typeof window>"u")return!1;if(Yt!==void 0)return Yt;try{const e=jr(Vs);if(e!==void 0)return e;if(jr(wa)===!1||ka()===!1)return!1}catch{return!1}return!Bs()},_a=e=>{try{localStorage.setItem(Vs,JSON.stringify(e)),Yt=void 0}catch{Yt=e}};let gt=!1;const Hs=()=>{if(typeof window>"u")return;const e=on(),t="G-46F2L343EK",o=Gs(t),r=document.getElementById("gtag-script");if(r||(gt=!1),e&&t&&!o){delete window["ga-disable-"+t];const s=window,a={send_page_view:!1,allow_google_signals:!1,allow_ad_personalization_signals:!1},c=()=>s.gtag?.("set",{page_location:Ks(),...Vt()});if(r)gt&&(c(),s.gtag?.("config",t,{...a,...Vt()}),gt=!1);else{const d=document.createElement("script");d.async=!0,d.src=`https://www.googletagmanager.com/gtag/js?id=${t}`,d.id="gtag-script",document.head.appendChild(d);const h=s.dataLayer||[];s.dataLayer=h,s.gtag=function(){h.push(arguments)},s.gtag("js",new Date),c(),s.gtag("config",t,{...a,...Vt()}),gt=!1}Ra()}else window["ga-disable-"+t]=!0,r&&(gt=!0),ba(),xa(),Ia()},va=new Set(["yaml","yml","json","zip","ekb"]),ja=e=>{const t=e.lastIndexOf("."),o=t>=0?e.slice(t+1).toLowerCase():"";return va.has(o)?o:"other"},$a=new Set(["footprint","outline","template"]),Js=e=>$a.has(e)?e:"other",Ca=100,Sa=/^at\s|^[^\s@]*@\S+:\d+:\d+$/,Ea=e=>{if(!e.stack)return;const t=String(e),r=(e.stack.startsWith(t)?e.stack.slice(t.length):e.stack).split(`
`).map(s=>s.trim()).filter(s=>Sa.test(s));return r.length>0?r.join(" ").slice(0,Ca):void 0},B=(e,t)=>{if(on()&&!Gs("G-46F2L343EK")&&window.gtag){const r={page_location:Ks(),...Vt()};window.gtag("set",r),window.gtag("event",e,{...r,gui_version:nn.version,ergogen_version:ro("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935"),is_pwa:Bs(),...t})}},oe=(e,t,o,r="UNCLASSIFIED")=>{const s=e instanceof Ge?e.code:r;console.error(ga(s,o,no(e))),B("exception",{description:`[${o}] ${s}`,fatal:t,error_stack:e instanceof Error?Ea(e):void 0,error_code:s,error_kind:Et[s].kind,error_location:o})};let Xt=!1;const qs=e=>{oe(e.error||e.message,!1,"unhandled_error")},Ys=e=>{oe(e.reason||"Unhandled Promise Rejection",!1,"unhandled_rejection")},Ra=()=>{typeof window>"u"||Xt||(window.addEventListener("error",qs),window.addEventListener("unhandledrejection",Ys),Xt=!0)},Ia=()=>{typeof window>"u"||Xt&&(window.removeEventListener("error",qs),window.removeEventListener("unhandledrejection",Ys),Xt=!1)};function La(e){function t(l,p){return l>>>p|l<<32-p}const o=[],r=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],s=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],a=unescape(encodeURIComponent(e));for(let l=0;l<a.length;l++){const p=a.charCodeAt(l);o[l>>2]|=p<<24-l%4*8}const c=a.length;o[c>>2]|=128<<24-c%4*8;const d=(c+8>>6)+1;o[d*16-1]=c*8;for(let l=0;l<d;l++){const p=[];for(let S=0;S<16;S++)p[S]=o[l*16+S]||0;for(let S=16;S<64;S++){const j=t(p[S-15],7)^t(p[S-15],18)^p[S-15]>>>3,N=t(p[S-2],17)^t(p[S-2],19)^p[S-2]>>>10;p[S]=p[S-16]+j+p[S-7]+N|0}let m=r[0],b=r[1],w=r[2],k=r[3],g=r[4],P=r[5],C=r[6],L=r[7];for(let S=0;S<64;S++){const j=t(g,6)^t(g,11)^t(g,25),N=g&P^~g&C,A=L+j+N+s[S]+p[S]|0,z=t(m,2)^t(m,13)^t(m,22),E=m&b^m&w^b&w,U=z+E|0;L=C,C=P,P=g,g=k+A|0,k=w,w=b,b=m,m=A+U|0}r[0]=r[0]+m|0,r[1]=r[1]+b|0,r[2]=r[2]+w|0,r[3]=r[3]+k|0,r[4]=r[4]+g|0,r[5]=r[5]+P|0,r[6]=r[6]+C|0,r[7]=r[7]+L|0}let h="";for(let l=0;l<8;l++){const p=r[l];h+=(p>>>24&255).toString(16).padStart(2,"0"),h+=(p>>>16&255).toString(16).padStart(2,"0"),h+=(p>>>8&255).toString(16).padStart(2,"0"),h+=(p&255).toString(16).padStart(2,"0")}return h}function Xs(e,t){if(!e||typeof e!="object")return!1;const o=e;for(const r of t)if(o[r]===!0)return!0;for(const r of Object.keys(o))if(Xs(o[r],t))return!0;return!1}const xn=e=>Math.round((e+Number.EPSILON)*100)/100,$r=e=>{if(!e||typeof e!="object")return;const t=e.meta;if(!t||typeof t!="object")return;const o=t.zone;if(o){if(typeof o=="object"&&o!==null)return o.name;if(typeof o=="string")return o}},wn=e=>typeof e=="number"||typeof e=="string"||typeof e=="object"&&e!==null;function Pa(e,t,o,r){const s=ke.load(e)||{},a=ke.load(t)||{},c=s.outlines||{},d=Object.keys(c),h=d.filter(D=>!D.startsWith("_")).length,l=d.length,p=Object.keys(s.pcbs||{}).length,m=Object.keys(s.cases||{}).length,b=Xs(s.pcbs,["reversible","reverse"]),w=s.points||{},k=Object.keys(w.zones||{}).length,g=w.zones||{},P=Object.keys(g),C=wn(w.mirror),L=C||Object.values(g).some(D=>wn(D?.mirror)),S=P.filter(D=>{const M=g[D];return M&&typeof M=="object"&&("columns"in M||"rows"in M)}),j=S.length,N=j>0;let A="",z="",E="",U=0;const I=Object.keys(a);if(N){const D=[...S].sort(),M=[],H=[],J=[];for(const te of D){const ne=g[te],V=Object.keys(ne?.columns||{}),T=Object.keys(ne?.rows||{}),ee=C||wn(ne?.mirror);let ie=I.filter(ue=>{const be=a[ue];if($r(be)!==te)return!1;if(be&&typeof be=="object"){const _e=be.meta;if(_e&&typeof _e=="object"&&_e.mirrored===!0)return!1}return!0}).length;ee&&(ie*=2),M.push(V.length),H.push(T.length),J.push(ie),U+=ie}A=M.join(","),z=H.join(","),E=J.join(",")}const v=I.map(D=>{const M=a[D],H=$r(M),te=(H?S.includes(H):!1)?"K":"A",ne=xn(M?.x??0),V=xn(M?.y??0),T=xn(M?.r??0);return{name:D,type:te,x:ne,y:V,r:T}});v.sort((D,M)=>D.x!==M.x?D.x-M.x:D.y!==M.y?D.y-M.y:D.r!==M.r?D.r-M.r:D.name.localeCompare(M.name));const _=v.map(D=>`${D.type}${D.x.toString()};${D.y.toString()};${D.r.toString()}`).join("|"),O=La(_).substring(0,12),F=!L&&b?U*2:U;return{total_generation_time_ms:o,count_outlines:h,count_raw_outlines:l,count_pcbs:p,count_cases:m,is_reversible:b,is_mirrored:L,count_zones:k,matrix_zones:j,has_matrix:N,matrix_col_counts:A,matrix_row_counts:z,matrix_key_counts:E,matrix_keys:U,keyboard_keys:F,config_id:O,previous_config_id:r}}const at=e=>Array.isArray(e)&&e.length===3&&typeof e[0]=="string"&&typeof e[1]=="string"&&typeof e[2]=="string",Zs=(e,t,o)=>!o||o.length===0?{hasConflict:!1}:o.some(s=>at(s)&&s[0]===e&&s[1]===t)?{hasConflict:!0,conflictingName:t}:{hasConflict:!1},Aa=(e,t)=>{if(!t||t.length===0)return[];const o=[];for(const r of e){if(!at(r))continue;const[s,a]=r,c=Zs(s,a,t);c.hasConflict&&o.push({injection:r,conflict:c})}return o},Qs=(e,t,o)=>{if(!o||o.length===0)return t;const r=new Set(o.filter(c=>at(c)&&c[0]===e).map(c=>c[1]));let s=1,a=`${t}_${s}`;for(;r.has(a);)s++,a=`${t}_${s}`;return a},yn=(e,t,o)=>{const r=t?[...t]:[];for(const s of e){if(!at(s)){console.warn("[mergeInjectionArraysWithResolution] Skipping invalid injection format:",s);continue}const[a,c,d]=s;if(!Zs(a,c,r).hasConflict)r.push([a,c,d]);else{if(o==="skip")continue;if(o==="overwrite"){const l=r.findIndex(p=>at(p)&&p[0]===a&&p[1]===c);l!==-1&&(r[l]=[a,c,d])}else if(o==="keep-both"){const l=Qs(a,c,r);r.push([a,l,d])}}}return r},rn=e=>{const[t,o]=u.useState([]),r=t.length>0?t[0]:null,[s,a]=u.useState(null),[c,d]=u.useState(null),[h,l]=u.useState(null),p=u.useRef(!1),m=u.useCallback(async(P,C,L=null,S)=>{const j=S||e.getCurrentInjections();if(P.length===0){e.setInjectionInput(j),e.setConfigInput(C),await e.generateNow(C,j,{pointsonly:!1}),await e.onComplete?.(C,j);return}const N=P.filter(U=>at(U)?!0:(console.warn("[useInjectionConflictResolution] Skipping invalid injection format:",U),!1));if(N.length===0){e.setInjectionInput(j),e.setConfigInput(C),await e.generateNow(C,j,{pointsonly:!1}),await e.onComplete?.(C,j);return}const A=Aa(N,j);if(A.length>0&&!L){const U=A.map(I=>({injection:I.injection,conflict:I.conflict}));B("conflict_encountered",{conflict_count:A.length}),o(U),a(N),d(C),l(j),e.onConflictPause?.();return}const E=yn(N,j,L||"skip");e.setInjectionInput(E),e.setConfigInput(C),await e.generateNow(C,E,{pointsonly:!1}),await e.onComplete?.(C,E)},[e]),b=u.useCallback(async(P,C)=>{if(!(p.current||!s||c===null||t.length===0))if(C){p.current=!0;const L=c,S=h||e.getCurrentInjections(),j=s,N=t.length;o([]),a(null),d(null),l(null),B("conflict_resolved",{strategy:P,apply_to_all:!0,remaining_count:N});try{const A=yn(j,S,P);e.setInjectionInput(A),e.setConfigInput(L),await e.generateNow(L,A,{pointsonly:!1}),await e.onComplete?.(L,A)}finally{p.current=!1}}else{B("conflict_resolved",{strategy:P,apply_to_all:!1,remaining_count:t.length});const L=t[0],[S,j]=L.injection,N=L.injection,A=t.slice(1);o(A);let z=[...h||e.getCurrentInjections()],E=[...s||[]];if(P==="overwrite")z=z.filter(U=>!(U[0]===S&&U[1]===j));else if(P==="skip")E=E.filter(U=>!(U[0]===S&&U[1]===j&&U[2]===N[2]));else if(P==="keep-both"){const U=Qs(S,j,z),I=[S,U,N[2]];z=[...z,I],E=E.filter(v=>!(v[0]===S&&v[1]===j&&v[2]===N[2]))}if(A.length===0){p.current=!0;const U=c;a(null),d(null),l(null);try{const I=yn(E,z,"skip");e.setInjectionInput(I),e.setConfigInput(U),await e.generateNow(U,I,{pointsonly:!1}),await e.onComplete?.(U,I)}finally{p.current=!1}}else l(z),a(E)}},[s,c,h,t,e]),w=u.useCallback(()=>{o([]),a(null),d(null),l(null)},[]),k=u.useCallback(()=>{B("conflict_cancelled",{remaining_count:t.length}),w(),e.setError?.("Loading cancelled by user")},[e,w,t.length]);return{currentConflict:u.useMemo(()=>r?{name:r.injection[1],type:r.injection[0]}:null,[r]),processInjectionsWithConflictResolution:m,handleConflictResolution:b,handleConflictCancel:k,clearConflicts:w}},Da={templates:"4.3.0",outlines:"4.3.0"},Lt=()=>Ct.version,Cr=e=>{const t=e.split("-")[0].replace(/^v/,"").split(".");for(;t.length<3;)t.push("0");return t.length>3||!t.every(o=>/^\d+$/.test(o))?null:[Number(t[0]),Number(t[1]),Number(t[2])]},Na=(e,t)=>{const o=Cr(e),r=Cr(t);if(!o||!r)return!1;const[s,a,c]=o,[d,h,l]=r;return s===d&&(a>h||a===h&&c>=l)},za=(e,t)=>{const o=st(t),r=st(Da[e]);return o!==null&&r!==null?Fn(o,r):!1},Oa=()=>({templates:"",outlines:""}),me=e=>{if(typeof window<"u"&&window.location)try{const r=new URLSearchParams(window.location.search).get(`ff_${e}`);if(r==="true")return!0;if(r==="false")return!1}catch(o){console.warn("[FeatureFlags] Failed to check URL query parameters:",o)}const t=Oa()[e];return t==="true"?!0:t==="false"?!1:za(e,Lt())},Ma=50*1024*1024,Wa=10*1024*1024,kn=(e,t)=>{const o=`${t}/`;let r=e;return r.startsWith(o)&&(r=r.substring(o.length)),r=r.replace(/\.(js|svg)$/,""),r},Fa=e=>{let t=e.file("config.yaml")||e.file("config.yml");if(!t){const o=e.file(/^config\.(yaml|yml)$/i);o&&o.length>0&&(t=o[0])}if(!t)throw new Error("The archive is missing a config.yaml file in the root directory.");return t},Tn=(e,t)=>{if(t&&e>Ma)throw new Error(`File exceeds the maximum size limit of 50MB for archives (current size: ${(e/(1024*1024)).toFixed(1)}MB).`);if(!t&&e>Wa)throw new Error(`File exceeds the maximum size limit of 10MB for text files (current size: ${(e/(1024*1024)).toFixed(1)}MB).`)},ei=(e,t,o)=>{const r=[];return e.forEach(s=>r.push(["footprint",s.name,s.content])),t.forEach(s=>r.push(["outline",s.name,s.content])),o.forEach(s=>r.push(["template",s.name,s.content])),r},Ta=async e=>{let t;try{t=await eo.loadAsync(e)}catch{throw new Error("The file appears to be corrupted. Please verify the file and try again.")}const r=await Fa(t).async("string"),s=[],a=[];return t.forEach((c,d)=>{if(d.dir)return;const h=c.startsWith("outlines/")&&/\.(js|svg)$/.test(c);if(!(!h&&!c.endsWith(".js"))){if(c.startsWith("footprints/")){const l=d.async("string").then(p=>{const m=kn(c,"footprints");s.push({type:"footprint",name:m,content:p})});a.push(l)}else if(h&&me("outlines")){const l=d.async("string").then(p=>{const m=kn(c,"outlines");s.push({type:"outline",name:m,content:p})});a.push(l)}else if(c.startsWith("templates/")&&me("templates")){const l=d.async("string").then(p=>{const m=kn(c,"templates");s.push({type:"template",name:m,content:p})});a.push(l)}}}),await Promise.all(a),{config:r,injections:s}},Ua=40,Ba=3;class de extends Error{constructor(t){super(t),this.name="RateLimitError"}}const Ga=/^[A-Z][a-z]{2}, \d{2} [A-Z][a-z]{2} \d{4} \d{2}:\d{2}:\d{2} GMT$/,Ka=e=>{const t=e?.trim()??"";let o;if(/^\d+$/.test(t))o=Number(t);else if(Ga.test(t))o=Math.ceil((Date.parse(t)-Date.now())/1e3);else return null;return o>0?o:null},Va=e=>{const[t,o]=e<60?[e,"second"]:e<3600?[Math.ceil(e/60),"minute"]:[Math.ceil(e/3600),"hour"];return`${t} ${o}${t===1?"":"s"}`},Rt=(e,t)=>{const o=Ka(t.headers.get("Retry-After")),r=o===null?"":` ${Va(o)}`;return`Too many requests to ${e}. Please wait${r} and try again.`};class It extends Error{constructor(t){super(t),this.name="NotFoundError"}}const ti=/^https?:\/\//i,Ha=/^[a-zA-Z0-9-]+\/[a-zA-Z0-9_.-]+$/,sn=e=>{const t=e.trim();return Ha.test(t)?new URL(`https://github.com/${t}`):new URL(ti.test(t)?t:`https://${t}`)};class Ja{providersByHostname=new Map;otherHostsProvider=null;register(t,o=[]){o.length===0&&(this.otherHostsProvider=t);for(const r of o)this.providersByHostname.set(r,t)}resolveHostname(t){return this.providersByHostname.get(t)??null}resolve(t){let o;try{o=sn(t).hostname}catch{return null}return this.resolveHostname(o)??(ti.test(t.trim())?this.otherHostsProvider:null)}}const ct=new Ja,qa=e=>{const t=[],o=e.split(`
`);let r={};for(const s of o){const a=s.trim();if(a.startsWith("[submodule"))r.path&&r.url&&t.push({path:r.path,url:r.url}),r={};else{const c=a.indexOf("=");if(c!==-1){const d=a.substring(0,c).trim(),h=a.substring(c+1).trim();d==="path"?r.path=h:d==="url"&&(r.url=h)}}}return r.path&&r.url&&t.push({path:r.path,url:r.url}),t},Sr=e=>/^[A-Za-z0-9_.-]+$/.test(e)&&e!=="."&&e!=="..",ni=e=>{if(e.length!==2)return null;const[t,o]=e,r=o.replace(/\.git$/,"");return!Sr(t)||!Sr(r)?null:{owner:t,repo:r}},Ya=e=>e.startsWith("ssh://")||!e.includes("://")&&/^[^/]*:/.test(e),Xa=/^ssh:\/\/[\w.-]+@([^/:]+)(?::\d+)?\/(.*)$/,Za=/^[\w.-]+@([^/:]+):(.*)$/,Qa=(e,t)=>{const r=(t.startsWith("ssh://")?Xa:Za).exec(t);if(!r)return null;const[,s,a]=r,c=ni(a.replace(/\/$/,"").split("/"));if(!c)return null;const d=s.toLowerCase(),h=ct.resolveHostname(d);return h instanceof Pt?{provider:h,host:void 0,...c}:e.host&&new URL(e.host).hostname===d?{...e,...c}:null},ec=(e,t)=>{if(Ya(t))return Qa(e,t);if(!t.startsWith("./")&&!t.startsWith("../")){const a=ct.resolve(t);if(!(a instanceof Pt))return null;try{const{owner:c,repo:d,host:h}=a.parseUrl(t);return{provider:a,owner:c,repo:d,host:h}}catch{return null}}const o=[e.owner,e.repo];let r=t.endsWith("/")?t.slice(0,-1):t;for(;r.startsWith("./")||r.startsWith("../");)if(r.startsWith("./"))r=r.slice(2);else{if(o.pop()===void 0)return null;r=r.slice(3)}o.push(...r.split("/"));const s=ni(o);return s&&{...e,...s}};class Pt{async fetchConfig(t){const o=this.parseUrl(t),{owner:r,repo:s,branch:a,filePath:c,isRepoRoot:d}=o,h=o.host;console.log(`[GitHub] Starting fetch of ${r}/${s}`);const l=()=>({footprints:[],outlines:[],templates:[],pinnedCommits:new Map}),p=async(b,w,k,g,P,C)=>{const{footprints:L,outlines:S,templates:j,pinnedCommits:N}=b;try{const A=await this.fetchFileContent(r,s,".gitmodules",k,h),z=qa(A);for(const E of z)if(E.path.includes(g)||E.path.includes(P)&&me("outlines")||E.path.includes(C)&&me("templates")){const U=E.path.includes(P),I=E.path.includes(C),v=U?P:I?C:g,_=U?S:I?j:L,O=E.path.substring(E.path.indexOf(v)+v.length+1),F=ec({provider:this,owner:r,repo:s,host:h},E.url);if(!F){console.warn(`Skipped submodule ${E.path}: the app cannot read its URL`);continue}const D=V=>F.provider.fetchFootprintsFromDirectory(F.owner,F.repo,"",V,U?[".js",".svg"]:[".js"],F.host),M=N.get(E.path);let H=[],J="the listing of its folder gives no pinned commit";if(M)try{H=await D(M),J=`no file loaded at its pinned commit ${M}`}catch(V){if(V instanceof de)throw V;J=V instanceof It?`its repository has no commit ${M}`:`the read at its pinned commit ${M} failed with ${V}`}let te="";if(H.length)te=`at its pinned commit ${M}`;else for(const V of["main","master"])try{H=await D(V),te=`from its branch ${V}, because ${J}`;break}catch(T){if(T instanceof de)throw T;if(!(T instanceof It)||V==="master"){console.warn(`Failed to fetch submodule footprints of ${E.path}`);break}}te&&console.log(`[GitHub] Read submodule ${E.path} ${te}`);const ne=H.map(V=>({name:O?`${O}/${V.name}`:V.name,content:V.content}));_.push(...ne)}}catch(A){if(A instanceof de)throw A}};if(!d){if(!c)throw new Error("Invalid URL. File path not specified.");const b=await this.fetchFileContent(r,s,c,a,h);Tn(b.length,!1);const w=c.split("/").pop()||"";if(!(w==="config.yaml"||w==="config.yml"))return{config:b,footprints:[],outlines:[],templates:[],configPath:w};const g=l(),{footprints:P,outlines:C,templates:L,pinnedCommits:S}=g,j=c.substring(0,c.lastIndexOf("/")),N=j?`${j}/footprints`:"footprints",A=j?`${j}/outlines`:"outlines",z=j?`${j}/templates`:"templates";try{const E=await this.fetchFootprintsFromDirectory(r,s,N,a,[".js"],h,S);P.push(...E)}catch(E){if(E instanceof de)throw E}if(me("outlines"))try{const E=await this.fetchFootprintsFromDirectory(r,s,A,a,[".js",".svg"],h,S);C.push(...E)}catch(E){if(E instanceof de)throw E}if(me("templates"))try{const E=await this.fetchFootprintsFromDirectory(r,s,z,a,[".js"],h,S);L.push(...E)}catch(E){if(E instanceof de)throw E}return await p(g,j,a,N,A,z),{config:b,footprints:P,outlines:C,templates:L,configPath:w}}const m=async b=>{const w=l(),{footprints:k,outlines:g,templates:P,pinnedCommits:C}=w;let L="",S="",j=!0;try{L=await this.fetchFileContent(r,s,"config.yaml",b,h),S=""}catch(E){if(E instanceof de)throw E;try{L=await this.fetchFileContent(r,s,"config.yml",b,h),S=""}catch(U){if(U instanceof de)throw U;try{L=await this.fetchFileContent(r,s,"ergogen/config.yaml",b,h),S="ergogen"}catch(I){if(I instanceof de)throw I;try{L=await this.fetchFileContent(r,s,"ergogen/config.yml",b,h),S="ergogen"}catch(v){if(v instanceof de)throw v;const{configYamls:_,anyYamls:O}=await this.bfsForYamlFiles(r,s,b,h);if(_.length>0){const F=_[0];L=await this.fetchFileContent(r,s,F,b,h),S=F.includes("/")?F.substring(0,F.lastIndexOf("/")):""}else if(O.length>0){const F=O[0];L=await this.fetchFileContent(r,s,F,b,h),S=F.includes("/")?F.substring(0,F.lastIndexOf("/")):"",j=!1}else throw new Error("No YAML configuration files found in repository")}}}}if(Tn(L.length,!1),!j)return{config:L,footprints:[],outlines:[],templates:[],configPath:S};const N=S?`${S}/footprints`:"footprints",A=S?`${S}/outlines`:"outlines",z=S?`${S}/templates`:"templates";try{const E=await this.fetchFootprintsFromDirectory(r,s,N,b,[".js"],h,C);k.push(...E)}catch(E){if(E instanceof de)throw E}if(me("outlines"))try{const E=await this.fetchFootprintsFromDirectory(r,s,A,b,[".js",".svg"],h,C);g.push(...E)}catch(E){if(E instanceof de)throw E}if(me("templates"))try{const E=await this.fetchFootprintsFromDirectory(r,s,z,b,[".js"],h,C);P.push(...E)}catch(E){if(E instanceof de)throw E}return await p(w,S,b,N,A,z),{config:L,footprints:k,outlines:g,templates:P,configPath:S}};if(a!=="main")return await m(a);try{return await m("main")}catch(b){if(b instanceof de)throw b;return await m("master")}}async fetchFootprintsFromDirectory(t,o,r,s,a,c,d){const h=[],l=async p=>{try{const m=await this.listDirectory(t,o,p,s,c);for(const b of m){const w=b.path.startsWith(p)?b.path:p?`${p}/${b.path}`:b.path;if(b.type==="file"){if(a.some(g=>b.name.endsWith(g)))try{const g=await this.fetchFileContent(t,o,w,s,c),P=r?w.slice(r.length+1).replace(/\.[^/.]+$/,""):w.replace(/\.[^/.]+$/,"");console.log(`[GitHub] Loaded footprint: ${P}`),h.push({name:P,content:g})}catch(g){if(g instanceof de)throw g;const P=g;console.warn(`Failed to fetch file content: ${w}`,P.stack||P)}}else b.type==="dir"?await l(w):b.type==="submodule"&&d?.set(w,b.commit)}}catch(m){if(m instanceof de||p===r)throw m}};return await l(r),h}async bfsForYamlFiles(t,o,r,s){const a=[],c=[],d=[{path:"",depth:0}],h=new Set;let l=0;for(;d.length>0&&l<Ua;){const{path:p,depth:m}=d.shift();if(!h.has(p)){h.add(p);try{l++;const b=await this.listDirectory(t,o,p,r,s);for(const w of b)if(w.type==="file"){const k=w.name.toLowerCase();(k.endsWith(".yaml")||k.endsWith(".yml"))&&!k.startsWith(".")&&k.replace(/\.(yaml|yml)$/,"")!=="metadata"&&k.replace(/\.(yaml|yml)$/,"")!=="virtual_env"&&(w.name==="config.yaml"||w.name==="config.yml"?a.push(w.path):c.push(w.path))}else w.type==="dir"&&m<Ba&&(w.name.startsWith(".")||d.push({path:w.path,depth:m+1}));if(a.length>0||c.length>0&&(d.length===0||d[0].depth>m))break}catch(b){if(b instanceof de)throw b;continue}}}return{configYamls:a,anyYamls:c}}}const tc=(e,t)=>{if(!e)return{isLimitExceeded:!1,error:null};if(t.includes("raw.githubusercontent.com"))return e.status===429?(console.warn("[GitHub] Raw content rate limit exceeded (429). Please wait 30 minutes and try again."),{isLimitExceeded:!0,error:"You've reached your hourly request allowance for loading content from GitHub. Please wait 30 minutes and try again."}):{isLimitExceeded:!1,error:null};const r=e.headers?.get("X-RateLimit-Limit")||"unknown",s=e.headers?.get("X-RateLimit-Remaining")||"unknown",a=e.headers?.get("X-RateLimit-Used")||"unknown",c=e.headers?.get("X-RateLimit-Reset")||"unknown";if(console.log(`[GitHub Rate Limit] Limit: ${r}, Remaining: ${s}, Used: ${a}, Reset: ${c}`),e.status===429)return{isLimitExceeded:!0,error:Rt("api.github.com",e)};if(e.status===403&&s==="0")return console.warn("[GitHub] Rate limit exceeded. Please wait and try again in about an hour."),{isLimitExceeded:!0,error:"Cannot load from GitHub right now. You've used your hourly request allowance. Please wait about an hour and try again."};if(s!=="unknown"&&r!=="unknown"){const d=parseInt(r),h=parseInt(s),l=(d-h)/d*100;if(l>=80&&h>0)return console.warn(`[GitHub] Approaching rate limit: ${l.toFixed(1)}% used`),{isLimitExceeded:!1,error:"Loading from GitHub may become unavailable soon. You've used most of your hourly request allowance. This will reset within an hour."}}return{isLimitExceeded:!1,error:null}};class nc extends Pt{rateLimitWarning=null;parseUrl(t){let o="main",r;const s=sn(t).pathname.split("/").filter(Boolean);if(s.length<2)throw new Error("Invalid GitHub URL. Must contain owner and repository.");const a=s[0];let c=s[1];const d=s.length===2||s.length===4&&s[2]==="tree";return d?s.length===4&&(o=s[3]):s[2]==="blob"||s[2]==="tree"?(o=s[3],r=s.slice(4).join("/")):r=s.slice(2).join("/"),c.endsWith(".git")&&(c=c.slice(0,-4)),{owner:a,repo:c,branch:o,filePath:r,isRepoRoot:d}}async fetchFileContent(t,o,r,s){const a=`https://raw.githubusercontent.com/${t}/${o}/${s}/${r}`,c=await fetch(a);if(this.checkRateLimits(c,a),!c.ok)throw new Error(`Failed to fetch file content from GitHub: ${c.status}`);return await c.text()}async listDirectory(t,o,r,s){const a=`https://api.github.com/repos/${t}/${o}/contents/${r}?ref=${s}`,c=await fetch(a);if(this.checkRateLimits(c,a),!c.ok){const l=`Failed to list directory from GitHub: ${c.status}`;throw c.status===404?new It(l):new Error(l)}const d=await c.json();let h=[];if(Array.isArray(d))h=d;else if(d&&typeof d=="object"&&"tree"in d&&Array.isArray(d.tree))h=d.tree;else throw new Error("Target path is not a directory");return h.map(l=>{const p=l.name||l.path.split("/").pop()||"";return l.type==="file"&&l.download_url===null?{name:p,path:l.path,type:"submodule",commit:l.sha}:{name:p,path:l.path,type:l.type==="tree"?"dir":l.type==="blob"?"file":l.type}})}checkRateLimits(t,o){const r=tc(t,o);if(r.error&&!this.rateLimitWarning&&(this.rateLimitWarning=r.error),r.isLimitExceeded)throw new de(r.error||"Rate limit exceeded")}async fetchConfig(t){this.rateLimitWarning=null;const o=await super.fetchConfig(t);return this.rateLimitWarning&&(o.rateLimitWarning=this.rateLimitWarning),o}}ct.register(new nc,["github.com","www.github.com"]);const oi=async e=>{const t=ct.resolve(e);if(!t)throw new Error("Unsupported repository provider URL");return t.fetchConfig(e)};function ri(e){return e.get("github")||e.get("codeberg")||e.get("forgejo")||e.get("gitea")||null}const oc="Forgejo/Gitea requires a URL including the host (e.g., host/owner/repo)";function si(e,t){const o=t.trim();if(o.includes("://")||o.includes("github.com")||o.includes("codeberg.org"))return{url:o};switch(e){case"github":return{url:`https://github.com/${o}`};case"codeberg":return{url:`https://codeberg.org/${o}`};case"forgejo":{const r=o.split("/");return r.length>=2&&r[0].includes(".")?{url:`https://${o}`}:{error:oc}}}}class rc extends Pt{parseUrl(t){let o="main",r;const s=sn(t).pathname.split("/").filter(Boolean);if(s.length<2)throw new Error("Invalid Codeberg URL. Must contain owner and repository name.");const a=s[0];let c=s[1];const d=s.length===2||s.length===5&&s[2]==="src"&&(s[3]==="branch"||s[3]==="commit");return d?s.length===5&&(o=s[4]):s.length>=5&&s[2]==="src"&&(s[3]==="branch"||s[3]==="commit")?(o=s[4],r=s.slice(5).join("/")):r=s.slice(2).join("/"),c.endsWith(".git")&&(c=c.slice(0,-4)),{owner:a,repo:c,branch:o,filePath:r,isRepoRoot:d}}async fetchFileContent(t,o,r,s){const a=`https://codeberg.org/api/v1/repos/${t}/${o}/raw/${r}?ref=${s}`,c=await fetch(a);if(c.status===429)throw new de(Rt("codeberg.org",c));if(!c.ok)throw new Error(`Failed to fetch file content from Codeberg API: ${c.status}`);return await c.text()}async listDirectory(t,o,r,s){const a=r?`/${r}`:"",c=`https://codeberg.org/api/v1/repos/${t}/${o}/contents${a}?ref=${s}`,d=await fetch(c);if(d.status===429)throw new de(Rt("codeberg.org",d));if(!d.ok){const l=`Failed to list directory from Codeberg API: ${d.status}`;throw d.status===404?new It(l):new Error(l)}const h=await d.json();if(!Array.isArray(h))throw new Error("Target path is not a directory");return h.map(l=>{const p=l.path||l.name;return l.type==="submodule"?{name:l.name,path:p,type:"submodule",commit:l.sha}:{name:l.name,path:p,type:l.type}})}}ct.register(new rc,["codeberg.org","www.codeberg.org"]);class sc extends Pt{parseUrl(t){let o="",r="",s="main",a,c=!0;const d=sn(t),h=d.origin,l=d.pathname.split("/").filter(Boolean);if(l.length<2)throw new Error("Invalid Forgejo/Gitea URL. Must contain owner and repository name.");return o=l[0],r=l[1],c=l.length===2||l.length===5&&l[2]==="src"&&(l[3]==="branch"||l[3]==="commit"),c?l.length===5&&(s=l[4]):l.length>=5&&l[2]==="src"&&(l[3]==="branch"||l[3]==="commit")?(s=l[4],a=l.slice(5).join("/")):a=l.slice(2).join("/"),r.endsWith(".git")&&(r=r.slice(0,-4)),{owner:o,repo:r,branch:s,filePath:a,isRepoRoot:c,host:h}}async fetchFileContent(t,o,r,s,a){const c=`${a}/api/v1/repos/${t}/${o}/raw/${r}?ref=${s}`,d=await fetch(c);if(d.status===429)throw new de(Rt(new URL(a).host,d));if(!d.ok)throw new Error(`Failed to fetch file content from Gitea/Forgejo API: ${d.status}`);return await d.text()}async listDirectory(t,o,r,s,a){const c=r?`/${r}`:"",d=`${a}/api/v1/repos/${t}/${o}/contents${c}?ref=${s}`,h=await fetch(d);if(h.status===429)throw new de(Rt(new URL(a).host,h));if(!h.ok){const p=`Failed to list directory from Gitea/Forgejo API: ${h.status}`;throw h.status===404?new It(p):new Error(p)}const l=await h.json();if(!Array.isArray(l))throw new Error("Target path is not a directory");return l.map(p=>{const m=p.path||p.name;return p.type==="submodule"?{name:p.name,path:m,type:"submodule",commit:p.sha}:{name:p.name,path:m,type:p.type}})}}const ic=new sc;ct.register(ic);const ac=({processInjectionsWithConflictResolution:e,setError:t,showAddressError:o})=>{const[r,s]=u.useState(!1),a=u.useRef(!1);return u.useEffect(()=>{const c=async()=>{const d=new URLSearchParams(window.location.search),h=d.get("github"),l=d.get("codeberg");let p=ri(d);if(p){if(l&&!l.includes("codeberg.org"))p=`https://codeberg.org/${l}`;else if(h&&!h.includes("github.com"))p=`https://github.com/${h}`;else if(!h&&!l){const m=si("forgejo",p);if("error"in m){o(m.error),oe(m.error,!1,"repository_load","REPOSITORY_LOAD_FAILED");return}p=m.url}s(!0),console.log("[useConfigLoader] Loading from URL parameter:",p);try{const m=await oi(p);console.log("[useConfigLoader] Fetch result:",{configLength:m.config.length,footprintsCount:m.footprints.length,outlinesCount:m.outlines.length,configPath:m.configPath,rateLimitWarning:m.rateLimitWarning}),m.rateLimitWarning&&t(m.rateLimitWarning);const b=ei(m.footprints,m.outlines,m.templates);await e(b,m.config)}catch(m){oe(m instanceof Error?m:String(m),!1,"repository_load","REPOSITORY_LOAD_FAILED"),o(`Failed to load from remote repository: ${m instanceof Error?m.message:String(m)}`)}finally{s(!1)}}};a.current||(a.current=!0,c())},[e,t,o]),{isLoading:r}},Er="background-preview-",cc=()=>({version:0,active:null,settledVersion:null,settledRequestKey:null}),lc=e=>!e||!e.startsWith(Er)?null:e.slice(Er.length),Rr=(e,t,o,r)=>JSON.stringify([e,t,o,r]),dc=(e,t,o,r)=>{if(!o)return!1;const s=e.active?.requestKey??e.settledRequestKey;return s===t||r!==void 0&&s===r},uc=(e,t)=>{e.version+=1;const r={requestId:`${t.isManual?"ergogen-manual":"ergogen-generate"}-${e.version}-${t.now??Date.now()}`,version:e.version,targetConfigId:t.targetConfigId,requestKey:t.requestKey,isManual:t.isManual};return e.active=r,e.settledVersion=null,e.settledRequestKey=null,r},fc=(e,t)=>{const o=lc(t.requestId);if(o!==null)return{kind:"background-preview",configId:o};if(!e.active||t.requestId!==e.active.requestId)return{kind:"stale"};const r=e.active;return e.active=null,t.type==="error"?(e.settledVersion=null,e.settledRequestKey=null,{kind:"active-error",isManual:r.isManual}):t.type==="success"?(e.settledVersion=r.version,e.settledRequestKey=r.requestKey,{kind:"active-success",version:r.version,targetConfigId:r.targetConfigId,isManual:r.isManual}):(e.settledVersion=null,e.settledRequestKey=null,{kind:"active-unknown",isManual:r.isManual})},pc=(e,t)=>e.active===null&&e.settledVersion!==null&&t===e.settledVersion,_n=e=>{e.active=null,e.settledVersion=null,e.settledRequestKey=null},Ir=e=>{e.version+=1,e.active=null,e.settledVersion=null,e.settledRequestKey=null};class Ee extends Error{name="AutorouteFailure";reason;constructor(t,o){super(o),this.reason=t}}const ii=e=>e instanceof Ee&&(e.reason==="unsupported_board"||e.reason==="parse_error")?"AUTOROUTING_BOARD_INVALID":"AUTOROUTING_FAILED",hc=2e4,gc='The autorouter reads only KiCad 8 boards. Please add "template: kicad8" to your PCB definition.',mc=({name:e,message:t,code:o})=>e==="KicadPcbError"&&o==="kicad-version-unsupported"?new Ee("unsupported_board",gc):e==="UnsupportedBoardError"?new Ee("unsupported_board",t):e==="KicadPcbError"||e==="DsnParseError"||e==="ExtraRulesError"?new Ee("parse_error",t):new Ee("unknown",t),bc=(e,t,o,r,s)=>new Promise((a,c)=>{const d=new AbortController,h={signal:d.signal},l=()=>{d.abort(),s()},p=b=>{l(),c(b)},m=()=>p(new Ee("worker_crash","The autorouter stopped unexpectedly."));e.addEventListener("message",b=>{const w=b.data;w.id===t.id&&(w.type==="progress"?r?.(w.progress):w.type==="success"?(l(),a(w.result)):p(mc(w.error)))},h),e.addEventListener("error",m,h),e.addEventListener("messageerror",m,h);for(const b of o.cancel)b.addEventListener("abort",()=>p(b.reason),h);o.timeout.addEventListener("abort",()=>p(new Ee("timeout",`Routing did not finish within ${t.settings.timeLimitSeconds} seconds.`)),h);try{e.postMessage(t)}catch(b){p(b)}}),ai=({createWorker:e=da,watchdog:t=o=>AbortSignal.timeout(o)}={})=>{let o,r=1;return{routePcb:async(c,{settings:d,signal:h,onProgress:l})=>{if(o)throw new Ee("unknown","Another board is still being routed.");h?.throwIfAborted();const p=e();if(!p)throw new Ee("unavailable","This browser cannot start the autorouter.");const m=new AbortController;o=m;let b=!1;const w=()=>{b||(b=!0,p.terminate(),o===m&&(o=void 0))},k=performance.now();try{return{...await bc(p,{type:"route",id:r++,pcb:c,settings:d},{cancel:h?[h,m.signal]:[m.signal],timeout:t(d.timeLimitSeconds*1e3+hc)},l,w),durationMs:performance.now()-k}}finally{w()}},dispose:()=>o?.abort()}},xc=20240108,ci="_routed",wc=e=>{const t=e.match(/\(version\s+"?(\d+)"?\s*\)/);return t?Number(t[1]):null},li=(e,t,o)=>{if(e.startsWith("_")||e.endsWith(ci)||Object.hasOwn(t,e))return"none";const r=wc(o);return r!==null&&r>=xc?"eligible":"unsupported"},di=(e,t,o)=>li(e,t,o)==="eligible",ui=(e,t)=>{if(!t(e))return e;let o=2;for(;t(`${e}_${o}`);)o++;return`${e}_${o}`},fi=(e,t,o,r)=>{const s=[...Object.values(o),...Object.values(r)].find(a=>a.sourceName===e);return s?s.routedName:ui(`${e}${ci}`,a=>t.includes(a)||Object.hasOwn(o,a)||Object.hasOwn(r,a))},pi=(e,t)=>{const o=Object.values(t);if(o.length===0)return{results:e,routedExposedNames:{}};const r=e?.pcbs??{},s=new Set([...Object.keys(r),...o.map(l=>l.routedName)]),a={};for(const l of o){if(!Object.hasOwn(r,l.routedName)){a[l.routedName]=l.routedName;continue}const p=ui(l.routedName,m=>s.has(m));s.add(p),a[l.routedName]=p}const c={};for(const[l,p]of Object.entries(r)){c[l]=p;for(const m of o)m.sourceName===l&&(c[a[m.routedName]]=m.pcb)}for(const l of o)Object.hasOwn(r,l.sourceName)||(c[a[l.routedName]]=l.pcb);const d={},h={};for(const l of o)d[l.sourceName]=l.dsn,h[l.sourceName]=l.ses;return{results:{...e,pcbs:c,pcbDsns:d,pcbSess:h},routedExposedNames:a}},Lr=e=>e.replace(/"(?:[^"\\]|\\.)*"|\((uuid|tstamp)\s+(?:"[^"]*"|[^\s()"]+)\s*\)|\((date)\s+"\d{4}-\d{2}-\d{2}"\s*\)/g,(t,o,r)=>o||r?`(${o??r})`:t),Pr=new WeakMap,yc=(e,t)=>{const o=e.sourcePcb;if(t===o)return!0;const r=Pr.get(e);if(r?.current===t&&r.source===o)return r.matches;const s=Lr(t)===Lr(o);return Pr.set(e,{current:t,source:o,matches:s}),s},hi=(e,t,o)=>{if(t&&!Object.hasOwn(t,e.sourceName))return"orphaned";if(o!==e.settingsKey)return"stale";const r=t?.[e.sourceName];return r===void 0||yc(e,r)?"fresh":"stale"},Ar=e=>`${e} has no connections left to route.`,Dr=e=>e===1?"1 connection is still unrouted":`${e} connections are still unrouted`,kc=(e,t)=>{const o=`Finish ${e.unrouted===1?"it":"them"} in KiCad.`;return e.stoppedBy==="time"?`Autorouting of ${e.sourceName} stopped after ${t} seconds and delivered the best partial result (${Dr(e.unrouted)}). ${o}`:`${e.routedName}.kicad_pcb is partially routed: ${Dr(e.unrouted)}. ${o}`},_c={offline:"You appear to be offline, and the autorouter needs a connection the first time it runs.",reload:"If a new version of the app was released, reload the page and try again."},vc=(e,t,o)=>{const r=o?` ${_c[o]}`:"";return`Autorouting of ${e} failed: ${t.replace(/\.$/,"")}.${r} Your other outputs are unaffected.`},vn="byConfig",gi=3e3,mi=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),Nr=e=>typeof e=="string"&&e.length>0&&e!=="__proto__",jc=e=>mi(e)&&Nr(e.sourceName)&&Nr(e.routedName)&&typeof e.pcb=="string"&&typeof e.sourcePcb=="string"&&typeof e.dsn=="string"&&typeof e.ses=="string"&&typeof e.settingsKey=="string"&&(e.status==="complete"||e.status==="partial")&&(e.stoppedBy==="converged"||e.stoppedBy==="passes"||e.stoppedBy==="effort"||e.stoppedBy==="time")&&typeof e.unrouted=="number"&&Number.isSafeInteger(e.unrouted)&&e.unrouted>=0&&typeof e.durationMs=="number"&&Number.isFinite(e.durationMs)&&e.durationMs>=0,$c=e=>{const t={};if(!mi(e))return t;for(const[o,r]of Object.entries(e))jc(r)&&r.routedName===o&&(t[o]=r);return t},Un=async(e,t,o=AbortSignal.timeout(gi))=>{try{return o.aborted?!1:await new Promise(r=>{const s=indexedDB.open("ergogen:routed-pcbs",1);let a=!1;const c=h=>{a||(a=!0,o.removeEventListener("abort",d),r(h))},d=()=>c(!1);o.addEventListener("abort",d,{once:!0}),s.addEventListener("blocked",d),s.onerror=d,s.onupgradeneeded=()=>s.result.createObjectStore(vn),s.onsuccess=()=>{const h=s.result;try{if(a)return;const l=h.transaction(vn,e);l.oncomplete=()=>c(!0),l.onabort=d,t(l.objectStore(vn))}catch{d()}finally{h.close()}}})}catch{return!1}},zr=new WeakMap,bi=()=>{try{if(typeof indexedDB!="object"||indexedDB===null)return null;let e=zr.get(indexedDB);return e||(e=new Map,zr.set(indexedDB,e)),e}catch{return null}},Cc=(e,t)=>t.aborted?Promise.resolve(!1):new Promise(o=>{let r=!1;const s=c=>{r||(r=!0,t.removeEventListener("abort",a),o(c))},a=()=>s(!1);t.addEventListener("abort",a,{once:!0}),Promise.all(e).then(()=>s(!0),()=>s(!0))}),xi=(e,t)=>{const o=bi();if(!o)return Un("readwrite",t).then(()=>{});const r=o.get(e),a=(async()=>{r&&await r,await Un("readwrite",t)})(),c=a.catch(()=>{});return o.set(e,c),c.finally(()=>{o.get(e)===c&&o.delete(e)}),a},wi=async e=>{const t=Object.create(null);if(!e.length)return t;const o=bi();if(!o)return{};const r=AbortSignal.timeout(gi),s=e.map(c=>o.get(c)).filter(c=>c!==void 0);return s.length&&!await Cc(s,r)?{}:await Un("readonly",c=>{for(const d of e){const h=c.get(d);h.onsuccess=()=>{const l=$c(h.result);Object.keys(l).length&&(t[d]=l)}}},r)?t:{}},Sc=async e=>(await wi([e]))[e]??{},Or=async(e,t)=>{await xi(e,o=>o.put(t,e))},Mr=async e=>{await xi(e,t=>t.delete(e))},We={trackWidthMm:.15,clearanceMm:.2,viaDiameterMm:.56,viaDrillMm:.3,edgeClearanceMm:.2,holeClearanceMm:.2,minNeckWidthMm:.15,minTrackWidthMm:.1,minClearanceMm:.1,minViaDiameterMm:.25,minViaDrillMm:.15,extraRulesJson:"",maxPasses:200,timeLimitSeconds:300,seed:1},Ec=["trackWidthMm","clearanceMm","viaDiameterMm","viaDrillMm","edgeClearanceMm","holeClearanceMm","minNeckWidthMm","minTrackWidthMm","minClearanceMm","minViaDiameterMm","minViaDrillMm"],Rc={maxPasses:{min:1,max:2e3},timeLimitSeconds:{min:10,max:1800},seed:{min:0,max:Number.MAX_SAFE_INTEGER}},it=e=>Math.round(e*1e3),yi=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),Ic=(e,t)=>typeof e=="number"&&Number.isFinite(it(e))&&it(e)>=1?e:We[t],jn=(e,t)=>{if(typeof e!="number"||!Number.isFinite(e))return We[t];const{min:o,max:r}=Rc[t];return Math.min(r,Math.max(o,Math.round(e)))},Ht=e=>{const t=yi(e)?e:{},o=Object.fromEntries(Ec.map(r=>[r,Ic(t[r],r)]));return it(o.viaDrillMm)>=it(o.viaDiameterMm)&&(o.viaDiameterMm=We.viaDiameterMm,o.viaDrillMm=We.viaDrillMm),it(o.minViaDrillMm)>=it(o.minViaDiameterMm)&&(o.minViaDiameterMm=We.minViaDiameterMm,o.minViaDrillMm=We.minViaDrillMm),o.minNeckWidthMm=Math.min(o.minNeckWidthMm,o.trackWidthMm),{...o,extraRulesJson:typeof t.extraRulesJson=="string"?t.extraRulesJson:"",maxPasses:jn(t.maxPasses,"maxPasses"),timeLimitSeconds:jn(t.timeLimitSeconds,"timeLimitSeconds"),seed:jn(t.seed,"seed")}},Lc=e=>{if(e.trim()==="")return{};let t;try{t=JSON.parse(e)}catch(o){return{error:`The advanced rules are not valid JSON: ${o instanceof Error?o.message:String(o)}`}}return yi(t)?{rules:t}:{error:"The advanced rules must be a JSON object."}},so=e=>JSON.stringify(Object.fromEntries(Object.keys(We).map(t=>[t,e[t]]))),Bn="ergogen:config",Zt="ergogen:multi-config",Gn="LOCAL_STORAGE_CONFIG",Wr=5e3,ki=e=>!e||!Array.isArray(e)?e:e.filter(t=>{if(!Array.isArray(t)||t.length!==3)return!0;const[o]=t;return!(o==="outline"&&!me("outlines")||o==="template"&&!me("templates"))}),Pc=e=>{if(!e||!Array.isArray(e))return null;const t=e.some(a=>Array.isArray(a)&&a[0]==="outline"),o=e.some(a=>Array.isArray(a)&&a[0]==="template"),r=t&&!me("outlines"),s=o&&!me("templates");if(r||s){const a=[];return r&&a.push("outlines"),s&&a.push("templates"),`Custom ${a.join(" and ")} were skipped because the respective feature flags are disabled in settings.`}return null},Ac=e=>{if(!e||typeof e!="object")return null;const t=e;if(!t.pcbs||typeof t.pcbs!="object")return null;const o=t.pcbs;for(const r of Object.values(o))if(r&&typeof r=="object"&&(!r.template||r.template==="kicad5")){const s=r.footprints;if(s&&typeof s=="object"){for(const a of Object.values(s))if(a&&typeof a=="object"&&typeof a.what=="string"&&a.what.startsWith("ceoloide"))return'KiCad 5 is deprecated. Please add "template: kicad8" to your PCB definitions to avoid errors when opening PCB files with KiCad 8 or newer.'}}return null},Dc=(e,t)=>{if(e&&typeof e=="object"){const o=e;return o.points&&t?{...o,pcbs:void 0,cases:void 0}:o}return e},Kn=e=>e?.getRealtimeConfigInput?.()??e?.configInput??"",Fr="Legacy Config",Nc="Legacy Config (older)",$n=()=>({version:2,activeConfigId:null,configs:[]}),zc=(e,t)=>{if(!e)return{container:$n()};try{const o=JSON.parse(e);if(o&&typeof o.version=="number"){const r=(o.configs||[]).map(s=>({...s,createdAt:s.createdAt||t,updatedAt:s.updatedAt||t}));return{container:{...o,configs:r}}}}catch(o){return{container:$n(),readError:o}}return{container:$n()}},Tr=e=>{if(e===null)return"";let t;try{t=JSON.parse(e)}catch{return e}return typeof t=="string"?t:e},Cn=e=>e.trim()==="",Oc=(e,t,o)=>{const{container:r,readError:s}=zc(e.multiConfig,t),a=Tr(e.legacyConfig),c=Tr(e.singleConfig),d=Cn(c)?a:c;if(Cn(d))return{container:r,stored:e,readError:s};const h=r.configs.some(g=>g.name===Fr),l=g=>h&&r.configs.some(P=>P.config===g),p=new Set(r.configs.map(g=>g.name)),m=(g,P)=>{let C=g;for(let L=2;p.has(C);L++)C=`${g} ${L}`;return p.add(C),{id:o(),name:C,config:P,createdAt:t,updatedAt:t}},b=[{name:Nc,text:a===d?"":a},{name:Fr,text:d}].filter(({text:g})=>!Cn(g)&&!l(g)).map(({name:g,text:P})=>m(g,P)),w={...e,legacyConfig:null,singleConfig:null};if(b.length===0)return{container:r,stored:w,readError:s};const k={version:2,activeConfigId:h?r.activeConfigId:b[b.length-1].id,configs:[...r.configs,...b]};return{container:k,stored:{...w,multiConfig:JSON.stringify(k)},readError:s}},tt=(e,t)=>{if(typeof window>"u")return t;try{const o=localStorage.getItem(e);return o!==null?JSON.parse(o):t}catch{return t}},Sn=()=>({debug:tt("ergogen:config:debug",!1),autoGen:tt("ergogen:config:autoGen",!0),autoGen3D:tt("ergogen:config:autoGen3D",!0),kicanvasPreview:tt("ergogen:config:kicanvasPreview",!0),stlPreview:tt("ergogen:config:stlPreview",!0),autorouting:tt("ergogen:config:autorouting",!1),sendUsageMetrics:on()}),_i=u.createContext(null),vt=()=>typeof window<"u"&&window.crypto&&window.crypto.randomUUID?window.crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,e=>{const t=Math.random()*16|0;return(e==="x"?t:t&3|8).toString(16)}),En=(e,t)=>{let o=0;for(const r of e){const s=r.name.match(t);if(s){const a=parseInt(s[1],10);!isNaN(a)&&a>o&&(o=a)}}return o+1},Qt="ergogen:deleted-config",io=e=>oe(e instanceof Error?e:String(e),!1,"config_storage","CONFIG_STORAGE_FAILED"),Mc=e=>{try{const t=localStorage.getItem(Qt),o={version:1,configs:[]};if(t){const s=JSON.parse(t);s&&Array.isArray(s.configs)&&(o.configs=s.configs,s.version!==void 0&&(o.version=s.version))}const r={...e,deletedAt:new Date().toISOString()};o.configs.push(r),localStorage.setItem(Qt,JSON.stringify(o))}catch(t){io(t)}},Ur=()=>{try{const e=localStorage.getItem(Qt);if(!e)return;const t=JSON.parse(e);if(!t||!Array.isArray(t.configs))return;let o=t.configs;const r=Date.now(),s=2160*60*60*1e3;o=o.filter(c=>{const d=new Date(c.deletedAt).getTime();return r-d<=s}),o.length>100&&(o.sort((c,d)=>{const h=new Date(c.updatedAt).getTime(),l=new Date(d.updatedAt).getTime();return h-l}),o=o.slice(o.length-100));const a={version:t.version||1,configs:o};localStorage.setItem(Qt,JSON.stringify(a))}catch(e){io(e)}},Br=e=>{if(!e)return;let t="";if(typeof e=="string")t=e;else if(Array.isArray(e))t=e.join("");else return;return t=t.replace(/width="[^"]+"/,'width="284px"').replace(/height="[^"]+"/,'height="134px"'),t=t.replace(/<svg/,'<svg style="background-color: rgb(51,51,51);"'),t=t.replaceAll(/stroke="#000"/g,'stroke="#AAA"'),t=t.replaceAll(/stroke:#000/g,"stroke:#AAA"),t},je=(e,t,o=2)=>{if(typeof window>"u")return;const r={version:o,activeConfigId:t,configs:e};localStorage.setItem(Zt,JSON.stringify(r))},Wc=()=>{if(typeof window>"u")return{version:2,activeConfigId:null,configs:[]};const e={multiConfig:localStorage.getItem(Zt),legacyConfig:localStorage.getItem(Gn),singleConfig:localStorage.getItem(Bn)},t=Oc(e,new Date().toISOString(),vt);t.readError&&io(t.readError);const o=[[Zt,"multiConfig"],[Gn,"legacyConfig"],[Bn,"singleConfig"]];for(const[r,s]of o){const a=t.stored[s];a!==e[s]&&(a===null?localStorage.removeItem(r):localStorage.setItem(r,a))}return t.container},Fc=({initialInjectionInput:e,hashError:t,autorouterFactory:o=ai,children:r})=>{const[s]=u.useState(()=>{if(typeof window>"u")return!1;const x=localStorage.getItem(Gn),y=localStorage.getItem(Bn);return!!(x||y)}),[a]=u.useState(()=>{if(typeof window>"u")return 2;const x=localStorage.getItem(Zt);if(x)try{const y=JSON.parse(x);if(y&&typeof y.version=="number")return y.version}catch(y){console.warn("Failed to parse loaded version:",y)}return 1}),[c]=u.useState(()=>Wc()),[d,h]=u.useState(()=>c.configs),[l,p]=u.useState(()=>c.activeConfigId),[m,b]=u.useState(!1),[w,k]=u.useState(null),[g,P]=u.useState(()=>{if(c.activeConfigId){const x=c.configs.find(y=>y.id===c.activeConfigId);return x?x.config:""}return""}),C=u.useRef(d),L=u.useRef(l),S=u.useRef(m),j=u.useRef(w),N=u.useRef(g),[A,z]=u.useState(0),E=u.useRef(0),U=u.useCallback(()=>{E.current+=1,z(E.current)},[]),I=u.useCallback(()=>E.current,[]);u.useEffect(()=>{C.current=d},[d]),u.useEffect(()=>{L.current=l,S.current=m},[l,m]),u.useEffect(()=>{j.current=w},[w]),u.useEffect(()=>{N.current=g},[g]);const v=u.useRef(g);u.useEffect(()=>{v.current=g},[g]);const _=u.useCallback(x=>{v.current=x},[]),O=u.useCallback(()=>v.current,[]),F=u.useRef(void 0),D=u.useRef(null),M=u.useRef(null),H=u.useCallback(()=>{M.current&&(clearTimeout(M.current.timeoutId),M.current=null)},[]),J=u.useCallback(()=>{const x=M.current;x&&(H(),B(x.name,x.payload))},[H]),te=u.useCallback(()=>{if(J(),D.current){const{timeoutId:x,payload:y,configId:$}=D.current;clearTimeout(x),B("keyboard_generated",y),F.current=$,D.current=null}},[J]),ne=u.useCallback(()=>{F.current=void 0,J(),D.current&&(clearTimeout(D.current.timeoutId),D.current=null)},[J]),[V,T]=yr("ergogen:injection",e),[ee,q]=u.useState(null),[ie,ue]=u.useState(null),[be,we]=u.useState(null),[_e,Re]=u.useState(null),[Ie,Ye]=u.useState(null),At=u.useRef(Ie);At.current=Ie;const[Dt,Xe]=u.useState(0),$e=u.useRef(cc()),Nt=u.useRef(null),[R,Z]=u.useState({}),Q=u.useRef(R),[ae,ce]=u.useState({}),X=u.useRef(ae),[Ce,ln]=u.useState({}),uo=u.useRef(null),lt=u.useRef([]),Ze=u.useRef(new Map),zt=u.useRef(!1),Ke=u.useRef(0),dt=u.useRef(null),Qe=u.useCallback(()=>{Ke.current+=1,dt.current=null,lt.current=[],zt.current=!1;for(const x of Ze.current.values())x.abort();Ze.current.clear(),Q.current={},Z({}),X.current={},ce({}),ln({})},[]),Le=u.useCallback(()=>{Nt.current?.cancel(),Ir($e.current),Ye(null),ge(!1),ye(!1),Qe()},[Qe]),[Ae,fo]=yr("ergogen:settings",Sn()),De=Ae?.debug??!1,Ne=Ae?.autoGen??!0,ze=Ae?.autoGen3D??!0,ut=Ae?.kicanvasPreview??!0,Ve=Ae?.stlPreview??!0,po=u.useRef(Ve);po.current=Ve;const[Fe,Gi]=u.useState(on),Te=u.useRef(Ae);Te.current=Ae;const ho=u.useRef(Ne);ho.current=Ne;const dn=u.useRef(Fe);dn.current=Fe;const fe=u.useCallback(x=>{const y=Te.current||Sn(),$=x(y);Te.current=$,fo($)},[fo]),go=u.useCallback(x=>{fe(y=>{const $=typeof x=="function"?x(y.debug):x;return{...y,debug:$}})},[fe]),mo=u.useCallback(x=>{fe(y=>{const $=typeof x=="function"?x(y.autoGen):x;return{...y,autoGen:$}})},[fe]),bo=u.useCallback(x=>{fe(y=>{const $=typeof x=="function"?x(y.autoGen3D):x;return{...y,autoGen3D:$}})},[fe]),xo=u.useCallback(x=>{fe(y=>{const $=typeof x=="function"?x(y.kicanvasPreview):x;return{...y,kicanvasPreview:$}})},[fe]),wo=u.useCallback(x=>{fe(y=>{const $=typeof x=="function"?x(y.stlPreview):x;return{...y,stlPreview:$}})},[fe]),He=Ae?.autorouting??!1,yo=Ae?.autoroutingSettings,ko=u.useMemo(()=>Ht(yo),[yo]),_o=Ke.current;u.useEffect(()=>{if(!He||m||!l)return;const x=Q.current;if(Object.keys(x).length)return;const y=Sc(l).then($=>{_o!==Ke.current||l!==L.current||x!==Q.current||!Object.keys($).length||(Q.current=$,Z($))});return dt.current=y,()=>{dt.current=null}},[l,He,m,_o]);const Ot=u.useCallback(x=>{Q.current=x,Z(x);const y=L.current;!y||S.current||(Object.keys(x).length?Or(y,x):Mr(y))},[]),vo=u.useCallback(x=>{const y=Te.current||Sn(),$=typeof x=="function"?x(y.autorouting??!1):x;fe(W=>({...W,autorouting:$})),$||Qe()},[fe,Qe]),jo=u.useCallback(x=>{fe(y=>({...y,autoroutingSettings:Ht(x)}))},[fe]),$o=u.useCallback(()=>{fe(x=>({...x,autoroutingSettings:{...We}}))},[fe]),Oe=u.useCallback((x,y)=>{ln($=>{if(y!==null)return{...$,[x]:y};if(!Object.hasOwn($,x))return $;const{[x]:W,...K}=$;return K})},[]),un=u.useCallback((x,y)=>{const $=X.current[x];$&&(X.current={...X.current,[x]:{...$,...y}},ce(X.current))},[]),ft=u.useCallback(x=>{if(!Object.hasOwn(X.current,x))return;const{[x]:y,...$}=X.current;X.current=$,ce($)},[]),Co=u.useCallback(async(x,y)=>{const{sourceName:$,routedName:W}=x,K=new AbortController;Ze.current.set(W,K),un(W,{state:"routing"});const Y=()=>y===Ke.current&&!K.signal.aborted;try{uo.current??=o();const G=await uo.current.routePcb(x.sourcePcb,{settings:x.settings,signal:K.signal,onProgress:({phase:se,pass:pe,conflicts:le,netsRouted:Be,netsTotal:Yi})=>{const mn={phase:se,pass:pe,conflicts:le,netsRouted:Be,netsTotal:Yi},Xi=X.current[W],Zi=Object.keys(mn).some(wr=>Xi?.[wr]!==mn[wr]);Y()&&Zi&&un(W,mn)}});if(dt.current&&await dt.current,!Y())return;if(ft(W),G.pcb===x.sourcePcb){Oe($,Ar($));return}const re={sourceName:$,routedName:W,pcb:G.pcb,dsn:G.dsn,ses:G.ses,sourcePcb:x.sourcePcb,settingsKey:x.settingsKey,status:G.status,unrouted:G.unrouted,stoppedBy:G.stoppedBy,durationMs:G.durationMs},he={};for(const[se,pe]of Object.entries(Q.current))pe.sourceName!==$&&(he[se]=pe);he[W]=re,Ot(he),B("autorouting_completed",{duration_ms:Math.round(G.durationMs),status:G.status,nets_total:G.netsTotal,unrouted:G.unrouted,stopped_by:G.stoppedBy}),Oe($,G.status==="partial"?kc(re,x.settings.timeLimitSeconds):null)}catch(G){if(!Y())return;ft(W);const re=G instanceof Ee?G.reason:"unknown";if(B("autorouting_failed",{reason:re}),re==="no_nets"){Oe($,Ar($));return}const he=G instanceof Error?G.message:String(G);oe(he,!1,"autorouter",ii(G));const pe=typeof navigator<"u"&&navigator.onLine===!1?"offline":"reload";Oe($,vc($,he,re==="worker_crash"?pe:void 0))}finally{Ze.current.get(W)===K&&Ze.current.delete(W)}},[o,un,ft,Oe,Ot]),So=u.useCallback(async()=>{if(zt.current)return;zt.current=!0;const x=Ke.current;for(;x===Ke.current;){const y=lt.current.shift();if(y===void 0)break;const $=X.current[y];$&&await Co($,x)}x===Ke.current&&(zt.current=!1)},[Co]),Eo=u.useCallback(x=>{if(!(Te.current?.autorouting??!1))return;const y=At.current?.pcbs,$=y?.[x];if(typeof $!="string"||!di(x,Q.current,$))return;const W=X.current;if(Object.values(W).some(G=>G.sourceName===x))return;const K=Ht(Te.current?.autoroutingSettings),Y=fi(x,Object.keys(y??{}),Q.current,W);Oe(x,null),X.current={...W,[Y]:{sourceName:x,routedName:Y,sourcePcb:$,settings:K,settingsKey:so(K),state:"queued"}},ce(X.current),lt.current.push(Y),So()},[So,Oe]),Ro=u.useCallback(x=>{(Te.current?.autorouting??!1)&&(lt.current=lt.current.filter(y=>y!==x),Ze.current.get(x)?.abort(),ft(x))},[ft]),Io=u.useCallback(x=>{if(!(Te.current?.autorouting??!1)||!Object.hasOwn(Q.current,x))return;const{[x]:y,...$}=Q.current;Ot($),Oe(y.sourceName,null)},[Ot,Oe]),Lo=u.useCallback(()=>ln({}),[]),{results:Po,routedExposedNames:Ao}=u.useMemo(()=>pi(Ie,R),[Ie,R]),Do=Object.keys(ae).length>0,No=Object.values(Ce).join(`
`)||null,pt=u.useCallback((x,y,$)=>{if(H(),$||!ho.current){B(x,y);return}const W=setTimeout(()=>{M.current=null,B(x,y)},Wr);M.current={name:x,payload:y,timeoutId:W}},[H]),zo=u.useCallback(x=>{const y=typeof x=="function"?x(dn.current):x;dn.current=y,_a(y),Gi(y),fe($=>({...$,sendUsageMetrics:y}))},[fe]);u.useEffect(()=>{Hs()},[Fe]);const[Ue,Oo]=u.useState(!1),[Mo,Ki]=u.useState(!1),[Wo,Fo]=u.useState(!1),[To,Uo]=u.useState(!0),[Bo,Go]=u.useState(!0),[Ko,ge]=u.useState(!1),[Vo,ht]=u.useState(!1),ve=u.useRef(null),Se=u.useRef(null),fn=u.useRef(!1),[Ho,ye]=u.useState(!1),Jo=u.useRef(!0),pn=u.useRef(null);u.useEffect(()=>{Ur()},[]),u.useEffect(()=>{t&&q(t)},[t]);const hn=u.useRef(null),Vi=u.useCallback(x=>{hn.current=x,q(x)},[]),qo=u.useCallback(()=>{hn.current=null,q(null)},[]),Yo=u.useCallback(()=>ue(null),[]),Xo=u.useCallback(()=>we(null),[]),Zo=u.useCallback(()=>Re(null),[]),Qo=u.useCallback(x=>{const y=x.data;pc($e.current,y.configVersion)&&(y.type==="error"?(oe(y.error||"Unknown worker error",!1,"jscad_worker","STL_CONVERSION_FAILED"),ye(!1),ge(!1)):y.type==="success"&&y.results&&(Ye(y.results),Xe($=>$+1),ye(!1),ge(!1)))},[]),er=u.useRef(Qo);er.current=Qo;const Mt=u.useCallback(()=>{Se.current&&(Se.current.terminate(),Se.current=null);const x=Us();return x?(fn.current=!1,x.onmessage=y=>er.current(y),x.onerror=y=>{x.terminate(),Se.current===x&&(Se.current=null),fn.current=!0,ye(!1),ge(!1),oe(y.message||"Worker crash",!1,"jscad_worker","STL_WORKER_FAILED")},Se.current=x):oe("The browser cannot start a worker",!1,"jscad_worker","STL_WORKER_FAILED"),x},[]),tr=u.useCallback(x=>{const y=x.data,$=fc($e.current,y);if($.kind==="background-preview"){const W=$.configId;if(y.type==="success"&&y.results){const K=y.results,Y=K.outlines?.preview?.svg||K.demo?.svg,G=Br(Y);G&&h(re=>{const he=re.map(se=>se.id===W?{...se,previewSvg:G}:se);return je(he,L.current,2),he})}else y.type==="error"&&console.warn(`Background generation failed for config ${W}:`,y.error);return}if($.kind!=="stale"){if($.kind==="active-error"){const W=y.type==="error"&&y.error||"Unknown worker error",K=y.type==="error"?y.code:"UNCLASSIFIED";oe(W,!1,"ergogen_worker",K),q(W),ge(!1),ye(!1),pt("generation_failed",{error_code:K,error_kind:Et[K].kind,stored_configs_count:C.current.length,trigger:$.isManual?"manual":"auto"},$.isManual);return}if($.kind==="active-success")if(y.type==="success"&&y.warnings&&y.warnings.length>0&&ue(W=>(W?W+`
`:"")+y.warnings.join(`
`)),y.type==="success"&&y.results){const W=y.results,K=pn.current?performance.now()-pn.current:0;pt("generation_completed",{duration_ms:Math.round(K),points_count:W.points?Object.keys(W.points).length:0,pcbs_count:W.pcbs?Object.keys(W.pcbs).length:0,cases_count:W.cases?Object.keys(W.cases).length:0,has_outlines:!!W.outlines,stored_configs_count:C.current.length,trigger:$.isManual?"manual":"auto"},$.isManual);try{const se=ke.dump(W.canonical||{}),pe=ke.dump(W.points||{}),le=Pa(se,pe,Math.round(K),F.current);if(le.config_id!==F.current){D.current&&clearTimeout(D.current.timeoutId);const Be=setTimeout(()=>{B("keyboard_generated",le),F.current=le.config_id,D.current=null},Wr);D.current={timeoutId:Be,payload:le,configId:le.config_id}}}catch(se){console.error("Failed to generate keyboard configuration analytics:",se)}const Y=W.outlines?.preview?.svg||W.demo?.svg,G=Br(Y),re=$.targetConfigId;G&&re&&h(se=>{const pe=se.map(le=>le.id===re?{...le,previewSvg:G}:le);return je(pe,L.current,2),pe});let he=!1;if(po.current&&W.cases&&Object.keys(W.cases).length>0){for(const pe of Object.keys(W.cases))W.cases[pe]?.jscad&&(W.cases[pe].stl=void 0);const se=Se.current??(fn.current?Mt():null);if(se){he=!0,ye(!0);const pe={type:"batch_jscad_to_stl",results:W,configVersion:$.version};se.postMessage(pe)}}Ye(W),Xe(se=>se+1),he||(ye(!1),ge(!1))}else ye(!1),ge(!1);else ge(!1),ye(!1)}},[pt,Mt]),nr=u.useRef(tr);nr.current=tr;const et=u.useCallback(()=>{ve.current&&(ve.current.terminate(),ve.current=null,ht(!1));const x=to();return x?(x.onmessage=y=>nr.current(y),x.onerror=y=>{x.terminate(),ve.current===x&&(ve.current=null,ht(!1));const $=y.message||"Ergogen worker error";_n($e.current),q($),ge(!1),ye(!1),oe(y.message||"Worker crash",!1,"ergogen_worker","GENERATION_WORKER_FAILED")},ve.current=x,ht(!0)):(ht(!1),oe("The browser cannot start a worker",!1,"ergogen_worker","GENERATION_WORKER_FAILED")),x},[]);u.useEffect(()=>(ve.current||et(),Se.current||Mt(),()=>{ve.current&&(ve.current.terminate(),ve.current=null,ht(!1)),Se.current&&(Se.current.terminate(),Se.current=null),Qe()}),[et,Mt,Qe]),u.useEffect(()=>{const x=()=>{document.visibilityState==="hidden"&&te()};return window.addEventListener("visibilitychange",x),window.addEventListener("pagehide",te),()=>{window.removeEventListener("visibilitychange",x),window.removeEventListener("pagehide",te),te()}},[te]);const gn=u.useRef({debug:De,autoGen:Ne,autoGen3D:ze,kicanvasPreview:ut,stlPreview:Ve,autorouting:He,sendUsageMetrics:Fe});u.useEffect(()=>{const x={debug:De,autoGen:Ne,autoGen3D:ze,kicanvasPreview:ut,stlPreview:Ve,autorouting:He,sendUsageMetrics:Fe},{sendUsageMetrics:y,...$}=x;if(Jo.current)Jo.current=!1,gn.current=x,B("settings_loaded",{...$});else{const W=gn.current,K=Object.keys(x).find(Y=>x[Y]!==W[Y]);gn.current=x,B("setting_changed",{...K?{setting_name:K,setting_value:x[K]}:{},...$})}},[De,Ne,ze,ut,Ve,He,Fe]);const or=u.useCallback(x=>{let y="UNKNOWN",$=null;try{$=JSON.parse(x),y="json"}catch{}try{$=ke.load(x),y="yaml"}catch{}return[y,$]},[]),Wt=u.useCallback(async(x,y,$={pointsonly:!0})=>{const W=x===void 0||x===N.current?v.current??N.current:x;if(!W)return;const K=ki(y),Y=Rr(W,K,!!$.pointsonly,De),G=$.pointsonly?Rr(W,K,!1,De):void 0;if(dc($e.current,Y,$.skipIfCurrent,G))return;const[,re]=or(W);q(le=>le===hn.current?le:null),ue(null),we(null),ye(!1),ge(!0),pn.current=performance.now();const he=Ac(re);he&&ue(he);const se=Pc(y);se&&we(se);const pe=Dc(re,$.pointsonly)||W;try{const le=ve.current??et();if(!le){_n($e.current),ge(!1),ye(!1),q("Worker not available for processing request.");return}const Be=uc($e.current,{requestKey:Y,targetConfigId:S.current?null:L.current,isManual:!!$.isManual});le.postMessage({type:"generate",inputConfig:pe,injectionInput:K,requestId:Be.requestId,options:{debug:De,svg:!0}})}catch(le){_n($e.current),ge(!1),ye(!1);const Be=typeof le=="string"?le:String(le);q(Be),oe(Be,!1,"ergogen_worker"),pt("generation_failed",{error_code:"UNCLASSIFIED",error_kind:Et.UNCLASSIFIED.kind,stored_configs_count:C.current.length,trigger:$.isManual?"manual":"auto"},!!$.isManual);return}},[or,q,ue,we,ge,De,pt,et]),Me=u.useMemo(()=>As((x,y,$={pointsonly:!0})=>{if(ve.current)return Wt(x,y,{...$,skipIfCurrent:!0})},300),[Wt]);Nt.current=Me;const Je=u.useCallback(async(x,y,$={pointsonly:!0})=>{Me.cancel(),await Wt(x,y,$)},[Me,Wt]),Ft=u.useCallback(x=>{const $=`Shared Config ${En(C.current,/^Shared\s+Config\s+(\d+)$/)}`,W=vt(),K=new Date().toISOString(),Y={id:W,name:$,config:x,createdAt:K,updatedAt:K},G=[...C.current,Y];h(G),C.current=G,p(W),L.current=W,S.current=!1,j.current=null,N.current=x,v.current=x,b(!1),k(null),je(G,W),Object.keys(Q.current).length&&Or(W,Q.current)},[]),Tt=u.useCallback(x=>{const y=N.current,$=typeof x=="function"?x(y):x;if($!==y)if(N.current=$,v.current=$,P($),S.current)$!==j.current&&Ft($||"");else{const W=L.current;if(W){const K=C.current.map(Y=>Y.id===W?{...Y,config:$||"",updatedAt:new Date().toISOString()}:Y);C.current=K,h(K),je(K,W)}else{const Y=`Untitled ${En(C.current,/^Untitled\s+(\d+)$/)}`,G=vt(),re=new Date().toISOString(),he={id:G,name:Y,config:$||"",createdAt:re,updatedAt:re},se=[...C.current,he];C.current=se,L.current=G,h(se),p(G),je(se,G)}}},[Ft]),rr=u.useCallback(x=>{if(ne(),Le(),x===null)U(),p(null),L.current=null,S.current=!1,j.current=null,b(!1),k(null),P(""),N.current="",v.current="",je(C.current,null);else{const y=C.current.find($=>$.id===x);y&&(U(),p(x),L.current=x,S.current=!1,j.current=null,b(!1),k(null),P(y.config),N.current=y.config,v.current=y.config,je(C.current,x),B("config_selected",{stored_configs_count:C.current.length}))}},[ne,Le,U]),sr=u.useCallback((x,y)=>{U(),ne(),Le();const $=En(C.current,/^Untitled\s+(\d+)$/),W=y||`Untitled ${$}`,K=vt(),Y=new Date().toISOString(),G={id:K,name:W,config:x,createdAt:Y,updatedAt:Y},re=[...C.current,G];return h(re),p(K),b(!1),k(null),P(x),B("config_created",{stored_configs_count:re.length}),C.current=re,L.current=K,S.current=!1,j.current=null,N.current=x,v.current=x,je(re,K),K},[ne,Le,U]),ir=u.useCallback((x,y)=>{const $=y.trim();if(!$)return q("Configuration name cannot be empty"),!1;const W=C.current.find(G=>G.id===x);if(!W)return!1;if(W.name===$)return!0;if(C.current.some(G=>G.id!==x&&G.name.trim().toLowerCase()===$.toLowerCase()))return q(`A configuration named "${$}" already exists.`),!1;const Y=C.current.map(G=>G.id===x?{...G,name:$,updatedAt:new Date().toISOString()}:G);return h(Y),C.current=Y,je(Y,L.current),B("config_renamed",{stored_configs_count:Y.length}),!0},[q]),ar=u.useCallback(x=>{ne(),Le();const y=C.current.find($=>$.id===x);if(y){U();const $=vt(),W=new Date().toISOString(),K={id:$,name:`${y.name} (Copy)`,config:y.config,createdAt:W,updatedAt:W},Y=[...C.current,K];h(Y),p($),b(!1),k(null),P(y.config),C.current=Y,L.current=$,S.current=!1,j.current=null,N.current=y.config,v.current=y.config,je(Y,$),B("config_duplicated",{stored_configs_count:Y.length})}},[ne,Le,U]),cr=u.useCallback(x=>{const y=S.current;y||ne();const $=L.current,W=C.current.find(re=>re.id===x),K=C.current.filter(re=>re.id!==x);h(K),C.current=K;const Y=$===x;K.length===0||Y?(p(null),L.current=null,y||(U(),Le(),P(""),N.current="",v.current=""),je(K,null)):je(K,$),W&&(Mc(W),Mr(x)),B("config_deleted",{stored_configs_count:K.length})},[ne,Le,U]),lr=u.useCallback(x=>{U(),ne(),Le(),S.current=!0,j.current=x,N.current=x,v.current=x,b(!0),k(x),P(x)},[ne,Le,U]),dr=u.useCallback(()=>{S.current&&Ft(N.current||"")},[Ft]),ur=u.useCallback(()=>{Ur()},[]),fr=u.useMemo(()=>{if(m)return"Shared Config";if(l){const x=d.find(y=>y.id===l);return x?x.name:""}return""},[m,l,d]),Hi=u.useMemo(()=>({setInjectionInput:T,setConfigInput:Tt,generateNow:Je,getCurrentInjections:()=>V||[],setError:q}),[V,Je,T,Tt,q]),{currentConflict:pr,processInjectionsWithConflictResolution:Ji,handleConflictResolution:hr,handleConflictCancel:gr}=rn(Hi),{isLoading:mr}=ac({processInjectionsWithConflictResolution:Ji,setError:q,showAddressError:Vi}),br=u.useRef(null);u.useEffect(()=>{if(t||mr)return;const x=new URLSearchParams(window.location.search);!ri(x)&&g&&(br.current=L.current,Je(g,V,{pointsonly:!1}))},[mr]);const xr=u.useRef(Ue);u.useEffect(()=>{xr.current&&!Ue&&(Ir($e.current),ge(!1),ye(!1),et(),g&&Je(g,V,{pointsonly:!ze})),xr.current=Ue},[Ue,g,V,ze,Je,et]),u.useEffect(()=>(localStorage.setItem("ergogen:injection",JSON.stringify(V)),Ne&&!Ue?Me(g,V,{pointsonly:!ze}):Me.cancel(),()=>{Me.cancel()}),[g,V,Ne,ze,Ue,Me]),u.useEffect(()=>{Vo&&(a===1||s)&&(console.log("Version 1 or legacy configuration detected on load. Triggering background preview generation for all configs missing a preview SVG..."),je(C.current,L.current,2),C.current.forEach(x=>{!x.previewSvg&&x.id!==br.current&&(console.log(`Triggering background preview generation for: ${x.name}`),ve.current?.postMessage({type:"generate",inputConfig:x.config,requestId:`background-preview-${x.id}`,options:{debug:!0,svg:!0}}))}))},[Vo,a,s]);const qi=u.useMemo(()=>({configInput:g,getRealtimeConfigInput:O,updateRealtimeConfigInput:_,setConfigInput:Tt,configs:d,activeConfigId:l,activeConfigName:fr,isPreview:m,documentVersion:A,getDocumentVersion:I,selectConfig:rr,createNewConfig:sr,renameConfig:ir,duplicateConfig:ar,deleteConfig:cr,loadPreview:lr,savePreviewConfig:dr,pruneDeletedConfigs:ur,injectionInput:V,setInjectionInput:T,processInput:Me,generateNow:Je,error:ee,setError:q,clearError:qo,deprecationWarning:ie,clearWarning:Yo,skippedWarning:be,clearSkippedWarning:Xo,info:_e,setInfo:Re,clearInfo:Zo,results:Po,hasRawResults:Ie!==null,resultsVersion:Dt,setResultsVersion:Xe,showSettings:Ue,setShowSettings:Oo,isBulkDownloadOpen:Mo,setIsBulkDownloadOpen:Ki,showSideNav:Wo,setShowSideNav:Fo,showConfig:To,setShowConfig:Uo,showDownloads:Bo,setShowDownloads:Go,debug:De,setDebug:go,autoGen:Ne,setAutoGen:mo,autoGen3D:ze,setAutoGen3D:bo,kicanvasPreview:ut,setKicanvasPreview:xo,stlPreview:Ve,setStlPreview:wo,autorouting:He,setAutorouting:vo,autoroutingSettings:ko,setAutoroutingSettings:jo,resetAutoroutingSettings:$o,routedPcbs:R,routedExposedNames:Ao,routingJobs:ae,routingNotices:Ce,routingWarning:No,clearRoutingWarning:Lo,isRouting:Do,startAutoroute:Eo,cancelAutoroute:Ro,deleteRoutedPcb:Io,sendUsageMetrics:Fe,setSendUsageMetrics:zo,isGenerating:Ko,setIsGenerating:ge,isJscadConverting:Ho,currentConflict:pr,handleConflictResolution:hr,handleConflictCancel:gr}),[g,O,_,Tt,d,l,fr,m,A,I,rr,sr,ir,ar,cr,Mo,lr,dr,ur,V,T,Me,Je,ee,q,qo,ie,Yo,be,Xo,_e,Re,Zo,Po,Ie,Dt,Xe,Ue,Oo,Wo,Fo,To,Uo,Bo,Go,De,go,Ne,mo,ze,bo,ut,xo,Ve,wo,He,vo,ko,jo,$o,R,Ao,ae,Ce,No,Lo,Do,Eo,Ro,Io,Fe,zo,Ko,ge,Ho,pr,hr,gr]);return n.jsx(_i.Provider,{value:qi,children:r})},Pe=()=>u.useContext(_i),Tc=({className:e,options:t,"data-testid":o,"aria-label":r})=>{const s=Pe(),a=u.useRef(null),c={configInput:void 0,setConfigInput:(j=>{}),updateRealtimeConfigInput:j=>{},injectionInput:void 0,generateNow:(async()=>{}),activeConfigId:null,isPreview:!1,documentVersion:0,getDocumentVersion:()=>0},{configInput:d,updateRealtimeConfigInput:h,setConfigInput:l,injectionInput:p,generateNow:m,activeConfigId:b,isPreview:w,documentVersion:k=0,getDocumentVersion:g=()=>k}=s??c,P=u.useRef({updateRealtimeConfigInput:h,setConfigInput:l,injectionInput:p,generateNow:m,getDocumentVersion:g});P.current={updateRealtimeConfigInput:h,setConfigInput:l,injectionInput:p,generateNow:m,getDocumentVersion:g};const C=u.useRef(As((j,N)=>{P.current.getDocumentVersion()===N&&P.current.setConfigInput(j)},500)).current;u.useEffect(()=>()=>{C.cancel()},[C,b,w,k]),u.useEffect(()=>{if(a.current){if(a.current.hasTextFocus())return;const j=a.current.getValue();d!==void 0&&d!==j&&a.current.setValue(d)}},[d]);const L=u.useCallback(j=>{if(j===void 0)return;const N=P.current.getDocumentVersion();h(j),C(j,N)},[C,h]),S=(j,N)=>{a.current=j,j.onDidBlurEditorText(()=>{C.flush()}),j.addAction({id:"generate-config",label:"Generate",keybindings:[N.KeyMod.CtrlCmd|N.KeyCode.Enter],run:()=>{const{updateRealtimeConfigInput:A,setConfigInput:z,injectionInput:E,generateNow:U}=P.current,I=j.getValue();C.cancel(),A(I),z(I),B("shortcut_used",{action:"generate"}),U(I,E,{pointsonly:!1,isManual:!0})}})};return s?n.jsx("div",{className:e,"data-testid":o,"aria-label":r,children:n.jsx(Ds,{height:"100%",defaultLanguage:"yaml",language:"yaml",onChange:L,onMount:S,defaultValue:d,theme:"ergogen-theme",options:t||void 0},`${w?"preview":b||"preview"}-${k}`)}):null},Uc=e=>/^\s*</.test(e),Bc=`const svg = require('../svg');

module.exports = svg.outline([
    ""  // Add your SVG path(s) here
]);`,ao=(e,t)=>e==="outline"&&Uc(t)?".svg":".js",Gc=({className:e,options:t,injection:o,setInjection:r,"data-testid":s,"aria-label":a})=>{const c=Pe(),d=async l=>{if(!l)return null;const p={...o,content:l};r(p)};if(!c)return null;const h=ao(o.type,o.content)===".svg"?"xml":"javascript";return n.jsx(Kc,{className:e,"data-testid":s,"aria-label":a,children:n.jsx(Ds,{height:"100%",language:h,onChange:d,value:o.content,theme:"ergogen-theme",options:t||void 0})})},Kc=f.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  margin-left: 0.5rem;
`,i={colors:{accent:"#28a745",accentDark:"#1e8e1e",accentDarker:"#1e7e34",accentSecondary:"#239923",background:"#222222",backgroundLight:"#2a2a2a",backgroundLighter:"#333333",border:"#3f3f3f",text:"#ffffff",textDark:"#ccc",textDarker:"#aaa",textDarkest:"#666",error:"#ff6d6d",errorDark:"#a31111",warning:"hsl(45, 100%, 90%)",warningDark:"hsl(32, 79%, 40%)",warningIcon:"hsl(45, 100%, 55%)",info:"hsl(206, 94%, 92%)",infoDark:"hsl(206, 100%, 30%)",success:"hsl(120, 73%, 92%)",successDark:"hsl(120, 50%, 35%)",white:"#fff",buttonHover:"#3f3f3f",badgeFootprint:"#007bff",badgeOutline:"#e83e8c",badgeTemplate:"#fd7e14",resizeHandleTint:"#e6e1ff"},fonts:{body:"'Roboto', sans-serif",code:"source-code-pro, Menlo, Monaco, Consolas, 'Courier New', monospace"},fontSizes:{xs:"0.4rem",sm:"0.8rem",base:"1rem",lg:"1.2rem",iconMedium:"16px",iconLarge:"24px",bodySmall:"13px",h1:"2.5rem",h2:"2rem",h3:"1.5rem"},fontWeights:{regular:400,semiBold:600,bold:700},spacing:{buttonGap:"10px"},buttonSizes:{large:{padding:"1rem 2rem",fontSize:"1rem"},medium:{padding:"0.7rem 1.4rem",fontSize:"1rem"},small:{padding:"8px 12px",fontSize:"0.8rem"},icon:{padding:"8px 12px",fontSize:"0.4rem"}}},vi=260,Jt=8,Gr=6,Vc=f.button`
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
`,Hc=f.div`
  position: fixed;
  z-index: 1100;
  width: min(${vi}px, 100vw - ${2*Jt}px);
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
`,Jc=e=>{const t=Math.min(vi,window.innerWidth-2*Jt),o=e.left+e.width/2-t/2,r=Math.max(Jt,Math.min(o,window.innerWidth-t-Jt));return e.top>window.innerHeight/2?{left:r,bottom:window.innerHeight-e.top+Gr}:{left:r,top:e.bottom+Gr}},qc=({label:e,icon:t,color:o,children:r})=>{const[s,a]=u.useState(null),c=u.useRef(null),d=u.useRef(null),h=u.useRef(null),l=u.useId(),p=s!==null,m=()=>{c.current&&a(Jc(c.current.getBoundingClientRect()))},b=()=>a(null);Qi(c,k=>{d.current?.contains(k.target)||b()}),ea("Escape",()=>a(null)),kr("scroll",p?b:null,window,{capture:!0}),kr("resize",p?b:null,window);const w=()=>{const k=h.current;if(h.current=null,k?.pointerType==="mouse"){m();return}(k?k.wasOpen:p)?b():m()};return n.jsxs(n.Fragment,{children:[n.jsx(Vc,{ref:c,type:"button","aria-label":e,"aria-expanded":p,"aria-describedby":l,$color:o,onPointerEnter:k=>{k.pointerType==="mouse"&&m()},onPointerLeave:k=>{k.pointerType==="mouse"&&b()},onPointerDown:k=>{h.current={pointerType:k.pointerType,wasOpen:p}},onClick:w,onFocus:m,onBlur:b,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:t})}),ta.createPortal(n.jsx(Hc,{ref:d,id:l,role:"tooltip",hidden:!p,style:s??void 0,children:r}),document.body)]})},ji=tn`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,Yc={stale:"This file was generated from a previous version of the output or autorouting settings. Refresh it to route the current board.",orphaned:"This file was generated from a previous version of the output, and its source board is no longer in the output (it was removed, or PCB generation is off). It can only be deleted."},Xc=f.div`
  display: flex;
  flex-wrap: ${e=>e.$wrap?"wrap":"nowrap"};
  justify-content: space-between;
  align-items: center;
  padding-bottom: 0.75rem;

  @media (max-width: 639px) {
    padding-bottom: 0.75rem;
  }
`,Zc=f.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${i.fontSizes.bodySmall};
  cursor: ${e=>e.$hasPreview?"pointer":"default"};
  border-bottom: ${e=>e.$active?`2px solid ${i.colors.accent}`:"2px solid transparent"};
  border-top: 2px solid transparent;
  opacity: ${e=>e.$disabled?.5:1};
  color: ${e=>e.$disabled||e.$stale?i.colors.textDarker:i.colors.white};
`,Qc=f.div`
  white-space: nowrap;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  margin-left: auto;
  gap: ${i.spacing.buttonGap};
  align-items: center;
`,el=f.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: ${i.spacing.buttonGap};
  align-items: center;
`,tl=f.a`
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
`,Ut=f.button`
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
    animation: ${ji} 1s linear infinite;
  }
`,nl=f.span`
  font-size: ${i.fontSizes.bodySmall};
  color: ${i.colors.textDarker};
  white-space: normal;
  text-align: right;
`,ol=f.a`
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
    animation: ${ji} 1s linear infinite;
  }
`,rl=({fileName:e,extension:t,content:o,preview:r,setPreview:s,previewKey:a,pending:c,freshness:d,onAutoroute:h,autorouteDisabled:l,onRefresh:p,onDelete:m,onCancel:b,progressLabel:w,"data-testid":k})=>{const g=`${e}.${t}`,P=c??(t==="stl"&&!o),C=P||t==="kicad_pcb"&&!r,L=()=>{if(P)return;B("download_button_clicked",{download_type:t,source:"downloads_panel"});const A=document.createElement("a"),z=new Blob([o],{type:"octet/stream"}),E=URL.createObjectURL(z);A.href=E,A.download=`${e}.${t}`,document.body.appendChild(A);try{A.click()}finally{document.body.removeChild(A),URL.revokeObjectURL(E)}},S=()=>{r&&!C&&s(r)},j=k?`${k}-${t}`:void 0,N=!!(d||w||h||p||m||b);return n.jsxs(Xc,{"data-testid":j,$wrap:N,children:[n.jsxs(Zc,{$active:a===r?.key,$hasPreview:!!r,$disabled:C,$stale:d!==void 0,onClick:S,"data-testid":j&&`${j}-preview`,children:[e,".",t]}),n.jsxs(Qc,{children:[w&&n.jsx(nl,{children:w}),n.jsxs(el,{children:[d&&n.jsx(qc,{label:`Why ${g} is out of date`,icon:"warning",color:i.colors.warningIcon,children:Yc[d]}),h&&n.jsx(Ut,{type:"button",onClick:h,disabled:l!==void 0,"aria-busy":l==="busy"||void 0,title:l==="unsupported"?"Requires the kicad8 template":void 0,"aria-label":`Autoroute ${g}`,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:l==="busy"?"progress_activity":"route"})}),p&&n.jsx(Ut,{type:"button",onClick:p,"aria-label":`Refresh ${g}`,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:"refresh"})}),m&&n.jsx(Ut,{type:"button",onClick:m,"aria-label":`Delete ${g}`,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:"delete"})}),b&&n.jsx(Ut,{type:"button",onClick:b,"aria-label":`Cancel autorouting ${g}`,children:n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:"close"})}),P?n.jsx(ol,{"aria-label":`${c?"Routing":"Generating"} ${g}`,"data-testid":j&&`${j}-loading`,children:n.jsx("span",{className:"material-symbols-outlined",children:"progress_activity"})}):n.jsx(tl,{onClick:L,"aria-label":`Download ${e}.${t}`,"data-testid":j&&`${j}-download`,children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]})]})]})},sl=f.h3`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
  margin: 0 0 1rem;

  @media (max-width: 639px) {
    display: none;
  }
`,il=f.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow-y: auto;
  padding: 1rem;

  @media (max-width: 639px) {
    padding: 0.5rem;
  }
`,al=f.div`
  font-size: ${i.fontSizes.sm};
  color: ${i.colors.textDarkest};
  font-style: italic;
  padding: 0.5rem 0;
`,cl=e=>e.replaceAll(" "," "),ll=e=>e===0?"no conflicts":e===1?"1 conflict":`${e} conflicts`,dl=e=>{if(e.state==="queued")return"Queued";const{phase:t,pass:o=0,conflicts:r=0,netsRouted:s=0,netsTotal:a}=e;if(t==="prepare")return"Preparing";if(t==="finalize")return"Finalizing";if(a===void 0)return"Routing";const c=`${s}/${a} nets`;if(o<=1)return c;const d=[`Pass ${o}`,ll(r)];return s<a&&d.push(c),d.map(cl).join(" · ")},ul=({setPreview:e,previewKey:t,"data-testid":o})=>{const r=[],s=Pe();if(!s)return null;const{configInput:a,results:c}=s;if(c?.demo&&r.push({rowKey:"meta:raw.txt",fileName:"raw",extension:"txt",content:a??"",previewKey:"raw",preview:{key:"raw",extension:"txt",content:a??""}},{rowKey:"meta:canonical.yaml",fileName:"canonical",extension:"yaml",content:ke.dump(c.canonical),previewKey:"canonical",preview:{key:"canonical",extension:"yaml",content:ke.dump(c.canonical)}},{rowKey:"demo:demo.dxf",fileName:"demo",extension:"dxf",content:c.demo?.dxf??"",previewKey:"demo.svg",preview:{key:"demo.svg",extension:"svg",content:c.demo?.svg??""}},{rowKey:"meta:points.yaml",fileName:"points",extension:"yaml",content:ke.dump(c.points),previewKey:"points",preview:{key:"points",extension:"yaml",content:ke.dump(c.points)}},{rowKey:"meta:units.yaml",fileName:"units",extension:"yaml",content:ke.dump(c.units),previewKey:"units",preview:{key:"units",extension:"yaml",content:ke.dump(c.units)}}),c?.outlines)for(const[l,p]of Object.entries(c.outlines))r.push({rowKey:`outline:${l}.dxf`,fileName:l,extension:"dxf",content:p.dxf??"",previewKey:`outlines.${l}.svg`,preview:{key:`outlines.${l}.svg`,extension:"svg",content:p.svg??""}});if(c?.cases){for(const[l,p]of Object.entries(c.cases))if(r.push({rowKey:`case:${l}.jscad`,fileName:l,extension:"jscad",content:p.jscad??"",previewKey:`cases.${l}`,preview:{key:`cases.${l}`,extension:"jscad",content:p.jscad??""}}),s.stlPreview&&p.jscad){const m=!!p.stl;r.push({rowKey:`case:${l}.stl`,fileName:l,extension:"stl",content:p.stl??"",previewKey:m?`cases.${l}.stl`:"",preview:m?{key:`cases.${l}.stl`,extension:"stl",content:p.stl??""}:void 0})}}const d=(l,p)=>{const b=String(p).match(/version "?([0-9]+)"?/),w=b&&b.length>1?Number(b[1]):-1;return{rowKey:`pcb:${l}.kicad_pcb`,fileName:l,extension:"kicad_pcb",content:p,previewKey:s.kicanvasPreview&&w>20240101?`pcbs.${l}`:"",preview:s.kicanvasPreview&&w>20240101?{key:`pcbs.${l}`,extension:"kicad_pcb",content:p}:void 0}};if(s.autorouting)r.push(...pl(s,d));else for(const[l,p]of Object.entries(c?.pcbs??{}))r.push(d(l,p));const h=r.filter(l=>!(!s.debug&&(l.fileName.startsWith("_")||{units:"yaml",points:"yaml",canonical:"yaml",raw:"txt"}[l.fileName]===l.extension||s.stlPreview&&l.extension==="jscad")));return n.jsxs(il,{"data-testid":o,children:[n.jsx(sl,{children:"Outputs"}),h.length>0?fl(h).map(({key:l,row:p})=>n.jsx(rl,{...p,setPreview:e,previewKey:t,"data-testid":o&&`${o}-${p.fileName}`},l)):n.jsx(al,{children:"No outputs"})]})},fl=e=>{const t=new Map;return e.map(({rowKey:o,...r})=>{const s=(t.get(o)??0)+1;return t.set(o,s),{key:s===1?o:`${o}#${s}`,row:r}})},Kr=e=>`routed:${e}.kicad_pcb`,pl=(e,t)=>{const{results:o,debug:r,routedPcbs:s,routedExposedNames:a,routingJobs:c,autoroutingSettings:d,startAutoroute:h,cancelAutoroute:l,deleteRoutedPcb:p}=e,m=new Map(Object.entries(a).map(([j,N])=>[N,j])),b=Object.entries(o?.pcbs??{}),w=Object.fromEntries(b.filter(([j])=>!m.has(j))),k=so(d),g=Object.values(c),P=j=>({pending:!0,progressLabel:dl(j),onCancel:()=>l(j.routedName)}),C=j=>({rowKey:Kr(j.routedName),fileName:j.routedName,extension:"kicad_pcb",content:"",...P(j)}),L=j=>!Object.hasOwn(s,j.routedName),S=[];for(const[j,N]of b){const A=m.get(j);if(A===void 0){const _=li(j,s,N),O=g.some(F=>F.sourceName===j);S.push(_==="none"?t(j,N):{...t(j,N),onAutoroute:()=>h(j),autorouteDisabled:_==="unsupported"?"unsupported":O?"busy":void 0}),S.push(...g.filter(F=>F.sourceName===j&&L(F)).map(C));continue}const z=s[A],E=c[A],U={...t(j,N),rowKey:Kr(A)};if(E){S.push({...U,...P(E)});continue}const I=hi(z,e.hasRawResults?w:void 0,k),v=I==="fresh"?void 0:I;if(S.push({...U,freshness:v,onRefresh:I==="stale"&&w[z.sourceName]?()=>h(z.sourceName):void 0,onDelete:()=>p(A)}),r)for(const[_,O,F]of[["dsn",z.dsn,`pcbDsns.${z.sourceName}`],["ses",z.ses,`pcbSess.${z.sourceName}`]])S.push({rowKey:`companion:${z.sourceName}.${_}`,fileName:z.sourceName,extension:_,content:O,previewKey:F,preview:{key:F,extension:_,content:O},freshness:v})}return S.push(...g.filter(j=>!Object.hasOwn(w,j.sourceName)&&L(j)).map(C)),S},hl=f.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem;
`,gl=f.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${i.fontSizes.bodySmall};
  cursor: pointer;
  border-bottom: ${e=>e.$active?`2px solid ${i.colors.accent}`:"2px solid transparent"};
  border-top: 2px solid transparent;
`,ml=f.div`
  white-space: nowrap;
  display: flex;
  gap: 6px;
  align-items: center;
`,$i=Ns`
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
`,Vr=f.a`
  ${$i}
`,bl=f.a`
  ${$i}

  @media (min-width: 640px) {
    display: none;
  }
`,Rn=({injection:e,setInjectionToEdit:t,deleteInjection:o,previewKey:r,"data-testid":s})=>{const[a,c]=u.useState("");u.useEffect(()=>{const h=window.URL.createObjectURL(new Blob([e.content],{type:"octet/stream"}));return c(h),()=>{window.URL.revokeObjectURL(h)}},[e.content]);const d=e.name.split("/").reverse()[0]+ao(e.type,e.content);return n.jsxs(hl,{"data-testid":s,children:[n.jsx(gl,{"data-testid":s&&`${s}-name`,$active:r===e.name,onClick:()=>t(e),children:e.name}),n.jsxs(ml,{children:[n.jsx(bl,{href:"#",onClick:h=>{h.preventDefault(),t(e)},"aria-label":`edit injection ${e.name}`,"data-testid":s&&`${s}-edit`,children:n.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),n.jsx(Vr,{href:"#",onClick:h=>{h.preventDefault(),o(e)},"aria-label":`delete injection ${e.name}`,"data-testid":s&&`${s}-delete`,children:n.jsx("span",{className:"material-symbols-outlined",children:"delete"})}),n.jsx(Vr,{target:"_blank",rel:"noopener noreferrer",download:d,href:a||void 0,"aria-label":`download injection ${e.name}`,"data-testid":s&&`${s}-download`,children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]})]})},St=f.button`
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
`,an=f.button`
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
`,xl=f(an)`
  padding: ${i.buttonSizes.medium.padding};
  font-size: ${i.buttonSizes.medium.fontSize};
`,wl=f(an)`
  padding: ${i.buttonSizes.small.padding};
  font-size: ${i.buttonSizes.small.fontSize};
`,yl=f(an)`
  padding: ${i.buttonSizes.icon.padding};
  font-size: ${i.buttonSizes.icon.fontSize};
`,xe=({size:e,...t})=>{switch(e){case"icon":return n.jsx(yl,{...t});case"sm":case"small":return n.jsx(wl,{...t});case"md":case"medium":return n.jsx(xl,{...t});default:return n.jsx(an,{...t})}},kl=e=>e.charAt(0).toUpperCase()+e.slice(1),en=({injectionName:e,injectionType:t,onResolve:o,onCancel:r,"data-testid":s})=>{const[a,c]=u.useState(!1),d=kl(t);return n.jsx(_l,{"data-testid":s,children:n.jsxs(vl,{"data-testid":s&&`${s}-box`,children:[n.jsxs(jl,{children:[d," Conflict"]}),n.jsxs($l,{children:["A ",t," with the name ",n.jsx("strong",{children:e})," ","already exists.",n.jsx("br",{}),"How would you like to resolve this conflict?"]}),n.jsxs(Cl,{children:[n.jsx(Sl,{type:"checkbox",id:"apply-to-all",checked:a,onChange:h=>c(h.target.checked),"data-testid":s&&`${s}-apply-to-all`,"aria-label":"Apply this choice to all conflicts"}),n.jsx(El,{$checked:a,onClick:()=>c(!a),role:"checkbox","aria-checked":a}),n.jsx("label",{htmlFor:"apply-to-all",children:"Apply to all conflicts"})]}),n.jsxs(Rl,{children:[n.jsx(xe,{onClick:()=>o("skip",a),size:"medium","data-testid":s&&`${s}-skip`,"aria-label":`Skip this ${t}`,children:"Skip"}),n.jsx(xe,{onClick:()=>o("overwrite",a),size:"medium","data-testid":s&&`${s}-overwrite`,"aria-label":`Overwrite existing ${t}`,children:"Overwrite"}),n.jsx(xe,{onClick:()=>o("keep-both",a),size:"medium","data-testid":s&&`${s}-keep-both`,"aria-label":`Keep both ${t}s`,children:"Keep Both"})]}),n.jsx(Il,{onClick:r,size:"small","data-testid":s&&`${s}-cancel`,"aria-label":"Cancel loading",children:"Cancel"})]})})},_l=f.div`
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
`,vl=f.div`
  background-color: ${i.colors.backgroundLight};
  border: 1px solid ${i.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
`,jl=f.h2`
  margin: 0 0 1rem 0;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.text};
`,$l=f.p`
  margin: 0 0 1.5rem 0;
  font-size: ${i.fontSizes.base};
  color: ${i.colors.textDark};
  line-height: 1.5;

  strong {
    color: ${i.colors.accent};
  }
`,Cl=f.div`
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
`,Sl=f.input`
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
`,El=f.div`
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
`,Rl=f.div`
  display: flex;
  gap: 0.75rem;
  justify-content: space-between;
  margin-bottom: 1rem;
`,Il=f(xe)`
  width: 100%;
  background-color: ${i.colors.backgroundLighter};
  color: ${i.colors.textDark};

  &:hover {
    background-color: ${i.colors.buttonHover};
  }
`,qt=f.h3`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
  margin: 1.5rem 0.5rem 1rem 0.5rem;
`,In=f.div`
  display: flex;
  margin-left: 0.5rem;
  margin-left: 0.5rem;
  gap: 8px;
  margin-top: 0.5rem;
`,nt=f(St)`
  flex-grow: 0;
  width: 34px;
  padding: 0;
`,Ll=f.div`
  display: flex;
  margin-left: 0.5rem;
  flex-direction: column;
  flex-grow: 1;
  gap: 0.5rem;
`,Pl=f.div`
  display: flex;
  margin-left: 0.5rem;
  border-bottom: 1px solid ${i.colors.border};
  margin-left: 0.5rem;
  gap: 16px;
`,Ln=f.button`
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
`,Al=({setInjectionToEdit:e,deleteInjection:t,injectionToEdit:o,onInjectionSelect:r,"data-testid":s})=>{const a=[],c=[],d=[],h=u.useRef(null),l=u.useRef(null),p=u.useCallback(v=>{l.current=v,v&&(v.setAttribute("webkitdirectory",""),v.setAttribute("directory",""))},[]),m=Pe(),[b,w]=u.useState("footprint"),[k,g]=u.useState("footprints"),{currentConflict:P,processInjectionsWithConflictResolution:C,handleConflictResolution:L,handleConflictCancel:S}=rn({setInjectionInput:v=>m?.setInjectionInput(v),setConfigInput:v=>m?.setConfigInput(v),generateNow:async(v,_,O)=>{await m?.generateNow(v,_,O)},getCurrentInjections:()=>m?.injectionInput||[],setError:v=>m?.setError(v)});if(!m)return null;const{injectionInput:j}=m;if(j&&Array.isArray(j)&&j.length>0)for(let v=0;v<j.length;v++){const _=j[v];if(_.length===3){let O=d;_[0]==="footprint"?O=a:_[0]==="outline"?O=c:_[0]==="template"&&(O=d),O.push({key:v,type:_[0],name:_[1],content:_[2]})}}const N=()=>{const v=m?.injectionInput?.length||0,_={key:v,type:"footprint",name:`custom_footprint_${v+1}`,content:`module.exports = {
  params: {
    designator: '',
  },
  body: p => \`\`
}`};B("injection_created",{injection_type:"footprint"}),e(_),r&&r()},A=()=>{const v=m?.injectionInput?.length||0,_={key:v,type:"outline",name:`custom_outline_${v+1}`,content:Bc};B("injection_created",{injection_type:"outline"}),e(_),r&&r()},z=()=>{const v=m?.injectionInput?.length||0,_={key:v,type:"template",name:`custom_template_${v+1}`,content:`const m = require('makerjs')
const version = require('../../package.json').version

module.exports = {
    convert_outline: (model, layer) => {
        return \`\`;  // Return your converted outlines
    },
    body: params => {
        return \`\`;  // Add your template text here
    }
}`};B("injection_created",{injection_type:"template"}),e(_),r&&r()},E=v=>v.name.endsWith(".js")||b==="outline"&&v.name.endsWith(".svg"),U=async v=>{const _=v.target.files;if(!_||_.length===0)return;const O=[];for(let F=0;F<_.length;F++){const D=_[F];if(E(D)){const M=await D.text(),H=D.name.replace(/\.(js|svg)$/,"");O.push([b,H,M])}}O.length>0&&(B("injection_uploaded",{injection_type:b,source:"file",file_count:O.length}),await C(O,m.configInput||"")),v.target.value=""},I=async v=>{const _=v.target.files;if(!_||_.length===0)return;const O=[];for(let F=0;F<_.length;F++){const D=_[F];if(E(D)){const M=await D.text(),H=D.webkitRelativePath.split("/");H.shift();const J=H.join("/").replace(/\.(js|svg)$/,"");O.push([b,J,M])}}O.length>0&&(B("injection_uploaded",{injection_type:b,source:"folder",file_count:O.length}),await C(O,m.configInput||"")),v.target.value=""};return n.jsxs(Ll,{"data-testid":s,children:[P&&n.jsx(en,{injectionName:P.name,injectionType:P.type,onResolve:L,onCancel:S,"data-testid":"conflict-resolution-dialog"}),n.jsx(qt,{children:"Custom Libraries"}),n.jsxs(Pl,{children:[n.jsx(Ln,{$active:k==="footprints",onClick:()=>{g("footprints"),w("footprint")},"data-testid":"tab-footprints",children:"Footprints"}),me("outlines")&&n.jsx(Ln,{$active:k==="outlines",onClick:()=>{g("outlines"),w("outline")},"data-testid":"tab-outlines",children:"Outlines"}),me("templates")&&n.jsx(Ln,{$active:k==="templates",onClick:()=>{g("templates"),w("template")},"data-testid":"tab-templates",children:"Templates"})]}),k==="footprints"&&n.jsxs(n.Fragment,{children:[a.map(v=>n.jsx(Rn,{injection:v,setInjectionToEdit:_=>{B("injection_editor_opened",{injection_type:_.type}),e(_),r&&r()},deleteInjection:t,previewKey:o.name,"data-testid":s&&`${s}-${v.name}`},v.key)),n.jsxs(In,{children:[n.jsx(St,{onClick:N,"data-testid":"add-footprint","aria-label":"Add new custom footprint",title:"Add footprint",children:n.jsx("span",{className:"material-symbols-outlined",children:"add"})}),n.jsx(nt,{onClick:()=>{w("footprint"),setTimeout(()=>h.current?.click(),0)},"data-testid":"load-footprint-files","aria-label":"Load custom footprint files",title:"Load footprint files",children:n.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),n.jsx(nt,{onClick:()=>{w("footprint"),setTimeout(()=>l.current?.click(),0)},"data-testid":"load-footprint-folder","aria-label":"Load custom footprint folder",title:"Load footprint folder",children:n.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),k==="outlines"&&me("outlines")&&n.jsxs(n.Fragment,{children:[c.map(v=>n.jsx(Rn,{injection:v,setInjectionToEdit:_=>{B("injection_editor_opened",{injection_type:_.type}),e(_),r&&r()},deleteInjection:t,previewKey:o.name,"data-testid":s&&`${s}-${v.name}`},v.key)),n.jsxs(In,{children:[n.jsx(St,{onClick:A,"data-testid":"add-outline","aria-label":"Add new custom outline",title:"Add outline",children:n.jsx("span",{className:"material-symbols-outlined",children:"add"})}),n.jsx(nt,{onClick:()=>{w("outline"),setTimeout(()=>h.current?.click(),0)},"data-testid":"load-outline-files","aria-label":"Load custom outline files",title:"Load outline files",children:n.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),n.jsx(nt,{onClick:()=>{w("outline"),setTimeout(()=>l.current?.click(),0)},"data-testid":"load-outline-folder","aria-label":"Load custom outline folder",title:"Load outline folder",children:n.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),k==="templates"&&me("templates")&&n.jsxs(n.Fragment,{children:[d.map(v=>n.jsx(Rn,{injection:v,setInjectionToEdit:_=>{B("injection_editor_opened",{injection_type:Js(_.type)}),e(_),r&&r()},deleteInjection:t,previewKey:o.name,"data-testid":s&&`${s}-${v.name}`},v.key)),n.jsxs(In,{children:[n.jsx(St,{onClick:z,"data-testid":"add-template","aria-label":"Add new custom template",title:"Add template",children:n.jsx("span",{className:"material-symbols-outlined",children:"add"})}),n.jsx(nt,{onClick:()=>{w("template"),setTimeout(()=>h.current?.click(),0)},"data-testid":"load-template-files","aria-label":"Load custom template files",title:"Load template files",children:n.jsx("span",{className:"material-symbols-outlined",children:"upload_file"})}),n.jsx(nt,{onClick:()=>{w("template"),setTimeout(()=>l.current?.click(),0)},"data-testid":"load-template-folder","aria-label":"Load custom template folder",title:"Load template folder",children:n.jsx("span",{className:"material-symbols-outlined",children:"drive_folder_upload"})})]})]}),n.jsx("input",{type:"file",ref:h,onChange:U,accept:b==="outline"?".js,.svg":".js",multiple:!0,"aria-label":"Upload custom library files",style:{display:"none"}}),n.jsx("input",{type:"file",ref:p,onChange:I,accept:b==="outline"?".js,.svg":".js","aria-label":"Upload custom library folder",style:{display:"none"}})]})},Dl=f.img`
  filter: invert();
  -webkit-user-drag: none;
  -khtml-user-drag: none;
  -moz-user-drag: none;
  -o-user-drag: none;
  user-drag: none;
`,Nl=f(na.PanZoom)`
  overflow: hidden;
  height: 100%;

  &:focus-visible {
    outline: none;
  }
`,zl=({svg:e,width:t,height:o,"aria-label":r,"data-testid":s})=>n.jsx(Nl,{enableBoundingBox:!0,minZoom:.8,maxZoom:5,"aria-label":r,"data-testid":s,children:n.jsx(Dl,{width:t||"100%",height:o||"100%",src:`data:image/svg+xml;utf8,${encodeURIComponent(e)}`,alt:"Ergogen SVG Output preview",draggable:"false"})}),Bt=({content:e,language:t,className:o,height:r,options:s,"aria-label":a,"data-testid":c})=>n.jsx("div",{className:o,"aria-label":a,"data-testid":c,children:n.jsx(oa,{height:r||"80vh",language:t,value:e,theme:"ergogen-theme",options:s||{readOnly:!0}})}),Ol=u.lazy(()=>Ts(()=>import("./PcbPreview-DnP2nD9e.js"),__vite__mapDeps([0,1]))),Ml=u.lazy(()=>Ts(()=>import("./StlPreview-DIFLc8rt.js"),__vite__mapDeps([2,1,3,4,5]))),Ci=f.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: 100%;
  background-color: ${i.colors.background};
`,Si=f.img`
  width: 96px;
  height: 96px;
  opacity: 0.12;
  filter: grayscale(100%);
  -webkit-user-drag: none;
  user-drag: none;
`,Wl=f.span`
  color: ${i.colors.textDarkest};
  font-size: ${i.fontSizes.sm};
  margin-top: 1rem;
  font-family: ${i.fonts.body};
  user-select: none;
`,Hr=()=>n.jsxs(Ci,{children:[n.jsx(Si,{src:"/ergogen.png",alt:"Ergogen Logo",draggable:"false"}),n.jsx(Wl,{children:"Loading preview..."})]}),Fl=({previewExtension:e,previewContent:t,previewKey:o,width:r="100%",height:s="100%",className:a,"data-testid":c,"aria-label":d})=>{if(!t||typeof t=="string"&&t===""||t instanceof ArrayBuffer&&t.byteLength===0||ArrayBuffer.isView(t)&&t.byteLength===0)return n.jsx(Ci,{className:a,"data-testid":c,"aria-label":d,children:n.jsx(Si,{src:"/ergogen.png",alt:"Ergogen Logo",draggable:"false"})});const l=p=>{switch(p){case"svg":return n.jsx(zl,{svg:t,width:r,height:s,"aria-label":d||`SVG preview for ${o}`,"data-testid":c&&`${c}-svg`});case"yaml":return n.jsx(Bt,{language:"yaml",content:t,"aria-label":d||`YAML preview for ${o}`,"data-testid":c&&`${c}-yaml`});case"txt":return n.jsx(Bt,{language:"text",content:t,"aria-label":d||`Text preview for ${o}`,"data-testid":c&&`${c}-txt`});case"dsn":case"ses":return n.jsx(Bt,{language:"text",content:t,"aria-label":d||`Text preview for ${o}`});case"jscad":return n.jsx(Bt,{language:"javascript",content:t,"aria-label":d||`JSCAD code preview for ${o}`,"data-testid":c&&`${c}-jscad-text`});case"kicad_pcb":return n.jsx(u.Suspense,{fallback:n.jsx(Hr,{}),children:n.jsx(Ol,{pcb:t,"aria-label":d||`PCB preview for ${o}`,"data-testid":c&&`${c}-pcb`})});case"stl":return n.jsx(u.Suspense,{fallback:n.jsx(Hr,{}),children:n.jsx(Ml,{stl:t,"aria-label":d||`STL preview for ${o}`,"data-testid":c&&`${c}-stl`})});default:return"No preview available"}};return n.jsx("div",{className:a,"data-testid":c,"aria-label":d,children:l(e)})},Pn=({children:e,initialWidth:t=300,minWidth:o=10,maxWidth:r="100%",side:s="left",style:a,"data-testid":c})=>{const[d,h]=u.useState(t),l=u.useRef(!1),p=u.useRef(0),m=u.useRef(t),b=u.useRef(null),w=g=>{if(typeof g=="string"&&g.includes("%")){const P=parseFloat(g)/100;return window.innerWidth*P}else return typeof g=="string"&&g.includes("px")?parseFloat(g):typeof g=="number"?g:1/0};u.useEffect(()=>{const g=S=>{if(!l.current)return;const j=s==="left"?S.clientX-p.current:p.current-S.clientX,N=m.current+j,A=w(r),z=Math.max(o,Math.min(N,A));h(z)},P=()=>{l.current&&(l.current=!1,document.body.style.cursor="",document.body.style.userSelect="")},C=S=>{if(!l.current)return;S.preventDefault();const j=S.touches[0],N=s==="left"?j.clientX-p.current:p.current-j.clientX,A=m.current+N,z=w(r),E=Math.max(o,Math.min(A,z));h(E)},L=()=>{l.current&&(l.current=!1,document.body.style.cursor="",document.body.style.userSelect="")};return window.addEventListener("mousemove",g),window.addEventListener("mouseup",P),window.addEventListener("touchmove",C,{passive:!1}),window.addEventListener("touchend",L),window.addEventListener("touchcancel",L),()=>{window.removeEventListener("mousemove",g),window.removeEventListener("mouseup",P),window.removeEventListener("touchmove",C),window.removeEventListener("touchend",L),window.removeEventListener("touchcancel",L),l.current&&(l.current=!1,document.body.style.cursor="",document.body.style.userSelect="")}},[o,r,s]);const k=g=>{g.preventDefault(),g.stopPropagation(),l.current=!0,m.current=d,"touches"in g?p.current=g.touches[0].clientX:p.current=g.clientX,document.body.style.cursor="col-resize",document.body.style.userSelect="none"};return n.jsxs(Tl,{ref:b,$side:s,style:{width:`${d}px`,...a},"data-testid":c,children:[e,n.jsx(Ul,{$side:s,onMouseDown:k,onTouchStart:k,"data-testid":c&&`${c}-resize-handle`})]})},Tl=f.div`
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
`,Ul=f.div`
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
`,Vn=(e,t)=>{if(t===null)return null;if(e==="")return t;if(typeof t!="object")return;const o=e.split("."),r=o[0],s=o.slice(1).join(".");return Object.prototype.hasOwnProperty.call(t,r)?Vn(s,t[r]):void 0},Bl=new Map([["raw","raw"],["canonical","canonical"],["demo.svg","demo"],["points","points"],["units","units"]]),Gl=[["outlines.","outline"],["cases.","case"],["pcbs.","pcb"]],Kl=e=>Bl.get(e)??Gl.find(([t])=>e.startsWith(t))?.[1]??"other",Vl=(e,t,o,r="")=>{let s=t,a=o,c=null;(e||["kicad_pcb","dsn","ses"].includes(a))&&(c=Vn(s,e??{}),c===void 0&&s!=="demo.svg"&&(s="demo.svg",a="svg",c=Vn(s,e)));let d="";switch(a){case"svg":case"kicad_pcb":case"dsn":case"ses":d=typeof c=="string"?c:"";break;case"stl":d=typeof c=="string"||c instanceof ArrayBuffer||ArrayBuffer.isView(c)?c:"";break;case"jscad":d=typeof c?.jscad=="string"?c.jscad:"";break;case"yaml":d=ke.dump(c);break;case"txt":d=r;break;default:d=""}return{key:s,extension:a,content:d}};function Ei(){if(typeof navigator<"u"){if("userAgentData"in navigator&&navigator.userAgentData){const e=navigator.userAgentData;if(e.platform&&/mac/i.test(e.platform))return!0}if(/Mac|iPhone|iPad|iPod/i.test(navigator.userAgent))return!0}return!1}const Hl=f.input.attrs(e=>({type:"text",$size:e.$size||"0.5em"}))`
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
`,Jl=f.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`,ql=f.label`
  display: flex;
  flex-direction: column;
  flex: 1;
  cursor: ${e=>e.$disabled?"not-allowed":"pointer"};
  user-select: none;
  text-align: left;
`,Yl=f.span`
  color: ${i.colors.text};
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
`,Xl=f.span`
  color: ${i.colors.textDarker};
  font-size: ${i.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,Zl=f.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,Ql=f.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: ${e=>e.$disabled?"not-allowed":"pointer"};
  opacity: ${e=>e.$disabled?.5:1};
`,ed=f.input`
  opacity: 0;
  width: 0;
  height: 0;
`,td=f.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?i.colors.accent:i.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,nd=f.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?"18px":"2px"};
  width: 16px;
  height: 16px;
  background-color: ${i.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,qe=({optionId:e,label:t,description:o,setSelected:r,checked:s,disabled:a=!1,"aria-label":c})=>n.jsxs(Jl,{children:[n.jsxs(ql,{htmlFor:e,$disabled:a,children:[n.jsx(Yl,{children:t}),o&&n.jsx(Xl,{children:o})]}),n.jsx(Zl,{children:n.jsxs(Ql,{$disabled:a,htmlFor:e,children:[n.jsx(ed,{type:"checkbox",id:e,checked:s,disabled:a,onChange:d=>r(d.target.checked),"data-testid":`option-${e}`,"aria-label":c}),n.jsx(td,{$checked:s}),n.jsx(nd,{$checked:s})]})})]}),ot=f.button`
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
`,mt=f.h4`
  font-size: ${i.fontSizes.sm};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.textDarker};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 1.5rem 0.5rem 0.5rem 0.5rem;

  &:first-of-type {
    margin-top: 0.5rem;
  }
`,rt=f.div`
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
`,od=f.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`,rd=f.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  user-select: none;
  text-align: left;
`,sd=f.span`
  color: ${i.colors.text};
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
`,Hn=f.span`
  color: ${i.colors.textDarker};
  font-size: ${i.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,id=f(Hn)`
  color: ${i.colors.warningDark};
`,ad=f.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,cd=({isAvailable:e,isInstalled:t,isInstalling:o,onInstall:r})=>{let s,a;return t?(s=n.jsx(Hn,{children:"The application is installed and available offline."}),a=n.jsx(xe,{size:"sm",disabled:!0,"data-testid":"pwa-installed-button",children:"Installed"})):e?(s=n.jsx(Hn,{children:"Install the app locally to access it offline without network connectivity."}),o?a=n.jsx(xe,{size:"sm",disabled:!0,"data-testid":"pwa-installing-button",children:"Installing..."}):a=n.jsx(xe,{size:"sm",onClick:r,"data-testid":"pwa-install-button",children:"Install App"})):(s=n.jsx(id,{children:"PWA installation is not supported by your browser or environment."}),a=n.jsx(xe,{size:"sm",disabled:!0,"data-testid":"pwa-unavailable-button",children:"Unavailable"})),n.jsxs(od,{children:[n.jsxs(rd,{children:[n.jsx(sd,{children:"Offline App"}),s]}),n.jsx(ad,{children:a})]})},ld=(e,t,o,r)=>{const s={config:e,...t&&t.length>0?{injections:t}:{},guiVersion:nn.version,ergogenVersion:ro("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935")},a=JSON.stringify(s);return zs.compressToEncodedURIComponent(a)},dd=()=>new URLSearchParams(window.location.search).get("debug")!==null,ud=e=>{const t=dd();try{const o=zs.decompressFromEncodedURIComponent(e);if(!o)return console.error("[Share] DECODE_ERROR: Failed to decompress encoded string"),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. The encoded data could not be decompressed."};let r;try{r=JSON.parse(o)}catch(a){return console.error("[Share] DECODE_ERROR: Failed to parse decompressed JSON",{parseError:a,decompressedLength:o.length,decompressedPreview:o.substring(0,100)}),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. The decompressed data is not valid JSON."}}if(!r||typeof r!="object"||!("config"in r)||typeof r.config!="string")return console.error("[Share] VALIDATION_ERROR: Invalid object structure",{parsed:r,hasConfig:r&&typeof r=="object"&&"config"in r,configType:r&&typeof r=="object"&&"config"in r?typeof r.config:"N/A"}),{success:!1,error:"VALIDATION_ERROR",message:"The shared configuration link does not contain a valid configuration. The decoded data is missing required fields or has an invalid structure."};const s=r;return(!s.guiVersion||typeof s.guiVersion!="string")&&(s.guiVersion="0.9.0"),(!s.ergogenVersion||typeof s.ergogenVersion!="string")&&(s.ergogenVersion="github:ergogen/ergogen#v4.2.1"),"injections"in s&&s.injections!==void 0&&(!Array.isArray(s.injections)||!s.injections.every(a=>Array.isArray(a)&&a.length===3&&typeof a[0]=="string"&&typeof a[1]=="string"&&typeof a[2]=="string"))?(console.error("[Share] VALIDATION_ERROR: Invalid injections structure",{injections:s.injections,isArray:Array.isArray(s.injections)}),{success:!1,error:"VALIDATION_ERROR",message:"The shared configuration link contains invalid injections data. Injections must be an array of [type, name, content] tuples."}):(t&&console.log("[Share] DEBUG: Decoded configuration object",{configLength:s.config.length,hasInjections:s.injections!==void 0,injectionsCount:s.injections?.length??0,fullObject:s}),{success:!0,config:s})}catch(o){return console.error("[Share] DECODE_ERROR: Unexpected error during decoding",{error:o,errorMessage:o instanceof Error?o.message:String(o),errorStack:o instanceof Error?o.stack:void 0}),{success:!1,error:"DECODE_ERROR",message:"The shared configuration link is invalid or corrupted. An unexpected error occurred while decoding."}}},fd=e=>{const{config:t,injections:o,canonical:r}=e;let s=o;if(r&&o&&o.length>0){const h=Ii(r);s=pd(o,h)}const a=s&&s.length>0?s:void 0,c=ld(t,a);return`${window.location.origin+window.location.pathname}#${c}`},Ri=()=>{const e=window.location.hash;if(!e||e.length<=1)return null;const t=e.substring(1);return ud(t)},Ii=e=>{const t=new Set,o=new Set,r=new Set;if(!e||typeof e!="object")return{footprints:t,templates:o,outlines:r};const s=e;if(s.pcbs&&typeof s.pcbs=="object"){for(const a of Object.values(s.pcbs))if(!(!a||typeof a!="object")&&(typeof a.template=="string"&&o.add(a.template),a.footprints&&typeof a.footprints=="object"))for(const c of Object.values(a.footprints))c&&typeof c.what=="string"&&t.add(c.what)}if(s.outlines&&typeof s.outlines=="object")for(const a of Object.values(s.outlines)){if(!a||typeof a!="object")continue;const c=Array.isArray(a)?a:Object.values(a);for(const d of c){const h=d;h&&typeof h.what=="string"&&r.add(h.what)}}return{footprints:t,templates:o,outlines:r}},pd=(e,t)=>!e||e.length===0?[]:e.filter(o=>{const[r,s]=o;return r==="footprint"?t.footprints.has(s):r==="template"?t.templates.has(s):r==="outline"?t.outlines.has(s):!0}),Jr=async(e,t,o,r)=>{try{await navigator.clipboard.writeText(e),t(!0),r?.(),o.current&&clearTimeout(o.current),o.current=setTimeout(()=>{t(!1)},2500)}catch(s){console.error("Failed to copy shareable URI to clipboard:",s);try{const a=document.createElement("textarea");a.value=e,a.style.position="fixed",a.style.opacity="0",document.body.appendChild(a),a.select();const c=document.execCommand("copy");if(document.body.removeChild(a),!c){oe("The browser rejected the copy command",!1,"share_dialog","SHARE_LINK_COPY_FAILED");return}t(!0),r?.(),o.current&&clearTimeout(o.current),o.current=setTimeout(()=>{t(!1)},2500)}catch(a){oe(a instanceof Error?a:String(a),!1,"share_dialog","SHARE_LINK_COPY_FAILED")}}},Li=({config:e,injections:t,onClose:o,"data-testid":r})=>{const s=Os.useMemo(()=>t||[],[t]),[a,c]=u.useState(1),[d,h]=u.useState(!0),[l,p]=u.useState(!1),[m,b]=u.useState(null),[w,k]=u.useState(""),[g,P]=u.useState([]),[C,L]=u.useState(!1),[S,j]=u.useState(!1),N=u.useRef(null),A=u.useRef(null);u.useEffect(()=>{if(!d||C||s.length===0||a!==1)return;let _=!0;p(!0),b(null);const O=to();if(!O){b("Could not initialize background worker."),oe("The browser cannot start a worker",!1,"share_dialog","GENERATION_WORKER_FAILED"),p(!1);return}return O.onmessage=F=>{if(!_)return;const D=F.data;if(D.type==="success"){const M=D.results?.canonical,{footprints:H,templates:J,outlines:te}=Ii(M),ne=s.map(([V,T,ee])=>{let q;return V==="footprint"?q=H.has(T):V==="template"?q=J.has(T):V==="outline"?q=te.has(T):q=!0,{type:V,name:T,content:ee,checked:q,isEligible:q}}).filter(V=>V.isEligible).map(({type:V,name:T,content:ee,checked:q})=>({type:V,name:T,content:ee,checked:q}));P(ne),L(!0)}else if(D.type==="error"){const M=D.error||"Failed to analyze configuration.";b(M),oe(M,!1,"share_dialog",D.code)}p(!1),O.terminate()},O.onerror=F=>{_&&(b("Worker encountered an error during analysis."),oe(F.message||"Worker crash",!1,"share_dialog","GENERATION_WORKER_FAILED"),p(!1),O.terminate())},O.postMessage({type:"generate",inputConfig:e,injectionInput:s,requestId:`share-analysis-${Date.now()}`,options:{debug:!0}}),()=>{_=!1,O.terminate()}},[d,C,s,e,a]);const z=u.useRef(0);z.current=d?g.filter(_=>_.checked).length:0;const E=u.useCallback(_=>{B("share_link_copied",{has_injections:z.current>0,injections_count:z.current,source:_})},[]);u.useEffect(()=>{a===2&&w&&Jr(w,j,A,()=>{E("auto")})},[w,a,E]),u.useEffect(()=>{const _=O=>{O.key==="Escape"&&o()};return window.addEventListener("keydown",_),()=>{window.removeEventListener("keydown",_)}},[o]),u.useEffect(()=>{a===2&&N.current&&(N.current.focus(),N.current.select())},[a]),u.useEffect(()=>{const _=A;return()=>{_.current&&clearTimeout(_.current)}},[]);const U=_=>{P(O=>O.map((F,D)=>D===_?{...F,checked:!F.checked}:F))},I=()=>{const _=d?g.filter(D=>D.checked):[],O=_.length>0?_.map(D=>[D.type,D.name,D.content]):void 0,F=fd({config:e,injections:O});k(F),c(2)},v=()=>{Jr(w,j,A,()=>{E("button")})};return n.jsx(hd,{"data-testid":r,onClick:_=>{_.target===_.currentTarget&&o()},children:n.jsxs(gd,{"data-testid":r&&`${r}-box`,onClick:_=>_.stopPropagation(),children:[n.jsx(md,{onClick:o,"data-testid":r&&`${r}-close`,"aria-label":"Close dialog",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})}),a===1?n.jsxs(n.Fragment,{children:[n.jsx(qr,{children:"Share Configuration"}),n.jsx(Yr,{children:"Configure what content should be included when sharing your keyboard design."}),n.jsx(bd,{children:n.jsxs(xd,{htmlFor:"include-libraries-toggle",children:[n.jsx(wd,{id:"include-libraries-toggle",type:"checkbox",checked:d,onChange:_=>{const O=_.target.checked;h(O),O||(p(!1),b(null))},"aria-label":"Include custom libraries"}),n.jsx(yd,{$checked:d}),n.jsx("span",{children:"Include custom libraries"})]})}),d&&n.jsxs(n.Fragment,{children:[l&&n.jsxs(kd,{children:[n.jsx(_d,{}),n.jsx("span",{children:"Analyzing configuration..."})]}),m&&n.jsx(vd,{children:m}),!l&&!m&&s.length===0&&n.jsx(Xr,{children:"No custom libraries loaded."}),!l&&!m&&s.length>0&&g.length===0&&n.jsx(Xr,{children:"No custom footprints or libraries are used in this configuration."}),!l&&!m&&g.length>0&&n.jsx(jd,{children:g.map((_,O)=>n.jsxs($d,{children:[n.jsx(Cd,{id:`injection-${_.name}`,type:"checkbox",checked:_.checked,onChange:()=>U(O),"aria-label":_.name}),n.jsx(Ed,{$type:_.type,children:_.type}),n.jsx(Sd,{htmlFor:`injection-${_.name}`,children:_.name})]},`${_.type}-${_.name}`))})]}),n.jsx(Zr,{children:n.jsx(Rd,{onClick:I,disabled:l,children:"Share"})})]}):n.jsxs(n.Fragment,{children:[n.jsx(qr,{children:"Shareable Configuration Link"}),n.jsx(Yr,{children:"Share this link with others to let them view and use your keyboard configuration, including all of your custom footprints."}),n.jsxs(Id,{children:[n.jsx(Ld,{ref:N,type:"text",value:w,readOnly:!0,"data-testid":r&&`${r}-input`,"aria-label":"Share link"}),n.jsx(Zr,{children:n.jsxs(Pd,{onClick:v,"data-testid":r&&`${r}-copy`,"aria-label":S?"Link copied":"Copy link",children:[n.jsx("span",{className:"material-symbols-outlined",children:S?"check":"content_copy"}),S?"Link copied":"Copy link"]})})]})]})]})})},hd=f.div`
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
`,gd=f.div`
  background-color: ${i.colors.backgroundLight};
  border: 1px solid ${i.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 600px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  position: relative;
`,md=f.button`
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
`,qr=f.h2`
  margin: 0 0 1rem 0;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.text};
  padding-right: 3rem;
`,Yr=f.p`
  margin: 0 0 1.5rem 0;
  font-size: ${i.fontSizes.base};
  color: ${i.colors.textDark};
  line-height: 1.5;
`,bd=f.div`
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
`,xd=f.label`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  user-select: none;
  font-family: ${i.fonts.body};
  font-size: ${i.fontSizes.base};
  color: ${i.colors.text};
`,wd=f.input`
  opacity: 0;
  width: 0;
  height: 0;
  position: absolute;
`,yd=f.span`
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
`,kd=f.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 1.5rem 0;
  color: ${i.colors.textDark};
`,_d=f.div`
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
`,vd=f.p`
  color: ${i.colors.error};
  font-size: ${i.fontSizes.sm};
  margin: 1rem 0;
  padding: 0.75rem;
  background-color: ${i.colors.errorDark}22;
  border: 1px solid ${i.colors.error};
  border-radius: 6px;
`,Xr=f.p`
  color: ${i.colors.textDarker};
  font-size: ${i.fontSizes.sm};
  margin: 1rem 0;
  font-style: italic;
`,jd=f.div`
  max-height: 200px;
  overflow-y: auto;
  border: 1px solid ${i.colors.border};
  border-radius: 6px;
  background-color: ${i.colors.backgroundLighter};
  margin: 1rem 0 1.5rem 0;
  padding: 0.5rem;
`,$d=f.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem;
  border-radius: 4px;
  transition: background-color 0.15s ease;

  &:hover {
    background-color: ${i.colors.backgroundLight};
  }
`,Cd=f.input`
  cursor: pointer;
  width: 16px;
  height: 16px;
  accent-color: ${i.colors.accent};
`,Sd=f.label`
  cursor: pointer;
  flex: 1;
  color: ${i.colors.text};
  font-size: ${i.fontSizes.sm};
  user-select: none;
`,Ed=f.span`
  font-size: ${i.fontSizes.xs};
  font-weight: ${i.fontWeights.bold};
  padding: 2px 6px;
  border-radius: 4px;
  text-transform: uppercase;
  color: ${i.colors.white};
  background-color: ${e=>{switch(e.$type){case"footprint":return i.colors.badgeFootprint;case"outline":return i.colors.badgeOutline;case"template":return i.colors.badgeTemplate;default:return i.colors.border}}};
`,Rd=f.button`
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
`,Id=f.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: stretch;
`,Zr=f.div`
  display: flex;
  justify-content: center;
  width: 100%;

  @media (min-width: 500px) {
    width: auto;
  }
`,Ld=f.input`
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
`,Pd=f.button`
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
`,co=[{key:"trackWidthMm",label:"Track width"},{key:"clearanceMm",label:"Clearance"},{key:"viaDiameterMm",label:"Via diameter"},{key:"viaDrillMm",label:"Via drill"},{key:"edgeClearanceMm",label:"Edge clearance"},{key:"holeClearanceMm",label:"Hole clearance"},{key:"minNeckWidthMm",label:"Min neck width"},{key:"minTrackWidthMm",label:"Min track width"},{key:"minClearanceMm",label:"Min clearance"},{key:"minViaDiameterMm",label:"Min via diameter"},{key:"minViaDrillMm",label:"Min via drill"}],lo=[{key:"maxPasses",label:"Max passes",min:1,max:2e3},{key:"timeLimitSeconds",label:"Time limit (s)",min:10,max:1800},{key:"seed",label:"Seed",min:0,max:2147483647}],Ad=e=>{const t=e.toFixed(2);return Number(t)===e?t:String(e)},Qr=e=>({...Object.fromEntries(co.map(({key:t})=>[t,Ad(e[t])])),...Object.fromEntries(lo.map(({key:t})=>[t,String(e[t])])),extraRulesJson:e.extraRulesJson}),es=e=>e.trim()===""?Number.NaN:Number(e),bt=e=>Math.round(e*1e3),ts=e=>{const t={},o={};for(const{key:p,label:m}of co){const b=es(e[p]);Number.isFinite(b)&&bt(b)>=1?o[p]=b:t[p]=`${m} must be a number of at least 0.001 mm.`}for(const{key:p,label:m,min:b,max:w}of lo){const k=es(e[p]);Number.isInteger(k)&&k>=b&&k<=w?o[p]=k:t[p]=`${m} must be a whole number from ${b} to ${w}.`}const{viaDrillMm:r,viaDiameterMm:s,minViaDrillMm:a,minViaDiameterMm:c}=o;r!==void 0&&s!==void 0&&bt(r)>=bt(s)&&(t.viaDrillMm="The via drill must be smaller than the via diameter."),a!==void 0&&c!==void 0&&bt(a)>=bt(c)&&(t.minViaDrillMm="The min via drill must be smaller than the min via diameter.");const{minNeckWidthMm:d,trackWidthMm:h}=o;d!==void 0&&h!==void 0&&d>h&&(t.minNeckWidthMm="The min neck width must not be wider than the track width.");const l=Lc(e.extraRulesJson).error;return l!==void 0&&(t.extraRulesJson=l),Object.keys(t).length>0?{errors:t}:{settings:{...o,extraRulesJson:e.extraRulesJson},errors:t}},Dd=f.p`
  margin: 0;
  padding: 0.75rem 1rem 0;
  color: ${i.colors.textDarker};
  font-size: ${i.fontSizes.sm};
  line-height: 1.4;
`,ns=f.h5`
  margin: 0;
  padding: 0.75rem 1rem 0;
  color: ${i.colors.text};
  font-size: ${i.fontSizes.sm};
  font-weight: ${i.fontWeights.semiBold};
`,os=f.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
  gap: 0.75rem;
  padding: 0.5rem 1rem 0;
`,Jn=f.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
`,rs=f.label`
  color: ${i.colors.textDark};
  font-size: ${i.fontSizes.sm};
`,Pi=`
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
`,Nd=f.input`
  ${Pi}
`,zd=f.textarea`
  ${Pi}
  min-height: 6rem;
  font-family: ${i.fonts.code};
  resize: vertical;
`,ss=f.span`
  color: ${i.colors.error};
  font-size: ${i.fontSizes.sm};
`,Od=f.details`
  padding: 0.75rem 1rem 0;
  color: ${i.colors.textDark};
  font-size: ${i.fontSizes.sm};

  summary {
    cursor: pointer;
    color: ${i.colors.text};
    font-weight: ${i.fontWeights.semiBold};
  }

  ${Jn} {
    margin-top: 0.5rem;
  }
`,Md=f.div`
  display: flex;
  justify-content: flex-end;
  padding: 0.75rem 1rem;
`,Wd=f.button`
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
`,Fd=({settings:e,onChange:t,onReset:o})=>{const[r,s]=u.useState(()=>Qr(e)),a=u.useId(),{errors:c}=ts(r),d=(m,b)=>{const w={...r,[m]:b};s(w);const k=ts(w);k.settings&&t(k.settings)},h=()=>{s(Qr(We)),o()},l=(m,b,w)=>{const k=`${a}-${m}`,g=`${k}-error`;return n.jsxs(Jn,{children:[n.jsx(rs,{htmlFor:k,children:b}),n.jsx(Nd,{id:k,type:"number",inputMode:"decimal",min:w.min,max:w.max,step:w.step,value:r[m],"aria-invalid":c[m]!==void 0,"aria-describedby":c[m]?g:void 0,onChange:P=>d(m,P.target.value)}),c[m]&&n.jsx(ss,{id:g,children:c[m]})]},m)},p=`${a}-extraRulesJson`;return n.jsxs(rt,{children:[n.jsx(Dd,{children:"The rules of the routed tracks and vias. The defaults are the two-layer capabilities of JLCPCB."}),n.jsx(ns,{children:"Rules (mm)"}),n.jsx(os,{children:co.map(({key:m,label:b})=>l(m,b,{min:.001,step:.01}))}),n.jsx(ns,{children:"Router"}),n.jsx(os,{children:lo.map(({key:m,label:b,min:w,max:k})=>l(m,b,{min:w,max:k,step:1}))}),n.jsxs(Od,{children:[n.jsx("summary",{children:"Advanced rules (JSON)"}),n.jsxs(Jn,{children:[n.jsx(rs,{htmlFor:p,children:"Autorouter rule options laid over the rules above"}),n.jsx(zd,{id:p,value:r.extraRulesJson,placeholder:'{"allowStackedVias": false}',spellCheck:!1,"aria-invalid":c.extraRulesJson!==void 0,"aria-describedby":c.extraRulesJson?`${p}-error`:void 0,onChange:m=>d("extraRulesJson",m.target.value)}),c.extraRulesJson&&n.jsx(ss,{id:`${p}-error`,children:c.extraRulesJson})]})]}),n.jsx(Md,{children:n.jsx(Wd,{type:"button",onClick:h,children:"Reset to JLCPCB Defaults"})})]})},Td=e=>e.replace(/[/\\?%*:|"<>]/g,"_")||"Untitled",is=(e,t)=>{const o=Td(t);let r=o,s=1;for(;e.has(r);)r=`${o}_${s}`,s++;return e.add(r),r},qn=(e,t)=>{const o=new Map;for(const r of t){const[s,a,c]=r;let d="footprints";s==="outline"?d="outlines":s==="template"&&(d="templates");const h=e.folder(d);if(h){const l=a.split("/"),p=l.pop();let m=h,b=d;for(const w of l){const k=`${b}/${w}`;let g=o.get(k);g||(g=m.folder(w)||m,o.set(k,g)),m=g,b=k}p&&m.file(`${p}${ao(s,c)}`,c)}}},Ai=(e,t,o,r,s)=>{if(o.demo?.svg&&e.file("demo.svg",o.demo.svg),o.outlines){let a=null;for(const[c,d]of Object.entries(o.outlines))(r||!c.startsWith("_"))&&(d.dxf||d.svg)&&(a||(a=e.folder("outlines")),a&&(d.dxf&&a.file(`${c}.dxf`,d.dxf),d.svg&&a.file(`${c}.svg`,d.svg)))}if(o.pcbs&&Object.keys(o.pcbs).length>0){const a=e.folder("pcbs");if(a){for(const[c,d]of Object.entries(o.pcbs)){const h=c.endsWith(".kicad_pcb")?c:`${c}.kicad_pcb`;a.file(h,d)}if(r){for(const[c,d]of Object.entries(o.pcbDsns??{}))a.file(`${c}.dsn`,d);for(const[c,d]of Object.entries(o.pcbSess??{}))a.file(`${c}.ses`,d)}}}if(o.cases){let a=null;for(const[c,d]of Object.entries(o.cases)){const h=!!d.jscad,l=s&&!!d.stl;(h||l)&&(a||(a=e.folder("cases")),a&&(d.jscad&&a.file(`${c}.jscad`,d.jscad),l&&d.stl&&a.file(`${c}.stl`,d.stl)))}}if(r){const a=e.folder("debug");if(a){a.file("raw.txt",t);for(const[c,d]of Object.entries(o))["canonical","points","units"].includes(c)&&a.file(`${c}.yaml`,JSON.stringify(d,null,2))}}},Yn=async(e,t)=>{const o=await e.generateAsync({type:"blob",compression:"DEFLATE",compressionOptions:{level:9}}),r=new Date().toISOString().replace(/[:.]/g,"-").split("T")[0];ra.saveAs(o,`${t}-${r}.zip`)},Di=async(e,t,o,r,s)=>{const a=new eo;a.file("config.yaml",t);const c=a.folder("outputs");c&&Ai(c,t,e,r,s),o&&o.length>0&&qn(a,o),await Yn(a,"ergogen")},Ud=f.span`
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
`;function Bd(){return n.jsx(n.Fragment,{children:n.jsxs("span",{children:[Ei()?"⌘":"Ctrl"," ⏎"]})})}const Gd=f.div`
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
`,Kd=f.div`
  flex-grow: 1;
`,as=f(ot)`
  display: none;

  @media (max-width: 475px) {
    display: flex;
  }
`,Vd=f.button`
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
`,cs=f.div`
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  width: 100%;
  flex-grow: 1;
`,Hd=f.div`
  display: flex;
  gap: 10px;
  align-items: stretch;
  padding: 10px;

  @media (max-width: 639px) {
    display: none;
  }
`,Jd=f.div`
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  height: 100%;
  overflow: hidden;
  padding: 0;
`,ls=f(Fl)`
  height: 100%;
`,qd=f.div`
  height: 100%;
  overflow-y: auto;
`,Yd=f(Tc)`
  position: relative;
  flex-grow: 1;
  min-height: 0;
`,Xd=f.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
`,Zd=f.div`
  height: 100%;
  overflow-y: auto;
  padding: 0.5rem;

  @media (min-width: 640px) {
    padding: 1rem;
  }
`,Qd=f.p`
  margin: 0;
  padding: 0 1rem 0.75rem;
  color: ${i.colors.textDarker};
  font-size: ${i.fontSizes.sm};
  line-height: 1.4;
`,eu=f.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (min-width: 640px) {
    display: none;
  }
`,tu=f.button`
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
`,ds=f.div`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100%;
  display: flex;
  flex-direction: row;

  @media (max-width: 639px) {
    width: ${e=>e.$fullWidth?"100%":"auto"};
  }
`,us=f.div`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100%;
`,nu=f.div`
  display: flex;
  height: 100%;
  min-height: 0;
  width: 100%;
`,ou=({pwaState:e})=>{const t=()=>Math.max(200,window.innerWidth*.33),o=()=>Math.max(150,window.innerWidth*.15),r=()=>Math.max(350,window.innerWidth*.15),[s,a]=u.useState({key:"demo.svg",extension:"svg",content:""}),[c,d]=u.useState(!1),h=I=>{a(I),g?.showConfig||g?.setShowDownloads(!1)},[l,p]=u.useState({key:-1,type:"",name:"",content:""}),[m,b]=u.useState(!1),[w,k]=u.useState(window.innerWidth<=639),g=Pe(),P=!0;u.useEffect(()=>{const I=()=>{k(window.innerWidth<=639)};return window.addEventListener("resize",I),()=>window.removeEventListener("resize",I)},[]),sa(Ei()?"meta+enter":"ctrl+enter",I=>{I?.target?.closest?.(".monaco-editor")||g&&(B("shortcut_used",{action:"generate"}),g.generateNow(Kn(g),g.injectionInput,{pointsonly:!1,isManual:!0}))},{enableOnFormTags:!0,preventDefault:!0,ignoreEventWhen:I=>!!I.target?.closest?.(".monaco-editor")}),u.useEffect(()=>{if(l.key===-1||l.name===""||l.content==="")return;const I=[l.type,l.name,l.content];let v=[];Array.isArray(g?.injectionInput)&&(v=[...g.injectionInput]);const _=v.length;if(_===0||_===l.key)v.push(I),p({...l,key:_});else{const O=v[l.key];if(!O||O[0]===l.type&&O[1]===l.name&&O[2]===l.content)return;v=v.map((F,D)=>D===l.key?I:F)}g?.setInjectionInput(v)},[g,l]);const C=Kn(g),L=Vl(g?.results,s.key,s.extension,C),S=u.useRef(null),j=!!g?.results;if(u.useEffect(()=>{if(!j){S.current=null;return}if(!L.key||!L.extension)return;const I=`${L.key}|${L.extension}`;S.current!==I&&(S.current=I,B("preview_loaded",{preview_type:L.extension,preview_kind:Kl(L.key)}))},[L.key,L.extension,j]),!g)return null;const N=I=>{const v={...l,name:I.target.value};p(v)},A=I=>{if(!Array.isArray(g?.injectionInput))return;B("injection_deleted",{injection_type:Js(I.type)});const v=[...g.injectionInput].filter((_,O)=>O!==I.key);if(g.setInjectionInput(v),l.key===I.key)p({key:-1,type:"",name:"",content:""});else if(l.key>=I.key){const _={...l,key:l.key-1};p(_)}},z=()=>{const I=g.getRealtimeConfigInput?.()??g.configInput;if(I===void 0)return;B("download_button_clicked",{download_type:"yaml",source:"editor"});const v=document.createElement("a"),_=new Blob([I],{type:"text/yaml"});v.href=URL.createObjectURL(_),v.download="config.yaml",document.body.appendChild(v),v.click(),URL.revokeObjectURL(v.href),document.body.removeChild(v)},E=()=>{C&&(B("share_button_clicked",{has_injections:!!g.injectionInput?.length,injections_count:g.injectionInput?.length||0,source:"subheader"}),d(!0))},U=()=>{!g.results||!C||g.isGenerating||g.isJscadConverting||(B("archive_single_downloaded",{has_injections:!!g.injectionInput?.length,injections_count:g.injectionInput?.length||0,stored_configs_count:g.configs?.length||0,source:"subheader"}),Di(g.results,C,g.injectionInput,g.debug,g.stlPreview))};return n.jsxs(n.Fragment,{children:[c&&n.jsx(Li,{config:C,injections:g.injectionInput||[],onClose:()=>d(!1)}),n.jsxs(Jd,{children:[!g.showSettings&&n.jsxs(Gd,{children:[n.jsx(ot,{className:g.showConfig?"active":"",onClick:()=>g.setShowConfig(!0),"aria-label":"Show configuration panel","data-testid":"mobile-config-button",children:"Config"}),n.jsx(ot,{className:g.showConfig?"":"active",onClick:()=>g.setShowConfig(!1),"aria-label":"Show outputs panel","data-testid":"mobile-outputs-button",children:"Outputs"}),n.jsx(Kd,{}),g.showConfig&&n.jsxs(n.Fragment,{children:[n.jsx(Vd,{onClick:()=>g.generateNow(C,g.injectionInput,{pointsonly:!1,isManual:!0}),"aria-label":"Generate configuration","data-testid":"mobile-generate-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"refresh"})}),n.jsx(as,{onClick:E,disabled:!C,"aria-label":"Share configuration","data-testid":"mobile-share-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"share"})}),n.jsx(ot,{onClick:z,"aria-label":"Download configuration","data-testid":"mobile-download-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]}),!g.showConfig&&n.jsxs(n.Fragment,{children:[n.jsx(as,{onClick:U,disabled:g.isGenerating||g.isJscadConverting,"aria-label":"Download archive of all generated files","data-testid":"mobile-download-outputs-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"archive"})}),n.jsx(ot,{onClick:()=>g.setShowDownloads(!g.showDownloads),"aria-label":g.showDownloads?"Hide downloads panel":"Show downloads panel","data-testid":"mobile-downloads-toggle-button",children:n.jsx("span",{className:"material-symbols-outlined",children:g.showDownloads?"expand_content":"collapse_content"})})]})]}),n.jsx(nu,{children:g.showSettings?n.jsxs(n.Fragment,{children:[n.jsx(Pn,{initialWidth:r(),minWidth:150,maxWidth:"70%",side:"left","data-testid":"settings-panel",style:{display:m&&w?"none":void 0},children:n.jsxs(Zd,{children:[n.jsxs(Xd,{children:[n.jsx(mt,{children:"General"}),n.jsxs(rt,{children:[n.jsx(qe,{optionId:"autogen",label:"Auto-generate",description:"Automatically generate new outputs and update previews on changes.",setSelected:g.setAutoGen,checked:g.autoGen,"aria-label":"Enable auto-generate"}),n.jsx(qe,{optionId:"autogen3d",label:"Auto-generate PCB & 3D",description:"Build 3D models and PCB files during generation (can be slow).",setSelected:g.setAutoGen3D,checked:g.autoGen3D,"aria-label":"Enable auto-generate PCB and 3D (slow)"}),n.jsx(qe,{optionId:"debug",label:"Debug",description:"Include debug files in the outputs.",setSelected:g.setDebug,checked:g.debug,"aria-label":"Enable debug mode"})]}),n.jsx(mt,{children:"Previews (Experimental)"}),n.jsxs(rt,{children:[n.jsx(qe,{optionId:"kicanvasPreview",label:"KiCad Preview",description:"Render interactive PCB layouts using KiCanvas.",setSelected:g.setKicanvasPreview,checked:g.kicanvasPreview,"aria-label":"Enable KiCad preview (experimental)"}),n.jsx(qe,{optionId:"stlPreview",label:"STL Preview",description:"Render 3D preview of generated cases.",setSelected:g.setStlPreview,checked:g.stlPreview,"aria-label":"Enable STL preview (experimental)"})]}),n.jsx(mt,{children:"Experimental"}),n.jsxs(rt,{children:[n.jsx(qe,{optionId:"autorouting",label:"Autorouting",description:"Route the tracks of a KiCad 8 PCB in your browser, on demand, with the Autoroute button of the PCB in Outputs.",setSelected:g.setAutorouting,checked:g.autorouting,"aria-label":"Enable autorouting (experimental)"}),g.autorouting&&!g.autoGen3D&&n.jsx(Qd,{children:"With Auto-generate PCB & 3D off, PCBs to route come only from Generate."})]}),g.autorouting&&n.jsx(Fd,{settings:g.autoroutingSettings,onChange:g.setAutoroutingSettings,onReset:g.resetAutoroutingSettings}),n.jsx(mt,{children:"Privacy"}),n.jsx(rt,{children:n.jsx(qe,{optionId:"sendUsageMetrics",label:"Send Usage Metrics",description:P?"Help improve Ergogen Web UI by sharing usage statistics and telemetry. Your configs are not sent.":"Unavailable: this copy of Ergogen Web UI was built without an analytics tag ID, so no usage statistics are sent.",setSelected:g.setSendUsageMetrics,checked:P&&g.sendUsageMetrics,disabled:!P,"aria-label":"Send usage metrics"})}),e&&n.jsxs(n.Fragment,{children:[n.jsx(mt,{children:"Offline"}),n.jsx(rt,{children:n.jsx(cd,{isAvailable:e.isAvailable,isInstalled:e.isInstalled,isInstalling:e.isInstalling,onInstall:e.onInstall})})]})]}),n.jsx(Al,{setInjectionToEdit:p,deleteInjection:A,injectionToEdit:l,onInjectionSelect:()=>b(!0),"data-testid":"injections-container"})]})}),n.jsx(ds,{$fullWidth:m&&w,children:n.jsxs(cs,{children:[w&&n.jsxs(eu,{children:[n.jsxs(qt,{as:"h4",style:{marginTop:0},children:[l.type?l.type.charAt(0).toUpperCase()+l.type.slice(1):"Footprint"," ","name"]}),n.jsx(tu,{onClick:()=>{b(!1),p({key:-1,type:"",name:"",content:""})},"aria-label":"Close editor","data-testid":"mobile-editor-close",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),!w&&n.jsxs(qt,{as:"h4",children:[l.type?l.type.charAt(0).toUpperCase()+l.type.slice(1):"Footprint"," ","name"]}),n.jsx(Hl,{value:l.name,onChange:N,disabled:l.key===-1,"aria-label":`${l.type?l.type.charAt(0).toUpperCase()+l.type.slice(1):"Footprint"} name`,"data-testid":"footprint-name-input"}),n.jsxs(qt,{as:"h4",children:[l.type?l.type.charAt(0).toUpperCase()+l.type.slice(1):"Footprint"," ","code"]}),n.jsx(Gc,{injection:l,setInjection:p,options:{readOnly:l.key===-1}})]})})]}):n.jsxs(n.Fragment,{children:[g.showConfig&&n.jsx(Pn,{initialWidth:t(),minWidth:250,maxWidth:"60%",side:"left","data-testid":"config-panel",children:n.jsxs(cs,{children:[n.jsx(Yd,{"data-testid":"config-editor"}),n.jsxs(Hd,{children:[n.jsx(St,{onClick:()=>g.generateNow(C,g.injectionInput,{pointsonly:!1,isManual:!0}),"aria-label":"Generate configuration","data-testid":"generate-button",children:n.jsxs("span",{style:{display:"flex",alignItems:"center",width:"100%",justifyContent:"center"},children:[n.jsx("span",{children:"Generate"}),n.jsx(Ud,{children:Bd()})]})}),n.jsx(ot,{onClick:z,"aria-label":"Download configuration","data-testid":"download-config-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"download"})})]})]})}),n.jsx(ds,{$fullWidth:!g.showConfig,children:g.showDownloads?n.jsxs(n.Fragment,{children:[n.jsx(us,{children:n.jsx(ls,{"data-testid":`${L.key}-file-preview`,previewExtension:L.extension,previewKey:`${L.key}-${g.resultsVersion}`,previewContent:L.content})}),n.jsx(Pn,{initialWidth:o(),minWidth:105,maxWidth:"30%",side:"right","data-testid":"downloads-panel",children:n.jsx(qd,{children:n.jsx(ul,{setPreview:h,previewKey:L.key,"data-testid":"downloads-container"})})})]}):n.jsx(us,{children:n.jsx(ls,{"data-testid":`${L.key}-file-preview`,previewExtension:L.extension,previewKey:`${L.key}-${g.resultsVersion}`,previewContent:L.content})})})]})})]})]})},Ni=e=>`meta:
  engine: ${e}
units:
points:
  zones:
    matrix:
outlines:
pcbs:
cases:
`,Xn={label:"Empty YAML configuration",author:"ceoloide",value:Ni("4.3.0")},ru={label:"Absolem",author:"MrZealot",value:`meta:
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
`},iu={label:"A. Dux",author:"tapioki",value:`meta:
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
`},au={label:"Corney Island",author:"ceoloide",value:`meta:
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
          rotate: 90`},cu={label:"Wubbo",author:"cache.works",value:`meta:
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
`},lu={label:"Sweep-like",author:"jcmkk3",value:`meta:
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
`},du={label:"Reviung41",author:"jcmkk3",value:`meta:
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
`},uu={label:"Tiny20",author:"enzocoralc",value:`meta:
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
`},fu={label:"Alpha",author:"jcmkk3",value:`meta:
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
`},pu={label:"Plank",author:"cache.works",value:`meta:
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
`},hu={label:"Curly-45",author:"peterjc",value:`meta:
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
`},gu={label:"Briefs 56",author:"ceoloide",value:`# Inspired by the Dygma Sonsei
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
`},mu={label:"Willy 50",author:"ceoloide",value:`# Inspired by the Keychron Orca Echo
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
`},bu=[Xn],xu=[ru,su],wu=[iu,au,lu,du,uu],yu=[cu,fu,pu,hu,gu,mu],ku=[{label:"Empty configurations",options:bu},{label:"Simple (points only)",options:xu},{label:"Complete (with pcb)",options:wu},{label:"Miscellaneous",options:yu}],_u=e=>{const t=ke.load(e.value),o=t?.meta?.engine??t?.["meta.engine"];return o===null?void 0:o},zi=(e,t=Lt())=>{const o=_u(e);return o===void 0?!0:typeof o=="string"&&Na(t,o)},vu=(e=Lt())=>ku.map(t=>({...t,options:t.options.filter(o=>zi(o,e))})).filter(t=>t.options.length>0),ju=e=>zi(Xn,e)?Xn.value:Ni(e),$u=async e=>new Promise((t,o)=>{const r=new FileReader;r.onload=s=>{s.target?.result&&typeof s.target.result=="string"?t(s.target.result):o(new Error("Failed to read file as text"))},r.onerror=()=>o(new Error("Failed to read file")),r.readAsText(e)}),Cu=async e=>{const o=e.name.toLowerCase().split(".").pop(),r=o==="zip"||o==="ekb";if(Tn(e.size,r),o==="yaml"||o==="yml"||o==="json")return{config:await $u(e),footprints:[],outlines:[],templates:[]};if(r){const s=await e.arrayBuffer(),a=await Ta(s),c=a.injections.filter(l=>l.type==="footprint").map(l=>({name:l.name,content:l.content})),d=a.injections.filter(l=>l.type==="outline").map(l=>({name:l.name,content:l.content})),h=a.injections.filter(l=>l.type==="template").map(l=>({name:l.name,content:l.content}));return{config:a.config,footprints:c,outlines:d,templates:h}}else throw new Error("Unsupported file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb")},Oi=()=>n.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",fill:"currentColor",className:"bi bi-github",viewBox:"0 0 98 96",children:n.jsx("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z",fill:"currentColor"})}),Su=()=>n.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 4.2333332 4.2333335",version:"1.1",fill:"currentColor",children:[n.jsxs("defs",{children:[n.jsxs("linearGradient",{id:"linearGradient6924-6",children:[n.jsx("stop",{style:{stopColor:"#ffffff",stopOpacity:0},offset:"0"}),n.jsx("stop",{offset:"0.49517274",style:{stopColor:"#ffffff",stopOpacity:.3}}),n.jsx("stop",{style:{stopColor:"#ffffff",stopOpacity:.3},offset:"1"})]}),n.jsx("linearGradient",{id:"linearGradient6918-3",x1:"42519.285",y1:"-7078.7891",x2:"42575.336",y2:"-6966.9307",gradientUnits:"userSpaceOnUse",href:"#linearGradient6924-6"})]}),n.jsxs("g",{transform:"matrix(0.06551432,0,0,0.06551432,-2.232417,-1.431776)",children:[n.jsx("path",{id:"path6733-5",style:{fontVariationSettings:"normal",opacity:1,vectorEffect:"none",fill:"url(#linearGradient6918-3)",fillOpacity:1,stroke:"none",strokeWidth:3.67846,strokeLinecap:"butt",strokeLinejoin:"miter",strokeMiterlimit:2,strokeDashoffset:0,strokeOpacity:1,paintOrder:"stroke markers fill",stopColor:"#000000",stopOpacity:1},d:"m 42519.285,-7078.7891 a 0.76086879,0.56791688 0 0 0 -0.738,0.6739 l 33.586,125.8886 a 87.182358,87.182358 0 0 0 39.381,-33.7636 l -71.565,-92.5196 a 0.76086879,0.56791688 0 0 0 -0.664,-0.2793 z",transform:"matrix(0.37058478,0,0,0.37058478,-15690.065,2662.0533)"}),n.jsx("path",{id:"path360787",style:{opacity:1,fill:"#ffffff",fillOpacity:1,strokeWidth:17.0055,paintOrder:"markers fill stroke",stopColor:"#000000"},d:"m 11249.461,-1883.6961 c -12.74,0 -23.067,10.3275 -23.067,23.0671 0,4.3335 1.22,8.5795 3.522,12.2514 l 19.232,-24.8636 c 0.138,-0.1796 0.486,-0.1796 0.624,0 l 19.233,24.8646 c 2.302,-3.6721 3.523,-7.9185 3.523,-12.2524 0,-12.7396 -10.327,-23.0671 -23.067,-23.0671 z",transform:"matrix(1.4006354,0,0,1.4006354,-15690.065,2662.0533)"})]})]}),Eu=()=>n.jsx("svg",{width:"16",height:"16",viewBox:"0 0 212 212",fill:"none",stroke:"currentColor",children:n.jsxs("g",{transform:"translate(6,6)",children:[n.jsx("path",{d:"M58 168 v-98 a50 50 0 0 1 50-50 h20",strokeWidth:"25"}),n.jsx("path",{d:"M58 168 v-30 a50 50 0 0 1 50-50 h20",strokeWidth:"25"}),n.jsx("circle",{cx:"142",cy:"20",r:"18",strokeWidth:"15"}),n.jsx("circle",{cx:"142",cy:"88",r:"18",strokeWidth:"15"}),n.jsx("circle",{cx:"58",cy:"180",r:"18",strokeWidth:"15"})]})}),Zn=f.div`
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
`,Ru=f.div`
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
`,Iu=f.div`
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
`,Lu=f.div`
  background-color: ${i.colors.backgroundLight};
  border: 3px dashed ${i.colors.accent};
  border-radius: 8px;
  padding: 2rem;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.text};
  text-align: center;
`,Pu=f.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;

  @media (max-width: 640px) {
    padding: 1rem 0.5rem;
  }
`,Au=f.h1`
  font-size: ${i.fontSizes.h1};
  text-align: center;
  margin-bottom: 1rem;
`,Du=f.p`
  font-size: ${i.fontSizes.lg};
  text-align: center;
  margin-bottom: 3rem;
  color: ${i.colors.textDark};
`,Nu=f.div`
  display: flex;
  gap: 2rem;
  margin-bottom: 3rem;
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: 900px) {
    flex-direction: column;
    gap: 1.5rem;
  }
`,An=f.div`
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
`,zu=f.div`
  display: flex;
  gap: 0.5rem;
  width: 100%;
  min-width: 0;

  button {
    flex-shrink: 0;
  }
`,Ou=f.div`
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
`,Mu=f.div`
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
`,Fu=f.div`
  width: 1px;
  background-color: ${i.colors.border};
  margin: 0.75rem 0;
  flex-shrink: 0;
`,Tu=f.input`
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
`,Uu=f.div`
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
`,Bu=f.div`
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
`,Gu=f(xe)`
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

  ${Zn} {
    margin-right: 0;
  }
`,Ku=f.input`
  display: none;
`,fs=f.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
`,ps=f.div`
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
`,Vu=f.img`
  width: 100%;
  height: 150px;
  object-fit: contain;
  padding: 8px;
  box-sizing: border-box;
  background-color: ${i.colors.backgroundLighter};
`,hs=f.div`
  padding: 1rem;
  font-weight: ${i.fontWeights.semiBold};
  text-align: center;
`,Hu=f.div`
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
`,Ju=f.div`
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
`,gs=[{value:"github",name:"GitHub",Icon:Oi},{value:"codeberg",name:"Codeberg",Icon:Su},{value:"forgejo",name:"Forgejo",Icon:Eu}],qu=e=>e?.focus(),Yu=()=>{const e=Lt(),t=u.useMemo(()=>vu(e).flatMap(R=>R.options).filter(R=>R.label!=="Empty YAML configuration"),[e]),o=ju(e),r=Qn(),s=Pe(),[a,c]=u.useState(""),[d,h]=u.useState("github"),[l,p]=u.useState(!1),[m,b]=u.useState(!1),w=l||m,[k,g]=u.useState(!1),P=u.useRef(null),C=u.useRef(null),[L,S]=u.useState(!1),{name:j,Icon:N}=gs.find(({value:R})=>R===d),A=()=>{C.current?.focus(),S(!1)},z=R=>{h(R),A()},E=R=>{(R.key==="ArrowDown"||R.key==="ArrowUp")&&(R.preventDefault(),S(!0))},U=(R,Z)=>{if(R.key==="Tab"){A();return}const{previousElementSibling:Q,nextElementSibling:ae}=R.currentTarget;switch(R.key){case"ArrowDown":ae?.focus();break;case"ArrowUp":Q?.focus();break;case"Enter":case" ":z(Z);break;case"Escape":A();break;default:return}R.preventDefault()},I=u.useRef(!0),v=u.useRef(0),_=u.useRef(!1),O=u.useRef(s);O.current=s,u.useEffect(()=>{I.current=!0;const R=Z=>{P.current&&!P.current.contains(Z.target)&&S(!1)};return document.addEventListener("mousedown",R),()=>{I.current=!1,_.current&&(_.current=!1,O.current?.setIsGenerating(!1)),document.removeEventListener("mousedown",R)}},[]);const[F,D]=u.useState(!1),M=R=>{c(R),R.includes("github.com/")?h("github"):R.includes("codeberg.org/")?h("codeberg"):(R.startsWith("http://")||R.startsWith("https://")||R.includes("/")&&!R.includes("github.com/")&&!R.includes("codeberg.org/")&&R.split("/")[0].includes("."))&&h("forgejo")},{currentConflict:H,processInjectionsWithConflictResolution:J,handleConflictResolution:te,handleConflictCancel:ne,clearConflicts:V}=rn({setInjectionInput:R=>s?.setInjectionInput(R),setConfigInput:R=>{s?.createNewConfig(R)},generateNow:async(R,Z,Q)=>{_.current=!1,s&&(R||s.setIsGenerating(!1),await s.generateNow(R,Z,Q))},getCurrentInjections:()=>s?.injectionInput||[],onConflictPause:()=>{_.current=!1,s?.setIsGenerating(!1)},onComplete:async()=>{g(!0)},setError:R=>s?.setError(R)});u.useEffect(()=>{const R=new URLSearchParams(window.location.search),Z=R.has("github")||R.has("codeberg")||R.has("forgejo")||R.has("gitea");!H&&(k||Z)&&s?.configInput&&(r("/"),g(!1))},[k,H,s?.configInput,r]),u.useEffect(()=>{s?.pruneDeletedConfigs?.()},[s]);const T=async R=>{if(s){v.current+=1,V(),b(!1),p(!1),_.current&&(_.current=!1,s.setIsGenerating(!1));const Z=R===o;let Q="unknown";if(Z)Q="empty_configuration";else{const ae=t.find(ce=>ce.value===R);ae&&(Q=ae.label.toLowerCase().replace(/\s+/g,"_"))}B("example_loaded",{example_name:Q,is_empty:Z}),s.createNewConfig(R),await s.generateNow(R,s.injectionInput,{pointsonly:!1}),g(!0)}},ee=async R=>{if(s){const Z=s.configs.find(Q=>Q.id===R);Z&&(v.current+=1,V(),b(!1),p(!1),_.current&&(_.current=!1,s.setIsGenerating(!1)),s.selectConfig(R),B("saved_config_loaded",{stored_configs_count:s.configs.length}),await s.generateNow(Z.config,s.injectionInput,{pointsonly:!1}),g(!0))}},ie=[...s?.configs||[]].sort((R,Z)=>new Date(Z.updatedAt).getTime()-new Date(R.updatedAt).getTime()).slice(0,4),ue=async(R,Z,Q,ae,ce=null,X)=>{if(!s)throw new Error("Configuration context not available");const Ce=ei(R,Z,Q);await J(Ce,ae,ce,X)},be=async(R,Z)=>{await te(R,Z)},we=()=>{_.current=!1,ne(),p(!1),b(!1),s?.setIsGenerating(!1)},_e=()=>{if(!a||!s)return;const{setError:R,clearError:Z,setIsGenerating:Q}=s,ae=++v.current;V(),p(!1),b(!0),Q(!0),Z(),B("repo_loaded",{provider:d});const ce=si(d,a);if("error"in ce){_.current=!1,R(ce.error),oe(ce.error,!1,"repository_load","REPOSITORY_LOAD_FAILED"),b(!1),Q(!1);return}_.current=!0,oi(ce.url).then(async X=>{if(!(!I.current||ae!==v.current)&&s){X.rateLimitWarning&&R(X.rateLimitWarning);try{await ue(X.footprints,X.outlines,X.templates||[],X.config)}catch(Ce){throw new Error(`Failed to process footprints: ${Ce instanceof Error?Ce.message:"Unknown error"}`)}}}).catch(X=>{if(!I.current||ae!==v.current)return;_.current=!1,R(`Failed to load from ${d==="github"?"GitHub":d==="codeberg"?"Codeberg":"Forgejo/Gitea"} repository: ${X.message}`),oe(X,!1,"repository_load","REPOSITORY_LOAD_FAILED"),s?.setInfo(null),b(!1),Q(!1)}).finally(()=>{I.current&&ae===v.current&&b(!1)})},Re=u.useRef(null),Ie=()=>{Re.current?.click()},Ye=async R=>{if(!s)return;const{setError:Z,clearError:Q,setIsGenerating:ae}=s,ce=++v.current;V(),b(!1),p(!0),ae(!0),_.current=!0,Q(),B("local_file_loaded",{file_type:ja(R.name),file_size:R.size});try{const X=await Cu(R);if(!I.current||ce!==v.current)return;await ue(X.footprints,X.outlines,X.templates||[],X.config)}catch(X){if(!I.current||ce!==v.current)return;_.current=!1,Z(`Failed to load local file: ${X instanceof Error?X.message:"Unknown error"}`),oe(X instanceof Error?X:String(X),!1,"local_file","LOCAL_FILE_LOAD_FAILED"),s.setInfo(null),p(!1),ae(!1)}finally{I.current&&ce===v.current&&p(!1)}},At=async R=>{const Z=R.target.files?.[0];Z&&(R.target.value="",await Ye(Z))},Dt=R=>{R.preventDefault(),R.stopPropagation(),!w&&D(!0)},Xe=R=>{R.preventDefault(),R.stopPropagation()},$e=R=>{if(R.preventDefault(),R.stopPropagation(),w)return;const Z=R.currentTarget,Q=R.relatedTarget;(!Q||!Z.contains(Q))&&D(!1)},Nt=async R=>{if(R.preventDefault(),R.stopPropagation(),w)return;D(!1);const Z=Array.from(R.dataTransfer.files),Q=[".yaml",".yml",".json",".zip",".ekb"],ae=Z.find(ce=>{const X=ce.name.toLowerCase();return Q.some(Ce=>X.endsWith(Ce))});if(ae)await Ye(ae);else if(Z.length>0&&s){const ce="Invalid file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb";s.setError(ce),oe(ce,!1,"local_file","LOCAL_FILE_LOAD_FAILED")}};return n.jsxs(Ru,{$isDragging:F,onDragEnter:Dt,onDragOver:Xe,onDragLeave:$e,onDrop:Nt,"data-testid":"welcome-page-wrapper",children:[n.jsx(Iu,{$isVisible:F,children:n.jsx(Lu,{children:"Drop file here to load configuration"})}),H&&n.jsx(en,{injectionName:H.name,injectionType:H.type,onResolve:be,onCancel:we,"data-testid":"conflict-dialog"}),n.jsxs(Pu,{children:[n.jsx(Au,{children:"Ergogen Web UI"}),n.jsxs(Du,{children:["A web-based interface for Ergogen, the ergonomic keyboard generator.",n.jsx("br",{}),"Start a new design below."]}),n.jsxs(Nu,{children:[n.jsxs(An,{children:[n.jsx("h2",{children:"Start Fresh"}),n.jsx("p",{children:"Begin with a completely blank slate."}),n.jsx(xe,{onClick:()=>T(o),"aria-label":"Start with empty configuration","data-testid":"empty-config-button",children:"Empty Configuration"})]}),n.jsxs(An,{children:[n.jsx("h2",{children:"From Local File"}),n.jsx("p",{children:"Load a configuration from your computer. Supports *.yaml, *.json, *.zip, and *.ekb files."}),n.jsx(Ku,{ref:Re,type:"file",accept:".yaml,.yml,.json,.zip,.ekb",onChange:At,disabled:w,"aria-label":"Select local file to load","data-testid":"local-file-input"}),n.jsx(xe,{onClick:Ie,disabled:w,"aria-label":"Select local file to load","data-testid":"local-file-button",children:l?n.jsxs(n.Fragment,{children:[n.jsx(Zn,{})," Loading..."]}):"Choose File"})]}),n.jsxs(An,{children:[n.jsx("h2",{children:"From Repo"}),n.jsx("p",{children:'Link to a YAML config file on a Git provider (e.g. GitHub, Codeberg, Forgejo), or simply a repository name like "user/repo".'}),n.jsx(zu,{children:n.jsxs(Ou,{children:[n.jsxs(Mu,{ref:P,children:[n.jsxs(Wu,{ref:C,type:"button",onClick:()=>S(!L),onKeyDown:E,disabled:w,"aria-label":`Repository provider source: ${j}`,"aria-haspopup":"listbox","aria-expanded":L,children:[n.jsx(N,{}),n.jsx("span",{className:"material-symbols-outlined",children:"arrow_drop_down"})]}),L&&n.jsx(Uu,{role:"listbox","aria-label":"Repository provider source",children:gs.map(({value:R,name:Z,Icon:Q})=>n.jsxs(Bu,{ref:R===d?qu:void 0,role:"option","aria-selected":R===d,tabIndex:-1,$active:R===d,onClick:()=>z(R),onKeyDown:ae=>U(ae,R),children:[n.jsx(Q,{}),Z]},R))})]}),n.jsx(Fu,{}),n.jsx(Tu,{placeholder:d==="forgejo"?"host/user/repo":"user/repo",value:a,onChange:R=>M(R.target.value),onKeyDown:R=>{R.key==="Enter"&&!w&&a.trim()!==""&&(R.preventDefault(),_e())},disabled:w,"aria-label":"Repository URL or path","data-testid":"repo-input"}),n.jsx(Gu,{onClick:_e,disabled:w||!a,"aria-label":"Load configuration from repository","data-testid":"repo-load-button",children:m?n.jsx(Zn,{}):n.jsx("span",{className:"material-symbols-outlined",style:{display:"block"},children:"cloud_download"})})]})})]})]}),ie.length>0&&n.jsxs(n.Fragment,{children:[n.jsx("h2",{style:{textAlign:"center",marginBottom:"2rem",fontSize:i.fontSizes.h2},children:"Pick up where you left"}),n.jsx(fs,{style:{marginBottom:"3rem"},children:ie.map(R=>n.jsxs(ps,{onClick:()=>ee(R.id),"aria-label":`Load ${R.name} configuration`,"data-testid":`saved-config-${R.name.toLowerCase().replace(/\s+/g,"-")}`,children:[R.previewSvg?n.jsx(Hu,{dangerouslySetInnerHTML:{__html:R.previewSvg}}):n.jsx(Ju,{children:n.jsx("span",{className:"material-symbols-outlined",children:"keyboard_off"})}),n.jsx(hs,{children:R.name})]},R.id))})]}),t.length>0&&n.jsxs(n.Fragment,{children:[n.jsx("h2",{style:{textAlign:"center",marginBottom:"2rem",fontSize:i.fontSizes.h2},children:"Or start from an example"}),n.jsx(fs,{children:t.map(R=>n.jsxs(ps,{onClick:()=>T(R.value),"aria-label":`Load ${R.label} example`,"data-testid":`example-${R.label.toLowerCase().replace(/\s+/g,"-")}`,children:[n.jsx(Vu,{src:`/images/previews/${R.label.toLowerCase().replace(/[\s()]/g,"_")}.svg`,alt:`${R.label} preview`}),n.jsx(hs,{children:R.label})]},R.label))})]})]})]})},Mi=({versionInfo:e,"data-testid":t})=>{const[o,r]=u.useState(!1),s=u.useRef(null),a=()=>{s.current&&clearTimeout(s.current),r(!0)},c=()=>{s.current=setTimeout(()=>{r(!1)},250)},d=()=>{s.current&&clearTimeout(s.current)},h=()=>{s.current=setTimeout(()=>{r(!1)},250)},l=p=>{p.stopPropagation(),r(m=>!m)};return u.useEffect(()=>{if(!o)return;const p=()=>{r(!1)};return window.addEventListener("click",p),()=>{window.removeEventListener("click",p)}},[o]),u.useEffect(()=>()=>{s.current&&clearTimeout(s.current)},[]),n.jsxs(Xu,{onMouseEnter:a,onMouseLeave:c,"data-testid":t,children:[n.jsx(Zu,{onClick:l,"data-testid":t&&`${t}-badge`,"aria-label":"Custom Ergogen version indicator",children:n.jsx("span",{className:"material-symbols-outlined",children:"science"})}),o&&n.jsxs(Qu,{onMouseEnter:d,onMouseLeave:h,onClick:p=>p.stopPropagation(),"data-testid":t&&`${t}-popover`,children:[n.jsx(ef,{children:"Custom Ergogen Version"}),n.jsx(tf,{children:"This website is running a custom version of Ergogen for development and preview purposes."}),n.jsxs(nf,{href:e.url,target:"_blank",rel:"noopener noreferrer","data-testid":t&&`${t}-link`,children:[n.jsx("span",{children:e.label}),n.jsx("span",{className:"material-symbols-outlined open-icon",children:"open_in_new"})]})]})]})},Xu=f.span`
  position: relative;
  display: inline-flex;
  align-items: center;
  transform: translateY(-5px);
`,Zu=f.span`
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
`,Qu=f.div`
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
`,ef=f.div`
  font-size: 12px;
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
`,tf=f.div`
  font-size: 11px;
  color: ${i.colors.textDark};
  line-height: 1.4;
`,nf=f.a`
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
`,of=tn`
  0%   { box-shadow: 0 0 0 0   ${i.colors.accent}99; }
  70%  { box-shadow: 0 0 0 6px ${i.colors.accent}00; }
  100% { box-shadow: 0 0 0 0   ${i.colors.accent}00; }
`,rf=tn`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,sf=f.button`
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
  animation: ${of} ${e=>e.$isUpdating?"0.6s":"2s"}
    ease-out infinite;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease;

  .material-symbols-outlined {
    font-size: 14px !important;
    ${e=>e.$isUpdating&&Ns`
        animation: ${rf} 1s linear infinite;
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
`,af=({onClick:e,"data-testid":t})=>{const[o,r]=u.useState(!1),s=()=>{r(!0),e()};return n.jsxs(sf,{onClick:s,disabled:o,$isUpdating:o,"aria-label":o?"Updating version...":"Update available — click to reload and apply","data-testid":t??"update-chip",children:[n.jsx("span",{className:"material-symbols-outlined","aria-hidden":"true",children:o?"sync":"update"}),o?"Updating version...":"Update Available"]})},cf=f.header`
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
`,lf=f.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-direction: row;
  flex-grow: 1;
  min-width: 0;
  width: 100%;
`,df=f.div`
  display: flex;
  align-items: center;
  gap: 10px;
`,uf=f.div`
  display: flex;
  align-items: center;
  gap: 6px;
`,ff=f.div`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
  display: flex;
  align-items: center;
  @media (max-width: 639px) {
    display: none;
  }
`,cn=f.button`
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
`,pf=f(cn)`
  flex-shrink: 0;
`,hf=f(cn)`
  background-color: ${i.colors.accent};
  border-color: ${i.colors.accent};

  &:hover {
    background-color: ${i.colors.accentDark};
    border-color: ${i.colors.accentDarker};
  }

  @media (max-width: 375px) {
    display: none;
  }
`,gf=f.span`
  @media (max-width: 510px) {
    display: none;
  }
`,ms=f(cn)`
  @media (max-width: 475px) {
    display: none;
  }
`,mf=f(Ws)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,bf=f.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,xf=({onUpdate:e})=>{const t=Pe(),o=Qn(),r=Ms(),{activeConfigId:s,activeConfigName:a,configs:c,isPreview:d,renameConfig:h,duplicateConfig:l,deleteConfig:p,savePreviewConfig:m}=t||{},[b,w]=u.useState(!1),[k,g]=u.useState(!1),[P,C]=u.useState(""),L=()=>{a&&s&&(C(a),g(!0))},S=D=>{D&&D.stopPropagation(),!(h&&s&&P.trim()&&!h(s,P.trim()))&&g(!1)},j=D=>{D&&D.stopPropagation(),g(!1)},N=D=>{D.key==="Enter"?S():D.key==="Escape"&&g(!1)},A=D=>{D.stopPropagation(),l&&s&&l(s)},z=D=>{D.stopPropagation(),s&&a&&p&&window.confirm(`Are you sure you want to delete "${a}"?`)&&(p(s),(c&&c.length<=1||s)&&o("/new"))},E=()=>{t?.setShowSettings(!t?.showSettings)},U=()=>{t?.setShowSettings(!1),t?.selectConfig(null),o("/new")},I=Kn(t),v=()=>{!t?.results||!I||t?.isGenerating||t?.isJscadConverting||(B("archive_single_downloaded",{has_injections:!!t.injectionInput?.length,injections_count:t.injectionInput?.length||0,stored_configs_count:t.configs?.length||0,source:"header"}),Di(t.results,I,t.injectionInput,t.debug,t.stlPreview))},_=()=>{!t||!I||(B("share_button_clicked",{has_injections:!!t.injectionInput?.length,injections_count:t.injectionInput?.length||0,source:"header"}),w(!0))},O=()=>{t?.setShowSideNav(!t?.showSideNav)},F=u.useMemo(()=>oo("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935"),[]);return n.jsxs(n.Fragment,{children:[b&&n.jsx(Li,{config:I,injections:t?.injectionInput||[],onClose:()=>w(!1),"data-testid":"share-dialog"}),n.jsxs(cf,{children:[n.jsxs(lf,{children:[n.jsx(pf,{onClick:O,"aria-label":t?.showSideNav?"Hide navigation panel":"Show navigation panel","data-testid":"side-nav-toggle-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"side_navigation"})}),n.jsxs(uf,{children:[n.jsx(mf,{to:"/","aria-label":"Go to home page","data-testid":"logo-button",children:n.jsx(bf,{src:"/ergogen.png",alt:"Ergogen logo"})}),n.jsxs(ff,{children:["Ergogen",F.isCustom&&n.jsx(Mi,{versionInfo:F,"data-testid":"header-dev-chip"})]})]}),a&&n.jsxs(n.Fragment,{children:[n.jsx(yf,{children:"/"}),n.jsxs(wf,{"data-testid":"header-active-config-name",$isEditing:k,onClick:!k&&!d?L:void 0,children:[d&&n.jsx(_f,{"data-testid":"header-shared-icon",children:n.jsx("span",{className:"material-symbols-outlined",children:"link"})}),k?n.jsxs(n.Fragment,{children:[n.jsx(kf,{type:"text",value:P,onChange:D=>C(D.target.value),onBlur:S,onKeyDown:N,autoFocus:!0,"data-testid":"header-config-name-input","aria-label":"Edit configuration name"}),n.jsxs(Dn,{className:"header-actions-always-visible",children:[n.jsx(jt,{onMouseDown:D=>{D.preventDefault()},onClick:S,"aria-label":"Confirm rename","data-testid":"header-confirm-rename-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"check"})}),n.jsx(jt,{onMouseDown:D=>{D.preventDefault()},onClick:j,"aria-label":"Cancel rename","data-testid":"header-cancel-rename-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]})]}):d?n.jsxs(n.Fragment,{children:[n.jsx(xs,{"data-testid":"header-config-name-text",children:a}),n.jsx(Dn,{className:"header-actions-always-visible",children:n.jsx(jt,{onClick:D=>{D.stopPropagation(),m?.()},"aria-label":"Save preview configuration","data-testid":"header-save-preview-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"save"})})})]}):n.jsxs(n.Fragment,{children:[n.jsx(xs,{title:"Click to rename","data-testid":"header-config-name-text",children:a}),n.jsxs(Dn,{className:"header-actions-hover",children:[n.jsx(jt,{onClick:L,"aria-label":"Rename configuration","data-testid":"header-rename-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),n.jsx(bs,{onClick:A,"aria-label":"Duplicate configuration","data-testid":"header-duplicate-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"content_copy"})}),n.jsx(bs,{onClick:z,"aria-label":"Delete configuration","data-testid":"header-delete-btn",children:n.jsx("span",{className:"material-symbols-outlined",children:"delete"})})]})]})]})]})]}),n.jsxs(df,{children:[e&&n.jsx(af,{onClick:e,"data-testid":"header-update-chip"}),r.pathname==="/"&&n.jsxs(n.Fragment,{children:[n.jsxs(hf,{onClick:U,"aria-label":"Start new configuration","data-testid":"new-config-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"add_2"}),n.jsx(gf,{children:"New"})]}),n.jsx(ms,{onClick:v,disabled:t?.isGenerating||t?.isJscadConverting,"aria-label":"Download archive of all generated files","data-testid":"header-download-outputs-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"archive"})}),n.jsx(ms,{onClick:_,disabled:!t?.configInput,"aria-label":"Share configuration","data-testid":"header-share-button",children:n.jsx("span",{className:"material-symbols-outlined",children:"share"})})]}),r.pathname!=="/new"&&n.jsx(cn,{onClick:E,"aria-label":t?.showSettings?"Hide settings panel":"Show settings panel","data-testid":"settings-button",children:n.jsx("span",{className:"material-symbols-outlined",children:t?.showSettings?"keyboard_alt":"settings"})})]})]})]})},wf=f.div`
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
`,Dn=f.div`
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
`,jt=f.button`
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
`,bs=f(jt)`
  @media (max-width: 767px) {
    display: none;
  }
`,yf=f.span`
  color: ${i.colors.textDark};
  font-size: ${i.fontSizes.sm};
  font-weight: ${i.fontWeights.semiBold};
  user-select: none;
  @media (max-width: 639px) {
    display: none;
  }
`,xs=f.span`
  font-size: ${i.fontSizes.bodySmall};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.text};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  user-select: none;
`,kf=f.input`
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
`,_f=f.div`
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
`,vf=tn`
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(400%);
  }
`,jf=f.div`
  position: fixed;
  top: 45px;
  left: 0;
  right: 0;
  width: 100%;
  height: 3px;
  background-color: transparent;
  overflow: hidden;
  z-index: 1000;
`,$f=f.div`
  height: 100%;
  width: 25%;
  background-color: ${i.colors.accent};
  animation: ${vf} 1.5s ease-in-out infinite;
`,Cf=({visible:e,"data-testid":t})=>e?n.jsx(jf,{role:"progressbar","aria-label":"Loading","data-testid":t,children:n.jsx($f,{})}):null,Gt={info:{background:i.colors.info,text:i.colors.infoDark},warning:{background:i.colors.warning,text:i.colors.warningDark},error:{background:i.colors.error,text:i.colors.errorDark},success:{background:i.colors.success,text:i.colors.successDark}},xt=f.span.attrs({className:"material-symbols-outlined"})`
  font-size: ${i.fontSizes.iconLarge};
  margin-right: 1rem;
`,wt=f.div`
  display: flex;
  align-items: center;
  min-width: 0;
`,$t=f.p`
  margin: 0;
  overflow-wrap: anywhere;

  /* A long message scrolls inside its banner, so the close button of every
     banner stays in view on a phone. */
  @media (max-width: 639px) {
    max-height: 8rem;
    overflow-y: auto;
  }
`,Sf=f($t)`
  white-space: pre-line;
`,yt=f.div`
  flex-shrink: 0;
  padding: 1rem 1.5rem;
  border-radius: 4px;
  display: flex;
  align-items: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  color: ${({$type:e})=>Gt[e].text};
  background-color: ${({$type:e})=>Gt[e].background};
  border: 1px solid ${({$type:e})=>Gt[e].text};

  .material-symbols-outlined {
    color: ${({$type:e})=>Gt[e].text};
  }
`,Ef=f.div`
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
`,kt=f.button`
  background: none;
  border: none;
  color: inherit;
  font-size: ${i.fontSizes.h3};
  cursor: pointer;
  padding: 0;
  line-height: 1;
  margin-left: auto;
  padding-left: 1rem;
`,Rf=()=>{const e=Pe();if(!e)return null;const{error:t,deprecationWarning:o,skippedWarning:r,routingWarning:s,info:a,clearError:c,clearWarning:d,clearSkippedWarning:h,clearRoutingWarning:l,clearInfo:p}=e;return n.jsxs(Ef,{"data-testid":"banners-container",children:[a&&n.jsxs(yt,{$type:"info","data-testid":"info-banner",children:[n.jsxs(wt,{children:[n.jsx(xt,{children:"info"}),n.jsx($t,{children:a})]}),n.jsx(kt,{onClick:p,"aria-label":"Close info message","data-testid":"close-info-banner",children:"×"})]}),o&&n.jsxs(yt,{$type:"warning","data-testid":"warning-banner",children:[n.jsxs(wt,{children:[n.jsx(xt,{children:"warning"}),n.jsx($t,{children:o})]}),n.jsx(kt,{onClick:d,"aria-label":"Close warning message","data-testid":"close-warning-banner",children:"×"})]}),r&&n.jsxs(yt,{$type:"warning","data-testid":"skipped-injections-banner",children:[n.jsxs(wt,{children:[n.jsx(xt,{children:"warning"}),n.jsx($t,{children:r})]}),n.jsx(kt,{onClick:h,"aria-label":"Close feature warning message","data-testid":"close-skipped-banner",children:"×"})]}),s&&n.jsxs(yt,{$type:"warning",role:"status",children:[n.jsxs(wt,{children:[n.jsx(xt,{children:"warning"}),n.jsx(Sf,{children:s})]}),n.jsx(kt,{type:"button",onClick:l,"aria-label":"Close autorouting message",children:"×"})]}),t&&n.jsxs(yt,{$type:"error","data-testid":"error-banner",children:[n.jsxs(wt,{children:[n.jsx(xt,{children:"error"}),n.jsx($t,{children:t})]}),n.jsx(kt,{onClick:c,"aria-label":"Close error message","data-testid":"close-error-banner",children:"×"})]})]})},If=()=>n.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",fill:"currentColor",className:"bi bi-discord",viewBox:"0 0 16 16",children:n.jsx("path",{d:"M13.545 2.907a13.2 13.2 0 0 0-3.257-1.011.05.05 0 0 0-.052.025c-.141.25-.297.577-.406.833a12.2 12.2 0 0 0-3.658 0 8 8 0 0 0-.412-.833.05.05 0 0 0-.052-.025c-1.125.194-2.22.534-3.257 1.011a.04.04 0 0 0-.021.018C.356 6.024-.213 9.047.066 12.032q.003.022.021.037a13.3 13.3 0 0 0 3.995 2.02.05.05 0 0 0 .056-.019q.463-.63.818-1.329a.05.05 0 0 0-.01-.059l-.018-.011a9 9 0 0 1-1.248-.595.05.05 0 0 1-.02-.066l.015-.019q.127-.095.248-.195a.05.05 0 0 1 .051-.007c2.619 1.196 5.454 1.196 8.041 0a.05.05 0 0 1 .053.007q.121.1.248.195a.05.05 0 0 1-.004.085 8 8 0 0 1-1.249.594.05.05 0 0 0-.03.03.05.05 0 0 0 .003.041c.24.465.515.909.817 1.329a.05.05 0 0 0 .056.019 13.2 13.2 0 0 0 4.001-2.02.05.05 0 0 0 .021-.037c.334-3.451-.559-6.449-2.366-9.106a.03.03 0 0 0-.02-.019m-8.198 7.307c-.789 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.45.73 1.438 1.613 0 .888-.637 1.612-1.438 1.612m5.316 0c-.788 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.451.73 1.438 1.613 0 .888-.631 1.612-1.438 1.612"})}),ws=({label:e,version:t,url:o,isCustom:r=!1,"data-testid":s,devBadgeTestId:a})=>{const c=()=>{window.open(o,"_blank","noopener,noreferrer")};return n.jsxs(Lf,{onClick:c,$hasDevBadge:r,"aria-label":`View ${e==="Ergogen"?"Ergogen":`Ergogen ${e}`} ${t} on GitHub`,"data-testid":s,children:[n.jsx(Oi,{}),n.jsxs(Pf,{children:[n.jsx(Af,{children:e}),n.jsx(Df,{$isCustom:r,children:t})]}),r&&n.jsx(Nf,{"data-testid":a,children:n.jsx(zf,{children:"DEV"})})]})},Lf=f.button`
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
`,Pf=f.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  line-height: 1.1;
  min-width: 0;
`,Af=f.span`
  font-size: 10px;
  font-weight: ${i.fontWeights.bold};
  color: ${i.colors.white};
  white-space: nowrap;
`,Df=f.span`
  font-size: 8px;
  color: ${e=>e.$isCustom?i.colors.accent:i.colors.textDark};
  white-space: nowrap;
`,Nf=f.div`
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
`,zf=f.span`
  font-size: 8px;
  font-weight: ${i.fontWeights.bold};
  color: ${i.colors.accent};
  transform: rotate(-90deg);
  white-space: nowrap;
  line-height: 1;
`,Of=({isOpen:e,onClose:t,"data-testid":o})=>{const r=u.useRef(e),[s,a]=u.useState(e),[c,d]=u.useState(360),h=u.useRef(!1),l=u.useRef(0),p=u.useRef(360),m=Pe(),b=Qn(),w=nn.version,{configs:k,activeConfigId:g,isPreview:P,selectConfig:C,renameConfig:L,duplicateConfig:S,deleteConfig:j,setIsBulkDownloadOpen:N}=m||{},[A,z]=u.useState(""),[E,U]=u.useState(null),[I,v]=u.useState(""),_=u.useMemo(()=>{if(!k)return[];let T=k;if(A.trim()){const ee=A.toLowerCase().split(/\s+/).filter(Boolean);ee.length>0&&(T=k.filter(q=>{const ie=q.name.toLowerCase();return ee.some(ue=>ie.includes(ue))}))}return[...T].sort((ee,q)=>{const ie=ee.updatedAt?new Date(ee.updatedAt).getTime():0,ue=q.updatedAt?new Date(q.updatedAt).getTime():0;if(ie!==ue)return ue-ie;const be=ee.createdAt?new Date(ee.createdAt).getTime():0,we=q.createdAt?new Date(q.createdAt).getTime():0;return be!==we?we-be:ee.name.localeCompare(q.name)})},[k,A]),O=()=>{C&&C(null),b("/new"),t()},F=()=>{B("bulk_download_dialog_opened",{stored_configs_count:k?.length||0}),N&&N(!0),t()},D=T=>{C&&(C(T),b("/"),t())},M=(T,ee)=>{U(T),v(ee)},H=T=>{L&&I.trim()&&!L(T,I.trim())||U(null)},J=T=>{S&&S(T)},te=(T,ee)=>{if(window.confirm(`Are you sure you want to delete "${ee}"?`)&&j){j(T);const q=g===T,ie=k&&k.length<=1;!P&&(q||ie)&&(b("/new"),t())}};u.useEffect(()=>{const T=r.current;e&&!T?a(!0):!e&&T&&a(!1),e||(U(null),h.current&&(h.current=!1,document.body.style.cursor="",document.body.style.userSelect="")),r.current=e},[e]),u.useEffect(()=>{if(!A.trim())return;const T=setTimeout(()=>{B("search_performed",{query_length:A.trim().length})},1e3);return()=>clearTimeout(T)},[A]),u.useEffect(()=>{const T=ue=>{if(!h.current)return;const be=ue.clientX-l.current,we=p.current+be,_e=Math.min(600,window.innerWidth*.9),Re=Math.max(360,Math.min(we,_e));d(Re)},ee=()=>{h.current&&(h.current=!1,document.body.style.cursor="",document.body.style.userSelect="")},q=ue=>{if(!h.current)return;ue.preventDefault();const we=ue.touches[0].clientX-l.current,_e=p.current+we,Re=Math.min(600,window.innerWidth*.9),Ie=Math.max(360,Math.min(_e,Re));d(Ie)},ie=()=>{h.current&&(h.current=!1,document.body.style.cursor="",document.body.style.userSelect="")};return window.addEventListener("mousemove",T),window.addEventListener("mouseup",ee),window.addEventListener("touchmove",q,{passive:!1}),window.addEventListener("touchend",ie),window.addEventListener("touchcancel",ie),()=>{window.removeEventListener("mousemove",T),window.removeEventListener("mouseup",ee),window.removeEventListener("touchmove",q),window.removeEventListener("touchend",ie),window.removeEventListener("touchcancel",ie),h.current&&(h.current=!1,document.body.style.cursor="",document.body.style.userSelect="")}},[]);const ne=T=>{T.preventDefault(),T.stopPropagation(),h.current=!0,p.current=c,"touches"in T?l.current=T.touches[0].clientX:l.current=T.clientX,document.body.style.cursor="col-resize",document.body.style.userSelect="none"};u.useEffect(()=>{if(!e)return;const T=ee=>{ee.key==="Escape"&&t()};return window.addEventListener("keydown",T),()=>{window.removeEventListener("keydown",T)}},[e,t]);const V=u.useMemo(()=>oo("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935"),[]);return u.useEffect(()=>(e?document.body.style.overflow="hidden":document.body.style.overflow="",()=>{document.body.style.overflow=""}),[e]),n.jsxs(n.Fragment,{children:[n.jsx(Mf,{"data-testid":o,onClick:t,$isOpen:e,$isOpening:s}),n.jsxs(Wf,{"data-testid":o&&`${o}-panel`,$isOpen:e,$isOpening:s,$width:c,onClick:T=>T.stopPropagation(),children:[n.jsx(dp,{onMouseDown:ne,onTouchStart:ne,"data-testid":o&&`${o}-resize-handle`}),n.jsxs(Ff,{children:[n.jsxs(Tf,{children:[n.jsx(Uf,{to:"/",onClick:t,"aria-label":"Go to home page","data-testid":"side-nav-logo-button",children:n.jsx(Bf,{src:"/ergogen.png",alt:"Ergogen logo"})}),n.jsxs(Gf,{onClick:t,children:["Ergogen",V.isCustom&&n.jsx(Mi,{versionInfo:V,"data-testid":"sidebar-dev-chip"})]})]}),n.jsx(Kf,{onClick:t,"data-testid":o&&`${o}-close`,"aria-label":"Close navigation panel",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),n.jsxs(Vf,{children:[n.jsxs(Hf,{children:[n.jsxs(Jf,{onClick:O,"aria-label":"New","data-testid":"side-nav-new-config-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"add"}),n.jsx("span",{children:"New"})]}),k&&k.length>0&&n.jsxs(qf,{onClick:F,"aria-label":"Download All","data-testid":"side-nav-download-all-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"download"}),n.jsx("span",{children:"Download All"})]})]}),n.jsxs(Yf,{children:[n.jsx("span",{className:"material-symbols-outlined search-icon",children:"search"}),n.jsx(Xf,{type:"text",placeholder:"Search configurations...",value:A,onChange:T=>z(T.target.value),"aria-label":"Search configurations"}),A&&n.jsx(Zf,{onClick:()=>z(""),children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}),n.jsxs(Qf,{children:[n.jsx("span",{children:"Saved Configurations"}),n.jsx(ep,{children:_.length})]}),n.jsxs(tp,{children:[_.map(T=>{const ee=!P&&T.id===g,q=E===T.id;return n.jsx(np,{$isActive:ee,"data-testid":`config-item-${T.id}`,children:q?n.jsxs(sp,{onSubmit:ie=>{ie.preventDefault(),H(T.id)},children:[n.jsx(ip,{type:"text",value:I,onChange:ie=>v(ie.target.value),autoFocus:!0,"aria-label":"Rename input"}),n.jsx(ys,{type:"submit","aria-label":"Save name",children:n.jsx("span",{className:"material-symbols-outlined",children:"check"})}),n.jsx(ys,{type:"button",onClick:()=>U(null),"aria-label":"Cancel rename",children:n.jsx("span",{className:"material-symbols-outlined",children:"close"})})]}):n.jsxs(n.Fragment,{children:[n.jsxs(op,{onClick:()=>D(T.id),$isActive:ee,title:T.name,children:[n.jsx("span",{className:"material-symbols-outlined",children:"description"}),n.jsx("span",{className:"config-title-text",children:T.name})]}),n.jsxs(rp,{$isActive:ee,children:[n.jsx(Nn,{onClick:()=>M(T.id,T.name),"aria-label":`Rename configuration ${T.name}`,children:n.jsx("span",{className:"material-symbols-outlined",children:"edit"})}),n.jsx(Nn,{onClick:()=>J(T.id),"aria-label":`Duplicate configuration ${T.name}`,children:n.jsx("span",{className:"material-symbols-outlined",children:"content_copy"})}),n.jsx(Nn,{onClick:()=>te(T.id,T.name),"aria-label":`Delete configuration ${T.name}`,children:n.jsx("span",{className:"material-symbols-outlined",children:"delete"})})]})]})},T.id)}),_.length===0&&n.jsx(ap,{children:"No configurations found"})]})]}),n.jsx(cp,{children:n.jsxs(lp,{children:[n.jsxs(ks,{onClick:()=>{window.open("https://docs.ergogen.xyz/","_blank","noopener,noreferrer")},"aria-label":"Open documentation","data-testid":"side-nav-docs-button",children:[n.jsx("span",{className:"material-symbols-outlined",children:"description"}),n.jsx("span",{children:"Docs"})]}),n.jsx(ks,{onClick:()=>{window.open("https://discord.ergogen.xyz","_blank","noopener,noreferrer")},"aria-label":"Join the Discord community","data-testid":"side-nav-discord-button",children:n.jsx(If,{})}),n.jsx(ws,{label:"Web UI",version:w,url:"https://github.com/ceoloide/ergogen-gui","data-testid":"side-nav-gui-version-button"}),n.jsx(ws,{label:"Ergogen",version:V.displayText,url:V.url,isCustom:V.isCustom,"data-testid":"side-nav-ergogen-version-button",devBadgeTestId:"side-nav-ergogen-dev-badge"})]})})]})]})},Mf=f.div`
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
`,Ff=f.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1rem;
  height: 3em;
  flex-shrink: 0;
  position: relative;
  z-index: 10;
`,Tf=f.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1;
  min-width: 0;
`,Uf=f(Ws)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,Bf=f.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,Gf=f.div`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.semiBold};
  color: ${i.colors.white};
  cursor: pointer;
  display: flex;
  align-items: center;
`,Kf=f.button`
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
`,Vf=f.div`
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
`,Hf=f.div`
  display: flex;
  gap: 10px;
  margin-bottom: 1rem;
  flex-shrink: 0;
`,Jf=f.button`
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
`,qf=f.button`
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
`,Yf=f.div`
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
`,Xf=f.input`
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
`,Zf=f.button`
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
`,Qf=f.div`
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
`,ep=f.span`
  background-color: ${i.colors.border};
  color: ${i.colors.white};
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 10px;
  font-weight: ${i.fontWeights.semiBold};
`,tp=f.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow-y: auto;
  flex: 1;
`,np=f.div`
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
`,op=f.button`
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
`,rp=f.div.attrs({className:"item-actions-hover"})`
  display: flex;
  gap: 4px;
  opacity: ${e=>e.$isActive?1:0};
  transition: opacity 0.15s ease-in-out;

  @media (max-width: 1023px) {
    opacity: 1;
  }
`,Nn=f.button`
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
`,sp=f.form`
  display: flex;
  align-items: center;
  gap: 4px;
  width: 100%;
  height: 100%;
`,ip=f.input`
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
`,ys=f.button`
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
`,ap=f.div`
  text-align: center;
  color: ${i.colors.textDark};
  font-size: ${i.fontSizes.bodySmall};
  margin-top: 2rem;
  font-style: italic;
`,cp=f.div`
  padding: 8px 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
`,lp=f.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  width: 100%;
`,ks=f.button`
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
`,dp=f.div`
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
`,Wi=3e4,up=e=>{try{const t=JSON.parse(e);if(t&&typeof t=="object")return t}catch{try{const t=ke.load(e);if(t&&typeof t=="object")return t}catch{return e}}return e},fp=(e,t,o,r,s,a)=>new Promise((c,d)=>{if(s()){d(new Error("Aborted"));return}const h=to();if(!h){d(new Ge("GENERATION_WORKER_FAILED",{cause:"Failed to create Ergogen worker"}));return}r.add(h);let l=!1;const p=()=>{l||(l=!0,m(),d(new Error("Aborted")))},m=()=>{clearTimeout(b),a?.removeEventListener("abort",p),h.terminate(),r.delete(h)};a?.addEventListener("abort",p,{once:!0});const b=setTimeout(()=>{l||(l=!0,m(),d(new Ge("GENERATION_WORKER_TIMEOUT",{cause:"Compilation timed out"})))},Wi);h.onmessage=k=>{if(l)return;const g=k.data;g.type==="error"?(l=!0,m(),d(new Ge(g.code,{cause:g.error}))):g.type==="success"&&(l=!0,m(),c(g.results))},h.onerror=k=>{l||(l=!0,m(),d(new Ge("GENERATION_WORKER_FAILED",{cause:k.message||"Worker crash"})))};const w={type:"generate",inputConfig:up(e),injectionInput:t,requestId:`export-compile-${Date.now()}`,options:{debug:o}};h.postMessage(w)}),Kt=(e,t)=>oe(t,!1,"bulk_download",e),pp=(e,t,o,r)=>new Promise(s=>{if(o()||!e.cases||Object.keys(e.cases).length===0){s(e);return}const a=Us();if(!a){Kt("STL_WORKER_FAILED","Failed to create JSCAD worker"),s(e);return}t.add(a);let c=!1;const d=()=>{c||(c=!0,h(),s(e))},h=()=>{clearTimeout(l),r?.removeEventListener("abort",d),a.terminate(),t.delete(a)};r?.addEventListener("abort",d,{once:!0});const l=setTimeout(()=>{c||(c=!0,h(),Kt("STL_CONVERSION_FAILED","Conversion timed out"),s(e))},Wi);a.onmessage=p=>{if(c)return;const m=p.data;m.type==="success"?(c=!0,h(),s(m.results)):m.type==="error"&&(c=!0,h(),Kt("STL_CONVERSION_FAILED",m.error),s(e))},a.onerror=p=>{c||(c=!0,h(),Kt("STL_WORKER_FAILED",p.message||"Worker crash"),s(e))},a.postMessage({type:"batch_jscad_to_stl",results:e,configVersion:0})}),hp=async(e,t,o,r,s)=>{const a=so(o),c={...t},d=[];for(const[h,l]of Object.entries(e)){if(s())break;const p=Object.values(c).find(b=>b.sourceName===h);if(p&&hi(p,e,a)==="fresh"||!di(h,c,l))continue;const m=fi(h,Object.keys(e),c,{});try{const b=await r(l);if(b.pcb===l)continue;c[m]={sourceName:h,routedName:m,pcb:b.pcb,dsn:b.dsn,ses:b.ses,sourcePcb:l,settingsKey:a,status:b.status,unrouted:b.unrouted,stoppedBy:b.stoppedBy,durationMs:b.durationMs}}catch(b){if(s())break;if(b instanceof Ee&&b.reason==="no_nets")continue;const w=b instanceof Error?b.message:String(b);oe(w,!1,"bulk_download",ii(b)),d.push({routedName:m,message:w})}}return{entries:c,failures:d}},gp=async(e,t,o,r,s,a,c,d={})=>{const h=new eo,l=new Set,p=()=>c()||d.signal?.aborted===!0;if(s){for(let I=0;I<e.length;I++){if(p())return;const v=e[I];a(I,e.length,v.name);const _=is(l,v.name);h.file(`${_}.yaml`,v.config)}if(t&&t.length>0){if(p())return;qn(h,t)}return p()?void 0:(a(e.length,e.length,"Creating ZIP..."),await Yn(h,"ergogen-config-all"),{succeededCount:e.length,failedCount:0})}const m=ki(t),b=e.map(I=>({configRecord:I,folderName:is(l,I.name)})),w=new Set,k=new AbortController,g=()=>k.abort();d.signal?.addEventListener("abort",g,{once:!0});const P=Ht(d.settings);let C,L=Promise.resolve();const S=I=>{const v=L.then(()=>{if(p())throw new Error("Aborted");return C??=ai(),C.routePcb(I,{settings:P,signal:k.signal})});return L=v.catch(()=>{}),v},j=new Set;let N=0,A=0,z=0;const E=Math.min(4,navigator.hardwareConcurrency||2),U=async({configRecord:I,folderName:v})=>{if(p())return;j.add(I.name),a(N,e.length,Array.from(j).join(", "));const _=h.folder(v);if(!_){j.delete(I.name),N++,a(N,e.length,Array.from(j).join(", "));return}try{const O=await fp(I.config,m,o,w,p,k.signal);let F=O;if(r&&O.cases&&Object.keys(O.cases).length>0&&(F=await pp(O,w,p,k.signal)),p())return;const D=I.id!==void 0&&d.existingRoutedByConfigId?.[I.id]||{},{entries:M,failures:H}=d.autorouteUnrouted?await hp(F.pcbs??{},D,P,S,p):{entries:D,failures:[]};if(p())return;_.file("config.yaml",I.config);const J=_.folder("outputs");if(J){Ai(J,I.config,pi(F,M).results??F,o,r);for(const{routedName:te,message:ne}of H)J.folder("pcbs")?.file(`${te}.error.txt`,`Autorouting failed: ${ne}`)}t&&t.length>0&&qn(_,t),A++}catch(O){if(p())return;z++;const F=no(O);oe(`Failed to compile config ${I.name}: ${F}`,!1,"bulk_download",O instanceof Ge?O.code:void 0),_.file("config.yaml",I.config),_.file("error.txt",`Compilation failed: ${F}`)}finally{j.delete(I.name),N++,p()||a(N,e.length,Array.from(j).join(", "))}};try{const I=[...b],v=[],_=async()=>{if(p()||I.length===0)return;const O=I.shift();await U(O),await _()};for(let O=0;O<Math.min(E,I.length);O++)v.push(_());if(await Promise.all(v),p()){w.forEach(O=>O.terminate()),w.clear();return}return a(e.length,e.length,"Creating ZIP..."),await Yn(h,"ergogen-export-all"),{succeededCount:A,failedCount:z}}finally{g(),d.signal?.removeEventListener("abort",g),w.forEach(I=>I.terminate()),w.clear()}},mp=({isOpen:e,configs:t,injections:o,debug:r=!1,stlPreview:s,onClose:a,autorouting:c=!1,isPreview:d=!1,activeConfigId:h,routedPcbs:l,autoroutingSettings:p,"data-testid":m})=>{const[b,w]=u.useState(new Set),[k,g]=u.useState(!0),[P,C]=u.useState(!1),[L,S]=u.useState(!1),[j,N]=u.useState(0),[A,z]=u.useState(""),E=u.useRef(!1),U=u.useRef(null),I=u.useRef(t);if(I.current=t,u.useEffect(()=>(e&&(w(new Set(I.current.map(M=>M.id))),S(!1),N(0),z(""),E.current=!1),()=>{E.current=!0,U.current?.abort()}),[e]),!e)return null;const v=M=>{w(M?new Set(t.map(H=>H.id)):new Set)},_=(M,H)=>{const J=new Set(b);H?J.add(M):J.delete(M),w(J)},O=async()=>{if(b.size===0)return;S(!0),N(0),z(""),E.current=!1;const M=new AbortController;U.current=M;const H=t.filter(J=>b.has(J.id));B("bulk_download_started",{selected_configs_count:b.size,only_configs:k});try{const J=c&&!k&&!d?await wi(H.map(({id:ne})=>ne)):void 0;if(M.signal.aborted)return;J&&h&&b.has(h)&&l&&(J[h]={...J[h],...l});const te=await gp(H,o,r,s,k,(ne,V,T)=>{M.signal.aborted||(N(ne),z(T))},()=>E.current,{existingRoutedByConfigId:J,autorouteUnrouted:c&&P,settings:p,signal:M.signal});M.signal.aborted||(te&&te.succeededCount===0&&te.failedCount>0?B("bulk_download_failed",{selected_configs_count:b.size,failed_configs_count:te.failedCount,only_configs:k,failure_reason:"all_configs_failed"}):te&&te.failedCount>0?B("bulk_download_partial",{selected_configs_count:b.size,failed_configs_count:te.failedCount,only_configs:k}):B("bulk_download_completed",{selected_configs_count:b.size,only_configs:k}))}catch(J){M.signal.aborted||(oe(J instanceof Error?J:String(J),!1,"bulk_download","BULK_DOWNLOAD_FAILED"),B("bulk_download_failed",{selected_configs_count:b.size,only_configs:k,failure_reason:"export_threw",...J instanceof Ge?{error_code:J.code}:{}}))}finally{M.signal.aborted||a()}},F=()=>{L&&!E.current&&B("bulk_download_cancelled",{selected_configs_count:b.size,completed_configs_count:j,only_configs:k}),E.current=!0,U.current?.abort(),a()},D=b.size>0?j/b.size*100:0;return n.jsx(bp,{"data-testid":m,children:n.jsxs(xp,{"data-testid":m&&`${m}-box`,children:[n.jsx(wp,{children:"Download Configurations"}),L?n.jsxs(n.Fragment,{children:[n.jsxs(Sp,{children:[n.jsx(Ep,{children:n.jsx(Rp,{style:{width:`${D}%`}})}),n.jsxs(Ip,{children:[n.jsx(Lp,{children:A?A.includes(", ")?n.jsxs("div",{children:["Generating:",n.jsx(Pp,{children:A.split(", ").map(M=>n.jsx("li",{children:M},M))})]}):n.jsxs(Is,{children:["Generating ",A]}):n.jsx(Is,{children:"Preparing..."})}),n.jsxs(Ap,{children:[j," / ",b.size]})]})]}),n.jsx(Rs,{children:n.jsx(Dp,{onClick:F,size:"medium",children:"Cancel"})})]}):n.jsxs(n.Fragment,{children:[n.jsx(kp,{children:t.map(M=>{const H=b.has(M.id);return n.jsx(_p,{children:n.jsxs(Fi,{htmlFor:`bulk-check-${M.id}`,children:[n.jsx(jp,{id:`bulk-check-${M.id}`,checked:H,onChange:J=>_(M.id,J.target.checked)}),n.jsx($p,{$checked:H}),n.jsx(vp,{children:M.name})]})},M.id)})}),n.jsxs(yp,{children:[n.jsx(_s,{onClick:()=>v(!0),children:"Select All"}),n.jsx(_s,{onClick:()=>v(!1),children:"Deselect All"})]}),n.jsxs(vs,{children:[n.jsx(js,{children:"Only download configs"}),n.jsxs($s,{$checked:k,htmlFor:"only-configs-switch",children:[n.jsx(Cs,{type:"checkbox",id:"only-configs-switch",checked:k,onChange:M=>g(M.target.checked)}),n.jsx(Ss,{$checked:k}),n.jsx(Es,{$checked:k})]})]}),c&&!k&&n.jsxs(vs,{children:[n.jsx(js,{id:"autoroute-pcbs-label",children:"Autoroute PCBs"}),n.jsxs($s,{$checked:P,htmlFor:"autoroute-pcbs-switch",children:[n.jsx(Cs,{type:"checkbox",role:"switch",id:"autoroute-pcbs-switch","aria-labelledby":"autoroute-pcbs-label",checked:P,onChange:M=>C(M.target.checked)}),n.jsx(Ss,{$checked:P}),n.jsx(Es,{$checked:P})]})]}),!k&&n.jsxs(Cp,{children:[n.jsx("span",{className:"material-symbols-outlined",children:"warning"}),n.jsxs("span",{children:["Warning: Exporting generated outputs for multiple configurations may take a long time depending on the number of selected configurations, their complexity, and CPU speed.",c&&P&&" Autorouting can take several minutes per board."]})]}),n.jsxs(Rs,{children:[n.jsx(Ti,{onClick:F,size:"medium",children:"Cancel"}),n.jsxs(xe,{onClick:O,disabled:b.size===0,size:"medium",children:["Download (",b.size,")"]})]})]})]})})},bp=f.div`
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
`,xp=f.div`
  background-color: ${i.colors.backgroundLight};
  border: 1px solid ${i.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,wp=f.h2`
  margin: 0 0 1rem 0;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.text};
`,yp=f.div`
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 1.5rem;
`,_s=f.button`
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
`,kp=f.div`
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
`,_p=f.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,vp=f.span`
  color: ${i.colors.text};
  font-size: 13px;
  user-select: none;
`,Fi=f.label`
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  width: 100%;
  padding: 4px 0;
`,jp=f.input.attrs({type:"checkbox"})`
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;
`,$p=f.div`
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

  ${Fi}:hover & {
    border-color: ${i.colors.accent};
  }
`,vs=f.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  margin-bottom: 1rem;
`,js=f.span`
  color: ${i.colors.text};
  font-size: ${i.fontSizes.base};
  user-select: none;
`,$s=f.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: pointer;
`,Cs=f.input`
  opacity: 0;
  width: 0;
  height: 0;
`,Ss=f.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?i.colors.accent:i.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,Es=f.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?"18px":"2px"};
  width: 16px;
  height: 16px;
  background-color: ${i.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,Cp=f.div`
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
`,Rs=f.div`
  display: flex;
  gap: 0.75rem;
  justify-content: flex-end;
  margin-top: auto;
`,Sp=f.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 1.5rem;
`,Ep=f.div`
  background-color: ${i.colors.border};
  height: 8px;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 8px;
  width: 100%;
`,Rp=f.div`
  background-color: ${i.colors.accent};
  height: 100%;
  transition: width 0.15s ease-out;
`,Ip=f.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
`,Lp=f.div`
  color: ${i.colors.text};
  max-width: 80%;
`,Is=f.span`
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Pp=f.ul`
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
`,Ap=f.span`
  color: ${i.colors.textDark};
  font-weight: ${i.fontWeights.semiBold};
`,Ti=f(xe)`
  background-color: ${i.colors.backgroundLighter};
  color: ${i.colors.textDark};

  &:hover {
    background-color: ${i.colors.buttonHover};
  }
`,Dp=f(Ti)`
  width: 100%;
`;function Np(){return!!(window.location.hostname==="localhost"||window.location.hostname==="[::1]"||window.location.hostname.match(/^127(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}$/))}function zp(e,t,o){e.addEventListener("statechange",()=>{e.state==="installed"&&(navigator.serviceWorker.controller?(console.log("[SW] New content is available. Will be used when all existing tabs are closed or you reload."),o?.onUpdate?.(t)):(console.log("[SW] Content is cached for offline use."),o?.onSuccess?.(t)))})}async function Ui(e,t){try{const o=await navigator.serviceWorker.register(e);let r=null;const s=a=>{a===null||a===r||(r=a,zp(a,o,t))};o.addEventListener("updatefound",()=>s(o.installing)),o.waiting&&navigator.serviceWorker.controller?t?.onUpdate?.(o):s(o.installing)}catch(o){oe(o instanceof Error?o:String(o),!1,"service_worker","SERVICE_WORKER_FAILED")}}async function Op(e,t){try{const o=await fetch(e,{headers:{"Service-Worker":"script"}}),r=o.headers.get("content-type");o.status===404||r!==null&&r.indexOf("javascript")===-1?(await(await navigator.serviceWorker.ready).unregister(),window.location.reload()):await Ui(e,t)}catch{console.log("[SW] No internet connection found. App is running in offline mode.")}}function Mp(e){if(!("serviceWorker"in navigator)||new URL("/",window.location.href).origin!==window.location.origin)return;const o=()=>{const r="/service-worker.js";Np()?(Op(r,e),navigator.serviceWorker.ready.then(()=>{console.log("[SW] This web app is being served cache-first by a service worker. See https://cra.link/PWA for more details.")})):Ui(r,e)};document.readyState==="complete"?o():window.addEventListener("load",o,{once:!0})}const Wp=({report:e,onAccept:t,onCancel:o,"data-testid":r})=>n.jsx(Fp,{"data-testid":r,children:n.jsxs(Tp,{"data-testid":r&&`${r}-box`,children:[n.jsx(Up,{children:"Version Compatibility Warning"}),n.jsx(Bp,{children:"The shared link was created under a different environment. You may experience compatibility issues."}),n.jsxs(Gp,{children:[e.guiWarning&&n.jsxs(zn,{"data-testid":r&&`${r}-gui-warning`,children:[n.jsxs(On,{children:["GUI Version Mismatch",n.jsx(Mn,{"data-testid":"gui-mismatch-badge",children:"Mismatch"})]}),n.jsxs(Wn,{children:["The shared link was created with a newer version of the GUI (",n.jsxs("strong",{children:["v",e.guiWarning.shared]}),") than your current version (",n.jsxs("strong",{children:["v",e.guiWarning.current]}),"). Some interface options or features may not function as expected."]})]}),e.ergogenWarning&&n.jsxs(zn,{"data-testid":r&&`${r}-ergogen-warning`,children:[n.jsxs(On,{children:["Ergogen Version Mismatch",n.jsx(Mn,{"data-testid":"ergogen-mismatch-badge",children:"Mismatch"})]}),n.jsxs(Wn,{children:["The shared link was created with a newer version of Ergogen (",n.jsx("strong",{children:e.ergogenWarning.shared}),") than your current version (",n.jsx("strong",{children:e.ergogenWarning.current}),"). Some features or syntax might not be supported."]})]}),e.customErgogenWarning&&n.jsxs(zn,{"data-testid":r&&`${r}-custom-ergogen-warning`,children:[n.jsxs(On,{children:["Custom Ergogen Version Used",n.jsx(Mn,{"data-testid":"custom-version-badge",children:"Custom"})]}),n.jsxs(Wn,{children:["The shared link was created using a custom version of Ergogen:"," ",n.jsx("strong",{children:e.customErgogenWarning.shared}),".",n.jsx("br",{}),"You can investigate the repository used here:",n.jsx("br",{}),n.jsx(Kp,{href:e.customErgogenWarning.url,target:"_blank",rel:"noopener noreferrer","data-testid":r&&`${r}-custom-repo-link`,children:e.customErgogenWarning.label})]})]})]}),n.jsxs(Vp,{children:[n.jsx(Jp,{onClick:o,size:"medium","data-testid":r&&`${r}-cancel`,"aria-label":"Cancel configuration loading",children:"Cancel"}),n.jsx(Hp,{onClick:t,size:"medium","data-testid":r&&`${r}-accept`,"aria-label":"Accept and load configuration",children:"Accept and Load"})]})]})}),Fp=f.div`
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
`,Tp=f.div`
  background-color: ${i.colors.backgroundLight};
  border: 1px solid ${i.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 550px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,Up=f.h2`
  margin: 0 0 0.5rem 0;
  font-size: ${i.fontSizes.h3};
  color: ${i.colors.error};
`,Bp=f.p`
  margin: 0 0 1.5rem 0;
  font-size: ${i.fontSizes.base};
  color: ${i.colors.textDarker};
  line-height: 1.4;
`,Gp=f.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
`,zn=f.div`
  background-color: ${i.colors.backgroundLighter};
  border-left: 4px solid ${i.colors.warningDark};
  padding: 1rem;
  border-radius: 4px;
`,On=f.div`
  font-size: ${i.fontSizes.base};
  font-weight: ${i.fontWeights.bold};
  color: ${i.colors.warningDark};
  margin-bottom: 0.25rem;
`,Mn=f.span`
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
`,Wn=f.div`
  font-size: ${i.fontSizes.bodySmall};
  color: ${i.colors.textDark};
  line-height: 1.5;

  strong {
    color: ${i.colors.text};
  }
`,Kp=f.a`
  display: inline-block;
  margin-top: 0.5rem;
  color: ${i.colors.accent};
  text-decoration: underline;
  word-break: break-all;

  &:hover {
    color: ${i.colors.accentSecondary};
  }
`,Vp=f.div`
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
`,Hp=f(xe)`
  background-color: ${i.colors.accent};
  color: ${i.colors.white};

  &:hover {
    background-color: ${i.colors.accentDark};
  }
`,Jp=f(xe)`
  background-color: ${i.colors.backgroundLighter};
  color: ${i.colors.textDark};

  &:hover {
    background-color: ${i.colors.buttonHover};
  }
`;let _t=null,Ls=!1;const Bi=e=>oe(e,!1,"share_link","SHARE_LINK_INVALID"),qp=()=>{Ls||(_t=Ri(),Ls=!0,_t&&!_t.success&&Bi(_t.message));const e=_t,t=[];let o=null;const r=e?.success?e.config:null,[s,a]=u.useState(null);return u.useEffect(()=>{a(r)},[r]),e&&(e.success||(o=e.message),window.history.replaceState(null,"",window.location.pathname+window.location.search)),n.jsx(Fc,{initialInjectionInput:t,hashError:o,children:n.jsx(Zp,{hasInitialSharedConfig:r!==null,pendingSharedConfig:s})})};function Yp(){const[e,t]=u.useState(null),o=u.useRef(!1),r=new URLSearchParams(window.location.search).has("force_update");if(u.useEffect(()=>{Mp({onUpdate:s=>{t(s)}})},[]),r)return()=>{console.log("[SW] Force-update triggered via ?force_update URL parameter."),window.location.reload()};if(e)return()=>{if(o.current)return;o.current=!0;let s;if("serviceWorker"in navigator){let c=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{c||(c=!0,s&&clearTimeout(s),window.location.reload())})}const a=e.waiting;a?(a.postMessage({type:"SKIP_WAITING"}),s=setTimeout(()=>{window.location.reload()},1e3)):window.location.reload()}}function Xp(){const[e,t]=u.useState(null),[o,r]=u.useState(!1),s=u.useRef(!1),[a,c]=u.useState(!1),d=new URLSearchParams(window.location.search).has("force_install");return u.useEffect(()=>{(()=>{const w=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(display-mode: standalone)").matches,k=window.navigator.standalone===!0;c(w||k)})();const m=w=>{w.preventDefault(),t(w),console.log("[PWA] beforeinstallprompt event fired and captured.")},b=()=>{console.log("[PWA] appinstalled event fired."),c(!0),s.current=!1,r(!1)};return window.addEventListener("beforeinstallprompt",m),window.addEventListener("appinstalled",b),()=>{window.removeEventListener("beforeinstallprompt",m),window.removeEventListener("appinstalled",b)}},[]),{onInstall:()=>{if(!s.current)if(B("pwa_install_click"),s.current=!0,r(!0),e){const p=e;Promise.resolve().then(()=>p.prompt()).then(()=>p.userChoice).then(m=>{m.outcome==="accepted"?(console.log("[PWA] User accepted the install prompt"),B("pwa_install_accepted"),c(!0)):(console.log("[PWA] User dismissed the install prompt"),B("pwa_install_dismissed"))}).catch(()=>{}).finally(()=>{s.current=!1,r(!1),t(null)})}else console.log("[PWA] Install prompt triggered (deferredPrompt is not available on this device/browser)"),alert('PWA installation is not supported by this browser or is restricted on this device. If you are on iOS/iPadOS, please open this site in Safari and select "Add to Home Screen" from the Share menu.'),s.current=!1,r(!1)},isAvailable:!!e||d,isInstalled:a,isInstalling:o}}const Zp=({hasInitialSharedConfig:e,pendingSharedConfig:t})=>{const o=Pe(),r=o?.configInput,s=Ms(),a=Yp(),c=Xp(),d=u.useRef(0);d.current=o?.configs?.length||0,u.useEffect(()=>{B("page_view",{page_path:s.pathname,stored_configs_count:d.current})},[s.pathname]);const h=u.useRef(!1),[l,p]=u.useState(e),{currentConflict:m,processInjectionsWithConflictResolution:b,handleConflictResolution:w,handleConflictCancel:k}=rn({setInjectionInput:A=>o?.setInjectionInput(A),setConfigInput:A=>o?.loadPreview(A),generateNow:async(A,z,E)=>{o&&await o.generateNow(A,z,E)},getCurrentInjections:()=>o?.injectionInput||[],onComplete:async(A,z)=>{localStorage.setItem("ergogen:injection",JSON.stringify(z))},setError:A=>o?.setError(A)}),[g,P]=u.useState(null),C=(A,z)=>{const E=nn.version,U=ro("github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935");let I=!0,v,_,O;if(A){const F=st(E),D=st(A);F&&D&&!Fn(F,D)&&(I=!1,v={current:E,shared:A})}if(z){if(ma(z)&&z!==U){I=!1;const M=oo(z);O={shared:z,url:M.url,label:M.label}}const F=vr(U)||Lt(),D=vr(z);if(D){const M=st(F),H=st(D);M&&H&&!Fn(M,H)&&(I=!1,_={current:F,shared:D})}}return{isCompatible:I,guiWarning:v,ergogenWarning:_,customErgogenWarning:O}},L=u.useCallback((A,z)=>{o&&(z!==void 0&&z.length>0?b(z,A).catch(E=>{oe(E instanceof Error?E:String(E),!1,"share_link"),o.setError(`Failed to process injections: ${E instanceof Error?E.message:"Unknown error"}`)}):(o.loadPreview(A),o.generateNow(A,o.injectionInput,{pointsonly:!1})))},[o,b]),S=()=>{g&&(B("shared_config_accepted",{has_injections:!!(g.injections&&g.injections.length>0),injections_count:g.injections?.length||0}),L(g.config,g.injections),P(null))},j=()=>{g&&B("shared_config_declined",{has_injections:!!(g.injections&&g.injections.length>0),injections_count:g.injections?.length||0}),P(null)};u.useEffect(()=>{if(!o||!t||h.current)return;h.current=!0,p(!1);const A=C(t.guiVersion,t.ergogenVersion);A.isCompatible?L(t.config,t.injections):P({config:t.config,injections:t.injections,report:A})},[o,t,L]),u.useEffect(()=>{if(!o)return;const A=()=>{const z=Ri();if(z)if(z.success){const E=z.config,U=C(E.guiVersion,E.ergogenVersion);U.isCompatible?L(E.config,E.injections):P({config:E.config,injections:E.injections,report:U}),window.history.replaceState(null,"",window.location.pathname+window.location.search)}else Bi(z.message),o.setError(z.message),window.history.replaceState(null,"",window.location.pathname+window.location.search)};return window.addEventListener("hashchange",A),()=>{window.removeEventListener("hashchange",A)}},[o,L]);const N=l||g!==null||m!==null;return n.jsxs(n.Fragment,{children:[g&&n.jsx(Wp,{report:g.report,onAccept:S,onCancel:j,"data-testid":"share-compatibility-dialog"}),m&&n.jsx(en,{injectionName:m.name,injectionType:m.type,onResolve:w,onCancel:k,"data-testid":"conflict-dialog"}),o?.isBulkDownloadOpen&&n.jsx(mp,{isOpen:o.isBulkDownloadOpen,configs:o.configs,injections:o.injectionInput,debug:o.debug,stlPreview:o.stlPreview,autorouting:o.autorouting,isPreview:o.isPreview,activeConfigId:o.activeConfigId??void 0,routedPcbs:o.routedPcbs,autoroutingSettings:o.autoroutingSettings,onClose:()=>o.setIsBulkDownloadOpen(!1),"data-testid":"bulk-download-dialog"}),n.jsx(xf,{onUpdate:a}),n.jsx(Cf,{visible:o?.isGenerating??!1,"data-testid":"loading-bar"}),n.jsx(Rf,{}),n.jsx(Of,{isOpen:o?.showSideNav??!1,onClose:()=>o?.setShowSideNav(!1),"data-testid":"side-navigation"}),n.jsx(Qp,{children:n.jsxs(ia,{children:[n.jsx(bn,{path:"/",element:r?n.jsx(ou,{pwaState:c}):N?null:n.jsx(_r,{to:{pathname:"/new",search:s.search},replace:!0})}),n.jsx(bn,{path:"/new",element:n.jsx(Yu,{})}),n.jsx(bn,{path:"*",element:n.jsx(_r,{to:"/",replace:!0})})]})}),o?.currentConflict&&n.jsx(en,{injectionName:o.currentConflict.name,injectionType:o.currentConflict.type,onResolve:o.handleConflictResolution,onCancel:o.handleConflictCancel,"data-testid":"conflict-resolution-dialog"})]})},Qp=f.div`
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  overflow: auto;
`;let Ps=!1;const eh=e=>{Ps||(e.editor.defineTheme("ergogen-theme",{base:"vs-dark",inherit:!0,rules:[],colors:{"editor.background":i.colors.backgroundLight}}),Ps=!0)};Hs();const th=f.div`
  display: flex;
  flex-direction: column;
  color: ${i.colors.text};
  height: 100%;
  width: 100%;
  font-family: ${i.fonts.body};
`,nh=aa`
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
`;Fs.config({paths:{vs:"/monaco/vs"}});Fs.init().then(e=>{eh(e);const t=document.getElementById("root");ca.createRoot(t).render(n.jsx(Os.StrictMode,{children:n.jsx(la,{basename:("/".startsWith("."),"/"),children:n.jsxs(th,{children:[n.jsx(nh,{}),n.jsx(qp,{})]})})}))});export{oe as a,i as t};
