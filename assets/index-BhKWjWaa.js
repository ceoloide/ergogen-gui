const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/PcbPreview-BKFZGZGQ.js","assets/rolldown-runtime-9C0vUP4u.js","assets/vendor-DxycOb7v.js","assets/StlPreview-Cxjxbm6A.js","assets/three-Cop7JwGL.js"])))=>i.map(i=>d[i]);
import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{A as t,C as o,D as n,E as i,F as a,I as r,L as s,M as c,N as l,O as u,P as d,S as f,T as p,_ as m,b as h,f as g,g as _,h as v,j as y,k as b,m as x,p as S,v as C,w,x as T,y as E,z as D}from"./vendor-DxycOb7v.js";import{t as O}from"./js-yaml-CSDpS7SG.js";import{t as k}from"./jszip-CoA1kNXB.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var A=e(D()),j=e(r()),M=e(E()),N={info:`info`,deprecationWarning:`warning`,skippedWarning:`warning`,routingWarning:`warning`,error:`error`},P=[],F=(e,t)=>e.some(t)?e.filter(e=>!t(e)):e,I=(e,t,n,{topic:r=``,sticky:i=!1}={})=>{let a=e=>e.source===t&&e.topic===r;if(!n)return F(e,a);let o=e.find(a);if(o?.message===n&&(o.sticky||!i))return e;let s={source:t,severity:N[t],message:n,topic:r,sticky:i};return o?e.map(e=>e===o?s:e):[...e,s]},ee=[`error`,`deprecationWarning`,`skippedWarning`],te=(e,t)=>e.filter(e=>e.source===t).map(({message:e})=>e).join(`
`)||null,L=P,ne=new Set,re=e=>{if(e!==L){L=e;for(let e of ne)e()}},ie=()=>L,R=e=>(ne.add(e),()=>{ne.delete(e)}),z=(e,t,n)=>re(I(L,e,t,n)),B=e=>re(((e,t)=>F(e,e=>e.source===t))(L,e)),V=(e,t,n)=>{try{return{ok:!0,value:n()}}catch(n){return{ok:!1,error:{kind:e,key:t,cause:n}}}},ae=e=>{if(!e.ok)throw e.error.cause;return e.value},oe=e=>V(`read`,e,()=>localStorage.getItem(e)),se=(e,t)=>V(`write`,e,()=>localStorage.setItem(e,t)),ce=e=>V(`remove`,e,()=>localStorage.removeItem(e)),le=(e,t)=>V(`parse`,e,()=>JSON.parse(t)),H=e=>{let t=oe(e);return t.ok?t.value?le(e,t.value):{ok:!0,value:void 0}:t},ue=(e,t)=>V(`write`,e,()=>localStorage.setItem(e,JSON.stringify(t))),de=`ergogen:config`,fe=`ergogen:multi-config`,pe=`LOCAL_STORAGE_CONFIG`,me=`ergogen:deleted-config`,he=`ergogen:settings`,ge=`ergogen:config:`,_e=`ergogen:consent:sendUsageMetrics`,ve=`ergogen:injection`,ye=`Legacy Config`,be=`Legacy Config (older)`,xe=()=>({version:2,activeConfigId:null,configs:[]}),Se=e=>typeof e==`object`&&!!e&&`version`in e&&typeof e.version==`number`,Ce=(e,t)=>{if(!e)return{container:xe()};let n=le(fe,e);if(!n.ok)return{container:xe(),readError:n.error};let r=n.value;if(!Se(r))return{container:xe()};let i=V(`shape`,fe,()=>(r.configs||[]).map(e=>({...e,createdAt:e.createdAt||t,updatedAt:e.updatedAt||t})));return i.ok?{container:{...r,configs:i.value}}:{container:xe(),readError:i.error}},we=(e,t)=>{if(t===null)return``;let n=le(e,t);return n.ok&&typeof n.value==`string`?n.value:t},Te=e=>e.trim()===``,Ee=(e,t,n)=>{let{container:r,readError:i}=Ce(e.multiConfig,t),a=we(pe,e.legacyConfig),o=we(de,e.singleConfig),s=Te(o)?a:o;if(Te(s))return{container:r,stored:e,readError:i};let c=r.configs.some(e=>e.name===ye),l=new Set(r.configs.map(e=>e.name)),u=(e,r)=>{let i=e;for(let t=2;l.has(i);t++)i=`${e} ${t}`;return l.add(i),{id:n(),name:i,config:r,createdAt:t,updatedAt:t}},d=[{name:be,text:a===s?``:a},{name:ye,text:s}].filter(({text:e})=>!Te(e)&&!(e=>c&&r.configs.some(t=>t.config===e))(e)).map(({name:e,text:t})=>u(e,t)),f={...e,legacyConfig:null,singleConfig:null},p=d.at(-1);if(!p)return{container:r,stored:f,readError:i};let m={version:2,activeConfigId:c?r.activeConfigId:p.id,configs:[...r.configs,...d]};return{container:m,stored:{...f,multiConfig:JSON.stringify(m)},readError:i}},et=()=>{let e=oe(fe);if(!e.ok)return e;let t=oe(pe);if(!t.ok)return t;let n=oe(de);return n.ok?{ok:!0,value:{multiConfig:e.value,legacyConfig:t.value,singleConfig:n.value}}:n},tt=(e,t)=>{let n=[[fe,`multiConfig`],[pe,`legacyConfig`],[de,`singleConfig`]];for(let[r,i]of n){let n=t[i];if(n===e[i])continue;let a=n===null?ce(r):se(r,n);if(!a.ok)return a}return{ok:!0,value:void 0}},nt=()=>{let e=H(fe);return e.ok?{ok:!0,value:Se(e.value)?e.value.version:1}:e},rt=({version:e,activeConfigId:t,configs:n})=>ue(fe,{version:e,activeConfigId:t,configs:n}),it=7776e6,at=100,ot=e=>typeof e==`object`&&!!e&&`configs`in e&&Array.isArray(e.configs),st=(e,t)=>{let n=H(me);if(!n.ok)return n;let{version:r=1,configs:i}=ot(n.value)?n.value:{configs:[]};return ue(me,{version:r,configs:[...i,{...e,deletedAt:t.toISOString()}]})},ct=(e,t)=>{let n=e.filter(({deletedAt:e})=>t.getTime()-new Date(e).getTime()<=it);return n.length<=at?n:n.sort((e,t)=>new Date(e.updatedAt).getTime()-new Date(t.updatedAt).getTime()).slice(-100)},lt=e=>{let t=H(me);if(!t.ok)return t;let n=t.value;if(!ot(n))return{ok:!0,value:void 0};let r=V(`shape`,me,()=>ct(n.configs,e));return r.ok?ue(me,{version:n.version||1,configs:r.value}):r},ut={GENERATION_WORKER_FAILED:{kind:`app`,message:`The generation worker failed to load or threw an uncaught error.`,fix:`Reload the page. If the error comes back, report it with this console output.`},STL_WORKER_FAILED:{kind:`app`,message:`The STL conversion worker failed to load or threw an uncaught error.`,fix:`Reload the page. If the error comes back, turn off STL Preview in the settings and report the error with this console output.`},STL_CONVERSION_FAILED:{kind:`app`,message:`The STL conversion worker could not convert a case.`,fix:`Check that the case has a closed outline and an extrusion. If it does, report the error with this console output.`},STL_PREVIEW_FAILED:{kind:`app`,message:`The 3D preview of a case failed to render.`,fix:`Check that the browser has WebGL turned on. If the error comes back, turn off STL Preview in the settings and report the error with this console output.`},GENERATION_WORKER_TIMEOUT:{kind:`app`,message:`The generation worker did not finish in time.`,fix:`Generate the configuration alone in the editor. If it finishes there, download fewer configurations at once.`},CONFIG_INVALID:{kind:`config`,message:`Ergogen could not generate the configuration.`,fix:`Correct the configuration as the error under the editor says, then generate again.`},INJECTION_INVALID:{kind:`config`,message:`A custom footprint or template could not be loaded.`,fix:`Correct or delete the custom footprint or template that the error names, then generate again.`},SHARE_LINK_INVALID:{kind:`config`,message:`The app could not read the configuration in a share link.`,fix:`Copy the whole link again, or ask its sender for a new one.`},SHARE_LINK_COPY_FAILED:{kind:`app`,message:`The browser did not let the app copy a share link.`,fix:`Select the link in the dialog and copy it by hand, or allow clipboard access for this site.`},REPOSITORY_LOAD_FAILED:{kind:`config`,message:`The app could not load a configuration from a repository.`,fix:`Check the address of the repository, that it is public, and that it holds an Ergogen configuration, then load it again.`},LOCAL_FILE_LOAD_FAILED:{kind:`config`,message:`The app could not load a configuration from a local file.`,fix:`Choose a YAML or JSON file, or a ZIP or EKB archive that holds a configuration, then load it again.`},AUTOROUTING_BOARD_INVALID:{kind:`config`,message:`The autorouter could not read a PCB or its extra rules.`,fix:`Set the template of the PCB to kicad8, and correct the extra rules in the settings as the message beside the PCB says.`},AUTOROUTING_FAILED:{kind:`app`,message:`The autorouter stopped before it routed a PCB.`,fix:`Reload the page and route the PCB again, with a longer time limit in the settings if it ran out of time. If the error comes back, report it with this console output.`},BULK_DOWNLOAD_FAILED:{kind:`app`,message:`The app could not create the archive of the configurations.`,fix:`Download fewer configurations at once. If the error comes back, report it with this console output.`},CONFIG_STORAGE_FAILED:{kind:`app`,message:`The app could not read or write the configurations in the browser storage.`,fix:`Allow this site to store data, and free space if the storage is full. Do not clear the data of this site, because that deletes the configurations.`},SERVICE_WORKER_FAILED:{kind:`app`,message:`The browser did not register the service worker, so the app does not work offline.`,fix:`Allow this site to store data, then reload the page. Private windows can block service workers.`},UNCLASSIFIED:{kind:`app`,message:`The app caught an error that has no diagnostic code.`,fix:`Report the error with this console output, so that a maintainer can give it a code.`}},dt=class extends Error{code;constructor(e,t){super(ut[e].message,t),this.name=`DiagnosticError`,this.code=e}},ft=e=>e instanceof dt&&e.cause!==void 0?ft(e.cause):e instanceof Error?e.message:String(e),pt=`https://github.com/ceoloide/ergogen-gui/blob/main/docs/diagnostics.md`,mt=`.agents/skills/ergogen-gui-diagnostics/SKILL.md`,ht=(e,t,n)=>{let r=ut[e],i=e.toLowerCase();return[`${e}: ${r.message}`,...n===r.message?[]:[`Error: ${n}`],`Location: ${t}`,`Fix: ${r.fix}`,`Docs: ${pt}#${i}`,`Agents: ${mt}#${i}`].join(`
`)},gt=`0.23.17`,_t=e=>{let t=`v${C.version}`,n=C.version,r=typeof C.repository==`string`?C.repository:typeof C.repository==`object`&&C.repository!==null&&`url`in C.repository?C.repository.url:`https://github.com/ergogen/ergogen`,i=r.startsWith(`github:`)?r.replace(`github:`,`https://github.com/`):r.replace(/^git\+/,``).replace(/\.git$/,``);if(!e)return{label:t,url:i,displayText:n,isCustom:!1,isHash:!1,isTag:!1};if(e.includes(`@`)){let t=e.split(`@`),n=t[1]||e;return{label:e,url:e.startsWith(`ergogen@`)?`${i}/releases/tag/v${n}`:`https://www.npmjs.com/package/${t[0]}`,displayText:n,isCustom:!0,isHash:!1,isTag:!0}}let a=e.startsWith(`github:`)?e.slice(7):e,[o,s]=a.split(`#`),c=o===`ergogen/ergogen`,l=`https://github.com/${o}`;if(c){if(!s)return{label:`latest`,url:l,displayText:n,isCustom:!1,isHash:!1,isTag:!1};if(/^v\d+\.\d+\.\d+$/.test(s))return{label:s,url:`${l}/releases/tag/${s}`,displayText:s.slice(1),isCustom:!1,isHash:!1,isTag:!0};let e=s.length===40&&/^[0-9a-fA-F]{40}$/.test(s),r=e?t:s;return{label:s,url:e?`${l}/commit/${s}`:`${l}/tree/${s}`,displayText:r,isCustom:!0,isHash:e,isTag:!e}}if(!s)return{label:a,url:l,displayText:n,isCustom:!0,isHash:!1,isTag:!1};let u=s.length===40&&/^[0-9a-fA-F]{40}$/.test(s),d=u?t:s;return{label:a,url:u?`${l}/commit/${s}`:`${l}/tree/${s}`,displayText:d,isCustom:!0,isHash:u,isTag:!u}},vt=e=>{if(!e||e===`undefined`||e===`null`)return`github:ergogen/ergogen#v${C.version}`;if(e.includes(`@`)){let t=e.split(`@`),n=t[1]||e,r=t[0];return`github:${r===`ergogen`?`ergogen/ergogen`:r}#v${n}`}let[t,n]=(e.startsWith(`github:`)?e.slice(7):e).split(`#`);return n?`github:${t}#${n}`:`github:${t}#v${C.version}`},yt=e=>{let t=e.replace(/^v/,``).match(/^(\d+)\.(\d+)\.(\d+)/);return t?[Number(t[1]),Number(t[2]),Number(t[3])]:null},bt=(e,t)=>{let[n,r,i]=e,[a,o,s]=t;return n===a?r===o?i>=s:r>o:n>a},xt=e=>e.match(/(?:^|#|@|v)(\d+\.\d+\.\d+)/)?.[1]??null,St=e=>{let[t]=(e.startsWith(`github:`)?e.slice(7):e).split(`#`);return!e.startsWith(`github:`)&&!e.includes(`/`)?!1:t!==`ergogen/ergogen`},Ct=()=>{if(typeof window>`u`)return!1;let e=window.navigator;return typeof window.matchMedia==`function`&&window.matchMedia(`(display-mode: standalone)`).matches||e.standalone===!0},wt=e=>{if(typeof window>`u`)return!0;if(window.__FORCE_ANALYTICS__===!0||e&&e.startsWith(`G-TEST`))return!1;let t=window.location.hostname;return!!(t===`localhost`||t===`127.0.0.1`||t===`[::1]`||t.endsWith(`.localhost`))},Tt=()=>{if(typeof document>`u`||!document.cookie)return;let e=document.cookie.split(`;`);for(let t of e){let e=t.indexOf(`=`),n=(e>-1?t.substring(0,e):t).trim();if(n.startsWith(`_ga`)){document.cookie=`${n}=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`;let e=window.location.hostname.split(`.`);for(;e.length>0;){let t=e.join(`.`);document.cookie=`${n}=; Path=/; Domain=.${t}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,document.cookie=`${n}=; Path=/; Domain=${t}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,e.shift()}}}},Et=()=>{if(typeof indexedDB<`u`)try{indexedDB.deleteDatabase(`workbox-background-sync`)}catch{}},en=()=>{if(typeof window<`u`&&window.location)return`${window.location.origin&&window.location.origin!==`null`?window.location.origin:`${window.location.protocol||`https:`}//${window.location.hostname||`localhost`}`}${window.location.pathname||`/`}`},tn=()=>{if(typeof document>`u`||!document.referrer)return{};let e;try{e=new URL(document.referrer)}catch{return{}}return{page_referrer:e.origin===window.location.origin?`${e.origin}${e.pathname}`:document.referrer}},nn,rn=e=>{let t=H(e);if(t.ok)return t.value;if(t.error.kind!==`parse`)throw t.error.cause},an=()=>{if(rn(`ergogen:config:sendUsageMetrics`)===!1)return!0;let e=rn(he);return typeof e==`object`&&!!e&&`sendUsageMetrics`in e&&e.sendUsageMetrics===!1},on=()=>{if(typeof window>`u`)return!1;if(nn!==void 0)return nn;try{let e=rn(_e);if(typeof e==`boolean`)return e;if(an())return!1}catch{return!1}return!Ct()},sn=e=>{nn=ue(`ergogen:consent:sendUsageMetrics`,e).ok?void 0:e},cn=!1,ln=()=>{if(typeof window>`u`)return;let e=on(),t=`G-46F2L343EK`,n=wt(t),r=document.getElementById(`gtag-script`);if(r||(cn=!1),e&&!n){delete window[`ga-disable-`+t];let e=window,n={send_page_view:!1,allow_google_signals:!1,allow_ad_personalization_signals:!1},i=()=>e.gtag?.(`set`,{page_location:en(),...tn()});if(r)cn&&=(i(),e.gtag?.(`config`,t,{...n,...tn()}),!1);else{let r=document.createElement(`script`);r.async=!0,r.src=`https://www.googletagmanager.com/gtag/js?id=${t}`,r.id=`gtag-script`,document.head.appendChild(r);let a=e.dataLayer||[];e.dataLayer=a,e.gtag=function(){a.push(arguments)},e.gtag(`js`,new Date),i(),e.gtag(`config`,t,{...n,...tn()}),cn=!1}bn()}else window[`ga-disable-`+t]=!0,r&&(cn=!0),Tt(),Et(),xn()},un=new Set([`yaml`,`yml`,`json`,`zip`,`ekb`]),dn=e=>{let t=e.lastIndexOf(`.`),n=t>=0?e.slice(t+1).toLowerCase():``;return un.has(n)?n:`other`},fn=new Set([`footprint`,`outline`,`template`]),pn=e=>fn.has(e)?e:`other`,mn=100,hn=/^at\s|^[^\s@]*@\S+:\d+:\d+$/,gn=e=>{if(!e.stack)return;let t=String(e),n=(e.stack.startsWith(t)?e.stack.slice(t.length):e.stack).split(`
`).map(e=>e.trim()).filter(e=>hn.test(e));return n.length>0?n.join(` `).slice(0,mn):void 0},U=(e,t)=>{if(on()&&!wt(`G-46F2L343EK`)&&window.gtag){let n={page_location:en(),...tn()};window.gtag(`set`,n),window.gtag(`event`,e,{...n,gui_version:gt,ergogen_version:vt(`github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935`),is_pwa:Ct(),...t})}},W=(e,t,n,r=`UNCLASSIFIED`)=>{let i=e instanceof dt?e.code:r;console.error(ht(i,n,ft(e))),U(`exception`,{description:`[${n}] ${i}`,fatal:t,error_stack:e instanceof Error?gn(e):void 0,error_code:i,error_kind:ut[i].kind,error_location:n})},_n=!1,vn=e=>{W(e.error||e.message,!1,`unhandled_error`)},yn=e=>{W(e.reason||`Unhandled Promise Rejection`,!1,`unhandled_rejection`)},bn=()=>{typeof window<`u`&&(_n||=(window.addEventListener(`error`,vn),window.addEventListener(`unhandledrejection`,yn),!0))},xn=()=>{typeof window<`u`&&(_n&&=(window.removeEventListener(`error`,vn),window.removeEventListener(`unhandledrejection`,yn),!1))},Sn={isPreview:!1,previewConfig:null},Cn={prefix:`Untitled`,pattern:/^Untitled\s+(\d+)$/},wn={prefix:`Shared Config`,pattern:/^Shared\s+Config\s+(\d+)$/},Tn=(e,{prefix:t,pattern:n})=>{let r=e.map(({name:e})=>Number(n.exec(e)?.[1]??0));return`${t} ${Math.max(0,...r)+1}`},En=(e,t)=>e.find(e=>e.id===t),er=(e,t,n)=>e.map(e=>e.id===t?{...e,...n}:e),G=(e,t)=>({state:e,shouldPersist:!1,shouldResetLineage:!1,shouldClearResults:!1,...t&&{rejection:t}}),tr=e=>({...G(e),shouldPersist:!0}),nr=({documentVersion:e},t,n)=>{let r=En(t,n)?.config??``;return{state:{configs:t,activeConfigId:n,configInput:r,realtimeConfigInput:r,documentVersion:e+1,...Sn},shouldPersist:!0,shouldResetLineage:!0,shouldClearResults:!0}},rr=(e,t,n,{now:r,newId:i})=>{let a=i(),o={id:a,name:t,config:n,createdAt:r,updatedAt:r};return{id:a,configs:[...e,o]}},ir=(e,t,n,r)=>{let{id:i,configs:a}=rr(e.configs,t,n,r);return{...nr(e,a,i),createdId:i}},ar=(e,t,n)=>{let{id:r,configs:i}=rr(e.configs,Tn(e.configs,e.isPreview?wn:Cn),t,n);return{...tr({...e,...Sn,configs:i,activeConfigId:r,configInput:t,realtimeConfigInput:t}),createdId:r,...e.isPreview&&{isSavedPreview:!0}}},or=(e,t,n,r)=>{let i=n.trim();if(!i)return G(e,`emptyName`);let a=En(e.configs,t);if(!a)return G(e,`notFound`);if(a.name===i)return G(e);if(e.configs.some(e=>e.id!==t&&e.name.trim().toLowerCase()===i.toLowerCase()))return G(e,`duplicateName`);let o=er(e.configs,t,{name:i,updatedAt:r});return tr({...e,configs:o})},sr=(e,t)=>{let n=En(e.configs,t);if(!n)return G(e,`notFound`);let r=e.configs.filter(e=>e.id!==t),i=e.activeConfigId===t?null:e.activeConfigId;return e.isPreview?{...tr({...e,configs:r,activeConfigId:i}),deletedConfig:n}:e.activeConfigId===t||r.length===0?{...nr(e,r,null),deletedConfig:n}:{...tr({...e,configs:r}),shouldResetLineage:!0,deletedConfig:n}},cr=(e,t,n)=>t===e.configInput?G(e):e.isPreview||e.activeConfigId===null?ar(e,t,n):tr({...e,configs:er(e.configs,e.activeConfigId,{config:t,updatedAt:n.now}),configInput:t,realtimeConfigInput:t}),lr=({configs:e,activeConfigId:t,isPreview:n})=>n?`Shared Config`:En(e,t)?.name??``,ur=({configs:e,activeConfigId:t})=>{let n=En(e,t),r=n?.config??``;return{configs:e,activeConfigId:n?.id??null,configInput:r,realtimeConfigInput:r,documentVersion:0,...Sn}},dr=(e,t,n)=>{switch(t.type){case`selectConfig`:return t.id===null||En(e.configs,t.id)?nr(e,e.configs,t.id):G(e,`notFound`);case`createNewConfig`:return ir(e,t.name||Tn(e.configs,Cn),t.config,n);case`renameConfig`:return or(e,t.id,t.name,n.now);case`duplicateConfig`:{let r=En(e.configs,t.id);return r?ir(e,`${r.name} (Copy)`,r.config,n):G(e,`notFound`)}case`deleteConfig`:return sr(e,t.id);case`loadPreview`:return{state:{...e,configInput:t.config,realtimeConfigInput:t.config,documentVersion:e.documentVersion+1,isPreview:!0,previewConfig:t.config},shouldPersist:!1,shouldResetLineage:!0,shouldClearResults:!0};case`savePreviewConfig`:return e.isPreview?ar(e,e.configInput,n):G(e);case`setConfigInput`:return cr(e,t.config,n);case`updateRealtimeConfigInput`:return t.config===e.realtimeConfigInput?G(e):G({...e,realtimeConfigInput:t.config});case`updatePreviewSvg`:{let{id:n,previewSvg:r}=t,i=En(e.configs,n);if(!i||i.previewSvg===r)return G(e);let a=er(e.configs,n,{previewSvg:r});return tr({...e,configs:a})}}},fr={ok:!0,value:void 0},pr=({cause:e})=>W(e instanceof Error?e:String(e),!1,`config_storage`,`CONFIG_STORAGE_FAILED`),mr=e=>{e.ok||pr(e.error)},hr=()=>globalThis.crypto?.randomUUID?.()??`xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx`.replace(/[xy]/g,e=>{let t=Math.random()*16|0;return(e===`x`?t:t&3|8).toString(16)}),gr=()=>{let e=ae(et()),t=nt(),{container:n,stored:r,readError:i}=Ee(e,new Date().toISOString(),hr);return i&&pr(i),ae(tt(e,r)),{state:ur(n),isFromOlderRelease:!t.ok||t.value===1||!!(e.legacyConfig||e.singleConfig)}},_r,vr=new Set,yr=()=>_r??=gr(),K=()=>yr().state,br=e=>(vr.add(e),()=>{vr.delete(e)}),xr=({configs:e,activeConfigId:t})=>rt({version:2,activeConfigId:t,configs:e}),Sr=e=>{let t=yr(),n=new Date,r=dr(t.state,e,{now:n.toISOString(),newId:hr}),{state:i,shouldPersist:a,deletedConfig:o}=r;if(i===t.state)return{...r,stored:fr};_r={...t,state:i};let s=a?xr(i):fr;o&&s.ok&&mr(st(o,n));for(let e of vr)e();return{...r,stored:s}},Cr=e=>{Sr({type:`updateRealtimeConfigInput`,config:e})},wr=(e,t)=>{let{state:n,shouldPersist:r,rejection:i,stored:a}=Sr({type:`renameConfig`,id:e,name:t});return i===`emptyName`?z(`error`,`Configuration name cannot be empty`):i===`duplicateName`&&z(`error`,`A configuration named "${t.trim()}" already exists.`),ae(a),r&&U(`config_renamed`,{stored_configs_count:n.configs.length}),!i},Tr=()=>{let{state:e,isFromOlderRelease:t}=yr();return t?(ae(xr(e)),e.configs.filter(({previewSvg:e})=>!e)):[]},Er=()=>mr(lt(new Date)),q=e=>A.useSyncExternalStore(br,()=>e(K())),ei=()=>(q(({configInput:e})=>e),K().realtimeConfigInput);function ti(e,t){if(!e||typeof e!=`object`)return!1;for(let n of t)if(e[n]===!0)return!0;for(let n of Object.keys(e))if(ti(e[n],t))return!0;return!1}var ni=e=>Math.round((e+2**-52)*100)/100,ri=e=>{if(!e||typeof e!=`object`)return;let t=e.meta;if(!t||typeof t!=`object`)return;let n=t.zone;if(n){if(typeof n==`object`&&n)return n.name;if(typeof n==`string`)return n}},ii=e=>typeof e==`number`||typeof e==`string`||typeof e==`object`&&!!e;function ai(e,t,n,r){let i=O.load(e)||{},a=O.load(t)||{},o=i.outlines||{},s=Object.keys(o),c=s.filter(e=>!e.startsWith(`_`)).length,l=s.length,u=Object.keys(i.pcbs||{}).length,d=Object.keys(i.cases||{}).length,f=ti(i.pcbs,[`reversible`,`reverse`]),p=i.points||{},m=Object.keys(p.zones||{}).length,h=p.zones||{},g=Object.keys(h),_=ii(p.mirror),v=_||Object.values(h).some(e=>ii(e?.mirror)),y=g.filter(e=>{let t=h[e];return t&&typeof t==`object`&&(`columns`in t||`rows`in t)}),b=y.length,x=b>0,S=``,C=``,w=``,T=0,E=Object.keys(a);if(x){let e=[...y].sort(),t=[],n=[],r=[];for(let i of e){let e=h[i],o=Object.keys(e?.columns||{}),s=Object.keys(e?.rows||{}),c=_||ii(e?.mirror),l=E.filter(e=>{let t=a[e];if(ri(t)!==i)return!1;if(t&&typeof t==`object`){let e=t.meta;if(e&&typeof e==`object`&&e.mirrored===!0)return!1}return!0}).length;c&&(l*=2),t.push(o.length),n.push(s.length),r.push(l),T+=l}S=t.join(`,`),C=n.join(`,`),w=r.join(`,`)}let D=E.map(e=>{let t=a[e],n=ri(t);return{name:e,type:n&&y.includes(n)?`K`:`A`,x:ni(t?.x??0),y:ni(t?.y??0),r:ni(t?.r??0)}});D.sort((e,t)=>e.x===t.x?e.y===t.y?e.r===t.r?e.name.localeCompare(t.name):e.r-t.r:e.y-t.y:e.x-t.x);let k=function(e){function t(e,t){return e>>>t|e<<32-t}let n=[],r=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,528734635,0x5be0cd19],i=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,961987163,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,310598401,607225278,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0xfc19dc6,604807628,770255983,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x6ca6351,338241895,666307205,773529912,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,275423344,430227734,506948616,659060556,883997877,958139571,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2],a=unescape(encodeURIComponent(e));for(let e=0;e<a.length;e++){let t=a.charCodeAt(e);n[e>>2]=(n[e>>2]??0)|t<<24-e%4*8}let o=a.length;n[o>>2]=(n[o>>2]??0)|128<<24-o%4*8;let s=(o+8>>6)+1;n[s*16-1]=o*8;for(let e=0;e<s;e++){let a=[];for(let t=0;t<16;t++)a[t]=n[e*16+t]||0;for(let e=16;e<64;e++){let n=a[e-2]??0,r=a[e-7]??0,i=a[e-15]??0,o=a[e-16]??0,s=t(i,7)^t(i,18)^i>>>3,c=t(n,17)^t(n,19)^n>>>10;a[e]=o+s+r+c|0}let o=r[0],s=r[1],c=r[2],l=r[3],u=r[4],d=r[5],f=r[6],p=r[7];for(let e=0;e<64;e++){let n=t(u,6)^t(u,11)^t(u,25),r=u&d^~u&f,m=p+n+r+(i[e]??0)+(a[e]??0)|0,h=(t(o,2)^t(o,13)^t(o,22))+(o&s^o&c^s&c)|0;p=f,f=d,d=u,u=l+m|0,l=c,c=s,s=o,o=m+h|0}r[0]=r[0]+o|0,r[1]=r[1]+s|0,r[2]=r[2]+c|0,r[3]=r[3]+l|0,r[4]=r[4]+u|0,r[5]=r[5]+d|0,r[6]=r[6]+f|0,r[7]=r[7]+p|0}let c=``;for(let e of r)c+=(e>>>24&255).toString(16).padStart(2,`0`),c+=(e>>>16&255).toString(16).padStart(2,`0`),c+=(e>>>8&255).toString(16).padStart(2,`0`),c+=(e&255).toString(16).padStart(2,`0`);return c}(D.map(e=>`${e.type}${e.x.toString()};${e.y.toString()};${e.r.toString()}`).join(`|`)).substring(0,12),A=!v&&f?T*2:T;return{total_generation_time_ms:n,count_outlines:c,count_raw_outlines:l,count_pcbs:u,count_cases:d,is_reversible:f,is_mirrored:v,count_zones:m,matrix_zones:b,has_matrix:x,matrix_col_counts:S,matrix_row_counts:C,matrix_key_counts:w,matrix_keys:T,keyboard_keys:A,config_id:k,previous_config_id:r}}var oi=e=>Array.isArray(e)&&e.length===3&&typeof e[0]==`string`&&typeof e[1]==`string`&&typeof e[2]==`string`,si=(e,t,n)=>!n||n.length===0?{hasConflict:!1}:n.some(n=>oi(n)&&n[0]===e&&n[1]===t)?{hasConflict:!0,conflictingName:t}:{hasConflict:!1},ci=(e,t)=>{if(!t||t.length===0)return[];let n=[];for(let r of e){if(!oi(r))continue;let[e,i]=r,a=si(e,i,t);a.hasConflict&&n.push({injection:r,conflict:a})}return n},li=(e,t,n)=>{if(!n||n.length===0)return t;let r=new Set(n.filter(t=>oi(t)&&t[0]===e).map(e=>e[1])),i=1,a=`${t}_${i}`;for(;r.has(a);)i++,a=`${t}_${i}`;return a},ui=(e,t,n)=>{let r=t?[...t]:[];for(let t of e){if(!oi(t)){console.warn(`[mergeInjectionArraysWithResolution] Skipping invalid injection format:`,t);continue}let[e,i,a]=t;if(!si(e,i,r).hasConflict)r.push([e,i,a]);else if(n!==`skip`){if(n===`overwrite`){let t=r.findIndex(t=>oi(t)&&t[0]===e&&t[1]===i);t!==-1&&(r[t]=[e,i,a])}else if(n===`keep-both`){let t=li(e,i,r);r.push([e,t,a])}}}return r},di=e=>{let[t,n]=A.useState([]),r=t[0]??null,[i,a]=A.useState(null),[o,s]=A.useState(null),[c,l]=A.useState(null),u=A.useRef(!1),d=A.useCallback(async(t,r,i=null,o)=>{let c=o||e.getCurrentInjections();if(t.length===0){e.setInjectionInput(c),e.setConfigInput(r),await e.generateNow(r,c,{pointsonly:!1}),await e.onComplete?.(r,c);return}let u=t.filter(e=>oi(e)?!0:(console.warn(`[useInjectionConflictResolution] Skipping invalid injection format:`,e),!1));if(u.length===0){e.setInjectionInput(c),e.setConfigInput(r),await e.generateNow(r,c,{pointsonly:!1}),await e.onComplete?.(r,c);return}let d=ci(u,c);if(d.length>0&&!i){let t=d.flatMap(({injection:e,conflict:t})=>oi(e)&&t.hasConflict?[{injection:e,conflict:t}]:[]);U(`conflict_encountered`,{conflict_count:d.length}),n(t),a(u),s(r),l(c),e.onConflictPause?.();return}let f=ui(u,c,i||`skip`);e.setInjectionInput(f),e.setConfigInput(r),await e.generateNow(r,f,{pointsonly:!1}),await e.onComplete?.(r,f)},[e]),f=A.useCallback(async(r,d)=>{let f=t[0];if(!u.current&&i&&o!==null&&f){if(d){u.current=!0;let d=o,f=c||e.getCurrentInjections(),p=i,m=t.length;n([]),a(null),s(null),l(null),U(`conflict_resolved`,{strategy:r,apply_to_all:!0,remaining_count:m});try{let t=ui(p,f,r);e.setInjectionInput(t),e.setConfigInput(d),await e.generateNow(d,t,{pointsonly:!1}),await e.onComplete?.(d,t)}finally{u.current=!1}}else{U(`conflict_resolved`,{strategy:r,apply_to_all:!1,remaining_count:t.length});let[d,p]=f.injection,m=f.injection,h=t.slice(1);n(h);let g=[...c||e.getCurrentInjections()],_=[...i||[]];if(r===`overwrite`)g=g.filter(e=>e[0]!==d||e[1]!==p);else if(r===`skip`)_=_.filter(e=>e[0]!==d||e[1]!==p||e[2]!==m[2]);else if(r===`keep-both`){let e=[d,li(d,p,g),m[2]];g=[...g,e],_=_.filter(e=>e[0]!==d||e[1]!==p||e[2]!==m[2])}if(h.length===0){u.current=!0;let t=o;a(null),s(null),l(null);try{let n=ui(_,g,`skip`);e.setInjectionInput(n),e.setConfigInput(t),await e.generateNow(t,n,{pointsonly:!1}),await e.onComplete?.(t,n)}finally{u.current=!1}}else l(g),a(_)}}},[i,o,c,t,e]),p=A.useCallback(()=>{n([]),a(null),s(null),l(null)},[]),m=A.useCallback(()=>{U(`conflict_cancelled`,{remaining_count:t.length}),p(),e.setError?.(`Loading cancelled by user`)},[e,p,t.length]);return{currentConflict:A.useMemo(()=>r?{name:r.injection[1],type:r.injection[0]}:null,[r]),processInjectionsWithConflictResolution:d,handleConflictResolution:f,handleConflictCancel:m,clearConflicts:p}},fi={templates:`4.3.0`,outlines:`4.3.0`},pi=()=>C.version,mi=e=>{let[t=``]=e.split(`-`),n=t.replace(/^v/,``).split(`.`);for(;n.length<3;)n.push(`0`);return n.length>3||!n.every(e=>/^\d+$/.test(e))?null:[Number(n[0]),Number(n[1]),Number(n[2])]},hi=(e,t)=>{let n=mi(e),r=mi(t);if(!n||!r)return!1;let[i,a,o]=n,[s,c,l]=r;return i===s&&(a>c||a===c&&o>=l)},gi=(e,t)=>{let n=yt(t),r=yt(fi[e]);return n!==null&&r!==null&&bt(n,r)},J=e=>{if(typeof window<`u`&&window.location)try{let t=new URLSearchParams(window.location.search).get(`ff_${e}`);if(t===`true`)return!0;if(t===`false`)return!1}catch(e){console.warn(`[FeatureFlags] Failed to check URL query parameters:`,e)}let t={templates:``,outlines:``}[e];return t===`true`||t!==`false`&&gi(e,pi())},_i=e(k()),vi=(e,t)=>{let n=`${t}/`,r=e;return r.startsWith(n)&&(r=r.substring(n.length)),r=r.replace(/\.(js|svg)$/,``)},yi=e=>{let t=e.file(`config.yaml`)||e.file(`config.yml`);if(!(t||=e.file(/^config\.(yaml|yml)$/i)[0]??null))throw Error(`The archive is missing a config.yaml file in the root directory.`);return t},bi=(e,t)=>{if(t&&e>52428800)throw Error(`File exceeds the maximum size limit of 50MB for archives (current size: ${(e/1048576).toFixed(1)}MB).`);if(!t&&e>0xa00000)throw Error(`File exceeds the maximum size limit of 10MB for text files (current size: ${(e/1048576).toFixed(1)}MB).`)},xi=(e,t,n)=>{let r=[];return e.forEach(e=>r.push([`footprint`,e.name,e.content])),t.forEach(e=>r.push([`outline`,e.name,e.content])),n.forEach(e=>r.push([`template`,e.name,e.content])),r},Si=async e=>{let t;try{t=await _i.default.loadAsync(e)}catch{throw Error(`The file appears to be corrupted. Please verify the file and try again.`)}let n=await yi(t).async(`string`),r=[],i=[];return t.forEach((e,t)=>{if(t.dir)return;let n=e.startsWith(`outlines/`)&&/\.(js|svg)$/.test(e);if(n||e.endsWith(`.js`)){if(e.startsWith(`footprints/`)){let n=t.async(`string`).then(t=>{let n=vi(e,`footprints`);r.push({type:`footprint`,name:n,content:t})});i.push(n)}else if(n&&J(`outlines`)){let n=t.async(`string`).then(t=>{let n=vi(e,`outlines`);r.push({type:`outline`,name:n,content:t})});i.push(n)}else if(e.startsWith(`templates/`)&&J(`templates`)){let n=t.async(`string`).then(t=>{let n=vi(e,`templates`);r.push({type:`template`,name:n,content:t})});i.push(n)}}}),await Promise.all(i),{config:n,injections:r}},Ci=40,wi=3,Y=class extends Error{constructor(e){super(e),this.name=`RateLimitError`}},Ti=/^[A-Z][a-z]{2}, \d{2} [A-Z][a-z]{2} \d{4} \d{2}:\d{2}:\d{2} GMT$/,Ei=e=>{let t=e?.trim()??``,n;if(/^\d+$/.test(t))n=Number(t);else if(Ti.test(t))n=Math.ceil((Date.parse(t)-Date.now())/1e3);else return null;return n>0?n:null},ea=e=>{let[t,n]=e<60?[e,`second`]:e<3600?[Math.ceil(e/60),`minute`]:[Math.ceil(e/3600),`hour`];return`${t} ${n}${t===1?``:`s`}`},ta=(e,t)=>{let n=Ei(t.headers.get(`Retry-After`));return`Too many requests to ${e}. Please wait${n===null?``:` ${ea(n)}`} and try again.`},na=class extends Error{constructor(e){super(e),this.name=`NotFoundError`}},ra=/^https?:\/\//i,ia=/^[a-zA-Z0-9-]+\/[a-zA-Z0-9_.-]+$/,aa=e=>{let t=e.trim();return ia.test(t)?new URL(`https://github.com/${t}`):new URL(ra.test(t)?t:`https://${t}`)},oa=new class{providersByHostname=new Map;otherHostsProvider=null;register(e,t=[]){t.length===0&&(this.otherHostsProvider=e);for(let n of t)this.providersByHostname.set(n,e)}resolveHostname(e){return this.providersByHostname.get(e)??null}resolve(e){let t;try{t=aa(e).hostname}catch{return null}return this.resolveHostname(t)??(ra.test(e.trim())?this.otherHostsProvider:null)}},sa=e=>{let t=[],n=e.split(`
`),r={};for(let e of n){let n=e.trim();if(n.startsWith(`[submodule`))r.path&&r.url&&t.push({path:r.path,url:r.url}),r={};else{let e=n.indexOf(`=`);if(e!==-1){let t=n.substring(0,e).trim(),i=n.substring(e+1).trim();t===`path`?r.path=i:t===`url`&&(r.url=i)}}}return r.path&&r.url&&t.push({path:r.path,url:r.url}),t},ca=e=>/^[A-Za-z0-9_.-]+$/.test(e)&&e!==`.`&&e!==`..`,la=e=>{let[t,n]=e;if(e.length!==2||!t||!n)return null;let r=n.replace(/\.git$/,``);return!ca(t)||!ca(r)?null:{owner:t,repo:r}},ua=/^ssh:\/\/[\w.-]+@([^/:]+)(?::\d+)?\/(.*)$/,da=/^[\w.-]+@([^/:]+):(.*)$/,fa=(e,t)=>{let n=(t.startsWith(`ssh://`)?ua:da).exec(t);if(!n)return null;let[,r,i]=n;if(!r||!i)return null;let a=la(i.replace(/\/$/,``).split(`/`));if(!a)return null;let o=r.toLowerCase(),s=oa.resolveHostname(o);return s instanceof ma?{provider:s,host:void 0,...a}:e.host&&new URL(e.host).hostname===o?{...e,...a}:null},pa=(e,t)=>{if(t.startsWith(`ssh://`)||!t.includes(`://`)&&/^[^/]*:/.test(t))return fa(e,t);if(!t.startsWith(`./`)&&!t.startsWith(`../`)){let e=oa.resolve(t);if(!(e instanceof ma))return null;try{let{owner:n,repo:r,host:i}=e.parseUrl(t);return{provider:e,owner:n,repo:r,host:i}}catch{return null}}let n=[e.owner,e.repo],r=t.endsWith(`/`)?t.slice(0,-1):t;for(;r.startsWith(`./`)||r.startsWith(`../`);)if(r.startsWith(`./`))r=r.slice(2);else{if(n.pop()===void 0)return null;r=r.slice(3)}n.push(...r.split(`/`));let i=la(n);return i&&{...e,...i}},ma=class{async fetchConfig(e){let t=this.parseUrl(e),{owner:n,repo:r,branch:i,filePath:a,isRepoRoot:o}=t,s=t.host;console.log(`[GitHub] Starting fetch of ${n}/${r}`);let c=()=>({footprints:[],outlines:[],templates:[],pinnedCommits:new Map}),l=async(e,t,i,a,o,c)=>{let{footprints:l,outlines:u,templates:d,pinnedCommits:f}=e;try{let e=sa(await this.fetchFileContent(n,r,`.gitmodules`,i,s));for(let t of e)if(t.path.includes(a)||t.path.includes(o)&&J(`outlines`)||t.path.includes(c)&&J(`templates`)){let e=t.path.includes(o),i=t.path.includes(c),p=e?o:i?c:a,m=e?u:i?d:l,h=t.path.substring(t.path.indexOf(p)+p.length+1),g=pa({provider:this,owner:n,repo:r,host:s},t.url);if(!g){console.warn(`Skipped submodule ${t.path}: the app cannot read its URL`);continue}let _=t=>g.provider.fetchFootprintsFromDirectory(g.owner,g.repo,``,t,e?[`.js`,`.svg`]:[`.js`],g.host),v=f.get(t.path),y=[],b=`the listing of its folder gives no pinned commit`;if(v)try{y=await _(v),b=`no file loaded at its pinned commit ${v}`}catch(e){if(e instanceof Y)throw e;b=e instanceof na?`its repository has no commit ${v}`:`the read at its pinned commit ${v} failed with ${e}`}let x=``;if(y.length)x=`at its pinned commit ${v}`;else for(let e of[`main`,`master`])try{y=await _(e),x=`from its branch ${e}, because ${b}`;break}catch(n){if(n instanceof Y)throw n;if(!(n instanceof na)||e===`master`){console.warn(`Failed to fetch submodule footprints of ${t.path}`);break}}x&&console.log(`[GitHub] Read submodule ${t.path} ${x}`);let S=y.map(e=>({name:h?`${h}/${e.name}`:e.name,content:e.content}));m.push(...S)}}catch(e){if(e instanceof Y)throw e}};if(!o){if(!a)throw Error(`Invalid URL. File path not specified.`);let e=await this.fetchFileContent(n,r,a,i,s);bi(e.length,!1);let t=a.split(`/`).pop()||``;if(t!==`config.yaml`&&t!==`config.yml`)return{config:e,footprints:[],outlines:[],templates:[],configPath:t};let o=c(),{footprints:u,outlines:d,templates:f,pinnedCommits:p}=o,m=a.substring(0,a.lastIndexOf(`/`)),h=m?`${m}/footprints`:`footprints`,g=m?`${m}/outlines`:`outlines`,_=m?`${m}/templates`:`templates`;try{let e=await this.fetchFootprintsFromDirectory(n,r,h,i,[`.js`],s,p);u.push(...e)}catch(e){if(e instanceof Y)throw e}if(J(`outlines`))try{let e=await this.fetchFootprintsFromDirectory(n,r,g,i,[`.js`,`.svg`],s,p);d.push(...e)}catch(e){if(e instanceof Y)throw e}if(J(`templates`))try{let e=await this.fetchFootprintsFromDirectory(n,r,_,i,[`.js`],s,p);f.push(...e)}catch(e){if(e instanceof Y)throw e}return await l(o,m,i,h,g,_),{config:e,footprints:u,outlines:d,templates:f,configPath:t}}let u=async e=>{let t=c(),{footprints:i,outlines:a,templates:o,pinnedCommits:u}=t,d=``,f=``,p=!0;try{d=await this.fetchFileContent(n,r,`config.yaml`,e,s),f=``}catch(t){if(t instanceof Y)throw t;try{d=await this.fetchFileContent(n,r,`config.yml`,e,s),f=``}catch(t){if(t instanceof Y)throw t;try{d=await this.fetchFileContent(n,r,`ergogen/config.yaml`,e,s),f=`ergogen`}catch(t){if(t instanceof Y)throw t;try{d=await this.fetchFileContent(n,r,`ergogen/config.yml`,e,s),f=`ergogen`}catch(t){if(t instanceof Y)throw t;let{configYamls:i,anyYamls:a}=await this.bfsForYamlFiles(n,r,e,s),o=i[0]??a[0];if(o===void 0)throw Error(`No YAML configuration files found in repository`);d=await this.fetchFileContent(n,r,o,e,s),f=o.includes(`/`)?o.substring(0,o.lastIndexOf(`/`)):``,p=i.length>0}}}}if(bi(d.length,!1),!p)return{config:d,footprints:[],outlines:[],templates:[],configPath:f};let m=f?`${f}/footprints`:`footprints`,h=f?`${f}/outlines`:`outlines`,g=f?`${f}/templates`:`templates`;try{let t=await this.fetchFootprintsFromDirectory(n,r,m,e,[`.js`],s,u);i.push(...t)}catch(e){if(e instanceof Y)throw e}if(J(`outlines`))try{let t=await this.fetchFootprintsFromDirectory(n,r,h,e,[`.js`,`.svg`],s,u);a.push(...t)}catch(e){if(e instanceof Y)throw e}if(J(`templates`))try{let t=await this.fetchFootprintsFromDirectory(n,r,g,e,[`.js`],s,u);o.push(...t)}catch(e){if(e instanceof Y)throw e}return await l(t,f,e,m,h,g),{config:d,footprints:i,outlines:a,templates:o,configPath:f}};if(i!==`main`)return await u(i);try{return await u(`main`)}catch(e){if(e instanceof Y)throw e;return await u(`master`)}}async fetchFootprintsFromDirectory(e,t,n,r,i,a,o){let s=[],c=async l=>{try{let u=await this.listDirectory(e,t,l,r,a);for(let d of u){let u=d.path.startsWith(l)?d.path:l?`${l}/${d.path}`:d.path;if(d.type===`file`){if(i.some(e=>d.name.endsWith(e)))try{let i=await this.fetchFileContent(e,t,u,r,a),o=n?u.slice(n.length+1).replace(/\.[^/.]+$/,``):u.replace(/\.[^/.]+$/,``);console.log(`[GitHub] Loaded footprint: ${o}`),s.push({name:o,content:i})}catch(e){if(e instanceof Y)throw e;let t=e;console.warn(`Failed to fetch file content: ${u}`,t.stack||t)}}else d.type===`dir`?await c(u):d.type===`submodule`&&o?.set(u,d.commit)}}catch(e){if(e instanceof Y||l===n)throw e}};return await c(n),s}async bfsForYamlFiles(e,t,n,r){let i=[],a=[],o=[{path:``,depth:0}],s=new Set,c=0;for(;o.length>0&&c<Ci;){let{path:l,depth:u}=o.shift();if(!s.has(l)){s.add(l);try{c++;let s=await this.listDirectory(e,t,l,n,r);for(let e of s)if(e.type===`file`){let t=e.name.toLowerCase();(t.endsWith(`.yaml`)||t.endsWith(`.yml`))&&!t.startsWith(`.`)&&t.replace(/\.(yaml|yml)$/,``)!==`metadata`&&t.replace(/\.(yaml|yml)$/,``)!==`virtual_env`&&(e.name===`config.yaml`||e.name===`config.yml`?i.push(e.path):a.push(e.path))}else e.type===`dir`&&u<wi&&(e.name.startsWith(`.`)||o.push({path:e.path,depth:u+1}));if(i.length>0)break;let d=o[0];if(a.length>0&&(!d||d.depth>u))break}catch(e){if(e instanceof Y)throw e}}}return{configYamls:i,anyYamls:a}}},ha=(e,t)=>{if(!e)return{isLimitExceeded:!1,error:null};if(t.includes(`raw.githubusercontent.com`))return e.status===429?(console.warn(`[GitHub] Raw content rate limit exceeded (429). Please wait 30 minutes and try again.`),{isLimitExceeded:!0,error:`You've reached your hourly request allowance for loading content from GitHub. Please wait 30 minutes and try again.`}):{isLimitExceeded:!1,error:null};let n=e.headers?.get(`X-RateLimit-Limit`)||`unknown`,r=e.headers?.get(`X-RateLimit-Remaining`)||`unknown`,i=e.headers?.get(`X-RateLimit-Used`)||`unknown`,a=e.headers?.get(`X-RateLimit-Reset`)||`unknown`;if(console.log(`[GitHub Rate Limit] Limit: ${n}, Remaining: ${r}, Used: ${i}, Reset: ${a}`),e.status===429)return{isLimitExceeded:!0,error:ta(`api.github.com`,e)};if(e.status===403&&r===`0`)return console.warn(`[GitHub] Rate limit exceeded. Please wait and try again in about an hour.`),{isLimitExceeded:!0,error:`Cannot load from GitHub right now. You've used your hourly request allowance. Please wait about an hour and try again.`};if(r!==`unknown`&&n!==`unknown`){let e=parseInt(n),t=parseInt(r),i=(e-t)/e*100;if(i>=80&&t>0)return console.warn(`[GitHub] Approaching rate limit: ${i.toFixed(1)}% used`),{isLimitExceeded:!1,error:`Loading from GitHub may become unavailable soon. You've used most of your hourly request allowance. This will reset within an hour.`}}return{isLimitExceeded:!1,error:null}},ga=class extends ma{rateLimitWarning=null;parseUrl(e){let t=`main`,n,r=aa(e).pathname.split(`/`).filter(Boolean),[i,a]=r;if(!i||!a)throw Error(`Invalid GitHub URL. Must contain owner and repository.`);let o=a,s=r.length===2||r.length===4&&r[2]===`tree`;return s?r.length===4&&(t=r[3]??t):r[2]===`blob`||r[2]===`tree`?(t=r[3]??t,n=r.slice(4).join(`/`)):n=r.slice(2).join(`/`),o.endsWith(`.git`)&&(o=o.slice(0,-4)),{owner:i,repo:o,branch:t,filePath:n,isRepoRoot:s}}async fetchFileContent(e,t,n,r){let i=`https://raw.githubusercontent.com/${e}/${t}/${r}/${n}`,a=await fetch(i);if(this.checkRateLimits(a,i),!a.ok)throw Error(`Failed to fetch file content from GitHub: ${a.status}`);return await a.text()}async listDirectory(e,t,n,r){let i=`https://api.github.com/repos/${e}/${t}/contents/${n}?ref=${r}`,a=await fetch(i);if(this.checkRateLimits(a,i),!a.ok){let e=`Failed to list directory from GitHub: ${a.status}`;throw a.status===404?new na(e):Error(e)}let o=await a.json(),s=[];if(Array.isArray(o))s=o;else if(o&&typeof o==`object`&&`tree`in o&&Array.isArray(o.tree))s=o.tree;else throw Error(`Target path is not a directory`);return s.map(e=>{let t=e.name||e.path.split(`/`).pop()||``;return e.type===`file`&&e.download_url===null?{name:t,path:e.path,type:`submodule`,commit:e.sha}:{name:t,path:e.path,type:e.type===`tree`?`dir`:e.type===`blob`?`file`:e.type}})}checkRateLimits(e,t){let n=ha(e,t);if(n.error&&!this.rateLimitWarning&&(this.rateLimitWarning=n.error),n.isLimitExceeded)throw new Y(n.error||`Rate limit exceeded`)}async fetchConfig(e){this.rateLimitWarning=null;let t=await super.fetchConfig(e);return this.rateLimitWarning&&(t.rateLimitWarning=this.rateLimitWarning),t}};oa.register(new ga,[`github.com`,`www.github.com`]);var _a=async e=>{let t=oa.resolve(e);if(!t)throw Error(`Unsupported repository provider URL`);return t.fetchConfig(e)};function va(e){return e.get(`github`)||e.get(`codeberg`)||e.get(`forgejo`)||e.get(`gitea`)||null}var ya=`Forgejo/Gitea requires a URL including the host (e.g., host/owner/repo)`;function ba(e,t){let n=t.trim();if(n.includes(`://`)||n.includes(`github.com`)||n.includes(`codeberg.org`))return{url:n};switch(e){case`github`:return{url:`https://github.com/${n}`};case`codeberg`:return{url:`https://codeberg.org/${n}`};case`forgejo`:{let e=n.split(`/`);return e.length>=2&&e[0]?.includes(`.`)?{url:`https://${n}`}:{error:ya}}}}var xa=class extends ma{parseUrl(e){let t=`main`,n,r=aa(e).pathname.split(`/`).filter(Boolean),[i,a]=r;if(!i||!a)throw Error(`Invalid Codeberg URL. Must contain owner and repository name.`);let o=a,s=r.length===2||r.length===5&&r[2]===`src`&&(r[3]===`branch`||r[3]===`commit`);return s?r.length===5&&(t=r[4]??t):r.length>=5&&r[2]===`src`&&(r[3]===`branch`||r[3]===`commit`)?(t=r[4]??t,n=r.slice(5).join(`/`)):n=r.slice(2).join(`/`),o.endsWith(`.git`)&&(o=o.slice(0,-4)),{owner:i,repo:o,branch:t,filePath:n,isRepoRoot:s}}async fetchFileContent(e,t,n,r){let i=`https://codeberg.org/api/v1/repos/${e}/${t}/raw/${n}?ref=${r}`,a=await fetch(i);if(a.status===429)throw new Y(ta(`codeberg.org`,a));if(!a.ok)throw Error(`Failed to fetch file content from Codeberg API: ${a.status}`);return await a.text()}async listDirectory(e,t,n,r){let i=`https://codeberg.org/api/v1/repos/${e}/${t}/contents${n?`/${n}`:``}?ref=${r}`,a=await fetch(i);if(a.status===429)throw new Y(ta(`codeberg.org`,a));if(!a.ok){let e=`Failed to list directory from Codeberg API: ${a.status}`;throw a.status===404?new na(e):Error(e)}let o=await a.json();if(!Array.isArray(o))throw Error(`Target path is not a directory`);return o.map(e=>{let t=e.path||e.name;return e.type===`submodule`?{name:e.name,path:t,type:`submodule`,commit:e.sha}:{name:e.name,path:t,type:e.type}})}};oa.register(new xa,[`codeberg.org`,`www.codeberg.org`]);var Sa=new class extends ma{parseUrl(e){let t=`main`,n,r=!0,i=aa(e),a=i.origin,o=i.pathname.split(`/`).filter(Boolean),[s,c]=o;if(!s||!c)throw Error(`Invalid Forgejo/Gitea URL. Must contain owner and repository name.`);let l=c;return(r=o.length===2||o.length===5&&o[2]===`src`&&(o[3]===`branch`||o[3]===`commit`))?o.length===5&&(t=o[4]??t):o.length>=5&&o[2]===`src`&&(o[3]===`branch`||o[3]===`commit`)?(t=o[4]??t,n=o.slice(5).join(`/`)):n=o.slice(2).join(`/`),l.endsWith(`.git`)&&(l=l.slice(0,-4)),{owner:s,repo:l,branch:t,filePath:n,isRepoRoot:r,host:a}}async fetchFileContent(e,t,n,r,i){let a=`${i}/api/v1/repos/${e}/${t}/raw/${n}?ref=${r}`,o=await fetch(a);if(o.status===429)throw new Y(ta(new URL(i).host,o));if(!o.ok)throw Error(`Failed to fetch file content from Gitea/Forgejo API: ${o.status}`);return await o.text()}async listDirectory(e,t,n,r,i){let a=`${i}/api/v1/repos/${e}/${t}/contents${n?`/${n}`:``}?ref=${r}`,o=await fetch(a);if(o.status===429)throw new Y(ta(new URL(i).host,o));if(!o.ok){let e=`Failed to list directory from Gitea/Forgejo API: ${o.status}`;throw o.status===404?new na(e):Error(e)}let s=await o.json();if(!Array.isArray(s))throw Error(`Target path is not a directory`);return s.map(e=>{let t=e.path||e.name;return e.type===`submodule`?{name:e.name,path:t,type:`submodule`,commit:e.sha}:{name:e.name,path:t,type:e.type}})}};oa.register(Sa);var Ca=({processInjectionsWithConflictResolution:e,setError:t,showAddressError:n})=>{let[r,i]=A.useState(!1),a=A.useRef(!1);return A.useEffect(()=>{let r=e=>{W(e instanceof Error?e:String(e),!1,`repository_load`,`REPOSITORY_LOAD_FAILED`),n(`Failed to load from remote repository: ${e instanceof Error?e.message:String(e)}`)};a.current||(a.current=!0,(async()=>{let a=new URLSearchParams(window.location.search),o=a.get(`github`),s=a.get(`codeberg`),c=va(a);if(c){if(s&&!s.includes(`codeberg.org`))c=`https://codeberg.org/${s}`;else if(o&&!o.includes(`github.com`))c=`https://github.com/${o}`;else if(!o&&!s){let e=ba(`forgejo`,c);if(`error`in e){n(e.error),W(e.error,!1,`repository_load`,`REPOSITORY_LOAD_FAILED`);return}c=e.url}i(!0),console.log(`[useConfigLoader] Loading from URL parameter:`,c);try{let n=await _a(c);console.log(`[useConfigLoader] Fetch result:`,{configLength:n.config.length,footprintsCount:n.footprints.length,outlinesCount:n.outlines.length,configPath:n.configPath,rateLimitWarning:n.rateLimitWarning}),n.rateLimitWarning&&t(n.rateLimitWarning),await e(xi(n.footprints,n.outlines,n.templates),n.config)}catch(e){r(e)}finally{i(!1)}}})().catch(r))},[e,t,n]),{isLoading:r}},wa=()=>A.useSyncExternalStore(R,ie),Ta={showSettings:!1,isBulkDownloadOpen:!1,showSideNav:!1,showConfig:!0,showDownloads:!0},Ea=new Set,eo=e=>(Ea.add(e),()=>{Ea.delete(e)}),to=e=>{Ta={...Ta,...e};for(let e of Ea)e()},no=e=>A.useSyncExternalStore(eo,()=>e(Ta)),ro={trackWidthMm:.15,clearanceMm:.2,viaDiameterMm:.56,viaDrillMm:.3,edgeClearanceMm:.2,holeClearanceMm:.2,minNeckWidthMm:.15,minTrackWidthMm:.1,minClearanceMm:.1,minViaDiameterMm:.25,minViaDrillMm:.15,extraRulesJson:``,maxPasses:200,timeLimitSeconds:300,seed:1},io=[`trackWidthMm`,`clearanceMm`,`viaDiameterMm`,`viaDrillMm`,`edgeClearanceMm`,`holeClearanceMm`,`minNeckWidthMm`,`minTrackWidthMm`,`minClearanceMm`,`minViaDiameterMm`,`minViaDrillMm`],ao={maxPasses:{min:1,max:2e3},timeLimitSeconds:{min:10,max:1800},seed:{min:0,max:2**53-1}},oo=e=>Math.round(e*1e3),so=e=>typeof e==`object`&&!!e&&!Array.isArray(e),co=(e,t)=>{if(typeof e!=`number`||!Number.isFinite(e))return ro[t];let{min:n,max:r}=ao[t];return Math.min(r,Math.max(n,Math.round(e)))},lo=e=>{let t=so(e)?e:{},n=Object.fromEntries(io.map(e=>[e,((e,t)=>typeof e==`number`&&Number.isFinite(oo(e))&&oo(e)>=1?e:ro[t])(t[e],e)]));return oo(n.viaDrillMm)>=oo(n.viaDiameterMm)&&(n.viaDiameterMm=ro.viaDiameterMm,n.viaDrillMm=ro.viaDrillMm),oo(n.minViaDrillMm)>=oo(n.minViaDiameterMm)&&(n.minViaDiameterMm=ro.minViaDiameterMm,n.minViaDrillMm=ro.minViaDrillMm),n.minNeckWidthMm=Math.min(n.minNeckWidthMm,n.trackWidthMm),{...n,extraRulesJson:typeof t.extraRulesJson==`string`?t.extraRulesJson:``,maxPasses:co(t.maxPasses,`maxPasses`),timeLimitSeconds:co(t.timeLimitSeconds,`timeLimitSeconds`),seed:co(t.seed,`seed`)}},uo=e=>{if(e.trim()===``)return{};let t;try{t=JSON.parse(e)}catch(e){return{error:`The advanced rules are not valid JSON: ${e instanceof Error?e.message:String(e)}`}}return so(t)?{rules:t}:{error:`The advanced rules must be a JSON object.`}},fo=e=>JSON.stringify(Object.fromEntries(Object.keys(ro).map(t=>[t,e[t]]))),po=e=>typeof e==`boolean`?e:void 0,mo=(e,t)=>({defaultValue:t,parse:po,legacyKey:`${ge}${e}`}),ho={debug:mo(`debug`,!1),autoGen:mo(`autoGen`,!0),autoGen3D:mo(`autoGen3D`,!0),kicanvasPreview:mo(`kicanvasPreview`,!0),stlPreview:mo(`stlPreview`,!0),autorouting:mo(`autorouting`,!1),sendUsageMetrics:{read:()=>on(),write:e=>sn(e),parse:po,legacyKey:`ergogen:config:sendUsageMetrics`},autoroutingSettings:{defaultValue:ro,parse:lo}},go=Object.keys(ho),_o=(e,t)=>{let n=ho[e];return`read`in n?n.read():n.parse(t)??n.defaultValue},vo=()=>{let e=H(he),t=e.ok?(e=>typeof e!=`object`||!e||Array.isArray(e)?void 0:Object.fromEntries(Object.entries(e).filter(([e,t])=>!((e,t)=>go.some(n=>n===e&&ho[n].parse(t)===void 0))(e,t))))(e.value):void 0;if(t)return t;let n=Object.fromEntries(go.flatMap(e=>{let{legacyKey:t}=ho[e];if(!t)return[];let n=H(t);return[[e,_o(e,n.ok?n.value:void 0)]]}));return e.ok&&e.value===void 0&&ue(he,n),n},yo=()=>{let e=vo();return{stored:e,values:Object.fromEntries(go.map(t=>[t,_o(t,e[t])]))}},bo,xo=new Set,So=e=>(bo??=yo()).values[e],Co=e=>(xo.add(e),()=>{xo.delete(e)}),wo=(e,t)=>{let n=ho[e],r=n.parse(t);if(r===void 0)return;bo??=yo();let i=`write`in n;i&&n.write(r);let a={...bo.stored,[e]:r},o=ue(he,a).ok;if(o||i){bo={stored:o?a:bo.stored,values:{...bo.values,[e]:r}};for(let e of xo)e()}},X=e=>[A.useSyncExternalStore(Co,()=>So(e)),A.useCallback(t=>wo(e,t),[e])],To=(e,t,n,r)=>JSON.stringify([e,t,n,r]),Eo=(e,t,n,r)=>{if(!n)return!1;let i=e.active?.requestKey??e.settledRequestKey;return i===t||r!==void 0&&i===r},es=(e,t)=>e.active===null&&e.settledVersion!==null&&t===e.settledVersion,ts={active:null,settledVersion:null,settledRequestKey:null},ns={...ts,version:0,isWorkerReady:!1,progress:`none`,results:null,resultsVersion:0},rs=({progress:e})=>e!==`none`,is=({progress:e})=>e===`converting`,as=(e,t)=>t?{...e,results:t,resultsVersion:e.resultsVersion+1}:e,os=e=>({...e,...ts,version:e.version+1,progress:`none`}),ss=(e,{requestKey:t,isManual:n,isPreview:r,activeConfigId:i})=>{let a=e.version+1;return{...e,...ts,version:a,active:{version:a,requestKey:t,isManual:n,targetConfigId:r?null:i},progress:`generating`}},cs=(e,t)=>{switch(t.type){case`workerStarted`:return e.isWorkerReady?e:{...e,isWorkerReady:!0};case`workerFailed`:return{...e,...ts,isWorkerReady:!1,progress:`none`};case`start`:return ss(e,t);case`succeed`:{let{generation:n,results:r}=t;return e.active===n?{...as(e,r),active:null,settledVersion:n.version,settledRequestKey:n.requestKey,progress:`none`}:e}case`fail`:return e.active===t.generation?{...e,...ts,progress:`none`}:e;case`convert`:return es(e,t.version)?{...e,progress:`converting`}:e;case`converted`:return es(e,t.version)?{...as(e,t.results),progress:`none`}:e;case`converterFailed`:return e.progress===`none`?e:{...e,progress:`none`};case`cancel`:return os(e);case`clear`:return{...os(e),results:null};case`reset`:return ns;case`setGenerating`:{let n=t.isGenerating?`generating`:`none`;return is(e)||e.progress===n?e:{...e,progress:n}}case`setResultsVersion`:return{...e,resultsVersion:t.resultsVersion}}},ls=e=>!e||!Array.isArray(e)?e:e.filter(e=>{if(!Array.isArray(e)||e.length!==3)return!0;let[t]=e;return!(t===`outline`&&!J(`outlines`)||t===`template`&&!J(`templates`))}),us=e=>{if(!e||!Array.isArray(e))return null;let t=e.some(e=>Array.isArray(e)&&e[0]===`outline`),n=e.some(e=>Array.isArray(e)&&e[0]===`template`),r=t&&!J(`outlines`),i=n&&!J(`templates`);if(r||i){let e=[];return r&&e.push(`outlines`),i&&e.push(`templates`),`Custom ${e.join(` and `)} were skipped because the respective feature flags are disabled in settings.`}return null},ds=e=>{if(!e||typeof e!=`object`||!e.pcbs||typeof e.pcbs!=`object`)return null;let t=e.pcbs;for(let e of Object.values(t))if(e&&typeof e==`object`&&(!e.template||e.template===`kicad5`)){let t=e.footprints;if(t&&typeof t==`object`){for(let e of Object.values(t))if(e&&typeof e==`object`&&typeof e.what==`string`&&e.what.startsWith(`ceoloide`))return`KiCad 5 is deprecated. Please add "template: kicad8" to your PCB definitions to avoid errors when opening PCB files with KiCad 8 or newer.`}}return null},fs=(e,t)=>n=>{W(n instanceof Error?n:String(n),!1,`unhandled_rejection`),e?.(`${t}: ${ft(n)}`)},ps=class extends Error{name=`WorkerRequestError`;reason;constructor(e,t){super(t),this.reason=e}},ms=(e,t,n,r)=>{let i=new Map,a=0,o=!1,s=e=>{let t=i.get(e);return i.delete(e),t?.stopTimeout(),t},c=(e,t)=>s(e)?.reject(t),l=(e,t)=>{for(let n of[...i.keys()])c(n,new ps(e,t))};return e.onmessage=({data:e})=>{let n=e[t];if(n!==void 0)s(n)?.resolve(e);else if(e.type===`error`)for(let t of[...i.keys()])s(t)?.resolve(e)},e.onerror=e=>{o||(l(`crashed`,e.message||`Worker crash`),r?.(e.message))},{request:(r,s)=>{let l=s?.timeoutMs;a+=1;let u=n(a,s);return{response:new Promise((n,a)=>{if(o){a(new ps(`cancelled`,`The worker was disposed`));return}let s=l===void 0?void 0:AbortSignal.timeout(l),d=()=>c(u,new ps(`timeout`,`The worker did not answer within ${l} ms`));s?.addEventListener(`abort`,d,{once:!0}),i.set(u,{resolve:n,reject:a,stopTimeout:()=>s?.removeEventListener(`abort`,d)});try{e.postMessage({...r,[t]:u})}catch(e){c(u,e)}}),cancel:()=>{c(u,new ps(`cancelled`,`The request was cancelled`))}}},dispose:()=>{o=!0,e.terminate(),l(`cancelled`,`The worker was disposed`)}}},hs=(e,t,n)=>ms(e,`requestId`,(e,n)=>`${n?.requestIdPrefix??t}${e}-${Date.now()}`,n),gs=(e,t)=>ms(e,`configVersion`,(e,t)=>t?.configVersion??e,t),_s=()=>{if(typeof window>`u`||!(`Worker`in window))return null;try{return new Worker(new URL(`/assets/ergogen.worker-DGtEIPhx.js`,``+import.meta.url),{type:`module`})}catch(e){return console.error(`Failed to create worker:`,e),null}},vs=()=>{if(typeof window>`u`||!(`Worker`in window))return null;try{return new Worker(new URL(`/assets/jscad.worker-DTuD2fYP.js`,``+import.meta.url),{type:`module`})}catch(e){return console.error(`Failed to create JSCAD worker:`,e),null}},ys=()=>{if(typeof window>`u`||!(`Worker`in window))return null;try{return new Worker(new URL(`/assets/autorouter.worker-cV_-ctYi.js`,``+import.meta.url),{type:`module`})}catch{return null}},bs=[`configInput`,`injectionInput`,`autoGen`,`autoGen3D`,`debug`,`showSettings`],xs=(e,t)=>{let n=[];return!t.isConfigLoading&&(e?.isConfigLoading??!0)&&t.generatesOnLoad&&t.configInput&&n.push(`generateOnLoad`),e?.showSettings&&!t.showSettings&&n.push(`restart`),bs.some(n=>e?.[n]!==t[n])&&n.push(t.autoGen&&!t.showSettings?`schedule`:`cancel`),t.isWorkerReady&&!e?.isWorkerReady&&n.push(`drawMissingImages`),n},Ss=ns,Cs=new Set,ws=null,Ts=null,Es=!1,ec,tc=null,nc=null,rc=null,ic=()=>Ss,ac=e=>(Cs.add(e),()=>{Cs.delete(e)}),oc=e=>{let t=cs(Ss,e);if(t===Ss)return!1;Ss=t;for(let e of Cs)e();return!0},sc=e=>{ec?.(),ec=void 0,oc(e)},cc=()=>{ws?.dispose(),ws=null},lc=()=>{cc();let e=_s();return e?(ws=hs(e,`ergogen-generate-`,e=>{cc(),sc({type:`workerFailed`}),z(`error`,e||`Ergogen worker error`),W(e||`Worker crash`,!1,`ergogen_worker`,`GENERATION_WORKER_FAILED`)}),oc({type:`workerStarted`}),ws):(sc({type:`workerFailed`}),W(`The browser cannot start a worker`,!1,`ergogen_worker`,`GENERATION_WORKER_FAILED`),null)},uc=()=>{Ts?.dispose(),Ts=null},dc=()=>{let e=vs();e?(Es=!1,Ts=gs(e,e=>{uc(),Es=!0,oc({type:`converterFailed`}),W(e||`Worker crash`,!1,`jscad_worker`,`STL_WORKER_FAILED`)})):W(`The browser cannot start a worker`,!1,`jscad_worker`,`STL_WORKER_FAILED`)},fc=e=>{if(!e)return;let t=``;if(typeof e==`string`)t=e;else if(Array.isArray(e))t=e.join(``);else return;return t=t.replace(/width="[^"]+"/,`width="284px"`).replace(/height="[^"]+"/,`height="134px"`),t=t.replace(/<svg/,`<svg style="background-color: rgb(51,51,51);"`),t=t.replaceAll(/stroke="#000"/g,`stroke="#AAA"`),t=t.replaceAll(/stroke:#000/g,`stroke:#AAA`)},pc=e=>{if(!(e instanceof ps))throw e},mc=(e,t)=>{let n=fc(t.outlines?.preview?.svg||t.demo?.svg);n&&mr(Sr({type:`updatePreviewSvg`,id:e,previewSvg:n}).stored)},hc=e=>{try{return O.load(e)}catch{}try{return JSON.parse(e)}catch{return null}},gc=(e,t)=>{let n=Object.values(t.cases??{});if(n.length===0||!So(`stlPreview`))return;for(let e of n)e?.jscad&&(e.stl=void 0);if(!Ts&&Es&&dc(),!Ts||!oc({type:`convert`,version:e}))return;let{response:r,cancel:i}=Ts.request({type:`batch_jscad_to_stl`,results:t},{configVersion:e});ec=i;let a=t=>oc({type:`converted`,version:e,results:t}),o=e=>{a()&&W(e,!1,`jscad_worker`,`STL_CONVERSION_FAILED`)};r.then(e=>{e.type===`error`?o(e.error||`Unknown worker error`):a(e.results)},e=>{e instanceof ps||o(String(e))})},_c=(e,t,n)=>{if(t.type===`error`){if(!oc({type:`fail`,generation:e}))return;let n=t.error||`Unknown worker error`;W(n,!1,`ergogen_worker`,t.code),z(`error`,n),tc?.onFailed(e,t.code);return}let r=t.results??void 0;if(!oc({type:`succeed`,generation:e,results:r})||(t.warnings?.length&&z(`deprecationWarning`,t.warnings.join(`
`),{topic:`engine`}),!r))return;let i=performance.now()-n;e.targetConfigId&&mc(e.targetConfigId,r),tc?.onCompleted(e,r,i),gc(e.version,r)},vc=(e,t,{pointsonly:n,isManual:r=!1,skipIfCurrent:i})=>{let a=So(`debug`),{configInput:o,realtimeConfigInput:s,isPreview:c,activeConfigId:l}=K(),u=e===void 0||e===o?s:e;if(!u)return;let d=ls(t),f=To(u,d,n,a),p=n?To(u,d,!1,a):void 0;if(Eo(Ss,f,i,p))return;let m=hc(u);re((e=>F(e,({source:e,sticky:t})=>!t&&ee.includes(e)))(L));let h=performance.now();z(`deprecationWarning`,ds(m)),z(`skippedWarning`,us(t));let g=ws??lc();if(!g){z(`error`,`Worker not available for processing request.`);return}sc({type:`start`,requestKey:f,isManual:r,isPreview:c,activeConfigId:l});let _=Ss.active;if(!_)return;let{response:v,cancel:y}=g.request({type:`generate`,inputConfig:(m&&typeof m==`object`&&m.points&&n?{...m,pcbs:void 0,cases:void 0}:m)||u,injectionInput:d,options:{debug:a}},r?{requestIdPrefix:`ergogen-manual-`}:{});ec=y,v.then(e=>_c(_,e,h),e=>{if(e instanceof ps||!oc({type:`fail`,generation:_}))return;let t=String(e);z(`error`,t),W(t,!1,`ergogen_worker`),tc?.onFailed(_,`UNCLASSIFIED`)})},yc=fs(e=>z(`error`,e),`Failed to generate`),bc=(0,M.default)((e,t,n={pointsonly:!0})=>{if(Ss.isWorkerReady)try{vc(e,t,{...n,skipIfCurrent:!0})}catch(e){yc(e)}},300),xc=async(e,t,n={pointsonly:!0})=>{bc.cancel(),vc(e,t,n)},Sc=()=>{bc.cancel(),sc({type:`clear`})},Cc=()=>{if(ws)for(let{id:e,name:t,config:n}of Tr())e!==rc&&(console.log(`Triggering background preview generation for: ${t}`),ws.request({type:`generate`,inputConfig:n,options:{debug:!0}},{requestIdPrefix:`background-preview-${e}-`}).response.then(t=>{t.type===`error`?console.warn(`Background generation failed for config ${e}:`,t.error):t.results&&mc(e,t.results)},pc))},wc=e=>{let t=xs(nc,e);nc=e;let{configInput:n,injectionInput:r,autoGen3D:i}=e;for(let e of t)switch(e){case`generateOnLoad`:rc=K().activeConfigId,xc(n,r,{pointsonly:!1}).catch(yc);break;case`restart`:sc({type:`cancel`}),lc(),n&&xc(n,r,{pointsonly:!i}).catch(yc);break;case`schedule`:bc(n,r,{pointsonly:!i});break;case`cancel`:bc.cancel();break;case`drawMissingImages`:Cc()}},Tc=e=>{oc({type:`setGenerating`,isGenerating:e})},Ec=e=>{oc({type:`setResultsVersion`,resultsVersion:e})},el=()=>{bc.cancel(),rc=nc=tc=null,cc(),sc({type:`reset`}),uc(),Es=!1},tl=e=>A.useSyncExternalStore(ac,()=>e(ic())),nl=20240108,rl=`_routed`,il=e=>{let t=e.match(/\(version\s+"?(\d+)"?\s*\)/);return t?Number(t[1]):null},al=(e,t,n)=>{if(e.startsWith(`_`)||e.endsWith(rl)||Object.hasOwn(t,e))return`none`;let r=il(n);return r!==null&&r>=nl?`eligible`:`unsupported`},ol=(e,t,n)=>al(e,t,n)===`eligible`,sl=(e,t)=>{if(!t(e))return e;let n=2;for(;t(`${e}_${n}`);)n++;return`${e}_${n}`},cl=(e,t,n,r)=>{let i=[...Object.values(n),...Object.values(r)].find(t=>t.sourceName===e);return i?i.routedName:sl(`${e}${rl}`,e=>t.includes(e)||Object.hasOwn(n,e)||Object.hasOwn(r,e))},ll=(e,t)=>{let n=Object.values(t);if(n.length===0)return{results:e,routedExposedNames:{}};let r=e?.pcbs??{},i=new Set([...Object.keys(r),...n.map(e=>e.routedName)]),a={};for(let e of n){if(!Object.hasOwn(r,e.routedName)){a[e.routedName]=e.routedName;continue}let t=sl(e.routedName,e=>i.has(e));i.add(t),a[e.routedName]=t}let o={},s=e=>{let t=a[e.routedName];t!==void 0&&(o[t]=e.pcb)};for(let[e,t]of Object.entries(r)){o[e]=t;for(let t of n)t.sourceName===e&&s(t)}for(let e of n)Object.hasOwn(r,e.sourceName)||s(e);let c={},l={};for(let e of n)c[e.sourceName]=e.dsn,l[e.sourceName]=e.ses;return{results:{...e,pcbs:o,pcbDsns:c,pcbSess:l},routedExposedNames:a}},ul=e=>e.replace(/"(?:[^"\\]|\\.)*"|\((uuid|tstamp)\s+(?:"[^"]*"|[^\s()"]+)\s*\)|\((date)\s+"\d{4}-\d{2}-\d{2}"\s*\)/g,(e,t,n)=>t||n?`(${t??n})`:e),dl=new WeakMap,fl=(e,t)=>{let n=e.sourcePcb;if(t===n)return!0;let r=dl.get(e);if(r?.current===t&&r.source===n)return r.matches;let i=ul(t)===ul(n);return dl.set(e,{current:t,source:n,matches:i}),i},pl=(e,t,n)=>{if(t&&!Object.hasOwn(t,e.sourceName))return`orphaned`;if(n!==e.settingsKey)return`stale`;let r=t?.[e.sourceName];return r===void 0||fl(e,r)?`fresh`:`stale`},ml=e=>`${e} has no connections left to route.`,hl=e=>e===1?`1 connection is still unrouted`:`${e} connections are still unrouted`,gl=(e,t)=>{let n=`Finish ${e.unrouted===1?`it`:`them`} in KiCad.`;return e.stoppedBy===`time`?`Autorouting of ${e.sourceName} stopped after ${t} seconds and delivered the best partial result (${hl(e.unrouted)}). ${n}`:`${e.routedName}.kicad_pcb is partially routed: ${hl(e.unrouted)}. ${n}`},_l={offline:`You appear to be offline, and the autorouter needs a connection the first time it runs.`,reload:`If a new version of the app was released, reload the page and try again.`},vl=(e,t,n)=>{let r=n?` ${_l[n]}`:``;return`Autorouting of ${e} failed: ${t.replace(/\.$/,``)}.${r} Your other outputs are unaffected.`},yl=`byConfig`,bl=3e3,xl=e=>typeof e==`object`&&!!e&&!Array.isArray(e),Sl=e=>typeof e==`string`&&e.length>0&&e!==`__proto__`,Cl=e=>xl(e)&&Sl(e.sourceName)&&Sl(e.routedName)&&typeof e.pcb==`string`&&typeof e.sourcePcb==`string`&&typeof e.dsn==`string`&&typeof e.ses==`string`&&typeof e.settingsKey==`string`&&(e.status===`complete`||e.status===`partial`)&&(e.stoppedBy===`converged`||e.stoppedBy===`passes`||e.stoppedBy===`effort`||e.stoppedBy===`time`)&&typeof e.unrouted==`number`&&Number.isSafeInteger(e.unrouted)&&e.unrouted>=0&&typeof e.durationMs==`number`&&Number.isFinite(e.durationMs)&&e.durationMs>=0,wl=e=>{let t={};if(!xl(e))return t;for(let[n,r]of Object.entries(e))Cl(r)&&r.routedName===n&&(t[n]=r);return t},Tl=async(e,t,n=AbortSignal.timeout(bl))=>{try{return!n.aborted&&await new Promise(r=>{let i=indexedDB.open(`ergogen:routed-pcbs`,1),a=!1,o=e=>{a||(a=!0,n.removeEventListener(`abort`,s),r(e))},s=()=>o(!1);n.addEventListener(`abort`,s,{once:!0}),i.addEventListener(`blocked`,s),i.onerror=s,i.onupgradeneeded=()=>i.result.createObjectStore(yl),i.onsuccess=()=>{let n=i.result;try{if(a)return;let r=n.transaction(yl,e);r.oncomplete=()=>o(!0),r.onabort=s,t(r.objectStore(yl))}catch{s()}finally{n.close()}}})}catch{return!1}},El=new WeakMap,eu=()=>{try{if(typeof indexedDB!=`object`||indexedDB===null)return null;let e=El.get(indexedDB);return e||(e=new Map,El.set(indexedDB,e)),e}catch{return null}},tu=(e,t)=>{let n=eu();if(!n)return Tl(`readwrite`,t).then(()=>void 0);let r=n.get(e),i=(async()=>{r&&await r,await Tl(`readwrite`,t)})(),a=i.catch(()=>void 0);return n.set(e,a),a.finally(()=>{n.get(e)===a&&n.delete(e)}),i},nu=async e=>{let t=Object.create(null);if(!e.length)return t;let n=eu();if(!n)return{};let r=AbortSignal.timeout(bl),i=e.map(e=>n.get(e)).filter(e=>e!==void 0);return i.length&&!await((e,t)=>t.aborted?Promise.resolve(!1):new Promise(n=>{let r=!1,i=e=>{r||(r=!0,t.removeEventListener(`abort`,a),n(e))},a=()=>i(!1);t.addEventListener(`abort`,a,{once:!0}),Promise.all(e).then(()=>i(!0),()=>i(!0))}))(i,r)?{}:await Tl(`readonly`,n=>{for(let r of e){let e=n.get(r);e.onsuccess=()=>{let n=wl(e.result);Object.keys(n).length&&(t[r]=n)}}},r)?t:{}},ru=async e=>(await nu([e]))[e]??{},iu=async(e,t)=>{await tu(e,n=>n.put(t,e))},au=async e=>{await tu(e,t=>t.delete(e))},ou=class extends Error{name=`AutorouteFailure`;reason;constructor(e,t){super(t),this.reason=e}},su=e=>e instanceof ou&&(e.reason===`unsupported_board`||e.reason===`parse_error`)?`AUTOROUTING_BOARD_INVALID`:`AUTOROUTING_FAILED`,cu=2e4,lu=`The autorouter reads only KiCad 8 boards. Please add "template: kicad8" to your PCB definition.`,uu=({name:e,message:t,code:n})=>e===`KicadPcbError`&&n===`kicad-version-unsupported`?new ou(`unsupported_board`,lu):new ou(e===`UnsupportedBoardError`?`unsupported_board`:e===`KicadPcbError`||e===`DsnParseError`||e===`ExtraRulesError`?`parse_error`:`unknown`,t),du=(e,t,n,r,i)=>new Promise((a,o)=>{let s=new AbortController,c={signal:s.signal},l=()=>{s.abort(),i()},u=e=>{l(),o(e)},d=()=>u(new ou(`worker_crash`,`The autorouter stopped unexpectedly.`));e.addEventListener(`message`,e=>{let n=e.data;n.id===t.id&&(n.type===`progress`?r?.(n.progress):n.type===`success`?(l(),a(n.result)):u(uu(n.error)))},c),e.addEventListener(`error`,d,c),e.addEventListener(`messageerror`,d,c);for(let e of n.cancel)e.addEventListener(`abort`,()=>u(e.reason),c);n.timeout.addEventListener(`abort`,()=>u(new ou(`timeout`,`Routing did not finish within ${t.settings.timeLimitSeconds} seconds.`)),c);try{e.postMessage(t)}catch(e){u(e)}}),fu=({createWorker:e=ys,watchdog:t=e=>AbortSignal.timeout(e)}={})=>{let n,r=1;return{routePcb:async(i,{settings:a,signal:o,onProgress:s})=>{if(n)throw new ou(`unknown`,`Another board is still being routed.`);o?.throwIfAborted();let c=e();if(!c)throw new ou(`unavailable`,`This browser cannot start the autorouter.`);let l=new AbortController;n=l;let u=!1,d=()=>{u||(u=!0,c.terminate(),n===l&&(n=void 0))},f=performance.now();try{return{...await du(c,{type:`route`,id:r++,pcb:i,settings:a},{cancel:o?[o,l.signal]:[l.signal],timeout:t(a.timeLimitSeconds*1e3+cu)},s,d),durationMs:performance.now()-f}}finally{d()}},dispose:()=>n?.abort()}},pu={routedPcbs:{},routingJobs:{},queue:[],epoch:0},mu=e=>Object.keys(e).length===0,hu=(e,t)=>{let{[t]:n,...r}=e;return r},gu=({routingJobs:e,queue:t})=>{let[n]=t,r=Object.values(e).some(({state:e})=>e===`routing`);return n===void 0||r?void 0:e[n]},_u=(e,{epoch:t,routedName:n})=>{let r=e.routingJobs[n];return t===e.epoch&&r?.state===`routing`?r:void 0},vu=(e,{sourceName:t,rawPcbs:n,settings:r})=>{let{routedPcbs:i,routingJobs:a,queue:o}=e,s=n[t];if(typeof s!=`string`||!ol(t,i,s)||Object.values(a).some(e=>e.sourceName===t))return e;let c=cl(t,Object.keys(n),i,a),l={sourceName:t,routedName:c,sourcePcb:s,settings:r,settingsKey:fo(r),state:`queued`};return{...e,routingJobs:{...a,[c]:l},queue:[...o,c]}},yu=(e,t)=>{let n=_u(e,t);if(!n)return e;let{phase:r,pass:i,conflicts:a,netsRouted:o,netsTotal:s}=t.progress;if(n.phase===r&&n.pass===i&&n.conflicts===a&&n.netsRouted===o&&n.netsTotal===s)return e;let c={...n,phase:r,pass:i,conflicts:a,netsRouted:o,netsTotal:s};return{...e,routingJobs:{...e.routingJobs,[n.routedName]:c}}},bu=(e,{epoch:t,entry:n})=>{let{sourceName:r,routedName:i}=n;if(!_u(e,{epoch:t,routedName:i}))return e;let a=Object.entries(e.routedPcbs).filter(([,e])=>e.sourceName!==r);return{...e,routedPcbs:{...Object.fromEntries(a),[i]:n},routingJobs:hu(e.routingJobs,i)}},xu=(e,t)=>{switch(t.type){case`enqueue`:return vu(e,t);case`start`:{let n=gu(e);return n?.routedName===t.routedName?{...e,routingJobs:{...e.routingJobs,[n.routedName]:{...n,state:`routing`}},queue:e.queue.slice(1)}:e}case`progress`:return yu(e,t);case`complete`:return bu(e,t);case`fail`:return _u(e,t)?{...e,routingJobs:hu(e.routingJobs,t.routedName)}:e;case`cancel`:return Object.hasOwn(e.routingJobs,t.routedName)?{...e,routingJobs:hu(e.routingJobs,t.routedName),queue:e.queue.filter(e=>e!==t.routedName)}:e;case`delete`:return Object.hasOwn(e.routedPcbs,t.routedName)?{...e,routedPcbs:hu(e.routedPcbs,t.routedName)}:e;case`hydrate`:{let{epoch:n,before:r,entries:i}=t;return n!==e.epoch||r!==e.routedPcbs||!mu(r)||mu(i)?e:{...e,routedPcbs:i}}case`reset`:return{...pu,epoch:e.epoch+1}}},Su=pu,Cu=new Set,wu=fu,Tu,Eu,ed,td,nd=()=>Su,rd=e=>(Cu.add(e),()=>{Cu.delete(e)}),id=e=>{let t=xu(Su,e);if(t===Su)return!1;Su=t;for(let e of Cu)e();return!0},ad=(e,t)=>z(`routingWarning`,t,{topic:e}),od=()=>{let{activeConfigId:e,isPreview:t}=K();if(!e||t)return;let{routedPcbs:n}=Su;Object.keys(n).length?iu(e,n):au(e)},sd=()=>{let{activeConfigId:e,isPreview:t}=K(),{epoch:n,routedPcbs:r}=Su;So(`autorouting`)&&e&&!t&&(Object.keys(r).length||(td=ru(e).then(t=>{e===K().activeConfigId&&id({type:`hydrate`,epoch:n,before:r,entries:t})})))},cd=(e,t,n)=>{let{sourceName:r,routedName:i,sourcePcb:a}=e;if(t.pcb===a){id({type:`fail`,epoch:n,routedName:i}),ad(r,ml(r));return}let o={sourceName:r,routedName:i,pcb:t.pcb,dsn:t.dsn,ses:t.ses,sourcePcb:a,settingsKey:e.settingsKey,status:t.status,unrouted:t.unrouted,stoppedBy:t.stoppedBy,durationMs:t.durationMs};id({type:`complete`,epoch:n,entry:o}),od(),U(`autorouting_completed`,{duration_ms:Math.round(t.durationMs),status:t.status,nets_total:t.netsTotal,unrouted:t.unrouted,stopped_by:t.stoppedBy}),ad(r,t.status===`partial`?gl(o,e.settings.timeLimitSeconds):null)},ld=({sourceName:e,routedName:t},n,r)=>{id({type:`fail`,epoch:r,routedName:t});let i=n instanceof ou?n.reason:`unknown`;if(U(`autorouting_failed`,{reason:i}),i===`no_nets`){ad(e,ml(e));return}let a=n instanceof Error?n.message:String(n);W(a,!1,`autorouter`,su(n));let o=typeof navigator<`u`&&navigator.onLine===!1?`offline`:`reload`;ad(e,vl(e,a,i===`worker_crash`?o:void 0))},ud=async(e,t)=>{let{routedName:n,sourcePcb:r,settings:i}=e,a=new AbortController,{signal:o}=a;Eu=a;try{Tu??=wu();let a=await Tu.routePcb(r,{settings:i,signal:o,onProgress:e=>{o.aborted||id({type:`progress`,epoch:t,routedName:n,progress:e})}});await td,o.aborted||cd(e,a,t)}catch(n){o.aborted||ld(e,n,t)}finally{Eu===a&&(Eu=void 0)}},dd=async()=>{let{epoch:e}=Su;if(ed!==e)for(ed=e;e===Su.epoch;){let t=gu(Su);if(!t){ed=void 0;return}id({type:`start`,routedName:t.routedName}),await ud(t,e)}},fd=(e,t)=>{So(`autorouting`)&&id({type:`enqueue`,sourceName:e,rawPcbs:t,settings:So(`autoroutingSettings`)})&&(ad(e,null),dd())},pd=e=>{if(!So(`autorouting`))return;let t=Su.routingJobs[e]?.state===`routing`;id({type:`cancel`,routedName:e}),t&&Eu?.abort()},md=e=>{if(!So(`autorouting`))return;let t=Su.routedPcbs[e];t&&id({type:`delete`,routedName:e})&&(od(),ad(t.sourceName,null))},hd=()=>{Eu?.abort(),td=Eu=void 0,id({type:`reset`}),B(`routingWarning`)},gd=()=>{hd(),sd()},_d=()=>{hd(),Tu=void 0,wu=fu},vd=(e=fu)=>(wu=e,sd(),_d),yd=e=>A.useSyncExternalStore(rd,()=>e(nd())),bd=e=>{let t=yd(e=>e.routedPcbs);return A.useMemo(()=>ll(e,t),[e,t])},xd=5e3,Sd=()=>{let e=H(ve);if(!e.ok)return e;let{value:t}=e;return t===void 0||Array.isArray(t)?{ok:!0,value:t}:{ok:!1,error:{kind:`shape`,key:ve,cause:TypeError(`The stored injections are not an array.`)}}},Cd=e=>ue(ve,e),Z=T(),wd=A.createContext(null),Td=e=>z(`error`,e),Ed=()=>B(`error`),ef=()=>B(`deprecationWarning`),tf=()=>B(`skippedWarning`),nf=e=>z(`info`,e),rf=()=>B(`info`),af=e=>Tc(typeof e==`function`?e(rs(ic())):e),of=e=>Ec(typeof e==`function`?e(ic().resultsVersion):e),sf=()=>{Sc(),gd()},cf=e=>{wo(`autorouting`,e),e?sd():gd()},lf=e=>z(`error`,e,{sticky:!0}),uf=e=>U(e,{stored_configs_count:K().configs.length}),df=({initialInjectionInput:e,hashError:t,autorouterFactory:n,children:r})=>{let i=q(e=>e.configInput),a=A.useRef(void 0),o=A.useRef(null),s=A.useRef(null),c=A.useCallback(()=>{s.current&&=(clearTimeout(s.current.timeoutId),null)},[]),l=A.useCallback(()=>{let e=s.current;e&&(c(),U(e.name,e.payload))},[c]),u=A.useCallback(()=>{if(l(),o.current){let{timeoutId:e,payload:t,configId:n}=o.current;clearTimeout(e),U(`keyboard_generated`,t),a.current=n,o.current=null}},[l]),d=A.useCallback(()=>{a.current=void 0,l(),o.current&&=(clearTimeout(o.current.timeoutId),null)},[l]),[f,p]=A.useState(()=>{let t=Sd();return t.ok&&t.value||e}),m=A.useCallback(e=>{Cd(e).ok&&p(e)},[]),h=wa(),g=te(h,`error`),_=te(h,`deprecationWarning`),v=te(h,`skippedWarning`),y=te(h,`info`),b=tl(e=>e.results),{results:x,routedExposedNames:S}=bd(b),C=tl(e=>e.resultsVersion),w=tl(rs),T=tl(is),E=tl(e=>e.isWorkerReady),[D]=X(`debug`),[k]=X(`autoGen`),[j]=X(`autoGen3D`),[M]=X(`kicanvasPreview`),[N]=X(`stlPreview`),[P]=X(`autorouting`),[F]=X(`sendUsageMetrics`);A.useEffect(()=>vd(n),[n]);let I=A.useCallback((e,t,n)=>{if(c(),n||!So(`autoGen`)){U(e,t);return}let r=setTimeout(()=>{s.current=null,U(e,t)},xd);s.current={name:e,payload:t,timeoutId:r}},[c]);A.useEffect(()=>{ln()},[F]);let ee=no(e=>e.showSettings),L=A.useRef(!0);A.useEffect(()=>{Er()},[]),A.useEffect(()=>{t&&Td(t)},[t]);let ne=A.useCallback((e,t)=>{I(`generation_failed`,{error_code:t,error_kind:ut[t].kind,stored_configs_count:K().configs.length,trigger:e.isManual?`manual`:`auto`},e.isManual)},[I]),re=A.useCallback((e,t,n)=>{I(`generation_completed`,{duration_ms:Math.round(n),points_count:t.points?Object.keys(t.points).length:0,pcbs_count:t.pcbs?Object.keys(t.pcbs).length:0,cases_count:t.cases?Object.keys(t.cases).length:0,has_outlines:!!t.outlines,stored_configs_count:K().configs.length,trigger:e.isManual?`manual`:`auto`},e.isManual);try{let e=ai(O.dump(t.canonical||{}),O.dump(t.points||{}),Math.round(n),a.current);if(e.config_id!==a.current){o.current&&clearTimeout(o.current.timeoutId);let t=setTimeout(()=>{U(`keyboard_generated`,e),a.current=e.config_id,o.current=null},xd);o.current={timeoutId:t,payload:e,configId:e.config_id}}}catch(e){console.error(`Failed to generate keyboard configuration analytics:`,e)}},[I]);A.useEffect(()=>(e=>(tc=e,ws||lc(),Ts||dc(),el))({onCompleted:re,onFailed:ne}),[re,ne]),A.useEffect(()=>{let e=()=>{document.visibilityState===`hidden`&&u()};return window.addEventListener(`visibilitychange`,e),window.addEventListener(`pagehide`,u),()=>{window.removeEventListener(`visibilitychange`,e),window.removeEventListener(`pagehide`,u),u()}},[u]);let ie=A.useRef({debug:D,autoGen:k,autoGen3D:j,kicanvasPreview:M,stlPreview:N,autorouting:P,sendUsageMetrics:F});A.useEffect(()=>{let e={debug:D,autoGen:k,autoGen3D:j,kicanvasPreview:M,stlPreview:N,autorouting:P,sendUsageMetrics:F},{sendUsageMetrics:t,...n}=e;if(L.current)L.current=!1,ie.current=e,U(`settings_loaded`,{...n});else{let t=ie.current,r=Object.keys(e).find(n=>e[n]!==t[n]);ie.current=e,U(`setting_changed`,{...r?{setting_name:r,setting_value:e[r]}:{},...n})}},[D,k,j,M,N,P,F]);let R=A.useCallback(e=>{let t=Sr(e);t.shouldResetLineage&&d(),t.shouldClearResults&&sf(),ae(t.stored);let{createdId:n,isSavedPreview:r,deletedConfig:i}=t,{routedPcbs:a}=nd();return n&&r&&Object.keys(a).length&&iu(n,a),i&&au(i.id),t},[d]),z=A.useCallback(e=>{R({type:`setConfigInput`,config:e})},[R]),B=A.useCallback(e=>{let{rejection:t}=R({type:`selectConfig`,id:e});e!==null&&!t&&uf(`config_selected`)},[R]),V=A.useCallback((e,t)=>{R({type:`createNewConfig`,config:e,name:t}),uf(`config_created`)},[R]),oe=A.useCallback(e=>{let{rejection:t}=R({type:`duplicateConfig`,id:e});t||uf(`config_duplicated`)},[R]),se=A.useCallback(e=>{let{rejection:t}=R({type:`deleteConfig`,id:e});t||uf(`config_deleted`)},[R]),ce=A.useCallback(e=>{R({type:`loadPreview`,config:e})},[R]),le=A.useCallback(()=>{R({type:`savePreviewConfig`})},[R]),{currentConflict:H,processInjectionsWithConflictResolution:ue,handleConflictResolution:de,handleConflictCancel:fe}=di(A.useMemo(()=>({setInjectionInput:m,setConfigInput:z,generateNow:xc,getCurrentInjections:()=>f||[],setError:Td}),[f,m,z])),{isLoading:pe}=Ca({processInjectionsWithConflictResolution:ue,setError:Td,showAddressError:lf});A.useEffect(()=>{f&&ae(Cd(f));let e=new URLSearchParams(window.location.search);wc({configInput:i,injectionInput:f,autoGen:k,autoGen3D:j,debug:D,showSettings:ee,isConfigLoading:pe,generatesOnLoad:!t&&!va(e),isWorkerReady:E})},[i,f,k,j,D,ee,pe,t,E]);let me=A.useMemo(()=>({setConfigInput:z,selectConfig:B,createNewConfig:V,duplicateConfig:oe,deleteConfig:se,loadPreview:ce,savePreviewConfig:le,injectionInput:f,setInjectionInput:m,processInput:bc,generateNow:xc,error:g,setError:Td,clearError:Ed,deprecationWarning:_,clearWarning:ef,skippedWarning:v,clearSkippedWarning:tf,info:y,setInfo:nf,clearInfo:rf,results:x,hasRawResults:b!==null,resultsVersion:C,setResultsVersion:of,setAutorouting:cf,routedExposedNames:S,isGenerating:w,setIsGenerating:af,isJscadConverting:T,currentConflict:H,handleConflictResolution:de,handleConflictCancel:fe}),[z,B,V,oe,se,ce,le,f,m,g,_,v,y,x,b,C,S,w,T,H,de,fe]);return Z.jsx(wd.Provider,{value:me,children:r})},ff=()=>A.useContext(wd),pf=({className:e,"data-testid":t,"aria-label":n})=>{let r=ff(),i=A.useRef(null),a=q(e=>e.configInput),s=q(e=>e.activeConfigId),c=q(e=>e.isPreview),l=q(e=>e.documentVersion),u=A.useRef(r);u.current=r;let d=A.useRef((0,M.default)((e,t)=>{K().documentVersion===t&&u.current?.setConfigInput(e)},500)).current;A.useEffect(()=>()=>{d.cancel()},[d,s,c,l]),A.useEffect(()=>{if(i.current){if(i.current.hasTextFocus())return;let e=i.current.getValue();a!==e&&i.current.setValue(a)}},[a]);let f=A.useCallback(e=>{if(e===void 0)return;let t=K().documentVersion;Cr(e),d(e,t)},[d]);return r?Z.jsx(`div`,{className:e,"data-testid":t,"aria-label":n,children:Z.jsx(o,{height:`100%`,defaultLanguage:`yaml`,language:`yaml`,onChange:f,onMount:(e,t)=>{i.current=e,e.onDidBlurEditorText(()=>{d.flush()}),e.addAction({id:`generate-config`,label:`Generate`,keybindings:[t.KeyMod.CtrlCmd|t.KeyCode.Enter],run:()=>{let t=u.current;if(!t)return;let n=e.getValue();d.cancel(),Cr(n),t.setConfigInput(n),U(`shortcut_used`,{action:`generate`}),t.generateNow(n,t.injectionInput,{pointsonly:!1,isManual:!0}).catch(fs(t.setError,`Failed to generate`))}})},defaultValue:a,theme:`ergogen-theme`},`${c?`preview`:s||`preview`}-${l}`)}):null},mf=`const svg = require('../svg');

module.exports = svg.outline([
    ""  // Add your SVG path(s) here
]);`,hf=(e,t)=>e===`outline`&&(e=>/^\s*</.test(e))(t)?`.svg`:`.js`,gf=({className:e,options:t,injection:n,setInjection:r,"data-testid":i,"aria-label":a})=>{let s=ff(),c=e=>{e&&r({...n,content:e})};if(!s)return null;let l=hf(n.type,n.content)===`.svg`?`xml`:`javascript`;return Z.jsx(_f,{className:e,"data-testid":i,"aria-label":a,children:Z.jsx(o,{height:`100%`,language:l,onChange:c,value:n.content,theme:`ergogen-theme`,options:t})})},_f=u.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  margin-left: 0.5rem;
`,Q={colors:{accent:`#28a745`,accentDark:`#1e8e1e`,accentDarker:`#1e7e34`,accentSecondary:`#239923`,background:`#222222`,backgroundLight:`#2a2a2a`,backgroundLighter:`#333333`,border:`#3f3f3f`,borderLight:`#c1c1c1`,text:`#ffffff`,textDark:`#ccc`,textDarker:`#aaa`,textDarkest:`#666`,error:`#ff6d6d`,errorDark:`#a31111`,warning:`hsl(45, 100%, 90%)`,warningDark:`hsl(32, 79%, 40%)`,warningIcon:`hsl(45, 100%, 55%)`,info:`hsl(206, 94%, 92%)`,infoDark:`hsl(206, 100%, 30%)`,success:`hsl(120, 73%, 92%)`,successDark:`hsl(120, 50%, 35%)`,white:`#fff`,buttonHover:`#3f3f3f`,buttonSecondaryHover:`#676767`,badgeFootprint:`#007bff`,badgeOutline:`#e83e8c`,badgeTemplate:`#fd7e14`,resizeHandleTint:`#e6e1ff`},fonts:{body:`'Roboto', sans-serif`,code:`source-code-pro, Menlo, Monaco, Consolas, 'Courier New', monospace`},fontSizes:{xs:`0.4rem`,sm:`0.8rem`,base:`1rem`,lg:`1.2rem`,xl:`2.5rem`,iconSmall:`13px`,iconMedium:`16px`,iconLarge:`24px`,bodySmall:`13px`,bodyMedium:`1rem`,bodyLarge:`1.2rem`,h1:`2.5rem`,h2:`2rem`,h3:`1.5rem`},fontWeights:{regular:400,semiBold:600,bold:700},spacing:{buttonGap:`10px`},buttonSizes:{large:{padding:`1rem 2rem`,fontSize:`1rem`},medium:{padding:`0.7rem 1.4rem`,fontSize:`1rem`},small:{padding:`8px 12px`,fontSize:`0.8rem`},icon:{padding:`8px 12px`,fontSize:`0.4rem`}}},vf=e(s()),yf=260,bf=8,xf=6,Sf=u.button`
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
`,Cf=u.div`
  position: fixed;
  z-index: 1100;
  width: min(${yf}px, 100vw - ${16}px);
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
`,wf=e=>{let t=Math.min(yf,window.innerWidth-16),n=e.left+e.width/2-t/2,r=Math.max(bf,Math.min(n,window.innerWidth-t-bf));return e.top>window.innerHeight/2?{left:r,bottom:window.innerHeight-e.top+xf}:{left:r,top:e.bottom+xf}},Tf=({label:e,icon:t,color:n,children:r})=>{let[i,a]=A.useState(null),o=A.useRef(null),s=A.useRef(null),c=A.useRef(null),l=A.useId(),u=i!==null,d=()=>{o.current&&a(wf(o.current.getBoundingClientRect()))},f=()=>a(null);return m(o,e=>{s.current?.contains(e.target)||f()}),v(`Escape`,()=>a(null)),_(`scroll`,u?f:null,window,{capture:!0}),_(`resize`,u?f:null,window),Z.jsxs(Z.Fragment,{children:[Z.jsx(Sf,{ref:o,type:`button`,"aria-label":e,"aria-expanded":u,"aria-describedby":l,$color:n,onPointerEnter:e=>{e.pointerType===`mouse`&&d()},onPointerLeave:e=>{e.pointerType===`mouse`&&f()},onPointerDown:e=>{c.current={pointerType:e.pointerType,wasOpen:u}},onClick:()=>{let e=c.current;c.current=null,e?.pointerType===`mouse`?d():(e?e.wasOpen:u)?f():d()},onFocus:d,onBlur:f,children:Z.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:t})}),vf.createPortal(Z.jsx(Cf,{ref:s,id:l,role:`tooltip`,hidden:!u,style:i??void 0,children:r}),document.body)]})},Ef=p`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,ep={stale:`This file was generated from a previous version of the output or autorouting settings. Refresh it to route the current board.`,orphaned:`This file was generated from a previous version of the output, and its source board is no longer in the output (it was removed, or PCB generation is off). It can only be deleted.`},tp=u.div`
  display: flex;
  flex-wrap: ${e=>e.$wrap?`wrap`:`nowrap`};
  justify-content: space-between;
  align-items: center;
  padding-bottom: 0.75rem;

  @media (max-width: 639px) {
    padding-bottom: 0.75rem;
  }
