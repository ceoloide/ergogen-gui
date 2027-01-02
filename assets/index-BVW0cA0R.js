const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/PcbPreview-DZ2WuzfO.js","assets/rolldown-runtime-9C0vUP4u.js","assets/vendor-kiakkPm6.js","assets/StlPreview-BRrteypD.js","assets/three-tr8YP5nt.js"])))=>i.map(i=>d[i]);
import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{A as i,C as t,D as a,E as n,F as r,I as o,M as s,N as c,O as l,P as u,R as d,S as f,T as p,_ as m,b as h,f as g,g as _,h as v,j as y,k as b,m as x,p as S,v as C,w,x as T,y as ee}from"./vendor-kiakkPm6.js";import{t as E}from"./js-yaml-CSDpS7SG.js";import{t as D}from"./jszip-CoA1kNXB.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var O=e(d()),te=e(r()),ne=`const svg = require('../svg');

module.exports = svg.outline([
    ""  // Add your SVG path(s) here
]);`,re=(e,t)=>e===`outline`&&(e=>/^\s*</.test(e))(t)?`.svg`:`.js`,k=h(),ie=({className:e,options:t,injection:n,setInjection:r,"data-testid":i,"aria-label":a})=>{let o=e=>{e&&r({...n,content:e})},s=re(n.type,n.content)===`.svg`?`xml`:`javascript`;return k.jsx(ae,{className:e,"data-testid":i,"aria-label":a,children:k.jsx(f,{height:`100%`,language:s,onChange:o,value:n.content,theme:`ergogen-theme`,options:t})})},ae=n.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  margin-left: 0.5rem;
`,A={colors:{accent:`#28a745`,accentDark:`#1e8e1e`,accentDarker:`#1e7e34`,accentSecondary:`#239923`,background:`#222222`,backgroundLight:`#2a2a2a`,backgroundLighter:`#333333`,border:`#3f3f3f`,borderLight:`#c1c1c1`,text:`#ffffff`,textDark:`#ccc`,textDarker:`#aaa`,textDarkest:`#666`,error:`#ff6d6d`,errorDark:`#a31111`,warning:`hsl(45, 100%, 90%)`,warningDark:`hsl(32, 79%, 40%)`,warningIcon:`hsl(45, 100%, 55%)`,info:`hsl(206, 94%, 92%)`,infoDark:`hsl(206, 100%, 30%)`,success:`hsl(120, 73%, 92%)`,successDark:`hsl(120, 50%, 35%)`,white:`#fff`,buttonHover:`#3f3f3f`,buttonSecondaryHover:`#676767`,badgeFootprint:`#007bff`,badgeOutline:`#e83e8c`,badgeTemplate:`#fd7e14`,resizeHandleTint:`#e6e1ff`},fonts:{body:`'Roboto', sans-serif`,code:`source-code-pro, Menlo, Monaco, Consolas, 'Courier New', monospace`},fontSizes:{xs:`0.4rem`,sm:`0.8rem`,base:`1rem`,lg:`1.2rem`,xl:`2.5rem`,iconSmall:`13px`,iconMedium:`16px`,iconLarge:`24px`,bodySmall:`13px`,bodyMedium:`1rem`,bodyLarge:`1.2rem`,h1:`2.5rem`,h2:`2rem`,h3:`1.5rem`},fontWeights:{regular:400,semiBold:600,bold:700},spacing:{buttonGap:`10px`},buttonSizes:{large:{padding:`1rem 2rem`,fontSize:`1rem`},medium:{padding:`0.7rem 1.4rem`,fontSize:`1rem`},small:{padding:`8px 12px`,fontSize:`0.8rem`},icon:{padding:`8px 12px`,fontSize:`0.4rem`}}},oe={GENERATION_WORKER_FAILED:{kind:`app`,message:`The generation worker failed to load or threw an uncaught error.`,fix:`Reload the page. If the error comes back, report it with this console output.`},STL_WORKER_FAILED:{kind:`app`,message:`The STL conversion worker failed to load or threw an uncaught error.`,fix:`Reload the page. If the error comes back, turn off STL Preview in the settings and report the error with this console output.`},STL_CONVERSION_FAILED:{kind:`app`,message:`The STL conversion worker could not convert a case.`,fix:`Check that the case has a closed outline and an extrusion. If it does, report the error with this console output.`},STL_PREVIEW_FAILED:{kind:`app`,message:`The 3D preview of a case failed to render.`,fix:`Check that the browser has WebGL turned on. If the error comes back, turn off STL Preview in the settings and report the error with this console output.`},GENERATION_WORKER_TIMEOUT:{kind:`app`,message:`The generation worker did not finish in time.`,fix:`Generate the configuration alone in the editor. If it finishes there, download fewer configurations at once.`},CONFIG_INVALID:{kind:`config`,message:`Ergogen could not generate the configuration.`,fix:`Correct the configuration as the error under the editor says, then generate again.`},INJECTION_INVALID:{kind:`config`,message:`A custom footprint or template could not be loaded.`,fix:`Correct or delete the custom footprint or template that the error names, then generate again.`},SHARE_LINK_INVALID:{kind:`config`,message:`The app could not read the configuration in a share link.`,fix:`Copy the whole link again, or ask its sender for a new one.`},SHARE_LINK_COPY_FAILED:{kind:`app`,message:`The browser did not let the app copy a share link.`,fix:`Select the link in the dialog and copy it by hand, or allow clipboard access for this site.`},REPOSITORY_LOAD_FAILED:{kind:`config`,message:`The app could not load a configuration from a repository.`,fix:`Check the address of the repository, that it is public, and that it holds an Ergogen configuration, then load it again.`},LOCAL_FILE_LOAD_FAILED:{kind:`config`,message:`The app could not load a configuration from a local file.`,fix:`Choose a YAML or JSON file, or a ZIP or EKB archive that holds a configuration, then load it again.`},AUTOROUTING_BOARD_INVALID:{kind:`config`,message:`The autorouter could not read a PCB or its extra rules.`,fix:`Set the template of the PCB to kicad8, and correct the extra rules in the settings as the message beside the PCB says.`},AUTOROUTING_FAILED:{kind:`app`,message:`The autorouter stopped before it routed a PCB.`,fix:`Reload the page and route the PCB again, with a longer time limit in the settings if it ran out of time. If the error comes back, report it with this console output.`},BULK_DOWNLOAD_FAILED:{kind:`app`,message:`The app could not create the archive of the configurations.`,fix:`Download fewer configurations at once. If the error comes back, report it with this console output.`},CONFIG_STORAGE_FAILED:{kind:`app`,message:`The app could not read or write the configurations in the browser storage.`,fix:`Allow this site to store data, and free space if the storage is full. Do not clear the data of this site, because that deletes the configurations.`},SERVICE_WORKER_FAILED:{kind:`app`,message:`The browser did not register the service worker, so the app does not work offline.`,fix:`Allow this site to store data, then reload the page. Private windows can block service workers.`},UNCLASSIFIED:{kind:`app`,message:`The app caught an error that has no diagnostic code.`,fix:`Report the error with this console output, so that a maintainer can give it a code.`}},j=class extends Error{code;constructor(e,t){super(oe[e].message,t),this.name=`DiagnosticError`,this.code=e}},se=e=>e instanceof j&&e.cause!==void 0?se(e.cause):e instanceof Error?e.message:String(e),ce=`https://github.com/ceoloide/ergogen-gui/blob/main/docs/diagnostics.md`,le=`.agents/skills/ergogen-gui-diagnostics/SKILL.md`,ue=(e,t,n)=>{let r=oe[e],i=e.toLowerCase();return[`${e}: ${r.message}`,...n===r.message?[]:[`Error: ${n}`],`Location: ${t}`,`Fix: ${r.fix}`,`Docs: ${ce}#${i}`,`Agents: ${le}#${i}`].join(`
`)},de=(e,t,n)=>{try{return{ok:!0,value:n()}}catch(n){return{ok:!1,error:{kind:e,key:t,cause:n}}}},fe=e=>{if(!e.ok)throw e.error.cause;return e.value},pe=e=>de(`read`,e,()=>localStorage.getItem(e)),me=(e,t)=>de(`write`,e,()=>localStorage.setItem(e,t)),he=e=>de(`remove`,e,()=>localStorage.removeItem(e)),ge=(e,t)=>de(`parse`,e,()=>JSON.parse(t)),_e=e=>{let t=pe(e);return t.ok?t.value?ge(e,t.value):{ok:!0,value:void 0}:t},M=(e,t)=>de(`write`,e,()=>localStorage.setItem(e,JSON.stringify(t))),ve=`ergogen:config`,ye=`ergogen:multi-config`,be=`LOCAL_STORAGE_CONFIG`,xe=`ergogen:deleted-config`,Se=`ergogen:settings`,Ce=`ergogen:config:`,we=`ergogen:consent:sendUsageMetrics`,Te=`ergogen:injection`,Ee=`0.24.12`,et=()=>{let e=typeof window<`u`?window.location?.search:typeof self<`u`?self.name:``;return new URLSearchParams(e).has(`debug`)},tt=()=>et(),nt=()=>tt()?`?debug`:``,N={debug:(...e)=>{tt()&&console.debug(...e)},info:(...e)=>{tt()&&console.info(...e)},warn:(...e)=>console.warn(...e),error:(...e)=>console.error(...e)},rt=e=>{let t=`v${C.version}`,n=C.version,r=typeof C.repository==`string`?C.repository:typeof C.repository==`object`&&C.repository!==null&&`url`in C.repository?C.repository.url:`https://github.com/ergogen/ergogen`,i=r.startsWith(`github:`)?r.replace(`github:`,`https://github.com/`):r.replace(/^git\+/,``).replace(/\.git$/,``);if(!e)return{label:t,url:i,displayText:n,isCustom:!1,isHash:!1,isTag:!1};if(e.includes(`@`)){let t=e.split(`@`),n=t[1]||e;return{label:e,url:e.startsWith(`ergogen@`)?`${i}/releases/tag/v${n}`:`https://www.npmjs.com/package/${t[0]}`,displayText:n,isCustom:!0,isHash:!1,isTag:!0}}let a=e.startsWith(`github:`)?e.slice(7):e,[o,s]=a.split(`#`),c=o===`ergogen/ergogen`,l=`https://github.com/${o}`;if(c){if(!s)return{label:`latest`,url:l,displayText:n,isCustom:!1,isHash:!1,isTag:!1};if(/^v\d+\.\d+\.\d+$/.test(s))return{label:s,url:`${l}/releases/tag/${s}`,displayText:s.slice(1),isCustom:!1,isHash:!1,isTag:!0};let e=s.length===40&&/^[0-9a-fA-F]{40}$/.test(s),r=e?t:s;return{label:s,url:e?`${l}/commit/${s}`:`${l}/tree/${s}`,displayText:r,isCustom:!0,isHash:e,isTag:!e}}if(!s)return{label:a,url:l,displayText:n,isCustom:!0,isHash:!1,isTag:!1};let u=s.length===40&&/^[0-9a-fA-F]{40}$/.test(s),d=u?t:s;return{label:a,url:u?`${l}/commit/${s}`:`${l}/tree/${s}`,displayText:d,isCustom:!0,isHash:u,isTag:!u}},it=e=>{if(!e||e===`undefined`||e===`null`)return`github:ergogen/ergogen#v${C.version}`;if(e.includes(`@`)){let t=e.split(`@`),n=t[1]||e,r=t[0];return`github:${r===`ergogen`?`ergogen/ergogen`:r}#v${n}`}let[t,n]=(e.startsWith(`github:`)?e.slice(7):e).split(`#`);return n?`github:${t}#${n}`:`github:${t}#v${C.version}`},at=e=>{let t=e.replace(/^v/,``).match(/^(\d+)\.(\d+)\.(\d+)/);return t?[Number(t[1]),Number(t[2]),Number(t[3])]:null},ot=(e,t)=>{let[n,r,i]=e,[a,o,s]=t;return n===a?r===o?i>=s:r>o:n>a},st=e=>e.match(/(?:^|#|@|v)(\d+\.\d+\.\d+)/)?.[1]??null,ct=e=>{let[t]=(e.startsWith(`github:`)?e.slice(7):e).split(`#`);return!e.startsWith(`github:`)&&!e.includes(`/`)?!1:t!==`ergogen/ergogen`},lt=()=>{if(typeof window>`u`)return!1;let e=window.navigator;return typeof window.matchMedia==`function`&&window.matchMedia(`(display-mode: standalone)`).matches||e.standalone===!0},ut=e=>{if(typeof window>`u`)return!0;if(window.__FORCE_ANALYTICS__===!0||e&&e.startsWith(`G-TEST`))return!1;let t=window.location.hostname;return!!(t===`localhost`||t===`127.0.0.1`||t===`[::1]`||t.endsWith(`.localhost`))},dt=()=>{if(typeof document>`u`||!document.cookie)return;let e=document.cookie.split(`;`);for(let t of e){let e=t.indexOf(`=`),n=(e>-1?t.substring(0,e):t).trim();if(n.startsWith(`_ga`)){document.cookie=`${n}=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`;let e=window.location.hostname.split(`.`);for(;e.length>0;){let t=e.join(`.`);document.cookie=`${n}=; Path=/; Domain=.${t}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,document.cookie=`${n}=; Path=/; Domain=${t}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,e.shift()}}}},ft=()=>{if(typeof indexedDB<`u`)try{indexedDB.deleteDatabase(`workbox-background-sync`)}catch{}},pt=()=>{if(typeof window<`u`&&window.location)return`${window.location.origin&&window.location.origin!==`null`?window.location.origin:`${window.location.protocol||`https:`}//${window.location.hostname||`localhost`}`}${window.location.pathname||`/`}`},mt=()=>{if(typeof document>`u`||!document.referrer)return{};let e;try{e=new URL(document.referrer)}catch{return{}}return{page_referrer:e.origin===window.location.origin?`${e.origin}${e.pathname}`:document.referrer}},ht,gt=e=>{let t=_e(e);if(t.ok)return t.value;if(t.error.kind!==`parse`)throw t.error.cause},_t=()=>{if(gt(`ergogen:config:sendUsageMetrics`)===!1)return!0;let e=gt(Se);return typeof e==`object`&&!!e&&`sendUsageMetrics`in e&&e.sendUsageMetrics===!1},vt=()=>{if(typeof window>`u`)return!1;if(ht!==void 0)return ht;try{let e=gt(we);if(typeof e==`boolean`)return e;if(_t())return!1}catch{return!1}return!lt()},yt=e=>{ht=M(`ergogen:consent:sendUsageMetrics`,e).ok?void 0:e},bt=!1,xt=()=>{if(typeof window>`u`)return;let e=vt(),t=`G-46F2L343EK`,n=ut(t),r=document.getElementById(`gtag-script`);if(r||(bt=!1),e&&!n){delete window[`ga-disable-`+t];let e=window,n={send_page_view:!1,allow_google_signals:!1,allow_ad_personalization_signals:!1},i=()=>e.gtag?.(`set`,{page_location:pt(),...mt()});if(r)bt&&=(i(),e.gtag?.(`config`,t,{...n,...mt()}),!1);else{let r=document.createElement(`script`);r.async=!0,r.src=`https://www.googletagmanager.com/gtag/js?id=${t}`,r.id=`gtag-script`,document.head.appendChild(r);let a=e.dataLayer||[];e.dataLayer=a,e.gtag=function(){a.push(arguments)},e.gtag(`js`,new Date),i(),e.gtag(`config`,t,{...n,...mt()}),bt=!1}on()}else window[`ga-disable-`+t]=!0,r&&(bt=!0),dt(),ft(),sn()},St=new Set([`yaml`,`yml`,`json`,`zip`,`ekb`]),Ct=e=>{let t=e.lastIndexOf(`.`),n=t>=0?e.slice(t+1).toLowerCase():``;return St.has(n)?n:`other`},wt=new Set([`footprint`,`outline`,`template`]),Tt=e=>wt.has(e)?e:`other`,Et=100,en=/^at\s|^[^\s@]*@\S+:\d+:\d+$/,tn=e=>{if(!e.stack)return;let t=String(e),n=(e.stack.startsWith(t)?e.stack.slice(t.length):e.stack).split(`
`).map(e=>e.trim()).filter(e=>en.test(e));return n.length>0?n.join(` `).slice(0,Et):void 0},P=(e,t)=>{if(vt()&&!ut(`G-46F2L343EK`)&&window.gtag){let n={page_location:pt(),...mt()};window.gtag(`set`,n),window.gtag(`event`,e,{...n,gui_version:Ee,ergogen_version:it(`github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935`),is_pwa:lt(),...t})}},F=(e,t,n,r=`UNCLASSIFIED`)=>{let i=e instanceof j?e.code:r;N.error(ue(i,n,se(e))),P(`exception`,{description:`[${n}] ${i}`,fatal:t,error_stack:e instanceof Error?tn(e):void 0,error_code:i,error_kind:oe[i].kind,error_location:n})},nn=!1,rn=e=>{F(e.error||e.message,!1,`unhandled_error`)},an=e=>{F(e.reason||`Unhandled Promise Rejection`,!1,`unhandled_rejection`)},on=()=>{typeof window<`u`&&(nn||=(window.addEventListener(`error`,rn),window.addEventListener(`unhandledrejection`,an),!0))},sn=()=>{typeof window<`u`&&(nn&&=(window.removeEventListener(`error`,rn),window.removeEventListener(`unhandledrejection`,an),!1))},cn=e=>{e?.click()},ln=(e,t)=>{let n=setTimeout(t,e);return()=>clearTimeout(n)},un=e=>{let[t,n]=O.useState(null);O.useEffect(()=>{if(t)return ln(e,()=>n(null))},[t,e]);let r=O.useCallback(()=>n({}),[]);return[t!==null,r]},dn=4e4,fn=(e,t)=>{let n=URL.createObjectURL(e);ln(dn,()=>URL.revokeObjectURL(n));let r=document.createElement(`a`);r.href=n,r.download=t,document.body.appendChild(r);try{r.click()}finally{r.remove()}},pn=e=>{let[t,n]=O.useState();return O.useEffect(()=>{let t=URL.createObjectURL(e);return n(t),()=>URL.revokeObjectURL(t)},[e]),t},mn=e(o()),hn=260,gn=8,_n=6,vn=n.button`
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
    font-size: ${A.fontSizes.iconMedium};
  }
`,yn=n.div`
  position: fixed;
  z-index: 1100;
  width: min(${hn}px, 100vw - ${16}px);
  box-sizing: border-box;
  padding: 0.5rem 0.75rem;
  border-radius: 6px;
  border: 1px solid ${A.colors.border};
  background-color: ${A.colors.backgroundLighter};
  color: ${A.colors.text};
  font-family: ${A.fonts.body};
  font-size: ${A.fontSizes.bodySmall};
  line-height: 1.4;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
`,bn=e=>{let t=Math.min(hn,window.innerWidth-16),n=e.left+e.width/2-t/2,r=Math.max(gn,Math.min(n,window.innerWidth-t-gn));return e.top>window.innerHeight/2?{left:r,bottom:window.innerHeight-e.top+_n}:{left:r,top:e.bottom+_n}},xn=({label:e,icon:t,color:n,children:r})=>{let[i,a]=O.useState(null),o=O.useRef(null),s=O.useRef(null),c=O.useRef(null),l=O.useId(),u=i!==null,d=()=>{o.current&&a(bn(o.current.getBoundingClientRect()))},f=()=>a(null);return m(o,e=>{s.current?.contains(e.target)||f()}),v(`Escape`,()=>a(null)),_(`scroll`,u?f:null,window,{capture:!0}),_(`resize`,u?f:null,window),k.jsxs(k.Fragment,{children:[k.jsx(vn,{ref:o,type:`button`,"aria-label":e,"aria-expanded":u,"aria-describedby":l,$color:n,onPointerEnter:e=>{e.pointerType===`mouse`&&d()},onPointerLeave:e=>{e.pointerType===`mouse`&&f()},onPointerDown:e=>{c.current={pointerType:e.pointerType,wasOpen:u}},onClick:()=>{let e=c.current;c.current=null,e?.pointerType===`mouse`?d():(e?e.wasOpen:u)?f():d()},onFocus:d,onBlur:f,children:k.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:t})}),mn.createPortal(k.jsx(yn,{ref:s,id:l,role:`tooltip`,hidden:!u,style:i??void 0,children:r}),document.body)]})},Sn=p`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,Cn={stale:`This file was generated from a previous version of the output or autorouting settings. Refresh it to route the current board.`,orphaned:`This file was generated from a previous version of the output, and its source board is no longer in the output (it was removed, or PCB generation is off). It can only be deleted.`},wn=n.div`
  display: flex;
  flex-wrap: ${e=>e.$wrap?`wrap`:`nowrap`};
  justify-content: space-between;
  align-items: center;
  padding-bottom: 0.75rem;

  @media (max-width: 639px) {
    padding-bottom: 0.75rem;
  }
`,Tn=n.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${A.fontSizes.bodySmall};
  cursor: ${e=>e.$hasPreview?`pointer`:`default`};
  border-bottom: ${e=>e.$active?`2px solid ${A.colors.accent}`:`2px solid transparent`};
  border-top: 2px solid transparent;
  opacity: ${e=>e.$disabled?.5:1};
  color: ${e=>e.$disabled||e.$stale?A.colors.textDarker:A.colors.white};
`,En=n.div`
  white-space: nowrap;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  margin-left: auto;
  gap: ${A.spacing.buttonGap};
  align-items: center;
`,er=n.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: ${A.spacing.buttonGap};
  align-items: center;
`,tr=n.a`
  background-color: ${A.colors.background};
  border: none;
  border-radius: 6px;
  color: ${A.colors.white};
  display: flex;
  align-items: center;
  padding: 4px 6px;
  text-decoration: none;
  cursor: pointer;
  font-size: ${A.fontSizes.bodySmall};
  line-height: 16px;
  height: 28px;

  .material-symbols-outlined {
    font-size: ${A.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${A.colors.buttonHover};
  }
`,nr=n.button`
  background-color: ${A.colors.background};
  border: none;
  border-radius: 6px;
  color: ${A.colors.white};
  display: flex;
  align-items: center;
  padding: 4px 6px;
  cursor: pointer;
  font-size: ${A.fontSizes.bodySmall};
  line-height: 16px;
  height: 28px;

  .material-symbols-outlined {
    font-size: ${A.fontSizes.iconMedium} !important;
  }

  &:hover:not(:disabled) {
    background-color: ${A.colors.buttonHover};
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  &[aria-busy='true'] .material-symbols-outlined {
    animation: ${Sn} 1s linear infinite;
  }
`,rr=n.span`
  font-size: ${A.fontSizes.bodySmall};
  color: ${A.colors.textDarker};
  white-space: normal;
  text-align: right;
`,ir=n.a`
  background-color: ${A.colors.background};
  border: none;
  border-radius: 6px;
  color: ${A.colors.white};
  display: flex;
  align-items: center;
  padding: 4px 6px;
  text-decoration: none;
  cursor: not-allowed;
  font-size: ${A.fontSizes.bodySmall};
  line-height: 16px;
  height: 28px;
  opacity: 0.5;

  .material-symbols-outlined {
    font-size: ${A.fontSizes.iconMedium} !important;
    animation: ${Sn} 1s linear infinite;
  }
`,ar=({fileName:e,extension:t,content:n,preview:r,setPreview:i,previewKey:a,pending:o,freshness:s,onAutoroute:c,autorouteDisabled:l,onRefresh:u,onDelete:d,onCancel:f,progressLabel:p,"data-testid":m})=>{let h=`${e}.${t}`,g=o??(t===`stl`&&!n),_=g||t===`kicad_pcb`&&!r,v=()=>{g||(P(`download_button_clicked`,{download_type:t,source:`downloads_panel`}),fn(new Blob([n],{type:`octet/stream`}),h))},y=()=>{r&&!_&&i(r)},b=m?`${m}-${t}`:void 0;return k.jsxs(wn,{"data-testid":b,$wrap:!!(s||p||c||u||d||f),children:[k.jsxs(Tn,{$active:a===r?.key,$hasPreview:!!r,$disabled:_,$stale:s!==void 0,onClick:y,"data-testid":b&&`${b}-preview`,children:[e,`.`,t]}),k.jsxs(En,{children:[p&&k.jsx(rr,{children:p}),k.jsxs(er,{children:[s&&k.jsx(xn,{label:`Why ${h} is out of date`,icon:`warning`,color:A.colors.warningIcon,children:Cn[s]}),c&&k.jsx(nr,{type:`button`,onClick:c,disabled:l!==void 0,"aria-busy":l===`busy`||void 0,title:l===`unsupported`?`Requires the kicad8 template`:void 0,"aria-label":`Autoroute ${h}`,children:k.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:l===`busy`?`progress_activity`:`route`})}),u&&k.jsx(nr,{type:`button`,onClick:u,"aria-label":`Refresh ${h}`,children:k.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:`refresh`})}),d&&k.jsx(nr,{type:`button`,onClick:d,"aria-label":`Delete ${h}`,children:k.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:`delete`})}),f&&k.jsx(nr,{type:`button`,onClick:f,"aria-label":`Cancel autorouting ${h}`,children:k.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:`close`})}),g?k.jsx(ir,{"aria-label":`${o?`Routing`:`Generating`} ${h}`,"data-testid":b&&`${b}-loading`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`progress_activity`})}):k.jsx(tr,{onClick:v,"aria-label":`Download ${e}.${t}`,"data-testid":b&&`${b}-download`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`download`})})]})]})]})},or={info:`info`,deprecationWarning:`warning`,skippedWarning:`warning`,routingWarning:`warning`,error:`error`},sr=[],cr=(e,t)=>e.some(t)?e.filter(e=>!t(e)):e,lr=(e,t,n,{topic:r=``,sticky:i=!1}={})=>{let a=e=>e.source===t&&e.topic===r;if(!n)return cr(e,a);let o=e.find(a);if(o?.message===n&&(o.sticky||!i))return e;let s={source:t,severity:or[t],message:n,topic:r,sticky:i};return o?e.map(e=>e===o?s:e):[...e,s]},ur=[`error`,`deprecationWarning`,`skippedWarning`],dr=sr,fr=new Set,pr=e=>{if(e!==dr){dr=e;for(let e of fr)e()}},mr=()=>dr,hr=e=>(fr.add(e),()=>{fr.delete(e)}),I=(e,t,n)=>pr(lr(dr,e,t,n)),L=e=>I(`error`,e),gr=e=>pr(((e,t)=>cr(e,e=>e.source===t))(dr,e)),_r=`Legacy Config`,vr=`Legacy Config (older)`,yr=()=>({version:2,activeConfigId:null,configs:[]}),br=e=>typeof e==`object`&&!!e&&`version`in e&&typeof e.version==`number`,xr=(e,t)=>{if(!e)return{container:yr()};let n=ge(ye,e);if(!n.ok)return{container:yr(),readError:n.error};let r=n.value;if(!br(r))return{container:yr()};let i=de(`shape`,ye,()=>(r.configs||[]).map(e=>({...e,createdAt:e.createdAt||t,updatedAt:e.updatedAt||t})));return i.ok?{container:{...r,configs:i.value}}:{container:yr(),readError:i.error}},Sr=(e,t)=>{if(t===null)return``;let n=ge(e,t);return n.ok&&typeof n.value==`string`?n.value:t},Cr=e=>e.trim()===``,wr=(e,t,n)=>{let{container:r,readError:i}=xr(e.multiConfig,t),a=Sr(be,e.legacyConfig),o=Sr(ve,e.singleConfig),s=Cr(o)?a:o;if(Cr(s))return{container:r,stored:e,readError:i};let c=r.configs.some(e=>e.name===_r),l=new Set(r.configs.map(e=>e.name)),u=(e,r)=>{let i=e;for(let t=2;l.has(i);t++)i=`${e} ${t}`;return l.add(i),{id:n(),name:i,config:r,createdAt:t,updatedAt:t}},d=[{name:vr,text:a===s?``:a},{name:_r,text:s}].filter(({text:e})=>!Cr(e)&&!(e=>c&&r.configs.some(t=>t.config===e))(e)).map(({name:e,text:t})=>u(e,t)),f={...e,legacyConfig:null,singleConfig:null},p=d.at(-1);if(!p)return{container:r,stored:f,readError:i};let m={version:2,activeConfigId:c?r.activeConfigId:p.id,configs:[...r.configs,...d]};return{container:m,stored:{...f,multiConfig:JSON.stringify(m)},readError:i}},Tr=()=>{let e=pe(ye);if(!e.ok)return e;let t=pe(be);if(!t.ok)return t;let n=pe(ve);return n.ok?{ok:!0,value:{multiConfig:e.value,legacyConfig:t.value,singleConfig:n.value}}:n},Er=(e,t)=>{let n=[[ye,`multiConfig`],[be,`legacyConfig`],[ve,`singleConfig`]];for(let[r,i]of n){let n=t[i];if(n===e[i])continue;let a=n===null?he(r):me(r,n);if(!a.ok)return a}return{ok:!0,value:void 0}},ei=()=>{let e=_e(ye);return e.ok?{ok:!0,value:br(e.value)?e.value.version:1}:e},ti=({version:e,activeConfigId:t,configs:n})=>M(ye,{version:e,activeConfigId:t,configs:n}),ni=7776e6,ri=100,ii=e=>typeof e==`object`&&!!e&&`configs`in e&&Array.isArray(e.configs),ai=(e,t)=>{let n=_e(xe);if(!n.ok)return n;let{version:r=1,configs:i}=ii(n.value)?n.value:{configs:[]};return M(xe,{version:r,configs:[...i,{...e,deletedAt:t.toISOString()}]})},oi=(e,t)=>{let n=e.filter(({deletedAt:e})=>t.getTime()-new Date(e).getTime()<=ni);return n.length<=ri?n:n.sort((e,t)=>new Date(e.updatedAt).getTime()-new Date(t.updatedAt).getTime()).slice(-100)},si=e=>{let t=_e(xe);if(!t.ok)return t;let n=t.value;if(!ii(n))return{ok:!0,value:void 0};let r=de(`shape`,xe,()=>oi(n.configs,e));return r.ok?M(xe,{version:n.version||1,configs:r.value}):r},ci={isPreview:!1,previewConfig:null},li={prefix:`Untitled`,pattern:/^Untitled\s+(\d+)$/},ui={prefix:`Shared Config`,pattern:/^Shared\s+Config\s+(\d+)$/},di=(e,{prefix:t,pattern:n})=>{let r=e.map(({name:e})=>Number(n.exec(e)?.[1]??0));return`${t} ${Math.max(0,...r)+1}`},fi=(e,t)=>e.find(e=>e.id===t),pi=(e,t,n)=>e.map(e=>e.id===t?{...e,...n}:e),R=(e,t)=>({state:e,shouldPersist:!1,shouldResetLineage:!1,shouldClearResults:!1,...t&&{rejection:t}}),mi=e=>({...R(e),shouldPersist:!0}),hi=({documentVersion:e},t,n)=>{let r=fi(t,n)?.config??``;return{state:{configs:t,activeConfigId:n,configInput:r,realtimeConfigInput:r,documentVersion:e+1,...ci},shouldPersist:!0,shouldResetLineage:!0,shouldClearResults:!0}},gi=(e,t,n,{now:r,newId:i})=>{let a=i(),o={id:a,name:t,config:n,createdAt:r,updatedAt:r};return{id:a,configs:[...e,o]}},_i=(e,t,n,r)=>{let{id:i,configs:a}=gi(e.configs,t,n,r);return{...hi(e,a,i),createdId:i}},vi=(e,t,n)=>{let{id:r,configs:i}=gi(e.configs,di(e.configs,e.isPreview?ui:li),t,n);return{...mi({...e,...ci,configs:i,activeConfigId:r,configInput:t,realtimeConfigInput:t}),createdId:r,...e.isPreview&&{isSavedPreview:!0}}},yi=(e,t,n,r)=>{let i=n.trim();if(!i)return R(e,`emptyName`);let a=fi(e.configs,t);if(!a)return R(e,`notFound`);if(a.name===i)return R(e);if(e.configs.some(e=>e.id!==t&&e.name.trim().toLowerCase()===i.toLowerCase()))return R(e,`duplicateName`);let o=pi(e.configs,t,{name:i,updatedAt:r});return mi({...e,configs:o})},bi=(e,t)=>{let n=fi(e.configs,t);if(!n)return R(e,`notFound`);let r=e.configs.filter(e=>e.id!==t),i=e.activeConfigId===t?null:e.activeConfigId;return e.isPreview?{...mi({...e,configs:r,activeConfigId:i}),deletedConfig:n}:e.activeConfigId===t||r.length===0?{...hi(e,r,null),deletedConfig:n}:{...mi({...e,configs:r}),shouldResetLineage:!0,deletedConfig:n}},xi=(e,t,n)=>t===e.configInput?R(e):e.isPreview||e.activeConfigId===null?vi(e,t,n):mi({...e,configs:pi(e.configs,e.activeConfigId,{config:t,updatedAt:n.now}),configInput:t,realtimeConfigInput:t}),Si=({configs:e,activeConfigId:t,isPreview:n})=>n?`Shared Config`:fi(e,t)?.name??``,Ci=({configs:e,activeConfigId:t})=>{let n=fi(e,t),r=n?.config??``;return{configs:e,activeConfigId:n?.id??null,configInput:r,realtimeConfigInput:r,documentVersion:0,...ci}},wi=(e,t,n)=>{switch(t.type){case`selectConfig`:return t.id===null||fi(e.configs,t.id)?hi(e,e.configs,t.id):R(e,`notFound`);case`createNewConfig`:return _i(e,t.name||di(e.configs,li),t.config,n);case`renameConfig`:return yi(e,t.id,t.name,n.now);case`duplicateConfig`:{let r=fi(e.configs,t.id);return r?_i(e,`${r.name} (Copy)`,r.config,n):R(e,`notFound`)}case`deleteConfig`:return bi(e,t.id);case`loadPreview`:return{state:{...e,configInput:t.config,realtimeConfigInput:t.config,documentVersion:e.documentVersion+1,isPreview:!0,previewConfig:t.config},shouldPersist:!1,shouldResetLineage:!0,shouldClearResults:!0};case`savePreviewConfig`:return e.isPreview?vi(e,e.configInput,n):R(e);case`setConfigInput`:return xi(e,t.config,n);case`updateRealtimeConfigInput`:return t.config===e.realtimeConfigInput?R(e):R({...e,realtimeConfigInput:t.config});case`updatePreviewSvg`:{let{id:n,previewSvg:r}=t,i=fi(e.configs,n);if(!i||i.previewSvg===r)return R(e);let a=pi(e.configs,n,{previewSvg:r});return mi({...e,configs:a})}}},Ti={ok:!0,value:void 0},Ei=({cause:e})=>F(e instanceof Error?e:String(e),!1,`config_storage`,`CONFIG_STORAGE_FAILED`),ea=e=>{e.ok||Ei(e.error)},ta=()=>globalThis.crypto?.randomUUID?.()??`xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx`.replace(/[xy]/g,e=>{let t=Math.random()*16|0;return(e===`x`?t:t&3|8).toString(16)}),na=()=>{let e=fe(Tr()),t=ei(),{container:n,stored:r,readError:i}=wr(e,new Date().toISOString(),ta);return i&&Ei(i),fe(Er(e,r)),{state:Ci(n),isFromOlderRelease:!t.ok||t.value===1||!!(e.legacyConfig||e.singleConfig)}},ra,ia=new Set,aa=()=>ra??=na(),z=()=>aa().state,oa=e=>(ia.add(e),()=>{ia.delete(e)}),sa=({configs:e,activeConfigId:t})=>ti({version:2,activeConfigId:t,configs:e}),ca=e=>{let t=aa(),n=new Date,r=wi(t.state,e,{now:n.toISOString(),newId:ta}),{state:i,shouldPersist:a,deletedConfig:o}=r;if(i===t.state)return{...r,stored:Ti};let s=a?sa(i):Ti;if(o&&!s.ok)return{state:t.state,shouldPersist:!1,shouldResetLineage:!1,shouldClearResults:!1,stored:s};ra={...t,state:i},o&&ea(ai(o,n));for(let e of ia)e();return{...r,stored:s}},la=e=>{ca({type:`updateRealtimeConfigInput`,config:e})},ua=(e,t)=>{let{state:n,shouldPersist:r,rejection:i,stored:a}=ca({type:`renameConfig`,id:e,name:t});return i===`emptyName`?I(`error`,`Configuration name cannot be empty`):i===`duplicateName`&&I(`error`,`A configuration named "${t.trim()}" already exists.`),fe(a),r&&P(`config_renamed`,{stored_configs_count:n.configs.length}),!i},da=()=>{let{state:e,isFromOlderRelease:t}=aa();return t?(fe(sa(e)),ra={state:e,isFromOlderRelease:!1},e.configs.filter(({previewSvg:e})=>!e)):[]},fa=()=>ea(si(new Date)),B=e=>O.useSyncExternalStore(oa,()=>e(z())),pa=()=>(B(({configInput:e})=>e),z().realtimeConfigInput),ma=e(x()),ha=n.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`,ga=n.label`
  display: flex;
  flex-direction: column;
  flex: 1;
  cursor: ${e=>e.$disabled?`not-allowed`:`pointer`};
  user-select: none;
  text-align: left;
