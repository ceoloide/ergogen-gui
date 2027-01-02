const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/PcbPreview-DZ2WuzfO.js","assets/rolldown-runtime-9C0vUP4u.js","assets/vendor-kiakkPm6.js","assets/StlPreview-9XsS03-7.js","assets/three-tr8YP5nt.js"])))=>i.map(i=>d[i]);
import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{A as i,C as t,D as a,E as n,F as r,I as o,M as s,N as c,O as l,P as u,R as d,S as f,T as p,_ as m,b as h,f as g,g as _,h as v,j as y,k as b,m as x,p as S,v as C,w,x as T,y as E}from"./vendor-kiakkPm6.js";import{t as D}from"./js-yaml-CSDpS7SG.js";import{t as ee}from"./jszip-CoA1kNXB.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var O=e(d()),te=e(r()),k=`const svg = require('../svg');

module.exports = svg.outline([
    ""  // Add your SVG path(s) here
]);`,ne=(e,t)=>e===`outline`&&(e=>/^\s*</.test(e))(t)?`.svg`:`.js`,A=h(),re=({className:e,options:t,injection:n,setInjection:r,"data-testid":i,"aria-label":a})=>{let o=e=>{e&&r({...n,content:e})},s=ne(n.type,n.content)===`.svg`?`xml`:`javascript`;return A.jsx(ie,{className:e,"data-testid":i,"aria-label":a,children:A.jsx(f,{height:`100%`,language:s,onChange:o,value:n.content,theme:`ergogen-theme`,options:t})})},ie=n.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  margin-left: 0.5rem;
`,j={colors:{accent:`#28a745`,accentDark:`#1e8e1e`,accentDarker:`#1e7e34`,accentSecondary:`#239923`,background:`#222222`,backgroundLight:`#2a2a2a`,backgroundLighter:`#333333`,border:`#3f3f3f`,borderLight:`#c1c1c1`,text:`#ffffff`,textDark:`#ccc`,textDarker:`#aaa`,textDarkest:`#666`,error:`#ff6d6d`,errorDark:`#a31111`,warning:`hsl(45, 100%, 90%)`,warningDark:`hsl(32, 79%, 40%)`,warningIcon:`hsl(45, 100%, 55%)`,info:`hsl(206, 94%, 92%)`,infoDark:`hsl(206, 100%, 30%)`,success:`hsl(120, 73%, 92%)`,successDark:`hsl(120, 50%, 35%)`,white:`#fff`,buttonHover:`#3f3f3f`,buttonSecondaryHover:`#676767`,badgeFootprint:`#007bff`,badgeOutline:`#e83e8c`,badgeTemplate:`#fd7e14`,resizeHandleTint:`#e6e1ff`},fonts:{body:`'Roboto', sans-serif`,code:`source-code-pro, Menlo, Monaco, Consolas, 'Courier New', monospace`},fontSizes:{xs:`0.4rem`,sm:`0.8rem`,base:`1rem`,lg:`1.2rem`,xl:`2.5rem`,iconSmall:`13px`,iconMedium:`16px`,iconLarge:`24px`,bodySmall:`13px`,bodyMedium:`1rem`,bodyLarge:`1.2rem`,h1:`2.5rem`,h2:`2rem`,h3:`1.5rem`},fontWeights:{regular:400,semiBold:600,bold:700},spacing:{buttonGap:`10px`},buttonSizes:{large:{padding:`1rem 2rem`,fontSize:`1rem`},medium:{padding:`0.7rem 1.4rem`,fontSize:`1rem`},small:{padding:`8px 12px`,fontSize:`0.8rem`},icon:{padding:`8px 12px`,fontSize:`0.4rem`}}},ae={GENERATION_WORKER_FAILED:{kind:`app`,message:`The generation worker failed to load or threw an uncaught error.`,fix:`Reload the page. If the error comes back, report it with this console output.`},STL_WORKER_FAILED:{kind:`app`,message:`The STL conversion worker failed to load or threw an uncaught error.`,fix:`Reload the page. If the error comes back, turn off STL Preview in the settings and report the error with this console output.`},STL_CONVERSION_FAILED:{kind:`app`,message:`The STL conversion worker could not convert a case.`,fix:`Check that the case has a closed outline and an extrusion. If it does, report the error with this console output.`},STL_PREVIEW_FAILED:{kind:`app`,message:`The 3D preview of a case failed to render.`,fix:`Check that the browser has WebGL turned on. If the error comes back, turn off STL Preview in the settings and report the error with this console output.`},GENERATION_WORKER_TIMEOUT:{kind:`app`,message:`The generation worker did not finish in time.`,fix:`Generate the configuration alone in the editor. If it finishes there, download fewer configurations at once.`},CONFIG_INVALID:{kind:`config`,message:`Ergogen could not generate the configuration.`,fix:`Correct the configuration as the error under the editor says, then generate again.`},INJECTION_INVALID:{kind:`config`,message:`A custom footprint or template could not be loaded.`,fix:`Correct or delete the custom footprint or template that the error names, then generate again.`},SHARE_LINK_INVALID:{kind:`config`,message:`The app could not read the configuration in a share link.`,fix:`Copy the whole link again, or ask its sender for a new one.`},SHARE_LINK_COPY_FAILED:{kind:`app`,message:`The browser did not let the app copy a share link.`,fix:`Select the link in the dialog and copy it by hand, or allow clipboard access for this site.`},REPOSITORY_LOAD_FAILED:{kind:`config`,message:`The app could not load a configuration from a repository.`,fix:`Check the address of the repository, that it is public, and that it holds an Ergogen configuration, then load it again.`},LOCAL_FILE_LOAD_FAILED:{kind:`config`,message:`The app could not load a configuration from a local file.`,fix:`Choose a YAML or JSON file, or a ZIP or EKB archive that holds a configuration, then load it again.`},AUTOROUTING_BOARD_INVALID:{kind:`config`,message:`The autorouter could not read a PCB or its extra rules.`,fix:`Set the template of the PCB to kicad8, and correct the extra rules in the settings as the message beside the PCB says.`},AUTOROUTING_FAILED:{kind:`app`,message:`The autorouter stopped before it routed a PCB.`,fix:`Reload the page and route the PCB again, with a longer time limit in the settings if it ran out of time. If the error comes back, report it with this console output.`},BULK_DOWNLOAD_FAILED:{kind:`app`,message:`The app could not create the archive of the configurations.`,fix:`Download fewer configurations at once. If the error comes back, report it with this console output.`},CONFIG_STORAGE_FAILED:{kind:`app`,message:`The app could not read or write the configurations in the browser storage.`,fix:`Allow this site to store data, and free space if the storage is full. Do not clear the data of this site, because that deletes the configurations.`},SERVICE_WORKER_FAILED:{kind:`app`,message:`The browser did not register the service worker, so the app does not work offline.`,fix:`Allow this site to store data, then reload the page. Private windows can block service workers.`},UNCLASSIFIED:{kind:`app`,message:`The app caught an error that has no diagnostic code.`,fix:`Report the error with this console output, so that a maintainer can give it a code.`}},oe=class extends Error{code;constructor(e,t){super(ae[e].message,t),this.name=`DiagnosticError`,this.code=e}},se=e=>e instanceof oe&&e.cause!==void 0?se(e.cause):e instanceof Error?e.message:String(e),ce=`https://github.com/ceoloide/ergogen-gui/blob/main/docs/diagnostics.md`,le=`.agents/skills/ergogen-gui-diagnostics/SKILL.md`,ue=(e,t,n)=>{let r=ae[e],i=e.toLowerCase();return[`${e}: ${r.message}`,...n===r.message?[]:[`Error: ${n}`],`Location: ${t}`,`Fix: ${r.fix}`,`Docs: ${ce}#${i}`,`Agents: ${le}#${i}`].join(`
`)},de=(e,t,n)=>{try{return{ok:!0,value:n()}}catch(n){return{ok:!1,error:{kind:e,key:t,cause:n}}}},fe=e=>{if(!e.ok)throw e.error.cause;return e.value},pe=e=>de(`read`,e,()=>localStorage.getItem(e)),me=(e,t)=>de(`write`,e,()=>localStorage.setItem(e,t)),he=e=>de(`remove`,e,()=>localStorage.removeItem(e)),ge=(e,t)=>de(`parse`,e,()=>JSON.parse(t)),_e=e=>{let t=pe(e);return t.ok?t.value?ge(e,t.value):{ok:!0,value:void 0}:t},ve=(e,t)=>de(`write`,e,()=>localStorage.setItem(e,JSON.stringify(t))),ye=`ergogen:config`,be=`ergogen:multi-config`,xe=`LOCAL_STORAGE_CONFIG`,Se=`ergogen:deleted-config`,Ce=`ergogen:settings`,we=`ergogen:config:`,Te=`ergogen:consent:sendUsageMetrics`,Ee=`ergogen:injection`,et=`0.24.10`,tt=()=>{let e=typeof window<`u`?window.location?.search:typeof self<`u`?self.name:``;return new URLSearchParams(e).has(`debug`)},nt=()=>tt(),rt=()=>nt()?`?debug`:``,M={debug:(...e)=>{nt()&&console.debug(...e)},info:(...e)=>{nt()&&console.info(...e)},warn:(...e)=>console.warn(...e),error:(...e)=>console.error(...e)},it=e=>{let t=`v${C.version}`,n=C.version,r=typeof C.repository==`string`?C.repository:typeof C.repository==`object`&&C.repository!==null&&`url`in C.repository?C.repository.url:`https://github.com/ergogen/ergogen`,i=r.startsWith(`github:`)?r.replace(`github:`,`https://github.com/`):r.replace(/^git\+/,``).replace(/\.git$/,``);if(!e)return{label:t,url:i,displayText:n,isCustom:!1,isHash:!1,isTag:!1};if(e.includes(`@`)){let t=e.split(`@`),n=t[1]||e;return{label:e,url:e.startsWith(`ergogen@`)?`${i}/releases/tag/v${n}`:`https://www.npmjs.com/package/${t[0]}`,displayText:n,isCustom:!0,isHash:!1,isTag:!0}}let a=e.startsWith(`github:`)?e.slice(7):e,[o,s]=a.split(`#`),c=o===`ergogen/ergogen`,l=`https://github.com/${o}`;if(c){if(!s)return{label:`latest`,url:l,displayText:n,isCustom:!1,isHash:!1,isTag:!1};if(/^v\d+\.\d+\.\d+$/.test(s))return{label:s,url:`${l}/releases/tag/${s}`,displayText:s.slice(1),isCustom:!1,isHash:!1,isTag:!0};let e=s.length===40&&/^[0-9a-fA-F]{40}$/.test(s),r=e?t:s;return{label:s,url:e?`${l}/commit/${s}`:`${l}/tree/${s}`,displayText:r,isCustom:!0,isHash:e,isTag:!e}}if(!s)return{label:a,url:l,displayText:n,isCustom:!0,isHash:!1,isTag:!1};let u=s.length===40&&/^[0-9a-fA-F]{40}$/.test(s),d=u?t:s;return{label:a,url:u?`${l}/commit/${s}`:`${l}/tree/${s}`,displayText:d,isCustom:!0,isHash:u,isTag:!u}},at=e=>{if(!e||e===`undefined`||e===`null`)return`github:ergogen/ergogen#v${C.version}`;if(e.includes(`@`)){let t=e.split(`@`),n=t[1]||e,r=t[0];return`github:${r===`ergogen`?`ergogen/ergogen`:r}#v${n}`}let[t,n]=(e.startsWith(`github:`)?e.slice(7):e).split(`#`);return n?`github:${t}#${n}`:`github:${t}#v${C.version}`},ot=e=>{let t=e.replace(/^v/,``).match(/^(\d+)\.(\d+)\.(\d+)/);return t?[Number(t[1]),Number(t[2]),Number(t[3])]:null},st=(e,t)=>{let[n,r,i]=e,[a,o,s]=t;return n===a?r===o?i>=s:r>o:n>a},ct=e=>e.match(/(?:^|#|@|v)(\d+\.\d+\.\d+)/)?.[1]??null,lt=e=>{let[t]=(e.startsWith(`github:`)?e.slice(7):e).split(`#`);return!e.startsWith(`github:`)&&!e.includes(`/`)?!1:t!==`ergogen/ergogen`},ut=()=>{if(typeof window>`u`)return!1;let e=window.navigator;return typeof window.matchMedia==`function`&&window.matchMedia(`(display-mode: standalone)`).matches||e.standalone===!0},dt=e=>{if(typeof window>`u`)return!0;if(window.__FORCE_ANALYTICS__===!0||e&&e.startsWith(`G-TEST`))return!1;let t=window.location.hostname;return!!(t===`localhost`||t===`127.0.0.1`||t===`[::1]`||t.endsWith(`.localhost`))},ft=()=>{if(typeof document>`u`||!document.cookie)return;let e=document.cookie.split(`;`);for(let t of e){let e=t.indexOf(`=`),n=(e>-1?t.substring(0,e):t).trim();if(n.startsWith(`_ga`)){document.cookie=`${n}=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`;let e=window.location.hostname.split(`.`);for(;e.length>0;){let t=e.join(`.`);document.cookie=`${n}=; Path=/; Domain=.${t}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,document.cookie=`${n}=; Path=/; Domain=${t}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,e.shift()}}}},pt=()=>{if(typeof indexedDB<`u`)try{indexedDB.deleteDatabase(`workbox-background-sync`)}catch{}},mt=()=>{if(typeof window<`u`&&window.location)return`${window.location.origin&&window.location.origin!==`null`?window.location.origin:`${window.location.protocol||`https:`}//${window.location.hostname||`localhost`}`}${window.location.pathname||`/`}`},ht=()=>{if(typeof document>`u`||!document.referrer)return{};let e;try{e=new URL(document.referrer)}catch{return{}}return{page_referrer:e.origin===window.location.origin?`${e.origin}${e.pathname}`:document.referrer}},gt,_t=e=>{let t=_e(e);if(t.ok)return t.value;if(t.error.kind!==`parse`)throw t.error.cause},vt=()=>{if(_t(`ergogen:config:sendUsageMetrics`)===!1)return!0;let e=_t(Ce);return typeof e==`object`&&!!e&&`sendUsageMetrics`in e&&e.sendUsageMetrics===!1},yt=()=>{if(typeof window>`u`)return!1;if(gt!==void 0)return gt;try{let e=_t(Te);if(typeof e==`boolean`)return e;if(vt())return!1}catch{return!1}return!ut()},bt=e=>{gt=ve(`ergogen:consent:sendUsageMetrics`,e).ok?void 0:e},xt=!1,St=()=>{if(typeof window>`u`)return;let e=yt(),t=`G-46F2L343EK`,n=dt(t),r=document.getElementById(`gtag-script`);if(r||(xt=!1),e&&!n){delete window[`ga-disable-`+t];let e=window,n={send_page_view:!1,allow_google_signals:!1,allow_ad_personalization_signals:!1},i=()=>e.gtag?.(`set`,{page_location:mt(),...ht()});if(r)xt&&=(i(),e.gtag?.(`config`,t,{...n,...ht()}),!1);else{let r=document.createElement(`script`);r.async=!0,r.src=`https://www.googletagmanager.com/gtag/js?id=${t}`,r.id=`gtag-script`,document.head.appendChild(r);let a=e.dataLayer||[];e.dataLayer=a,e.gtag=function(){a.push(arguments)},e.gtag(`js`,new Date),i(),e.gtag(`config`,t,{...n,...ht()}),xt=!1}sn()}else window[`ga-disable-`+t]=!0,r&&(xt=!0),ft(),pt(),cn()},Ct=new Set([`yaml`,`yml`,`json`,`zip`,`ekb`]),wt=e=>{let t=e.lastIndexOf(`.`),n=t>=0?e.slice(t+1).toLowerCase():``;return Ct.has(n)?n:`other`},Tt=new Set([`footprint`,`outline`,`template`]),Et=e=>Tt.has(e)?e:`other`,en=100,tn=/^at\s|^[^\s@]*@\S+:\d+:\d+$/,nn=e=>{if(!e.stack)return;let t=String(e),n=(e.stack.startsWith(t)?e.stack.slice(t.length):e.stack).split(`
`).map(e=>e.trim()).filter(e=>tn.test(e));return n.length>0?n.join(` `).slice(0,en):void 0},N=(e,t)=>{if(yt()&&!dt(`G-46F2L343EK`)&&window.gtag){let n={page_location:mt(),...ht()};window.gtag(`set`,n),window.gtag(`event`,e,{...n,gui_version:et,ergogen_version:at(`github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935`),is_pwa:ut(),...t})}},P=(e,t,n,r=`UNCLASSIFIED`)=>{let i=e instanceof oe?e.code:r;M.error(ue(i,n,se(e))),N(`exception`,{description:`[${n}] ${i}`,fatal:t,error_stack:e instanceof Error?nn(e):void 0,error_code:i,error_kind:ae[i].kind,error_location:n})},rn=!1,an=e=>{P(e.error||e.message,!1,`unhandled_error`)},on=e=>{P(e.reason||`Unhandled Promise Rejection`,!1,`unhandled_rejection`)},sn=()=>{typeof window<`u`&&(rn||=(window.addEventListener(`error`,an),window.addEventListener(`unhandledrejection`,on),!0))},cn=()=>{typeof window<`u`&&(rn&&=(window.removeEventListener(`error`,an),window.removeEventListener(`unhandledrejection`,on),!1))},ln=e=>{e?.click()},un=(e,t)=>{let n=setTimeout(t,e);return()=>clearTimeout(n)},dn=e=>{let[t,n]=O.useState(null);O.useEffect(()=>{if(t)return un(e,()=>n(null))},[t,e]);let r=O.useCallback(()=>n({}),[]);return[t!==null,r]},fn=4e4,pn=(e,t)=>{let n=URL.createObjectURL(e);un(fn,()=>URL.revokeObjectURL(n));let r=document.createElement(`a`);r.href=n,r.download=t,document.body.appendChild(r);try{r.click()}finally{r.remove()}},mn=e=>{let[t,n]=O.useState();return O.useEffect(()=>{let t=URL.createObjectURL(e);return n(t),()=>URL.revokeObjectURL(t)},[e]),t},hn=e(o()),gn=260,_n=8,vn=6,yn=n.button`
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
    font-size: ${j.fontSizes.iconMedium};
  }
`,bn=n.div`
  position: fixed;
  z-index: 1100;
  width: min(${gn}px, 100vw - ${16}px);
  box-sizing: border-box;
  padding: 0.5rem 0.75rem;
  border-radius: 6px;
  border: 1px solid ${j.colors.border};
  background-color: ${j.colors.backgroundLighter};
  color: ${j.colors.text};
  font-family: ${j.fonts.body};
  font-size: ${j.fontSizes.bodySmall};
  line-height: 1.4;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
`,xn=e=>{let t=Math.min(gn,window.innerWidth-16),n=e.left+e.width/2-t/2,r=Math.max(_n,Math.min(n,window.innerWidth-t-_n));return e.top>window.innerHeight/2?{left:r,bottom:window.innerHeight-e.top+vn}:{left:r,top:e.bottom+vn}},Sn=({label:e,icon:t,color:n,children:r})=>{let[i,a]=O.useState(null),o=O.useRef(null),s=O.useRef(null),c=O.useRef(null),l=O.useId(),u=i!==null,d=()=>{o.current&&a(xn(o.current.getBoundingClientRect()))},f=()=>a(null);return m(o,e=>{s.current?.contains(e.target)||f()}),v(`Escape`,()=>a(null)),_(`scroll`,u?f:null,window,{capture:!0}),_(`resize`,u?f:null,window),A.jsxs(A.Fragment,{children:[A.jsx(yn,{ref:o,type:`button`,"aria-label":e,"aria-expanded":u,"aria-describedby":l,$color:n,onPointerEnter:e=>{e.pointerType===`mouse`&&d()},onPointerLeave:e=>{e.pointerType===`mouse`&&f()},onPointerDown:e=>{c.current={pointerType:e.pointerType,wasOpen:u}},onClick:()=>{let e=c.current;c.current=null,e?.pointerType===`mouse`?d():(e?e.wasOpen:u)?f():d()},onFocus:d,onBlur:f,children:A.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:t})}),hn.createPortal(A.jsx(bn,{ref:s,id:l,role:`tooltip`,hidden:!u,style:i??void 0,children:r}),document.body)]})},Cn=p`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,wn={stale:`This file was generated from a previous version of the output or autorouting settings. Refresh it to route the current board.`,orphaned:`This file was generated from a previous version of the output, and its source board is no longer in the output (it was removed, or PCB generation is off). It can only be deleted.`},Tn=n.div`
  display: flex;
  flex-wrap: ${e=>e.$wrap?`wrap`:`nowrap`};
  justify-content: space-between;
  align-items: center;
  padding-bottom: 0.75rem;

  @media (max-width: 639px) {
    padding-bottom: 0.75rem;
  }
`,En=n.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${j.fontSizes.bodySmall};
  cursor: ${e=>e.$hasPreview?`pointer`:`default`};
  border-bottom: ${e=>e.$active?`2px solid ${j.colors.accent}`:`2px solid transparent`};
  border-top: 2px solid transparent;
  opacity: ${e=>e.$disabled?.5:1};
  color: ${e=>e.$disabled||e.$stale?j.colors.textDarker:j.colors.white};
`,er=n.div`
  white-space: nowrap;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  margin-left: auto;
  gap: ${j.spacing.buttonGap};
  align-items: center;
`,tr=n.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: ${j.spacing.buttonGap};
  align-items: center;
`,nr=n.a`
  background-color: ${j.colors.background};
  border: none;
  border-radius: 6px;
  color: ${j.colors.white};
  display: flex;
  align-items: center;
  padding: 4px 6px;
  text-decoration: none;
  cursor: pointer;
  font-size: ${j.fontSizes.bodySmall};
  line-height: 16px;
  height: 28px;

  .material-symbols-outlined {
    font-size: ${j.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${j.colors.buttonHover};
  }
`,rr=n.button`
  background-color: ${j.colors.background};
  border: none;
  border-radius: 6px;
  color: ${j.colors.white};
  display: flex;
  align-items: center;
  padding: 4px 6px;
  cursor: pointer;
  font-size: ${j.fontSizes.bodySmall};
  line-height: 16px;
  height: 28px;

  .material-symbols-outlined {
    font-size: ${j.fontSizes.iconMedium} !important;
  }

  &:hover:not(:disabled) {
    background-color: ${j.colors.buttonHover};
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  &[aria-busy='true'] .material-symbols-outlined {
    animation: ${Cn} 1s linear infinite;
  }
`,ir=n.span`
  font-size: ${j.fontSizes.bodySmall};
  color: ${j.colors.textDarker};
  white-space: normal;
  text-align: right;
`,ar=n.a`
  background-color: ${j.colors.background};
  border: none;
  border-radius: 6px;
  color: ${j.colors.white};
  display: flex;
  align-items: center;
  padding: 4px 6px;
  text-decoration: none;
  cursor: not-allowed;
  font-size: ${j.fontSizes.bodySmall};
  line-height: 16px;
  height: 28px;
  opacity: 0.5;

  .material-symbols-outlined {
    font-size: ${j.fontSizes.iconMedium} !important;
    animation: ${Cn} 1s linear infinite;
  }
`,or=({fileName:e,extension:t,content:n,preview:r,setPreview:i,previewKey:a,pending:o,freshness:s,onAutoroute:c,autorouteDisabled:l,onRefresh:u,onDelete:d,onCancel:f,progressLabel:p,"data-testid":m})=>{let h=`${e}.${t}`,g=o??(t===`stl`&&!n),_=g||t===`kicad_pcb`&&!r,v=()=>{g||(N(`download_button_clicked`,{download_type:t,source:`downloads_panel`}),pn(new Blob([n],{type:`octet/stream`}),h))},y=()=>{r&&!_&&i(r)},b=m?`${m}-${t}`:void 0;return A.jsxs(Tn,{"data-testid":b,$wrap:!!(s||p||c||u||d||f),children:[A.jsxs(En,{$active:a===r?.key,$hasPreview:!!r,$disabled:_,$stale:s!==void 0,onClick:y,"data-testid":b&&`${b}-preview`,children:[e,`.`,t]}),A.jsxs(er,{children:[p&&A.jsx(ir,{children:p}),A.jsxs(tr,{children:[s&&A.jsx(Sn,{label:`Why ${h} is out of date`,icon:`warning`,color:j.colors.warningIcon,children:wn[s]}),c&&A.jsx(rr,{type:`button`,onClick:c,disabled:l!==void 0,"aria-busy":l===`busy`||void 0,title:l===`unsupported`?`Requires the kicad8 template`:void 0,"aria-label":`Autoroute ${h}`,children:A.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:l===`busy`?`progress_activity`:`route`})}),u&&A.jsx(rr,{type:`button`,onClick:u,"aria-label":`Refresh ${h}`,children:A.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:`refresh`})}),d&&A.jsx(rr,{type:`button`,onClick:d,"aria-label":`Delete ${h}`,children:A.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:`delete`})}),f&&A.jsx(rr,{type:`button`,onClick:f,"aria-label":`Cancel autorouting ${h}`,children:A.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:`close`})}),g?A.jsx(ar,{"aria-label":`${o?`Routing`:`Generating`} ${h}`,"data-testid":b&&`${b}-loading`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`progress_activity`})}):A.jsx(nr,{onClick:v,"aria-label":`Download ${e}.${t}`,"data-testid":b&&`${b}-download`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`download`})})]})]})]})},sr={info:`info`,deprecationWarning:`warning`,skippedWarning:`warning`,routingWarning:`warning`,error:`error`},cr=[],lr=(e,t)=>e.some(t)?e.filter(e=>!t(e)):e,ur=(e,t,n,{topic:r=``,sticky:i=!1}={})=>{let a=e=>e.source===t&&e.topic===r;if(!n)return lr(e,a);let o=e.find(a);if(o?.message===n&&(o.sticky||!i))return e;let s={source:t,severity:sr[t],message:n,topic:r,sticky:i};return o?e.map(e=>e===o?s:e):[...e,s]},dr=[`error`,`deprecationWarning`,`skippedWarning`],fr=cr,pr=new Set,mr=e=>{if(e!==fr){fr=e;for(let e of pr)e()}},hr=()=>fr,gr=e=>(pr.add(e),()=>{pr.delete(e)}),F=(e,t,n)=>mr(ur(fr,e,t,n)),I=e=>F(`error`,e),_r=e=>mr(((e,t)=>lr(e,e=>e.source===t))(fr,e)),vr=`Legacy Config`,yr=`Legacy Config (older)`,br=()=>({version:2,activeConfigId:null,configs:[]}),xr=e=>typeof e==`object`&&!!e&&`version`in e&&typeof e.version==`number`,Sr=(e,t)=>{if(!e)return{container:br()};let n=ge(be,e);if(!n.ok)return{container:br(),readError:n.error};let r=n.value;if(!xr(r))return{container:br()};let i=de(`shape`,be,()=>(r.configs||[]).map(e=>({...e,createdAt:e.createdAt||t,updatedAt:e.updatedAt||t})));return i.ok?{container:{...r,configs:i.value}}:{container:br(),readError:i.error}},Cr=(e,t)=>{if(t===null)return``;let n=ge(e,t);return n.ok&&typeof n.value==`string`?n.value:t},wr=e=>e.trim()===``,Tr=(e,t,n)=>{let{container:r,readError:i}=Sr(e.multiConfig,t),a=Cr(xe,e.legacyConfig),o=Cr(ye,e.singleConfig),s=wr(o)?a:o;if(wr(s))return{container:r,stored:e,readError:i};let c=r.configs.some(e=>e.name===vr),l=new Set(r.configs.map(e=>e.name)),u=(e,r)=>{let i=e;for(let t=2;l.has(i);t++)i=`${e} ${t}`;return l.add(i),{id:n(),name:i,config:r,createdAt:t,updatedAt:t}},d=[{name:yr,text:a===s?``:a},{name:vr,text:s}].filter(({text:e})=>!wr(e)&&!(e=>c&&r.configs.some(t=>t.config===e))(e)).map(({name:e,text:t})=>u(e,t)),f={...e,legacyConfig:null,singleConfig:null},p=d.at(-1);if(!p)return{container:r,stored:f,readError:i};let m={version:2,activeConfigId:c?r.activeConfigId:p.id,configs:[...r.configs,...d]};return{container:m,stored:{...f,multiConfig:JSON.stringify(m)},readError:i}},Er=()=>{let e=pe(be);if(!e.ok)return e;let t=pe(xe);if(!t.ok)return t;let n=pe(ye);return n.ok?{ok:!0,value:{multiConfig:e.value,legacyConfig:t.value,singleConfig:n.value}}:n},ei=(e,t)=>{let n=[[be,`multiConfig`],[xe,`legacyConfig`],[ye,`singleConfig`]];for(let[r,i]of n){let n=t[i];if(n===e[i])continue;let a=n===null?he(r):me(r,n);if(!a.ok)return a}return{ok:!0,value:void 0}},ti=()=>{let e=_e(be);return e.ok?{ok:!0,value:xr(e.value)?e.value.version:1}:e},ni=({version:e,activeConfigId:t,configs:n})=>ve(be,{version:e,activeConfigId:t,configs:n}),ri=7776e6,ii=100,ai=e=>typeof e==`object`&&!!e&&`configs`in e&&Array.isArray(e.configs),oi=(e,t)=>{let n=_e(Se);if(!n.ok)return n;let{version:r=1,configs:i}=ai(n.value)?n.value:{configs:[]};return ve(Se,{version:r,configs:[...i,{...e,deletedAt:t.toISOString()}]})},si=(e,t)=>{let n=e.filter(({deletedAt:e})=>t.getTime()-new Date(e).getTime()<=ri);return n.length<=ii?n:n.sort((e,t)=>new Date(e.updatedAt).getTime()-new Date(t.updatedAt).getTime()).slice(-100)},ci=e=>{let t=_e(Se);if(!t.ok)return t;let n=t.value;if(!ai(n))return{ok:!0,value:void 0};let r=de(`shape`,Se,()=>si(n.configs,e));return r.ok?ve(Se,{version:n.version||1,configs:r.value}):r},li={isPreview:!1,previewConfig:null},ui={prefix:`Untitled`,pattern:/^Untitled\s+(\d+)$/},di={prefix:`Shared Config`,pattern:/^Shared\s+Config\s+(\d+)$/},fi=(e,{prefix:t,pattern:n})=>{let r=e.map(({name:e})=>Number(n.exec(e)?.[1]??0));return`${t} ${Math.max(0,...r)+1}`},pi=(e,t)=>e.find(e=>e.id===t),mi=(e,t,n)=>e.map(e=>e.id===t?{...e,...n}:e),L=(e,t)=>({state:e,shouldPersist:!1,shouldResetLineage:!1,shouldClearResults:!1,...t&&{rejection:t}}),hi=e=>({...L(e),shouldPersist:!0}),gi=({documentVersion:e},t,n)=>{let r=pi(t,n)?.config??``;return{state:{configs:t,activeConfigId:n,configInput:r,realtimeConfigInput:r,documentVersion:e+1,...li},shouldPersist:!0,shouldResetLineage:!0,shouldClearResults:!0}},_i=(e,t,n,{now:r,newId:i})=>{let a=i(),o={id:a,name:t,config:n,createdAt:r,updatedAt:r};return{id:a,configs:[...e,o]}},vi=(e,t,n,r)=>{let{id:i,configs:a}=_i(e.configs,t,n,r);return{...gi(e,a,i),createdId:i}},yi=(e,t,n)=>{let{id:r,configs:i}=_i(e.configs,fi(e.configs,e.isPreview?di:ui),t,n);return{...hi({...e,...li,configs:i,activeConfigId:r,configInput:t,realtimeConfigInput:t}),createdId:r,...e.isPreview&&{isSavedPreview:!0}}},bi=(e,t,n,r)=>{let i=n.trim();if(!i)return L(e,`emptyName`);let a=pi(e.configs,t);if(!a)return L(e,`notFound`);if(a.name===i)return L(e);if(e.configs.some(e=>e.id!==t&&e.name.trim().toLowerCase()===i.toLowerCase()))return L(e,`duplicateName`);let o=mi(e.configs,t,{name:i,updatedAt:r});return hi({...e,configs:o})},xi=(e,t)=>{let n=pi(e.configs,t);if(!n)return L(e,`notFound`);let r=e.configs.filter(e=>e.id!==t),i=e.activeConfigId===t?null:e.activeConfigId;return e.isPreview?{...hi({...e,configs:r,activeConfigId:i}),deletedConfig:n}:e.activeConfigId===t||r.length===0?{...gi(e,r,null),deletedConfig:n}:{...hi({...e,configs:r}),shouldResetLineage:!0,deletedConfig:n}},Si=(e,t,n)=>t===e.configInput?L(e):e.isPreview||e.activeConfigId===null?yi(e,t,n):hi({...e,configs:mi(e.configs,e.activeConfigId,{config:t,updatedAt:n.now}),configInput:t,realtimeConfigInput:t}),Ci=({configs:e,activeConfigId:t,isPreview:n})=>n?`Shared Config`:pi(e,t)?.name??``,wi=({configs:e,activeConfigId:t})=>{let n=pi(e,t),r=n?.config??``;return{configs:e,activeConfigId:n?.id??null,configInput:r,realtimeConfigInput:r,documentVersion:0,...li}},Ti=(e,t,n)=>{switch(t.type){case`selectConfig`:return t.id===null||pi(e.configs,t.id)?gi(e,e.configs,t.id):L(e,`notFound`);case`createNewConfig`:return vi(e,t.name||fi(e.configs,ui),t.config,n);case`renameConfig`:return bi(e,t.id,t.name,n.now);case`duplicateConfig`:{let r=pi(e.configs,t.id);return r?vi(e,`${r.name} (Copy)`,r.config,n):L(e,`notFound`)}case`deleteConfig`:return xi(e,t.id);case`loadPreview`:return{state:{...e,configInput:t.config,realtimeConfigInput:t.config,documentVersion:e.documentVersion+1,isPreview:!0,previewConfig:t.config},shouldPersist:!1,shouldResetLineage:!0,shouldClearResults:!0};case`savePreviewConfig`:return e.isPreview?yi(e,e.configInput,n):L(e);case`setConfigInput`:return Si(e,t.config,n);case`updateRealtimeConfigInput`:return t.config===e.realtimeConfigInput?L(e):L({...e,realtimeConfigInput:t.config});case`updatePreviewSvg`:{let{id:n,previewSvg:r}=t,i=pi(e.configs,n);if(!i||i.previewSvg===r)return L(e);let a=mi(e.configs,n,{previewSvg:r});return hi({...e,configs:a})}}},Ei={ok:!0,value:void 0},ea=({cause:e})=>P(e instanceof Error?e:String(e),!1,`config_storage`,`CONFIG_STORAGE_FAILED`),ta=e=>{e.ok||ea(e.error)},na=()=>globalThis.crypto?.randomUUID?.()??`xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx`.replace(/[xy]/g,e=>{let t=Math.random()*16|0;return(e===`x`?t:t&3|8).toString(16)}),ra=()=>{let e=fe(Er()),t=ti(),{container:n,stored:r,readError:i}=Tr(e,new Date().toISOString(),na);return i&&ea(i),fe(ei(e,r)),{state:wi(n),isFromOlderRelease:!t.ok||t.value===1||!!(e.legacyConfig||e.singleConfig)}},ia,aa=new Set,oa=()=>ia??=ra(),R=()=>oa().state,sa=e=>(aa.add(e),()=>{aa.delete(e)}),ca=({configs:e,activeConfigId:t})=>ni({version:2,activeConfigId:t,configs:e}),la=e=>{let t=oa(),n=new Date,r=Ti(t.state,e,{now:n.toISOString(),newId:na}),{state:i,shouldPersist:a,deletedConfig:o}=r;if(i===t.state)return{...r,stored:Ei};let s=a?ca(i):Ei;if(o&&!s.ok)return{state:t.state,shouldPersist:!1,shouldResetLineage:!1,shouldClearResults:!1,stored:s};ia={...t,state:i},o&&ta(oi(o,n));for(let e of aa)e();return{...r,stored:s}},ua=e=>{la({type:`updateRealtimeConfigInput`,config:e})},da=(e,t)=>{let{state:n,shouldPersist:r,rejection:i,stored:a}=la({type:`renameConfig`,id:e,name:t});return i===`emptyName`?F(`error`,`Configuration name cannot be empty`):i===`duplicateName`&&F(`error`,`A configuration named "${t.trim()}" already exists.`),fe(a),r&&N(`config_renamed`,{stored_configs_count:n.configs.length}),!i},fa=()=>{let{state:e,isFromOlderRelease:t}=oa();return t?(fe(ca(e)),ia={state:e,isFromOlderRelease:!1},e.configs.filter(({previewSvg:e})=>!e)):[]},pa=()=>ta(ci(new Date)),z=e=>O.useSyncExternalStore(sa,()=>e(R())),ma=()=>(z(({configInput:e})=>e),R().realtimeConfigInput),ha=e(x()),B={trackWidthMm:.15,clearanceMm:.2,viaDiameterMm:.56,viaDrillMm:.3,edgeClearanceMm:.2,holeClearanceMm:.2,minNeckWidthMm:.15,minTrackWidthMm:.1,minClearanceMm:.1,minViaDiameterMm:.25,minViaDrillMm:.15,extraRulesJson:``,maxPasses:200,timeLimitSeconds:300,seed:1},ga=[`trackWidthMm`,`clearanceMm`,`viaDiameterMm`,`viaDrillMm`,`edgeClearanceMm`,`holeClearanceMm`,`minNeckWidthMm`,`minTrackWidthMm`,`minClearanceMm`,`minViaDiameterMm`,`minViaDrillMm`],_a={maxPasses:{min:1,max:2e3},timeLimitSeconds:{min:10,max:1800},seed:{min:0,max:2**53-1}},va=e=>Math.round(e*1e3),ya=e=>typeof e==`object`&&!!e&&!Array.isArray(e),ba=(e,t)=>{if(typeof e!=`number`||!Number.isFinite(e))return B[t];let{min:n,max:r}=_a[t];return Math.min(r,Math.max(n,Math.round(e)))},xa=e=>{let t=ya(e)?e:{},n=Object.fromEntries(ga.map(e=>[e,((e,t)=>typeof e==`number`&&Number.isFinite(va(e))&&va(e)>=1?e:B[t])(t[e],e)]));return va(n.viaDrillMm)>=va(n.viaDiameterMm)&&(n.viaDiameterMm=B.viaDiameterMm,n.viaDrillMm=B.viaDrillMm),va(n.minViaDrillMm)>=va(n.minViaDiameterMm)&&(n.minViaDiameterMm=B.minViaDiameterMm,n.minViaDrillMm=B.minViaDrillMm),n.minNeckWidthMm=Math.min(n.minNeckWidthMm,n.trackWidthMm),{...n,extraRulesJson:typeof t.extraRulesJson==`string`?t.extraRulesJson:``,maxPasses:ba(t.maxPasses,`maxPasses`),timeLimitSeconds:ba(t.timeLimitSeconds,`timeLimitSeconds`),seed:ba(t.seed,`seed`)}},Sa=e=>{if(e.trim()===``)return{};let t;try{t=JSON.parse(e)}catch(e){return{error:`The advanced rules are not valid JSON: ${e instanceof Error?e.message:String(e)}`}}return ya(t)?{rules:t}:{error:`The advanced rules must be a JSON object.`}},Ca=e=>JSON.stringify(Object.fromEntries(Object.keys(B).map(t=>[t,e[t]]))),wa=e=>typeof e==`boolean`?e:void 0,Ta=(e,t)=>({defaultValue:t,parse:wa,legacyKey:`${we}${e}`}),Ea={debug:Ta(`debug`,!1),autoGen:Ta(`autoGen`,!0),autoGen3D:Ta(`autoGen3D`,!0),kicanvasPreview:Ta(`kicanvasPreview`,!0),stlPreview:Ta(`stlPreview`,!0),autorouting:Ta(`autorouting`,!1),sendUsageMetrics:{read:()=>yt(),write:e=>bt(e),parse:wa,legacyKey:`ergogen:config:sendUsageMetrics`},autoroutingSettings:{defaultValue:B,parse:xa}},eo=Object.keys(Ea),to=(e,t)=>{let n=Ea[e];return`read`in n?n.read():n.parse(t)??n.defaultValue},no=()=>{let e=_e(Ce),t=e.ok?(e=>typeof e!=`object`||!e||Array.isArray(e)?void 0:Object.fromEntries(Object.entries(e).filter(([e,t])=>!((e,t)=>eo.some(n=>n===e&&Ea[n].parse(t)===void 0))(e,t))))(e.value):void 0;if(t)return t;let n=Object.fromEntries(eo.flatMap(e=>{let{legacyKey:t}=Ea[e];if(!t)return[];let n=_e(t);return[[e,to(e,n.ok?n.value:void 0)]]}));return e.ok&&e.value===void 0&&ve(Ce,n),n},ro=()=>{let e=no();return{stored:e,values:Object.fromEntries(eo.map(t=>[t,to(t,e[t])]))}},io,ao=new Set,V=e=>(io??=ro()).values[e],oo=e=>(ao.add(e),()=>{ao.delete(e)}),so=(e,t)=>{let n=Ea[e],r=n.parse(t);if(r===void 0)return;io??=ro();let i=`write`in n;i&&n.write(r);let a={...io.stored,[e]:r},o=ve(Ce,a).ok;if(o||i){io={stored:o?a:io.stored,values:{...io.values,[e]:r}};for(let e of ao)e()}},co=()=>{let e=_e(Ee);if(!e.ok)return e;let{value:t}=e;return t===void 0||Array.isArray(t)?{ok:!0,value:t}:{ok:!1,error:{kind:`shape`,key:Ee,cause:TypeError(`The stored injections are not an array.`)}}},lo=e=>ve(Ee,e),uo={templates:`4.3.0`,outlines:`4.3.0`},fo=()=>C.version,po=e=>{let[t=``]=e.split(`-`),n=t.replace(/^v/,``).split(`.`);for(;n.length<3;)n.push(`0`);return n.length>3||!n.every(e=>/^\d+$/.test(e))?null:[Number(n[0]),Number(n[1]),Number(n[2])]},mo=(e,t)=>{let n=po(e),r=po(t);if(!n||!r)return!1;let[i,a,o]=n,[s,c,l]=r;return i===s&&(a>c||a===c&&o>=l)},ho=(e,t)=>{let n=ot(t),r=ot(uo[e]);return n!==null&&r!==null&&st(n,r)},H=e=>{if(typeof window<`u`&&window.location)try{let t=new URLSearchParams(window.location.search).get(`ff_${e}`);if(t===`true`)return!0;if(t===`false`)return!1}catch(e){M.warn(`[FeatureFlags] Failed to check URL query parameters:`,e)}let t={templates:``,outlines:``}[e];return t===`true`||t!==`false`&&ho(e,fo())},go=e=>!e||!Array.isArray(e)?e:e.filter(e=>{if(!Array.isArray(e)||e.length!==3)return!0;let[t]=e;return!(t===`outline`&&!H(`outlines`)||t===`template`&&!H(`templates`))}),_o=e=>{if(!e||!Array.isArray(e))return null;let t=e.some(e=>Array.isArray(e)&&e[0]===`outline`),n=e.some(e=>Array.isArray(e)&&e[0]===`template`),r=t&&!H(`outlines`),i=n&&!H(`templates`);if(r||i){let e=[];return r&&e.push(`outlines`),i&&e.push(`templates`),`Custom ${e.join(` and `)} were skipped because the respective feature flags are disabled in settings.`}return null},vo=e=>{if(!e||typeof e!=`object`||!e.pcbs||typeof e.pcbs!=`object`)return null;let t=e.pcbs;for(let e of Object.values(t))if(e&&typeof e==`object`&&(!e.template||e.template===`kicad5`)){let t=e.footprints;if(t&&typeof t==`object`){for(let e of Object.values(t))if(e&&typeof e==`object`&&typeof e.what==`string`&&e.what.startsWith(`ceoloide`))return`KiCad 5 is deprecated. Please add "template: kicad8" to your PCB definitions to avoid errors when opening PCB files with KiCad 8 or newer.`}}return null},U=(e,t)=>n=>{P(n instanceof Error?n:String(n),!1,`unhandled_rejection`),e?.(`${t}: ${se(n)}`)},W=class extends Error{name=`WorkerRequestError`;reason;constructor(e,t){super(t),this.reason=e}},yo=(e,t,n,r)=>{let i=new Map,a=0,o=!1,s=e=>{let t=i.get(e);return i.delete(e),t?.stopTimeout(),t},c=(e,t)=>s(e)?.reject(t),l=(e,t)=>{for(let n of[...i.keys()])c(n,new W(e,t))};return e.onmessage=({data:e})=>{let n=e[t];if(n!==void 0)s(n)?.resolve(e);else if(e.type===`error`)for(let t of[...i.keys()])s(t)?.resolve(e)},e.onerror=e=>{o||(l(`crashed`,e.message||`Worker crash`),r?.(e.message))},{request:(r,s)=>{let l=s?.timeoutMs;a+=1;let u=n(a,s);return{response:new Promise((n,a)=>{if(o){a(new W(`cancelled`,`The worker was disposed`));return}let s=l===void 0?void 0:AbortSignal.timeout(l),d=()=>c(u,new W(`timeout`,`The worker did not answer within ${l} ms`));s?.addEventListener(`abort`,d,{once:!0}),i.set(u,{resolve:n,reject:a,stopTimeout:()=>s?.removeEventListener(`abort`,d)});try{e.postMessage({...r,[t]:u})}catch(e){c(u,e)}}),cancel:()=>{c(u,new W(`cancelled`,`The request was cancelled`))}}},dispose:()=>{o=!0,e.terminate(),l(`cancelled`,`The worker was disposed`)}}},bo=(e,t,n)=>yo(e,`requestId`,(e,n)=>`${n?.requestIdPrefix??t}${e}-${Date.now()}`,n),xo=(e,t)=>yo(e,`configVersion`,(e,t)=>t?.configVersion??e,t),So=()=>{if(typeof window>`u`||!(`Worker`in window))return null;try{return new Worker(new URL(`/assets/ergogen.worker-CN378-tC.js`,``+import.meta.url),{type:`module`,name:rt()})}catch(e){return M.error(`Failed to create worker:`,e),null}},Co=()=>{if(typeof window>`u`||!(`Worker`in window))return null;try{return new Worker(new URL(`/assets/jscad.worker-BDnajzH9.js`,``+import.meta.url),{type:`module`,name:rt()})}catch(e){return M.error(`Failed to create JSCAD worker:`,e),null}},wo=()=>{if(typeof window>`u`||!(`Worker`in window))return null;try{return new Worker(new URL(`/assets/autorouter.worker-cV_-ctYi.js`,``+import.meta.url),{type:`module`,name:rt()})}catch{return null}};function To(e,t){if(!e||typeof e!=`object`)return!1;for(let n of t)if(e[n]===!0)return!0;for(let n of Object.keys(e))if(To(e[n],t))return!0;return!1}var Eo=e=>Math.round((e+2**-52)*100)/100,es=e=>{if(!e||typeof e!=`object`)return;let t=e.meta;if(!t||typeof t!=`object`)return;let n=t.zone;if(n){if(typeof n==`object`&&n)return n.name;if(typeof n==`string`)return n}},ts=e=>typeof e==`number`||typeof e==`string`||typeof e==`object`&&!!e;function ns(e,t,n,r){let i=D.load(e)||{},a=D.load(t)||{},o=i.outlines||{},s=Object.keys(o),c=s.filter(e=>!e.startsWith(`_`)).length,l=s.length,u=Object.keys(i.pcbs||{}).length,d=Object.keys(i.cases||{}).length,f=To(i.pcbs,[`reversible`,`reverse`]),p=i.points||{},m=Object.keys(p.zones||{}).length,h=p.zones||{},g=Object.keys(h),_=ts(p.mirror),v=_||Object.values(h).some(e=>ts(e?.mirror)),y=g.filter(e=>{let t=h[e];return t&&typeof t==`object`&&(`columns`in t||`rows`in t)}),b=y.length,x=b>0,S=``,C=``,w=``,T=0,E=Object.keys(a);if(x){let e=[...y].sort(),t=[],n=[],r=[];for(let i of e){let e=h[i],o=Object.keys(e?.columns||{}),s=Object.keys(e?.rows||{}),c=_||ts(e?.mirror),l=E.filter(e=>{let t=a[e];if(es(t)!==i)return!1;if(t&&typeof t==`object`){let e=t.meta;if(e&&typeof e==`object`&&e.mirrored===!0)return!1}return!0}).length;c&&(l*=2),t.push(o.length),n.push(s.length),r.push(l),T+=l}S=t.join(`,`),C=n.join(`,`),w=r.join(`,`)}let ee=E.map(e=>{let t=a[e],n=es(t);return{name:e,type:n&&y.includes(n)?`K`:`A`,x:Eo(t?.x??0),y:Eo(t?.y??0),r:Eo(t?.r??0)}});ee.sort((e,t)=>e.x===t.x?e.y===t.y?e.r===t.r?e.name.localeCompare(t.name):e.r-t.r:e.y-t.y:e.x-t.x);let O=function(e){function t(e,t){return e>>>t|e<<32-t}let n=[],r=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,528734635,0x5be0cd19],i=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,961987163,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,310598401,607225278,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0xfc19dc6,604807628,770255983,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x6ca6351,338241895,666307205,773529912,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,275423344,430227734,506948616,659060556,883997877,958139571,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2],a=unescape(encodeURIComponent(e));for(let e=0;e<a.length;e++){let t=a.charCodeAt(e);n[e>>2]=(n[e>>2]??0)|t<<24-e%4*8}let o=a.length;n[o>>2]=(n[o>>2]??0)|128<<24-o%4*8;let s=(o+8>>6)+1;n[s*16-1]=o*8;for(let e=0;e<s;e++){let a=[];for(let t=0;t<16;t++)a[t]=n[e*16+t]||0;for(let e=16;e<64;e++){let n=a[e-2]??0,r=a[e-7]??0,i=a[e-15]??0,o=a[e-16]??0,s=t(i,7)^t(i,18)^i>>>3,c=t(n,17)^t(n,19)^n>>>10;a[e]=o+s+r+c|0}let o=r[0],s=r[1],c=r[2],l=r[3],u=r[4],d=r[5],f=r[6],p=r[7];for(let e=0;e<64;e++){let n=t(u,6)^t(u,11)^t(u,25),r=u&d^~u&f,m=p+n+r+(i[e]??0)+(a[e]??0)|0,h=(t(o,2)^t(o,13)^t(o,22))+(o&s^o&c^s&c)|0;p=f,f=d,d=u,u=l+m|0,l=c,c=s,s=o,o=m+h|0}r[0]=r[0]+o|0,r[1]=r[1]+s|0,r[2]=r[2]+c|0,r[3]=r[3]+l|0,r[4]=r[4]+u|0,r[5]=r[5]+d|0,r[6]=r[6]+f|0,r[7]=r[7]+p|0}let c=``;for(let e of r)c+=(e>>>24&255).toString(16).padStart(2,`0`),c+=(e>>>16&255).toString(16).padStart(2,`0`),c+=(e>>>8&255).toString(16).padStart(2,`0`),c+=(e&255).toString(16).padStart(2,`0`);return c}(ee.map(e=>`${e.type}${e.x.toString()};${e.y.toString()};${e.r.toString()}`).join(`|`)).substring(0,12),te=!v&&f?T*2:T;return{total_generation_time_ms:n,count_outlines:c,count_raw_outlines:l,count_pcbs:u,count_cases:d,is_reversible:f,is_mirrored:v,count_zones:m,matrix_zones:b,has_matrix:x,matrix_col_counts:S,matrix_row_counts:C,matrix_key_counts:w,matrix_keys:T,keyboard_keys:te,config_id:O,previous_config_id:r}}var rs=5e3,is=null,as=null,os,ss=()=>{is&&=(is.cancelTimer(),null)},cs=()=>{as&&=(as.cancelTimer(),null)},ls=()=>{let e=is;e&&(ss(),N(e.name,e.payload))},us=e=>{cs(),N(`keyboard_generated`,e),os=e.config_id},ds=()=>{ls(),as&&us(as.payload)},fs=()=>{os=void 0,ls(),cs()},ps=(e,t,n)=>{ss(),n||!V(`autoGen`)?N(e,t):is={name:e,payload:t,cancelTimer:un(rs,ls)}},ms=(e,t)=>{ps(`generation_failed`,{error_code:t,error_kind:ae[t].kind,stored_configs_count:R().configs.length,trigger:e.isManual?`manual`:`auto`},e.isManual)},hs=(e,t,n)=>{let r=Math.round(n);ps(`generation_completed`,{duration_ms:r,points_count:t.points?Object.keys(t.points).length:0,pcbs_count:t.pcbs?Object.keys(t.pcbs).length:0,cases_count:t.cases?Object.keys(t.cases).length:0,has_outlines:!!t.outlines,stored_configs_count:R().configs.length,trigger:e.isManual?`manual`:`auto`},e.isManual);try{let e=ns(D.dump(t.canonical||{}),D.dump(t.points||{}),r,os);if(e.config_id===os)return;cs(),as={payload:e,cancelTimer:un(rs,()=>us(e))}}catch(e){M.error(`Failed to generate keyboard configuration analytics:`,e)}},gs=()=>{document.visibilityState===`hidden`&&ds()},_s,vs=()=>{window.addEventListener(`visibilitychange`,gs),window.addEventListener(`pagehide`,ds),_s=()=>{window.removeEventListener(`visibilitychange`,gs),window.removeEventListener(`pagehide`,ds)}},ys=()=>{_s?.(),_s=void 0,ds(),os=void 0},bs=(e,t,n,r)=>JSON.stringify([e,t,n,r]),xs=(e,t,n,r)=>{if(!n)return!1;let i=e.active?.requestKey??e.settledRequestKey;return i===t||r!==void 0&&i===r},Ss=(e,t)=>e.active===null&&e.settledVersion!==null&&t===e.settledVersion,Cs={active:null,settledVersion:null,settledRequestKey:null},ws={...Cs,version:0,isWorkerReady:!1,progress:`none`,results:null,resultsVersion:0},Ts=({progress:e})=>e!==`none`,Es=({progress:e})=>e===`converting`,ec=(e,t)=>t?{...e,results:t,resultsVersion:e.resultsVersion+1}:e,tc=e=>({...e,...Cs,version:e.version+1,progress:`none`}),nc=(e,{requestKey:t,isManual:n,isPreview:r,activeConfigId:i})=>{let a=e.version+1;return{...e,...Cs,version:a,active:{version:a,requestKey:t,isManual:n,targetConfigId:r?null:i},progress:`generating`}},rc=(e,t)=>{switch(t.type){case`workerStarted`:return e.isWorkerReady?e:{...e,isWorkerReady:!0};case`workerFailed`:return{...e,...Cs,isWorkerReady:!1,progress:`none`};case`start`:return nc(e,t);case`succeed`:{let{generation:n,results:r}=t;return e.active===n?{...ec(e,r),active:null,settledVersion:n.version,settledRequestKey:n.requestKey,progress:`none`}:e}case`fail`:return e.active===t.generation?{...e,...Cs,progress:`none`}:e;case`convert`:return Ss(e,t.version)?{...e,progress:`converting`}:e;case`converted`:return Ss(e,t.version)?{...ec(e,t.results),progress:`none`}:e;case`converterFailed`:return e.progress===`none`?e:{...e,progress:`none`};case`cancel`:return tc(e);case`clear`:return{...tc(e),results:null};case`reset`:return ws;case`setGenerating`:{let n=t.isGenerating?`generating`:`none`;return Es(e)||e.progress===n?e:{...e,progress:n}}case`setResultsVersion`:return{...e,resultsVersion:t.resultsVersion}}},ic=[`configInput`,`injectionInput`,`autoGen`,`autoGen3D`,`debug`,`showSettings`],ac=(e,t)=>{let n=[];return!t.isConfigLoading&&(e?.isConfigLoading??!0)&&t.generatesOnLoad&&t.configInput&&n.push(`generateOnLoad`),e?.showSettings&&!t.showSettings&&n.push(`restart`),ic.some(n=>e?.[n]!==t[n])&&n.push(t.autoGen&&!t.showSettings?`schedule`:`cancel`),t.isWorkerReady&&!e?.isWorkerReady&&n.push(`drawMissingImages`),n},oc=ws,sc=new Set,cc=null,lc=null,uc=!1,dc,fc=null,pc=null,mc=e=>(sc.add(e),()=>{sc.delete(e)}),hc=e=>{let t=rc(oc,e);if(t===oc)return!1;oc=t;for(let e of sc)e();return!0},gc=e=>{dc?.(),dc=void 0,hc(e)},_c=()=>{cc?.dispose(),cc=null},vc=()=>{_c();let e=So();return e?(cc=bo(e,`ergogen-generate-`,e=>{_c(),gc({type:`workerFailed`}),F(`error`,e||`Ergogen worker error`),P(e||`Worker crash`,!1,`ergogen_worker`,`GENERATION_WORKER_FAILED`)}),hc({type:`workerStarted`}),cc):(gc({type:`workerFailed`}),P(`The browser cannot start a worker`,!1,`ergogen_worker`,`GENERATION_WORKER_FAILED`),null)},yc=()=>{lc?.dispose(),lc=null},bc=()=>{let e=Co();e?(uc=!1,lc=xo(e,e=>{yc(),uc=!0,hc({type:`converterFailed`}),P(e||`Worker crash`,!1,`jscad_worker`,`STL_WORKER_FAILED`)})):P(`The browser cannot start a worker`,!1,`jscad_worker`,`STL_WORKER_FAILED`)},xc=e=>{if(!e)return;let t=``;if(typeof e==`string`)t=e;else if(Array.isArray(e))t=e.join(``);else return;return t=t.replace(/width="[^"]+"/,`width="284px"`).replace(/height="[^"]+"/,`height="134px"`),t=t.replace(/<svg/,`<svg style="background-color: rgb(51,51,51);"`),t=t.replaceAll(/stroke="#000"/g,`stroke="#AAA"`),t=t.replaceAll(/stroke:#000/g,`stroke:#AAA`)},Sc=e=>{if(!(e instanceof W))throw e},Cc=(e,t)=>{let n=xc(t.outlines?.preview?.svg||t.demo?.svg);n&&ta(la({type:`updatePreviewSvg`,id:e,previewSvg:n}).stored)},wc=e=>{try{return D.load(e)}catch{}try{return JSON.parse(e)}catch{return null}},Tc=(e,t)=>{let n=Object.values(t.cases??{});if(n.length===0||!V(`stlPreview`))return;for(let e of n)e?.jscad&&(e.stl=void 0);if(!lc&&uc&&bc(),!lc||!hc({type:`convert`,version:e}))return;let{response:r,cancel:i}=lc.request({type:`batch_jscad_to_stl`,results:t},{configVersion:e});dc=i;let a=t=>hc({type:`converted`,version:e,results:t}),o=e=>{a()&&P(e,!1,`jscad_worker`,`STL_CONVERSION_FAILED`)};r.then(e=>{e.type===`error`?o(e.error||`Unknown worker error`):a(e.results)},e=>{e instanceof W||o(String(e))})},Ec=(e,t,n)=>{if(t.type===`error`){if(!hc({type:`fail`,generation:e}))return;let n=t.error||`Unknown worker error`;P(n,!1,`ergogen_worker`,t.code),F(`error`,n),ms(e,t.code);return}let r=t.results??void 0;if(!hc({type:`succeed`,generation:e,results:r})||(t.warnings?.length&&F(`deprecationWarning`,t.warnings.join(`
`),{topic:`engine`}),!r))return;let i=performance.now()-n;e.targetConfigId&&Cc(e.targetConfigId,r),hs(e,r,i),Tc(e.version,r)},el=(e,t,{pointsonly:n,isManual:r=!1,skipIfCurrent:i})=>{let a=V(`debug`),{configInput:o,realtimeConfigInput:s,isPreview:c,activeConfigId:l}=R(),u=e===void 0||e===o?s:e;if(!u)return;let d=go(t),f=bs(u,d,n,a),p=n?bs(u,d,!1,a):void 0;if(xs(oc,f,i,p))return;let m=wc(u);mr((e=>lr(e,({source:e,sticky:t})=>!t&&dr.includes(e)))(fr));let h=performance.now();F(`deprecationWarning`,vo(m)),F(`skippedWarning`,_o(t));let g=cc??vc();if(!g){F(`error`,`Worker not available for processing request.`);return}gc({type:`start`,requestKey:f,isManual:r,isPreview:c,activeConfigId:l});let _=oc.active;if(!_)return;let{response:v,cancel:y}=g.request({type:`generate`,inputConfig:(m&&typeof m==`object`&&m.points&&n?{...m,pcbs:void 0,cases:void 0}:m)||u,injectionInput:d,options:{debug:a}},r?{requestIdPrefix:`ergogen-manual-`}:{});dc=y,v.then(e=>Ec(_,e,h),e=>{if(e instanceof W||!hc({type:`fail`,generation:_}))return;let t=String(e);F(`error`,t),P(t,!1,`ergogen_worker`),ms(_,`UNCLASSIFIED`)})},tl=U(e=>F(`error`,e),`Failed to generate`),nl=(0,ha.default)((e,t,n={pointsonly:!0})=>{if(oc.isWorkerReady)try{el(e,t,{...n,skipIfCurrent:!0})}catch(e){tl(e)}},300),G=async(e,t,n={pointsonly:!0})=>{nl.cancel(),el(e,t,n)},rl=()=>{nl.cancel(),gc({type:`clear`})},il=()=>{if(cc)for(let{id:e,name:t,config:n}of fa())e!==pc&&(M.debug(`Triggering background preview generation for: ${t}`),cc.request({type:`generate`,inputConfig:n,options:{debug:!0}},{requestIdPrefix:`background-preview-${e}-`}).response.then(t=>{t.type===`error`?M.warn(`Background generation failed for config ${e}:`,t.error):t.results&&Cc(e,t.results)},Sc))},al=e=>{let{configInput:t,injectionInput:n,autoGen3D:r}=e;n&&n!==fc?.injectionInput&&fe(lo(n));let i=ac(fc,e);fc=e;for(let e of i)switch(e){case`generateOnLoad`:pc=R().activeConfigId,G(t,n,{pointsonly:!1}).catch(tl);break;case`restart`:gc({type:`cancel`}),vc(),t&&G(t,n,{pointsonly:!r}).catch(tl);break;case`schedule`:nl(t,n,{pointsonly:!r});break;case`cancel`:nl.cancel();break;case`drawMissingImages`:il()}},K=e=>{hc({type:`setGenerating`,isGenerating:e})},ol=()=>{nl.cancel(),pc=fc=null,_c(),gc({type:`reset`}),yc(),uc=!1,ys()},sl=()=>(vs(),cc||vc(),lc||bc(),ol),cl=e=>O.useSyncExternalStore(mc,()=>e(oc)),ll=20240108,ul=`_routed`,dl=e=>{let t=e.match(/\(version\s+"?(\d+)"?\s*\)/);return t?Number(t[1]):null},fl=(e,t,n)=>{if(e.startsWith(`_`)||e.endsWith(ul)||Object.hasOwn(t,e))return`none`;let r=dl(n);return r!==null&&r>=ll?`eligible`:`unsupported`},pl=(e,t,n)=>fl(e,t,n)===`eligible`,ml=(e,t)=>{if(!t(e))return e;let n=2;for(;t(`${e}_${n}`);)n++;return`${e}_${n}`},hl=(e,t,n,r)=>{let i=[...Object.values(n),...Object.values(r)].find(t=>t.sourceName===e);return i?i.routedName:ml(`${e}${ul}`,e=>t.includes(e)||Object.hasOwn(n,e)||Object.hasOwn(r,e))},gl=(e,t)=>{let n=Object.values(t);if(n.length===0)return{results:e,routedExposedNames:{}};let r=e?.pcbs??{},i=new Set([...Object.keys(r),...n.map(e=>e.routedName)]),a={};for(let e of n){if(!Object.hasOwn(r,e.routedName)){a[e.routedName]=e.routedName;continue}let t=ml(e.routedName,e=>i.has(e));i.add(t),a[e.routedName]=t}let o={},s=e=>{let t=a[e.routedName];t!==void 0&&(o[t]=e.pcb)};for(let[e,t]of Object.entries(r)){o[e]=t;for(let t of n)t.sourceName===e&&s(t)}for(let e of n)Object.hasOwn(r,e.sourceName)||s(e);let c={},l={};for(let e of n)c[e.sourceName]=e.dsn,l[e.sourceName]=e.ses;return{results:{...e,pcbs:o,pcbDsns:c,pcbSess:l},routedExposedNames:a}},_l=e=>e.replace(/"(?:[^"\\]|\\.)*"|\((uuid|tstamp)\s+(?:"[^"]*"|[^\s()"]+)\s*\)|\((date)\s+"\d{4}-\d{2}-\d{2}"\s*\)/g,(e,t,n)=>t||n?`(${t??n})`:e),vl=new WeakMap,yl=(e,t)=>{let n=e.sourcePcb;if(t===n)return!0;let r=vl.get(e);if(r?.current===t&&r.source===n)return r.matches;let i=_l(t)===_l(n);return vl.set(e,{current:t,source:n,matches:i}),i},bl=(e,t,n)=>{if(t&&!Object.hasOwn(t,e.sourceName))return`orphaned`;if(n!==e.settingsKey)return`stale`;let r=t?.[e.sourceName];return r===void 0||yl(e,r)?`fresh`:`stale`},xl=e=>`${e} has no connections left to route.`,Sl=e=>e===1?`1 connection is still unrouted`:`${e} connections are still unrouted`,Cl=(e,t)=>{let n=`Finish ${e.unrouted===1?`it`:`them`} in KiCad.`;return e.stoppedBy===`time`?`Autorouting of ${e.sourceName} stopped after ${t} seconds and delivered the best partial result (${Sl(e.unrouted)}). ${n}`:`${e.routedName}.kicad_pcb is partially routed: ${Sl(e.unrouted)}. ${n}`},wl={offline:`You appear to be offline, and the autorouter needs a connection the first time it runs.`,reload:`If a new version of the app was released, reload the page and try again.`},Tl=(e,t,n)=>{let r=n?` ${wl[n]}`:``;return`Autorouting of ${e} failed: ${t.replace(/\.$/,``)}.${r} Your other outputs are unaffected.`},El=`byConfig`,eu=3e3,tu=e=>typeof e==`object`&&!!e&&!Array.isArray(e),nu=e=>typeof e==`string`&&e.length>0&&e!==`__proto__`,ru=e=>tu(e)&&nu(e.sourceName)&&nu(e.routedName)&&typeof e.pcb==`string`&&typeof e.sourcePcb==`string`&&typeof e.dsn==`string`&&typeof e.ses==`string`&&typeof e.settingsKey==`string`&&(e.status===`complete`||e.status===`partial`)&&(e.stoppedBy===`converged`||e.stoppedBy===`passes`||e.stoppedBy===`effort`||e.stoppedBy===`time`)&&typeof e.unrouted==`number`&&Number.isSafeInteger(e.unrouted)&&e.unrouted>=0&&typeof e.durationMs==`number`&&Number.isFinite(e.durationMs)&&e.durationMs>=0,iu=e=>{let t={};if(!tu(e))return t;for(let[n,r]of Object.entries(e))ru(r)&&r.routedName===n&&(t[n]=r);return t},au=async(e,t,n=AbortSignal.timeout(eu))=>{try{return!n.aborted&&await new Promise(r=>{let i=indexedDB.open(`ergogen:routed-pcbs`,1),a=!1,o=e=>{a||(a=!0,n.removeEventListener(`abort`,s),r(e))},s=()=>o(!1);n.addEventListener(`abort`,s,{once:!0}),i.addEventListener(`blocked`,s),i.onerror=s,i.onupgradeneeded=()=>i.result.createObjectStore(El),i.onsuccess=()=>{let n=i.result;try{if(a)return;let r=n.transaction(El,e);r.oncomplete=()=>o(!0),r.onabort=s,t(r.objectStore(El))}catch{s()}finally{n.close()}}})}catch{return!1}},ou=new WeakMap,su=()=>{try{if(typeof indexedDB!=`object`||indexedDB===null)return null;let e=ou.get(indexedDB);return e||(e=new Map,ou.set(indexedDB,e)),e}catch{return null}},cu=(e,t)=>{let n=su();if(!n)return au(`readwrite`,t).then(()=>void 0);let r=n.get(e),i=(async()=>{r&&await r,await au(`readwrite`,t)})(),a=i.catch(()=>void 0);return n.set(e,a),a.finally(()=>{n.get(e)===a&&n.delete(e)}),i},lu=async e=>{let t=Object.create(null);if(!e.length)return t;let n=su();if(!n)return{};let r=AbortSignal.timeout(eu),i=e.map(e=>n.get(e)).filter(e=>e!==void 0);return i.length&&!await((e,t)=>t.aborted?Promise.resolve(!1):new Promise(n=>{let r=!1,i=e=>{r||(r=!0,t.removeEventListener(`abort`,a),n(e))},a=()=>i(!1);t.addEventListener(`abort`,a,{once:!0}),Promise.all(e).then(()=>i(!0),()=>i(!0))}))(i,r)?{}:await au(`readonly`,n=>{for(let r of e){let e=n.get(r);e.onsuccess=()=>{let n=iu(e.result);Object.keys(n).length&&(t[r]=n)}}},r)?t:{}},uu=async e=>(await lu([e]))[e]??{},du=async(e,t)=>{await cu(e,n=>n.put(t,e))},fu=async e=>{await cu(e,t=>t.delete(e))},pu=class extends Error{name=`AutorouteFailure`;reason;constructor(e,t){super(t),this.reason=e}},mu=e=>e instanceof pu&&(e.reason===`unsupported_board`||e.reason===`parse_error`)?`AUTOROUTING_BOARD_INVALID`:`AUTOROUTING_FAILED`,hu=2e4,gu=`The autorouter reads only KiCad 8 boards. Please add "template: kicad8" to your PCB definition.`,_u=({name:e,message:t,code:n})=>e===`KicadPcbError`&&n===`kicad-version-unsupported`?new pu(`unsupported_board`,gu):new pu(e===`UnsupportedBoardError`?`unsupported_board`:e===`KicadPcbError`||e===`DsnParseError`||e===`ExtraRulesError`?`parse_error`:`unknown`,t),vu=(e,t,n,r,i)=>new Promise((a,o)=>{let s=new AbortController,c={signal:s.signal},l=()=>{s.abort(),i()},u=e=>{l(),o(e)},d=()=>u(new pu(`worker_crash`,`The autorouter stopped unexpectedly.`));e.addEventListener(`message`,e=>{let n=e.data;n.id===t.id&&(n.type===`progress`?r?.(n.progress):n.type===`success`?(l(),a(n.result)):u(_u(n.error)))},c),e.addEventListener(`error`,d,c),e.addEventListener(`messageerror`,d,c);for(let e of n.cancel)e.addEventListener(`abort`,()=>u(e.reason),c);n.timeout.addEventListener(`abort`,()=>u(new pu(`timeout`,`Routing did not finish within ${t.settings.timeLimitSeconds} seconds.`)),c);try{e.postMessage(t)}catch(e){u(e)}}),yu=({createWorker:e=wo,watchdog:t=e=>AbortSignal.timeout(e)}={})=>{let n,r=1;return{routePcb:async(i,{settings:a,signal:o,onProgress:s})=>{if(n)throw new pu(`unknown`,`Another board is still being routed.`);o?.throwIfAborted();let c=e();if(!c)throw new pu(`unavailable`,`This browser cannot start the autorouter.`);let l=new AbortController;n=l;let u=!1,d=()=>{u||(u=!0,c.terminate(),n===l&&(n=void 0))},f=performance.now();try{return{...await vu(c,{type:`route`,id:r++,pcb:i,settings:a},{cancel:o?[o,l.signal]:[l.signal],timeout:t(a.timeLimitSeconds*1e3+hu)},s,d),durationMs:performance.now()-f}}finally{d()}},dispose:()=>n?.abort()}},bu={routedPcbs:{},routingJobs:{},queue:[],epoch:0},xu=e=>Object.keys(e).length===0,Su=(e,t)=>{let{[t]:n,...r}=e;return r},Cu=({routingJobs:e,queue:t})=>{let[n]=t,r=Object.values(e).some(({state:e})=>e===`routing`);return n===void 0||r?void 0:e[n]},wu=(e,{epoch:t,routedName:n})=>{let r=e.routingJobs[n];return t===e.epoch&&r?.state===`routing`?r:void 0},Tu=(e,{sourceName:t,rawPcbs:n,settings:r})=>{let{routedPcbs:i,routingJobs:a,queue:o}=e,s=n[t];if(typeof s!=`string`||!pl(t,i,s)||Object.values(a).some(e=>e.sourceName===t))return e;let c=hl(t,Object.keys(n),i,a),l={sourceName:t,routedName:c,sourcePcb:s,settings:r,settingsKey:Ca(r),state:`queued`};return{...e,routingJobs:{...a,[c]:l},queue:[...o,c]}},Eu=(e,t)=>{let n=wu(e,t);if(!n)return e;let{phase:r,pass:i,conflicts:a,netsRouted:o,netsTotal:s}=t.progress;if(n.phase===r&&n.pass===i&&n.conflicts===a&&n.netsRouted===o&&n.netsTotal===s)return e;let c={...n,phase:r,pass:i,conflicts:a,netsRouted:o,netsTotal:s};return{...e,routingJobs:{...e.routingJobs,[n.routedName]:c}}},ed=(e,{epoch:t,entry:n})=>{let{sourceName:r,routedName:i}=n;if(!wu(e,{epoch:t,routedName:i}))return e;let a=Object.entries(e.routedPcbs).filter(([,e])=>e.sourceName!==r);return{...e,routedPcbs:{...Object.fromEntries(a),[i]:n},routingJobs:Su(e.routingJobs,i)}},td=(e,t)=>{switch(t.type){case`enqueue`:return Tu(e,t);case`start`:{let n=Cu(e);return n?.routedName===t.routedName?{...e,routingJobs:{...e.routingJobs,[n.routedName]:{...n,state:`routing`}},queue:e.queue.slice(1)}:e}case`progress`:return Eu(e,t);case`complete`:return ed(e,t);case`fail`:return wu(e,t)?{...e,routingJobs:Su(e.routingJobs,t.routedName)}:e;case`cancel`:return Object.hasOwn(e.routingJobs,t.routedName)?{...e,routingJobs:Su(e.routingJobs,t.routedName),queue:e.queue.filter(e=>e!==t.routedName)}:e;case`delete`:return Object.hasOwn(e.routedPcbs,t.routedName)?{...e,routedPcbs:Su(e.routedPcbs,t.routedName)}:e;case`hydrate`:{let{epoch:n,before:r,entries:i}=t;return n!==e.epoch||r!==e.routedPcbs||!xu(r)||xu(i)?e:{...e,routedPcbs:i}}case`reset`:return{...bu,epoch:e.epoch+1}}},q=bu,nd=new Set,rd=yu,id,ad,od,sd,cd=()=>q,ld=e=>(nd.add(e),()=>{nd.delete(e)}),J=e=>{let t=td(q,e);if(t===q)return!1;q=t;for(let e of nd)e();return!0},ud=(e,t)=>F(`routingWarning`,t,{topic:e}),dd=()=>{let{activeConfigId:e,isPreview:t}=R();if(!e||t)return;let{routedPcbs:n}=q;Object.keys(n).length?du(e,n):fu(e)},fd=()=>{let{activeConfigId:e,isPreview:t}=R(),{epoch:n,routedPcbs:r}=q;V(`autorouting`)&&e&&!t&&(Object.keys(r).length||(sd=uu(e).then(t=>{e===R().activeConfigId&&J({type:`hydrate`,epoch:n,before:r,entries:t})})))},pd=(e,t,n)=>{let{sourceName:r,routedName:i,sourcePcb:a}=e;if(t.pcb===a){J({type:`fail`,epoch:n,routedName:i}),ud(r,xl(r));return}let o={sourceName:r,routedName:i,pcb:t.pcb,dsn:t.dsn,ses:t.ses,sourcePcb:a,settingsKey:e.settingsKey,status:t.status,unrouted:t.unrouted,stoppedBy:t.stoppedBy,durationMs:t.durationMs};J({type:`complete`,epoch:n,entry:o}),dd(),N(`autorouting_completed`,{duration_ms:Math.round(t.durationMs),status:t.status,nets_total:t.netsTotal,unrouted:t.unrouted,stopped_by:t.stoppedBy}),ud(r,t.status===`partial`?Cl(o,e.settings.timeLimitSeconds):null)},md=({sourceName:e,routedName:t},n,r)=>{J({type:`fail`,epoch:r,routedName:t});let i=n instanceof pu?n.reason:`unknown`;if(N(`autorouting_failed`,{reason:i}),i===`no_nets`){ud(e,xl(e));return}let a=n instanceof Error?n.message:String(n);P(a,!1,`autorouter`,mu(n));let o=typeof navigator<`u`&&navigator.onLine===!1?`offline`:`reload`;ud(e,Tl(e,a,i===`worker_crash`?o:void 0))},hd=async(e,t)=>{let{routedName:n,sourcePcb:r,settings:i}=e,a=new AbortController,{signal:o}=a;ad=a;try{id??=rd();let a=await id.routePcb(r,{settings:i,signal:o,onProgress:e=>{o.aborted||J({type:`progress`,epoch:t,routedName:n,progress:e})}});await sd,o.aborted||pd(e,a,t)}catch(n){o.aborted||md(e,n,t)}finally{ad===a&&(ad=void 0)}},gd=async()=>{let{epoch:e}=q;if(od!==e)for(od=e;e===q.epoch;){let t=Cu(q);if(!t){od=void 0;return}J({type:`start`,routedName:t.routedName}),await hd(t,e)}},_d=(e,t)=>{V(`autorouting`)&&J({type:`enqueue`,sourceName:e,rawPcbs:t,settings:V(`autoroutingSettings`)})&&(ud(e,null),gd())},vd=e=>{if(!V(`autorouting`))return;let t=q.routingJobs[e]?.state===`routing`;J({type:`cancel`,routedName:e}),t&&ad?.abort()},yd=e=>{if(!V(`autorouting`))return;let t=q.routedPcbs[e];t&&J({type:`delete`,routedName:e})&&(dd(),ud(t.sourceName,null))},bd=()=>{ad?.abort(),sd=ad=void 0,J({type:`reset`}),_r(`routingWarning`)},xd=()=>{bd(),fd()},Sd=()=>{bd(),id=void 0,rd=yu},Cd=(e=yu)=>(rd=e,fd(),Sd),wd=e=>O.useSyncExternalStore(ld,()=>e(cd())),Td=e=>{let t=wd(e=>e.routedPcbs);return O.useMemo(()=>gl(e,t),[e,t])},Y=e=>[O.useSyncExternalStore(oo,()=>V(e)),O.useCallback(t=>so(e,t),[e])],Ed=n.h3`
  font-size: ${j.fontSizes.base};
  font-weight: ${j.fontWeights.semiBold};
  color: ${j.colors.white};
  margin: 0 0 1rem;

  @media (max-width: 639px) {
    display: none;
  }
`,ef=n.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow-y: auto;
  padding: 1rem;

  @media (max-width: 639px) {
    padding: 0.5rem;
  }
`,tf=n.div`
  font-size: ${j.fontSizes.sm};
  color: ${j.colors.textDarkest};
  font-style: italic;
  padding: 0.5rem 0;
`,nf=e=>e.replaceAll(` `,`\xA0`),rf=e=>{if(e.state===`queued`)return`Queued`;let{phase:t,pass:n=0,conflicts:r=0,netsRouted:i=0,netsTotal:a}=e;if(t===`prepare`)return`Preparing`;if(t===`finalize`)return`Finalizing`;if(a===void 0)return`Routing`;let o=`${i}/${a} nets`;if(n<=1)return o;let s=[`Pass ${n}`,(e=>e===0?`no conflicts`:e===1?`1 conflict`:`${e} conflicts`)(r)];return i<a&&s.push(o),s.map(nf).join(` · `)},af=({setPreview:e,previewKey:t,"data-testid":n})=>{let r=[],i=cl(e=>e.results),{results:a,routedExposedNames:o}=Td(i),s=z(e=>e.configInput),[c]=Y(`debug`),[l]=Y(`stlPreview`),[u]=Y(`kicanvasPreview`),[d]=Y(`autorouting`),[f]=Y(`autoroutingSettings`),p=wd(e=>e.routedPcbs),m=wd(e=>e.routingJobs);if(a?.demo&&r.push({rowKey:`meta:raw.txt`,fileName:`raw`,extension:`txt`,content:s,previewKey:`raw`,preview:{key:`raw`,extension:`txt`,content:s}},{rowKey:`meta:canonical.yaml`,fileName:`canonical`,extension:`yaml`,content:D.dump(a.canonical),previewKey:`canonical`,preview:{key:`canonical`,extension:`yaml`,content:D.dump(a.canonical)}},{rowKey:`demo:demo.dxf`,fileName:`demo`,extension:`dxf`,content:a.demo?.dxf??``,previewKey:`demo.svg`,preview:{key:`demo.svg`,extension:`svg`,content:a.demo?.svg??``}},{rowKey:`meta:points.yaml`,fileName:`points`,extension:`yaml`,content:D.dump(a.points),previewKey:`points`,preview:{key:`points`,extension:`yaml`,content:D.dump(a.points)}},{rowKey:`meta:units.yaml`,fileName:`units`,extension:`yaml`,content:D.dump(a.units),previewKey:`units`,preview:{key:`units`,extension:`yaml`,content:D.dump(a.units)}}),a?.outlines)for(let[e,t]of Object.entries(a.outlines))r.push({rowKey:`outline:${e}.dxf`,fileName:e,extension:`dxf`,content:t.dxf??``,previewKey:`outlines.${e}.svg`,preview:{key:`outlines.${e}.svg`,extension:`svg`,content:t.svg??``}});if(a?.cases){for(let[e,t]of Object.entries(a.cases))if(r.push({rowKey:`case:${e}.jscad`,fileName:e,extension:`jscad`,content:t.jscad??``,previewKey:`cases.${e}`,preview:{key:`cases.${e}`,extension:`jscad`,content:t.jscad??``}}),l&&t.jscad){let n=!!t.stl;r.push({rowKey:`case:${e}.stl`,fileName:e,extension:`stl`,content:t.stl??``,previewKey:n?`cases.${e}.stl`:``,preview:n?{key:`cases.${e}.stl`,extension:`stl`,content:t.stl??``}:void 0})}}let h=(e,t)=>{let n=String(t).match(/version "?([0-9]+)"?/),r=n&&n.length>1?Number(n[1]):-1;return{rowKey:`pcb:${e}.kicad_pcb`,fileName:e,extension:`kicad_pcb`,content:t,previewKey:u&&r>20240101?`pcbs.${e}`:``,preview:u&&r>20240101?{key:`pcbs.${e}`,extension:`kicad_pcb`,content:t}:void 0}};if(d)r.push(...cf({results:a,hasRawResults:i!==null,routedExposedNames:o},{routedPcbs:p,routingJobs:m},{debug:c,autoroutingSettings:f},h));else for(let[e,t]of Object.entries(a?.pcbs??{}))r.push(h(e,t));let g=r.filter(e=>!(!c&&(e.fileName.startsWith(`_`)||{units:`yaml`,points:`yaml`,canonical:`yaml`,raw:`txt`}[e.fileName]===e.extension||l&&e.extension===`jscad`)));return A.jsxs(ef,{"data-testid":n,children:[A.jsx(Ed,{children:`Outputs`}),g.length>0?of(g).map(({key:r,row:i})=>A.jsx(or,{...i,setPreview:e,previewKey:t,"data-testid":n&&`${n}-${i.fileName}`},r)):A.jsx(tf,{children:`No outputs`})]})},of=e=>{let t=new Map;return e.map(({rowKey:e,...n})=>{let r=(t.get(e)??0)+1;return t.set(e,r),{key:r===1?e:`${e}#${r}`,row:n}})},sf=e=>`routed:${e}.kicad_pcb`,cf=({results:e,hasRawResults:t,routedExposedNames:n},{routedPcbs:r,routingJobs:i},{debug:a,autoroutingSettings:o},s)=>{let c=new Map(Object.entries(n).map(([e,t])=>[t,e])),l=Object.entries(e?.pcbs??{}),u=Object.fromEntries(l.filter(([e])=>!c.has(e))),d=Ca(o),f=Object.values(i),p=e=>({pending:!0,progressLabel:rf(e),onCancel:()=>vd(e.routedName)}),m=e=>({rowKey:sf(e.routedName),fileName:e.routedName,extension:`kicad_pcb`,content:``,...p(e)}),h=e=>!Object.hasOwn(r,e.routedName),g=[];for(let[e,n]of l){let o=c.get(e);if(o===void 0){let t=fl(e,r,n),i=f.some(t=>t.sourceName===e);g.push(t===`none`?s(e,n):{...s(e,n),onAutoroute:()=>_d(e,u),autorouteDisabled:t===`unsupported`?`unsupported`:i?`busy`:void 0}),g.push(...f.filter(t=>t.sourceName===e&&h(t)).map(m));continue}let l=r[o],_=i[o],v={...s(e,n),rowKey:sf(o)};if(_){g.push({...v,...p(_)});continue}if(!l)continue;let y=bl(l,t?u:void 0,d),b=y===`fresh`?void 0:y;if(g.push({...v,freshness:b,onRefresh:y===`stale`&&u[l.sourceName]?()=>_d(l.sourceName,u):void 0,onDelete:()=>yd(o)}),a)for(let{extension:e,text:t,key:n}of[{extension:`dsn`,text:l.dsn,key:`pcbDsns.${l.sourceName}`},{extension:`ses`,text:l.ses,key:`pcbSess.${l.sourceName}`}])g.push({rowKey:`companion:${l.sourceName}.${e}`,fileName:l.sourceName,extension:e,content:t,previewKey:n,preview:{key:n,extension:e,content:t},freshness:b})}return g.push(...f.filter(e=>!Object.hasOwn(u,e.sourceName)&&h(e)).map(m)),g},lf=n.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem;
`,uf=n.div`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${j.fontSizes.bodySmall};
  cursor: pointer;
  border-bottom: ${e=>e.$active?`2px solid ${j.colors.accent}`:`2px solid transparent`};
  border-top: 2px solid transparent;
`,df=n.div`
  white-space: nowrap;
  display: flex;
  gap: 6px;
  align-items: center;
`,ff=a`
  background-color: ${j.colors.background};
  border: none;
  border-radius: 6px;
  color: ${j.colors.white};
  display: flex;
  align-items: center;
  padding: 4px 6px;
  text-decoration: none;
  cursor: pointer;
  font-size: ${j.fontSizes.bodySmall};
  line-height: 16px;
  gap: 6px;

  .material-symbols-outlined {
    font-size: ${j.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${j.colors.buttonHover};
  }
`,pf=n.a`
  ${ff}
`,mf=n.a`
  ${ff}

  @media (min-width: 640px) {
    display: none;
  }
`,hf=({injection:e,setInjectionToEdit:t,deleteInjection:n,previewKey:r,"data-testid":i})=>{let a=mn(O.useMemo(()=>new Blob([e.content],{type:`octet/stream`}),[e.content])),o=e.name.split(`/`).reverse()[0]+ne(e.type,e.content);return A.jsxs(lf,{"data-testid":i,children:[A.jsx(uf,{"data-testid":i&&`${i}-name`,$active:r===e.name,onClick:()=>t(e),children:e.name}),A.jsxs(df,{children:[A.jsx(mf,{href:`#`,onClick:n=>{n.preventDefault(),t(e)},"aria-label":`edit injection ${e.name}`,"data-testid":i&&`${i}-edit`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`edit`})}),A.jsx(pf,{href:`#`,onClick:t=>{t.preventDefault(),n(e)},"aria-label":`delete injection ${e.name}`,"data-testid":i&&`${i}-delete`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`delete`})}),A.jsx(pf,{target:`_blank`,rel:`noopener noreferrer`,download:o,href:a,"aria-label":`download injection ${e.name}`,"data-testid":i&&`${i}-download`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`download`})})]})]})},gf=n.button`
  background-color: ${j.colors.accentSecondary};
  transition: background-color 0.15s ease-in-out;
  border: none;
  border-radius: 6px;
  color: ${j.colors.white};
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  cursor: pointer;
  height: 34px;
  font-family: ${j.fonts.body};
  flex-grow: 1;

  .material-symbols-outlined {
    font-size: ${j.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${j.colors.accentDark};
  }
`,_f,vf=new Set,yf=e=>{let t=co();return _f={injections:t.ok&&t.value||e}},X=()=>(_f??yf()).injections,bf=e=>(vf.add(e),()=>{vf.delete(e)}),xf=e=>{if(lo(e).ok){_f={injections:e};for(let e of vf)e()}},Sf=e=>Array.isArray(e)&&e.length===3&&typeof e[0]==`string`&&typeof e[1]==`string`&&typeof e[2]==`string`,Cf=(e,t,n)=>!n||n.length===0?{hasConflict:!1}:n.some(n=>Sf(n)&&n[0]===e&&n[1]===t)?{hasConflict:!0,conflictingName:t}:{hasConflict:!1},wf=(e,t)=>{if(!t||t.length===0)return[];let n=[];for(let r of e){if(!Sf(r))continue;let[e,i]=r,a=Cf(e,i,t);a.hasConflict&&n.push({injection:r,conflict:a})}return n},Tf=(e,t,n)=>{if(!n||n.length===0)return t;let r=new Set(n.filter(t=>Sf(t)&&t[0]===e).map(e=>e[1])),i=1,a=`${t}_${i}`;for(;r.has(a);)i++,a=`${t}_${i}`;return a},Ef=(e,t,n)=>{let r=t?[...t]:[];for(let t of e){if(!Sf(t)){M.warn(`[mergeInjectionArraysWithResolution] Skipping invalid injection format:`,t);continue}let[e,i,a]=t;if(!Cf(e,i,r).hasConflict)r.push([e,i,a]);else if(n!==`skip`){if(n===`overwrite`){let t=r.findIndex(t=>Sf(t)&&t[0]===e&&t[1]===i);t!==-1&&(r[t]=[e,i,a])}else if(n===`keep-both`){let t=Tf(e,i,r);r.push([e,t,a])}}}return r},ep=e=>{let[t,n]=O.useState([]),r=t[0]??null,[i,a]=O.useState(null),[o,s]=O.useState(null),[c,l]=O.useState(null),u=O.useRef(!1),d=O.useCallback(async(t,r,i=null,o)=>{let c=o||e.getCurrentInjections();if(t.length===0){e.setInjectionInput(c),e.setConfigInput(r),await e.generateNow(r,c,{pointsonly:!1}),await e.onComplete?.(r,c);return}let u=t.filter(e=>Sf(e)?!0:(M.warn(`[useInjectionConflictResolution] Skipping invalid injection format:`,e),!1));if(u.length===0){e.setInjectionInput(c),e.setConfigInput(r),await e.generateNow(r,c,{pointsonly:!1}),await e.onComplete?.(r,c);return}let d=wf(u,c);if(d.length>0&&!i){let t=d.flatMap(({injection:e,conflict:t})=>Sf(e)&&t.hasConflict?[{injection:e,conflict:t}]:[]);N(`conflict_encountered`,{conflict_count:d.length}),n(t),a(u),s(r),l(c),e.onConflictPause?.();return}let f=Ef(u,c,i||`skip`);e.setInjectionInput(f),e.setConfigInput(r),await e.generateNow(r,f,{pointsonly:!1}),await e.onComplete?.(r,f)},[e]),f=O.useCallback(async(r,d)=>{let f=t[0];if(!u.current&&i&&o!==null&&f){if(d){u.current=!0;let d=o,f=c||e.getCurrentInjections(),p=i,m=t.length;n([]),a(null),s(null),l(null),N(`conflict_resolved`,{strategy:r,apply_to_all:!0,remaining_count:m});try{let t=Ef(p,f,r);e.setInjectionInput(t),e.setConfigInput(d),await e.generateNow(d,t,{pointsonly:!1}),await e.onComplete?.(d,t)}finally{u.current=!1}}else{N(`conflict_resolved`,{strategy:r,apply_to_all:!1,remaining_count:t.length});let[d,p]=f.injection,m=f.injection,h=t.slice(1);n(h);let g=[...c||e.getCurrentInjections()],_=[...i||[]];if(r===`overwrite`)g=g.filter(e=>e[0]!==d||e[1]!==p);else if(r===`skip`)_=_.filter(e=>e[0]!==d||e[1]!==p||e[2]!==m[2]);else if(r===`keep-both`){let e=[d,Tf(d,p,g),m[2]];g=[...g,e],_=_.filter(e=>e[0]!==d||e[1]!==p||e[2]!==m[2])}if(h.length===0){u.current=!0;let t=o;a(null),s(null),l(null);try{let n=Ef(_,g,`skip`);e.setInjectionInput(n),e.setConfigInput(t),await e.generateNow(t,n,{pointsonly:!1}),await e.onComplete?.(t,n)}finally{u.current=!1}}else l(g),a(_)}}},[i,o,c,t,e]),p=O.useCallback(()=>{n([]),a(null),s(null),l(null)},[]),m=O.useCallback(()=>{N(`conflict_cancelled`,{remaining_count:t.length}),p(),e.setError?.(`Loading cancelled by user`)},[e,p,t.length]);return{currentConflict:O.useMemo(()=>r?{name:r.injection[1],type:r.injection[0]}:null,[r]),processInjectionsWithConflictResolution:d,handleConflictResolution:f,handleConflictCancel:m,clearConflicts:p}},tp=()=>O.useSyncExternalStore(bf,X),np=()=>{rl(),xd()},rp=e=>{so(`autorouting`,e),e?fd():xd()},ip=e=>F(`error`,e,{sticky:!0}),ap=e=>N(e,{stored_configs_count:R().configs.length}),op=e=>{let t=la(e);t.shouldResetLineage&&fs(),t.shouldClearResults&&np(),fe(t.stored);let{createdId:n,isSavedPreview:r,deletedConfig:i}=t,{routedPcbs:a}=cd();return n&&r&&Object.keys(a).length&&du(n,a),i&&fu(i.id),t},sp=e=>{op({type:`setConfigInput`,config:e})},cp=e=>{let{rejection:t}=op({type:`selectConfig`,id:e});e!==null&&!t&&ap(`config_selected`)},lp=(e,t)=>{op({type:`createNewConfig`,config:e,name:t}),ap(`config_created`)},up=e=>{let{rejection:t}=op({type:`duplicateConfig`,id:e});t||ap(`config_duplicated`)},dp=e=>{let{rejection:t}=op({type:`deleteConfig`,id:e});t||ap(`config_deleted`)},fp=e=>{op({type:`loadPreview`,config:e})},pp=()=>{op({type:`savePreviewConfig`})},mp=n.button`
  display: inline-block;
  border: none;
  padding: ${j.buttonSizes.large.padding};
  margin: 0;
  text-decoration: none;
  background-color: ${j.colors.accent};
  border-radius: 0.25rem;
  transition:
    color 0.15s ease-in-out,
    background-color 0.15s ease-in-out,
    border-color 0.15s ease-in-out,
    box-shadow 0.15s ease-in-out;
  color: ${j.colors.white};
  font-family: ${j.fonts.body};
  font-size: ${j.buttonSizes.large.fontSize};
  cursor: pointer;
  text-align: center;
  -webkit-appearance: none;
  -moz-appearance: none;

  &:hover {
    background-color: ${j.colors.accentDark};
    border-color: ${j.colors.accentDarker};
  }

  &:active {
    transform: scale(0.98);
    outline: 2px solid ${j.colors.white};
    outline-offset: -5px;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,hp=n(mp)`
  padding: ${j.buttonSizes.medium.padding};
  font-size: ${j.buttonSizes.medium.fontSize};
`,gp=n(mp)`
  padding: ${j.buttonSizes.small.padding};
  font-size: ${j.buttonSizes.small.fontSize};
`,_p=n(mp)`
  padding: ${j.buttonSizes.icon.padding};
  font-size: ${j.buttonSizes.icon.fontSize};
`,Z=({size:e=`large`,...t})=>{switch(e){case`icon`:return A.jsx(_p,{...t});case`sm`:case`small`:return A.jsx(gp,{...t});case`md`:case`medium`:return A.jsx(hp,{...t});default:return A.jsx(mp,{...t})}},vp=({injectionName:e,injectionType:t,onResolve:n,onCancel:r,"data-testid":i})=>{let[a,o]=O.useState(!1),s=t.charAt(0).toUpperCase()+t.slice(1);return A.jsx(yp,{"data-testid":i,children:A.jsxs(bp,{"data-testid":i&&`${i}-box`,children:[A.jsxs(xp,{children:[s,` Conflict`]}),A.jsxs(Sp,{children:[`A `,t,` with the name `,A.jsx(`strong`,{children:e}),` `,`already exists.`,A.jsx(`br`,{}),`How would you like to resolve this conflict?`]}),A.jsxs(Cp,{children:[A.jsx(wp,{type:`checkbox`,id:`apply-to-all`,checked:a,onChange:e=>o(e.target.checked),"data-testid":i&&`${i}-apply-to-all`,"aria-label":`Apply this choice to all conflicts`}),A.jsx(Tp,{$checked:a,onClick:()=>o(!a),role:`checkbox`,"aria-checked":a}),A.jsx(`label`,{htmlFor:`apply-to-all`,children:`Apply to all conflicts`})]}),A.jsxs(Ep,{children:[A.jsx(Z,{onClick:()=>n(`skip`,a),size:`medium`,"data-testid":i&&`${i}-skip`,"aria-label":`Skip this ${t}`,children:`Skip`}),A.jsx(Z,{onClick:()=>n(`overwrite`,a),size:`medium`,"data-testid":i&&`${i}-overwrite`,"aria-label":`Overwrite existing ${t}`,children:`Overwrite`}),A.jsx(Z,{onClick:()=>n(`keep-both`,a),size:`medium`,"data-testid":i&&`${i}-keep-both`,"aria-label":`Keep both ${t}s`,children:`Keep Both`})]}),A.jsx(em,{onClick:r,size:`small`,"data-testid":i&&`${i}-cancel`,"aria-label":`Cancel loading`,children:`Cancel`})]})})},yp=n.div`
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
`,bp=n.div`
  background-color: ${j.colors.backgroundLight};
  border: 1px solid ${j.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
`,xp=n.h2`
  margin: 0 0 1rem 0;
  font-size: ${j.fontSizes.h3};
  color: ${j.colors.text};
`,Sp=n.p`
  margin: 0 0 1.5rem 0;
  font-size: ${j.fontSizes.base};
  color: ${j.colors.textDark};
  line-height: 1.5;

  strong {
    color: ${j.colors.accent};
  }
`,Cp=n.div`
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
  gap: 0.75rem;

  label {
    cursor: pointer;
    font-size: ${j.fontSizes.base};
    color: ${j.colors.textDark};
    user-select: none;
  }
`,wp=n.input`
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
`,Tp=n.div`
  position: relative;
  width: 44px;
  height: 22px;
  background-color: ${e=>e.$checked?j.colors.accent:j.colors.backgroundLighter};
  border: 1px solid ${j.colors.border};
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
    background-color: ${j.colors.text};
    border-radius: 50%;
    transition: left 0.2s ease-in-out;
  }
`,Ep=n.div`
  display: flex;
  gap: 0.75rem;
  justify-content: space-between;
  margin-bottom: 1rem;
`,em=n(Z)`
  width: 100%;
  background-color: ${j.colors.backgroundLighter};
  color: ${j.colors.textDark};

  &:hover {
    background-color: ${j.colors.buttonHover};
  }
`,tm=n.h3`
  font-size: ${j.fontSizes.base};
  font-weight: ${j.fontWeights.semiBold};
  color: ${j.colors.white};
  margin: 1.5rem 0.5rem 1rem 0.5rem;
`,nm=n.div`
  display: flex;
  margin-left: 0.5rem;
  margin-left: 0.5rem;
  gap: 8px;
  margin-top: 0.5rem;
`,rm=n(gf)`
  flex-grow: 0;
  width: 34px;
  padding: 0;
`,im=n.div`
  display: flex;
  margin-left: 0.5rem;
  flex-direction: column;
  flex-grow: 1;
  gap: 0.5rem;
`,am=n.div`
  display: flex;
  margin-left: 0.5rem;
  border-bottom: 1px solid ${j.colors.border};
  margin-left: 0.5rem;
  gap: 16px;
`,om=n.button`
  background: none;
  border: none;
  color: ${e=>e.$active?j.colors.text:j.colors.textDark};
  padding: 0.75rem 0;
  cursor: pointer;
  font-size: ${j.fontSizes.bodySmall};
  font-weight: ${j.fontWeights.semiBold};
  border-bottom: 2px solid
    ${e=>e.$active?j.colors.accent:`transparent`};
  transition: all 0.2s ease-in-out;

  &:hover {
    color: ${j.colors.text};
  }
`,sm={footprints:`footprint`,outlines:`outline`,templates:`template`},cm=({setInjectionToEdit:e,deleteInjection:t,injectionToEdit:n,onInjectionSelect:r,"data-testid":i})=>{let a=[],o=[],s=[],c=O.useRef(null),l=O.useRef(null),u=O.useCallback(e=>{l.current=e,e&&(e.setAttribute(`webkitdirectory`,``),e.setAttribute(`directory`,``))},[]),d=tp(),[f,p]=O.useState(`footprints`),m=sm[f],{currentConflict:h,processInjectionsWithConflictResolution:g,handleConflictResolution:_,handleConflictCancel:v}=ep({setInjectionInput:xf,setConfigInput:sp,generateNow:G,getCurrentInjections:()=>X()??[],setError:I});if(d&&Array.isArray(d)&&d.length>0){for(let[e,t]of d.entries())if(Sf(t)){let[n,r,i]=t,c=s;n===`footprint`?c=a:n===`outline`&&(c=o),c.push({key:e,type:n,name:r,content:i})}}let y=()=>{let t=d?.length||0,n={key:t,type:`footprint`,name:`custom_footprint_${t+1}`,content:`module.exports = {
  params: {
    designator: '',
  },
  body: p => \`\`
}`};N(`injection_created`,{injection_type:`footprint`}),e(n),r&&r()},b=()=>{let t=d?.length||0,n={key:t,type:`outline`,name:`custom_outline_${t+1}`,content:k};N(`injection_created`,{injection_type:`outline`}),e(n),r&&r()},x=()=>{let t=d?.length||0,n={key:t,type:`template`,name:`custom_template_${t+1}`,content:`const m = require('makerjs')
const version = require('../../package.json').version

module.exports = {
    convert_outline: (model, layer) => {
        return \`\`;  // Return your converted outlines
    },
    body: params => {
        return \`\`;  // Add your template text here
    }
}`};N(`injection_created`,{injection_type:`template`}),e(n),r&&r()},S=e=>e.name.endsWith(`.js`)||m===`outline`&&e.name.endsWith(`.svg`),C=async e=>{let t=e.target.files;if(!t||t.length===0)return;let n=[];for(let e of t)if(S(e)){let t=await e.text(),r=e.name.replace(/\.(js|svg)$/,``);n.push([m,r,t])}n.length>0&&(N(`injection_uploaded`,{injection_type:m,source:`file`,file_count:n.length}),await g(n,R().configInput)),e.target.value=``},w=async e=>{let t=e.target.files;if(!t||t.length===0)return;let n=[];for(let e of t)if(S(e)){let t=await e.text(),r=e.webkitRelativePath.split(`/`);r.shift();let i=r.join(`/`).replace(/\.(js|svg)$/,``);n.push([m,i,t])}n.length>0&&(N(`injection_uploaded`,{injection_type:m,source:`folder`,file_count:n.length}),await g(n,R().configInput)),e.target.value=``},T=U(I,`Failed to load the custom libraries`);return A.jsxs(im,{"data-testid":i,children:[h&&A.jsx(vp,{injectionName:h.name,injectionType:h.type,onResolve:(e,t)=>{_(e,t).catch(U(I,`Failed to resolve the library conflict`))},onCancel:v,"data-testid":`conflict-resolution-dialog`}),A.jsx(tm,{children:`Custom Libraries`}),A.jsxs(am,{children:[A.jsx(om,{$active:f===`footprints`,onClick:()=>p(`footprints`),"data-testid":`tab-footprints`,children:`Footprints`}),H(`outlines`)&&A.jsx(om,{$active:f===`outlines`,onClick:()=>p(`outlines`),"data-testid":`tab-outlines`,children:`Outlines`}),H(`templates`)&&A.jsx(om,{$active:f===`templates`,onClick:()=>p(`templates`),"data-testid":`tab-templates`,children:`Templates`})]}),f===`footprints`&&A.jsxs(A.Fragment,{children:[a.map(a=>A.jsx(hf,{injection:a,setInjectionToEdit:t=>{N(`injection_editor_opened`,{injection_type:t.type}),e(t),r&&r()},deleteInjection:t,previewKey:n.name,"data-testid":i&&`${i}-${a.name}`},a.key)),A.jsxs(nm,{children:[A.jsx(gf,{onClick:y,"data-testid":`add-footprint`,"aria-label":`Add new custom footprint`,title:`Add footprint`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`add`})}),A.jsx(rm,{onClick:()=>ln(c.current),"data-testid":`load-footprint-files`,"aria-label":`Load custom footprint files`,title:`Load footprint files`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`upload_file`})}),A.jsx(rm,{onClick:()=>ln(l.current),"data-testid":`load-footprint-folder`,"aria-label":`Load custom footprint folder`,title:`Load footprint folder`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`drive_folder_upload`})})]})]}),f===`outlines`&&H(`outlines`)&&A.jsxs(A.Fragment,{children:[o.map(a=>A.jsx(hf,{injection:a,setInjectionToEdit:t=>{N(`injection_editor_opened`,{injection_type:t.type}),e(t),r&&r()},deleteInjection:t,previewKey:n.name,"data-testid":i&&`${i}-${a.name}`},a.key)),A.jsxs(nm,{children:[A.jsx(gf,{onClick:b,"data-testid":`add-outline`,"aria-label":`Add new custom outline`,title:`Add outline`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`add`})}),A.jsx(rm,{onClick:()=>ln(c.current),"data-testid":`load-outline-files`,"aria-label":`Load custom outline files`,title:`Load outline files`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`upload_file`})}),A.jsx(rm,{onClick:()=>ln(l.current),"data-testid":`load-outline-folder`,"aria-label":`Load custom outline folder`,title:`Load outline folder`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`drive_folder_upload`})})]})]}),f===`templates`&&H(`templates`)&&A.jsxs(A.Fragment,{children:[s.map(a=>A.jsx(hf,{injection:a,setInjectionToEdit:t=>{N(`injection_editor_opened`,{injection_type:Et(t.type)}),e(t),r&&r()},deleteInjection:t,previewKey:n.name,"data-testid":i&&`${i}-${a.name}`},a.key)),A.jsxs(nm,{children:[A.jsx(gf,{onClick:x,"data-testid":`add-template`,"aria-label":`Add new custom template`,title:`Add template`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`add`})}),A.jsx(rm,{onClick:()=>ln(c.current),"data-testid":`load-template-files`,"aria-label":`Load custom template files`,title:`Load template files`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`upload_file`})}),A.jsx(rm,{onClick:()=>ln(l.current),"data-testid":`load-template-folder`,"aria-label":`Load custom template folder`,title:`Load template folder`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`drive_folder_upload`})})]})]}),A.jsx(`input`,{type:`file`,ref:c,onChange:e=>{C(e).catch(T)},accept:m===`outline`?`.js,.svg`:`.js`,multiple:!0,"aria-label":`Upload custom library files`,style:{display:`none`}}),A.jsx(`input`,{type:`file`,ref:u,onChange:e=>{w(e).catch(T)},accept:m===`outline`?`.js,.svg`:`.js`,"aria-label":`Upload custom library folder`,style:{display:`none`}})]})},lm=({children:e,initialWidth:t=300,minWidth:n=10,maxWidth:r=`100%`,side:i=`left`,style:a,"data-testid":o})=>{let[s,c]=O.useState(t),l=O.useRef(!1),u=O.useRef(0),d=O.useRef(t),f=O.useRef(null),p=e=>{if(typeof e==`string`&&e.includes(`%`)){let t=parseFloat(e)/100;return window.innerWidth*t}return typeof e==`string`&&e.includes(`px`)?parseFloat(e):typeof e==`number`?e:1/0};O.useEffect(()=>{let e=e=>{if(!l.current)return;let t=i===`left`?e.clientX-u.current:u.current-e.clientX,a=d.current+t,o=p(r);c(Math.max(n,Math.min(a,o)))},t=()=>{l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)},a=e=>{if(!l.current)return;e.preventDefault();let t=e.touches[0];if(!t)return;let a=i===`left`?t.clientX-u.current:u.current-t.clientX,o=d.current+a,s=p(r);c(Math.max(n,Math.min(o,s)))},o=()=>{l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)};return window.addEventListener(`mousemove`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`touchmove`,a,{passive:!1}),window.addEventListener(`touchend`,o),window.addEventListener(`touchcancel`,o),()=>{window.removeEventListener(`mousemove`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`touchmove`,a),window.removeEventListener(`touchend`,o),window.removeEventListener(`touchcancel`,o),l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)}},[n,r,i]);let m=e=>{e.preventDefault(),e.stopPropagation();let t=`touches`in e?e.touches[0]:e;t&&(l.current=!0,d.current=s,u.current=t.clientX,document.body.style.cursor=`col-resize`,document.body.style.userSelect=`none`)};return A.jsxs(um,{ref:f,$side:i,style:{width:`${s}px`,...a},"data-testid":o,children:[e,A.jsx(dm,{$side:i,onMouseDown:m,onTouchStart:m,"data-testid":o&&`${o}-resize-handle`})]})},um=n.div`
  position: relative;
  flex-shrink: 0;
  flex-grow: 0;
  height: 100%;
  overflow: visible;
  border-right: ${e=>e.$side===`left`?`1px solid ${j.colors.border}`:`none`};
  border-left: ${e=>e.$side===`right`?`1px solid ${j.colors.border}`:`none`};

  @media (max-width: 639px) {
    width: 100% !important;
    border-right: none;
    border-left: none;
  }
`,dm=n.div`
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
  --active-color: ${j.colors.accent};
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
      ${j.colors.resizeHandleTint} 10%,
      transparent
    );
    transition:
      height 0.2s cubic-bezier(0.2, 1.7, 0.3, 1) var(--transition-delay),
      background-color 0.2s ease var(--transition-delay);
    pointer-events: none;
    box-shadow:
      0 -8px 0 0 ${j.colors.backgroundLight},
      0 8px 0 0 ${j.colors.backgroundLight};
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
`,fm={showSettings:!1,isBulkDownloadOpen:!1,showSideNav:!1,showConfig:!0,showDownloads:!0},pm=new Set,mm=e=>(pm.add(e),()=>{pm.delete(e)}),Q=e=>{fm={...fm,...e};for(let e of pm)e()},hm=e=>O.useSyncExternalStore(mm,()=>e(fm)),gm=(e,t)=>{if(t===null)return null;if(e===``)return t;if(typeof t!=`object`)return;let[n=``,...r]=e.split(`.`);return Object.prototype.hasOwnProperty.call(t,n)?gm(r.join(`.`),t[n]):void 0},_m=new Map([[`raw`,`raw`],[`canonical`,`canonical`],[`demo.svg`,`demo`],[`points`,`points`],[`units`,`units`]]),vm=[[`outlines.`,`outline`],[`cases.`,`case`],[`pcbs.`,`pcb`]],ym=(e,t,n,r=``)=>{let i=t,a=n,o=null;(e||[`kicad_pcb`,`dsn`,`ses`].includes(a))&&(o=gm(i,e??{}))===void 0&&i!==`demo.svg`&&(i=`demo.svg`,a=`svg`,o=gm(i,e));let s=``;switch(a){case`svg`:case`kicad_pcb`:case`dsn`:case`ses`:s=typeof o==`string`?o:``;break;case`stl`:s=typeof o==`string`||o instanceof ArrayBuffer||ArrayBuffer.isView(o)?o:``;break;case`jscad`:s=typeof o?.jscad==`string`?o.jscad:``;break;case`yaml`:s=D.dump(o);break;case`txt`:s=r;break;default:s=``}return{key:i,extension:a,content:s}};function bm(){if(typeof navigator<`u`){if(`userAgentData`in navigator&&navigator.userAgentData){let e=navigator.userAgentData;if(e.platform&&/mac/i.test(e.platform))return!0}if(/Mac|iPhone|iPad|iPod/i.test(navigator.userAgent))return!0}return!1}var xm=n.input.attrs(e=>({type:`text`,$size:e.$size||`0.5em`}))`
  font-size: ${j.fontSizes.base};
  background-color: ${j.colors.backgroundLighter};
  border: 1px solid ${j.colors.border};
  border-radius: 6px;
  padding: 0.75rem 1rem;
  color: ${j.colors.text};
  font-family: ${j.fonts.body};
  outline: none;
  transition: border-color 0.15s ease-in-out;
  /* here we use the dynamically computed prop */
  margin: ${e=>e.$size};

  &:focus {
    border-color: ${j.colors.accent};
  }

  &::selection {
    background-color: ${j.colors.accent};
    color: ${j.colors.white};
  }
`,Sm=n.button`
  background-color: transparent;
  transition:
    color 0.15s ease-in-out,
    background-color 0.15s ease-in-out,
    border-color 0.15s ease-in-out,
    box-shadow 0.15s ease-in-out;
  border: 1px solid ${j.colors.border};
  border-radius: 6px;
  color: ${j.colors.white};
  display: flex;
  align-items: center;
  padding: 8px 12px;
  text-decoration: none;
  cursor: pointer;
  font-size: ${j.fontSizes.bodySmall};
  line-height: 16px;
  gap: 6px;
  height: 34px;
  font-family: ${j.fonts.body};

  .material-symbols-outlined {
    font-size: ${j.fontSizes.iconMedium} !important;
  }

  &:hover,
  &.active {
    background-color: ${j.colors.buttonHover};
  }
`,Cm=S(),wm=(e,t,n,r)=>{let i={config:e,...t&&t.length>0?{injections:t}:{},guiVersion:n||`0.24.10`,ergogenVersion:r||at(`github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935`)},a=JSON.stringify(i);return(0,Cm.compressToEncodedURIComponent)(a)},Tm=e=>{try{let t=(0,Cm.decompressFromEncodedURIComponent)(e),n;if(!t)return M.error(`[Share] DECODE_ERROR: Failed to decompress encoded string`),{success:!1,error:`DECODE_ERROR`,message:`The shared configuration link is invalid or corrupted. The encoded data could not be decompressed.`};try{n=JSON.parse(t)}catch(e){return M.error(`[Share] DECODE_ERROR: Failed to parse decompressed JSON`,{parseError:e,decompressedLength:t.length,decompressedPreview:t.substring(0,100)}),{success:!1,error:`DECODE_ERROR`,message:`The shared configuration link is invalid or corrupted. The decompressed data is not valid JSON.`}}if(!n||typeof n!=`object`||!(`config`in n)||typeof n.config!=`string`)return M.error(`[Share] VALIDATION_ERROR: Invalid object structure`,{parsed:n,hasConfig:n&&typeof n==`object`&&`config`in n,configType:n&&typeof n==`object`&&`config`in n?typeof n.config:`N/A`}),{success:!1,error:`VALIDATION_ERROR`,message:`The shared configuration link does not contain a valid configuration. The decoded data is missing required fields or has an invalid structure.`};let r=n;return r.guiVersion&&typeof r.guiVersion==`string`||(r.guiVersion=`0.9.0`),r.ergogenVersion&&typeof r.ergogenVersion==`string`||(r.ergogenVersion=`github:ergogen/ergogen#v4.2.1`),`injections`in r&&r.injections!==void 0&&(!Array.isArray(r.injections)||!r.injections.every(e=>Array.isArray(e)&&e.length===3&&typeof e[0]==`string`&&typeof e[1]==`string`&&typeof e[2]==`string`))?(M.error(`[Share] VALIDATION_ERROR: Invalid injections structure`,{injections:r.injections,isArray:Array.isArray(r.injections)}),{success:!1,error:`VALIDATION_ERROR`,message:`The shared configuration link contains invalid injections data. Injections must be an array of [type, name, content] tuples.`}):(M.info(`[Share] DEBUG: Decoded configuration object`,{configLength:r.config.length,hasInjections:r.injections!==void 0,injectionsCount:r.injections?.length??0,fullObject:r}),{success:!0,config:r})}catch(e){return M.error(`[Share] DECODE_ERROR: Unexpected error during decoding`,{error:e,errorMessage:e instanceof Error?e.message:String(e),errorStack:e instanceof Error?e.stack:void 0}),{success:!1,error:`DECODE_ERROR`,message:`The shared configuration link is invalid or corrupted. An unexpected error occurred while decoding.`}}},Em=e=>{let{config:t,injections:n,canonical:r}=e,i=n;r&&n&&n.length>0&&(i=nh(n,th(r)));let a=wm(t,i&&i.length>0?i:void 0);return`${window.location.origin+window.location.pathname}#${a}`},eh=()=>{let e=window.location.hash;return!e||e.length<=1?null:Tm(e.substring(1))},th=e=>{let t=new Set,n=new Set,r=new Set;if(!e||typeof e!=`object`)return{footprints:t,templates:n,outlines:r};if(e.pcbs&&typeof e.pcbs==`object`){for(let r of Object.values(e.pcbs))if(r&&typeof r==`object`&&(typeof r.template==`string`&&n.add(r.template),r.footprints&&typeof r.footprints==`object`))for(let e of Object.values(r.footprints))e&&typeof e.what==`string`&&t.add(e.what)}if(e.outlines&&typeof e.outlines==`object`)for(let t of Object.values(e.outlines)){if(!t||typeof t!=`object`)continue;let e=Array.isArray(t)?t:Object.values(t);for(let t of e){let e=t;e&&typeof e.what==`string`&&r.add(e.what)}}return{footprints:t,templates:n,outlines:r}},nh=(e,t)=>!e||e.length===0?[]:e.filter(e=>{let[n,r]=e,i=e=>r!==void 0&&e.has(r);return n===`footprint`?i(t.footprints):n===`template`?i(t.templates):n!==`outline`||i(t.outlines)}),rh=n.div`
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
`,ih=n.div`
  background-color: ${j.colors.backgroundLight};
  border: 1px solid ${j.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 600px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  position: relative;
`,ah=n.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: none;
  border: none;
  color: ${j.colors.textDark};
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
    font-size: ${j.fontSizes.iconLarge};
  }

  &:hover {
    background-color: ${j.colors.buttonHover};
    color: ${j.colors.text};
  }
