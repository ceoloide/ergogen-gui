const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/PcbPreview-BKFZGZGQ.js","assets/rolldown-runtime-9C0vUP4u.js","assets/vendor-DxycOb7v.js","assets/StlPreview-D6pkvUtV.js","assets/three-Cop7JwGL.js"])))=>i.map(i=>d[i]);
import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{A as t,C as o,D as n,E as i,F as a,I as r,L as s,M as c,N as l,O as u,P as d,S as f,T as p,_ as m,b as h,f as g,g as _,h as v,j as y,k as b,m as x,p as S,v as C,w,x as T,y as E,z as D}from"./vendor-DxycOb7v.js";import{t as O}from"./js-yaml-CSDpS7SG.js";import{t as k}from"./jszip-CoA1kNXB.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var A=e(D()),j=e(r()),ee=e(E()),te=()=>{if(typeof window>`u`||!(`Worker`in window))return null;try{return new Worker(new URL(`/assets/ergogen.worker-DGtEIPhx.js`,``+import.meta.url),{type:`module`})}catch(e){return console.error(`Failed to create worker:`,e),null}},ne=()=>{if(typeof window>`u`||!(`Worker`in window))return null;try{return new Worker(new URL(`/assets/jscad.worker-DTuD2fYP.js`,``+import.meta.url),{type:`module`})}catch(e){return console.error(`Failed to create JSCAD worker:`,e),null}},M=()=>{if(typeof window>`u`||!(`Worker`in window))return null;try{return new Worker(new URL(`/assets/autorouter.worker-cV_-ctYi.js`,``+import.meta.url),{type:`module`})}catch{return null}},re={GENERATION_WORKER_FAILED:{kind:`app`,message:`The generation worker failed to load or threw an uncaught error.`,fix:`Reload the page. If the error comes back, report it with this console output.`},STL_WORKER_FAILED:{kind:`app`,message:`The STL conversion worker failed to load or threw an uncaught error.`,fix:`Reload the page. If the error comes back, turn off STL Preview in the settings and report the error with this console output.`},STL_CONVERSION_FAILED:{kind:`app`,message:`The STL conversion worker could not convert a case.`,fix:`Check that the case has a closed outline and an extrusion. If it does, report the error with this console output.`},STL_PREVIEW_FAILED:{kind:`app`,message:`The 3D preview of a case failed to render.`,fix:`Check that the browser has WebGL turned on. If the error comes back, turn off STL Preview in the settings and report the error with this console output.`},GENERATION_WORKER_TIMEOUT:{kind:`app`,message:`The generation worker did not finish in time.`,fix:`Generate the configuration alone in the editor. If it finishes there, download fewer configurations at once.`},CONFIG_INVALID:{kind:`config`,message:`Ergogen could not generate the configuration.`,fix:`Correct the configuration as the error under the editor says, then generate again.`},INJECTION_INVALID:{kind:`config`,message:`A custom footprint or template could not be loaded.`,fix:`Correct or delete the custom footprint or template that the error names, then generate again.`},SHARE_LINK_INVALID:{kind:`config`,message:`The app could not read the configuration in a share link.`,fix:`Copy the whole link again, or ask its sender for a new one.`},SHARE_LINK_COPY_FAILED:{kind:`app`,message:`The browser did not let the app copy a share link.`,fix:`Select the link in the dialog and copy it by hand, or allow clipboard access for this site.`},REPOSITORY_LOAD_FAILED:{kind:`config`,message:`The app could not load a configuration from a repository.`,fix:`Check the address of the repository, that it is public, and that it holds an Ergogen configuration, then load it again.`},LOCAL_FILE_LOAD_FAILED:{kind:`config`,message:`The app could not load a configuration from a local file.`,fix:`Choose a YAML or JSON file, or a ZIP or EKB archive that holds a configuration, then load it again.`},AUTOROUTING_BOARD_INVALID:{kind:`config`,message:`The autorouter could not read a PCB or its extra rules.`,fix:`Set the template of the PCB to kicad8, and correct the extra rules in the settings as the message beside the PCB says.`},AUTOROUTING_FAILED:{kind:`app`,message:`The autorouter stopped before it routed a PCB.`,fix:`Reload the page and route the PCB again, with a longer time limit in the settings if it ran out of time. If the error comes back, report it with this console output.`},BULK_DOWNLOAD_FAILED:{kind:`app`,message:`The app could not create the archive of the configurations.`,fix:`Download fewer configurations at once. If the error comes back, report it with this console output.`},CONFIG_STORAGE_FAILED:{kind:`app`,message:`The app could not read or write the configurations in the browser storage.`,fix:`Allow this site to store data, and free space if the storage is full. Do not clear the data of this site, because that deletes the configurations.`},SERVICE_WORKER_FAILED:{kind:`app`,message:`The browser did not register the service worker, so the app does not work offline.`,fix:`Allow this site to store data, then reload the page. Private windows can block service workers.`},UNCLASSIFIED:{kind:`app`,message:`The app caught an error that has no diagnostic code.`,fix:`Report the error with this console output, so that a maintainer can give it a code.`}},N=class extends Error{code;constructor(e,t){super(re[e].message,t),this.name=`DiagnosticError`,this.code=e}},ie=e=>e instanceof N&&e.cause!==void 0?ie(e.cause):e instanceof Error?e.message:String(e),ae=`https://github.com/ceoloide/ergogen-gui/blob/main/docs/diagnostics.md`,oe=`.agents/skills/ergogen-gui-diagnostics/SKILL.md`,se=(e,t,n)=>{let r=re[e],i=e.toLowerCase();return[`${e}: ${r.message}`,...n===r.message?[]:[`Error: ${n}`],`Location: ${t}`,`Fix: ${r.fix}`,`Docs: ${ae}#${i}`,`Agents: ${oe}#${i}`].join(`
`)},P=(e,t,n)=>{try{return{ok:!0,value:n()}}catch(n){return{ok:!1,error:{kind:e,key:t,cause:n}}}},F=e=>P(`read`,e,()=>localStorage.getItem(e)),ce=(e,t)=>P(`write`,e,()=>localStorage.setItem(e,t)),le=e=>P(`remove`,e,()=>localStorage.removeItem(e)),ue=(e,t)=>P(`parse`,e,()=>JSON.parse(t)),de=e=>{let t=F(e);return t.ok?t.value?ue(e,t.value):{ok:!0,value:void 0}:t},fe=(e,t)=>P(`write`,e,()=>localStorage.setItem(e,JSON.stringify(t))),pe=`ergogen:config`,me=`ergogen:multi-config`,he=`LOCAL_STORAGE_CONFIG`,ge=`ergogen:deleted-config`,_e=`ergogen:settings`,et=`ergogen:config:`,tt=`ergogen:consent:sendUsageMetrics`,nt=`ergogen:injection`,rt=`0.23.9`,it=e=>{let t=`v${C.version}`,n=C.version,r=typeof C.repository==`string`?C.repository:typeof C.repository==`object`&&C.repository!==null&&`url`in C.repository?C.repository.url:`https://github.com/ergogen/ergogen`,i=r.startsWith(`github:`)?r.replace(`github:`,`https://github.com/`):r.replace(/^git\+/,``).replace(/\.git$/,``);if(!e)return{label:t,url:i,displayText:n,isCustom:!1,isHash:!1,isTag:!1};if(e.includes(`@`)){let t=e.split(`@`),n=t[1]||e;return{label:e,url:e.startsWith(`ergogen@`)?`${i}/releases/tag/v${n}`:`https://www.npmjs.com/package/${t[0]}`,displayText:n,isCustom:!0,isHash:!1,isTag:!0}}let a=e.startsWith(`github:`)?e.slice(7):e,[o,s]=a.split(`#`),c=o===`ergogen/ergogen`,l=`https://github.com/${o}`;if(c){if(!s)return{label:`latest`,url:l,displayText:n,isCustom:!1,isHash:!1,isTag:!1};if(/^v\d+\.\d+\.\d+$/.test(s))return{label:s,url:`${l}/releases/tag/${s}`,displayText:s.slice(1),isCustom:!1,isHash:!1,isTag:!0};let e=s.length===40&&/^[0-9a-fA-F]{40}$/.test(s),r=e?t:s;return{label:s,url:e?`${l}/commit/${s}`:`${l}/tree/${s}`,displayText:r,isCustom:!0,isHash:e,isTag:!e}}if(!s)return{label:a,url:l,displayText:n,isCustom:!0,isHash:!1,isTag:!1};let u=s.length===40&&/^[0-9a-fA-F]{40}$/.test(s),d=u?t:s;return{label:a,url:u?`${l}/commit/${s}`:`${l}/tree/${s}`,displayText:d,isCustom:!0,isHash:u,isTag:!u}},at=e=>{if(!e||e===`undefined`||e===`null`)return`github:ergogen/ergogen#v${C.version}`;if(e.includes(`@`)){let t=e.split(`@`),n=t[1]||e,r=t[0];return`github:${r===`ergogen`?`ergogen/ergogen`:r}#v${n}`}let[t,n]=(e.startsWith(`github:`)?e.slice(7):e).split(`#`);return n?`github:${t}#${n}`:`github:${t}#v${C.version}`},ot=e=>{let t=e.replace(/^v/,``).match(/^(\d+)\.(\d+)\.(\d+)/);return t?[Number(t[1]),Number(t[2]),Number(t[3])]:null},st=(e,t)=>{let[n,r,i]=e,[a,o,s]=t;return n===a?r===o?i>=s:r>o:n>a},ct=e=>e.match(/(?:^|#|@|v)(\d+\.\d+\.\d+)/)?.[1]??null,I=e=>{let[t]=(e.startsWith(`github:`)?e.slice(7):e).split(`#`);return!e.startsWith(`github:`)&&!e.includes(`/`)?!1:t!==`ergogen/ergogen`},lt=()=>{if(typeof window>`u`)return!1;let e=window.navigator;return typeof window.matchMedia==`function`&&window.matchMedia(`(display-mode: standalone)`).matches||e.standalone===!0},ut=e=>{if(typeof window>`u`)return!0;if(window.__FORCE_ANALYTICS__===!0||e&&e.startsWith(`G-TEST`))return!1;let t=window.location.hostname;return!!(t===`localhost`||t===`127.0.0.1`||t===`[::1]`||t.endsWith(`.localhost`))},L=()=>{if(typeof document>`u`||!document.cookie)return;let e=document.cookie.split(`;`);for(let t of e){let e=t.indexOf(`=`),n=(e>-1?t.substring(0,e):t).trim();if(n.startsWith(`_ga`)){document.cookie=`${n}=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`;let e=window.location.hostname.split(`.`);for(;e.length>0;){let t=e.join(`.`);document.cookie=`${n}=; Path=/; Domain=.${t}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,document.cookie=`${n}=; Path=/; Domain=${t}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,e.shift()}}}},dt=()=>{if(typeof indexedDB<`u`)try{indexedDB.deleteDatabase(`workbox-background-sync`)}catch{}},ft=()=>{if(typeof window<`u`&&window.location)return`${window.location.origin&&window.location.origin!==`null`?window.location.origin:`${window.location.protocol||`https:`}//${window.location.hostname||`localhost`}`}${window.location.pathname||`/`}`},pt=()=>{if(typeof document>`u`||!document.referrer)return{};let e;try{e=new URL(document.referrer)}catch{return{}}return{page_referrer:e.origin===window.location.origin?`${e.origin}${e.pathname}`:document.referrer}},mt,ht=e=>{let t=de(e);if(t.ok)return t.value;if(t.error.kind!==`parse`)throw t.error.cause},gt=()=>{if(ht(`ergogen:config:sendUsageMetrics`)===!1)return!0;let e=ht(_e);return typeof e==`object`&&!!e&&`sendUsageMetrics`in e&&e.sendUsageMetrics===!1},_t=()=>{if(typeof window>`u`)return!1;if(mt!==void 0)return mt;try{let e=ht(tt);if(typeof e==`boolean`)return e;if(gt())return!1}catch{return!1}return!lt()},en=e=>{mt=fe(`ergogen:consent:sendUsageMetrics`,e).ok?void 0:e},tn=!1,nn=()=>{if(typeof window>`u`)return;let e=_t(),t=`G-46F2L343EK`,n=ut(t),r=document.getElementById(`gtag-script`);if(r||(tn=!1),e&&!n){delete window[`ga-disable-`+t];let e=window,n={send_page_view:!1,allow_google_signals:!1,allow_ad_personalization_signals:!1},i=()=>e.gtag?.(`set`,{page_location:ft(),...pt()});if(r)tn&&=(i(),e.gtag?.(`config`,t,{...n,...pt()}),!1);else{let r=document.createElement(`script`);r.async=!0,r.src=`https://www.googletagmanager.com/gtag/js?id=${t}`,r.id=`gtag-script`,document.head.appendChild(r);let a=e.dataLayer||[];e.dataLayer=a,e.gtag=function(){a.push(arguments)},e.gtag(`js`,new Date),i(),e.gtag(`config`,t,{...n,...pt()}),tn=!1}mn()}else window[`ga-disable-`+t]=!0,r&&(tn=!0),L(),dt(),hn()},rn=new Set([`yaml`,`yml`,`json`,`zip`,`ekb`]),an=e=>{let t=e.lastIndexOf(`.`),n=t>=0?e.slice(t+1).toLowerCase():``;return rn.has(n)?n:`other`},on=new Set([`footprint`,`outline`,`template`]),sn=e=>on.has(e)?e:`other`,cn=100,ln=/^at\s|^[^\s@]*@\S+:\d+:\d+$/,un=e=>{if(!e.stack)return;let t=String(e),n=(e.stack.startsWith(t)?e.stack.slice(t.length):e.stack).split(`
`).map(e=>e.trim()).filter(e=>ln.test(e));return n.length>0?n.join(` `).slice(0,cn):void 0},R=(e,t)=>{if(_t()&&!ut(`G-46F2L343EK`)&&window.gtag){let n={page_location:ft(),...pt()};window.gtag(`set`,n),window.gtag(`event`,e,{...n,gui_version:rt,ergogen_version:at(`github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935`),is_pwa:lt(),...t})}},z=(e,t,n,r=`UNCLASSIFIED`)=>{let i=e instanceof N?e.code:r;console.error(se(i,n,ie(e))),R(`exception`,{description:`[${n}] ${i}`,fatal:t,error_stack:e instanceof Error?un(e):void 0,error_code:i,error_kind:re[i].kind,error_location:n})},dn=!1,fn=e=>{z(e.error||e.message,!1,`unhandled_error`)},pn=e=>{z(e.reason||`Unhandled Promise Rejection`,!1,`unhandled_rejection`)},mn=()=>{typeof window<`u`&&(dn||=(window.addEventListener(`error`,fn),window.addEventListener(`unhandledrejection`,pn),!0))},hn=()=>{typeof window<`u`&&(dn&&=(window.removeEventListener(`error`,fn),window.removeEventListener(`unhandledrejection`,pn),!1))},B=(e,t)=>n=>{z(n instanceof Error?n:String(n),!1,`unhandled_rejection`),e?.(`${t}: ${ie(n)}`)};function gn(e,t){if(!e||typeof e!=`object`)return!1;for(let n of t)if(e[n]===!0)return!0;for(let n of Object.keys(e))if(gn(e[n],t))return!0;return!1}var _n=e=>Math.round((e+2**-52)*100)/100,er=e=>{if(!e||typeof e!=`object`)return;let t=e.meta;if(!t||typeof t!=`object`)return;let n=t.zone;if(n){if(typeof n==`object`&&n)return n.name;if(typeof n==`string`)return n}},tr=e=>typeof e==`number`||typeof e==`string`||typeof e==`object`&&!!e;function nr(e,t,n,r){let i=O.load(e)||{},a=O.load(t)||{},o=i.outlines||{},s=Object.keys(o),c=s.filter(e=>!e.startsWith(`_`)).length,l=s.length,u=Object.keys(i.pcbs||{}).length,d=Object.keys(i.cases||{}).length,f=gn(i.pcbs,[`reversible`,`reverse`]),p=i.points||{},m=Object.keys(p.zones||{}).length,h=p.zones||{},g=Object.keys(h),_=tr(p.mirror),v=_||Object.values(h).some(e=>tr(e?.mirror)),y=g.filter(e=>{let t=h[e];return t&&typeof t==`object`&&(`columns`in t||`rows`in t)}),b=y.length,x=b>0,S=``,C=``,w=``,T=0,E=Object.keys(a);if(x){let e=[...y].sort(),t=[],n=[],r=[];for(let i of e){let e=h[i],o=Object.keys(e?.columns||{}),s=Object.keys(e?.rows||{}),c=_||tr(e?.mirror),l=E.filter(e=>{let t=a[e];if(er(t)!==i)return!1;if(t&&typeof t==`object`){let e=t.meta;if(e&&typeof e==`object`&&e.mirrored===!0)return!1}return!0}).length;c&&(l*=2),t.push(o.length),n.push(s.length),r.push(l),T+=l}S=t.join(`,`),C=n.join(`,`),w=r.join(`,`)}let D=E.map(e=>{let t=a[e],n=er(t);return{name:e,type:n&&y.includes(n)?`K`:`A`,x:_n(t?.x??0),y:_n(t?.y??0),r:_n(t?.r??0)}});D.sort((e,t)=>e.x===t.x?e.y===t.y?e.r===t.r?e.name.localeCompare(t.name):e.r-t.r:e.y-t.y:e.x-t.x);let k=function(e){function t(e,t){return e>>>t|e<<32-t}let n=[],r=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,528734635,0x5be0cd19],i=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,961987163,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,310598401,607225278,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0xfc19dc6,604807628,770255983,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x6ca6351,338241895,666307205,773529912,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,275423344,430227734,506948616,659060556,883997877,958139571,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2],a=unescape(encodeURIComponent(e));for(let e=0;e<a.length;e++){let t=a.charCodeAt(e);n[e>>2]=(n[e>>2]??0)|t<<24-e%4*8}let o=a.length;n[o>>2]=(n[o>>2]??0)|128<<24-o%4*8;let s=(o+8>>6)+1;n[s*16-1]=o*8;for(let e=0;e<s;e++){let a=[];for(let t=0;t<16;t++)a[t]=n[e*16+t]||0;for(let e=16;e<64;e++){let n=a[e-2]??0,r=a[e-7]??0,i=a[e-15]??0,o=a[e-16]??0,s=t(i,7)^t(i,18)^i>>>3,c=t(n,17)^t(n,19)^n>>>10;a[e]=o+s+r+c|0}let o=r[0],s=r[1],c=r[2],l=r[3],u=r[4],d=r[5],f=r[6],p=r[7];for(let e=0;e<64;e++){let n=t(u,6)^t(u,11)^t(u,25),r=u&d^~u&f,m=p+n+r+(i[e]??0)+(a[e]??0)|0,h=(t(o,2)^t(o,13)^t(o,22))+(o&s^o&c^s&c)|0;p=f,f=d,d=u,u=l+m|0,l=c,c=s,s=o,o=m+h|0}r[0]=r[0]+o|0,r[1]=r[1]+s|0,r[2]=r[2]+c|0,r[3]=r[3]+l|0,r[4]=r[4]+u|0,r[5]=r[5]+d|0,r[6]=r[6]+f|0,r[7]=r[7]+p|0}let c=``;for(let e of r)c+=(e>>>24&255).toString(16).padStart(2,`0`),c+=(e>>>16&255).toString(16).padStart(2,`0`),c+=(e>>>8&255).toString(16).padStart(2,`0`),c+=(e&255).toString(16).padStart(2,`0`);return c}(D.map(e=>`${e.type}${e.x.toString()};${e.y.toString()};${e.r.toString()}`).join(`|`)).substring(0,12),A=!v&&f?T*2:T;return{total_generation_time_ms:n,count_outlines:c,count_raw_outlines:l,count_pcbs:u,count_cases:d,is_reversible:f,is_mirrored:v,count_zones:m,matrix_zones:b,has_matrix:x,matrix_col_counts:S,matrix_row_counts:C,matrix_key_counts:w,matrix_keys:T,keyboard_keys:A,config_id:k,previous_config_id:r}}var V=e=>Array.isArray(e)&&e.length===3&&typeof e[0]==`string`&&typeof e[1]==`string`&&typeof e[2]==`string`,rr=(e,t,n)=>!n||n.length===0?{hasConflict:!1}:n.some(n=>V(n)&&n[0]===e&&n[1]===t)?{hasConflict:!0,conflictingName:t}:{hasConflict:!1},ir=(e,t)=>{if(!t||t.length===0)return[];let n=[];for(let r of e){if(!V(r))continue;let[e,i]=r,a=rr(e,i,t);a.hasConflict&&n.push({injection:r,conflict:a})}return n},ar=(e,t,n)=>{if(!n||n.length===0)return t;let r=new Set(n.filter(t=>V(t)&&t[0]===e).map(e=>e[1])),i=1,a=`${t}_${i}`;for(;r.has(a);)i++,a=`${t}_${i}`;return a},or=(e,t,n)=>{let r=t?[...t]:[];for(let t of e){if(!V(t)){console.warn(`[mergeInjectionArraysWithResolution] Skipping invalid injection format:`,t);continue}let[e,i,a]=t;if(!rr(e,i,r).hasConflict)r.push([e,i,a]);else if(n!==`skip`){if(n===`overwrite`){let t=r.findIndex(t=>V(t)&&t[0]===e&&t[1]===i);t!==-1&&(r[t]=[e,i,a])}else if(n===`keep-both`){let t=ar(e,i,r);r.push([e,t,a])}}}return r},sr=e=>{let[t,n]=A.useState([]),r=t[0]??null,[i,a]=A.useState(null),[o,s]=A.useState(null),[c,l]=A.useState(null),u=A.useRef(!1),d=A.useCallback(async(t,r,i=null,o)=>{let c=o||e.getCurrentInjections();if(t.length===0){e.setInjectionInput(c),e.setConfigInput(r),await e.generateNow(r,c,{pointsonly:!1}),await e.onComplete?.(r,c);return}let u=t.filter(e=>V(e)?!0:(console.warn(`[useInjectionConflictResolution] Skipping invalid injection format:`,e),!1));if(u.length===0){e.setInjectionInput(c),e.setConfigInput(r),await e.generateNow(r,c,{pointsonly:!1}),await e.onComplete?.(r,c);return}let d=ir(u,c);if(d.length>0&&!i){let t=d.flatMap(({injection:e,conflict:t})=>V(e)&&t.hasConflict?[{injection:e,conflict:t}]:[]);R(`conflict_encountered`,{conflict_count:d.length}),n(t),a(u),s(r),l(c),e.onConflictPause?.();return}let f=or(u,c,i||`skip`);e.setInjectionInput(f),e.setConfigInput(r),await e.generateNow(r,f,{pointsonly:!1}),await e.onComplete?.(r,f)},[e]),f=A.useCallback(async(r,d)=>{let f=t[0];if(!u.current&&i&&o!==null&&f){if(d){u.current=!0;let d=o,f=c||e.getCurrentInjections(),p=i,m=t.length;n([]),a(null),s(null),l(null),R(`conflict_resolved`,{strategy:r,apply_to_all:!0,remaining_count:m});try{let t=or(p,f,r);e.setInjectionInput(t),e.setConfigInput(d),await e.generateNow(d,t,{pointsonly:!1}),await e.onComplete?.(d,t)}finally{u.current=!1}}else{R(`conflict_resolved`,{strategy:r,apply_to_all:!1,remaining_count:t.length});let[d,p]=f.injection,m=f.injection,h=t.slice(1);n(h);let g=[...c||e.getCurrentInjections()],_=[...i||[]];if(r===`overwrite`)g=g.filter(e=>e[0]!==d||e[1]!==p);else if(r===`skip`)_=_.filter(e=>e[0]!==d||e[1]!==p||e[2]!==m[2]);else if(r===`keep-both`){let e=[d,ar(d,p,g),m[2]];g=[...g,e],_=_.filter(e=>e[0]!==d||e[1]!==p||e[2]!==m[2])}if(h.length===0){u.current=!0;let t=o;a(null),s(null),l(null);try{let n=or(_,g,`skip`);e.setInjectionInput(n),e.setConfigInput(t),await e.generateNow(t,n,{pointsonly:!1}),await e.onComplete?.(t,n)}finally{u.current=!1}}else l(g),a(_)}}},[i,o,c,t,e]),p=A.useCallback(()=>{n([]),a(null),s(null),l(null)},[]),m=A.useCallback(()=>{R(`conflict_cancelled`,{remaining_count:t.length}),p(),e.setError?.(`Loading cancelled by user`)},[e,p,t.length]);return{currentConflict:A.useMemo(()=>r?{name:r.injection[1],type:r.injection[0]}:null,[r]),processInjectionsWithConflictResolution:d,handleConflictResolution:f,handleConflictCancel:m,clearConflicts:p}},cr={templates:`4.3.0`,outlines:`4.3.0`},lr=()=>C.version,ur=e=>{let[t=``]=e.split(`-`),n=t.replace(/^v/,``).split(`.`);for(;n.length<3;)n.push(`0`);return n.length>3||!n.every(e=>/^\d+$/.test(e))?null:[Number(n[0]),Number(n[1]),Number(n[2])]},dr=(e,t)=>{let n=ur(e),r=ur(t);if(!n||!r)return!1;let[i,a,o]=n,[s,c,l]=r;return i===s&&(a>c||a===c&&o>=l)},fr=(e,t)=>{let n=ot(t),r=ot(cr[e]);return n!==null&&r!==null&&st(n,r)},H=e=>{if(typeof window<`u`&&window.location)try{let t=new URLSearchParams(window.location.search).get(`ff_${e}`);if(t===`true`)return!0;if(t===`false`)return!1}catch(e){console.warn(`[FeatureFlags] Failed to check URL query parameters:`,e)}let t={templates:``,outlines:``}[e];return t===`true`||t!==`false`&&fr(e,lr())},pr=e(k()),mr=(e,t)=>{let n=`${t}/`,r=e;return r.startsWith(n)&&(r=r.substring(n.length)),r=r.replace(/\.(js|svg)$/,``)},hr=e=>{let t=e.file(`config.yaml`)||e.file(`config.yml`);if(!(t||=e.file(/^config\.(yaml|yml)$/i)[0]??null))throw Error(`The archive is missing a config.yaml file in the root directory.`);return t},gr=(e,t)=>{if(t&&e>52428800)throw Error(`File exceeds the maximum size limit of 50MB for archives (current size: ${(e/1048576).toFixed(1)}MB).`);if(!t&&e>0xa00000)throw Error(`File exceeds the maximum size limit of 10MB for text files (current size: ${(e/1048576).toFixed(1)}MB).`)},_r=(e,t,n)=>{let r=[];return e.forEach(e=>r.push([`footprint`,e.name,e.content])),t.forEach(e=>r.push([`outline`,e.name,e.content])),n.forEach(e=>r.push([`template`,e.name,e.content])),r},ei=async e=>{let t;try{t=await pr.default.loadAsync(e)}catch{throw Error(`The file appears to be corrupted. Please verify the file and try again.`)}let n=await hr(t).async(`string`),r=[],i=[];return t.forEach((e,t)=>{if(t.dir)return;let n=e.startsWith(`outlines/`)&&/\.(js|svg)$/.test(e);if(n||e.endsWith(`.js`)){if(e.startsWith(`footprints/`)){let n=t.async(`string`).then(t=>{let n=mr(e,`footprints`);r.push({type:`footprint`,name:n,content:t})});i.push(n)}else if(n&&H(`outlines`)){let n=t.async(`string`).then(t=>{let n=mr(e,`outlines`);r.push({type:`outline`,name:n,content:t})});i.push(n)}else if(e.startsWith(`templates/`)&&H(`templates`)){let n=t.async(`string`).then(t=>{let n=mr(e,`templates`);r.push({type:`template`,name:n,content:t})});i.push(n)}}}),await Promise.all(i),{config:n,injections:r}},ti=40,ni=3,U=class extends Error{constructor(e){super(e),this.name=`RateLimitError`}},ri=/^[A-Z][a-z]{2}, \d{2} [A-Z][a-z]{2} \d{4} \d{2}:\d{2}:\d{2} GMT$/,ii=e=>{let t=e?.trim()??``,n;if(/^\d+$/.test(t))n=Number(t);else if(ri.test(t))n=Math.ceil((Date.parse(t)-Date.now())/1e3);else return null;return n>0?n:null},ai=e=>{let[t,n]=e<60?[e,`second`]:e<3600?[Math.ceil(e/60),`minute`]:[Math.ceil(e/3600),`hour`];return`${t} ${n}${t===1?``:`s`}`},oi=(e,t)=>{let n=ii(t.headers.get(`Retry-After`));return`Too many requests to ${e}. Please wait${n===null?``:` ${ai(n)}`} and try again.`},si=class extends Error{constructor(e){super(e),this.name=`NotFoundError`}},ci=/^https?:\/\//i,W=/^[a-zA-Z0-9-]+\/[a-zA-Z0-9_.-]+$/,li=e=>{let t=e.trim();return W.test(t)?new URL(`https://github.com/${t}`):new URL(ci.test(t)?t:`https://${t}`)},ui=new class{providersByHostname=new Map;otherHostsProvider=null;register(e,t=[]){t.length===0&&(this.otherHostsProvider=e);for(let n of t)this.providersByHostname.set(n,e)}resolveHostname(e){return this.providersByHostname.get(e)??null}resolve(e){let t;try{t=li(e).hostname}catch{return null}return this.resolveHostname(t)??(ci.test(e.trim())?this.otherHostsProvider:null)}},G=e=>{let t=[],n=e.split(`
`),r={};for(let e of n){let n=e.trim();if(n.startsWith(`[submodule`))r.path&&r.url&&t.push({path:r.path,url:r.url}),r={};else{let e=n.indexOf(`=`);if(e!==-1){let t=n.substring(0,e).trim(),i=n.substring(e+1).trim();t===`path`?r.path=i:t===`url`&&(r.url=i)}}}return r.path&&r.url&&t.push({path:r.path,url:r.url}),t},di=e=>/^[A-Za-z0-9_.-]+$/.test(e)&&e!==`.`&&e!==`..`,fi=e=>{let[t,n]=e;if(e.length!==2||!t||!n)return null;let r=n.replace(/\.git$/,``);return!di(t)||!di(r)?null:{owner:t,repo:r}},pi=/^ssh:\/\/[\w.-]+@([^/:]+)(?::\d+)?\/(.*)$/,K=/^[\w.-]+@([^/:]+):(.*)$/,mi=(e,t)=>{let n=(t.startsWith(`ssh://`)?pi:K).exec(t);if(!n)return null;let[,r,i]=n;if(!r||!i)return null;let a=fi(i.replace(/\/$/,``).split(`/`));if(!a)return null;let o=r.toLowerCase(),s=ui.resolveHostname(o);return s instanceof gi?{provider:s,host:void 0,...a}:e.host&&new URL(e.host).hostname===o?{...e,...a}:null},hi=(e,t)=>{if(t.startsWith(`ssh://`)||!t.includes(`://`)&&/^[^/]*:/.test(t))return mi(e,t);if(!t.startsWith(`./`)&&!t.startsWith(`../`)){let e=ui.resolve(t);if(!(e instanceof gi))return null;try{let{owner:n,repo:r,host:i}=e.parseUrl(t);return{provider:e,owner:n,repo:r,host:i}}catch{return null}}let n=[e.owner,e.repo],r=t.endsWith(`/`)?t.slice(0,-1):t;for(;r.startsWith(`./`)||r.startsWith(`../`);)if(r.startsWith(`./`))r=r.slice(2);else{if(n.pop()===void 0)return null;r=r.slice(3)}n.push(...r.split(`/`));let i=fi(n);return i&&{...e,...i}},gi=class{async fetchConfig(e){let t=this.parseUrl(e),{owner:n,repo:r,branch:i,filePath:a,isRepoRoot:o}=t,s=t.host;console.log(`[GitHub] Starting fetch of ${n}/${r}`);let c=()=>({footprints:[],outlines:[],templates:[],pinnedCommits:new Map}),l=async(e,t,i,a,o,c)=>{let{footprints:l,outlines:u,templates:d,pinnedCommits:f}=e;try{let e=G(await this.fetchFileContent(n,r,`.gitmodules`,i,s));for(let t of e)if(t.path.includes(a)||t.path.includes(o)&&H(`outlines`)||t.path.includes(c)&&H(`templates`)){let e=t.path.includes(o),i=t.path.includes(c),p=e?o:i?c:a,m=e?u:i?d:l,h=t.path.substring(t.path.indexOf(p)+p.length+1),g=hi({provider:this,owner:n,repo:r,host:s},t.url);if(!g){console.warn(`Skipped submodule ${t.path}: the app cannot read its URL`);continue}let _=t=>g.provider.fetchFootprintsFromDirectory(g.owner,g.repo,``,t,e?[`.js`,`.svg`]:[`.js`],g.host),v=f.get(t.path),y=[],b=`the listing of its folder gives no pinned commit`;if(v)try{y=await _(v),b=`no file loaded at its pinned commit ${v}`}catch(e){if(e instanceof U)throw e;b=e instanceof si?`its repository has no commit ${v}`:`the read at its pinned commit ${v} failed with ${e}`}let x=``;if(y.length)x=`at its pinned commit ${v}`;else for(let e of[`main`,`master`])try{y=await _(e),x=`from its branch ${e}, because ${b}`;break}catch(n){if(n instanceof U)throw n;if(!(n instanceof si)||e===`master`){console.warn(`Failed to fetch submodule footprints of ${t.path}`);break}}x&&console.log(`[GitHub] Read submodule ${t.path} ${x}`);let S=y.map(e=>({name:h?`${h}/${e.name}`:e.name,content:e.content}));m.push(...S)}}catch(e){if(e instanceof U)throw e}};if(!o){if(!a)throw Error(`Invalid URL. File path not specified.`);let e=await this.fetchFileContent(n,r,a,i,s);gr(e.length,!1);let t=a.split(`/`).pop()||``;if(t!==`config.yaml`&&t!==`config.yml`)return{config:e,footprints:[],outlines:[],templates:[],configPath:t};let o=c(),{footprints:u,outlines:d,templates:f,pinnedCommits:p}=o,m=a.substring(0,a.lastIndexOf(`/`)),h=m?`${m}/footprints`:`footprints`,g=m?`${m}/outlines`:`outlines`,_=m?`${m}/templates`:`templates`;try{let e=await this.fetchFootprintsFromDirectory(n,r,h,i,[`.js`],s,p);u.push(...e)}catch(e){if(e instanceof U)throw e}if(H(`outlines`))try{let e=await this.fetchFootprintsFromDirectory(n,r,g,i,[`.js`,`.svg`],s,p);d.push(...e)}catch(e){if(e instanceof U)throw e}if(H(`templates`))try{let e=await this.fetchFootprintsFromDirectory(n,r,_,i,[`.js`],s,p);f.push(...e)}catch(e){if(e instanceof U)throw e}return await l(o,m,i,h,g,_),{config:e,footprints:u,outlines:d,templates:f,configPath:t}}let u=async e=>{let t=c(),{footprints:i,outlines:a,templates:o,pinnedCommits:u}=t,d=``,f=``,p=!0;try{d=await this.fetchFileContent(n,r,`config.yaml`,e,s),f=``}catch(t){if(t instanceof U)throw t;try{d=await this.fetchFileContent(n,r,`config.yml`,e,s),f=``}catch(t){if(t instanceof U)throw t;try{d=await this.fetchFileContent(n,r,`ergogen/config.yaml`,e,s),f=`ergogen`}catch(t){if(t instanceof U)throw t;try{d=await this.fetchFileContent(n,r,`ergogen/config.yml`,e,s),f=`ergogen`}catch(t){if(t instanceof U)throw t;let{configYamls:i,anyYamls:a}=await this.bfsForYamlFiles(n,r,e,s),o=i[0]??a[0];if(o===void 0)throw Error(`No YAML configuration files found in repository`);d=await this.fetchFileContent(n,r,o,e,s),f=o.includes(`/`)?o.substring(0,o.lastIndexOf(`/`)):``,p=i.length>0}}}}if(gr(d.length,!1),!p)return{config:d,footprints:[],outlines:[],templates:[],configPath:f};let m=f?`${f}/footprints`:`footprints`,h=f?`${f}/outlines`:`outlines`,g=f?`${f}/templates`:`templates`;try{let t=await this.fetchFootprintsFromDirectory(n,r,m,e,[`.js`],s,u);i.push(...t)}catch(e){if(e instanceof U)throw e}if(H(`outlines`))try{let t=await this.fetchFootprintsFromDirectory(n,r,h,e,[`.js`,`.svg`],s,u);a.push(...t)}catch(e){if(e instanceof U)throw e}if(H(`templates`))try{let t=await this.fetchFootprintsFromDirectory(n,r,g,e,[`.js`],s,u);o.push(...t)}catch(e){if(e instanceof U)throw e}return await l(t,f,e,m,h,g),{config:d,footprints:i,outlines:a,templates:o,configPath:f}};if(i!==`main`)return await u(i);try{return await u(`main`)}catch(e){if(e instanceof U)throw e;return await u(`master`)}}async fetchFootprintsFromDirectory(e,t,n,r,i,a,o){let s=[],c=async l=>{try{let u=await this.listDirectory(e,t,l,r,a);for(let d of u){let u=d.path.startsWith(l)?d.path:l?`${l}/${d.path}`:d.path;if(d.type===`file`){if(i.some(e=>d.name.endsWith(e)))try{let i=await this.fetchFileContent(e,t,u,r,a),o=n?u.slice(n.length+1).replace(/\.[^/.]+$/,``):u.replace(/\.[^/.]+$/,``);console.log(`[GitHub] Loaded footprint: ${o}`),s.push({name:o,content:i})}catch(e){if(e instanceof U)throw e;let t=e;console.warn(`Failed to fetch file content: ${u}`,t.stack||t)}}else d.type===`dir`?await c(u):d.type===`submodule`&&o?.set(u,d.commit)}}catch(e){if(e instanceof U||l===n)throw e}};return await c(n),s}async bfsForYamlFiles(e,t,n,r){let i=[],a=[],o=[{path:``,depth:0}],s=new Set,c=0;for(;o.length>0&&c<ti;){let{path:l,depth:u}=o.shift();if(!s.has(l)){s.add(l);try{c++;let s=await this.listDirectory(e,t,l,n,r);for(let e of s)if(e.type===`file`){let t=e.name.toLowerCase();(t.endsWith(`.yaml`)||t.endsWith(`.yml`))&&!t.startsWith(`.`)&&t.replace(/\.(yaml|yml)$/,``)!==`metadata`&&t.replace(/\.(yaml|yml)$/,``)!==`virtual_env`&&(e.name===`config.yaml`||e.name===`config.yml`?i.push(e.path):a.push(e.path))}else e.type===`dir`&&u<ni&&(e.name.startsWith(`.`)||o.push({path:e.path,depth:u+1}));if(i.length>0)break;let d=o[0];if(a.length>0&&(!d||d.depth>u))break}catch(e){if(e instanceof U)throw e}}}return{configYamls:i,anyYamls:a}}},_i=(e,t)=>{if(!e)return{isLimitExceeded:!1,error:null};if(t.includes(`raw.githubusercontent.com`))return e.status===429?(console.warn(`[GitHub] Raw content rate limit exceeded (429). Please wait 30 minutes and try again.`),{isLimitExceeded:!0,error:`You've reached your hourly request allowance for loading content from GitHub. Please wait 30 minutes and try again.`}):{isLimitExceeded:!1,error:null};let n=e.headers?.get(`X-RateLimit-Limit`)||`unknown`,r=e.headers?.get(`X-RateLimit-Remaining`)||`unknown`,i=e.headers?.get(`X-RateLimit-Used`)||`unknown`,a=e.headers?.get(`X-RateLimit-Reset`)||`unknown`;if(console.log(`[GitHub Rate Limit] Limit: ${n}, Remaining: ${r}, Used: ${i}, Reset: ${a}`),e.status===429)return{isLimitExceeded:!0,error:oi(`api.github.com`,e)};if(e.status===403&&r===`0`)return console.warn(`[GitHub] Rate limit exceeded. Please wait and try again in about an hour.`),{isLimitExceeded:!0,error:`Cannot load from GitHub right now. You've used your hourly request allowance. Please wait about an hour and try again.`};if(r!==`unknown`&&n!==`unknown`){let e=parseInt(n),t=parseInt(r),i=(e-t)/e*100;if(i>=80&&t>0)return console.warn(`[GitHub] Approaching rate limit: ${i.toFixed(1)}% used`),{isLimitExceeded:!1,error:`Loading from GitHub may become unavailable soon. You've used most of your hourly request allowance. This will reset within an hour.`}}return{isLimitExceeded:!1,error:null}},ea=class extends gi{rateLimitWarning=null;parseUrl(e){let t=`main`,n,r=li(e).pathname.split(`/`).filter(Boolean),[i,a]=r;if(!i||!a)throw Error(`Invalid GitHub URL. Must contain owner and repository.`);let o=a,s=r.length===2||r.length===4&&r[2]===`tree`;return s?r.length===4&&(t=r[3]??t):r[2]===`blob`||r[2]===`tree`?(t=r[3]??t,n=r.slice(4).join(`/`)):n=r.slice(2).join(`/`),o.endsWith(`.git`)&&(o=o.slice(0,-4)),{owner:i,repo:o,branch:t,filePath:n,isRepoRoot:s}}async fetchFileContent(e,t,n,r){let i=`https://raw.githubusercontent.com/${e}/${t}/${r}/${n}`,a=await fetch(i);if(this.checkRateLimits(a,i),!a.ok)throw Error(`Failed to fetch file content from GitHub: ${a.status}`);return await a.text()}async listDirectory(e,t,n,r){let i=`https://api.github.com/repos/${e}/${t}/contents/${n}?ref=${r}`,a=await fetch(i);if(this.checkRateLimits(a,i),!a.ok){let e=`Failed to list directory from GitHub: ${a.status}`;throw a.status===404?new si(e):Error(e)}let o=await a.json(),s=[];if(Array.isArray(o))s=o;else if(o&&typeof o==`object`&&`tree`in o&&Array.isArray(o.tree))s=o.tree;else throw Error(`Target path is not a directory`);return s.map(e=>{let t=e.name||e.path.split(`/`).pop()||``;return e.type===`file`&&e.download_url===null?{name:t,path:e.path,type:`submodule`,commit:e.sha}:{name:t,path:e.path,type:e.type===`tree`?`dir`:e.type===`blob`?`file`:e.type}})}checkRateLimits(e,t){let n=_i(e,t);if(n.error&&!this.rateLimitWarning&&(this.rateLimitWarning=n.error),n.isLimitExceeded)throw new U(n.error||`Rate limit exceeded`)}async fetchConfig(e){this.rateLimitWarning=null;let t=await super.fetchConfig(e);return this.rateLimitWarning&&(t.rateLimitWarning=this.rateLimitWarning),t}};ui.register(new ea,[`github.com`,`www.github.com`]);var ta=async e=>{let t=ui.resolve(e);if(!t)throw Error(`Unsupported repository provider URL`);return t.fetchConfig(e)};function na(e){return e.get(`github`)||e.get(`codeberg`)||e.get(`forgejo`)||e.get(`gitea`)||null}var ra=`Forgejo/Gitea requires a URL including the host (e.g., host/owner/repo)`;function ia(e,t){let n=t.trim();if(n.includes(`://`)||n.includes(`github.com`)||n.includes(`codeberg.org`))return{url:n};switch(e){case`github`:return{url:`https://github.com/${n}`};case`codeberg`:return{url:`https://codeberg.org/${n}`};case`forgejo`:{let e=n.split(`/`);return e.length>=2&&e[0]?.includes(`.`)?{url:`https://${n}`}:{error:ra}}}}var aa=class extends gi{parseUrl(e){let t=`main`,n,r=li(e).pathname.split(`/`).filter(Boolean),[i,a]=r;if(!i||!a)throw Error(`Invalid Codeberg URL. Must contain owner and repository name.`);let o=a,s=r.length===2||r.length===5&&r[2]===`src`&&(r[3]===`branch`||r[3]===`commit`);return s?r.length===5&&(t=r[4]??t):r.length>=5&&r[2]===`src`&&(r[3]===`branch`||r[3]===`commit`)?(t=r[4]??t,n=r.slice(5).join(`/`)):n=r.slice(2).join(`/`),o.endsWith(`.git`)&&(o=o.slice(0,-4)),{owner:i,repo:o,branch:t,filePath:n,isRepoRoot:s}}async fetchFileContent(e,t,n,r){let i=`https://codeberg.org/api/v1/repos/${e}/${t}/raw/${n}?ref=${r}`,a=await fetch(i);if(a.status===429)throw new U(oi(`codeberg.org`,a));if(!a.ok)throw Error(`Failed to fetch file content from Codeberg API: ${a.status}`);return await a.text()}async listDirectory(e,t,n,r){let i=`https://codeberg.org/api/v1/repos/${e}/${t}/contents${n?`/${n}`:``}?ref=${r}`,a=await fetch(i);if(a.status===429)throw new U(oi(`codeberg.org`,a));if(!a.ok){let e=`Failed to list directory from Codeberg API: ${a.status}`;throw a.status===404?new si(e):Error(e)}let o=await a.json();if(!Array.isArray(o))throw Error(`Target path is not a directory`);return o.map(e=>{let t=e.path||e.name;return e.type===`submodule`?{name:e.name,path:t,type:`submodule`,commit:e.sha}:{name:e.name,path:t,type:e.type}})}};ui.register(new aa,[`codeberg.org`,`www.codeberg.org`]);var oa=new class extends gi{parseUrl(e){let t=`main`,n,r=!0,i=li(e),a=i.origin,o=i.pathname.split(`/`).filter(Boolean),[s,c]=o;if(!s||!c)throw Error(`Invalid Forgejo/Gitea URL. Must contain owner and repository name.`);let l=c;return(r=o.length===2||o.length===5&&o[2]===`src`&&(o[3]===`branch`||o[3]===`commit`))?o.length===5&&(t=o[4]??t):o.length>=5&&o[2]===`src`&&(o[3]===`branch`||o[3]===`commit`)?(t=o[4]??t,n=o.slice(5).join(`/`)):n=o.slice(2).join(`/`),l.endsWith(`.git`)&&(l=l.slice(0,-4)),{owner:s,repo:l,branch:t,filePath:n,isRepoRoot:r,host:a}}async fetchFileContent(e,t,n,r,i){let a=`${i}/api/v1/repos/${e}/${t}/raw/${n}?ref=${r}`,o=await fetch(a);if(o.status===429)throw new U(oi(new URL(i).host,o));if(!o.ok)throw Error(`Failed to fetch file content from Gitea/Forgejo API: ${o.status}`);return await o.text()}async listDirectory(e,t,n,r,i){let a=`${i}/api/v1/repos/${e}/${t}/contents${n?`/${n}`:``}?ref=${r}`,o=await fetch(a);if(o.status===429)throw new U(oi(new URL(i).host,o));if(!o.ok){let e=`Failed to list directory from Gitea/Forgejo API: ${o.status}`;throw o.status===404?new si(e):Error(e)}let s=await o.json();if(!Array.isArray(s))throw Error(`Target path is not a directory`);return s.map(e=>{let t=e.path||e.name;return e.type===`submodule`?{name:e.name,path:t,type:`submodule`,commit:e.sha}:{name:e.name,path:t,type:e.type}})}};ui.register(oa);var sa=({processInjectionsWithConflictResolution:e,setError:t,showAddressError:n})=>{let[r,i]=A.useState(!1),a=A.useRef(!1);return A.useEffect(()=>{let r=e=>{z(e instanceof Error?e:String(e),!1,`repository_load`,`REPOSITORY_LOAD_FAILED`),n(`Failed to load from remote repository: ${e instanceof Error?e.message:String(e)}`)};a.current||(a.current=!0,(async()=>{let a=new URLSearchParams(window.location.search),o=a.get(`github`),s=a.get(`codeberg`),c=na(a);if(c){if(s&&!s.includes(`codeberg.org`))c=`https://codeberg.org/${s}`;else if(o&&!o.includes(`github.com`))c=`https://github.com/${o}`;else if(!o&&!s){let e=ia(`forgejo`,c);if(`error`in e){n(e.error),z(e.error,!1,`repository_load`,`REPOSITORY_LOAD_FAILED`);return}c=e.url}i(!0),console.log(`[useConfigLoader] Loading from URL parameter:`,c);try{let n=await ta(c);console.log(`[useConfigLoader] Fetch result:`,{configLength:n.config.length,footprintsCount:n.footprints.length,outlinesCount:n.outlines.length,configPath:n.configPath,rateLimitWarning:n.rateLimitWarning}),n.rateLimitWarning&&t(n.rateLimitWarning),await e(_r(n.footprints,n.outlines,n.templates),n.config)}catch(e){r(e)}finally{i(!1)}}})().catch(r))},[e,t,n]),{isLoading:r}},ca={info:`info`,deprecationWarning:`warning`,skippedWarning:`warning`,routingWarning:`warning`,error:`error`},la=[],ua=(e,t)=>e.some(t)?e.filter(e=>!t(e)):e,da=(e,t,n,{topic:r=``,sticky:i=!1}={})=>{let a=e=>e.source===t&&e.topic===r;if(!n)return ua(e,a);let o=e.find(a);if(o?.message===n&&(o.sticky||!i))return e;let s={source:t,severity:ca[t],message:n,topic:r,sticky:i};return o?e.map(e=>e===o?s:e):[...e,s]},fa=[`error`,`deprecationWarning`,`skippedWarning`],pa=(e,t)=>e.filter(e=>e.source===t).map(({message:e})=>e).join(`
`)||null,ma=la,ha=new Set,ga=e=>{if(e!==ma){ma=e;for(let e of ha)e()}},_a=()=>ma,eo=e=>(ha.add(e),()=>{ha.delete(e)}),to=(e,t,n)=>ga(da(ma,e,t,n)),q=e=>ga(((e,t)=>ua(e,e=>e.source===t))(ma,e)),no=()=>A.useSyncExternalStore(eo,_a),ro={showSettings:!1,isBulkDownloadOpen:!1,showSideNav:!1,showConfig:!0,showDownloads:!0},io=new Set,ao=e=>(io.add(e),()=>{io.delete(e)}),oo=e=>{ro={...ro,...e};for(let e of io)e()},so=e=>A.useSyncExternalStore(ao,()=>e(ro)),co=(e,t,n,r)=>JSON.stringify([e,t,n,r]),lo=(e,t,n,r)=>{if(!n)return!1;let i=e.active?.requestKey??e.settledRequestKey;return i===t||r!==void 0&&i===r},uo=e=>{e.cancelRequest?.(),e.cancelRequest=null,e.active=null,e.settledVersion=null,e.settledRequestKey=null},fo=e=>{uo(e),e.version+=1},po=(e,t)=>{fo(e);let n={...t,version:e.version};return e.active=n,n},mo=(e,t,n)=>e.active===t&&(e.active=null,e.settledVersion=n?t.version:null,e.settledRequestKey=n?t.requestKey:null,!0),ho=class extends Error{name=`WorkerRequestError`;reason;constructor(e,t){super(t),this.reason=e}},go=(e,t,n,r)=>{let i=new Map,a=0,o=!1,s=e=>{let t=i.get(e);return i.delete(e),t?.stopTimeout(),t},c=(e,t)=>s(e)?.reject(t),l=(e,t)=>{for(let n of[...i.keys()])c(n,new ho(e,t))};return e.onmessage=({data:e})=>{let n=e[t];if(n!==void 0)s(n)?.resolve(e);else if(e.type===`error`)for(let t of[...i.keys()])s(t)?.resolve(e)},e.onerror=e=>{o||(l(`crashed`,e.message||`Worker crash`),r?.(e.message))},{request:(r,s)=>{let l=s?.timeoutMs;a+=1;let u=n(a,s);return{response:new Promise((n,a)=>{if(o){a(new ho(`cancelled`,`The worker was disposed`));return}let s=l===void 0?void 0:AbortSignal.timeout(l),d=()=>c(u,new ho(`timeout`,`The worker did not answer within ${l} ms`));s?.addEventListener(`abort`,d,{once:!0}),i.set(u,{resolve:n,reject:a,stopTimeout:()=>s?.removeEventListener(`abort`,d)});try{e.postMessage({...r,[t]:u})}catch(e){c(u,e)}}),cancel:()=>{c(u,new ho(`cancelled`,`The request was cancelled`))}}},dispose:()=>{o=!0,e.terminate(),l(`cancelled`,`The worker was disposed`)}}},_o=(e,t,n)=>go(e,`requestId`,(e,n)=>`${n?.requestIdPrefix??t}${e}-${Date.now()}`,n),es=(e,t)=>go(e,`configVersion`,(e,t)=>t?.configVersion??e,t),ts=class extends Error{name=`AutorouteFailure`;reason;constructor(e,t){super(t),this.reason=e}},ns=e=>e instanceof ts&&(e.reason===`unsupported_board`||e.reason===`parse_error`)?`AUTOROUTING_BOARD_INVALID`:`AUTOROUTING_FAILED`,rs=2e4,is=`The autorouter reads only KiCad 8 boards. Please add "template: kicad8" to your PCB definition.`,as=({name:e,message:t,code:n})=>e===`KicadPcbError`&&n===`kicad-version-unsupported`?new ts(`unsupported_board`,is):new ts(e===`UnsupportedBoardError`?`unsupported_board`:e===`KicadPcbError`||e===`DsnParseError`||e===`ExtraRulesError`?`parse_error`:`unknown`,t),os=(e,t,n,r,i)=>new Promise((a,o)=>{let s=new AbortController,c={signal:s.signal},l=()=>{s.abort(),i()},u=e=>{l(),o(e)},d=()=>u(new ts(`worker_crash`,`The autorouter stopped unexpectedly.`));e.addEventListener(`message`,e=>{let n=e.data;n.id===t.id&&(n.type===`progress`?r?.(n.progress):n.type===`success`?(l(),a(n.result)):u(as(n.error)))},c),e.addEventListener(`error`,d,c),e.addEventListener(`messageerror`,d,c);for(let e of n.cancel)e.addEventListener(`abort`,()=>u(e.reason),c);n.timeout.addEventListener(`abort`,()=>u(new ts(`timeout`,`Routing did not finish within ${t.settings.timeLimitSeconds} seconds.`)),c);try{e.postMessage(t)}catch(e){u(e)}}),ss=({createWorker:e=M,watchdog:t=e=>AbortSignal.timeout(e)}={})=>{let n,r=1;return{routePcb:async(i,{settings:a,signal:o,onProgress:s})=>{if(n)throw new ts(`unknown`,`Another board is still being routed.`);o?.throwIfAborted();let c=e();if(!c)throw new ts(`unavailable`,`This browser cannot start the autorouter.`);let l=new AbortController;n=l;let u=!1,d=()=>{u||(u=!0,c.terminate(),n===l&&(n=void 0))},f=performance.now();try{return{...await os(c,{type:`route`,id:r++,pcb:i,settings:a},{cancel:o?[o,l.signal]:[l.signal],timeout:t(a.timeLimitSeconds*1e3+rs)},s,d),durationMs:performance.now()-f}}finally{d()}},dispose:()=>n?.abort()}},cs=20240108,ls=`_routed`,us=e=>{let t=e.match(/\(version\s+"?(\d+)"?\s*\)/);return t?Number(t[1]):null},ds=(e,t,n)=>{if(e.startsWith(`_`)||e.endsWith(ls)||Object.hasOwn(t,e))return`none`;let r=us(n);return r!==null&&r>=cs?`eligible`:`unsupported`},fs=(e,t,n)=>ds(e,t,n)===`eligible`,ps=(e,t)=>{if(!t(e))return e;let n=2;for(;t(`${e}_${n}`);)n++;return`${e}_${n}`},ms=(e,t,n,r)=>{let i=[...Object.values(n),...Object.values(r)].find(t=>t.sourceName===e);return i?i.routedName:ps(`${e}${ls}`,e=>t.includes(e)||Object.hasOwn(n,e)||Object.hasOwn(r,e))},hs=(e,t)=>{let n=Object.values(t);if(n.length===0)return{results:e,routedExposedNames:{}};let r=e?.pcbs??{},i=new Set([...Object.keys(r),...n.map(e=>e.routedName)]),a={};for(let e of n){if(!Object.hasOwn(r,e.routedName)){a[e.routedName]=e.routedName;continue}let t=ps(e.routedName,e=>i.has(e));i.add(t),a[e.routedName]=t}let o={},s=e=>{let t=a[e.routedName];t!==void 0&&(o[t]=e.pcb)};for(let[e,t]of Object.entries(r)){o[e]=t;for(let t of n)t.sourceName===e&&s(t)}for(let e of n)Object.hasOwn(r,e.sourceName)||s(e);let c={},l={};for(let e of n)c[e.sourceName]=e.dsn,l[e.sourceName]=e.ses;return{results:{...e,pcbs:o,pcbDsns:c,pcbSess:l},routedExposedNames:a}},gs=e=>e.replace(/"(?:[^"\\]|\\.)*"|\((uuid|tstamp)\s+(?:"[^"]*"|[^\s()"]+)\s*\)|\((date)\s+"\d{4}-\d{2}-\d{2}"\s*\)/g,(e,t,n)=>t||n?`(${t??n})`:e),_s=new WeakMap,ec=(e,t)=>{let n=e.sourcePcb;if(t===n)return!0;let r=_s.get(e);if(r?.current===t&&r.source===n)return r.matches;let i=gs(t)===gs(n);return _s.set(e,{current:t,source:n,matches:i}),i},tc=(e,t,n)=>{if(t&&!Object.hasOwn(t,e.sourceName))return`orphaned`;if(n!==e.settingsKey)return`stale`;let r=t?.[e.sourceName];return r===void 0||ec(e,r)?`fresh`:`stale`},nc=e=>`${e} has no connections left to route.`,rc=e=>e===1?`1 connection is still unrouted`:`${e} connections are still unrouted`,ic=(e,t)=>{let n=`Finish ${e.unrouted===1?`it`:`them`} in KiCad.`;return e.stoppedBy===`time`?`Autorouting of ${e.sourceName} stopped after ${t} seconds and delivered the best partial result (${rc(e.unrouted)}). ${n}`:`${e.routedName}.kicad_pcb is partially routed: ${rc(e.unrouted)}. ${n}`},ac={offline:`You appear to be offline, and the autorouter needs a connection the first time it runs.`,reload:`If a new version of the app was released, reload the page and try again.`},oc=(e,t,n)=>{let r=n?` ${ac[n]}`:``;return`Autorouting of ${e} failed: ${t.replace(/\.$/,``)}.${r} Your other outputs are unaffected.`},sc=`byConfig`,cc=3e3,lc=e=>typeof e==`object`&&!!e&&!Array.isArray(e),uc=e=>typeof e==`string`&&e.length>0&&e!==`__proto__`,dc=e=>lc(e)&&uc(e.sourceName)&&uc(e.routedName)&&typeof e.pcb==`string`&&typeof e.sourcePcb==`string`&&typeof e.dsn==`string`&&typeof e.ses==`string`&&typeof e.settingsKey==`string`&&(e.status===`complete`||e.status===`partial`)&&(e.stoppedBy===`converged`||e.stoppedBy===`passes`||e.stoppedBy===`effort`||e.stoppedBy===`time`)&&typeof e.unrouted==`number`&&Number.isSafeInteger(e.unrouted)&&e.unrouted>=0&&typeof e.durationMs==`number`&&Number.isFinite(e.durationMs)&&e.durationMs>=0,fc=e=>{let t={};if(!lc(e))return t;for(let[n,r]of Object.entries(e))dc(r)&&r.routedName===n&&(t[n]=r);return t},pc=async(e,t,n=AbortSignal.timeout(cc))=>{try{return!n.aborted&&await new Promise(r=>{let i=indexedDB.open(`ergogen:routed-pcbs`,1),a=!1,o=e=>{a||(a=!0,n.removeEventListener(`abort`,s),r(e))},s=()=>o(!1);n.addEventListener(`abort`,s,{once:!0}),i.addEventListener(`blocked`,s),i.onerror=s,i.onupgradeneeded=()=>i.result.createObjectStore(sc),i.onsuccess=()=>{let n=i.result;try{if(a)return;let r=n.transaction(sc,e);r.oncomplete=()=>o(!0),r.onabort=s,t(r.objectStore(sc))}catch{s()}finally{n.close()}}})}catch{return!1}},mc=new WeakMap,hc=()=>{try{if(typeof indexedDB!=`object`||indexedDB===null)return null;let e=mc.get(indexedDB);return e||(e=new Map,mc.set(indexedDB,e)),e}catch{return null}},gc=(e,t)=>{let n=hc();if(!n)return pc(`readwrite`,t).then(()=>void 0);let r=n.get(e),i=(async()=>{r&&await r,await pc(`readwrite`,t)})(),a=i.catch(()=>void 0);return n.set(e,a),a.finally(()=>{n.get(e)===a&&n.delete(e)}),i},_c=async e=>{let t=Object.create(null);if(!e.length)return t;let n=hc();if(!n)return{};let r=AbortSignal.timeout(cc),i=e.map(e=>n.get(e)).filter(e=>e!==void 0);return i.length&&!await((e,t)=>t.aborted?Promise.resolve(!1):new Promise(n=>{let r=!1,i=e=>{r||(r=!0,t.removeEventListener(`abort`,a),n(e))},a=()=>i(!1);t.addEventListener(`abort`,a,{once:!0}),Promise.all(e).then(()=>i(!0),()=>i(!0))}))(i,r)?{}:await pc(`readonly`,n=>{for(let r of e){let e=n.get(r);e.onsuccess=()=>{let n=fc(e.result);Object.keys(n).length&&(t[r]=n)}}},r)?t:{}},el=async e=>(await _c([e]))[e]??{},tl=async(e,t)=>{await gc(e,n=>n.put(t,e))},nl=async e=>{await gc(e,t=>t.delete(e))},rl={trackWidthMm:.15,clearanceMm:.2,viaDiameterMm:.56,viaDrillMm:.3,edgeClearanceMm:.2,holeClearanceMm:.2,minNeckWidthMm:.15,minTrackWidthMm:.1,minClearanceMm:.1,minViaDiameterMm:.25,minViaDrillMm:.15,extraRulesJson:``,maxPasses:200,timeLimitSeconds:300,seed:1},il=[`trackWidthMm`,`clearanceMm`,`viaDiameterMm`,`viaDrillMm`,`edgeClearanceMm`,`holeClearanceMm`,`minNeckWidthMm`,`minTrackWidthMm`,`minClearanceMm`,`minViaDiameterMm`,`minViaDrillMm`],al={maxPasses:{min:1,max:2e3},timeLimitSeconds:{min:10,max:1800},seed:{min:0,max:2**53-1}},ol=e=>Math.round(e*1e3),sl=e=>typeof e==`object`&&!!e&&!Array.isArray(e),cl=(e,t)=>{if(typeof e!=`number`||!Number.isFinite(e))return rl[t];let{min:n,max:r}=al[t];return Math.min(r,Math.max(n,Math.round(e)))},ll=e=>{let t=sl(e)?e:{},n=Object.fromEntries(il.map(e=>[e,((e,t)=>typeof e==`number`&&Number.isFinite(ol(e))&&ol(e)>=1?e:rl[t])(t[e],e)]));return ol(n.viaDrillMm)>=ol(n.viaDiameterMm)&&(n.viaDiameterMm=rl.viaDiameterMm,n.viaDrillMm=rl.viaDrillMm),ol(n.minViaDrillMm)>=ol(n.minViaDiameterMm)&&(n.minViaDiameterMm=rl.minViaDiameterMm,n.minViaDrillMm=rl.minViaDrillMm),n.minNeckWidthMm=Math.min(n.minNeckWidthMm,n.trackWidthMm),{...n,extraRulesJson:typeof t.extraRulesJson==`string`?t.extraRulesJson:``,maxPasses:cl(t.maxPasses,`maxPasses`),timeLimitSeconds:cl(t.timeLimitSeconds,`timeLimitSeconds`),seed:cl(t.seed,`seed`)}},ul=e=>{if(e.trim()===``)return{};let t;try{t=JSON.parse(e)}catch(e){return{error:`The advanced rules are not valid JSON: ${e instanceof Error?e.message:String(e)}`}}return sl(t)?{rules:t}:{error:`The advanced rules must be a JSON object.`}},dl=e=>JSON.stringify(Object.fromEntries(Object.keys(rl).map(t=>[t,e[t]]))),fl=5e3,pl=e=>!e||!Array.isArray(e)?e:e.filter(e=>{if(!Array.isArray(e)||e.length!==3)return!0;let[t]=e;return!(t===`outline`&&!H(`outlines`)||t===`template`&&!H(`templates`))}),ml=e=>{if(!e||!Array.isArray(e))return null;let t=e.some(e=>Array.isArray(e)&&e[0]===`outline`),n=e.some(e=>Array.isArray(e)&&e[0]===`template`),r=t&&!H(`outlines`),i=n&&!H(`templates`);if(r||i){let e=[];return r&&e.push(`outlines`),i&&e.push(`templates`),`Custom ${e.join(` and `)} were skipped because the respective feature flags are disabled in settings.`}return null},hl=e=>{if(!e||typeof e!=`object`||!e.pcbs||typeof e.pcbs!=`object`)return null;let t=e.pcbs;for(let e of Object.values(t))if(e&&typeof e==`object`&&(!e.template||e.template===`kicad5`)){let t=e.footprints;if(t&&typeof t==`object`){for(let e of Object.values(t))if(e&&typeof e==`object`&&typeof e.what==`string`&&e.what.startsWith(`ceoloide`))return`KiCad 5 is deprecated. Please add "template: kicad8" to your PCB definitions to avoid errors when opening PCB files with KiCad 8 or newer.`}}return null},gl=e=>e?.getRealtimeConfigInput?.()??e?.configInput??``,_l=`Legacy Config`,eu=`Legacy Config (older)`,tu=()=>({version:2,activeConfigId:null,configs:[]}),nu=e=>typeof e==`object`&&!!e&&`version`in e&&typeof e.version==`number`,ru=(e,t)=>{if(!e)return{container:tu()};let n=ue(me,e);if(!n.ok)return{container:tu(),readError:n.error};let r=n.value;if(!nu(r))return{container:tu()};let i=P(`shape`,me,()=>(r.configs||[]).map(e=>({...e,createdAt:e.createdAt||t,updatedAt:e.updatedAt||t})));return i.ok?{container:{...r,configs:i.value}}:{container:tu(),readError:i.error}},iu=(e,t)=>{if(t===null)return``;let n=ue(e,t);return n.ok&&typeof n.value==`string`?n.value:t},au=e=>e.trim()===``,ou=(e,t,n)=>{let{container:r,readError:i}=ru(e.multiConfig,t),a=iu(he,e.legacyConfig),o=iu(pe,e.singleConfig),s=au(o)?a:o;if(au(s))return{container:r,stored:e,readError:i};let c=r.configs.some(e=>e.name===_l),l=new Set(r.configs.map(e=>e.name)),u=(e,r)=>{let i=e;for(let t=2;l.has(i);t++)i=`${e} ${t}`;return l.add(i),{id:n(),name:i,config:r,createdAt:t,updatedAt:t}},d=[{name:eu,text:a===s?``:a},{name:_l,text:s}].filter(({text:e})=>!au(e)&&!(e=>c&&r.configs.some(t=>t.config===e))(e)).map(({name:e,text:t})=>u(e,t)),f={...e,legacyConfig:null,singleConfig:null},p=d.at(-1);if(!p)return{container:r,stored:f,readError:i};let m={version:2,activeConfigId:c?r.activeConfigId:p.id,configs:[...r.configs,...d]};return{container:m,stored:{...f,multiConfig:JSON.stringify(m)},readError:i}},su=()=>{let e=F(me);if(!e.ok)return e;let t=F(he);if(!t.ok)return t;let n=F(pe);return n.ok?{ok:!0,value:{multiConfig:e.value,legacyConfig:t.value,singleConfig:n.value}}:n},cu=(e,t)=>{let n=[[me,`multiConfig`],[he,`legacyConfig`],[pe,`singleConfig`]];for(let[r,i]of n){let n=t[i];if(n===e[i])continue;let a=n===null?le(r):ce(r,n);if(!a.ok)return a}return{ok:!0,value:void 0}},lu=()=>{let e=de(me);return e.ok?{ok:!0,value:nu(e.value)?e.value.version:1}:e},uu=({version:e,activeConfigId:t,configs:n})=>fe(me,{version:e,activeConfigId:t,configs:n}),du=7776e6,fu=100,pu=e=>typeof e==`object`&&!!e&&`configs`in e&&Array.isArray(e.configs),mu=(e,t)=>{let n=de(ge);if(!n.ok)return n;let{version:r=1,configs:i}=pu(n.value)?n.value:{configs:[]};return fe(ge,{version:r,configs:[...i,{...e,deletedAt:t.toISOString()}]})},hu=(e,t)=>{let n=e.filter(({deletedAt:e})=>t.getTime()-new Date(e).getTime()<=du);return n.length<=fu?n:n.sort((e,t)=>new Date(e.updatedAt).getTime()-new Date(t.updatedAt).getTime()).slice(-100)},gu=e=>{let t=de(ge);if(!t.ok)return t;let n=t.value;if(!pu(n))return{ok:!0,value:void 0};let r=P(`shape`,ge,()=>hu(n.configs,e));return r.ok?fe(ge,{version:n.version||1,configs:r.value}):r},_u=()=>{let e=de(nt);if(!e.ok)return e;let{value:t}=e;return t===void 0||Array.isArray(t)?{ok:!0,value:t}:{ok:!1,error:{kind:`shape`,key:nt,cause:TypeError(`The stored injections are not an array.`)}}},ed=e=>fe(nt,e),J=T(),Y={debug:!1,autoGen:!0,autoGen3D:!0,kicanvasPreview:!0,stlPreview:!0,autorouting:!1},td=e=>{let t=de(`${et}${e}`);return t.ok&&typeof t.value==`boolean`?t.value:Y[e]},nd=e=>{if(typeof e==`object`&&e&&!Array.isArray(e))return Object.fromEntries(Object.entries(e).filter(([e,t])=>!Object.hasOwn(Y,e)||typeof t==`boolean`))},rd=()=>{let e=de(_e),t=e.ok?nd(e.value):void 0;if(t)return t;let n={debug:td(`debug`),autoGen:td(`autoGen`),autoGen3D:td(`autoGen3D`),kicanvasPreview:td(`kicanvasPreview`),stlPreview:td(`stlPreview`),autorouting:td(`autorouting`),sendUsageMetrics:_t()};return e.ok&&e.value===void 0&&fe(_e,n),n},id=A.createContext(null),ad=()=>typeof window<`u`&&window.crypto&&window.crypto.randomUUID?window.crypto.randomUUID():`xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx`.replace(/[xy]/g,e=>{let t=Math.random()*16|0;return(e===`x`?t:t&3|8).toString(16)}),od=(e,t)=>{let n=0;for(let r of e){let e=r.name.match(t)?.[1];if(e){let t=parseInt(e,10);!isNaN(t)&&t>n&&(n=t)}}return n+1},sd=({cause:e})=>z(e instanceof Error?e:String(e),!1,`config_storage`,`CONFIG_STORAGE_FAILED`),cd=e=>{e.ok||sd(e.error)},ld=e=>{if(!e.ok)throw e.error.cause;return e.value},ud=e=>{if(!(e instanceof ho))throw e},X=e=>to(`error`,e),dd=()=>q(`error`),fd=()=>q(`deprecationWarning`),pd=()=>q(`skippedWarning`),md=e=>to(`info`,e),hd=()=>q(`info`),gd=()=>q(`routingWarning`),_d=(e,t)=>to(`routingWarning`,t,{topic:e}),ef=e=>to(`error`,e,{sticky:!0}),tf=e=>{if(!e)return;let t=``;if(typeof e==`string`)t=e;else if(Array.isArray(e))t=e.join(``);else return;return t=t.replace(/width="[^"]+"/,`width="284px"`).replace(/height="[^"]+"/,`height="134px"`),t=t.replace(/<svg/,`<svg style="background-color: rgb(51,51,51);"`),t=t.replaceAll(/stroke="#000"/g,`stroke="#AAA"`),t=t.replaceAll(/stroke:#000/g,`stroke:#AAA`)},Z=(e,t,n=2)=>{typeof window<`u`&&ld(uu({version:n,activeConfigId:t,configs:e}))},nf=()=>{if(typeof window>`u`)return{version:2,activeConfigId:null,configs:[]};let e=ld(su()),t=ou(e,new Date().toISOString(),ad);return t.readError&&sd(t.readError),ld(cu(e,t.stored)),t.container},rf=({initialInjectionInput:e,hashError:t,autorouterFactory:n=ss,children:r})=>{let[i]=A.useState(()=>{if(typeof window>`u`)return!1;let{legacyConfig:e,singleConfig:t}=ld(su());return!!(e||t)}),[a]=A.useState(()=>{if(typeof window>`u`)return 2;let e=lu();return e.ok?e.value:(console.warn(`Failed to parse loaded version:`,e.error.cause),1)}),[o]=A.useState(()=>nf()),[s,c]=A.useState(()=>o.configs),[l,u]=A.useState(()=>o.activeConfigId),[d,f]=A.useState(!1),[p,m]=A.useState(null),[h,g]=A.useState(()=>{if(o.activeConfigId){let e=o.configs.find(e=>e.id===o.activeConfigId);return e?e.config:``}return``}),_=A.useRef(s),v=A.useRef(l),y=A.useRef(d),b=A.useRef(p),x=A.useRef(h),[S,C]=A.useState(0),w=A.useRef(0),T=A.useCallback(()=>{w.current+=1,C(w.current)},[]),E=A.useCallback(()=>w.current,[]);A.useEffect(()=>{_.current=s},[s]),A.useEffect(()=>{v.current=l,y.current=d},[l,d]),A.useEffect(()=>{b.current=p},[p]),A.useEffect(()=>{x.current=h},[h]);let D=A.useRef(h);A.useEffect(()=>{D.current=h},[h]);let k=A.useCallback(e=>{D.current=e},[]),j=A.useCallback(()=>D.current,[]),M=A.useRef(void 0),N=A.useRef(null),ie=A.useRef(null),ae=A.useCallback(()=>{ie.current&&=(clearTimeout(ie.current.timeoutId),null)},[]),oe=A.useCallback(()=>{let e=ie.current;e&&(ae(),R(e.name,e.payload))},[ae]),se=A.useCallback(()=>{if(oe(),N.current){let{timeoutId:e,payload:t,configId:n}=N.current;clearTimeout(e),R(`keyboard_generated`,t),M.current=n,N.current=null}},[oe]),P=A.useCallback(()=>{M.current=void 0,oe(),N.current&&=(clearTimeout(N.current.timeoutId),null)},[oe]),[F,ce]=A.useState(()=>{let t=_u();return t.ok&&t.value||e}),le=A.useCallback(e=>{ed(e).ok&&ce(e)},[]),ue=no(),de=pa(ue,`error`),pe=pa(ue,`deprecationWarning`),me=pa(ue,`skippedWarning`),he=pa(ue,`info`),ge=pa(ue,`routingWarning`),_e=A.useMemo(()=>Object.fromEntries(ue.filter(({source:e})=>e===`routingWarning`).map(({topic:e,message:t})=>[e,t])),[ue]),[et,tt]=A.useState(null),nt=A.useRef(et);nt.current=et;let[rt,it]=A.useState(0),at=A.useRef({version:0,active:null,settledVersion:null,settledRequestKey:null,cancelRequest:null}),ot=A.useRef(null),[st,ct]=A.useState({}),I=A.useRef(st),[lt,ut]=A.useState({}),L=A.useRef(lt),dt=A.useRef(null),ft=A.useRef([]),pt=A.useRef(new Map),mt=A.useRef(!1),ht=A.useRef(0),gt=A.useRef(null),tn=A.useCallback(()=>{ht.current+=1,gt.current=null,ft.current=[],mt.current=!1;for(let e of pt.current.values())e.abort();pt.current.clear(),I.current={},ct({}),L.current={},ut({}),gd()},[]),rn=A.useCallback(()=>{ot.current?.cancel(),fo(at.current),tt(null),W(!1),K(!1),tn()},[tn]),[an,on]=A.useState(rd),{debug:sn=Y.debug,autoGen:cn=Y.autoGen,autoGen3D:ln=Y.autoGen3D,kicanvasPreview:un=Y.kicanvasPreview,stlPreview:dn=Y.stlPreview,autorouting:fn=Y.autorouting,autoroutingSettings:pn}=an,mn=A.useRef(dn);mn.current=dn;let[hn,gn]=A.useState(_t),_n=A.useRef(an);_n.current=an;let er=A.useRef(cn);er.current=cn;let tr=A.useRef(hn);tr.current=hn;let V=A.useCallback(e=>{let t=e(_n.current);fe(`ergogen:settings`,t).ok&&(_n.current=t,on(t))},[]),rr=A.useCallback(e=>{V(t=>{let n=typeof e==`function`?e(t.debug??Y.debug):e;return{...t,debug:n}})},[V]),ir=A.useCallback(e=>{V(t=>{let n=typeof e==`function`?e(t.autoGen??Y.autoGen):e;return{...t,autoGen:n}})},[V]),ar=A.useCallback(e=>{V(t=>{let n=typeof e==`function`?e(t.autoGen3D??Y.autoGen3D):e;return{...t,autoGen3D:n}})},[V]),or=A.useCallback(e=>{V(t=>{let n=typeof e==`function`?e(t.kicanvasPreview??Y.kicanvasPreview):e;return{...t,kicanvasPreview:n}})},[V]),cr=A.useCallback(e=>{V(t=>{let n=typeof e==`function`?e(t.stlPreview??Y.stlPreview):e;return{...t,stlPreview:n}})},[V]),lr=A.useMemo(()=>ll(pn),[pn]),ur=ht.current;A.useEffect(()=>{if(!fn||d||!l)return;let e=I.current;if(Object.keys(e).length)return;let t=el(l).then(t=>{ur===ht.current&&l===v.current&&e===I.current&&Object.keys(t).length&&(I.current=t,ct(t))});return gt.current=t,()=>{gt.current=null}},[l,fn,d,ur]);let dr=A.useCallback(e=>{I.current=e,ct(e);let t=v.current;t&&!y.current&&(Object.keys(e).length?tl(t,e):nl(t))},[]),fr=A.useCallback(e=>{let t=typeof e==`function`?e(_n.current.autorouting??Y.autorouting):e;V(e=>({...e,autorouting:t})),t||tn()},[V,tn]),H=A.useCallback(e=>{V(t=>({...t,autoroutingSettings:ll(e)}))},[V]),pr=A.useCallback(()=>{V(e=>({...e,autoroutingSettings:{...rl}}))},[V]),mr=A.useCallback((e,t)=>{let n=L.current[e];n&&(L.current={...L.current,[e]:{...n,...t}},ut(L.current))},[]),hr=A.useCallback(e=>{if(!Object.hasOwn(L.current,e))return;let{[e]:t,...n}=L.current;L.current=n,ut(n)},[]),gr=A.useCallback(async(e,t)=>{let{sourceName:r,routedName:i}=e,a=new AbortController;pt.current.set(i,a),mr(i,{state:`routing`});let o=()=>t===ht.current&&!a.signal.aborted;try{dt.current??=n();let t=await dt.current.routePcb(e.sourcePcb,{settings:e.settings,signal:a.signal,onProgress:({phase:e,pass:t,conflicts:n,netsRouted:r,netsTotal:a})=>{let s={phase:e,pass:t,conflicts:n,netsRouted:r,netsTotal:a},c=L.current[i],l=Object.keys(s).some(e=>c?.[e]!==s[e]);o()&&l&&mr(i,s)}});if(gt.current&&await gt.current,!o())return;if(hr(i),t.pcb===e.sourcePcb){_d(r,nc(r));return}let s={sourceName:r,routedName:i,pcb:t.pcb,dsn:t.dsn,ses:t.ses,sourcePcb:e.sourcePcb,settingsKey:e.settingsKey,status:t.status,unrouted:t.unrouted,stoppedBy:t.stoppedBy,durationMs:t.durationMs},c={};for(let[e,t]of Object.entries(I.current))t.sourceName!==r&&(c[e]=t);c[i]=s,dr(c),R(`autorouting_completed`,{duration_ms:Math.round(t.durationMs),status:t.status,nets_total:t.netsTotal,unrouted:t.unrouted,stopped_by:t.stoppedBy}),_d(r,t.status===`partial`?ic(s,e.settings.timeLimitSeconds):null)}catch(e){if(!o())return;hr(i);let t=e instanceof ts?e.reason:`unknown`;if(R(`autorouting_failed`,{reason:t}),t===`no_nets`){_d(r,nc(r));return}let n=e instanceof Error?e.message:String(e);z(n,!1,`autorouter`,ns(e));let a=typeof navigator<`u`&&navigator.onLine===!1?`offline`:`reload`;_d(r,oc(r,n,t===`worker_crash`?a:void 0))}finally{pt.current.get(i)===a&&pt.current.delete(i)}},[n,mr,hr,dr]),_r=A.useCallback(async()=>{if(mt.current)return;mt.current=!0;let e=ht.current;for(;e===ht.current;){let t=ft.current.shift();if(t===void 0)break;let n=L.current[t];n&&await gr(n,e)}e===ht.current&&(mt.current=!1)},[gr]),ei=A.useCallback(e=>{if(!(_n.current?.autorouting??!1))return;let t=nt.current?.pcbs,n=t?.[e];if(typeof n!=`string`||!fs(e,I.current,n))return;let r=L.current;if(Object.values(r).some(t=>t.sourceName===e))return;let i=ll(_n.current?.autoroutingSettings),a=ms(e,Object.keys(t??{}),I.current,r);_d(e,null),L.current={...r,[a]:{sourceName:e,routedName:a,sourcePcb:n,settings:i,settingsKey:dl(i),state:`queued`}},ut(L.current),ft.current.push(a),_r()},[_r]),ti=A.useCallback(e=>{(_n.current?.autorouting??!1)&&(ft.current=ft.current.filter(t=>t!==e),pt.current.get(e)?.abort(),hr(e))},[hr]),ni=A.useCallback(e=>{if(!(_n.current?.autorouting??!1)||!Object.hasOwn(I.current,e))return;let{[e]:t,...n}=I.current;dr(n),t&&_d(t.sourceName,null)},[dr]),{results:U,routedExposedNames:ri}=A.useMemo(()=>hs(et,st),[et,st]),ii=Object.keys(lt).length>0,ai=A.useCallback((e,t,n)=>{if(ae(),n||!er.current){R(e,t);return}let r=setTimeout(()=>{ie.current=null,R(e,t)},fl);ie.current={name:e,payload:t,timeoutId:r}},[ae]),oi=A.useCallback(e=>{let t=typeof e==`function`?e(tr.current):e;tr.current=t,en(t),gn(t),V(e=>({...e,sendUsageMetrics:t}))},[V]);A.useEffect(()=>{nn()},[hn]);let si=so(e=>e.showSettings),[ci,W]=A.useState(!1),[li,ui]=A.useState(!1),G=A.useRef(null),di=A.useRef(null),fi=A.useRef(!1),[pi,K]=A.useState(!1),mi=A.useRef(!0),hi=A.useRef(null);A.useEffect(()=>{cd(gu(new Date))},[]),A.useEffect(()=>{t&&X(t)},[t]);let gi=A.useCallback((e,t)=>{((e,t)=>e.active===null&&e.settledVersion!==null&&t===e.settledVersion)(at.current,e)&&(t.type===`error`?(z(t.error||`Unknown worker error`,!1,`jscad_worker`,`STL_CONVERSION_FAILED`),K(!1),W(!1)):t.results&&(tt(t.results),it(e=>e+1),K(!1),W(!1)))},[]),_i=A.useCallback(()=>{let e=ne();if(!e)return z(`The browser cannot start a worker`,!1,`jscad_worker`,`STL_WORKER_FAILED`),null;let t=es(e,e=>{t.dispose(),di.current=null,fi.current=!0,K(!1),W(!1),z(e||`Worker crash`,!1,`jscad_worker`,`STL_WORKER_FAILED`)});return fi.current=!1,di.current=t,t},[]),ea=A.useCallback((e,t)=>{let n=tf(t.outlines?.preview?.svg||t.demo?.svg);n&&c(t=>{let r=t.map(t=>t.id===e?{...t,previewSvg:n}:t);return Z(r,v.current,2),r})},[]),ta=A.useCallback((e,t)=>{let n=at.current;if(!mo(n,e,t.type===`success`))return;if(t.type===`error`){let n=t.error||`Unknown worker error`,r=t.code;z(n,!1,`ergogen_worker`,r),X(n),W(!1),K(!1),ai(`generation_failed`,{error_code:r,error_kind:re[r].kind,stored_configs_count:_.current.length,trigger:e.isManual?`manual`:`auto`},e.isManual);return}if(t.warnings&&t.warnings.length>0&&to(`deprecationWarning`,t.warnings.join(`
`),{topic:`engine`}),!t.results){K(!1),W(!1);return}let r=t.results,i=hi.current?performance.now()-hi.current:0;ai(`generation_completed`,{duration_ms:Math.round(i),points_count:r.points?Object.keys(r.points).length:0,pcbs_count:r.pcbs?Object.keys(r.pcbs).length:0,cases_count:r.cases?Object.keys(r.cases).length:0,has_outlines:!!r.outlines,stored_configs_count:_.current.length,trigger:e.isManual?`manual`:`auto`},e.isManual);try{let e=nr(O.dump(r.canonical||{}),O.dump(r.points||{}),Math.round(i),M.current);if(e.config_id!==M.current){N.current&&clearTimeout(N.current.timeoutId);let t=setTimeout(()=>{R(`keyboard_generated`,e),M.current=e.config_id,N.current=null},fl);N.current={timeoutId:t,payload:e,configId:e.config_id}}}catch(e){console.error(`Failed to generate keyboard configuration analytics:`,e)}e.targetConfigId&&ea(e.targetConfigId,r);let a=!1;if(mn.current&&r.cases&&Object.keys(r.cases).length>0){for(let e of Object.keys(r.cases)){let t=r.cases[e];t?.jscad&&(t.stl=void 0)}let t=di.current??(fi.current?_i():null);if(t){a=!0,K(!0);let{version:i}=e,o=t.request({type:`batch_jscad_to_stl`,results:r},{configVersion:i});n.cancelRequest=o.cancel,o.response.then(e=>gi(i,e),ud)}}tt(r),it(e=>e+1),a||(K(!1),W(!1))},[ai,_i,gi,ea]),ra=A.useCallback(()=>{G.current&&(G.current.dispose(),G.current=null,ui(!1));let e=te();if(!e)return ui(!1),z(`The browser cannot start a worker`,!1,`ergogen_worker`,`GENERATION_WORKER_FAILED`),null;let t=_o(e,`ergogen-generate-`,e=>{t.dispose(),G.current=null,ui(!1),uo(at.current),X(e||`Ergogen worker error`),W(!1),K(!1),z(e||`Worker crash`,!1,`ergogen_worker`,`GENERATION_WORKER_FAILED`)});return G.current=t,ui(!0),t},[]);A.useEffect(()=>(G.current||ra(),di.current||_i(),()=>{G.current&&(G.current.dispose(),G.current=null,ui(!1)),di.current?.dispose(),di.current=null,tn()}),[ra,_i,tn]),A.useEffect(()=>{let e=()=>{document.visibilityState===`hidden`&&se()};return window.addEventListener(`visibilitychange`,e),window.addEventListener(`pagehide`,se),()=>{window.removeEventListener(`visibilitychange`,e),window.removeEventListener(`pagehide`,se),se()}},[se]);let ia=A.useRef({debug:sn,autoGen:cn,autoGen3D:ln,kicanvasPreview:un,stlPreview:dn,autorouting:fn,sendUsageMetrics:hn});A.useEffect(()=>{let e={debug:sn,autoGen:cn,autoGen3D:ln,kicanvasPreview:un,stlPreview:dn,autorouting:fn,sendUsageMetrics:hn},{sendUsageMetrics:t,...n}=e;if(mi.current)mi.current=!1,ia.current=e,R(`settings_loaded`,{...n});else{let t=ia.current,r=Object.keys(e).find(n=>e[n]!==t[n]);ia.current=e,R(`setting_changed`,{...r?{setting_name:r,setting_value:e[r]}:{},...n})}},[sn,cn,ln,un,dn,fn,hn]);let aa=A.useCallback(e=>{let t=`UNKNOWN`,n=null;try{n=JSON.parse(e),t=`json`}catch{}try{n=O.load(e),t=`yaml`}catch{}return[t,n]},[]),oa=A.useCallback(async(e,t,n={pointsonly:!0})=>{let r=e===void 0||e===x.current?D.current??x.current:e;if(!r)return;let i=pl(t),a=co(r,i,!!n.pointsonly,sn),o=n.pointsonly?co(r,i,!1,sn):void 0;if(lo(at.current,a,n.skipIfCurrent,o))return;let[,s]=aa(r);ga((e=>ua(e,({source:e,sticky:t})=>!t&&fa.includes(e)))(ma)),K(!1),W(!0),hi.current=performance.now(),to(`deprecationWarning`,hl(s)),to(`skippedWarning`,ml(t));let c=((e,t)=>e&&typeof e==`object`&&e.points&&t?{...e,pcbs:void 0,cases:void 0}:e)(s,n.pointsonly)||r,l=at.current,u=G.current??ra();if(!u){uo(l),W(!1),K(!1),X(`Worker not available for processing request.`);return}let d=po(l,{requestKey:a,targetConfigId:y.current?null:v.current,isManual:!!n.isManual}),{response:f,cancel:p}=u.request({type:`generate`,inputConfig:c,injectionInput:i,options:{debug:sn}},d.isManual?{requestIdPrefix:`ergogen-manual-`}:{});l.cancelRequest=p,f.then(e=>ta(d,e),e=>{if(e instanceof ho||!mo(l,d,!1))return;W(!1),K(!1);let t=String(e);X(t),z(t,!1,`ergogen_worker`),ai(`generation_failed`,{error_code:`UNCLASSIFIED`,error_kind:re.UNCLASSIFIED.kind,stored_configs_count:_.current.length,trigger:d.isManual?`manual`:`auto`},d.isManual)})},[aa,W,sn,ai,ra,ta]),ca=A.useMemo(()=>(0,ee.default)((e,t,n={pointsonly:!0})=>{G.current&&oa(e,t,{...n,skipIfCurrent:!0}).catch(B(X,`Failed to generate`))},300),[oa]);ot.current=ca;let la=A.useCallback(async(e,t,n={pointsonly:!0})=>{ca.cancel(),await oa(e,t,n)},[ca,oa]),da=A.useCallback(e=>{let t=`Shared Config ${od(_.current,/^Shared\s+Config\s+(\d+)$/)}`,n=ad(),r=new Date().toISOString(),i={id:n,name:t,config:e,createdAt:r,updatedAt:r},a=[..._.current,i];c(a),_.current=a,u(n),v.current=n,y.current=!1,b.current=null,x.current=e,D.current=e,f(!1),m(null),Z(a,n),Object.keys(I.current).length&&tl(n,I.current)},[]),ha=A.useCallback(e=>{let t=x.current,n=typeof e==`function`?e(t):e;if(n!==t){if(x.current=n,D.current=n,g(n),y.current)n!==b.current&&da(n||``);else{let e=v.current;if(e){let t=_.current.map(t=>t.id===e?{...t,config:n||``,updatedAt:new Date().toISOString()}:t);_.current=t,c(t),Z(t,e)}else{let e=`Untitled ${od(_.current,/^Untitled\s+(\d+)$/)}`,t=ad(),r=new Date().toISOString(),i={id:t,name:e,config:n||``,createdAt:r,updatedAt:r},a=[..._.current,i];_.current=a,v.current=t,c(a),u(t),Z(a,t)}}}},[da]),_a=A.useCallback(e=>{if(P(),rn(),e===null)T(),u(null),v.current=null,y.current=!1,b.current=null,f(!1),m(null),g(``),x.current=``,D.current=``,Z(_.current,null);else{let t=_.current.find(t=>t.id===e);t&&(T(),u(e),v.current=e,y.current=!1,b.current=null,f(!1),m(null),g(t.config),x.current=t.config,D.current=t.config,Z(_.current,e),R(`config_selected`,{stored_configs_count:_.current.length}))}},[P,rn,T]),eo=A.useCallback((e,t)=>{T(),P(),rn();let n=od(_.current,/^Untitled\s+(\d+)$/),r=t||`Untitled ${n}`,i=ad(),a=new Date().toISOString(),o={id:i,name:r,config:e,createdAt:a,updatedAt:a},s=[..._.current,o];return c(s),u(i),f(!1),m(null),g(e),R(`config_created`,{stored_configs_count:s.length}),_.current=s,v.current=i,y.current=!1,b.current=null,x.current=e,D.current=e,Z(s,i),i},[P,rn,T]),q=A.useCallback((e,t)=>{let n=t.trim();if(!n)return X(`Configuration name cannot be empty`),!1;let r=_.current.find(t=>t.id===e);if(!r)return!1;if(r.name===n)return!0;if(_.current.some(t=>t.id!==e&&t.name.trim().toLowerCase()===n.toLowerCase()))return X(`A configuration named "${n}" already exists.`),!1;let i=_.current.map(t=>t.id===e?{...t,name:n,updatedAt:new Date().toISOString()}:t);return c(i),_.current=i,Z(i,v.current),R(`config_renamed`,{stored_configs_count:i.length}),!0},[]),ro=A.useCallback(e=>{P(),rn();let t=_.current.find(t=>t.id===e);if(t){T();let e=ad(),n=new Date().toISOString(),r={id:e,name:`${t.name} (Copy)`,config:t.config,createdAt:n,updatedAt:n},i=[..._.current,r];c(i),u(e),f(!1),m(null),g(t.config),_.current=i,v.current=e,y.current=!1,b.current=null,x.current=t.config,D.current=t.config,Z(i,e),R(`config_duplicated`,{stored_configs_count:i.length})}},[P,rn,T]),io=A.useCallback(e=>{let t=y.current;t||P();let n=v.current,r=_.current.find(t=>t.id===e),i=_.current.filter(t=>t.id!==e);c(i),_.current=i;let a=n===e;i.length===0||a?(u(null),v.current=null,t||(T(),rn(),g(``),x.current=``,D.current=``),Z(i,null)):Z(i,n),r&&(cd(mu(r,new Date)),nl(e)),R(`config_deleted`,{stored_configs_count:i.length})},[P,rn,T]),ao=A.useCallback(e=>{T(),P(),rn(),y.current=!0,b.current=e,x.current=e,D.current=e,f(!0),m(e),g(e)},[P,rn,T]),oo=A.useCallback(()=>{y.current&&da(x.current||``)},[da]),go=A.useCallback(()=>{cd(gu(new Date))},[]),rs=A.useMemo(()=>{if(d)return`Shared Config`;if(l){let e=s.find(e=>e.id===l);return e?e.name:``}return``},[d,l,s]),{currentConflict:is,processInjectionsWithConflictResolution:as,handleConflictResolution:os,handleConflictCancel:cs}=sr(A.useMemo(()=>({setInjectionInput:le,setConfigInput:ha,generateNow:la,getCurrentInjections:()=>F||[],setError:X}),[F,la,le,ha])),{isLoading:ls}=sa({processInjectionsWithConflictResolution:as,setError:X,showAddressError:ef}),us=A.useRef(null);A.useEffect(()=>{t||ls||!na(new URLSearchParams(window.location.search))&&h&&(us.current=v.current,la(h,F,{pointsonly:!1}).catch(B(X,`Failed to generate`)))},[ls]);let ds=A.useRef(si);A.useEffect(()=>{ds.current&&!si&&(fo(at.current),W(!1),K(!1),ra(),h&&la(h,F,{pointsonly:!ln}).catch(B(X,`Failed to generate`))),ds.current=si},[si,h,F,ln,la,ra]),A.useEffect(()=>(F&&ld(ed(F)),cn&&!si?ca(h,F,{pointsonly:!ln}):ca.cancel(),()=>{ca.cancel()}),[h,F,cn,ln,si,ca]),A.useEffect(()=>{li&&(a===1||i)&&(console.log(`Version 1 or legacy configuration detected on load. Triggering background preview generation for all configs missing a preview SVG...`),Z(_.current,v.current,2),_.current.forEach(e=>{!e.previewSvg&&e.id!==us.current&&(console.log(`Triggering background preview generation for: ${e.name}`),(G.current?.request({type:`generate`,inputConfig:e.config,options:{debug:!0}},{requestIdPrefix:`background-preview-${e.id}-`}))?.response.then(t=>{t.type===`error`?console.warn(`Background generation failed for config ${e.id}:`,t.error):t.results&&ea(e.id,t.results)},ud))}))},[li,a,i,ea]);let ps=A.useMemo(()=>({configInput:h,getRealtimeConfigInput:j,updateRealtimeConfigInput:k,setConfigInput:ha,configs:s,activeConfigId:l,activeConfigName:rs,isPreview:d,documentVersion:S,getDocumentVersion:E,selectConfig:_a,createNewConfig:eo,renameConfig:q,duplicateConfig:ro,deleteConfig:io,loadPreview:ao,savePreviewConfig:oo,pruneDeletedConfigs:go,injectionInput:F,setInjectionInput:le,processInput:ca,generateNow:la,error:de,setError:X,clearError:dd,deprecationWarning:pe,clearWarning:fd,skippedWarning:me,clearSkippedWarning:pd,info:he,setInfo:md,clearInfo:hd,results:U,hasRawResults:et!==null,resultsVersion:rt,setResultsVersion:it,debug:sn,setDebug:rr,autoGen:cn,setAutoGen:ir,autoGen3D:ln,setAutoGen3D:ar,kicanvasPreview:un,setKicanvasPreview:or,stlPreview:dn,setStlPreview:cr,autorouting:fn,setAutorouting:fr,autoroutingSettings:lr,setAutoroutingSettings:H,resetAutoroutingSettings:pr,routedPcbs:st,routedExposedNames:ri,routingJobs:lt,routingNotices:_e,routingWarning:ge,clearRoutingWarning:gd,isRouting:ii,startAutoroute:ei,cancelAutoroute:ti,deleteRoutedPcb:ni,sendUsageMetrics:hn,setSendUsageMetrics:oi,isGenerating:ci,setIsGenerating:W,isJscadConverting:pi,currentConflict:is,handleConflictResolution:os,handleConflictCancel:cs}),[h,j,k,ha,s,l,rs,d,S,E,_a,eo,q,ro,io,ao,oo,go,F,le,ca,la,de,pe,me,he,U,et,rt,it,sn,rr,cn,ir,ln,ar,un,or,dn,cr,fn,fr,lr,H,pr,st,ri,lt,_e,ge,ii,ei,ti,ni,hn,oi,ci,W,pi,is,os,cs]);return J.jsx(id.Provider,{value:ps,children:r})},af=()=>A.useContext(id),of=({className:e,"data-testid":t,"aria-label":n})=>{let r=af(),i=A.useRef(null),{configInput:a,updateRealtimeConfigInput:s,setConfigInput:c,injectionInput:l,generateNow:u,setError:d,activeConfigId:f,isPreview:p,documentVersion:m=0,getDocumentVersion:h=()=>m}=r??{configInput:void 0,setConfigInput:(e=>{}),updateRealtimeConfigInput:e=>{},injectionInput:void 0,generateNow:(async()=>{}),setError:e=>{},activeConfigId:null,isPreview:!1,documentVersion:0,getDocumentVersion:()=>0},g=A.useRef({updateRealtimeConfigInput:s,setConfigInput:c,injectionInput:l,generateNow:u,setError:d,getDocumentVersion:h});g.current={updateRealtimeConfigInput:s,setConfigInput:c,injectionInput:l,generateNow:u,setError:d,getDocumentVersion:h};let _=A.useRef((0,ee.default)((e,t)=>{g.current.getDocumentVersion()===t&&g.current.setConfigInput(e)},500)).current;A.useEffect(()=>()=>{_.cancel()},[_,f,p,m]),A.useEffect(()=>{if(i.current){if(i.current.hasTextFocus())return;let e=i.current.getValue();a!==void 0&&a!==e&&i.current.setValue(a)}},[a]);let v=A.useCallback(e=>{if(e===void 0)return;let t=g.current.getDocumentVersion();s(e),_(e,t)},[_,s]);return r?J.jsx(`div`,{className:e,"data-testid":t,"aria-label":n,children:J.jsx(o,{height:`100%`,defaultLanguage:`yaml`,language:`yaml`,onChange:v,onMount:(e,t)=>{i.current=e,e.onDidBlurEditorText(()=>{_.flush()}),e.addAction({id:`generate-config`,label:`Generate`,keybindings:[t.KeyMod.CtrlCmd|t.KeyCode.Enter],run:()=>{let{updateRealtimeConfigInput:t,setConfigInput:n,injectionInput:r,generateNow:i,setError:a}=g.current,o=e.getValue();_.cancel(),t(o),n(o),R(`shortcut_used`,{action:`generate`}),i(o,r,{pointsonly:!1,isManual:!0}).catch(B(a,`Failed to generate`))}})},defaultValue:a??``,theme:`ergogen-theme`},`${p?`preview`:f||`preview`}-${m}`)}):null},sf=`const svg = require('../svg');

module.exports = svg.outline([
    ""  // Add your SVG path(s) here
]);`,cf=(e,t)=>e===`outline`&&(e=>/^\s*</.test(e))(t)?`.svg`:`.js`,lf=({className:e,options:t,injection:n,setInjection:r,"data-testid":i,"aria-label":a})=>{let s=af(),c=e=>{e&&r({...n,content:e})};if(!s)return null;let l=cf(n.type,n.content)===`.svg`?`xml`:`javascript`;return J.jsx(uf,{className:e,"data-testid":i,"aria-label":a,children:J.jsx(o,{height:`100%`,language:l,onChange:c,value:n.content,theme:`ergogen-theme`,options:t})})},uf=u.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  margin-left: 0.5rem;
`,Q={colors:{accent:`#28a745`,accentDark:`#1e8e1e`,accentDarker:`#1e7e34`,accentSecondary:`#239923`,background:`#222222`,backgroundLight:`#2a2a2a`,backgroundLighter:`#333333`,border:`#3f3f3f`,borderLight:`#c1c1c1`,text:`#ffffff`,textDark:`#ccc`,textDarker:`#aaa`,textDarkest:`#666`,error:`#ff6d6d`,errorDark:`#a31111`,warning:`hsl(45, 100%, 90%)`,warningDark:`hsl(32, 79%, 40%)`,warningIcon:`hsl(45, 100%, 55%)`,info:`hsl(206, 94%, 92%)`,infoDark:`hsl(206, 100%, 30%)`,success:`hsl(120, 73%, 92%)`,successDark:`hsl(120, 50%, 35%)`,white:`#fff`,buttonHover:`#3f3f3f`,buttonSecondaryHover:`#676767`,badgeFootprint:`#007bff`,badgeOutline:`#e83e8c`,badgeTemplate:`#fd7e14`,resizeHandleTint:`#e6e1ff`},fonts:{body:`'Roboto', sans-serif`,code:`source-code-pro, Menlo, Monaco, Consolas, 'Courier New', monospace`},fontSizes:{xs:`0.4rem`,sm:`0.8rem`,base:`1rem`,lg:`1.2rem`,xl:`2.5rem`,iconSmall:`13px`,iconMedium:`16px`,iconLarge:`24px`,bodySmall:`13px`,bodyMedium:`1rem`,bodyLarge:`1.2rem`,h1:`2.5rem`,h2:`2rem`,h3:`1.5rem`},fontWeights:{regular:400,semiBold:600,bold:700},spacing:{buttonGap:`10px`},buttonSizes:{large:{padding:`1rem 2rem`,fontSize:`1rem`},medium:{padding:`0.7rem 1.4rem`,fontSize:`1rem`},small:{padding:`8px 12px`,fontSize:`0.8rem`},icon:{padding:`8px 12px`,fontSize:`0.4rem`}}},df=e(s()),ff=260,pf=8,mf=6,hf=u.button`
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
`,gf=u.div`
  position: fixed;
  z-index: 1100;
  width: min(${ff}px, 100vw - ${16}px);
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
`,_f=e=>{let t=Math.min(ff,window.innerWidth-16),n=e.left+e.width/2-t/2,r=Math.max(pf,Math.min(n,window.innerWidth-t-pf));return e.top>window.innerHeight/2?{left:r,bottom:window.innerHeight-e.top+mf}:{left:r,top:e.bottom+mf}},ep=({label:e,icon:t,color:n,children:r})=>{let[i,a]=A.useState(null),o=A.useRef(null),s=A.useRef(null),c=A.useRef(null),l=A.useId(),u=i!==null,d=()=>{o.current&&a(_f(o.current.getBoundingClientRect()))},f=()=>a(null);return m(o,e=>{s.current?.contains(e.target)||f()}),v(`Escape`,()=>a(null)),_(`scroll`,u?f:null,window,{capture:!0}),_(`resize`,u?f:null,window),J.jsxs(J.Fragment,{children:[J.jsx(hf,{ref:o,type:`button`,"aria-label":e,"aria-expanded":u,"aria-describedby":l,$color:n,onPointerEnter:e=>{e.pointerType===`mouse`&&d()},onPointerLeave:e=>{e.pointerType===`mouse`&&f()},onPointerDown:e=>{c.current={pointerType:e.pointerType,wasOpen:u}},onClick:()=>{let e=c.current;c.current=null,e?.pointerType===`mouse`?d():(e?e.wasOpen:u)?f():d()},onFocus:d,onBlur:f,children:J.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:t})}),df.createPortal(J.jsx(gf,{ref:s,id:l,role:`tooltip`,hidden:!u,style:i??void 0,children:r}),document.body)]})},tp=p`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,np={stale:`This file was generated from a previous version of the output or autorouting settings. Refresh it to route the current board.`,orphaned:`This file was generated from a previous version of the output, and its source board is no longer in the output (it was removed, or PCB generation is off). It can only be deleted.`},rp=u.div`
  display: flex;
  flex-wrap: ${e=>e.$wrap?`wrap`:`nowrap`};
  justify-content: space-between;
  align-items: center;
  padding-bottom: 0.75rem;

  @media (max-width: 639px) {
    padding-bottom: 0.75rem;
  }