`,_a=n.span`
  color: ${A.colors.text};
  font-size: ${A.fontSizes.base};
  font-weight: ${A.fontWeights.semiBold};
`,va=n.span`
  color: ${A.colors.textDarker};
  font-size: ${A.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,ya=n.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,ba=n.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: ${e=>e.$disabled?`not-allowed`:`pointer`};
  opacity: ${e=>e.$disabled?.5:1};
`,xa=n.input`
  opacity: 0;
  width: 0;
  height: 0;
`,Sa=n.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?A.colors.accent:A.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,Ca=n.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?`18px`:`2px`};
  width: 16px;
  height: 16px;
  background-color: ${A.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,wa=({optionId:e,label:t,description:n,setSelected:r,checked:i,disabled:a=!1,"aria-label":o})=>k.jsxs(ha,{children:[k.jsxs(ga,{htmlFor:e,$disabled:a,children:[k.jsx(_a,{children:t}),n&&k.jsx(va,{children:n})]}),k.jsx(ya,{children:k.jsxs(ba,{$disabled:a,htmlFor:e,children:[k.jsx(xa,{type:`checkbox`,id:e,checked:i,disabled:a,onChange:e=>r(e.target.checked),"data-testid":`option-${e}`,"aria-label":o}),k.jsx(Sa,{$checked:i}),k.jsx(Ca,{$checked:i})]})})]}),V={trackWidthMm:.15,clearanceMm:.2,viaDiameterMm:.56,viaDrillMm:.3,edgeClearanceMm:.2,holeClearanceMm:.2,minNeckWidthMm:.15,minTrackWidthMm:.1,minClearanceMm:.1,minViaDiameterMm:.25,minViaDrillMm:.15,extraRulesJson:``,maxPasses:200,timeLimitSeconds:300,seed:1},Ta=[`trackWidthMm`,`clearanceMm`,`viaDiameterMm`,`viaDrillMm`,`edgeClearanceMm`,`holeClearanceMm`,`minNeckWidthMm`,`minTrackWidthMm`,`minClearanceMm`,`minViaDiameterMm`,`minViaDrillMm`],Ea={maxPasses:{min:1,max:2e3},timeLimitSeconds:{min:10,max:1800},seed:{min:0,max:2**53-1}},eo=e=>Math.round(e*1e3),to=e=>typeof e==`object`&&!!e&&!Array.isArray(e),no=(e,t)=>{if(typeof e!=`number`||!Number.isFinite(e))return V[t];let{min:n,max:r}=Ea[t];return Math.min(r,Math.max(n,Math.round(e)))},ro=e=>{let t=to(e)?e:{},n=Object.fromEntries(Ta.map(e=>[e,((e,t)=>typeof e==`number`&&Number.isFinite(eo(e))&&eo(e)>=1?e:V[t])(t[e],e)]));return eo(n.viaDrillMm)>=eo(n.viaDiameterMm)&&(n.viaDiameterMm=V.viaDiameterMm,n.viaDrillMm=V.viaDrillMm),eo(n.minViaDrillMm)>=eo(n.minViaDiameterMm)&&(n.minViaDiameterMm=V.minViaDiameterMm,n.minViaDrillMm=V.minViaDrillMm),n.minNeckWidthMm=Math.min(n.minNeckWidthMm,n.trackWidthMm),{...n,extraRulesJson:typeof t.extraRulesJson==`string`?t.extraRulesJson:``,maxPasses:no(t.maxPasses,`maxPasses`),timeLimitSeconds:no(t.timeLimitSeconds,`timeLimitSeconds`),seed:no(t.seed,`seed`)}},io=e=>{if(e.trim()===``)return{};let t;try{t=JSON.parse(e)}catch(e){return{error:`The advanced rules are not valid JSON: ${e instanceof Error?e.message:String(e)}`}}return to(t)?{rules:t}:{error:`The advanced rules must be a JSON object.`}},ao=e=>JSON.stringify(Object.fromEntries(Object.keys(V).map(t=>[t,e[t]]))),oo=e=>typeof e==`boolean`?e:void 0,so=(e,t)=>({defaultValue:t,parse:oo,legacyKey:`${Ce}${e}`}),co={debug:so(`debug`,!1),autoGen:so(`autoGen`,!0),autoGen3D:so(`autoGen3D`,!0),kicanvasPreview:so(`kicanvasPreview`,!0),stlPreview:so(`stlPreview`,!0),autorouting:so(`autorouting`,!1),sendUsageMetrics:{read:()=>vt(),write:e=>yt(e),parse:oo,legacyKey:`ergogen:config:sendUsageMetrics`},autoroutingSettings:{defaultValue:V,parse:ro}},lo=Object.keys(co),uo=(e,t)=>{let n=co[e];return`read`in n?n.read():n.parse(t)??n.defaultValue},fo=()=>{let e=_e(Se),t=e.ok?(e=>typeof e!=`object`||!e||Array.isArray(e)?void 0:Object.fromEntries(Object.entries(e).filter(([e,t])=>!((e,t)=>lo.some(n=>n===e&&co[n].parse(t)===void 0))(e,t))))(e.value):void 0;if(t)return t;let n=Object.fromEntries(lo.flatMap(e=>{let{legacyKey:t}=co[e];if(!t)return[];let n=_e(t);return[[e,uo(e,n.ok?n.value:void 0)]]}));return e.ok&&e.value===void 0&&M(Se,n),n},po=()=>{let e=fo();return{stored:e,values:Object.fromEntries(lo.map(t=>[t,uo(t,e[t])]))}},mo,ho=new Set,H=e=>(mo??=po()).values[e],go=e=>(ho.add(e),()=>{ho.delete(e)}),_o=(e,t)=>{let n=co[e],r=n.parse(t);if(r===void 0)return;mo??=po();let i=`write`in n;i&&n.write(r);let a={...mo.stored,[e]:r},o=M(Se,a).ok;if(o||i){mo={stored:o?a:mo.stored,values:{...mo.values,[e]:r}};for(let e of ho)e()}},U=e=>[O.useSyncExternalStore(go,()=>H(e)),O.useCallback(t=>_o(e,t),[e])],vo=()=>{let e=_e(Te);if(!e.ok)return e;let{value:t}=e;return t===void 0||Array.isArray(t)?{ok:!0,value:t}:{ok:!1,error:{kind:`shape`,key:Te,cause:TypeError(`The stored injections are not an array.`)}}},yo=e=>M(Te,e),bo={templates:`4.3.0`,outlines:`4.3.0`},xo=()=>C.version,So=e=>{let[t=``]=e.split(`-`),n=t.replace(/^v/,``).split(`.`);for(;n.length<3;)n.push(`0`);return n.length>3||!n.every(e=>/^\d+$/.test(e))?null:[Number(n[0]),Number(n[1]),Number(n[2])]},Co=(e,t)=>{let n=So(e),r=So(t);if(!n||!r)return!1;let[i,a,o]=n,[s,c,l]=r;return i===s&&(a>c||a===c&&o>=l)},wo=(e,t)=>{let n=at(t),r=at(bo[e]);return n!==null&&r!==null&&ot(n,r)},W=e=>{if(typeof window<`u`&&window.location)try{let t=new URLSearchParams(window.location.search).get(`ff_${e}`);if(t===`true`)return!0;if(t===`false`)return!1}catch(e){N.warn(`[FeatureFlags] Failed to check URL query parameters:`,e)}let t={templates:``,outlines:``}[e];return t===`true`||t!==`false`&&wo(e,xo())},To=e=>!e||!Array.isArray(e)?e:e.filter(e=>{if(!Array.isArray(e)||e.length!==3)return!0;let[t]=e;return!(t===`outline`&&!W(`outlines`)||t===`template`&&!W(`templates`))}),Eo=e=>{if(!e||!Array.isArray(e))return null;let t=e.some(e=>Array.isArray(e)&&e[0]===`outline`),n=e.some(e=>Array.isArray(e)&&e[0]===`template`),r=t&&!W(`outlines`),i=n&&!W(`templates`);if(r||i){let e=[];return r&&e.push(`outlines`),i&&e.push(`templates`),`Custom ${e.join(` and `)} were skipped because the respective feature flags are disabled in settings.`}return null},es=e=>{if(!e||typeof e!=`object`||!e.pcbs||typeof e.pcbs!=`object`)return null;let t=e.pcbs;for(let e of Object.values(t))if(e&&typeof e==`object`&&(!e.template||e.template===`kicad5`)){let t=e.footprints;if(t&&typeof t==`object`){for(let e of Object.values(t))if(e&&typeof e==`object`&&typeof e.what==`string`&&e.what.startsWith(`ceoloide`))return`KiCad 5 is deprecated. Please add "template: kicad8" to your PCB definitions to avoid errors when opening PCB files with KiCad 8 or newer.`}}return null},G=(e,t)=>n=>{F(n instanceof Error?n:String(n),!1,`unhandled_rejection`),e?.(`${t}: ${se(n)}`)},K=class extends Error{name=`WorkerRequestError`;reason;constructor(e,t){super(t),this.reason=e}},ts=(e,t,n,r)=>{let i=new Map,a=0,o=!1,s=e=>{let t=i.get(e);return i.delete(e),t?.stopTimeout(),t},c=(e,t)=>s(e)?.reject(t),l=(e,t)=>{for(let n of[...i.keys()])c(n,new K(e,t))};return e.onmessage=({data:e})=>{let n=e[t];if(n!==void 0)s(n)?.resolve(e);else if(e.type===`error`)for(let t of[...i.keys()])s(t)?.resolve(e)},e.onerror=e=>{o||(l(`crashed`,e.message||`Worker crash`),r?.(e.message))},{request:(r,s)=>{let l=s?.timeoutMs;a+=1;let u=n(a,s);return{response:new Promise((n,a)=>{if(o){a(new K(`cancelled`,`The worker was disposed`));return}let s=l===void 0?void 0:AbortSignal.timeout(l),d=()=>c(u,new K(`timeout`,`The worker did not answer within ${l} ms`));s?.addEventListener(`abort`,d,{once:!0}),i.set(u,{resolve:n,reject:a,stopTimeout:()=>s?.removeEventListener(`abort`,d)});try{e.postMessage({...r,[t]:u})}catch(e){c(u,e)}}),cancel:()=>{c(u,new K(`cancelled`,`The request was cancelled`))}}},dispose:()=>{o=!0,e.terminate(),l(`cancelled`,`The worker was disposed`)}}},ns=(e,t,n)=>ts(e,`requestId`,(e,n)=>`${n?.requestIdPrefix??t}${e}-${Date.now()}`,n),rs=(e,t)=>ts(e,`configVersion`,(e,t)=>t?.configVersion??e,t),is=()=>{if(typeof window>`u`||!(`Worker`in window))return null;try{return new Worker(new URL(`/assets/ergogen.worker-CN378-tC.js`,``+import.meta.url),{type:`module`,name:nt()})}catch(e){return N.error(`Failed to create worker:`,e),null}},as=()=>{if(typeof window>`u`||!(`Worker`in window))return null;try{return new Worker(new URL(`/assets/jscad.worker-BDnajzH9.js`,``+import.meta.url),{type:`module`,name:nt()})}catch(e){return N.error(`Failed to create JSCAD worker:`,e),null}};function os(e,t){if(!e||typeof e!=`object`)return!1;for(let n of t)if(e[n]===!0)return!0;for(let n of Object.keys(e))if(os(e[n],t))return!0;return!1}var ss=e=>Math.round((e+2**-52)*100)/100,cs=e=>{if(!e||typeof e!=`object`)return;let t=e.meta;if(!t||typeof t!=`object`)return;let n=t.zone;if(n){if(typeof n==`object`&&n)return n.name;if(typeof n==`string`)return n}},ls=e=>typeof e==`number`||typeof e==`string`||typeof e==`object`&&!!e;function us(e,t,n,r){let i=E.load(e)||{},a=E.load(t)||{},o=i.outlines||{},s=Object.keys(o),c=s.filter(e=>!e.startsWith(`_`)).length,l=s.length,u=Object.keys(i.pcbs||{}).length,d=Object.keys(i.cases||{}).length,f=os(i.pcbs,[`reversible`,`reverse`]),p=i.points||{},m=Object.keys(p.zones||{}).length,h=p.zones||{},g=Object.keys(h),_=ls(p.mirror),v=_||Object.values(h).some(e=>ls(e?.mirror)),y=g.filter(e=>{let t=h[e];return t&&typeof t==`object`&&(`columns`in t||`rows`in t)}),b=y.length,x=b>0,S=``,C=``,w=``,T=0,ee=Object.keys(a);if(x){let e=[...y].sort(),t=[],n=[],r=[];for(let i of e){let e=h[i],o=Object.keys(e?.columns||{}),s=Object.keys(e?.rows||{}),c=_||ls(e?.mirror),l=ee.filter(e=>{let t=a[e];if(cs(t)!==i)return!1;if(t&&typeof t==`object`){let e=t.meta;if(e&&typeof e==`object`&&e.mirrored===!0)return!1}return!0}).length;c&&(l*=2),t.push(o.length),n.push(s.length),r.push(l),T+=l}S=t.join(`,`),C=n.join(`,`),w=r.join(`,`)}let D=ee.map(e=>{let t=a[e],n=cs(t);return{name:e,type:n&&y.includes(n)?`K`:`A`,x:ss(t?.x??0),y:ss(t?.y??0),r:ss(t?.r??0)}});D.sort((e,t)=>e.x===t.x?e.y===t.y?e.r===t.r?e.name.localeCompare(t.name):e.r-t.r:e.y-t.y:e.x-t.x);let O=function(e){function t(e,t){return e>>>t|e<<32-t}let n=[],r=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,528734635,0x5be0cd19],i=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,961987163,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,310598401,607225278,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0xfc19dc6,604807628,770255983,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x6ca6351,338241895,666307205,773529912,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,275423344,430227734,506948616,659060556,883997877,958139571,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2],a=unescape(encodeURIComponent(e));for(let e=0;e<a.length;e++){let t=a.charCodeAt(e);n[e>>2]=(n[e>>2]??0)|t<<24-e%4*8}let o=a.length;n[o>>2]=(n[o>>2]??0)|128<<24-o%4*8;let s=(o+8>>6)+1;n[s*16-1]=o*8;for(let e=0;e<s;e++){let a=[];for(let t=0;t<16;t++)a[t]=n[e*16+t]||0;for(let e=16;e<64;e++){let n=a[e-2]??0,r=a[e-7]??0,i=a[e-15]??0,o=a[e-16]??0,s=t(i,7)^t(i,18)^i>>>3,c=t(n,17)^t(n,19)^n>>>10;a[e]=o+s+r+c|0}let o=r[0],s=r[1],c=r[2],l=r[3],u=r[4],d=r[5],f=r[6],p=r[7];for(let e=0;e<64;e++){let n=t(u,6)^t(u,11)^t(u,25),r=u&d^~u&f,m=p+n+r+(i[e]??0)+(a[e]??0)|0,h=(t(o,2)^t(o,13)^t(o,22))+(o&s^o&c^s&c)|0;p=f,f=d,d=u,u=l+m|0,l=c,c=s,s=o,o=m+h|0}r[0]=r[0]+o|0,r[1]=r[1]+s|0,r[2]=r[2]+c|0,r[3]=r[3]+l|0,r[4]=r[4]+u|0,r[5]=r[5]+d|0,r[6]=r[6]+f|0,r[7]=r[7]+p|0}let c=``;for(let e of r)c+=(e>>>24&255).toString(16).padStart(2,`0`),c+=(e>>>16&255).toString(16).padStart(2,`0`),c+=(e>>>8&255).toString(16).padStart(2,`0`),c+=(e&255).toString(16).padStart(2,`0`);return c}(D.map(e=>`${e.type}${e.x.toString()};${e.y.toString()};${e.r.toString()}`).join(`|`)).substring(0,12),te=!v&&f?T*2:T;return{total_generation_time_ms:n,count_outlines:c,count_raw_outlines:l,count_pcbs:u,count_cases:d,is_reversible:f,is_mirrored:v,count_zones:m,matrix_zones:b,has_matrix:x,matrix_col_counts:S,matrix_row_counts:C,matrix_key_counts:w,matrix_keys:T,keyboard_keys:te,config_id:O,previous_config_id:r}}var ds=5e3,fs=null,ps=null,ms,hs=()=>{fs&&=(fs.cancelTimer(),null)},gs=()=>{ps&&=(ps.cancelTimer(),null)},_s=()=>{let e=fs;e&&(hs(),P(e.name,e.payload))},vs=e=>{gs(),P(`keyboard_generated`,e),ms=e.config_id},ys=()=>{_s(),ps&&vs(ps.payload)},bs=()=>{ms=void 0,_s(),gs()},xs=(e,t,n)=>{hs(),n||!H(`autoGen`)?P(e,t):fs={name:e,payload:t,cancelTimer:ln(ds,_s)}},Ss=(e,t)=>{xs(`generation_failed`,{error_code:t,error_kind:oe[t].kind,stored_configs_count:z().configs.length,trigger:e.isManual?`manual`:`auto`},e.isManual)},Cs=(e,t,n)=>{let r=Math.round(n);xs(`generation_completed`,{duration_ms:r,points_count:t.points?Object.keys(t.points).length:0,pcbs_count:t.pcbs?Object.keys(t.pcbs).length:0,cases_count:t.cases?Object.keys(t.cases).length:0,has_outlines:!!t.outlines,stored_configs_count:z().configs.length,trigger:e.isManual?`manual`:`auto`},e.isManual);try{let e=us(E.dump(t.canonical||{}),E.dump(t.points||{}),r,ms);if(e.config_id===ms)return;gs(),ps={payload:e,cancelTimer:ln(ds,()=>vs(e))}}catch(e){N.error(`Failed to generate keyboard configuration analytics:`,e)}},ws=()=>{document.visibilityState===`hidden`&&ys()},Ts,Es=()=>{window.addEventListener(`visibilitychange`,ws),window.addEventListener(`pagehide`,ys),Ts=()=>{window.removeEventListener(`visibilitychange`,ws),window.removeEventListener(`pagehide`,ys)}},ec=()=>{Ts?.(),Ts=void 0,ys(),ms=void 0},tc=(e,t,n,r)=>JSON.stringify([e,t,n,r]),nc=(e,t,n,r)=>{if(!n)return!1;let i=e.active?.requestKey??e.settledRequestKey;return i===t||r!==void 0&&i===r},rc=(e,t)=>e.active===null&&e.settledVersion!==null&&t===e.settledVersion,ic={active:null,settledVersion:null,settledRequestKey:null},ac={...ic,version:0,isWorkerReady:!1,progress:`none`,results:null,resultsVersion:0},oc=({progress:e})=>e!==`none`,sc=({progress:e})=>e===`converting`,cc=(e,t)=>t?{...e,results:t,resultsVersion:e.resultsVersion+1}:e,lc=e=>({...e,...ic,version:e.version+1,progress:`none`}),uc=(e,{requestKey:t,isManual:n,isPreview:r,activeConfigId:i})=>{let a=e.version+1;return{...e,...ic,version:a,active:{version:a,requestKey:t,isManual:n,targetConfigId:r?null:i},progress:`generating`}},dc=(e,t)=>{switch(t.type){case`workerStarted`:return e.isWorkerReady?e:{...e,isWorkerReady:!0};case`workerFailed`:return{...e,...ic,isWorkerReady:!1,progress:`none`};case`start`:return uc(e,t);case`succeed`:{let{generation:n,results:r}=t;return e.active===n?{...cc(e,r),active:null,settledVersion:n.version,settledRequestKey:n.requestKey,progress:`none`}:e}case`fail`:return e.active===t.generation?{...e,...ic,progress:`none`}:e;case`convert`:return rc(e,t.version)?{...e,progress:`converting`}:e;case`converted`:return rc(e,t.version)?{...cc(e,t.results),progress:`none`}:e;case`converterFailed`:return e.progress===`none`?e:{...e,progress:`none`};case`cancel`:return lc(e);case`clear`:return{...lc(e),results:null};case`reset`:return ac;case`setGenerating`:{let n=t.isGenerating?`generating`:`none`;return sc(e)||e.progress===n?e:{...e,progress:n}}case`setResultsVersion`:return{...e,resultsVersion:t.resultsVersion}}},fc=[`configInput`,`injectionInput`,`autoGen`,`autoGen3D`,`debug`,`showSettings`],pc=(e,t)=>{let n=[];return!t.isConfigLoading&&(e?.isConfigLoading??!0)&&t.generatesOnLoad&&t.configInput&&n.push(`generateOnLoad`),e?.showSettings&&!t.showSettings&&n.push(`restart`),fc.some(n=>e?.[n]!==t[n])&&n.push(t.autoGen&&!t.showSettings?`schedule`:`cancel`),t.isWorkerReady&&!e?.isWorkerReady&&n.push(`drawMissingImages`),n},mc=ac,hc=new Set,gc=null,_c=null,vc=!1,yc,bc=null,xc=null,Sc=e=>(hc.add(e),()=>{hc.delete(e)}),Cc=e=>{let t=dc(mc,e);if(t===mc)return!1;mc=t;for(let e of hc)e();return!0},wc=e=>{yc?.(),yc=void 0,Cc(e)},Tc=()=>{gc?.dispose(),gc=null},Ec=()=>{Tc();let e=is();return e?(gc=ns(e,`ergogen-generate-`,e=>{Tc(),wc({type:`workerFailed`}),I(`error`,e||`Ergogen worker error`),F(e||`Worker crash`,!1,`ergogen_worker`,`GENERATION_WORKER_FAILED`)}),Cc({type:`workerStarted`}),gc):(wc({type:`workerFailed`}),F(`The browser cannot start a worker`,!1,`ergogen_worker`,`GENERATION_WORKER_FAILED`),null)},el=()=>{_c?.dispose(),_c=null},tl=()=>{let e=as();e?(vc=!1,_c=rs(e,e=>{el(),vc=!0,Cc({type:`converterFailed`}),F(e||`Worker crash`,!1,`jscad_worker`,`STL_WORKER_FAILED`)})):F(`The browser cannot start a worker`,!1,`jscad_worker`,`STL_WORKER_FAILED`)},nl=e=>{if(!e)return;let t=``;if(typeof e==`string`)t=e;else if(Array.isArray(e))t=e.join(``);else return;return t=t.replace(/width="[^"]+"/,`width="284px"`).replace(/height="[^"]+"/,`height="134px"`),t=t.replace(/<svg/,`<svg style="background-color: rgb(51,51,51);"`),t=t.replaceAll(/stroke="#000"/g,`stroke="#AAA"`),t=t.replaceAll(/stroke:#000/g,`stroke:#AAA`)},rl=e=>{if(!(e instanceof K))throw e},il=(e,t)=>{let n=nl(t.outlines?.preview?.svg||t.demo?.svg);n&&ea(ca({type:`updatePreviewSvg`,id:e,previewSvg:n}).stored)},al=e=>{try{return E.load(e)}catch{}try{return JSON.parse(e)}catch{return null}},ol=(e,t)=>{let n=Object.values(t.cases??{});if(n.length===0||!H(`stlPreview`))return;for(let e of n)e?.jscad&&(e.stl=void 0);if(!_c&&vc&&tl(),!_c||!Cc({type:`convert`,version:e}))return;let{response:r,cancel:i}=_c.request({type:`batch_jscad_to_stl`,results:t},{configVersion:e});yc=i;let a=t=>Cc({type:`converted`,version:e,results:t}),o=e=>{a()&&F(e,!1,`jscad_worker`,`STL_CONVERSION_FAILED`)};r.then(e=>{e.type===`error`?o(e.error||`Unknown worker error`):a(e.results)},e=>{e instanceof K||o(String(e))})},sl=(e,t,n)=>{if(t.type===`error`){if(!Cc({type:`fail`,generation:e}))return;let n=t.error||`Unknown worker error`;F(n,!1,`ergogen_worker`,t.code),I(`error`,n),Ss(e,t.code);return}let r=t.results??void 0;if(!Cc({type:`succeed`,generation:e,results:r})||(t.warnings?.length&&I(`deprecationWarning`,t.warnings.join(`
`),{topic:`engine`}),!r))return;let i=performance.now()-n;e.targetConfigId&&il(e.targetConfigId,r),Cs(e,r,i),ol(e.version,r)},cl=(e,t,{pointsonly:n,isManual:r=!1,skipIfCurrent:i})=>{let a=H(`debug`),{configInput:o,realtimeConfigInput:s,isPreview:c,activeConfigId:l}=z(),u=e===void 0||e===o?s:e;if(!u)return;let d=To(t),f=tc(u,d,n,a),p=n?tc(u,d,!1,a):void 0;if(nc(mc,f,i,p))return;let m=al(u);pr((e=>cr(e,({source:e,sticky:t})=>!t&&ur.includes(e)))(dr));let h=performance.now();I(`deprecationWarning`,es(m)),I(`skippedWarning`,Eo(t));let g=gc??Ec();if(!g){I(`error`,`Worker not available for processing request.`);return}wc({type:`start`,requestKey:f,isManual:r,isPreview:c,activeConfigId:l});let _=mc.active;if(!_)return;let{response:v,cancel:y}=g.request({type:`generate`,inputConfig:(m&&typeof m==`object`&&m.points&&n?{...m,pcbs:void 0,cases:void 0}:m)||u,injectionInput:d,options:{debug:a}},r?{requestIdPrefix:`ergogen-manual-`}:{});yc=y,v.then(e=>sl(_,e,h),e=>{if(e instanceof K||!Cc({type:`fail`,generation:_}))return;let t=String(e);I(`error`,t),F(t,!1,`ergogen_worker`),Ss(_,`UNCLASSIFIED`)})},ll=G(e=>I(`error`,e),`Failed to generate`),ul=(0,ma.default)((e,t,n={pointsonly:!0})=>{if(mc.isWorkerReady)try{cl(e,t,{...n,skipIfCurrent:!0})}catch(e){ll(e)}},300),q=async(e,t,n={pointsonly:!0})=>{ul.cancel(),cl(e,t,n)},dl=()=>{ul.cancel(),wc({type:`clear`})},fl=()=>{if(gc)for(let{id:e,name:t,config:n}of da())e!==xc&&(N.debug(`Triggering background preview generation for: ${t}`),gc.request({type:`generate`,inputConfig:n,options:{debug:!0}},{requestIdPrefix:`background-preview-${e}-`}).response.then(t=>{t.type===`error`?N.warn(`Background generation failed for config ${e}:`,t.error):t.results&&il(e,t.results)},rl))},pl=e=>{let{configInput:t,injectionInput:n,autoGen3D:r}=e;n&&n!==bc?.injectionInput&&fe(yo(n));let i=pc(bc,e);bc=e;for(let e of i)switch(e){case`generateOnLoad`:xc=z().activeConfigId,q(t,n,{pointsonly:!1}).catch(ll);break;case`restart`:wc({type:`cancel`}),Ec(),t&&q(t,n,{pointsonly:!r}).catch(ll);break;case`schedule`:ul(t,n,{pointsonly:!r});break;case`cancel`:ul.cancel();break;case`drawMissingImages`:fl()}},J=e=>{Cc({type:`setGenerating`,isGenerating:e})},ml=()=>{ul.cancel(),xc=bc=null,Tc(),wc({type:`reset`}),el(),vc=!1,ec()},hl=()=>(Es(),gc||Ec(),_c||tl(),ml),gl=e=>O.useSyncExternalStore(Sc,()=>e(mc)),_l=20240108,vl=`_routed`,yl=e=>{let t=e.match(/\(version\s+"?(\d+)"?\s*\)/);return t?Number(t[1]):null},bl=(e,t,n)=>{if(e.startsWith(`_`)||e.endsWith(vl)||Object.hasOwn(t,e))return`none`;let r=yl(n);return r!==null&&r>=_l?`eligible`:`unsupported`},xl=(e,t,n)=>bl(e,t,n)===`eligible`,Sl=(e,t)=>{if(!t(e))return e;let n=2;for(;t(`${e}_${n}`);)n++;return`${e}_${n}`},Cl=(e,t,n,r)=>{let i=[...Object.values(n),...Object.values(r)].find(t=>t.sourceName===e);return i?i.routedName:Sl(`${e}${vl}`,e=>t.includes(e)||Object.hasOwn(n,e)||Object.hasOwn(r,e))},wl=(e,t)=>{let n=Object.values(t);if(n.length===0)return{results:e,routedExposedNames:{}};let r=e?.pcbs??{},i=new Set([...Object.keys(r),...n.map(e=>e.routedName)]),a={};for(let e of n){if(!Object.hasOwn(r,e.routedName)){a[e.routedName]=e.routedName;continue}let t=Sl(e.routedName,e=>i.has(e));i.add(t),a[e.routedName]=t}let o={},s=e=>{let t=a[e.routedName];t!==void 0&&(o[t]=e.pcb)};for(let[e,t]of Object.entries(r)){o[e]=t;for(let t of n)t.sourceName===e&&s(t)}for(let e of n)Object.hasOwn(r,e.sourceName)||s(e);let c={},l={};for(let e of n)c[e.sourceName]=e.dsn,l[e.sourceName]=e.ses;return{results:{...e,pcbs:o,pcbDsns:c,pcbSess:l},routedExposedNames:a}},Tl=e=>e.replace(/"(?:[^"\\]|\\.)*"|\((uuid|tstamp)\s+(?:"[^"]*"|[^\s()"]+)\s*\)|\((date)\s+"\d{4}-\d{2}-\d{2}"\s*\)/g,(e,t,n)=>t||n?`(${t??n})`:e),El=new WeakMap,eu=(e,t)=>{let n=e.sourcePcb;if(t===n)return!0;let r=El.get(e);if(r?.current===t&&r.source===n)return r.matches;let i=Tl(t)===Tl(n);return El.set(e,{current:t,source:n,matches:i}),i},tu=(e,t,n)=>{if(t&&!Object.hasOwn(t,e.sourceName))return`orphaned`;if(n!==e.settingsKey)return`stale`;let r=t?.[e.sourceName];return r===void 0||eu(e,r)?`fresh`:`stale`},nu=e=>`${e} has no connections left to route.`,ru=e=>e===1?`1 connection is still unrouted`:`${e} connections are still unrouted`,iu=(e,t)=>{let n=`Finish ${e.unrouted===1?`it`:`them`} in KiCad.`;return e.stoppedBy===`time`?`Autorouting of ${e.sourceName} stopped after ${t} seconds and delivered the best partial result (${ru(e.unrouted)}). ${n}`:`${e.routedName}.kicad_pcb is partially routed: ${ru(e.unrouted)}. ${n}`},au={offline:`You appear to be offline, and the autorouter needs a connection the first time it runs.`,reload:`If a new version of the app was released, reload the page and try again.`},ou=(e,t,n)=>{let r=n?` ${au[n]}`:``;return`Autorouting of ${e} failed: ${t.replace(/\.$/,``)}.${r} Your other outputs are unaffected.`},su=`byConfig`,cu=3e3,lu=e=>typeof e==`object`&&!!e&&!Array.isArray(e),uu=e=>typeof e==`string`&&e.length>0&&e!==`__proto__`,du=e=>lu(e)&&uu(e.sourceName)&&uu(e.routedName)&&typeof e.pcb==`string`&&typeof e.sourcePcb==`string`&&typeof e.dsn==`string`&&typeof e.ses==`string`&&typeof e.settingsKey==`string`&&(e.status===`complete`||e.status===`partial`)&&(e.stoppedBy===`converged`||e.stoppedBy===`passes`||e.stoppedBy===`effort`||e.stoppedBy===`time`)&&typeof e.unrouted==`number`&&Number.isSafeInteger(e.unrouted)&&e.unrouted>=0&&typeof e.durationMs==`number`&&Number.isFinite(e.durationMs)&&e.durationMs>=0,fu=e=>{let t={};if(!lu(e))return t;for(let[n,r]of Object.entries(e))du(r)&&r.routedName===n&&(t[n]=r);return t},pu=async(e,t,n=AbortSignal.timeout(cu))=>{try{return!n.aborted&&await new Promise(r=>{let i=indexedDB.open(`ergogen:routed-pcbs`,1),a=!1,o=e=>{a||(a=!0,n.removeEventListener(`abort`,s),r(e))},s=()=>o(!1);n.addEventListener(`abort`,s,{once:!0}),i.addEventListener(`blocked`,s),i.onerror=s,i.onupgradeneeded=()=>i.result.createObjectStore(su),i.onsuccess=()=>{let n=i.result;try{if(a)return;let r=n.transaction(su,e);r.oncomplete=()=>o(!0),r.onabort=s,t(r.objectStore(su))}catch{s()}finally{n.close()}}})}catch{return!1}},mu=new WeakMap,hu=()=>{try{if(typeof indexedDB!=`object`||indexedDB===null)return null;let e=mu.get(indexedDB);return e||(e=new Map,mu.set(indexedDB,e)),e}catch{return null}},gu=(e,t)=>{let n=hu();if(!n)return pu(`readwrite`,t).then(()=>void 0);let r=n.get(e),i=(async()=>{r&&await r,await pu(`readwrite`,t)})(),a=i.catch(()=>void 0);return n.set(e,a),a.finally(()=>{n.get(e)===a&&n.delete(e)}),i},_u=async e=>{let t=Object.create(null);if(!e.length)return t;let n=hu();if(!n)return{};let r=AbortSignal.timeout(cu),i=e.map(e=>n.get(e)).filter(e=>e!==void 0);return i.length&&!await((e,t)=>t.aborted?Promise.resolve(!1):new Promise(n=>{let r=!1,i=e=>{r||(r=!0,t.removeEventListener(`abort`,a),n(e))},a=()=>i(!1);t.addEventListener(`abort`,a,{once:!0}),Promise.all(e).then(()=>i(!0),()=>i(!0))}))(i,r)?{}:await pu(`readonly`,n=>{for(let r of e){let e=n.get(r);e.onsuccess=()=>{let n=fu(e.result);Object.keys(n).length&&(t[r]=n)}}},r)?t:{}},vu=async e=>(await _u([e]))[e]??{},yu=async(e,t)=>{await gu(e,n=>n.put(t,e))},bu=async e=>{await gu(e,t=>t.delete(e))},xu=()=>{if(typeof window>`u`||!(`Worker`in window))return null;try{return new Worker(new URL(`/assets/autorouter.worker-cV_-ctYi.js`,``+import.meta.url),{type:`module`,name:nt()})}catch{return null}},Su=class extends Error{name=`AutorouteFailure`;reason;constructor(e,t){super(t),this.reason=e}},Cu=e=>e instanceof Su&&(e.reason===`unsupported_board`||e.reason===`parse_error`)?`AUTOROUTING_BOARD_INVALID`:`AUTOROUTING_FAILED`,wu=2e4,Tu=`The autorouter reads only KiCad 8 boards. Please add "template: kicad8" to your PCB definition.`,Eu=({name:e,message:t,code:n})=>e===`KicadPcbError`&&n===`kicad-version-unsupported`?new Su(`unsupported_board`,Tu):new Su(e===`UnsupportedBoardError`?`unsupported_board`:e===`KicadPcbError`||e===`DsnParseError`||e===`ExtraRulesError`?`parse_error`:`unknown`,t),ed=(e,t,n,r,i)=>new Promise((a,o)=>{let s=new AbortController,c={signal:s.signal},l=()=>{s.abort(),i()},u=e=>{l(),o(e)},d=()=>u(new Su(`worker_crash`,`The autorouter stopped unexpectedly.`));e.addEventListener(`message`,e=>{let n=e.data;n.id===t.id&&(n.type===`progress`?r?.(n.progress):n.type===`success`?(l(),a(n.result)):u(Eu(n.error)))},c),e.addEventListener(`error`,d,c),e.addEventListener(`messageerror`,d,c);for(let e of n.cancel)e.addEventListener(`abort`,()=>u(e.reason),c);n.timeout.addEventListener(`abort`,()=>u(new Su(`timeout`,`Routing did not finish within ${t.settings.timeLimitSeconds} seconds.`)),c);try{e.postMessage(t)}catch(e){u(e)}}),td=({createWorker:e=xu,watchdog:t=e=>AbortSignal.timeout(e)}={})=>{let n,r=1;return{routePcb:async(i,{settings:a,signal:o,onProgress:s})=>{if(n)throw new Su(`unknown`,`Another board is still being routed.`);o?.throwIfAborted();let c=e();if(!c)throw new Su(`unavailable`,`This browser cannot start the autorouter.`);let l=new AbortController;n=l;let u=!1,d=()=>{u||(u=!0,c.terminate(),n===l&&(n=void 0))},f=performance.now();try{return{...await ed(c,{type:`route`,id:r++,pcb:i,settings:a},{cancel:o?[o,l.signal]:[l.signal],timeout:t(a.timeLimitSeconds*1e3+wu)},s,d),durationMs:performance.now()-f}}finally{d()}},dispose:()=>n?.abort()}},nd={routedPcbs:{},routingJobs:{},queue:[],epoch:0},rd=e=>Object.keys(e).length===0,id=(e,t)=>{let{[t]:n,...r}=e;return r},ad=({routingJobs:e,queue:t})=>{let[n]=t,r=Object.values(e).some(({state:e})=>e===`routing`);return n===void 0||r?void 0:e[n]},od=(e,{epoch:t,routedName:n})=>{let r=e.routingJobs[n];return t===e.epoch&&r?.state===`routing`?r:void 0},sd=(e,{sourceName:t,rawPcbs:n,settings:r})=>{let{routedPcbs:i,routingJobs:a,queue:o}=e,s=n[t];if(typeof s!=`string`||!xl(t,i,s)||Object.values(a).some(e=>e.sourceName===t))return e;let c=Cl(t,Object.keys(n),i,a),l={sourceName:t,routedName:c,sourcePcb:s,settings:r,settingsKey:ao(r),state:`queued`};return{...e,routingJobs:{...a,[c]:l},queue:[...o,c]}},cd=(e,t)=>{let n=od(e,t);if(!n)return e;let{phase:r,pass:i,conflicts:a,netsRouted:o,netsTotal:s}=t.progress;if(n.phase===r&&n.pass===i&&n.conflicts===a&&n.netsRouted===o&&n.netsTotal===s)return e;let c={...n,phase:r,pass:i,conflicts:a,netsRouted:o,netsTotal:s};return{...e,routingJobs:{...e.routingJobs,[n.routedName]:c}}},ld=(e,{epoch:t,entry:n})=>{let{sourceName:r,routedName:i}=n;if(!od(e,{epoch:t,routedName:i}))return e;let a=Object.entries(e.routedPcbs).filter(([,e])=>e.sourceName!==r);return{...e,routedPcbs:{...Object.fromEntries(a),[i]:n},routingJobs:id(e.routingJobs,i)}},ud=(e,t)=>{switch(t.type){case`enqueue`:return sd(e,t);case`start`:{let n=ad(e);return n?.routedName===t.routedName?{...e,routingJobs:{...e.routingJobs,[n.routedName]:{...n,state:`routing`}},queue:e.queue.slice(1)}:e}case`progress`:return cd(e,t);case`complete`:return ld(e,t);case`fail`:return od(e,t)?{...e,routingJobs:id(e.routingJobs,t.routedName)}:e;case`cancel`:return Object.hasOwn(e.routingJobs,t.routedName)?{...e,routingJobs:id(e.routingJobs,t.routedName),queue:e.queue.filter(e=>e!==t.routedName)}:e;case`delete`:return Object.hasOwn(e.routedPcbs,t.routedName)?{...e,routedPcbs:id(e.routedPcbs,t.routedName)}:e;case`hydrate`:{let{epoch:n,before:r,entries:i}=t;return n!==e.epoch||r!==e.routedPcbs||!rd(r)||rd(i)?e:{...e,routedPcbs:i}}case`reset`:return{...nd,epoch:e.epoch+1}}},Y=nd,dd=new Set,fd=td,pd,md,hd,gd,_d=()=>Y,vd=e=>(dd.add(e),()=>{dd.delete(e)}),X=e=>{let t=ud(Y,e);if(t===Y)return!1;Y=t;for(let e of dd)e();return!0},yd=(e,t)=>I(`routingWarning`,t,{topic:e}),bd=()=>{let{activeConfigId:e,isPreview:t}=z();if(!e||t)return;let{routedPcbs:n}=Y;Object.keys(n).length?yu(e,n):bu(e)},xd=()=>{let{activeConfigId:e,isPreview:t}=z(),{epoch:n,routedPcbs:r}=Y;H(`autorouting`)&&e&&!t&&(Object.keys(r).length||(gd=vu(e).then(t=>{e===z().activeConfigId&&X({type:`hydrate`,epoch:n,before:r,entries:t})})))},Sd=(e,t,n)=>{let{sourceName:r,routedName:i,sourcePcb:a}=e;if(t.pcb===a){X({type:`fail`,epoch:n,routedName:i}),yd(r,nu(r));return}let o={sourceName:r,routedName:i,pcb:t.pcb,dsn:t.dsn,ses:t.ses,sourcePcb:a,settingsKey:e.settingsKey,status:t.status,unrouted:t.unrouted,stoppedBy:t.stoppedBy,durationMs:t.durationMs};X({type:`complete`,epoch:n,entry:o}),bd(),P(`autorouting_completed`,{duration_ms:Math.round(t.durationMs),status:t.status,nets_total:t.netsTotal,unrouted:t.unrouted,stopped_by:t.stoppedBy}),yd(r,t.status===`partial`?iu(o,e.settings.timeLimitSeconds):null)},Cd=({sourceName:e,routedName:t},n,r)=>{X({type:`fail`,epoch:r,routedName:t});let i=n instanceof Su?n.reason:`unknown`;if(P(`autorouting_failed`,{reason:i}),i===`no_nets`){yd(e,nu(e));return}let a=n instanceof Error?n.message:String(n);F(a,!1,`autorouter`,Cu(n));let o=typeof navigator<`u`&&navigator.onLine===!1?`offline`:`reload`;yd(e,ou(e,a,i===`worker_crash`?o:void 0))},wd=async(e,t)=>{let{routedName:n,sourcePcb:r,settings:i}=e,a=new AbortController,{signal:o}=a;md=a;try{pd??=fd();let a=await pd.routePcb(r,{settings:i,signal:o,onProgress:e=>{o.aborted||X({type:`progress`,epoch:t,routedName:n,progress:e})}});await gd,o.aborted||Sd(e,a,t)}catch(n){o.aborted||Cd(e,n,t)}finally{md===a&&(md=void 0)}},Td=async()=>{let{epoch:e}=Y;if(hd!==e)for(hd=e;e===Y.epoch;){let t=ad(Y);if(!t){hd=void 0;return}X({type:`start`,routedName:t.routedName}),await wd(t,e)}},Ed=(e,t)=>{H(`autorouting`)&&X({type:`enqueue`,sourceName:e,rawPcbs:t,settings:H(`autoroutingSettings`)})&&(yd(e,null),Td())},ef=e=>{if(!H(`autorouting`))return;let t=Y.routingJobs[e]?.state===`routing`;X({type:`cancel`,routedName:e}),t&&md?.abort()},tf=e=>{if(!H(`autorouting`))return;let t=Y.routedPcbs[e];t&&X({type:`delete`,routedName:e})&&(bd(),yd(t.sourceName,null))},nf=()=>{md?.abort(),gd=md=void 0,X({type:`reset`}),gr(`routingWarning`)},rf=()=>{nf(),xd()},af=()=>{nf(),pd=void 0,fd=td},of=(e=td)=>(fd=e,xd(),af),sf=e=>O.useSyncExternalStore(vd,()=>e(_d())),cf=e=>{let t=sf(e=>e.routedPcbs);return O.useMemo(()=>wl(e,t),[e,t])},lf=n.h3`
  font-size: ${A.fontSizes.base};
  font-weight: ${A.fontWeights.semiBold};
  color: ${A.colors.white};
  margin: 0 0 1rem;

  @media (max-width: 639px) {
    display: none;
  }
`,uf=n.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow-y: auto;
  padding: 1rem;

  @media (max-width: 639px) {
    padding: 0.5rem;
  }
`,df=n.div`
  font-size: ${A.fontSizes.sm};
  color: ${A.colors.textDarkest};
  font-style: italic;
  padding: 0.5rem 0;
`,ff=e=>e.replaceAll(` `,`\xA0`),pf=e=>{if(e.state===`queued`)return`Queued`;let{phase:t,pass:n=0,conflicts:r=0,netsRouted:i=0,netsTotal:a}=e;if(t===`prepare`)return`Preparing`;if(t===`finalize`)return`Finalizing`;if(a===void 0)return`Routing`;let o=`${i}/${a} nets`;if(n<=1)return o;let s=[`Pass ${n}`,(e=>e===0?`no conflicts`:e===1?`1 conflict`:`${e} conflicts`)(r)];return i<a&&s.push(o),s.map(ff).join(` · `)},mf=({setPreview:e,previewKey:t,"data-testid":n})=>{let r=[],i=gl(e=>e.results),{results:a,routedExposedNames:o}=cf(i),s=B(e=>e.configInput),[c]=U(`debug`),[l]=U(`stlPreview`),[u]=U(`kicanvasPreview`),[d]=U(`autorouting`),[f]=U(`autoroutingSettings`),p=sf(e=>e.routedPcbs),m=sf(e=>e.routingJobs);if(a?.demo&&r.push({rowKey:`meta:raw.txt`,fileName:`raw`,extension:`txt`,content:s,previewKey:`raw`,preview:{key:`raw`,extension:`txt`,content:s}},{rowKey:`meta:canonical.yaml`,fileName:`canonical`,extension:`yaml`,content:E.dump(a.canonical),previewKey:`canonical`,preview:{key:`canonical`,extension:`yaml`,content:E.dump(a.canonical)}},{rowKey:`demo:demo.dxf`,fileName:`demo`,extension:`dxf`,content:a.demo?.dxf??``,previewKey:`demo.svg`,preview:{key:`demo.svg`,extension:`svg`,content:a.demo?.svg??``}},{rowKey:`meta:points.yaml`,fileName:`points`,extension:`yaml`,content:E.dump(a.points),previewKey:`points`,preview:{key:`points`,extension:`yaml`,content:E.dump(a.points)}},{rowKey:`meta:units.yaml`,fileName:`units`,extension:`yaml`,content:E.dump(a.units),previewKey:`units`,preview:{key:`units`,extension:`yaml`,content:E.dump(a.units)}}),a?.outlines)for(let[e,t]of Object.entries(a.outlines))r.push({rowKey:`outline:${e}.dxf`,fileName:e,extension:`dxf`,content:t.dxf??``,previewKey:`outlines.${e}.svg`,preview:{key:`outlines.${e}.svg`,extension:`svg`,content:t.svg??``}});if(a?.cases){for(let[e,t]of Object.entries(a.cases))if(r.push({rowKey:`case:${e}.jscad`,fileName:e,extension:`jscad`,content:t.jscad??``,previewKey:`cases.${e}`,preview:{key:`cases.${e}`,extension:`jscad`,content:t.jscad??``}}),l&&t.jscad){let n=!!t.stl;r.push({rowKey:`case:${e}.stl`,fileName:e,extension:`stl`,content:t.stl??``,previewKey:n?`cases.${e}.stl`:``,preview:n?{key:`cases.${e}.stl`,extension:`stl`,content:t.stl??``}:void 0})}}let h=(e,t)=>{let n=String(t).match(/version "?([0-9]+)"?/),r=n&&n.length>1?Number(n[1]):-1;return{rowKey:`pcb:${e}.kicad_pcb`,fileName:e,extension:`kicad_pcb`,content:t,previewKey:u&&r>20240101?`pcbs.${e}`:``,preview:u&&r>20240101?{key:`pcbs.${e}`,extension:`kicad_pcb`,content:t}:void 0}};if(d)r.push(..._f({results:a,hasRawResults:i!==null,routedExposedNames:o},{routedPcbs:p,routingJobs:m},{debug:c,autoroutingSettings:f},h));else for(let[e,t]of Object.entries(a?.pcbs??{}))r.push(h(e,t));let g=r.filter(e=>!(!c&&(e.fileName.startsWith(`_`)||{units:`yaml`,points:`yaml`,canonical:`yaml`,raw:`txt`}[e.fileName]===e.extension||l&&e.extension===`jscad`)));return k.jsxs(uf,{"data-testid":n,children:[k.jsx(lf,{children:`Outputs`}),g.length>0?hf(g).map(({key:r,row:i})=>k.jsx(ar,{...i,setPreview:e,previewKey:t,"data-testid":n&&`${n}-${i.fileName}`},r)):k.jsx(df,{children:`No outputs`})]})},hf=e=>{let t=new Map;return e.map(({rowKey:e,...n})=>{let r=(t.get(e)??0)+1;return t.set(e,r),{key:r===1?e:`${e}#${r}`,row:n}})},gf=e=>`routed:${e}.kicad_pcb`,_f=({results:e,hasRawResults:t,routedExposedNames:n},{routedPcbs:r,routingJobs:i},{debug:a,autoroutingSettings:o},s)=>{let c=new Map(Object.entries(n).map(([e,t])=>[t,e])),l=Object.entries(e?.pcbs??{}),u=Object.fromEntries(l.filter(([e])=>!c.has(e))),d=ao(o),f=Object.values(i),p=e=>({pending:!0,progressLabel:pf(e),onCancel:()=>ef(e.routedName)}),m=e=>({rowKey:gf(e.routedName),fileName:e.routedName,extension:`kicad_pcb`,content:``,...p(e)}),h=e=>!Object.hasOwn(r,e.routedName),g=[];for(let[e,n]of l){let o=c.get(e);if(o===void 0){let t=bl(e,r,n),i=f.some(t=>t.sourceName===e);g.push(t===`none`?s(e,n):{...s(e,n),onAutoroute:()=>Ed(e,u),autorouteDisabled:t===`unsupported`?`unsupported`:i?`busy`:void 0}),g.push(...f.filter(t=>t.sourceName===e&&h(t)).map(m));continue}let l=r[o],_=i[o],v={...s(e,n),rowKey:gf(o)};if(_){g.push({...v,...p(_)});continue}if(!l)continue;let y=tu(l,t?u:void 0,d),b=y===`fresh`?void 0:y;if(g.push({...v,freshness:b,onRefresh:y===`stale`&&u[l.sourceName]?()=>Ed(l.sourceName,u):void 0,onDelete:()=>tf(o)}),a)for(let{extension:e,text:t,key:n}of[{extension:`dsn`,text:l.dsn,key:`pcbDsns.${l.sourceName}`},{extension:`ses`,text:l.ses,key:`pcbSess.${l.sourceName}`}])g.push({rowKey:`companion:${l.sourceName}.${e}`,fileName:l.sourceName,extension:e,content:t,previewKey:n,preview:{key:n,extension:e,content:t},freshness:b})}return g.push(...f.filter(e=>!Object.hasOwn(u,e.sourceName)&&h(e)).map(m)),g},vf=n.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem;
`,yf=n.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${A.fontSizes.bodySmall};
  cursor: pointer;
  border-bottom: ${e=>e.$active?`2px solid ${A.colors.accent}`:`2px solid transparent`};
  border-top: 2px solid transparent;
`,bf=n.div`
  white-space: nowrap;
  display: flex;
  gap: 6px;
  align-items: center;
`,xf=a`
  background-color: ${A.colors.background};
  border: none;
  border-radius: 6px;
  color: ${A.colors.white};
  display: flex;
  align-items: center;
  padding: 4px 6px;
  text-decoration: none;
  cursor: pointer;
  font-size: ${A.fontSizes.bodySmall};
  line-height: 16px;
  gap: 6px;

  .material-symbols-outlined {
    font-size: ${A.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${A.colors.buttonHover};
  }
`,Sf=n.a`
  ${xf}
`,Cf=n.a`
  ${xf}

  @media (min-width: 640px) {
    display: none;
  }
`,wf=({injection:e,setInjectionToEdit:t,deleteInjection:n,previewKey:r,"data-testid":i})=>{let a=pn(O.useMemo(()=>new Blob([e.content],{type:`octet/stream`}),[e.content])),o=e.name.split(`/`).reverse()[0]+re(e.type,e.content);return k.jsxs(vf,{"data-testid":i,children:[k.jsx(yf,{"data-testid":i&&`${i}-name`,$active:r===e.name,onClick:()=>t(e),children:e.name}),k.jsxs(bf,{children:[k.jsx(Cf,{href:`#`,onClick:n=>{n.preventDefault(),t(e)},"aria-label":`edit injection ${e.name}`,"data-testid":i&&`${i}-edit`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`edit`})}),k.jsx(Sf,{href:`#`,onClick:t=>{t.preventDefault(),n(e)},"aria-label":`delete injection ${e.name}`,"data-testid":i&&`${i}-delete`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`delete`})}),k.jsx(Sf,{target:`_blank`,rel:`noopener noreferrer`,download:o,href:a,"aria-label":`download injection ${e.name}`,"data-testid":i&&`${i}-download`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`download`})})]})]})},Tf=n.button`
  background-color: ${A.colors.accentSecondary};
  transition: background-color 0.15s ease-in-out;
  border: none;
  border-radius: 6px;
  color: ${A.colors.white};
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  cursor: pointer;
  height: 34px;
  font-family: ${A.fonts.body};
  flex-grow: 1;

  .material-symbols-outlined {
    font-size: ${A.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${A.colors.accentDark};
  }
`,Ef,ep=new Set,tp=e=>{let t=vo();return Ef={injections:t.ok&&t.value||e}},np=()=>(Ef??tp()).injections,rp=e=>(ep.add(e),()=>{ep.delete(e)}),ip=e=>{if(yo(e).ok){Ef={injections:e};for(let e of ep)e()}},ap=e=>Array.isArray(e)&&e.length===3&&typeof e[0]==`string`&&typeof e[1]==`string`&&typeof e[2]==`string`,op=(e,t,n)=>!n||n.length===0?{hasConflict:!1}:n.some(n=>ap(n)&&n[0]===e&&n[1]===t)?{hasConflict:!0,conflictingName:t}:{hasConflict:!1},sp=(e,t)=>{if(!t||t.length===0)return[];let n=[];for(let r of e){if(!ap(r))continue;let[e,i]=r,a=op(e,i,t);a.hasConflict&&n.push({injection:r,conflict:a})}return n},cp=(e,t,n)=>{if(!n||n.length===0)return t;let r=new Set(n.filter(t=>ap(t)&&t[0]===e).map(e=>e[1])),i=1,a=`${t}_${i}`;for(;r.has(a);)i++,a=`${t}_${i}`;return a},lp=(e,t,n)=>{let r=t?[...t]:[];for(let t of e){if(!ap(t)){N.warn(`[mergeInjectionArraysWithResolution] Skipping invalid injection format:`,t);continue}let[e,i,a]=t;if(!op(e,i,r).hasConflict)r.push([e,i,a]);else if(n!==`skip`){if(n===`overwrite`){let t=r.findIndex(t=>ap(t)&&t[0]===e&&t[1]===i);t!==-1&&(r[t]=[e,i,a])}else if(n===`keep-both`){let t=cp(e,i,r);r.push([e,t,a])}}}return r},up=e=>{let[t,n]=O.useState([]),r=t[0]??null,[i,a]=O.useState(null),[o,s]=O.useState(null),[c,l]=O.useState(null),u=O.useRef(!1),d=O.useCallback(async(t,r,i=null,o)=>{let c=o||e.getCurrentInjections();if(t.length===0){e.setInjectionInput(c),e.setConfigInput(r),await e.generateNow(r,c,{pointsonly:!1}),await e.onComplete?.(r,c);return}let u=t.filter(e=>ap(e)?!0:(N.warn(`[useInjectionConflictResolution] Skipping invalid injection format:`,e),!1));if(u.length===0){e.setInjectionInput(c),e.setConfigInput(r),await e.generateNow(r,c,{pointsonly:!1}),await e.onComplete?.(r,c);return}let d=sp(u,c);if(d.length>0&&!i){let t=d.flatMap(({injection:e,conflict:t})=>ap(e)&&t.hasConflict?[{injection:e,conflict:t}]:[]);P(`conflict_encountered`,{conflict_count:d.length}),n(t),a(u),s(r),l(c),e.onConflictPause?.();return}let f=lp(u,c,i||`skip`);e.setInjectionInput(f),e.setConfigInput(r),await e.generateNow(r,f,{pointsonly:!1}),await e.onComplete?.(r,f)},[e]),f=O.useCallback(async(r,d)=>{let f=t[0];if(!u.current&&i&&o!==null&&f){if(d){u.current=!0;let d=o,f=c||e.getCurrentInjections(),p=i,m=t.length;n([]),a(null),s(null),l(null),P(`conflict_resolved`,{strategy:r,apply_to_all:!0,remaining_count:m});try{let t=lp(p,f,r);e.setInjectionInput(t),e.setConfigInput(d),await e.generateNow(d,t,{pointsonly:!1}),await e.onComplete?.(d,t)}finally{u.current=!1}}else{P(`conflict_resolved`,{strategy:r,apply_to_all:!1,remaining_count:t.length});let[d,p]=f.injection,m=f.injection,h=t.slice(1);n(h);let g=[...c||e.getCurrentInjections()],_=[...i||[]];if(r===`overwrite`)g=g.filter(e=>e[0]!==d||e[1]!==p);else if(r===`skip`)_=_.filter(e=>e[0]!==d||e[1]!==p||e[2]!==m[2]);else if(r===`keep-both`){let e=[d,cp(d,p,g),m[2]];g=[...g,e],_=_.filter(e=>e[0]!==d||e[1]!==p||e[2]!==m[2])}if(h.length===0){u.current=!0;let t=o;a(null),s(null),l(null);try{let n=lp(_,g,`skip`);e.setInjectionInput(n),e.setConfigInput(t),await e.generateNow(t,n,{pointsonly:!1}),await e.onComplete?.(t,n)}finally{u.current=!1}}else l(g),a(_)}}},[i,o,c,t,e]),p=O.useCallback(()=>{n([]),a(null),s(null),l(null)},[]),m=O.useCallback(()=>{P(`conflict_cancelled`,{remaining_count:t.length}),p(),e.setError?.(`Loading cancelled by user`)},[e,p,t.length]);return{currentConflict:O.useMemo(()=>r?{name:r.injection[1],type:r.injection[0]}:null,[r]),processInjectionsWithConflictResolution:d,handleConflictResolution:f,handleConflictCancel:m,clearConflicts:p}},dp=()=>O.useSyncExternalStore(rp,np),fp=n.button`
  display: inline-block;
  border: none;
  padding: ${A.buttonSizes.large.padding};
  margin: 0;
  text-decoration: none;
  background-color: ${A.colors.accent};
  border-radius: 0.25rem;
  transition:
    color 0.15s ease-in-out,
    background-color 0.15s ease-in-out,
    border-color 0.15s ease-in-out,
    box-shadow 0.15s ease-in-out;
  color: ${A.colors.white};
  font-family: ${A.fonts.body};
  font-size: ${A.buttonSizes.large.fontSize};
  cursor: pointer;
  text-align: center;
  -webkit-appearance: none;
  -moz-appearance: none;

  &:hover {
    background-color: ${A.colors.accentDark};
    border-color: ${A.colors.accentDarker};
  }

  &:active {
    transform: scale(0.98);
    outline: 2px solid ${A.colors.white};
    outline-offset: -5px;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,pp=n(fp)`
  padding: ${A.buttonSizes.medium.padding};
  font-size: ${A.buttonSizes.medium.fontSize};
