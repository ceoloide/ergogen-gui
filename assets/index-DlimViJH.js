const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/PcbPreview-bPxouzFV.js","assets/rolldown-runtime-9C0vUP4u.js","assets/vendor-B6aIWpfr.js","assets/StlPreview-CTBQlAc1.js","assets/three-C0UxMrEI.js"])))=>i.map(i=>d[i]);
import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{A as a,B as t,C as c,D as i,E as n,F as o,I as s,L as r,M as l,N as u,O as d,P as f,R as p,S as m,T as h,_ as g,b as _,f as v,g as y,h as b,j as x,k as S,m as C,p as w,v as T,w as E,x as D,y as O}from"./vendor-B6aIWpfr.js";import{t as k}from"./js-yaml-CSDpS7SG.js";import{t as ee}from"./jszip-DbTRC6dF.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var A=e(t()),te=e(r()),ne=e(_()),re=()=>{if(typeof window>`u`||!(`Worker`in window))return null;try{return new Worker(new URL(`/assets/ergogen.worker-DGtEIPhx.js`,``+import.meta.url),{type:`module`})}catch(e){return console.error(`Failed to create worker:`,e),null}},ie=()=>{if(typeof window>`u`||!(`Worker`in window))return null;try{return new Worker(new URL(`/assets/jscad.worker-DTuD2fYP.js`,``+import.meta.url),{type:`module`})}catch(e){return console.error(`Failed to create JSCAD worker:`,e),null}},ae=()=>{if(typeof window>`u`||!(`Worker`in window))return null;try{return new Worker(new URL(`/assets/autorouter.worker-cV_-ctYi.js`,``+import.meta.url),{type:`module`})}catch{return null}},j={name:`ergogen-gui`,version:`0.23.0`,description:`A web-based GUI for Ergogen, the ergonomic keyboard layout generator.`,license:`MIT`,private:!1,dependencies:{"@ceoloide/ergogen-autorouter":`https://github.com/ceoloide/ergogen-autorouter/releases/download/v0.1.0/ceoloide-ergogen-autorouter-0.1.0.tgz`,"@monaco-editor/react":`^4.6.0`,"@react-three/drei":`^10.7.9`,"@react-three/fiber":`^9.8.2`,ergogen:`github:ergogen/ergogen#v4.3.0`,"file-saver":`^2.0.5`,"js-yaml":`^4.3.2`,jszip:`^3.10.1`,"lodash.debounce":`^4.0.8`,"lz-string":`^1.5.0`,makerjs:`^0.19.2`,"monaco-editor":`0.55.1`,react:`~19.3.1`,"react-dom":`~19.3.1`,"react-easy-panzoom":`^0.4.4`,"react-hotkeys-hook":`^5.1.0`,"react-router-dom":`^7.18.5`,"react-use":`^17.5.0`,"styled-components":`^6.1.8`,three:`^0.180.0`,"workbox-cacheable-response":`^7.4.1`,"workbox-core":`^7.4.1`,"workbox-expiration":`^7.4.1`,"workbox-precaching":`^7.4.1`,"workbox-routing":`^7.4.1`,"workbox-strategies":`^7.4.1`},scripts:{prepare:`husky`,preinstall:`node scripts/preinstall.js`,"build-ergogen":`./patch/patch_ergogen.sh`,"ga:setup":`node scripts/ga/ga-admin.mjs setup`,"ga:teardown":`node scripts/ga/ga-admin.mjs teardown`,"generate-previews":`node scripts/generate-previews.js`,"generate-llms":`node scripts/llms/footprint-reference.mts`,postinstall:`node scripts/postinstall.js && pnpm run build-ergogen`,prestart:`pnpm run build-ergogen`,start:`vite`,dev:`vite`,prebuild:`pnpm run build-ergogen`,build:`vite build`,"test:unit":`vitest run`,"test:unit:watch":`vitest`,"test:browser":`vitest run --mode browser`,"test:contract":`vitest run --mode contract tests/engine-contract`,"test:mutation":`stryker run`,"test:e2e":`playwright test`,"test:e2e:root":`PLAYWRIGHT_PROJECTS=root playwright test`,"test:reports":`node scripts/ci/check-reports.mts`,"assess:pr":`node scripts/ci/assess-pr.mts`,"check:settings":`node scripts/ci/check-settings.mts`,"check:survivors":`node scripts/ci/check-survivors.mts`,"check:title":`node scripts/ci/check-title.mts`,"check:version":`node scripts/ci/check-version.mts`,"check:reproducible-build":`node scripts/ci/check-reproducible-build.mts`,verify:`node scripts/verify/verify.mts`,"release:health":`node scripts/release/health.mts`,"release:image":`node scripts/release/release-image.mts`,test:`pnpm test:unit && pnpm test:e2e`,format:`prettier --write --cache --cache-location node_modules/.cache/prettier/check.json .`,"lint:js":`eslint --max-warnings 0 .`,"lint:md":`markdownlint "**/*.md" ".agents/**/*.md"`,"lint:workflows":`actionlint -shellcheck=shellcheck -pyflakes=`,"lint:budgets":`node scripts/ci/check-budgets.mts`,lint:`node scripts/ci/lint.mts`,precommit:`pnpm validate:fast`,"tools:install":`sh scripts/install-ci-tools.sh`,"format:check":`prettier --check --cache --cache-location node_modules/.cache/prettier/check.json .`,"lint:security":`zizmor --offline .github`,"lint:shell":`node scripts/ci/lint-shell.mts`,fix:`pnpm format && pnpm lint:js --fix && pnpm lint:md --fix`,"typecheck:app":`tsc --project tsconfig.json`,"typecheck:tooling":`tsc --project tsconfig.tooling.json`,"typecheck:declarations":`node scripts/ci/check-declarations.mts tsconfig.json tsconfig.tooling.json`,"validate:fast":`node scripts/ci/validate.mts format:check lint typecheck:app typecheck:tooling typecheck:declarations test:unit`,"validate:changed":`node scripts/ci/validate-changed.mts`,validate:`node scripts/ci/validate.mts`,typecheck:`node scripts/ci/validate.mts typecheck:app typecheck:tooling typecheck:declarations`,"validate:extended":`pnpm validate:fast && pnpm test:browser && pnpm test:e2e && pnpm test:reports`,metrics:`node scripts/ci/metrics.mts`,predev:`pnpm run build-ergogen`,"pretest:unit":`./patch/patch_ergogen.sh`,"pretest:browser":`./patch/patch_ergogen.sh`,"pretest:contract":`./patch/patch_ergogen.sh`},browserslist:{production:[`>0.2%`,`not dead`,`not op_mini all`],development:[`last 1 chrome version`,`last 1 firefox version`,`last 1 safari version`]},devDependencies:{"@eslint/js":`^9.39.5`,"@playwright/test":`^1.66.1`,"@stryker-mutator/core":`^10.3.0`,"@stryker-mutator/vitest-runner":`^10.3.0`,"@testing-library/jest-dom":`^8.0.0`,"@testing-library/react":`^16.3.3`,"@testing-library/user-event":`^14.6.15`,"@types/file-saver":`^2.0.7`,"@types/js-yaml":`^4.0.9`,"@types/lodash.debounce":`^4.0.9`,"@types/node":`^24.10.1`,"@types/react":`^19.3.4`,"@types/react-dom":`^19.3.0`,"@types/three":`0.180.0`,"@typescript-eslint/eslint-plugin":`^8.77.0`,"@vitejs/plugin-react":`^6.4.0`,"@vitest/browser-playwright":`^5.1.2`,"@vitest/eslint-plugin":`^1.6.29`,"baseline-browser-mapping":`^2.11.0`,eslint:`^9.36.0`,"eslint-config-prettier":`^10.2.0`,"eslint-plugin-import":`^2.29.1`,"eslint-plugin-jsx-a11y":`^6.8.0`,"eslint-plugin-react":`^7.37.5`,"eslint-plugin-react-hooks":`^7.1.1`,"fake-indexeddb":`^6.2.9`,"fast-check":`^5.0.1`,globals:`^17.15.1`,husky:`^9.1.7`,jsdom:`^31.3.0`,knip:`^6.59.0`,"lint-staged":`^17.7.1`,"markdownlint-cli":`^0.50.1`,prettier:`^3.10.3`,"three-stdlib":`^2.36.0`,typescript:`~6.0.3`,"typescript-eslint":`^8.77.0`,vite:`^8.4.6`,"vite-plugin-pwa":`^2.0.0`,"vite-plugin-static-copy":`^4.1.1`,vitest:`^5.1.2`},packageManager:`pnpm@11.28.13`,engines:{node:`24.x`,pnpm:`11.x`}},oe={GENERATION_WORKER_FAILED:{kind:`app`,message:`The generation worker failed to load or threw an uncaught error.`,fix:`Reload the page. If the error comes back, report it with this console output.`},STL_WORKER_FAILED:{kind:`app`,message:`The STL conversion worker failed to load or threw an uncaught error.`,fix:`Reload the page. If the error comes back, turn off STL Preview in the settings and report the error with this console output.`},STL_CONVERSION_FAILED:{kind:`app`,message:`The STL conversion worker could not convert a case.`,fix:`Check that the case has a closed outline and an extrusion. If it does, report the error with this console output.`},STL_PREVIEW_FAILED:{kind:`app`,message:`The 3D preview of a case failed to render.`,fix:`Check that the browser has WebGL turned on. If the error comes back, turn off STL Preview in the settings and report the error with this console output.`},GENERATION_WORKER_TIMEOUT:{kind:`app`,message:`The generation worker did not finish in time.`,fix:`Generate the configuration alone in the editor. If it finishes there, download fewer configurations at once.`},CONFIG_INVALID:{kind:`config`,message:`Ergogen could not generate the configuration.`,fix:`Correct the configuration as the error under the editor says, then generate again.`},INJECTION_INVALID:{kind:`config`,message:`A custom footprint or template could not be loaded.`,fix:`Correct or delete the custom footprint or template that the error names, then generate again.`},SHARE_LINK_INVALID:{kind:`config`,message:`The app could not read the configuration in a share link.`,fix:`Copy the whole link again, or ask its sender for a new one.`},SHARE_LINK_COPY_FAILED:{kind:`app`,message:`The browser did not let the app copy a share link.`,fix:`Select the link in the dialog and copy it by hand, or allow clipboard access for this site.`},REPOSITORY_LOAD_FAILED:{kind:`config`,message:`The app could not load a configuration from a repository.`,fix:`Check the address of the repository, that it is public, and that it holds an Ergogen configuration, then load it again.`},LOCAL_FILE_LOAD_FAILED:{kind:`config`,message:`The app could not load a configuration from a local file.`,fix:`Choose a YAML or JSON file, or a ZIP or EKB archive that holds a configuration, then load it again.`},AUTOROUTING_BOARD_INVALID:{kind:`config`,message:`The autorouter could not read a PCB or its extra rules.`,fix:`Set the template of the PCB to kicad8, and correct the extra rules in the settings as the message beside the PCB says.`},AUTOROUTING_FAILED:{kind:`app`,message:`The autorouter stopped before it routed a PCB.`,fix:`Reload the page and route the PCB again, with a longer time limit in the settings if it ran out of time. If the error comes back, report it with this console output.`},BULK_DOWNLOAD_FAILED:{kind:`app`,message:`The app could not create the archive of the configurations.`,fix:`Download fewer configurations at once. If the error comes back, report it with this console output.`},CONFIG_STORAGE_FAILED:{kind:`app`,message:`The app could not read or write the configurations in the browser storage.`,fix:`Allow this site to store data, and free space if the storage is full. Do not clear the data of this site, because that deletes the configurations.`},SERVICE_WORKER_FAILED:{kind:`app`,message:`The browser did not register the service worker, so the app does not work offline.`,fix:`Allow this site to store data, then reload the page. Private windows can block service workers.`},UNCLASSIFIED:{kind:`app`,message:`The app caught an error that has no diagnostic code.`,fix:`Report the error with this console output, so that a maintainer can give it a code.`}},M=class extends Error{code;constructor(e,t){super(oe[e].message,t),this.name=`DiagnosticError`,this.code=e}},N=e=>e instanceof M&&e.cause!==void 0?N(e.cause):e instanceof Error?e.message:String(e),se=`https://github.com/ceoloide/ergogen-gui/blob/main/docs/diagnostics.md`,ce=`.agents/skills/ergogen-gui-diagnostics/SKILL.md`,P=(e,t,n)=>{let r=oe[e],i=e.toLowerCase();return[`${e}: ${r.message}`,...n===r.message?[]:[`Error: ${n}`],`Location: ${t}`,`Fix: ${r.fix}`,`Docs: ${se}#${i}`,`Agents: ${ce}#${i}`].join(`
`)},F=e=>{let t=`v${b.version}`,n=b.version,r=typeof b.repository==`string`?b.repository:typeof b.repository==`object`&&b.repository!==null&&`url`in b.repository?b.repository.url:`https://github.com/ergogen/ergogen`,i=r.startsWith(`github:`)?r.replace(`github:`,`https://github.com/`):r.replace(/^git\+/,``).replace(/\.git$/,``);if(!e)return{label:t,url:i,displayText:n,isCustom:!1,isHash:!1,isTag:!1};if(e.includes(`@`)){let t=e.split(`@`),n=t[1]||e;return{label:e,url:e.startsWith(`ergogen@`)?`${i}/releases/tag/v${n}`:`https://www.npmjs.com/package/${t[0]}`,displayText:n,isCustom:!0,isHash:!1,isTag:!0}}let a=e.startsWith(`github:`)?e.slice(7):e,[o,s]=a.split(`#`),c=o===`ergogen/ergogen`,l=`https://github.com/${o}`;if(c){if(!s)return{label:`latest`,url:l,displayText:n,isCustom:!1,isHash:!1,isTag:!1};if(/^v\d+\.\d+\.\d+$/.test(s))return{label:s,url:`${l}/releases/tag/${s}`,displayText:s.slice(1),isCustom:!1,isHash:!1,isTag:!0};let e=s.length===40&&/^[0-9a-fA-F]{40}$/.test(s),r=e?t:s;return{label:s,url:e?`${l}/commit/${s}`:`${l}/tree/${s}`,displayText:r,isCustom:!0,isHash:e,isTag:!e}}if(!s)return{label:a,url:l,displayText:n,isCustom:!0,isHash:!1,isTag:!1};let u=s.length===40&&/^[0-9a-fA-F]{40}$/.test(s),d=u?t:s;return{label:a,url:u?`${l}/commit/${s}`:`${l}/tree/${s}`,displayText:d,isCustom:!0,isHash:u,isTag:!u}},le=e=>{if(!e||e===`undefined`||e===`null`)return`github:ergogen/ergogen#v${b.version}`;if(e.includes(`@`)){let t=e.split(`@`),n=t[1]||e,r=t[0];return`github:${r===`ergogen`?`ergogen/ergogen`:r}#v${n}`}let[t,n]=(e.startsWith(`github:`)?e.slice(7):e).split(`#`);return n?`github:${t}#${n}`:`github:${t}#v${b.version}`},ue=e=>{let t=e.replace(/^v/,``).match(/^(\d+)\.(\d+)\.(\d+)/);return t?[Number(t[1]),Number(t[2]),Number(t[3])]:null},I=(e,t)=>{let[n,r,i]=e,[a,o,s]=t;return n===a?r===o?i>=s:r>o:n>a},de=e=>e.match(/(?:^|#|@|v)(\d+\.\d+\.\d+)/)?.[1]??null,fe=e=>{let[t]=(e.startsWith(`github:`)?e.slice(7):e).split(`#`);return!e.startsWith(`github:`)&&!e.includes(`/`)?!1:t!==`ergogen/ergogen`},pe=()=>{if(typeof window>`u`)return!1;let e=window.navigator;return typeof window.matchMedia==`function`&&window.matchMedia(`(display-mode: standalone)`).matches||e.standalone===!0},me=e=>{if(typeof window>`u`)return!0;if(window.__FORCE_ANALYTICS__===!0||e&&e.startsWith(`G-TEST`))return!1;let t=window.location.hostname;return!!(t===`localhost`||t===`127.0.0.1`||t===`[::1]`||t.endsWith(`.localhost`))},he=()=>{if(typeof document>`u`||!document.cookie)return;let e=document.cookie.split(`;`);for(let t of e){let e=t.indexOf(`=`),n=(e>-1?t.substring(0,e):t).trim();if(n.startsWith(`_ga`)){document.cookie=`${n}=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`;let e=window.location.hostname.split(`.`);for(;e.length>0;){let t=e.join(`.`);document.cookie=`${n}=; Path=/; Domain=.${t}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,document.cookie=`${n}=; Path=/; Domain=${t}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax;`,e.shift()}}}},ge=()=>{if(typeof indexedDB<`u`)try{indexedDB.deleteDatabase(`workbox-background-sync`)}catch{}},_e=()=>{if(typeof window<`u`&&window.location)return`${window.location.origin&&window.location.origin!==`null`?window.location.origin:`${window.location.protocol||`https:`}//${window.location.hostname||`localhost`}`}${window.location.pathname||`/`}`},L=()=>{if(typeof document>`u`||!document.referrer)return{};let e;try{e=new URL(document.referrer)}catch{return{}}return{page_referrer:e.origin===window.location.origin?`${e.origin}${e.pathname}`:document.referrer}},et=`ergogen:consent:sendUsageMetrics`,tt=`ergogen:config:sendUsageMetrics`,nt=`ergogen:settings`,R,rt=e=>{let t=localStorage.getItem(e);if(t!==null)try{let e=JSON.parse(t);return typeof e==`boolean`?e:void 0}catch{}},it=()=>{let e=localStorage.getItem(nt);if(e!==null)try{let t=JSON.parse(e);return t&&typeof t==`object`&&typeof t.sendUsageMetrics==`boolean`?t.sendUsageMetrics:void 0}catch{}},at=()=>{if(typeof window>`u`)return!1;if(R!==void 0)return R;try{let e=rt(et);if(e!==void 0)return e;if(rt(tt)===!1||it()===!1)return!1}catch{return!1}return!pe()},ot=e=>{try{localStorage.setItem(et,JSON.stringify(e)),R=void 0}catch{R=e}},st=!1,ct=()=>{if(typeof window>`u`)return;let e=at(),t=`G-46F2L343EK`,n=me(t),r=document.getElementById(`gtag-script`);if(r||(st=!1),e&&!n){delete window[`ga-disable-`+t];let e=window,n={send_page_view:!1,allow_google_signals:!1,allow_ad_personalization_signals:!1},i=()=>e.gtag?.(`set`,{page_location:_e(),...L()});if(r)st&&=(i(),e.gtag?.(`config`,t,{...n,...L()}),!1);else{let r=document.createElement(`script`);r.async=!0,r.src=`https://www.googletagmanager.com/gtag/js?id=${t}`,r.id=`gtag-script`,document.head.appendChild(r);let a=e.dataLayer||[];e.dataLayer=a,e.gtag=function(){a.push(arguments)},e.gtag(`js`,new Date),i(),e.gtag(`config`,t,{...n,...L()}),st=!1}_t()}else window[`ga-disable-`+t]=!0,r&&(st=!0),he(),ge(),en()},z=new Set([`yaml`,`yml`,`json`,`zip`,`ekb`]),lt=e=>{let t=e.lastIndexOf(`.`),n=t>=0?e.slice(t+1).toLowerCase():``;return z.has(n)?n:`other`},ut=new Set([`footprint`,`outline`,`template`]),B=e=>ut.has(e)?e:`other`,dt=100,ft=/^at\s|^[^\s@]*@\S+:\d+:\d+$/,pt=e=>{if(!e.stack)return;let t=String(e),n=(e.stack.startsWith(t)?e.stack.slice(t.length):e.stack).split(`
`).map(e=>e.trim()).filter(e=>ft.test(e));return n.length>0?n.join(` `).slice(0,dt):void 0},V=(e,t)=>{if(at()&&!me(`G-46F2L343EK`)&&window.gtag){let n={page_location:_e(),...L()};window.gtag(`set`,n),window.gtag(`event`,e,{...n,gui_version:j.version,ergogen_version:le(`github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935`),is_pwa:pe(),...t})}},H=(e,t,n,r=`UNCLASSIFIED`)=>{let i=e instanceof M?e.code:r;console.error(P(i,n,N(e))),V(`exception`,{description:`[${n}] ${i}`,fatal:t,error_stack:e instanceof Error?pt(e):void 0,error_code:i,error_kind:oe[i].kind,error_location:n})},mt=!1,ht=e=>{H(e.error||e.message,!1,`unhandled_error`)},gt=e=>{H(e.reason||`Unhandled Promise Rejection`,!1,`unhandled_rejection`)},_t=()=>{typeof window<`u`&&(mt||=(window.addEventListener(`error`,ht),window.addEventListener(`unhandledrejection`,gt),!0))},en=()=>{typeof window<`u`&&(mt&&=(window.removeEventListener(`error`,ht),window.removeEventListener(`unhandledrejection`,gt),!1))},U=(e,t)=>n=>{H(n instanceof Error?n:String(n),!1,`unhandled_rejection`),e?.(`${t}: ${N(n)}`)};function tn(e,t){if(!e||typeof e!=`object`)return!1;for(let n of t)if(e[n]===!0)return!0;for(let n of Object.keys(e))if(tn(e[n],t))return!0;return!1}var nn=e=>Math.round((e+2**-52)*100)/100,rn=e=>{if(!e||typeof e!=`object`)return;let t=e.meta;if(!t||typeof t!=`object`)return;let n=t.zone;if(n){if(typeof n==`object`&&n)return n.name;if(typeof n==`string`)return n}},an=e=>typeof e==`number`||typeof e==`string`||typeof e==`object`&&!!e;function on(e,t,n,r){let i=k.load(e)||{},a=k.load(t)||{},o=i.outlines||{},s=Object.keys(o),c=s.filter(e=>!e.startsWith(`_`)).length,l=s.length,u=Object.keys(i.pcbs||{}).length,d=Object.keys(i.cases||{}).length,f=tn(i.pcbs,[`reversible`,`reverse`]),p=i.points||{},m=Object.keys(p.zones||{}).length,h=p.zones||{},g=Object.keys(h),_=an(p.mirror),v=_||Object.values(h).some(e=>an(e?.mirror)),y=g.filter(e=>{let t=h[e];return t&&typeof t==`object`&&(`columns`in t||`rows`in t)}),b=y.length,x=b>0,S=``,C=``,w=``,T=0,E=Object.keys(a);if(x){let e=[...y].sort(),t=[],n=[],r=[];for(let i of e){let e=h[i],o=Object.keys(e?.columns||{}),s=Object.keys(e?.rows||{}),c=_||an(e?.mirror),l=E.filter(e=>{let t=a[e];if(rn(t)!==i)return!1;if(t&&typeof t==`object`){let e=t.meta;if(e&&typeof e==`object`&&e.mirrored===!0)return!1}return!0}).length;c&&(l*=2),t.push(o.length),n.push(s.length),r.push(l),T+=l}S=t.join(`,`),C=n.join(`,`),w=r.join(`,`)}let D=E.map(e=>{let t=a[e],n=rn(t);return{name:e,type:n&&y.includes(n)?`K`:`A`,x:nn(t?.x??0),y:nn(t?.y??0),r:nn(t?.r??0)}});D.sort((e,t)=>e.x===t.x?e.y===t.y?e.r===t.r?e.name.localeCompare(t.name):e.r-t.r:e.y-t.y:e.x-t.x);let O=function(e){function t(e,t){return e>>>t|e<<32-t}let n=[],r=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,528734635,0x5be0cd19],i=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,961987163,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,310598401,607225278,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0xfc19dc6,604807628,770255983,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x6ca6351,338241895,666307205,773529912,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,275423344,430227734,506948616,659060556,883997877,958139571,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2],a=unescape(encodeURIComponent(e));for(let e=0;e<a.length;e++){let t=a.charCodeAt(e);n[e>>2]=(n[e>>2]??0)|t<<24-e%4*8}let o=a.length;n[o>>2]=(n[o>>2]??0)|128<<24-o%4*8;let s=(o+8>>6)+1;n[s*16-1]=o*8;for(let e=0;e<s;e++){let a=[];for(let t=0;t<16;t++)a[t]=n[e*16+t]||0;for(let e=16;e<64;e++){let n=a[e-2]??0,r=a[e-7]??0,i=a[e-15]??0,o=a[e-16]??0,s=t(i,7)^t(i,18)^i>>>3,c=t(n,17)^t(n,19)^n>>>10;a[e]=o+s+r+c|0}let o=r[0],s=r[1],c=r[2],l=r[3],u=r[4],d=r[5],f=r[6],p=r[7];for(let e=0;e<64;e++){let n=t(u,6)^t(u,11)^t(u,25),r=u&d^~u&f,m=p+n+r+(i[e]??0)+(a[e]??0)|0,h=(t(o,2)^t(o,13)^t(o,22))+(o&s^o&c^s&c)|0;p=f,f=d,d=u,u=l+m|0,l=c,c=s,s=o,o=m+h|0}r[0]=r[0]+o|0,r[1]=r[1]+s|0,r[2]=r[2]+c|0,r[3]=r[3]+l|0,r[4]=r[4]+u|0,r[5]=r[5]+d|0,r[6]=r[6]+f|0,r[7]=r[7]+p|0}let c=``;for(let e of r)c+=(e>>>24&255).toString(16).padStart(2,`0`),c+=(e>>>16&255).toString(16).padStart(2,`0`),c+=(e>>>8&255).toString(16).padStart(2,`0`),c+=(e&255).toString(16).padStart(2,`0`);return c}(D.map(e=>`${e.type}${e.x.toString()};${e.y.toString()};${e.r.toString()}`).join(`|`)).substring(0,12),ee=!v&&f?T*2:T;return{total_generation_time_ms:n,count_outlines:c,count_raw_outlines:l,count_pcbs:u,count_cases:d,is_reversible:f,is_mirrored:v,count_zones:m,matrix_zones:b,has_matrix:x,matrix_col_counts:S,matrix_row_counts:C,matrix_key_counts:w,matrix_keys:T,keyboard_keys:ee,config_id:O,previous_config_id:r}}var W=e=>Array.isArray(e)&&e.length===3&&typeof e[0]==`string`&&typeof e[1]==`string`&&typeof e[2]==`string`,sn=(e,t,n)=>!n||n.length===0?{hasConflict:!1}:n.some(n=>W(n)&&n[0]===e&&n[1]===t)?{hasConflict:!0,conflictingName:t}:{hasConflict:!1},cn=(e,t)=>{if(!t||t.length===0)return[];let n=[];for(let r of e){if(!W(r))continue;let[e,i]=r,a=sn(e,i,t);a.hasConflict&&n.push({injection:r,conflict:a})}return n},ln=(e,t,n)=>{if(!n||n.length===0)return t;let r=new Set(n.filter(t=>W(t)&&t[0]===e).map(e=>e[1])),i=1,a=`${t}_${i}`;for(;r.has(a);)i++,a=`${t}_${i}`;return a},un=(e,t,n)=>{let r=t?[...t]:[];for(let t of e){if(!W(t)){console.warn(`[mergeInjectionArraysWithResolution] Skipping invalid injection format:`,t);continue}let[e,i,a]=t;if(!sn(e,i,r).hasConflict)r.push([e,i,a]);else if(n!==`skip`){if(n===`overwrite`){let t=r.findIndex(t=>W(t)&&t[0]===e&&t[1]===i);t!==-1&&(r[t]=[e,i,a])}else if(n===`keep-both`){let t=ln(e,i,r);r.push([e,t,a])}}}return r},dn=e=>{let[t,n]=A.useState([]),r=t[0]??null,[i,a]=A.useState(null),[o,s]=A.useState(null),[c,l]=A.useState(null),u=A.useRef(!1),d=A.useCallback(async(t,r,i=null,o)=>{let c=o||e.getCurrentInjections();if(t.length===0){e.setInjectionInput(c),e.setConfigInput(r),await e.generateNow(r,c,{pointsonly:!1}),await e.onComplete?.(r,c);return}let u=t.filter(e=>W(e)?!0:(console.warn(`[useInjectionConflictResolution] Skipping invalid injection format:`,e),!1));if(u.length===0){e.setInjectionInput(c),e.setConfigInput(r),await e.generateNow(r,c,{pointsonly:!1}),await e.onComplete?.(r,c);return}let d=cn(u,c);if(d.length>0&&!i){let t=d.flatMap(({injection:e,conflict:t})=>W(e)&&t.hasConflict?[{injection:e,conflict:t}]:[]);V(`conflict_encountered`,{conflict_count:d.length}),n(t),a(u),s(r),l(c),e.onConflictPause?.();return}let f=un(u,c,i||`skip`);e.setInjectionInput(f),e.setConfigInput(r),await e.generateNow(r,f,{pointsonly:!1}),await e.onComplete?.(r,f)},[e]),f=A.useCallback(async(r,d)=>{let f=t[0];if(!u.current&&i&&o!==null&&f){if(d){u.current=!0;let d=o,f=c||e.getCurrentInjections(),p=i,m=t.length;n([]),a(null),s(null),l(null),V(`conflict_resolved`,{strategy:r,apply_to_all:!0,remaining_count:m});try{let t=un(p,f,r);e.setInjectionInput(t),e.setConfigInput(d),await e.generateNow(d,t,{pointsonly:!1}),await e.onComplete?.(d,t)}finally{u.current=!1}}else{V(`conflict_resolved`,{strategy:r,apply_to_all:!1,remaining_count:t.length});let[d,p]=f.injection,m=f.injection,h=t.slice(1);n(h);let g=[...c||e.getCurrentInjections()],_=[...i||[]];if(r===`overwrite`)g=g.filter(e=>e[0]!==d||e[1]!==p);else if(r===`skip`)_=_.filter(e=>e[0]!==d||e[1]!==p||e[2]!==m[2]);else if(r===`keep-both`){let e=[d,ln(d,p,g),m[2]];g=[...g,e],_=_.filter(e=>e[0]!==d||e[1]!==p||e[2]!==m[2])}if(h.length===0){u.current=!0;let t=o;a(null),s(null),l(null);try{let n=un(_,g,`skip`);e.setInjectionInput(n),e.setConfigInput(t),await e.generateNow(t,n,{pointsonly:!1}),await e.onComplete?.(t,n)}finally{u.current=!1}}else l(g),a(_)}}},[i,o,c,t,e]),p=A.useCallback(()=>{n([]),a(null),s(null),l(null)},[]),m=A.useCallback(()=>{V(`conflict_cancelled`,{remaining_count:t.length}),p(),e.setError?.(`Loading cancelled by user`)},[e,p,t.length]);return{currentConflict:A.useMemo(()=>r?{name:r.injection[1],type:r.injection[0]}:null,[r]),processInjectionsWithConflictResolution:d,handleConflictResolution:f,handleConflictCancel:m,clearConflicts:p}},fn={templates:`4.3.0`,outlines:`4.3.0`},pn=()=>b.version,mn=e=>{let[t=``]=e.split(`-`),n=t.replace(/^v/,``).split(`.`);for(;n.length<3;)n.push(`0`);return n.length>3||!n.every(e=>/^\d+$/.test(e))?null:[Number(n[0]),Number(n[1]),Number(n[2])]},hn=(e,t)=>{let n=mn(e),r=mn(t);if(!n||!r)return!1;let[i,a,o]=n,[s,c,l]=r;return i===s&&(a>c||a===c&&o>=l)},gn=(e,t)=>{let n=ue(t),r=ue(fn[e]);return n!==null&&r!==null&&I(n,r)},G=e=>{if(typeof window<`u`&&window.location)try{let t=new URLSearchParams(window.location.search).get(`ff_${e}`);if(t===`true`)return!0;if(t===`false`)return!1}catch(e){console.warn(`[FeatureFlags] Failed to check URL query parameters:`,e)}let t={templates:``,outlines:``}[e];return t===`true`||t!==`false`&&gn(e,pn())},K=e(ee()),_n=(e,t)=>{let n=`${t}/`,r=e;return r.startsWith(n)&&(r=r.substring(n.length)),r=r.replace(/\.(js|svg)$/,``)},er=e=>{let t=e.file(`config.yaml`)||e.file(`config.yml`);if(!(t||=e.file(/^config\.(yaml|yml)$/i)[0]??null))throw Error(`The archive is missing a config.yaml file in the root directory.`);return t},tr=(e,t)=>{if(t&&e>52428800)throw Error(`File exceeds the maximum size limit of 50MB for archives (current size: ${(e/1048576).toFixed(1)}MB).`);if(!t&&e>0xa00000)throw Error(`File exceeds the maximum size limit of 10MB for text files (current size: ${(e/1048576).toFixed(1)}MB).`)},nr=(e,t,n)=>{let r=[];return e.forEach(e=>r.push([`footprint`,e.name,e.content])),t.forEach(e=>r.push([`outline`,e.name,e.content])),n.forEach(e=>r.push([`template`,e.name,e.content])),r},rr=async e=>{let t;try{t=await K.default.loadAsync(e)}catch{throw Error(`The file appears to be corrupted. Please verify the file and try again.`)}let n=await er(t).async(`string`),r=[],i=[];return t.forEach((e,t)=>{if(t.dir)return;let n=e.startsWith(`outlines/`)&&/\.(js|svg)$/.test(e);if(n||e.endsWith(`.js`)){if(e.startsWith(`footprints/`)){let n=t.async(`string`).then(t=>{let n=_n(e,`footprints`);r.push({type:`footprint`,name:n,content:t})});i.push(n)}else if(n&&G(`outlines`)){let n=t.async(`string`).then(t=>{let n=_n(e,`outlines`);r.push({type:`outline`,name:n,content:t})});i.push(n)}else if(e.startsWith(`templates/`)&&G(`templates`)){let n=t.async(`string`).then(t=>{let n=_n(e,`templates`);r.push({type:`template`,name:n,content:t})});i.push(n)}}}),await Promise.all(i),{config:n,injections:r}},ir=40,ar=3,q=class extends Error{constructor(e){super(e),this.name=`RateLimitError`}},or=/^[A-Z][a-z]{2}, \d{2} [A-Z][a-z]{2} \d{4} \d{2}:\d{2}:\d{2} GMT$/,sr=e=>{let t=e?.trim()??``,n;if(/^\d+$/.test(t))n=Number(t);else if(or.test(t))n=Math.ceil((Date.parse(t)-Date.now())/1e3);else return null;return n>0?n:null},cr=e=>{let[t,n]=e<60?[e,`second`]:e<3600?[Math.ceil(e/60),`minute`]:[Math.ceil(e/3600),`hour`];return`${t} ${n}${t===1?``:`s`}`},lr=(e,t)=>{let n=sr(t.headers.get(`Retry-After`));return`Too many requests to ${e}. Please wait${n===null?``:` ${cr(n)}`} and try again.`},ur=class extends Error{constructor(e){super(e),this.name=`NotFoundError`}},dr=/^https?:\/\//i,fr=/^[a-zA-Z0-9-]+\/[a-zA-Z0-9_.-]+$/,pr=e=>{let t=e.trim();return fr.test(t)?new URL(`https://github.com/${t}`):new URL(dr.test(t)?t:`https://${t}`)},mr=new class{providersByHostname=new Map;otherHostsProvider=null;register(e,t=[]){t.length===0&&(this.otherHostsProvider=e);for(let n of t)this.providersByHostname.set(n,e)}resolveHostname(e){return this.providersByHostname.get(e)??null}resolve(e){let t;try{t=pr(e).hostname}catch{return null}return this.resolveHostname(t)??(dr.test(e.trim())?this.otherHostsProvider:null)}},hr=e=>{let t=[],n=e.split(`
`),r={};for(let e of n){let n=e.trim();if(n.startsWith(`[submodule`))r.path&&r.url&&t.push({path:r.path,url:r.url}),r={};else{let e=n.indexOf(`=`);if(e!==-1){let t=n.substring(0,e).trim(),i=n.substring(e+1).trim();t===`path`?r.path=i:t===`url`&&(r.url=i)}}}return r.path&&r.url&&t.push({path:r.path,url:r.url}),t},gr=e=>/^[A-Za-z0-9_.-]+$/.test(e)&&e!==`.`&&e!==`..`,_r=e=>{let[t,n]=e;if(e.length!==2||!t||!n)return null;let r=n.replace(/\.git$/,``);return!gr(t)||!gr(r)?null:{owner:t,repo:r}},ei=/^ssh:\/\/[\w.-]+@([^/:]+)(?::\d+)?\/(.*)$/,ti=/^[\w.-]+@([^/:]+):(.*)$/,ni=(e,t)=>{let n=(t.startsWith(`ssh://`)?ei:ti).exec(t);if(!n)return null;let[,r,i]=n;if(!r||!i)return null;let a=_r(i.replace(/\/$/,``).split(`/`));if(!a)return null;let o=r.toLowerCase(),s=mr.resolveHostname(o);return s instanceof ii?{provider:s,host:void 0,...a}:e.host&&new URL(e.host).hostname===o?{...e,...a}:null},ri=(e,t)=>{if(t.startsWith(`ssh://`)||!t.includes(`://`)&&/^[^/]*:/.test(t))return ni(e,t);if(!t.startsWith(`./`)&&!t.startsWith(`../`)){let e=mr.resolve(t);if(!(e instanceof ii))return null;try{let{owner:n,repo:r,host:i}=e.parseUrl(t);return{provider:e,owner:n,repo:r,host:i}}catch{return null}}let n=[e.owner,e.repo],r=t.endsWith(`/`)?t.slice(0,-1):t;for(;r.startsWith(`./`)||r.startsWith(`../`);)if(r.startsWith(`./`))r=r.slice(2);else{if(n.pop()===void 0)return null;r=r.slice(3)}n.push(...r.split(`/`));let i=_r(n);return i&&{...e,...i}},ii=class{async fetchConfig(e){let t=this.parseUrl(e),{owner:n,repo:r,branch:i,filePath:a,isRepoRoot:o}=t,s=t.host;console.log(`[GitHub] Starting fetch of ${n}/${r}`);let c=()=>({footprints:[],outlines:[],templates:[],pinnedCommits:new Map}),l=async(e,t,i,a,o,c)=>{let{footprints:l,outlines:u,templates:d,pinnedCommits:f}=e;try{let e=hr(await this.fetchFileContent(n,r,`.gitmodules`,i,s));for(let t of e)if(t.path.includes(a)||t.path.includes(o)&&G(`outlines`)||t.path.includes(c)&&G(`templates`)){let e=t.path.includes(o),i=t.path.includes(c),p=e?o:i?c:a,m=e?u:i?d:l,h=t.path.substring(t.path.indexOf(p)+p.length+1),g=ri({provider:this,owner:n,repo:r,host:s},t.url);if(!g){console.warn(`Skipped submodule ${t.path}: the app cannot read its URL`);continue}let _=t=>g.provider.fetchFootprintsFromDirectory(g.owner,g.repo,``,t,e?[`.js`,`.svg`]:[`.js`],g.host),v=f.get(t.path),y=[],b=`the listing of its folder gives no pinned commit`;if(v)try{y=await _(v),b=`no file loaded at its pinned commit ${v}`}catch(e){if(e instanceof q)throw e;b=e instanceof ur?`its repository has no commit ${v}`:`the read at its pinned commit ${v} failed with ${e}`}let x=``;if(y.length)x=`at its pinned commit ${v}`;else for(let e of[`main`,`master`])try{y=await _(e),x=`from its branch ${e}, because ${b}`;break}catch(n){if(n instanceof q)throw n;if(!(n instanceof ur)||e===`master`){console.warn(`Failed to fetch submodule footprints of ${t.path}`);break}}x&&console.log(`[GitHub] Read submodule ${t.path} ${x}`);let S=y.map(e=>({name:h?`${h}/${e.name}`:e.name,content:e.content}));m.push(...S)}}catch(e){if(e instanceof q)throw e}};if(!o){if(!a)throw Error(`Invalid URL. File path not specified.`);let e=await this.fetchFileContent(n,r,a,i,s);tr(e.length,!1);let t=a.split(`/`).pop()||``;if(t!==`config.yaml`&&t!==`config.yml`)return{config:e,footprints:[],outlines:[],templates:[],configPath:t};let o=c(),{footprints:u,outlines:d,templates:f,pinnedCommits:p}=o,m=a.substring(0,a.lastIndexOf(`/`)),h=m?`${m}/footprints`:`footprints`,g=m?`${m}/outlines`:`outlines`,_=m?`${m}/templates`:`templates`;try{let e=await this.fetchFootprintsFromDirectory(n,r,h,i,[`.js`],s,p);u.push(...e)}catch(e){if(e instanceof q)throw e}if(G(`outlines`))try{let e=await this.fetchFootprintsFromDirectory(n,r,g,i,[`.js`,`.svg`],s,p);d.push(...e)}catch(e){if(e instanceof q)throw e}if(G(`templates`))try{let e=await this.fetchFootprintsFromDirectory(n,r,_,i,[`.js`],s,p);f.push(...e)}catch(e){if(e instanceof q)throw e}return await l(o,m,i,h,g,_),{config:e,footprints:u,outlines:d,templates:f,configPath:t}}let u=async e=>{let t=c(),{footprints:i,outlines:a,templates:o,pinnedCommits:u}=t,d=``,f=``,p=!0;try{d=await this.fetchFileContent(n,r,`config.yaml`,e,s),f=``}catch(t){if(t instanceof q)throw t;try{d=await this.fetchFileContent(n,r,`config.yml`,e,s),f=``}catch(t){if(t instanceof q)throw t;try{d=await this.fetchFileContent(n,r,`ergogen/config.yaml`,e,s),f=`ergogen`}catch(t){if(t instanceof q)throw t;try{d=await this.fetchFileContent(n,r,`ergogen/config.yml`,e,s),f=`ergogen`}catch(t){if(t instanceof q)throw t;let{configYamls:i,anyYamls:a}=await this.bfsForYamlFiles(n,r,e,s),o=i[0]??a[0];if(o===void 0)throw Error(`No YAML configuration files found in repository`);d=await this.fetchFileContent(n,r,o,e,s),f=o.includes(`/`)?o.substring(0,o.lastIndexOf(`/`)):``,p=i.length>0}}}}if(tr(d.length,!1),!p)return{config:d,footprints:[],outlines:[],templates:[],configPath:f};let m=f?`${f}/footprints`:`footprints`,h=f?`${f}/outlines`:`outlines`,g=f?`${f}/templates`:`templates`;try{let t=await this.fetchFootprintsFromDirectory(n,r,m,e,[`.js`],s,u);i.push(...t)}catch(e){if(e instanceof q)throw e}if(G(`outlines`))try{let t=await this.fetchFootprintsFromDirectory(n,r,h,e,[`.js`,`.svg`],s,u);a.push(...t)}catch(e){if(e instanceof q)throw e}if(G(`templates`))try{let t=await this.fetchFootprintsFromDirectory(n,r,g,e,[`.js`],s,u);o.push(...t)}catch(e){if(e instanceof q)throw e}return await l(t,f,e,m,h,g),{config:d,footprints:i,outlines:a,templates:o,configPath:f}};if(i!==`main`)return await u(i);try{return await u(`main`)}catch(e){if(e instanceof q)throw e;return await u(`master`)}}async fetchFootprintsFromDirectory(e,t,n,r,i,a,o){let s=[],c=async l=>{try{let u=await this.listDirectory(e,t,l,r,a);for(let d of u){let u=d.path.startsWith(l)?d.path:l?`${l}/${d.path}`:d.path;if(d.type===`file`){if(i.some(e=>d.name.endsWith(e)))try{let i=await this.fetchFileContent(e,t,u,r,a),o=n?u.slice(n.length+1).replace(/\.[^/.]+$/,``):u.replace(/\.[^/.]+$/,``);console.log(`[GitHub] Loaded footprint: ${o}`),s.push({name:o,content:i})}catch(e){if(e instanceof q)throw e;let t=e;console.warn(`Failed to fetch file content: ${u}`,t.stack||t)}}else d.type===`dir`?await c(u):d.type===`submodule`&&o?.set(u,d.commit)}}catch(e){if(e instanceof q||l===n)throw e}};return await c(n),s}async bfsForYamlFiles(e,t,n,r){let i=[],a=[],o=[{path:``,depth:0}],s=new Set,c=0;for(;o.length>0&&c<ir;){let{path:l,depth:u}=o.shift();if(!s.has(l)){s.add(l);try{c++;let s=await this.listDirectory(e,t,l,n,r);for(let e of s)if(e.type===`file`){let t=e.name.toLowerCase();(t.endsWith(`.yaml`)||t.endsWith(`.yml`))&&!t.startsWith(`.`)&&t.replace(/\.(yaml|yml)$/,``)!==`metadata`&&t.replace(/\.(yaml|yml)$/,``)!==`virtual_env`&&(e.name===`config.yaml`||e.name===`config.yml`?i.push(e.path):a.push(e.path))}else e.type===`dir`&&u<ar&&(e.name.startsWith(`.`)||o.push({path:e.path,depth:u+1}));if(i.length>0)break;let d=o[0];if(a.length>0&&(!d||d.depth>u))break}catch(e){if(e instanceof q)throw e}}}return{configYamls:i,anyYamls:a}}},ai=(e,t)=>{if(!e)return{isLimitExceeded:!1,error:null};if(t.includes(`raw.githubusercontent.com`))return e.status===429?(console.warn(`[GitHub] Raw content rate limit exceeded (429). Please wait 30 minutes and try again.`),{isLimitExceeded:!0,error:`You've reached your hourly request allowance for loading content from GitHub. Please wait 30 minutes and try again.`}):{isLimitExceeded:!1,error:null};let n=e.headers?.get(`X-RateLimit-Limit`)||`unknown`,r=e.headers?.get(`X-RateLimit-Remaining`)||`unknown`,i=e.headers?.get(`X-RateLimit-Used`)||`unknown`,a=e.headers?.get(`X-RateLimit-Reset`)||`unknown`;if(console.log(`[GitHub Rate Limit] Limit: ${n}, Remaining: ${r}, Used: ${i}, Reset: ${a}`),e.status===429)return{isLimitExceeded:!0,error:lr(`api.github.com`,e)};if(e.status===403&&r===`0`)return console.warn(`[GitHub] Rate limit exceeded. Please wait and try again in about an hour.`),{isLimitExceeded:!0,error:`Cannot load from GitHub right now. You've used your hourly request allowance. Please wait about an hour and try again.`};if(r!==`unknown`&&n!==`unknown`){let e=parseInt(n),t=parseInt(r),i=(e-t)/e*100;if(i>=80&&t>0)return console.warn(`[GitHub] Approaching rate limit: ${i.toFixed(1)}% used`),{isLimitExceeded:!1,error:`Loading from GitHub may become unavailable soon. You've used most of your hourly request allowance. This will reset within an hour.`}}return{isLimitExceeded:!1,error:null}},oi=class extends ii{rateLimitWarning=null;parseUrl(e){let t=`main`,n,r=pr(e).pathname.split(`/`).filter(Boolean),[i,a]=r;if(!i||!a)throw Error(`Invalid GitHub URL. Must contain owner and repository.`);let o=a,s=r.length===2||r.length===4&&r[2]===`tree`;return s?r.length===4&&(t=r[3]??t):r[2]===`blob`||r[2]===`tree`?(t=r[3]??t,n=r.slice(4).join(`/`)):n=r.slice(2).join(`/`),o.endsWith(`.git`)&&(o=o.slice(0,-4)),{owner:i,repo:o,branch:t,filePath:n,isRepoRoot:s}}async fetchFileContent(e,t,n,r){let i=`https://raw.githubusercontent.com/${e}/${t}/${r}/${n}`,a=await fetch(i);if(this.checkRateLimits(a,i),!a.ok)throw Error(`Failed to fetch file content from GitHub: ${a.status}`);return await a.text()}async listDirectory(e,t,n,r){let i=`https://api.github.com/repos/${e}/${t}/contents/${n}?ref=${r}`,a=await fetch(i);if(this.checkRateLimits(a,i),!a.ok){let e=`Failed to list directory from GitHub: ${a.status}`;throw a.status===404?new ur(e):Error(e)}let o=await a.json(),s=[];if(Array.isArray(o))s=o;else if(o&&typeof o==`object`&&`tree`in o&&Array.isArray(o.tree))s=o.tree;else throw Error(`Target path is not a directory`);return s.map(e=>{let t=e.name||e.path.split(`/`).pop()||``;return e.type===`file`&&e.download_url===null?{name:t,path:e.path,type:`submodule`,commit:e.sha}:{name:t,path:e.path,type:e.type===`tree`?`dir`:e.type===`blob`?`file`:e.type}})}checkRateLimits(e,t){let n=ai(e,t);if(n.error&&!this.rateLimitWarning&&(this.rateLimitWarning=n.error),n.isLimitExceeded)throw new q(n.error||`Rate limit exceeded`)}async fetchConfig(e){this.rateLimitWarning=null;let t=await super.fetchConfig(e);return this.rateLimitWarning&&(t.rateLimitWarning=this.rateLimitWarning),t}};mr.register(new oi,[`github.com`,`www.github.com`]);var si=async e=>{let t=mr.resolve(e);if(!t)throw Error(`Unsupported repository provider URL`);return t.fetchConfig(e)};function ci(e){return e.get(`github`)||e.get(`codeberg`)||e.get(`forgejo`)||e.get(`gitea`)||null}var li=`Forgejo/Gitea requires a URL including the host (e.g., host/owner/repo)`;function ui(e,t){let n=t.trim();if(n.includes(`://`)||n.includes(`github.com`)||n.includes(`codeberg.org`))return{url:n};switch(e){case`github`:return{url:`https://github.com/${n}`};case`codeberg`:return{url:`https://codeberg.org/${n}`};case`forgejo`:{let e=n.split(`/`);return e.length>=2&&e[0]?.includes(`.`)?{url:`https://${n}`}:{error:li}}}}var di=class extends ii{parseUrl(e){let t=`main`,n,r=pr(e).pathname.split(`/`).filter(Boolean),[i,a]=r;if(!i||!a)throw Error(`Invalid Codeberg URL. Must contain owner and repository name.`);let o=a,s=r.length===2||r.length===5&&r[2]===`src`&&(r[3]===`branch`||r[3]===`commit`);return s?r.length===5&&(t=r[4]??t):r.length>=5&&r[2]===`src`&&(r[3]===`branch`||r[3]===`commit`)?(t=r[4]??t,n=r.slice(5).join(`/`)):n=r.slice(2).join(`/`),o.endsWith(`.git`)&&(o=o.slice(0,-4)),{owner:i,repo:o,branch:t,filePath:n,isRepoRoot:s}}async fetchFileContent(e,t,n,r){let i=`https://codeberg.org/api/v1/repos/${e}/${t}/raw/${n}?ref=${r}`,a=await fetch(i);if(a.status===429)throw new q(lr(`codeberg.org`,a));if(!a.ok)throw Error(`Failed to fetch file content from Codeberg API: ${a.status}`);return await a.text()}async listDirectory(e,t,n,r){let i=`https://codeberg.org/api/v1/repos/${e}/${t}/contents${n?`/${n}`:``}?ref=${r}`,a=await fetch(i);if(a.status===429)throw new q(lr(`codeberg.org`,a));if(!a.ok){let e=`Failed to list directory from Codeberg API: ${a.status}`;throw a.status===404?new ur(e):Error(e)}let o=await a.json();if(!Array.isArray(o))throw Error(`Target path is not a directory`);return o.map(e=>{let t=e.path||e.name;return e.type===`submodule`?{name:e.name,path:t,type:`submodule`,commit:e.sha}:{name:e.name,path:t,type:e.type}})}};mr.register(new di,[`codeberg.org`,`www.codeberg.org`]);var fi=new class extends ii{parseUrl(e){let t=`main`,n,r=!0,i=pr(e),a=i.origin,o=i.pathname.split(`/`).filter(Boolean),[s,c]=o;if(!s||!c)throw Error(`Invalid Forgejo/Gitea URL. Must contain owner and repository name.`);let l=c;return(r=o.length===2||o.length===5&&o[2]===`src`&&(o[3]===`branch`||o[3]===`commit`))?o.length===5&&(t=o[4]??t):o.length>=5&&o[2]===`src`&&(o[3]===`branch`||o[3]===`commit`)?(t=o[4]??t,n=o.slice(5).join(`/`)):n=o.slice(2).join(`/`),l.endsWith(`.git`)&&(l=l.slice(0,-4)),{owner:s,repo:l,branch:t,filePath:n,isRepoRoot:r,host:a}}async fetchFileContent(e,t,n,r,i){let a=`${i}/api/v1/repos/${e}/${t}/raw/${n}?ref=${r}`,o=await fetch(a);if(o.status===429)throw new q(lr(new URL(i).host,o));if(!o.ok)throw Error(`Failed to fetch file content from Gitea/Forgejo API: ${o.status}`);return await o.text()}async listDirectory(e,t,n,r,i){let a=`${i}/api/v1/repos/${e}/${t}/contents${n?`/${n}`:``}?ref=${r}`,o=await fetch(a);if(o.status===429)throw new q(lr(new URL(i).host,o));if(!o.ok){let e=`Failed to list directory from Gitea/Forgejo API: ${o.status}`;throw o.status===404?new ur(e):Error(e)}let s=await o.json();if(!Array.isArray(s))throw Error(`Target path is not a directory`);return s.map(e=>{let t=e.path||e.name;return e.type===`submodule`?{name:e.name,path:t,type:`submodule`,commit:e.sha}:{name:e.name,path:t,type:e.type}})}};mr.register(fi);var pi=({processInjectionsWithConflictResolution:e,setError:t,showAddressError:n})=>{let[r,i]=A.useState(!1),a=A.useRef(!1);return A.useEffect(()=>{let r=e=>{H(e instanceof Error?e:String(e),!1,`repository_load`,`REPOSITORY_LOAD_FAILED`),n(`Failed to load from remote repository: ${e instanceof Error?e.message:String(e)}`)};a.current||(a.current=!0,(async()=>{let a=new URLSearchParams(window.location.search),o=a.get(`github`),s=a.get(`codeberg`),c=ci(a);if(c){if(s&&!s.includes(`codeberg.org`))c=`https://codeberg.org/${s}`;else if(o&&!o.includes(`github.com`))c=`https://github.com/${o}`;else if(!o&&!s){let e=ui(`forgejo`,c);if(`error`in e){n(e.error),H(e.error,!1,`repository_load`,`REPOSITORY_LOAD_FAILED`);return}c=e.url}i(!0),console.log(`[useConfigLoader] Loading from URL parameter:`,c);try{let n=await si(c);console.log(`[useConfigLoader] Fetch result:`,{configLength:n.config.length,footprintsCount:n.footprints.length,outlinesCount:n.outlines.length,configPath:n.configPath,rateLimitWarning:n.rateLimitWarning}),n.rateLimitWarning&&t(n.rateLimitWarning),await e(nr(n.footprints,n.outlines,n.templates),n.config)}catch(e){r(e)}finally{i(!1)}}})().catch(r))},[e,t,n]),{isLoading:r}},mi=`background-preview-`,hi=(e,t,n,r)=>JSON.stringify([e,t,n,r]),gi=(e,t,n,r)=>{if(!n)return!1;let i=e.active?.requestKey??e.settledRequestKey;return i===t||r!==void 0&&i===r},_i=(e,t)=>{e.version+=1;let n={requestId:`${t.isManual?`ergogen-manual`:`ergogen-generate`}-${e.version}-${t.now??Date.now()}`,version:e.version,targetConfigId:t.targetConfigId,requestKey:t.requestKey,isManual:t.isManual};return e.active=n,e.settledVersion=null,e.settledRequestKey=null,n},ea=(e,t)=>{let n=(e=>!e||!e.startsWith(mi)?null:e.slice(19))(t.requestId);if(n!==null)return{kind:`background-preview`,configId:n};if(!e.active||t.requestId!==e.active.requestId)return{kind:`stale`};let r=e.active;return e.active=null,t.type===`error`?(e.settledVersion=null,e.settledRequestKey=null,{kind:`active-error`,isManual:r.isManual}):t.type===`success`?(e.settledVersion=r.version,e.settledRequestKey=r.requestKey,{kind:`active-success`,version:r.version,targetConfigId:r.targetConfigId,isManual:r.isManual}):(e.settledVersion=null,e.settledRequestKey=null,{kind:`active-unknown`,isManual:r.isManual})},ta=e=>{e.active=null,e.settledVersion=null,e.settledRequestKey=null},na=e=>{e.version+=1,e.active=null,e.settledVersion=null,e.settledRequestKey=null},ra=class extends Error{name=`AutorouteFailure`;reason;constructor(e,t){super(t),this.reason=e}},ia=e=>e instanceof ra&&(e.reason===`unsupported_board`||e.reason===`parse_error`)?`AUTOROUTING_BOARD_INVALID`:`AUTOROUTING_FAILED`,aa=2e4,oa=`The autorouter reads only KiCad 8 boards. Please add "template: kicad8" to your PCB definition.`,sa=({name:e,message:t,code:n})=>e===`KicadPcbError`&&n===`kicad-version-unsupported`?new ra(`unsupported_board`,oa):new ra(e===`UnsupportedBoardError`?`unsupported_board`:e===`KicadPcbError`||e===`DsnParseError`||e===`ExtraRulesError`?`parse_error`:`unknown`,t),ca=(e,t,n,r,i)=>new Promise((a,o)=>{let s=new AbortController,c={signal:s.signal},l=()=>{s.abort(),i()},u=e=>{l(),o(e)},d=()=>u(new ra(`worker_crash`,`The autorouter stopped unexpectedly.`));e.addEventListener(`message`,e=>{let n=e.data;n.id===t.id&&(n.type===`progress`?r?.(n.progress):n.type===`success`?(l(),a(n.result)):u(sa(n.error)))},c),e.addEventListener(`error`,d,c),e.addEventListener(`messageerror`,d,c);for(let e of n.cancel)e.addEventListener(`abort`,()=>u(e.reason),c);n.timeout.addEventListener(`abort`,()=>u(new ra(`timeout`,`Routing did not finish within ${t.settings.timeLimitSeconds} seconds.`)),c);try{e.postMessage(t)}catch(e){u(e)}}),la=({createWorker:e=ae,watchdog:t=e=>AbortSignal.timeout(e)}={})=>{let n,r=1;return{routePcb:async(i,{settings:a,signal:o,onProgress:s})=>{if(n)throw new ra(`unknown`,`Another board is still being routed.`);o?.throwIfAborted();let c=e();if(!c)throw new ra(`unavailable`,`This browser cannot start the autorouter.`);let l=new AbortController;n=l;let u=!1,d=()=>{u||(u=!0,c.terminate(),n===l&&(n=void 0))},f=performance.now();try{return{...await ca(c,{type:`route`,id:r++,pcb:i,settings:a},{cancel:o?[o,l.signal]:[l.signal],timeout:t(a.timeLimitSeconds*1e3+aa)},s,d),durationMs:performance.now()-f}}finally{d()}},dispose:()=>n?.abort()}},ua=20240108,da=`_routed`,J=e=>{let t=e.match(/\(version\s+"?(\d+)"?\s*\)/);return t?Number(t[1]):null},fa=(e,t,n)=>{if(e.startsWith(`_`)||e.endsWith(da)||Object.hasOwn(t,e))return`none`;let r=J(n);return r!==null&&r>=ua?`eligible`:`unsupported`},pa=(e,t,n)=>fa(e,t,n)===`eligible`,ma=(e,t)=>{if(!t(e))return e;let n=2;for(;t(`${e}_${n}`);)n++;return`${e}_${n}`},ha=(e,t,n,r)=>{let i=[...Object.values(n),...Object.values(r)].find(t=>t.sourceName===e);return i?i.routedName:ma(`${e}${da}`,e=>t.includes(e)||Object.hasOwn(n,e)||Object.hasOwn(r,e))},ga=(e,t)=>{let n=Object.values(t);if(n.length===0)return{results:e,routedExposedNames:{}};let r=e?.pcbs??{},i=new Set([...Object.keys(r),...n.map(e=>e.routedName)]),a={};for(let e of n){if(!Object.hasOwn(r,e.routedName)){a[e.routedName]=e.routedName;continue}let t=ma(e.routedName,e=>i.has(e));i.add(t),a[e.routedName]=t}let o={},s=e=>{let t=a[e.routedName];t!==void 0&&(o[t]=e.pcb)};for(let[e,t]of Object.entries(r)){o[e]=t;for(let t of n)t.sourceName===e&&s(t)}for(let e of n)Object.hasOwn(r,e.sourceName)||s(e);let c={},l={};for(let e of n)c[e.sourceName]=e.dsn,l[e.sourceName]=e.ses;return{results:{...e,pcbs:o,pcbDsns:c,pcbSess:l},routedExposedNames:a}},Y=e=>e.replace(/"(?:[^"\\]|\\.)*"|\((uuid|tstamp)\s+(?:"[^"]*"|[^\s()"]+)\s*\)|\((date)\s+"\d{4}-\d{2}-\d{2}"\s*\)/g,(e,t,n)=>t||n?`(${t??n})`:e),_a=new WeakMap,eo=(e,t)=>{let n=e.sourcePcb;if(t===n)return!0;let r=_a.get(e);if(r?.current===t&&r.source===n)return r.matches;let i=Y(t)===Y(n);return _a.set(e,{current:t,source:n,matches:i}),i},to=(e,t,n)=>{if(t&&!Object.hasOwn(t,e.sourceName))return`orphaned`;if(n!==e.settingsKey)return`stale`;let r=t?.[e.sourceName];return r===void 0||eo(e,r)?`fresh`:`stale`},no=e=>`${e} has no connections left to route.`,X=e=>e===1?`1 connection is still unrouted`:`${e} connections are still unrouted`,ro=(e,t)=>{let n=`Finish ${e.unrouted===1?`it`:`them`} in KiCad.`;return e.stoppedBy===`time`?`Autorouting of ${e.sourceName} stopped after ${t} seconds and delivered the best partial result (${X(e.unrouted)}). ${n}`:`${e.routedName}.kicad_pcb is partially routed: ${X(e.unrouted)}. ${n}`},io={offline:`You appear to be offline, and the autorouter needs a connection the first time it runs.`,reload:`If a new version of the app was released, reload the page and try again.`},ao=(e,t,n)=>{let r=n?` ${io[n]}`:``;return`Autorouting of ${e} failed: ${t.replace(/\.$/,``)}.${r} Your other outputs are unaffected.`},oo=`byConfig`,so=3e3,co=e=>typeof e==`object`&&!!e&&!Array.isArray(e),lo=e=>typeof e==`string`&&e.length>0&&e!==`__proto__`,uo=e=>co(e)&&lo(e.sourceName)&&lo(e.routedName)&&typeof e.pcb==`string`&&typeof e.sourcePcb==`string`&&typeof e.dsn==`string`&&typeof e.ses==`string`&&typeof e.settingsKey==`string`&&(e.status===`complete`||e.status===`partial`)&&(e.stoppedBy===`converged`||e.stoppedBy===`passes`||e.stoppedBy===`effort`||e.stoppedBy===`time`)&&typeof e.unrouted==`number`&&Number.isSafeInteger(e.unrouted)&&e.unrouted>=0&&typeof e.durationMs==`number`&&Number.isFinite(e.durationMs)&&e.durationMs>=0,fo=e=>{let t={};if(!co(e))return t;for(let[n,r]of Object.entries(e))uo(r)&&r.routedName===n&&(t[n]=r);return t},po=async(e,t,n=AbortSignal.timeout(so))=>{try{return!n.aborted&&await new Promise(r=>{let i=indexedDB.open(`ergogen:routed-pcbs`,1),a=!1,o=e=>{a||(a=!0,n.removeEventListener(`abort`,s),r(e))},s=()=>o(!1);n.addEventListener(`abort`,s,{once:!0}),i.addEventListener(`blocked`,s),i.onerror=s,i.onupgradeneeded=()=>i.result.createObjectStore(oo),i.onsuccess=()=>{let n=i.result;try{if(a)return;let r=n.transaction(oo,e);r.oncomplete=()=>o(!0),r.onabort=s,t(r.objectStore(oo))}catch{s()}finally{n.close()}}})}catch{return!1}},mo=new WeakMap,ho=()=>{try{if(typeof indexedDB!=`object`||indexedDB===null)return null;let e=mo.get(indexedDB);return e||(e=new Map,mo.set(indexedDB,e)),e}catch{return null}},go=(e,t)=>{let n=ho();if(!n)return po(`readwrite`,t).then(()=>void 0);let r=n.get(e),i=(async()=>{r&&await r,await po(`readwrite`,t)})(),a=i.catch(()=>void 0);return n.set(e,a),a.finally(()=>{n.get(e)===a&&n.delete(e)}),i},_o=async e=>{let t=Object.create(null);if(!e.length)return t;let n=ho();if(!n)return{};let r=AbortSignal.timeout(so),i=e.map(e=>n.get(e)).filter(e=>e!==void 0);return i.length&&!await((e,t)=>t.aborted?Promise.resolve(!1):new Promise(n=>{let r=!1,i=e=>{r||(r=!0,t.removeEventListener(`abort`,a),n(e))},a=()=>i(!1);t.addEventListener(`abort`,a,{once:!0}),Promise.all(e).then(()=>i(!0),()=>i(!0))}))(i,r)?{}:await po(`readonly`,n=>{for(let r of e){let e=n.get(r);e.onsuccess=()=>{let n=fo(e.result);Object.keys(n).length&&(t[r]=n)}}},r)?t:{}},es=async e=>(await _o([e]))[e]??{},ts=async(e,t)=>{await go(e,n=>n.put(t,e))},ns=async e=>{await go(e,t=>t.delete(e))},rs={trackWidthMm:.15,clearanceMm:.2,viaDiameterMm:.56,viaDrillMm:.3,edgeClearanceMm:.2,holeClearanceMm:.2,minNeckWidthMm:.15,minTrackWidthMm:.1,minClearanceMm:.1,minViaDiameterMm:.25,minViaDrillMm:.15,extraRulesJson:``,maxPasses:200,timeLimitSeconds:300,seed:1},is=[`trackWidthMm`,`clearanceMm`,`viaDiameterMm`,`viaDrillMm`,`edgeClearanceMm`,`holeClearanceMm`,`minNeckWidthMm`,`minTrackWidthMm`,`minClearanceMm`,`minViaDiameterMm`,`minViaDrillMm`],as={maxPasses:{min:1,max:2e3},timeLimitSeconds:{min:10,max:1800},seed:{min:0,max:2**53-1}},os=e=>Math.round(e*1e3),ss=e=>typeof e==`object`&&!!e&&!Array.isArray(e),cs=(e,t)=>{if(typeof e!=`number`||!Number.isFinite(e))return rs[t];let{min:n,max:r}=as[t];return Math.min(r,Math.max(n,Math.round(e)))},ls=e=>{let t=ss(e)?e:{},n=Object.fromEntries(is.map(e=>[e,((e,t)=>typeof e==`number`&&Number.isFinite(os(e))&&os(e)>=1?e:rs[t])(t[e],e)]));return os(n.viaDrillMm)>=os(n.viaDiameterMm)&&(n.viaDiameterMm=rs.viaDiameterMm,n.viaDrillMm=rs.viaDrillMm),os(n.minViaDrillMm)>=os(n.minViaDiameterMm)&&(n.minViaDiameterMm=rs.minViaDiameterMm,n.minViaDrillMm=rs.minViaDrillMm),n.minNeckWidthMm=Math.min(n.minNeckWidthMm,n.trackWidthMm),{...n,extraRulesJson:typeof t.extraRulesJson==`string`?t.extraRulesJson:``,maxPasses:cs(t.maxPasses,`maxPasses`),timeLimitSeconds:cs(t.timeLimitSeconds,`timeLimitSeconds`),seed:cs(t.seed,`seed`)}},us=e=>{if(e.trim()===``)return{};let t;try{t=JSON.parse(e)}catch(e){return{error:`The advanced rules are not valid JSON: ${e instanceof Error?e.message:String(e)}`}}return ss(t)?{rules:t}:{error:`The advanced rules must be a JSON object.`}},ds=e=>JSON.stringify(Object.fromEntries(Object.keys(rs).map(t=>[t,e[t]]))),fs=`ergogen:config`,ps=`ergogen:multi-config`,ms=`LOCAL_STORAGE_CONFIG`,hs=5e3,gs=e=>!e||!Array.isArray(e)?e:e.filter(e=>{if(!Array.isArray(e)||e.length!==3)return!0;let[t]=e;return!(t===`outline`&&!G(`outlines`)||t===`template`&&!G(`templates`))}),_s=e=>{if(!e||!Array.isArray(e))return null;let t=e.some(e=>Array.isArray(e)&&e[0]===`outline`),n=e.some(e=>Array.isArray(e)&&e[0]===`template`),r=t&&!G(`outlines`),i=n&&!G(`templates`);if(r||i){let e=[];return r&&e.push(`outlines`),i&&e.push(`templates`),`Custom ${e.join(` and `)} were skipped because the respective feature flags are disabled in settings.`}return null},ec=e=>{if(!e||typeof e!=`object`||!e.pcbs||typeof e.pcbs!=`object`)return null;let t=e.pcbs;for(let e of Object.values(t))if(e&&typeof e==`object`&&(!e.template||e.template===`kicad5`)){let t=e.footprints;if(t&&typeof t==`object`){for(let e of Object.values(t))if(e&&typeof e==`object`&&typeof e.what==`string`&&e.what.startsWith(`ceoloide`))return`KiCad 5 is deprecated. Please add "template: kicad8" to your PCB definitions to avoid errors when opening PCB files with KiCad 8 or newer.`}}return null},tc=e=>e?.getRealtimeConfigInput?.()??e?.configInput??``,nc=`Legacy Config`,rc=`Legacy Config (older)`,ic=()=>({version:2,activeConfigId:null,configs:[]}),ac=(e,t)=>{if(!e)return{container:ic()};try{let n=JSON.parse(e);if(n&&typeof n.version==`number`){let e=(n.configs||[]).map(e=>({...e,createdAt:e.createdAt||t,updatedAt:e.updatedAt||t}));return{container:{...n,configs:e}}}}catch(e){return{container:ic(),readError:e}}return{container:ic()}},oc=e=>{if(e===null)return``;let t;try{t=JSON.parse(e)}catch{return e}return typeof t==`string`?t:e},sc=e=>e.trim()===``,cc=(e,t,n)=>{let{container:r,readError:i}=ac(e.multiConfig,t),a=oc(e.legacyConfig),o=oc(e.singleConfig),s=sc(o)?a:o;if(sc(s))return{container:r,stored:e,readError:i};let c=r.configs.some(e=>e.name===nc),l=new Set(r.configs.map(e=>e.name)),u=(e,r)=>{let i=e;for(let t=2;l.has(i);t++)i=`${e} ${t}`;return l.add(i),{id:n(),name:i,config:r,createdAt:t,updatedAt:t}},d=[{name:rc,text:a===s?``:a},{name:nc,text:s}].filter(({text:e})=>!sc(e)&&!(e=>c&&r.configs.some(t=>t.config===e))(e)).map(({name:e,text:t})=>u(e,t)),f={...e,legacyConfig:null,singleConfig:null},p=d.at(-1);if(!p)return{container:r,stored:f,readError:i};let m={version:2,activeConfigId:c?r.activeConfigId:p.id,configs:[...r.configs,...d]};return{container:m,stored:{...f,multiConfig:JSON.stringify(m)},readError:i}},Z=m(),lc=(e,t)=>{if(typeof window>`u`)return t;try{let n=localStorage.getItem(e);return n===null?t:JSON.parse(n)}catch{return t}},uc=()=>({debug:lc(`ergogen:config:debug`,!1),autoGen:lc(`ergogen:config:autoGen`,!0),autoGen3D:lc(`ergogen:config:autoGen3D`,!0),kicanvasPreview:lc(`ergogen:config:kicanvasPreview`,!0),stlPreview:lc(`ergogen:config:stlPreview`,!0),autorouting:lc(`ergogen:config:autorouting`,!1),sendUsageMetrics:at()}),dc=A.createContext(null),fc=()=>typeof window<`u`&&window.crypto&&window.crypto.randomUUID?window.crypto.randomUUID():`xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx`.replace(/[xy]/g,e=>{let t=Math.random()*16|0;return(e===`x`?t:t&3|8).toString(16)}),pc=(e,t)=>{let n=0;for(let r of e){let e=r.name.match(t)?.[1];if(e){let t=parseInt(e,10);!isNaN(t)&&t>n&&(n=t)}}return n+1},mc=`ergogen:deleted-config`,hc=e=>H(e instanceof Error?e:String(e),!1,`config_storage`,`CONFIG_STORAGE_FAILED`),gc=e=>{try{let t=localStorage.getItem(mc),n={version:1,configs:[]};if(t){let e=JSON.parse(t);e&&Array.isArray(e.configs)&&(n.configs=e.configs,e.version!==void 0&&(n.version=e.version))}let r={...e,deletedAt:new Date().toISOString()};n.configs.push(r),localStorage.setItem(mc,JSON.stringify(n))}catch(e){hc(e)}},_c=()=>{try{let e=localStorage.getItem(mc);if(!e)return;let t=JSON.parse(e);if(!t||!Array.isArray(t.configs))return;let n=t.configs,r=Date.now();n=n.filter(e=>{let t=new Date(e.deletedAt).getTime();return r-t<=7776e6}),n.length>100&&(n.sort((e,t)=>new Date(e.updatedAt).getTime()-new Date(t.updatedAt).getTime()),n=n.slice(n.length-100));let i={version:t.version||1,configs:n};localStorage.setItem(mc,JSON.stringify(i))}catch(e){hc(e)}},el=e=>{if(!e)return;let t=``;if(typeof e==`string`)t=e;else if(Array.isArray(e))t=e.join(``);else return;return t=t.replace(/width="[^"]+"/,`width="284px"`).replace(/height="[^"]+"/,`height="134px"`),t=t.replace(/<svg/,`<svg style="background-color: rgb(51,51,51);"`),t=t.replaceAll(/stroke="#000"/g,`stroke="#AAA"`),t=t.replaceAll(/stroke:#000/g,`stroke:#AAA`)},tl=(e,t,n=2)=>{if(typeof window>`u`)return;let r={version:n,activeConfigId:t,configs:e};localStorage.setItem(ps,JSON.stringify(r))},nl=()=>{if(typeof window>`u`)return{version:2,activeConfigId:null,configs:[]};let e={multiConfig:localStorage.getItem(ps),legacyConfig:localStorage.getItem(ms),singleConfig:localStorage.getItem(fs)},t=cc(e,new Date().toISOString(),fc);t.readError&&hc(t.readError);let n=[[ps,`multiConfig`],[ms,`legacyConfig`],[fs,`singleConfig`]];for(let[r,i]of n){let n=t.stored[i];n!==e[i]&&(n===null?localStorage.removeItem(r):localStorage.setItem(r,n))}return t.container},rl=({initialInjectionInput:e,hashError:t,autorouterFactory:n=la,children:r})=>{let[i]=A.useState(()=>{if(typeof window>`u`)return!1;let e=localStorage.getItem(ms),t=localStorage.getItem(fs);return!!(e||t)}),[a]=A.useState(()=>{if(typeof window>`u`)return 2;let e=localStorage.getItem(ps);if(e)try{let t=JSON.parse(e);if(t&&typeof t.version==`number`)return t.version}catch(e){console.warn(`Failed to parse loaded version:`,e)}return 1}),[o]=A.useState(()=>nl()),[s,c]=A.useState(()=>o.configs),[l,u]=A.useState(()=>o.activeConfigId),[d,f]=A.useState(!1),[p,m]=A.useState(null),[h,g]=A.useState(()=>{if(o.activeConfigId){let e=o.configs.find(e=>e.id===o.activeConfigId);return e?e.config:``}return``}),_=A.useRef(s),v=A.useRef(l),b=A.useRef(d),x=A.useRef(p),S=A.useRef(h),[C,w]=A.useState(0),T=A.useRef(0),E=A.useCallback(()=>{T.current+=1,w(T.current)},[]),D=A.useCallback(()=>T.current,[]);A.useEffect(()=>{_.current=s},[s]),A.useEffect(()=>{v.current=l,b.current=d},[l,d]),A.useEffect(()=>{x.current=p},[p]),A.useEffect(()=>{S.current=h},[h]);let O=A.useRef(h);A.useEffect(()=>{O.current=h},[h]);let ee=A.useCallback(e=>{O.current=e},[]),te=A.useCallback(()=>O.current,[]),ae=A.useRef(void 0),j=A.useRef(null),M=A.useRef(null),N=A.useCallback(()=>{M.current&&=(clearTimeout(M.current.timeoutId),null)},[]),se=A.useCallback(()=>{let e=M.current;e&&(N(),V(e.name,e.payload))},[N]),ce=A.useCallback(()=>{if(se(),j.current){let{timeoutId:e,payload:t,configId:n}=j.current;clearTimeout(e),V(`keyboard_generated`,t),ae.current=n,j.current=null}},[se]),P=A.useCallback(()=>{ae.current=void 0,se(),j.current&&=(clearTimeout(j.current.timeoutId),null)},[se]),[F,le]=y(`ergogen:injection`,e),[ue,I]=A.useState(null),[de,fe]=A.useState(null),[pe,me]=A.useState(null),[he,ge]=A.useState(null),[_e,L]=A.useState(null),et=A.useRef(_e);et.current=_e;let[tt,nt]=A.useState(0),R=A.useRef({version:0,active:null,settledVersion:null,settledRequestKey:null}),rt=A.useRef(null),[it,st]=A.useState({}),z=A.useRef(it),[lt,ut]=A.useState({}),B=A.useRef(lt),[dt,ft]=A.useState({}),pt=A.useRef(null),mt=A.useRef([]),ht=A.useRef(new Map),gt=A.useRef(!1),_t=A.useRef(0),en=A.useRef(null),tn=A.useCallback(()=>{_t.current+=1,en.current=null,mt.current=[],gt.current=!1;for(let e of ht.current.values())e.abort();ht.current.clear(),z.current={},st({}),B.current={},ut({}),ft({})},[]),nn=A.useCallback(()=>{rt.current?.cancel(),na(R.current),L(null),J(!1),X(!1),tn()},[tn]),[rn,an]=y(`ergogen:settings`,uc()),W=rn?.debug??!1,sn=rn?.autoGen??!0,cn=rn?.autoGen3D??!0,ln=rn?.kicanvasPreview??!0,un=rn?.stlPreview??!0,fn=A.useRef(un);fn.current=un;let[pn,mn]=A.useState(at),hn=A.useRef(rn);hn.current=rn;let gn=A.useRef(sn);gn.current=sn;let G=A.useRef(pn);G.current=pn;let K=A.useCallback(e=>{let t=e(hn.current||uc());hn.current=t,an(t)},[an]),_n=A.useCallback(e=>{K(t=>{let n=typeof e==`function`?e(t.debug):e;return{...t,debug:n}})},[K]),er=A.useCallback(e=>{K(t=>{let n=typeof e==`function`?e(t.autoGen):e;return{...t,autoGen:n}})},[K]),tr=A.useCallback(e=>{K(t=>{let n=typeof e==`function`?e(t.autoGen3D):e;return{...t,autoGen3D:n}})},[K]),nr=A.useCallback(e=>{K(t=>{let n=typeof e==`function`?e(t.kicanvasPreview):e;return{...t,kicanvasPreview:n}})},[K]),rr=A.useCallback(e=>{K(t=>{let n=typeof e==`function`?e(t.stlPreview):e;return{...t,stlPreview:n}})},[K]),ir=rn?.autorouting??!1,ar=rn?.autoroutingSettings,q=A.useMemo(()=>ls(ar),[ar]),or=_t.current;A.useEffect(()=>{if(!ir||d||!l)return;let e=z.current;if(Object.keys(e).length)return;let t=es(l).then(t=>{or===_t.current&&l===v.current&&e===z.current&&Object.keys(t).length&&(z.current=t,st(t))});return en.current=t,()=>{en.current=null}},[l,ir,d,or]);let sr=A.useCallback(e=>{z.current=e,st(e);let t=v.current;t&&!b.current&&(Object.keys(e).length?ts(t,e):ns(t))},[]),cr=A.useCallback(e=>{let t=hn.current||uc(),n=typeof e==`function`?e(t.autorouting??!1):e;K(e=>({...e,autorouting:n})),n||tn()},[K,tn]),lr=A.useCallback(e=>{K(t=>({...t,autoroutingSettings:ls(e)}))},[K]),ur=A.useCallback(()=>{K(e=>({...e,autoroutingSettings:{...rs}}))},[K]),dr=A.useCallback((e,t)=>{ft(n=>{if(t!==null)return{...n,[e]:t};if(!Object.hasOwn(n,e))return n;let{[e]:r,...i}=n;return i})},[]),fr=A.useCallback((e,t)=>{let n=B.current[e];n&&(B.current={...B.current,[e]:{...n,...t}},ut(B.current))},[]),pr=A.useCallback(e=>{if(!Object.hasOwn(B.current,e))return;let{[e]:t,...n}=B.current;B.current=n,ut(n)},[]),mr=A.useCallback(async(e,t)=>{let{sourceName:r,routedName:i}=e,a=new AbortController;ht.current.set(i,a),fr(i,{state:`routing`});let o=()=>t===_t.current&&!a.signal.aborted;try{pt.current??=n();let t=await pt.current.routePcb(e.sourcePcb,{settings:e.settings,signal:a.signal,onProgress:({phase:e,pass:t,conflicts:n,netsRouted:r,netsTotal:a})=>{let s={phase:e,pass:t,conflicts:n,netsRouted:r,netsTotal:a},c=B.current[i],l=Object.keys(s).some(e=>c?.[e]!==s[e]);o()&&l&&fr(i,s)}});if(en.current&&await en.current,!o())return;if(pr(i),t.pcb===e.sourcePcb){dr(r,no(r));return}let s={sourceName:r,routedName:i,pcb:t.pcb,dsn:t.dsn,ses:t.ses,sourcePcb:e.sourcePcb,settingsKey:e.settingsKey,status:t.status,unrouted:t.unrouted,stoppedBy:t.stoppedBy,durationMs:t.durationMs},c={};for(let[e,t]of Object.entries(z.current))t.sourceName!==r&&(c[e]=t);c[i]=s,sr(c),V(`autorouting_completed`,{duration_ms:Math.round(t.durationMs),status:t.status,nets_total:t.netsTotal,unrouted:t.unrouted,stopped_by:t.stoppedBy}),dr(r,t.status===`partial`?ro(s,e.settings.timeLimitSeconds):null)}catch(e){if(!o())return;pr(i);let t=e instanceof ra?e.reason:`unknown`;if(V(`autorouting_failed`,{reason:t}),t===`no_nets`){dr(r,no(r));return}let n=e instanceof Error?e.message:String(e);H(n,!1,`autorouter`,ia(e));let a=typeof navigator<`u`&&navigator.onLine===!1?`offline`:`reload`;dr(r,ao(r,n,t===`worker_crash`?a:void 0))}finally{ht.current.get(i)===a&&ht.current.delete(i)}},[n,fr,pr,dr,sr]),hr=A.useCallback(async()=>{if(gt.current)return;gt.current=!0;let e=_t.current;for(;e===_t.current;){let t=mt.current.shift();if(t===void 0)break;let n=B.current[t];n&&await mr(n,e)}e===_t.current&&(gt.current=!1)},[mr]),gr=A.useCallback(e=>{if(!(hn.current?.autorouting??!1))return;let t=et.current?.pcbs,n=t?.[e];if(typeof n!=`string`||!pa(e,z.current,n))return;let r=B.current;if(Object.values(r).some(t=>t.sourceName===e))return;let i=ls(hn.current?.autoroutingSettings),a=ha(e,Object.keys(t??{}),z.current,r);dr(e,null),B.current={...r,[a]:{sourceName:e,routedName:a,sourcePcb:n,settings:i,settingsKey:ds(i),state:`queued`}},ut(B.current),mt.current.push(a),hr()},[hr,dr]),_r=A.useCallback(e=>{(hn.current?.autorouting??!1)&&(mt.current=mt.current.filter(t=>t!==e),ht.current.get(e)?.abort(),pr(e))},[pr]),ei=A.useCallback(e=>{if(!(hn.current?.autorouting??!1)||!Object.hasOwn(z.current,e))return;let{[e]:t,...n}=z.current;sr(n),t&&dr(t.sourceName,null)},[sr,dr]),ti=A.useCallback(()=>ft({}),[]),{results:ni,routedExposedNames:ri}=A.useMemo(()=>ga(_e,it),[_e,it]),ii=Object.keys(lt).length>0,ai=Object.values(dt).join(`
`)||null,oi=A.useCallback((e,t,n)=>{if(N(),n||!gn.current){V(e,t);return}let r=setTimeout(()=>{M.current=null,V(e,t)},hs);M.current={name:e,payload:t,timeoutId:r}},[N]),si=A.useCallback(e=>{let t=typeof e==`function`?e(G.current):e;G.current=t,ot(t),mn(t),K(e=>({...e,sendUsageMetrics:t}))},[K]);A.useEffect(()=>{ct()},[pn]);let[li,ui]=A.useState(!1),[di,fi]=A.useState(!1),[mi,aa]=A.useState(!1),[oa,sa]=A.useState(!0),[ca,ua]=A.useState(!0),[da,J]=A.useState(!1),[fa,ma]=A.useState(!1),Y=A.useRef(null),_a=A.useRef(null),eo=A.useRef(!1),[to,X]=A.useState(!1),io=A.useRef(!0),oo=A.useRef(null);A.useEffect(()=>{_c()},[]),A.useEffect(()=>{t&&I(t)},[t]);let so=A.useRef(null),co=A.useCallback(e=>{so.current=e,I(e)},[]),lo=A.useCallback(()=>{so.current=null,I(null)},[]),uo=A.useCallback(()=>fe(null),[]),fo=A.useCallback(()=>me(null),[]),po=A.useCallback(()=>ge(null),[]),mo=A.useCallback(e=>{let t=e.data;((e,t)=>e.active===null&&e.settledVersion!==null&&t===e.settledVersion)(R.current,t.configVersion)&&(t.type===`error`?(H(t.error||`Unknown worker error`,!1,`jscad_worker`,`STL_CONVERSION_FAILED`),X(!1),J(!1)):t.type===`success`&&t.results&&(L(t.results),nt(e=>e+1),X(!1),J(!1)))},[]),ho=A.useRef(mo);ho.current=mo;let go=A.useCallback(()=>{_a.current&&=(_a.current.terminate(),null);let e=ie();return e?(eo.current=!1,e.onmessage=e=>ho.current(e),e.onerror=t=>{e.terminate(),_a.current===e&&(_a.current=null),eo.current=!0,X(!1),J(!1),H(t.message||`Worker crash`,!1,`jscad_worker`,`STL_WORKER_FAILED`)},_a.current=e):H(`The browser cannot start a worker`,!1,`jscad_worker`,`STL_WORKER_FAILED`),e},[]),_o=A.useCallback(e=>{let t=e.data,n=ea(R.current,t);if(n.kind===`background-preview`){let e=n.configId;if(t.type===`success`&&t.results){let n=t.results,r=el(n.outlines?.preview?.svg||n.demo?.svg);r&&c(t=>{let n=t.map(t=>t.id===e?{...t,previewSvg:r}:t);return tl(n,v.current,2),n})}else t.type===`error`&&console.warn(`Background generation failed for config ${e}:`,t.error)}else if(n.kind!==`stale`){if(n.kind===`active-error`){let e=t.type===`error`&&t.error||`Unknown worker error`,r=t.type===`error`?t.code:`UNCLASSIFIED`;H(e,!1,`ergogen_worker`,r),I(e),J(!1),X(!1),oi(`generation_failed`,{error_code:r,error_kind:oe[r].kind,stored_configs_count:_.current.length,trigger:n.isManual?`manual`:`auto`},n.isManual)}else if(n.kind===`active-success`){if(t.type===`success`&&t.warnings&&t.warnings.length>0&&fe(e=>(e?e+`
`:``)+t.warnings.join(`
`)),t.type===`success`&&t.results){let e=t.results,r=oo.current?performance.now()-oo.current:0;oi(`generation_completed`,{duration_ms:Math.round(r),points_count:e.points?Object.keys(e.points).length:0,pcbs_count:e.pcbs?Object.keys(e.pcbs).length:0,cases_count:e.cases?Object.keys(e.cases).length:0,has_outlines:!!e.outlines,stored_configs_count:_.current.length,trigger:n.isManual?`manual`:`auto`},n.isManual);try{let t=on(k.dump(e.canonical||{}),k.dump(e.points||{}),Math.round(r),ae.current);if(t.config_id!==ae.current){j.current&&clearTimeout(j.current.timeoutId);let e=setTimeout(()=>{V(`keyboard_generated`,t),ae.current=t.config_id,j.current=null},hs);j.current={timeoutId:e,payload:t,configId:t.config_id}}}catch(e){console.error(`Failed to generate keyboard configuration analytics:`,e)}let i=el(e.outlines?.preview?.svg||e.demo?.svg),a=n.targetConfigId;i&&a&&c(e=>{let t=e.map(e=>e.id===a?{...e,previewSvg:i}:e);return tl(t,v.current,2),t});let o=!1;if(fn.current&&e.cases&&Object.keys(e.cases).length>0){for(let t of Object.keys(e.cases)){let n=e.cases[t];n?.jscad&&(n.stl=void 0)}let t=_a.current??(eo.current?go():null);if(t){o=!0,X(!0);let r={type:`batch_jscad_to_stl`,results:e,configVersion:n.version};t.postMessage(r)}}L(e),nt(e=>e+1),o||(X(!1),J(!1))}else X(!1),J(!1)}else J(!1),X(!1)}},[oi,go]),is=A.useRef(_o);is.current=_o;let as=A.useCallback(()=>{Y.current&&(Y.current.terminate(),Y.current=null,ma(!1));let e=re();return e?(e.onmessage=e=>is.current(e),e.onerror=t=>{e.terminate(),Y.current===e&&(Y.current=null,ma(!1));let n=t.message||`Ergogen worker error`;ta(R.current),I(n),J(!1),X(!1),H(t.message||`Worker crash`,!1,`ergogen_worker`,`GENERATION_WORKER_FAILED`)},Y.current=e,ma(!0)):(ma(!1),H(`The browser cannot start a worker`,!1,`ergogen_worker`,`GENERATION_WORKER_FAILED`)),e},[]);A.useEffect(()=>(Y.current||as(),_a.current||go(),()=>{Y.current&&(Y.current.terminate(),Y.current=null,ma(!1)),_a.current&&=(_a.current.terminate(),null),tn()}),[as,go,tn]),A.useEffect(()=>{let e=()=>{document.visibilityState===`hidden`&&ce()};return window.addEventListener(`visibilitychange`,e),window.addEventListener(`pagehide`,ce),()=>{window.removeEventListener(`visibilitychange`,e),window.removeEventListener(`pagehide`,ce),ce()}},[ce]);let os=A.useRef({debug:W,autoGen:sn,autoGen3D:cn,kicanvasPreview:ln,stlPreview:un,autorouting:ir,sendUsageMetrics:pn});A.useEffect(()=>{let e={debug:W,autoGen:sn,autoGen3D:cn,kicanvasPreview:ln,stlPreview:un,autorouting:ir,sendUsageMetrics:pn},{sendUsageMetrics:t,...n}=e;if(io.current)io.current=!1,os.current=e,V(`settings_loaded`,{...n});else{let t=os.current,r=Object.keys(e).find(n=>e[n]!==t[n]);os.current=e,V(`setting_changed`,{...r?{setting_name:r,setting_value:e[r]}:{},...n})}},[W,sn,cn,ln,un,ir,pn]);let ss=A.useCallback(e=>{let t=`UNKNOWN`,n=null;try{n=JSON.parse(e),t=`json`}catch{}try{n=k.load(e),t=`yaml`}catch{}return[t,n]},[]),cs=A.useCallback(async(e,t,n={pointsonly:!0})=>{let r=e===void 0||e===S.current?O.current??S.current:e;if(!r)return;let i=gs(t),a=hi(r,i,!!n.pointsonly,W),o=n.pointsonly?hi(r,i,!1,W):void 0;if(gi(R.current,a,n.skipIfCurrent,o))return;let[,s]=ss(r);I(e=>e===so.current?e:null),fe(null),me(null),X(!1),J(!0),oo.current=performance.now();let c=ec(s);c&&fe(c);let l=_s(t);l&&me(l);let u=((e,t)=>e&&typeof e==`object`&&e.points&&t?{...e,pcbs:void 0,cases:void 0}:e)(s,n.pointsonly)||r;try{let e=Y.current??as();if(!e){ta(R.current),J(!1),X(!1),I(`Worker not available for processing request.`);return}let t=_i(R.current,{requestKey:a,targetConfigId:b.current?null:v.current,isManual:!!n.isManual});e.postMessage({type:`generate`,inputConfig:u,injectionInput:i,requestId:t.requestId,options:{debug:W,svg:!0}})}catch(e){ta(R.current),J(!1),X(!1);let t=typeof e==`string`?e:String(e);I(t),H(t,!1,`ergogen_worker`),oi(`generation_failed`,{error_code:`UNCLASSIFIED`,error_kind:oe.UNCLASSIFIED.kind,stored_configs_count:_.current.length,trigger:n.isManual?`manual`:`auto`},!!n.isManual)}},[ss,I,fe,me,J,W,oi,as]),us=A.useMemo(()=>(0,ne.default)((e,t,n={pointsonly:!0})=>{Y.current&&cs(e,t,{...n,skipIfCurrent:!0}).catch(U(I,`Failed to generate`))},300),[cs]);rt.current=us;let tc=A.useCallback(async(e,t,n={pointsonly:!0})=>{us.cancel(),await cs(e,t,n)},[us,cs]),nc=A.useCallback(e=>{let t=`Shared Config ${pc(_.current,/^Shared\s+Config\s+(\d+)$/)}`,n=fc(),r=new Date().toISOString(),i={id:n,name:t,config:e,createdAt:r,updatedAt:r},a=[..._.current,i];c(a),_.current=a,u(n),v.current=n,b.current=!1,x.current=null,S.current=e,O.current=e,f(!1),m(null),tl(a,n),Object.keys(z.current).length&&ts(n,z.current)},[]),rc=A.useCallback(e=>{let t=S.current,n=typeof e==`function`?e(t):e;if(n!==t){if(S.current=n,O.current=n,g(n),b.current)n!==x.current&&nc(n||``);else{let e=v.current;if(e){let t=_.current.map(t=>t.id===e?{...t,config:n||``,updatedAt:new Date().toISOString()}:t);_.current=t,c(t),tl(t,e)}else{let e=`Untitled ${pc(_.current,/^Untitled\s+(\d+)$/)}`,t=fc(),r=new Date().toISOString(),i={id:t,name:e,config:n||``,createdAt:r,updatedAt:r},a=[..._.current,i];_.current=a,v.current=t,c(a),u(t),tl(a,t)}}}},[nc]),ic=A.useCallback(e=>{if(P(),nn(),e===null)E(),u(null),v.current=null,b.current=!1,x.current=null,f(!1),m(null),g(``),S.current=``,O.current=``,tl(_.current,null);else{let t=_.current.find(t=>t.id===e);t&&(E(),u(e),v.current=e,b.current=!1,x.current=null,f(!1),m(null),g(t.config),S.current=t.config,O.current=t.config,tl(_.current,e),V(`config_selected`,{stored_configs_count:_.current.length}))}},[P,nn,E]),ac=A.useCallback((e,t)=>{E(),P(),nn();let n=pc(_.current,/^Untitled\s+(\d+)$/),r=t||`Untitled ${n}`,i=fc(),a=new Date().toISOString(),o={id:i,name:r,config:e,createdAt:a,updatedAt:a},s=[..._.current,o];return c(s),u(i),f(!1),m(null),g(e),V(`config_created`,{stored_configs_count:s.length}),_.current=s,v.current=i,b.current=!1,x.current=null,S.current=e,O.current=e,tl(s,i),i},[P,nn,E]),oc=A.useCallback((e,t)=>{let n=t.trim();if(!n)return I(`Configuration name cannot be empty`),!1;let r=_.current.find(t=>t.id===e);if(!r)return!1;if(r.name===n)return!0;if(_.current.some(t=>t.id!==e&&t.name.trim().toLowerCase()===n.toLowerCase()))return I(`A configuration named "${n}" already exists.`),!1;let i=_.current.map(t=>t.id===e?{...t,name:n,updatedAt:new Date().toISOString()}:t);return c(i),_.current=i,tl(i,v.current),V(`config_renamed`,{stored_configs_count:i.length}),!0},[I]),sc=A.useCallback(e=>{P(),nn();let t=_.current.find(t=>t.id===e);if(t){E();let e=fc(),n=new Date().toISOString(),r={id:e,name:`${t.name} (Copy)`,config:t.config,createdAt:n,updatedAt:n},i=[..._.current,r];c(i),u(e),f(!1),m(null),g(t.config),_.current=i,v.current=e,b.current=!1,x.current=null,S.current=t.config,O.current=t.config,tl(i,e),V(`config_duplicated`,{stored_configs_count:i.length})}},[P,nn,E]),cc=A.useCallback(e=>{let t=b.current;t||P();let n=v.current,r=_.current.find(t=>t.id===e),i=_.current.filter(t=>t.id!==e);c(i),_.current=i;let a=n===e;i.length===0||a?(u(null),v.current=null,t||(E(),nn(),g(``),S.current=``,O.current=``),tl(i,null)):tl(i,n),r&&(gc(r),ns(e)),V(`config_deleted`,{stored_configs_count:i.length})},[P,nn,E]),lc=A.useCallback(e=>{E(),P(),nn(),b.current=!0,x.current=e,S.current=e,O.current=e,f(!0),m(e),g(e)},[P,nn,E]),mc=A.useCallback(()=>{b.current&&nc(S.current||``)},[nc]),hc=A.useCallback(()=>{_c()},[]),rl=A.useMemo(()=>{if(d)return`Shared Config`;if(l){let e=s.find(e=>e.id===l);return e?e.name:``}return``},[d,l,s]),{currentConflict:il,processInjectionsWithConflictResolution:al,handleConflictResolution:ol,handleConflictCancel:sl}=dn(A.useMemo(()=>({setInjectionInput:le,setConfigInput:rc,generateNow:tc,getCurrentInjections:()=>F||[],setError:I}),[F,tc,le,rc,I])),{isLoading:cl}=pi({processInjectionsWithConflictResolution:al,setError:I,showAddressError:co}),ll=A.useRef(null);A.useEffect(()=>{t||cl||!ci(new URLSearchParams(window.location.search))&&h&&(ll.current=v.current,tc(h,F,{pointsonly:!1}).catch(U(I,`Failed to generate`)))},[cl]);let Q=A.useRef(li);A.useEffect(()=>{Q.current&&!li&&(na(R.current),J(!1),X(!1),as(),h&&tc(h,F,{pointsonly:!cn}).catch(U(I,`Failed to generate`))),Q.current=li},[li,h,F,cn,tc,as]),A.useEffect(()=>(localStorage.setItem(`ergogen:injection`,JSON.stringify(F)),sn&&!li?us(h,F,{pointsonly:!cn}):us.cancel(),()=>{us.cancel()}),[h,F,sn,cn,li,us]),A.useEffect(()=>{fa&&(a===1||i)&&(console.log(`Version 1 or legacy configuration detected on load. Triggering background preview generation for all configs missing a preview SVG...`),tl(_.current,v.current,2),_.current.forEach(e=>{!e.previewSvg&&e.id!==ll.current&&(console.log(`Triggering background preview generation for: ${e.name}`),Y.current?.postMessage({type:`generate`,inputConfig:e.config,requestId:`background-preview-${e.id}`,options:{debug:!0,svg:!0}}))}))},[fa,a,i]);let ul=A.useMemo(()=>({configInput:h,getRealtimeConfigInput:te,updateRealtimeConfigInput:ee,setConfigInput:rc,configs:s,activeConfigId:l,activeConfigName:rl,isPreview:d,documentVersion:C,getDocumentVersion:D,selectConfig:ic,createNewConfig:ac,renameConfig:oc,duplicateConfig:sc,deleteConfig:cc,loadPreview:lc,savePreviewConfig:mc,pruneDeletedConfigs:hc,injectionInput:F,setInjectionInput:le,processInput:us,generateNow:tc,error:ue,setError:I,clearError:lo,deprecationWarning:de,clearWarning:uo,skippedWarning:pe,clearSkippedWarning:fo,info:he,setInfo:ge,clearInfo:po,results:ni,hasRawResults:_e!==null,resultsVersion:tt,setResultsVersion:nt,showSettings:li,setShowSettings:ui,isBulkDownloadOpen:di,setIsBulkDownloadOpen:fi,showSideNav:mi,setShowSideNav:aa,showConfig:oa,setShowConfig:sa,showDownloads:ca,setShowDownloads:ua,debug:W,setDebug:_n,autoGen:sn,setAutoGen:er,autoGen3D:cn,setAutoGen3D:tr,kicanvasPreview:ln,setKicanvasPreview:nr,stlPreview:un,setStlPreview:rr,autorouting:ir,setAutorouting:cr,autoroutingSettings:q,setAutoroutingSettings:lr,resetAutoroutingSettings:ur,routedPcbs:it,routedExposedNames:ri,routingJobs:lt,routingNotices:dt,routingWarning:ai,clearRoutingWarning:ti,isRouting:ii,startAutoroute:gr,cancelAutoroute:_r,deleteRoutedPcb:ei,sendUsageMetrics:pn,setSendUsageMetrics:si,isGenerating:da,setIsGenerating:J,isJscadConverting:to,currentConflict:il,handleConflictResolution:ol,handleConflictCancel:sl}),[h,te,ee,rc,s,l,rl,d,C,D,ic,ac,oc,sc,cc,di,lc,mc,hc,F,le,us,tc,ue,I,lo,de,uo,pe,fo,he,ge,po,ni,_e,tt,nt,li,ui,mi,aa,oa,sa,ca,ua,W,_n,sn,er,cn,tr,ln,nr,un,rr,ir,cr,q,lr,ur,it,ri,lt,dt,ai,ti,ii,gr,_r,ei,pn,si,da,J,to,il,ol,sl]);return Z.jsx(dc.Provider,{value:ul,children:r})},il=()=>A.useContext(dc),al=({className:e,"data-testid":t,"aria-label":n})=>{let r=il(),i=A.useRef(null),{configInput:a,updateRealtimeConfigInput:o,setConfigInput:s,injectionInput:c,generateNow:l,setError:u,activeConfigId:d,isPreview:f,documentVersion:p=0,getDocumentVersion:m=()=>p}=r??{configInput:void 0,setConfigInput:(e=>{}),updateRealtimeConfigInput:e=>{},injectionInput:void 0,generateNow:(async()=>{}),setError:e=>{},activeConfigId:null,isPreview:!1,documentVersion:0,getDocumentVersion:()=>0},h=A.useRef({updateRealtimeConfigInput:o,setConfigInput:s,injectionInput:c,generateNow:l,setError:u,getDocumentVersion:m});h.current={updateRealtimeConfigInput:o,setConfigInput:s,injectionInput:c,generateNow:l,setError:u,getDocumentVersion:m};let g=A.useRef((0,ne.default)((e,t)=>{h.current.getDocumentVersion()===t&&h.current.setConfigInput(e)},500)).current;A.useEffect(()=>()=>{g.cancel()},[g,d,f,p]),A.useEffect(()=>{if(i.current){if(i.current.hasTextFocus())return;let e=i.current.getValue();a!==void 0&&a!==e&&i.current.setValue(a)}},[a]);let _=A.useCallback(e=>{if(e===void 0)return;let t=h.current.getDocumentVersion();o(e),g(e,t)},[g,o]);return r?Z.jsx(`div`,{className:e,"data-testid":t,"aria-label":n,children:Z.jsx(E,{height:`100%`,defaultLanguage:`yaml`,language:`yaml`,onChange:_,onMount:(e,t)=>{i.current=e,e.onDidBlurEditorText(()=>{g.flush()}),e.addAction({id:`generate-config`,label:`Generate`,keybindings:[t.KeyMod.CtrlCmd|t.KeyCode.Enter],run:()=>{let{updateRealtimeConfigInput:t,setConfigInput:n,injectionInput:r,generateNow:i,setError:a}=h.current,o=e.getValue();g.cancel(),t(o),n(o),V(`shortcut_used`,{action:`generate`}),i(o,r,{pointsonly:!1,isManual:!0}).catch(U(a,`Failed to generate`))}})},defaultValue:a??``,theme:`ergogen-theme`},`${f?`preview`:d||`preview`}-${p}`)}):null},ol=`const svg = require('../svg');

module.exports = svg.outline([
    ""  // Add your SVG path(s) here
]);`,sl=(e,t)=>e===`outline`&&(e=>/^\s*</.test(e))(t)?`.svg`:`.js`,cl=({className:e,options:t,injection:n,setInjection:r,"data-testid":i,"aria-label":a})=>{let o=il(),s=e=>{e&&r({...n,content:e})};if(!o)return null;let c=sl(n.type,n.content)===`.svg`?`xml`:`javascript`;return Z.jsx(ll,{className:e,"data-testid":i,"aria-label":a,children:Z.jsx(E,{height:`100%`,language:c,onChange:s,value:n.content,theme:`ergogen-theme`,options:t})})},ll=S.div`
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
`,gl=e=>{let t=Math.min(dl,window.innerWidth-16),n=e.left+e.width/2-t/2,r=Math.max(fl,Math.min(n,window.innerWidth-t-fl));return e.top>window.innerHeight/2?{left:r,bottom:window.innerHeight-e.top+pl}:{left:r,top:e.bottom+pl}},_l=({label:e,icon:t,color:n,children:r})=>{let[i,a]=A.useState(null),o=A.useRef(null),s=A.useRef(null),c=A.useRef(null),l=A.useId(),u=i!==null,d=()=>{o.current&&a(gl(o.current.getBoundingClientRect()))},f=()=>a(null);return O(o,e=>{s.current?.contains(e.target)||f()}),g(`Escape`,()=>a(null)),T(`scroll`,u?f:null,window,{capture:!0}),T(`resize`,u?f:null,window),Z.jsxs(Z.Fragment,{children:[Z.jsx(ml,{ref:o,type:`button`,"aria-label":e,"aria-expanded":u,"aria-describedby":l,$color:n,onPointerEnter:e=>{e.pointerType===`mouse`&&d()},onPointerLeave:e=>{e.pointerType===`mouse`&&f()},onPointerDown:e=>{c.current={pointerType:e.pointerType,wasOpen:u}},onClick:()=>{let e=c.current;c.current=null,e?.pointerType===`mouse`?d():(e?e.wasOpen:u)?f():d()},onFocus:d,onBlur:f,children:Z.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:t})}),ul.createPortal(Z.jsx(hl,{ref:s,id:l,role:`tooltip`,hidden:!u,style:i??void 0,children:r}),document.body)]})},eu=n`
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
`,uu=({fileName:e,extension:t,content:n,preview:r,setPreview:i,previewKey:a,pending:o,freshness:s,onAutoroute:c,autorouteDisabled:l,onRefresh:u,onDelete:d,onCancel:f,progressLabel:p,"data-testid":m})=>{let h=`${e}.${t}`,g=o??(t===`stl`&&!n),_=g||t===`kicad_pcb`&&!r,v=()=>{if(g)return;V(`download_button_clicked`,{download_type:t,source:`downloads_panel`});let r=document.createElement(`a`),i=new Blob([n],{type:`octet/stream`}),a=URL.createObjectURL(i);r.href=a,r.download=`${e}.${t}`,document.body.appendChild(r);try{r.click()}finally{document.body.removeChild(r),URL.revokeObjectURL(a)}},y=()=>{r&&!_&&i(r)},b=m?`${m}-${t}`:void 0;return Z.jsxs(nu,{"data-testid":b,$wrap:!!(s||p||c||u||d||f),children:[Z.jsxs(ru,{$active:a===r?.key,$hasPreview:!!r,$disabled:_,$stale:s!==void 0,onClick:y,"data-testid":b&&`${b}-preview`,children:[e,`.`,t]}),Z.jsxs(iu,{children:[p&&Z.jsx(cu,{children:p}),Z.jsxs(au,{children:[s&&Z.jsx(_l,{label:`Why ${h} is out of date`,icon:`warning`,color:Q.colors.warningIcon,children:tu[s]}),c&&Z.jsx(su,{type:`button`,onClick:c,disabled:l!==void 0,"aria-busy":l===`busy`||void 0,title:l===`unsupported`?`Requires the kicad8 template`:void 0,"aria-label":`Autoroute ${h}`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:l===`busy`?`progress_activity`:`route`})}),u&&Z.jsx(su,{type:`button`,onClick:u,"aria-label":`Refresh ${h}`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:`refresh`})}),d&&Z.jsx(su,{type:`button`,onClick:d,"aria-label":`Delete ${h}`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:`delete`})}),f&&Z.jsx(su,{type:`button`,onClick:f,"aria-label":`Cancel autorouting ${h}`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:`close`})}),g?Z.jsx(lu,{"aria-label":`${o?`Routing`:`Generating`} ${h}`,"data-testid":b&&`${b}-loading`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`progress_activity`})}):Z.jsx(ou,{onClick:v,"aria-label":`Download ${e}.${t}`,"data-testid":b&&`${b}-download`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`download`})})]})]})]})},du=S.h3`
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
`,mu=e=>e.replaceAll(` `,`\xA0`),hu=e=>{if(e.state===`queued`)return`Queued`;let{phase:t,pass:n=0,conflicts:r=0,netsRouted:i=0,netsTotal:a}=e;if(t===`prepare`)return`Preparing`;if(t===`finalize`)return`Finalizing`;if(a===void 0)return`Routing`;let o=`${i}/${a} nets`;if(n<=1)return o;let s=[`Pass ${n}`,(e=>e===0?`no conflicts`:e===1?`1 conflict`:`${e} conflicts`)(r)];return i<a&&s.push(o),s.map(mu).join(` · `)},gu=({setPreview:e,previewKey:t,"data-testid":n})=>{let r=[],i=il();if(!i)return null;let{configInput:a,results:o}=i;if(o?.demo&&r.push({rowKey:`meta:raw.txt`,fileName:`raw`,extension:`txt`,content:a??``,previewKey:`raw`,preview:{key:`raw`,extension:`txt`,content:a??``}},{rowKey:`meta:canonical.yaml`,fileName:`canonical`,extension:`yaml`,content:k.dump(o.canonical),previewKey:`canonical`,preview:{key:`canonical`,extension:`yaml`,content:k.dump(o.canonical)}},{rowKey:`demo:demo.dxf`,fileName:`demo`,extension:`dxf`,content:o.demo?.dxf??``,previewKey:`demo.svg`,preview:{key:`demo.svg`,extension:`svg`,content:o.demo?.svg??``}},{rowKey:`meta:points.yaml`,fileName:`points`,extension:`yaml`,content:k.dump(o.points),previewKey:`points`,preview:{key:`points`,extension:`yaml`,content:k.dump(o.points)}},{rowKey:`meta:units.yaml`,fileName:`units`,extension:`yaml`,content:k.dump(o.units),previewKey:`units`,preview:{key:`units`,extension:`yaml`,content:k.dump(o.units)}}),o?.outlines)for(let[e,t]of Object.entries(o.outlines))r.push({rowKey:`outline:${e}.dxf`,fileName:e,extension:`dxf`,content:t.dxf??``,previewKey:`outlines.${e}.svg`,preview:{key:`outlines.${e}.svg`,extension:`svg`,content:t.svg??``}});if(o?.cases){for(let[e,t]of Object.entries(o.cases))if(r.push({rowKey:`case:${e}.jscad`,fileName:e,extension:`jscad`,content:t.jscad??``,previewKey:`cases.${e}`,preview:{key:`cases.${e}`,extension:`jscad`,content:t.jscad??``}}),i.stlPreview&&t.jscad){let n=!!t.stl;r.push({rowKey:`case:${e}.stl`,fileName:e,extension:`stl`,content:t.stl??``,previewKey:n?`cases.${e}.stl`:``,preview:n?{key:`cases.${e}.stl`,extension:`stl`,content:t.stl??``}:void 0})}}let s=(e,t)=>{let n=String(t).match(/version "?([0-9]+)"?/),r=n&&n.length>1?Number(n[1]):-1;return{rowKey:`pcb:${e}.kicad_pcb`,fileName:e,extension:`kicad_pcb`,content:t,previewKey:i.kicanvasPreview&&r>20240101?`pcbs.${e}`:``,preview:i.kicanvasPreview&&r>20240101?{key:`pcbs.${e}`,extension:`kicad_pcb`,content:t}:void 0}};if(i.autorouting)r.push(...td(i,s));else for(let[e,t]of Object.entries(o?.pcbs??{}))r.push(s(e,t));let c=r.filter(e=>!(!i.debug&&(e.fileName.startsWith(`_`)||{units:`yaml`,points:`yaml`,canonical:`yaml`,raw:`txt`}[e.fileName]===e.extension||i.stlPreview&&e.extension===`jscad`)));return Z.jsxs(fu,{"data-testid":n,children:[Z.jsx(du,{children:`Outputs`}),c.length>0?_u(c).map(({key:r,row:i})=>Z.jsx(uu,{...i,setPreview:e,previewKey:t,"data-testid":n&&`${n}-${i.fileName}`},r)):Z.jsx(pu,{children:`No outputs`})]})},_u=e=>{let t=new Map;return e.map(({rowKey:e,...n})=>{let r=(t.get(e)??0)+1;return t.set(e,r),{key:r===1?e:`${e}#${r}`,row:n}})},ed=e=>`routed:${e}.kicad_pcb`,td=(e,t)=>{let{results:n,debug:r,routedPcbs:i,routedExposedNames:a,routingJobs:o,autoroutingSettings:s,startAutoroute:c,cancelAutoroute:l,deleteRoutedPcb:u}=e,d=new Map(Object.entries(a).map(([e,t])=>[t,e])),f=Object.entries(n?.pcbs??{}),p=Object.fromEntries(f.filter(([e])=>!d.has(e))),m=ds(s),h=Object.values(o),g=e=>({pending:!0,progressLabel:hu(e),onCancel:()=>l(e.routedName)}),_=e=>({rowKey:ed(e.routedName),fileName:e.routedName,extension:`kicad_pcb`,content:``,...g(e)}),v=e=>!Object.hasOwn(i,e.routedName),y=[];for(let[n,a]of f){let s=d.get(n);if(s===void 0){let e=fa(n,i,a),r=h.some(e=>e.sourceName===n);y.push(e===`none`?t(n,a):{...t(n,a),onAutoroute:()=>c(n),autorouteDisabled:e===`unsupported`?`unsupported`:r?`busy`:void 0}),y.push(...h.filter(e=>e.sourceName===n&&v(e)).map(_));continue}let l=i[s],f=o[s],b={...t(n,a),rowKey:ed(s)};if(f){y.push({...b,...g(f)});continue}if(!l)continue;let x=to(l,e.hasRawResults?p:void 0,m),S=x===`fresh`?void 0:x;if(y.push({...b,freshness:S,onRefresh:x===`stale`&&p[l.sourceName]?()=>c(l.sourceName):void 0,onDelete:()=>u(s)}),r)for(let{extension:e,text:t,key:n}of[{extension:`dsn`,text:l.dsn,key:`pcbDsns.${l.sourceName}`},{extension:`ses`,text:l.ses,key:`pcbSess.${l.sourceName}`}])y.push({rowKey:`companion:${l.sourceName}.${e}`,fileName:l.sourceName,extension:e,content:t,previewKey:n,preview:{key:n,extension:e,content:t},freshness:S})}return y.push(...h.filter(e=>!Object.hasOwn(p,e.sourceName)&&v(e)).map(_)),y},nd=S.div`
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
`,cd=({injection:e,setInjectionToEdit:t,deleteInjection:n,previewKey:r,"data-testid":i})=>{let[a,o]=A.useState(``);A.useEffect(()=>{let t=window.URL.createObjectURL(new Blob([e.content],{type:`octet/stream`}));return o(t),()=>{window.URL.revokeObjectURL(t)}},[e.content]);let s=e.name.split(`/`).reverse()[0]+sl(e.type,e.content);return Z.jsxs(nd,{"data-testid":i,children:[Z.jsx(rd,{"data-testid":i&&`${i}-name`,$active:r===e.name,onClick:()=>t(e),children:e.name}),Z.jsxs(id,{children:[Z.jsx(sd,{href:`#`,onClick:n=>{n.preventDefault(),t(e)},"aria-label":`edit injection ${e.name}`,"data-testid":i&&`${i}-edit`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`edit`})}),Z.jsx(od,{href:`#`,onClick:t=>{t.preventDefault(),n(e)},"aria-label":`delete injection ${e.name}`,"data-testid":i&&`${i}-delete`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`delete`})}),Z.jsx(od,{target:`_blank`,rel:`noopener noreferrer`,download:s,href:a||void 0,"aria-label":`download injection ${e.name}`,"data-testid":i&&`${i}-download`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`download`})})]})]})},ld=S.button`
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
`,$=({size:e=`large`,...t})=>{switch(e){case`icon`:return Z.jsx(pd,{...t});case`sm`:case`small`:return Z.jsx(fd,{...t});case`md`:case`medium`:return Z.jsx(dd,{...t});default:return Z.jsx(ud,{...t})}},md=({injectionName:e,injectionType:t,onResolve:n,onCancel:r,"data-testid":i})=>{let[a,o]=A.useState(!1),s=t.charAt(0).toUpperCase()+t.slice(1);return Z.jsx(hd,{"data-testid":i,children:Z.jsxs(gd,{"data-testid":i&&`${i}-box`,children:[Z.jsxs(_d,{children:[s,` Conflict`]}),Z.jsxs(ef,{children:[`A `,t,` with the name `,Z.jsx(`strong`,{children:e}),` `,`already exists.`,Z.jsx(`br`,{}),`How would you like to resolve this conflict?`]}),Z.jsxs(tf,{children:[Z.jsx(nf,{type:`checkbox`,id:`apply-to-all`,checked:a,onChange:e=>o(e.target.checked),"data-testid":i&&`${i}-apply-to-all`,"aria-label":`Apply this choice to all conflicts`}),Z.jsx(rf,{$checked:a,onClick:()=>o(!a),role:`checkbox`,"aria-checked":a}),Z.jsx(`label`,{htmlFor:`apply-to-all`,children:`Apply to all conflicts`})]}),Z.jsxs(af,{children:[Z.jsx($,{onClick:()=>n(`skip`,a),size:`medium`,"data-testid":i&&`${i}-skip`,"aria-label":`Skip this ${t}`,children:`Skip`}),Z.jsx($,{onClick:()=>n(`overwrite`,a),size:`medium`,"data-testid":i&&`${i}-overwrite`,"aria-label":`Overwrite existing ${t}`,children:`Overwrite`}),Z.jsx($,{onClick:()=>n(`keep-both`,a),size:`medium`,"data-testid":i&&`${i}-keep-both`,"aria-label":`Keep both ${t}s`,children:`Keep Both`})]}),Z.jsx(of,{onClick:r,size:`small`,"data-testid":i&&`${i}-cancel`,"aria-label":`Cancel loading`,children:`Cancel`})]})})},hd=S.div`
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
`,pf=({setInjectionToEdit:e,deleteInjection:t,injectionToEdit:n,onInjectionSelect:r,"data-testid":i})=>{let a=[],o=[],s=[],c=A.useRef(null),l=A.useRef(null),u=A.useCallback(e=>{l.current=e,e&&(e.setAttribute(`webkitdirectory`,``),e.setAttribute(`directory`,``))},[]),d=il(),[f,p]=A.useState(`footprint`),[m,h]=A.useState(`footprints`),{currentConflict:g,processInjectionsWithConflictResolution:_,handleConflictResolution:v,handleConflictCancel:y}=dn({setInjectionInput:e=>d?.setInjectionInput(e),setConfigInput:e=>d?.setConfigInput(e),generateNow:async(e,t,n)=>{await d?.generateNow(e,t,n)},getCurrentInjections:()=>d?.injectionInput||[],setError:e=>d?.setError(e)});if(!d)return null;let{injectionInput:b}=d;if(b&&Array.isArray(b)&&b.length>0){for(let[e,t]of b.entries())if(W(t)){let[n,r,i]=t,c=s;n===`footprint`?c=a:n===`outline`&&(c=o),c.push({key:e,type:n,name:r,content:i})}}let x=()=>{let t=d?.injectionInput?.length||0,n={key:t,type:`footprint`,name:`custom_footprint_${t+1}`,content:`module.exports = {
  params: {
    designator: '',
  },
  body: p => \`\`
}`};V(`injection_created`,{injection_type:`footprint`}),e(n),r&&r()},S=()=>{let t=d?.injectionInput?.length||0,n={key:t,type:`outline`,name:`custom_outline_${t+1}`,content:ol};V(`injection_created`,{injection_type:`outline`}),e(n),r&&r()},C=()=>{let t=d?.injectionInput?.length||0,n={key:t,type:`template`,name:`custom_template_${t+1}`,content:`const m = require('makerjs')
const version = require('../../package.json').version

module.exports = {
    convert_outline: (model, layer) => {
        return \`\`;  // Return your converted outlines
    },
    body: params => {
        return \`\`;  // Add your template text here
    }
}`};V(`injection_created`,{injection_type:`template`}),e(n),r&&r()},w=e=>e.name.endsWith(`.js`)||f===`outline`&&e.name.endsWith(`.svg`),T=async e=>{let t=e.target.files;if(!t||t.length===0)return;let n=[];for(let e of t)if(w(e)){let t=await e.text(),r=e.name.replace(/\.(js|svg)$/,``);n.push([f,r,t])}n.length>0&&(V(`injection_uploaded`,{injection_type:f,source:`file`,file_count:n.length}),await _(n,d.configInput||``)),e.target.value=``},E=async e=>{let t=e.target.files;if(!t||t.length===0)return;let n=[];for(let e of t)if(w(e)){let t=await e.text(),r=e.webkitRelativePath.split(`/`);r.shift();let i=r.join(`/`).replace(/\.(js|svg)$/,``);n.push([f,i,t])}n.length>0&&(V(`injection_uploaded`,{injection_type:f,source:`folder`,file_count:n.length}),await _(n,d.configInput||``)),e.target.value=``},D=U(d.setError,`Failed to load the custom libraries`);return Z.jsxs(uf,{"data-testid":i,children:[g&&Z.jsx(md,{injectionName:g.name,injectionType:g.type,onResolve:(e,t)=>{v(e,t).catch(U(d.setError,`Failed to resolve the library conflict`))},onCancel:y,"data-testid":`conflict-resolution-dialog`}),Z.jsx(sf,{children:`Custom Libraries`}),Z.jsxs(df,{children:[Z.jsx(ff,{$active:m===`footprints`,onClick:()=>{h(`footprints`),p(`footprint`)},"data-testid":`tab-footprints`,children:`Footprints`}),G(`outlines`)&&Z.jsx(ff,{$active:m===`outlines`,onClick:()=>{h(`outlines`),p(`outline`)},"data-testid":`tab-outlines`,children:`Outlines`}),G(`templates`)&&Z.jsx(ff,{$active:m===`templates`,onClick:()=>{h(`templates`),p(`template`)},"data-testid":`tab-templates`,children:`Templates`})]}),m===`footprints`&&Z.jsxs(Z.Fragment,{children:[a.map(a=>Z.jsx(cd,{injection:a,setInjectionToEdit:t=>{V(`injection_editor_opened`,{injection_type:t.type}),e(t),r&&r()},deleteInjection:t,previewKey:n.name,"data-testid":i&&`${i}-${a.name}`},a.key)),Z.jsxs(cf,{children:[Z.jsx(ld,{onClick:x,"data-testid":`add-footprint`,"aria-label":`Add new custom footprint`,title:`Add footprint`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`add`})}),Z.jsx(lf,{onClick:()=>{p(`footprint`),setTimeout(()=>c.current?.click(),0)},"data-testid":`load-footprint-files`,"aria-label":`Load custom footprint files`,title:`Load footprint files`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`upload_file`})}),Z.jsx(lf,{onClick:()=>{p(`footprint`),setTimeout(()=>l.current?.click(),0)},"data-testid":`load-footprint-folder`,"aria-label":`Load custom footprint folder`,title:`Load footprint folder`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`drive_folder_upload`})})]})]}),m===`outlines`&&G(`outlines`)&&Z.jsxs(Z.Fragment,{children:[o.map(a=>Z.jsx(cd,{injection:a,setInjectionToEdit:t=>{V(`injection_editor_opened`,{injection_type:t.type}),e(t),r&&r()},deleteInjection:t,previewKey:n.name,"data-testid":i&&`${i}-${a.name}`},a.key)),Z.jsxs(cf,{children:[Z.jsx(ld,{onClick:S,"data-testid":`add-outline`,"aria-label":`Add new custom outline`,title:`Add outline`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`add`})}),Z.jsx(lf,{onClick:()=>{p(`outline`),setTimeout(()=>c.current?.click(),0)},"data-testid":`load-outline-files`,"aria-label":`Load custom outline files`,title:`Load outline files`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`upload_file`})}),Z.jsx(lf,{onClick:()=>{p(`outline`),setTimeout(()=>l.current?.click(),0)},"data-testid":`load-outline-folder`,"aria-label":`Load custom outline folder`,title:`Load outline folder`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`drive_folder_upload`})})]})]}),m===`templates`&&G(`templates`)&&Z.jsxs(Z.Fragment,{children:[s.map(a=>Z.jsx(cd,{injection:a,setInjectionToEdit:t=>{V(`injection_editor_opened`,{injection_type:B(t.type)}),e(t),r&&r()},deleteInjection:t,previewKey:n.name,"data-testid":i&&`${i}-${a.name}`},a.key)),Z.jsxs(cf,{children:[Z.jsx(ld,{onClick:C,"data-testid":`add-template`,"aria-label":`Add new custom template`,title:`Add template`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`add`})}),Z.jsx(lf,{onClick:()=>{p(`template`),setTimeout(()=>c.current?.click(),0)},"data-testid":`load-template-files`,"aria-label":`Load custom template files`,title:`Load template files`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`upload_file`})}),Z.jsx(lf,{onClick:()=>{p(`template`),setTimeout(()=>l.current?.click(),0)},"data-testid":`load-template-folder`,"aria-label":`Load custom template folder`,title:`Load template folder`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`drive_folder_upload`})})]})]}),Z.jsx(`input`,{type:`file`,ref:c,onChange:e=>{T(e).catch(D)},accept:f===`outline`?`.js,.svg`:`.js`,multiple:!0,"aria-label":`Upload custom library files`,style:{display:`none`}}),Z.jsx(`input`,{type:`file`,ref:u,onChange:e=>{E(e).catch(D)},accept:f===`outline`?`.js,.svg`:`.js`,"aria-label":`Upload custom library folder`,style:{display:`none`}})]})},mf=C(),hf=S.img`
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
`,_f=({svg:e,width:t,height:n,"aria-label":r,"data-testid":i})=>Z.jsx(gf,{enableBoundingBox:!0,minZoom:.8,maxZoom:5,"aria-label":r,"data-testid":i,children:Z.jsx(hf,{width:t||`100%`,height:n||`100%`,src:`data:image/svg+xml;utf8,${encodeURIComponent(e)}`,alt:`Ergogen SVG Output preview`,draggable:`false`})}),ep=({content:e,language:t,className:n,height:r,options:i,"aria-label":a,"data-testid":o})=>Z.jsx(`div`,{className:n,"aria-label":a,"data-testid":o,children:Z.jsx(c,{height:r||`80vh`,language:t,value:e,theme:`ergogen-theme`,options:i||{readOnly:!0}})}),tp=`modulepreload`,np={},rp={},ip=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},ap=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e){return`/`+e}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return ip(np,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?rp[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:tp,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete rp[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(rp[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},op=A.lazy(()=>ap(()=>import(`./PcbPreview-bPxouzFV.js`),__vite__mapDeps([0,1,2]))),sp=A.lazy(()=>ap(()=>import(`./StlPreview-CTBQlAc1.js`),__vite__mapDeps([3,1,2,4]))),cp=S.div`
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
`,dp=()=>Z.jsxs(cp,{children:[Z.jsx(lp,{src:`/ergogen.png`,alt:`Ergogen Logo`,draggable:`false`}),Z.jsx(up,{children:`Loading preview...`})]}),fp=({previewExtension:e,previewContent:t,previewKey:n,width:r=`100%`,height:i=`100%`,className:a,"data-testid":o,"aria-label":s})=>!t||typeof t==`string`&&t===``||t instanceof ArrayBuffer&&t.byteLength===0||ArrayBuffer.isView(t)&&t.byteLength===0?Z.jsx(cp,{className:a,"data-testid":o,"aria-label":s,children:Z.jsx(lp,{src:`/ergogen.png`,alt:`Ergogen Logo`,draggable:`false`})}):Z.jsx(`div`,{className:a,"data-testid":o,"aria-label":s,children:(e=>{switch(e){case`svg`:return Z.jsx(_f,{svg:t,width:r,height:i,"aria-label":s||`SVG preview for ${n}`,"data-testid":o&&`${o}-svg`});case`yaml`:return Z.jsx(ep,{language:`yaml`,content:t,"aria-label":s||`YAML preview for ${n}`,"data-testid":o&&`${o}-yaml`});case`txt`:return Z.jsx(ep,{language:`text`,content:t,"aria-label":s||`Text preview for ${n}`,"data-testid":o&&`${o}-txt`});case`dsn`:case`ses`:return Z.jsx(ep,{language:`text`,content:t,"aria-label":s||`Text preview for ${n}`});case`jscad`:return Z.jsx(ep,{language:`javascript`,content:t,"aria-label":s||`JSCAD code preview for ${n}`,"data-testid":o&&`${o}-jscad-text`});case`kicad_pcb`:return Z.jsx(A.Suspense,{fallback:Z.jsx(dp,{}),children:Z.jsx(op,{pcb:t,"aria-label":s||`PCB preview for ${n}`,"data-testid":o&&`${o}-pcb`})});case`stl`:return Z.jsx(A.Suspense,{fallback:Z.jsx(dp,{}),children:Z.jsx(sp,{stl:t,"aria-label":s||`STL preview for ${n}`,"data-testid":o&&`${o}-stl`})});default:return`No preview available`}})(e)}),pp=({children:e,initialWidth:t=300,minWidth:n=10,maxWidth:r=`100%`,side:i=`left`,style:a,"data-testid":o})=>{let[s,c]=A.useState(t),l=A.useRef(!1),u=A.useRef(0),d=A.useRef(t),f=A.useRef(null),p=e=>{if(typeof e==`string`&&e.includes(`%`)){let t=parseFloat(e)/100;return window.innerWidth*t}return typeof e==`string`&&e.includes(`px`)?parseFloat(e):typeof e==`number`?e:1/0};A.useEffect(()=>{let e=e=>{if(!l.current)return;let t=i===`left`?e.clientX-u.current:u.current-e.clientX,a=d.current+t,o=p(r);c(Math.max(n,Math.min(a,o)))},t=()=>{l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)},a=e=>{if(!l.current)return;e.preventDefault();let t=e.touches[0];if(!t)return;let a=i===`left`?t.clientX-u.current:u.current-t.clientX,o=d.current+a,s=p(r);c(Math.max(n,Math.min(o,s)))},o=()=>{l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)};return window.addEventListener(`mousemove`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`touchmove`,a,{passive:!1}),window.addEventListener(`touchend`,o),window.addEventListener(`touchcancel`,o),()=>{window.removeEventListener(`mousemove`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`touchmove`,a),window.removeEventListener(`touchend`,o),window.removeEventListener(`touchcancel`,o),l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)}},[n,r,i]);let m=e=>{e.preventDefault(),e.stopPropagation();let t=`touches`in e?e.touches[0]:e;t&&(l.current=!0,d.current=s,u.current=t.clientX,document.body.style.cursor=`col-resize`,document.body.style.userSelect=`none`)};return Z.jsxs(mp,{ref:f,$side:i,style:{width:`${s}px`,...a},"data-testid":o,children:[e,Z.jsx(hp,{$side:i,onMouseDown:m,onTouchStart:m,"data-testid":o&&`${o}-resize-handle`})]})},mp=S.div`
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
`,pm=({optionId:e,label:t,description:n,setSelected:r,checked:i,disabled:a=!1,"aria-label":o})=>Z.jsxs(im,{children:[Z.jsxs(am,{htmlFor:e,$disabled:a,children:[Z.jsx(om,{children:t}),n&&Z.jsx(sm,{children:n})]}),Z.jsx(cm,{children:Z.jsxs(lm,{$disabled:a,htmlFor:e,children:[Z.jsx(um,{type:`checkbox`,id:e,checked:i,disabled:a,onChange:e=>r(e.target.checked),"data-testid":`option-${e}`,"aria-label":o}),Z.jsx(dm,{$checked:i}),Z.jsx(fm,{$checked:i})]})})]}),mm=S.button`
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
`,ah=({isAvailable:e,isInstalled:t,isInstalling:n,onInstall:r})=>{let i,a;return t?(i=Z.jsx(nh,{children:`The application is installed and available offline.`}),a=Z.jsx($,{size:`sm`,disabled:!0,"data-testid":`pwa-installed-button`,children:`Installed`})):e?(i=Z.jsx(nh,{children:`Install the app locally to access it offline without network connectivity.`}),a=n?Z.jsx($,{size:`sm`,disabled:!0,"data-testid":`pwa-installing-button`,children:`Installing...`}):Z.jsx($,{size:`sm`,onClick:r,"data-testid":`pwa-install-button`,children:`Install App`})):(i=Z.jsx(rh,{children:`PWA installation is not supported by your browser or environment.`}),a=Z.jsx($,{size:`sm`,disabled:!0,"data-testid":`pwa-unavailable-button`,children:`Unavailable`})),Z.jsxs(_m,{children:[Z.jsxs(eh,{children:[Z.jsx(th,{children:`Offline App`}),i]}),Z.jsx(ih,{children:a})]})},oh=w(),sh=(e,t,n,r)=>{let i={config:e,...t&&t.length>0?{injections:t}:{},guiVersion:n||j.version,ergogenVersion:r||le(`github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935`)},a=JSON.stringify(i);return(0,oh.compressToEncodedURIComponent)(a)},ch=e=>{let t=new URLSearchParams(window.location.search).get(`debug`)!==null;try{let n=(0,oh.decompressFromEncodedURIComponent)(e),r;if(!n)return console.error(`[Share] DECODE_ERROR: Failed to decompress encoded string`),{success:!1,error:`DECODE_ERROR`,message:`The shared configuration link is invalid or corrupted. The encoded data could not be decompressed.`};try{r=JSON.parse(n)}catch(e){return console.error(`[Share] DECODE_ERROR: Failed to parse decompressed JSON`,{parseError:e,decompressedLength:n.length,decompressedPreview:n.substring(0,100)}),{success:!1,error:`DECODE_ERROR`,message:`The shared configuration link is invalid or corrupted. The decompressed data is not valid JSON.`}}if(!r||typeof r!=`object`||!(`config`in r)||typeof r.config!=`string`)return console.error(`[Share] VALIDATION_ERROR: Invalid object structure`,{parsed:r,hasConfig:r&&typeof r==`object`&&`config`in r,configType:r&&typeof r==`object`&&`config`in r?typeof r.config:`N/A`}),{success:!1,error:`VALIDATION_ERROR`,message:`The shared configuration link does not contain a valid configuration. The decoded data is missing required fields or has an invalid structure.`};let i=r;return i.guiVersion&&typeof i.guiVersion==`string`||(i.guiVersion=`0.9.0`),i.ergogenVersion&&typeof i.ergogenVersion==`string`||(i.ergogenVersion=`github:ergogen/ergogen#v4.2.1`),`injections`in i&&i.injections!==void 0&&(!Array.isArray(i.injections)||!i.injections.every(e=>Array.isArray(e)&&e.length===3&&typeof e[0]==`string`&&typeof e[1]==`string`&&typeof e[2]==`string`))?(console.error(`[Share] VALIDATION_ERROR: Invalid injections structure`,{injections:i.injections,isArray:Array.isArray(i.injections)}),{success:!1,error:`VALIDATION_ERROR`,message:`The shared configuration link contains invalid injections data. Injections must be an array of [type, name, content] tuples.`}):(t&&console.log(`[Share] DEBUG: Decoded configuration object`,{configLength:i.config.length,hasInjections:i.injections!==void 0,injectionsCount:i.injections?.length??0,fullObject:i}),{success:!0,config:i})}catch(e){return console.error(`[Share] DECODE_ERROR: Unexpected error during decoding`,{error:e,errorMessage:e instanceof Error?e.message:String(e),errorStack:e instanceof Error?e.stack:void 0}),{success:!1,error:`DECODE_ERROR`,message:`The shared configuration link is invalid or corrupted. An unexpected error occurred while decoding.`}}},lh=e=>{let{config:t,injections:n,canonical:r}=e,i=n;r&&n&&n.length>0&&(i=fh(n,dh(r)));let a=sh(t,i&&i.length>0?i:void 0);return`${window.location.origin+window.location.pathname}#${a}`},uh=()=>{let e=window.location.hash;return!e||e.length<=1?null:ch(e.substring(1))},dh=e=>{let t=new Set,n=new Set,r=new Set;if(!e||typeof e!=`object`)return{footprints:t,templates:n,outlines:r};if(e.pcbs&&typeof e.pcbs==`object`){for(let r of Object.values(e.pcbs))if(r&&typeof r==`object`&&(typeof r.template==`string`&&n.add(r.template),r.footprints&&typeof r.footprints==`object`))for(let e of Object.values(r.footprints))e&&typeof e.what==`string`&&t.add(e.what)}if(e.outlines&&typeof e.outlines==`object`)for(let t of Object.values(e.outlines)){if(!t||typeof t!=`object`)continue;let e=Array.isArray(t)?t:Object.values(t);for(let t of e){let e=t;e&&typeof e.what==`string`&&r.add(e.what)}}return{footprints:t,templates:n,outlines:r}},fh=(e,t)=>!e||e.length===0?[]:e.filter(e=>{let[n,r]=e,i=e=>r!==void 0&&e.has(r);return n===`footprint`?i(t.footprints):n===`template`?i(t.templates):n!==`outline`||i(t.outlines)}),ph=async(e,t,n,r)=>{try{await navigator.clipboard.writeText(e),t(!0),r?.(),n.current&&clearTimeout(n.current),n.current=setTimeout(()=>{t(!1)},2500)}catch(i){console.error(`Failed to copy shareable URI to clipboard:`,i);try{let i=document.createElement(`textarea`);i.value=e,i.style.position=`fixed`,i.style.opacity=`0`,document.body.appendChild(i),i.select();let a=document.execCommand(`copy`);if(document.body.removeChild(i),!a){H(`The browser rejected the copy command`,!1,`share_dialog`,`SHARE_LINK_COPY_FAILED`);return}t(!0),r?.(),n.current&&clearTimeout(n.current),n.current=setTimeout(()=>{t(!1)},2500)}catch(e){H(e instanceof Error?e:String(e),!1,`share_dialog`,`SHARE_LINK_COPY_FAILED`)}}},mh=({config:e,injections:t,onClose:n,"data-testid":r})=>{let i=A.useMemo(()=>t||[],[t]),[a,o]=A.useState(1),[s,c]=A.useState(!0),[l,u]=A.useState(!1),[d,f]=A.useState(null),[p,m]=A.useState(``),[h,g]=A.useState([]),[_,v]=A.useState(!1),[y,b]=A.useState(!1),x=A.useRef(null),S=A.useRef(null);A.useEffect(()=>{if(!s||_||i.length===0||a!==1)return;let t=!0;u(!0),f(null);let n=re();if(!n)f(`Could not initialize background worker.`),H(`The browser cannot start a worker`,!1,`share_dialog`,`GENERATION_WORKER_FAILED`),u(!1);else return n.onmessage=e=>{if(!t)return;let r=e.data;if(r.type===`success`){let{footprints:e,templates:t,outlines:n}=dh(r.results?.canonical),a=i.filter(W).map(([r,i,a])=>{let o;return o=r===`footprint`?e.has(i):r===`template`?t.has(i):r!==`outline`||n.has(i),{type:r,name:i,content:a,checked:o,isEligible:o}}).filter(e=>e.isEligible).map(({type:e,name:t,content:n,checked:r})=>({type:e,name:t,content:n,checked:r}));g(a),v(!0)}else if(r.type===`error`){let e=r.error||`Failed to analyze configuration.`;f(e),H(e,!1,`share_dialog`,r.code)}u(!1),n.terminate()},n.onerror=e=>{t&&(f(`Worker encountered an error during analysis.`),H(e.message||`Worker crash`,!1,`share_dialog`,`GENERATION_WORKER_FAILED`),u(!1),n.terminate())},n.postMessage({type:`generate`,inputConfig:e,injectionInput:i,requestId:`share-analysis-${Date.now()}`,options:{debug:!0}}),()=>{t=!1,n.terminate()}},[s,_,i,e,a]);let C=A.useRef(0);C.current=s?h.filter(e=>e.checked).length:0;let w=A.useCallback(e=>{V(`share_link_copied`,{has_injections:C.current>0,injections_count:C.current,source:e})},[]);A.useEffect(()=>{a===2&&p&&ph(p,b,S,()=>{w(`auto`)})},[p,a,w]),A.useEffect(()=>{let e=e=>{e.key===`Escape`&&n()};return window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`keydown`,e)}},[n]),A.useEffect(()=>{a===2&&x.current&&(x.current.focus(),x.current.select())},[a]),A.useEffect(()=>{let e=S;return()=>{e.current&&clearTimeout(e.current)}},[]);let T=e=>{g(t=>t.map((t,n)=>n===e?{...t,checked:!t.checked}:t))};return Z.jsx(hh,{"data-testid":r,onClick:e=>{e.target===e.currentTarget&&n()},children:Z.jsxs(gh,{"data-testid":r&&`${r}-box`,onClick:e=>e.stopPropagation(),children:[Z.jsx(_h,{onClick:n,"data-testid":r&&`${r}-close`,"aria-label":`Close dialog`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})}),a===1?Z.jsxs(Z.Fragment,{children:[Z.jsx(eg,{children:`Share Configuration`}),Z.jsx(tg,{children:`Configure what content should be included when sharing your keyboard design.`}),Z.jsx(ng,{children:Z.jsxs(rg,{htmlFor:`include-libraries-toggle`,children:[Z.jsx(ig,{id:`include-libraries-toggle`,type:`checkbox`,checked:s,onChange:e=>{let t=e.target.checked;c(t),t||(u(!1),f(null))},"aria-label":`Include custom libraries`}),Z.jsx(ag,{$checked:s}),Z.jsx(`span`,{children:`Include custom libraries`})]})}),s&&Z.jsxs(Z.Fragment,{children:[l&&Z.jsxs(og,{children:[Z.jsx(sg,{}),Z.jsx(`span`,{children:`Analyzing configuration...`})]}),d&&Z.jsx(cg,{children:d}),!l&&!d&&i.length===0&&Z.jsx(lg,{children:`No custom libraries loaded.`}),!l&&!d&&i.length>0&&h.length===0&&Z.jsx(lg,{children:`No custom footprints or libraries are used in this configuration.`}),!l&&!d&&h.length>0&&Z.jsx(ug,{children:h.map((e,t)=>Z.jsxs(dg,{children:[Z.jsx(fg,{id:`injection-${e.name}`,type:`checkbox`,checked:e.checked,onChange:()=>T(t),"aria-label":e.name}),Z.jsx(mg,{$type:e.type,children:e.type}),Z.jsx(pg,{htmlFor:`injection-${e.name}`,children:e.name})]},`${e.type}-${e.name}`))})]}),Z.jsx(_g,{children:Z.jsx(hg,{onClick:()=>{let t=s?h.filter(e=>e.checked):[],n=lh({config:e,injections:t.length>0?t.map(e=>[e.type,e.name,e.content]):void 0});m(n),o(2)},disabled:l,children:`Share`})})]}):Z.jsxs(Z.Fragment,{children:[Z.jsx(eg,{children:`Shareable Configuration Link`}),Z.jsx(tg,{children:`Share this link with others to let them view and use your keyboard configuration, including all of your custom footprints.`}),Z.jsxs(gg,{children:[Z.jsx(e_,{ref:x,type:`text`,value:p,readOnly:!0,"data-testid":r&&`${r}-input`,"aria-label":`Share link`}),Z.jsx(_g,{children:Z.jsxs(t_,{onClick:()=>{ph(p,b,S,()=>{w(`button`)})},"data-testid":r&&`${r}-copy`,"aria-label":y?`Link copied`:`Copy link`,children:[Z.jsx(`span`,{className:`material-symbols-outlined`,children:y?`check`:`content_copy`}),y?`Link copied`:`Copy link`]})})]})]})]})})},hh=S.div`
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
`,gh=S.div`
  background-color: ${Q.colors.backgroundLight};
  border: 1px solid ${Q.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 600px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  position: relative;
`,_h=S.button`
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
`,eg=S.h2`
  margin: 0 0 1rem 0;
  font-size: ${Q.fontSizes.h3};
  color: ${Q.colors.text};
  padding-right: 3rem;
`,tg=S.p`
  margin: 0 0 1.5rem 0;
  font-size: ${Q.fontSizes.base};
  color: ${Q.colors.textDark};
  line-height: 1.5;
`,ng=S.div`
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
`,rg=S.label`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  user-select: none;
  font-family: ${Q.fonts.body};
  font-size: ${Q.fontSizes.base};
  color: ${Q.colors.text};
`,ig=S.input`
  opacity: 0;
  width: 0;
  height: 0;
  position: absolute;
`,ag=S.span`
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
`,og=S.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 1.5rem 0;
  color: ${Q.colors.textDark};