`,oh=n.h2`
  margin: 0 0 1rem 0;
  font-size: ${j.fontSizes.h3};
  color: ${j.colors.text};
  padding-right: 3rem;
`,sh=n.p`
  margin: 0 0 1.5rem 0;
  font-size: ${j.fontSizes.base};
  color: ${j.colors.textDark};
  line-height: 1.5;
`,ch=n.div`
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
`,lh=n.label`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  user-select: none;
  font-family: ${j.fonts.body};
  font-size: ${j.fontSizes.base};
  color: ${j.colors.text};
`,uh=n.input`
  opacity: 0;
  width: 0;
  height: 0;
  position: absolute;
`,dh=n.span`
  position: relative;
  display: inline-block;
  width: 44px;
  height: 22px;
  background-color: ${e=>e.$checked?j.colors.accent:j.colors.backgroundLighter};
  border: 1px solid ${j.colors.border};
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
    background-color: ${j.colors.white};
    border-radius: 50%;
    transition: transform 0.2s ease;
    transform: ${e=>e.$checked?`translateX(22px)`:`translateX(0)`};
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
  }
`,fh=n.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 1.5rem 0;
  color: ${j.colors.textDark};
`,ph=n.div`
  width: 20px;
  height: 20px;
  border: 2px solid ${j.colors.border};
  border-top: 2px solid ${j.colors.accent};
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
`,mh=n.p`
  color: ${j.colors.error};
  font-size: ${j.fontSizes.sm};
  margin: 1rem 0;
  padding: 0.75rem;
  background-color: ${j.colors.errorDark}22;
  border: 1px solid ${j.colors.error};
  border-radius: 6px;
`,hh=n.p`
  color: ${j.colors.textDarker};
  font-size: ${j.fontSizes.sm};
  margin: 1rem 0;
  font-style: italic;
`,gh=n.div`
  max-height: 200px;
  overflow-y: auto;
  border: 1px solid ${j.colors.border};
  border-radius: 6px;
  background-color: ${j.colors.backgroundLighter};
  margin: 1rem 0 1.5rem 0;
  padding: 0.5rem;
`,_h=n.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem;
  border-radius: 4px;
  transition: background-color 0.15s ease;

  &:hover {
    background-color: ${j.colors.backgroundLight};
  }