`,ip=u.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${Q.fontSizes.bodySmall};
  cursor: ${e=>e.$hasPreview?`pointer`:`default`};
  border-bottom: ${e=>e.$active?`2px solid ${Q.colors.accent}`:`2px solid transparent`};
  border-top: 2px solid transparent;
  opacity: ${e=>e.$disabled?.5:1};
  color: ${e=>e.$disabled||e.$stale?Q.colors.textDarker:Q.colors.white};
`,ap=u.div`
  white-space: nowrap;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  margin-left: auto;
  gap: ${Q.spacing.buttonGap};
  align-items: center;
`,op=u.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: ${Q.spacing.buttonGap};
  align-items: center;
`,sp=u.a`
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
`,cp=u.button`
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
    animation: ${tp} 1s linear infinite;
  }
`,lp=u.span`
  font-size: ${Q.fontSizes.bodySmall};
  color: ${Q.colors.textDarker};
  white-space: normal;
  text-align: right;
`,up=u.a`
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
    animation: ${tp} 1s linear infinite;
  }
`,dp=({fileName:e,extension:t,content:n,preview:r,setPreview:i,previewKey:a,pending:o,freshness:s,onAutoroute:c,autorouteDisabled:l,onRefresh:u,onDelete:d,onCancel:f,progressLabel:p,"data-testid":m})=>{let h=`${e}.${t}`,g=o??(t===`stl`&&!n),_=g||t===`kicad_pcb`&&!r,v=()=>{if(g)return;R(`download_button_clicked`,{download_type:t,source:`downloads_panel`});let r=document.createElement(`a`),i=new Blob([n],{type:`octet/stream`}),a=URL.createObjectURL(i);r.href=a,r.download=`${e}.${t}`,document.body.appendChild(r);try{r.click()}finally{document.body.removeChild(r),URL.revokeObjectURL(a)}},y=()=>{r&&!_&&i(r)},b=m?`${m}-${t}`:void 0;return J.jsxs(rp,{"data-testid":b,$wrap:!!(s||p||c||u||d||f),children:[J.jsxs(ip,{$active:a===r?.key,$hasPreview:!!r,$disabled:_,$stale:s!==void 0,onClick:y,"data-testid":b&&`${b}-preview`,children:[e,`.`,t]}),J.jsxs(ap,{children:[p&&J.jsx(lp,{children:p}),J.jsxs(op,{children:[s&&J.jsx(ep,{label:`Why ${h} is out of date`,icon:`warning`,color:Q.colors.warningIcon,children:np[s]}),c&&J.jsx(cp,{type:`button`,onClick:c,disabled:l!==void 0,"aria-busy":l===`busy`||void 0,title:l===`unsupported`?`Requires the kicad8 template`:void 0,"aria-label":`Autoroute ${h}`,children:J.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:l===`busy`?`progress_activity`:`route`})}),u&&J.jsx(cp,{type:`button`,onClick:u,"aria-label":`Refresh ${h}`,children:J.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:`refresh`})}),d&&J.jsx(cp,{type:`button`,onClick:d,"aria-label":`Delete ${h}`,children:J.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:`delete`})}),f&&J.jsx(cp,{type:`button`,onClick:f,"aria-label":`Cancel autorouting ${h}`,children:J.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:`close`})}),g?J.jsx(up,{"aria-label":`${o?`Routing`:`Generating`} ${h}`,"data-testid":b&&`${b}-loading`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`progress_activity`})}):J.jsx(sp,{onClick:v,"aria-label":`Download ${e}.${t}`,"data-testid":b&&`${b}-download`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`download`})})]})]})]})},fp=u.h3`
  font-size: ${Q.fontSizes.base};
  font-weight: ${Q.fontWeights.semiBold};
  color: ${Q.colors.white};
  margin: 0 0 1rem;

  @media (max-width: 639px) {
    display: none;
  }
