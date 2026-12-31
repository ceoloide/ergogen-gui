const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/PcbPreview-BKFZGZGQ.js","assets/rolldown-runtime-9C0vUP4u.js","assets/vendor-DxycOb7v.js","assets/StlPreview-F5LraUTg.js","assets/three-Cop7JwGL.js"])))=>i.map(i=>d[i]);
import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{A as t,C as o,D as n,E as i,F as a,I as r,L as s,M as c,N as l,O as u,P as d,S as f,T as p,_ as m,b as h,f as g,g as _,h as v,j as y,k as b,m as x,p as S,v as C,w,x as T,y as E,z as ee}from"./vendor-DxycOb7v.js";import{t as D}from"./js-yaml-CSDpS7SG.js";import{t as te}from"./jszip-CoA1kNXB.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var O=e(ee()),k=e(r()),ne=e(E()),re={info:`info`,deprecationWarning:`warning`,skippedWarning:`warning`,routingWarning:`warning`,error:`error`},ie=[],ae=(e,t)=>e.some(t)?e.filter(e=>!t(e)):e,oe=(e,t,n,{topic:r=``,sticky:i=!1}={})=>{let a=e=>e.source===t&&e.topic===r;if(!n)return ae(e,a);let o=e.find(a);if(o?.message===n&&(o.sticky||!i))return e;let s={source:t,severity:re[t],message:n,topic:r,sticky:i};return o?e.map(e=>e===o?s:e):[...e,s]},A=[`error`,`deprecationWarning`,`skippedWarning`],se=ie,ce=new Set,le=e=>{if(e!==se){se=e;for(let e of ce)e()}},ue=()=>se,de=e=>(ce.add(e),()=>{ce.delete(e)}),j=(e,t,n)=>le(oe(se,e,t,n)),M=e=>j(`error`,e),fe=e=>le(((e,t)=>ae(e,e=>e.source===t))(se,e)),N=(e,t,n)=>{try{return{ok:!0,value:n()}}catch(n){return{ok:!1,error:{kind:e,key:t,cause:n}}}},pe=e=>{if(!e.ok)throw e.error.cause;return e.value},me=e=>N(`read`,e,()=>localStorage.getItem(e)),he=(e,t)=>N(`write`,e,()=>localStorage.setItem(e,t)),ge=e=>N(`remove`,e,()=>localStorage.removeItem(e)),_e=(e,t)=>N(`parse`,e,()=>JSON.parse(t)),ve=e=>{let t=me(e);return t.ok?t.value?_e(e,t.value):{ok:!0,value:void 0}:t},ye=(e,t)=>N(`write`,e,()=>localStorage.setItem(e,JSON.stringify(t))),be=`ergogen:config`,xe=`ergogen:multi-config`,Se=`LOCAL_STORAGE_CONFIG`,Ce=`ergogen:deleted-config`,we=`ergogen:settings`,Te=`ergogen:config:`,Ee=`ergogen:consent:sendUsageMetrics`,et=`ergogen:injection`,tt=`Legacy Config`,nt=`Legacy Config (older)`,rt=()=>({version:2,activeConfigId:null,configs:[]}),it=e=>typeof e==`object`&&!!e&&`version`in e&&typeof e.version==`number`,at=(e,t)=>{if(!e)return{container:rt()};let n=_e(xe,e);if(!n.ok)return{container:rt(),readError:n.error};let r=n.value;if(!it(r))return{container:rt()};let i=N(`shape`,xe,()=>(r.configs||[]).map(e=>({...e,createdAt:e.createdAt||t,updatedAt:e.updatedAt||t})));return i.ok?{container:{...r,configs:i.value}}:{container:rt(),readError:i.error}},ot=(e,t)=>{if(t===null)return``;let n=_e(e,t);return n.ok&&typeof n.value==`string`?n.value:t},st=e=>e.trim()===``,ct=(e,t,n)=>{let{container:r,readError:i}=at(e.multiConfig,t),a=ot(Se,e.legacyConfig),o=ot(be,e.singleConfig),s=st(o)?a:o;if(st(s))return{container:r,stored:e,readError:i};let c=r.configs.some(e=>e.name===tt),l=new Set(r.configs.map(e=>e.name)),u=(e,r)=>{let i=e;for(let t=2;l.has(i);t++)i=`${e} ${t}`;return l.add(i),{id:n(),name:i,config:r,createdAt:t,updatedAt:t}},d=[{name:nt,text:a===s?``:a},{name:tt,text:s}].filter(({text:e})=>!st(e)&&!(e=>c&&r.configs.some(t=>t.config===e))(e)).map(({name:e,text:t})=>u(e,t)),f={...e,legacyConfig:null,singleConfig:null},p=d.at(-1);if(!p)return{container:r,stored:f,readError:i};let m={version:2,activeConfigId:c?r.activeConfigId:p.id,configs:[...r.configs,...d]};return{container:m,stored:{...f,multiConfig:JSON.stringify(m)},readError:i}},lt=()=>{let e=me(xe);if(!e.ok)return e;let t=me(Se);if(!t.ok)return t;let n=me(be);return n.ok?{ok:!0,value:{multiConfig:e.value,legacyConfig:t.value,singleConfig:n.value}}:n},ut=(e,t)=>{let n=[[xe,`multiConfig`],[Se,`legacyConfig`],[be,`singleConfig`]];for(let[r,i]of n){let n=t[i];if(n===e[i])continue;let a=n===null?ge(r):he(r,n);if(!a.ok)return a}return{ok:!0,value:void 0}},dt=()=>{let e=ve(xe);return e.ok?{ok:!0,value:it(e.value)?e.value.version:1}:e},ft=({version:e,activeConfigId:t,configs:n})=>ye(xe,{version:e,activeConfigId:t,configs:n}),pt=7776e6,mt=100,ht=e=>typeof e==`object`&&!!e&&`configs`in e&&Array.isArray(e.configs),gt=(e,t)=>{let n=ve(Ce);if(!n.ok)return n;let{version:r=1,configs:i}=ht(n.value)?n.value:{configs:[]};return ye(Ce,{version:r,configs:[...i,{...e,deletedAt:t.toISOString()}]})},_t=(e,t)=>{let n=e.filter(({deletedAt:e})=>t.getTime()-new Date(e).getTime()<=pt);return n.length<=mt?n:n.sort((e,t)=>new Date(e.updatedAt).getTime()-new Date(t.updatedAt).getTime()).slice(-100)},vt=e=>{let t=ve(Ce);if(!t.ok)return t;let n=t.value;if(!ht(n))return{ok:!0,value:void 0};let r=N(`shape`,Ce,()=>_t(n.configs,e));return r.ok?ye(Ce,{version:n.version||1,configs:r.value}):r},yt={GENERATION_WORKER_FAILED:{kind:`app`,message:`The generation worker failed to load or threw an uncaught error.`,fix:`Reload the page. If the error comes back, report it with this console output.`},STL_WORKER_FAILED:{kind:`app`,message:`The STL conversion worker failed to load or threw an uncaught error.`,fix:`Reload the page. If the error comes back, turn off STL Preview in the settings and report the error with this console output.`},STL_CONVERSION_FAILED:{kind:`app`,message:`The STL conversion worker could not convert a case.`,fix:`Check that the case has a closed outline and an extrusion. If it does, report the error with this console output.`},STL_PREVIEW_FAILED:{kind:`app`,message:`The 3D preview of a case failed to render.`,fix:`Check that the browser has WebGL turned on. If the error comes back, turn off STL Preview in the settings and report the error with this console output.`},GENERATION_WORKER_TIMEOUT:{kind:`app`,message:`The generation worker did not finish in time.`,fix:`Generate the configuration alone in the editor. If it finishes there, download fewer configurations at once.`},CONFIG_INVALID:{kind:`config`,message:`Ergogen could not generate the configuration.`,fix:`Correct the configuration as the error under the editor says, then generate again.`},INJECTION_INVALID:{kind:`config`,message:`A custom footprint or template could not be loaded.`,fix:`Correct or delete the custom footprint or template that the error names, then generate again.`},SHARE_LINK_INVALID:{kind:`config`,message:`The app could not read the configuration in a share link.`,fix:`Copy the whole link again, or ask its sender for a new one.`},SHARE_LINK_COPY_FAILED:{kind:`app`,message:`The browser did not let the app copy a share link.`,fix:`Select the link in the dialog and copy it by hand, or allow clipboard access for this site.`},REPOSITORY_LOAD_FAILED:{kind:`config`,message:`The app could not load a configuration from a repository.`,fix:`Check the address of the repository, that it is public, and that it holds an Ergogen configuration, then load it again.`},LOCAL_FILE_LOAD_FAILED:{kind:`config`,message:`The app could not load a configuration from a local file.`,fix:`Choose a YAML or JSON file, or a ZIP or EKB archive that holds a configuration, then load it again.`},AUTOROUTING_BOARD_INVALID:{kind:`config`,message:`The autorouter could not read a PCB or its extra rules.`,fix:`Set the template of the PCB to kicad8, and correct the extra rules in the settings as the message beside the PCB says.`},AUTOROUTING_FAILED:{kind:`app`,message:`The autorouter stopped before it routed a PCB.`,fix:`Reload the page and route the PCB again, with a longer time limit in the settings if it ran out of time. If the error comes back, report it with this console output.`},BULK_DOWNLOAD_FAILED:{kind:`app`,message:`The app could not create the archive of the configurations.`,fix:`Download fewer configurations at once. If the error comes back, report it with this console output.`},CONFIG_STORAGE_FAILED:{kind:`app`,message:`The app could not read or write the configurations in the browser storage.`,fix:`Allow this site to store data, and free space if the storage is full. Do not clear the data of this site, because that deletes the configurations.`},SERVICE_WORKER_FAILED:{kind:`app`,message:`The browser did not register the service worker, so the app does not work offline.`,fix:`Allow this site to store data, then reload the page. Private windows can block service workers.`},UNCLASSIFIED:{kind:`app`,message:`The app caught an error that has no diagnostic code.`,fix:`Report the error with this console output, so that a maintainer can give it a code.`}},bt=class extends Error{code;constructor(e,t){super(yt[e].message,t),this.name=`DiagnosticError`,this.code=e}},xt=e=>e instanceof bt&&e.cause!==void 0?xt(e.cause):e instanceof Error?e.message:String(e),St=`https://github.com/ceoloide/ergogen-gui/blob/main/docs/diagnostics.md`,Ct=`.agents/skills/ergogen-gui-diagnostics/SKILL.md`,wt=(e,t,n)=>{let r=yt[e],i=e.toLowerCase();return[`${e}: ${r.message}`,...n===r.message?[]:[`Error: ${n}`],`Location: ${t}`,`Fix: ${r.fix}`,`Docs: ${St}#${i}`,`Agents: ${Ct}#${i}`].join(`
`)},Tt=`0.23.21`,Et=e=>{let t=`v${C.version}`,n=C.version,r=typeof C.repository==`string`?C.repository:typeof C.repository==`object`&&C.repository!==null&&`url`in C.repository?C.repository.url:`https://github.com/ergogen/ergogen`,i=r.startsWith(`github:`)?r.replace(`github:`,`https://github.com/`):r.replace(/^git\+/,``).replace(/\.git$/,``);if(!e)return{label:t,url:i,displayText:n,isCustom:!1,isHash:!1,isTag:!1};if(e.includes(`@`)){let t=e.split(`@`),n=t[1]||e;return{label:e,url:e.startsWith(`ergogen@`)?`${i}/releases/tag/v${n}`:`https://www.npmjs.com/package/${t[0]}`,displayText:n,isCustom:!0,isHash:!1,isTag:!0}}let a=e.startsWith(`github:`)?e.slice(7):e,[o,s]=a.split(`#`),c=o===`ergogen/ergogen`,l=`https://github.com/${o}`;if(c){if(!s)return{label:`latest`,url:l,displayText:n,isCustom:!1,isHash:!1,isTag:!1};if(/^v\d+\.\d+\.\d+$/.test(s))return{label:s,url:`${l}/releases/tag/${s}`,displayText:s.slice(1),isCustom:!1,isHash:!1,isTag:!0};let e=s.length===40&&/^[0-9a-fA-F]{40}$/.test(s),r=e?t:s;return{label:s,url:e?`${l}/commit/${s}`:`${l}/tree/${s}`,displayText:r,isCustom:!0,isHash:e,isTag:!e}}if(!s)return{label:a,url:l,displayText:n,isCustom:!0,isHash:!1,isTag:!1};let u=s.length===40&&/^[0-9a-fA-F]{40}$/.test(s),d=u?t:s;return{label:a,url:u?`${l}/commit/${s}`:`${l}/tree/${s}`,displayText:d,isCustom:!0,isHash:u,isTag:!u}},en=e=>{if(!e||e===`undefined`||e===`null`)return`github:ergogen/ergogen#v${C.version}`;if(e.includes(`@`)){let t=e.split(`@`),n=t[1]||e,r=t[0];return`github:${r===`ergogen`?`ergogen/ergogen`:r}#v${n}`}let[t,n]=(e.startsWith(`github:`)?e.slice(7):e).split(`#`);return n?`github:${t}#${n}`:`github:${t}#v${C.version}`},tn=e=>{let t=e.replace(/^v/,``).match(/^(\d+)\.(\d+)\.(\d+)/);return t?[Number(t[1]),Number(t[2]),Number(t[3])]:null},nn=(e,t)=>{let[n,r,i]=e,[a,o,s]=t;return n===a?r===o?i>=s:r>o:n>a},rn=e=>e.match(/(?:^|#|@|v)(\d+\.\d+\.\d+)/)?.[1]??null,an=e=>{let[t]=(e.startsWith(`github:`)?e.slice(7):e).split(`#`);return!e.startsWith(`github:`)&&!e.includes(`/`)?!1:t!==`ergogen/ergogen`},on=()=>{if(typeof window>`u`)return!1;let e=window.navigator;return typeof window.matchMedia==`function`&&window.matchMedia(`(display-mode: standalone)`).matches||e.standalone===!0},sn=e=>{if(typeof window>`u`)return!0;if(window.__FORCE_ANALYTICS__===!0||e&&e.startsWith(`G-TEST`))return!1;let t=window.location.hostname;return!!(t===`localhost`||t===`127.0.0.1`||t===`[::1]`||t.endsWith(`.localhost`))},cn=()=>{if(typeof document>`u`||!document.cookie)return;let e=document.cookie.split(`;`);for(let t of e){let e=t.indexOf(`=`),n=(e>-1?t.substring(0,e):t).trim();if(n.startsWith(`_ga`)){document.cookie=`${n}=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`;let e=window.location.hostname.split(`.`);for(;e.length>0;){let t=e.join(`.`);document.cookie=`${n}=; Path=/; Domain=.${t}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,document.cookie=`${n}=; Path=/; Domain=${t}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,e.shift()}}}},ln=()=>{if(typeof indexedDB<`u`)try{indexedDB.deleteDatabase(`workbox-background-sync`)}catch{}},un=()=>{if(typeof window<`u`&&window.location)return`${window.location.origin&&window.location.origin!==`null`?window.location.origin:`${window.location.protocol||`https:`}//${window.location.hostname||`localhost`}`}${window.location.pathname||`/`}`},dn=()=>{if(typeof document>`u`||!document.referrer)return{};let e;try{e=new URL(document.referrer)}catch{return{}}return{page_referrer:e.origin===window.location.origin?`${e.origin}${e.pathname}`:document.referrer}},fn,pn=e=>{let t=ve(e);if(t.ok)return t.value;if(t.error.kind!==`parse`)throw t.error.cause},mn=()=>{if(pn(`ergogen:config:sendUsageMetrics`)===!1)return!0;let e=pn(we);return typeof e==`object`&&!!e&&`sendUsageMetrics`in e&&e.sendUsageMetrics===!1},hn=()=>{if(typeof window>`u`)return!1;if(fn!==void 0)return fn;try{let e=pn(Ee);if(typeof e==`boolean`)return e;if(mn())return!1}catch{return!1}return!on()},gn=e=>{fn=ye(`ergogen:consent:sendUsageMetrics`,e).ok?void 0:e},_n=!1,vn=()=>{if(typeof window>`u`)return;let e=hn(),t=`G-46F2L343EK`,n=sn(t),r=document.getElementById(`gtag-script`);if(r||(_n=!1),e&&!n){delete window[`ga-disable-`+t];let e=window,n={send_page_view:!1,allow_google_signals:!1,allow_ad_personalization_signals:!1},i=()=>e.gtag?.(`set`,{page_location:un(),...dn()});if(r)_n&&=(i(),e.gtag?.(`config`,t,{...n,...dn()}),!1);else{let r=document.createElement(`script`);r.async=!0,r.src=`https://www.googletagmanager.com/gtag/js?id=${t}`,r.id=`gtag-script`,document.head.appendChild(r);let a=e.dataLayer||[];e.dataLayer=a,e.gtag=function(){a.push(arguments)},e.gtag(`js`,new Date),i(),e.gtag(`config`,t,{...n,...dn()}),_n=!1}nr()}else window[`ga-disable-`+t]=!0,r&&(_n=!0),cn(),ln(),rr()},yn=new Set([`yaml`,`yml`,`json`,`zip`,`ekb`]),bn=e=>{let t=e.lastIndexOf(`.`),n=t>=0?e.slice(t+1).toLowerCase():``;return yn.has(n)?n:`other`},xn=new Set([`footprint`,`outline`,`template`]),Sn=e=>xn.has(e)?e:`other`,Cn=100,wn=/^at\s|^[^\s@]*@\S+:\d+:\d+$/,Tn=e=>{if(!e.stack)return;let t=String(e),n=(e.stack.startsWith(t)?e.stack.slice(t.length):e.stack).split(`
`).map(e=>e.trim()).filter(e=>wn.test(e));return n.length>0?n.join(` `).slice(0,Cn):void 0},P=(e,t)=>{if(hn()&&!sn(`G-46F2L343EK`)&&window.gtag){let n={page_location:un(),...dn()};window.gtag(`set`,n),window.gtag(`event`,e,{...n,gui_version:Tt,ergogen_version:en(`github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935`),is_pwa:on(),...t})}},F=(e,t,n,r=`UNCLASSIFIED`)=>{let i=e instanceof bt?e.code:r;console.error(wt(i,n,xt(e))),P(`exception`,{description:`[${n}] ${i}`,fatal:t,error_stack:e instanceof Error?Tn(e):void 0,error_code:i,error_kind:yt[i].kind,error_location:n})},En=!1,er=e=>{F(e.error||e.message,!1,`unhandled_error`)},tr=e=>{F(e.reason||`Unhandled Promise Rejection`,!1,`unhandled_rejection`)},nr=()=>{typeof window<`u`&&(En||=(window.addEventListener(`error`,er),window.addEventListener(`unhandledrejection`,tr),!0))},rr=()=>{typeof window<`u`&&(En&&=(window.removeEventListener(`error`,er),window.removeEventListener(`unhandledrejection`,tr),!1))},ir={isPreview:!1,previewConfig:null},ar={prefix:`Untitled`,pattern:/^Untitled\s+(\d+)$/},or={prefix:`Shared Config`,pattern:/^Shared\s+Config\s+(\d+)$/},sr=(e,{prefix:t,pattern:n})=>{let r=e.map(({name:e})=>Number(n.exec(e)?.[1]??0));return`${t} ${Math.max(0,...r)+1}`},cr=(e,t)=>e.find(e=>e.id===t),lr=(e,t,n)=>e.map(e=>e.id===t?{...e,...n}:e),I=(e,t)=>({state:e,shouldPersist:!1,shouldResetLineage:!1,shouldClearResults:!1,...t&&{rejection:t}}),ur=e=>({...I(e),shouldPersist:!0}),dr=({documentVersion:e},t,n)=>{let r=cr(t,n)?.config??``;return{state:{configs:t,activeConfigId:n,configInput:r,realtimeConfigInput:r,documentVersion:e+1,...ir},shouldPersist:!0,shouldResetLineage:!0,shouldClearResults:!0}},fr=(e,t,n,{now:r,newId:i})=>{let a=i(),o={id:a,name:t,config:n,createdAt:r,updatedAt:r};return{id:a,configs:[...e,o]}},pr=(e,t,n,r)=>{let{id:i,configs:a}=fr(e.configs,t,n,r);return{...dr(e,a,i),createdId:i}},mr=(e,t,n)=>{let{id:r,configs:i}=fr(e.configs,sr(e.configs,e.isPreview?or:ar),t,n);return{...ur({...e,...ir,configs:i,activeConfigId:r,configInput:t,realtimeConfigInput:t}),createdId:r,...e.isPreview&&{isSavedPreview:!0}}},hr=(e,t,n,r)=>{let i=n.trim();if(!i)return I(e,`emptyName`);let a=cr(e.configs,t);if(!a)return I(e,`notFound`);if(a.name===i)return I(e);if(e.configs.some(e=>e.id!==t&&e.name.trim().toLowerCase()===i.toLowerCase()))return I(e,`duplicateName`);let o=lr(e.configs,t,{name:i,updatedAt:r});return ur({...e,configs:o})},gr=(e,t)=>{let n=cr(e.configs,t);if(!n)return I(e,`notFound`);let r=e.configs.filter(e=>e.id!==t),i=e.activeConfigId===t?null:e.activeConfigId;return e.isPreview?{...ur({...e,configs:r,activeConfigId:i}),deletedConfig:n}:e.activeConfigId===t||r.length===0?{...dr(e,r,null),deletedConfig:n}:{...ur({...e,configs:r}),shouldResetLineage:!0,deletedConfig:n}},_r=(e,t,n)=>t===e.configInput?I(e):e.isPreview||e.activeConfigId===null?mr(e,t,n):ur({...e,configs:lr(e.configs,e.activeConfigId,{config:t,updatedAt:n.now}),configInput:t,realtimeConfigInput:t}),vr=({configs:e,activeConfigId:t,isPreview:n})=>n?`Shared Config`:cr(e,t)?.name??``,yr=({configs:e,activeConfigId:t})=>{let n=cr(e,t),r=n?.config??``;return{configs:e,activeConfigId:n?.id??null,configInput:r,realtimeConfigInput:r,documentVersion:0,...ir}},br=(e,t,n)=>{switch(t.type){case`selectConfig`:return t.id===null||cr(e.configs,t.id)?dr(e,e.configs,t.id):I(e,`notFound`);case`createNewConfig`:return pr(e,t.name||sr(e.configs,ar),t.config,n);case`renameConfig`:return hr(e,t.id,t.name,n.now);case`duplicateConfig`:{let r=cr(e.configs,t.id);return r?pr(e,`${r.name} (Copy)`,r.config,n):I(e,`notFound`)}case`deleteConfig`:return gr(e,t.id);case`loadPreview`:return{state:{...e,configInput:t.config,realtimeConfigInput:t.config,documentVersion:e.documentVersion+1,isPreview:!0,previewConfig:t.config},shouldPersist:!1,shouldResetLineage:!0,shouldClearResults:!0};case`savePreviewConfig`:return e.isPreview?mr(e,e.configInput,n):I(e);case`setConfigInput`:return _r(e,t.config,n);case`updateRealtimeConfigInput`:return t.config===e.realtimeConfigInput?I(e):I({...e,realtimeConfigInput:t.config});case`updatePreviewSvg`:{let{id:n,previewSvg:r}=t,i=cr(e.configs,n);if(!i||i.previewSvg===r)return I(e);let a=lr(e.configs,n,{previewSvg:r});return ur({...e,configs:a})}}},xr={ok:!0,value:void 0},Sr=({cause:e})=>F(e instanceof Error?e:String(e),!1,`config_storage`,`CONFIG_STORAGE_FAILED`),Cr=e=>{e.ok||Sr(e.error)},wr=()=>globalThis.crypto?.randomUUID?.()??`xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx`.replace(/[xy]/g,e=>{let t=Math.random()*16|0;return(e===`x`?t:t&3|8).toString(16)}),Tr=()=>{let e=pe(lt()),t=dt(),{container:n,stored:r,readError:i}=ct(e,new Date().toISOString(),wr);return i&&Sr(i),pe(ut(e,r)),{state:yr(n),isFromOlderRelease:!t.ok||t.value===1||!!(e.legacyConfig||e.singleConfig)}},Er,ei=new Set,ti=()=>Er??=Tr(),L=()=>ti().state,ni=e=>(ei.add(e),()=>{ei.delete(e)}),ri=({configs:e,activeConfigId:t})=>ft({version:2,activeConfigId:t,configs:e}),ii=e=>{let t=ti(),n=new Date,r=br(t.state,e,{now:n.toISOString(),newId:wr}),{state:i,shouldPersist:a,deletedConfig:o}=r;if(i===t.state)return{...r,stored:xr};Er={...t,state:i};let s=a?ri(i):xr;o&&s.ok&&Cr(gt(o,n));for(let e of ei)e();return{...r,stored:s}},ai=e=>{ii({type:`updateRealtimeConfigInput`,config:e})},oi=(e,t)=>{let{state:n,shouldPersist:r,rejection:i,stored:a}=ii({type:`renameConfig`,id:e,name:t});return i===`emptyName`?j(`error`,`Configuration name cannot be empty`):i===`duplicateName`&&j(`error`,`A configuration named "${t.trim()}" already exists.`),pe(a),r&&P(`config_renamed`,{stored_configs_count:n.configs.length}),!i},si=()=>{let{state:e,isFromOlderRelease:t}=ti();return t?(pe(ri(e)),e.configs.filter(({previewSvg:e})=>!e)):[]},ci=()=>Cr(vt(new Date)),R=e=>O.useSyncExternalStore(ni,()=>e(L())),li=()=>(R(({configInput:e})=>e),L().realtimeConfigInput),z={trackWidthMm:.15,clearanceMm:.2,viaDiameterMm:.56,viaDrillMm:.3,edgeClearanceMm:.2,holeClearanceMm:.2,minNeckWidthMm:.15,minTrackWidthMm:.1,minClearanceMm:.1,minViaDiameterMm:.25,minViaDrillMm:.15,extraRulesJson:``,maxPasses:200,timeLimitSeconds:300,seed:1},ui=[`trackWidthMm`,`clearanceMm`,`viaDiameterMm`,`viaDrillMm`,`edgeClearanceMm`,`holeClearanceMm`,`minNeckWidthMm`,`minTrackWidthMm`,`minClearanceMm`,`minViaDiameterMm`,`minViaDrillMm`],di={maxPasses:{min:1,max:2e3},timeLimitSeconds:{min:10,max:1800},seed:{min:0,max:2**53-1}},fi=e=>Math.round(e*1e3),pi=e=>typeof e==`object`&&!!e&&!Array.isArray(e),mi=(e,t)=>{if(typeof e!=`number`||!Number.isFinite(e))return z[t];let{min:n,max:r}=di[t];return Math.min(r,Math.max(n,Math.round(e)))},hi=e=>{let t=pi(e)?e:{},n=Object.fromEntries(ui.map(e=>[e,((e,t)=>typeof e==`number`&&Number.isFinite(fi(e))&&fi(e)>=1?e:z[t])(t[e],e)]));return fi(n.viaDrillMm)>=fi(n.viaDiameterMm)&&(n.viaDiameterMm=z.viaDiameterMm,n.viaDrillMm=z.viaDrillMm),fi(n.minViaDrillMm)>=fi(n.minViaDiameterMm)&&(n.minViaDiameterMm=z.minViaDiameterMm,n.minViaDrillMm=z.minViaDrillMm),n.minNeckWidthMm=Math.min(n.minNeckWidthMm,n.trackWidthMm),{...n,extraRulesJson:typeof t.extraRulesJson==`string`?t.extraRulesJson:``,maxPasses:mi(t.maxPasses,`maxPasses`),timeLimitSeconds:mi(t.timeLimitSeconds,`timeLimitSeconds`),seed:mi(t.seed,`seed`)}},gi=e=>{if(e.trim()===``)return{};let t;try{t=JSON.parse(e)}catch(e){return{error:`The advanced rules are not valid JSON: ${e instanceof Error?e.message:String(e)}`}}return pi(t)?{rules:t}:{error:`The advanced rules must be a JSON object.`}},_i=e=>JSON.stringify(Object.fromEntries(Object.keys(z).map(t=>[t,e[t]]))),vi=e=>typeof e==`boolean`?e:void 0,yi=(e,t)=>({defaultValue:t,parse:vi,legacyKey:`${Te}${e}`}),bi={debug:yi(`debug`,!1),autoGen:yi(`autoGen`,!0),autoGen3D:yi(`autoGen3D`,!0),kicanvasPreview:yi(`kicanvasPreview`,!0),stlPreview:yi(`stlPreview`,!0),autorouting:yi(`autorouting`,!1),sendUsageMetrics:{read:()=>hn(),write:e=>gn(e),parse:vi,legacyKey:`ergogen:config:sendUsageMetrics`},autoroutingSettings:{defaultValue:z,parse:hi}},xi=Object.keys(bi),Si=(e,t)=>{let n=bi[e];return`read`in n?n.read():n.parse(t)??n.defaultValue},Ci=()=>{let e=ve(we),t=e.ok?(e=>typeof e!=`object`||!e||Array.isArray(e)?void 0:Object.fromEntries(Object.entries(e).filter(([e,t])=>!((e,t)=>xi.some(n=>n===e&&bi[n].parse(t)===void 0))(e,t))))(e.value):void 0;if(t)return t;let n=Object.fromEntries(xi.flatMap(e=>{let{legacyKey:t}=bi[e];if(!t)return[];let n=ve(t);return[[e,Si(e,n.ok?n.value:void 0)]]}));return e.ok&&e.value===void 0&&ye(we,n),n},wi=()=>{let e=Ci();return{stored:e,values:Object.fromEntries(xi.map(t=>[t,Si(t,e[t])]))}},Ti,Ei=new Set,B=e=>(Ti??=wi()).values[e],ea=e=>(Ei.add(e),()=>{Ei.delete(e)}),ta=(e,t)=>{let n=bi[e],r=n.parse(t);if(r===void 0)return;Ti??=wi();let i=`write`in n;i&&n.write(r);let a={...Ti.stored,[e]:r},o=ye(we,a).ok;if(o||i){Ti={stored:o?a:Ti.stored,values:{...Ti.values,[e]:r}};for(let e of Ei)e()}},na=()=>{let e=ve(et);if(!e.ok)return e;let{value:t}=e;return t===void 0||Array.isArray(t)?{ok:!0,value:t}:{ok:!1,error:{kind:`shape`,key:et,cause:TypeError(`The stored injections are not an array.`)}}},ra=e=>ye(et,e),ia={templates:`4.3.0`,outlines:`4.3.0`},aa=()=>C.version,oa=e=>{let[t=``]=e.split(`-`),n=t.replace(/^v/,``).split(`.`);for(;n.length<3;)n.push(`0`);return n.length>3||!n.every(e=>/^\d+$/.test(e))?null:[Number(n[0]),Number(n[1]),Number(n[2])]},sa=(e,t)=>{let n=oa(e),r=oa(t);if(!n||!r)return!1;let[i,a,o]=n,[s,c,l]=r;return i===s&&(a>c||a===c&&o>=l)},ca=(e,t)=>{let n=tn(t),r=tn(ia[e]);return n!==null&&r!==null&&nn(n,r)},V=e=>{if(typeof window<`u`&&window.location)try{let t=new URLSearchParams(window.location.search).get(`ff_${e}`);if(t===`true`)return!0;if(t===`false`)return!1}catch(e){console.warn(`[FeatureFlags] Failed to check URL query parameters:`,e)}let t={templates:``,outlines:``}[e];return t===`true`||t!==`false`&&ca(e,aa())},la=e=>!e||!Array.isArray(e)?e:e.filter(e=>{if(!Array.isArray(e)||e.length!==3)return!0;let[t]=e;return!(t===`outline`&&!V(`outlines`)||t===`template`&&!V(`templates`))}),ua=e=>{if(!e||!Array.isArray(e))return null;let t=e.some(e=>Array.isArray(e)&&e[0]===`outline`),n=e.some(e=>Array.isArray(e)&&e[0]===`template`),r=t&&!V(`outlines`),i=n&&!V(`templates`);if(r||i){let e=[];return r&&e.push(`outlines`),i&&e.push(`templates`),`Custom ${e.join(` and `)} were skipped because the respective feature flags are disabled in settings.`}return null},da=e=>{if(!e||typeof e!=`object`||!e.pcbs||typeof e.pcbs!=`object`)return null;let t=e.pcbs;for(let e of Object.values(t))if(e&&typeof e==`object`&&(!e.template||e.template===`kicad5`)){let t=e.footprints;if(t&&typeof t==`object`){for(let e of Object.values(t))if(e&&typeof e==`object`&&typeof e.what==`string`&&e.what.startsWith(`ceoloide`))return`KiCad 5 is deprecated. Please add "template: kicad8" to your PCB definitions to avoid errors when opening PCB files with KiCad 8 or newer.`}}return null},H=(e,t)=>n=>{F(n instanceof Error?n:String(n),!1,`unhandled_rejection`),e?.(`${t}: ${xt(n)}`)},U=class extends Error{name=`WorkerRequestError`;reason;constructor(e,t){super(t),this.reason=e}},fa=(e,t,n,r)=>{let i=new Map,a=0,o=!1,s=e=>{let t=i.get(e);return i.delete(e),t?.stopTimeout(),t},c=(e,t)=>s(e)?.reject(t),l=(e,t)=>{for(let n of[...i.keys()])c(n,new U(e,t))};return e.onmessage=({data:e})=>{let n=e[t];if(n!==void 0)s(n)?.resolve(e);else if(e.type===`error`)for(let t of[...i.keys()])s(t)?.resolve(e)},e.onerror=e=>{o||(l(`crashed`,e.message||`Worker crash`),r?.(e.message))},{request:(r,s)=>{let l=s?.timeoutMs;a+=1;let u=n(a,s);return{response:new Promise((n,a)=>{if(o){a(new U(`cancelled`,`The worker was disposed`));return}let s=l===void 0?void 0:AbortSignal.timeout(l),d=()=>c(u,new U(`timeout`,`The worker did not answer within ${l} ms`));s?.addEventListener(`abort`,d,{once:!0}),i.set(u,{resolve:n,reject:a,stopTimeout:()=>s?.removeEventListener(`abort`,d)});try{e.postMessage({...r,[t]:u})}catch(e){c(u,e)}}),cancel:()=>{c(u,new U(`cancelled`,`The request was cancelled`))}}},dispose:()=>{o=!0,e.terminate(),l(`cancelled`,`The worker was disposed`)}}},pa=(e,t,n)=>fa(e,`requestId`,(e,n)=>`${n?.requestIdPrefix??t}${e}-${Date.now()}`,n),ma=(e,t)=>fa(e,`configVersion`,(e,t)=>t?.configVersion??e,t),ha=()=>{if(typeof window>`u`||!(`Worker`in window))return null;try{return new Worker(new URL(`/assets/ergogen.worker-DGtEIPhx.js`,``+import.meta.url),{type:`module`})}catch(e){return console.error(`Failed to create worker:`,e),null}},ga=()=>{if(typeof window>`u`||!(`Worker`in window))return null;try{return new Worker(new URL(`/assets/jscad.worker-DTuD2fYP.js`,``+import.meta.url),{type:`module`})}catch(e){return console.error(`Failed to create JSCAD worker:`,e),null}},_a=()=>{if(typeof window>`u`||!(`Worker`in window))return null;try{return new Worker(new URL(`/assets/autorouter.worker-cV_-ctYi.js`,``+import.meta.url),{type:`module`})}catch{return null}};function va(e,t){if(!e||typeof e!=`object`)return!1;for(let n of t)if(e[n]===!0)return!0;for(let n of Object.keys(e))if(va(e[n],t))return!0;return!1}var ya=e=>Math.round((e+2**-52)*100)/100,ba=e=>{if(!e||typeof e!=`object`)return;let t=e.meta;if(!t||typeof t!=`object`)return;let n=t.zone;if(n){if(typeof n==`object`&&n)return n.name;if(typeof n==`string`)return n}},xa=e=>typeof e==`number`||typeof e==`string`||typeof e==`object`&&!!e;function Sa(e,t,n,r){let i=D.load(e)||{},a=D.load(t)||{},o=i.outlines||{},s=Object.keys(o),c=s.filter(e=>!e.startsWith(`_`)).length,l=s.length,u=Object.keys(i.pcbs||{}).length,d=Object.keys(i.cases||{}).length,f=va(i.pcbs,[`reversible`,`reverse`]),p=i.points||{},m=Object.keys(p.zones||{}).length,h=p.zones||{},g=Object.keys(h),_=xa(p.mirror),v=_||Object.values(h).some(e=>xa(e?.mirror)),y=g.filter(e=>{let t=h[e];return t&&typeof t==`object`&&(`columns`in t||`rows`in t)}),b=y.length,x=b>0,S=``,C=``,w=``,T=0,E=Object.keys(a);if(x){let e=[...y].sort(),t=[],n=[],r=[];for(let i of e){let e=h[i],o=Object.keys(e?.columns||{}),s=Object.keys(e?.rows||{}),c=_||xa(e?.mirror),l=E.filter(e=>{let t=a[e];if(ba(t)!==i)return!1;if(t&&typeof t==`object`){let e=t.meta;if(e&&typeof e==`object`&&e.mirrored===!0)return!1}return!0}).length;c&&(l*=2),t.push(o.length),n.push(s.length),r.push(l),T+=l}S=t.join(`,`),C=n.join(`,`),w=r.join(`,`)}let ee=E.map(e=>{let t=a[e],n=ba(t);return{name:e,type:n&&y.includes(n)?`K`:`A`,x:ya(t?.x??0),y:ya(t?.y??0),r:ya(t?.r??0)}});ee.sort((e,t)=>e.x===t.x?e.y===t.y?e.r===t.r?e.name.localeCompare(t.name):e.r-t.r:e.y-t.y:e.x-t.x);let te=function(e){function t(e,t){return e>>>t|e<<32-t}let n=[],r=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,528734635,0x5be0cd19],i=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,961987163,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,310598401,607225278,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0xfc19dc6,604807628,770255983,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x6ca6351,338241895,666307205,773529912,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,275423344,430227734,506948616,659060556,883997877,958139571,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2],a=unescape(encodeURIComponent(e));for(let e=0;e<a.length;e++){let t=a.charCodeAt(e);n[e>>2]=(n[e>>2]??0)|t<<24-e%4*8}let o=a.length;n[o>>2]=(n[o>>2]??0)|128<<24-o%4*8;let s=(o+8>>6)+1;n[s*16-1]=o*8;for(let e=0;e<s;e++){let a=[];for(let t=0;t<16;t++)a[t]=n[e*16+t]||0;for(let e=16;e<64;e++){let n=a[e-2]??0,r=a[e-7]??0,i=a[e-15]??0,o=a[e-16]??0,s=t(i,7)^t(i,18)^i>>>3,c=t(n,17)^t(n,19)^n>>>10;a[e]=o+s+r+c|0}let o=r[0],s=r[1],c=r[2],l=r[3],u=r[4],d=r[5],f=r[6],p=r[7];for(let e=0;e<64;e++){let n=t(u,6)^t(u,11)^t(u,25),r=u&d^~u&f,m=p+n+r+(i[e]??0)+(a[e]??0)|0,h=(t(o,2)^t(o,13)^t(o,22))+(o&s^o&c^s&c)|0;p=f,f=d,d=u,u=l+m|0,l=c,c=s,s=o,o=m+h|0}r[0]=r[0]+o|0,r[1]=r[1]+s|0,r[2]=r[2]+c|0,r[3]=r[3]+l|0,r[4]=r[4]+u|0,r[5]=r[5]+d|0,r[6]=r[6]+f|0,r[7]=r[7]+p|0}let c=``;for(let e of r)c+=(e>>>24&255).toString(16).padStart(2,`0`),c+=(e>>>16&255).toString(16).padStart(2,`0`),c+=(e>>>8&255).toString(16).padStart(2,`0`),c+=(e&255).toString(16).padStart(2,`0`);return c}(ee.map(e=>`${e.type}${e.x.toString()};${e.y.toString()};${e.r.toString()}`).join(`|`)).substring(0,12),O=!v&&f?T*2:T;return{total_generation_time_ms:n,count_outlines:c,count_raw_outlines:l,count_pcbs:u,count_cases:d,is_reversible:f,is_mirrored:v,count_zones:m,matrix_zones:b,has_matrix:x,matrix_col_counts:S,matrix_row_counts:C,matrix_key_counts:w,matrix_keys:T,keyboard_keys:O,config_id:te,previous_config_id:r}}var Ca=5e3,wa=null,Ta=null,Ea,eo=()=>{wa&&=(clearTimeout(wa.timeoutId),null)},to=()=>{Ta&&=(clearTimeout(Ta.timeoutId),null)},no=()=>{let e=wa;e&&(eo(),P(e.name,e.payload))},ro=e=>{to(),P(`keyboard_generated`,e),Ea=e.config_id},io=()=>{no(),Ta&&ro(Ta.payload)},ao=()=>{Ea=void 0,no(),to()},oo=(e,t,n)=>{eo(),n||!B(`autoGen`)?P(e,t):wa={name:e,payload:t,timeoutId:setTimeout(no,Ca)}},so=(e,t)=>{oo(`generation_failed`,{error_code:t,error_kind:yt[t].kind,stored_configs_count:L().configs.length,trigger:e.isManual?`manual`:`auto`},e.isManual)},co=(e,t,n)=>{let r=Math.round(n);oo(`generation_completed`,{duration_ms:r,points_count:t.points?Object.keys(t.points).length:0,pcbs_count:t.pcbs?Object.keys(t.pcbs).length:0,cases_count:t.cases?Object.keys(t.cases).length:0,has_outlines:!!t.outlines,stored_configs_count:L().configs.length,trigger:e.isManual?`manual`:`auto`},e.isManual);try{let e=Sa(D.dump(t.canonical||{}),D.dump(t.points||{}),r,Ea);if(e.config_id===Ea)return;to(),Ta={payload:e,timeoutId:setTimeout(()=>ro(e),Ca)}}catch(e){console.error(`Failed to generate keyboard configuration analytics:`,e)}},lo=()=>{document.visibilityState===`hidden`&&io()},uo,fo=()=>{window.addEventListener(`visibilitychange`,lo),window.addEventListener(`pagehide`,io),uo=()=>{window.removeEventListener(`visibilitychange`,lo),window.removeEventListener(`pagehide`,io)}},po=()=>{uo?.(),uo=void 0,io(),Ea=void 0},mo=(e,t,n,r)=>JSON.stringify([e,t,n,r]),ho=(e,t,n,r)=>{if(!n)return!1;let i=e.active?.requestKey??e.settledRequestKey;return i===t||r!==void 0&&i===r},go=(e,t)=>e.active===null&&e.settledVersion!==null&&t===e.settledVersion,_o={active:null,settledVersion:null,settledRequestKey:null},vo={..._o,version:0,isWorkerReady:!1,progress:`none`,results:null,resultsVersion:0},yo=({progress:e})=>e!==`none`,bo=({progress:e})=>e===`converting`,xo=(e,t)=>t?{...e,results:t,resultsVersion:e.resultsVersion+1}:e,So=e=>({...e,..._o,version:e.version+1,progress:`none`}),Co=(e,{requestKey:t,isManual:n,isPreview:r,activeConfigId:i})=>{let a=e.version+1;return{...e,..._o,version:a,active:{version:a,requestKey:t,isManual:n,targetConfigId:r?null:i},progress:`generating`}},wo=(e,t)=>{switch(t.type){case`workerStarted`:return e.isWorkerReady?e:{...e,isWorkerReady:!0};case`workerFailed`:return{...e,..._o,isWorkerReady:!1,progress:`none`};case`start`:return Co(e,t);case`succeed`:{let{generation:n,results:r}=t;return e.active===n?{...xo(e,r),active:null,settledVersion:n.version,settledRequestKey:n.requestKey,progress:`none`}:e}case`fail`:return e.active===t.generation?{...e,..._o,progress:`none`}:e;case`convert`:return go(e,t.version)?{...e,progress:`converting`}:e;case`converted`:return go(e,t.version)?{...xo(e,t.results),progress:`none`}:e;case`converterFailed`:return e.progress===`none`?e:{...e,progress:`none`};case`cancel`:return So(e);case`clear`:return{...So(e),results:null};case`reset`:return vo;case`setGenerating`:{let n=t.isGenerating?`generating`:`none`;return bo(e)||e.progress===n?e:{...e,progress:n}}case`setResultsVersion`:return{...e,resultsVersion:t.resultsVersion}}},To=[`configInput`,`injectionInput`,`autoGen`,`autoGen3D`,`debug`,`showSettings`],Eo=(e,t)=>{let n=[];return!t.isConfigLoading&&(e?.isConfigLoading??!0)&&t.generatesOnLoad&&t.configInput&&n.push(`generateOnLoad`),e?.showSettings&&!t.showSettings&&n.push(`restart`),To.some(n=>e?.[n]!==t[n])&&n.push(t.autoGen&&!t.showSettings?`schedule`:`cancel`),t.isWorkerReady&&!e?.isWorkerReady&&n.push(`drawMissingImages`),n},es=vo,ts=new Set,ns=null,rs=null,is=!1,as,os=null,ss=null,cs=e=>(ts.add(e),()=>{ts.delete(e)}),ls=e=>{let t=wo(es,e);if(t===es)return!1;es=t;for(let e of ts)e();return!0},us=e=>{as?.(),as=void 0,ls(e)},ds=()=>{ns?.dispose(),ns=null},fs=()=>{ds();let e=ha();return e?(ns=pa(e,`ergogen-generate-`,e=>{ds(),us({type:`workerFailed`}),j(`error`,e||`Ergogen worker error`),F(e||`Worker crash`,!1,`ergogen_worker`,`GENERATION_WORKER_FAILED`)}),ls({type:`workerStarted`}),ns):(us({type:`workerFailed`}),F(`The browser cannot start a worker`,!1,`ergogen_worker`,`GENERATION_WORKER_FAILED`),null)},ps=()=>{rs?.dispose(),rs=null},ms=()=>{let e=ga();e?(is=!1,rs=ma(e,e=>{ps(),is=!0,ls({type:`converterFailed`}),F(e||`Worker crash`,!1,`jscad_worker`,`STL_WORKER_FAILED`)})):F(`The browser cannot start a worker`,!1,`jscad_worker`,`STL_WORKER_FAILED`)},hs=e=>{if(!e)return;let t=``;if(typeof e==`string`)t=e;else if(Array.isArray(e))t=e.join(``);else return;return t=t.replace(/width="[^"]+"/,`width="284px"`).replace(/height="[^"]+"/,`height="134px"`),t=t.replace(/<svg/,`<svg style="background-color: rgb(51,51,51);"`),t=t.replaceAll(/stroke="#000"/g,`stroke="#AAA"`),t=t.replaceAll(/stroke:#000/g,`stroke:#AAA`)},gs=e=>{if(!(e instanceof U))throw e},_s=(e,t)=>{let n=hs(t.outlines?.preview?.svg||t.demo?.svg);n&&Cr(ii({type:`updatePreviewSvg`,id:e,previewSvg:n}).stored)},vs=e=>{try{return D.load(e)}catch{}try{return JSON.parse(e)}catch{return null}},ys=(e,t)=>{let n=Object.values(t.cases??{});if(n.length===0||!B(`stlPreview`))return;for(let e of n)e?.jscad&&(e.stl=void 0);if(!rs&&is&&ms(),!rs||!ls({type:`convert`,version:e}))return;let{response:r,cancel:i}=rs.request({type:`batch_jscad_to_stl`,results:t},{configVersion:e});as=i;let a=t=>ls({type:`converted`,version:e,results:t}),o=e=>{a()&&F(e,!1,`jscad_worker`,`STL_CONVERSION_FAILED`)};r.then(e=>{e.type===`error`?o(e.error||`Unknown worker error`):a(e.results)},e=>{e instanceof U||o(String(e))})},bs=(e,t,n)=>{if(t.type===`error`){if(!ls({type:`fail`,generation:e}))return;let n=t.error||`Unknown worker error`;F(n,!1,`ergogen_worker`,t.code),j(`error`,n),so(e,t.code);return}let r=t.results??void 0;if(!ls({type:`succeed`,generation:e,results:r})||(t.warnings?.length&&j(`deprecationWarning`,t.warnings.join(`
`),{topic:`engine`}),!r))return;let i=performance.now()-n;e.targetConfigId&&_s(e.targetConfigId,r),co(e,r,i),ys(e.version,r)},xs=(e,t,{pointsonly:n,isManual:r=!1,skipIfCurrent:i})=>{let a=B(`debug`),{configInput:o,realtimeConfigInput:s,isPreview:c,activeConfigId:l}=L(),u=e===void 0||e===o?s:e;if(!u)return;let d=la(t),f=mo(u,d,n,a),p=n?mo(u,d,!1,a):void 0;if(ho(es,f,i,p))return;let m=vs(u);le((e=>ae(e,({source:e,sticky:t})=>!t&&A.includes(e)))(se));let h=performance.now();j(`deprecationWarning`,da(m)),j(`skippedWarning`,ua(t));let g=ns??fs();if(!g){j(`error`,`Worker not available for processing request.`);return}us({type:`start`,requestKey:f,isManual:r,isPreview:c,activeConfigId:l});let _=es.active;if(!_)return;let{response:v,cancel:y}=g.request({type:`generate`,inputConfig:(m&&typeof m==`object`&&m.points&&n?{...m,pcbs:void 0,cases:void 0}:m)||u,injectionInput:d,options:{debug:a}},r?{requestIdPrefix:`ergogen-manual-`}:{});as=y,v.then(e=>bs(_,e,h),e=>{if(e instanceof U||!ls({type:`fail`,generation:_}))return;let t=String(e);j(`error`,t),F(t,!1,`ergogen_worker`),so(_,`UNCLASSIFIED`)})},Ss=H(e=>j(`error`,e),`Failed to generate`),Cs=(0,ne.default)((e,t,n={pointsonly:!0})=>{if(es.isWorkerReady)try{xs(e,t,{...n,skipIfCurrent:!0})}catch(e){Ss(e)}},300),W=async(e,t,n={pointsonly:!0})=>{Cs.cancel(),xs(e,t,n)},ws=()=>{Cs.cancel(),us({type:`clear`})},Ts=()=>{if(ns)for(let{id:e,name:t,config:n}of si())e!==ss&&(console.log(`Triggering background preview generation for: ${t}`),ns.request({type:`generate`,inputConfig:n,options:{debug:!0}},{requestIdPrefix:`background-preview-${e}-`}).response.then(t=>{t.type===`error`?console.warn(`Background generation failed for config ${e}:`,t.error):t.results&&_s(e,t.results)},gs))},Es=e=>{let{configInput:t,injectionInput:n,autoGen3D:r}=e;n&&n!==os?.injectionInput&&pe(ra(n));let i=Eo(os,e);os=e;for(let e of i)switch(e){case`generateOnLoad`:ss=L().activeConfigId,W(t,n,{pointsonly:!1}).catch(Ss);break;case`restart`:us({type:`cancel`}),fs(),t&&W(t,n,{pointsonly:!r}).catch(Ss);break;case`schedule`:Cs(t,n,{pointsonly:!r});break;case`cancel`:Cs.cancel();break;case`drawMissingImages`:Ts()}},G=e=>{ls({type:`setGenerating`,isGenerating:e})},ec=()=>{Cs.cancel(),ss=os=null,ds(),us({type:`reset`}),ps(),is=!1,po()},tc=()=>(fo(),ns||fs(),rs||ms(),ec),nc,rc=new Set,ic=e=>{let t=na();return nc={injections:t.ok&&t.value||e}},K=()=>(nc??ic()).injections,ac=e=>(rc.add(e),()=>{rc.delete(e)}),oc=e=>{if(ra(e).ok){nc={injections:e};for(let e of rc)e()}},sc=20240108,cc=`_routed`,lc=e=>{let t=e.match(/\(version\s+"?(\d+)"?\s*\)/);return t?Number(t[1]):null},uc=(e,t,n)=>{if(e.startsWith(`_`)||e.endsWith(cc)||Object.hasOwn(t,e))return`none`;let r=lc(n);return r!==null&&r>=sc?`eligible`:`unsupported`},dc=(e,t,n)=>uc(e,t,n)===`eligible`,fc=(e,t)=>{if(!t(e))return e;let n=2;for(;t(`${e}_${n}`);)n++;return`${e}_${n}`},pc=(e,t,n,r)=>{let i=[...Object.values(n),...Object.values(r)].find(t=>t.sourceName===e);return i?i.routedName:fc(`${e}${cc}`,e=>t.includes(e)||Object.hasOwn(n,e)||Object.hasOwn(r,e))},mc=(e,t)=>{let n=Object.values(t);if(n.length===0)return{results:e,routedExposedNames:{}};let r=e?.pcbs??{},i=new Set([...Object.keys(r),...n.map(e=>e.routedName)]),a={};for(let e of n){if(!Object.hasOwn(r,e.routedName)){a[e.routedName]=e.routedName;continue}let t=fc(e.routedName,e=>i.has(e));i.add(t),a[e.routedName]=t}let o={},s=e=>{let t=a[e.routedName];t!==void 0&&(o[t]=e.pcb)};for(let[e,t]of Object.entries(r)){o[e]=t;for(let t of n)t.sourceName===e&&s(t)}for(let e of n)Object.hasOwn(r,e.sourceName)||s(e);let c={},l={};for(let e of n)c[e.sourceName]=e.dsn,l[e.sourceName]=e.ses;return{results:{...e,pcbs:o,pcbDsns:c,pcbSess:l},routedExposedNames:a}},hc=e=>e.replace(/"(?:[^"\\]|\\.)*"|\((uuid|tstamp)\s+(?:"[^"]*"|[^\s()"]+)\s*\)|\((date)\s+"\d{4}-\d{2}-\d{2}"\s*\)/g,(e,t,n)=>t||n?`(${t??n})`:e),gc=new WeakMap,_c=(e,t)=>{let n=e.sourcePcb;if(t===n)return!0;let r=gc.get(e);if(r?.current===t&&r.source===n)return r.matches;let i=hc(t)===hc(n);return gc.set(e,{current:t,source:n,matches:i}),i},vc=(e,t,n)=>{if(t&&!Object.hasOwn(t,e.sourceName))return`orphaned`;if(n!==e.settingsKey)return`stale`;let r=t?.[e.sourceName];return r===void 0||_c(e,r)?`fresh`:`stale`},yc=e=>`${e} has no connections left to route.`,bc=e=>e===1?`1 connection is still unrouted`:`${e} connections are still unrouted`,xc=(e,t)=>{let n=`Finish ${e.unrouted===1?`it`:`them`} in KiCad.`;return e.stoppedBy===`time`?`Autorouting of ${e.sourceName} stopped after ${t} seconds and delivered the best partial result (${bc(e.unrouted)}). ${n}`:`${e.routedName}.kicad_pcb is partially routed: ${bc(e.unrouted)}. ${n}`},Sc={offline:`You appear to be offline, and the autorouter needs a connection the first time it runs.`,reload:`If a new version of the app was released, reload the page and try again.`},Cc=(e,t,n)=>{let r=n?` ${Sc[n]}`:``;return`Autorouting of ${e} failed: ${t.replace(/\.$/,``)}.${r} Your other outputs are unaffected.`},wc=`byConfig`,Tc=3e3,Ec=e=>typeof e==`object`&&!!e&&!Array.isArray(e),el=e=>typeof e==`string`&&e.length>0&&e!==`__proto__`,tl=e=>Ec(e)&&el(e.sourceName)&&el(e.routedName)&&typeof e.pcb==`string`&&typeof e.sourcePcb==`string`&&typeof e.dsn==`string`&&typeof e.ses==`string`&&typeof e.settingsKey==`string`&&(e.status===`complete`||e.status===`partial`)&&(e.stoppedBy===`converged`||e.stoppedBy===`passes`||e.stoppedBy===`effort`||e.stoppedBy===`time`)&&typeof e.unrouted==`number`&&Number.isSafeInteger(e.unrouted)&&e.unrouted>=0&&typeof e.durationMs==`number`&&Number.isFinite(e.durationMs)&&e.durationMs>=0,nl=e=>{let t={};if(!Ec(e))return t;for(let[n,r]of Object.entries(e))tl(r)&&r.routedName===n&&(t[n]=r);return t},rl=async(e,t,n=AbortSignal.timeout(Tc))=>{try{return!n.aborted&&await new Promise(r=>{let i=indexedDB.open(`ergogen:routed-pcbs`,1),a=!1,o=e=>{a||(a=!0,n.removeEventListener(`abort`,s),r(e))},s=()=>o(!1);n.addEventListener(`abort`,s,{once:!0}),i.addEventListener(`blocked`,s),i.onerror=s,i.onupgradeneeded=()=>i.result.createObjectStore(wc),i.onsuccess=()=>{let n=i.result;try{if(a)return;let r=n.transaction(wc,e);r.oncomplete=()=>o(!0),r.onabort=s,t(r.objectStore(wc))}catch{s()}finally{n.close()}}})}catch{return!1}},il=new WeakMap,al=()=>{try{if(typeof indexedDB!=`object`||indexedDB===null)return null;let e=il.get(indexedDB);return e||(e=new Map,il.set(indexedDB,e)),e}catch{return null}},ol=(e,t)=>{let n=al();if(!n)return rl(`readwrite`,t).then(()=>void 0);let r=n.get(e),i=(async()=>{r&&await r,await rl(`readwrite`,t)})(),a=i.catch(()=>void 0);return n.set(e,a),a.finally(()=>{n.get(e)===a&&n.delete(e)}),i},sl=async e=>{let t=Object.create(null);if(!e.length)return t;let n=al();if(!n)return{};let r=AbortSignal.timeout(Tc),i=e.map(e=>n.get(e)).filter(e=>e!==void 0);return i.length&&!await((e,t)=>t.aborted?Promise.resolve(!1):new Promise(n=>{let r=!1,i=e=>{r||(r=!0,t.removeEventListener(`abort`,a),n(e))},a=()=>i(!1);t.addEventListener(`abort`,a,{once:!0}),Promise.all(e).then(()=>i(!0),()=>i(!0))}))(i,r)?{}:await rl(`readonly`,n=>{for(let r of e){let e=n.get(r);e.onsuccess=()=>{let n=nl(e.result);Object.keys(n).length&&(t[r]=n)}}},r)?t:{}},cl=async e=>(await sl([e]))[e]??{},ll=async(e,t)=>{await ol(e,n=>n.put(t,e))},ul=async e=>{await ol(e,t=>t.delete(e))},dl=class extends Error{name=`AutorouteFailure`;reason;constructor(e,t){super(t),this.reason=e}},fl=e=>e instanceof dl&&(e.reason===`unsupported_board`||e.reason===`parse_error`)?`AUTOROUTING_BOARD_INVALID`:`AUTOROUTING_FAILED`,pl=2e4,ml=`The autorouter reads only KiCad 8 boards. Please add "template: kicad8" to your PCB definition.`,hl=({name:e,message:t,code:n})=>e===`KicadPcbError`&&n===`kicad-version-unsupported`?new dl(`unsupported_board`,ml):new dl(e===`UnsupportedBoardError`?`unsupported_board`:e===`KicadPcbError`||e===`DsnParseError`||e===`ExtraRulesError`?`parse_error`:`unknown`,t),gl=(e,t,n,r,i)=>new Promise((a,o)=>{let s=new AbortController,c={signal:s.signal},l=()=>{s.abort(),i()},u=e=>{l(),o(e)},d=()=>u(new dl(`worker_crash`,`The autorouter stopped unexpectedly.`));e.addEventListener(`message`,e=>{let n=e.data;n.id===t.id&&(n.type===`progress`?r?.(n.progress):n.type===`success`?(l(),a(n.result)):u(hl(n.error)))},c),e.addEventListener(`error`,d,c),e.addEventListener(`messageerror`,d,c);for(let e of n.cancel)e.addEventListener(`abort`,()=>u(e.reason),c);n.timeout.addEventListener(`abort`,()=>u(new dl(`timeout`,`Routing did not finish within ${t.settings.timeLimitSeconds} seconds.`)),c);try{e.postMessage(t)}catch(e){u(e)}}),_l=({createWorker:e=_a,watchdog:t=e=>AbortSignal.timeout(e)}={})=>{let n,r=1;return{routePcb:async(i,{settings:a,signal:o,onProgress:s})=>{if(n)throw new dl(`unknown`,`Another board is still being routed.`);o?.throwIfAborted();let c=e();if(!c)throw new dl(`unavailable`,`This browser cannot start the autorouter.`);let l=new AbortController;n=l;let u=!1,d=()=>{u||(u=!0,c.terminate(),n===l&&(n=void 0))},f=performance.now();try{return{...await gl(c,{type:`route`,id:r++,pcb:i,settings:a},{cancel:o?[o,l.signal]:[l.signal],timeout:t(a.timeLimitSeconds*1e3+pl)},s,d),durationMs:performance.now()-f}}finally{d()}},dispose:()=>n?.abort()}},vl={routedPcbs:{},routingJobs:{},queue:[],epoch:0},yl=e=>Object.keys(e).length===0,bl=(e,t)=>{let{[t]:n,...r}=e;return r},xl=({routingJobs:e,queue:t})=>{let[n]=t,r=Object.values(e).some(({state:e})=>e===`routing`);return n===void 0||r?void 0:e[n]},Sl=(e,{epoch:t,routedName:n})=>{let r=e.routingJobs[n];return t===e.epoch&&r?.state===`routing`?r:void 0},Cl=(e,{sourceName:t,rawPcbs:n,settings:r})=>{let{routedPcbs:i,routingJobs:a,queue:o}=e,s=n[t];if(typeof s!=`string`||!dc(t,i,s)||Object.values(a).some(e=>e.sourceName===t))return e;let c=pc(t,Object.keys(n),i,a),l={sourceName:t,routedName:c,sourcePcb:s,settings:r,settingsKey:_i(r),state:`queued`};return{...e,routingJobs:{...a,[c]:l},queue:[...o,c]}},wl=(e,t)=>{let n=Sl(e,t);if(!n)return e;let{phase:r,pass:i,conflicts:a,netsRouted:o,netsTotal:s}=t.progress;if(n.phase===r&&n.pass===i&&n.conflicts===a&&n.netsRouted===o&&n.netsTotal===s)return e;let c={...n,phase:r,pass:i,conflicts:a,netsRouted:o,netsTotal:s};return{...e,routingJobs:{...e.routingJobs,[n.routedName]:c}}},Tl=(e,{epoch:t,entry:n})=>{let{sourceName:r,routedName:i}=n;if(!Sl(e,{epoch:t,routedName:i}))return e;let a=Object.entries(e.routedPcbs).filter(([,e])=>e.sourceName!==r);return{...e,routedPcbs:{...Object.fromEntries(a),[i]:n},routingJobs:bl(e.routingJobs,i)}},El=(e,t)=>{switch(t.type){case`enqueue`:return Cl(e,t);case`start`:{let n=xl(e);return n?.routedName===t.routedName?{...e,routingJobs:{...e.routingJobs,[n.routedName]:{...n,state:`routing`}},queue:e.queue.slice(1)}:e}case`progress`:return wl(e,t);case`complete`:return Tl(e,t);case`fail`:return Sl(e,t)?{...e,routingJobs:bl(e.routingJobs,t.routedName)}:e;case`cancel`:return Object.hasOwn(e.routingJobs,t.routedName)?{...e,routingJobs:bl(e.routingJobs,t.routedName),queue:e.queue.filter(e=>e!==t.routedName)}:e;case`delete`:return Object.hasOwn(e.routedPcbs,t.routedName)?{...e,routedPcbs:bl(e.routedPcbs,t.routedName)}:e;case`hydrate`:{let{epoch:n,before:r,entries:i}=t;return n!==e.epoch||r!==e.routedPcbs||!yl(r)||yl(i)?e:{...e,routedPcbs:i}}case`reset`:return{...vl,epoch:e.epoch+1}}},q=vl,eu=new Set,tu=_l,nu,ru,iu,au,ou=()=>q,su=e=>(eu.add(e),()=>{eu.delete(e)}),J=e=>{let t=El(q,e);if(t===q)return!1;q=t;for(let e of eu)e();return!0},cu=(e,t)=>j(`routingWarning`,t,{topic:e}),lu=()=>{let{activeConfigId:e,isPreview:t}=L();if(!e||t)return;let{routedPcbs:n}=q;Object.keys(n).length?ll(e,n):ul(e)},uu=()=>{let{activeConfigId:e,isPreview:t}=L(),{epoch:n,routedPcbs:r}=q;B(`autorouting`)&&e&&!t&&(Object.keys(r).length||(au=cl(e).then(t=>{e===L().activeConfigId&&J({type:`hydrate`,epoch:n,before:r,entries:t})})))},du=(e,t,n)=>{let{sourceName:r,routedName:i,sourcePcb:a}=e;if(t.pcb===a){J({type:`fail`,epoch:n,routedName:i}),cu(r,yc(r));return}let o={sourceName:r,routedName:i,pcb:t.pcb,dsn:t.dsn,ses:t.ses,sourcePcb:a,settingsKey:e.settingsKey,status:t.status,unrouted:t.unrouted,stoppedBy:t.stoppedBy,durationMs:t.durationMs};J({type:`complete`,epoch:n,entry:o}),lu(),P(`autorouting_completed`,{duration_ms:Math.round(t.durationMs),status:t.status,nets_total:t.netsTotal,unrouted:t.unrouted,stopped_by:t.stoppedBy}),cu(r,t.status===`partial`?xc(o,e.settings.timeLimitSeconds):null)},fu=({sourceName:e,routedName:t},n,r)=>{J({type:`fail`,epoch:r,routedName:t});let i=n instanceof dl?n.reason:`unknown`;if(P(`autorouting_failed`,{reason:i}),i===`no_nets`){cu(e,yc(e));return}let a=n instanceof Error?n.message:String(n);F(a,!1,`autorouter`,fl(n));let o=typeof navigator<`u`&&navigator.onLine===!1?`offline`:`reload`;cu(e,Cc(e,a,i===`worker_crash`?o:void 0))},pu=async(e,t)=>{let{routedName:n,sourcePcb:r,settings:i}=e,a=new AbortController,{signal:o}=a;ru=a;try{nu??=tu();let a=await nu.routePcb(r,{settings:i,signal:o,onProgress:e=>{o.aborted||J({type:`progress`,epoch:t,routedName:n,progress:e})}});await au,o.aborted||du(e,a,t)}catch(n){o.aborted||fu(e,n,t)}finally{ru===a&&(ru=void 0)}},mu=async()=>{let{epoch:e}=q;if(iu!==e)for(iu=e;e===q.epoch;){let t=xl(q);if(!t){iu=void 0;return}J({type:`start`,routedName:t.routedName}),await pu(t,e)}},hu=(e,t)=>{B(`autorouting`)&&J({type:`enqueue`,sourceName:e,rawPcbs:t,settings:B(`autoroutingSettings`)})&&(cu(e,null),mu())},gu=e=>{if(!B(`autorouting`))return;let t=q.routingJobs[e]?.state===`routing`;J({type:`cancel`,routedName:e}),t&&ru?.abort()},_u=e=>{if(!B(`autorouting`))return;let t=q.routedPcbs[e];t&&J({type:`delete`,routedName:e})&&(lu(),cu(t.sourceName,null))},vu=()=>{ru?.abort(),au=ru=void 0,J({type:`reset`}),fe(`routingWarning`)},yu=()=>{vu(),uu()},bu=()=>{vu(),nu=void 0,tu=_l},xu=(e=_l)=>(tu=e,uu(),bu),Su=()=>{ws(),yu()},Cu=e=>{ta(`autorouting`,e),e?uu():yu()},wu=e=>j(`error`,e,{sticky:!0}),Tu=e=>P(e,{stored_configs_count:L().configs.length}),Eu=e=>{let t=ii(e);t.shouldResetLineage&&ao(),t.shouldClearResults&&Su(),pe(t.stored);let{createdId:n,isSavedPreview:r,deletedConfig:i}=t,{routedPcbs:a}=ou();return n&&r&&Object.keys(a).length&&ll(n,a),i&&ul(i.id),t},ed=e=>{Eu({type:`setConfigInput`,config:e})},td=e=>{let{rejection:t}=Eu({type:`selectConfig`,id:e});e!==null&&!t&&Tu(`config_selected`)},nd=(e,t)=>{Eu({type:`createNewConfig`,config:e,name:t}),Tu(`config_created`)},rd=e=>{let{rejection:t}=Eu({type:`duplicateConfig`,id:e});t||Tu(`config_duplicated`)},id=e=>{let{rejection:t}=Eu({type:`deleteConfig`,id:e});t||Tu(`config_deleted`)},ad=e=>{Eu({type:`loadPreview`,config:e})},od=()=>{Eu({type:`savePreviewConfig`})},Y=T(),sd=({className:e,"data-testid":t,"aria-label":n})=>{let r=O.useRef(null),i=R(e=>e.configInput),a=R(e=>e.activeConfigId),s=R(e=>e.isPreview),c=R(e=>e.documentVersion),l=O.useRef((0,ne.default)((e,t)=>{L().documentVersion===t&&ed(e)},500)).current;O.useEffect(()=>()=>{l.cancel()},[l,a,s,c]),O.useEffect(()=>{if(r.current){if(r.current.hasTextFocus())return;let e=r.current.getValue();i!==e&&r.current.setValue(i)}},[i]);let u=O.useCallback(e=>{if(e===void 0)return;let t=L().documentVersion;ai(e),l(e,t)},[l]);return Y.jsx(`div`,{className:e,"data-testid":t,"aria-label":n,children:Y.jsx(o,{height:`100%`,defaultLanguage:`yaml`,language:`yaml`,onChange:u,onMount:(e,t)=>{r.current=e,e.onDidBlurEditorText(()=>{l.flush()}),e.addAction({id:`generate-config`,label:`Generate`,keybindings:[t.KeyMod.CtrlCmd|t.KeyCode.Enter],run:()=>{let t=e.getValue();l.cancel(),ai(t),ed(t),P(`shortcut_used`,{action:`generate`}),W(t,K(),{pointsonly:!1,isManual:!0}).catch(H(M,`Failed to generate`))}})},defaultValue:i,theme:`ergogen-theme`},`${s?`preview`:a||`preview`}-${c}`)})},cd=`const svg = require('../svg');

