const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/PcbPreview-BLL2-uMb.js","assets/rolldown-runtime-9C0vUP4u.js","assets/vendor-CRABW6i1.js","assets/StlPreview-XriGndgn.js","assets/three-DUmPP43S.js"])))=>i.map(i=>d[i]);
import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{A as a,B as t,C as c,D as i,E as n,F as o,I as s,L as r,M as l,N as u,O as d,P as f,R as p,S as m,T as h,_ as g,b as _,f as v,g as y,h as b,j as x,k as S,m as C,p as w,v as T,w as E,x as D,y as O}from"./vendor-CRABW6i1.js";import{t as k}from"./js-yaml-CSDpS7SG.js";import{t as ee}from"./jszip-CoA1kNXB.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var A=e(t()),te=e(r()),ne=e(_()),re=()=>{if(typeof window>`u`||!(`Worker`in window))return null;try{return new Worker(new URL(`/assets/ergogen.worker-DGtEIPhx.js`,``+import.meta.url),{type:`module`})}catch(e){return console.error(`Failed to create worker:`,e),null}},ie=()=>{if(typeof window>`u`||!(`Worker`in window))return null;try{return new Worker(new URL(`/assets/jscad.worker-DTuD2fYP.js`,``+import.meta.url),{type:`module`})}catch(e){return console.error(`Failed to create JSCAD worker:`,e),null}},ae=()=>{if(typeof window>`u`||!(`Worker`in window))return null;try{return new Worker(new URL(`/assets/autorouter.worker-cV_-ctYi.js`,``+import.meta.url),{type:`module`})}catch{return null}},oe={GENERATION_WORKER_FAILED:{kind:`app`,message:`The generation worker failed to load or threw an uncaught error.`,fix:`Reload the page. If the error comes back, report it with this console output.`},STL_WORKER_FAILED:{kind:`app`,message:`The STL conversion worker failed to load or threw an uncaught error.`,fix:`Reload the page. If the error comes back, turn off STL Preview in the settings and report the error with this console output.`},STL_CONVERSION_FAILED:{kind:`app`,message:`The STL conversion worker could not convert a case.`,fix:`Check that the case has a closed outline and an extrusion. If it does, report the error with this console output.`},STL_PREVIEW_FAILED:{kind:`app`,message:`The 3D preview of a case failed to render.`,fix:`Check that the browser has WebGL turned on. If the error comes back, turn off STL Preview in the settings and report the error with this console output.`},GENERATION_WORKER_TIMEOUT:{kind:`app`,message:`The generation worker did not finish in time.`,fix:`Generate the configuration alone in the editor. If it finishes there, download fewer configurations at once.`},CONFIG_INVALID:{kind:`config`,message:`Ergogen could not generate the configuration.`,fix:`Correct the configuration as the error under the editor says, then generate again.`},INJECTION_INVALID:{kind:`config`,message:`A custom footprint or template could not be loaded.`,fix:`Correct or delete the custom footprint or template that the error names, then generate again.`},SHARE_LINK_INVALID:{kind:`config`,message:`The app could not read the configuration in a share link.`,fix:`Copy the whole link again, or ask its sender for a new one.`},SHARE_LINK_COPY_FAILED:{kind:`app`,message:`The browser did not let the app copy a share link.`,fix:`Select the link in the dialog and copy it by hand, or allow clipboard access for this site.`},REPOSITORY_LOAD_FAILED:{kind:`config`,message:`The app could not load a configuration from a repository.`,fix:`Check the address of the repository, that it is public, and that it holds an Ergogen configuration, then load it again.`},LOCAL_FILE_LOAD_FAILED:{kind:`config`,message:`The app could not load a configuration from a local file.`,fix:`Choose a YAML or JSON file, or a ZIP or EKB archive that holds a configuration, then load it again.`},AUTOROUTING_BOARD_INVALID:{kind:`config`,message:`The autorouter could not read a PCB or its extra rules.`,fix:`Set the template of the PCB to kicad8, and correct the extra rules in the settings as the message beside the PCB says.`},AUTOROUTING_FAILED:{kind:`app`,message:`The autorouter stopped before it routed a PCB.`,fix:`Reload the page and route the PCB again, with a longer time limit in the settings if it ran out of time. If the error comes back, report it with this console output.`},BULK_DOWNLOAD_FAILED:{kind:`app`,message:`The app could not create the archive of the configurations.`,fix:`Download fewer configurations at once. If the error comes back, report it with this console output.`},CONFIG_STORAGE_FAILED:{kind:`app`,message:`The app could not read or write the configurations in the browser storage.`,fix:`Allow this site to store data, and free space if the storage is full. Do not clear the data of this site, because that deletes the configurations.`},SERVICE_WORKER_FAILED:{kind:`app`,message:`The browser did not register the service worker, so the app does not work offline.`,fix:`Allow this site to store data, then reload the page. Private windows can block service workers.`},UNCLASSIFIED:{kind:`app`,message:`The app caught an error that has no diagnostic code.`,fix:`Report the error with this console output, so that a maintainer can give it a code.`}},j=class extends Error{code;constructor(e,t){super(oe[e].message,t),this.name=`DiagnosticError`,this.code=e}},M=e=>e instanceof j&&e.cause!==void 0?M(e.cause):e instanceof Error?e.message:String(e),se=`https://github.com/ceoloide/ergogen-gui/blob/main/docs/diagnostics.md`,ce=`.agents/skills/ergogen-gui-diagnostics/SKILL.md`,le=(e,t,n)=>{let r=oe[e],i=e.toLowerCase();return[`${e}: ${r.message}`,...n===r.message?[]:[`Error: ${n}`],`Location: ${t}`,`Fix: ${r.fix}`,`Docs: ${se}#${i}`,`Agents: ${ce}#${i}`].join(`
`)},N=`0.23.3`,P=e=>{let t=`v${b.version}`,n=b.version,r=typeof b.repository==`string`?b.repository:typeof b.repository==`object`&&b.repository!==null&&`url`in b.repository?b.repository.url:`https://github.com/ergogen/ergogen`,i=r.startsWith(`github:`)?r.replace(`github:`,`https://github.com/`):r.replace(/^git\+/,``).replace(/\.git$/,``);if(!e)return{label:t,url:i,displayText:n,isCustom:!1,isHash:!1,isTag:!1};if(e.includes(`@`)){let t=e.split(`@`),n=t[1]||e;return{label:e,url:e.startsWith(`ergogen@`)?`${i}/releases/tag/v${n}`:`https://www.npmjs.com/package/${t[0]}`,displayText:n,isCustom:!0,isHash:!1,isTag:!0}}let a=e.startsWith(`github:`)?e.slice(7):e,[o,s]=a.split(`#`),c=o===`ergogen/ergogen`,l=`https://github.com/${o}`;if(c){if(!s)return{label:`latest`,url:l,displayText:n,isCustom:!1,isHash:!1,isTag:!1};if(/^v\d+\.\d+\.\d+$/.test(s))return{label:s,url:`${l}/releases/tag/${s}`,displayText:s.slice(1),isCustom:!1,isHash:!1,isTag:!0};let e=s.length===40&&/^[0-9a-fA-F]{40}$/.test(s),r=e?t:s;return{label:s,url:e?`${l}/commit/${s}`:`${l}/tree/${s}`,displayText:r,isCustom:!0,isHash:e,isTag:!e}}if(!s)return{label:a,url:l,displayText:n,isCustom:!0,isHash:!1,isTag:!1};let u=s.length===40&&/^[0-9a-fA-F]{40}$/.test(s),d=u?t:s;return{label:a,url:u?`${l}/commit/${s}`:`${l}/tree/${s}`,displayText:d,isCustom:!0,isHash:u,isTag:!u}},ue=e=>{if(!e||e===`undefined`||e===`null`)return`github:ergogen/ergogen#v${b.version}`;if(e.includes(`@`)){let t=e.split(`@`),n=t[1]||e,r=t[0];return`github:${r===`ergogen`?`ergogen/ergogen`:r}#v${n}`}let[t,n]=(e.startsWith(`github:`)?e.slice(7):e).split(`#`);return n?`github:${t}#${n}`:`github:${t}#v${b.version}`},de=e=>{let t=e.replace(/^v/,``).match(/^(\d+)\.(\d+)\.(\d+)/);return t?[Number(t[1]),Number(t[2]),Number(t[3])]:null},F=(e,t)=>{let[n,r,i]=e,[a,o,s]=t;return n===a?r===o?i>=s:r>o:n>a},fe=e=>e.match(/(?:^|#|@|v)(\d+\.\d+\.\d+)/)?.[1]??null,pe=e=>{let[t]=(e.startsWith(`github:`)?e.slice(7):e).split(`#`);return!e.startsWith(`github:`)&&!e.includes(`/`)?!1:t!==`ergogen/ergogen`},me=()=>{if(typeof window>`u`)return!1;let e=window.navigator;return typeof window.matchMedia==`function`&&window.matchMedia(`(display-mode: standalone)`).matches||e.standalone===!0},he=e=>{if(typeof window>`u`)return!0;if(window.__FORCE_ANALYTICS__===!0||e&&e.startsWith(`G-TEST`))return!1;let t=window.location.hostname;return!!(t===`localhost`||t===`127.0.0.1`||t===`[::1]`||t.endsWith(`.localhost`))},ge=()=>{if(typeof document>`u`||!document.cookie)return;let e=document.cookie.split(`;`);for(let t of e){let e=t.indexOf(`=`),n=(e>-1?t.substring(0,e):t).trim();if(n.startsWith(`_ga`)){document.cookie=`${n}=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`;let e=window.location.hostname.split(`.`);for(;e.length>0;){let t=e.join(`.`);document.cookie=`${n}=; Path=/; Domain=.${t}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,document.cookie=`${n}=; Path=/; Domain=${t}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,e.shift()}}}},_e=()=>{if(typeof indexedDB<`u`)try{indexedDB.deleteDatabase(`workbox-background-sync`)}catch{}},et=()=>{if(typeof window<`u`&&window.location)return`${window.location.origin&&window.location.origin!==`null`?window.location.origin:`${window.location.protocol||`https:`}//${window.location.hostname||`localhost`}`}${window.location.pathname||`/`}`},tt=()=>{if(typeof document>`u`||!document.referrer)return{};let e;try{e=new URL(document.referrer)}catch{return{}}return{page_referrer:e.origin===window.location.origin?`${e.origin}${e.pathname}`:document.referrer}},nt=`ergogen:consent:sendUsageMetrics`,rt=`ergogen:config:sendUsageMetrics`,it=`ergogen:settings`,I,at=e=>{let t=localStorage.getItem(e);if(t!==null)try{let e=JSON.parse(t);return typeof e==`boolean`?e:void 0}catch{}},ot=()=>{let e=localStorage.getItem(it);if(e!==null)try{let t=JSON.parse(e);return t&&typeof t==`object`&&typeof t.sendUsageMetrics==`boolean`?t.sendUsageMetrics:void 0}catch{}},st=()=>{if(typeof window>`u`)return!1;if(I!==void 0)return I;try{let e=at(nt);if(e!==void 0)return e;if(at(rt)===!1||ot()===!1)return!1}catch{return!1}return!me()},ct=e=>{try{localStorage.setItem(nt,JSON.stringify(e)),I=void 0}catch{I=e}},lt=!1,ut=()=>{if(typeof window>`u`)return;let e=st(),t=`G-46F2L343EK`,n=he(t),r=document.getElementById(`gtag-script`);if(r||(lt=!1),e&&!n){delete window[`ga-disable-`+t];let e=window,n={send_page_view:!1,allow_google_signals:!1,allow_ad_personalization_signals:!1},i=()=>e.gtag?.(`set`,{page_location:et(),...tt()});if(r)lt&&=(i(),e.gtag?.(`config`,t,{...n,...tt()}),!1);else{let r=document.createElement(`script`);r.async=!0,r.src=`https://www.googletagmanager.com/gtag/js?id=${t}`,r.id=`gtag-script`,document.head.appendChild(r);let a=e.dataLayer||[];e.dataLayer=a,e.gtag=function(){a.push(arguments)},e.gtag(`js`,new Date),i(),e.gtag(`config`,t,{...n,...tt()}),lt=!1}nn()}else window[`ga-disable-`+t]=!0,r&&(lt=!0),ge(),_e(),rn()},dt=new Set([`yaml`,`yml`,`json`,`zip`,`ekb`]),ft=e=>{let t=e.lastIndexOf(`.`),n=t>=0?e.slice(t+1).toLowerCase():``;return dt.has(n)?n:`other`},pt=new Set([`footprint`,`outline`,`template`]),L=e=>pt.has(e)?e:`other`,mt=100,ht=/^at\s|^[^\s@]*@\S+:\d+:\d+$/,gt=e=>{if(!e.stack)return;let t=String(e),n=(e.stack.startsWith(t)?e.stack.slice(t.length):e.stack).split(`
`).map(e=>e.trim()).filter(e=>ht.test(e));return n.length>0?n.join(` `).slice(0,mt):void 0},R=(e,t)=>{if(st()&&!he(`G-46F2L343EK`)&&window.gtag){let n={page_location:et(),...tt()};window.gtag(`set`,n),window.gtag(`event`,e,{...n,gui_version:N,ergogen_version:ue(`github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935`),is_pwa:me(),...t})}},z=(e,t,n,r=`UNCLASSIFIED`)=>{let i=e instanceof j?e.code:r;console.error(le(i,n,M(e))),R(`exception`,{description:`[${n}] ${i}`,fatal:t,error_stack:e instanceof Error?gt(e):void 0,error_code:i,error_kind:oe[i].kind,error_location:n})},_t=!1,en=e=>{z(e.error||e.message,!1,`unhandled_error`)},tn=e=>{z(e.reason||`Unhandled Promise Rejection`,!1,`unhandled_rejection`)},nn=()=>{typeof window<`u`&&(_t||=(window.addEventListener(`error`,en),window.addEventListener(`unhandledrejection`,tn),!0))},rn=()=>{typeof window<`u`&&(_t&&=(window.removeEventListener(`error`,en),window.removeEventListener(`unhandledrejection`,tn),!1))},B=(e,t)=>n=>{z(n instanceof Error?n:String(n),!1,`unhandled_rejection`),e?.(`${t}: ${M(n)}`)};function an(e,t){if(!e||typeof e!=`object`)return!1;for(let n of t)if(e[n]===!0)return!0;for(let n of Object.keys(e))if(an(e[n],t))return!0;return!1}var V=e=>Math.round((e+2**-52)*100)/100,on=e=>{if(!e||typeof e!=`object`)return;let t=e.meta;if(!t||typeof t!=`object`)return;let n=t.zone;if(n){if(typeof n==`object`&&n)return n.name;if(typeof n==`string`)return n}},sn=e=>typeof e==`number`||typeof e==`string`||typeof e==`object`&&!!e;function cn(e,t,n,r){let i=k.load(e)||{},a=k.load(t)||{},o=i.outlines||{},s=Object.keys(o),c=s.filter(e=>!e.startsWith(`_`)).length,l=s.length,u=Object.keys(i.pcbs||{}).length,d=Object.keys(i.cases||{}).length,f=an(i.pcbs,[`reversible`,`reverse`]),p=i.points||{},m=Object.keys(p.zones||{}).length,h=p.zones||{},g=Object.keys(h),_=sn(p.mirror),v=_||Object.values(h).some(e=>sn(e?.mirror)),y=g.filter(e=>{let t=h[e];return t&&typeof t==`object`&&(`columns`in t||`rows`in t)}),b=y.length,x=b>0,S=``,C=``,w=``,T=0,E=Object.keys(a);if(x){let e=[...y].sort(),t=[],n=[],r=[];for(let i of e){let e=h[i],o=Object.keys(e?.columns||{}),s=Object.keys(e?.rows||{}),c=_||sn(e?.mirror),l=E.filter(e=>{let t=a[e];if(on(t)!==i)return!1;if(t&&typeof t==`object`){let e=t.meta;if(e&&typeof e==`object`&&e.mirrored===!0)return!1}return!0}).length;c&&(l*=2),t.push(o.length),n.push(s.length),r.push(l),T+=l}S=t.join(`,`),C=n.join(`,`),w=r.join(`,`)}let D=E.map(e=>{let t=a[e],n=on(t);return{name:e,type:n&&y.includes(n)?`K`:`A`,x:V(t?.x??0),y:V(t?.y??0),r:V(t?.r??0)}});D.sort((e,t)=>e.x===t.x?e.y===t.y?e.r===t.r?e.name.localeCompare(t.name):e.r-t.r:e.y-t.y:e.x-t.x);let O=function(e){function t(e,t){return e>>>t|e<<32-t}let n=[],r=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,528734635,0x5be0cd19],i=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,961987163,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,310598401,607225278,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0xfc19dc6,604807628,770255983,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x6ca6351,338241895,666307205,773529912,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,275423344,430227734,506948616,659060556,883997877,958139571,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2],a=unescape(encodeURIComponent(e));for(let e=0;e<a.length;e++){let t=a.charCodeAt(e);n[e>>2]=(n[e>>2]??0)|t<<24-e%4*8}let o=a.length;n[o>>2]=(n[o>>2]??0)|128<<24-o%4*8;let s=(o+8>>6)+1;n[s*16-1]=o*8;for(let e=0;e<s;e++){let a=[];for(let t=0;t<16;t++)a[t]=n[e*16+t]||0;for(let e=16;e<64;e++){let n=a[e-2]??0,r=a[e-7]??0,i=a[e-15]??0,o=a[e-16]??0,s=t(i,7)^t(i,18)^i>>>3,c=t(n,17)^t(n,19)^n>>>10;a[e]=o+s+r+c|0}let o=r[0],s=r[1],c=r[2],l=r[3],u=r[4],d=r[5],f=r[6],p=r[7];for(let e=0;e<64;e++){let n=t(u,6)^t(u,11)^t(u,25),r=u&d^~u&f,m=p+n+r+(i[e]??0)+(a[e]??0)|0,h=(t(o,2)^t(o,13)^t(o,22))+(o&s^o&c^s&c)|0;p=f,f=d,d=u,u=l+m|0,l=c,c=s,s=o,o=m+h|0}r[0]=r[0]+o|0,r[1]=r[1]+s|0,r[2]=r[2]+c|0,r[3]=r[3]+l|0,r[4]=r[4]+u|0,r[5]=r[5]+d|0,r[6]=r[6]+f|0,r[7]=r[7]+p|0}let c=``;for(let e of r)c+=(e>>>24&255).toString(16).padStart(2,`0`),c+=(e>>>16&255).toString(16).padStart(2,`0`),c+=(e>>>8&255).toString(16).padStart(2,`0`),c+=(e&255).toString(16).padStart(2,`0`);return c}(D.map(e=>`${e.type}${e.x.toString()};${e.y.toString()};${e.r.toString()}`).join(`|`)).substring(0,12),ee=!v&&f?T*2:T;return{total_generation_time_ms:n,count_outlines:c,count_raw_outlines:l,count_pcbs:u,count_cases:d,is_reversible:f,is_mirrored:v,count_zones:m,matrix_zones:b,has_matrix:x,matrix_col_counts:S,matrix_row_counts:C,matrix_key_counts:w,matrix_keys:T,keyboard_keys:ee,config_id:O,previous_config_id:r}}var H=e=>Array.isArray(e)&&e.length===3&&typeof e[0]==`string`&&typeof e[1]==`string`&&typeof e[2]==`string`,ln=(e,t,n)=>!n||n.length===0?{hasConflict:!1}:n.some(n=>H(n)&&n[0]===e&&n[1]===t)?{hasConflict:!0,conflictingName:t}:{hasConflict:!1},un=(e,t)=>{if(!t||t.length===0)return[];let n=[];for(let r of e){if(!H(r))continue;let[e,i]=r,a=ln(e,i,t);a.hasConflict&&n.push({injection:r,conflict:a})}return n},dn=(e,t,n)=>{if(!n||n.length===0)return t;let r=new Set(n.filter(t=>H(t)&&t[0]===e).map(e=>e[1])),i=1,a=`${t}_${i}`;for(;r.has(a);)i++,a=`${t}_${i}`;return a},fn=(e,t,n)=>{let r=t?[...t]:[];for(let t of e){if(!H(t)){console.warn(`[mergeInjectionArraysWithResolution] Skipping invalid injection format:`,t);continue}let[e,i,a]=t;if(!ln(e,i,r).hasConflict)r.push([e,i,a]);else if(n!==`skip`){if(n===`overwrite`){let t=r.findIndex(t=>H(t)&&t[0]===e&&t[1]===i);t!==-1&&(r[t]=[e,i,a])}else if(n===`keep-both`){let t=dn(e,i,r);r.push([e,t,a])}}}return r},pn=e=>{let[t,n]=A.useState([]),r=t[0]??null,[i,a]=A.useState(null),[o,s]=A.useState(null),[c,l]=A.useState(null),u=A.useRef(!1),d=A.useCallback(async(t,r,i=null,o)=>{let c=o||e.getCurrentInjections();if(t.length===0){e.setInjectionInput(c),e.setConfigInput(r),await e.generateNow(r,c,{pointsonly:!1}),await e.onComplete?.(r,c);return}let u=t.filter(e=>H(e)?!0:(console.warn(`[useInjectionConflictResolution] Skipping invalid injection format:`,e),!1));if(u.length===0){e.setInjectionInput(c),e.setConfigInput(r),await e.generateNow(r,c,{pointsonly:!1}),await e.onComplete?.(r,c);return}let d=un(u,c);if(d.length>0&&!i){let t=d.flatMap(({injection:e,conflict:t})=>H(e)&&t.hasConflict?[{injection:e,conflict:t}]:[]);R(`conflict_encountered`,{conflict_count:d.length}),n(t),a(u),s(r),l(c),e.onConflictPause?.();return}let f=fn(u,c,i||`skip`);e.setInjectionInput(f),e.setConfigInput(r),await e.generateNow(r,f,{pointsonly:!1}),await e.onComplete?.(r,f)},[e]),f=A.useCallback(async(r,d)=>{let f=t[0];if(!u.current&&i&&o!==null&&f){if(d){u.current=!0;let d=o,f=c||e.getCurrentInjections(),p=i,m=t.length;n([]),a(null),s(null),l(null),R(`conflict_resolved`,{strategy:r,apply_to_all:!0,remaining_count:m});try{let t=fn(p,f,r);e.setInjectionInput(t),e.setConfigInput(d),await e.generateNow(d,t,{pointsonly:!1}),await e.onComplete?.(d,t)}finally{u.current=!1}}else{R(`conflict_resolved`,{strategy:r,apply_to_all:!1,remaining_count:t.length});let[d,p]=f.injection,m=f.injection,h=t.slice(1);n(h);let g=[...c||e.getCurrentInjections()],_=[...i||[]];if(r===`overwrite`)g=g.filter(e=>e[0]!==d||e[1]!==p);else if(r===`skip`)_=_.filter(e=>e[0]!==d||e[1]!==p||e[2]!==m[2]);else if(r===`keep-both`){let e=[d,dn(d,p,g),m[2]];g=[...g,e],_=_.filter(e=>e[0]!==d||e[1]!==p||e[2]!==m[2])}if(h.length===0){u.current=!0;let t=o;a(null),s(null),l(null);try{let n=fn(_,g,`skip`);e.setInjectionInput(n),e.setConfigInput(t),await e.generateNow(t,n,{pointsonly:!1}),await e.onComplete?.(t,n)}finally{u.current=!1}}else l(g),a(_)}}},[i,o,c,t,e]),p=A.useCallback(()=>{n([]),a(null),s(null),l(null)},[]),m=A.useCallback(()=>{R(`conflict_cancelled`,{remaining_count:t.length}),p(),e.setError?.(`Loading cancelled by user`)},[e,p,t.length]);return{currentConflict:A.useMemo(()=>r?{name:r.injection[1],type:r.injection[0]}:null,[r]),processInjectionsWithConflictResolution:d,handleConflictResolution:f,handleConflictCancel:m,clearConflicts:p}},mn={templates:`4.3.0`,outlines:`4.3.0`},U=()=>b.version,hn=e=>{let[t=``]=e.split(`-`),n=t.replace(/^v/,``).split(`.`);for(;n.length<3;)n.push(`0`);return n.length>3||!n.every(e=>/^\d+$/.test(e))?null:[Number(n[0]),Number(n[1]),Number(n[2])]},gn=(e,t)=>{let n=hn(e),r=hn(t);if(!n||!r)return!1;let[i,a,o]=n,[s,c,l]=r;return i===s&&(a>c||a===c&&o>=l)},_n=(e,t)=>{let n=de(t),r=de(mn[e]);return n!==null&&r!==null&&F(n,r)},W=e=>{if(typeof window<`u`&&window.location)try{let t=new URLSearchParams(window.location.search).get(`ff_${e}`);if(t===`true`)return!0;if(t===`false`)return!1}catch(e){console.warn(`[FeatureFlags] Failed to check URL query parameters:`,e)}let t={templates:``,outlines:``}[e];return t===`true`||t!==`false`&&_n(e,U())},G=e(ee()),er=(e,t)=>{let n=`${t}/`,r=e;return r.startsWith(n)&&(r=r.substring(n.length)),r=r.replace(/\.(js|svg)$/,``)},tr=e=>{let t=e.file(`config.yaml`)||e.file(`config.yml`);if(!(t||=e.file(/^config\.(yaml|yml)$/i)[0]??null))throw Error(`The archive is missing a config.yaml file in the root directory.`);return t},nr=(e,t)=>{if(t&&e>52428800)throw Error(`File exceeds the maximum size limit of 50MB for archives (current size: ${(e/1048576).toFixed(1)}MB).`);if(!t&&e>0xa00000)throw Error(`File exceeds the maximum size limit of 10MB for text files (current size: ${(e/1048576).toFixed(1)}MB).`)},rr=(e,t,n)=>{let r=[];return e.forEach(e=>r.push([`footprint`,e.name,e.content])),t.forEach(e=>r.push([`outline`,e.name,e.content])),n.forEach(e=>r.push([`template`,e.name,e.content])),r},ir=async e=>{let t;try{t=await G.default.loadAsync(e)}catch{throw Error(`The file appears to be corrupted. Please verify the file and try again.`)}let n=await tr(t).async(`string`),r=[],i=[];return t.forEach((e,t)=>{if(t.dir)return;let n=e.startsWith(`outlines/`)&&/\.(js|svg)$/.test(e);if(n||e.endsWith(`.js`)){if(e.startsWith(`footprints/`)){let n=t.async(`string`).then(t=>{let n=er(e,`footprints`);r.push({type:`footprint`,name:n,content:t})});i.push(n)}else if(n&&W(`outlines`)){let n=t.async(`string`).then(t=>{let n=er(e,`outlines`);r.push({type:`outline`,name:n,content:t})});i.push(n)}else if(e.startsWith(`templates/`)&&W(`templates`)){let n=t.async(`string`).then(t=>{let n=er(e,`templates`);r.push({type:`template`,name:n,content:t})});i.push(n)}}}),await Promise.all(i),{config:n,injections:r}},ar=40,or=3,K=class extends Error{constructor(e){super(e),this.name=`RateLimitError`}},sr=/^[A-Z][a-z]{2}, \d{2} [A-Z][a-z]{2} \d{4} \d{2}:\d{2}:\d{2} GMT$/,cr=e=>{let t=e?.trim()??``,n;if(/^\d+$/.test(t))n=Number(t);else if(sr.test(t))n=Math.ceil((Date.parse(t)-Date.now())/1e3);else return null;return n>0?n:null},lr=e=>{let[t,n]=e<60?[e,`second`]:e<3600?[Math.ceil(e/60),`minute`]:[Math.ceil(e/3600),`hour`];return`${t} ${n}${t===1?``:`s`}`},ur=(e,t)=>{let n=cr(t.headers.get(`Retry-After`));return`Too many requests to ${e}. Please wait${n===null?``:` ${lr(n)}`} and try again.`},dr=class extends Error{constructor(e){super(e),this.name=`NotFoundError`}},fr=/^https?:\/\//i,pr=/^[a-zA-Z0-9-]+\/[a-zA-Z0-9_.-]+$/,mr=e=>{let t=e.trim();return pr.test(t)?new URL(`https://github.com/${t}`):new URL(fr.test(t)?t:`https://${t}`)},hr=new class{providersByHostname=new Map;otherHostsProvider=null;register(e,t=[]){t.length===0&&(this.otherHostsProvider=e);for(let n of t)this.providersByHostname.set(n,e)}resolveHostname(e){return this.providersByHostname.get(e)??null}resolve(e){let t;try{t=mr(e).hostname}catch{return null}return this.resolveHostname(t)??(fr.test(e.trim())?this.otherHostsProvider:null)}},gr=e=>{let t=[],n=e.split(`
`),r={};for(let e of n){let n=e.trim();if(n.startsWith(`[submodule`))r.path&&r.url&&t.push({path:r.path,url:r.url}),r={};else{let e=n.indexOf(`=`);if(e!==-1){let t=n.substring(0,e).trim(),i=n.substring(e+1).trim();t===`path`?r.path=i:t===`url`&&(r.url=i)}}}return r.path&&r.url&&t.push({path:r.path,url:r.url}),t},_r=e=>/^[A-Za-z0-9_.-]+$/.test(e)&&e!==`.`&&e!==`..`,ei=e=>{let[t,n]=e;if(e.length!==2||!t||!n)return null;let r=n.replace(/\.git$/,``);return!_r(t)||!_r(r)?null:{owner:t,repo:r}},ti=/^ssh:\/\/[\w.-]+@([^/:]+)(?::\d+)?\/(.*)$/,ni=/^[\w.-]+@([^/:]+):(.*)$/,ri=(e,t)=>{let n=(t.startsWith(`ssh://`)?ti:ni).exec(t);if(!n)return null;let[,r,i]=n;if(!r||!i)return null;let a=ei(i.replace(/\/$/,``).split(`/`));if(!a)return null;let o=r.toLowerCase(),s=hr.resolveHostname(o);return s instanceof ai?{provider:s,host:void 0,...a}:e.host&&new URL(e.host).hostname===o?{...e,...a}:null},ii=(e,t)=>{if(t.startsWith(`ssh://`)||!t.includes(`://`)&&/^[^/]*:/.test(t))return ri(e,t);if(!t.startsWith(`./`)&&!t.startsWith(`../`)){let e=hr.resolve(t);if(!(e instanceof ai))return null;try{let{owner:n,repo:r,host:i}=e.parseUrl(t);return{provider:e,owner:n,repo:r,host:i}}catch{return null}}let n=[e.owner,e.repo],r=t.endsWith(`/`)?t.slice(0,-1):t;for(;r.startsWith(`./`)||r.startsWith(`../`);)if(r.startsWith(`./`))r=r.slice(2);else{if(n.pop()===void 0)return null;r=r.slice(3)}n.push(...r.split(`/`));let i=ei(n);return i&&{...e,...i}},ai=class{async fetchConfig(e){let t=this.parseUrl(e),{owner:n,repo:r,branch:i,filePath:a,isRepoRoot:o}=t,s=t.host;console.log(`[GitHub] Starting fetch of ${n}/${r}`);let c=()=>({footprints:[],outlines:[],templates:[],pinnedCommits:new Map}),l=async(e,t,i,a,o,c)=>{let{footprints:l,outlines:u,templates:d,pinnedCommits:f}=e;try{let e=gr(await this.fetchFileContent(n,r,`.gitmodules`,i,s));for(let t of e)if(t.path.includes(a)||t.path.includes(o)&&W(`outlines`)||t.path.includes(c)&&W(`templates`)){let e=t.path.includes(o),i=t.path.includes(c),p=e?o:i?c:a,m=e?u:i?d:l,h=t.path.substring(t.path.indexOf(p)+p.length+1),g=ii({provider:this,owner:n,repo:r,host:s},t.url);if(!g){console.warn(`Skipped submodule ${t.path}: the app cannot read its URL`);continue}let _=t=>g.provider.fetchFootprintsFromDirectory(g.owner,g.repo,``,t,e?[`.js`,`.svg`]:[`.js`],g.host),v=f.get(t.path),y=[],b=`the listing of its folder gives no pinned commit`;if(v)try{y=await _(v),b=`no file loaded at its pinned commit ${v}`}catch(e){if(e instanceof K)throw e;b=e instanceof dr?`its repository has no commit ${v}`:`the read at its pinned commit ${v} failed with ${e}`}let x=``;if(y.length)x=`at its pinned commit ${v}`;else for(let e of[`main`,`master`])try{y=await _(e),x=`from its branch ${e}, because ${b}`;break}catch(n){if(n instanceof K)throw n;if(!(n instanceof dr)||e===`master`){console.warn(`Failed to fetch submodule footprints of ${t.path}`);break}}x&&console.log(`[GitHub] Read submodule ${t.path} ${x}`);let S=y.map(e=>({name:h?`${h}/${e.name}`:e.name,content:e.content}));m.push(...S)}}catch(e){if(e instanceof K)throw e}};if(!o){if(!a)throw Error(`Invalid URL. File path not specified.`);let e=await this.fetchFileContent(n,r,a,i,s);nr(e.length,!1);let t=a.split(`/`).pop()||``;if(t!==`config.yaml`&&t!==`config.yml`)return{config:e,footprints:[],outlines:[],templates:[],configPath:t};let o=c(),{footprints:u,outlines:d,templates:f,pinnedCommits:p}=o,m=a.substring(0,a.lastIndexOf(`/`)),h=m?`${m}/footprints`:`footprints`,g=m?`${m}/outlines`:`outlines`,_=m?`${m}/templates`:`templates`;try{let e=await this.fetchFootprintsFromDirectory(n,r,h,i,[`.js`],s,p);u.push(...e)}catch(e){if(e instanceof K)throw e}if(W(`outlines`))try{let e=await this.fetchFootprintsFromDirectory(n,r,g,i,[`.js`,`.svg`],s,p);d.push(...e)}catch(e){if(e instanceof K)throw e}if(W(`templates`))try{let e=await this.fetchFootprintsFromDirectory(n,r,_,i,[`.js`],s,p);f.push(...e)}catch(e){if(e instanceof K)throw e}return await l(o,m,i,h,g,_),{config:e,footprints:u,outlines:d,templates:f,configPath:t}}let u=async e=>{let t=c(),{footprints:i,outlines:a,templates:o,pinnedCommits:u}=t,d=``,f=``,p=!0;try{d=await this.fetchFileContent(n,r,`config.yaml`,e,s),f=``}catch(t){if(t instanceof K)throw t;try{d=await this.fetchFileContent(n,r,`config.yml`,e,s),f=``}catch(t){if(t instanceof K)throw t;try{d=await this.fetchFileContent(n,r,`ergogen/config.yaml`,e,s),f=`ergogen`}catch(t){if(t instanceof K)throw t;try{d=await this.fetchFileContent(n,r,`ergogen/config.yml`,e,s),f=`ergogen`}catch(t){if(t instanceof K)throw t;let{configYamls:i,anyYamls:a}=await this.bfsForYamlFiles(n,r,e,s),o=i[0]??a[0];if(o===void 0)throw Error(`No YAML configuration files found in repository`);d=await this.fetchFileContent(n,r,o,e,s),f=o.includes(`/`)?o.substring(0,o.lastIndexOf(`/`)):``,p=i.length>0}}}}if(nr(d.length,!1),!p)return{config:d,footprints:[],outlines:[],templates:[],configPath:f};let m=f?`${f}/footprints`:`footprints`,h=f?`${f}/outlines`:`outlines`,g=f?`${f}/templates`:`templates`;try{let t=await this.fetchFootprintsFromDirectory(n,r,m,e,[`.js`],s,u);i.push(...t)}catch(e){if(e instanceof K)throw e}if(W(`outlines`))try{let t=await this.fetchFootprintsFromDirectory(n,r,h,e,[`.js`,`.svg`],s,u);a.push(...t)}catch(e){if(e instanceof K)throw e}if(W(`templates`))try{let t=await this.fetchFootprintsFromDirectory(n,r,g,e,[`.js`],s,u);o.push(...t)}catch(e){if(e instanceof K)throw e}return await l(t,f,e,m,h,g),{config:d,footprints:i,outlines:a,templates:o,configPath:f}};if(i!==`main`)return await u(i);try{return await u(`main`)}catch(e){if(e instanceof K)throw e;return await u(`master`)}}async fetchFootprintsFromDirectory(e,t,n,r,i,a,o){let s=[],c=async l=>{try{let u=await this.listDirectory(e,t,l,r,a);for(let d of u){let u=d.path.startsWith(l)?d.path:l?`${l}/${d.path}`:d.path;if(d.type===`file`){if(i.some(e=>d.name.endsWith(e)))try{let i=await this.fetchFileContent(e,t,u,r,a),o=n?u.slice(n.length+1).replace(/\.[^/.]+$/,``):u.replace(/\.[^/.]+$/,``);console.log(`[GitHub] Loaded footprint: ${o}`),s.push({name:o,content:i})}catch(e){if(e instanceof K)throw e;let t=e;console.warn(`Failed to fetch file content: ${u}`,t.stack||t)}}else d.type===`dir`?await c(u):d.type===`submodule`&&o?.set(u,d.commit)}}catch(e){if(e instanceof K||l===n)throw e}};return await c(n),s}async bfsForYamlFiles(e,t,n,r){let i=[],a=[],o=[{path:``,depth:0}],s=new Set,c=0;for(;o.length>0&&c<ar;){let{path:l,depth:u}=o.shift();if(!s.has(l)){s.add(l);try{c++;let s=await this.listDirectory(e,t,l,n,r);for(let e of s)if(e.type===`file`){let t=e.name.toLowerCase();(t.endsWith(`.yaml`)||t.endsWith(`.yml`))&&!t.startsWith(`.`)&&t.replace(/\.(yaml|yml)$/,``)!==`metadata`&&t.replace(/\.(yaml|yml)$/,``)!==`virtual_env`&&(e.name===`config.yaml`||e.name===`config.yml`?i.push(e.path):a.push(e.path))}else e.type===`dir`&&u<or&&(e.name.startsWith(`.`)||o.push({path:e.path,depth:u+1}));if(i.length>0)break;let d=o[0];if(a.length>0&&(!d||d.depth>u))break}catch(e){if(e instanceof K)throw e}}}return{configYamls:i,anyYamls:a}}},oi=(e,t)=>{if(!e)return{isLimitExceeded:!1,error:null};if(t.includes(`raw.githubusercontent.com`))return e.status===429?(console.warn(`[GitHub] Raw content rate limit exceeded (429). Please wait 30 minutes and try again.`),{isLimitExceeded:!0,error:`You've reached your hourly request allowance for loading content from GitHub. Please wait 30 minutes and try again.`}):{isLimitExceeded:!1,error:null};let n=e.headers?.get(`X-RateLimit-Limit`)||`unknown`,r=e.headers?.get(`X-RateLimit-Remaining`)||`unknown`,i=e.headers?.get(`X-RateLimit-Used`)||`unknown`,a=e.headers?.get(`X-RateLimit-Reset`)||`unknown`;if(console.log(`[GitHub Rate Limit] Limit: ${n}, Remaining: ${r}, Used: ${i}, Reset: ${a}`),e.status===429)return{isLimitExceeded:!0,error:ur(`api.github.com`,e)};if(e.status===403&&r===`0`)return console.warn(`[GitHub] Rate limit exceeded. Please wait and try again in about an hour.`),{isLimitExceeded:!0,error:`Cannot load from GitHub right now. You've used your hourly request allowance. Please wait about an hour and try again.`};if(r!==`unknown`&&n!==`unknown`){let e=parseInt(n),t=parseInt(r),i=(e-t)/e*100;if(i>=80&&t>0)return console.warn(`[GitHub] Approaching rate limit: ${i.toFixed(1)}% used`),{isLimitExceeded:!1,error:`Loading from GitHub may become unavailable soon. You've used most of your hourly request allowance. This will reset within an hour.`}}return{isLimitExceeded:!1,error:null}},si=class extends ai{rateLimitWarning=null;parseUrl(e){let t=`main`,n,r=mr(e).pathname.split(`/`).filter(Boolean),[i,a]=r;if(!i||!a)throw Error(`Invalid GitHub URL. Must contain owner and repository.`);let o=a,s=r.length===2||r.length===4&&r[2]===`tree`;return s?r.length===4&&(t=r[3]??t):r[2]===`blob`||r[2]===`tree`?(t=r[3]??t,n=r.slice(4).join(`/`)):n=r.slice(2).join(`/`),o.endsWith(`.git`)&&(o=o.slice(0,-4)),{owner:i,repo:o,branch:t,filePath:n,isRepoRoot:s}}async fetchFileContent(e,t,n,r){let i=`https://raw.githubusercontent.com/${e}/${t}/${r}/${n}`,a=await fetch(i);if(this.checkRateLimits(a,i),!a.ok)throw Error(`Failed to fetch file content from GitHub: ${a.status}`);return await a.text()}async listDirectory(e,t,n,r){let i=`https://api.github.com/repos/${e}/${t}/contents/${n}?ref=${r}`,a=await fetch(i);if(this.checkRateLimits(a,i),!a.ok){let e=`Failed to list directory from GitHub: ${a.status}`;throw a.status===404?new dr(e):Error(e)}let o=await a.json(),s=[];if(Array.isArray(o))s=o;else if(o&&typeof o==`object`&&`tree`in o&&Array.isArray(o.tree))s=o.tree;else throw Error(`Target path is not a directory`);return s.map(e=>{let t=e.name||e.path.split(`/`).pop()||``;return e.type===`file`&&e.download_url===null?{name:t,path:e.path,type:`submodule`,commit:e.sha}:{name:t,path:e.path,type:e.type===`tree`?`dir`:e.type===`blob`?`file`:e.type}})}checkRateLimits(e,t){let n=oi(e,t);if(n.error&&!this.rateLimitWarning&&(this.rateLimitWarning=n.error),n.isLimitExceeded)throw new K(n.error||`Rate limit exceeded`)}async fetchConfig(e){this.rateLimitWarning=null;let t=await super.fetchConfig(e);return this.rateLimitWarning&&(t.rateLimitWarning=this.rateLimitWarning),t}};hr.register(new si,[`github.com`,`www.github.com`]);var ci=async e=>{let t=hr.resolve(e);if(!t)throw Error(`Unsupported repository provider URL`);return t.fetchConfig(e)};function li(e){return e.get(`github`)||e.get(`codeberg`)||e.get(`forgejo`)||e.get(`gitea`)||null}var ui=`Forgejo/Gitea requires a URL including the host (e.g., host/owner/repo)`;function di(e,t){let n=t.trim();if(n.includes(`://`)||n.includes(`github.com`)||n.includes(`codeberg.org`))return{url:n};switch(e){case`github`:return{url:`https://github.com/${n}`};case`codeberg`:return{url:`https://codeberg.org/${n}`};case`forgejo`:{let e=n.split(`/`);return e.length>=2&&e[0]?.includes(`.`)?{url:`https://${n}`}:{error:ui}}}}var fi=class extends ai{parseUrl(e){let t=`main`,n,r=mr(e).pathname.split(`/`).filter(Boolean),[i,a]=r;if(!i||!a)throw Error(`Invalid Codeberg URL. Must contain owner and repository name.`);let o=a,s=r.length===2||r.length===5&&r[2]===`src`&&(r[3]===`branch`||r[3]===`commit`);return s?r.length===5&&(t=r[4]??t):r.length>=5&&r[2]===`src`&&(r[3]===`branch`||r[3]===`commit`)?(t=r[4]??t,n=r.slice(5).join(`/`)):n=r.slice(2).join(`/`),o.endsWith(`.git`)&&(o=o.slice(0,-4)),{owner:i,repo:o,branch:t,filePath:n,isRepoRoot:s}}async fetchFileContent(e,t,n,r){let i=`https://codeberg.org/api/v1/repos/${e}/${t}/raw/${n}?ref=${r}`,a=await fetch(i);if(a.status===429)throw new K(ur(`codeberg.org`,a));if(!a.ok)throw Error(`Failed to fetch file content from Codeberg API: ${a.status}`);return await a.text()}async listDirectory(e,t,n,r){let i=`https://codeberg.org/api/v1/repos/${e}/${t}/contents${n?`/${n}`:``}?ref=${r}`,a=await fetch(i);if(a.status===429)throw new K(ur(`codeberg.org`,a));if(!a.ok){let e=`Failed to list directory from Codeberg API: ${a.status}`;throw a.status===404?new dr(e):Error(e)}let o=await a.json();if(!Array.isArray(o))throw Error(`Target path is not a directory`);return o.map(e=>{let t=e.path||e.name;return e.type===`submodule`?{name:e.name,path:t,type:`submodule`,commit:e.sha}:{name:e.name,path:t,type:e.type}})}};hr.register(new fi,[`codeberg.org`,`www.codeberg.org`]);var pi=new class extends ai{parseUrl(e){let t=`main`,n,r=!0,i=mr(e),a=i.origin,o=i.pathname.split(`/`).filter(Boolean),[s,c]=o;if(!s||!c)throw Error(`Invalid Forgejo/Gitea URL. Must contain owner and repository name.`);let l=c;return(r=o.length===2||o.length===5&&o[2]===`src`&&(o[3]===`branch`||o[3]===`commit`))?o.length===5&&(t=o[4]??t):o.length>=5&&o[2]===`src`&&(o[3]===`branch`||o[3]===`commit`)?(t=o[4]??t,n=o.slice(5).join(`/`)):n=o.slice(2).join(`/`),l.endsWith(`.git`)&&(l=l.slice(0,-4)),{owner:s,repo:l,branch:t,filePath:n,isRepoRoot:r,host:a}}async fetchFileContent(e,t,n,r,i){let a=`${i}/api/v1/repos/${e}/${t}/raw/${n}?ref=${r}`,o=await fetch(a);if(o.status===429)throw new K(ur(new URL(i).host,o));if(!o.ok)throw Error(`Failed to fetch file content from Gitea/Forgejo API: ${o.status}`);return await o.text()}async listDirectory(e,t,n,r,i){let a=`${i}/api/v1/repos/${e}/${t}/contents${n?`/${n}`:``}?ref=${r}`,o=await fetch(a);if(o.status===429)throw new K(ur(new URL(i).host,o));if(!o.ok){let e=`Failed to list directory from Gitea/Forgejo API: ${o.status}`;throw o.status===404?new dr(e):Error(e)}let s=await o.json();if(!Array.isArray(s))throw Error(`Target path is not a directory`);return s.map(e=>{let t=e.path||e.name;return e.type===`submodule`?{name:e.name,path:t,type:`submodule`,commit:e.sha}:{name:e.name,path:t,type:e.type}})}};hr.register(pi);var mi=({processInjectionsWithConflictResolution:e,setError:t,showAddressError:n})=>{let[r,i]=A.useState(!1),a=A.useRef(!1);return A.useEffect(()=>{let r=e=>{z(e instanceof Error?e:String(e),!1,`repository_load`,`REPOSITORY_LOAD_FAILED`),n(`Failed to load from remote repository: ${e instanceof Error?e.message:String(e)}`)};a.current||(a.current=!0,(async()=>{let a=new URLSearchParams(window.location.search),o=a.get(`github`),s=a.get(`codeberg`),c=li(a);if(c){if(s&&!s.includes(`codeberg.org`))c=`https://codeberg.org/${s}`;else if(o&&!o.includes(`github.com`))c=`https://github.com/${o}`;else if(!o&&!s){let e=di(`forgejo`,c);if(`error`in e){n(e.error),z(e.error,!1,`repository_load`,`REPOSITORY_LOAD_FAILED`);return}c=e.url}i(!0),console.log(`[useConfigLoader] Loading from URL parameter:`,c);try{let n=await ci(c);console.log(`[useConfigLoader] Fetch result:`,{configLength:n.config.length,footprintsCount:n.footprints.length,outlinesCount:n.outlines.length,configPath:n.configPath,rateLimitWarning:n.rateLimitWarning}),n.rateLimitWarning&&t(n.rateLimitWarning),await e(rr(n.footprints,n.outlines,n.templates),n.config)}catch(e){r(e)}finally{i(!1)}}})().catch(r))},[e,t,n]),{isLoading:r}},hi=`background-preview-`,gi=(e,t,n,r)=>JSON.stringify([e,t,n,r]),_i=(e,t,n,r)=>{if(!n)return!1;let i=e.active?.requestKey??e.settledRequestKey;return i===t||r!==void 0&&i===r},ea=(e,t)=>{e.version+=1;let n={requestId:`${t.isManual?`ergogen-manual`:`ergogen-generate`}-${e.version}-${t.now??Date.now()}`,version:e.version,targetConfigId:t.targetConfigId,requestKey:t.requestKey,isManual:t.isManual};return e.active=n,e.settledVersion=null,e.settledRequestKey=null,n},ta=(e,t)=>{let n=(e=>!e||!e.startsWith(hi)?null:e.slice(19))(t.requestId);if(n!==null)return{kind:`background-preview`,configId:n};if(!e.active||t.requestId!==e.active.requestId)return{kind:`stale`};let r=e.active;return e.active=null,t.type===`error`?(e.settledVersion=null,e.settledRequestKey=null,{kind:`active-error`,isManual:r.isManual}):t.type===`success`?(e.settledVersion=r.version,e.settledRequestKey=r.requestKey,{kind:`active-success`,version:r.version,targetConfigId:r.targetConfigId,isManual:r.isManual}):(e.settledVersion=null,e.settledRequestKey=null,{kind:`active-unknown`,isManual:r.isManual})},na=e=>{e.active=null,e.settledVersion=null,e.settledRequestKey=null},ra=e=>{e.version+=1,e.active=null,e.settledVersion=null,e.settledRequestKey=null},ia=class extends Error{name=`AutorouteFailure`;reason;constructor(e,t){super(t),this.reason=e}},aa=e=>e instanceof ia&&(e.reason===`unsupported_board`||e.reason===`parse_error`)?`AUTOROUTING_BOARD_INVALID`:`AUTOROUTING_FAILED`,oa=2e4,sa=`The autorouter reads only KiCad 8 boards. Please add "template: kicad8" to your PCB definition.`,ca=({name:e,message:t,code:n})=>e===`KicadPcbError`&&n===`kicad-version-unsupported`?new ia(`unsupported_board`,sa):new ia(e===`UnsupportedBoardError`?`unsupported_board`:e===`KicadPcbError`||e===`DsnParseError`||e===`ExtraRulesError`?`parse_error`:`unknown`,t),la=(e,t,n,r,i)=>new Promise((a,o)=>{let s=new AbortController,c={signal:s.signal},l=()=>{s.abort(),i()},u=e=>{l(),o(e)},d=()=>u(new ia(`worker_crash`,`The autorouter stopped unexpectedly.`));e.addEventListener(`message`,e=>{let n=e.data;n.id===t.id&&(n.type===`progress`?r?.(n.progress):n.type===`success`?(l(),a(n.result)):u(ca(n.error)))},c),e.addEventListener(`error`,d,c),e.addEventListener(`messageerror`,d,c);for(let e of n.cancel)e.addEventListener(`abort`,()=>u(e.reason),c);n.timeout.addEventListener(`abort`,()=>u(new ia(`timeout`,`Routing did not finish within ${t.settings.timeLimitSeconds} seconds.`)),c);try{e.postMessage(t)}catch(e){u(e)}}),ua=({createWorker:e=ae,watchdog:t=e=>AbortSignal.timeout(e)}={})=>{let n,r=1;return{routePcb:async(i,{settings:a,signal:o,onProgress:s})=>{if(n)throw new ia(`unknown`,`Another board is still being routed.`);o?.throwIfAborted();let c=e();if(!c)throw new ia(`unavailable`,`This browser cannot start the autorouter.`);let l=new AbortController;n=l;let u=!1,d=()=>{u||(u=!0,c.terminate(),n===l&&(n=void 0))},f=performance.now();try{return{...await la(c,{type:`route`,id:r++,pcb:i,settings:a},{cancel:o?[o,l.signal]:[l.signal],timeout:t(a.timeLimitSeconds*1e3+oa)},s,d),durationMs:performance.now()-f}}finally{d()}},dispose:()=>n?.abort()}},da=20240108,fa=`_routed`,q=e=>{let t=e.match(/\(version\s+"?(\d+)"?\s*\)/);return t?Number(t[1]):null},pa=(e,t,n)=>{if(e.startsWith(`_`)||e.endsWith(fa)||Object.hasOwn(t,e))return`none`;let r=q(n);return r!==null&&r>=da?`eligible`:`unsupported`},ma=(e,t,n)=>pa(e,t,n)===`eligible`,ha=(e,t)=>{if(!t(e))return e;let n=2;for(;t(`${e}_${n}`);)n++;return`${e}_${n}`},ga=(e,t,n,r)=>{let i=[...Object.values(n),...Object.values(r)].find(t=>t.sourceName===e);return i?i.routedName:ha(`${e}${fa}`,e=>t.includes(e)||Object.hasOwn(n,e)||Object.hasOwn(r,e))},_a=(e,t)=>{let n=Object.values(t);if(n.length===0)return{results:e,routedExposedNames:{}};let r=e?.pcbs??{},i=new Set([...Object.keys(r),...n.map(e=>e.routedName)]),a={};for(let e of n){if(!Object.hasOwn(r,e.routedName)){a[e.routedName]=e.routedName;continue}let t=ha(e.routedName,e=>i.has(e));i.add(t),a[e.routedName]=t}let o={},s=e=>{let t=a[e.routedName];t!==void 0&&(o[t]=e.pcb)};for(let[e,t]of Object.entries(r)){o[e]=t;for(let t of n)t.sourceName===e&&s(t)}for(let e of n)Object.hasOwn(r,e.sourceName)||s(e);let c={},l={};for(let e of n)c[e.sourceName]=e.dsn,l[e.sourceName]=e.ses;return{results:{...e,pcbs:o,pcbDsns:c,pcbSess:l},routedExposedNames:a}},J=e=>e.replace(/"(?:[^"\\]|\\.)*"|\((uuid|tstamp)\s+(?:"[^"]*"|[^\s()"]+)\s*\)|\((date)\s+"\d{4}-\d{2}-\d{2}"\s*\)/g,(e,t,n)=>t||n?`(${t??n})`:e),eo=new WeakMap,to=(e,t)=>{let n=e.sourcePcb;if(t===n)return!0;let r=eo.get(e);if(r?.current===t&&r.source===n)return r.matches;let i=J(t)===J(n);return eo.set(e,{current:t,source:n,matches:i}),i},no=(e,t,n)=>{if(t&&!Object.hasOwn(t,e.sourceName))return`orphaned`;if(n!==e.settingsKey)return`stale`;let r=t?.[e.sourceName];return r===void 0||to(e,r)?`fresh`:`stale`},ro=e=>`${e} has no connections left to route.`,Y=e=>e===1?`1 connection is still unrouted`:`${e} connections are still unrouted`,io=(e,t)=>{let n=`Finish ${e.unrouted===1?`it`:`them`} in KiCad.`;return e.stoppedBy===`time`?`Autorouting of ${e.sourceName} stopped after ${t} seconds and delivered the best partial result (${Y(e.unrouted)}). ${n}`:`${e.routedName}.kicad_pcb is partially routed: ${Y(e.unrouted)}. ${n}`},ao={offline:`You appear to be offline, and the autorouter needs a connection the first time it runs.`,reload:`If a new version of the app was released, reload the page and try again.`},oo=(e,t,n)=>{let r=n?` ${ao[n]}`:``;return`Autorouting of ${e} failed: ${t.replace(/\.$/,``)}.${r} Your other outputs are unaffected.`},so=`byConfig`,co=3e3,lo=e=>typeof e==`object`&&!!e&&!Array.isArray(e),uo=e=>typeof e==`string`&&e.length>0&&e!==`__proto__`,fo=e=>lo(e)&&uo(e.sourceName)&&uo(e.routedName)&&typeof e.pcb==`string`&&typeof e.sourcePcb==`string`&&typeof e.dsn==`string`&&typeof e.ses==`string`&&typeof e.settingsKey==`string`&&(e.status===`complete`||e.status===`partial`)&&(e.stoppedBy===`converged`||e.stoppedBy===`passes`||e.stoppedBy===`effort`||e.stoppedBy===`time`)&&typeof e.unrouted==`number`&&Number.isSafeInteger(e.unrouted)&&e.unrouted>=0&&typeof e.durationMs==`number`&&Number.isFinite(e.durationMs)&&e.durationMs>=0,po=e=>{let t={};if(!lo(e))return t;for(let[n,r]of Object.entries(e))fo(r)&&r.routedName===n&&(t[n]=r);return t},mo=async(e,t,n=AbortSignal.timeout(co))=>{try{return!n.aborted&&await new Promise(r=>{let i=indexedDB.open(`ergogen:routed-pcbs`,1),a=!1,o=e=>{a||(a=!0,n.removeEventListener(`abort`,s),r(e))},s=()=>o(!1);n.addEventListener(`abort`,s,{once:!0}),i.addEventListener(`blocked`,s),i.onerror=s,i.onupgradeneeded=()=>i.result.createObjectStore(so),i.onsuccess=()=>{let n=i.result;try{if(a)return;let r=n.transaction(so,e);r.oncomplete=()=>o(!0),r.onabort=s,t(r.objectStore(so))}catch{s()}finally{n.close()}}})}catch{return!1}},ho=new WeakMap,go=()=>{try{if(typeof indexedDB!=`object`||indexedDB===null)return null;let e=ho.get(indexedDB);return e||(e=new Map,ho.set(indexedDB,e)),e}catch{return null}},_o=(e,t)=>{let n=go();if(!n)return mo(`readwrite`,t).then(()=>void 0);let r=n.get(e),i=(async()=>{r&&await r,await mo(`readwrite`,t)})(),a=i.catch(()=>void 0);return n.set(e,a),a.finally(()=>{n.get(e)===a&&n.delete(e)}),i},es=async e=>{let t=Object.create(null);if(!e.length)return t;let n=go();if(!n)return{};let r=AbortSignal.timeout(co),i=e.map(e=>n.get(e)).filter(e=>e!==void 0);return i.length&&!await((e,t)=>t.aborted?Promise.resolve(!1):new Promise(n=>{let r=!1,i=e=>{r||(r=!0,t.removeEventListener(`abort`,a),n(e))},a=()=>i(!1);t.addEventListener(`abort`,a,{once:!0}),Promise.all(e).then(()=>i(!0),()=>i(!0))}))(i,r)?{}:await mo(`readonly`,n=>{for(let r of e){let e=n.get(r);e.onsuccess=()=>{let n=po(e.result);Object.keys(n).length&&(t[r]=n)}}},r)?t:{}},ts=async e=>(await es([e]))[e]??{},ns=async(e,t)=>{await _o(e,n=>n.put(t,e))},rs=async e=>{await _o(e,t=>t.delete(e))},is={trackWidthMm:.15,clearanceMm:.2,viaDiameterMm:.56,viaDrillMm:.3,edgeClearanceMm:.2,holeClearanceMm:.2,minNeckWidthMm:.15,minTrackWidthMm:.1,minClearanceMm:.1,minViaDiameterMm:.25,minViaDrillMm:.15,extraRulesJson:``,maxPasses:200,timeLimitSeconds:300,seed:1},as=[`trackWidthMm`,`clearanceMm`,`viaDiameterMm`,`viaDrillMm`,`edgeClearanceMm`,`holeClearanceMm`,`minNeckWidthMm`,`minTrackWidthMm`,`minClearanceMm`,`minViaDiameterMm`,`minViaDrillMm`],os={maxPasses:{min:1,max:2e3},timeLimitSeconds:{min:10,max:1800},seed:{min:0,max:2**53-1}},ss=e=>Math.round(e*1e3),cs=e=>typeof e==`object`&&!!e&&!Array.isArray(e),ls=(e,t)=>{if(typeof e!=`number`||!Number.isFinite(e))return is[t];let{min:n,max:r}=os[t];return Math.min(r,Math.max(n,Math.round(e)))},us=e=>{let t=cs(e)?e:{},n=Object.fromEntries(as.map(e=>[e,((e,t)=>typeof e==`number`&&Number.isFinite(ss(e))&&ss(e)>=1?e:is[t])(t[e],e)]));return ss(n.viaDrillMm)>=ss(n.viaDiameterMm)&&(n.viaDiameterMm=is.viaDiameterMm,n.viaDrillMm=is.viaDrillMm),ss(n.minViaDrillMm)>=ss(n.minViaDiameterMm)&&(n.minViaDiameterMm=is.minViaDiameterMm,n.minViaDrillMm=is.minViaDrillMm),n.minNeckWidthMm=Math.min(n.minNeckWidthMm,n.trackWidthMm),{...n,extraRulesJson:typeof t.extraRulesJson==`string`?t.extraRulesJson:``,maxPasses:ls(t.maxPasses,`maxPasses`),timeLimitSeconds:ls(t.timeLimitSeconds,`timeLimitSeconds`),seed:ls(t.seed,`seed`)}},ds=e=>{if(e.trim()===``)return{};let t;try{t=JSON.parse(e)}catch(e){return{error:`The advanced rules are not valid JSON: ${e instanceof Error?e.message:String(e)}`}}return cs(t)?{rules:t}:{error:`The advanced rules must be a JSON object.`}},fs=e=>JSON.stringify(Object.fromEntries(Object.keys(is).map(t=>[t,e[t]]))),ps=`ergogen:config`,ms=`ergogen:multi-config`,hs=`LOCAL_STORAGE_CONFIG`,gs=5e3,_s=e=>!e||!Array.isArray(e)?e:e.filter(e=>{if(!Array.isArray(e)||e.length!==3)return!0;let[t]=e;return!(t===`outline`&&!W(`outlines`)||t===`template`&&!W(`templates`))}),ec=e=>{if(!e||!Array.isArray(e))return null;let t=e.some(e=>Array.isArray(e)&&e[0]===`outline`),n=e.some(e=>Array.isArray(e)&&e[0]===`template`),r=t&&!W(`outlines`),i=n&&!W(`templates`);if(r||i){let e=[];return r&&e.push(`outlines`),i&&e.push(`templates`),`Custom ${e.join(` and `)} were skipped because the respective feature flags are disabled in settings.`}return null},tc=e=>{if(!e||typeof e!=`object`||!e.pcbs||typeof e.pcbs!=`object`)return null;let t=e.pcbs;for(let e of Object.values(t))if(e&&typeof e==`object`&&(!e.template||e.template===`kicad5`)){let t=e.footprints;if(t&&typeof t==`object`){for(let e of Object.values(t))if(e&&typeof e==`object`&&typeof e.what==`string`&&e.what.startsWith(`ceoloide`))return`KiCad 5 is deprecated. Please add "template: kicad8" to your PCB definitions to avoid errors when opening PCB files with KiCad 8 or newer.`}}return null},nc=e=>e?.getRealtimeConfigInput?.()??e?.configInput??``,rc=`Legacy Config`,ic=`Legacy Config (older)`,ac=()=>({version:2,activeConfigId:null,configs:[]}),oc=(e,t)=>{if(!e)return{container:ac()};try{let n=JSON.parse(e);if(n&&typeof n.version==`number`){let e=(n.configs||[]).map(e=>({...e,createdAt:e.createdAt||t,updatedAt:e.updatedAt||t}));return{container:{...n,configs:e}}}}catch(e){return{container:ac(),readError:e}}return{container:ac()}},sc=e=>{if(e===null)return``;let t;try{t=JSON.parse(e)}catch{return e}return typeof t==`string`?t:e},cc=e=>e.trim()===``,lc=(e,t,n)=>{let{container:r,readError:i}=oc(e.multiConfig,t),a=sc(e.legacyConfig),o=sc(e.singleConfig),s=cc(o)?a:o;if(cc(s))return{container:r,stored:e,readError:i};let c=r.configs.some(e=>e.name===rc),l=new Set(r.configs.map(e=>e.name)),u=(e,r)=>{let i=e;for(let t=2;l.has(i);t++)i=`${e} ${t}`;return l.add(i),{id:n(),name:i,config:r,createdAt:t,updatedAt:t}},d=[{name:ic,text:a===s?``:a},{name:rc,text:s}].filter(({text:e})=>!cc(e)&&!(e=>c&&r.configs.some(t=>t.config===e))(e)).map(({name:e,text:t})=>u(e,t)),f={...e,legacyConfig:null,singleConfig:null},p=d.at(-1);if(!p)return{container:r,stored:f,readError:i};let m={version:2,activeConfigId:c?r.activeConfigId:p.id,configs:[...r.configs,...d]};return{container:m,stored:{...f,multiConfig:JSON.stringify(m)},readError:i}},X=m(),uc=(e,t)=>{if(typeof window>`u`)return t;try{let n=localStorage.getItem(e);return n===null?t:JSON.parse(n)}catch{return t}},dc=()=>({debug:uc(`ergogen:config:debug`,!1),autoGen:uc(`ergogen:config:autoGen`,!0),autoGen3D:uc(`ergogen:config:autoGen3D`,!0),kicanvasPreview:uc(`ergogen:config:kicanvasPreview`,!0),stlPreview:uc(`ergogen:config:stlPreview`,!0),autorouting:uc(`ergogen:config:autorouting`,!1),sendUsageMetrics:st()}),fc=A.createContext(null),pc=()=>typeof window<`u`&&window.crypto&&window.crypto.randomUUID?window.crypto.randomUUID():`xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx`.replace(/[xy]/g,e=>{let t=Math.random()*16|0;return(e===`x`?t:t&3|8).toString(16)}),mc=(e,t)=>{let n=0;for(let r of e){let e=r.name.match(t)?.[1];if(e){let t=parseInt(e,10);!isNaN(t)&&t>n&&(n=t)}}return n+1},hc=`ergogen:deleted-config`,gc=e=>z(e instanceof Error?e:String(e),!1,`config_storage`,`CONFIG_STORAGE_FAILED`),_c=e=>{try{let t=localStorage.getItem(hc),n={version:1,configs:[]};if(t){let e=JSON.parse(t);e&&Array.isArray(e.configs)&&(n.configs=e.configs,e.version!==void 0&&(n.version=e.version))}let r={...e,deletedAt:new Date().toISOString()};n.configs.push(r),localStorage.setItem(hc,JSON.stringify(n))}catch(e){gc(e)}},el=()=>{try{let e=localStorage.getItem(hc);if(!e)return;let t=JSON.parse(e);if(!t||!Array.isArray(t.configs))return;let n=t.configs,r=Date.now();n=n.filter(e=>{let t=new Date(e.deletedAt).getTime();return r-t<=7776e6}),n.length>100&&(n.sort((e,t)=>new Date(e.updatedAt).getTime()-new Date(t.updatedAt).getTime()),n=n.slice(n.length-100));let i={version:t.version||1,configs:n};localStorage.setItem(hc,JSON.stringify(i))}catch(e){gc(e)}},tl=e=>{if(!e)return;let t=``;if(typeof e==`string`)t=e;else if(Array.isArray(e))t=e.join(``);else return;return t=t.replace(/width="[^"]+"/,`width="284px"`).replace(/height="[^"]+"/,`height="134px"`),t=t.replace(/<svg/,`<svg style="background-color: rgb(51,51,51);"`),t=t.replaceAll(/stroke="#000"/g,`stroke="#AAA"`),t=t.replaceAll(/stroke:#000/g,`stroke:#AAA`)},Z=(e,t,n=2)=>{if(typeof window>`u`)return;let r={version:n,activeConfigId:t,configs:e};localStorage.setItem(ms,JSON.stringify(r))},nl=()=>{if(typeof window>`u`)return{version:2,activeConfigId:null,configs:[]};let e={multiConfig:localStorage.getItem(ms),legacyConfig:localStorage.getItem(hs),singleConfig:localStorage.getItem(ps)},t=lc(e,new Date().toISOString(),pc);t.readError&&gc(t.readError);let n=[[ms,`multiConfig`],[hs,`legacyConfig`],[ps,`singleConfig`]];for(let[r,i]of n){let n=t.stored[i];n!==e[i]&&(n===null?localStorage.removeItem(r):localStorage.setItem(r,n))}return t.container},rl=({initialInjectionInput:e,hashError:t,autorouterFactory:n=ua,children:r})=>{let[i]=A.useState(()=>{if(typeof window>`u`)return!1;let e=localStorage.getItem(hs),t=localStorage.getItem(ps);return!!(e||t)}),[a]=A.useState(()=>{if(typeof window>`u`)return 2;let e=localStorage.getItem(ms);if(e)try{let t=JSON.parse(e);if(t&&typeof t.version==`number`)return t.version}catch(e){console.warn(`Failed to parse loaded version:`,e)}return 1}),[o]=A.useState(()=>nl()),[s,c]=A.useState(()=>o.configs),[l,u]=A.useState(()=>o.activeConfigId),[d,f]=A.useState(!1),[p,m]=A.useState(null),[h,g]=A.useState(()=>{if(o.activeConfigId){let e=o.configs.find(e=>e.id===o.activeConfigId);return e?e.config:``}return``}),_=A.useRef(s),v=A.useRef(l),b=A.useRef(d),x=A.useRef(p),S=A.useRef(h),[C,w]=A.useState(0),T=A.useRef(0),E=A.useCallback(()=>{T.current+=1,w(T.current)},[]),D=A.useCallback(()=>T.current,[]);A.useEffect(()=>{_.current=s},[s]),A.useEffect(()=>{v.current=l,b.current=d},[l,d]),A.useEffect(()=>{x.current=p},[p]),A.useEffect(()=>{S.current=h},[h]);let O=A.useRef(h);A.useEffect(()=>{O.current=h},[h]);let ee=A.useCallback(e=>{O.current=e},[]),te=A.useCallback(()=>O.current,[]),ae=A.useRef(void 0),j=A.useRef(null),M=A.useRef(null),se=A.useCallback(()=>{M.current&&=(clearTimeout(M.current.timeoutId),null)},[]),ce=A.useCallback(()=>{let e=M.current;e&&(se(),R(e.name,e.payload))},[se]),le=A.useCallback(()=>{if(ce(),j.current){let{timeoutId:e,payload:t,configId:n}=j.current;clearTimeout(e),R(`keyboard_generated`,t),ae.current=n,j.current=null}},[ce]),N=A.useCallback(()=>{ae.current=void 0,ce(),j.current&&=(clearTimeout(j.current.timeoutId),null)},[ce]),[P,ue]=y(`ergogen:injection`,e),[de,F]=A.useState(null),[fe,pe]=A.useState(null),[me,he]=A.useState(null),[ge,_e]=A.useState(null),[et,tt]=A.useState(null),nt=A.useRef(et);nt.current=et;let[rt,it]=A.useState(0),I=A.useRef({version:0,active:null,settledVersion:null,settledRequestKey:null}),at=A.useRef(null),[ot,lt]=A.useState({}),dt=A.useRef(ot),[ft,pt]=A.useState({}),L=A.useRef(ft),[mt,ht]=A.useState({}),gt=A.useRef(null),_t=A.useRef([]),en=A.useRef(new Map),tn=A.useRef(!1),nn=A.useRef(0),rn=A.useRef(null),an=A.useCallback(()=>{nn.current+=1,rn.current=null,_t.current=[],tn.current=!1;for(let e of en.current.values())e.abort();en.current.clear(),dt.current={},lt({}),L.current={},pt({}),ht({})},[]),V=A.useCallback(()=>{at.current?.cancel(),ra(I.current),tt(null),q(!1),Y(!1),an()},[an]),[on,sn]=y(`ergogen:settings`,dc()),H=on?.debug??!1,ln=on?.autoGen??!0,un=on?.autoGen3D??!0,dn=on?.kicanvasPreview??!0,fn=on?.stlPreview??!0,mn=A.useRef(fn);mn.current=fn;let[U,hn]=A.useState(st),gn=A.useRef(on);gn.current=on;let _n=A.useRef(ln);_n.current=ln;let W=A.useRef(U);W.current=U;let G=A.useCallback(e=>{let t=e(gn.current||dc());gn.current=t,sn(t)},[sn]),er=A.useCallback(e=>{G(t=>{let n=typeof e==`function`?e(t.debug):e;return{...t,debug:n}})},[G]),tr=A.useCallback(e=>{G(t=>{let n=typeof e==`function`?e(t.autoGen):e;return{...t,autoGen:n}})},[G]),nr=A.useCallback(e=>{G(t=>{let n=typeof e==`function`?e(t.autoGen3D):e;return{...t,autoGen3D:n}})},[G]),rr=A.useCallback(e=>{G(t=>{let n=typeof e==`function`?e(t.kicanvasPreview):e;return{...t,kicanvasPreview:n}})},[G]),ir=A.useCallback(e=>{G(t=>{let n=typeof e==`function`?e(t.stlPreview):e;return{...t,stlPreview:n}})},[G]),ar=on?.autorouting??!1,or=on?.autoroutingSettings,K=A.useMemo(()=>us(or),[or]),sr=nn.current;A.useEffect(()=>{if(!ar||d||!l)return;let e=dt.current;if(Object.keys(e).length)return;let t=ts(l).then(t=>{sr===nn.current&&l===v.current&&e===dt.current&&Object.keys(t).length&&(dt.current=t,lt(t))});return rn.current=t,()=>{rn.current=null}},[l,ar,d,sr]);let cr=A.useCallback(e=>{dt.current=e,lt(e);let t=v.current;t&&!b.current&&(Object.keys(e).length?ns(t,e):rs(t))},[]),lr=A.useCallback(e=>{let t=gn.current||dc(),n=typeof e==`function`?e(t.autorouting??!1):e;G(e=>({...e,autorouting:n})),n||an()},[G,an]),ur=A.useCallback(e=>{G(t=>({...t,autoroutingSettings:us(e)}))},[G]),dr=A.useCallback(()=>{G(e=>({...e,autoroutingSettings:{...is}}))},[G]),fr=A.useCallback((e,t)=>{ht(n=>{if(t!==null)return{...n,[e]:t};if(!Object.hasOwn(n,e))return n;let{[e]:r,...i}=n;return i})},[]),pr=A.useCallback((e,t)=>{let n=L.current[e];n&&(L.current={...L.current,[e]:{...n,...t}},pt(L.current))},[]),mr=A.useCallback(e=>{if(!Object.hasOwn(L.current,e))return;let{[e]:t,...n}=L.current;L.current=n,pt(n)},[]),hr=A.useCallback(async(e,t)=>{let{sourceName:r,routedName:i}=e,a=new AbortController;en.current.set(i,a),pr(i,{state:`routing`});let o=()=>t===nn.current&&!a.signal.aborted;try{gt.current??=n();let t=await gt.current.routePcb(e.sourcePcb,{settings:e.settings,signal:a.signal,onProgress:({phase:e,pass:t,conflicts:n,netsRouted:r,netsTotal:a})=>{let s={phase:e,pass:t,conflicts:n,netsRouted:r,netsTotal:a},c=L.current[i],l=Object.keys(s).some(e=>c?.[e]!==s[e]);o()&&l&&pr(i,s)}});if(rn.current&&await rn.current,!o())return;if(mr(i),t.pcb===e.sourcePcb){fr(r,ro(r));return}let s={sourceName:r,routedName:i,pcb:t.pcb,dsn:t.dsn,ses:t.ses,sourcePcb:e.sourcePcb,settingsKey:e.settingsKey,status:t.status,unrouted:t.unrouted,stoppedBy:t.stoppedBy,durationMs:t.durationMs},c={};for(let[e,t]of Object.entries(dt.current))t.sourceName!==r&&(c[e]=t);c[i]=s,cr(c),R(`autorouting_completed`,{duration_ms:Math.round(t.durationMs),status:t.status,nets_total:t.netsTotal,unrouted:t.unrouted,stopped_by:t.stoppedBy}),fr(r,t.status===`partial`?io(s,e.settings.timeLimitSeconds):null)}catch(e){if(!o())return;mr(i);let t=e instanceof ia?e.reason:`unknown`;if(R(`autorouting_failed`,{reason:t}),t===`no_nets`){fr(r,ro(r));return}let n=e instanceof Error?e.message:String(e);z(n,!1,`autorouter`,aa(e));let a=typeof navigator<`u`&&navigator.onLine===!1?`offline`:`reload`;fr(r,oo(r,n,t===`worker_crash`?a:void 0))}finally{en.current.get(i)===a&&en.current.delete(i)}},[n,pr,mr,fr,cr]),gr=A.useCallback(async()=>{if(tn.current)return;tn.current=!0;let e=nn.current;for(;e===nn.current;){let t=_t.current.shift();if(t===void 0)break;let n=L.current[t];n&&await hr(n,e)}e===nn.current&&(tn.current=!1)},[hr]),_r=A.useCallback(e=>{if(!(gn.current?.autorouting??!1))return;let t=nt.current?.pcbs,n=t?.[e];if(typeof n!=`string`||!ma(e,dt.current,n))return;let r=L.current;if(Object.values(r).some(t=>t.sourceName===e))return;let i=us(gn.current?.autoroutingSettings),a=ga(e,Object.keys(t??{}),dt.current,r);fr(e,null),L.current={...r,[a]:{sourceName:e,routedName:a,sourcePcb:n,settings:i,settingsKey:fs(i),state:`queued`}},pt(L.current),_t.current.push(a),gr()},[gr,fr]),ei=A.useCallback(e=>{(gn.current?.autorouting??!1)&&(_t.current=_t.current.filter(t=>t!==e),en.current.get(e)?.abort(),mr(e))},[mr]),ti=A.useCallback(e=>{if(!(gn.current?.autorouting??!1)||!Object.hasOwn(dt.current,e))return;let{[e]:t,...n}=dt.current;cr(n),t&&fr(t.sourceName,null)},[cr,fr]),ni=A.useCallback(()=>ht({}),[]),{results:ri,routedExposedNames:ii}=A.useMemo(()=>_a(et,ot),[et,ot]),ai=Object.keys(ft).length>0,oi=Object.values(mt).join(`
`)||null,si=A.useCallback((e,t,n)=>{if(se(),n||!_n.current){R(e,t);return}let r=setTimeout(()=>{M.current=null,R(e,t)},gs);M.current={name:e,payload:t,timeoutId:r}},[se]),ci=A.useCallback(e=>{let t=typeof e==`function`?e(W.current):e;W.current=t,ct(t),hn(t),G(e=>({...e,sendUsageMetrics:t}))},[G]);A.useEffect(()=>{ut()},[U]);let[ui,di]=A.useState(!1),[fi,pi]=A.useState(!1),[hi,oa]=A.useState(!1),[sa,ca]=A.useState(!0),[la,da]=A.useState(!0),[fa,q]=A.useState(!1),[pa,ha]=A.useState(!1),J=A.useRef(null),eo=A.useRef(null),to=A.useRef(!1),[no,Y]=A.useState(!1),ao=A.useRef(!0),so=A.useRef(null);A.useEffect(()=>{el()},[]),A.useEffect(()=>{t&&F(t)},[t]);let co=A.useRef(null),lo=A.useCallback(e=>{co.current=e,F(e)},[]),uo=A.useCallback(()=>{co.current=null,F(null)},[]),fo=A.useCallback(()=>pe(null),[]),po=A.useCallback(()=>he(null),[]),mo=A.useCallback(()=>_e(null),[]),ho=A.useCallback(e=>{let t=e.data;((e,t)=>e.active===null&&e.settledVersion!==null&&t===e.settledVersion)(I.current,t.configVersion)&&(t.type===`error`?(z(t.error||`Unknown worker error`,!1,`jscad_worker`,`STL_CONVERSION_FAILED`),Y(!1),q(!1)):t.type===`success`&&t.results&&(tt(t.results),it(e=>e+1),Y(!1),q(!1)))},[]),go=A.useRef(ho);go.current=ho;let _o=A.useCallback(()=>{eo.current&&=(eo.current.terminate(),null);let e=ie();return e?(to.current=!1,e.onmessage=e=>go.current(e),e.onerror=t=>{e.terminate(),eo.current===e&&(eo.current=null),to.current=!0,Y(!1),q(!1),z(t.message||`Worker crash`,!1,`jscad_worker`,`STL_WORKER_FAILED`)},eo.current=e):z(`The browser cannot start a worker`,!1,`jscad_worker`,`STL_WORKER_FAILED`),e},[]),es=A.useCallback(e=>{let t=e.data,n=ta(I.current,t);if(n.kind===`background-preview`){let e=n.configId;if(t.type===`success`&&t.results){let n=t.results,r=tl(n.outlines?.preview?.svg||n.demo?.svg);r&&c(t=>{let n=t.map(t=>t.id===e?{...t,previewSvg:r}:t);return Z(n,v.current,2),n})}else t.type===`error`&&console.warn(`Background generation failed for config ${e}:`,t.error)}else if(n.kind!==`stale`){if(n.kind===`active-error`){let e=t.type===`error`&&t.error||`Unknown worker error`,r=t.type===`error`?t.code:`UNCLASSIFIED`;z(e,!1,`ergogen_worker`,r),F(e),q(!1),Y(!1),si(`generation_failed`,{error_code:r,error_kind:oe[r].kind,stored_configs_count:_.current.length,trigger:n.isManual?`manual`:`auto`},n.isManual)}else if(n.kind===`active-success`){if(t.type===`success`&&t.warnings&&t.warnings.length>0&&pe(e=>(e?e+`
`:``)+t.warnings.join(`
`)),t.type===`success`&&t.results){let e=t.results,r=so.current?performance.now()-so.current:0;si(`generation_completed`,{duration_ms:Math.round(r),points_count:e.points?Object.keys(e.points).length:0,pcbs_count:e.pcbs?Object.keys(e.pcbs).length:0,cases_count:e.cases?Object.keys(e.cases).length:0,has_outlines:!!e.outlines,stored_configs_count:_.current.length,trigger:n.isManual?`manual`:`auto`},n.isManual);try{let t=cn(k.dump(e.canonical||{}),k.dump(e.points||{}),Math.round(r),ae.current);if(t.config_id!==ae.current){j.current&&clearTimeout(j.current.timeoutId);let e=setTimeout(()=>{R(`keyboard_generated`,t),ae.current=t.config_id,j.current=null},gs);j.current={timeoutId:e,payload:t,configId:t.config_id}}}catch(e){console.error(`Failed to generate keyboard configuration analytics:`,e)}let i=tl(e.outlines?.preview?.svg||e.demo?.svg),a=n.targetConfigId;i&&a&&c(e=>{let t=e.map(e=>e.id===a?{...e,previewSvg:i}:e);return Z(t,v.current,2),t});let o=!1;if(mn.current&&e.cases&&Object.keys(e.cases).length>0){for(let t of Object.keys(e.cases)){let n=e.cases[t];n?.jscad&&(n.stl=void 0)}let t=eo.current??(to.current?_o():null);if(t){o=!0,Y(!0);let r={type:`batch_jscad_to_stl`,results:e,configVersion:n.version};t.postMessage(r)}}tt(e),it(e=>e+1),o||(Y(!1),q(!1))}else Y(!1),q(!1)}else q(!1),Y(!1)}},[si,_o]),as=A.useRef(es);as.current=es;let os=A.useCallback(()=>{J.current&&(J.current.terminate(),J.current=null,ha(!1));let e=re();return e?(e.onmessage=e=>as.current(e),e.onerror=t=>{e.terminate(),J.current===e&&(J.current=null,ha(!1));let n=t.message||`Ergogen worker error`;na(I.current),F(n),q(!1),Y(!1),z(t.message||`Worker crash`,!1,`ergogen_worker`,`GENERATION_WORKER_FAILED`)},J.current=e,ha(!0)):(ha(!1),z(`The browser cannot start a worker`,!1,`ergogen_worker`,`GENERATION_WORKER_FAILED`)),e},[]);A.useEffect(()=>(J.current||os(),eo.current||_o(),()=>{J.current&&(J.current.terminate(),J.current=null,ha(!1)),eo.current&&=(eo.current.terminate(),null),an()}),[os,_o,an]),A.useEffect(()=>{let e=()=>{document.visibilityState===`hidden`&&le()};return window.addEventListener(`visibilitychange`,e),window.addEventListener(`pagehide`,le),()=>{window.removeEventListener(`visibilitychange`,e),window.removeEventListener(`pagehide`,le),le()}},[le]);let ss=A.useRef({debug:H,autoGen:ln,autoGen3D:un,kicanvasPreview:dn,stlPreview:fn,autorouting:ar,sendUsageMetrics:U});A.useEffect(()=>{let e={debug:H,autoGen:ln,autoGen3D:un,kicanvasPreview:dn,stlPreview:fn,autorouting:ar,sendUsageMetrics:U},{sendUsageMetrics:t,...n}=e;if(ao.current)ao.current=!1,ss.current=e,R(`settings_loaded`,{...n});else{let t=ss.current,r=Object.keys(e).find(n=>e[n]!==t[n]);ss.current=e,R(`setting_changed`,{...r?{setting_name:r,setting_value:e[r]}:{},...n})}},[H,ln,un,dn,fn,ar,U]);let cs=A.useCallback(e=>{let t=`UNKNOWN`,n=null;try{n=JSON.parse(e),t=`json`}catch{}try{n=k.load(e),t=`yaml`}catch{}return[t,n]},[]),ls=A.useCallback(async(e,t,n={pointsonly:!0})=>{let r=e===void 0||e===S.current?O.current??S.current:e;if(!r)return;let i=_s(t),a=gi(r,i,!!n.pointsonly,H),o=n.pointsonly?gi(r,i,!1,H):void 0;if(_i(I.current,a,n.skipIfCurrent,o))return;let[,s]=cs(r);F(e=>e===co.current?e:null),pe(null),he(null),Y(!1),q(!0),so.current=performance.now();let c=tc(s);c&&pe(c);let l=ec(t);l&&he(l);let u=((e,t)=>e&&typeof e==`object`&&e.points&&t?{...e,pcbs:void 0,cases:void 0}:e)(s,n.pointsonly)||r;try{let e=J.current??os();if(!e){na(I.current),q(!1),Y(!1),F(`Worker not available for processing request.`);return}let t=ea(I.current,{requestKey:a,targetConfigId:b.current?null:v.current,isManual:!!n.isManual});e.postMessage({type:`generate`,inputConfig:u,injectionInput:i,requestId:t.requestId,options:{debug:H,svg:!0}})}catch(e){na(I.current),q(!1),Y(!1);let t=typeof e==`string`?e:String(e);F(t),z(t,!1,`ergogen_worker`),si(`generation_failed`,{error_code:`UNCLASSIFIED`,error_kind:oe.UNCLASSIFIED.kind,stored_configs_count:_.current.length,trigger:n.isManual?`manual`:`auto`},!!n.isManual)}},[cs,F,pe,he,q,H,si,os]),ds=A.useMemo(()=>(0,ne.default)((e,t,n={pointsonly:!0})=>{J.current&&ls(e,t,{...n,skipIfCurrent:!0}).catch(B(F,`Failed to generate`))},300),[ls]);at.current=ds;let nc=A.useCallback(async(e,t,n={pointsonly:!0})=>{ds.cancel(),await ls(e,t,n)},[ds,ls]),rc=A.useCallback(e=>{let t=`Shared Config ${mc(_.current,/^Shared\s+Config\s+(\d+)$/)}`,n=pc(),r=new Date().toISOString(),i={id:n,name:t,config:e,createdAt:r,updatedAt:r},a=[..._.current,i];c(a),_.current=a,u(n),v.current=n,b.current=!1,x.current=null,S.current=e,O.current=e,f(!1),m(null),Z(a,n),Object.keys(dt.current).length&&ns(n,dt.current)},[]),ic=A.useCallback(e=>{let t=S.current,n=typeof e==`function`?e(t):e;if(n!==t){if(S.current=n,O.current=n,g(n),b.current)n!==x.current&&rc(n||``);else{let e=v.current;if(e){let t=_.current.map(t=>t.id===e?{...t,config:n||``,updatedAt:new Date().toISOString()}:t);_.current=t,c(t),Z(t,e)}else{let e=`Untitled ${mc(_.current,/^Untitled\s+(\d+)$/)}`,t=pc(),r=new Date().toISOString(),i={id:t,name:e,config:n||``,createdAt:r,updatedAt:r},a=[..._.current,i];_.current=a,v.current=t,c(a),u(t),Z(a,t)}}}},[rc]),ac=A.useCallback(e=>{if(N(),V(),e===null)E(),u(null),v.current=null,b.current=!1,x.current=null,f(!1),m(null),g(``),S.current=``,O.current=``,Z(_.current,null);else{let t=_.current.find(t=>t.id===e);t&&(E(),u(e),v.current=e,b.current=!1,x.current=null,f(!1),m(null),g(t.config),S.current=t.config,O.current=t.config,Z(_.current,e),R(`config_selected`,{stored_configs_count:_.current.length}))}},[N,V,E]),oc=A.useCallback((e,t)=>{E(),N(),V();let n=mc(_.current,/^Untitled\s+(\d+)$/),r=t||`Untitled ${n}`,i=pc(),a=new Date().toISOString(),o={id:i,name:r,config:e,createdAt:a,updatedAt:a},s=[..._.current,o];return c(s),u(i),f(!1),m(null),g(e),R(`config_created`,{stored_configs_count:s.length}),_.current=s,v.current=i,b.current=!1,x.current=null,S.current=e,O.current=e,Z(s,i),i},[N,V,E]),sc=A.useCallback((e,t)=>{let n=t.trim();if(!n)return F(`Configuration name cannot be empty`),!1;let r=_.current.find(t=>t.id===e);if(!r)return!1;if(r.name===n)return!0;if(_.current.some(t=>t.id!==e&&t.name.trim().toLowerCase()===n.toLowerCase()))return F(`A configuration named "${n}" already exists.`),!1;let i=_.current.map(t=>t.id===e?{...t,name:n,updatedAt:new Date().toISOString()}:t);return c(i),_.current=i,Z(i,v.current),R(`config_renamed`,{stored_configs_count:i.length}),!0},[F]),cc=A.useCallback(e=>{N(),V();let t=_.current.find(t=>t.id===e);if(t){E();let e=pc(),n=new Date().toISOString(),r={id:e,name:`${t.name} (Copy)`,config:t.config,createdAt:n,updatedAt:n},i=[..._.current,r];c(i),u(e),f(!1),m(null),g(t.config),_.current=i,v.current=e,b.current=!1,x.current=null,S.current=t.config,O.current=t.config,Z(i,e),R(`config_duplicated`,{stored_configs_count:i.length})}},[N,V,E]),lc=A.useCallback(e=>{let t=b.current;t||N();let n=v.current,r=_.current.find(t=>t.id===e),i=_.current.filter(t=>t.id!==e);c(i),_.current=i;let a=n===e;i.length===0||a?(u(null),v.current=null,t||(E(),V(),g(``),S.current=``,O.current=``),Z(i,null)):Z(i,n),r&&(_c(r),rs(e)),R(`config_deleted`,{stored_configs_count:i.length})},[N,V,E]),uc=A.useCallback(e=>{E(),N(),V(),b.current=!0,x.current=e,S.current=e,O.current=e,f(!0),m(e),g(e)},[N,V,E]),hc=A.useCallback(()=>{b.current&&rc(S.current||``)},[rc]),gc=A.useCallback(()=>{el()},[]),rl=A.useMemo(()=>{if(d)return`Shared Config`;if(l){let e=s.find(e=>e.id===l);return e?e.name:``}return``},[d,l,s]),{currentConflict:il,processInjectionsWithConflictResolution:al,handleConflictResolution:ol,handleConflictCancel:sl}=pn(A.useMemo(()=>({setInjectionInput:ue,setConfigInput:ic,generateNow:nc,getCurrentInjections:()=>P||[],setError:F}),[P,nc,ue,ic,F])),{isLoading:cl}=mi({processInjectionsWithConflictResolution:al,setError:F,showAddressError:lo}),ll=A.useRef(null);A.useEffect(()=>{t||cl||!li(new URLSearchParams(window.location.search))&&h&&(ll.current=v.current,nc(h,P,{pointsonly:!1}).catch(B(F,`Failed to generate`)))},[cl]);let Q=A.useRef(ui);A.useEffect(()=>{Q.current&&!ui&&(ra(I.current),q(!1),Y(!1),os(),h&&nc(h,P,{pointsonly:!un}).catch(B(F,`Failed to generate`))),Q.current=ui},[ui,h,P,un,nc,os]),A.useEffect(()=>(localStorage.setItem(`ergogen:injection`,JSON.stringify(P)),ln&&!ui?ds(h,P,{pointsonly:!un}):ds.cancel(),()=>{ds.cancel()}),[h,P,ln,un,ui,ds]),A.useEffect(()=>{pa&&(a===1||i)&&(console.log(`Version 1 or legacy configuration detected on load. Triggering background preview generation for all configs missing a preview SVG...`),Z(_.current,v.current,2),_.current.forEach(e=>{!e.previewSvg&&e.id!==ll.current&&(console.log(`Triggering background preview generation for: ${e.name}`),J.current?.postMessage({type:`generate`,inputConfig:e.config,requestId:`background-preview-${e.id}`,options:{debug:!0,svg:!0}}))}))},[pa,a,i]);let ul=A.useMemo(()=>({configInput:h,getRealtimeConfigInput:te,updateRealtimeConfigInput:ee,setConfigInput:ic,configs:s,activeConfigId:l,activeConfigName:rl,isPreview:d,documentVersion:C,getDocumentVersion:D,selectConfig:ac,createNewConfig:oc,renameConfig:sc,duplicateConfig:cc,deleteConfig:lc,loadPreview:uc,savePreviewConfig:hc,pruneDeletedConfigs:gc,injectionInput:P,setInjectionInput:ue,processInput:ds,generateNow:nc,error:de,setError:F,clearError:uo,deprecationWarning:fe,clearWarning:fo,skippedWarning:me,clearSkippedWarning:po,info:ge,setInfo:_e,clearInfo:mo,results:ri,hasRawResults:et!==null,resultsVersion:rt,setResultsVersion:it,showSettings:ui,setShowSettings:di,isBulkDownloadOpen:fi,setIsBulkDownloadOpen:pi,showSideNav:hi,setShowSideNav:oa,showConfig:sa,setShowConfig:ca,showDownloads:la,setShowDownloads:da,debug:H,setDebug:er,autoGen:ln,setAutoGen:tr,autoGen3D:un,setAutoGen3D:nr,kicanvasPreview:dn,setKicanvasPreview:rr,stlPreview:fn,setStlPreview:ir,autorouting:ar,setAutorouting:lr,autoroutingSettings:K,setAutoroutingSettings:ur,resetAutoroutingSettings:dr,routedPcbs:ot,routedExposedNames:ii,routingJobs:ft,routingNotices:mt,routingWarning:oi,clearRoutingWarning:ni,isRouting:ai,startAutoroute:_r,cancelAutoroute:ei,deleteRoutedPcb:ti,sendUsageMetrics:U,setSendUsageMetrics:ci,isGenerating:fa,setIsGenerating:q,isJscadConverting:no,currentConflict:il,handleConflictResolution:ol,handleConflictCancel:sl}),[h,te,ee,ic,s,l,rl,d,C,D,ac,oc,sc,cc,lc,fi,uc,hc,gc,P,ue,ds,nc,de,F,uo,fe,fo,me,po,ge,_e,mo,ri,et,rt,it,ui,di,hi,oa,sa,ca,la,da,H,er,ln,tr,un,nr,dn,rr,fn,ir,ar,lr,K,ur,dr,ot,ii,ft,mt,oi,ni,ai,_r,ei,ti,U,ci,fa,q,no,il,ol,sl]);return X.jsx(fc.Provider,{value:ul,children:r})},il=()=>A.useContext(fc),al=({className:e,"data-testid":t,"aria-label":n})=>{let r=il(),i=A.useRef(null),{configInput:a,updateRealtimeConfigInput:o,setConfigInput:s,injectionInput:c,generateNow:l,setError:u,activeConfigId:d,isPreview:f,documentVersion:p=0,getDocumentVersion:m=()=>p}=r??{configInput:void 0,setConfigInput:(e=>{}),updateRealtimeConfigInput:e=>{},injectionInput:void 0,generateNow:(async()=>{}),setError:e=>{},activeConfigId:null,isPreview:!1,documentVersion:0,getDocumentVersion:()=>0},h=A.useRef({updateRealtimeConfigInput:o,setConfigInput:s,injectionInput:c,generateNow:l,setError:u,getDocumentVersion:m});h.current={updateRealtimeConfigInput:o,setConfigInput:s,injectionInput:c,generateNow:l,setError:u,getDocumentVersion:m};let g=A.useRef((0,ne.default)((e,t)=>{h.current.getDocumentVersion()===t&&h.current.setConfigInput(e)},500)).current;A.useEffect(()=>()=>{g.cancel()},[g,d,f,p]),A.useEffect(()=>{if(i.current){if(i.current.hasTextFocus())return;let e=i.current.getValue();a!==void 0&&a!==e&&i.current.setValue(a)}},[a]);let _=A.useCallback(e=>{if(e===void 0)return;let t=h.current.getDocumentVersion();o(e),g(e,t)},[g,o]);return r?X.jsx(`div`,{className:e,"data-testid":t,"aria-label":n,children:X.jsx(E,{height:`100%`,defaultLanguage:`yaml`,language:`yaml`,onChange:_,onMount:(e,t)=>{i.current=e,e.onDidBlurEditorText(()=>{g.flush()}),e.addAction({id:`generate-config`,label:`Generate`,keybindings:[t.KeyMod.CtrlCmd|t.KeyCode.Enter],run:()=>{let{updateRealtimeConfigInput:t,setConfigInput:n,injectionInput:r,generateNow:i,setError:a}=h.current,o=e.getValue();g.cancel(),t(o),n(o),R(`shortcut_used`,{action:`generate`}),i(o,r,{pointsonly:!1,isManual:!0}).catch(B(a,`Failed to generate`))}})},defaultValue:a??``,theme:`ergogen-theme`},`${f?`preview`:d||`preview`}-${p}`)}):null},ol=`const svg = require('../svg');

module.exports = svg.outline([
    ""  // Add your SVG path(s) here
]);`,sl=(e,t)=>e===`outline`&&(e=>/^\s*</.test(e))(t)?`.svg`:`.js`,cl=({className:e,options:t,injection:n,setInjection:r,"data-testid":i,"aria-label":a})=>{let o=il(),s=e=>{e&&r({...n,content:e})};if(!o)return null;let c=sl(n.type,n.content)===`.svg`?`xml`:`javascript`;return X.jsx(ll,{className:e,"data-testid":i,"aria-label":a,children:X.jsx(E,{height:`100%`,language:c,onChange:s,value:n.content,theme:`ergogen-theme`,options:t})})},ll=S.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  margin-left: 0.5rem;
`,Q={colors:{accent:`#28a745`,accentDark:`#1e8e1e`,accentDarker:`#1e7e34`,accentSecondary:`#239923`,background:`#222222`,backgroundLight:`#2a2a2a`,backgroundLighter:`#333333`,border:`#3f3f3f`,borderLight:`#c1c1c1`,text:`#ffffff`,textDark:`#ccc`,textDarker:`#aaa`,textDarkest:`#666`,error:`#ff6d6d`,errorDark:`#a31111`,warning:`hsl(45, 100%, 90%)`,warningDark:`hsl(32, 79%, 40%)`,warningIcon:`hsl(45, 100%, 55%)`,info:`hsl(206, 94%, 92%)`,infoDark:`hsl(206, 100%, 30%)`,success:`hsl(120, 73%, 92%)`,successDark:`hsl(120, 50%, 35%)`,white:`#fff`,buttonHover:`#3f3f3f`,buttonSecondaryHover:`#676767`,badgeFootprint:`#007bff`,badgeOutline:`#e83e8c`,badgeTemplate:`#fd7e14`,resizeHandleTint:`#e6e1ff`},fonts:{body:`'Roboto', sans-serif`,code:`source-code-pro, Menlo, Monaco, Consolas, 'Courier New', monospace`},fontSizes:{xs:`0.4rem`,sm:`0.8rem`,base:`1rem`,lg:`1.2rem`,xl:`2.5rem`,iconSmall:`13px`,iconMedium:`16px`,iconLarge:`24px`,bodySmall:`13px`,bodyMedium:`1rem`,bodyLarge:`1.2rem`,h1:`2.5rem`,h2:`2rem`,h3:`1.5rem`},fontWeights:{regular:400,semiBold:600,bold:700},spacing:{buttonGap:`10px`},buttonSizes:{large:{padding:`1rem 2rem`,fontSize:`1rem`},medium:{padding:`0.7rem 1.4rem`,fontSize:`1rem`},small:{padding:`8px 12px`,fontSize:`0.8rem`},icon:{padding:`8px 12px`,fontSize:`0.4rem`}}},ul=e(p()),dl=260,fl=8,pl=6,ml=S.button`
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
    font-size: ${Q.fontSizes.iconMedium};
  }
`,hl=S.div`
  position: fixed;
  z-index: 1100;
  width: min(${dl}px, 100vw - ${16}px);
  box-sizing: border-box;
  padding: 0.5rem 0.75rem;
  border-radius: 6px;
  border: 1px solid ${Q.colors.border};
  background-color: ${Q.colors.backgroundLighter};
  color: ${Q.colors.text};
  font-family: ${Q.fonts.body};
  font-size: ${Q.fontSizes.bodySmall};
  line-height: 1.4;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
`,gl=e=>{let t=Math.min(dl,window.innerWidth-16),n=e.left+e.width/2-t/2,r=Math.max(fl,Math.min(n,window.innerWidth-t-fl));return e.top>window.innerHeight/2?{left:r,bottom:window.innerHeight-e.top+pl}:{left:r,top:e.bottom+pl}},_l=({label:e,icon:t,color:n,children:r})=>{let[i,a]=A.useState(null),o=A.useRef(null),s=A.useRef(null),c=A.useRef(null),l=A.useId(),u=i!==null,d=()=>{o.current&&a(gl(o.current.getBoundingClientRect()))},f=()=>a(null);return O(o,e=>{s.current?.contains(e.target)||f()}),g(`Escape`,()=>a(null)),T(`scroll`,u?f:null,window,{capture:!0}),T(`resize`,u?f:null,window),X.jsxs(X.Fragment,{children:[X.jsx(ml,{ref:o,type:`button`,"aria-label":e,"aria-expanded":u,"aria-describedby":l,$color:n,onPointerEnter:e=>{e.pointerType===`mouse`&&d()},onPointerLeave:e=>{e.pointerType===`mouse`&&f()},onPointerDown:e=>{c.current={pointerType:e.pointerType,wasOpen:u}},onClick:()=>{let e=c.current;c.current=null,e?.pointerType===`mouse`?d():(e?e.wasOpen:u)?f():d()},onFocus:d,onBlur:f,children:X.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:t})}),ul.createPortal(X.jsx(hl,{ref:s,id:l,role:`tooltip`,hidden:!u,style:i??void 0,children:r}),document.body)]})},eu=n`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,tu={stale:`This file was generated from a previous version of the output or autorouting settings. Refresh it to route the current board.`,orphaned:`This file was generated from a previous version of the output, and its source board is no longer in the output (it was removed, or PCB generation is off). It can only be deleted.`},nu=S.div`
  display: flex;
  flex-wrap: ${e=>e.$wrap?`wrap`:`nowrap`};
  justify-content: space-between;
  align-items: center;
  padding-bottom: 0.75rem;

  @media (max-width: 639px) {
    padding-bottom: 0.75rem;
  }