`,pp=u.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow-y: auto;
  padding: 1rem;

  @media (max-width: 639px) {
    padding: 0.5rem;
  }
`,mp=u.div`
  font-size: ${Q.fontSizes.sm};
  color: ${Q.colors.textDarkest};
  font-style: italic;
  padding: 0.5rem 0;
`,hp=e=>e.replaceAll(` `,`\xA0`),gp=e=>{if(e.state===`queued`)return`Queued`;let{phase:t,pass:n=0,conflicts:r=0,netsRouted:i=0,netsTotal:a}=e;if(t===`prepare`)return`Preparing`;if(t===`finalize`)return`Finalizing`;if(a===void 0)return`Routing`;let o=`${i}/${a} nets`;if(n<=1)return o;let s=[`Pass ${n}`,(e=>e===0?`no conflicts`:e===1?`1 conflict`:`${e} conflicts`)(r)];return i<a&&s.push(o),s.map(hp).join(` · `)},_p=({setPreview:e,previewKey:t,"data-testid":n})=>{let r=[],i=af();if(!i)return null;let{configInput:a,results:o}=i;if(o?.demo&&r.push({rowKey:`meta:raw.txt`,fileName:`raw`,extension:`txt`,content:a??``,previewKey:`raw`,preview:{key:`raw`,extension:`txt`,content:a??``}},{rowKey:`meta:canonical.yaml`,fileName:`canonical`,extension:`yaml`,content:O.dump(o.canonical),previewKey:`canonical`,preview:{key:`canonical`,extension:`yaml`,content:O.dump(o.canonical)}},{rowKey:`demo:demo.dxf`,fileName:`demo`,extension:`dxf`,content:o.demo?.dxf??``,previewKey:`demo.svg`,preview:{key:`demo.svg`,extension:`svg`,content:o.demo?.svg??``}},{rowKey:`meta:points.yaml`,fileName:`points`,extension:`yaml`,content:O.dump(o.points),previewKey:`points`,preview:{key:`points`,extension:`yaml`,content:O.dump(o.points)}},{rowKey:`meta:units.yaml`,fileName:`units`,extension:`yaml`,content:O.dump(o.units),previewKey:`units`,preview:{key:`units`,extension:`yaml`,content:O.dump(o.units)}}),o?.outlines)for(let[e,t]of Object.entries(o.outlines))r.push({rowKey:`outline:${e}.dxf`,fileName:e,extension:`dxf`,content:t.dxf??``,previewKey:`outlines.${e}.svg`,preview:{key:`outlines.${e}.svg`,extension:`svg`,content:t.svg??``}});if(o?.cases){for(let[e,t]of Object.entries(o.cases))if(r.push({rowKey:`case:${e}.jscad`,fileName:e,extension:`jscad`,content:t.jscad??``,previewKey:`cases.${e}`,preview:{key:`cases.${e}`,extension:`jscad`,content:t.jscad??``}}),i.stlPreview&&t.jscad){let n=!!t.stl;r.push({rowKey:`case:${e}.stl`,fileName:e,extension:`stl`,content:t.stl??``,previewKey:n?`cases.${e}.stl`:``,preview:n?{key:`cases.${e}.stl`,extension:`stl`,content:t.stl??``}:void 0})}}let s=(e,t)=>{let n=String(t).match(/version "?([0-9]+)"?/),r=n&&n.length>1?Number(n[1]):-1;return{rowKey:`pcb:${e}.kicad_pcb`,fileName:e,extension:`kicad_pcb`,content:t,previewKey:i.kicanvasPreview&&r>20240101?`pcbs.${e}`:``,preview:i.kicanvasPreview&&r>20240101?{key:`pcbs.${e}`,extension:`kicad_pcb`,content:t}:void 0}};if(i.autorouting)r.push(...nm(i,s));else for(let[e,t]of Object.entries(o?.pcbs??{}))r.push(s(e,t));let c=r.filter(e=>!(!i.debug&&(e.fileName.startsWith(`_`)||{units:`yaml`,points:`yaml`,canonical:`yaml`,raw:`txt`}[e.fileName]===e.extension||i.stlPreview&&e.extension===`jscad`)));return J.jsxs(pp,{"data-testid":n,children:[J.jsx(fp,{children:`Outputs`}),c.length>0?em(c).map(({key:r,row:i})=>J.jsx(dp,{...i,setPreview:e,previewKey:t,"data-testid":n&&`${n}-${i.fileName}`},r)):J.jsx(mp,{children:`No outputs`})]})},em=e=>{let t=new Map;return e.map(({rowKey:e,...n})=>{let r=(t.get(e)??0)+1;return t.set(e,r),{key:r===1?e:`${e}#${r}`,row:n}})},tm=e=>`routed:${e}.kicad_pcb`,nm=(e,t)=>{let{results:n,debug:r,routedPcbs:i,routedExposedNames:a,routingJobs:o,autoroutingSettings:s,startAutoroute:c,cancelAutoroute:l,deleteRoutedPcb:u}=e,d=new Map(Object.entries(a).map(([e,t])=>[t,e])),f=Object.entries(n?.pcbs??{}),p=Object.fromEntries(f.filter(([e])=>!d.has(e))),m=dl(s),h=Object.values(o),g=e=>({pending:!0,progressLabel:gp(e),onCancel:()=>l(e.routedName)}),_=e=>({rowKey:tm(e.routedName),fileName:e.routedName,extension:`kicad_pcb`,content:``,...g(e)}),v=e=>!Object.hasOwn(i,e.routedName),y=[];for(let[n,a]of f){let s=d.get(n);if(s===void 0){let e=ds(n,i,a),r=h.some(e=>e.sourceName===n);y.push(e===`none`?t(n,a):{...t(n,a),onAutoroute:()=>c(n),autorouteDisabled:e===`unsupported`?`unsupported`:r?`busy`:void 0}),y.push(...h.filter(e=>e.sourceName===n&&v(e)).map(_));continue}let l=i[s],f=o[s],b={...t(n,a),rowKey:tm(s)};if(f){y.push({...b,...g(f)});continue}if(!l)continue;let x=tc(l,e.hasRawResults?p:void 0,m),S=x===`fresh`?void 0:x;if(y.push({...b,freshness:S,onRefresh:x===`stale`&&p[l.sourceName]?()=>c(l.sourceName):void 0,onDelete:()=>u(s)}),r)for(let{extension:e,text:t,key:n}of[{extension:`dsn`,text:l.dsn,key:`pcbDsns.${l.sourceName}`},{extension:`ses`,text:l.ses,key:`pcbSess.${l.sourceName}`}])y.push({rowKey:`companion:${l.sourceName}.${e}`,fileName:l.sourceName,extension:e,content:t,previewKey:n,preview:{key:n,extension:e,content:t},freshness:S})}return y.push(...h.filter(e=>!Object.hasOwn(p,e.sourceName)&&v(e)).map(_)),y},rm=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem;
`,im=u.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${Q.fontSizes.bodySmall};
  cursor: pointer;
  border-bottom: ${e=>e.$active?`2px solid ${Q.colors.accent}`:`2px solid transparent`};
  border-top: 2px solid transparent;
`,am=u.div`
  white-space: nowrap;
  display: flex;
  gap: 6px;
  align-items: center;
`,om=i`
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
`,sm=u.a`
  ${om}
`,cm=u.a`
  ${om}

  @media (min-width: 640px) {
    display: none;
  }
`,lm=({injection:e,setInjectionToEdit:t,deleteInjection:n,previewKey:r,"data-testid":i})=>{let[a,o]=A.useState(``);A.useEffect(()=>{let t=window.URL.createObjectURL(new Blob([e.content],{type:`octet/stream`}));return o(t),()=>{window.URL.revokeObjectURL(t)}},[e.content]);let s=e.name.split(`/`).reverse()[0]+cf(e.type,e.content);return J.jsxs(rm,{"data-testid":i,children:[J.jsx(im,{"data-testid":i&&`${i}-name`,$active:r===e.name,onClick:()=>t(e),children:e.name}),J.jsxs(am,{children:[J.jsx(cm,{href:`#`,onClick:n=>{n.preventDefault(),t(e)},"aria-label":`edit injection ${e.name}`,"data-testid":i&&`${i}-edit`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`edit`})}),J.jsx(sm,{href:`#`,onClick:t=>{t.preventDefault(),n(e)},"aria-label":`delete injection ${e.name}`,"data-testid":i&&`${i}-delete`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`delete`})}),J.jsx(sm,{target:`_blank`,rel:`noopener noreferrer`,download:s,href:a||void 0,"aria-label":`download injection ${e.name}`,"data-testid":i&&`${i}-download`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`download`})})]})]})},um=u.button`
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
`,dm=u.button`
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
`,fm=u(dm)`
  padding: ${Q.buttonSizes.medium.padding};
  font-size: ${Q.buttonSizes.medium.fontSize};
`,pm=u(dm)`
  padding: ${Q.buttonSizes.small.padding};
  font-size: ${Q.buttonSizes.small.fontSize};
`,mm=u(dm)`
  padding: ${Q.buttonSizes.icon.padding};
  font-size: ${Q.buttonSizes.icon.fontSize};
`,$=({size:e=`large`,...t})=>{switch(e){case`icon`:return J.jsx(mm,{...t});case`sm`:case`small`:return J.jsx(pm,{...t});case`md`:case`medium`:return J.jsx(fm,{...t});default:return J.jsx(dm,{...t})}},hm=({injectionName:e,injectionType:t,onResolve:n,onCancel:r,"data-testid":i})=>{let[a,o]=A.useState(!1),s=t.charAt(0).toUpperCase()+t.slice(1);return J.jsx(gm,{"data-testid":i,children:J.jsxs(_m,{"data-testid":i&&`${i}-box`,children:[J.jsxs(eh,{children:[s,` Conflict`]}),J.jsxs(th,{children:[`A `,t,` with the name `,J.jsx(`strong`,{children:e}),` `,`already exists.`,J.jsx(`br`,{}),`How would you like to resolve this conflict?`]}),J.jsxs(nh,{children:[J.jsx(rh,{type:`checkbox`,id:`apply-to-all`,checked:a,onChange:e=>o(e.target.checked),"data-testid":i&&`${i}-apply-to-all`,"aria-label":`Apply this choice to all conflicts`}),J.jsx(ih,{$checked:a,onClick:()=>o(!a),role:`checkbox`,"aria-checked":a}),J.jsx(`label`,{htmlFor:`apply-to-all`,children:`Apply to all conflicts`})]}),J.jsxs(ah,{children:[J.jsx($,{onClick:()=>n(`skip`,a),size:`medium`,"data-testid":i&&`${i}-skip`,"aria-label":`Skip this ${t}`,children:`Skip`}),J.jsx($,{onClick:()=>n(`overwrite`,a),size:`medium`,"data-testid":i&&`${i}-overwrite`,"aria-label":`Overwrite existing ${t}`,children:`Overwrite`}),J.jsx($,{onClick:()=>n(`keep-both`,a),size:`medium`,"data-testid":i&&`${i}-keep-both`,"aria-label":`Keep both ${t}s`,children:`Keep Both`})]}),J.jsx(oh,{onClick:r,size:`small`,"data-testid":i&&`${i}-cancel`,"aria-label":`Cancel loading`,children:`Cancel`})]})})},gm=u.div`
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
`,_m=u.div`
  background-color: ${Q.colors.backgroundLight};
  border: 1px solid ${Q.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
`,eh=u.h2`
  margin: 0 0 1rem 0;
  font-size: ${Q.fontSizes.h3};
  color: ${Q.colors.text};
`,th=u.p`
  margin: 0 0 1.5rem 0;
  font-size: ${Q.fontSizes.base};
  color: ${Q.colors.textDark};
  line-height: 1.5;

  strong {
    color: ${Q.colors.accent};
  }
`,nh=u.div`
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
`,rh=u.input`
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
`,ih=u.div`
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
`,ah=u.div`
  display: flex;
  gap: 0.75rem;
  justify-content: space-between;
  margin-bottom: 1rem;
`,oh=u($)`
  width: 100%;
  background-color: ${Q.colors.backgroundLighter};
  color: ${Q.colors.textDark};

  &:hover {
    background-color: ${Q.colors.buttonHover};
  }
`,sh=u.h3`
  font-size: ${Q.fontSizes.base};
  font-weight: ${Q.fontWeights.semiBold};
  color: ${Q.colors.white};
  margin: 1.5rem 0.5rem 1rem 0.5rem;
`,ch=u.div`
  display: flex;
  margin-left: 0.5rem;
  margin-left: 0.5rem;
  gap: 8px;
  margin-top: 0.5rem;
`,lh=u(um)`
  flex-grow: 0;
  width: 34px;
  padding: 0;
`,uh=u.div`
  display: flex;
  margin-left: 0.5rem;
  flex-direction: column;
  flex-grow: 1;
  gap: 0.5rem;
`,dh=u.div`
  display: flex;
  margin-left: 0.5rem;
  border-bottom: 1px solid ${Q.colors.border};
  margin-left: 0.5rem;
  gap: 16px;
`,fh=u.button`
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
`,ph=({setInjectionToEdit:e,deleteInjection:t,injectionToEdit:n,onInjectionSelect:r,"data-testid":i})=>{let a=[],o=[],s=[],c=A.useRef(null),l=A.useRef(null),u=A.useCallback(e=>{l.current=e,e&&(e.setAttribute(`webkitdirectory`,``),e.setAttribute(`directory`,``))},[]),d=af(),[f,p]=A.useState(`footprint`),[m,h]=A.useState(`footprints`),{currentConflict:g,processInjectionsWithConflictResolution:_,handleConflictResolution:v,handleConflictCancel:y}=sr({setInjectionInput:e=>d?.setInjectionInput(e),setConfigInput:e=>d?.setConfigInput(e),generateNow:async(e,t,n)=>{await d?.generateNow(e,t,n)},getCurrentInjections:()=>d?.injectionInput||[],setError:e=>d?.setError(e)});if(!d)return null;let{injectionInput:b}=d;if(b&&Array.isArray(b)&&b.length>0){for(let[e,t]of b.entries())if(V(t)){let[n,r,i]=t,c=s;n===`footprint`?c=a:n===`outline`&&(c=o),c.push({key:e,type:n,name:r,content:i})}}let x=()=>{let t=d?.injectionInput?.length||0,n={key:t,type:`footprint`,name:`custom_footprint_${t+1}`,content:`module.exports = {
  params: {
    designator: '',
  },
  body: p => \`\`
}`};R(`injection_created`,{injection_type:`footprint`}),e(n),r&&r()},S=()=>{let t=d?.injectionInput?.length||0,n={key:t,type:`outline`,name:`custom_outline_${t+1}`,content:sf};R(`injection_created`,{injection_type:`outline`}),e(n),r&&r()},C=()=>{let t=d?.injectionInput?.length||0,n={key:t,type:`template`,name:`custom_template_${t+1}`,content:`const m = require('makerjs')
const version = require('../../package.json').version

module.exports = {
    convert_outline: (model, layer) => {
        return \`\`;  // Return your converted outlines
    },
    body: params => {
        return \`\`;  // Add your template text here
    }
}`};R(`injection_created`,{injection_type:`template`}),e(n),r&&r()},w=e=>e.name.endsWith(`.js`)||f===`outline`&&e.name.endsWith(`.svg`),T=async e=>{let t=e.target.files;if(!t||t.length===0)return;let n=[];for(let e of t)if(w(e)){let t=await e.text(),r=e.name.replace(/\.(js|svg)$/,``);n.push([f,r,t])}n.length>0&&(R(`injection_uploaded`,{injection_type:f,source:`file`,file_count:n.length}),await _(n,d.configInput||``)),e.target.value=``},E=async e=>{let t=e.target.files;if(!t||t.length===0)return;let n=[];for(let e of t)if(w(e)){let t=await e.text(),r=e.webkitRelativePath.split(`/`);r.shift();let i=r.join(`/`).replace(/\.(js|svg)$/,``);n.push([f,i,t])}n.length>0&&(R(`injection_uploaded`,{injection_type:f,source:`folder`,file_count:n.length}),await _(n,d.configInput||``)),e.target.value=``},D=B(d.setError,`Failed to load the custom libraries`);return J.jsxs(uh,{"data-testid":i,children:[g&&J.jsx(hm,{injectionName:g.name,injectionType:g.type,onResolve:(e,t)=>{v(e,t).catch(B(d.setError,`Failed to resolve the library conflict`))},onCancel:y,"data-testid":`conflict-resolution-dialog`}),J.jsx(sh,{children:`Custom Libraries`}),J.jsxs(dh,{children:[J.jsx(fh,{$active:m===`footprints`,onClick:()=>{h(`footprints`),p(`footprint`)},"data-testid":`tab-footprints`,children:`Footprints`}),H(`outlines`)&&J.jsx(fh,{$active:m===`outlines`,onClick:()=>{h(`outlines`),p(`outline`)},"data-testid":`tab-outlines`,children:`Outlines`}),H(`templates`)&&J.jsx(fh,{$active:m===`templates`,onClick:()=>{h(`templates`),p(`template`)},"data-testid":`tab-templates`,children:`Templates`})]}),m===`footprints`&&J.jsxs(J.Fragment,{children:[a.map(a=>J.jsx(lm,{injection:a,setInjectionToEdit:t=>{R(`injection_editor_opened`,{injection_type:t.type}),e(t),r&&r()},deleteInjection:t,previewKey:n.name,"data-testid":i&&`${i}-${a.name}`},a.key)),J.jsxs(ch,{children:[J.jsx(um,{onClick:x,"data-testid":`add-footprint`,"aria-label":`Add new custom footprint`,title:`Add footprint`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`add`})}),J.jsx(lh,{onClick:()=>{p(`footprint`),setTimeout(()=>c.current?.click(),0)},"data-testid":`load-footprint-files`,"aria-label":`Load custom footprint files`,title:`Load footprint files`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`upload_file`})}),J.jsx(lh,{onClick:()=>{p(`footprint`),setTimeout(()=>l.current?.click(),0)},"data-testid":`load-footprint-folder`,"aria-label":`Load custom footprint folder`,title:`Load footprint folder`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`drive_folder_upload`})})]})]}),m===`outlines`&&H(`outlines`)&&J.jsxs(J.Fragment,{children:[o.map(a=>J.jsx(lm,{injection:a,setInjectionToEdit:t=>{R(`injection_editor_opened`,{injection_type:t.type}),e(t),r&&r()},deleteInjection:t,previewKey:n.name,"data-testid":i&&`${i}-${a.name}`},a.key)),J.jsxs(ch,{children:[J.jsx(um,{onClick:S,"data-testid":`add-outline`,"aria-label":`Add new custom outline`,title:`Add outline`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`add`})}),J.jsx(lh,{onClick:()=>{p(`outline`),setTimeout(()=>c.current?.click(),0)},"data-testid":`load-outline-files`,"aria-label":`Load custom outline files`,title:`Load outline files`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`upload_file`})}),J.jsx(lh,{onClick:()=>{p(`outline`),setTimeout(()=>l.current?.click(),0)},"data-testid":`load-outline-folder`,"aria-label":`Load custom outline folder`,title:`Load outline folder`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`drive_folder_upload`})})]})]}),m===`templates`&&H(`templates`)&&J.jsxs(J.Fragment,{children:[s.map(a=>J.jsx(lm,{injection:a,setInjectionToEdit:t=>{R(`injection_editor_opened`,{injection_type:sn(t.type)}),e(t),r&&r()},deleteInjection:t,previewKey:n.name,"data-testid":i&&`${i}-${a.name}`},a.key)),J.jsxs(ch,{children:[J.jsx(um,{onClick:C,"data-testid":`add-template`,"aria-label":`Add new custom template`,title:`Add template`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`add`})}),J.jsx(lh,{onClick:()=>{p(`template`),setTimeout(()=>c.current?.click(),0)},"data-testid":`load-template-files`,"aria-label":`Load custom template files`,title:`Load template files`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`upload_file`})}),J.jsx(lh,{onClick:()=>{p(`template`),setTimeout(()=>l.current?.click(),0)},"data-testid":`load-template-folder`,"aria-label":`Load custom template folder`,title:`Load template folder`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`drive_folder_upload`})})]})]}),J.jsx(`input`,{type:`file`,ref:c,onChange:e=>{T(e).catch(D)},accept:f===`outline`?`.js,.svg`:`.js`,multiple:!0,"aria-label":`Upload custom library files`,style:{display:`none`}}),J.jsx(`input`,{type:`file`,ref:u,onChange:e=>{E(e).catch(D)},accept:f===`outline`?`.js,.svg`:`.js`,"aria-label":`Upload custom library folder`,style:{display:`none`}})]})},mh=x(),hh=u.img`
  filter: invert();
  -webkit-user-drag: none;
  -khtml-user-drag: none;
  -moz-user-drag: none;
  -o-user-drag: none;
  user-drag: none;
`,gh=u(mh.PanZoom)`
  overflow: hidden;
  height: 100%;

  &:focus-visible {
    outline: none;
  }
`,_h=({svg:e,width:t,height:n,"aria-label":r,"data-testid":i})=>J.jsx(gh,{enableBoundingBox:!0,minZoom:.8,maxZoom:5,"aria-label":r,"data-testid":i,children:J.jsx(hh,{width:t||`100%`,height:n||`100%`,src:`data:image/svg+xml;utf8,${encodeURIComponent(e)}`,alt:`Ergogen SVG Output preview`,draggable:`false`})}),eg=({content:e,language:t,className:n,height:r,options:i,"aria-label":a,"data-testid":o})=>J.jsx(`div`,{className:n,"aria-label":a,"data-testid":o,children:J.jsx(f,{height:r||`80vh`,language:t,value:e,theme:`ergogen-theme`,options:i||{readOnly:!0}})}),tg=`modulepreload`,ng={},rg={},ig=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},ag=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e){return`/`+e}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return ig(ng,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?rg[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:tg,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete rg[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(rg[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},og=A.lazy(()=>ag(()=>import(`./PcbPreview-BKFZGZGQ.js`),__vite__mapDeps([0,1,2]))),sg=A.lazy(()=>ag(()=>import(`./StlPreview-D6pkvUtV.js`),__vite__mapDeps([3,1,2,4]))),cg=u.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: 100%;
  background-color: ${Q.colors.background};
`,lg=u.img`
  width: 96px;
  height: 96px;
  opacity: 0.12;
  filter: grayscale(100%);
  -webkit-user-drag: none;
  user-drag: none;
`,ug=u.span`
  color: ${Q.colors.textDarkest};
  font-size: ${Q.fontSizes.sm};
  margin-top: 1rem;
  font-family: ${Q.fonts.body};
  user-select: none;
`,dg=()=>J.jsxs(cg,{children:[J.jsx(lg,{src:`/ergogen.png`,alt:`Ergogen Logo`,draggable:`false`}),J.jsx(ug,{children:`Loading preview...`})]}),fg=({previewExtension:e,previewContent:t,previewKey:n,width:r=`100%`,height:i=`100%`,className:a,"data-testid":o,"aria-label":s})=>!t||typeof t==`string`&&t===``||t instanceof ArrayBuffer&&t.byteLength===0||ArrayBuffer.isView(t)&&t.byteLength===0?J.jsx(cg,{className:a,"data-testid":o,"aria-label":s,children:J.jsx(lg,{src:`/ergogen.png`,alt:`Ergogen Logo`,draggable:`false`})}):J.jsx(`div`,{className:a,"data-testid":o,"aria-label":s,children:(e=>{switch(e){case`svg`:return J.jsx(_h,{svg:t,width:r,height:i,"aria-label":s||`SVG preview for ${n}`,"data-testid":o&&`${o}-svg`});case`yaml`:return J.jsx(eg,{language:`yaml`,content:t,"aria-label":s||`YAML preview for ${n}`,"data-testid":o&&`${o}-yaml`});case`txt`:return J.jsx(eg,{language:`text`,content:t,"aria-label":s||`Text preview for ${n}`,"data-testid":o&&`${o}-txt`});case`dsn`:case`ses`:return J.jsx(eg,{language:`text`,content:t,"aria-label":s||`Text preview for ${n}`});case`jscad`:return J.jsx(eg,{language:`javascript`,content:t,"aria-label":s||`JSCAD code preview for ${n}`,"data-testid":o&&`${o}-jscad-text`});case`kicad_pcb`:return J.jsx(A.Suspense,{fallback:J.jsx(dg,{}),children:J.jsx(og,{pcb:t,"aria-label":s||`PCB preview for ${n}`,"data-testid":o&&`${o}-pcb`})});case`stl`:return J.jsx(A.Suspense,{fallback:J.jsx(dg,{}),children:J.jsx(sg,{stl:t,"aria-label":s||`STL preview for ${n}`,"data-testid":o&&`${o}-stl`})});default:return`No preview available`}})(e)}),pg=({children:e,initialWidth:t=300,minWidth:n=10,maxWidth:r=`100%`,side:i=`left`,style:a,"data-testid":o})=>{let[s,c]=A.useState(t),l=A.useRef(!1),u=A.useRef(0),d=A.useRef(t),f=A.useRef(null),p=e=>{if(typeof e==`string`&&e.includes(`%`)){let t=parseFloat(e)/100;return window.innerWidth*t}return typeof e==`string`&&e.includes(`px`)?parseFloat(e):typeof e==`number`?e:1/0};A.useEffect(()=>{let e=e=>{if(!l.current)return;let t=i===`left`?e.clientX-u.current:u.current-e.clientX,a=d.current+t,o=p(r);c(Math.max(n,Math.min(a,o)))},t=()=>{l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)},a=e=>{if(!l.current)return;e.preventDefault();let t=e.touches[0];if(!t)return;let a=i===`left`?t.clientX-u.current:u.current-t.clientX,o=d.current+a,s=p(r);c(Math.max(n,Math.min(o,s)))},o=()=>{l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)};return window.addEventListener(`mousemove`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`touchmove`,a,{passive:!1}),window.addEventListener(`touchend`,o),window.addEventListener(`touchcancel`,o),()=>{window.removeEventListener(`mousemove`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`touchmove`,a),window.removeEventListener(`touchend`,o),window.removeEventListener(`touchcancel`,o),l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)}},[n,r,i]);let m=e=>{e.preventDefault(),e.stopPropagation();let t=`touches`in e?e.touches[0]:e;t&&(l.current=!0,d.current=s,u.current=t.clientX,document.body.style.cursor=`col-resize`,document.body.style.userSelect=`none`)};return J.jsxs(mg,{ref:f,$side:i,style:{width:`${s}px`,...a},"data-testid":o,children:[e,J.jsx(hg,{$side:i,onMouseDown:m,onTouchStart:m,"data-testid":o&&`${o}-resize-handle`})]})},mg=u.div`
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
`,hg=u.div`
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
`,gg=(e,t)=>{if(t===null)return null;if(e===``)return t;if(typeof t!=`object`)return;let[n=``,...r]=e.split(`.`);return Object.prototype.hasOwnProperty.call(t,n)?gg(r.join(`.`),t[n]):void 0},_g=new Map([[`raw`,`raw`],[`canonical`,`canonical`],[`demo.svg`,`demo`],[`points`,`points`],[`units`,`units`]]),e_=[[`outlines.`,`outline`],[`cases.`,`case`],[`pcbs.`,`pcb`]],t_=(e,t,n,r=``)=>{let i=t,a=n,o=null;(e||[`kicad_pcb`,`dsn`,`ses`].includes(a))&&(o=gg(i,e??{}))===void 0&&i!==`demo.svg`&&(i=`demo.svg`,a=`svg`,o=gg(i,e));let s=``;switch(a){case`svg`:case`kicad_pcb`:case`dsn`:case`ses`:s=typeof o==`string`?o:``;break;case`stl`:s=typeof o==`string`||o instanceof ArrayBuffer||ArrayBuffer.isView(o)?o:``;break;case`jscad`:s=typeof o?.jscad==`string`?o.jscad:``;break;case`yaml`:s=O.dump(o);break;case`txt`:s=r;break;default:s=``}return{key:i,extension:a,content:s}};function n_(){if(typeof navigator<`u`){if(`userAgentData`in navigator&&navigator.userAgentData){let e=navigator.userAgentData;if(e.platform&&/mac/i.test(e.platform))return!0}if(/Mac|iPhone|iPad|iPod/i.test(navigator.userAgent))return!0}return!1}var r_=u.input.attrs(e=>({type:`text`,$size:e.$size||`0.5em`}))`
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
`,i_=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`,a_=u.label`
  display: flex;
  flex-direction: column;
  flex: 1;
  cursor: ${e=>e.$disabled?`not-allowed`:`pointer`};
  user-select: none;
  text-align: left;
`,o_=u.span`
  color: ${Q.colors.text};
  font-size: ${Q.fontSizes.base};
  font-weight: ${Q.fontWeights.semiBold};
`,s_=u.span`
  color: ${Q.colors.textDarker};
  font-size: ${Q.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,c_=u.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,l_=u.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: ${e=>e.$disabled?`not-allowed`:`pointer`};
  opacity: ${e=>e.$disabled?.5:1};
`,u_=u.input`
  opacity: 0;
  width: 0;
  height: 0;
`,d_=u.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?Q.colors.accent:Q.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,f_=u.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?`18px`:`2px`};
  width: 16px;
  height: 16px;
  background-color: ${Q.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,p_=({optionId:e,label:t,description:n,setSelected:r,checked:i,disabled:a=!1,"aria-label":o})=>J.jsxs(i_,{children:[J.jsxs(a_,{htmlFor:e,$disabled:a,children:[J.jsx(o_,{children:t}),n&&J.jsx(s_,{children:n})]}),J.jsx(c_,{children:J.jsxs(l_,{$disabled:a,htmlFor:e,children:[J.jsx(u_,{type:`checkbox`,id:e,checked:i,disabled:a,onChange:e=>r(e.target.checked),"data-testid":`option-${e}`,"aria-label":o}),J.jsx(d_,{$checked:i}),J.jsx(f_,{$checked:i})]})})]}),m_=u.button`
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
`,h_=u.h4`
  font-size: ${Q.fontSizes.sm};
  font-weight: ${Q.fontWeights.semiBold};
  color: ${Q.colors.textDarker};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 1.5rem 0.5rem 0.5rem 0.5rem;

  &:first-of-type {
    margin-top: 0.5rem;
  }
`,g_=u.div`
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
`,__=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`,e1=u.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  user-select: none;
  text-align: left;
`,t1=u.span`
  color: ${Q.colors.text};
  font-size: ${Q.fontSizes.base};
  font-weight: ${Q.fontWeights.semiBold};
`,n1=u.span`
  color: ${Q.colors.textDarker};
  font-size: ${Q.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,r1=u(n1)`
  color: ${Q.colors.warningDark};
`,i1=u.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,a1=({isAvailable:e,isInstalled:t,isInstalling:n,onInstall:r})=>{let i,a;return t?(i=J.jsx(n1,{children:`The application is installed and available offline.`}),a=J.jsx($,{size:`sm`,disabled:!0,"data-testid":`pwa-installed-button`,children:`Installed`})):e?(i=J.jsx(n1,{children:`Install the app locally to access it offline without network connectivity.`}),a=n?J.jsx($,{size:`sm`,disabled:!0,"data-testid":`pwa-installing-button`,children:`Installing...`}):J.jsx($,{size:`sm`,onClick:r,"data-testid":`pwa-install-button`,children:`Install App`})):(i=J.jsx(r1,{children:`PWA installation is not supported by your browser or environment.`}),a=J.jsx($,{size:`sm`,disabled:!0,"data-testid":`pwa-unavailable-button`,children:`Unavailable`})),J.jsxs(__,{children:[J.jsxs(e1,{children:[J.jsx(t1,{children:`Offline App`}),i]}),J.jsx(i1,{children:a})]})},o1=S(),s1=(e,t,n,r)=>{let i={config:e,...t&&t.length>0?{injections:t}:{},guiVersion:n||`0.23.9`,ergogenVersion:r||at(`github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935`)},a=JSON.stringify(i);return(0,o1.compressToEncodedURIComponent)(a)},c1=e=>{let t=new URLSearchParams(window.location.search).get(`debug`)!==null;try{let n=(0,o1.decompressFromEncodedURIComponent)(e),r;if(!n)return console.error(`[Share] DECODE_ERROR: Failed to decompress encoded string`),{success:!1,error:`DECODE_ERROR`,message:`The shared configuration link is invalid or corrupted. The encoded data could not be decompressed.`};try{r=JSON.parse(n)}catch(e){return console.error(`[Share] DECODE_ERROR: Failed to parse decompressed JSON`,{parseError:e,decompressedLength:n.length,decompressedPreview:n.substring(0,100)}),{success:!1,error:`DECODE_ERROR`,message:`The shared configuration link is invalid or corrupted. The decompressed data is not valid JSON.`}}if(!r||typeof r!=`object`||!(`config`in r)||typeof r.config!=`string`)return console.error(`[Share] VALIDATION_ERROR: Invalid object structure`,{parsed:r,hasConfig:r&&typeof r==`object`&&`config`in r,configType:r&&typeof r==`object`&&`config`in r?typeof r.config:`N/A`}),{success:!1,error:`VALIDATION_ERROR`,message:`The shared configuration link does not contain a valid configuration. The decoded data is missing required fields or has an invalid structure.`};let i=r;return i.guiVersion&&typeof i.guiVersion==`string`||(i.guiVersion=`0.9.0`),i.ergogenVersion&&typeof i.ergogenVersion==`string`||(i.ergogenVersion=`github:ergogen/ergogen#v4.2.1`),`injections`in i&&i.injections!==void 0&&(!Array.isArray(i.injections)||!i.injections.every(e=>Array.isArray(e)&&e.length===3&&typeof e[0]==`string`&&typeof e[1]==`string`&&typeof e[2]==`string`))?(console.error(`[Share] VALIDATION_ERROR: Invalid injections structure`,{injections:i.injections,isArray:Array.isArray(i.injections)}),{success:!1,error:`VALIDATION_ERROR`,message:`The shared configuration link contains invalid injections data. Injections must be an array of [type, name, content] tuples.`}):(t&&console.log(`[Share] DEBUG: Decoded configuration object`,{configLength:i.config.length,hasInjections:i.injections!==void 0,injectionsCount:i.injections?.length??0,fullObject:i}),{success:!0,config:i})}catch(e){return console.error(`[Share] DECODE_ERROR: Unexpected error during decoding`,{error:e,errorMessage:e instanceof Error?e.message:String(e),errorStack:e instanceof Error?e.stack:void 0}),{success:!1,error:`DECODE_ERROR`,message:`The shared configuration link is invalid or corrupted. An unexpected error occurred while decoding.`}}},l1=e=>{let{config:t,injections:n,canonical:r}=e,i=n;r&&n&&n.length>0&&(i=f1(n,d1(r)));let a=s1(t,i&&i.length>0?i:void 0);return`${window.location.origin+window.location.pathname}#${a}`},u1=()=>{let e=window.location.hash;return!e||e.length<=1?null:c1(e.substring(1))},d1=e=>{let t=new Set,n=new Set,r=new Set;if(!e||typeof e!=`object`)return{footprints:t,templates:n,outlines:r};if(e.pcbs&&typeof e.pcbs==`object`){for(let r of Object.values(e.pcbs))if(r&&typeof r==`object`&&(typeof r.template==`string`&&n.add(r.template),r.footprints&&typeof r.footprints==`object`))for(let e of Object.values(r.footprints))e&&typeof e.what==`string`&&t.add(e.what)}if(e.outlines&&typeof e.outlines==`object`)for(let t of Object.values(e.outlines)){if(!t||typeof t!=`object`)continue;let e=Array.isArray(t)?t:Object.values(t);for(let t of e){let e=t;e&&typeof e.what==`string`&&r.add(e.what)}}return{footprints:t,templates:n,outlines:r}},f1=(e,t)=>!e||e.length===0?[]:e.filter(e=>{let[n,r]=e,i=e=>r!==void 0&&e.has(r);return n===`footprint`?i(t.footprints):n===`template`?i(t.templates):n!==`outline`||i(t.outlines)}),p1=async(e,t,n,r)=>{try{await navigator.clipboard.writeText(e),t(!0),r?.(),n.current&&clearTimeout(n.current),n.current=setTimeout(()=>{t(!1)},2500)}catch(i){console.error(`Failed to copy shareable URI to clipboard:`,i);try{let i=document.createElement(`textarea`);i.value=e,i.style.position=`fixed`,i.style.opacity=`0`,document.body.appendChild(i),i.select();let a=document.execCommand(`copy`);if(document.body.removeChild(i),!a){z(`The browser rejected the copy command`,!1,`share_dialog`,`SHARE_LINK_COPY_FAILED`);return}t(!0),r?.(),n.current&&clearTimeout(n.current),n.current=setTimeout(()=>{t(!1)},2500)}catch(e){z(e instanceof Error?e:String(e),!1,`share_dialog`,`SHARE_LINK_COPY_FAILED`)}}},m1=({config:e,injections:t,onClose:n,"data-testid":r})=>{let i=A.useMemo(()=>t||[],[t]),[a,o]=A.useState(1),[s,c]=A.useState(!0),[l,u]=A.useState(!1),[d,f]=A.useState(null),[p,m]=A.useState(``),[h,g]=A.useState([]),[_,v]=A.useState(!1),[y,b]=A.useState(!1),x=A.useRef(null),S=A.useRef(null);A.useEffect(()=>{if(!s||_||i.length===0||a!==1)return;u(!0),f(null);let t=te();if(!t){f(`Could not initialize background worker.`),z(`The browser cannot start a worker`,!1,`share_dialog`,`GENERATION_WORKER_FAILED`),u(!1);return}let n=_o(t,`share-analysis-`),r=e=>{if(e.type===`success`){let{footprints:t,templates:n,outlines:r}=d1(e.results?.canonical),a=i.filter(V).map(([e,i,a])=>{let o;return o=e===`footprint`?t.has(i):e===`template`?n.has(i):e!==`outline`||r.has(i),{type:e,name:i,content:a,checked:o,isEligible:o}}).filter(e=>e.isEligible).map(({type:e,name:t,content:n,checked:r})=>({type:e,name:t,content:n,checked:r}));g(a),v(!0)}else{let t=e.error||`Failed to analyze configuration.`;f(t),z(t,!1,`share_dialog`,e.code)}u(!1),n.dispose()},o=e=>{e instanceof ho&&e.reason===`cancelled`||(f(`Worker encountered an error during analysis.`),z(e instanceof Error?e.message:String(e),!1,`share_dialog`,`GENERATION_WORKER_FAILED`),u(!1),n.dispose())},{response:c}=n.request({type:`generate`,inputConfig:e,injectionInput:i,options:{debug:!0}});return c.then(r,o),n.dispose},[s,_,i,e,a]);let C=A.useRef(0);C.current=s?h.filter(e=>e.checked).length:0;let w=A.useCallback(e=>{R(`share_link_copied`,{has_injections:C.current>0,injections_count:C.current,source:e})},[]);A.useEffect(()=>{a===2&&p&&p1(p,b,S,()=>{w(`auto`)})},[p,a,w]),A.useEffect(()=>{let e=e=>{e.key===`Escape`&&n()};return window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`keydown`,e)}},[n]),A.useEffect(()=>{a===2&&x.current&&(x.current.focus(),x.current.select())},[a]),A.useEffect(()=>{let e=S;return()=>{e.current&&clearTimeout(e.current)}},[]);let T=e=>{g(t=>t.map((t,n)=>n===e?{...t,checked:!t.checked}:t))};return J.jsx(h1,{"data-testid":r,onClick:e=>{e.target===e.currentTarget&&n()},children:J.jsxs(g1,{"data-testid":r&&`${r}-box`,onClick:e=>e.stopPropagation(),children:[J.jsx(_1,{onClick:n,"data-testid":r&&`${r}-close`,"aria-label":`Close dialog`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})}),a===1?J.jsxs(J.Fragment,{children:[J.jsx(e0,{children:`Share Configuration`}),J.jsx(t0,{children:`Configure what content should be included when sharing your keyboard design.`}),J.jsx(n0,{children:J.jsxs(r0,{htmlFor:`include-libraries-toggle`,children:[J.jsx(i0,{id:`include-libraries-toggle`,type:`checkbox`,checked:s,onChange:e=>{let t=e.target.checked;c(t),t||(u(!1),f(null))},"aria-label":`Include custom libraries`}),J.jsx(a0,{$checked:s}),J.jsx(`span`,{children:`Include custom libraries`})]})}),s&&J.jsxs(J.Fragment,{children:[l&&J.jsxs(o0,{children:[J.jsx(s0,{}),J.jsx(`span`,{children:`Analyzing configuration...`})]}),d&&J.jsx(c0,{children:d}),!l&&!d&&i.length===0&&J.jsx(l0,{children:`No custom libraries loaded.`}),!l&&!d&&i.length>0&&h.length===0&&J.jsx(l0,{children:`No custom footprints or libraries are used in this configuration.`}),!l&&!d&&h.length>0&&J.jsx(u0,{children:h.map((e,t)=>J.jsxs(d0,{children:[J.jsx(f0,{id:`injection-${e.name}`,type:`checkbox`,checked:e.checked,onChange:()=>T(t),"aria-label":e.name}),J.jsx(m0,{$type:e.type,children:e.type}),J.jsx(p0,{htmlFor:`injection-${e.name}`,children:e.name})]},`${e.type}-${e.name}`))})]}),J.jsx(_0,{children:J.jsx(h0,{onClick:()=>{let t=s?h.filter(e=>e.checked):[],n=l1({config:e,injections:t.length>0?t.map(e=>[e.type,e.name,e.content]):void 0});m(n),o(2)},disabled:l,children:`Share`})})]}):J.jsxs(J.Fragment,{children:[J.jsx(e0,{children:`Shareable Configuration Link`}),J.jsx(t0,{children:`Share this link with others to let them view and use your keyboard configuration, including all of your custom footprints.`}),J.jsxs(g0,{children:[J.jsx(ev,{ref:x,type:`text`,value:p,readOnly:!0,"data-testid":r&&`${r}-input`,"aria-label":`Share link`}),J.jsx(_0,{children:J.jsxs(tv,{onClick:()=>{p1(p,b,S,()=>{w(`button`)})},"data-testid":r&&`${r}-copy`,"aria-label":y?`Link copied`:`Copy link`,children:[J.jsx(`span`,{className:`material-symbols-outlined`,children:y?`check`:`content_copy`}),y?`Link copied`:`Copy link`]})})]})]})]})})},h1=u.div`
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
`,g1=u.div`
  background-color: ${Q.colors.backgroundLight};
  border: 1px solid ${Q.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 600px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  position: relative;
`,_1=u.button`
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
`,e0=u.h2`
  margin: 0 0 1rem 0;
  font-size: ${Q.fontSizes.h3};
  color: ${Q.colors.text};
  padding-right: 3rem;
`,t0=u.p`
  margin: 0 0 1.5rem 0;
  font-size: ${Q.fontSizes.base};
  color: ${Q.colors.textDark};
  line-height: 1.5;
`,n0=u.div`
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
`,r0=u.label`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  user-select: none;
  font-family: ${Q.fonts.body};
  font-size: ${Q.fontSizes.base};
  color: ${Q.colors.text};
`,i0=u.input`
  opacity: 0;
  width: 0;
  height: 0;
  position: absolute;
`,a0=u.span`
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
`,o0=u.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 1.5rem 0;
  color: ${Q.colors.textDark};
`,s0=u.div`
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
`,c0=u.p`
  color: ${Q.colors.error};
  font-size: ${Q.fontSizes.sm};
  margin: 1rem 0;
  padding: 0.75rem;
  background-color: ${Q.colors.errorDark}22;
  border: 1px solid ${Q.colors.error};
  border-radius: 6px;
`,l0=u.p`
  color: ${Q.colors.textDarker};
  font-size: ${Q.fontSizes.sm};
  margin: 1rem 0;
  font-style: italic;
`,u0=u.div`
  max-height: 200px;
  overflow-y: auto;
  border: 1px solid ${Q.colors.border};
  border-radius: 6px;
  background-color: ${Q.colors.backgroundLighter};
  margin: 1rem 0 1.5rem 0;
  padding: 0.5rem;
`,d0=u.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem;
  border-radius: 4px;
  transition: background-color 0.15s ease;

  &:hover {
    background-color: ${Q.colors.backgroundLight};
  }
`,f0=u.input`
  cursor: pointer;
  width: 16px;
  height: 16px;
  accent-color: ${Q.colors.accent};
`,p0=u.label`
  cursor: pointer;
  flex: 1;
  color: ${Q.colors.text};
  font-size: ${Q.fontSizes.sm};
  user-select: none;
`,m0=u.span`
  font-size: ${Q.fontSizes.xs};
  font-weight: ${Q.fontWeights.bold};
  padding: 2px 6px;
  border-radius: 4px;
  text-transform: uppercase;
  color: ${Q.colors.white};
  background-color: ${e=>{switch(e.$type){case`footprint`:return Q.colors.badgeFootprint;case`outline`:return Q.colors.badgeOutline;case`template`:return Q.colors.badgeTemplate;default:return Q.colors.border}}};
`,h0=u.button`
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
`,g0=u.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: stretch;
`,_0=u.div`
  display: flex;
  justify-content: center;
  width: 100%;

  @media (min-width: 500px) {
    width: auto;
  }
`,ev=u.input`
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
`,tv=u.button`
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
`,nv=[{key:`trackWidthMm`,label:`Track width`},{key:`clearanceMm`,label:`Clearance`},{key:`viaDiameterMm`,label:`Via diameter`},{key:`viaDrillMm`,label:`Via drill`},{key:`edgeClearanceMm`,label:`Edge clearance`},{key:`holeClearanceMm`,label:`Hole clearance`},{key:`minNeckWidthMm`,label:`Min neck width`},{key:`minTrackWidthMm`,label:`Min track width`},{key:`minClearanceMm`,label:`Min clearance`},{key:`minViaDiameterMm`,label:`Min via diameter`},{key:`minViaDrillMm`,label:`Min via drill`}],rv=[{key:`maxPasses`,label:`Max passes`,min:1,max:2e3},{key:`timeLimitSeconds`,label:`Time limit (s)`,min:10,max:1800},{key:`seed`,label:`Seed`,min:0,max:0x7fffffff}],iv=e=>{let t=e.toFixed(2);return Number(t)===e?t:String(e)},av=e=>({...Object.fromEntries(nv.map(({key:t})=>[t,iv(e[t])])),...Object.fromEntries(rv.map(({key:t})=>[t,String(e[t])])),extraRulesJson:e.extraRulesJson}),ov=e=>e.trim()===``?NaN:Number(e),sv=e=>Math.round(e*1e3),cv=e=>{let t={},n={};for(let{key:r,label:i}of nv){let a=ov(e[r]);Number.isFinite(a)&&sv(a)>=1?n[r]=a:t[r]=`${i} must be a number of at least 0.001 mm.`}for(let{key:r,label:i,min:a,max:o}of rv){let s=ov(e[r]);Number.isInteger(s)&&s>=a&&s<=o?n[r]=s:t[r]=`${i} must be a whole number from ${a} to ${o}.`}let{viaDrillMm:r,viaDiameterMm:i,minViaDrillMm:a,minViaDiameterMm:o}=n;r!==void 0&&i!==void 0&&sv(r)>=sv(i)&&(t.viaDrillMm=`The via drill must be smaller than the via diameter.`),a!==void 0&&o!==void 0&&sv(a)>=sv(o)&&(t.minViaDrillMm=`The min via drill must be smaller than the min via diameter.`);let{minNeckWidthMm:s,trackWidthMm:c}=n;s!==void 0&&c!==void 0&&s>c&&(t.minNeckWidthMm=`The min neck width must not be wider than the track width.`);let l=ul(e.extraRulesJson).error;return l!==void 0&&(t.extraRulesJson=l),Object.keys(t).length>0?{errors:t}:{settings:{...n,extraRulesJson:e.extraRulesJson},errors:t}},lv=u.p`
  margin: 0;
  padding: 0.75rem 1rem 0;
  color: ${Q.colors.textDarker};
  font-size: ${Q.fontSizes.sm};
  line-height: 1.4;
`,uv=u.h5`
  margin: 0;
  padding: 0.75rem 1rem 0;
  color: ${Q.colors.text};
  font-size: ${Q.fontSizes.sm};
  font-weight: ${Q.fontWeights.semiBold};
`,dv=u.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
  gap: 0.75rem;
  padding: 0.5rem 1rem 0;
`,fv=u.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
`,pv=u.label`
  color: ${Q.colors.textDark};
  font-size: ${Q.fontSizes.sm};
`,mv=`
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
`,hv=u.input`
  ${mv}
`,gv=u.textarea`
  ${mv}
  min-height: 6rem;
  font-family: ${Q.fonts.code};
  resize: vertical;
`,_v=u.span`
  color: ${Q.colors.error};
  font-size: ${Q.fontSizes.sm};
`,ey=u.details`
  padding: 0.75rem 1rem 0;
  color: ${Q.colors.textDark};
  font-size: ${Q.fontSizes.sm};

  summary {
    cursor: pointer;
    color: ${Q.colors.text};
    font-weight: ${Q.fontWeights.semiBold};
  }

  ${fv} {
    margin-top: 0.5rem;
  }
`,ty=u.div`
  display: flex;
  justify-content: flex-end;
  padding: 0.75rem 1rem;
`,ny=u.button`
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
`,ry=({settings:e,onChange:t,onReset:n})=>{let[r,i]=A.useState(()=>av(e)),a=A.useId(),{errors:o}=cv(r),s=(e,n)=>{let a={...r,[e]:n};i(a);let o=cv(a);o.settings&&t(o.settings)},c=()=>{i(av(rl)),n()},l=(e,t,n)=>{let i=`${a}-${e}`,c=`${i}-error`;return J.jsxs(fv,{children:[J.jsx(pv,{htmlFor:i,children:t}),J.jsx(hv,{id:i,type:`number`,inputMode:`decimal`,min:n.min,max:n.max,step:n.step,value:r[e],"aria-invalid":o[e]!==void 0,"aria-describedby":o[e]?c:void 0,onChange:t=>s(e,t.target.value)}),o[e]&&J.jsx(_v,{id:c,children:o[e]})]},e)},u=`${a}-extraRulesJson`;return J.jsxs(g_,{children:[J.jsx(lv,{children:`The rules of the routed tracks and vias. The defaults are the two-layer capabilities of JLCPCB.`}),J.jsx(uv,{children:`Rules (mm)`}),J.jsx(dv,{children:nv.map(({key:e,label:t})=>l(e,t,{min:.001,step:.01}))}),J.jsx(uv,{children:`Router`}),J.jsx(dv,{children:rv.map(({key:e,label:t,min:n,max:r})=>l(e,t,{min:n,max:r,step:1}))}),J.jsxs(ey,{children:[J.jsx(`summary`,{children:`Advanced rules (JSON)`}),J.jsxs(fv,{children:[J.jsx(pv,{htmlFor:u,children:`Autorouter rule options laid over the rules above`}),J.jsx(gv,{id:u,value:r.extraRulesJson,placeholder:`{"allowStackedVias": false}`,spellCheck:!1,"aria-invalid":o.extraRulesJson!==void 0,"aria-describedby":o.extraRulesJson?`${u}-error`:void 0,onChange:e=>s(`extraRulesJson`,e.target.value)}),o.extraRulesJson&&J.jsx(_v,{id:`${u}-error`,children:o.extraRulesJson})]})]}),J.jsx(ty,{children:J.jsx(ny,{type:`button`,onClick:c,children:`Reset to JLCPCB Defaults`})})]})},iy=g(),ay=(e,t)=>{let n=t.replace(/[/\\?%*:|"<>]/g,`_`)||`Untitled`,r=n,i=1;for(;e.has(r);)r=`${n}_${i}`,i++;return e.add(r),r},oy=(e,t)=>{let n=new Map;for(let r of t){let[t=`footprint`,i,a=``]=r;if(i===void 0)continue;let o=`footprints`;t===`outline`?o=`outlines`:t===`template`&&(o=`templates`);let s=e.folder(o);if(s){let e=i.split(`/`),r=e.pop(),c=s,l=o;for(let t of e){let e=`${l}/${t}`,r=n.get(e);r||(r=c.folder(t)||c,n.set(e,r)),c=r,l=e}r&&c.file(`${r}${cf(t,a)}`,a)}}},sy=(e,t,n,r,i)=>{if(n.demo?.svg&&e.file(`demo.svg`,n.demo.svg),n.outlines){let t=null;for(let[i,a]of Object.entries(n.outlines))(r||!i.startsWith(`_`))&&(a.dxf||a.svg)&&(t||=e.folder(`outlines`))&&(a.dxf&&t.file(`${i}.dxf`,a.dxf),a.svg&&t.file(`${i}.svg`,a.svg))}if(n.pcbs&&Object.keys(n.pcbs).length>0){let t=e.folder(`pcbs`);if(t){for(let[e,r]of Object.entries(n.pcbs)){let n=e.endsWith(`.kicad_pcb`)?e:`${e}.kicad_pcb`;t.file(n,r)}if(r){for(let[e,r]of Object.entries(n.pcbDsns??{}))t.file(`${e}.dsn`,r);for(let[e,r]of Object.entries(n.pcbSess??{}))t.file(`${e}.ses`,r)}}}if(n.cases){let t=null;for(let[r,a]of Object.entries(n.cases)){let n=!!a.jscad,o=i&&!!a.stl;(n||o)&&(t||=e.folder(`cases`))&&(a.jscad&&t.file(`${r}.jscad`,a.jscad),o&&a.stl&&t.file(`${r}.stl`,a.stl))}}if(r){let r=e.folder(`debug`);if(r){r.file(`raw.txt`,t);for(let[e,t]of Object.entries(n))[`canonical`,`points`,`units`].includes(e)&&r.file(`${e}.yaml`,JSON.stringify(t,null,2))}}},cy=async(e,t)=>{let n=await e.generateAsync({type:`blob`,compression:`DEFLATE`,compressionOptions:{level:9}}),r=new Date().toISOString().replace(/[:.]/g,`-`).split(`T`)[0];(0,iy.saveAs)(n,`${t}-${r}.zip`)},ly=async(e,t,n,r,i)=>{let a=new pr.default;a.file(`config.yaml`,t);let o=a.folder(`outputs`);o&&sy(o,t,e,r,i),n&&n.length>0&&oy(a,n),await cy(a,`ergogen`)},uy=u.span`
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
`,dy=u.div`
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
`,fy=u.div`
  flex-grow: 1;
`,py=u(m_)`
  display: none;

  @media (max-width: 475px) {
    display: flex;
  }
`,my=u.button`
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
`,hy=u.div`
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  width: 100%;
  flex-grow: 1;
`,gy=u.div`
  display: flex;
  gap: 10px;
  align-items: stretch;
  padding: 10px;

  @media (max-width: 639px) {
    display: none;
  }
`,_y=u.div`
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  height: 100%;
  overflow: hidden;
  padding: 0;
`,e2=u(fg)`
  height: 100%;
`,t2=u.div`
  height: 100%;
  overflow-y: auto;
`,n2=A.memo(u(of)`
  position: relative;
  flex-grow: 1;
  min-height: 0;
`),r2=u.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
`,i2=u.div`
  height: 100%;
  overflow-y: auto;
  padding: 0.5rem;

  @media (min-width: 640px) {
    padding: 1rem;
  }
`,a2=u.p`
  margin: 0;
  padding: 0 1rem 0.75rem;
  color: ${Q.colors.textDarker};
  font-size: ${Q.fontSizes.sm};
  line-height: 1.4;
`,o2=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (min-width: 640px) {
    display: none;
  }
`,s2=u.button`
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
`,c2=u.div`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100%;
  display: flex;
  flex-direction: row;

  @media (max-width: 639px) {
    width: ${e=>e.$fullWidth?`100%`:`auto`};
  }
`,l2=u.div`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100%;
`,u2=u.div`
  display: flex;
  height: 100%;
  min-height: 0;
  width: 100%;
`,d2=({pwaState:e})=>{let[t,n]=A.useState({key:`demo.svg`,extension:`svg`,content:``}),[r,i]=A.useState(!1),a=e=>{n(e),m||oo({showDownloads:!1})},[o,s]=A.useState({key:-1,type:``,name:``,content:``}),[c,l]=A.useState(!1),[u,d]=A.useState(window.innerWidth<=639),f=af(),p=so(e=>e.showSettings),m=so(e=>e.showConfig),g=so(e=>e.showDownloads);A.useEffect(()=>{let e=()=>{d(window.innerWidth<=639)};return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),h(n_()?`meta+enter`:`ctrl+enter`,e=>{(e?.target)?.closest?.(`.monaco-editor`)||f&&(R(`shortcut_used`,{action:`generate`}),f.generateNow(gl(f),f.injectionInput,{pointsonly:!1,isManual:!0}).catch(B(f.setError,`Failed to generate`)))},{enableOnFormTags:!0,preventDefault:!0,ignoreEventWhen:e=>!!e.target?.closest?.(`.monaco-editor`)}),A.useEffect(()=>{if(o.key===-1||o.name===``||o.content===``)return;let e=[o.type,o.name,o.content],t=[];Array.isArray(f?.injectionInput)&&(t=[...f.injectionInput]);let n=t.length;if(n===0||n===o.key)t.push(e),s({...o,key:n});else{let n=t[o.key];if(!n||n[0]===o.type&&n[1]===o.name&&n[2]===o.content)return;t=t.map((t,n)=>n===o.key?e:t)}f?.setInjectionInput(t)},[f,o]);let _=gl(f),v=t_(f?.results,t.key,t.extension,_),y=A.useRef(null),b=!!f?.results;if(A.useEffect(()=>{if(!b){y.current=null;return}if(!v.key||!v.extension)return;let e=`${v.key}|${v.extension}`;y.current!==e&&(y.current=e,R(`preview_loaded`,{preview_type:v.extension,preview_kind:(e=>_g.get(e)??e_.find(([t])=>e.startsWith(t))?.[1]??`other`)(v.key)}))},[v.key,v.extension,b]),!f)return null;let x=e=>{let t={...o,name:e.target.value};s(t)},S=e=>{if(!Array.isArray(f?.injectionInput))return;R(`injection_deleted`,{injection_type:sn(e.type)});let t=[...f.injectionInput].filter((t,n)=>n!==e.key);if(f.setInjectionInput(t),o.key===e.key)s({key:-1,type:``,name:``,content:``});else if(o.key>=e.key){let e={...o,key:o.key-1};s(e)}},C=()=>{let e=f.getRealtimeConfigInput?.()??f.configInput;if(e===void 0)return;R(`download_button_clicked`,{download_type:`yaml`,source:`editor`});let t=document.createElement(`a`),n=new Blob([e],{type:`text/yaml`});t.href=URL.createObjectURL(n),t.download=`config.yaml`,document.body.appendChild(t),t.click(),URL.revokeObjectURL(t.href),document.body.removeChild(t)},w=()=>{_&&(R(`share_button_clicked`,{has_injections:!!f.injectionInput?.length,injections_count:f.injectionInput?.length||0,source:`subheader`}),i(!0))},T=()=>{f.results&&_&&!f.isGenerating&&!f.isJscadConverting&&(R(`archive_single_downloaded`,{has_injections:!!f.injectionInput?.length,injections_count:f.injectionInput?.length||0,stored_configs_count:f.configs?.length||0,source:`subheader`}),ly(f.results,_,f.injectionInput,f.debug,f.stlPreview).catch(B(f.setError,`Failed to create the archive`)))},E=()=>{f.generateNow(_,f.injectionInput,{pointsonly:!1,isManual:!0}).catch(B(f.setError,`Failed to generate`))};return J.jsxs(J.Fragment,{children:[r&&J.jsx(m1,{config:_,injections:f.injectionInput||[],onClose:()=>i(!1)}),J.jsxs(_y,{children:[!p&&J.jsxs(dy,{children:[J.jsx(m_,{className:m?`active`:``,onClick:()=>oo({showConfig:!0}),"aria-label":`Show configuration panel`,"data-testid":`mobile-config-button`,children:`Config`}),J.jsx(m_,{className:m?``:`active`,onClick:()=>oo({showConfig:!1}),"aria-label":`Show outputs panel`,"data-testid":`mobile-outputs-button`,children:`Outputs`}),J.jsx(fy,{}),m&&J.jsxs(J.Fragment,{children:[J.jsx(my,{onClick:E,"aria-label":`Generate configuration`,"data-testid":`mobile-generate-button`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`refresh`})}),J.jsx(py,{onClick:w,disabled:!_,"aria-label":`Share configuration`,"data-testid":`mobile-share-button`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`share`})}),J.jsx(m_,{onClick:C,"aria-label":`Download configuration`,"data-testid":`mobile-download-button`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`download`})})]}),!m&&J.jsxs(J.Fragment,{children:[J.jsx(py,{onClick:T,disabled:f.isGenerating||f.isJscadConverting,"aria-label":`Download archive of all generated files`,"data-testid":`mobile-download-outputs-button`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`archive`})}),J.jsx(m_,{onClick:()=>oo({showDownloads:!g}),"aria-label":g?`Hide downloads panel`:`Show downloads panel`,"data-testid":`mobile-downloads-toggle-button`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:g?`expand_content`:`collapse_content`})})]})]}),J.jsx(u2,{children:p?J.jsxs(J.Fragment,{children:[J.jsx(pg,{initialWidth:Math.max(350,window.innerWidth*.15),minWidth:150,maxWidth:`70%`,side:`left`,"data-testid":`settings-panel`,style:{display:c&&u?`none`:void 0},children:J.jsxs(i2,{children:[J.jsxs(r2,{children:[J.jsx(h_,{children:`General`}),J.jsxs(g_,{children:[J.jsx(p_,{optionId:`autogen`,label:`Auto-generate`,description:`Automatically generate new outputs and update previews on changes.`,setSelected:f.setAutoGen,checked:f.autoGen,"aria-label":`Enable auto-generate`}),J.jsx(p_,{optionId:`autogen3d`,label:`Auto-generate PCB & 3D`,description:`Build 3D models and PCB files during generation (can be slow).`,setSelected:f.setAutoGen3D,checked:f.autoGen3D,"aria-label":`Enable auto-generate PCB and 3D (slow)`}),J.jsx(p_,{optionId:`debug`,label:`Debug`,description:`Include debug files in the outputs.`,setSelected:f.setDebug,checked:f.debug,"aria-label":`Enable debug mode`})]}),J.jsx(h_,{children:`Previews (Experimental)`}),J.jsxs(g_,{children:[J.jsx(p_,{optionId:`kicanvasPreview`,label:`KiCad Preview`,description:`Render interactive PCB layouts using KiCanvas.`,setSelected:f.setKicanvasPreview,checked:f.kicanvasPreview,"aria-label":`Enable KiCad preview (experimental)`}),J.jsx(p_,{optionId:`stlPreview`,label:`STL Preview`,description:`Render 3D preview of generated cases.`,setSelected:f.setStlPreview,checked:f.stlPreview,"aria-label":`Enable STL preview (experimental)`})]}),J.jsx(h_,{children:`Experimental`}),J.jsxs(g_,{children:[J.jsx(p_,{optionId:`autorouting`,label:`Autorouting`,description:`Route the tracks of a KiCad 8 PCB in your browser, on demand, with the Autoroute button of the PCB in Outputs.`,setSelected:f.setAutorouting,checked:f.autorouting,"aria-label":`Enable autorouting (experimental)`}),f.autorouting&&!f.autoGen3D&&J.jsx(a2,{children:`With Auto-generate PCB & 3D off, PCBs to route come only from Generate.`})]}),f.autorouting&&J.jsx(ry,{settings:f.autoroutingSettings,onChange:f.setAutoroutingSettings,onReset:f.resetAutoroutingSettings}),J.jsx(h_,{children:`Privacy`}),J.jsx(g_,{children:J.jsx(p_,{optionId:`sendUsageMetrics`,label:`Send Usage Metrics`,description:`Help improve Ergogen Web UI by sharing usage statistics and telemetry. Your configs are not sent.`,setSelected:f.setSendUsageMetrics,checked:f.sendUsageMetrics,disabled:!1,"aria-label":`Send usage metrics`})}),e&&J.jsxs(J.Fragment,{children:[J.jsx(h_,{children:`Offline`}),J.jsx(g_,{children:J.jsx(a1,{isAvailable:e.isAvailable,isInstalled:e.isInstalled,isInstalling:e.isInstalling,onInstall:e.onInstall})})]})]}),J.jsx(ph,{setInjectionToEdit:s,deleteInjection:S,injectionToEdit:o,onInjectionSelect:()=>l(!0),"data-testid":`injections-container`})]})}),J.jsx(c2,{$fullWidth:c&&u,children:J.jsxs(hy,{children:[u&&J.jsxs(o2,{children:[J.jsxs(sh,{as:`h4`,style:{marginTop:0},children:[o.type?o.type.charAt(0).toUpperCase()+o.type.slice(1):`Footprint`,` `,`name`]}),J.jsx(s2,{onClick:()=>{l(!1),s({key:-1,type:``,name:``,content:``})},"aria-label":`Close editor`,"data-testid":`mobile-editor-close`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})})]}),!u&&J.jsxs(sh,{as:`h4`,children:[o.type?o.type.charAt(0).toUpperCase()+o.type.slice(1):`Footprint`,` `,`name`]}),J.jsx(r_,{value:o.name,onChange:x,disabled:o.key===-1,"aria-label":`${o.type?o.type.charAt(0).toUpperCase()+o.type.slice(1):`Footprint`} name`,"data-testid":`footprint-name-input`}),J.jsxs(sh,{as:`h4`,children:[o.type?o.type.charAt(0).toUpperCase()+o.type.slice(1):`Footprint`,` `,`code`]}),J.jsx(lf,{injection:o,setInjection:s,options:{readOnly:o.key===-1}})]})})]}):J.jsxs(J.Fragment,{children:[m&&J.jsx(pg,{initialWidth:Math.max(200,window.innerWidth*.33),minWidth:250,maxWidth:`60%`,side:`left`,"data-testid":`config-panel`,children:J.jsxs(hy,{children:[J.jsx(n2,{"data-testid":`config-editor`}),J.jsxs(gy,{children:[J.jsx(um,{onClick:E,"aria-label":`Generate configuration`,"data-testid":`generate-button`,children:J.jsxs(`span`,{style:{display:`flex`,alignItems:`center`,width:`100%`,justifyContent:`center`},children:[J.jsx(`span`,{children:`Generate`}),J.jsx(uy,{children:J.jsx(J.Fragment,{children:J.jsxs(`span`,{children:[n_()?`⌘`:`Ctrl`,`\xA0⏎`]})})})]})}),J.jsx(m_,{onClick:C,"aria-label":`Download configuration`,"data-testid":`download-config-button`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`download`})})]})]})}),J.jsx(c2,{$fullWidth:!m,children:g?J.jsxs(J.Fragment,{children:[J.jsx(l2,{children:J.jsx(e2,{"data-testid":`${v.key}-file-preview`,previewExtension:v.extension,previewKey:`${v.key}-${f.resultsVersion}`,previewContent:v.content})}),J.jsx(pg,{initialWidth:Math.max(150,window.innerWidth*.15),minWidth:105,maxWidth:`30%`,side:`right`,"data-testid":`downloads-panel`,children:J.jsx(t2,{children:J.jsx(_p,{setPreview:a,previewKey:v.key,"data-testid":`downloads-container`})})})]}):J.jsx(l2,{children:J.jsx(e2,{"data-testid":`${v.key}-file-preview`,previewExtension:v.extension,previewKey:`${v.key}-${f.resultsVersion}`,previewContent:v.content})})})]})})]})]})},f2=e=>`meta:
  engine: ${e}
units:
points:
  zones:
    matrix:
outlines:
pcbs:
cases:
`,p2={label:`Empty YAML configuration`,author:`ceoloide`,value:f2(`4.3.0`)},m2=[{label:`Empty configurations`,options:[p2]},{label:`Simple (points only)`,options:[{label:`Absolem`,author:`MrZealot`,value:`meta:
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
`}]}],h2=e=>{let t=O.load(e.value),n=t?.meta?.engine??t?.[`meta.engine`];return n===null?void 0:n},g2=(e,t=lr())=>{let n=h2(e);return n===void 0||typeof n==`string`&&dr(t,n)},_2=(e=lr())=>m2.map(t=>({...t,options:t.options.filter(t=>g2(t,e))})).filter(e=>e.options.length>0),e4=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=e=>{e.target?.result&&typeof e.target.result==`string`?t(e.target.result):n(Error(`Failed to read file as text`))},r.onerror=()=>n(Error(`Failed to read file`)),r.readAsText(e)}),t4=async e=>{let t=e.name.toLowerCase().split(`.`).pop(),n=t===`zip`||t===`ekb`;if(gr(e.size,n),t===`yaml`||t===`yml`||t===`json`)return{config:await e4(e),footprints:[],outlines:[],templates:[]};if(n){let t=await ei(await e.arrayBuffer()),n=t.injections.filter(e=>e.type===`footprint`).map(e=>({name:e.name,content:e.content})),r=t.injections.filter(e=>e.type===`outline`).map(e=>({name:e.name,content:e.content})),i=t.injections.filter(e=>e.type===`template`).map(e=>({name:e.name,content:e.content}));return{config:t.config,footprints:n,outlines:r,templates:i}}throw Error(`Unsupported file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb`)},n4=()=>J.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`16`,height:`16`,fill:`currentColor`,className:`bi bi-github`,viewBox:`0 0 98 96`,children:J.jsx(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z`,fill:`currentColor`})}),r4=()=>J.jsxs(`svg`,{width:`16`,height:`16`,viewBox:`0 0 4.2333332 4.2333335`,version:`1.1`,fill:`currentColor`,children:[J.jsxs(`defs`,{children:[J.jsxs(`linearGradient`,{id:`linearGradient6924-6`,children:[J.jsx(`stop`,{style:{stopColor:`#ffffff`,stopOpacity:0},offset:`0`}),J.jsx(`stop`,{offset:`0.49517274`,style:{stopColor:`#ffffff`,stopOpacity:.3}}),J.jsx(`stop`,{style:{stopColor:`#ffffff`,stopOpacity:.3},offset:`1`})]}),J.jsx(`linearGradient`,{id:`linearGradient6918-3`,x1:`42519.285`,y1:`-7078.7891`,x2:`42575.336`,y2:`-6966.9307`,gradientUnits:`userSpaceOnUse`,href:`#linearGradient6924-6`})]}),J.jsxs(`g`,{transform:`matrix(0.06551432,0,0,0.06551432,-2.232417,-1.431776)`,children:[J.jsx(`path`,{id:`path6733-5`,style:{fontVariationSettings:`normal`,opacity:1,vectorEffect:`none`,fill:`url(#linearGradient6918-3)`,fillOpacity:1,stroke:`none`,strokeWidth:3.67846,strokeLinecap:`butt`,strokeLinejoin:`miter`,strokeMiterlimit:2,strokeDashoffset:0,strokeOpacity:1,paintOrder:`stroke markers fill`,stopColor:`#000000`,stopOpacity:1},d:`m 42519.285,-7078.7891 a 0.76086879,0.56791688 0 0 0 -0.738,0.6739 l 33.586,125.8886 a 87.182358,87.182358 0 0 0 39.381,-33.7636 l -71.565,-92.5196 a 0.76086879,0.56791688 0 0 0 -0.664,-0.2793 z`,transform:`matrix(0.37058478,0,0,0.37058478,-15690.065,2662.0533)`}),J.jsx(`path`,{id:`path360787`,style:{opacity:1,fill:`#ffffff`,fillOpacity:1,strokeWidth:17.0055,paintOrder:`markers fill stroke`,stopColor:`#000000`},d:`m 11249.461,-1883.6961 c -12.74,0 -23.067,10.3275 -23.067,23.0671 0,4.3335 1.22,8.5795 3.522,12.2514 l 19.232,-24.8636 c 0.138,-0.1796 0.486,-0.1796 0.624,0 l 19.233,24.8646 c 2.302,-3.6721 3.523,-7.9185 3.523,-12.2524 0,-12.7396 -10.327,-23.0671 -23.067,-23.0671 z`,transform:`matrix(1.4006354,0,0,1.4006354,-15690.065,2662.0533)`})]})]}),i4=()=>J.jsx(`svg`,{width:`16`,height:`16`,viewBox:`0 0 212 212`,fill:`none`,stroke:`currentColor`,children:J.jsxs(`g`,{transform:`translate(6,6)`,children:[J.jsx(`path`,{d:`M58 168 v-98 a50 50 0 0 1 50-50 h20`,strokeWidth:`25`}),J.jsx(`path`,{d:`M58 168 v-30 a50 50 0 0 1 50-50 h20`,strokeWidth:`25`}),J.jsx(`circle`,{cx:`142`,cy:`20`,r:`18`,strokeWidth:`15`}),J.jsx(`circle`,{cx:`142`,cy:`88`,r:`18`,strokeWidth:`15`}),J.jsx(`circle`,{cx:`58`,cy:`180`,r:`18`,strokeWidth:`15`})]})}),a4=u.div`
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
`,o4=u.div`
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
`,s4=u.div`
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
`,c4=u.div`
  background-color: ${Q.colors.backgroundLight};
  border: 3px dashed ${Q.colors.accent};
  border-radius: 8px;
  padding: 2rem;
  font-size: ${Q.fontSizes.h3};
  color: ${Q.colors.text};
  text-align: center;
`,l4=u.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;

  @media (max-width: 640px) {
    padding: 1rem 0.5rem;
  }
`,u4=u.h1`
  font-size: ${Q.fontSizes.h1};
  text-align: center;
  margin-bottom: 1rem;
`,d4=u.p`
  font-size: ${Q.fontSizes.lg};
  text-align: center;
  margin-bottom: 3rem;
  color: ${Q.colors.textDark};
`,f4=u.div`
  display: flex;
  gap: 2rem;
  margin-bottom: 3rem;
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: 900px) {
    flex-direction: column;
    gap: 1.5rem;
  }
`,p4=u.div`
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
`,m4=u.div`
  display: flex;
  gap: 0.5rem;
  width: 100%;
  min-width: 0;

  button {
    flex-shrink: 0;
  }
`,h4=u.div`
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
`,g4=u.div`
  position: relative;
  display: flex;
  align-items: center;
  flex-shrink: 0;
  user-select: none;
`,_4=u.button`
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
`,e3=u.div`
  width: 1px;
  background-color: ${Q.colors.border};
  margin: 0.75rem 0;
  flex-shrink: 0;
`,t3=u.input`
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
`,n3=u.div`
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
`,r3=u.div`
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
`,i3=u($)`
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

  ${a4} {
    margin-right: 0;
  }
`,a3=u.input`
  display: none;
`,o3=u.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
`,s3=u.div`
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
`,c3=u.img`
  width: 100%;
  height: 150px;
  object-fit: contain;
  padding: 8px;
  box-sizing: border-box;
  background-color: ${Q.colors.backgroundLighter};
`,l3=u.div`
  padding: 1rem;
  font-weight: ${Q.fontWeights.semiBold};
  text-align: center;
`,u3=u.div`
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
`,d3=u.div`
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
`,f3=[{value:`github`,name:`GitHub`,Icon:n4},{value:`codeberg`,name:`Codeberg`,Icon:r4},{value:`forgejo`,name:`Forgejo`,Icon:i4}],p3=e=>e?.focus(),m3=()=>{let e=lr(),t=A.useMemo(()=>_2(e).flatMap(e=>e.options).filter(e=>e.label!==`Empty YAML configuration`),[e]),n=g2(p2,e)?p2.value:f2(e),r=a(),i=af(),[o,s]=A.useState(``),[c,l]=A.useState(`github`),[u,d]=A.useState(!1),[f,p]=A.useState(!1),m=u||f,[h,g]=A.useState(!1),_=A.useRef(null),v=A.useRef(null),[y,b]=A.useState(!1),{name:x,Icon:S}=f3.find(({value:e})=>e===c),C=()=>{v.current?.focus(),b(!1)},w=e=>{l(e),C()},T=e=>{(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(e.preventDefault(),b(!0))},E=(e,t)=>{if(e.key===`Tab`){C();return}let{previousElementSibling:n,nextElementSibling:r}=e.currentTarget;switch(e.key){case`ArrowDown`:r?.focus();break;case`ArrowUp`:n?.focus();break;case`Enter`:case` `:w(t);break;case`Escape`:C();break;default:return}e.preventDefault()},D=A.useRef(!0),O=A.useRef(0),k=A.useRef(!1),j=A.useRef(i);j.current=i,A.useEffect(()=>{D.current=!0;let e=e=>{_.current&&!_.current.contains(e.target)&&b(!1)};return document.addEventListener(`mousedown`,e),()=>{D.current=!1,k.current&&(k.current=!1,j.current?.setIsGenerating(!1)),document.removeEventListener(`mousedown`,e)}},[]);let[ee,te]=A.useState(!1),ne=e=>{s(e),e.includes(`github.com/`)?l(`github`):e.includes(`codeberg.org/`)?l(`codeberg`):(e.startsWith(`http://`)||e.startsWith(`https://`)||e.includes(`/`)&&!e.includes(`github.com/`)&&!e.includes(`codeberg.org/`)&&e.split(`/`)[0]?.includes(`.`))&&l(`forgejo`)},{currentConflict:M,processInjectionsWithConflictResolution:re,handleConflictResolution:N,handleConflictCancel:ie,clearConflicts:ae}=sr({setInjectionInput:e=>i?.setInjectionInput(e),setConfigInput:e=>{i?.createNewConfig(e)},generateNow:async(e,t,n)=>{k.current=!1,i&&(e||i.setIsGenerating(!1),await i.generateNow(e,t,n))},getCurrentInjections:()=>i?.injectionInput||[],onConflictPause:()=>{k.current=!1,i?.setIsGenerating(!1)},onComplete:async()=>{g(!0)},setError:e=>i?.setError(e)});A.useEffect(()=>{let e=new URLSearchParams(window.location.search),t=e.has(`github`)||e.has(`codeberg`)||e.has(`forgejo`)||e.has(`gitea`);!M&&(h||t)&&i?.configInput&&(r(`/`),g(!1))},[h,M,i?.configInput,r]),A.useEffect(()=>{i?.pruneDeletedConfigs?.()},[i]);let oe=async e=>{if(i){O.current+=1,ae(),p(!1),d(!1),k.current&&(k.current=!1,i.setIsGenerating(!1));let r=e===n,a=`unknown`;if(r)a=`empty_configuration`;else{let n=t.find(t=>t.value===e);n&&(a=n.label.toLowerCase().replace(/\s+/g,`_`))}R(`example_loaded`,{example_name:a,is_empty:r}),i.createNewConfig(e),await i.generateNow(e,i.injectionInput,{pointsonly:!1}),g(!0)}},se=async e=>{if(i){let t=i.configs.find(t=>t.id===e);t&&(O.current+=1,ae(),p(!1),d(!1),k.current&&(k.current=!1,i.setIsGenerating(!1)),i.selectConfig(e),R(`saved_config_loaded`,{stored_configs_count:i.configs.length}),await i.generateNow(t.config,i.injectionInput,{pointsonly:!1}),g(!0))}},P=[...i?.configs||[]].sort((e,t)=>new Date(t.updatedAt).getTime()-new Date(e.updatedAt).getTime()).slice(0,4),F=async(e,t,n,r,a=null,o)=>{if(!i)throw Error(`Configuration context not available`);let s=_r(e,t,n);await re(s,r,a,o)},ce=async(e,t)=>{await N(e,t)},le=()=>{k.current=!1,ie(),d(!1),p(!1),i?.setIsGenerating(!1)},ue=()=>{if(!o||!i)return;let{setError:e,setIsGenerating:t}=i,n=++O.current;ae(),d(!1),p(!0),t(!0),q(`error`),R(`repo_loaded`,{provider:c});let r=ia(c,o);`error`in r?(k.current=!1,e(r.error),z(r.error,!1,`repository_load`,`REPOSITORY_LOAD_FAILED`),p(!1),t(!1)):(k.current=!0,ta(r.url).then(async t=>{if(D.current&&n===O.current&&i){t.rateLimitWarning&&e(t.rateLimitWarning);try{await F(t.footprints,t.outlines,t.templates||[],t.config)}catch(e){throw Error(`Failed to process footprints: ${e instanceof Error?e.message:`Unknown error`}`)}}}).catch(r=>{D.current&&n===O.current&&(k.current=!1,e(`Failed to load from ${c===`github`?`GitHub`:c===`codeberg`?`Codeberg`:`Forgejo/Gitea`} repository: ${r.message}`),z(r,!1,`repository_load`,`REPOSITORY_LOAD_FAILED`),q(`info`),p(!1),t(!1))}).finally(()=>{D.current&&n===O.current&&p(!1)}))},de=A.useRef(null),fe=()=>{de.current?.click()},pe=async e=>{if(!i)return;let{setError:t,setIsGenerating:n}=i,r=++O.current;ae(),p(!1),d(!0),n(!0),k.current=!0,q(`error`),R(`local_file_loaded`,{file_type:an(e.name),file_size:e.size});try{let t=await t4(e);if(!D.current||r!==O.current)return;await F(t.footprints,t.outlines,t.templates||[],t.config)}catch(e){if(!D.current||r!==O.current)return;k.current=!1,t(`Failed to load local file: ${e instanceof Error?e.message:`Unknown error`}`),z(e instanceof Error?e:String(e),!1,`local_file`,`LOCAL_FILE_LOAD_FAILED`),q(`info`),d(!1),n(!1)}finally{D.current&&r===O.current&&d(!1)}},me=async e=>{let t=e.target.files?.[0];t&&(e.target.value=``,await pe(t))},he=e=>{e.preventDefault(),e.stopPropagation(),m||te(!0)},ge=e=>{e.preventDefault(),e.stopPropagation()},_e=e=>{if(e.preventDefault(),e.stopPropagation(),m)return;let t=e.currentTarget,n=e.relatedTarget;n&&t.contains(n)||te(!1)},et=async e=>{if(e.preventDefault(),e.stopPropagation(),m)return;te(!1);let t=Array.from(e.dataTransfer.files),n=[`.yaml`,`.yml`,`.json`,`.zip`,`.ekb`],r=t.find(e=>{let t=e.name.toLowerCase();return n.some(e=>t.endsWith(e))});if(r)await pe(r);else if(t.length>0&&i){let e=`Invalid file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb`;i.setError(e),z(e,!1,`local_file`,`LOCAL_FILE_LOAD_FAILED`)}},tt=B(i?.setError,`Failed to load the configuration`);return J.jsxs(o4,{$isDragging:ee,onDragEnter:he,onDragOver:ge,onDragLeave:_e,onDrop:e=>{et(e).catch(tt)},"data-testid":`welcome-page-wrapper`,children:[J.jsx(s4,{$isVisible:ee,children:J.jsx(c4,{children:`Drop file here to load configuration`})}),M&&J.jsx(hm,{injectionName:M.name,injectionType:M.type,onResolve:(e,t)=>{ce(e,t).catch(tt)},onCancel:le,"data-testid":`conflict-dialog`}),J.jsxs(l4,{children:[J.jsx(u4,{children:`Ergogen Web UI`}),J.jsxs(d4,{children:[`A web-based interface for Ergogen, the ergonomic keyboard generator.`,J.jsx(`br`,{}),`Start a new design below.`]}),J.jsxs(f4,{children:[J.jsxs(p4,{children:[J.jsx(`h2`,{children:`Start Fresh`}),J.jsx(`p`,{children:`Begin with a completely blank slate.`}),J.jsx($,{onClick:()=>{oe(n).catch(tt)},"aria-label":`Start with empty configuration`,"data-testid":`empty-config-button`,children:`Empty Configuration`})]}),J.jsxs(p4,{children:[J.jsx(`h2`,{children:`From Local File`}),J.jsx(`p`,{children:`Load a configuration from your computer. Supports *.yaml, *.json, *.zip, and *.ekb files.`}),J.jsx(a3,{ref:de,type:`file`,accept:`.yaml,.yml,.json,.zip,.ekb`,onChange:e=>{me(e).catch(tt)},disabled:m,"aria-label":`Select local file to load`,"data-testid":`local-file-input`}),J.jsx($,{onClick:fe,disabled:m,"aria-label":`Select local file to load`,"data-testid":`local-file-button`,children:u?J.jsxs(J.Fragment,{children:[J.jsx(a4,{}),` Loading...`]}):`Choose File`})]}),J.jsxs(p4,{children:[J.jsx(`h2`,{children:`From Repo`}),J.jsx(`p`,{children:`Link to a YAML config file on a Git provider (e.g. GitHub, Codeberg, Forgejo), or simply a repository name like "user/repo".`}),J.jsx(m4,{children:J.jsxs(h4,{children:[J.jsxs(g4,{ref:_,children:[J.jsxs(_4,{ref:v,type:`button`,onClick:()=>b(!y),onKeyDown:T,disabled:m,"aria-label":`Repository provider source: ${x}`,"aria-haspopup":`listbox`,"aria-expanded":y,children:[J.jsx(S,{}),J.jsx(`span`,{className:`material-symbols-outlined`,children:`arrow_drop_down`})]}),y&&J.jsx(n3,{role:`listbox`,"aria-label":`Repository provider source`,children:f3.map(({value:e,name:t,Icon:n})=>J.jsxs(r3,{ref:e===c?p3:void 0,role:`option`,"aria-selected":e===c,tabIndex:-1,$active:e===c,onClick:()=>w(e),onKeyDown:t=>E(t,e),children:[J.jsx(n,{}),t]},e))})]}),J.jsx(e3,{}),J.jsx(t3,{placeholder:c===`forgejo`?`host/user/repo`:`user/repo`,value:o,onChange:e=>ne(e.target.value),onKeyDown:e=>{e.key===`Enter`&&!m&&o.trim()!==``&&(e.preventDefault(),ue())},disabled:m,"aria-label":`Repository URL or path`,"data-testid":`repo-input`}),J.jsx(i3,{onClick:ue,disabled:m||!o,"aria-label":`Load configuration from repository`,"data-testid":`repo-load-button`,children:f?J.jsx(a4,{}):J.jsx(`span`,{className:`material-symbols-outlined`,style:{display:`block`},children:`cloud_download`})})]})})]})]}),P.length>0&&J.jsxs(J.Fragment,{children:[J.jsx(`h2`,{style:{textAlign:`center`,marginBottom:`2rem`,fontSize:Q.fontSizes.h2},children:`Pick up where you left`}),J.jsx(o3,{style:{marginBottom:`3rem`},children:P.map(e=>J.jsxs(s3,{onClick:()=>{se(e.id).catch(tt)},"aria-label":`Load ${e.name} configuration`,"data-testid":`saved-config-${e.name.toLowerCase().replace(/\s+/g,`-`)}`,children:[e.previewSvg?J.jsx(u3,{dangerouslySetInnerHTML:{__html:e.previewSvg}}):J.jsx(d3,{children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`keyboard_off`})}),J.jsx(l3,{children:e.name})]},e.id))})]}),t.length>0&&J.jsxs(J.Fragment,{children:[J.jsx(`h2`,{style:{textAlign:`center`,marginBottom:`2rem`,fontSize:Q.fontSizes.h2},children:`Or start from an example`}),J.jsx(o3,{children:t.map(e=>J.jsxs(s3,{onClick:()=>{oe(e.value).catch(tt)},"aria-label":`Load ${e.label} example`,"data-testid":`example-${e.label.toLowerCase().replace(/\s+/g,`-`)}`,children:[J.jsx(c3,{src:`/images/previews/${e.label.toLowerCase().replace(/[\s()]/g,`_`)}.svg`,alt:`${e.label} preview`}),J.jsx(l3,{children:e.label})]},e.label))})]})]})]})},h3=({versionInfo:e,"data-testid":t})=>{let[n,r]=A.useState(!1),i=A.useRef(null);return A.useEffect(()=>{if(!n)return;let e=()=>{r(!1)};return window.addEventListener(`click`,e),()=>{window.removeEventListener(`click`,e)}},[n]),A.useEffect(()=>()=>{i.current&&clearTimeout(i.current)},[]),J.jsxs(g3,{onMouseEnter:()=>{i.current&&clearTimeout(i.current),r(!0)},onMouseLeave:()=>{i.current=setTimeout(()=>{r(!1)},250)},"data-testid":t,children:[J.jsx(_3,{onClick:e=>{e.stopPropagation(),r(e=>!e)},"data-testid":t&&`${t}-badge`,"aria-label":`Custom Ergogen version indicator`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`science`})}),n&&J.jsxs(e6,{onMouseEnter:()=>{i.current&&clearTimeout(i.current)},onMouseLeave:()=>{i.current=setTimeout(()=>{r(!1)},250)},onClick:e=>e.stopPropagation(),"data-testid":t&&`${t}-popover`,children:[J.jsx(t6,{children:`Custom Ergogen Version`}),J.jsx(n6,{children:`This website is running a custom version of Ergogen for development and preview purposes.`}),J.jsxs(r6,{href:e.url,target:`_blank`,rel:`noopener noreferrer`,"data-testid":t&&`${t}-link`,children:[J.jsx(`span`,{children:e.label}),J.jsx(`span`,{className:`material-symbols-outlined open-icon`,children:`open_in_new`})]})]})]})},g3=u.span`
  position: relative;
  display: inline-flex;
  align-items: center;
  transform: translateY(-5px);
`,_3=u.span`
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
`,e6=u.div`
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
`,t6=u.div`
  font-size: 12px;
  font-weight: ${Q.fontWeights.semiBold};
  color: ${Q.colors.white};
`,n6=u.div`
  font-size: 11px;
  color: ${Q.colors.textDark};
  line-height: 1.4;
`,r6=u.a`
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
`,i6=p`
  0%   { box-shadow: 0 0 0 0   ${Q.colors.accent}99; }
  70%  { box-shadow: 0 0 0 6px ${Q.colors.accent}00; }
  100% { box-shadow: 0 0 0 0   ${Q.colors.accent}00; }
`,a6=p`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,o6=u.button`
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
  animation: ${i6} ${e=>e.$isUpdating?`0.6s`:`2s`}
    ease-out infinite;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease;

  .material-symbols-outlined {
    font-size: 14px !important;
    ${e=>e.$isUpdating&&i`
        animation: ${a6} 1s linear infinite;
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
`,s6=({onClick:e,"data-testid":t})=>{let[n,r]=A.useState(!1);return J.jsxs(o6,{onClick:()=>{r(!0),e()},disabled:n,$isUpdating:n,"aria-label":n?`Updating version...`:`Update available — click to reload and apply`,"data-testid":t??`update-chip`,children:[J.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:n?`sync`:`update`}),n?`Updating version...`:`Update Available`]})},c6=u.header`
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
`,l6=u.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-direction: row;
  flex-grow: 1;
  min-width: 0;
  width: 100%;