`,sg=S.div`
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
`,cg=S.p`
  color: ${Q.colors.error};
  font-size: ${Q.fontSizes.sm};
  margin: 1rem 0;
  padding: 0.75rem;
  background-color: ${Q.colors.errorDark}22;
  border: 1px solid ${Q.colors.error};
  border-radius: 6px;
`,lg=S.p`
  color: ${Q.colors.textDarker};
  font-size: ${Q.fontSizes.sm};
  margin: 1rem 0;
  font-style: italic;
`,ug=S.div`
  max-height: 200px;
  overflow-y: auto;
  border: 1px solid ${Q.colors.border};
  border-radius: 6px;
  background-color: ${Q.colors.backgroundLighter};
  margin: 1rem 0 1.5rem 0;
  padding: 0.5rem;
`,dg=S.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem;
  border-radius: 4px;
  transition: background-color 0.15s ease;

  &:hover {
    background-color: ${Q.colors.backgroundLight};
  }
`,fg=S.input`
  cursor: pointer;
  width: 16px;
  height: 16px;
  accent-color: ${Q.colors.accent};
`,pg=S.label`
  cursor: pointer;
  flex: 1;
  color: ${Q.colors.text};
  font-size: ${Q.fontSizes.sm};
  user-select: none;
`,mg=S.span`
  font-size: ${Q.fontSizes.xs};
  font-weight: ${Q.fontWeights.bold};
  padding: 2px 6px;
  border-radius: 4px;
  text-transform: uppercase;
  color: ${Q.colors.white};
  background-color: ${e=>{switch(e.$type){case`footprint`:return Q.colors.badgeFootprint;case`outline`:return Q.colors.badgeOutline;case`template`:return Q.colors.badgeTemplate;default:return Q.colors.border}}};
`,hg=S.button`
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
`,gg=S.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: stretch;
`,_g=S.div`
  display: flex;
  justify-content: center;
  width: 100%;

  @media (min-width: 500px) {
    width: auto;
  }