module.exports = svg.outline([
    ""  // Add your SVG path(s) here
]);`,ld=(e,t)=>e===`outline`&&(e=>/^\s*</.test(e))(t)?`.svg`:`.js`,ud=({className:e,options:t,injection:n,setInjection:r,"data-testid":i,"aria-label":a})=>{let s=e=>{e&&r({...n,content:e})},c=ld(n.type,n.content)===`.svg`?`xml`:`javascript`;return Y.jsx(dd,{className:e,"data-testid":i,"aria-label":a,children:Y.jsx(o,{height:`100%`,language:c,onChange:s,value:n.content,theme:`ergogen-theme`,options:t})})},dd=u.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  margin-left: 0.5rem;
`,X={colors:{accent:`#28a745`,accentDark:`#1e8e1e`,accentDarker:`#1e7e34`,accentSecondary:`#239923`,background:`#222222`,backgroundLight:`#2a2a2a`,backgroundLighter:`#333333`,border:`#3f3f3f`,borderLight:`#c1c1c1`,text:`#ffffff`,textDark:`#ccc`,textDarker:`#aaa`,textDarkest:`#666`,error:`#ff6d6d`,errorDark:`#a31111`,warning:`hsl(45, 100%, 90%)`,warningDark:`hsl(32, 79%, 40%)`,warningIcon:`hsl(45, 100%, 55%)`,info:`hsl(206, 94%, 92%)`,infoDark:`hsl(206, 100%, 30%)`,success:`hsl(120, 73%, 92%)`,successDark:`hsl(120, 50%, 35%)`,white:`#fff`,buttonHover:`#3f3f3f`,buttonSecondaryHover:`#676767`,badgeFootprint:`#007bff`,badgeOutline:`#e83e8c`,badgeTemplate:`#fd7e14`,resizeHandleTint:`#e6e1ff`},fonts:{body:`'Roboto', sans-serif`,code:`source-code-pro, Menlo, Monaco, Consolas, 'Courier New', monospace`},fontSizes:{xs:`0.4rem`,sm:`0.8rem`,base:`1rem`,lg:`1.2rem`,xl:`2.5rem`,iconSmall:`13px`,iconMedium:`16px`,iconLarge:`24px`,bodySmall:`13px`,bodyMedium:`1rem`,bodyLarge:`1.2rem`,h1:`2.5rem`,h2:`2rem`,h3:`1.5rem`},fontWeights:{regular:400,semiBold:600,bold:700},spacing:{buttonGap:`10px`},buttonSizes:{large:{padding:`1rem 2rem`,fontSize:`1rem`},medium:{padding:`0.7rem 1.4rem`,fontSize:`1rem`},small:{padding:`8px 12px`,fontSize:`0.8rem`},icon:{padding:`8px 12px`,fontSize:`0.4rem`}}},fd=e(s()),pd=260,md=8,hd=6,gd=u.button`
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
    font-size: ${X.fontSizes.iconMedium};
  }
`,_d=u.div`
  position: fixed;
  z-index: 1100;
  width: min(${pd}px, 100vw - ${16}px);
  box-sizing: border-box;
  padding: 0.5rem 0.75rem;
  border-radius: 6px;
  border: 1px solid ${X.colors.border};
  background-color: ${X.colors.backgroundLighter};
  color: ${X.colors.text};
  font-family: ${X.fonts.body};
  font-size: ${X.fontSizes.bodySmall};
  line-height: 1.4;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
`,vd=e=>{let t=Math.min(pd,window.innerWidth-16),n=e.left+e.width/2-t/2,r=Math.max(md,Math.min(n,window.innerWidth-t-md));return e.top>window.innerHeight/2?{left:r,bottom:window.innerHeight-e.top+hd}:{left:r,top:e.bottom+hd}},yd=({label:e,icon:t,color:n,children:r})=>{let[i,a]=O.useState(null),o=O.useRef(null),s=O.useRef(null),c=O.useRef(null),l=O.useId(),u=i!==null,d=()=>{o.current&&a(vd(o.current.getBoundingClientRect()))},f=()=>a(null);return m(o,e=>{s.current?.contains(e.target)||f()}),v(`Escape`,()=>a(null)),_(`scroll`,u?f:null,window,{capture:!0}),_(`resize`,u?f:null,window),Y.jsxs(Y.Fragment,{children:[Y.jsx(gd,{ref:o,type:`button`,"aria-label":e,"aria-expanded":u,"aria-describedby":l,$color:n,onPointerEnter:e=>{e.pointerType===`mouse`&&d()},onPointerLeave:e=>{e.pointerType===`mouse`&&f()},onPointerDown:e=>{c.current={pointerType:e.pointerType,wasOpen:u}},onClick:()=>{let e=c.current;c.current=null,e?.pointerType===`mouse`?d():(e?e.wasOpen:u)?f():d()},onFocus:d,onBlur:f,children:Y.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:t})}),fd.createPortal(Y.jsx(_d,{ref:s,id:l,role:`tooltip`,hidden:!u,style:i??void 0,children:r}),document.body)]})},bd=p`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,xd={stale:`This file was generated from a previous version of the output or autorouting settings. Refresh it to route the current board.`,orphaned:`This file was generated from a previous version of the output, and its source board is no longer in the output (it was removed, or PCB generation is off). It can only be deleted.`},Sd=u.div`
  display: flex;
  flex-wrap: ${e=>e.$wrap?`wrap`:`nowrap`};
  justify-content: space-between;
  align-items: center;
  padding-bottom: 0.75rem;

  @media (max-width: 639px) {
    padding-bottom: 0.75rem;
  }