`,u6=u.div`
  display: flex;
  align-items: center;
  gap: 10px;
`,d6=u.div`
  display: flex;
  align-items: center;
  gap: 6px;
`,f6=u.div`
  font-size: ${Q.fontSizes.base};
  font-weight: ${Q.fontWeights.semiBold};
  color: ${Q.colors.white};
  display: flex;
  align-items: center;
  @media (max-width: 639px) {
    display: none;
  }
`,p6=u.button`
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
`,m6=u(p6)`
  flex-shrink: 0;
`,h6=u(p6)`
  background-color: ${Q.colors.accent};
  border-color: ${Q.colors.accent};

  &:hover {
    background-color: ${Q.colors.accentDark};
    border-color: ${Q.colors.accentDarker};
  }

  @media (max-width: 375px) {
    display: none;
  }
`,g6=u.span`
  @media (max-width: 510px) {
    display: none;
  }
`,_6=u(p6)`
  @media (max-width: 475px) {
    display: none;
  }
`,eb=u(t)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,tb=u.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,nb=({onUpdate:e})=>{let t=af(),n=so(e=>e.showSettings),r=so(e=>e.showSideNav),i=a(),o=d(),{activeConfigId:s,activeConfigName:c,configs:l,isPreview:u,renameConfig:f,duplicateConfig:p,deleteConfig:m,savePreviewConfig:h}=t||{},[g,_]=A.useState(!1),[v,y]=A.useState(!1),[b,x]=A.useState(``),S=()=>{c&&s&&(x(c),y(!0))},C=e=>{e&&e.stopPropagation(),f&&s&&b.trim()&&!f(s,b.trim())||y(!1)},w=e=>{e&&e.stopPropagation(),y(!1)},T=e=>{e.key===`Enter`?C():e.key===`Escape`&&y(!1)},E=e=>{e.stopPropagation(),p&&s&&p(s)},D=e=>{e.stopPropagation(),s&&c&&m&&window.confirm(`Are you sure you want to delete "${c}"?`)&&(m(s),l&&l.length<=1||s)&&i(`/new`)},O=()=>{oo({showSettings:!n})},k=()=>{oo({showSettings:!1}),t?.selectConfig(null),i(`/new`)},j=gl(t),ee=()=>{t?.results&&j&&!t?.isGenerating&&!t?.isJscadConverting&&(R(`archive_single_downloaded`,{has_injections:!!t.injectionInput?.length,injections_count:t.injectionInput?.length||0,stored_configs_count:t.configs?.length||0,source:`header`}),ly(t.results,j,t.injectionInput,t.debug,t.stlPreview).catch(B(t.setError,`Failed to create the archive`)))},te=()=>{t&&j&&(R(`share_button_clicked`,{has_injections:!!t.injectionInput?.length,injections_count:t.injectionInput?.length||0,source:`header`}),_(!0))},ne=()=>{oo({showSideNav:!r})},M=A.useMemo(()=>it(`github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935`),[]);return J.jsxs(J.Fragment,{children:[g&&J.jsx(m1,{config:j,injections:t?.injectionInput||[],onClose:()=>_(!1),"data-testid":`share-dialog`}),J.jsxs(c6,{children:[J.jsxs(l6,{children:[J.jsx(m6,{onClick:ne,"aria-label":r?`Hide navigation panel`:`Show navigation panel`,"data-testid":`side-nav-toggle-button`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`side_navigation`})}),J.jsxs(d6,{children:[J.jsx(eb,{to:`/`,"aria-label":`Go to home page`,"data-testid":`logo-button`,children:J.jsx(tb,{src:`/ergogen.png`,alt:`Ergogen logo`})}),J.jsxs(f6,{children:[`Ergogen`,M.isCustom&&J.jsx(h3,{versionInfo:M,"data-testid":`header-dev-chip`})]})]}),c&&J.jsxs(J.Fragment,{children:[J.jsx(sb,{children:`/`}),J.jsxs(rb,{"data-testid":`header-active-config-name`,$isEditing:v,onClick:!v&&!u?S:void 0,children:[u&&J.jsx(ub,{"data-testid":`header-shared-icon`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`link`})}),v?J.jsxs(J.Fragment,{children:[J.jsx(lb,{type:`text`,value:b,onChange:e=>x(e.target.value),onBlur:C,onKeyDown:T,autoFocus:!0,"data-testid":`header-config-name-input`,"aria-label":`Edit configuration name`}),J.jsxs(ib,{className:`header-actions-always-visible`,children:[J.jsx(ab,{onMouseDown:e=>{e.preventDefault()},onClick:C,"aria-label":`Confirm rename`,"data-testid":`header-confirm-rename-btn`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`check`})}),J.jsx(ab,{onMouseDown:e=>{e.preventDefault()},onClick:w,"aria-label":`Cancel rename`,"data-testid":`header-cancel-rename-btn`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})})]})]}):u?J.jsxs(J.Fragment,{children:[J.jsx(cb,{"data-testid":`header-config-name-text`,children:c}),J.jsx(ib,{className:`header-actions-always-visible`,children:J.jsx(ab,{onClick:e=>{e.stopPropagation(),h?.()},"aria-label":`Save preview configuration`,"data-testid":`header-save-preview-btn`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`save`})})})]}):J.jsxs(J.Fragment,{children:[J.jsx(cb,{title:`Click to rename`,"data-testid":`header-config-name-text`,children:c}),J.jsxs(ib,{className:`header-actions-hover`,children:[J.jsx(ab,{onClick:S,"aria-label":`Rename configuration`,"data-testid":`header-rename-btn`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`edit`})}),J.jsx(ob,{onClick:E,"aria-label":`Duplicate configuration`,"data-testid":`header-duplicate-btn`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`content_copy`})}),J.jsx(ob,{onClick:D,"aria-label":`Delete configuration`,"data-testid":`header-delete-btn`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`delete`})})]})]})]})]})]}),J.jsxs(u6,{children:[e&&J.jsx(s6,{onClick:e,"data-testid":`header-update-chip`}),o.pathname===`/`&&J.jsxs(J.Fragment,{children:[J.jsxs(h6,{onClick:k,"aria-label":`Start new configuration`,"data-testid":`new-config-button`,children:[J.jsx(`span`,{className:`material-symbols-outlined`,children:`add_2`}),J.jsx(g6,{children:`New`})]}),J.jsx(_6,{onClick:ee,disabled:t?.isGenerating||t?.isJscadConverting,"aria-label":`Download archive of all generated files`,"data-testid":`header-download-outputs-button`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`archive`})}),J.jsx(_6,{onClick:te,disabled:!t?.configInput,"aria-label":`Share configuration`,"data-testid":`header-share-button`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`share`})})]}),o.pathname!==`/new`&&J.jsx(p6,{onClick:O,"aria-label":n?`Hide settings panel`:`Show settings panel`,"data-testid":`settings-button`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:n?`keyboard_alt`:`settings`})})]})]})]})},rb=u.div`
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
`,ib=u.div`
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
`,ab=u.button`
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
`,ob=u(ab)`
  @media (max-width: 767px) {
    display: none;
  }