`,e_=S.input`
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
`,t_=S.button`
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
`,n_=[{key:`trackWidthMm`,label:`Track width`},{key:`clearanceMm`,label:`Clearance`},{key:`viaDiameterMm`,label:`Via diameter`},{key:`viaDrillMm`,label:`Via drill`},{key:`edgeClearanceMm`,label:`Edge clearance`},{key:`holeClearanceMm`,label:`Hole clearance`},{key:`minNeckWidthMm`,label:`Min neck width`},{key:`minTrackWidthMm`,label:`Min track width`},{key:`minClearanceMm`,label:`Min clearance`},{key:`minViaDiameterMm`,label:`Min via diameter`},{key:`minViaDrillMm`,label:`Min via drill`}],r_=[{key:`maxPasses`,label:`Max passes`,min:1,max:2e3},{key:`timeLimitSeconds`,label:`Time limit (s)`,min:10,max:1800},{key:`seed`,label:`Seed`,min:0,max:0x7fffffff}],i_=e=>{let t=e.toFixed(2);return Number(t)===e?t:String(e)},a_=e=>({...Object.fromEntries(n_.map(({key:t})=>[t,i_(e[t])])),...Object.fromEntries(r_.map(({key:t})=>[t,String(e[t])])),extraRulesJson:e.extraRulesJson}),o_=e=>e.trim()===``?NaN:Number(e),s_=e=>Math.round(e*1e3),c_=e=>{let t={},n={};for(let{key:r,label:i}of n_){let a=o_(e[r]);Number.isFinite(a)&&s_(a)>=1?n[r]=a:t[r]=`${i} must be a number of at least 0.001 mm.`}for(let{key:r,label:i,min:a,max:o}of r_){let s=o_(e[r]);Number.isInteger(s)&&s>=a&&s<=o?n[r]=s:t[r]=`${i} must be a whole number from ${a} to ${o}.`}let{viaDrillMm:r,viaDiameterMm:i,minViaDrillMm:a,minViaDiameterMm:o}=n;r!==void 0&&i!==void 0&&s_(r)>=s_(i)&&(t.viaDrillMm=`The via drill must be smaller than the via diameter.`),a!==void 0&&o!==void 0&&s_(a)>=s_(o)&&(t.minViaDrillMm=`The min via drill must be smaller than the min via diameter.`);let{minNeckWidthMm:s,trackWidthMm:c}=n;s!==void 0&&c!==void 0&&s>c&&(t.minNeckWidthMm=`The min neck width must not be wider than the track width.`);let l=us(e.extraRulesJson).error;return l!==void 0&&(t.extraRulesJson=l),Object.keys(t).length>0?{errors:t}:{settings:{...n,extraRulesJson:e.extraRulesJson},errors:t}},l_=S.p`
  margin: 0;
  padding: 0.75rem 1rem 0;
  color: ${Q.colors.textDarker};
  font-size: ${Q.fontSizes.sm};
  line-height: 1.4;