`,ru=S.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${Q.fontSizes.bodySmall};
  cursor: ${e=>e.$hasPreview?`pointer`:`default`};
  border-bottom: ${e=>e.$active?`2px solid ${Q.colors.accent}`:`2px solid transparent`};
  border-top: 2px solid transparent;
  opacity: ${e=>e.$disabled?.5:1};
  color: ${e=>e.$disabled||e.$stale?Q.colors.textDarker:Q.colors.white};
`,iu=S.div`
  white-space: nowrap;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  margin-left: auto;
  gap: ${Q.spacing.buttonGap};
  align-items: center;
`,au=S.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: ${Q.spacing.buttonGap};
  align-items: center;
`,ou=S.a`
  background-color: ${Q.colors.background};
  border: none;
  border-radius: 6px;
  color: ${Q.colors.white};
  display: flex;
  align-items: center;
  padding: 4px 6px;
  text-decoration: none;
  cursor: pointer;
  font-size: ${Q.fontSizes.bodySmall};
  line-height: 16px;
  height: 28px;

  .material-symbols-outlined {
    font-size: ${Q.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${Q.colors.buttonHover};
  }
`,su=S.button`
  background-color: ${Q.colors.background};
  border: none;
  border-radius: 6px;
  color: ${Q.colors.white};
  display: flex;
  align-items: center;
  padding: 4px 6px;
  cursor: pointer;
  font-size: ${Q.fontSizes.bodySmall};
  line-height: 16px;
  height: 28px;

  .material-symbols-outlined {
    font-size: ${Q.fontSizes.iconMedium} !important;
  }

  &:hover:not(:disabled) {
    background-color: ${Q.colors.buttonHover};
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  &[aria-busy='true'] .material-symbols-outlined {
    animation: ${eu} 1s linear infinite;
  }
`,cu=S.span`
  font-size: ${Q.fontSizes.bodySmall};
  color: ${Q.colors.textDarker};
  white-space: normal;
  text-align: right;
`,lu=S.a`
  background-color: ${Q.colors.background};
  border: none;
  border-radius: 6px;
  color: ${Q.colors.white};
  display: flex;
  align-items: center;
  padding: 4px 6px;
  text-decoration: none;
  cursor: not-allowed;
  font-size: ${Q.fontSizes.bodySmall};
  line-height: 16px;
  height: 28px;
  opacity: 0.5;

  .material-symbols-outlined {
    font-size: ${Q.fontSizes.iconMedium} !important;
    animation: ${eu} 1s linear infinite;
  }
`,uu=({fileName:e,extension:t,content:n,preview:r,setPreview:i,previewKey:a,pending:o,freshness:s,onAutoroute:c,autorouteDisabled:l,onRefresh:u,onDelete:d,onCancel:f,progressLabel:p,"data-testid":m})=>{let h=`${e}.${t}`,g=o??(t===`stl`&&!n),_=g||t===`kicad_pcb`&&!r,v=()=>{if(g)return;R(`download_button_clicked`,{download_type:t,source:`downloads_panel`});let r=document.createElement(`a`),i=new Blob([n],{type:`octet/stream`}),a=URL.createObjectURL(i);r.href=a,r.download=`${e}.${t}`,document.body.appendChild(r);try{r.click()}finally{document.body.removeChild(r),URL.revokeObjectURL(a)}},y=()=>{r&&!_&&i(r)},b=m?`${m}-${t}`:void 0;return X.jsxs(nu,{"data-testid":b,$wrap:!!(s||p||c||u||d||f),children:[X.jsxs(ru,{$active:a===r?.key,$hasPreview:!!r,$disabled:_,$stale:s!==void 0,onClick:y,"data-testid":b&&`${b}-preview`,children:[e,`.`,t]}),X.jsxs(iu,{children:[p&&X.jsx(cu,{children:p}),X.jsxs(au,{children:[s&&X.jsx(_l,{label:`Why ${h} is out of date`,icon:`warning`,color:Q.colors.warningIcon,children:tu[s]}),c&&X.jsx(su,{type:`button`,onClick:c,disabled:l!==void 0,"aria-busy":l===`busy`||void 0,title:l===`unsupported`?`Requires the kicad8 template`:void 0,"aria-label":`Autoroute ${h}`,children:X.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:l===`busy`?`progress_activity`:`route`})}),u&&X.jsx(su,{type:`button`,onClick:u,"aria-label":`Refresh ${h}`,children:X.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:`refresh`})}),d&&X.jsx(su,{type:`button`,onClick:d,"aria-label":`Delete ${h}`,children:X.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:`delete`})}),f&&X.jsx(su,{type:`button`,onClick:f,"aria-label":`Cancel autorouting ${h}`,children:X.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:`close`})}),g?X.jsx(lu,{"aria-label":`${o?`Routing`:`Generating`} ${h}`,"data-testid":b&&`${b}-loading`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`progress_activity`})}):X.jsx(ou,{onClick:v,"aria-label":`Download ${e}.${t}`,"data-testid":b&&`${b}-download`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`download`})})]})]})]})},du=S.h3`
  font-size: ${Q.fontSizes.base};
  font-weight: ${Q.fontWeights.semiBold};
  color: ${Q.colors.white};
  margin: 0 0 1rem;

  @media (max-width: 639px) {
    display: none;
  }
`,fu=S.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow-y: auto;
  padding: 1rem;

  @media (max-width: 639px) {
    padding: 0.5rem;
  }
`,pu=S.div`
  font-size: ${Q.fontSizes.sm};
  color: ${Q.colors.textDarkest};
  font-style: italic;
  padding: 0.5rem 0;
`,mu=e=>e.replaceAll(` `,`\xA0`),hu=e=>{if(e.state===`queued`)return`Queued`;let{phase:t,pass:n=0,conflicts:r=0,netsRouted:i=0,netsTotal:a}=e;if(t===`prepare`)return`Preparing`;if(t===`finalize`)return`Finalizing`;if(a===void 0)return`Routing`;let o=`${i}/${a} nets`;if(n<=1)return o;let s=[`Pass ${n}`,(e=>e===0?`no conflicts`:e===1?`1 conflict`:`${e} conflicts`)(r)];return i<a&&s.push(o),s.map(mu).join(` · `)},gu=({setPreview:e,previewKey:t,"data-testid":n})=>{let r=[],i=il();if(!i)return null;let{configInput:a,results:o}=i;if(o?.demo&&r.push({rowKey:`meta:raw.txt`,fileName:`raw`,extension:`txt`,content:a??``,previewKey:`raw`,preview:{key:`raw`,extension:`txt`,content:a??``}},{rowKey:`meta:canonical.yaml`,fileName:`canonical`,extension:`yaml`,content:k.dump(o.canonical),previewKey:`canonical`,preview:{key:`canonical`,extension:`yaml`,content:k.dump(o.canonical)}},{rowKey:`demo:demo.dxf`,fileName:`demo`,extension:`dxf`,content:o.demo?.dxf??``,previewKey:`demo.svg`,preview:{key:`demo.svg`,extension:`svg`,content:o.demo?.svg??``}},{rowKey:`meta:points.yaml`,fileName:`points`,extension:`yaml`,content:k.dump(o.points),previewKey:`points`,preview:{key:`points`,extension:`yaml`,content:k.dump(o.points)}},{rowKey:`meta:units.yaml`,fileName:`units`,extension:`yaml`,content:k.dump(o.units),previewKey:`units`,preview:{key:`units`,extension:`yaml`,content:k.dump(o.units)}}),o?.outlines)for(let[e,t]of Object.entries(o.outlines))r.push({rowKey:`outline:${e}.dxf`,fileName:e,extension:`dxf`,content:t.dxf??``,previewKey:`outlines.${e}.svg`,preview:{key:`outlines.${e}.svg`,extension:`svg`,content:t.svg??``}});if(o?.cases){for(let[e,t]of Object.entries(o.cases))if(r.push({rowKey:`case:${e}.jscad`,fileName:e,extension:`jscad`,content:t.jscad??``,previewKey:`cases.${e}`,preview:{key:`cases.${e}`,extension:`jscad`,content:t.jscad??``}}),i.stlPreview&&t.jscad){let n=!!t.stl;r.push({rowKey:`case:${e}.stl`,fileName:e,extension:`stl`,content:t.stl??``,previewKey:n?`cases.${e}.stl`:``,preview:n?{key:`cases.${e}.stl`,extension:`stl`,content:t.stl??``}:void 0})}}let s=(e,t)=>{let n=String(t).match(/version "?([0-9]+)"?/),r=n&&n.length>1?Number(n[1]):-1;return{rowKey:`pcb:${e}.kicad_pcb`,fileName:e,extension:`kicad_pcb`,content:t,previewKey:i.kicanvasPreview&&r>20240101?`pcbs.${e}`:``,preview:i.kicanvasPreview&&r>20240101?{key:`pcbs.${e}`,extension:`kicad_pcb`,content:t}:void 0}};if(i.autorouting)r.push(...td(i,s));else for(let[e,t]of Object.entries(o?.pcbs??{}))r.push(s(e,t));let c=r.filter(e=>!(!i.debug&&(e.fileName.startsWith(`_`)||{units:`yaml`,points:`yaml`,canonical:`yaml`,raw:`txt`}[e.fileName]===e.extension||i.stlPreview&&e.extension===`jscad`)));return X.jsxs(fu,{"data-testid":n,children:[X.jsx(du,{children:`Outputs`}),c.length>0?_u(c).map(({key:r,row:i})=>X.jsx(uu,{...i,setPreview:e,previewKey:t,"data-testid":n&&`${n}-${i.fileName}`},r)):X.jsx(pu,{children:`No outputs`})]})},_u=e=>{let t=new Map;return e.map(({rowKey:e,...n})=>{let r=(t.get(e)??0)+1;return t.set(e,r),{key:r===1?e:`${e}#${r}`,row:n}})},ed=e=>`routed:${e}.kicad_pcb`,td=(e,t)=>{let{results:n,debug:r,routedPcbs:i,routedExposedNames:a,routingJobs:o,autoroutingSettings:s,startAutoroute:c,cancelAutoroute:l,deleteRoutedPcb:u}=e,d=new Map(Object.entries(a).map(([e,t])=>[t,e])),f=Object.entries(n?.pcbs??{}),p=Object.fromEntries(f.filter(([e])=>!d.has(e))),m=fs(s),h=Object.values(o),g=e=>({pending:!0,progressLabel:hu(e),onCancel:()=>l(e.routedName)}),_=e=>({rowKey:ed(e.routedName),fileName:e.routedName,extension:`kicad_pcb`,content:``,...g(e)}),v=e=>!Object.hasOwn(i,e.routedName),y=[];for(let[n,a]of f){let s=d.get(n);if(s===void 0){let e=pa(n,i,a),r=h.some(e=>e.sourceName===n);y.push(e===`none`?t(n,a):{...t(n,a),onAutoroute:()=>c(n),autorouteDisabled:e===`unsupported`?`unsupported`:r?`busy`:void 0}),y.push(...h.filter(e=>e.sourceName===n&&v(e)).map(_));continue}let l=i[s],f=o[s],b={...t(n,a),rowKey:ed(s)};if(f){y.push({...b,...g(f)});continue}if(!l)continue;let x=no(l,e.hasRawResults?p:void 0,m),S=x===`fresh`?void 0:x;if(y.push({...b,freshness:S,onRefresh:x===`stale`&&p[l.sourceName]?()=>c(l.sourceName):void 0,onDelete:()=>u(s)}),r)for(let{extension:e,text:t,key:n}of[{extension:`dsn`,text:l.dsn,key:`pcbDsns.${l.sourceName}`},{extension:`ses`,text:l.ses,key:`pcbSess.${l.sourceName}`}])y.push({rowKey:`companion:${l.sourceName}.${e}`,fileName:l.sourceName,extension:e,content:t,previewKey:n,preview:{key:n,extension:e,content:t},freshness:S})}return y.push(...h.filter(e=>!Object.hasOwn(p,e.sourceName)&&v(e)).map(_)),y},nd=S.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem;
`,rd=S.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${Q.fontSizes.bodySmall};
  cursor: pointer;
  border-bottom: ${e=>e.$active?`2px solid ${Q.colors.accent}`:`2px solid transparent`};
  border-top: 2px solid transparent;
`,id=S.div`
  white-space: nowrap;
  display: flex;
  gap: 6px;
  align-items: center;
`,ad=i`
  background-color: ${Q.colors.background};
  border: none;
  border-radius: 6px;
  color: ${Q.colors.white};
  display: flex;
  align-items: center;
  padding: 4px 6px;
  text-decoration: none;
  cursor: pointer;
  font-size: ${Q.fontSizes.bodySmall};
  line-height: 16px;
  gap: 6px;

  .material-symbols-outlined {
    font-size: ${Q.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${Q.colors.buttonHover};
  }
`,od=S.a`
  ${ad}
`,sd=S.a`
  ${ad}

  @media (min-width: 640px) {
    display: none;
  }
`,cd=({injection:e,setInjectionToEdit:t,deleteInjection:n,previewKey:r,"data-testid":i})=>{let[a,o]=A.useState(``);A.useEffect(()=>{let t=window.URL.createObjectURL(new Blob([e.content],{type:`octet/stream`}));return o(t),()=>{window.URL.revokeObjectURL(t)}},[e.content]);let s=e.name.split(`/`).reverse()[0]+sl(e.type,e.content);return X.jsxs(nd,{"data-testid":i,children:[X.jsx(rd,{"data-testid":i&&`${i}-name`,$active:r===e.name,onClick:()=>t(e),children:e.name}),X.jsxs(id,{children:[X.jsx(sd,{href:`#`,onClick:n=>{n.preventDefault(),t(e)},"aria-label":`edit injection ${e.name}`,"data-testid":i&&`${i}-edit`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`edit`})}),X.jsx(od,{href:`#`,onClick:t=>{t.preventDefault(),n(e)},"aria-label":`delete injection ${e.name}`,"data-testid":i&&`${i}-delete`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`delete`})}),X.jsx(od,{target:`_blank`,rel:`noopener noreferrer`,download:s,href:a||void 0,"aria-label":`download injection ${e.name}`,"data-testid":i&&`${i}-download`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`download`})})]})]})},ld=S.button`
  background-color: ${Q.colors.accentSecondary};
  transition: background-color 0.15s ease-in-out;
  border: none;
  border-radius: 6px;
  color: ${Q.colors.white};
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  cursor: pointer;
  height: 34px;
  font-family: ${Q.fonts.body};
  flex-grow: 1;

  .material-symbols-outlined {
    font-size: ${Q.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${Q.colors.accentDark};
  }
`,ud=S.button`
  display: inline-block;
  border: none;
  padding: ${Q.buttonSizes.large.padding};
  margin: 0;
  text-decoration: none;
  background-color: ${Q.colors.accent};
  border-radius: 0.25rem;
  transition:
    color 0.15s ease-in-out,
    background-color 0.15s ease-in-out,
    border-color 0.15s ease-in-out,
    box-shadow 0.15s ease-in-out;
  color: ${Q.colors.white};
  font-family: ${Q.fonts.body};
  font-size: ${Q.buttonSizes.large.fontSize};
  cursor: pointer;
  text-align: center;
  -webkit-appearance: none;
  -moz-appearance: none;

  &:hover {
    background-color: ${Q.colors.accentDark};
    border-color: ${Q.colors.accentDarker};
  }

  &:active {
    transform: scale(0.98);
    outline: 2px solid ${Q.colors.white};
    outline-offset: -5px;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,dd=S(ud)`
  padding: ${Q.buttonSizes.medium.padding};
  font-size: ${Q.buttonSizes.medium.fontSize};