`,mp=n(fp)`
  padding: ${A.buttonSizes.small.padding};
  font-size: ${A.buttonSizes.small.fontSize};
`,hp=n(fp)`
  padding: ${A.buttonSizes.icon.padding};
  font-size: ${A.buttonSizes.icon.fontSize};
`,Z=({size:e=`large`,...t})=>{switch(e){case`icon`:return k.jsx(hp,{...t});case`sm`:case`small`:return k.jsx(mp,{...t});case`md`:case`medium`:return k.jsx(pp,{...t});default:return k.jsx(fp,{...t})}},gp=({injectionName:e,injectionType:t,onResolve:n,onCancel:r,"data-testid":i})=>{let[a,o]=O.useState(!1),s=t.charAt(0).toUpperCase()+t.slice(1);return k.jsx(_p,{"data-testid":i,children:k.jsxs(vp,{"data-testid":i&&`${i}-box`,children:[k.jsxs(yp,{children:[s,` Conflict`]}),k.jsxs(bp,{children:[`A `,t,` with the name `,k.jsx(`strong`,{children:e}),` `,`already exists.`,k.jsx(`br`,{}),`How would you like to resolve this conflict?`]}),k.jsxs(xp,{children:[k.jsx(Sp,{type:`checkbox`,id:`apply-to-all`,checked:a,onChange:e=>o(e.target.checked),"data-testid":i&&`${i}-apply-to-all`,"aria-label":`Apply this choice to all conflicts`}),k.jsx(Cp,{$checked:a,onClick:()=>o(!a),role:`checkbox`,"aria-checked":a}),k.jsx(`label`,{htmlFor:`apply-to-all`,children:`Apply to all conflicts`})]}),k.jsxs(wp,{children:[k.jsx(Z,{onClick:()=>n(`skip`,a),size:`medium`,"data-testid":i&&`${i}-skip`,"aria-label":`Skip this ${t}`,children:`Skip`}),k.jsx(Z,{onClick:()=>n(`overwrite`,a),size:`medium`,"data-testid":i&&`${i}-overwrite`,"aria-label":`Overwrite existing ${t}`,children:`Overwrite`}),k.jsx(Z,{onClick:()=>n(`keep-both`,a),size:`medium`,"data-testid":i&&`${i}-keep-both`,"aria-label":`Keep both ${t}s`,children:`Keep Both`})]}),k.jsx(Tp,{onClick:r,size:`small`,"data-testid":i&&`${i}-cancel`,"aria-label":`Cancel loading`,children:`Cancel`})]})})},_p=n.div`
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
`,vp=n.div`
  background-color: ${A.colors.backgroundLight};
  border: 1px solid ${A.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
`,yp=n.h2`
  margin: 0 0 1rem 0;
  font-size: ${A.fontSizes.h3};
  color: ${A.colors.text};
`,bp=n.p`
  margin: 0 0 1.5rem 0;
  font-size: ${A.fontSizes.base};
  color: ${A.colors.textDark};
  line-height: 1.5;

  strong {
    color: ${A.colors.accent};
  }
`,xp=n.div`
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
  gap: 0.75rem;

  label {
    cursor: pointer;
    font-size: ${A.fontSizes.base};
    color: ${A.colors.textDark};
    user-select: none;
  }
`,Sp=n.input`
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
`,Cp=n.div`
  position: relative;
  width: 44px;
  height: 22px;
  background-color: ${e=>e.$checked?A.colors.accent:A.colors.backgroundLighter};
  border: 1px solid ${A.colors.border};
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
    background-color: ${A.colors.text};
    border-radius: 50%;
    transition: left 0.2s ease-in-out;
  }
`,wp=n.div`
  display: flex;
  gap: 0.75rem;
  justify-content: space-between;
  margin-bottom: 1rem;
`,Tp=n(Z)`
  width: 100%;
  background-color: ${A.colors.backgroundLighter};
  color: ${A.colors.textDark};

  &:hover {
    background-color: ${A.colors.buttonHover};
  }
`,Ep=n.h3`
  font-size: ${A.fontSizes.base};
  font-weight: ${A.fontWeights.semiBold};
  color: ${A.colors.white};
  margin: 1.5rem 0.5rem 1rem 0.5rem;
`,em=n.div`
  display: flex;
  margin-left: 0.5rem;
  margin-left: 0.5rem;
  gap: 8px;
  margin-top: 0.5rem;
`,tm=n(Tf)`
  flex-grow: 0;
  width: 34px;
  padding: 0;
`,nm=n.div`
  display: flex;
  margin-left: 0.5rem;
  flex-direction: column;
  flex-grow: 1;
  gap: 0.5rem;
`,rm=n.div`
  display: flex;
  margin-left: 0.5rem;
  border-bottom: 1px solid ${A.colors.border};
  margin-left: 0.5rem;
  gap: 16px;
`,im=n.button`
  background: none;
  border: none;
  color: ${e=>e.$active?A.colors.text:A.colors.textDark};
  padding: 0.75rem 0;
  cursor: pointer;
  font-size: ${A.fontSizes.bodySmall};
  font-weight: ${A.fontWeights.semiBold};
  border-bottom: 2px solid
    ${e=>e.$active?A.colors.accent:`transparent`};
  transition: all 0.2s ease-in-out;

  &:hover {
    color: ${A.colors.text};
  }