`,np=u.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${Q.fontSizes.bodySmall};
  cursor: ${e=>e.$hasPreview?`pointer`:`default`};
  border-bottom: ${e=>e.$active?`2px solid ${Q.colors.accent}`:`2px solid transparent`};
  border-top: 2px solid transparent;
  opacity: ${e=>e.$disabled?.5:1};
  color: ${e=>e.$disabled||e.$stale?Q.colors.textDarker:Q.colors.white};
`,rp=u.div`
  white-space: nowrap;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  margin-left: auto;
  gap: ${Q.spacing.buttonGap};
  align-items: center;
`,ip=u.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: ${Q.spacing.buttonGap};
  align-items: center;
`,ap=u.a`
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
`,op=u.button`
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
    animation: ${Ef} 1s linear infinite;
  }
`,sp=u.span`
  font-size: ${Q.fontSizes.bodySmall};
  color: ${Q.colors.textDarker};
  white-space: normal;
  text-align: right;
`,cp=u.a`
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
    animation: ${Ef} 1s linear infinite;
  }
`,lp=({fileName:e,extension:t,content:n,preview:r,setPreview:i,previewKey:a,pending:o,freshness:s,onAutoroute:c,autorouteDisabled:l,onRefresh:u,onDelete:d,onCancel:f,progressLabel:p,"data-testid":m})=>{let h=`${e}.${t}`,g=o??(t===`stl`&&!n),_=g||t===`kicad_pcb`&&!r,v=()=>{if(g)return;U(`download_button_clicked`,{download_type:t,source:`downloads_panel`});let r=document.createElement(`a`),i=new Blob([n],{type:`octet/stream`}),a=URL.createObjectURL(i);r.href=a,r.download=`${e}.${t}`,document.body.appendChild(r);try{r.click()}finally{document.body.removeChild(r),URL.revokeObjectURL(a)}},y=()=>{r&&!_&&i(r)},b=m?`${m}-${t}`:void 0;return Z.jsxs(tp,{"data-testid":b,$wrap:!!(s||p||c||u||d||f),children:[Z.jsxs(np,{$active:a===r?.key,$hasPreview:!!r,$disabled:_,$stale:s!==void 0,onClick:y,"data-testid":b&&`${b}-preview`,children:[e,`.`,t]}),Z.jsxs(rp,{children:[p&&Z.jsx(sp,{children:p}),Z.jsxs(ip,{children:[s&&Z.jsx(Tf,{label:`Why ${h} is out of date`,icon:`warning`,color:Q.colors.warningIcon,children:ep[s]}),c&&Z.jsx(op,{type:`button`,onClick:c,disabled:l!==void 0,"aria-busy":l===`busy`||void 0,title:l===`unsupported`?`Requires the kicad8 template`:void 0,"aria-label":`Autoroute ${h}`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:l===`busy`?`progress_activity`:`route`})}),u&&Z.jsx(op,{type:`button`,onClick:u,"aria-label":`Refresh ${h}`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:`refresh`})}),d&&Z.jsx(op,{type:`button`,onClick:d,"aria-label":`Delete ${h}`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:`delete`})}),f&&Z.jsx(op,{type:`button`,onClick:f,"aria-label":`Cancel autorouting ${h}`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:`close`})}),g?Z.jsx(cp,{"aria-label":`${o?`Routing`:`Generating`} ${h}`,"data-testid":b&&`${b}-loading`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`progress_activity`})}):Z.jsx(ap,{onClick:v,"aria-label":`Download ${e}.${t}`,"data-testid":b&&`${b}-download`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`download`})})]})]})]})},up=u.h3`
  font-size: ${Q.fontSizes.base};
  font-weight: ${Q.fontWeights.semiBold};
  color: ${Q.colors.white};
  margin: 0 0 1rem;

  @media (max-width: 639px) {
    display: none;
  }