`,fd=S(ud)`
  padding: ${Q.buttonSizes.small.padding};
  font-size: ${Q.buttonSizes.small.fontSize};
`,pd=S(ud)`
  padding: ${Q.buttonSizes.icon.padding};
  font-size: ${Q.buttonSizes.icon.fontSize};
`,$=({size:e=`large`,...t})=>{switch(e){case`icon`:return X.jsx(pd,{...t});case`sm`:case`small`:return X.jsx(fd,{...t});case`md`:case`medium`:return X.jsx(dd,{...t});default:return X.jsx(ud,{...t})}},md=({injectionName:e,injectionType:t,onResolve:n,onCancel:r,"data-testid":i})=>{let[a,o]=A.useState(!1),s=t.charAt(0).toUpperCase()+t.slice(1);return X.jsx(hd,{"data-testid":i,children:X.jsxs(gd,{"data-testid":i&&`${i}-box`,children:[X.jsxs(_d,{children:[s,` Conflict`]}),X.jsxs(ef,{children:[`A `,t,` with the name `,X.jsx(`strong`,{children:e}),` `,`already exists.`,X.jsx(`br`,{}),`How would you like to resolve this conflict?`]}),X.jsxs(tf,{children:[X.jsx(nf,{type:`checkbox`,id:`apply-to-all`,checked:a,onChange:e=>o(e.target.checked),"data-testid":i&&`${i}-apply-to-all`,"aria-label":`Apply this choice to all conflicts`}),X.jsx(rf,{$checked:a,onClick:()=>o(!a),role:`checkbox`,"aria-checked":a}),X.jsx(`label`,{htmlFor:`apply-to-all`,children:`Apply to all conflicts`})]}),X.jsxs(af,{children:[X.jsx($,{onClick:()=>n(`skip`,a),size:`medium`,"data-testid":i&&`${i}-skip`,"aria-label":`Skip this ${t}`,children:`Skip`}),X.jsx($,{onClick:()=>n(`overwrite`,a),size:`medium`,"data-testid":i&&`${i}-overwrite`,"aria-label":`Overwrite existing ${t}`,children:`Overwrite`}),X.jsx($,{onClick:()=>n(`keep-both`,a),size:`medium`,"data-testid":i&&`${i}-keep-both`,"aria-label":`Keep both ${t}s`,children:`Keep Both`})]}),X.jsx(of,{onClick:r,size:`small`,"data-testid":i&&`${i}-cancel`,"aria-label":`Cancel loading`,children:`Cancel`})]})})},hd=S.div`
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
`,gd=S.div`
  background-color: ${Q.colors.backgroundLight};
  border: 1px solid ${Q.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
`,_d=S.h2`
  margin: 0 0 1rem 0;
  font-size: ${Q.fontSizes.h3};
  color: ${Q.colors.text};
`,ef=S.p`
  margin: 0 0 1.5rem 0;
  font-size: ${Q.fontSizes.base};
  color: ${Q.colors.textDark};
  line-height: 1.5;

  strong {
    color: ${Q.colors.accent};
  }
`,tf=S.div`
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
  gap: 0.75rem;

  label {
    cursor: pointer;
    font-size: ${Q.fontSizes.base};
    color: ${Q.colors.textDark};
    user-select: none;
  }
`,nf=S.input`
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
`,rf=S.div`
  position: relative;
  width: 44px;
  height: 22px;
  background-color: ${e=>e.$checked?Q.colors.accent:Q.colors.backgroundLighter};
  border: 1px solid ${Q.colors.border};
  border-radius: 11px;
  cursor: pointer;
  transition: background-color 0.2s ease-in-out;

  &::after {
    content: '';
    position: absolute;
    top: 2px;
    left: ${e=>e.$checked?`24px`:`2px`};
    width: 16px;
    height: 16px;
    background-color: ${Q.colors.text};
    border-radius: 50%;
    transition: left 0.2s ease-in-out;
  }
`,af=S.div`
  display: flex;
  gap: 0.75rem;
  justify-content: space-between;
  margin-bottom: 1rem;
`,of=S($)`
  width: 100%;
  background-color: ${Q.colors.backgroundLighter};
  color: ${Q.colors.textDark};

  &:hover {
    background-color: ${Q.colors.buttonHover};
  }
`,sf=S.h3`
  font-size: ${Q.fontSizes.base};
  font-weight: ${Q.fontWeights.semiBold};
  color: ${Q.colors.white};
  margin: 1.5rem 0.5rem 1rem 0.5rem;
`,cf=S.div`
  display: flex;
  margin-left: 0.5rem;
  margin-left: 0.5rem;
  gap: 8px;
  margin-top: 0.5rem;
`,lf=S(ld)`
  flex-grow: 0;
  width: 34px;
  padding: 0;
`,uf=S.div`
  display: flex;
  margin-left: 0.5rem;
  flex-direction: column;
  flex-grow: 1;
  gap: 0.5rem;
`,df=S.div`
  display: flex;
  margin-left: 0.5rem;
  border-bottom: 1px solid ${Q.colors.border};
  margin-left: 0.5rem;
  gap: 16px;
`,ff=S.button`
  background: none;
  border: none;
  color: ${e=>e.$active?Q.colors.text:Q.colors.textDark};
  padding: 0.75rem 0;
  cursor: pointer;
  font-size: ${Q.fontSizes.bodySmall};
  font-weight: ${Q.fontWeights.semiBold};
  border-bottom: 2px solid
    ${e=>e.$active?Q.colors.accent:`transparent`};
  transition: all 0.2s ease-in-out;

  &:hover {
    color: ${Q.colors.text};
  }
`,pf=({setInjectionToEdit:e,deleteInjection:t,injectionToEdit:n,onInjectionSelect:r,"data-testid":i})=>{let a=[],o=[],s=[],c=A.useRef(null),l=A.useRef(null),u=A.useCallback(e=>{l.current=e,e&&(e.setAttribute(`webkitdirectory`,``),e.setAttribute(`directory`,``))},[]),d=il(),[f,p]=A.useState(`footprint`),[m,h]=A.useState(`footprints`),{currentConflict:g,processInjectionsWithConflictResolution:_,handleConflictResolution:v,handleConflictCancel:y}=pn({setInjectionInput:e=>d?.setInjectionInput(e),setConfigInput:e=>d?.setConfigInput(e),generateNow:async(e,t,n)=>{await d?.generateNow(e,t,n)},getCurrentInjections:()=>d?.injectionInput||[],setError:e=>d?.setError(e)});if(!d)return null;let{injectionInput:b}=d;if(b&&Array.isArray(b)&&b.length>0){for(let[e,t]of b.entries())if(H(t)){let[n,r,i]=t,c=s;n===`footprint`?c=a:n===`outline`&&(c=o),c.push({key:e,type:n,name:r,content:i})}}let x=()=>{let t=d?.injectionInput?.length||0,n={key:t,type:`footprint`,name:`custom_footprint_${t+1}`,content:`module.exports = {
  params: {
    designator: '',
  },
  body: p => \`\`
}`};R(`injection_created`,{injection_type:`footprint`}),e(n),r&&r()},S=()=>{let t=d?.injectionInput?.length||0,n={key:t,type:`outline`,name:`custom_outline_${t+1}`,content:ol};R(`injection_created`,{injection_type:`outline`}),e(n),r&&r()},C=()=>{let t=d?.injectionInput?.length||0,n={key:t,type:`template`,name:`custom_template_${t+1}`,content:`const m = require('makerjs')
const version = require('../../package.json').version

module.exports = {
    convert_outline: (model, layer) => {
        return \`\`;  // Return your converted outlines
    },
    body: params => {
        return \`\`;  // Add your template text here
    }
}`};R(`injection_created`,{injection_type:`template`}),e(n),r&&r()},w=e=>e.name.endsWith(`.js`)||f===`outline`&&e.name.endsWith(`.svg`),T=async e=>{let t=e.target.files;if(!t||t.length===0)return;let n=[];for(let e of t)if(w(e)){let t=await e.text(),r=e.name.replace(/\.(js|svg)$/,``);n.push([f,r,t])}n.length>0&&(R(`injection_uploaded`,{injection_type:f,source:`file`,file_count:n.length}),await _(n,d.configInput||``)),e.target.value=``},E=async e=>{let t=e.target.files;if(!t||t.length===0)return;let n=[];for(let e of t)if(w(e)){let t=await e.text(),r=e.webkitRelativePath.split(`/`);r.shift();let i=r.join(`/`).replace(/\.(js|svg)$/,``);n.push([f,i,t])}n.length>0&&(R(`injection_uploaded`,{injection_type:f,source:`folder`,file_count:n.length}),await _(n,d.configInput||``)),e.target.value=``},D=B(d.setError,`Failed to load the custom libraries`);return X.jsxs(uf,{"data-testid":i,children:[g&&X.jsx(md,{injectionName:g.name,injectionType:g.type,onResolve:(e,t)=>{v(e,t).catch(B(d.setError,`Failed to resolve the library conflict`))},onCancel:y,"data-testid":`conflict-resolution-dialog`}),X.jsx(sf,{children:`Custom Libraries`}),X.jsxs(df,{children:[X.jsx(ff,{$active:m===`footprints`,onClick:()=>{h(`footprints`),p(`footprint`)},"data-testid":`tab-footprints`,children:`Footprints`}),W(`outlines`)&&X.jsx(ff,{$active:m===`outlines`,onClick:()=>{h(`outlines`),p(`outline`)},"data-testid":`tab-outlines`,children:`Outlines`}),W(`templates`)&&X.jsx(ff,{$active:m===`templates`,onClick:()=>{h(`templates`),p(`template`)},"data-testid":`tab-templates`,children:`Templates`})]}),m===`footprints`&&X.jsxs(X.Fragment,{children:[a.map(a=>X.jsx(cd,{injection:a,setInjectionToEdit:t=>{R(`injection_editor_opened`,{injection_type:t.type}),e(t),r&&r()},deleteInjection:t,previewKey:n.name,"data-testid":i&&`${i}-${a.name}`},a.key)),X.jsxs(cf,{children:[X.jsx(ld,{onClick:x,"data-testid":`add-footprint`,"aria-label":`Add new custom footprint`,title:`Add footprint`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`add`})}),X.jsx(lf,{onClick:()=>{p(`footprint`),setTimeout(()=>c.current?.click(),0)},"data-testid":`load-footprint-files`,"aria-label":`Load custom footprint files`,title:`Load footprint files`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`upload_file`})}),X.jsx(lf,{onClick:()=>{p(`footprint`),setTimeout(()=>l.current?.click(),0)},"data-testid":`load-footprint-folder`,"aria-label":`Load custom footprint folder`,title:`Load footprint folder`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`drive_folder_upload`})})]})]}),m===`outlines`&&W(`outlines`)&&X.jsxs(X.Fragment,{children:[o.map(a=>X.jsx(cd,{injection:a,setInjectionToEdit:t=>{R(`injection_editor_opened`,{injection_type:t.type}),e(t),r&&r()},deleteInjection:t,previewKey:n.name,"data-testid":i&&`${i}-${a.name}`},a.key)),X.jsxs(cf,{children:[X.jsx(ld,{onClick:S,"data-testid":`add-outline`,"aria-label":`Add new custom outline`,title:`Add outline`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`add`})}),X.jsx(lf,{onClick:()=>{p(`outline`),setTimeout(()=>c.current?.click(),0)},"data-testid":`load-outline-files`,"aria-label":`Load custom outline files`,title:`Load outline files`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`upload_file`})}),X.jsx(lf,{onClick:()=>{p(`outline`),setTimeout(()=>l.current?.click(),0)},"data-testid":`load-outline-folder`,"aria-label":`Load custom outline folder`,title:`Load outline folder`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`drive_folder_upload`})})]})]}),m===`templates`&&W(`templates`)&&X.jsxs(X.Fragment,{children:[s.map(a=>X.jsx(cd,{injection:a,setInjectionToEdit:t=>{R(`injection_editor_opened`,{injection_type:L(t.type)}),e(t),r&&r()},deleteInjection:t,previewKey:n.name,"data-testid":i&&`${i}-${a.name}`},a.key)),X.jsxs(cf,{children:[X.jsx(ld,{onClick:C,"data-testid":`add-template`,"aria-label":`Add new custom template`,title:`Add template`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`add`})}),X.jsx(lf,{onClick:()=>{p(`template`),setTimeout(()=>c.current?.click(),0)},"data-testid":`load-template-files`,"aria-label":`Load custom template files`,title:`Load template files`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`upload_file`})}),X.jsx(lf,{onClick:()=>{p(`template`),setTimeout(()=>l.current?.click(),0)},"data-testid":`load-template-folder`,"aria-label":`Load custom template folder`,title:`Load template folder`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`drive_folder_upload`})})]})]}),X.jsx(`input`,{type:`file`,ref:c,onChange:e=>{T(e).catch(D)},accept:f===`outline`?`.js,.svg`:`.js`,multiple:!0,"aria-label":`Upload custom library files`,style:{display:`none`}}),X.jsx(`input`,{type:`file`,ref:u,onChange:e=>{E(e).catch(D)},accept:f===`outline`?`.js,.svg`:`.js`,"aria-label":`Upload custom library folder`,style:{display:`none`}})]})},mf=C(),hf=S.img`
  filter: invert();
  -webkit-user-drag: none;
  -khtml-user-drag: none;
  -moz-user-drag: none;
  -o-user-drag: none;
  user-drag: none;
`,gf=S(mf.PanZoom)`
  overflow: hidden;
  height: 100%;

  &:focus-visible {
    outline: none;
  }
`,_f=({svg:e,width:t,height:n,"aria-label":r,"data-testid":i})=>X.jsx(gf,{enableBoundingBox:!0,minZoom:.8,maxZoom:5,"aria-label":r,"data-testid":i,children:X.jsx(hf,{width:t||`100%`,height:n||`100%`,src:`data:image/svg+xml;utf8,${encodeURIComponent(e)}`,alt:`Ergogen SVG Output preview`,draggable:`false`})}),ep=({content:e,language:t,className:n,height:r,options:i,"aria-label":a,"data-testid":o})=>X.jsx(`div`,{className:n,"aria-label":a,"data-testid":o,children:X.jsx(c,{height:r||`80vh`,language:t,value:e,theme:`ergogen-theme`,options:i||{readOnly:!0}})}),tp=`modulepreload`,np={},rp={},ip=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},ap=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e){return`/`+e}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return ip(np,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?rp[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:tp,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete rp[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(rp[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},op=A.lazy(()=>ap(()=>import(`./PcbPreview-BLL2-uMb.js`),__vite__mapDeps([0,1,2]))),sp=A.lazy(()=>ap(()=>import(`./StlPreview-XriGndgn.js`),__vite__mapDeps([3,1,2,4]))),cp=S.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: 100%;
  background-color: ${Q.colors.background};
`,lp=S.img`
  width: 96px;
  height: 96px;
  opacity: 0.12;
  filter: grayscale(100%);
  -webkit-user-drag: none;
  user-drag: none;
`,up=S.span`
  color: ${Q.colors.textDarkest};
  font-size: ${Q.fontSizes.sm};
  margin-top: 1rem;
  font-family: ${Q.fonts.body};
  user-select: none;
`,dp=()=>X.jsxs(cp,{children:[X.jsx(lp,{src:`/ergogen.png`,alt:`Ergogen Logo`,draggable:`false`}),X.jsx(up,{children:`Loading preview...`})]}),fp=({previewExtension:e,previewContent:t,previewKey:n,width:r=`100%`,height:i=`100%`,className:a,"data-testid":o,"aria-label":s})=>!t||typeof t==`string`&&t===``||t instanceof ArrayBuffer&&t.byteLength===0||ArrayBuffer.isView(t)&&t.byteLength===0?X.jsx(cp,{className:a,"data-testid":o,"aria-label":s,children:X.jsx(lp,{src:`/ergogen.png`,alt:`Ergogen Logo`,draggable:`false`})}):X.jsx(`div`,{className:a,"data-testid":o,"aria-label":s,children:(e=>{switch(e){case`svg`:return X.jsx(_f,{svg:t,width:r,height:i,"aria-label":s||`SVG preview for ${n}`,"data-testid":o&&`${o}-svg`});case`yaml`:return X.jsx(ep,{language:`yaml`,content:t,"aria-label":s||`YAML preview for ${n}`,"data-testid":o&&`${o}-yaml`});case`txt`:return X.jsx(ep,{language:`text`,content:t,"aria-label":s||`Text preview for ${n}`,"data-testid":o&&`${o}-txt`});case`dsn`:case`ses`:return X.jsx(ep,{language:`text`,content:t,"aria-label":s||`Text preview for ${n}`});case`jscad`:return X.jsx(ep,{language:`javascript`,content:t,"aria-label":s||`JSCAD code preview for ${n}`,"data-testid":o&&`${o}-jscad-text`});case`kicad_pcb`:return X.jsx(A.Suspense,{fallback:X.jsx(dp,{}),children:X.jsx(op,{pcb:t,"aria-label":s||`PCB preview for ${n}`,"data-testid":o&&`${o}-pcb`})});case`stl`:return X.jsx(A.Suspense,{fallback:X.jsx(dp,{}),children:X.jsx(sp,{stl:t,"aria-label":s||`STL preview for ${n}`,"data-testid":o&&`${o}-stl`})});default:return`No preview available`}})(e)}),pp=({children:e,initialWidth:t=300,minWidth:n=10,maxWidth:r=`100%`,side:i=`left`,style:a,"data-testid":o})=>{let[s,c]=A.useState(t),l=A.useRef(!1),u=A.useRef(0),d=A.useRef(t),f=A.useRef(null),p=e=>{if(typeof e==`string`&&e.includes(`%`)){let t=parseFloat(e)/100;return window.innerWidth*t}return typeof e==`string`&&e.includes(`px`)?parseFloat(e):typeof e==`number`?e:1/0};A.useEffect(()=>{let e=e=>{if(!l.current)return;let t=i===`left`?e.clientX-u.current:u.current-e.clientX,a=d.current+t,o=p(r);c(Math.max(n,Math.min(a,o)))},t=()=>{l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)},a=e=>{if(!l.current)return;e.preventDefault();let t=e.touches[0];if(!t)return;let a=i===`left`?t.clientX-u.current:u.current-t.clientX,o=d.current+a,s=p(r);c(Math.max(n,Math.min(o,s)))},o=()=>{l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)};return window.addEventListener(`mousemove`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`touchmove`,a,{passive:!1}),window.addEventListener(`touchend`,o),window.addEventListener(`touchcancel`,o),()=>{window.removeEventListener(`mousemove`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`touchmove`,a),window.removeEventListener(`touchend`,o),window.removeEventListener(`touchcancel`,o),l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)}},[n,r,i]);let m=e=>{e.preventDefault(),e.stopPropagation();let t=`touches`in e?e.touches[0]:e;t&&(l.current=!0,d.current=s,u.current=t.clientX,document.body.style.cursor=`col-resize`,document.body.style.userSelect=`none`)};return X.jsxs(mp,{ref:f,$side:i,style:{width:`${s}px`,...a},"data-testid":o,children:[e,X.jsx(hp,{$side:i,onMouseDown:m,onTouchStart:m,"data-testid":o&&`${o}-resize-handle`})]})},mp=S.div`
  position: relative;
  flex-shrink: 0;
  flex-grow: 0;
  height: 100%;
  overflow: visible;
  border-right: ${e=>e.$side===`left`?`1px solid ${Q.colors.border}`:`none`};
  border-left: ${e=>e.$side===`right`?`1px solid ${Q.colors.border}`:`none`};

  @media (max-width: 639px) {
    width: 100% !important;
    border-right: none;
    border-left: none;
  }
`,hp=S.div`
  position: absolute;
  top: 0;
  ${e=>e.$side===`left`?`right: -4px;`:`left: -4px;`}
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
  --active-color: ${Q.colors.accent};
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
      ${Q.colors.resizeHandleTint} 10%,
      transparent
    );
    transition:
      height 0.2s cubic-bezier(0.2, 1.7, 0.3, 1) var(--transition-delay),
      background-color 0.2s ease var(--transition-delay);
    pointer-events: none;
    box-shadow:
      0 -8px 0 0 ${Q.colors.backgroundLight},
      0 8px 0 0 ${Q.colors.backgroundLight};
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
`,gp=(e,t)=>{if(t===null)return null;if(e===``)return t;if(typeof t!=`object`)return;let[n=``,...r]=e.split(`.`);return Object.prototype.hasOwnProperty.call(t,n)?gp(r.join(`.`),t[n]):void 0},_p=new Map([[`raw`,`raw`],[`canonical`,`canonical`],[`demo.svg`,`demo`],[`points`,`points`],[`units`,`units`]]),em=[[`outlines.`,`outline`],[`cases.`,`case`],[`pcbs.`,`pcb`]],tm=(e,t,n,r=``)=>{let i=t,a=n,o=null;(e||[`kicad_pcb`,`dsn`,`ses`].includes(a))&&(o=gp(i,e??{}))===void 0&&i!==`demo.svg`&&(i=`demo.svg`,a=`svg`,o=gp(i,e));let s=``;switch(a){case`svg`:case`kicad_pcb`:case`dsn`:case`ses`:s=typeof o==`string`?o:``;break;case`stl`:s=typeof o==`string`||o instanceof ArrayBuffer||ArrayBuffer.isView(o)?o:``;break;case`jscad`:s=typeof o?.jscad==`string`?o.jscad:``;break;case`yaml`:s=k.dump(o);break;case`txt`:s=r;break;default:s=``}return{key:i,extension:a,content:s}};function nm(){if(typeof navigator<`u`){if(`userAgentData`in navigator&&navigator.userAgentData){let e=navigator.userAgentData;if(e.platform&&/mac/i.test(e.platform))return!0}if(/Mac|iPhone|iPad|iPod/i.test(navigator.userAgent))return!0}return!1}var rm=S.input.attrs(e=>({type:`text`,$size:e.$size||`0.5em`}))`
  font-size: ${Q.fontSizes.base};
  background-color: ${Q.colors.backgroundLighter};
  border: 1px solid ${Q.colors.border};
  border-radius: 6px;
  padding: 0.75rem 1rem;
  color: ${Q.colors.text};
  font-family: ${Q.fonts.body};
  outline: none;
  transition: border-color 0.15s ease-in-out;
  /* here we use the dynamically computed prop */
  margin: ${e=>e.$size};

  &:focus {
    border-color: ${Q.colors.accent};
  }

  &::selection {
    background-color: ${Q.colors.accent};
    color: ${Q.colors.white};
  }
`,im=S.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`,am=S.label`
  display: flex;
  flex-direction: column;
  flex: 1;
  cursor: ${e=>e.$disabled?`not-allowed`:`pointer`};
  user-select: none;
  text-align: left;
`,om=S.span`
  color: ${Q.colors.text};
  font-size: ${Q.fontSizes.base};
  font-weight: ${Q.fontWeights.semiBold};
`,sm=S.span`
  color: ${Q.colors.textDarker};
  font-size: ${Q.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,cm=S.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,lm=S.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: ${e=>e.$disabled?`not-allowed`:`pointer`};
  opacity: ${e=>e.$disabled?.5:1};
`,um=S.input`
  opacity: 0;
  width: 0;
  height: 0;
`,dm=S.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?Q.colors.accent:Q.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,fm=S.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?`18px`:`2px`};
  width: 16px;
  height: 16px;
  background-color: ${Q.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,pm=({optionId:e,label:t,description:n,setSelected:r,checked:i,disabled:a=!1,"aria-label":o})=>X.jsxs(im,{children:[X.jsxs(am,{htmlFor:e,$disabled:a,children:[X.jsx(om,{children:t}),n&&X.jsx(sm,{children:n})]}),X.jsx(cm,{children:X.jsxs(lm,{$disabled:a,htmlFor:e,children:[X.jsx(um,{type:`checkbox`,id:e,checked:i,disabled:a,onChange:e=>r(e.target.checked),"data-testid":`option-${e}`,"aria-label":o}),X.jsx(dm,{$checked:i}),X.jsx(fm,{$checked:i})]})})]}),mm=S.button`
  background-color: transparent;
  transition:
    color 0.15s ease-in-out,
    background-color 0.15s ease-in-out,
    border-color 0.15s ease-in-out,
    box-shadow 0.15s ease-in-out;
  border: 1px solid ${Q.colors.border};
  border-radius: 6px;
  color: ${Q.colors.white};
  display: flex;
  align-items: center;
  padding: 8px 12px;
  text-decoration: none;
  cursor: pointer;
  font-size: ${Q.fontSizes.bodySmall};
  line-height: 16px;
  gap: 6px;
  height: 34px;
  font-family: ${Q.fonts.body};

  .material-symbols-outlined {
    font-size: ${Q.fontSizes.iconMedium} !important;
  }

  &:hover,
  &.active {
    background-color: ${Q.colors.buttonHover};
  }
`,hm=S.h4`
  font-size: ${Q.fontSizes.sm};
  font-weight: ${Q.fontWeights.semiBold};
  color: ${Q.colors.textDarker};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 1.5rem 0.5rem 0.5rem 0.5rem;

  &:first-of-type {
    margin-top: 0.5rem;
  }
`,gm=S.div`
  background-color: ${Q.colors.backgroundLight};
  border: 1px solid ${Q.colors.border};
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  margin-bottom: 1rem;
  width: 100%;

  & > div {
    border-bottom: 1px solid ${Q.colors.border};
    &:last-child {
      border-bottom: none;
    }
  }
`,_m=S.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`,eh=S.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  user-select: none;
  text-align: left;
`,th=S.span`
  color: ${Q.colors.text};
  font-size: ${Q.fontSizes.base};
  font-weight: ${Q.fontWeights.semiBold};
`,nh=S.span`
  color: ${Q.colors.textDarker};
  font-size: ${Q.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,rh=S(nh)`
  color: ${Q.colors.warningDark};
`,ih=S.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,ah=({isAvailable:e,isInstalled:t,isInstalling:n,onInstall:r})=>{let i,a;return t?(i=X.jsx(nh,{children:`The application is installed and available offline.`}),a=X.jsx($,{size:`sm`,disabled:!0,"data-testid":`pwa-installed-button`,children:`Installed`})):e?(i=X.jsx(nh,{children:`Install the app locally to access it offline without network connectivity.`}),a=n?X.jsx($,{size:`sm`,disabled:!0,"data-testid":`pwa-installing-button`,children:`Installing...`}):X.jsx($,{size:`sm`,onClick:r,"data-testid":`pwa-install-button`,children:`Install App`})):(i=X.jsx(rh,{children:`PWA installation is not supported by your browser or environment.`}),a=X.jsx($,{size:`sm`,disabled:!0,"data-testid":`pwa-unavailable-button`,children:`Unavailable`})),X.jsxs(_m,{children:[X.jsxs(eh,{children:[X.jsx(th,{children:`Offline App`}),i]}),X.jsx(ih,{children:a})]})},oh=w(),sh=(e,t,n,r)=>{let i={config:e,...t&&t.length>0?{injections:t}:{},guiVersion:n||`0.23.3`,ergogenVersion:r||ue(`github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935`)},a=JSON.stringify(i);return(0,oh.compressToEncodedURIComponent)(a)},ch=e=>{let t=new URLSearchParams(window.location.search).get(`debug`)!==null;try{let n=(0,oh.decompressFromEncodedURIComponent)(e),r;if(!n)return console.error(`[Share] DECODE_ERROR: Failed to decompress encoded string`),{success:!1,error:`DECODE_ERROR`,message:`The shared configuration link is invalid or corrupted. The encoded data could not be decompressed.`};try{r=JSON.parse(n)}catch(e){return console.error(`[Share] DECODE_ERROR: Failed to parse decompressed JSON`,{parseError:e,decompressedLength:n.length,decompressedPreview:n.substring(0,100)}),{success:!1,error:`DECODE_ERROR`,message:`The shared configuration link is invalid or corrupted. The decompressed data is not valid JSON.`}}if(!r||typeof r!=`object`||!(`config`in r)||typeof r.config!=`string`)return console.error(`[Share] VALIDATION_ERROR: Invalid object structure`,{parsed:r,hasConfig:r&&typeof r==`object`&&`config`in r,configType:r&&typeof r==`object`&&`config`in r?typeof r.config:`N/A`}),{success:!1,error:`VALIDATION_ERROR`,message:`The shared configuration link does not contain a valid configuration. The decoded data is missing required fields or has an invalid structure.`};let i=r;return i.guiVersion&&typeof i.guiVersion==`string`||(i.guiVersion=`0.9.0`),i.ergogenVersion&&typeof i.ergogenVersion==`string`||(i.ergogenVersion=`github:ergogen/ergogen#v4.2.1`),`injections`in i&&i.injections!==void 0&&(!Array.isArray(i.injections)||!i.injections.every(e=>Array.isArray(e)&&e.length===3&&typeof e[0]==`string`&&typeof e[1]==`string`&&typeof e[2]==`string`))?(console.error(`[Share] VALIDATION_ERROR: Invalid injections structure`,{injections:i.injections,isArray:Array.isArray(i.injections)}),{success:!1,error:`VALIDATION_ERROR`,message:`The shared configuration link contains invalid injections data. Injections must be an array of [type, name, content] tuples.`}):(t&&console.log(`[Share] DEBUG: Decoded configuration object`,{configLength:i.config.length,hasInjections:i.injections!==void 0,injectionsCount:i.injections?.length??0,fullObject:i}),{success:!0,config:i})}catch(e){return console.error(`[Share] DECODE_ERROR: Unexpected error during decoding`,{error:e,errorMessage:e instanceof Error?e.message:String(e),errorStack:e instanceof Error?e.stack:void 0}),{success:!1,error:`DECODE_ERROR`,message:`The shared configuration link is invalid or corrupted. An unexpected error occurred while decoding.`}}},lh=e=>{let{config:t,injections:n,canonical:r}=e,i=n;r&&n&&n.length>0&&(i=fh(n,dh(r)));let a=sh(t,i&&i.length>0?i:void 0);return`${window.location.origin+window.location.pathname}#${a}`},uh=()=>{let e=window.location.hash;return!e||e.length<=1?null:ch(e.substring(1))},dh=e=>{let t=new Set,n=new Set,r=new Set;if(!e||typeof e!=`object`)return{footprints:t,templates:n,outlines:r};if(e.pcbs&&typeof e.pcbs==`object`){for(let r of Object.values(e.pcbs))if(r&&typeof r==`object`&&(typeof r.template==`string`&&n.add(r.template),r.footprints&&typeof r.footprints==`object`))for(let e of Object.values(r.footprints))e&&typeof e.what==`string`&&t.add(e.what)}if(e.outlines&&typeof e.outlines==`object`)for(let t of Object.values(e.outlines)){if(!t||typeof t!=`object`)continue;let e=Array.isArray(t)?t:Object.values(t);for(let t of e){let e=t;e&&typeof e.what==`string`&&r.add(e.what)}}return{footprints:t,templates:n,outlines:r}},fh=(e,t)=>!e||e.length===0?[]:e.filter(e=>{let[n,r]=e,i=e=>r!==void 0&&e.has(r);return n===`footprint`?i(t.footprints):n===`template`?i(t.templates):n!==`outline`||i(t.outlines)}),ph=class extends Error{name=`WorkerRequestError`;reason;constructor(e,t){super(t),this.reason=e}},mh=(e,t)=>{let n=new Map,r=0,i=!1,a=e=>{let t=n.get(e);return n.delete(e),t?.stopTimeout(),t},o=(e,t)=>a(e)?.reject(t),s=(e,t)=>{for(let r of[...n.keys()])o(r,new ph(e,t))};return e.onmessage=({data:e})=>{if(e.requestId!==void 0)a(e.requestId)?.resolve(e);else if(e.type===`error`)for(let t of[...n.keys()])a(t)?.resolve(e)},e.onerror=e=>s(`crashed`,e.message||`Worker crash`),{request:(a,{timeoutMs:s}={})=>{r+=1;let c=`${t}${r}-${Date.now()}`;return{response:new Promise((t,r)=>{if(i){r(new ph(`cancelled`,`The worker was disposed`));return}let l=s===void 0?void 0:AbortSignal.timeout(s),u=()=>o(c,new ph(`timeout`,`The worker did not answer within ${s} ms`));l?.addEventListener(`abort`,u,{once:!0}),n.set(c,{resolve:t,reject:r,stopTimeout:()=>l?.removeEventListener(`abort`,u)});try{e.postMessage({...a,requestId:c})}catch(e){o(c,e)}}),cancel:()=>{o(c,new ph(`cancelled`,`The request was cancelled`))}}},dispose:()=>{i=!0,e.terminate(),s(`cancelled`,`The worker was disposed`)}}},hh=async(e,t,n,r)=>{try{await navigator.clipboard.writeText(e),t(!0),r?.(),n.current&&clearTimeout(n.current),n.current=setTimeout(()=>{t(!1)},2500)}catch(i){console.error(`Failed to copy shareable URI to clipboard:`,i);try{let i=document.createElement(`textarea`);i.value=e,i.style.position=`fixed`,i.style.opacity=`0`,document.body.appendChild(i),i.select();let a=document.execCommand(`copy`);if(document.body.removeChild(i),!a){z(`The browser rejected the copy command`,!1,`share_dialog`,`SHARE_LINK_COPY_FAILED`);return}t(!0),r?.(),n.current&&clearTimeout(n.current),n.current=setTimeout(()=>{t(!1)},2500)}catch(e){z(e instanceof Error?e:String(e),!1,`share_dialog`,`SHARE_LINK_COPY_FAILED`)}}},gh=({config:e,injections:t,onClose:n,"data-testid":r})=>{let i=A.useMemo(()=>t||[],[t]),[a,o]=A.useState(1),[s,c]=A.useState(!0),[l,u]=A.useState(!1),[d,f]=A.useState(null),[p,m]=A.useState(``),[h,g]=A.useState([]),[_,v]=A.useState(!1),[y,b]=A.useState(!1),x=A.useRef(null),S=A.useRef(null);A.useEffect(()=>{if(!s||_||i.length===0||a!==1)return;u(!0),f(null);let t=re();if(!t){f(`Could not initialize background worker.`),z(`The browser cannot start a worker`,!1,`share_dialog`,`GENERATION_WORKER_FAILED`),u(!1);return}let n=mh(t,`share-analysis-`),r=e=>{if(e.type===`success`){let{footprints:t,templates:n,outlines:r}=dh(e.results?.canonical),a=i.filter(H).map(([e,i,a])=>{let o;return o=e===`footprint`?t.has(i):e===`template`?n.has(i):e!==`outline`||r.has(i),{type:e,name:i,content:a,checked:o,isEligible:o}}).filter(e=>e.isEligible).map(({type:e,name:t,content:n,checked:r})=>({type:e,name:t,content:n,checked:r}));g(a),v(!0)}else{let t=e.error||`Failed to analyze configuration.`;f(t),z(t,!1,`share_dialog`,e.code)}u(!1),n.dispose()},o=e=>{e instanceof ph&&e.reason===`cancelled`||(f(`Worker encountered an error during analysis.`),z(e instanceof Error?e.message:String(e),!1,`share_dialog`,`GENERATION_WORKER_FAILED`),u(!1),n.dispose())},{response:c}=n.request({type:`generate`,inputConfig:e,injectionInput:i,options:{debug:!0}});return c.then(r,o),n.dispose},[s,_,i,e,a]);let C=A.useRef(0);C.current=s?h.filter(e=>e.checked).length:0;let w=A.useCallback(e=>{R(`share_link_copied`,{has_injections:C.current>0,injections_count:C.current,source:e})},[]);A.useEffect(()=>{a===2&&p&&hh(p,b,S,()=>{w(`auto`)})},[p,a,w]),A.useEffect(()=>{let e=e=>{e.key===`Escape`&&n()};return window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`keydown`,e)}},[n]),A.useEffect(()=>{a===2&&x.current&&(x.current.focus(),x.current.select())},[a]),A.useEffect(()=>{let e=S;return()=>{e.current&&clearTimeout(e.current)}},[]);let T=e=>{g(t=>t.map((t,n)=>n===e?{...t,checked:!t.checked}:t))};return X.jsx(_h,{"data-testid":r,onClick:e=>{e.target===e.currentTarget&&n()},children:X.jsxs(eg,{"data-testid":r&&`${r}-box`,onClick:e=>e.stopPropagation(),children:[X.jsx(tg,{onClick:n,"data-testid":r&&`${r}-close`,"aria-label":`Close dialog`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})}),a===1?X.jsxs(X.Fragment,{children:[X.jsx(ng,{children:`Share Configuration`}),X.jsx(rg,{children:`Configure what content should be included when sharing your keyboard design.`}),X.jsx(ig,{children:X.jsxs(ag,{htmlFor:`include-libraries-toggle`,children:[X.jsx(og,{id:`include-libraries-toggle`,type:`checkbox`,checked:s,onChange:e=>{let t=e.target.checked;c(t),t||(u(!1),f(null))},"aria-label":`Include custom libraries`}),X.jsx(sg,{$checked:s}),X.jsx(`span`,{children:`Include custom libraries`})]})}),s&&X.jsxs(X.Fragment,{children:[l&&X.jsxs(cg,{children:[X.jsx(lg,{}),X.jsx(`span`,{children:`Analyzing configuration...`})]}),d&&X.jsx(ug,{children:d}),!l&&!d&&i.length===0&&X.jsx(dg,{children:`No custom libraries loaded.`}),!l&&!d&&i.length>0&&h.length===0&&X.jsx(dg,{children:`No custom footprints or libraries are used in this configuration.`}),!l&&!d&&h.length>0&&X.jsx(fg,{children:h.map((e,t)=>X.jsxs(pg,{children:[X.jsx(mg,{id:`injection-${e.name}`,type:`checkbox`,checked:e.checked,onChange:()=>T(t),"aria-label":e.name}),X.jsx(gg,{$type:e.type,children:e.type}),X.jsx(hg,{htmlFor:`injection-${e.name}`,children:e.name})]},`${e.type}-${e.name}`))})]}),X.jsx(t_,{children:X.jsx(_g,{onClick:()=>{let t=s?h.filter(e=>e.checked):[],n=lh({config:e,injections:t.length>0?t.map(e=>[e.type,e.name,e.content]):void 0});m(n),o(2)},disabled:l,children:`Share`})})]}):X.jsxs(X.Fragment,{children:[X.jsx(ng,{children:`Shareable Configuration Link`}),X.jsx(rg,{children:`Share this link with others to let them view and use your keyboard configuration, including all of your custom footprints.`}),X.jsxs(e_,{children:[X.jsx(n_,{ref:x,type:`text`,value:p,readOnly:!0,"data-testid":r&&`${r}-input`,"aria-label":`Share link`}),X.jsx(t_,{children:X.jsxs(r_,{onClick:()=>{hh(p,b,S,()=>{w(`button`)})},"data-testid":r&&`${r}-copy`,"aria-label":y?`Link copied`:`Copy link`,children:[X.jsx(`span`,{className:`material-symbols-outlined`,children:y?`check`:`content_copy`}),y?`Link copied`:`Copy link`]})})]})]})]})})},_h=S.div`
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
`,eg=S.div`
  background-color: ${Q.colors.backgroundLight};
  border: 1px solid ${Q.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 600px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  position: relative;
`,tg=S.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: none;
  border: none;
  color: ${Q.colors.textDark};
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
    font-size: ${Q.fontSizes.iconLarge};
  }

  &:hover {
    background-color: ${Q.colors.buttonHover};
    color: ${Q.colors.text};
  }
`,ng=S.h2`
  margin: 0 0 1rem 0;
  font-size: ${Q.fontSizes.h3};
  color: ${Q.colors.text};
  padding-right: 3rem;
`,rg=S.p`
  margin: 0 0 1.5rem 0;
  font-size: ${Q.fontSizes.base};
  color: ${Q.colors.textDark};
  line-height: 1.5;
`,ig=S.div`
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
`,ag=S.label`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  user-select: none;
  font-family: ${Q.fonts.body};
  font-size: ${Q.fontSizes.base};
  color: ${Q.colors.text};
`,og=S.input`
  opacity: 0;
  width: 0;
  height: 0;
  position: absolute;
`,sg=S.span`
  position: relative;
  display: inline-block;
  width: 44px;
  height: 22px;
  background-color: ${e=>e.$checked?Q.colors.accent:Q.colors.backgroundLighter};
  border: 1px solid ${Q.colors.border};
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
    background-color: ${Q.colors.white};
    border-radius: 50%;
    transition: transform 0.2s ease;
    transform: ${e=>e.$checked?`translateX(22px)`:`translateX(0)`};
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
  }
`,cg=S.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 1.5rem 0;
  color: ${Q.colors.textDark};
`,lg=S.div`
  width: 20px;
  height: 20px;
  border: 2px solid ${Q.colors.border};
  border-top: 2px solid ${Q.colors.accent};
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
`,ug=S.p`
  color: ${Q.colors.error};
  font-size: ${Q.fontSizes.sm};
  margin: 1rem 0;
  padding: 0.75rem;
  background-color: ${Q.colors.errorDark}22;
  border: 1px solid ${Q.colors.error};
  border-radius: 6px;
`,dg=S.p`
  color: ${Q.colors.textDarker};
  font-size: ${Q.fontSizes.sm};
  margin: 1rem 0;
  font-style: italic;
`,fg=S.div`
  max-height: 200px;
  overflow-y: auto;
  border: 1px solid ${Q.colors.border};
  border-radius: 6px;
  background-color: ${Q.colors.backgroundLighter};
  margin: 1rem 0 1.5rem 0;
  padding: 0.5rem;
`,pg=S.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem;
  border-radius: 4px;
  transition: background-color 0.15s ease;

  &:hover {
    background-color: ${Q.colors.backgroundLight};
  }
`,mg=S.input`
  cursor: pointer;
  width: 16px;
  height: 16px;
  accent-color: ${Q.colors.accent};
`,hg=S.label`
  cursor: pointer;
  flex: 1;
  color: ${Q.colors.text};
  font-size: ${Q.fontSizes.sm};
  user-select: none;
`,gg=S.span`
  font-size: ${Q.fontSizes.xs};
  font-weight: ${Q.fontWeights.bold};
  padding: 2px 6px;
  border-radius: 4px;
  text-transform: uppercase;
  color: ${Q.colors.white};
  background-color: ${e=>{switch(e.$type){case`footprint`:return Q.colors.badgeFootprint;case`outline`:return Q.colors.badgeOutline;case`template`:return Q.colors.badgeTemplate;default:return Q.colors.border}}};
`,_g=S.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  background-color: ${Q.colors.accent};
  border: none;
  border-radius: 6px;
  padding: 0.75rem 1.5rem;
  color: ${Q.colors.white};
  font-family: ${Q.fonts.body};
  font-size: ${Q.fontSizes.base};
  font-weight: ${Q.fontWeights.semiBold};
  cursor: pointer;
  transition:
    background-color 0.15s ease-in-out,
    transform 0.15s ease-in-out;
  margin-top: 1rem;

  &:hover {
    background-color: ${Q.colors.accentDark};
  }

  &:active {
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,e_=S.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: stretch;
`,t_=S.div`
  display: flex;
  justify-content: center;
  width: 100%;

  @media (min-width: 500px) {
    width: auto;
  }
`,n_=S.input`
  flex: 1;
  background-color: ${Q.colors.backgroundLighter};
  border: 1px solid ${Q.colors.border};
  border-radius: 6px;
  padding: 0.75rem 1rem;
  color: ${Q.colors.text};
  font-family: ${Q.fonts.body};
  font-size: ${Q.fontSizes.base};
  outline: none;
  transition: border-color 0.15s ease-in-out;

  &:focus {
    border-color: ${Q.colors.accent};
  }

  &::selection {
    background-color: ${Q.colors.accent};
    color: ${Q.colors.white};
  }
`,r_=S.button`
  white-space: nowrap;
  flex-shrink: 0;
  width: 125px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  background-color: ${Q.colors.accent};
  border: none;
  border-radius: 6px;
  padding: 0.75rem 1rem;
  color: ${Q.colors.white};
  font-family: ${Q.fonts.body};
  font-size: ${Q.fontSizes.base};
  cursor: pointer;
  transition:
    background-color 0.15s ease-in-out,
    transform 0.15s ease-in-out;

  .material-symbols-outlined {
    font-size: ${Q.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${Q.colors.accentDark};
  }

  &:active {
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,i_=[{key:`trackWidthMm`,label:`Track width`},{key:`clearanceMm`,label:`Clearance`},{key:`viaDiameterMm`,label:`Via diameter`},{key:`viaDrillMm`,label:`Via drill`},{key:`edgeClearanceMm`,label:`Edge clearance`},{key:`holeClearanceMm`,label:`Hole clearance`},{key:`minNeckWidthMm`,label:`Min neck width`},{key:`minTrackWidthMm`,label:`Min track width`},{key:`minClearanceMm`,label:`Min clearance`},{key:`minViaDiameterMm`,label:`Min via diameter`},{key:`minViaDrillMm`,label:`Min via drill`}],a_=[{key:`maxPasses`,label:`Max passes`,min:1,max:2e3},{key:`timeLimitSeconds`,label:`Time limit (s)`,min:10,max:1800},{key:`seed`,label:`Seed`,min:0,max:0x7fffffff}],o_=e=>{let t=e.toFixed(2);return Number(t)===e?t:String(e)},s_=e=>({...Object.fromEntries(i_.map(({key:t})=>[t,o_(e[t])])),...Object.fromEntries(a_.map(({key:t})=>[t,String(e[t])])),extraRulesJson:e.extraRulesJson}),c_=e=>e.trim()===``?NaN:Number(e),l_=e=>Math.round(e*1e3),u_=e=>{let t={},n={};for(let{key:r,label:i}of i_){let a=c_(e[r]);Number.isFinite(a)&&l_(a)>=1?n[r]=a:t[r]=`${i} must be a number of at least 0.001 mm.`}for(let{key:r,label:i,min:a,max:o}of a_){let s=c_(e[r]);Number.isInteger(s)&&s>=a&&s<=o?n[r]=s:t[r]=`${i} must be a whole number from ${a} to ${o}.`}let{viaDrillMm:r,viaDiameterMm:i,minViaDrillMm:a,minViaDiameterMm:o}=n;r!==void 0&&i!==void 0&&l_(r)>=l_(i)&&(t.viaDrillMm=`The via drill must be smaller than the via diameter.`),a!==void 0&&o!==void 0&&l_(a)>=l_(o)&&(t.minViaDrillMm=`The min via drill must be smaller than the min via diameter.`);let{minNeckWidthMm:s,trackWidthMm:c}=n;s!==void 0&&c!==void 0&&s>c&&(t.minNeckWidthMm=`The min neck width must not be wider than the track width.`);let l=ds(e.extraRulesJson).error;return l!==void 0&&(t.extraRulesJson=l),Object.keys(t).length>0?{errors:t}:{settings:{...n,extraRulesJson:e.extraRulesJson},errors:t}},d_=S.p`
  margin: 0;
  padding: 0.75rem 1rem 0;
  color: ${Q.colors.textDarker};
  font-size: ${Q.fontSizes.sm};
  line-height: 1.4;
`,f_=S.h5`
  margin: 0;
  padding: 0.75rem 1rem 0;
  color: ${Q.colors.text};
  font-size: ${Q.fontSizes.sm};
  font-weight: ${Q.fontWeights.semiBold};
`,p_=S.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
  gap: 0.75rem;
  padding: 0.5rem 1rem 0;
`,m_=S.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
`,h_=S.label`
  color: ${Q.colors.textDark};
  font-size: ${Q.fontSizes.sm};
`,g_=`
  box-sizing: border-box;
  width: 100%;
  padding: 0.35rem 0.5rem;
  border-radius: 4px;
  border: 1px solid ${Q.colors.border};
  background-color: ${Q.colors.background};
  color: ${Q.colors.text};
  font-size: ${Q.fontSizes.bodySmall};

  &[aria-invalid='true'] {
    border-color: ${Q.colors.error};
  }
`,__=S.input`
  ${g_}
`,e1=S.textarea`
  ${g_}
  min-height: 6rem;
  font-family: ${Q.fonts.code};
  resize: vertical;
`,t1=S.span`
  color: ${Q.colors.error};
  font-size: ${Q.fontSizes.sm};
`,n1=S.details`
  padding: 0.75rem 1rem 0;
  color: ${Q.colors.textDark};
  font-size: ${Q.fontSizes.sm};

  summary {
    cursor: pointer;
    color: ${Q.colors.text};
    font-weight: ${Q.fontWeights.semiBold};
  }

  ${m_} {
    margin-top: 0.5rem;
  }
`,r1=S.div`
  display: flex;
  justify-content: flex-end;
  padding: 0.75rem 1rem;
`,i1=S.button`
  background-color: ${Q.colors.backgroundLighter};
  border: 1px solid ${Q.colors.border};
  border-radius: 6px;
  color: ${Q.colors.text};
  cursor: pointer;
  font-size: ${Q.fontSizes.sm};
  padding: ${Q.buttonSizes.small.padding};

  &:hover {
    background-color: ${Q.colors.buttonHover};
  }
`,a1=({settings:e,onChange:t,onReset:n})=>{let[r,i]=A.useState(()=>s_(e)),a=A.useId(),{errors:o}=u_(r),s=(e,n)=>{let a={...r,[e]:n};i(a);let o=u_(a);o.settings&&t(o.settings)},c=()=>{i(s_(is)),n()},l=(e,t,n)=>{let i=`${a}-${e}`,c=`${i}-error`;return X.jsxs(m_,{children:[X.jsx(h_,{htmlFor:i,children:t}),X.jsx(__,{id:i,type:`number`,inputMode:`decimal`,min:n.min,max:n.max,step:n.step,value:r[e],"aria-invalid":o[e]!==void 0,"aria-describedby":o[e]?c:void 0,onChange:t=>s(e,t.target.value)}),o[e]&&X.jsx(t1,{id:c,children:o[e]})]},e)},u=`${a}-extraRulesJson`;return X.jsxs(gm,{children:[X.jsx(d_,{children:`The rules of the routed tracks and vias. The defaults are the two-layer capabilities of JLCPCB.`}),X.jsx(f_,{children:`Rules (mm)`}),X.jsx(p_,{children:i_.map(({key:e,label:t})=>l(e,t,{min:.001,step:.01}))}),X.jsx(f_,{children:`Router`}),X.jsx(p_,{children:a_.map(({key:e,label:t,min:n,max:r})=>l(e,t,{min:n,max:r,step:1}))}),X.jsxs(n1,{children:[X.jsx(`summary`,{children:`Advanced rules (JSON)`}),X.jsxs(m_,{children:[X.jsx(h_,{htmlFor:u,children:`Autorouter rule options laid over the rules above`}),X.jsx(e1,{id:u,value:r.extraRulesJson,placeholder:`{"allowStackedVias": false}`,spellCheck:!1,"aria-invalid":o.extraRulesJson!==void 0,"aria-describedby":o.extraRulesJson?`${u}-error`:void 0,onChange:e=>s(`extraRulesJson`,e.target.value)}),o.extraRulesJson&&X.jsx(t1,{id:`${u}-error`,children:o.extraRulesJson})]})]}),X.jsx(r1,{children:X.jsx(i1,{type:`button`,onClick:c,children:`Reset to JLCPCB Defaults`})})]})},o1=v(),s1=(e,t)=>{let n=t.replace(/[/\\?%*:|"<>]/g,`_`)||`Untitled`,r=n,i=1;for(;e.has(r);)r=`${n}_${i}`,i++;return e.add(r),r},c1=(e,t)=>{let n=new Map;for(let r of t){let[t=`footprint`,i,a=``]=r;if(i===void 0)continue;let o=`footprints`;t===`outline`?o=`outlines`:t===`template`&&(o=`templates`);let s=e.folder(o);if(s){let e=i.split(`/`),r=e.pop(),c=s,l=o;for(let t of e){let e=`${l}/${t}`,r=n.get(e);r||(r=c.folder(t)||c,n.set(e,r)),c=r,l=e}r&&c.file(`${r}${sl(t,a)}`,a)}}},l1=(e,t,n,r,i)=>{if(n.demo?.svg&&e.file(`demo.svg`,n.demo.svg),n.outlines){let t=null;for(let[i,a]of Object.entries(n.outlines))(r||!i.startsWith(`_`))&&(a.dxf||a.svg)&&(t||=e.folder(`outlines`))&&(a.dxf&&t.file(`${i}.dxf`,a.dxf),a.svg&&t.file(`${i}.svg`,a.svg))}if(n.pcbs&&Object.keys(n.pcbs).length>0){let t=e.folder(`pcbs`);if(t){for(let[e,r]of Object.entries(n.pcbs)){let n=e.endsWith(`.kicad_pcb`)?e:`${e}.kicad_pcb`;t.file(n,r)}if(r){for(let[e,r]of Object.entries(n.pcbDsns??{}))t.file(`${e}.dsn`,r);for(let[e,r]of Object.entries(n.pcbSess??{}))t.file(`${e}.ses`,r)}}}if(n.cases){let t=null;for(let[r,a]of Object.entries(n.cases)){let n=!!a.jscad,o=i&&!!a.stl;(n||o)&&(t||=e.folder(`cases`))&&(a.jscad&&t.file(`${r}.jscad`,a.jscad),o&&a.stl&&t.file(`${r}.stl`,a.stl))}}if(r){let r=e.folder(`debug`);if(r){r.file(`raw.txt`,t);for(let[e,t]of Object.entries(n))[`canonical`,`points`,`units`].includes(e)&&r.file(`${e}.yaml`,JSON.stringify(t,null,2))}}},u1=async(e,t)=>{let n=await e.generateAsync({type:`blob`,compression:`DEFLATE`,compressionOptions:{level:9}}),r=new Date().toISOString().replace(/[:.]/g,`-`).split(`T`)[0];(0,o1.saveAs)(n,`${t}-${r}.zip`)},d1=async(e,t,n,r,i)=>{let a=new G.default;a.file(`config.yaml`,t);let o=a.folder(`outputs`);o&&l1(o,t,e,r,i),n&&n.length>0&&c1(a,n),await u1(a,`ergogen`)},f1=S.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${Q.colors.accentSecondary};
  border-radius: 6px;
  padding: 0 0.5em;
  margin-left: 1em;
  font-family: ${Q.fonts.body};
  font-size: ${Q.fontSizes.bodySmall};
  height: 1.7em;
  min-width: 2.2em;
  color: ${Q.colors.white};
  box-sizing: border-box;
  user-select: none;
`,p1=S.div`
  width: 100%;
  height: 3em;
  display: none;
  align-items: center;
  border-bottom: 1px solid ${Q.colors.border};
  flex-direction: row;
  gap: 10px;
  padding: 0 1rem;
  flex-shrink: 0;

  @media (max-width: 639px) {
    display: flex;
    padding: 0 0.5rem;
  }
`,m1=S.div`
  flex-grow: 1;
`,h1=S(mm)`
  display: none;

  @media (max-width: 475px) {
    display: flex;
  }
`,g1=S.button`
  background-color: ${Q.colors.accentSecondary};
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
  font-family: ${Q.fonts.body};
  padding: 8px 12px !important;

  .material-symbols-outlined {
    font-size: ${Q.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${Q.colors.accentDark};
  }
`,_1=S.div`
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  width: 100%;
  flex-grow: 1;
`,e0=S.div`
  display: flex;
  gap: 10px;
  align-items: stretch;
  padding: 10px;

  @media (max-width: 639px) {
    display: none;
  }
`,t0=S.div`
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  height: 100%;
  overflow: hidden;
  padding: 0;
`,n0=S(fp)`
  height: 100%;
`,r0=S.div`
  height: 100%;
  overflow-y: auto;
`,i0=S(al)`
  position: relative;
  flex-grow: 1;
  min-height: 0;
`,a0=S.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
`,o0=S.div`
  height: 100%;
  overflow-y: auto;
  padding: 0.5rem;

  @media (min-width: 640px) {
    padding: 1rem;
  }
`,s0=S.p`
  margin: 0;
  padding: 0 1rem 0.75rem;
  color: ${Q.colors.textDarker};
  font-size: ${Q.fontSizes.sm};
  line-height: 1.4;
`,c0=S.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (min-width: 640px) {
    display: none;
  }
`,l0=S.button`
  background: none;
  border: none;
  color: ${Q.colors.textDark};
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
    font-size: ${Q.fontSizes.iconLarge};
  }

  &:hover {
    background-color: ${Q.colors.buttonHover};
    color: ${Q.colors.text};
  }

  @media (min-width: 640px) {
    display: none;
  }
`,u0=S.div`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100%;
  display: flex;
  flex-direction: row;

  @media (max-width: 639px) {
    width: ${e=>e.$fullWidth?`100%`:`auto`};
  }
`,d0=S.div`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100%;
`,f0=S.div`
  display: flex;
  height: 100%;
  min-height: 0;
  width: 100%;
`,p0=({pwaState:e})=>{let[t,n]=A.useState({key:`demo.svg`,extension:`svg`,content:``}),[r,i]=A.useState(!1),a=e=>{n(e),f?.showConfig||f?.setShowDownloads(!1)},[o,s]=A.useState({key:-1,type:``,name:``,content:``}),[c,l]=A.useState(!1),[u,d]=A.useState(window.innerWidth<=639),f=il();A.useEffect(()=>{let e=()=>{d(window.innerWidth<=639)};return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),D(nm()?`meta+enter`:`ctrl+enter`,e=>{(e?.target)?.closest?.(`.monaco-editor`)||f&&(R(`shortcut_used`,{action:`generate`}),f.generateNow(nc(f),f.injectionInput,{pointsonly:!1,isManual:!0}).catch(B(f.setError,`Failed to generate`)))},{enableOnFormTags:!0,preventDefault:!0,ignoreEventWhen:e=>!!e.target?.closest?.(`.monaco-editor`)}),A.useEffect(()=>{if(o.key===-1||o.name===``||o.content===``)return;let e=[o.type,o.name,o.content],t=[];Array.isArray(f?.injectionInput)&&(t=[...f.injectionInput]);let n=t.length;if(n===0||n===o.key)t.push(e),s({...o,key:n});else{let n=t[o.key];if(!n||n[0]===o.type&&n[1]===o.name&&n[2]===o.content)return;t=t.map((t,n)=>n===o.key?e:t)}f?.setInjectionInput(t)},[f,o]);let p=nc(f),m=tm(f?.results,t.key,t.extension,p),h=A.useRef(null),g=!!f?.results;if(A.useEffect(()=>{if(!g){h.current=null;return}if(!m.key||!m.extension)return;let e=`${m.key}|${m.extension}`;h.current!==e&&(h.current=e,R(`preview_loaded`,{preview_type:m.extension,preview_kind:(e=>_p.get(e)??em.find(([t])=>e.startsWith(t))?.[1]??`other`)(m.key)}))},[m.key,m.extension,g]),!f)return null;let _=e=>{let t={...o,name:e.target.value};s(t)},v=e=>{if(!Array.isArray(f?.injectionInput))return;R(`injection_deleted`,{injection_type:L(e.type)});let t=[...f.injectionInput].filter((t,n)=>n!==e.key);if(f.setInjectionInput(t),o.key===e.key)s({key:-1,type:``,name:``,content:``});else if(o.key>=e.key){let e={...o,key:o.key-1};s(e)}},y=()=>{let e=f.getRealtimeConfigInput?.()??f.configInput;if(e===void 0)return;R(`download_button_clicked`,{download_type:`yaml`,source:`editor`});let t=document.createElement(`a`),n=new Blob([e],{type:`text/yaml`});t.href=URL.createObjectURL(n),t.download=`config.yaml`,document.body.appendChild(t),t.click(),URL.revokeObjectURL(t.href),document.body.removeChild(t)},b=()=>{p&&(R(`share_button_clicked`,{has_injections:!!f.injectionInput?.length,injections_count:f.injectionInput?.length||0,source:`subheader`}),i(!0))},x=()=>{f.results&&p&&!f.isGenerating&&!f.isJscadConverting&&(R(`archive_single_downloaded`,{has_injections:!!f.injectionInput?.length,injections_count:f.injectionInput?.length||0,stored_configs_count:f.configs?.length||0,source:`subheader`}),d1(f.results,p,f.injectionInput,f.debug,f.stlPreview).catch(B(f.setError,`Failed to create the archive`)))},S=()=>{f.generateNow(p,f.injectionInput,{pointsonly:!1,isManual:!0}).catch(B(f.setError,`Failed to generate`))};return X.jsxs(X.Fragment,{children:[r&&X.jsx(gh,{config:p,injections:f.injectionInput||[],onClose:()=>i(!1)}),X.jsxs(t0,{children:[!f.showSettings&&X.jsxs(p1,{children:[X.jsx(mm,{className:f.showConfig?`active`:``,onClick:()=>f.setShowConfig(!0),"aria-label":`Show configuration panel`,"data-testid":`mobile-config-button`,children:`Config`}),X.jsx(mm,{className:f.showConfig?``:`active`,onClick:()=>f.setShowConfig(!1),"aria-label":`Show outputs panel`,"data-testid":`mobile-outputs-button`,children:`Outputs`}),X.jsx(m1,{}),f.showConfig&&X.jsxs(X.Fragment,{children:[X.jsx(g1,{onClick:S,"aria-label":`Generate configuration`,"data-testid":`mobile-generate-button`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`refresh`})}),X.jsx(h1,{onClick:b,disabled:!p,"aria-label":`Share configuration`,"data-testid":`mobile-share-button`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`share`})}),X.jsx(mm,{onClick:y,"aria-label":`Download configuration`,"data-testid":`mobile-download-button`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`download`})})]}),!f.showConfig&&X.jsxs(X.Fragment,{children:[X.jsx(h1,{onClick:x,disabled:f.isGenerating||f.isJscadConverting,"aria-label":`Download archive of all generated files`,"data-testid":`mobile-download-outputs-button`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`archive`})}),X.jsx(mm,{onClick:()=>f.setShowDownloads(!f.showDownloads),"aria-label":f.showDownloads?`Hide downloads panel`:`Show downloads panel`,"data-testid":`mobile-downloads-toggle-button`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:f.showDownloads?`expand_content`:`collapse_content`})})]})]}),X.jsx(f0,{children:f.showSettings?X.jsxs(X.Fragment,{children:[X.jsx(pp,{initialWidth:Math.max(350,window.innerWidth*.15),minWidth:150,maxWidth:`70%`,side:`left`,"data-testid":`settings-panel`,style:{display:c&&u?`none`:void 0},children:X.jsxs(o0,{children:[X.jsxs(a0,{children:[X.jsx(hm,{children:`General`}),X.jsxs(gm,{children:[X.jsx(pm,{optionId:`autogen`,label:`Auto-generate`,description:`Automatically generate new outputs and update previews on changes.`,setSelected:f.setAutoGen,checked:f.autoGen,"aria-label":`Enable auto-generate`}),X.jsx(pm,{optionId:`autogen3d`,label:`Auto-generate PCB & 3D`,description:`Build 3D models and PCB files during generation (can be slow).`,setSelected:f.setAutoGen3D,checked:f.autoGen3D,"aria-label":`Enable auto-generate PCB and 3D (slow)`}),X.jsx(pm,{optionId:`debug`,label:`Debug`,description:`Include debug files in the outputs.`,setSelected:f.setDebug,checked:f.debug,"aria-label":`Enable debug mode`})]}),X.jsx(hm,{children:`Previews (Experimental)`}),X.jsxs(gm,{children:[X.jsx(pm,{optionId:`kicanvasPreview`,label:`KiCad Preview`,description:`Render interactive PCB layouts using KiCanvas.`,setSelected:f.setKicanvasPreview,checked:f.kicanvasPreview,"aria-label":`Enable KiCad preview (experimental)`}),X.jsx(pm,{optionId:`stlPreview`,label:`STL Preview`,description:`Render 3D preview of generated cases.`,setSelected:f.setStlPreview,checked:f.stlPreview,"aria-label":`Enable STL preview (experimental)`})]}),X.jsx(hm,{children:`Experimental`}),X.jsxs(gm,{children:[X.jsx(pm,{optionId:`autorouting`,label:`Autorouting`,description:`Route the tracks of a KiCad 8 PCB in your browser, on demand, with the Autoroute button of the PCB in Outputs.`,setSelected:f.setAutorouting,checked:f.autorouting,"aria-label":`Enable autorouting (experimental)`}),f.autorouting&&!f.autoGen3D&&X.jsx(s0,{children:`With Auto-generate PCB & 3D off, PCBs to route come only from Generate.`})]}),f.autorouting&&X.jsx(a1,{settings:f.autoroutingSettings,onChange:f.setAutoroutingSettings,onReset:f.resetAutoroutingSettings}),X.jsx(hm,{children:`Privacy`}),X.jsx(gm,{children:X.jsx(pm,{optionId:`sendUsageMetrics`,label:`Send Usage Metrics`,description:`Help improve Ergogen Web UI by sharing usage statistics and telemetry. Your configs are not sent.`,setSelected:f.setSendUsageMetrics,checked:f.sendUsageMetrics,disabled:!1,"aria-label":`Send usage metrics`})}),e&&X.jsxs(X.Fragment,{children:[X.jsx(hm,{children:`Offline`}),X.jsx(gm,{children:X.jsx(ah,{isAvailable:e.isAvailable,isInstalled:e.isInstalled,isInstalling:e.isInstalling,onInstall:e.onInstall})})]})]}),X.jsx(pf,{setInjectionToEdit:s,deleteInjection:v,injectionToEdit:o,onInjectionSelect:()=>l(!0),"data-testid":`injections-container`})]})}),X.jsx(u0,{$fullWidth:c&&u,children:X.jsxs(_1,{children:[u&&X.jsxs(c0,{children:[X.jsxs(sf,{as:`h4`,style:{marginTop:0},children:[o.type?o.type.charAt(0).toUpperCase()+o.type.slice(1):`Footprint`,` `,`name`]}),X.jsx(l0,{onClick:()=>{l(!1),s({key:-1,type:``,name:``,content:``})},"aria-label":`Close editor`,"data-testid":`mobile-editor-close`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})})]}),!u&&X.jsxs(sf,{as:`h4`,children:[o.type?o.type.charAt(0).toUpperCase()+o.type.slice(1):`Footprint`,` `,`name`]}),X.jsx(rm,{value:o.name,onChange:_,disabled:o.key===-1,"aria-label":`${o.type?o.type.charAt(0).toUpperCase()+o.type.slice(1):`Footprint`} name`,"data-testid":`footprint-name-input`}),X.jsxs(sf,{as:`h4`,children:[o.type?o.type.charAt(0).toUpperCase()+o.type.slice(1):`Footprint`,` `,`code`]}),X.jsx(cl,{injection:o,setInjection:s,options:{readOnly:o.key===-1}})]})})]}):X.jsxs(X.Fragment,{children:[f.showConfig&&X.jsx(pp,{initialWidth:Math.max(200,window.innerWidth*.33),minWidth:250,maxWidth:`60%`,side:`left`,"data-testid":`config-panel`,children:X.jsxs(_1,{children:[X.jsx(i0,{"data-testid":`config-editor`}),X.jsxs(e0,{children:[X.jsx(ld,{onClick:S,"aria-label":`Generate configuration`,"data-testid":`generate-button`,children:X.jsxs(`span`,{style:{display:`flex`,alignItems:`center`,width:`100%`,justifyContent:`center`},children:[X.jsx(`span`,{children:`Generate`}),X.jsx(f1,{children:X.jsx(X.Fragment,{children:X.jsxs(`span`,{children:[nm()?`⌘`:`Ctrl`,`\xA0⏎`]})})})]})}),X.jsx(mm,{onClick:y,"aria-label":`Download configuration`,"data-testid":`download-config-button`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`download`})})]})]})}),X.jsx(u0,{$fullWidth:!f.showConfig,children:f.showDownloads?X.jsxs(X.Fragment,{children:[X.jsx(d0,{children:X.jsx(n0,{"data-testid":`${m.key}-file-preview`,previewExtension:m.extension,previewKey:`${m.key}-${f.resultsVersion}`,previewContent:m.content})}),X.jsx(pp,{initialWidth:Math.max(150,window.innerWidth*.15),minWidth:105,maxWidth:`30%`,side:`right`,"data-testid":`downloads-panel`,children:X.jsx(r0,{children:X.jsx(gu,{setPreview:a,previewKey:m.key,"data-testid":`downloads-container`})})})]}):X.jsx(d0,{children:X.jsx(n0,{"data-testid":`${m.key}-file-preview`,previewExtension:m.extension,previewKey:`${m.key}-${f.resultsVersion}`,previewContent:m.content})})})]})})]})]})},m0=e=>`meta:
  engine: ${e}
units:
points:
  zones:
    matrix:
outlines:
pcbs:
cases:
`,h0={label:`Empty YAML configuration`,author:`ceoloide`,value:m0(`4.3.0`)},g0=[{label:`Empty configurations`,options:[h0]},{label:`Simple (points only)`,options:[{label:`Absolem`,author:`MrZealot`,value:`meta:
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
    distance: 223.7529778`},{label:`Atreus`,author:`MrZealot`,value:`meta:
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
`}]},{label:`Complete (with pcb)`,options:[{label:`A. Dux`,author:`tapioki`,value:`meta:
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
`},{label:`Corney Island`,author:`ceoloide`,value:`meta:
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
          rotate: 90`},{label:`Sweep-like`,author:`jcmkk3`,value:`meta:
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
`},{label:`Reviung41`,author:`jcmkk3`,value:`meta:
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
`},{label:`Tiny20`,author:`enzocoralc`,value:`meta:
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
`}]},{label:`Miscellaneous`,options:[{label:`Wubbo`,author:`cache.works`,value:`meta:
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
`},{label:`Alpha`,author:`jcmkk3`,value:`meta:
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
`},{label:`Plank`,author:`cache.works`,value:`meta:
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
`},{label:`Curly-45`,author:`peterjc`,value:`meta:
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
`},{label:`Briefs 56`,author:`ceoloide`,value:`# Inspired by the Dygma Sonsei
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
`},{label:`Willy 50`,author:`ceoloide`,value:`# Inspired by the Keychron Orca Echo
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
`}]}],_0=e=>{let t=k.load(e.value),n=t?.meta?.engine??t?.[`meta.engine`];return n===null?void 0:n},ev=(e,t=U())=>{let n=_0(e);return n===void 0||typeof n==`string`&&gn(t,n)},tv=(e=U())=>g0.map(t=>({...t,options:t.options.filter(t=>ev(t,e))})).filter(e=>e.options.length>0),nv=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=e=>{e.target?.result&&typeof e.target.result==`string`?t(e.target.result):n(Error(`Failed to read file as text`))},r.onerror=()=>n(Error(`Failed to read file`)),r.readAsText(e)}),rv=async e=>{let t=e.name.toLowerCase().split(`.`).pop(),n=t===`zip`||t===`ekb`;if(nr(e.size,n),t===`yaml`||t===`yml`||t===`json`)return{config:await nv(e),footprints:[],outlines:[],templates:[]};if(n){let t=await ir(await e.arrayBuffer()),n=t.injections.filter(e=>e.type===`footprint`).map(e=>({name:e.name,content:e.content})),r=t.injections.filter(e=>e.type===`outline`).map(e=>({name:e.name,content:e.content})),i=t.injections.filter(e=>e.type===`template`).map(e=>({name:e.name,content:e.content}));return{config:t.config,footprints:n,outlines:r,templates:i}}throw Error(`Unsupported file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb`)},iv=()=>X.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`16`,height:`16`,fill:`currentColor`,className:`bi bi-github`,viewBox:`0 0 98 96`,children:X.jsx(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z`,fill:`currentColor`})}),av=()=>X.jsxs(`svg`,{width:`16`,height:`16`,viewBox:`0 0 4.2333332 4.2333335`,version:`1.1`,fill:`currentColor`,children:[X.jsxs(`defs`,{children:[X.jsxs(`linearGradient`,{id:`linearGradient6924-6`,children:[X.jsx(`stop`,{style:{stopColor:`#ffffff`,stopOpacity:0},offset:`0`}),X.jsx(`stop`,{offset:`0.49517274`,style:{stopColor:`#ffffff`,stopOpacity:.3}}),X.jsx(`stop`,{style:{stopColor:`#ffffff`,stopOpacity:.3},offset:`1`})]}),X.jsx(`linearGradient`,{id:`linearGradient6918-3`,x1:`42519.285`,y1:`-7078.7891`,x2:`42575.336`,y2:`-6966.9307`,gradientUnits:`userSpaceOnUse`,href:`#linearGradient6924-6`})]}),X.jsxs(`g`,{transform:`matrix(0.06551432,0,0,0.06551432,-2.232417,-1.431776)`,children:[X.jsx(`path`,{id:`path6733-5`,style:{fontVariationSettings:`normal`,opacity:1,vectorEffect:`none`,fill:`url(#linearGradient6918-3)`,fillOpacity:1,stroke:`none`,strokeWidth:3.67846,strokeLinecap:`butt`,strokeLinejoin:`miter`,strokeMiterlimit:2,strokeDashoffset:0,strokeOpacity:1,paintOrder:`stroke markers fill`,stopColor:`#000000`,stopOpacity:1},d:`m 42519.285,-7078.7891 a 0.76086879,0.56791688 0 0 0 -0.738,0.6739 l 33.586,125.8886 a 87.182358,87.182358 0 0 0 39.381,-33.7636 l -71.565,-92.5196 a 0.76086879,0.56791688 0 0 0 -0.664,-0.2793 z`,transform:`matrix(0.37058478,0,0,0.37058478,-15690.065,2662.0533)`}),X.jsx(`path`,{id:`path360787`,style:{opacity:1,fill:`#ffffff`,fillOpacity:1,strokeWidth:17.0055,paintOrder:`markers fill stroke`,stopColor:`#000000`},d:`m 11249.461,-1883.6961 c -12.74,0 -23.067,10.3275 -23.067,23.0671 0,4.3335 1.22,8.5795 3.522,12.2514 l 19.232,-24.8636 c 0.138,-0.1796 0.486,-0.1796 0.624,0 l 19.233,24.8646 c 2.302,-3.6721 3.523,-7.9185 3.523,-12.2524 0,-12.7396 -10.327,-23.0671 -23.067,-23.0671 z`,transform:`matrix(1.4006354,0,0,1.4006354,-15690.065,2662.0533)`})]})]}),ov=()=>X.jsx(`svg`,{width:`16`,height:`16`,viewBox:`0 0 212 212`,fill:`none`,stroke:`currentColor`,children:X.jsxs(`g`,{transform:`translate(6,6)`,children:[X.jsx(`path`,{d:`M58 168 v-98 a50 50 0 0 1 50-50 h20`,strokeWidth:`25`}),X.jsx(`path`,{d:`M58 168 v-30 a50 50 0 0 1 50-50 h20`,strokeWidth:`25`}),X.jsx(`circle`,{cx:`142`,cy:`20`,r:`18`,strokeWidth:`15`}),X.jsx(`circle`,{cx:`142`,cy:`88`,r:`18`,strokeWidth:`15`}),X.jsx(`circle`,{cx:`58`,cy:`180`,r:`18`,strokeWidth:`15`})]})}),sv=S.div`
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top: 3px solid ${Q.colors.accent};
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
`,cv=S.div`
  background-color: ${Q.colors.background};
  color: ${Q.colors.white};
  flex-grow: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  position: relative;
  transition: border-color 0.2s ease;

  ${e=>e.$isDragging&&`
    border: 3px dashed ${Q.colors.accent};
    border-radius: 8px;
  `}
`,lv=S.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: ${e=>e.$isVisible?`flex`:`none`};
  align-items: center;
  justify-content: center;
  z-index: 999;
  pointer-events: none;
`,uv=S.div`
  background-color: ${Q.colors.backgroundLight};
  border: 3px dashed ${Q.colors.accent};
  border-radius: 8px;
  padding: 2rem;
  font-size: ${Q.fontSizes.h3};
  color: ${Q.colors.text};
  text-align: center;
`,dv=S.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;

  @media (max-width: 640px) {
    padding: 1rem 0.5rem;
  }
`,fv=S.h1`
  font-size: ${Q.fontSizes.h1};
  text-align: center;
  margin-bottom: 1rem;
`,pv=S.p`
  font-size: ${Q.fontSizes.lg};
  text-align: center;
  margin-bottom: 3rem;
  color: ${Q.colors.textDark};
`,mv=S.div`
  display: flex;
  gap: 2rem;
  margin-bottom: 3rem;
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: 900px) {
    flex-direction: column;
    gap: 1.5rem;
  }
`,hv=S.div`
  background-color: ${Q.colors.backgroundLight};
  padding: 2rem;
  border-radius: 8px;
  border: 1px solid ${Q.colors.border};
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
    color: ${Q.colors.textDarker};
    margin-bottom: 1.5rem;
    flex-grow: 1;
  }
`,gv=S.div`
  display: flex;
  gap: 0.5rem;
  width: 100%;
  min-width: 0;

  button {
    flex-shrink: 0;
  }
`,_v=S.div`
  display: flex;
  align-items: stretch;
  flex: 1;
  min-width: 0;
  background-color: ${Q.colors.backgroundLighter};
  border: 1px solid ${Q.colors.border};
  border-radius: 6px;
  box-sizing: border-box;
  transition: border-color 0.15s ease-in-out;

  &:focus-within {
    border-color: ${Q.colors.accent};
  }
`,ey=S.div`
  position: relative;
  display: flex;
  align-items: center;
  flex-shrink: 0;
  user-select: none;
`,ty=S.button`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  background: transparent;
  border: none;
  padding: 0 0.5rem 0 0.75rem;
  cursor: pointer;
  height: 100%;
  color: ${Q.colors.white};

  transition: background-color 0.15s ease-in-out;
  border-top-left-radius: 5px;
  border-bottom-left-radius: 5px;

  &:hover {
    background-color: ${Q.colors.buttonHover};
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
    color: ${Q.colors.textDarker};
    display: block;
    margin-right: -0.15rem;
  }
`,ny=S.div`
  width: 1px;
  background-color: ${Q.colors.border};
  margin: 0.75rem 0;
  flex-shrink: 0;
`,ry=S.input`
  flex: 1;
  min-width: 0;
  background: transparent;
  border: none;
  padding: 1rem 1rem 1rem 0.5rem;
  color: ${Q.colors.text};
  font-family: ${Q.fonts.body};
  font-size: ${Q.fontSizes.base};
  outline: none;

  &::selection {
    background-color: ${Q.colors.accent};
    color: ${Q.colors.white};
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
`,iy=S.div`
  position: absolute;
  top: 105%;
  left: 0;
  background-color: ${Q.colors.backgroundLight};
  border: 1px solid ${Q.colors.border};
  border-radius: 6px;
  padding: 0.25rem 0;
  min-width: 130px;
  z-index: 105;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
`,ay=S.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 0.75rem;
  font-size: ${Q.fontSizes.bodySmall||`13px`};
  color: ${({$active:e})=>e?Q.colors.white:Q.colors.textDark};
  background-color: ${({$active:e})=>e?Q.colors.accent:`transparent`};
  cursor: pointer;

  &:hover,
  &:focus-visible {
    background-color: ${({$active:e})=>e?Q.colors.accent:Q.colors.backgroundLighter};
    color: ${Q.colors.white};
  }

  svg {
    width: 16px;
    height: 16px;
    color: currentColor;
    display: block;
  }
`,oy=S($)`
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

  ${sv} {
    margin-right: 0;
  }
`,sy=S.input`
  display: none;
`,cy=S.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
`,ly=S.div`
  background-color: ${Q.colors.backgroundLight};
  border-radius: 8px;
  border: 1px solid ${Q.colors.border};
  cursor: pointer;
  transition:
    transform 0.2s,
    box-shadow 0.2s;
  overflow: hidden;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  }
`,uy=S.img`
  width: 100%;
  height: 150px;
  object-fit: contain;
  padding: 8px;
  box-sizing: border-box;
  background-color: ${Q.colors.backgroundLighter};
`,dy=S.div`
  padding: 1rem;
  font-weight: ${Q.fontWeights.semiBold};
  text-align: center;
`,fy=S.div`
  width: 100%;
  height: 150px;
  padding: 8px;
  box-sizing: border-box;
  background-color: ${Q.colors.backgroundLighter};
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }
`,py=S.div`
  width: 100%;
  height: 150px;
  box-sizing: border-box;
  background-color: ${Q.colors.backgroundLighter};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${Q.colors.textDarker};

  .material-symbols-outlined {
    font-size: 4rem;
  }
`,my=[{value:`github`,name:`GitHub`,Icon:iv},{value:`codeberg`,name:`Codeberg`,Icon:av},{value:`forgejo`,name:`Forgejo`,Icon:ov}],hy=e=>e?.focus(),gy=()=>{let e=U(),t=A.useMemo(()=>tv(e).flatMap(e=>e.options).filter(e=>e.label!==`Empty YAML configuration`),[e]),n=ev(h0,e)?h0.value:m0(e),r=s(),i=il(),[a,o]=A.useState(``),[c,l]=A.useState(`github`),[u,d]=A.useState(!1),[f,p]=A.useState(!1),m=u||f,[h,g]=A.useState(!1),_=A.useRef(null),v=A.useRef(null),[y,b]=A.useState(!1),{name:x,Icon:S}=my.find(({value:e})=>e===c),C=()=>{v.current?.focus(),b(!1)},w=e=>{l(e),C()},T=e=>{(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(e.preventDefault(),b(!0))},E=(e,t)=>{if(e.key===`Tab`){C();return}let{previousElementSibling:n,nextElementSibling:r}=e.currentTarget;switch(e.key){case`ArrowDown`:r?.focus();break;case`ArrowUp`:n?.focus();break;case`Enter`:case` `:w(t);break;case`Escape`:C();break;default:return}e.preventDefault()},D=A.useRef(!0),O=A.useRef(0),k=A.useRef(!1),ee=A.useRef(i);ee.current=i,A.useEffect(()=>{D.current=!0;let e=e=>{_.current&&!_.current.contains(e.target)&&b(!1)};return document.addEventListener(`mousedown`,e),()=>{D.current=!1,k.current&&(k.current=!1,ee.current?.setIsGenerating(!1)),document.removeEventListener(`mousedown`,e)}},[]);let[te,ne]=A.useState(!1),re=e=>{o(e),e.includes(`github.com/`)?l(`github`):e.includes(`codeberg.org/`)?l(`codeberg`):(e.startsWith(`http://`)||e.startsWith(`https://`)||e.includes(`/`)&&!e.includes(`github.com/`)&&!e.includes(`codeberg.org/`)&&e.split(`/`)[0]?.includes(`.`))&&l(`forgejo`)},{currentConflict:ie,processInjectionsWithConflictResolution:ae,handleConflictResolution:oe,handleConflictCancel:j,clearConflicts:M}=pn({setInjectionInput:e=>i?.setInjectionInput(e),setConfigInput:e=>{i?.createNewConfig(e)},generateNow:async(e,t,n)=>{k.current=!1,i&&(e||i.setIsGenerating(!1),await i.generateNow(e,t,n))},getCurrentInjections:()=>i?.injectionInput||[],onConflictPause:()=>{k.current=!1,i?.setIsGenerating(!1)},onComplete:async()=>{g(!0)},setError:e=>i?.setError(e)});A.useEffect(()=>{let e=new URLSearchParams(window.location.search),t=e.has(`github`)||e.has(`codeberg`)||e.has(`forgejo`)||e.has(`gitea`);!ie&&(h||t)&&i?.configInput&&(r(`/`),g(!1))},[h,ie,i?.configInput,r]),A.useEffect(()=>{i?.pruneDeletedConfigs?.()},[i]);let se=async e=>{if(i){O.current+=1,M(),p(!1),d(!1),k.current&&(k.current=!1,i.setIsGenerating(!1));let r=e===n,a=`unknown`;if(r)a=`empty_configuration`;else{let n=t.find(t=>t.value===e);n&&(a=n.label.toLowerCase().replace(/\s+/g,`_`))}R(`example_loaded`,{example_name:a,is_empty:r}),i.createNewConfig(e),await i.generateNow(e,i.injectionInput,{pointsonly:!1}),g(!0)}},ce=async e=>{if(i){let t=i.configs.find(t=>t.id===e);t&&(O.current+=1,M(),p(!1),d(!1),k.current&&(k.current=!1,i.setIsGenerating(!1)),i.selectConfig(e),R(`saved_config_loaded`,{stored_configs_count:i.configs.length}),await i.generateNow(t.config,i.injectionInput,{pointsonly:!1}),g(!0))}},le=[...i?.configs||[]].sort((e,t)=>new Date(t.updatedAt).getTime()-new Date(e.updatedAt).getTime()).slice(0,4),N=async(e,t,n,r,a=null,o)=>{if(!i)throw Error(`Configuration context not available`);let s=rr(e,t,n);await ae(s,r,a,o)},P=async(e,t)=>{await oe(e,t)},ue=()=>{k.current=!1,j(),d(!1),p(!1),i?.setIsGenerating(!1)},de=()=>{if(!a||!i)return;let{setError:e,clearError:t,setIsGenerating:n}=i,r=++O.current;M(),d(!1),p(!0),n(!0),t(),R(`repo_loaded`,{provider:c});let o=di(c,a);`error`in o?(k.current=!1,e(o.error),z(o.error,!1,`repository_load`,`REPOSITORY_LOAD_FAILED`),p(!1),n(!1)):(k.current=!0,ci(o.url).then(async t=>{if(D.current&&r===O.current&&i){t.rateLimitWarning&&e(t.rateLimitWarning);try{await N(t.footprints,t.outlines,t.templates||[],t.config)}catch(e){throw Error(`Failed to process footprints: ${e instanceof Error?e.message:`Unknown error`}`)}}}).catch(t=>{D.current&&r===O.current&&(k.current=!1,e(`Failed to load from ${c===`github`?`GitHub`:c===`codeberg`?`Codeberg`:`Forgejo/Gitea`} repository: ${t.message}`),z(t,!1,`repository_load`,`REPOSITORY_LOAD_FAILED`),i?.setInfo(null),p(!1),n(!1))}).finally(()=>{D.current&&r===O.current&&p(!1)}))},F=A.useRef(null),fe=()=>{F.current?.click()},pe=async e=>{if(!i)return;let{setError:t,clearError:n,setIsGenerating:r}=i,a=++O.current;M(),p(!1),d(!0),r(!0),k.current=!0,n(),R(`local_file_loaded`,{file_type:ft(e.name),file_size:e.size});try{let t=await rv(e);if(!D.current||a!==O.current)return;await N(t.footprints,t.outlines,t.templates||[],t.config)}catch(e){if(!D.current||a!==O.current)return;k.current=!1,t(`Failed to load local file: ${e instanceof Error?e.message:`Unknown error`}`),z(e instanceof Error?e:String(e),!1,`local_file`,`LOCAL_FILE_LOAD_FAILED`),i.setInfo(null),d(!1),r(!1)}finally{D.current&&a===O.current&&d(!1)}},me=async e=>{let t=e.target.files?.[0];t&&(e.target.value=``,await pe(t))},he=e=>{e.preventDefault(),e.stopPropagation(),m||ne(!0)},ge=e=>{e.preventDefault(),e.stopPropagation()},_e=e=>{if(e.preventDefault(),e.stopPropagation(),m)return;let t=e.currentTarget,n=e.relatedTarget;n&&t.contains(n)||ne(!1)},et=async e=>{if(e.preventDefault(),e.stopPropagation(),m)return;ne(!1);let t=Array.from(e.dataTransfer.files),n=[`.yaml`,`.yml`,`.json`,`.zip`,`.ekb`],r=t.find(e=>{let t=e.name.toLowerCase();return n.some(e=>t.endsWith(e))});if(r)await pe(r);else if(t.length>0&&i){let e=`Invalid file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb`;i.setError(e),z(e,!1,`local_file`,`LOCAL_FILE_LOAD_FAILED`)}},tt=B(i?.setError,`Failed to load the configuration`);return X.jsxs(cv,{$isDragging:te,onDragEnter:he,onDragOver:ge,onDragLeave:_e,onDrop:e=>{et(e).catch(tt)},"data-testid":`welcome-page-wrapper`,children:[X.jsx(lv,{$isVisible:te,children:X.jsx(uv,{children:`Drop file here to load configuration`})}),ie&&X.jsx(md,{injectionName:ie.name,injectionType:ie.type,onResolve:(e,t)=>{P(e,t).catch(tt)},onCancel:ue,"data-testid":`conflict-dialog`}),X.jsxs(dv,{children:[X.jsx(fv,{children:`Ergogen Web UI`}),X.jsxs(pv,{children:[`A web-based interface for Ergogen, the ergonomic keyboard generator.`,X.jsx(`br`,{}),`Start a new design below.`]}),X.jsxs(mv,{children:[X.jsxs(hv,{children:[X.jsx(`h2`,{children:`Start Fresh`}),X.jsx(`p`,{children:`Begin with a completely blank slate.`}),X.jsx($,{onClick:()=>{se(n).catch(tt)},"aria-label":`Start with empty configuration`,"data-testid":`empty-config-button`,children:`Empty Configuration`})]}),X.jsxs(hv,{children:[X.jsx(`h2`,{children:`From Local File`}),X.jsx(`p`,{children:`Load a configuration from your computer. Supports *.yaml, *.json, *.zip, and *.ekb files.`}),X.jsx(sy,{ref:F,type:`file`,accept:`.yaml,.yml,.json,.zip,.ekb`,onChange:e=>{me(e).catch(tt)},disabled:m,"aria-label":`Select local file to load`,"data-testid":`local-file-input`}),X.jsx($,{onClick:fe,disabled:m,"aria-label":`Select local file to load`,"data-testid":`local-file-button`,children:u?X.jsxs(X.Fragment,{children:[X.jsx(sv,{}),` Loading...`]}):`Choose File`})]}),X.jsxs(hv,{children:[X.jsx(`h2`,{children:`From Repo`}),X.jsx(`p`,{children:`Link to a YAML config file on a Git provider (e.g. GitHub, Codeberg, Forgejo), or simply a repository name like "user/repo".`}),X.jsx(gv,{children:X.jsxs(_v,{children:[X.jsxs(ey,{ref:_,children:[X.jsxs(ty,{ref:v,type:`button`,onClick:()=>b(!y),onKeyDown:T,disabled:m,"aria-label":`Repository provider source: ${x}`,"aria-haspopup":`listbox`,"aria-expanded":y,children:[X.jsx(S,{}),X.jsx(`span`,{className:`material-symbols-outlined`,children:`arrow_drop_down`})]}),y&&X.jsx(iy,{role:`listbox`,"aria-label":`Repository provider source`,children:my.map(({value:e,name:t,Icon:n})=>X.jsxs(ay,{ref:e===c?hy:void 0,role:`option`,"aria-selected":e===c,tabIndex:-1,$active:e===c,onClick:()=>w(e),onKeyDown:t=>E(t,e),children:[X.jsx(n,{}),t]},e))})]}),X.jsx(ny,{}),X.jsx(ry,{placeholder:c===`forgejo`?`host/user/repo`:`user/repo`,value:a,onChange:e=>re(e.target.value),onKeyDown:e=>{e.key===`Enter`&&!m&&a.trim()!==``&&(e.preventDefault(),de())},disabled:m,"aria-label":`Repository URL or path`,"data-testid":`repo-input`}),X.jsx(oy,{onClick:de,disabled:m||!a,"aria-label":`Load configuration from repository`,"data-testid":`repo-load-button`,children:f?X.jsx(sv,{}):X.jsx(`span`,{className:`material-symbols-outlined`,style:{display:`block`},children:`cloud_download`})})]})})]})]}),le.length>0&&X.jsxs(X.Fragment,{children:[X.jsx(`h2`,{style:{textAlign:`center`,marginBottom:`2rem`,fontSize:Q.fontSizes.h2},children:`Pick up where you left`}),X.jsx(cy,{style:{marginBottom:`3rem`},children:le.map(e=>X.jsxs(ly,{onClick:()=>{ce(e.id).catch(tt)},"aria-label":`Load ${e.name} configuration`,"data-testid":`saved-config-${e.name.toLowerCase().replace(/\s+/g,`-`)}`,children:[e.previewSvg?X.jsx(fy,{dangerouslySetInnerHTML:{__html:e.previewSvg}}):X.jsx(py,{children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`keyboard_off`})}),X.jsx(dy,{children:e.name})]},e.id))})]}),t.length>0&&X.jsxs(X.Fragment,{children:[X.jsx(`h2`,{style:{textAlign:`center`,marginBottom:`2rem`,fontSize:Q.fontSizes.h2},children:`Or start from an example`}),X.jsx(cy,{children:t.map(e=>X.jsxs(ly,{onClick:()=>{se(e.value).catch(tt)},"aria-label":`Load ${e.label} example`,"data-testid":`example-${e.label.toLowerCase().replace(/\s+/g,`-`)}`,children:[X.jsx(uy,{src:`/images/previews/${e.label.toLowerCase().replace(/[\s()]/g,`_`)}.svg`,alt:`${e.label} preview`}),X.jsx(dy,{children:e.label})]},e.label))})]})]})]})},_y=({versionInfo:e,"data-testid":t})=>{let[n,r]=A.useState(!1),i=A.useRef(null);return A.useEffect(()=>{if(!n)return;let e=()=>{r(!1)};return window.addEventListener(`click`,e),()=>{window.removeEventListener(`click`,e)}},[n]),A.useEffect(()=>()=>{i.current&&clearTimeout(i.current)},[]),X.jsxs(e2,{onMouseEnter:()=>{i.current&&clearTimeout(i.current),r(!0)},onMouseLeave:()=>{i.current=setTimeout(()=>{r(!1)},250)},"data-testid":t,children:[X.jsx(t2,{onClick:e=>{e.stopPropagation(),r(e=>!e)},"data-testid":t&&`${t}-badge`,"aria-label":`Custom Ergogen version indicator`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`science`})}),n&&X.jsxs(n2,{onMouseEnter:()=>{i.current&&clearTimeout(i.current)},onMouseLeave:()=>{i.current=setTimeout(()=>{r(!1)},250)},onClick:e=>e.stopPropagation(),"data-testid":t&&`${t}-popover`,children:[X.jsx(r2,{children:`Custom Ergogen Version`}),X.jsx(i2,{children:`This website is running a custom version of Ergogen for development and preview purposes.`}),X.jsxs(a2,{href:e.url,target:`_blank`,rel:`noopener noreferrer`,"data-testid":t&&`${t}-link`,children:[X.jsx(`span`,{children:e.label}),X.jsx(`span`,{className:`material-symbols-outlined open-icon`,children:`open_in_new`})]})]})]})},e2=S.span`
  position: relative;
  display: inline-flex;
  align-items: center;
  transform: translateY(-5px);
`,t2=S.span`
  background-color: ${Q.colors.accent};
  color: ${Q.colors.white};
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
    background-color: ${Q.colors.accentDark};
  }
`,n2=S.div`
  position: absolute;
  top: 100%;
  left: 4px;
  margin-top: 6px;
  background-color: ${Q.colors.backgroundLight};
  border: 1px solid ${Q.colors.border};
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
`,r2=S.div`
  font-size: 12px;
  font-weight: ${Q.fontWeights.semiBold};
  color: ${Q.colors.white};
`,i2=S.div`
  font-size: 11px;
  color: ${Q.colors.textDark};
  line-height: 1.4;
`,a2=S.a`
  font-size: 11px;
  color: ${Q.colors.accent};
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-top: 2px;
  font-weight: ${Q.fontWeights.semiBold};
  align-self: flex-start;
  word-break: break-all;

  .open-icon {
    font-size: 11px !important;
  }

  &:hover {
    color: ${Q.colors.accentDark};
    text-decoration: underline;
  }
`,o2=n`
  0%   { box-shadow: 0 0 0 0   ${Q.colors.accent}99; }
  70%  { box-shadow: 0 0 0 6px ${Q.colors.accent}00; }
  100% { box-shadow: 0 0 0 0   ${Q.colors.accent}00; }
`,s2=n`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,c2=S.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0 10px;
  height: 28px;
  background-color: ${Q.colors.backgroundLight};
  border: 1px solid ${Q.colors.border};
  border-radius: 6px;
  color: ${Q.colors.white};
  font-size: 11px;
  font-weight: ${Q.fontWeights.semiBold};
  cursor: pointer;
  white-space: nowrap;
  animation: ${o2} ${e=>e.$isUpdating?`0.6s`:`2s`}
    ease-out infinite;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease;

  .material-symbols-outlined {
    font-size: 14px !important;
    ${e=>e.$isUpdating&&i`
        animation: ${s2} 1s linear infinite;
      `}
  }

  &:hover {
    background-color: ${Q.colors.backgroundLighter};
  }

  &:disabled {
    cursor: default;
    background-color: ${Q.colors.backgroundLight};
    opacity: 0.95;
  }
`,l2=({onClick:e,"data-testid":t})=>{let[n,r]=A.useState(!1);return X.jsxs(c2,{onClick:()=>{r(!0),e()},disabled:n,$isUpdating:n,"aria-label":n?`Updating version...`:`Update available — click to reload and apply`,"data-testid":t??`update-chip`,children:[X.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:n?`sync`:`update`}),n?`Updating version...`:`Update Available`]})},u2=S.header`
  width: 100%;
  height: 3em;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1rem;
  background-color: ${Q.colors.background};
  flex-shrink: 0;
  position: relative;
  z-index: 100;
  border-bottom: 1px solid ${Q.colors.border};

  @media (max-width: 639px) {
    padding: 0 0.5rem;
    border-bottom: none;
  }
`,d2=S.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-direction: row;
  flex-grow: 1;
  min-width: 0;
  width: 100%;
`,f2=S.div`
  display: flex;
  align-items: center;
  gap: 10px;
`,p2=S.div`
  display: flex;
  align-items: center;
  gap: 6px;
`,m2=S.div`
  font-size: ${Q.fontSizes.base};
  font-weight: ${Q.fontWeights.semiBold};
  color: ${Q.colors.white};
  display: flex;
  align-items: center;
  @media (max-width: 639px) {
    display: none;
  }
`,h2=S.button`
  background-color: transparent;
  transition:
    color 0.15s ease-in-out,
    background-color 0.15s ease-in-out,
    border-color 0.15s ease-in-out,
    box-shadow 0.15s ease-in-out;
  border: 1px solid ${Q.colors.border};
  border-radius: 6px;
  color: ${Q.colors.white};
  display: flex;
  align-items: center;
  padding: 8px 12px;
  text-decoration: none;
  cursor: pointer;
  font-size: ${Q.fontSizes.bodySmall};
  line-height: 16px;
  gap: 6px;
  height: 34px;

  .material-symbols-outlined {
    font-size: ${Q.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${Q.colors.buttonHover};
  }
`,g2=S(h2)`
  flex-shrink: 0;
`,_2=S(h2)`
  background-color: ${Q.colors.accent};
  border-color: ${Q.colors.accent};

  &:hover {
    background-color: ${Q.colors.accentDark};
    border-color: ${Q.colors.accentDarker};
  }

  @media (max-width: 375px) {
    display: none;
  }
`,e4=S.span`
  @media (max-width: 510px) {
    display: none;
  }
`,t4=S(h2)`
  @media (max-width: 475px) {
    display: none;
  }
`,n4=S(x)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,r4=S.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,i4=({onUpdate:e})=>{let t=il(),n=s(),r=o(),{activeConfigId:i,activeConfigName:a,configs:c,isPreview:l,renameConfig:u,duplicateConfig:d,deleteConfig:f,savePreviewConfig:p}=t||{},[m,h]=A.useState(!1),[g,_]=A.useState(!1),[v,y]=A.useState(``),b=()=>{a&&i&&(y(a),_(!0))},x=e=>{e&&e.stopPropagation(),u&&i&&v.trim()&&!u(i,v.trim())||_(!1)},S=e=>{e&&e.stopPropagation(),_(!1)},C=e=>{e.key===`Enter`?x():e.key===`Escape`&&_(!1)},w=e=>{e.stopPropagation(),d&&i&&d(i)},T=e=>{e.stopPropagation(),i&&a&&f&&window.confirm(`Are you sure you want to delete "${a}"?`)&&(f(i),c&&c.length<=1||i)&&n(`/new`)},E=()=>{t?.setShowSettings(!t?.showSettings)},D=()=>{t?.setShowSettings(!1),t?.selectConfig(null),n(`/new`)},O=nc(t),k=()=>{t?.results&&O&&!t?.isGenerating&&!t?.isJscadConverting&&(R(`archive_single_downloaded`,{has_injections:!!t.injectionInput?.length,injections_count:t.injectionInput?.length||0,stored_configs_count:t.configs?.length||0,source:`header`}),d1(t.results,O,t.injectionInput,t.debug,t.stlPreview).catch(B(t.setError,`Failed to create the archive`)))},ee=()=>{t&&O&&(R(`share_button_clicked`,{has_injections:!!t.injectionInput?.length,injections_count:t.injectionInput?.length||0,source:`header`}),h(!0))},te=()=>{t?.setShowSideNav(!t?.showSideNav)},ne=A.useMemo(()=>P(`github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935`),[]);return X.jsxs(X.Fragment,{children:[m&&X.jsx(gh,{config:O,injections:t?.injectionInput||[],onClose:()=>h(!1),"data-testid":`share-dialog`}),X.jsxs(u2,{children:[X.jsxs(d2,{children:[X.jsx(g2,{onClick:te,"aria-label":t?.showSideNav?`Hide navigation panel`:`Show navigation panel`,"data-testid":`side-nav-toggle-button`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`side_navigation`})}),X.jsxs(p2,{children:[X.jsx(n4,{to:`/`,"aria-label":`Go to home page`,"data-testid":`logo-button`,children:X.jsx(r4,{src:`/ergogen.png`,alt:`Ergogen logo`})}),X.jsxs(m2,{children:[`Ergogen`,ne.isCustom&&X.jsx(_y,{versionInfo:ne,"data-testid":`header-dev-chip`})]})]}),a&&X.jsxs(X.Fragment,{children:[X.jsx(l4,{children:`/`}),X.jsxs(a4,{"data-testid":`header-active-config-name`,$isEditing:g,onClick:!g&&!l?b:void 0,children:[l&&X.jsx(f4,{"data-testid":`header-shared-icon`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`link`})}),g?X.jsxs(X.Fragment,{children:[X.jsx(d4,{type:`text`,value:v,onChange:e=>y(e.target.value),onBlur:x,onKeyDown:C,autoFocus:!0,"data-testid":`header-config-name-input`,"aria-label":`Edit configuration name`}),X.jsxs(o4,{className:`header-actions-always-visible`,children:[X.jsx(s4,{onMouseDown:e=>{e.preventDefault()},onClick:x,"aria-label":`Confirm rename`,"data-testid":`header-confirm-rename-btn`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`check`})}),X.jsx(s4,{onMouseDown:e=>{e.preventDefault()},onClick:S,"aria-label":`Cancel rename`,"data-testid":`header-cancel-rename-btn`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})})]})]}):l?X.jsxs(X.Fragment,{children:[X.jsx(u4,{"data-testid":`header-config-name-text`,children:a}),X.jsx(o4,{className:`header-actions-always-visible`,children:X.jsx(s4,{onClick:e=>{e.stopPropagation(),p?.()},"aria-label":`Save preview configuration`,"data-testid":`header-save-preview-btn`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`save`})})})]}):X.jsxs(X.Fragment,{children:[X.jsx(u4,{title:`Click to rename`,"data-testid":`header-config-name-text`,children:a}),X.jsxs(o4,{className:`header-actions-hover`,children:[X.jsx(s4,{onClick:b,"aria-label":`Rename configuration`,"data-testid":`header-rename-btn`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`edit`})}),X.jsx(c4,{onClick:w,"aria-label":`Duplicate configuration`,"data-testid":`header-duplicate-btn`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`content_copy`})}),X.jsx(c4,{onClick:T,"aria-label":`Delete configuration`,"data-testid":`header-delete-btn`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`delete`})})]})]})]})]})]}),X.jsxs(f2,{children:[e&&X.jsx(l2,{onClick:e,"data-testid":`header-update-chip`}),r.pathname===`/`&&X.jsxs(X.Fragment,{children:[X.jsxs(_2,{onClick:D,"aria-label":`Start new configuration`,"data-testid":`new-config-button`,children:[X.jsx(`span`,{className:`material-symbols-outlined`,children:`add_2`}),X.jsx(e4,{children:`New`})]}),X.jsx(t4,{onClick:k,disabled:t?.isGenerating||t?.isJscadConverting,"aria-label":`Download archive of all generated files`,"data-testid":`header-download-outputs-button`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`archive`})}),X.jsx(t4,{onClick:ee,disabled:!t?.configInput,"aria-label":`Share configuration`,"data-testid":`header-share-button`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`share`})})]}),r.pathname!==`/new`&&X.jsx(h2,{onClick:E,"aria-label":t?.showSettings?`Hide settings panel`:`Show settings panel`,"data-testid":`settings-button`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:t?.showSettings?`keyboard_alt`:`settings`})})]})]})]})},a4=S.div`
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
  cursor: ${e=>e.$isEditing?`default`:`pointer`};
  border: 1px solid
    ${e=>e.$isEditing?Q.colors.accent:`transparent`};
  background-color: ${e=>e.$isEditing?Q.colors.backgroundLight:`transparent`};
  width: 220px;
  box-sizing: border-box;

  &:hover {
    background-color: ${e=>e.$isEditing?Q.colors.backgroundLight:Q.colors.buttonHover};
    .header-actions-hover {
      opacity: 1;
    }
  }

  @media (max-width: 767px) {
    width: 160px;
    border-color: ${e=>e.$isEditing?Q.colors.accent:Q.colors.border};
  }
`,o4=S.div`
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
`,s4=S.button`
  background: none;
  border: none;
  color: ${Q.colors.textDark};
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
    background-color: ${Q.colors.buttonHover};
    color: ${Q.colors.white};
  }
`,c4=S(s4)`
  @media (max-width: 767px) {
    display: none;
  }
`,l4=S.span`
  color: ${Q.colors.textDark};
  font-size: ${Q.fontSizes.sm};
  font-weight: ${Q.fontWeights.semiBold};
  user-select: none;
  @media (max-width: 639px) {
    display: none;
  }
`,u4=S.span`
  font-size: ${Q.fontSizes.bodySmall};
  font-weight: ${Q.fontWeights.semiBold};
  color: ${Q.colors.text};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  user-select: none;
`,d4=S.input`
  background: transparent;
  border: none;
  color: ${Q.colors.white};
  font-size: ${Q.fontSizes.bodySmall};
  font-weight: ${Q.fontWeights.semiBold};
  padding: 0;
  flex: 1;
  outline: none;
  height: 100%;
  min-width: 0;
`,f4=S.div`
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${Q.colors.accent};
  color: ${Q.colors.white};
  padding: 4px;
  border-radius: 4px;
  flex-shrink: 0;
  user-select: none;

  .material-symbols-outlined {
    font-size: 16px !important;
  }
`,p4=n`
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(400%);
  }