`,am={footprints:`footprint`,outlines:`outline`,templates:`template`},om=({setInjectionToEdit:e,deleteInjection:t,injectionToEdit:n,setConfigInput:r,generateNow:i,onInjectionSelect:a,"data-testid":o})=>{let s=[],c=[],l=[],u=O.useRef(null),d=O.useRef(null),f=O.useCallback(e=>{d.current=e,e&&(e.setAttribute(`webkitdirectory`,``),e.setAttribute(`directory`,``))},[]),p=dp(),[m,h]=O.useState(`footprints`),g=am[m],{currentConflict:_,processInjectionsWithConflictResolution:v,handleConflictResolution:y,handleConflictCancel:b}=up({setInjectionInput:ip,setConfigInput:r,generateNow:i,getCurrentInjections:()=>np()??[],setError:L});if(p&&Array.isArray(p)&&p.length>0){for(let[e,t]of p.entries())if(ap(t)){let[n,r,i]=t,a=l;n===`footprint`?a=s:n===`outline`&&(a=c),a.push({key:e,type:n,name:r,content:i})}}let x=()=>{let t=p?.length||0,n={key:t,type:`footprint`,name:`custom_footprint_${t+1}`,content:`module.exports = {
  params: {
    designator: '',
  },
  body: p => \`\`
}`};P(`injection_created`,{injection_type:`footprint`}),e(n),a&&a()},S=()=>{let t=p?.length||0,n={key:t,type:`outline`,name:`custom_outline_${t+1}`,content:ne};P(`injection_created`,{injection_type:`outline`}),e(n),a&&a()},C=()=>{let t=p?.length||0,n={key:t,type:`template`,name:`custom_template_${t+1}`,content:`const m = require('makerjs')
const version = require('../../package.json').version

module.exports = {
    convert_outline: (model, layer) => {
        return \`\`;  // Return your converted outlines
    },
    body: params => {
        return \`\`;  // Add your template text here
    }
}`};P(`injection_created`,{injection_type:`template`}),e(n),a&&a()},w=e=>e.name.endsWith(`.js`)||g===`outline`&&e.name.endsWith(`.svg`),T=async e=>{let t=e.target.files;if(!t||t.length===0)return;let n=[];for(let e of t)if(w(e)){let t=await e.text(),r=e.name.replace(/\.(js|svg)$/,``);n.push([g,r,t])}n.length>0&&(P(`injection_uploaded`,{injection_type:g,source:`file`,file_count:n.length}),await v(n,z().configInput)),e.target.value=``},ee=async e=>{let t=e.target.files;if(!t||t.length===0)return;let n=[];for(let e of t)if(w(e)){let t=await e.text(),r=e.webkitRelativePath.split(`/`);r.shift();let i=r.join(`/`).replace(/\.(js|svg)$/,``);n.push([g,i,t])}n.length>0&&(P(`injection_uploaded`,{injection_type:g,source:`folder`,file_count:n.length}),await v(n,z().configInput)),e.target.value=``},E=G(L,`Failed to load the custom libraries`);return k.jsxs(nm,{"data-testid":o,children:[_&&k.jsx(gp,{injectionName:_.name,injectionType:_.type,onResolve:(e,t)=>{y(e,t).catch(G(L,`Failed to resolve the library conflict`))},onCancel:b,"data-testid":`conflict-resolution-dialog`}),k.jsx(Ep,{children:`Custom Libraries`}),k.jsxs(rm,{children:[k.jsx(im,{$active:m===`footprints`,onClick:()=>h(`footprints`),"data-testid":`tab-footprints`,children:`Footprints`}),W(`outlines`)&&k.jsx(im,{$active:m===`outlines`,onClick:()=>h(`outlines`),"data-testid":`tab-outlines`,children:`Outlines`}),W(`templates`)&&k.jsx(im,{$active:m===`templates`,onClick:()=>h(`templates`),"data-testid":`tab-templates`,children:`Templates`})]}),m===`footprints`&&k.jsxs(k.Fragment,{children:[s.map(r=>k.jsx(wf,{injection:r,setInjectionToEdit:t=>{P(`injection_editor_opened`,{injection_type:t.type}),e(t),a&&a()},deleteInjection:t,previewKey:n.name,"data-testid":o&&`${o}-${r.name}`},r.key)),k.jsxs(em,{children:[k.jsx(Tf,{onClick:x,"data-testid":`add-footprint`,"aria-label":`Add new custom footprint`,title:`Add footprint`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`add`})}),k.jsx(tm,{onClick:()=>cn(u.current),"data-testid":`load-footprint-files`,"aria-label":`Load custom footprint files`,title:`Load footprint files`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`upload_file`})}),k.jsx(tm,{onClick:()=>cn(d.current),"data-testid":`load-footprint-folder`,"aria-label":`Load custom footprint folder`,title:`Load footprint folder`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`drive_folder_upload`})})]})]}),m===`outlines`&&W(`outlines`)&&k.jsxs(k.Fragment,{children:[c.map(r=>k.jsx(wf,{injection:r,setInjectionToEdit:t=>{P(`injection_editor_opened`,{injection_type:t.type}),e(t),a&&a()},deleteInjection:t,previewKey:n.name,"data-testid":o&&`${o}-${r.name}`},r.key)),k.jsxs(em,{children:[k.jsx(Tf,{onClick:S,"data-testid":`add-outline`,"aria-label":`Add new custom outline`,title:`Add outline`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`add`})}),k.jsx(tm,{onClick:()=>cn(u.current),"data-testid":`load-outline-files`,"aria-label":`Load custom outline files`,title:`Load outline files`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`upload_file`})}),k.jsx(tm,{onClick:()=>cn(d.current),"data-testid":`load-outline-folder`,"aria-label":`Load custom outline folder`,title:`Load outline folder`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`drive_folder_upload`})})]})]}),m===`templates`&&W(`templates`)&&k.jsxs(k.Fragment,{children:[l.map(r=>k.jsx(wf,{injection:r,setInjectionToEdit:t=>{P(`injection_editor_opened`,{injection_type:Tt(t.type)}),e(t),a&&a()},deleteInjection:t,previewKey:n.name,"data-testid":o&&`${o}-${r.name}`},r.key)),k.jsxs(em,{children:[k.jsx(Tf,{onClick:C,"data-testid":`add-template`,"aria-label":`Add new custom template`,title:`Add template`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`add`})}),k.jsx(tm,{onClick:()=>cn(u.current),"data-testid":`load-template-files`,"aria-label":`Load custom template files`,title:`Load template files`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`upload_file`})}),k.jsx(tm,{onClick:()=>cn(d.current),"data-testid":`load-template-folder`,"aria-label":`Load custom template folder`,title:`Load template folder`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`drive_folder_upload`})})]})]}),k.jsx(`input`,{type:`file`,ref:u,onChange:e=>{T(e).catch(E)},accept:g===`outline`?`.js,.svg`:`.js`,multiple:!0,"aria-label":`Upload custom library files`,style:{display:`none`}}),k.jsx(`input`,{type:`file`,ref:f,onChange:e=>{ee(e).catch(E)},accept:g===`outline`?`.js,.svg`:`.js`,"aria-label":`Upload custom library folder`,style:{display:`none`}})]})},sm=({children:e,initialWidth:t=300,minWidth:n=10,maxWidth:r=`100%`,side:i=`left`,style:a,"data-testid":o})=>{let[s,c]=O.useState(t),l=O.useRef(!1),u=O.useRef(0),d=O.useRef(t),f=O.useRef(null),p=e=>{if(typeof e==`string`&&e.includes(`%`)){let t=parseFloat(e)/100;return window.innerWidth*t}return typeof e==`string`&&e.includes(`px`)?parseFloat(e):typeof e==`number`?e:1/0};O.useEffect(()=>{let e=e=>{if(!l.current)return;let t=i===`left`?e.clientX-u.current:u.current-e.clientX,a=d.current+t,o=p(r);c(Math.max(n,Math.min(a,o)))},t=()=>{l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)},a=e=>{if(!l.current)return;e.preventDefault();let t=e.touches[0];if(!t)return;let a=i===`left`?t.clientX-u.current:u.current-t.clientX,o=d.current+a,s=p(r);c(Math.max(n,Math.min(o,s)))},o=()=>{l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)};return window.addEventListener(`mousemove`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`touchmove`,a,{passive:!1}),window.addEventListener(`touchend`,o),window.addEventListener(`touchcancel`,o),()=>{window.removeEventListener(`mousemove`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`touchmove`,a),window.removeEventListener(`touchend`,o),window.removeEventListener(`touchcancel`,o),l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)}},[n,r,i]);let m=e=>{e.preventDefault(),e.stopPropagation();let t=`touches`in e?e.touches[0]:e;t&&(l.current=!0,d.current=s,u.current=t.clientX,document.body.style.cursor=`col-resize`,document.body.style.userSelect=`none`)};return k.jsxs(cm,{ref:f,$side:i,style:{width:`${s}px`,...a},"data-testid":o,children:[e,k.jsx(lm,{$side:i,onMouseDown:m,onTouchStart:m,"data-testid":o&&`${o}-resize-handle`})]})},cm=n.div`
  position: relative;
  flex-shrink: 0;
  flex-grow: 0;
  height: 100%;
  overflow: visible;
  border-right: ${e=>e.$side===`left`?`1px solid ${A.colors.border}`:`none`};
  border-left: ${e=>e.$side===`right`?`1px solid ${A.colors.border}`:`none`};

  @media (max-width: 639px) {
    width: 100% !important;
    border-right: none;
    border-left: none;
  }
`,lm=n.div`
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
  --active-color: ${A.colors.accent};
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
      ${A.colors.resizeHandleTint} 10%,
      transparent
    );
    transition:
      height 0.2s cubic-bezier(0.2, 1.7, 0.3, 1) var(--transition-delay),
      background-color 0.2s ease var(--transition-delay);
    pointer-events: none;
    box-shadow:
      0 -8px 0 0 ${A.colors.backgroundLight},
      0 8px 0 0 ${A.colors.backgroundLight};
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
`,um=()=>{dl(),rf()},dm=e=>{_o(`autorouting`,e),e?xd():rf()},fm=e=>I(`error`,e,{sticky:!0}),pm=e=>P(e,{stored_configs_count:z().configs.length}),mm=e=>{let t=ca(e);t.shouldResetLineage&&bs(),t.shouldClearResults&&um(),fe(t.stored);let{createdId:n,isSavedPreview:r,deletedConfig:i}=t,{routedPcbs:a}=_d();return n&&r&&Object.keys(a).length&&yu(n,a),i&&bu(i.id),t},hm=e=>{mm({type:`setConfigInput`,config:e})},gm=e=>{let{rejection:t}=mm({type:`selectConfig`,id:e});e!==null&&!t&&pm(`config_selected`)},_m=(e,t)=>{mm({type:`createNewConfig`,config:e,name:t}),pm(`config_created`)},vm=e=>{let{rejection:t}=mm({type:`duplicateConfig`,id:e});t||pm(`config_duplicated`)},ym=e=>{let{rejection:t}=mm({type:`deleteConfig`,id:e});t||pm(`config_deleted`)},bm=e=>{mm({type:`loadPreview`,config:e})},xm=()=>{mm({type:`savePreviewConfig`})},Sm={showSettings:!1,isBulkDownloadOpen:!1,showSideNav:!1,showConfig:!0,showDownloads:!0},Cm=new Set,wm=e=>(Cm.add(e),()=>{Cm.delete(e)}),Q=e=>{Sm={...Sm,...e};for(let e of Cm)e()},Tm=e=>O.useSyncExternalStore(wm,()=>e(Sm)),Em=(e,t)=>{if(t===null)return null;if(e===``)return t;if(typeof t!=`object`)return;let[n=``,...r]=e.split(`.`);return Object.prototype.hasOwnProperty.call(t,n)?Em(r.join(`.`),t[n]):void 0},eh=new Map([[`raw`,`raw`],[`canonical`,`canonical`],[`demo.svg`,`demo`],[`points`,`points`],[`units`,`units`]]),th=[[`outlines.`,`outline`],[`cases.`,`case`],[`pcbs.`,`pcb`]],nh=(e,t,n,r=``)=>{let i=t,a=n,o=null;(e||[`kicad_pcb`,`dsn`,`ses`].includes(a))&&(o=Em(i,e??{}))===void 0&&i!==`demo.svg`&&(i=`demo.svg`,a=`svg`,o=Em(i,e));let s=``;switch(a){case`svg`:case`kicad_pcb`:case`dsn`:case`ses`:s=typeof o==`string`?o:``;break;case`stl`:s=typeof o==`string`||o instanceof ArrayBuffer||ArrayBuffer.isView(o)?o:``;break;case`jscad`:s=typeof o?.jscad==`string`?o.jscad:``;break;case`yaml`:s=E.dump(o);break;case`txt`:s=r;break;default:s=``}return{key:i,extension:a,content:s}};function rh(){if(typeof navigator<`u`){if(`userAgentData`in navigator&&navigator.userAgentData){let e=navigator.userAgentData;if(e.platform&&/mac/i.test(e.platform))return!0}if(/Mac|iPhone|iPad|iPod/i.test(navigator.userAgent))return!0}return!1}var ih=n.input.attrs(e=>({type:`text`,$size:e.$size||`0.5em`}))`
  font-size: ${A.fontSizes.base};
  background-color: ${A.colors.backgroundLighter};
  border: 1px solid ${A.colors.border};
  border-radius: 6px;
  padding: 0.75rem 1rem;
  color: ${A.colors.text};
  font-family: ${A.fonts.body};
  outline: none;
  transition: border-color 0.15s ease-in-out;
  /* here we use the dynamically computed prop */
  margin: ${e=>e.$size};

  &:focus {
    border-color: ${A.colors.accent};
  }

  &::selection {
    background-color: ${A.colors.accent};
    color: ${A.colors.white};
  }
`,ah=n.button`
  background-color: transparent;
  transition:
    color 0.15s ease-in-out,
    background-color 0.15s ease-in-out,
    border-color 0.15s ease-in-out,
    box-shadow 0.15s ease-in-out;
  border: 1px solid ${A.colors.border};
  border-radius: 6px;
  color: ${A.colors.white};
  display: flex;
  align-items: center;
  padding: 8px 12px;
  text-decoration: none;
  cursor: pointer;
  font-size: ${A.fontSizes.bodySmall};
  line-height: 16px;
  gap: 6px;
  height: 34px;
  font-family: ${A.fonts.body};

  .material-symbols-outlined {
    font-size: ${A.fontSizes.iconMedium} !important;
  }

  &:hover,
  &.active {
    background-color: ${A.colors.buttonHover};
  }
`,oh=S(),sh=(e,t,n,r)=>{let i={config:e,...t&&t.length>0?{injections:t}:{},guiVersion:n||`0.24.12`,ergogenVersion:r||it(`github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935`)},a=JSON.stringify(i);return(0,oh.compressToEncodedURIComponent)(a)},ch=e=>{try{let t=(0,oh.decompressFromEncodedURIComponent)(e),n;if(!t)return N.error(`[Share] DECODE_ERROR: Failed to decompress encoded string`),{success:!1,error:`DECODE_ERROR`,message:`The shared configuration link is invalid or corrupted. The encoded data could not be decompressed.`};try{n=JSON.parse(t)}catch(e){return N.error(`[Share] DECODE_ERROR: Failed to parse decompressed JSON`,{parseError:e,decompressedLength:t.length,decompressedPreview:t.substring(0,100)}),{success:!1,error:`DECODE_ERROR`,message:`The shared configuration link is invalid or corrupted. The decompressed data is not valid JSON.`}}if(!n||typeof n!=`object`||!(`config`in n)||typeof n.config!=`string`)return N.error(`[Share] VALIDATION_ERROR: Invalid object structure`,{parsed:n,hasConfig:n&&typeof n==`object`&&`config`in n,configType:n&&typeof n==`object`&&`config`in n?typeof n.config:`N/A`}),{success:!1,error:`VALIDATION_ERROR`,message:`The shared configuration link does not contain a valid configuration. The decoded data is missing required fields or has an invalid structure.`};let r=n;return r.guiVersion&&typeof r.guiVersion==`string`||(r.guiVersion=`0.9.0`),r.ergogenVersion&&typeof r.ergogenVersion==`string`||(r.ergogenVersion=`github:ergogen/ergogen#v4.2.1`),`injections`in r&&r.injections!==void 0&&(!Array.isArray(r.injections)||!r.injections.every(e=>Array.isArray(e)&&e.length===3&&typeof e[0]==`string`&&typeof e[1]==`string`&&typeof e[2]==`string`))?(N.error(`[Share] VALIDATION_ERROR: Invalid injections structure`,{injections:r.injections,isArray:Array.isArray(r.injections)}),{success:!1,error:`VALIDATION_ERROR`,message:`The shared configuration link contains invalid injections data. Injections must be an array of [type, name, content] tuples.`}):(N.info(`[Share] DEBUG: Decoded configuration object`,{configLength:r.config.length,hasInjections:r.injections!==void 0,injectionsCount:r.injections?.length??0,fullObject:r}),{success:!0,config:r})}catch(e){return N.error(`[Share] DECODE_ERROR: Unexpected error during decoding`,{error:e,errorMessage:e instanceof Error?e.message:String(e),errorStack:e instanceof Error?e.stack:void 0}),{success:!1,error:`DECODE_ERROR`,message:`The shared configuration link is invalid or corrupted. An unexpected error occurred while decoding.`}}},lh=e=>{let{config:t,injections:n,canonical:r}=e,i=n;r&&n&&n.length>0&&(i=fh(n,dh(r)));let a=sh(t,i&&i.length>0?i:void 0);return`${window.location.origin+window.location.pathname}#${a}`},uh=()=>{let e=window.location.hash;return!e||e.length<=1?null:ch(e.substring(1))},dh=e=>{let t=new Set,n=new Set,r=new Set;if(!e||typeof e!=`object`)return{footprints:t,templates:n,outlines:r};if(e.pcbs&&typeof e.pcbs==`object`){for(let r of Object.values(e.pcbs))if(r&&typeof r==`object`&&(typeof r.template==`string`&&n.add(r.template),r.footprints&&typeof r.footprints==`object`))for(let e of Object.values(r.footprints))e&&typeof e.what==`string`&&t.add(e.what)}if(e.outlines&&typeof e.outlines==`object`)for(let t of Object.values(e.outlines)){if(!t||typeof t!=`object`)continue;let e=Array.isArray(t)?t:Object.values(t);for(let t of e){let e=t;e&&typeof e.what==`string`&&r.add(e.what)}}return{footprints:t,templates:n,outlines:r}},fh=(e,t)=>!e||e.length===0?[]:e.filter(e=>{let[n,r]=e,i=e=>r!==void 0&&e.has(r);return n===`footprint`?i(t.footprints):n===`template`?i(t.templates):n!==`outline`||i(t.outlines)}),ph=n.div`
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
`,mh=n.div`
  background-color: ${A.colors.backgroundLight};
  border: 1px solid ${A.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 600px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  position: relative;
`,hh=n.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: none;
  border: none;
  color: ${A.colors.textDark};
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
    font-size: ${A.fontSizes.iconLarge};
  }

  &:hover {
    background-color: ${A.colors.buttonHover};
    color: ${A.colors.text};
  }
`,gh=n.h2`
  margin: 0 0 1rem 0;
  font-size: ${A.fontSizes.h3};
  color: ${A.colors.text};
  padding-right: 3rem;
`,_h=n.p`
  margin: 0 0 1.5rem 0;
  font-size: ${A.fontSizes.base};
  color: ${A.colors.textDark};
  line-height: 1.5;
`,vh=n.div`
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
`,yh=n.label`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  user-select: none;
  font-family: ${A.fonts.body};
  font-size: ${A.fontSizes.base};
  color: ${A.colors.text};
`,bh=n.input`
  opacity: 0;
  width: 0;
  height: 0;
  position: absolute;
`,xh=n.span`
  position: relative;
  display: inline-block;
  width: 44px;
  height: 22px;
  background-color: ${e=>e.$checked?A.colors.accent:A.colors.backgroundLighter};
  border: 1px solid ${A.colors.border};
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
    background-color: ${A.colors.white};
    border-radius: 50%;
    transition: transform 0.2s ease;
    transform: ${e=>e.$checked?`translateX(22px)`:`translateX(0)`};
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
  }
`,Sh=n.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 1.5rem 0;
  color: ${A.colors.textDark};
`,Ch=n.div`
  width: 20px;
  height: 20px;
  border: 2px solid ${A.colors.border};
  border-top: 2px solid ${A.colors.accent};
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
`,wh=n.p`
  color: ${A.colors.error};
  font-size: ${A.fontSizes.sm};
  margin: 1rem 0;
  padding: 0.75rem;
  background-color: ${A.colors.errorDark}22;
  border: 1px solid ${A.colors.error};
  border-radius: 6px;
`,Th=n.p`
  color: ${A.colors.textDarker};
  font-size: ${A.fontSizes.sm};
  margin: 1rem 0;
  font-style: italic;
`,Eh=n.div`
  max-height: 200px;
  overflow-y: auto;
  border: 1px solid ${A.colors.border};
  border-radius: 6px;
  background-color: ${A.colors.backgroundLighter};
  margin: 1rem 0 1.5rem 0;
  padding: 0.5rem;
`,eg=n.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem;
  border-radius: 4px;
  transition: background-color 0.15s ease;

  &:hover {
    background-color: ${A.colors.backgroundLight};
  }
`,tg=n.input`
  cursor: pointer;
  width: 16px;
  height: 16px;
  accent-color: ${A.colors.accent};
`,ng=n.label`
  cursor: pointer;
  flex: 1;
  color: ${A.colors.text};
  font-size: ${A.fontSizes.sm};
  user-select: none;
`,rg=n.span`
  font-size: ${A.fontSizes.xs};
  font-weight: ${A.fontWeights.bold};
  padding: 2px 6px;
  border-radius: 4px;
  text-transform: uppercase;
  color: ${A.colors.white};
  background-color: ${e=>{switch(e.$type){case`footprint`:return A.colors.badgeFootprint;case`outline`:return A.colors.badgeOutline;case`template`:return A.colors.badgeTemplate;default:return A.colors.border}}};