`,sb=u.span`
  color: ${Q.colors.textDark};
  font-size: ${Q.fontSizes.sm};
  font-weight: ${Q.fontWeights.semiBold};
  user-select: none;
  @media (max-width: 639px) {
    display: none;
  }
`,cb=u.span`
  font-size: ${Q.fontSizes.bodySmall};
  font-weight: ${Q.fontWeights.semiBold};
  color: ${Q.colors.text};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  user-select: none;
`,lb=u.input`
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
`,ub=u.div`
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
`,db=p`
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(400%);
  }
`,fb=u.div`
  position: fixed;
  top: 45px;
  left: 0;
  right: 0;
  width: 100%;
  height: 3px;
  background-color: transparent;
  overflow: hidden;
  z-index: 1000;
`,pb=u.div`
  height: 100%;
  width: 25%;
  background-color: ${Q.colors.accent};
  animation: ${db} 1.5s ease-in-out infinite;
`,mb=({visible:e,"data-testid":t})=>e?J.jsx(fb,{role:`progressbar`,"aria-label":`Loading`,"data-testid":t,children:J.jsx(pb,{})}):null,hb={info:{background:Q.colors.info,text:Q.colors.infoDark},warning:{background:Q.colors.warning,text:Q.colors.warningDark},error:{background:Q.colors.error,text:Q.colors.errorDark},success:{background:Q.colors.success,text:Q.colors.successDark}},gb=u.span.attrs({className:`material-symbols-outlined`})`
  font-size: ${Q.fontSizes.iconLarge};
  margin-right: 1rem;