`,m4=S.div`
  position: fixed;
  top: 45px;
  left: 0;
  right: 0;
  width: 100%;
  height: 3px;
  background-color: transparent;
  overflow: hidden;
  z-index: 1000;
`,h4=S.div`
  height: 100%;
  width: 25%;
  background-color: ${Q.colors.accent};
  animation: ${p4} 1.5s ease-in-out infinite;
`,g4=({visible:e,"data-testid":t})=>e?X.jsx(m4,{role:`progressbar`,"aria-label":`Loading`,"data-testid":t,children:X.jsx(h4,{})}):null,_4={info:{background:Q.colors.info,text:Q.colors.infoDark},warning:{background:Q.colors.warning,text:Q.colors.warningDark},error:{background:Q.colors.error,text:Q.colors.errorDark},success:{background:Q.colors.success,text:Q.colors.successDark}},e3=S.span.attrs({className:`material-symbols-outlined`})`
  font-size: ${Q.fontSizes.iconLarge};
  margin-right: 1rem;
`,t3=S.div`
  display: flex;
  align-items: center;
  min-width: 0;
`,n3=S.p`
  margin: 0;
  overflow-wrap: anywhere;

  /* A long message scrolls inside its banner, so the close button of every
     banner stays in view on a phone. */
  @media (max-width: 639px) {
    max-height: 8rem;
    overflow-y: auto;
  }