`,dp=u.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow-y: auto;
  padding: 1rem;

  @media (max-width: 639px) {
    padding: 0.5rem;
  }
`,fp=u.div`
  font-size: ${Q.fontSizes.sm};
  color: ${Q.colors.textDarkest};
  font-style: italic;
  padding: 0.5rem 0;
`,pp=e=>e.replaceAll(` `,`\xA0`),mp=e=>{if(e.state===`queued`)return`Queued`;let{phase:t,pass:n=0,conflicts:r=0,netsRouted:i=0,netsTotal:a}=e;if(t===`prepare`)return`Preparing`;if(t===`finalize`)return`Finalizing`;if(a===void 0)return`Routing`;let o=`${i}/${a} nets`;if(n<=1)return o;let s=[`Pass ${n}`,(e=>e===0?`no conflicts`:e===1?`1 conflict`:`${e} conflicts`)(r)];return i<a&&s.push(o),s.map(pp).join(` · `)},hp=({setPreview:e,previewKey:t,"data-testid":n})=>{let r=[],i=ff(),a=q(e=>e.configInput),[o]=X(`debug`),[s]=X(`stlPreview`),[c]=X(`kicanvasPreview`),[l]=X(`autorouting`),[u]=X(`autoroutingSettings`),d=yd(e=>e.routedPcbs),f=yd(e=>e.routingJobs);if(!i)return null;let{results:p}=i;if(p?.demo&&r.push({rowKey:`meta:raw.txt`,fileName:`raw`,extension:`txt`,content:a,previewKey:`raw`,preview:{key:`raw`,extension:`txt`,content:a}},{rowKey:`meta:canonical.yaml`,fileName:`canonical`,extension:`yaml`,content:O.dump(p.canonical),previewKey:`canonical`,preview:{key:`canonical`,extension:`yaml`,content:O.dump(p.canonical)}},{rowKey:`demo:demo.dxf`,fileName:`demo`,extension:`dxf`,content:p.demo?.dxf??``,previewKey:`demo.svg`,preview:{key:`demo.svg`,extension:`svg`,content:p.demo?.svg??``}},{rowKey:`meta:points.yaml`,fileName:`points`,extension:`yaml`,content:O.dump(p.points),previewKey:`points`,preview:{key:`points`,extension:`yaml`,content:O.dump(p.points)}},{rowKey:`meta:units.yaml`,fileName:`units`,extension:`yaml`,content:O.dump(p.units),previewKey:`units`,preview:{key:`units`,extension:`yaml`,content:O.dump(p.units)}}),p?.outlines)for(let[e,t]of Object.entries(p.outlines))r.push({rowKey:`outline:${e}.dxf`,fileName:e,extension:`dxf`,content:t.dxf??``,previewKey:`outlines.${e}.svg`,preview:{key:`outlines.${e}.svg`,extension:`svg`,content:t.svg??``}});if(p?.cases){for(let[e,t]of Object.entries(p.cases))if(r.push({rowKey:`case:${e}.jscad`,fileName:e,extension:`jscad`,content:t.jscad??``,previewKey:`cases.${e}`,preview:{key:`cases.${e}`,extension:`jscad`,content:t.jscad??``}}),s&&t.jscad){let n=!!t.stl;r.push({rowKey:`case:${e}.stl`,fileName:e,extension:`stl`,content:t.stl??``,previewKey:n?`cases.${e}.stl`:``,preview:n?{key:`cases.${e}.stl`,extension:`stl`,content:t.stl??``}:void 0})}}let m=(e,t)=>{let n=String(t).match(/version "?([0-9]+)"?/),r=n&&n.length>1?Number(n[1]):-1;return{rowKey:`pcb:${e}.kicad_pcb`,fileName:e,extension:`kicad_pcb`,content:t,previewKey:c&&r>20240101?`pcbs.${e}`:``,preview:c&&r>20240101?{key:`pcbs.${e}`,extension:`kicad_pcb`,content:t}:void 0}};if(l)r.push(...vp(i,{routedPcbs:d,routingJobs:f},{debug:o,autoroutingSettings:u},m));else for(let[e,t]of Object.entries(p?.pcbs??{}))r.push(m(e,t));let h=r.filter(e=>!(!o&&(e.fileName.startsWith(`_`)||{units:`yaml`,points:`yaml`,canonical:`yaml`,raw:`txt`}[e.fileName]===e.extension||s&&e.extension===`jscad`)));return Z.jsxs(dp,{"data-testid":n,children:[Z.jsx(up,{children:`Outputs`}),h.length>0?gp(h).map(({key:r,row:i})=>Z.jsx(lp,{...i,setPreview:e,previewKey:t,"data-testid":n&&`${n}-${i.fileName}`},r)):Z.jsx(fp,{children:`No outputs`})]})},gp=e=>{let t=new Map;return e.map(({rowKey:e,...n})=>{let r=(t.get(e)??0)+1;return t.set(e,r),{key:r===1?e:`${e}#${r}`,row:n}})},_p=e=>`routed:${e}.kicad_pcb`,vp=({results:e,hasRawResults:t,routedExposedNames:n},{routedPcbs:r,routingJobs:i},{debug:a,autoroutingSettings:o},s)=>{let c=new Map(Object.entries(n).map(([e,t])=>[t,e])),l=Object.entries(e?.pcbs??{}),u=Object.fromEntries(l.filter(([e])=>!c.has(e))),d=fo(o),f=Object.values(i),p=e=>({pending:!0,progressLabel:mp(e),onCancel:()=>pd(e.routedName)}),m=e=>({rowKey:_p(e.routedName),fileName:e.routedName,extension:`kicad_pcb`,content:``,...p(e)}),h=e=>!Object.hasOwn(r,e.routedName),g=[];for(let[e,n]of l){let o=c.get(e);if(o===void 0){let t=al(e,r,n),i=f.some(t=>t.sourceName===e);g.push(t===`none`?s(e,n):{...s(e,n),onAutoroute:()=>fd(e,u),autorouteDisabled:t===`unsupported`?`unsupported`:i?`busy`:void 0}),g.push(...f.filter(t=>t.sourceName===e&&h(t)).map(m));continue}let l=r[o],_=i[o],v={...s(e,n),rowKey:_p(o)};if(_){g.push({...v,...p(_)});continue}if(!l)continue;let y=pl(l,t?u:void 0,d),b=y===`fresh`?void 0:y;if(g.push({...v,freshness:b,onRefresh:y===`stale`&&u[l.sourceName]?()=>fd(l.sourceName,u):void 0,onDelete:()=>md(o)}),a)for(let{extension:e,text:t,key:n}of[{extension:`dsn`,text:l.dsn,key:`pcbDsns.${l.sourceName}`},{extension:`ses`,text:l.ses,key:`pcbSess.${l.sourceName}`}])g.push({rowKey:`companion:${l.sourceName}.${e}`,fileName:l.sourceName,extension:e,content:t,previewKey:n,preview:{key:n,extension:e,content:t},freshness:b})}return g.push(...f.filter(e=>!Object.hasOwn(u,e.sourceName)&&h(e)).map(m)),g},yp=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem;
`,bp=u.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${Q.fontSizes.bodySmall};
  cursor: pointer;
  border-bottom: ${e=>e.$active?`2px solid ${Q.colors.accent}`:`2px solid transparent`};
  border-top: 2px solid transparent;
`,xp=u.div`
  white-space: nowrap;
  display: flex;
  gap: 6px;
  align-items: center;
`,Sp=i`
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
`,Cp=u.a`
  ${Sp}
`,wp=u.a`
  ${Sp}

  @media (min-width: 640px) {
    display: none;
  }
`,Tp=({injection:e,setInjectionToEdit:t,deleteInjection:n,previewKey:r,"data-testid":i})=>{let[a,o]=A.useState(``);A.useEffect(()=>{let t=window.URL.createObjectURL(new Blob([e.content],{type:`octet/stream`}));return o(t),()=>{window.URL.revokeObjectURL(t)}},[e.content]);let s=e.name.split(`/`).reverse()[0]+hf(e.type,e.content);return Z.jsxs(yp,{"data-testid":i,children:[Z.jsx(bp,{"data-testid":i&&`${i}-name`,$active:r===e.name,onClick:()=>t(e),children:e.name}),Z.jsxs(xp,{children:[Z.jsx(wp,{href:`#`,onClick:n=>{n.preventDefault(),t(e)},"aria-label":`edit injection ${e.name}`,"data-testid":i&&`${i}-edit`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`edit`})}),Z.jsx(Cp,{href:`#`,onClick:t=>{t.preventDefault(),n(e)},"aria-label":`delete injection ${e.name}`,"data-testid":i&&`${i}-delete`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`delete`})}),Z.jsx(Cp,{target:`_blank`,rel:`noopener noreferrer`,download:s,href:a||void 0,"aria-label":`download injection ${e.name}`,"data-testid":i&&`${i}-download`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`download`})})]})]})},Ep=u.button`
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
`,em=u.button`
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
`,tm=u(em)`
  padding: ${Q.buttonSizes.medium.padding};
  font-size: ${Q.buttonSizes.medium.fontSize};
`,nm=u(em)`
  padding: ${Q.buttonSizes.small.padding};
  font-size: ${Q.buttonSizes.small.fontSize};
`,rm=u(em)`
  padding: ${Q.buttonSizes.icon.padding};
  font-size: ${Q.buttonSizes.icon.fontSize};
`,$=({size:e=`large`,...t})=>{switch(e){case`icon`:return Z.jsx(rm,{...t});case`sm`:case`small`:return Z.jsx(nm,{...t});case`md`:case`medium`:return Z.jsx(tm,{...t});default:return Z.jsx(em,{...t})}},im=({injectionName:e,injectionType:t,onResolve:n,onCancel:r,"data-testid":i})=>{let[a,o]=A.useState(!1),s=t.charAt(0).toUpperCase()+t.slice(1);return Z.jsx(am,{"data-testid":i,children:Z.jsxs(om,{"data-testid":i&&`${i}-box`,children:[Z.jsxs(sm,{children:[s,` Conflict`]}),Z.jsxs(cm,{children:[`A `,t,` with the name `,Z.jsx(`strong`,{children:e}),` `,`already exists.`,Z.jsx(`br`,{}),`How would you like to resolve this conflict?`]}),Z.jsxs(lm,{children:[Z.jsx(um,{type:`checkbox`,id:`apply-to-all`,checked:a,onChange:e=>o(e.target.checked),"data-testid":i&&`${i}-apply-to-all`,"aria-label":`Apply this choice to all conflicts`}),Z.jsx(dm,{$checked:a,onClick:()=>o(!a),role:`checkbox`,"aria-checked":a}),Z.jsx(`label`,{htmlFor:`apply-to-all`,children:`Apply to all conflicts`})]}),Z.jsxs(fm,{children:[Z.jsx($,{onClick:()=>n(`skip`,a),size:`medium`,"data-testid":i&&`${i}-skip`,"aria-label":`Skip this ${t}`,children:`Skip`}),Z.jsx($,{onClick:()=>n(`overwrite`,a),size:`medium`,"data-testid":i&&`${i}-overwrite`,"aria-label":`Overwrite existing ${t}`,children:`Overwrite`}),Z.jsx($,{onClick:()=>n(`keep-both`,a),size:`medium`,"data-testid":i&&`${i}-keep-both`,"aria-label":`Keep both ${t}s`,children:`Keep Both`})]}),Z.jsx(pm,{onClick:r,size:`small`,"data-testid":i&&`${i}-cancel`,"aria-label":`Cancel loading`,children:`Cancel`})]})})},am=u.div`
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
`,om=u.div`
  background-color: ${Q.colors.backgroundLight};
  border: 1px solid ${Q.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
`,sm=u.h2`
  margin: 0 0 1rem 0;
  font-size: ${Q.fontSizes.h3};
  color: ${Q.colors.text};
`,cm=u.p`
  margin: 0 0 1.5rem 0;
  font-size: ${Q.fontSizes.base};
  color: ${Q.colors.textDark};
  line-height: 1.5;

  strong {
    color: ${Q.colors.accent};
  }
`,lm=u.div`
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
`,um=u.input`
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
`,dm=u.div`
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
`,fm=u.div`
  display: flex;
  gap: 0.75rem;
  justify-content: space-between;
  margin-bottom: 1rem;
`,pm=u($)`
  width: 100%;
  background-color: ${Q.colors.backgroundLighter};
  color: ${Q.colors.textDark};

  &:hover {
    background-color: ${Q.colors.buttonHover};
  }
`,mm=u.h3`
  font-size: ${Q.fontSizes.base};
  font-weight: ${Q.fontWeights.semiBold};
  color: ${Q.colors.white};
  margin: 1.5rem 0.5rem 1rem 0.5rem;
`,hm=u.div`
  display: flex;
  margin-left: 0.5rem;
  margin-left: 0.5rem;
  gap: 8px;
  margin-top: 0.5rem;
`,gm=u(Ep)`
  flex-grow: 0;
  width: 34px;
  padding: 0;
`,_m=u.div`
  display: flex;
  margin-left: 0.5rem;
  flex-direction: column;
  flex-grow: 1;
  gap: 0.5rem;
`,vm=u.div`
  display: flex;
  margin-left: 0.5rem;
  border-bottom: 1px solid ${Q.colors.border};
  margin-left: 0.5rem;
  gap: 16px;
`,ym=u.button`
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
`,bm=({setInjectionToEdit:e,deleteInjection:t,injectionToEdit:n,onInjectionSelect:r,"data-testid":i})=>{let a=[],o=[],s=[],c=A.useRef(null),l=A.useRef(null),u=A.useCallback(e=>{l.current=e,e&&(e.setAttribute(`webkitdirectory`,``),e.setAttribute(`directory`,``))},[]),d=ff(),[f,p]=A.useState(`footprint`),[m,h]=A.useState(`footprints`),{currentConflict:g,processInjectionsWithConflictResolution:_,handleConflictResolution:v,handleConflictCancel:y}=di({setInjectionInput:e=>d?.setInjectionInput(e),setConfigInput:e=>d?.setConfigInput(e),generateNow:async(e,t,n)=>{await d?.generateNow(e,t,n)},getCurrentInjections:()=>d?.injectionInput||[],setError:e=>d?.setError(e)});if(!d)return null;let{injectionInput:b}=d;if(b&&Array.isArray(b)&&b.length>0){for(let[e,t]of b.entries())if(oi(t)){let[n,r,i]=t,c=s;n===`footprint`?c=a:n===`outline`&&(c=o),c.push({key:e,type:n,name:r,content:i})}}let x=()=>{let t=d?.injectionInput?.length||0,n={key:t,type:`footprint`,name:`custom_footprint_${t+1}`,content:`module.exports = {
  params: {
    designator: '',
  },
  body: p => \`\`
}`};U(`injection_created`,{injection_type:`footprint`}),e(n),r&&r()},S=()=>{let t=d?.injectionInput?.length||0,n={key:t,type:`outline`,name:`custom_outline_${t+1}`,content:mf};U(`injection_created`,{injection_type:`outline`}),e(n),r&&r()},C=()=>{let t=d?.injectionInput?.length||0,n={key:t,type:`template`,name:`custom_template_${t+1}`,content:`const m = require('makerjs')
const version = require('../../package.json').version

module.exports = {
    convert_outline: (model, layer) => {
        return \`\`;  // Return your converted outlines
    },
    body: params => {
        return \`\`;  // Add your template text here
    }
}`};U(`injection_created`,{injection_type:`template`}),e(n),r&&r()},w=e=>e.name.endsWith(`.js`)||f===`outline`&&e.name.endsWith(`.svg`),T=async e=>{let t=e.target.files;if(!t||t.length===0)return;let n=[];for(let e of t)if(w(e)){let t=await e.text(),r=e.name.replace(/\.(js|svg)$/,``);n.push([f,r,t])}n.length>0&&(U(`injection_uploaded`,{injection_type:f,source:`file`,file_count:n.length}),await _(n,K().configInput)),e.target.value=``},E=async e=>{let t=e.target.files;if(!t||t.length===0)return;let n=[];for(let e of t)if(w(e)){let t=await e.text(),r=e.webkitRelativePath.split(`/`);r.shift();let i=r.join(`/`).replace(/\.(js|svg)$/,``);n.push([f,i,t])}n.length>0&&(U(`injection_uploaded`,{injection_type:f,source:`folder`,file_count:n.length}),await _(n,K().configInput)),e.target.value=``},D=fs(d.setError,`Failed to load the custom libraries`);return Z.jsxs(_m,{"data-testid":i,children:[g&&Z.jsx(im,{injectionName:g.name,injectionType:g.type,onResolve:(e,t)=>{v(e,t).catch(fs(d.setError,`Failed to resolve the library conflict`))},onCancel:y,"data-testid":`conflict-resolution-dialog`}),Z.jsx(mm,{children:`Custom Libraries`}),Z.jsxs(vm,{children:[Z.jsx(ym,{$active:m===`footprints`,onClick:()=>{h(`footprints`),p(`footprint`)},"data-testid":`tab-footprints`,children:`Footprints`}),J(`outlines`)&&Z.jsx(ym,{$active:m===`outlines`,onClick:()=>{h(`outlines`),p(`outline`)},"data-testid":`tab-outlines`,children:`Outlines`}),J(`templates`)&&Z.jsx(ym,{$active:m===`templates`,onClick:()=>{h(`templates`),p(`template`)},"data-testid":`tab-templates`,children:`Templates`})]}),m===`footprints`&&Z.jsxs(Z.Fragment,{children:[a.map(a=>Z.jsx(Tp,{injection:a,setInjectionToEdit:t=>{U(`injection_editor_opened`,{injection_type:t.type}),e(t),r&&r()},deleteInjection:t,previewKey:n.name,"data-testid":i&&`${i}-${a.name}`},a.key)),Z.jsxs(hm,{children:[Z.jsx(Ep,{onClick:x,"data-testid":`add-footprint`,"aria-label":`Add new custom footprint`,title:`Add footprint`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`add`})}),Z.jsx(gm,{onClick:()=>{p(`footprint`),setTimeout(()=>c.current?.click(),0)},"data-testid":`load-footprint-files`,"aria-label":`Load custom footprint files`,title:`Load footprint files`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`upload_file`})}),Z.jsx(gm,{onClick:()=>{p(`footprint`),setTimeout(()=>l.current?.click(),0)},"data-testid":`load-footprint-folder`,"aria-label":`Load custom footprint folder`,title:`Load footprint folder`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`drive_folder_upload`})})]})]}),m===`outlines`&&J(`outlines`)&&Z.jsxs(Z.Fragment,{children:[o.map(a=>Z.jsx(Tp,{injection:a,setInjectionToEdit:t=>{U(`injection_editor_opened`,{injection_type:t.type}),e(t),r&&r()},deleteInjection:t,previewKey:n.name,"data-testid":i&&`${i}-${a.name}`},a.key)),Z.jsxs(hm,{children:[Z.jsx(Ep,{onClick:S,"data-testid":`add-outline`,"aria-label":`Add new custom outline`,title:`Add outline`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`add`})}),Z.jsx(gm,{onClick:()=>{p(`outline`),setTimeout(()=>c.current?.click(),0)},"data-testid":`load-outline-files`,"aria-label":`Load custom outline files`,title:`Load outline files`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`upload_file`})}),Z.jsx(gm,{onClick:()=>{p(`outline`),setTimeout(()=>l.current?.click(),0)},"data-testid":`load-outline-folder`,"aria-label":`Load custom outline folder`,title:`Load outline folder`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`drive_folder_upload`})})]})]}),m===`templates`&&J(`templates`)&&Z.jsxs(Z.Fragment,{children:[s.map(a=>Z.jsx(Tp,{injection:a,setInjectionToEdit:t=>{U(`injection_editor_opened`,{injection_type:pn(t.type)}),e(t),r&&r()},deleteInjection:t,previewKey:n.name,"data-testid":i&&`${i}-${a.name}`},a.key)),Z.jsxs(hm,{children:[Z.jsx(Ep,{onClick:C,"data-testid":`add-template`,"aria-label":`Add new custom template`,title:`Add template`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`add`})}),Z.jsx(gm,{onClick:()=>{p(`template`),setTimeout(()=>c.current?.click(),0)},"data-testid":`load-template-files`,"aria-label":`Load custom template files`,title:`Load template files`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`upload_file`})}),Z.jsx(gm,{onClick:()=>{p(`template`),setTimeout(()=>l.current?.click(),0)},"data-testid":`load-template-folder`,"aria-label":`Load custom template folder`,title:`Load template folder`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`drive_folder_upload`})})]})]}),Z.jsx(`input`,{type:`file`,ref:c,onChange:e=>{T(e).catch(D)},accept:f===`outline`?`.js,.svg`:`.js`,multiple:!0,"aria-label":`Upload custom library files`,style:{display:`none`}}),Z.jsx(`input`,{type:`file`,ref:u,onChange:e=>{E(e).catch(D)},accept:f===`outline`?`.js,.svg`:`.js`,"aria-label":`Upload custom library folder`,style:{display:`none`}})]})},xm=x(),Sm=u.img`
  filter: invert();
  -webkit-user-drag: none;
  -khtml-user-drag: none;
  -moz-user-drag: none;
  -o-user-drag: none;
  user-drag: none;
`,Cm=u(xm.PanZoom)`
  overflow: hidden;
  height: 100%;

  &:focus-visible {
    outline: none;
  }
`,wm=({svg:e,width:t,height:n,"aria-label":r,"data-testid":i})=>Z.jsx(Cm,{enableBoundingBox:!0,minZoom:.8,maxZoom:5,"aria-label":r,"data-testid":i,children:Z.jsx(Sm,{width:t||`100%`,height:n||`100%`,src:`data:image/svg+xml;utf8,${encodeURIComponent(e)}`,alt:`Ergogen SVG Output preview`,draggable:`false`})}),Tm=({content:e,language:t,className:n,height:r,options:i,"aria-label":a,"data-testid":o})=>Z.jsx(`div`,{className:n,"aria-label":a,"data-testid":o,children:Z.jsx(f,{height:r||`80vh`,language:t,value:e,theme:`ergogen-theme`,options:i||{readOnly:!0}})}),Em=`modulepreload`,eh={},th={},nh=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},rh=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e){return`/`+e}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return nh(eh,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?th[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:Em,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete th[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(th[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},ih=A.lazy(()=>rh(()=>import(`./PcbPreview-BKFZGZGQ.js`),__vite__mapDeps([0,1,2]))),ah=A.lazy(()=>rh(()=>import(`./StlPreview-Cxjxbm6A.js`),__vite__mapDeps([3,1,2,4]))),oh=u.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: 100%;
  background-color: ${Q.colors.background};
`,sh=u.img`
  width: 96px;
  height: 96px;
  opacity: 0.12;
  filter: grayscale(100%);
  -webkit-user-drag: none;
  user-drag: none;
`,ch=u.span`
  color: ${Q.colors.textDarkest};
  font-size: ${Q.fontSizes.sm};
  margin-top: 1rem;
  font-family: ${Q.fonts.body};
  user-select: none;
`,lh=()=>Z.jsxs(oh,{children:[Z.jsx(sh,{src:`/ergogen.png`,alt:`Ergogen Logo`,draggable:`false`}),Z.jsx(ch,{children:`Loading preview...`})]}),uh=({previewExtension:e,previewContent:t,previewKey:n,width:r=`100%`,height:i=`100%`,className:a,"data-testid":o,"aria-label":s})=>!t||typeof t==`string`&&t===``||t instanceof ArrayBuffer&&t.byteLength===0||ArrayBuffer.isView(t)&&t.byteLength===0?Z.jsx(oh,{className:a,"data-testid":o,"aria-label":s,children:Z.jsx(sh,{src:`/ergogen.png`,alt:`Ergogen Logo`,draggable:`false`})}):Z.jsx(`div`,{className:a,"data-testid":o,"aria-label":s,children:(e=>{switch(e){case`svg`:return Z.jsx(wm,{svg:t,width:r,height:i,"aria-label":s||`SVG preview for ${n}`,"data-testid":o&&`${o}-svg`});case`yaml`:return Z.jsx(Tm,{language:`yaml`,content:t,"aria-label":s||`YAML preview for ${n}`,"data-testid":o&&`${o}-yaml`});case`txt`:return Z.jsx(Tm,{language:`text`,content:t,"aria-label":s||`Text preview for ${n}`,"data-testid":o&&`${o}-txt`});case`dsn`:case`ses`:return Z.jsx(Tm,{language:`text`,content:t,"aria-label":s||`Text preview for ${n}`});case`jscad`:return Z.jsx(Tm,{language:`javascript`,content:t,"aria-label":s||`JSCAD code preview for ${n}`,"data-testid":o&&`${o}-jscad-text`});case`kicad_pcb`:return Z.jsx(A.Suspense,{fallback:Z.jsx(lh,{}),children:Z.jsx(ih,{pcb:t,"aria-label":s||`PCB preview for ${n}`,"data-testid":o&&`${o}-pcb`})});case`stl`:return Z.jsx(A.Suspense,{fallback:Z.jsx(lh,{}),children:Z.jsx(ah,{stl:t,"aria-label":s||`STL preview for ${n}`,"data-testid":o&&`${o}-stl`})});default:return`No preview available`}})(e)}),dh=({children:e,initialWidth:t=300,minWidth:n=10,maxWidth:r=`100%`,side:i=`left`,style:a,"data-testid":o})=>{let[s,c]=A.useState(t),l=A.useRef(!1),u=A.useRef(0),d=A.useRef(t),f=A.useRef(null),p=e=>{if(typeof e==`string`&&e.includes(`%`)){let t=parseFloat(e)/100;return window.innerWidth*t}return typeof e==`string`&&e.includes(`px`)?parseFloat(e):typeof e==`number`?e:1/0};A.useEffect(()=>{let e=e=>{if(!l.current)return;let t=i===`left`?e.clientX-u.current:u.current-e.clientX,a=d.current+t,o=p(r);c(Math.max(n,Math.min(a,o)))},t=()=>{l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)},a=e=>{if(!l.current)return;e.preventDefault();let t=e.touches[0];if(!t)return;let a=i===`left`?t.clientX-u.current:u.current-t.clientX,o=d.current+a,s=p(r);c(Math.max(n,Math.min(o,s)))},o=()=>{l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)};return window.addEventListener(`mousemove`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`touchmove`,a,{passive:!1}),window.addEventListener(`touchend`,o),window.addEventListener(`touchcancel`,o),()=>{window.removeEventListener(`mousemove`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`touchmove`,a),window.removeEventListener(`touchend`,o),window.removeEventListener(`touchcancel`,o),l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)}},[n,r,i]);let m=e=>{e.preventDefault(),e.stopPropagation();let t=`touches`in e?e.touches[0]:e;t&&(l.current=!0,d.current=s,u.current=t.clientX,document.body.style.cursor=`col-resize`,document.body.style.userSelect=`none`)};return Z.jsxs(fh,{ref:f,$side:i,style:{width:`${s}px`,...a},"data-testid":o,children:[e,Z.jsx(ph,{$side:i,onMouseDown:m,onTouchStart:m,"data-testid":o&&`${o}-resize-handle`})]})},fh=u.div`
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
`,ph=u.div`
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
`,mh=(e,t)=>{if(t===null)return null;if(e===``)return t;if(typeof t!=`object`)return;let[n=``,...r]=e.split(`.`);return Object.prototype.hasOwnProperty.call(t,n)?mh(r.join(`.`),t[n]):void 0},hh=new Map([[`raw`,`raw`],[`canonical`,`canonical`],[`demo.svg`,`demo`],[`points`,`points`],[`units`,`units`]]),gh=[[`outlines.`,`outline`],[`cases.`,`case`],[`pcbs.`,`pcb`]],_h=(e,t,n,r=``)=>{let i=t,a=n,o=null;(e||[`kicad_pcb`,`dsn`,`ses`].includes(a))&&(o=mh(i,e??{}))===void 0&&i!==`demo.svg`&&(i=`demo.svg`,a=`svg`,o=mh(i,e));let s=``;switch(a){case`svg`:case`kicad_pcb`:case`dsn`:case`ses`:s=typeof o==`string`?o:``;break;case`stl`:s=typeof o==`string`||o instanceof ArrayBuffer||ArrayBuffer.isView(o)?o:``;break;case`jscad`:s=typeof o?.jscad==`string`?o.jscad:``;break;case`yaml`:s=O.dump(o);break;case`txt`:s=r;break;default:s=``}return{key:i,extension:a,content:s}};function vh(){if(typeof navigator<`u`){if(`userAgentData`in navigator&&navigator.userAgentData){let e=navigator.userAgentData;if(e.platform&&/mac/i.test(e.platform))return!0}if(/Mac|iPhone|iPad|iPod/i.test(navigator.userAgent))return!0}return!1}var yh=u.input.attrs(e=>({type:`text`,$size:e.$size||`0.5em`}))`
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
`,bh=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`,xh=u.label`
  display: flex;
  flex-direction: column;
  flex: 1;
  cursor: ${e=>e.$disabled?`not-allowed`:`pointer`};
  user-select: none;
  text-align: left;
`,Sh=u.span`
  color: ${Q.colors.text};
  font-size: ${Q.fontSizes.base};
  font-weight: ${Q.fontWeights.semiBold};
`,Ch=u.span`
  color: ${Q.colors.textDarker};
  font-size: ${Q.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,wh=u.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,Th=u.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: ${e=>e.$disabled?`not-allowed`:`pointer`};
  opacity: ${e=>e.$disabled?.5:1};
`,Eh=u.input`
  opacity: 0;
  width: 0;
  height: 0;
`,eg=u.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?Q.colors.accent:Q.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,tg=u.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?`18px`:`2px`};
  width: 16px;
  height: 16px;
  background-color: ${Q.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,ng=({optionId:e,label:t,description:n,setSelected:r,checked:i,disabled:a=!1,"aria-label":o})=>Z.jsxs(bh,{children:[Z.jsxs(xh,{htmlFor:e,$disabled:a,children:[Z.jsx(Sh,{children:t}),n&&Z.jsx(Ch,{children:n})]}),Z.jsx(wh,{children:Z.jsxs(Th,{$disabled:a,htmlFor:e,children:[Z.jsx(Eh,{type:`checkbox`,id:e,checked:i,disabled:a,onChange:e=>r(e.target.checked),"data-testid":`option-${e}`,"aria-label":o}),Z.jsx(eg,{$checked:i}),Z.jsx(tg,{$checked:i})]})})]}),rg=u.button`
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
`,ig=u.h4`
  font-size: ${Q.fontSizes.sm};
  font-weight: ${Q.fontWeights.semiBold};
  color: ${Q.colors.textDarker};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 1.5rem 0.5rem 0.5rem 0.5rem;

  &:first-of-type {
    margin-top: 0.5rem;
  }
`,ag=u.div`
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
`,og=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`,sg=u.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  user-select: none;
  text-align: left;
`,cg=u.span`
  color: ${Q.colors.text};
  font-size: ${Q.fontSizes.base};
  font-weight: ${Q.fontWeights.semiBold};
`,lg=u.span`
  color: ${Q.colors.textDarker};
  font-size: ${Q.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,ug=u(lg)`
  color: ${Q.colors.warningDark};
`,dg=u.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,fg=({isAvailable:e,isInstalled:t,isInstalling:n,onInstall:r})=>{let i,a;return t?(i=Z.jsx(lg,{children:`The application is installed and available offline.`}),a=Z.jsx($,{size:`sm`,disabled:!0,"data-testid":`pwa-installed-button`,children:`Installed`})):e?(i=Z.jsx(lg,{children:`Install the app locally to access it offline without network connectivity.`}),a=n?Z.jsx($,{size:`sm`,disabled:!0,"data-testid":`pwa-installing-button`,children:`Installing...`}):Z.jsx($,{size:`sm`,onClick:r,"data-testid":`pwa-install-button`,children:`Install App`})):(i=Z.jsx(ug,{children:`PWA installation is not supported by your browser or environment.`}),a=Z.jsx($,{size:`sm`,disabled:!0,"data-testid":`pwa-unavailable-button`,children:`Unavailable`})),Z.jsxs(og,{children:[Z.jsxs(sg,{children:[Z.jsx(cg,{children:`Offline App`}),i]}),Z.jsx(dg,{children:a})]})},pg=S(),mg=(e,t,n,r)=>{let i={config:e,...t&&t.length>0?{injections:t}:{},guiVersion:n||`0.23.17`,ergogenVersion:r||vt(`github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935`)},a=JSON.stringify(i);return(0,pg.compressToEncodedURIComponent)(a)},hg=e=>{let t=new URLSearchParams(window.location.search).get(`debug`)!==null;try{let n=(0,pg.decompressFromEncodedURIComponent)(e),r;if(!n)return console.error(`[Share] DECODE_ERROR: Failed to decompress encoded string`),{success:!1,error:`DECODE_ERROR`,message:`The shared configuration link is invalid or corrupted. The encoded data could not be decompressed.`};try{r=JSON.parse(n)}catch(e){return console.error(`[Share] DECODE_ERROR: Failed to parse decompressed JSON`,{parseError:e,decompressedLength:n.length,decompressedPreview:n.substring(0,100)}),{success:!1,error:`DECODE_ERROR`,message:`The shared configuration link is invalid or corrupted. The decompressed data is not valid JSON.`}}if(!r||typeof r!=`object`||!(`config`in r)||typeof r.config!=`string`)return console.error(`[Share] VALIDATION_ERROR: Invalid object structure`,{parsed:r,hasConfig:r&&typeof r==`object`&&`config`in r,configType:r&&typeof r==`object`&&`config`in r?typeof r.config:`N/A`}),{success:!1,error:`VALIDATION_ERROR`,message:`The shared configuration link does not contain a valid configuration. The decoded data is missing required fields or has an invalid structure.`};let i=r;return i.guiVersion&&typeof i.guiVersion==`string`||(i.guiVersion=`0.9.0`),i.ergogenVersion&&typeof i.ergogenVersion==`string`||(i.ergogenVersion=`github:ergogen/ergogen#v4.2.1`),`injections`in i&&i.injections!==void 0&&(!Array.isArray(i.injections)||!i.injections.every(e=>Array.isArray(e)&&e.length===3&&typeof e[0]==`string`&&typeof e[1]==`string`&&typeof e[2]==`string`))?(console.error(`[Share] VALIDATION_ERROR: Invalid injections structure`,{injections:i.injections,isArray:Array.isArray(i.injections)}),{success:!1,error:`VALIDATION_ERROR`,message:`The shared configuration link contains invalid injections data. Injections must be an array of [type, name, content] tuples.`}):(t&&console.log(`[Share] DEBUG: Decoded configuration object`,{configLength:i.config.length,hasInjections:i.injections!==void 0,injectionsCount:i.injections?.length??0,fullObject:i}),{success:!0,config:i})}catch(e){return console.error(`[Share] DECODE_ERROR: Unexpected error during decoding`,{error:e,errorMessage:e instanceof Error?e.message:String(e),errorStack:e instanceof Error?e.stack:void 0}),{success:!1,error:`DECODE_ERROR`,message:`The shared configuration link is invalid or corrupted. An unexpected error occurred while decoding.`}}},gg=e=>{let{config:t,injections:n,canonical:r}=e,i=n;r&&n&&n.length>0&&(i=yg(n,vg(r)));let a=mg(t,i&&i.length>0?i:void 0);return`${window.location.origin+window.location.pathname}#${a}`},_g=()=>{let e=window.location.hash;return!e||e.length<=1?null:hg(e.substring(1))},vg=e=>{let t=new Set,n=new Set,r=new Set;if(!e||typeof e!=`object`)return{footprints:t,templates:n,outlines:r};if(e.pcbs&&typeof e.pcbs==`object`){for(let r of Object.values(e.pcbs))if(r&&typeof r==`object`&&(typeof r.template==`string`&&n.add(r.template),r.footprints&&typeof r.footprints==`object`))for(let e of Object.values(r.footprints))e&&typeof e.what==`string`&&t.add(e.what)}if(e.outlines&&typeof e.outlines==`object`)for(let t of Object.values(e.outlines)){if(!t||typeof t!=`object`)continue;let e=Array.isArray(t)?t:Object.values(t);for(let t of e){let e=t;e&&typeof e.what==`string`&&r.add(e.what)}}return{footprints:t,templates:n,outlines:r}},yg=(e,t)=>!e||e.length===0?[]:e.filter(e=>{let[n,r]=e,i=e=>r!==void 0&&e.has(r);return n===`footprint`?i(t.footprints):n===`template`?i(t.templates):n!==`outline`||i(t.outlines)}),bg=async(e,t,n,r)=>{try{await navigator.clipboard.writeText(e),t(!0),r?.(),n.current&&clearTimeout(n.current),n.current=setTimeout(()=>{t(!1)},2500)}catch(i){console.error(`Failed to copy shareable URI to clipboard:`,i);try{let i=document.createElement(`textarea`);i.value=e,i.style.position=`fixed`,i.style.opacity=`0`,document.body.appendChild(i),i.select();let a=document.execCommand(`copy`);if(document.body.removeChild(i),!a){W(`The browser rejected the copy command`,!1,`share_dialog`,`SHARE_LINK_COPY_FAILED`);return}t(!0),r?.(),n.current&&clearTimeout(n.current),n.current=setTimeout(()=>{t(!1)},2500)}catch(e){W(e instanceof Error?e:String(e),!1,`share_dialog`,`SHARE_LINK_COPY_FAILED`)}}},xg=({config:e,injections:t,onClose:n,"data-testid":r})=>{let i=A.useMemo(()=>t||[],[t]),[a,o]=A.useState(1),[s,c]=A.useState(!0),[l,u]=A.useState(!1),[d,f]=A.useState(null),[p,m]=A.useState(``),[h,g]=A.useState([]),[_,v]=A.useState(!1),[y,b]=A.useState(!1),x=A.useRef(null),S=A.useRef(null);A.useEffect(()=>{if(!s||_||i.length===0||a!==1)return;u(!0),f(null);let t=_s();if(!t){f(`Could not initialize background worker.`),W(`The browser cannot start a worker`,!1,`share_dialog`,`GENERATION_WORKER_FAILED`),u(!1);return}let n=hs(t,`share-analysis-`),r=e=>{if(e.type===`success`){let{footprints:t,templates:n,outlines:r}=vg(e.results?.canonical),a=i.filter(oi).map(([e,i,a])=>{let o;return o=e===`footprint`?t.has(i):e===`template`?n.has(i):e!==`outline`||r.has(i),{type:e,name:i,content:a,checked:o,isEligible:o}}).filter(e=>e.isEligible).map(({type:e,name:t,content:n,checked:r})=>({type:e,name:t,content:n,checked:r}));g(a),v(!0)}else{let t=e.error||`Failed to analyze configuration.`;f(t),W(t,!1,`share_dialog`,e.code)}u(!1),n.dispose()},o=e=>{e instanceof ps&&e.reason===`cancelled`||(f(`Worker encountered an error during analysis.`),W(e instanceof Error?e.message:String(e),!1,`share_dialog`,`GENERATION_WORKER_FAILED`),u(!1),n.dispose())},{response:c}=n.request({type:`generate`,inputConfig:e,injectionInput:i,options:{debug:!0}});return c.then(r,o),n.dispose},[s,_,i,e,a]);let C=A.useRef(0);C.current=s?h.filter(e=>e.checked).length:0;let w=A.useCallback(e=>{U(`share_link_copied`,{has_injections:C.current>0,injections_count:C.current,source:e})},[]);A.useEffect(()=>{a===2&&p&&bg(p,b,S,()=>{w(`auto`)})},[p,a,w]),A.useEffect(()=>{let e=e=>{e.key===`Escape`&&n()};return window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`keydown`,e)}},[n]),A.useEffect(()=>{a===2&&x.current&&(x.current.focus(),x.current.select())},[a]),A.useEffect(()=>{let e=S;return()=>{e.current&&clearTimeout(e.current)}},[]);let T=e=>{g(t=>t.map((t,n)=>n===e?{...t,checked:!t.checked}:t))};return Z.jsx(Sg,{"data-testid":r,onClick:e=>{e.target===e.currentTarget&&n()},children:Z.jsxs(Cg,{"data-testid":r&&`${r}-box`,onClick:e=>e.stopPropagation(),children:[Z.jsx(wg,{onClick:n,"data-testid":r&&`${r}-close`,"aria-label":`Close dialog`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})}),a===1?Z.jsxs(Z.Fragment,{children:[Z.jsx(Tg,{children:`Share Configuration`}),Z.jsx(Eg,{children:`Configure what content should be included when sharing your keyboard design.`}),Z.jsx(e_,{children:Z.jsxs(t_,{htmlFor:`include-libraries-toggle`,children:[Z.jsx(n_,{id:`include-libraries-toggle`,type:`checkbox`,checked:s,onChange:e=>{let t=e.target.checked;c(t),t||(u(!1),f(null))},"aria-label":`Include custom libraries`}),Z.jsx(r_,{$checked:s}),Z.jsx(`span`,{children:`Include custom libraries`})]})}),s&&Z.jsxs(Z.Fragment,{children:[l&&Z.jsxs(i_,{children:[Z.jsx(a_,{}),Z.jsx(`span`,{children:`Analyzing configuration...`})]}),d&&Z.jsx(o_,{children:d}),!l&&!d&&i.length===0&&Z.jsx(s_,{children:`No custom libraries loaded.`}),!l&&!d&&i.length>0&&h.length===0&&Z.jsx(s_,{children:`No custom footprints or libraries are used in this configuration.`}),!l&&!d&&h.length>0&&Z.jsx(c_,{children:h.map((e,t)=>Z.jsxs(l_,{children:[Z.jsx(u_,{id:`injection-${e.name}`,type:`checkbox`,checked:e.checked,onChange:()=>T(t),"aria-label":e.name}),Z.jsx(f_,{$type:e.type,children:e.type}),Z.jsx(d_,{htmlFor:`injection-${e.name}`,children:e.name})]},`${e.type}-${e.name}`))})]}),Z.jsx(h_,{children:Z.jsx(p_,{onClick:()=>{let t=s?h.filter(e=>e.checked):[],n=gg({config:e,injections:t.length>0?t.map(e=>[e.type,e.name,e.content]):void 0});m(n),o(2)},disabled:l,children:`Share`})})]}):Z.jsxs(Z.Fragment,{children:[Z.jsx(Tg,{children:`Shareable Configuration Link`}),Z.jsx(Eg,{children:`Share this link with others to let them view and use your keyboard configuration, including all of your custom footprints.`}),Z.jsxs(m_,{children:[Z.jsx(g_,{ref:x,type:`text`,value:p,readOnly:!0,"data-testid":r&&`${r}-input`,"aria-label":`Share link`}),Z.jsx(h_,{children:Z.jsxs(__,{onClick:()=>{bg(p,b,S,()=>{w(`button`)})},"data-testid":r&&`${r}-copy`,"aria-label":y?`Link copied`:`Copy link`,children:[Z.jsx(`span`,{className:`material-symbols-outlined`,children:y?`check`:`content_copy`}),y?`Link copied`:`Copy link`]})})]})]})]})})},Sg=u.div`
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
`,Cg=u.div`
  background-color: ${Q.colors.backgroundLight};
  border: 1px solid ${Q.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 600px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  position: relative;
`,wg=u.button`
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
`,Tg=u.h2`
  margin: 0 0 1rem 0;
  font-size: ${Q.fontSizes.h3};
  color: ${Q.colors.text};
  padding-right: 3rem;
`,Eg=u.p`
  margin: 0 0 1.5rem 0;
  font-size: ${Q.fontSizes.base};
  color: ${Q.colors.textDark};
  line-height: 1.5;
`,e_=u.div`
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
`,t_=u.label`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  user-select: none;
  font-family: ${Q.fonts.body};
  font-size: ${Q.fontSizes.base};
  color: ${Q.colors.text};
`,n_=u.input`
  opacity: 0;
  width: 0;
  height: 0;
  position: absolute;
`,r_=u.span`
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
`,i_=u.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 1.5rem 0;
  color: ${Q.colors.textDark};
`,a_=u.div`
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
`,o_=u.p`
  color: ${Q.colors.error};
  font-size: ${Q.fontSizes.sm};
  margin: 1rem 0;
  padding: 0.75rem;
  background-color: ${Q.colors.errorDark}22;
  border: 1px solid ${Q.colors.error};
  border-radius: 6px;
`,s_=u.p`
  color: ${Q.colors.textDarker};
  font-size: ${Q.fontSizes.sm};
  margin: 1rem 0;
  font-style: italic;
`,c_=u.div`
  max-height: 200px;
  overflow-y: auto;
  border: 1px solid ${Q.colors.border};
  border-radius: 6px;
  background-color: ${Q.colors.backgroundLighter};
  margin: 1rem 0 1.5rem 0;
  padding: 0.5rem;
`,l_=u.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem;
  border-radius: 4px;
  transition: background-color 0.15s ease;

  &:hover {
    background-color: ${Q.colors.backgroundLight};
  }
`,u_=u.input`
  cursor: pointer;
  width: 16px;
  height: 16px;
  accent-color: ${Q.colors.accent};
`,d_=u.label`
  cursor: pointer;
  flex: 1;
  color: ${Q.colors.text};
  font-size: ${Q.fontSizes.sm};
  user-select: none;
`,f_=u.span`
  font-size: ${Q.fontSizes.xs};
  font-weight: ${Q.fontWeights.bold};
  padding: 2px 6px;
  border-radius: 4px;
  text-transform: uppercase;
  color: ${Q.colors.white};
  background-color: ${e=>{switch(e.$type){case`footprint`:return Q.colors.badgeFootprint;case`outline`:return Q.colors.badgeOutline;case`template`:return Q.colors.badgeTemplate;default:return Q.colors.border}}};
`,p_=u.button`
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
`,m_=u.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: stretch;
`,h_=u.div`
  display: flex;
  justify-content: center;
  width: 100%;

  @media (min-width: 500px) {
    width: auto;
  }
`,g_=u.input`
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
`,__=u.button`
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
`,v_=[{key:`trackWidthMm`,label:`Track width`},{key:`clearanceMm`,label:`Clearance`},{key:`viaDiameterMm`,label:`Via diameter`},{key:`viaDrillMm`,label:`Via drill`},{key:`edgeClearanceMm`,label:`Edge clearance`},{key:`holeClearanceMm`,label:`Hole clearance`},{key:`minNeckWidthMm`,label:`Min neck width`},{key:`minTrackWidthMm`,label:`Min track width`},{key:`minClearanceMm`,label:`Min clearance`},{key:`minViaDiameterMm`,label:`Min via diameter`},{key:`minViaDrillMm`,label:`Min via drill`}],y_=[{key:`maxPasses`,label:`Max passes`,min:1,max:2e3},{key:`timeLimitSeconds`,label:`Time limit (s)`,min:10,max:1800},{key:`seed`,label:`Seed`,min:0,max:0x7fffffff}],b_=e=>{let t=e.toFixed(2);return Number(t)===e?t:String(e)},x_=e=>({...Object.fromEntries(v_.map(({key:t})=>[t,b_(e[t])])),...Object.fromEntries(y_.map(({key:t})=>[t,String(e[t])])),extraRulesJson:e.extraRulesJson}),S_=e=>e.trim()===``?NaN:Number(e),C_=e=>Math.round(e*1e3),w_=e=>{let t={},n={};for(let{key:r,label:i}of v_){let a=S_(e[r]);Number.isFinite(a)&&C_(a)>=1?n[r]=a:t[r]=`${i} must be a number of at least 0.001 mm.`}for(let{key:r,label:i,min:a,max:o}of y_){let s=S_(e[r]);Number.isInteger(s)&&s>=a&&s<=o?n[r]=s:t[r]=`${i} must be a whole number from ${a} to ${o}.`}let{viaDrillMm:r,viaDiameterMm:i,minViaDrillMm:a,minViaDiameterMm:o}=n;r!==void 0&&i!==void 0&&C_(r)>=C_(i)&&(t.viaDrillMm=`The via drill must be smaller than the via diameter.`),a!==void 0&&o!==void 0&&C_(a)>=C_(o)&&(t.minViaDrillMm=`The min via drill must be smaller than the min via diameter.`);let{minNeckWidthMm:s,trackWidthMm:c}=n;s!==void 0&&c!==void 0&&s>c&&(t.minNeckWidthMm=`The min neck width must not be wider than the track width.`);let l=uo(e.extraRulesJson).error;return l!==void 0&&(t.extraRulesJson=l),Object.keys(t).length>0?{errors:t}:{settings:{...n,extraRulesJson:e.extraRulesJson},errors:t}},T_=u.p`
  margin: 0;
  padding: 0.75rem 1rem 0;
  color: ${Q.colors.textDarker};
  font-size: ${Q.fontSizes.sm};
  line-height: 1.4;
`,E_=u.h5`
  margin: 0;
  padding: 0.75rem 1rem 0;
  color: ${Q.colors.text};
  font-size: ${Q.fontSizes.sm};
  font-weight: ${Q.fontWeights.semiBold};
`,e1=u.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
  gap: 0.75rem;
  padding: 0.5rem 1rem 0;
`,t1=u.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
`,n1=u.label`
  color: ${Q.colors.textDark};
  font-size: ${Q.fontSizes.sm};
`,r1=`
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
`,i1=u.input`
  ${r1}
`,a1=u.textarea`
  ${r1}
  min-height: 6rem;
  font-family: ${Q.fonts.code};
  resize: vertical;
`,o1=u.span`
  color: ${Q.colors.error};
  font-size: ${Q.fontSizes.sm};
`,s1=u.details`
  padding: 0.75rem 1rem 0;
  color: ${Q.colors.textDark};
  font-size: ${Q.fontSizes.sm};

  summary {
    cursor: pointer;
    color: ${Q.colors.text};
    font-weight: ${Q.fontWeights.semiBold};
  }

  ${t1} {
    margin-top: 0.5rem;
  }
`,c1=u.div`
  display: flex;
  justify-content: flex-end;
  padding: 0.75rem 1rem;
`,l1=u.button`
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
`,u1=({settings:e,onChange:t,onReset:n})=>{let[r,i]=A.useState(()=>x_(e)),a=A.useId(),{errors:o}=w_(r),s=(e,n)=>{let a={...r,[e]:n};i(a);let o=w_(a);o.settings&&t(o.settings)},c=()=>{i(x_(ro)),n()},l=(e,t,n)=>{let i=`${a}-${e}`,c=`${i}-error`;return Z.jsxs(t1,{children:[Z.jsx(n1,{htmlFor:i,children:t}),Z.jsx(i1,{id:i,type:`number`,inputMode:`decimal`,min:n.min,max:n.max,step:n.step,value:r[e],"aria-invalid":o[e]!==void 0,"aria-describedby":o[e]?c:void 0,onChange:t=>s(e,t.target.value)}),o[e]&&Z.jsx(o1,{id:c,children:o[e]})]},e)},u=`${a}-extraRulesJson`;return Z.jsxs(ag,{children:[Z.jsx(T_,{children:`The rules of the routed tracks and vias. The defaults are the two-layer capabilities of JLCPCB.`}),Z.jsx(E_,{children:`Rules (mm)`}),Z.jsx(e1,{children:v_.map(({key:e,label:t})=>l(e,t,{min:.001,step:.01}))}),Z.jsx(E_,{children:`Router`}),Z.jsx(e1,{children:y_.map(({key:e,label:t,min:n,max:r})=>l(e,t,{min:n,max:r,step:1}))}),Z.jsxs(s1,{children:[Z.jsx(`summary`,{children:`Advanced rules (JSON)`}),Z.jsxs(t1,{children:[Z.jsx(n1,{htmlFor:u,children:`Autorouter rule options laid over the rules above`}),Z.jsx(a1,{id:u,value:r.extraRulesJson,placeholder:`{"allowStackedVias": false}`,spellCheck:!1,"aria-invalid":o.extraRulesJson!==void 0,"aria-describedby":o.extraRulesJson?`${u}-error`:void 0,onChange:e=>s(`extraRulesJson`,e.target.value)}),o.extraRulesJson&&Z.jsx(o1,{id:`${u}-error`,children:o.extraRulesJson})]})]}),Z.jsx(c1,{children:Z.jsx(l1,{type:`button`,onClick:c,children:`Reset to JLCPCB Defaults`})})]})},d1=g(),f1=(e,t)=>{let n=t.replace(/[/\\?%*:|"<>]/g,`_`)||`Untitled`,r=n,i=1;for(;e.has(r);)r=`${n}_${i}`,i++;return e.add(r),r},p1=(e,t)=>{let n=new Map;for(let r of t){let[t=`footprint`,i,a=``]=r;if(i===void 0)continue;let o=`footprints`;t===`outline`?o=`outlines`:t===`template`&&(o=`templates`);let s=e.folder(o);if(s){let e=i.split(`/`),r=e.pop(),c=s,l=o;for(let t of e){let e=`${l}/${t}`,r=n.get(e);r||(r=c.folder(t)||c,n.set(e,r)),c=r,l=e}r&&c.file(`${r}${hf(t,a)}`,a)}}},m1=(e,t,n,r,i)=>{if(n.demo?.svg&&e.file(`demo.svg`,n.demo.svg),n.outlines){let t=null;for(let[i,a]of Object.entries(n.outlines))(r||!i.startsWith(`_`))&&(a.dxf||a.svg)&&(t||=e.folder(`outlines`))&&(a.dxf&&t.file(`${i}.dxf`,a.dxf),a.svg&&t.file(`${i}.svg`,a.svg))}if(n.pcbs&&Object.keys(n.pcbs).length>0){let t=e.folder(`pcbs`);if(t){for(let[e,r]of Object.entries(n.pcbs)){let n=e.endsWith(`.kicad_pcb`)?e:`${e}.kicad_pcb`;t.file(n,r)}if(r){for(let[e,r]of Object.entries(n.pcbDsns??{}))t.file(`${e}.dsn`,r);for(let[e,r]of Object.entries(n.pcbSess??{}))t.file(`${e}.ses`,r)}}}if(n.cases){let t=null;for(let[r,a]of Object.entries(n.cases)){let n=!!a.jscad,o=i&&!!a.stl;(n||o)&&(t||=e.folder(`cases`))&&(a.jscad&&t.file(`${r}.jscad`,a.jscad),o&&a.stl&&t.file(`${r}.stl`,a.stl))}}if(r){let r=e.folder(`debug`);if(r){r.file(`raw.txt`,t);for(let[e,t]of Object.entries(n))[`canonical`,`points`,`units`].includes(e)&&r.file(`${e}.yaml`,JSON.stringify(t,null,2))}}},h1=async(e,t)=>{let n=await e.generateAsync({type:`blob`,compression:`DEFLATE`,compressionOptions:{level:9}}),r=new Date().toISOString().replace(/[:.]/g,`-`).split(`T`)[0];(0,d1.saveAs)(n,`${t}-${r}.zip`)},g1=async(e,t,n,r,i)=>{let a=new _i.default;a.file(`config.yaml`,t);let o=a.folder(`outputs`);o&&m1(o,t,e,r,i),n&&n.length>0&&p1(a,n),await h1(a,`ergogen`)},_1=u.span`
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
`,v1=u.div`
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
`,y1=u.div`
  flex-grow: 1;
`,b1=u(rg)`
  display: none;

  @media (max-width: 475px) {
    display: flex;
  }
`,x1=u.button`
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
`,S1=u.div`
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  width: 100%;
  flex-grow: 1;
`,C1=u.div`
  display: flex;
  gap: 10px;
  align-items: stretch;
  padding: 10px;

  @media (max-width: 639px) {
    display: none;
  }
`,w1=u.div`
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  height: 100%;
  overflow: hidden;
  padding: 0;
`,T1=u(uh)`
  height: 100%;
`,E1=u.div`
  height: 100%;
  overflow-y: auto;
`,e0=A.memo(u(pf)`
  position: relative;
  flex-grow: 1;
  min-height: 0;
`),t0=u.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
`,n0=u.div`
  height: 100%;
  overflow-y: auto;
  padding: 0.5rem;

  @media (min-width: 640px) {
    padding: 1rem;
  }
`,r0=u.p`
  margin: 0;
  padding: 0 1rem 0.75rem;
  color: ${Q.colors.textDarker};
  font-size: ${Q.fontSizes.sm};
  line-height: 1.4;
`,i0=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (min-width: 640px) {
    display: none;
  }
`,a0=u.button`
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
`,o0=u.div`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100%;
  display: flex;
  flex-direction: row;

  @media (max-width: 639px) {
    width: ${e=>e.$fullWidth?`100%`:`auto`};
  }
`,s0=u.div`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100%;
`,c0=u.div`
  display: flex;
  height: 100%;
  min-height: 0;
  width: 100%;
`,l0=({pwaState:e})=>{let[t,n]=A.useState({key:`demo.svg`,extension:`svg`,content:``}),[r,i]=A.useState(!1),a=e=>{n(e),m||to({showDownloads:!1})},[o,s]=A.useState({key:-1,type:``,name:``,content:``}),[c,l]=A.useState(!1),[u,d]=A.useState(window.innerWidth<=639),f=ff(),p=no(e=>e.showSettings),m=no(e=>e.showConfig),g=no(e=>e.showDownloads),[_,v]=X(`debug`),[y,b]=X(`autoGen`),[x,S]=X(`autoGen3D`),[C,w]=X(`kicanvasPreview`),[T,E]=X(`stlPreview`),[D]=X(`autorouting`),[O,k]=X(`autoroutingSettings`),[j,M]=X(`sendUsageMetrics`);A.useEffect(()=>{let e=()=>{d(window.innerWidth<=639)};return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),h(vh()?`meta+enter`:`ctrl+enter`,e=>{(e?.target)?.closest?.(`.monaco-editor`)||f&&(U(`shortcut_used`,{action:`generate`}),f.generateNow(K().realtimeConfigInput,f.injectionInput,{pointsonly:!1,isManual:!0}).catch(fs(f.setError,`Failed to generate`)))},{enableOnFormTags:!0,preventDefault:!0,ignoreEventWhen:e=>!!e.target?.closest?.(`.monaco-editor`)}),A.useEffect(()=>{if(o.key===-1||o.name===``||o.content===``)return;let e=[o.type,o.name,o.content],t=[];Array.isArray(f?.injectionInput)&&(t=[...f.injectionInput]);let n=t.length;if(n===0||n===o.key)t.push(e),s({...o,key:n});else{let n=t[o.key];if(!n||n[0]===o.type&&n[1]===o.name&&n[2]===o.content)return;t=t.map((t,n)=>n===o.key?e:t)}f?.setInjectionInput(t)},[f,o]);let N=ei(),P=_h(f?.results,t.key,t.extension,N),F=A.useRef(null),I=!!f?.results;if(A.useEffect(()=>{if(!I){F.current=null;return}if(!P.key||!P.extension)return;let e=`${P.key}|${P.extension}`;F.current!==e&&(F.current=e,U(`preview_loaded`,{preview_type:P.extension,preview_kind:(e=>hh.get(e)??gh.find(([t])=>e.startsWith(t))?.[1]??`other`)(P.key)}))},[P.key,P.extension,I]),!f)return null;let ee=e=>{let t={...o,name:e.target.value};s(t)},te=e=>{if(!Array.isArray(f?.injectionInput))return;U(`injection_deleted`,{injection_type:pn(e.type)});let t=[...f.injectionInput].filter((t,n)=>n!==e.key);if(f.setInjectionInput(t),o.key===e.key)s({key:-1,type:``,name:``,content:``});else if(o.key>=e.key){let e={...o,key:o.key-1};s(e)}},L=()=>{U(`download_button_clicked`,{download_type:`yaml`,source:`editor`});let e=document.createElement(`a`),t=new Blob([K().realtimeConfigInput],{type:`text/yaml`});e.href=URL.createObjectURL(t),e.download=`config.yaml`,document.body.appendChild(e),e.click(),URL.revokeObjectURL(e.href),document.body.removeChild(e)},ne=()=>{N&&(U(`share_button_clicked`,{has_injections:!!f.injectionInput?.length,injections_count:f.injectionInput?.length||0,source:`subheader`}),i(!0))},re=()=>{f.results&&N&&!f.isGenerating&&!f.isJscadConverting&&(U(`archive_single_downloaded`,{has_injections:!!f.injectionInput?.length,injections_count:f.injectionInput?.length||0,stored_configs_count:K().configs.length,source:`subheader`}),g1(f.results,N,f.injectionInput,_,T).catch(fs(f.setError,`Failed to create the archive`)))},ie=()=>{f.generateNow(N,f.injectionInput,{pointsonly:!1,isManual:!0}).catch(fs(f.setError,`Failed to generate`))};return Z.jsxs(Z.Fragment,{children:[r&&Z.jsx(xg,{config:N,injections:f.injectionInput||[],onClose:()=>i(!1)}),Z.jsxs(w1,{children:[!p&&Z.jsxs(v1,{children:[Z.jsx(rg,{className:m?`active`:``,onClick:()=>to({showConfig:!0}),"aria-label":`Show configuration panel`,"data-testid":`mobile-config-button`,children:`Config`}),Z.jsx(rg,{className:m?``:`active`,onClick:()=>to({showConfig:!1}),"aria-label":`Show outputs panel`,"data-testid":`mobile-outputs-button`,children:`Outputs`}),Z.jsx(y1,{}),m&&Z.jsxs(Z.Fragment,{children:[Z.jsx(x1,{onClick:ie,"aria-label":`Generate configuration`,"data-testid":`mobile-generate-button`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`refresh`})}),Z.jsx(b1,{onClick:ne,disabled:!N,"aria-label":`Share configuration`,"data-testid":`mobile-share-button`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`share`})}),Z.jsx(rg,{onClick:L,"aria-label":`Download configuration`,"data-testid":`mobile-download-button`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`download`})})]}),!m&&Z.jsxs(Z.Fragment,{children:[Z.jsx(b1,{onClick:re,disabled:f.isGenerating||f.isJscadConverting,"aria-label":`Download archive of all generated files`,"data-testid":`mobile-download-outputs-button`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`archive`})}),Z.jsx(rg,{onClick:()=>to({showDownloads:!g}),"aria-label":g?`Hide downloads panel`:`Show downloads panel`,"data-testid":`mobile-downloads-toggle-button`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:g?`expand_content`:`collapse_content`})})]})]}),Z.jsx(c0,{children:p?Z.jsxs(Z.Fragment,{children:[Z.jsx(dh,{initialWidth:Math.max(350,window.innerWidth*.15),minWidth:150,maxWidth:`70%`,side:`left`,"data-testid":`settings-panel`,style:{display:c&&u?`none`:void 0},children:Z.jsxs(n0,{children:[Z.jsxs(t0,{children:[Z.jsx(ig,{children:`General`}),Z.jsxs(ag,{children:[Z.jsx(ng,{optionId:`autogen`,label:`Auto-generate`,description:`Automatically generate new outputs and update previews on changes.`,setSelected:b,checked:y,"aria-label":`Enable auto-generate`}),Z.jsx(ng,{optionId:`autogen3d`,label:`Auto-generate PCB & 3D`,description:`Build 3D models and PCB files during generation (can be slow).`,setSelected:S,checked:x,"aria-label":`Enable auto-generate PCB and 3D (slow)`}),Z.jsx(ng,{optionId:`debug`,label:`Debug`,description:`Include debug files in the outputs.`,setSelected:v,checked:_,"aria-label":`Enable debug mode`})]}),Z.jsx(ig,{children:`Previews (Experimental)`}),Z.jsxs(ag,{children:[Z.jsx(ng,{optionId:`kicanvasPreview`,label:`KiCad Preview`,description:`Render interactive PCB layouts using KiCanvas.`,setSelected:w,checked:C,"aria-label":`Enable KiCad preview (experimental)`}),Z.jsx(ng,{optionId:`stlPreview`,label:`STL Preview`,description:`Render 3D preview of generated cases.`,setSelected:E,checked:T,"aria-label":`Enable STL preview (experimental)`})]}),Z.jsx(ig,{children:`Experimental`}),Z.jsxs(ag,{children:[Z.jsx(ng,{optionId:`autorouting`,label:`Autorouting`,description:`Route the tracks of a KiCad 8 PCB in your browser, on demand, with the Autoroute button of the PCB in Outputs.`,setSelected:f.setAutorouting,checked:D,"aria-label":`Enable autorouting (experimental)`}),D&&!x&&Z.jsx(r0,{children:`With Auto-generate PCB & 3D off, PCBs to route come only from Generate.`})]}),D&&Z.jsx(u1,{settings:O,onChange:k,onReset:()=>k(ro)}),Z.jsx(ig,{children:`Privacy`}),Z.jsx(ag,{children:Z.jsx(ng,{optionId:`sendUsageMetrics`,label:`Send Usage Metrics`,description:`Help improve Ergogen Web UI by sharing usage statistics and telemetry. Your configs are not sent.`,setSelected:M,checked:j,disabled:!1,"aria-label":`Send usage metrics`})}),e&&Z.jsxs(Z.Fragment,{children:[Z.jsx(ig,{children:`Offline`}),Z.jsx(ag,{children:Z.jsx(fg,{isAvailable:e.isAvailable,isInstalled:e.isInstalled,isInstalling:e.isInstalling,onInstall:e.onInstall})})]})]}),Z.jsx(bm,{setInjectionToEdit:s,deleteInjection:te,injectionToEdit:o,onInjectionSelect:()=>l(!0),"data-testid":`injections-container`})]})}),Z.jsx(o0,{$fullWidth:c&&u,children:Z.jsxs(S1,{children:[u&&Z.jsxs(i0,{children:[Z.jsxs(mm,{as:`h4`,style:{marginTop:0},children:[o.type?o.type.charAt(0).toUpperCase()+o.type.slice(1):`Footprint`,` `,`name`]}),Z.jsx(a0,{onClick:()=>{l(!1),s({key:-1,type:``,name:``,content:``})},"aria-label":`Close editor`,"data-testid":`mobile-editor-close`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})})]}),!u&&Z.jsxs(mm,{as:`h4`,children:[o.type?o.type.charAt(0).toUpperCase()+o.type.slice(1):`Footprint`,` `,`name`]}),Z.jsx(yh,{value:o.name,onChange:ee,disabled:o.key===-1,"aria-label":`${o.type?o.type.charAt(0).toUpperCase()+o.type.slice(1):`Footprint`} name`,"data-testid":`footprint-name-input`}),Z.jsxs(mm,{as:`h4`,children:[o.type?o.type.charAt(0).toUpperCase()+o.type.slice(1):`Footprint`,` `,`code`]}),Z.jsx(gf,{injection:o,setInjection:s,options:{readOnly:o.key===-1}})]})})]}):Z.jsxs(Z.Fragment,{children:[m&&Z.jsx(dh,{initialWidth:Math.max(200,window.innerWidth*.33),minWidth:250,maxWidth:`60%`,side:`left`,"data-testid":`config-panel`,children:Z.jsxs(S1,{children:[Z.jsx(e0,{"data-testid":`config-editor`}),Z.jsxs(C1,{children:[Z.jsx(Ep,{onClick:ie,"aria-label":`Generate configuration`,"data-testid":`generate-button`,children:Z.jsxs(`span`,{style:{display:`flex`,alignItems:`center`,width:`100%`,justifyContent:`center`},children:[Z.jsx(`span`,{children:`Generate`}),Z.jsx(_1,{children:Z.jsx(Z.Fragment,{children:Z.jsxs(`span`,{children:[vh()?`⌘`:`Ctrl`,`\xA0⏎`]})})})]})}),Z.jsx(rg,{onClick:L,"aria-label":`Download configuration`,"data-testid":`download-config-button`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`download`})})]})]})}),Z.jsx(o0,{$fullWidth:!m,children:g?Z.jsxs(Z.Fragment,{children:[Z.jsx(s0,{children:Z.jsx(T1,{"data-testid":`${P.key}-file-preview`,previewExtension:P.extension,previewKey:`${P.key}-${f.resultsVersion}`,previewContent:P.content})}),Z.jsx(dh,{initialWidth:Math.max(150,window.innerWidth*.15),minWidth:105,maxWidth:`30%`,side:`right`,"data-testid":`downloads-panel`,children:Z.jsx(E1,{children:Z.jsx(hp,{setPreview:a,previewKey:P.key,"data-testid":`downloads-container`})})})]}):Z.jsx(s0,{children:Z.jsx(T1,{"data-testid":`${P.key}-file-preview`,previewExtension:P.extension,previewKey:`${P.key}-${f.resultsVersion}`,previewContent:P.content})})})]})})]})]})},u0=e=>`meta:
  engine: ${e}
units:
points:
  zones:
    matrix:
outlines:
pcbs:
cases:
`,d0={label:`Empty YAML configuration`,author:`ceoloide`,value:u0(`4.3.0`)},f0=[{label:`Empty configurations`,options:[d0]},{label:`Simple (points only)`,options:[{label:`Absolem`,author:`MrZealot`,value:`meta:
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
`}]}],p0=e=>{let t=O.load(e.value),n=t?.meta?.engine??t?.[`meta.engine`];return n===null?void 0:n},m0=(e,t=pi())=>{let n=p0(e);return n===void 0||typeof n==`string`&&hi(t,n)},h0=(e=pi())=>f0.map(t=>({...t,options:t.options.filter(t=>m0(t,e))})).filter(e=>e.options.length>0),g0=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=e=>{e.target?.result&&typeof e.target.result==`string`?t(e.target.result):n(Error(`Failed to read file as text`))},r.onerror=()=>n(Error(`Failed to read file`)),r.readAsText(e)}),_0=async e=>{let t=e.name.toLowerCase().split(`.`).pop(),n=t===`zip`||t===`ekb`;if(bi(e.size,n),t===`yaml`||t===`yml`||t===`json`)return{config:await g0(e),footprints:[],outlines:[],templates:[]};if(n){let t=await Si(await e.arrayBuffer()),n=t.injections.filter(e=>e.type===`footprint`).map(e=>({name:e.name,content:e.content})),r=t.injections.filter(e=>e.type===`outline`).map(e=>({name:e.name,content:e.content})),i=t.injections.filter(e=>e.type===`template`).map(e=>({name:e.name,content:e.content}));return{config:t.config,footprints:n,outlines:r,templates:i}}throw Error(`Unsupported file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb`)},v0=()=>Z.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`16`,height:`16`,fill:`currentColor`,className:`bi bi-github`,viewBox:`0 0 98 96`,children:Z.jsx(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z`,fill:`currentColor`})}),y0=()=>Z.jsxs(`svg`,{width:`16`,height:`16`,viewBox:`0 0 4.2333332 4.2333335`,version:`1.1`,fill:`currentColor`,children:[Z.jsxs(`defs`,{children:[Z.jsxs(`linearGradient`,{id:`linearGradient6924-6`,children:[Z.jsx(`stop`,{style:{stopColor:`#ffffff`,stopOpacity:0},offset:`0`}),Z.jsx(`stop`,{offset:`0.49517274`,style:{stopColor:`#ffffff`,stopOpacity:.3}}),Z.jsx(`stop`,{style:{stopColor:`#ffffff`,stopOpacity:.3},offset:`1`})]}),Z.jsx(`linearGradient`,{id:`linearGradient6918-3`,x1:`42519.285`,y1:`-7078.7891`,x2:`42575.336`,y2:`-6966.9307`,gradientUnits:`userSpaceOnUse`,href:`#linearGradient6924-6`})]}),Z.jsxs(`g`,{transform:`matrix(0.06551432,0,0,0.06551432,-2.232417,-1.431776)`,children:[Z.jsx(`path`,{id:`path6733-5`,style:{fontVariationSettings:`normal`,opacity:1,vectorEffect:`none`,fill:`url(#linearGradient6918-3)`,fillOpacity:1,stroke:`none`,strokeWidth:3.67846,strokeLinecap:`butt`,strokeLinejoin:`miter`,strokeMiterlimit:2,strokeDashoffset:0,strokeOpacity:1,paintOrder:`stroke markers fill`,stopColor:`#000000`,stopOpacity:1},d:`m 42519.285,-7078.7891 a 0.76086879,0.56791688 0 0 0 -0.738,0.6739 l 33.586,125.8886 a 87.182358,87.182358 0 0 0 39.381,-33.7636 l -71.565,-92.5196 a 0.76086879,0.56791688 0 0 0 -0.664,-0.2793 z`,transform:`matrix(0.37058478,0,0,0.37058478,-15690.065,2662.0533)`}),Z.jsx(`path`,{id:`path360787`,style:{opacity:1,fill:`#ffffff`,fillOpacity:1,strokeWidth:17.0055,paintOrder:`markers fill stroke`,stopColor:`#000000`},d:`m 11249.461,-1883.6961 c -12.74,0 -23.067,10.3275 -23.067,23.0671 0,4.3335 1.22,8.5795 3.522,12.2514 l 19.232,-24.8636 c 0.138,-0.1796 0.486,-0.1796 0.624,0 l 19.233,24.8646 c 2.302,-3.6721 3.523,-7.9185 3.523,-12.2524 0,-12.7396 -10.327,-23.0671 -23.067,-23.0671 z`,transform:`matrix(1.4006354,0,0,1.4006354,-15690.065,2662.0533)`})]})]}),b0=()=>Z.jsx(`svg`,{width:`16`,height:`16`,viewBox:`0 0 212 212`,fill:`none`,stroke:`currentColor`,children:Z.jsxs(`g`,{transform:`translate(6,6)`,children:[Z.jsx(`path`,{d:`M58 168 v-98 a50 50 0 0 1 50-50 h20`,strokeWidth:`25`}),Z.jsx(`path`,{d:`M58 168 v-30 a50 50 0 0 1 50-50 h20`,strokeWidth:`25`}),Z.jsx(`circle`,{cx:`142`,cy:`20`,r:`18`,strokeWidth:`15`}),Z.jsx(`circle`,{cx:`142`,cy:`88`,r:`18`,strokeWidth:`15`}),Z.jsx(`circle`,{cx:`58`,cy:`180`,r:`18`,strokeWidth:`15`})]})}),x0=u.div`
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
`,S0=u.div`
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
`,C0=u.div`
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
`,w0=u.div`
  background-color: ${Q.colors.backgroundLight};
  border: 3px dashed ${Q.colors.accent};
  border-radius: 8px;
  padding: 2rem;
  font-size: ${Q.fontSizes.h3};
  color: ${Q.colors.text};
  text-align: center;
`,T0=u.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;

  @media (max-width: 640px) {
    padding: 1rem 0.5rem;
  }
`,E0=u.h1`
  font-size: ${Q.fontSizes.h1};
  text-align: center;
  margin-bottom: 1rem;
`,ev=u.p`
  font-size: ${Q.fontSizes.lg};
  text-align: center;
  margin-bottom: 3rem;
  color: ${Q.colors.textDark};
`,tv=u.div`
  display: flex;
  gap: 2rem;
  margin-bottom: 3rem;
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: 900px) {
    flex-direction: column;
    gap: 1.5rem;
  }
`,nv=u.div`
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
`,rv=u.div`
  display: flex;
  gap: 0.5rem;
  width: 100%;
  min-width: 0;

  button {
    flex-shrink: 0;
  }
`,iv=u.div`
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
`,av=u.div`
  position: relative;
  display: flex;
  align-items: center;
  flex-shrink: 0;
  user-select: none;
`,ov=u.button`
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
`,sv=u.div`
  width: 1px;
  background-color: ${Q.colors.border};
  margin: 0.75rem 0;
  flex-shrink: 0;
`,cv=u.input`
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
`,lv=u.div`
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
`,uv=u.div`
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
`,dv=u($)`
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

  ${x0} {
    margin-right: 0;
  }
`,fv=u.input`
  display: none;
`,pv=u.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
`,mv=u.div`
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
`,hv=u.img`
  width: 100%;
  height: 150px;
  object-fit: contain;
  padding: 8px;
  box-sizing: border-box;
  background-color: ${Q.colors.backgroundLighter};
`,gv=u.div`
  padding: 1rem;
  font-weight: ${Q.fontWeights.semiBold};
  text-align: center;
`,_v=u.div`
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
`,vv=u.div`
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
`,yv=[{value:`github`,name:`GitHub`,Icon:v0},{value:`codeberg`,name:`Codeberg`,Icon:y0},{value:`forgejo`,name:`Forgejo`,Icon:b0}],bv=e=>e?.focus(),xv=()=>{let e=pi(),t=A.useMemo(()=>h0(e).flatMap(e=>e.options).filter(e=>e.label!==`Empty YAML configuration`),[e]),n=m0(d0,e)?d0.value:u0(e),r=a(),i=ff(),o=q(e=>e.configs),s=q(e=>e.configInput),[c,l]=A.useState(``),[u,d]=A.useState(`github`),[f,p]=A.useState(!1),[m,h]=A.useState(!1),g=f||m,[_,v]=A.useState(!1),y=A.useRef(null),b=A.useRef(null),[x,S]=A.useState(!1),{name:C,Icon:w}=yv.find(({value:e})=>e===u),T=()=>{b.current?.focus(),S(!1)},E=e=>{d(e),T()},D=e=>{(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(e.preventDefault(),S(!0))},O=(e,t)=>{if(e.key===`Tab`){T();return}let{previousElementSibling:n,nextElementSibling:r}=e.currentTarget;switch(e.key){case`ArrowDown`:r?.focus();break;case`ArrowUp`:n?.focus();break;case`Enter`:case` `:E(t);break;case`Escape`:T();break;default:return}e.preventDefault()},k=A.useRef(!0),j=A.useRef(0),M=A.useRef(!1),N=A.useRef(i);N.current=i,A.useEffect(()=>{k.current=!0;let e=e=>{y.current&&!y.current.contains(e.target)&&S(!1)};return document.addEventListener(`mousedown`,e),()=>{k.current=!1,M.current&&(M.current=!1,N.current?.setIsGenerating(!1)),document.removeEventListener(`mousedown`,e)}},[]);let[P,F]=A.useState(!1),I=e=>{l(e),e.includes(`github.com/`)?d(`github`):e.includes(`codeberg.org/`)?d(`codeberg`):(e.startsWith(`http://`)||e.startsWith(`https://`)||e.includes(`/`)&&!e.includes(`github.com/`)&&!e.includes(`codeberg.org/`)&&e.split(`/`)[0]?.includes(`.`))&&d(`forgejo`)},{currentConflict:ee,processInjectionsWithConflictResolution:te,handleConflictResolution:L,handleConflictCancel:ne,clearConflicts:re}=di({setInjectionInput:e=>i?.setInjectionInput(e),setConfigInput:e=>{i?.createNewConfig(e)},generateNow:async(e,t,n)=>{M.current=!1,i&&(e||i.setIsGenerating(!1),await i.generateNow(e,t,n))},getCurrentInjections:()=>i?.injectionInput||[],onConflictPause:()=>{M.current=!1,i?.setIsGenerating(!1)},onComplete:async()=>{v(!0)},setError:e=>i?.setError(e)});A.useEffect(()=>{let e=new URLSearchParams(window.location.search),t=e.has(`github`)||e.has(`codeberg`)||e.has(`forgejo`)||e.has(`gitea`);!ee&&(_||t)&&s&&(r(`/`),v(!1))},[_,ee,s,r]),A.useEffect(()=>{Er()},[]);let ie=async e=>{if(i){j.current+=1,re(),h(!1),p(!1),M.current&&(M.current=!1,i.setIsGenerating(!1));let r=e===n,a=`unknown`;if(r)a=`empty_configuration`;else{let n=t.find(t=>t.value===e);n&&(a=n.label.toLowerCase().replace(/\s+/g,`_`))}U(`example_loaded`,{example_name:a,is_empty:r}),i.createNewConfig(e),await i.generateNow(e,i.injectionInput,{pointsonly:!1}),v(!0)}},R=async e=>{if(i){let t=o.find(t=>t.id===e);t&&(j.current+=1,re(),h(!1),p(!1),M.current&&(M.current=!1,i.setIsGenerating(!1)),i.selectConfig(e),U(`saved_config_loaded`,{stored_configs_count:o.length}),await i.generateNow(t.config,i.injectionInput,{pointsonly:!1}),v(!0))}},z=[...o].sort((e,t)=>new Date(t.updatedAt).getTime()-new Date(e.updatedAt).getTime()).slice(0,4),V=async(e,t,n,r,a=null,o)=>{if(!i)throw Error(`Configuration context not available`);let s=xi(e,t,n);await te(s,r,a,o)},ae=async(e,t)=>{await L(e,t)},oe=()=>{M.current=!1,ne(),p(!1),h(!1),i?.setIsGenerating(!1)},se=()=>{if(!c||!i)return;let{setError:e,setIsGenerating:t}=i,n=++j.current;re(),p(!1),h(!0),t(!0),B(`error`),U(`repo_loaded`,{provider:u});let r=ba(u,c);`error`in r?(M.current=!1,e(r.error),W(r.error,!1,`repository_load`,`REPOSITORY_LOAD_FAILED`),h(!1),t(!1)):(M.current=!0,_a(r.url).then(async t=>{if(k.current&&n===j.current&&i){t.rateLimitWarning&&e(t.rateLimitWarning);try{await V(t.footprints,t.outlines,t.templates||[],t.config)}catch(e){throw Error(`Failed to process footprints: ${e instanceof Error?e.message:`Unknown error`}`)}}}).catch(r=>{k.current&&n===j.current&&(M.current=!1,e(`Failed to load from ${u===`github`?`GitHub`:u===`codeberg`?`Codeberg`:`Forgejo/Gitea`} repository: ${r.message}`),W(r,!1,`repository_load`,`REPOSITORY_LOAD_FAILED`),B(`info`),h(!1),t(!1))}).finally(()=>{k.current&&n===j.current&&h(!1)}))},ce=A.useRef(null),le=()=>{ce.current?.click()},H=async e=>{if(!i)return;let{setError:t,setIsGenerating:n}=i,r=++j.current;re(),h(!1),p(!0),n(!0),M.current=!0,B(`error`),U(`local_file_loaded`,{file_type:dn(e.name),file_size:e.size});try{let t=await _0(e);if(!k.current||r!==j.current)return;await V(t.footprints,t.outlines,t.templates||[],t.config)}catch(e){if(!k.current||r!==j.current)return;M.current=!1,t(`Failed to load local file: ${e instanceof Error?e.message:`Unknown error`}`),W(e instanceof Error?e:String(e),!1,`local_file`,`LOCAL_FILE_LOAD_FAILED`),B(`info`),p(!1),n(!1)}finally{k.current&&r===j.current&&p(!1)}},ue=async e=>{let t=e.target.files?.[0];t&&(e.target.value=``,await H(t))},de=e=>{e.preventDefault(),e.stopPropagation(),g||F(!0)},fe=e=>{e.preventDefault(),e.stopPropagation()},pe=e=>{if(e.preventDefault(),e.stopPropagation(),g)return;let t=e.currentTarget,n=e.relatedTarget;n&&t.contains(n)||F(!1)},me=async e=>{if(e.preventDefault(),e.stopPropagation(),g)return;F(!1);let t=Array.from(e.dataTransfer.files),n=[`.yaml`,`.yml`,`.json`,`.zip`,`.ekb`],r=t.find(e=>{let t=e.name.toLowerCase();return n.some(e=>t.endsWith(e))});if(r)await H(r);else if(t.length>0&&i){let e=`Invalid file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb`;i.setError(e),W(e,!1,`local_file`,`LOCAL_FILE_LOAD_FAILED`)}},he=fs(i?.setError,`Failed to load the configuration`);return Z.jsxs(S0,{$isDragging:P,onDragEnter:de,onDragOver:fe,onDragLeave:pe,onDrop:e=>{me(e).catch(he)},"data-testid":`welcome-page-wrapper`,children:[Z.jsx(C0,{$isVisible:P,children:Z.jsx(w0,{children:`Drop file here to load configuration`})}),ee&&Z.jsx(im,{injectionName:ee.name,injectionType:ee.type,onResolve:(e,t)=>{ae(e,t).catch(he)},onCancel:oe,"data-testid":`conflict-dialog`}),Z.jsxs(T0,{children:[Z.jsx(E0,{children:`Ergogen Web UI`}),Z.jsxs(ev,{children:[`A web-based interface for Ergogen, the ergonomic keyboard generator.`,Z.jsx(`br`,{}),`Start a new design below.`]}),Z.jsxs(tv,{children:[Z.jsxs(nv,{children:[Z.jsx(`h2`,{children:`Start Fresh`}),Z.jsx(`p`,{children:`Begin with a completely blank slate.`}),Z.jsx($,{onClick:()=>{ie(n).catch(he)},"aria-label":`Start with empty configuration`,"data-testid":`empty-config-button`,children:`Empty Configuration`})]}),Z.jsxs(nv,{children:[Z.jsx(`h2`,{children:`From Local File`}),Z.jsx(`p`,{children:`Load a configuration from your computer. Supports *.yaml, *.json, *.zip, and *.ekb files.`}),Z.jsx(fv,{ref:ce,type:`file`,accept:`.yaml,.yml,.json,.zip,.ekb`,onChange:e=>{ue(e).catch(he)},disabled:g,"aria-label":`Select local file to load`,"data-testid":`local-file-input`}),Z.jsx($,{onClick:le,disabled:g,"aria-label":`Select local file to load`,"data-testid":`local-file-button`,children:f?Z.jsxs(Z.Fragment,{children:[Z.jsx(x0,{}),` Loading...`]}):`Choose File`})]}),Z.jsxs(nv,{children:[Z.jsx(`h2`,{children:`From Repo`}),Z.jsx(`p`,{children:`Link to a YAML config file on a Git provider (e.g. GitHub, Codeberg, Forgejo), or simply a repository name like "user/repo".`}),Z.jsx(rv,{children:Z.jsxs(iv,{children:[Z.jsxs(av,{ref:y,children:[Z.jsxs(ov,{ref:b,type:`button`,onClick:()=>S(!x),onKeyDown:D,disabled:g,"aria-label":`Repository provider source: ${C}`,"aria-haspopup":`listbox`,"aria-expanded":x,children:[Z.jsx(w,{}),Z.jsx(`span`,{className:`material-symbols-outlined`,children:`arrow_drop_down`})]}),x&&Z.jsx(lv,{role:`listbox`,"aria-label":`Repository provider source`,children:yv.map(({value:e,name:t,Icon:n})=>Z.jsxs(uv,{ref:e===u?bv:void 0,role:`option`,"aria-selected":e===u,tabIndex:-1,$active:e===u,onClick:()=>E(e),onKeyDown:t=>O(t,e),children:[Z.jsx(n,{}),t]},e))})]}),Z.jsx(sv,{}),Z.jsx(cv,{placeholder:u===`forgejo`?`host/user/repo`:`user/repo`,value:c,onChange:e=>I(e.target.value),onKeyDown:e=>{e.key===`Enter`&&!g&&c.trim()!==``&&(e.preventDefault(),se())},disabled:g,"aria-label":`Repository URL or path`,"data-testid":`repo-input`}),Z.jsx(dv,{onClick:se,disabled:g||!c,"aria-label":`Load configuration from repository`,"data-testid":`repo-load-button`,children:m?Z.jsx(x0,{}):Z.jsx(`span`,{className:`material-symbols-outlined`,style:{display:`block`},children:`cloud_download`})})]})})]})]}),z.length>0&&Z.jsxs(Z.Fragment,{children:[Z.jsx(`h2`,{style:{textAlign:`center`,marginBottom:`2rem`,fontSize:Q.fontSizes.h2},children:`Pick up where you left`}),Z.jsx(pv,{style:{marginBottom:`3rem`},children:z.map(e=>Z.jsxs(mv,{onClick:()=>{R(e.id).catch(he)},"aria-label":`Load ${e.name} configuration`,"data-testid":`saved-config-${e.name.toLowerCase().replace(/\s+/g,`-`)}`,children:[e.previewSvg?Z.jsx(_v,{dangerouslySetInnerHTML:{__html:e.previewSvg}}):Z.jsx(vv,{children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`keyboard_off`})}),Z.jsx(gv,{children:e.name})]},e.id))})]}),t.length>0&&Z.jsxs(Z.Fragment,{children:[Z.jsx(`h2`,{style:{textAlign:`center`,marginBottom:`2rem`,fontSize:Q.fontSizes.h2},children:`Or start from an example`}),Z.jsx(pv,{children:t.map(e=>Z.jsxs(mv,{onClick:()=>{ie(e.value).catch(he)},"aria-label":`Load ${e.label} example`,"data-testid":`example-${e.label.toLowerCase().replace(/\s+/g,`-`)}`,children:[Z.jsx(hv,{src:`/images/previews/${e.label.toLowerCase().replace(/[\s()]/g,`_`)}.svg`,alt:`${e.label} preview`}),Z.jsx(gv,{children:e.label})]},e.label))})]})]})]})},Sv=({versionInfo:e,"data-testid":t})=>{let[n,r]=A.useState(!1),i=A.useRef(null);return A.useEffect(()=>{if(!n)return;let e=()=>{r(!1)};return window.addEventListener(`click`,e),()=>{window.removeEventListener(`click`,e)}},[n]),A.useEffect(()=>()=>{i.current&&clearTimeout(i.current)},[]),Z.jsxs(Cv,{onMouseEnter:()=>{i.current&&clearTimeout(i.current),r(!0)},onMouseLeave:()=>{i.current=setTimeout(()=>{r(!1)},250)},"data-testid":t,children:[Z.jsx(wv,{onClick:e=>{e.stopPropagation(),r(e=>!e)},"data-testid":t&&`${t}-badge`,"aria-label":`Custom Ergogen version indicator`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`science`})}),n&&Z.jsxs(Tv,{onMouseEnter:()=>{i.current&&clearTimeout(i.current)},onMouseLeave:()=>{i.current=setTimeout(()=>{r(!1)},250)},onClick:e=>e.stopPropagation(),"data-testid":t&&`${t}-popover`,children:[Z.jsx(Ev,{children:`Custom Ergogen Version`}),Z.jsx(ey,{children:`This website is running a custom version of Ergogen for development and preview purposes.`}),Z.jsxs(ty,{href:e.url,target:`_blank`,rel:`noopener noreferrer`,"data-testid":t&&`${t}-link`,children:[Z.jsx(`span`,{children:e.label}),Z.jsx(`span`,{className:`material-symbols-outlined open-icon`,children:`open_in_new`})]})]})]})},Cv=u.span`
  position: relative;
  display: inline-flex;
  align-items: center;
  transform: translateY(-5px);
`,wv=u.span`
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
`,Tv=u.div`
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
`,Ev=u.div`
  font-size: 12px;
  font-weight: ${Q.fontWeights.semiBold};
  color: ${Q.colors.white};
`,ey=u.div`
  font-size: 11px;
  color: ${Q.colors.textDark};
  line-height: 1.4;
`,ty=u.a`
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
`,ny=p`
  0%   { box-shadow: 0 0 0 0   ${Q.colors.accent}99; }
  70%  { box-shadow: 0 0 0 6px ${Q.colors.accent}00; }
  100% { box-shadow: 0 0 0 0   ${Q.colors.accent}00; }
`,ry=p`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,iy=u.button`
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
  animation: ${ny} ${e=>e.$isUpdating?`0.6s`:`2s`}
    ease-out infinite;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease;

  .material-symbols-outlined {
    font-size: 14px !important;
    ${e=>e.$isUpdating&&i`
        animation: ${ry} 1s linear infinite;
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
`,ay=({onClick:e,"data-testid":t})=>{let[n,r]=A.useState(!1);return Z.jsxs(iy,{onClick:()=>{r(!0),e()},disabled:n,$isUpdating:n,"aria-label":n?`Updating version...`:`Update available — click to reload and apply`,"data-testid":t??`update-chip`,children:[Z.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:n?`sync`:`update`}),n?`Updating version...`:`Update Available`]})},oy=u.header`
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
`,sy=u.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-direction: row;
  flex-grow: 1;
  min-width: 0;
  width: 100%;