`,vh=n.input`
  cursor: pointer;
  width: 16px;
  height: 16px;
  accent-color: ${j.colors.accent};
`,yh=n.label`
  cursor: pointer;
  flex: 1;
  color: ${j.colors.text};
  font-size: ${j.fontSizes.sm};
  user-select: none;
`,bh=n.span`
  font-size: ${j.fontSizes.xs};
  font-weight: ${j.fontWeights.bold};
  padding: 2px 6px;
  border-radius: 4px;
  text-transform: uppercase;
  color: ${j.colors.white};
  background-color: ${e=>{switch(e.$type){case`footprint`:return j.colors.badgeFootprint;case`outline`:return j.colors.badgeOutline;case`template`:return j.colors.badgeTemplate;default:return j.colors.border}}};
`,xh=n.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  background-color: ${j.colors.accent};
  border: none;
  border-radius: 6px;
  padding: 0.75rem 1.5rem;
  color: ${j.colors.white};
  font-family: ${j.fonts.body};
  font-size: ${j.fontSizes.base};
  font-weight: ${j.fontWeights.semiBold};
  cursor: pointer;
  transition:
    background-color 0.15s ease-in-out,
    transform 0.15s ease-in-out;
  margin-top: 1rem;

  &:hover {
    background-color: ${j.colors.accentDark};
  }

  &:active {
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,Sh=n.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: stretch;
`,Ch=n.div`
  display: flex;
  justify-content: center;
  width: 100%;

  @media (min-width: 500px) {
    width: auto;
  }
`,wh=n.input`
  flex: 1;
  background-color: ${j.colors.backgroundLighter};
  border: 1px solid ${j.colors.border};
  border-radius: 6px;
  padding: 0.75rem 1rem;
  color: ${j.colors.text};
  font-family: ${j.fonts.body};
  font-size: ${j.fontSizes.base};
  outline: none;
  transition: border-color 0.15s ease-in-out;

  &:focus {
    border-color: ${j.colors.accent};
  }

  &::selection {
    background-color: ${j.colors.accent};
    color: ${j.colors.white};
  }
`,Th=n.button`
  white-space: nowrap;
  flex-shrink: 0;
  width: 125px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  background-color: ${j.colors.accent};
  border: none;
  border-radius: 6px;
  padding: 0.75rem 1rem;
  color: ${j.colors.white};
  font-family: ${j.fonts.body};
  font-size: ${j.fontSizes.base};
  cursor: pointer;
  transition:
    background-color 0.15s ease-in-out,
    transform 0.15s ease-in-out;

  .material-symbols-outlined {
    font-size: ${j.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${j.colors.accentDark};
  }

  &:active {
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,Eh=async(e,t)=>{try{await navigator.clipboard.writeText(e),t()}catch(n){M.error(`Failed to copy shareable URI to clipboard:`,n);try{let n=document.createElement(`textarea`);n.value=e,n.style.position=`fixed`,n.style.opacity=`0`,document.body.appendChild(n),n.select();let r=document.execCommand(`copy`);if(document.body.removeChild(n),!r){P(`The browser rejected the copy command`,!1,`share_dialog`,`SHARE_LINK_COPY_FAILED`);return}t()}catch(e){P(e instanceof Error?e:String(e),!1,`share_dialog`,`SHARE_LINK_COPY_FAILED`)}}},eg=({config:e,injections:t,onClose:n,"data-testid":r})=>{let i=O.useMemo(()=>t||[],[t]),[a,o]=O.useState(1),[s,c]=O.useState(!0),[l,u]=O.useState(!1),[d,f]=O.useState(null),[p,m]=O.useState(``),[h,g]=O.useState([]),[_,v]=O.useState(!1),[y,b]=dn(2500),x=O.useRef(null);O.useEffect(()=>{if(!s||_||i.length===0||a!==1)return;u(!0),f(null);let t=So();if(!t){f(`Could not initialize background worker.`),P(`The browser cannot start a worker`,!1,`share_dialog`,`GENERATION_WORKER_FAILED`),u(!1);return}let n=bo(t,`share-analysis-`),r=e=>{if(e.type===`success`){let{footprints:t,templates:n,outlines:r}=th(e.results?.canonical),a=i.filter(Sf).map(([e,i,a])=>{let o;return o=e===`footprint`?t.has(i):e===`template`?n.has(i):e!==`outline`||r.has(i),{type:e,name:i,content:a,checked:o,isEligible:o}}).filter(e=>e.isEligible).map(({type:e,name:t,content:n,checked:r})=>({type:e,name:t,content:n,checked:r}));g(a),v(!0)}else{let t=e.error||`Failed to analyze configuration.`;f(t),P(t,!1,`share_dialog`,e.code)}u(!1),n.dispose()},o=e=>{e instanceof W&&e.reason===`cancelled`||(f(`Worker encountered an error during analysis.`),P(e instanceof Error?e.message:String(e),!1,`share_dialog`,`GENERATION_WORKER_FAILED`),u(!1),n.dispose())},{response:c}=n.request({type:`generate`,inputConfig:e,injectionInput:i,options:{debug:!0}});return c.then(r,o),n.dispose},[s,_,i,e,a]);let S=O.useRef(0);S.current=s?h.filter(e=>e.checked).length:0;let C=O.useCallback(e=>{b(),N(`share_link_copied`,{has_injections:S.current>0,injections_count:S.current,source:e})},[b]);O.useEffect(()=>{a===2&&p&&Eh(p,()=>C(`auto`))},[p,a,C]),O.useEffect(()=>{let e=e=>{e.key===`Escape`&&n()};return window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`keydown`,e)}},[n]),O.useEffect(()=>{a===2&&x.current&&(x.current.focus(),x.current.select())},[a]);let w=e=>{g(t=>t.map((t,n)=>n===e?{...t,checked:!t.checked}:t))};return A.jsx(rh,{"data-testid":r,onClick:e=>{e.target===e.currentTarget&&n()},children:A.jsxs(ih,{"data-testid":r&&`${r}-box`,onClick:e=>e.stopPropagation(),children:[A.jsx(ah,{onClick:n,"data-testid":r&&`${r}-close`,"aria-label":`Close dialog`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})}),a===1?A.jsxs(A.Fragment,{children:[A.jsx(oh,{children:`Share Configuration`}),A.jsx(sh,{children:`Configure what content should be included when sharing your keyboard design.`}),A.jsx(ch,{children:A.jsxs(lh,{htmlFor:`include-libraries-toggle`,children:[A.jsx(uh,{id:`include-libraries-toggle`,type:`checkbox`,checked:s,onChange:e=>{let t=e.target.checked;c(t),t||(u(!1),f(null))},"aria-label":`Include custom libraries`}),A.jsx(dh,{$checked:s}),A.jsx(`span`,{children:`Include custom libraries`})]})}),s&&A.jsxs(A.Fragment,{children:[l&&A.jsxs(fh,{children:[A.jsx(ph,{}),A.jsx(`span`,{children:`Analyzing configuration...`})]}),d&&A.jsx(mh,{children:d}),!l&&!d&&i.length===0&&A.jsx(hh,{children:`No custom libraries loaded.`}),!l&&!d&&i.length>0&&h.length===0&&A.jsx(hh,{children:`No custom footprints or libraries are used in this configuration.`}),!l&&!d&&h.length>0&&A.jsx(gh,{children:h.map((e,t)=>A.jsxs(_h,{children:[A.jsx(vh,{id:`injection-${e.name}`,type:`checkbox`,checked:e.checked,onChange:()=>w(t),"aria-label":e.name}),A.jsx(bh,{$type:e.type,children:e.type}),A.jsx(yh,{htmlFor:`injection-${e.name}`,children:e.name})]},`${e.type}-${e.name}`))})]}),A.jsx(Ch,{children:A.jsx(xh,{onClick:()=>{let t=s?h.filter(e=>e.checked):[],n=Em({config:e,injections:t.length>0?t.map(e=>[e.type,e.name,e.content]):void 0});m(n),o(2)},disabled:l,children:`Share`})})]}):A.jsxs(A.Fragment,{children:[A.jsx(oh,{children:`Shareable Configuration Link`}),A.jsx(sh,{children:`Share this link with others to let them view and use your keyboard configuration, including all of your custom footprints.`}),A.jsxs(Sh,{children:[A.jsx(wh,{ref:x,type:`text`,value:p,readOnly:!0,"data-testid":r&&`${r}-input`,"aria-label":`Share link`}),A.jsx(Ch,{children:A.jsxs(Th,{onClick:()=>{Eh(p,()=>C(`button`))},"data-testid":r&&`${r}-copy`,"aria-label":y?`Link copied`:`Copy link`,children:[A.jsx(`span`,{className:`material-symbols-outlined`,children:y?`check`:`content_copy`}),y?`Link copied`:`Copy link`]})})]})]})]})})},tg=({report:e,onAccept:t,onCancel:n,"data-testid":r})=>A.jsx(ng,{"data-testid":r,children:A.jsxs(rg,{"data-testid":r&&`${r}-box`,children:[A.jsx(ig,{children:`Version Compatibility Warning`}),A.jsx(ag,{children:`The shared link was created under a different environment. You may experience compatibility issues.`}),A.jsxs(og,{children:[e.guiWarning&&A.jsxs(sg,{"data-testid":r&&`${r}-gui-warning`,children:[A.jsxs(cg,{children:[`GUI Version Mismatch`,A.jsx(lg,{"data-testid":`gui-mismatch-badge`,children:`Mismatch`})]}),A.jsxs(ug,{children:[`The shared link was created with a newer version of the GUI (`,A.jsxs(`strong`,{children:[`v`,e.guiWarning.shared]}),`) than your current version (`,A.jsxs(`strong`,{children:[`v`,e.guiWarning.current]}),`). Some interface options or features may not function as expected.`]})]}),e.ergogenWarning&&A.jsxs(sg,{"data-testid":r&&`${r}-ergogen-warning`,children:[A.jsxs(cg,{children:[`Ergogen Version Mismatch`,A.jsx(lg,{"data-testid":`ergogen-mismatch-badge`,children:`Mismatch`})]}),A.jsxs(ug,{children:[`The shared link was created with a newer version of Ergogen (`,A.jsx(`strong`,{children:e.ergogenWarning.shared}),`) than your current version (`,A.jsx(`strong`,{children:e.ergogenWarning.current}),`). Some features or syntax might not be supported.`]})]}),e.customErgogenWarning&&A.jsxs(sg,{"data-testid":r&&`${r}-custom-ergogen-warning`,children:[A.jsxs(cg,{children:[`Custom Ergogen Version Used`,A.jsx(lg,{"data-testid":`custom-version-badge`,children:`Custom`})]}),A.jsxs(ug,{children:[`The shared link was created using a custom version of Ergogen:`,` `,A.jsx(`strong`,{children:e.customErgogenWarning.shared}),`.`,A.jsx(`br`,{}),`You can investigate the repository used here:`,A.jsx(`br`,{}),A.jsx(dg,{href:e.customErgogenWarning.url,target:`_blank`,rel:`noopener noreferrer`,"data-testid":r&&`${r}-custom-repo-link`,children:e.customErgogenWarning.label})]})]})]}),A.jsxs(fg,{children:[A.jsx(mg,{onClick:n,size:`medium`,"data-testid":r&&`${r}-cancel`,"aria-label":`Cancel configuration loading`,children:`Cancel`}),A.jsx(pg,{onClick:t,size:`medium`,"data-testid":r&&`${r}-accept`,"aria-label":`Accept and load configuration`,children:`Accept and Load`})]})]})}),ng=n.div`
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
`,rg=n.div`
  background-color: ${j.colors.backgroundLight};
  border: 1px solid ${j.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 550px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,ig=n.h2`
  margin: 0 0 0.5rem 0;
  font-size: ${j.fontSizes.h3};
  color: ${j.colors.error};
`,ag=n.p`
  margin: 0 0 1.5rem 0;
  font-size: ${j.fontSizes.base};
  color: ${j.colors.textDarker};
  line-height: 1.4;
`,og=n.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
`,sg=n.div`
  background-color: ${j.colors.backgroundLighter};
  border-left: 4px solid ${j.colors.warningDark};
  padding: 1rem;
  border-radius: 4px;
`,cg=n.div`
  font-size: ${j.fontSizes.base};
  font-weight: ${j.fontWeights.bold};
  color: ${j.colors.warningDark};
  margin-bottom: 0.25rem;
`,lg=n.span`
  background-color: ${j.colors.warningDark};
  color: ${j.colors.white};
  font-size: 10px;
  padding: 2px 6px;
  border-radius: 4px;
  margin-left: 8px;
  font-weight: ${j.fontWeights.semiBold};
  text-transform: uppercase;
  display: inline-block;
  vertical-align: middle;
`,ug=n.div`
  font-size: ${j.fontSizes.bodySmall};
  color: ${j.colors.textDark};
  line-height: 1.5;

  strong {
    color: ${j.colors.text};
  }
`,dg=n.a`
  display: inline-block;
  margin-top: 0.5rem;
  color: ${j.colors.accent};
  text-decoration: underline;
  word-break: break-all;

  &:hover {
    color: ${j.colors.accentSecondary};
  }
`,fg=n.div`
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
`,pg=n(Z)`
  background-color: ${j.colors.accent};
  color: ${j.colors.white};

  &:hover {
    background-color: ${j.colors.accentDark};
  }
`,mg=n(Z)`
  background-color: ${j.colors.backgroundLighter};
  color: ${j.colors.textDark};

  &:hover {
    background-color: ${j.colors.buttonHover};
  }
`,hg=e(ee()),gg=(e,t)=>{let n=t.replace(/[/\\?%*:|"<>]/g,`_`)||`Untitled`,r=n,i=1;for(;e.has(r);)r=`${n}_${i}`,i++;return e.add(r),r},_g=(e,t)=>{let n=new Map;for(let r of t){let[t=`footprint`,i,a=``]=r;if(i===void 0)continue;let o=`footprints`;t===`outline`?o=`outlines`:t===`template`&&(o=`templates`);let s=e.folder(o);if(s){let e=i.split(`/`),r=e.pop(),c=s,l=o;for(let t of e){let e=`${l}/${t}`,r=n.get(e);r||(r=c.folder(t)||c,n.set(e,r)),c=r,l=e}r&&c.file(`${r}${ne(t,a)}`,a)}}},vg=(e,t,n,r,i)=>{if(n.demo?.svg&&e.file(`demo.svg`,n.demo.svg),n.outlines){let t=null;for(let[i,a]of Object.entries(n.outlines))(r||!i.startsWith(`_`))&&(a.dxf||a.svg)&&(t||=e.folder(`outlines`))&&(a.dxf&&t.file(`${i}.dxf`,a.dxf),a.svg&&t.file(`${i}.svg`,a.svg))}if(n.pcbs&&Object.keys(n.pcbs).length>0){let t=e.folder(`pcbs`);if(t){for(let[e,r]of Object.entries(n.pcbs)){let n=e.endsWith(`.kicad_pcb`)?e:`${e}.kicad_pcb`;t.file(n,r)}if(r){for(let[e,r]of Object.entries(n.pcbDsns??{}))t.file(`${e}.dsn`,r);for(let[e,r]of Object.entries(n.pcbSess??{}))t.file(`${e}.ses`,r)}}}if(n.cases){let t=null;for(let[r,a]of Object.entries(n.cases)){let n=!!a.jscad,o=i&&!!a.stl;(n||o)&&(t||=e.folder(`cases`))&&(a.jscad&&t.file(`${r}.jscad`,a.jscad),o&&a.stl&&t.file(`${r}.stl`,a.stl))}}if(r){let r=e.folder(`debug`);if(r){r.file(`raw.txt`,t);for(let[e,t]of Object.entries(n))[`canonical`,`points`,`units`].includes(e)&&r.file(`${e}.yaml`,JSON.stringify(t,null,2))}}},yg=async(e,t)=>{pn(await e.generateAsync({type:`blob`,compression:`DEFLATE`,compressionOptions:{level:9}}),`${t}-${new Date().toISOString().replace(/[:.]/g,`-`).split(`T`)[0]}.zip`)},bg=async(e,t,n,r,i)=>{let a=new hg.default;a.file(`config.yaml`,t);let o=a.folder(`outputs`);o&&vg(o,t,e,r,i),n&&n.length>0&&_g(a,n),await yg(a,`ergogen`)},xg=n.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`,Sg=n.label`
  display: flex;
  flex-direction: column;
  flex: 1;
  cursor: ${e=>e.$disabled?`not-allowed`:`pointer`};
  user-select: none;
  text-align: left;
`,Cg=n.span`
  color: ${j.colors.text};
  font-size: ${j.fontSizes.base};
  font-weight: ${j.fontWeights.semiBold};
`,wg=n.span`
  color: ${j.colors.textDarker};
  font-size: ${j.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,Tg=n.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,Eg=n.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: ${e=>e.$disabled?`not-allowed`:`pointer`};
  opacity: ${e=>e.$disabled?.5:1};
`,e_=n.input`
  opacity: 0;
  width: 0;
  height: 0;
`,t_=n.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?j.colors.accent:j.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,n_=n.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?`18px`:`2px`};
  width: 16px;
  height: 16px;
  background-color: ${j.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,r_=({optionId:e,label:t,description:n,setSelected:r,checked:i,disabled:a=!1,"aria-label":o})=>A.jsxs(xg,{children:[A.jsxs(Sg,{htmlFor:e,$disabled:a,children:[A.jsx(Cg,{children:t}),n&&A.jsx(wg,{children:n})]}),A.jsx(Tg,{children:A.jsxs(Eg,{$disabled:a,htmlFor:e,children:[A.jsx(e_,{type:`checkbox`,id:e,checked:i,disabled:a,onChange:e=>r(e.target.checked),"data-testid":`option-${e}`,"aria-label":o}),A.jsx(t_,{$checked:i}),A.jsx(n_,{$checked:i})]})})]}),i_=n.div`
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
  color: ${j.colors.text};
  font-size: ${j.fontSizes.base};
  font-weight: ${j.fontWeights.semiBold};
`,s_=n.span`
  color: ${j.colors.textDarker};
  font-size: ${j.fontSizes.sm};
  margin-top: 0.25rem;
  line-height: 1.4;
`,c_=n(s_)`
  color: ${j.colors.warningDark};
`,l_=n.div`
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`,u_=({isAvailable:e,isInstalled:t,isInstalling:n,onInstall:r})=>{let i,a;return t?(i=A.jsx(s_,{children:`The application is installed and available offline.`}),a=A.jsx(Z,{size:`sm`,disabled:!0,"data-testid":`pwa-installed-button`,children:`Installed`})):e?(i=A.jsx(s_,{children:`Install the app locally to access it offline without network connectivity.`}),a=n?A.jsx(Z,{size:`sm`,disabled:!0,"data-testid":`pwa-installing-button`,children:`Installing...`}):A.jsx(Z,{size:`sm`,onClick:r,"data-testid":`pwa-install-button`,children:`Install App`})):(i=A.jsx(c_,{children:`PWA installation is not supported by your browser or environment.`}),a=A.jsx(Z,{size:`sm`,disabled:!0,"data-testid":`pwa-unavailable-button`,children:`Unavailable`})),A.jsxs(i_,{children:[A.jsxs(a_,{children:[A.jsx(o_,{children:`Offline App`}),i]}),A.jsx(l_,{children:a})]})},d_=n.h4`
  font-size: ${j.fontSizes.sm};
  font-weight: ${j.fontWeights.semiBold};
  color: ${j.colors.textDarker};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 1.5rem 0.5rem 0.5rem 0.5rem;

  &:first-of-type {
    margin-top: 0.5rem;
  }
`,f_=n.div`
  background-color: ${j.colors.backgroundLight};
  border: 1px solid ${j.colors.border};
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  margin-bottom: 1rem;
  width: 100%;

  & > div {
    border-bottom: 1px solid ${j.colors.border};
    &:last-child {
      border-bottom: none;
    }
  }
`,p_=[{key:`trackWidthMm`,label:`Track width`},{key:`clearanceMm`,label:`Clearance`},{key:`viaDiameterMm`,label:`Via diameter`},{key:`viaDrillMm`,label:`Via drill`},{key:`edgeClearanceMm`,label:`Edge clearance`},{key:`holeClearanceMm`,label:`Hole clearance`},{key:`minNeckWidthMm`,label:`Min neck width`},{key:`minTrackWidthMm`,label:`Min track width`},{key:`minClearanceMm`,label:`Min clearance`},{key:`minViaDiameterMm`,label:`Min via diameter`},{key:`minViaDrillMm`,label:`Min via drill`}],m_=[{key:`maxPasses`,label:`Max passes`,min:1,max:2e3},{key:`timeLimitSeconds`,label:`Time limit (s)`,min:10,max:1800},{key:`seed`,label:`Seed`,min:0,max:0x7fffffff}],h_=e=>{let t=e.toFixed(2);return Number(t)===e?t:String(e)},g_=e=>({...Object.fromEntries(p_.map(({key:t})=>[t,h_(e[t])])),...Object.fromEntries(m_.map(({key:t})=>[t,String(e[t])])),extraRulesJson:e.extraRulesJson}),__=e=>e.trim()===``?NaN:Number(e),v_=e=>Math.round(e*1e3),y_=e=>{let t={},n={};for(let{key:r,label:i}of p_){let a=__(e[r]);Number.isFinite(a)&&v_(a)>=1?n[r]=a:t[r]=`${i} must be a number of at least 0.001 mm.`}for(let{key:r,label:i,min:a,max:o}of m_){let s=__(e[r]);Number.isInteger(s)&&s>=a&&s<=o?n[r]=s:t[r]=`${i} must be a whole number from ${a} to ${o}.`}let{viaDrillMm:r,viaDiameterMm:i,minViaDrillMm:a,minViaDiameterMm:o}=n;r!==void 0&&i!==void 0&&v_(r)>=v_(i)&&(t.viaDrillMm=`The via drill must be smaller than the via diameter.`),a!==void 0&&o!==void 0&&v_(a)>=v_(o)&&(t.minViaDrillMm=`The min via drill must be smaller than the min via diameter.`);let{minNeckWidthMm:s,trackWidthMm:c}=n;s!==void 0&&c!==void 0&&s>c&&(t.minNeckWidthMm=`The min neck width must not be wider than the track width.`);let l=Sa(e.extraRulesJson).error;return l!==void 0&&(t.extraRulesJson=l),Object.keys(t).length>0?{errors:t}:{settings:{...n,extraRulesJson:e.extraRulesJson},errors:t}},b_=n.p`
  margin: 0;
  padding: 0.75rem 1rem 0;
  color: ${j.colors.textDarker};
  font-size: ${j.fontSizes.sm};
  line-height: 1.4;
`,x_=n.h5`
  margin: 0;
  padding: 0.75rem 1rem 0;
  color: ${j.colors.text};
  font-size: ${j.fontSizes.sm};
  font-weight: ${j.fontWeights.semiBold};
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
  color: ${j.colors.textDark};
  font-size: ${j.fontSizes.sm};
`,T_=`
  box-sizing: border-box;
  width: 100%;
  padding: 0.35rem 0.5rem;
  border-radius: 4px;
  border: 1px solid ${j.colors.border};
  background-color: ${j.colors.background};
  color: ${j.colors.text};
  font-size: ${j.fontSizes.bodySmall};

  &[aria-invalid='true'] {
    border-color: ${j.colors.error};
  }
`,E_=n.input`
  ${T_}
`,e1=n.textarea`
  ${T_}
  min-height: 6rem;
  font-family: ${j.fonts.code};
  resize: vertical;
`,t1=n.span`
  color: ${j.colors.error};
  font-size: ${j.fontSizes.sm};
`,n1=n.details`
  padding: 0.75rem 1rem 0;
  color: ${j.colors.textDark};
  font-size: ${j.fontSizes.sm};

  summary {
    cursor: pointer;
    color: ${j.colors.text};
    font-weight: ${j.fontWeights.semiBold};
  }

  ${C_} {
    margin-top: 0.5rem;
  }
`,r1=n.div`
  display: flex;
  justify-content: flex-end;
  padding: 0.75rem 1rem;
`,i1=n.button`
  background-color: ${j.colors.backgroundLighter};
  border: 1px solid ${j.colors.border};
  border-radius: 6px;
  color: ${j.colors.text};
  cursor: pointer;
  font-size: ${j.fontSizes.sm};
  padding: ${j.buttonSizes.small.padding};

  &:hover {
    background-color: ${j.colors.buttonHover};
  }
`,a1=({settings:e,onChange:t,onReset:n})=>{let[r,i]=O.useState(()=>g_(e)),a=O.useId(),{errors:o}=y_(r),s=(e,n)=>{let a={...r,[e]:n};i(a);let o=y_(a);o.settings&&t(o.settings)},c=()=>{i(g_(B)),n()},l=(e,t,n)=>{let i=`${a}-${e}`,c=`${i}-error`;return A.jsxs(C_,{children:[A.jsx(w_,{htmlFor:i,children:t}),A.jsx(E_,{id:i,type:`number`,inputMode:`decimal`,min:n.min,max:n.max,step:n.step,value:r[e],"aria-invalid":o[e]!==void 0,"aria-describedby":o[e]?c:void 0,onChange:t=>s(e,t.target.value)}),o[e]&&A.jsx(t1,{id:c,children:o[e]})]},e)},u=`${a}-extraRulesJson`;return A.jsxs(f_,{children:[A.jsx(b_,{children:`The rules of the routed tracks and vias. The defaults are the two-layer capabilities of JLCPCB.`}),A.jsx(x_,{children:`Rules (mm)`}),A.jsx(S_,{children:p_.map(({key:e,label:t})=>l(e,t,{min:.001,step:.01}))}),A.jsx(x_,{children:`Router`}),A.jsx(S_,{children:m_.map(({key:e,label:t,min:n,max:r})=>l(e,t,{min:n,max:r,step:1}))}),A.jsxs(n1,{children:[A.jsx(`summary`,{children:`Advanced rules (JSON)`}),A.jsxs(C_,{children:[A.jsx(w_,{htmlFor:u,children:`Autorouter rule options laid over the rules above`}),A.jsx(e1,{id:u,value:r.extraRulesJson,placeholder:`{"allowStackedVias": false}`,spellCheck:!1,"aria-invalid":o.extraRulesJson!==void 0,"aria-describedby":o.extraRulesJson?`${u}-error`:void 0,onChange:e=>s(`extraRulesJson`,e.target.value)}),o.extraRulesJson&&A.jsx(t1,{id:`${u}-error`,children:o.extraRulesJson})]})]}),A.jsx(r1,{children:A.jsx(i1,{type:`button`,onClick:c,children:`Reset to JLCPCB Defaults`})})]})},o1=({className:e,"data-testid":t,"aria-label":n})=>{let r=O.useRef(null),i=z(e=>e.configInput),a=z(e=>e.activeConfigId),o=z(e=>e.isPreview),s=z(e=>e.documentVersion),c=O.useRef((0,ha.default)((e,t)=>{R().documentVersion===t&&sp(e)},500)).current;O.useEffect(()=>()=>{c.cancel()},[c,a,o,s]),O.useEffect(()=>{if(r.current){if(r.current.hasTextFocus())return;let e=r.current.getValue();i!==e&&r.current.setValue(i)}},[i]);let l=O.useCallback(e=>{if(e===void 0)return;let t=R().documentVersion;ua(e),c(e,t)},[c]);return A.jsx(`div`,{className:e,"data-testid":t,"aria-label":n,children:A.jsx(f,{height:`100%`,defaultLanguage:`yaml`,language:`yaml`,onChange:l,onMount:(e,t)=>{r.current=e,e.onDidBlurEditorText(()=>{c.flush()}),e.addAction({id:`generate-config`,label:`Generate`,keybindings:[t.KeyMod.CtrlCmd|t.KeyCode.Enter],run:()=>{let t=e.getValue();c.cancel(),ua(t),sp(t),N(`shortcut_used`,{action:`generate`}),G(t,X(),{pointsonly:!1,isManual:!0}).catch(U(I,`Failed to generate`))}})},defaultValue:i,theme:`ergogen-theme`},`${o?`preview`:a||`preview`}-${s}`)})},s1=e=>`/${e}`,c1=({alt:e=`Ergogen logo`,...t})=>A.jsx(`img`,{...t,src:s1(`ergogen.png`),alt:e}),l1=g(),u1=n.img`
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
`,f1=({svg:e,width:t,height:n,"aria-label":r,"data-testid":i})=>A.jsx(d1,{enableBoundingBox:!0,minZoom:.8,maxZoom:5,"aria-label":r,"data-testid":i,children:A.jsx(u1,{width:t||`100%`,height:n||`100%`,src:`data:image/svg+xml;utf8,${encodeURIComponent(e)}`,alt:`Ergogen SVG Output preview`,draggable:`false`})}),p1=n.div`
  height: 100%;
`,m1=({content:e,language:t,className:n,options:r,"aria-label":i,"data-testid":a})=>A.jsx(p1,{className:n,"aria-label":i,"data-testid":a,children:A.jsx(T,{height:`100%`,language:t,value:e,theme:`ergogen-theme`,options:r||{readOnly:!0}})}),h1=`modulepreload`,g1={},_1={},v1=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},y1=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e){return`/`+e}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return v1(g1,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?_1[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:h1,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete _1[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(_1[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},b1=O.lazy(()=>y1(()=>import(`./PcbPreview-DZ2WuzfO.js`),__vite__mapDeps([0,1,2]))),x1=O.lazy(()=>y1(()=>import(`./StlPreview-9XsS03-7.js`),__vite__mapDeps([3,1,2,4]))),S1=n.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: 100%;
  background-color: ${j.colors.background};
`,C1=n(c1)`
  width: 96px;
  height: 96px;
  opacity: 0.12;
  filter: grayscale(100%);
  -webkit-user-drag: none;
  user-drag: none;
`,w1=n.span`
  color: ${j.colors.textDarkest};
  font-size: ${j.fontSizes.sm};
  margin-top: 1rem;
  font-family: ${j.fonts.body};
  user-select: none;
`,T1=()=>A.jsxs(S1,{children:[A.jsx(C1,{alt:`Ergogen Logo`,draggable:`false`}),A.jsx(w1,{children:`Loading preview...`})]}),E1=({previewExtension:e,previewContent:t,previewKey:n,width:r=`100%`,height:i=`100%`,className:a,"data-testid":o,"aria-label":s})=>!t||typeof t==`string`&&t===``||t instanceof ArrayBuffer&&t.byteLength===0||ArrayBuffer.isView(t)&&t.byteLength===0?A.jsx(S1,{className:a,"data-testid":o,"aria-label":s,children:A.jsx(C1,{alt:`Ergogen Logo`,draggable:`false`})}):A.jsx(`div`,{className:a,"data-testid":o,"aria-label":s,children:(e=>{switch(e){case`svg`:return A.jsx(f1,{svg:t,width:r,height:i,"aria-label":s||`SVG preview for ${n}`,"data-testid":o&&`${o}-svg`});case`yaml`:return A.jsx(m1,{language:`yaml`,content:t,"aria-label":s||`YAML preview for ${n}`,"data-testid":o&&`${o}-yaml`});case`txt`:return A.jsx(m1,{language:`text`,content:t,"aria-label":s||`Text preview for ${n}`,"data-testid":o&&`${o}-txt`});case`dsn`:case`ses`:return A.jsx(m1,{language:`text`,content:t,"aria-label":s||`Text preview for ${n}`});case`jscad`:return A.jsx(m1,{language:`javascript`,content:t,"aria-label":s||`JSCAD code preview for ${n}`,"data-testid":o&&`${o}-jscad-text`});case`kicad_pcb`:return A.jsx(O.Suspense,{fallback:A.jsx(T1,{}),children:A.jsx(b1,{pcb:t,"aria-label":s||`PCB preview for ${n}`,"data-testid":o&&`${o}-pcb`})});case`stl`:return A.jsx(O.Suspense,{fallback:A.jsx(T1,{}),children:A.jsx(x1,{stl:t,"aria-label":s||`STL preview for ${n}`,"data-testid":o&&`${o}-stl`})});default:return`No preview available`}})(e)}),e0=n.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${j.colors.accentSecondary};
  border-radius: 6px;
  padding: 0 0.5em;
  margin-left: 1em;
  font-family: ${j.fonts.body};
  font-size: ${j.fontSizes.bodySmall};
  height: 1.7em;
  min-width: 2.2em;
  color: ${j.colors.white};
  box-sizing: border-box;
  user-select: none;
`,t0=n.div`
  width: 100%;
  height: 3em;
  display: none;
  align-items: center;
  border-bottom: 1px solid ${j.colors.border};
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
`,r0=n(Sm)`
  display: none;

  @media (max-width: 475px) {
    display: flex;
  }
`,i0=n.button`
  background-color: ${j.colors.accentSecondary};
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
  font-family: ${j.fonts.body};
  padding: 8px 12px !important;

  .material-symbols-outlined {
    font-size: ${j.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${j.colors.accentDark};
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
  color: ${j.colors.textDarker};
  font-size: ${j.fontSizes.sm};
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
  color: ${j.colors.textDark};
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
    font-size: ${j.fontSizes.iconLarge};
  }

  &:hover {
    background-color: ${j.colors.buttonHover};
    color: ${j.colors.text};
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
`,y0=({pwaState:e})=>{let[t,n]=Y(`debug`),[r,i]=Y(`autoGen`),[a,o]=Y(`autoGen3D`),[s,c]=Y(`kicanvasPreview`),[l,u]=Y(`stlPreview`),[d]=Y(`autorouting`),[f,p]=Y(`autoroutingSettings`),[m,h]=Y(`sendUsageMetrics`);return A.jsxs(d0,{children:[A.jsx(d_,{children:`General`}),A.jsxs(f_,{children:[A.jsx(r_,{optionId:`autogen`,label:`Auto-generate`,description:`Automatically generate new outputs and update previews on changes.`,setSelected:i,checked:r,"aria-label":`Enable auto-generate`}),A.jsx(r_,{optionId:`autogen3d`,label:`Auto-generate PCB & 3D`,description:`Build 3D models and PCB files during generation (can be slow).`,setSelected:o,checked:a,"aria-label":`Enable auto-generate PCB and 3D (slow)`}),A.jsx(r_,{optionId:`debug`,label:`Debug`,description:`Include debug files in the outputs.`,setSelected:n,checked:t,"aria-label":`Enable debug mode`})]}),A.jsx(d_,{children:`Previews`}),A.jsxs(f_,{children:[A.jsx(r_,{optionId:`kicanvasPreview`,label:`KiCad Preview`,description:`Render interactive PCB layouts using KiCanvas.`,setSelected:c,checked:s,"aria-label":`Enable KiCad preview`}),A.jsx(r_,{optionId:`stlPreview`,label:`STL Preview`,description:`Render 3D preview of generated cases.`,setSelected:u,checked:l,"aria-label":`Enable STL preview`})]}),A.jsx(d_,{children:`Experimental`}),A.jsxs(f_,{children:[A.jsx(r_,{optionId:`autorouting`,label:`Autorouting`,description:`Route the tracks of a KiCad 8 PCB in your browser, on demand, with the Autoroute button of the PCB in Outputs.`,setSelected:rp,checked:d,"aria-label":`Enable autorouting (experimental)`}),d&&!a&&A.jsx(p0,{children:`With Auto-generate PCB & 3D off, PCBs to route come only from Generate.`})]}),d&&A.jsx(a1,{settings:f,onChange:p,onReset:()=>p(B)}),A.jsx(d_,{children:`Privacy`}),A.jsx(f_,{children:A.jsx(r_,{optionId:`sendUsageMetrics`,label:`Send Usage Metrics`,description:`Help improve Ergogen Web UI by sharing usage statistics and telemetry. Your configs are not sent.`,setSelected:h,checked:m,disabled:!1,"aria-label":`Send usage metrics`})}),e&&A.jsxs(A.Fragment,{children:[A.jsx(d_,{children:`Offline`}),A.jsx(f_,{children:A.jsx(u_,{isAvailable:e.isAvailable,isInstalled:e.isInstalled,isInstalling:e.isInstalling,onInstall:e.onInstall})})]})]})},b0=({pwaState:e})=>{let[t,n]=O.useState({key:`demo.svg`,extension:`svg`,content:``}),[r,i]=O.useState(!1),a=e=>{n(e),_||Q({showDownloads:!1})},[o,s]=O.useState({key:-1,type:``,name:``,content:``}),[c,l]=O.useState(!1),[u,d]=O.useState(window.innerWidth<=639),{results:f}=Td(cl(e=>e.results)),p=cl(e=>e.resultsVersion),m=cl(Ts),h=tp(),g=hm(e=>e.showSettings),_=hm(e=>e.showConfig),v=hm(e=>e.showDownloads),[y]=Y(`debug`),[b]=Y(`stlPreview`);O.useEffect(()=>{let e=()=>{d(window.innerWidth<=639)};return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),E(bm()?`meta+enter`:`ctrl+enter`,e=>{(e?.target)?.closest?.(`.monaco-editor`)||(N(`shortcut_used`,{action:`generate`}),G(R().realtimeConfigInput,X(),{pointsonly:!1,isManual:!0}).catch(U(I,`Failed to generate`)))},{enableOnFormTags:!0,preventDefault:!0,ignoreEventWhen:e=>!!e.target?.closest?.(`.monaco-editor`)}),O.useEffect(()=>{if(o.key===-1||o.name===``||o.content===``)return;let e=[o.type,o.name,o.content],t=[];Array.isArray(h)&&(t=[...h]);let n=t.length;if(n===0||n===o.key)t.push(e),o.key!==n&&s({...o,key:n});else{let n=t[o.key];if(!n||n[0]===o.type&&n[1]===o.name&&n[2]===o.content)return;t=t.map((t,n)=>n===o.key?e:t)}xf(t)},[h,o]);let x=ma(),S=ym(f,t.key,t.extension,x),C=O.useRef(null),w=!!f;O.useEffect(()=>{if(!w){C.current=null;return}if(!S.key||!S.extension)return;let e=`${S.key}|${S.extension}`;C.current!==e&&(C.current=e,N(`preview_loaded`,{preview_type:S.extension,preview_kind:(e=>_m.get(e)??vm.find(([t])=>e.startsWith(t))?.[1]??`other`)(S.key)}))},[S.key,S.extension,w]);let T=e=>{let t={...o,name:e.target.value};s(t)},D=e=>{if(Array.isArray(h)){if(N(`injection_deleted`,{injection_type:Et(e.type)}),xf([...h].filter((t,n)=>n!==e.key)),o.key===e.key)s({key:-1,type:``,name:``,content:``});else if(o.key>=e.key){let e={...o,key:o.key-1};s(e)}}},ee=()=>{N(`download_button_clicked`,{download_type:`yaml`,source:`editor`}),pn(new Blob([R().realtimeConfigInput],{type:`text/yaml`}),`config.yaml`)},te=()=>{x&&(N(`share_button_clicked`,{has_injections:!!h?.length,injections_count:h?.length||0,source:`subheader`}),i(!0))},k=()=>{f&&x&&!m&&(N(`archive_single_downloaded`,{has_injections:!!h?.length,injections_count:h?.length||0,stored_configs_count:R().configs.length,source:`subheader`}),bg(f,x,h,y,b).catch(U(I,`Failed to create the archive`)))},ne=()=>{G(x,h,{pointsonly:!1,isManual:!0}).catch(U(I,`Failed to generate`))};return A.jsxs(A.Fragment,{children:[r&&A.jsx(eg,{config:x,injections:h||[],onClose:()=>i(!1)}),A.jsxs(s0,{children:[!g&&A.jsxs(t0,{children:[A.jsx(Sm,{className:_?`active`:``,onClick:()=>Q({showConfig:!0}),"aria-label":`Show configuration panel`,"data-testid":`mobile-config-button`,children:`Config`}),A.jsx(Sm,{className:_?``:`active`,onClick:()=>Q({showConfig:!1}),"aria-label":`Show outputs panel`,"data-testid":`mobile-outputs-button`,children:`Outputs`}),A.jsx(n0,{}),_&&A.jsxs(A.Fragment,{children:[A.jsx(i0,{onClick:ne,"aria-label":`Generate configuration`,"data-testid":`mobile-generate-button`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`refresh`})}),A.jsx(r0,{onClick:te,disabled:!x,"aria-label":`Share configuration`,"data-testid":`mobile-share-button`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`share`})}),A.jsx(Sm,{onClick:ee,"aria-label":`Download configuration`,"data-testid":`mobile-download-button`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`download`})})]}),!_&&A.jsxs(A.Fragment,{children:[A.jsx(r0,{onClick:k,disabled:m,"aria-label":`Download archive of all generated files`,"data-testid":`mobile-download-outputs-button`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`archive`})}),A.jsx(Sm,{onClick:()=>Q({showDownloads:!v}),"aria-label":v?`Hide downloads panel`:`Show downloads panel`,"data-testid":`mobile-downloads-toggle-button`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:v?`expand_content`:`collapse_content`})})]})]}),A.jsx(v0,{children:g?A.jsxs(A.Fragment,{children:[A.jsx(lm,{initialWidth:Math.max(350,window.innerWidth*.15),minWidth:150,maxWidth:`70%`,side:`left`,"data-testid":`settings-panel`,style:{display:c&&u?`none`:void 0},children:A.jsxs(f0,{children:[A.jsx(y0,{pwaState:e}),A.jsx(cm,{setInjectionToEdit:s,deleteInjection:D,injectionToEdit:o,onInjectionSelect:()=>l(!0),"data-testid":`injections-container`})]})}),A.jsx(g0,{$fullWidth:c&&u,children:A.jsxs(a0,{children:[u&&A.jsxs(m0,{children:[A.jsxs(tm,{as:`h4`,style:{marginTop:0},children:[o.type?o.type.charAt(0).toUpperCase()+o.type.slice(1):`Footprint`,` `,`name`]}),A.jsx(h0,{onClick:()=>{l(!1),s({key:-1,type:``,name:``,content:``})},"aria-label":`Close editor`,"data-testid":`mobile-editor-close`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})})]}),!u&&A.jsxs(tm,{as:`h4`,children:[o.type?o.type.charAt(0).toUpperCase()+o.type.slice(1):`Footprint`,` `,`name`]}),A.jsx(xm,{value:o.name,onChange:T,disabled:o.key===-1,"aria-label":`${o.type?o.type.charAt(0).toUpperCase()+o.type.slice(1):`Footprint`} name`,"data-testid":`footprint-name-input`}),A.jsxs(tm,{as:`h4`,children:[o.type?o.type.charAt(0).toUpperCase()+o.type.slice(1):`Footprint`,` `,`code`]}),A.jsx(re,{injection:o,setInjection:s,options:{readOnly:o.key===-1}})]})})]}):A.jsxs(A.Fragment,{children:[_&&A.jsx(lm,{initialWidth:Math.max(200,window.innerWidth*.33),minWidth:250,maxWidth:`60%`,side:`left`,"data-testid":`config-panel`,children:A.jsxs(a0,{children:[A.jsx(u0,{"data-testid":`config-editor`}),A.jsxs(o0,{children:[A.jsx(gf,{onClick:ne,"aria-label":`Generate configuration`,"data-testid":`generate-button`,children:A.jsxs(`span`,{style:{display:`flex`,alignItems:`center`,width:`100%`,justifyContent:`center`},children:[A.jsx(`span`,{children:`Generate`}),A.jsx(e0,{children:A.jsx(A.Fragment,{children:A.jsxs(`span`,{children:[bm()?`⌘`:`Ctrl`,`\xA0⏎`]})})})]})}),A.jsx(Sm,{onClick:ee,"aria-label":`Download configuration`,"data-testid":`download-config-button`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`download`})})]})]})}),A.jsx(g0,{$fullWidth:!_,children:v?A.jsxs(A.Fragment,{children:[A.jsx(_0,{children:A.jsx(c0,{"data-testid":`${S.key}-file-preview`,previewExtension:S.extension,previewKey:`${S.key}-${p}`,previewContent:S.content})}),A.jsx(lm,{initialWidth:Math.max(150,window.innerWidth*.15),minWidth:105,maxWidth:`30%`,side:`right`,"data-testid":`downloads-panel`,children:A.jsx(l0,{children:A.jsx(af,{setPreview:a,previewKey:S.key,"data-testid":`downloads-container`})})})]}):A.jsx(_0,{children:A.jsx(c0,{"data-testid":`${S.key}-file-preview`,previewExtension:S.extension,previewKey:`${S.key}-${p}`,previewContent:S.content})})})]})})]})]})},x0=e=>`meta:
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
`}]}],w0=e=>{let t=D.load(e.value),n=t?.meta?.engine??t?.[`meta.engine`];return n===null?void 0:n},T0=(e,t=fo())=>{let n=w0(e);return n===void 0||typeof n==`string`&&mo(t,n)},E0=(e=fo())=>C0.map(t=>({...t,options:t.options.filter(t=>T0(t,e))})).filter(e=>e.options.length>0),ev=(e,t)=>{let n=`${t}/`,r=e;return r.startsWith(n)&&(r=r.substring(n.length)),r=r.replace(/\.(js|svg)$/,``)},tv=e=>{let t=e.file(`config.yaml`)||e.file(`config.yml`);if(!(t||=e.file(/^config\.(yaml|yml)$/i)[0]??null))throw Error(`The archive is missing a config.yaml file in the root directory.`);return t},nv=(e,t)=>{if(t&&e>52428800)throw Error(`File exceeds the maximum size limit of 50MB for archives (current size: ${(e/1048576).toFixed(1)}MB).`);if(!t&&e>0xa00000)throw Error(`File exceeds the maximum size limit of 10MB for text files (current size: ${(e/1048576).toFixed(1)}MB).`)},rv=(e,t,n)=>{let r=[];return e.forEach(e=>r.push([`footprint`,e.name,e.content])),t.forEach(e=>r.push([`outline`,e.name,e.content])),n.forEach(e=>r.push([`template`,e.name,e.content])),r},iv=async e=>{let t;try{t=await hg.default.loadAsync(e)}catch{throw Error(`The file appears to be corrupted. Please verify the file and try again.`)}let n=await tv(t).async(`string`),r=[],i=[];return t.forEach((e,t)=>{if(t.dir)return;let n=e.startsWith(`outlines/`)&&/\.(js|svg)$/.test(e);if(n||e.endsWith(`.js`)){if(e.startsWith(`footprints/`)){let n=t.async(`string`).then(t=>{let n=ev(e,`footprints`);r.push({type:`footprint`,name:n,content:t})});i.push(n)}else if(n&&H(`outlines`)){let n=t.async(`string`).then(t=>{let n=ev(e,`outlines`);r.push({type:`outline`,name:n,content:t})});i.push(n)}else if(e.startsWith(`templates/`)&&H(`templates`)){let n=t.async(`string`).then(t=>{let n=ev(e,`templates`);r.push({type:`template`,name:n,content:t})});i.push(n)}}}),await Promise.all(i),{config:n,injections:r}},$=class extends Error{constructor(e){super(e),this.name=`RateLimitError`}},av=/^[A-Z][a-z]{2}, \d{2} [A-Z][a-z]{2} \d{4} \d{2}:\d{2}:\d{2} GMT$/,ov=e=>{let t=e?.trim()??``,n;if(/^\d+$/.test(t))n=Number(t);else if(av.test(t))n=Math.ceil((Date.parse(t)-Date.now())/1e3);else return null;return n>0?n:null},sv=e=>{let[t,n]=e<60?[e,`second`]:e<3600?[Math.ceil(e/60),`minute`]:[Math.ceil(e/3600),`hour`];return`${t} ${n}${t===1?``:`s`}`},cv=(e,t)=>{let n=ov(t.headers.get(`Retry-After`));return`Too many requests to ${e}. Please wait${n===null?``:` ${sv(n)}`} and try again.`},lv=class extends Error{constructor(e){super(e),this.name=`NotFoundError`}},uv=/^https?:\/\//i,dv=/^[a-zA-Z0-9-]+\/[a-zA-Z0-9_.-]+$/,fv=e=>{let t=e.trim();return dv.test(t)?new URL(`https://github.com/${t}`):new URL(uv.test(t)?t:`https://${t}`)},pv=class{providersByHostname=new Map;otherHostsProvider=null;register(e,t=[]){t.length===0&&(this.otherHostsProvider=e);for(let n of t)this.providersByHostname.set(n,e)}resolveHostname(e){return this.providersByHostname.get(e)??null}resolve(e){let t;try{t=fv(e).hostname}catch{return null}return this.resolveHostname(t)??(uv.test(e.trim())?this.otherHostsProvider:null)}},mv=class{async fetchFootprintsFromDirectory(e,t,n,r,i,a,o){let s=[],c=async l=>{try{let u=await this.listDirectory(e,t,l,r,a);for(let d of u){let u=d.path.startsWith(l)?d.path:l?`${l}/${d.path}`:d.path;if(d.type===`file`){if(i.some(e=>d.name.endsWith(e)))try{let i=await this.fetchFileContent(e,t,u,r,a),o=n?u.slice(n.length+1).replace(/\.[^/.]+$/,``):u.replace(/\.[^/.]+$/,``);M.debug(`[GitHub] Loaded footprint: ${o}`),s.push({name:o,content:i})}catch(e){if(e instanceof $)throw e;let t=e;M.warn(`Failed to fetch file content: ${u}`,t.stack||t)}}else d.type===`dir`?await c(u):d.type===`submodule`&&o?.set(u,d.commit)}}catch(e){if(e instanceof $||l===n)throw e}};return await c(n),s}},hv=e=>{let t=[],n=e.split(`
`),r={};for(let e of n){let n=e.trim();if(n.startsWith(`[submodule`))r.path&&r.url&&t.push({path:r.path,url:r.url}),r={};else{let e=n.indexOf(`=`);if(e!==-1){let t=n.substring(0,e).trim(),i=n.substring(e+1).trim();t===`path`?r.path=i:t===`url`&&(r.url=i)}}}return r.path&&r.url&&t.push({path:r.path,url:r.url}),t},gv=()=>({footprints:[],outlines:[],templates:[],pinnedCommits:new Map}),_v=async(e,t,n,r,i,a,o)=>{let{provider:s,owner:c,repo:l,host:u}=e,{footprints:d,outlines:f,templates:p,pinnedCommits:m}=n;try{let n=hv(await s.fetchFileContent(c,l,`.gitmodules`,r,u));for(let r of n)if(r.path.includes(i)||r.path.includes(a)&&H(`outlines`)||r.path.includes(o)&&H(`templates`)){let n=r.path.includes(a),s=r.path.includes(o),c=n?a:s?o:i,l=n?f:s?p:d,u=r.path.substring(r.path.indexOf(c)+c.length+1),h=t(e,r.url);if(!h){M.warn(`Skipped submodule ${r.path}: the app cannot read its URL`);continue}let g=e=>h.provider.fetchFootprintsFromDirectory(h.owner,h.repo,``,e,n?[`.js`,`.svg`]:[`.js`],h.host),_=m.get(r.path),v=[],y=`the listing of its folder gives no pinned commit`;if(_)try{v=await g(_),y=`no file loaded at its pinned commit ${_}`}catch(e){if(e instanceof $)throw e;y=e instanceof lv?`its repository has no commit ${_}`:`the read at its pinned commit ${_} failed with ${e}`}let b=``;if(v.length)b=`at its pinned commit ${_}`;else for(let e of[`main`,`master`])try{v=await g(e),b=`from its branch ${e}, because ${y}`;break}catch(t){if(t instanceof $)throw t;if(!(t instanceof lv)||e===`master`){M.warn(`Failed to fetch submodule footprints of ${r.path}`);break}}b&&M.info(`[GitHub] Read submodule ${r.path} ${b}`);let x=v.map(e=>({name:u?`${u}/${e.name}`:e.name,content:e.content}));l.push(...x)}}catch(e){if(e instanceof $)throw e}},vv=40,yv=3,bv=new pv,xv=e=>/^[A-Za-z0-9_.-]+$/.test(e)&&e!==`.`&&e!==`..`,Sv=e=>{let[t,n]=e;if(e.length!==2||!t||!n)return null;let r=n.replace(/\.git$/,``);return!xv(t)||!xv(r)?null:{owner:t,repo:r}},Cv=/^ssh:\/\/[\w.-]+@([^/:]+)(?::\d+)?\/(.*)$/,wv=/^[\w.-]+@([^/:]+):(.*)$/,Tv=(e,t)=>{let n=(t.startsWith(`ssh://`)?Cv:wv).exec(t);if(!n)return null;let[,r,i]=n;if(!r||!i)return null;let a=Sv(i.replace(/\/$/,``).split(`/`));if(!a)return null;let o=r.toLowerCase(),s=bv.resolveHostname(o);return s instanceof ey?{provider:s,host:void 0,...a}:e.host&&new URL(e.host).hostname===o?{...e,...a}:null},Ev=(e,t)=>{if(t.startsWith(`ssh://`)||!t.includes(`://`)&&/^[^/]*:/.test(t))return Tv(e,t);if(!t.startsWith(`./`)&&!t.startsWith(`../`)){let e=bv.resolve(t);if(!(e instanceof ey))return null;try{let{owner:n,repo:r,host:i}=e.parseUrl(t);return{provider:e,owner:n,repo:r,host:i}}catch{return null}}let n=[e.owner,e.repo],r=t.endsWith(`/`)?t.slice(0,-1):t;for(;r.startsWith(`./`)||r.startsWith(`../`);)if(r.startsWith(`./`))r=r.slice(2);else{if(n.pop()===void 0)return null;r=r.slice(3)}n.push(...r.split(`/`));let i=Sv(n);return i&&{...e,...i}},ey=class extends mv{async fetchConfig(e){let t=this.parseUrl(e),{owner:n,repo:r,branch:i,filePath:a,isRepoRoot:o}=t,s=t.host;if(M.info(`[GitHub] Starting fetch of ${n}/${r}`),!o){if(!a)throw Error(`Invalid URL. File path not specified.`);let e=await this.fetchFileContent(n,r,a,i,s);nv(e.length,!1);let t=a.split(`/`).pop()||``;if(t!==`config.yaml`&&t!==`config.yml`)return{config:e,footprints:[],outlines:[],templates:[],configPath:t};let o=gv(),{footprints:c,outlines:l,templates:u,pinnedCommits:d}=o,f=a.substring(0,a.lastIndexOf(`/`)),p=f?`${f}/footprints`:`footprints`,m=f?`${f}/outlines`:`outlines`,h=f?`${f}/templates`:`templates`;try{let e=await this.fetchFootprintsFromDirectory(n,r,p,i,[`.js`],s,d);c.push(...e)}catch(e){if(e instanceof $)throw e}if(H(`outlines`))try{let e=await this.fetchFootprintsFromDirectory(n,r,m,i,[`.js`,`.svg`],s,d);l.push(...e)}catch(e){if(e instanceof $)throw e}if(H(`templates`))try{let e=await this.fetchFootprintsFromDirectory(n,r,h,i,[`.js`],s,d);u.push(...e)}catch(e){if(e instanceof $)throw e}return await _v({provider:this,owner:n,repo:r,host:s},Ev,o,i,p,m,h),{config:e,footprints:c,outlines:l,templates:u,configPath:t}}let c=async e=>{let t=gv(),{footprints:i,outlines:a,templates:o,pinnedCommits:c}=t,l=``,u=``,d=!0;try{l=await this.fetchFileContent(n,r,`config.yaml`,e,s),u=``}catch(t){if(t instanceof $)throw t;try{l=await this.fetchFileContent(n,r,`config.yml`,e,s),u=``}catch(t){if(t instanceof $)throw t;try{l=await this.fetchFileContent(n,r,`ergogen/config.yaml`,e,s),u=`ergogen`}catch(t){if(t instanceof $)throw t;try{l=await this.fetchFileContent(n,r,`ergogen/config.yml`,e,s),u=`ergogen`}catch(t){if(t instanceof $)throw t;let{configYamls:i,anyYamls:a}=await this.bfsForYamlFiles(n,r,e,s),o=i[0]??a[0];if(o===void 0)throw Error(`No YAML configuration files found in repository`);l=await this.fetchFileContent(n,r,o,e,s),u=o.includes(`/`)?o.substring(0,o.lastIndexOf(`/`)):``,d=i.length>0}}}}if(nv(l.length,!1),!d)return{config:l,footprints:[],outlines:[],templates:[],configPath:u};let f=u?`${u}/footprints`:`footprints`,p=u?`${u}/outlines`:`outlines`,m=u?`${u}/templates`:`templates`;try{let t=await this.fetchFootprintsFromDirectory(n,r,f,e,[`.js`],s,c);i.push(...t)}catch(e){if(e instanceof $)throw e}if(H(`outlines`))try{let t=await this.fetchFootprintsFromDirectory(n,r,p,e,[`.js`,`.svg`],s,c);a.push(...t)}catch(e){if(e instanceof $)throw e}if(H(`templates`))try{let t=await this.fetchFootprintsFromDirectory(n,r,m,e,[`.js`],s,c);o.push(...t)}catch(e){if(e instanceof $)throw e}return await _v({provider:this,owner:n,repo:r,host:s},Ev,t,e,f,p,m),{config:l,footprints:i,outlines:a,templates:o,configPath:u}};if(i!==`main`)return await c(i);try{return await c(`main`)}catch(e){if(e instanceof $)throw e;return await c(`master`)}}async bfsForYamlFiles(e,t,n,r){let i=[],a=[],o=[{path:``,depth:0}],s=new Set,c=0;for(;o.length>0&&c<vv;){let{path:l,depth:u}=o.shift();if(!s.has(l)){s.add(l);try{c++;let s=await this.listDirectory(e,t,l,n,r);for(let e of s)if(e.type===`file`){let t=e.name.toLowerCase();(t.endsWith(`.yaml`)||t.endsWith(`.yml`))&&!t.startsWith(`.`)&&t.replace(/\.(yaml|yml)$/,``)!==`metadata`&&t.replace(/\.(yaml|yml)$/,``)!==`virtual_env`&&(e.name===`config.yaml`||e.name===`config.yml`?i.push(e.path):a.push(e.path))}else e.type===`dir`&&u<yv&&(e.name.startsWith(`.`)||o.push({path:e.path,depth:u+1}));if(i.length>0)break;let d=o[0];if(a.length>0&&(!d||d.depth>u))break}catch(e){if(e instanceof $)throw e}}}return{configYamls:i,anyYamls:a}}},ty=(e,t)=>{if(!e)return{isLimitExceeded:!1,error:null};if(t.includes(`raw.githubusercontent.com`))return e.status===429?(M.warn(`[GitHub] Raw content rate limit exceeded (429). Please wait 30 minutes and try again.`),{isLimitExceeded:!0,error:`You've reached your hourly request allowance for loading content from GitHub. Please wait 30 minutes and try again.`}):{isLimitExceeded:!1,error:null};let n=e.headers?.get(`X-RateLimit-Limit`)||`unknown`,r=e.headers?.get(`X-RateLimit-Remaining`)||`unknown`,i=e.headers?.get(`X-RateLimit-Used`)||`unknown`,a=e.headers?.get(`X-RateLimit-Reset`)||`unknown`;if(M.debug(`[GitHub Rate Limit] Limit: ${n}, Remaining: ${r}, Used: ${i}, Reset: ${a}`),e.status===429)return{isLimitExceeded:!0,error:cv(`api.github.com`,e)};if(e.status===403&&r===`0`)return M.warn(`[GitHub] Rate limit exceeded. Please wait and try again in about an hour.`),{isLimitExceeded:!0,error:`Cannot load from GitHub right now. You've used your hourly request allowance. Please wait about an hour and try again.`};if(r!==`unknown`&&n!==`unknown`){let e=parseInt(n),t=parseInt(r),i=(e-t)/e*100;if(i>=80&&t>0)return M.warn(`[GitHub] Approaching rate limit: ${i.toFixed(1)}% used`),{isLimitExceeded:!1,error:`Loading from GitHub may become unavailable soon. You've used most of your hourly request allowance. This will reset within an hour.`}}return{isLimitExceeded:!1,error:null}},ny=class extends ey{rateLimitWarning=null;parseUrl(e){let t=`main`,n,r=fv(e).pathname.split(`/`).filter(Boolean),[i,a]=r;if(!i||!a)throw Error(`Invalid GitHub URL. Must contain owner and repository.`);let o=a,s=r.length===2||r.length===4&&r[2]===`tree`;return s?r.length===4&&(t=r[3]??t):r[2]===`blob`||r[2]===`tree`?(t=r[3]??t,n=r.slice(4).join(`/`)):n=r.slice(2).join(`/`),o.endsWith(`.git`)&&(o=o.slice(0,-4)),{owner:i,repo:o,branch:t,filePath:n,isRepoRoot:s}}async fetchFileContent(e,t,n,r){let i=`https://raw.githubusercontent.com/${e}/${t}/${r}/${n}`,a=await fetch(i);if(this.checkRateLimits(a,i),!a.ok)throw Error(`Failed to fetch file content from GitHub: ${a.status}`);return await a.text()}async listDirectory(e,t,n,r){let i=`https://api.github.com/repos/${e}/${t}/contents/${n}?ref=${r}`,a=await fetch(i);if(this.checkRateLimits(a,i),!a.ok){let e=`Failed to list directory from GitHub: ${a.status}`;throw a.status===404?new lv(e):Error(e)}let o=await a.json(),s=[];if(Array.isArray(o))s=o;else if(o&&typeof o==`object`&&`tree`in o&&Array.isArray(o.tree))s=o.tree;else throw Error(`Target path is not a directory`);return s.map(e=>{let t=e.name||e.path.split(`/`).pop()||``;return e.type===`file`&&e.download_url===null?{name:t,path:e.path,type:`submodule`,commit:e.sha}:{name:t,path:e.path,type:e.type===`tree`?`dir`:e.type===`blob`?`file`:e.type}})}checkRateLimits(e,t){let n=ty(e,t);if(n.error&&!this.rateLimitWarning&&(this.rateLimitWarning=n.error),n.isLimitExceeded)throw new $(n.error||`Rate limit exceeded`)}async fetchConfig(e){this.rateLimitWarning=null;let t=await super.fetchConfig(e);return this.rateLimitWarning&&(t.rateLimitWarning=this.rateLimitWarning),t}};bv.register(new ny,[`github.com`,`www.github.com`]);var ry=async e=>{let t=bv.resolve(e);if(!t)throw Error(`Unsupported repository provider URL`);return t.fetchConfig(e)};function iy(e){return e.get(`github`)||e.get(`codeberg`)||e.get(`forgejo`)||e.get(`gitea`)||null}var ay=`Forgejo/Gitea requires a URL including the host (e.g., host/owner/repo)`;function oy(e,t){let n=t.trim();if(n.includes(`://`)||n.includes(`github.com`)||n.includes(`codeberg.org`))return{url:n};switch(e){case`github`:return{url:`https://github.com/${n}`};case`codeberg`:return{url:`https://codeberg.org/${n}`};case`forgejo`:{let e=n.split(`/`);return e.length>=2&&e[0]?.includes(`.`)?{url:`https://${n}`}:{error:ay}}}}var sy=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=e=>{e.target?.result&&typeof e.target.result==`string`?t(e.target.result):n(Error(`Failed to read file as text`))},r.onerror=()=>n(Error(`Failed to read file`)),r.readAsText(e)}),cy=async e=>{let t=e.name.toLowerCase().split(`.`).pop(),n=t===`zip`||t===`ekb`;if(nv(e.size,n),t===`yaml`||t===`yml`||t===`json`)return{config:await sy(e),footprints:[],outlines:[],templates:[]};if(n){let t=await iv(await e.arrayBuffer()),n=t.injections.filter(e=>e.type===`footprint`).map(e=>({name:e.name,content:e.content})),r=t.injections.filter(e=>e.type===`outline`).map(e=>({name:e.name,content:e.content})),i=t.injections.filter(e=>e.type===`template`).map(e=>({name:e.name,content:e.content}));return{config:t.config,footprints:n,outlines:r,templates:i}}throw Error(`Unsupported file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb`)},ly=n.div`
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top: 3px solid ${j.colors.accent};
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
  background-color: ${j.colors.background};
  color: ${j.colors.white};
  flex-grow: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  position: relative;
  transition: border-color 0.2s ease;

  ${e=>e.$isDragging&&`
    border: 3px dashed ${j.colors.accent};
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
  background-color: ${j.colors.backgroundLight};
  border: 3px dashed ${j.colors.accent};
  border-radius: 8px;
  padding: 2rem;
  font-size: ${j.fontSizes.h3};
  color: ${j.colors.text};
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
  font-size: ${j.fontSizes.h1};
  text-align: center;
  margin-bottom: 1rem;
`,hy=n.p`
  font-size: ${j.fontSizes.lg};
  text-align: center;
  margin-bottom: 3rem;
  color: ${j.colors.textDark};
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
  background-color: ${j.colors.backgroundLight};
  padding: 2rem;
  border-radius: 8px;
  border: 1px solid ${j.colors.border};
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
    color: ${j.colors.textDarker};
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
  background-color: ${j.colors.backgroundLighter};
  border: 1px solid ${j.colors.border};
  border-radius: 6px;
  box-sizing: border-box;
  transition: border-color 0.15s ease-in-out;

  &:focus-within {
    border-color: ${j.colors.accent};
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
  color: ${j.colors.white};

  transition: background-color 0.15s ease-in-out;
  border-top-left-radius: 5px;
  border-bottom-left-radius: 5px;

  &:hover {
    background-color: ${j.colors.buttonHover};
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
    color: ${j.colors.textDarker};
    display: block;
    margin-right: -0.15rem;
  }
`,Sy=n.div`
  width: 1px;
  background-color: ${j.colors.border};
  margin: 0.75rem 0;
  flex-shrink: 0;
`,Cy=n.input`
  flex: 1;
  min-width: 0;
  background: transparent;
  border: none;
  padding: 1rem 1rem 1rem 0.5rem;
  color: ${j.colors.text};
  font-family: ${j.fonts.body};
  font-size: ${j.fontSizes.base};
  outline: none;

  &::selection {
    background-color: ${j.colors.accent};
    color: ${j.colors.white};
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
`,wy=n.div`
  position: absolute;
  top: 105%;
  left: 0;
  background-color: ${j.colors.backgroundLight};
  border: 1px solid ${j.colors.border};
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
  font-size: ${j.fontSizes.bodySmall||`13px`};
  color: ${({$active:e})=>e?j.colors.white:j.colors.textDark};
  background-color: ${({$active:e})=>e?j.colors.accent:`transparent`};
  cursor: pointer;

  &:hover,
  &:focus-visible {
    background-color: ${({$active:e})=>e?j.colors.accent:j.colors.backgroundLighter};
    color: ${j.colors.white};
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
  background-color: ${j.colors.backgroundLight};
  border-radius: 8px;
  border: 1px solid ${j.colors.border};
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
  background-color: ${j.colors.backgroundLighter};
`,i2=n.div`
  padding: 1rem;
  font-weight: ${j.fontWeights.semiBold};
  text-align: center;
`,a2=n.div`
  width: 100%;
  height: 150px;
  padding: 8px;
  box-sizing: border-box;
  background-color: ${j.colors.backgroundLighter};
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
  background-color: ${j.colors.backgroundLighter};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${j.colors.textDarker};

  .material-symbols-outlined {
    font-size: 4rem;
  }
`,s2=({latestConfigs:e,onSelectSavedConfig:t,examples:n,onSelectExample:r})=>A.jsxs(A.Fragment,{children:[e.length>0&&A.jsxs(A.Fragment,{children:[A.jsx(`h2`,{style:{textAlign:`center`,marginBottom:`2rem`,fontSize:j.fontSizes.h2},children:`Pick up where you left`}),A.jsx(t2,{style:{marginBottom:`3rem`},children:e.map(e=>A.jsxs(n2,{onClick:()=>{t(e.id)},"aria-label":`Load ${e.name} configuration`,"data-testid":`saved-config-${e.name.toLowerCase().replace(/\s+/g,`-`)}`,children:[e.previewSvg?A.jsx(a2,{dangerouslySetInnerHTML:{__html:e.previewSvg}}):A.jsx(o2,{children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`keyboard_off`})}),A.jsx(i2,{children:e.name})]},e.id))})]}),n.length>0&&A.jsxs(A.Fragment,{children:[A.jsx(`h2`,{style:{textAlign:`center`,marginBottom:`2rem`,fontSize:j.fontSizes.h2},children:`Or start from an example`}),A.jsx(t2,{children:n.map(e=>A.jsxs(n2,{onClick:()=>{r(e.value)},"aria-label":`Load ${e.label} example`,"data-testid":`example-${e.label.toLowerCase().replace(/\s+/g,`-`)}`,children:[A.jsx(r2,{src:s1(`images/previews/${e.label.toLowerCase().replace(/[\s()]/g,`_`)}.svg`),alt:`${e.label} preview`}),A.jsx(i2,{children:e.label})]},e.label))})]})]}),c2=()=>A.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`16`,height:`16`,fill:`currentColor`,className:`bi bi-github`,viewBox:`0 0 98 96`,children:A.jsx(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z`,fill:`currentColor`})}),l2=[{value:`github`,name:`GitHub`,Icon:c2},{value:`codeberg`,name:`Codeberg`,Icon:()=>A.jsxs(`svg`,{width:`16`,height:`16`,viewBox:`0 0 4.2333332 4.2333335`,version:`1.1`,fill:`currentColor`,children:[A.jsxs(`defs`,{children:[A.jsxs(`linearGradient`,{id:`linearGradient6924-6`,children:[A.jsx(`stop`,{style:{stopColor:`#ffffff`,stopOpacity:0},offset:`0`}),A.jsx(`stop`,{offset:`0.49517274`,style:{stopColor:`#ffffff`,stopOpacity:.3}}),A.jsx(`stop`,{style:{stopColor:`#ffffff`,stopOpacity:.3},offset:`1`})]}),A.jsx(`linearGradient`,{id:`linearGradient6918-3`,x1:`42519.285`,y1:`-7078.7891`,x2:`42575.336`,y2:`-6966.9307`,gradientUnits:`userSpaceOnUse`,href:`#linearGradient6924-6`})]}),A.jsxs(`g`,{transform:`matrix(0.06551432,0,0,0.06551432,-2.232417,-1.431776)`,children:[A.jsx(`path`,{id:`path6733-5`,style:{fontVariationSettings:`normal`,opacity:1,vectorEffect:`none`,fill:`url(#linearGradient6918-3)`,fillOpacity:1,stroke:`none`,strokeWidth:3.67846,strokeLinecap:`butt`,strokeLinejoin:`miter`,strokeMiterlimit:2,strokeDashoffset:0,strokeOpacity:1,paintOrder:`stroke markers fill`,stopColor:`#000000`,stopOpacity:1},d:`m 42519.285,-7078.7891 a 0.76086879,0.56791688 0 0 0 -0.738,0.6739 l 33.586,125.8886 a 87.182358,87.182358 0 0 0 39.381,-33.7636 l -71.565,-92.5196 a 0.76086879,0.56791688 0 0 0 -0.664,-0.2793 z`,transform:`matrix(0.37058478,0,0,0.37058478,-15690.065,2662.0533)`}),A.jsx(`path`,{id:`path360787`,style:{opacity:1,fill:`#ffffff`,fillOpacity:1,strokeWidth:17.0055,paintOrder:`markers fill stroke`,stopColor:`#000000`},d:`m 11249.461,-1883.6961 c -12.74,0 -23.067,10.3275 -23.067,23.0671 0,4.3335 1.22,8.5795 3.522,12.2514 l 19.232,-24.8636 c 0.138,-0.1796 0.486,-0.1796 0.624,0 l 19.233,24.8646 c 2.302,-3.6721 3.523,-7.9185 3.523,-12.2524 0,-12.7396 -10.327,-23.0671 -23.067,-23.0671 z`,transform:`matrix(1.4006354,0,0,1.4006354,-15690.065,2662.0533)`})]})]})},{value:`forgejo`,name:`Forgejo`,Icon:()=>A.jsx(`svg`,{width:`16`,height:`16`,viewBox:`0 0 212 212`,fill:`none`,stroke:`currentColor`,children:A.jsxs(`g`,{transform:`translate(6,6)`,children:[A.jsx(`path`,{d:`M58 168 v-98 a50 50 0 0 1 50-50 h20`,strokeWidth:`25`}),A.jsx(`path`,{d:`M58 168 v-30 a50 50 0 0 1 50-50 h20`,strokeWidth:`25`}),A.jsx(`circle`,{cx:`142`,cy:`20`,r:`18`,strokeWidth:`15`}),A.jsx(`circle`,{cx:`142`,cy:`88`,r:`18`,strokeWidth:`15`}),A.jsx(`circle`,{cx:`58`,cy:`180`,r:`18`,strokeWidth:`15`})]})})}],u2=e=>e?.focus(),d2=({provider:e,onProviderChange:t,repoInput:n,onRepoInputChange:r,dropdownRef:i,isDropdownOpen:a,onDropdownOpenChange:o,isLoading:s,isRepoLoading:c,onLoad:l})=>{let u=O.useRef(null),{name:d,Icon:f}=l2.find(({value:t})=>t===e),p=()=>{u.current?.focus(),o(!1)},m=e=>{t(e),p()},h=e=>{(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(e.preventDefault(),o(!0))},g=(e,t)=>{if(e.key===`Tab`){p();return}let{previousElementSibling:n,nextElementSibling:r}=e.currentTarget;switch(e.key){case`ArrowDown`:r?.focus();break;case`ArrowUp`:n?.focus();break;case`Enter`:case` `:m(t);break;case`Escape`:p();break;default:return}e.preventDefault()},_=e=>{r(e),e.includes(`github.com/`)?t(`github`):e.includes(`codeberg.org/`)?t(`codeberg`):(e.startsWith(`http://`)||e.startsWith(`https://`)||e.includes(`/`)&&!e.includes(`github.com/`)&&!e.includes(`codeberg.org/`)&&e.split(`/`)[0]?.includes(`.`))&&t(`forgejo`)};return A.jsxs(_y,{children:[A.jsx(`h2`,{children:`From Repo`}),A.jsx(`p`,{children:`Link to a YAML config file on a Git provider (e.g. GitHub, Codeberg, Forgejo), or simply a repository name like "user/repo".`}),A.jsx(vy,{children:A.jsxs(yy,{children:[A.jsxs(by,{ref:i,children:[A.jsxs(xy,{ref:u,type:`button`,onClick:()=>o(!a),onKeyDown:h,disabled:s,"aria-label":`Repository provider source: ${d}`,"aria-haspopup":`listbox`,"aria-expanded":a,children:[A.jsx(f,{}),A.jsx(`span`,{className:`material-symbols-outlined`,children:`arrow_drop_down`})]}),a&&A.jsx(wy,{role:`listbox`,"aria-label":`Repository provider source`,children:l2.map(({value:t,name:n,Icon:r})=>A.jsxs(Ty,{ref:t===e?u2:void 0,role:`option`,"aria-selected":t===e,tabIndex:-1,$active:t===e,onClick:()=>m(t),onKeyDown:e=>g(e,t),children:[A.jsx(r,{}),n]},t))})]}),A.jsx(Sy,{}),A.jsx(Cy,{placeholder:e===`forgejo`?`host/user/repo`:`user/repo`,value:n,onChange:e=>_(e.target.value),onKeyDown:e=>{e.key===`Enter`&&!s&&n.trim()!==``&&(e.preventDefault(),l())},disabled:s,"aria-label":`Repository URL or path`,"data-testid":`repo-input`}),A.jsx(Ey,{onClick:l,disabled:s||!n,"aria-label":`Load configuration from repository`,"data-testid":`repo-load-button`,children:c?A.jsx(ly,{}):A.jsx(`span`,{className:`material-symbols-outlined`,style:{display:`block`},children:`cloud_download`})})]})})]})},f2=()=>{let e=fo(),t=O.useMemo(()=>E0(e).flatMap(e=>e.options).filter(e=>e.label!==`Empty YAML configuration`),[e]),n=T0(S0,e)?S0.value:x0(e),r=u(),i=z(e=>e.configs),a=z(e=>e.configInput),[o,s]=O.useState(``),[c,l]=O.useState(`github`),[d,f]=O.useState(!1),[p,m]=O.useState(!1),h=d||p,[g,_]=O.useState(!1),v=O.useRef(null),[y,b]=O.useState(!1),x=O.useRef(!0),S=O.useRef(0),C=O.useRef(!1);O.useEffect(()=>{x.current=!0;let e=e=>{v.current&&!v.current.contains(e.target)&&b(!1)};return document.addEventListener(`mousedown`,e),()=>{x.current=!1,C.current&&(C.current=!1,K(!1)),document.removeEventListener(`mousedown`,e)}},[]);let[w,T]=O.useState(!1),{currentConflict:E,processInjectionsWithConflictResolution:D,handleConflictResolution:ee,handleConflictCancel:te,clearConflicts:k}=ep({setInjectionInput:xf,setConfigInput:lp,generateNow:async(e,t,n)=>{C.current=!1,e||K(!1),await G(e,t,n)},getCurrentInjections:()=>X()??[],onConflictPause:()=>{C.current=!1,K(!1)},onComplete:async()=>{_(!0)},setError:I});O.useEffect(()=>{let e=new URLSearchParams(window.location.search),t=e.has(`github`)||e.has(`codeberg`)||e.has(`forgejo`)||e.has(`gitea`);!E&&(g||t)&&a&&(r(`/`),_(!1))},[g,E,a,r]),O.useEffect(()=>{pa()},[]);let ne=async e=>{S.current+=1,k(),m(!1),f(!1),C.current&&(C.current=!1,K(!1));let r=e===n,i=`unknown`;if(r)i=`empty_configuration`;else{let n=t.find(t=>t.value===e);n&&(i=n.label.toLowerCase().replace(/\s+/g,`_`))}N(`example_loaded`,{example_name:i,is_empty:r}),lp(e),await G(e,X(),{pointsonly:!1}),_(!0)},re=async e=>{let t=i.find(t=>t.id===e);t&&(S.current+=1,k(),m(!1),f(!1),C.current&&(C.current=!1,K(!1)),cp(e),N(`saved_config_loaded`,{stored_configs_count:i.length}),await G(t.config,X(),{pointsonly:!1}),_(!0))},ie=[...i].sort((e,t)=>new Date(t.updatedAt).getTime()-new Date(e.updatedAt).getTime()).slice(0,4),j=async(e,t,n,r,i=null,a)=>{let o=rv(e,t,n);await D(o,r,i,a)},ae=async(e,t)=>{await ee(e,t)},oe=()=>{C.current=!1,te(),f(!1),m(!1),K(!1)},se=()=>{if(!o)return;let e=++S.current;k(),f(!1),m(!0),K(!0),_r(`error`),N(`repo_loaded`,{provider:c});let t=oy(c,o);`error`in t?(C.current=!1,I(t.error),P(t.error,!1,`repository_load`,`REPOSITORY_LOAD_FAILED`),m(!1),K(!1)):(C.current=!0,ry(t.url).then(async t=>{if(x.current&&e===S.current){t.rateLimitWarning&&I(t.rateLimitWarning);try{await j(t.footprints,t.outlines,t.templates||[],t.config)}catch(e){throw Error(`Failed to process footprints: ${e instanceof Error?e.message:`Unknown error`}`)}}}).catch(t=>{x.current&&e===S.current&&(C.current=!1,I(`Failed to load from ${c===`github`?`GitHub`:c===`codeberg`?`Codeberg`:`Forgejo/Gitea`} repository: ${t.message}`),P(t,!1,`repository_load`,`REPOSITORY_LOAD_FAILED`),_r(`info`),m(!1),K(!1))}).finally(()=>{x.current&&e===S.current&&m(!1)}))},ce=O.useRef(null),le=()=>{ce.current?.click()},ue=async e=>{let t=++S.current;k(),m(!1),f(!0),K(!0),C.current=!0,_r(`error`),N(`local_file_loaded`,{file_type:wt(e.name),file_size:e.size});try{let n=await cy(e);if(!x.current||t!==S.current)return;await j(n.footprints,n.outlines,n.templates||[],n.config)}catch(e){if(!x.current||t!==S.current)return;C.current=!1,I(`Failed to load local file: ${e instanceof Error?e.message:`Unknown error`}`),P(e instanceof Error?e:String(e),!1,`local_file`,`LOCAL_FILE_LOAD_FAILED`),_r(`info`),f(!1),K(!1)}finally{x.current&&t===S.current&&f(!1)}},de=async e=>{let t=e.target.files?.[0];t&&(e.target.value=``,await ue(t))},fe=e=>{e.preventDefault(),e.stopPropagation(),h||T(!0)},pe=e=>{e.preventDefault(),e.stopPropagation()},me=e=>{if(e.preventDefault(),e.stopPropagation(),h)return;let t=e.currentTarget,n=e.relatedTarget;n&&t.contains(n)||T(!1)},he=async e=>{if(e.preventDefault(),e.stopPropagation(),h)return;T(!1);let t=Array.from(e.dataTransfer.files),n=[`.yaml`,`.yml`,`.json`,`.zip`,`.ekb`],r=t.find(e=>{let t=e.name.toLowerCase();return n.some(e=>t.endsWith(e))});if(r)await ue(r);else if(t.length>0){let e=`Invalid file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb`;I(e),P(e,!1,`local_file`,`LOCAL_FILE_LOAD_FAILED`)}},ge=U(I,`Failed to load the configuration`);return A.jsxs(uy,{$isDragging:w,onDragEnter:fe,onDragOver:pe,onDragLeave:me,onDrop:e=>{he(e).catch(ge)},"data-testid":`welcome-page-wrapper`,children:[A.jsx(dy,{$isVisible:w,children:A.jsx(fy,{children:`Drop file here to load configuration`})}),E&&A.jsx(vp,{injectionName:E.name,injectionType:E.type,onResolve:(e,t)=>{ae(e,t).catch(ge)},onCancel:oe,"data-testid":`conflict-dialog`}),A.jsxs(py,{children:[A.jsx(my,{children:`Ergogen Web UI`}),A.jsxs(hy,{children:[`A web-based interface for Ergogen, the ergonomic keyboard generator.`,A.jsx(`br`,{}),`Start a new design below.`]}),A.jsxs(gy,{children:[A.jsxs(_y,{children:[A.jsx(`h2`,{children:`Start Fresh`}),A.jsx(`p`,{children:`Begin with a completely blank slate.`}),A.jsx(Z,{onClick:()=>{ne(n).catch(ge)},"aria-label":`Start with empty configuration`,"data-testid":`empty-config-button`,children:`Empty Configuration`})]}),A.jsxs(_y,{children:[A.jsx(`h2`,{children:`From Local File`}),A.jsx(`p`,{children:`Load a configuration from your computer. Supports *.yaml, *.json, *.zip, and *.ekb files.`}),A.jsx(e2,{ref:ce,type:`file`,accept:`.yaml,.yml,.json,.zip,.ekb`,onChange:e=>{de(e).catch(ge)},disabled:h,"aria-label":`Select local file to load`,"data-testid":`local-file-input`}),A.jsx(Z,{onClick:le,disabled:h,"aria-label":`Select local file to load`,"data-testid":`local-file-button`,children:d?A.jsxs(A.Fragment,{children:[A.jsx(ly,{}),` Loading...`]}):`Choose File`})]}),A.jsx(d2,{provider:c,onProviderChange:l,repoInput:o,onRepoInputChange:s,dropdownRef:v,isDropdownOpen:y,onDropdownOpenChange:b,isLoading:h,isRepoLoading:p,onLoad:se})]}),A.jsx(s2,{latestConfigs:ie,onSelectSavedConfig:e=>{re(e).catch(ge)},examples:t,onSelectExample:e=>{ne(e).catch(ge)}})]})]})},p2=({versionInfo:e,"data-testid":t})=>{let[n,r]=O.useState(!1),i=O.useRef(null);return O.useEffect(()=>{if(!n)return;let e=()=>{r(!1)};return window.addEventListener(`click`,e),()=>{window.removeEventListener(`click`,e)}},[n]),O.useEffect(()=>()=>i.current?.(),[]),A.jsxs(m2,{onMouseEnter:()=>{i.current?.(),r(!0)},onMouseLeave:()=>{i.current?.(),i.current=un(250,()=>r(!1))},"data-testid":t,children:[A.jsx(h2,{onClick:e=>{e.stopPropagation(),r(e=>!e)},"data-testid":t&&`${t}-badge`,"aria-label":`Custom Ergogen version indicator`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`science`})}),n&&A.jsxs(g2,{onClick:e=>e.stopPropagation(),"data-testid":t&&`${t}-popover`,children:[A.jsx(_2,{children:`Custom Ergogen Version`}),A.jsx(v2,{children:`This website is running a custom version of Ergogen for development and preview purposes.`}),A.jsxs(y2,{href:e.url,target:`_blank`,rel:`noopener noreferrer`,"data-testid":t&&`${t}-link`,children:[A.jsx(`span`,{children:e.label}),A.jsx(`span`,{className:`material-symbols-outlined open-icon`,children:`open_in_new`})]})]})]})},m2=n.span`
  position: relative;
  display: inline-flex;
  align-items: center;
  transform: translateY(-5px);
`,h2=n.span`
  background-color: ${j.colors.accent};
  color: ${j.colors.white};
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
    background-color: ${j.colors.accentDark};
  }