`,u_=S.h5`
  margin: 0;
  padding: 0.75rem 1rem 0;
  color: ${Q.colors.text};
  font-size: ${Q.fontSizes.sm};
  font-weight: ${Q.fontWeights.semiBold};
`,d_=S.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
  gap: 0.75rem;
  padding: 0.5rem 1rem 0;
`,f_=S.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
`,p_=S.label`
  color: ${Q.colors.textDark};
  font-size: ${Q.fontSizes.sm};
`,m_=`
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
`,h_=S.input`
  ${m_}
`,g_=S.textarea`
  ${m_}
  min-height: 6rem;
  font-family: ${Q.fonts.code};
  resize: vertical;
`,__=S.span`
  color: ${Q.colors.error};
  font-size: ${Q.fontSizes.sm};
`,e1=S.details`
  padding: 0.75rem 1rem 0;
  color: ${Q.colors.textDark};
  font-size: ${Q.fontSizes.sm};

  summary {
    cursor: pointer;
    color: ${Q.colors.text};
    font-weight: ${Q.fontWeights.semiBold};
  }

  ${f_} {
    margin-top: 0.5rem;
  }
`,t1=S.div`
  display: flex;
  justify-content: flex-end;
  padding: 0.75rem 1rem;
`,n1=S.button`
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
`,r1=({settings:e,onChange:t,onReset:n})=>{let[r,i]=A.useState(()=>a_(e)),a=A.useId(),{errors:o}=c_(r),s=(e,n)=>{let a={...r,[e]:n};i(a);let o=c_(a);o.settings&&t(o.settings)},c=()=>{i(a_(rs)),n()},l=(e,t,n)=>{let i=`${a}-${e}`,c=`${i}-error`;return Z.jsxs(f_,{children:[Z.jsx(p_,{htmlFor:i,children:t}),Z.jsx(h_,{id:i,type:`number`,inputMode:`decimal`,min:n.min,max:n.max,step:n.step,value:r[e],"aria-invalid":o[e]!==void 0,"aria-describedby":o[e]?c:void 0,onChange:t=>s(e,t.target.value)}),o[e]&&Z.jsx(__,{id:c,children:o[e]})]},e)},u=`${a}-extraRulesJson`;return Z.jsxs(gm,{children:[Z.jsx(l_,{children:`The rules of the routed tracks and vias. The defaults are the two-layer capabilities of JLCPCB.`}),Z.jsx(u_,{children:`Rules (mm)`}),Z.jsx(d_,{children:n_.map(({key:e,label:t})=>l(e,t,{min:.001,step:.01}))}),Z.jsx(u_,{children:`Router`}),Z.jsx(d_,{children:r_.map(({key:e,label:t,min:n,max:r})=>l(e,t,{min:n,max:r,step:1}))}),Z.jsxs(e1,{children:[Z.jsx(`summary`,{children:`Advanced rules (JSON)`}),Z.jsxs(f_,{children:[Z.jsx(p_,{htmlFor:u,children:`Autorouter rule options laid over the rules above`}),Z.jsx(g_,{id:u,value:r.extraRulesJson,placeholder:`{"allowStackedVias": false}`,spellCheck:!1,"aria-invalid":o.extraRulesJson!==void 0,"aria-describedby":o.extraRulesJson?`${u}-error`:void 0,onChange:e=>s(`extraRulesJson`,e.target.value)}),o.extraRulesJson&&Z.jsx(__,{id:`${u}-error`,children:o.extraRulesJson})]})]}),Z.jsx(t1,{children:Z.jsx(n1,{type:`button`,onClick:c,children:`Reset to JLCPCB Defaults`})})]})},i1=v(),a1=(e,t)=>{let n=t.replace(/[/\\?%*:|"<>]/g,`_`)||`Untitled`,r=n,i=1;for(;e.has(r);)r=`${n}_${i}`,i++;return e.add(r),r},o1=(e,t)=>{let n=new Map;for(let r of t){let[t=`footprint`,i,a=``]=r;if(i===void 0)continue;let o=`footprints`;t===`outline`?o=`outlines`:t===`template`&&(o=`templates`);let s=e.folder(o);if(s){let e=i.split(`/`),r=e.pop(),c=s,l=o;for(let t of e){let e=`${l}/${t}`,r=n.get(e);r||(r=c.folder(t)||c,n.set(e,r)),c=r,l=e}r&&c.file(`${r}${sl(t,a)}`,a)}}},s1=(e,t,n,r,i)=>{if(n.demo?.svg&&e.file(`demo.svg`,n.demo.svg),n.outlines){let t=null;for(let[i,a]of Object.entries(n.outlines))(r||!i.startsWith(`_`))&&(a.dxf||a.svg)&&(t||=e.folder(`outlines`))&&(a.dxf&&t.file(`${i}.dxf`,a.dxf),a.svg&&t.file(`${i}.svg`,a.svg))}if(n.pcbs&&Object.keys(n.pcbs).length>0){let t=e.folder(`pcbs`);if(t){for(let[e,r]of Object.entries(n.pcbs)){let n=e.endsWith(`.kicad_pcb`)?e:`${e}.kicad_pcb`;t.file(n,r)}if(r){for(let[e,r]of Object.entries(n.pcbDsns??{}))t.file(`${e}.dsn`,r);for(let[e,r]of Object.entries(n.pcbSess??{}))t.file(`${e}.ses`,r)}}}if(n.cases){let t=null;for(let[r,a]of Object.entries(n.cases)){let n=!!a.jscad,o=i&&!!a.stl;(n||o)&&(t||=e.folder(`cases`))&&(a.jscad&&t.file(`${r}.jscad`,a.jscad),o&&a.stl&&t.file(`${r}.stl`,a.stl))}}if(r){let r=e.folder(`debug`);if(r){r.file(`raw.txt`,t);for(let[e,t]of Object.entries(n))[`canonical`,`points`,`units`].includes(e)&&r.file(`${e}.yaml`,JSON.stringify(t,null,2))}}},c1=async(e,t)=>{let n=await e.generateAsync({type:`blob`,compression:`DEFLATE`,compressionOptions:{level:9}}),r=new Date().toISOString().replace(/[:.]/g,`-`).split(`T`)[0];(0,i1.saveAs)(n,`${t}-${r}.zip`)},l1=async(e,t,n,r,i)=>{let a=new K.default;a.file(`config.yaml`,t);let o=a.folder(`outputs`);o&&s1(o,t,e,r,i),n&&n.length>0&&o1(a,n),await c1(a,`ergogen`)},u1=S.span`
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
`,d1=S.div`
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
`,f1=S.div`
  flex-grow: 1;