`,cy=u.div`
  display: flex;
  align-items: center;
  gap: 10px;
`,ly=u.div`
  display: flex;
  align-items: center;
  gap: 6px;
`,uy=u.div`
  font-size: ${Q.fontSizes.base};
  font-weight: ${Q.fontWeights.semiBold};
  color: ${Q.colors.white};
  display: flex;
  align-items: center;
  @media (max-width: 639px) {
    display: none;
  }
`,dy=u.button`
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
`,fy=u(dy)`
  flex-shrink: 0;
`,py=u(dy)`
  background-color: ${Q.colors.accent};
  border-color: ${Q.colors.accent};

  &:hover {
    background-color: ${Q.colors.accentDark};
    border-color: ${Q.colors.accentDarker};
  }

  @media (max-width: 375px) {
    display: none;
  }
`,my=u.span`
  @media (max-width: 510px) {
    display: none;
  }
`,hy=u(dy)`
  @media (max-width: 475px) {
    display: none;
  }
`,gy=u(t)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,_y=u.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,vy=({onUpdate:e})=>{let t=ff(),n=no(e=>e.showSettings),r=no(e=>e.showSideNav),i=a(),o=d(),s=q(e=>e.activeConfigId),c=q(lr),l=q(e=>e.isPreview),u=q(e=>e.configInput!==``),f=ei(),{duplicateConfig:p,deleteConfig:m,savePreviewConfig:h}=t||{},[g,_]=A.useState(!1),[v,y]=A.useState(!1),[b,x]=A.useState(``),S=()=>{c&&s&&(x(c),y(!0))},C=e=>{e&&e.stopPropagation(),s&&b.trim()&&!wr(s,b.trim())||y(!1)},w=e=>{e&&e.stopPropagation(),y(!1)},T=e=>{e.key===`Enter`?C():e.key===`Escape`&&y(!1)},E=e=>{e.stopPropagation(),p&&s&&p(s)},D=e=>{e.stopPropagation(),s&&c&&m&&window.confirm(`Are you sure you want to delete "${c}"?`)&&(m(s),i(`/new`))},O=()=>{to({showSettings:!n})},k=()=>{to({showSettings:!1}),t?.selectConfig(null),i(`/new`)},j=()=>{t?.results&&f&&!t?.isGenerating&&!t?.isJscadConverting&&(U(`archive_single_downloaded`,{has_injections:!!t.injectionInput?.length,injections_count:t.injectionInput?.length||0,stored_configs_count:K().configs.length,source:`header`}),g1(t.results,f,t.injectionInput,So(`debug`),So(`stlPreview`)).catch(fs(t.setError,`Failed to create the archive`)))},M=()=>{t&&f&&(U(`share_button_clicked`,{has_injections:!!t.injectionInput?.length,injections_count:t.injectionInput?.length||0,source:`header`}),_(!0))},N=()=>{to({showSideNav:!r})},P=A.useMemo(()=>_t(`github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935`),[]);return Z.jsxs(Z.Fragment,{children:[g&&Z.jsx(xg,{config:f,injections:t?.injectionInput||[],onClose:()=>_(!1),"data-testid":`share-dialog`}),Z.jsxs(oy,{children:[Z.jsxs(sy,{children:[Z.jsx(fy,{onClick:N,"aria-label":r?`Hide navigation panel`:`Show navigation panel`,"data-testid":`side-nav-toggle-button`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`side_navigation`})}),Z.jsxs(ly,{children:[Z.jsx(gy,{to:`/`,"aria-label":`Go to home page`,"data-testid":`logo-button`,children:Z.jsx(_y,{src:`/ergogen.png`,alt:`Ergogen logo`})}),Z.jsxs(uy,{children:[`Ergogen`,P.isCustom&&Z.jsx(Sv,{versionInfo:P,"data-testid":`header-dev-chip`})]})]}),c&&Z.jsxs(Z.Fragment,{children:[Z.jsx(Cy,{children:`/`}),Z.jsxs(yy,{"data-testid":`header-active-config-name`,$isEditing:v,onClick:!v&&!l?S:void 0,children:[l&&Z.jsx(Ey,{"data-testid":`header-shared-icon`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`link`})}),v?Z.jsxs(Z.Fragment,{children:[Z.jsx(Ty,{type:`text`,value:b,onChange:e=>x(e.target.value),onBlur:C,onKeyDown:T,autoFocus:!0,"data-testid":`header-config-name-input`,"aria-label":`Edit configuration name`}),Z.jsxs(by,{className:`header-actions-always-visible`,children:[Z.jsx(xy,{onMouseDown:e=>{e.preventDefault()},onClick:C,"aria-label":`Confirm rename`,"data-testid":`header-confirm-rename-btn`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`check`})}),Z.jsx(xy,{onMouseDown:e=>{e.preventDefault()},onClick:w,"aria-label":`Cancel rename`,"data-testid":`header-cancel-rename-btn`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})})]})]}):l?Z.jsxs(Z.Fragment,{children:[Z.jsx(wy,{"data-testid":`header-config-name-text`,children:c}),Z.jsx(by,{className:`header-actions-always-visible`,children:Z.jsx(xy,{onClick:e=>{e.stopPropagation(),h?.()},"aria-label":`Save preview configuration`,"data-testid":`header-save-preview-btn`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`save`})})})]}):Z.jsxs(Z.Fragment,{children:[Z.jsx(wy,{title:`Click to rename`,"data-testid":`header-config-name-text`,children:c}),Z.jsxs(by,{className:`header-actions-hover`,children:[Z.jsx(xy,{onClick:S,"aria-label":`Rename configuration`,"data-testid":`header-rename-btn`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`edit`})}),Z.jsx(Sy,{onClick:E,"aria-label":`Duplicate configuration`,"data-testid":`header-duplicate-btn`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`content_copy`})}),Z.jsx(Sy,{onClick:D,"aria-label":`Delete configuration`,"data-testid":`header-delete-btn`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`delete`})})]})]})]})]})]}),Z.jsxs(cy,{children:[e&&Z.jsx(ay,{onClick:e,"data-testid":`header-update-chip`}),o.pathname===`/`&&Z.jsxs(Z.Fragment,{children:[Z.jsxs(py,{onClick:k,"aria-label":`Start new configuration`,"data-testid":`new-config-button`,children:[Z.jsx(`span`,{className:`material-symbols-outlined`,children:`add_2`}),Z.jsx(my,{children:`New`})]}),Z.jsx(hy,{onClick:j,disabled:t?.isGenerating||t?.isJscadConverting,"aria-label":`Download archive of all generated files`,"data-testid":`header-download-outputs-button`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`archive`})}),Z.jsx(hy,{onClick:M,disabled:!u,"aria-label":`Share configuration`,"data-testid":`header-share-button`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`share`})})]}),o.pathname!==`/new`&&Z.jsx(dy,{onClick:O,"aria-label":n?`Hide settings panel`:`Show settings panel`,"data-testid":`settings-button`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:n?`keyboard_alt`:`settings`})})]})]})]})},yy=u.div`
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
`,by=u.div`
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
`,xy=u.button`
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
`,Sy=u(xy)`
  @media (max-width: 767px) {
    display: none;
  }