`,ig=n.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  background-color: ${A.colors.accent};
  border: none;
  border-radius: 6px;
  padding: 0.75rem 1.5rem;
  color: ${A.colors.white};
  font-family: ${A.fonts.body};
  font-size: ${A.fontSizes.base};
  font-weight: ${A.fontWeights.semiBold};
  cursor: pointer;
  transition:
    background-color 0.15s ease-in-out,
    transform 0.15s ease-in-out;
  margin-top: 1rem;

  &:hover {
    background-color: ${A.colors.accentDark};
  }

  &:active {
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,ag=n.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: stretch;
`,og=n.div`
  display: flex;
  justify-content: center;
  width: 100%;

  @media (min-width: 500px) {
    width: auto;
  }
`,sg=n.input`
  flex: 1;
  background-color: ${A.colors.backgroundLighter};
  border: 1px solid ${A.colors.border};
  border-radius: 6px;
  padding: 0.75rem 1rem;
  color: ${A.colors.text};
  font-family: ${A.fonts.body};
  font-size: ${A.fontSizes.base};
  outline: none;
  transition: border-color 0.15s ease-in-out;

  &:focus {
    border-color: ${A.colors.accent};
  }

  &::selection {
    background-color: ${A.colors.accent};
    color: ${A.colors.white};
  }
`,cg=n.button`
  white-space: nowrap;
  flex-shrink: 0;
  width: 125px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  background-color: ${A.colors.accent};
  border: none;
  border-radius: 6px;
  padding: 0.75rem 1rem;
  color: ${A.colors.white};
  font-family: ${A.fonts.body};
  font-size: ${A.fontSizes.base};
  cursor: pointer;
  transition:
    background-color 0.15s ease-in-out,
    transform 0.15s ease-in-out;

  .material-symbols-outlined {
    font-size: ${A.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${A.colors.accentDark};
  }

  &:active {
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,lg=async(e,t)=>{try{await navigator.clipboard.writeText(e),t()}catch(n){N.error(`Failed to copy shareable URI to clipboard:`,n);try{let n=document.createElement(`textarea`);n.value=e,n.style.position=`fixed`,n.style.opacity=`0`,document.body.appendChild(n),n.select();let r=document.execCommand(`copy`);if(document.body.removeChild(n),!r){F(`The browser rejected the copy command`,!1,`share_dialog`,`SHARE_LINK_COPY_FAILED`);return}t()}catch(e){F(e instanceof Error?e:String(e),!1,`share_dialog`,`SHARE_LINK_COPY_FAILED`)}}},ug=({config:e,injections:t,onClose:n,"data-testid":r})=>{let i=O.useMemo(()=>t||[],[t]),[a,o]=O.useState(1),[s,c]=O.useState(!0),[l,u]=O.useState(!1),[d,f]=O.useState(null),[p,m]=O.useState(``),[h,g]=O.useState([]),[_,v]=O.useState(!1),[y,b]=un(2500),x=O.useRef(null);O.useEffect(()=>{if(!s||_||i.length===0||a!==1)return;u(!0),f(null);let t=is();if(!t){f(`Could not initialize background worker.`),F(`The browser cannot start a worker`,!1,`share_dialog`,`GENERATION_WORKER_FAILED`),u(!1);return}let n=ns(t,`share-analysis-`),r=e=>{if(e.type===`success`){let{footprints:t,templates:n,outlines:r}=dh(e.results?.canonical),a=i.filter(ap).map(([e,i,a])=>{let o;return o=e===`footprint`?t.has(i):e===`template`?n.has(i):e!==`outline`||r.has(i),{type:e,name:i,content:a,checked:o,isEligible:o}}).filter(e=>e.isEligible).map(({type:e,name:t,content:n,checked:r})=>({type:e,name:t,content:n,checked:r}));g(a),v(!0)}else{let t=e.error||`Failed to analyze configuration.`;f(t),F(t,!1,`share_dialog`,e.code)}u(!1),n.dispose()},o=e=>{e instanceof K&&e.reason===`cancelled`||(f(`Worker encountered an error during analysis.`),F(e instanceof Error?e.message:String(e),!1,`share_dialog`,`GENERATION_WORKER_FAILED`),u(!1),n.dispose())},{response:c}=n.request({type:`generate`,inputConfig:e,injectionInput:i,options:{debug:!0}});return c.then(r,o),n.dispose},[s,_,i,e,a]);let S=O.useRef(0);S.current=s?h.filter(e=>e.checked).length:0;let C=O.useCallback(e=>{b(),P(`share_link_copied`,{has_injections:S.current>0,injections_count:S.current,source:e})},[b]);O.useEffect(()=>{a===2&&p&&lg(p,()=>C(`auto`))},[p,a,C]),O.useEffect(()=>{let e=e=>{e.key===`Escape`&&n()};return window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`keydown`,e)}},[n]),O.useEffect(()=>{a===2&&x.current&&(x.current.focus(),x.current.select())},[a]);let w=e=>{g(t=>t.map((t,n)=>n===e?{...t,checked:!t.checked}:t))};return k.jsx(ph,{"data-testid":r,onClick:e=>{e.target===e.currentTarget&&n()},children:k.jsxs(mh,{"data-testid":r&&`${r}-box`,onClick:e=>e.stopPropagation(),children:[k.jsx(hh,{onClick:n,"data-testid":r&&`${r}-close`,"aria-label":`Close dialog`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})}),a===1?k.jsxs(k.Fragment,{children:[k.jsx(gh,{children:`Share Configuration`}),k.jsx(_h,{children:`Configure what content should be included when sharing your keyboard design.`}),k.jsx(vh,{children:k.jsxs(yh,{htmlFor:`include-libraries-toggle`,children:[k.jsx(bh,{id:`include-libraries-toggle`,type:`checkbox`,checked:s,onChange:e=>{let t=e.target.checked;c(t),t||(u(!1),f(null))},"aria-label":`Include custom libraries`}),k.jsx(xh,{$checked:s}),k.jsx(`span`,{children:`Include custom libraries`})]})}),s&&k.jsxs(k.Fragment,{children:[l&&k.jsxs(Sh,{children:[k.jsx(Ch,{}),k.jsx(`span`,{children:`Analyzing configuration...`})]}),d&&k.jsx(wh,{children:d}),!l&&!d&&i.length===0&&k.jsx(Th,{children:`No custom libraries loaded.`}),!l&&!d&&i.length>0&&h.length===0&&k.jsx(Th,{children:`No custom footprints or libraries are used in this configuration.`}),!l&&!d&&h.length>0&&k.jsx(Eh,{children:h.map((e,t)=>k.jsxs(eg,{children:[k.jsx(tg,{id:`injection-${e.name}`,type:`checkbox`,checked:e.checked,onChange:()=>w(t),"aria-label":e.name}),k.jsx(rg,{$type:e.type,children:e.type}),k.jsx(ng,{htmlFor:`injection-${e.name}`,children:e.name})]},`${e.type}-${e.name}`))})]}),k.jsx(og,{children:k.jsx(ig,{onClick:()=>{let t=s?h.filter(e=>e.checked):[],n=lh({config:e,injections:t.length>0?t.map(e=>[e.type,e.name,e.content]):void 0});m(n),o(2)},disabled:l,children:`Share`})})]}):k.jsxs(k.Fragment,{children:[k.jsx(gh,{children:`Shareable Configuration Link`}),k.jsx(_h,{children:`Share this link with others to let them view and use your keyboard configuration, including all of your custom footprints.`}),k.jsxs(ag,{children:[k.jsx(sg,{ref:x,type:`text`,value:p,readOnly:!0,"data-testid":r&&`${r}-input`,"aria-label":`Share link`}),k.jsx(og,{children:k.jsxs(cg,{onClick:()=>{lg(p,()=>C(`button`))},"data-testid":r&&`${r}-copy`,"aria-label":y?`Link copied`:`Copy link`,children:[k.jsx(`span`,{className:`material-symbols-outlined`,children:y?`check`:`content_copy`}),y?`Link copied`:`Copy link`]})})]})]})]})})},dg=({report:e,onAccept:t,onCancel:n,"data-testid":r})=>k.jsx(fg,{"data-testid":r,children:k.jsxs(pg,{"data-testid":r&&`${r}-box`,children:[k.jsx(mg,{children:`Version Compatibility Warning`}),k.jsx(hg,{children:`The shared link was created under a different environment. You may experience compatibility issues.`}),k.jsxs(gg,{children:[e.guiWarning&&k.jsxs(_g,{"data-testid":r&&`${r}-gui-warning`,children:[k.jsxs(vg,{children:[`GUI Version Mismatch`,k.jsx(yg,{"data-testid":`gui-mismatch-badge`,children:`Mismatch`})]}),k.jsxs(bg,{children:[`The shared link was created with a newer version of the GUI (`,k.jsxs(`strong`,{children:[`v`,e.guiWarning.shared]}),`) than your current version (`,k.jsxs(`strong`,{children:[`v`,e.guiWarning.current]}),`). Some interface options or features may not function as expected.`]})]}),e.ergogenWarning&&k.jsxs(_g,{"data-testid":r&&`${r}-ergogen-warning`,children:[k.jsxs(vg,{children:[`Ergogen Version Mismatch`,k.jsx(yg,{"data-testid":`ergogen-mismatch-badge`,children:`Mismatch`})]}),k.jsxs(bg,{children:[`The shared link was created with a newer version of Ergogen (`,k.jsx(`strong`,{children:e.ergogenWarning.shared}),`) than your current version (`,k.jsx(`strong`,{children:e.ergogenWarning.current}),`). Some features or syntax might not be supported.`]})]}),e.customErgogenWarning&&k.jsxs(_g,{"data-testid":r&&`${r}-custom-ergogen-warning`,children:[k.jsxs(vg,{children:[`Custom Ergogen Version Used`,k.jsx(yg,{"data-testid":`custom-version-badge`,children:`Custom`})]}),k.jsxs(bg,{children:[`The shared link was created using a custom version of Ergogen:`,` `,k.jsx(`strong`,{children:e.customErgogenWarning.shared}),`.`,k.jsx(`br`,{}),`You can investigate the repository used here:`,k.jsx(`br`,{}),k.jsx(xg,{href:e.customErgogenWarning.url,target:`_blank`,rel:`noopener noreferrer`,"data-testid":r&&`${r}-custom-repo-link`,children:e.customErgogenWarning.label})]})]})]}),k.jsxs(Sg,{children:[k.jsx(wg,{onClick:n,size:`medium`,"data-testid":r&&`${r}-cancel`,"aria-label":`Cancel configuration loading`,children:`Cancel`}),k.jsx(Cg,{onClick:t,size:`medium`,"data-testid":r&&`${r}-accept`,"aria-label":`Accept and load configuration`,children:`Accept and Load`})]})]})}),fg=n.div`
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
`,pg=n.div`
  background-color: ${A.colors.backgroundLight};
  border: 1px solid ${A.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 550px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,mg=n.h2`
  margin: 0 0 0.5rem 0;
  font-size: ${A.fontSizes.h3};
  color: ${A.colors.error};
`,hg=n.p`
  margin: 0 0 1.5rem 0;
  font-size: ${A.fontSizes.base};
  color: ${A.colors.textDarker};
  line-height: 1.4;
`,gg=n.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
`,_g=n.div`
  background-color: ${A.colors.backgroundLighter};
  border-left: 4px solid ${A.colors.warningDark};
  padding: 1rem;
  border-radius: 4px;
`,vg=n.div`
  font-size: ${A.fontSizes.base};
  font-weight: ${A.fontWeights.bold};
  color: ${A.colors.warningDark};
  margin-bottom: 0.25rem;
`,yg=n.span`
  background-color: ${A.colors.warningDark};
  color: ${A.colors.white};
  font-size: 10px;
  padding: 2px 6px;
  border-radius: 4px;
  margin-left: 8px;
  font-weight: ${A.fontWeights.semiBold};
  text-transform: uppercase;
  display: inline-block;
  vertical-align: middle;
`,bg=n.div`
  font-size: ${A.fontSizes.bodySmall};
  color: ${A.colors.textDark};
  line-height: 1.5;

  strong {
    color: ${A.colors.text};
  }
`,xg=n.a`
  display: inline-block;
  margin-top: 0.5rem;
  color: ${A.colors.accent};
  text-decoration: underline;
  word-break: break-all;

  &:hover {
    color: ${A.colors.accentSecondary};
  }
`,Sg=n.div`
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
`,Cg=n(Z)`
  background-color: ${A.colors.accent};
  color: ${A.colors.white};

  &:hover {
    background-color: ${A.colors.accentDark};
  }
`,wg=n(Z)`
  background-color: ${A.colors.backgroundLighter};
  color: ${A.colors.textDark};

  &:hover {
    background-color: ${A.colors.buttonHover};
  }
`,Tg=e(D()),Eg=(e,t)=>{let n=t.replace(/[/\\?%*:|"<>]/g,`_`)||`Untitled`,r=n,i=1;for(;e.has(r);)r=`${n}_${i}`,i++;return e.add(r),r},e_=(e,t)=>{let n=new Map;for(let r of t){let[t=`footprint`,i,a=``]=r;if(i===void 0)continue;let o=`footprints`;t===`outline`?o=`outlines`:t===`template`&&(o=`templates`);let s=e.folder(o);if(s){let e=i.split(`/`),r=e.pop(),c=s,l=o;for(let t of e){let e=`${l}/${t}`,r=n.get(e);r||(r=c.folder(t)||c,n.set(e,r)),c=r,l=e}r&&c.file(`${r}${re(t,a)}`,a)}}},t_=(e,t,n,r,i)=>{if(n.demo?.svg&&e.file(`demo.svg`,n.demo.svg),n.outlines){let t=null;for(let[i,a]of Object.entries(n.outlines))(r||!i.startsWith(`_`))&&(a.dxf||a.svg)&&(t||=e.folder(`outlines`))&&(a.dxf&&t.file(`${i}.dxf`,a.dxf),a.svg&&t.file(`${i}.svg`,a.svg))}if(n.pcbs&&Object.keys(n.pcbs).length>0){let t=e.folder(`pcbs`);if(t){for(let[e,r]of Object.entries(n.pcbs)){let n=e.endsWith(`.kicad_pcb`)?e:`${e}.kicad_pcb`;t.file(n,r)}if(r){for(let[e,r]of Object.entries(n.pcbDsns??{}))t.file(`${e}.dsn`,r);for(let[e,r]of Object.entries(n.pcbSess??{}))t.file(`${e}.ses`,r)}}}if(n.cases){let t=null;for(let[r,a]of Object.entries(n.cases)){let n=!!a.jscad,o=i&&!!a.stl;(n||o)&&(t||=e.folder(`cases`))&&(a.jscad&&t.file(`${r}.jscad`,a.jscad),o&&a.stl&&t.file(`${r}.stl`,a.stl))}}if(r){let r=e.folder(`debug`);if(r){r.file(`raw.txt`,t);for(let[e,t]of Object.entries(n))[`canonical`,`points`,`units`].includes(e)&&r.file(`${e}.yaml`,JSON.stringify(t,null,2))}}},n_=async(e,t)=>{fn(await e.generateAsync({type:`blob`,compression:`DEFLATE`,compressionOptions:{level:9}}),`${t}-${new Date().toISOString().replace(/[:.]/g,`-`).split(`T`)[0]}.zip`)},r_=async(e,t,n,r,i)=>{let a=new Tg.default;a.file(`config.yaml`,t);let o=a.folder(`outputs`);o&&t_(o,t,e,r,i),n&&n.length>0&&e_(a,n),await n_(a,`ergogen`)},i_=n.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`,a_=n.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  user-select: none;
  text-align: left;
`,o_=n.span`
  color: ${A.colors.text};
  font-size: ${A.fontSizes.base};
  font-weight: ${A.fontWeights.semiBold};
`,s_=n.span`
  color: ${A.colors.textDarker};
  font-size: ${A.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,c_=n(s_)`
  color: ${A.colors.warningDark};
`,l_=n.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,u_=({isAvailable:e,isInstalled:t,isInstalling:n,onInstall:r})=>{let i,a;return t?(i=k.jsx(s_,{children:`The application is installed and available offline.`}),a=k.jsx(Z,{size:`sm`,disabled:!0,"data-testid":`pwa-installed-button`,children:`Installed`})):e?(i=k.jsx(s_,{children:`Install the app locally to access it offline without network connectivity.`}),a=n?k.jsx(Z,{size:`sm`,disabled:!0,"data-testid":`pwa-installing-button`,children:`Installing...`}):k.jsx(Z,{size:`sm`,onClick:r,"data-testid":`pwa-install-button`,children:`Install App`})):(i=k.jsx(c_,{children:`PWA installation is not supported by your browser or environment.`}),a=k.jsx(Z,{size:`sm`,disabled:!0,"data-testid":`pwa-unavailable-button`,children:`Unavailable`})),k.jsxs(i_,{children:[k.jsxs(a_,{children:[k.jsx(o_,{children:`Offline App`}),i]}),k.jsx(l_,{children:a})]})},d_=n.h4`
  font-size: ${A.fontSizes.sm};
  font-weight: ${A.fontWeights.semiBold};
  color: ${A.colors.textDarker};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 1.5rem 0.5rem 0.5rem 0.5rem;

  &:first-of-type {
    margin-top: 0.5rem;
  }
`,f_=n.div`
  background-color: ${A.colors.backgroundLight};
  border: 1px solid ${A.colors.border};
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  margin-bottom: 1rem;
  width: 100%;

  & > div {
    border-bottom: 1px solid ${A.colors.border};
    &:last-child {
      border-bottom: none;
    }
  }
`,p_=[{key:`trackWidthMm`,label:`Track width`},{key:`clearanceMm`,label:`Clearance`},{key:`viaDiameterMm`,label:`Via diameter`},{key:`viaDrillMm`,label:`Via drill`},{key:`edgeClearanceMm`,label:`Edge clearance`},{key:`holeClearanceMm`,label:`Hole clearance`},{key:`minNeckWidthMm`,label:`Min neck width`},{key:`minTrackWidthMm`,label:`Min track width`},{key:`minClearanceMm`,label:`Min clearance`},{key:`minViaDiameterMm`,label:`Min via diameter`},{key:`minViaDrillMm`,label:`Min via drill`}],m_=[{key:`maxPasses`,label:`Max passes`,min:1,max:2e3},{key:`timeLimitSeconds`,label:`Time limit (s)`,min:10,max:1800},{key:`seed`,label:`Seed`,min:0,max:0x7fffffff}],h_=e=>{let t=e.toFixed(2);return Number(t)===e?t:String(e)},g_=e=>({...Object.fromEntries(p_.map(({key:t})=>[t,h_(e[t])])),...Object.fromEntries(m_.map(({key:t})=>[t,String(e[t])])),extraRulesJson:e.extraRulesJson}),__=e=>e.trim()===``?NaN:Number(e),v_=e=>Math.round(e*1e3),y_=e=>{let t={},n={};for(let{key:r,label:i}of p_){let a=__(e[r]);Number.isFinite(a)&&v_(a)>=1?n[r]=a:t[r]=`${i} must be a number of at least 0.001 mm.`}for(let{key:r,label:i,min:a,max:o}of m_){let s=__(e[r]);Number.isInteger(s)&&s>=a&&s<=o?n[r]=s:t[r]=`${i} must be a whole number from ${a} to ${o}.`}let{viaDrillMm:r,viaDiameterMm:i,minViaDrillMm:a,minViaDiameterMm:o}=n;r!==void 0&&i!==void 0&&v_(r)>=v_(i)&&(t.viaDrillMm=`The via drill must be smaller than the via diameter.`),a!==void 0&&o!==void 0&&v_(a)>=v_(o)&&(t.minViaDrillMm=`The min via drill must be smaller than the min via diameter.`);let{minNeckWidthMm:s,trackWidthMm:c}=n;s!==void 0&&c!==void 0&&s>c&&(t.minNeckWidthMm=`The min neck width must not be wider than the track width.`);let l=io(e.extraRulesJson).error;return l!==void 0&&(t.extraRulesJson=l),Object.keys(t).length>0?{errors:t}:{settings:{...n,extraRulesJson:e.extraRulesJson},errors:t}},b_=n.p`
  margin: 0;
  padding: 0.75rem 1rem 0;
  color: ${A.colors.textDarker};
  font-size: ${A.fontSizes.sm};
  line-height: 1.4;
`,x_=n.h5`
  margin: 0;
  padding: 0.75rem 1rem 0;
  color: ${A.colors.text};
  font-size: ${A.fontSizes.sm};
  font-weight: ${A.fontWeights.semiBold};
`,S_=n.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
  gap: 0.75rem;
  padding: 0.5rem 1rem 0;
`,C_=n.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
`,w_=n.label`
  color: ${A.colors.textDark};
  font-size: ${A.fontSizes.sm};
`,T_=`
  box-sizing: border-box;
  width: 100%;
  padding: 0.35rem 0.5rem;
  border-radius: 4px;
  border: 1px solid ${A.colors.border};
  background-color: ${A.colors.background};
  color: ${A.colors.text};
  font-size: ${A.fontSizes.bodySmall};

  &[aria-invalid='true'] {
    border-color: ${A.colors.error};
  }
`,E_=n.input`
  ${T_}
`,e1=n.textarea`
  ${T_}
  min-height: 6rem;
  font-family: ${A.fonts.code};
  resize: vertical;
`,t1=n.span`
  color: ${A.colors.error};
  font-size: ${A.fontSizes.sm};
`,n1=n.details`
  padding: 0.75rem 1rem 0;
  color: ${A.colors.textDark};
  font-size: ${A.fontSizes.sm};

  summary {
    cursor: pointer;
    color: ${A.colors.text};
    font-weight: ${A.fontWeights.semiBold};
  }

  ${C_} {
    margin-top: 0.5rem;
  }
`,r1=n.div`
  display: flex;
  justify-content: flex-end;
  padding: 0.75rem 1rem;
`,i1=n.button`
  background-color: ${A.colors.backgroundLighter};
  border: 1px solid ${A.colors.border};
  border-radius: 6px;
  color: ${A.colors.text};
  cursor: pointer;
  font-size: ${A.fontSizes.sm};
  padding: ${A.buttonSizes.small.padding};

  &:hover {
    background-color: ${A.colors.buttonHover};
  }
`,a1=({settings:e,onChange:t,onReset:n})=>{let[r,i]=O.useState(()=>g_(e)),a=O.useId(),{errors:o}=y_(r),s=(e,n)=>{let a={...r,[e]:n};i(a);let o=y_(a);o.settings&&t(o.settings)},c=()=>{i(g_(V)),n()},l=(e,t,n)=>{let i=`${a}-${e}`,c=`${i}-error`;return k.jsxs(C_,{children:[k.jsx(w_,{htmlFor:i,children:t}),k.jsx(E_,{id:i,type:`number`,inputMode:`decimal`,min:n.min,max:n.max,step:n.step,value:r[e],"aria-invalid":o[e]!==void 0,"aria-describedby":o[e]?c:void 0,onChange:t=>s(e,t.target.value)}),o[e]&&k.jsx(t1,{id:c,children:o[e]})]},e)},u=`${a}-extraRulesJson`;return k.jsxs(f_,{children:[k.jsx(b_,{children:`The rules of the routed tracks and vias. The defaults are the two-layer capabilities of JLCPCB.`}),k.jsx(x_,{children:`Rules (mm)`}),k.jsx(S_,{children:p_.map(({key:e,label:t})=>l(e,t,{min:.001,step:.01}))}),k.jsx(x_,{children:`Router`}),k.jsx(S_,{children:m_.map(({key:e,label:t,min:n,max:r})=>l(e,t,{min:n,max:r,step:1}))}),k.jsxs(n1,{children:[k.jsx(`summary`,{children:`Advanced rules (JSON)`}),k.jsxs(C_,{children:[k.jsx(w_,{htmlFor:u,children:`Autorouter rule options laid over the rules above`}),k.jsx(e1,{id:u,value:r.extraRulesJson,placeholder:`{"allowStackedVias": false}`,spellCheck:!1,"aria-invalid":o.extraRulesJson!==void 0,"aria-describedby":o.extraRulesJson?`${u}-error`:void 0,onChange:e=>s(`extraRulesJson`,e.target.value)}),o.extraRulesJson&&k.jsx(t1,{id:`${u}-error`,children:o.extraRulesJson})]})]}),k.jsx(r1,{children:k.jsx(i1,{type:`button`,onClick:c,children:`Reset to JLCPCB Defaults`})})]})},o1=({setConfigInput:e,className:t,"data-testid":n,"aria-label":r})=>{let i=O.useRef(null),a=B(e=>e.configInput),o=B(e=>e.activeConfigId),s=B(e=>e.isPreview),c=B(e=>e.documentVersion),l=O.useRef((0,ma.default)((t,n)=>{z().documentVersion===n&&e(t)},500)).current;O.useEffect(()=>()=>{l.cancel()},[l,o,s,c]),O.useEffect(()=>{if(i.current){if(i.current.hasTextFocus())return;let e=i.current.getValue();a!==e&&i.current.setValue(a)}},[a]);let u=O.useCallback(e=>{if(e===void 0)return;let t=z().documentVersion;la(e),l(e,t)},[l]);return k.jsx(`div`,{className:t,"data-testid":n,"aria-label":r,children:k.jsx(f,{height:`100%`,defaultLanguage:`yaml`,language:`yaml`,onChange:u,onMount:(t,n)=>{i.current=t,t.onDidBlurEditorText(()=>{l.flush()}),t.addAction({id:`generate-config`,label:`Generate`,keybindings:[n.KeyMod.CtrlCmd|n.KeyCode.Enter],run:()=>{let n=t.getValue();l.cancel(),la(n),e(n),P(`shortcut_used`,{action:`generate`}),q(n,np(),{pointsonly:!1,isManual:!0}).catch(G(L,`Failed to generate`))}})},defaultValue:a,theme:`ergogen-theme`},`${s?`preview`:o||`preview`}-${c}`)})},s1=e=>`/${e}`,c1=({alt:e=`Ergogen logo`,...t})=>k.jsx(`img`,{...t,src:s1(`ergogen.png`),alt:e}),l1=g(),u1=n.img`
  filter: invert();
  -webkit-user-drag: none;
  -khtml-user-drag: none;
  -moz-user-drag: none;
  -o-user-drag: none;
  user-drag: none;
`,d1=n(l1.PanZoom)`
  overflow: hidden;
  height: 100%;

  &:focus-visible {
    outline: none;
  }
`,f1=({svg:e,width:t,height:n,"aria-label":r,"data-testid":i})=>k.jsx(d1,{enableBoundingBox:!0,minZoom:.8,maxZoom:5,"aria-label":r,"data-testid":i,children:k.jsx(u1,{width:t||`100%`,height:n||`100%`,src:`data:image/svg+xml;utf8,${encodeURIComponent(e)}`,alt:`Ergogen SVG Output preview`,draggable:`false`})}),p1=n.div`
  height: 100%;
`,m1=({content:e,language:t,className:n,options:r,"aria-label":i,"data-testid":a})=>k.jsx(p1,{className:n,"aria-label":i,"data-testid":a,children:k.jsx(T,{height:`100%`,language:t,value:e,theme:`ergogen-theme`,options:r||{readOnly:!0}})}),h1=`modulepreload`,g1={},_1={},v1=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},y1=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e){return`/`+e}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return v1(g1,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?_1[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:h1,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete _1[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(_1[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},b1=O.lazy(()=>y1(()=>import(`./PcbPreview-DZ2WuzfO.js`),__vite__mapDeps([0,1,2]))),x1=O.lazy(()=>y1(()=>import(`./StlPreview-BRrteypD.js`),__vite__mapDeps([3,1,2,4]))),S1=n.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: 100%;
  background-color: ${A.colors.background};
`,C1=n(c1)`
  width: 96px;
  height: 96px;
  opacity: 0.12;
  filter: grayscale(100%);
  -webkit-user-drag: none;
  user-drag: none;
`,w1=n.span`
  color: ${A.colors.textDarkest};
  font-size: ${A.fontSizes.sm};
  margin-top: 1rem;
  font-family: ${A.fonts.body};
  user-select: none;
`,T1=()=>k.jsxs(S1,{children:[k.jsx(C1,{alt:`Ergogen Logo`,draggable:`false`}),k.jsx(w1,{children:`Loading preview...`})]}),E1=({previewExtension:e,previewContent:t,previewKey:n,width:r=`100%`,height:i=`100%`,className:a,"data-testid":o,"aria-label":s})=>!t||typeof t==`string`&&t===``||t instanceof ArrayBuffer&&t.byteLength===0||ArrayBuffer.isView(t)&&t.byteLength===0?k.jsx(S1,{className:a,"data-testid":o,"aria-label":s,children:k.jsx(C1,{alt:`Ergogen Logo`,draggable:`false`})}):k.jsx(`div`,{className:a,"data-testid":o,"aria-label":s,children:(e=>{switch(e){case`svg`:return k.jsx(f1,{svg:t,width:r,height:i,"aria-label":s||`SVG preview for ${n}`,"data-testid":o&&`${o}-svg`});case`yaml`:return k.jsx(m1,{language:`yaml`,content:t,"aria-label":s||`YAML preview for ${n}`,"data-testid":o&&`${o}-yaml`});case`txt`:return k.jsx(m1,{language:`text`,content:t,"aria-label":s||`Text preview for ${n}`,"data-testid":o&&`${o}-txt`});case`dsn`:case`ses`:return k.jsx(m1,{language:`text`,content:t,"aria-label":s||`Text preview for ${n}`});case`jscad`:return k.jsx(m1,{language:`javascript`,content:t,"aria-label":s||`JSCAD code preview for ${n}`,"data-testid":o&&`${o}-jscad-text`});case`kicad_pcb`:return k.jsx(O.Suspense,{fallback:k.jsx(T1,{}),children:k.jsx(b1,{pcb:t,"aria-label":s||`PCB preview for ${n}`,"data-testid":o&&`${o}-pcb`})});case`stl`:return k.jsx(O.Suspense,{fallback:k.jsx(T1,{}),children:k.jsx(x1,{stl:t,"aria-label":s||`STL preview for ${n}`,"data-testid":o&&`${o}-stl`})});default:return`No preview available`}})(e)}),e0=n.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${A.colors.accentSecondary};
  border-radius: 6px;
  padding: 0 0.5em;
  margin-left: 1em;
  font-family: ${A.fonts.body};
  font-size: ${A.fontSizes.bodySmall};
  height: 1.7em;
  min-width: 2.2em;
  color: ${A.colors.white};
  box-sizing: border-box;
  user-select: none;
`,t0=n.div`
  width: 100%;
  height: 3em;
  display: none;
  align-items: center;
  border-bottom: 1px solid ${A.colors.border};
  flex-direction: row;
  gap: 10px;
  padding: 0 1rem;
  flex-shrink: 0;

  @media (max-width: 639px) {
    display: flex;
    padding: 0 0.5rem;
  }
`,n0=n.div`
  flex-grow: 1;
`,r0=n(ah)`
  display: none;

  @media (max-width: 475px) {
    display: flex;
  }
`,i0=n.button`
  background-color: ${A.colors.accentSecondary};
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
  font-family: ${A.fonts.body};
  padding: 8px 12px !important;

  .material-symbols-outlined {
    font-size: ${A.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${A.colors.accentDark};
  }
`,a0=n.div`
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  width: 100%;
  flex-grow: 1;
`,o0=n.div`
  display: flex;
  gap: 10px;
  align-items: stretch;
  padding: 10px;

  @media (max-width: 639px) {
    display: none;
  }
`,s0=n.div`
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  height: 100%;
  overflow: hidden;
  padding: 0;
`,c0=n(E1)`
  height: 100%;
`,l0=n.div`
  height: 100%;
  overflow-y: auto;
`,u0=O.memo(n(o1)`
  position: relative;
  flex-grow: 1;
  min-height: 0;
`),d0=n.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
`,f0=n.div`
  height: 100%;
  overflow-y: auto;
  padding: 0.5rem;

  @media (min-width: 640px) {
    padding: 1rem;
  }
`,p0=n.p`
  margin: 0;
  padding: 0 1rem 0.75rem;
  color: ${A.colors.textDarker};
  font-size: ${A.fontSizes.sm};
  line-height: 1.4;
`,m0=n.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (min-width: 640px) {
    display: none;
  }
`,h0=n.button`
  background: none;
  border: none;
  color: ${A.colors.textDark};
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
    font-size: ${A.fontSizes.iconLarge};
  }

  &:hover {
    background-color: ${A.colors.buttonHover};
    color: ${A.colors.text};
  }

  @media (min-width: 640px) {
    display: none;
  }
`,g0=n.div`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100%;
  display: flex;
  flex-direction: row;

  @media (max-width: 639px) {
    width: ${e=>e.$fullWidth?`100%`:`auto`};
  }
`,_0=n.div`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100%;
`,v0=n.div`
  display: flex;
  height: 100%;
  min-height: 0;
  width: 100%;
`,y0=({pwaState:e})=>{let[t,n]=U(`debug`),[r,i]=U(`autoGen`),[a,o]=U(`autoGen3D`),[s,c]=U(`kicanvasPreview`),[l,u]=U(`stlPreview`),[d]=U(`autorouting`),[f,p]=U(`autoroutingSettings`),[m,h]=U(`sendUsageMetrics`);return k.jsxs(d0,{children:[k.jsx(d_,{children:`General`}),k.jsxs(f_,{children:[k.jsx(wa,{optionId:`autogen`,label:`Auto-generate`,description:`Automatically generate new outputs and update previews on changes.`,setSelected:i,checked:r,"aria-label":`Enable auto-generate`}),k.jsx(wa,{optionId:`autogen3d`,label:`Auto-generate PCB & 3D`,description:`Build 3D models and PCB files during generation (can be slow).`,setSelected:o,checked:a,"aria-label":`Enable auto-generate PCB and 3D (slow)`}),k.jsx(wa,{optionId:`debug`,label:`Debug`,description:`Include debug files in the outputs.`,setSelected:n,checked:t,"aria-label":`Enable debug mode`})]}),k.jsx(d_,{children:`Previews`}),k.jsxs(f_,{children:[k.jsx(wa,{optionId:`kicanvasPreview`,label:`KiCad Preview`,description:`Render interactive PCB layouts using KiCanvas.`,setSelected:c,checked:s,"aria-label":`Enable KiCad preview`}),k.jsx(wa,{optionId:`stlPreview`,label:`STL Preview`,description:`Render 3D preview of generated cases.`,setSelected:u,checked:l,"aria-label":`Enable STL preview`})]}),k.jsx(d_,{children:`Experimental`}),k.jsxs(f_,{children:[k.jsx(wa,{optionId:`autorouting`,label:`Autorouting`,description:`Route the tracks of a KiCad 8 PCB in your browser, on demand, with the Autoroute button of the PCB in Outputs.`,setSelected:dm,checked:d,"aria-label":`Enable autorouting (experimental)`}),d&&!a&&k.jsx(p0,{children:`With Auto-generate PCB & 3D off, PCBs to route come only from Generate.`})]}),d&&k.jsx(a1,{settings:f,onChange:p,onReset:()=>p(V)}),k.jsx(d_,{children:`Privacy`}),k.jsx(f_,{children:k.jsx(wa,{optionId:`sendUsageMetrics`,label:`Send Usage Metrics`,description:`Help improve Ergogen Web UI by sharing usage statistics and telemetry. Your configs are not sent.`,setSelected:h,checked:m,disabled:!1,"aria-label":`Send usage metrics`})}),e&&k.jsxs(k.Fragment,{children:[k.jsx(d_,{children:`Offline`}),k.jsx(f_,{children:k.jsx(u_,{isAvailable:e.isAvailable,isInstalled:e.isInstalled,isInstalling:e.isInstalling,onInstall:e.onInstall})})]})]})},b0=({pwaState:e})=>{let[t,n]=O.useState({key:`demo.svg`,extension:`svg`,content:``}),[r,i]=O.useState(!1),a=e=>{n(e),_||Q({showDownloads:!1})},[o,s]=O.useState({key:-1,type:``,name:``,content:``}),[c,l]=O.useState(!1),[u,d]=O.useState(window.innerWidth<=639),{results:f}=cf(gl(e=>e.results)),p=gl(e=>e.resultsVersion),m=gl(oc),h=dp(),g=Tm(e=>e.showSettings),_=Tm(e=>e.showConfig),v=Tm(e=>e.showDownloads),[y]=U(`debug`),[b]=U(`stlPreview`);O.useEffect(()=>{let e=()=>{d(window.innerWidth<=639)};return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),ee(rh()?`meta+enter`:`ctrl+enter`,e=>{(e?.target)?.closest?.(`.monaco-editor`)||(P(`shortcut_used`,{action:`generate`}),q(z().realtimeConfigInput,np(),{pointsonly:!1,isManual:!0}).catch(G(L,`Failed to generate`)))},{enableOnFormTags:!0,preventDefault:!0,ignoreEventWhen:e=>!!e.target?.closest?.(`.monaco-editor`)}),O.useEffect(()=>{if(o.key===-1||o.name===``||o.content===``)return;let e=[o.type,o.name,o.content],t=[];Array.isArray(h)&&(t=[...h]);let n=t.length;if(n===0||n===o.key)t.push(e),o.key!==n&&s({...o,key:n});else{let n=t[o.key];if(!n||n[0]===o.type&&n[1]===o.name&&n[2]===o.content)return;t=t.map((t,n)=>n===o.key?e:t)}ip(t)},[h,o]);let x=pa(),S=nh(f,t.key,t.extension,x),C=O.useRef(null),w=!!f;O.useEffect(()=>{if(!w){C.current=null;return}if(!S.key||!S.extension)return;let e=`${S.key}|${S.extension}`;C.current!==e&&(C.current=e,P(`preview_loaded`,{preview_type:S.extension,preview_kind:(e=>eh.get(e)??th.find(([t])=>e.startsWith(t))?.[1]??`other`)(S.key)}))},[S.key,S.extension,w]);let T=e=>{let t={...o,name:e.target.value};s(t)},E=e=>{if(Array.isArray(h)){if(P(`injection_deleted`,{injection_type:Tt(e.type)}),ip([...h].filter((t,n)=>n!==e.key)),o.key===e.key)s({key:-1,type:``,name:``,content:``});else if(o.key>=e.key){let e={...o,key:o.key-1};s(e)}}},D=()=>{P(`download_button_clicked`,{download_type:`yaml`,source:`editor`}),fn(new Blob([z().realtimeConfigInput],{type:`text/yaml`}),`config.yaml`)},te=()=>{x&&(P(`share_button_clicked`,{has_injections:!!h?.length,injections_count:h?.length||0,source:`subheader`}),i(!0))},ne=()=>{f&&x&&!m&&(P(`archive_single_downloaded`,{has_injections:!!h?.length,injections_count:h?.length||0,stored_configs_count:z().configs.length,source:`subheader`}),r_(f,x,h,y,b).catch(G(L,`Failed to create the archive`)))},re=()=>{q(x,h,{pointsonly:!1,isManual:!0}).catch(G(L,`Failed to generate`))};return k.jsxs(k.Fragment,{children:[r&&k.jsx(ug,{config:x,injections:h||[],onClose:()=>i(!1)}),k.jsxs(s0,{children:[!g&&k.jsxs(t0,{children:[k.jsx(ah,{className:_?`active`:``,onClick:()=>Q({showConfig:!0}),"aria-label":`Show configuration panel`,"data-testid":`mobile-config-button`,children:`Config`}),k.jsx(ah,{className:_?``:`active`,onClick:()=>Q({showConfig:!1}),"aria-label":`Show outputs panel`,"data-testid":`mobile-outputs-button`,children:`Outputs`}),k.jsx(n0,{}),_&&k.jsxs(k.Fragment,{children:[k.jsx(i0,{onClick:re,"aria-label":`Generate configuration`,"data-testid":`mobile-generate-button`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`refresh`})}),k.jsx(r0,{onClick:te,disabled:!x,"aria-label":`Share configuration`,"data-testid":`mobile-share-button`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`share`})}),k.jsx(ah,{onClick:D,"aria-label":`Download configuration`,"data-testid":`mobile-download-button`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`download`})})]}),!_&&k.jsxs(k.Fragment,{children:[k.jsx(r0,{onClick:ne,disabled:m,"aria-label":`Download archive of all generated files`,"data-testid":`mobile-download-outputs-button`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`archive`})}),k.jsx(ah,{onClick:()=>Q({showDownloads:!v}),"aria-label":v?`Hide downloads panel`:`Show downloads panel`,"data-testid":`mobile-downloads-toggle-button`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:v?`expand_content`:`collapse_content`})})]})]}),k.jsx(v0,{children:g?k.jsxs(k.Fragment,{children:[k.jsx(sm,{initialWidth:Math.max(350,window.innerWidth*.15),minWidth:150,maxWidth:`70%`,side:`left`,"data-testid":`settings-panel`,style:{display:c&&u?`none`:void 0},children:k.jsxs(f0,{children:[k.jsx(y0,{pwaState:e}),k.jsx(om,{setInjectionToEdit:s,deleteInjection:E,injectionToEdit:o,setConfigInput:hm,generateNow:q,onInjectionSelect:()=>l(!0),"data-testid":`injections-container`})]})}),k.jsx(g0,{$fullWidth:c&&u,children:k.jsxs(a0,{children:[u&&k.jsxs(m0,{children:[k.jsxs(Ep,{as:`h4`,style:{marginTop:0},children:[o.type?o.type.charAt(0).toUpperCase()+o.type.slice(1):`Footprint`,` `,`name`]}),k.jsx(h0,{onClick:()=>{l(!1),s({key:-1,type:``,name:``,content:``})},"aria-label":`Close editor`,"data-testid":`mobile-editor-close`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})})]}),!u&&k.jsxs(Ep,{as:`h4`,children:[o.type?o.type.charAt(0).toUpperCase()+o.type.slice(1):`Footprint`,` `,`name`]}),k.jsx(ih,{value:o.name,onChange:T,disabled:o.key===-1,"aria-label":`${o.type?o.type.charAt(0).toUpperCase()+o.type.slice(1):`Footprint`} name`,"data-testid":`footprint-name-input`}),k.jsxs(Ep,{as:`h4`,children:[o.type?o.type.charAt(0).toUpperCase()+o.type.slice(1):`Footprint`,` `,`code`]}),k.jsx(ie,{injection:o,setInjection:s,options:{readOnly:o.key===-1}})]})})]}):k.jsxs(k.Fragment,{children:[_&&k.jsx(sm,{initialWidth:Math.max(200,window.innerWidth*.33),minWidth:250,maxWidth:`60%`,side:`left`,"data-testid":`config-panel`,children:k.jsxs(a0,{children:[k.jsx(u0,{setConfigInput:hm,"data-testid":`config-editor`}),k.jsxs(o0,{children:[k.jsx(Tf,{onClick:re,"aria-label":`Generate configuration`,"data-testid":`generate-button`,children:k.jsxs(`span`,{style:{display:`flex`,alignItems:`center`,width:`100%`,justifyContent:`center`},children:[k.jsx(`span`,{children:`Generate`}),k.jsx(e0,{children:k.jsx(k.Fragment,{children:k.jsxs(`span`,{children:[rh()?`⌘`:`Ctrl`,`\xA0⏎`]})})})]})}),k.jsx(ah,{onClick:D,"aria-label":`Download configuration`,"data-testid":`download-config-button`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`download`})})]})]})}),k.jsx(g0,{$fullWidth:!_,children:v?k.jsxs(k.Fragment,{children:[k.jsx(_0,{children:k.jsx(c0,{"data-testid":`${S.key}-file-preview`,previewExtension:S.extension,previewKey:`${S.key}-${p}`,previewContent:S.content})}),k.jsx(sm,{initialWidth:Math.max(150,window.innerWidth*.15),minWidth:105,maxWidth:`30%`,side:`right`,"data-testid":`downloads-panel`,children:k.jsx(l0,{children:k.jsx(mf,{setPreview:a,previewKey:S.key,"data-testid":`downloads-container`})})})]}):k.jsx(_0,{children:k.jsx(c0,{"data-testid":`${S.key}-file-preview`,previewExtension:S.extension,previewKey:`${S.key}-${p}`,previewContent:S.content})})})]})})]})]})},x0=e=>`meta:
  engine: ${e}
units:
points:
  zones:
    matrix:
outlines:
pcbs:
cases:
`,S0={label:`Empty YAML configuration`,author:`ceoloide`,value:x0(`4.3.0`)},C0=[{label:`Empty configurations`,options:[S0]},{label:`Simple (points only)`,options:[{label:`Absolem`,author:`MrZealot`,value:`meta:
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
`}]}],w0=e=>{let t=E.load(e.value),n=t?.meta?.engine??t?.[`meta.engine`];return n===null?void 0:n},T0=(e,t=xo())=>{let n=w0(e);return n===void 0||typeof n==`string`&&Co(t,n)},E0=(e=xo())=>C0.map(t=>({...t,options:t.options.filter(t=>T0(t,e))})).filter(e=>e.options.length>0),ev=(e,t)=>{let n=`${t}/`,r=e;return r.startsWith(n)&&(r=r.substring(n.length)),r=r.replace(/\.(js|svg)$/,``)},tv=e=>{let t=e.file(`config.yaml`)||e.file(`config.yml`);if(!(t||=e.file(/^config\.(yaml|yml)$/i)[0]??null))throw Error(`The archive is missing a config.yaml file in the root directory.`);return t},nv=(e,t)=>{if(t&&e>52428800)throw Error(`File exceeds the maximum size limit of 50MB for archives (current size: ${(e/1048576).toFixed(1)}MB).`);if(!t&&e>0xa00000)throw Error(`File exceeds the maximum size limit of 10MB for text files (current size: ${(e/1048576).toFixed(1)}MB).`)},rv=(e,t,n)=>{let r=[];return e.forEach(e=>r.push([`footprint`,e.name,e.content])),t.forEach(e=>r.push([`outline`,e.name,e.content])),n.forEach(e=>r.push([`template`,e.name,e.content])),r},iv=async e=>{let t;try{t=await Tg.default.loadAsync(e)}catch{throw Error(`The file appears to be corrupted. Please verify the file and try again.`)}let n=await tv(t).async(`string`),r=[],i=[];return t.forEach((e,t)=>{if(t.dir)return;let n=e.startsWith(`outlines/`)&&/\.(js|svg)$/.test(e);if(n||e.endsWith(`.js`)){if(e.startsWith(`footprints/`)){let n=t.async(`string`).then(t=>{let n=ev(e,`footprints`);r.push({type:`footprint`,name:n,content:t})});i.push(n)}else if(n&&W(`outlines`)){let n=t.async(`string`).then(t=>{let n=ev(e,`outlines`);r.push({type:`outline`,name:n,content:t})});i.push(n)}else if(e.startsWith(`templates/`)&&W(`templates`)){let n=t.async(`string`).then(t=>{let n=ev(e,`templates`);r.push({type:`template`,name:n,content:t})});i.push(n)}}}),await Promise.all(i),{config:n,injections:r}},$=class extends Error{constructor(e){super(e),this.name=`RateLimitError`}},av=/^[A-Z][a-z]{2}, \d{2} [A-Z][a-z]{2} \d{4} \d{2}:\d{2}:\d{2} GMT$/,ov=e=>{let t=e?.trim()??``,n;if(/^\d+$/.test(t))n=Number(t);else if(av.test(t))n=Math.ceil((Date.parse(t)-Date.now())/1e3);else return null;return n>0?n:null},sv=e=>{let[t,n]=e<60?[e,`second`]:e<3600?[Math.ceil(e/60),`minute`]:[Math.ceil(e/3600),`hour`];return`${t} ${n}${t===1?``:`s`}`},cv=(e,t)=>{let n=ov(t.headers.get(`Retry-After`));return`Too many requests to ${e}. Please wait${n===null?``:` ${sv(n)}`} and try again.`},lv=class extends Error{constructor(e){super(e),this.name=`NotFoundError`}},uv=/^https?:\/\//i,dv=/^[a-zA-Z0-9-]+\/[a-zA-Z0-9_.-]+$/,fv=e=>{let t=e.trim();return dv.test(t)?new URL(`https://github.com/${t}`):new URL(uv.test(t)?t:`https://${t}`)},pv=class{providersByHostname=new Map;otherHostsProvider=null;register(e,t=[]){t.length===0&&(this.otherHostsProvider=e);for(let n of t)this.providersByHostname.set(n,e)}resolveHostname(e){return this.providersByHostname.get(e)??null}resolve(e){let t;try{t=fv(e).hostname}catch{return null}return this.resolveHostname(t)??(uv.test(e.trim())?this.otherHostsProvider:null)}},mv=class{async fetchFootprintsFromDirectory(e,t,n,r,i,a,o){let s=[],c=async l=>{try{let u=await this.listDirectory(e,t,l,r,a);for(let d of u){let u=d.path.startsWith(l)?d.path:l?`${l}/${d.path}`:d.path;if(d.type===`file`){if(i.some(e=>d.name.endsWith(e)))try{let i=await this.fetchFileContent(e,t,u,r,a),o=n?u.slice(n.length+1).replace(/\.[^/.]+$/,``):u.replace(/\.[^/.]+$/,``);N.debug(`[GitHub] Loaded footprint: ${o}`),s.push({name:o,content:i})}catch(e){if(e instanceof $)throw e;let t=e;N.warn(`Failed to fetch file content: ${u}`,t.stack||t)}}else d.type===`dir`?await c(u):d.type===`submodule`&&o?.set(u,d.commit)}}catch(e){if(e instanceof $||l===n)throw e}};return await c(n),s}},hv=e=>{let t=[],n=e.split(`
`),r={};for(let e of n){let n=e.trim();if(n.startsWith(`[submodule`))r.path&&r.url&&t.push({path:r.path,url:r.url}),r={};else{let e=n.indexOf(`=`);if(e!==-1){let t=n.substring(0,e).trim(),i=n.substring(e+1).trim();t===`path`?r.path=i:t===`url`&&(r.url=i)}}}return r.path&&r.url&&t.push({path:r.path,url:r.url}),t},gv=()=>({footprints:[],outlines:[],templates:[],pinnedCommits:new Map}),_v=async(e,t,n,r,i,a,o)=>{let{provider:s,owner:c,repo:l,host:u}=e,{footprints:d,outlines:f,templates:p,pinnedCommits:m}=n;try{let n=hv(await s.fetchFileContent(c,l,`.gitmodules`,r,u));for(let r of n)if(r.path.includes(i)||r.path.includes(a)&&W(`outlines`)||r.path.includes(o)&&W(`templates`)){let n=r.path.includes(a),s=r.path.includes(o),c=n?a:s?o:i,l=n?f:s?p:d,u=r.path.substring(r.path.indexOf(c)+c.length+1),h=t(e,r.url);if(!h){N.warn(`Skipped submodule ${r.path}: the app cannot read its URL`);continue}let g=e=>h.provider.fetchFootprintsFromDirectory(h.owner,h.repo,``,e,n?[`.js`,`.svg`]:[`.js`],h.host),_=m.get(r.path),v=[],y=`the listing of its folder gives no pinned commit`;if(_)try{v=await g(_),y=`no file loaded at its pinned commit ${_}`}catch(e){if(e instanceof $)throw e;y=e instanceof lv?`its repository has no commit ${_}`:`the read at its pinned commit ${_} failed with ${e}`}let b=``;if(v.length)b=`at its pinned commit ${_}`;else for(let e of[`main`,`master`])try{v=await g(e),b=`from its branch ${e}, because ${y}`;break}catch(t){if(t instanceof $)throw t;if(!(t instanceof lv)||e===`master`){N.warn(`Failed to fetch submodule footprints of ${r.path}`);break}}b&&N.info(`[GitHub] Read submodule ${r.path} ${b}`);let x=v.map(e=>({name:u?`${u}/${e.name}`:e.name,content:e.content}));l.push(...x)}}catch(e){if(e instanceof $)throw e}},vv=40,yv=3,bv=new pv,xv=e=>/^[A-Za-z0-9_.-]+$/.test(e)&&e!==`.`&&e!==`..`,Sv=e=>{let[t,n]=e;if(e.length!==2||!t||!n)return null;let r=n.replace(/\.git$/,``);return!xv(t)||!xv(r)?null:{owner:t,repo:r}},Cv=/^ssh:\/\/[\w.-]+@([^/:]+)(?::\d+)?\/(.*)$/,wv=/^[\w.-]+@([^/:]+):(.*)$/,Tv=(e,t)=>{let n=(t.startsWith(`ssh://`)?Cv:wv).exec(t);if(!n)return null;let[,r,i]=n;if(!r||!i)return null;let a=Sv(i.replace(/\/$/,``).split(`/`));if(!a)return null;let o=r.toLowerCase(),s=bv.resolveHostname(o);return s instanceof ey?{provider:s,host:void 0,...a}:e.host&&new URL(e.host).hostname===o?{...e,...a}:null},Ev=(e,t)=>{if(t.startsWith(`ssh://`)||!t.includes(`://`)&&/^[^/]*:/.test(t))return Tv(e,t);if(!t.startsWith(`./`)&&!t.startsWith(`../`)){let e=bv.resolve(t);if(!(e instanceof ey))return null;try{let{owner:n,repo:r,host:i}=e.parseUrl(t);return{provider:e,owner:n,repo:r,host:i}}catch{return null}}let n=[e.owner,e.repo],r=t.endsWith(`/`)?t.slice(0,-1):t;for(;r.startsWith(`./`)||r.startsWith(`../`);)if(r.startsWith(`./`))r=r.slice(2);else{if(n.pop()===void 0)return null;r=r.slice(3)}n.push(...r.split(`/`));let i=Sv(n);return i&&{...e,...i}},ey=class extends mv{async fetchConfig(e){let t=this.parseUrl(e),{owner:n,repo:r,branch:i,filePath:a,isRepoRoot:o}=t,s=t.host;if(N.info(`[GitHub] Starting fetch of ${n}/${r}`),!o){if(!a)throw Error(`Invalid URL. File path not specified.`);let e=await this.fetchFileContent(n,r,a,i,s);nv(e.length,!1);let t=a.split(`/`).pop()||``;if(t!==`config.yaml`&&t!==`config.yml`)return{config:e,footprints:[],outlines:[],templates:[],configPath:t};let o=gv(),{footprints:c,outlines:l,templates:u,pinnedCommits:d}=o,f=a.substring(0,a.lastIndexOf(`/`)),p=f?`${f}/footprints`:`footprints`,m=f?`${f}/outlines`:`outlines`,h=f?`${f}/templates`:`templates`;try{let e=await this.fetchFootprintsFromDirectory(n,r,p,i,[`.js`],s,d);c.push(...e)}catch(e){if(e instanceof $)throw e}if(W(`outlines`))try{let e=await this.fetchFootprintsFromDirectory(n,r,m,i,[`.js`,`.svg`],s,d);l.push(...e)}catch(e){if(e instanceof $)throw e}if(W(`templates`))try{let e=await this.fetchFootprintsFromDirectory(n,r,h,i,[`.js`],s,d);u.push(...e)}catch(e){if(e instanceof $)throw e}return await _v({provider:this,owner:n,repo:r,host:s},Ev,o,i,p,m,h),{config:e,footprints:c,outlines:l,templates:u,configPath:t}}let c=async e=>{let t=gv(),{footprints:i,outlines:a,templates:o,pinnedCommits:c}=t,l=``,u=``,d=!0;try{l=await this.fetchFileContent(n,r,`config.yaml`,e,s),u=``}catch(t){if(t instanceof $)throw t;try{l=await this.fetchFileContent(n,r,`config.yml`,e,s),u=``}catch(t){if(t instanceof $)throw t;try{l=await this.fetchFileContent(n,r,`ergogen/config.yaml`,e,s),u=`ergogen`}catch(t){if(t instanceof $)throw t;try{l=await this.fetchFileContent(n,r,`ergogen/config.yml`,e,s),u=`ergogen`}catch(t){if(t instanceof $)throw t;let{configYamls:i,anyYamls:a}=await this.bfsForYamlFiles(n,r,e,s),o=i[0]??a[0];if(o===void 0)throw Error(`No YAML configuration files found in repository`);l=await this.fetchFileContent(n,r,o,e,s),u=o.includes(`/`)?o.substring(0,o.lastIndexOf(`/`)):``,d=i.length>0}}}}if(nv(l.length,!1),!d)return{config:l,footprints:[],outlines:[],templates:[],configPath:u};let f=u?`${u}/footprints`:`footprints`,p=u?`${u}/outlines`:`outlines`,m=u?`${u}/templates`:`templates`;try{let t=await this.fetchFootprintsFromDirectory(n,r,f,e,[`.js`],s,c);i.push(...t)}catch(e){if(e instanceof $)throw e}if(W(`outlines`))try{let t=await this.fetchFootprintsFromDirectory(n,r,p,e,[`.js`,`.svg`],s,c);a.push(...t)}catch(e){if(e instanceof $)throw e}if(W(`templates`))try{let t=await this.fetchFootprintsFromDirectory(n,r,m,e,[`.js`],s,c);o.push(...t)}catch(e){if(e instanceof $)throw e}return await _v({provider:this,owner:n,repo:r,host:s},Ev,t,e,f,p,m),{config:l,footprints:i,outlines:a,templates:o,configPath:u}};if(i!==`main`)return await c(i);try{return await c(`main`)}catch(e){if(e instanceof $)throw e;return await c(`master`)}}async bfsForYamlFiles(e,t,n,r){let i=[],a=[],o=[{path:``,depth:0}],s=new Set,c=0;for(;o.length>0&&c<vv;){let{path:l,depth:u}=o.shift();if(!s.has(l)){s.add(l);try{c++;let s=await this.listDirectory(e,t,l,n,r);for(let e of s)if(e.type===`file`){let t=e.name.toLowerCase();(t.endsWith(`.yaml`)||t.endsWith(`.yml`))&&!t.startsWith(`.`)&&t.replace(/\.(yaml|yml)$/,``)!==`metadata`&&t.replace(/\.(yaml|yml)$/,``)!==`virtual_env`&&(e.name===`config.yaml`||e.name===`config.yml`?i.push(e.path):a.push(e.path))}else e.type===`dir`&&u<yv&&(e.name.startsWith(`.`)||o.push({path:e.path,depth:u+1}));if(i.length>0)break;let d=o[0];if(a.length>0&&(!d||d.depth>u))break}catch(e){if(e instanceof $)throw e}}}return{configYamls:i,anyYamls:a}}},ty=(e,t)=>{if(!e)return{isLimitExceeded:!1,error:null};if(t.includes(`raw.githubusercontent.com`))return e.status===429?(N.warn(`[GitHub] Raw content rate limit exceeded (429). Please wait 30 minutes and try again.`),{isLimitExceeded:!0,error:`You've reached your hourly request allowance for loading content from GitHub. Please wait 30 minutes and try again.`}):{isLimitExceeded:!1,error:null};let n=e.headers?.get(`X-RateLimit-Limit`)||`unknown`,r=e.headers?.get(`X-RateLimit-Remaining`)||`unknown`,i=e.headers?.get(`X-RateLimit-Used`)||`unknown`,a=e.headers?.get(`X-RateLimit-Reset`)||`unknown`;if(N.debug(`[GitHub Rate Limit] Limit: ${n}, Remaining: ${r}, Used: ${i}, Reset: ${a}`),e.status===429)return{isLimitExceeded:!0,error:cv(`api.github.com`,e)};if(e.status===403&&r===`0`)return N.warn(`[GitHub] Rate limit exceeded. Please wait and try again in about an hour.`),{isLimitExceeded:!0,error:`Cannot load from GitHub right now. You've used your hourly request allowance. Please wait about an hour and try again.`};if(r!==`unknown`&&n!==`unknown`){let e=parseInt(n),t=parseInt(r),i=(e-t)/e*100;if(i>=80&&t>0)return N.warn(`[GitHub] Approaching rate limit: ${i.toFixed(1)}% used`),{isLimitExceeded:!1,error:`Loading from GitHub may become unavailable soon. You've used most of your hourly request allowance. This will reset within an hour.`}}return{isLimitExceeded:!1,error:null}},ny=class extends ey{rateLimitWarning=null;parseUrl(e){let t=`main`,n,r=fv(e).pathname.split(`/`).filter(Boolean),[i,a]=r;if(!i||!a)throw Error(`Invalid GitHub URL. Must contain owner and repository.`);let o=a,s=r.length===2||r.length===4&&r[2]===`tree`;return s?r.length===4&&(t=r[3]??t):r[2]===`blob`||r[2]===`tree`?(t=r[3]??t,n=r.slice(4).join(`/`)):n=r.slice(2).join(`/`),o.endsWith(`.git`)&&(o=o.slice(0,-4)),{owner:i,repo:o,branch:t,filePath:n,isRepoRoot:s}}async fetchFileContent(e,t,n,r){let i=`https://raw.githubusercontent.com/${e}/${t}/${r}/${n}`,a=await fetch(i);if(this.checkRateLimits(a,i),!a.ok)throw Error(`Failed to fetch file content from GitHub: ${a.status}`);return await a.text()}async listDirectory(e,t,n,r){let i=`https://api.github.com/repos/${e}/${t}/contents/${n}?ref=${r}`,a=await fetch(i);if(this.checkRateLimits(a,i),!a.ok){let e=`Failed to list directory from GitHub: ${a.status}`;throw a.status===404?new lv(e):Error(e)}let o=await a.json(),s=[];if(Array.isArray(o))s=o;else if(o&&typeof o==`object`&&`tree`in o&&Array.isArray(o.tree))s=o.tree;else throw Error(`Target path is not a directory`);return s.map(e=>{let t=e.name||e.path.split(`/`).pop()||``;return e.type===`file`&&e.download_url===null?{name:t,path:e.path,type:`submodule`,commit:e.sha}:{name:t,path:e.path,type:e.type===`tree`?`dir`:e.type===`blob`?`file`:e.type}})}checkRateLimits(e,t){let n=ty(e,t);if(n.error&&!this.rateLimitWarning&&(this.rateLimitWarning=n.error),n.isLimitExceeded)throw new $(n.error||`Rate limit exceeded`)}async fetchConfig(e){this.rateLimitWarning=null;let t=await super.fetchConfig(e);return this.rateLimitWarning&&(t.rateLimitWarning=this.rateLimitWarning),t}};bv.register(new ny,[`github.com`,`www.github.com`]);var ry=async e=>{let t=bv.resolve(e);if(!t)throw Error(`Unsupported repository provider URL`);return t.fetchConfig(e)};function iy(e){return e.get(`github`)||e.get(`codeberg`)||e.get(`forgejo`)||e.get(`gitea`)||null}var ay=`Forgejo/Gitea requires a URL including the host (e.g., host/owner/repo)`;function oy(e,t){let n=t.trim();if(n.includes(`://`)||n.includes(`github.com`)||n.includes(`codeberg.org`))return{url:n};switch(e){case`github`:return{url:`https://github.com/${n}`};case`codeberg`:return{url:`https://codeberg.org/${n}`};case`forgejo`:{let e=n.split(`/`);return e.length>=2&&e[0]?.includes(`.`)?{url:`https://${n}`}:{error:ay}}}}var sy=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=e=>{e.target?.result&&typeof e.target.result==`string`?t(e.target.result):n(Error(`Failed to read file as text`))},r.onerror=()=>n(Error(`Failed to read file`)),r.readAsText(e)}),cy=async e=>{let t=e.name.toLowerCase().split(`.`).pop(),n=t===`zip`||t===`ekb`;if(nv(e.size,n),t===`yaml`||t===`yml`||t===`json`)return{config:await sy(e),footprints:[],outlines:[],templates:[]};if(n){let t=await iv(await e.arrayBuffer()),n=t.injections.filter(e=>e.type===`footprint`).map(e=>({name:e.name,content:e.content})),r=t.injections.filter(e=>e.type===`outline`).map(e=>({name:e.name,content:e.content})),i=t.injections.filter(e=>e.type===`template`).map(e=>({name:e.name,content:e.content}));return{config:t.config,footprints:n,outlines:r,templates:i}}throw Error(`Unsupported file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb`)},ly=n.div`
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top: 3px solid ${A.colors.accent};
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
`,uy=n.div`
  background-color: ${A.colors.background};
  color: ${A.colors.white};
  flex-grow: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  position: relative;
  transition: border-color 0.2s ease;

  ${e=>e.$isDragging&&`
    border: 3px dashed ${A.colors.accent};
    border-radius: 8px;
  `}
`,dy=n.div`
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
`,fy=n.div`
  background-color: ${A.colors.backgroundLight};
  border: 3px dashed ${A.colors.accent};
  border-radius: 8px;
  padding: 2rem;
  font-size: ${A.fontSizes.h3};
  color: ${A.colors.text};
  text-align: center;
`,py=n.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;

  @media (max-width: 640px) {
    padding: 1rem 0.5rem;
  }
`,my=n.h1`
  font-size: ${A.fontSizes.h1};
  text-align: center;
  margin-bottom: 1rem;
`,hy=n.p`
  font-size: ${A.fontSizes.lg};
  text-align: center;
  margin-bottom: 3rem;
  color: ${A.colors.textDark};
`,gy=n.div`
  display: flex;
  gap: 2rem;
  margin-bottom: 3rem;
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: 900px) {
    flex-direction: column;
    gap: 1.5rem;
  }
`,_y=n.div`
  background-color: ${A.colors.backgroundLight};
  padding: 2rem;
  border-radius: 8px;
  border: 1px solid ${A.colors.border};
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
    color: ${A.colors.textDarker};
    margin-bottom: 1.5rem;
    flex-grow: 1;
  }
`,vy=n.div`
  display: flex;
  gap: 0.5rem;
  width: 100%;
  min-width: 0;

  button {
    flex-shrink: 0;
  }
`,yy=n.div`
  display: flex;
  align-items: stretch;
  flex: 1;
  min-width: 0;
  background-color: ${A.colors.backgroundLighter};
  border: 1px solid ${A.colors.border};
  border-radius: 6px;
  box-sizing: border-box;
  transition: border-color 0.15s ease-in-out;

  &:focus-within {
    border-color: ${A.colors.accent};
  }
`,by=n.div`
  position: relative;
  display: flex;
  align-items: center;
  flex-shrink: 0;
  user-select: none;
`,xy=n.button`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  background: transparent;
  border: none;
  padding: 0 0.5rem 0 0.75rem;
  cursor: pointer;
  height: 100%;
  color: ${A.colors.white};

  transition: background-color 0.15s ease-in-out;
  border-top-left-radius: 5px;
  border-bottom-left-radius: 5px;

  &:hover {
    background-color: ${A.colors.buttonHover};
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
    color: ${A.colors.textDarker};
    display: block;
    margin-right: -0.15rem;
  }
`,Sy=n.div`
  width: 1px;
  background-color: ${A.colors.border};
  margin: 0.75rem 0;
  flex-shrink: 0;
`,Cy=n.input`
  flex: 1;
  min-width: 0;
  background: transparent;
  border: none;
  padding: 1rem 1rem 1rem 0.5rem;
  color: ${A.colors.text};
  font-family: ${A.fonts.body};
  font-size: ${A.fontSizes.base};
  outline: none;

  &::selection {
    background-color: ${A.colors.accent};
    color: ${A.colors.white};
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
`,wy=n.div`
  position: absolute;
  top: 105%;
  left: 0;
  background-color: ${A.colors.backgroundLight};
  border: 1px solid ${A.colors.border};
  border-radius: 6px;
  padding: 0.25rem 0;
  min-width: 130px;
  z-index: 105;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
`,Ty=n.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 0.75rem;
  font-size: ${A.fontSizes.bodySmall||`13px`};
  color: ${({$active:e})=>e?A.colors.white:A.colors.textDark};
  background-color: ${({$active:e})=>e?A.colors.accent:`transparent`};
  cursor: pointer;

  &:hover,
  &:focus-visible {
    background-color: ${({$active:e})=>e?A.colors.accent:A.colors.backgroundLighter};
    color: ${A.colors.white};
  }

  svg {
    width: 16px;
    height: 16px;
    color: currentColor;
    display: block;
  }
`,Ey=n(Z)`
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

  ${ly} {
    margin-right: 0;
  }
`,e2=n.input`
  display: none;
`,t2=n.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
`,n2=n.div`
  background-color: ${A.colors.backgroundLight};
  border-radius: 8px;
  border: 1px solid ${A.colors.border};
  cursor: pointer;
  transition:
    transform 0.2s,
    box-shadow 0.2s;
  overflow: hidden;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  }
`,r2=n.img`
  width: 100%;
  height: 150px;
  object-fit: contain;
  padding: 8px;
  box-sizing: border-box;
  background-color: ${A.colors.backgroundLighter};
`,i2=n.div`
  padding: 1rem;
  font-weight: ${A.fontWeights.semiBold};
  text-align: center;
`,a2=n.div`
  width: 100%;
  height: 150px;
  padding: 8px;
  box-sizing: border-box;
  background-color: ${A.colors.backgroundLighter};
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }
`,o2=n.div`
  width: 100%;
  height: 150px;
  box-sizing: border-box;
  background-color: ${A.colors.backgroundLighter};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${A.colors.textDarker};

  .material-symbols-outlined {
    font-size: 4rem;
  }
`,s2=({latestConfigs:e,onSelectSavedConfig:t,examples:n,onSelectExample:r})=>k.jsxs(k.Fragment,{children:[e.length>0&&k.jsxs(k.Fragment,{children:[k.jsx(`h2`,{style:{textAlign:`center`,marginBottom:`2rem`,fontSize:A.fontSizes.h2},children:`Pick up where you left`}),k.jsx(t2,{style:{marginBottom:`3rem`},children:e.map(e=>k.jsxs(n2,{onClick:()=>{t(e.id)},"aria-label":`Load ${e.name} configuration`,"data-testid":`saved-config-${e.name.toLowerCase().replace(/\s+/g,`-`)}`,children:[e.previewSvg?k.jsx(a2,{dangerouslySetInnerHTML:{__html:e.previewSvg}}):k.jsx(o2,{children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`keyboard_off`})}),k.jsx(i2,{children:e.name})]},e.id))})]}),n.length>0&&k.jsxs(k.Fragment,{children:[k.jsx(`h2`,{style:{textAlign:`center`,marginBottom:`2rem`,fontSize:A.fontSizes.h2},children:`Or start from an example`}),k.jsx(t2,{children:n.map(e=>k.jsxs(n2,{onClick:()=>{r(e.value)},"aria-label":`Load ${e.label} example`,"data-testid":`example-${e.label.toLowerCase().replace(/\s+/g,`-`)}`,children:[k.jsx(r2,{src:s1(`images/previews/${e.label.toLowerCase().replace(/[\s()]/g,`_`)}.svg`),alt:`${e.label} preview`}),k.jsx(i2,{children:e.label})]},e.label))})]})]}),c2=()=>k.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`16`,height:`16`,fill:`currentColor`,className:`bi bi-github`,viewBox:`0 0 98 96`,children:k.jsx(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z`,fill:`currentColor`})}),l2=[{value:`github`,name:`GitHub`,Icon:c2},{value:`codeberg`,name:`Codeberg`,Icon:()=>k.jsxs(`svg`,{width:`16`,height:`16`,viewBox:`0 0 4.2333332 4.2333335`,version:`1.1`,fill:`currentColor`,children:[k.jsxs(`defs`,{children:[k.jsxs(`linearGradient`,{id:`linearGradient6924-6`,children:[k.jsx(`stop`,{style:{stopColor:`#ffffff`,stopOpacity:0},offset:`0`}),k.jsx(`stop`,{offset:`0.49517274`,style:{stopColor:`#ffffff`,stopOpacity:.3}}),k.jsx(`stop`,{style:{stopColor:`#ffffff`,stopOpacity:.3},offset:`1`})]}),k.jsx(`linearGradient`,{id:`linearGradient6918-3`,x1:`42519.285`,y1:`-7078.7891`,x2:`42575.336`,y2:`-6966.9307`,gradientUnits:`userSpaceOnUse`,href:`#linearGradient6924-6`})]}),k.jsxs(`g`,{transform:`matrix(0.06551432,0,0,0.06551432,-2.232417,-1.431776)`,children:[k.jsx(`path`,{id:`path6733-5`,style:{fontVariationSettings:`normal`,opacity:1,vectorEffect:`none`,fill:`url(#linearGradient6918-3)`,fillOpacity:1,stroke:`none`,strokeWidth:3.67846,strokeLinecap:`butt`,strokeLinejoin:`miter`,strokeMiterlimit:2,strokeDashoffset:0,strokeOpacity:1,paintOrder:`stroke markers fill`,stopColor:`#000000`,stopOpacity:1},d:`m 42519.285,-7078.7891 a 0.76086879,0.56791688 0 0 0 -0.738,0.6739 l 33.586,125.8886 a 87.182358,87.182358 0 0 0 39.381,-33.7636 l -71.565,-92.5196 a 0.76086879,0.56791688 0 0 0 -0.664,-0.2793 z`,transform:`matrix(0.37058478,0,0,0.37058478,-15690.065,2662.0533)`}),k.jsx(`path`,{id:`path360787`,style:{opacity:1,fill:`#ffffff`,fillOpacity:1,strokeWidth:17.0055,paintOrder:`markers fill stroke`,stopColor:`#000000`},d:`m 11249.461,-1883.6961 c -12.74,0 -23.067,10.3275 -23.067,23.0671 0,4.3335 1.22,8.5795 3.522,12.2514 l 19.232,-24.8636 c 0.138,-0.1796 0.486,-0.1796 0.624,0 l 19.233,24.8646 c 2.302,-3.6721 3.523,-7.9185 3.523,-12.2524 0,-12.7396 -10.327,-23.0671 -23.067,-23.0671 z`,transform:`matrix(1.4006354,0,0,1.4006354,-15690.065,2662.0533)`})]})]})},{value:`forgejo`,name:`Forgejo`,Icon:()=>k.jsx(`svg`,{width:`16`,height:`16`,viewBox:`0 0 212 212`,fill:`none`,stroke:`currentColor`,children:k.jsxs(`g`,{transform:`translate(6,6)`,children:[k.jsx(`path`,{d:`M58 168 v-98 a50 50 0 0 1 50-50 h20`,strokeWidth:`25`}),k.jsx(`path`,{d:`M58 168 v-30 a50 50 0 0 1 50-50 h20`,strokeWidth:`25`}),k.jsx(`circle`,{cx:`142`,cy:`20`,r:`18`,strokeWidth:`15`}),k.jsx(`circle`,{cx:`142`,cy:`88`,r:`18`,strokeWidth:`15`}),k.jsx(`circle`,{cx:`58`,cy:`180`,r:`18`,strokeWidth:`15`})]})})}],u2=e=>e?.focus(),d2=({provider:e,onProviderChange:t,repoInput:n,onRepoInputChange:r,dropdownRef:i,isDropdownOpen:a,onDropdownOpenChange:o,isLoading:s,isRepoLoading:c,onLoad:l})=>{let u=O.useRef(null),{name:d,Icon:f}=l2.find(({value:t})=>t===e),p=()=>{u.current?.focus(),o(!1)},m=e=>{t(e),p()},h=e=>{(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(e.preventDefault(),o(!0))},g=(e,t)=>{if(e.key===`Tab`){p();return}let{previousElementSibling:n,nextElementSibling:r}=e.currentTarget;switch(e.key){case`ArrowDown`:r?.focus();break;case`ArrowUp`:n?.focus();break;case`Enter`:case` `:m(t);break;case`Escape`:p();break;default:return}e.preventDefault()},_=e=>{r(e),e.includes(`github.com/`)?t(`github`):e.includes(`codeberg.org/`)?t(`codeberg`):(e.startsWith(`http://`)||e.startsWith(`https://`)||e.includes(`/`)&&!e.includes(`github.com/`)&&!e.includes(`codeberg.org/`)&&e.split(`/`)[0]?.includes(`.`))&&t(`forgejo`)};return k.jsxs(_y,{children:[k.jsx(`h2`,{children:`From Repo`}),k.jsx(`p`,{children:`Link to a YAML config file on a Git provider (e.g. GitHub, Codeberg, Forgejo), or simply a repository name like "user/repo".`}),k.jsx(vy,{children:k.jsxs(yy,{children:[k.jsxs(by,{ref:i,children:[k.jsxs(xy,{ref:u,type:`button`,onClick:()=>o(!a),onKeyDown:h,disabled:s,"aria-label":`Repository provider source: ${d}`,"aria-haspopup":`listbox`,"aria-expanded":a,children:[k.jsx(f,{}),k.jsx(`span`,{className:`material-symbols-outlined`,children:`arrow_drop_down`})]}),a&&k.jsx(wy,{role:`listbox`,"aria-label":`Repository provider source`,children:l2.map(({value:t,name:n,Icon:r})=>k.jsxs(Ty,{ref:t===e?u2:void 0,role:`option`,"aria-selected":t===e,tabIndex:-1,$active:t===e,onClick:()=>m(t),onKeyDown:e=>g(e,t),children:[k.jsx(r,{}),n]},t))})]}),k.jsx(Sy,{}),k.jsx(Cy,{placeholder:e===`forgejo`?`host/user/repo`:`user/repo`,value:n,onChange:e=>_(e.target.value),onKeyDown:e=>{e.key===`Enter`&&!s&&n.trim()!==``&&(e.preventDefault(),l())},disabled:s,"aria-label":`Repository URL or path`,"data-testid":`repo-input`}),k.jsx(Ey,{onClick:l,disabled:s||!n,"aria-label":`Load configuration from repository`,"data-testid":`repo-load-button`,children:c?k.jsx(ly,{}):k.jsx(`span`,{className:`material-symbols-outlined`,style:{display:`block`},children:`cloud_download`})})]})})]})},f2=({createNewConfig:e,selectConfig:t})=>{let n=xo(),r=O.useMemo(()=>E0(n).flatMap(e=>e.options).filter(e=>e.label!==`Empty YAML configuration`),[n]),i=T0(S0,n)?S0.value:x0(n),a=u(),o=B(e=>e.configs),s=B(e=>e.configInput),[c,l]=O.useState(``),[d,f]=O.useState(`github`),[p,m]=O.useState(!1),[h,g]=O.useState(!1),_=p||h,[v,y]=O.useState(!1),b=O.useRef(null),[x,S]=O.useState(!1),C=O.useRef(!0),w=O.useRef(0),T=O.useRef(!1);O.useEffect(()=>{C.current=!0;let e=e=>{b.current&&!b.current.contains(e.target)&&S(!1)};return document.addEventListener(`mousedown`,e),()=>{C.current=!1,T.current&&(T.current=!1,J(!1)),document.removeEventListener(`mousedown`,e)}},[]);let[ee,E]=O.useState(!1),{currentConflict:D,processInjectionsWithConflictResolution:te,handleConflictResolution:ne,handleConflictCancel:re,clearConflicts:ie}=up({setInjectionInput:ip,setConfigInput:e,generateNow:async(e,t,n)=>{T.current=!1,e||J(!1),await q(e,t,n)},getCurrentInjections:()=>np()??[],onConflictPause:()=>{T.current=!1,J(!1)},onComplete:async()=>{y(!0)},setError:L});O.useEffect(()=>{let e=new URLSearchParams(window.location.search),t=e.has(`github`)||e.has(`codeberg`)||e.has(`forgejo`)||e.has(`gitea`);!D&&(v||t)&&s&&(a(`/`),y(!1))},[v,D,s,a]),O.useEffect(()=>{fa()},[]);let ae=async t=>{w.current+=1,ie(),g(!1),m(!1),T.current&&(T.current=!1,J(!1));let n=t===i,a=`unknown`;if(n)a=`empty_configuration`;else{let e=r.find(e=>e.value===t);e&&(a=e.label.toLowerCase().replace(/\s+/g,`_`))}P(`example_loaded`,{example_name:a,is_empty:n}),e(t),await q(t,np(),{pointsonly:!1}),y(!0)},A=async e=>{let n=o.find(t=>t.id===e);n&&(w.current+=1,ie(),g(!1),m(!1),T.current&&(T.current=!1,J(!1)),t(e),P(`saved_config_loaded`,{stored_configs_count:o.length}),await q(n.config,np(),{pointsonly:!1}),y(!0))},oe=[...o].sort((e,t)=>new Date(t.updatedAt).getTime()-new Date(e.updatedAt).getTime()).slice(0,4),j=async(e,t,n,r,i=null,a)=>{let o=rv(e,t,n);await te(o,r,i,a)},se=async(e,t)=>{await ne(e,t)},ce=()=>{T.current=!1,re(),m(!1),g(!1),J(!1)},le=()=>{if(!c)return;let e=++w.current;ie(),m(!1),g(!0),J(!0),gr(`error`),P(`repo_loaded`,{provider:d});let t=oy(d,c);`error`in t?(T.current=!1,L(t.error),F(t.error,!1,`repository_load`,`REPOSITORY_LOAD_FAILED`),g(!1),J(!1)):(T.current=!0,ry(t.url).then(async t=>{if(C.current&&e===w.current){t.rateLimitWarning&&L(t.rateLimitWarning);try{await j(t.footprints,t.outlines,t.templates||[],t.config)}catch(e){throw Error(`Failed to process footprints: ${e instanceof Error?e.message:`Unknown error`}`)}}}).catch(t=>{C.current&&e===w.current&&(T.current=!1,L(`Failed to load from ${d===`github`?`GitHub`:d===`codeberg`?`Codeberg`:`Forgejo/Gitea`} repository: ${t.message}`),F(t,!1,`repository_load`,`REPOSITORY_LOAD_FAILED`),gr(`info`),g(!1),J(!1))}).finally(()=>{C.current&&e===w.current&&g(!1)}))},ue=O.useRef(null),de=()=>{ue.current?.click()},fe=async e=>{let t=++w.current;ie(),g(!1),m(!0),J(!0),T.current=!0,gr(`error`),P(`local_file_loaded`,{file_type:Ct(e.name),file_size:e.size});try{let n=await cy(e);if(!C.current||t!==w.current)return;await j(n.footprints,n.outlines,n.templates||[],n.config)}catch(e){if(!C.current||t!==w.current)return;T.current=!1,L(`Failed to load local file: ${e instanceof Error?e.message:`Unknown error`}`),F(e instanceof Error?e:String(e),!1,`local_file`,`LOCAL_FILE_LOAD_FAILED`),gr(`info`),m(!1),J(!1)}finally{C.current&&t===w.current&&m(!1)}},pe=async e=>{let t=e.target.files?.[0];t&&(e.target.value=``,await fe(t))},me=e=>{e.preventDefault(),e.stopPropagation(),_||E(!0)},he=e=>{e.preventDefault(),e.stopPropagation()},ge=e=>{if(e.preventDefault(),e.stopPropagation(),_)return;let t=e.currentTarget,n=e.relatedTarget;n&&t.contains(n)||E(!1)},_e=async e=>{if(e.preventDefault(),e.stopPropagation(),_)return;E(!1);let t=Array.from(e.dataTransfer.files),n=[`.yaml`,`.yml`,`.json`,`.zip`,`.ekb`],r=t.find(e=>{let t=e.name.toLowerCase();return n.some(e=>t.endsWith(e))});if(r)await fe(r);else if(t.length>0){let e=`Invalid file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb`;L(e),F(e,!1,`local_file`,`LOCAL_FILE_LOAD_FAILED`)}},M=G(L,`Failed to load the configuration`);return k.jsxs(uy,{$isDragging:ee,onDragEnter:me,onDragOver:he,onDragLeave:ge,onDrop:e=>{_e(e).catch(M)},"data-testid":`welcome-page-wrapper`,children:[k.jsx(dy,{$isVisible:ee,children:k.jsx(fy,{children:`Drop file here to load configuration`})}),D&&k.jsx(gp,{injectionName:D.name,injectionType:D.type,onResolve:(e,t)=>{se(e,t).catch(M)},onCancel:ce,"data-testid":`conflict-dialog`}),k.jsxs(py,{children:[k.jsx(my,{children:`Ergogen Web UI`}),k.jsxs(hy,{children:[`A web-based interface for Ergogen, the ergonomic keyboard generator.`,k.jsx(`br`,{}),`Start a new design below.`]}),k.jsxs(gy,{children:[k.jsxs(_y,{children:[k.jsx(`h2`,{children:`Start Fresh`}),k.jsx(`p`,{children:`Begin with a completely blank slate.`}),k.jsx(Z,{onClick:()=>{ae(i).catch(M)},"aria-label":`Start with empty configuration`,"data-testid":`empty-config-button`,children:`Empty Configuration`})]}),k.jsxs(_y,{children:[k.jsx(`h2`,{children:`From Local File`}),k.jsx(`p`,{children:`Load a configuration from your computer. Supports *.yaml, *.json, *.zip, and *.ekb files.`}),k.jsx(e2,{ref:ue,type:`file`,accept:`.yaml,.yml,.json,.zip,.ekb`,onChange:e=>{pe(e).catch(M)},disabled:_,"aria-label":`Select local file to load`,"data-testid":`local-file-input`}),k.jsx(Z,{onClick:de,disabled:_,"aria-label":`Select local file to load`,"data-testid":`local-file-button`,children:p?k.jsxs(k.Fragment,{children:[k.jsx(ly,{}),` Loading...`]}):`Choose File`})]}),k.jsx(d2,{provider:d,onProviderChange:f,repoInput:c,onRepoInputChange:l,dropdownRef:b,isDropdownOpen:x,onDropdownOpenChange:S,isLoading:_,isRepoLoading:h,onLoad:le})]}),k.jsx(s2,{latestConfigs:oe,onSelectSavedConfig:e=>{A(e).catch(M)},examples:r,onSelectExample:e=>{ae(e).catch(M)}})]})]})},p2=({versionInfo:e,"data-testid":t})=>{let[n,r]=O.useState(!1),i=O.useRef(null);return O.useEffect(()=>{if(!n)return;let e=()=>{r(!1)};return window.addEventListener(`click`,e),()=>{window.removeEventListener(`click`,e)}},[n]),O.useEffect(()=>()=>i.current?.(),[]),k.jsxs(m2,{onMouseEnter:()=>{i.current?.(),r(!0)},onMouseLeave:()=>{i.current?.(),i.current=ln(250,()=>r(!1))},"data-testid":t,children:[k.jsx(h2,{onClick:e=>{e.stopPropagation(),r(e=>!e)},"data-testid":t&&`${t}-badge`,"aria-label":`Custom Ergogen version indicator`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`science`})}),n&&k.jsxs(g2,{onClick:e=>e.stopPropagation(),"data-testid":t&&`${t}-popover`,children:[k.jsx(_2,{children:`Custom Ergogen Version`}),k.jsx(v2,{children:`This website is running a custom version of Ergogen for development and preview purposes.`}),k.jsxs(y2,{href:e.url,target:`_blank`,rel:`noopener noreferrer`,"data-testid":t&&`${t}-link`,children:[k.jsx(`span`,{children:e.label}),k.jsx(`span`,{className:`material-symbols-outlined open-icon`,children:`open_in_new`})]})]})]})},m2=n.span`
  position: relative;
  display: inline-flex;
  align-items: center;
  transform: translateY(-5px);
`,h2=n.span`
  background-color: ${A.colors.accent};
  color: ${A.colors.white};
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
    background-color: ${A.colors.accentDark};
  }