`,_b=u.div`
  display: flex;
  align-items: center;
  min-width: 0;
`,e8=u.p`
  margin: 0;
  overflow-wrap: anywhere;

  /* A long message scrolls inside its banner, so the close button of every
     banner stays in view on a phone. */
  @media (max-width: 639px) {
    max-height: 8rem;
    overflow-y: auto;
  }
`,t8=u(e8)`
  white-space: pre-line;
`,n8=u.div`
  flex-shrink: 0;
  padding: 1rem 1.5rem;
  border-radius: 4px;
  display: flex;
  align-items: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  color: ${({$type:e})=>hb[e].text};
  background-color: ${({$type:e})=>hb[e].background};
  border: 1px solid ${({$type:e})=>hb[e].text};

  .material-symbols-outlined {
    color: ${({$type:e})=>hb[e].text};
  }
`,r8=u.div`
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
`,i8=u.button`
  background: none;
  border: none;
  color: inherit;
  font-size: ${Q.fontSizes.h3};
  cursor: pointer;
  padding: 0;
  line-height: 1;
  margin-left: auto;
  padding-left: 1rem;
`,a8=[{source:`info`,icon:`info`,closeLabel:`Close info message`,testId:`info-banner`,closeTestId:`close-info-banner`},{source:`deprecationWarning`,icon:`warning`,closeLabel:`Close warning message`,testId:`warning-banner`,closeTestId:`close-warning-banner`},{source:`skippedWarning`,icon:`warning`,closeLabel:`Close feature warning message`,testId:`skipped-injections-banner`,closeTestId:`close-skipped-banner`},{source:`routingWarning`,icon:`warning`,closeLabel:`Close autorouting message`,role:`status`,Text:t8},{source:`error`,icon:`error`,closeLabel:`Close error message`,testId:`error-banner`,closeTestId:`close-error-banner`}],o8=()=>{let e=no();return J.jsx(r8,{"data-testid":`banners-container`,children:a8.map(({source:t,icon:n,closeLabel:r,testId:i,closeTestId:a,role:o,Text:s=e8})=>{let c=e.find(e=>e.source===t);return c?J.jsxs(n8,{$type:c.severity,role:o,"data-testid":i,children:[J.jsxs(_b,{children:[J.jsx(gb,{children:n}),J.jsx(s,{children:pa(e,t)})]}),J.jsx(i8,{type:`button`,onClick:()=>q(t),"aria-label":r,"data-testid":a,children:`×`})]},t):null})})},s8=()=>J.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`16`,height:`16`,fill:`currentColor`,className:`bi bi-discord`,viewBox:`0 0 16 16`,children:J.jsx(`path`,{d:`M13.545 2.907a13.2 13.2 0 0 0-3.257-1.011.05.05 0 0 0-.052.025c-.141.25-.297.577-.406.833a12.2 12.2 0 0 0-3.658 0 8 8 0 0 0-.412-.833.05.05 0 0 0-.052-.025c-1.125.194-2.22.534-3.257 1.011a.04.04 0 0 0-.021.018C.356 6.024-.213 9.047.066 12.032q.003.022.021.037a13.3 13.3 0 0 0 3.995 2.02.05.05 0 0 0 .056-.019q.463-.63.818-1.329a.05.05 0 0 0-.01-.059l-.018-.011a9 9 0 0 1-1.248-.595.05.05 0 0 1-.02-.066l.015-.019q.127-.095.248-.195a.05.05 0 0 1 .051-.007c2.619 1.196 5.454 1.196 8.041 0a.05.05 0 0 1 .053.007q.121.1.248.195a.05.05 0 0 1-.004.085 8 8 0 0 1-1.249.594.05.05 0 0 0-.03.03.05.05 0 0 0 .003.041c.24.465.515.909.817 1.329a.05.05 0 0 0 .056.019 13.2 13.2 0 0 0 4.001-2.02.05.05 0 0 0 .021-.037c.334-3.451-.559-6.449-2.366-9.106a.03.03 0 0 0-.02-.019m-8.198 7.307c-.789 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.45.73 1.438 1.613 0 .888-.637 1.612-1.438 1.612m5.316 0c-.788 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.451.73 1.438 1.613 0 .888-.631 1.612-1.438 1.612`})}),c8=({label:e,version:t,url:n,isCustom:r=!1,"data-testid":i,devBadgeTestId:a})=>J.jsxs(l8,{onClick:()=>{window.open(n,`_blank`,`noopener,noreferrer`)},$hasDevBadge:r,"aria-label":`View ${e===`Ergogen`?`Ergogen`:`Ergogen ${e}`} ${t} on GitHub`,"data-testid":i,children:[J.jsx(n4,{}),J.jsxs(u8,{children:[J.jsx(d8,{children:e}),J.jsx(f8,{$isCustom:r,children:t})]}),r&&J.jsx(p8,{"data-testid":a,children:J.jsx(m8,{children:`DEV`})})]}),l8=u.button`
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
`,u8=u.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  line-height: 1.1;
  min-width: 0;
`,d8=u.span`
  font-size: 10px;
  font-weight: ${Q.fontWeights.bold};
  color: ${Q.colors.white};
  white-space: nowrap;
`,f8=u.span`
  font-size: 8px;
  color: ${e=>e.$isCustom?Q.colors.accent:Q.colors.textDark};
  white-space: nowrap;
`,p8=u.div`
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
`,m8=u.span`
  font-size: 8px;
  font-weight: ${Q.fontWeights.bold};
  color: ${Q.colors.accent};
  transform: rotate(-90deg);
  white-space: nowrap;
  line-height: 1;
`,h8=({isOpen:e,onClose:t,"data-testid":n})=>{let r=A.useRef(e),[i,o]=A.useState(e),[s,c]=A.useState(360),l=A.useRef(!1),u=A.useRef(0),d=A.useRef(360),f=af(),p=a(),{configs:m,activeConfigId:h,isPreview:g,selectConfig:_,renameConfig:v,duplicateConfig:y,deleteConfig:b}=f||{},[x,S]=A.useState(``),[C,w]=A.useState(null),[T,E]=A.useState(``),D=A.useMemo(()=>{if(!m)return[];let e=m;if(x.trim()){let t=x.toLowerCase().split(/\s+/).filter(Boolean);t.length>0&&(e=m.filter(e=>{let n=e.name.toLowerCase();return t.some(e=>n.includes(e))}))}return[...e].sort((e,t)=>{let n=e.updatedAt?new Date(e.updatedAt).getTime():0,r=t.updatedAt?new Date(t.updatedAt).getTime():0;if(n!==r)return r-n;let i=e.createdAt?new Date(e.createdAt).getTime():0,a=t.createdAt?new Date(t.createdAt).getTime():0;return i===a?e.name.localeCompare(t.name):a-i})},[m,x]),O=()=>{_&&_(null),p(`/new`),t()},k=()=>{R(`bulk_download_dialog_opened`,{stored_configs_count:m?.length||0}),oo({isBulkDownloadOpen:!0}),t()},j=e=>{_&&(_(e),p(`/`),t())},ee=(e,t)=>{w(e),E(t)},te=e=>{v&&T.trim()&&!v(e,T.trim())||w(null)},ne=e=>{y&&y(e)},M=(e,n)=>{if(window.confirm(`Are you sure you want to delete "${n}"?`)&&b){b(e);let n=h===e,r=m&&m.length<=1;!g&&(n||r)&&(p(`/new`),t())}};A.useEffect(()=>{let t=r.current;e&&!t?o(!0):!e&&t&&o(!1),e||(w(null),l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)),r.current=e},[e]),A.useEffect(()=>{if(!x.trim())return;let e=setTimeout(()=>{R(`search_performed`,{query_length:x.trim().length})},1e3);return()=>clearTimeout(e)},[x]),A.useEffect(()=>{let e=e=>{if(!l.current)return;let t=e.clientX-u.current,n=d.current+t,r=Math.min(600,window.innerWidth*.9);c(Math.max(360,Math.min(n,r)))},t=()=>{l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)},n=e=>{if(!l.current)return;e.preventDefault();let t=e.touches[0];if(!t)return;let n=t.clientX-u.current,r=d.current+n,i=Math.min(600,window.innerWidth*.9);c(Math.max(360,Math.min(r,i)))},r=()=>{l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)};return window.addEventListener(`mousemove`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`touchmove`,n,{passive:!1}),window.addEventListener(`touchend`,r),window.addEventListener(`touchcancel`,r),()=>{window.removeEventListener(`mousemove`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`touchmove`,n),window.removeEventListener(`touchend`,r),window.removeEventListener(`touchcancel`,r),l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)}},[]);let re=e=>{e.preventDefault(),e.stopPropagation();let t=`touches`in e?e.touches[0]:e;t&&(l.current=!0,d.current=s,u.current=t.clientX,document.body.style.cursor=`col-resize`,document.body.style.userSelect=`none`)};A.useEffect(()=>{if(!e)return;let n=e=>{e.key===`Escape`&&t()};return window.addEventListener(`keydown`,n),()=>{window.removeEventListener(`keydown`,n)}},[e,t]);let N=A.useMemo(()=>it(`github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935`),[]);return A.useEffect(()=>(e?document.body.style.overflow=`hidden`:document.body.style.overflow=``,()=>{document.body.style.overflow=``}),[e]),J.jsxs(J.Fragment,{children:[J.jsx(g8,{"data-testid":n,onClick:t,$isOpen:e,$isOpening:i}),J.jsxs(_8,{"data-testid":n&&`${n}-panel`,$isOpen:e,$isOpening:i,$width:s,onClick:e=>e.stopPropagation(),children:[J.jsx(l5,{onMouseDown:re,onTouchStart:re,"data-testid":n&&`${n}-resize-handle`}),J.jsxs(ex,{children:[J.jsxs(tx,{children:[J.jsx(nx,{to:`/`,onClick:t,"aria-label":`Go to home page`,"data-testid":`side-nav-logo-button`,children:J.jsx(rx,{src:`/ergogen.png`,alt:`Ergogen logo`})}),J.jsxs(ix,{onClick:t,children:[`Ergogen`,N.isCustom&&J.jsx(h3,{versionInfo:N,"data-testid":`sidebar-dev-chip`})]})]}),J.jsx(ax,{onClick:t,"data-testid":n&&`${n}-close`,"aria-label":`Close navigation panel`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})})]}),J.jsxs(ox,{children:[J.jsxs(sx,{children:[J.jsxs(cx,{onClick:O,"aria-label":`New`,"data-testid":`side-nav-new-config-button`,children:[J.jsx(`span`,{className:`material-symbols-outlined`,children:`add`}),J.jsx(`span`,{children:`New`})]}),m&&m.length>0&&J.jsxs(lx,{onClick:k,"aria-label":`Download All`,"data-testid":`side-nav-download-all-button`,children:[J.jsx(`span`,{className:`material-symbols-outlined`,children:`download`}),J.jsx(`span`,{children:`Download All`})]})]}),J.jsxs(ux,{children:[J.jsx(`span`,{className:`material-symbols-outlined search-icon`,children:`search`}),J.jsx(dx,{type:`text`,placeholder:`Search configurations...`,value:x,onChange:e=>S(e.target.value),"aria-label":`Search configurations`}),x&&J.jsx(fx,{onClick:()=>S(``),children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})})]}),J.jsxs(px,{children:[J.jsx(`span`,{children:`Saved Configurations`}),J.jsx(mx,{children:D.length})]}),J.jsxs(hx,{children:[D.map(e=>{let t=!g&&e.id===h,n=C===e.id;return J.jsx(gx,{$isActive:t,"data-testid":`config-item-${e.id}`,children:n?J.jsxs(n5,{onSubmit:t=>{t.preventDefault(),te(e.id)},children:[J.jsx(r5,{type:`text`,value:T,onChange:e=>E(e.target.value),autoFocus:!0,"aria-label":`Rename input`}),J.jsx(i5,{type:`submit`,"aria-label":`Save name`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`check`})}),J.jsx(i5,{type:`button`,onClick:()=>w(null),"aria-label":`Cancel rename`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})})]}):J.jsxs(J.Fragment,{children:[J.jsxs(_x,{onClick:()=>j(e.id),$isActive:t,title:e.name,children:[J.jsx(`span`,{className:`material-symbols-outlined`,children:`description`}),J.jsx(`span`,{className:`config-title-text`,children:e.name})]}),J.jsxs(e5,{$isActive:t,children:[J.jsx(t5,{onClick:()=>ee(e.id,e.name),"aria-label":`Rename configuration ${e.name}`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`edit`})}),J.jsx(t5,{onClick:()=>ne(e.id),"aria-label":`Duplicate configuration ${e.name}`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`content_copy`})}),J.jsx(t5,{onClick:()=>M(e.id,e.name),"aria-label":`Delete configuration ${e.name}`,children:J.jsx(`span`,{className:`material-symbols-outlined`,children:`delete`})})]})]})},e.id)}),D.length===0&&J.jsx(a5,{children:`No configurations found`})]})]}),J.jsx(o5,{children:J.jsxs(s5,{children:[J.jsxs(c5,{onClick:()=>{window.open(`https://docs.ergogen.xyz/`,`_blank`,`noopener,noreferrer`)},"aria-label":`Open documentation`,"data-testid":`side-nav-docs-button`,children:[J.jsx(`span`,{className:`material-symbols-outlined`,children:`description`}),J.jsx(`span`,{children:`Docs`})]}),J.jsx(c5,{onClick:()=>{window.open(`https://discord.ergogen.xyz`,`_blank`,`noopener,noreferrer`)},"aria-label":`Join the Discord community`,"data-testid":`side-nav-discord-button`,children:J.jsx(s8,{})}),J.jsx(c8,{label:`Web UI`,version:rt,url:`https://github.com/ceoloide/ergogen-gui`,"data-testid":`side-nav-gui-version-button`}),J.jsx(c8,{label:`Ergogen`,version:N.displayText,url:N.url,isCustom:N.isCustom,"data-testid":`side-nav-ergogen-version-button`,devBadgeTestId:`side-nav-ergogen-dev-badge`})]})})]})]})},g8=u.div`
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
`,_8=u.div`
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
`,ex=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1rem;
  height: 3em;
  flex-shrink: 0;
  position: relative;
  z-index: 10;