`,Cy=u.span`
  color: ${Q.colors.textDark};
  font-size: ${Q.fontSizes.sm};
  font-weight: ${Q.fontWeights.semiBold};
  user-select: none;
  @media (max-width: 639px) {
    display: none;
  }
`,wy=u.span`
  font-size: ${Q.fontSizes.bodySmall};
  font-weight: ${Q.fontWeights.semiBold};
  color: ${Q.colors.text};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  user-select: none;
`,Ty=u.input`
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
`,Ey=u.div`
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
`,e2=p`
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(400%);
  }
`,t2=u.div`
  position: fixed;
  top: 45px;
  left: 0;
  right: 0;
  width: 100%;
  height: 3px;
  background-color: transparent;
  overflow: hidden;
  z-index: 1000;
`,n2=u.div`
  height: 100%;
  width: 25%;
  background-color: ${Q.colors.accent};
  animation: ${e2} 1.5s ease-in-out infinite;
`,r2=({visible:e,"data-testid":t})=>e?Z.jsx(t2,{role:`progressbar`,"aria-label":`Loading`,"data-testid":t,children:Z.jsx(n2,{})}):null,i2={info:{background:Q.colors.info,text:Q.colors.infoDark},warning:{background:Q.colors.warning,text:Q.colors.warningDark},error:{background:Q.colors.error,text:Q.colors.errorDark},success:{background:Q.colors.success,text:Q.colors.successDark}},a2=u.span.attrs({className:`material-symbols-outlined`})`
  font-size: ${Q.fontSizes.iconLarge};
  margin-right: 1rem;