`,g2=n.div`
  position: absolute;
  top: 100%;
  left: 4px;
  margin-top: 6px;
  background-color: ${A.colors.backgroundLight};
  border: 1px solid ${A.colors.border};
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
`,_2=n.div`
  font-size: 12px;
  font-weight: ${A.fontWeights.semiBold};
  color: ${A.colors.white};
`,v2=n.div`
  font-size: 11px;
  color: ${A.colors.textDark};
  line-height: 1.4;
`,y2=n.a`
  font-size: 11px;
  color: ${A.colors.accent};
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-top: 2px;
  font-weight: ${A.fontWeights.semiBold};
  align-self: flex-start;
  word-break: break-all;

  .open-icon {
    font-size: 11px !important;
  }

  &:hover {
    color: ${A.colors.accentDark};
    text-decoration: underline;
  }
`,b2=p`
  0%   { box-shadow: 0 0 0 0   ${A.colors.accent}99; }
  70%  { box-shadow: 0 0 0 6px ${A.colors.accent}00; }
  100% { box-shadow: 0 0 0 0   ${A.colors.accent}00; }
`,x2=p`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,S2=n.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0 10px;
  height: 28px;
  background-color: ${A.colors.backgroundLight};
  border: 1px solid ${A.colors.border};
  border-radius: 6px;
  color: ${A.colors.white};
  font-size: 11px;
  font-weight: ${A.fontWeights.semiBold};
  cursor: pointer;
  white-space: nowrap;
  animation: ${b2} ${e=>e.$isUpdating?`0.6s`:`2s`}
    ease-out infinite;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease;

  .material-symbols-outlined {
    font-size: 14px !important;
    ${e=>e.$isUpdating&&a`
        animation: ${x2} 1s linear infinite;
      `}
  }

  &:hover {
    background-color: ${A.colors.backgroundLighter};
  }

  &:disabled {
    cursor: default;
    background-color: ${A.colors.backgroundLight};
    opacity: 0.95;
  }