`,tx=u.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1;
  min-width: 0;
`,nx=u(t)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,rx=u.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,ix=u.div`
  font-size: ${Q.fontSizes.base};
  font-weight: ${Q.fontWeights.semiBold};
  color: ${Q.colors.white};
  cursor: pointer;
  display: flex;
  align-items: center;
`,ax=u.button`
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
`,ox=u.div`
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
`,sx=u.div`
  display: flex;
  gap: 10px;
  margin-bottom: 1rem;
  flex-shrink: 0;
`,cx=u.button`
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
`,lx=u.button`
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
`,ux=u.div`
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
`,dx=u.input`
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
`,fx=u.button`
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
`,px=u.div`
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
`,mx=u.span`
  background-color: ${Q.colors.border};
  color: ${Q.colors.white};
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 10px;
  font-weight: ${Q.fontWeights.semiBold};
`,hx=u.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow-y: auto;
  flex: 1;
`,gx=u.div`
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
`,_x=u.button`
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
`,e5=u.div.attrs({className:`item-actions-hover`})`
  display: flex;
  gap: 4px;
  opacity: ${e=>+!!e.$isActive};
  transition: opacity 0.15s ease-in-out;

  @media (max-width: 1023px) {
    opacity: 1;
  }
`,t5=u.button`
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
`,n5=u.form`
  display: flex;
  align-items: center;
  gap: 4px;
  width: 100%;
  height: 100%;