`,r3=S(n3)`
  white-space: pre-line;
`,i3=S.div`
  flex-shrink: 0;
  padding: 1rem 1.5rem;
  border-radius: 4px;
  display: flex;
  align-items: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  color: ${({$type:e})=>_4[e].text};
  background-color: ${({$type:e})=>_4[e].background};
  border: 1px solid ${({$type:e})=>_4[e].text};

  .material-symbols-outlined {
    color: ${({$type:e})=>_4[e].text};
  }
`,a3=S.div`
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
`,o3=S.button`
  background: none;
  border: none;
  color: inherit;
  font-size: ${Q.fontSizes.h3};
  cursor: pointer;
  padding: 0;
  line-height: 1;
  margin-left: auto;
  padding-left: 1rem;
`,s3=()=>{let e=il();if(!e)return null;let{error:t,deprecationWarning:n,skippedWarning:r,routingWarning:i,info:a,clearError:o,clearWarning:s,clearSkippedWarning:c,clearRoutingWarning:l,clearInfo:u}=e;return X.jsxs(a3,{"data-testid":`banners-container`,children:[a&&X.jsxs(i3,{$type:`info`,"data-testid":`info-banner`,children:[X.jsxs(t3,{children:[X.jsx(e3,{children:`info`}),X.jsx(n3,{children:a})]}),X.jsx(o3,{onClick:u,"aria-label":`Close info message`,"data-testid":`close-info-banner`,children:`×`})]}),n&&X.jsxs(i3,{$type:`warning`,"data-testid":`warning-banner`,children:[X.jsxs(t3,{children:[X.jsx(e3,{children:`warning`}),X.jsx(n3,{children:n})]}),X.jsx(o3,{onClick:s,"aria-label":`Close warning message`,"data-testid":`close-warning-banner`,children:`×`})]}),r&&X.jsxs(i3,{$type:`warning`,"data-testid":`skipped-injections-banner`,children:[X.jsxs(t3,{children:[X.jsx(e3,{children:`warning`}),X.jsx(n3,{children:r})]}),X.jsx(o3,{onClick:c,"aria-label":`Close feature warning message`,"data-testid":`close-skipped-banner`,children:`×`})]}),i&&X.jsxs(i3,{$type:`warning`,role:`status`,children:[X.jsxs(t3,{children:[X.jsx(e3,{children:`warning`}),X.jsx(r3,{children:i})]}),X.jsx(o3,{type:`button`,onClick:l,"aria-label":`Close autorouting message`,children:`×`})]}),t&&X.jsxs(i3,{$type:`error`,"data-testid":`error-banner`,children:[X.jsxs(t3,{children:[X.jsx(e3,{children:`error`}),X.jsx(n3,{children:t})]}),X.jsx(o3,{onClick:o,"aria-label":`Close error message`,"data-testid":`close-error-banner`,children:`×`})]})]})},c3=()=>X.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`16`,height:`16`,fill:`currentColor`,className:`bi bi-discord`,viewBox:`0 0 16 16`,children:X.jsx(`path`,{d:`M13.545 2.907a13.2 13.2 0 0 0-3.257-1.011.05.05 0 0 0-.052.025c-.141.25-.297.577-.406.833a12.2 12.2 0 0 0-3.658 0 8 8 0 0 0-.412-.833.05.05 0 0 0-.052-.025c-1.125.194-2.22.534-3.257 1.011a.04.04 0 0 0-.021.018C.356 6.024-.213 9.047.066 12.032q.003.022.021.037a13.3 13.3 0 0 0 3.995 2.02.05.05 0 0 0 .056-.019q.463-.63.818-1.329a.05.05 0 0 0-.01-.059l-.018-.011a9 9 0 0 1-1.248-.595.05.05 0 0 1-.02-.066l.015-.019q.127-.095.248-.195a.05.05 0 0 1 .051-.007c2.619 1.196 5.454 1.196 8.041 0a.05.05 0 0 1 .053.007q.121.1.248.195a.05.05 0 0 1-.004.085 8 8 0 0 1-1.249.594.05.05 0 0 0-.03.03.05.05 0 0 0 .003.041c.24.465.515.909.817 1.329a.05.05 0 0 0 .056.019 13.2 13.2 0 0 0 4.001-2.02.05.05 0 0 0 .021-.037c.334-3.451-.559-6.449-2.366-9.106a.03.03 0 0 0-.02-.019m-8.198 7.307c-.789 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.45.73 1.438 1.613 0 .888-.637 1.612-1.438 1.612m5.316 0c-.788 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.451.73 1.438 1.613 0 .888-.631 1.612-1.438 1.612`})}),l3=({label:e,version:t,url:n,isCustom:r=!1,"data-testid":i,devBadgeTestId:a})=>X.jsxs(u3,{onClick:()=>{window.open(n,`_blank`,`noopener,noreferrer`)},$hasDevBadge:r,"aria-label":`View ${e===`Ergogen`?`Ergogen`:`Ergogen ${e}`} ${t} on GitHub`,"data-testid":i,children:[X.jsx(iv,{}),X.jsxs(d3,{children:[X.jsx(f3,{children:e}),X.jsx(p3,{$isCustom:r,children:t})]}),r&&X.jsx(m3,{"data-testid":a,children:X.jsx(h3,{children:`DEV`})})]}),u3=S.button`
  background-color: transparent;
  transition:
    color 0.15s ease-in-out,
    background-color 0.15s ease-in-out,
    border-color 0.15s ease-in-out,
    box-shadow 0.15s ease-in-out;
  border: 1px solid ${Q.colors.border};
  border-radius: 6px;
  color: ${Q.colors.white};
  display: flex;
  align-items: center;
  padding: 8px ${e=>e.$hasDevBadge?`22px`:`10px`} 8px 10px;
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
    background-color: ${Q.colors.buttonHover};
  }