`,C2=({onClick:e,"data-testid":t})=>{let[n,r]=O.useState(!1);return k.jsxs(S2,{onClick:()=>{r(!0),e()},disabled:n,$isUpdating:n,"aria-label":n?`Updating version...`:`Update available — click to reload and apply`,"data-testid":t??`update-chip`,children:[k.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:n?`sync`:`update`}),n?`Updating version...`:`Update Available`]})},w2=n.header`
  width: 100%;
  height: 3em;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1rem;
  background-color: ${A.colors.background};
  flex-shrink: 0;
  position: relative;
  z-index: 100;
  border-bottom: 1px solid ${A.colors.border};

  @media (max-width: 639px) {
    padding: 0 0.5rem;
    border-bottom: none;
  }
`,T2=n.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-direction: row;
  flex-grow: 1;
  min-width: 0;
  width: 100%;
`,E2=n.div`
  display: flex;
  align-items: center;
  gap: 10px;
`,e4=n.div`
  display: flex;
  align-items: center;
  gap: 6px;
`,t4=n.div`
  font-size: ${A.fontSizes.base};
  font-weight: ${A.fontWeights.semiBold};
  color: ${A.colors.white};
  display: flex;
  align-items: center;
  @media (max-width: 639px) {
    display: none;
  }
`,n4=n.button`
  background-color: transparent;
  transition:
    color 0.15s ease-in-out,
    background-color 0.15s ease-in-out,
    border-color 0.15s ease-in-out,
    box-shadow 0.15s ease-in-out;
  border: 1px solid ${A.colors.border};
  border-radius: 6px;
  color: ${A.colors.white};
  display: flex;
  align-items: center;
  padding: 8px 12px;
  text-decoration: none;
  cursor: pointer;
  font-size: ${A.fontSizes.bodySmall};
  line-height: 16px;
  gap: 6px;
  height: 34px;

  .material-symbols-outlined {
    font-size: ${A.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${A.colors.buttonHover};
  }
`,r4=n(n4)`
  flex-shrink: 0;
`,i4=n(n4)`
  background-color: ${A.colors.accent};
  border-color: ${A.colors.accent};

  &:hover {
    background-color: ${A.colors.accentDark};
    border-color: ${A.colors.accentDarker};
  }

  @media (max-width: 375px) {
    display: none;
  }
`,a4=n.span`
  @media (max-width: 510px) {
    display: none;
  }
`,o4=n(n4)`
  @media (max-width: 475px) {
    display: none;
  }
`,s4=n(b)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,c4=n(c1)`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,l4=n.div`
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
    ${e=>e.$isEditing?A.colors.accent:`transparent`};
  background-color: ${e=>e.$isEditing?A.colors.backgroundLight:`transparent`};
  width: 220px;
  box-sizing: border-box;

  &:hover {
    background-color: ${e=>e.$isEditing?A.colors.backgroundLight:A.colors.buttonHover};
    .header-actions-hover {
      opacity: 1;
    }
  }

  @media (max-width: 767px) {
    width: 160px;
    border-color: ${e=>e.$isEditing?A.colors.accent:A.colors.border};
  }
`,u4=n.div`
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
`,d4=n.button`
  background: none;
  border: none;
  color: ${A.colors.textDark};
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
    background-color: ${A.colors.buttonHover};
    color: ${A.colors.white};
  }
`,f4=n(d4)`
  @media (max-width: 767px) {
    display: none;
  }
`,p4=n.span`
  color: ${A.colors.textDark};
  font-size: ${A.fontSizes.sm};
  font-weight: ${A.fontWeights.semiBold};
  user-select: none;
  @media (max-width: 639px) {
    display: none;
  }
`,m4=n.span`
  font-size: ${A.fontSizes.bodySmall};
  font-weight: ${A.fontWeights.semiBold};
  color: ${A.colors.text};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  user-select: none;
`,h4=n.input`
  background: transparent;
  border: none;
  color: ${A.colors.white};
  font-size: ${A.fontSizes.bodySmall};
  font-weight: ${A.fontWeights.semiBold};
  padding: 0;
  flex: 1;
  outline: none;
  height: 100%;
  min-width: 0;
`,g4=n.div`
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${A.colors.accent};
  color: ${A.colors.white};
  padding: 4px;
  border-radius: 4px;
  flex-shrink: 0;
  user-select: none;

  .material-symbols-outlined {
    font-size: 16px !important;
  }
`,_4=({onUpdate:e})=>{let{results:t}=cf(gl(e=>e.results)),n=gl(oc),r=dp(),i=Tm(e=>e.showSettings),a=Tm(e=>e.showSideNav),o=u(),s=c(),l=B(e=>e.activeConfigId),d=B(Si),f=B(e=>e.isPreview),p=B(e=>e.configInput!==``),m=pa(),[h,g]=O.useState(!1),[_,v]=O.useState(!1),[y,b]=O.useState(``),x=()=>{d&&l&&(b(d),v(!0))},S=e=>{e&&e.stopPropagation(),l&&y.trim()&&!ua(l,y.trim())||v(!1)},C=e=>{e&&e.stopPropagation(),v(!1)},w=e=>{e.key===`Enter`?S():e.key===`Escape`&&v(!1)},T=e=>{e.stopPropagation(),l&&vm(l)},ee=e=>{e.stopPropagation(),l&&d&&window.confirm(`Are you sure you want to delete "${d}"?`)&&(ym(l),o(`/new`))},E=()=>{Q({showSettings:!i})},D=()=>{Q({showSettings:!1}),gm(null),o(`/new`)},te=()=>{t&&m&&!n&&(P(`archive_single_downloaded`,{has_injections:!!r?.length,injections_count:r?.length||0,stored_configs_count:z().configs.length,source:`header`}),r_(t,m,r,H(`debug`),H(`stlPreview`)).catch(G(L,`Failed to create the archive`)))},ne=()=>{m&&(P(`share_button_clicked`,{has_injections:!!r?.length,injections_count:r?.length||0,source:`header`}),g(!0))},re=()=>{Q({showSideNav:!a})},ie=O.useMemo(()=>rt(`github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935`),[]);return k.jsxs(k.Fragment,{children:[h&&k.jsx(ug,{config:m,injections:r||[],onClose:()=>g(!1),"data-testid":`share-dialog`}),k.jsxs(w2,{children:[k.jsxs(T2,{children:[k.jsx(r4,{onClick:re,"aria-label":a?`Hide navigation panel`:`Show navigation panel`,"data-testid":`side-nav-toggle-button`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`side_navigation`})}),k.jsxs(e4,{children:[k.jsx(s4,{to:`/`,"aria-label":`Go to home page`,"data-testid":`logo-button`,children:k.jsx(c4,{})}),k.jsxs(t4,{children:[`Ergogen`,ie.isCustom&&k.jsx(p2,{versionInfo:ie,"data-testid":`header-dev-chip`})]})]}),d&&k.jsxs(k.Fragment,{children:[k.jsx(p4,{children:`/`}),k.jsxs(l4,{"data-testid":`header-active-config-name`,$isEditing:_,onClick:!_&&!f?x:void 0,children:[f&&k.jsx(g4,{"data-testid":`header-shared-icon`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`link`})}),_?k.jsxs(k.Fragment,{children:[k.jsx(h4,{type:`text`,value:y,onChange:e=>b(e.target.value),onBlur:S,onKeyDown:w,autoFocus:!0,"data-testid":`header-config-name-input`,"aria-label":`Edit configuration name`}),k.jsxs(u4,{className:`header-actions-always-visible`,children:[k.jsx(d4,{onMouseDown:e=>{e.preventDefault()},onClick:S,"aria-label":`Confirm rename`,"data-testid":`header-confirm-rename-btn`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`check`})}),k.jsx(d4,{onMouseDown:e=>{e.preventDefault()},onClick:C,"aria-label":`Cancel rename`,"data-testid":`header-cancel-rename-btn`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})})]})]}):f?k.jsxs(k.Fragment,{children:[k.jsx(m4,{"data-testid":`header-config-name-text`,children:d}),k.jsx(u4,{className:`header-actions-always-visible`,children:k.jsx(d4,{onClick:e=>{e.stopPropagation(),xm()},"aria-label":`Save preview configuration`,"data-testid":`header-save-preview-btn`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`save`})})})]}):k.jsxs(k.Fragment,{children:[k.jsx(m4,{title:`Click to rename`,"data-testid":`header-config-name-text`,children:d}),k.jsxs(u4,{className:`header-actions-hover`,children:[k.jsx(d4,{onClick:x,"aria-label":`Rename configuration`,"data-testid":`header-rename-btn`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`edit`})}),k.jsx(f4,{onClick:T,"aria-label":`Duplicate configuration`,"data-testid":`header-duplicate-btn`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`content_copy`})}),k.jsx(f4,{onClick:ee,"aria-label":`Delete configuration`,"data-testid":`header-delete-btn`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`delete`})})]})]})]})]})]}),k.jsxs(E2,{children:[e&&k.jsx(C2,{onClick:e,"data-testid":`header-update-chip`}),s.pathname===`/`&&k.jsxs(k.Fragment,{children:[k.jsxs(i4,{onClick:D,"aria-label":`Start new configuration`,"data-testid":`new-config-button`,children:[k.jsx(`span`,{className:`material-symbols-outlined`,children:`add_2`}),k.jsx(a4,{children:`New`})]}),k.jsx(o4,{onClick:te,disabled:n,"aria-label":`Download archive of all generated files`,"data-testid":`header-download-outputs-button`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`archive`})}),k.jsx(o4,{onClick:ne,disabled:!p,"aria-label":`Share configuration`,"data-testid":`header-share-button`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`share`})})]}),s.pathname!==`/new`&&k.jsx(n4,{onClick:E,"aria-label":i?`Hide settings panel`:`Show settings panel`,"data-testid":`settings-button`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:i?`keyboard_alt`:`settings`})})]})]})]})},v4=p`
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(400%);
  }
`,y4=n.div`
  position: fixed;
  top: 45px;
  left: 0;
  right: 0;
  width: 100%;
  height: 3px;
  background-color: transparent;
  overflow: hidden;
  z-index: 1000;
`,b4=n.div`
  height: 100%;
  width: 25%;
  background-color: ${A.colors.accent};
  animation: ${v4} 1.5s ease-in-out infinite;
`,x4=({visible:e,"data-testid":t})=>e?k.jsx(y4,{role:`progressbar`,"aria-label":`Loading`,"data-testid":t,children:k.jsx(b4,{})}):null,S4={info:{background:A.colors.info,text:A.colors.infoDark},warning:{background:A.colors.warning,text:A.colors.warningDark},error:{background:A.colors.error,text:A.colors.errorDark},success:{background:A.colors.success,text:A.colors.successDark}},C4=n.span.attrs({className:`material-symbols-outlined`})`
  font-size: ${A.fontSizes.iconLarge};
  margin-right: 1rem;
`,w4=n.div`
  display: flex;
  align-items: center;
  min-width: 0;
`,T4=n.p`
  margin: 0;
  overflow-wrap: anywhere;

  /* A long message scrolls inside its banner, so the close button of every
     banner stays in view on a phone. */
  @media (max-width: 639px) {
    max-height: 8rem;
    overflow-y: auto;
  }
`,E4=n(T4)`
  white-space: pre-line;
`,e3=n.div`
  flex-shrink: 0;
  padding: 1rem 1.5rem;
  border-radius: 4px;
  display: flex;
  align-items: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  color: ${({$type:e})=>S4[e].text};
  background-color: ${({$type:e})=>S4[e].background};
  border: 1px solid ${({$type:e})=>S4[e].text};

  .material-symbols-outlined {
    color: ${({$type:e})=>S4[e].text};
  }
`,t3=n.div`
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
`,n3=n.button`
  background: none;
  border: none;
  color: inherit;
  font-size: ${A.fontSizes.h3};
  cursor: pointer;
  padding: 0;
  line-height: 1;
  margin-left: auto;
  padding-left: 1rem;
`,r3=[{source:`info`,icon:`info`,closeLabel:`Close info message`,testId:`info-banner`,closeTestId:`close-info-banner`},{source:`deprecationWarning`,icon:`warning`,closeLabel:`Close warning message`,testId:`warning-banner`,closeTestId:`close-warning-banner`},{source:`skippedWarning`,icon:`warning`,closeLabel:`Close feature warning message`,testId:`skipped-injections-banner`,closeTestId:`close-skipped-banner`},{source:`routingWarning`,icon:`warning`,closeLabel:`Close autorouting message`,role:`status`,Text:E4},{source:`error`,icon:`error`,closeLabel:`Close error message`,testId:`error-banner`,closeTestId:`close-error-banner`}],i3=()=>{let e=O.useSyncExternalStore(hr,mr);return k.jsx(t3,{"data-testid":`banners-container`,children:r3.map(({source:t,icon:n,closeLabel:r,testId:i,closeTestId:a,role:o,Text:s=T4})=>{let c=e.find(e=>e.source===t);return c?k.jsxs(e3,{$type:c.severity,role:o,"data-testid":i,children:[k.jsxs(w4,{children:[k.jsx(C4,{children:n}),k.jsx(s,{children:((e,t)=>e.filter(e=>e.source===t).map(({message:e})=>e).join(`
`)||null)(e,t)})]}),k.jsx(n3,{type:`button`,onClick:()=>gr(t),"aria-label":r,"data-testid":a,children:`×`})]},t):null})})},a3=()=>k.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`16`,height:`16`,fill:`currentColor`,className:`bi bi-discord`,viewBox:`0 0 16 16`,children:k.jsx(`path`,{d:`M13.545 2.907a13.2 13.2 0 0 0-3.257-1.011.05.05 0 0 0-.052.025c-.141.25-.297.577-.406.833a12.2 12.2 0 0 0-3.658 0 8 8 0 0 0-.412-.833.05.05 0 0 0-.052-.025c-1.125.194-2.22.534-3.257 1.011a.04.04 0 0 0-.021.018C.356 6.024-.213 9.047.066 12.032q.003.022.021.037a13.3 13.3 0 0 0 3.995 2.02.05.05 0 0 0 .056-.019q.463-.63.818-1.329a.05.05 0 0 0-.01-.059l-.018-.011a9 9 0 0 1-1.248-.595.05.05 0 0 1-.02-.066l.015-.019q.127-.095.248-.195a.05.05 0 0 1 .051-.007c2.619 1.196 5.454 1.196 8.041 0a.05.05 0 0 1 .053.007q.121.1.248.195a.05.05 0 0 1-.004.085 8 8 0 0 1-1.249.594.05.05 0 0 0-.03.03.05.05 0 0 0 .003.041c.24.465.515.909.817 1.329a.05.05 0 0 0 .056.019 13.2 13.2 0 0 0 4.001-2.02.05.05 0 0 0 .021-.037c.334-3.451-.559-6.449-2.366-9.106a.03.03 0 0 0-.02-.019m-8.198 7.307c-.789 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.45.73 1.438 1.613 0 .888-.637 1.612-1.438 1.612m5.316 0c-.788 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.451.73 1.438 1.613 0 .888-.631 1.612-1.438 1.612`})}),o3=({label:e,version:t,url:n,isCustom:r=!1,"data-testid":i,devBadgeTestId:a})=>k.jsxs(s3,{onClick:()=>{window.open(n,`_blank`,`noopener,noreferrer`)},$hasDevBadge:r,"aria-label":`View ${e===`Ergogen`?`Ergogen`:`Ergogen ${e}`} ${t} on GitHub`,"data-testid":i,children:[k.jsx(c2,{}),k.jsxs(c3,{children:[k.jsx(l3,{children:e}),k.jsx(u3,{$isCustom:r,children:t})]}),r&&k.jsx(d3,{"data-testid":a,children:k.jsx(f3,{children:`DEV`})})]}),s3=n.button`
  background-color: transparent;
  transition:
    color 0.15s ease-in-out,
    background-color 0.15s ease-in-out,
    border-color 0.15s ease-in-out,
    box-shadow 0.15s ease-in-out;
  border: 1px solid ${A.colors.border};
  border-radius: 6px;
  color: ${A.colors.white};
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
    background-color: ${A.colors.buttonHover};
  }
`,c3=n.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  line-height: 1.1;
  min-width: 0;
`,l3=n.span`
  font-size: 10px;
  font-weight: ${A.fontWeights.bold};
  color: ${A.colors.white};
  white-space: nowrap;
`,u3=n.span`
  font-size: 8px;
  color: ${e=>e.$isCustom?A.colors.accent:A.colors.textDark};
  white-space: nowrap;
`,d3=n.div`
  position: absolute;
  right: 0;
  top: 0;
  bottom: 0;
  width: 16px;
  background-color: ${A.colors.backgroundLighter};
  border-left: 1px solid ${A.colors.border};
  border-top-right-radius: 5px;
  border-bottom-right-radius: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
`,f3=n.span`
  font-size: 8px;
  font-weight: ${A.fontWeights.bold};
  color: ${A.colors.accent};
  transform: rotate(-90deg);
  white-space: nowrap;
  line-height: 1;
`,p3=n.div`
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
`,m3=n.div`
  position: fixed;
  top: 0;
  left: 0;
  height: 100%;
  width: ${e=>e.$width}px;
  max-width: min(600px, 90vw);
  background-color: ${A.colors.backgroundLight};
  border-right: 1px solid ${A.colors.border};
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
`,h3=n.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1rem;
  height: 3em;
  flex-shrink: 0;
  position: relative;
  z-index: 10;
`,g3=n.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1;
  min-width: 0;
`,_3=n(b)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,v3=n(c1)`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,y3=n.div`
  font-size: ${A.fontSizes.base};
  font-weight: ${A.fontWeights.semiBold};
  color: ${A.colors.white};
  cursor: pointer;
  display: flex;
  align-items: center;
`,b3=n.button`
  background: none;
  border: none;
  color: ${A.colors.textDark};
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
    font-size: ${A.fontSizes.iconLarge};
  }

  &:hover {
    background-color: ${A.colors.buttonHover};
    color: ${A.colors.text};
  }
`,x3=n.div`
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
`,S3=n.div`
  display: flex;
  gap: 10px;
  margin-bottom: 1rem;
  flex-shrink: 0;
`,C3=n.button`
  flex: 1;
  background-color: ${A.colors.accent};
  color: ${A.colors.white};
  border: none;
  border-radius: 6px;
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: ${A.fontSizes.bodySmall};
  font-weight: ${A.fontWeights.regular};
  cursor: pointer;
  transition: background-color 0.15s ease-in-out;
  padding: 0 6px;

  .material-symbols-outlined {
    font-size: 20px;
  }

  &:hover {
    background-color: ${A.colors.accentDark};
  }
`,w3=n.button`
  flex: 1;
  background-color: transparent;
  color: ${A.colors.white};
  border: 1px solid ${A.colors.border};
  border-radius: 6px;
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: ${A.fontSizes.bodySmall};
  font-weight: ${A.fontWeights.regular};
  cursor: pointer;
  transition: background-color 0.15s ease-in-out;
  padding: 0 6px;

  .material-symbols-outlined {
    font-size: 20px;
  }

  &:hover {
    background-color: ${A.colors.buttonHover};
  }
`,T3=n.div`
  position: relative;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  flex-shrink: 0;

  .search-icon {
    position: absolute;
    left: 8px;
    color: ${A.colors.textDark};
    pointer-events: none;
    font-size: 18px;
  }
`,E3=n.input`
  width: 100%;
  background-color: ${A.colors.backgroundLighter};
  border: 1px solid ${A.colors.border};
  border-radius: 6px;
  height: 36px;
  padding: 0 34px;
  color: ${A.colors.white};
  font-size: ${A.fontSizes.bodySmall};

  &:focus {
    outline: none;
    border-color: ${A.colors.accent};
  }
`,e6=n.button`
  position: absolute;
  right: 8px;
  background: none;
  border: none;
  color: ${A.colors.textDark};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;

  .material-symbols-outlined {
    font-size: 16px;
  }

  &:hover {
    color: ${A.colors.white};
  }
`,t6=n.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.5rem;
  font-size: ${A.fontSizes.bodySmall};
  color: ${A.colors.textDark};
  font-weight: ${A.fontWeights.semiBold};
  text-transform: uppercase;
  letter-spacing: 0.5px;
  flex-shrink: 0;
`,n6=n.span`
  background-color: ${A.colors.border};
  color: ${A.colors.white};
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 10px;
  font-weight: ${A.fontWeights.semiBold};
`,r6=n.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow-y: auto;
  flex: 1;
`,i6=n.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-radius: 6px;
  background-color: transparent;
  border: 1px solid
    ${e=>e.$isActive?A.colors.accent:`transparent`};
  padding: 2px 6px;
  height: 38px;
  min-width: 0;
  flex-shrink: 0;

  &:hover {
    background-color: ${A.colors.buttonHover};

    /* Show action buttons on hover */
    .item-actions-hover {
      opacity: 1;
    }
  }
`,a6=n.button`
  flex: 1;
  background: none;
  border: none;
  display: flex;
  align-items: center;
  gap: 8px;
  color: ${e=>e.$isActive?A.colors.white:A.colors.textDark};
  font-weight: ${e=>e.$isActive?A.fontWeights.semiBold:A.fontWeights.regular};
  font-size: ${A.fontSizes.bodySmall};
  text-align: left;
  cursor: pointer;
  min-width: 0;
  padding: 0;
  height: 100%;

  .material-symbols-outlined {
    font-size: 18px;
    color: ${e=>e.$isActive?A.colors.accent:A.colors.textDark};
  }

  .config-title-text {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &:hover {
    color: ${A.colors.white};
  }
`,o6=n.div.attrs({className:`item-actions-hover`})`
  display: flex;
  gap: 4px;
  opacity: ${e=>+!!e.$isActive};
  transition: opacity 0.15s ease-in-out;

  @media (max-width: 1023px) {
    opacity: 1;
  }
`,s6=n.button`
  background: none;
  border: none;
  color: ${A.colors.textDark};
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
    background-color: ${A.colors.border};
    color: ${A.colors.white};
  }
`,c6=n.form`
  display: flex;
  align-items: center;
  gap: 4px;
  width: 100%;
  height: 100%;
`,l6=n.input`
  flex: 1;
  background: transparent;
  border: none;
  height: 100%;
  padding: 0;
  color: ${A.colors.white};
  font-size: ${A.fontSizes.bodySmall};
  font-weight: ${A.fontWeights.semiBold};

  &:focus {
    outline: none;
  }
`,u6=n.button`
  background: none;
  border: none;
  color: ${A.colors.textDark};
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
    color: ${A.colors.white};
  }
`,d6=n.div`
  text-align: center;
  color: ${A.colors.textDark};
  font-size: ${A.fontSizes.bodySmall};
  margin-top: 2rem;
  font-style: italic;
`,f6=n.div`
  padding: 8px 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
`,p6=n.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  width: 100%;
`,m6=n.button`
  background-color: transparent;
  transition:
    color 0.15s ease-in-out,
    background-color 0.15s ease-in-out,
    border-color 0.15s ease-in-out,
    box-shadow 0.15s ease-in-out;
  border: 1px solid ${A.colors.border};
  border-radius: 6px;
  color: ${A.colors.white};
  display: flex;
  align-items: center;
  padding: 8px 12px;
  text-decoration: none;
  cursor: pointer;
  font-size: ${A.fontSizes.bodySmall};
  line-height: 16px;
  gap: 6px;
  height: 34px;

  .material-symbols-outlined {
    font-size: ${A.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${A.colors.buttonHover};
  }
`,h6=n.div`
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
    background-color: ${A.colors.accent};
  }

  @media (max-width: 639px) {
    display: none;
  }