`,Cd=u.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${X.fontSizes.bodySmall};
  cursor: ${e=>e.$hasPreview?`pointer`:`default`};
  border-bottom: ${e=>e.$active?`2px solid ${X.colors.accent}`:`2px solid transparent`};
  border-top: 2px solid transparent;
  opacity: ${e=>e.$disabled?.5:1};
  color: ${e=>e.$disabled||e.$stale?X.colors.textDarker:X.colors.white};
`,wd=u.div`
  white-space: nowrap;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  margin-left: auto;
  gap: ${X.spacing.buttonGap};
  align-items: center;
`,Td=u.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: ${X.spacing.buttonGap};
  align-items: center;
`,Ed=u.a`
  background-color: ${X.colors.background};
  border: none;
  border-radius: 6px;
  color: ${X.colors.white};
  display: flex;
  align-items: center;
  padding: 4px 6px;
  text-decoration: none;
  cursor: pointer;
  font-size: ${X.fontSizes.bodySmall};
  line-height: 16px;
  height: 28px;

  .material-symbols-outlined {
    font-size: ${X.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${X.colors.buttonHover};
  }
`,ef=u.button`
  background-color: ${X.colors.background};
  border: none;
  border-radius: 6px;
  color: ${X.colors.white};
  display: flex;
  align-items: center;
  padding: 4px 6px;
  cursor: pointer;
  font-size: ${X.fontSizes.bodySmall};
  line-height: 16px;
  height: 28px;

  .material-symbols-outlined {
    font-size: ${X.fontSizes.iconMedium} !important;
  }

  &:hover:not(:disabled) {
    background-color: ${X.colors.buttonHover};
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  &[aria-busy='true'] .material-symbols-outlined {
    animation: ${bd} 1s linear infinite;
  }
`,tf=u.span`
  font-size: ${X.fontSizes.bodySmall};
  color: ${X.colors.textDarker};
  white-space: normal;
  text-align: right;
`,nf=u.a`
  background-color: ${X.colors.background};
  border: none;
  border-radius: 6px;
  color: ${X.colors.white};
  display: flex;
  align-items: center;
  padding: 4px 6px;
  text-decoration: none;
  cursor: not-allowed;
  font-size: ${X.fontSizes.bodySmall};
  line-height: 16px;
  height: 28px;
  opacity: 0.5;

  .material-symbols-outlined {
    font-size: ${X.fontSizes.iconMedium} !important;
    animation: ${bd} 1s linear infinite;
  }
`,rf=({fileName:e,extension:t,content:n,preview:r,setPreview:i,previewKey:a,pending:o,freshness:s,onAutoroute:c,autorouteDisabled:l,onRefresh:u,onDelete:d,onCancel:f,progressLabel:p,"data-testid":m})=>{let h=`${e}.${t}`,g=o??(t===`stl`&&!n),_=g||t===`kicad_pcb`&&!r,v=()=>{if(g)return;P(`download_button_clicked`,{download_type:t,source:`downloads_panel`});let r=document.createElement(`a`),i=new Blob([n],{type:`octet/stream`}),a=URL.createObjectURL(i);r.href=a,r.download=`${e}.${t}`,document.body.appendChild(r);try{r.click()}finally{document.body.removeChild(r),URL.revokeObjectURL(a)}},y=()=>{r&&!_&&i(r)},b=m?`${m}-${t}`:void 0;return Y.jsxs(Sd,{"data-testid":b,$wrap:!!(s||p||c||u||d||f),children:[Y.jsxs(Cd,{$active:a===r?.key,$hasPreview:!!r,$disabled:_,$stale:s!==void 0,onClick:y,"data-testid":b&&`${b}-preview`,children:[e,`.`,t]}),Y.jsxs(wd,{children:[p&&Y.jsx(tf,{children:p}),Y.jsxs(Td,{children:[s&&Y.jsx(yd,{label:`Why ${h} is out of date`,icon:`warning`,color:X.colors.warningIcon,children:xd[s]}),c&&Y.jsx(ef,{type:`button`,onClick:c,disabled:l!==void 0,"aria-busy":l===`busy`||void 0,title:l===`unsupported`?`Requires the kicad8 template`:void 0,"aria-label":`Autoroute ${h}`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:l===`busy`?`progress_activity`:`route`})}),u&&Y.jsx(ef,{type:`button`,onClick:u,"aria-label":`Refresh ${h}`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:`refresh`})}),d&&Y.jsx(ef,{type:`button`,onClick:d,"aria-label":`Delete ${h}`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:`delete`})}),f&&Y.jsx(ef,{type:`button`,onClick:f,"aria-label":`Cancel autorouting ${h}`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:`close`})}),g?Y.jsx(nf,{"aria-label":`${o?`Routing`:`Generating`} ${h}`,"data-testid":b&&`${b}-loading`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`progress_activity`})}):Y.jsx(Ed,{onClick:v,"aria-label":`Download ${e}.${t}`,"data-testid":b&&`${b}-download`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`download`})})]})]})]})},af=e=>O.useSyncExternalStore(cs,()=>e(es)),of=e=>O.useSyncExternalStore(su,()=>e(ou())),sf=e=>{let t=of(e=>e.routedPcbs);return O.useMemo(()=>mc(e,t),[e,t])},Z=e=>[O.useSyncExternalStore(ea,()=>B(e)),O.useCallback(t=>ta(e,t),[e])],cf=u.h3`
  font-size: ${X.fontSizes.base};
  font-weight: ${X.fontWeights.semiBold};
  color: ${X.colors.white};
  margin: 0 0 1rem;

  @media (max-width: 639px) {
    display: none;
  }
`,lf=u.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow-y: auto;
  padding: 1rem;

  @media (max-width: 639px) {
    padding: 0.5rem;
  }
`,uf=u.div`
  font-size: ${X.fontSizes.sm};
  color: ${X.colors.textDarkest};
  font-style: italic;
  padding: 0.5rem 0;
`,df=e=>e.replaceAll(` `,`\xA0`),ff=e=>{if(e.state===`queued`)return`Queued`;let{phase:t,pass:n=0,conflicts:r=0,netsRouted:i=0,netsTotal:a}=e;if(t===`prepare`)return`Preparing`;if(t===`finalize`)return`Finalizing`;if(a===void 0)return`Routing`;let o=`${i}/${a} nets`;if(n<=1)return o;let s=[`Pass ${n}`,(e=>e===0?`no conflicts`:e===1?`1 conflict`:`${e} conflicts`)(r)];return i<a&&s.push(o),s.map(df).join(` · `)},pf=({setPreview:e,previewKey:t,"data-testid":n})=>{let r=[],i=af(e=>e.results),{results:a,routedExposedNames:o}=sf(i),s=R(e=>e.configInput),[c]=Z(`debug`),[l]=Z(`stlPreview`),[u]=Z(`kicanvasPreview`),[d]=Z(`autorouting`),[f]=Z(`autoroutingSettings`),p=of(e=>e.routedPcbs),m=of(e=>e.routingJobs);if(a?.demo&&r.push({rowKey:`meta:raw.txt`,fileName:`raw`,extension:`txt`,content:s,previewKey:`raw`,preview:{key:`raw`,extension:`txt`,content:s}},{rowKey:`meta:canonical.yaml`,fileName:`canonical`,extension:`yaml`,content:D.dump(a.canonical),previewKey:`canonical`,preview:{key:`canonical`,extension:`yaml`,content:D.dump(a.canonical)}},{rowKey:`demo:demo.dxf`,fileName:`demo`,extension:`dxf`,content:a.demo?.dxf??``,previewKey:`demo.svg`,preview:{key:`demo.svg`,extension:`svg`,content:a.demo?.svg??``}},{rowKey:`meta:points.yaml`,fileName:`points`,extension:`yaml`,content:D.dump(a.points),previewKey:`points`,preview:{key:`points`,extension:`yaml`,content:D.dump(a.points)}},{rowKey:`meta:units.yaml`,fileName:`units`,extension:`yaml`,content:D.dump(a.units),previewKey:`units`,preview:{key:`units`,extension:`yaml`,content:D.dump(a.units)}}),a?.outlines)for(let[e,t]of Object.entries(a.outlines))r.push({rowKey:`outline:${e}.dxf`,fileName:e,extension:`dxf`,content:t.dxf??``,previewKey:`outlines.${e}.svg`,preview:{key:`outlines.${e}.svg`,extension:`svg`,content:t.svg??``}});if(a?.cases){for(let[e,t]of Object.entries(a.cases))if(r.push({rowKey:`case:${e}.jscad`,fileName:e,extension:`jscad`,content:t.jscad??``,previewKey:`cases.${e}`,preview:{key:`cases.${e}`,extension:`jscad`,content:t.jscad??``}}),l&&t.jscad){let n=!!t.stl;r.push({rowKey:`case:${e}.stl`,fileName:e,extension:`stl`,content:t.stl??``,previewKey:n?`cases.${e}.stl`:``,preview:n?{key:`cases.${e}.stl`,extension:`stl`,content:t.stl??``}:void 0})}}let h=(e,t)=>{let n=String(t).match(/version "?([0-9]+)"?/),r=n&&n.length>1?Number(n[1]):-1;return{rowKey:`pcb:${e}.kicad_pcb`,fileName:e,extension:`kicad_pcb`,content:t,previewKey:u&&r>20240101?`pcbs.${e}`:``,preview:u&&r>20240101?{key:`pcbs.${e}`,extension:`kicad_pcb`,content:t}:void 0}};if(d)r.push(...gf({results:a,hasRawResults:i!==null,routedExposedNames:o},{routedPcbs:p,routingJobs:m},{debug:c,autoroutingSettings:f},h));else for(let[e,t]of Object.entries(a?.pcbs??{}))r.push(h(e,t));let g=r.filter(e=>!(!c&&(e.fileName.startsWith(`_`)||{units:`yaml`,points:`yaml`,canonical:`yaml`,raw:`txt`}[e.fileName]===e.extension||l&&e.extension===`jscad`)));return Y.jsxs(lf,{"data-testid":n,children:[Y.jsx(cf,{children:`Outputs`}),g.length>0?mf(g).map(({key:r,row:i})=>Y.jsx(rf,{...i,setPreview:e,previewKey:t,"data-testid":n&&`${n}-${i.fileName}`},r)):Y.jsx(uf,{children:`No outputs`})]})},mf=e=>{let t=new Map;return e.map(({rowKey:e,...n})=>{let r=(t.get(e)??0)+1;return t.set(e,r),{key:r===1?e:`${e}#${r}`,row:n}})},hf=e=>`routed:${e}.kicad_pcb`,gf=({results:e,hasRawResults:t,routedExposedNames:n},{routedPcbs:r,routingJobs:i},{debug:a,autoroutingSettings:o},s)=>{let c=new Map(Object.entries(n).map(([e,t])=>[t,e])),l=Object.entries(e?.pcbs??{}),u=Object.fromEntries(l.filter(([e])=>!c.has(e))),d=_i(o),f=Object.values(i),p=e=>({pending:!0,progressLabel:ff(e),onCancel:()=>gu(e.routedName)}),m=e=>({rowKey:hf(e.routedName),fileName:e.routedName,extension:`kicad_pcb`,content:``,...p(e)}),h=e=>!Object.hasOwn(r,e.routedName),g=[];for(let[e,n]of l){let o=c.get(e);if(o===void 0){let t=uc(e,r,n),i=f.some(t=>t.sourceName===e);g.push(t===`none`?s(e,n):{...s(e,n),onAutoroute:()=>hu(e,u),autorouteDisabled:t===`unsupported`?`unsupported`:i?`busy`:void 0}),g.push(...f.filter(t=>t.sourceName===e&&h(t)).map(m));continue}let l=r[o],_=i[o],v={...s(e,n),rowKey:hf(o)};if(_){g.push({...v,...p(_)});continue}if(!l)continue;let y=vc(l,t?u:void 0,d),b=y===`fresh`?void 0:y;if(g.push({...v,freshness:b,onRefresh:y===`stale`&&u[l.sourceName]?()=>hu(l.sourceName,u):void 0,onDelete:()=>_u(o)}),a)for(let{extension:e,text:t,key:n}of[{extension:`dsn`,text:l.dsn,key:`pcbDsns.${l.sourceName}`},{extension:`ses`,text:l.ses,key:`pcbSess.${l.sourceName}`}])g.push({rowKey:`companion:${l.sourceName}.${e}`,fileName:l.sourceName,extension:e,content:t,previewKey:n,preview:{key:n,extension:e,content:t},freshness:b})}return g.push(...f.filter(e=>!Object.hasOwn(u,e.sourceName)&&h(e)).map(m)),g},_f=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem;
`,vf=u.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${X.fontSizes.bodySmall};
  cursor: pointer;
  border-bottom: ${e=>e.$active?`2px solid ${X.colors.accent}`:`2px solid transparent`};
  border-top: 2px solid transparent;
`,yf=u.div`
  white-space: nowrap;
  display: flex;
  gap: 6px;
  align-items: center;
`,bf=i`
  background-color: ${X.colors.background};
  border: none;
  border-radius: 6px;
  color: ${X.colors.white};
  display: flex;
  align-items: center;
  padding: 4px 6px;
  text-decoration: none;
  cursor: pointer;
  font-size: ${X.fontSizes.bodySmall};
  line-height: 16px;
  gap: 6px;

  .material-symbols-outlined {
    font-size: ${X.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${X.colors.buttonHover};
  }
`,xf=u.a`
  ${bf}
`,Sf=u.a`
  ${bf}

  @media (min-width: 640px) {
    display: none;
  }
`,Cf=({injection:e,setInjectionToEdit:t,deleteInjection:n,previewKey:r,"data-testid":i})=>{let[a,o]=O.useState(``);O.useEffect(()=>{let t=window.URL.createObjectURL(new Blob([e.content],{type:`octet/stream`}));return o(t),()=>{window.URL.revokeObjectURL(t)}},[e.content]);let s=e.name.split(`/`).reverse()[0]+ld(e.type,e.content);return Y.jsxs(_f,{"data-testid":i,children:[Y.jsx(vf,{"data-testid":i&&`${i}-name`,$active:r===e.name,onClick:()=>t(e),children:e.name}),Y.jsxs(yf,{children:[Y.jsx(Sf,{href:`#`,onClick:n=>{n.preventDefault(),t(e)},"aria-label":`edit injection ${e.name}`,"data-testid":i&&`${i}-edit`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`edit`})}),Y.jsx(xf,{href:`#`,onClick:t=>{t.preventDefault(),n(e)},"aria-label":`delete injection ${e.name}`,"data-testid":i&&`${i}-delete`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`delete`})}),Y.jsx(xf,{target:`_blank`,rel:`noopener noreferrer`,download:s,href:a||void 0,"aria-label":`download injection ${e.name}`,"data-testid":i&&`${i}-download`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`download`})})]})]})},wf=u.button`
  background-color: ${X.colors.accentSecondary};
  transition: background-color 0.15s ease-in-out;
  border: none;
  border-radius: 6px;
  color: ${X.colors.white};
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  cursor: pointer;
  height: 34px;
  font-family: ${X.fonts.body};
  flex-grow: 1;

  .material-symbols-outlined {
    font-size: ${X.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${X.colors.accentDark};
  }
`,Tf=e=>Array.isArray(e)&&e.length===3&&typeof e[0]==`string`&&typeof e[1]==`string`&&typeof e[2]==`string`,Ef=(e,t,n)=>!n||n.length===0?{hasConflict:!1}:n.some(n=>Tf(n)&&n[0]===e&&n[1]===t)?{hasConflict:!0,conflictingName:t}:{hasConflict:!1},ep=(e,t)=>{if(!t||t.length===0)return[];let n=[];for(let r of e){if(!Tf(r))continue;let[e,i]=r,a=Ef(e,i,t);a.hasConflict&&n.push({injection:r,conflict:a})}return n},tp=(e,t,n)=>{if(!n||n.length===0)return t;let r=new Set(n.filter(t=>Tf(t)&&t[0]===e).map(e=>e[1])),i=1,a=`${t}_${i}`;for(;r.has(a);)i++,a=`${t}_${i}`;return a},np=(e,t,n)=>{let r=t?[...t]:[];for(let t of e){if(!Tf(t)){console.warn(`[mergeInjectionArraysWithResolution] Skipping invalid injection format:`,t);continue}let[e,i,a]=t;if(!Ef(e,i,r).hasConflict)r.push([e,i,a]);else if(n!==`skip`){if(n===`overwrite`){let t=r.findIndex(t=>Tf(t)&&t[0]===e&&t[1]===i);t!==-1&&(r[t]=[e,i,a])}else if(n===`keep-both`){let t=tp(e,i,r);r.push([e,t,a])}}}return r},rp=e=>{let[t,n]=O.useState([]),r=t[0]??null,[i,a]=O.useState(null),[o,s]=O.useState(null),[c,l]=O.useState(null),u=O.useRef(!1),d=O.useCallback(async(t,r,i=null,o)=>{let c=o||e.getCurrentInjections();if(t.length===0){e.setInjectionInput(c),e.setConfigInput(r),await e.generateNow(r,c,{pointsonly:!1}),await e.onComplete?.(r,c);return}let u=t.filter(e=>Tf(e)?!0:(console.warn(`[useInjectionConflictResolution] Skipping invalid injection format:`,e),!1));if(u.length===0){e.setInjectionInput(c),e.setConfigInput(r),await e.generateNow(r,c,{pointsonly:!1}),await e.onComplete?.(r,c);return}let d=ep(u,c);if(d.length>0&&!i){let t=d.flatMap(({injection:e,conflict:t})=>Tf(e)&&t.hasConflict?[{injection:e,conflict:t}]:[]);P(`conflict_encountered`,{conflict_count:d.length}),n(t),a(u),s(r),l(c),e.onConflictPause?.();return}let f=np(u,c,i||`skip`);e.setInjectionInput(f),e.setConfigInput(r),await e.generateNow(r,f,{pointsonly:!1}),await e.onComplete?.(r,f)},[e]),f=O.useCallback(async(r,d)=>{let f=t[0];if(!u.current&&i&&o!==null&&f){if(d){u.current=!0;let d=o,f=c||e.getCurrentInjections(),p=i,m=t.length;n([]),a(null),s(null),l(null),P(`conflict_resolved`,{strategy:r,apply_to_all:!0,remaining_count:m});try{let t=np(p,f,r);e.setInjectionInput(t),e.setConfigInput(d),await e.generateNow(d,t,{pointsonly:!1}),await e.onComplete?.(d,t)}finally{u.current=!1}}else{P(`conflict_resolved`,{strategy:r,apply_to_all:!1,remaining_count:t.length});let[d,p]=f.injection,m=f.injection,h=t.slice(1);n(h);let g=[...c||e.getCurrentInjections()],_=[...i||[]];if(r===`overwrite`)g=g.filter(e=>e[0]!==d||e[1]!==p);else if(r===`skip`)_=_.filter(e=>e[0]!==d||e[1]!==p||e[2]!==m[2]);else if(r===`keep-both`){let e=[d,tp(d,p,g),m[2]];g=[...g,e],_=_.filter(e=>e[0]!==d||e[1]!==p||e[2]!==m[2])}if(h.length===0){u.current=!0;let t=o;a(null),s(null),l(null);try{let n=np(_,g,`skip`);e.setInjectionInput(n),e.setConfigInput(t),await e.generateNow(t,n,{pointsonly:!1}),await e.onComplete?.(t,n)}finally{u.current=!1}}else l(g),a(_)}}},[i,o,c,t,e]),p=O.useCallback(()=>{n([]),a(null),s(null),l(null)},[]),m=O.useCallback(()=>{P(`conflict_cancelled`,{remaining_count:t.length}),p(),e.setError?.(`Loading cancelled by user`)},[e,p,t.length]);return{currentConflict:O.useMemo(()=>r?{name:r.injection[1],type:r.injection[0]}:null,[r]),processInjectionsWithConflictResolution:d,handleConflictResolution:f,handleConflictCancel:m,clearConflicts:p}},ip=()=>O.useSyncExternalStore(ac,K),ap=u.button`
  display: inline-block;
  border: none;
  padding: ${X.buttonSizes.large.padding};
  margin: 0;
  text-decoration: none;
  background-color: ${X.colors.accent};
  border-radius: 0.25rem;
  transition:
    color 0.15s ease-in-out,
    background-color 0.15s ease-in-out,
    border-color 0.15s ease-in-out,
    box-shadow 0.15s ease-in-out;
  color: ${X.colors.white};
  font-family: ${X.fonts.body};
  font-size: ${X.buttonSizes.large.fontSize};
  cursor: pointer;
  text-align: center;
  -webkit-appearance: none;
  -moz-appearance: none;

  &:hover {
    background-color: ${X.colors.accentDark};
    border-color: ${X.colors.accentDarker};
  }

  &:active {
    transform: scale(0.98);
    outline: 2px solid ${X.colors.white};
    outline-offset: -5px;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,op=u(ap)`
  padding: ${X.buttonSizes.medium.padding};
  font-size: ${X.buttonSizes.medium.fontSize};
`,sp=u(ap)`
  padding: ${X.buttonSizes.small.padding};
  font-size: ${X.buttonSizes.small.fontSize};
`,cp=u(ap)`
  padding: ${X.buttonSizes.icon.padding};
  font-size: ${X.buttonSizes.icon.fontSize};
`,Q=({size:e=`large`,...t})=>{switch(e){case`icon`:return Y.jsx(cp,{...t});case`sm`:case`small`:return Y.jsx(sp,{...t});case`md`:case`medium`:return Y.jsx(op,{...t});default:return Y.jsx(ap,{...t})}},lp=({injectionName:e,injectionType:t,onResolve:n,onCancel:r,"data-testid":i})=>{let[a,o]=O.useState(!1),s=t.charAt(0).toUpperCase()+t.slice(1);return Y.jsx(up,{"data-testid":i,children:Y.jsxs(dp,{"data-testid":i&&`${i}-box`,children:[Y.jsxs(fp,{children:[s,` Conflict`]}),Y.jsxs(pp,{children:[`A `,t,` with the name `,Y.jsx(`strong`,{children:e}),` `,`already exists.`,Y.jsx(`br`,{}),`How would you like to resolve this conflict?`]}),Y.jsxs(mp,{children:[Y.jsx(hp,{type:`checkbox`,id:`apply-to-all`,checked:a,onChange:e=>o(e.target.checked),"data-testid":i&&`${i}-apply-to-all`,"aria-label":`Apply this choice to all conflicts`}),Y.jsx(gp,{$checked:a,onClick:()=>o(!a),role:`checkbox`,"aria-checked":a}),Y.jsx(`label`,{htmlFor:`apply-to-all`,children:`Apply to all conflicts`})]}),Y.jsxs(_p,{children:[Y.jsx(Q,{onClick:()=>n(`skip`,a),size:`medium`,"data-testid":i&&`${i}-skip`,"aria-label":`Skip this ${t}`,children:`Skip`}),Y.jsx(Q,{onClick:()=>n(`overwrite`,a),size:`medium`,"data-testid":i&&`${i}-overwrite`,"aria-label":`Overwrite existing ${t}`,children:`Overwrite`}),Y.jsx(Q,{onClick:()=>n(`keep-both`,a),size:`medium`,"data-testid":i&&`${i}-keep-both`,"aria-label":`Keep both ${t}s`,children:`Keep Both`})]}),Y.jsx(vp,{onClick:r,size:`small`,"data-testid":i&&`${i}-cancel`,"aria-label":`Cancel loading`,children:`Cancel`})]})})},up=u.div`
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
`,dp=u.div`
  background-color: ${X.colors.backgroundLight};
  border: 1px solid ${X.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
`,fp=u.h2`
  margin: 0 0 1rem 0;
  font-size: ${X.fontSizes.h3};
  color: ${X.colors.text};
`,pp=u.p`
  margin: 0 0 1.5rem 0;
  font-size: ${X.fontSizes.base};
  color: ${X.colors.textDark};
  line-height: 1.5;

  strong {
    color: ${X.colors.accent};
  }
`,mp=u.div`
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
  gap: 0.75rem;

  label {
    cursor: pointer;
    font-size: ${X.fontSizes.base};
    color: ${X.colors.textDark};
    user-select: none;
  }
`,hp=u.input`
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
`,gp=u.div`
  position: relative;
  width: 44px;
  height: 22px;
  background-color: ${e=>e.$checked?X.colors.accent:X.colors.backgroundLighter};
  border: 1px solid ${X.colors.border};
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
    background-color: ${X.colors.text};
    border-radius: 50%;
    transition: left 0.2s ease-in-out;
  }
`,_p=u.div`
  display: flex;
  gap: 0.75rem;
  justify-content: space-between;
  margin-bottom: 1rem;
`,vp=u(Q)`
  width: 100%;
  background-color: ${X.colors.backgroundLighter};
  color: ${X.colors.textDark};

  &:hover {
    background-color: ${X.colors.buttonHover};
  }
`,yp=u.h3`
  font-size: ${X.fontSizes.base};
  font-weight: ${X.fontWeights.semiBold};
  color: ${X.colors.white};
  margin: 1.5rem 0.5rem 1rem 0.5rem;
`,bp=u.div`
  display: flex;
  margin-left: 0.5rem;
  margin-left: 0.5rem;
  gap: 8px;
  margin-top: 0.5rem;
`,xp=u(wf)`
  flex-grow: 0;
  width: 34px;
  padding: 0;
`,Sp=u.div`
  display: flex;
  margin-left: 0.5rem;
  flex-direction: column;
  flex-grow: 1;
  gap: 0.5rem;
`,Cp=u.div`
  display: flex;
  margin-left: 0.5rem;
  border-bottom: 1px solid ${X.colors.border};
  margin-left: 0.5rem;
  gap: 16px;
`,wp=u.button`
  background: none;
  border: none;
  color: ${e=>e.$active?X.colors.text:X.colors.textDark};
  padding: 0.75rem 0;
  cursor: pointer;
  font-size: ${X.fontSizes.bodySmall};
  font-weight: ${X.fontWeights.semiBold};
  border-bottom: 2px solid
    ${e=>e.$active?X.colors.accent:`transparent`};
  transition: all 0.2s ease-in-out;

  &:hover {
    color: ${X.colors.text};
  }