`,d3=S.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  line-height: 1.1;
  min-width: 0;
`,f3=S.span`
  font-size: 10px;
  font-weight: ${Q.fontWeights.bold};
  color: ${Q.colors.white};
  white-space: nowrap;
`,p3=S.span`
  font-size: 8px;
  color: ${e=>e.$isCustom?Q.colors.accent:Q.colors.textDark};
  white-space: nowrap;
`,m3=S.div`
  position: absolute;
  right: 0;
  top: 0;
  bottom: 0;
  width: 16px;
  background-color: ${Q.colors.backgroundLighter};
  border-left: 1px solid ${Q.colors.border};
  border-top-right-radius: 5px;
  border-bottom-right-radius: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
`,h3=S.span`
  font-size: 8px;
  font-weight: ${Q.fontWeights.bold};
  color: ${Q.colors.accent};
  transform: rotate(-90deg);
  white-space: nowrap;
  line-height: 1;
`,g3=({isOpen:e,onClose:t,"data-testid":n})=>{let r=A.useRef(e),[i,a]=A.useState(e),[o,c]=A.useState(360),l=A.useRef(!1),u=A.useRef(0),d=A.useRef(360),f=il(),p=s(),{configs:m,activeConfigId:h,isPreview:g,selectConfig:_,renameConfig:v,duplicateConfig:y,deleteConfig:b,setIsBulkDownloadOpen:x}=f||{},[S,C]=A.useState(``),[w,T]=A.useState(null),[E,D]=A.useState(``),O=A.useMemo(()=>{if(!m)return[];let e=m;if(S.trim()){let t=S.toLowerCase().split(/\s+/).filter(Boolean);t.length>0&&(e=m.filter(e=>{let n=e.name.toLowerCase();return t.some(e=>n.includes(e))}))}return[...e].sort((e,t)=>{let n=e.updatedAt?new Date(e.updatedAt).getTime():0,r=t.updatedAt?new Date(t.updatedAt).getTime():0;if(n!==r)return r-n;let i=e.createdAt?new Date(e.createdAt).getTime():0,a=t.createdAt?new Date(t.createdAt).getTime():0;return i===a?e.name.localeCompare(t.name):a-i})},[m,S]),k=()=>{_&&_(null),p(`/new`),t()},ee=()=>{R(`bulk_download_dialog_opened`,{stored_configs_count:m?.length||0}),x&&x(!0),t()},te=e=>{_&&(_(e),p(`/`),t())},ne=(e,t)=>{T(e),D(t)},re=e=>{v&&E.trim()&&!v(e,E.trim())||T(null)},ie=e=>{y&&y(e)},ae=(e,n)=>{if(window.confirm(`Are you sure you want to delete "${n}"?`)&&b){b(e);let n=h===e,r=m&&m.length<=1;!g&&(n||r)&&(p(`/new`),t())}};A.useEffect(()=>{let t=r.current;e&&!t?a(!0):!e&&t&&a(!1),e||(T(null),l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)),r.current=e},[e]),A.useEffect(()=>{if(!S.trim())return;let e=setTimeout(()=>{R(`search_performed`,{query_length:S.trim().length})},1e3);return()=>clearTimeout(e)},[S]),A.useEffect(()=>{let e=e=>{if(!l.current)return;let t=e.clientX-u.current,n=d.current+t,r=Math.min(600,window.innerWidth*.9);c(Math.max(360,Math.min(n,r)))},t=()=>{l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)},n=e=>{if(!l.current)return;e.preventDefault();let t=e.touches[0];if(!t)return;let n=t.clientX-u.current,r=d.current+n,i=Math.min(600,window.innerWidth*.9);c(Math.max(360,Math.min(r,i)))},r=()=>{l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)};return window.addEventListener(`mousemove`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`touchmove`,n,{passive:!1}),window.addEventListener(`touchend`,r),window.addEventListener(`touchcancel`,r),()=>{window.removeEventListener(`mousemove`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`touchmove`,n),window.removeEventListener(`touchend`,r),window.removeEventListener(`touchcancel`,r),l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)}},[]);let oe=e=>{e.preventDefault(),e.stopPropagation();let t=`touches`in e?e.touches[0]:e;t&&(l.current=!0,d.current=o,u.current=t.clientX,document.body.style.cursor=`col-resize`,document.body.style.userSelect=`none`)};A.useEffect(()=>{if(!e)return;let n=e=>{e.key===`Escape`&&t()};return window.addEventListener(`keydown`,n),()=>{window.removeEventListener(`keydown`,n)}},[e,t]);let j=A.useMemo(()=>P(`github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935`),[]);return A.useEffect(()=>(e?document.body.style.overflow=`hidden`:document.body.style.overflow=``,()=>{document.body.style.overflow=``}),[e]),X.jsxs(X.Fragment,{children:[X.jsx(_3,{"data-testid":n,onClick:t,$isOpen:e,$isOpening:i}),X.jsxs(e6,{"data-testid":n&&`${n}-panel`,$isOpen:e,$isOpening:i,$width:o,onClick:e=>e.stopPropagation(),children:[X.jsx(ub,{onMouseDown:oe,onTouchStart:oe,"data-testid":n&&`${n}-resize-handle`}),X.jsxs(t6,{children:[X.jsxs(n6,{children:[X.jsx(r6,{to:`/`,onClick:t,"aria-label":`Go to home page`,"data-testid":`side-nav-logo-button`,children:X.jsx(i6,{src:`/ergogen.png`,alt:`Ergogen logo`})}),X.jsxs(a6,{onClick:t,children:[`Ergogen`,j.isCustom&&X.jsx(_y,{versionInfo:j,"data-testid":`sidebar-dev-chip`})]})]}),X.jsx(o6,{onClick:t,"data-testid":n&&`${n}-close`,"aria-label":`Close navigation panel`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})})]}),X.jsxs(s6,{children:[X.jsxs(c6,{children:[X.jsxs(l6,{onClick:k,"aria-label":`New`,"data-testid":`side-nav-new-config-button`,children:[X.jsx(`span`,{className:`material-symbols-outlined`,children:`add`}),X.jsx(`span`,{children:`New`})]}),m&&m.length>0&&X.jsxs(u6,{onClick:ee,"aria-label":`Download All`,"data-testid":`side-nav-download-all-button`,children:[X.jsx(`span`,{className:`material-symbols-outlined`,children:`download`}),X.jsx(`span`,{children:`Download All`})]})]}),X.jsxs(d6,{children:[X.jsx(`span`,{className:`material-symbols-outlined search-icon`,children:`search`}),X.jsx(f6,{type:`text`,placeholder:`Search configurations...`,value:S,onChange:e=>C(e.target.value),"aria-label":`Search configurations`}),S&&X.jsx(p6,{onClick:()=>C(``),children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})})]}),X.jsxs(m6,{children:[X.jsx(`span`,{children:`Saved Configurations`}),X.jsx(h6,{children:O.length})]}),X.jsxs(g6,{children:[O.map(e=>{let t=!g&&e.id===h,n=w===e.id;return X.jsx(_6,{$isActive:t,"data-testid":`config-item-${e.id}`,children:n?X.jsxs(rb,{onSubmit:t=>{t.preventDefault(),re(e.id)},children:[X.jsx(ib,{type:`text`,value:E,onChange:e=>D(e.target.value),autoFocus:!0,"aria-label":`Rename input`}),X.jsx(ab,{type:`submit`,"aria-label":`Save name`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`check`})}),X.jsx(ab,{type:`button`,onClick:()=>T(null),"aria-label":`Cancel rename`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})})]}):X.jsxs(X.Fragment,{children:[X.jsxs(eb,{onClick:()=>te(e.id),$isActive:t,title:e.name,children:[X.jsx(`span`,{className:`material-symbols-outlined`,children:`description`}),X.jsx(`span`,{className:`config-title-text`,children:e.name})]}),X.jsxs(tb,{$isActive:t,children:[X.jsx(nb,{onClick:()=>ne(e.id,e.name),"aria-label":`Rename configuration ${e.name}`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`edit`})}),X.jsx(nb,{onClick:()=>ie(e.id),"aria-label":`Duplicate configuration ${e.name}`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`content_copy`})}),X.jsx(nb,{onClick:()=>ae(e.id,e.name),"aria-label":`Delete configuration ${e.name}`,children:X.jsx(`span`,{className:`material-symbols-outlined`,children:`delete`})})]})]})},e.id)}),O.length===0&&X.jsx(ob,{children:`No configurations found`})]})]}),X.jsx(sb,{children:X.jsxs(cb,{children:[X.jsxs(lb,{onClick:()=>{window.open(`https://docs.ergogen.xyz/`,`_blank`,`noopener,noreferrer`)},"aria-label":`Open documentation`,"data-testid":`side-nav-docs-button`,children:[X.jsx(`span`,{className:`material-symbols-outlined`,children:`description`}),X.jsx(`span`,{children:`Docs`})]}),X.jsx(lb,{onClick:()=>{window.open(`https://discord.ergogen.xyz`,`_blank`,`noopener,noreferrer`)},"aria-label":`Join the Discord community`,"data-testid":`side-nav-discord-button`,children:X.jsx(c3,{})}),X.jsx(l3,{label:`Web UI`,version:N,url:`https://github.com/ceoloide/ergogen-gui`,"data-testid":`side-nav-gui-version-button`}),X.jsx(l3,{label:`Ergogen`,version:j.displayText,url:j.url,isCustom:j.isCustom,"data-testid":`side-nav-ergogen-version-button`,devBadgeTestId:`side-nav-ergogen-dev-badge`})]})})]})]})},_3=S.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.7);
  z-index: 999;
  opacity: ${e=>+!!e.$isOpen};
  transition: opacity ${e=>e.$isOpening?`0.2s`:`0.1s`}
    ease-in-out;
  pointer-events: ${e=>e.$isOpen?`auto`:`none`};