`,g6=({isOpen:e,onClose:t,deleteConfig:n,duplicateConfig:r,selectConfig:i,"data-testid":a})=>{let o=O.useRef(e),[s,c]=O.useState(e),[l,d]=O.useState(360),f=O.useRef(!1),p=O.useRef(0),m=O.useRef(360),h=u(),g=B(e=>e.configs),_=B(e=>e.activeConfigId),v=B(e=>e.isPreview),[y,b]=O.useState(``),[x,S]=O.useState(null),[C,w]=O.useState(``),T=O.useMemo(()=>{let e=g;if(y.trim()){let t=y.toLowerCase().split(/\s+/).filter(Boolean);t.length>0&&(e=g.filter(e=>{let n=e.name.toLowerCase();return t.some(e=>n.includes(e))}))}return[...e].sort((e,t)=>{let n=e.updatedAt?new Date(e.updatedAt).getTime():0,r=t.updatedAt?new Date(t.updatedAt).getTime():0;if(n!==r)return r-n;let i=e.createdAt?new Date(e.createdAt).getTime():0,a=t.createdAt?new Date(t.createdAt).getTime():0;return i===a?e.name.localeCompare(t.name):a-i})},[g,y]),ee=()=>{i(null),h(`/new`),t()},E=()=>{P(`bulk_download_dialog_opened`,{stored_configs_count:g.length}),Q({isBulkDownloadOpen:!0}),t()},D=e=>{i(e),h(`/`),t()},te=(e,t)=>{S(e),w(t)},ne=e=>{(!C.trim()||ua(e,C.trim()))&&S(null)},re=(e,r)=>{if(window.confirm(`Are you sure you want to delete "${r}"?`)){n(e);let r=_===e,i=g.length<=1;!v&&(r||i)&&(h(`/new`),t())}};O.useEffect(()=>{let t=o.current;e&&!t?c(!0):!e&&t&&c(!1),e||(S(null),f.current&&(f.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)),o.current=e},[e]),O.useEffect(()=>{if(y.trim())return ln(1e3,()=>{P(`search_performed`,{query_length:y.trim().length})})},[y]),O.useEffect(()=>{let e=e=>{if(!f.current)return;let t=e.clientX-p.current,n=m.current+t,r=Math.min(600,window.innerWidth*.9);d(Math.max(360,Math.min(n,r)))},t=()=>{f.current&&(f.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)},n=e=>{if(!f.current)return;e.preventDefault();let t=e.touches[0];if(!t)return;let n=t.clientX-p.current,r=m.current+n,i=Math.min(600,window.innerWidth*.9);d(Math.max(360,Math.min(r,i)))},r=()=>{f.current&&(f.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)};return window.addEventListener(`mousemove`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`touchmove`,n,{passive:!1}),window.addEventListener(`touchend`,r),window.addEventListener(`touchcancel`,r),()=>{window.removeEventListener(`mousemove`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`touchmove`,n),window.removeEventListener(`touchend`,r),window.removeEventListener(`touchcancel`,r),f.current&&(f.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)}},[]);let ie=e=>{e.preventDefault(),e.stopPropagation();let t=`touches`in e?e.touches[0]:e;t&&(f.current=!0,m.current=l,p.current=t.clientX,document.body.style.cursor=`col-resize`,document.body.style.userSelect=`none`)};O.useEffect(()=>{if(!e)return;let n=e=>{e.key===`Escape`&&t()};return window.addEventListener(`keydown`,n),()=>{window.removeEventListener(`keydown`,n)}},[e,t]);let ae=O.useMemo(()=>rt(`github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935`),[]);return O.useEffect(()=>(e?document.body.style.overflow=`hidden`:document.body.style.overflow=``,()=>{document.body.style.overflow=``}),[e]),k.jsxs(k.Fragment,{children:[k.jsx(p3,{"data-testid":a,onClick:t,$isOpen:e,$isOpening:s}),k.jsxs(m3,{"data-testid":a&&`${a}-panel`,$isOpen:e,$isOpening:s,$width:l,onClick:e=>e.stopPropagation(),children:[k.jsx(h6,{onMouseDown:ie,onTouchStart:ie,"data-testid":a&&`${a}-resize-handle`}),k.jsxs(h3,{children:[k.jsxs(g3,{children:[k.jsx(_3,{to:`/`,onClick:t,"aria-label":`Go to home page`,"data-testid":`side-nav-logo-button`,children:k.jsx(v3,{})}),k.jsxs(y3,{onClick:t,children:[`Ergogen`,ae.isCustom&&k.jsx(p2,{versionInfo:ae,"data-testid":`sidebar-dev-chip`})]})]}),k.jsx(b3,{onClick:t,"data-testid":a&&`${a}-close`,"aria-label":`Close navigation panel`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})})]}),k.jsxs(x3,{children:[k.jsxs(S3,{children:[k.jsxs(C3,{onClick:ee,"aria-label":`New`,"data-testid":`side-nav-new-config-button`,children:[k.jsx(`span`,{className:`material-symbols-outlined`,children:`add`}),k.jsx(`span`,{children:`New`})]}),g.length>0&&k.jsxs(w3,{onClick:E,"aria-label":`Download All`,"data-testid":`side-nav-download-all-button`,children:[k.jsx(`span`,{className:`material-symbols-outlined`,children:`download`}),k.jsx(`span`,{children:`Download All`})]})]}),k.jsxs(T3,{children:[k.jsx(`span`,{className:`material-symbols-outlined search-icon`,children:`search`}),k.jsx(E3,{type:`text`,placeholder:`Search configurations...`,value:y,onChange:e=>b(e.target.value),"aria-label":`Search configurations`}),y&&k.jsx(e6,{onClick:()=>b(``),children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})})]}),k.jsxs(t6,{children:[k.jsx(`span`,{children:`Saved Configurations`}),k.jsx(n6,{children:T.length})]}),k.jsxs(r6,{children:[T.map(e=>{let t=!v&&e.id===_,n=x===e.id;return k.jsx(i6,{$isActive:t,"data-testid":`config-item-${e.id}`,children:n?k.jsxs(c6,{onSubmit:t=>{t.preventDefault(),ne(e.id)},children:[k.jsx(l6,{type:`text`,value:C,onChange:e=>w(e.target.value),autoFocus:!0,"aria-label":`Rename input`}),k.jsx(u6,{type:`submit`,"aria-label":`Save name`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`check`})}),k.jsx(u6,{type:`button`,onClick:()=>S(null),"aria-label":`Cancel rename`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})})]}):k.jsxs(k.Fragment,{children:[k.jsxs(a6,{onClick:()=>D(e.id),$isActive:t,title:e.name,children:[k.jsx(`span`,{className:`material-symbols-outlined`,children:`description`}),k.jsx(`span`,{className:`config-title-text`,children:e.name})]}),k.jsxs(o6,{$isActive:t,children:[k.jsx(s6,{onClick:()=>te(e.id,e.name),"aria-label":`Rename configuration ${e.name}`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`edit`})}),k.jsx(s6,{onClick:()=>r(e.id),"aria-label":`Duplicate configuration ${e.name}`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`content_copy`})}),k.jsx(s6,{onClick:()=>re(e.id,e.name),"aria-label":`Delete configuration ${e.name}`,children:k.jsx(`span`,{className:`material-symbols-outlined`,children:`delete`})})]})]})},e.id)}),T.length===0&&k.jsx(d6,{children:`No configurations found`})]})]}),k.jsx(f6,{children:k.jsxs(p6,{children:[k.jsxs(m6,{onClick:()=>{window.open(`https://docs.ergogen.xyz/`,`_blank`,`noopener,noreferrer`)},"aria-label":`Open documentation`,"data-testid":`side-nav-docs-button`,children:[k.jsx(`span`,{className:`material-symbols-outlined`,children:`description`}),k.jsx(`span`,{children:`Docs`})]}),k.jsx(m6,{onClick:()=>{window.open(`https://discord.ergogen.xyz`,`_blank`,`noopener,noreferrer`)},"aria-label":`Join the Discord community`,"data-testid":`side-nav-discord-button`,children:k.jsx(a3,{})}),k.jsx(o3,{label:`Web UI`,version:Ee,url:`https://github.com/ceoloide/ergogen-gui`,"data-testid":`side-nav-gui-version-button`}),k.jsx(o3,{label:`Ergogen`,version:ae.displayText,url:ae.url,isCustom:ae.isCustom,"data-testid":`side-nav-ergogen-version-button`,devBadgeTestId:`side-nav-ergogen-dev-badge`})]})})]})]})},_6=class extends ey{parseUrl(e){let t=`main`,n,r=fv(e).pathname.split(`/`).filter(Boolean),[i,a]=r;if(!i||!a)throw Error(`Invalid Codeberg URL. Must contain owner and repository name.`);let o=a,s=r.length===2||r.length===5&&r[2]===`src`&&(r[3]===`branch`||r[3]===`commit`);return s?r.length===5&&(t=r[4]??t):r.length>=5&&r[2]===`src`&&(r[3]===`branch`||r[3]===`commit`)?(t=r[4]??t,n=r.slice(5).join(`/`)):n=r.slice(2).join(`/`),o.endsWith(`.git`)&&(o=o.slice(0,-4)),{owner:i,repo:o,branch:t,filePath:n,isRepoRoot:s}}async fetchFileContent(e,t,n,r){let i=`https://codeberg.org/api/v1/repos/${e}/${t}/raw/${n}?ref=${r}`,a=await fetch(i);if(a.status===429)throw new $(cv(`codeberg.org`,a));if(!a.ok)throw Error(`Failed to fetch file content from Codeberg API: ${a.status}`);return await a.text()}async listDirectory(e,t,n,r){let i=`https://codeberg.org/api/v1/repos/${e}/${t}/contents${n?`/${n}`:``}?ref=${r}`,a=await fetch(i);if(a.status===429)throw new $(cv(`codeberg.org`,a));if(!a.ok){let e=`Failed to list directory from Codeberg API: ${a.status}`;throw a.status===404?new lv(e):Error(e)}let o=await a.json();if(!Array.isArray(o))throw Error(`Target path is not a directory`);return o.map(e=>{let t=e.path||e.name;return e.type===`submodule`?{name:e.name,path:t,type:`submodule`,commit:e.sha}:{name:e.name,path:t,type:e.type}})}};bv.register(new _6,[`codeberg.org`,`www.codeberg.org`]);var v6=new class extends ey{parseUrl(e){let t=`main`,n,r=!0,i=fv(e),a=i.origin,o=i.pathname.split(`/`).filter(Boolean),[s,c]=o;if(!s||!c)throw Error(`Invalid Forgejo/Gitea URL. Must contain owner and repository name.`);let l=c;return(r=o.length===2||o.length===5&&o[2]===`src`&&(o[3]===`branch`||o[3]===`commit`))?o.length===5&&(t=o[4]??t):o.length>=5&&o[2]===`src`&&(o[3]===`branch`||o[3]===`commit`)?(t=o[4]??t,n=o.slice(5).join(`/`)):n=o.slice(2).join(`/`),l.endsWith(`.git`)&&(l=l.slice(0,-4)),{owner:s,repo:l,branch:t,filePath:n,isRepoRoot:r,host:a}}async fetchFileContent(e,t,n,r,i){let a=`${i}/api/v1/repos/${e}/${t}/raw/${n}?ref=${r}`,o=await fetch(a);if(o.status===429)throw new $(cv(new URL(i).host,o));if(!o.ok)throw Error(`Failed to fetch file content from Gitea/Forgejo API: ${o.status}`);return await o.text()}async listDirectory(e,t,n,r,i){let a=`${i}/api/v1/repos/${e}/${t}/contents${n?`/${n}`:``}?ref=${r}`,o=await fetch(a);if(o.status===429)throw new $(cv(new URL(i).host,o));if(!o.ok){let e=`Failed to list directory from Gitea/Forgejo API: ${o.status}`;throw o.status===404?new lv(e):Error(e)}let s=await o.json();if(!Array.isArray(s))throw Error(`Target path is not a directory`);return s.map(e=>{let t=e.path||e.name;return e.type===`submodule`?{name:e.name,path:t,type:`submodule`,commit:e.sha}:{name:e.name,path:t,type:e.type}})}};bv.register(v6);var y6=({processInjectionsWithConflictResolution:e,setError:t,showAddressError:n})=>{let[r,i]=O.useState(!1),a=O.useRef(!1);return O.useEffect(()=>{let r=e=>{F(e instanceof Error?e:String(e),!1,`repository_load`,`REPOSITORY_LOAD_FAILED`),n(`Failed to load from remote repository: ${e instanceof Error?e.message:String(e)}`)};a.current||(a.current=!0,(async()=>{let a=new URLSearchParams(window.location.search),o=a.get(`github`),s=a.get(`codeberg`),c=iy(a);if(c){if(s&&!s.includes(`codeberg.org`))c=`https://codeberg.org/${s}`;else if(o&&!o.includes(`github.com`))c=`https://github.com/${o}`;else if(!o&&!s){let e=oy(`forgejo`,c);if(`error`in e){n(e.error),F(e.error,!1,`repository_load`,`REPOSITORY_LOAD_FAILED`);return}c=e.url}i(!0),N.info(`[useConfigLoader] Loading from URL parameter:`,c);try{let n=await ry(c);N.debug(`[useConfigLoader] Fetch result:`,{configLength:n.config.length,footprintsCount:n.footprints.length,outlinesCount:n.outlines.length,configPath:n.configPath,rateLimitWarning:n.rateLimitWarning}),n.rateLimitWarning&&t(n.rateLimitWarning),await e(rv(n.footprints,n.outlines,n.templates),n.config)}catch(e){r(e)}finally{i(!1)}}})().catch(r))},[e,t,n]),{isLoading:r}},b6=()=>{let[e]=U(`debug`),[t]=U(`autoGen`),[n]=U(`autoGen3D`),[r]=U(`kicanvasPreview`),[i]=U(`stlPreview`),[a]=U(`autorouting`),[o]=U(`sendUsageMetrics`),s=O.useRef(null);O.useEffect(()=>{xt()},[o]),O.useEffect(()=>{let c={debug:e,autoGen:t,autoGen3D:n,kicanvasPreview:r,stlPreview:i,autorouting:a,sendUsageMetrics:o},{sendUsageMetrics:l,...u}=c,d=s.current;if(s.current=c,!d){P(`settings_loaded`,{...u});return}let f=Object.keys(c).find(e=>c[e]!==d[e]);P(`setting_changed`,{...f?{setting_name:f,setting_value:c[f]}:{},...u})},[e,t,n,r,i,a,o])},x6={setInjectionInput:ip,setConfigInput:hm,generateNow:q,getCurrentInjections:()=>np()??[],setError:L},S6=e=>{let t=B(e=>e.configInput),n=dp(),r=gl(e=>e.isWorkerReady),i=Tm(e=>e.showSettings),[a]=U(`debug`),[o]=U(`autoGen`),[s]=U(`autoGen3D`);O.useEffect(()=>of(),[]),O.useEffect(()=>{fa()},[]),O.useEffect(()=>{e&&L(e)},[e]),O.useEffect(hl,[]),b6();let{currentConflict:c,processInjectionsWithConflictResolution:l,handleConflictResolution:u,handleConflictCancel:d}=up(x6),{isLoading:f}=y6({processInjectionsWithConflictResolution:l,setError:L,showAddressError:fm});return O.useEffect(()=>{let c=new URLSearchParams(window.location.search);pl({configInput:t,injectionInput:n,autoGen:o,autoGen3D:s,debug:a,showSettings:i,isConfigLoading:f,generatesOnLoad:!e&&!iy(c),isWorkerReady:r})},[t,n,o,s,a,i,f,e,r]),{currentConflict:c,handleConflictResolution:u,handleConflictCancel:d}};function C6(e,t,n){e.addEventListener(`statechange`,()=>{e.state===`installed`&&(navigator.serviceWorker.controller?(N.info(`[SW] New content is available. Will be used when all existing tabs are closed or you reload.`),n?.onUpdate?.(t)):(N.info(`[SW] Content is cached for offline use.`),n?.onSuccess?.(t)))})}async function w6(e,t){try{let n=await navigator.serviceWorker.register(e),r=null,i=e=>{e!==null&&e!==r&&(r=e,C6(e,n,t))};n.addEventListener(`updatefound`,()=>i(n.installing)),n.waiting&&navigator.serviceWorker.controller?t?.onUpdate?.(n):i(n.installing)}catch(e){F(e instanceof Error?e:String(e),!1,`service_worker`,`SERVICE_WORKER_FAILED`)}}async function T6(e,t){try{let n=await fetch(e,{headers:{"Service-Worker":`script`}}),r=n.headers.get(`content-type`);n.status===404||r!==null&&r.indexOf(`javascript`)===-1?(await(await navigator.serviceWorker.ready).unregister(),window.location.reload()):await w6(e,t)}catch{N.info(`[SW] No internet connection found. App is running in offline mode.`)}}var E6=3e4,eb=e=>{try{let t=JSON.parse(e);if(t&&typeof t==`object`)return t}catch{try{let t=E.load(e);if(t&&typeof t==`object`)return t}catch{return e}}return e},tb=async(e,t,n)=>{n.addEventListener(`abort`,e.dispose,{once:!0});try{return await e.request(t,{timeoutMs:E6}).response}finally{n.removeEventListener(`abort`,e.dispose),e.dispose()}},nb=async(e,t,n,r,i)=>{if(r())throw Error(`Aborted`);let a=is(),o;if(!a)throw new j(`GENERATION_WORKER_FAILED`,{cause:`Failed to create Ergogen worker`});try{o=await tb(ns(a,`export-compile-`),{type:`generate`,inputConfig:eb(e),injectionInput:t,options:{debug:n}},i)}catch(e){throw e instanceof K?e.reason===`cancelled`?Error(`Aborted`):e.reason===`timeout`?new j(`GENERATION_WORKER_TIMEOUT`,{cause:`Compilation timed out`}):new j(`GENERATION_WORKER_FAILED`,{cause:e.message}):e}if(o.type===`error`)throw new j(o.code,{cause:o.error});return o.results},rb=(e,t)=>F(t,!1,`bulk_download`,e),ib=async(e,t,n)=>{if(t()||!e.cases||Object.keys(e.cases).length===0)return e;let r=as();if(!r)return rb(`STL_WORKER_FAILED`,`Failed to create JSCAD worker`),e;try{let t=await tb(rs(r),{type:`batch_jscad_to_stl`,results:e},n);if(t.type===`success`)return t.results??e;rb(`STL_CONVERSION_FAILED`,t.error??`Conversion failed`)}catch(e){if(!(e instanceof K))throw e;e.reason===`timeout`?rb(`STL_CONVERSION_FAILED`,`Conversion timed out`):e.reason===`crashed`&&rb(`STL_WORKER_FAILED`,e.message)}return e},ab=async(e,t,n,r,i)=>{let a=ao(n),o={...t},s=[];for(let[t,n]of Object.entries(e)){if(i())break;let c=Object.values(o).find(e=>e.sourceName===t);if(c&&tu(c,e,a)===`fresh`||!xl(t,o,n))continue;let l=Cl(t,Object.keys(e),o,{});try{let e=await r(n);if(e.pcb===n)continue;o[l]={sourceName:t,routedName:l,pcb:e.pcb,dsn:e.dsn,ses:e.ses,sourcePcb:n,settingsKey:a,status:e.status,unrouted:e.unrouted,stoppedBy:e.stoppedBy,durationMs:e.durationMs}}catch(e){if(i())break;if(e instanceof Su&&e.reason===`no_nets`)continue;let t=e instanceof Error?e.message:String(e);F(t,!1,`bulk_download`,Cu(e)),s.push({routedName:l,message:t})}}return{entries:o,failures:s}},ob=async(e,t,n,r,i,a,o,s={})=>{let c=new Tg.default,l=new Set,u=()=>o()||s.signal?.aborted===!0;if(i){for(let[t,n]of e.entries()){if(u())return;a(t,e.length,n.name);let r=Eg(l,n.name);c.file(`${r}.yaml`,n.config)}if(t&&t.length>0){if(u())return;e_(c,t)}return u()?void 0:(a(e.length,e.length,`Creating ZIP...`),await n_(c,`ergogen-config-all`),{succeededCount:e.length,failedCount:0})}let d=To(t),f=e.map(e=>({configRecord:e,folderName:Eg(l,e.name)})),p=new AbortController,m=()=>p.abort();s.signal?.addEventListener(`abort`,m,{once:!0});let h=ro(s.settings),g,_=Promise.resolve(),v=e=>{let t=_.then(()=>{if(u())throw Error(`Aborted`);return(g??=td()).routePcb(e,{settings:h,signal:p.signal})});return _=t.catch(()=>void 0),t},y=new Set,b=0,x=0,S=0,C=Math.min(4,navigator.hardwareConcurrency||2),w=async({configRecord:i,folderName:o})=>{if(u())return;y.add(i.name),a(b,e.length,Array.from(y).join(`, `));let l=c.folder(o);if(!l)y.delete(i.name),b++,a(b,e.length,Array.from(y).join(`, `));else try{let e=await nb(i.config,d,n,u,p.signal),a=e;if(r&&e.cases&&Object.keys(e.cases).length>0&&(a=await ib(e,u,p.signal)),u())return;let o=i.id!==void 0&&s.existingRoutedByConfigId?.[i.id]||{},{entries:c,failures:f}=s.autorouteUnrouted?await ab(a.pcbs??{},o,h,v,u):{entries:o,failures:[]};if(u())return;l.file(`config.yaml`,i.config);let m=l.folder(`outputs`);if(m){t_(m,i.config,wl(a,c).results??a,n,r);for(let{routedName:e,message:t}of f)m.folder(`pcbs`)?.file(`${e}.error.txt`,`Autorouting failed: ${t}`)}t&&t.length>0&&e_(l,t),x++}catch(e){if(u())return;S++;let t=se(e);F(`Failed to compile config ${i.name}: ${t}`,!1,`bulk_download`,e instanceof j?e.code:void 0),l.file(`config.yaml`,i.config),l.file(`error.txt`,`Compilation failed: ${t}`)}finally{y.delete(i.name),b++,u()||a(b,e.length,Array.from(y).join(`, `))}};try{let t=[...f],n=[],r=async()=>{if(u()||t.length===0)return;let e=t.shift();await w(e),await r()};for(let e=0;e<Math.min(C,t.length);e++)n.push(r());return await Promise.all(n),u()?void 0:(a(e.length,e.length,`Creating ZIP...`),await n_(c,`ergogen-export-all`),{succeededCount:x,failedCount:S})}finally{m(),s.signal?.removeEventListener(`abort`,m)}},sb=n.div`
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
`,cb=n.div`
  background-color: ${A.colors.backgroundLight};
  border: 1px solid ${A.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,lb=n.h2`
  margin: 0 0 1rem 0;
  font-size: ${A.fontSizes.h3};
  color: ${A.colors.text};
`,ub=n.div`
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 1.5rem;
`,db=n.button`
  background: none;
  border: none;
  color: ${A.colors.textDark};
  font-size: 11px;
  font-weight: ${A.fontWeights.regular};
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s ease;

  &:hover {
    background-color: ${A.colors.border};
    color: ${A.colors.white};
  }
`,fb=n.div`
  border: 1px solid ${A.colors.border};
  background-color: ${A.colors.background};
  border-radius: 6px;
  padding: 0.5rem;
  max-height: 200px;
  overflow-y: auto;
  margin-bottom: 0.5rem;
  display: flex;
  flex-direction: column;
  gap: 6px;
`,pb=n.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,mb=n.span`
  color: ${A.colors.text};
  font-size: 13px;
  user-select: none;
`,hb=n.label`
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  width: 100%;
  padding: 4px 0;
`,gb=n.input.attrs({type:`checkbox`})`
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;
`,_b=n.div`
  width: 16px;
  height: 16px;
  background-color: ${e=>e.$checked?A.colors.accent:`transparent`};
  border: 2px solid
    ${e=>e.$checked?A.colors.accent:A.colors.border};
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
    border: solid ${A.colors.white};
    border-width: 0 2px 2px 0;
    transform: rotate(45deg) translate(-0.5px, -1px);
  }

  ${hb}:hover & {
    border-color: ${A.colors.accent};
  }
`,vb=n.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  margin-bottom: 1rem;
`,yb=n.span`
  color: ${A.colors.text};
  font-size: ${A.fontSizes.base};
  user-select: none;
`,bb=n.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: pointer;
`,xb=n.input`
  opacity: 0;
  width: 0;
  height: 0;
`,Sb=n.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?A.colors.accent:A.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,Cb=n.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?`18px`:`2px`};
  width: 16px;
  height: 16px;
  background-color: ${A.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,wb=n.div`
  background-color: ${A.colors.warning};
  border: 1px solid ${A.colors.warningDark};
  border-radius: 6px;
  padding: 10px 12px;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  color: ${A.colors.warningDark};
  font-size: 13px;
  line-height: 1.4;

  .material-symbols-outlined {
    font-size: 18px;
    flex-shrink: 0;
    margin-top: 1px;
    color: ${A.colors.warningDark};
  }
`,Tb=n.div`
  display: flex;
  gap: 0.75rem;
  justify-content: flex-end;
  margin-top: auto;
`,Eb=n.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 1.5rem;
`,e8=n.div`
  background-color: ${A.colors.border};
  height: 8px;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 8px;
  width: 100%;
`,t8=n.div`
  background-color: ${A.colors.accent};
  height: 100%;
  transition: width 0.15s ease-out;
`,n8=n.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
`,r8=n.div`
  color: ${A.colors.text};
  max-width: 80%;
`,i8=n.span`
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,a8=n.ul`
  margin: 4px 0 0 16px;
  padding: 0;
  list-style-type: disc;
  color: ${A.colors.textDark};
  font-size: 13px;
  text-align: left;
  max-height: 80px;
  overflow-y: auto;

  li {
    margin-bottom: 2px;
  }
`,o8=n.span`
  color: ${A.colors.textDark};
  font-weight: ${A.fontWeights.semiBold};
`,s8=n(Z)`
  background-color: ${A.colors.backgroundLighter};
  color: ${A.colors.textDark};

  &:hover {
    background-color: ${A.colors.buttonHover};
  }
`,c8=n(s8)`
  width: 100%;
`,l8=({isOpen:e,configs:t,injections:n,debug:r=!1,stlPreview:i,onClose:a,autorouting:o=!1,isPreview:s=!1,activeConfigId:c,routedPcbs:l,autoroutingSettings:u,"data-testid":d})=>{let[f,p]=O.useState(new Set),[m,h]=O.useState(!0),[g,_]=O.useState(!1),[v,y]=O.useState(!1),[b,x]=O.useState(0),[S,C]=O.useState(``),w=O.useRef(!1),T=O.useRef(null),ee=O.useRef(t);if(ee.current=t,O.useEffect(()=>(e&&(p(new Set(ee.current.map(e=>e.id))),y(!1),x(0),C(``),w.current=!1),()=>{w.current=!0,T.current?.abort()}),[e]),!e)return null;let E=e=>{p(e?new Set(t.map(e=>e.id)):new Set)},D=(e,t)=>{let n=new Set(f);t?n.add(e):n.delete(e),p(n)},te=async()=>{if(f.size===0)return;y(!0),x(0),C(``),w.current=!1;let e=new AbortController;T.current=e;let d=t.filter(e=>f.has(e.id));P(`bulk_download_started`,{selected_configs_count:f.size,only_configs:m});try{let t=o&&!m&&!s?await _u(d.map(({id:e})=>e)):void 0;if(e.signal.aborted)return;t&&c&&f.has(c)&&l&&(t[c]={...t[c],...l});let a=await ob(d,n,r,i,m,(t,n,r)=>{e.signal.aborted||(x(t),C(r))},()=>w.current,{existingRoutedByConfigId:t,autorouteUnrouted:o&&g,settings:u,signal:e.signal});e.signal.aborted||(a&&a.succeededCount===0&&a.failedCount>0?P(`bulk_download_failed`,{selected_configs_count:f.size,failed_configs_count:a.failedCount,only_configs:m,failure_reason:`all_configs_failed`}):a&&a.failedCount>0?P(`bulk_download_partial`,{selected_configs_count:f.size,failed_configs_count:a.failedCount,only_configs:m}):P(`bulk_download_completed`,{selected_configs_count:f.size,only_configs:m}))}catch(t){e.signal.aborted||(F(t instanceof Error?t:String(t),!1,`bulk_download`,`BULK_DOWNLOAD_FAILED`),P(`bulk_download_failed`,{selected_configs_count:f.size,only_configs:m,failure_reason:`export_threw`,...t instanceof j?{error_code:t.code}:{}}))}finally{e.signal.aborted||a()}},ne=()=>{v&&!w.current&&P(`bulk_download_cancelled`,{selected_configs_count:f.size,completed_configs_count:b,only_configs:m}),w.current=!0,T.current?.abort(),a()},re=f.size>0?b/f.size*100:0;return k.jsx(sb,{"data-testid":d,children:k.jsxs(cb,{"data-testid":d&&`${d}-box`,children:[k.jsx(lb,{children:`Download Configurations`}),v?k.jsxs(k.Fragment,{children:[k.jsxs(Eb,{children:[k.jsx(e8,{children:k.jsx(t8,{style:{width:`${re}%`}})}),k.jsxs(n8,{children:[k.jsx(r8,{children:S?S.includes(`, `)?k.jsxs(`div`,{children:[`Generating:`,k.jsx(a8,{children:S.split(`, `).map(e=>k.jsx(`li`,{children:e},e))})]}):k.jsxs(i8,{children:[`Generating `,S]}):k.jsx(i8,{children:`Preparing...`})}),k.jsxs(o8,{children:[b,` / `,f.size]})]})]}),k.jsx(Tb,{children:k.jsx(c8,{onClick:ne,size:`medium`,children:`Cancel`})})]}):k.jsxs(k.Fragment,{children:[k.jsx(fb,{children:t.map(e=>{let t=f.has(e.id);return k.jsx(pb,{children:k.jsxs(hb,{htmlFor:`bulk-check-${e.id}`,children:[k.jsx(gb,{id:`bulk-check-${e.id}`,checked:t,onChange:t=>D(e.id,t.target.checked)}),k.jsx(_b,{$checked:t}),k.jsx(mb,{children:e.name})]})},e.id)})}),k.jsxs(ub,{children:[k.jsx(db,{onClick:()=>E(!0),children:`Select All`}),k.jsx(db,{onClick:()=>E(!1),children:`Deselect All`})]}),k.jsxs(vb,{children:[k.jsx(yb,{children:`Only download configs`}),k.jsxs(bb,{$checked:m,htmlFor:`only-configs-switch`,children:[k.jsx(xb,{type:`checkbox`,id:`only-configs-switch`,checked:m,onChange:e=>h(e.target.checked)}),k.jsx(Sb,{$checked:m}),k.jsx(Cb,{$checked:m})]})]}),o&&!m&&k.jsxs(vb,{children:[k.jsx(yb,{id:`autoroute-pcbs-label`,children:`Autoroute PCBs`}),k.jsxs(bb,{$checked:g,htmlFor:`autoroute-pcbs-switch`,children:[k.jsx(xb,{type:`checkbox`,role:`switch`,id:`autoroute-pcbs-switch`,"aria-labelledby":`autoroute-pcbs-label`,checked:g,onChange:e=>_(e.target.checked)}),k.jsx(Sb,{$checked:g}),k.jsx(Cb,{$checked:g})]})]}),!m&&k.jsxs(wb,{children:[k.jsx(`span`,{className:`material-symbols-outlined`,children:`warning`}),k.jsxs(`span`,{children:[`Warning: Exporting generated outputs for multiple configurations may take a long time depending on the number of selected configurations, their complexity, and CPU speed.`,o&&g&&` Autorouting can take several minutes per board.`]})]}),k.jsxs(Tb,{children:[k.jsx(s8,{onClick:ne,size:`medium`,children:`Cancel`}),k.jsxs(Z,{onClick:()=>void te(),disabled:f.size===0,size:`medium`,children:[`Download (`,f.size,`)`]})]})]})]})})},u8=null,d8=!1,f8=e=>F(e,!1,`share_link`,`SHARE_LINK_INVALID`),p8=()=>{d8||(u8=uh(),d8=!0,u8&&!u8.success&&f8(u8.message));let e=u8;O.useState(()=>tp([]));let t=null,n=e?.success?e.config:null,[r,i]=O.useState(null);return O.useEffect(()=>{i(n)},[n]),e&&(e.success||(t=e.message),window.history.replaceState(null,``,window.location.pathname+window.location.search)),k.jsxs(k.Fragment,{children:[k.jsx(m8,{hasInitialSharedConfig:n!==null,pendingSharedConfig:r}),k.jsx(g8,{shareLinkError:t})]})},m8=({hasInitialSharedConfig:e,pendingSharedConfig:t})=>{let n=B(e=>e.configInput!==``),r=c(),a=function(){let[e,t]=O.useState(null),n=O.useRef(!1),r=new URLSearchParams(window.location.search).has(`force_update`);if(O.useEffect(()=>{(function(e){if(!(`serviceWorker`in navigator)||new URL(`/`,window.location.href).origin!==window.location.origin)return;let t=()=>{let t=s1(`service-worker.js`);window.location.hostname===`localhost`||window.location.hostname===`[::1]`||window.location.hostname.match(/^127(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}$/)?(T6(t,e),navigator.serviceWorker.ready.then(()=>{N.info(`[SW] This web app is being served cache-first by a service worker. See https://cra.link/PWA for more details.`)})):w6(t,e)};document.readyState===`complete`?t():window.addEventListener(`load`,t,{once:!0})})({onUpdate:e=>{t(e)}})},[]),r)return()=>{N.info(`[SW] Force-update triggered via ?force_update URL parameter.`),window.location.reload()};if(e)return()=>{if(n.current)return;n.current=!0;let t;if(`serviceWorker`in navigator){let e=!1;navigator.serviceWorker.addEventListener(`controllerchange`,()=>{e||(e=!0,t?.(),window.location.reload())})}let r=e.waiting;r?(r.postMessage({type:`SKIP_WAITING`}),t=ln(1e3,()=>window.location.reload())):window.location.reload()}}(),o=function(){let[e,t]=O.useState(null),[n,r]=O.useState(!1),i=O.useRef(!1),[a,o]=O.useState(!1),s=new URLSearchParams(window.location.search).has(`force_install`);return O.useEffect(()=>{{let e=typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(display-mode: standalone)`).matches,t=window.navigator.standalone===!0;o(e||t)}let e=e=>{e.preventDefault(),t(e),N.info(`[PWA] beforeinstallprompt event fired and captured.`)},n=()=>{N.info(`[PWA] appinstalled event fired.`),o(!0),i.current=!1,r(!1)};return window.addEventListener(`beforeinstallprompt`,e),window.addEventListener(`appinstalled`,n),()=>{window.removeEventListener(`beforeinstallprompt`,e),window.removeEventListener(`appinstalled`,n)}},[]),{onInstall:()=>{if(!i.current){if(P(`pwa_install_click`),i.current=!0,r(!0),e){let n=e;Promise.resolve().then(()=>n.prompt()).then(()=>n.userChoice).then(e=>{e.outcome===`accepted`?(N.info(`[PWA] User accepted the install prompt`),P(`pwa_install_accepted`),o(!0)):(N.info(`[PWA] User dismissed the install prompt`),P(`pwa_install_dismissed`))}).catch(()=>{}).finally(()=>{i.current=!1,r(!1),t(null)})}else N.info(`[PWA] Install prompt triggered (deferredPrompt is not available on this device/browser)`),alert(`PWA installation is not supported by this browser or is restricted on this device. If you are on iOS/iPadOS, please open this site in Safari and select "Add to Home Screen" from the Share menu.`),i.current=!1,r(!1)}},isAvailable:!!e||s,isInstalled:a,isInstalling:n}}();O.useEffect(()=>{P(`page_view`,{page_path:r.pathname,stored_configs_count:z().configs.length})},[r.pathname]);let l=O.useRef(!1),[u,d]=O.useState(e),{currentConflict:f,processInjectionsWithConflictResolution:p,handleConflictResolution:m,handleConflictCancel:h}=up({setInjectionInput:ip,setConfigInput:bm,generateNow:q,getCurrentInjections:()=>np()??[],onComplete:async(e,t)=>{let n=yo(t);if(!n.ok)throw n.error.cause},setError:L}),[g,_]=O.useState(null),v=(e,t)=>{let n=Ee,r=it(`github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935`),i=!0,a,o,s;if(e){let t=at(n),r=at(e);t&&r&&!ot(t,r)&&(i=!1,a={current:n,shared:e})}if(t){if(ct(t)&&t!==r){i=!1;let e=rt(t);s={shared:t,url:e.url,label:e.label}}let e=st(r)||xo(),n=st(t);if(e&&n){let t=at(e),r=at(n);t&&r&&!ot(t,r)&&(i=!1,o={current:e,shared:n})}}return{isCompatible:i,guiWarning:a,ergogenWarning:o,customErgogenWarning:s}},b=O.useCallback((e,t)=>{t!==void 0&&t.length>0?p(t,e).catch(e=>{F(e instanceof Error?e:String(e),!1,`share_link`),L(`Failed to process injections: ${e instanceof Error?e.message:`Unknown error`}`)}):(bm(e),q(e,np(),{pointsonly:!1}).catch(G(L,`Failed to generate`)))},[p]),x=()=>{g&&(P(`shared_config_accepted`,{has_injections:!!(g.injections&&g.injections.length>0),injections_count:g.injections?.length||0}),b(g.config,g.injections),_(null))},S=()=>{g&&P(`shared_config_declined`,{has_injections:!!(g.injections&&g.injections.length>0),injections_count:g.injections?.length||0}),_(null)};O.useEffect(()=>{if(!t||l.current)return;l.current=!0,d(!1);let e=v(t.guiVersion,t.ergogenVersion);e.isCompatible?b(t.config,t.injections):_({config:t.config,injections:t.injections,report:e})},[t,b]),O.useEffect(()=>{let e=()=>{let e=uh();if(e){if(e.success){let t=e.config,n=v(t.guiVersion,t.ergogenVersion);n.isCompatible?b(t.config,t.injections):_({config:t.config,injections:t.injections,report:n}),window.history.replaceState(null,``,window.location.pathname+window.location.search)}else f8(e.message),L(e.message),window.history.replaceState(null,``,window.location.pathname+window.location.search)}};return window.addEventListener(`hashchange`,e),()=>{window.removeEventListener(`hashchange`,e)}},[b]);let C=u||g!==null||f!==null;return k.jsxs(k.Fragment,{children:[g&&k.jsx(dg,{report:g.report,onAccept:x,onCancel:S,"data-testid":`share-compatibility-dialog`}),f&&k.jsx(gp,{injectionName:f.name,injectionType:f.type,onResolve:(e,t)=>{m(e,t).catch(h8)},onCancel:h,"data-testid":`conflict-dialog`}),k.jsx(_8,{}),k.jsx(_4,{onUpdate:a}),k.jsx(x4,{visible:gl(oc),"data-testid":`loading-bar`}),k.jsx(i3,{}),k.jsx(v8,{}),k.jsx(y8,{children:k.jsxs(s,{children:[k.jsx(y,{path:`/`,element:n?k.jsx(b0,{pwaState:o}):C?null:k.jsx(i,{to:{pathname:`/new`,search:r.search},replace:!0})}),k.jsx(y,{path:`/new`,element:k.jsx(f2,{createNewConfig:_m,selectConfig:gm})}),k.jsx(y,{path:`*`,element:k.jsx(i,{to:`/`,replace:!0})})]})})]})},h8=G(L,`Failed to resolve the library conflict`),g8=({shareLinkError:e})=>{let{currentConflict:t,handleConflictResolution:n,handleConflictCancel:r}=S6(e);return t?k.jsx(gp,{injectionName:t.name,injectionType:t.type,onResolve:(e,t)=>{n(e,t).catch(h8)},onCancel:r,"data-testid":`conflict-resolution-dialog`}):null},_8=()=>{let e=dp(),t=B(e=>e.configs),n=B(e=>e.activeConfigId),r=B(e=>e.isPreview),i=Tm(e=>e.isBulkDownloadOpen),[a]=U(`debug`),[o]=U(`stlPreview`),[s]=U(`autorouting`),[c]=U(`autoroutingSettings`),l=sf(e=>e.routedPcbs);return i?k.jsx(l8,{isOpen:!0,configs:t,injections:e,debug:a,stlPreview:o,autorouting:s,isPreview:r,activeConfigId:n??void 0,routedPcbs:l,autoroutingSettings:c,onClose:()=>Q({isBulkDownloadOpen:!1}),"data-testid":`bulk-download-dialog`}):null},v8=()=>k.jsx(g6,{isOpen:Tm(e=>e.showSideNav),onClose:()=>Q({showSideNav:!1}),deleteConfig:ym,duplicateConfig:vm,selectConfig:gm,"data-testid":`side-navigation`}),y8=n.div`
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  overflow: auto;
`,b8=!1,x8=e=>{b8||=(e.editor.defineTheme(`ergogen-theme`,{base:`vs-dark`,inherit:!0,rules:[],colors:{"editor.background":A.colors.backgroundLight}}),!0)};xt();var S8=n.div`
  display: flex;
  flex-direction: column;
  color: ${A.colors.text};
  height: 100%;
  width: 100%;
  font-family: ${A.fonts.body};
`,C8=w`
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
    font-family: ${A.fonts.body};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    color: ${A.colors.text};
  }

  code {
    font-family: ${A.fonts.code};
  }

  /*
   * KiCanvas paints an aqua :host background, and takes its height from its
   * width with an aspect ratio. This rule overrides both.
   */
  kicanvas-embed {
    background-color: transparent;
    height: 100%;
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
`;t.config({paths:{vs:s1(`monaco/vs`)}}),t.init().then(e=>{x8(e);let t=document.getElementById(`root`);te.createRoot(t).render(k.jsx(O.StrictMode,{children:k.jsx(l,{basename:`/`,children:k.jsxs(S8,{children:[k.jsx(C8,{}),k.jsx(p8,{})]})})}))}).catch(e=>{F(e instanceof Error?e:String(e),!0,`unhandled_rejection`)});export{A as i,et as n,N as r,F as t};