`,Tp=({setInjectionToEdit:e,deleteInjection:t,injectionToEdit:n,onInjectionSelect:r,"data-testid":i})=>{let a=[],o=[],s=[],c=O.useRef(null),l=O.useRef(null),u=O.useCallback(e=>{l.current=e,e&&(e.setAttribute(`webkitdirectory`,``),e.setAttribute(`directory`,``))},[]),d=ip(),[f,p]=O.useState(`footprint`),[m,h]=O.useState(`footprints`),{currentConflict:g,processInjectionsWithConflictResolution:_,handleConflictResolution:v,handleConflictCancel:y}=rp({setInjectionInput:oc,setConfigInput:ed,generateNow:W,getCurrentInjections:()=>K()??[],setError:M});if(d&&Array.isArray(d)&&d.length>0){for(let[e,t]of d.entries())if(Tf(t)){let[n,r,i]=t,c=s;n===`footprint`?c=a:n===`outline`&&(c=o),c.push({key:e,type:n,name:r,content:i})}}let b=()=>{let t=d?.length||0,n={key:t,type:`footprint`,name:`custom_footprint_${t+1}`,content:`module.exports = {
  params: {
    designator: '',
  },
  body: p => \`\`
}`};P(`injection_created`,{injection_type:`footprint`}),e(n),r&&r()},x=()=>{let t=d?.length||0,n={key:t,type:`outline`,name:`custom_outline_${t+1}`,content:cd};P(`injection_created`,{injection_type:`outline`}),e(n),r&&r()},S=()=>{let t=d?.length||0,n={key:t,type:`template`,name:`custom_template_${t+1}`,content:`const m = require('makerjs')
const version = require('../../package.json').version

module.exports = {
    convert_outline: (model, layer) => {
        return \`\`;  // Return your converted outlines
    },
    body: params => {
        return \`\`;  // Add your template text here
    }
}`};P(`injection_created`,{injection_type:`template`}),e(n),r&&r()},C=e=>e.name.endsWith(`.js`)||f===`outline`&&e.name.endsWith(`.svg`),w=async e=>{let t=e.target.files;if(!t||t.length===0)return;let n=[];for(let e of t)if(C(e)){let t=await e.text(),r=e.name.replace(/\.(js|svg)$/,``);n.push([f,r,t])}n.length>0&&(P(`injection_uploaded`,{injection_type:f,source:`file`,file_count:n.length}),await _(n,L().configInput)),e.target.value=``},T=async e=>{let t=e.target.files;if(!t||t.length===0)return;let n=[];for(let e of t)if(C(e)){let t=await e.text(),r=e.webkitRelativePath.split(`/`);r.shift();let i=r.join(`/`).replace(/\.(js|svg)$/,``);n.push([f,i,t])}n.length>0&&(P(`injection_uploaded`,{injection_type:f,source:`folder`,file_count:n.length}),await _(n,L().configInput)),e.target.value=``},E=H(M,`Failed to load the custom libraries`);return Y.jsxs(Sp,{"data-testid":i,children:[g&&Y.jsx(lp,{injectionName:g.name,injectionType:g.type,onResolve:(e,t)=>{v(e,t).catch(H(M,`Failed to resolve the library conflict`))},onCancel:y,"data-testid":`conflict-resolution-dialog`}),Y.jsx(yp,{children:`Custom Libraries`}),Y.jsxs(Cp,{children:[Y.jsx(wp,{$active:m===`footprints`,onClick:()=>{h(`footprints`),p(`footprint`)},"data-testid":`tab-footprints`,children:`Footprints`}),V(`outlines`)&&Y.jsx(wp,{$active:m===`outlines`,onClick:()=>{h(`outlines`),p(`outline`)},"data-testid":`tab-outlines`,children:`Outlines`}),V(`templates`)&&Y.jsx(wp,{$active:m===`templates`,onClick:()=>{h(`templates`),p(`template`)},"data-testid":`tab-templates`,children:`Templates`})]}),m===`footprints`&&Y.jsxs(Y.Fragment,{children:[a.map(a=>Y.jsx(Cf,{injection:a,setInjectionToEdit:t=>{P(`injection_editor_opened`,{injection_type:t.type}),e(t),r&&r()},deleteInjection:t,previewKey:n.name,"data-testid":i&&`${i}-${a.name}`},a.key)),Y.jsxs(bp,{children:[Y.jsx(wf,{onClick:b,"data-testid":`add-footprint`,"aria-label":`Add new custom footprint`,title:`Add footprint`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`add`})}),Y.jsx(xp,{onClick:()=>{p(`footprint`),setTimeout(()=>c.current?.click(),0)},"data-testid":`load-footprint-files`,"aria-label":`Load custom footprint files`,title:`Load footprint files`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`upload_file`})}),Y.jsx(xp,{onClick:()=>{p(`footprint`),setTimeout(()=>l.current?.click(),0)},"data-testid":`load-footprint-folder`,"aria-label":`Load custom footprint folder`,title:`Load footprint folder`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`drive_folder_upload`})})]})]}),m===`outlines`&&V(`outlines`)&&Y.jsxs(Y.Fragment,{children:[o.map(a=>Y.jsx(Cf,{injection:a,setInjectionToEdit:t=>{P(`injection_editor_opened`,{injection_type:t.type}),e(t),r&&r()},deleteInjection:t,previewKey:n.name,"data-testid":i&&`${i}-${a.name}`},a.key)),Y.jsxs(bp,{children:[Y.jsx(wf,{onClick:x,"data-testid":`add-outline`,"aria-label":`Add new custom outline`,title:`Add outline`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`add`})}),Y.jsx(xp,{onClick:()=>{p(`outline`),setTimeout(()=>c.current?.click(),0)},"data-testid":`load-outline-files`,"aria-label":`Load custom outline files`,title:`Load outline files`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`upload_file`})}),Y.jsx(xp,{onClick:()=>{p(`outline`),setTimeout(()=>l.current?.click(),0)},"data-testid":`load-outline-folder`,"aria-label":`Load custom outline folder`,title:`Load outline folder`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`drive_folder_upload`})})]})]}),m===`templates`&&V(`templates`)&&Y.jsxs(Y.Fragment,{children:[s.map(a=>Y.jsx(Cf,{injection:a,setInjectionToEdit:t=>{P(`injection_editor_opened`,{injection_type:Sn(t.type)}),e(t),r&&r()},deleteInjection:t,previewKey:n.name,"data-testid":i&&`${i}-${a.name}`},a.key)),Y.jsxs(bp,{children:[Y.jsx(wf,{onClick:S,"data-testid":`add-template`,"aria-label":`Add new custom template`,title:`Add template`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`add`})}),Y.jsx(xp,{onClick:()=>{p(`template`),setTimeout(()=>c.current?.click(),0)},"data-testid":`load-template-files`,"aria-label":`Load custom template files`,title:`Load template files`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`upload_file`})}),Y.jsx(xp,{onClick:()=>{p(`template`),setTimeout(()=>l.current?.click(),0)},"data-testid":`load-template-folder`,"aria-label":`Load custom template folder`,title:`Load template folder`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`drive_folder_upload`})})]})]}),Y.jsx(`input`,{type:`file`,ref:c,onChange:e=>{w(e).catch(E)},accept:f===`outline`?`.js,.svg`:`.js`,multiple:!0,"aria-label":`Upload custom library files`,style:{display:`none`}}),Y.jsx(`input`,{type:`file`,ref:u,onChange:e=>{T(e).catch(E)},accept:f===`outline`?`.js,.svg`:`.js`,"aria-label":`Upload custom library folder`,style:{display:`none`}})]})},Ep=x(),em=u.img`
  filter: invert();
  -webkit-user-drag: none;
  -khtml-user-drag: none;
  -moz-user-drag: none;
  -o-user-drag: none;
  user-drag: none;
`,tm=u(Ep.PanZoom)`
  overflow: hidden;
  height: 100%;

  &:focus-visible {
    outline: none;
  }
`,nm=({svg:e,width:t,height:n,"aria-label":r,"data-testid":i})=>Y.jsx(tm,{enableBoundingBox:!0,minZoom:.8,maxZoom:5,"aria-label":r,"data-testid":i,children:Y.jsx(em,{width:t||`100%`,height:n||`100%`,src:`data:image/svg+xml;utf8,${encodeURIComponent(e)}`,alt:`Ergogen SVG Output preview`,draggable:`false`})}),rm=({content:e,language:t,className:n,height:r,options:i,"aria-label":a,"data-testid":o})=>Y.jsx(`div`,{className:n,"aria-label":a,"data-testid":o,children:Y.jsx(f,{height:r||`80vh`,language:t,value:e,theme:`ergogen-theme`,options:i||{readOnly:!0}})}),im=`modulepreload`,am={},om={},sm=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},cm=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e){return`/`+e}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return sm(am,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?om[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:im,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete om[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(om[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},lm=O.lazy(()=>cm(()=>import(`./PcbPreview-BKFZGZGQ.js`),__vite__mapDeps([0,1,2]))),um=O.lazy(()=>cm(()=>import(`./StlPreview-F5LraUTg.js`),__vite__mapDeps([3,1,2,4]))),dm=u.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: 100%;
  background-color: ${X.colors.background};
`,fm=u.img`
  width: 96px;
  height: 96px;
  opacity: 0.12;
  filter: grayscale(100%);
  -webkit-user-drag: none;
  user-drag: none;
`,pm=u.span`
  color: ${X.colors.textDarkest};
  font-size: ${X.fontSizes.sm};
  margin-top: 1rem;
  font-family: ${X.fonts.body};
  user-select: none;
`,mm=()=>Y.jsxs(dm,{children:[Y.jsx(fm,{src:`/ergogen.png`,alt:`Ergogen Logo`,draggable:`false`}),Y.jsx(pm,{children:`Loading preview...`})]}),hm=({previewExtension:e,previewContent:t,previewKey:n,width:r=`100%`,height:i=`100%`,className:a,"data-testid":o,"aria-label":s})=>!t||typeof t==`string`&&t===``||t instanceof ArrayBuffer&&t.byteLength===0||ArrayBuffer.isView(t)&&t.byteLength===0?Y.jsx(dm,{className:a,"data-testid":o,"aria-label":s,children:Y.jsx(fm,{src:`/ergogen.png`,alt:`Ergogen Logo`,draggable:`false`})}):Y.jsx(`div`,{className:a,"data-testid":o,"aria-label":s,children:(e=>{switch(e){case`svg`:return Y.jsx(nm,{svg:t,width:r,height:i,"aria-label":s||`SVG preview for ${n}`,"data-testid":o&&`${o}-svg`});case`yaml`:return Y.jsx(rm,{language:`yaml`,content:t,"aria-label":s||`YAML preview for ${n}`,"data-testid":o&&`${o}-yaml`});case`txt`:return Y.jsx(rm,{language:`text`,content:t,"aria-label":s||`Text preview for ${n}`,"data-testid":o&&`${o}-txt`});case`dsn`:case`ses`:return Y.jsx(rm,{language:`text`,content:t,"aria-label":s||`Text preview for ${n}`});case`jscad`:return Y.jsx(rm,{language:`javascript`,content:t,"aria-label":s||`JSCAD code preview for ${n}`,"data-testid":o&&`${o}-jscad-text`});case`kicad_pcb`:return Y.jsx(O.Suspense,{fallback:Y.jsx(mm,{}),children:Y.jsx(lm,{pcb:t,"aria-label":s||`PCB preview for ${n}`,"data-testid":o&&`${o}-pcb`})});case`stl`:return Y.jsx(O.Suspense,{fallback:Y.jsx(mm,{}),children:Y.jsx(um,{stl:t,"aria-label":s||`STL preview for ${n}`,"data-testid":o&&`${o}-stl`})});default:return`No preview available`}})(e)}),gm=({children:e,initialWidth:t=300,minWidth:n=10,maxWidth:r=`100%`,side:i=`left`,style:a,"data-testid":o})=>{let[s,c]=O.useState(t),l=O.useRef(!1),u=O.useRef(0),d=O.useRef(t),f=O.useRef(null),p=e=>{if(typeof e==`string`&&e.includes(`%`)){let t=parseFloat(e)/100;return window.innerWidth*t}return typeof e==`string`&&e.includes(`px`)?parseFloat(e):typeof e==`number`?e:1/0};O.useEffect(()=>{let e=e=>{if(!l.current)return;let t=i===`left`?e.clientX-u.current:u.current-e.clientX,a=d.current+t,o=p(r);c(Math.max(n,Math.min(a,o)))},t=()=>{l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)},a=e=>{if(!l.current)return;e.preventDefault();let t=e.touches[0];if(!t)return;let a=i===`left`?t.clientX-u.current:u.current-t.clientX,o=d.current+a,s=p(r);c(Math.max(n,Math.min(o,s)))},o=()=>{l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)};return window.addEventListener(`mousemove`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`touchmove`,a,{passive:!1}),window.addEventListener(`touchend`,o),window.addEventListener(`touchcancel`,o),()=>{window.removeEventListener(`mousemove`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`touchmove`,a),window.removeEventListener(`touchend`,o),window.removeEventListener(`touchcancel`,o),l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)}},[n,r,i]);let m=e=>{e.preventDefault(),e.stopPropagation();let t=`touches`in e?e.touches[0]:e;t&&(l.current=!0,d.current=s,u.current=t.clientX,document.body.style.cursor=`col-resize`,document.body.style.userSelect=`none`)};return Y.jsxs(_m,{ref:f,$side:i,style:{width:`${s}px`,...a},"data-testid":o,children:[e,Y.jsx(vm,{$side:i,onMouseDown:m,onTouchStart:m,"data-testid":o&&`${o}-resize-handle`})]})},_m=u.div`
  position: relative;
  flex-shrink: 0;
  flex-grow: 0;
  height: 100%;
  overflow: visible;
  border-right: ${e=>e.$side===`left`?`1px solid ${X.colors.border}`:`none`};
  border-left: ${e=>e.$side===`right`?`1px solid ${X.colors.border}`:`none`};

  @media (max-width: 639px) {
    width: 100% !important;
    border-right: none;
    border-left: none;
  }
`,vm=u.div`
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
  --active-color: ${X.colors.accent};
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
      ${X.colors.resizeHandleTint} 10%,
      transparent
    );
    transition:
      height 0.2s cubic-bezier(0.2, 1.7, 0.3, 1) var(--transition-delay),
      background-color 0.2s ease var(--transition-delay);
    pointer-events: none;
    box-shadow:
      0 -8px 0 0 ${X.colors.backgroundLight},
      0 8px 0 0 ${X.colors.backgroundLight};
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
`,ym={showSettings:!1,isBulkDownloadOpen:!1,showSideNav:!1,showConfig:!0,showDownloads:!0},bm=new Set,xm=e=>(bm.add(e),()=>{bm.delete(e)}),Sm=e=>{ym={...ym,...e};for(let e of bm)e()},Cm=e=>O.useSyncExternalStore(xm,()=>e(ym)),wm=(e,t)=>{if(t===null)return null;if(e===``)return t;if(typeof t!=`object`)return;let[n=``,...r]=e.split(`.`);return Object.prototype.hasOwnProperty.call(t,n)?wm(r.join(`.`),t[n]):void 0},Tm=new Map([[`raw`,`raw`],[`canonical`,`canonical`],[`demo.svg`,`demo`],[`points`,`points`],[`units`,`units`]]),Em=[[`outlines.`,`outline`],[`cases.`,`case`],[`pcbs.`,`pcb`]],eh=(e,t,n,r=``)=>{let i=t,a=n,o=null;(e||[`kicad_pcb`,`dsn`,`ses`].includes(a))&&(o=wm(i,e??{}))===void 0&&i!==`demo.svg`&&(i=`demo.svg`,a=`svg`,o=wm(i,e));let s=``;switch(a){case`svg`:case`kicad_pcb`:case`dsn`:case`ses`:s=typeof o==`string`?o:``;break;case`stl`:s=typeof o==`string`||o instanceof ArrayBuffer||ArrayBuffer.isView(o)?o:``;break;case`jscad`:s=typeof o?.jscad==`string`?o.jscad:``;break;case`yaml`:s=D.dump(o);break;case`txt`:s=r;break;default:s=``}return{key:i,extension:a,content:s}};function th(){if(typeof navigator<`u`){if(`userAgentData`in navigator&&navigator.userAgentData){let e=navigator.userAgentData;if(e.platform&&/mac/i.test(e.platform))return!0}if(/Mac|iPhone|iPad|iPod/i.test(navigator.userAgent))return!0}return!1}var nh=u.input.attrs(e=>({type:`text`,$size:e.$size||`0.5em`}))`
  font-size: ${X.fontSizes.base};
  background-color: ${X.colors.backgroundLighter};
  border: 1px solid ${X.colors.border};
  border-radius: 6px;
  padding: 0.75rem 1rem;
  color: ${X.colors.text};
  font-family: ${X.fonts.body};
  outline: none;
  transition: border-color 0.15s ease-in-out;
  /* here we use the dynamically computed prop */
  margin: ${e=>e.$size};

  &:focus {
    border-color: ${X.colors.accent};
  }

  &::selection {
    background-color: ${X.colors.accent};
    color: ${X.colors.white};
  }
`,rh=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`,ih=u.label`
  display: flex;
  flex-direction: column;
  flex: 1;
  cursor: ${e=>e.$disabled?`not-allowed`:`pointer`};
  user-select: none;
  text-align: left;
`,ah=u.span`
  color: ${X.colors.text};
  font-size: ${X.fontSizes.base};
  font-weight: ${X.fontWeights.semiBold};
`,oh=u.span`
  color: ${X.colors.textDarker};
  font-size: ${X.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,sh=u.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,ch=u.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: ${e=>e.$disabled?`not-allowed`:`pointer`};
  opacity: ${e=>e.$disabled?.5:1};
`,lh=u.input`
  opacity: 0;
  width: 0;
  height: 0;
`,uh=u.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?X.colors.accent:X.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,dh=u.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?`18px`:`2px`};
  width: 16px;
  height: 16px;
  background-color: ${X.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,fh=({optionId:e,label:t,description:n,setSelected:r,checked:i,disabled:a=!1,"aria-label":o})=>Y.jsxs(rh,{children:[Y.jsxs(ih,{htmlFor:e,$disabled:a,children:[Y.jsx(ah,{children:t}),n&&Y.jsx(oh,{children:n})]}),Y.jsx(sh,{children:Y.jsxs(ch,{$disabled:a,htmlFor:e,children:[Y.jsx(lh,{type:`checkbox`,id:e,checked:i,disabled:a,onChange:e=>r(e.target.checked),"data-testid":`option-${e}`,"aria-label":o}),Y.jsx(uh,{$checked:i}),Y.jsx(dh,{$checked:i})]})})]}),ph=u.button`
  background-color: transparent;
  transition:
    color 0.15s ease-in-out,
    background-color 0.15s ease-in-out,
    border-color 0.15s ease-in-out,
    box-shadow 0.15s ease-in-out;
  border: 1px solid ${X.colors.border};
  border-radius: 6px;
  color: ${X.colors.white};
  display: flex;
  align-items: center;
  padding: 8px 12px;
  text-decoration: none;
  cursor: pointer;
  font-size: ${X.fontSizes.bodySmall};
  line-height: 16px;
  gap: 6px;
  height: 34px;
  font-family: ${X.fonts.body};

  .material-symbols-outlined {
    font-size: ${X.fontSizes.iconMedium} !important;
  }

  &:hover,
  &.active {
    background-color: ${X.colors.buttonHover};
  }
`,mh=u.h4`
  font-size: ${X.fontSizes.sm};
  font-weight: ${X.fontWeights.semiBold};
  color: ${X.colors.textDarker};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 1.5rem 0.5rem 0.5rem 0.5rem;

  &:first-of-type {
    margin-top: 0.5rem;
  }
`,hh=u.div`
  background-color: ${X.colors.backgroundLight};
  border: 1px solid ${X.colors.border};
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  margin-bottom: 1rem;
  width: 100%;

  & > div {
    border-bottom: 1px solid ${X.colors.border};
    &:last-child {
      border-bottom: none;
    }
  }
`,gh=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`,_h=u.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  user-select: none;
  text-align: left;
`,vh=u.span`
  color: ${X.colors.text};
  font-size: ${X.fontSizes.base};
  font-weight: ${X.fontWeights.semiBold};
`,yh=u.span`
  color: ${X.colors.textDarker};
  font-size: ${X.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,bh=u(yh)`
  color: ${X.colors.warningDark};
`,xh=u.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,Sh=({isAvailable:e,isInstalled:t,isInstalling:n,onInstall:r})=>{let i,a;return t?(i=Y.jsx(yh,{children:`The application is installed and available offline.`}),a=Y.jsx(Q,{size:`sm`,disabled:!0,"data-testid":`pwa-installed-button`,children:`Installed`})):e?(i=Y.jsx(yh,{children:`Install the app locally to access it offline without network connectivity.`}),a=n?Y.jsx(Q,{size:`sm`,disabled:!0,"data-testid":`pwa-installing-button`,children:`Installing...`}):Y.jsx(Q,{size:`sm`,onClick:r,"data-testid":`pwa-install-button`,children:`Install App`})):(i=Y.jsx(bh,{children:`PWA installation is not supported by your browser or environment.`}),a=Y.jsx(Q,{size:`sm`,disabled:!0,"data-testid":`pwa-unavailable-button`,children:`Unavailable`})),Y.jsxs(gh,{children:[Y.jsxs(_h,{children:[Y.jsx(vh,{children:`Offline App`}),i]}),Y.jsx(xh,{children:a})]})},Ch=S(),wh=(e,t,n,r)=>{let i={config:e,...t&&t.length>0?{injections:t}:{},guiVersion:n||`0.23.21`,ergogenVersion:r||en(`github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935`)},a=JSON.stringify(i);return(0,Ch.compressToEncodedURIComponent)(a)},Th=e=>{let t=new URLSearchParams(window.location.search).get(`debug`)!==null;try{let n=(0,Ch.decompressFromEncodedURIComponent)(e),r;if(!n)return console.error(`[Share] DECODE_ERROR: Failed to decompress encoded string`),{success:!1,error:`DECODE_ERROR`,message:`The shared configuration link is invalid or corrupted. The encoded data could not be decompressed.`};try{r=JSON.parse(n)}catch(e){return console.error(`[Share] DECODE_ERROR: Failed to parse decompressed JSON`,{parseError:e,decompressedLength:n.length,decompressedPreview:n.substring(0,100)}),{success:!1,error:`DECODE_ERROR`,message:`The shared configuration link is invalid or corrupted. The decompressed data is not valid JSON.`}}if(!r||typeof r!=`object`||!(`config`in r)||typeof r.config!=`string`)return console.error(`[Share] VALIDATION_ERROR: Invalid object structure`,{parsed:r,hasConfig:r&&typeof r==`object`&&`config`in r,configType:r&&typeof r==`object`&&`config`in r?typeof r.config:`N/A`}),{success:!1,error:`VALIDATION_ERROR`,message:`The shared configuration link does not contain a valid configuration. The decoded data is missing required fields or has an invalid structure.`};let i=r;return i.guiVersion&&typeof i.guiVersion==`string`||(i.guiVersion=`0.9.0`),i.ergogenVersion&&typeof i.ergogenVersion==`string`||(i.ergogenVersion=`github:ergogen/ergogen#v4.2.1`),`injections`in i&&i.injections!==void 0&&(!Array.isArray(i.injections)||!i.injections.every(e=>Array.isArray(e)&&e.length===3&&typeof e[0]==`string`&&typeof e[1]==`string`&&typeof e[2]==`string`))?(console.error(`[Share] VALIDATION_ERROR: Invalid injections structure`,{injections:i.injections,isArray:Array.isArray(i.injections)}),{success:!1,error:`VALIDATION_ERROR`,message:`The shared configuration link contains invalid injections data. Injections must be an array of [type, name, content] tuples.`}):(t&&console.log(`[Share] DEBUG: Decoded configuration object`,{configLength:i.config.length,hasInjections:i.injections!==void 0,injectionsCount:i.injections?.length??0,fullObject:i}),{success:!0,config:i})}catch(e){return console.error(`[Share] DECODE_ERROR: Unexpected error during decoding`,{error:e,errorMessage:e instanceof Error?e.message:String(e),errorStack:e instanceof Error?e.stack:void 0}),{success:!1,error:`DECODE_ERROR`,message:`The shared configuration link is invalid or corrupted. An unexpected error occurred while decoding.`}}},Eh=e=>{let{config:t,injections:n,canonical:r}=e,i=n;r&&n&&n.length>0&&(i=ng(n,tg(r)));let a=wh(t,i&&i.length>0?i:void 0);return`${window.location.origin+window.location.pathname}#${a}`},eg=()=>{let e=window.location.hash;return!e||e.length<=1?null:Th(e.substring(1))},tg=e=>{let t=new Set,n=new Set,r=new Set;if(!e||typeof e!=`object`)return{footprints:t,templates:n,outlines:r};if(e.pcbs&&typeof e.pcbs==`object`){for(let r of Object.values(e.pcbs))if(r&&typeof r==`object`&&(typeof r.template==`string`&&n.add(r.template),r.footprints&&typeof r.footprints==`object`))for(let e of Object.values(r.footprints))e&&typeof e.what==`string`&&t.add(e.what)}if(e.outlines&&typeof e.outlines==`object`)for(let t of Object.values(e.outlines)){if(!t||typeof t!=`object`)continue;let e=Array.isArray(t)?t:Object.values(t);for(let t of e){let e=t;e&&typeof e.what==`string`&&r.add(e.what)}}return{footprints:t,templates:n,outlines:r}},ng=(e,t)=>!e||e.length===0?[]:e.filter(e=>{let[n,r]=e,i=e=>r!==void 0&&e.has(r);return n===`footprint`?i(t.footprints):n===`template`?i(t.templates):n!==`outline`||i(t.outlines)}),rg=async(e,t,n,r)=>{try{await navigator.clipboard.writeText(e),t(!0),r?.(),n.current&&clearTimeout(n.current),n.current=setTimeout(()=>{t(!1)},2500)}catch(i){console.error(`Failed to copy shareable URI to clipboard:`,i);try{let i=document.createElement(`textarea`);i.value=e,i.style.position=`fixed`,i.style.opacity=`0`,document.body.appendChild(i),i.select();let a=document.execCommand(`copy`);if(document.body.removeChild(i),!a){F(`The browser rejected the copy command`,!1,`share_dialog`,`SHARE_LINK_COPY_FAILED`);return}t(!0),r?.(),n.current&&clearTimeout(n.current),n.current=setTimeout(()=>{t(!1)},2500)}catch(e){F(e instanceof Error?e:String(e),!1,`share_dialog`,`SHARE_LINK_COPY_FAILED`)}}},ig=({config:e,injections:t,onClose:n,"data-testid":r})=>{let i=O.useMemo(()=>t||[],[t]),[a,o]=O.useState(1),[s,c]=O.useState(!0),[l,u]=O.useState(!1),[d,f]=O.useState(null),[p,m]=O.useState(``),[h,g]=O.useState([]),[_,v]=O.useState(!1),[y,b]=O.useState(!1),x=O.useRef(null),S=O.useRef(null);O.useEffect(()=>{if(!s||_||i.length===0||a!==1)return;u(!0),f(null);let t=ha();if(!t){f(`Could not initialize background worker.`),F(`The browser cannot start a worker`,!1,`share_dialog`,`GENERATION_WORKER_FAILED`),u(!1);return}let n=pa(t,`share-analysis-`),r=e=>{if(e.type===`success`){let{footprints:t,templates:n,outlines:r}=tg(e.results?.canonical),a=i.filter(Tf).map(([e,i,a])=>{let o;return o=e===`footprint`?t.has(i):e===`template`?n.has(i):e!==`outline`||r.has(i),{type:e,name:i,content:a,checked:o,isEligible:o}}).filter(e=>e.isEligible).map(({type:e,name:t,content:n,checked:r})=>({type:e,name:t,content:n,checked:r}));g(a),v(!0)}else{let t=e.error||`Failed to analyze configuration.`;f(t),F(t,!1,`share_dialog`,e.code)}u(!1),n.dispose()},o=e=>{e instanceof U&&e.reason===`cancelled`||(f(`Worker encountered an error during analysis.`),F(e instanceof Error?e.message:String(e),!1,`share_dialog`,`GENERATION_WORKER_FAILED`),u(!1),n.dispose())},{response:c}=n.request({type:`generate`,inputConfig:e,injectionInput:i,options:{debug:!0}});return c.then(r,o),n.dispose},[s,_,i,e,a]);let C=O.useRef(0);C.current=s?h.filter(e=>e.checked).length:0;let w=O.useCallback(e=>{P(`share_link_copied`,{has_injections:C.current>0,injections_count:C.current,source:e})},[]);O.useEffect(()=>{a===2&&p&&rg(p,b,S,()=>{w(`auto`)})},[p,a,w]),O.useEffect(()=>{let e=e=>{e.key===`Escape`&&n()};return window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`keydown`,e)}},[n]),O.useEffect(()=>{a===2&&x.current&&(x.current.focus(),x.current.select())},[a]),O.useEffect(()=>{let e=S;return()=>{e.current&&clearTimeout(e.current)}},[]);let T=e=>{g(t=>t.map((t,n)=>n===e?{...t,checked:!t.checked}:t))};return Y.jsx(ag,{"data-testid":r,onClick:e=>{e.target===e.currentTarget&&n()},children:Y.jsxs(og,{"data-testid":r&&`${r}-box`,onClick:e=>e.stopPropagation(),children:[Y.jsx(sg,{onClick:n,"data-testid":r&&`${r}-close`,"aria-label":`Close dialog`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})}),a===1?Y.jsxs(Y.Fragment,{children:[Y.jsx(cg,{children:`Share Configuration`}),Y.jsx(lg,{children:`Configure what content should be included when sharing your keyboard design.`}),Y.jsx(ug,{children:Y.jsxs(dg,{htmlFor:`include-libraries-toggle`,children:[Y.jsx(fg,{id:`include-libraries-toggle`,type:`checkbox`,checked:s,onChange:e=>{let t=e.target.checked;c(t),t||(u(!1),f(null))},"aria-label":`Include custom libraries`}),Y.jsx(pg,{$checked:s}),Y.jsx(`span`,{children:`Include custom libraries`})]})}),s&&Y.jsxs(Y.Fragment,{children:[l&&Y.jsxs(mg,{children:[Y.jsx(hg,{}),Y.jsx(`span`,{children:`Analyzing configuration...`})]}),d&&Y.jsx(gg,{children:d}),!l&&!d&&i.length===0&&Y.jsx(_g,{children:`No custom libraries loaded.`}),!l&&!d&&i.length>0&&h.length===0&&Y.jsx(_g,{children:`No custom footprints or libraries are used in this configuration.`}),!l&&!d&&h.length>0&&Y.jsx(vg,{children:h.map((e,t)=>Y.jsxs(yg,{children:[Y.jsx(bg,{id:`injection-${e.name}`,type:`checkbox`,checked:e.checked,onChange:()=>T(t),"aria-label":e.name}),Y.jsx(Sg,{$type:e.type,children:e.type}),Y.jsx(xg,{htmlFor:`injection-${e.name}`,children:e.name})]},`${e.type}-${e.name}`))})]}),Y.jsx(Tg,{children:Y.jsx(Cg,{onClick:()=>{let t=s?h.filter(e=>e.checked):[],n=Eh({config:e,injections:t.length>0?t.map(e=>[e.type,e.name,e.content]):void 0});m(n),o(2)},disabled:l,children:`Share`})})]}):Y.jsxs(Y.Fragment,{children:[Y.jsx(cg,{children:`Shareable Configuration Link`}),Y.jsx(lg,{children:`Share this link with others to let them view and use your keyboard configuration, including all of your custom footprints.`}),Y.jsxs(wg,{children:[Y.jsx(Eg,{ref:x,type:`text`,value:p,readOnly:!0,"data-testid":r&&`${r}-input`,"aria-label":`Share link`}),Y.jsx(Tg,{children:Y.jsxs(e_,{onClick:()=>{rg(p,b,S,()=>{w(`button`)})},"data-testid":r&&`${r}-copy`,"aria-label":y?`Link copied`:`Copy link`,children:[Y.jsx(`span`,{className:`material-symbols-outlined`,children:y?`check`:`content_copy`}),y?`Link copied`:`Copy link`]})})]})]})]})})},ag=u.div`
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
`,og=u.div`
  background-color: ${X.colors.backgroundLight};
  border: 1px solid ${X.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 600px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  position: relative;
`,sg=u.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: none;
  border: none;
  color: ${X.colors.textDark};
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
    font-size: ${X.fontSizes.iconLarge};
  }

  &:hover {
    background-color: ${X.colors.buttonHover};
    color: ${X.colors.text};
  }
`,cg=u.h2`
  margin: 0 0 1rem 0;
  font-size: ${X.fontSizes.h3};
  color: ${X.colors.text};
  padding-right: 3rem;
`,lg=u.p`
  margin: 0 0 1.5rem 0;
  font-size: ${X.fontSizes.base};
  color: ${X.colors.textDark};
  line-height: 1.5;
`,ug=u.div`
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
`,dg=u.label`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  user-select: none;
  font-family: ${X.fonts.body};
  font-size: ${X.fontSizes.base};
  color: ${X.colors.text};
`,fg=u.input`
  opacity: 0;
  width: 0;
  height: 0;
  position: absolute;
`,pg=u.span`
  position: relative;
  display: inline-block;
  width: 44px;
  height: 22px;
  background-color: ${e=>e.$checked?X.colors.accent:X.colors.backgroundLighter};
  border: 1px solid ${X.colors.border};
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
    background-color: ${X.colors.white};
    border-radius: 50%;
    transition: transform 0.2s ease;
    transform: ${e=>e.$checked?`translateX(22px)`:`translateX(0)`};
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
  }
`,mg=u.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 1.5rem 0;
  color: ${X.colors.textDark};
`,hg=u.div`
  width: 20px;
  height: 20px;
  border: 2px solid ${X.colors.border};
  border-top: 2px solid ${X.colors.accent};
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
`,gg=u.p`
  color: ${X.colors.error};
  font-size: ${X.fontSizes.sm};
  margin: 1rem 0;
  padding: 0.75rem;
  background-color: ${X.colors.errorDark}22;
  border: 1px solid ${X.colors.error};
  border-radius: 6px;
`,_g=u.p`
  color: ${X.colors.textDarker};
  font-size: ${X.fontSizes.sm};
  margin: 1rem 0;
  font-style: italic;
`,vg=u.div`
  max-height: 200px;
  overflow-y: auto;
  border: 1px solid ${X.colors.border};
  border-radius: 6px;
  background-color: ${X.colors.backgroundLighter};
  margin: 1rem 0 1.5rem 0;
  padding: 0.5rem;
`,yg=u.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem;
  border-radius: 4px;
  transition: background-color 0.15s ease;

  &:hover {
    background-color: ${X.colors.backgroundLight};
  }
`,bg=u.input`
  cursor: pointer;
  width: 16px;
  height: 16px;
  accent-color: ${X.colors.accent};
`,xg=u.label`
  cursor: pointer;
  flex: 1;
  color: ${X.colors.text};
  font-size: ${X.fontSizes.sm};
  user-select: none;
`,Sg=u.span`
  font-size: ${X.fontSizes.xs};
  font-weight: ${X.fontWeights.bold};
  padding: 2px 6px;
  border-radius: 4px;
  text-transform: uppercase;
  color: ${X.colors.white};
  background-color: ${e=>{switch(e.$type){case`footprint`:return X.colors.badgeFootprint;case`outline`:return X.colors.badgeOutline;case`template`:return X.colors.badgeTemplate;default:return X.colors.border}}};
`,Cg=u.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  background-color: ${X.colors.accent};
  border: none;
  border-radius: 6px;
  padding: 0.75rem 1.5rem;
  color: ${X.colors.white};
  font-family: ${X.fonts.body};
  font-size: ${X.fontSizes.base};
  font-weight: ${X.fontWeights.semiBold};
  cursor: pointer;
  transition:
    background-color 0.15s ease-in-out,
    transform 0.15s ease-in-out;
  margin-top: 1rem;

  &:hover {
    background-color: ${X.colors.accentDark};
  }

  &:active {
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,wg=u.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: stretch;
`,Tg=u.div`
  display: flex;
  justify-content: center;
  width: 100%;

  @media (min-width: 500px) {
    width: auto;
  }
`,Eg=u.input`
  flex: 1;
  background-color: ${X.colors.backgroundLighter};
  border: 1px solid ${X.colors.border};
  border-radius: 6px;
  padding: 0.75rem 1rem;
  color: ${X.colors.text};
  font-family: ${X.fonts.body};
  font-size: ${X.fontSizes.base};
  outline: none;
  transition: border-color 0.15s ease-in-out;

  &:focus {
    border-color: ${X.colors.accent};
  }

  &::selection {
    background-color: ${X.colors.accent};
    color: ${X.colors.white};
  }
`,e_=u.button`
  white-space: nowrap;
  flex-shrink: 0;
  width: 125px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  background-color: ${X.colors.accent};
  border: none;
  border-radius: 6px;
  padding: 0.75rem 1rem;
  color: ${X.colors.white};
  font-family: ${X.fonts.body};
  font-size: ${X.fontSizes.base};
  cursor: pointer;
  transition:
    background-color 0.15s ease-in-out,
    transform 0.15s ease-in-out;

  .material-symbols-outlined {
    font-size: ${X.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${X.colors.accentDark};
  }

  &:active {
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,t_=[{key:`trackWidthMm`,label:`Track width`},{key:`clearanceMm`,label:`Clearance`},{key:`viaDiameterMm`,label:`Via diameter`},{key:`viaDrillMm`,label:`Via drill`},{key:`edgeClearanceMm`,label:`Edge clearance`},{key:`holeClearanceMm`,label:`Hole clearance`},{key:`minNeckWidthMm`,label:`Min neck width`},{key:`minTrackWidthMm`,label:`Min track width`},{key:`minClearanceMm`,label:`Min clearance`},{key:`minViaDiameterMm`,label:`Min via diameter`},{key:`minViaDrillMm`,label:`Min via drill`}],n_=[{key:`maxPasses`,label:`Max passes`,min:1,max:2e3},{key:`timeLimitSeconds`,label:`Time limit (s)`,min:10,max:1800},{key:`seed`,label:`Seed`,min:0,max:0x7fffffff}],r_=e=>{let t=e.toFixed(2);return Number(t)===e?t:String(e)},i_=e=>({...Object.fromEntries(t_.map(({key:t})=>[t,r_(e[t])])),...Object.fromEntries(n_.map(({key:t})=>[t,String(e[t])])),extraRulesJson:e.extraRulesJson}),a_=e=>e.trim()===``?NaN:Number(e),o_=e=>Math.round(e*1e3),s_=e=>{let t={},n={};for(let{key:r,label:i}of t_){let a=a_(e[r]);Number.isFinite(a)&&o_(a)>=1?n[r]=a:t[r]=`${i} must be a number of at least 0.001 mm.`}for(let{key:r,label:i,min:a,max:o}of n_){let s=a_(e[r]);Number.isInteger(s)&&s>=a&&s<=o?n[r]=s:t[r]=`${i} must be a whole number from ${a} to ${o}.`}let{viaDrillMm:r,viaDiameterMm:i,minViaDrillMm:a,minViaDiameterMm:o}=n;r!==void 0&&i!==void 0&&o_(r)>=o_(i)&&(t.viaDrillMm=`The via drill must be smaller than the via diameter.`),a!==void 0&&o!==void 0&&o_(a)>=o_(o)&&(t.minViaDrillMm=`The min via drill must be smaller than the min via diameter.`);let{minNeckWidthMm:s,trackWidthMm:c}=n;s!==void 0&&c!==void 0&&s>c&&(t.minNeckWidthMm=`The min neck width must not be wider than the track width.`);let l=gi(e.extraRulesJson).error;return l!==void 0&&(t.extraRulesJson=l),Object.keys(t).length>0?{errors:t}:{settings:{...n,extraRulesJson:e.extraRulesJson},errors:t}},c_=u.p`
  margin: 0;
  padding: 0.75rem 1rem 0;
  color: ${X.colors.textDarker};
  font-size: ${X.fontSizes.sm};
  line-height: 1.4;
`,l_=u.h5`
  margin: 0;
  padding: 0.75rem 1rem 0;
  color: ${X.colors.text};
  font-size: ${X.fontSizes.sm};
  font-weight: ${X.fontWeights.semiBold};
`,u_=u.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
  gap: 0.75rem;
  padding: 0.5rem 1rem 0;
`,d_=u.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
`,f_=u.label`
  color: ${X.colors.textDark};
  font-size: ${X.fontSizes.sm};
`,p_=`
  box-sizing: border-box;
  width: 100%;
  padding: 0.35rem 0.5rem;
  border-radius: 4px;
  border: 1px solid ${X.colors.border};
  background-color: ${X.colors.background};
  color: ${X.colors.text};
  font-size: ${X.fontSizes.bodySmall};

  &[aria-invalid='true'] {
    border-color: ${X.colors.error};
  }
`,m_=u.input`
  ${p_}
`,h_=u.textarea`
  ${p_}
  min-height: 6rem;
  font-family: ${X.fonts.code};
  resize: vertical;
`,g_=u.span`
  color: ${X.colors.error};
  font-size: ${X.fontSizes.sm};
`,__=u.details`
  padding: 0.75rem 1rem 0;
  color: ${X.colors.textDark};
  font-size: ${X.fontSizes.sm};

  summary {
    cursor: pointer;
    color: ${X.colors.text};
    font-weight: ${X.fontWeights.semiBold};
  }

  ${d_} {
    margin-top: 0.5rem;
  }
`,v_=u.div`
  display: flex;
  justify-content: flex-end;
  padding: 0.75rem 1rem;
`,y_=u.button`
  background-color: ${X.colors.backgroundLighter};
  border: 1px solid ${X.colors.border};
  border-radius: 6px;
  color: ${X.colors.text};
  cursor: pointer;
  font-size: ${X.fontSizes.sm};
  padding: ${X.buttonSizes.small.padding};

  &:hover {
    background-color: ${X.colors.buttonHover};
  }
`,b_=({settings:e,onChange:t,onReset:n})=>{let[r,i]=O.useState(()=>i_(e)),a=O.useId(),{errors:o}=s_(r),s=(e,n)=>{let a={...r,[e]:n};i(a);let o=s_(a);o.settings&&t(o.settings)},c=()=>{i(i_(z)),n()},l=(e,t,n)=>{let i=`${a}-${e}`,c=`${i}-error`;return Y.jsxs(d_,{children:[Y.jsx(f_,{htmlFor:i,children:t}),Y.jsx(m_,{id:i,type:`number`,inputMode:`decimal`,min:n.min,max:n.max,step:n.step,value:r[e],"aria-invalid":o[e]!==void 0,"aria-describedby":o[e]?c:void 0,onChange:t=>s(e,t.target.value)}),o[e]&&Y.jsx(g_,{id:c,children:o[e]})]},e)},u=`${a}-extraRulesJson`;return Y.jsxs(hh,{children:[Y.jsx(c_,{children:`The rules of the routed tracks and vias. The defaults are the two-layer capabilities of JLCPCB.`}),Y.jsx(l_,{children:`Rules (mm)`}),Y.jsx(u_,{children:t_.map(({key:e,label:t})=>l(e,t,{min:.001,step:.01}))}),Y.jsx(l_,{children:`Router`}),Y.jsx(u_,{children:n_.map(({key:e,label:t,min:n,max:r})=>l(e,t,{min:n,max:r,step:1}))}),Y.jsxs(__,{children:[Y.jsx(`summary`,{children:`Advanced rules (JSON)`}),Y.jsxs(d_,{children:[Y.jsx(f_,{htmlFor:u,children:`Autorouter rule options laid over the rules above`}),Y.jsx(h_,{id:u,value:r.extraRulesJson,placeholder:`{"allowStackedVias": false}`,spellCheck:!1,"aria-invalid":o.extraRulesJson!==void 0,"aria-describedby":o.extraRulesJson?`${u}-error`:void 0,onChange:e=>s(`extraRulesJson`,e.target.value)}),o.extraRulesJson&&Y.jsx(g_,{id:`${u}-error`,children:o.extraRulesJson})]})]}),Y.jsx(v_,{children:Y.jsx(y_,{type:`button`,onClick:c,children:`Reset to JLCPCB Defaults`})})]})},x_=e(te()),S_=g(),C_=(e,t)=>{let n=t.replace(/[/\\?%*:|"<>]/g,`_`)||`Untitled`,r=n,i=1;for(;e.has(r);)r=`${n}_${i}`,i++;return e.add(r),r},w_=(e,t)=>{let n=new Map;for(let r of t){let[t=`footprint`,i,a=``]=r;if(i===void 0)continue;let o=`footprints`;t===`outline`?o=`outlines`:t===`template`&&(o=`templates`);let s=e.folder(o);if(s){let e=i.split(`/`),r=e.pop(),c=s,l=o;for(let t of e){let e=`${l}/${t}`,r=n.get(e);r||(r=c.folder(t)||c,n.set(e,r)),c=r,l=e}r&&c.file(`${r}${ld(t,a)}`,a)}}},T_=(e,t,n,r,i)=>{if(n.demo?.svg&&e.file(`demo.svg`,n.demo.svg),n.outlines){let t=null;for(let[i,a]of Object.entries(n.outlines))(r||!i.startsWith(`_`))&&(a.dxf||a.svg)&&(t||=e.folder(`outlines`))&&(a.dxf&&t.file(`${i}.dxf`,a.dxf),a.svg&&t.file(`${i}.svg`,a.svg))}if(n.pcbs&&Object.keys(n.pcbs).length>0){let t=e.folder(`pcbs`);if(t){for(let[e,r]of Object.entries(n.pcbs)){let n=e.endsWith(`.kicad_pcb`)?e:`${e}.kicad_pcb`;t.file(n,r)}if(r){for(let[e,r]of Object.entries(n.pcbDsns??{}))t.file(`${e}.dsn`,r);for(let[e,r]of Object.entries(n.pcbSess??{}))t.file(`${e}.ses`,r)}}}if(n.cases){let t=null;for(let[r,a]of Object.entries(n.cases)){let n=!!a.jscad,o=i&&!!a.stl;(n||o)&&(t||=e.folder(`cases`))&&(a.jscad&&t.file(`${r}.jscad`,a.jscad),o&&a.stl&&t.file(`${r}.stl`,a.stl))}}if(r){let r=e.folder(`debug`);if(r){r.file(`raw.txt`,t);for(let[e,t]of Object.entries(n))[`canonical`,`points`,`units`].includes(e)&&r.file(`${e}.yaml`,JSON.stringify(t,null,2))}}},E_=async(e,t)=>{let n=await e.generateAsync({type:`blob`,compression:`DEFLATE`,compressionOptions:{level:9}}),r=new Date().toISOString().replace(/[:.]/g,`-`).split(`T`)[0];(0,S_.saveAs)(n,`${t}-${r}.zip`)},e1=async(e,t,n,r,i)=>{let a=new x_.default;a.file(`config.yaml`,t);let o=a.folder(`outputs`);o&&T_(o,t,e,r,i),n&&n.length>0&&w_(a,n),await E_(a,`ergogen`)},t1=u.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${X.colors.accentSecondary};
  border-radius: 6px;
  padding: 0 0.5em;
  margin-left: 1em;
  font-family: ${X.fonts.body};
  font-size: ${X.fontSizes.bodySmall};
  height: 1.7em;
  min-width: 2.2em;
  color: ${X.colors.white};
  box-sizing: border-box;
  user-select: none;
`,n1=u.div`
  width: 100%;
  height: 3em;
  display: none;
  align-items: center;
  border-bottom: 1px solid ${X.colors.border};
  flex-direction: row;
  gap: 10px;
  padding: 0 1rem;
  flex-shrink: 0;

  @media (max-width: 639px) {
    display: flex;
    padding: 0 0.5rem;
  }
`,r1=u.div`
  flex-grow: 1;
`,i1=u(ph)`
  display: none;

  @media (max-width: 475px) {
    display: flex;
  }
`,a1=u.button`
  background-color: ${X.colors.accentSecondary};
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
  font-family: ${X.fonts.body};
  padding: 8px 12px !important;

  .material-symbols-outlined {
    font-size: ${X.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${X.colors.accentDark};
  }
`,o1=u.div`
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  width: 100%;
  flex-grow: 1;
`,s1=u.div`
  display: flex;
  gap: 10px;
  align-items: stretch;
  padding: 10px;

  @media (max-width: 639px) {
    display: none;
  }
`,c1=u.div`
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  height: 100%;
  overflow: hidden;
  padding: 0;
`,l1=u(hm)`
  height: 100%;
`,u1=u.div`
  height: 100%;
  overflow-y: auto;
`,d1=O.memo(u(sd)`
  position: relative;
  flex-grow: 1;
  min-height: 0;
`),f1=u.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
`,p1=u.div`
  height: 100%;
  overflow-y: auto;
  padding: 0.5rem;

  @media (min-width: 640px) {
    padding: 1rem;
  }
`,m1=u.p`
  margin: 0;
  padding: 0 1rem 0.75rem;
  color: ${X.colors.textDarker};
  font-size: ${X.fontSizes.sm};
  line-height: 1.4;
`,h1=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (min-width: 640px) {
    display: none;
  }
`,g1=u.button`
  background: none;
  border: none;
  color: ${X.colors.textDark};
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
    font-size: ${X.fontSizes.iconLarge};
  }

  &:hover {
    background-color: ${X.colors.buttonHover};
    color: ${X.colors.text};
  }

  @media (min-width: 640px) {
    display: none;
  }
`,_1=u.div`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100%;
  display: flex;
  flex-direction: row;

  @media (max-width: 639px) {
    width: ${e=>e.$fullWidth?`100%`:`auto`};
  }
`,v1=u.div`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100%;
`,y1=u.div`
  display: flex;
  height: 100%;
  min-height: 0;
  width: 100%;
`,b1=({pwaState:e})=>{let[t,n]=O.useState({key:`demo.svg`,extension:`svg`,content:``}),[r,i]=O.useState(!1),a=e=>{n(e),v||Sm({showDownloads:!1})},[o,s]=O.useState({key:-1,type:``,name:``,content:``}),[c,l]=O.useState(!1),[u,d]=O.useState(window.innerWidth<=639),{results:f}=sf(af(e=>e.results)),p=af(e=>e.resultsVersion),m=af(yo),g=ip(),_=Cm(e=>e.showSettings),v=Cm(e=>e.showConfig),y=Cm(e=>e.showDownloads),[b,x]=Z(`debug`),[S,C]=Z(`autoGen`),[w,T]=Z(`autoGen3D`),[E,ee]=Z(`kicanvasPreview`),[D,te]=Z(`stlPreview`),[k]=Z(`autorouting`),[ne,re]=Z(`autoroutingSettings`),[ie,ae]=Z(`sendUsageMetrics`);O.useEffect(()=>{let e=()=>{d(window.innerWidth<=639)};return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),h(th()?`meta+enter`:`ctrl+enter`,e=>{(e?.target)?.closest?.(`.monaco-editor`)||(P(`shortcut_used`,{action:`generate`}),W(L().realtimeConfigInput,K(),{pointsonly:!1,isManual:!0}).catch(H(M,`Failed to generate`)))},{enableOnFormTags:!0,preventDefault:!0,ignoreEventWhen:e=>!!e.target?.closest?.(`.monaco-editor`)}),O.useEffect(()=>{if(o.key===-1||o.name===``||o.content===``)return;let e=[o.type,o.name,o.content],t=[];Array.isArray(g)&&(t=[...g]);let n=t.length;if(n===0||n===o.key)t.push(e),s({...o,key:n});else{let n=t[o.key];if(!n||n[0]===o.type&&n[1]===o.name&&n[2]===o.content)return;t=t.map((t,n)=>n===o.key?e:t)}oc(t)},[g,o]);let oe=li(),A=eh(f,t.key,t.extension,oe),se=O.useRef(null),ce=!!f;O.useEffect(()=>{if(!ce){se.current=null;return}if(!A.key||!A.extension)return;let e=`${A.key}|${A.extension}`;se.current!==e&&(se.current=e,P(`preview_loaded`,{preview_type:A.extension,preview_kind:(e=>Tm.get(e)??Em.find(([t])=>e.startsWith(t))?.[1]??`other`)(A.key)}))},[A.key,A.extension,ce]);let le=e=>{let t={...o,name:e.target.value};s(t)},ue=e=>{if(Array.isArray(g)){if(P(`injection_deleted`,{injection_type:Sn(e.type)}),oc([...g].filter((t,n)=>n!==e.key)),o.key===e.key)s({key:-1,type:``,name:``,content:``});else if(o.key>=e.key){let e={...o,key:o.key-1};s(e)}}},de=()=>{P(`download_button_clicked`,{download_type:`yaml`,source:`editor`});let e=document.createElement(`a`),t=new Blob([L().realtimeConfigInput],{type:`text/yaml`});e.href=URL.createObjectURL(t),e.download=`config.yaml`,document.body.appendChild(e),e.click(),URL.revokeObjectURL(e.href),document.body.removeChild(e)},j=()=>{oe&&(P(`share_button_clicked`,{has_injections:!!g?.length,injections_count:g?.length||0,source:`subheader`}),i(!0))},fe=()=>{f&&oe&&!m&&(P(`archive_single_downloaded`,{has_injections:!!g?.length,injections_count:g?.length||0,stored_configs_count:L().configs.length,source:`subheader`}),e1(f,oe,g,b,D).catch(H(M,`Failed to create the archive`)))},N=()=>{W(oe,g,{pointsonly:!1,isManual:!0}).catch(H(M,`Failed to generate`))};return Y.jsxs(Y.Fragment,{children:[r&&Y.jsx(ig,{config:oe,injections:g||[],onClose:()=>i(!1)}),Y.jsxs(c1,{children:[!_&&Y.jsxs(n1,{children:[Y.jsx(ph,{className:v?`active`:``,onClick:()=>Sm({showConfig:!0}),"aria-label":`Show configuration panel`,"data-testid":`mobile-config-button`,children:`Config`}),Y.jsx(ph,{className:v?``:`active`,onClick:()=>Sm({showConfig:!1}),"aria-label":`Show outputs panel`,"data-testid":`mobile-outputs-button`,children:`Outputs`}),Y.jsx(r1,{}),v&&Y.jsxs(Y.Fragment,{children:[Y.jsx(a1,{onClick:N,"aria-label":`Generate configuration`,"data-testid":`mobile-generate-button`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`refresh`})}),Y.jsx(i1,{onClick:j,disabled:!oe,"aria-label":`Share configuration`,"data-testid":`mobile-share-button`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`share`})}),Y.jsx(ph,{onClick:de,"aria-label":`Download configuration`,"data-testid":`mobile-download-button`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`download`})})]}),!v&&Y.jsxs(Y.Fragment,{children:[Y.jsx(i1,{onClick:fe,disabled:m,"aria-label":`Download archive of all generated files`,"data-testid":`mobile-download-outputs-button`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`archive`})}),Y.jsx(ph,{onClick:()=>Sm({showDownloads:!y}),"aria-label":y?`Hide downloads panel`:`Show downloads panel`,"data-testid":`mobile-downloads-toggle-button`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:y?`expand_content`:`collapse_content`})})]})]}),Y.jsx(y1,{children:_?Y.jsxs(Y.Fragment,{children:[Y.jsx(gm,{initialWidth:Math.max(350,window.innerWidth*.15),minWidth:150,maxWidth:`70%`,side:`left`,"data-testid":`settings-panel`,style:{display:c&&u?`none`:void 0},children:Y.jsxs(p1,{children:[Y.jsxs(f1,{children:[Y.jsx(mh,{children:`General`}),Y.jsxs(hh,{children:[Y.jsx(fh,{optionId:`autogen`,label:`Auto-generate`,description:`Automatically generate new outputs and update previews on changes.`,setSelected:C,checked:S,"aria-label":`Enable auto-generate`}),Y.jsx(fh,{optionId:`autogen3d`,label:`Auto-generate PCB & 3D`,description:`Build 3D models and PCB files during generation (can be slow).`,setSelected:T,checked:w,"aria-label":`Enable auto-generate PCB and 3D (slow)`}),Y.jsx(fh,{optionId:`debug`,label:`Debug`,description:`Include debug files in the outputs.`,setSelected:x,checked:b,"aria-label":`Enable debug mode`})]}),Y.jsx(mh,{children:`Previews (Experimental)`}),Y.jsxs(hh,{children:[Y.jsx(fh,{optionId:`kicanvasPreview`,label:`KiCad Preview`,description:`Render interactive PCB layouts using KiCanvas.`,setSelected:ee,checked:E,"aria-label":`Enable KiCad preview (experimental)`}),Y.jsx(fh,{optionId:`stlPreview`,label:`STL Preview`,description:`Render 3D preview of generated cases.`,setSelected:te,checked:D,"aria-label":`Enable STL preview (experimental)`})]}),Y.jsx(mh,{children:`Experimental`}),Y.jsxs(hh,{children:[Y.jsx(fh,{optionId:`autorouting`,label:`Autorouting`,description:`Route the tracks of a KiCad 8 PCB in your browser, on demand, with the Autoroute button of the PCB in Outputs.`,setSelected:Cu,checked:k,"aria-label":`Enable autorouting (experimental)`}),k&&!w&&Y.jsx(m1,{children:`With Auto-generate PCB & 3D off, PCBs to route come only from Generate.`})]}),k&&Y.jsx(b_,{settings:ne,onChange:re,onReset:()=>re(z)}),Y.jsx(mh,{children:`Privacy`}),Y.jsx(hh,{children:Y.jsx(fh,{optionId:`sendUsageMetrics`,label:`Send Usage Metrics`,description:`Help improve Ergogen Web UI by sharing usage statistics and telemetry. Your configs are not sent.`,setSelected:ae,checked:ie,disabled:!1,"aria-label":`Send usage metrics`})}),e&&Y.jsxs(Y.Fragment,{children:[Y.jsx(mh,{children:`Offline`}),Y.jsx(hh,{children:Y.jsx(Sh,{isAvailable:e.isAvailable,isInstalled:e.isInstalled,isInstalling:e.isInstalling,onInstall:e.onInstall})})]})]}),Y.jsx(Tp,{setInjectionToEdit:s,deleteInjection:ue,injectionToEdit:o,onInjectionSelect:()=>l(!0),"data-testid":`injections-container`})]})}),Y.jsx(_1,{$fullWidth:c&&u,children:Y.jsxs(o1,{children:[u&&Y.jsxs(h1,{children:[Y.jsxs(yp,{as:`h4`,style:{marginTop:0},children:[o.type?o.type.charAt(0).toUpperCase()+o.type.slice(1):`Footprint`,` `,`name`]}),Y.jsx(g1,{onClick:()=>{l(!1),s({key:-1,type:``,name:``,content:``})},"aria-label":`Close editor`,"data-testid":`mobile-editor-close`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})})]}),!u&&Y.jsxs(yp,{as:`h4`,children:[o.type?o.type.charAt(0).toUpperCase()+o.type.slice(1):`Footprint`,` `,`name`]}),Y.jsx(nh,{value:o.name,onChange:le,disabled:o.key===-1,"aria-label":`${o.type?o.type.charAt(0).toUpperCase()+o.type.slice(1):`Footprint`} name`,"data-testid":`footprint-name-input`}),Y.jsxs(yp,{as:`h4`,children:[o.type?o.type.charAt(0).toUpperCase()+o.type.slice(1):`Footprint`,` `,`code`]}),Y.jsx(ud,{injection:o,setInjection:s,options:{readOnly:o.key===-1}})]})})]}):Y.jsxs(Y.Fragment,{children:[v&&Y.jsx(gm,{initialWidth:Math.max(200,window.innerWidth*.33),minWidth:250,maxWidth:`60%`,side:`left`,"data-testid":`config-panel`,children:Y.jsxs(o1,{children:[Y.jsx(d1,{"data-testid":`config-editor`}),Y.jsxs(s1,{children:[Y.jsx(wf,{onClick:N,"aria-label":`Generate configuration`,"data-testid":`generate-button`,children:Y.jsxs(`span`,{style:{display:`flex`,alignItems:`center`,width:`100%`,justifyContent:`center`},children:[Y.jsx(`span`,{children:`Generate`}),Y.jsx(t1,{children:Y.jsx(Y.Fragment,{children:Y.jsxs(`span`,{children:[th()?`⌘`:`Ctrl`,`\xA0⏎`]})})})]})}),Y.jsx(ph,{onClick:de,"aria-label":`Download configuration`,"data-testid":`download-config-button`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`download`})})]})]})}),Y.jsx(_1,{$fullWidth:!v,children:y?Y.jsxs(Y.Fragment,{children:[Y.jsx(v1,{children:Y.jsx(l1,{"data-testid":`${A.key}-file-preview`,previewExtension:A.extension,previewKey:`${A.key}-${p}`,previewContent:A.content})}),Y.jsx(gm,{initialWidth:Math.max(150,window.innerWidth*.15),minWidth:105,maxWidth:`30%`,side:`right`,"data-testid":`downloads-panel`,children:Y.jsx(u1,{children:Y.jsx(pf,{setPreview:a,previewKey:A.key,"data-testid":`downloads-container`})})})]}):Y.jsx(v1,{children:Y.jsx(l1,{"data-testid":`${A.key}-file-preview`,previewExtension:A.extension,previewKey:`${A.key}-${p}`,previewContent:A.content})})})]})})]})]})},x1=e=>`meta:
  engine: ${e}
units:
points:
  zones:
    matrix:
outlines:
pcbs:
cases:
`,S1={label:`Empty YAML configuration`,author:`ceoloide`,value:x1(`4.3.0`)},C1=[{label:`Empty configurations`,options:[S1]},{label:`Simple (points only)`,options:[{label:`Absolem`,author:`MrZealot`,value:`meta:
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
`}]}],w1=e=>{let t=D.load(e.value),n=t?.meta?.engine??t?.[`meta.engine`];return n===null?void 0:n},T1=(e,t=aa())=>{let n=w1(e);return n===void 0||typeof n==`string`&&sa(t,n)},E1=(e=aa())=>C1.map(t=>({...t,options:t.options.filter(t=>T1(t,e))})).filter(e=>e.options.length>0),e0=(e,t)=>{let n=`${t}/`,r=e;return r.startsWith(n)&&(r=r.substring(n.length)),r=r.replace(/\.(js|svg)$/,``)},t0=e=>{let t=e.file(`config.yaml`)||e.file(`config.yml`);if(!(t||=e.file(/^config\.(yaml|yml)$/i)[0]??null))throw Error(`The archive is missing a config.yaml file in the root directory.`);return t},n0=(e,t)=>{if(t&&e>52428800)throw Error(`File exceeds the maximum size limit of 50MB for archives (current size: ${(e/1048576).toFixed(1)}MB).`);if(!t&&e>0xa00000)throw Error(`File exceeds the maximum size limit of 10MB for text files (current size: ${(e/1048576).toFixed(1)}MB).`)},r0=(e,t,n)=>{let r=[];return e.forEach(e=>r.push([`footprint`,e.name,e.content])),t.forEach(e=>r.push([`outline`,e.name,e.content])),n.forEach(e=>r.push([`template`,e.name,e.content])),r},i0=async e=>{let t;try{t=await x_.default.loadAsync(e)}catch{throw Error(`The file appears to be corrupted. Please verify the file and try again.`)}let n=await t0(t).async(`string`),r=[],i=[];return t.forEach((e,t)=>{if(t.dir)return;let n=e.startsWith(`outlines/`)&&/\.(js|svg)$/.test(e);if(n||e.endsWith(`.js`)){if(e.startsWith(`footprints/`)){let n=t.async(`string`).then(t=>{let n=e0(e,`footprints`);r.push({type:`footprint`,name:n,content:t})});i.push(n)}else if(n&&V(`outlines`)){let n=t.async(`string`).then(t=>{let n=e0(e,`outlines`);r.push({type:`outline`,name:n,content:t})});i.push(n)}else if(e.startsWith(`templates/`)&&V(`templates`)){let n=t.async(`string`).then(t=>{let n=e0(e,`templates`);r.push({type:`template`,name:n,content:t})});i.push(n)}}}),await Promise.all(i),{config:n,injections:r}},a0=40,o0=3,$=class extends Error{constructor(e){super(e),this.name=`RateLimitError`}},s0=/^[A-Z][a-z]{2}, \d{2} [A-Z][a-z]{2} \d{4} \d{2}:\d{2}:\d{2} GMT$/,c0=e=>{let t=e?.trim()??``,n;if(/^\d+$/.test(t))n=Number(t);else if(s0.test(t))n=Math.ceil((Date.parse(t)-Date.now())/1e3);else return null;return n>0?n:null},l0=e=>{let[t,n]=e<60?[e,`second`]:e<3600?[Math.ceil(e/60),`minute`]:[Math.ceil(e/3600),`hour`];return`${t} ${n}${t===1?``:`s`}`},u0=(e,t)=>{let n=c0(t.headers.get(`Retry-After`));return`Too many requests to ${e}. Please wait${n===null?``:` ${l0(n)}`} and try again.`},d0=class extends Error{constructor(e){super(e),this.name=`NotFoundError`}},f0=/^https?:\/\//i,p0=/^[a-zA-Z0-9-]+\/[a-zA-Z0-9_.-]+$/,m0=e=>{let t=e.trim();return p0.test(t)?new URL(`https://github.com/${t}`):new URL(f0.test(t)?t:`https://${t}`)},h0=new class{providersByHostname=new Map;otherHostsProvider=null;register(e,t=[]){t.length===0&&(this.otherHostsProvider=e);for(let n of t)this.providersByHostname.set(n,e)}resolveHostname(e){return this.providersByHostname.get(e)??null}resolve(e){let t;try{t=m0(e).hostname}catch{return null}return this.resolveHostname(t)??(f0.test(e.trim())?this.otherHostsProvider:null)}},g0=e=>{let t=[],n=e.split(`
`),r={};for(let e of n){let n=e.trim();if(n.startsWith(`[submodule`))r.path&&r.url&&t.push({path:r.path,url:r.url}),r={};else{let e=n.indexOf(`=`);if(e!==-1){let t=n.substring(0,e).trim(),i=n.substring(e+1).trim();t===`path`?r.path=i:t===`url`&&(r.url=i)}}}return r.path&&r.url&&t.push({path:r.path,url:r.url}),t},_0=e=>/^[A-Za-z0-9_.-]+$/.test(e)&&e!==`.`&&e!==`..`,v0=e=>{let[t,n]=e;if(e.length!==2||!t||!n)return null;let r=n.replace(/\.git$/,``);return!_0(t)||!_0(r)?null:{owner:t,repo:r}},y0=/^ssh:\/\/[\w.-]+@([^/:]+)(?::\d+)?\/(.*)$/,b0=/^[\w.-]+@([^/:]+):(.*)$/,x0=(e,t)=>{let n=(t.startsWith(`ssh://`)?y0:b0).exec(t);if(!n)return null;let[,r,i]=n;if(!r||!i)return null;let a=v0(i.replace(/\/$/,``).split(`/`));if(!a)return null;let o=r.toLowerCase(),s=h0.resolveHostname(o);return s instanceof C0?{provider:s,host:void 0,...a}:e.host&&new URL(e.host).hostname===o?{...e,...a}:null},S0=(e,t)=>{if(t.startsWith(`ssh://`)||!t.includes(`://`)&&/^[^/]*:/.test(t))return x0(e,t);if(!t.startsWith(`./`)&&!t.startsWith(`../`)){let e=h0.resolve(t);if(!(e instanceof C0))return null;try{let{owner:n,repo:r,host:i}=e.parseUrl(t);return{provider:e,owner:n,repo:r,host:i}}catch{return null}}let n=[e.owner,e.repo],r=t.endsWith(`/`)?t.slice(0,-1):t;for(;r.startsWith(`./`)||r.startsWith(`../`);)if(r.startsWith(`./`))r=r.slice(2);else{if(n.pop()===void 0)return null;r=r.slice(3)}n.push(...r.split(`/`));let i=v0(n);return i&&{...e,...i}},C0=class{async fetchConfig(e){let t=this.parseUrl(e),{owner:n,repo:r,branch:i,filePath:a,isRepoRoot:o}=t,s=t.host;console.log(`[GitHub] Starting fetch of ${n}/${r}`);let c=()=>({footprints:[],outlines:[],templates:[],pinnedCommits:new Map}),l=async(e,t,i,a,o,c)=>{let{footprints:l,outlines:u,templates:d,pinnedCommits:f}=e;try{let e=g0(await this.fetchFileContent(n,r,`.gitmodules`,i,s));for(let t of e)if(t.path.includes(a)||t.path.includes(o)&&V(`outlines`)||t.path.includes(c)&&V(`templates`)){let e=t.path.includes(o),i=t.path.includes(c),p=e?o:i?c:a,m=e?u:i?d:l,h=t.path.substring(t.path.indexOf(p)+p.length+1),g=S0({provider:this,owner:n,repo:r,host:s},t.url);if(!g){console.warn(`Skipped submodule ${t.path}: the app cannot read its URL`);continue}let _=t=>g.provider.fetchFootprintsFromDirectory(g.owner,g.repo,``,t,e?[`.js`,`.svg`]:[`.js`],g.host),v=f.get(t.path),y=[],b=`the listing of its folder gives no pinned commit`;if(v)try{y=await _(v),b=`no file loaded at its pinned commit ${v}`}catch(e){if(e instanceof $)throw e;b=e instanceof d0?`its repository has no commit ${v}`:`the read at its pinned commit ${v} failed with ${e}`}let x=``;if(y.length)x=`at its pinned commit ${v}`;else for(let e of[`main`,`master`])try{y=await _(e),x=`from its branch ${e}, because ${b}`;break}catch(n){if(n instanceof $)throw n;if(!(n instanceof d0)||e===`master`){console.warn(`Failed to fetch submodule footprints of ${t.path}`);break}}x&&console.log(`[GitHub] Read submodule ${t.path} ${x}`);let S=y.map(e=>({name:h?`${h}/${e.name}`:e.name,content:e.content}));m.push(...S)}}catch(e){if(e instanceof $)throw e}};if(!o){if(!a)throw Error(`Invalid URL. File path not specified.`);let e=await this.fetchFileContent(n,r,a,i,s);n0(e.length,!1);let t=a.split(`/`).pop()||``;if(t!==`config.yaml`&&t!==`config.yml`)return{config:e,footprints:[],outlines:[],templates:[],configPath:t};let o=c(),{footprints:u,outlines:d,templates:f,pinnedCommits:p}=o,m=a.substring(0,a.lastIndexOf(`/`)),h=m?`${m}/footprints`:`footprints`,g=m?`${m}/outlines`:`outlines`,_=m?`${m}/templates`:`templates`;try{let e=await this.fetchFootprintsFromDirectory(n,r,h,i,[`.js`],s,p);u.push(...e)}catch(e){if(e instanceof $)throw e}if(V(`outlines`))try{let e=await this.fetchFootprintsFromDirectory(n,r,g,i,[`.js`,`.svg`],s,p);d.push(...e)}catch(e){if(e instanceof $)throw e}if(V(`templates`))try{let e=await this.fetchFootprintsFromDirectory(n,r,_,i,[`.js`],s,p);f.push(...e)}catch(e){if(e instanceof $)throw e}return await l(o,m,i,h,g,_),{config:e,footprints:u,outlines:d,templates:f,configPath:t}}let u=async e=>{let t=c(),{footprints:i,outlines:a,templates:o,pinnedCommits:u}=t,d=``,f=``,p=!0;try{d=await this.fetchFileContent(n,r,`config.yaml`,e,s),f=``}catch(t){if(t instanceof $)throw t;try{d=await this.fetchFileContent(n,r,`config.yml`,e,s),f=``}catch(t){if(t instanceof $)throw t;try{d=await this.fetchFileContent(n,r,`ergogen/config.yaml`,e,s),f=`ergogen`}catch(t){if(t instanceof $)throw t;try{d=await this.fetchFileContent(n,r,`ergogen/config.yml`,e,s),f=`ergogen`}catch(t){if(t instanceof $)throw t;let{configYamls:i,anyYamls:a}=await this.bfsForYamlFiles(n,r,e,s),o=i[0]??a[0];if(o===void 0)throw Error(`No YAML configuration files found in repository`);d=await this.fetchFileContent(n,r,o,e,s),f=o.includes(`/`)?o.substring(0,o.lastIndexOf(`/`)):``,p=i.length>0}}}}if(n0(d.length,!1),!p)return{config:d,footprints:[],outlines:[],templates:[],configPath:f};let m=f?`${f}/footprints`:`footprints`,h=f?`${f}/outlines`:`outlines`,g=f?`${f}/templates`:`templates`;try{let t=await this.fetchFootprintsFromDirectory(n,r,m,e,[`.js`],s,u);i.push(...t)}catch(e){if(e instanceof $)throw e}if(V(`outlines`))try{let t=await this.fetchFootprintsFromDirectory(n,r,h,e,[`.js`,`.svg`],s,u);a.push(...t)}catch(e){if(e instanceof $)throw e}if(V(`templates`))try{let t=await this.fetchFootprintsFromDirectory(n,r,g,e,[`.js`],s,u);o.push(...t)}catch(e){if(e instanceof $)throw e}return await l(t,f,e,m,h,g),{config:d,footprints:i,outlines:a,templates:o,configPath:f}};if(i!==`main`)return await u(i);try{return await u(`main`)}catch(e){if(e instanceof $)throw e;return await u(`master`)}}async fetchFootprintsFromDirectory(e,t,n,r,i,a,o){let s=[],c=async l=>{try{let u=await this.listDirectory(e,t,l,r,a);for(let d of u){let u=d.path.startsWith(l)?d.path:l?`${l}/${d.path}`:d.path;if(d.type===`file`){if(i.some(e=>d.name.endsWith(e)))try{let i=await this.fetchFileContent(e,t,u,r,a),o=n?u.slice(n.length+1).replace(/\.[^/.]+$/,``):u.replace(/\.[^/.]+$/,``);console.log(`[GitHub] Loaded footprint: ${o}`),s.push({name:o,content:i})}catch(e){if(e instanceof $)throw e;let t=e;console.warn(`Failed to fetch file content: ${u}`,t.stack||t)}}else d.type===`dir`?await c(u):d.type===`submodule`&&o?.set(u,d.commit)}}catch(e){if(e instanceof $||l===n)throw e}};return await c(n),s}async bfsForYamlFiles(e,t,n,r){let i=[],a=[],o=[{path:``,depth:0}],s=new Set,c=0;for(;o.length>0&&c<a0;){let{path:l,depth:u}=o.shift();if(!s.has(l)){s.add(l);try{c++;let s=await this.listDirectory(e,t,l,n,r);for(let e of s)if(e.type===`file`){let t=e.name.toLowerCase();(t.endsWith(`.yaml`)||t.endsWith(`.yml`))&&!t.startsWith(`.`)&&t.replace(/\.(yaml|yml)$/,``)!==`metadata`&&t.replace(/\.(yaml|yml)$/,``)!==`virtual_env`&&(e.name===`config.yaml`||e.name===`config.yml`?i.push(e.path):a.push(e.path))}else e.type===`dir`&&u<o0&&(e.name.startsWith(`.`)||o.push({path:e.path,depth:u+1}));if(i.length>0)break;let d=o[0];if(a.length>0&&(!d||d.depth>u))break}catch(e){if(e instanceof $)throw e}}}return{configYamls:i,anyYamls:a}}},w0=(e,t)=>{if(!e)return{isLimitExceeded:!1,error:null};if(t.includes(`raw.githubusercontent.com`))return e.status===429?(console.warn(`[GitHub] Raw content rate limit exceeded (429). Please wait 30 minutes and try again.`),{isLimitExceeded:!0,error:`You've reached your hourly request allowance for loading content from GitHub. Please wait 30 minutes and try again.`}):{isLimitExceeded:!1,error:null};let n=e.headers?.get(`X-RateLimit-Limit`)||`unknown`,r=e.headers?.get(`X-RateLimit-Remaining`)||`unknown`,i=e.headers?.get(`X-RateLimit-Used`)||`unknown`,a=e.headers?.get(`X-RateLimit-Reset`)||`unknown`;if(console.log(`[GitHub Rate Limit] Limit: ${n}, Remaining: ${r}, Used: ${i}, Reset: ${a}`),e.status===429)return{isLimitExceeded:!0,error:u0(`api.github.com`,e)};if(e.status===403&&r===`0`)return console.warn(`[GitHub] Rate limit exceeded. Please wait and try again in about an hour.`),{isLimitExceeded:!0,error:`Cannot load from GitHub right now. You've used your hourly request allowance. Please wait about an hour and try again.`};if(r!==`unknown`&&n!==`unknown`){let e=parseInt(n),t=parseInt(r),i=(e-t)/e*100;if(i>=80&&t>0)return console.warn(`[GitHub] Approaching rate limit: ${i.toFixed(1)}% used`),{isLimitExceeded:!1,error:`Loading from GitHub may become unavailable soon. You've used most of your hourly request allowance. This will reset within an hour.`}}return{isLimitExceeded:!1,error:null}},T0=class extends C0{rateLimitWarning=null;parseUrl(e){let t=`main`,n,r=m0(e).pathname.split(`/`).filter(Boolean),[i,a]=r;if(!i||!a)throw Error(`Invalid GitHub URL. Must contain owner and repository.`);let o=a,s=r.length===2||r.length===4&&r[2]===`tree`;return s?r.length===4&&(t=r[3]??t):r[2]===`blob`||r[2]===`tree`?(t=r[3]??t,n=r.slice(4).join(`/`)):n=r.slice(2).join(`/`),o.endsWith(`.git`)&&(o=o.slice(0,-4)),{owner:i,repo:o,branch:t,filePath:n,isRepoRoot:s}}async fetchFileContent(e,t,n,r){let i=`https://raw.githubusercontent.com/${e}/${t}/${r}/${n}`,a=await fetch(i);if(this.checkRateLimits(a,i),!a.ok)throw Error(`Failed to fetch file content from GitHub: ${a.status}`);return await a.text()}async listDirectory(e,t,n,r){let i=`https://api.github.com/repos/${e}/${t}/contents/${n}?ref=${r}`,a=await fetch(i);if(this.checkRateLimits(a,i),!a.ok){let e=`Failed to list directory from GitHub: ${a.status}`;throw a.status===404?new d0(e):Error(e)}let o=await a.json(),s=[];if(Array.isArray(o))s=o;else if(o&&typeof o==`object`&&`tree`in o&&Array.isArray(o.tree))s=o.tree;else throw Error(`Target path is not a directory`);return s.map(e=>{let t=e.name||e.path.split(`/`).pop()||``;return e.type===`file`&&e.download_url===null?{name:t,path:e.path,type:`submodule`,commit:e.sha}:{name:t,path:e.path,type:e.type===`tree`?`dir`:e.type===`blob`?`file`:e.type}})}checkRateLimits(e,t){let n=w0(e,t);if(n.error&&!this.rateLimitWarning&&(this.rateLimitWarning=n.error),n.isLimitExceeded)throw new $(n.error||`Rate limit exceeded`)}async fetchConfig(e){this.rateLimitWarning=null;let t=await super.fetchConfig(e);return this.rateLimitWarning&&(t.rateLimitWarning=this.rateLimitWarning),t}};h0.register(new T0,[`github.com`,`www.github.com`]);var E0=async e=>{let t=h0.resolve(e);if(!t)throw Error(`Unsupported repository provider URL`);return t.fetchConfig(e)};function ev(e){return e.get(`github`)||e.get(`codeberg`)||e.get(`forgejo`)||e.get(`gitea`)||null}var tv=`Forgejo/Gitea requires a URL including the host (e.g., host/owner/repo)`;function nv(e,t){let n=t.trim();if(n.includes(`://`)||n.includes(`github.com`)||n.includes(`codeberg.org`))return{url:n};switch(e){case`github`:return{url:`https://github.com/${n}`};case`codeberg`:return{url:`https://codeberg.org/${n}`};case`forgejo`:{let e=n.split(`/`);return e.length>=2&&e[0]?.includes(`.`)?{url:`https://${n}`}:{error:tv}}}}var rv=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=e=>{e.target?.result&&typeof e.target.result==`string`?t(e.target.result):n(Error(`Failed to read file as text`))},r.onerror=()=>n(Error(`Failed to read file`)),r.readAsText(e)}),iv=async e=>{let t=e.name.toLowerCase().split(`.`).pop(),n=t===`zip`||t===`ekb`;if(n0(e.size,n),t===`yaml`||t===`yml`||t===`json`)return{config:await rv(e),footprints:[],outlines:[],templates:[]};if(n){let t=await i0(await e.arrayBuffer()),n=t.injections.filter(e=>e.type===`footprint`).map(e=>({name:e.name,content:e.content})),r=t.injections.filter(e=>e.type===`outline`).map(e=>({name:e.name,content:e.content})),i=t.injections.filter(e=>e.type===`template`).map(e=>({name:e.name,content:e.content}));return{config:t.config,footprints:n,outlines:r,templates:i}}throw Error(`Unsupported file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb`)},av=u.div`
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top: 3px solid ${X.colors.accent};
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
`,ov=u.div`
  background-color: ${X.colors.background};
  color: ${X.colors.white};
  flex-grow: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  position: relative;
  transition: border-color 0.2s ease;

  ${e=>e.$isDragging&&`
    border: 3px dashed ${X.colors.accent};
    border-radius: 8px;
  `}
`,sv=u.div`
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
`,cv=u.div`
  background-color: ${X.colors.backgroundLight};
  border: 3px dashed ${X.colors.accent};
  border-radius: 8px;
  padding: 2rem;
  font-size: ${X.fontSizes.h3};
  color: ${X.colors.text};
  text-align: center;
`,lv=u.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;

  @media (max-width: 640px) {
    padding: 1rem 0.5rem;
  }
`,uv=u.h1`
  font-size: ${X.fontSizes.h1};
  text-align: center;
  margin-bottom: 1rem;
`,dv=u.p`
  font-size: ${X.fontSizes.lg};
  text-align: center;
  margin-bottom: 3rem;
  color: ${X.colors.textDark};
`,fv=u.div`
  display: flex;
  gap: 2rem;
  margin-bottom: 3rem;
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: 900px) {
    flex-direction: column;
    gap: 1.5rem;
  }
`,pv=u.div`
  background-color: ${X.colors.backgroundLight};
  padding: 2rem;
  border-radius: 8px;
  border: 1px solid ${X.colors.border};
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
    color: ${X.colors.textDarker};
    margin-bottom: 1.5rem;
    flex-grow: 1;
  }
`,mv=u.div`
  display: flex;
  gap: 0.5rem;
  width: 100%;
  min-width: 0;

  button {
    flex-shrink: 0;
  }
`,hv=u.div`
  display: flex;
  align-items: stretch;
  flex: 1;
  min-width: 0;
  background-color: ${X.colors.backgroundLighter};
  border: 1px solid ${X.colors.border};
  border-radius: 6px;
  box-sizing: border-box;
  transition: border-color 0.15s ease-in-out;

  &:focus-within {
    border-color: ${X.colors.accent};
  }
`,gv=u.div`
  position: relative;
  display: flex;
  align-items: center;
  flex-shrink: 0;
  user-select: none;
`,_v=u.button`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  background: transparent;
  border: none;
  padding: 0 0.5rem 0 0.75rem;
  cursor: pointer;
  height: 100%;
  color: ${X.colors.white};

  transition: background-color 0.15s ease-in-out;
  border-top-left-radius: 5px;
  border-bottom-left-radius: 5px;

  &:hover {
    background-color: ${X.colors.buttonHover};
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
    color: ${X.colors.textDarker};
    display: block;
    margin-right: -0.15rem;
  }
`,vv=u.div`
  width: 1px;
  background-color: ${X.colors.border};
  margin: 0.75rem 0;
  flex-shrink: 0;
`,yv=u.input`
  flex: 1;
  min-width: 0;
  background: transparent;
  border: none;
  padding: 1rem 1rem 1rem 0.5rem;
  color: ${X.colors.text};
  font-family: ${X.fonts.body};
  font-size: ${X.fontSizes.base};
  outline: none;

  &::selection {
    background-color: ${X.colors.accent};
    color: ${X.colors.white};
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
`,bv=u.div`
  position: absolute;
  top: 105%;
  left: 0;
  background-color: ${X.colors.backgroundLight};
  border: 1px solid ${X.colors.border};
  border-radius: 6px;
  padding: 0.25rem 0;
  min-width: 130px;
  z-index: 105;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
`,xv=u.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 0.75rem;
  font-size: ${X.fontSizes.bodySmall||`13px`};
  color: ${({$active:e})=>e?X.colors.white:X.colors.textDark};
  background-color: ${({$active:e})=>e?X.colors.accent:`transparent`};
  cursor: pointer;

  &:hover,
  &:focus-visible {
    background-color: ${({$active:e})=>e?X.colors.accent:X.colors.backgroundLighter};
    color: ${X.colors.white};
  }

  svg {
    width: 16px;
    height: 16px;
    color: currentColor;
    display: block;
  }
`,Sv=u(Q)`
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

  ${av} {
    margin-right: 0;
  }
`,Cv=u.input`
  display: none;
`,wv=u.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
`,Tv=u.div`
  background-color: ${X.colors.backgroundLight};
  border-radius: 8px;
  border: 1px solid ${X.colors.border};
  cursor: pointer;
  transition:
    transform 0.2s,
    box-shadow 0.2s;
  overflow: hidden;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  }
`,Ev=u.img`
  width: 100%;
  height: 150px;
  object-fit: contain;
  padding: 8px;
  box-sizing: border-box;
  background-color: ${X.colors.backgroundLighter};
`,ey=u.div`
  padding: 1rem;
  font-weight: ${X.fontWeights.semiBold};
  text-align: center;
`,ty=u.div`
  width: 100%;
  height: 150px;
  padding: 8px;
  box-sizing: border-box;
  background-color: ${X.colors.backgroundLighter};
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }
`,ny=u.div`
  width: 100%;
  height: 150px;
  box-sizing: border-box;
  background-color: ${X.colors.backgroundLighter};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${X.colors.textDarker};

  .material-symbols-outlined {
    font-size: 4rem;
  }
`,ry=({latestConfigs:e,onSelectSavedConfig:t,examples:n,onSelectExample:r})=>Y.jsxs(Y.Fragment,{children:[e.length>0&&Y.jsxs(Y.Fragment,{children:[Y.jsx(`h2`,{style:{textAlign:`center`,marginBottom:`2rem`,fontSize:X.fontSizes.h2},children:`Pick up where you left`}),Y.jsx(wv,{style:{marginBottom:`3rem`},children:e.map(e=>Y.jsxs(Tv,{onClick:()=>{t(e.id)},"aria-label":`Load ${e.name} configuration`,"data-testid":`saved-config-${e.name.toLowerCase().replace(/\s+/g,`-`)}`,children:[e.previewSvg?Y.jsx(ty,{dangerouslySetInnerHTML:{__html:e.previewSvg}}):Y.jsx(ny,{children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`keyboard_off`})}),Y.jsx(ey,{children:e.name})]},e.id))})]}),n.length>0&&Y.jsxs(Y.Fragment,{children:[Y.jsx(`h2`,{style:{textAlign:`center`,marginBottom:`2rem`,fontSize:X.fontSizes.h2},children:`Or start from an example`}),Y.jsx(wv,{children:n.map(e=>Y.jsxs(Tv,{onClick:()=>{r(e.value)},"aria-label":`Load ${e.label} example`,"data-testid":`example-${e.label.toLowerCase().replace(/\s+/g,`-`)}`,children:[Y.jsx(Ev,{src:`/images/previews/${e.label.toLowerCase().replace(/[\s()]/g,`_`)}.svg`,alt:`${e.label} preview`}),Y.jsx(ey,{children:e.label})]},e.label))})]})]}),iy=()=>Y.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`16`,height:`16`,fill:`currentColor`,className:`bi bi-github`,viewBox:`0 0 98 96`,children:Y.jsx(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z`,fill:`currentColor`})}),ay=[{value:`github`,name:`GitHub`,Icon:iy},{value:`codeberg`,name:`Codeberg`,Icon:()=>Y.jsxs(`svg`,{width:`16`,height:`16`,viewBox:`0 0 4.2333332 4.2333335`,version:`1.1`,fill:`currentColor`,children:[Y.jsxs(`defs`,{children:[Y.jsxs(`linearGradient`,{id:`linearGradient6924-6`,children:[Y.jsx(`stop`,{style:{stopColor:`#ffffff`,stopOpacity:0},offset:`0`}),Y.jsx(`stop`,{offset:`0.49517274`,style:{stopColor:`#ffffff`,stopOpacity:.3}}),Y.jsx(`stop`,{style:{stopColor:`#ffffff`,stopOpacity:.3},offset:`1`})]}),Y.jsx(`linearGradient`,{id:`linearGradient6918-3`,x1:`42519.285`,y1:`-7078.7891`,x2:`42575.336`,y2:`-6966.9307`,gradientUnits:`userSpaceOnUse`,href:`#linearGradient6924-6`})]}),Y.jsxs(`g`,{transform:`matrix(0.06551432,0,0,0.06551432,-2.232417,-1.431776)`,children:[Y.jsx(`path`,{id:`path6733-5`,style:{fontVariationSettings:`normal`,opacity:1,vectorEffect:`none`,fill:`url(#linearGradient6918-3)`,fillOpacity:1,stroke:`none`,strokeWidth:3.67846,strokeLinecap:`butt`,strokeLinejoin:`miter`,strokeMiterlimit:2,strokeDashoffset:0,strokeOpacity:1,paintOrder:`stroke markers fill`,stopColor:`#000000`,stopOpacity:1},d:`m 42519.285,-7078.7891 a 0.76086879,0.56791688 0 0 0 -0.738,0.6739 l 33.586,125.8886 a 87.182358,87.182358 0 0 0 39.381,-33.7636 l -71.565,-92.5196 a 0.76086879,0.56791688 0 0 0 -0.664,-0.2793 z`,transform:`matrix(0.37058478,0,0,0.37058478,-15690.065,2662.0533)`}),Y.jsx(`path`,{id:`path360787`,style:{opacity:1,fill:`#ffffff`,fillOpacity:1,strokeWidth:17.0055,paintOrder:`markers fill stroke`,stopColor:`#000000`},d:`m 11249.461,-1883.6961 c -12.74,0 -23.067,10.3275 -23.067,23.0671 0,4.3335 1.22,8.5795 3.522,12.2514 l 19.232,-24.8636 c 0.138,-0.1796 0.486,-0.1796 0.624,0 l 19.233,24.8646 c 2.302,-3.6721 3.523,-7.9185 3.523,-12.2524 0,-12.7396 -10.327,-23.0671 -23.067,-23.0671 z`,transform:`matrix(1.4006354,0,0,1.4006354,-15690.065,2662.0533)`})]})]})},{value:`forgejo`,name:`Forgejo`,Icon:()=>Y.jsx(`svg`,{width:`16`,height:`16`,viewBox:`0 0 212 212`,fill:`none`,stroke:`currentColor`,children:Y.jsxs(`g`,{transform:`translate(6,6)`,children:[Y.jsx(`path`,{d:`M58 168 v-98 a50 50 0 0 1 50-50 h20`,strokeWidth:`25`}),Y.jsx(`path`,{d:`M58 168 v-30 a50 50 0 0 1 50-50 h20`,strokeWidth:`25`}),Y.jsx(`circle`,{cx:`142`,cy:`20`,r:`18`,strokeWidth:`15`}),Y.jsx(`circle`,{cx:`142`,cy:`88`,r:`18`,strokeWidth:`15`}),Y.jsx(`circle`,{cx:`58`,cy:`180`,r:`18`,strokeWidth:`15`})]})})}],oy=e=>e?.focus(),sy=({provider:e,onProviderChange:t,repoInput:n,onRepoInputChange:r,dropdownRef:i,isDropdownOpen:a,onDropdownOpenChange:o,isLoading:s,isRepoLoading:c,onLoad:l})=>{let u=O.useRef(null),{name:d,Icon:f}=ay.find(({value:t})=>t===e),p=()=>{u.current?.focus(),o(!1)},m=e=>{t(e),p()},h=e=>{(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(e.preventDefault(),o(!0))},g=(e,t)=>{if(e.key===`Tab`){p();return}let{previousElementSibling:n,nextElementSibling:r}=e.currentTarget;switch(e.key){case`ArrowDown`:r?.focus();break;case`ArrowUp`:n?.focus();break;case`Enter`:case` `:m(t);break;case`Escape`:p();break;default:return}e.preventDefault()},_=e=>{r(e),e.includes(`github.com/`)?t(`github`):e.includes(`codeberg.org/`)?t(`codeberg`):(e.startsWith(`http://`)||e.startsWith(`https://`)||e.includes(`/`)&&!e.includes(`github.com/`)&&!e.includes(`codeberg.org/`)&&e.split(`/`)[0]?.includes(`.`))&&t(`forgejo`)};return Y.jsxs(pv,{children:[Y.jsx(`h2`,{children:`From Repo`}),Y.jsx(`p`,{children:`Link to a YAML config file on a Git provider (e.g. GitHub, Codeberg, Forgejo), or simply a repository name like "user/repo".`}),Y.jsx(mv,{children:Y.jsxs(hv,{children:[Y.jsxs(gv,{ref:i,children:[Y.jsxs(_v,{ref:u,type:`button`,onClick:()=>o(!a),onKeyDown:h,disabled:s,"aria-label":`Repository provider source: ${d}`,"aria-haspopup":`listbox`,"aria-expanded":a,children:[Y.jsx(f,{}),Y.jsx(`span`,{className:`material-symbols-outlined`,children:`arrow_drop_down`})]}),a&&Y.jsx(bv,{role:`listbox`,"aria-label":`Repository provider source`,children:ay.map(({value:t,name:n,Icon:r})=>Y.jsxs(xv,{ref:t===e?oy:void 0,role:`option`,"aria-selected":t===e,tabIndex:-1,$active:t===e,onClick:()=>m(t),onKeyDown:e=>g(e,t),children:[Y.jsx(r,{}),n]},t))})]}),Y.jsx(vv,{}),Y.jsx(yv,{placeholder:e===`forgejo`?`host/user/repo`:`user/repo`,value:n,onChange:e=>_(e.target.value),onKeyDown:e=>{e.key===`Enter`&&!s&&n.trim()!==``&&(e.preventDefault(),l())},disabled:s,"aria-label":`Repository URL or path`,"data-testid":`repo-input`}),Y.jsx(Sv,{onClick:l,disabled:s||!n,"aria-label":`Load configuration from repository`,"data-testid":`repo-load-button`,children:c?Y.jsx(av,{}):Y.jsx(`span`,{className:`material-symbols-outlined`,style:{display:`block`},children:`cloud_download`})})]})})]})},cy=()=>{let e=aa(),t=O.useMemo(()=>E1(e).flatMap(e=>e.options).filter(e=>e.label!==`Empty YAML configuration`),[e]),n=T1(S1,e)?S1.value:x1(e),r=a(),i=R(e=>e.configs),o=R(e=>e.configInput),[s,c]=O.useState(``),[l,u]=O.useState(`github`),[d,f]=O.useState(!1),[p,m]=O.useState(!1),h=d||p,[g,_]=O.useState(!1),v=O.useRef(null),[y,b]=O.useState(!1),x=O.useRef(!0),S=O.useRef(0),C=O.useRef(!1);O.useEffect(()=>{x.current=!0;let e=e=>{v.current&&!v.current.contains(e.target)&&b(!1)};return document.addEventListener(`mousedown`,e),()=>{x.current=!1,C.current&&(C.current=!1,G(!1)),document.removeEventListener(`mousedown`,e)}},[]);let[w,T]=O.useState(!1),{currentConflict:E,processInjectionsWithConflictResolution:ee,handleConflictResolution:D,handleConflictCancel:te,clearConflicts:k}=rp({setInjectionInput:oc,setConfigInput:nd,generateNow:async(e,t,n)=>{C.current=!1,e||G(!1),await W(e,t,n)},getCurrentInjections:()=>K()??[],onConflictPause:()=>{C.current=!1,G(!1)},onComplete:async()=>{_(!0)},setError:M});O.useEffect(()=>{let e=new URLSearchParams(window.location.search),t=e.has(`github`)||e.has(`codeberg`)||e.has(`forgejo`)||e.has(`gitea`);!E&&(g||t)&&o&&(r(`/`),_(!1))},[g,E,o,r]),O.useEffect(()=>{ci()},[]);let ne=async e=>{S.current+=1,k(),m(!1),f(!1),C.current&&(C.current=!1,G(!1));let r=e===n,i=`unknown`;if(r)i=`empty_configuration`;else{let n=t.find(t=>t.value===e);n&&(i=n.label.toLowerCase().replace(/\s+/g,`_`))}P(`example_loaded`,{example_name:i,is_empty:r}),nd(e),await W(e,K(),{pointsonly:!1}),_(!0)},re=async e=>{let t=i.find(t=>t.id===e);t&&(S.current+=1,k(),m(!1),f(!1),C.current&&(C.current=!1,G(!1)),td(e),P(`saved_config_loaded`,{stored_configs_count:i.length}),await W(t.config,K(),{pointsonly:!1}),_(!0))},ie=[...i].sort((e,t)=>new Date(t.updatedAt).getTime()-new Date(e.updatedAt).getTime()).slice(0,4),ae=async(e,t,n,r,i=null,a)=>{let o=r0(e,t,n);await ee(o,r,i,a)},oe=async(e,t)=>{await D(e,t)},A=()=>{C.current=!1,te(),f(!1),m(!1),G(!1)},se=()=>{if(!s)return;let e=++S.current;k(),f(!1),m(!0),G(!0),fe(`error`),P(`repo_loaded`,{provider:l});let t=nv(l,s);`error`in t?(C.current=!1,M(t.error),F(t.error,!1,`repository_load`,`REPOSITORY_LOAD_FAILED`),m(!1),G(!1)):(C.current=!0,E0(t.url).then(async t=>{if(x.current&&e===S.current){t.rateLimitWarning&&M(t.rateLimitWarning);try{await ae(t.footprints,t.outlines,t.templates||[],t.config)}catch(e){throw Error(`Failed to process footprints: ${e instanceof Error?e.message:`Unknown error`}`)}}}).catch(t=>{x.current&&e===S.current&&(C.current=!1,M(`Failed to load from ${l===`github`?`GitHub`:l===`codeberg`?`Codeberg`:`Forgejo/Gitea`} repository: ${t.message}`),F(t,!1,`repository_load`,`REPOSITORY_LOAD_FAILED`),fe(`info`),m(!1),G(!1))}).finally(()=>{x.current&&e===S.current&&m(!1)}))},ce=O.useRef(null),le=()=>{ce.current?.click()},ue=async e=>{let t=++S.current;k(),m(!1),f(!0),G(!0),C.current=!0,fe(`error`),P(`local_file_loaded`,{file_type:bn(e.name),file_size:e.size});try{let n=await iv(e);if(!x.current||t!==S.current)return;await ae(n.footprints,n.outlines,n.templates||[],n.config)}catch(e){if(!x.current||t!==S.current)return;C.current=!1,M(`Failed to load local file: ${e instanceof Error?e.message:`Unknown error`}`),F(e instanceof Error?e:String(e),!1,`local_file`,`LOCAL_FILE_LOAD_FAILED`),fe(`info`),f(!1),G(!1)}finally{x.current&&t===S.current&&f(!1)}},de=async e=>{let t=e.target.files?.[0];t&&(e.target.value=``,await ue(t))},j=e=>{e.preventDefault(),e.stopPropagation(),h||T(!0)},N=e=>{e.preventDefault(),e.stopPropagation()},pe=e=>{if(e.preventDefault(),e.stopPropagation(),h)return;let t=e.currentTarget,n=e.relatedTarget;n&&t.contains(n)||T(!1)},me=async e=>{if(e.preventDefault(),e.stopPropagation(),h)return;T(!1);let t=Array.from(e.dataTransfer.files),n=[`.yaml`,`.yml`,`.json`,`.zip`,`.ekb`],r=t.find(e=>{let t=e.name.toLowerCase();return n.some(e=>t.endsWith(e))});if(r)await ue(r);else if(t.length>0){let e=`Invalid file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb`;M(e),F(e,!1,`local_file`,`LOCAL_FILE_LOAD_FAILED`)}},he=H(M,`Failed to load the configuration`);return Y.jsxs(ov,{$isDragging:w,onDragEnter:j,onDragOver:N,onDragLeave:pe,onDrop:e=>{me(e).catch(he)},"data-testid":`welcome-page-wrapper`,children:[Y.jsx(sv,{$isVisible:w,children:Y.jsx(cv,{children:`Drop file here to load configuration`})}),E&&Y.jsx(lp,{injectionName:E.name,injectionType:E.type,onResolve:(e,t)=>{oe(e,t).catch(he)},onCancel:A,"data-testid":`conflict-dialog`}),Y.jsxs(lv,{children:[Y.jsx(uv,{children:`Ergogen Web UI`}),Y.jsxs(dv,{children:[`A web-based interface for Ergogen, the ergonomic keyboard generator.`,Y.jsx(`br`,{}),`Start a new design below.`]}),Y.jsxs(fv,{children:[Y.jsxs(pv,{children:[Y.jsx(`h2`,{children:`Start Fresh`}),Y.jsx(`p`,{children:`Begin with a completely blank slate.`}),Y.jsx(Q,{onClick:()=>{ne(n).catch(he)},"aria-label":`Start with empty configuration`,"data-testid":`empty-config-button`,children:`Empty Configuration`})]}),Y.jsxs(pv,{children:[Y.jsx(`h2`,{children:`From Local File`}),Y.jsx(`p`,{children:`Load a configuration from your computer. Supports *.yaml, *.json, *.zip, and *.ekb files.`}),Y.jsx(Cv,{ref:ce,type:`file`,accept:`.yaml,.yml,.json,.zip,.ekb`,onChange:e=>{de(e).catch(he)},disabled:h,"aria-label":`Select local file to load`,"data-testid":`local-file-input`}),Y.jsx(Q,{onClick:le,disabled:h,"aria-label":`Select local file to load`,"data-testid":`local-file-button`,children:d?Y.jsxs(Y.Fragment,{children:[Y.jsx(av,{}),` Loading...`]}):`Choose File`})]}),Y.jsx(sy,{provider:l,onProviderChange:u,repoInput:s,onRepoInputChange:c,dropdownRef:v,isDropdownOpen:y,onDropdownOpenChange:b,isLoading:h,isRepoLoading:p,onLoad:se})]}),Y.jsx(ry,{latestConfigs:ie,onSelectSavedConfig:e=>{re(e).catch(he)},examples:t,onSelectExample:e=>{ne(e).catch(he)}})]})]})},ly=({versionInfo:e,"data-testid":t})=>{let[n,r]=O.useState(!1),i=O.useRef(null);return O.useEffect(()=>{if(!n)return;let e=()=>{r(!1)};return window.addEventListener(`click`,e),()=>{window.removeEventListener(`click`,e)}},[n]),O.useEffect(()=>()=>{i.current&&clearTimeout(i.current)},[]),Y.jsxs(uy,{onMouseEnter:()=>{i.current&&clearTimeout(i.current),r(!0)},onMouseLeave:()=>{i.current=setTimeout(()=>{r(!1)},250)},"data-testid":t,children:[Y.jsx(dy,{onClick:e=>{e.stopPropagation(),r(e=>!e)},"data-testid":t&&`${t}-badge`,"aria-label":`Custom Ergogen version indicator`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`science`})}),n&&Y.jsxs(fy,{onMouseEnter:()=>{i.current&&clearTimeout(i.current)},onMouseLeave:()=>{i.current=setTimeout(()=>{r(!1)},250)},onClick:e=>e.stopPropagation(),"data-testid":t&&`${t}-popover`,children:[Y.jsx(py,{children:`Custom Ergogen Version`}),Y.jsx(my,{children:`This website is running a custom version of Ergogen for development and preview purposes.`}),Y.jsxs(hy,{href:e.url,target:`_blank`,rel:`noopener noreferrer`,"data-testid":t&&`${t}-link`,children:[Y.jsx(`span`,{children:e.label}),Y.jsx(`span`,{className:`material-symbols-outlined open-icon`,children:`open_in_new`})]})]})]})},uy=u.span`
  position: relative;
  display: inline-flex;
  align-items: center;
  transform: translateY(-5px);
`,dy=u.span`
  background-color: ${X.colors.accent};
  color: ${X.colors.white};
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
    background-color: ${X.colors.accentDark};
  }
`,fy=u.div`
  position: absolute;
  top: 100%;
  left: 4px;
  margin-top: 6px;
  background-color: ${X.colors.backgroundLight};
  border: 1px solid ${X.colors.border};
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
`,py=u.div`
  font-size: 12px;
  font-weight: ${X.fontWeights.semiBold};
  color: ${X.colors.white};
`,my=u.div`
  font-size: 11px;
  color: ${X.colors.textDark};
  line-height: 1.4;
`,hy=u.a`
  font-size: 11px;
  color: ${X.colors.accent};
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-top: 2px;
  font-weight: ${X.fontWeights.semiBold};
  align-self: flex-start;
  word-break: break-all;

  .open-icon {
    font-size: 11px !important;
  }

  &:hover {
    color: ${X.colors.accentDark};
    text-decoration: underline;
  }
`,gy=p`
  0%   { box-shadow: 0 0 0 0   ${X.colors.accent}99; }
  70%  { box-shadow: 0 0 0 6px ${X.colors.accent}00; }
  100% { box-shadow: 0 0 0 0   ${X.colors.accent}00; }
`,_y=p`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,vy=u.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0 10px;
  height: 28px;
  background-color: ${X.colors.backgroundLight};
  border: 1px solid ${X.colors.border};
  border-radius: 6px;
  color: ${X.colors.white};
  font-size: 11px;
  font-weight: ${X.fontWeights.semiBold};
  cursor: pointer;
  white-space: nowrap;
  animation: ${gy} ${e=>e.$isUpdating?`0.6s`:`2s`}
    ease-out infinite;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease;

  .material-symbols-outlined {
    font-size: 14px !important;
    ${e=>e.$isUpdating&&i`
        animation: ${_y} 1s linear infinite;
      `}
  }

  &:hover {
    background-color: ${X.colors.backgroundLighter};
  }

  &:disabled {
    cursor: default;
    background-color: ${X.colors.backgroundLight};
    opacity: 0.95;
  }
`,yy=({onClick:e,"data-testid":t})=>{let[n,r]=O.useState(!1);return Y.jsxs(vy,{onClick:()=>{r(!0),e()},disabled:n,$isUpdating:n,"aria-label":n?`Updating version...`:`Update available — click to reload and apply`,"data-testid":t??`update-chip`,children:[Y.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:n?`sync`:`update`}),n?`Updating version...`:`Update Available`]})},by=u.header`
  width: 100%;
  height: 3em;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1rem;
  background-color: ${X.colors.background};
  flex-shrink: 0;
  position: relative;
  z-index: 100;
  border-bottom: 1px solid ${X.colors.border};

  @media (max-width: 639px) {
    padding: 0 0.5rem;
    border-bottom: none;
  }
`,xy=u.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-direction: row;
  flex-grow: 1;
  min-width: 0;
  width: 100%;
`,Sy=u.div`
  display: flex;
  align-items: center;
  gap: 10px;
`,Cy=u.div`
  display: flex;
  align-items: center;
  gap: 6px;
`,wy=u.div`
  font-size: ${X.fontSizes.base};
  font-weight: ${X.fontWeights.semiBold};
  color: ${X.colors.white};
  display: flex;
  align-items: center;
  @media (max-width: 639px) {
    display: none;
  }
`,Ty=u.button`
  background-color: transparent;
  transition:
    color 0.15s ease-in-out,
    background-color 0.15s ease-in-out,
    border-color 0.15s ease-in-out,
    box-shadow 0.15s ease-in-out;
  border: 1px solid ${X.colors.border};
  border-radius: 6px;
  color: ${X.colors.white};
  display: flex;
  align-items: center;
  padding: 8px 12px;
  text-decoration: none;
  cursor: pointer;
  font-size: ${X.fontSizes.bodySmall};
  line-height: 16px;
  gap: 6px;
  height: 34px;

  .material-symbols-outlined {
    font-size: ${X.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${X.colors.buttonHover};
  }
`,Ey=u(Ty)`
  flex-shrink: 0;
`,e2=u(Ty)`
  background-color: ${X.colors.accent};
  border-color: ${X.colors.accent};

  &:hover {
    background-color: ${X.colors.accentDark};
    border-color: ${X.colors.accentDarker};
  }

  @media (max-width: 375px) {
    display: none;
  }
`,t2=u.span`
  @media (max-width: 510px) {
    display: none;
  }
`,n2=u(Ty)`
  @media (max-width: 475px) {
    display: none;
  }
`,r2=u(t)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,i2=u.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,a2=({onUpdate:e})=>{let{results:t}=sf(af(e=>e.results)),n=af(yo),r=ip(),i=Cm(e=>e.showSettings),o=Cm(e=>e.showSideNav),s=a(),c=d(),l=R(e=>e.activeConfigId),u=R(vr),f=R(e=>e.isPreview),p=R(e=>e.configInput!==``),m=li(),[h,g]=O.useState(!1),[_,v]=O.useState(!1),[y,b]=O.useState(``),x=()=>{u&&l&&(b(u),v(!0))},S=e=>{e&&e.stopPropagation(),l&&y.trim()&&!oi(l,y.trim())||v(!1)},C=e=>{e&&e.stopPropagation(),v(!1)},w=e=>{e.key===`Enter`?S():e.key===`Escape`&&v(!1)},T=e=>{e.stopPropagation(),l&&rd(l)},E=e=>{e.stopPropagation(),l&&u&&window.confirm(`Are you sure you want to delete "${u}"?`)&&(id(l),s(`/new`))},ee=()=>{Sm({showSettings:!i})},D=()=>{Sm({showSettings:!1}),td(null),s(`/new`)},te=()=>{t&&m&&!n&&(P(`archive_single_downloaded`,{has_injections:!!r?.length,injections_count:r?.length||0,stored_configs_count:L().configs.length,source:`header`}),e1(t,m,r,B(`debug`),B(`stlPreview`)).catch(H(M,`Failed to create the archive`)))},k=()=>{m&&(P(`share_button_clicked`,{has_injections:!!r?.length,injections_count:r?.length||0,source:`header`}),g(!0))},ne=()=>{Sm({showSideNav:!o})},re=O.useMemo(()=>Et(`github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935`),[]);return Y.jsxs(Y.Fragment,{children:[h&&Y.jsx(ig,{config:m,injections:r||[],onClose:()=>g(!1),"data-testid":`share-dialog`}),Y.jsxs(by,{children:[Y.jsxs(xy,{children:[Y.jsx(Ey,{onClick:ne,"aria-label":o?`Hide navigation panel`:`Show navigation panel`,"data-testid":`side-nav-toggle-button`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`side_navigation`})}),Y.jsxs(Cy,{children:[Y.jsx(r2,{to:`/`,"aria-label":`Go to home page`,"data-testid":`logo-button`,children:Y.jsx(i2,{src:`/ergogen.png`,alt:`Ergogen logo`})}),Y.jsxs(wy,{children:[`Ergogen`,re.isCustom&&Y.jsx(ly,{versionInfo:re,"data-testid":`header-dev-chip`})]})]}),u&&Y.jsxs(Y.Fragment,{children:[Y.jsx(u2,{children:`/`}),Y.jsxs(o2,{"data-testid":`header-active-config-name`,$isEditing:_,onClick:!_&&!f?x:void 0,children:[f&&Y.jsx(p2,{"data-testid":`header-shared-icon`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`link`})}),_?Y.jsxs(Y.Fragment,{children:[Y.jsx(f2,{type:`text`,value:y,onChange:e=>b(e.target.value),onBlur:S,onKeyDown:w,autoFocus:!0,"data-testid":`header-config-name-input`,"aria-label":`Edit configuration name`}),Y.jsxs(s2,{className:`header-actions-always-visible`,children:[Y.jsx(c2,{onMouseDown:e=>{e.preventDefault()},onClick:S,"aria-label":`Confirm rename`,"data-testid":`header-confirm-rename-btn`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`check`})}),Y.jsx(c2,{onMouseDown:e=>{e.preventDefault()},onClick:C,"aria-label":`Cancel rename`,"data-testid":`header-cancel-rename-btn`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})})]})]}):f?Y.jsxs(Y.Fragment,{children:[Y.jsx(d2,{"data-testid":`header-config-name-text`,children:u}),Y.jsx(s2,{className:`header-actions-always-visible`,children:Y.jsx(c2,{onClick:e=>{e.stopPropagation(),od()},"aria-label":`Save preview configuration`,"data-testid":`header-save-preview-btn`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`save`})})})]}):Y.jsxs(Y.Fragment,{children:[Y.jsx(d2,{title:`Click to rename`,"data-testid":`header-config-name-text`,children:u}),Y.jsxs(s2,{className:`header-actions-hover`,children:[Y.jsx(c2,{onClick:x,"aria-label":`Rename configuration`,"data-testid":`header-rename-btn`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`edit`})}),Y.jsx(l2,{onClick:T,"aria-label":`Duplicate configuration`,"data-testid":`header-duplicate-btn`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`content_copy`})}),Y.jsx(l2,{onClick:E,"aria-label":`Delete configuration`,"data-testid":`header-delete-btn`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`delete`})})]})]})]})]})]}),Y.jsxs(Sy,{children:[e&&Y.jsx(yy,{onClick:e,"data-testid":`header-update-chip`}),c.pathname===`/`&&Y.jsxs(Y.Fragment,{children:[Y.jsxs(e2,{onClick:D,"aria-label":`Start new configuration`,"data-testid":`new-config-button`,children:[Y.jsx(`span`,{className:`material-symbols-outlined`,children:`add_2`}),Y.jsx(t2,{children:`New`})]}),Y.jsx(n2,{onClick:te,disabled:n,"aria-label":`Download archive of all generated files`,"data-testid":`header-download-outputs-button`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`archive`})}),Y.jsx(n2,{onClick:k,disabled:!p,"aria-label":`Share configuration`,"data-testid":`header-share-button`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`share`})})]}),c.pathname!==`/new`&&Y.jsx(Ty,{onClick:ee,"aria-label":i?`Hide settings panel`:`Show settings panel`,"data-testid":`settings-button`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:i?`keyboard_alt`:`settings`})})]})]})]})},o2=u.div`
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
    ${e=>e.$isEditing?X.colors.accent:`transparent`};
  background-color: ${e=>e.$isEditing?X.colors.backgroundLight:`transparent`};
  width: 220px;
  box-sizing: border-box;

  &:hover {
    background-color: ${e=>e.$isEditing?X.colors.backgroundLight:X.colors.buttonHover};
    .header-actions-hover {
      opacity: 1;
    }
  }

  @media (max-width: 767px) {
    width: 160px;
    border-color: ${e=>e.$isEditing?X.colors.accent:X.colors.border};
  }
`,s2=u.div`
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
`,c2=u.button`
  background: none;
  border: none;
  color: ${X.colors.textDark};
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
    background-color: ${X.colors.buttonHover};
    color: ${X.colors.white};
  }
`,l2=u(c2)`
  @media (max-width: 767px) {
    display: none;
  }
`,u2=u.span`
  color: ${X.colors.textDark};
  font-size: ${X.fontSizes.sm};
  font-weight: ${X.fontWeights.semiBold};
  user-select: none;
  @media (max-width: 639px) {
    display: none;
  }
`,d2=u.span`
  font-size: ${X.fontSizes.bodySmall};
  font-weight: ${X.fontWeights.semiBold};
  color: ${X.colors.text};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  user-select: none;
`,f2=u.input`
  background: transparent;
  border: none;
  color: ${X.colors.white};
  font-size: ${X.fontSizes.bodySmall};
  font-weight: ${X.fontWeights.semiBold};
  padding: 0;
  flex: 1;
  outline: none;
  height: 100%;
  min-width: 0;
`,p2=u.div`
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${X.colors.accent};
  color: ${X.colors.white};
  padding: 4px;
  border-radius: 4px;
  flex-shrink: 0;
  user-select: none;

  .material-symbols-outlined {
    font-size: 16px !important;
  }
`,m2=p`
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(400%);
  }
`,h2=u.div`
  position: fixed;
  top: 45px;
  left: 0;
  right: 0;
  width: 100%;
  height: 3px;
  background-color: transparent;
  overflow: hidden;
  z-index: 1000;
`,g2=u.div`
  height: 100%;
  width: 25%;
  background-color: ${X.colors.accent};
  animation: ${m2} 1.5s ease-in-out infinite;
`,_2=({visible:e,"data-testid":t})=>e?Y.jsx(h2,{role:`progressbar`,"aria-label":`Loading`,"data-testid":t,children:Y.jsx(g2,{})}):null,v2={info:{background:X.colors.info,text:X.colors.infoDark},warning:{background:X.colors.warning,text:X.colors.warningDark},error:{background:X.colors.error,text:X.colors.errorDark},success:{background:X.colors.success,text:X.colors.successDark}},y2=u.span.attrs({className:`material-symbols-outlined`})`
  font-size: ${X.fontSizes.iconLarge};
  margin-right: 1rem;
`,b2=u.div`
  display: flex;
  align-items: center;
  min-width: 0;
`,x2=u.p`
  margin: 0;
  overflow-wrap: anywhere;

  /* A long message scrolls inside its banner, so the close button of every
     banner stays in view on a phone. */
  @media (max-width: 639px) {
    max-height: 8rem;
    overflow-y: auto;
  }
`,S2=u(x2)`
  white-space: pre-line;
`,C2=u.div`
  flex-shrink: 0;
  padding: 1rem 1.5rem;
  border-radius: 4px;
  display: flex;
  align-items: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  color: ${({$type:e})=>v2[e].text};
  background-color: ${({$type:e})=>v2[e].background};
  border: 1px solid ${({$type:e})=>v2[e].text};

  .material-symbols-outlined {
    color: ${({$type:e})=>v2[e].text};
  }
`,w2=u.div`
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
`,T2=u.button`
  background: none;
  border: none;
  color: inherit;
  font-size: ${X.fontSizes.h3};
  cursor: pointer;
  padding: 0;
  line-height: 1;
  margin-left: auto;
  padding-left: 1rem;
`,E2=[{source:`info`,icon:`info`,closeLabel:`Close info message`,testId:`info-banner`,closeTestId:`close-info-banner`},{source:`deprecationWarning`,icon:`warning`,closeLabel:`Close warning message`,testId:`warning-banner`,closeTestId:`close-warning-banner`},{source:`skippedWarning`,icon:`warning`,closeLabel:`Close feature warning message`,testId:`skipped-injections-banner`,closeTestId:`close-skipped-banner`},{source:`routingWarning`,icon:`warning`,closeLabel:`Close autorouting message`,role:`status`,Text:S2},{source:`error`,icon:`error`,closeLabel:`Close error message`,testId:`error-banner`,closeTestId:`close-error-banner`}],e4=()=>{let e=O.useSyncExternalStore(de,ue);return Y.jsx(w2,{"data-testid":`banners-container`,children:E2.map(({source:t,icon:n,closeLabel:r,testId:i,closeTestId:a,role:o,Text:s=x2})=>{let c=e.find(e=>e.source===t);return c?Y.jsxs(C2,{$type:c.severity,role:o,"data-testid":i,children:[Y.jsxs(b2,{children:[Y.jsx(y2,{children:n}),Y.jsx(s,{children:((e,t)=>e.filter(e=>e.source===t).map(({message:e})=>e).join(`
`)||null)(e,t)})]}),Y.jsx(T2,{type:`button`,onClick:()=>fe(t),"aria-label":r,"data-testid":a,children:`×`})]},t):null})})},t4=()=>Y.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`16`,height:`16`,fill:`currentColor`,className:`bi bi-discord`,viewBox:`0 0 16 16`,children:Y.jsx(`path`,{d:`M13.545 2.907a13.2 13.2 0 0 0-3.257-1.011.05.05 0 0 0-.052.025c-.141.25-.297.577-.406.833a12.2 12.2 0 0 0-3.658 0 8 8 0 0 0-.412-.833.05.05 0 0 0-.052-.025c-1.125.194-2.22.534-3.257 1.011a.04.04 0 0 0-.021.018C.356 6.024-.213 9.047.066 12.032q.003.022.021.037a13.3 13.3 0 0 0 3.995 2.02.05.05 0 0 0 .056-.019q.463-.63.818-1.329a.05.05 0 0 0-.01-.059l-.018-.011a9 9 0 0 1-1.248-.595.05.05 0 0 1-.02-.066l.015-.019q.127-.095.248-.195a.05.05 0 0 1 .051-.007c2.619 1.196 5.454 1.196 8.041 0a.05.05 0 0 1 .053.007q.121.1.248.195a.05.05 0 0 1-.004.085 8 8 0 0 1-1.249.594.05.05 0 0 0-.03.03.05.05 0 0 0 .003.041c.24.465.515.909.817 1.329a.05.05 0 0 0 .056.019 13.2 13.2 0 0 0 4.001-2.02.05.05 0 0 0 .021-.037c.334-3.451-.559-6.449-2.366-9.106a.03.03 0 0 0-.02-.019m-8.198 7.307c-.789 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.45.73 1.438 1.613 0 .888-.637 1.612-1.438 1.612m5.316 0c-.788 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.451.73 1.438 1.613 0 .888-.631 1.612-1.438 1.612`})}),n4=({label:e,version:t,url:n,isCustom:r=!1,"data-testid":i,devBadgeTestId:a})=>Y.jsxs(r4,{onClick:()=>{window.open(n,`_blank`,`noopener,noreferrer`)},$hasDevBadge:r,"aria-label":`View ${e===`Ergogen`?`Ergogen`:`Ergogen ${e}`} ${t} on GitHub`,"data-testid":i,children:[Y.jsx(iy,{}),Y.jsxs(i4,{children:[Y.jsx(a4,{children:e}),Y.jsx(o4,{$isCustom:r,children:t})]}),r&&Y.jsx(s4,{"data-testid":a,children:Y.jsx(c4,{children:`DEV`})})]}),r4=u.button`
  background-color: transparent;
  transition:
    color 0.15s ease-in-out,
    background-color 0.15s ease-in-out,
    border-color 0.15s ease-in-out,
    box-shadow 0.15s ease-in-out;
  border: 1px solid ${X.colors.border};
  border-radius: 6px;
  color: ${X.colors.white};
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
    background-color: ${X.colors.buttonHover};
  }
`,i4=u.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  line-height: 1.1;
  min-width: 0;