`,e6=S.div`
  position: fixed;
  top: 0;
  left: 0;
  height: 100%;
  width: ${e=>e.$width}px;
  max-width: min(600px, 90vw);
  background-color: ${Q.colors.backgroundLight};
  border-right: 1px solid ${Q.colors.border};
  box-shadow: ${e=>e.$isOpen?`4px 0 20px rgba(0, 0, 0, 0.5)`:`none`};
  z-index: 1000;
  display: flex;
  flex-direction: column;
  transform: translateX(${e=>e.$isOpen?`0`:`-100%`});
  transition:
    transform ${e=>e.$isOpening?`0.2s`:`0.1s`} ease-in-out,
    box-shadow ${e=>e.$isOpening?`0.2s`:`0.1s`} ease-in-out;

  @media (max-width: 639px) {
    width: 100%;
    max-width: 100%;
  }
`,t6=S.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1rem;
  height: 3em;
  flex-shrink: 0;
  position: relative;
  z-index: 10;
`,n6=S.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1;
  min-width: 0;
`,r6=S(x)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,i6=S.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,a6=S.div`
  font-size: ${Q.fontSizes.base};
  font-weight: ${Q.fontWeights.semiBold};
  color: ${Q.colors.white};
  cursor: pointer;
  display: flex;
  align-items: center;
`,o6=S.button`
  background: none;
  border: none;
  color: ${Q.colors.textDark};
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
    font-size: ${Q.fontSizes.iconLarge};
  }

  &:hover {
    background-color: ${Q.colors.buttonHover};
    color: ${Q.colors.text};
  }
`,s6=S.div`
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
`,c6=S.div`
  display: flex;
  gap: 10px;
  margin-bottom: 1rem;
  flex-shrink: 0;
`,l6=S.button`
  flex: 1;
  background-color: ${Q.colors.accent};
  color: ${Q.colors.white};
  border: none;
  border-radius: 6px;
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: ${Q.fontSizes.bodySmall};
  font-weight: ${Q.fontWeights.regular};
  cursor: pointer;
  transition: background-color 0.15s ease-in-out;
  padding: 0 6px;

  .material-symbols-outlined {
    font-size: 20px;
  }

  &:hover {
    background-color: ${Q.colors.accentDark};
  }
`,u6=S.button`
  flex: 1;
  background-color: transparent;
  color: ${Q.colors.white};
  border: 1px solid ${Q.colors.border};
  border-radius: 6px;
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: ${Q.fontSizes.bodySmall};
  font-weight: ${Q.fontWeights.regular};
  cursor: pointer;
  transition: background-color 0.15s ease-in-out;
  padding: 0 6px;

  .material-symbols-outlined {
    font-size: 20px;
  }

  &:hover {
    background-color: ${Q.colors.buttonHover};
  }
`,d6=S.div`
  position: relative;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  flex-shrink: 0;

  .search-icon {
    position: absolute;
    left: 8px;
    color: ${Q.colors.textDark};
    pointer-events: none;
    font-size: 18px;
  }
`,f6=S.input`
  width: 100%;
  background-color: ${Q.colors.backgroundLighter};
  border: 1px solid ${Q.colors.border};
  border-radius: 6px;
  height: 36px;
  padding: 0 34px;
  color: ${Q.colors.white};
  font-size: ${Q.fontSizes.bodySmall};

  &:focus {
    outline: none;
    border-color: ${Q.colors.accent};
  }
`,p6=S.button`
  position: absolute;
  right: 8px;
  background: none;
  border: none;
  color: ${Q.colors.textDark};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;

  .material-symbols-outlined {
    font-size: 16px;
  }

  &:hover {
    color: ${Q.colors.white};
  }
`,m6=S.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.5rem;
  font-size: ${Q.fontSizes.bodySmall};
  color: ${Q.colors.textDark};
  font-weight: ${Q.fontWeights.semiBold};
  text-transform: uppercase;
  letter-spacing: 0.5px;
  flex-shrink: 0;
`,h6=S.span`
  background-color: ${Q.colors.border};
  color: ${Q.colors.white};
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 10px;
  font-weight: ${Q.fontWeights.semiBold};
`,g6=S.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow-y: auto;
  flex: 1;