`,p1=S(mm)`
  display: none;

  @media (max-width: 475px) {
    display: flex;
  }
`,m1=S.button`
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
`,h1=S.div`
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  width: 100%;
  flex-grow: 1;
`,g1=S.div`
  display: flex;
  gap: 10px;
  align-items: stretch;
  padding: 10px;

  @media (max-width: 639px) {
    display: none;
  }
`,_1=S.div`
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  height: 100%;
  overflow: hidden;
  padding: 0;
`,e0=S(fp)`
  height: 100%;
`,t0=S.div`
  height: 100%;
  overflow-y: auto;
`,n0=S(al)`
  position: relative;
  flex-grow: 1;
  min-height: 0;
`,r0=S.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
`,i0=S.div`
  height: 100%;
  overflow-y: auto;
  padding: 0.5rem;

  @media (min-width: 640px) {
    padding: 1rem;
  }
`,a0=S.p`
  margin: 0;
  padding: 0 1rem 0.75rem;
  color: ${Q.colors.textDarker};
  font-size: ${Q.fontSizes.sm};
  line-height: 1.4;
`,o0=S.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (min-width: 640px) {
    display: none;
  }
`,s0=S.button`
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
`,c0=S.div`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100%;
  display: flex;
  flex-direction: row;

  @media (max-width: 639px) {
    width: ${e=>e.$fullWidth?`100%`:`auto`};
  }