`,a4=u.span`
  font-size: 10px;
  font-weight: ${X.fontWeights.bold};
  color: ${X.colors.white};
  white-space: nowrap;
`,o4=u.span`
  font-size: 8px;
  color: ${e=>e.$isCustom?X.colors.accent:X.colors.textDark};
  white-space: nowrap;
`,s4=u.div`
  position: absolute;
  right: 0;
  top: 0;
  bottom: 0;
  width: 16px;
  background-color: ${X.colors.backgroundLighter};
  border-left: 1px solid ${X.colors.border};
  border-top-right-radius: 5px;
  border-bottom-right-radius: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
`,c4=u.span`
  font-size: 8px;
  font-weight: ${X.fontWeights.bold};
  color: ${X.colors.accent};
  transform: rotate(-90deg);
  white-space: nowrap;
  line-height: 1;
`,l4=({isOpen:e,onClose:t,"data-testid":n})=>{let r=O.useRef(e),[i,o]=O.useState(e),[s,c]=O.useState(360),l=O.useRef(!1),u=O.useRef(0),d=O.useRef(360),f=a(),p=R(e=>e.configs),m=R(e=>e.activeConfigId),h=R(e=>e.isPreview),[g,_]=O.useState(``),[v,y]=O.useState(null),[b,x]=O.useState(``),S=O.useMemo(()=>{let e=p;if(g.trim()){let t=g.toLowerCase().split(/\s+/).filter(Boolean);t.length>0&&(e=p.filter(e=>{let n=e.name.toLowerCase();return t.some(e=>n.includes(e))}))}return[...e].sort((e,t)=>{let n=e.updatedAt?new Date(e.updatedAt).getTime():0,r=t.updatedAt?new Date(t.updatedAt).getTime():0;if(n!==r)return r-n;let i=e.createdAt?new Date(e.createdAt).getTime():0,a=t.createdAt?new Date(t.createdAt).getTime():0;return i===a?e.name.localeCompare(t.name):a-i})},[p,g]),C=()=>{td(null),f(`/new`),t()},w=()=>{P(`bulk_download_dialog_opened`,{stored_configs_count:p.length}),Sm({isBulkDownloadOpen:!0}),t()},T=e=>{td(e),f(`/`),t()},E=(e,t)=>{y(e),x(t)},ee=e=>{(!b.trim()||oi(e,b.trim()))&&y(null)},D=(e,n)=>{if(window.confirm(`Are you sure you want to delete "${n}"?`)){id(e);let n=m===e,r=p.length<=1;!h&&(n||r)&&(f(`/new`),t())}};O.useEffect(()=>{let t=r.current;e&&!t?o(!0):!e&&t&&o(!1),e||(y(null),l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)),r.current=e},[e]),O.useEffect(()=>{if(!g.trim())return;let e=setTimeout(()=>{P(`search_performed`,{query_length:g.trim().length})},1e3);return()=>clearTimeout(e)},[g]),O.useEffect(()=>{let e=e=>{if(!l.current)return;let t=e.clientX-u.current,n=d.current+t,r=Math.min(600,window.innerWidth*.9);c(Math.max(360,Math.min(n,r)))},t=()=>{l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)},n=e=>{if(!l.current)return;e.preventDefault();let t=e.touches[0];if(!t)return;let n=t.clientX-u.current,r=d.current+n,i=Math.min(600,window.innerWidth*.9);c(Math.max(360,Math.min(r,i)))},r=()=>{l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)};return window.addEventListener(`mousemove`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`touchmove`,n,{passive:!1}),window.addEventListener(`touchend`,r),window.addEventListener(`touchcancel`,r),()=>{window.removeEventListener(`mousemove`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`touchmove`,n),window.removeEventListener(`touchend`,r),window.removeEventListener(`touchcancel`,r),l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)}},[]);let te=e=>{e.preventDefault(),e.stopPropagation();let t=`touches`in e?e.touches[0]:e;t&&(l.current=!0,d.current=s,u.current=t.clientX,document.body.style.cursor=`col-resize`,document.body.style.userSelect=`none`)};O.useEffect(()=>{if(!e)return;let n=e=>{e.key===`Escape`&&t()};return window.addEventListener(`keydown`,n),()=>{window.removeEventListener(`keydown`,n)}},[e,t]);let k=O.useMemo(()=>Et(`github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935`),[]);return O.useEffect(()=>(e?document.body.style.overflow=`hidden`:document.body.style.overflow=``,()=>{document.body.style.overflow=``}),[e]),Y.jsxs(Y.Fragment,{children:[Y.jsx(u4,{"data-testid":n,onClick:t,$isOpen:e,$isOpening:i}),Y.jsxs(d4,{"data-testid":n&&`${n}-panel`,$isOpen:e,$isOpening:i,$width:s,onClick:e=>e.stopPropagation(),children:[Y.jsx(f3,{onMouseDown:te,onTouchStart:te,"data-testid":n&&`${n}-resize-handle`}),Y.jsxs(f4,{children:[Y.jsxs(p4,{children:[Y.jsx(m4,{to:`/`,onClick:t,"aria-label":`Go to home page`,"data-testid":`side-nav-logo-button`,children:Y.jsx(h4,{src:`/ergogen.png`,alt:`Ergogen logo`})}),Y.jsxs(g4,{onClick:t,children:[`Ergogen`,k.isCustom&&Y.jsx(ly,{versionInfo:k,"data-testid":`sidebar-dev-chip`})]})]}),Y.jsx(_4,{onClick:t,"data-testid":n&&`${n}-close`,"aria-label":`Close navigation panel`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})})]}),Y.jsxs(v4,{children:[Y.jsxs(y4,{children:[Y.jsxs(b4,{onClick:C,"aria-label":`New`,"data-testid":`side-nav-new-config-button`,children:[Y.jsx(`span`,{className:`material-symbols-outlined`,children:`add`}),Y.jsx(`span`,{children:`New`})]}),p.length>0&&Y.jsxs(x4,{onClick:w,"aria-label":`Download All`,"data-testid":`side-nav-download-all-button`,children:[Y.jsx(`span`,{className:`material-symbols-outlined`,children:`download`}),Y.jsx(`span`,{children:`Download All`})]})]}),Y.jsxs(S4,{children:[Y.jsx(`span`,{className:`material-symbols-outlined search-icon`,children:`search`}),Y.jsx(C4,{type:`text`,placeholder:`Search configurations...`,value:g,onChange:e=>_(e.target.value),"aria-label":`Search configurations`}),g&&Y.jsx(w4,{onClick:()=>_(``),children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})})]}),Y.jsxs(T4,{children:[Y.jsx(`span`,{children:`Saved Configurations`}),Y.jsx(E4,{children:S.length})]}),Y.jsxs(e3,{children:[S.map(e=>{let t=!h&&e.id===m,n=v===e.id;return Y.jsx(t3,{$isActive:t,"data-testid":`config-item-${e.id}`,children:n?Y.jsxs(a3,{onSubmit:t=>{t.preventDefault(),ee(e.id)},children:[Y.jsx(o3,{type:`text`,value:b,onChange:e=>x(e.target.value),autoFocus:!0,"aria-label":`Rename input`}),Y.jsx(s3,{type:`submit`,"aria-label":`Save name`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`check`})}),Y.jsx(s3,{type:`button`,onClick:()=>y(null),"aria-label":`Cancel rename`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})})]}):Y.jsxs(Y.Fragment,{children:[Y.jsxs(n3,{onClick:()=>T(e.id),$isActive:t,title:e.name,children:[Y.jsx(`span`,{className:`material-symbols-outlined`,children:`description`}),Y.jsx(`span`,{className:`config-title-text`,children:e.name})]}),Y.jsxs(r3,{$isActive:t,children:[Y.jsx(i3,{onClick:()=>E(e.id,e.name),"aria-label":`Rename configuration ${e.name}`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`edit`})}),Y.jsx(i3,{onClick:()=>rd(e.id),"aria-label":`Duplicate configuration ${e.name}`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`content_copy`})}),Y.jsx(i3,{onClick:()=>D(e.id,e.name),"aria-label":`Delete configuration ${e.name}`,children:Y.jsx(`span`,{className:`material-symbols-outlined`,children:`delete`})})]})]})},e.id)}),S.length===0&&Y.jsx(c3,{children:`No configurations found`})]})]}),Y.jsx(l3,{children:Y.jsxs(u3,{children:[Y.jsxs(d3,{onClick:()=>{window.open(`https://docs.ergogen.xyz/`,`_blank`,`noopener,noreferrer`)},"aria-label":`Open documentation`,"data-testid":`side-nav-docs-button`,children:[Y.jsx(`span`,{className:`material-symbols-outlined`,children:`description`}),Y.jsx(`span`,{children:`Docs`})]}),Y.jsx(d3,{onClick:()=>{window.open(`https://discord.ergogen.xyz`,`_blank`,`noopener,noreferrer`)},"aria-label":`Join the Discord community`,"data-testid":`side-nav-discord-button`,children:Y.jsx(t4,{})}),Y.jsx(n4,{label:`Web UI`,version:Tt,url:`https://github.com/ceoloide/ergogen-gui`,"data-testid":`side-nav-gui-version-button`}),Y.jsx(n4,{label:`Ergogen`,version:k.displayText,url:k.url,isCustom:k.isCustom,"data-testid":`side-nav-ergogen-version-button`,devBadgeTestId:`side-nav-ergogen-dev-badge`})]})})]})]})},u4=u.div`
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
`,d4=u.div`
  position: fixed;
  top: 0;
  left: 0;
  height: 100%;
  width: ${e=>e.$width}px;
  max-width: min(600px, 90vw);
  background-color: ${X.colors.backgroundLight};
  border-right: 1px solid ${X.colors.border};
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
`,f4=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1rem;
  height: 3em;
  flex-shrink: 0;
  position: relative;
  z-index: 10;
`,p4=u.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1;
  min-width: 0;