`,_6=S.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-radius: 6px;
  background-color: transparent;
  border: 1px solid
    ${e=>e.$isActive?Q.colors.accent:`transparent`};
  padding: 2px 6px;
  height: 38px;
  min-width: 0;
  flex-shrink: 0;

  &:hover {
    background-color: ${Q.colors.buttonHover};

    /* Show action buttons on hover */
    .item-actions-hover {
      opacity: 1;
    }
  }
`,eb=S.button`
  flex: 1;
  background: none;
  border: none;
  display: flex;
  align-items: center;
  gap: 8px;
  color: ${e=>e.$isActive?Q.colors.white:Q.colors.textDark};
  font-weight: ${e=>e.$isActive?Q.fontWeights.semiBold:Q.fontWeights.regular};
  font-size: ${Q.fontSizes.bodySmall};
  text-align: left;
  cursor: pointer;
  min-width: 0;
  padding: 0;
  height: 100%;

  .material-symbols-outlined {
    font-size: 18px;
    color: ${e=>e.$isActive?Q.colors.accent:Q.colors.textDark};
  }

  .config-title-text {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &:hover {
    color: ${Q.colors.white};
  }
`,tb=S.div.attrs({className:`item-actions-hover`})`
  display: flex;
  gap: 4px;
  opacity: ${e=>+!!e.$isActive};
  transition: opacity 0.15s ease-in-out;

  @media (max-width: 1023px) {
    opacity: 1;
  }
`,nb=S.button`
  background: none;
  border: none;
  color: ${Q.colors.textDark};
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
    background-color: ${Q.colors.border};
    color: ${Q.colors.white};
  }
`,rb=S.form`
  display: flex;
  align-items: center;
  gap: 4px;
  width: 100%;
  height: 100%;
`,ib=S.input`
  flex: 1;
  background: transparent;
  border: none;
  height: 100%;
  padding: 0;
  color: ${Q.colors.white};
  font-size: ${Q.fontSizes.bodySmall};
  font-weight: ${Q.fontWeights.semiBold};

  &:focus {
    outline: none;
  }
`,ab=S.button`
  background: none;
  border: none;
  color: ${Q.colors.textDark};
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
    color: ${Q.colors.white};
  }
`,ob=S.div`
  text-align: center;
  color: ${Q.colors.textDark};
  font-size: ${Q.fontSizes.bodySmall};
  margin-top: 2rem;
  font-style: italic;
`,sb=S.div`
  padding: 8px 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
`,cb=S.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  width: 100%;
`,lb=S.button`
  background-color: transparent;
  transition:
    color 0.15s ease-in-out,
    background-color 0.15s ease-in-out,
    border-color 0.15s ease-in-out,
    box-shadow 0.15s ease-in-out;
  border: 1px solid ${Q.colors.border};
  border-radius: 6px;
  color: ${Q.colors.white};
  display: flex;
  align-items: center;
  padding: 8px 12px;
  text-decoration: none;
  cursor: pointer;
  font-size: ${Q.fontSizes.bodySmall};
  line-height: 16px;
  gap: 6px;
  height: 34px;

  .material-symbols-outlined {
    font-size: ${Q.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${Q.colors.buttonHover};
  }
`,ub=S.div`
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
    background-color: ${Q.colors.accent};
  }

  @media (max-width: 639px) {
    display: none;
  }
`,db=3e4,fb=e=>{try{let t=JSON.parse(e);if(t&&typeof t==`object`)return t}catch{try{let t=k.load(e);if(t&&typeof t==`object`)return t}catch{return e}}return e},pb=(e,t,n,r,i,a)=>new Promise((o,s)=>{if(i()){s(Error(`Aborted`));return}let c=re();if(!c){s(new j(`GENERATION_WORKER_FAILED`,{cause:`Failed to create Ergogen worker`}));return}r.add(c);let l=!1,u=()=>{l||(l=!0,d(),s(Error(`Aborted`)))},d=()=>{clearTimeout(f),a?.removeEventListener(`abort`,u),c.terminate(),r.delete(c)};a?.addEventListener(`abort`,u,{once:!0});let f=setTimeout(()=>{l||(l=!0,d(),s(new j(`GENERATION_WORKER_TIMEOUT`,{cause:`Compilation timed out`})))},db);c.onmessage=e=>{if(l)return;let t=e.data;t.type===`error`?(l=!0,d(),s(new j(t.code,{cause:t.error}))):t.type===`success`&&(l=!0,d(),o(t.results))},c.onerror=e=>{l||(l=!0,d(),s(new j(`GENERATION_WORKER_FAILED`,{cause:e.message||`Worker crash`})))};let p={type:`generate`,inputConfig:fb(e),injectionInput:t,requestId:`export-compile-${Date.now()}`,options:{debug:n}};c.postMessage(p)}),mb=(e,t)=>z(t,!1,`bulk_download`,e),hb=(e,t,n,r)=>new Promise(i=>{if(n()||!e.cases||Object.keys(e.cases).length===0){i(e);return}let a=ie();if(!a){mb(`STL_WORKER_FAILED`,`Failed to create JSCAD worker`),i(e);return}t.add(a);let o=!1,s=()=>{o||(o=!0,c(),i(e))},c=()=>{clearTimeout(l),r?.removeEventListener(`abort`,s),a.terminate(),t.delete(a)};r?.addEventListener(`abort`,s,{once:!0});let l=setTimeout(()=>{o||(o=!0,c(),mb(`STL_CONVERSION_FAILED`,`Conversion timed out`),i(e))},db);a.onmessage=t=>{if(o)return;let n=t.data;n.type===`success`?(o=!0,c(),i(n.results)):n.type===`error`&&(o=!0,c(),mb(`STL_CONVERSION_FAILED`,n.error),i(e))},a.onerror=t=>{o||(o=!0,c(),mb(`STL_WORKER_FAILED`,t.message||`Worker crash`),i(e))},a.postMessage({type:`batch_jscad_to_stl`,results:e,configVersion:0})}),gb=async(e,t,n,r,i)=>{let a=fs(n),o={...t},s=[];for(let[t,n]of Object.entries(e)){if(i())break;let c=Object.values(o).find(e=>e.sourceName===t);if(c&&no(c,e,a)===`fresh`||!ma(t,o,n))continue;let l=ga(t,Object.keys(e),o,{});try{let e=await r(n);if(e.pcb===n)continue;o[l]={sourceName:t,routedName:l,pcb:e.pcb,dsn:e.dsn,ses:e.ses,sourcePcb:n,settingsKey:a,status:e.status,unrouted:e.unrouted,stoppedBy:e.stoppedBy,durationMs:e.durationMs}}catch(e){if(i())break;if(e instanceof ia&&e.reason===`no_nets`)continue;let t=e instanceof Error?e.message:String(e);z(t,!1,`bulk_download`,aa(e)),s.push({routedName:l,message:t})}}return{entries:o,failures:s}},_b=async(e,t,n,r,i,a,o,s={})=>{let c=new G.default,l=new Set,u=()=>o()||s.signal?.aborted===!0;if(i){for(let[t,n]of e.entries()){if(u())return;a(t,e.length,n.name);let r=s1(l,n.name);c.file(`${r}.yaml`,n.config)}if(t&&t.length>0){if(u())return;c1(c,t)}return u()?void 0:(a(e.length,e.length,`Creating ZIP...`),await u1(c,`ergogen-config-all`),{succeededCount:e.length,failedCount:0})}let d=_s(t),f=e.map(e=>({configRecord:e,folderName:s1(l,e.name)})),p=new Set,m=new AbortController,h=()=>m.abort();s.signal?.addEventListener(`abort`,h,{once:!0});let g=us(s.settings),_,v=Promise.resolve(),y=e=>{let t=v.then(()=>{if(u())throw Error(`Aborted`);return(_??=ua()).routePcb(e,{settings:g,signal:m.signal})});return v=t.catch(()=>void 0),t},b=new Set,x=0,S=0,C=0,w=Math.min(4,navigator.hardwareConcurrency||2),T=async({configRecord:i,folderName:o})=>{if(u())return;b.add(i.name),a(x,e.length,Array.from(b).join(`, `));let l=c.folder(o);if(!l)b.delete(i.name),x++,a(x,e.length,Array.from(b).join(`, `));else try{let e=await pb(i.config,d,n,p,u,m.signal),a=e;if(r&&e.cases&&Object.keys(e.cases).length>0&&(a=await hb(e,p,u,m.signal)),u())return;let o=i.id!==void 0&&s.existingRoutedByConfigId?.[i.id]||{},{entries:c,failures:f}=s.autorouteUnrouted?await gb(a.pcbs??{},o,g,y,u):{entries:o,failures:[]};if(u())return;l.file(`config.yaml`,i.config);let h=l.folder(`outputs`);if(h){l1(h,i.config,_a(a,c).results??a,n,r);for(let{routedName:e,message:t}of f)h.folder(`pcbs`)?.file(`${e}.error.txt`,`Autorouting failed: ${t}`)}t&&t.length>0&&c1(l,t),S++}catch(e){if(u())return;C++;let t=M(e);z(`Failed to compile config ${i.name}: ${t}`,!1,`bulk_download`,e instanceof j?e.code:void 0),l.file(`config.yaml`,i.config),l.file(`error.txt`,`Compilation failed: ${t}`)}finally{b.delete(i.name),x++,u()||a(x,e.length,Array.from(b).join(`, `))}};try{let t=[...f],n=[],r=async()=>{if(u()||t.length===0)return;let e=t.shift();await T(e),await r()};for(let e=0;e<Math.min(w,t.length);e++)n.push(r());if(await Promise.all(n),u()){p.forEach(e=>e.terminate()),p.clear();return}return a(e.length,e.length,`Creating ZIP...`),await u1(c,`ergogen-export-all`),{succeededCount:S,failedCount:C}}finally{h(),s.signal?.removeEventListener(`abort`,h),p.forEach(e=>e.terminate()),p.clear()}},e8=({isOpen:e,configs:t,injections:n,debug:r=!1,stlPreview:i,onClose:a,autorouting:o=!1,isPreview:s=!1,activeConfigId:c,routedPcbs:l,autoroutingSettings:u,"data-testid":d})=>{let[f,p]=A.useState(new Set),[m,h]=A.useState(!0),[g,_]=A.useState(!1),[v,y]=A.useState(!1),[b,x]=A.useState(0),[S,C]=A.useState(``),w=A.useRef(!1),T=A.useRef(null),E=A.useRef(t);if(E.current=t,A.useEffect(()=>(e&&(p(new Set(E.current.map(e=>e.id))),y(!1),x(0),C(``),w.current=!1),()=>{w.current=!0,T.current?.abort()}),[e]),!e)return null;let D=e=>{p(e?new Set(t.map(e=>e.id)):new Set)},O=(e,t)=>{let n=new Set(f);t?n.add(e):n.delete(e),p(n)},k=async()=>{if(f.size===0)return;y(!0),x(0),C(``),w.current=!1;let e=new AbortController;T.current=e;let d=t.filter(e=>f.has(e.id));R(`bulk_download_started`,{selected_configs_count:f.size,only_configs:m});try{let t=o&&!m&&!s?await es(d.map(({id:e})=>e)):void 0;if(e.signal.aborted)return;t&&c&&f.has(c)&&l&&(t[c]={...t[c],...l});let a=await _b(d,n,r,i,m,(t,n,r)=>{e.signal.aborted||(x(t),C(r))},()=>w.current,{existingRoutedByConfigId:t,autorouteUnrouted:o&&g,settings:u,signal:e.signal});e.signal.aborted||(a&&a.succeededCount===0&&a.failedCount>0?R(`bulk_download_failed`,{selected_configs_count:f.size,failed_configs_count:a.failedCount,only_configs:m,failure_reason:`all_configs_failed`}):a&&a.failedCount>0?R(`bulk_download_partial`,{selected_configs_count:f.size,failed_configs_count:a.failedCount,only_configs:m}):R(`bulk_download_completed`,{selected_configs_count:f.size,only_configs:m}))}catch(t){e.signal.aborted||(z(t instanceof Error?t:String(t),!1,`bulk_download`,`BULK_DOWNLOAD_FAILED`),R(`bulk_download_failed`,{selected_configs_count:f.size,only_configs:m,failure_reason:`export_threw`,...t instanceof j?{error_code:t.code}:{}}))}finally{e.signal.aborted||a()}},ee=()=>{v&&!w.current&&R(`bulk_download_cancelled`,{selected_configs_count:f.size,completed_configs_count:b,only_configs:m}),w.current=!0,T.current?.abort(),a()},te=f.size>0?b/f.size*100:0;return X.jsx(t8,{"data-testid":d,children:X.jsxs(n8,{"data-testid":d&&`${d}-box`,children:[X.jsx(r8,{children:`Download Configurations`}),v?X.jsxs(X.Fragment,{children:[X.jsxs(nx,{children:[X.jsx(rx,{children:X.jsx(ix,{style:{width:`${te}%`}})}),X.jsxs(ax,{children:[X.jsx(ox,{children:S?S.includes(`, `)?X.jsxs(`div`,{children:[`Generating:`,X.jsx(cx,{children:S.split(`, `).map(e=>X.jsx(`li`,{children:e},e))})]}):X.jsxs(sx,{children:[`Generating `,S]}):X.jsx(sx,{children:`Preparing...`})}),X.jsxs(lx,{children:[b,` / `,f.size]})]})]}),X.jsx(tx,{children:X.jsx(dx,{onClick:ee,size:`medium`,children:`Cancel`})})]}):X.jsxs(X.Fragment,{children:[X.jsx(o8,{children:t.map(e=>{let t=f.has(e.id);return X.jsx(s8,{children:X.jsxs(l8,{htmlFor:`bulk-check-${e.id}`,children:[X.jsx(u8,{id:`bulk-check-${e.id}`,checked:t,onChange:t=>O(e.id,t.target.checked)}),X.jsx(d8,{$checked:t}),X.jsx(c8,{children:e.name})]})},e.id)})}),X.jsxs(i8,{children:[X.jsx(a8,{onClick:()=>D(!0),children:`Select All`}),X.jsx(a8,{onClick:()=>D(!1),children:`Deselect All`})]}),X.jsxs(f8,{children:[X.jsx(p8,{children:`Only download configs`}),X.jsxs(m8,{$checked:m,htmlFor:`only-configs-switch`,children:[X.jsx(h8,{type:`checkbox`,id:`only-configs-switch`,checked:m,onChange:e=>h(e.target.checked)}),X.jsx(g8,{$checked:m}),X.jsx(_8,{$checked:m})]})]}),o&&!m&&X.jsxs(f8,{children:[X.jsx(p8,{id:`autoroute-pcbs-label`,children:`Autoroute PCBs`}),X.jsxs(m8,{$checked:g,htmlFor:`autoroute-pcbs-switch`,children:[X.jsx(h8,{type:`checkbox`,role:`switch`,id:`autoroute-pcbs-switch`,"aria-labelledby":`autoroute-pcbs-label`,checked:g,onChange:e=>_(e.target.checked)}),X.jsx(g8,{$checked:g}),X.jsx(_8,{$checked:g})]})]}),!m&&X.jsxs(ex,{children:[X.jsx(`span`,{className:`material-symbols-outlined`,children:`warning`}),X.jsxs(`span`,{children:[`Warning: Exporting generated outputs for multiple configurations may take a long time depending on the number of selected configurations, their complexity, and CPU speed.`,o&&g&&` Autorouting can take several minutes per board.`]})]}),X.jsxs(tx,{children:[X.jsx(ux,{onClick:ee,size:`medium`,children:`Cancel`}),X.jsxs($,{onClick:()=>void k(),disabled:f.size===0,size:`medium`,children:[`Download (`,f.size,`)`]})]})]})]})})},t8=S.div`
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
`,n8=S.div`
  background-color: ${Q.colors.backgroundLight};
  border: 1px solid ${Q.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,r8=S.h2`
  margin: 0 0 1rem 0;
  font-size: ${Q.fontSizes.h3};
  color: ${Q.colors.text};
`,i8=S.div`
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 1.5rem;
`,a8=S.button`
  background: none;
  border: none;
  color: ${Q.colors.textDark};
  font-size: 11px;
  font-weight: ${Q.fontWeights.regular};
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s ease;

  &:hover {
    background-color: ${Q.colors.border};
    color: ${Q.colors.white};
  }
`,o8=S.div`
  border: 1px solid ${Q.colors.border};
  background-color: ${Q.colors.background};
  border-radius: 6px;
  padding: 0.5rem;
  max-height: 200px;
  overflow-y: auto;
  margin-bottom: 0.5rem;
  display: flex;
  flex-direction: column;
  gap: 6px;
`,s8=S.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,c8=S.span`
  color: ${Q.colors.text};
  font-size: 13px;
  user-select: none;
`,l8=S.label`
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  width: 100%;
  padding: 4px 0;
`,u8=S.input.attrs({type:`checkbox`})`
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;
`,d8=S.div`
  width: 16px;
  height: 16px;
  background-color: ${e=>e.$checked?Q.colors.accent:`transparent`};
  border: 2px solid
    ${e=>e.$checked?Q.colors.accent:Q.colors.border};
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s ease;
  flex-shrink: 0;

  &::after {
    content: '';
    display: ${e=>e.$checked?`block`:`none`};
    width: 3px;
    height: 6px;
    border: solid ${Q.colors.white};
    border-width: 0 2px 2px 0;
    transform: rotate(45deg) translate(-0.5px, -1px);
  }

  ${l8}:hover & {
    border-color: ${Q.colors.accent};
  }
`,f8=S.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  margin-bottom: 1rem;
`,p8=S.span`
  color: ${Q.colors.text};
  font-size: ${Q.fontSizes.base};
  user-select: none;
`,m8=S.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: pointer;
`,h8=S.input`
  opacity: 0;
  width: 0;
  height: 0;
`,g8=S.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?Q.colors.accent:Q.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,_8=S.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?`18px`:`2px`};
  width: 16px;
  height: 16px;
  background-color: ${Q.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,ex=S.div`
  background-color: ${Q.colors.warning};
  border: 1px solid ${Q.colors.warningDark};
  border-radius: 6px;
  padding: 10px 12px;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  color: ${Q.colors.warningDark};
  font-size: 13px;
  line-height: 1.4;

  .material-symbols-outlined {
    font-size: 18px;
    flex-shrink: 0;
    margin-top: 1px;
    color: ${Q.colors.warningDark};
  }
`,tx=S.div`
  display: flex;
  gap: 0.75rem;
  justify-content: flex-end;
  margin-top: auto;
`,nx=S.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 1.5rem;
`,rx=S.div`
  background-color: ${Q.colors.border};
  height: 8px;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 8px;
  width: 100%;
`,ix=S.div`
  background-color: ${Q.colors.accent};
  height: 100%;
  transition: width 0.15s ease-out;
`,ax=S.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
`,ox=S.div`
  color: ${Q.colors.text};
  max-width: 80%;
`,sx=S.span`
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,cx=S.ul`
  margin: 4px 0 0 16px;
  padding: 0;
  list-style-type: disc;
  color: ${Q.colors.textDark};
  font-size: 13px;
  text-align: left;
  max-height: 80px;
  overflow-y: auto;

  li {
    margin-bottom: 2px;
  }
`,lx=S.span`
  color: ${Q.colors.textDark};
  font-weight: ${Q.fontWeights.semiBold};
`,ux=S($)`
  background-color: ${Q.colors.backgroundLighter};
  color: ${Q.colors.textDark};

  &:hover {
    background-color: ${Q.colors.buttonHover};
  }
`,dx=S(ux)`
  width: 100%;
`;function fx(e,t,n){e.addEventListener(`statechange`,()=>{e.state===`installed`&&(navigator.serviceWorker.controller?(console.log(`[SW] New content is available. Will be used when all existing tabs are closed or you reload.`),n?.onUpdate?.(t)):(console.log(`[SW] Content is cached for offline use.`),n?.onSuccess?.(t)))})}async function px(e,t){try{let n=await navigator.serviceWorker.register(e),r=null,i=e=>{e!==null&&e!==r&&(r=e,fx(e,n,t))};n.addEventListener(`updatefound`,()=>i(n.installing)),n.waiting&&navigator.serviceWorker.controller?t?.onUpdate?.(n):i(n.installing)}catch(e){z(e instanceof Error?e:String(e),!1,`service_worker`,`SERVICE_WORKER_FAILED`)}}async function mx(e,t){try{let n=await fetch(e,{headers:{"Service-Worker":`script`}}),r=n.headers.get(`content-type`);n.status===404||r!==null&&r.indexOf(`javascript`)===-1?(await(await navigator.serviceWorker.ready).unregister(),window.location.reload()):await px(e,t)}catch{console.log(`[SW] No internet connection found. App is running in offline mode.`)}}var hx=({report:e,onAccept:t,onCancel:n,"data-testid":r})=>X.jsx(gx,{"data-testid":r,children:X.jsxs(_x,{"data-testid":r&&`${r}-box`,children:[X.jsx(e5,{children:`Version Compatibility Warning`}),X.jsx(t5,{children:`The shared link was created under a different environment. You may experience compatibility issues.`}),X.jsxs(n5,{children:[e.guiWarning&&X.jsxs(r5,{"data-testid":r&&`${r}-gui-warning`,children:[X.jsxs(i5,{children:[`GUI Version Mismatch`,X.jsx(a5,{"data-testid":`gui-mismatch-badge`,children:`Mismatch`})]}),X.jsxs(o5,{children:[`The shared link was created with a newer version of the GUI (`,X.jsxs(`strong`,{children:[`v`,e.guiWarning.shared]}),`) than your current version (`,X.jsxs(`strong`,{children:[`v`,e.guiWarning.current]}),`). Some interface options or features may not function as expected.`]})]}),e.ergogenWarning&&X.jsxs(r5,{"data-testid":r&&`${r}-ergogen-warning`,children:[X.jsxs(i5,{children:[`Ergogen Version Mismatch`,X.jsx(a5,{"data-testid":`ergogen-mismatch-badge`,children:`Mismatch`})]}),X.jsxs(o5,{children:[`The shared link was created with a newer version of Ergogen (`,X.jsx(`strong`,{children:e.ergogenWarning.shared}),`) than your current version (`,X.jsx(`strong`,{children:e.ergogenWarning.current}),`). Some features or syntax might not be supported.`]})]}),e.customErgogenWarning&&X.jsxs(r5,{"data-testid":r&&`${r}-custom-ergogen-warning`,children:[X.jsxs(i5,{children:[`Custom Ergogen Version Used`,X.jsx(a5,{"data-testid":`custom-version-badge`,children:`Custom`})]}),X.jsxs(o5,{children:[`The shared link was created using a custom version of Ergogen:`,` `,X.jsx(`strong`,{children:e.customErgogenWarning.shared}),`.`,X.jsx(`br`,{}),`You can investigate the repository used here:`,X.jsx(`br`,{}),X.jsx(s5,{href:e.customErgogenWarning.url,target:`_blank`,rel:`noopener noreferrer`,"data-testid":r&&`${r}-custom-repo-link`,children:e.customErgogenWarning.label})]})]})]}),X.jsxs(c5,{children:[X.jsx(u5,{onClick:n,size:`medium`,"data-testid":r&&`${r}-cancel`,"aria-label":`Cancel configuration loading`,children:`Cancel`}),X.jsx(l5,{onClick:t,size:`medium`,"data-testid":r&&`${r}-accept`,"aria-label":`Accept and load configuration`,children:`Accept and Load`})]})]})}),gx=S.div`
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
`,_x=S.div`
  background-color: ${Q.colors.backgroundLight};
  border: 1px solid ${Q.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 550px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,e5=S.h2`
  margin: 0 0 0.5rem 0;
  font-size: ${Q.fontSizes.h3};
  color: ${Q.colors.error};
`,t5=S.p`
  margin: 0 0 1.5rem 0;
  font-size: ${Q.fontSizes.base};
  color: ${Q.colors.textDarker};
  line-height: 1.4;
`,n5=S.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
`,r5=S.div`
  background-color: ${Q.colors.backgroundLighter};
  border-left: 4px solid ${Q.colors.warningDark};
  padding: 1rem;
  border-radius: 4px;
`,i5=S.div`
  font-size: ${Q.fontSizes.base};
  font-weight: ${Q.fontWeights.bold};
  color: ${Q.colors.warningDark};
  margin-bottom: 0.25rem;
`,a5=S.span`
  background-color: ${Q.colors.warningDark};
  color: ${Q.colors.white};
  font-size: 10px;
  padding: 2px 6px;
  border-radius: 4px;
  margin-left: 8px;
  font-weight: ${Q.fontWeights.semiBold};
  text-transform: uppercase;
  display: inline-block;
  vertical-align: middle;
`,o5=S.div`
  font-size: ${Q.fontSizes.bodySmall};
  color: ${Q.colors.textDark};
  line-height: 1.5;

  strong {
    color: ${Q.colors.text};
  }
`,s5=S.a`
  display: inline-block;
  margin-top: 0.5rem;
  color: ${Q.colors.accent};
  text-decoration: underline;
  word-break: break-all;

  &:hover {
    color: ${Q.colors.accentSecondary};
  }
`,c5=S.div`
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
`,l5=S($)`
  background-color: ${Q.colors.accent};
  color: ${Q.colors.white};

  &:hover {
    background-color: ${Q.colors.accentDark};
  }
`,u5=S($)`
  background-color: ${Q.colors.backgroundLighter};
  color: ${Q.colors.textDark};

  &:hover {
    background-color: ${Q.colors.buttonHover};
  }
`,d5=null,f5=!1,p5=e=>z(e,!1,`share_link`,`SHARE_LINK_INVALID`),m5=()=>{f5||(d5=uh(),f5=!0,d5&&!d5.success&&p5(d5.message));let e=d5,t=[],n=null,r=e?.success?e.config:null,[i,a]=A.useState(null);return A.useEffect(()=>{a(r)},[r]),e&&(e.success||(n=e.message),window.history.replaceState(null,``,window.location.pathname+window.location.search)),X.jsx(rl,{initialInjectionInput:t,hashError:n,children:X.jsx(h5,{hasInitialSharedConfig:r!==null,pendingSharedConfig:i})})},h5=({hasInitialSharedConfig:e,pendingSharedConfig:t})=>{let n=il(),r=n?.configInput,i=o(),a=function(){let[e,t]=A.useState(null),n=A.useRef(!1),r=new URLSearchParams(window.location.search).has(`force_update`);if(A.useEffect(()=>{(function(e){if(!(`serviceWorker`in navigator)||new URL(`/`,window.location.href).origin!==window.location.origin)return;let t=()=>{let t=`/service-worker.js`;window.location.hostname===`localhost`||window.location.hostname===`[::1]`||window.location.hostname.match(/^127(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}$/)?(mx(t,e),navigator.serviceWorker.ready.then(()=>{console.log(`[SW] This web app is being served cache-first by a service worker. See https://cra.link/PWA for more details.`)})):px(t,e)};document.readyState===`complete`?t():window.addEventListener(`load`,t,{once:!0})})({onUpdate:e=>{t(e)}})},[]),r)return()=>{console.log(`[SW] Force-update triggered via ?force_update URL parameter.`),window.location.reload()};if(e)return()=>{if(n.current)return;n.current=!0;let t;if(`serviceWorker`in navigator){let e=!1;navigator.serviceWorker.addEventListener(`controllerchange`,()=>{e||(e=!0,t&&clearTimeout(t),window.location.reload())})}let r=e.waiting;r?(r.postMessage({type:`SKIP_WAITING`}),t=setTimeout(()=>{window.location.reload()},1e3)):window.location.reload()}}(),s=function(){let[e,t]=A.useState(null),[n,r]=A.useState(!1),i=A.useRef(!1),[a,o]=A.useState(!1),s=new URLSearchParams(window.location.search).has(`force_install`);return A.useEffect(()=>{{let e=typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(display-mode: standalone)`).matches,t=window.navigator.standalone===!0;o(e||t)}let e=e=>{e.preventDefault(),t(e),console.log(`[PWA] beforeinstallprompt event fired and captured.`)},n=()=>{console.log(`[PWA] appinstalled event fired.`),o(!0),i.current=!1,r(!1)};return window.addEventListener(`beforeinstallprompt`,e),window.addEventListener(`appinstalled`,n),()=>{window.removeEventListener(`beforeinstallprompt`,e),window.removeEventListener(`appinstalled`,n)}},[]),{onInstall:()=>{if(!i.current){if(R(`pwa_install_click`),i.current=!0,r(!0),e){let n=e;Promise.resolve().then(()=>n.prompt()).then(()=>n.userChoice).then(e=>{e.outcome===`accepted`?(console.log(`[PWA] User accepted the install prompt`),R(`pwa_install_accepted`),o(!0)):(console.log(`[PWA] User dismissed the install prompt`),R(`pwa_install_dismissed`))}).catch(()=>{}).finally(()=>{i.current=!1,r(!1),t(null)})}else console.log(`[PWA] Install prompt triggered (deferredPrompt is not available on this device/browser)`),alert(`PWA installation is not supported by this browser or is restricted on this device. If you are on iOS/iPadOS, please open this site in Safari and select "Add to Home Screen" from the Share menu.`),i.current=!1,r(!1)}},isAvailable:!!e||s,isInstalled:a,isInstalling:n}}(),c=A.useRef(0);c.current=n?.configs?.length||0,A.useEffect(()=>{R(`page_view`,{page_path:i.pathname,stored_configs_count:c.current})},[i.pathname]);let d=A.useRef(!1),[p,m]=A.useState(e),{currentConflict:h,processInjectionsWithConflictResolution:g,handleConflictResolution:_,handleConflictCancel:v}=pn({setInjectionInput:e=>n?.setInjectionInput(e),setConfigInput:e=>n?.loadPreview(e),generateNow:async(e,t,r)=>{n&&await n.generateNow(e,t,r)},getCurrentInjections:()=>n?.injectionInput||[],onComplete:async(e,t)=>{localStorage.setItem(`ergogen:injection`,JSON.stringify(t))},setError:e=>n?.setError(e)}),[y,b]=A.useState(null),x=(e,t)=>{let n=N,r=ue(`github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935`),i=!0,a,o,s;if(e){let t=de(n),r=de(e);t&&r&&!F(t,r)&&(i=!1,a={current:n,shared:e})}if(t){if(pe(t)&&t!==r){i=!1;let e=P(t);s={shared:t,url:e.url,label:e.label}}let e=fe(r)||U(),n=fe(t);if(e&&n){let t=de(e),r=de(n);t&&r&&!F(t,r)&&(i=!1,o={current:e,shared:n})}}return{isCompatible:i,guiWarning:a,ergogenWarning:o,customErgogenWarning:s}},S=A.useCallback((e,t)=>{n&&(t!==void 0&&t.length>0?g(t,e).catch(e=>{z(e instanceof Error?e:String(e),!1,`share_link`),n.setError(`Failed to process injections: ${e instanceof Error?e.message:`Unknown error`}`)}):(n.loadPreview(e),n.generateNow(e,n.injectionInput,{pointsonly:!1}).catch(B(n.setError,`Failed to generate`))))},[n,g]),C=()=>{y&&(R(`shared_config_accepted`,{has_injections:!!(y.injections&&y.injections.length>0),injections_count:y.injections?.length||0}),S(y.config,y.injections),b(null))},w=()=>{y&&R(`shared_config_declined`,{has_injections:!!(y.injections&&y.injections.length>0),injections_count:y.injections?.length||0}),b(null)};A.useEffect(()=>{if(!n||!t||d.current)return;d.current=!0,m(!1);let e=x(t.guiVersion,t.ergogenVersion);e.isCompatible?S(t.config,t.injections):b({config:t.config,injections:t.injections,report:e})},[n,t,S]),A.useEffect(()=>{if(!n)return;let e=()=>{let e=uh();if(e){if(e.success){let t=e.config,n=x(t.guiVersion,t.ergogenVersion);n.isCompatible?S(t.config,t.injections):b({config:t.config,injections:t.injections,report:n}),window.history.replaceState(null,``,window.location.pathname+window.location.search)}else p5(e.message),n.setError(e.message),window.history.replaceState(null,``,window.location.pathname+window.location.search)}};return window.addEventListener(`hashchange`,e),()=>{window.removeEventListener(`hashchange`,e)}},[n,S]);let T=p||y!==null||h!==null,E=B(n?.setError,`Failed to resolve the library conflict`);return X.jsxs(X.Fragment,{children:[y&&X.jsx(hx,{report:y.report,onAccept:C,onCancel:w,"data-testid":`share-compatibility-dialog`}),h&&X.jsx(md,{injectionName:h.name,injectionType:h.type,onResolve:(e,t)=>{_(e,t).catch(E)},onCancel:v,"data-testid":`conflict-dialog`}),n?.isBulkDownloadOpen&&X.jsx(e8,{isOpen:n.isBulkDownloadOpen,configs:n.configs,injections:n.injectionInput,debug:n.debug,stlPreview:n.stlPreview,autorouting:n.autorouting,isPreview:n.isPreview,activeConfigId:n.activeConfigId??void 0,routedPcbs:n.routedPcbs,autoroutingSettings:n.autoroutingSettings,onClose:()=>n.setIsBulkDownloadOpen(!1),"data-testid":`bulk-download-dialog`}),X.jsx(i4,{onUpdate:a}),X.jsx(g4,{visible:n?.isGenerating??!1,"data-testid":`loading-bar`}),X.jsx(s3,{}),X.jsx(g3,{isOpen:n?.showSideNav??!1,onClose:()=>n?.setShowSideNav(!1),"data-testid":`side-navigation`}),X.jsx(g5,{children:X.jsxs(f,{children:[X.jsx(u,{path:`/`,element:r?X.jsx(p0,{pwaState:s}):T?null:X.jsx(l,{to:{pathname:`/new`,search:i.search},replace:!0})}),X.jsx(u,{path:`/new`,element:X.jsx(gy,{})}),X.jsx(u,{path:`*`,element:X.jsx(l,{to:`/`,replace:!0})})]})}),n?.currentConflict&&X.jsx(md,{injectionName:n.currentConflict.name,injectionType:n.currentConflict.type,onResolve:(e,t)=>{n.handleConflictResolution(e,t).catch(E)},onCancel:n.handleConflictCancel,"data-testid":`conflict-resolution-dialog`})]})},g5=S.div`
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  overflow: auto;
`,_5=!1,e7=e=>{_5||=(e.editor.defineTheme(`ergogen-theme`,{base:`vs-dark`,inherit:!0,rules:[],colors:{"editor.background":Q.colors.backgroundLight}}),!0)};ut();var t7=S.div`
  display: flex;
  flex-direction: column;
  color: ${Q.colors.text};
  height: 100%;
  width: 100%;
  font-family: ${Q.fonts.body};
`,n7=d`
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
    font-family: ${Q.fonts.body};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    color: ${Q.colors.text};
  }

  code {
    font-family: ${Q.fonts.code};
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
`;h.config({paths:{vs:`/monaco/vs`}}),h.init().then(e=>{e7(e);let t=document.getElementById(`root`);te.createRoot(t).render(X.jsx(A.StrictMode,{children:X.jsx(a,{basename:`/`,children:X.jsxs(t7,{children:[X.jsx(n7,{}),X.jsx(m5,{})]})})}))}).catch(e=>{z(e instanceof Error?e:String(e),!0,`unhandled_rejection`)});export{z as n,Q as t};