`,g2=n.div`
  position: absolute;
  top: 100%;
  left: 4px;
  margin-top: 6px;
  background-color: ${j.colors.backgroundLight};
  border: 1px solid ${j.colors.border};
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
  font-weight: ${j.fontWeights.semiBold};
  color: ${j.colors.white};
`,v2=n.div`
  font-size: 11px;
  color: ${j.colors.textDark};
  line-height: 1.4;
`,y2=n.a`
  font-size: 11px;
  color: ${j.colors.accent};
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-top: 2px;
  font-weight: ${j.fontWeights.semiBold};
  align-self: flex-start;
  word-break: break-all;

  .open-icon {
    font-size: 11px !important;
  }

  &:hover {
    color: ${j.colors.accentDark};
    text-decoration: underline;
  }
`,b2=p`
  0%   { box-shadow: 0 0 0 0   ${j.colors.accent}99; }
  70%  { box-shadow: 0 0 0 6px ${j.colors.accent}00; }
  100% { box-shadow: 0 0 0 0   ${j.colors.accent}00; }
`,x2=p`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,S2=n.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0 10px;
  height: 28px;
  background-color: ${j.colors.backgroundLight};
  border: 1px solid ${j.colors.border};
  border-radius: 6px;
  color: ${j.colors.white};
  font-size: 11px;
  font-weight: ${j.fontWeights.semiBold};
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
    background-color: ${j.colors.backgroundLighter};
  }

  &:disabled {
    cursor: default;
    background-color: ${j.colors.backgroundLight};
    opacity: 0.95;
  }