`,l0=S.div`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100%;
`,u0=S.div`
  display: flex;
  height: 100%;
  min-height: 0;
  width: 100%;
`,d0=({pwaState:e})=>{let[t,n]=A.useState({key:`demo.svg`,extension:`svg`,content:``}),[r,i]=A.useState(!1),a=e=>{n(e),f?.showConfig||f?.setShowDownloads(!1)},[o,s]=A.useState({key:-1,type:``,name:``,content:``}),[c,l]=A.useState(!1),[u,d]=A.useState(window.innerWidth<=639),f=il();A.useEffect(()=>{let e=()=>{d(window.innerWidth<=639)};return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),D(nm()?`meta+enter`:`ctrl+enter`,e=>{(e?.target)?.closest?.(`.monaco-editor`)||f&&(V(`shortcut_used`,{action:`generate`}),f.generateNow(tc(f),f.injectionInput,{pointsonly:!1,isManual:!0}).catch(U(f.setError,`Failed to generate`)))},{enableOnFormTags:!0,preventDefault:!0,ignoreEventWhen:e=>!!e.target?.closest?.(`.monaco-editor`)}),A.useEffect(()=>{if(o.key===-1||o.name===``||o.content===``)return;let e=[o.type,o.name,o.content],t=[];Array.isArray(f?.injectionInput)&&(t=[...f.injectionInput]);let n=t.length;if(n===0||n===o.key)t.push(e),s({...o,key:n});else{let n=t[o.key];if(!n||n[0]===o.type&&n[1]===o.name&&n[2]===o.content)return;t=t.map((t,n)=>n===o.key?e:t)}f?.setInjectionInput(t)},[f,o]);let p=tc(f),m=tm(f?.results,t.key,t.extension,p),h=A.useRef(null),g=!!f?.results;if(A.useEffect(()=>{if(!g){h.current=null;return}if(!m.key||!m.extension)return;let e=`${m.key}|${m.extension}`;h.current!==e&&(h.current=e,V(`preview_loaded`,{preview_type:m.extension,preview_kind:(e=>_p.get(e)??em.find(([t])=>e.startsWith(t))?.[1]??`other`)(m.key)}))},[m.key,m.extension,g]),!f)return null;let _=e=>{let t={...o,name:e.target.value};s(t)},v=e=>{if(!Array.isArray(f?.injectionInput))return;V(`injection_deleted`,{injection_type:B(e.type)});let t=[...f.injectionInput].filter((t,n)=>n!==e.key);if(f.setInjectionInput(t),o.key===e.key)s({key:-1,type:``,name:``,content:``});else if(o.key>=e.key){let e={...o,key:o.key-1};s(e)}},y=()=>{let e=f.getRealtimeConfigInput?.()??f.configInput;if(e===void 0)return;V(`download_button_clicked`,{download_type:`yaml`,source:`editor`});let t=document.createElement(`a`),n=new Blob([e],{type:`text/yaml`});t.href=URL.createObjectURL(n),t.download=`config.yaml`,document.body.appendChild(t),t.click(),URL.revokeObjectURL(t.href),document.body.removeChild(t)},b=()=>{p&&(V(`share_button_clicked`,{has_injections:!!f.injectionInput?.length,injections_count:f.injectionInput?.length||0,source:`subheader`}),i(!0))},x=()=>{f.results&&p&&!f.isGenerating&&!f.isJscadConverting&&(V(`archive_single_downloaded`,{has_injections:!!f.injectionInput?.length,injections_count:f.injectionInput?.length||0,stored_configs_count:f.configs?.length||0,source:`subheader`}),l1(f.results,p,f.injectionInput,f.debug,f.stlPreview).catch(U(f.setError,`Failed to create the archive`)))},S=()=>{f.generateNow(p,f.injectionInput,{pointsonly:!1,isManual:!0}).catch(U(f.setError,`Failed to generate`))};return Z.jsxs(Z.Fragment,{children:[r&&Z.jsx(mh,{config:p,injections:f.injectionInput||[],onClose:()=>i(!1)}),Z.jsxs(_1,{children:[!f.showSettings&&Z.jsxs(d1,{children:[Z.jsx(mm,{className:f.showConfig?`active`:``,onClick:()=>f.setShowConfig(!0),"aria-label":`Show configuration panel`,"data-testid":`mobile-config-button`,children:`Config`}),Z.jsx(mm,{className:f.showConfig?``:`active`,onClick:()=>f.setShowConfig(!1),"aria-label":`Show outputs panel`,"data-testid":`mobile-outputs-button`,children:`Outputs`}),Z.jsx(f1,{}),f.showConfig&&Z.jsxs(Z.Fragment,{children:[Z.jsx(m1,{onClick:S,"aria-label":`Generate configuration`,"data-testid":`mobile-generate-button`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`refresh`})}),Z.jsx(p1,{onClick:b,disabled:!p,"aria-label":`Share configuration`,"data-testid":`mobile-share-button`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`share`})}),Z.jsx(mm,{onClick:y,"aria-label":`Download configuration`,"data-testid":`mobile-download-button`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`download`})})]}),!f.showConfig&&Z.jsxs(Z.Fragment,{children:[Z.jsx(p1,{onClick:x,disabled:f.isGenerating||f.isJscadConverting,"aria-label":`Download archive of all generated files`,"data-testid":`mobile-download-outputs-button`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`archive`})}),Z.jsx(mm,{onClick:()=>f.setShowDownloads(!f.showDownloads),"aria-label":f.showDownloads?`Hide downloads panel`:`Show downloads panel`,"data-testid":`mobile-downloads-toggle-button`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:f.showDownloads?`expand_content`:`collapse_content`})})]})]}),Z.jsx(u0,{children:f.showSettings?Z.jsxs(Z.Fragment,{children:[Z.jsx(pp,{initialWidth:Math.max(350,window.innerWidth*.15),minWidth:150,maxWidth:`70%`,side:`left`,"data-testid":`settings-panel`,style:{display:c&&u?`none`:void 0},children:Z.jsxs(i0,{children:[Z.jsxs(r0,{children:[Z.jsx(hm,{children:`General`}),Z.jsxs(gm,{children:[Z.jsx(pm,{optionId:`autogen`,label:`Auto-generate`,description:`Automatically generate new outputs and update previews on changes.`,setSelected:f.setAutoGen,checked:f.autoGen,"aria-label":`Enable auto-generate`}),Z.jsx(pm,{optionId:`autogen3d`,label:`Auto-generate PCB & 3D`,description:`Build 3D models and PCB files during generation (can be slow).`,setSelected:f.setAutoGen3D,checked:f.autoGen3D,"aria-label":`Enable auto-generate PCB and 3D (slow)`}),Z.jsx(pm,{optionId:`debug`,label:`Debug`,description:`Include debug files in the outputs.`,setSelected:f.setDebug,checked:f.debug,"aria-label":`Enable debug mode`})]}),Z.jsx(hm,{children:`Previews (Experimental)`}),Z.jsxs(gm,{children:[Z.jsx(pm,{optionId:`kicanvasPreview`,label:`KiCad Preview`,description:`Render interactive PCB layouts using KiCanvas.`,setSelected:f.setKicanvasPreview,checked:f.kicanvasPreview,"aria-label":`Enable KiCad preview (experimental)`}),Z.jsx(pm,{optionId:`stlPreview`,label:`STL Preview`,description:`Render 3D preview of generated cases.`,setSelected:f.setStlPreview,checked:f.stlPreview,"aria-label":`Enable STL preview (experimental)`})]}),Z.jsx(hm,{children:`Experimental`}),Z.jsxs(gm,{children:[Z.jsx(pm,{optionId:`autorouting`,label:`Autorouting`,description:`Route the tracks of a KiCad 8 PCB in your browser, on demand, with the Autoroute button of the PCB in Outputs.`,setSelected:f.setAutorouting,checked:f.autorouting,"aria-label":`Enable autorouting (experimental)`}),f.autorouting&&!f.autoGen3D&&Z.jsx(a0,{children:`With Auto-generate PCB & 3D off, PCBs to route come only from Generate.`})]}),f.autorouting&&Z.jsx(r1,{settings:f.autoroutingSettings,onChange:f.setAutoroutingSettings,onReset:f.resetAutoroutingSettings}),Z.jsx(hm,{children:`Privacy`}),Z.jsx(gm,{children:Z.jsx(pm,{optionId:`sendUsageMetrics`,label:`Send Usage Metrics`,description:`Help improve Ergogen Web UI by sharing usage statistics and telemetry. Your configs are not sent.`,setSelected:f.setSendUsageMetrics,checked:f.sendUsageMetrics,disabled:!1,"aria-label":`Send usage metrics`})}),e&&Z.jsxs(Z.Fragment,{children:[Z.jsx(hm,{children:`Offline`}),Z.jsx(gm,{children:Z.jsx(ah,{isAvailable:e.isAvailable,isInstalled:e.isInstalled,isInstalling:e.isInstalling,onInstall:e.onInstall})})]})]}),Z.jsx(pf,{setInjectionToEdit:s,deleteInjection:v,injectionToEdit:o,onInjectionSelect:()=>l(!0),"data-testid":`injections-container`})]})}),Z.jsx(c0,{$fullWidth:c&&u,children:Z.jsxs(h1,{children:[u&&Z.jsxs(o0,{children:[Z.jsxs(sf,{as:`h4`,style:{marginTop:0},children:[o.type?o.type.charAt(0).toUpperCase()+o.type.slice(1):`Footprint`,` `,`name`]}),Z.jsx(s0,{onClick:()=>{l(!1),s({key:-1,type:``,name:``,content:``})},"aria-label":`Close editor`,"data-testid":`mobile-editor-close`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})})]}),!u&&Z.jsxs(sf,{as:`h4`,children:[o.type?o.type.charAt(0).toUpperCase()+o.type.slice(1):`Footprint`,` `,`name`]}),Z.jsx(rm,{value:o.name,onChange:_,disabled:o.key===-1,"aria-label":`${o.type?o.type.charAt(0).toUpperCase()+o.type.slice(1):`Footprint`} name`,"data-testid":`footprint-name-input`}),Z.jsxs(sf,{as:`h4`,children:[o.type?o.type.charAt(0).toUpperCase()+o.type.slice(1):`Footprint`,` `,`code`]}),Z.jsx(cl,{injection:o,setInjection:s,options:{readOnly:o.key===-1}})]})})]}):Z.jsxs(Z.Fragment,{children:[f.showConfig&&Z.jsx(pp,{initialWidth:Math.max(200,window.innerWidth*.33),minWidth:250,maxWidth:`60%`,side:`left`,"data-testid":`config-panel`,children:Z.jsxs(h1,{children:[Z.jsx(n0,{"data-testid":`config-editor`}),Z.jsxs(g1,{children:[Z.jsx(ld,{onClick:S,"aria-label":`Generate configuration`,"data-testid":`generate-button`,children:Z.jsxs(`span`,{style:{display:`flex`,alignItems:`center`,width:`100%`,justifyContent:`center`},children:[Z.jsx(`span`,{children:`Generate`}),Z.jsx(u1,{children:Z.jsx(Z.Fragment,{children:Z.jsxs(`span`,{children:[nm()?`⌘`:`Ctrl`,`\xA0⏎`]})})})]})}),Z.jsx(mm,{onClick:y,"aria-label":`Download configuration`,"data-testid":`download-config-button`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`download`})})]})]})}),Z.jsx(c0,{$fullWidth:!f.showConfig,children:f.showDownloads?Z.jsxs(Z.Fragment,{children:[Z.jsx(l0,{children:Z.jsx(e0,{"data-testid":`${m.key}-file-preview`,previewExtension:m.extension,previewKey:`${m.key}-${f.resultsVersion}`,previewContent:m.content})}),Z.jsx(pp,{initialWidth:Math.max(150,window.innerWidth*.15),minWidth:105,maxWidth:`30%`,side:`right`,"data-testid":`downloads-panel`,children:Z.jsx(t0,{children:Z.jsx(gu,{setPreview:a,previewKey:m.key,"data-testid":`downloads-container`})})})]}):Z.jsx(l0,{children:Z.jsx(e0,{"data-testid":`${m.key}-file-preview`,previewExtension:m.extension,previewKey:`${m.key}-${f.resultsVersion}`,previewContent:m.content})})})]})})]})]})},f0=e=>`meta:
  engine: ${e}
units:
points:
  zones:
    matrix:
outlines:
pcbs:
cases:
`,p0={label:`Empty YAML configuration`,author:`ceoloide`,value:f0(`4.3.0`)},m0=[{label:`Empty configurations`,options:[p0]},{label:`Simple (points only)`,options:[{label:`Absolem`,author:`MrZealot`,value:`meta:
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
`}]}],h0=e=>{let t=k.load(e.value),n=t?.meta?.engine??t?.[`meta.engine`];return n===null?void 0:n},g0=(e,t=pn())=>{let n=h0(e);return n===void 0||typeof n==`string`&&hn(t,n)},_0=(e=pn())=>m0.map(t=>({...t,options:t.options.filter(t=>g0(t,e))})).filter(e=>e.options.length>0),ev=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=e=>{e.target?.result&&typeof e.target.result==`string`?t(e.target.result):n(Error(`Failed to read file as text`))},r.onerror=()=>n(Error(`Failed to read file`)),r.readAsText(e)}),tv=async e=>{let t=e.name.toLowerCase().split(`.`).pop(),n=t===`zip`||t===`ekb`;if(tr(e.size,n),t===`yaml`||t===`yml`||t===`json`)return{config:await ev(e),footprints:[],outlines:[],templates:[]};if(n){let t=await rr(await e.arrayBuffer()),n=t.injections.filter(e=>e.type===`footprint`).map(e=>({name:e.name,content:e.content})),r=t.injections.filter(e=>e.type===`outline`).map(e=>({name:e.name,content:e.content})),i=t.injections.filter(e=>e.type===`template`).map(e=>({name:e.name,content:e.content}));return{config:t.config,footprints:n,outlines:r,templates:i}}throw Error(`Unsupported file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb`)},nv=()=>Z.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`16`,height:`16`,fill:`currentColor`,className:`bi bi-github`,viewBox:`0 0 98 96`,children:Z.jsx(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z`,fill:`currentColor`})}),rv=()=>Z.jsxs(`svg`,{width:`16`,height:`16`,viewBox:`0 0 4.2333332 4.2333335`,version:`1.1`,fill:`currentColor`,children:[Z.jsxs(`defs`,{children:[Z.jsxs(`linearGradient`,{id:`linearGradient6924-6`,children:[Z.jsx(`stop`,{style:{stopColor:`#ffffff`,stopOpacity:0},offset:`0`}),Z.jsx(`stop`,{offset:`0.49517274`,style:{stopColor:`#ffffff`,stopOpacity:.3}}),Z.jsx(`stop`,{style:{stopColor:`#ffffff`,stopOpacity:.3},offset:`1`})]}),Z.jsx(`linearGradient`,{id:`linearGradient6918-3`,x1:`42519.285`,y1:`-7078.7891`,x2:`42575.336`,y2:`-6966.9307`,gradientUnits:`userSpaceOnUse`,href:`#linearGradient6924-6`})]}),Z.jsxs(`g`,{transform:`matrix(0.06551432,0,0,0.06551432,-2.232417,-1.431776)`,children:[Z.jsx(`path`,{id:`path6733-5`,style:{fontVariationSettings:`normal`,opacity:1,vectorEffect:`none`,fill:`url(#linearGradient6918-3)`,fillOpacity:1,stroke:`none`,strokeWidth:3.67846,strokeLinecap:`butt`,strokeLinejoin:`miter`,strokeMiterlimit:2,strokeDashoffset:0,strokeOpacity:1,paintOrder:`stroke markers fill`,stopColor:`#000000`,stopOpacity:1},d:`m 42519.285,-7078.7891 a 0.76086879,0.56791688 0 0 0 -0.738,0.6739 l 33.586,125.8886 a 87.182358,87.182358 0 0 0 39.381,-33.7636 l -71.565,-92.5196 a 0.76086879,0.56791688 0 0 0 -0.664,-0.2793 z`,transform:`matrix(0.37058478,0,0,0.37058478,-15690.065,2662.0533)`}),Z.jsx(`path`,{id:`path360787`,style:{opacity:1,fill:`#ffffff`,fillOpacity:1,strokeWidth:17.0055,paintOrder:`markers fill stroke`,stopColor:`#000000`},d:`m 11249.461,-1883.6961 c -12.74,0 -23.067,10.3275 -23.067,23.0671 0,4.3335 1.22,8.5795 3.522,12.2514 l 19.232,-24.8636 c 0.138,-0.1796 0.486,-0.1796 0.624,0 l 19.233,24.8646 c 2.302,-3.6721 3.523,-7.9185 3.523,-12.2524 0,-12.7396 -10.327,-23.0671 -23.067,-23.0671 z`,transform:`matrix(1.4006354,0,0,1.4006354,-15690.065,2662.0533)`})]})]}),iv=()=>Z.jsx(`svg`,{width:`16`,height:`16`,viewBox:`0 0 212 212`,fill:`none`,stroke:`currentColor`,children:Z.jsxs(`g`,{transform:`translate(6,6)`,children:[Z.jsx(`path`,{d:`M58 168 v-98 a50 50 0 0 1 50-50 h20`,strokeWidth:`25`}),Z.jsx(`path`,{d:`M58 168 v-30 a50 50 0 0 1 50-50 h20`,strokeWidth:`25`}),Z.jsx(`circle`,{cx:`142`,cy:`20`,r:`18`,strokeWidth:`15`}),Z.jsx(`circle`,{cx:`142`,cy:`88`,r:`18`,strokeWidth:`15`}),Z.jsx(`circle`,{cx:`58`,cy:`180`,r:`18`,strokeWidth:`15`})]})}),av=S.div`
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
`,ov=S.div`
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
`,sv=S.div`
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
`,cv=S.div`
  background-color: ${Q.colors.backgroundLight};
  border: 3px dashed ${Q.colors.accent};
  border-radius: 8px;
  padding: 2rem;
  font-size: ${Q.fontSizes.h3};
  color: ${Q.colors.text};
  text-align: center;
`,lv=S.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;

  @media (max-width: 640px) {
    padding: 1rem 0.5rem;
  }
`,uv=S.h1`
  font-size: ${Q.fontSizes.h1};
  text-align: center;
  margin-bottom: 1rem;
`,dv=S.p`
  font-size: ${Q.fontSizes.lg};
  text-align: center;
  margin-bottom: 3rem;
  color: ${Q.colors.textDark};
`,fv=S.div`
  display: flex;
  gap: 2rem;
  margin-bottom: 3rem;
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: 900px) {
    flex-direction: column;
    gap: 1.5rem;
  }
`,pv=S.div`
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
`,mv=S.div`
  display: flex;
  gap: 0.5rem;
  width: 100%;
  min-width: 0;

  button {
    flex-shrink: 0;
  }
`,hv=S.div`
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
`,gv=S.div`
  position: relative;
  display: flex;
  align-items: center;
  flex-shrink: 0;
  user-select: none;
`,_v=S.button`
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
`,ey=S.div`
  width: 1px;
  background-color: ${Q.colors.border};
  margin: 0.75rem 0;
  flex-shrink: 0;
`,ty=S.input`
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
`,ny=S.div`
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
`,ry=S.div`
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
`,iy=S($)`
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
`,ay=S.input`
  display: none;