`,m4=u(t)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,h4=u.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,g4=u.div`
  font-size: ${X.fontSizes.base};
  font-weight: ${X.fontWeights.semiBold};
  color: ${X.colors.white};
  cursor: pointer;
  display: flex;
  align-items: center;
`,_4=u.button`
  background: none;
  border: none;
  color: ${X.colors.textDark};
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
    font-size: ${X.fontSizes.iconLarge};
  }

  &:hover {
    background-color: ${X.colors.buttonHover};
    color: ${X.colors.text};
  }
`,v4=u.div`
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
`,y4=u.div`
  display: flex;
  gap: 10px;
  margin-bottom: 1rem;
  flex-shrink: 0;
`,b4=u.button`
  flex: 1;
  background-color: ${X.colors.accent};
  color: ${X.colors.white};
  border: none;
  border-radius: 6px;
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: ${X.fontSizes.bodySmall};
  font-weight: ${X.fontWeights.regular};
  cursor: pointer;
  transition: background-color 0.15s ease-in-out;
  padding: 0 6px;

  .material-symbols-outlined {
    font-size: 20px;
  }

  &:hover {
    background-color: ${X.colors.accentDark};
  }
`,x4=u.button`
  flex: 1;
  background-color: transparent;
  color: ${X.colors.white};
  border: 1px solid ${X.colors.border};
  border-radius: 6px;
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: ${X.fontSizes.bodySmall};
  font-weight: ${X.fontWeights.regular};
  cursor: pointer;
  transition: background-color 0.15s ease-in-out;
  padding: 0 6px;

  .material-symbols-outlined {
    font-size: 20px;
  }

  &:hover {
    background-color: ${X.colors.buttonHover};
  }