`,C2=({onClick:e,"data-testid":t})=>{let[n,r]=O.useState(!1);return A.jsxs(S2,{onClick:()=>{r(!0),e()},disabled:n,$isUpdating:n,"aria-label":n?`Updating version...`:`Update available — click to reload and apply`,"data-testid":t??`update-chip`,children:[A.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:n?`sync`:`update`}),n?`Updating version...`:`Update Available`]})},w2=n.header`
  width: 100%;
  height: 3em;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1rem;
  background-color: ${j.colors.background};
  flex-shrink: 0;
  position: relative;
  z-index: 100;
  border-bottom: 1px solid ${j.colors.border};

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
  font-size: ${j.fontSizes.base};
  font-weight: ${j.fontWeights.semiBold};
  color: ${j.colors.white};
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
  border: 1px solid ${j.colors.border};
  border-radius: 6px;
  color: ${j.colors.white};
  display: flex;
  align-items: center;
  padding: 8px 12px;
  text-decoration: none;
  cursor: pointer;
  font-size: ${j.fontSizes.bodySmall};
  line-height: 16px;
  gap: 6px;
  height: 34px;

  .material-symbols-outlined {
    font-size: ${j.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${j.colors.buttonHover};
  }
`,r4=n(n4)`
  flex-shrink: 0;
`,i4=n(n4)`
  background-color: ${j.colors.accent};
  border-color: ${j.colors.accent};

  &:hover {
    background-color: ${j.colors.accentDark};
    border-color: ${j.colors.accentDarker};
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
    ${e=>e.$isEditing?j.colors.accent:`transparent`};
  background-color: ${e=>e.$isEditing?j.colors.backgroundLight:`transparent`};
  width: 220px;
  box-sizing: border-box;

  &:hover {
    background-color: ${e=>e.$isEditing?j.colors.backgroundLight:j.colors.buttonHover};
    .header-actions-hover {
      opacity: 1;
    }
  }

  @media (max-width: 767px) {
    width: 160px;
    border-color: ${e=>e.$isEditing?j.colors.accent:j.colors.border};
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
  color: ${j.colors.textDark};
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
    background-color: ${j.colors.buttonHover};
    color: ${j.colors.white};
  }
`,f4=n(d4)`
  @media (max-width: 767px) {
    display: none;
  }
`,p4=n.span`
  color: ${j.colors.textDark};
  font-size: ${j.fontSizes.sm};
  font-weight: ${j.fontWeights.semiBold};
  user-select: none;
  @media (max-width: 639px) {
    display: none;
  }
`,m4=n.span`
  font-size: ${j.fontSizes.bodySmall};
  font-weight: ${j.fontWeights.semiBold};
  color: ${j.colors.text};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  user-select: none;
`,h4=n.input`
  background: transparent;
  border: none;
  color: ${j.colors.white};
  font-size: ${j.fontSizes.bodySmall};
  font-weight: ${j.fontWeights.semiBold};
  padding: 0;
  flex: 1;
  outline: none;
  height: 100%;
  min-width: 0;
`,g4=n.div`
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${j.colors.accent};
  color: ${j.colors.white};
  padding: 4px;
  border-radius: 4px;
  flex-shrink: 0;
  user-select: none;

  .material-symbols-outlined {
    font-size: 16px !important;
  }
`,_4=({onUpdate:e})=>{let{results:t}=Td(cl(e=>e.results)),n=cl(Ts),r=tp(),i=hm(e=>e.showSettings),a=hm(e=>e.showSideNav),o=u(),s=c(),l=z(e=>e.activeConfigId),d=z(Ci),f=z(e=>e.isPreview),p=z(e=>e.configInput!==``),m=ma(),[h,g]=O.useState(!1),[_,v]=O.useState(!1),[y,b]=O.useState(``),x=()=>{d&&l&&(b(d),v(!0))},S=e=>{e&&e.stopPropagation(),l&&y.trim()&&!da(l,y.trim())||v(!1)},C=e=>{e&&e.stopPropagation(),v(!1)},w=e=>{e.key===`Enter`?S():e.key===`Escape`&&v(!1)},T=e=>{e.stopPropagation(),l&&up(l)},E=e=>{e.stopPropagation(),l&&d&&window.confirm(`Are you sure you want to delete "${d}"?`)&&(dp(l),o(`/new`))},D=()=>{Q({showSettings:!i})},ee=()=>{Q({showSettings:!1}),cp(null),o(`/new`)},te=()=>{t&&m&&!n&&(N(`archive_single_downloaded`,{has_injections:!!r?.length,injections_count:r?.length||0,stored_configs_count:R().configs.length,source:`header`}),bg(t,m,r,V(`debug`),V(`stlPreview`)).catch(U(I,`Failed to create the archive`)))},k=()=>{m&&(N(`share_button_clicked`,{has_injections:!!r?.length,injections_count:r?.length||0,source:`header`}),g(!0))},ne=()=>{Q({showSideNav:!a})},re=O.useMemo(()=>it(`github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935`),[]);return A.jsxs(A.Fragment,{children:[h&&A.jsx(eg,{config:m,injections:r||[],onClose:()=>g(!1),"data-testid":`share-dialog`}),A.jsxs(w2,{children:[A.jsxs(T2,{children:[A.jsx(r4,{onClick:ne,"aria-label":a?`Hide navigation panel`:`Show navigation panel`,"data-testid":`side-nav-toggle-button`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`side_navigation`})}),A.jsxs(e4,{children:[A.jsx(s4,{to:`/`,"aria-label":`Go to home page`,"data-testid":`logo-button`,children:A.jsx(c4,{})}),A.jsxs(t4,{children:[`Ergogen`,re.isCustom&&A.jsx(p2,{versionInfo:re,"data-testid":`header-dev-chip`})]})]}),d&&A.jsxs(A.Fragment,{children:[A.jsx(p4,{children:`/`}),A.jsxs(l4,{"data-testid":`header-active-config-name`,$isEditing:_,onClick:!_&&!f?x:void 0,children:[f&&A.jsx(g4,{"data-testid":`header-shared-icon`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`link`})}),_?A.jsxs(A.Fragment,{children:[A.jsx(h4,{type:`text`,value:y,onChange:e=>b(e.target.value),onBlur:S,onKeyDown:w,autoFocus:!0,"data-testid":`header-config-name-input`,"aria-label":`Edit configuration name`}),A.jsxs(u4,{className:`header-actions-always-visible`,children:[A.jsx(d4,{onMouseDown:e=>{e.preventDefault()},onClick:S,"aria-label":`Confirm rename`,"data-testid":`header-confirm-rename-btn`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`check`})}),A.jsx(d4,{onMouseDown:e=>{e.preventDefault()},onClick:C,"aria-label":`Cancel rename`,"data-testid":`header-cancel-rename-btn`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})})]})]}):f?A.jsxs(A.Fragment,{children:[A.jsx(m4,{"data-testid":`header-config-name-text`,children:d}),A.jsx(u4,{className:`header-actions-always-visible`,children:A.jsx(d4,{onClick:e=>{e.stopPropagation(),pp()},"aria-label":`Save preview configuration`,"data-testid":`header-save-preview-btn`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`save`})})})]}):A.jsxs(A.Fragment,{children:[A.jsx(m4,{title:`Click to rename`,"data-testid":`header-config-name-text`,children:d}),A.jsxs(u4,{className:`header-actions-hover`,children:[A.jsx(d4,{onClick:x,"aria-label":`Rename configuration`,"data-testid":`header-rename-btn`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`edit`})}),A.jsx(f4,{onClick:T,"aria-label":`Duplicate configuration`,"data-testid":`header-duplicate-btn`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`content_copy`})}),A.jsx(f4,{onClick:E,"aria-label":`Delete configuration`,"data-testid":`header-delete-btn`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`delete`})})]})]})]})]})]}),A.jsxs(E2,{children:[e&&A.jsx(C2,{onClick:e,"data-testid":`header-update-chip`}),s.pathname===`/`&&A.jsxs(A.Fragment,{children:[A.jsxs(i4,{onClick:ee,"aria-label":`Start new configuration`,"data-testid":`new-config-button`,children:[A.jsx(`span`,{className:`material-symbols-outlined`,children:`add_2`}),A.jsx(a4,{children:`New`})]}),A.jsx(o4,{onClick:te,disabled:n,"aria-label":`Download archive of all generated files`,"data-testid":`header-download-outputs-button`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`archive`})}),A.jsx(o4,{onClick:k,disabled:!p,"aria-label":`Share configuration`,"data-testid":`header-share-button`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`share`})})]}),s.pathname!==`/new`&&A.jsx(n4,{onClick:D,"aria-label":i?`Hide settings panel`:`Show settings panel`,"data-testid":`settings-button`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:i?`keyboard_alt`:`settings`})})]})]})]})},v4=p`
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
  background-color: ${j.colors.accent};
  animation: ${v4} 1.5s ease-in-out infinite;
`,x4=({visible:e,"data-testid":t})=>e?A.jsx(y4,{role:`progressbar`,"aria-label":`Loading`,"data-testid":t,children:A.jsx(b4,{})}):null,S4={info:{background:j.colors.info,text:j.colors.infoDark},warning:{background:j.colors.warning,text:j.colors.warningDark},error:{background:j.colors.error,text:j.colors.errorDark},success:{background:j.colors.success,text:j.colors.successDark}},C4=n.span.attrs({className:`material-symbols-outlined`})`
  font-size: ${j.fontSizes.iconLarge};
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
  font-size: ${j.fontSizes.h3};
  cursor: pointer;
  padding: 0;
  line-height: 1;
  margin-left: auto;
  padding-left: 1rem;
`,r3=[{source:`info`,icon:`info`,closeLabel:`Close info message`,testId:`info-banner`,closeTestId:`close-info-banner`},{source:`deprecationWarning`,icon:`warning`,closeLabel:`Close warning message`,testId:`warning-banner`,closeTestId:`close-warning-banner`},{source:`skippedWarning`,icon:`warning`,closeLabel:`Close feature warning message`,testId:`skipped-injections-banner`,closeTestId:`close-skipped-banner`},{source:`routingWarning`,icon:`warning`,closeLabel:`Close autorouting message`,role:`status`,Text:E4},{source:`error`,icon:`error`,closeLabel:`Close error message`,testId:`error-banner`,closeTestId:`close-error-banner`}],i3=()=>{let e=O.useSyncExternalStore(gr,hr);return A.jsx(t3,{"data-testid":`banners-container`,children:r3.map(({source:t,icon:n,closeLabel:r,testId:i,closeTestId:a,role:o,Text:s=T4})=>{let c=e.find(e=>e.source===t);return c?A.jsxs(e3,{$type:c.severity,role:o,"data-testid":i,children:[A.jsxs(w4,{children:[A.jsx(C4,{children:n}),A.jsx(s,{children:((e,t)=>e.filter(e=>e.source===t).map(({message:e})=>e).join(`
`)||null)(e,t)})]}),A.jsx(n3,{type:`button`,onClick:()=>_r(t),"aria-label":r,"data-testid":a,children:`×`})]},t):null})})},a3=()=>A.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`16`,height:`16`,fill:`currentColor`,className:`bi bi-discord`,viewBox:`0 0 16 16`,children:A.jsx(`path`,{d:`M13.545 2.907a13.2 13.2 0 0 0-3.257-1.011.05.05 0 0 0-.052.025c-.141.25-.297.577-.406.833a12.2 12.2 0 0 0-3.658 0 8 8 0 0 0-.412-.833.05.05 0 0 0-.052-.025c-1.125.194-2.22.534-3.257 1.011a.04.04 0 0 0-.021.018C.356 6.024-.213 9.047.066 12.032q.003.022.021.037a13.3 13.3 0 0 0 3.995 2.02.05.05 0 0 0 .056-.019q.463-.63.818-1.329a.05.05 0 0 0-.01-.059l-.018-.011a9 9 0 0 1-1.248-.595.05.05 0 0 1-.02-.066l.015-.019q.127-.095.248-.195a.05.05 0 0 1 .051-.007c2.619 1.196 5.454 1.196 8.041 0a.05.05 0 0 1 .053.007q.121.1.248.195a.05.05 0 0 1-.004.085 8 8 0 0 1-1.249.594.05.05 0 0 0-.03.03.05.05 0 0 0 .003.041c.24.465.515.909.817 1.329a.05.05 0 0 0 .056.019 13.2 13.2 0 0 0 4.001-2.02.05.05 0 0 0 .021-.037c.334-3.451-.559-6.449-2.366-9.106a.03.03 0 0 0-.02-.019m-8.198 7.307c-.789 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.45.73 1.438 1.613 0 .888-.637 1.612-1.438 1.612m5.316 0c-.788 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.451.73 1.438 1.613 0 .888-.631 1.612-1.438 1.612`})}),o3=({label:e,version:t,url:n,isCustom:r=!1,"data-testid":i,devBadgeTestId:a})=>A.jsxs(s3,{onClick:()=>{window.open(n,`_blank`,`noopener,noreferrer`)},$hasDevBadge:r,"aria-label":`View ${e===`Ergogen`?`Ergogen`:`Ergogen ${e}`} ${t} on GitHub`,"data-testid":i,children:[A.jsx(c2,{}),A.jsxs(c3,{children:[A.jsx(l3,{children:e}),A.jsx(u3,{$isCustom:r,children:t})]}),r&&A.jsx(d3,{"data-testid":a,children:A.jsx(f3,{children:`DEV`})})]}),s3=n.button`
  background-color: transparent;
  transition:
    color 0.15s ease-in-out,
    background-color 0.15s ease-in-out,
    border-color 0.15s ease-in-out,
    box-shadow 0.15s ease-in-out;
  border: 1px solid ${j.colors.border};
  border-radius: 6px;
  color: ${j.colors.white};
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
    background-color: ${j.colors.buttonHover};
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
  font-weight: ${j.fontWeights.bold};
  color: ${j.colors.white};
  white-space: nowrap;
`,u3=n.span`
  font-size: 8px;
  color: ${e=>e.$isCustom?j.colors.accent:j.colors.textDark};
  white-space: nowrap;
`,d3=n.div`
  position: absolute;
  right: 0;
  top: 0;
  bottom: 0;
  width: 16px;
  background-color: ${j.colors.backgroundLighter};
  border-left: 1px solid ${j.colors.border};
  border-top-right-radius: 5px;
  border-bottom-right-radius: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
`,f3=n.span`
  font-size: 8px;
  font-weight: ${j.fontWeights.bold};
  color: ${j.colors.accent};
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
  background-color: ${j.colors.backgroundLight};
  border-right: 1px solid ${j.colors.border};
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
  font-size: ${j.fontSizes.base};
  font-weight: ${j.fontWeights.semiBold};
  color: ${j.colors.white};
  cursor: pointer;
  display: flex;
  align-items: center;
`,b3=n.button`
  background: none;
  border: none;
  color: ${j.colors.textDark};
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
    font-size: ${j.fontSizes.iconLarge};
  }

  &:hover {
    background-color: ${j.colors.buttonHover};
    color: ${j.colors.text};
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
  background-color: ${j.colors.accent};
  color: ${j.colors.white};
  border: none;
  border-radius: 6px;
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: ${j.fontSizes.bodySmall};
  font-weight: ${j.fontWeights.regular};
  cursor: pointer;
  transition: background-color 0.15s ease-in-out;
  padding: 0 6px;

  .material-symbols-outlined {
    font-size: 20px;
  }

  &:hover {
    background-color: ${j.colors.accentDark};
  }
`,w3=n.button`
  flex: 1;
  background-color: transparent;
  color: ${j.colors.white};
  border: 1px solid ${j.colors.border};
  border-radius: 6px;
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: ${j.fontSizes.bodySmall};
  font-weight: ${j.fontWeights.regular};
  cursor: pointer;
  transition: background-color 0.15s ease-in-out;
  padding: 0 6px;

  .material-symbols-outlined {
    font-size: 20px;
  }

  &:hover {
    background-color: ${j.colors.buttonHover};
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
    color: ${j.colors.textDark};
    pointer-events: none;
    font-size: 18px;
  }
`,E3=n.input`
  width: 100%;
  background-color: ${j.colors.backgroundLighter};
  border: 1px solid ${j.colors.border};
  border-radius: 6px;
  height: 36px;
  padding: 0 34px;
  color: ${j.colors.white};
  font-size: ${j.fontSizes.bodySmall};

  &:focus {
    outline: none;
    border-color: ${j.colors.accent};
  }
`,e6=n.button`
  position: absolute;
  right: 8px;
  background: none;
  border: none;
  color: ${j.colors.textDark};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;

  .material-symbols-outlined {
    font-size: 16px;
  }

  &:hover {
    color: ${j.colors.white};
  }
`,t6=n.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.5rem;
  font-size: ${j.fontSizes.bodySmall};
  color: ${j.colors.textDark};
  font-weight: ${j.fontWeights.semiBold};
  text-transform: uppercase;
  letter-spacing: 0.5px;
  flex-shrink: 0;
`,n6=n.span`
  background-color: ${j.colors.border};
  color: ${j.colors.white};
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 10px;
  font-weight: ${j.fontWeights.semiBold};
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
    ${e=>e.$isActive?j.colors.accent:`transparent`};
  padding: 2px 6px;
  height: 38px;
  min-width: 0;
  flex-shrink: 0;

  &:hover {
    background-color: ${j.colors.buttonHover};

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
  color: ${e=>e.$isActive?j.colors.white:j.colors.textDark};
  font-weight: ${e=>e.$isActive?j.fontWeights.semiBold:j.fontWeights.regular};
  font-size: ${j.fontSizes.bodySmall};
  text-align: left;
  cursor: pointer;
  min-width: 0;
  padding: 0;
  height: 100%;

  .material-symbols-outlined {
    font-size: 18px;
    color: ${e=>e.$isActive?j.colors.accent:j.colors.textDark};
  }

  .config-title-text {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &:hover {
    color: ${j.colors.white};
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
  color: ${j.colors.textDark};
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
    background-color: ${j.colors.border};
    color: ${j.colors.white};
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
  color: ${j.colors.white};
  font-size: ${j.fontSizes.bodySmall};
  font-weight: ${j.fontWeights.semiBold};

  &:focus {
    outline: none;
  }
`,u6=n.button`
  background: none;
  border: none;
  color: ${j.colors.textDark};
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
    color: ${j.colors.white};
  }
`,d6=n.div`
  text-align: center;
  color: ${j.colors.textDark};
  font-size: ${j.fontSizes.bodySmall};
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
  border: 1px solid ${j.colors.border};
  border-radius: 6px;
  color: ${j.colors.white};
  display: flex;
  align-items: center;
  padding: 8px 12px;
  text-decoration: none;
  cursor: pointer;
  font-size: ${j.fontSizes.bodySmall};
  line-height: 16px;
  gap: 6px;
  height: 34px;

  .material-symbols-outlined {
    font-size: ${j.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${j.colors.buttonHover};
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
    background-color: ${j.colors.accent};
  }

  @media (max-width: 639px) {
    display: none;
  }
`,g6=({isOpen:e,onClose:t,"data-testid":n})=>{let r=O.useRef(e),[i,a]=O.useState(e),[o,s]=O.useState(360),c=O.useRef(!1),l=O.useRef(0),d=O.useRef(360),f=u(),p=z(e=>e.configs),m=z(e=>e.activeConfigId),h=z(e=>e.isPreview),[g,_]=O.useState(``),[v,y]=O.useState(null),[b,x]=O.useState(``),S=O.useMemo(()=>{let e=p;if(g.trim()){let t=g.toLowerCase().split(/\s+/).filter(Boolean);t.length>0&&(e=p.filter(e=>{let n=e.name.toLowerCase();return t.some(e=>n.includes(e))}))}return[...e].sort((e,t)=>{let n=e.updatedAt?new Date(e.updatedAt).getTime():0,r=t.updatedAt?new Date(t.updatedAt).getTime():0;if(n!==r)return r-n;let i=e.createdAt?new Date(e.createdAt).getTime():0,a=t.createdAt?new Date(t.createdAt).getTime():0;return i===a?e.name.localeCompare(t.name):a-i})},[p,g]),C=()=>{cp(null),f(`/new`),t()},w=()=>{N(`bulk_download_dialog_opened`,{stored_configs_count:p.length}),Q({isBulkDownloadOpen:!0}),t()},T=e=>{cp(e),f(`/`),t()},E=(e,t)=>{y(e),x(t)},D=e=>{(!b.trim()||da(e,b.trim()))&&y(null)},ee=(e,n)=>{if(window.confirm(`Are you sure you want to delete "${n}"?`)){dp(e);let n=m===e,r=p.length<=1;!h&&(n||r)&&(f(`/new`),t())}};O.useEffect(()=>{let t=r.current;e&&!t?a(!0):!e&&t&&a(!1),e||(y(null),c.current&&(c.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)),r.current=e},[e]),O.useEffect(()=>{if(g.trim())return un(1e3,()=>{N(`search_performed`,{query_length:g.trim().length})})},[g]),O.useEffect(()=>{let e=e=>{if(!c.current)return;let t=e.clientX-l.current,n=d.current+t,r=Math.min(600,window.innerWidth*.9);s(Math.max(360,Math.min(n,r)))},t=()=>{c.current&&(c.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)},n=e=>{if(!c.current)return;e.preventDefault();let t=e.touches[0];if(!t)return;let n=t.clientX-l.current,r=d.current+n,i=Math.min(600,window.innerWidth*.9);s(Math.max(360,Math.min(r,i)))},r=()=>{c.current&&(c.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)};return window.addEventListener(`mousemove`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`touchmove`,n,{passive:!1}),window.addEventListener(`touchend`,r),window.addEventListener(`touchcancel`,r),()=>{window.removeEventListener(`mousemove`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`touchmove`,n),window.removeEventListener(`touchend`,r),window.removeEventListener(`touchcancel`,r),c.current&&(c.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)}},[]);let te=e=>{e.preventDefault(),e.stopPropagation();let t=`touches`in e?e.touches[0]:e;t&&(c.current=!0,d.current=o,l.current=t.clientX,document.body.style.cursor=`col-resize`,document.body.style.userSelect=`none`)};O.useEffect(()=>{if(!e)return;let n=e=>{e.key===`Escape`&&t()};return window.addEventListener(`keydown`,n),()=>{window.removeEventListener(`keydown`,n)}},[e,t]);let k=O.useMemo(()=>it(`github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935`),[]);return O.useEffect(()=>(e?document.body.style.overflow=`hidden`:document.body.style.overflow=``,()=>{document.body.style.overflow=``}),[e]),A.jsxs(A.Fragment,{children:[A.jsx(p3,{"data-testid":n,onClick:t,$isOpen:e,$isOpening:i}),A.jsxs(m3,{"data-testid":n&&`${n}-panel`,$isOpen:e,$isOpening:i,$width:o,onClick:e=>e.stopPropagation(),children:[A.jsx(h6,{onMouseDown:te,onTouchStart:te,"data-testid":n&&`${n}-resize-handle`}),A.jsxs(h3,{children:[A.jsxs(g3,{children:[A.jsx(_3,{to:`/`,onClick:t,"aria-label":`Go to home page`,"data-testid":`side-nav-logo-button`,children:A.jsx(v3,{})}),A.jsxs(y3,{onClick:t,children:[`Ergogen`,k.isCustom&&A.jsx(p2,{versionInfo:k,"data-testid":`sidebar-dev-chip`})]})]}),A.jsx(b3,{onClick:t,"data-testid":n&&`${n}-close`,"aria-label":`Close navigation panel`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})})]}),A.jsxs(x3,{children:[A.jsxs(S3,{children:[A.jsxs(C3,{onClick:C,"aria-label":`New`,"data-testid":`side-nav-new-config-button`,children:[A.jsx(`span`,{className:`material-symbols-outlined`,children:`add`}),A.jsx(`span`,{children:`New`})]}),p.length>0&&A.jsxs(w3,{onClick:w,"aria-label":`Download All`,"data-testid":`side-nav-download-all-button`,children:[A.jsx(`span`,{className:`material-symbols-outlined`,children:`download`}),A.jsx(`span`,{children:`Download All`})]})]}),A.jsxs(T3,{children:[A.jsx(`span`,{className:`material-symbols-outlined search-icon`,children:`search`}),A.jsx(E3,{type:`text`,placeholder:`Search configurations...`,value:g,onChange:e=>_(e.target.value),"aria-label":`Search configurations`}),g&&A.jsx(e6,{onClick:()=>_(``),children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})})]}),A.jsxs(t6,{children:[A.jsx(`span`,{children:`Saved Configurations`}),A.jsx(n6,{children:S.length})]}),A.jsxs(r6,{children:[S.map(e=>{let t=!h&&e.id===m,n=v===e.id;return A.jsx(i6,{$isActive:t,"data-testid":`config-item-${e.id}`,children:n?A.jsxs(c6,{onSubmit:t=>{t.preventDefault(),D(e.id)},children:[A.jsx(l6,{type:`text`,value:b,onChange:e=>x(e.target.value),autoFocus:!0,"aria-label":`Rename input`}),A.jsx(u6,{type:`submit`,"aria-label":`Save name`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`check`})}),A.jsx(u6,{type:`button`,onClick:()=>y(null),"aria-label":`Cancel rename`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})})]}):A.jsxs(A.Fragment,{children:[A.jsxs(a6,{onClick:()=>T(e.id),$isActive:t,title:e.name,children:[A.jsx(`span`,{className:`material-symbols-outlined`,children:`description`}),A.jsx(`span`,{className:`config-title-text`,children:e.name})]}),A.jsxs(o6,{$isActive:t,children:[A.jsx(s6,{onClick:()=>E(e.id,e.name),"aria-label":`Rename configuration ${e.name}`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`edit`})}),A.jsx(s6,{onClick:()=>up(e.id),"aria-label":`Duplicate configuration ${e.name}`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`content_copy`})}),A.jsx(s6,{onClick:()=>ee(e.id,e.name),"aria-label":`Delete configuration ${e.name}`,children:A.jsx(`span`,{className:`material-symbols-outlined`,children:`delete`})})]})]})},e.id)}),S.length===0&&A.jsx(d6,{children:`No configurations found`})]})]}),A.jsx(f6,{children:A.jsxs(p6,{children:[A.jsxs(m6,{onClick:()=>{window.open(`https://docs.ergogen.xyz/`,`_blank`,`noopener,noreferrer`)},"aria-label":`Open documentation`,"data-testid":`side-nav-docs-button`,children:[A.jsx(`span`,{className:`material-symbols-outlined`,children:`description`}),A.jsx(`span`,{children:`Docs`})]}),A.jsx(m6,{onClick:()=>{window.open(`https://discord.ergogen.xyz`,`_blank`,`noopener,noreferrer`)},"aria-label":`Join the Discord community`,"data-testid":`side-nav-discord-button`,children:A.jsx(a3,{})}),A.jsx(o3,{label:`Web UI`,version:et,url:`https://github.com/ceoloide/ergogen-gui`,"data-testid":`side-nav-gui-version-button`}),A.jsx(o3,{label:`Ergogen`,version:k.displayText,url:k.url,isCustom:k.isCustom,"data-testid":`side-nav-ergogen-version-button`,devBadgeTestId:`side-nav-ergogen-dev-badge`})]})})]})]})},_6=class extends ey{parseUrl(e){let t=`main`,n,r=fv(e).pathname.split(`/`).filter(Boolean),[i,a]=r;if(!i||!a)throw Error(`Invalid Codeberg URL. Must contain owner and repository name.`);let o=a,s=r.length===2||r.length===5&&r[2]===`src`&&(r[3]===`branch`||r[3]===`commit`);return s?r.length===5&&(t=r[4]??t):r.length>=5&&r[2]===`src`&&(r[3]===`branch`||r[3]===`commit`)?(t=r[4]??t,n=r.slice(5).join(`/`)):n=r.slice(2).join(`/`),o.endsWith(`.git`)&&(o=o.slice(0,-4)),{owner:i,repo:o,branch:t,filePath:n,isRepoRoot:s}}async fetchFileContent(e,t,n,r){let i=`https://codeberg.org/api/v1/repos/${e}/${t}/raw/${n}?ref=${r}`,a=await fetch(i);if(a.status===429)throw new $(cv(`codeberg.org`,a));if(!a.ok)throw Error(`Failed to fetch file content from Codeberg API: ${a.status}`);return await a.text()}async listDirectory(e,t,n,r){let i=`https://codeberg.org/api/v1/repos/${e}/${t}/contents${n?`/${n}`:``}?ref=${r}`,a=await fetch(i);if(a.status===429)throw new $(cv(`codeberg.org`,a));if(!a.ok){let e=`Failed to list directory from Codeberg API: ${a.status}`;throw a.status===404?new lv(e):Error(e)}let o=await a.json();if(!Array.isArray(o))throw Error(`Target path is not a directory`);return o.map(e=>{let t=e.path||e.name;return e.type===`submodule`?{name:e.name,path:t,type:`submodule`,commit:e.sha}:{name:e.name,path:t,type:e.type}})}};bv.register(new _6,[`codeberg.org`,`www.codeberg.org`]);var v6=new class extends ey{parseUrl(e){let t=`main`,n,r=!0,i=fv(e),a=i.origin,o=i.pathname.split(`/`).filter(Boolean),[s,c]=o;if(!s||!c)throw Error(`Invalid Forgejo/Gitea URL. Must contain owner and repository name.`);let l=c;return(r=o.length===2||o.length===5&&o[2]===`src`&&(o[3]===`branch`||o[3]===`commit`))?o.length===5&&(t=o[4]??t):o.length>=5&&o[2]===`src`&&(o[3]===`branch`||o[3]===`commit`)?(t=o[4]??t,n=o.slice(5).join(`/`)):n=o.slice(2).join(`/`),l.endsWith(`.git`)&&(l=l.slice(0,-4)),{owner:s,repo:l,branch:t,filePath:n,isRepoRoot:r,host:a}}async fetchFileContent(e,t,n,r,i){let a=`${i}/api/v1/repos/${e}/${t}/raw/${n}?ref=${r}`,o=await fetch(a);if(o.status===429)throw new $(cv(new URL(i).host,o));if(!o.ok)throw Error(`Failed to fetch file content from Gitea/Forgejo API: ${o.status}`);return await o.text()}async listDirectory(e,t,n,r,i){let a=`${i}/api/v1/repos/${e}/${t}/contents${n?`/${n}`:``}?ref=${r}`,o=await fetch(a);if(o.status===429)throw new $(cv(new URL(i).host,o));if(!o.ok){let e=`Failed to list directory from Gitea/Forgejo API: ${o.status}`;throw o.status===404?new lv(e):Error(e)}let s=await o.json();if(!Array.isArray(s))throw Error(`Target path is not a directory`);return s.map(e=>{let t=e.path||e.name;return e.type===`submodule`?{name:e.name,path:t,type:`submodule`,commit:e.sha}:{name:e.name,path:t,type:e.type}})}};bv.register(v6);var y6=({processInjectionsWithConflictResolution:e,setError:t,showAddressError:n})=>{let[r,i]=O.useState(!1),a=O.useRef(!1);return O.useEffect(()=>{let r=e=>{P(e instanceof Error?e:String(e),!1,`repository_load`,`REPOSITORY_LOAD_FAILED`),n(`Failed to load from remote repository: ${e instanceof Error?e.message:String(e)}`)};a.current||(a.current=!0,(async()=>{let a=new URLSearchParams(window.location.search),o=a.get(`github`),s=a.get(`codeberg`),c=iy(a);if(c){if(s&&!s.includes(`codeberg.org`))c=`https://codeberg.org/${s}`;else if(o&&!o.includes(`github.com`))c=`https://github.com/${o}`;else if(!o&&!s){let e=oy(`forgejo`,c);if(`error`in e){n(e.error),P(e.error,!1,`repository_load`,`REPOSITORY_LOAD_FAILED`);return}c=e.url}i(!0),M.info(`[useConfigLoader] Loading from URL parameter:`,c);try{let n=await ry(c);M.debug(`[useConfigLoader] Fetch result:`,{configLength:n.config.length,footprintsCount:n.footprints.length,outlinesCount:n.outlines.length,configPath:n.configPath,rateLimitWarning:n.rateLimitWarning}),n.rateLimitWarning&&t(n.rateLimitWarning),await e(rv(n.footprints,n.outlines,n.templates),n.config)}catch(e){r(e)}finally{i(!1)}}})().catch(r))},[e,t,n]),{isLoading:r}},b6=()=>{let[e]=Y(`debug`),[t]=Y(`autoGen`),[n]=Y(`autoGen3D`),[r]=Y(`kicanvasPreview`),[i]=Y(`stlPreview`),[a]=Y(`autorouting`),[o]=Y(`sendUsageMetrics`),s=O.useRef(null);O.useEffect(()=>{St()},[o]),O.useEffect(()=>{let c={debug:e,autoGen:t,autoGen3D:n,kicanvasPreview:r,stlPreview:i,autorouting:a,sendUsageMetrics:o},{sendUsageMetrics:l,...u}=c,d=s.current;if(s.current=c,!d){N(`settings_loaded`,{...u});return}let f=Object.keys(c).find(e=>c[e]!==d[e]);N(`setting_changed`,{...f?{setting_name:f,setting_value:c[f]}:{},...u})},[e,t,n,r,i,a,o])},x6={setInjectionInput:xf,setConfigInput:sp,generateNow:G,getCurrentInjections:()=>X()??[],setError:I},S6=e=>{let t=z(e=>e.configInput),n=tp(),r=cl(e=>e.isWorkerReady),i=hm(e=>e.showSettings),[a]=Y(`debug`),[o]=Y(`autoGen`),[s]=Y(`autoGen3D`);O.useEffect(()=>Cd(),[]),O.useEffect(()=>{pa()},[]),O.useEffect(()=>{e&&I(e)},[e]),O.useEffect(sl,[]),b6();let{currentConflict:c,processInjectionsWithConflictResolution:l,handleConflictResolution:u,handleConflictCancel:d}=ep(x6),{isLoading:f}=y6({processInjectionsWithConflictResolution:l,setError:I,showAddressError:ip});return O.useEffect(()=>{let c=new URLSearchParams(window.location.search);al({configInput:t,injectionInput:n,autoGen:o,autoGen3D:s,debug:a,showSettings:i,isConfigLoading:f,generatesOnLoad:!e&&!iy(c),isWorkerReady:r})},[t,n,o,s,a,i,f,e,r]),{currentConflict:c,handleConflictResolution:u,handleConflictCancel:d}};function C6(e,t,n){e.addEventListener(`statechange`,()=>{e.state===`installed`&&(navigator.serviceWorker.controller?(M.info(`[SW] New content is available. Will be used when all existing tabs are closed or you reload.`),n?.onUpdate?.(t)):(M.info(`[SW] Content is cached for offline use.`),n?.onSuccess?.(t)))})}async function w6(e,t){try{let n=await navigator.serviceWorker.register(e),r=null,i=e=>{e!==null&&e!==r&&(r=e,C6(e,n,t))};n.addEventListener(`updatefound`,()=>i(n.installing)),n.waiting&&navigator.serviceWorker.controller?t?.onUpdate?.(n):i(n.installing)}catch(e){P(e instanceof Error?e:String(e),!1,`service_worker`,`SERVICE_WORKER_FAILED`)}}async function T6(e,t){try{let n=await fetch(e,{headers:{"Service-Worker":`script`}}),r=n.headers.get(`content-type`);n.status===404||r!==null&&r.indexOf(`javascript`)===-1?(await(await navigator.serviceWorker.ready).unregister(),window.location.reload()):await w6(e,t)}catch{M.info(`[SW] No internet connection found. App is running in offline mode.`)}}var E6=3e4,eb=e=>{try{let t=JSON.parse(e);if(t&&typeof t==`object`)return t}catch{try{let t=D.load(e);if(t&&typeof t==`object`)return t}catch{return e}}return e},tb=async(e,t,n)=>{n.addEventListener(`abort`,e.dispose,{once:!0});try{return await e.request(t,{timeoutMs:E6}).response}finally{n.removeEventListener(`abort`,e.dispose),e.dispose()}},nb=async(e,t,n,r,i)=>{if(r())throw Error(`Aborted`);let a=So(),o;if(!a)throw new oe(`GENERATION_WORKER_FAILED`,{cause:`Failed to create Ergogen worker`});try{o=await tb(bo(a,`export-compile-`),{type:`generate`,inputConfig:eb(e),injectionInput:t,options:{debug:n}},i)}catch(e){throw e instanceof W?e.reason===`cancelled`?Error(`Aborted`):e.reason===`timeout`?new oe(`GENERATION_WORKER_TIMEOUT`,{cause:`Compilation timed out`}):new oe(`GENERATION_WORKER_FAILED`,{cause:e.message}):e}if(o.type===`error`)throw new oe(o.code,{cause:o.error});return o.results},rb=(e,t)=>P(t,!1,`bulk_download`,e),ib=async(e,t,n)=>{if(t()||!e.cases||Object.keys(e.cases).length===0)return e;let r=Co();if(!r)return rb(`STL_WORKER_FAILED`,`Failed to create JSCAD worker`),e;try{let t=await tb(xo(r),{type:`batch_jscad_to_stl`,results:e},n);if(t.type===`success`)return t.results??e;rb(`STL_CONVERSION_FAILED`,t.error??`Conversion failed`)}catch(e){if(!(e instanceof W))throw e;e.reason===`timeout`?rb(`STL_CONVERSION_FAILED`,`Conversion timed out`):e.reason===`crashed`&&rb(`STL_WORKER_FAILED`,e.message)}return e},ab=async(e,t,n,r,i)=>{let a=Ca(n),o={...t},s=[];for(let[t,n]of Object.entries(e)){if(i())break;let c=Object.values(o).find(e=>e.sourceName===t);if(c&&bl(c,e,a)===`fresh`||!pl(t,o,n))continue;let l=hl(t,Object.keys(e),o,{});try{let e=await r(n);if(e.pcb===n)continue;o[l]={sourceName:t,routedName:l,pcb:e.pcb,dsn:e.dsn,ses:e.ses,sourcePcb:n,settingsKey:a,status:e.status,unrouted:e.unrouted,stoppedBy:e.stoppedBy,durationMs:e.durationMs}}catch(e){if(i())break;if(e instanceof pu&&e.reason===`no_nets`)continue;let t=e instanceof Error?e.message:String(e);P(t,!1,`bulk_download`,mu(e)),s.push({routedName:l,message:t})}}return{entries:o,failures:s}},ob=async(e,t,n,r,i,a,o,s={})=>{let c=new hg.default,l=new Set,u=()=>o()||s.signal?.aborted===!0;if(i){for(let[t,n]of e.entries()){if(u())return;a(t,e.length,n.name);let r=gg(l,n.name);c.file(`${r}.yaml`,n.config)}if(t&&t.length>0){if(u())return;_g(c,t)}return u()?void 0:(a(e.length,e.length,`Creating ZIP...`),await yg(c,`ergogen-config-all`),{succeededCount:e.length,failedCount:0})}let d=go(t),f=e.map(e=>({configRecord:e,folderName:gg(l,e.name)})),p=new AbortController,m=()=>p.abort();s.signal?.addEventListener(`abort`,m,{once:!0});let h=xa(s.settings),g,_=Promise.resolve(),v=e=>{let t=_.then(()=>{if(u())throw Error(`Aborted`);return(g??=yu()).routePcb(e,{settings:h,signal:p.signal})});return _=t.catch(()=>void 0),t},y=new Set,b=0,x=0,S=0,C=Math.min(4,navigator.hardwareConcurrency||2),w=async({configRecord:i,folderName:o})=>{if(u())return;y.add(i.name),a(b,e.length,Array.from(y).join(`, `));let l=c.folder(o);if(!l)y.delete(i.name),b++,a(b,e.length,Array.from(y).join(`, `));else try{let e=await nb(i.config,d,n,u,p.signal),a=e;if(r&&e.cases&&Object.keys(e.cases).length>0&&(a=await ib(e,u,p.signal)),u())return;let o=i.id!==void 0&&s.existingRoutedByConfigId?.[i.id]||{},{entries:c,failures:f}=s.autorouteUnrouted?await ab(a.pcbs??{},o,h,v,u):{entries:o,failures:[]};if(u())return;l.file(`config.yaml`,i.config);let m=l.folder(`outputs`);if(m){vg(m,i.config,gl(a,c).results??a,n,r);for(let{routedName:e,message:t}of f)m.folder(`pcbs`)?.file(`${e}.error.txt`,`Autorouting failed: ${t}`)}t&&t.length>0&&_g(l,t),x++}catch(e){if(u())return;S++;let t=se(e);P(`Failed to compile config ${i.name}: ${t}`,!1,`bulk_download`,e instanceof oe?e.code:void 0),l.file(`config.yaml`,i.config),l.file(`error.txt`,`Compilation failed: ${t}`)}finally{y.delete(i.name),b++,u()||a(b,e.length,Array.from(y).join(`, `))}};try{let t=[...f],n=[],r=async()=>{if(u()||t.length===0)return;let e=t.shift();await w(e),await r()};for(let e=0;e<Math.min(C,t.length);e++)n.push(r());return await Promise.all(n),u()?void 0:(a(e.length,e.length,`Creating ZIP...`),await yg(c,`ergogen-export-all`),{succeededCount:x,failedCount:S})}finally{m(),s.signal?.removeEventListener(`abort`,m)}},sb=n.div`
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
  background-color: ${j.colors.backgroundLight};
  border: 1px solid ${j.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,lb=n.h2`
  margin: 0 0 1rem 0;
  font-size: ${j.fontSizes.h3};
  color: ${j.colors.text};