`,r5=u.input`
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
`,i5=u.button`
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
`,a5=u.div`
  text-align: center;
  color: ${Q.colors.textDark};
  font-size: ${Q.fontSizes.bodySmall};
  margin-top: 2rem;
  font-style: italic;
`,o5=u.div`
  padding: 8px 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
`,s5=u.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  width: 100%;
`,c5=u.button`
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
`,l5=u.div`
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
`,u5=3e4,d5=e=>{try{let t=JSON.parse(e);if(t&&typeof t==`object`)return t}catch{try{let t=O.load(e);if(t&&typeof t==`object`)return t}catch{return e}}return e},f5=async(e,t,n)=>{n.addEventListener(`abort`,e.dispose,{once:!0});try{return await e.request(t,{timeoutMs:u5}).response}finally{n.removeEventListener(`abort`,e.dispose),e.dispose()}},p5=async(e,t,n,r,i)=>{if(r())throw Error(`Aborted`);let a=te(),o;if(!a)throw new N(`GENERATION_WORKER_FAILED`,{cause:`Failed to create Ergogen worker`});try{o=await f5(_o(a,`export-compile-`),{type:`generate`,inputConfig:d5(e),injectionInput:t,options:{debug:n}},i)}catch(e){throw e instanceof ho?e.reason===`cancelled`?Error(`Aborted`):e.reason===`timeout`?new N(`GENERATION_WORKER_TIMEOUT`,{cause:`Compilation timed out`}):new N(`GENERATION_WORKER_FAILED`,{cause:e.message}):e}if(o.type===`error`)throw new N(o.code,{cause:o.error});return o.results},m5=(e,t)=>z(t,!1,`bulk_download`,e),h5=async(e,t,n)=>{if(t()||!e.cases||Object.keys(e.cases).length===0)return e;let r=ne();if(!r)return m5(`STL_WORKER_FAILED`,`Failed to create JSCAD worker`),e;try{let t=await f5(es(r),{type:`batch_jscad_to_stl`,results:e},n);if(t.type===`success`)return t.results??e;m5(`STL_CONVERSION_FAILED`,t.error??`Conversion failed`)}catch(e){if(!(e instanceof ho))throw e;e.reason===`timeout`?m5(`STL_CONVERSION_FAILED`,`Conversion timed out`):e.reason===`crashed`&&m5(`STL_WORKER_FAILED`,e.message)}return e},g5=async(e,t,n,r,i)=>{let a=dl(n),o={...t},s=[];for(let[t,n]of Object.entries(e)){if(i())break;let c=Object.values(o).find(e=>e.sourceName===t);if(c&&tc(c,e,a)===`fresh`||!fs(t,o,n))continue;let l=ms(t,Object.keys(e),o,{});try{let e=await r(n);if(e.pcb===n)continue;o[l]={sourceName:t,routedName:l,pcb:e.pcb,dsn:e.dsn,ses:e.ses,sourcePcb:n,settingsKey:a,status:e.status,unrouted:e.unrouted,stoppedBy:e.stoppedBy,durationMs:e.durationMs}}catch(e){if(i())break;if(e instanceof ts&&e.reason===`no_nets`)continue;let t=e instanceof Error?e.message:String(e);z(t,!1,`bulk_download`,ns(e)),s.push({routedName:l,message:t})}}return{entries:o,failures:s}},_5=async(e,t,n,r,i,a,o,s={})=>{let c=new pr.default,l=new Set,u=()=>o()||s.signal?.aborted===!0;if(i){for(let[t,n]of e.entries()){if(u())return;a(t,e.length,n.name);let r=ay(l,n.name);c.file(`${r}.yaml`,n.config)}if(t&&t.length>0){if(u())return;oy(c,t)}return u()?void 0:(a(e.length,e.length,`Creating ZIP...`),await cy(c,`ergogen-config-all`),{succeededCount:e.length,failedCount:0})}let d=pl(t),f=e.map(e=>({configRecord:e,folderName:ay(l,e.name)})),p=new AbortController,m=()=>p.abort();s.signal?.addEventListener(`abort`,m,{once:!0});let h=ll(s.settings),g,_=Promise.resolve(),v=e=>{let t=_.then(()=>{if(u())throw Error(`Aborted`);return(g??=ss()).routePcb(e,{settings:h,signal:p.signal})});return _=t.catch(()=>void 0),t},y=new Set,b=0,x=0,S=0,C=Math.min(4,navigator.hardwareConcurrency||2),w=async({configRecord:i,folderName:o})=>{if(u())return;y.add(i.name),a(b,e.length,Array.from(y).join(`, `));let l=c.folder(o);if(!l)y.delete(i.name),b++,a(b,e.length,Array.from(y).join(`, `));else try{let e=await p5(i.config,d,n,u,p.signal),a=e;if(r&&e.cases&&Object.keys(e.cases).length>0&&(a=await h5(e,u,p.signal)),u())return;let o=i.id!==void 0&&s.existingRoutedByConfigId?.[i.id]||{},{entries:c,failures:f}=s.autorouteUnrouted?await g5(a.pcbs??{},o,h,v,u):{entries:o,failures:[]};if(u())return;l.file(`config.yaml`,i.config);let m=l.folder(`outputs`);if(m){sy(m,i.config,hs(a,c).results??a,n,r);for(let{routedName:e,message:t}of f)m.folder(`pcbs`)?.file(`${e}.error.txt`,`Autorouting failed: ${t}`)}t&&t.length>0&&oy(l,t),x++}catch(e){if(u())return;S++;let t=ie(e);z(`Failed to compile config ${i.name}: ${t}`,!1,`bulk_download`,e instanceof N?e.code:void 0),l.file(`config.yaml`,i.config),l.file(`error.txt`,`Compilation failed: ${t}`)}finally{y.delete(i.name),b++,u()||a(b,e.length,Array.from(y).join(`, `))}};try{let t=[...f],n=[],r=async()=>{if(u()||t.length===0)return;let e=t.shift();await w(e),await r()};for(let e=0;e<Math.min(C,t.length);e++)n.push(r());return await Promise.all(n),u()?void 0:(a(e.length,e.length,`Creating ZIP...`),await cy(c,`ergogen-export-all`),{succeededCount:x,failedCount:S})}finally{m(),s.signal?.removeEventListener(`abort`,m)}},e7=({isOpen:e,configs:t,injections:n,debug:r=!1,stlPreview:i,onClose:a,autorouting:o=!1,isPreview:s=!1,activeConfigId:c,routedPcbs:l,autoroutingSettings:u,"data-testid":d})=>{let[f,p]=A.useState(new Set),[m,h]=A.useState(!0),[g,_]=A.useState(!1),[v,y]=A.useState(!1),[b,x]=A.useState(0),[S,C]=A.useState(``),w=A.useRef(!1),T=A.useRef(null),E=A.useRef(t);if(E.current=t,A.useEffect(()=>(e&&(p(new Set(E.current.map(e=>e.id))),y(!1),x(0),C(``),w.current=!1),()=>{w.current=!0,T.current?.abort()}),[e]),!e)return null;let D=e=>{p(e?new Set(t.map(e=>e.id)):new Set)},O=(e,t)=>{let n=new Set(f);t?n.add(e):n.delete(e),p(n)},k=async()=>{if(f.size===0)return;y(!0),x(0),C(``),w.current=!1;let e=new AbortController;T.current=e;let d=t.filter(e=>f.has(e.id));R(`bulk_download_started`,{selected_configs_count:f.size,only_configs:m});try{let t=o&&!m&&!s?await _c(d.map(({id:e})=>e)):void 0;if(e.signal.aborted)return;t&&c&&f.has(c)&&l&&(t[c]={...t[c],...l});let a=await _5(d,n,r,i,m,(t,n,r)=>{e.signal.aborted||(x(t),C(r))},()=>w.current,{existingRoutedByConfigId:t,autorouteUnrouted:o&&g,settings:u,signal:e.signal});e.signal.aborted||(a&&a.succeededCount===0&&a.failedCount>0?R(`bulk_download_failed`,{selected_configs_count:f.size,failed_configs_count:a.failedCount,only_configs:m,failure_reason:`all_configs_failed`}):a&&a.failedCount>0?R(`bulk_download_partial`,{selected_configs_count:f.size,failed_configs_count:a.failedCount,only_configs:m}):R(`bulk_download_completed`,{selected_configs_count:f.size,only_configs:m}))}catch(t){e.signal.aborted||(z(t instanceof Error?t:String(t),!1,`bulk_download`,`BULK_DOWNLOAD_FAILED`),R(`bulk_download_failed`,{selected_configs_count:f.size,only_configs:m,failure_reason:`export_threw`,...t instanceof N?{error_code:t.code}:{}}))}finally{e.signal.aborted||a()}},j=()=>{v&&!w.current&&R(`bulk_download_cancelled`,{selected_configs_count:f.size,completed_configs_count:b,only_configs:m}),w.current=!0,T.current?.abort(),a()},ee=f.size>0?b/f.size*100:0;return J.jsx(t7,{"data-testid":d,children:J.jsxs(n7,{"data-testid":d&&`${d}-box`,children:[J.jsx(r7,{children:`Download Configurations`}),v?J.jsxs(J.Fragment,{children:[J.jsxs(n9,{children:[J.jsx(r9,{children:J.jsx(i9,{style:{width:`${ee}%`}})}),J.jsxs(a9,{children:[J.jsx(o9,{children:S?S.includes(`, `)?J.jsxs(`div`,{children:[`Generating:`,J.jsx(c9,{children:S.split(`, `).map(e=>J.jsx(`li`,{children:e},e))})]}):J.jsxs(s9,{children:[`Generating `,S]}):J.jsx(s9,{children:`Preparing...`})}),J.jsxs(l9,{children:[b,` / `,f.size]})]})]}),J.jsx(t9,{children:J.jsx(d9,{onClick:j,size:`medium`,children:`Cancel`})})]}):J.jsxs(J.Fragment,{children:[J.jsx(o7,{children:t.map(e=>{let t=f.has(e.id);return J.jsx(s7,{children:J.jsxs(l7,{htmlFor:`bulk-check-${e.id}`,children:[J.jsx(u7,{id:`bulk-check-${e.id}`,checked:t,onChange:t=>O(e.id,t.target.checked)}),J.jsx(d7,{$checked:t}),J.jsx(c7,{children:e.name})]})},e.id)})}),J.jsxs(i7,{children:[J.jsx(a7,{onClick:()=>D(!0),children:`Select All`}),J.jsx(a7,{onClick:()=>D(!1),children:`Deselect All`})]}),J.jsxs(f7,{children:[J.jsx(p7,{children:`Only download configs`}),J.jsxs(m7,{$checked:m,htmlFor:`only-configs-switch`,children:[J.jsx(h7,{type:`checkbox`,id:`only-configs-switch`,checked:m,onChange:e=>h(e.target.checked)}),J.jsx(g7,{$checked:m}),J.jsx(_7,{$checked:m})]})]}),o&&!m&&J.jsxs(f7,{children:[J.jsx(p7,{id:`autoroute-pcbs-label`,children:`Autoroute PCBs`}),J.jsxs(m7,{$checked:g,htmlFor:`autoroute-pcbs-switch`,children:[J.jsx(h7,{type:`checkbox`,role:`switch`,id:`autoroute-pcbs-switch`,"aria-labelledby":`autoroute-pcbs-label`,checked:g,onChange:e=>_(e.target.checked)}),J.jsx(g7,{$checked:g}),J.jsx(_7,{$checked:g})]})]}),!m&&J.jsxs(e9,{children:[J.jsx(`span`,{className:`material-symbols-outlined`,children:`warning`}),J.jsxs(`span`,{children:[`Warning: Exporting generated outputs for multiple configurations may take a long time depending on the number of selected configurations, their complexity, and CPU speed.`,o&&g&&` Autorouting can take several minutes per board.`]})]}),J.jsxs(t9,{children:[J.jsx(u9,{onClick:j,size:`medium`,children:`Cancel`}),J.jsxs($,{onClick:()=>void k(),disabled:f.size===0,size:`medium`,children:[`Download (`,f.size,`)`]})]})]})]})})},t7=u.div`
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
`,n7=u.div`
  background-color: ${Q.colors.backgroundLight};
  border: 1px solid ${Q.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,r7=u.h2`
  margin: 0 0 1rem 0;
  font-size: ${Q.fontSizes.h3};
  color: ${Q.colors.text};
`,i7=u.div`
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 1.5rem;
`,a7=u.button`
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
`,o7=u.div`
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
`,s7=u.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,c7=u.span`
  color: ${Q.colors.text};
  font-size: 13px;
  user-select: none;
`,l7=u.label`
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  width: 100%;
  padding: 4px 0;
`,u7=u.input.attrs({type:`checkbox`})`
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;
`,d7=u.div`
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

  ${l7}:hover & {
    border-color: ${Q.colors.accent};
  }
`,f7=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  margin-bottom: 1rem;
`,p7=u.span`
  color: ${Q.colors.text};
  font-size: ${Q.fontSizes.base};
  user-select: none;
`,m7=u.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: pointer;
`,h7=u.input`
  opacity: 0;
  width: 0;
  height: 0;
`,g7=u.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?Q.colors.accent:Q.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,_7=u.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?`18px`:`2px`};
  width: 16px;
  height: 16px;
  background-color: ${Q.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,e9=u.div`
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
`,t9=u.div`
  display: flex;
  gap: 0.75rem;
  justify-content: flex-end;
  margin-top: auto;
`,n9=u.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 1.5rem;
`,r9=u.div`
  background-color: ${Q.colors.border};
  height: 8px;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 8px;
  width: 100%;
`,i9=u.div`
  background-color: ${Q.colors.accent};
  height: 100%;
  transition: width 0.15s ease-out;
`,a9=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
`,o9=u.div`
  color: ${Q.colors.text};
  max-width: 80%;
`,s9=u.span`
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,c9=u.ul`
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
`,l9=u.span`
  color: ${Q.colors.textDark};
  font-weight: ${Q.fontWeights.semiBold};
`,u9=u($)`
  background-color: ${Q.colors.backgroundLighter};
  color: ${Q.colors.textDark};

  &:hover {
    background-color: ${Q.colors.buttonHover};
  }
`,d9=u(u9)`
  width: 100%;
`;function f9(e,t,n){e.addEventListener(`statechange`,()=>{e.state===`installed`&&(navigator.serviceWorker.controller?(console.log(`[SW] New content is available. Will be used when all existing tabs are closed or you reload.`),n?.onUpdate?.(t)):(console.log(`[SW] Content is cached for offline use.`),n?.onSuccess?.(t)))})}async function p9(e,t){try{let n=await navigator.serviceWorker.register(e),r=null,i=e=>{e!==null&&e!==r&&(r=e,f9(e,n,t))};n.addEventListener(`updatefound`,()=>i(n.installing)),n.waiting&&navigator.serviceWorker.controller?t?.onUpdate?.(n):i(n.installing)}catch(e){z(e instanceof Error?e:String(e),!1,`service_worker`,`SERVICE_WORKER_FAILED`)}}async function m9(e,t){try{let n=await fetch(e,{headers:{"Service-Worker":`script`}}),r=n.headers.get(`content-type`);n.status===404||r!==null&&r.indexOf(`javascript`)===-1?(await(await navigator.serviceWorker.ready).unregister(),window.location.reload()):await p9(e,t)}catch{console.log(`[SW] No internet connection found. App is running in offline mode.`)}}var h9=({report:e,onAccept:t,onCancel:n,"data-testid":r})=>J.jsx(g9,{"data-testid":r,children:J.jsxs(_9,{"data-testid":r&&`${r}-box`,children:[J.jsx(eS,{children:`Version Compatibility Warning`}),J.jsx(tS,{children:`The shared link was created under a different environment. You may experience compatibility issues.`}),J.jsxs(nS,{children:[e.guiWarning&&J.jsxs(rS,{"data-testid":r&&`${r}-gui-warning`,children:[J.jsxs(iS,{children:[`GUI Version Mismatch`,J.jsx(aS,{"data-testid":`gui-mismatch-badge`,children:`Mismatch`})]}),J.jsxs(oS,{children:[`The shared link was created with a newer version of the GUI (`,J.jsxs(`strong`,{children:[`v`,e.guiWarning.shared]}),`) than your current version (`,J.jsxs(`strong`,{children:[`v`,e.guiWarning.current]}),`). Some interface options or features may not function as expected.`]})]}),e.ergogenWarning&&J.jsxs(rS,{"data-testid":r&&`${r}-ergogen-warning`,children:[J.jsxs(iS,{children:[`Ergogen Version Mismatch`,J.jsx(aS,{"data-testid":`ergogen-mismatch-badge`,children:`Mismatch`})]}),J.jsxs(oS,{children:[`The shared link was created with a newer version of Ergogen (`,J.jsx(`strong`,{children:e.ergogenWarning.shared}),`) than your current version (`,J.jsx(`strong`,{children:e.ergogenWarning.current}),`). Some features or syntax might not be supported.`]})]}),e.customErgogenWarning&&J.jsxs(rS,{"data-testid":r&&`${r}-custom-ergogen-warning`,children:[J.jsxs(iS,{children:[`Custom Ergogen Version Used`,J.jsx(aS,{"data-testid":`custom-version-badge`,children:`Custom`})]}),J.jsxs(oS,{children:[`The shared link was created using a custom version of Ergogen:`,` `,J.jsx(`strong`,{children:e.customErgogenWarning.shared}),`.`,J.jsx(`br`,{}),`You can investigate the repository used here:`,J.jsx(`br`,{}),J.jsx(sS,{href:e.customErgogenWarning.url,target:`_blank`,rel:`noopener noreferrer`,"data-testid":r&&`${r}-custom-repo-link`,children:e.customErgogenWarning.label})]})]})]}),J.jsxs(cS,{children:[J.jsx(uS,{onClick:n,size:`medium`,"data-testid":r&&`${r}-cancel`,"aria-label":`Cancel configuration loading`,children:`Cancel`}),J.jsx(lS,{onClick:t,size:`medium`,"data-testid":r&&`${r}-accept`,"aria-label":`Accept and load configuration`,children:`Accept and Load`})]})]})}),g9=u.div`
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
`,_9=u.div`
  background-color: ${Q.colors.backgroundLight};
  border: 1px solid ${Q.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 550px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,eS=u.h2`
  margin: 0 0 0.5rem 0;
  font-size: ${Q.fontSizes.h3};
  color: ${Q.colors.error};
`,tS=u.p`
  margin: 0 0 1.5rem 0;
  font-size: ${Q.fontSizes.base};
  color: ${Q.colors.textDarker};
  line-height: 1.4;
`,nS=u.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
`,rS=u.div`
  background-color: ${Q.colors.backgroundLighter};
  border-left: 4px solid ${Q.colors.warningDark};
  padding: 1rem;
  border-radius: 4px;
`,iS=u.div`
  font-size: ${Q.fontSizes.base};
  font-weight: ${Q.fontWeights.bold};
  color: ${Q.colors.warningDark};
  margin-bottom: 0.25rem;
`,aS=u.span`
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
`,oS=u.div`
  font-size: ${Q.fontSizes.bodySmall};
  color: ${Q.colors.textDark};
  line-height: 1.5;

  strong {
    color: ${Q.colors.text};
  }
`,sS=u.a`
  display: inline-block;
  margin-top: 0.5rem;
  color: ${Q.colors.accent};
  text-decoration: underline;
  word-break: break-all;

  &:hover {
    color: ${Q.colors.accentSecondary};
  }
`,cS=u.div`
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
`,lS=u($)`
  background-color: ${Q.colors.accent};
  color: ${Q.colors.white};

  &:hover {
    background-color: ${Q.colors.accentDark};
  }
`,uS=u($)`
  background-color: ${Q.colors.backgroundLighter};
  color: ${Q.colors.textDark};

  &:hover {
    background-color: ${Q.colors.buttonHover};
  }
`,dS=null,fS=!1,pS=e=>z(e,!1,`share_link`,`SHARE_LINK_INVALID`),mS=()=>{fS||(dS=u1(),fS=!0,dS&&!dS.success&&pS(dS.message));let e=dS,t=[],n=null,r=e?.success?e.config:null,[i,a]=A.useState(null);return A.useEffect(()=>{a(r)},[r]),e&&(e.success||(n=e.message),window.history.replaceState(null,``,window.location.pathname+window.location.search)),J.jsx(rf,{initialInjectionInput:t,hashError:n,children:J.jsx(hS,{hasInitialSharedConfig:r!==null,pendingSharedConfig:i})})},hS=({hasInitialSharedConfig:e,pendingSharedConfig:t})=>{let n=af(),r=n?.configInput,i=d(),a=function(){let[e,t]=A.useState(null),n=A.useRef(!1),r=new URLSearchParams(window.location.search).has(`force_update`);if(A.useEffect(()=>{(function(e){if(!(`serviceWorker`in navigator)||new URL(`/`,window.location.href).origin!==window.location.origin)return;let t=()=>{let t=`/service-worker.js`;window.location.hostname===`localhost`||window.location.hostname===`[::1]`||window.location.hostname.match(/^127(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}$/)?(m9(t,e),navigator.serviceWorker.ready.then(()=>{console.log(`[SW] This web app is being served cache-first by a service worker. See https://cra.link/PWA for more details.`)})):p9(t,e)};document.readyState===`complete`?t():window.addEventListener(`load`,t,{once:!0})})({onUpdate:e=>{t(e)}})},[]),r)return()=>{console.log(`[SW] Force-update triggered via ?force_update URL parameter.`),window.location.reload()};if(e)return()=>{if(n.current)return;n.current=!0;let t;if(`serviceWorker`in navigator){let e=!1;navigator.serviceWorker.addEventListener(`controllerchange`,()=>{e||(e=!0,t&&clearTimeout(t),window.location.reload())})}let r=e.waiting;r?(r.postMessage({type:`SKIP_WAITING`}),t=setTimeout(()=>{window.location.reload()},1e3)):window.location.reload()}}(),o=function(){let[e,t]=A.useState(null),[n,r]=A.useState(!1),i=A.useRef(!1),[a,o]=A.useState(!1),s=new URLSearchParams(window.location.search).has(`force_install`);return A.useEffect(()=>{{let e=typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(display-mode: standalone)`).matches,t=window.navigator.standalone===!0;o(e||t)}let e=e=>{e.preventDefault(),t(e),console.log(`[PWA] beforeinstallprompt event fired and captured.`)},n=()=>{console.log(`[PWA] appinstalled event fired.`),o(!0),i.current=!1,r(!1)};return window.addEventListener(`beforeinstallprompt`,e),window.addEventListener(`appinstalled`,n),()=>{window.removeEventListener(`beforeinstallprompt`,e),window.removeEventListener(`appinstalled`,n)}},[]),{onInstall:()=>{if(!i.current){if(R(`pwa_install_click`),i.current=!0,r(!0),e){let n=e;Promise.resolve().then(()=>n.prompt()).then(()=>n.userChoice).then(e=>{e.outcome===`accepted`?(console.log(`[PWA] User accepted the install prompt`),R(`pwa_install_accepted`),o(!0)):(console.log(`[PWA] User dismissed the install prompt`),R(`pwa_install_dismissed`))}).catch(()=>{}).finally(()=>{i.current=!1,r(!1),t(null)})}else console.log(`[PWA] Install prompt triggered (deferredPrompt is not available on this device/browser)`),alert(`PWA installation is not supported by this browser or is restricted on this device. If you are on iOS/iPadOS, please open this site in Safari and select "Add to Home Screen" from the Share menu.`),i.current=!1,r(!1)}},isAvailable:!!e||s,isInstalled:a,isInstalling:n}}(),s=A.useRef(0);s.current=n?.configs?.length||0,A.useEffect(()=>{R(`page_view`,{page_path:i.pathname,stored_configs_count:s.current})},[i.pathname]);let u=A.useRef(!1),[f,p]=A.useState(e),{currentConflict:m,processInjectionsWithConflictResolution:h,handleConflictResolution:g,handleConflictCancel:_}=sr({setInjectionInput:e=>n?.setInjectionInput(e),setConfigInput:e=>n?.loadPreview(e),generateNow:async(e,t,r)=>{n&&await n.generateNow(e,t,r)},getCurrentInjections:()=>n?.injectionInput||[],onComplete:async(e,t)=>{let n=ed(t);if(!n.ok)throw n.error.cause},setError:e=>n?.setError(e)}),[v,b]=A.useState(null),x=(e,t)=>{let n=rt,r=at(`github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935`),i=!0,a,o,s;if(e){let t=ot(n),r=ot(e);t&&r&&!st(t,r)&&(i=!1,a={current:n,shared:e})}if(t){if(I(t)&&t!==r){i=!1;let e=it(t);s={shared:t,url:e.url,label:e.label}}let e=ct(r)||lr(),n=ct(t);if(e&&n){let t=ot(e),r=ot(n);t&&r&&!st(t,r)&&(i=!1,o={current:e,shared:n})}}return{isCompatible:i,guiWarning:a,ergogenWarning:o,customErgogenWarning:s}},S=A.useCallback((e,t)=>{n&&(t!==void 0&&t.length>0?h(t,e).catch(e=>{z(e instanceof Error?e:String(e),!1,`share_link`),n.setError(`Failed to process injections: ${e instanceof Error?e.message:`Unknown error`}`)}):(n.loadPreview(e),n.generateNow(e,n.injectionInput,{pointsonly:!1}).catch(B(n.setError,`Failed to generate`))))},[n,h]),C=()=>{v&&(R(`shared_config_accepted`,{has_injections:!!(v.injections&&v.injections.length>0),injections_count:v.injections?.length||0}),S(v.config,v.injections),b(null))},w=()=>{v&&R(`shared_config_declined`,{has_injections:!!(v.injections&&v.injections.length>0),injections_count:v.injections?.length||0}),b(null)};A.useEffect(()=>{if(!n||!t||u.current)return;u.current=!0,p(!1);let e=x(t.guiVersion,t.ergogenVersion);e.isCompatible?S(t.config,t.injections):b({config:t.config,injections:t.injections,report:e})},[n,t,S]),A.useEffect(()=>{if(!n)return;let e=()=>{let e=u1();if(e){if(e.success){let t=e.config,n=x(t.guiVersion,t.ergogenVersion);n.isCompatible?S(t.config,t.injections):b({config:t.config,injections:t.injections,report:n}),window.history.replaceState(null,``,window.location.pathname+window.location.search)}else pS(e.message),n.setError(e.message),window.history.replaceState(null,``,window.location.pathname+window.location.search)}};return window.addEventListener(`hashchange`,e),()=>{window.removeEventListener(`hashchange`,e)}},[n,S]);let T=f||v!==null||m!==null,E=B(n?.setError,`Failed to resolve the library conflict`);return J.jsxs(J.Fragment,{children:[v&&J.jsx(h9,{report:v.report,onAccept:C,onCancel:w,"data-testid":`share-compatibility-dialog`}),m&&J.jsx(hm,{injectionName:m.name,injectionType:m.type,onResolve:(e,t)=>{g(e,t).catch(E)},onCancel:_,"data-testid":`conflict-dialog`}),J.jsx(gS,{}),J.jsx(nb,{onUpdate:a}),J.jsx(mb,{visible:n?.isGenerating??!1,"data-testid":`loading-bar`}),J.jsx(o8,{}),J.jsx(_S,{}),J.jsx(eC,{children:J.jsxs(l,{children:[J.jsx(c,{path:`/`,element:r?J.jsx(d2,{pwaState:o}):T?null:J.jsx(y,{to:{pathname:`/new`,search:i.search},replace:!0})}),J.jsx(c,{path:`/new`,element:J.jsx(m3,{})}),J.jsx(c,{path:`*`,element:J.jsx(y,{to:`/`,replace:!0})})]})}),n?.currentConflict&&J.jsx(hm,{injectionName:n.currentConflict.name,injectionType:n.currentConflict.type,onResolve:(e,t)=>{n.handleConflictResolution(e,t).catch(E)},onCancel:n.handleConflictCancel,"data-testid":`conflict-resolution-dialog`})]})},gS=()=>{let e=af(),t=so(e=>e.isBulkDownloadOpen);return!e||!t?null:J.jsx(e7,{isOpen:!0,configs:e.configs,injections:e.injectionInput,debug:e.debug,stlPreview:e.stlPreview,autorouting:e.autorouting,isPreview:e.isPreview,activeConfigId:e.activeConfigId??void 0,routedPcbs:e.routedPcbs,autoroutingSettings:e.autoroutingSettings,onClose:()=>oo({isBulkDownloadOpen:!1}),"data-testid":`bulk-download-dialog`})},_S=()=>J.jsx(h8,{isOpen:so(e=>e.showSideNav),onClose:()=>oo({showSideNav:!1}),"data-testid":`side-navigation`}),eC=u.div`
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  overflow: auto;
`,tC=!1,nC=e=>{tC||=(e.editor.defineTheme(`ergogen-theme`,{base:`vs-dark`,inherit:!0,rules:[],colors:{"editor.background":Q.colors.backgroundLight}}),!0)};nn();var rC=u.div`
  display: flex;
  flex-direction: column;
  color: ${Q.colors.text};
  height: 100%;
  width: 100%;
  font-family: ${Q.fonts.body};
`,iC=n`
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
`;w.config({paths:{vs:`/monaco/vs`}}),w.init().then(e=>{nC(e);let t=document.getElementById(`root`);j.createRoot(t).render(J.jsx(A.StrictMode,{children:J.jsx(b,{basename:`/`,children:J.jsxs(rC,{children:[J.jsx(iC,{}),J.jsx(mS,{})]})})}))}).catch(e=>{z(e instanceof Error?e:String(e),!0,`unhandled_rejection`)});export{z as n,Q as t};