`,o2=u.div`
  display: flex;
  align-items: center;
  min-width: 0;
`,s2=u.p`
  margin: 0;
  overflow-wrap: anywhere;

  /* A long message scrolls inside its banner, so the close button of every
     banner stays in view on a phone. */
  @media (max-width: 639px) {
    max-height: 8rem;
    overflow-y: auto;
  }
`,c2=u(s2)`
  white-space: pre-line;
`,l2=u.div`
  flex-shrink: 0;
  padding: 1rem 1.5rem;
  border-radius: 4px;
  display: flex;
  align-items: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  color: ${({$type:e})=>i2[e].text};
  background-color: ${({$type:e})=>i2[e].background};
  border: 1px solid ${({$type:e})=>i2[e].text};

  .material-symbols-outlined {
    color: ${({$type:e})=>i2[e].text};
  }
`,u2=u.div`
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
`,d2=u.button`
  background: none;
  border: none;
  color: inherit;
  font-size: ${Q.fontSizes.h3};
  cursor: pointer;
  padding: 0;
  line-height: 1;
  margin-left: auto;
  padding-left: 1rem;
`,f2=[{source:`info`,icon:`info`,closeLabel:`Close info message`,testId:`info-banner`,closeTestId:`close-info-banner`},{source:`deprecationWarning`,icon:`warning`,closeLabel:`Close warning message`,testId:`warning-banner`,closeTestId:`close-warning-banner`},{source:`skippedWarning`,icon:`warning`,closeLabel:`Close feature warning message`,testId:`skipped-injections-banner`,closeTestId:`close-skipped-banner`},{source:`routingWarning`,icon:`warning`,closeLabel:`Close autorouting message`,role:`status`,Text:c2},{source:`error`,icon:`error`,closeLabel:`Close error message`,testId:`error-banner`,closeTestId:`close-error-banner`}],p2=()=>{let e=wa();return Z.jsx(u2,{"data-testid":`banners-container`,children:f2.map(({source:t,icon:n,closeLabel:r,testId:i,closeTestId:a,role:o,Text:s=s2})=>{let c=e.find(e=>e.source===t);return c?Z.jsxs(l2,{$type:c.severity,role:o,"data-testid":i,children:[Z.jsxs(o2,{children:[Z.jsx(a2,{children:n}),Z.jsx(s,{children:te(e,t)})]}),Z.jsx(d2,{type:`button`,onClick:()=>B(t),"aria-label":r,"data-testid":a,children:`×`})]},t):null})})},m2=()=>Z.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`16`,height:`16`,fill:`currentColor`,className:`bi bi-discord`,viewBox:`0 0 16 16`,children:Z.jsx(`path`,{d:`M13.545 2.907a13.2 13.2 0 0 0-3.257-1.011.05.05 0 0 0-.052.025c-.141.25-.297.577-.406.833a12.2 12.2 0 0 0-3.658 0 8 8 0 0 0-.412-.833.05.05 0 0 0-.052-.025c-1.125.194-2.22.534-3.257 1.011a.04.04 0 0 0-.021.018C.356 6.024-.213 9.047.066 12.032q.003.022.021.037a13.3 13.3 0 0 0 3.995 2.02.05.05 0 0 0 .056-.019q.463-.63.818-1.329a.05.05 0 0 0-.01-.059l-.018-.011a9 9 0 0 1-1.248-.595.05.05 0 0 1-.02-.066l.015-.019q.127-.095.248-.195a.05.05 0 0 1 .051-.007c2.619 1.196 5.454 1.196 8.041 0a.05.05 0 0 1 .053.007q.121.1.248.195a.05.05 0 0 1-.004.085 8 8 0 0 1-1.249.594.05.05 0 0 0-.03.03.05.05 0 0 0 .003.041c.24.465.515.909.817 1.329a.05.05 0 0 0 .056.019 13.2 13.2 0 0 0 4.001-2.02.05.05 0 0 0 .021-.037c.334-3.451-.559-6.449-2.366-9.106a.03.03 0 0 0-.02-.019m-8.198 7.307c-.789 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.45.73 1.438 1.613 0 .888-.637 1.612-1.438 1.612m5.316 0c-.788 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.451.73 1.438 1.613 0 .888-.631 1.612-1.438 1.612`})}),h2=({label:e,version:t,url:n,isCustom:r=!1,"data-testid":i,devBadgeTestId:a})=>Z.jsxs(g2,{onClick:()=>{window.open(n,`_blank`,`noopener,noreferrer`)},$hasDevBadge:r,"aria-label":`View ${e===`Ergogen`?`Ergogen`:`Ergogen ${e}`} ${t} on GitHub`,"data-testid":i,children:[Z.jsx(v0,{}),Z.jsxs(_2,{children:[Z.jsx(v2,{children:e}),Z.jsx(y2,{$isCustom:r,children:t})]}),r&&Z.jsx(b2,{"data-testid":a,children:Z.jsx(x2,{children:`DEV`})})]}),g2=u.button`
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
`,_2=u.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  line-height: 1.1;
  min-width: 0;
`,v2=u.span`
  font-size: 10px;
  font-weight: ${Q.fontWeights.bold};
  color: ${Q.colors.white};
  white-space: nowrap;
`,y2=u.span`
  font-size: 8px;
  color: ${e=>e.$isCustom?Q.colors.accent:Q.colors.textDark};
  white-space: nowrap;
`,b2=u.div`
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
`,x2=u.span`
  font-size: 8px;
  font-weight: ${Q.fontWeights.bold};
  color: ${Q.colors.accent};
  transform: rotate(-90deg);
  white-space: nowrap;
  line-height: 1;
`,S2=({isOpen:e,onClose:t,"data-testid":n})=>{let r=A.useRef(e),[i,o]=A.useState(e),[s,c]=A.useState(360),l=A.useRef(!1),u=A.useRef(0),d=A.useRef(360),f=ff(),p=a(),m=q(e=>e.configs),h=q(e=>e.activeConfigId),g=q(e=>e.isPreview),{selectConfig:_,duplicateConfig:v,deleteConfig:y}=f||{},[b,x]=A.useState(``),[S,C]=A.useState(null),[w,T]=A.useState(``),E=A.useMemo(()=>{let e=m;if(b.trim()){let t=b.toLowerCase().split(/\s+/).filter(Boolean);t.length>0&&(e=m.filter(e=>{let n=e.name.toLowerCase();return t.some(e=>n.includes(e))}))}return[...e].sort((e,t)=>{let n=e.updatedAt?new Date(e.updatedAt).getTime():0,r=t.updatedAt?new Date(t.updatedAt).getTime():0;if(n!==r)return r-n;let i=e.createdAt?new Date(e.createdAt).getTime():0,a=t.createdAt?new Date(t.createdAt).getTime():0;return i===a?e.name.localeCompare(t.name):a-i})},[m,b]),D=()=>{_&&_(null),p(`/new`),t()},O=()=>{U(`bulk_download_dialog_opened`,{stored_configs_count:m.length}),to({isBulkDownloadOpen:!0}),t()},k=e=>{_&&(_(e),p(`/`),t())},j=(e,t)=>{C(e),T(t)},M=e=>{(!w.trim()||wr(e,w.trim()))&&C(null)},N=e=>{v&&v(e)},P=(e,n)=>{if(window.confirm(`Are you sure you want to delete "${n}"?`)&&y){y(e);let n=h===e,r=m.length<=1;!g&&(n||r)&&(p(`/new`),t())}};A.useEffect(()=>{let t=r.current;e&&!t?o(!0):!e&&t&&o(!1),e||(C(null),l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)),r.current=e},[e]),A.useEffect(()=>{if(!b.trim())return;let e=setTimeout(()=>{U(`search_performed`,{query_length:b.trim().length})},1e3);return()=>clearTimeout(e)},[b]),A.useEffect(()=>{let e=e=>{if(!l.current)return;let t=e.clientX-u.current,n=d.current+t,r=Math.min(600,window.innerWidth*.9);c(Math.max(360,Math.min(n,r)))},t=()=>{l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)},n=e=>{if(!l.current)return;e.preventDefault();let t=e.touches[0];if(!t)return;let n=t.clientX-u.current,r=d.current+n,i=Math.min(600,window.innerWidth*.9);c(Math.max(360,Math.min(r,i)))},r=()=>{l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)};return window.addEventListener(`mousemove`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`touchmove`,n,{passive:!1}),window.addEventListener(`touchend`,r),window.addEventListener(`touchcancel`,r),()=>{window.removeEventListener(`mousemove`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`touchmove`,n),window.removeEventListener(`touchend`,r),window.removeEventListener(`touchcancel`,r),l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)}},[]);let F=e=>{e.preventDefault(),e.stopPropagation();let t=`touches`in e?e.touches[0]:e;t&&(l.current=!0,d.current=s,u.current=t.clientX,document.body.style.cursor=`col-resize`,document.body.style.userSelect=`none`)};A.useEffect(()=>{if(!e)return;let n=e=>{e.key===`Escape`&&t()};return window.addEventListener(`keydown`,n),()=>{window.removeEventListener(`keydown`,n)}},[e,t]);let I=A.useMemo(()=>_t(`github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935`),[]);return A.useEffect(()=>(e?document.body.style.overflow=`hidden`:document.body.style.overflow=``,()=>{document.body.style.overflow=``}),[e]),Z.jsxs(Z.Fragment,{children:[Z.jsx(C2,{"data-testid":n,onClick:t,$isOpen:e,$isOpening:i}),Z.jsxs(w2,{"data-testid":n&&`${n}-panel`,$isOpen:e,$isOpening:i,$width:s,onClick:e=>e.stopPropagation(),children:[Z.jsx(T4,{onMouseDown:F,onTouchStart:F,"data-testid":n&&`${n}-resize-handle`}),Z.jsxs(T2,{children:[Z.jsxs(E2,{children:[Z.jsx(e4,{to:`/`,onClick:t,"aria-label":`Go to home page`,"data-testid":`side-nav-logo-button`,children:Z.jsx(t4,{src:`/ergogen.png`,alt:`Ergogen logo`})}),Z.jsxs(n4,{onClick:t,children:[`Ergogen`,I.isCustom&&Z.jsx(Sv,{versionInfo:I,"data-testid":`sidebar-dev-chip`})]})]}),Z.jsx(r4,{onClick:t,"data-testid":n&&`${n}-close`,"aria-label":`Close navigation panel`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})})]}),Z.jsxs(i4,{children:[Z.jsxs(a4,{children:[Z.jsxs(o4,{onClick:D,"aria-label":`New`,"data-testid":`side-nav-new-config-button`,children:[Z.jsx(`span`,{className:`material-symbols-outlined`,children:`add`}),Z.jsx(`span`,{children:`New`})]}),m.length>0&&Z.jsxs(s4,{onClick:O,"aria-label":`Download All`,"data-testid":`side-nav-download-all-button`,children:[Z.jsx(`span`,{className:`material-symbols-outlined`,children:`download`}),Z.jsx(`span`,{children:`Download All`})]})]}),Z.jsxs(c4,{children:[Z.jsx(`span`,{className:`material-symbols-outlined search-icon`,children:`search`}),Z.jsx(l4,{type:`text`,placeholder:`Search configurations...`,value:b,onChange:e=>x(e.target.value),"aria-label":`Search configurations`}),b&&Z.jsx(u4,{onClick:()=>x(``),children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})})]}),Z.jsxs(d4,{children:[Z.jsx(`span`,{children:`Saved Configurations`}),Z.jsx(f4,{children:E.length})]}),Z.jsxs(p4,{children:[E.map(e=>{let t=!g&&e.id===h,n=S===e.id;return Z.jsx(m4,{$isActive:t,"data-testid":`config-item-${e.id}`,children:n?Z.jsxs(v4,{onSubmit:t=>{t.preventDefault(),M(e.id)},children:[Z.jsx(y4,{type:`text`,value:w,onChange:e=>T(e.target.value),autoFocus:!0,"aria-label":`Rename input`}),Z.jsx(b4,{type:`submit`,"aria-label":`Save name`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`check`})}),Z.jsx(b4,{type:`button`,onClick:()=>C(null),"aria-label":`Cancel rename`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})})]}):Z.jsxs(Z.Fragment,{children:[Z.jsxs(h4,{onClick:()=>k(e.id),$isActive:t,title:e.name,children:[Z.jsx(`span`,{className:`material-symbols-outlined`,children:`description`}),Z.jsx(`span`,{className:`config-title-text`,children:e.name})]}),Z.jsxs(g4,{$isActive:t,children:[Z.jsx(_4,{onClick:()=>j(e.id,e.name),"aria-label":`Rename configuration ${e.name}`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`edit`})}),Z.jsx(_4,{onClick:()=>N(e.id),"aria-label":`Duplicate configuration ${e.name}`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`content_copy`})}),Z.jsx(_4,{onClick:()=>P(e.id,e.name),"aria-label":`Delete configuration ${e.name}`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`delete`})})]})]})},e.id)}),E.length===0&&Z.jsx(x4,{children:`No configurations found`})]})]}),Z.jsx(S4,{children:Z.jsxs(C4,{children:[Z.jsxs(w4,{onClick:()=>{window.open(`https://docs.ergogen.xyz/`,`_blank`,`noopener,noreferrer`)},"aria-label":`Open documentation`,"data-testid":`side-nav-docs-button`,children:[Z.jsx(`span`,{className:`material-symbols-outlined`,children:`description`}),Z.jsx(`span`,{children:`Docs`})]}),Z.jsx(w4,{onClick:()=>{window.open(`https://discord.ergogen.xyz`,`_blank`,`noopener,noreferrer`)},"aria-label":`Join the Discord community`,"data-testid":`side-nav-discord-button`,children:Z.jsx(m2,{})}),Z.jsx(h2,{label:`Web UI`,version:gt,url:`https://github.com/ceoloide/ergogen-gui`,"data-testid":`side-nav-gui-version-button`}),Z.jsx(h2,{label:`Ergogen`,version:I.displayText,url:I.url,isCustom:I.isCustom,"data-testid":`side-nav-ergogen-version-button`,devBadgeTestId:`side-nav-ergogen-dev-badge`})]})})]})]})},C2=u.div`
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
`,w2=u.div`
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
`,T2=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1rem;
  height: 3em;
  flex-shrink: 0;
  position: relative;
  z-index: 10;