`,S4=u.div`
  position: relative;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  flex-shrink: 0;

  .search-icon {
    position: absolute;
    left: 8px;
    color: ${X.colors.textDark};
    pointer-events: none;
    font-size: 18px;
  }
`,C4=u.input`
  width: 100%;
  background-color: ${X.colors.backgroundLighter};
  border: 1px solid ${X.colors.border};
  border-radius: 6px;
  height: 36px;
  padding: 0 34px;
  color: ${X.colors.white};
  font-size: ${X.fontSizes.bodySmall};

  &:focus {
    outline: none;
    border-color: ${X.colors.accent};
  }
`,w4=u.button`
  position: absolute;
  right: 8px;
  background: none;
  border: none;
  color: ${X.colors.textDark};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;

  .material-symbols-outlined {
    font-size: 16px;
  }

  &:hover {
    color: ${X.colors.white};
  }
`,T4=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.5rem;
  font-size: ${X.fontSizes.bodySmall};
  color: ${X.colors.textDark};
  font-weight: ${X.fontWeights.semiBold};
  text-transform: uppercase;
  letter-spacing: 0.5px;
  flex-shrink: 0;
`,E4=u.span`
  background-color: ${X.colors.border};
  color: ${X.colors.white};
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 10px;
  font-weight: ${X.fontWeights.semiBold};
`,e3=u.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow-y: auto;
  flex: 1;
`,t3=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-radius: 6px;
  background-color: transparent;
  border: 1px solid
    ${e=>e.$isActive?X.colors.accent:`transparent`};
  padding: 2px 6px;
  height: 38px;
  min-width: 0;
  flex-shrink: 0;

  &:hover {
    background-color: ${X.colors.buttonHover};

    /* Show action buttons on hover */
    .item-actions-hover {
      opacity: 1;
    }
  }
`,n3=u.button`
  flex: 1;
  background: none;
  border: none;
  display: flex;
  align-items: center;
  gap: 8px;
  color: ${e=>e.$isActive?X.colors.white:X.colors.textDark};
  font-weight: ${e=>e.$isActive?X.fontWeights.semiBold:X.fontWeights.regular};
  font-size: ${X.fontSizes.bodySmall};
  text-align: left;
  cursor: pointer;
  min-width: 0;
  padding: 0;
  height: 100%;

  .material-symbols-outlined {
    font-size: 18px;
    color: ${e=>e.$isActive?X.colors.accent:X.colors.textDark};
  }

  .config-title-text {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &:hover {
    color: ${X.colors.white};
  }
`,r3=u.div.attrs({className:`item-actions-hover`})`
  display: flex;
  gap: 4px;
  opacity: ${e=>+!!e.$isActive};
  transition: opacity 0.15s ease-in-out;

  @media (max-width: 1023px) {
    opacity: 1;
  }
`,i3=u.button`
  background: none;
  border: none;
  color: ${X.colors.textDark};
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
    background-color: ${X.colors.border};
    color: ${X.colors.white};
  }
`,a3=u.form`
  display: flex;
  align-items: center;
  gap: 4px;
  width: 100%;
  height: 100%;
`,o3=u.input`
  flex: 1;
  background: transparent;
  border: none;
  height: 100%;
  padding: 0;
  color: ${X.colors.white};
  font-size: ${X.fontSizes.bodySmall};
  font-weight: ${X.fontWeights.semiBold};

  &:focus {
    outline: none;
  }
`,s3=u.button`
  background: none;
  border: none;
  color: ${X.colors.textDark};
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
    color: ${X.colors.white};
  }
`,c3=u.div`
  text-align: center;
  color: ${X.colors.textDark};
  font-size: ${X.fontSizes.bodySmall};
  margin-top: 2rem;
  font-style: italic;
`,l3=u.div`
  padding: 8px 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
`,u3=u.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  width: 100%;
`,d3=u.button`
  background-color: transparent;
  transition:
    color 0.15s ease-in-out,
    background-color 0.15s ease-in-out,
    border-color 0.15s ease-in-out,
    box-shadow 0.15s ease-in-out;
  border: 1px solid ${X.colors.border};
  border-radius: 6px;
  color: ${X.colors.white};
  display: flex;
  align-items: center;
  padding: 8px 12px;
  text-decoration: none;
  cursor: pointer;
  font-size: ${X.fontSizes.bodySmall};
  line-height: 16px;
  gap: 6px;
  height: 34px;

  .material-symbols-outlined {
    font-size: ${X.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${X.colors.buttonHover};
  }
`,f3=u.div`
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
    background-color: ${X.colors.accent};
  }

  @media (max-width: 639px) {
    display: none;
  }