`,oy=S.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
`,sy=S.div`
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
`,cy=S.img`
  width: 100%;
  height: 150px;
  object-fit: contain;
  padding: 8px;
  box-sizing: border-box;
  background-color: ${Q.colors.backgroundLighter};
`,ly=S.div`
  padding: 1rem;
  font-weight: ${Q.fontWeights.semiBold};
  text-align: center;
`,uy=S.div`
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
`,dy=S.div`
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
`,fy=[{value:`github`,name:`GitHub`,Icon:nv},{value:`codeberg`,name:`Codeberg`,Icon:rv},{value:`forgejo`,name:`Forgejo`,Icon:iv}],py=e=>e?.focus(),my=()=>{let e=pn(),t=A.useMemo(()=>_0(e).flatMap(e=>e.options).filter(e=>e.label!==`Empty YAML configuration`),[e]),n=g0(p0,e)?p0.value:f0(e),r=s(),i=il(),[a,o]=A.useState(``),[c,l]=A.useState(`github`),[u,d]=A.useState(!1),[f,p]=A.useState(!1),m=u||f,[h,g]=A.useState(!1),_=A.useRef(null),v=A.useRef(null),[y,b]=A.useState(!1),{name:x,Icon:S}=fy.find(({value:e})=>e===c),C=()=>{v.current?.focus(),b(!1)},w=e=>{l(e),C()},T=e=>{(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(e.preventDefault(),b(!0))},E=(e,t)=>{if(e.key===`Tab`){C();return}let{previousElementSibling:n,nextElementSibling:r}=e.currentTarget;switch(e.key){case`ArrowDown`:r?.focus();break;case`ArrowUp`:n?.focus();break;case`Enter`:case` `:w(t);break;case`Escape`:C();break;default:return}e.preventDefault()},D=A.useRef(!0),O=A.useRef(0),k=A.useRef(!1),ee=A.useRef(i);ee.current=i,A.useEffect(()=>{D.current=!0;let e=e=>{_.current&&!_.current.contains(e.target)&&b(!1)};return document.addEventListener(`mousedown`,e),()=>{D.current=!1,k.current&&(k.current=!1,ee.current?.setIsGenerating(!1)),document.removeEventListener(`mousedown`,e)}},[]);let[te,ne]=A.useState(!1),re=e=>{o(e),e.includes(`github.com/`)?l(`github`):e.includes(`codeberg.org/`)?l(`codeberg`):(e.startsWith(`http://`)||e.startsWith(`https://`)||e.includes(`/`)&&!e.includes(`github.com/`)&&!e.includes(`codeberg.org/`)&&e.split(`/`)[0]?.includes(`.`))&&l(`forgejo`)},{currentConflict:ie,processInjectionsWithConflictResolution:ae,handleConflictResolution:j,handleConflictCancel:oe,clearConflicts:M}=dn({setInjectionInput:e=>i?.setInjectionInput(e),setConfigInput:e=>{i?.createNewConfig(e)},generateNow:async(e,t,n)=>{k.current=!1,i&&(e||i.setIsGenerating(!1),await i.generateNow(e,t,n))},getCurrentInjections:()=>i?.injectionInput||[],onConflictPause:()=>{k.current=!1,i?.setIsGenerating(!1)},onComplete:async()=>{g(!0)},setError:e=>i?.setError(e)});A.useEffect(()=>{let e=new URLSearchParams(window.location.search),t=e.has(`github`)||e.has(`codeberg`)||e.has(`forgejo`)||e.has(`gitea`);!ie&&(h||t)&&i?.configInput&&(r(`/`),g(!1))},[h,ie,i?.configInput,r]),A.useEffect(()=>{i?.pruneDeletedConfigs?.()},[i]);let N=async e=>{if(i){O.current+=1,M(),p(!1),d(!1),k.current&&(k.current=!1,i.setIsGenerating(!1));let r=e===n,a=`unknown`;if(r)a=`empty_configuration`;else{let n=t.find(t=>t.value===e);n&&(a=n.label.toLowerCase().replace(/\s+/g,`_`))}V(`example_loaded`,{example_name:a,is_empty:r}),i.createNewConfig(e),await i.generateNow(e,i.injectionInput,{pointsonly:!1}),g(!0)}},se=async e=>{if(i){let t=i.configs.find(t=>t.id===e);t&&(O.current+=1,M(),p(!1),d(!1),k.current&&(k.current=!1,i.setIsGenerating(!1)),i.selectConfig(e),V(`saved_config_loaded`,{stored_configs_count:i.configs.length}),await i.generateNow(t.config,i.injectionInput,{pointsonly:!1}),g(!0))}},ce=[...i?.configs||[]].sort((e,t)=>new Date(t.updatedAt).getTime()-new Date(e.updatedAt).getTime()).slice(0,4),P=async(e,t,n,r,a=null,o)=>{if(!i)throw Error(`Configuration context not available`);let s=nr(e,t,n);await ae(s,r,a,o)},F=async(e,t)=>{await j(e,t)},le=()=>{k.current=!1,oe(),d(!1),p(!1),i?.setIsGenerating(!1)},ue=()=>{if(!a||!i)return;let{setError:e,clearError:t,setIsGenerating:n}=i,r=++O.current;M(),d(!1),p(!0),n(!0),t(),V(`repo_loaded`,{provider:c});let o=ui(c,a);`error`in o?(k.current=!1,e(o.error),H(o.error,!1,`repository_load`,`REPOSITORY_LOAD_FAILED`),p(!1),n(!1)):(k.current=!0,si(o.url).then(async t=>{if(D.current&&r===O.current&&i){t.rateLimitWarning&&e(t.rateLimitWarning);try{await P(t.footprints,t.outlines,t.templates||[],t.config)}catch(e){throw Error(`Failed to process footprints: ${e instanceof Error?e.message:`Unknown error`}`)}}}).catch(t=>{D.current&&r===O.current&&(k.current=!1,e(`Failed to load from ${c===`github`?`GitHub`:c===`codeberg`?`Codeberg`:`Forgejo/Gitea`} repository: ${t.message}`),H(t,!1,`repository_load`,`REPOSITORY_LOAD_FAILED`),i?.setInfo(null),p(!1),n(!1))}).finally(()=>{D.current&&r===O.current&&p(!1)}))},I=A.useRef(null),de=()=>{I.current?.click()},fe=async e=>{if(!i)return;let{setError:t,clearError:n,setIsGenerating:r}=i,a=++O.current;M(),p(!1),d(!0),r(!0),k.current=!0,n(),V(`local_file_loaded`,{file_type:lt(e.name),file_size:e.size});try{let t=await tv(e);if(!D.current||a!==O.current)return;await P(t.footprints,t.outlines,t.templates||[],t.config)}catch(e){if(!D.current||a!==O.current)return;k.current=!1,t(`Failed to load local file: ${e instanceof Error?e.message:`Unknown error`}`),H(e instanceof Error?e:String(e),!1,`local_file`,`LOCAL_FILE_LOAD_FAILED`),i.setInfo(null),d(!1),r(!1)}finally{D.current&&a===O.current&&d(!1)}},pe=async e=>{let t=e.target.files?.[0];t&&(e.target.value=``,await fe(t))},me=e=>{e.preventDefault(),e.stopPropagation(),m||ne(!0)},he=e=>{e.preventDefault(),e.stopPropagation()},ge=e=>{if(e.preventDefault(),e.stopPropagation(),m)return;let t=e.currentTarget,n=e.relatedTarget;n&&t.contains(n)||ne(!1)},_e=async e=>{if(e.preventDefault(),e.stopPropagation(),m)return;ne(!1);let t=Array.from(e.dataTransfer.files),n=[`.yaml`,`.yml`,`.json`,`.zip`,`.ekb`],r=t.find(e=>{let t=e.name.toLowerCase();return n.some(e=>t.endsWith(e))});if(r)await fe(r);else if(t.length>0&&i){let e=`Invalid file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb`;i.setError(e),H(e,!1,`local_file`,`LOCAL_FILE_LOAD_FAILED`)}},L=U(i?.setError,`Failed to load the configuration`);return Z.jsxs(ov,{$isDragging:te,onDragEnter:me,onDragOver:he,onDragLeave:ge,onDrop:e=>{_e(e).catch(L)},"data-testid":`welcome-page-wrapper`,children:[Z.jsx(sv,{$isVisible:te,children:Z.jsx(cv,{children:`Drop file here to load configuration`})}),ie&&Z.jsx(md,{injectionName:ie.name,injectionType:ie.type,onResolve:(e,t)=>{F(e,t).catch(L)},onCancel:le,"data-testid":`conflict-dialog`}),Z.jsxs(lv,{children:[Z.jsx(uv,{children:`Ergogen Web UI`}),Z.jsxs(dv,{children:[`A web-based interface for Ergogen, the ergonomic keyboard generator.`,Z.jsx(`br`,{}),`Start a new design below.`]}),Z.jsxs(fv,{children:[Z.jsxs(pv,{children:[Z.jsx(`h2`,{children:`Start Fresh`}),Z.jsx(`p`,{children:`Begin with a completely blank slate.`}),Z.jsx($,{onClick:()=>{N(n).catch(L)},"aria-label":`Start with empty configuration`,"data-testid":`empty-config-button`,children:`Empty Configuration`})]}),Z.jsxs(pv,{children:[Z.jsx(`h2`,{children:`From Local File`}),Z.jsx(`p`,{children:`Load a configuration from your computer. Supports *.yaml, *.json, *.zip, and *.ekb files.`}),Z.jsx(ay,{ref:I,type:`file`,accept:`.yaml,.yml,.json,.zip,.ekb`,onChange:e=>{pe(e).catch(L)},disabled:m,"aria-label":`Select local file to load`,"data-testid":`local-file-input`}),Z.jsx($,{onClick:de,disabled:m,"aria-label":`Select local file to load`,"data-testid":`local-file-button`,children:u?Z.jsxs(Z.Fragment,{children:[Z.jsx(av,{}),` Loading...`]}):`Choose File`})]}),Z.jsxs(pv,{children:[Z.jsx(`h2`,{children:`From Repo`}),Z.jsx(`p`,{children:`Link to a YAML config file on a Git provider (e.g. GitHub, Codeberg, Forgejo), or simply a repository name like "user/repo".`}),Z.jsx(mv,{children:Z.jsxs(hv,{children:[Z.jsxs(gv,{ref:_,children:[Z.jsxs(_v,{ref:v,type:`button`,onClick:()=>b(!y),onKeyDown:T,disabled:m,"aria-label":`Repository provider source: ${x}`,"aria-haspopup":`listbox`,"aria-expanded":y,children:[Z.jsx(S,{}),Z.jsx(`span`,{className:`material-symbols-outlined`,children:`arrow_drop_down`})]}),y&&Z.jsx(ny,{role:`listbox`,"aria-label":`Repository provider source`,children:fy.map(({value:e,name:t,Icon:n})=>Z.jsxs(ry,{ref:e===c?py:void 0,role:`option`,"aria-selected":e===c,tabIndex:-1,$active:e===c,onClick:()=>w(e),onKeyDown:t=>E(t,e),children:[Z.jsx(n,{}),t]},e))})]}),Z.jsx(ey,{}),Z.jsx(ty,{placeholder:c===`forgejo`?`host/user/repo`:`user/repo`,value:a,onChange:e=>re(e.target.value),onKeyDown:e=>{e.key===`Enter`&&!m&&a.trim()!==``&&(e.preventDefault(),ue())},disabled:m,"aria-label":`Repository URL or path`,"data-testid":`repo-input`}),Z.jsx(iy,{onClick:ue,disabled:m||!a,"aria-label":`Load configuration from repository`,"data-testid":`repo-load-button`,children:f?Z.jsx(av,{}):Z.jsx(`span`,{className:`material-symbols-outlined`,style:{display:`block`},children:`cloud_download`})})]})})]})]}),ce.length>0&&Z.jsxs(Z.Fragment,{children:[Z.jsx(`h2`,{style:{textAlign:`center`,marginBottom:`2rem`,fontSize:Q.fontSizes.h2},children:`Pick up where you left`}),Z.jsx(oy,{style:{marginBottom:`3rem`},children:ce.map(e=>Z.jsxs(sy,{onClick:()=>{se(e.id).catch(L)},"aria-label":`Load ${e.name} configuration`,"data-testid":`saved-config-${e.name.toLowerCase().replace(/\s+/g,`-`)}`,children:[e.previewSvg?Z.jsx(uy,{dangerouslySetInnerHTML:{__html:e.previewSvg}}):Z.jsx(dy,{children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`keyboard_off`})}),Z.jsx(ly,{children:e.name})]},e.id))})]}),t.length>0&&Z.jsxs(Z.Fragment,{children:[Z.jsx(`h2`,{style:{textAlign:`center`,marginBottom:`2rem`,fontSize:Q.fontSizes.h2},children:`Or start from an example`}),Z.jsx(oy,{children:t.map(e=>Z.jsxs(sy,{onClick:()=>{N(e.value).catch(L)},"aria-label":`Load ${e.label} example`,"data-testid":`example-${e.label.toLowerCase().replace(/\s+/g,`-`)}`,children:[Z.jsx(cy,{src:`/images/previews/${e.label.toLowerCase().replace(/[\s()]/g,`_`)}.svg`,alt:`${e.label} preview`}),Z.jsx(ly,{children:e.label})]},e.label))})]})]})]})},hy=({versionInfo:e,"data-testid":t})=>{let[n,r]=A.useState(!1),i=A.useRef(null);return A.useEffect(()=>{if(!n)return;let e=()=>{r(!1)};return window.addEventListener(`click`,e),()=>{window.removeEventListener(`click`,e)}},[n]),A.useEffect(()=>()=>{i.current&&clearTimeout(i.current)},[]),Z.jsxs(gy,{onMouseEnter:()=>{i.current&&clearTimeout(i.current),r(!0)},onMouseLeave:()=>{i.current=setTimeout(()=>{r(!1)},250)},"data-testid":t,children:[Z.jsx(_y,{onClick:e=>{e.stopPropagation(),r(e=>!e)},"data-testid":t&&`${t}-badge`,"aria-label":`Custom Ergogen version indicator`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`science`})}),n&&Z.jsxs(e2,{onMouseEnter:()=>{i.current&&clearTimeout(i.current)},onMouseLeave:()=>{i.current=setTimeout(()=>{r(!1)},250)},onClick:e=>e.stopPropagation(),"data-testid":t&&`${t}-popover`,children:[Z.jsx(t2,{children:`Custom Ergogen Version`}),Z.jsx(n2,{children:`This website is running a custom version of Ergogen for development and preview purposes.`}),Z.jsxs(r2,{href:e.url,target:`_blank`,rel:`noopener noreferrer`,"data-testid":t&&`${t}-link`,children:[Z.jsx(`span`,{children:e.label}),Z.jsx(`span`,{className:`material-symbols-outlined open-icon`,children:`open_in_new`})]})]})]})},gy=S.span`
  position: relative;
  display: inline-flex;
  align-items: center;
  transform: translateY(-5px);
`,_y=S.span`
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
`,e2=S.div`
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
`,t2=S.div`
  font-size: 12px;
  font-weight: ${Q.fontWeights.semiBold};
  color: ${Q.colors.white};
`,n2=S.div`
  font-size: 11px;
  color: ${Q.colors.textDark};
  line-height: 1.4;
`,r2=S.a`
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
`,i2=n`
  0%   { box-shadow: 0 0 0 0   ${Q.colors.accent}99; }
  70%  { box-shadow: 0 0 0 6px ${Q.colors.accent}00; }
  100% { box-shadow: 0 0 0 0   ${Q.colors.accent}00; }
`,a2=n`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,o2=S.button`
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
  animation: ${i2} ${e=>e.$isUpdating?`0.6s`:`2s`}
    ease-out infinite;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease;

  .material-symbols-outlined {
    font-size: 14px !important;
    ${e=>e.$isUpdating&&i`
        animation: ${a2} 1s linear infinite;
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
`,s2=({onClick:e,"data-testid":t})=>{let[n,r]=A.useState(!1);return Z.jsxs(o2,{onClick:()=>{r(!0),e()},disabled:n,$isUpdating:n,"aria-label":n?`Updating version...`:`Update available — click to reload and apply`,"data-testid":t??`update-chip`,children:[Z.jsx(`span`,{className:`material-symbols-outlined`,"aria-hidden":`true`,children:n?`sync`:`update`}),n?`Updating version...`:`Update Available`]})},c2=S.header`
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
`,l2=S.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-direction: row;
  flex-grow: 1;
  min-width: 0;
  width: 100%;
`,u2=S.div`
  display: flex;
  align-items: center;
  gap: 10px;
`,d2=S.div`
  display: flex;
  align-items: center;
  gap: 6px;
`,f2=S.div`
  font-size: ${Q.fontSizes.base};
  font-weight: ${Q.fontWeights.semiBold};
  color: ${Q.colors.white};
  display: flex;
  align-items: center;
  @media (max-width: 639px) {
    display: none;
  }
`,p2=S.button`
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
`,m2=S(p2)`
  flex-shrink: 0;
`,h2=S(p2)`
  background-color: ${Q.colors.accent};
  border-color: ${Q.colors.accent};

  &:hover {
    background-color: ${Q.colors.accentDark};
    border-color: ${Q.colors.accentDarker};
  }

  @media (max-width: 375px) {
    display: none;
  }
`,g2=S.span`
  @media (max-width: 510px) {
    display: none;
  }
`,_2=S(p2)`
  @media (max-width: 475px) {
    display: none;
  }
`,e4=S(x)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,t4=S.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,n4=({onUpdate:e})=>{let t=il(),n=s(),r=o(),{activeConfigId:i,activeConfigName:a,configs:c,isPreview:l,renameConfig:u,duplicateConfig:d,deleteConfig:f,savePreviewConfig:p}=t||{},[m,h]=A.useState(!1),[g,_]=A.useState(!1),[v,y]=A.useState(``),b=()=>{a&&i&&(y(a),_(!0))},x=e=>{e&&e.stopPropagation(),u&&i&&v.trim()&&!u(i,v.trim())||_(!1)},S=e=>{e&&e.stopPropagation(),_(!1)},C=e=>{e.key===`Enter`?x():e.key===`Escape`&&_(!1)},w=e=>{e.stopPropagation(),d&&i&&d(i)},T=e=>{e.stopPropagation(),i&&a&&f&&window.confirm(`Are you sure you want to delete "${a}"?`)&&(f(i),c&&c.length<=1||i)&&n(`/new`)},E=()=>{t?.setShowSettings(!t?.showSettings)},D=()=>{t?.setShowSettings(!1),t?.selectConfig(null),n(`/new`)},O=tc(t),k=()=>{t?.results&&O&&!t?.isGenerating&&!t?.isJscadConverting&&(V(`archive_single_downloaded`,{has_injections:!!t.injectionInput?.length,injections_count:t.injectionInput?.length||0,stored_configs_count:t.configs?.length||0,source:`header`}),l1(t.results,O,t.injectionInput,t.debug,t.stlPreview).catch(U(t.setError,`Failed to create the archive`)))},ee=()=>{t&&O&&(V(`share_button_clicked`,{has_injections:!!t.injectionInput?.length,injections_count:t.injectionInput?.length||0,source:`header`}),h(!0))},te=()=>{t?.setShowSideNav(!t?.showSideNav)},ne=A.useMemo(()=>F(`github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935`),[]);return Z.jsxs(Z.Fragment,{children:[m&&Z.jsx(mh,{config:O,injections:t?.injectionInput||[],onClose:()=>h(!1),"data-testid":`share-dialog`}),Z.jsxs(c2,{children:[Z.jsxs(l2,{children:[Z.jsx(m2,{onClick:te,"aria-label":t?.showSideNav?`Hide navigation panel`:`Show navigation panel`,"data-testid":`side-nav-toggle-button`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`side_navigation`})}),Z.jsxs(d2,{children:[Z.jsx(e4,{to:`/`,"aria-label":`Go to home page`,"data-testid":`logo-button`,children:Z.jsx(t4,{src:`/ergogen.png`,alt:`Ergogen logo`})}),Z.jsxs(f2,{children:[`Ergogen`,ne.isCustom&&Z.jsx(hy,{versionInfo:ne,"data-testid":`header-dev-chip`})]})]}),a&&Z.jsxs(Z.Fragment,{children:[Z.jsx(s4,{children:`/`}),Z.jsxs(r4,{"data-testid":`header-active-config-name`,$isEditing:g,onClick:!g&&!l?b:void 0,children:[l&&Z.jsx(u4,{"data-testid":`header-shared-icon`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`link`})}),g?Z.jsxs(Z.Fragment,{children:[Z.jsx(l4,{type:`text`,value:v,onChange:e=>y(e.target.value),onBlur:x,onKeyDown:C,autoFocus:!0,"data-testid":`header-config-name-input`,"aria-label":`Edit configuration name`}),Z.jsxs(i4,{className:`header-actions-always-visible`,children:[Z.jsx(a4,{onMouseDown:e=>{e.preventDefault()},onClick:x,"aria-label":`Confirm rename`,"data-testid":`header-confirm-rename-btn`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`check`})}),Z.jsx(a4,{onMouseDown:e=>{e.preventDefault()},onClick:S,"aria-label":`Cancel rename`,"data-testid":`header-cancel-rename-btn`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})})]})]}):l?Z.jsxs(Z.Fragment,{children:[Z.jsx(c4,{"data-testid":`header-config-name-text`,children:a}),Z.jsx(i4,{className:`header-actions-always-visible`,children:Z.jsx(a4,{onClick:e=>{e.stopPropagation(),p?.()},"aria-label":`Save preview configuration`,"data-testid":`header-save-preview-btn`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`save`})})})]}):Z.jsxs(Z.Fragment,{children:[Z.jsx(c4,{title:`Click to rename`,"data-testid":`header-config-name-text`,children:a}),Z.jsxs(i4,{className:`header-actions-hover`,children:[Z.jsx(a4,{onClick:b,"aria-label":`Rename configuration`,"data-testid":`header-rename-btn`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`edit`})}),Z.jsx(o4,{onClick:w,"aria-label":`Duplicate configuration`,"data-testid":`header-duplicate-btn`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`content_copy`})}),Z.jsx(o4,{onClick:T,"aria-label":`Delete configuration`,"data-testid":`header-delete-btn`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`delete`})})]})]})]})]})]}),Z.jsxs(u2,{children:[e&&Z.jsx(s2,{onClick:e,"data-testid":`header-update-chip`}),r.pathname===`/`&&Z.jsxs(Z.Fragment,{children:[Z.jsxs(h2,{onClick:D,"aria-label":`Start new configuration`,"data-testid":`new-config-button`,children:[Z.jsx(`span`,{className:`material-symbols-outlined`,children:`add_2`}),Z.jsx(g2,{children:`New`})]}),Z.jsx(_2,{onClick:k,disabled:t?.isGenerating||t?.isJscadConverting,"aria-label":`Download archive of all generated files`,"data-testid":`header-download-outputs-button`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`archive`})}),Z.jsx(_2,{onClick:ee,disabled:!t?.configInput,"aria-label":`Share configuration`,"data-testid":`header-share-button`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`share`})})]}),r.pathname!==`/new`&&Z.jsx(p2,{onClick:E,"aria-label":t?.showSettings?`Hide settings panel`:`Show settings panel`,"data-testid":`settings-button`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:t?.showSettings?`keyboard_alt`:`settings`})})]})]})]})},r4=S.div`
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
`,i4=S.div`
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
`,a4=S.button`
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
`,o4=S(a4)`
  @media (max-width: 767px) {
    display: none;
  }
`,s4=S.span`
  color: ${Q.colors.textDark};
  font-size: ${Q.fontSizes.sm};
  font-weight: ${Q.fontWeights.semiBold};
  user-select: none;
  @media (max-width: 639px) {
    display: none;
  }
`,c4=S.span`
  font-size: ${Q.fontSizes.bodySmall};
  font-weight: ${Q.fontWeights.semiBold};
  color: ${Q.colors.text};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  user-select: none;
`,l4=S.input`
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
`,u4=S.div`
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
`,d4=n`
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(400%);
  }
`,f4=S.div`
  position: fixed;
  top: 45px;
  left: 0;
  right: 0;
  width: 100%;
  height: 3px;
  background-color: transparent;
  overflow: hidden;
  z-index: 1000;
`,p4=S.div`
  height: 100%;
  width: 25%;
  background-color: ${Q.colors.accent};
  animation: ${d4} 1.5s ease-in-out infinite;
`,m4=({visible:e,"data-testid":t})=>e?Z.jsx(f4,{role:`progressbar`,"aria-label":`Loading`,"data-testid":t,children:Z.jsx(p4,{})}):null,h4={info:{background:Q.colors.info,text:Q.colors.infoDark},warning:{background:Q.colors.warning,text:Q.colors.warningDark},error:{background:Q.colors.error,text:Q.colors.errorDark},success:{background:Q.colors.success,text:Q.colors.successDark}},g4=S.span.attrs({className:`material-symbols-outlined`})`
  font-size: ${Q.fontSizes.iconLarge};
  margin-right: 1rem;
`,_4=S.div`
  display: flex;
  align-items: center;
  min-width: 0;
`,e3=S.p`
  margin: 0;
  overflow-wrap: anywhere;

  /* A long message scrolls inside its banner, so the close button of every
     banner stays in view on a phone. */
  @media (max-width: 639px) {
    max-height: 8rem;
    overflow-y: auto;
  }
`,t3=S(e3)`
  white-space: pre-line;
`,n3=S.div`
  flex-shrink: 0;
  padding: 1rem 1.5rem;
  border-radius: 4px;
  display: flex;
  align-items: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  color: ${({$type:e})=>h4[e].text};
  background-color: ${({$type:e})=>h4[e].background};
  border: 1px solid ${({$type:e})=>h4[e].text};

  .material-symbols-outlined {
    color: ${({$type:e})=>h4[e].text};
  }
`,r3=S.div`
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
`,i3=S.button`
  background: none;
  border: none;
  color: inherit;
  font-size: ${Q.fontSizes.h3};
  cursor: pointer;
  padding: 0;
  line-height: 1;
  margin-left: auto;
  padding-left: 1rem;
`,a3=()=>{let e=il();if(!e)return null;let{error:t,deprecationWarning:n,skippedWarning:r,routingWarning:i,info:a,clearError:o,clearWarning:s,clearSkippedWarning:c,clearRoutingWarning:l,clearInfo:u}=e;return Z.jsxs(r3,{"data-testid":`banners-container`,children:[a&&Z.jsxs(n3,{$type:`info`,"data-testid":`info-banner`,children:[Z.jsxs(_4,{children:[Z.jsx(g4,{children:`info`}),Z.jsx(e3,{children:a})]}),Z.jsx(i3,{onClick:u,"aria-label":`Close info message`,"data-testid":`close-info-banner`,children:`×`})]}),n&&Z.jsxs(n3,{$type:`warning`,"data-testid":`warning-banner`,children:[Z.jsxs(_4,{children:[Z.jsx(g4,{children:`warning`}),Z.jsx(e3,{children:n})]}),Z.jsx(i3,{onClick:s,"aria-label":`Close warning message`,"data-testid":`close-warning-banner`,children:`×`})]}),r&&Z.jsxs(n3,{$type:`warning`,"data-testid":`skipped-injections-banner`,children:[Z.jsxs(_4,{children:[Z.jsx(g4,{children:`warning`}),Z.jsx(e3,{children:r})]}),Z.jsx(i3,{onClick:c,"aria-label":`Close feature warning message`,"data-testid":`close-skipped-banner`,children:`×`})]}),i&&Z.jsxs(n3,{$type:`warning`,role:`status`,children:[Z.jsxs(_4,{children:[Z.jsx(g4,{children:`warning`}),Z.jsx(t3,{children:i})]}),Z.jsx(i3,{type:`button`,onClick:l,"aria-label":`Close autorouting message`,children:`×`})]}),t&&Z.jsxs(n3,{$type:`error`,"data-testid":`error-banner`,children:[Z.jsxs(_4,{children:[Z.jsx(g4,{children:`error`}),Z.jsx(e3,{children:t})]}),Z.jsx(i3,{onClick:o,"aria-label":`Close error message`,"data-testid":`close-error-banner`,children:`×`})]})]})},o3=()=>Z.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`16`,height:`16`,fill:`currentColor`,className:`bi bi-discord`,viewBox:`0 0 16 16`,children:Z.jsx(`path`,{d:`M13.545 2.907a13.2 13.2 0 0 0-3.257-1.011.05.05 0 0 0-.052.025c-.141.25-.297.577-.406.833a12.2 12.2 0 0 0-3.658 0 8 8 0 0 0-.412-.833.05.05 0 0 0-.052-.025c-1.125.194-2.22.534-3.257 1.011a.04.04 0 0 0-.021.018C.356 6.024-.213 9.047.066 12.032q.003.022.021.037a13.3 13.3 0 0 0 3.995 2.02.05.05 0 0 0 .056-.019q.463-.63.818-1.329a.05.05 0 0 0-.01-.059l-.018-.011a9 9 0 0 1-1.248-.595.05.05 0 0 1-.02-.066l.015-.019q.127-.095.248-.195a.05.05 0 0 1 .051-.007c2.619 1.196 5.454 1.196 8.041 0a.05.05 0 0 1 .053.007q.121.1.248.195a.05.05 0 0 1-.004.085 8 8 0 0 1-1.249.594.05.05 0 0 0-.03.03.05.05 0 0 0 .003.041c.24.465.515.909.817 1.329a.05.05 0 0 0 .056.019 13.2 13.2 0 0 0 4.001-2.02.05.05 0 0 0 .021-.037c.334-3.451-.559-6.449-2.366-9.106a.03.03 0 0 0-.02-.019m-8.198 7.307c-.789 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.45.73 1.438 1.613 0 .888-.637 1.612-1.438 1.612m5.316 0c-.788 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.451.73 1.438 1.613 0 .888-.631 1.612-1.438 1.612`})}),s3=({label:e,version:t,url:n,isCustom:r=!1,"data-testid":i,devBadgeTestId:a})=>Z.jsxs(c3,{onClick:()=>{window.open(n,`_blank`,`noopener,noreferrer`)},$hasDevBadge:r,"aria-label":`View ${e===`Ergogen`?`Ergogen`:`Ergogen ${e}`} ${t} on GitHub`,"data-testid":i,children:[Z.jsx(nv,{}),Z.jsxs(l3,{children:[Z.jsx(u3,{children:e}),Z.jsx(d3,{$isCustom:r,children:t})]}),r&&Z.jsx(f3,{"data-testid":a,children:Z.jsx(p3,{children:`DEV`})})]}),c3=S.button`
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
`,l3=S.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  line-height: 1.1;
  min-width: 0;
`,u3=S.span`
  font-size: 10px;
  font-weight: ${Q.fontWeights.bold};
  color: ${Q.colors.white};
  white-space: nowrap;
`,d3=S.span`
  font-size: 8px;
  color: ${e=>e.$isCustom?Q.colors.accent:Q.colors.textDark};
  white-space: nowrap;
`,f3=S.div`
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
`,p3=S.span`
  font-size: 8px;
  font-weight: ${Q.fontWeights.bold};
  color: ${Q.colors.accent};
  transform: rotate(-90deg);
  white-space: nowrap;
  line-height: 1;
`,m3=({isOpen:e,onClose:t,"data-testid":n})=>{let r=A.useRef(e),[i,a]=A.useState(e),[o,c]=A.useState(360),l=A.useRef(!1),u=A.useRef(0),d=A.useRef(360),f=il(),p=s(),m=j.version,{configs:h,activeConfigId:g,isPreview:_,selectConfig:v,renameConfig:y,duplicateConfig:b,deleteConfig:x,setIsBulkDownloadOpen:S}=f||{},[C,w]=A.useState(``),[T,E]=A.useState(null),[D,O]=A.useState(``),k=A.useMemo(()=>{if(!h)return[];let e=h;if(C.trim()){let t=C.toLowerCase().split(/\s+/).filter(Boolean);t.length>0&&(e=h.filter(e=>{let n=e.name.toLowerCase();return t.some(e=>n.includes(e))}))}return[...e].sort((e,t)=>{let n=e.updatedAt?new Date(e.updatedAt).getTime():0,r=t.updatedAt?new Date(t.updatedAt).getTime():0;if(n!==r)return r-n;let i=e.createdAt?new Date(e.createdAt).getTime():0,a=t.createdAt?new Date(t.createdAt).getTime():0;return i===a?e.name.localeCompare(t.name):a-i})},[h,C]),ee=()=>{v&&v(null),p(`/new`),t()},te=()=>{V(`bulk_download_dialog_opened`,{stored_configs_count:h?.length||0}),S&&S(!0),t()},ne=e=>{v&&(v(e),p(`/`),t())},re=(e,t)=>{E(e),O(t)},ie=e=>{y&&D.trim()&&!y(e,D.trim())||E(null)},ae=e=>{b&&b(e)},oe=(e,n)=>{if(window.confirm(`Are you sure you want to delete "${n}"?`)&&x){x(e);let n=g===e,r=h&&h.length<=1;!_&&(n||r)&&(p(`/new`),t())}};A.useEffect(()=>{let t=r.current;e&&!t?a(!0):!e&&t&&a(!1),e||(E(null),l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)),r.current=e},[e]),A.useEffect(()=>{if(!C.trim())return;let e=setTimeout(()=>{V(`search_performed`,{query_length:C.trim().length})},1e3);return()=>clearTimeout(e)},[C]),A.useEffect(()=>{let e=e=>{if(!l.current)return;let t=e.clientX-u.current,n=d.current+t,r=Math.min(600,window.innerWidth*.9);c(Math.max(360,Math.min(n,r)))},t=()=>{l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)},n=e=>{if(!l.current)return;e.preventDefault();let t=e.touches[0];if(!t)return;let n=t.clientX-u.current,r=d.current+n,i=Math.min(600,window.innerWidth*.9);c(Math.max(360,Math.min(r,i)))},r=()=>{l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)};return window.addEventListener(`mousemove`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`touchmove`,n,{passive:!1}),window.addEventListener(`touchend`,r),window.addEventListener(`touchcancel`,r),()=>{window.removeEventListener(`mousemove`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`touchmove`,n),window.removeEventListener(`touchend`,r),window.removeEventListener(`touchcancel`,r),l.current&&(l.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``)}},[]);let M=e=>{e.preventDefault(),e.stopPropagation();let t=`touches`in e?e.touches[0]:e;t&&(l.current=!0,d.current=o,u.current=t.clientX,document.body.style.cursor=`col-resize`,document.body.style.userSelect=`none`)};A.useEffect(()=>{if(!e)return;let n=e=>{e.key===`Escape`&&t()};return window.addEventListener(`keydown`,n),()=>{window.removeEventListener(`keydown`,n)}},[e,t]);let N=A.useMemo(()=>F(`github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935`),[]);return A.useEffect(()=>(e?document.body.style.overflow=`hidden`:document.body.style.overflow=``,()=>{document.body.style.overflow=``}),[e]),Z.jsxs(Z.Fragment,{children:[Z.jsx(h3,{"data-testid":n,onClick:t,$isOpen:e,$isOpening:i}),Z.jsxs(g3,{"data-testid":n&&`${n}-panel`,$isOpen:e,$isOpening:i,$width:o,onClick:e=>e.stopPropagation(),children:[Z.jsx(cb,{onMouseDown:M,onTouchStart:M,"data-testid":n&&`${n}-resize-handle`}),Z.jsxs(_3,{children:[Z.jsxs(e6,{children:[Z.jsx(t6,{to:`/`,onClick:t,"aria-label":`Go to home page`,"data-testid":`side-nav-logo-button`,children:Z.jsx(n6,{src:`/ergogen.png`,alt:`Ergogen logo`})}),Z.jsxs(r6,{onClick:t,children:[`Ergogen`,N.isCustom&&Z.jsx(hy,{versionInfo:N,"data-testid":`sidebar-dev-chip`})]})]}),Z.jsx(i6,{onClick:t,"data-testid":n&&`${n}-close`,"aria-label":`Close navigation panel`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})})]}),Z.jsxs(a6,{children:[Z.jsxs(o6,{children:[Z.jsxs(s6,{onClick:ee,"aria-label":`New`,"data-testid":`side-nav-new-config-button`,children:[Z.jsx(`span`,{className:`material-symbols-outlined`,children:`add`}),Z.jsx(`span`,{children:`New`})]}),h&&h.length>0&&Z.jsxs(c6,{onClick:te,"aria-label":`Download All`,"data-testid":`side-nav-download-all-button`,children:[Z.jsx(`span`,{className:`material-symbols-outlined`,children:`download`}),Z.jsx(`span`,{children:`Download All`})]})]}),Z.jsxs(l6,{children:[Z.jsx(`span`,{className:`material-symbols-outlined search-icon`,children:`search`}),Z.jsx(u6,{type:`text`,placeholder:`Search configurations...`,value:C,onChange:e=>w(e.target.value),"aria-label":`Search configurations`}),C&&Z.jsx(d6,{onClick:()=>w(``),children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})})]}),Z.jsxs(f6,{children:[Z.jsx(`span`,{children:`Saved Configurations`}),Z.jsx(p6,{children:k.length})]}),Z.jsxs(m6,{children:[k.map(e=>{let t=!_&&e.id===g,n=T===e.id;return Z.jsx(h6,{$isActive:t,"data-testid":`config-item-${e.id}`,children:n?Z.jsxs(tb,{onSubmit:t=>{t.preventDefault(),ie(e.id)},children:[Z.jsx(nb,{type:`text`,value:D,onChange:e=>O(e.target.value),autoFocus:!0,"aria-label":`Rename input`}),Z.jsx(rb,{type:`submit`,"aria-label":`Save name`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`check`})}),Z.jsx(rb,{type:`button`,onClick:()=>E(null),"aria-label":`Cancel rename`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`close`})})]}):Z.jsxs(Z.Fragment,{children:[Z.jsxs(g6,{onClick:()=>ne(e.id),$isActive:t,title:e.name,children:[Z.jsx(`span`,{className:`material-symbols-outlined`,children:`description`}),Z.jsx(`span`,{className:`config-title-text`,children:e.name})]}),Z.jsxs(_6,{$isActive:t,children:[Z.jsx(eb,{onClick:()=>re(e.id,e.name),"aria-label":`Rename configuration ${e.name}`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`edit`})}),Z.jsx(eb,{onClick:()=>ae(e.id),"aria-label":`Duplicate configuration ${e.name}`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`content_copy`})}),Z.jsx(eb,{onClick:()=>oe(e.id,e.name),"aria-label":`Delete configuration ${e.name}`,children:Z.jsx(`span`,{className:`material-symbols-outlined`,children:`delete`})})]})]})},e.id)}),k.length===0&&Z.jsx(ib,{children:`No configurations found`})]})]}),Z.jsx(ab,{children:Z.jsxs(ob,{children:[Z.jsxs(sb,{onClick:()=>{window.open(`https://docs.ergogen.xyz/`,`_blank`,`noopener,noreferrer`)},"aria-label":`Open documentation`,"data-testid":`side-nav-docs-button`,children:[Z.jsx(`span`,{className:`material-symbols-outlined`,children:`description`}),Z.jsx(`span`,{children:`Docs`})]}),Z.jsx(sb,{onClick:()=>{window.open(`https://discord.ergogen.xyz`,`_blank`,`noopener,noreferrer`)},"aria-label":`Join the Discord community`,"data-testid":`side-nav-discord-button`,children:Z.jsx(o3,{})}),Z.jsx(s3,{label:`Web UI`,version:m,url:`https://github.com/ceoloide/ergogen-gui`,"data-testid":`side-nav-gui-version-button`}),Z.jsx(s3,{label:`Ergogen`,version:N.displayText,url:N.url,isCustom:N.isCustom,"data-testid":`side-nav-ergogen-version-button`,devBadgeTestId:`side-nav-ergogen-dev-badge`})]})})]})]})},h3=S.div`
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
`,g3=S.div`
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
`,_3=S.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1rem;
  height: 3em;
  flex-shrink: 0;
  position: relative;
  z-index: 10;
`,e6=S.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1;
  min-width: 0;
`,t6=S(x)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`,n6=S.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`,r6=S.div`
  font-size: ${Q.fontSizes.base};
  font-weight: ${Q.fontWeights.semiBold};
  color: ${Q.colors.white};
  cursor: pointer;
  display: flex;
  align-items: center;
`,i6=S.button`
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
`,a6=S.div`
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
`,o6=S.div`
  display: flex;
  gap: 10px;
  margin-bottom: 1rem;
  flex-shrink: 0;
`,s6=S.button`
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
`,c6=S.button`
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
`,l6=S.div`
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
`,u6=S.input`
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
`,d6=S.button`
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
`,f6=S.div`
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
`,p6=S.span`
  background-color: ${Q.colors.border};
  color: ${Q.colors.white};
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 10px;
  font-weight: ${Q.fontWeights.semiBold};
`,m6=S.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow-y: auto;
  flex: 1;