`,E2=u.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1;
  min-width: 0;
`,e4=u(t)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,t4=u.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,n4=u.div`
  font-size: ${Q.fontSizes.base};
  font-weight: ${Q.fontWeights.semiBold};
  color: ${Q.colors.white};
  cursor: pointer;
  display: flex;
  align-items: center;
`,r4=u.button`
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
`,i4=u.div`
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
`,a4=u.div`
  display: flex;
  gap: 10px;
  margin-bottom: 1rem;
  flex-shrink: 0;
`,o4=u.button`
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
`,s4=u.button`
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
`,c4=u.div`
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
`,l4=u.input`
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
`,u4=u.button`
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
`,d4=u.div`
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
`,f4=u.span`
  background-color: ${Q.colors.border};
  color: ${Q.colors.white};
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 10px;
  font-weight: ${Q.fontWeights.semiBold};
`,p4=u.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow-y: auto;
  flex: 1;
`,m4=u.div`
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
`,h4=u.button`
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
`,g4=u.div.attrs({className:`item-actions-hover`})`
  display: flex;
  gap: 4px;
  opacity: ${e=>+!!e.$isActive};
  transition: opacity 0.15s ease-in-out;

  @media (max-width: 1023px) {
    opacity: 1;
  }
`,_4=u.button`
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
`,v4=u.form`
  display: flex;
  align-items: center;
  gap: 4px;
  width: 100%;
  height: 100%;