`,ub=n.div`
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 1.5rem;
`,db=n.button`
  background: none;
  border: none;
  color: ${j.colors.textDark};
  font-size: 11px;
  font-weight: ${j.fontWeights.regular};
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s ease;

  &:hover {
    background-color: ${j.colors.border};
    color: ${j.colors.white};
  }
`,fb=n.div`
  border: 1px solid ${j.colors.border};
  background-color: ${j.colors.background};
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
  color: ${j.colors.text};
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
  background-color: ${e=>e.$checked?j.colors.accent:`transparent`};
  border: 2px solid
    ${e=>e.$checked?j.colors.accent:j.colors.border};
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
    border: solid ${j.colors.white};
    border-width: 0 2px 2px 0;
    transform: rotate(45deg) translate(-0.5px, -1px);
  }

  ${hb}:hover & {
    border-color: ${j.colors.accent};
  }
`,vb=n.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  margin-bottom: 1rem;
`,yb=n.span`
  color: ${j.colors.text};
  font-size: ${j.fontSizes.base};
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
  background-color: ${e=>e.$checked?j.colors.accent:j.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,Cb=n.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?`18px`:`2px`};
  width: 16px;
  height: 16px;
  background-color: ${j.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,wb=n.div`
  background-color: ${j.colors.warning};
  border: 1px solid ${j.colors.warningDark};
  border-radius: 6px;
  padding: 10px 12px;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  color: ${j.colors.warningDark};
  font-size: 13px;
  line-height: 1.4;

  .material-symbols-outlined {
    font-size: 18px;
    flex-shrink: 0;
    margin-top: 1px;
    color: ${j.colors.warningDark};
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
  background-color: ${j.colors.border};
  height: 8px;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 8px;
  width: 100%;
`,t8=n.div`
  background-color: ${j.colors.accent};
  height: 100%;
  transition: width 0.15s ease-out;
`,n8=n.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
`,r8=n.div`
  color: ${j.colors.text};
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
  color: ${j.colors.textDark};
  font-size: 13px;
  text-align: left;
  max-height: 80px;
  overflow-y: auto;

  li {
    margin-bottom: 2px;
  }
`,o8=n.span`
  color: ${j.colors.textDark};
  font-weight: ${j.fontWeights.semiBold};
`,s8=n(Z)`
  background-color: ${j.colors.backgroundLighter};
  color: ${j.colors.textDark};

  &:hover {
    background-color: ${j.colors.buttonHover};
  }
`,c8=n(s8)`
  width: 100%;
`,l8=({isOpen:e,configs:t,injections:n,debug:r=!1,stlPreview:i,onClose:a,autorouting:o=!1,isPreview:s=!1,activeConfigId:c,routedPcbs:l,autoroutingSettings:u,"data-testid":d})=>{let[f,p]=O.useState(new Set),[m,h]=O.useState(!0),[g,_]=O.useState(!1),[v,y]=O.useState(!1),[b,x]=O.useState(0),[S,C]=O.useState(``),w=O.useRef(!1),T=O.useRef(null),E=O.useRef(t);if(E.current=t,O.useEffect(()=>(e&&(p(new Set(E.current.map(e=>e.id))),y(!1),x(0),C(``),w.current=!1),()=>{w.current=!0,T.current?.abort()}),[e]),!e)return null;let D=e=>{p(e?new Set(t.map(e=>e.id)):new Set)},ee=(e,t)=>{let n=new Set(f);t?n.add(e):n.delete(e),p(n)},te=async()=>{if(f.size===0)return;y(!0),x(0),C(``),w.current=!1;let e=new AbortController;T.current=e;let d=t.filter(e=>f.has(e.id));N(`bulk_download_started`,{selected_configs_count:f.size,only_configs:m});try{let t=o&&!m&&!s?await lu(d.map(({id:e})=>e)):void 0;if(e.signal.aborted)return;t&&c&&f.has(c)&&l&&(t[c]={...t[c],...l});let a=await ob(d,n,r,i,m,(t,n,r)=>{e.signal.aborted||(x(t),C(r))},()=>w.current,{existingRoutedByConfigId:t,autorouteUnrouted:o&&g,settings:u,signal:e.signal});e.signal.aborted||(a&&a.succeededCount===0&&a.failedCount>0?N(`bulk_download_failed`,{selected_configs_count:f.size,failed_configs_count:a.failedCount,only_configs:m,failure_reason:`all_configs_failed`}):a&&a.failedCount>0?N(`bulk_download_partial`,{selected_configs_count:f.size,failed_configs_count:a.failedCount,only_configs:m}):N(`bulk_download_completed`,{selected_configs_count:f.size,only_configs:m}))}catch(t){e.signal.aborted||(P(t instanceof Error?t:String(t),!1,`bulk_download`,`BULK_DOWNLOAD_FAILED`),N(`bulk_download_failed`,{selected_configs_count:f.size,only_configs:m,failure_reason:`export_threw`,...t instanceof oe?{error_code:t.code}:{}}))}finally{e.signal.aborted||a()}},k=()=>{v&&!w.current&&N(`bulk_download_cancelled`,{selected_configs_count:f.size,completed_configs_count:b,only_configs:m}),w.current=!0,T.current?.abort(),a()},ne=f.size>0?b/f.size*100:0;return A.jsx(sb,{"data-testid":d,children:A.jsxs(cb,{"data-testid":d&&`${d}-box`,children:[A.jsx(lb,{children:`Download Configurations`}),v?A.jsxs(A.Fragment,{children:[A.jsxs(Eb,{children:[A.jsx(e8,{children:A.jsx(t8,{style:{width:`${ne}%`}})}),A.jsxs(n8,{children:[A.jsx(r8,{children:S?S.includes(`, `)?A.jsxs(`div`,{children:[`Generating:`,A.jsx(a8,{children:S.split(`, `).map(e=>A.jsx(`li`,{children:e},e))})]}):A.jsxs(i8,{children:[`Generating `,S]}):A.jsx(i8,{children:`Preparing...`})}),A.jsxs(o8,{children:[b,` / `,f.size]})]})]}),A.jsx(Tb,{children:A.jsx(c8,{onClick:k,size:`medium`,children:`Cancel`})})]}):A.jsxs(A.Fragment,{children:[A.jsx(fb,{children:t.map(e=>{let t=f.has(e.id);return A.jsx(pb,{children:A.jsxs(hb,{htmlFor:`bulk-check-${e.id}`,children:[A.jsx(gb,{id:`bulk-check-${e.id}`,checked:t,onChange:t=>ee(e.id,t.target.checked)}),A.jsx(_b,{$checked:t}),A.jsx(mb,{children:e.name})]})},e.id)})}),A.jsxs(ub,{children:[A.jsx(db,{onClick:()=>D(!0),children:`Select All`}),A.jsx(db,{onClick:()=>D(!1),children:`Deselect All`})]}),A.jsxs(vb,{children:[A.jsx(yb,{children:`Only download configs`}),A.jsxs(bb,{$checked:m,htmlFor:`only-configs-switch`,children:[A.jsx(xb,{type:`checkbox`,id:`only-configs-switch`,checked:m,onChange:e=>h(e.target.checked)}),A.jsx(Sb,{$checked:m}),A.jsx(Cb,{$checked:m})]})]}),o&&!m&&A.jsxs(vb,{children:[A.jsx(yb,{id:`autoroute-pcbs-label`,children:`Autoroute PCBs`}),A.jsxs(bb,{$checked:g,htmlFor:`autoroute-pcbs-switch`,children:[A.jsx(xb,{type:`checkbox`,role:`switch`,id:`autoroute-pcbs-switch`,"aria-labelledby":`autoroute-pcbs-label`,checked:g,onChange:e=>_(e.target.checked)}),A.jsx(Sb,{$checked:g}),A.jsx(Cb,{$checked:g})]})]}),!m&&A.jsxs(wb,{children:[A.jsx(`span`,{className:`material-symbols-outlined`,children:`warning`}),A.jsxs(`span`,{children:[`Warning: Exporting generated outputs for multiple configurations may take a long time depending on the number of selected configurations, their complexity, and CPU speed.`,o&&g&&` Autorouting can take several minutes per board.`]})]}),A.jsxs(Tb,{children:[A.jsx(s8,{onClick:k,size:`medium`,children:`Cancel`}),A.jsxs(Z,{onClick:()=>void te(),disabled:f.size===0,size:`medium`,children:[`Download (`,f.size,`)`]})]})]})]})})},u8=null,d8=!1,f8=e=>P(e,!1,`share_link`,`SHARE_LINK_INVALID`),p8=()=>{d8||(u8=eh(),d8=!0,u8&&!u8.success&&f8(u8.message));let e=u8;O.useState(()=>yf([]));let t=null,n=e?.success?e.config:null,[r,i]=O.useState(null);return O.useEffect(()=>{i(n)},[n]),e&&(e.success||(t=e.message),window.history.replaceState(null,``,window.location.pathname+window.location.search)),A.jsxs(A.Fragment,{children:[A.jsx(m8,{hasInitialSharedConfig:n!==null,pendingSharedConfig:r}),A.jsx(g8,{shareLinkError:t})]})},m8=({hasInitialSharedConfig:e,pendingSharedConfig:t})=>{let n=z(e=>e.configInput!==``),r=c(),a=function(){let[e,t]=O.useState(null),n=O.useRef(!1),r=new URLSearchParams(window.location.search).has(`force_update`);if(O.useEffect(()=>{(function(e){if(!(`serviceWorker`in navigator)||new URL(`/`,window.location.href).origin!==window.location.origin)return;let t=()=>{let t=s1(`service-worker.js`);window.location.hostname===`localhost`||window.location.hostname===`[::1]`||window.location.hostname.match(/^127(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}$/)?(T6(t,e),navigator.serviceWorker.ready.then(()=>{M.info(`[SW] This web app is being served cache-first by a service worker. See https://cra.link/PWA for more details.`)})):w6(t,e)};document.readyState===`complete`?t():window.addEventListener(`load`,t,{once:!0})})({onUpdate:e=>{t(e)}})},[]),r)return()=>{M.info(`[SW] Force-update triggered via ?force_update URL parameter.`),window.location.reload()};if(e)return()=>{if(n.current)return;n.current=!0;let t;if(`serviceWorker`in navigator){let e=!1;navigator.serviceWorker.addEventListener(`controllerchange`,()=>{e||(e=!0,t?.(),window.location.reload())})}let r=e.waiting;r?(r.postMessage({type:`SKIP_WAITING`}),t=un(1e3,()=>window.location.reload())):window.location.reload()}}(),o=function(){let[e,t]=O.useState(null),[n,r]=O.useState(!1),i=O.useRef(!1),[a,o]=O.useState(!1),s=new URLSearchParams(window.location.search).has(`force_install`);return O.useEffect(()=>{{let e=typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(display-mode: standalone)`).matches,t=window.navigator.standalone===!0;o(e||t)}let e=e=>{e.preventDefault(),t(e),M.info(`[PWA] beforeinstallprompt event fired and captured.`)},n=()=>{M.info(`[PWA] appinstalled event fired.`),o(!0),i.current=!1,r(!1)};return window.addEventListener(`beforeinstallprompt`,e),window.addEventListener(`appinstalled`,n),()=>{window.removeEventListener(`beforeinstallprompt`,e),window.removeEventListener(`appinstalled`,n)}},[]),{onInstall:()=>{if(!i.current){if(N(`pwa_install_click`),i.current=!0,r(!0),e){let n=e;Promise.resolve().then(()=>n.prompt()).then(()=>n.userChoice).then(e=>{e.outcome===`accepted`?(M.info(`[PWA] User accepted the install prompt`),N(`pwa_install_accepted`),o(!0)):(M.info(`[PWA] User dismissed the install prompt`),N(`pwa_install_dismissed`))}).catch(()=>{}).finally(()=>{i.current=!1,r(!1),t(null)})}else M.info(`[PWA] Install prompt triggered (deferredPrompt is not available on this device/browser)`),alert(`PWA installation is not supported by this browser or is restricted on this device. If you are on iOS/iPadOS, please open this site in Safari and select "Add to Home Screen" from the Share menu.`),i.current=!1,r(!1)}},isAvailable:!!e||s,isInstalled:a,isInstalling:n}}();O.useEffect(()=>{N(`page_view`,{page_path:r.pathname,stored_configs_count:R().configs.length})},[r.pathname]);let l=O.useRef(!1),[u,d]=O.useState(e),{currentConflict:f,processInjectionsWithConflictResolution:p,handleConflictResolution:m,handleConflictCancel:h}=ep({setInjectionInput:xf,setConfigInput:fp,generateNow:G,getCurrentInjections:()=>X()??[],onComplete:async(e,t)=>{let n=lo(t);if(!n.ok)throw n.error.cause},setError:I}),[g,_]=O.useState(null),v=(e,t)=>{let n=et,r=at(`github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935`),i=!0,a,o,s;if(e){let t=ot(n),r=ot(e);t&&r&&!st(t,r)&&(i=!1,a={current:n,shared:e})}if(t){if(lt(t)&&t!==r){i=!1;let e=it(t);s={shared:t,url:e.url,label:e.label}}let e=ct(r)||fo(),n=ct(t);if(e&&n){let t=ot(e),r=ot(n);t&&r&&!st(t,r)&&(i=!1,o={current:e,shared:n})}}return{isCompatible:i,guiWarning:a,ergogenWarning:o,customErgogenWarning:s}},b=O.useCallback((e,t)=>{t!==void 0&&t.length>0?p(t,e).catch(e=>{P(e instanceof Error?e:String(e),!1,`share_link`),I(`Failed to process injections: ${e instanceof Error?e.message:`Unknown error`}`)}):(fp(e),G(e,X(),{pointsonly:!1}).catch(U(I,`Failed to generate`)))},[p]),x=()=>{g&&(N(`shared_config_accepted`,{has_injections:!!(g.injections&&g.injections.length>0),injections_count:g.injections?.length||0}),b(g.config,g.injections),_(null))},S=()=>{g&&N(`shared_config_declined`,{has_injections:!!(g.injections&&g.injections.length>0),injections_count:g.injections?.length||0}),_(null)};O.useEffect(()=>{if(!t||l.current)return;l.current=!0,d(!1);let e=v(t.guiVersion,t.ergogenVersion);e.isCompatible?b(t.config,t.injections):_({config:t.config,injections:t.injections,report:e})},[t,b]),O.useEffect(()=>{let e=()=>{let e=eh();if(e){if(e.success){let t=e.config,n=v(t.guiVersion,t.ergogenVersion);n.isCompatible?b(t.config,t.injections):_({config:t.config,injections:t.injections,report:n}),window.history.replaceState(null,``,window.location.pathname+window.location.search)}else f8(e.message),I(e.message),window.history.replaceState(null,``,window.location.pathname+window.location.search)}};return window.addEventListener(`hashchange`,e),()=>{window.removeEventListener(`hashchange`,e)}},[b]);let C=u||g!==null||f!==null;return A.jsxs(A.Fragment,{children:[g&&A.jsx(tg,{report:g.report,onAccept:x,onCancel:S,"data-testid":`share-compatibility-dialog`}),f&&A.jsx(vp,{injectionName:f.name,injectionType:f.type,onResolve:(e,t)=>{m(e,t).catch(h8)},onCancel:h,"data-testid":`conflict-dialog`}),A.jsx(_8,{}),A.jsx(_4,{onUpdate:a}),A.jsx(x4,{visible:cl(Ts),"data-testid":`loading-bar`}),A.jsx(i3,{}),A.jsx(v8,{}),A.jsx(y8,{children:A.jsxs(s,{children:[A.jsx(y,{path:`/`,element:n?A.jsx(b0,{pwaState:o}):C?null:A.jsx(i,{to:{pathname:`/new`,search:r.search},replace:!0})}),A.jsx(y,{path:`/new`,element:A.jsx(f2,{})}),A.jsx(y,{path:`*`,element:A.jsx(i,{to:`/`,replace:!0})})]})})]})},h8=U(I,`Failed to resolve the library conflict`),g8=({shareLinkError:e})=>{let{currentConflict:t,handleConflictResolution:n,handleConflictCancel:r}=S6(e);return t?A.jsx(vp,{injectionName:t.name,injectionType:t.type,onResolve:(e,t)=>{n(e,t).catch(h8)},onCancel:r,"data-testid":`conflict-resolution-dialog`}):null},_8=()=>{let e=tp(),t=z(e=>e.configs),n=z(e=>e.activeConfigId),r=z(e=>e.isPreview),i=hm(e=>e.isBulkDownloadOpen),[a]=Y(`debug`),[o]=Y(`stlPreview`),[s]=Y(`autorouting`),[c]=Y(`autoroutingSettings`),l=wd(e=>e.routedPcbs);return i?A.jsx(l8,{isOpen:!0,configs:t,injections:e,debug:a,stlPreview:o,autorouting:s,isPreview:r,activeConfigId:n??void 0,routedPcbs:l,autoroutingSettings:c,onClose:()=>Q({isBulkDownloadOpen:!1}),"data-testid":`bulk-download-dialog`}):null},v8=()=>A.jsx(g6,{isOpen:hm(e=>e.showSideNav),onClose:()=>Q({showSideNav:!1}),"data-testid":`side-navigation`}),y8=n.div`
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  overflow: auto;
`,b8=!1,x8=e=>{b8||=(e.editor.defineTheme(`ergogen-theme`,{base:`vs-dark`,inherit:!0,rules:[],colors:{"editor.background":j.colors.backgroundLight}}),!0)};St();var S8=n.div`
  display: flex;
  flex-direction: column;
  color: ${j.colors.text};
  height: 100%;
  width: 100%;
  font-family: ${j.fonts.body};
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
    font-family: ${j.fonts.body};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    color: ${j.colors.text};
  }

  code {
    font-family: ${j.fonts.code};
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
`;t.config({paths:{vs:s1(`monaco/vs`)}}),t.init().then(e=>{x8(e);let t=document.getElementById(`root`);te.createRoot(t).render(A.jsx(O.StrictMode,{children:A.jsx(l,{basename:`/`,children:A.jsxs(S8,{children:[A.jsx(C8,{}),A.jsx(p8,{})]})})}))}).catch(e=>{P(e instanceof Error?e:String(e),!0,`unhandled_rejection`)});export{j as i,tt as n,M as r,P as t};