`,p3=class extends C0{parseUrl(e){let t=`main`,n,r=m0(e).pathname.split(`/`).filter(Boolean),[i,a]=r;if(!i||!a)throw Error(`Invalid Codeberg URL. Must contain owner and repository name.`);let o=a,s=r.length===2||r.length===5&&r[2]===`src`&&(r[3]===`branch`||r[3]===`commit`);return s?r.length===5&&(t=r[4]??t):r.length>=5&&r[2]===`src`&&(r[3]===`branch`||r[3]===`commit`)?(t=r[4]??t,n=r.slice(5).join(`/`)):n=r.slice(2).join(`/`),o.endsWith(`.git`)&&(o=o.slice(0,-4)),{owner:i,repo:o,branch:t,filePath:n,isRepoRoot:s}}async fetchFileContent(e,t,n,r){let i=`https://codeberg.org/api/v1/repos/${e}/${t}/raw/${n}?ref=${r}`,a=await fetch(i);if(a.status===429)throw new $(u0(`codeberg.org`,a));if(!a.ok)throw Error(`Failed to fetch file content from Codeberg API: ${a.status}`);return await a.text()}async listDirectory(e,t,n,r){let i=`https://codeberg.org/api/v1/repos/${e}/${t}/contents${n?`/${n}`:``}?ref=${r}`,a=await fetch(i);if(a.status===429)throw new $(u0(`codeberg.org`,a));if(!a.ok){let e=`Failed to list directory from Codeberg API: ${a.status}`;throw a.status===404?new d0(e):Error(e)}let o=await a.json();if(!Array.isArray(o))throw Error(`Target path is not a directory`);return o.map(e=>{let t=e.path||e.name;return e.type===`submodule`?{name:e.name,path:t,type:`submodule`,commit:e.sha}:{name:e.name,path:t,type:e.type}})}};h0.register(new p3,[`codeberg.org`,`www.codeberg.org`]);var m3=new class extends C0{parseUrl(e){let t=`main`,n,r=!0,i=m0(e),a=i.origin,o=i.pathname.split(`/`).filter(Boolean),[s,c]=o;if(!s||!c)throw Error(`Invalid Forgejo/Gitea URL. Must contain owner and repository name.`);let l=c;return(r=o.length===2||o.length===5&&o[2]===`src`&&(o[3]===`branch`||o[3]===`commit`))?o.length===5&&(t=o[4]??t):o.length>=5&&o[2]===`src`&&(o[3]===`branch`||o[3]===`commit`)?(t=o[4]??t,n=o.slice(5).join(`/`)):n=o.slice(2).join(`/`),l.endsWith(`.git`)&&(l=l.slice(0,-4)),{owner:s,repo:l,branch:t,filePath:n,isRepoRoot:r,host:a}}async fetchFileContent(e,t,n,r,i){let a=`${i}/api/v1/repos/${e}/${t}/raw/${n}?ref=${r}`,o=await fetch(a);if(o.status===429)throw new $(u0(new URL(i).host,o));if(!o.ok)throw Error(`Failed to fetch file content from Gitea/Forgejo API: ${o.status}`);return await o.text()}async listDirectory(e,t,n,r,i){let a=`${i}/api/v1/repos/${e}/${t}/contents${n?`/${n}`:``}?ref=${r}`,o=await fetch(a);if(o.status===429)throw new $(u0(new URL(i).host,o));if(!o.ok){let e=`Failed to list directory from Gitea/Forgejo API: ${o.status}`;throw o.status===404?new d0(e):Error(e)}let s=await o.json();if(!Array.isArray(s))throw Error(`Target path is not a directory`);return s.map(e=>{let t=e.path||e.name;return e.type===`submodule`?{name:e.name,path:t,type:`submodule`,commit:e.sha}:{name:e.name,path:t,type:e.type}})}};h0.register(m3);var h3=({processInjectionsWithConflictResolution:e,setError:t,showAddressError:n})=>{let[r,i]=O.useState(!1),a=O.useRef(!1);return O.useEffect(()=>{let r=e=>{F(e instanceof Error?e:String(e),!1,`repository_load`,`REPOSITORY_LOAD_FAILED`),n(`Failed to load from remote repository: ${e instanceof Error?e.message:String(e)}`)};a.current||(a.current=!0,(async()=>{let a=new URLSearchParams(window.location.search),o=a.get(`github`),s=a.get(`codeberg`),c=ev(a);if(c){if(s&&!s.includes(`codeberg.org`))c=`https://codeberg.org/${s}`;else if(o&&!o.includes(`github.com`))c=`https://github.com/${o}`;else if(!o&&!s){let e=nv(`forgejo`,c);if(`error`in e){n(e.error),F(e.error,!1,`repository_load`,`REPOSITORY_LOAD_FAILED`);return}c=e.url}i(!0),console.log(`[useConfigLoader] Loading from URL parameter:`,c);try{let n=await E0(c);console.log(`[useConfigLoader] Fetch result:`,{configLength:n.config.length,footprintsCount:n.footprints.length,outlinesCount:n.outlines.length,configPath:n.configPath,rateLimitWarning:n.rateLimitWarning}),n.rateLimitWarning&&t(n.rateLimitWarning),await e(r0(n.footprints,n.outlines,n.templates),n.config)}catch(e){r(e)}finally{i(!1)}}})().catch(r))},[e,t,n]),{isLoading:r}},g3=()=>{let[e]=Z(`debug`),[t]=Z(`autoGen`),[n]=Z(`autoGen3D`),[r]=Z(`kicanvasPreview`),[i]=Z(`stlPreview`),[a]=Z(`autorouting`),[o]=Z(`sendUsageMetrics`),s=O.useRef(null);O.useEffect(()=>{vn()},[o]),O.useEffect(()=>{let c={debug:e,autoGen:t,autoGen3D:n,kicanvasPreview:r,stlPreview:i,autorouting:a,sendUsageMetrics:o},{sendUsageMetrics:l,...u}=c,d=s.current;if(s.current=c,!d){P(`settings_loaded`,{...u});return}let f=Object.keys(c).find(e=>c[e]!==d[e]);P(`setting_changed`,{...f?{setting_name:f,setting_value:c[f]}:{},...u})},[e,t,n,r,i,a,o])},_3={setInjectionInput:oc,setConfigInput:ed,generateNow:W,getCurrentInjections:()=>K()??[],setError:M},v3=e=>{let t=R(e=>e.configInput),n=ip(),r=af(e=>e.isWorkerReady),i=Cm(e=>e.showSettings),[a]=Z(`debug`),[o]=Z(`autoGen`),[s]=Z(`autoGen3D`);O.useEffect(()=>xu(),[]),O.useEffect(()=>{ci()},[]),O.useEffect(()=>{e&&M(e)},[e]),O.useEffect(tc,[]),g3();let{currentConflict:c,processInjectionsWithConflictResolution:l,handleConflictResolution:u,handleConflictCancel:d}=rp(_3),{isLoading:f}=h3({processInjectionsWithConflictResolution:l,setError:M,showAddressError:wu});return O.useEffect(()=>{let c=new URLSearchParams(window.location.search);Es({configInput:t,injectionInput:n,autoGen:o,autoGen3D:s,debug:a,showSettings:i,isConfigLoading:f,generatesOnLoad:!e&&!ev(c),isWorkerReady:r})},[t,n,o,s,a,i,f,e,r]),{currentConflict:c,handleConflictResolution:u,handleConflictCancel:d}},y3=3e4,b3=e=>{try{let t=JSON.parse(e);if(t&&typeof t==`object`)return t}catch{try{let t=D.load(e);if(t&&typeof t==`object`)return t}catch{return e}}return e},x3=async(e,t,n)=>{n.addEventListener(`abort`,e.dispose,{once:!0});try{return await e.request(t,{timeoutMs:y3}).response}finally{n.removeEventListener(`abort`,e.dispose),e.dispose()}},S3=async(e,t,n,r,i)=>{if(r())throw Error(`Aborted`);let a=ha(),o;if(!a)throw new bt(`GENERATION_WORKER_FAILED`,{cause:`Failed to create Ergogen worker`});try{o=await x3(pa(a,`export-compile-`),{type:`generate`,inputConfig:b3(e),injectionInput:t,options:{debug:n}},i)}catch(e){throw e instanceof U?e.reason===`cancelled`?Error(`Aborted`):e.reason===`timeout`?new bt(`GENERATION_WORKER_TIMEOUT`,{cause:`Compilation timed out`}):new bt(`GENERATION_WORKER_FAILED`,{cause:e.message}):e}if(o.type===`error`)throw new bt(o.code,{cause:o.error});return o.results},C3=(e,t)=>F(t,!1,`bulk_download`,e),w3=async(e,t,n)=>{if(t()||!e.cases||Object.keys(e.cases).length===0)return e;let r=ga();if(!r)return C3(`STL_WORKER_FAILED`,`Failed to create JSCAD worker`),e;try{let t=await x3(ma(r),{type:`batch_jscad_to_stl`,results:e},n);if(t.type===`success`)return t.results??e;C3(`STL_CONVERSION_FAILED`,t.error??`Conversion failed`)}catch(e){if(!(e instanceof U))throw e;e.reason===`timeout`?C3(`STL_CONVERSION_FAILED`,`Conversion timed out`):e.reason===`crashed`&&C3(`STL_WORKER_FAILED`,e.message)}return e},T3=async(e,t,n,r,i)=>{let a=_i(n),o={...t},s=[];for(let[t,n]of Object.entries(e)){if(i())break;let c=Object.values(o).find(e=>e.sourceName===t);if(c&&vc(c,e,a)===`fresh`||!dc(t,o,n))continue;let l=pc(t,Object.keys(e),o,{});try{let e=await r(n);if(e.pcb===n)continue;o[l]={sourceName:t,routedName:l,pcb:e.pcb,dsn:e.dsn,ses:e.ses,sourcePcb:n,settingsKey:a,status:e.status,unrouted:e.unrouted,stoppedBy:e.stoppedBy,durationMs:e.durationMs}}catch(e){if(i())break;if(e instanceof dl&&e.reason===`no_nets`)continue;let t=e instanceof Error?e.message:String(e);F(t,!1,`bulk_download`,fl(e)),s.push({routedName:l,message:t})}}return{entries:o,failures:s}},E3=async(e,t,n,r,i,a,o,s={})=>{let c=new x_.default,l=new Set,u=()=>o()||s.signal?.aborted===!0;if(i){for(let[t,n]of e.entries()){if(u())return;a(t,e.length,n.name);let r=C_(l,n.name);c.file(`${r}.yaml`,n.config)}if(t&&t.length>0){if(u())return;w_(c,t)}return u()?void 0:(a(e.length,e.length,`Creating ZIP...`),await E_(c,`ergogen-config-all`),{succeededCount:e.length,failedCount:0})}let d=la(t),f=e.map(e=>({configRecord:e,folderName:C_(l,e.name)})),p=new AbortController,m=()=>p.abort();s.signal?.addEventListener(`abort`,m,{once:!0});let h=hi(s.settings),g,_=Promise.resolve(),v=e=>{let t=_.then(()=>{if(u())throw Error(`Aborted`);return(g??=_l()).routePcb(e,{settings:h,signal:p.signal})});return _=t.catch(()=>void 0),t},y=new Set,b=0,x=0,S=0,C=Math.min(4,navigator.hardwareConcurrency||2),w=async({configRecord:i,folderName:o})=>{if(u())return;y.add(i.name),a(b,e.length,Array.from(y).join(`, `));let l=c.folder(o);if(!l)y.delete(i.name),b++,a(b,e.length,Array.from(y).join(`, `));else try{let e=await S3(i.config,d,n,u,p.signal),a=e;if(r&&e.cases&&Object.keys(e.cases).length>0&&(a=await w3(e,u,p.signal)),u())return;let o=i.id!==void 0&&s.existingRoutedByConfigId?.[i.id]||{},{entries:c,failures:f}=s.autorouteUnrouted?await T3(a.pcbs??{},o,h,v,u):{entries:o,failures:[]};if(u())return;l.file(`config.yaml`,i.config);let m=l.folder(`outputs`);if(m){T_(m,i.config,mc(a,c).results??a,n,r);for(let{routedName:e,message:t}of f)m.folder(`pcbs`)?.file(`${e}.error.txt`,`Autorouting failed: ${t}`)}t&&t.length>0&&w_(l,t),x++}catch(e){if(u())return;S++;let t=xt(e);F(`Failed to compile config ${i.name}: ${t}`,!1,`bulk_download`,e instanceof bt?e.code:void 0),l.file(`config.yaml`,i.config),l.file(`error.txt`,`Compilation failed: ${t}`)}finally{y.delete(i.name),b++,u()||a(b,e.length,Array.from(y).join(`, `))}};try{let t=[...f],n=[],r=async()=>{if(u()||t.length===0)return;let e=t.shift();await w(e),await r()};for(let e=0;e<Math.min(C,t.length);e++)n.push(r());return await Promise.all(n),u()?void 0:(a(e.length,e.length,`Creating ZIP...`),await E_(c,`ergogen-export-all`),{succeededCount:x,failedCount:S})}finally{m(),s.signal?.removeEventListener(`abort`,m)}},e6=({isOpen:e,configs:t,injections:n,debug:r=!1,stlPreview:i,onClose:a,autorouting:o=!1,isPreview:s=!1,activeConfigId:c,routedPcbs:l,autoroutingSettings:u,"data-testid":d})=>{let[f,p]=O.useState(new Set),[m,h]=O.useState(!0),[g,_]=O.useState(!1),[v,y]=O.useState(!1),[b,x]=O.useState(0),[S,C]=O.useState(``),w=O.useRef(!1),T=O.useRef(null),E=O.useRef(t);if(E.current=t,O.useEffect(()=>(e&&(p(new Set(E.current.map(e=>e.id))),y(!1),x(0),C(``),w.current=!1),()=>{w.current=!0,T.current?.abort()}),[e]),!e)return null;let ee=e=>{p(e?new Set(t.map(e=>e.id)):new Set)},D=(e,t)=>{let n=new Set(f);t?n.add(e):n.delete(e),p(n)},te=async()=>{if(f.size===0)return;y(!0),x(0),C(``),w.current=!1;let e=new AbortController;T.current=e;let d=t.filter(e=>f.has(e.id));P(`bulk_download_started`,{selected_configs_count:f.size,only_configs:m});try{let t=o&&!m&&!s?await sl(d.map(({id:e})=>e)):void 0;if(e.signal.aborted)return;t&&c&&f.has(c)&&l&&(t[c]={...t[c],...l});let a=await E3(d,n,r,i,m,(t,n,r)=>{e.signal.aborted||(x(t),C(r))},()=>w.current,{existingRoutedByConfigId:t,autorouteUnrouted:o&&g,settings:u,signal:e.signal});e.signal.aborted||(a&&a.succeededCount===0&&a.failedCount>0?P(`bulk_download_failed`,{selected_configs_count:f.size,failed_configs_count:a.failedCount,only_configs:m,failure_reason:`all_configs_failed`}):a&&a.failedCount>0?P(`bulk_download_partial`,{selected_configs_count:f.size,failed_configs_count:a.failedCount,only_configs:m}):P(`bulk_download_completed`,{selected_configs_count:f.size,only_configs:m}))}catch(t){e.signal.aborted||(F(t instanceof Error?t:String(t),!1,`bulk_download`,`BULK_DOWNLOAD_FAILED`),P(`bulk_download_failed`,{selected_configs_count:f.size,only_configs:m,failure_reason:`export_threw`,...t instanceof bt?{error_code:t.code}:{}}))}finally{e.signal.aborted||a()}},k=()=>{v&&!w.current&&P(`bulk_download_cancelled`,{selected_configs_count:f.size,completed_configs_count:b,only_configs:m}),w.current=!0,T.current?.abort(),a()},ne=f.size>0?b/f.size*100:0;return Y.jsx(t6,{"data-testid":d,children:Y.jsxs(n6,{"data-testid":d&&`${d}-box`,children:[Y.jsx(r6,{children:`Download Configurations`}),v?Y.jsxs(Y.Fragment,{children:[Y.jsxs(b6,{children:[Y.jsx(x6,{children:Y.jsx(S6,{style:{width:`${ne}%`}})}),Y.jsxs(C6,{children:[Y.jsx(w6,{children:S?S.includes(`, `)?Y.jsxs(`div`,{children:[`Generating:`,Y.jsx(E6,{children:S.split(`, `).map(e=>Y.jsx(`li`,{children:e},e))})]}):Y.jsxs(T6,{children:[`Generating `,S]}):Y.jsx(T6,{children:`Preparing...`})}),Y.jsxs(eb,{children:[b,` / `,f.size]})]})]}),Y.jsx(y6,{children:Y.jsx(nb,{onClick:k,size:`medium`,children:`Cancel`})})]}):Y.jsxs(Y.Fragment,{children:[Y.jsx(o6,{children:t.map(e=>{let t=f.has(e.id);return Y.jsx(s6,{children:Y.jsxs(l6,{htmlFor:`bulk-check-${e.id}`,children:[Y.jsx(u6,{id:`bulk-check-${e.id}`,checked:t,onChange:t=>D(e.id,t.target.checked)}),Y.jsx(d6,{$checked:t}),Y.jsx(c6,{children:e.name})]})},e.id)})}),Y.jsxs(i6,{children:[Y.jsx(a6,{onClick:()=>ee(!0),children:`Select All`}),Y.jsx(a6,{onClick:()=>ee(!1),children:`Deselect All`})]}),Y.jsxs(f6,{children:[Y.jsx(p6,{children:`Only download configs`}),Y.jsxs(m6,{$checked:m,htmlFor:`only-configs-switch`,children:[Y.jsx(h6,{type:`checkbox`,id:`only-configs-switch`,checked:m,onChange:e=>h(e.target.checked)}),Y.jsx(g6,{$checked:m}),Y.jsx(_6,{$checked:m})]})]}),o&&!m&&Y.jsxs(f6,{children:[Y.jsx(p6,{id:`autoroute-pcbs-label`,children:`Autoroute PCBs`}),Y.jsxs(m6,{$checked:g,htmlFor:`autoroute-pcbs-switch`,children:[Y.jsx(h6,{type:`checkbox`,role:`switch`,id:`autoroute-pcbs-switch`,"aria-labelledby":`autoroute-pcbs-label`,checked:g,onChange:e=>_(e.target.checked)}),Y.jsx(g6,{$checked:g}),Y.jsx(_6,{$checked:g})]})]}),!m&&Y.jsxs(v6,{children:[Y.jsx(`span`,{className:`material-symbols-outlined`,children:`warning`}),Y.jsxs(`span`,{children:[`Warning: Exporting generated outputs for multiple configurations may take a long time depending on the number of selected configurations, their complexity, and CPU speed.`,o&&g&&` Autorouting can take several minutes per board.`]})]}),Y.jsxs(y6,{children:[Y.jsx(tb,{onClick:k,size:`medium`,children:`Cancel`}),Y.jsxs(Q,{onClick:()=>void te(),disabled:f.size===0,size:`medium`,children:[`Download (`,f.size,`)`]})]})]})]})})},t6=u.div`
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
`,n6=u.div`
  background-color: ${X.colors.backgroundLight};
  border: 1px solid ${X.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,r6=u.h2`
  margin: 0 0 1rem 0;
  font-size: ${X.fontSizes.h3};
  color: ${X.colors.text};
`,i6=u.div`
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 1.5rem;
`,a6=u.button`
  background: none;
  border: none;
  color: ${X.colors.textDark};
  font-size: 11px;
  font-weight: ${X.fontWeights.regular};
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s ease;

  &:hover {
    background-color: ${X.colors.border};
    color: ${X.colors.white};
  }
`,o6=u.div`
  border: 1px solid ${X.colors.border};
  background-color: ${X.colors.background};
  border-radius: 6px;
  padding: 0.5rem;
  max-height: 200px;
  overflow-y: auto;
  margin-bottom: 0.5rem;
  display: flex;
  flex-direction: column;
  gap: 6px;
`,s6=u.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,c6=u.span`
  color: ${X.colors.text};
  font-size: 13px;
  user-select: none;
`,l6=u.label`
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  width: 100%;
  padding: 4px 0;
`,u6=u.input.attrs({type:`checkbox`})`
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;
`,d6=u.div`
  width: 16px;
  height: 16px;
  background-color: ${e=>e.$checked?X.colors.accent:`transparent`};
  border: 2px solid
    ${e=>e.$checked?X.colors.accent:X.colors.border};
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
    border: solid ${X.colors.white};
    border-width: 0 2px 2px 0;
    transform: rotate(45deg) translate(-0.5px, -1px);
  }

  ${l6}:hover & {
    border-color: ${X.colors.accent};
  }
`,f6=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  margin-bottom: 1rem;
`,p6=u.span`
  color: ${X.colors.text};
  font-size: ${X.fontSizes.base};
  user-select: none;
`,m6=u.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: pointer;
`,h6=u.input`
  opacity: 0;
  width: 0;
  height: 0;
`,g6=u.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?X.colors.accent:X.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,_6=u.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?`18px`:`2px`};
  width: 16px;
  height: 16px;
  background-color: ${X.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,v6=u.div`
  background-color: ${X.colors.warning};
  border: 1px solid ${X.colors.warningDark};
  border-radius: 6px;
  padding: 10px 12px;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  color: ${X.colors.warningDark};
  font-size: 13px;
  line-height: 1.4;

  .material-symbols-outlined {
    font-size: 18px;
    flex-shrink: 0;
    margin-top: 1px;
    color: ${X.colors.warningDark};
  }
`,y6=u.div`
  display: flex;
  gap: 0.75rem;
  justify-content: flex-end;
  margin-top: auto;
`,b6=u.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 1.5rem;
`,x6=u.div`
  background-color: ${X.colors.border};
  height: 8px;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 8px;
  width: 100%;
`,S6=u.div`
  background-color: ${X.colors.accent};
  height: 100%;
  transition: width 0.15s ease-out;
`,C6=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
`,w6=u.div`
  color: ${X.colors.text};
  max-width: 80%;
`,T6=u.span`
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,E6=u.ul`
  margin: 4px 0 0 16px;
  padding: 0;
  list-style-type: disc;
  color: ${X.colors.textDark};
  font-size: 13px;
  text-align: left;
  max-height: 80px;
  overflow-y: auto;

  li {
    margin-bottom: 2px;
  }
`,eb=u.span`
  color: ${X.colors.textDark};
  font-weight: ${X.fontWeights.semiBold};
`,tb=u(Q)`
  background-color: ${X.colors.backgroundLighter};
  color: ${X.colors.textDark};

  &:hover {
    background-color: ${X.colors.buttonHover};
  }
`,nb=u(tb)`
  width: 100%;
`;function rb(e,t,n){e.addEventListener(`statechange`,()=>{e.state===`installed`&&(navigator.serviceWorker.controller?(console.log(`[SW] New content is available. Will be used when all existing tabs are closed or you reload.`),n?.onUpdate?.(t)):(console.log(`[SW] Content is cached for offline use.`),n?.onSuccess?.(t)))})}async function ib(e,t){try{let n=await navigator.serviceWorker.register(e),r=null,i=e=>{e!==null&&e!==r&&(r=e,rb(e,n,t))};n.addEventListener(`updatefound`,()=>i(n.installing)),n.waiting&&navigator.serviceWorker.controller?t?.onUpdate?.(n):i(n.installing)}catch(e){F(e instanceof Error?e:String(e),!1,`service_worker`,`SERVICE_WORKER_FAILED`)}}async function ab(e,t){try{let n=await fetch(e,{headers:{"Service-Worker":`script`}}),r=n.headers.get(`content-type`);n.status===404||r!==null&&r.indexOf(`javascript`)===-1?(await(await navigator.serviceWorker.ready).unregister(),window.location.reload()):await ib(e,t)}catch{console.log(`[SW] No internet connection found. App is running in offline mode.`)}}var ob=({report:e,onAccept:t,onCancel:n,"data-testid":r})=>Y.jsx(sb,{"data-testid":r,children:Y.jsxs(cb,{"data-testid":r&&`${r}-box`,children:[Y.jsx(lb,{children:`Version Compatibility Warning`}),Y.jsx(ub,{children:`The shared link was created under a different environment. You may experience compatibility issues.`}),Y.jsxs(db,{children:[e.guiWarning&&Y.jsxs(fb,{"data-testid":r&&`${r}-gui-warning`,children:[Y.jsxs(pb,{children:[`GUI Version Mismatch`,Y.jsx(mb,{"data-testid":`gui-mismatch-badge`,children:`Mismatch`})]}),Y.jsxs(hb,{children:[`The shared link was created with a newer version of the GUI (`,Y.jsxs(`strong`,{children:[`v`,e.guiWarning.shared]}),`) than your current version (`,Y.jsxs(`strong`,{children:[`v`,e.guiWarning.current]}),`). Some interface options or features may not function as expected.`]})]}),e.ergogenWarning&&Y.jsxs(fb,{"data-testid":r&&`${r}-ergogen-warning`,children:[Y.jsxs(pb,{children:[`Ergogen Version Mismatch`,Y.jsx(mb,{"data-testid":`ergogen-mismatch-badge`,children:`Mismatch`})]}),Y.jsxs(hb,{children:[`The shared link was created with a newer version of Ergogen (`,Y.jsx(`strong`,{children:e.ergogenWarning.shared}),`) than your current version (`,Y.jsx(`strong`,{children:e.ergogenWarning.current}),`). Some features or syntax might not be supported.`]})]}),e.customErgogenWarning&&Y.jsxs(fb,{"data-testid":r&&`${r}-custom-ergogen-warning`,children:[Y.jsxs(pb,{children:[`Custom Ergogen Version Used`,Y.jsx(mb,{"data-testid":`custom-version-badge`,children:`Custom`})]}),Y.jsxs(hb,{children:[`The shared link was created using a custom version of Ergogen:`,` `,Y.jsx(`strong`,{children:e.customErgogenWarning.shared}),`.`,Y.jsx(`br`,{}),`You can investigate the repository used here:`,Y.jsx(`br`,{}),Y.jsx(gb,{href:e.customErgogenWarning.url,target:`_blank`,rel:`noopener noreferrer`,"data-testid":r&&`${r}-custom-repo-link`,children:e.customErgogenWarning.label})]})]})]}),Y.jsxs(_b,{children:[Y.jsx(yb,{onClick:n,size:`medium`,"data-testid":r&&`${r}-cancel`,"aria-label":`Cancel configuration loading`,children:`Cancel`}),Y.jsx(vb,{onClick:t,size:`medium`,"data-testid":r&&`${r}-accept`,"aria-label":`Accept and load configuration`,children:`Accept and Load`})]})]})}),sb=u.div`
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
`,cb=u.div`
  background-color: ${X.colors.backgroundLight};
  border: 1px solid ${X.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 550px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,lb=u.h2`
  margin: 0 0 0.5rem 0;
  font-size: ${X.fontSizes.h3};
  color: ${X.colors.error};
`,ub=u.p`
  margin: 0 0 1.5rem 0;
  font-size: ${X.fontSizes.base};
  color: ${X.colors.textDarker};
  line-height: 1.4;
`,db=u.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
`,fb=u.div`
  background-color: ${X.colors.backgroundLighter};
  border-left: 4px solid ${X.colors.warningDark};
  padding: 1rem;
  border-radius: 4px;
`,pb=u.div`
  font-size: ${X.fontSizes.base};
  font-weight: ${X.fontWeights.bold};
  color: ${X.colors.warningDark};
  margin-bottom: 0.25rem;
`,mb=u.span`
  background-color: ${X.colors.warningDark};
  color: ${X.colors.white};
  font-size: 10px;
  padding: 2px 6px;
  border-radius: 4px;
  margin-left: 8px;
  font-weight: ${X.fontWeights.semiBold};
  text-transform: uppercase;
  display: inline-block;
  vertical-align: middle;
`,hb=u.div`
  font-size: ${X.fontSizes.bodySmall};
  color: ${X.colors.textDark};
  line-height: 1.5;

  strong {
    color: ${X.colors.text};
  }
`,gb=u.a`
  display: inline-block;
  margin-top: 0.5rem;
  color: ${X.colors.accent};
  text-decoration: underline;
  word-break: break-all;

  &:hover {
    color: ${X.colors.accentSecondary};
  }
`,_b=u.div`
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
`,vb=u(Q)`
  background-color: ${X.colors.accent};
  color: ${X.colors.white};

  &:hover {
    background-color: ${X.colors.accentDark};
  }
`,yb=u(Q)`
  background-color: ${X.colors.backgroundLighter};
  color: ${X.colors.textDark};

  &:hover {
    background-color: ${X.colors.buttonHover};
  }
`,bb=null,xb=!1,Sb=e=>F(e,!1,`share_link`,`SHARE_LINK_INVALID`),Cb=()=>{xb||(bb=eg(),xb=!0,bb&&!bb.success&&Sb(bb.message));let e=bb;O.useState(()=>ic([]));let t=null,n=e?.success?e.config:null,[r,i]=O.useState(null);return O.useEffect(()=>{i(n)},[n]),e&&(e.success||(t=e.message),window.history.replaceState(null,``,window.location.pathname+window.location.search)),Y.jsxs(Y.Fragment,{children:[Y.jsx(wb,{hasInitialSharedConfig:n!==null,pendingSharedConfig:r}),Y.jsx(Eb,{shareLinkError:t})]})},wb=({hasInitialSharedConfig:e,pendingSharedConfig:t})=>{let n=R(e=>e.configInput!==``),r=d(),i=function(){let[e,t]=O.useState(null),n=O.useRef(!1),r=new URLSearchParams(window.location.search).has(`force_update`);if(O.useEffect(()=>{(function(e){if(!(`serviceWorker`in navigator)||new URL(`/`,window.location.href).origin!==window.location.origin)return;let t=()=>{let t=`/service-worker.js`;window.location.hostname===`localhost`||window.location.hostname===`[::1]`||window.location.hostname.match(/^127(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}$/)?(ab(t,e),navigator.serviceWorker.ready.then(()=>{console.log(`[SW] This web app is being served cache-first by a service worker. See https://cra.link/PWA for more details.`)})):ib(t,e)};document.readyState===`complete`?t():window.addEventListener(`load`,t,{once:!0})})({onUpdate:e=>{t(e)}})},[]),r)return()=>{console.log(`[SW] Force-update triggered via ?force_update URL parameter.`),window.location.reload()};if(e)return()=>{if(n.current)return;n.current=!0;let t;if(`serviceWorker`in navigator){let e=!1;navigator.serviceWorker.addEventListener(`controllerchange`,()=>{e||(e=!0,t&&clearTimeout(t),window.location.reload())})}let r=e.waiting;r?(r.postMessage({type:`SKIP_WAITING`}),t=setTimeout(()=>{window.location.reload()},1e3)):window.location.reload()}}(),a=function(){let[e,t]=O.useState(null),[n,r]=O.useState(!1),i=O.useRef(!1),[a,o]=O.useState(!1),s=new URLSearchParams(window.location.search).has(`force_install`);return O.useEffect(()=>{{let e=typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(display-mode: standalone)`).matches,t=window.navigator.standalone===!0;o(e||t)}let e=e=>{e.preventDefault(),t(e),console.log(`[PWA] beforeinstallprompt event fired and captured.`)},n=()=>{console.log(`[PWA] appinstalled event fired.`),o(!0),i.current=!1,r(!1)};return window.addEventListener(`beforeinstallprompt`,e),window.addEventListener(`appinstalled`,n),()=>{window.removeEventListener(`beforeinstallprompt`,e),window.removeEventListener(`appinstalled`,n)}},[]),{onInstall:()=>{if(!i.current){if(P(`pwa_install_click`),i.current=!0,r(!0),e){let n=e;Promise.resolve().then(()=>n.prompt()).then(()=>n.userChoice).then(e=>{e.outcome===`accepted`?(console.log(`[PWA] User accepted the install prompt`),P(`pwa_install_accepted`),o(!0)):(console.log(`[PWA] User dismissed the install prompt`),P(`pwa_install_dismissed`))}).catch(()=>{}).finally(()=>{i.current=!1,r(!1),t(null)})}else console.log(`[PWA] Install prompt triggered (deferredPrompt is not available on this device/browser)`),alert(`PWA installation is not supported by this browser or is restricted on this device. If you are on iOS/iPadOS, please open this site in Safari and select "Add to Home Screen" from the Share menu.`),i.current=!1,r(!1)}},isAvailable:!!e||s,isInstalled:a,isInstalling:n}}();O.useEffect(()=>{P(`page_view`,{page_path:r.pathname,stored_configs_count:L().configs.length})},[r.pathname]);let o=O.useRef(!1),[s,u]=O.useState(e),{currentConflict:f,processInjectionsWithConflictResolution:p,handleConflictResolution:m,handleConflictCancel:h}=rp({setInjectionInput:oc,setConfigInput:ad,generateNow:W,getCurrentInjections:()=>K()??[],onComplete:async(e,t)=>{let n=ra(t);if(!n.ok)throw n.error.cause},setError:M}),[g,_]=O.useState(null),v=(e,t)=>{let n=Tt,r=en(`github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935`),i=!0,a,o,s;if(e){let t=tn(n),r=tn(e);t&&r&&!nn(t,r)&&(i=!1,a={current:n,shared:e})}if(t){if(an(t)&&t!==r){i=!1;let e=Et(t);s={shared:t,url:e.url,label:e.label}}let e=rn(r)||aa(),n=rn(t);if(e&&n){let t=tn(e),r=tn(n);t&&r&&!nn(t,r)&&(i=!1,o={current:e,shared:n})}}return{isCompatible:i,guiWarning:a,ergogenWarning:o,customErgogenWarning:s}},b=O.useCallback((e,t)=>{t!==void 0&&t.length>0?p(t,e).catch(e=>{F(e instanceof Error?e:String(e),!1,`share_link`),M(`Failed to process injections: ${e instanceof Error?e.message:`Unknown error`}`)}):(ad(e),W(e,K(),{pointsonly:!1}).catch(H(M,`Failed to generate`)))},[p]),x=()=>{g&&(P(`shared_config_accepted`,{has_injections:!!(g.injections&&g.injections.length>0),injections_count:g.injections?.length||0}),b(g.config,g.injections),_(null))},S=()=>{g&&P(`shared_config_declined`,{has_injections:!!(g.injections&&g.injections.length>0),injections_count:g.injections?.length||0}),_(null)};O.useEffect(()=>{if(!t||o.current)return;o.current=!0,u(!1);let e=v(t.guiVersion,t.ergogenVersion);e.isCompatible?b(t.config,t.injections):_({config:t.config,injections:t.injections,report:e})},[t,b]),O.useEffect(()=>{let e=()=>{let e=eg();if(e){if(e.success){let t=e.config,n=v(t.guiVersion,t.ergogenVersion);n.isCompatible?b(t.config,t.injections):_({config:t.config,injections:t.injections,report:n}),window.history.replaceState(null,``,window.location.pathname+window.location.search)}else Sb(e.message),M(e.message),window.history.replaceState(null,``,window.location.pathname+window.location.search)}};return window.addEventListener(`hashchange`,e),()=>{window.removeEventListener(`hashchange`,e)}},[b]);let C=s||g!==null||f!==null;return Y.jsxs(Y.Fragment,{children:[g&&Y.jsx(ob,{report:g.report,onAccept:x,onCancel:S,"data-testid":`share-compatibility-dialog`}),f&&Y.jsx(lp,{injectionName:f.name,injectionType:f.type,onResolve:(e,t)=>{m(e,t).catch(Tb)},onCancel:h,"data-testid":`conflict-dialog`}),Y.jsx(e8,{}),Y.jsx(a2,{onUpdate:i}),Y.jsx(_2,{visible:af(yo),"data-testid":`loading-bar`}),Y.jsx(e4,{}),Y.jsx(t8,{}),Y.jsx(n8,{children:Y.jsxs(l,{children:[Y.jsx(c,{path:`/`,element:n?Y.jsx(b1,{pwaState:a}):C?null:Y.jsx(y,{to:{pathname:`/new`,search:r.search},replace:!0})}),Y.jsx(c,{path:`/new`,element:Y.jsx(cy,{})}),Y.jsx(c,{path:`*`,element:Y.jsx(y,{to:`/`,replace:!0})})]})})]})},Tb=H(M,`Failed to resolve the library conflict`),Eb=({shareLinkError:e})=>{let{currentConflict:t,handleConflictResolution:n,handleConflictCancel:r}=v3(e);return t?Y.jsx(lp,{injectionName:t.name,injectionType:t.type,onResolve:(e,t)=>{n(e,t).catch(Tb)},onCancel:r,"data-testid":`conflict-resolution-dialog`}):null},e8=()=>{let e=ip(),t=R(e=>e.configs),n=R(e=>e.activeConfigId),r=R(e=>e.isPreview),i=Cm(e=>e.isBulkDownloadOpen),[a]=Z(`debug`),[o]=Z(`stlPreview`),[s]=Z(`autorouting`),[c]=Z(`autoroutingSettings`),l=of(e=>e.routedPcbs);return i?Y.jsx(e6,{isOpen:!0,configs:t,injections:e,debug:a,stlPreview:o,autorouting:s,isPreview:r,activeConfigId:n??void 0,routedPcbs:l,autoroutingSettings:c,onClose:()=>Sm({isBulkDownloadOpen:!1}),"data-testid":`bulk-download-dialog`}):null},t8=()=>Y.jsx(l4,{isOpen:Cm(e=>e.showSideNav),onClose:()=>Sm({showSideNav:!1}),"data-testid":`side-navigation`}),n8=u.div`
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  overflow: auto;
`,r8=!1,i8=e=>{r8||=(e.editor.defineTheme(`ergogen-theme`,{base:`vs-dark`,inherit:!0,rules:[],colors:{"editor.background":X.colors.backgroundLight}}),!0)};vn();var a8=u.div`
  display: flex;
  flex-direction: column;
  color: ${X.colors.text};
  height: 100%;
  width: 100%;
  font-family: ${X.fonts.body};
`,o8=n`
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
    font-family: ${X.fonts.body};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    color: ${X.colors.text};
  }

  code {
    font-family: ${X.fonts.code};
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
`;w.config({paths:{vs:`/monaco/vs`}}),w.init().then(e=>{i8(e);let t=document.getElementById(`root`);k.createRoot(t).render(Y.jsx(O.StrictMode,{children:Y.jsx(b,{basename:`/`,children:Y.jsxs(a8,{children:[Y.jsx(o8,{}),Y.jsx(Cb,{})]})})}))}).catch(e=>{F(e instanceof Error?e:String(e),!0,`unhandled_rejection`)});export{F as n,X as t};