`,y4=u.input`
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
`,b4=u.button`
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
`,x4=u.div`
  text-align: center;
  color: ${Q.colors.textDark};
  font-size: ${Q.fontSizes.bodySmall};
  margin-top: 2rem;
  font-style: italic;
`,S4=u.div`
  padding: 8px 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
`,C4=u.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  width: 100%;
`,w4=u.button`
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
`,T4=u.div`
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
`,E4=3e4,e3=e=>{try{let t=JSON.parse(e);if(t&&typeof t==`object`)return t}catch{try{let t=O.load(e);if(t&&typeof t==`object`)return t}catch{return e}}return e},t3=async(e,t,n)=>{n.addEventListener(`abort`,e.dispose,{once:!0});try{return await e.request(t,{timeoutMs:E4}).response}finally{n.removeEventListener(`abort`,e.dispose),e.dispose()}},n3=async(e,t,n,r,i)=>{if(r())throw Error(`Aborted`);let a=_s(),o;if(!a)throw new dt(`GENERATION_WORKER_FAILED`,{cause:`Failed to create Ergogen worker`});try{o=await t3(hs(a,`export-compile-`),{type:`generate`,inputConfig:e3(e),injectionInput:t,options:{debug:n}},i)}catch(e){throw e instanceof ps?e.reason===`cancelled`?Error(`Aborted`):e.reason===`timeout`?new dt(`GENERATION_WORKER_TIMEOUT`,{cause:`Compilation timed out`}):new dt(`GENERATION_WORKER_FAILED`,{cause:e.message}):e}if(o.type===`error`)throw new dt(o.code,{cause:o.error});return o.results},r3=(e,t)=>W(t,!1,`bulk_download`,e),i3=async(e,t,n)=>{if(t()||!e.cases||Object.keys(e.cases).length===0)return e;let r=vs();if(!r)return r3(`STL_WORKER_FAILED`,`Failed to create JSCAD worker`),e;try{let t=await t3(gs(r),{type:`batch_jscad_to_stl`,results:e},n);if(t.type===`success`)return t.results??e;r3(`STL_CONVERSION_FAILED`,t.error??`Conversion failed`)}catch(e){if(!(e instanceof ps))throw e;e.reason===`timeout`?r3(`STL_CONVERSION_FAILED`,`Conversion timed out`):e.reason===`crashed`&&r3(`STL_WORKER_FAILED`,e.message)}return e},a3=async(e,t,n,r,i)=>{let a=fo(n),o={...t},s=[];for(let[t,n]of Object.entries(e)){if(i())break;let c=Object.values(o).find(e=>e.sourceName===t);if(c&&pl(c,e,a)===`fresh`||!ol(t,o,n))continue;let l=cl(t,Object.keys(e),o,{});try{let e=await r(n);if(e.pcb===n)continue;o[l]={sourceName:t,routedName:l,pcb:e.pcb,dsn:e.dsn,ses:e.ses,sourcePcb:n,settingsKey:a,status:e.status,unrouted:e.unrouted,stoppedBy:e.stoppedBy,durationMs:e.durationMs}}catch(e){if(i())break;if(e instanceof ou&&e.reason===`no_nets`)continue;let t=e instanceof Error?e.message:String(e);W(t,!1,`bulk_download`,su(e)),s.push({routedName:l,message:t})}}return{entries:o,failures:s}},o3=async(e,t,n,r,i,a,o,s={})=>{let c=new _i.default,l=new Set,u=()=>o()||s.signal?.aborted===!0;if(i){for(let[t,n]of e.entries()){if(u())return;a(t,e.length,n.name);let r=f1(l,n.name);c.file(`${r}.yaml`,n.config)}if(t&&t.length>0){if(u())return;p1(c,t)}return u()?void 0:(a(e.length,e.length,`Creating ZIP...`),await h1(c,`ergogen-config-all`),{succeededCount:e.length,failedCount:0})}let d=ls(t),f=e.map(e=>({configRecord:e,folderName:f1(l,e.name)})),p=new AbortController,m=()=>p.abort();s.signal?.addEventListener(`abort`,m,{once:!0});let h=lo(s.settings),g,_=Promise.resolve(),v=e=>{let t=_.then(()=>{if(u())throw Error(`Aborted`);return(g??=fu()).routePcb(e,{settings:h,signal:p.signal})});return _=t.catch(()=>void 0),t},y=new Set,b=0,x=0,S=0,C=Math.min(4,navigator.hardwareConcurrency||2),w=async({configRecord:i,folderName:o})=>{if(u())return;y.add(i.name),a(b,e.length,Array.from(y).join(`, `));let l=c.folder(o);if(!l)y.delete(i.name),b++,a(b,e.length,Array.from(y).join(`, `));else try{let e=await n3(i.config,d,n,u,p.signal),a=e;if(r&&e.cases&&Object.keys(e.cases).length>0&&(a=await i3(e,u,p.signal)),u())return;let o=i.id!==void 0&&s.existingRoutedByConfigId?.[i.id]||{},{entries:c,failures:f}=s.autorouteUnrouted?await a3(a.pcbs??{},o,h,v,u):{entries:o,failures:[]};if(u())return;l.file(`config.yaml`,i.config);let m=l.folder(`outputs`);if(m){m1(m,i.config,ll(a,c).results??a,n,r);for(let{routedName:e,message:t}of f)m.folder(`pcbs`)?.file(`${e}.error.txt`,`Autorouting failed: ${t}`)}t&&t.length>0&&p1(l,t),x++}catch(e){if(u())return;S++;let t=ft(e);W(`Failed to compile config ${i.name}: ${t}`,!1,`bulk_download`,e instanceof dt?e.code:void 0),l.file(`config.yaml`,i.config),l.file(`error.txt`,`Compilation failed: ${t}`)}finally{y.delete(i.name),b++,u()||a(b,e.length,Array.from(y).join(`, `))}};try{let t=[...f],n=[],r=async()=>{if(u()||t.length===0)return;let e=t.shift();await w(e),await r()};for(let e=0;e<Math.min(C,t.length);e++)n.push(r());return await Promise.all(n),u()?void 0:(a(e.length,e.length,`Creating ZIP...`),await h1(c,`ergogen-export-all`),{succeededCount:x,failedCount:S})}finally{m(),s.signal?.removeEventListener(`abort`,m)}},s3=({isOpen:e,configs:t,injections:n,debug:r=!1,stlPreview:i,onClose:a,autorouting:o=!1,isPreview:s=!1,activeConfigId:c,routedPcbs:l,autoroutingSettings:u,"data-testid":d})=>{let[f,p]=A.useState(new Set),[m,h]=A.useState(!0),[g,_]=A.useState(!1),[v,y]=A.useState(!1),[b,x]=A.useState(0),[S,C]=A.useState(``),w=A.useRef(!1),T=A.useRef(null),E=A.useRef(t);if(E.current=t,A.useEffect(()=>(e&&(p(new Set(E.current.map(e=>e.id))),y(!1),x(0),C(``),w.current=!1),()=>{w.current=!0,T.current?.abort()}),[e]),!e)return null;let D=e=>{p(e?new Set(t.map(e=>e.id)):new Set)},O=(e,t)=>{let n=new Set(f);t?n.add(e):n.delete(e),p(n)},k=async()=>{if(f.size===0)return;y(!0),x(0),C(``),w.current=!1;let e=new AbortController;T.current=e;let d=t.filter(e=>f.has(e.id));U(`bulk_download_started`,{selected_configs_count:f.size,only_configs:m});try{let t=o&&!m&&!s?await nu(d.map(({id:e})=>e)):void 0;if(e.signal.aborted)return;t&&c&&f.has(c)&&l&&(t[c]={...t[c],...l});let a=await o3(d,n,r,i,m,(t,n,r)=>{e.signal.aborted||(x(t),C(r))},()=>w.current,{existingRoutedByConfigId:t,autorouteUnrouted:o&&g,settings:u,signal:e.signal});e.signal.aborted||(a&&a.succeededCount===0&&a.failedCount>0?U(`bulk_download_failed`,{selected_configs_count:f.size,failed_configs_count:a.failedCount,only_configs:m,failure_reason:`all_configs_failed`}):a&&a.failedCount>0?U(`bulk_download_partial`,{selected_configs_count:f.size,failed_configs_count:a.failedCount,only_configs:m}):U(`bulk_download_completed`,{selected_configs_count:f.size,only_configs:m}))}catch(t){e.signal.aborted||(W(t instanceof Error?t:String(t),!1,`bulk_download`,`BULK_DOWNLOAD_FAILED`),U(`bulk_download_failed`,{selected_configs_count:f.size,only_configs:m,failure_reason:`export_threw`,...t instanceof dt?{error_code:t.code}:{}}))}finally{e.signal.aborted||a()}},j=()=>{v&&!w.current&&U(`bulk_download_cancelled`,{selected_configs_count:f.size,completed_configs_count:b,only_configs:m}),w.current=!0,T.current?.abort(),a()},M=f.size>0?b/f.size*100:0;return Z.jsx(c3,{"data-testid":d,children:Z.jsxs(l3,{"data-testid":d&&`${d}-box`,children:[Z.jsx(u3,{children:`Download Configurations`}),v?Z.jsxs(Z.Fragment,{children:[Z.jsxs(e6,{children:[Z.jsx(t6,{children:Z.jsx(n6,{style:{width:`${M}%`}})}),Z.jsxs(r6,{children:[Z.jsx(i6,{children:S?S.includes(`, `)?Z.jsxs(`div`,{children:[`Generating:`,Z.jsx(o6,{children:S.split(`, `).map(e=>Z.jsx(`li`,{children:e},e))})]}):Z.jsxs(a6,{children:[`Generating `,S]}):Z.jsx(a6,{children:`Preparing...`})}),Z.jsxs(s6,{children:[b,` / `,f.size]})]})]}),Z.jsx(E3,{children:Z.jsx(l6,{onClick:j,size:`medium`,children:`Cancel`})})]}):Z.jsxs(Z.Fragment,{children:[Z.jsx(p3,{children:t.map(e=>{let t=f.has(e.id);return Z.jsx(m3,{children:Z.jsxs(g3,{htmlFor:`bulk-check-${e.id}`,children:[Z.jsx(_3,{id:`bulk-check-${e.id}`,checked:t,onChange:t=>O(e.id,t.target.checked)}),Z.jsx(v3,{$checked:t}),Z.jsx(h3,{children:e.name})]})},e.id)})}),Z.jsxs(d3,{children:[Z.jsx(f3,{onClick:()=>D(!0),children:`Select All`}),Z.jsx(f3,{onClick:()=>D(!1),children:`Deselect All`})]}),Z.jsxs(y3,{children:[Z.jsx(b3,{children:`Only download configs`}),Z.jsxs(x3,{$checked:m,htmlFor:`only-configs-switch`,children:[Z.jsx(S3,{type:`checkbox`,id:`only-configs-switch`,checked:m,onChange:e=>h(e.target.checked)}),Z.jsx(C3,{$checked:m}),Z.jsx(w3,{$checked:m})]})]}),o&&!m&&Z.jsxs(y3,{children:[Z.jsx(b3,{id:`autoroute-pcbs-label`,children:`Autoroute PCBs`}),Z.jsxs(x3,{$checked:g,htmlFor:`autoroute-pcbs-switch`,children:[Z.jsx(S3,{type:`checkbox`,role:`switch`,id:`autoroute-pcbs-switch`,"aria-labelledby":`autoroute-pcbs-label`,checked:g,onChange:e=>_(e.target.checked)}),Z.jsx(C3,{$checked:g}),Z.jsx(w3,{$checked:g})]})]}),!m&&Z.jsxs(T3,{children:[Z.jsx(`span`,{className:`material-symbols-outlined`,children:`warning`}),Z.jsxs(`span`,{children:[`Warning: Exporting generated outputs for multiple configurations may take a long time depending on the number of selected configurations, their complexity, and CPU speed.`,o&&g&&` Autorouting can take several minutes per board.`]})]}),Z.jsxs(E3,{children:[Z.jsx(c6,{onClick:j,size:`medium`,children:`Cancel`}),Z.jsxs($,{onClick:()=>void k(),disabled:f.size===0,size:`medium`,children:[`Download (`,f.size,`)`]})]})]})]})})},c3=u.div`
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
`,l3=u.div`
  background-color: ${Q.colors.backgroundLight};
  border: 1px solid ${Q.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,u3=u.h2`
  margin: 0 0 1rem 0;
  font-size: ${Q.fontSizes.h3};
  color: ${Q.colors.text};
`,d3=u.div`
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 1.5rem;
`,f3=u.button`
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
`,p3=u.div`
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
`,m3=u.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,h3=u.span`
  color: ${Q.colors.text};
  font-size: 13px;
  user-select: none;
`,g3=u.label`
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  width: 100%;
  padding: 4px 0;
`,_3=u.input.attrs({type:`checkbox`})`
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;
`,v3=u.div`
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

  ${g3}:hover & {
    border-color: ${Q.colors.accent};
  }
`,y3=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  margin-bottom: 1rem;
`,b3=u.span`
  color: ${Q.colors.text};
  font-size: ${Q.fontSizes.base};
  user-select: none;
`,x3=u.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: pointer;
`,S3=u.input`
  opacity: 0;
  width: 0;
  height: 0;
`,C3=u.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?Q.colors.accent:Q.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,w3=u.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?`18px`:`2px`};
  width: 16px;
  height: 16px;
  background-color: ${Q.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,T3=u.div`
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
`,E3=u.div`
  display: flex;
  gap: 0.75rem;
  justify-content: flex-end;
  margin-top: auto;
`,e6=u.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 1.5rem;
`,t6=u.div`
  background-color: ${Q.colors.border};
  height: 8px;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 8px;
  width: 100%;
`,n6=u.div`
  background-color: ${Q.colors.accent};
  height: 100%;
  transition: width 0.15s ease-out;
`,r6=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
`,i6=u.div`
  color: ${Q.colors.text};
  max-width: 80%;
`,a6=u.span`
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,o6=u.ul`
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
`,s6=u.span`
  color: ${Q.colors.textDark};
  font-weight: ${Q.fontWeights.semiBold};
`,c6=u($)`
  background-color: ${Q.colors.backgroundLighter};
  color: ${Q.colors.textDark};

  &:hover {
    background-color: ${Q.colors.buttonHover};
  }
`,l6=u(c6)`
  width: 100%;
`;function u6(e,t,n){e.addEventListener(`statechange`,()=>{e.state===`installed`&&(navigator.serviceWorker.controller?(console.log(`[SW] New content is available. Will be used when all existing tabs are closed or you reload.`),n?.onUpdate?.(t)):(console.log(`[SW] Content is cached for offline use.`),n?.onSuccess?.(t)))})}async function d6(e,t){try{let n=await navigator.serviceWorker.register(e),r=null,i=e=>{e!==null&&e!==r&&(r=e,u6(e,n,t))};n.addEventListener(`updatefound`,()=>i(n.installing)),n.waiting&&navigator.serviceWorker.controller?t?.onUpdate?.(n):i(n.installing)}catch(e){W(e instanceof Error?e:String(e),!1,`service_worker`,`SERVICE_WORKER_FAILED`)}}async function f6(e,t){try{let n=await fetch(e,{headers:{"Service-Worker":`script`}}),r=n.headers.get(`content-type`);n.status===404||r!==null&&r.indexOf(`javascript`)===-1?(await(await navigator.serviceWorker.ready).unregister(),window.location.reload()):await d6(e,t)}catch{console.log(`[SW] No internet connection found. App is running in offline mode.`)}}var p6=({report:e,onAccept:t,onCancel:n,"data-testid":r})=>Z.jsx(m6,{"data-testid":r,children:Z.jsxs(h6,{"data-testid":r&&`${r}-box`,children:[Z.jsx(g6,{children:`Version Compatibility Warning`}),Z.jsx(_6,{children:`The shared link was created under a different environment. You may experience compatibility issues.`}),Z.jsxs(v6,{children:[e.guiWarning&&Z.jsxs(y6,{"data-testid":r&&`${r}-gui-warning`,children:[Z.jsxs(b6,{children:[`GUI Version Mismatch`,Z.jsx(x6,{"data-testid":`gui-mismatch-badge`,children:`Mismatch`})]}),Z.jsxs(S6,{children:[`The shared link was created with a newer version of the GUI (`,Z.jsxs(`strong`,{children:[`v`,e.guiWarning.shared]}),`) than your current version (`,Z.jsxs(`strong`,{children:[`v`,e.guiWarning.current]}),`). Some interface options or features may not function as expected.`]})]}),e.ergogenWarning&&Z.jsxs(y6,{"data-testid":r&&`${r}-ergogen-warning`,children:[Z.jsxs(b6,{children:[`Ergogen Version Mismatch`,Z.jsx(x6,{"data-testid":`ergogen-mismatch-badge`,children:`Mismatch`})]}),Z.jsxs(S6,{children:[`The shared link was created with a newer version of Ergogen (`,Z.jsx(`strong`,{children:e.ergogenWarning.shared}),`) than your current version (`,Z.jsx(`strong`,{children:e.ergogenWarning.current}),`). Some features or syntax might not be supported.`]})]}),e.customErgogenWarning&&Z.jsxs(y6,{"data-testid":r&&`${r}-custom-ergogen-warning`,children:[Z.jsxs(b6,{children:[`Custom Ergogen Version Used`,Z.jsx(x6,{"data-testid":`custom-version-badge`,children:`Custom`})]}),Z.jsxs(S6,{children:[`The shared link was created using a custom version of Ergogen:`,` `,Z.jsx(`strong`,{children:e.customErgogenWarning.shared}),`.`,Z.jsx(`br`,{}),`You can investigate the repository used here:`,Z.jsx(`br`,{}),Z.jsx(C6,{href:e.customErgogenWarning.url,target:`_blank`,rel:`noopener noreferrer`,"data-testid":r&&`${r}-custom-repo-link`,children:e.customErgogenWarning.label})]})]})]}),Z.jsxs(w6,{children:[Z.jsx(E6,{onClick:n,size:`medium`,"data-testid":r&&`${r}-cancel`,"aria-label":`Cancel configuration loading`,children:`Cancel`}),Z.jsx(T6,{onClick:t,size:`medium`,"data-testid":r&&`${r}-accept`,"aria-label":`Accept and load configuration`,children:`Accept and Load`})]})]})}),m6=u.div`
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
`,h6=u.div`
  background-color: ${Q.colors.backgroundLight};
  border: 1px solid ${Q.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 550px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,g6=u.h2`
  margin: 0 0 0.5rem 0;
  font-size: ${Q.fontSizes.h3};
  color: ${Q.colors.error};
`,_6=u.p`
  margin: 0 0 1.5rem 0;
  font-size: ${Q.fontSizes.base};
  color: ${Q.colors.textDarker};
  line-height: 1.4;
`,v6=u.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
`,y6=u.div`
  background-color: ${Q.colors.backgroundLighter};
  border-left: 4px solid ${Q.colors.warningDark};
  padding: 1rem;
  border-radius: 4px;
`,b6=u.div`
  font-size: ${Q.fontSizes.base};
  font-weight: ${Q.fontWeights.bold};
  color: ${Q.colors.warningDark};
  margin-bottom: 0.25rem;
`,x6=u.span`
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
`,S6=u.div`
  font-size: ${Q.fontSizes.bodySmall};
  color: ${Q.colors.textDark};
  line-height: 1.5;

  strong {
    color: ${Q.colors.text};
  }
`,C6=u.a`
  display: inline-block;
  margin-top: 0.5rem;
  color: ${Q.colors.accent};
  text-decoration: underline;
  word-break: break-all;

  &:hover {
    color: ${Q.colors.accentSecondary};
  }
`,w6=u.div`
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
`,T6=u($)`
  background-color: ${Q.colors.accent};
  color: ${Q.colors.white};

  &:hover {
    background-color: ${Q.colors.accentDark};
  }
`,E6=u($)`
  background-color: ${Q.colors.backgroundLighter};
  color: ${Q.colors.textDark};

  &:hover {
    background-color: ${Q.colors.buttonHover};
  }
`,eb=null,tb=!1,nb=e=>W(e,!1,`share_link`,`SHARE_LINK_INVALID`),rb=()=>{tb||(eb=_g(),tb=!0,eb&&!eb.success&&nb(eb.message));let e=eb,t=[],n=null,r=e?.success?e.config:null,[i,a]=A.useState(null);return A.useEffect(()=>{a(r)},[r]),e&&(e.success||(n=e.message),window.history.replaceState(null,``,window.location.pathname+window.location.search)),Z.jsx(df,{initialInjectionInput:t,hashError:n,children:Z.jsx(ib,{hasInitialSharedConfig:r!==null,pendingSharedConfig:i})})},ib=({hasInitialSharedConfig:e,pendingSharedConfig:t})=>{let n=ff(),r=q(e=>e.configInput!==``),i=d(),a=function(){let[e,t]=A.useState(null),n=A.useRef(!1),r=new URLSearchParams(window.location.search).has(`force_update`);if(A.useEffect(()=>{(function(e){if(!(`serviceWorker`in navigator)||new URL(`/`,window.location.href).origin!==window.location.origin)return;let t=()=>{let t=`/service-worker.js`;window.location.hostname===`localhost`||window.location.hostname===`[::1]`||window.location.hostname.match(/^127(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}$/)?(f6(t,e),navigator.serviceWorker.ready.then(()=>{console.log(`[SW] This web app is being served cache-first by a service worker. See https://cra.link/PWA for more details.`)})):d6(t,e)};document.readyState===`complete`?t():window.addEventListener(`load`,t,{once:!0})})({onUpdate:e=>{t(e)}})},[]),r)return()=>{console.log(`[SW] Force-update triggered via ?force_update URL parameter.`),window.location.reload()};if(e)return()=>{if(n.current)return;n.current=!0;let t;if(`serviceWorker`in navigator){let e=!1;navigator.serviceWorker.addEventListener(`controllerchange`,()=>{e||(e=!0,t&&clearTimeout(t),window.location.reload())})}let r=e.waiting;r?(r.postMessage({type:`SKIP_WAITING`}),t=setTimeout(()=>{window.location.reload()},1e3)):window.location.reload()}}(),o=function(){let[e,t]=A.useState(null),[n,r]=A.useState(!1),i=A.useRef(!1),[a,o]=A.useState(!1),s=new URLSearchParams(window.location.search).has(`force_install`);return A.useEffect(()=>{{let e=typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(display-mode: standalone)`).matches,t=window.navigator.standalone===!0;o(e||t)}let e=e=>{e.preventDefault(),t(e),console.log(`[PWA] beforeinstallprompt event fired and captured.`)},n=()=>{console.log(`[PWA] appinstalled event fired.`),o(!0),i.current=!1,r(!1)};return window.addEventListener(`beforeinstallprompt`,e),window.addEventListener(`appinstalled`,n),()=>{window.removeEventListener(`beforeinstallprompt`,e),window.removeEventListener(`appinstalled`,n)}},[]),{onInstall:()=>{if(!i.current){if(U(`pwa_install_click`),i.current=!0,r(!0),e){let n=e;Promise.resolve().then(()=>n.prompt()).then(()=>n.userChoice).then(e=>{e.outcome===`accepted`?(console.log(`[PWA] User accepted the install prompt`),U(`pwa_install_accepted`),o(!0)):(console.log(`[PWA] User dismissed the install prompt`),U(`pwa_install_dismissed`))}).catch(()=>{}).finally(()=>{i.current=!1,r(!1),t(null)})}else console.log(`[PWA] Install prompt triggered (deferredPrompt is not available on this device/browser)`),alert(`PWA installation is not supported by this browser or is restricted on this device. If you are on iOS/iPadOS, please open this site in Safari and select "Add to Home Screen" from the Share menu.`),i.current=!1,r(!1)}},isAvailable:!!e||s,isInstalled:a,isInstalling:n}}();A.useEffect(()=>{U(`page_view`,{page_path:i.pathname,stored_configs_count:K().configs.length})},[i.pathname]);let s=A.useRef(!1),[u,f]=A.useState(e),{currentConflict:p,processInjectionsWithConflictResolution:m,handleConflictResolution:h,handleConflictCancel:g}=di({setInjectionInput:e=>n?.setInjectionInput(e),setConfigInput:e=>n?.loadPreview(e),generateNow:async(e,t,r)=>{n&&await n.generateNow(e,t,r)},getCurrentInjections:()=>n?.injectionInput||[],onComplete:async(e,t)=>{let n=Cd(t);if(!n.ok)throw n.error.cause},setError:e=>n?.setError(e)}),[_,v]=A.useState(null),b=(e,t)=>{let n=gt,r=vt(`github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935`),i=!0,a,o,s;if(e){let t=yt(n),r=yt(e);t&&r&&!bt(t,r)&&(i=!1,a={current:n,shared:e})}if(t){if(St(t)&&t!==r){i=!1;let e=_t(t);s={shared:t,url:e.url,label:e.label}}let e=xt(r)||pi(),n=xt(t);if(e&&n){let t=yt(e),r=yt(n);t&&r&&!bt(t,r)&&(i=!1,o={current:e,shared:n})}}return{isCompatible:i,guiWarning:a,ergogenWarning:o,customErgogenWarning:s}},x=A.useCallback((e,t)=>{n&&(t!==void 0&&t.length>0?m(t,e).catch(e=>{W(e instanceof Error?e:String(e),!1,`share_link`),n.setError(`Failed to process injections: ${e instanceof Error?e.message:`Unknown error`}`)}):(n.loadPreview(e),n.generateNow(e,n.injectionInput,{pointsonly:!1}).catch(fs(n.setError,`Failed to generate`))))},[n,m]),S=()=>{_&&(U(`shared_config_accepted`,{has_injections:!!(_.injections&&_.injections.length>0),injections_count:_.injections?.length||0}),x(_.config,_.injections),v(null))},C=()=>{_&&U(`shared_config_declined`,{has_injections:!!(_.injections&&_.injections.length>0),injections_count:_.injections?.length||0}),v(null)};A.useEffect(()=>{if(!n||!t||s.current)return;s.current=!0,f(!1);let e=b(t.guiVersion,t.ergogenVersion);e.isCompatible?x(t.config,t.injections):v({config:t.config,injections:t.injections,report:e})},[n,t,x]),A.useEffect(()=>{if(!n)return;let e=()=>{let e=_g();if(e){if(e.success){let t=e.config,n=b(t.guiVersion,t.ergogenVersion);n.isCompatible?x(t.config,t.injections):v({config:t.config,injections:t.injections,report:n}),window.history.replaceState(null,``,window.location.pathname+window.location.search)}else nb(e.message),n.setError(e.message),window.history.replaceState(null,``,window.location.pathname+window.location.search)}};return window.addEventListener(`hashchange`,e),()=>{window.removeEventListener(`hashchange`,e)}},[n,x]);let w=u||_!==null||p!==null,T=fs(n?.setError,`Failed to resolve the library conflict`);return Z.jsxs(Z.Fragment,{children:[_&&Z.jsx(p6,{report:_.report,onAccept:S,onCancel:C,"data-testid":`share-compatibility-dialog`}),p&&Z.jsx(im,{injectionName:p.name,injectionType:p.type,onResolve:(e,t)=>{h(e,t).catch(T)},onCancel:g,"data-testid":`conflict-dialog`}),Z.jsx(ab,{}),Z.jsx(vy,{onUpdate:a}),Z.jsx(r2,{visible:n?.isGenerating??!1,"data-testid":`loading-bar`}),Z.jsx(p2,{}),Z.jsx(ob,{}),Z.jsx(sb,{children:Z.jsxs(l,{children:[Z.jsx(c,{path:`/`,element:r?Z.jsx(l0,{pwaState:o}):w?null:Z.jsx(y,{to:{pathname:`/new`,search:i.search},replace:!0})}),Z.jsx(c,{path:`/new`,element:Z.jsx(xv,{})}),Z.jsx(c,{path:`*`,element:Z.jsx(y,{to:`/`,replace:!0})})]})}),n?.currentConflict&&Z.jsx(im,{injectionName:n.currentConflict.name,injectionType:n.currentConflict.type,onResolve:(e,t)=>{n.handleConflictResolution(e,t).catch(T)},onCancel:n.handleConflictCancel,"data-testid":`conflict-resolution-dialog`})]})},ab=()=>{let e=ff(),t=q(e=>e.configs),n=q(e=>e.activeConfigId),r=q(e=>e.isPreview),i=no(e=>e.isBulkDownloadOpen),[a]=X(`debug`),[o]=X(`stlPreview`),[s]=X(`autorouting`),[c]=X(`autoroutingSettings`),l=yd(e=>e.routedPcbs);return!e||!i?null:Z.jsx(s3,{isOpen:!0,configs:t,injections:e.injectionInput,debug:a,stlPreview:o,autorouting:s,isPreview:r,activeConfigId:n??void 0,routedPcbs:l,autoroutingSettings:c,onClose:()=>to({isBulkDownloadOpen:!1}),"data-testid":`bulk-download-dialog`})},ob=()=>Z.jsx(S2,{isOpen:no(e=>e.showSideNav),onClose:()=>to({showSideNav:!1}),"data-testid":`side-navigation`}),sb=u.div`
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  overflow: auto;
`,cb=!1,lb=e=>{cb||=(e.editor.defineTheme(`ergogen-theme`,{base:`vs-dark`,inherit:!0,rules:[],colors:{"editor.background":Q.colors.backgroundLight}}),!0)};ln();var ub=u.div`
  display: flex;
  flex-direction: column;
  color: ${Q.colors.text};
  height: 100%;
  width: 100%;
  font-family: ${Q.fonts.body};
`,db=n`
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
`;w.config({paths:{vs:`/monaco/vs`}}),w.init().then(e=>{lb(e);let t=document.getElementById(`root`);j.createRoot(t).render(Z.jsx(A.StrictMode,{children:Z.jsx(b,{basename:`/`,children:Z.jsxs(ub,{children:[Z.jsx(db,{}),Z.jsx(rb,{})]})})}))}).catch(e=>{W(e instanceof Error?e:String(e),!0,`unhandled_rejection`)});export{W as n,Q as t};