`,h6=S.div`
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
`,g6=S.button`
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
`,_6=S.div.attrs({className:`item-actions-hover`})`
  display: flex;
  gap: 4px;
  opacity: ${e=>+!!e.$isActive};
  transition: opacity 0.15s ease-in-out;

  @media (max-width: 1023px) {
    opacity: 1;
  }
`,eb=S.button`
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
`,tb=S.form`
  display: flex;
  align-items: center;
  gap: 4px;
  width: 100%;
  height: 100%;
`,nb=S.input`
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
`,rb=S.button`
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
`,ib=S.div`
  text-align: center;
  color: ${Q.colors.textDark};
  font-size: ${Q.fontSizes.bodySmall};
  margin-top: 2rem;
  font-style: italic;
`,ab=S.div`
  padding: 8px 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
`,ob=S.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  width: 100%;
`,sb=S.button`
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
`,cb=S.div`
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
`,lb=3e4,ub=e=>{try{let t=JSON.parse(e);if(t&&typeof t==`object`)return t}catch{try{let t=k.load(e);if(t&&typeof t==`object`)return t}catch{return e}}return e},db=(e,t,n,r,i,a)=>new Promise((o,s)=>{if(i()){s(Error(`Aborted`));return}let c=re();if(!c){s(new M(`GENERATION_WORKER_FAILED`,{cause:`Failed to create Ergogen worker`}));return}r.add(c);let l=!1,u=()=>{l||(l=!0,d(),s(Error(`Aborted`)))},d=()=>{clearTimeout(f),a?.removeEventListener(`abort`,u),c.terminate(),r.delete(c)};a?.addEventListener(`abort`,u,{once:!0});let f=setTimeout(()=>{l||(l=!0,d(),s(new M(`GENERATION_WORKER_TIMEOUT`,{cause:`Compilation timed out`})))},lb);c.onmessage=e=>{if(l)return;let t=e.data;t.type===`error`?(l=!0,d(),s(new M(t.code,{cause:t.error}))):t.type===`success`&&(l=!0,d(),o(t.results))},c.onerror=e=>{l||(l=!0,d(),s(new M(`GENERATION_WORKER_FAILED`,{cause:e.message||`Worker crash`})))};let p={type:`generate`,inputConfig:ub(e),injectionInput:t,requestId:`export-compile-${Date.now()}`,options:{debug:n}};c.postMessage(p)}),fb=(e,t)=>H(t,!1,`bulk_download`,e),pb=(e,t,n,r)=>new Promise(i=>{if(n()||!e.cases||Object.keys(e.cases).length===0){i(e);return}let a=ie();if(!a){fb(`STL_WORKER_FAILED`,`Failed to create JSCAD worker`),i(e);return}t.add(a);let o=!1,s=()=>{o||(o=!0,c(),i(e))},c=()=>{clearTimeout(l),r?.removeEventListener(`abort`,s),a.terminate(),t.delete(a)};r?.addEventListener(`abort`,s,{once:!0});let l=setTimeout(()=>{o||(o=!0,c(),fb(`STL_CONVERSION_FAILED`,`Conversion timed out`),i(e))},lb);a.onmessage=t=>{if(o)return;let n=t.data;n.type===`success`?(o=!0,c(),i(n.results)):n.type===`error`&&(o=!0,c(),fb(`STL_CONVERSION_FAILED`,n.error),i(e))},a.onerror=t=>{o||(o=!0,c(),fb(`STL_WORKER_FAILED`,t.message||`Worker crash`),i(e))},a.postMessage({type:`batch_jscad_to_stl`,results:e,configVersion:0})}),mb=async(e,t,n,r,i)=>{let a=ds(n),o={...t},s=[];for(let[t,n]of Object.entries(e)){if(i())break;let c=Object.values(o).find(e=>e.sourceName===t);if(c&&to(c,e,a)===`fresh`||!pa(t,o,n))continue;let l=ha(t,Object.keys(e),o,{});try{let e=await r(n);if(e.pcb===n)continue;o[l]={sourceName:t,routedName:l,pcb:e.pcb,dsn:e.dsn,ses:e.ses,sourcePcb:n,settingsKey:a,status:e.status,unrouted:e.unrouted,stoppedBy:e.stoppedBy,durationMs:e.durationMs}}catch(e){if(i())break;if(e instanceof ra&&e.reason===`no_nets`)continue;let t=e instanceof Error?e.message:String(e);H(t,!1,`bulk_download`,ia(e)),s.push({routedName:l,message:t})}}return{entries:o,failures:s}},hb=async(e,t,n,r,i,a,o,s={})=>{let c=new K.default,l=new Set,u=()=>o()||s.signal?.aborted===!0;if(i){for(let[t,n]of e.entries()){if(u())return;a(t,e.length,n.name);let r=a1(l,n.name);c.file(`${r}.yaml`,n.config)}if(t&&t.length>0){if(u())return;o1(c,t)}return u()?void 0:(a(e.length,e.length,`Creating ZIP...`),await c1(c,`ergogen-config-all`),{succeededCount:e.length,failedCount:0})}let d=gs(t),f=e.map(e=>({configRecord:e,folderName:a1(l,e.name)})),p=new Set,m=new AbortController,h=()=>m.abort();s.signal?.addEventListener(`abort`,h,{once:!0});let g=ls(s.settings),_,v=Promise.resolve(),y=e=>{let t=v.then(()=>{if(u())throw Error(`Aborted`);return(_??=la()).routePcb(e,{settings:g,signal:m.signal})});return v=t.catch(()=>void 0),t},b=new Set,x=0,S=0,C=0,w=Math.min(4,navigator.hardwareConcurrency||2),T=async({configRecord:i,folderName:o})=>{if(u())return;b.add(i.name),a(x,e.length,Array.from(b).join(`, `));let l=c.folder(o);if(!l)b.delete(i.name),x++,a(x,e.length,Array.from(b).join(`, `));else try{let e=await db(i.config,d,n,p,u,m.signal),a=e;if(r&&e.cases&&Object.keys(e.cases).length>0&&(a=await pb(e,p,u,m.signal)),u())return;let o=i.id!==void 0&&s.existingRoutedByConfigId?.[i.id]||{},{entries:c,failures:f}=s.autorouteUnrouted?await mb(a.pcbs??{},o,g,y,u):{entries:o,failures:[]};if(u())return;l.file(`config.yaml`,i.config);let h=l.folder(`outputs`);if(h){s1(h,i.config,ga(a,c).results??a,n,r);for(let{routedName:e,message:t}of f)h.folder(`pcbs`)?.file(`${e}.error.txt`,`Autorouting failed: ${t}`)}t&&t.length>0&&o1(l,t),S++}catch(e){if(u())return;C++;let t=N(e);H(`Failed to compile config ${i.name}: ${t}`,!1,`bulk_download`,e instanceof M?e.code:void 0),l.file(`config.yaml`,i.config),l.file(`error.txt`,`Compilation failed: ${t}`)}finally{b.delete(i.name),x++,u()||a(x,e.length,Array.from(b).join(`, `))}};try{let t=[...f],n=[],r=async()=>{if(u()||t.length===0)return;let e=t.shift();await T(e),await r()};for(let e=0;e<Math.min(w,t.length);e++)n.push(r());if(await Promise.all(n),u()){p.forEach(e=>e.terminate()),p.clear();return}return a(e.length,e.length,`Creating ZIP...`),await c1(c,`ergogen-export-all`),{succeededCount:S,failedCount:C}}finally{h(),s.signal?.removeEventListener(`abort`,h),p.forEach(e=>e.terminate()),p.clear()}},gb=({isOpen:e,configs:t,injections:n,debug:r=!1,stlPreview:i,onClose:a,autorouting:o=!1,isPreview:s=!1,activeConfigId:c,routedPcbs:l,autoroutingSettings:u,"data-testid":d})=>{let[f,p]=A.useState(new Set),[m,h]=A.useState(!0),[g,_]=A.useState(!1),[v,y]=A.useState(!1),[b,x]=A.useState(0),[S,C]=A.useState(``),w=A.useRef(!1),T=A.useRef(null),E=A.useRef(t);if(E.current=t,A.useEffect(()=>(e&&(p(new Set(E.current.map(e=>e.id))),y(!1),x(0),C(``),w.current=!1),()=>{w.current=!0,T.current?.abort()}),[e]),!e)return null;let D=e=>{p(e?new Set(t.map(e=>e.id)):new Set)},O=(e,t)=>{let n=new Set(f);t?n.add(e):n.delete(e),p(n)},k=async()=>{if(f.size===0)return;y(!0),x(0),C(``),w.current=!1;let e=new AbortController;T.current=e;let d=t.filter(e=>f.has(e.id));V(`bulk_download_started`,{selected_configs_count:f.size,only_configs:m});try{let t=o&&!m&&!s?await _o(d.map(({id:e})=>e)):void 0;if(e.signal.aborted)return;t&&c&&f.has(c)&&l&&(t[c]={...t[c],...l});let a=await hb(d,n,r,i,m,(t,n,r)=>{e.signal.aborted||(x(t),C(r))},()=>w.current,{existingRoutedByConfigId:t,autorouteUnrouted:o&&g,settings:u,signal:e.signal});e.signal.aborted||(a&&a.succeededCount===0&&a.failedCount>0?V(`bulk_download_failed`,{selected_configs_count:f.size,failed_configs_count:a.failedCount,only_configs:m,failure_reason:`all_configs_failed`}):a&&a.failedCount>0?V(`bulk_download_partial`,{selected_configs_count:f.size,failed_configs_count:a.failedCount,only_configs:m}):V(`bulk_download_completed`,{selected_configs_count:f.size,only_configs:m}))}catch(t){e.signal.aborted||(H(t instanceof Error?t:String(t),!1,`bulk_download`,`BULK_DOWNLOAD_FAILED`),V(`bulk_download_failed`,{selected_configs_count:f.size,only_configs:m,failure_reason:`export_threw`,...t instanceof M?{error_code:t.code}:{}}))}finally{e.signal.aborted||a()}},ee=()=>{v&&!w.current&&V(`bulk_download_cancelled`,{selected_configs_count:f.size,completed_configs_count:b,only_configs:m}),w.current=!0,T.current?.abort(),a()},te=f.size>0?b/f.size*100:0;return Z.jsx(_b,{"data-testid":d,children:Z.jsxs(e8,{"data-testid":d&&`${d}-box`,children:[Z.jsx(t8,{children:`Download Configurations`}),v?Z.jsxs(Z.Fragment,{children:[Z.jsxs(ex,{children:[Z.jsx(tx,{children:Z.jsx(nx,{style:{width:`${te}%`}})}),Z.jsxs(rx,{children:[Z.jsx(ix,{children:S?S.includes(`, `)?Z.jsxs(`div`,{children:[`Generating:`,Z.jsx(ox,{children:S.split(`, `).map(e=>Z.jsx(`li`,{children:e},e))})]}):Z.jsxs(ax,{children:[`Generating `,S]}):Z.jsx(ax,{children:`Preparing...`})}),Z.jsxs(sx,{children:[b,` / `,f.size]})]})]}),Z.jsx(_8,{children:Z.jsx(lx,{onClick:ee,size:`medium`,children:`Cancel`})})]}):Z.jsxs(Z.Fragment,{children:[Z.jsx(i8,{children:t.map(e=>{let t=f.has(e.id);return Z.jsx(a8,{children:Z.jsxs(s8,{htmlFor:`bulk-check-${e.id}`,children:[Z.jsx(c8,{id:`bulk-check-${e.id}`,checked:t,onChange:t=>O(e.id,t.target.checked)}),Z.jsx(l8,{$checked:t}),Z.jsx(o8,{children:e.name})]})},e.id)})}),Z.jsxs(n8,{children:[Z.jsx(r8,{onClick:()=>D(!0),children:`Select All`}),Z.jsx(r8,{onClick:()=>D(!1),children:`Deselect All`})]}),Z.jsxs(u8,{children:[Z.jsx(d8,{children:`Only download configs`}),Z.jsxs(f8,{$checked:m,htmlFor:`only-configs-switch`,children:[Z.jsx(p8,{type:`checkbox`,id:`only-configs-switch`,checked:m,onChange:e=>h(e.target.checked)}),Z.jsx(m8,{$checked:m}),Z.jsx(h8,{$checked:m})]})]}),o&&!m&&Z.jsxs(u8,{children:[Z.jsx(d8,{id:`autoroute-pcbs-label`,children:`Autoroute PCBs`}),Z.jsxs(f8,{$checked:g,htmlFor:`autoroute-pcbs-switch`,children:[Z.jsx(p8,{type:`checkbox`,role:`switch`,id:`autoroute-pcbs-switch`,"aria-labelledby":`autoroute-pcbs-label`,checked:g,onChange:e=>_(e.target.checked)}),Z.jsx(m8,{$checked:g}),Z.jsx(h8,{$checked:g})]})]}),!m&&Z.jsxs(g8,{children:[Z.jsx(`span`,{className:`material-symbols-outlined`,children:`warning`}),Z.jsxs(`span`,{children:[`Warning: Exporting generated outputs for multiple configurations may take a long time depending on the number of selected configurations, their complexity, and CPU speed.`,o&&g&&` Autorouting can take several minutes per board.`]})]}),Z.jsxs(_8,{children:[Z.jsx(cx,{onClick:ee,size:`medium`,children:`Cancel`}),Z.jsxs($,{onClick:()=>void k(),disabled:f.size===0,size:`medium`,children:[`Download (`,f.size,`)`]})]})]})]})})},_b=S.div`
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
`,e8=S.div`
  background-color: ${Q.colors.backgroundLight};
  border: 1px solid ${Q.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,t8=S.h2`
  margin: 0 0 1rem 0;
  font-size: ${Q.fontSizes.h3};
  color: ${Q.colors.text};
`,n8=S.div`
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 1.5rem;
`,r8=S.button`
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
`,i8=S.div`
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
`,a8=S.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,o8=S.span`
  color: ${Q.colors.text};
  font-size: 13px;
  user-select: none;
`,s8=S.label`
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  width: 100%;
  padding: 4px 0;
`,c8=S.input.attrs({type:`checkbox`})`
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;
`,l8=S.div`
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

  ${s8}:hover & {
    border-color: ${Q.colors.accent};
  }
`,u8=S.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  margin-bottom: 1rem;
`,d8=S.span`
  color: ${Q.colors.text};
  font-size: ${Q.fontSizes.base};
  user-select: none;
`,f8=S.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: pointer;
`,p8=S.input`
  opacity: 0;
  width: 0;
  height: 0;
`,m8=S.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.$checked?Q.colors.accent:Q.colors.border};
  border-radius: 20px;
  transition: background-color 0.2s ease-in-out;
`,h8=S.span`
  position: absolute;
  top: 2px;
  left: ${e=>e.$checked?`18px`:`2px`};
  width: 16px;
  height: 16px;
  background-color: ${Q.colors.white};
  border-radius: 50%;
  transition: left 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`,g8=S.div`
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
`,_8=S.div`
  display: flex;
  gap: 0.75rem;
  justify-content: flex-end;
  margin-top: auto;
`,ex=S.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 1.5rem;
`,tx=S.div`
  background-color: ${Q.colors.border};
  height: 8px;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 8px;
  width: 100%;
`,nx=S.div`
  background-color: ${Q.colors.accent};
  height: 100%;
  transition: width 0.15s ease-out;
`,rx=S.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
`,ix=S.div`
  color: ${Q.colors.text};
  max-width: 80%;
`,ax=S.span`
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,ox=S.ul`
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
`,sx=S.span`
  color: ${Q.colors.textDark};
  font-weight: ${Q.fontWeights.semiBold};
`,cx=S($)`
  background-color: ${Q.colors.backgroundLighter};
  color: ${Q.colors.textDark};

  &:hover {
    background-color: ${Q.colors.buttonHover};
  }
`,lx=S(cx)`
  width: 100%;
`;function ux(e,t,n){e.addEventListener(`statechange`,()=>{e.state===`installed`&&(navigator.serviceWorker.controller?(console.log(`[SW] New content is available. Will be used when all existing tabs are closed or you reload.`),n?.onUpdate?.(t)):(console.log(`[SW] Content is cached for offline use.`),n?.onSuccess?.(t)))})}async function dx(e,t){try{let n=await navigator.serviceWorker.register(e),r=null,i=e=>{e!==null&&e!==r&&(r=e,ux(e,n,t))};n.addEventListener(`updatefound`,()=>i(n.installing)),n.waiting&&navigator.serviceWorker.controller?t?.onUpdate?.(n):i(n.installing)}catch(e){H(e instanceof Error?e:String(e),!1,`service_worker`,`SERVICE_WORKER_FAILED`)}}async function fx(e,t){try{let n=await fetch(e,{headers:{"Service-Worker":`script`}}),r=n.headers.get(`content-type`);n.status===404||r!==null&&r.indexOf(`javascript`)===-1?(await(await navigator.serviceWorker.ready).unregister(),window.location.reload()):await dx(e,t)}catch{console.log(`[SW] No internet connection found. App is running in offline mode.`)}}var px=({report:e,onAccept:t,onCancel:n,"data-testid":r})=>Z.jsx(mx,{"data-testid":r,children:Z.jsxs(hx,{"data-testid":r&&`${r}-box`,children:[Z.jsx(gx,{children:`Version Compatibility Warning`}),Z.jsx(_x,{children:`The shared link was created under a different environment. You may experience compatibility issues.`}),Z.jsxs(e5,{children:[e.guiWarning&&Z.jsxs(t5,{"data-testid":r&&`${r}-gui-warning`,children:[Z.jsxs(n5,{children:[`GUI Version Mismatch`,Z.jsx(r5,{"data-testid":`gui-mismatch-badge`,children:`Mismatch`})]}),Z.jsxs(i5,{children:[`The shared link was created with a newer version of the GUI (`,Z.jsxs(`strong`,{children:[`v`,e.guiWarning.shared]}),`) than your current version (`,Z.jsxs(`strong`,{children:[`v`,e.guiWarning.current]}),`). Some interface options or features may not function as expected.`]})]}),e.ergogenWarning&&Z.jsxs(t5,{"data-testid":r&&`${r}-ergogen-warning`,children:[Z.jsxs(n5,{children:[`Ergogen Version Mismatch`,Z.jsx(r5,{"data-testid":`ergogen-mismatch-badge`,children:`Mismatch`})]}),Z.jsxs(i5,{children:[`The shared link was created with a newer version of Ergogen (`,Z.jsx(`strong`,{children:e.ergogenWarning.shared}),`) than your current version (`,Z.jsx(`strong`,{children:e.ergogenWarning.current}),`). Some features or syntax might not be supported.`]})]}),e.customErgogenWarning&&Z.jsxs(t5,{"data-testid":r&&`${r}-custom-ergogen-warning`,children:[Z.jsxs(n5,{children:[`Custom Ergogen Version Used`,Z.jsx(r5,{"data-testid":`custom-version-badge`,children:`Custom`})]}),Z.jsxs(i5,{children:[`The shared link was created using a custom version of Ergogen:`,` `,Z.jsx(`strong`,{children:e.customErgogenWarning.shared}),`.`,Z.jsx(`br`,{}),`You can investigate the repository used here:`,Z.jsx(`br`,{}),Z.jsx(a5,{href:e.customErgogenWarning.url,target:`_blank`,rel:`noopener noreferrer`,"data-testid":r&&`${r}-custom-repo-link`,children:e.customErgogenWarning.label})]})]})]}),Z.jsxs(o5,{children:[Z.jsx(c5,{onClick:n,size:`medium`,"data-testid":r&&`${r}-cancel`,"aria-label":`Cancel configuration loading`,children:`Cancel`}),Z.jsx(s5,{onClick:t,size:`medium`,"data-testid":r&&`${r}-accept`,"aria-label":`Accept and load configuration`,children:`Accept and Load`})]})]})}),mx=S.div`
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
`,hx=S.div`
  background-color: ${Q.colors.backgroundLight};
  border: 1px solid ${Q.colors.border};
  border-radius: 8px;
  padding: 2rem;
  max-width: 550px;
  width: 90%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`,gx=S.h2`
  margin: 0 0 0.5rem 0;
  font-size: ${Q.fontSizes.h3};
  color: ${Q.colors.error};
`,_x=S.p`
  margin: 0 0 1.5rem 0;
  font-size: ${Q.fontSizes.base};
  color: ${Q.colors.textDarker};
  line-height: 1.4;
`,e5=S.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
`,t5=S.div`
  background-color: ${Q.colors.backgroundLighter};
  border-left: 4px solid ${Q.colors.warningDark};
  padding: 1rem;
  border-radius: 4px;
`,n5=S.div`
  font-size: ${Q.fontSizes.base};
  font-weight: ${Q.fontWeights.bold};
  color: ${Q.colors.warningDark};
  margin-bottom: 0.25rem;
`,r5=S.span`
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
`,i5=S.div`
  font-size: ${Q.fontSizes.bodySmall};
  color: ${Q.colors.textDark};
  line-height: 1.5;

  strong {
    color: ${Q.colors.text};
  }
`,a5=S.a`
  display: inline-block;
  margin-top: 0.5rem;
  color: ${Q.colors.accent};
  text-decoration: underline;
  word-break: break-all;

  &:hover {
    color: ${Q.colors.accentSecondary};
  }
`,o5=S.div`
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
`,s5=S($)`
  background-color: ${Q.colors.accent};
  color: ${Q.colors.white};

  &:hover {
    background-color: ${Q.colors.accentDark};
  }
`,c5=S($)`
  background-color: ${Q.colors.backgroundLighter};
  color: ${Q.colors.textDark};

  &:hover {
    background-color: ${Q.colors.buttonHover};
  }
`,l5=null,u5=!1,d5=e=>H(e,!1,`share_link`,`SHARE_LINK_INVALID`),f5=()=>{u5||(l5=uh(),u5=!0,l5&&!l5.success&&d5(l5.message));let e=l5,t=[],n=null,r=e?.success?e.config:null,[i,a]=A.useState(null);return A.useEffect(()=>{a(r)},[r]),e&&(e.success||(n=e.message),window.history.replaceState(null,``,window.location.pathname+window.location.search)),Z.jsx(rl,{initialInjectionInput:t,hashError:n,children:Z.jsx(p5,{hasInitialSharedConfig:r!==null,pendingSharedConfig:i})})},p5=({hasInitialSharedConfig:e,pendingSharedConfig:t})=>{let n=il(),r=n?.configInput,i=o(),a=function(){let[e,t]=A.useState(null),n=A.useRef(!1),r=new URLSearchParams(window.location.search).has(`force_update`);if(A.useEffect(()=>{(function(e){if(!(`serviceWorker`in navigator)||new URL(`/`,window.location.href).origin!==window.location.origin)return;let t=()=>{let t=`/service-worker.js`;window.location.hostname===`localhost`||window.location.hostname===`[::1]`||window.location.hostname.match(/^127(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}$/)?(fx(t,e),navigator.serviceWorker.ready.then(()=>{console.log(`[SW] This web app is being served cache-first by a service worker. See https://cra.link/PWA for more details.`)})):dx(t,e)};document.readyState===`complete`?t():window.addEventListener(`load`,t,{once:!0})})({onUpdate:e=>{t(e)}})},[]),r)return()=>{console.log(`[SW] Force-update triggered via ?force_update URL parameter.`),window.location.reload()};if(e)return()=>{if(n.current)return;n.current=!0;let t;if(`serviceWorker`in navigator){let e=!1;navigator.serviceWorker.addEventListener(`controllerchange`,()=>{e||(e=!0,t&&clearTimeout(t),window.location.reload())})}let r=e.waiting;r?(r.postMessage({type:`SKIP_WAITING`}),t=setTimeout(()=>{window.location.reload()},1e3)):window.location.reload()}}(),s=function(){let[e,t]=A.useState(null),[n,r]=A.useState(!1),i=A.useRef(!1),[a,o]=A.useState(!1),s=new URLSearchParams(window.location.search).has(`force_install`);return A.useEffect(()=>{{let e=typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(display-mode: standalone)`).matches,t=window.navigator.standalone===!0;o(e||t)}let e=e=>{e.preventDefault(),t(e),console.log(`[PWA] beforeinstallprompt event fired and captured.`)},n=()=>{console.log(`[PWA] appinstalled event fired.`),o(!0),i.current=!1,r(!1)};return window.addEventListener(`beforeinstallprompt`,e),window.addEventListener(`appinstalled`,n),()=>{window.removeEventListener(`beforeinstallprompt`,e),window.removeEventListener(`appinstalled`,n)}},[]),{onInstall:()=>{if(!i.current){if(V(`pwa_install_click`),i.current=!0,r(!0),e){let n=e;Promise.resolve().then(()=>n.prompt()).then(()=>n.userChoice).then(e=>{e.outcome===`accepted`?(console.log(`[PWA] User accepted the install prompt`),V(`pwa_install_accepted`),o(!0)):(console.log(`[PWA] User dismissed the install prompt`),V(`pwa_install_dismissed`))}).catch(()=>{}).finally(()=>{i.current=!1,r(!1),t(null)})}else console.log(`[PWA] Install prompt triggered (deferredPrompt is not available on this device/browser)`),alert(`PWA installation is not supported by this browser or is restricted on this device. If you are on iOS/iPadOS, please open this site in Safari and select "Add to Home Screen" from the Share menu.`),i.current=!1,r(!1)}},isAvailable:!!e||s,isInstalled:a,isInstalling:n}}(),c=A.useRef(0);c.current=n?.configs?.length||0,A.useEffect(()=>{V(`page_view`,{page_path:i.pathname,stored_configs_count:c.current})},[i.pathname]);let d=A.useRef(!1),[p,m]=A.useState(e),{currentConflict:h,processInjectionsWithConflictResolution:g,handleConflictResolution:_,handleConflictCancel:v}=dn({setInjectionInput:e=>n?.setInjectionInput(e),setConfigInput:e=>n?.loadPreview(e),generateNow:async(e,t,r)=>{n&&await n.generateNow(e,t,r)},getCurrentInjections:()=>n?.injectionInput||[],onComplete:async(e,t)=>{localStorage.setItem(`ergogen:injection`,JSON.stringify(t))},setError:e=>n?.setError(e)}),[y,b]=A.useState(null),x=(e,t)=>{let n=j.version,r=le(`github:ceoloide/ergogen#5aaf354d00d451304b96498403d7d935598c1935`),i=!0,a,o,s;if(e){let t=ue(n),r=ue(e);t&&r&&!I(t,r)&&(i=!1,a={current:n,shared:e})}if(t){if(fe(t)&&t!==r){i=!1;let e=F(t);s={shared:t,url:e.url,label:e.label}}let e=de(r)||pn(),n=de(t);if(e&&n){let t=ue(e),r=ue(n);t&&r&&!I(t,r)&&(i=!1,o={current:e,shared:n})}}return{isCompatible:i,guiWarning:a,ergogenWarning:o,customErgogenWarning:s}},S=A.useCallback((e,t)=>{n&&(t!==void 0&&t.length>0?g(t,e).catch(e=>{H(e instanceof Error?e:String(e),!1,`share_link`),n.setError(`Failed to process injections: ${e instanceof Error?e.message:`Unknown error`}`)}):(n.loadPreview(e),n.generateNow(e,n.injectionInput,{pointsonly:!1}).catch(U(n.setError,`Failed to generate`))))},[n,g]),C=()=>{y&&(V(`shared_config_accepted`,{has_injections:!!(y.injections&&y.injections.length>0),injections_count:y.injections?.length||0}),S(y.config,y.injections),b(null))},w=()=>{y&&V(`shared_config_declined`,{has_injections:!!(y.injections&&y.injections.length>0),injections_count:y.injections?.length||0}),b(null)};A.useEffect(()=>{if(!n||!t||d.current)return;d.current=!0,m(!1);let e=x(t.guiVersion,t.ergogenVersion);e.isCompatible?S(t.config,t.injections):b({config:t.config,injections:t.injections,report:e})},[n,t,S]),A.useEffect(()=>{if(!n)return;let e=()=>{let e=uh();if(e){if(e.success){let t=e.config,n=x(t.guiVersion,t.ergogenVersion);n.isCompatible?S(t.config,t.injections):b({config:t.config,injections:t.injections,report:n}),window.history.replaceState(null,``,window.location.pathname+window.location.search)}else d5(e.message),n.setError(e.message),window.history.replaceState(null,``,window.location.pathname+window.location.search)}};return window.addEventListener(`hashchange`,e),()=>{window.removeEventListener(`hashchange`,e)}},[n,S]);let T=p||y!==null||h!==null,E=U(n?.setError,`Failed to resolve the library conflict`);return Z.jsxs(Z.Fragment,{children:[y&&Z.jsx(px,{report:y.report,onAccept:C,onCancel:w,"data-testid":`share-compatibility-dialog`}),h&&Z.jsx(md,{injectionName:h.name,injectionType:h.type,onResolve:(e,t)=>{_(e,t).catch(E)},onCancel:v,"data-testid":`conflict-dialog`}),n?.isBulkDownloadOpen&&Z.jsx(gb,{isOpen:n.isBulkDownloadOpen,configs:n.configs,injections:n.injectionInput,debug:n.debug,stlPreview:n.stlPreview,autorouting:n.autorouting,isPreview:n.isPreview,activeConfigId:n.activeConfigId??void 0,routedPcbs:n.routedPcbs,autoroutingSettings:n.autoroutingSettings,onClose:()=>n.setIsBulkDownloadOpen(!1),"data-testid":`bulk-download-dialog`}),Z.jsx(n4,{onUpdate:a}),Z.jsx(m4,{visible:n?.isGenerating??!1,"data-testid":`loading-bar`}),Z.jsx(a3,{}),Z.jsx(m3,{isOpen:n?.showSideNav??!1,onClose:()=>n?.setShowSideNav(!1),"data-testid":`side-navigation`}),Z.jsx(m5,{children:Z.jsxs(f,{children:[Z.jsx(u,{path:`/`,element:r?Z.jsx(d0,{pwaState:s}):T?null:Z.jsx(l,{to:{pathname:`/new`,search:i.search},replace:!0})}),Z.jsx(u,{path:`/new`,element:Z.jsx(my,{})}),Z.jsx(u,{path:`*`,element:Z.jsx(l,{to:`/`,replace:!0})})]})}),n?.currentConflict&&Z.jsx(md,{injectionName:n.currentConflict.name,injectionType:n.currentConflict.type,onResolve:(e,t)=>{n.handleConflictResolution(e,t).catch(E)},onCancel:n.handleConflictCancel,"data-testid":`conflict-resolution-dialog`})]})},m5=S.div`
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  overflow: auto;
`,h5=!1,g5=e=>{h5||=(e.editor.defineTheme(`ergogen-theme`,{base:`vs-dark`,inherit:!0,rules:[],colors:{"editor.background":Q.colors.backgroundLight}}),!0)};ct();var _5=S.div`
  display: flex;
  flex-direction: column;
  color: ${Q.colors.text};
  height: 100%;
  width: 100%;
  font-family: ${Q.fonts.body};
`,e7=d`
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
`;h.config({paths:{vs:`/monaco/vs`}}),h.init().then(e=>{g5(e);let t=document.getElementById(`root`);te.createRoot(t).render(Z.jsx(A.StrictMode,{children:Z.jsx(a,{basename:`/`,children:Z.jsxs(_5,{children:[Z.jsx(e7,{}),Z.jsx(f5,{})]})})}))}).catch(e=>{H(e instanceof Error?e:String(e),!0,`unhandled_rejection`)});export{H as n,Q as t};