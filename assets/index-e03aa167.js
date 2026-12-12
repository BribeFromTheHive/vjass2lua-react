(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(a){if(a.ep)return;a.ep=!0;const i=n(a);fetch(a.href,i)}})();var Ro=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function id(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var od={exports:{}},qi={},ld={exports:{}},_e={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ba=Symbol.for("react.element"),If=Symbol.for("react.portal"),mf=Symbol.for("react.fragment"),pf=Symbol.for("react.strict_mode"),gf=Symbol.for("react.profiler"),Af=Symbol.for("react.provider"),hf=Symbol.for("react.context"),Sf=Symbol.for("react.forward_ref"),Lf=Symbol.for("react.suspense"),Rf=Symbol.for("react.memo"),vf=Symbol.for("react.lazy"),Au=Symbol.iterator;function yf(e){return e===null||typeof e!="object"?null:(e=Au&&e[Au]||e["@@iterator"],typeof e=="function"?e:null)}var sd={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ud=Object.assign,cd={};function Br(e,t,n){this.props=e,this.context=t,this.refs=cd,this.updater=n||sd}Br.prototype.isReactComponent={};Br.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Br.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function dd(){}dd.prototype=Br.prototype;function us(e,t,n){this.props=e,this.context=t,this.refs=cd,this.updater=n||sd}var cs=us.prototype=new dd;cs.constructor=us;ud(cs,Br.prototype);cs.isPureReactComponent=!0;var hu=Array.isArray,_d=Object.prototype.hasOwnProperty,ds={current:null},Ed={key:!0,ref:!0,__self:!0,__source:!0};function fd(e,t,n){var r,a={},i=null,o=null;if(t!=null)for(r in t.ref!==void 0&&(o=t.ref),t.key!==void 0&&(i=""+t.key),t)_d.call(t,r)&&!Ed.hasOwnProperty(r)&&(a[r]=t[r]);var l=arguments.length-2;if(l===1)a.children=n;else if(1<l){for(var s=Array(l),u=0;u<l;u++)s[u]=arguments[u+2];a.children=s}if(e&&e.defaultProps)for(r in l=e.defaultProps,l)a[r]===void 0&&(a[r]=l[r]);return{$$typeof:Ba,type:e,key:i,ref:o,props:a,_owner:ds.current}}function Nf(e,t){return{$$typeof:Ba,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function _s(e){return typeof e=="object"&&e!==null&&e.$$typeof===Ba}function Df(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Su=/\/+/g;function vo(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Df(""+e.key):t.toString(36)}function si(e,t,n,r,a){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(i){case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case Ba:case If:o=!0}}if(o)return o=e,a=a(o),e=r===""?"."+vo(o,0):r,hu(a)?(n="",e!=null&&(n=e.replace(Su,"$&/")+"/"),si(a,t,n,"",function(u){return u})):a!=null&&(_s(a)&&(a=Nf(a,n+(!a.key||o&&o.key===a.key?"":(""+a.key).replace(Su,"$&/")+"/")+e)),t.push(a)),1;if(o=0,r=r===""?".":r+":",hu(e))for(var l=0;l<e.length;l++){i=e[l];var s=r+vo(i,l);o+=si(i,t,n,s,a)}else if(s=yf(e),typeof s=="function")for(e=s.call(e),l=0;!(i=e.next()).done;)i=i.value,s=r+vo(i,l++),o+=si(i,t,n,s,a);else if(i==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return o}function Ha(e,t,n){if(e==null)return e;var r=[],a=0;return si(e,r,"","",function(i){return t.call(n,i,a++)}),r}function Of(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var nt={current:null},ui={transition:null},Cf={ReactCurrentDispatcher:nt,ReactCurrentBatchConfig:ui,ReactCurrentOwner:ds};_e.Children={map:Ha,forEach:function(e,t,n){Ha(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Ha(e,function(){t++}),t},toArray:function(e){return Ha(e,function(t){return t})||[]},only:function(e){if(!_s(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};_e.Component=Br;_e.Fragment=mf;_e.Profiler=gf;_e.PureComponent=us;_e.StrictMode=pf;_e.Suspense=Lf;_e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Cf;_e.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=ud({},e.props),a=e.key,i=e.ref,o=e._owner;if(t!=null){if(t.ref!==void 0&&(i=t.ref,o=ds.current),t.key!==void 0&&(a=""+t.key),e.type&&e.type.defaultProps)var l=e.type.defaultProps;for(s in t)_d.call(t,s)&&!Ed.hasOwnProperty(s)&&(r[s]=t[s]===void 0&&l!==void 0?l[s]:t[s])}var s=arguments.length-2;if(s===1)r.children=n;else if(1<s){l=Array(s);for(var u=0;u<s;u++)l[u]=arguments[u+2];r.children=l}return{$$typeof:Ba,type:e.type,key:a,ref:i,props:r,_owner:o}};_e.createContext=function(e){return e={$$typeof:hf,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Af,_context:e},e.Consumer=e};_e.createElement=fd;_e.createFactory=function(e){var t=fd.bind(null,e);return t.type=e,t};_e.createRef=function(){return{current:null}};_e.forwardRef=function(e){return{$$typeof:Sf,render:e}};_e.isValidElement=_s;_e.lazy=function(e){return{$$typeof:vf,_payload:{_status:-1,_result:e},_init:Of}};_e.memo=function(e,t){return{$$typeof:Rf,type:e,compare:t===void 0?null:t}};_e.startTransition=function(e){var t=ui.transition;ui.transition={};try{e()}finally{ui.transition=t}};_e.unstable_act=function(){throw Error("act(...) is not supported in production builds of React.")};_e.useCallback=function(e,t){return nt.current.useCallback(e,t)};_e.useContext=function(e){return nt.current.useContext(e)};_e.useDebugValue=function(){};_e.useDeferredValue=function(e){return nt.current.useDeferredValue(e)};_e.useEffect=function(e,t){return nt.current.useEffect(e,t)};_e.useId=function(){return nt.current.useId()};_e.useImperativeHandle=function(e,t,n){return nt.current.useImperativeHandle(e,t,n)};_e.useInsertionEffect=function(e,t){return nt.current.useInsertionEffect(e,t)};_e.useLayoutEffect=function(e,t){return nt.current.useLayoutEffect(e,t)};_e.useMemo=function(e,t){return nt.current.useMemo(e,t)};_e.useReducer=function(e,t,n){return nt.current.useReducer(e,t,n)};_e.useRef=function(e){return nt.current.useRef(e)};_e.useState=function(e){return nt.current.useState(e)};_e.useSyncExternalStore=function(e,t,n){return nt.current.useSyncExternalStore(e,t,n)};_e.useTransition=function(){return nt.current.useTransition()};_e.version="18.2.0";ld.exports=_e;var W=ld.exports;const Zt=id(W);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bf=W,Mf=Symbol.for("react.element"),Pf=Symbol.for("react.fragment"),Ff=Object.prototype.hasOwnProperty,Uf=Bf.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,bf={key:!0,ref:!0,__self:!0,__source:!0};function Td(e,t,n){var r,a={},i=null,o=null;n!==void 0&&(i=""+n),t.key!==void 0&&(i=""+t.key),t.ref!==void 0&&(o=t.ref);for(r in t)Ff.call(t,r)&&!bf.hasOwnProperty(r)&&(a[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)a[r]===void 0&&(a[r]=t[r]);return{$$typeof:Mf,type:e,key:i,ref:o,props:a,_owner:Uf.current}}qi.Fragment=Pf;qi.jsx=Td;qi.jsxs=Td;od.exports=qi;var L=od.exports,sl={},Id={exports:{}},pt={},md={exports:{}},pd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(M,I){var f=M.length;M.push(I);e:for(;0<f;){var S=f-1>>>1,F=M[S];if(0<a(F,I))M[S]=I,M[f]=F,f=S;else break e}}function n(M){return M.length===0?null:M[0]}function r(M){if(M.length===0)return null;var I=M[0],f=M.pop();if(f!==I){M[0]=f;e:for(var S=0,F=M.length,Y=F>>>1;S<Y;){var j=2*(S+1)-1,$=M[j],q=j+1,K=M[q];if(0>a($,f))q<F&&0>a(K,$)?(M[S]=K,M[q]=f,S=q):(M[S]=$,M[j]=f,S=j);else if(q<F&&0>a(K,f))M[S]=K,M[q]=f,S=q;else break e}}return I}function a(M,I){var f=M.sortIndex-I.sortIndex;return f!==0?f:M.id-I.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var o=Date,l=o.now();e.unstable_now=function(){return o.now()-l}}var s=[],u=[],d=1,_=null,E=3,g=!1,A=!1,R=!1,D=typeof setTimeout=="function"?setTimeout:null,m=typeof clearTimeout=="function"?clearTimeout:null,T=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function p(M){for(var I=n(u);I!==null;){if(I.callback===null)r(u);else if(I.startTime<=M)r(u),I.sortIndex=I.expirationTime,t(s,I);else break;I=n(u)}}function y(M){if(R=!1,p(M),!A)if(n(s)!==null)A=!0,w(N);else{var I=n(u);I!==null&&k(y,I.startTime-M)}}function N(M,I){A=!1,R&&(R=!1,m(C),C=-1),g=!0;var f=E;try{for(p(I),_=n(s);_!==null&&(!(_.expirationTime>I)||M&&!ne());){var S=_.callback;if(typeof S=="function"){_.callback=null,E=_.priorityLevel;var F=S(_.expirationTime<=I);I=e.unstable_now(),typeof F=="function"?_.callback=F:_===n(s)&&r(s),p(I)}else r(s);_=n(s)}if(_!==null)var Y=!0;else{var j=n(u);j!==null&&k(y,j.startTime-I),Y=!1}return Y}finally{_=null,E=f,g=!1}}var v=!1,O=null,C=-1,U=5,x=-1;function ne(){return!(e.unstable_now()-x<U)}function z(){if(O!==null){var M=e.unstable_now();x=M;var I=!0;try{I=O(!0,M)}finally{I?G():(v=!1,O=null)}}else v=!1}var G;if(typeof T=="function")G=function(){T(z)};else if(typeof MessageChannel<"u"){var b=new MessageChannel,B=b.port2;b.port1.onmessage=z,G=function(){B.postMessage(null)}}else G=function(){D(z,0)};function w(M){O=M,v||(v=!0,G())}function k(M,I){C=D(function(){M(e.unstable_now())},I)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(M){M.callback=null},e.unstable_continueExecution=function(){A||g||(A=!0,w(N))},e.unstable_forceFrameRate=function(M){0>M||125<M?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):U=0<M?Math.floor(1e3/M):5},e.unstable_getCurrentPriorityLevel=function(){return E},e.unstable_getFirstCallbackNode=function(){return n(s)},e.unstable_next=function(M){switch(E){case 1:case 2:case 3:var I=3;break;default:I=E}var f=E;E=I;try{return M()}finally{E=f}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(M,I){switch(M){case 1:case 2:case 3:case 4:case 5:break;default:M=3}var f=E;E=M;try{return I()}finally{E=f}},e.unstable_scheduleCallback=function(M,I,f){var S=e.unstable_now();switch(typeof f=="object"&&f!==null?(f=f.delay,f=typeof f=="number"&&0<f?S+f:S):f=S,M){case 1:var F=-1;break;case 2:F=250;break;case 5:F=1073741823;break;case 4:F=1e4;break;default:F=5e3}return F=f+F,M={id:d++,callback:I,priorityLevel:M,startTime:f,expirationTime:F,sortIndex:-1},f>S?(M.sortIndex=f,t(u,M),n(s)===null&&M===n(u)&&(R?(m(C),C=-1):R=!0,k(y,f-S))):(M.sortIndex=F,t(s,M),A||g||(A=!0,w(N))),M},e.unstable_shouldYield=ne,e.unstable_wrapCallback=function(M){var I=E;return function(){var f=E;E=I;try{return M.apply(this,arguments)}finally{E=f}}}})(pd);md.exports=pd;var xf=md.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gd=W,mt=xf;function X(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Ad=new Set,_a={};function Qn(e,t){Sr(e,t),Sr(e+"Capture",t)}function Sr(e,t){for(_a[e]=t,e=0;e<t.length;e++)Ad.add(t[e])}var tn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ul=Object.prototype.hasOwnProperty,Gf=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Lu={},Ru={};function Yf(e){return ul.call(Ru,e)?!0:ul.call(Lu,e)?!1:Gf.test(e)?Ru[e]=!0:(Lu[e]=!0,!1)}function kf(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function wf(e,t,n,r){if(t===null||typeof t>"u"||kf(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function rt(e,t,n,r,a,i,o){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=a,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=i,this.removeEmptyString=o}var We={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){We[e]=new rt(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];We[t]=new rt(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){We[e]=new rt(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){We[e]=new rt(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){We[e]=new rt(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){We[e]=new rt(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){We[e]=new rt(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){We[e]=new rt(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){We[e]=new rt(e,5,!1,e.toLowerCase(),null,!1,!1)});var Es=/[\-:]([a-z])/g;function fs(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Es,fs);We[t]=new rt(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Es,fs);We[t]=new rt(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Es,fs);We[t]=new rt(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){We[e]=new rt(e,1,!1,e.toLowerCase(),null,!1,!1)});We.xlinkHref=new rt("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){We[e]=new rt(e,1,!1,e.toLowerCase(),null,!0,!0)});function Ts(e,t,n,r){var a=We.hasOwnProperty(t)?We[t]:null;(a!==null?a.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(wf(t,n,a,r)&&(n=null),r||a===null?Yf(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):a.mustUseProperty?e[a.propertyName]=n===null?a.type===3?!1:"":n:(t=a.attributeName,r=a.attributeNamespace,n===null?e.removeAttribute(t):(a=a.type,n=a===3||a===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var ln=gd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ja=Symbol.for("react.element"),rr=Symbol.for("react.portal"),ar=Symbol.for("react.fragment"),Is=Symbol.for("react.strict_mode"),cl=Symbol.for("react.profiler"),hd=Symbol.for("react.provider"),Sd=Symbol.for("react.context"),ms=Symbol.for("react.forward_ref"),dl=Symbol.for("react.suspense"),_l=Symbol.for("react.suspense_list"),ps=Symbol.for("react.memo"),dn=Symbol.for("react.lazy"),Ld=Symbol.for("react.offscreen"),vu=Symbol.iterator;function xr(e){return e===null||typeof e!="object"?null:(e=vu&&e[vu]||e["@@iterator"],typeof e=="function"?e:null)}var Be=Object.assign,yo;function Wr(e){if(yo===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);yo=t&&t[1]||""}return`
`+yo+e}var No=!1;function Do(e,t){if(!e||No)return"";No=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(u){var r=u}Reflect.construct(e,[],t)}else{try{t.call()}catch(u){r=u}e.call(t.prototype)}else{try{throw Error()}catch(u){r=u}e()}}catch(u){if(u&&r&&typeof u.stack=="string"){for(var a=u.stack.split(`
`),i=r.stack.split(`
`),o=a.length-1,l=i.length-1;1<=o&&0<=l&&a[o]!==i[l];)l--;for(;1<=o&&0<=l;o--,l--)if(a[o]!==i[l]){if(o!==1||l!==1)do if(o--,l--,0>l||a[o]!==i[l]){var s=`
`+a[o].replace(" at new "," at ");return e.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",e.displayName)),s}while(1<=o&&0<=l);break}}}finally{No=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?Wr(e):""}function Hf(e){switch(e.tag){case 5:return Wr(e.type);case 16:return Wr("Lazy");case 13:return Wr("Suspense");case 19:return Wr("SuspenseList");case 0:case 2:case 15:return e=Do(e.type,!1),e;case 11:return e=Do(e.type.render,!1),e;case 1:return e=Do(e.type,!0),e;default:return""}}function El(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case ar:return"Fragment";case rr:return"Portal";case cl:return"Profiler";case Is:return"StrictMode";case dl:return"Suspense";case _l:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Sd:return(e.displayName||"Context")+".Consumer";case hd:return(e._context.displayName||"Context")+".Provider";case ms:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ps:return t=e.displayName||null,t!==null?t:El(e.type)||"Memo";case dn:t=e._payload,e=e._init;try{return El(e(t))}catch{}}return null}function jf(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return El(t);case 8:return t===Is?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function Nn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Rd(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function zf(e){var t=Rd(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var a=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(o){r=""+o,i.call(this,o)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function za(e){e._valueTracker||(e._valueTracker=zf(e))}function vd(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=Rd(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Ai(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function fl(e,t){var n=t.checked;return Be({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function yu(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=Nn(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function yd(e,t){t=t.checked,t!=null&&Ts(e,"checked",t,!1)}function Tl(e,t){yd(e,t);var n=Nn(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Il(e,t.type,n):t.hasOwnProperty("defaultValue")&&Il(e,t.type,Nn(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Nu(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function Il(e,t,n){(t!=="number"||Ai(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var $r=Array.isArray;function Ir(e,t,n,r){if(e=e.options,t){t={};for(var a=0;a<n.length;a++)t["$"+n[a]]=!0;for(n=0;n<e.length;n++)a=t.hasOwnProperty("$"+e[n].value),e[n].selected!==a&&(e[n].selected=a),a&&r&&(e[n].defaultSelected=!0)}else{for(n=""+Nn(n),t=null,a=0;a<e.length;a++){if(e[a].value===n){e[a].selected=!0,r&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function ml(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(X(91));return Be({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Du(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(X(92));if($r(n)){if(1<n.length)throw Error(X(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:Nn(n)}}function Nd(e,t){var n=Nn(t.value),r=Nn(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function Ou(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Dd(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function pl(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Dd(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Va,Od=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,a){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,a)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Va=Va||document.createElement("div"),Va.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Va.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Ea(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var ea={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Vf=["Webkit","ms","Moz","O"];Object.keys(ea).forEach(function(e){Vf.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),ea[t]=ea[e]})});function Cd(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||ea.hasOwnProperty(e)&&ea[e]?(""+t).trim():t+"px"}function Bd(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,a=Cd(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,a):e[n]=a}}var Jf=Be({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function gl(e,t){if(t){if(Jf[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(X(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(X(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(X(61))}if(t.style!=null&&typeof t.style!="object")throw Error(X(62))}}function Al(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var hl=null;function gs(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Sl=null,mr=null,pr=null;function Cu(e){if(e=Fa(e)){if(typeof Sl!="function")throw Error(X(280));var t=e.stateNode;t&&(t=ro(t),Sl(e.stateNode,e.type,t))}}function Md(e){mr?pr?pr.push(e):pr=[e]:mr=e}function Pd(){if(mr){var e=mr,t=pr;if(pr=mr=null,Cu(e),t)for(e=0;e<t.length;e++)Cu(t[e])}}function Fd(e,t){return e(t)}function Ud(){}var Oo=!1;function bd(e,t,n){if(Oo)return e(t,n);Oo=!0;try{return Fd(e,t,n)}finally{Oo=!1,(mr!==null||pr!==null)&&(Ud(),Pd())}}function fa(e,t){var n=e.stateNode;if(n===null)return null;var r=ro(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(X(231,t,typeof n));return n}var Ll=!1;if(tn)try{var Gr={};Object.defineProperty(Gr,"passive",{get:function(){Ll=!0}}),window.addEventListener("test",Gr,Gr),window.removeEventListener("test",Gr,Gr)}catch{Ll=!1}function Wf(e,t,n,r,a,i,o,l,s){var u=Array.prototype.slice.call(arguments,3);try{t.apply(n,u)}catch(d){this.onError(d)}}var ta=!1,hi=null,Si=!1,Rl=null,$f={onError:function(e){ta=!0,hi=e}};function Kf(e,t,n,r,a,i,o,l,s){ta=!1,hi=null,Wf.apply($f,arguments)}function Xf(e,t,n,r,a,i,o,l,s){if(Kf.apply(this,arguments),ta){if(ta){var u=hi;ta=!1,hi=null}else throw Error(X(198));Si||(Si=!0,Rl=u)}}function qn(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function xd(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Bu(e){if(qn(e)!==e)throw Error(X(188))}function Qf(e){var t=e.alternate;if(!t){if(t=qn(e),t===null)throw Error(X(188));return t!==e?null:e}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var i=a.alternate;if(i===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===i.child){for(i=a.child;i;){if(i===n)return Bu(a),e;if(i===r)return Bu(a),t;i=i.sibling}throw Error(X(188))}if(n.return!==r.return)n=a,r=i;else{for(var o=!1,l=a.child;l;){if(l===n){o=!0,n=a,r=i;break}if(l===r){o=!0,r=a,n=i;break}l=l.sibling}if(!o){for(l=i.child;l;){if(l===n){o=!0,n=i,r=a;break}if(l===r){o=!0,r=i,n=a;break}l=l.sibling}if(!o)throw Error(X(189))}}if(n.alternate!==r)throw Error(X(190))}if(n.tag!==3)throw Error(X(188));return n.stateNode.current===n?e:t}function Gd(e){return e=Qf(e),e!==null?Yd(e):null}function Yd(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Yd(e);if(t!==null)return t;e=e.sibling}return null}var kd=mt.unstable_scheduleCallback,Mu=mt.unstable_cancelCallback,qf=mt.unstable_shouldYield,Zf=mt.unstable_requestPaint,Pe=mt.unstable_now,eT=mt.unstable_getCurrentPriorityLevel,As=mt.unstable_ImmediatePriority,wd=mt.unstable_UserBlockingPriority,Li=mt.unstable_NormalPriority,tT=mt.unstable_LowPriority,Hd=mt.unstable_IdlePriority,Zi=null,wt=null;function nT(e){if(wt&&typeof wt.onCommitFiberRoot=="function")try{wt.onCommitFiberRoot(Zi,e,void 0,(e.current.flags&128)===128)}catch{}}var Pt=Math.clz32?Math.clz32:iT,rT=Math.log,aT=Math.LN2;function iT(e){return e>>>=0,e===0?32:31-(rT(e)/aT|0)|0}var Ja=64,Wa=4194304;function Kr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Ri(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,a=e.suspendedLanes,i=e.pingedLanes,o=n&268435455;if(o!==0){var l=o&~a;l!==0?r=Kr(l):(i&=o,i!==0&&(r=Kr(i)))}else o=n&~a,o!==0?r=Kr(o):i!==0&&(r=Kr(i));if(r===0)return 0;if(t!==0&&t!==r&&!(t&a)&&(a=r&-r,i=t&-t,a>=i||a===16&&(i&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-Pt(t),a=1<<n,r|=e[n],t&=~a;return r}function oT(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function lT(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,a=e.expirationTimes,i=e.pendingLanes;0<i;){var o=31-Pt(i),l=1<<o,s=a[o];s===-1?(!(l&n)||l&r)&&(a[o]=oT(l,t)):s<=t&&(e.expiredLanes|=l),i&=~l}}function vl(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function jd(){var e=Ja;return Ja<<=1,!(Ja&4194240)&&(Ja=64),e}function Co(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Ma(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Pt(t),e[t]=n}function sT(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var a=31-Pt(n),i=1<<a;t[a]=0,r[a]=-1,e[a]=-1,n&=~i}}function hs(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Pt(n),a=1<<r;a&t|e[r]&t&&(e[r]|=t),n&=~a}}var he=0;function zd(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Vd,Ss,Jd,Wd,$d,yl=!1,$a=[],pn=null,gn=null,An=null,Ta=new Map,Ia=new Map,En=[],uT="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Pu(e,t){switch(e){case"focusin":case"focusout":pn=null;break;case"dragenter":case"dragleave":gn=null;break;case"mouseover":case"mouseout":An=null;break;case"pointerover":case"pointerout":Ta.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ia.delete(t.pointerId)}}function Yr(e,t,n,r,a,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[a]},t!==null&&(t=Fa(t),t!==null&&Ss(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function cT(e,t,n,r,a){switch(t){case"focusin":return pn=Yr(pn,e,t,n,r,a),!0;case"dragenter":return gn=Yr(gn,e,t,n,r,a),!0;case"mouseover":return An=Yr(An,e,t,n,r,a),!0;case"pointerover":var i=a.pointerId;return Ta.set(i,Yr(Ta.get(i)||null,e,t,n,r,a)),!0;case"gotpointercapture":return i=a.pointerId,Ia.set(i,Yr(Ia.get(i)||null,e,t,n,r,a)),!0}return!1}function Kd(e){var t=Yn(e.target);if(t!==null){var n=qn(t);if(n!==null){if(t=n.tag,t===13){if(t=xd(n),t!==null){e.blockedOn=t,$d(e.priority,function(){Jd(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ci(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Nl(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);hl=r,n.target.dispatchEvent(r),hl=null}else return t=Fa(n),t!==null&&Ss(t),e.blockedOn=n,!1;t.shift()}return!0}function Fu(e,t,n){ci(e)&&n.delete(t)}function dT(){yl=!1,pn!==null&&ci(pn)&&(pn=null),gn!==null&&ci(gn)&&(gn=null),An!==null&&ci(An)&&(An=null),Ta.forEach(Fu),Ia.forEach(Fu)}function kr(e,t){e.blockedOn===t&&(e.blockedOn=null,yl||(yl=!0,mt.unstable_scheduleCallback(mt.unstable_NormalPriority,dT)))}function ma(e){function t(a){return kr(a,e)}if(0<$a.length){kr($a[0],e);for(var n=1;n<$a.length;n++){var r=$a[n];r.blockedOn===e&&(r.blockedOn=null)}}for(pn!==null&&kr(pn,e),gn!==null&&kr(gn,e),An!==null&&kr(An,e),Ta.forEach(t),Ia.forEach(t),n=0;n<En.length;n++)r=En[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<En.length&&(n=En[0],n.blockedOn===null);)Kd(n),n.blockedOn===null&&En.shift()}var gr=ln.ReactCurrentBatchConfig,vi=!0;function _T(e,t,n,r){var a=he,i=gr.transition;gr.transition=null;try{he=1,Ls(e,t,n,r)}finally{he=a,gr.transition=i}}function ET(e,t,n,r){var a=he,i=gr.transition;gr.transition=null;try{he=4,Ls(e,t,n,r)}finally{he=a,gr.transition=i}}function Ls(e,t,n,r){if(vi){var a=Nl(e,t,n,r);if(a===null)ko(e,t,r,yi,n),Pu(e,r);else if(cT(a,e,t,n,r))r.stopPropagation();else if(Pu(e,r),t&4&&-1<uT.indexOf(e)){for(;a!==null;){var i=Fa(a);if(i!==null&&Vd(i),i=Nl(e,t,n,r),i===null&&ko(e,t,r,yi,n),i===a)break;a=i}a!==null&&r.stopPropagation()}else ko(e,t,r,null,n)}}var yi=null;function Nl(e,t,n,r){if(yi=null,e=gs(r),e=Yn(e),e!==null)if(t=qn(e),t===null)e=null;else if(n=t.tag,n===13){if(e=xd(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return yi=e,null}function Xd(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(eT()){case As:return 1;case wd:return 4;case Li:case tT:return 16;case Hd:return 536870912;default:return 16}default:return 16}}var In=null,Rs=null,di=null;function Qd(){if(di)return di;var e,t=Rs,n=t.length,r,a="value"in In?In.value:In.textContent,i=a.length;for(e=0;e<n&&t[e]===a[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===a[i-r];r++);return di=a.slice(e,1<r?1-r:void 0)}function _i(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Ka(){return!0}function Uu(){return!1}function gt(e){function t(n,r,a,i,o){this._reactName=n,this._targetInst=a,this.type=r,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(n=e[l],this[l]=n?n(i):i[l]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Ka:Uu,this.isPropagationStopped=Uu,this}return Be(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Ka)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Ka)},persist:function(){},isPersistent:Ka}),t}var Mr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},vs=gt(Mr),Pa=Be({},Mr,{view:0,detail:0}),fT=gt(Pa),Bo,Mo,wr,eo=Be({},Pa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ys,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==wr&&(wr&&e.type==="mousemove"?(Bo=e.screenX-wr.screenX,Mo=e.screenY-wr.screenY):Mo=Bo=0,wr=e),Bo)},movementY:function(e){return"movementY"in e?e.movementY:Mo}}),bu=gt(eo),TT=Be({},eo,{dataTransfer:0}),IT=gt(TT),mT=Be({},Pa,{relatedTarget:0}),Po=gt(mT),pT=Be({},Mr,{animationName:0,elapsedTime:0,pseudoElement:0}),gT=gt(pT),AT=Be({},Mr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),hT=gt(AT),ST=Be({},Mr,{data:0}),xu=gt(ST),LT={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},RT={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},vT={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function yT(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=vT[e])?!!t[e]:!1}function ys(){return yT}var NT=Be({},Pa,{key:function(e){if(e.key){var t=LT[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=_i(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?RT[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ys,charCode:function(e){return e.type==="keypress"?_i(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?_i(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),DT=gt(NT),OT=Be({},eo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Gu=gt(OT),CT=Be({},Pa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ys}),BT=gt(CT),MT=Be({},Mr,{propertyName:0,elapsedTime:0,pseudoElement:0}),PT=gt(MT),FT=Be({},eo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),UT=gt(FT),bT=[9,13,27,32],Ns=tn&&"CompositionEvent"in window,na=null;tn&&"documentMode"in document&&(na=document.documentMode);var xT=tn&&"TextEvent"in window&&!na,qd=tn&&(!Ns||na&&8<na&&11>=na),Yu=String.fromCharCode(32),ku=!1;function Zd(e,t){switch(e){case"keyup":return bT.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function e_(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ir=!1;function GT(e,t){switch(e){case"compositionend":return e_(t);case"keypress":return t.which!==32?null:(ku=!0,Yu);case"textInput":return e=t.data,e===Yu&&ku?null:e;default:return null}}function YT(e,t){if(ir)return e==="compositionend"||!Ns&&Zd(e,t)?(e=Qd(),di=Rs=In=null,ir=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return qd&&t.locale!=="ko"?null:t.data;default:return null}}var kT={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function wu(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!kT[e.type]:t==="textarea"}function t_(e,t,n,r){Md(r),t=Ni(t,"onChange"),0<t.length&&(n=new vs("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var ra=null,pa=null;function wT(e){__(e,0)}function to(e){var t=sr(e);if(vd(t))return e}function HT(e,t){if(e==="change")return t}var n_=!1;if(tn){var Fo;if(tn){var Uo="oninput"in document;if(!Uo){var Hu=document.createElement("div");Hu.setAttribute("oninput","return;"),Uo=typeof Hu.oninput=="function"}Fo=Uo}else Fo=!1;n_=Fo&&(!document.documentMode||9<document.documentMode)}function ju(){ra&&(ra.detachEvent("onpropertychange",r_),pa=ra=null)}function r_(e){if(e.propertyName==="value"&&to(pa)){var t=[];t_(t,pa,e,gs(e)),bd(wT,t)}}function jT(e,t,n){e==="focusin"?(ju(),ra=t,pa=n,ra.attachEvent("onpropertychange",r_)):e==="focusout"&&ju()}function zT(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return to(pa)}function VT(e,t){if(e==="click")return to(t)}function JT(e,t){if(e==="input"||e==="change")return to(t)}function WT(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Ut=typeof Object.is=="function"?Object.is:WT;function ga(e,t){if(Ut(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var a=n[r];if(!ul.call(t,a)||!Ut(e[a],t[a]))return!1}return!0}function zu(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Vu(e,t){var n=zu(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=zu(n)}}function a_(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?a_(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function i_(){for(var e=window,t=Ai();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ai(e.document)}return t}function Ds(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function $T(e){var t=i_(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&a_(n.ownerDocument.documentElement,n)){if(r!==null&&Ds(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var a=n.textContent.length,i=Math.min(r.start,a);r=r.end===void 0?i:Math.min(r.end,a),!e.extend&&i>r&&(a=r,r=i,i=a),a=Vu(n,i);var o=Vu(n,r);a&&o&&(e.rangeCount!==1||e.anchorNode!==a.node||e.anchorOffset!==a.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(t=t.createRange(),t.setStart(a.node,a.offset),e.removeAllRanges(),i>r?(e.addRange(t),e.extend(o.node,o.offset)):(t.setEnd(o.node,o.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var KT=tn&&"documentMode"in document&&11>=document.documentMode,or=null,Dl=null,aa=null,Ol=!1;function Ju(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ol||or==null||or!==Ai(r)||(r=or,"selectionStart"in r&&Ds(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),aa&&ga(aa,r)||(aa=r,r=Ni(Dl,"onSelect"),0<r.length&&(t=new vs("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=or)))}function Xa(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var lr={animationend:Xa("Animation","AnimationEnd"),animationiteration:Xa("Animation","AnimationIteration"),animationstart:Xa("Animation","AnimationStart"),transitionend:Xa("Transition","TransitionEnd")},bo={},o_={};tn&&(o_=document.createElement("div").style,"AnimationEvent"in window||(delete lr.animationend.animation,delete lr.animationiteration.animation,delete lr.animationstart.animation),"TransitionEvent"in window||delete lr.transitionend.transition);function no(e){if(bo[e])return bo[e];if(!lr[e])return e;var t=lr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in o_)return bo[e]=t[n];return e}var l_=no("animationend"),s_=no("animationiteration"),u_=no("animationstart"),c_=no("transitionend"),d_=new Map,Wu="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function On(e,t){d_.set(e,t),Qn(t,[e])}for(var xo=0;xo<Wu.length;xo++){var Go=Wu[xo],XT=Go.toLowerCase(),QT=Go[0].toUpperCase()+Go.slice(1);On(XT,"on"+QT)}On(l_,"onAnimationEnd");On(s_,"onAnimationIteration");On(u_,"onAnimationStart");On("dblclick","onDoubleClick");On("focusin","onFocus");On("focusout","onBlur");On(c_,"onTransitionEnd");Sr("onMouseEnter",["mouseout","mouseover"]);Sr("onMouseLeave",["mouseout","mouseover"]);Sr("onPointerEnter",["pointerout","pointerover"]);Sr("onPointerLeave",["pointerout","pointerover"]);Qn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Qn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Qn("onBeforeInput",["compositionend","keypress","textInput","paste"]);Qn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Qn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Qn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Xr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),qT=new Set("cancel close invalid load scroll toggle".split(" ").concat(Xr));function $u(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,Xf(r,t,void 0,e),e.currentTarget=null}function __(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],a=r.event;r=r.listeners;e:{var i=void 0;if(t)for(var o=r.length-1;0<=o;o--){var l=r[o],s=l.instance,u=l.currentTarget;if(l=l.listener,s!==i&&a.isPropagationStopped())break e;$u(a,l,u),i=s}else for(o=0;o<r.length;o++){if(l=r[o],s=l.instance,u=l.currentTarget,l=l.listener,s!==i&&a.isPropagationStopped())break e;$u(a,l,u),i=s}}}if(Si)throw e=Rl,Si=!1,Rl=null,e}function Le(e,t){var n=t[Fl];n===void 0&&(n=t[Fl]=new Set);var r=e+"__bubble";n.has(r)||(E_(t,e,2,!1),n.add(r))}function Yo(e,t,n){var r=0;t&&(r|=4),E_(n,e,r,t)}var Qa="_reactListening"+Math.random().toString(36).slice(2);function Aa(e){if(!e[Qa]){e[Qa]=!0,Ad.forEach(function(n){n!=="selectionchange"&&(qT.has(n)||Yo(n,!1,e),Yo(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Qa]||(t[Qa]=!0,Yo("selectionchange",!1,t))}}function E_(e,t,n,r){switch(Xd(t)){case 1:var a=_T;break;case 4:a=ET;break;default:a=Ls}n=a.bind(null,t,n,e),a=void 0,!Ll||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),r?a!==void 0?e.addEventListener(t,n,{capture:!0,passive:a}):e.addEventListener(t,n,!0):a!==void 0?e.addEventListener(t,n,{passive:a}):e.addEventListener(t,n,!1)}function ko(e,t,n,r,a){var i=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var l=r.stateNode.containerInfo;if(l===a||l.nodeType===8&&l.parentNode===a)break;if(o===4)for(o=r.return;o!==null;){var s=o.tag;if((s===3||s===4)&&(s=o.stateNode.containerInfo,s===a||s.nodeType===8&&s.parentNode===a))return;o=o.return}for(;l!==null;){if(o=Yn(l),o===null)return;if(s=o.tag,s===5||s===6){r=i=o;continue e}l=l.parentNode}}r=r.return}bd(function(){var u=i,d=gs(n),_=[];e:{var E=d_.get(e);if(E!==void 0){var g=vs,A=e;switch(e){case"keypress":if(_i(n)===0)break e;case"keydown":case"keyup":g=DT;break;case"focusin":A="focus",g=Po;break;case"focusout":A="blur",g=Po;break;case"beforeblur":case"afterblur":g=Po;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":g=bu;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":g=IT;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":g=BT;break;case l_:case s_:case u_:g=gT;break;case c_:g=PT;break;case"scroll":g=fT;break;case"wheel":g=UT;break;case"copy":case"cut":case"paste":g=hT;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":g=Gu}var R=(t&4)!==0,D=!R&&e==="scroll",m=R?E!==null?E+"Capture":null:E;R=[];for(var T=u,p;T!==null;){p=T;var y=p.stateNode;if(p.tag===5&&y!==null&&(p=y,m!==null&&(y=fa(T,m),y!=null&&R.push(ha(T,y,p)))),D)break;T=T.return}0<R.length&&(E=new g(E,A,null,n,d),_.push({event:E,listeners:R}))}}if(!(t&7)){e:{if(E=e==="mouseover"||e==="pointerover",g=e==="mouseout"||e==="pointerout",E&&n!==hl&&(A=n.relatedTarget||n.fromElement)&&(Yn(A)||A[nn]))break e;if((g||E)&&(E=d.window===d?d:(E=d.ownerDocument)?E.defaultView||E.parentWindow:window,g?(A=n.relatedTarget||n.toElement,g=u,A=A?Yn(A):null,A!==null&&(D=qn(A),A!==D||A.tag!==5&&A.tag!==6)&&(A=null)):(g=null,A=u),g!==A)){if(R=bu,y="onMouseLeave",m="onMouseEnter",T="mouse",(e==="pointerout"||e==="pointerover")&&(R=Gu,y="onPointerLeave",m="onPointerEnter",T="pointer"),D=g==null?E:sr(g),p=A==null?E:sr(A),E=new R(y,T+"leave",g,n,d),E.target=D,E.relatedTarget=p,y=null,Yn(d)===u&&(R=new R(m,T+"enter",A,n,d),R.target=p,R.relatedTarget=D,y=R),D=y,g&&A)t:{for(R=g,m=A,T=0,p=R;p;p=tr(p))T++;for(p=0,y=m;y;y=tr(y))p++;for(;0<T-p;)R=tr(R),T--;for(;0<p-T;)m=tr(m),p--;for(;T--;){if(R===m||m!==null&&R===m.alternate)break t;R=tr(R),m=tr(m)}R=null}else R=null;g!==null&&Ku(_,E,g,R,!1),A!==null&&D!==null&&Ku(_,D,A,R,!0)}}e:{if(E=u?sr(u):window,g=E.nodeName&&E.nodeName.toLowerCase(),g==="select"||g==="input"&&E.type==="file")var N=HT;else if(wu(E))if(n_)N=JT;else{N=zT;var v=jT}else(g=E.nodeName)&&g.toLowerCase()==="input"&&(E.type==="checkbox"||E.type==="radio")&&(N=VT);if(N&&(N=N(e,u))){t_(_,N,n,d);break e}v&&v(e,E,u),e==="focusout"&&(v=E._wrapperState)&&v.controlled&&E.type==="number"&&Il(E,"number",E.value)}switch(v=u?sr(u):window,e){case"focusin":(wu(v)||v.contentEditable==="true")&&(or=v,Dl=u,aa=null);break;case"focusout":aa=Dl=or=null;break;case"mousedown":Ol=!0;break;case"contextmenu":case"mouseup":case"dragend":Ol=!1,Ju(_,n,d);break;case"selectionchange":if(KT)break;case"keydown":case"keyup":Ju(_,n,d)}var O;if(Ns)e:{switch(e){case"compositionstart":var C="onCompositionStart";break e;case"compositionend":C="onCompositionEnd";break e;case"compositionupdate":C="onCompositionUpdate";break e}C=void 0}else ir?Zd(e,n)&&(C="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(C="onCompositionStart");C&&(qd&&n.locale!=="ko"&&(ir||C!=="onCompositionStart"?C==="onCompositionEnd"&&ir&&(O=Qd()):(In=d,Rs="value"in In?In.value:In.textContent,ir=!0)),v=Ni(u,C),0<v.length&&(C=new xu(C,e,null,n,d),_.push({event:C,listeners:v}),O?C.data=O:(O=e_(n),O!==null&&(C.data=O)))),(O=xT?GT(e,n):YT(e,n))&&(u=Ni(u,"onBeforeInput"),0<u.length&&(d=new xu("onBeforeInput","beforeinput",null,n,d),_.push({event:d,listeners:u}),d.data=O))}__(_,t)})}function ha(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ni(e,t){for(var n=t+"Capture",r=[];e!==null;){var a=e,i=a.stateNode;a.tag===5&&i!==null&&(a=i,i=fa(e,n),i!=null&&r.unshift(ha(e,i,a)),i=fa(e,t),i!=null&&r.push(ha(e,i,a))),e=e.return}return r}function tr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Ku(e,t,n,r,a){for(var i=t._reactName,o=[];n!==null&&n!==r;){var l=n,s=l.alternate,u=l.stateNode;if(s!==null&&s===r)break;l.tag===5&&u!==null&&(l=u,a?(s=fa(n,i),s!=null&&o.unshift(ha(n,s,l))):a||(s=fa(n,i),s!=null&&o.push(ha(n,s,l)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var ZT=/\r\n?/g,eI=/\u0000|\uFFFD/g;function Xu(e){return(typeof e=="string"?e:""+e).replace(ZT,`
`).replace(eI,"")}function qa(e,t,n){if(t=Xu(t),Xu(e)!==t&&n)throw Error(X(425))}function Di(){}var Cl=null,Bl=null;function Ml(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Pl=typeof setTimeout=="function"?setTimeout:void 0,tI=typeof clearTimeout=="function"?clearTimeout:void 0,Qu=typeof Promise=="function"?Promise:void 0,nI=typeof queueMicrotask=="function"?queueMicrotask:typeof Qu<"u"?function(e){return Qu.resolve(null).then(e).catch(rI)}:Pl;function rI(e){setTimeout(function(){throw e})}function wo(e,t){var n=t,r=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(r===0){e.removeChild(a),ma(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=a}while(n);ma(t)}function hn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function qu(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Pr=Math.random().toString(36).slice(2),kt="__reactFiber$"+Pr,Sa="__reactProps$"+Pr,nn="__reactContainer$"+Pr,Fl="__reactEvents$"+Pr,aI="__reactListeners$"+Pr,iI="__reactHandles$"+Pr;function Yn(e){var t=e[kt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[nn]||n[kt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=qu(e);e!==null;){if(n=e[kt])return n;e=qu(e)}return t}e=n,n=e.parentNode}return null}function Fa(e){return e=e[kt]||e[nn],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function sr(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(X(33))}function ro(e){return e[Sa]||null}var Ul=[],ur=-1;function Cn(e){return{current:e}}function ve(e){0>ur||(e.current=Ul[ur],Ul[ur]=null,ur--)}function Se(e,t){ur++,Ul[ur]=e.current,e.current=t}var Dn={},Qe=Cn(Dn),st=Cn(!1),Vn=Dn;function Lr(e,t){var n=e.type.contextTypes;if(!n)return Dn;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var a={},i;for(i in n)a[i]=t[i];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=a),a}function ut(e){return e=e.childContextTypes,e!=null}function Oi(){ve(st),ve(Qe)}function Zu(e,t,n){if(Qe.current!==Dn)throw Error(X(168));Se(Qe,t),Se(st,n)}function f_(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var a in r)if(!(a in t))throw Error(X(108,jf(e)||"Unknown",a));return Be({},n,r)}function Ci(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Dn,Vn=Qe.current,Se(Qe,e),Se(st,st.current),!0}function ec(e,t,n){var r=e.stateNode;if(!r)throw Error(X(169));n?(e=f_(e,t,Vn),r.__reactInternalMemoizedMergedChildContext=e,ve(st),ve(Qe),Se(Qe,e)):ve(st),Se(st,n)}var Kt=null,ao=!1,Ho=!1;function T_(e){Kt===null?Kt=[e]:Kt.push(e)}function oI(e){ao=!0,T_(e)}function Bn(){if(!Ho&&Kt!==null){Ho=!0;var e=0,t=he;try{var n=Kt;for(he=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}Kt=null,ao=!1}catch(a){throw Kt!==null&&(Kt=Kt.slice(e+1)),kd(As,Bn),a}finally{he=t,Ho=!1}}return null}var cr=[],dr=0,Bi=null,Mi=0,At=[],ht=0,Jn=null,Qt=1,qt="";function bn(e,t){cr[dr++]=Mi,cr[dr++]=Bi,Bi=e,Mi=t}function I_(e,t,n){At[ht++]=Qt,At[ht++]=qt,At[ht++]=Jn,Jn=e;var r=Qt;e=qt;var a=32-Pt(r)-1;r&=~(1<<a),n+=1;var i=32-Pt(t)+a;if(30<i){var o=a-a%5;i=(r&(1<<o)-1).toString(32),r>>=o,a-=o,Qt=1<<32-Pt(t)+a|n<<a|r,qt=i+e}else Qt=1<<i|n<<a|r,qt=e}function Os(e){e.return!==null&&(bn(e,1),I_(e,1,0))}function Cs(e){for(;e===Bi;)Bi=cr[--dr],cr[dr]=null,Mi=cr[--dr],cr[dr]=null;for(;e===Jn;)Jn=At[--ht],At[ht]=null,qt=At[--ht],At[ht]=null,Qt=At[--ht],At[ht]=null}var It=null,ft=null,De=!1,Mt=null;function m_(e,t){var n=St(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function tc(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,It=e,ft=hn(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,It=e,ft=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Jn!==null?{id:Qt,overflow:qt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=St(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,It=e,ft=null,!0):!1;default:return!1}}function bl(e){return(e.mode&1)!==0&&(e.flags&128)===0}function xl(e){if(De){var t=ft;if(t){var n=t;if(!tc(e,t)){if(bl(e))throw Error(X(418));t=hn(n.nextSibling);var r=It;t&&tc(e,t)?m_(r,n):(e.flags=e.flags&-4097|2,De=!1,It=e)}}else{if(bl(e))throw Error(X(418));e.flags=e.flags&-4097|2,De=!1,It=e}}}function nc(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;It=e}function Za(e){if(e!==It)return!1;if(!De)return nc(e),De=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Ml(e.type,e.memoizedProps)),t&&(t=ft)){if(bl(e))throw p_(),Error(X(418));for(;t;)m_(e,t),t=hn(t.nextSibling)}if(nc(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(X(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){ft=hn(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}ft=null}}else ft=It?hn(e.stateNode.nextSibling):null;return!0}function p_(){for(var e=ft;e;)e=hn(e.nextSibling)}function Rr(){ft=It=null,De=!1}function Bs(e){Mt===null?Mt=[e]:Mt.push(e)}var lI=ln.ReactCurrentBatchConfig;function Ct(e,t){if(e&&e.defaultProps){t=Be({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}var Pi=Cn(null),Fi=null,_r=null,Ms=null;function Ps(){Ms=_r=Fi=null}function Fs(e){var t=Pi.current;ve(Pi),e._currentValue=t}function Gl(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Ar(e,t){Fi=e,Ms=_r=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(lt=!0),e.firstContext=null)}function Rt(e){var t=e._currentValue;if(Ms!==e)if(e={context:e,memoizedValue:t,next:null},_r===null){if(Fi===null)throw Error(X(308));_r=e,Fi.dependencies={lanes:0,firstContext:e}}else _r=_r.next=e;return t}var kn=null;function Us(e){kn===null?kn=[e]:kn.push(e)}function g_(e,t,n,r){var a=t.interleaved;return a===null?(n.next=n,Us(t)):(n.next=a.next,a.next=n),t.interleaved=n,rn(e,r)}function rn(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var _n=!1;function bs(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function A_(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function en(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Sn(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,me&2){var a=r.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),r.pending=t,rn(e,n)}return a=r.interleaved,a===null?(t.next=t,Us(r)):(t.next=a.next,a.next=t),r.interleaved=t,rn(e,n)}function Ei(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,hs(e,n)}}function rc(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var a=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?a=i=o:i=i.next=o,n=n.next}while(n!==null);i===null?a=i=t:i=i.next=t}else a=i=t;n={baseState:r.baseState,firstBaseUpdate:a,lastBaseUpdate:i,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Ui(e,t,n,r){var a=e.updateQueue;_n=!1;var i=a.firstBaseUpdate,o=a.lastBaseUpdate,l=a.shared.pending;if(l!==null){a.shared.pending=null;var s=l,u=s.next;s.next=null,o===null?i=u:o.next=u,o=s;var d=e.alternate;d!==null&&(d=d.updateQueue,l=d.lastBaseUpdate,l!==o&&(l===null?d.firstBaseUpdate=u:l.next=u,d.lastBaseUpdate=s))}if(i!==null){var _=a.baseState;o=0,d=u=s=null,l=i;do{var E=l.lane,g=l.eventTime;if((r&E)===E){d!==null&&(d=d.next={eventTime:g,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var A=e,R=l;switch(E=t,g=n,R.tag){case 1:if(A=R.payload,typeof A=="function"){_=A.call(g,_,E);break e}_=A;break e;case 3:A.flags=A.flags&-65537|128;case 0:if(A=R.payload,E=typeof A=="function"?A.call(g,_,E):A,E==null)break e;_=Be({},_,E);break e;case 2:_n=!0}}l.callback!==null&&l.lane!==0&&(e.flags|=64,E=a.effects,E===null?a.effects=[l]:E.push(l))}else g={eventTime:g,lane:E,tag:l.tag,payload:l.payload,callback:l.callback,next:null},d===null?(u=d=g,s=_):d=d.next=g,o|=E;if(l=l.next,l===null){if(l=a.shared.pending,l===null)break;E=l,l=E.next,E.next=null,a.lastBaseUpdate=E,a.shared.pending=null}}while(1);if(d===null&&(s=_),a.baseState=s,a.firstBaseUpdate=u,a.lastBaseUpdate=d,t=a.shared.interleaved,t!==null){a=t;do o|=a.lane,a=a.next;while(a!==t)}else i===null&&(a.shared.lanes=0);$n|=o,e.lanes=o,e.memoizedState=_}}function ac(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],a=r.callback;if(a!==null){if(r.callback=null,r=n,typeof a!="function")throw Error(X(191,a));a.call(r)}}}var h_=new gd.Component().refs;function Yl(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:Be({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var io={isMounted:function(e){return(e=e._reactInternals)?qn(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=tt(),a=Rn(e),i=en(r,a);i.payload=t,n!=null&&(i.callback=n),t=Sn(e,i,a),t!==null&&(Ft(t,e,a,r),Ei(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=tt(),a=Rn(e),i=en(r,a);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Sn(e,i,a),t!==null&&(Ft(t,e,a,r),Ei(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=tt(),r=Rn(e),a=en(n,r);a.tag=2,t!=null&&(a.callback=t),t=Sn(e,a,r),t!==null&&(Ft(t,e,r,n),Ei(t,e,r))}};function ic(e,t,n,r,a,i,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,i,o):t.prototype&&t.prototype.isPureReactComponent?!ga(n,r)||!ga(a,i):!0}function S_(e,t,n){var r=!1,a=Dn,i=t.contextType;return typeof i=="object"&&i!==null?i=Rt(i):(a=ut(t)?Vn:Qe.current,r=t.contextTypes,i=(r=r!=null)?Lr(e,a):Dn),t=new t(n,i),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=io,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=a,e.__reactInternalMemoizedMaskedChildContext=i),t}function oc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&io.enqueueReplaceState(t,t.state,null)}function kl(e,t,n,r){var a=e.stateNode;a.props=n,a.state=e.memoizedState,a.refs=h_,bs(e);var i=t.contextType;typeof i=="object"&&i!==null?a.context=Rt(i):(i=ut(t)?Vn:Qe.current,a.context=Lr(e,i)),a.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(Yl(e,t,i,n),a.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(t=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),t!==a.state&&io.enqueueReplaceState(a,a.state,null),Ui(e,n,a,r),a.state=e.memoizedState),typeof a.componentDidMount=="function"&&(e.flags|=4194308)}function Hr(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(X(309));var r=n.stateNode}if(!r)throw Error(X(147,e));var a=r,i=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===i?t.ref:(t=function(o){var l=a.refs;l===h_&&(l=a.refs={}),o===null?delete l[i]:l[i]=o},t._stringRef=i,t)}if(typeof e!="string")throw Error(X(284));if(!n._owner)throw Error(X(290,e))}return e}function ei(e,t){throw e=Object.prototype.toString.call(t),Error(X(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function lc(e){var t=e._init;return t(e._payload)}function L_(e){function t(m,T){if(e){var p=m.deletions;p===null?(m.deletions=[T],m.flags|=16):p.push(T)}}function n(m,T){if(!e)return null;for(;T!==null;)t(m,T),T=T.sibling;return null}function r(m,T){for(m=new Map;T!==null;)T.key!==null?m.set(T.key,T):m.set(T.index,T),T=T.sibling;return m}function a(m,T){return m=vn(m,T),m.index=0,m.sibling=null,m}function i(m,T,p){return m.index=p,e?(p=m.alternate,p!==null?(p=p.index,p<T?(m.flags|=2,T):p):(m.flags|=2,T)):(m.flags|=1048576,T)}function o(m){return e&&m.alternate===null&&(m.flags|=2),m}function l(m,T,p,y){return T===null||T.tag!==6?(T=Ko(p,m.mode,y),T.return=m,T):(T=a(T,p),T.return=m,T)}function s(m,T,p,y){var N=p.type;return N===ar?d(m,T,p.props.children,y,p.key):T!==null&&(T.elementType===N||typeof N=="object"&&N!==null&&N.$$typeof===dn&&lc(N)===T.type)?(y=a(T,p.props),y.ref=Hr(m,T,p),y.return=m,y):(y=gi(p.type,p.key,p.props,null,m.mode,y),y.ref=Hr(m,T,p),y.return=m,y)}function u(m,T,p,y){return T===null||T.tag!==4||T.stateNode.containerInfo!==p.containerInfo||T.stateNode.implementation!==p.implementation?(T=Xo(p,m.mode,y),T.return=m,T):(T=a(T,p.children||[]),T.return=m,T)}function d(m,T,p,y,N){return T===null||T.tag!==7?(T=zn(p,m.mode,y,N),T.return=m,T):(T=a(T,p),T.return=m,T)}function _(m,T,p){if(typeof T=="string"&&T!==""||typeof T=="number")return T=Ko(""+T,m.mode,p),T.return=m,T;if(typeof T=="object"&&T!==null){switch(T.$$typeof){case ja:return p=gi(T.type,T.key,T.props,null,m.mode,p),p.ref=Hr(m,null,T),p.return=m,p;case rr:return T=Xo(T,m.mode,p),T.return=m,T;case dn:var y=T._init;return _(m,y(T._payload),p)}if($r(T)||xr(T))return T=zn(T,m.mode,p,null),T.return=m,T;ei(m,T)}return null}function E(m,T,p,y){var N=T!==null?T.key:null;if(typeof p=="string"&&p!==""||typeof p=="number")return N!==null?null:l(m,T,""+p,y);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case ja:return p.key===N?s(m,T,p,y):null;case rr:return p.key===N?u(m,T,p,y):null;case dn:return N=p._init,E(m,T,N(p._payload),y)}if($r(p)||xr(p))return N!==null?null:d(m,T,p,y,null);ei(m,p)}return null}function g(m,T,p,y,N){if(typeof y=="string"&&y!==""||typeof y=="number")return m=m.get(p)||null,l(T,m,""+y,N);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case ja:return m=m.get(y.key===null?p:y.key)||null,s(T,m,y,N);case rr:return m=m.get(y.key===null?p:y.key)||null,u(T,m,y,N);case dn:var v=y._init;return g(m,T,p,v(y._payload),N)}if($r(y)||xr(y))return m=m.get(p)||null,d(T,m,y,N,null);ei(T,y)}return null}function A(m,T,p,y){for(var N=null,v=null,O=T,C=T=0,U=null;O!==null&&C<p.length;C++){O.index>C?(U=O,O=null):U=O.sibling;var x=E(m,O,p[C],y);if(x===null){O===null&&(O=U);break}e&&O&&x.alternate===null&&t(m,O),T=i(x,T,C),v===null?N=x:v.sibling=x,v=x,O=U}if(C===p.length)return n(m,O),De&&bn(m,C),N;if(O===null){for(;C<p.length;C++)O=_(m,p[C],y),O!==null&&(T=i(O,T,C),v===null?N=O:v.sibling=O,v=O);return De&&bn(m,C),N}for(O=r(m,O);C<p.length;C++)U=g(O,m,C,p[C],y),U!==null&&(e&&U.alternate!==null&&O.delete(U.key===null?C:U.key),T=i(U,T,C),v===null?N=U:v.sibling=U,v=U);return e&&O.forEach(function(ne){return t(m,ne)}),De&&bn(m,C),N}function R(m,T,p,y){var N=xr(p);if(typeof N!="function")throw Error(X(150));if(p=N.call(p),p==null)throw Error(X(151));for(var v=N=null,O=T,C=T=0,U=null,x=p.next();O!==null&&!x.done;C++,x=p.next()){O.index>C?(U=O,O=null):U=O.sibling;var ne=E(m,O,x.value,y);if(ne===null){O===null&&(O=U);break}e&&O&&ne.alternate===null&&t(m,O),T=i(ne,T,C),v===null?N=ne:v.sibling=ne,v=ne,O=U}if(x.done)return n(m,O),De&&bn(m,C),N;if(O===null){for(;!x.done;C++,x=p.next())x=_(m,x.value,y),x!==null&&(T=i(x,T,C),v===null?N=x:v.sibling=x,v=x);return De&&bn(m,C),N}for(O=r(m,O);!x.done;C++,x=p.next())x=g(O,m,C,x.value,y),x!==null&&(e&&x.alternate!==null&&O.delete(x.key===null?C:x.key),T=i(x,T,C),v===null?N=x:v.sibling=x,v=x);return e&&O.forEach(function(z){return t(m,z)}),De&&bn(m,C),N}function D(m,T,p,y){if(typeof p=="object"&&p!==null&&p.type===ar&&p.key===null&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case ja:e:{for(var N=p.key,v=T;v!==null;){if(v.key===N){if(N=p.type,N===ar){if(v.tag===7){n(m,v.sibling),T=a(v,p.props.children),T.return=m,m=T;break e}}else if(v.elementType===N||typeof N=="object"&&N!==null&&N.$$typeof===dn&&lc(N)===v.type){n(m,v.sibling),T=a(v,p.props),T.ref=Hr(m,v,p),T.return=m,m=T;break e}n(m,v);break}else t(m,v);v=v.sibling}p.type===ar?(T=zn(p.props.children,m.mode,y,p.key),T.return=m,m=T):(y=gi(p.type,p.key,p.props,null,m.mode,y),y.ref=Hr(m,T,p),y.return=m,m=y)}return o(m);case rr:e:{for(v=p.key;T!==null;){if(T.key===v)if(T.tag===4&&T.stateNode.containerInfo===p.containerInfo&&T.stateNode.implementation===p.implementation){n(m,T.sibling),T=a(T,p.children||[]),T.return=m,m=T;break e}else{n(m,T);break}else t(m,T);T=T.sibling}T=Xo(p,m.mode,y),T.return=m,m=T}return o(m);case dn:return v=p._init,D(m,T,v(p._payload),y)}if($r(p))return A(m,T,p,y);if(xr(p))return R(m,T,p,y);ei(m,p)}return typeof p=="string"&&p!==""||typeof p=="number"?(p=""+p,T!==null&&T.tag===6?(n(m,T.sibling),T=a(T,p),T.return=m,m=T):(n(m,T),T=Ko(p,m.mode,y),T.return=m,m=T),o(m)):n(m,T)}return D}var vr=L_(!0),R_=L_(!1),Ua={},Ht=Cn(Ua),La=Cn(Ua),Ra=Cn(Ua);function wn(e){if(e===Ua)throw Error(X(174));return e}function xs(e,t){switch(Se(Ra,t),Se(La,e),Se(Ht,Ua),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:pl(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=pl(t,e)}ve(Ht),Se(Ht,t)}function yr(){ve(Ht),ve(La),ve(Ra)}function v_(e){wn(Ra.current);var t=wn(Ht.current),n=pl(t,e.type);t!==n&&(Se(La,e),Se(Ht,n))}function Gs(e){La.current===e&&(ve(Ht),ve(La))}var Oe=Cn(0);function bi(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var jo=[];function Ys(){for(var e=0;e<jo.length;e++)jo[e]._workInProgressVersionPrimary=null;jo.length=0}var fi=ln.ReactCurrentDispatcher,zo=ln.ReactCurrentBatchConfig,Wn=0,Ce=null,Ye=null,He=null,xi=!1,ia=!1,va=0,sI=0;function $e(){throw Error(X(321))}function ks(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Ut(e[n],t[n]))return!1;return!0}function ws(e,t,n,r,a,i){if(Wn=i,Ce=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,fi.current=e===null||e.memoizedState===null?_I:EI,e=n(r,a),ia){i=0;do{if(ia=!1,va=0,25<=i)throw Error(X(301));i+=1,He=Ye=null,t.updateQueue=null,fi.current=fI,e=n(r,a)}while(ia)}if(fi.current=Gi,t=Ye!==null&&Ye.next!==null,Wn=0,He=Ye=Ce=null,xi=!1,t)throw Error(X(300));return e}function Hs(){var e=va!==0;return va=0,e}function Yt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return He===null?Ce.memoizedState=He=e:He=He.next=e,He}function vt(){if(Ye===null){var e=Ce.alternate;e=e!==null?e.memoizedState:null}else e=Ye.next;var t=He===null?Ce.memoizedState:He.next;if(t!==null)He=t,Ye=e;else{if(e===null)throw Error(X(310));Ye=e,e={memoizedState:Ye.memoizedState,baseState:Ye.baseState,baseQueue:Ye.baseQueue,queue:Ye.queue,next:null},He===null?Ce.memoizedState=He=e:He=He.next=e}return He}function ya(e,t){return typeof t=="function"?t(e):t}function Vo(e){var t=vt(),n=t.queue;if(n===null)throw Error(X(311));n.lastRenderedReducer=e;var r=Ye,a=r.baseQueue,i=n.pending;if(i!==null){if(a!==null){var o=a.next;a.next=i.next,i.next=o}r.baseQueue=a=i,n.pending=null}if(a!==null){i=a.next,r=r.baseState;var l=o=null,s=null,u=i;do{var d=u.lane;if((Wn&d)===d)s!==null&&(s=s.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),r=u.hasEagerState?u.eagerState:e(r,u.action);else{var _={lane:d,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};s===null?(l=s=_,o=r):s=s.next=_,Ce.lanes|=d,$n|=d}u=u.next}while(u!==null&&u!==i);s===null?o=r:s.next=l,Ut(r,t.memoizedState)||(lt=!0),t.memoizedState=r,t.baseState=o,t.baseQueue=s,n.lastRenderedState=r}if(e=n.interleaved,e!==null){a=e;do i=a.lane,Ce.lanes|=i,$n|=i,a=a.next;while(a!==e)}else a===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Jo(e){var t=vt(),n=t.queue;if(n===null)throw Error(X(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,i=t.memoizedState;if(a!==null){n.pending=null;var o=a=a.next;do i=e(i,o.action),o=o.next;while(o!==a);Ut(i,t.memoizedState)||(lt=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,r]}function y_(){}function N_(e,t){var n=Ce,r=vt(),a=t(),i=!Ut(r.memoizedState,a);if(i&&(r.memoizedState=a,lt=!0),r=r.queue,js(C_.bind(null,n,r,e),[e]),r.getSnapshot!==t||i||He!==null&&He.memoizedState.tag&1){if(n.flags|=2048,Na(9,O_.bind(null,n,r,a,t),void 0,null),je===null)throw Error(X(349));Wn&30||D_(n,t,a)}return a}function D_(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Ce.updateQueue,t===null?(t={lastEffect:null,stores:null},Ce.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function O_(e,t,n,r){t.value=n,t.getSnapshot=r,B_(t)&&M_(e)}function C_(e,t,n){return n(function(){B_(t)&&M_(e)})}function B_(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Ut(e,n)}catch{return!0}}function M_(e){var t=rn(e,1);t!==null&&Ft(t,e,1,-1)}function sc(e){var t=Yt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:e},t.queue=e,e=e.dispatch=dI.bind(null,Ce,e),[t.memoizedState,e]}function Na(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=Ce.updateQueue,t===null?(t={lastEffect:null,stores:null},Ce.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function P_(){return vt().memoizedState}function Ti(e,t,n,r){var a=Yt();Ce.flags|=e,a.memoizedState=Na(1|t,n,void 0,r===void 0?null:r)}function oo(e,t,n,r){var a=vt();r=r===void 0?null:r;var i=void 0;if(Ye!==null){var o=Ye.memoizedState;if(i=o.destroy,r!==null&&ks(r,o.deps)){a.memoizedState=Na(t,n,i,r);return}}Ce.flags|=e,a.memoizedState=Na(1|t,n,i,r)}function uc(e,t){return Ti(8390656,8,e,t)}function js(e,t){return oo(2048,8,e,t)}function F_(e,t){return oo(4,2,e,t)}function U_(e,t){return oo(4,4,e,t)}function b_(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function x_(e,t,n){return n=n!=null?n.concat([e]):null,oo(4,4,b_.bind(null,t,e),n)}function zs(){}function G_(e,t){var n=vt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&ks(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Y_(e,t){var n=vt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&ks(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function k_(e,t,n){return Wn&21?(Ut(n,t)||(n=jd(),Ce.lanes|=n,$n|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,lt=!0),e.memoizedState=n)}function uI(e,t){var n=he;he=n!==0&&4>n?n:4,e(!0);var r=zo.transition;zo.transition={};try{e(!1),t()}finally{he=n,zo.transition=r}}function w_(){return vt().memoizedState}function cI(e,t,n){var r=Rn(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},H_(e))j_(t,n);else if(n=g_(e,t,n,r),n!==null){var a=tt();Ft(n,e,r,a),z_(n,t,r)}}function dI(e,t,n){var r=Rn(e),a={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(H_(e))j_(t,a);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var o=t.lastRenderedState,l=i(o,n);if(a.hasEagerState=!0,a.eagerState=l,Ut(l,o)){var s=t.interleaved;s===null?(a.next=a,Us(t)):(a.next=s.next,s.next=a),t.interleaved=a;return}}catch{}finally{}n=g_(e,t,a,r),n!==null&&(a=tt(),Ft(n,e,r,a),z_(n,t,r))}}function H_(e){var t=e.alternate;return e===Ce||t!==null&&t===Ce}function j_(e,t){ia=xi=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function z_(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,hs(e,n)}}var Gi={readContext:Rt,useCallback:$e,useContext:$e,useEffect:$e,useImperativeHandle:$e,useInsertionEffect:$e,useLayoutEffect:$e,useMemo:$e,useReducer:$e,useRef:$e,useState:$e,useDebugValue:$e,useDeferredValue:$e,useTransition:$e,useMutableSource:$e,useSyncExternalStore:$e,useId:$e,unstable_isNewReconciler:!1},_I={readContext:Rt,useCallback:function(e,t){return Yt().memoizedState=[e,t===void 0?null:t],e},useContext:Rt,useEffect:uc,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Ti(4194308,4,b_.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Ti(4194308,4,e,t)},useInsertionEffect:function(e,t){return Ti(4,2,e,t)},useMemo:function(e,t){var n=Yt();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Yt();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=cI.bind(null,Ce,e),[r.memoizedState,e]},useRef:function(e){var t=Yt();return e={current:e},t.memoizedState=e},useState:sc,useDebugValue:zs,useDeferredValue:function(e){return Yt().memoizedState=e},useTransition:function(){var e=sc(!1),t=e[0];return e=uI.bind(null,e[1]),Yt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=Ce,a=Yt();if(De){if(n===void 0)throw Error(X(407));n=n()}else{if(n=t(),je===null)throw Error(X(349));Wn&30||D_(r,t,n)}a.memoizedState=n;var i={value:n,getSnapshot:t};return a.queue=i,uc(C_.bind(null,r,i,e),[e]),r.flags|=2048,Na(9,O_.bind(null,r,i,n,t),void 0,null),n},useId:function(){var e=Yt(),t=je.identifierPrefix;if(De){var n=qt,r=Qt;n=(r&~(1<<32-Pt(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=va++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=sI++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},EI={readContext:Rt,useCallback:G_,useContext:Rt,useEffect:js,useImperativeHandle:x_,useInsertionEffect:F_,useLayoutEffect:U_,useMemo:Y_,useReducer:Vo,useRef:P_,useState:function(){return Vo(ya)},useDebugValue:zs,useDeferredValue:function(e){var t=vt();return k_(t,Ye.memoizedState,e)},useTransition:function(){var e=Vo(ya)[0],t=vt().memoizedState;return[e,t]},useMutableSource:y_,useSyncExternalStore:N_,useId:w_,unstable_isNewReconciler:!1},fI={readContext:Rt,useCallback:G_,useContext:Rt,useEffect:js,useImperativeHandle:x_,useInsertionEffect:F_,useLayoutEffect:U_,useMemo:Y_,useReducer:Jo,useRef:P_,useState:function(){return Jo(ya)},useDebugValue:zs,useDeferredValue:function(e){var t=vt();return Ye===null?t.memoizedState=e:k_(t,Ye.memoizedState,e)},useTransition:function(){var e=Jo(ya)[0],t=vt().memoizedState;return[e,t]},useMutableSource:y_,useSyncExternalStore:N_,useId:w_,unstable_isNewReconciler:!1};function Nr(e,t){try{var n="",r=t;do n+=Hf(r),r=r.return;while(r);var a=n}catch(i){a=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:t,stack:a,digest:null}}function Wo(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function wl(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var TI=typeof WeakMap=="function"?WeakMap:Map;function V_(e,t,n){n=en(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){ki||(ki=!0,Ql=r),wl(e,t)},n}function J_(e,t,n){n=en(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var a=t.value;n.payload=function(){return r(a)},n.callback=function(){wl(e,t)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){wl(e,t),typeof r!="function"&&(Ln===null?Ln=new Set([this]):Ln.add(this));var o=t.stack;this.componentDidCatch(t.value,{componentStack:o!==null?o:""})}),n}function cc(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new TI;var a=new Set;r.set(t,a)}else a=r.get(t),a===void 0&&(a=new Set,r.set(t,a));a.has(n)||(a.add(n),e=OI.bind(null,e,t,n),t.then(e,e))}function dc(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function _c(e,t,n,r,a){return e.mode&1?(e.flags|=65536,e.lanes=a,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=en(-1,1),t.tag=2,Sn(n,t,1))),n.lanes|=1),e)}var II=ln.ReactCurrentOwner,lt=!1;function Ze(e,t,n,r){t.child=e===null?R_(t,null,n,r):vr(t,e.child,n,r)}function Ec(e,t,n,r,a){n=n.render;var i=t.ref;return Ar(t,a),r=ws(e,t,n,r,i,a),n=Hs(),e!==null&&!lt?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a,an(e,t,a)):(De&&n&&Os(t),t.flags|=1,Ze(e,t,r,a),t.child)}function fc(e,t,n,r,a){if(e===null){var i=n.type;return typeof i=="function"&&!qs(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=i,W_(e,t,i,r,a)):(e=gi(n.type,null,r,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!(e.lanes&a)){var o=i.memoizedProps;if(n=n.compare,n=n!==null?n:ga,n(o,r)&&e.ref===t.ref)return an(e,t,a)}return t.flags|=1,e=vn(i,r),e.ref=t.ref,e.return=t,t.child=e}function W_(e,t,n,r,a){if(e!==null){var i=e.memoizedProps;if(ga(i,r)&&e.ref===t.ref)if(lt=!1,t.pendingProps=r=i,(e.lanes&a)!==0)e.flags&131072&&(lt=!0);else return t.lanes=e.lanes,an(e,t,a)}return Hl(e,t,n,r,a)}function $_(e,t,n){var r=t.pendingProps,a=r.children,i=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},Se(fr,_t),_t|=n;else{if(!(n&1073741824))return e=i!==null?i.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,Se(fr,_t),_t|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:n,Se(fr,_t),_t|=r}else i!==null?(r=i.baseLanes|n,t.memoizedState=null):r=n,Se(fr,_t),_t|=r;return Ze(e,t,a,n),t.child}function K_(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Hl(e,t,n,r,a){var i=ut(n)?Vn:Qe.current;return i=Lr(t,i),Ar(t,a),n=ws(e,t,n,r,i,a),r=Hs(),e!==null&&!lt?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a,an(e,t,a)):(De&&r&&Os(t),t.flags|=1,Ze(e,t,n,a),t.child)}function Tc(e,t,n,r,a){if(ut(n)){var i=!0;Ci(t)}else i=!1;if(Ar(t,a),t.stateNode===null)Ii(e,t),S_(t,n,r),kl(t,n,r,a),r=!0;else if(e===null){var o=t.stateNode,l=t.memoizedProps;o.props=l;var s=o.context,u=n.contextType;typeof u=="object"&&u!==null?u=Rt(u):(u=ut(n)?Vn:Qe.current,u=Lr(t,u));var d=n.getDerivedStateFromProps,_=typeof d=="function"||typeof o.getSnapshotBeforeUpdate=="function";_||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==r||s!==u)&&oc(t,o,r,u),_n=!1;var E=t.memoizedState;o.state=E,Ui(t,r,o,a),s=t.memoizedState,l!==r||E!==s||st.current||_n?(typeof d=="function"&&(Yl(t,n,d,r),s=t.memoizedState),(l=_n||ic(t,n,l,r,E,s,u))?(_||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=s),o.props=r,o.state=s,o.context=u,r=l):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{o=t.stateNode,A_(e,t),l=t.memoizedProps,u=t.type===t.elementType?l:Ct(t.type,l),o.props=u,_=t.pendingProps,E=o.context,s=n.contextType,typeof s=="object"&&s!==null?s=Rt(s):(s=ut(n)?Vn:Qe.current,s=Lr(t,s));var g=n.getDerivedStateFromProps;(d=typeof g=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==_||E!==s)&&oc(t,o,r,s),_n=!1,E=t.memoizedState,o.state=E,Ui(t,r,o,a);var A=t.memoizedState;l!==_||E!==A||st.current||_n?(typeof g=="function"&&(Yl(t,n,g,r),A=t.memoizedState),(u=_n||ic(t,n,u,r,E,A,s)||!1)?(d||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,A,s),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,A,s)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||l===e.memoizedProps&&E===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&E===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=A),o.props=r,o.state=A,o.context=s,r=u):(typeof o.componentDidUpdate!="function"||l===e.memoizedProps&&E===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&E===e.memoizedState||(t.flags|=1024),r=!1)}return jl(e,t,n,r,i,a)}function jl(e,t,n,r,a,i){K_(e,t);var o=(t.flags&128)!==0;if(!r&&!o)return a&&ec(t,n,!1),an(e,t,i);r=t.stateNode,II.current=t;var l=o&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&o?(t.child=vr(t,e.child,null,i),t.child=vr(t,null,l,i)):Ze(e,t,l,i),t.memoizedState=r.state,a&&ec(t,n,!0),t.child}function X_(e){var t=e.stateNode;t.pendingContext?Zu(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Zu(e,t.context,!1),xs(e,t.containerInfo)}function Ic(e,t,n,r,a){return Rr(),Bs(a),t.flags|=256,Ze(e,t,n,r),t.child}var zl={dehydrated:null,treeContext:null,retryLane:0};function Vl(e){return{baseLanes:e,cachePool:null,transitions:null}}function Q_(e,t,n){var r=t.pendingProps,a=Oe.current,i=!1,o=(t.flags&128)!==0,l;if((l=o)||(l=e!==null&&e.memoizedState===null?!1:(a&2)!==0),l?(i=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(a|=1),Se(Oe,a&1),e===null)return xl(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(o=r.children,e=r.fallback,i?(r=t.mode,i=t.child,o={mode:"hidden",children:o},!(r&1)&&i!==null?(i.childLanes=0,i.pendingProps=o):i=uo(o,r,0,null),e=zn(e,r,n,null),i.return=t,e.return=t,i.sibling=e,t.child=i,t.child.memoizedState=Vl(n),t.memoizedState=zl,e):Vs(t,o));if(a=e.memoizedState,a!==null&&(l=a.dehydrated,l!==null))return mI(e,t,o,r,l,a,n);if(i){i=r.fallback,o=t.mode,a=e.child,l=a.sibling;var s={mode:"hidden",children:r.children};return!(o&1)&&t.child!==a?(r=t.child,r.childLanes=0,r.pendingProps=s,t.deletions=null):(r=vn(a,s),r.subtreeFlags=a.subtreeFlags&14680064),l!==null?i=vn(l,i):(i=zn(i,o,n,null),i.flags|=2),i.return=t,r.return=t,r.sibling=i,t.child=r,r=i,i=t.child,o=e.child.memoizedState,o=o===null?Vl(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},i.memoizedState=o,i.childLanes=e.childLanes&~n,t.memoizedState=zl,r}return i=e.child,e=i.sibling,r=vn(i,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Vs(e,t){return t=uo({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function ti(e,t,n,r){return r!==null&&Bs(r),vr(t,e.child,null,n),e=Vs(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function mI(e,t,n,r,a,i,o){if(n)return t.flags&256?(t.flags&=-257,r=Wo(Error(X(422))),ti(e,t,o,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(i=r.fallback,a=t.mode,r=uo({mode:"visible",children:r.children},a,0,null),i=zn(i,a,o,null),i.flags|=2,r.return=t,i.return=t,r.sibling=i,t.child=r,t.mode&1&&vr(t,e.child,null,o),t.child.memoizedState=Vl(o),t.memoizedState=zl,i);if(!(t.mode&1))return ti(e,t,o,null);if(a.data==="$!"){if(r=a.nextSibling&&a.nextSibling.dataset,r)var l=r.dgst;return r=l,i=Error(X(419)),r=Wo(i,r,void 0),ti(e,t,o,r)}if(l=(o&e.childLanes)!==0,lt||l){if(r=je,r!==null){switch(o&-o){case 4:a=2;break;case 16:a=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:a=32;break;case 536870912:a=268435456;break;default:a=0}a=a&(r.suspendedLanes|o)?0:a,a!==0&&a!==i.retryLane&&(i.retryLane=a,rn(e,a),Ft(r,e,a,-1))}return Qs(),r=Wo(Error(X(421))),ti(e,t,o,r)}return a.data==="$?"?(t.flags|=128,t.child=e.child,t=CI.bind(null,e),a._reactRetry=t,null):(e=i.treeContext,ft=hn(a.nextSibling),It=t,De=!0,Mt=null,e!==null&&(At[ht++]=Qt,At[ht++]=qt,At[ht++]=Jn,Qt=e.id,qt=e.overflow,Jn=t),t=Vs(t,r.children),t.flags|=4096,t)}function mc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Gl(e.return,t,n)}function $o(e,t,n,r,a){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:a}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=a)}function q_(e,t,n){var r=t.pendingProps,a=r.revealOrder,i=r.tail;if(Ze(e,t,r.children,n),r=Oe.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&mc(e,n,t);else if(e.tag===19)mc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(Se(Oe,r),!(t.mode&1))t.memoizedState=null;else switch(a){case"forwards":for(n=t.child,a=null;n!==null;)e=n.alternate,e!==null&&bi(e)===null&&(a=n),n=n.sibling;n=a,n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null),$o(t,!1,a,n,i);break;case"backwards":for(n=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&bi(e)===null){t.child=a;break}e=a.sibling,a.sibling=n,n=a,a=e}$o(t,!0,n,null,i);break;case"together":$o(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Ii(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function an(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),$n|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(X(153));if(t.child!==null){for(e=t.child,n=vn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=vn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function pI(e,t,n){switch(t.tag){case 3:X_(t),Rr();break;case 5:v_(t);break;case 1:ut(t.type)&&Ci(t);break;case 4:xs(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,a=t.memoizedProps.value;Se(Pi,r._currentValue),r._currentValue=a;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(Se(Oe,Oe.current&1),t.flags|=128,null):n&t.child.childLanes?Q_(e,t,n):(Se(Oe,Oe.current&1),e=an(e,t,n),e!==null?e.sibling:null);Se(Oe,Oe.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return q_(e,t,n);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),Se(Oe,Oe.current),r)break;return null;case 22:case 23:return t.lanes=0,$_(e,t,n)}return an(e,t,n)}var Z_,Jl,eE,tE;Z_=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Jl=function(){};eE=function(e,t,n,r){var a=e.memoizedProps;if(a!==r){e=t.stateNode,wn(Ht.current);var i=null;switch(n){case"input":a=fl(e,a),r=fl(e,r),i=[];break;case"select":a=Be({},a,{value:void 0}),r=Be({},r,{value:void 0}),i=[];break;case"textarea":a=ml(e,a),r=ml(e,r),i=[];break;default:typeof a.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Di)}gl(n,r);var o;n=null;for(u in a)if(!r.hasOwnProperty(u)&&a.hasOwnProperty(u)&&a[u]!=null)if(u==="style"){var l=a[u];for(o in l)l.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(_a.hasOwnProperty(u)?i||(i=[]):(i=i||[]).push(u,null));for(u in r){var s=r[u];if(l=a!=null?a[u]:void 0,r.hasOwnProperty(u)&&s!==l&&(s!=null||l!=null))if(u==="style")if(l){for(o in l)!l.hasOwnProperty(o)||s&&s.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in s)s.hasOwnProperty(o)&&l[o]!==s[o]&&(n||(n={}),n[o]=s[o])}else n||(i||(i=[]),i.push(u,n)),n=s;else u==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,l=l?l.__html:void 0,s!=null&&l!==s&&(i=i||[]).push(u,s)):u==="children"?typeof s!="string"&&typeof s!="number"||(i=i||[]).push(u,""+s):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(_a.hasOwnProperty(u)?(s!=null&&u==="onScroll"&&Le("scroll",e),i||l===s||(i=[])):(i=i||[]).push(u,s))}n&&(i=i||[]).push("style",n);var u=i;(t.updateQueue=u)&&(t.flags|=4)}};tE=function(e,t,n,r){n!==r&&(t.flags|=4)};function jr(e,t){if(!De)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Ke(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var a=e.child;a!==null;)n|=a.lanes|a.childLanes,r|=a.subtreeFlags&14680064,r|=a.flags&14680064,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)n|=a.lanes|a.childLanes,r|=a.subtreeFlags,r|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function gI(e,t,n){var r=t.pendingProps;switch(Cs(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ke(t),null;case 1:return ut(t.type)&&Oi(),Ke(t),null;case 3:return r=t.stateNode,yr(),ve(st),ve(Qe),Ys(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Za(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Mt!==null&&(es(Mt),Mt=null))),Jl(e,t),Ke(t),null;case 5:Gs(t);var a=wn(Ra.current);if(n=t.type,e!==null&&t.stateNode!=null)eE(e,t,n,r,a),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(X(166));return Ke(t),null}if(e=wn(Ht.current),Za(t)){r=t.stateNode,n=t.type;var i=t.memoizedProps;switch(r[kt]=t,r[Sa]=i,e=(t.mode&1)!==0,n){case"dialog":Le("cancel",r),Le("close",r);break;case"iframe":case"object":case"embed":Le("load",r);break;case"video":case"audio":for(a=0;a<Xr.length;a++)Le(Xr[a],r);break;case"source":Le("error",r);break;case"img":case"image":case"link":Le("error",r),Le("load",r);break;case"details":Le("toggle",r);break;case"input":yu(r,i),Le("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},Le("invalid",r);break;case"textarea":Du(r,i),Le("invalid",r)}gl(n,i),a=null;for(var o in i)if(i.hasOwnProperty(o)){var l=i[o];o==="children"?typeof l=="string"?r.textContent!==l&&(i.suppressHydrationWarning!==!0&&qa(r.textContent,l,e),a=["children",l]):typeof l=="number"&&r.textContent!==""+l&&(i.suppressHydrationWarning!==!0&&qa(r.textContent,l,e),a=["children",""+l]):_a.hasOwnProperty(o)&&l!=null&&o==="onScroll"&&Le("scroll",r)}switch(n){case"input":za(r),Nu(r,i,!0);break;case"textarea":za(r),Ou(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=Di)}r=a,t.updateQueue=r,r!==null&&(t.flags|=4)}else{o=a.nodeType===9?a:a.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Dd(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=o.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=o.createElement(n,{is:r.is}):(e=o.createElement(n),n==="select"&&(o=e,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):e=o.createElementNS(e,n),e[kt]=t,e[Sa]=r,Z_(e,t,!1,!1),t.stateNode=e;e:{switch(o=Al(n,r),n){case"dialog":Le("cancel",e),Le("close",e),a=r;break;case"iframe":case"object":case"embed":Le("load",e),a=r;break;case"video":case"audio":for(a=0;a<Xr.length;a++)Le(Xr[a],e);a=r;break;case"source":Le("error",e),a=r;break;case"img":case"image":case"link":Le("error",e),Le("load",e),a=r;break;case"details":Le("toggle",e),a=r;break;case"input":yu(e,r),a=fl(e,r),Le("invalid",e);break;case"option":a=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},a=Be({},r,{value:void 0}),Le("invalid",e);break;case"textarea":Du(e,r),a=ml(e,r),Le("invalid",e);break;default:a=r}gl(n,a),l=a;for(i in l)if(l.hasOwnProperty(i)){var s=l[i];i==="style"?Bd(e,s):i==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,s!=null&&Od(e,s)):i==="children"?typeof s=="string"?(n!=="textarea"||s!=="")&&Ea(e,s):typeof s=="number"&&Ea(e,""+s):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(_a.hasOwnProperty(i)?s!=null&&i==="onScroll"&&Le("scroll",e):s!=null&&Ts(e,i,s,o))}switch(n){case"input":za(e),Nu(e,r,!1);break;case"textarea":za(e),Ou(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Nn(r.value));break;case"select":e.multiple=!!r.multiple,i=r.value,i!=null?Ir(e,!!r.multiple,i,!1):r.defaultValue!=null&&Ir(e,!!r.multiple,r.defaultValue,!0);break;default:typeof a.onClick=="function"&&(e.onclick=Di)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Ke(t),null;case 6:if(e&&t.stateNode!=null)tE(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(X(166));if(n=wn(Ra.current),wn(Ht.current),Za(t)){if(r=t.stateNode,n=t.memoizedProps,r[kt]=t,(i=r.nodeValue!==n)&&(e=It,e!==null))switch(e.tag){case 3:qa(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&qa(r.nodeValue,n,(e.mode&1)!==0)}i&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[kt]=t,t.stateNode=r}return Ke(t),null;case 13:if(ve(Oe),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(De&&ft!==null&&t.mode&1&&!(t.flags&128))p_(),Rr(),t.flags|=98560,i=!1;else if(i=Za(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(X(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(X(317));i[kt]=t}else Rr(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Ke(t),i=!1}else Mt!==null&&(es(Mt),Mt=null),i=!0;if(!i)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||Oe.current&1?ke===0&&(ke=3):Qs())),t.updateQueue!==null&&(t.flags|=4),Ke(t),null);case 4:return yr(),Jl(e,t),e===null&&Aa(t.stateNode.containerInfo),Ke(t),null;case 10:return Fs(t.type._context),Ke(t),null;case 17:return ut(t.type)&&Oi(),Ke(t),null;case 19:if(ve(Oe),i=t.memoizedState,i===null)return Ke(t),null;if(r=(t.flags&128)!==0,o=i.rendering,o===null)if(r)jr(i,!1);else{if(ke!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=bi(e),o!==null){for(t.flags|=128,jr(i,!1),r=o.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)i=n,e=r,i.flags&=14680066,o=i.alternate,o===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=o.childLanes,i.lanes=o.lanes,i.child=o.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=o.memoizedProps,i.memoizedState=o.memoizedState,i.updateQueue=o.updateQueue,i.type=o.type,e=o.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return Se(Oe,Oe.current&1|2),t.child}e=e.sibling}i.tail!==null&&Pe()>Dr&&(t.flags|=128,r=!0,jr(i,!1),t.lanes=4194304)}else{if(!r)if(e=bi(o),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),jr(i,!0),i.tail===null&&i.tailMode==="hidden"&&!o.alternate&&!De)return Ke(t),null}else 2*Pe()-i.renderingStartTime>Dr&&n!==1073741824&&(t.flags|=128,r=!0,jr(i,!1),t.lanes=4194304);i.isBackwards?(o.sibling=t.child,t.child=o):(n=i.last,n!==null?n.sibling=o:t.child=o,i.last=o)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=Pe(),t.sibling=null,n=Oe.current,Se(Oe,r?n&1|2:n&1),t):(Ke(t),null);case 22:case 23:return Xs(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?_t&1073741824&&(Ke(t),t.subtreeFlags&6&&(t.flags|=8192)):Ke(t),null;case 24:return null;case 25:return null}throw Error(X(156,t.tag))}function AI(e,t){switch(Cs(t),t.tag){case 1:return ut(t.type)&&Oi(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return yr(),ve(st),ve(Qe),Ys(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return Gs(t),null;case 13:if(ve(Oe),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(X(340));Rr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ve(Oe),null;case 4:return yr(),null;case 10:return Fs(t.type._context),null;case 22:case 23:return Xs(),null;case 24:return null;default:return null}}var ni=!1,Xe=!1,hI=typeof WeakSet=="function"?WeakSet:Set,oe=null;function Er(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){Me(e,t,r)}else n.current=null}function Wl(e,t,n){try{n()}catch(r){Me(e,t,r)}}var pc=!1;function SI(e,t){if(Cl=vi,e=i_(),Ds(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var a=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var o=0,l=-1,s=-1,u=0,d=0,_=e,E=null;t:for(;;){for(var g;_!==n||a!==0&&_.nodeType!==3||(l=o+a),_!==i||r!==0&&_.nodeType!==3||(s=o+r),_.nodeType===3&&(o+=_.nodeValue.length),(g=_.firstChild)!==null;)E=_,_=g;for(;;){if(_===e)break t;if(E===n&&++u===a&&(l=o),E===i&&++d===r&&(s=o),(g=_.nextSibling)!==null)break;_=E,E=_.parentNode}_=g}n=l===-1||s===-1?null:{start:l,end:s}}else n=null}n=n||{start:0,end:0}}else n=null;for(Bl={focusedElem:e,selectionRange:n},vi=!1,oe=t;oe!==null;)if(t=oe,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,oe=e;else for(;oe!==null;){t=oe;try{var A=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(A!==null){var R=A.memoizedProps,D=A.memoizedState,m=t.stateNode,T=m.getSnapshotBeforeUpdate(t.elementType===t.type?R:Ct(t.type,R),D);m.__reactInternalSnapshotBeforeUpdate=T}break;case 3:var p=t.stateNode.containerInfo;p.nodeType===1?p.textContent="":p.nodeType===9&&p.documentElement&&p.removeChild(p.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(X(163))}}catch(y){Me(t,t.return,y)}if(e=t.sibling,e!==null){e.return=t.return,oe=e;break}oe=t.return}return A=pc,pc=!1,A}function oa(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var a=r=r.next;do{if((a.tag&e)===e){var i=a.destroy;a.destroy=void 0,i!==void 0&&Wl(t,n,i)}a=a.next}while(a!==r)}}function lo(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function $l(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function nE(e){var t=e.alternate;t!==null&&(e.alternate=null,nE(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[kt],delete t[Sa],delete t[Fl],delete t[aI],delete t[iI])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function rE(e){return e.tag===5||e.tag===3||e.tag===4}function gc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||rE(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Kl(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Di));else if(r!==4&&(e=e.child,e!==null))for(Kl(e,t,n),e=e.sibling;e!==null;)Kl(e,t,n),e=e.sibling}function Xl(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Xl(e,t,n),e=e.sibling;e!==null;)Xl(e,t,n),e=e.sibling}var ze=null,Bt=!1;function un(e,t,n){for(n=n.child;n!==null;)aE(e,t,n),n=n.sibling}function aE(e,t,n){if(wt&&typeof wt.onCommitFiberUnmount=="function")try{wt.onCommitFiberUnmount(Zi,n)}catch{}switch(n.tag){case 5:Xe||Er(n,t);case 6:var r=ze,a=Bt;ze=null,un(e,t,n),ze=r,Bt=a,ze!==null&&(Bt?(e=ze,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):ze.removeChild(n.stateNode));break;case 18:ze!==null&&(Bt?(e=ze,n=n.stateNode,e.nodeType===8?wo(e.parentNode,n):e.nodeType===1&&wo(e,n),ma(e)):wo(ze,n.stateNode));break;case 4:r=ze,a=Bt,ze=n.stateNode.containerInfo,Bt=!0,un(e,t,n),ze=r,Bt=a;break;case 0:case 11:case 14:case 15:if(!Xe&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){a=r=r.next;do{var i=a,o=i.destroy;i=i.tag,o!==void 0&&(i&2||i&4)&&Wl(n,t,o),a=a.next}while(a!==r)}un(e,t,n);break;case 1:if(!Xe&&(Er(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(l){Me(n,t,l)}un(e,t,n);break;case 21:un(e,t,n);break;case 22:n.mode&1?(Xe=(r=Xe)||n.memoizedState!==null,un(e,t,n),Xe=r):un(e,t,n);break;default:un(e,t,n)}}function Ac(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new hI),t.forEach(function(r){var a=BI.bind(null,e,r);n.has(r)||(n.add(r),r.then(a,a))})}}function Dt(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r];try{var i=e,o=t,l=o;e:for(;l!==null;){switch(l.tag){case 5:ze=l.stateNode,Bt=!1;break e;case 3:ze=l.stateNode.containerInfo,Bt=!0;break e;case 4:ze=l.stateNode.containerInfo,Bt=!0;break e}l=l.return}if(ze===null)throw Error(X(160));aE(i,o,a),ze=null,Bt=!1;var s=a.alternate;s!==null&&(s.return=null),a.return=null}catch(u){Me(a,t,u)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)iE(t,e),t=t.sibling}function iE(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Dt(t,e),Gt(e),r&4){try{oa(3,e,e.return),lo(3,e)}catch(R){Me(e,e.return,R)}try{oa(5,e,e.return)}catch(R){Me(e,e.return,R)}}break;case 1:Dt(t,e),Gt(e),r&512&&n!==null&&Er(n,n.return);break;case 5:if(Dt(t,e),Gt(e),r&512&&n!==null&&Er(n,n.return),e.flags&32){var a=e.stateNode;try{Ea(a,"")}catch(R){Me(e,e.return,R)}}if(r&4&&(a=e.stateNode,a!=null)){var i=e.memoizedProps,o=n!==null?n.memoizedProps:i,l=e.type,s=e.updateQueue;if(e.updateQueue=null,s!==null)try{l==="input"&&i.type==="radio"&&i.name!=null&&yd(a,i),Al(l,o);var u=Al(l,i);for(o=0;o<s.length;o+=2){var d=s[o],_=s[o+1];d==="style"?Bd(a,_):d==="dangerouslySetInnerHTML"?Od(a,_):d==="children"?Ea(a,_):Ts(a,d,_,u)}switch(l){case"input":Tl(a,i);break;case"textarea":Nd(a,i);break;case"select":var E=a._wrapperState.wasMultiple;a._wrapperState.wasMultiple=!!i.multiple;var g=i.value;g!=null?Ir(a,!!i.multiple,g,!1):E!==!!i.multiple&&(i.defaultValue!=null?Ir(a,!!i.multiple,i.defaultValue,!0):Ir(a,!!i.multiple,i.multiple?[]:"",!1))}a[Sa]=i}catch(R){Me(e,e.return,R)}}break;case 6:if(Dt(t,e),Gt(e),r&4){if(e.stateNode===null)throw Error(X(162));a=e.stateNode,i=e.memoizedProps;try{a.nodeValue=i}catch(R){Me(e,e.return,R)}}break;case 3:if(Dt(t,e),Gt(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{ma(t.containerInfo)}catch(R){Me(e,e.return,R)}break;case 4:Dt(t,e),Gt(e);break;case 13:Dt(t,e),Gt(e),a=e.child,a.flags&8192&&(i=a.memoizedState!==null,a.stateNode.isHidden=i,!i||a.alternate!==null&&a.alternate.memoizedState!==null||($s=Pe())),r&4&&Ac(e);break;case 22:if(d=n!==null&&n.memoizedState!==null,e.mode&1?(Xe=(u=Xe)||d,Dt(t,e),Xe=u):Dt(t,e),Gt(e),r&8192){if(u=e.memoizedState!==null,(e.stateNode.isHidden=u)&&!d&&e.mode&1)for(oe=e,d=e.child;d!==null;){for(_=oe=d;oe!==null;){switch(E=oe,g=E.child,E.tag){case 0:case 11:case 14:case 15:oa(4,E,E.return);break;case 1:Er(E,E.return);var A=E.stateNode;if(typeof A.componentWillUnmount=="function"){r=E,n=E.return;try{t=r,A.props=t.memoizedProps,A.state=t.memoizedState,A.componentWillUnmount()}catch(R){Me(r,n,R)}}break;case 5:Er(E,E.return);break;case 22:if(E.memoizedState!==null){Sc(_);continue}}g!==null?(g.return=E,oe=g):Sc(_)}d=d.sibling}e:for(d=null,_=e;;){if(_.tag===5){if(d===null){d=_;try{a=_.stateNode,u?(i=a.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(l=_.stateNode,s=_.memoizedProps.style,o=s!=null&&s.hasOwnProperty("display")?s.display:null,l.style.display=Cd("display",o))}catch(R){Me(e,e.return,R)}}}else if(_.tag===6){if(d===null)try{_.stateNode.nodeValue=u?"":_.memoizedProps}catch(R){Me(e,e.return,R)}}else if((_.tag!==22&&_.tag!==23||_.memoizedState===null||_===e)&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===e)break e;for(;_.sibling===null;){if(_.return===null||_.return===e)break e;d===_&&(d=null),_=_.return}d===_&&(d=null),_.sibling.return=_.return,_=_.sibling}}break;case 19:Dt(t,e),Gt(e),r&4&&Ac(e);break;case 21:break;default:Dt(t,e),Gt(e)}}function Gt(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(rE(n)){var r=n;break e}n=n.return}throw Error(X(160))}switch(r.tag){case 5:var a=r.stateNode;r.flags&32&&(Ea(a,""),r.flags&=-33);var i=gc(e);Xl(e,i,a);break;case 3:case 4:var o=r.stateNode.containerInfo,l=gc(e);Kl(e,l,o);break;default:throw Error(X(161))}}catch(s){Me(e,e.return,s)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function LI(e,t,n){oe=e,oE(e)}function oE(e,t,n){for(var r=(e.mode&1)!==0;oe!==null;){var a=oe,i=a.child;if(a.tag===22&&r){var o=a.memoizedState!==null||ni;if(!o){var l=a.alternate,s=l!==null&&l.memoizedState!==null||Xe;l=ni;var u=Xe;if(ni=o,(Xe=s)&&!u)for(oe=a;oe!==null;)o=oe,s=o.child,o.tag===22&&o.memoizedState!==null?Lc(a):s!==null?(s.return=o,oe=s):Lc(a);for(;i!==null;)oe=i,oE(i),i=i.sibling;oe=a,ni=l,Xe=u}hc(e)}else a.subtreeFlags&8772&&i!==null?(i.return=a,oe=i):hc(e)}}function hc(e){for(;oe!==null;){var t=oe;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:Xe||lo(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!Xe)if(n===null)r.componentDidMount();else{var a=t.elementType===t.type?n.memoizedProps:Ct(t.type,n.memoizedProps);r.componentDidUpdate(a,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=t.updateQueue;i!==null&&ac(t,i,r);break;case 3:var o=t.updateQueue;if(o!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}ac(t,o,n)}break;case 5:var l=t.stateNode;if(n===null&&t.flags&4){n=l;var s=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":s.autoFocus&&n.focus();break;case"img":s.src&&(n.src=s.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var u=t.alternate;if(u!==null){var d=u.memoizedState;if(d!==null){var _=d.dehydrated;_!==null&&ma(_)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(X(163))}Xe||t.flags&512&&$l(t)}catch(E){Me(t,t.return,E)}}if(t===e){oe=null;break}if(n=t.sibling,n!==null){n.return=t.return,oe=n;break}oe=t.return}}function Sc(e){for(;oe!==null;){var t=oe;if(t===e){oe=null;break}var n=t.sibling;if(n!==null){n.return=t.return,oe=n;break}oe=t.return}}function Lc(e){for(;oe!==null;){var t=oe;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{lo(4,t)}catch(s){Me(t,n,s)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var a=t.return;try{r.componentDidMount()}catch(s){Me(t,a,s)}}var i=t.return;try{$l(t)}catch(s){Me(t,i,s)}break;case 5:var o=t.return;try{$l(t)}catch(s){Me(t,o,s)}}}catch(s){Me(t,t.return,s)}if(t===e){oe=null;break}var l=t.sibling;if(l!==null){l.return=t.return,oe=l;break}oe=t.return}}var RI=Math.ceil,Yi=ln.ReactCurrentDispatcher,Js=ln.ReactCurrentOwner,Lt=ln.ReactCurrentBatchConfig,me=0,je=null,Fe=null,Ve=0,_t=0,fr=Cn(0),ke=0,Da=null,$n=0,so=0,Ws=0,la=null,ot=null,$s=0,Dr=1/0,$t=null,ki=!1,Ql=null,Ln=null,ri=!1,mn=null,wi=0,sa=0,ql=null,mi=-1,pi=0;function tt(){return me&6?Pe():mi!==-1?mi:mi=Pe()}function Rn(e){return e.mode&1?me&2&&Ve!==0?Ve&-Ve:lI.transition!==null?(pi===0&&(pi=jd()),pi):(e=he,e!==0||(e=window.event,e=e===void 0?16:Xd(e.type)),e):1}function Ft(e,t,n,r){if(50<sa)throw sa=0,ql=null,Error(X(185));Ma(e,n,r),(!(me&2)||e!==je)&&(e===je&&(!(me&2)&&(so|=n),ke===4&&fn(e,Ve)),ct(e,r),n===1&&me===0&&!(t.mode&1)&&(Dr=Pe()+500,ao&&Bn()))}function ct(e,t){var n=e.callbackNode;lT(e,t);var r=Ri(e,e===je?Ve:0);if(r===0)n!==null&&Mu(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&Mu(n),t===1)e.tag===0?oI(Rc.bind(null,e)):T_(Rc.bind(null,e)),nI(function(){!(me&6)&&Bn()}),n=null;else{switch(zd(r)){case 1:n=As;break;case 4:n=wd;break;case 16:n=Li;break;case 536870912:n=Hd;break;default:n=Li}n=fE(n,lE.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function lE(e,t){if(mi=-1,pi=0,me&6)throw Error(X(327));var n=e.callbackNode;if(hr()&&e.callbackNode!==n)return null;var r=Ri(e,e===je?Ve:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=Hi(e,r);else{t=r;var a=me;me|=2;var i=uE();(je!==e||Ve!==t)&&($t=null,Dr=Pe()+500,jn(e,t));do try{NI();break}catch(l){sE(e,l)}while(1);Ps(),Yi.current=i,me=a,Fe!==null?t=0:(je=null,Ve=0,t=ke)}if(t!==0){if(t===2&&(a=vl(e),a!==0&&(r=a,t=Zl(e,a))),t===1)throw n=Da,jn(e,0),fn(e,r),ct(e,Pe()),n;if(t===6)fn(e,r);else{if(a=e.current.alternate,!(r&30)&&!vI(a)&&(t=Hi(e,r),t===2&&(i=vl(e),i!==0&&(r=i,t=Zl(e,i))),t===1))throw n=Da,jn(e,0),fn(e,r),ct(e,Pe()),n;switch(e.finishedWork=a,e.finishedLanes=r,t){case 0:case 1:throw Error(X(345));case 2:xn(e,ot,$t);break;case 3:if(fn(e,r),(r&130023424)===r&&(t=$s+500-Pe(),10<t)){if(Ri(e,0)!==0)break;if(a=e.suspendedLanes,(a&r)!==r){tt(),e.pingedLanes|=e.suspendedLanes&a;break}e.timeoutHandle=Pl(xn.bind(null,e,ot,$t),t);break}xn(e,ot,$t);break;case 4:if(fn(e,r),(r&4194240)===r)break;for(t=e.eventTimes,a=-1;0<r;){var o=31-Pt(r);i=1<<o,o=t[o],o>a&&(a=o),r&=~i}if(r=a,r=Pe()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*RI(r/1960))-r,10<r){e.timeoutHandle=Pl(xn.bind(null,e,ot,$t),r);break}xn(e,ot,$t);break;case 5:xn(e,ot,$t);break;default:throw Error(X(329))}}}return ct(e,Pe()),e.callbackNode===n?lE.bind(null,e):null}function Zl(e,t){var n=la;return e.current.memoizedState.isDehydrated&&(jn(e,t).flags|=256),e=Hi(e,t),e!==2&&(t=ot,ot=n,t!==null&&es(t)),e}function es(e){ot===null?ot=e:ot.push.apply(ot,e)}function vI(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var a=n[r],i=a.getSnapshot;a=a.value;try{if(!Ut(i(),a))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function fn(e,t){for(t&=~Ws,t&=~so,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Pt(t),r=1<<n;e[n]=-1,t&=~r}}function Rc(e){if(me&6)throw Error(X(327));hr();var t=Ri(e,0);if(!(t&1))return ct(e,Pe()),null;var n=Hi(e,t);if(e.tag!==0&&n===2){var r=vl(e);r!==0&&(t=r,n=Zl(e,r))}if(n===1)throw n=Da,jn(e,0),fn(e,t),ct(e,Pe()),n;if(n===6)throw Error(X(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,xn(e,ot,$t),ct(e,Pe()),null}function Ks(e,t){var n=me;me|=1;try{return e(t)}finally{me=n,me===0&&(Dr=Pe()+500,ao&&Bn())}}function Kn(e){mn!==null&&mn.tag===0&&!(me&6)&&hr();var t=me;me|=1;var n=Lt.transition,r=he;try{if(Lt.transition=null,he=1,e)return e()}finally{he=r,Lt.transition=n,me=t,!(me&6)&&Bn()}}function Xs(){_t=fr.current,ve(fr)}function jn(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,tI(n)),Fe!==null)for(n=Fe.return;n!==null;){var r=n;switch(Cs(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Oi();break;case 3:yr(),ve(st),ve(Qe),Ys();break;case 5:Gs(r);break;case 4:yr();break;case 13:ve(Oe);break;case 19:ve(Oe);break;case 10:Fs(r.type._context);break;case 22:case 23:Xs()}n=n.return}if(je=e,Fe=e=vn(e.current,null),Ve=_t=t,ke=0,Da=null,Ws=so=$n=0,ot=la=null,kn!==null){for(t=0;t<kn.length;t++)if(n=kn[t],r=n.interleaved,r!==null){n.interleaved=null;var a=r.next,i=n.pending;if(i!==null){var o=i.next;i.next=a,r.next=o}n.pending=r}kn=null}return e}function sE(e,t){do{var n=Fe;try{if(Ps(),fi.current=Gi,xi){for(var r=Ce.memoizedState;r!==null;){var a=r.queue;a!==null&&(a.pending=null),r=r.next}xi=!1}if(Wn=0,He=Ye=Ce=null,ia=!1,va=0,Js.current=null,n===null||n.return===null){ke=1,Da=t,Fe=null;break}e:{var i=e,o=n.return,l=n,s=t;if(t=Ve,l.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){var u=s,d=l,_=d.tag;if(!(d.mode&1)&&(_===0||_===11||_===15)){var E=d.alternate;E?(d.updateQueue=E.updateQueue,d.memoizedState=E.memoizedState,d.lanes=E.lanes):(d.updateQueue=null,d.memoizedState=null)}var g=dc(o);if(g!==null){g.flags&=-257,_c(g,o,l,i,t),g.mode&1&&cc(i,u,t),t=g,s=u;var A=t.updateQueue;if(A===null){var R=new Set;R.add(s),t.updateQueue=R}else A.add(s);break e}else{if(!(t&1)){cc(i,u,t),Qs();break e}s=Error(X(426))}}else if(De&&l.mode&1){var D=dc(o);if(D!==null){!(D.flags&65536)&&(D.flags|=256),_c(D,o,l,i,t),Bs(Nr(s,l));break e}}i=s=Nr(s,l),ke!==4&&(ke=2),la===null?la=[i]:la.push(i),i=o;do{switch(i.tag){case 3:i.flags|=65536,t&=-t,i.lanes|=t;var m=V_(i,s,t);rc(i,m);break e;case 1:l=s;var T=i.type,p=i.stateNode;if(!(i.flags&128)&&(typeof T.getDerivedStateFromError=="function"||p!==null&&typeof p.componentDidCatch=="function"&&(Ln===null||!Ln.has(p)))){i.flags|=65536,t&=-t,i.lanes|=t;var y=J_(i,l,t);rc(i,y);break e}}i=i.return}while(i!==null)}dE(n)}catch(N){t=N,Fe===n&&n!==null&&(Fe=n=n.return);continue}break}while(1)}function uE(){var e=Yi.current;return Yi.current=Gi,e===null?Gi:e}function Qs(){(ke===0||ke===3||ke===2)&&(ke=4),je===null||!($n&268435455)&&!(so&268435455)||fn(je,Ve)}function Hi(e,t){var n=me;me|=2;var r=uE();(je!==e||Ve!==t)&&($t=null,jn(e,t));do try{yI();break}catch(a){sE(e,a)}while(1);if(Ps(),me=n,Yi.current=r,Fe!==null)throw Error(X(261));return je=null,Ve=0,ke}function yI(){for(;Fe!==null;)cE(Fe)}function NI(){for(;Fe!==null&&!qf();)cE(Fe)}function cE(e){var t=EE(e.alternate,e,_t);e.memoizedProps=e.pendingProps,t===null?dE(e):Fe=t,Js.current=null}function dE(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=AI(n,t),n!==null){n.flags&=32767,Fe=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{ke=6,Fe=null;return}}else if(n=gI(n,t,_t),n!==null){Fe=n;return}if(t=t.sibling,t!==null){Fe=t;return}Fe=t=e}while(t!==null);ke===0&&(ke=5)}function xn(e,t,n){var r=he,a=Lt.transition;try{Lt.transition=null,he=1,DI(e,t,n,r)}finally{Lt.transition=a,he=r}return null}function DI(e,t,n,r){do hr();while(mn!==null);if(me&6)throw Error(X(327));n=e.finishedWork;var a=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(X(177));e.callbackNode=null,e.callbackPriority=0;var i=n.lanes|n.childLanes;if(sT(e,i),e===je&&(Fe=je=null,Ve=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||ri||(ri=!0,fE(Li,function(){return hr(),null})),i=(n.flags&15990)!==0,n.subtreeFlags&15990||i){i=Lt.transition,Lt.transition=null;var o=he;he=1;var l=me;me|=4,Js.current=null,SI(e,n),iE(n,e),$T(Bl),vi=!!Cl,Bl=Cl=null,e.current=n,LI(n),Zf(),me=l,he=o,Lt.transition=i}else e.current=n;if(ri&&(ri=!1,mn=e,wi=a),i=e.pendingLanes,i===0&&(Ln=null),nT(n.stateNode),ct(e,Pe()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)a=t[n],r(a.value,{componentStack:a.stack,digest:a.digest});if(ki)throw ki=!1,e=Ql,Ql=null,e;return wi&1&&e.tag!==0&&hr(),i=e.pendingLanes,i&1?e===ql?sa++:(sa=0,ql=e):sa=0,Bn(),null}function hr(){if(mn!==null){var e=zd(wi),t=Lt.transition,n=he;try{if(Lt.transition=null,he=16>e?16:e,mn===null)var r=!1;else{if(e=mn,mn=null,wi=0,me&6)throw Error(X(331));var a=me;for(me|=4,oe=e.current;oe!==null;){var i=oe,o=i.child;if(oe.flags&16){var l=i.deletions;if(l!==null){for(var s=0;s<l.length;s++){var u=l[s];for(oe=u;oe!==null;){var d=oe;switch(d.tag){case 0:case 11:case 15:oa(8,d,i)}var _=d.child;if(_!==null)_.return=d,oe=_;else for(;oe!==null;){d=oe;var E=d.sibling,g=d.return;if(nE(d),d===u){oe=null;break}if(E!==null){E.return=g,oe=E;break}oe=g}}}var A=i.alternate;if(A!==null){var R=A.child;if(R!==null){A.child=null;do{var D=R.sibling;R.sibling=null,R=D}while(R!==null)}}oe=i}}if(i.subtreeFlags&2064&&o!==null)o.return=i,oe=o;else e:for(;oe!==null;){if(i=oe,i.flags&2048)switch(i.tag){case 0:case 11:case 15:oa(9,i,i.return)}var m=i.sibling;if(m!==null){m.return=i.return,oe=m;break e}oe=i.return}}var T=e.current;for(oe=T;oe!==null;){o=oe;var p=o.child;if(o.subtreeFlags&2064&&p!==null)p.return=o,oe=p;else e:for(o=T;oe!==null;){if(l=oe,l.flags&2048)try{switch(l.tag){case 0:case 11:case 15:lo(9,l)}}catch(N){Me(l,l.return,N)}if(l===o){oe=null;break e}var y=l.sibling;if(y!==null){y.return=l.return,oe=y;break e}oe=l.return}}if(me=a,Bn(),wt&&typeof wt.onPostCommitFiberRoot=="function")try{wt.onPostCommitFiberRoot(Zi,e)}catch{}r=!0}return r}finally{he=n,Lt.transition=t}}return!1}function vc(e,t,n){t=Nr(n,t),t=V_(e,t,1),e=Sn(e,t,1),t=tt(),e!==null&&(Ma(e,1,t),ct(e,t))}function Me(e,t,n){if(e.tag===3)vc(e,e,n);else for(;t!==null;){if(t.tag===3){vc(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Ln===null||!Ln.has(r))){e=Nr(n,e),e=J_(t,e,1),t=Sn(t,e,1),e=tt(),t!==null&&(Ma(t,1,e),ct(t,e));break}}t=t.return}}function OI(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=tt(),e.pingedLanes|=e.suspendedLanes&n,je===e&&(Ve&n)===n&&(ke===4||ke===3&&(Ve&130023424)===Ve&&500>Pe()-$s?jn(e,0):Ws|=n),ct(e,t)}function _E(e,t){t===0&&(e.mode&1?(t=Wa,Wa<<=1,!(Wa&130023424)&&(Wa=4194304)):t=1);var n=tt();e=rn(e,t),e!==null&&(Ma(e,t,n),ct(e,n))}function CI(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),_E(e,n)}function BI(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(X(314))}r!==null&&r.delete(t),_E(e,n)}var EE;EE=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||st.current)lt=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return lt=!1,pI(e,t,n);lt=!!(e.flags&131072)}else lt=!1,De&&t.flags&1048576&&I_(t,Mi,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Ii(e,t),e=t.pendingProps;var a=Lr(t,Qe.current);Ar(t,n),a=ws(null,t,r,e,a,n);var i=Hs();return t.flags|=1,typeof a=="object"&&a!==null&&typeof a.render=="function"&&a.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,ut(r)?(i=!0,Ci(t)):i=!1,t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,bs(t),a.updater=io,t.stateNode=a,a._reactInternals=t,kl(t,r,e,n),t=jl(null,t,r,!0,i,n)):(t.tag=0,De&&i&&Os(t),Ze(null,t,a,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Ii(e,t),e=t.pendingProps,a=r._init,r=a(r._payload),t.type=r,a=t.tag=PI(r),e=Ct(r,e),a){case 0:t=Hl(null,t,r,e,n);break e;case 1:t=Tc(null,t,r,e,n);break e;case 11:t=Ec(null,t,r,e,n);break e;case 14:t=fc(null,t,r,Ct(r.type,e),n);break e}throw Error(X(306,r,""))}return t;case 0:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:Ct(r,a),Hl(e,t,r,a,n);case 1:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:Ct(r,a),Tc(e,t,r,a,n);case 3:e:{if(X_(t),e===null)throw Error(X(387));r=t.pendingProps,i=t.memoizedState,a=i.element,A_(e,t),Ui(t,r,null,n);var o=t.memoizedState;if(r=o.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){a=Nr(Error(X(423)),t),t=Ic(e,t,r,n,a);break e}else if(r!==a){a=Nr(Error(X(424)),t),t=Ic(e,t,r,n,a);break e}else for(ft=hn(t.stateNode.containerInfo.firstChild),It=t,De=!0,Mt=null,n=R_(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Rr(),r===a){t=an(e,t,n);break e}Ze(e,t,r,n)}t=t.child}return t;case 5:return v_(t),e===null&&xl(t),r=t.type,a=t.pendingProps,i=e!==null?e.memoizedProps:null,o=a.children,Ml(r,a)?o=null:i!==null&&Ml(r,i)&&(t.flags|=32),K_(e,t),Ze(e,t,o,n),t.child;case 6:return e===null&&xl(t),null;case 13:return Q_(e,t,n);case 4:return xs(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=vr(t,null,r,n):Ze(e,t,r,n),t.child;case 11:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:Ct(r,a),Ec(e,t,r,a,n);case 7:return Ze(e,t,t.pendingProps,n),t.child;case 8:return Ze(e,t,t.pendingProps.children,n),t.child;case 12:return Ze(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,a=t.pendingProps,i=t.memoizedProps,o=a.value,Se(Pi,r._currentValue),r._currentValue=o,i!==null)if(Ut(i.value,o)){if(i.children===a.children&&!st.current){t=an(e,t,n);break e}}else for(i=t.child,i!==null&&(i.return=t);i!==null;){var l=i.dependencies;if(l!==null){o=i.child;for(var s=l.firstContext;s!==null;){if(s.context===r){if(i.tag===1){s=en(-1,n&-n),s.tag=2;var u=i.updateQueue;if(u!==null){u=u.shared;var d=u.pending;d===null?s.next=s:(s.next=d.next,d.next=s),u.pending=s}}i.lanes|=n,s=i.alternate,s!==null&&(s.lanes|=n),Gl(i.return,n,t),l.lanes|=n;break}s=s.next}}else if(i.tag===10)o=i.type===t.type?null:i.child;else if(i.tag===18){if(o=i.return,o===null)throw Error(X(341));o.lanes|=n,l=o.alternate,l!==null&&(l.lanes|=n),Gl(o,n,t),o=i.sibling}else o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===t){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}Ze(e,t,a.children,n),t=t.child}return t;case 9:return a=t.type,r=t.pendingProps.children,Ar(t,n),a=Rt(a),r=r(a),t.flags|=1,Ze(e,t,r,n),t.child;case 14:return r=t.type,a=Ct(r,t.pendingProps),a=Ct(r.type,a),fc(e,t,r,a,n);case 15:return W_(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:Ct(r,a),Ii(e,t),t.tag=1,ut(r)?(e=!0,Ci(t)):e=!1,Ar(t,n),S_(t,r,a),kl(t,r,a,n),jl(null,t,r,!0,e,n);case 19:return q_(e,t,n);case 22:return $_(e,t,n)}throw Error(X(156,t.tag))};function fE(e,t){return kd(e,t)}function MI(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function St(e,t,n,r){return new MI(e,t,n,r)}function qs(e){return e=e.prototype,!(!e||!e.isReactComponent)}function PI(e){if(typeof e=="function")return qs(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ms)return 11;if(e===ps)return 14}return 2}function vn(e,t){var n=e.alternate;return n===null?(n=St(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function gi(e,t,n,r,a,i){var o=2;if(r=e,typeof e=="function")qs(e)&&(o=1);else if(typeof e=="string")o=5;else e:switch(e){case ar:return zn(n.children,a,i,t);case Is:o=8,a|=8;break;case cl:return e=St(12,n,t,a|2),e.elementType=cl,e.lanes=i,e;case dl:return e=St(13,n,t,a),e.elementType=dl,e.lanes=i,e;case _l:return e=St(19,n,t,a),e.elementType=_l,e.lanes=i,e;case Ld:return uo(n,a,i,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case hd:o=10;break e;case Sd:o=9;break e;case ms:o=11;break e;case ps:o=14;break e;case dn:o=16,r=null;break e}throw Error(X(130,e==null?e:typeof e,""))}return t=St(o,n,t,a),t.elementType=e,t.type=r,t.lanes=i,t}function zn(e,t,n,r){return e=St(7,e,r,t),e.lanes=n,e}function uo(e,t,n,r){return e=St(22,e,r,t),e.elementType=Ld,e.lanes=n,e.stateNode={isHidden:!1},e}function Ko(e,t,n){return e=St(6,e,null,t),e.lanes=n,e}function Xo(e,t,n){return t=St(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function FI(e,t,n,r,a){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Co(0),this.expirationTimes=Co(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Co(0),this.identifierPrefix=r,this.onRecoverableError=a,this.mutableSourceEagerHydrationData=null}function Zs(e,t,n,r,a,i,o,l,s){return e=new FI(e,t,n,l,s),t===1?(t=1,i===!0&&(t|=8)):t=0,i=St(3,null,null,t),e.current=i,i.stateNode=e,i.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},bs(i),e}function UI(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:rr,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function TE(e){if(!e)return Dn;e=e._reactInternals;e:{if(qn(e)!==e||e.tag!==1)throw Error(X(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(ut(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(X(171))}if(e.tag===1){var n=e.type;if(ut(n))return f_(e,n,t)}return t}function IE(e,t,n,r,a,i,o,l,s){return e=Zs(n,r,!0,e,a,i,o,l,s),e.context=TE(null),n=e.current,r=tt(),a=Rn(n),i=en(r,a),i.callback=t??null,Sn(n,i,a),e.current.lanes=a,Ma(e,a,r),ct(e,r),e}function co(e,t,n,r){var a=t.current,i=tt(),o=Rn(a);return n=TE(n),t.context===null?t.context=n:t.pendingContext=n,t=en(i,o),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=Sn(a,t,o),e!==null&&(Ft(e,a,o,i),Ei(e,a,o)),o}function ji(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function yc(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function eu(e,t){yc(e,t),(e=e.alternate)&&yc(e,t)}function bI(){return null}var mE=typeof reportError=="function"?reportError:function(e){console.error(e)};function tu(e){this._internalRoot=e}_o.prototype.render=tu.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(X(409));co(e,t,null,null)};_o.prototype.unmount=tu.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Kn(function(){co(null,e,null,null)}),t[nn]=null}};function _o(e){this._internalRoot=e}_o.prototype.unstable_scheduleHydration=function(e){if(e){var t=Wd();e={blockedOn:null,target:e,priority:t};for(var n=0;n<En.length&&t!==0&&t<En[n].priority;n++);En.splice(n,0,e),n===0&&Kd(e)}};function nu(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Eo(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Nc(){}function xI(e,t,n,r,a){if(a){if(typeof r=="function"){var i=r;r=function(){var u=ji(o);i.call(u)}}var o=IE(t,r,e,0,null,!1,!1,"",Nc);return e._reactRootContainer=o,e[nn]=o.current,Aa(e.nodeType===8?e.parentNode:e),Kn(),o}for(;a=e.lastChild;)e.removeChild(a);if(typeof r=="function"){var l=r;r=function(){var u=ji(s);l.call(u)}}var s=Zs(e,0,!1,null,null,!1,!1,"",Nc);return e._reactRootContainer=s,e[nn]=s.current,Aa(e.nodeType===8?e.parentNode:e),Kn(function(){co(t,s,n,r)}),s}function fo(e,t,n,r,a){var i=n._reactRootContainer;if(i){var o=i;if(typeof a=="function"){var l=a;a=function(){var s=ji(o);l.call(s)}}co(t,o,e,a)}else o=xI(n,t,e,a,r);return ji(o)}Vd=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Kr(t.pendingLanes);n!==0&&(hs(t,n|1),ct(t,Pe()),!(me&6)&&(Dr=Pe()+500,Bn()))}break;case 13:Kn(function(){var r=rn(e,1);if(r!==null){var a=tt();Ft(r,e,1,a)}}),eu(e,1)}};Ss=function(e){if(e.tag===13){var t=rn(e,134217728);if(t!==null){var n=tt();Ft(t,e,134217728,n)}eu(e,134217728)}};Jd=function(e){if(e.tag===13){var t=Rn(e),n=rn(e,t);if(n!==null){var r=tt();Ft(n,e,t,r)}eu(e,t)}};Wd=function(){return he};$d=function(e,t){var n=he;try{return he=e,t()}finally{he=n}};Sl=function(e,t,n){switch(t){case"input":if(Tl(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=ro(r);if(!a)throw Error(X(90));vd(r),Tl(r,a)}}}break;case"textarea":Nd(e,n);break;case"select":t=n.value,t!=null&&Ir(e,!!n.multiple,t,!1)}};Fd=Ks;Ud=Kn;var GI={usingClientEntryPoint:!1,Events:[Fa,sr,ro,Md,Pd,Ks]},zr={findFiberByHostInstance:Yn,bundleType:0,version:"18.2.0",rendererPackageName:"react-dom"},YI={bundleType:zr.bundleType,version:zr.version,rendererPackageName:zr.rendererPackageName,rendererConfig:zr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ln.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Gd(e),e===null?null:e.stateNode},findFiberByHostInstance:zr.findFiberByHostInstance||bI,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.2.0-next-9e3b772b8-20220608"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ai=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ai.isDisabled&&ai.supportsFiber)try{Zi=ai.inject(YI),wt=ai}catch{}}pt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=GI;pt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!nu(t))throw Error(X(200));return UI(e,t,null,n)};pt.createRoot=function(e,t){if(!nu(e))throw Error(X(299));var n=!1,r="",a=mE;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),t=Zs(e,1,!1,null,null,n,!1,r,a),e[nn]=t.current,Aa(e.nodeType===8?e.parentNode:e),new tu(t)};pt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(X(188)):(e=Object.keys(e).join(","),Error(X(268,e)));return e=Gd(t),e=e===null?null:e.stateNode,e};pt.flushSync=function(e){return Kn(e)};pt.hydrate=function(e,t,n){if(!Eo(t))throw Error(X(200));return fo(null,e,t,!0,n)};pt.hydrateRoot=function(e,t,n){if(!nu(e))throw Error(X(405));var r=n!=null&&n.hydratedSources||null,a=!1,i="",o=mE;if(n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),t=IE(t,null,e,1,n??null,a,!1,i,o),e[nn]=t.current,Aa(e),r)for(e=0;e<r.length;e++)n=r[e],a=n._getVersion,a=a(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,a]:t.mutableSourceEagerHydrationData.push(n,a);return new _o(t)};pt.render=function(e,t,n){if(!Eo(t))throw Error(X(200));return fo(null,e,t,!1,n)};pt.unmountComponentAtNode=function(e){if(!Eo(e))throw Error(X(40));return e._reactRootContainer?(Kn(function(){fo(null,null,e,!1,function(){e._reactRootContainer=null,e[nn]=null})}),!0):!1};pt.unstable_batchedUpdates=Ks;pt.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Eo(n))throw Error(X(200));if(e==null||e._reactInternals===void 0)throw Error(X(38));return fo(e,t,n,!1,r)};pt.version="18.2.0-next-9e3b772b8-20220608";function pE(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(pE)}catch(e){console.error(e)}}pE(),Id.exports=pt;var To=Id.exports,Dc=To;sl.createRoot=Dc.createRoot,sl.hydrateRoot=Dc.hydrateRoot;const ru={commentDebug:{label:"Comment-out debug lines",defaultValue:!0},deleteComments:{label:"Delete comments",defaultValue:!1},includeEmmy:{label:"Include Emmy annotations",defaultValue:!0},useAlias:{label:"Use @type one-liner instead of @param/@return",defaultValue:!1},shouldDeleteLineBreaks:{label:"Delete extra linebreaks",defaultValue:!1,change:"deleteLineBreaks()"},avoidRepeatUntil:{label:"Use while loops instead of repeat...until",defaultValue:!1},deleteNatives:{label:"Comment-out native declarations",defaultValue:!0},exportPublicApis:{label:"Export public APIs",description:"Keeps public functions and methods available under their scope-prefixed _G names while preserving their local names for code inside the library.",defaultValue:!0},preserveAssignmentAlignment:{label:"Preserve assignment alignment",description:"Keeps the original spacing before assignment operators in globals, locals, and struct fields so aligned values remain aligned in Lua.",defaultValue:!0},includeWatermark:{label:"Include conversion watermark",description:"Adds a final comment identifying generated Lua as converted by vJass2Lua.",defaultValue:!0}},gE=Object.keys(ru),kI=Object.fromEntries(gE.map(e=>[e,ru[e].defaultValue])),zi=e=>{var n,r,a;let t=((n=e[0])==null?void 0:n.text)==="."?1:0;if(((r=e[t++])==null?void 0:r.kind)!=="word")return!1;for(;t<e.length;){const i=e[t++].text;if(i==="(")return!0;if(i==="."||i===":"){if(((a=e[t++])==null?void 0:a.kind)!=="word")return!1}else if(i==="["){let o=1;for(;t<e.length&&o;){const l=e[t++].text;l==="["&&o++,l==="]"&&o--}if(o)return!1}else return!1}return!1},wI={"'":"'","\\":"\\",n:`
`,r:"\r",t:"	"},AE=e=>{if(e.kind!=="string"||!e.text.startsWith("'")||!e.text.endsWith("'"))return;let t="";for(let n=1;n<e.text.length-1;n++){const r=e.text[n];if(r==="\\"&&++n===e.text.length-1)return;const a=r==="\\"?wI[e.text[n]]:r;if(a===void 0||a.charCodeAt(0)>127)return;t+=a}return t},le=(e,t="jass")=>{var a;const n=[];let r=0;for(;r<e.length;){const i=r,o=e[r];if(/\s/.test(o)){r++;continue}if(t==="lua"&&e.startsWith("--[",r)){const l=(a=e.slice(r).match(/^--\[(=*)\[/u))==null?void 0:a[0];if(l){const s=`]${"=".repeat(l.length-4)}]`,u=e.indexOf(s,r+l.length);r=u<0?e.length:u+s.length,n.push({kind:"comment",text:e.slice(i,r),start:i,end:r});continue}}if(t==="lua"&&e.startsWith("--[[",r)){const l=e.indexOf("]]",r+4);r=l<0?e.length:l+2,n.push({kind:"comment",text:e.slice(i,r),start:i,end:r});continue}if(e.startsWith(t==="lua"?"--":"//",r)||t==="jass"&&e.startsWith("--!",r)){for(r+=2;r<e.length&&e[r]!==`
`;)r++;n.push({kind:"comment",text:e.slice(i,r),start:i,end:r});continue}if(t==="jass"&&e.startsWith("/*",r)){for(r+=2;r<e.length&&!e.startsWith("*/",r);)r++;r=Math.min(e.length,r+2),n.push({kind:"comment",text:e.slice(i,r),start:i,end:r});continue}if(o==='"'||o==="'"){const l=o;for(r++;r<e.length;)if(e[r]==="\\")r+=2;else if(e[r++]===l)break;n.push({kind:"string",text:e.slice(i,r),start:i,end:r});continue}if(/[A-Za-z_$]/.test(o)){for(r++;r<e.length&&/[A-Za-z0-9_$]/.test(e[r]);)r++;n.push({kind:"word",text:e.slice(i,r),start:i,end:r});continue}if("+-*/=<>!&|".includes(o)){r++,r<e.length&&"=<>|&".includes(e[r])&&r++,n.push({kind:"operator",text:e.slice(i,r),start:i,end:r});continue}r++,n.push({kind:"other",text:o,start:i,end:r})}return n},au=e=>le(e).filter(t=>t.kind==="comment"&&t.text.startsWith("/*")).reduceRight((t,n)=>{var O,C,U,x,ne;const r=e.lastIndexOf(`
`,n.start-1)+1,a=e.indexOf(`
`,n.end),i=a<0?e.length:a,o=e.slice(r,n.start),l=e.slice(n.end,i),s=o.trim(),u=l.trim(),d=s&&u&&/^\s*(?:(?:private|public)\s+)?(?:library|scope)\s+\w+\s*$/iu.test(o)&&/^(?:requires|needs|uses)\b/iu.test(u);if(s&&u&&!d)return t.slice(0,n.start)+" "+t.slice(n.end);const _=n.text.slice(2,n.text.endsWith("*/")?-2:void 0),E=_.split(/\r\n|\n|\r/u),g=_.length>0&&E[0]==="";g&&E.shift();const A=E.length>0&&((O=E.at(-1))==null?void 0:O.trim())===""&&/(?:\r?\n)[ \t]*$/u.test(_),R=A?E.pop()??"":"",D=((C=o.match(/^[ \t]*/u))==null?void 0:C[0])??"",m=((U=o.match(/[ \t]*$/u))==null?void 0:U[0])||" ",T=((x=l.match(/^[ \t]*/u))==null?void 0:x[0])??"",p=z=>encodeURIComponent(JSON.stringify(z)),y=HI(_);s&&!g&&(((ne=E[0].match(/^[ \t]*/u))==null?void 0:ne[0].length)??0)>=2&&(E[0]=E[0].replace(/^[ \t]{2}/u,""));const N=[s&&!d?`//__VJASS2LUA_BLOCK_OPEN_INLINE__${p({gap:m,equals:y,bodyStartsNewLine:g})}`:`//__VJASS2LUA_BLOCK_OPEN_STANDALONE__${p({indent:D,equals:y,bodyStartsNewLine:g})}`,...E.map(z=>`//__VJASS2LUA_BLOCK_LINE__${encodeURIComponent(z)}`),`//__VJASS2LUA_BLOCK_CLOSE__${p({separate:A,indent:R})}`,...u&&!d?[`//__VJASS2LUA_BLOCK_SUFFIX__${p({gap:T})}`]:[]].join(`
`);if(d){const z="//__VJASS2LUA_LIBRARY_REQUIREMENTS_GAP__",G=i<0?e.length:i;return t.slice(0,n.start)+l+`
`+N+`
`+z+t.slice(G)}const v=(s?`
`:"")+N+(u?`
`:"");return t.slice(0,n.start)+v+t.slice(n.end)},e),HI=e=>{let t="";for(;e.includes(`]${t}]`);)t+="=";return t},Oc=e=>{var i;const t=e.split(`
`),n=[];let r=!1,a="]]";for(let o=0;o<t.length;o+=1){const l=t[o],s=l.trimStart(),u=l.slice(0,l.length-s.length),d="--__VJASS2LUA_BLOCK_OPEN_INLINE__",_="--__VJASS2LUA_BLOCK_OPEN_STANDALONE__";if(s.startsWith(d)){const R=JSON.parse(decodeURIComponent(s.slice(d.length)));a=`]${R.equals}]`;const D=n.pop()??u,m=D.match(/^(.*?)(\s+---@type\s+.+)$/u);m?(n.push(u+m[2].trimStart()),n.push(m[1]+R.gap+`--[${R.equals}[`)):n.push(D+R.gap+`--[${R.equals}[`),r=!R.bodyStartsNewLine;continue}if(s.startsWith(_)){const R=JSON.parse(decodeURIComponent(s.slice(_.length)));a=`]${R.equals}]`,n.push(R.indent+`--[${R.equals}[`),r=!1;continue}const E="--__VJASS2LUA_BLOCK_LINE__";if(s.startsWith(E)){const R=decodeURIComponent(s.slice(E.length));r&&n.length?n[n.length-1]+=R:n.push(R),r=!1;continue}const g="--__VJASS2LUA_BLOCK_CLOSE__";if(s.startsWith(g)){const R=JSON.parse(decodeURIComponent(s.slice(g.length)));R.separate?n.push(R.indent+a):n.length?n[n.length-1]+=a:n.push(`--[[]${a}`);continue}const A="--__VJASS2LUA_BLOCK_SUFFIX__";if(s.startsWith(A)){const R=JSON.parse(decodeURIComponent(s.slice(A.length))),D=((i=t[++o])==null?void 0:i.trimStart())??"";n.length&&D&&(n[n.length-1]+=R.gap+D);continue}n.push(l)}return n.join(`
`)},hE={globals:["endglobals"],function:["endfunction"],method:["endmethod","endfunction"],library:["endlibrary"],scope:["endscope"],struct:["endstruct"],module:["endmodule"],interface:["endinterface"],textmacro:["endtextmacro"],zinc:["endzinc"],novjass:["endnovjass"]},jI=new Set(["globals","function","method","library","scope","struct","module","interface","textmacro","zinc","novjass"]),Qr=(e,t)=>{const n=e.lastIndexOf(`
`,t-1);return n<0?0:n+1},ts=(e,t)=>{const n=e.indexOf(`
`,t);return n<0?e.length:n},Vi=(e,t)=>e.slice(0,t).split(`
`).length,zI=(e,t)=>{const n=Qr(e,t.start),r=ts(e,t.start);return le(e.slice(n,r)).filter(a=>a.kind!=="comment")},VI=e=>{if(e.kind!=="comment")return;const t=e.text.trim();if(!t.startsWith("//!")&&!t.startsWith("--!"))return;const n=t.slice(3).trim().split(" ").filter(Boolean);return{command:n[0]??"",words:n}},JI=(e,t)=>{if(t==="textmacro")return"textmacro";if(t==="zinc")return"zinc";if(t==="novjass")return"novjass";const n=e.map(o=>o.text);if(n[0]==="globals")return"globals";const r=n.indexOf("function"),a=n.slice(0,Math.max(r,0));if(r>=0&&(r===0||a.every(o=>["private","public","stub","constant"].includes(o))))return n[r+1]==="interface"?"interface":"function";if(n.includes("method"))return"method";if(n[0]==="library"||n[1]==="library")return"library";if(n[0]==="scope"||n[1]==="scope")return"scope";if(n[0]==="struct"||n[1]==="struct")return"struct";if(n[0]==="module"||n[1]==="module")return"module";if(n[0]==="interface"||n[1]==="interface")return"interface"},WI=e=>{for(const[t,n]of Object.entries(hE))if(n!=null&&n.includes(e))return t},Cc=(e,t,n,r)=>({kind:e,header:t.slice(n,r).trimEnd(),body:"",children:[],location:{start:n,end:r,line:Vi(t,n)},bodyLocation:{start:r,end:r,line:Vi(t,r)}}),Ji=e=>{var l,s;const t={kind:"program",source:e,children:[],diagnostics:[]},n=[],r=le(e),a=u=>{var _;const d=(_=n.at(-1))==null?void 0:_.node;d?d.children.push(u):t.children.push(u)};for(const u of r){if(!(u.start===Qr(e,u.start)||e.slice(Qr(e,u.start),u.start).trim()===""))continue;const _=VI(u);if(((l=n.at(-1))==null?void 0:l.node.kind)==="novjass"&&(_==null?void 0:_.command)!=="endnovjass")continue;if(_){_.command==="endzinc"||_.command==="endnovjass"||_.command==="endtextmacro"?o(_.command.slice(3),u):jI.has(_.command)&&i(_.command,u.start,u.end);continue}if(u.kind!=="word")continue;const E=u.text,g=WI(E);if(g){o(g,u);continue}const A=zI(e,u),R=JI(A);if(R){if(R==="method"&&((s=n.at(-1))==null?void 0:s.node.kind)==="interface")continue;R==="interface"&&A.some(m=>m.text==="function")&&A.some(m=>m.text==="interface")?a(Cc(R,e,Qr(e,u.start),ts(e,u.start))):i(R,Qr(e,u.start),ts(e,u.start))}}for(const u of n)t.diagnostics.push(`Unclosed ${u.node.kind} at line ${u.node.location.line}`),u.node.body=e.slice(u.node.bodyLocation.start),u.node.location.end=e.length,u.node.bodyLocation.end=e.length;return t;function i(u,d,_){const E=Cc(u,e,d,_);E.bodyLocation.start=Math.min(e.length,_+(e[_]===`
`?1:0)),a(E),n.push({node:E,closeWords:hE[u]??[]})}function o(u,d){const _=n.at(-1);if(!_){t.diagnostics.push(`Unexpected ${d.text} at line ${Vi(e,d.start)}`);return}if(!_.closeWords.includes(d.text)&&u!==_.node.kind){t.diagnostics.push(`Expected ${_.closeWords.join(" or ")} but found ${d.text} at line ${Vi(e,d.start)}`);return}n.pop();const E=d.end;_.node.body=e.slice(_.node.bodyLocation.start,d.start),_.node.location.end=E,_.node.bodyLocation.end=d.start}},$I={bool:"boolean",int:"integer",real:"real",void:"nothing"},Gn=e=>$I[e]??e,SE=e=>{let t=0;const n=le(e).filter(i=>(i.text==="("&&t++,i.text===")"&&t--,i.kind==="other"&&["{","}",";"].includes(i.text)&&(i.text!==";"||t===0)));if(!n.length)return[e];const r=[];let a=0;for(const i of n)e.slice(a,i.start).trim()&&r.push(e.slice(a,i.start)),r.push(i.text),a=i.end;return e.slice(a).trim()&&r.push(e.slice(a)),r},KI=e=>e.split(",").map(t=>t.trim()).filter(Boolean).map(t=>{const n=le(t).filter(i=>i.kind==="word").map(i=>i.text),r=Gn(n[0]??"handle"),a=n[1]??"value";return`${r} ${a}`}),XI=(e,t)=>{const n=e.indexOf("("),r=e.lastIndexOf(")");if(n<0||r<n)return;const a=e.slice(0,n).trim(),i=le(a).filter(_=>_.kind==="word").map(_=>_.text),o=i.at(-1);if(!o)return;const l=e.indexOf("->",r),s=l>=0?Gn(e.slice(l+2).trim()):"nothing",u=KI(e.slice(n+1,r)),d=i.filter(_=>["public","private","static"].includes(_));return`${d.length?d.join(" ")+" ":""}${t} ${o} takes ${u.length?u.join(", "):"nothing"} returns ${s}`},QI=e=>{const t=le(e).filter(n=>n.kind!=="comment");return t.some((n,r)=>{var a;return n.kind==="word"&&n.text==="function"&&((a=t[r+1])==null?void 0:a.text)==="("})},Ot=e=>{var r,a,i,o,l,s;const t=le(e),n=[];for(let u=0;u<t.length;u++){const d=t[u];if(d.kind==="operator"&&["&&","||"].includes(d.text)&&n.push([((r=t[u-1])==null?void 0:r.end)??d.start,((a=t[u+1])==null?void 0:a.start)??d.end,d.text==="&&"?" and ":" or "]),d.kind==="operator"&&d.text==="!"&&n.push([d.start,d.end,"not "]),d.text===":"&&((i=t[u-1])==null?void 0:i.kind)==="word"&&((o=t[u+1])==null?void 0:o.kind)==="word"){const _=t[u-1],E=t[u+1];n.push([_.start,E.end,`${E.text}[${_.text}]`]),u++}if(d.kind==="operator"&&["+=","-=","*=","/="].includes(d.text)&&((l=t[0])==null?void 0:l.kind)==="word"){const _=Ot(e.slice(0,d.start)).trim();n.push([t[u-1].end,((s=t[u+1])==null?void 0:s.start)??d.end,` = ${_} ${d.text[0]} `])}}return n.reduceRight((u,[d,_,E])=>u.slice(0,d)+E+u.slice(_),e)},ii=(e,t)=>{var n,r,a;return((n=e[t])==null?void 0:n.kind)==="word"&&((r=e[t+1])==null?void 0:r.text)==="["&&((a=e[t+2])==null?void 0:a.text)==="]"},Bc=new Set(["int","bool","real","integer","boolean"]),Qo=(e,t)=>{const n=le(e.slice(t));let r=0;for(const a of n)if(a.text==="("&&r++,a.text===")"&&(r--,r===0))return t+a.start;return-1},Un=e=>{var a;const t=Ot(e).trim(),n=le(t).filter(i=>i.kind!=="comment"),r=((a=n[0])==null?void 0:a.text)??"";return n.some(i=>i.kind==="operator"&&i.text==="=")&&!["local","set","return","call","if","while","for","constant","integer","boolean","real","int","bool"].includes(r)?`set ${t}`:r!=="return"&&zi(n)?`call ${t}`:t},qo=e=>{const t=[];let n=0,r=0;for(const a of le(e))(a.text==="("||a.text==="[")&&r++,(a.text===")"||a.text==="]")&&r--,a.text===","&&r===0&&(t.push(e.slice(n,a.start).trim()),n=a.end);return t.push(e.slice(n).trim()),t.filter(Boolean)},qI=e=>{var r,a,i,o,l,s;let t=!1;const n=[];for(const u of le(e)){if(u.kind!=="comment")continue;const d=u.text.trim();if(d==="//! zinc"||d==="--! zinc"){t=!0;continue}if(d==="//! endzinc"||d==="--! endzinc"){t=!1;continue}if(!t||!u.text.startsWith("/*"))continue;const _=e.indexOf(`
`,u.end),E=_<0?e.length:_,g=e.lastIndexOf(`
`,u.start-1)+1,A=e.slice(g,u.start),R=e.slice(u.end,E),D=le(R).find(k=>k.kind==="comment"),m=D?R.slice(0,D.start):R,T=u.text.slice(2,u.text.endsWith("*/")?-2:void 0).split(/\r\n|\n|\r/u);T[0]===""&&T.shift();const p=T.length>0&&((r=T.at(-1))==null?void 0:r.trim())==="",y=p?T.pop()??"":"",N=((a=R.match(/^\s*/u))==null?void 0:a[0])??"",v=[...T];A.trim()&&(((i=v[0].match(/^[ \t]*/u))==null?void 0:i[0].length)??0)>=2&&(v[0]=v[0].replace(/^[ \t]{2}/u,""));const O=((o=A.match(/[ \t]*$/u))==null?void 0:o[0])??"",C=((l=A.match(/^[ \t]*/u))==null?void 0:l[0])??"",U=le(A).filter(k=>k.kind==="other"&&k.text===";"),x=((s=A.match(/[ \t]*;[ \t]*$/u))==null?void 0:s[0])??"",ne=encodeURIComponent(JSON.stringify({whitespace:O,indent:C,preserveSemicolon:U.length>1,semicolonWhitespace:x})),G=SE(m).filter(k=>k.trim()&&k.trim()!==";"),B=le(m).filter(k=>k.kind==="other"&&k.text===";").slice(0,Math.max(0,G.length-1)).map(k=>{var f,S;const M=((f=m.slice(0,k.start).match(/[ \t]*$/u))==null?void 0:f[0])??"",I=((S=m.slice(k.end).match(/^[ \t]*/u))==null?void 0:S[0])??"";return`${M};${I}`}),w=[A.trim()?`//__VJASS2LUA_ZINC_BLOCK_OPEN_INLINE__${ne}`:`//__VJASS2LUA_ZINC_BLOCK_OPEN_STANDALONE__${encodeURIComponent(JSON.stringify({indent:C}))}`,...v.map(k=>`//__VJASS2LUA_ZINC_BLOCK_LINE__${encodeURIComponent(k)}`),`//__VJASS2LUA_ZINC_BLOCK_CLOSE__${encodeURIComponent(JSON.stringify({separateClose:p,closeIndent:y}))}`,...m.trim()?[`//__VJASS2LUA_ZINC_BLOCK_SUFFIX__${encodeURIComponent(JSON.stringify({whitespace:N,statementCount:G.length,separators:B}))}`]:[]].join(`
`);n.push({start:u.start,end:u.end,text:(A.trim()?`
`:"")+w+(m.trim()?`
`:"")})}return n.reduceRight((u,d)=>u.slice(0,d.start)+d.text+u.slice(d.end),e)},Mc=e=>{const t=e.split(`
`),n=[];let r=!1;for(let a=0;a<t.length;a+=1){const i=t[a],o=i.trimStart(),l=i.slice(0,i.length-o.length);if(o.startsWith("--__VJASS2LUA_ZINC_BLOCK_OPEN_INLINE__")){const s=o.slice(38),u=s?JSON.parse(decodeURIComponent(s)):{whitespace:" ",indent:"",preserveSemicolon:!1,semicolonWhitespace:""},d=n.pop(),_=u.whitespace||" ",E=u.preserveSemicolon?u.semicolonWhitespace.replace(/;[ \t]*$/u,"")+";":"";if(d!==void 0){const g=d.match(/^(.*?)(\s+---@type\s+.+)$/u);g?(n.push(l+g[2].trimStart()),n.push(g[1]+E+_+"--[[")):n.push(d+E+_+"--[[")}else n.push(l+E+_+"--[[");r=!0;continue}if(o.startsWith("--__VJASS2LUA_ZINC_BLOCK_OPEN_STANDALONE__")){const s=o.slice(42),u=s?JSON.parse(decodeURIComponent(s)):{indent:""};n.push(u.indent+"--[["),r=!1;continue}if(o.startsWith("--__VJASS2LUA_ZINC_BLOCK_LINE__")){const s=decodeURIComponent(o.slice(31));r&&n.length?n[n.length-1]+=s:n.push(s),r=!1;continue}if(o.startsWith("--__VJASS2LUA_ZINC_BLOCK_CLOSE__")){const s=o.slice(32),u=s?JSON.parse(decodeURIComponent(s)):{separateClose:!1,closeIndent:""};u.separateClose?n.push(u.closeIndent+"]]"):n.length?n[n.length-1]+="]]":n.push(l+"--[[]]");continue}if(o.startsWith("--__VJASS2LUA_ZINC_BLOCK_SUFFIX__")){const s=JSON.parse(decodeURIComponent(o.slice(33))),u=t.slice(a+1,a+1+s.statementCount).map(d=>d.trim());if(a+=u.length,n.length&&u.length){const d=u.slice(1).reduce((_,E,g)=>_+(s.separators[g]??"; ")+E,u[0]);n[n.length-1]+=s.whitespace+d}continue}n.push(i)}return n.join(`
`)},iu=e=>{var R,D,m,T,p,y,N,v,O,C,U,x,ne,z;const t=qI(e).split(/\r?\n/u),n=[];for(let G=0;G<t.length;G+=1){let b=t[G];const B=b.trim(),w=le(B);let k=((R=w[0])==null?void 0:R.text)==="if"||((D=w[0])==null?void 0:D.text)==="elseif",M=0,I=-1;for(const f of w)f.text==="("&&M++,f.text===")"&&(M--,M===0&&(I=f.end));if(k=k&&I>=0&&!B.slice(I).trim(),k){const f=t[G+1];f&&f.trim()&&!f.trim().startsWith("{")&&(b=`${b} ${f.trim()}`,G+=1)}(m=n.at(-1))!=null&&m.trim().endsWith("&&")||(T=n.at(-1))!=null&&T.trim().endsWith("||")?n[n.length-1]+=` ${b.trim()}`:n.push(b)}const r=[],a=[],i=new Map,o=new Map,l=[];let s=!1,u=!1,d=0,_=!1,E=!1,g;const A=(G,b=d)=>r.push(`${" ".repeat(4*Math.max(b,0))}${G}`);for(let G=0;G<n.length;G++){const b=n[G];let B=b;const w=B.trim();if(w==="//! zinc"||w==="--! zinc"){s=!0,u=!0;continue}if(s&&(w==="//! endzinc"||w==="--! endzinc")){for(;a.length;){const M=a.pop();d--,A(M==="function"?"endfunction":M==="method"?"endmethod":M==="anonymous"?"end":M==="library"?"endlibrary":M==="scope"?"endscope":M==="struct"?"endstruct":M==="module"?"endmodule":M==="while"?"endloop":"endif",d)}s=!1;continue}if(!s){r.push(b);continue}if(!w){r.push("");continue}if(/^(?:(?:private|public)\s+)?constant\s+[\w$]+$/u.test(w)){g=w;continue}g&&!w.startsWith("//")&&(B=`${g} ${w}`,w.endsWith(";")&&(g=void 0));const k=SE(B);for(let M=0;M<k.length;M+=1){const f=k[M].trim();if(!f||f===";")continue;if(_&&!/^else\b/u.test(f)&&(A("endif",d),_=!1),f==="}"){const Z=o.get(a.length);Z&&(A(Z),o.delete(a.length));const ie=a.pop();if(d--,!ie){l.push(`Unexpected Zinc closing brace at line ${G+1}`);continue}const re=((p=k[M+1])==null?void 0:p.trim())??"";if(ie==="anonymous"){const Ee=re.startsWith(")")?re.endsWith(";")?re.slice(0,-1):re:"";A(`end${Ee}`,d),Ee&&M++}else ie==="if"&&/^else\b/u.test(re)?_=!0:(A(ie==="function"?"endfunction":ie==="method"?"endmethod":ie==="library"?"endlibrary":ie==="scope"?"endscope":ie==="struct"?"endstruct":ie==="module"?"endmodule":ie==="while"?"endloop":"endif",d),ie==="while"&&E&&a.at(-1)==="inline-if"&&(a.pop(),d--,A("endif",d),E=!1));continue}if(f==="{"){(((y=r.at(-1))==null?void 0:y.trim())??"")==="else"&&a.push("if");continue}if(f==="else"){A("else"),d++,_=!1;continue}const S=f.endsWith("{")?f.slice(0,-1).trim():f;if(QI(S)&&((N=k[M+1])==null?void 0:N.trim())==="{"){A(Un(S)),a.push("anonymous"),d++,M++;continue}const F=le(S).filter(Z=>Z.kind==="word").map(Z=>Z.text),Y=F.includes("function")?"function":F.includes("method")?"method":void 0;if(Y){const Z=XI(S,Y);if(!Z){l.push(`Unsupported Zinc function header at line ${G+1}`),A(S);continue}const ie=Y==="function"&&a.at(-1)==="library"&&/^(?:private )?function onInit takes nothing returns nothing$/u.test(Z);if(ie){const re=i.get(d-1);if(re!==void 0){const Ee=le(r[re]),pe=Ee[Ee.findIndex(se=>se.text==="library")+1];r[re]=r[re].slice(0,pe.end)+" initializer onInit"+r[re].slice(pe.end)}}A(ie?"private function onInit takes nothing returns nothing":Z),a.push(Y),d++;continue}const j=k.some(Z=>Z.trim()==="{"),$=F.find(Z=>["library","scope","struct","module"].includes(Z));if($&&($!=="module"||j)){const Z=$;Z==="library"&&i.set(d,r.length);const ie=le(S),re=ie.findIndex(se=>se.text===Z)+1;let Ee=ii(ie,re)?S.slice(0,ie[re].end)+S.slice(ie[re+2].end):S;const pe=ie.find((se,Ie)=>Ie<re&&se.text==="constant");pe&&(Ee=Ee.slice(0,pe.start)+Ee.slice(pe.end).trimStart()),A(Ee),a.push(Z),d++;continue}if(F[0]==="module"&&!j){A(`implement ${F[1]??"Anonymous"}`);continue}if(F[0]==="else"&&!/^else\s+while\b/u.test(S)){A("else");const Z=S.slice(4).trim();Z&&A(Un(Z),d+1),A("endif"),_=!1;continue}if(F[0]==="for"){const Z=S.indexOf("("),ie=Qo(S,Z),re=Z>=0&&ie>Z?S.slice(Z+1,ie).split(";").map(Ie=>Ie.trim()):[],Ee=ie>0?S.slice(ie+1).trim():"";if(re.length!==3){l.push(`Unsupported Zinc for loop at line ${G+1}`),A(Ot(S));continue}const pe=le(re[0]),se=pe[0];A(se&&Bc.has(se.text)&&((v=pe[1])==null?void 0:v.kind)==="word"?`local ${Gn(se.text)} ${Ot(re[0].slice(se.end)).trim()}`:Un(re[0])),A("loop"),A(`exitwhen not (${Ot(re[1])})`,d+1),d++,a.push("while"),Ee?(A(Un(Ee),d),A(Un(re[2]),d),d--,a.pop(),A("endloop",d)):o.set(a.length,Un(re[2]));continue}const q=(Z,ie)=>{const re=ie.indexOf("while",Z.length),Ee=ie.indexOf("(",re),pe=Qo(ie,Ee);if(re<0||Ee<0||pe<0)return!1;const se=Ot(ie.slice(Ee+1,pe));return A(Z==="else"?"else":`if ${Ot(ie.slice(Z.length,ie.indexOf("while",Z.length))).trim()} then`,Z==="else"?Math.max(d-1,0):d),Z!=="else"&&(a.push("inline-if"),d++),A("loop"),A(`exitwhen not (${se})`,d+1),a.push("while"),d++,Z==="else"&&(E=!0),!0};if(F[0]==="if"||F[0]==="while"||F[0]==="static"&&F[1]==="if"){const Z=F[0]==="static"?"if":F[0],ie=S.indexOf("("),re=Qo(S,ie),Ee=ie>=0&&re>ie?Ot(S.slice(ie+1,re)):"true",pe=re>0?S.slice(re+1).trim():"";if(Z==="if"&&/^while\b/u.test(pe)){q("if",S);continue}if(Z==="while")A("loop"),A(`exitwhen not (${Ee})`),a.push("while");else{const se=F[0]==="static"&&le(Ee).some(({kind:Ie,text:ge})=>Ie==="word"&&ge.startsWith("LIBRARY_"));A(`${se?"static ":""}if ${Ee} then`),a.push("if")}d++,pe&&(A(Un(pe),d),d--,a.pop(),Z==="if"?_=!0:A("endloop",d));continue}if(F[0]==="else"&&/^else\s+while\b/u.test(S)){q("else",S);continue}if(a.at(-1)==="library"){const Z=le(S).filter(pe=>pe.kind!=="comment"),ie=Z.findIndex(pe=>!["private","public","constant"].includes(pe.text)),re=Z[ie],Ee=Z[ie+1];if(ie>=0&&(re==null?void 0:re.kind)==="word"&&(Ee==null?void 0:Ee.kind)==="word"){const pe=Z.slice(0,ie).map(Ne=>Ne.text),se=pe.includes("public")?"public":"private",Ie=pe.includes("constant")?" constant":"",ge=((O=le(S).find(Ne=>Ne.kind==="comment"))==null?void 0:O.start)??S.length,xa=qo(S.slice(re.end,ge)),jt=xa.map(Ne=>{const yt=le(Ne).filter(Fr=>Fr.kind!=="comment"),Pn=yt[0],mo=yt.find(Fr=>Fr.text==="=");return{declarator:Ne,variable:Pn,assignment:mo,isArray:ii(yt,0)}});if(A("globals"),jt.length>1&&jt.every(({variable:Ne,assignment:yt,isArray:Pn})=>(Ne==null?void 0:Ne.kind)==="word"&&yt&&!Pn))A(`${se}${Ie} ${Gn(re.text)} ${jt.map(({declarator:Ne})=>Ot(Ne)).join(", ")}`);else for(const Ne of xa){const yt=le(Ne),Pn=ii(yt,0)?`array ${yt[0].text}${Ne.slice(yt[2].end)}`:Ne;A(`${se}${Ie} ${Gn(re.text)} ${Ot(Pn)}`)}A("endglobals");continue}}const K=le(S),H=((C=K[0])==null?void 0:C.text)==="constant"?1:0,J=K[H],te=J&&Bc.has(J.text)&&ii(K,H+1)?`${J.text} array ${K[H+1].text}${S.slice(K[H+3].end)}`:S.slice(((U=K[H])==null?void 0:U.start)??0);let ae=Ot(te);const de=le(ae).filter(Z=>Z.kind!=="comment"),Te=de.filter(Z=>Z.kind==="word").map(Z=>Z.text),ue=a.includes("function")||a.includes("method")||a.includes("anonymous"),Ue=ue&&((x=de[0])==null?void 0:x.kind)==="word"&&((ne=de[1])==null?void 0:ne.kind)==="word"&&!["return","call","set","if","else","for","while","local","implement"].includes(Te[0]),ye=Ue&&!ae.startsWith("local ")?{name:de[1].start,assignment:((z=de.find(Z=>Z.text==="="))==null?void 0:z.start)??null}:void 0,ce=["int","bool","real","integer","boolean"].includes(Te[0]??"")?Te[0]:void 0;if(ce&&qo(ae.slice(ce.length).trim()).length>1){for(const Z of qo(ae.slice(ce.length).trim()))A(`${ue?"local ":""}${Gn(ce)} ${Z}`);continue}de.some(Z=>Z.kind==="operator"&&Z.text==="=")&&!Ue&&!["local","set","return","call","if","while","for","constant","integer","boolean","real","int","bool"].includes(Te[0]??"")&&ue&&(ae=`set ${ae}`),Ue&&!ae.startsWith("local ")&&(ae=`local ${Gn(Te[0])} ${ae.slice(Te[0].length).trim()}`),ue&&Te[0]!=="return"&&zi(de)&&(ae=`call ${ae}`),ae.endsWith(";")&&(ae=ae.slice(0,-1).trimEnd()),ye&&(ae+=` //__VJASS2LUA_ZINC_LOCAL_COLUMNS_${encodeURIComponent(JSON.stringify(ye))}__`),A(ae)}}return s&&l.push("Unclosed Zinc block"),{code:r.join(`
`),diagnostics:l,changed:u}},ns=e=>{const{children:t}=Ji(au(iu(e).code));for(const n of["library","struct","scope"])for(const r of t){if(r.kind!==n)continue;const a=le(r.header).filter(({kind:o})=>o!=="comment"),i=a[a.findIndex(({text:o})=>o===n)+1];if((i==null?void 0:i.kind)==="word")return i.text}},Pc=e=>{var r;const t=[],n=Ji(au(iu(e).code));for(const{header:a,kind:i}of n.children){if(i!=="library")continue;const o=a.match(/^\s*(?:private\s+|public\s+)?library\s+([A-Za-z_]\w*)(.*)$/i);if(!o)continue;const l=(r=o[2].match(/\b(?:requires|needs|uses)\s+(.+?)(?=\s+initializer\b|\s+onInit\b|$)/i))==null?void 0:r[1],s=[],u=[];if(l)for(const d of l.split(",")){const _=d.trim().match(/^(optional\s+)?([A-Za-z_]\w*)/i);if(!_)continue;const E=_[1]?u:s;E.includes(_[2])||E.push(_[2])}t.push({library:o[1],required:s,optional:u})}return t},ZI=(e,t=[])=>{const n=e.flatMap(Pc),r=new Set([...n,...t.flatMap(Pc)].map(({library:o})=>o)),a=new Set,i=new Set;for(const o of n)o.required.forEach(l=>{r.has(l)||a.add(l)}),o.optional.forEach(l=>{r.has(l)||i.add(l)});return{missingRequired:[...a],skippedOptional:[...i]}},em=new Map([["real","number"],["code","function"]]),Xt=e=>em.get(e)??e,Fc=e=>(e==null?void 0:e.kind)==="word",LE=e=>{switch(e){case"integer":case"real":return"__jarray(0)";case"boolean":return"__jarray(false)";case"string":return"__jarray('')";default:return"{}"}},Hn=e=>le(e).filter(t=>t.kind!=="comment"),tm=e=>{const t=[];let n=0,r=0;for(const a of Hn(e))["(","[","{"].includes(a.text)&&r++,[")","]","}"].includes(a.text)&&r--,a.text===","&&r===0&&(t.push(e.slice(n,a.start).trim()),n=a.end);return t.push(e.slice(n).trim()),t.filter(Boolean)},nm=e=>{const t=le(e).find(n=>n.kind==="comment");return t?e.slice(0,t.start).trimEnd():e.trimEnd()},Uc=(e,t)=>t.reduceRight((n,[r,a,i])=>n.slice(0,r)+i+n.slice(a),e),it=(e,t=!1,n=!1,r=new Set)=>{var d;const a=e.trim(),i=le(a).filter(_=>_.kind!=="comment"),o=[];for(const[_,E]of i.entries()){E.kind==="word"&&E.text==="null"&&o.push([E.start,E.end,"nil"]),E.kind==="word"&&E.text==="function"&&((d=i[_+1])==null?void 0:d.kind)==="word"&&o.push([E.start,i[_+1].start,""]);const g=AE(E);(g==null?void 0:g.length)===1&&o.push([E.start,E.end,String(g.charCodeAt(0))]),(g==null?void 0:g.length)===4&&o.push([E.start,E.end,`FourCC(${E.text})`]),E.kind==="operator"&&E.text==="!="&&o.push([E.start,E.end,"~="]),t&&E.kind==="operator"&&E.text==="/"&&o.push([E.start,E.end,"//"])}const l=Uc(a,o),s=le(l).filter(_=>_.kind!=="comment"),u=[];for(let _=0;_<s.length;_++){const E=s[_];if(E.kind!=="operator"||E.text!=="+")continue;const g=s[_-1],A=s[_+1],R=(g==null?void 0:g.kind)==="string"||(A==null?void 0:A.kind)==="string"||(g==null?void 0:g.kind)==="word"&&r.has(g.text)||(A==null?void 0:A.kind)==="word"&&r.has(A.text);(n||R)&&u.push([E.start,E.end,".."])}return Uc(l,u).trim()},rm=(e,t,n)=>{var l,s,u,d;const r=[],a=new Set,i=new Set,o=[];if(((l=e[t])==null?void 0:l.text)==="nothing")return{names:r,integers:a,strings:i,annotations:o};for(let _=t;_<n;){if(e[_].text===","){_++;continue}const E=(s=e[_])==null?void 0:s.text,g=((u=e[_+1])==null?void 0:u.text)==="array",A=(d=e[_+(g?2:1)])==null?void 0:d.text;if(!E||!A)break;r.push(A),E==="integer"&&a.add(A),E==="string"&&i.add(A),o.push({name:A,type:`${Xt(E)}${g?"[]":""}`}),_+=g?3:2}return{names:r,integers:a,strings:i,annotations:o}},bc=e=>{const t=le(e).find(n=>n.kind==="comment");return t?e.slice(0,t.start).trimEnd():e},am=(e,t)=>{const n=new Map,r=[],a=e.map(o=>{var l;return(l=Hn(o)[0])==null?void 0:l.text});let i;for(const[o,l]of a.entries()){if(!l)continue;const s=r.at(-1);s&&s.first===void 0&&(s.first=o),l==="loop"&&r.push({start:o}),l==="endloop"&&s&&(r.pop(),s.first!==void 0&&a[s.first]==="exitwhen"?n.set(s.start,{index:s.first,kind:"head",end:o}):!t&&i!==void 0&&a[i]==="exitwhen"&&n.set(s.start,{index:i,kind:"tail",end:o})),i=o}return n},im=e=>{var n,r;const t=Hn(e);if(((n=t[0])==null?void 0:n.text)==="not"&&((r=t[1])==null?void 0:r.text)==="("){let a=0;for(const[i,o]of t.entries())if(o.text==="("&&a++,o.text===")"&&--a===0){if(i===t.length-1)return e.slice(t[1].start);break}}return`not (${e})`},Or=(e,t={})=>{var A,R,D,m,T,p,y,N,v,O,C,U,x,ne;const n=" ".repeat(t.spacing??4),r=e.split(/\r\n|\n|\r/),a=am(r,t.avoidRepeatUntil??!1),i=new Map([...a.values()].map(z=>[z.index,z])),o=new Map,l=[],s=new Set(t.integerNames),u=new Set(t.stringNames);let d=0,_="nothing",E=!1;const g=(z,G=d)=>l.push(n.repeat(Math.max(0,G))+z);for(const[z,G]of r.entries()){const b=bc(G);let B=b.trimStart();const w=G.slice(G.indexOf(b)+b.length).trim();let k=Hn(B);if(k.length===0){w?g("--"+w.slice(2)):l.length&&l.at(-1)!==""&&l.push("");continue}if(k[0].text==="static"&&((A=k[1])==null?void 0:A.text)==="if"&&(B=B.slice(k[1].start),k=Hn(B)),k[0].text==="debug"&&k[1]){if(t.commentDebug!==!1){g("-- "+B);continue}B=B.slice(k[1].start),k=Hn(B)}const M=k[0].text;if(M==="function"&&((R=k[1])==null?void 0:R.text)==="("){g(it(B,!1,!1,u));continue}if(M==="function"||M==="native"&&t.deleteNatives===!1){const I=k.findIndex(Y=>Y.text==="takes"),f=k.findIndex(Y=>Y.text==="returns"),S=((D=k[1])==null?void 0:D.text)??"anonymous",F=rm(k,I+1,f);if(_=((m=k[f+1])==null?void 0:m.text)??"nothing",F.integers.forEach(Y=>s.add(Y)),F.strings.forEach(Y=>u.add(Y)),t.useAlias){const Y=F.annotations.map(({name:$,type:q})=>`${$}: ${q}`).join(", "),j=_==="nothing"?"":`:${Xt(_)}`;(Y||j)&&g(`---@type fun(${Y})${j}`,0)}else F.annotations.forEach(({name:Y,type:j})=>g(`---@param ${Y} ${j}`,0)),_!=="nothing"&&g(`---@return ${Xt(_)}`,0);if(M==="native"){g(`function ${S}(${F.names.join(", ")}) end -- native stub`,0),s.clear(),u.clear(),_="nothing";continue}g(`function ${S}(${F.names.join(", ")})`,0),d=1;continue}if(M==="endfunction"){d=0,g("end",0),s.clear(),u.clear(),_="nothing";continue}if(M==="globals"){E=!0;continue}if(M==="endglobals"){E=!1;continue}if(M==="native"){g("-- "+b);continue}if(M==="hook"&&k[1]&&k[2]){g(`vJass.hook('${k[1].text}', ${B.slice(k[2].start)})`);continue}if(M==="private"&&((T=k[1])==null?void 0:T.text)==="keyword"&&Fc(k[2])){if(E){const I=((p=G.match(/^[ \t]*/u))==null?void 0:p[0].length)??0,f=Math.max(0,I-(t.globalIndentOffset??0)),S=Math.floor(f/Math.max(1,t.spacing??4));g(`local ${k[2].text}`,S)}else g(`local ${k[2].text}`);continue}if(!(M==="keyword"||((y=k[1])==null?void 0:y.text)==="keyword")){if(M==="type"&&((N=k[2])==null?void 0:N.text)==="extends"){g(`---@class ${k[1].text}: ${Xt(((v=k[3])==null?void 0:v.text)??"handle")}`);continue}if(E&&Fc(k[0])){const I=((O=G.match(/^[ \t]*/u))==null?void 0:O[0].length)??0,f=Math.max(0,I-(t.globalIndentOffset??0)),S=Math.floor(f/Math.max(1,t.spacing??4)),F=M==="private"||M==="public"?M:void 0,Y=F?1:0,j=((C=k[Y])==null?void 0:C.text)==="constant",$=Y+Number(j),q=(U=k[$])==null?void 0:U.text,K=((x=k[$+1])==null?void 0:x.text)==="array",H=k[$+(K?2:1)],J=H==null?void 0:H.text;if(J){const Q=k.find(ce=>ce.text==="="),te=tm(nm(B.slice(H.start))).map(ce=>{const Z=Hn(ce),ie=Z[0],re=Z.find(Ee=>Ee.text==="=");return{name:(ie==null?void 0:ie.kind)==="word"?ie.text:void 0,assignment:re,value:re?ce.slice(re.end).trim():void 0}}),ae=te.flatMap(ce=>ce.name&&ce.assignment&&ce.value?[{...ce,name:ce.name,value:ce.value}]:[]);if(ae.length>1&&ae.length===te.length){ae.forEach(re=>{q==="integer"&&s.add(re.name),q==="string"&&u.add(re.name)});const ce=`${F?"local ":""}${ae.map(re=>re.name).join(", ")}`,Z=t.preserveAssignmentAlignment?" ".repeat(Math.max(1,((Q==null?void 0:Q.start)??H.start)-ce.length)):" ",ie=ae.map(re=>it(re.value,q==="integer",q==="string",u));if(g(`${ce}${Z}= ${ie.join(", ")}`,S),F==="public"&&t.publicPrefix)for(const re of ae){const Ee=t.publicPrefixExpression?`${t.publicPrefixExpression}${re.name}'`:`'${t.publicPrefix}${re.name}'`;g(j?`_G[${Ee}] = ${re.name}`:`GlobalRemap(${Ee}, function() return ${re.name} end, function(value) ${re.name} = value end)`,S)}continue}q==="integer"&&s.add(J),q==="string"&&u.add(J);const de=!!Q||K,Te=Q?it(B.slice(Q.end),q==="integer",q==="string",u):K?LE(q):"",ue=`${F?"local ":""}${J}`,Ue=t.preserveAssignmentAlignment&&Q?" ".repeat(Math.max(1,Q.start-ue.length)):" ",ye=t.includeEmmy?` ---@type ${Xt(q)}${K?"[]":""}`:"";if(de||F?g(`${ue}${de?`${Ue}= ${Te}`:""}${ye}`,S):ye?g(ye,S):g("",0),F==="public"&&t.publicPrefix){const ce=t.publicPrefixExpression?`${t.publicPrefixExpression}${J}'`:`'${t.publicPrefix}${J}'`;g(j||K?`_G[${ce}] = ${J}`:`GlobalRemap(${ce}, function() return ${J} end, function(value) ${J} = value end)`,S)}continue}}if(M==="local"){const I=((ne=k[1])==null?void 0:ne.text)??"any",f=k[2],S=(f==null?void 0:f.text)??"value",F=k.find(ae=>ae.text==="="),Y=(F==null?void 0:F.start)??-1,j=w.match(/__VJASS2LUA_ZINC_LOCAL_COLUMNS_(.+)__$/u),$=j?JSON.parse(decodeURIComponent(j[1])):void 0;I==="integer"&&s.add(S),I==="string"&&u.add(S);const q=t.preserveAssignmentAlignment?Math.max(5,((f==null?void 0:f.start)??6)-5-1):0,K=$&&t.preserveAssignmentAlignment?Math.max(3,$.name-5):void 0,H=K!==void 0?`local${" ".repeat(K)}${S}`:t.preserveAssignmentAlignment?`local ${" ".repeat(q)}${S}`:`local ${S}`,J=($==null?void 0:$.assignment)??Y,Q=t.preserveAssignmentAlignment&&F?" ".repeat(Math.max(1,J-H.length)):" ",te=t.includeEmmy?` ---@type ${Xt(I)}`:"";g(`${H}${Y>=0?`${Q}= ${it(B.slice(Y+1),I==="integer",I==="string",u)}`:""}${te}`);continue}if(M==="set"||M==="call"){const I=M==="set"?k.find(S=>S.kind==="operator"&&S.text==="="):void 0,f=B.slice(M.length,I==null?void 0:I.start).trim();if(I){const S=it(f),F=B.indexOf(f,M.length),Y=t.preserveAssignmentAlignment?" ".repeat(Math.max(1,I.start-F-S.length)):" ";g(`${S}${Y}= ${it(B.slice(I.end),s.has(f),u.has(f),u)}`)}else g(it(f,!1,!1,u));continue}if(M==="return"){const I=B.slice(6).trim();g(I?`return ${it(I,_==="integer",_==="string",u)}`:"return");continue}if(M==="if"){const I=k.find(f=>f.kind==="word"&&f.text==="then");g(`if ${it(B.slice(2,I==null?void 0:I.start),!1,!1,u)} then`),d++;continue}if(M==="elseif"){d--;const I=k.find(f=>f.kind==="word"&&f.text==="then");g(`elseif ${it(B.slice(6,I==null?void 0:I.start),!1,!1,u)} then`),d++;continue}if(M==="else"){d--,g("else"),d++;continue}if(M==="endif"||M==="endloop"){d--;const I=M==="endloop"?o.get(z):void 0;g(I===void 0?"end":`until ${I}`);continue}if(M==="loop"){const I=a.get(z);if((I==null?void 0:I.kind)==="head"){const f=bc(r[I.index]).trimStart(),S=it(f.slice(8),!1,!1,u);g(`while ${im(S)} do`)}else g((I==null?void 0:I.kind)==="tail"?"repeat":"while true do");d++;continue}if(M==="exitwhen"){const I=it(B.slice(8),!1,!1,u),f=i.get(z);(f==null?void 0:f.kind)==="tail"&&o.set(f.end,I),f||g(`if ${I} then break end`);continue}g(it(B,!1,!1,u))}}for(;l.at(-1)==="";)l.pop();return l.join(`
`)},om=e=>{const t=new Set(["library","endlibrary","scope","endscope","struct","endstruct","module","endmodule","//!","textmacro","zinc"]);return!e.includes("//!")&&!le(e).some(n=>n.kind==="word"&&t.has(n.text))},lm=new Set(["zinc","textmacro"]),on=e=>le(e).filter(t=>t.kind==="word"||t.kind==="other").map(t=>t.text),et=(e,t,n)=>e.split(`
`).map(r=>r.trim()?n.repeat(t)+r:r).join(`
`),ua=(e,t,n)=>le(e).filter(a=>a.kind==="word"&&a.text===t).map(a=>[a.start,a.end,n]).reduceRight((a,[i,o,l])=>a.slice(0,i)+l+a.slice(o),e),sm=new Set(["and","or","not","if","elseif","exitwhen","return","set","call"]),um=(e,t,n,r)=>{var o,l,s,u,d,_,E,g,A;if(!t.receiver)return e;const a=le(e).filter(R=>R.kind!=="comment"),i=[];for(let R=0;R<a.length;R++){const D=a[R];if(D.kind!=="word")continue;const m=a[R-1],T=((o=a[R+1])==null?void 0:o.text)==="(";if((m==null?void 0:m.text)==="."||(m==null?void 0:m.text)===":"){const p=a[R-2];if(!(p&&(p.kind==="word"&&!sm.has(p.text)||p.text===")"||p.text==="]"))&&m.text==="."){const v=((l=t.staticFields)==null?void 0:l.has(D.text))||T&&((s=t.staticMethods)==null?void 0:s.has(D.text))||!n?t.receiver:"self",O=v==="self"&&T?":":".";i.push([m.start,m.end,`${v}${O}`])}else m.text==="."&&(p==null?void 0:p.text)==="self"&&n&&T&&((u=t.instanceMethods)!=null&&u.has(D.text))&&((d=a[R-3])==null?void 0:d.text)!=="."&&i.push([m.start,m.end,":"]);continue}r.has(D.text)||((_=t.staticFields)!=null&&_.has(D.text)||T&&((E=t.staticMethods)!=null&&E.has(D.text))?i.push([D.start,D.start,`${t.receiver}.`]):n&&T&&((g=t.instanceMethods)!=null&&g.has(D.text))?i.push([D.start,D.start,"self:"]):n&&((A=t.fields)!=null&&A.has(D.text))&&i.push([D.start,D.start,"self."]))}return i.reduceRight((R,[D,m,T])=>R.slice(0,D)+T+R.slice(m),e)},RE=e=>{const t=le(e).filter(s=>s.kind!=="comment").map(s=>s.text),n=t.indexOf("function"),r=t.indexOf("method"),a=n>=0?n:r,i=a>=0?t[a+1]:void 0,o=t.indexOf("takes"),l=t.indexOf("returns");if(!(!i||o<0||l<0))return{name:i==="operator"?t.slice(a+2,o).join(""):i,isOperator:i==="operator",parameters:t.slice(o+1,l),returnType:t[l+1]??"nothing",isPrivate:t.slice(0,a).includes("private"),isPublic:t.slice(0,a).includes("public")}},vE=e=>{const t=on(e),n=t.findIndex(s=>s==="library"||s==="scope"),r=t[n+1]??"Anonymous",a=t.indexOf("initializer"),i=t.findIndex((s,u)=>u>n&&["requires","needs","uses"].includes(s)),o=a>=0?t[a+1]:void 0,l=[];if(i>=0){const s=t.slice(i+1).filter(u=>u!==",");for(let u=0;u<s.length;u++){const d=s[u]==="optional",_=d?s[++u]:s[u];_&&l.push({name:_,optional:d})}}return{name:r,initializer:o,requirements:l}},cm=e=>{const t=[];for(let n=0;n<e.length;){if(e[n]===","){n++;continue}const r=e[n],a=e[n+1]==="array",i=e[n+(a?2:1)];if(!r||!i||r==="nothing")break;t.push({name:i,type:`${Xt(r)}${a?"[]":""}`}),n+=a?3:2}return t},xc=new Set(["call","debug","else","elseif","end","endif","endloop","exitwhen","if","local","loop","return","set","then","while"]),yE=e=>{var s,u;const t=le(e).filter(d=>d.kind!=="comment"),n=t.filter(d=>d.kind==="word").map(d=>d.text);if(t.length<2||xc.has(n[0]??"")||n.includes("function")||n.includes("method"))return;let r=0;for(;["constant","private","public","readonly","static","stub"].includes(n[r]??"");)r++;const a=n[r];if(!a||xc.has(a)||a==="keyword")return;const i=n[r+1]==="array",o=n[r+(i?2:1)];if(!a||!o||!/^[A-Za-z_$][\w$]*$/u.test(o)||((s=t[r+(i?2:1)])==null?void 0:s.text)!==o)return;const l=t.find(d=>d.kind==="operator"&&d.text==="=");return{name:o,isPrivate:n.slice(0,r).includes("private"),isStatic:n.slice(0,r).includes("static"),type:`${Xt(a)}${i?"[]":""}`,value:l?it(e.slice(l.end,(u=t.at(-1))==null?void 0:u.end)):i?LE(a):"",hasInitializer:!!l||i,assignmentColumn:(l==null?void 0:l.start)??0}},Gc=(e,t,n)=>{const r=" ".repeat(n.spacing??4);return e.split(/\r?\n/u).map(a=>{var s,u,d,_;const i=a.trim();if(!i)return"";const o=on(i);if(o[0]==="private"&&o[1]==="keyword"&&o[2])return`${r.repeat(t.indent)}local ${o[2]}`;if(o[1]==="keyword"||o[0]==="keyword")return"";if(o[0]==="implement"){const E=o[o[1]==="optional"?2:1];if(!E)return"";const g=(s=t.resolveModule)==null?void 0:s.call(t,E,t.moduleScope??"");if(!g)return o[1]==="optional"?"":`${r.repeat(t.indent)}vJass.implement('${E}', ${t.scopePrefix??"''"}, ${t.receiver})`;if((u=t.expandingModules)!=null&&u.has(g.node))return(d=t.diagnostics)==null||d.push(`Circular module implementation involving ${E}`),"";const A=`'${g.scope?g.scope+"_":""}'`,R=`${r.repeat(t.indent)}vJass.implement('${E}', ${A}, ${t.receiver})`;return!t.expandingModules&&g.program===t.owner&&g.scope===(t.moduleScope??"")&&g.node.location.end<=(t.classStart??0)?R:`${NE(g.program,g.node,{...t,moduleScope:g.scope,scopePrefix:A,expandingModules:new Set([...t.expandingModules??[],g.node])},n)}
${R}`}const l=yE(i);if(l&&t.receiver){if(!l.hasInitializer)return`${r.repeat(t.indent)}---@field ${l.name} ${l.type}`;const E=ua(l.value,"thistype",t.receiver),g=ua(l.type,"thistype",t.receiver),A=(_=t.privateFields)!=null&&_.has(l.name)?`local ${l.name}`:`${t.receiver}.${l.name}`,R=n.preserveAssignmentAlignment?" ".repeat(Math.max(1,l.assignmentColumn-A.length)):" ";return`${r.repeat(t.indent)}${A}${R}= ${E} ---@type ${g}`}return et(Or(i,n),t.indent,r)}).join(`
`)},NE=(e,t,n,r)=>{var ne,z;const a=" ".repeat(r.spacing??4),i=on(t.header),o=i.includes("module")?"module":"struct",l=i.indexOf(o),s=i[l+1]??"Anonymous",u=i.slice(0,l).find(G=>G==="public"||G==="private")??"",d=i.indexOf("extends"),_=d>=0&&i[d+1]!=="array"?i[d+1]:"",E=new Map,g=new Set,A=new Map,R=G=>{G.split(/\r?\n/u).forEach(b=>{const B=yE(b.trim());if(B){const w=o==="module"&&B.isPrivate?A:E;w.set(B.name,B.type),B.isStatic&&w===E&&g.add(B.name)}})};let D=t.bodyLocation.start;for(const G of t.children)R(e.source.slice(D,G.location.start)),D=G.location.end;R(e.source.slice(D,t.bodyLocation.end));const m=new Map,T=new Set,p=new Set;for(const G of t.children){const b=on(G.header),B=b.indexOf("method");if(B<0)continue;const w=b.slice(0,B),k=w.includes("static");if(b[B+1]==="operator"){const M=(ne=RE(G.header))==null?void 0:ne.name;if(M&&!M.startsWith("[")){const I=M.endsWith("=")?M.slice(0,-1):M;E.set(I,"any"),k&&g.add(I)}continue}o==="module"&&w.includes("private")?m.set(b[B+1],k):k?p.add(b[B+1]):T.add(b[B+1])}const y={...n,owner:e,classStart:t.location.start,indent:n.indent+1,className:s,classKind:o,receiver:o==="module"?"thistype":s,instanceMethods:T,staticMethods:p,staticFields:g,fields:E,privateFields:A,privateMethods:m},N=[];let v=t.bodyLocation.start;for(const G of t.children){const b=e.source.slice(v,G.location.start);b.trim()?N.push(Gc(b,y,r).replace(/^(?:\r?\n)/u,"").replace(/(?:\r?\n)$/u,"")):(((z=b.match(/\r?\n/gu))==null?void 0:z.length)??0)>(v===t.bodyLocation.start?0:1)&&N.push("");const B=CE(e,G,y,r);B&&N.push(B),v=G.location.end}const O=e.source.slice(v,t.bodyLocation.end);O.trim()&&N.push(Gc(O,y,r));const C=N.join(`
`);if(o==="module"){const G=n.moduleScope??"";return et([`vJass.module('${s}', '${u}', ${n.scopePrefix??"''"}, function(private, thistype)`,...DE(t.body,G).map(b=>a+b),C,"end)"].join(`
`),n.indent,a)}const U=`${u==="private"?"local ":""}${s} = Struct(${_}) ---@class ${s}${_?` : ${_}`:""}`,x=u==="public"&&n.publicPrefix?`${a.repeat(n.indent)}_G[SCOPE_PREFIX .. '${s}'] = ${s}`:"";return[et(U,n.indent,a),x,C].filter(Boolean).join(`
`)},DE=(e,t,n=!1)=>{const r=new Set(le(e).filter(a=>a.kind==="word").map(a=>a.text));return[["SCOPE_PREFIX","_"],["SCOPE_PRIVATE","__"]].flatMap(([a,i])=>r.has(a)||a==="SCOPE_PREFIX"&&n?[`local ${a} = '${t?t+i:""}' ---@type string`]:[])},dm=(e,t,n)=>{const r=" ".repeat(n.spacing??4),a=on(e.header),i=a.includes("function"),o=i?a[a.indexOf("interface")+1]??"Anonymous":a.at(-1)??"Anonymous",l=e.body.trim();return et(i?`---@class ${o}:function --`:[`local ${o} = vJass.interface(true) ---@class ${o}`,l?`--[[${l}]]`:""].filter(Boolean).join(`
`),t.indent,r)},_m=(e,t,n)=>{var z,G,b,B,w,k,M,I;const r=RE(e.header);if(!r)return;const a=" ".repeat(n.spacing??4),i=f=>t.receiver?ua(f,"thistype",t.receiver):f,o=cm(r.parameters).map(({name:f,type:S})=>({name:f,type:i(S)})),l=i(Xt(r.returnType)),s=on(e.header),u=e.kind==="method"||!!(t.classKind&&s.includes("method")),d=s.indexOf("method"),_=d>=0&&s.slice(0,d).includes("static"),E=u&&(!_||r.isOperator),g=E?[{name:"self",type:t.receiver??"thistype"},...o]:o,A=n.useAlias?`---@type fun(${g.map(({name:f,type:S})=>`${f}: ${S}`).join(", ")})${r.returnType==="nothing"?"":`:${l}`}`:[...g.map(({name:f,type:S})=>`---@param ${f} ${S}`),...r.returnType==="nothing"?[]:[`---@return ${l}`]].join(`
`),R=n.exportPublicApis!==!1,D=R&&!u&&r.isPublic&&t.publicPrefix?`${t.publicPrefix}${r.name}`:void 0,m=R&&u&&r.isPublic&&t.publicPrefix&&t.className?`${t.className}_${r.name}`:void 0,T=u&&((z=t.privateMethods)==null?void 0:z.has(r.name)),p=T||!u&&(r.isPrivate||r.isPublic&&t.publicPrefix)?"local function":"function",y=u&&t.className&&!T?`${t.receiver}${_?".":":"}${r.name}`:r.name,N=new Set([...o.map(({name:f})=>f),...e.body.split(/\r?\n/u).flatMap(f=>{const S=le(f).filter(F=>F.kind==="word").map(F=>F.text);return S[0]==="local"&&S[2]?[S[2]]:[]})]),v=um(E?ua(e.body,"this","self"):e.body,t,E,N),O=[...t.fields??new Map].filter(([,f])=>f==="integer").map(([f])=>{var S;return`${(S=t.staticFields)!=null&&S.has(f)?t.receiver:"self"}.${f}`}),C=[...t.fields??new Map].filter(([,f])=>f==="string").map(([f])=>{var S;return`${(S=t.staticFields)!=null&&S.has(f)?t.receiver:"self"}.${f}`});let U=t.receiver?ua(v,"thistype",t.receiver):v;if((G=t.privateFields)!=null&&G.size||(b=t.privateMethods)!=null&&b.size){const f=le(U);for(let S=f.length-1;S>=0;S--){const F=f[S];if(F.kind!=="word")continue;const Y=(B=f[S-1])==null?void 0:B.text,j=Y==="."||Y===":",$=j?f[S-2]:void 0;if(j&&($==null?void 0:$.text)!=="self"&&($==null?void 0:$.text)!=="thistype"||!j&&N.has(F.text))continue;const q=(w=t.privateMethods)==null?void 0:w.get(F.text);if(q===!1&&((k=f[S+1])==null?void 0:k.text)==="("&&($||!_)){const K=f[S+1],H=((M=f[S+2])==null?void 0:M.text)===")"?"self":"self, ";U=U.slice(0,K.end)+H+U.slice(K.end)}$&&((I=t.privateFields)!=null&&I.has(F.text)||q!==void 0)&&(U=U.slice(0,$.start)+U.slice(F.start))}}const x=et(Or(U,{...n,integerNames:O,stringNames:C}),1,a);if(r.isOperator&&t.receiver){const f=r.name.endsWith("="),S=g.map(({name:q})=>q).join(", "),F=r.name==="[]"||r.name==="[]=",Y=f?"_setindex":"_getindex",j=f?"_operatorset":"_operatorget",$=F?`rawset(${t.receiver}, '${Y}', function(${S})`:`${t.receiver}:${j}('${f?r.name.slice(0,-1):r.name}', function(${S})`;return et([A,$,x,"end)"].filter(Boolean).join(`
`),t.indent,a)}const ne=[A,`${p} ${y}(${(T?g:o).map(({name:f})=>f).join(", ")})`,x,"end",T&&_&&r.name==="onInit"?"private.onInit = onInit":"",D?`_G[SCOPE_PREFIX .. '${r.name}'] = ${r.name}`:"",m?`_G[SCOPE_PREFIX .. '${m}'] = ${t.receiver}.${r.name}`:""].filter(Boolean).join(`
`);return et(ne,t.indent,a)},OE=(e,t,n,r,a=e.source.length,i=0)=>{var _;const o=" ".repeat(r.spacing??4),l=[];let s=i,u=!1;for(const E of t){const g=e.source.slice(s,E.location.start);if(g.trim()){const R=et(Or(g,r),n.indent,o).replace(/^(?:\r?\n)/u,"").replace(/(?:\r?\n)$/u,"");R&&l.push(R)}else if(u){const R=Math.max(0,(((_=g.match(/\r?\n/gu))==null?void 0:_.length)??0)-1);for(let D=0;D<R;D+=1)l.push("")}const A=CE(e,E,n,r);A&&(l.push(A),u=!0),s=E.location.end}const d=e.source.slice(s,a);return d.trim()&&l.push(et(Or(d,r),n.indent,o)),l.join(`
`).trimEnd()},CE=(e,t,n,r)=>{var i;const a=" ".repeat(r.spacing??4);if(t.kind==="function"||t.kind==="method")return _m(t,n,r);if(t.kind==="globals"){const o=Or(`globals
${t.body}
endglobals`,{...r,globalIndentOffset:n.indent*(r.spacing??4),publicPrefix:n.publicPrefix,publicPrefixExpression:n.publicPrefix?"SCOPE_PREFIX .. '":void 0});return et(o,n.indent,a)}if(t.kind==="library"||t.kind==="scope"){const o=vE(t.header),l=`${n.qualifiedPrefix??""}${o.name}`,s=`${l}${on(t.header)[0]==="public"?"_":"__"}`,u=o.requirements.map(v=>`Require${v.optional?".optional":""} '${v.name}'`),d=e.source.indexOf("//__VJASS2LUA_LIBRARY_REQUIREMENTS_GAP__",t.bodyLocation.start),_=d>=0&&d<t.bodyLocation.end,E=[`OnInit(${t.kind==="library"?`'${o.name}', `:""}function()`,..._?[]:u.map(v=>a+v)],g=`LIBRARY_${o.name}`;t.kind==="library"&&((i=r.referencedLibraryFlags)!=null&&i.has(g))&&E.push(`${a}${g} = true`);const A=t.children.filter(({kind:v})=>["library","scope","module","novjass"].includes(v));let R=t.bodyLocation.start;const D=A.map(({location:v})=>{const O=e.source.slice(R,v.start);return R=v.end,O}).concat(e.source.slice(R,t.bodyLocation.end)).join(`
`),m=le(D).filter(v=>v.kind!=="comment"),T=m.some((v,O)=>{if(v.kind!=="word"||v.text!=="public")return!1;const C=m.slice(O+1,O+4).find(U=>["function","method","struct","module"].includes(U.text));return(C==null?void 0:C.text)==="struct"||(C==null?void 0:C.text)==="module"||r.exportPublicApis!==!1&&((C==null?void 0:C.text)==="function"||(C==null?void 0:C.text)==="method")||!C});E.push(...DE(D,l,T).map(v=>a+v));const p=OE(e,t.children,{...n,indent:n.indent+(t.children.length?Math.floor(Math.min(...t.children.map(v=>{var C;return((C=(e.source.split(/\r?\n/u)[v.location.line-1]??"").match(/^[ \t]*/u))==null?void 0:C[0].length)??0}))/Math.max(1,a.length)):0),scopePrefix:`'${l}_'`,moduleScope:l,qualifiedPrefix:s,publicPrefix:`${l}_`},r,t.bodyLocation.end,t.bodyLocation.start),y=_?p.replace(/^(\s*)--__VJASS2LUA_LIBRARY_REQUIREMENTS_GAP__\s*$/mu,(v,O)=>u.map(C=>`${O}${a}${C}`).join(`
`)):p,N=o.initializer?`Require('Init vJass ${t.kind==="library"?"Libraries":"Scopes"}'); ${o.initializer}()`:"";return[et(E.join(`
`),n.indent,a),y,et(N,n.indent+1,a),et("end)",n.indent,a)].filter(v=>v.trim()).join(`
`)}if(t.kind==="struct"||t.kind==="module")return NE(e,t,n,r);if(t.kind==="interface")return dm(t,n,r);if(t.kind==="novjass"){const o=e.source.slice(t.location.start,t.location.end).split(`
`);return et(o.map(l=>"-- "+l.trimEnd()).join(`
`),n.indent,a)}},Em=e=>{const t=n=>lm.has(n.kind)?!1:n.children.every(t);return e.children.every(t)},fm=(e,t={})=>{const n=new Map,r=new Map;function a(i,o,l="",s=""){for(const u of o)if(u.kind==="library"||u.kind==="scope"){const d=l+vE(u.header).name;a(i,u.children,d+(on(u.header)[0]==="public"?"_":"__"),d)}else if(u.kind==="module"){const d=on(u.header),_=d.indexOf("module"),E=d[_+1],g={program:i,node:u,scope:s};d.slice(0,_).includes("private")?r.set(`${s}:${E}`,g):n.set(E,g)}}for(const i of e)a(i,i.children);return i=>{const o=[...i.diagnostics];return{code:OE(i,i.children,{indent:0,diagnostics:o,resolveModule:(s,u)=>r.get(`${u}:${s}`)??n.get(s)},t),diagnostics:o}}},Zo=e=>{const t=e.trim();if(t.startsWith("//!")||t.startsWith("--!"))return t.slice(3).trim().split(/\s+/u).filter(Boolean)},Tm=e=>e.split(",").map(t=>t.trim()).filter(Boolean),Im=e=>{if(!e.trim())return[];const t=[],n=le(e);let r=0,a=0;for(const i of n)i.kind==="other"&&(["(","[","{"].includes(i.text)&&a++,[")","]","}"].includes(i.text)&&a--,!(i.text!==","||a!==0)&&(t.push(e.slice(r,i.start).trim()),r=i.end));return t.push(e.slice(r).trim()),t.map(i=>{const[o,l]=le(i);if((o==null?void 0:o.kind)!=="string"||l||!i.startsWith('"')||!i.endsWith('"'))return i;let s="";for(let u=1;u<i.length-1;u++)i[u]==="\\"&&(i[u+1]==='"'||i[u+1]==="\\")&&u++,s+=i[u];return s})},mm=(e,t,n)=>(t.forEach((r,a)=>{const i=n[a]??"";e=e.split(`$${r}$`).join(i),e=e.split(`$${r}`).join(i)}),e),pm=e=>{const t=new Map;function n(a,i){const o=a.split(/\r?\n/u),l=[];for(let s=0;s<o.length;s++){const u=Zo(o[s]);if(!u||u[0]!=="textmacro"){l.push(o[s]);continue}const d=u[1];if(!d){i.push(`Textmacro without a name at line ${s+1}`);continue}const _=u.indexOf("takes"),E=_>=0?Tm(u.slice(_+1).join(" ")):[],g=[];let A=!1;for(s++;s<o.length;s++){const R=Zo(o[s]);if((R==null?void 0:R[0])==="endtextmacro"){A=!0;break}g.push(o[s])}A||i.push(`Unclosed textmacro ${d} at line ${s+1}`),t.set(d,{arguments:E,body:g.join(`
`)})}return l}return e.map(a=>{const i=[];return{remaining:n(a,i),diagnostics:i}}).map(({remaining:a,diagnostics:i})=>{let o=a.join(`
`);for(let l=0;l<16;l++){let s=!1;if(o=o.split(/\r?\n/u).map(u=>{const d=Zo(u);if(!d||d[0]!=="runtextmacro")return u;let _=u.trim().slice(3).trim().slice(12).trim();const E=_.startsWith("optional ");E&&(_=_.slice(9).trim());const g=_.search(/[\s(]/u),A=_.slice(0,g>=0?g:_.length),R=u.indexOf("("),D=u.lastIndexOf(")"),m=R>=0&&D>R?u.slice(R+1,D):"";if(!A)return u;const T=t.get(A);if(!T){E||i.push(`Unresolved textmacro ${A}`);const N=u.slice(0,u.length-u.trimStart().length),v=m.trim()?`, ${m.trim()}`:"";return`${N}call vJass.runtextmacro("${A}"${v})`}s=!0;const p=Im(m),y=u.slice(0,u.length-u.trimStart().length);return mm(T.body,T.arguments,p).split(`
`).map(N=>N.trim()?y+N:N).join(`
`)}).join(`
`),!s)break}return{code:o,diagnostics:i}})},gm=(e,t)=>e.slice(0,t).split(`
`).length,BE=(e,t,n)=>e.split(/\r?\n/u).map((r,a)=>({line:r,lineNumber:gm(n,t)+a})),Am=e=>le(e).filter(t=>t.kind==="word").map(t=>t.text),hm=new Set(["return","if","elseif","exitwhen","while","for","set","local"]),Sm=e=>{var r,a,i;const t=[];let n=!1;for(const[o,l]of e.split(/\r?\n/u).entries()){const s=l.trim();if((s==="//! novjass"||s==="--! novjass")&&(n=!0),(s==="//! endnovjass"||s==="--! endnovjass")&&(n=!1),n)continue;const u=o+1,d=le(l).filter(g=>g.kind!=="comment"),_=((r=d[0])==null?void 0:r.text)==="debug"?d.slice(1):d,E=(a=_[0])==null?void 0:a.text;E==="call"&&!zi(_.slice(1))?t.push(`JASS 'call' must be followed by a function call at line ${u}`):E&&!hm.has(E)&&zi(_)&&t.push(`JASS function calls must use 'call' at line ${u}`);for(const g of _){if(g.kind!=="string"||!g.text.startsWith("'"))continue;const A=(i=AE(g))==null?void 0:i.length;A!==1&&A!==4&&t.push(`JASS character literals must contain exactly 1 or 4 ASCII characters at line ${u}`)}}return t},Lm=(e,t)=>{var r;const n=[];for(const{line:a,lineNumber:i}of BE(e.body,e.bodyLocation.start,t)){const o=a.trim();if(!o||o.startsWith("//"))continue;const l=le(o).filter(g=>g.kind!=="comment"),s=((r=l[0])==null?void 0:r.text)==="debug"?l.slice(1):l,d=s.filter(g=>g.kind==="word").map(g=>g.text)[0];if(!d)continue;s.some(g=>g.kind==="operator"&&g.text==="=")&&!new Set(["set","local","if","elseif","while","for","return"]).has(d)&&!["function","method"].includes(d)&&n.push(`JASS assignments must use 'set' at line ${i}`)}return n},Rm=e=>{const t=Sm(e.source),n=(r,a)=>{if(r.kind==="globals"&&!a)for(const{line:i,lineNumber:o}of BE(r.body,r.bodyLocation.start,e.source)){const l=Am(i.trim());(l[0]==="private"||l[0]==="public")&&t.push(`'${l[0]}' globals are only valid inside a library or scope at line ${o}`)}(r.kind==="function"||r.kind==="method")&&r.body&&t.push(...Lm(r,e.source)),r.children.forEach(i=>n(i,r))};return e.children.forEach(r=>n(r)),t},vm=(e,t)=>{let n=0,r=!0;const a=()=>{const s=e[n++];if(s==="not"){const u=a();return u===void 0?void 0:!u}if(s==="("){const u=o(!1);return e[n++]!==")"&&(r=!1),u}if(s==="true"||s==="false")return s==="true";if(s!=null&&s.startsWith("LIBRARY_"))return t.has(s.slice(8));(!s||!/^\w+$/u.test(s))&&(r=!1)},i=()=>{const s=a(),u=e[n];if(u!=="=="&&u!=="!=")return s;n++;const d=a();if(!(s===void 0||d===void 0))return u==="=="?s===d:s!==d},o=s=>{let u=s?i():o(!0);const d=s?"and":"or";for(;e[n]===d;){n++;const _=s?i():o(!0);s?u=u===!1||_===!1?!1:u===!0&&_===!0?!0:void 0:u=u===!0||_===!0?!0:u===!1&&_===!1?!1:void 0}return u},l=o(!1);return r&&n===e.length?l:void 0},ym=(e,t)=>{var o;const n=e.split(/\r?\n/u),r=n.map(l=>le(l).filter(s=>s.kind!=="comment").map(({text:s})=>s)),a=[...n],i=[];for(const[l,s]of r.entries()){const[u,d]=s;if(u==="if"||u==="static"&&d==="if")i.push({start:l,branches:[l],isStatic:u==="static"});else if(u==="else"||u==="elseif")(o=i.at(-1))==null||o.branches.push(l);else if(u==="endif"){const _=i.pop();if(!(_!=null&&_.isStatic))continue;const E=_.branches.map((R,D)=>{const m=r[R];return m[0]==="else"?[]:m.slice(D===0?2:1,-1)});if(!E.some(R=>R.some(D=>D.startsWith("LIBRARY_"))))continue;let g=-1,A=!1;for(const[R,D]of E.entries()){const m=r[_.branches[R]][0]==="else"?!0:vm(D,t);if(m===void 0){A=!0;break}if(m){g=R;break}}if(A){a[_.start]=a[_.start].replace(/^(\s*)static\s+/u,"$1");continue}for(const[R,D]of _.branches.entries()){if(a[D]="",R===g)continue;const m=_.branches[R+1]??l;for(let T=D+1;T<m;T++)n[T].trim()&&(a[T]=n[T].replace(/^(\s*)/u,"$1// "))}a[l]=""}}return a.join(`
`)};var Wi={exports:{}};Wi.exports;(function(e,t){(function(n,r,a){var i=t&&!t.nodeType&&t,o=e&&!e.nodeType&&e,l=i&&o&&typeof Ro=="object"&&Ro,s=o&&o.exports===i&&i;l&&(l.global===l||l.window===l||l.self===l)&&(n=l),a(i&&o?s?o.exports:i:n[r]={})})(Ro,"luaparse",function(n){n.version="0.3.1";var r,a,i,o,l,s=n.defaultOptions={wait:!1,comments:!0,scope:!1,locations:!1,ranges:!1,onCreateNode:null,onCreateScope:null,onDestroyScope:null,onLocalDeclaration:null,luaVersion:"5.1",encodingMode:"none"};function u(c,h){return h=h||0,c<128?String.fromCharCode(c):c<2048?String.fromCharCode(h|192|c>>6,h|128|c&63):c<65536?String.fromCharCode(h|224|c>>12,h|128|c>>6&63,h|128|c&63):c<1114112?String.fromCharCode(h|240|c>>18,h|128|c>>12&63,h|128|c>>6&63,h|128|c&63):null}function d(c,h){for(var P=c.toString(16);P.length<h;)P="0"+P;return P}function _(c){return function(h){var P=c.exec(h);if(!P)return h;B(null,v.invalidCodeUnit,d(P[0].charCodeAt(0),4).toUpperCase())}}var E={"pseudo-latin1":{fixup:_(/[^\x00-\xff]/),encodeByte:function(c){return c===null?"":String.fromCharCode(c)},encodeUTF8:function(c){return u(c)}},"x-user-defined":{fixup:_(/[^\x00-\x7f\uf780-\uf7ff]/),encodeByte:function(c){return c===null?"":c>=128?String.fromCharCode(c|63232):String.fromCharCode(c)},encodeUTF8:function(c){return u(c,63232)}},none:{discardStrings:!0,fixup:function(c){return c},encodeByte:function(c){return""},encodeUTF8:function(c){return""}}},g=1,A=2,R=4,D=8,m=16,T=32,p=64,y=128,N=256;n.tokenTypes={EOF:g,StringLiteral:A,Keyword:R,Identifier:D,NumericLiteral:m,Punctuator:T,BooleanLiteral:p,NilLiteral:y,VarargLiteral:N};var v=n.errors={unexpected:"unexpected %1 '%2' near '%3'",unexpectedEOF:"unexpected symbol near '<eof>'",expected:"'%1' expected near '%2'",expectedToken:"%1 expected near '%2'",unfinishedString:"unfinished string near '%1'",malformedNumber:"malformed number near '%1'",decimalEscapeTooLarge:"decimal escape too large near '%1'",invalidEscape:"invalid escape sequence near '%1'",hexadecimalDigitExpected:"hexadecimal digit expected near '%1'",braceExpected:"missing '%1' near '%2'",tooLargeCodepoint:"UTF-8 value too large near '%1'",unfinishedLongString:"unfinished long string (starting at line %1) near '%2'",unfinishedLongComment:"unfinished long comment (starting at line %1) near '%2'",ambiguousSyntax:"ambiguous syntax (function call x new statement) near '%1'",noLoopToBreak:"no loop to break near '%1'",labelAlreadyDefined:"label '%1' already defined on line %2",labelNotVisible:"no visible label '%1' for <goto>",gotoJumpInLocalScope:"<goto %1> jumps into the scope of local '%2'",cannotUseVararg:"cannot use '...' outside a vararg function near '%1'",invalidCodeUnit:"code unit U+%1 is not allowed in the current encoding mode"},O=n.ast={labelStatement:function(c){return{type:"LabelStatement",label:c}},breakStatement:function(){return{type:"BreakStatement"}},gotoStatement:function(c){return{type:"GotoStatement",label:c}},returnStatement:function(c){return{type:"ReturnStatement",arguments:c}},ifStatement:function(c){return{type:"IfStatement",clauses:c}},ifClause:function(c,h){return{type:"IfClause",condition:c,body:h}},elseifClause:function(c,h){return{type:"ElseifClause",condition:c,body:h}},elseClause:function(c){return{type:"ElseClause",body:c}},whileStatement:function(c,h){return{type:"WhileStatement",condition:c,body:h}},doStatement:function(c){return{type:"DoStatement",body:c}},repeatStatement:function(c,h){return{type:"RepeatStatement",condition:c,body:h}},localStatement:function(c,h){return{type:"LocalStatement",variables:c,init:h}},assignmentStatement:function(c,h){return{type:"AssignmentStatement",variables:c,init:h}},callStatement:function(c){return{type:"CallStatement",expression:c}},functionStatement:function(c,h,P,V){return{type:"FunctionDeclaration",identifier:c,isLocal:P,parameters:h,body:V}},forNumericStatement:function(c,h,P,V,ee){return{type:"ForNumericStatement",variable:c,start:h,end:P,step:V,body:ee}},forGenericStatement:function(c,h,P){return{type:"ForGenericStatement",variables:c,iterators:h,body:P}},chunk:function(c){return{type:"Chunk",body:c}},identifier:function(c){return{type:"Identifier",name:c}},literal:function(c,h,P){return c=c===A?"StringLiteral":c===m?"NumericLiteral":c===p?"BooleanLiteral":c===y?"NilLiteral":"VarargLiteral",{type:c,value:h,raw:P}},tableKey:function(c,h){return{type:"TableKey",key:c,value:h}},tableKeyString:function(c,h){return{type:"TableKeyString",key:c,value:h}},tableValue:function(c){return{type:"TableValue",value:c}},tableConstructorExpression:function(c){return{type:"TableConstructorExpression",fields:c}},binaryExpression:function(c,h,P){var V=c==="and"||c==="or"?"LogicalExpression":"BinaryExpression";return{type:V,operator:c,left:h,right:P}},unaryExpression:function(c,h){return{type:"UnaryExpression",operator:c,argument:h}},memberExpression:function(c,h,P){return{type:"MemberExpression",indexer:h,identifier:P,base:c}},indexExpression:function(c,h){return{type:"IndexExpression",base:c,index:h}},callExpression:function(c,h){return{type:"CallExpression",base:c,arguments:h}},tableCallExpression:function(c,h){return{type:"TableCallExpression",base:c,arguments:h}},stringCallExpression:function(c,h){return{type:"StringCallExpression",base:c,argument:h}},comment:function(c,h){return{type:"Comment",value:c,raw:h}}};function C(c){if(we){var h=dt.pop();h.complete(),h.bless(c)}return a.onCreateNode&&a.onCreateNode(c),c}var U=Array.prototype.slice,x=function(c,h){for(var P=0,V=c.length;P<V;++P)if(c[P]===h)return P;return-1};Array.prototype.indexOf&&(x=function(c,h){return c.indexOf(h)});function ne(c,h,P){for(var V=0,ee=c.length;V<ee;++V)if(c[V][h]===P)return V;return-1}function z(c){var h=U.call(arguments,1);return c=c.replace(/%(\d)/g,function(P,V){return""+h[V-1]||""}),c}var G=function(c){for(var h=U.call(arguments,1),P,V,ee=0,fe=h.length;ee<fe;++ee){P=h[ee];for(V in P)Object.prototype.hasOwnProperty.call(P,V)&&(c[V]=P[V])}return c};Object.assign&&(G=Object.assign),n.SyntaxError=SyntaxError;function b(c){return Object.create?Object.create(c,{line:{writable:!0,value:c.line},index:{writable:!0,value:c.index},column:{writable:!0,value:c.column}}):c}function B(c){var h=z.apply(null,U.call(arguments,1)),P,V;throw c===null||typeof c.line>"u"?(V=I-q+1,P=b(new SyntaxError(z("[%1:%2] %3",$,V,h))),P.index=I,P.line=$,P.column=V):(V=c.range[0]-c.lineStart,P=b(new SyntaxError(z("[%1:%2] %3",c.line,V,h))),P.line=c.line,P.index=c.range[0],P.column=V),P}function w(c){var h=r.slice(c.range[0],c.range[1]);return h||c.value}function k(c,h){B(h,v.expectedToken,c,w(h))}function M(c){var h=w(F);if(typeof c.type<"u"){var P;switch(c.type){case A:P="string";break;case R:P="keyword";break;case D:P="identifier";break;case m:P="number";break;case T:P="symbol";break;case p:P="boolean";break;case y:return B(c,v.unexpected,"symbol","nil",h);case g:return B(c,v.unexpectedEOF)}return B(c,v.unexpected,P,w(c),h)}return B(c,v.unexpected,"symbol",c,h)}var I,f,S,F,Y,j,$,q;n.lex=K;function K(){for(J();r.charCodeAt(I)===45&&r.charCodeAt(I+1)===45;)Ee(),J();if(I>=i)return{type:g,value:"<eof>",line:$,lineStart:q,range:[I,I]};var c=r.charCodeAt(I),h=r.charCodeAt(I+1);if(j=I,yt(c))return Q();switch(c){case 39:case 34:return de();case 48:case 49:case 50:case 51:case 52:case 53:case 54:case 55:case 56:case 57:return ue();case 46:return zt(h)?ue():h===46?r.charCodeAt(I+2)===46?ae():te(".."):te(".");case 61:return te(h===61?"==":"=");case 62:return o.bitwiseOperators&&h===62?te(">>"):te(h===61?">=":">");case 60:return o.bitwiseOperators&&h===60?te("<<"):te(h===61?"<=":"<");case 126:if(h===61)return te("~=");if(!o.bitwiseOperators)break;return te("~");case 58:return o.labels&&h===58?te("::"):te(":");case 91:return h===91||h===61?Te():te("[");case 47:return o.integerDivision&&h===47?te("//"):te("/");case 38:case 124:if(!o.bitwiseOperators)break;case 42:case 94:case 37:case 44:case 123:case 125:case 93:case 40:case 41:case 59:case 35:case 45:case 43:return te(r.charAt(I))}return M(r.charAt(I))}function H(){var c=r.charCodeAt(I),h=r.charCodeAt(I+1);return jt(c)?(c===10&&h===13&&++I,c===13&&h===10&&++I,++$,q=++I,!0):!1}function J(){for(;I<i;){var c=r.charCodeAt(I);if(xa(c))++I;else if(!H())break}}function Q(){for(var c,h;Pn(r.charCodeAt(++I)););return c=l.fixup(r.slice(j,I)),mo(c)?h=R:c==="true"||c==="false"?(h=p,c=c==="true"):c==="nil"?(h=y,c=null):h=D,{type:h,value:c,line:$,lineStart:q,range:[j,I]}}function te(c){return I+=c.length,{type:T,value:c,line:$,lineStart:q,range:[j,I]}}function ae(){return I+=3,{type:N,value:"...",line:$,lineStart:q,range:[j,I]}}function de(){for(var c=r.charCodeAt(I++),h=$,P=q,V=I,ee=l.discardStrings?null:"",fe;fe=r.charCodeAt(I++),c!==fe;)if((I>i||jt(fe))&&(ee+=r.slice(V,I-1),B(null,v.unfinishedString,r.slice(j,I-1))),fe===92){if(!l.discardStrings){var Ae=r.slice(V,I-1);ee+=l.fixup(Ae)}var xe=re();l.discardStrings||(ee+=xe),V=I}return l.discardStrings||(ee+=l.encodeByte(null),ee+=l.fixup(r.slice(V,I-1))),{type:A,value:ee,line:h,lineStart:P,lastLine:$,lastLineStart:q,range:[j,I]}}function Te(){var c=$,h=q,P=pe(!1);return P===!1&&B(f,v.expected,"[",w(f)),{type:A,value:l.discardStrings?null:l.fixup(P),line:c,lineStart:h,lastLine:$,lastLineStart:q,range:[j,I]}}function ue(){var c=r.charAt(I),h=r.charAt(I+1),P=c==="0"&&"xX".indexOf(h||null)>=0?ce():Z(),V=Ue(),ee=ye();return ee&&(V||P.hasFractionPart)&&B(null,v.malformedNumber,r.slice(j,I)),{type:m,value:P.value,line:$,lineStart:q,range:[j,I]}}function Ue(){if(o.imaginaryNumbers)return"iI".indexOf(r.charAt(I)||null)>=0?(++I,!0):!1}function ye(){if(o.integerSuffixes){if("uU".indexOf(r.charAt(I)||null)>=0)if(++I,"lL".indexOf(r.charAt(I)||null)>=0){if(++I,"lL".indexOf(r.charAt(I)||null)>=0)return++I,"ULL";B(null,v.malformedNumber,r.slice(j,I))}else B(null,v.malformedNumber,r.slice(j,I));else if("lL".indexOf(r.charAt(I)||null)>=0){if(++I,"lL".indexOf(r.charAt(I)||null)>=0)return++I,"LL";B(null,v.malformedNumber,r.slice(j,I))}}}function ce(){var c=0,h=1,P=1,V,ee,fe,Ae;for(Ae=I+=2,Ne(r.charCodeAt(I))||B(null,v.malformedNumber,r.slice(j,I));Ne(r.charCodeAt(I));)++I;V=parseInt(r.slice(Ae,I),16);var xe=!1;if(r.charAt(I)==="."){for(xe=!0,ee=++I;Ne(r.charCodeAt(I));)++I;c=r.slice(ee,I),c=ee===I?0:parseInt(c,16)/Math.pow(16,I-ee)}var wa=!1;if("pP".indexOf(r.charAt(I)||null)>=0){for(wa=!0,++I,"+-".indexOf(r.charAt(I)||null)>=0&&(P=r.charAt(I++)==="+"?1:-1),fe=I,zt(r.charCodeAt(I))||B(null,v.malformedNumber,r.slice(j,I));zt(r.charCodeAt(I));)++I;h=r.slice(fe,I),h=Math.pow(2,h*P)}return{value:(V+c)*h,hasFractionPart:xe||wa}}function Z(){for(;zt(r.charCodeAt(I));)++I;var c=!1;if(r.charAt(I)===".")for(c=!0,++I;zt(r.charCodeAt(I));)++I;var h=!1;if("eE".indexOf(r.charAt(I)||null)>=0)for(h=!0,++I,"+-".indexOf(r.charAt(I)||null)>=0&&++I,zt(r.charCodeAt(I))||B(null,v.malformedNumber,r.slice(j,I));zt(r.charCodeAt(I));)++I;return{value:parseFloat(r.slice(j,I)),hasFractionPart:c||h}}function ie(){var c=I++;for(r.charAt(I++)!=="{"&&B(null,v.braceExpected,"{","\\"+r.slice(c,I)),Ne(r.charCodeAt(I))||B(null,v.hexadecimalDigitExpected,"\\"+r.slice(c,I));r.charCodeAt(I)===48;)++I;for(var h=I;Ne(r.charCodeAt(I));)++I,I-h>6&&B(null,v.tooLargeCodepoint,"\\"+r.slice(c,I));var P=r.charAt(I++);P!=="}"&&(P==='"'||P==="'"?B(null,v.braceExpected,"}","\\"+r.slice(c,I--)):B(null,v.hexadecimalDigitExpected,"\\"+r.slice(c,I)));var V=parseInt(r.slice(h,I-1)||"0",16),ee="\\"+r.slice(c,I);return V>1114111&&B(null,v.tooLargeCodepoint,ee),l.encodeUTF8(V,ee)}function re(){var c=I;switch(r.charAt(I)){case"a":return++I,"\x07";case"n":return++I,`
`;case"r":return++I,"\r";case"t":return++I,"	";case"v":return++I,"\v";case"b":return++I,"\b";case"f":return++I,"\f";case"\r":case`
`:return H(),`
`;case"0":case"1":case"2":case"3":case"4":case"5":case"6":case"7":case"8":case"9":for(;zt(r.charCodeAt(I))&&I-c<3;)++I;var h=r.slice(c,I),P=parseInt(h,10);return P>255&&B(null,v.decimalEscapeTooLarge,"\\"+P),l.encodeByte(P,"\\"+h);case"z":if(o.skipWhitespaceEscape)return++I,J(),"";break;case"x":if(o.hexEscapes){if(Ne(r.charCodeAt(I+1))&&Ne(r.charCodeAt(I+2)))return I+=3,l.encodeByte(parseInt(r.slice(c+1,I),16),"\\"+r.slice(c,I));B(null,v.hexadecimalDigitExpected,"\\"+r.slice(c,I+2))}break;case"u":if(o.unicodeEscapes)return ie();break;case"\\":case'"':case"'":return r.charAt(I++)}return o.strictEscapes&&B(null,v.invalidEscape,"\\"+r.slice(c,I+1)),r.charAt(I++)}function Ee(){j=I,I+=2;var c=r.charAt(I),h="",P=!1,V=I,ee=q,fe=$;if(c==="["&&(h=pe(!0),h===!1?h=c:P=!0),!P){for(;I<i&&!jt(r.charCodeAt(I));)++I;a.comments&&(h=r.slice(V,I))}if(a.comments){var Ae=O.comment(h,r.slice(j,I));a.locations&&(Ae.loc={start:{line:fe,column:j-ee},end:{line:$,column:I-q}}),a.ranges&&(Ae.range=[j,I]),a.onCreateNode&&a.onCreateNode(Ae),Y.push(Ae)}}function pe(c){var h=0,P="",V=!1,ee,fe,Ae=$;for(++I;r.charAt(I+h)==="=";)++h;if(r.charAt(I+h)!=="[")return!1;for(I+=h+1,jt(r.charCodeAt(I))&&H(),fe=I;I<i;){for(;jt(r.charCodeAt(I));)H();if(ee=r.charAt(I++),ee==="]"){V=!0;for(var xe=0;xe<h;++xe)r.charAt(I+xe)!=="="&&(V=!1);r.charAt(I+h)!=="]"&&(V=!1)}if(V)return P+=r.slice(fe,I-1),I+=h+1,P}B(null,c?v.unfinishedLongComment:v.unfinishedLongString,Ae,"<eof>")}function se(){S=f,f=F,F=K()}function Ie(c){return c===f.value?(se(),!0):!1}function ge(c){c===f.value?se():B(f,v.expected,c,w(f))}function xa(c){return c===9||c===32||c===11||c===12}function jt(c){return c===10||c===13}function zt(c){return c>=48&&c<=57}function Ne(c){return c>=48&&c<=57||c>=97&&c<=102||c>=65&&c<=70}function yt(c){return!!(c>=65&&c<=90||c>=97&&c<=122||c===95||o.extendedIdentifiers&&c>=128)}function Pn(c){return!!(c>=65&&c<=90||c>=97&&c<=122||c===95||c>=48&&c<=57||o.extendedIdentifiers&&c>=128)}function mo(c){switch(c.length){case 2:return c==="do"||c==="if"||c==="in"||c==="or";case 3:return c==="and"||c==="end"||c==="for"||c==="not";case 4:return c==="else"||c==="then"?!0:o.labels&&!o.contextualGoto?c==="goto":!1;case 5:return c==="break"||c==="local"||c==="until"||c==="while";case 6:return c==="elseif"||c==="repeat"||c==="return";case 8:return c==="function"}return!1}function Fr(c){return T===c.type?"#-~".indexOf(c.value)>=0:R===c.type?c.value==="not":!1}function ZE(c){if(g===c.type)return!0;if(R!==c.type)return!1;switch(c.value){case"else":case"elseif":case"end":case"until":return!0;default:return!1}}var Fn,Zn,Ga;function Nt(){var c=Fn[Zn++].slice();Fn.push(c),a.onCreateScope&&a.onCreateScope()}function bt(){Fn.pop(),--Zn,a.onDestroyScope&&a.onDestroyScope()}function po(c){a.onLocalDeclaration&&a.onLocalDeclaration(c),x(Fn[Zn],c)===-1&&Fn[Zn].push(c)}function Ur(c){po(c.name),br(c,!0)}function br(c,h){!h&&ne(Ga,"name",c.name)===-1&&Ga.push(c),c.isLocal=h}function go(c){return x(Fn[Zn],c)!==-1}var dt=[],we;function Vt(){return new Ya(f)}function Ya(c){a.locations&&(this.loc={start:{line:c.line,column:c.range[0]-c.lineStart},end:{line:0,column:0}}),a.ranges&&(this.range=[c.range[0],0])}Ya.prototype.complete=function(){a.locations&&(this.loc.end.line=S.lastLine||S.line,this.loc.end.column=S.range[1]-(S.lastLineStart||S.lineStart)),a.ranges&&(this.range[1]=S.range[1])},Ya.prototype.bless=function(c){if(this.loc){var h=this.loc;c.loc={start:{line:h.start.line,column:h.start.column},end:{line:h.end.line,column:h.end.column}}}this.range&&(c.range=[this.range[0],this.range[1]])};function er(){we&&dt.push(Vt())}function at(c){we&&dt.push(c)}function Jt(){this.scopes=[],this.pendingGotos=[]}Jt.prototype.isInLoop=function(){for(var c=this.scopes.length;c-- >0;)if(this.scopes[c].isLoop)return!0;return!1},Jt.prototype.pushScope=function(c){var h={labels:{},locals:[],deferredGotos:[],isLoop:!!c};this.scopes.push(h)},Jt.prototype.popScope=function(){for(var c=0;c<this.pendingGotos.length;++c){var h=this.pendingGotos[c];h.maxDepth>=this.scopes.length&&--h.maxDepth<=0&&B(h.token,v.labelNotVisible,h.target)}this.scopes.pop()},Jt.prototype.addGoto=function(c,h){for(var P=[],V=0;V<this.scopes.length;++V){var ee=this.scopes[V];if(P.push(ee.locals.length),Object.prototype.hasOwnProperty.call(ee.labels,c))return}this.pendingGotos.push({maxDepth:this.scopes.length,target:c,token:h,localCounts:P})},Jt.prototype.addLabel=function(c,h){var P=this.currentScope();if(Object.prototype.hasOwnProperty.call(P.labels,c))B(h,v.labelAlreadyDefined,c,P.labels[c].line);else{for(var V=[],ee=0;ee<this.pendingGotos.length;++ee){var fe=this.pendingGotos[ee];if(fe.maxDepth>=this.scopes.length&&fe.target===c){fe.localCounts[this.scopes.length-1]<P.locals.length&&P.deferredGotos.push(fe);continue}V.push(fe)}this.pendingGotos=V}P.labels[c]={localCount:P.locals.length,line:h.line}},Jt.prototype.addLocal=function(c,h){this.currentScope().locals.push({name:c,token:h})},Jt.prototype.currentScope=function(){return this.scopes[this.scopes.length-1]},Jt.prototype.raiseDeferredErrors=function(){for(var c=this.currentScope(),h=c.deferredGotos,P=0;P<h.length;++P){var V=h[P];B(V.token,v.gotoJumpInLocalScope,V.target,c.locals[V.localCounts[this.scopes.length-1]].name)}};function sn(){this.level=0,this.loopLevels=[]}sn.prototype.isInLoop=function(){return!!this.loopLevels.length},sn.prototype.pushScope=function(c){++this.level,c&&this.loopLevels.push(this.level)},sn.prototype.popScope=function(){var c=this.loopLevels,h=c.length;h&&c[h-1]===this.level&&c.pop(),--this.level},sn.prototype.addGoto=sn.prototype.addLabel=function(){throw new Error("This should never happen")},sn.prototype.addLocal=sn.prototype.raiseDeferredErrors=function(){};function _u(){return o.labels?new Jt:new sn}function ef(){se(),er(),a.scope&&Nt();var c=_u();c.allowVararg=!0,c.pushScope();var h=xt(c);return c.popScope(),a.scope&&bt(),g!==f.type&&M(f),we&&!h.length&&(S=f),C(O.chunk(h))}function xt(c){for(var h=[],P;!ZE(f);){if(f.value==="return"||!o.relaxedBreak&&f.value==="break"){h.push(Eu(c));break}P=Eu(c),Ie(";"),P&&h.push(P)}return h}function Eu(c){if(er(),T===f.type&&Ie("::"))return tf(c);if(o.emptyStatement&&Ie(";")){we&&dt.pop();return}if(c.raiseDeferredErrors(),R===f.type)switch(f.value){case"local":return se(),cf(c);case"if":return se(),sf(c);case"return":return se(),lf(c);case"function":se();var h=_f();return Ao(h);case"while":return se(),af(c);case"for":return se(),uf(c);case"repeat":return se(),of(c);case"break":return se(),c.isInLoop()||B(f,v.noLoopToBreak,f.value),nf();case"do":return se(),rf(c);case"goto":return se(),fu(c)}return o.contextualGoto&&f.type===D&&f.value==="goto"&&F.type===D&&F.value!=="goto"?(se(),fu(c)):(we&&dt.pop(),df(c))}function tf(c){var h=f,P=qe();return a.scope&&(po("::"+h.value+"::"),br(P,!0)),ge("::"),c.addLabel(h.value,h),C(O.labelStatement(P))}function nf(){return C(O.breakStatement())}function fu(c){var h=f.value,P=S,V=qe();return c.addGoto(h,P),C(O.gotoStatement(V))}function rf(c){a.scope&&Nt(),c.pushScope();var h=xt(c);return c.popScope(),a.scope&&bt(),ge("end"),C(O.doStatement(h))}function af(c){var h=be(c);ge("do"),a.scope&&Nt(),c.pushScope(!0);var P=xt(c);return c.popScope(),a.scope&&bt(),ge("end"),C(O.whileStatement(h,P))}function of(c){a.scope&&Nt(),c.pushScope(!0);var h=xt(c);ge("until"),c.raiseDeferredErrors();var P=be(c);return c.popScope(),a.scope&&bt(),C(O.repeatStatement(P,h))}function lf(c){var h=[];if(f.value!=="end"){var P=ka(c);for(P!=null&&h.push(P);Ie(",");)P=be(c),h.push(P);Ie(";")}return C(O.returnStatement(h))}function sf(c){var h=[],P,V,ee;for(we&&(ee=dt[dt.length-1],dt.push(ee)),P=be(c),ge("then"),a.scope&&Nt(),c.pushScope(),V=xt(c),c.popScope(),a.scope&&bt(),h.push(C(O.ifClause(P,V))),we&&(ee=Vt());Ie("elseif");)at(ee),P=be(c),ge("then"),a.scope&&Nt(),c.pushScope(),V=xt(c),c.popScope(),a.scope&&bt(),h.push(C(O.elseifClause(P,V))),we&&(ee=Vt());return Ie("else")&&(we&&(ee=new Ya(S),dt.push(ee)),a.scope&&Nt(),c.pushScope(),V=xt(c),c.popScope(),a.scope&&bt(),h.push(C(O.elseClause(V)))),ge("end"),C(O.ifStatement(h))}function uf(c){var h=qe(),P;if(a.scope&&(Nt(),Ur(h)),Ie("=")){var V=be(c);ge(",");var ee=be(c),fe=Ie(",")?be(c):null;return ge("do"),c.pushScope(!0),P=xt(c),c.popScope(),ge("end"),a.scope&&bt(),C(O.forNumericStatement(h,V,ee,fe,P))}else{for(var Ae=[h];Ie(",");)h=qe(),a.scope&&Ur(h),Ae.push(h);ge("in");var xe=[];do{var wa=be(c);xe.push(wa)}while(Ie(","));return ge("do"),c.pushScope(!0),P=xt(c),c.popScope(),ge("end"),a.scope&&bt(),C(O.forGenericStatement(Ae,xe,P))}}function cf(c){var h,P=S;if(D===f.type){var V=[],ee=[];do h=qe(),V.push(h),c.addLocal(h.name,P);while(Ie(","));if(Ie("="))do{var fe=be(c);ee.push(fe)}while(Ie(","));if(a.scope)for(var Ae=0,xe=V.length;Ae<xe;++Ae)Ur(V[Ae]);return C(O.localStatement(V,ee))}if(Ie("function"))return h=qe(),c.addLocal(h.name,P),a.scope&&(Ur(h),Nt()),Ao(h,!0);k("<name>",f)}function df(c){var h,P,V,ee,fe,Ae=[];we&&(P=Vt());do{if(we&&(h=Vt()),D===f.type)fe=f.value,ee=qe(),a.scope&&br(ee,go(fe)),V=!0;else if(f.value==="(")se(),ee=be(c),ge(")"),V=!1;else return M(f);e:for(;;){switch(A===f.type?'"':f.value){case".":case"[":V=!0;break;case":":case"(":case"{":case'"':V=null;break;default:break e}ee=Iu(ee,h,c)}if(Ae.push(ee),f.value!==",")break;if(!V)return M(f);se()}while(!0);if(Ae.length===1&&V===null)return at(h),C(O.callStatement(Ae[0]));if(!V)return M(f);ge("=");var xe=[];do xe.push(be(c));while(Ie(","));return at(P),C(O.assignmentStatement(Ae,xe))}function qe(){er();var c=f.value;return D!==f.type&&k("<name>",f),se(),C(O.identifier(c))}function Ao(c,h){var P=_u();P.pushScope();var V=[];if(ge("("),!Ie(")"))for(;;){if(D===f.type){var ee=qe();if(a.scope&&Ur(ee),V.push(ee),Ie(","))continue}else N===f.type?(P.allowVararg=!0,V.push(Lo(P))):k("<name> or '...'",f);ge(")");break}var fe=xt(P);return P.popScope(),ge("end"),a.scope&&bt(),h=h||!1,C(O.functionStatement(c,V,h,fe))}function _f(){var c,h,P;for(we&&(P=Vt()),c=qe(),a.scope&&(br(c,go(c.name)),Nt());Ie(".");)at(P),h=qe(),c=C(O.memberExpression(c,".",h));return Ie(":")&&(at(P),h=qe(),c=C(O.memberExpression(c,":",h)),a.scope&&po("self")),c}function Tu(c){for(var h=[],P,V;;){if(er(),T===f.type&&Ie("["))P=be(c),ge("]"),ge("="),V=be(c),h.push(C(O.tableKey(P,V)));else if(D===f.type)F.value==="="?(P=qe(),se(),V=be(c),h.push(C(O.tableKeyString(P,V)))):(V=be(c),h.push(C(O.tableValue(V))));else{if((V=ka(c))==null){dt.pop();break}h.push(C(O.tableValue(V)))}if(",;".indexOf(f.value)>=0){se();continue}break}return ge("}"),C(O.tableConstructorExpression(h))}function ka(c){var h=ho(0,c);return h}function be(c){var h=ka(c);if(h==null)k("<expression>",f);else return h}function Ef(c){var h=c.charCodeAt(0),P=c.length;if(P===1)switch(h){case 94:return 12;case 42:case 47:case 37:return 10;case 43:case 45:return 9;case 38:return 6;case 126:return 5;case 124:return 4;case 60:case 62:return 3}else if(P===2)switch(h){case 47:return 10;case 46:return 8;case 60:case 62:return c==="<<"||c===">>"?7:3;case 61:case 126:return 3;case 111:return 1}else if(h===97&&c==="and")return 2;return 0}function ho(c,h){var P=f.value,V,ee;if(we&&(ee=Vt()),Fr(f)){er(),se();var fe=ho(10,h);fe==null&&k("<expression>",f),V=C(O.unaryExpression(P,fe))}if(V==null&&(V=Lo(h),V==null&&(V=ff(h))),V==null)return null;for(var Ae;P=f.value,Ae=T===f.type||R===f.type?Ef(P):0,!(Ae===0||Ae<=c);){(P==="^"||P==="..")&&--Ae,se();var xe=ho(Ae,h);xe==null&&k("<expression>",f),we&&dt.push(ee),V=C(O.binaryExpression(P,V,xe))}return V}function Iu(c,h,P){var V,ee;if(T===f.type)switch(f.value){case"[":return at(h),se(),V=be(P),ge("]"),C(O.indexExpression(c,V));case".":return at(h),se(),ee=qe(),C(O.memberExpression(c,".",ee));case":":return at(h),se(),ee=qe(),c=C(O.memberExpression(c,":",ee)),at(h),So(c,P);case"(":case"{":return at(h),So(c,P)}else if(A===f.type)return at(h),So(c,P);return null}function ff(c){var h,P,V;if(we&&(V=Vt()),D===f.type)P=f.value,h=qe(),a.scope&&br(h,go(P));else if(Ie("("))h=be(c),ge(")");else return null;for(;;){var ee=Iu(h,V,c);if(ee===null)break;h=ee}return h}function So(c,h){if(T===f.type)switch(f.value){case"(":o.emptyStatement||f.line!==S.line&&B(null,v.ambiguousSyntax,f.value),se();var P=[],V=ka(h);for(V!=null&&P.push(V);Ie(",");)V=be(h),P.push(V);return ge(")"),C(O.callExpression(c,P));case"{":er(),se();var ee=Tu(h);return C(O.tableCallExpression(c,ee))}else if(A===f.type)return C(O.stringCallExpression(c,Lo(h)));k("function arguments",f)}function Lo(c){var h=A|m|p|y|N,P=f.value,V=f.type,ee;if(we&&(ee=Vt()),V===N&&!c.allowVararg&&B(f,v.cannotUseVararg,f.value),V&h){at(ee);var fe=r.slice(f.range[0],f.range[1]);return se(),C(O.literal(V,P,fe))}else{if(R===V&&P==="function")return at(ee),se(),a.scope&&Nt(),Ao(null);if(Ie("{"))return at(ee),Tu(c)}}n.parse=Tf;var mu={"5.1":{},"5.2":{labels:!0,emptyStatement:!0,hexEscapes:!0,skipWhitespaceEscape:!0,strictEscapes:!0,relaxedBreak:!0},"5.3":{labels:!0,emptyStatement:!0,hexEscapes:!0,skipWhitespaceEscape:!0,strictEscapes:!0,unicodeEscapes:!0,bitwiseOperators:!0,integerDivision:!0,relaxedBreak:!0},LuaJIT:{labels:!0,contextualGoto:!0,hexEscapes:!0,skipWhitespaceEscape:!0,strictEscapes:!0,unicodeEscapes:!0,imaginaryNumbers:!0,integerSuffixes:!0}};function Tf(c,h){if(typeof h>"u"&&typeof c=="object"&&(h=c,c=void 0),h||(h={}),r=c||"",a=G({},s,h),I=0,$=1,q=0,i=r.length,Fn=[[]],Zn=0,Ga=[],dt=[],!Object.prototype.hasOwnProperty.call(mu,a.luaVersion))throw new Error(z("Lua version '%1' not supported",a.luaVersion));if(o=G({},mu[a.luaVersion]),a.extendedIdentifiers!==void 0&&(o.extendedIdentifiers=!!a.extendedIdentifiers),!Object.prototype.hasOwnProperty.call(E,a.encodingMode))throw new Error(z("Encoding mode '%1' not supported",a.encodingMode));return l=E[a.encodingMode],a.comments&&(Y=[]),a.wait?n:gu()}n.write=pu;function pu(c){return r+=String(c),i=r.length,n}n.end=gu;function gu(c){typeof c<"u"&&pu(c),r&&r.substr(0,2)==="#!"&&(r=r.replace(/^.*/,function(P){return P.replace(/./g," ")})),i=r.length,we=a.locations||a.ranges,F=K();var h=ef();if(a.comments&&(h.comments=Y),a.scope&&(h.globals=Ga),dt.length>0)throw new Error("Location tracking failed. This is most likely a bug in luaparse");return h}})})(Wi,Wi.exports);var Nm=Wi.exports;const ME=id(Nm),Yc=e=>{try{return ME.parse(e,{luaVersion:"5.3"}),[]}catch(t){const n=t;return[`Lua syntax error at line ${n.line??1}: ${n.message??"unexpected token"}`]}},PE=(e,t={},n=[])=>{const r=pm([...e,...n]).map(d=>{const _=iu(d.code);return{code:au(_.code),diagnostics:[...d.diagnostics,..._.diagnostics]}}),a=new Set,i=r.map(({code:d})=>Ji(d));for(const d of i)for(const _ of d.children){if(_.kind!=="library")continue;const E=le(_.header).filter(R=>R.kind!=="comment"),g=E.findIndex(({text:R})=>R==="library"),A=E[g+1];(A==null?void 0:A.kind)==="word"&&a.add(A.text)}const o=r.map(({code:d})=>ym(d,a)),l=new Set(o.flatMap(d=>le(d).filter(({kind:_,text:E})=>_==="word"&&E.startsWith("LIBRARY_")).map(({text:_})=>_))),s=o.map((d,_)=>d===r[_].code?i[_]:Ji(d)),u=fm(s,{...t,referencedLibraryFlags:l});return e.map((d,_)=>{const E=s[_],g=E.source;if(E.diagnostics.unshift(...r[_].diagnostics),E.diagnostics.push(...Rm(E)),!Em(E)&&E.diagnostics.length===0&&E.diagnostics.push("Unsupported source construct; conversion was not applied."),E.diagnostics.length)return{code:d,processor:"unsupported",diagnostics:E.diagnostics,fatalDiagnostics:E.diagnostics};if(E.children.some(({kind:D})=>["library","scope","globals","function","method","struct","module","interface","novjass"].includes(D))){const D=u(E);if(D.diagnostics.length>E.diagnostics.length)return{code:d,processor:"unsupported",diagnostics:D.diagnostics,fatalDiagnostics:D.diagnostics};const m=Oc(Mc(D.code)),T=Yc(m);return{code:m,processor:"ast",diagnostics:[...D.diagnostics,...T],fatalDiagnostics:T}}if(!om(g)){const D=["Unsupported source construct; conversion was not applied."];return{code:d,processor:"unsupported",diagnostics:D,fatalDiagnostics:D}}const A=Oc(Mc(Or(g,t))),R=Yc(A);return{code:A,processor:"line",diagnostics:R,fatalDiagnostics:R}})},Dm=(e,t={},n=[])=>PE([e],t,n)[0],FE="--Conversion by vJass2Lua",qr=e=>e.trimEnd().split(`
`).at(-1)===FE,Om=(e,{spacing:t,config:n},r=[])=>PE(e,{spacing:t,useAlias:n.useAlias,commentDebug:n.commentDebug,deleteNatives:n.deleteNatives,avoidRepeatUntil:n.avoidRepeatUntil,exportPublicApis:n.exportPublicApis,preserveAssignmentAlignment:n.preserveAssignmentAlignment,includeEmmy:n.includeEmmy},r).map(a=>{var i;return(i=a.fatalDiagnostics)!=null&&i.length?a:{...a,code:Cm(a.code,n)}}),Cm=(e,t)=>{let n=e;return(t.deleteComments||t.includeEmmy===!1)&&(n=le(n,"lua").filter(r=>r.kind!=="comment"?!1:r.text.startsWith("---@")?t.includeEmmy===!1:t.deleteComments).reduceRight((r,{start:a,end:i})=>{for(;r[a-1]===" "||r[a-1]==="	";)a--;return r.slice(0,a)+r.slice(i)},n)),t.shouldDeleteLineBreaks&&(n=n.split(`
`).filter(r=>r.trim()).join(`
`)),t.includeWatermark!==!1&&(n+=`
`+FE),n},rs=e=>[...new Set((e??[]).flatMap(t=>[...t.matchAll(/line\s+(\d+)/gi)].map(n=>Number(n[1]))))],Bm=(e,t)=>(e==null?void 0:e.replace(/\r\n?/gu,`
`))===t.replace(/\r\n?/gu,`
`),Mm=()=>{const[e,t]=W.useState(4),[n,r]=W.useState(kI),[a,i]=W.useState(""),[o,l]=W.useState("jass"),[s,u]=W.useState([{id:"tab-1",name:"Untitled 1",source:"",language:"jass"}]),[d,_]=W.useState("tab-1"),[E,g]=W.useState(),[A,R]=W.useState("automatic"),D=W.useRef(d);D.current=d;const m=W.useRef(2),T=W.useRef(1),p=W.useRef(new Map),y=(H,J)=>{const Q=p.current.get(H);if(Q)return Q;const te=J??`${H}-auto-lua-${T.current++}`;return p.current.set(H,te),te},N=H=>p.current.get(H),v=H=>p.current.delete(H),O=H=>{i(H);const J=qr(H),Q=J?void 0:ns(H);u(te=>te.map(ae=>ae.id===D.current?ae.source===H?ae:{...ae,source:H,conversionErrors:void 0,name:ae.customName?ae.name:Q??(J?ae.name:`Untitled ${ae.id.slice(4)}`)}:ae))},C=H=>{l(H),u(J=>J.map(Q=>Q.id===D.current?{...Q,language:H}:Q))},U=H=>{var te;const J=s.find(ae=>ae.id===H);if(!J)return;if(J.language==="lua"){g(H);return}_(H),i(J.source),l(J.language);const Q=s.find(ae=>ae.sourceTabId===J.id&&ae.name===J.name);I(J.language==="jass"&&!!J.source.trim()&&!Bm(Q==null?void 0:Q.sourceSnapshot,J.source)),Y(void 0),K((te=J.conversionErrors)!=null&&te.length?{kind:"error",message:J.conversionErrors.join(`
`),lines:rs(J.conversionErrors)}:{kind:"idle",message:""})},x=H=>{s.some(J=>J.id===H&&J.language==="lua")&&g(H)},ne=(H="")=>{const J=m.current++;return{id:`tab-${J}`,name:ns(H)??`Untitled ${J}`,source:H,language:"jass"}},z=()=>{const H=ne();u(J=>[...J,H]),_(H.id),i(""),l("jass"),I(!1)},G=H=>{const J=s.filter(ue=>H.includes(ue.id)),Q=s.filter(ue=>!H.includes(ue.id));let te;if(!Q.some(ue=>ue.language==="jass")){const ue=J.find(Ue=>Ue.language==="jass");ue&&(te={...ue,source:"",sourceSnapshot:void 0,conversionErrors:void 0},Q.push(te))}Q.length||Q.push(ne());const ae=Q.find(ue=>ue.id===d),de=s.findIndex(ue=>ue.id===d),Te=ae??(H.includes(d)&&te?te:Q[Math.min(Math.max(0,de-1),Q.length-1)]);k(Q,Te.id),ae||(I(Te.language==="jass"&&!!Te.source.trim()),Y(void 0),K({kind:"idle",message:""}))},b=H=>G([H]),B=H=>G(s.filter(J=>J.language===H).map(J=>J.id)),w=(H,J)=>{u(Q=>Q.map(te=>te.id===H&&te.language==="jass"?{...te,name:J,customName:!0}:te))},k=(H,J=d)=>{u(H);const Q=H.find(te=>te.id===J);if((Q==null?void 0:Q.language)==="lua"){g(Q.id);return}Q&&(_(Q.id),i(Q.source),l(Q.language))},[M,I]=W.useState(!1),[f,S]=W.useState([]),[F,Y]=W.useState(),j=W.useRef(!1),$=W.useRef(""),[q,K]=W.useState({kind:"idle",message:""});return{spacing:e,setSpacing:t,config:n,setConfig:r,codeInput:a,setCodeInput:O,sourceLanguage:o,setSourceLanguage:C,tabs:s,activeTabId:d,activeLuaTabId:E,conversionMode:A,setConversionMode:R,getAutoOutputId:y,findAutoOutputId:N,beginAutoOutputSession:v,activateTab:U,activateLuaTab:x,addTab:z,createTab:ne,closeTab:b,closeTabGroup:B,renameTab:w,setTabs:k,needsConversion:M,setNeedsConversion:I,missingDependencies:f,setMissingDependencies:S,focusLine:F,setFocusLine:Y,isConverted:j,prevText:$,status:q,setStatus:K}},Mn=Zt.createContext(null);var Je=Uint8Array,Tt=Uint16Array,ou=Int32Array,lu=new Je([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),su=new Je([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),kc=new Je([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),UE=function(e,t){for(var n=new Tt(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var a=new ou(n[30]),r=1;r<30;++r)for(var i=n[r];i<n[r+1];++i)a[i]=i-n[r]<<5|r;return{b:n,r:a}},bE=UE(lu,2),Pm=bE.b,as=bE.r;Pm[28]=258,as[258]=28;var Fm=UE(su,0),wc=Fm.r,is=new Tt(32768);for(var Re=0;Re<32768;++Re){var cn=(Re&43690)>>1|(Re&21845)<<1;cn=(cn&52428)>>2|(cn&13107)<<2,cn=(cn&61680)>>4|(cn&3855)<<4,is[Re]=((cn&65280)>>8|(cn&255)<<8)>>1}var ca=function(e,t,n){for(var r=e.length,a=0,i=new Tt(t);a<r;++a)e[a]&&++i[e[a]-1];var o=new Tt(t);for(a=1;a<t;++a)o[a]=o[a-1]+i[a-1]<<1;var l;if(n){l=new Tt(1<<t);var s=15-t;for(a=0;a<r;++a)if(e[a])for(var u=a<<4|e[a],d=t-e[a],_=o[e[a]-1]++<<d,E=_|(1<<d)-1;_<=E;++_)l[is[_]>>s]=u}else for(l=new Tt(r),a=0;a<r;++a)e[a]&&(l[a]=is[o[e[a]-1]++]>>15-e[a]);return l},Xn=new Je(288);for(var Re=0;Re<144;++Re)Xn[Re]=8;for(var Re=144;Re<256;++Re)Xn[Re]=9;for(var Re=256;Re<280;++Re)Xn[Re]=7;for(var Re=280;Re<288;++Re)Xn[Re]=8;var $i=new Je(32);for(var Re=0;Re<32;++Re)$i[Re]=5;var Um=ca(Xn,9,0),bm=ca($i,5,0),xE=function(e){return(e+7)/8|0},GE=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new Je(e.subarray(t,n))},xm=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Cr=function(e,t,n){var r=new Error(t||xm[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,Cr),!n)throw r;return r},Wt=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8},Vr=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8,e[r+2]|=n>>16},el=function(e,t){for(var n=[],r=0;r<e.length;++r)e[r]&&n.push({s:r,f:e[r]});var a=n.length,i=n.slice();if(a<=1){var o=a&&n[0].s,l=new Je(o+1);return l[o]=1,{t:l,l:1}}n.sort(function(v,O){return v.f-O.f}),n.push({s:-1,f:25001});var s=n[0],u=n[1],d=0,_=1,E=2;for(n[0]={s:-1,f:s.f+u.f,l:s,r:u};_!=a-1;)s=n[n[d].f<n[E].f?d++:E++],u=n[d!=_&&n[d].f<n[E].f?d++:E++],n[_++]={s:-1,f:s.f+u.f,l:s,r:u};for(var g=i[0].s,r=1;r<a;++r)i[r].s>g&&(g=i[r].s);var A=new Tt(g+1),R=os(n[_-1],A,0);if(R>t){var r=0,D=0,m=R-t,T=1<<m;for(i.sort(function(O,C){return A[C.s]-A[O.s]||O.f-C.f});r<a;++r){var p=i[r].s;if(A[p]>t)D+=T-(1<<R-A[p]),A[p]=t;else break}for(D>>=m;D>0;){var y=i[r].s;A[y]<t?D-=1<<t-A[y]++-1:++r}for(;r>=0&&D;--r){var N=i[r].s;A[N]==t&&(--A[N],++D)}R=t}return{t:new Je(A),l:R}},os=function(e,t,n){return e.s==-1?Math.max(os(e.l,t,n+1),os(e.r,t,n+1)):t[e.s]=n},Hc=function(e){for(var t=e.length;t&&!e[--t];);for(var n=new Tt(++t),r=0,a=e[0],i=1,o=function(s){n[r++]=s},l=1;l<=t;++l)if(e[l]==a&&l!=t)++i;else{if(!a&&i>2){for(;i>138;i-=138)o(32754);i>2&&(o(i>10?i-11<<5|28690:i-3<<5|12305),i=0)}else if(i>3){for(o(a),--i;i>6;i-=6)o(8304);i>2&&(o(i-3<<5|8208),i=0)}for(;i--;)o(a);i=1,a=e[l]}return{c:n.subarray(0,r),n:t}},Jr=function(e,t){for(var n=0,r=0;r<t.length;++r)n+=e[r]*t[r];return n},YE=function(e,t,n){var r=n.length,a=xE(t+2);e[a]=r,e[a+1]=r>>8,e[a+2]=e[a]^255,e[a+3]=e[a+1]^255;for(var i=0;i<r;++i)e[a+i+4]=n[i];return(a+4+r)*8},jc=function(e,t,n,r,a,i,o,l,s,u,d){Wt(t,d++,n),++a[256];for(var _=el(a,15),E=_.t,g=_.l,A=el(i,15),R=A.t,D=A.l,m=Hc(E),T=m.c,p=m.n,y=Hc(R),N=y.c,v=y.n,O=new Tt(19),C=0;C<T.length;++C)++O[T[C]&31];for(var C=0;C<N.length;++C)++O[N[C]&31];for(var U=el(O,7),x=U.t,ne=U.l,z=19;z>4&&!x[kc[z-1]];--z);var G=u+5<<3,b=Jr(a,Xn)+Jr(i,$i)+o,B=Jr(a,E)+Jr(i,R)+o+14+3*z+Jr(O,x)+2*O[16]+3*O[17]+7*O[18];if(s>=0&&G<=b&&G<=B)return YE(t,d,e.subarray(s,s+u));var w,k,M,I;if(Wt(t,d,1+(B<b)),d+=2,B<b){w=ca(E,g,0),k=E,M=ca(R,D,0),I=R;var f=ca(x,ne,0);Wt(t,d,p-257),Wt(t,d+5,v-1),Wt(t,d+10,z-4),d+=14;for(var C=0;C<z;++C)Wt(t,d+3*C,x[kc[C]]);d+=3*z;for(var S=[T,N],F=0;F<2;++F)for(var Y=S[F],C=0;C<Y.length;++C){var j=Y[C]&31;Wt(t,d,f[j]),d+=x[j],j>15&&(Wt(t,d,Y[C]>>5&127),d+=Y[C]>>12)}}else w=Um,k=Xn,M=bm,I=$i;for(var C=0;C<l;++C){var $=r[C];if($>255){var j=$>>18&31;Vr(t,d,w[j+257]),d+=k[j+257],j>7&&(Wt(t,d,$>>23&31),d+=lu[j]);var q=$&31;Vr(t,d,M[q]),d+=I[q],q>3&&(Vr(t,d,$>>5&8191),d+=su[q])}else Vr(t,d,w[$]),d+=k[$]}return Vr(t,d,w[256]),d+k[256]},Gm=new ou([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Ym=new Je(0),km=function(e,t,n,r,a,i){var o=i.z==null?e.length:i.z,l=new Je(r+o+5*(1+Math.ceil(o/7e3))+a),s=l.subarray(r,l.length-a),u=i.l,d=(i.r||0)&7,_=i.w||0;if(t){d&&(s[0]=i.r>>3);for(var E=Gm[t-1],g=E>>13,A=E&8191,R=(1<<n)-1,D=i.p||new Tt(32768),m=i.h||new Tt(R+1),T=Math.ceil(n/3),p=2*T,y=function(ue){return(e[ue]^e[ue+1]<<T^e[ue+2]<<p)&R},N=new ou(25e3),v=new Tt(288),O=new Tt(32),C=0,U=0,x=i.i||0,ne=0,z=_;x+2<o;++x){var G=y(x),b=x&32767,B=m[G];if(D[b]=B,m[G]=b,_<=x){var w=o-x;if((C>7e3||ne>24576)&&(w>423||!u)){d=jc(e,s,0,N,v,O,U,ne,z,x-z,d),ne=C=U=0,z=x;for(var k=0;k<286;++k)v[k]=0;for(var k=0;k<30;++k)O[k]=0}var M=2,I=0,f=A,S=b-B&32767;if(w>2&&G==y(x-S))for(var F=Math.min(g,w)-1,Y=Math.min(32767,x),j=Math.min(258,w);S<=Y&&--f&&b!=B;){if(e[x+M]==e[x+M-S]){for(var $=0;$<j&&e[x+$]==e[x+$-S];++$);if($>M){if(M=$,I=S,$>F)break;for(var q=Math.min(S,$-2),K=0,k=0;k<q;++k){var H=x-S+k&32767,J=D[H],Q=H-J&32767;Q>K&&(K=Q,B=H)}}}b=B,B=D[b],S+=b-B&32767}if(I){N[ne++]=268435456|as[M]<<18|wc[I];var te=as[M]&31,ae=wc[I]&31;U+=lu[te]+su[ae],++v[257+te],++O[ae],_=x+M,++C}else N[ne++]=e[x],++v[e[x]]}}for(x=Math.max(x,_);x<o;++x)N[ne++]=e[x],++v[e[x]];d=jc(e,s,u,N,v,O,U,ne,z,x-z,d),u||(i.r=d&7|s[d/8|0]<<3,d-=7,i.h=m,i.p=D,i.i=x)}else{for(var de=Math.max(o,_+u),x=_;x<de;x+=65535){var Te=x+65535;Te>=o&&(s[d/8|0]=u,Te=o),d=YE(s,d+1,e.subarray(x,Te))}i.i=o}return GE(l,0,r+xE(d)+a)},wm=function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var n=t,r=9;--r;)n=(n&1&&-306674912)^n>>>1;e[t]=n}return e}(),Hm=function(){var e=-1;return{p:function(t){for(var n=e,r=0;r<t.length;++r)n=wm[n&255^t[r]]^n>>>8;e=n},d:function(){return~e}}},jm=function(e,t,n,r,a){if(!a&&(a={l:1},t.dictionary)){var i=t.dictionary.subarray(-32768),o=new Je(i.length+e.length);o.set(i),o.set(e,i.length),e=o,a.w=i.length}return km(e,t.level==null?6:t.level,t.mem==null?a.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,n,r,a)},uu=function(e,t){var n={};for(var r in e)n[r]=e[r];for(var r in t)n[r]=t[r];return n},Ge=function(e,t,n){for(;n;++t)e[t]=n,n>>>=8},Tn=function(e,t,n){for(;n;++t)n-=e[t]=n%256,n/=256};function zm(e,t){return jm(e,t||{},0,0)}var kE=function(e,t,n,r){for(var a in e){var i=e[a],o=t+a,l=r;Array.isArray(i)&&(l=uu(r,i[1]),i=i[0]),ArrayBuffer.isView(i)?n[o]=[i,l]:(n[o+="/"]=[new Je(0),l],kE(i,o,n,r))}},zc=typeof TextEncoder<"u"&&new TextEncoder,Vm=typeof TextDecoder<"u"&&new TextDecoder,Jm=0;try{Vm.decode(Ym,{stream:!0}),Jm=1}catch{}function Ki(e,t){if(t){for(var n=new Je(e.length),r=0;r<e.length;++r)n[r]=e.charCodeAt(r);return n}if(zc)return zc.encode(e);for(var a=e.length,i=new Je(e.length+(e.length>>1)),o=0,l=function(d){i[o++]=d},r=0;r<a;++r){if(o+5>i.length){var s=new Je(o+8+(a-r<<1));s.set(i),i=s}var u=e.charCodeAt(r);u<128||t?l(u):u<2048?(l(192|u>>6),l(128|u&63)):u>55295&&u<57344?(u=65536+((u&1023)<<10)|e.charCodeAt(++r)&1023,l(240|u>>18),l(128|u>>12&63),l(128|u>>6&63),l(128|u&63)):(l(224|u>>12),l(128|u>>6&63),l(128|u&63))}return GE(i,0,o)}var wE=function(e){var t=0;if(e)for(var n in e){var r=e[n].length;t+=r+4}return t>65535&&Cr(9),t},ls=function(e,t,n){return Math.max(e,t,n)>4294967295?n<0?20:28:0},Vc=function(e,t,n,r,a,i,o,l){var s=r.length,u=l&&l.length,d=n.extra,_=n.size;d&&d[1]&&Cr(9),Ge(e,t,o>=0?33639248:67324752),t+=4,o>=0&&(e[t++]=20,e[t++]=n.os),e[t]=20,t+=2,e[t++]=n.flag<<1|(i<0&&8),e[t++]=a&&8,e[t++]=n.compression,e[t++]=n.compression>>8;var E=new Date(n.mtime==null?Date.now():n.mtime),g=E.getFullYear()-1980;if((g<0||g>119)&&Cr(10),Ge(e,t,g<<25|E.getMonth()+1<<21|E.getDate()<<16|E.getHours()<<11|E.getMinutes()<<5|E.getSeconds()>>1),t+=4,i>=0){var A=ls(_,i,o);if(A){var R=new Je(A-4);d=uu(d||{},{1:R}),Tn(R,0,_),Tn(R,8,i),o>=0&&(Tn(R,16,o),o=4294967295),_=i=4294967295}Ge(e,t,n.crc),Ge(e,t+4,i),Ge(e,t+8,_)}Ge(e,t+12,s),Ge(e,t+14,wE(d)),t+=16,o>=0&&(Ge(e,t,u),Ge(e,t+6,n.attrs),Ge(e,t+10,o),t+=14),e.set(r,t),t+=s;for(var D in d){var m=d[D],T=m.length;Ge(e,t,+D),Ge(e,t+2,T),e.set(m,t+4),t+=4+T}return u&&(e.set(l,t),t+=u),t},Wm=function(e,t){return e>65535||t>4294967295?98:22},$m=function(e,t,n,r,a,i){(r>65535||i>4294967295)&&(Ge(e,t,101075792),e[t+4]=44,e[t+12]=e[t+14]=45,Tn(e,t+24,r),Tn(e,t+32,r),Tn(e,t+40,a),Tn(e,t+48,i),Ge(e,t+56,117853008),Tn(e,t+64,t+n),e[t+72]=1,r=65535,a=i=4294967295,t+=76),Ge(e,t,101010256),Ge(e,t+8,r),Ge(e,t+10,r),Ge(e,t+12,a),Ge(e,t+16,i)};function Km(e,t){t||(t={});var n=Object.create(null),r=[];kE(e,"",n,t);var a=0,i=0;for(var o in n){var l=n[o],s=l[0],u=l[1],d=u.level==0?0:8,_=Ki(o),E=_.length,g=u.comment,A=g&&Ki(g),R=A?A.length:0,D=wE(u.extra);E>65535&&Cr(11),R>65535&&Cr(15);var m=d?zm(s,u):s,T=m.length,p=Hm();p.p(s),r.push(uu(u,{size:s.length,crc:p.d(),c:m,f:_,m:A,u:E!=o.length||A&&g.length!=R,o:a,compression:d}));var y=30+E+D+ls(s.length,T,-1)+T;i+=y+46+E+D+ls(s.length,T,a)+R,a+=y}for(var N=new Je(i+Wm(r.length,a)),v=a,O=i-a,C=0;C<r.length;++C){var _=r[C];N.set(_.c,Vc(N,_.o,_,_.f,_.u,_.c.length,-1)),a=Vc(N,a,_,_.f,_.u,_.c.length,_.o,_.m)}return $m(N,a,0,r.length,O,v),N}const Xm=e=>{const t=new Set;return e.filter(n=>n.source.trim()).map(n=>{const r=[...n.name].map(i=>{const o=i.codePointAt(0)??0;return/[<>:"/\\|?*]/u.test(i)||o<32?"_":i}).join("").replace(/[. ]+$/u,"")||"Untitled";let a=`${r}.lua`;for(let i=2;t.has(a.toLowerCase());i++)a=`${r} (${i}).lua`;return t.add(a.toLowerCase()),{name:a,source:n.source}})},Qm=e=>{if(!e.some(s=>s.source.trim()))return;const t=e.length===1,n=new Date,r=[n.getFullYear()%100,n.getMonth()+1,n.getDate(),n.getHours(),n.getMinutes()].map(s=>String(s).padStart(2,"0")).join(""),a=t?e[0].name:`vJass2Lua-${r}.zip`,i=t?Ki(e[0].source):Km(Object.fromEntries(e.map(s=>[s.name,Ki(s.source)]))),o=URL.createObjectURL(new Blob([new Uint8Array(i).buffer],{type:t?"text/plain;charset=utf-8":"application/zip"})),l=document.createElement("a");l.href=o,l.download=a,l.click(),window.setTimeout(()=>URL.revokeObjectURL(o),1e3)};function HE({tabs:e,onClose:t}){const n=W.useRef(null),r=W.useRef(null),[a,i]=W.useState("");W.useEffect(()=>{var d;const s=n.current;if(!s)return;s.open||s.showModal(),(d=r.current)==null||d.focus();const u=_=>{_.key!=="Escape"||!s.open||(_.preventDefault(),_.stopPropagation(),s.close())};return window.addEventListener("keydown",u,!0),()=>window.removeEventListener("keydown",u,!0)},[]);const o=Xm(e),l=async(s,u)=>{try{await navigator.clipboard.writeText(u),i(`Copied ${s} to clipboard.`)}catch{i(`Could not copy ${s}. Clipboard access was denied.`)}};return L.jsxs("dialog",{ref:n,className:"export-dialog","aria-labelledby":"export-title",onClose:t,onCancel:s=>{s.preventDefault(),s.currentTarget.close()},children:[L.jsxs("header",{children:[L.jsx("h2",{id:"export-title",ref:r,tabIndex:-1,children:"Share Lua"}),L.jsx("button",{className:"export-close",type:"button","aria-label":"Close share dialog",onClick:()=>{var s;return(s=n.current)==null?void 0:s.close()},children:L.jsx("span",{className:"export-close-icon","aria-hidden":"true"})})]}),L.jsx("ul",{children:o.map(({name:s,source:u})=>L.jsxs("li",{children:[L.jsx("span",{className:"export-filename",children:s}),L.jsxs("button",{type:"button",className:"export-copy","aria-label":`Copy ${s} to clipboard`,onClick:()=>void l(s,u),children:[L.jsx("span",{className:"export-copy-icon","aria-hidden":"true"}),"Copy"]})]},s))}),L.jsx("footer",{children:o.length>0?L.jsxs("button",{className:"export-download",type:"button",onClick:()=>Qm(o),children:[L.jsx("span",{className:"export-download-icon","aria-hidden":"true",children:"↓"}),o.length===1?"Download Lua file":"Download all as ZIP"]}):L.jsx("p",{className:"export-empty",children:"No Lua files are available to share."})}),L.jsx("p",{role:"status",children:a})]})}const nr=e=>e.name+(e.language==="lua"?".lua":".j");function qm({tab:e,onSave:t,onClose:n}){const r=W.useRef(null),a=W.useRef(null),[i,o]=W.useState(e.name),l=i.trim().replace(/\.j$/iu,""),s=!!l&&!/[<>:"/\\|?*]/u.test(l)&&![...l].some(u=>(u.codePointAt(0)??0)<32)&&!/[. ]$/u.test(l);return W.useEffect(()=>{var u,d,_;(u=r.current)!=null&&u.open||(d=r.current)==null||d.showModal(),(_=a.current)==null||_.select()},[]),L.jsx("dialog",{ref:r,className:"export-dialog rename-tab-dialog","aria-labelledby":"rename-tab-title",onClose:n,children:L.jsxs("form",{onSubmit:u=>{var d;u.preventDefault(),s&&((d=r.current)==null||d.close(),t(l))},children:[L.jsx("h2",{id:"rename-tab-title",children:"Rename vJASS file"}),L.jsx("label",{htmlFor:"rename-tab-input",children:"File name"}),L.jsxs("div",{className:"rename-tab-field",children:[L.jsx("input",{ref:a,id:"rename-tab-input",value:i,"aria-describedby":"rename-tab-suffix",onChange:u=>o(u.target.value)}),L.jsx("span",{id:"rename-tab-suffix",children:".j"})]}),!s&&L.jsx("p",{children:"Enter a valid filename."}),L.jsxs("footer",{children:[L.jsx("button",{type:"button",onClick:()=>{var u;return(u=r.current)==null?void 0:u.close()},children:"Cancel"}),L.jsx("button",{type:"submit",className:"export-download",disabled:!s,children:"Rename"})]})]})})}function Zm({language:e}){const t=W.useContext(Mn),n=W.useRef(null),r=W.useRef(null),[a,i]=W.useState(),[o,l]=W.useState(),[s,u]=W.useState();W.useEffect(()=>{var C,U;const y=(U=(C=n.current)==null?void 0:C.querySelector('[aria-selected="true"]'))==null?void 0:U.parentElement,N=y==null?void 0:y.parentElement;if(!y||!N)return;const v=N.getBoundingClientRect(),O=y.getBoundingClientRect();O.left<v.left?N.scrollLeft+=O.left-v.left:O.right>v.right&&(N.scrollLeft+=O.right-v.right)},[t.activeTabId]),W.useLayoutEffect(()=>{var O;const y=r.current;if(!a||!y)return;const{width:N,height:v}=y.getBoundingClientRect();y.style.left=Math.max(8,Math.min(a.x,window.innerWidth-N-8))+"px",y.style.top=Math.max(8,Math.min(a.y,window.innerHeight-v-8))+"px",(O=y.querySelector("button"))==null||O.focus()},[a]),W.useEffect(()=>{if(!a)return;const y=N=>{var v;(v=r.current)!=null&&v.contains(N.target)||i(void 0)};return window.addEventListener("pointerdown",y,!0),()=>window.removeEventListener("pointerdown",y,!0)},[a]);const d=(y,N,v,O)=>{const C=N.getBoundingClientRect();i({language:y,trigger:N,tab:v,x:(O==null?void 0:O.x)??C.left,y:(O==null?void 0:O.y)??C.bottom})},_=()=>{i(void 0),a==null||a.trigger.focus()},E=async y=>{_();try{await navigator.clipboard.writeText(y.source),t.setStatus({kind:"success",message:"Copied "+nr(y)+" to clipboard."})}catch{t.setStatus({kind:"error",message:"Clipboard access was denied."})}},g=t.tabs.filter(y=>y.language===e),A=g.filter(y=>y.source.trim()),R=a==null?void 0:a.tab,D=o,m=D==null?void 0:D.tab,T=e==="jass"?"vJASS":"Lua",p=e==="jass"?t.activeTabId:t.activeLuaTabId;return L.jsxs("div",{className:"editor-tab-groups",ref:n,children:[L.jsxs("section",{className:"editor-tab-group","aria-label":T,onContextMenu:y=>{y.preventDefault();const N=y.currentTarget.querySelector(".editor-tab-group-label");N&&d(e,N,void 0,{x:y.clientX,y:y.clientY})},children:[L.jsx("button",{type:"button",className:"editor-tab-group-label",title:T+" file actions","aria-haspopup":"menu","aria-expanded":(a==null?void 0:a.language)===e&&!a.tab,onClick:y=>d(e,y.currentTarget),"aria-label":T+" menu",children:L.jsxs("svg",{"aria-hidden":"true",viewBox:"0 0 16 16",width:"16",height:"16",fill:"currentColor",children:[L.jsx("circle",{cx:"8",cy:"3",r:"1.25"}),L.jsx("circle",{cx:"8",cy:"8",r:"1.25"}),L.jsx("circle",{cx:"8",cy:"13",r:"1.25"})]})}),L.jsx("div",{className:"editor-tabs",role:"tablist","aria-label":T,children:g.map(y=>{const N=y.id===p;return L.jsxs("div",{className:"editor-tab"+(N?" active":""),"data-tab-id":y.id,onContextMenu:v=>{v.preventDefault(),v.stopPropagation();const O=v.currentTarget.querySelector('[role="tab"]');O&&d(e,O,y,{x:v.clientX,y:v.clientY})},children:[L.jsx("button",{type:"button",role:"tab","aria-selected":N,"aria-haspopup":"menu",title:nr(y)+" · right-click for file actions",onClick:v=>N?d(e,v.currentTarget,y):t.activateTab(y.id),onKeyDown:v=>{v.key!=="ContextMenu"&&!(v.shiftKey&&v.key==="F10")||(v.preventDefault(),d(e,v.currentTarget,y))},children:nr(y)}),L.jsx("button",{type:"button",className:"editor-tab-close","aria-label":"Close "+nr(y),onClick:()=>t.closeTab(y.id),children:"x"})]},y.id)})}),e==="jass"&&L.jsx("button",{type:"button",className:"editor-tab-add",onClick:t.addTab,"aria-label":"Add source tab",title:"Add source tab",children:"+"})]}),a&&To.createPortal(L.jsxs("div",{ref:r,className:"editor-tab-menu",role:"menu","aria-label":a.tab?nr(a.tab)+" actions":a.language+" group actions",onKeyDown:y=>{var C;if(y.key==="Escape"){y.preventDefault(),_();return}if(y.key==="Tab"){_();return}if(!["ArrowDown","ArrowUp","Home","End"].includes(y.key))return;y.preventDefault();const N=[...y.currentTarget.querySelectorAll("button")],v=N.indexOf(document.activeElement),O=y.key==="Home"?0:y.key==="End"?N.length-1:(v+(y.key==="ArrowDown"?1:-1)+N.length)%N.length;(C=N[O])==null||C.focus()},children:[a.tab&&a.language==="jass"&&L.jsx("button",{type:"button",role:"menuitem",onClick:()=>{l(a),i(void 0)},children:"Rename file…"}),a.language==="lua"&&L.jsxs(L.Fragment,{children:[(R==null?void 0:R.source.trim())&&L.jsxs("button",{type:"button",role:"menuitem",onClick:()=>void E(R),children:["Copy ",nr(R)," to clipboard"]}),A.length>0&&L.jsx("button",{type:"button",role:"menuitem",onClick:()=>{u(a),i(void 0)},children:"Share Lua…"})]}),R&&L.jsx("button",{type:"button",role:"menuitem",onClick:()=>{i(void 0),t.closeTab(R.id)},children:"Close tab"}),L.jsx("button",{type:"button",role:"menuitem",onClick:()=>{i(void 0),t.closeTabGroup(a.language)},children:"Close all tabs in group"})]}),document.body),m&&D&&L.jsx(qm,{tab:m,onSave:y=>{t.renameTab(m.id,y),l(void 0),D.trigger.focus()},onClose:()=>{l(void 0),D.trigger.focus()}}),s&&A.length>0&&L.jsx(HE,{tabs:A,onClose:()=>{u(void 0),s.trigger.focus()}})]})}const jE=({placement:e="global"})=>{var r;const{status:t,setFocusLine:n}=W.useContext(Mn);return L.jsx("div",{className:`editor-footer editor-footer-${e} ${t.kind==="error"?"has-error":""}`,children:L.jsxs("div",{className:`status-message status-${t.kind}`,role:"status","aria-live":"polite",children:[t.message,(r=t.lines)!=null&&r.length?L.jsxs("button",{type:"button",className:"status-diagnostic-link",onClick:()=>{var a;return n((a=t.lines)==null?void 0:a[0])},children:["View problematic line",t.lines.length>1?"s":""," (",t.lines.join(", "),")"]}):null]})})};function ep(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Jc(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Wc(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Jc(Object(n),!0).forEach(function(r){ep(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Jc(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function tp(e,t){if(e==null)return{};var n={},r=Object.keys(e),a,i;for(i=0;i<r.length;i++)a=r[i],!(t.indexOf(a)>=0)&&(n[a]=e[a]);return n}function np(e,t){if(e==null)return{};var n=tp(e,t),r,a;if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);for(a=0;a<i.length;a++)r=i[a],!(t.indexOf(r)>=0)&&Object.prototype.propertyIsEnumerable.call(e,r)&&(n[r]=e[r])}return n}function rp(e,t){return ap(e)||ip(e,t)||op(e,t)||lp()}function ap(e){if(Array.isArray(e))return e}function ip(e,t){if(!(typeof Symbol>"u"||!(Symbol.iterator in Object(e)))){var n=[],r=!0,a=!1,i=void 0;try{for(var o=e[Symbol.iterator](),l;!(r=(l=o.next()).done)&&(n.push(l.value),!(t&&n.length===t));r=!0);}catch(s){a=!0,i=s}finally{try{!r&&o.return!=null&&o.return()}finally{if(a)throw i}}return n}}function op(e,t){if(e){if(typeof e=="string")return $c(e,t);var n=Object.prototype.toString.call(e).slice(8,-1);if(n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set")return Array.from(e);if(n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))return $c(e,t)}}function $c(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=new Array(t);n<t;n++)r[n]=e[n];return r}function lp(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function sp(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Kc(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Xc(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Kc(Object(n),!0).forEach(function(r){sp(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Kc(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function up(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(r){return t.reduceRight(function(a,i){return i(a)},r)}}function Zr(e){return function t(){for(var n=this,r=arguments.length,a=new Array(r),i=0;i<r;i++)a[i]=arguments[i];return a.length>=e.length?e.apply(this,a):function(){for(var o=arguments.length,l=new Array(o),s=0;s<o;s++)l[s]=arguments[s];return t.apply(n,[].concat(a,l))}}}function Xi(e){return{}.toString.call(e).includes("Object")}function cp(e){return!Object.keys(e).length}function Oa(e){return typeof e=="function"}function dp(e,t){return Object.prototype.hasOwnProperty.call(e,t)}function _p(e,t){return Xi(t)||yn("changeType"),Object.keys(t).some(function(n){return!dp(e,n)})&&yn("changeField"),t}function Ep(e){Oa(e)||yn("selectorType")}function fp(e){Oa(e)||Xi(e)||yn("handlerType"),Xi(e)&&Object.values(e).some(function(t){return!Oa(t)})&&yn("handlersType")}function Tp(e){e||yn("initialIsRequired"),Xi(e)||yn("initialType"),cp(e)&&yn("initialContent")}function Ip(e,t){throw new Error(e[t]||e.default)}var mp={initialIsRequired:"initial state is required",initialType:"initial state should be an object",initialContent:"initial state shouldn't be an empty object",handlerType:"handler should be an object or a function",handlersType:"all handlers should be a functions",selectorType:"selector should be a function",changeType:"provided value of changes should be an object",changeField:'it seams you want to change a field in the state which is not specified in the "initial" state',default:"an unknown error accured in `state-local` package"},yn=Zr(Ip)(mp),oi={changes:_p,selector:Ep,handler:fp,initial:Tp};function pp(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};oi.initial(e),oi.handler(t);var n={current:e},r=Zr(hp)(n,t),a=Zr(Ap)(n),i=Zr(oi.changes)(e),o=Zr(gp)(n);function l(){var u=arguments.length>0&&arguments[0]!==void 0?arguments[0]:function(d){return d};return oi.selector(u),u(n.current)}function s(u){up(r,a,i,o)(u)}return[l,s]}function gp(e,t){return Oa(t)?t(e.current):t}function Ap(e,t){return e.current=Xc(Xc({},e.current),t),t}function hp(e,t,n){return Oa(t)?t(e.current):Object.keys(n).forEach(function(r){var a;return(a=t[r])===null||a===void 0?void 0:a.call(t,e.current[r])}),n}var Sp={create:pp},Lp={paths:{vs:"https://cdn.jsdelivr.net/npm/monaco-editor@0.36.1/min/vs"}};function Rp(e){return function t(){for(var n=this,r=arguments.length,a=new Array(r),i=0;i<r;i++)a[i]=arguments[i];return a.length>=e.length?e.apply(this,a):function(){for(var o=arguments.length,l=new Array(o),s=0;s<o;s++)l[s]=arguments[s];return t.apply(n,[].concat(a,l))}}}function vp(e){return{}.toString.call(e).includes("Object")}function yp(e){return e||Qc("configIsRequired"),vp(e)||Qc("configType"),e.urls?(Np(),{paths:{vs:e.urls.monacoBase}}):e}function Np(){console.warn(zE.deprecation)}function Dp(e,t){throw new Error(e[t]||e.default)}var zE={configIsRequired:"the configuration object is required",configType:"the configuration object should be an object",default:"an unknown error accured in `@monaco-editor/loader` package",deprecation:`Deprecation warning!
    You are using deprecated way of configuration.

    Instead of using
      monaco.config({ urls: { monacoBase: '...' } })
    use
      monaco.config({ paths: { vs: '...' } })

    For more please check the link https://github.com/suren-atoyan/monaco-loader#config
  `},Qc=Rp(Dp)(zE),Op={config:yp},Cp=function(){for(var t=arguments.length,n=new Array(t),r=0;r<t;r++)n[r]=arguments[r];return function(a){return n.reduceRight(function(i,o){return o(i)},a)}};function VE(e,t){return Object.keys(t).forEach(function(n){t[n]instanceof Object&&e[n]&&Object.assign(t[n],VE(e[n],t[n]))}),Wc(Wc({},e),t)}var Bp={type:"cancelation",msg:"operation is manually canceled"};function tl(e){var t=!1,n=new Promise(function(r,a){e.then(function(i){return t?a(Bp):r(i)}),e.catch(a)});return n.cancel=function(){return t=!0},n}var Mp=Sp.create({config:Lp,isInitialized:!1,resolve:null,reject:null,monaco:null}),JE=rp(Mp,2),ba=JE[0],Io=JE[1];function Pp(e){var t=Op.config(e),n=t.monaco,r=np(t,["monaco"]);Io(function(a){return{config:VE(a.config,r),monaco:n}})}function Fp(){var e=ba(function(t){var n=t.monaco,r=t.isInitialized,a=t.resolve;return{monaco:n,isInitialized:r,resolve:a}});if(!e.isInitialized){if(Io({isInitialized:!0}),e.monaco)return e.resolve(e.monaco),tl(nl);if(window.monaco&&window.monaco.editor)return WE(window.monaco),e.resolve(window.monaco),tl(nl);Cp(Up,xp)(Gp)}return tl(nl)}function Up(e){return document.body.appendChild(e)}function bp(e){var t=document.createElement("script");return e&&(t.src=e),t}function xp(e){var t=ba(function(r){var a=r.config,i=r.reject;return{config:a,reject:i}}),n=bp("".concat(t.config.paths.vs,"/loader.js"));return n.onload=function(){return e()},n.onerror=t.reject,n}function Gp(){var e=ba(function(n){var r=n.config,a=n.resolve,i=n.reject;return{config:r,resolve:a,reject:i}}),t=window.require;t.config(e.config),t(["vs/editor/editor.main"],function(n){WE(n),e.resolve(n)},function(n){e.reject(n)})}function WE(e){ba().monaco||Io({monaco:e})}function Yp(){return ba(function(e){var t=e.monaco;return t})}var nl=new Promise(function(e,t){return Io({resolve:e,reject:t})}),$E={config:Pp,init:Fp,__getMonacoInstance:Yp},kp={wrapper:{display:"flex",position:"relative",textAlign:"initial"},fullWidth:{width:"100%"},hide:{display:"none"}},rl=kp,wp={container:{display:"flex",height:"100%",width:"100%",justifyContent:"center",alignItems:"center"}},Hp=wp;function jp({children:e}){return Zt.createElement("div",{style:Hp.container},e)}var zp=jp,Vp=zp;function Jp({width:e,height:t,isEditorReady:n,loading:r,_ref:a,className:i,wrapperProps:o}){return Zt.createElement("section",{style:{...rl.wrapper,width:e,height:t},...o},!n&&Zt.createElement(Vp,null,r),Zt.createElement("div",{ref:a,style:{...rl.fullWidth,...!n&&rl.hide},className:i}))}var Wp=Jp,KE=W.memo(Wp);function $p(e){W.useEffect(e,[])}var XE=$p;function Kp(e,t,n=!0){let r=W.useRef(!0);W.useEffect(r.current||!n?()=>{r.current=!1}:e,t)}var Et=Kp;function da(){}function Tr(e,t,n,r){return Xp(e,r)||Qp(e,t,n,r)}function Xp(e,t){return e.editor.getModel(QE(e,t))}function Qp(e,t,n,r){return e.editor.createModel(t,n,r?QE(e,r):void 0)}function QE(e,t){return e.Uri.parse(t)}function qp({original:e,modified:t,language:n,originalLanguage:r,modifiedLanguage:a,originalModelPath:i,modifiedModelPath:o,keepCurrentOriginalModel:l=!1,keepCurrentModifiedModel:s=!1,theme:u="light",loading:d="Loading...",options:_={},height:E="100%",width:g="100%",className:A,wrapperProps:R={},beforeMount:D=da,onMount:m=da}){let[T,p]=W.useState(!1),[y,N]=W.useState(!0),v=W.useRef(null),O=W.useRef(null),C=W.useRef(null),U=W.useRef(m),x=W.useRef(D),ne=W.useRef(!1);XE(()=>{let B=$E.init();return B.then(w=>(O.current=w)&&N(!1)).catch(w=>(w==null?void 0:w.type)!=="cancelation"&&console.error("Monaco initialization: error:",w)),()=>v.current?b():B.cancel()}),Et(()=>{let B=v.current.getModifiedEditor();B.getOption(O.current.editor.EditorOption.readOnly)?B.setValue(t||""):t!==B.getValue()&&(B.executeEdits("",[{range:B.getModel().getFullModelRange(),text:t||"",forceMoveMarkers:!0}]),B.pushUndoStop())},[t],T),Et(()=>{var B,w;(w=(B=v.current)==null?void 0:B.getModel())==null||w.original.setValue(e||"")},[e],T),Et(()=>{let{original:B,modified:w}=v.current.getModel();O.current.editor.setModelLanguage(B,r||n||"text"),O.current.editor.setModelLanguage(w,a||n||"text")},[n,r,a],T),Et(()=>{var B;(B=O.current)==null||B.editor.setTheme(u)},[u],T),Et(()=>{var B;(B=v.current)==null||B.updateOptions(_)},[_],T);let z=W.useCallback(()=>{var k;if(!O.current)return;x.current(O.current);let B=Tr(O.current,e||"",r||n||"text",i||""),w=Tr(O.current,t||"",a||n||"text",o||"");(k=v.current)==null||k.setModel({original:B,modified:w})},[n,t,a,e,r,i,o]),G=W.useCallback(()=>{var B;!ne.current&&C.current&&(v.current=O.current.editor.createDiffEditor(C.current,{automaticLayout:!0,..._}),z(),(B=O.current)==null||B.editor.setTheme(u),p(!0),ne.current=!0)},[_,u,z]);W.useEffect(()=>{T&&U.current(v.current,O.current)},[T]),W.useEffect(()=>{!y&&!T&&G()},[y,T,G]),Et(()=>{if(v.current&&O.current){let B=v.current.getOriginalEditor(),w=Tr(O.current,e||"",r||n||"text",i||"");w!==B.getModel()&&B.setModel(w)}},[i],T),Et(()=>{if(v.current&&O.current){let B=v.current.getModifiedEditor(),w=Tr(O.current,t||"",a||n||"text",o||"");w!==B.getModel()&&B.setModel(w)}},[o],T);function b(){var w,k,M,I;let B=(w=v.current)==null?void 0:w.getModel();l||((k=B==null?void 0:B.original)==null||k.dispose()),s||((M=B==null?void 0:B.modified)==null||M.dispose()),(I=v.current)==null||I.dispose()}return Zt.createElement(KE,{width:g,height:E,isEditorReady:T,loading:d,_ref:C,className:A,wrapperProps:R})}var Zp=qp;W.memo(Zp);function eg(e){let t=W.useRef();return W.useEffect(()=>{t.current=e},[e]),t.current}var tg=eg,li=new Map;function ng({defaultValue:e,defaultLanguage:t,defaultPath:n,value:r,language:a,path:i,theme:o="light",line:l,loading:s="Loading...",options:u={},overrideServices:d={},saveViewState:_=!0,keepCurrentModel:E=!1,width:g="100%",height:A="100%",className:R,wrapperProps:D={},beforeMount:m=da,onMount:T=da,onChange:p,onValidate:y=da}){let[N,v]=W.useState(!1),[O,C]=W.useState(!0),U=W.useRef(null),x=W.useRef(null),ne=W.useRef(null),z=W.useRef(T),G=W.useRef(m),b=W.useRef(),B=W.useRef(r),w=tg(i),k=W.useRef(!1),M=W.useRef(!1);XE(()=>{let S=$E.init();return S.then(F=>(U.current=F)&&C(!1)).catch(F=>(F==null?void 0:F.type)!=="cancelation"&&console.error("Monaco initialization: error:",F)),()=>x.current?f():S.cancel()}),Et(()=>{var F,Y,j,$;let S=Tr(U.current,e||r||"",t||a||"",i||n||"");S!==((F=x.current)==null?void 0:F.getModel())&&(_&&li.set(w,(Y=x.current)==null?void 0:Y.saveViewState()),(j=x.current)==null||j.setModel(S),_&&(($=x.current)==null||$.restoreViewState(li.get(i))))},[i],N),Et(()=>{var S;(S=x.current)==null||S.updateOptions(u)},[u],N),Et(()=>{!x.current||r===void 0||(x.current.getOption(U.current.editor.EditorOption.readOnly)?x.current.setValue(r):r!==x.current.getValue()&&(M.current=!0,x.current.executeEdits("",[{range:x.current.getModel().getFullModelRange(),text:r,forceMoveMarkers:!0}]),x.current.pushUndoStop(),M.current=!1))},[r],N),Et(()=>{var F,Y;let S=(F=x.current)==null?void 0:F.getModel();S&&a&&((Y=U.current)==null||Y.editor.setModelLanguage(S,a))},[a],N),Et(()=>{var S;l!==void 0&&((S=x.current)==null||S.revealLine(l))},[l],N),Et(()=>{var S;(S=U.current)==null||S.editor.setTheme(o)},[o],N);let I=W.useCallback(()=>{var S;if(!(!ne.current||!U.current)&&!k.current){G.current(U.current);let F=i||n,Y=Tr(U.current,r||e||"",t||a||"",F||"");x.current=(S=U.current)==null?void 0:S.editor.create(ne.current,{model:Y,automaticLayout:!0,...u},d),_&&x.current.restoreViewState(li.get(F)),U.current.editor.setTheme(o),v(!0),k.current=!0}},[e,t,n,r,a,i,u,d,_,o]);W.useEffect(()=>{N&&z.current(x.current,U.current)},[N]),W.useEffect(()=>{!O&&!N&&I()},[O,N,I]),B.current=r,W.useEffect(()=>{var S,F;N&&p&&((S=b.current)==null||S.dispose(),b.current=(F=x.current)==null?void 0:F.onDidChangeModelContent(Y=>{M.current||p(x.current.getValue(),Y)}))},[N,p]),W.useEffect(()=>{if(N){let S=U.current.editor.onDidChangeMarkers(F=>{var j;let Y=(j=x.current.getModel())==null?void 0:j.uri;if(Y&&F.find($=>$.path===Y.path)){let $=U.current.editor.getModelMarkers({resource:Y});y==null||y($)}});return()=>{S==null||S.dispose()}}return()=>{}},[N,y]);function f(){var S,F;(S=b.current)==null||S.dispose(),E?_&&li.set(i,x.current.saveViewState()):(F=x.current.getModel())==null||F.dispose(),x.current.dispose()}return Zt.createElement(KE,{width:g,height:A,isEditorReady:N,loading:s,_ref:ne,className:R,wrapperProps:D})}var rg=ng,ag=W.memo(rg),ig=ag;const og=["ability","abilitybooleanfield","abilitybooleanlevelarrayfield","abilitybooleanlevelfield","abilityintegerfield","abilityintegerlevelarrayfield","abilityintegerlevelfield","abilityrealfield","abilityreallevelarrayfield","abilityreallevelfield","abilitystringfield","abilitystringlevelarrayfield","abilitystringlevelfield","agent","aidifficulty","alliancetype","animtype","armortype","attacktype","blendmode","boolexpr","buff","button","camerafield","camerasetup","commandbuttoneffect","conditionfunc","damagetype","defeatcondition","defensetype","destructable","dialog","dialogevent","effect","effecttype","equipmentType","event","eventid","fgamestate","filterfunc","fogmodifier","fogstate","fogstyle","force","frameeventtype","framehandle","framepointtype","gamecache","gamedifficulty","gameevent","gamespeed","gamestate","gametype","group","hashtable","heroattribute","igamestate","image","item","itembooleanfield","itemintegerfield","itempool","itemrealfield","itemstringfield","itemTag","itemtype","leaderboard","lightning","limitop","loadoutslot","location","mapcontrol","mapdensity","mapflag","mapsetting","mapvisibility","metakeytype","minimapicon","mousebuttontype","movetype","multiboard","multiboarditem","originframetype","oskeytype","pathingflag","pathingtype","placement","player","playercolor","playerevent","playergameresult","playerscore","playerslotstate","playerstate","playerunitevent","quest","questitem","race","racepreference","raritycontrol","rect","regentype","region","sound","soundtype","startlocprio","subanimtype","targetflag","terraindeformation","texmapflags","textaligntype","texttag","timer","timerdialog","trackable","trigger","triggeraction","triggercondition","ubersplat","unit","unitbooleanfield","unitcategory","unitevent","unitintegerfield","unitpool","unitrealfield","unitstate","unitstringfield","unittype","unitweaponbooleanfield","unitweaponintegerfield","unitweaponrealfield","unitweaponstringfield","version","volumegroup","weapontype","weathereffect","widget","widgetevent"],cu=["Acos","AddAssault","AddCameraBlocker","AddDefenders","AddGuardPost","AddHeroXP","AddIndicator","AddItemToAllStock","AddItemToStock","AddLightning","AddLightningEx","AddResourceAmount","AddSpecialEffect","AddSpecialEffectLoc","AddSpecialEffectTarget","AddSpellEffect","AddSpellEffectById","AddSpellEffectByIdLoc","AddSpellEffectLoc","AddSpellEffectTarget","AddSpellEffectTargetById","AddUnitAnimationProperties","AddUnitToAllStock","AddUnitToStock","AddWeatherEffect","AdjustCameraField","AllowHeroGlowOnUnit","And","Asin","Atan","Atan2","AttachSoundToUnit","AttackMoveKill","AttackMoveXY","AutomationSetTestType","AutomationTestEnd","AutomationTestingFinished","AutomationTestStart","BlzAddAbilityBooleanLevelArrayField","BlzAddAbilityIntegerLevelArrayField","BlzAddAbilityRealLevelArrayField","BlzAddAbilityStringLevelArrayField","BlzAdjustUnitAbilityCooldownPercent","BlzAdjustUnitAbilityCooldownRemaining","BlzBitAnd","BlzBitOr","BlzBitXor","BlzCameraGetCameraType","BlzCameraSetCameraType","BlzCameraSetupApplyForceDurationSmooth","BlzCameraSetupGetCameraType","BlzCameraSetupGetLabel","BlzCameraSetupSetCameraType","BlzCameraSetupSetLabel","BlzChangeMinimapTerrainTex","BlzConvertColor","BlzCreateDeadDestructablePitchRoll","BlzCreateDeadDestructablePitchRollWithColor","BlzCreateDeadDestructableWithColor","BlzCreateDeadDestructableWithSkin","BlzCreateDeadDestructableWithSkinColor","BlzCreateDeadDestructableWithSkinPitchRoll","BlzCreateDeadDestructableWithSkinPitchRollColor","BlzCreateDeadDestructableZPitchRoll","BlzCreateDeadDestructableZPitchRollWithColor","BlzCreateDeadDestructableZWithColor","BlzCreateDeadDestructableZWithSkin","BlzCreateDeadDestructableZWithSkinColor","BlzCreateDeadDestructableZWithSkinPitchRoll","BlzCreateDeadDestructableZWithSkinPitchRollColor","BlzCreateDestructablePitchRoll","BlzCreateDestructablePitchRollWithColor","BlzCreateDestructableWithColor","BlzCreateDestructableWithSkin","BlzCreateDestructableWithSkinColor","BlzCreateDestructableWithSkinPitchRoll","BlzCreateDestructableWithSkinPitchRollColor","BlzCreateDestructableZPitchRoll","BlzCreateDestructableZPitchRollWithColor","BlzCreateDestructableZWithColor","BlzCreateDestructableZWithSkin","BlzCreateDestructableZWithSkinColor","BlzCreateDestructableZWithSkinPitchRoll","BlzCreateDestructableZWithSkinPitchRollColor","BlzCreateFrame","BlzCreateFrameByType","BlzCreateItemWithSkin","BlzCreateSimpleFrame","BlzCreateUnitWithSkin","BlzDecPlayerTechResearched","BlzDestroyFrame","BlzDisplayChatMessage","BlzEnableCursor","BlzEnableSelections","BlzEnableTargetIndicator","BlzEnableUIAutoPosition","BlzEndRecording","BlzEndUnitAbilityCooldown","BlzForceHasPlayer","BlzFrameAddText","BlzFrameCageMouse","BlzFrameClearAllPoints","BlzFrameClick","BlzFrameGetAlpha","BlzFrameGetChild","BlzFrameGetChildrenCount","BlzFrameGetEnable","BlzFrameGetHeight","BlzFrameGetName","BlzFrameGetParent","BlzFrameGetText","BlzFrameGetTextSizeLimit","BlzFrameGetValue","BlzFrameGetWidth","BlzFrameIsVisible","BlzFrameSetAbsPoint","BlzFrameSetAllPoints","BlzFrameSetAlpha","BlzFrameSetEnable","BlzFrameSetFocus","BlzFrameSetFont","BlzFrameSetLevel","BlzFrameSetMinMaxValue","BlzFrameSetModel","BlzFrameSetParent","BlzFrameSetPoint","BlzFrameSetScale","BlzFrameSetSize","BlzFrameSetSpriteAnimate","BlzFrameSetStepSize","BlzFrameSetText","BlzFrameSetTextAlignment","BlzFrameSetTextColor","BlzFrameSetTextSizeLimit","BlzFrameSetTexture","BlzFrameSetTooltip","BlzFrameSetValue","BlzFrameSetVertexColor","BlzFrameSetVisible","BlzFrameToPixelX","BlzFrameToPixelY","BlzGetAbilityActivatedExtendedTooltip","BlzGetAbilityActivatedIcon","BlzGetAbilityActivatedPosX","BlzGetAbilityActivatedPosY","BlzGetAbilityActivatedTooltip","BlzGetAbilityBooleanField","BlzGetAbilityBooleanLevelArrayField","BlzGetAbilityBooleanLevelField","BlzGetAbilityCooldown","BlzGetAbilityExtendedTooltip","BlzGetAbilityIcon","BlzGetAbilityId","BlzGetAbilityIntegerField","BlzGetAbilityIntegerLevelArrayField","BlzGetAbilityIntegerLevelField","BlzGetAbilityManaCost","BlzGetAbilityPosX","BlzGetAbilityPosY","BlzGetAbilityRealField","BlzGetAbilityRealLevelArrayField","BlzGetAbilityRealLevelField","BlzGetAbilityResearchExtendedTooltip","BlzGetAbilityResearchTooltip","BlzGetAbilityStringField","BlzGetAbilityStringLevelArrayField","BlzGetAbilityStringLevelField","BlzGetAbilityTooltip","BlzGetAnimName","BlzGetCameraAllowsHotkeyTargetLock","BlzGetDoodadId","BlzGetDoodadIsUsingModelAxes","BlzGetDoodadPitch","BlzGetDoodadRoll","BlzGetDoodadScaleX","BlzGetDoodadScaleY","BlzGetDoodadScaleZ","BlzGetDoodadVariation","BlzGetDoodadX","BlzGetDoodadY","BlzGetDoodadYaw","BlzGetDoodadZ","BlzGetEventAttackType","BlzGetEventDamageTarget","BlzGetEventDamageType","BlzGetEventIsAttack","BlzGetEventWeaponType","BlzGetFrameByName","BlzGetHUDScale","BlzGetItemAbility","BlzGetItemAbilityByIndex","BlzGetItemBooleanField","BlzGetItemDescription","BlzGetItemEquipmentType","BlzGetItemExtendedTooltip","BlzGetItemIconPath","BlzGetItemIntegerField","BlzGetItemRealField","BlzGetItemSkin","BlzGetItemStringField","BlzGetItemTag","BlzGetItemTooltip","BlzGetLocalClientHeight","BlzGetLocalClientWidth","BlzGetLocale","BlzGetLocalSpecialEffectX","BlzGetLocalSpecialEffectY","BlzGetLocalSpecialEffectZ","BlzGetLocalUnitZ","BlzGetMinShadowCastingPointLightCount","BlzGetModelCinematicGameCurrentShot","BlzGetModelCinematicGameRemainingTime","BlzGetModelCinematicGameShotCount","BlzGetMouseFocusUnit","BlzGetMouseScreenPosX","BlzGetMouseScreenPosY","BlzGetNumDoodads","BlzGetOriginFrame","BlzGetPlayerTownHallCount","BlzGetSpecialEffectScale","BlzGetTriggerFrame","BlzGetTriggerFrameEvent","BlzGetTriggerFrameText","BlzGetTriggerFrameValue","BlzGetTriggerPlayerIsKeyDown","BlzGetTriggerPlayerKey","BlzGetTriggerPlayerMetaKey","BlzGetTriggerPlayerMouseButton","BlzGetTriggerPlayerMousePosition","BlzGetTriggerPlayerMouseX","BlzGetTriggerPlayerMouseY","BlzGetTriggerSyncData","BlzGetTriggerSyncPrefix","BlzGetUnitAbility","BlzGetUnitAbilityByIndex","BlzGetUnitAbilityCooldown","BlzGetUnitAbilityCooldownPercent","BlzGetUnitAbilityCooldownRemaining","BlzGetUnitAbilityManaCost","BlzGetUnitAnimationDuration","BlzGetUnitAnimationDurationByIndex","BlzGetUnitArmor","BlzGetUnitAttackCooldown","BlzGetUnitBaseDamage","BlzGetUnitBooleanField","BlzGetUnitCollisionSize","BlzGetUnitDiceNumber","BlzGetUnitDiceSides","BlzGetUnitIntegerField","BlzGetUnitMaxHP","BlzGetUnitMaxMana","BlzGetUnitOrderCount","BlzGetUnitRealField","BlzGetUnitSkin","BlzGetUnitStringField","BlzGetUnitWeaponBooleanField","BlzGetUnitWeaponIntegerField","BlzGetUnitWeaponRealField","BlzGetUnitWeaponStringField","BlzGetUnitZ","BlzGroupAddGroupFast","BlzGroupGetSize","BlzGroupRemoveGroupFast","BlzGroupUnitAt","BlzHideCinematicPanels","BlzHideOriginFrames","BlzIsItemEquipped","BlzIsItemInBag","BlzIsKeyPressed","BlzIsLocalClientActive","BlzIsMetaKeyPressed","BlzIsMouseButtonPressed","BlzIsSelectionCircleEnabled","BlzIsSelectionEnabled","BlzIsTargetIndicatorEnabled","BlzIsTerrainPathableEx","BlzIsUnitInvulnerable","BlzIsUnitSelectable","BlzItemAddAbility","BlzItemRemoveAbility","BlzLoadTOCFile","BlzLockHUDScale","BlzPauseThematicMusicOnFocusLost","BlzPauseUnitEx","BlzPixelToFrameX","BlzPixelToFrameY","BlzPlayModelCinematicGameAtPosition","BlzPlaySpecialEffect","BlzPlaySpecialEffectWithTimeScale","BlzQueueBuildOrderById","BlzQueueImmediateOrderById","BlzQueueInstantPointOrderById","BlzQueueInstantTargetOrderById","BlzQueueNeutralImmediateOrderById","BlzQueueNeutralPointOrderById","BlzQueueNeutralTargetOrderById","BlzQueuePointOrderById","BlzQueueSpecialEffectAnimation","BlzQueueTargetOrderById","BlzRemoveAbilityBooleanLevelArrayField","BlzRemoveAbilityIntegerLevelArrayField","BlzRemoveAbilityRealLevelArrayField","BlzRemoveAbilityStringLevelArrayField","BlzRemoveEffect","BlzResetSpecialEffectMatrix","BlzResetUnitAttack","BlzResetUnitTalents","BlzSendSyncData","BlzSetAbilityActivatedExtendedTooltip","BlzSetAbilityActivatedIcon","BlzSetAbilityActivatedPosX","BlzSetAbilityActivatedPosY","BlzSetAbilityActivatedTooltip","BlzSetAbilityBooleanField","BlzSetAbilityBooleanLevelArrayField","BlzSetAbilityBooleanLevelField","BlzSetAbilityExtendedTooltip","BlzSetAbilityIcon","BlzSetAbilityIntegerField","BlzSetAbilityIntegerLevelArrayField","BlzSetAbilityIntegerLevelField","BlzSetAbilityPosX","BlzSetAbilityPosY","BlzSetAbilityRealField","BlzSetAbilityRealLevelArrayField","BlzSetAbilityRealLevelField","BlzSetAbilityResearchExtendedTooltip","BlzSetAbilityResearchTooltip","BlzSetAbilityStringField","BlzSetAbilityStringLevelArrayField","BlzSetAbilityStringLevelField","BlzSetAbilityTooltip","BlzSetCameraAllowsHotkeyTargetLock","BlzSetCinematicEnabledDE","BlzSetEventAttackType","BlzSetEventDamage","BlzSetEventDamageType","BlzSetEventWeaponType","BlzSetHDWaterColor","BlzSetHDWaterColorOverride","BlzSetHDWaterEdgeSoftness","BlzSetHDWaterEmissivity","BlzSetHDWaterEnvMapStrength","BlzSetHDWaterMaxOpacity","BlzSetHDWaterMinOpacity","BlzSetHDWaterReflectivity","BlzSetHDWaterVertexDisplacement","BlzSetHDWaterWaveStrength","BlzSetHeroProperName","BlzSetHUDScale","BlzSetItemBooleanField","BlzSetItemColor","BlzSetItemDescription","BlzSetItemExtendedTooltip","BlzSetItemIconPath","BlzSetItemIntegerField","BlzSetItemName","BlzSetItemRealField","BlzSetItemSkin","BlzSetItemStringField","BlzSetItemTooltip","BlzSetMinShadowCastingPointLightCount","BlzSetMousePos","BlzSetSingleDoodadAnimation","BlzSetSingleDoodadColor","BlzSetSpecialEffectAlpha","BlzSetSpecialEffectAnimation","BlzSetSpecialEffectAnimationBlendTime","BlzSetSpecialEffectColor","BlzSetSpecialEffectColorByPlayer","BlzSetSpecialEffectHeight","BlzSetSpecialEffectMatrixScale","BlzSetSpecialEffectOrientation","BlzSetSpecialEffectPitch","BlzSetSpecialEffectPosition","BlzSetSpecialEffectPositionLoc","BlzSetSpecialEffectRoll","BlzSetSpecialEffectScale","BlzSetSpecialEffectTime","BlzSetSpecialEffectTimeScale","BlzSetSpecialEffectX","BlzSetSpecialEffectY","BlzSetSpecialEffectYaw","BlzSetSpecialEffectZ","BlzSetTerrainFogColor","BlzSetTerrainFogDensity","BlzSetTerrainFogDrawOverSky","BlzSetTerrainFogHeightEnd","BlzSetTerrainFogHeightStart","BlzSetTerrainFogLinearEnd","BlzSetTerrainFogLinearStart","BlzSetTerrainFogMaxLinearDensity","BlzSetTerrainFogStyle","BlzSetTerrainFogZEnd","BlzSetTerrainFogZStart","BlzSetThematicMusicAbsoluteVolume","BlzSetUnitAbilityCooldown","BlzSetUnitAbilityCooldownPercent","BlzSetUnitAbilityCooldownRemaining","BlzSetUnitAbilityManaCost","BlzSetUnitArmor","BlzSetUnitAttackCooldown","BlzSetUnitBaseDamage","BlzSetUnitBooleanField","BlzSetUnitDiceNumber","BlzSetUnitDiceSides","BlzSetUnitFacingEx","BlzSetUnitIntegerField","BlzSetUnitMaxHP","BlzSetUnitMaxMana","BlzSetUnitName","BlzSetUnitRealField","BlzSetUnitSkin","BlzSetUnitStringField","BlzSetUnitWeaponBooleanField","BlzSetUnitWeaponIntegerField","BlzSetUnitWeaponRealField","BlzSetUnitWeaponStringField","BlzShowSkyBox","BlzShowTerrain","BlzShowUnitTeamGlow","BlzSpecialEffectAddSubAnimation","BlzSpecialEffectClearSubAnimations","BlzSpecialEffectRemoveSubAnimation","BlzStartRecording","BlzStartUnitAbilityCooldown","BlzTextAreaFrameSetAutoScroll","BlzTriggerInterrupt","BlzTriggerIsRunning","BlzTriggerRegisterFrameEvent","BlzTriggerRegisterPlayerKeyEvent","BlzTriggerRegisterPlayerSyncEvent","BlzUnitCancelTimedLife","BlzUnitCanEquipItemOfEquipmentType","BlzUnitClearOrders","BlzUnitDisableAbility","BlzUnitEnableAuras","BlzUnitEquipItem","BlzUnitExtendedInventorySize","BlzUnitForceStopOrder","BlzUnitHasAnyItemEquipped","BlzUnitHasItemBagged","BlzUnitHasItemEquipmentOfType","BlzUnitHasItemEquipped","BlzUnitHasLoadoutSlotEmpty","BlzUnitHeal","BlzUnitHideAbility","BlzUnitInterruptAttack","BlzUnitIsAlive","BlzUnitItemInBagSlot","BlzUnitItemInEquipmentSlot","BlzUnitUnequipItem","BlzUnitUnequipItemFromSlot","BlzUnlockHUDScale","CachePlayerHeroData","CameraSetDepthOfFieldScale","CameraSetFocalDistance","CameraSetSmoothingFactor","CameraSetSourceNoise","CameraSetSourceNoiseEx","CameraSetTargetNoise","CameraSetTargetNoiseEx","CameraSetupApply","CameraSetupApplyForceDuration","CameraSetupApplyForceDurationWithZ","CameraSetupApplyWithZ","CameraSetupGetDestPositionLoc","CameraSetupGetDestPositionX","CameraSetupGetDestPositionY","CameraSetupGetField","CameraSetupSetDestPosition","CameraSetupSetField","CaptainAtGoal","CaptainAttack","CaptainGoHome","CaptainGroupSize","CaptainInCombat","CaptainIsEmpty","CaptainIsFull","CaptainIsHome","CaptainReadiness","CaptainReadinessHP","CaptainReadinessMa","CaptainRetreating","CaptainVsPlayer","CaptainVsUnits","ChangeLevel","Cheat","ChooseRandomCreep","ChooseRandomItem","ChooseRandomItemEx","ChooseRandomItemExWithFilter","ChooseRandomItemExWithFilterAndIncludes","ChooseRandomNPBuilding","ClearCaptainTargets","ClearHarvestAI","ClearMapMusic","ClearSelection","ClearTextMessages","CommandAI","CommandsWaiting","Condition","ConvertUnits","CopySaveGame","Cos","CreateBlightedGoldmine","CreateCameraSetup","CreateCaptains","CreateCommandButtonEffect","CreateCorpse","CreateDeadDestructable","CreateDeadDestructableZ","CreateDefeatCondition","CreateDestructable","CreateDestructableZ","CreateFogModifierRadius","CreateFogModifierRadiusLoc","CreateFogModifierRect","CreateForce","CreateGroup","CreateImage","CreateItem","CreateItemPool","CreateLeaderboard","CreateLearnCommandButtonEffect","CreateMIDISound","CreateMinimapIcon","CreateMinimapIconAtLoc","CreateMinimapIconOnUnit","CreateMultiboard","CreateQuest","CreateRegion","CreateSound","CreateSoundFilenameWithLabel","CreateSoundFromLabel","CreateTextTag","CreateTimer","CreateTimerDialog","CreateTrackable","CreateTrigger","CreateUbersplat","CreateUnit","CreateUnitAtLoc","CreateUnitAtLocByName","CreateUnitByName","CreateUnitPool","CreateUpgradeCommandButtonEffect","CreepsOnMap","CripplePlayer","DebugFI","DebugS","DebugUnitID","DecUnitAbilityLevel","DefeatConditionSetDescription","DefineStartLocation","DefineStartLocationLoc","Deg2Rad","DestroyBoolExpr","DestroyCommandButtonEffect","DestroyCondition","DestroyDefeatCondition","DestroyEffect","DestroyFilter","DestroyFogModifier","DestroyForce","DestroyGroup","DestroyImage","DestroyItemPool","DestroyLeaderboard","DestroyLightning","DestroyMinimapIcon","DestroyMultiboard","DestroyQuest","DestroyTextTag","DestroyTimer","DestroyTimerDialog","DestroyTrigger","DestroyUbersplat","DestroyUnitPool","DestructableRestoreLife","DialogAddButton","DialogAddQuitButton","DialogClear","DialogCreate","DialogDestroy","DialogDisplay","DialogSetMessage","DisablePathing","DisableRestartMission","DisableTrigger","DisallowHeroGlowOnUnit","DisplayCineFilter","DisplayLoadDialog","DisplayText","DisplayTextI","DisplayTextII","DisplayTextIII","DisplayTextToPlayer","DisplayTimedTextFromPlayer","DisplayTimedTextToPlayer","DoAiScriptDebug","DoNotSaveReplay","EnableCameraBlocker","EnableDragSelect","EnableMinimapFilterButtons","EnableOcclusion","EnablePreSelect","EnableSelect","EnableTrigger","EnableUserControl","EnableUserUI","EnableWeatherEffect","EnableWorldFogBoundary","EndCinematicScene","EndGame","EndThematicMusic","EnumDestructablesInRect","EnumItemsInRect","ExecuteFunc","FillGuardPosts","Filter","FinishUbersplat","FirstOfGroup","FlashQuestDialogButton","FlushChildHashtable","FlushGameCache","FlushParentHashtable","FlushStoredBoolean","FlushStoredInteger","FlushStoredMission","FlushStoredReal","FlushStoredString","FlushStoredUnit","FogEnable","FogMaskEnable","FogModifierStart","FogModifierStop","ForceAddPlayer","ForceCampaignSelectScreen","ForceCinematicSubtitles","ForceClear","ForceEnumAllies","ForceEnumEnemies","ForceEnumPlayers","ForceEnumPlayersCounted","ForcePlayerStartLocation","ForceQuestDialogUpdate","ForceRemovePlayer","ForceUICancel","ForceUIKey","ForForce","ForGroup","GetAbilityEffect","GetAbilityEffectById","GetAbilitySound","GetAbilitySoundById","GetAIDifficulty","GetAiPlayer","GetAllianceTarget","GetAllyColorFilterState","GetBuilding","GetCameraFieldControlledByInput","GetCameraMargin","GetCreepCamp","GetCreepCampFilterState","GetCustomCampaignButtonVisible","GetDefaultDifficulty","GetDestructableLife","GetDestructableMaxLife","GetDestructableName","GetDestructableOccluderHeight","GetDestructableTypeId","GetDestructableX","GetDestructableY","GetDialogueSpeakerNameKey","GetDialogueTextKey","GetEnemyBase","GetEnemyExpansion","GetEnemyPower","GetExpansionFoe","GetExpansionPeon","GetExpansionX","GetExpansionY","GetExpiredTimer","GetGameTypeSelected","GetGoldOwned","GetHandleId","GetHeroAgi","GetHeroId","GetHeroInt","GetHeroLevelAI","GetHeroProperName","GetHeroSkillPoints","GetHeroStr","GetHeroXP","GetItemCharges","GetItemEquipmentType","GetItemLevel","GetItemPlayer","GetItemTag","GetItemType","GetItemTypeId","GetItemUserData","GetItemX","GetItemY","GetLastCommand","GetLastData","GetLightningColorA","GetLightningColorB","GetLightningColorG","GetLightningColorR","GetLocalizedHotkey","GetLocalizedString","GetLocationX","GetLocationY","GetLocationZ","GetMegaTarget","GetMinesOwned","GetNextExpansion","GetPlayerColor","GetPlayerController","GetPlayerName","GetPlayers","GetPlayerSelectable","GetPlayerSlotState","GetPlayerStartLocation","GetPlayerTaxRate","GetPlayerTeam","GetPlayerUnitTypeCount","GetRandomInt","GetRandomReal","GetRectCenterX","GetRectCenterY","GetRectMaxX","GetRectMaxY","GetRectMinX","GetRectMinY","GetResourceAmount","GetSoundDuration","GetSoundFileDuration","GetSoundIsLoading","GetSoundIsPlaying","GetStartLocPrio","GetStartLocPrioSlot","GetStoredBoolean","GetStoredInteger","GetStoredReal","GetStoredString","GetTeams","GetTerrainCliffLevel","GetTerrainType","GetTerrainVariance","GetTimeOfDayScale","GetTownUnitCount","GetUnitAbilityLevel","GetUnitAcquireRange","GetUnitBuildTime","GetUnitCount","GetUnitCountDone","GetUnitCurrentOrder","GetUnitDefaultAcquireRange","GetUnitDefaultFlyHeight","GetUnitDefaultPropWindow","GetUnitDefaultTurnSpeed","GetUnitFlyHeight","GetUnitGoldCost","GetUnitPointValue","GetUnitPointValueByType","GetUnitPropWindow","GetUnitTurnSpeed","GetUnitUserData","GetUnitWoodCost","GetUpgradeGoldCost","GetUpgradeLevel","GetUpgradeWoodCost","GetWidgetLife","GetWidgetX","GetWidgetY","GetWorldBounds","GroupAddUnit","GroupClear","GroupEnumUnitsInRange","GroupEnumUnitsInRangeCounted","GroupEnumUnitsInRangeOfLoc","GroupEnumUnitsInRangeOfLocCounted","GroupEnumUnitsInRect","GroupEnumUnitsInRectCounted","GroupEnumUnitsOfPlayer","GroupEnumUnitsOfType","GroupEnumUnitsOfTypeCounted","GroupEnumUnitsSelected","GroupImmediateOrder","GroupImmediateOrderById","GroupPointOrder","GroupPointOrderById","GroupPointOrderByIdLoc","GroupPointOrderLoc","GroupRemoveUnit","GroupTargetOrder","GroupTargetOrderById","GroupTimedLife","HarvestGold","HarvestWood","HaveSavedBoolean","HaveSavedHandle","HaveSavedInteger","HaveSavedReal","HaveSavedString","HaveStoredBoolean","HaveStoredInteger","HaveStoredReal","HaveStoredString","HaveStoredUnit","HeroGlowIsAllowedOnUnit","I2R","I2S","IgnoredUnits","IncUnitAbilityLevel","InitAssault","InitGameCache","InitHashtable","IsCineFilterDisplayed","IsDestructableInvulnerable","IsFogEnabled","IsFogMaskEnabled","IsGameTypeSupported","IsItemEquipped","IsItemIdPawnable","IsItemIdPowerup","IsItemIdSellable","IsItemInBag","IsItemInvulnerable","IsItemOwned","IsItemPawnable","IsItemPowerup","IsItemSellable","IsItemVisible","IsLeaderboardDisplayed","IsLocationInRegion","IsMapFlagSet","IsMultiboardDisplayed","IsMultiboardMinimized","IsNoDefeatCheat","IsNoVictoryCheat","IsPlayerRacePrefSet","IsPointBlighted","IsPointInRegion","IsQuestCompleted","IsQuestDiscovered","IsQuestEnabled","IsQuestFailed","IsQuestItemCompleted","IsQuestRequired","IssueBuildOrder","IssueBuildOrderById","IssueImmediateOrder","IssueImmediateOrderById","IssueInstantPointOrder","IssueInstantPointOrderById","IssueInstantTargetOrder","IssueInstantTargetOrderById","IssueNeutralImmediateOrder","IssueNeutralImmediateOrderById","IssueNeutralPointOrder","IssueNeutralPointOrderById","IssueNeutralTargetOrder","IssueNeutralTargetOrderById","IssuePointOrder","IssuePointOrderById","IssuePointOrderByIdLoc","IssuePointOrderLoc","IssueTargetOrder","IssueTargetOrderById","IsSuspendedXP","IsTerrainPathable","IsTimerDialogDisplayed","IsTowered","IsTriggerEnabled","IsTriggerWaitOnSleeps","IsUnitInRegion","IsUnitPaused","ItemPoolAddItemType","ItemPoolRemoveItemType","KillDestructable","KillSoundWhenDone","KillUnit","LeaderboardAddItem","LeaderboardClear","LeaderboardDisplay","LeaderboardGetItemCount","LeaderboardGetLabelText","LeaderboardGetPlayerIndex","LeaderboardHasPlayerItem","LeaderboardRemoveItem","LeaderboardRemovePlayerItem","LeaderboardSetItemLabel","LeaderboardSetItemLabelColor","LeaderboardSetItemStyle","LeaderboardSetItemValue","LeaderboardSetItemValueColor","LeaderboardSetLabel","LeaderboardSetLabelColor","LeaderboardSetSizeByItemCount","LeaderboardSetStyle","LeaderboardSetValueColor","LeaderboardSortItemsByLabel","LeaderboardSortItemsByPlayer","LeaderboardSortItemsByValue","LoadAbilityHandle","LoadBoolean","LoadBooleanExprHandle","LoadButtonHandle","LoadDefeatConditionHandle","LoadDestructableHandle","LoadDialogHandle","LoadEffectHandle","LoadFogModifierHandle","LoadFogStateHandle","LoadForceHandle","LoadFrameHandle","LoadGame","LoadGroupHandle","LoadHashtableHandle","LoadImageHandle","LoadInteger","LoadItemHandle","LoadItemPoolHandle","LoadLeaderboardHandle","LoadLightningHandle","LoadLocationHandle","LoadMultiboardHandle","LoadMultiboardItemHandle","LoadPlayerHandle","LoadQuestHandle","LoadQuestItemHandle","LoadReal","LoadRectHandle","LoadRegionHandle","LoadSoundHandle","LoadStr","LoadTextTagHandle","LoadTimerDialogHandle","LoadTimerHandle","LoadTrackableHandle","LoadTriggerActionHandle","LoadTriggerConditionHandle","LoadTriggerEventHandle","LoadTriggerHandle","LoadUbersplatHandle","LoadUnitHandle","LoadUnitPoolHandle","LoadWidgetHandle","LoadZepWave","Location","MeleeDifficulty","MergeUnits","MoveLightning","MoveLightningEx","MoveLocation","MoveRectTo","MoveRectToLoc","MultiboardClear","MultiboardDisplay","MultiboardGetColumnCount","MultiboardGetItem","MultiboardGetRowCount","MultiboardGetTitleText","MultiboardMinimize","MultiboardReleaseItem","MultiboardSetColumnCount","MultiboardSetItemIcon","MultiboardSetItemsIcon","MultiboardSetItemsStyle","MultiboardSetItemStyle","MultiboardSetItemsValue","MultiboardSetItemsValueColor","MultiboardSetItemsWidth","MultiboardSetItemValue","MultiboardSetItemValueColor","MultiboardSetItemWidth","MultiboardSetRowCount","MultiboardSetTitleText","MultiboardSetTitleTextColor","MultiboardSuppressDisplay","NewSoundEnvironment","Not","Or","PanCameraTo","PanCameraToTimed","PanCameraToTimedWithZ","PanCameraToWithZ","PauseCompAI","PauseGame","PauseTimer","PauseUnit","PingMinimap","PingMinimapEx","PlaceRandomItem","PlaceRandomUnit","PlayCinematic","PlayerGetLeaderboard","PlayerSetLeaderboard","PlayModelCinematic","PlayMusic","PlayMusicEx","PlayThematicMusic","PlayThematicMusicEx","PopLastCommand","Pow","Preload","PreloadEnd","PreloadEndEx","Preloader","PreloadGenClear","PreloadGenEnd","PreloadGenStart","PreloadRefresh","PreloadStart","PurchaseZeppelin","QuestCreateItem","QuestItemSetCompleted","QuestItemSetDescription","QuestSetCompleted","QuestSetDescription","QuestSetDiscovered","QuestSetEnabled","QuestSetFailed","QuestSetIconPath","QuestSetRequired","QuestSetTitle","QueueDestructableAnimation","QueueUnitAnimation","R2I","R2S","R2SW","Rad2Deg","Rect","RectFromLoc","RecycleGuardPosition","RegionAddCell","RegionAddCellAtLoc","RegionAddRect","RegionClearCell","RegionClearCellAtLoc","RegionClearRect","RegisterStackedSound","ReloadGame","ReloadGameCachesFromDisk","RemoveAllGuardPositions","RemoveDestructable","RemoveGuardPosition","RemoveInjuries","RemoveItem","RemoveItemFromAllStock","RemoveItemFromStock","RemoveLocation","RemovePlayer","RemoveRect","RemoveRegion","RemoveSavedBoolean","RemoveSavedHandle","RemoveSavedInteger","RemoveSaveDirectory","RemoveSavedReal","RemoveSavedString","RemoveSiege","RemoveUnit","RemoveUnitFromAllStock","RemoveUnitFromStock","RemoveWeatherEffect","RenameSaveDirectory","ResetCaptainLocs","ResetTerrainFog","ResetToGameCamera","ResetTrigger","ResetUbersplat","ResetUnitLookAt","RestartGame","RestoreUnit","ResumeMusic","ResumeTimer","ReturnGuardPosts","ReviveHero","ReviveHeroLoc","S2I","S2R","SaveAbilityHandle","SaveAgentHandle","SaveBoolean","SaveBooleanExprHandle","SaveButtonHandle","SaveDefeatConditionHandle","SaveDestructableHandle","SaveDialogHandle","SaveEffectHandle","SaveFogModifierHandle","SaveFogStateHandle","SaveForceHandle","SaveFrameHandle","SaveGame","SaveGameCache","SaveGameCheckpoint","SaveGameExists","SaveGroupHandle","SaveHashtableHandle","SaveImageHandle","SaveInteger","SaveItemHandle","SaveItemPoolHandle","SaveLeaderboardHandle","SaveLightningHandle","SaveLocationHandle","SaveMultiboardHandle","SaveMultiboardItemHandle","SavePlayerHandle","SaveQuestHandle","SaveQuestItemHandle","SaveReal","SaveRectHandle","SaveRegionHandle","SaveSoundHandle","SaveStr","SaveTextTagHandle","SaveTimerDialogHandle","SaveTimerHandle","SaveTrackableHandle","SaveTriggerActionHandle","SaveTriggerConditionHandle","SaveTriggerEventHandle","SaveTriggerHandle","SaveUbersplatHandle","SaveUnitHandle","SaveUnitPoolHandle","SaveWidgetHandle","SelectHeroSkill","SelectUnit","SetAllianceTarget","SetAllItemTypeSlots","SetAllUnitTypeSlots","SetAllyColorFilterState","SetAltMinimapIcon","SetAmphibious","SetBlight","SetBlightLoc","SetBlightPoint","SetBlightRect","SetCameraBounds","SetCameraField","SetCameraFieldControlledByInput","SetCameraOrientController","SetCameraPosition","SetCameraQuickPosition","SetCameraRotateMode","SetCameraTargetController","SetCampaignAI","SetCampaignAvailable","SetCampaignMenuRace","SetCampaignMenuRaceEx","SetCaptainChanges","SetCaptainHome","SetCineFilterBlendMode","SetCineFilterDuration","SetCineFilterEndColor","SetCineFilterEndUV","SetCineFilterStartColor","SetCineFilterStartUV","SetCineFilterTexMapFlags","SetCineFilterTexture","SetCinematicAudio","SetCinematicCamera","SetCinematicScene","SetCreatureDensity","SetCreepCampFilterState","SetCustomCampaignButtonVisible","SetDayNightModels","SetDefaultDifficulty","SetDefendPlayer","SetDestructableAnimation","SetDestructableAnimationSpeed","SetDestructableColor","SetDestructableInvulnerable","SetDestructableLife","SetDestructableMaxLife","SetDestructableOccluderHeight","SetDestructableVertexColor","SetDialogueSpeakerNameKey","SetDialogueTextKey","SetDoodadAnimation","SetDoodadAnimationRect","SetDoodadColor","SetDoodadColorRect","SetEdCinematicAvailable","SetEnemyStartLocPrio","SetEnemyStartLocPrioCount","SetExpansion","SetFloatGameState","SetFogStateRadius","SetFogStateRadiusLoc","SetFogStateRect","SetGameDifficulty","SetGamePlacement","SetGameSpeed","SetGameTypeSupported","SetGroupsFlee","SetHDWaterParams","SetHDWaterParamsEx","SetHeroAgi","SetHeroesBuyItems","SetHeroesFlee","SetHeroesTakeItems","SetHeroInt","SetHeroLevel","SetHeroLevels","SetHeroStr","SetHeroXP","SetIgnoreInjured","SetImageAboveWater","SetImageColor","SetImageConstantHeight","SetImagePosition","SetImageRender","SetImageRenderAlways","SetImageType","SetIntegerGameState","SetIntroShotModel","SetIntroShotText","SetItemCharges","SetItemColor","SetItemDropID","SetItemDropOnDeath","SetItemDroppable","SetItemInvulnerable","SetItemPawnable","SetItemPlayer","SetItemPosition","SetItemTypeSlots","SetItemUserData","SetItemVisible","SetLightningColor","SetMapDescription","SetMapFlag","SetMapMusic","SetMapName","SetMaxCheckpointSaves","SetMeleeAI","SetMinimapIconOrphanDestroy","SetMinimapIconVisible","SetMissionAvailable","SetMusicPlayPosition","SetMusicVolume","SetNewHeroes","SetOpCinematicAvailable","SetPeonsRepair","SetPlayerAbilityAvailable","SetPlayerAlliance","SetPlayerColor","SetPlayerController","SetPlayerName","SetPlayerOnScoreScreen","SetPlayerRacePreference","SetPlayerRaceSelectable","SetPlayerRaceSkin","SetPlayers","SetPlayerStartLocation","SetPlayerState","SetPlayerTaxRate","SetPlayerTeam","SetPlayerUnitsOwner","SetPortraitLight","SetProduce","SetRandomPaths","SetRandomSeed","SetRect","SetRectFromLoc","SetReplacementCount","SetReservedLocalHeroButtons","SetResourceAmount","SetResourceDensity","SetSkyModel","SetSlowChopping","SetSmartArtillery","SetSoundChannel","SetSoundConeAngles","SetSoundConeOrientation","SetSoundDistanceCutoff","SetSoundDistances","SetSoundDuration","SetSoundFacialAnimationGroupLabel","SetSoundFacialAnimationLabel","SetSoundFacialAnimationSetFilepath","SetSoundParamsFromLabel","SetSoundPitch","SetSoundPlayPosition","SetSoundPosition","SetSoundVelocity","SetSoundVolume","SetStagePoint","SetStartLocPrio","SetStartLocPrioCount","SetTargetHeroes","SetTeams","SetTerrainFog","SetTerrainFogEx","SetTerrainFogExV","SetTerrainPathable","SetTerrainType","SetTextTagAge","SetTextTagColor","SetTextTagFadepoint","SetTextTagLifespan","SetTextTagPermanent","SetTextTagPos","SetTextTagPosUnit","SetTextTagSuspended","SetTextTagText","SetTextTagVelocity","SetTextTagVisibility","SetThematicMusicPlayPosition","SetThematicMusicVolume","SetTimeOfDayScale","SetTutorialCleared","SetUbersplatRender","SetUbersplatRenderAlways","SetUnitAbilityLevel","SetUnitAcquireRange","SetUnitAnimation","SetUnitAnimationByIndex","SetUnitAnimationWithRarity","SetUnitBlendTime","SetUnitColor","SetUnitCreepGuard","SetUnitExploded","SetUnitFacing","SetUnitFacingTimed","SetUnitFlyHeight","SetUnitFog","SetUnitInvulnerable","SetUnitLookAt","SetUnitMoveSpeed","SetUnitOwner","SetUnitPathing","SetUnitPosition","SetUnitPositionLoc","SetUnitPropWindow","SetUnitRescuable","SetUnitRescueRange","SetUnitScale","SetUnitsFlee","SetUnitState","SetUnitTimeScale","SetUnitTurnSpeed","SetUnitTypeSlots","SetUnitUseFood","SetUnitUserData","SetUnitVertexColor","SetUnitX","SetUnitY","SetUpgrade","SetWatchMegaTargets","SetWaterBaseColor","SetWaterDeforms","SetWidgetLife","ShiftTownSpot","ShowDestructable","ShowImage","ShowInterface","ShowUbersplat","ShowUnit","Sin","SkinManagerGetLocalPath","Sleep","SquareRoot","StartCampaignAI","StartGetEnemyBase","StartMeleeAI","StartSound","StartSoundEx","StartThread","StopCamera","StopGathering","StopMusic","StopSound","StoreBoolean","StoreInteger","StoreReal","StoreString","StoreUnit","StringCase","StringHash","StringLength","SubString","SuicidePlayer","SuicidePlayerUnits","SuicideUnit","SuicideUnitEx","SuspendHeroXP","SuspendTimeOfDay","SyncSelections","SyncStoredBoolean","SyncStoredInteger","SyncStoredReal","SyncStoredString","SyncStoredUnit","Tan","TeleportCaptain","TerrainDeformCrater","TerrainDeformRandom","TerrainDeformRipple","TerrainDeformStop","TerrainDeformStopAll","TerrainDeformWave","TimerDialogDisplay","TimerDialogSetRealTimeRemaining","TimerDialogSetSpeed","TimerDialogSetTimeColor","TimerDialogSetTitle","TimerDialogSetTitleColor","TimerGetElapsed","TimerGetRemaining","TimerGetTimeout","TimerStart","TownHasHall","TownHasMine","TownThreatened","TownWithMine","TriggerAddAction","TriggerAddCondition","TriggerClearActions","TriggerClearConditions","TriggerEvaluate","TriggerExecute","TriggerExecuteWait","TriggerRegisterCommandEvent","TriggerRegisterDeathEvent","TriggerRegisterDialogButtonEvent","TriggerRegisterDialogEvent","TriggerRegisterEnterRegion","TriggerRegisterFilterUnitEvent","TriggerRegisterGameEvent","TriggerRegisterGameStateEvent","TriggerRegisterLeaveRegion","TriggerRegisterPlayerAllianceChange","TriggerRegisterPlayerChatEvent","TriggerRegisterPlayerEvent","TriggerRegisterPlayerStateEvent","TriggerRegisterPlayerUnitEvent","TriggerRegisterTimerEvent","TriggerRegisterTimerExpireEvent","TriggerRegisterTrackableHitEvent","TriggerRegisterTrackableTrackEvent","TriggerRegisterUnitEvent","TriggerRegisterUnitInRange","TriggerRegisterUnitStateEvent","TriggerRegisterUpgradeCommandEvent","TriggerRegisterVariableEvent","TriggerRemoveAction","TriggerRemoveCondition","TriggerSleepAction","TriggerSyncReady","TriggerSyncStart","TriggerWaitForSound","TriggerWaitOnSleeps","UnitAddAbility","UnitAddIndicator","UnitAddItem","UnitAddItemById","UnitAddItemToSlotById","UnitAddSleep","UnitAddSleepPerm","UnitAddType","UnitAlive","UnitApplyTimedLife","UnitCanEquipItemOfEquipmentType","UnitCanSleep","UnitCanSleepPerm","UnitCountBuffsEx","UnitDamagePoint","UnitDamageTarget","UnitDropItemPoint","UnitDropItemSlot","UnitDropItemTarget","UnitEquipItem","UnitExtendedInventorySize","UnitHasAnyItemEquiped","UnitHasBuffsEx","UnitHasItem","UnitHasItemBagged","UnitHasItemEquipmentOfType","UnitHasItemEquipped","UnitHasLoadoutSlotEmpty","UnitIgnoreAlarm","UnitIgnoreAlarmToggled","UnitInventorySize","UnitInvis","UnitIsSleeping","UnitItemInBagSlot","UnitItemInEquipmentSlot","UnitItemInSlot","UnitMakeAbilityPermanent","UnitModifySkillPoints","UnitPauseTimedLife","UnitPoolAddUnitType","UnitPoolRemoveUnitType","UnitRemoveAbility","UnitRemoveBuffs","UnitRemoveBuffsEx","UnitRemoveItem","UnitRemoveItemFromSlot","UnitRemoveType","UnitResetCooldown","UnitSetConstructionProgress","UnitSetUpgradeProgress","UnitSetUsesAltIcon","UnitShareVision","UnitStripHeroLevel","UnitSuspendDecay","UnitUnequipItem","UnitUnequipItemFromSlot","UnitUseItem","UnitUseItemPoint","UnitUseItemTarget","UnitWakeUp","UnregisterStackedSound","Unsummon","VersionCompatible","VersionGet","VersionSupported","VolumeGroupReset","VolumeGroupSetVolume","WaitGetEnemyBase","WaygateActivate","WaygateGetDestinationX","WaygateGetDestinationY","WaygateIsActive","WaygateSetDestination"],du=["AbortCinematicFadeBJ","AcosBJ","AddHeroXPSwapped","AddItemToStockBJ","AddLightningLoc","AddResourceAmountBJ","AddSpecialEffectLocBJ","AddSpecialEffectTargetUnitBJ","AddUnitAnimationPropertiesBJ","AddUnitToStockBJ","AddWeatherEffectSaveLast","AdjustCameraBoundsBJ","AdjustCameraBoundsForPlayerBJ","AdjustPlayerStateBJ","AdjustPlayerStateSimpleBJ","AllowHeroGlowOnAllUnitsBJ","AllowHeroGlowOnUnitBJ","AllowVictoryDefeat","AngleBetweenPoints","AsinBJ","Atan2BJ","AtanBJ","AttachSoundToUnitBJ","BJDebugMsg","BlightGoldMineForPlayer","BlightGoldMineForPlayerBJ","BlzAddAbilityBooleanLevelArrayFieldBJ","BlzAddAbilityIntegerLevelArrayFieldBJ","BlzAddAbilityRealLevelArrayFieldBJ","BlzAddAbilityStringLevelArrayFieldBJ","BlzAllUnitsEnableAurasBJ","BlzAllUnitsEnableAurasBJEnum","BlzClearHDWaterColorOverrideBJ","BlzEnableAuras","BlzIsLastInstanceObjectFunctionSuccessful","BlzItemAddAbilityBJ","BlzItemRemoveAbilityBJ","BlzRemoveAbilityBooleanLevelArrayFieldBJ","BlzRemoveAbilityIntegerLevelArrayFieldBJ","BlzRemoveAbilityRealLevelArrayFieldBJ","BlzRemoveAbilityStringLevelArrayFieldBJ","BlzSetAbilityBooleanFieldBJ","BlzSetAbilityBooleanLevelArrayFieldBJ","BlzSetAbilityBooleanLevelFieldBJ","BlzSetAbilityIntegerFieldBJ","BlzSetAbilityIntegerLevelArrayFieldBJ","BlzSetAbilityIntegerLevelFieldBJ","BlzSetAbilityRealFieldBJ","BlzSetAbilityRealLevelArrayFieldBJ","BlzSetAbilityRealLevelFieldBJ","BlzSetAbilityStringFieldBJ","BlzSetAbilityStringLevelArrayFieldBJ","BlzSetAbilityStringLevelFieldBJ","BlzSetHDWaterColorBJ","BlzSetHDWaterColorOverrideBJ","BlzSetHDWaterEdgeSoftnessBJ","BlzSetHDWaterEmissivityBJ","BlzSetHDWaterEnvMapStrengthBJ","BlzSetHDWaterMaxOpacityBJ","BlzSetHDWaterMinOpacityBJ","BlzSetHDWaterReflectivityBJ","BlzSetHDWaterVertexDisplacementBJ","BlzSetHDWaterWaveStrengthBJ","BlzSetItemBooleanFieldBJ","BlzSetItemIntegerFieldBJ","BlzSetItemRealFieldBJ","BlzSetItemStringFieldBJ","BlzSetSingleDoodadAnimationBJ","BlzSetSingleDoodadColorBJ","BlzSetTerrainFogColorBJ","BlzSetTerrainFogDensityBJ","BlzSetTerrainFogDrawOverSkyBJ","BlzSetTerrainFogHeightEndBJ","BlzSetTerrainFogHeightStartBJ","BlzSetTerrainFogLinearEndBJ","BlzSetTerrainFogLinearStartBJ","BlzSetTerrainFogMaxLinearDensityBJ","BlzSetTerrainFogStyleBJ","BlzSetTerrainFogZEndBJ","BlzSetTerrainFogZStartBJ","BlzSetUnitBooleanFieldBJ","BlzSetUnitIntegerFieldBJ","BlzSetUnitRealFieldBJ","BlzSetUnitStringFieldBJ","BlzSetUnitWeaponBooleanFieldBJ","BlzSetUnitWeaponIntegerFieldBJ","BlzSetUnitWeaponRealFieldBJ","BlzSetUnitWeaponStringFieldBJ","CameraClearNoiseForPlayer","CameraResetSmoothingFactorBJ","CameraSetEQNoiseForPlayer","CameraSetSmoothingFactorBJ","CameraSetSourceNoiseForPlayer","CameraSetTargetNoiseForPlayer","CameraSetupApplyForPlayer","CameraSetupApplyForPlayerSmooth","CameraSetupGetFieldSwap","CampaignMinimapIconLocBJ","CampaignMinimapIconUnitBJ","CancelCineSceneBJ","ChangeElevatorHeight","ChangeElevatorWallBlocker","ChangeElevatorWalls","CheckInitPlayerSlotAvailability","CheckItemcodeStatus","CheckItemStatus","ChooseRandomCreepBJ","ChooseRandomItemBJ","ChooseRandomItemExBJ","ChooseRandomItemExWithFilterAndIncludesBJ","ChooseRandomItemExWithFilterBJ","ChooseRandomNPBuildingBJ","CinematicFadeBJ","CinematicFadeCommonBJ","CinematicFilterGenericBJ","CinematicModeBJ","CinematicModeExBJ","ClearMapMusicBJ","ClearSelectionForPlayer","ClearTextMessagesBJ","ClearWantDestroyGroupBJ","CommentString","CompareLocationsBJ","CompareRectsBJ","ConditionalTriggerExecute","ConfigureNeutralVictim","ContinueCinematicFadeAfterBJ","ContinueCinematicFadeBJ","ConvertedPlayer","CopySaveGameBJ","CosBJ","CountLivingPlayerUnitsOfTypeId","CountPlayersInForceBJ","CountPlayersInForceEnum","CountUnitsInGroup","CountUnitsInGroupEnum","CreateBuildCommandButtonEffectBJ","CreateCommandButtonEffectBJ","CreateCommonCommandButtonEffectBJ","CreateCorpseLocBJ","CreateDeadDestructableLocBJ","CreateDefeatConditionBJ","CreateDestructableLoc","CreateFogModifierRadiusLocBJ","CreateFogModifierRadiusLocSimple","CreateFogModifierRectBJ","CreateFogModifierRectSimple","CreateImageBJ","CreateItemLoc","CreateLeaderboardBJ","CreateLearnCommandButtonEffectBJ","CreateMinimapIconAtLocBJ","CreateMinimapIconBJ","CreateMinimapIconOnUnitBJ","CreateMultiboardBJ","CreateNUnitsAtLoc","CreateNUnitsAtLocFacingLocBJ","CreatePermanentCorpseLocBJ","CreateQuestBJ","CreateQuestItemBJ","CreateTextTagLocBJ","CreateTextTagUnitBJ","CreateTimerBJ","CreateTimerDialogBJ","CreateTrainCommandButtonEffectBJ","CreateUbersplatBJ","CreateUnitAtLocSaveLast","CreateUpgradeCommandButtonEffectBJ","CustomDefeatBJ","CustomDefeatDialogBJ","CustomDefeatLoadBJ","CustomDefeatQuitBJ","CustomDefeatReduceDifficultyBJ","CustomDefeatRestartBJ","CustomVictoryBJ","CustomVictoryDialogBJ","CustomVictoryOkBJ","CustomVictoryQuitBJ","CustomVictorySkipBJ","DecUnitAbilityLevelSwapped","DefeatConditionSetDescriptionBJ","DelayedSuspendDecay","DelayedSuspendDecayBoneEnum","DelayedSuspendDecayCreate","DelayedSuspendDecayFleshEnum","DelayedSuspendDecayStopAnimEnum","DestroyDefeatConditionBJ","DestroyEffectAfterTimeBJ","DestroyEffectAsyncBJ","DestroyEffectBJ","DestroyLeaderboardBJ","DestroyLightningBJ","DestroyMultiboardBJ","DestroyQuestBJ","DestroyTextTagBJ","DestroyTimerBJ","DestroyTimerDialogBJ","DestructableAddIndicatorBJ","DetectGameStarted","DialogAddButtonBJ","DialogAddButtonWithHotkeyBJ","DialogClearBJ","DialogDisplayBJ","DialogSetMessageBJ","DisallowHeroGlowOnAllUnitsBJ","DisallowHeroGlowOnUnitBJ","DisplayCineFilterBJ","DisplayTextToForce","DisplayTimedTextToForce","DistanceBetweenPoints","DoesUnitGenerateAlarms","DoNothing","DoTransmissionBasicsXYBJ","EnableCreepSleepBJ","EnableDawnDusk","EnableOcclusionBJ","EnableWorldFogBoundaryBJ","EndGameBJ","EndThematicMusicBJ","EnumDestructablesInCircleBJ","EnumDestructablesInCircleBJFilter","EnumDestructablesInRectAll","EnumItemsInRectBJ","EnumUnitsSelected","ExplodeUnitBJ","FFAInitPlayerSlots","FindElevatorWallBlockerEnum","FinishCinematicFadeAfterBJ","FinishCinematicFadeBJ","FlashQuestDialogButtonBJ","FlushChildHashtableBJ","FlushGameCacheBJ","FlushParentHashtableBJ","FlushStoredMissionBJ","FogEnableOff","FogEnableOn","FogMaskEnableOff","FogMaskEnableOn","ForceAddPlayerSimple","ForceCinematicSubtitlesBJ","ForcePickRandomPlayer","ForcePickRandomPlayerEnum","ForceRemovePlayerSimple","ForceSetLeaderboardBJ","ForceUICancelBJ","ForceUIKeyBJ","ForGroupBJ","GameOverDialogBJ","GetAbilityEffectBJ","GetAbilityName","GetAbilitySoundBJ","GetAttackedUnitBJ","GetBooleanAnd","GetBooleanOr","GetCameraBoundsMapRect","GetClickedButtonBJ","GetClickedDialogBJ","GetConvertedPlayerId","GetCurrentCameraBoundsMapRectBJ","GetCurrentCameraSetup","GetDestructableLoc","GetDyingDestructable","GetElevatorHeight","GetEntireMapRect","GetEquipmentInventoryIndexOfEquipmentTypeBJ","GetEquipmentInventoryIndexOfItemTypeBJ","GetFadeFromSeconds","GetFadeFromSecondsAsReal","GetForceOfPlayer","GetForLoopIndexA","GetForLoopIndexB","GetHandleIdBJ","GetHeroStatBJ","GetInventoryBagIndexOfEquipmentTypeBJ","GetInventoryBagIndexOfItemTypeBJ","GetInventoryIndexOfItemTypeBJ","GetIssuedOrderIdBJ","GetItemEquippedByHeroOfEquipmentTypeBJ","GetItemEquippedByHeroOfTypeBJ","GetItemLifeBJ","GetItemLoc","GetItemOfEquipmentTypeFromUnitBagBJ","GetItemOfTypeFromUnitBagBJ","GetItemOfTypeFromUnitBJ","GetKillingUnitBJ","GetLastCreatedButtonBJ","GetLastCreatedCommandButtonEffectBJ","GetLastCreatedDefeatConditionBJ","GetLastCreatedDestructable","GetLastCreatedEffectBJ","GetLastCreatedFogModifier","GetLastCreatedGameCacheBJ","GetLastCreatedGroup","GetLastCreatedGroupEnum","GetLastCreatedHashtableBJ","GetLastCreatedImage","GetLastCreatedItem","GetLastCreatedLeaderboard","GetLastCreatedLightningBJ","GetLastCreatedMinimapIcon","GetLastCreatedMultiboard","GetLastCreatedQuestBJ","GetLastCreatedQuestItemBJ","GetLastCreatedTerrainDeformation","GetLastCreatedTextTag","GetLastCreatedTimerBJ","GetLastCreatedTimerDialogBJ","GetLastCreatedUbersplat","GetLastCreatedUnit","GetLastCreatedWeatherEffect","GetLastEquippedItem","GetLastHauntedGoldMine","GetLastPlayedMusic","GetLastPlayedSound","GetLastRemovedItem","GetLastReplacedUnitBJ","GetLastRestoredUnitBJ","GetLastTransmissionDurationBJ","GetLastUnequippedItem","GetLearnedSkillBJ","GetLightningColorABJ","GetLightningColorBBJ","GetLightningColorGBJ","GetLightningColorRBJ","GetLoadedUnitBJ","GetPlayableMapRect","GetPlayerHandicapBJ","GetPlayerHandicapDamageBJ","GetPlayerHandicapReviveTimeBJ","GetPlayerHandicapXPBJ","GetPlayersAll","GetPlayersAllies","GetPlayersByMapControl","GetPlayersEnemies","GetPlayersMatching","GetPlayerStartLocationLoc","GetPlayerStartLocationX","GetPlayerStartLocationY","GetPlayerTaxRateBJ","GetPlayerTechCountSimple","GetPlayerTechMaxAllowedSwap","GetRandomDirectionDeg","GetRandomLocInRect","GetRandomPercentageBJ","GetRandomSubGroup","GetRandomSubGroupEnum","GetRectCenter","GetRectFromCircleBJ","GetRectHeightBJ","GetRectWidthBJ","GetSoundDurationBJ","GetSoundFileDurationBJ","GetSoundIsPlayingBJ","GetStoredBooleanBJ","GetStoredIntegerBJ","GetStoredRealBJ","GetStoredStringBJ","GetTerrainCliffLevelBJ","GetTerrainTypeBJ","GetTerrainVarianceBJ","GetTimeOfDay","GetTimeOfDayScalePercentBJ","GetTransmissionDuration","GetTransportUnitBJ","GetUnitAbilityLevelSwapped","GetUnitDefaultPropWindowBJ","GetUnitLifePercent","GetUnitManaPercent","GetUnitPropWindowBJ","GetUnitsInRangeOfLocAll","GetUnitsInRangeOfLocMatching","GetUnitsInRectAll","GetUnitsInRectMatching","GetUnitsInRectOfPlayer","GetUnitsInRectOfPlayerFilter","GetUnitsOfPlayerAll","GetUnitsOfPlayerAndTypeId","GetUnitsOfPlayerAndTypeIdFilter","GetUnitsOfPlayerMatching","GetUnitsOfTypeIdAll","GetUnitsOfTypeIdAllFilter","GetUnitsSelectedAll","GetUnitStatePercent","GetUnitStateSwap","GetWantDestroyGroupBJ","GroupAddGroup","GroupAddGroupEnum","GroupAddUnitSimple","GroupImmediateOrderBJ","GroupPickRandomUnit","GroupPickRandomUnitEnum","GroupPointOrderLocBJ","GroupRemoveGroup","GroupRemoveGroupEnum","GroupRemoveUnitSimple","GroupTargetDestructableOrder","GroupTargetItemOrder","GroupTargetOrderBJ","GroupTrainOrderByIdBJ","HaveSavedValue","HaveStoredValue","HeroGlowIsAllowedOnUnitBJ","IAbsBJ","IMaxBJ","IMinBJ","IncUnitAbilityLevelSwapped","InitBlizzard","InitBlizzardGlobals","InitDNCSounds","InitGameCacheBJ","InitGenericPlayerSlots","InitHashtableBJ","InitMapRects","InitNeutralBuildings","InitQueuedTriggers","InitRescuableBehaviorBJ","InitSummonableCaps","IntegerTertiaryOp","IsCustomCampaignButtonVisibile","IsDawnDuskEnabled","IsDestructableAliveBJ","IsDestructableDeadBJ","IsDestructableInvulnerableBJ","ISignBJ","IsItemHiddenBJ","IsKeyPressedBJ","IsMetaKeyPressedBJ","IsMouseButtonPressedBJ","IsPlayerFlagSetBJ","IsPlayerSlotState","IsPointBlightedBJ","IssueBuildOrderByIdLocBJ","IssueHauntOrderAtLocBJ","IssueHauntOrderAtLocBJFilter","IssueImmediateOrderBJ","IssuePointOrderLocBJ","IssueTargetDestructableOrder","IssueTargetItemOrder","IssueTargetOrderBJ","IssueTrainOrderByIdBJ","IssueUpgradeOrderByIdBJ","IsTerrainPathableBJ","IsTriggerQueuedBJ","IsTriggerQueueEmptyBJ","IsUnitAliveBJ","IsUnitDeadBJ","IsUnitGroupDeadBJ","IsUnitGroupDeadBJEnum","IsUnitGroupEmptyBJ","IsUnitGroupEmptyBJEnum","IsUnitGroupInRectBJ","IsUnitGroupInRectBJEnum","IsUnitHiddenBJ","IsUnitIllusionBJ","IsUnitInTransportBJ","IsUnitLoadedBJ","IsUnitPausedBJ","ItemAddIndicatorBJ","KillSoundWhenDoneBJ","LeaderboardAddItemBJ","LeaderboardDisplayBJ","LeaderboardGetIndexedPlayerBJ","LeaderboardGetItemCountBJ","LeaderboardGetPlayerIndexBJ","LeaderboardHasPlayerItemBJ","LeaderboardRemovePlayerItemBJ","LeaderboardResizeBJ","LeaderboardSetLabelBJ","LeaderboardSetLabelColorBJ","LeaderboardSetPlayerItemLabelBJ","LeaderboardSetPlayerItemLabelColorBJ","LeaderboardSetPlayerItemStyleBJ","LeaderboardSetPlayerItemValueBJ","LeaderboardSetPlayerItemValueColorBJ","LeaderboardSetStyleBJ","LeaderboardSetValueColorBJ","LeaderboardSortItemsBJ","LeaderboardSortItemsByLabelBJ","LeaderboardSortItemsByPlayerBJ","LivingPlayerUnitsOfTypeIdFilter","LoadAbilityHandleBJ","LoadBooleanBJ","LoadBooleanExprHandleBJ","LoadButtonHandleBJ","LoadDefeatConditionHandleBJ","LoadDestructableHandleBJ","LoadDialogHandleBJ","LoadEffectHandleBJ","LoadFogModifierHandleBJ","LoadFogStateHandleBJ","LoadForceHandleBJ","LoadGameBJ","LoadGroupHandleBJ","LoadHashtableHandleBJ","LoadImageHandleBJ","LoadIntegerBJ","LoadItemHandleBJ","LoadItemPoolHandleBJ","LoadLeaderboardHandleBJ","LoadLightningHandleBJ","LoadLocationHandleBJ","LoadMultiboardHandleBJ","LoadMultiboardItemHandleBJ","LoadPlayerHandleBJ","LoadQuestHandleBJ","LoadQuestItemHandleBJ","LoadRealBJ","LoadRectHandleBJ","LoadRegionHandleBJ","LoadSoundHandleBJ","LoadStringBJ","LoadTextTagHandleBJ","LoadTimerDialogHandleBJ","LoadTimerHandleBJ","LoadTrackableHandleBJ","LoadTriggerActionHandleBJ","LoadTriggerConditionHandleBJ","LoadTriggerEventHandleBJ","LoadTriggerHandleBJ","LoadUbersplatHandleBJ","LoadUnitHandleBJ","LoadUnitPoolHandleBJ","LoadWidgetHandleBJ","LockGameSpeedBJ","LockGuardPosition","MakeUnitRescuableToForceBJ","MakeUnitRescuableToForceBJEnum","MakeUnitsPassiveForPlayer","MakeUnitsPassiveForPlayerEnum","MakeUnitsPassiveForTeam","MarkGameStarted","MeleeCheckAddedUnit","MeleeCheckForCrippledPlayers","MeleeCheckForLosersAndVictors","MeleeCheckForVictors","MeleeCheckLostUnit","MeleeClearExcessUnit","MeleeClearExcessUnits","MeleeClearNearbyUnits","MeleeCrippledPlayerTimeout","MeleeDefeatDialogBJ","MeleeDoDefeat","MeleeDoDefeatEnum","MeleeDoDrawEnum","MeleeDoLeave","MeleeDoVictoryEnum","MeleeEnumFindNearestMine","MeleeExposeAllPlayers","MeleeExposePlayer","MeleeFindNearestMine","MeleeGetAllyCount","MeleeGetAllyKeyStructureCount","MeleeGetAllyStructureCount","MeleeGetCrippledRevealedMessage","MeleeGetCrippledTimerMessage","MeleeGetCrippledWarningMessage","MeleeGetLocWithinRect","MeleeGetNearestValueWithin","MeleeGetProjectedLoc","MeleeGrantHeroItems","MeleeGrantItemsToHero","MeleeGrantItemsToHiredHero","MeleeGrantItemsToTrainedHero","MeleeInitPlayerSlots","MeleeInitVictoryDefeat","MeleePlayerIsCrippled","MeleePlayerIsOpponent","MeleeRandomHeroLoc","MeleeRemoveObservers","MeleeStartingAI","MeleeStartingHeroLimit","MeleeStartingResources","MeleeStartingUnits","MeleeStartingUnitsForPlayer","MeleeStartingUnitsHuman","MeleeStartingUnitsNightElf","MeleeStartingUnitsOrc","MeleeStartingUnitsUndead","MeleeStartingUnitsUnknownRace","MeleeStartingVisibility","MeleeTournamentFinishNowRuleA","MeleeTrainedUnitIsHeroBJFilter","MeleeTriggerActionAllianceChange","MeleeTriggerActionConstructCancel","MeleeTriggerActionPlayerDefeated","MeleeTriggerActionPlayerLeft","MeleeTriggerActionUnitConstructionStart","MeleeTriggerActionUnitDeath","MeleeTriggerTournamentFinishNow","MeleeTriggerTournamentFinishSoon","MeleeVictoryDialogBJ","MeleeWasUserPlayer","ModifyGateBJ","ModifyHeroSkillPoints","ModifyHeroStat","ModuloInteger","ModuloReal","MoveLightningLoc","MultiboardAllowDisplayBJ","MultiboardDisplayBJ","MultiboardMinimizeBJ","MultiboardSetItemColorBJ","MultiboardSetItemIconBJ","MultiboardSetItemStyleBJ","MultiboardSetItemValueBJ","MultiboardSetItemWidthBJ","MultiboardSetTitleTextColorBJ","NearbyElevatorExists","NearbyElevatorExistsEnum","NudgeItemsInRectEnum","NudgeObjectsInRect","NudgeUnitsInRectEnum","OffsetLocation","OffsetRectBJ","OneOnOneInitPlayerSlots","OrderId2StringBJ","PanCameraToForPlayer","PanCameraToLocForPlayer","PanCameraToTimedForPlayer","PanCameraToTimedLocForPlayer","PanCameraToTimedLocWithZForPlayer","PauseAllUnitsBJ","PauseAllUnitsBJEnum","PauseGameOff","PauseGameOn","PauseTimerBJ","PauseUnitBJ","PercentTo255","PercentToInt","PerformStockUpdates","PickMeleeAI","PingMinimapForForce","PingMinimapForForceEx","PingMinimapForPlayer","PingMinimapLocForForce","PingMinimapLocForForceEx","PingMinimapLocForPlayer","PlayDialogueFromSpeakerEx","PlayDialogueFromSpeakerTypeEx","PlayerGetLeaderboardBJ","PlayersAreCoAllied","PlayMusicBJ","PlayMusicExBJ","PlaySound","PlaySoundAtPointBJ","PlaySoundBJ","PlaySoundFromOffsetBJ","PlaySoundOnUnitBJ","PlayThematicMusicBJ","PlayThematicMusicExBJ","PolarProjectionBJ","PolledWait","PostTriggerExecuteBJ","QuestItemSetCompletedBJ","QuestItemSetDescriptionBJ","QuestMessageBJ","QuestSetCompletedBJ","QuestSetDescriptionBJ","QuestSetDiscoveredBJ","QuestSetEnabledBJ","QuestSetFailedBJ","QuestSetTitleBJ","QueueDestructableAnimationBJ","QueuedTriggerAddBJ","QueuedTriggerAttemptExec","QueuedTriggerCheck","QueuedTriggerClearBJ","QueuedTriggerClearInactiveBJ","QueuedTriggerCountBJ","QueuedTriggerDoneBJ","QueuedTriggerGetIndex","QueuedTriggerRemoveBJ","QueuedTriggerRemoveByIndex","QueueUnitAnimationBJ","RAbsBJ","RandomDestructableInRectBJ","RandomDestructableInRectBJEnum","RandomDestructableInRectSimpleBJ","RandomDistAddItem","RandomDistChoose","RandomDistReset","RandomItemInRectBJ","RandomItemInRectBJEnum","RandomItemInRectSimpleBJ","RectContainsCoords","RectContainsItem","RectContainsLoc","RectContainsUnit","RectFromCenterSizeBJ","ReducePlayerTechMaxAllowed","RegisterDestDeathInRegionEnum","RemoveEffectAfterTimeBJ","RemoveEffectAsyncBJ","RemoveEffectBJ","RemoveItemFromStockBJ","RemovePlayerPreserveUnitsBJ","RemovePurchasedItem","RemoveSaveDirectoryBJ","RemoveUnitFromStockBJ","RemoveWeatherEffectBJ","RenameSaveDirectoryBJ","ReplaceUnitBJ","RescueUnitBJ","ResetTerrainFogBJ","ResetToGameCameraForPlayer","ResetUnitAnimation","RestoreUnitLocFacingAngleBJ","RestoreUnitLocFacingPointBJ","ResumeMusicBJ","RMaxBJ","RMinBJ","RotateCameraAroundLocBJ","RSignBJ","SaveAbilityHandleBJ","SaveAgentHandleBJ","SaveAndChangeLevelBJ","SaveAndLoadGameBJ","SaveBooleanBJ","SaveBooleanExprHandleBJ","SaveButtonHandleBJ","SaveDefeatConditionHandleBJ","SaveDestructableHandleBJ","SaveDialogHandleBJ","SaveDyingWidget","SaveEffectHandleBJ","SaveFogModifierHandleBJ","SaveFogStateHandleBJ","SaveForceHandleBJ","SaveGameCacheBJ","SaveGameCheckPointBJ","SaveGroupHandleBJ","SaveHashtableHandleBJ","SaveImageHandleBJ","SaveIntegerBJ","SaveItemHandleBJ","SaveItemPoolHandleBJ","SaveLeaderboardHandleBJ","SaveLightningHandleBJ","SaveLocationHandleBJ","SaveMultiboardHandleBJ","SaveMultiboardItemHandleBJ","SavePlayerHandleBJ","SaveQuestHandleBJ","SaveQuestItemHandleBJ","SaveRealBJ","SaveRectHandleBJ","SaveRegionHandleBJ","SaveSoundHandleBJ","SaveStringBJ","SaveTextTagHandleBJ","SaveTimerDialogHandleBJ","SaveTimerHandleBJ","SaveTrackableHandleBJ","SaveTriggerActionHandleBJ","SaveTriggerConditionHandleBJ","SaveTriggerEventHandleBJ","SaveTriggerHandleBJ","SaveUbersplatHandleBJ","SaveUnitHandleBJ","SaveUnitPoolHandleBJ","SaveWidgetHandleBJ","SelectGroupBJ","SelectGroupBJEnum","SelectGroupForPlayerBJ","SelectUnitAdd","SelectUnitAddForPlayer","SelectUnitForPlayerSingle","SelectUnitRemove","SelectUnitRemoveForPlayer","SelectUnitSingle","SetAmbientDaySound","SetAmbientNightSound","SetBlightRadiusLocBJ","SetBlightRectBJ","SetCameraBlockerForPlayerBJ","SetCameraBoundsToRect","SetCameraBoundsToRectForPlayerBJ","SetCameraFieldControlledByInputForPlayer","SetCameraFieldForPlayer","SetCameraOrientControllerForPlayerBJ","SetCameraPositionForPlayer","SetCameraPositionLocForPlayer","SetCameraQuickPositionForPlayer","SetCameraQuickPositionLoc","SetCameraQuickPositionLocForPlayer","SetCameraTargetControllerNoZForPlayer","SetCampaignAvailableBJ","SetCampaignMenuRaceBJ","SetCinematicAvailableBJ","SetCinematicCameraForPlayer","SetCinematicSceneBJ","SetCineModeVolumeGroupsBJ","SetCineModeVolumeGroupsImmediateBJ","SetDestAnimationSpeedPercent","SetDestructableAnimationBJ","SetDestructableInvulnerableBJ","SetDestructableLifePercentBJ","SetDestructableMaxLifeBJ","SetDestructableVertexColorBJ","SetDNCSoundsDawn","SetDNCSoundsDay","SetDNCSoundsDusk","SetDNCSoundsNight","SetDoodadAnimationBJ","SetDoodadAnimationRectBJ","SetDoodadColorBJ","SetDoodadColorRectBJ","SetForceAllianceStateBJ","SetForLoopIndexA","SetForLoopIndexB","SetHDWaterParamsExBJ","SetHeroLevelBJ","SetHeroStat","SetImageColorBJ","SetImagePositionBJ","SetItemDropOnDeathBJ","SetItemDroppableBJ","SetItemInvulnerableBJ","SetItemLifeBJ","SetItemPlayerBJ","SetItemPositionLoc","SetItemVisibleBJ","SetLightningColorBJ","SetMapMusicIndexedBJ","SetMapMusicRandomBJ","SetMissionAvailableBJ","SetMusicOffsetBJ","SetMusicVolumeBJ","SetNextLevelBJ","SetPlayerAbilityAvailableBJ","SetPlayerAllianceBJ","SetPlayerAllianceStateAllyBJ","SetPlayerAllianceStateBJ","SetPlayerAllianceStateControlBJ","SetPlayerAllianceStateFullControlBJ","SetPlayerAllianceStateVisionBJ","SetPlayerColorBJ","SetPlayerColorBJEnum","SetPlayerFlagBJ","SetPlayerHandicapBJ","SetPlayerHandicapDamageBJ","SetPlayerHandicapReviveTimeBJ","SetPlayerHandicapXPBJ","SetPlayerMaxHeroesAllowed","SetPlayerOnScoreScreenBJ","SetPlayerSlotAvailable","SetPlayerStateBJ","SetPlayerTaxRateBJ","SetPlayerTechMaxAllowedSwap","SetPlayerTechResearchedSwap","SetPlayerUnitAvailableBJ","SetRescueBuildingColorChangeBJ","SetRescueUnitColorChangeBJ","SetSoundConeAnglesBJ","SetSoundDistanceCutoffBJ","SetSoundOffsetBJ","SetSoundPitchBJ","SetSoundPositionLocBJ","SetSoundVolumeBJ","SetSpeechVolumeGroupsBJ","SetSpeechVolumeGroupsImmediateBJ","SetStackedSoundBJ","SetTerrainFogExBJ","SetTerrainFogExVBJ","SetTerrainPathableBJ","SetTerrainTypeBJ","SetTextTagAgeBJ","SetTextTagColorBJ","SetTextTagFadepointBJ","SetTextTagLifespanBJ","SetTextTagPermanentBJ","SetTextTagPosBJ","SetTextTagPosUnitBJ","SetTextTagSuspendedBJ","SetTextTagTextBJ","SetTextTagVelocityBJ","SetThematicMusicOffsetBJ","SetThematicMusicVolumeBJ","SetTimeOfDay","SetTimeOfDayScalePercentBJ","SetUnitAbilityLevelSwapped","SetUnitAcquireRangeBJ","SetUnitBlendTimeBJ","SetUnitExplodedBJ","SetUnitFacingToFaceLocTimed","SetUnitFacingToFaceUnitTimed","SetUnitFlyHeightBJ","SetUnitLifeBJ","SetUnitLifePercentBJ","SetUnitManaBJ","SetUnitManaPercentBJ","SetUnitPositionLocFacingBJ","SetUnitPositionLocFacingLocBJ","SetUnitPropWindowBJ","SetUnitRallyDestructable","SetUnitRallyPoint","SetUnitRallyUnit","SetUnitScalePercent","SetUnitTimeScalePercent","SetUnitTurnSpeedBJ","SetUnitUseFoodBJ","SetUnitVertexColorBJ","SetUserControlForceOff","SetUserControlForceOn","SetWantDestroyGroupBJ","SetWaterBaseColorBJ","ShareEverythingWithTeam","ShareEverythingWithTeamAI","ShowCustomCampaignButton","ShowDestructableBJ","ShowImageBJ","ShowInterfaceForceOff","ShowInterfaceForceOn","ShowTextTagForceBJ","ShowUbersplatBJ","ShowUnitHide","ShowUnitShow","SinBJ","SmartCameraPanBJ","StartSoundForPlayerBJ","StartStockUpdates","StartTimerBJ","StopCameraForPlayerBJ","StopMusicBJ","StopSoundBJ","StoreBooleanBJ","StoreIntegerBJ","StoreRealBJ","StoreStringBJ","StoreUnitBJ","String2OrderIdBJ","String2UnitIdBJ","StringHashBJ","StringIdentity","SubStringBJ","SuspendHeroXPBJ","TanBJ","TeamInitPlayerSlots","TerrainDeformationCraterBJ","TerrainDeformationRandomBJ","TerrainDeformationRippleBJ","TerrainDeformationStopBJ","TerrainDeformationWaveBJ","TextTagSize2Height","TextTagSpeed2Velocity","TimerDialogDisplayBJ","TimerDialogDisplayForPlayerBJ","TimerDialogSetSpeedBJ","TimerDialogSetTimeColorBJ","TimerDialogSetTitleBJ","TimerDialogSetTitleColorBJ","ToggleHeroGlowOnAllUnitsBJ","ToggleHeroGlowOnAllUnitsBJEnum","TransmissionFromUnitTypeWithNameBJ","TransmissionFromUnitWithNameBJ","TriggerActionUnitRescuedBJ","TriggerExecuteBJ","TriggerRegisterAnyUnitEventBJ","TriggerRegisterBuildCommandEventBJ","TriggerRegisterBuildSubmenuEventBJ","TriggerRegisterCommonCommandEventBJ","TriggerRegisterDestDeathInRegionEvent","TriggerRegisterDialogEventBJ","TriggerRegisterDistanceBetweenUnits","TriggerRegisterEnterRectSimple","TriggerRegisterEnterRegionSimple","TriggerRegisterGameLoadedEventBJ","TriggerRegisterGameSavedEventBJ","TriggerRegisterGameStateEventTimeOfDay","TriggerRegisterLeaveRectSimple","TriggerRegisterLeaveRegionSimple","TriggerRegisterPlayerEventAllianceChanged","TriggerRegisterPlayerEventDefeat","TriggerRegisterPlayerEventEndCinematic","TriggerRegisterPlayerEventLeave","TriggerRegisterPlayerEventVictory","TriggerRegisterPlayerKeyEventBJ","TriggerRegisterPlayerMouseEventBJ","TriggerRegisterPlayerSelectionEventBJ","TriggerRegisterPlayerUnitEventSimple","TriggerRegisterShowSkillEventBJ","TriggerRegisterTimerEventPeriodic","TriggerRegisterTimerEventSingle","TriggerRegisterTimerExpireEventBJ","TriggerRegisterTrainCommandEventBJ","TriggerRegisterUnitInRangeSimple","TriggerRegisterUnitLifeEvent","TriggerRegisterUnitManaEvent","TriggerRegisterUpgradeCommandEventBJ","TryInitCinematicBehaviorBJ","TryInitRescuableTriggersBJ","UnitAddAbilityBJ","UnitAddIndicatorBJ","UnitAddItemByIdSwapped","UnitAddItemSwapped","UnitAddTypeBJ","UnitApplyTimedLifeBJ","UnitCanSleepBJ","UnitCountBuffsExBJ","UnitDamagePointLoc","UnitDamageTargetBJ","UnitDropItem","UnitDropItemPointBJ","UnitDropItemPointLoc","UnitDropItemSlotBJ","UnitDropItemTargetBJ","UnitEquipItemByIdSwapped","UnitEquipItemSwapped","UnitEquipmentCount","UnitExtendedInventoryCount","UnitExtendedInventorySizeBJ","UnitGenerateAlarms","UnitHasBuffBJ","UnitHasItemOfTypeBaggedBJ","UnitHasItemOfTypeBJ","UnitHasItemOfTypeEquippedBJ","UnitHealBJ","UnitHealFromOtherBJ","UnitId2OrderIdBJ","UnitId2StringBJ","UnitInventoryCount","UnitInventorySizeBJ","UnitIsAliveBJ","UnitIsDeadBJ","UnitIsSleepingBJ","UnitItemInBagSlotBJ","UnitItemInEquipmentSlotBJ","UnitItemInSlotBJ","UnitMakeAbilityPermanentBJ","UnitPauseTimedLifeBJ","UnitRemoveAbilityBJ","UnitRemoveBuffBJ","UnitRemoveBuffsBJ","UnitRemoveBuffsExBJ","UnitRemoveItemFromSlotSwapped","UnitRemoveItemSwapped","UnitRemoveTypeBJ","UnitSetCanSleepBJ","UnitSetUsesAltIconBJ","UnitShareVisionBJ","UnitSuspendDecayBJ","UnitUnequipItemFromSlotSwapped","UnitUnequipItemSwapped","UnitUseItemDestructable","UnitUseItemPointLoc","UnitWakeUpBJ","UnlockGameSpeedBJ","UpdateEachStockBuilding","UpdateEachStockBuildingEnum","UpdateStockAvailability","UseTimeOfDayBJ","VolumeGroupResetBJ","VolumeGroupResetImmediateBJ","VolumeGroupSetVolumeBJ","VolumeGroupSetVolumeForPlayerBJ","WaitForSoundBJ","WaitTransmissionDuration","WakePlayerUnits","WakePlayerUnitsEnum","WaygateActivateBJ","WaygateGetDestinationLocBJ","WaygateIsActiveBJ","WaygateSetDestinationLocBJ","WidgetDropItem"],lg=["FALSE","TRUE","JASS_MAX_ARRAY_SIZE","PLAYER_NEUTRAL_PASSIVE","PLAYER_NEUTRAL_AGGRESSIVE","PLAYER_COLOR_RED","PLAYER_COLOR_BLUE","PLAYER_COLOR_CYAN","PLAYER_COLOR_PURPLE","PLAYER_COLOR_YELLOW","PLAYER_COLOR_ORANGE","PLAYER_COLOR_GREEN","PLAYER_COLOR_PINK","PLAYER_COLOR_LIGHT_GRAY","PLAYER_COLOR_LIGHT_BLUE","PLAYER_COLOR_AQUA","PLAYER_COLOR_BROWN","PLAYER_COLOR_MAROON","PLAYER_COLOR_NAVY","PLAYER_COLOR_TURQUOISE","PLAYER_COLOR_VIOLET","PLAYER_COLOR_WHEAT","PLAYER_COLOR_PEACH","PLAYER_COLOR_MINT","PLAYER_COLOR_LAVENDER","PLAYER_COLOR_COAL","PLAYER_COLOR_SNOW","PLAYER_COLOR_EMERALD","PLAYER_COLOR_PEANUT","PLAYER_COLOR_BLACK","RACE_HUMAN","RACE_ORC","RACE_UNDEAD","RACE_NIGHTELF","RACE_DEMON","RACE_OTHER","PLAYER_GAME_RESULT_VICTORY","PLAYER_GAME_RESULT_DEFEAT","PLAYER_GAME_RESULT_TIE","PLAYER_GAME_RESULT_NEUTRAL","ALLIANCE_PASSIVE","ALLIANCE_HELP_REQUEST","ALLIANCE_HELP_RESPONSE","ALLIANCE_SHARED_XP","ALLIANCE_SHARED_SPELLS","ALLIANCE_SHARED_VISION","ALLIANCE_SHARED_CONTROL","ALLIANCE_SHARED_ADVANCED_CONTROL","ALLIANCE_RESCUABLE","ALLIANCE_SHARED_VISION_FORCED","VERSION_REIGN_OF_CHAOS","VERSION_FROZEN_THRONE","ATTACK_TYPE_NORMAL","ATTACK_TYPE_MELEE","ATTACK_TYPE_PIERCE","ATTACK_TYPE_SIEGE","ATTACK_TYPE_MAGIC","ATTACK_TYPE_CHAOS","ATTACK_TYPE_HERO","DAMAGE_TYPE_UNKNOWN","DAMAGE_TYPE_NORMAL","DAMAGE_TYPE_ENHANCED","DAMAGE_TYPE_FIRE","DAMAGE_TYPE_COLD","DAMAGE_TYPE_LIGHTNING","DAMAGE_TYPE_POISON","DAMAGE_TYPE_DISEASE","DAMAGE_TYPE_DIVINE","DAMAGE_TYPE_MAGIC","DAMAGE_TYPE_SONIC","DAMAGE_TYPE_ACID","DAMAGE_TYPE_FORCE","DAMAGE_TYPE_DEATH","DAMAGE_TYPE_MIND","DAMAGE_TYPE_PLANT","DAMAGE_TYPE_DEFENSIVE","DAMAGE_TYPE_DEMOLITION","DAMAGE_TYPE_SLOW_POISON","DAMAGE_TYPE_SPIRIT_LINK","DAMAGE_TYPE_SHADOW_STRIKE","DAMAGE_TYPE_UNIVERSAL","WEAPON_TYPE_WHOKNOWS","WEAPON_TYPE_METAL_LIGHT_CHOP","WEAPON_TYPE_METAL_MEDIUM_CHOP","WEAPON_TYPE_METAL_HEAVY_CHOP","WEAPON_TYPE_METAL_LIGHT_SLICE","WEAPON_TYPE_METAL_MEDIUM_SLICE","WEAPON_TYPE_METAL_HEAVY_SLICE","WEAPON_TYPE_METAL_MEDIUM_BASH","WEAPON_TYPE_METAL_HEAVY_BASH","WEAPON_TYPE_METAL_MEDIUM_STAB","WEAPON_TYPE_METAL_HEAVY_STAB","WEAPON_TYPE_WOOD_LIGHT_SLICE","WEAPON_TYPE_WOOD_MEDIUM_SLICE","WEAPON_TYPE_WOOD_HEAVY_SLICE","WEAPON_TYPE_WOOD_LIGHT_BASH","WEAPON_TYPE_WOOD_MEDIUM_BASH","WEAPON_TYPE_WOOD_HEAVY_BASH","WEAPON_TYPE_WOOD_LIGHT_STAB","WEAPON_TYPE_WOOD_MEDIUM_STAB","WEAPON_TYPE_CLAW_LIGHT_SLICE","WEAPON_TYPE_CLAW_MEDIUM_SLICE","WEAPON_TYPE_CLAW_HEAVY_SLICE","WEAPON_TYPE_AXE_MEDIUM_CHOP","WEAPON_TYPE_ROCK_HEAVY_BASH","PATHING_TYPE_ANY","PATHING_TYPE_WALKABILITY","PATHING_TYPE_FLYABILITY","PATHING_TYPE_BUILDABILITY","PATHING_TYPE_PEONHARVESTPATHING","PATHING_TYPE_BLIGHTPATHING","PATHING_TYPE_FLOATABILITY","PATHING_TYPE_AMPHIBIOUSPATHING","MOUSE_BUTTON_TYPE_LEFT","MOUSE_BUTTON_TYPE_MIDDLE","MOUSE_BUTTON_TYPE_RIGHT","ANIM_TYPE_BIRTH","ANIM_TYPE_DEATH","ANIM_TYPE_DECAY","ANIM_TYPE_DISSIPATE","ANIM_TYPE_STAND","ANIM_TYPE_WALK","ANIM_TYPE_ATTACK","ANIM_TYPE_MORPH","ANIM_TYPE_SLEEP","ANIM_TYPE_SPELL","ANIM_TYPE_PORTRAIT","SUBANIM_TYPE_ROOTED","SUBANIM_TYPE_ALTERNATE_EX","SUBANIM_TYPE_LOOPING","SUBANIM_TYPE_SLAM","SUBANIM_TYPE_THROW","SUBANIM_TYPE_SPIKED","SUBANIM_TYPE_FAST","SUBANIM_TYPE_SPIN","SUBANIM_TYPE_READY","SUBANIM_TYPE_CHANNEL","SUBANIM_TYPE_DEFEND","SUBANIM_TYPE_VICTORY","SUBANIM_TYPE_TURN","SUBANIM_TYPE_LEFT","SUBANIM_TYPE_RIGHT","SUBANIM_TYPE_FIRE","SUBANIM_TYPE_FLESH","SUBANIM_TYPE_HIT","SUBANIM_TYPE_WOUNDED","SUBANIM_TYPE_LIGHT","SUBANIM_TYPE_MODERATE","SUBANIM_TYPE_SEVERE","SUBANIM_TYPE_CRITICAL","SUBANIM_TYPE_COMPLETE","SUBANIM_TYPE_GOLD","SUBANIM_TYPE_LUMBER","SUBANIM_TYPE_WORK","SUBANIM_TYPE_TALK","SUBANIM_TYPE_FIRST","SUBANIM_TYPE_SECOND","SUBANIM_TYPE_THIRD","SUBANIM_TYPE_FOURTH","SUBANIM_TYPE_FIFTH","SUBANIM_TYPE_ONE","SUBANIM_TYPE_TWO","SUBANIM_TYPE_THREE","SUBANIM_TYPE_FOUR","SUBANIM_TYPE_FIVE","SUBANIM_TYPE_SMALL","SUBANIM_TYPE_MEDIUM","SUBANIM_TYPE_LARGE","SUBANIM_TYPE_UPGRADE","SUBANIM_TYPE_DRAIN","SUBANIM_TYPE_FILL","SUBANIM_TYPE_CHAINLIGHTNING","SUBANIM_TYPE_EATTREE","SUBANIM_TYPE_PUKE","SUBANIM_TYPE_FLAIL","SUBANIM_TYPE_OFF","SUBANIM_TYPE_SWIM","SUBANIM_TYPE_ENTANGLE","SUBANIM_TYPE_BERSERK","RACE_PREF_HUMAN","RACE_PREF_ORC","RACE_PREF_NIGHTELF","RACE_PREF_UNDEAD","RACE_PREF_DEMON","RACE_PREF_RANDOM","RACE_PREF_USER_SELECTABLE","RACE_PREF_FORSAKEN","MAP_CONTROL_USER","MAP_CONTROL_COMPUTER","MAP_CONTROL_RESCUABLE","MAP_CONTROL_NEUTRAL","MAP_CONTROL_CREEP","MAP_CONTROL_NONE","GAME_TYPE_MELEE","GAME_TYPE_FFA","GAME_TYPE_USE_MAP_SETTINGS","GAME_TYPE_BLIZ","GAME_TYPE_ONE_ON_ONE","GAME_TYPE_TWO_TEAM_PLAY","GAME_TYPE_THREE_TEAM_PLAY","GAME_TYPE_FOUR_TEAM_PLAY","MAP_FOG_HIDE_TERRAIN","MAP_FOG_MAP_EXPLORED","MAP_FOG_ALWAYS_VISIBLE","MAP_USE_HANDICAPS","MAP_OBSERVERS","MAP_OBSERVERS_ON_DEATH","MAP_FIXED_COLORS","MAP_LOCK_RESOURCE_TRADING","MAP_RESOURCE_TRADING_ALLIES_ONLY","MAP_LOCK_ALLIANCE_CHANGES","MAP_ALLIANCE_CHANGES_HIDDEN","MAP_CHEATS","MAP_CHEATS_HIDDEN","MAP_LOCK_SPEED","MAP_LOCK_RANDOM_SEED","MAP_SHARED_ADVANCED_CONTROL","MAP_RANDOM_HERO","MAP_RANDOM_RACES","MAP_RELOADED","MAP_PLACEMENT_RANDOM","MAP_PLACEMENT_FIXED","MAP_PLACEMENT_USE_MAP_SETTINGS","MAP_PLACEMENT_TEAMS_TOGETHER","MAP_LOC_PRIO_LOW","MAP_LOC_PRIO_HIGH","MAP_LOC_PRIO_NOT","MAP_DENSITY_NONE","MAP_DENSITY_LIGHT","MAP_DENSITY_MEDIUM","MAP_DENSITY_HEAVY","MAP_DIFFICULTY_EASY","MAP_DIFFICULTY_NORMAL","MAP_DIFFICULTY_HARD","MAP_DIFFICULTY_INSANE","MAP_SPEED_SLOWEST","MAP_SPEED_SLOW","MAP_SPEED_NORMAL","MAP_SPEED_FAST","MAP_SPEED_FASTEST","PLAYER_SLOT_STATE_EMPTY","PLAYER_SLOT_STATE_PLAYING","PLAYER_SLOT_STATE_LEFT","FOG_STYLE_LINEAR","FOG_STYLE_EXP","FOG_STYLE_EXP2","FOG_STYLE_HEIGHT","FOG_STYLE_NEW_EXP","FOG_STYLE_NEW_EXP_2","SOUND_VOLUMEGROUP_UNITMOVEMENT","SOUND_VOLUMEGROUP_UNITSOUNDS","SOUND_VOLUMEGROUP_COMBAT","SOUND_VOLUMEGROUP_SPELLS","SOUND_VOLUMEGROUP_UI","SOUND_VOLUMEGROUP_MUSIC","SOUND_VOLUMEGROUP_AMBIENTSOUNDS","SOUND_VOLUMEGROUP_FIRE","SOUND_VOLUMEGROUP_CINEMATIC_GENERAL","SOUND_VOLUMEGROUP_CINEMATIC_AMBIENT","SOUND_VOLUMEGROUP_CINEMATIC_MUSIC","SOUND_VOLUMEGROUP_CINEMATIC_DIALOGUE","SOUND_VOLUMEGROUP_CINEMATIC_SOUND_EFFECTS_1","SOUND_VOLUMEGROUP_CINEMATIC_SOUND_EFFECTS_2","SOUND_VOLUMEGROUP_CINEMATIC_SOUND_EFFECTS_3","GAME_STATE_DIVINE_INTERVENTION","GAME_STATE_DISCONNECTED","GAME_STATE_TIME_OF_DAY","PLAYER_STATE_GAME_RESULT","PLAYER_STATE_RESOURCE_GOLD","PLAYER_STATE_RESOURCE_LUMBER","PLAYER_STATE_RESOURCE_HERO_TOKENS","PLAYER_STATE_RESOURCE_FOOD_CAP","PLAYER_STATE_RESOURCE_FOOD_USED","PLAYER_STATE_FOOD_CAP_CEILING","PLAYER_STATE_GIVES_BOUNTY","PLAYER_STATE_ALLIED_VICTORY","PLAYER_STATE_PLACED","PLAYER_STATE_OBSERVER_ON_DEATH","PLAYER_STATE_OBSERVER","PLAYER_STATE_UNFOLLOWABLE","PLAYER_STATE_GOLD_UPKEEP_RATE","PLAYER_STATE_LUMBER_UPKEEP_RATE","PLAYER_STATE_GOLD_GATHERED","PLAYER_STATE_LUMBER_GATHERED","PLAYER_STATE_NO_CREEP_SLEEP","UNIT_STATE_LIFE","UNIT_STATE_MAX_LIFE","UNIT_STATE_MANA","UNIT_STATE_MAX_MANA","AI_DIFFICULTY_NEWBIE","AI_DIFFICULTY_NORMAL","AI_DIFFICULTY_INSANE","PLAYER_SCORE_UNITS_TRAINED","PLAYER_SCORE_UNITS_KILLED","PLAYER_SCORE_STRUCT_BUILT","PLAYER_SCORE_STRUCT_RAZED","PLAYER_SCORE_TECH_PERCENT","PLAYER_SCORE_FOOD_MAXPROD","PLAYER_SCORE_FOOD_MAXUSED","PLAYER_SCORE_HEROES_KILLED","PLAYER_SCORE_ITEMS_GAINED","PLAYER_SCORE_MERCS_HIRED","PLAYER_SCORE_GOLD_MINED_TOTAL","PLAYER_SCORE_GOLD_MINED_UPKEEP","PLAYER_SCORE_GOLD_LOST_UPKEEP","PLAYER_SCORE_GOLD_LOST_TAX","PLAYER_SCORE_GOLD_GIVEN","PLAYER_SCORE_GOLD_RECEIVED","PLAYER_SCORE_LUMBER_TOTAL","PLAYER_SCORE_LUMBER_LOST_UPKEEP","PLAYER_SCORE_LUMBER_LOST_TAX","PLAYER_SCORE_LUMBER_GIVEN","PLAYER_SCORE_LUMBER_RECEIVED","PLAYER_SCORE_UNIT_TOTAL","PLAYER_SCORE_HERO_TOTAL","PLAYER_SCORE_RESOURCE_TOTAL","PLAYER_SCORE_TOTAL","EVENT_GAME_VICTORY","EVENT_GAME_END_LEVEL","EVENT_GAME_VARIABLE_LIMIT","EVENT_GAME_STATE_LIMIT","EVENT_GAME_TIMER_EXPIRED","EVENT_GAME_ENTER_REGION","EVENT_GAME_LEAVE_REGION","EVENT_GAME_TRACKABLE_HIT","EVENT_GAME_TRACKABLE_TRACK","EVENT_GAME_SHOW_SKILL","EVENT_GAME_BUILD_SUBMENU","EVENT_PLAYER_STATE_LIMIT","EVENT_PLAYER_ALLIANCE_CHANGED","EVENT_PLAYER_DEFEAT","EVENT_PLAYER_VICTORY","EVENT_PLAYER_LEAVE","EVENT_PLAYER_CHAT","EVENT_PLAYER_END_CINEMATIC","EVENT_PLAYER_UNIT_ATTACKED","EVENT_PLAYER_UNIT_RESCUED","EVENT_PLAYER_UNIT_DEATH","EVENT_PLAYER_UNIT_DECAY","EVENT_PLAYER_UNIT_DETECTED","EVENT_PLAYER_UNIT_HIDDEN","EVENT_PLAYER_UNIT_SELECTED","EVENT_PLAYER_UNIT_DESELECTED","EVENT_PLAYER_UNIT_CONSTRUCT_START","EVENT_PLAYER_UNIT_CONSTRUCT_CANCEL","EVENT_PLAYER_UNIT_CONSTRUCT_FINISH","EVENT_PLAYER_UNIT_UPGRADE_START","EVENT_PLAYER_UNIT_UPGRADE_CANCEL","EVENT_PLAYER_UNIT_UPGRADE_FINISH","EVENT_PLAYER_UNIT_TRAIN_START","EVENT_PLAYER_UNIT_TRAIN_CANCEL","EVENT_PLAYER_UNIT_TRAIN_FINISH","EVENT_PLAYER_UNIT_RESEARCH_START","EVENT_PLAYER_UNIT_RESEARCH_CANCEL","EVENT_PLAYER_UNIT_RESEARCH_FINISH","EVENT_PLAYER_UNIT_ISSUED_ORDER","EVENT_PLAYER_UNIT_ISSUED_POINT_ORDER","EVENT_PLAYER_UNIT_ISSUED_TARGET_ORDER","EVENT_PLAYER_UNIT_ISSUED_UNIT_ORDER","EVENT_PLAYER_HERO_LEVEL","EVENT_PLAYER_HERO_SKILL","EVENT_PLAYER_HERO_REVIVABLE","EVENT_PLAYER_HERO_REVIVE_START","EVENT_PLAYER_HERO_REVIVE_CANCEL","EVENT_PLAYER_HERO_REVIVE_FINISH","EVENT_PLAYER_UNIT_SUMMON","EVENT_PLAYER_UNIT_DROP_ITEM","EVENT_PLAYER_UNIT_PICKUP_ITEM","EVENT_PLAYER_UNIT_USE_ITEM","EVENT_PLAYER_UNIT_LOADED","EVENT_PLAYER_UNIT_DAMAGED","EVENT_PLAYER_UNIT_DAMAGING","EVENT_UNIT_DAMAGED","EVENT_UNIT_DAMAGING","EVENT_UNIT_DEATH","EVENT_UNIT_DECAY","EVENT_UNIT_DETECTED","EVENT_UNIT_HIDDEN","EVENT_UNIT_SELECTED","EVENT_UNIT_DESELECTED","EVENT_UNIT_STATE_LIMIT","EVENT_UNIT_ACQUIRED_TARGET","EVENT_UNIT_TARGET_IN_RANGE","EVENT_UNIT_ATTACKED","EVENT_UNIT_RESCUED","EVENT_UNIT_CONSTRUCT_CANCEL","EVENT_UNIT_CONSTRUCT_FINISH","EVENT_UNIT_UPGRADE_START","EVENT_UNIT_UPGRADE_CANCEL","EVENT_UNIT_UPGRADE_FINISH","EVENT_UNIT_TRAIN_START","EVENT_UNIT_TRAIN_CANCEL","EVENT_UNIT_TRAIN_FINISH","EVENT_UNIT_RESEARCH_START","EVENT_UNIT_RESEARCH_CANCEL","EVENT_UNIT_RESEARCH_FINISH","EVENT_UNIT_ISSUED_ORDER","EVENT_UNIT_ISSUED_POINT_ORDER","EVENT_UNIT_ISSUED_TARGET_ORDER","EVENT_UNIT_HERO_LEVEL","EVENT_UNIT_HERO_SKILL","EVENT_UNIT_HERO_REVIVABLE","EVENT_UNIT_HERO_REVIVE_START","EVENT_UNIT_HERO_REVIVE_CANCEL","EVENT_UNIT_HERO_REVIVE_FINISH","EVENT_UNIT_SUMMON","EVENT_UNIT_DROP_ITEM","EVENT_UNIT_PICKUP_ITEM","EVENT_UNIT_USE_ITEM","EVENT_UNIT_LOADED","EVENT_WIDGET_DEATH","EVENT_DIALOG_BUTTON_CLICK","EVENT_DIALOG_CLICK","EVENT_GAME_LOADED","EVENT_GAME_TOURNAMENT_FINISH_SOON","EVENT_GAME_TOURNAMENT_FINISH_NOW","EVENT_GAME_SAVE","EVENT_GAME_CUSTOM_UI_FRAME","EVENT_PLAYER_ARROW_LEFT_DOWN","EVENT_PLAYER_ARROW_LEFT_UP","EVENT_PLAYER_ARROW_RIGHT_DOWN","EVENT_PLAYER_ARROW_RIGHT_UP","EVENT_PLAYER_ARROW_DOWN_DOWN","EVENT_PLAYER_ARROW_DOWN_UP","EVENT_PLAYER_ARROW_UP_DOWN","EVENT_PLAYER_ARROW_UP_UP","EVENT_PLAYER_MOUSE_DOWN","EVENT_PLAYER_MOUSE_UP","EVENT_PLAYER_MOUSE_MOVE","EVENT_PLAYER_SYNC_DATA","EVENT_PLAYER_KEY","EVENT_PLAYER_KEY_DOWN","EVENT_PLAYER_KEY_UP","EVENT_PLAYER_UNIT_SELL","EVENT_PLAYER_UNIT_CHANGE_OWNER","EVENT_PLAYER_UNIT_SELL_ITEM","EVENT_PLAYER_UNIT_SPELL_CHANNEL","EVENT_PLAYER_UNIT_SPELL_CAST","EVENT_PLAYER_UNIT_SPELL_EFFECT","EVENT_PLAYER_UNIT_SPELL_FINISH","EVENT_PLAYER_UNIT_SPELL_ENDCAST","EVENT_PLAYER_UNIT_PAWN_ITEM","EVENT_PLAYER_UNIT_STACK_ITEM","EVENT_PLAYER_UNIT_EQUIP_ITEM","EVENT_PLAYER_UNIT_UNEQUIP_ITEM","EVENT_UNIT_SELL","EVENT_UNIT_CHANGE_OWNER","EVENT_UNIT_SELL_ITEM","EVENT_UNIT_SPELL_CHANNEL","EVENT_UNIT_SPELL_CAST","EVENT_UNIT_SPELL_EFFECT","EVENT_UNIT_SPELL_FINISH","EVENT_UNIT_SPELL_ENDCAST","EVENT_UNIT_PAWN_ITEM","EVENT_UNIT_STACK_ITEM","EVENT_UNIT_EQUIP_ITEM","EVENT_UNIT_UNEQUIP_ITEM","LESS_THAN","LESS_THAN_OR_EQUAL","EQUAL","GREATER_THAN_OR_EQUAL","GREATER_THAN","NOT_EQUAL","UNIT_TYPE_HERO","UNIT_TYPE_DEAD","UNIT_TYPE_STRUCTURE","UNIT_TYPE_FLYING","UNIT_TYPE_GROUND","UNIT_TYPE_ATTACKS_FLYING","UNIT_TYPE_ATTACKS_GROUND","UNIT_TYPE_MELEE_ATTACKER","UNIT_TYPE_RANGED_ATTACKER","UNIT_TYPE_GIANT","UNIT_TYPE_SUMMONED","UNIT_TYPE_STUNNED","UNIT_TYPE_PLAGUED","UNIT_TYPE_SNARED","UNIT_TYPE_UNDEAD","UNIT_TYPE_MECHANICAL","UNIT_TYPE_PEON","UNIT_TYPE_SAPPER","UNIT_TYPE_TOWNHALL","UNIT_TYPE_ANCIENT","UNIT_TYPE_TAUREN","UNIT_TYPE_POISONED","UNIT_TYPE_POLYMORPHED","UNIT_TYPE_SLEEPING","UNIT_TYPE_RESISTANT","UNIT_TYPE_ETHEREAL","UNIT_TYPE_MAGIC_IMMUNE","ITEM_TYPE_PERMANENT","ITEM_TYPE_CHARGED","ITEM_TYPE_POWERUP","ITEM_TYPE_ARTIFACT","ITEM_TYPE_PURCHASABLE","ITEM_TYPE_CAMPAIGN","ITEM_TYPE_MISCELLANEOUS","ITEM_TYPE_EQUIPMENT","ITEM_TYPE_UNKNOWN","ITEM_TYPE_ANY","ITEM_TYPE_TOME","EQUIPMENT_TYPE_NONE","EQUIPMENT_TYPE_HEAD","EQUIPMENT_TYPE_CHEST","EQUIPMENT_TYPE_GLOVES","EQUIPMENT_TYPE_BOOTS","EQUIPMENT_TYPE_RING","EQUIPMENT_TYPE_PRIMARY","EQUIPMENT_TYPE_OFFHAND","EQUIPMENT_TYPE_TRINKET","EQUIPMENT_TYPE_ANY","ITEMTAG_TYPE_UNDEFINED","ITEMTAG_TYPE_DROPPABLE","ITEMTAG_TYPE_QUESTREWARD","ITEMTAG_TYPE_BOSSDROP","ITEMTAG_TYPE_SECRET","ITEMTAG_TYPE_PUZZLE","ITEMTAG_TYPE_WORLD","ITEMTAG_TYPE_SHOP","ITEMTAG_TYPE_ANY","EQUIPMENT_LOADOUT_SLOT_HEAD","EQUIPMENT_LOADOUT_SLOT_CHEST","EQUIPMENT_LOADOUT_SLOT_GLOVES","EQUIPMENT_LOADOUT_SLOT_BOOTS","EQUIPMENT_LOADOUT_SLOT_RING","EQUIPMENT_LOADOUT_SLOT_RINGALT","EQUIPMENT_LOADOUT_SLOT_PRIMARY","EQUIPMENT_LOADOUT_SLOT_OFFHAND","EQUIPMENT_LOADOUT_SLOT_TRINKET","CAMERA_FIELD_TARGET_DISTANCE","CAMERA_FIELD_FARZ","CAMERA_FIELD_ANGLE_OF_ATTACK","CAMERA_FIELD_FIELD_OF_VIEW","CAMERA_FIELD_ROLL","CAMERA_FIELD_ROTATION","CAMERA_FIELD_ZOFFSET","CAMERA_FIELD_NEARZ","CAMERA_FIELD_LOCAL_PITCH","CAMERA_FIELD_LOCAL_YAW","CAMERA_FIELD_LOCAL_ROLL","CAMERA_FIELD_DEPTH_OF_FIELD_DISTANCE","CAMERA_FIELD_DEPTH_OF_FIELD_SCALE","CAMERA_FIELD_ZABSOLUTE","BLEND_MODE_NONE","BLEND_MODE_DONT_CARE","BLEND_MODE_KEYALPHA","BLEND_MODE_BLEND","BLEND_MODE_ADDITIVE","BLEND_MODE_MODULATE","BLEND_MODE_MODULATE_2X","RARITY_FREQUENT","RARITY_RARE","TEXMAP_FLAG_NONE","TEXMAP_FLAG_WRAP_U","TEXMAP_FLAG_WRAP_V","TEXMAP_FLAG_WRAP_UV","FOG_OF_WAR_MASKED","FOG_OF_WAR_FOGGED","FOG_OF_WAR_VISIBLE","CAMERA_MARGIN_LEFT","CAMERA_MARGIN_RIGHT","CAMERA_MARGIN_TOP","CAMERA_MARGIN_BOTTOM","EFFECT_TYPE_EFFECT","EFFECT_TYPE_TARGET","EFFECT_TYPE_CASTER","EFFECT_TYPE_SPECIAL","EFFECT_TYPE_AREA_EFFECT","EFFECT_TYPE_MISSILE","EFFECT_TYPE_LIGHTNING","SOUND_TYPE_EFFECT","SOUND_TYPE_EFFECT_LOOPED","ORIGIN_FRAME_GAME_UI","ORIGIN_FRAME_COMMAND_BUTTON","ORIGIN_FRAME_HERO_BAR","ORIGIN_FRAME_HERO_BUTTON","ORIGIN_FRAME_HERO_HP_BAR","ORIGIN_FRAME_HERO_MANA_BAR","ORIGIN_FRAME_HERO_BUTTON_INDICATOR","ORIGIN_FRAME_ITEM_BUTTON","ORIGIN_FRAME_MINIMAP","ORIGIN_FRAME_MINIMAP_BUTTON","ORIGIN_FRAME_SYSTEM_BUTTON","ORIGIN_FRAME_TOOLTIP","ORIGIN_FRAME_UBERTOOLTIP","ORIGIN_FRAME_CHAT_MSG","ORIGIN_FRAME_UNIT_MSG","ORIGIN_FRAME_TOP_MSG","ORIGIN_FRAME_PORTRAIT","ORIGIN_FRAME_WORLD_FRAME","ORIGIN_FRAME_SIMPLE_UI_PARENT","ORIGIN_FRAME_PORTRAIT_HP_TEXT","ORIGIN_FRAME_PORTRAIT_MANA_TEXT","ORIGIN_FRAME_UNIT_PANEL_BUFF_BAR","ORIGIN_FRAME_UNIT_PANEL_BUFF_BAR_LABEL","FRAMEPOINT_TOPLEFT","FRAMEPOINT_TOP","FRAMEPOINT_TOPRIGHT","FRAMEPOINT_LEFT","FRAMEPOINT_CENTER","FRAMEPOINT_RIGHT","FRAMEPOINT_BOTTOMLEFT","FRAMEPOINT_BOTTOM","FRAMEPOINT_BOTTOMRIGHT","TEXT_JUSTIFY_TOP","TEXT_JUSTIFY_MIDDLE","TEXT_JUSTIFY_BOTTOM","TEXT_JUSTIFY_LEFT","TEXT_JUSTIFY_CENTER","TEXT_JUSTIFY_RIGHT","FRAMEEVENT_CONTROL_CLICK","FRAMEEVENT_MOUSE_ENTER","FRAMEEVENT_MOUSE_LEAVE","FRAMEEVENT_MOUSE_UP","FRAMEEVENT_MOUSE_DOWN","FRAMEEVENT_MOUSE_WHEEL","FRAMEEVENT_CHECKBOX_CHECKED","FRAMEEVENT_CHECKBOX_UNCHECKED","FRAMEEVENT_EDITBOX_TEXT_CHANGED","FRAMEEVENT_POPUPMENU_ITEM_CHANGED","FRAMEEVENT_MOUSE_DOUBLECLICK","FRAMEEVENT_SPRITE_ANIM_UPDATE","FRAMEEVENT_SLIDER_VALUE_CHANGED","FRAMEEVENT_DIALOG_CANCEL","FRAMEEVENT_DIALOG_ACCEPT","FRAMEEVENT_EDITBOX_ENTER","OSKEY_BACKSPACE","OSKEY_TAB","OSKEY_CLEAR","OSKEY_RETURN","OSKEY_SHIFT","OSKEY_CONTROL","OSKEY_ALT","OSKEY_PAUSE","OSKEY_CAPSLOCK","OSKEY_KANA","OSKEY_HANGUL","OSKEY_JUNJA","OSKEY_FINAL","OSKEY_HANJA","OSKEY_KANJI","OSKEY_ESCAPE","OSKEY_CONVERT","OSKEY_NONCONVERT","OSKEY_ACCEPT","OSKEY_MODECHANGE","OSKEY_SPACE","OSKEY_PAGEUP","OSKEY_PAGEDOWN","OSKEY_END","OSKEY_HOME","OSKEY_LEFT","OSKEY_UP","OSKEY_RIGHT","OSKEY_DOWN","OSKEY_SELECT","OSKEY_PRINT","OSKEY_EXECUTE","OSKEY_PRINTSCREEN","OSKEY_INSERT","OSKEY_DELETE","OSKEY_HELP","OSKEY_0","OSKEY_1","OSKEY_2","OSKEY_3","OSKEY_4","OSKEY_5","OSKEY_6","OSKEY_7","OSKEY_8","OSKEY_9","OSKEY_A","OSKEY_B","OSKEY_C","OSKEY_D","OSKEY_E","OSKEY_F","OSKEY_G","OSKEY_H","OSKEY_I","OSKEY_J","OSKEY_K","OSKEY_L","OSKEY_M","OSKEY_N","OSKEY_O","OSKEY_P","OSKEY_Q","OSKEY_R","OSKEY_S","OSKEY_T","OSKEY_U","OSKEY_V","OSKEY_W","OSKEY_X","OSKEY_Y","OSKEY_Z","OSKEY_LMETA","OSKEY_RMETA","OSKEY_APPS","OSKEY_SLEEP","OSKEY_NUMPAD0","OSKEY_NUMPAD1","OSKEY_NUMPAD2","OSKEY_NUMPAD3","OSKEY_NUMPAD4","OSKEY_NUMPAD5","OSKEY_NUMPAD6","OSKEY_NUMPAD7","OSKEY_NUMPAD8","OSKEY_NUMPAD9","OSKEY_MULTIPLY","OSKEY_ADD","OSKEY_SEPARATOR","OSKEY_SUBTRACT","OSKEY_DECIMAL","OSKEY_DIVIDE","OSKEY_F1","OSKEY_F2","OSKEY_F3","OSKEY_F4","OSKEY_F5","OSKEY_F6","OSKEY_F7","OSKEY_F8","OSKEY_F9","OSKEY_F10","OSKEY_F11","OSKEY_F12","OSKEY_F13","OSKEY_F14","OSKEY_F15","OSKEY_F16","OSKEY_F17","OSKEY_F18","OSKEY_F19","OSKEY_F20","OSKEY_F21","OSKEY_F22","OSKEY_F23","OSKEY_F24","OSKEY_NUMLOCK","OSKEY_SCROLLLOCK","OSKEY_OEM_NEC_EQUAL","OSKEY_OEM_FJ_JISHO","OSKEY_OEM_FJ_MASSHOU","OSKEY_OEM_FJ_TOUROKU","OSKEY_OEM_FJ_LOYA","OSKEY_OEM_FJ_ROYA","OSKEY_LSHIFT","OSKEY_RSHIFT","OSKEY_LCONTROL","OSKEY_RCONTROL","OSKEY_LALT","OSKEY_RALT","OSKEY_BROWSER_BACK","OSKEY_BROWSER_FORWARD","OSKEY_BROWSER_REFRESH","OSKEY_BROWSER_STOP","OSKEY_BROWSER_SEARCH","OSKEY_BROWSER_FAVORITES","OSKEY_BROWSER_HOME","OSKEY_VOLUME_MUTE","OSKEY_VOLUME_DOWN","OSKEY_VOLUME_UP","OSKEY_MEDIA_NEXT_TRACK","OSKEY_MEDIA_PREV_TRACK","OSKEY_MEDIA_STOP","OSKEY_MEDIA_PLAY_PAUSE","OSKEY_LAUNCH_MAIL","OSKEY_LAUNCH_MEDIA_SELECT","OSKEY_LAUNCH_APP1","OSKEY_LAUNCH_APP2","OSKEY_OEM_1","OSKEY_OEM_PLUS","OSKEY_OEM_COMMA","OSKEY_OEM_MINUS","OSKEY_OEM_PERIOD","OSKEY_OEM_2","OSKEY_OEM_3","OSKEY_OEM_4","OSKEY_OEM_5","OSKEY_OEM_6","OSKEY_OEM_7","OSKEY_OEM_8","OSKEY_OEM_AX","OSKEY_OEM_102","OSKEY_ICO_HELP","OSKEY_ICO_00","OSKEY_PROCESSKEY","OSKEY_ICO_CLEAR","OSKEY_PACKET","OSKEY_OEM_RESET","OSKEY_OEM_JUMP","OSKEY_OEM_PA1","OSKEY_OEM_PA2","OSKEY_OEM_PA3","OSKEY_OEM_WSCTRL","OSKEY_OEM_CUSEL","OSKEY_OEM_ATTN","OSKEY_OEM_FINISH","OSKEY_OEM_COPY","OSKEY_OEM_AUTO","OSKEY_OEM_ENLW","OSKEY_OEM_BACKTAB","OSKEY_ATTN","OSKEY_CRSEL","OSKEY_EXSEL","OSKEY_EREOF","OSKEY_PLAY","OSKEY_ZOOM","OSKEY_NONAME","OSKEY_PA1","OSKEY_OEM_CLEAR","METAKEY_NONE","METAKEY_SHIFT","METAKEY_CTRL","METAKEY_ALT","METAKEY_WINKEYS","ABILITY_IF_BUTTON_POSITION_NORMAL_X","ABILITY_IF_BUTTON_POSITION_NORMAL_Y","ABILITY_IF_BUTTON_POSITION_ACTIVATED_X","ABILITY_IF_BUTTON_POSITION_ACTIVATED_Y","ABILITY_IF_BUTTON_POSITION_RESEARCH_X","ABILITY_IF_BUTTON_POSITION_RESEARCH_Y","ABILITY_IF_MISSILE_SPEED","ABILITY_IF_TARGET_ATTACHMENTS","ABILITY_IF_CASTER_ATTACHMENTS","ABILITY_IF_PRIORITY","ABILITY_IF_LEVELS","ABILITY_IF_REQUIRED_LEVEL","ABILITY_IF_LEVEL_SKIP_REQUIREMENT","ABILITY_BF_HERO_ABILITY","ABILITY_BF_ITEM_ABILITY","ABILITY_BF_CHECK_DEPENDENCIES","ABILITY_RF_ARF_MISSILE_ARC","ABILITY_SF_NAME","ABILITY_SF_ICON_ACTIVATED","ABILITY_SF_ICON_RESEARCH","ABILITY_SF_EFFECT_SOUND","ABILITY_SF_EFFECT_SOUND_LOOPING","ABILITY_ILF_MANA_COST","ABILITY_ILF_NUMBER_OF_WAVES","ABILITY_ILF_NUMBER_OF_SHARDS","ABILITY_ILF_NUMBER_OF_UNITS_TELEPORTED","ABILITY_ILF_SUMMONED_UNIT_COUNT_HWE2","ABILITY_ILF_NUMBER_OF_IMAGES","ABILITY_ILF_NUMBER_OF_CORPSES_RAISED_UAN1","ABILITY_ILF_MORPHING_FLAGS","ABILITY_ILF_STRENGTH_BONUS_NRG5","ABILITY_ILF_DEFENSE_BONUS_NRG6","ABILITY_ILF_NUMBER_OF_TARGETS_HIT","ABILITY_ILF_DETECTION_TYPE_OFS1","ABILITY_ILF_NUMBER_OF_SUMMONED_UNITS_OSF2","ABILITY_ILF_NUMBER_OF_SUMMONED_UNITS_EFN1","ABILITY_ILF_NUMBER_OF_CORPSES_RAISED_HRE1","ABILITY_ILF_STACK_FLAGS","ABILITY_ILF_MINIMUM_NUMBER_OF_UNITS","ABILITY_ILF_MAXIMUM_NUMBER_OF_UNITS_NDP3","ABILITY_ILF_NUMBER_OF_UNITS_CREATED_NRC2","ABILITY_ILF_SHIELD_LIFE","ABILITY_ILF_MANA_LOSS_AMS4","ABILITY_ILF_GOLD_PER_INTERVAL_BGM1","ABILITY_ILF_MAX_NUMBER_OF_MINERS","ABILITY_ILF_CARGO_CAPACITY","ABILITY_ILF_MAXIMUM_CREEP_LEVEL_DEV3","ABILITY_ILF_MAX_CREEP_LEVEL_DEV1","ABILITY_ILF_GOLD_PER_INTERVAL_EGM1","ABILITY_ILF_DEFENSE_REDUCTION","ABILITY_ILF_DETECTION_TYPE_FLA1","ABILITY_ILF_FLARE_COUNT","ABILITY_ILF_MAX_GOLD","ABILITY_ILF_MINING_CAPACITY","ABILITY_ILF_MAXIMUM_NUMBER_OF_CORPSES_GYD1","ABILITY_ILF_DAMAGE_TO_TREE","ABILITY_ILF_LUMBER_CAPACITY","ABILITY_ILF_GOLD_CAPACITY","ABILITY_ILF_DEFENSE_INCREASE_INF2","ABILITY_ILF_INTERACTION_TYPE","ABILITY_ILF_GOLD_COST_NDT1","ABILITY_ILF_LUMBER_COST_NDT2","ABILITY_ILF_DETECTION_TYPE_NDT3","ABILITY_ILF_STACKING_TYPE_POI4","ABILITY_ILF_STACKING_TYPE_POA5","ABILITY_ILF_MAXIMUM_CREEP_LEVEL_PLY1","ABILITY_ILF_MAXIMUM_CREEP_LEVEL_POS1","ABILITY_ILF_MOVEMENT_UPDATE_FREQUENCY_PRG1","ABILITY_ILF_ATTACK_UPDATE_FREQUENCY_PRG2","ABILITY_ILF_MANA_LOSS_PRG6","ABILITY_ILF_UNITS_SUMMONED_TYPE_ONE","ABILITY_ILF_UNITS_SUMMONED_TYPE_TWO","ABILITY_ILF_MAX_UNITS_SUMMONED","ABILITY_ILF_ALLOW_WHEN_FULL_REJ3","ABILITY_ILF_MAXIMUM_UNITS_CHARGED_TO_CASTER","ABILITY_ILF_MAXIMUM_UNITS_AFFECTED","ABILITY_ILF_DEFENSE_INCREASE_ROA2","ABILITY_ILF_MAX_UNITS_ROA7","ABILITY_ILF_ROOTED_WEAPONS","ABILITY_ILF_UPROOTED_WEAPONS","ABILITY_ILF_UPROOTED_DEFENSE_TYPE","ABILITY_ILF_ACCUMULATION_STEP","ABILITY_ILF_NUMBER_OF_OWLS","ABILITY_ILF_STACKING_TYPE_SPO4","ABILITY_ILF_NUMBER_OF_UNITS","ABILITY_ILF_SPIDER_CAPACITY","ABILITY_ILF_INTERVALS_BEFORE_CHANGING_TREES","ABILITY_ILF_AGILITY_BONUS","ABILITY_ILF_INTELLIGENCE_BONUS","ABILITY_ILF_STRENGTH_BONUS_ISTR","ABILITY_ILF_ATTACK_BONUS","ABILITY_ILF_DEFENSE_BONUS_IDEF","ABILITY_ILF_SUMMON_1_AMOUNT","ABILITY_ILF_SUMMON_2_AMOUNT","ABILITY_ILF_EXPERIENCE_GAINED","ABILITY_ILF_HIT_POINTS_GAINED_IHPG","ABILITY_ILF_MANA_POINTS_GAINED_IMPG","ABILITY_ILF_HIT_POINTS_GAINED_IHP2","ABILITY_ILF_MANA_POINTS_GAINED_IMP2","ABILITY_ILF_DAMAGE_BONUS_DICE","ABILITY_ILF_ARMOR_PENALTY_IARP","ABILITY_ILF_ENABLED_ATTACK_INDEX_IOB5","ABILITY_ILF_LEVELS_GAINED","ABILITY_ILF_MAX_LIFE_GAINED","ABILITY_ILF_MAX_MANA_GAINED","ABILITY_ILF_GOLD_GIVEN","ABILITY_ILF_LUMBER_GIVEN","ABILITY_ILF_DETECTION_TYPE_IFA1","ABILITY_ILF_MAXIMUM_CREEP_LEVEL_ICRE","ABILITY_ILF_MOVEMENT_SPEED_BONUS","ABILITY_ILF_HIT_POINTS_REGENERATED_PER_SECOND","ABILITY_ILF_SIGHT_RANGE_BONUS","ABILITY_ILF_DAMAGE_PER_DURATION","ABILITY_ILF_MANA_USED_PER_SECOND","ABILITY_ILF_EXTRA_MANA_REQUIRED","ABILITY_ILF_DETECTION_RADIUS_IDET","ABILITY_ILF_MANA_LOSS_PER_UNIT_IDIM","ABILITY_ILF_DAMAGE_TO_SUMMONED_UNITS_IDID","ABILITY_ILF_MAXIMUM_NUMBER_OF_UNITS_IREC","ABILITY_ILF_DELAY_AFTER_DEATH_SECONDS","ABILITY_ILF_RESTORED_LIFE","ABILITY_ILF_RESTORED_MANA__1_FOR_CURRENT","ABILITY_ILF_HIT_POINTS_RESTORED","ABILITY_ILF_MANA_POINTS_RESTORED","ABILITY_ILF_MAXIMUM_NUMBER_OF_UNITS_ITPM","ABILITY_ILF_NUMBER_OF_CORPSES_RAISED_CAD1","ABILITY_ILF_TERRAIN_DEFORMATION_DURATION_MS","ABILITY_ILF_MAXIMUM_UNITS","ABILITY_ILF_DETECTION_TYPE_DET1","ABILITY_ILF_GOLD_COST_PER_STRUCTURE","ABILITY_ILF_LUMBER_COST_PER_USE","ABILITY_ILF_DETECTION_TYPE_NSP3","ABILITY_ILF_NUMBER_OF_SWARM_UNITS","ABILITY_ILF_MAX_SWARM_UNITS_PER_TARGET","ABILITY_ILF_NUMBER_OF_SUMMONED_UNITS_NBA2","ABILITY_ILF_MAXIMUM_CREEP_LEVEL_NCH1","ABILITY_ILF_ATTACKS_PREVENTED","ABILITY_ILF_MAXIMUM_NUMBER_OF_TARGETS_EFK3","ABILITY_ILF_NUMBER_OF_SUMMONED_UNITS_ESV1","ABILITY_ILF_MAXIMUM_NUMBER_OF_CORPSES_EXH1","ABILITY_ILF_ITEM_CAPACITY","ABILITY_ILF_MAXIMUM_NUMBER_OF_TARGETS_SPL2","ABILITY_ILF_ALLOW_WHEN_FULL_IRL3","ABILITY_ILF_MAXIMUM_DISPELLED_UNITS","ABILITY_ILF_NUMBER_OF_LURES","ABILITY_ILF_NEW_TIME_OF_DAY_HOUR","ABILITY_ILF_NEW_TIME_OF_DAY_MINUTE","ABILITY_ILF_NUMBER_OF_UNITS_CREATED_MEC1","ABILITY_ILF_MINIMUM_SPELLS","ABILITY_ILF_MAXIMUM_SPELLS","ABILITY_ILF_DISABLED_ATTACK_INDEX","ABILITY_ILF_ENABLED_ATTACK_INDEX_GRA4","ABILITY_ILF_MAXIMUM_ATTACKS","ABILITY_ILF_BUILDING_TYPES_ALLOWED_NPR1","ABILITY_ILF_BUILDING_TYPES_ALLOWED_NSA1","ABILITY_ILF_ATTACK_MODIFICATION","ABILITY_ILF_SUMMONED_UNIT_COUNT_NPA5","ABILITY_ILF_UPGRADE_LEVELS","ABILITY_ILF_NUMBER_OF_SUMMONED_UNITS_NDO2","ABILITY_ILF_BEASTS_PER_SECOND","ABILITY_ILF_TARGET_TYPE","ABILITY_ILF_OPTIONS","ABILITY_ILF_ARMOR_PENALTY_NAB3","ABILITY_ILF_WAVE_COUNT_NHS6","ABILITY_ILF_MAX_CREEP_LEVEL_NTM3","ABILITY_ILF_MISSILE_COUNT","ABILITY_ILF_SPLIT_ATTACK_COUNT","ABILITY_ILF_GENERATION_COUNT","ABILITY_ILF_ROCK_RING_COUNT","ABILITY_ILF_WAVE_COUNT_NVC2","ABILITY_ILF_PREFER_HOSTILES_TAU1","ABILITY_ILF_PREFER_FRIENDLIES_TAU2","ABILITY_ILF_MAX_UNITS_TAU3","ABILITY_ILF_NUMBER_OF_PULSES","ABILITY_ILF_SUMMONED_UNIT_TYPE_HWE1","ABILITY_ILF_SUMMONED_UNIT_UIN4","ABILITY_ILF_SUMMONED_UNIT_OSF1","ABILITY_ILF_SUMMONED_UNIT_TYPE_EFNU","ABILITY_ILF_SUMMONED_UNIT_TYPE_NBAU","ABILITY_ILF_SUMMONED_UNIT_TYPE_NTOU","ABILITY_ILF_SUMMONED_UNIT_TYPE_ESVU","ABILITY_ILF_SUMMONED_UNIT_TYPES","ABILITY_ILF_SUMMONED_UNIT_TYPE_NDOU","ABILITY_ILF_ALTERNATE_FORM_UNIT_EMEU","ABILITY_ILF_PLAGUE_WARD_UNIT_TYPE","ABILITY_ILF_ALLOWED_UNIT_TYPE_BTL1","ABILITY_ILF_NEW_UNIT_TYPE","ABILITY_ILF_RESULTING_UNIT_TYPE_ENT1","ABILITY_ILF_CORPSE_UNIT_TYPE","ABILITY_ILF_ALLOWED_UNIT_TYPE_LOA1","ABILITY_ILF_UNIT_TYPE_FOR_LIMIT_CHECK","ABILITY_ILF_WARD_UNIT_TYPE_STAU","ABILITY_ILF_EFFECT_ABILITY","ABILITY_ILF_CONVERSION_UNIT","ABILITY_ILF_UNIT_TO_PRESERVE","ABILITY_ILF_UNIT_TYPE_ALLOWED","ABILITY_ILF_SWARM_UNIT_TYPE","ABILITY_ILF_RESULTING_UNIT_TYPE_COAU","ABILITY_ILF_UNIT_TYPE_EXHU","ABILITY_ILF_WARD_UNIT_TYPE_HWDU","ABILITY_ILF_LURE_UNIT_TYPE","ABILITY_ILF_UNIT_TYPE_IPMU","ABILITY_ILF_FACTORY_UNIT_ID","ABILITY_ILF_SPAWN_UNIT_ID_NFYU","ABILITY_ILF_DESTRUCTIBLE_ID","ABILITY_ILF_UPGRADE_TYPE","ABILITY_ILF_MIND_CONTROLLED_UNIT_LIMIT","ABILITY_ILF_DAMAGE_STRENGTH_MODIFIER_PERCENT","ABILITY_ILF_MAX_TARGETS_HIT","ABILITY_ILF_ATTACK_SPEED_REDUCTION_PERCENT_SWP9","ABILITY_ILF_ALLY_PASSIVE_STAT_AMPLIFY_PERCENT","ABILITY_ILF_ATTACK_SPEED_GAIN_PERCENT","ABILITY_ILF_MOVEMENT_SPEED_GAIN_PERCENT","ABILITY_ILF_HEALTH_COST_PERCENT","ABILITY_ILF_BONUS_STRENGTH_UVG2","ABILITY_ILF_BONUS_RESOLVE_PERCENT","ABILITY_ILF_BONUS_LIFE_STEAL_PERCENT","ABILITY_ILF_BONUS_SPELL_VAMP_PERCENT","ABILITY_ILF_DOUBLE_BONUS_BELOW_HEALTH_PERCENT","ABILITY_ILF_MAX_CHARGES_UBR3","ABILITY_ILF_STACKS_REQUIRED","ABILITY_ILF_MAX_ATTACK_SPEED_STACKS","ABILITY_ILF_MAX_CHARGES_UWF1","ABILITY_ILF_TARGET_ARMOR_REDUCTION","ABILITY_RLF_CASTING_TIME","ABILITY_RLF_DURATION_NORMAL","ABILITY_RLF_DURATION_HERO","ABILITY_RLF_COOLDOWN","ABILITY_RLF_AREA_OF_EFFECT","ABILITY_RLF_CAST_RANGE","ABILITY_RLF_DAMAGE_HBZ2","ABILITY_RLF_BUILDING_REDUCTION_HBZ4","ABILITY_RLF_DAMAGE_PER_SECOND_HBZ5","ABILITY_RLF_MAXIMUM_DAMAGE_PER_WAVE","ABILITY_RLF_MANA_REGENERATION_INCREASE","ABILITY_RLF_CASTING_DELAY","ABILITY_RLF_DAMAGE_PER_SECOND_OWW1","ABILITY_RLF_MAGIC_DAMAGE_REDUCTION_OWW2","ABILITY_RLF_CHANCE_TO_CRITICAL_STRIKE","ABILITY_RLF_DAMAGE_MULTIPLIER_OCR2","ABILITY_RLF_DAMAGE_BONUS_OCR3","ABILITY_RLF_CHANCE_TO_EVADE_OCR4","ABILITY_RLF_DAMAGE_DEALT_PERCENT_OMI2","ABILITY_RLF_DAMAGE_TAKEN_PERCENT_OMI3","ABILITY_RLF_ANIMATION_DELAY","ABILITY_RLF_TRANSITION_TIME","ABILITY_RLF_MOVEMENT_SPEED_INCREASE_PERCENT_OWK2","ABILITY_RLF_BACKSTAB_DAMAGE","ABILITY_RLF_AMOUNT_HEALED_DAMAGED_UDC1","ABILITY_RLF_LIFE_CONVERTED_TO_MANA","ABILITY_RLF_LIFE_CONVERTED_TO_LIFE","ABILITY_RLF_MOVEMENT_SPEED_INCREASE_PERCENT_UAU1","ABILITY_RLF_LIFE_REGENERATION_INCREASE_PERCENT","ABILITY_RLF_CHANCE_TO_EVADE_EEV1","ABILITY_RLF_DAMAGE_PER_INTERVAL","ABILITY_RLF_MANA_DRAINED_PER_SECOND_EIM2","ABILITY_RLF_BUFFER_MANA_REQUIRED","ABILITY_RLF_MAX_MANA_DRAINED","ABILITY_RLF_BOLT_DELAY","ABILITY_RLF_BOLT_LIFETIME","ABILITY_RLF_ALTITUDE_ADJUSTMENT_DURATION","ABILITY_RLF_LANDING_DELAY_TIME","ABILITY_RLF_ALTERNATE_FORM_HIT_POINT_BONUS","ABILITY_RLF_MOVE_SPEED_BONUS_INFO_PANEL_ONLY","ABILITY_RLF_ATTACK_SPEED_BONUS_INFO_PANEL_ONLY","ABILITY_RLF_LIFE_REGENERATION_RATE_PER_SECOND","ABILITY_RLF_STUN_DURATION_USL1","ABILITY_RLF_ATTACK_DAMAGE_STOLEN_PERCENT","ABILITY_RLF_DAMAGE_UCS1","ABILITY_RLF_MAX_DAMAGE_UCS2","ABILITY_RLF_DISTANCE_UCS3","ABILITY_RLF_FINAL_AREA_UCS4","ABILITY_RLF_DAMAGE_UIN1","ABILITY_RLF_DURATION","ABILITY_RLF_IMPACT_DELAY","ABILITY_RLF_DAMAGE_PER_TARGET_OCL1","ABILITY_RLF_DAMAGE_REDUCTION_PER_TARGET","ABILITY_RLF_EFFECT_DELAY_OEQ1","ABILITY_RLF_DAMAGE_PER_SECOND_TO_BUILDINGS","ABILITY_RLF_UNITS_SLOWED_PERCENT","ABILITY_RLF_FINAL_AREA_OEQ4","ABILITY_RLF_DAMAGE_PER_SECOND_EER1","ABILITY_RLF_DAMAGE_DEALT_TO_ATTACKERS","ABILITY_RLF_LIFE_HEALED","ABILITY_RLF_HEAL_INTERVAL","ABILITY_RLF_BUILDING_REDUCTION_ETQ3","ABILITY_RLF_INITIAL_IMMUNITY_DURATION","ABILITY_RLF_MAX_LIFE_DRAINED_PER_SECOND_PERCENT","ABILITY_RLF_BUILDING_REDUCTION_UDD2","ABILITY_RLF_ARMOR_DURATION","ABILITY_RLF_ARMOR_BONUS_UFA2","ABILITY_RLF_AREA_OF_EFFECT_DAMAGE","ABILITY_RLF_SPECIFIC_TARGET_DAMAGE_UFN2","ABILITY_RLF_DAMAGE_BONUS_HFA1","ABILITY_RLF_DAMAGE_DEALT_ESF1","ABILITY_RLF_DAMAGE_INTERVAL_ESF2","ABILITY_RLF_BUILDING_REDUCTION_ESF3","ABILITY_RLF_DAMAGE_BONUS_PERCENT","ABILITY_RLF_DEFENSE_BONUS_HAV1","ABILITY_RLF_HIT_POINT_BONUS","ABILITY_RLF_DAMAGE_BONUS_HAV3","ABILITY_RLF_MAGIC_DAMAGE_REDUCTION_HAV4","ABILITY_RLF_CHANCE_TO_BASH","ABILITY_RLF_DAMAGE_MULTIPLIER_HBH2","ABILITY_RLF_DAMAGE_BONUS_HBH3","ABILITY_RLF_CHANCE_TO_MISS_HBH4","ABILITY_RLF_DAMAGE_HTB1","ABILITY_RLF_AOE_DAMAGE","ABILITY_RLF_SPECIFIC_TARGET_DAMAGE_HTC2","ABILITY_RLF_MOVEMENT_SPEED_REDUCTION_PERCENT_HTC3","ABILITY_RLF_ATTACK_SPEED_REDUCTION_PERCENT_HTC4","ABILITY_RLF_ARMOR_BONUS_HAD1","ABILITY_RLF_AMOUNT_HEALED_DAMAGED_HHB1","ABILITY_RLF_EXTRA_DAMAGE_HCA1","ABILITY_RLF_MOVEMENT_SPEED_FACTOR_HCA2","ABILITY_RLF_ATTACK_SPEED_FACTOR_HCA3","ABILITY_RLF_MOVEMENT_SPEED_INCREASE_PERCENT_OAE1","ABILITY_RLF_ATTACK_SPEED_INCREASE_PERCENT_OAE2","ABILITY_RLF_REINCARNATION_DELAY","ABILITY_RLF_DAMAGE_OSH1","ABILITY_RLF_MAXIMUM_DAMAGE_OSH2","ABILITY_RLF_DISTANCE_OSH3","ABILITY_RLF_FINAL_AREA_OSH4","ABILITY_RLF_GRAPHIC_DELAY_NFD1","ABILITY_RLF_GRAPHIC_DURATION_NFD2","ABILITY_RLF_DAMAGE_NFD3","ABILITY_RLF_SUMMONED_UNIT_DAMAGE_AMS1","ABILITY_RLF_MAGIC_DAMAGE_REDUCTION_AMS2","ABILITY_RLF_AURA_DURATION","ABILITY_RLF_DAMAGE_PER_SECOND_APL2","ABILITY_RLF_DURATION_OF_PLAGUE_WARD","ABILITY_RLF_AMOUNT_OF_HIT_POINTS_REGENERATED","ABILITY_RLF_ATTACK_DAMAGE_INCREASE_AKB1","ABILITY_RLF_MANA_LOSS_ADM1","ABILITY_RLF_SUMMONED_UNIT_DAMAGE_ADM2","ABILITY_RLF_EXPANSION_AMOUNT","ABILITY_RLF_INTERVAL_DURATION_BGM2","ABILITY_RLF_RADIUS_OF_MINING_RING","ABILITY_RLF_ATTACK_SPEED_INCREASE_PERCENT_BLO1","ABILITY_RLF_MOVEMENT_SPEED_INCREASE_PERCENT_BLO2","ABILITY_RLF_SCALING_FACTOR","ABILITY_RLF_HIT_POINTS_PER_SECOND_CAN1","ABILITY_RLF_MAX_HIT_POINTS","ABILITY_RLF_DAMAGE_PER_SECOND_DEV2","ABILITY_RLF_MOVEMENT_UPDATE_FREQUENCY_CHD1","ABILITY_RLF_ATTACK_UPDATE_FREQUENCY_CHD2","ABILITY_RLF_SUMMONED_UNIT_DAMAGE_CHD3","ABILITY_RLF_MOVEMENT_SPEED_REDUCTION_PERCENT_CRI1","ABILITY_RLF_ATTACK_SPEED_REDUCTION_PERCENT_CRI2","ABILITY_RLF_DAMAGE_REDUCTION_CRI3","ABILITY_RLF_CHANCE_TO_MISS_CRS","ABILITY_RLF_FULL_DAMAGE_RADIUS_DDA1","ABILITY_RLF_FULL_DAMAGE_AMOUNT_DDA2","ABILITY_RLF_PARTIAL_DAMAGE_RADIUS","ABILITY_RLF_PARTIAL_DAMAGE_AMOUNT","ABILITY_RLF_BUILDING_DAMAGE_FACTOR_SDS1","ABILITY_RLF_MAX_DAMAGE_UCO5","ABILITY_RLF_MOVE_SPEED_BONUS_UCO6","ABILITY_RLF_DAMAGE_TAKEN_PERCENT_DEF1","ABILITY_RLF_DAMAGE_DEALT_PERCENT_DEF2","ABILITY_RLF_MOVEMENT_SPEED_FACTOR_DEF3","ABILITY_RLF_ATTACK_SPEED_FACTOR_DEF4","ABILITY_RLF_MAGIC_DAMAGE_REDUCTION_DEF5","ABILITY_RLF_CHANCE_TO_DEFLECT","ABILITY_RLF_DEFLECT_DAMAGE_TAKEN_PIERCING","ABILITY_RLF_DEFLECT_DAMAGE_TAKEN_SPELLS","ABILITY_RLF_RIP_DELAY","ABILITY_RLF_EAT_DELAY","ABILITY_RLF_HIT_POINTS_GAINED_EAT3","ABILITY_RLF_AIR_UNIT_LOWER_DURATION","ABILITY_RLF_AIR_UNIT_HEIGHT","ABILITY_RLF_MELEE_ATTACK_RANGE","ABILITY_RLF_INTERVAL_DURATION_EGM2","ABILITY_RLF_EFFECT_DELAY_FLA2","ABILITY_RLF_MINING_DURATION","ABILITY_RLF_RADIUS_OF_GRAVESTONES","ABILITY_RLF_RADIUS_OF_CORPSES","ABILITY_RLF_HIT_POINTS_GAINED_HEA1","ABILITY_RLF_DAMAGE_INCREASE_PERCENT_INF1","ABILITY_RLF_AUTOCAST_RANGE","ABILITY_RLF_LIFE_REGEN_RATE","ABILITY_RLF_GRAPHIC_DELAY_LIT1","ABILITY_RLF_GRAPHIC_DURATION_LIT2","ABILITY_RLF_DAMAGE_PER_SECOND_LSH1","ABILITY_RLF_MANA_GAINED","ABILITY_RLF_HIT_POINTS_GAINED_MBT2","ABILITY_RLF_AUTOCAST_REQUIREMENT","ABILITY_RLF_WATER_HEIGHT","ABILITY_RLF_ACTIVATION_DELAY_MIN1","ABILITY_RLF_INVISIBILITY_TRANSITION_TIME","ABILITY_RLF_ACTIVATION_RADIUS","ABILITY_RLF_AMOUNT_REGENERATED","ABILITY_RLF_DAMAGE_PER_SECOND_POI1","ABILITY_RLF_ATTACK_SPEED_FACTOR_POI2","ABILITY_RLF_MOVEMENT_SPEED_FACTOR_POI3","ABILITY_RLF_EXTRA_DAMAGE_POA1","ABILITY_RLF_DAMAGE_PER_SECOND_POA2","ABILITY_RLF_ATTACK_SPEED_FACTOR_POA3","ABILITY_RLF_MOVEMENT_SPEED_FACTOR_POA4","ABILITY_RLF_DAMAGE_AMPLIFICATION","ABILITY_RLF_CHANCE_TO_STOMP_PERCENT","ABILITY_RLF_DAMAGE_DEALT_WAR2","ABILITY_RLF_FULL_DAMAGE_RADIUS_WAR3","ABILITY_RLF_HALF_DAMAGE_RADIUS_WAR4","ABILITY_RLF_SUMMONED_UNIT_DAMAGE_PRG3","ABILITY_RLF_UNIT_PAUSE_DURATION","ABILITY_RLF_HERO_PAUSE_DURATION","ABILITY_RLF_HIT_POINTS_GAINED_REJ1","ABILITY_RLF_MANA_POINTS_GAINED_REJ2","ABILITY_RLF_MINIMUM_LIFE_REQUIRED","ABILITY_RLF_MINIMUM_MANA_REQUIRED","ABILITY_RLF_REPAIR_COST_RATIO","ABILITY_RLF_REPAIR_TIME_RATIO","ABILITY_RLF_POWERBUILD_COST","ABILITY_RLF_POWERBUILD_RATE","ABILITY_RLF_NAVAL_RANGE_BONUS","ABILITY_RLF_DAMAGE_INCREASE_PERCENT_ROA1","ABILITY_RLF_LIFE_REGENERATION_RATE","ABILITY_RLF_MANA_REGEN","ABILITY_RLF_DAMAGE_INCREASE","ABILITY_RLF_SALVAGE_COST_RATIO","ABILITY_RLF_IN_FLIGHT_SIGHT_RADIUS","ABILITY_RLF_HOVERING_SIGHT_RADIUS","ABILITY_RLF_HOVERING_HEIGHT","ABILITY_RLF_DURATION_OF_OWLS","ABILITY_RLF_FADE_DURATION","ABILITY_RLF_DAY_NIGHT_DURATION","ABILITY_RLF_ACTION_DURATION","ABILITY_RLF_MOVEMENT_SPEED_FACTOR_SLO1","ABILITY_RLF_ATTACK_SPEED_FACTOR_SLO2","ABILITY_RLF_DAMAGE_PER_SECOND_SPO1","ABILITY_RLF_MOVEMENT_SPEED_FACTOR_SPO2","ABILITY_RLF_ATTACK_SPEED_FACTOR_SPO3","ABILITY_RLF_ACTIVATION_DELAY_STA1","ABILITY_RLF_DETECTION_RADIUS_STA2","ABILITY_RLF_DETONATION_RADIUS","ABILITY_RLF_STUN_DURATION_STA4","ABILITY_RLF_ATTACK_SPEED_BONUS_PERCENT","ABILITY_RLF_DAMAGE_PER_SECOND_UHF2","ABILITY_RLF_LUMBER_PER_INTERVAL","ABILITY_RLF_ART_ATTACHMENT_HEIGHT","ABILITY_RLF_TELEPORT_AREA_WIDTH","ABILITY_RLF_TELEPORT_AREA_HEIGHT","ABILITY_RLF_LIFE_STOLEN_PER_ATTACK","ABILITY_RLF_DAMAGE_BONUS_IDAM","ABILITY_RLF_CHANCE_TO_HIT_UNITS_PERCENT","ABILITY_RLF_CHANCE_TO_HIT_HEROS_PERCENT","ABILITY_RLF_CHANCE_TO_HIT_SUMMONS_PERCENT","ABILITY_RLF_DELAY_FOR_TARGET_EFFECT","ABILITY_RLF_DAMAGE_DEALT_PERCENT_OF_NORMAL","ABILITY_RLF_DAMAGE_RECEIVED_MULTIPLIER","ABILITY_RLF_MANA_REGENERATION_BONUS_AS_FRACTION_OF_NORMAL","ABILITY_RLF_MOVEMENT_SPEED_INCREASE_ISPI","ABILITY_RLF_DAMAGE_PER_SECOND_IDPS","ABILITY_RLF_ATTACK_DAMAGE_INCREASE_CAC1","ABILITY_RLF_DAMAGE_PER_SECOND_COR1","ABILITY_RLF_ATTACK_SPEED_INCREASE_ISX1","ABILITY_RLF_DAMAGE_WRS1","ABILITY_RLF_TERRAIN_DEFORMATION_AMPLITUDE","ABILITY_RLF_DAMAGE_CTC1","ABILITY_RLF_EXTRA_DAMAGE_TO_TARGET","ABILITY_RLF_MOVEMENT_SPEED_REDUCTION_CTC3","ABILITY_RLF_ATTACK_SPEED_REDUCTION_CTC4","ABILITY_RLF_DAMAGE_CTB1","ABILITY_RLF_CASTING_DELAY_SECONDS","ABILITY_RLF_MANA_LOSS_PER_UNIT_DTN1","ABILITY_RLF_DAMAGE_TO_SUMMONED_UNITS_DTN2","ABILITY_RLF_TRANSITION_TIME_SECONDS","ABILITY_RLF_MANA_DRAINED_PER_SECOND_NMR1","ABILITY_RLF_CHANCE_TO_REDUCE_DAMAGE_PERCENT","ABILITY_RLF_MINIMUM_DAMAGE","ABILITY_RLF_IGNORED_DAMAGE","ABILITY_RLF_FULL_DAMAGE_DEALT","ABILITY_RLF_FULL_DAMAGE_INTERVAL","ABILITY_RLF_HALF_DAMAGE_DEALT","ABILITY_RLF_HALF_DAMAGE_INTERVAL","ABILITY_RLF_BUILDING_REDUCTION_HFS5","ABILITY_RLF_MAXIMUM_DAMAGE_HFS6","ABILITY_RLF_MANA_PER_HIT_POINT","ABILITY_RLF_DAMAGE_ABSORBED_PERCENT","ABILITY_RLF_WAVE_DISTANCE","ABILITY_RLF_WAVE_TIME_SECONDS","ABILITY_RLF_DAMAGE_DEALT_UIM3","ABILITY_RLF_AIR_TIME_SECONDS_UIM4","ABILITY_RLF_UNIT_RELEASE_INTERVAL_SECONDS","ABILITY_RLF_DAMAGE_RETURN_FACTOR","ABILITY_RLF_DAMAGE_RETURN_THRESHOLD","ABILITY_RLF_RETURNED_DAMAGE_FACTOR","ABILITY_RLF_RECEIVED_DAMAGE_FACTOR","ABILITY_RLF_DEFENSE_BONUS_UTS3","ABILITY_RLF_DAMAGE_BONUS_NBA1","ABILITY_RLF_SUMMONED_UNIT_DURATION_SECONDS_NBA3","ABILITY_RLF_MANA_PER_SUMMONED_HITPOINT","ABILITY_RLF_CHARGE_FOR_CURRENT_LIFE","ABILITY_RLF_HIT_POINTS_DRAINED","ABILITY_RLF_MANA_POINTS_DRAINED","ABILITY_RLF_DRAIN_INTERVAL_SECONDS","ABILITY_RLF_LIFE_TRANSFERRED_PER_SECOND","ABILITY_RLF_MANA_TRANSFERRED_PER_SECOND","ABILITY_RLF_BONUS_LIFE_FACTOR","ABILITY_RLF_BONUS_LIFE_DECAY","ABILITY_RLF_BONUS_MANA_FACTOR","ABILITY_RLF_BONUS_MANA_DECAY","ABILITY_RLF_CHANCE_TO_MISS_PERCENT","ABILITY_RLF_MOVEMENT_SPEED_MODIFIER","ABILITY_RLF_ATTACK_SPEED_MODIFIER","ABILITY_RLF_DAMAGE_PER_SECOND_TDG1","ABILITY_RLF_MEDIUM_DAMAGE_RADIUS_TDG2","ABILITY_RLF_MEDIUM_DAMAGE_PER_SECOND","ABILITY_RLF_SMALL_DAMAGE_RADIUS_TDG4","ABILITY_RLF_SMALL_DAMAGE_PER_SECOND","ABILITY_RLF_AIR_TIME_SECONDS_TSP1","ABILITY_RLF_MINIMUM_HIT_INTERVAL_SECONDS","ABILITY_RLF_DAMAGE_PER_SECOND_NBF5","ABILITY_RLF_MAXIMUM_RANGE","ABILITY_RLF_MINIMUM_RANGE","ABILITY_RLF_DAMAGE_PER_TARGET_EFK1","ABILITY_RLF_MAXIMUM_TOTAL_DAMAGE","ABILITY_RLF_MAXIMUM_SPEED_ADJUSTMENT","ABILITY_RLF_DECAYING_DAMAGE","ABILITY_RLF_MOVEMENT_SPEED_FACTOR_ESH2","ABILITY_RLF_ATTACK_SPEED_FACTOR_ESH3","ABILITY_RLF_DECAY_POWER","ABILITY_RLF_INITIAL_DAMAGE_ESH5","ABILITY_RLF_MAXIMUM_LIFE_ABSORBED","ABILITY_RLF_MAXIMUM_MANA_ABSORBED","ABILITY_RLF_MOVEMENT_SPEED_INCREASE_BSK1","ABILITY_RLF_ATTACK_SPEED_INCREASE_BSK2","ABILITY_RLF_DAMAGE_TAKEN_INCREASE","ABILITY_RLF_LIFE_PER_UNIT","ABILITY_RLF_MANA_PER_UNIT","ABILITY_RLF_LIFE_PER_BUFF","ABILITY_RLF_MANA_PER_BUFF","ABILITY_RLF_SUMMONED_UNIT_DAMAGE_DVM5","ABILITY_RLF_DAMAGE_BONUS_FAK1","ABILITY_RLF_MEDIUM_DAMAGE_FACTOR_FAK2","ABILITY_RLF_SMALL_DAMAGE_FACTOR_FAK3","ABILITY_RLF_FULL_DAMAGE_RADIUS_FAK4","ABILITY_RLF_HALF_DAMAGE_RADIUS_FAK5","ABILITY_RLF_EXTRA_DAMAGE_PER_SECOND","ABILITY_RLF_MOVEMENT_SPEED_REDUCTION_LIQ2","ABILITY_RLF_ATTACK_SPEED_REDUCTION_LIQ3","ABILITY_RLF_MAGIC_DAMAGE_FACTOR","ABILITY_RLF_UNIT_DAMAGE_PER_MANA_POINT","ABILITY_RLF_HERO_DAMAGE_PER_MANA_POINT","ABILITY_RLF_UNIT_MAXIMUM_DAMAGE","ABILITY_RLF_HERO_MAXIMUM_DAMAGE","ABILITY_RLF_DAMAGE_COOLDOWN","ABILITY_RLF_DISTRIBUTED_DAMAGE_FACTOR_SPL1","ABILITY_RLF_LIFE_REGENERATED","ABILITY_RLF_MANA_REGENERATED","ABILITY_RLF_MANA_LOSS_PER_UNIT_IDC1","ABILITY_RLF_SUMMONED_UNIT_DAMAGE_IDC2","ABILITY_RLF_ACTIVATION_DELAY_IMO2","ABILITY_RLF_LURE_INTERVAL_SECONDS","ABILITY_RLF_DAMAGE_BONUS_ISR1","ABILITY_RLF_DAMAGE_REDUCTION_ISR2","ABILITY_RLF_DAMAGE_BONUS_IPV1","ABILITY_RLF_LIFE_STEAL_AMOUNT","ABILITY_RLF_LIFE_RESTORED_FACTOR","ABILITY_RLF_MANA_RESTORED_FACTOR","ABILITY_RLF_ATTACH_DELAY","ABILITY_RLF_REMOVE_DELAY","ABILITY_RLF_HERO_REGENERATION_DELAY","ABILITY_RLF_UNIT_REGENERATION_DELAY","ABILITY_RLF_MAGIC_DAMAGE_REDUCTION_NSA4","ABILITY_RLF_HIT_POINTS_PER_SECOND_NSA5","ABILITY_RLF_DAMAGE_TO_SUMMONED_UNITS_IXS1","ABILITY_RLF_MAGIC_DAMAGE_REDUCTION_IXS2","ABILITY_RLF_SUMMONED_UNIT_DURATION","ABILITY_RLF_SHIELD_COOLDOWN_TIME","ABILITY_RLF_DAMAGE_PER_SECOND_NDO1","ABILITY_RLF_SUMMONED_UNIT_DURATION_SECONDS_NDO3","ABILITY_RLF_MEDIUM_DAMAGE_RADIUS_FLK1","ABILITY_RLF_SMALL_DAMAGE_RADIUS_FLK2","ABILITY_RLF_FULL_DAMAGE_AMOUNT_FLK3","ABILITY_RLF_MEDIUM_DAMAGE_AMOUNT","ABILITY_RLF_SMALL_DAMAGE_AMOUNT","ABILITY_RLF_MOVEMENT_SPEED_REDUCTION_PERCENT_HBN1","ABILITY_RLF_ATTACK_SPEED_REDUCTION_PERCENT_HBN2","ABILITY_RLF_MAX_MANA_DRAINED_UNITS","ABILITY_RLF_DAMAGE_RATIO_UNITS_PERCENT","ABILITY_RLF_MAX_MANA_DRAINED_HEROS","ABILITY_RLF_DAMAGE_RATIO_HEROS_PERCENT","ABILITY_RLF_SUMMONED_DAMAGE","ABILITY_RLF_DISTRIBUTED_DAMAGE_FACTOR_NCA1","ABILITY_RLF_INITIAL_DAMAGE_PXF1","ABILITY_RLF_DAMAGE_PER_SECOND_PXF2","ABILITY_RLF_DAMAGE_PER_SECOND_MLS1","ABILITY_RLF_BEAST_COLLISION_RADIUS","ABILITY_RLF_DAMAGE_AMOUNT_NST3","ABILITY_RLF_DAMAGE_RADIUS","ABILITY_RLF_DAMAGE_DELAY","ABILITY_RLF_FOLLOW_THROUGH_TIME","ABILITY_RLF_ART_DURATION","ABILITY_RLF_MOVEMENT_SPEED_REDUCTION_PERCENT_NAB1","ABILITY_RLF_ATTACK_SPEED_REDUCTION_PERCENT_NAB2","ABILITY_RLF_PRIMARY_DAMAGE","ABILITY_RLF_SECONDARY_DAMAGE","ABILITY_RLF_DAMAGE_INTERVAL_NAB6","ABILITY_RLF_GOLD_COST_FACTOR","ABILITY_RLF_LUMBER_COST_FACTOR","ABILITY_RLF_MOVE_SPEED_BONUS_NEG1","ABILITY_RLF_DAMAGE_BONUS_NEG2","ABILITY_RLF_DAMAGE_AMOUNT_NCS1","ABILITY_RLF_DAMAGE_INTERVAL_NCS2","ABILITY_RLF_MAX_DAMAGE_NCS4","ABILITY_RLF_BUILDING_DAMAGE_FACTOR_NCS5","ABILITY_RLF_EFFECT_DURATION","ABILITY_RLF_SPAWN_INTERVAL_NSY1","ABILITY_RLF_SPAWN_UNIT_DURATION","ABILITY_RLF_SPAWN_UNIT_OFFSET","ABILITY_RLF_LEASH_RANGE_NSY5","ABILITY_RLF_SPAWN_INTERVAL_NFY1","ABILITY_RLF_LEASH_RANGE_NFY2","ABILITY_RLF_CHANCE_TO_DEMOLISH","ABILITY_RLF_DAMAGE_MULTIPLIER_BUILDINGS","ABILITY_RLF_DAMAGE_MULTIPLIER_UNITS","ABILITY_RLF_DAMAGE_MULTIPLIER_HEROES","ABILITY_RLF_BONUS_DAMAGE_MULTIPLIER","ABILITY_RLF_DEATH_DAMAGE_FULL_AMOUNT","ABILITY_RLF_DEATH_DAMAGE_FULL_AREA","ABILITY_RLF_DEATH_DAMAGE_HALF_AMOUNT","ABILITY_RLF_DEATH_DAMAGE_HALF_AREA","ABILITY_RLF_DEATH_DAMAGE_DELAY","ABILITY_RLF_DAMAGE_AMOUNT_NSO1","ABILITY_RLF_DAMAGE_PERIOD","ABILITY_RLF_DAMAGE_PENALTY","ABILITY_RLF_MOVEMENT_SPEED_REDUCTION_PERCENT_NSO4","ABILITY_RLF_ATTACK_SPEED_REDUCTION_PERCENT_NSO5","ABILITY_RLF_SPLIT_DELAY","ABILITY_RLF_MAX_HITPOINT_FACTOR","ABILITY_RLF_LIFE_DURATION_SPLIT_BONUS","ABILITY_RLF_WAVE_INTERVAL","ABILITY_RLF_BUILDING_DAMAGE_FACTOR_NVC4","ABILITY_RLF_FULL_DAMAGE_AMOUNT_NVC5","ABILITY_RLF_HALF_DAMAGE_FACTOR","ABILITY_RLF_INTERVAL_BETWEEN_PULSES","ABILITY_RLF_ALLY_HEALING_PER_SECOND","ABILITY_RLF_ENEMY_DAMAGE_PER_SECOND","ABILITY_RLF_ENEMY_HEALING_REDUCTION_PERCENT","ABILITY_RLF_ALLY_HEALING_BASE","ABILITY_RLF_HEALING_PER_DEBUFF_REMOVED","ABILITY_RLF_ALLY_BUFF_DURATION","ABILITY_RLF_ALLY_DAMAGE_BONUS_PERCENT_BASE","ABILITY_RLF_ALLY_DAMAGE_BONUS_PERCENT_PER_DEBUFF_REMOVED","ABILITY_RLF_ENEMY_STUN_DURATION","ABILITY_RLF_DAMAGE_TO_SUMMONS","ABILITY_RLF_ALLY_PERCENT_MAGIC_RESIST_INCREASE","ABILITY_RLF_ALLY_PERCENT_HEALING_INCREASE","ABILITY_RLF_ALLY_PERCENT_COOLDOWN_DECREASE","ABILITY_RLF_ENEMY_PERCENT_MAGIC_RESIST_DECREASE","ABILITY_RLF_ENEMY_PERCENT_HEALING_DECREASE","ABILITY_RLF_ENEMY_PERCENT_COOLDOWN_INCREASE","ABILITY_RLF_ALLY_FLAT_MANA_REGEN","ABILITY_RLF_DASH_SPEED","ABILITY_RLF_DASH_DAMAGE","ABILITY_RLF_BONUS_CRITICAL_STRIKE","ABILITY_RLF_NORMAL_BONUS_CRITICAL_STRIKE_DURATION","ABILITY_RLF_HERO_BONUS_CRITICAL_STRIKE_DURATION","ABILITY_RLF_STUN_DURATION_ENS4","ABILITY_RLF_ATTACK_SPEED_REDUCTION_PERCENT_ENS5","ABILITY_RLF_BONUS_DAMAGE_TAKEN_PERCENT_ENS6","ABILITY_RLF_DAMAGE_SWP1","ABILITY_RLF_ATTACK_DISTANCE_SWP2","ABILITY_RLF_ATTACK_ANGLE_SWP3","ABILITY_RLF_DAMAGE_DELAY_SWP4","ABILITY_RLF_DAMAGE_HSL1","ABILITY_RLF_BONUS_DAMAGE_PERCENT_AGAINST_DEBUFFED","ABILITY_RLF_HEAL_PERCENT_ON_DAMAGE_DEALT","ABILITY_RLF_TARGET_INTERSECT_RADIUS","ABILITY_RLF_BURN_DAMAGE","ABILITY_RLF_BURN_DAMAGE_PULSE_FREQUENCY","ABILITY_RLF_BONUS_DAMAGE_TO_SUMMONS","ABILITY_RLF_HEAL_AMOUNT_TO_ALLY_UNITS","ABILITY_RLF_DEFENSE_HIC1","ABILITY_RLF_SPELL_DAMAGE_RESISTANCE","ABILITY_RLF_HEALING_HIC4","ABILITY_RLF_EXPLOSION_DAMAGE","ABILITY_RLF_HEALING_PER_TARGET_HIT","ABILITY_RLF_ARMOR_REDUCTION_SWP8","ABILITY_RLF_DAMAGE_PERCENT_OF_TARGET_MAX_HEALTH","ABILITY_RLF_COOLDOWN_REDUCTION_ON_HIT","ABILITY_RLF_DAMAGE_BONUS_HHR1","ABILITY_RLF_STUN_DURATION_NORMAL","ABILITY_RLF_STUN_DURATION_HERO","ABILITY_RLF_BONUS_DAMAGE_DEBUFF_DURATION_NORMAL","ABILITY_RLF_BONUS_DAMAGE_DEBUFF_DURATION_HERO","ABILITY_RLF_DEBUFF_BONUS_DAMAGE_RECEIVED_PERCENT","ABILITY_RLF_DEFENSE_INCREASE","ABILITY_RLF_DEFENSE_CAP","ABILITY_RLF_MAGIC_RESISTANCE_AT_CAP","ABILITY_RLF_BONUS_ATTACK_DAMAGE_PERCENT_AT_CAP","ABILITY_RLF_ARMOR_REDUCTION_DURATION_NORMAL","ABILITY_RLF_ARMOR_REDUCTION_DURATION_HERO","ABILITY_RLF_ALLY_INSTANT_HEAL","ABILITY_RLF_ALLY_HEAL_PER_SECOND","ABILITY_RLF_ALLY_MANA_RESTORE","ABILITY_RLF_ALLY_PASSIVE_COOLDOWN","ABILITY_RLF_ALLY_PASSIVE_DURATION","ABILITY_RLF_PASSIVE_RADIUS","ABILITY_RLF_MIND_CONTROL_DURATION_NORMAL","ABILITY_RLF_EXPLOSION_RADIUS_MCRD","ABILITY_RLF_EXPLOSION_RADIUS_SFRD","ABILITY_RLF_DAMAGE_REDUCTION_PERCENT_BLD1","ABILITY_RLF_MOVEMENT_SPEED_REDUCTION_PERCENT_BLD2","ABILITY_RLF_ATTACK_SPEED_INCREASE_PERCENT_BLD3","ABILITY_RLF_ON_DAMAGE_TAKEN_BONUS_DURATION","ABILITY_RLF_SWEEP_COOLDOWN_REDUCTION_ON_HIT","ABILITY_RLF_DAMAGE_REFLECTION_PERCENT","ABILITY_RLF_FLAT_DAMAGE_REFLECTION","ABILITY_RLF_ABILITY_SPEED_INCREASE_PERCENT","ABILITY_RLF_SHIELD_HEALTH","ABILITY_RLF_SHIELD_REFLECT_PERCENT","ABILITY_RLF_SHIELD_DURATION","ABILITY_RLF_TAUNTED_DEFENSE_REDUCTION","ABILITY_RLF_BONUS_ATTACK_SPEED_PERCENT_HGH1","ABILITY_RLF_BONUS_MOVE_SPEED_PERCENT_HGH2","ABILITY_RLF_BONUS_CRITICAL_HIT_PERCENT","ABILITY_RLF_BONUS_CRITICAL_DAMAGE_PERCENT","ABILITY_RLF_MANA_PER_SECOND_HGH6","ABILITY_RLF_BONUS_COOLDOWN_REDUCTION_PERCENT","ABILITY_RLF_BONUS_DAMAGE_UBR1","ABILITY_RLF_BONUS_DAMAGE_DURATION_UBR2","ABILITY_RLF_CHARGE_REGEN_TIME_UBR4","ABILITY_RLF_ALLY_MANA_PER_SECOND","ABILITY_RLF_ALLY_HEALING_PER_SECOND_ULA2","ABILITY_RLF_ALLY_SPELL_RESIST_PERCENT","ABILITY_RLF_ALLY_SPELL_AMP_PERCENT","ABILITY_RLF_ALLY_SPELL_CRIT_HIT_PERCENT","ABILITY_RLF_ALLY_MOVEMENT_SPEED_PERCENT","ABILITY_RLF_ENEMY_MANA_PER_SECOND","ABILITY_RLF_ENEMY_DAMAGE_PER_SECOND_ULA8","ABILITY_RLF_FLAT_MANA_GAIN","ABILITY_RLF_HEALING_RADIUS","ABILITY_RLF_FLAT_DAMAGE_UDB1","ABILITY_RLF_PERCENT_DAMAGE_UDB2","ABILITY_RLF_BONUS_ATTACK_SPEED_PER_ATTACK","ABILITY_RLF_CHARGE_REGEN_TIME_UWF2","ABILITY_RLF_DAMAGE_UWF3","ABILITY_RLF_COOLDOWN_REDUCTION_ON_AUTO_ATTACK","ABILITY_RLF_ATTACK_SPEED_REDUCTION_DURATION_NORMAL","ABILITY_RLF_ATTACK_SPEED_REDUCTION_DURATION_HERO","ABILITY_RLF_DAMAGE_BY_TARGET_MAX_HEALTH_DURATION_NORMAL","ABILITY_RLF_DAMAGE_BY_TARGET_MAX_HEALTH_DURATION_HERO","ABILITY_BLF_PERCENT_BONUS_HAB2","ABILITY_BLF_USE_TELEPORT_CLUSTERING_HMT3","ABILITY_BLF_NEVER_MISS_OCR5","ABILITY_BLF_EXCLUDE_ITEM_DAMAGE","ABILITY_BLF_BACKSTAB_DAMAGE","ABILITY_BLF_INHERIT_UPGRADES_UAN3","ABILITY_BLF_MANA_CONVERSION_AS_PERCENT","ABILITY_BLF_LIFE_CONVERSION_AS_PERCENT","ABILITY_BLF_LEAVE_TARGET_ALIVE","ABILITY_BLF_PERCENT_BONUS_UAU3","ABILITY_BLF_DAMAGE_IS_PERCENT_RECEIVED","ABILITY_BLF_MELEE_BONUS","ABILITY_BLF_RANGED_BONUS","ABILITY_BLF_FLAT_BONUS","ABILITY_BLF_NEVER_MISS_HBH5","ABILITY_BLF_PERCENT_BONUS_HAD2","ABILITY_BLF_CAN_DEACTIVATE","ABILITY_BLF_RAISED_UNITS_ARE_INVULNERABLE","ABILITY_BLF_PERCENTAGE_OAR2","ABILITY_BLF_SUMMON_BUSY_UNITS","ABILITY_BLF_CREATES_BLIGHT","ABILITY_BLF_EXPLODES_ON_DEATH","ABILITY_BLF_ALWAYS_AUTOCAST_FAE2","ABILITY_BLF_REGENERATE_ONLY_AT_NIGHT","ABILITY_BLF_SHOW_SELECT_UNIT_BUTTON","ABILITY_BLF_SHOW_UNIT_INDICATOR","ABILITY_BLF_CHARGE_OWNING_PLAYER","ABILITY_BLF_PERCENTAGE_ARM2","ABILITY_BLF_TARGET_IS_INVULNERABLE","ABILITY_BLF_TARGET_IS_MAGIC_IMMUNE","ABILITY_BLF_KILL_ON_CASTER_DEATH","ABILITY_BLF_NO_TARGET_REQUIRED_REJ4","ABILITY_BLF_ACCEPTS_GOLD","ABILITY_BLF_ACCEPTS_LUMBER","ABILITY_BLF_PREFER_HOSTILES_ROA5","ABILITY_BLF_PREFER_FRIENDLIES_ROA6","ABILITY_BLF_ROOTED_TURNING","ABILITY_BLF_ALWAYS_AUTOCAST_SLO3","ABILITY_BLF_HIDE_BUTTON","ABILITY_BLF_USE_TELEPORT_CLUSTERING_ITP2","ABILITY_BLF_IMMUNE_TO_MORPH_EFFECTS","ABILITY_BLF_DOES_NOT_BLOCK_BUILDINGS","ABILITY_BLF_AUTO_ACQUIRE_ATTACK_TARGETS","ABILITY_BLF_IMMUNE_TO_MORPH_EFFECTS_GHO2","ABILITY_BLF_DO_NOT_BLOCK_BUILDINGS","ABILITY_BLF_INCLUDE_RANGED_DAMAGE","ABILITY_BLF_INCLUDE_MELEE_DAMAGE","ABILITY_BLF_MOVE_TO_PARTNER","ABILITY_BLF_CAN_BE_DISPELLED","ABILITY_BLF_IGNORE_FRIENDLY_BUFFS","ABILITY_BLF_DROP_ITEMS_ON_DEATH","ABILITY_BLF_CAN_USE_ITEMS","ABILITY_BLF_CAN_GET_ITEMS","ABILITY_BLF_CAN_DROP_ITEMS","ABILITY_BLF_REPAIRS_ALLOWED","ABILITY_BLF_CASTER_ONLY_SPLASH","ABILITY_BLF_NO_TARGET_REQUIRED_IRL4","ABILITY_BLF_DISPEL_ON_ATTACK","ABILITY_BLF_AMOUNT_IS_RAW_VALUE","ABILITY_BLF_SHARED_SPELL_COOLDOWN","ABILITY_BLF_SLEEP_ONCE","ABILITY_BLF_ALLOW_ON_ANY_PLAYER_SLOT","ABILITY_BLF_DISABLE_OTHER_ABILITIES","ABILITY_BLF_ALLOW_BOUNTY","ABILITY_BLF_REMOVE_BUFFS_ON_ABILITY_START","ABILITY_BLF_SILENCES_WHEN_ENSNARED","ABILITY_BLF_REFRESH_COOLDOWN_ON_KILL_HSL3","ABILITY_BLF_ENABLE_CHAIN_EXPLOSION","ABILITY_BLF_DISPEL_MAGIC_BONUS_DAMAGE_TO_SUMMONS","ABILITY_BLF_REMOVES_NEGATIVE_DEBUFFS","ABILITY_BLF_REFRESH_COOLDOWN_ON_KILL_HHR7","ABILITY_BLF_MAKES_UNITS_UNDYING","ABILITY_SLF_ICON_NORMAL","ABILITY_SLF_CASTER","ABILITY_SLF_TARGET","ABILITY_SLF_SPECIAL","ABILITY_SLF_EFFECT","ABILITY_SLF_AREA_EFFECT","ABILITY_SLF_LIGHTNING_EFFECTS","ABILITY_SLF_MISSILE_ART","ABILITY_SLF_TOOLTIP_LEARN","ABILITY_SLF_TOOLTIP_LEARN_EXTENDED","ABILITY_SLF_TOOLTIP_NORMAL","ABILITY_SLF_TOOLTIP_TURN_OFF","ABILITY_SLF_TOOLTIP_NORMAL_EXTENDED","ABILITY_SLF_TOOLTIP_TURN_OFF_EXTENDED","ABILITY_SLF_NORMAL_FORM_UNIT_EME1","ABILITY_SLF_SPAWNED_UNITS","ABILITY_SLF_ABILITY_FOR_UNIT_CREATION","ABILITY_SLF_NORMAL_FORM_UNIT_MIL1","ABILITY_SLF_ALTERNATE_FORM_UNIT_MIL2","ABILITY_SLF_BASE_ORDER_ID_ANS5","ABILITY_SLF_MORPH_UNITS_GROUND","ABILITY_SLF_MORPH_UNITS_AIR","ABILITY_SLF_MORPH_UNITS_AMPHIBIOUS","ABILITY_SLF_MORPH_UNITS_WATER","ABILITY_SLF_UNIT_TYPE_ONE","ABILITY_SLF_UNIT_TYPE_TWO","ABILITY_SLF_UNIT_TYPE_SOD2","ABILITY_SLF_SUMMON_1_UNIT_TYPE","ABILITY_SLF_SUMMON_2_UNIT_TYPE","ABILITY_SLF_RACE_TO_CONVERT","ABILITY_SLF_PARTNER_UNIT_TYPE","ABILITY_SLF_PARTNER_UNIT_TYPE_ONE","ABILITY_SLF_PARTNER_UNIT_TYPE_TWO","ABILITY_SLF_REQUIRED_UNIT_TYPE","ABILITY_SLF_CONVERTED_UNIT_TYPE","ABILITY_SLF_SPELL_LIST","ABILITY_SLF_BASE_ORDER_ID_SPB5","ABILITY_SLF_BASE_ORDER_ID_NCL6","ABILITY_SLF_ABILITY_UPGRADE_1","ABILITY_SLF_ABILITY_UPGRADE_2","ABILITY_SLF_ABILITY_UPGRADE_3","ABILITY_SLF_ABILITY_UPGRADE_4","ABILITY_SLF_SPAWN_UNIT_ID_NSY2","ITEM_IF_LEVEL","ITEM_IF_NUMBER_OF_CHARGES","ITEM_IF_COOLDOWN_GROUP","ITEM_IF_MAX_HIT_POINTS","ITEM_IF_HIT_POINTS","ITEM_IF_PRIORITY","ITEM_IF_ARMOR_TYPE","ITEM_IF_TINTING_COLOR_RED","ITEM_IF_TINTING_COLOR_GREEN","ITEM_IF_TINTING_COLOR_BLUE","ITEM_IF_TINTING_COLOR_ALPHA","ITEM_RF_SCALING_VALUE","ITEM_BF_DROPPED_WHEN_CARRIER_DIES","ITEM_BF_CAN_BE_DROPPED","ITEM_BF_PERISHABLE","ITEM_BF_INCLUDE_AS_RANDOM_CHOICE","ITEM_BF_USE_AUTOMATICALLY_WHEN_ACQUIRED","ITEM_BF_CAN_BE_SOLD_TO_MERCHANTS","ITEM_BF_ACTIVELY_USED","ITEM_SF_MODEL_USED","UNIT_IF_DEFENSE_TYPE","UNIT_IF_ARMOR_TYPE","UNIT_IF_LOOPING_FADE_IN_RATE","UNIT_IF_LOOPING_FADE_OUT_RATE","UNIT_IF_AGILITY","UNIT_IF_INTELLIGENCE","UNIT_IF_STRENGTH","UNIT_IF_AGILITY_PERMANENT","UNIT_IF_INTELLIGENCE_PERMANENT","UNIT_IF_STRENGTH_PERMANENT","UNIT_IF_AGILITY_WITH_BONUS","UNIT_IF_INTELLIGENCE_WITH_BONUS","UNIT_IF_STRENGTH_WITH_BONUS","UNIT_IF_GOLD_BOUNTY_AWARDED_NUMBER_OF_DICE","UNIT_IF_GOLD_BOUNTY_AWARDED_BASE","UNIT_IF_GOLD_BOUNTY_AWARDED_SIDES_PER_DIE","UNIT_IF_LUMBER_BOUNTY_AWARDED_NUMBER_OF_DICE","UNIT_IF_LUMBER_BOUNTY_AWARDED_BASE","UNIT_IF_LUMBER_BOUNTY_AWARDED_SIDES_PER_DIE","UNIT_IF_LEVEL","UNIT_IF_FORMATION_RANK","UNIT_IF_ORIENTATION_INTERPOLATION","UNIT_IF_ELEVATION_SAMPLE_POINTS","UNIT_IF_TINTING_COLOR_RED","UNIT_IF_TINTING_COLOR_GREEN","UNIT_IF_TINTING_COLOR_BLUE","UNIT_IF_TINTING_COLOR_ALPHA","UNIT_IF_MOVE_TYPE","UNIT_IF_TARGETED_AS","UNIT_IF_UNIT_CLASSIFICATION","UNIT_IF_HIT_POINTS_REGENERATION_TYPE","UNIT_IF_PLACEMENT_PREVENTED_BY","UNIT_IF_PRIMARY_ATTRIBUTE","UNIT_RF_STRENGTH_PER_LEVEL","UNIT_RF_AGILITY_PER_LEVEL","UNIT_RF_INTELLIGENCE_PER_LEVEL","UNIT_RF_HIT_POINTS_REGENERATION_RATE","UNIT_RF_MANA_REGENERATION","UNIT_RF_DEATH_TIME","UNIT_RF_FLY_HEIGHT","UNIT_RF_FLY_MAX_HEIGHT","UNIT_RF_TURN_RATE","UNIT_RF_ELEVATION_SAMPLE_RADIUS","UNIT_RF_FOG_OF_WAR_SAMPLE_RADIUS","UNIT_RF_MAXIMUM_PITCH_ANGLE_DEGREES","UNIT_RF_MAXIMUM_ROLL_ANGLE_DEGREES","UNIT_RF_SCALING_VALUE","UNIT_RF_ANIMATION_RUN_SPEED","UNIT_RF_SELECTION_SCALE","UNIT_RF_SELECTION_CIRCLE_HEIGHT","UNIT_RF_SHADOW_IMAGE_HEIGHT","UNIT_RF_SHADOW_IMAGE_WIDTH","UNIT_RF_SHADOW_IMAGE_CENTER_X","UNIT_RF_SHADOW_IMAGE_CENTER_Y","UNIT_RF_ANIMATION_WALK_SPEED","UNIT_RF_DEFENSE","UNIT_RF_SIGHT_RADIUS","UNIT_RF_PRIORITY","UNIT_RF_SPEED","UNIT_RF_OCCLUDER_HEIGHT","UNIT_RF_HP","UNIT_RF_MANA","UNIT_RF_ACQUISITION_RANGE","UNIT_RF_CAST_BACK_SWING","UNIT_RF_CAST_POINT","UNIT_RF_MINIMUM_ATTACK_RANGE","UNIT_BF_RAISABLE","UNIT_BF_DECAYABLE","UNIT_BF_IS_A_BUILDING","UNIT_BF_USE_EXTENDED_LINE_OF_SIGHT","UNIT_BF_NEUTRAL_BUILDING_SHOWS_MINIMAP_ICON","UNIT_BF_HERO_HIDE_HERO_INTERFACE_ICON","UNIT_BF_HERO_HIDE_HERO_MINIMAP_DISPLAY","UNIT_BF_HERO_HIDE_HERO_DEATH_MESSAGE","UNIT_BF_HIDE_MINIMAP_DISPLAY","UNIT_BF_SCALE_PROJECTILES","UNIT_BF_SELECTION_CIRCLE_ON_WATER","UNIT_BF_HAS_WATER_SHADOW","UNIT_BF_SHOW_AIR_TO_GROUND","UNIT_BF_FORCE_DISPLAY_HP","UNIT_SF_NAME","UNIT_SF_PROPER_NAMES","UNIT_SF_GROUND_TEXTURE","UNIT_SF_SHADOW_IMAGE_UNIT","UNIT_WEAPON_IF_ATTACK_DAMAGE_NUMBER_OF_DICE","UNIT_WEAPON_IF_ATTACK_DAMAGE_BASE","UNIT_WEAPON_IF_ATTACK_DAMAGE_SIDES_PER_DIE","UNIT_WEAPON_IF_ATTACK_MAXIMUM_NUMBER_OF_TARGETS","UNIT_WEAPON_IF_ATTACK_ATTACK_TYPE","UNIT_WEAPON_IF_ATTACK_WEAPON_SOUND","UNIT_WEAPON_IF_ATTACK_AREA_OF_EFFECT_TARGETS","UNIT_WEAPON_IF_ATTACK_TARGETS_ALLOWED","UNIT_WEAPON_RF_ATTACK_BACKSWING_POINT","UNIT_WEAPON_RF_ATTACK_DAMAGE_POINT","UNIT_WEAPON_RF_ATTACK_BASE_COOLDOWN","UNIT_WEAPON_RF_ATTACK_DAMAGE_LOSS_FACTOR","UNIT_WEAPON_RF_ATTACK_DAMAGE_FACTOR_MEDIUM","UNIT_WEAPON_RF_ATTACK_DAMAGE_FACTOR_SMALL","UNIT_WEAPON_RF_ATTACK_DAMAGE_SPILL_DISTANCE","UNIT_WEAPON_RF_ATTACK_DAMAGE_SPILL_RADIUS","UNIT_WEAPON_RF_ATTACK_PROJECTILE_SPEED","UNIT_WEAPON_RF_ATTACK_PROJECTILE_ARC","UNIT_WEAPON_RF_ATTACK_AREA_OF_EFFECT_FULL_DAMAGE","UNIT_WEAPON_RF_ATTACK_AREA_OF_EFFECT_MEDIUM_DAMAGE","UNIT_WEAPON_RF_ATTACK_AREA_OF_EFFECT_SMALL_DAMAGE","UNIT_WEAPON_RF_ATTACK_RANGE","UNIT_WEAPON_BF_ATTACK_SHOW_UI","UNIT_WEAPON_BF_ATTACKS_ENABLED","UNIT_WEAPON_BF_ATTACK_PROJECTILE_HOMING_ENABLED","UNIT_WEAPON_SF_ATTACK_PROJECTILE_ART","MOVE_TYPE_UNKNOWN","MOVE_TYPE_FOOT","MOVE_TYPE_FLY","MOVE_TYPE_HORSE","MOVE_TYPE_HOVER","MOVE_TYPE_FLOAT","MOVE_TYPE_AMPHIBIOUS","MOVE_TYPE_UNBUILDABLE","TARGET_FLAG_NONE","TARGET_FLAG_GROUND","TARGET_FLAG_AIR","TARGET_FLAG_STRUCTURE","TARGET_FLAG_WARD","TARGET_FLAG_ITEM","TARGET_FLAG_TREE","TARGET_FLAG_WALL","TARGET_FLAG_DEBRIS","TARGET_FLAG_DECORATION","TARGET_FLAG_BRIDGE","DEFENSE_TYPE_LIGHT","DEFENSE_TYPE_MEDIUM","DEFENSE_TYPE_LARGE","DEFENSE_TYPE_FORT","DEFENSE_TYPE_NORMAL","DEFENSE_TYPE_HERO","DEFENSE_TYPE_DIVINE","DEFENSE_TYPE_NONE","HERO_ATTRIBUTE_STR","HERO_ATTRIBUTE_INT","HERO_ATTRIBUTE_AGI","ARMOR_TYPE_WHOKNOWS","ARMOR_TYPE_FLESH","ARMOR_TYPE_METAL","ARMOR_TYPE_WOOD","ARMOR_TYPE_ETHREAL","ARMOR_TYPE_STONE","REGENERATION_TYPE_NONE","REGENERATION_TYPE_ALWAYS","REGENERATION_TYPE_BLIGHT","REGENERATION_TYPE_DAY","REGENERATION_TYPE_NIGHT","UNIT_CATEGORY_GIANT","UNIT_CATEGORY_UNDEAD","UNIT_CATEGORY_SUMMONED","UNIT_CATEGORY_MECHANICAL","UNIT_CATEGORY_PEON","UNIT_CATEGORY_SAPPER","UNIT_CATEGORY_TOWNHALL","UNIT_CATEGORY_ANCIENT","UNIT_CATEGORY_NEUTRAL","UNIT_CATEGORY_WARD","UNIT_CATEGORY_STANDON","UNIT_CATEGORY_TAUREN","PATHING_FLAG_UNWALKABLE","PATHING_FLAG_UNFLYABLE","PATHING_FLAG_UNBUILDABLE","PATHING_FLAG_UNPEONHARVEST","PATHING_FLAG_BLIGHTED","PATHING_FLAG_UNFLOATABLE","PATHING_FLAG_UNAMPHIBIOUS","PATHING_FLAG_UNITEMPLACABLE"],sg=["bj_PI","bj_E","bj_CELLWIDTH","bj_CLIFFHEIGHT","bj_UNIT_FACING","bj_RADTODEG","bj_DEGTORAD","bj_TEXT_DELAY_QUEST","bj_TEXT_DELAY_QUESTUPDATE","bj_TEXT_DELAY_QUESTDONE","bj_TEXT_DELAY_QUESTFAILED","bj_TEXT_DELAY_QUESTREQUIREMENT","bj_TEXT_DELAY_MISSIONFAILED","bj_TEXT_DELAY_ALWAYSHINT","bj_TEXT_DELAY_HINT","bj_TEXT_DELAY_SECRET","bj_TEXT_DELAY_UNITACQUIRED","bj_TEXT_DELAY_UNITAVAILABLE","bj_TEXT_DELAY_ITEMACQUIRED","bj_TEXT_DELAY_WARNING","bj_QUEUE_DELAY_QUEST","bj_QUEUE_DELAY_HINT","bj_QUEUE_DELAY_SECRET","bj_HANDICAP_EASY","bj_HANDICAP_NORMAL","bj_HANDICAPDAMAGE_EASY","bj_HANDICAPDAMAGE_NORMAL","bj_HANDICAPREVIVE_NOTHARD","bj_GAME_STARTED_THRESHOLD","bj_WAIT_FOR_COND_MIN_INTERVAL","bj_POLLED_WAIT_INTERVAL","bj_POLLED_WAIT_SKIP_THRESHOLD","bj_MAX_INVENTORY","bj_MAX_EXTENDED_INVENTORY","bj_MAX_EQUIPMENT_INVENTORY","bj_MAX_PLAYERS","bj_PLAYER_NEUTRAL_VICTIM","bj_PLAYER_NEUTRAL_EXTRA","bj_MAX_PLAYER_SLOTS","bj_MAX_SKELETONS","bj_MAX_STOCK_ITEM_SLOTS","bj_MAX_STOCK_UNIT_SLOTS","bj_MAX_ITEM_LEVEL","bj_MAX_CHECKPOINTS","bj_TOD_DAWN","bj_TOD_DUSK","bj_MELEE_STARTING_TOD","bj_MELEE_STARTING_GOLD_V0","bj_MELEE_STARTING_GOLD_V1","bj_MELEE_STARTING_LUMBER_V0","bj_MELEE_STARTING_LUMBER_V1","bj_MELEE_STARTING_HERO_TOKENS","bj_MELEE_HERO_LIMIT","bj_MELEE_HERO_TYPE_LIMIT","bj_MELEE_MINE_SEARCH_RADIUS","bj_MELEE_CLEAR_UNITS_RADIUS","bj_MELEE_CRIPPLE_TIMEOUT","bj_MELEE_CRIPPLE_MSG_DURATION","bj_MELEE_MAX_TWINKED_HEROES_V0","bj_MELEE_MAX_TWINKED_HEROES_V1","bj_CREEP_ITEM_DELAY","bj_STOCK_RESTOCK_INITIAL_DELAY","bj_STOCK_RESTOCK_INTERVAL","bj_STOCK_MAX_ITERATIONS","bj_MAX_DEST_IN_REGION_EVENTS","bj_CAMERA_MIN_FARZ","bj_CAMERA_DEFAULT_DISTANCE","bj_CAMERA_DEFAULT_FARZ","bj_CAMERA_DEFAULT_AOA","bj_CAMERA_DEFAULT_FOV","bj_CAMERA_DEFAULT_ROLL","bj_CAMERA_DEFAULT_ROTATION","bj_RESCUE_PING_TIME","bj_NOTHING_SOUND_DURATION","bj_TRANSMISSION_PING_TIME","bj_TRANSMISSION_IND_RED","bj_TRANSMISSION_IND_BLUE","bj_TRANSMISSION_IND_GREEN","bj_TRANSMISSION_IND_ALPHA","bj_TRANSMISSION_PORT_HANGTIME","bj_CINEMODE_INTERFACEFADE","bj_CINEMODE_GAMESPEED","bj_CINEMODE_VOLUME_UNITMOVEMENT","bj_CINEMODE_VOLUME_UNITSOUNDS","bj_CINEMODE_VOLUME_COMBAT","bj_CINEMODE_VOLUME_SPELLS","bj_CINEMODE_VOLUME_UI","bj_CINEMODE_VOLUME_MUSIC","bj_CINEMODE_VOLUME_AMBIENTSOUNDS","bj_CINEMODE_VOLUME_FIRE","bj_SPEECH_VOLUME_UNITMOVEMENT","bj_SPEECH_VOLUME_UNITSOUNDS","bj_SPEECH_VOLUME_COMBAT","bj_SPEECH_VOLUME_SPELLS","bj_SPEECH_VOLUME_UI","bj_SPEECH_VOLUME_MUSIC","bj_SPEECH_VOLUME_AMBIENTSOUNDS","bj_SPEECH_VOLUME_FIRE","bj_SMARTPAN_TRESHOLD_PAN","bj_SMARTPAN_TRESHOLD_SNAP","bj_MAX_QUEUED_TRIGGERS","bj_QUEUED_TRIGGER_TIMEOUT","bj_CAMPAIGN_INDEX_T","bj_CAMPAIGN_INDEX_H","bj_CAMPAIGN_INDEX_U","bj_CAMPAIGN_INDEX_O","bj_CAMPAIGN_INDEX_N","bj_CAMPAIGN_INDEX_XN","bj_CAMPAIGN_INDEX_XH","bj_CAMPAIGN_INDEX_XU","bj_CAMPAIGN_INDEX_XO","bj_CAMPAIGN_INDEX_RH","bj_CAMPAIGN_INDEX_RU","bj_CAMPAIGN_OFFSET_T","bj_CAMPAIGN_OFFSET_H","bj_CAMPAIGN_OFFSET_U","bj_CAMPAIGN_OFFSET_O","bj_CAMPAIGN_OFFSET_N","bj_CAMPAIGN_OFFSET_XN","bj_CAMPAIGN_OFFSET_XH","bj_CAMPAIGN_OFFSET_XU","bj_CAMPAIGN_OFFSET_XO","bj_CAMPAIGN_OFFSET_RH","bj_CAMPAIGN_OFFSET_RU","bj_MISSION_INDEX_T00","bj_MISSION_INDEX_T01","bj_MISSION_INDEX_T02","bj_MISSION_INDEX_T03","bj_MISSION_INDEX_T04","bj_MISSION_INDEX_H00","bj_MISSION_INDEX_H01","bj_MISSION_INDEX_H02","bj_MISSION_INDEX_H03","bj_MISSION_INDEX_H04","bj_MISSION_INDEX_H05","bj_MISSION_INDEX_H06","bj_MISSION_INDEX_H07","bj_MISSION_INDEX_H08","bj_MISSION_INDEX_H09","bj_MISSION_INDEX_H10","bj_MISSION_INDEX_H11","bj_MISSION_INDEX_U00","bj_MISSION_INDEX_U01","bj_MISSION_INDEX_U02","bj_MISSION_INDEX_U03","bj_MISSION_INDEX_U05","bj_MISSION_INDEX_U07","bj_MISSION_INDEX_U08","bj_MISSION_INDEX_U09","bj_MISSION_INDEX_U10","bj_MISSION_INDEX_U11","bj_MISSION_INDEX_O00","bj_MISSION_INDEX_O01","bj_MISSION_INDEX_O02","bj_MISSION_INDEX_O03","bj_MISSION_INDEX_O04","bj_MISSION_INDEX_O05","bj_MISSION_INDEX_O06","bj_MISSION_INDEX_O07","bj_MISSION_INDEX_O08","bj_MISSION_INDEX_O09","bj_MISSION_INDEX_O10","bj_MISSION_INDEX_N00","bj_MISSION_INDEX_N01","bj_MISSION_INDEX_N02","bj_MISSION_INDEX_N03","bj_MISSION_INDEX_N04","bj_MISSION_INDEX_N05","bj_MISSION_INDEX_N06","bj_MISSION_INDEX_N07","bj_MISSION_INDEX_N08","bj_MISSION_INDEX_N09","bj_MISSION_INDEX_XN00","bj_MISSION_INDEX_XN01","bj_MISSION_INDEX_XN02","bj_MISSION_INDEX_XN03","bj_MISSION_INDEX_XN04","bj_MISSION_INDEX_XN05","bj_MISSION_INDEX_XN06","bj_MISSION_INDEX_XN07","bj_MISSION_INDEX_XN08","bj_MISSION_INDEX_XN09","bj_MISSION_INDEX_XN10","bj_MISSION_INDEX_XH00","bj_MISSION_INDEX_XH01","bj_MISSION_INDEX_XH02","bj_MISSION_INDEX_XH03","bj_MISSION_INDEX_XH04","bj_MISSION_INDEX_XH05","bj_MISSION_INDEX_XH06","bj_MISSION_INDEX_XH07","bj_MISSION_INDEX_XH08","bj_MISSION_INDEX_XH09","bj_MISSION_INDEX_XU00","bj_MISSION_INDEX_XU01","bj_MISSION_INDEX_XU02","bj_MISSION_INDEX_XU03","bj_MISSION_INDEX_XU04","bj_MISSION_INDEX_XU05","bj_MISSION_INDEX_XU06","bj_MISSION_INDEX_XU07","bj_MISSION_INDEX_XU08","bj_MISSION_INDEX_XU09","bj_MISSION_INDEX_XU10","bj_MISSION_INDEX_XU11","bj_MISSION_INDEX_XU12","bj_MISSION_INDEX_XU13","bj_MISSION_INDEX_XO00","bj_MISSION_INDEX_XO01","bj_MISSION_INDEX_XO02","bj_MISSION_INDEX_XO03","bj_MISSION_INDEX_RH00","bj_MISSION_INDEX_RH01","bj_MISSION_INDEX_RH02","bj_MISSION_INDEX_RH03","bj_MISSION_INDEX_RH04","bj_MISSION_INDEX_RU00","bj_MISSION_INDEX_RU01","bj_MISSION_INDEX_RU02","bj_MISSION_INDEX_RU03","bj_CINEMATICINDEX_TOP","bj_CINEMATICINDEX_HOP","bj_CINEMATICINDEX_HED","bj_CINEMATICINDEX_OOP","bj_CINEMATICINDEX_OED","bj_CINEMATICINDEX_UOP","bj_CINEMATICINDEX_UED","bj_CINEMATICINDEX_NOP","bj_CINEMATICINDEX_NED","bj_CINEMATICINDEX_XOP","bj_CINEMATICINDEX_XED","bj_CINEMATICINDEX_HFO","bj_CINEMATICINDEX_UFE","bj_ALLIANCE_UNALLIED","bj_ALLIANCE_UNALLIED_VISION","bj_ALLIANCE_ALLIED","bj_ALLIANCE_ALLIED_VISION","bj_ALLIANCE_ALLIED_UNITS","bj_ALLIANCE_ALLIED_ADVUNITS","bj_ALLIANCE_NEUTRAL","bj_ALLIANCE_NEUTRAL_VISION","bj_KEYEVENTTYPE_DEPRESS","bj_KEYEVENTTYPE_RELEASE","bj_KEYEVENTKEY_LEFT","bj_KEYEVENTKEY_RIGHT","bj_KEYEVENTKEY_DOWN","bj_KEYEVENTKEY_UP","bj_KEYEVENTKEY_A","bj_MOUSEEVENTTYPE_DOWN","bj_MOUSEEVENTTYPE_UP","bj_MOUSEEVENTTYPE_MOVE","bj_TIMETYPE_ADD","bj_TIMETYPE_SET","bj_TIMETYPE_SUB","bj_CAMERABOUNDS_ADJUST_ADD","bj_CAMERABOUNDS_ADJUST_SUB","bj_QUESTTYPE_REQ_DISCOVERED","bj_QUESTTYPE_REQ_UNDISCOVERED","bj_QUESTTYPE_OPT_DISCOVERED","bj_QUESTTYPE_OPT_UNDISCOVERED","bj_QUESTMESSAGE_DISCOVERED","bj_QUESTMESSAGE_UPDATED","bj_QUESTMESSAGE_COMPLETED","bj_QUESTMESSAGE_FAILED","bj_QUESTMESSAGE_REQUIREMENT","bj_QUESTMESSAGE_MISSIONFAILED","bj_QUESTMESSAGE_ALWAYSHINT","bj_QUESTMESSAGE_HINT","bj_QUESTMESSAGE_SECRET","bj_QUESTMESSAGE_UNITACQUIRED","bj_QUESTMESSAGE_UNITAVAILABLE","bj_QUESTMESSAGE_ITEMACQUIRED","bj_QUESTMESSAGE_WARNING","bj_SORTTYPE_SORTBYVALUE","bj_SORTTYPE_SORTBYPLAYER","bj_SORTTYPE_SORTBYLABEL","bj_CINEFADETYPE_FADEIN","bj_CINEFADETYPE_FADEOUT","bj_CINEFADETYPE_FADEOUTIN","bj_REMOVEBUFFS_POSITIVE","bj_REMOVEBUFFS_NEGATIVE","bj_REMOVEBUFFS_ALL","bj_REMOVEBUFFS_NONTLIFE","bj_BUFF_POLARITY_POSITIVE","bj_BUFF_POLARITY_NEGATIVE","bj_BUFF_POLARITY_EITHER","bj_BUFF_RESIST_MAGIC","bj_BUFF_RESIST_PHYSICAL","bj_BUFF_RESIST_EITHER","bj_BUFF_RESIST_BOTH","bj_HEROSTAT_STR","bj_HEROSTAT_AGI","bj_HEROSTAT_INT","bj_MODIFYMETHOD_ADD","bj_MODIFYMETHOD_SUB","bj_MODIFYMETHOD_SET","bj_UNIT_STATE_METHOD_ABSOLUTE","bj_UNIT_STATE_METHOD_RELATIVE","bj_UNIT_STATE_METHOD_DEFAULTS","bj_UNIT_STATE_METHOD_MAXIMUM","bj_GATEOPERATION_CLOSE","bj_GATEOPERATION_OPEN","bj_GATEOPERATION_DESTROY","bj_GAMECACHE_BOOLEAN","bj_GAMECACHE_INTEGER","bj_GAMECACHE_REAL","bj_GAMECACHE_UNIT","bj_GAMECACHE_STRING","bj_HASHTABLE_BOOLEAN","bj_HASHTABLE_INTEGER","bj_HASHTABLE_REAL","bj_HASHTABLE_STRING","bj_HASHTABLE_HANDLE","bj_ITEM_STATUS_HIDDEN","bj_ITEM_STATUS_OWNED","bj_ITEM_STATUS_INVULNERABLE","bj_ITEM_STATUS_POWERUP","bj_ITEM_STATUS_SELLABLE","bj_ITEM_STATUS_PAWNABLE","bj_ITEMCODE_STATUS_POWERUP","bj_ITEMCODE_STATUS_SELLABLE","bj_ITEMCODE_STATUS_PAWNABLE","bj_MINIMAPPINGSTYLE_SIMPLE","bj_MINIMAPPINGSTYLE_FLASHY","bj_MINIMAPPINGSTYLE_ATTACK","bj_CAMPPINGSTYLE_PRIMARY","bj_CAMPPINGSTYLE_PRIMARY_GREEN","bj_CAMPPINGSTYLE_PRIMARY_RED","bj_CAMPPINGSTYLE_BONUS","bj_CAMPPINGSTYLE_TURNIN","bj_CAMPPINGSTYLE_BOSS","bj_CAMPPINGSTYLE_CONTROL_ALLY","bj_CAMPPINGSTYLE_CONTROL_NEUTRAL","bj_CAMPPINGSTYLE_CONTROL_ENEMY","bj_CORPSE_MAX_DEATH_TIME","bj_CORPSETYPE_FLESH","bj_CORPSETYPE_BONE","bj_ELEVATOR_BLOCKER_CODE","bj_ELEVATOR_CODE01","bj_ELEVATOR_CODE02","bj_ELEVATOR_WALL_TYPE_ALL","bj_ELEVATOR_WALL_TYPE_EAST","bj_ELEVATOR_WALL_TYPE_NORTH","bj_ELEVATOR_WALL_TYPE_SOUTH","bj_ELEVATOR_WALL_TYPE_WEST","bj_FORCE_ALL_PLAYERS","bj_FORCE_PLAYER","bj_MELEE_MAX_TWINKED_HEROES","bj_mapInitialPlayableArea","bj_mapInitialCameraBounds","bj_forLoopAIndex","bj_forLoopBIndex","bj_forLoopAIndexEnd","bj_forLoopBIndexEnd","bj_slotControlReady","bj_slotControlUsed","bj_slotControl","bj_gameStartedTimer","bj_gameStarted","bj_volumeGroupsTimer","bj_isSinglePlayer","bj_dncSoundsDay","bj_dncSoundsNight","bj_dayAmbientSound","bj_nightAmbientSound","bj_dncSoundsDawn","bj_dncSoundsDusk","bj_dawnSound","bj_duskSound","bj_useDawnDuskSounds","bj_dncIsDaytime","bj_rescueSound","bj_questDiscoveredSound","bj_questUpdatedSound","bj_questCompletedSound","bj_questFailedSound","bj_questHintSound","bj_questSecretSound","bj_questItemAcquiredSound","bj_questWarningSound","bj_victoryDialogSound","bj_defeatDialogSound","bj_stockItemPurchased","bj_stockUpdateTimer","bj_stockAllowedPermanent","bj_stockAllowedCharged","bj_stockAllowedArtifact","bj_stockPickedItemLevel","bj_stockPickedItemType","bj_meleeVisibilityTrained","bj_meleeVisibilityIsDay","bj_meleeGrantHeroItems","bj_meleeNearestMineToLoc","bj_meleeNearestMine","bj_meleeNearestMineDist","bj_meleeGameOver","bj_meleeDefeated","bj_meleeVictoried","bj_ghoul","bj_crippledTimer","bj_crippledTimerWindows","bj_playerIsCrippled","bj_playerIsExposed","bj_finishSoonAllExposed","bj_finishSoonTimerDialog","bj_meleeTwinkedHeroes","bj_rescueUnitBehavior","bj_rescueChangeColorUnit","bj_rescueChangeColorBldg","bj_cineSceneEndingTimer","bj_cineSceneLastSound","bj_cineSceneBeingSkipped","bj_cineModePriorSpeed","bj_cineModePriorFogSetting","bj_cineModePriorMaskSetting","bj_cineModeAlreadyIn","bj_cineModePriorDawnDusk","bj_cineModeSavedSeed","bj_cineFadeFinishTimer","bj_cineFadeContinueTimer","bj_cineFadeContinueRed","bj_cineFadeContinueGreen","bj_cineFadeContinueBlue","bj_cineFadeContinueTrans","bj_cineFadeContinueDuration","bj_cineFadeContinueTex","bj_queuedExecTotal","bj_queuedExecTriggers","bj_queuedExecUseConds","bj_queuedExecTimeoutTimer","bj_queuedExecTimeout","bj_destInRegionDiesCount","bj_destInRegionDiesTrig","bj_groupCountUnits","bj_forceCountPlayers","bj_groupEnumTypeId","bj_groupEnumOwningPlayer","bj_groupAddGroupDest","bj_groupRemoveGroupDest","bj_groupRandomConsidered","bj_groupRandomCurrentPick","bj_groupLastCreatedDest","bj_randomSubGroupGroup","bj_randomSubGroupWant","bj_randomSubGroupTotal","bj_randomSubGroupChance","bj_destRandomConsidered","bj_destRandomCurrentPick","bj_elevatorWallBlocker","bj_elevatorNeighbor","bj_itemRandomConsidered","bj_itemRandomCurrentPick","bj_forceRandomConsidered","bj_forceRandomCurrentPick","bj_makeUnitRescuableUnit","bj_makeUnitRescuableFlag","bj_pauseAllUnitsFlag","bj_enumDestructableCenter","bj_enumDestructableRadius","bj_setPlayerTargetColor","bj_isUnitGroupDeadResult","bj_isUnitGroupEmptyResult","bj_isUnitGroupInRectResult","bj_isUnitGroupInRectRect","bj_changeLevelShowScores","bj_changeLevelMapName","bj_suspendDecayFleshGroup","bj_suspendDecayBoneGroup","bj_delayedSuspendDecayTimer","bj_delayedSuspendDecayTrig","bj_livingPlayerUnitsTypeId","bj_lastDyingWidget","bj_HeroGlowAllUnitsFlag","bj_enableAurasAllUnits","bj_affectsUIAurasAllUnits","bj_randDistCount","bj_randDistID","bj_randDistChance","bj_lastCreatedUnit","bj_lastCreatedItem","bj_lastRemovedItem","bj_lastHauntedGoldMine","bj_lastCreatedDestructable","bj_lastCreatedGroup","bj_lastCreatedFogModifier","bj_lastCreatedEffect","bj_lastCreatedWeatherEffect","bj_lastCreatedTerrainDeformation","bj_lastCreatedQuest","bj_lastCreatedQuestItem","bj_lastCreatedDefeatCondition","bj_lastStartedTimer","bj_lastCreatedTimerDialog","bj_lastCreatedLeaderboard","bj_lastCreatedMultiboard","bj_lastPlayedSound","bj_lastPlayedMusic","bj_lastTransmissionDuration","bj_lastCreatedGameCache","bj_lastCreatedHashtable","bj_lastLoadedUnit","bj_lastCreatedButton","bj_lastReplacedUnit","bj_lastCreatedTextTag","bj_lastCreatedLightning","bj_lastCreatedImage","bj_lastCreatedUbersplat","bj_lastCreatedMinimapIcon","bj_lastCreatedCommandButtonEffect","bj_lastEquippedItem","bj_lastUnequippedItem","filterIssueHauntOrderAtLocBJ","filterEnumDestructablesInCircleBJ","filterGetUnitsInRectOfPlayer","filterGetUnitsOfTypeIdAll","filterGetUnitsOfPlayerAndTypeId","filterMeleeTrainedUnitIsHeroBJ","filterLivingPlayerUnitsOfTypeId","bj_wantDestroyGroup","bj_destroyOrRemoveEffectAsyncEffect","bj_destroyOrRemoveEffectAsyncTime","bj_lastInstObjFuncSuccessful"];let al=!1;const qc=new Set(cu.map(e=>e.toLowerCase())),ug=new Set(du.map(e=>e.toLowerCase())),cg=new Set([...lg,...sg].map(e=>e.toLowerCase())),dg=/^\s*(?:end(?:function|method|struct|module|interface|library|scope|globals|loop)|endif)\s*$/iu,qE=(e,t,n)=>{const r=t.getLineContent(n);if(!dg.test(r))return;const a=t.getLineFirstNonWhitespaceColumn(n);if(a<=1)return;const i=r.slice(0,a-1),{insertSpaces:o,tabSize:l}=t.getOptions(),s=o?" ".repeat(l):"	",u=i.endsWith(s)?i.slice(0,-s.length):i.replace(/[ \t]{1,4}$/u,"");return{range:new e.Range(n,1,n,a),text:u}},_g=e=>le(e).filter(t=>t.kind==="word"&&(qc.has(t.text.toLowerCase())||ug.has(t.text.toLowerCase()))).map(t=>({start:t.start,end:t.end,kind:qc.has(t.text.toLowerCase())?"common":"blizzard"})),Eg=new Set(["and","array","call","constant","debug","defaults","else","elseif","endif","endfunction","endglobals","endinterface","endloop","endlibrary","endmethod","endmodule","endscope","endstruct","extends","function","globals","if","implement","implements","initializer","interface","library","local","loop","method","module","native","not","nothing","operator","optional","or","private","public","readonly","return","returns","scope","set","static","struct","takes","textmacro","then","thistype","this","type","until","uses","while","runtextmacro","endtextmacro","exitwhen","requires","keyword","null","true","false"]),ss=(e=!1)=>({inBlockComment:e,clone(){return ss(e)},equals(t){return t.inBlockComment===e}}),fg=()=>{const e=new Set([...og,"boolean","integer","real","string","code","nothing","handle"].map(r=>r.toLowerCase())),t=new Set(cu.map(r=>r.toLowerCase())),n=new Set(du.map(r=>r.toLowerCase()));return{getInitialState:()=>ss(),tokenize(r,a){var d,_;let i=a.inBlockComment??!1;const o=[];let l="";const s=(E,g)=>o.push({startIndex:E,scopes:g});let u=0;for(;u<r.length;){if(i){const A=r.indexOf("*/",u);if(A<0){s(u,"comment"),u=r.length;break}s(u,"comment"),u=A+2,i=!1;continue}if(r.startsWith("//",u)){s(u,r.startsWith("//!",u)?"annotation":"comment");break}if(r.startsWith("/*",u)){i=!0;continue}const E=r[u];if(E==='"'||E==="'"){const A=u++;for(;u<r.length&&r[u]!==E;)u+=r[u]==="\\"?2:1;u<r.length&&u++,s(A,"string");continue}const g=(d=r.slice(u).match(/^[A-Za-z_$][\w$]*/))==null?void 0:d[0];if(g){const A=g.toLowerCase(),R=r.slice(u+g.length),D=["function","method","native","call"].includes(l)||/^\s*\(/u.test(R),m=e.has(A)?"keyword":t.has(A)?"support.function":n.has(A)?"entity.name.function":Eg.has(A)||cg.has(A)?"keyword":D?"entity.name.function":"identifier";s(u,m),l=A,u+=g.length;continue}if(/\d/.test(E)){const A=((_=r.slice(u).match(/^\d+(?:\.\d+)?/))==null?void 0:_[0])??E;s(u,"number"),u+=A.length;continue}/\s/u.test(E)||(l=""),u++}return(!o.length||o[0].startIndex>0)&&o.unshift({startIndex:0,scopes:"source"}),{tokens:o,endState:ss(i)}}}},Tg=e=>{if(e.editor.defineTheme("vjass-dark",{base:"vs-dark",inherit:!0,rules:[{token:"keyword",foreground:"569CD6"},{token:"keyword.jass",foreground:"569CD6"},{token:"type",foreground:"569CD6",fontStyle:"bold"},{token:"type.jass",foreground:"569CD6",fontStyle:"bold"},{token:"blizzardFunction",foreground:"D16969"},{token:"blizzardFunction.jass",foreground:"D16969"},{token:"commonNative",foreground:"C586C0"},{token:"commonNative.jass",foreground:"C586C0"},{token:"entity.name.function",foreground:"D16969"},{token:"support.function",foreground:"C586C0"},{token:"warcraftGlobal",foreground:"569CD6"}],colors:{}}),e.editor.setTheme("vjass-dark"),al){al=!0;return}e.languages.getLanguages().some(({id:t})=>t==="jass")||e.languages.register({id:"jass",extensions:[".j",".jass",".vjass"]}),e.languages.setTokensProvider("jass",fg()),e.languages.setLanguageConfiguration("jass",{comments:{lineComment:"//",blockComment:["/*","*/"]},brackets:[["{","}"],["(",")"],["[","]"]],autoClosingPairs:[{open:"(",close:")"},{open:"[",close:"]"},{open:'"',close:'"'}],surroundingPairs:[{open:"(",close:")"},{open:"[",close:"]"},{open:"{",close:"}"},{open:'"',close:'"'}],indentationRules:{increaseIndentPattern:/^\s*(?:.*\{\s*|(?:library|scope|struct|module|interface|globals|function|method|loop)\b.*|if\b.*\bthen\s*|else\b.*|elseif\b.*\bthen\s*)$/i,decreaseIndentPattern:/^\s*(?:\}|end(?:function|method|struct|module|interface|library|scope|globals|loop)|endif|else|elseif\b).*$/i},onEnterRules:[{beforeText:/^.*\{\s*$/,action:{indentAction:e.languages.IndentAction.Indent}},{beforeText:/^\s*(?:function|method)\b.*$/i,action:{indentAction:e.languages.IndentAction.Indent}},{beforeText:/^\s*(?:loop|globals|library|scope|struct|module|interface)\b.*$/i,action:{indentAction:e.languages.IndentAction.Indent}},{beforeText:/^\s*if\b.*\bthen\s*$/i,action:{indentAction:e.languages.IndentAction.Indent}},{beforeText:/^\s*(?:else|elseif\b.*\bthen)\s*$/i,action:{indentAction:e.languages.IndentAction.Indent}},{beforeText:/^\s*(?:endfunction|endmethod|endstruct|endmodule|endinterface|endlibrary|endscope|endglobals|endloop|endif|else|elseif\b).*$/i,action:{indentAction:e.languages.IndentAction.Outdent}}]}),e.languages.registerOnTypeFormattingEditProvider("jass",{autoFormatTriggerCharacters:["n","d","t","e","y","s","p","f"],provideOnTypeFormattingEdits(t,n){const r=qE(e,t,n.lineNumber);return r?[r]:[]}}),al=!0};let il=!1;const Ig=new Set(["_G","_VERSION","assert","collectgarbage","dofile","error","getmetatable","ipairs","load","loadfile","next","pairs","pcall","print","rawequal","rawget","rawlen","rawset","require","select","setmetatable","tonumber","tostring","type","warn","xpcall","FourCC","coroutine","debug","io","math","os","package","string","table","utf8"].map(e=>e.toLowerCase())),Zc=new Set(cu.map(e=>e.toLowerCase())),ed=new Set(du.map(e=>e.toLowerCase())),mg=e=>le(e,"lua").filter(t=>t.kind==="word"&&(Ig.has(t.text.toLowerCase())||Zc.has(t.text.toLowerCase())||ed.has(t.text.toLowerCase()))).map(t=>({start:t.start,end:t.end,kind:Zc.has(t.text.toLowerCase())?"common":ed.has(t.text.toLowerCase())?"blizzard":"lua"})),pg=e=>{if(il||e.languages.getLanguages().some(({id:t})=>t==="lua")){il=!0;return}e.languages.register({id:"lua",extensions:[".lua"]}),e.languages.setMonarchTokensProvider("lua",{keywords:["and","break","do","else","elseif","end","false","for","function","goto","if","in","local","nil","not","or","repeat","return","then","true","until","while"],tokenizer:{root:[[/--\[\[/,{token:"comment",next:"@comment"}],[/--.*$/,"comment"],[/[a-zA-Z_][\w]*/,{cases:{"@keywords":"keyword","@default":"identifier"}}],[/\d+(?:\.\d+)?/,"number"],[/[{}()[\]]/,"@brackets"],[/[=<>~]=|\.\.|[+\-*%#^<>=/]/,"operator"],[/[;,.:]/,"delimiter"],[/'([^'\\]|\\.)*'/,"string"],[/"([^"\\]|\\.)*"/,"string"]],comment:[[/\]\]/,{token:"comment",next:"@pop"}],[/./,"comment"]]}}),e.languages.setLanguageConfiguration("lua",{comments:{lineComment:"--",blockComment:["--[[","]]"]},brackets:[["{","}"],["[","]"],["(",")"]],autoClosingPairs:[{open:"(",close:")"},{open:"[",close:"]"},{open:"{",close:"}"},{open:'"',close:'"'},{open:"'",close:"'"}]}),il=!0},gg=new Set(["library","scope","struct","module","interface","globals","endglobals","native","type","takes","endfunction","endmethod","set","call","endloop","endif"]),Qi=e=>{const t=le(e);if(t.some(({kind:n,text:r})=>n==="comment"&&/^(?:\/\/!|--!)\s*(?:zinc|novjass|textmacro|runtextmacro)\b/u.test(r)))return"jass";try{if(ME.parse(e,{luaVersion:"5.3"}).body.length)return"lua"}catch{}return t.some(({kind:n,text:r})=>n==="word"&&gg.has(r))?"jass":"unknown"},Ca=(e,t,n,r={})=>{var m,T;const a=e.tabs.find(p=>p.id===e.activeTabId),i=n?new Set:void 0,o=i&&(a!=null&&a.sourceTabId||a!=null&&a.source.trim())?void 0:a,l=[...e.tabs];let s=(o==null?void 0:o.id)??e.activeTabId;if(t!==void 0){const p={...o??e.createTab(t),source:t,name:!i&&(o!=null&&o.customName)?o.name:ns(t)??(o==null?void 0:o.name)??"Untitled",customName:!i&&(o==null?void 0:o.customName),language:"jass",conversionErrors:void 0};s=p.id,i==null||i.add(p.id);const y=l.findIndex(v=>v.id===p.id);y<0?l.push(p):l[y]=p;const N=[];for(const v of n??[]){const O=l.find(U=>!U.sourceTabId&&U.source===v),C=O??e.createTab(v);O||N.push(C),l.some(U=>U.sourceTabId===C.id&&U.name===C.name)||i==null||i.add(C.id)}l.splice(l.indexOf(p)+1,0,...N),e.setTabs(l,s)}const d=l.filter(p=>!p.sourceTabId&&p.source.trim()).map(p=>({tab:p,kind:Qi(p.source)})),_=d.find(({tab:p})=>p.id===s);if(t===void 0&&(a!=null&&a.sourceTabId||(_==null?void 0:_.kind)==="lua")){e.setStatus({kind:"info",message:"This tab already contains Lua."});return}const E=d.filter(({tab:p})=>!i||i.has(p.id)),g=E.filter(({kind:p})=>p!=="lua").map(({tab:p})=>p),A=d.filter(({tab:p,kind:y})=>y==="jass"&&i&&!i.has(p.id)).map(({tab:p})=>p.source);if(!g.length){e.setStatus({kind:"error",message:"Paste or enter vJASS code first."});return}const{missingRequired:R,skippedOptional:D}=ZI(g.map(p=>p.source),A);if(R.length){e.setMissingDependencies(R),e.setStatus({kind:"error",message:`Missing required libraries: ${R.join(", ")}.`});return}try{const p=E.filter(({kind:b})=>b==="jass").map(({tab:b})=>b),y=Om(p.map(b=>b.source),e,A),N=new Map(p.map((b,B)=>[b.id,y[B]]));for(const{tab:b,kind:B}of E)B==="unknown"&&N.set(b.id,{code:b.source,processor:"unsupported",fatalDiagnostics:["No recognizable vJASS or Zinc syntax."]});const v=g.filter(b=>{var B,w;return(w=(B=N.get(b.id))==null?void 0:B.fatalDiagnostics)==null?void 0:w.length});if(v.length){e.setTabs(l.map(B=>{var w;return{...B,conversionErrors:(w=N.get(B.id))==null?void 0:w.fatalDiagnostics}}),s);const b=(m=N.get(s))==null?void 0:m.fatalDiagnostics;e.setStatus({kind:"error",message:b!=null&&b.length?b.join(`
`):"Conversion stopped. See diagnostics in "+v.map(B=>B.name).join(", ")+".",lines:rs(b??[])});return}const O=g.map(b=>b.name),C=O.length>1?`${O.slice(0,-1).join(", ")} and ${O.at(-1)}`:O[0],U=O.length===1&&/^Untitled \d+$/.test(C)?"Converted to Lua.":`Converted ${C} to Lua.`,x=new Map(p.map(b=>{const B=e.findAutoOutputId(b.id),w=r.pasteSession?void 0:l.find(I=>I.id===B)??l.find(I=>I.sourceTabId===b.id&&I.name===b.name),k=N.get(b.id);if(!k)throw new Error(`No conversion result was produced for ${b.name}.`);const M=r.automatic?e.getAutoOutputId(b.id,w==null?void 0:w.id):(w==null?void 0:w.id)??`${b.id}-lua-${encodeURIComponent(b.name)}`;return[b.id,{id:M,name:b.name,source:k.code,sourceTabId:b.id,sourceSnapshot:b.source,autoManaged:r.automatic||(w==null?void 0:w.autoManaged),language:"lua"}]})),ne=new Map([...x.values()].map(b=>[b.id,b])),z=new Set(l.map(b=>b.id)),G=l.flatMap(b=>{const B=ne.get(b.id);if(B)return[B];const w=x.get(b.id);if(!w)return[b];const k={...b,conversionErrors:void 0};return z.has(w.id)?[k]:[k,w]});if(e.setTabs(G,((T=x.get(s))==null?void 0:T.id)??s),e.setNeedsConversion(!1),e.setStatus(D.length?{kind:"info",message:`${U} Optional libraries not included: ${D.join(", ")}.`}:{kind:"success",message:U}),r.copy){const b=x.get(s);b&&typeof navigator<"u"&&navigator.clipboard&&navigator.clipboard.writeText(b.source).catch(()=>{e.setStatus({kind:"error",message:"Clipboard access was denied."})})}}catch(p){const y=p instanceof Error?p.message:"Conversion failed.";e.setStatus({kind:"error",message:y,lines:rs([y])})}},Ag=(e,t)=>{const n=e.trim(),r=t&&!/^(?:call|set|local)\s+/iu.test(n)&&n.match(/^(?:(?:readonly|static|private|public|constant)\s+)*(?:[\w]+\s+)([\w]+)(?:\s*=.*)?(?:\s*\/\/.*)?$/iu),a=t&&n.match(/^---@field\s+([\w]+)\s+/iu);if(r)return`field ${r[1].toLowerCase()}`;if(a)return`field ${a[1].toLowerCase()}`;let i=e.trim().replace(/^\/\*/u,"").replace(/^--\[(=*)\[/u,"").replace(/\*\/$/u,"").replace(/\](=*)\]$/u,"").replace(/^(?:\/\/|--)/u,"--").replace(/^--\s*/u,"");if(!i)return"";if(/^(?:static\s+)?if\b.*\bthen$/iu.test(i))return i.replace(/^static\s+/iu,"").replace(/\s+/gu," ");const o=i.match(/^(?:public\s+|private\s+)?(struct|module)\s+(\w+)/iu),l=i.match(/^(?:local\s+)?(\w+)\s*=\s*Struct\(/u);if(o)return o[1].toLowerCase()==="module"?`module-implementation ${o[2].toLowerCase()}`:`${o[1].toLowerCase()} ${o[2].toLowerCase()}`;if(l)return`struct ${l[1].toLowerCase()}`;const s=i.match(/^(?:implement|module)\s+(\w+)/iu),u=i.match(/^vJass\.implement\(\s*['"](\w+)['"]/iu);if(s)return`module-implementation ${s[1].toLowerCase()}`;if(u)return`module-implementation ${u[1].toLowerCase()}`;const d=i.match(/^interface\s+([\w]+)/iu),_=i.match(/^(?:local\s+)?([\w]+)\s*=\s*vJass\.interface\(/u);if(d)return`interface ${d[1].toLowerCase()}`;if(_)return`interface ${_[1].toLowerCase()}`;const E=i.match(/^(?:private\s+|public\s+|static\s+)*method\s+(\w+)/iu),g=i.match(/^(?:private\s+|public\s+|static\s+)*function\s+(\w+)/iu),A=i.match(/^(?:local\s+)?function\s+([\w.]+):([\w]+)/iu),R=i.match(/^(?:private\s+|public\s+|static\s+)*method\s+operator\s+(\S+)\s+takes\b/iu),D=i.match(/^[\w.]+:_operator(set|get)\('([^']+)'/iu);if(R)return`method ${(t==null?void 0:t.toLowerCase())??""}.${R[1].toLowerCase()}`;if(D)return`method ${(t==null?void 0:t.toLowerCase())??""}.${D[2].toLowerCase()}${D[1].toLowerCase()==="set"?"=":""}`;if(E)return`method ${(t==null?void 0:t.toLowerCase())??""}.${E[1].toLowerCase()}`;if(A)return`method ${A[1].toLowerCase()}.${A[2].toLowerCase()}`;const m=i.match(/^(?:local\s+)?function\s+([\w.]+)\.([\w]+)\s*\(/iu);if(m&&(!t||m[1].toLowerCase()===t.toLowerCase()))return`method ${m[1].toLowerCase()}.${m[2].toLowerCase()}`;const T=i.match(/^(?:local\s+)?function\s+([\w.]+)/iu),p=g??T;if(p)return`function ${p[1].toLowerCase()}`;const y=!/^(?:call|set)\s+/iu.test(i)&&i.match(/^(?:local\s+)?(?:(?:private|public|static|constant|readonly)\s+)*(?:[\w]+\s+)+(?:array\s+)?([\w]+)(?:\s*=.*)?$/iu),N=i.match(/^local\s+([\w]+)(?:\s*=.*)?(?:\s+---@type\b.*)?$/iu);return y?`local ${y[1].toLowerCase()}`:N?`local ${N[1].toLowerCase()}`:/^(?:endfunction|endmethod|endstruct|endif|endloop|end)$/u.test(i)?"end":(i=i.replace(/^(?:call|set)\s+/u,"").replace(/^static\s+(?=if\b)/iu,"").replace(/\bthis\b/giu,"self").replace(/\bnull\b/giu,"nil").replace(/!=/gu,"~=").replace(/\bself\.([\w$]+)(?=\s*\()/gu,"self:$1").replace(/\s+/gu," "),i)},td=(e,t,n,r,a)=>{const i=n-t,o=a-r;for(let l=t;l<=n;l++){const s=i?(l-t)/i:0;e[l]=Math.round(r+s*o)}},nd=(e,t)=>{const n=e.split(/\r?\n/u),r=new Set;for(const a of le(e,t)){if(a.kind!=="comment"||!(t==="jass"?a.text.startsWith("/*"):/^--\[(=*)\[/u.test(a.text)))continue;const i=e.slice(0,a.start).split(/\r?\n/u).length-1,o=e.slice(0,a.end).split(/\r?\n/u).length-1,l=e.lastIndexOf(`
`,a.start-1)+1,s=e.indexOf(`
`,a.end),u=s<0?e.length:s,d=!!e.slice(l,a.start).trim(),_=!!e.slice(a.end,u).trim();for(let E=i;E<=Math.min(o,n.length-1);E+=1)E===i&&d||E===o&&_||r.add(E)}return r},hg=(e,t)=>{var B,w,k,M,I;const n=e.split(/\r?\n/u),r=t.split(/\r?\n/u),a=new Array(n.length).fill(0);for(let f=1;f<n.length;f+=1){const S=e.indexOf(`
`,a[f-1]);a[f]=S<0?e.length:S+1}const i=nd(e,"jass"),o=nd(t,"lua"),l=new Set;for(const f of le(e,"jass")){if(f.kind!=="comment")continue;const S=e.slice(0,f.start).split(/\r?\n/u).length-1,F=e.slice(0,f.end).split(/\r?\n/u).length-1;for(let Y=S;Y<=F;Y+=1){const j=a[Y],$=e.indexOf(`
`,j),q=$<0?e.length:$;Y===S&&e.slice(j,f.start).trim()||Y===F&&e.slice(f.end,q).trim()||l.add(Y)}}const s=(f,S)=>{let F,Y,j=0,$=!1;return f.map((q,K)=>{const H=q.trim(),J=S?/^--\s+(?:\/\/!|--!)\s*novjass\b/iu.test(H):/^\/\/!\s*novjass\b/iu.test(H),Q=S?/^--\s+(?:\/\/!|--!)\s*endnovjass\b/iu.test(H):/^\/\/!\s*endnovjass\b/iu.test(H);if(J)return $=!0,"";if(Q)return $=!1,"";if($||(S?o:i).has(K))return"";const te=H.match(/^(?:public\s+|private\s+)?struct\s+(\w+)/iu),ae=H.match(/^(?:local\s+)?(\w+)\s*=\s*Struct\(/u),de=!S&&H.match(/^(?:private\s+|public\s+|static\s+)*method\s+operator\s+(\S+)\s+takes\b/iu),Te=S&&H.match(/^[\w.]+:_operator(set|get)\('([^']+)'/iu),ue=!S&&H.match(/^(?:private\s+|public\s+|static\s+)*(?:method|function)\s+(\w+)/iu),Ue=S&&H.match(/^(?:local\s+)?function\s+([\w.]+?)(?:[.:]([\w]+))?\s*\(/iu);de?Y=de[1].toLowerCase():ue&&(Y=ue[1].toLowerCase()),Te?(Y=`${Te[2].toLowerCase()}${Te[1].toLowerCase()==="set"?"=":""}`,j=0):Ue&&(Y=(Ue[2]??Ue[1]??"").toLowerCase(),j=0);let ye=Ag(q,F);return Y&&ye&&(ye=`${(F==null?void 0:F.toLowerCase())??""}.${Y}:${ye}`),te&&(F=te[1],Y=void 0),ae&&(F=ae[1],Y=void 0),S&&/^end\s*--\s*struct\b/iu.test(H)&&(F=void 0),!S&&/^endstruct\b/iu.test(H)&&(F=void 0),!S&&/^(?:endfunction|endmethod)\b/iu.test(H)&&(Y=void 0),S&&Y&&(/^(?:if|for|while|repeat)\b/iu.test(H)&&(j+=1),/^end\b/iu.test(H)&&(j>0?j-=1:Y=void 0),/^end\)\s*$/u.test(H)&&(Y=void 0)),ye})},u=s(n,!1),d=s(r,!0),_=new Array(n.length+1).fill(1),E=new Array(r.length+1).fill(1),g=n.length*r.length,A=[];if(g<=1e6){const f=r.length+1,S=new Uint32Array((n.length+1)*f);for(let j=n.length-1;j>=0;j--)for(let $=r.length-1;$>=0;$--){const q=j*f+$;S[q]=u[j]&&u[j]===d[$]?S[(j+1)*f+$+1]+1:Math.max(S[(j+1)*f+$],S[q+1])}let F=0,Y=0;for(;F<n.length&&Y<r.length;){const j=F*f+Y;u[F]&&u[F]===d[Y]?A.push([F++,Y++]):S[(F+1)*f+Y]>=S[j+1]?F++:Y++}}else{const f=H=>{const J=new Map,Q=new Set;return H.forEach((te,ae)=>{te&&(J.has(te)?Q.add(te):J.set(te,ae))}),Q.forEach(te=>J.delete(te)),J},S=f(u),F=f(d),Y=[...S.entries()].flatMap(([H,J])=>{const Q=F.get(H);return Q===void 0?[]:[[J,Q]]}).sort(([H],[J])=>H-J),j=[],$=[],q=new Array(Y.length).fill(-1);Y.forEach(([,H],J)=>{let Q=0,te=j.length;for(;Q<te;){const ae=Q+te>>>1;j[ae]<H?Q=ae+1:te=ae}j[Q]=H,q[J]=Q>0?$[Q-1]:-1,$[Q]=J});let K=$[j.length-1]??-1;for(;K>=0;)A.push(Y[K]),K=q[K];A.reverse()}const R=[[0,0],...A,[n.length-1,r.length-1]];for(let f=0;f<R.length-1;f++){const[S,F]=R[f],[Y,j]=R[f+1];td(_,S,Y,F,j)}for(const[f,S]of A)_[f]=S,E[S]=f;const D=(f,S)=>{var $;const F=[];let Y=-1,j=[];for(let q=0;q<f.length;q+=1){const K=f[q];if(Y<0&&(S?/--\[(=*)\[/u.test(K):/\/\*/u.test(K))){Y=q,j=[];const H=S?($=K.match(/--\[(=*)\[/u))==null?void 0:$[0]:void 0,J=S?H?K.indexOf(H)+H.length:K.length:K.indexOf("/*")+2,Q=S?K.indexOf("]]"):K.indexOf("*/"),te=K.slice(J,Q>=0?Q:void 0);te.trim()&&j.push(te.trim()),Q>=0&&(F.push({start:Y,end:q,key:j.join(`
`)}),Y=-1);continue}if(Y>=0){const H=S?K.indexOf("]]"):K.indexOf("*/"),J=K.slice(0,H>=0?H:void 0).trim();J&&j.push(J),H>=0&&(F.push({start:Y,end:q,key:j.join(`
`)}),Y=-1)}}return F},m=D(n,!1),T=D(r,!0),p=new Set,y=[];for(const f of m){const S=T.findIndex((j,$)=>!p.has($)&&j.key===f.key);if(S<0)continue;p.add(S);const F=T[S];y.push([f,F]);const Y=Math.min(f.end-f.start+1,F.end-F.start+1);for(let j=0;j<Y;j+=1)_[f.start+j]=F.start+j,E[F.start+j]=f.start+j}const N=[[0,0],...A.map(([f,S])=>[S,f]),[r.length-1,n.length-1]];for(let f=0;f<N.length-1;f++){const[S,F]=N[f],[Y,j]=N[f+1];td(E,S,Y,F,j)}for(const[f,S]of y){const F=Math.min(f.end-f.start+1,S.end-S.start+1);for(let Y=0;Y<F;Y+=1)_[f.start+Y]=S.start+Y,E[S.start+Y]=f.start+Y;for(let Y=1;f.start-Y>=0&&S.start-Y>=0&&!(n[f.start-Y].trim()||r[S.start-Y].trim());Y+=1)_[f.start-Y]=S.start-Y,E[S.start-Y]=f.start-Y;for(let Y=0;f.end+Y+1<n.length&&S.end+Y+1<r.length&&!(n[f.end+Y+1].trim()||r[S.end+Y+1].trim());Y+=1)_[f.end+Y+1]=S.end+Y+1,E[S.end+Y+1]=f.end+Y+1}for(let f=1;f<_.length;f+=1)_[f]=Math.max(_[f],_[f-1]);for(let f=1;f<E.length;f+=1)E[f]=Math.max(E[f],E[f-1]);const v=_.slice(0,n.length).map(f=>f+1),O=E.slice(0,r.length).map(f=>f+1),C=[],U=[];for(let f=0;f<n.length;f+=1){const S=n[f].trim().match(/^\/\/!\s*(zinc|endzinc)\b/iu);if(S){C.push({id:`directive-${S[1].toLowerCase()}-${f+1}`,kind:"directive",name:`//! ${S[1].toLowerCase()}`,sourceStartLine:f+1,sourceEndLine:f+1,outputStartLine:1,outputEndLine:1,sourceMarker:!0,outputMarker:!1});continue}if(l.has(f))continue;const F=n[f].trim().match(/^(?:(?:private|public)\s+)?library\s+(\w+)/iu);if(F){const K=F[1],H=r.findIndex(J=>new RegExp(`^OnInit\\('${K}',\\s*function\\(\\)`,"iu").test(J.trim()));if(H>=0){U.push({id:`library-${K}-${f+1}`,kind:"library",sourceLine:f+1,outputLine:H+1});let J=H;for(;J+1<r.length&&/^(?:Require(?:\.optional)?\s+|LIBRARY_[\w]+\s*=|local\s+SCOPE_(?:PREFIX|PRIVATE)\b)/iu.test(r[J+1].trim());)J+=1;J>H&&C.push({id:`library-${K}-${f+1}`,kind:"library",name:K.toLowerCase(),sourceStartLine:f+1,sourceEndLine:f+1,outputStartLine:H+1,outputEndLine:J+1,sourceMarker:!0,outputMarker:!0})}}/^globals\s*$/iu.test(n[f].trim())&&C.push({id:`globals-${f+1}`,kind:"globals",name:"globals",sourceStartLine:f+1,sourceEndLine:f+1,outputStartLine:1,outputEndLine:1,sourceMarker:!0,outputMarker:!1});const Y=n[f].trim().match(/^interface\s+(\w+)\b/iu);if(Y){const K=Y[1],H=r.findIndex(Q=>new RegExp(`^(?:local\\s+)?${K}\\s*=\\s*vJass\\.interface\\(`,"iu").test(Q.trim()));let J=f+1;for(;J<n.length&&!/^endinterface\b/iu.test(n[J].trim());)J+=1;if(H>=0){U.push({id:`interface-${K}-${f+1}`,kind:"interface",sourceLine:f+1,outputLine:H+1});const Q=r.findIndex((ae,de)=>de>H&&ae.includes("]]"));let te=H+1;for(let ae=f+1;ae<J;ae+=1){const de=n[ae].trim().match(/^(?:(?:private|public|static)\s+)*method\s+(?:operator\s+)?([\w]+)/iu);if(!de)continue;const Te=de[1].toLowerCase(),ue=r.findIndex((Ue,ye)=>ye>=te&&ye<=(Q<0?r.length-1:Q)&&new RegExp(`\\bmethod\\s+(?:operator\\s+)?${Te}\\b`,"iu").test(Ue));ue<0||(U.push({id:`interface-method-${K}-${Te}-${ae+1}`,kind:"method",sourceLine:ae+1,outputLine:ue+1}),te=ue+1)}}}const j=n[f].trim().match(/^public\s+(?:(?:constant|readonly|static)\s+)*(?!(?:function|method|struct|module)\b)(?:[\w]+\s+)+(?:array\s+)?([\w$]+)\b/iu);if(j){const K=j[1],H=K.replace(/[.*+?^${}()|[\]\\]/gu,"\\$&"),J=new RegExp(`^local\\s+${H}\\b`,"iu"),Q=new RegExp(`^(?:_G\\[.*['"]${H}['"].*\\]\\s*=\\s*${H}\\b|GlobalRemap\\(.*['"]${H}['"])`,"iu"),te=(v[f]??f+1)-1,de=r.flatMap((Te,ue)=>J.test(Te.trim())&&r[ue+1]&&Q.test(r[ue+1].trim())?[{outputIndex:ue,aliasIndex:ue+1}]:[]).sort((Te,ue)=>Math.abs(Te.outputIndex-te)-Math.abs(ue.outputIndex-te))[0];de&&(C.push({id:`global-${K}-${f+1}`,kind:"global",name:K.toLowerCase(),sourceStartLine:f+1,sourceEndLine:f+1,outputStartLine:de.outputIndex+1,outputEndLine:de.aliasIndex+1,sourceAnchorLine:f+1,outputAnchorLine:de.outputIndex+1,sourceMarkerStartLine:f+1,sourceMarkerEndLine:f+1,outputMarkerStartLine:de.outputIndex+1,outputMarkerEndLine:de.aliasIndex+1,sourceMarker:!0,outputMarker:!0}),v[f]=de.outputIndex+1,O[de.outputIndex]=f+1,O[de.aliasIndex]=f+1)}const $=n[f].trim().match(/^(?:module|implement)\s+(\w+)/iu);if($){const K=$[1],H=r.findIndex(J=>new RegExp(`^vJass\\.implement\\(\\s*['"]${K}['"]`,"iu").test(J.trim()));H>=0&&(U.push({id:`module-${K}-${f+1}`,kind:"module",sourceLine:f+1,outputLine:H+1}),C.push({id:`module-${K}-${f+1}`,kind:"module",name:K.toLowerCase(),sourceStartLine:f+1,sourceEndLine:f+1,outputStartLine:H+1,outputEndLine:H+1,sourceAnchorLine:f+1,outputAnchorLine:H+1,sourceMarker:!0,outputMarker:!0}))}const q=n[f].trim().match(/^(?:(?:private|public)\s+)?struct\s+(\w+)\b/iu);if(q){const K=q[1],H=r.findIndex(J=>new RegExp(`^(?:local\\s+)?${K}\\s*=\\s*Struct\\(`,"iu").test(J.trim()));if(H>=0){U.push({id:`struct-${K}-${f+1}`,kind:"struct",sourceLine:f+1,outputLine:H+1});let J=H;const Q=new RegExp(`^_G\\[SCOPE_PREFIX\\s*\\.\\.\\s*'${K}'\\]\\s*=\\s*${K}\\s*$`,"iu");r[H+1]&&Q.test(r[H+1].trim())&&(J+=1),J>H&&C.push({id:`struct-${K}-${f+1}`,kind:"struct",name:K.toLowerCase(),sourceStartLine:f+1,sourceEndLine:f+1,outputStartLine:H+1,outputEndLine:J+1,sourceMarker:!0,outputMarker:!0})}}}const x=/^(?:(?:private|public|static)\s+)*(function|method)\s+(?:operator\s+\S+|([\w]+))\s+takes\b/iu,ne=/^(?:(?:private|public|static)\s+)*method\s+([\w]+)\s*\(/iu,z=[];let G,b=0;n.forEach((f,S)=>{if(l.has(S)){z[S]=G;return}const F=f.trim(),Y=F.match(/^(?:(?:private|public)\s+)?struct\s+(\w+)\b/iu);Y&&(G=Y[1]),z[S]=G,/^endstruct\b/iu.test(F)&&(G=void 0);for(const j of le(f))j.kind==="other"&&(j.text==="{"&&(b+=1),j.text==="}"&&(b-=1,b<=0&&(b=0,G=void 0)))});for(let f=0;f<n.length;f+=1){if(l.has(f))continue;const S=n[f].trim(),F=S.match(x),Y=S.match(ne),j=F??Y;if(!j)continue;const $=Y?"method":j[1].toLowerCase(),q=(Y?Y[1]:j[2]??((B=S.match(/operator\s+(\S+)/iu))==null?void 0:B[1])??"").toLowerCase();let K=f+1;if(Y){let ce=0,Z=!1;for(const ie of le(e.slice(a[f])))if(ie.kind==="other"&&(ie.text==="{"&&(ce+=1),ie.text==="}"&&--ce===0)){K=e.slice(0,a[f]+ie.end).split(/\r?\n/u).length-1,Z=!0;break}if(!Z)continue}else{const ce=$==="method"?/^endmethod\b/iu:/^endfunction\b/iu;for(;K<n.length&&!ce.test(n[K].trim());)K+=1}if(K>=n.length)continue;const H=v[f];let J=Math.max(0,H-1);const Q=(w=z[f])==null?void 0:w.toLowerCase(),te=(k=S.match(/^(?:(?:private|public|static)\s+)*method\s+operator\s+(\S+)\s+takes\b/iu))==null?void 0:k[1],ae=Q?[`function ${Q}.`,`function ${Q}:`,`local function ${Q}.`,`local function ${Q}:`]:[`function ${q}`,`local function ${q}`],de=r.map((ce,Z)=>({line:ce.trim().toLowerCase(),index:Z})).filter(({line:ce})=>{if(te){const Z=te.endsWith("="),ie=Z?te.slice(0,-1):te,re=ce.match(/^([\w.]+):_operator(set|get)\(\s*['"]([^'"]+)['"]\s*,\s*function\s*\(/iu),Ee=ce.match(/^rawset\(\s*([\w.]+)\s*,\s*['"]_(set|get)index['"]\s*,\s*function\s*\(/iu),pe=ie==="[]"?Ee:re;return!pe||Q&&pe[1]!==Q.toLowerCase()?!1:pe[2].toLowerCase()==="set"===Z&&(ie==="[]"||pe[3].toLowerCase()===ie.toLowerCase())}return ae.some(Z=>ce.startsWith(Z))&&ce.includes(`${q}(`)}),Te=((M=de.find(({index:ce})=>Math.abs(ce-J)<=5))==null?void 0:M.index)??((I=de[0])==null?void 0:I.index);if(Te===void 0)continue;J=Te;const ue=J;U.push({id:`${$}-${q}-${f+1}`,kind:$,sourceLine:f+1,outputLine:ue+1});let Ue=J,ye=1;for(let ce=J+1;ce<r.length;ce+=1){const Z=le(r[ce]).filter(ie=>ie.kind==="word").map(ie=>ie.text.toLowerCase());for(let ie=0;ie<Z.length;ie+=1){const re=Z[ie];re==="function"||re==="if"&&Z.includes("then")||(re==="for"||re==="while")&&Z.includes("do")||re==="do"&&!Z.includes("for")&&!Z.includes("while")||re==="repeat"?ye+=1:(re==="end"||re==="until")&&(ye-=1)}if(Ue=ce,ye<=0)break}for(;J>0&&/^---@(?:param|return|type|generic|field|overload|class|alias|diagnostic)\b/iu.test(r[J-1].trim());)J-=1;if(J===ue){f=K;continue}C.push({id:`${$}-${q}-${f+1}`,kind:$,name:q,sourceStartLine:f+1,sourceEndLine:K+1,outputStartLine:J+1,outputEndLine:Ue+1,sourceAnchorLine:f+1,outputAnchorLine:ue+1,sourceMarkerStartLine:f+1,sourceMarkerEndLine:K+1,outputMarkerStartLine:J+1,outputMarkerEndLine:Ue+1,sourceMarker:!0,outputMarker:!0}),f=K}return{sourceToOutput:v,outputToSource:O,semanticAnchors:U,semanticRanges:C}},Sg={selectOnLineNumbers:!0,roundedSelection:!1,readOnly:!1,cursorStyle:"line",automaticLayout:!0,autoIndent:"full",formatOnType:!0,tabSize:4,insertSpaces:!0,detectIndentation:!1,tabFocusMode:!1};function rd({language:e,tab:t,scrollLink:n,alignment:r}){const a=W.useContext(Mn),i=W.useRef(a);i.current=a;const[o,l]=W.useState([]),s=W.useRef(r);s.current=r;const u=W.useRef(null),d=W.useRef(),_=e==="lua"?"lua":"jass",E=navigator.maxTouchPoints>0||window.matchMedia("(max-width: 700px)").matches,g=e==="lua"?(t==null?void 0:t.source)??"":a.codeInput,A=W.useCallback(()=>{var y;const D=u.current;if(!D)return;const m=(((y=s.current)==null?void 0:y.semanticRanges)??[]).filter(N=>e==="lua"?N.outputMarker!==!1:N.sourceMarker!==!1),T=D.getLayoutInfo().height,p=m.map(N=>{var G;const v=e==="lua"?N.outputAnchorLine:N.sourceAnchorLine,O=e==="lua"?N.outputMarkerStartLine??v??N.outputStartLine:N.sourceMarkerStartLine??v??N.sourceStartLine,C=e==="lua"?N.outputMarkerEndLine??v??N.outputEndLine:N.sourceMarkerEndLine??v??N.sourceEndLine,U=(G=D.getDomNode())==null?void 0:G.querySelector(".view-line"),x=Number.parseFloat(U?window.getComputedStyle(U).lineHeight:"")||19,ne=D.getTopForLineNumber(O)-D.getScrollTop(),z=x*Math.max(1,C-O+1);return{id:N.id,kind:N.kind,top:ne,height:z,name:N.name}}).filter(N=>N.top+N.height>=-T&&N.top<=T*2);l(N=>N.length===p.length&&N.every((v,O)=>{const C=p[O];return v.id===C.id&&v.kind===C.kind&&Math.abs(v.top-C.top)<1&&Math.abs(v.height-C.height)<1})?N:p)},[e]);W.useEffect(()=>{if(!u.current)return;const D=window.requestAnimationFrame(A);return()=>window.cancelAnimationFrame(D)},[r,g,e,A]),W.useEffect(()=>{e!=="jass"||!a.focusLine||u.current&&(u.current.revealLineInCenter(a.focusLine),u.current.setPosition({lineNumber:a.focusLine,column:1}),u.current.focus())},[g,a.focusLine,e]),W.useEffect(()=>()=>window.clearTimeout(d.current),[]);const R=D=>{var y;const m=i.current;if(e!=="jass"||D===m.codeInput)return;m.setCodeInput(D);const T=m.tabs.find(N=>N.id===m.activeTabId),p=m.tabs.find(N=>N.sourceTabId===(T==null?void 0:T.id)&&N.name===(T==null?void 0:T.name));m.setNeedsConversion(!!D.trim()&&!qr(D)&&((y=p==null?void 0:p.sourceSnapshot)==null?void 0:y.replace(/\r\n?/gu,`
`))!==D.replace(/\r\n?/gu,`
`)&&m.sourceLanguage==="jass"),window.clearTimeout(d.current),m.conversionMode==="automatic"&&D.trim()&&!qr(D)&&(d.current=window.setTimeout(()=>{const N=i.current;N.conversionMode==="automatic"&&Ca(N,void 0,void 0,{automatic:!0})},600))};return L.jsxs("section",{className:"editor-pane editor-pane-"+e,"aria-label":e==="lua"?"Lua editor":"vJASS editor",children:[L.jsx("div",{className:"editor-pane-heading",children:L.jsxs("div",{className:"source-mode-label source-mode-"+e,children:[L.jsx("span",{className:"source-mode-dot","aria-hidden":"true"}),L.jsx("span",{children:e==="lua"?"Lua Output":"vJass Source"})]})}),L.jsx(Zm,{language:e}),L.jsx("div",{className:"editor-shell","data-testid":e==="lua"?"lua-editor":"jass-editor","data-language":_,children:L.jsxs("div",{className:"editor-mount",children:[L.jsx(ig,{width:"100%",height:"100%",language:_,path:`file:///workspace/${e}/${(t==null?void 0:t.id)??(e==="lua"?"empty":a.activeTabId)}`,theme:e==="lua"?"vs-dark":"vjass-dark",value:g,options:{...Sg,contextmenu:!0,readOnly:e==="lua",wordWrap:"off",fontSize:E?16:14,minimap:{enabled:!E},overviewRulerLanes:E?0:3,scrollbar:{vertical:E?"visible":"auto",verticalScrollbarSize:E?16:14},ariaLabel:e==="lua"?"Lua source editor":"vJASS source editor"},beforeMount:D=>{Tg(D),pg(D)},onMount:(D,m)=>{u.current=D,A();const T=D.getDomNode();let p;const y=z=>{const G=z.target;if(!(G instanceof Element)||!(T!=null&&T.contains(G)))return;const b=z.touches[0];if(!b)return;const B=G.closest(".scrollbar.vertical:not(.invisible)")??[...T.querySelectorAll(".scrollbar.vertical")].find(S=>{if(S.classList.contains("invisible"))return!1;const F=S.getBoundingClientRect();return b.clientX>=F.left&&b.clientX<=F.right&&b.clientY>=F.top&&b.clientY<=F.bottom}),w=B==null?void 0:B.querySelector(".slider");if(!w||!B)return;const k=B.getBoundingClientRect(),M=w.getBoundingClientRect(),I=Math.max(0,k.height-M.height),f=Math.max(0,D.getScrollHeight()-D.getLayoutInfo().height);!I||!f||(p={startY:b.clientY,startThumbTop:M.top-k.top,thumbTravel:I,maxScrollTop:f})},N=z=>{const G=p,b=z.touches[0];if(!G||!b)return;z.preventDefault(),z.stopImmediatePropagation();const B=Math.min(G.thumbTravel,Math.max(0,G.startThumbTop+b.clientY-G.startY));D.setScrollTop(B/G.thumbTravel*G.maxScrollTop)},v=()=>{p=void 0};T&&(document.addEventListener("touchstart",y,{capture:!0,passive:!0}),document.addEventListener("touchmove",N,{capture:!0,passive:!1}),document.addEventListener("touchend",v,!0),document.addEventListener("touchcancel",v,!0),D.onDidDispose(()=>{document.removeEventListener("touchstart",y,!0),document.removeEventListener("touchmove",N,!0),document.removeEventListener("touchend",v,!0),document.removeEventListener("touchcancel",v,!0)})),D.onDidLayoutChange(A),D.onDidChangeConfiguration(A),D.onDidScrollChange(A),D.onDidChangeModelContent(()=>window.requestAnimationFrame(A));let O=[];const C=()=>{const z=D.getModel();if(!z)return;const G=z.getValue(),b=e==="jass"?_g(G):mg(G);O=D.deltaDecorations(O,b.map(({start:B,end:w,kind:k})=>{const M=z.getPositionAt(B),I=z.getPositionAt(w);return{range:new m.Range(M.lineNumber,M.column,I.lineNumber,I.column),options:{inlineClassName:k==="common"?"api-common-native":k==="blizzard"?"api-blizzard-function":"lua-builtin-global"}}}))};C(),e==="jass"?n.current.jass=D:n.current.lua=D;const U=(z,G,b,B)=>{var H;const w=n.current,k=z.getVisibleRanges()[0];if(!k||!w.alignment)return;const M=Math.round((k.startLineNumber+k.endLineNumber)/2),I=w.alignment.semanticAnchors.filter(J=>{const Q=b==="jass"?J.sourceLine:J.outputLine;return Q>=k.startLineNumber&&Q<=k.endLineNumber}).sort((J,Q)=>Math.abs((b==="jass"?J.sourceLine:J.outputLine)-M)-Math.abs((b==="jass"?Q.sourceLine:Q.outputLine)-M))[0],f=Math.max(3,Math.floor((k.endLineNumber-k.startLineNumber)/4)),S=I&&Math.abs((b==="jass"?I.sourceLine:I.outputLine)-M)<=f?I:void 0,F=S?b==="jass"?S.sourceLine:S.outputLine:M,Y=b==="jass"?w.alignment.sourceToOutput:w.alignment.outputToSource,j=S?b==="jass"?S.outputLine:S.sourceLine:Y[F-1]??F;if(j>(((H=G.getModel())==null?void 0:H.getLineCount())??0))return;const $=B-z.getTopForLineNumber(F),q=Math.max(0,G.getScrollHeight()-G.getLayoutInfo().height),K=Math.min(q,Math.max(0,G.getTopForLineNumber(j)+$));Math.abs(G.getScrollTop()-K)>1&&(w.expectedVertical={editor:G,top:K},G.setScrollTop(K))},x=(z,G)=>{const b=n.current;if(Math.max(0,z.getScrollWidth()-z.getLayoutInfo().width)<=0)return;G.layout();const w=Math.max(0,G.getScrollWidth()-G.getLayoutInfo().width),k=Math.min(z.getScrollLeft(),w);if(Math.abs(G.getScrollLeft()-k)>1){b.syncing=!0;try{G.setScrollLeft(k)}finally{b.syncing=!1}}};e==="lua"&&D.onDidChangeModel(()=>{const z=n.current;z.ignoreVerticalFor=D,window.setTimeout(()=>{z.ignoreVerticalFor===D&&(z.ignoreVerticalFor=void 0)},1e3),window.requestAnimationFrame(()=>window.requestAnimationFrame(()=>{const G=n.current;G.jass&&G.lua&&(U(G.jass,G.lua,"jass",G.jass.getScrollTop()),x(G.jass,G.lua))}))}),D.onDidScrollChange(z=>{var B;const G=n.current;if(G.ignoreVerticalFor===D){if(z.scrollTop===0&&z.scrollLeft===0)return;G.ignoreVerticalFor=void 0}if(((B=G.expectedVertical)==null?void 0:B.editor)===D){const w=G.expectedVertical;if(G.expectedVertical=void 0,Math.abs(z.scrollTop-w.top)<=1)return}if(G.syncing)return;const b=e==="jass"?G.lua:G.jass;if(b){G.syncing=!0;try{U(D,b,e,z.scrollTop);const w=Math.max(0,D.getScrollWidth()-D.getLayoutInfo().width),k=Math.max(0,b.getScrollWidth()-b.getLayoutInfo().width),M=()=>{G.syncing=!0;try{b&&b.layout();const I=Math.max(0,b.getScrollWidth()-b.getLayoutInfo().width),f=Math.min(z.scrollLeft,I);Math.abs(b.getScrollLeft()-f)>1&&b.setScrollLeft(f)}finally{G.syncing=!1}};w>0&&k===0?window.requestAnimationFrame(M):M()}finally{G.syncing=!1}}});const ne=z=>{const G=D.getModel();if(!G)return;if(e==="lua"||qr(z)||Qi(z)==="lua"){m.editor.setModelMarkers(G,"vjass2lua",[]);return}const b=i.current,B=Dm(z,{spacing:b.spacing,useAlias:b.config.useAlias},b.tabs.filter(w=>w.id!==b.activeTabId&&!w.sourceTabId).map(w=>w.source));m.editor.setModelMarkers(G,"vjass2lua",(B.fatalDiagnostics??B.diagnostics??[]).map(w=>{var M;const k=Number(((M=w.match(/line\s+(\d+)/i))==null?void 0:M[1])??1);return{startLineNumber:k,startColumn:1,endLineNumber:k,endColumn:1,message:w,severity:m.MarkerSeverity.Error}}))};ne(D.getValue()),D.onDidChangeModelContent(z=>{if(C(),e==="lua"){const B=n.current;B.ignoreVerticalFor=D,window.setTimeout(()=>{B.ignoreVerticalFor===D&&(B.ignoreVerticalFor=void 0)},1e3),window.requestAnimationFrame(()=>window.requestAnimationFrame(()=>{const w=n.current;w.jass&&w.lua&&(U(w.jass,w.lua,"jass",w.jass.getScrollTop()),x(w.jass,w.lua))}))}if(z.isFlush)return;if(e==="jass"&&z.changes.some(({text:B})=>/[ndteyspf]$/iu.test(B))&&window.requestAnimationFrame(()=>{const B=D.getPosition(),w=D.getModel();if(!B||!w)return;const k=qE(m,w,B.lineNumber);k&&D.executeEdits("vjass-mobile-outdent",[k])}),e==="jass"&&z.changes.some(({text:B})=>B==="}")){const B=D.getPosition(),w=D.getModel();B&&w&&/^\s*\}\s*$/u.test(w.getLineContent(B.lineNumber))&&w.getLineFirstNonWhitespaceColumn(B.lineNumber)>1&&D.trigger("electric-outdent","editor.action.outdentLines",null)}const G=D.getValue();ne(G);const b=i.current;e==="jass"&&G!==b.codeInput&&R(G)}),e==="jass"&&D.onDidPaste(()=>{const z=i.current,G=D.getValue();if(qr(G)||Qi(G)==="lua"){z.setSourceLanguage("lua"),z.setNeedsConversion(!1),z.setStatus({kind:"info",message:"Pasted Lua."});return}z.setSourceLanguage("jass"),ne(G),G.trim()&&(z.beginAutoOutputSession(z.activeTabId),z.conversionMode==="paste-copy"&&(window.clearTimeout(d.current),Ca(z,G,void 0,{automatic:!0,pasteSession:!0,copy:z.conversionMode==="paste-copy"})))})}}),L.jsx("div",{className:"semantic-mapping-gutter semantic-mapping-"+e,"aria-hidden":"true","data-testid":`semantic-mapping-${e}`,children:o.map(D=>L.jsx("span",{"data-range-id":D.id,"data-range-kind":D.kind,className:"semantic-mapping-range",title:`${D.name} semantic mapping`,style:{top:D.top,height:D.height}},D.id))})]})})]})}function Lg({alignment:e}){const[t,n]=W.useState({width:0,height:0,paths:[]});return W.useEffect(()=>{const r=document.querySelector(".editor-workspace");if(!r)return;let a=0;const i=()=>{a||(a=window.requestAnimationFrame(()=>{a=0;const l=r.getBoundingClientRect(),s=r.querySelector('[data-testid="jass-editor"] .editor-mount'),u=r.querySelector('[data-testid="lua-editor"] .editor-mount');if(!s||!u)return;const d=s.getBoundingClientRect(),_=u.getBoundingClientRect();if(_.left<=d.right||_.top>d.top+2){n(T=>T.paths.length?{...T,paths:[]}:T);return}const E=new Map([...s.querySelectorAll("[data-range-id]")].map(T=>[T.dataset.rangeId??"",T])),g=new Map([...u.querySelectorAll("[data-range-id]")].map(T=>[T.dataset.rangeId??"",T])),A=((e==null?void 0:e.semanticRanges)??[]).filter(T=>T.sourceMarker!==!1&&T.outputMarker!==!1),R=(T,p)=>{const y=p==="source"?T.sourceAnchorLine:T.outputAnchorLine,N=p==="source"?T.sourceMarkerStartLine??y??T.sourceStartLine:T.outputMarkerStartLine??y??T.outputStartLine,v=p==="source"?T.sourceMarkerEndLine??y??T.sourceEndLine:T.outputMarkerEndLine??y??T.outputEndLine;return[N,v]},m=A.filter(T=>!A.some(p=>{if(p.id===T.id||!["function","method"].includes(p.kind))return!1;const[y,N]=R(p,"source"),[v,O]=R(p,"output"),[C,U]=R(T,"source"),[x,ne]=R(T,"output");return y<=C&&N>=U&&v<=x&&O>=ne})).flatMap(T=>{const p=E.get(T.id),y=g.get(T.id);if(!p||!y)return[];const N=p.getBoundingClientRect(),v=y.getBoundingClientRect();if(N.bottom<=d.top||N.top>=d.bottom||v.bottom<=_.top||v.top>=_.bottom)return[];const O=d.right-l.left,C=_.left-l.left,U=Math.max(d.top,Math.min(d.bottom,N.top))-l.top,x=Math.max(d.top,Math.min(d.bottom,N.bottom))-l.top,ne=Math.max(_.top,Math.min(_.bottom,v.top))-l.top,z=Math.max(_.top,Math.min(_.bottom,v.bottom))-l.top,G=Math.min(20,Math.max(8,(C-O)*.45));return[{id:T.id,d:`M ${O} ${U} C ${O+G} ${U}, ${C-G} ${ne}, ${C} ${ne} L ${C} ${z} C ${C-G} ${z}, ${O+G} ${x}, ${O} ${x} Z`}]});n(T=>T.width===l.width&&T.height===l.height&&T.paths.length===m.length&&T.paths.every((y,N)=>{var v,O;return y.id===((v=m[N])==null?void 0:v.id)&&y.d===((O=m[N])==null?void 0:O.d)})?T:{width:l.width,height:l.height,paths:m})}))},o=new MutationObserver(i);return o.observe(r,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["style"]}),window.addEventListener("resize",i),i(),()=>{o.disconnect(),window.removeEventListener("resize",i),a&&window.cancelAnimationFrame(a)}},[e]),t.paths.length?L.jsxs("svg",{className:"semantic-mapping-connectors","aria-hidden":"true",viewBox:`0 0 ${t.width} ${t.height}`,preserveAspectRatio:"none",children:[L.jsx("defs",{children:L.jsxs("linearGradient",{id:"semantic-mapping-gradient",x1:"0",x2:"1",y1:"0",y2:"0",children:[L.jsx("stop",{offset:"0%",stopColor:"#73b88d"}),L.jsx("stop",{offset:"100%",stopColor:"#73b88d"})]})}),t.paths.map(r=>L.jsx("path",{"data-range-id":r.id,d:r.d,className:"semantic-mapping-connector"},r.id))]}):null}function Rg(){const e=W.useContext(Mn),t=W.useRef({syncing:!1}),n=e.tabs.find(s=>s.id===e.activeTabId&&s.language==="jass"),r=e.tabs.filter(s=>s.language==="lua"),a=r.find(s=>s.id===e.activeLuaTabId)??r[0],i=e.codeInput,o=a==null?void 0:a.source,l=W.useMemo(()=>i!==void 0&&o!==void 0?hg(i,o):void 0,[i,o]);return t.current.alignment=l,W.useEffect(()=>{a&&a.id!==e.activeLuaTabId&&e.activateLuaTab(a.id)},[a,e]),L.jsxs("div",{className:"editor-workspace",children:[L.jsxs("div",{className:"source-pane-column",children:[L.jsx(rd,{language:"jass",tab:n,scrollLink:t,alignment:l}),L.jsx(jE,{placement:"source"})]}),L.jsx(rd,{language:"lua",tab:a,scrollLink:t,alignment:l}),L.jsx(Lg,{alignment:l})]})}const vg=()=>{const{spacing:e,setSpacing:t,config:n,setConfig:r}=W.useContext(Mn),[a,i]=W.useState(!1),[o,l]=W.useState(),[s,u]=W.useState(),d=W.useRef(null),_=W.useRef(null);return W.useEffect(()=>{var A;if(!a)return;const E=_.current,g=R=>{R.key==="Escape"&&i(!1)};return document.addEventListener("keydown",g,!0),(A=d.current)==null||A.focus(),()=>{document.removeEventListener("keydown",g,!0),E==null||E.focus()}},[a]),L.jsxs(L.Fragment,{children:[L.jsx("button",{ref:_,type:"button",className:"config-trigger","aria-label":"Open editor options","aria-expanded":a,"aria-haspopup":"dialog",title:"Editor options",onClick:()=>i(!0),children:L.jsx("span",{className:"config-icon","aria-hidden":"true",children:"⚙"})}),a&&To.createPortal(L.jsx("div",{className:"config-modal-backdrop",role:"presentation",onMouseDown:E=>{E.target===E.currentTarget&&i(!1)},children:L.jsxs("section",{className:"config-modal",role:"dialog","aria-modal":"true","aria-labelledby":"editor-options-title",onMouseDown:E=>E.stopPropagation(),children:[L.jsxs("header",{className:"config-modal-header",children:[L.jsxs("div",{children:[L.jsx("div",{className:"config-modal-kicker",children:"Configurables"}),L.jsx("h2",{id:"editor-options-title",children:"Editor options"})]}),L.jsx("button",{ref:d,type:"button",className:"config-modal-close","aria-label":"Close editor options",onClick:()=>i(!1),children:"×"})]}),L.jsxs("div",{className:"config-panel",children:[L.jsxs("label",{className:"config-label config-spacing-row",children:[L.jsx("span",{className:"spacing-text",children:"Spacing:"}),L.jsx("select",{value:e,onChange:E=>t(Number(E.target.value)),name:"spacing",className:"custom-select",children:[2,3,4,6,8].map(E=>L.jsx("option",{value:E,children:E},E))})]}),gE.map(E=>{const g=ru[E],A=n.deleteComments&&E==="commentDebug"?"Delete debug lines":n.deleteComments&&E==="deleteNatives"?"Delete native declarations":g.label;return L.jsxs("div",{className:"form-check"+(E==="useAlias"?" form-check-suboption":""),children:[L.jsxs("label",{className:"form-check-main",children:[L.jsx("input",{type:"checkbox",className:"form-check-input",checked:n[E],disabled:E==="useAlias"&&!n.includeEmmy,onChange:()=>r(R=>{const D=!R[E];return{...R,[E]:D,...E==="includeEmmy"&&!D?{useAlias:!1}:{}}})}),L.jsx("span",{className:"form-check-label option-label",children:A})]}),g.description&&L.jsxs("span",{className:"option-help-wrap",onMouseEnter:()=>l(E),onMouseLeave:()=>{s!==E&&l(void 0)},children:[L.jsx("button",{type:"button",className:"option-help","aria-label":`More information about ${g.label}`,"aria-expanded":o===E,"aria-describedby":o===E?`help-${E}`:void 0,onFocus:()=>l(E),onBlur:()=>{s!==E&&l(void 0)},onClick:()=>u(R=>{const D=R===E?void 0:E;return l(D),D}),children:"i"}),o===E&&L.jsx("span",{className:"option-tooltip",role:"tooltip",id:`help-${E}`,children:g.description})]})]},E)})]})]})}),document.body)]})},ol=[{value:"automatic",label:"Convert automatically"},{value:"manual",label:"Convert manually"},{value:"paste-copy",label:"Convert & copy on paste"}],yg=()=>L.jsxs("svg",{"aria-hidden":"true",viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",children:[L.jsx("path",{d:"M6 3h7v7M13 3 6 10",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"}),L.jsx("path",{d:"M11 9v4H3V5h4",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})]}),Ng=()=>{const e=W.useContext(Mn),[t,n]=W.useState(!1),[r,a]=W.useState(!1),i=W.useRef(null),o=W.useRef(null),l=W.useRef(null),{missingDependencies:s,setMissingDependencies:u}=e,{codeInput:d,setCodeInput:_,setSourceLanguage:E,setNeedsConversion:g}=e,A=e.tabs.find(U=>U.id===e.activeTabId),R=W.useMemo(()=>A!=null&&A.sourceTabId?"lua":Qi(d),[A==null?void 0:A.sourceTabId,d]),D=e.tabs.filter(U=>U.language==="lua"&&U.source.trim()),m=e.tabs.find(U=>U.id===e.activeLuaTabId&&U.language==="lua"),T=!!(m!=null&&m.source.trim()&&D.some(U=>U.id===m.id)),y=e.tabs.filter(U=>U.language==="jass"&&U.source.trim()).some(U=>{var x,ne;return((ne=(x=e.tabs.find(z=>z.sourceTabId===U.id&&z.name===U.name))==null?void 0:x.sourceSnapshot)==null?void 0:ne.replace(/\r\n?/gu,`
`))!==U.source.replace(/\r\n?/gu,`
`)}),N=R!=="lua"&&y,v=ol.find(U=>U.value===e.conversionMode)??ol[0],O=U=>{a(!1),e.setConversionMode(U),U==="manual"&&y&&Ca(e),window.requestAnimationFrame(()=>{var x;return(x=l.current)==null?void 0:x.focus()})};W.useEffect(()=>{if(!r)return;const U=ne=>{var z;(z=o.current)!=null&&z.contains(ne.target)||a(!1)},x=ne=>{var z;ne.key==="Escape"&&(a(!1),(z=l.current)==null||z.focus())};return document.addEventListener("pointerdown",U,!0),document.addEventListener("keydown",x,!0),()=>{document.removeEventListener("pointerdown",U,!0),document.removeEventListener("keydown",x,!0)}},[r]);const C=[{text:"Add {zinc} wrapper",icon:"+",compactIcon:"{}",title:"Wrap the current source in a Zinc block",clickHandler:()=>{_(`//! zinc
${d}
//! endzinc`),E("jass"),g(!0)}}];return L.jsxs(L.Fragment,{children:[L.jsx("div",{className:"button-container",children:L.jsxs("div",{className:"button-row",role:"toolbar","aria-label":"Source actions",children:[L.jsxs("div",{className:"button-group button-group-primary",children:[L.jsxs("div",{className:"conversion-mode-control",ref:o,children:[L.jsx("button",{type:"button",className:"btn btn-primary conversion-mode-action"+(N&&R==="jass"?" btn-recommended":""),"data-mode":e.conversionMode,"aria-label":e.conversionMode==="manual"?"Convert now":"Conversion mode: "+v.label,title:"Convert the current source files to Lua",disabled:!N,onClick:()=>Ca(e,void 0,void 0,{copy:e.conversionMode==="paste-copy"}),children:v.label}),L.jsx("button",{ref:l,type:"button",className:"btn btn-primary conversion-mode-toggle","aria-label":"Open conversion mode menu","aria-haspopup":"menu","aria-expanded":r,title:"Choose conversion mode",onClick:()=>a(U=>!U),children:L.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",children:L.jsx("path",{d:"m4 6 4 4 4-4",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"})})}),r&&L.jsx("div",{className:"conversion-mode-menu",role:"menu","aria-label":"Conversion modes",onKeyDown:U=>{var x;U.key==="Escape"&&(U.preventDefault(),a(!1),(x=l.current)==null||x.focus())},children:ol.map(U=>L.jsxs("button",{type:"button",role:"menuitemradio","aria-checked":e.conversionMode===U.value,onClick:()=>O(U.value),children:[L.jsx("span",{children:U.label}),e.conversionMode===U.value&&L.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",children:L.jsx("path",{d:"m3 8 3.2 3.2L13 4.5",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})})]},U.value))})]}),L.jsxs("button",{type:"button","aria-label":"Share",title:"Copy or download generated Lua",ref:i,"aria-haspopup":"dialog",disabled:!T,className:"btn btn-primary share-action"+(T?" btn-recommended":""),onClick:()=>n(!0),children:[L.jsx("span",{className:"action-icon",children:L.jsx(yg,{})}),L.jsx("span",{className:"action-label",children:"Share"}),L.jsx("span",{className:"action-label-compact","aria-hidden":"true",children:"Share"})]})]}),L.jsxs("div",{className:"button-group button-group-utility",children:[C.map(U=>L.jsxs("button",{type:"button","aria-label":U.text,title:U.title,disabled:R==="lua",className:"btn btn-primary btn-zinc",onClick:U.clickHandler,children:[L.jsx("span",{className:"action-icon","aria-hidden":"true","data-compact-icon":U.compactIcon,children:U.icon}),L.jsx("span",{className:"action-label",children:U.text})]},U.text)),L.jsx(vg,{})]})]})}),t&&T&&L.jsx(HE,{tabs:D,onClose:()=>{var U;n(!1),(U=i.current)==null||U.focus()}}),s.length>0&&L.jsx("div",{className:"dependency-modal-backdrop",role:"presentation",children:L.jsxs("section",{className:"dependency-modal",role:"dialog","aria-modal":"true","aria-labelledby":"dependency-title",children:[L.jsx("button",{type:"button",className:"dependency-modal-close","aria-label":"Close",onClick:()=>u([]),children:"×"}),L.jsx("h2",{id:"dependency-title",children:"Required library missing"}),L.jsx("p",{children:"Conversion was stopped because these required libraries are not open in a source tab:"}),L.jsx("ul",{children:s.map(U=>L.jsx("li",{children:U},U))}),L.jsx("p",{children:"Add each dependency in a new tab, then convert again."}),L.jsx("button",{type:"button",onClick:()=>u([]),children:"OK"})]})})]})},Dg=[{number:"01",title:"Edit vJASS or Zinc",description:"Syntax highlighting helps you read the source as you type. Open related libraries in extra tabs when the code depends on them.",image:"./how-to/01-live-translation.png",alt:"vJASS source and translated Lua displayed side by side in the editor."},{number:"02",title:"Follow the Lua output",description:"Automatic mode refreshes after a short pause. The two panes follow corresponding lines, even when translation changes the line count.",image:"./how-to/02-dependencies.png",alt:"Custom Projectiles and its Vector dependency open as source and Lua tabs."},{number:"03",title:"Copy or export your result",description:"Share one Lua file or download all generated files together. Review the translation and test it in your map before use.",image:"./how-to/03-share-output.png",alt:"Share Lua dialog with individual file copy actions and a download all as ZIP option."}],Og=()=>L.jsx(Cg,{}),Cg=()=>{const[e,t]=W.useState(null),n=W.useRef(null),r=W.useRef(null);return W.useEffect(()=>{var o;if(!e)return;const a=document.body.style.overflow;document.body.style.overflow="hidden",(o=n.current)==null||o.focus();const i=l=>{var s;l.key==="Escape"?(l.preventDefault(),t(null)):l.key==="Tab"&&(l.preventDefault(),(s=n.current)==null||s.focus())};return document.addEventListener("keydown",i),()=>{var l;document.removeEventListener("keydown",i),document.body.style.overflow=a,(l=r.current)==null||l.focus()}},[e]),L.jsxs(L.Fragment,{children:[L.jsxs("div",{className:"how-to-guide",children:[L.jsxs("div",{className:"guide-intro",children:[L.jsxs("div",{className:"guide-intro-copy",children:[L.jsx("span",{className:"guide-eyebrow",children:"A QUICK TOUR"}),L.jsx("h2",{children:"Convert vJASS and Zinc into Lua"}),L.jsx("p",{children:"vJass2Lua understands vJASS and Zinc syntax, highlights your source, and lets you inspect the Lua translation as you work. Choose automatic conversion to experiment live, or switch to manual mode when you want to control each conversion."})]}),L.jsxs("div",{className:"guide-flow","aria-label":"Source flows into Lua output",children:[L.jsx("span",{children:"vJASS"}),L.jsx("i",{"aria-hidden":"true",children:"→"}),L.jsx("span",{children:"Lua"})]})]}),L.jsx("div",{className:"guide-steps",children:Dg.map(a=>L.jsxs("article",{className:"guide-step",children:[L.jsxs("div",{className:"guide-step-copy",children:[L.jsx("span",{className:"guide-step-number",children:a.number}),L.jsxs("div",{children:[L.jsx("h3",{children:a.title}),L.jsx("p",{children:a.description})]})]}),L.jsx("figure",{children:L.jsxs("button",{type:"button",className:"guide-image-button","aria-label":`Expand image: ${a.title}`,onClick:i=>{r.current=i.currentTarget,t(a)},children:[L.jsx("img",{src:a.image,alt:a.alt,loading:"lazy"}),L.jsx("span",{className:"guide-image-zoom","aria-hidden":"true",children:L.jsx("svg",{viewBox:"0 0 24 24",fill:"none",children:L.jsx("path",{d:"M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3M8 8 3 3m13 5 5-5M3 21l5-5m13 5-5-5"})})})]})})]},a.number))}),L.jsx("p",{className:"guide-note",children:"Required libraries must be open in a source tab before conversion. Missing optional libraries are listed in the status message and skipped. Generated Lua is a candidate translation; validate it in your Warcraft III project."})]}),e&&To.createPortal(L.jsx("div",{className:"guide-image-backdrop",onMouseDown:a=>{a.target===a.currentTarget&&t(null)},children:L.jsxs("section",{className:"guide-image-dialog",role:"dialog","aria-modal":"true","aria-labelledby":"guide-image-title",children:[L.jsxs("header",{className:"guide-image-dialog-header",children:[L.jsx("h2",{id:"guide-image-title",children:e.title}),L.jsx("button",{ref:n,type:"button",className:"guide-image-dialog-close","aria-label":"Close image preview",onClick:()=>t(null),children:L.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:L.jsx("path",{d:"m6 6 12 12M18 6 6 18"})})})]}),L.jsx("img",{className:"guide-image-expanded",src:e.image,alt:e.alt})]})}),document.body)]})},Bg=[{label:"01 · Protect your work",title:"Keep a backup",body:"Save a version-controlled or backup copy of the map before changing its script language or integrating generated Lua."},{label:"02 · Configure Warcraft III",title:"Enable Lua in the map",body:"In World Editor, open Scenario → Map Options and select Lua as the script language. Follow Blizzard’s guidance for maps with custom script and custom triggers."},{label:"03 · Integrate deliberately",title:"Review and test output",body:"Check API globals, initialization order, runtime assumptions, and map-specific dependencies. Test the result in the target map before relying on it."}],Mg=()=>L.jsxs("div",{className:"info-panel",children:[L.jsxs("div",{className:"info-heading",children:[L.jsxs("div",{children:[L.jsx("span",{className:"guide-eyebrow",children:"BEFORE YOU INTEGRATE"}),L.jsx("h2",{children:"Prepare the target map"})]}),L.jsx("p",{children:"This browser tool converts source text; it does not edit or save a Warcraft III map."})]}),L.jsx("div",{className:"info-card-grid",children:Bg.map(e=>L.jsxs("article",{className:"info-card",children:[L.jsx("span",{className:"info-card-label",children:e.label}),L.jsx("h3",{children:e.title}),L.jsx("p",{children:e.body})]},e.title))}),L.jsxs("div",{className:"runtime-note",children:[L.jsx("span",{className:"runtime-note-icon","aria-hidden":"true",children:"i"}),L.jsxs("p",{children:["Some generated code uses the ",L.jsx("a",{href:"https://github.com/BribeFromTheHive/Lua-Core/blob/main/vJass2Lua%20Runtime%20Plugin.lua",children:"vJass2Lua Runtime Plugin"})," for struct or module behavior, or ",L.jsx("a",{href:"https://www.hiveworkshop.com/threads/global-initialization.317099/",children:"Total Initialization"})," for its initialization model. Include these only when the translated code needs them; neither tool converts a whole map."]})]})]}),Pg=()=>L.jsxs("div",{className:"info-panel",children:[L.jsxs("div",{className:"info-heading",children:[L.jsxs("div",{children:[L.jsx("span",{className:"guide-eyebrow",children:"OPTIONAL COMPATIBILITY"}),L.jsx("h2",{children:"Support for public globals"})]}),L.jsx("p",{children:"Add compatibility code only when your translated resources rely on it."})]}),L.jsxs("article",{className:"info-feature-card",children:[L.jsx("div",{className:"info-feature-mark","aria-hidden":"true",children:"_G"}),L.jsxs("div",{children:[L.jsx("span",{className:"info-card-label",children:"OPTIONAL RUNTIME PLUGIN"}),L.jsx("h3",{children:"Global Variable Remapper"}),L.jsxs("p",{children:["Use the ",L.jsx("a",{href:"https://github.com/BribeFromTheHive/Lua-Core/blob/main/Global%20Variable%20Remapper.lua",children:"Global Variable Remapper"})," when public non-constant vJASS variables need to keep their external prefixed names while remaining accessible internally without that prefix."]})]})]})]}),Fg=[{question:"What does vJass2Lua convert?",answer:"It converts vJASS or Zinc source into candidate Lua. It does not open map archives, convert GUI triggers, inspect a complete map dependency graph, or write a finished map."},{question:"Can I convert my entire map here?",answer:"No. Use the editor for source files or manually managed script sections. A whole-map workflow would need to handle map metadata, triggers, resource order, dependencies, and safe map writing."},{question:"How do I enable Lua in Warcraft III?",answer:"In World Editor, open Scenario → Map Options and choose Lua as the script language. Keep a backup and follow Blizzard’s guidance for maps with custom script and custom triggers."},{question:"When do I need the runtime plugin?",answer:"Some output relies on the vJass2Lua Runtime Plugin for struct or module behavior. Total Initialization may be needed for code that relies on its initialization model. Check the generated output and your map setup."},{question:"Does the editor connect to HiveWE?",answer:"No. This is a browser-based source editor and does not read or write local maps or HiveWE projects."},{question:"What should I check before using the Lua?",answer:"Review dependencies, initialization order, Warcraft API use, and runtime assumptions. Test the generated script in a backed-up copy of the target map."}],Ug=()=>{const[e,t]=W.useState(()=>window.matchMedia("(max-width: 700px)").matches);return W.useEffect(()=>{const n=window.matchMedia("(max-width: 700px)"),r=a=>t(a.matches);return n.addEventListener("change",r),()=>n.removeEventListener("change",r)},[]),L.jsxs("div",{className:"faq-panel",children:[L.jsxs("div",{className:"info-heading",children:[L.jsxs("div",{children:[L.jsx("span",{className:"guide-eyebrow",children:"QUICK ANSWERS"}),L.jsx("h2",{children:"Frequently asked questions"})]}),L.jsx("p",{children:"About conversion, Warcraft III, and what this browser tool can do."})]}),L.jsx("div",{className:"faq-grid",children:Fg.map(({question:n,answer:r},a)=>L.jsxs("details",{className:"faq-card",open:e&&a===0,children:[L.jsxs("summary",{children:[L.jsx("span",{className:"faq-marker",children:String(a+1).padStart(2,"0")}),n]}),L.jsx("p",{children:r})]},n))})]})},bg=`/*\r
    vJass Damage Engine 5.A.0.0 \r
    \r
    This update enables compatibility with AttackIndexer.\r
*/\r
/*\r
JASS API:\r
\r
    struct Damage extends array\r
        readonly static unit source // udg_DamageEventSource in real-time\r
        readonly static unit target // udg_DamageEventTarget in real-time\r
        static real          amount // udg_DamageEventAmount in real-time\r
\r
        readonly unit    sourceUnit   // udg_DamageEventSource by index\r
        readonly unit    targetUnit   // udg_DamageEventTarget by index\r
        real             damage       // udg_DamageEventAmount by index\r
        readonly real    prevAmt      // udg_DamageEventPrevAmt by index\r
        attacktype       attackType   // udg_DamageEventAttackT by index\r
        damagetype       damageType   // udg_DamageEventDamageT by index\r
        weapontype       weaponType   // udg_DamageEventWeaponT by index\r
        integer          userType     // udg_DamageEventType by index\r
        readonly boolean isAttack     // udg_IsDamageAttack by index\r
        readonly boolean isCode       // udg_IsDamageCode by index\r
        readonly boolean isMelee      // udg_IsDamageMelee by index\r
        readonly boolean isRanged     // udg_IsDamageRanged by index\r
        readonly boolean isSpell      // udg_IsDamageSpell by index\r
        real             armorPierced // udg_DamageEventArmorPierced by index\r
        integer          armorType    // udg_DamageEventArmorT by index\r
        integer          defenseType  // udg_DamageEventDefenseT by index\r
\r
        readonly integer eFilter\r
\r
    Set to false to disable the damage event triggers or to true to reverse that:\r
        static boolean operator enabled\r
\r
    Same arguments as "UnitDamageTarget" but has the benefit of being performance-friendly during recursive events.\r
    Will automatically cause the damage to be registered as Code damage.\r
\r
        static method apply takes\r
            unit source,\r
            unit target,\r
            real amount,\r
            boolean isAttack,\r
            boolean isRanged,\r
            attacktype at,\r
            damagetype dt,\r
            weapontype wt\r
        returns Damage\r
\r
    A simplified version of the above function that autofills each boolean, attacktype and weapontype.\r
    \r
        static method applySpell takes\r
            unit src,\r
            unit tgt,\r
            real amt,\r
            damagetype dt\r
        returns Damage\r
\r
    A different variation of the above which autofills the "isAttack" boolean\r
    and populates damagetype as DAMAGE_TYPE_NORMAL.\r
\r
        static method applyAttack takes\r
            unit src,\r
            unit tgt,\r
            real amt,\r
            boolean ranged,\r
            attacktype at,\r
            weapontype wt\r
        returns Damage\r
\r
    struct DamageTrigger extends array\r
        method operator filter= takes integer filter returns nothing\r
        // Apply primary filters such as DamageEngine_FILTER_MELEE/RANGED/SPELL which are based off of limitop handles to enable easier access for GUI folks\r
        // Full filter list:\r
        - integer DamageEngine_FILTER_ATTACK\r
        - integer DamageEngine_FILTER_MELEE\r
        - integer DamageEngine_FILTER_OTHER\r
        - integer DamageEngine_FILTER_RANGED\r
        - integer DamageEngine_FILTER_SPELL\r
        - integer DamageEngine_FILTER_CODE\r
\r
        boolean configured //set to True after configuring any filters listed below.\r
\r
    Apply custom filters after setting any desired udg_DamageFilter variables (for GUI).\r
    Alternatively, vJass users can set these instead. Just be mindful to set the variable\r
    "configured" to true after settings these:\r
      unit    source\r
      unit    target\r
      integer sourceType\r
      integer targetType\r
      integer sourceBuff\r
      integer targetBuff\r
      real    damageMin\r
      integer attackType\r
      integer damageType\r
      integer userType\r
\r
        method configure takes nothing returns nothing\r
\r
    The string in the aruments below requires the following API:\r
      "" for standard damage event\r
      "Modifier(or Mod if you prefer)/After/Lethal/AOE" for the others\r
\r
        static method registerTrigger takes\r
            trigger whichTrig, \r
            string var, \r
            real value \r
        returns nothing\r
        \r
            static method unregister takes \r
            trigger whichTrig, \r
            string eventName, \r
            real value, \r
            boolean reset \r
        returns boolean\r
\r
        static method getIndex takes \r
            trigger fromTrigger, \r
            string eventName, \r
            real value \r
        returns integer\r
\r
    If you already have the index of the trigger you want to unregister:\r
        \r
        method unregisterByIndex takes \r
            boolean reset\r
        returns boolean\r
\r
    Converts a code argument to a trigger, while checking if the same code had already been registered before.\r
      Use it via DamageTrigger[function MyCallbackFunction]\r
    \r
        static method operator [] takes \r
            code callback\r
        returns trigger\r
\r
    The accepted strings here use the same criteria as DamageTrigger.getIndex/registerTrigger/unregister:\r
\r
        function TriggerRegisterDamageEngineEx takes\r
            trigger whichTrig,\r
            string eventName,\r
            real value,\r
            integer opId \r
        returns nothing\r
\r
        function TriggerRegisterDamageEngine takes \r
            trigger whichTrig, \r
            string eventName, \r
            real value\r
        returns nothing\r
        \r
        function RegisterDamageEngineEx takes \r
            code callback, \r
            string eventName, \r
            real value, \r
            integer opId \r
        returns nothing\r
        \r
            function RegisterDamageEngine takes \r
            code callback, \r
            string eventName, \r
            real value \r
        returns nothing\r
*/\r
\r
//===========================================================================\r
library DamageEngine requires optional AttackIndexer\r
globals\r
    private constant boolean USE_GUI = true //If you don't use any of the GUI events, set to false to slightly improve performance\r
\r
    private constant boolean USE_SCALING     = USE_GUI   //If you don't need or want to use DamageScalingUser/WC3 then set this to false\r
    private constant boolean USE_EXTRA       = true      //If you don't use DamageEventLevel or SourceDamageEvent, set this to false\r
    private constant boolean USE_ARMOR_MOD   = true      //If you do not modify nor detect armor/defense, set this to false\r
    private constant boolean USE_MELEE_RANGE = true      //If you do not detect melee nor ranged damage, set this to false\r
    private constant boolean USE_LETHAL      = true      //If you do not use LethalDamageEvent nor negative damage (explosive) types, set this to false\r
\r
/*\r
    When manually-enabled recursion is enabled via DamageEngine_inception, \r
    the engine will never go deeper than MAX_RECURSIVE_TOLERANCE:\r
*/\r
    private constant integer MAX_RECURSIVE_TOLERANCE = 16\r
\r
    public constant integer TYPE_CODE = 1         //Must be the same as udg_DamageTypeCode, or 0 if you prefer to disable the automatic flag.\r
    public constant integer TYPE_PURE = 2         //Must be the same as udg_DamageTypePure\r
    private constant real   DEATH_VAL = 0.405     //In case M$ ever changes this, it'll be a quick fix here.\r
\r
    private timer           async = null\r
    private boolean         timerStarted = false\r
\r
    //Values to track the original pre-spirit Link/defensive damage values\r
    private Damage lastInstance = 0\r
\r
    private boolean isNotNativeRecursiveDamage = true\r
    private boolean waitingForDamageEventToRun = false\r
\r
    private boolean array attacksImmune\r
    private boolean array damagesImmune\r
\r
    //Primary triggers used to handle all damage events.\r
    private trigger damagingTrigger = null\r
    private trigger damagedTrigger = null\r
    private trigger recursiveTrigger = null //Catches, stores recursive events\r
\r
/*\r
    These variables coincide with Blizzard's "limitop" type definitions\r
    so as to enable GUI users with some performance perks - however,\r
    these optimizations need to be tested\r
*/\r
    public constant integer FILTER_ATTACK = 0     //LESS_THAN\r
    public constant integer FILTER_MELEE  = 1     //LESS_THAN_OR_EQUAL\r
    public constant integer FILTER_OTHER  = 2     //EQUAL\r
    public constant integer FILTER_RANGED = 3     //GREATER_THAN_OR_EQUAL\r
    public constant integer FILTER_SPELL  = 4     //GREATER_THAN\r
    public constant integer FILTER_CODE   = 5     //NOT_EQUAL\r
    public constant integer FILTER_MAX    = 6\r
    private integer         eventFilter   = FILTER_OTHER\r
\r
/*\r
    When true, it allows your trigger to go recursively up to \r
    MAX_RECURSIVE_TOLERANCE (if needed). It must be set before dealing damage.\r
*/\r
    public boolean  inception = false\r
\r
    private boolean callbacksInProgress = false\r
    private integer recursiveCallbackDepth = 0\r
    private group   recursionSources = null\r
    private group   recursionTargets = null\r
    private boolean recursiveCallbaksInProgress = false\r
    private boolean nativeEventsCompleted = false\r
    private boolean atLeastOneLethalDamageEventRegistered = false\r
\r
    // Struct members made private to this library.\r
    private keyword run\r
    private keyword trigFrozen\r
    private keyword ownRecursiveDepth\r
    private keyword manualRecursionRequested\r
endglobals\r
\r
native UnitAlive takes unit u returns boolean\r
\r
//GUI Vars:\r
/*\r
    Retained from 3.8 and prior:\r
    ----------------------------\r
    unit            udg_DamageEventSource\r
    unit            udg_DamageEventTarget\r
    unit            udg_EnhancedDamageTarget\r
    group           udg_DamageEventAOEGroup\r
    integer         udg_DamageEventAOE\r
    integer         udg_DamageEventLevel\r
    real            udg_DamageModifierEvent\r
    real            udg_DamageEvent\r
    real            udg_AfterDamageEvent\r
    real            udg_DamageEventAmount\r
    real            udg_DamageEventPrevAmt\r
    real            udg_AOEDamageEvent\r
    boolean         udg_DamageEventOverride\r
    boolean         udg_NextDamageType\r
    boolean         udg_DamageEventType\r
    boolean         udg_IsDamageSpell\r
\r
    //Added in 5.0:\r
    boolean          udg_IsDamageMelee\r
    boolean          udg_IsDamageRanged\r
    unit             udg_AOEDamageSource\r
    real             udg_LethalDamageEvent\r
    real             udg_LethalDamageHP\r
    real             udg_DamageScalingWC3\r
    integer          udg_DamageEventAttackT\r
    integer          udg_DamageEventDamageT\r
    integer          udg_DamageEventWeaponT\r
\r
    //Added in 5.1:\r
    boolean          udg_IsDamageCode\r
\r
    //Added in 5.2:\r
    integer          udg_DamageEventArmorT\r
    integer          udg_DamageEventDefenseT\r
\r
    //Addded in 5.3:\r
    real             DamageEventArmorPierced\r
    real             udg_DamageScalingUser\r
\r
    //Added in 5.4.2 to allow GUI users to re-issue the exact same attack and damage type at the attacker.\r
    attacktype array udg_CONVERTED_ATTACK_TYPE\r
    damagetype array udg_CONVERTED_DAMAGE_TYPE\r
\r
    //Added after Reforged introduced the new native BlzGetDamageIsAttack\r
    boolean         udg_IsDamageAttack\r
\r
    //Added in 5.6 to give GUI users control over the "IsDamageAttack", "IsDamageRanged" and "DamageEventWeaponT" field\r
    boolean         udg_NextDamageIsAttack  //The first boolean value in the UnitDamageTarget native\r
    boolean         udg_NextDamageIsMelee   //Flag the damage classification as melee\r
    boolean         udg_NextDamageIsRanged  //The second boolean value in the UnitDamageTarget native\r
    integer         udg_NextDamageWeaponT   //Allows control over damage sound effect\r
\r
    //Added in 5.7 to enable efficient, built-in filtering (see the below "checkConfig" method - I recommend commenting-out anything you don't need in your map)\r
    integer udg_DamageFilterAttackT\r
    integer udg_DamageFilterDamageT     //filter for a specific attack/damage type\r
    unit    udg_DamageFilterSource\r
    unit    udg_DamageFilterTarget      //filter for a specific source/target\r
    integer udg_DamageFilterSourceT\r
    integer udg_DamageFilterTargetT     //unit type of source/target\r
    integer udg_DamageFilterType        //which DamageEventType was used\r
    integer udg_DamageFilterSourceB\r
    integer udg_DamageFilterTargetB     //if source/target has a buff\r
    real    udg_DamageFilterMinAmount   //only allow a minimum damage threshold\r
\r
    //Added in 5.8:\r
    boolean udg_RemoveDamageEvent       //Allow GUI users to more fully unregister a damage event trigger. Can only be used from within a damage event (of any kind).\r
    integer udg_DamageFilterSourceA\r
    integer udg_DamageFilterTargetA     //Check if a source or target have a specific ability (will overwrite any source or target buff check, I need to use this because GUI differentiates ability ID and buff ID)\r
    integer udg_DamageFilterSourceI\r
    integer udg_DamageFilterTargetI     //Check if a source or target have a specific type of item\r
    integer udg_DamageFilterSourceC\r
    integer udg_DamageFilterTargetC     //Classification of source/target (e.g. hero, treant, ward)\r
\r
    //Added in 5.9\r
    real udg_SourceDamageEvent          //Like AOEDamageEvent, fires each time the source unit has finished dealing damage, but doesn't care if the damage hit multiple units.\r
    real udg_PreDamageEvent             //Like DamageModifierEvent 3.99 or less, except can be any real value.\r
    real udg_ArmorDamageEvent           //Like DamageModifierEvent 4.00 or more, except can be any real value.\r
    real udg_OnDamageEvent              //Like DamageEvent equal to 1.00 or some non-zero/non-2 value, except can be any real value.\r
    real udg_ZeroDamageEvent            //Like DamageEvent equal to 0.00 or 2.00, except can be any real value.\r
*/\r
\r
struct DamageTrigger extends array\r
\r
    static method checkItem takes unit u, integer id returns boolean\r
        local integer i\r
        if IsUnitType(u, UNIT_TYPE_HERO) then\r
            set i = UnitInventorySize(u)\r
            loop\r
                exitwhen i <= 0\r
                set i = i - 1\r
                if GetItemTypeId(UnitItemInSlot(u, i)) == id then\r
                    return true\r
                endif\r
            endloop\r
        endif\r
        return false\r
    endmethod\r
\r
/*\r
    Map makers should probably not use these filters,\r
    unless someone tests performance to see\r
    if such an ugly hack is even worth it.\r
*/\r
    method checkConfig takes nothing returns boolean\r
\r
        //call BJDebugMsg("Checking configuration")\r
\r
        if this.sourceType      != 0 and GetUnitTypeId(udg_DamageEventSource) != this.sourceType then\r
        elseif this.targetType  != 0 and GetUnitTypeId(udg_DamageEventTarget) != this.targetType then\r
        elseif this.sourceBuff  != 0 and GetUnitAbilityLevel(udg_DamageEventSource, this.sourceBuff) == 0 then\r
        elseif this.targetBuff  != 0 and GetUnitAbilityLevel(udg_DamageEventTarget, this.targetBuff) == 0 then\r
        elseif this.failChance  > 0.00 and GetRandomReal(0.00, 1.00) <= this.failChance then\r
        elseif this.userType    != 0 and udg_DamageEventType != this.userType then\r
        elseif this.source      != null and this.source != udg_DamageEventSource then\r
        elseif this.target      != null and this.target != udg_DamageEventTarget then\r
        elseif this.attackType  >= 0 and this.attackType != udg_DamageEventAttackT then\r
        elseif this.damageType  >= 0 and this.damageType != udg_DamageEventDamageT then\r
        elseif this.sourceItem  != 0 and not .checkItem(udg_DamageEventSource, this.sourceItem) then\r
        elseif this.targetItem  != 0 and not .checkItem(udg_DamageEventTarget, this.targetItem) then\r
        elseif this.sourceClass >= 0 and not IsUnitType(udg_DamageEventSource, ConvertUnitType(this.sourceClass)) then\r
        elseif this.targetClass >= 0 and not IsUnitType(udg_DamageEventTarget, ConvertUnitType(this.targetClass)) then\r
        elseif udg_DamageEventAmount >= this.damageMin then\r
            //call BJDebugMsg("Configuration passed")\r
            return true\r
        endif\r
        //call BJDebugMsg("Checking failed")\r
        return false\r
    endmethod\r
\r
    //The below variables are to be treated as constant\r
    readonly static thistype MOD    = 1\r
    readonly static thistype SHIELD = 4\r
    readonly static thistype DAMAGE = 5\r
    readonly static thistype ZERO   = 6\r
    readonly static thistype AFTER  = 7\r
    readonly static thistype LETHAL = 8\r
    readonly static thistype AOE    = 9\r
    private  static integer  count  = 9\r
\r
    static thistype lastRegistered  = 0\r
\r
    private static thistype array   trigIndexStack\r
\r
    static thistype eventIndex = 0\r
\r
    static boolean array filters\r
    readonly string eventStr\r
    readonly real weight\r
    boolean usingGUI\r
\r
    private thistype next\r
    private trigger rootTrig\r
\r
    //The below variables are to be treated as private\r
    boolean trigFrozen          //Whether the trigger is currently disabled due to recursion\r
    integer ownRecursiveDepth   //How deep the user recursion currently is.\r
    boolean manualRecursionRequested       //Added in 5.4.2 to simplify the inception variable for very complex DamageEvent triggers.\r
\r
    //configuration variables:\r
    boolean configured\r
    unit    source\r
    unit    target\r
    integer sourceType\r
    integer targetType\r
    integer sourceBuff\r
    integer targetBuff\r
    integer sourceItem\r
    integer targetItem\r
    integer sourceClass\r
    integer targetClass\r
    real    damageMin\r
    real    failChance\r
    integer attackType\r
    integer damageType\r
    integer userType\r
\r
    // getter:\r
    method operator runChance takes nothing returns real\r
        return 1.00 - this.failChance\r
    endmethod\r
\r
    // setter:\r
    method operator runChance= takes real chance returns nothing\r
        set this.failChance = 1.00 - chance\r
    endmethod\r
\r
    method configure takes nothing returns nothing\r
        set this.attackType  = udg_DamageFilterAttackT\r
        set this.damageType  = udg_DamageFilterDamageT\r
        set this.source      = udg_DamageFilterSource\r
        set this.target      = udg_DamageFilterTarget\r
        set this.sourceType  = udg_DamageFilterSourceT\r
        set this.targetType  = udg_DamageFilterTargetT\r
        set this.sourceItem  = udg_DamageFilterSourceI\r
        set this.targetItem  = udg_DamageFilterTargetI\r
        set this.sourceClass = udg_DamageFilterSourceC\r
        set this.targetClass = udg_DamageFilterTargetC\r
        set this.userType    = udg_DamageFilterType\r
        set this.damageMin   = udg_DamageFilterMinAmount\r
        set this.failChance  = 1.00 - (udg_DamageFilterRunChance - udg_DamageFilterFailChance)\r
\r
        if udg_DamageFilterSourceA > 0 then\r
            set this.sourceBuff = udg_DamageFilterSourceA\r
            set udg_DamageFilterSourceA = 0\r
        else\r
            set this.sourceBuff = udg_DamageFilterSourceB\r
        endif\r
\r
        if udg_DamageFilterTargetA > 0 then\r
            set this.targetBuff = udg_DamageFilterTargetA\r
            set udg_DamageFilterTargetA = 0\r
        else\r
            set this.targetBuff = udg_DamageFilterTargetB\r
        endif\r
\r
        set udg_DamageFilterSource = null\r
        set udg_DamageFilterTarget = null\r
\r
        //These handles can have a valid value of 0, so we need to distinguish them.\r
        set udg_DamageFilterAttackT = -1\r
        set udg_DamageFilterDamageT = -1\r
        set udg_DamageFilterSourceC = -1\r
        set udg_DamageFilterTargetC = -1\r
\r
        set udg_DamageFilterSourceT = 0\r
        set udg_DamageFilterTargetT = 0\r
        set udg_DamageFilterType    = 0\r
        set udg_DamageFilterSourceB = 0\r
        set udg_DamageFilterTargetB = 0\r
        set udg_DamageFilterSourceI = 0\r
        set udg_DamageFilterTargetI = 0\r
        \r
        set udg_DamageFilterMinAmount  = 0.00\r
        set udg_DamageFilterFailChance = 0.00\r
        set udg_DamageFilterRunChance  = 1.00\r
\r
        set this.configured = true\r
    endmethod\r
\r
    static method setGUIFromStruct takes boolean full returns nothing\r
        set udg_DamageEventAmount  = Damage.index.damage\r
        set udg_DamageEventAttackT = GetHandleId(Damage.index.attackType)\r
        set udg_DamageEventDamageT = GetHandleId(Damage.index.damageType)\r
        set udg_DamageEventWeaponT = GetHandleId(Damage.index.weaponType)\r
        set udg_DamageEventType    = Damage.index.userType\r
        \r
        static if USE_ARMOR_MOD then\r
            set udg_DamageEventArmorPierced = Damage.index.armorPierced\r
            set udg_DamageEventArmorT       = Damage.index.armorType\r
            set udg_DamageEventDefenseT     = Damage.index.defenseType\r
        endif\r
        if full then\r
            set udg_DamageEventSource  = Damage.index.sourceUnit\r
            set udg_DamageEventTarget  = Damage.index.targetUnit\r
            set udg_DamageEventPrevAmt = Damage.index.prevAmt\r
            set udg_IsDamageAttack     = Damage.index.isAttack\r
            set udg_IsDamageCode       = Damage.index.isCode\r
            set udg_IsDamageSpell      = Damage.index.isSpell\r
            \r
            //! runtextmacro optional ATTACK_INDEXER_GUI_VARS()\r
\r
            static if USE_MELEE_RANGE then\r
                set udg_IsDamageMelee  = Damage.index.isMelee\r
                set udg_IsDamageRanged = Damage.index.isRanged\r
            endif\r
        endif\r
    endmethod\r
\r
    static method setStructFromGUI takes nothing returns nothing\r
        set Damage.index.damage     = udg_DamageEventAmount\r
        set Damage.index.attackType = ConvertAttackType(udg_DamageEventAttackT)\r
        set Damage.index.damageType = ConvertDamageType(udg_DamageEventDamageT)\r
        set Damage.index.weaponType = ConvertWeaponType(udg_DamageEventWeaponT)\r
        set Damage.index.userType   = udg_DamageEventType\r
        \r
        static if USE_ARMOR_MOD then\r
            set Damage.index.armorPierced = udg_DamageEventArmorPierced\r
            set Damage.index.armorType    = udg_DamageEventArmorT\r
            set Damage.index.defenseType  = udg_DamageEventDefenseT\r
        endif\r
    endmethod\r
\r
    static method getVerboseStr takes string eventName returns string\r
        if eventName == "Modifier" or eventName == "Mod" then\r
            return "udg_DamageModifierEvent"\r
        endif\r
        return "udg_" + eventName + "DamageEvent"\r
    endmethod\r
\r
    private static method getStrIndex takes string var, real lbs returns thistype\r
        local integer root = R2I(lbs)\r
        if (var == "udg_DamageModifierEvent" and root < 4) or var == "udg_PreDamageEvent" then\r
            set root = MOD\r
        elseif var == "udg_DamageModifierEvent" or var == "udg_ArmorDamageEvent" then\r
            set root = SHIELD\r
        elseif (var == "udg_DamageEvent" and root == 2 or root == 0) or var == "udg_ZeroDamageEvent" then\r
            set root = ZERO\r
        elseif var == "udg_DamageEvent" or var == "udg_OnDamageEvent" then\r
            set root = DAMAGE\r
        elseif var == "udg_AfterDamageEvent" then\r
            set root = AFTER\r
        elseif var == "udg_LethalDamageEvent" then\r
            set root = LETHAL\r
        elseif var == "udg_AOEDamageEvent" or var == "udg_SourceDamageEvent" then\r
            set root = AOE\r
        else\r
            set root = 0\r
            //! runtextmacro optional DAMAGE_EVENT_REG_PLUGIN_GDD()\r
            //! runtextmacro optional DAMAGE_EVENT_REG_PLUGIN_PDD()\r
            //! runtextmacro optional DAMAGE_EVENT_REG_PLUGIN_01()\r
            //! runtextmacro optional DAMAGE_EVENT_REG_PLUGIN_02()\r
            //! runtextmacro optional DAMAGE_EVENT_REG_PLUGIN_03()\r
            //! runtextmacro optional DAMAGE_EVENT_REG_PLUGIN_04()\r
            //! runtextmacro optional DAMAGE_EVENT_REG_PLUGIN_05()\r
        endif\r
        return root\r
    endmethod\r
\r
    private method toggleAllFilters takes boolean flag returns nothing\r
        set filters[this + FILTER_ATTACK] = flag\r
        set filters[this + FILTER_MELEE] = flag\r
        set filters[this + FILTER_OTHER] = flag\r
        set filters[this + FILTER_RANGED] = flag\r
        set filters[this + FILTER_SPELL] = flag\r
        set filters[this + FILTER_CODE] = flag\r
    endmethod\r
\r
    method operator filter= takes integer opId returns nothing\r
        set this = this * FILTER_MAX\r
        if opId == FILTER_OTHER then\r
            call this.toggleAllFilters(true)\r
        else\r
            if opId == FILTER_ATTACK then\r
                set filters[this + FILTER_ATTACK] = true\r
                set filters[this + FILTER_MELEE] = true\r
                set filters[this + FILTER_RANGED] = true\r
            else\r
                set filters[this + opId] = true\r
            endif\r
        endif\r
    endmethod\r
\r
    static method registerVerbose takes /*\r
        */ trigger whichTrig, /*\r
        */ string var, /*\r
        */ real lbs, /*\r
        */ boolean GUI, /*\r
        */ integer filt /*\r
    */ returns thistype\r
        local thistype index = getStrIndex(var, lbs)\r
        local thistype i = 0\r
        local thistype id = 0\r
\r
        if index == 0 then\r
            return 0\r
        elseif lastRegistered.rootTrig == whichTrig and lastRegistered.usingGUI then\r
            //allows GUI to register multiple different types of Damage filters to the same trigger\r
            set filters[lastRegistered*FILTER_MAX + filt] = true\r
            return 0\r
        endif\r
\r
        set atLeastOneLethalDamageEventRegistered = /*\r
            */ atLeastOneLethalDamageEventRegistered or index == LETHAL\r
\r
        if trigIndexStack[0] == 0 then\r
            set count = count + 1   //List runs from index 10 and up\r
            set id = count\r
        else\r
            set id = trigIndexStack[0]\r
            set trigIndexStack[0] = trigIndexStack[id]\r
        endif\r
        set lastRegistered = id\r
        set id.filter = filt\r
        set id.rootTrig = whichTrig\r
        set id.usingGUI = GUI\r
        set id.weight = lbs\r
        set id.eventStr = var\r
\r
        //Next 2 lines added to fix a bug when using manual vJass configuration,\r
        //discovered and solved by lolreported\r
        set id.attackType = -1\r
        set id.damageType = -1\r
\r
        //they will probably bug out with class types as well, so I should add them, just in case:\r
        set id.sourceClass = -1\r
        set id.targetClass = -1\r
\r
        loop\r
            set i = index.next\r
            exitwhen i == 0 or lbs < i.weight\r
            set index = i\r
        endloop\r
        set index.next = id\r
        set id.next = i\r
\r
        //call BJDebugMsg("Registered " + I2S(id) + " to " + I2S(index) + " and before " + I2S(i))\r
        return lastRegistered\r
    endmethod\r
\r
    static method registerTrigger takes trigger t, string var, real lbs returns thistype\r
        return registerVerbose(t, DamageTrigger.getVerboseStr(var), lbs, false, FILTER_OTHER)\r
    endmethod\r
\r
    private static thistype prev = 0\r
    static method getIndex takes /* \r
        */ trigger t, /* \r
        */ string eventName, /* \r
        */ real lbs /* \r
    */ returns thistype\r
        local thistype index = getStrIndex(getVerboseStr(eventName), lbs)\r
        loop\r
            set prev = index\r
            set index = index.next\r
            exitwhen index == 0 or index.rootTrig == t\r
        endloop\r
        return index\r
    endmethod\r
\r
    method unregisterByIndex takes boolean reset returns boolean\r
        if this == 0 then\r
            return false\r
        endif\r
        set prev.next = this.next\r
\r
        set trigIndexStack[this] = trigIndexStack[0]\r
        set trigIndexStack[0] = this\r
\r
        if reset then\r
            call this.configure()\r
            set this.configured = false\r
            call thistype(this*FILTER_MAX).toggleAllFilters(false)\r
        endif\r
        return true\r
    endmethod\r
\r
    static method unregister takes /*\r
        */ trigger t, /*\r
        */ string eventName, /*\r
        */ real lbs, /*\r
        */ boolean reset /*\r
    */ returns boolean\r
        return getIndex(t, eventName, lbs).unregisterByIndex(reset)\r
    endmethod\r
\r
    method run takes nothing returns nothing\r
        local integer cat = this\r
        local Damage d = Damage.index\r
\r
        static if USE_GUI then\r
            local boolean structUnset = false\r
            local boolean guiUnset = false\r
            local boolean mod = cat <= DAMAGE\r
        endif\r
\r
        if callbacksInProgress then\r
            return\r
        endif\r
        set callbacksInProgress = true\r
        call DisableTrigger(damagingTrigger)\r
        call DisableTrigger(damagedTrigger)\r
        call EnableTrigger(recursiveTrigger)\r
        //call BJDebugMsg("Start of event running")\r
        loop\r
            set this = this.next\r
            exitwhen this == 0\r
            exitwhen cat == MOD and (udg_DamageEventOverride or udg_DamageEventType == TYPE_PURE)\r
            exitwhen cat == SHIELD and udg_DamageEventAmount <= 0.00\r
\r
            static if USE_LETHAL then\r
                exitwhen cat == LETHAL and udg_LethalDamageHP > DEATH_VAL\r
            endif\r
\r
            set eventIndex = this\r
            if (not this.trigFrozen) and /*\r
                */ filters[this*FILTER_MAX + d.eFilter] and /*\r
                */ IsTriggerEnabled(this.rootTrig) and /*\r
                */ ((not this.configured) or (this.checkConfig())) and /*\r
                */ (cat != AOE or udg_DamageEventAOE > 1 or this.eventStr == "udg_SourceDamageEvent") /*\r
            */ then\r
                static if USE_GUI then\r
                    if mod then\r
                        if this.usingGUI then\r
                            if guiUnset then\r
                                set guiUnset = false\r
                                call setGUIFromStruct(false)\r
                            endif\r
                            //! runtextmacro optional DAMAGE_EVENT_FILTER_PLUGIN_PDD()\r
                        elseif structUnset then\r
                            set structUnset = false\r
                            call setStructFromGUI()\r
                        endif\r
                    endif\r
                endif\r
                //! runtextmacro optional DAMAGE_EVENT_FILTER_PLUGIN_01()\r
                //! runtextmacro optional DAMAGE_EVENT_FILTER_PLUGIN_02()\r
                //! runtextmacro optional DAMAGE_EVENT_FILTER_PLUGIN_03()\r
                //! runtextmacro optional DAMAGE_EVENT_FILTER_PLUGIN_04()\r
                //! runtextmacro optional DAMAGE_EVENT_FILTER_PLUGIN_05()\r
\r
                //JASS users who do not use actions can modify the below block to just evaluate.\r
                //It should not make any perceptable difference in terms of performance.\r
                if TriggerEvaluate(this.rootTrig) then\r
                    call TriggerExecute(this.rootTrig)\r
                endif\r
                //! runtextmacro optional DAMAGE_EVENT_MOD_PLUGIN_01()\r
                //! runtextmacro optional DAMAGE_EVENT_MOD_PLUGIN_02()\r
                //! runtextmacro optional DAMAGE_EVENT_MOD_PLUGIN_03()\r
                //! runtextmacro optional DAMAGE_EVENT_MOD_PLUGIN_04()\r
                //! runtextmacro optional DAMAGE_EVENT_MOD_PLUGIN_05()\r
                static if USE_GUI then\r
                    if mod then\r
                        if this.usingGUI then\r
                            //! runtextmacro optional DAMAGE_EVENT_MOD_PLUGIN_PDD()\r
                            if cat != MOD then\r
                                set d.damage = udg_DamageEventAmount\r
                            else\r
                                set structUnset = true\r
                            endif\r
                        elseif cat != MOD then\r
                            set udg_DamageEventAmount = d.damage\r
                        else\r
                            set guiUnset = true\r
                        endif\r
                    endif\r
                    if udg_RemoveDamageEvent then\r
                        set udg_RemoveDamageEvent = false\r
                        call this.unregisterByIndex(true)\r
                    endif\r
                endif\r
            endif\r
        endloop\r
\r
        static if USE_GUI then\r
            if structUnset then\r
                call setStructFromGUI()\r
            endif\r
            if guiUnset then\r
                call setGUIFromStruct(false)\r
            endif\r
        else\r
            call setGUIFromStruct(false)\r
        endif\r
\r
        //call BJDebugMsg("End of event running")\r
\r
        call DisableTrigger(recursiveTrigger)\r
        call EnableTrigger(damagingTrigger)\r
        call EnableTrigger(damagedTrigger)\r
        set callbacksInProgress = false\r
    endmethod\r
\r
/*\r
    Used by RegisterDamageEngineEx to create triggers behind-the-scenes,\r
    allowing the user to simply pass the function they want to execute.\r
*/\r
    static trigger array autoTriggers\r
    static boolexpr array autoFuncs\r
    static integer autoN = 0\r
\r
    static method operator [] takes code callback returns trigger\r
        local integer i = 0\r
        local boolexpr b = Filter(callback)\r
        loop\r
            if i == autoN then\r
                set autoTriggers[i] = CreateTrigger()\r
                set autoFuncs[i] = b\r
                call TriggerAddCondition(autoTriggers[i], b)\r
                exitwhen true\r
            endif\r
            set i = i + 1\r
            exitwhen b == autoFuncs[i]\r
        endloop\r
        return autoTriggers[i]\r
    endmethod\r
endstruct\r
\r
//! runtextmacro optional DAMAGE_EVENT_USER_STRUCT_PLUGIN_01()\r
//! runtextmacro optional DAMAGE_EVENT_USER_STRUCT_PLUGIN_02()\r
//! runtextmacro optional DAMAGE_EVENT_USER_STRUCT_PLUGIN_03()\r
//! runtextmacro optional DAMAGE_EVENT_USER_STRUCT_PLUGIN_04()\r
//! runtextmacro optional DAMAGE_EVENT_USER_STRUCT_PLUGIN_05()\r
\r
struct Damage extends array\r
    readonly unit    sourceUnit\r
    readonly unit    targetUnit\r
    real             damage\r
    readonly real    prevAmt\r
    attacktype       attackType\r
    damagetype       damageType\r
    weapontype       weaponType\r
    integer          userType\r
    readonly boolean isAttack\r
    readonly boolean isCode\r
    readonly boolean isSpell\r
\r
    static if USE_MELEE_RANGE then\r
        readonly boolean isMelee       //stores udg_IsDamageMelee\r
    endif\r
\r
    readonly boolean isRanged      //stores udg_IsDamageRanged\r
    readonly integer eFilter       //stores the previous eventFilter variable\r
\r
    static if USE_ARMOR_MOD then\r
        real    armorPierced  //stores udg_DamageEventArmorPierced\r
        integer armorType     //stores udg_DamageEventArmorT\r
        integer defenseType   //stores udg_DamageEventDefenseT\r
    endif\r
\r
    readonly static Damage index = 0\r
\r
    private static Damage damageStack = 0\r
\r
    private static Damage prepped = 0\r
\r
    private static integer count = 0 //The number of currently-running queued or sequential damage instances\r
\r
    private Damage stackRef\r
    private DamageTrigger recursiveTrig\r
\r
    private integer prevArmorT\r
    private integer prevDefenseT\r
\r
    static method operator source takes nothing returns unit\r
        return udg_DamageEventSource\r
    endmethod\r
\r
    static method operator target takes nothing returns unit\r
        return udg_DamageEventTarget\r
    endmethod\r
\r
    static method operator amount takes nothing returns real\r
        return Damage.index.damage\r
    endmethod\r
\r
    static method operator amount= takes real r returns nothing\r
        set Damage.index.damage = r\r
    endmethod\r
\r
    static if USE_ARMOR_MOD then\r
        private method setArmor takes boolean reset returns nothing\r
            local real pierce\r
            local integer at\r
            local integer dt\r
\r
            if reset then\r
                set pierce = udg_DamageEventArmorPierced\r
                set at = Damage.index.prevArmorT\r
                set dt = Damage.index.prevDefenseT\r
                set udg_DamageEventArmorPierced = 0.00\r
                set this.armorPierced = 0.00\r
            else\r
                set pierce = -udg_DamageEventArmorPierced\r
                set at = udg_DamageEventArmorT\r
                set dt = udg_DamageEventDefenseT\r
            endif\r
\r
            if not (pierce == 0.00) then //Changed from != to not == due to bug reported by BLOKKADE\r
                call BlzSetUnitArmor(udg_DamageEventTarget, BlzGetUnitArmor(udg_DamageEventTarget) + pierce)\r
            endif\r
\r
            if Damage.index.prevArmorT != udg_DamageEventArmorT then\r
                call BlzSetUnitIntegerField(udg_DamageEventTarget, UNIT_IF_ARMOR_TYPE, at)\r
            endif\r
            if Damage.index.prevDefenseT != udg_DamageEventDefenseT then\r
                call BlzSetUnitIntegerField(udg_DamageEventTarget, UNIT_IF_DEFENSE_TYPE, dt)\r
            endif\r
        endmethod\r
    endif\r
\r
    static if USE_EXTRA then\r
        private static method onAOEEnd takes nothing returns nothing\r
            call DamageTrigger.AOE.run()\r
            set udg_DamageEventAOE = 1\r
            set udg_DamageEventLevel = 1\r
            set udg_EnhancedDamageTarget = null\r
            set udg_AOEDamageSource = null\r
            call GroupClear(udg_DamageEventAOEGroup)\r
        endmethod\r
    endif\r
\r
    private static method afterDamage takes nothing returns nothing\r
        if udg_DamageEventDamageT != 0 and not (udg_DamageEventPrevAmt == 0.00) then\r
            call DamageTrigger.AFTER.run()\r
            set udg_DamageEventDamageT  = 0\r
            set udg_DamageEventPrevAmt  = 0.00\r
        endif\r
    endmethod\r
\r
    private method runDamagingEvents takes boolean natural returns boolean\r
\r
        static if USE_ARMOR_MOD then\r
            set this.armorType    = BlzGetUnitIntegerField(this.targetUnit, UNIT_IF_ARMOR_TYPE)\r
            set this.defenseType  = BlzGetUnitIntegerField(this.targetUnit, UNIT_IF_DEFENSE_TYPE)\r
            set this.prevArmorT   = this.armorType\r
            set this.prevDefenseT = this.defenseType\r
            set this.armorPierced = 0.00\r
        endif\r
\r
        set Damage.index = this\r
        call DamageTrigger.setGUIFromStruct(true)\r
\r
        call GroupAddUnit(recursionSources, udg_DamageEventSource)\r
        call GroupAddUnit(recursionTargets, udg_DamageEventTarget)\r
\r
        //! runtextmacro optional DAMAGE_EVENT_PRE_VARS_PLUGIN_01()\r
        //! runtextmacro optional DAMAGE_EVENT_PRE_VARS_PLUGIN_02()\r
        //! runtextmacro optional DAMAGE_EVENT_PRE_VARS_PLUGIN_03()\r
        //! runtextmacro optional DAMAGE_EVENT_PRE_VARS_PLUGIN_04()\r
        //! runtextmacro optional DAMAGE_EVENT_PRE_VARS_PLUGIN_05()\r
\r
        // Using not == instead of !=; the idea is to eliminate floating point bugs when two numbers are very close to 0,\r
        // because JASS uses a less-strict comparison for checking if a number is equal than when it is unequal.\r
        if not (udg_DamageEventAmount == 0.00) then\r
            set udg_DamageEventOverride = udg_DamageEventDamageT == 0\r
\r
            call DamageTrigger.MOD.run()\r
\r
            static if not USE_GUI then\r
                call DamageTrigger.setGUIFromStruct(false)\r
            endif\r
\r
            if natural then\r
                call BlzSetEventAttackType(this.attackType)\r
                call BlzSetEventDamageType(this.damageType)\r
                call BlzSetEventWeaponType(this.weaponType)\r
                call BlzSetEventDamage(udg_DamageEventAmount)\r
            endif\r
\r
            static if USE_ARMOR_MOD then\r
                call this.setArmor(false)\r
            endif\r
\r
            return false\r
        endif\r
        return true //return value is based on whether the event is a 0 damage event (true) or not (false).\r
    endmethod\r
\r
    private static method unfreeze takes nothing returns nothing\r
        local Damage i = damageStack\r
\r
        loop\r
            exitwhen i == 0\r
            set i = i - 1\r
            set i.stackRef.recursiveTrig.trigFrozen = false\r
            set i.stackRef.recursiveTrig.ownRecursiveDepth = 0\r
        endloop\r
\r
        call EnableTrigger(damagingTrigger)\r
        call EnableTrigger(damagedTrigger)\r
\r
        set recursiveCallbaksInProgress = false\r
        set damageStack = 0\r
        set prepped = 0\r
        set callbacksInProgress = false\r
        set recursiveCallbackDepth = 0\r
        call GroupClear(recursionSources)\r
        call GroupClear(recursionTargets)\r
\r
        //call BJDebugMsg("Cleared up the groups")\r
    endmethod\r
\r
    static method runAfterDamageEvents takes nothing returns nothing\r
        local Damage i = 0\r
        local integer exit\r
\r
        if nativeEventsCompleted then\r
            set nativeEventsCompleted = false\r
            call afterDamage()\r
        endif\r
\r
        if isNotNativeRecursiveDamage and not recursiveCallbaksInProgress then\r
            if damageStack != 0 then\r
                set recursiveCallbaksInProgress = true\r
                loop\r
                /*\r
                    Use two loops. The outer loop handles all normal event\r
                    execution, while the inner loop intelligently handles\r
                    recursive execution (when it's used).\r
                */\r
                    set recursiveCallbackDepth = recursiveCallbackDepth + 1\r
                    set exit = damageStack\r
                    loop\r
                        set prepped = i.stackRef\r
\r
                        if UnitAlive(prepped.targetUnit) then\r
\r
                            // We don't need to trigger \`damagingTrigger\` itself, so just call its handler directly.\r
                            call prepped.runDamagingEvents(false)\r
\r
                            if prepped.damage > 0.00 then\r
                                call DisableTrigger(damagingTrigger) // Disallow \`damagingTrigger\` because we only want \`damageTrigger\` to run.\r
                                call EnableTrigger(damagedTrigger)   // Re-enable \`damagedTrigger\` in case the user forgot to do so.\r
\r
                                set waitingForDamageEventToRun = true\r
\r
                                call UnitDamageTarget( /*\r
                                    */ prepped.sourceUnit, /*\r
                                    */ prepped.targetUnit, /*\r
                                    */ prepped.damage, /*\r
                                    */ prepped.isAttack, /*\r
                                    */ prepped.isRanged, /*\r
                                    */ prepped.attackType, /*\r
                                    */ prepped.damageType, /*\r
                                    */ prepped.weaponType /*\r
                                */ )\r
                            else\r
                                if udg_DamageEventDamageT != 0 then\r
                                    //No native events run at all in this case\r
                                    call DamageTrigger.DAMAGE.run()\r
                                endif\r
\r
                                if prepped.damage < 0.00 then\r
                                /*\r
                                    No need for BlzSetEventDamage/UnitDamageTarget here,\r
                                    because we can safely adjust the unit's life instead.\r
                                */\r
                                    call SetWidgetLife( /*\r
                                        */ prepped.targetUnit, /*\r
                                        */ GetWidgetLife(prepped.targetUnit) - prepped.damage /*\r
                                    */ )\r
                                endif\r
\r
                                static if USE_ARMOR_MOD then\r
                                    call prepped.setArmor(true)\r
                                endif\r
                            endif\r
                            call afterDamage()\r
                        endif\r
                        set i = i + 1\r
                        exitwhen i == exit\r
                    endloop\r
                    exitwhen i == damageStack\r
                endloop\r
            endif\r
            call unfreeze()\r
        endif\r
    endmethod\r
\r
    private static method failsafeClear takes nothing returns nothing\r
        static if USE_ARMOR_MOD then\r
            call Damage.index.setArmor(true)\r
        endif\r
        set isNotNativeRecursiveDamage = true\r
        set recursiveCallbaksInProgress = false\r
\r
        set waitingForDamageEventToRun = false\r
\r
        if udg_DamageEventDamageT != 0 then\r
            call DamageTrigger.DAMAGE.run()\r
            set nativeEventsCompleted = true\r
        endif\r
\r
        call runAfterDamageEvents()\r
    endmethod\r
\r
    static method operator enabled= takes boolean b returns nothing\r
        if b then\r
            if callbacksInProgress then\r
                call EnableTrigger(recursiveTrigger)\r
            else\r
                call EnableTrigger(damagingTrigger)\r
                call EnableTrigger(damagedTrigger)\r
            endif\r
        else\r
            if callbacksInProgress then\r
                call DisableTrigger(recursiveTrigger)\r
            else\r
                call DisableTrigger(damagingTrigger)\r
                call DisableTrigger(damagedTrigger)\r
            endif\r
        endif\r
    endmethod\r
\r
    static method operator enabled takes nothing returns boolean\r
        return IsTriggerEnabled(damagingTrigger)\r
    endmethod\r
\r
    private static boolean threadCompleted = false\r
\r
    private static method asyncCallbackSafeCallback takes nothing returns nothing\r
        if waitingForDamageEventToRun then\r
        /*\r
            This means that WarCraft 3 didn't run the DAMAGED event despite running the DAMAGING event.\r
        */\r
            call failsafeClear()\r
        else\r
            set isNotNativeRecursiveDamage = true\r
            set recursiveCallbaksInProgress = false\r
            call runAfterDamageEvents()\r
        endif\r
\r
        static if USE_EXTRA then\r
            call onAOEEnd()\r
        endif\r
\r
        set threadCompleted = true\r
    endmethod\r
\r
    private static method asyncCallback takes nothing returns nothing\r
        set callbacksInProgress = false\r
        set Damage.enabled = true\r
    /*\r
        Open a new thread in case of a thread crash during callback.\r
    */\r
        call ForForce(bj_FORCE_PLAYER[0], function thistype.asyncCallbackSafeCallback)\r
\r
        if not threadCompleted then\r
            //call BJDebugMsg("DamageEngine issue: thread crashed!")\r
            call unfreeze()\r
        else\r
            set threadCompleted = false\r
        endif\r
\r
        set Damage.count = 0\r
        set Damage.index = 0\r
        set timerStarted = false\r
\r
        //call BJDebugMsg("Timer wrapped up")\r
    endmethod\r
\r
    private method addRecursive takes nothing returns nothing\r
        local DamageTrigger currentIndex\r
\r
        if not (this.damage == 0.00) then\r
\r
            set currentIndex = DamageTrigger.eventIndex\r
\r
            set this.recursiveTrig = currentIndex\r
\r
            if not this.isCode then\r
            /*\r
                If the recursive damage trigger is executed, this can only\r
                mean that the user has manually dealt damage from a trigger.\r
                Hence flag the damage as being 'code' if they didn't already\r
                manually do this.\r
            */\r
                set this.isCode = true\r
                set this.userType = TYPE_CODE\r
            endif\r
\r
            set inception = inception or /*\r
                */ currentIndex.manualRecursionRequested\r
\r
            if recursiveCallbaksInProgress and /*\r
                */ IsUnitInGroup(this.sourceUnit, recursionSources) and /*\r
                */ IsUnitInGroup(this.targetUnit, recursionTargets) /*\r
            */ then\r
                if not inception then\r
                    set currentIndex.trigFrozen = true\r
\r
                elseif not currentIndex.trigFrozen then\r
                    \r
                    set currentIndex.manualRecursionRequested = true\r
\r
                    if currentIndex.ownRecursiveDepth < recursiveCallbackDepth then\r
\r
                        set currentIndex.ownRecursiveDepth = /*\r
                            */ currentIndex.ownRecursiveDepth + 1\r
\r
                        if currentIndex.ownRecursiveDepth >= MAX_RECURSIVE_TOLERANCE then\r
                            set currentIndex.trigFrozen = true\r
                        endif\r
                    endif\r
                endif\r
            endif\r
\r
            // push the reference to the top of the damage stack.\r
            set damageStack.stackRef = this\r
            set damageStack = damageStack + 1\r
\r
            //call BJDebugMsg("damageStack: " + I2S(damageStack) + " ownRecursiveDepth: " + I2S(currentIndex.ownRecursiveDepth) + " recursiveCallbackDepth: " + I2S(recursiveCallbackDepth))\r
        endif\r
        set inception = false\r
    endmethod\r
\r
    private static method clearNexts takes nothing returns nothing\r
        set udg_NextDamageIsAttack = false\r
        set udg_NextDamageType = 0\r
        set udg_NextDamageWeaponT = 0\r
\r
        static if USE_MELEE_RANGE then\r
            set udg_NextDamageIsMelee = false\r
            set udg_NextDamageIsRanged = false\r
        endif\r
    endmethod\r
\r
    static method create takes /*\r
        */ unit src, /*\r
        */ unit tgt, /*\r
        */ real amt, /*\r
        */ boolean isAttack, /*\r
        */ attacktype at, /*\r
        */ damagetype dt, /*\r
        */ weapontype wt /*\r
    */ returns Damage\r
        local Damage d = Damage.count + 1\r
        set Damage.count = d\r
        \r
        set d.sourceUnit = src\r
        set d.targetUnit = tgt\r
        set d.damage = amt\r
        set d.prevAmt = amt\r
\r
        set d.damageType = dt\r
        set d.attackType = at\r
        set d.weaponType = wt\r
\r
        set d.isAttack = udg_NextDamageIsAttack or isAttack\r
        set d.isSpell = d.attackType == null and not d.isAttack\r
        return d\r
    endmethod\r
\r
    private static method createFromEvent takes nothing returns Damage\r
        local Damage d = thistype.create( /*\r
            */ GetEventDamageSource(), /*\r
            */ GetTriggerUnit(), /*\r
            */ GetEventDamage(), /*\r
            */ BlzGetEventIsAttack(), /*\r
            */ BlzGetEventAttackType(), /*\r
            */ BlzGetEventDamageType(), /*\r
            */ BlzGetEventWeaponType() /*\r
        */ )\r
\r
        set d.isCode = udg_NextDamageType != 0 or /*\r
            */ udg_NextDamageIsAttack or /*\r
            */ udg_NextDamageIsRanged or /*\r
            */ udg_NextDamageIsMelee or /*\r
            */ d.damageType == DAMAGE_TYPE_MIND or /*\r
            */ udg_NextDamageWeaponT != 0 or /*\r
            */ (d.damageType == DAMAGE_TYPE_UNKNOWN and not (d.damage == 0.00))\r
\r
        if d.isCode then\r
            if udg_NextDamageType != 0 then\r
                set d.userType = udg_NextDamageType\r
            else\r
                set d.userType = TYPE_CODE\r
            endif\r
\r
            static if USE_MELEE_RANGE then\r
                set d.isMelee = udg_NextDamageIsMelee\r
                set d.isRanged = udg_NextDamageIsRanged\r
            endif\r
\r
            set d.eFilter = FILTER_CODE\r
\r
            if udg_NextDamageWeaponT != 0 then\r
                set d.weaponType = ConvertWeaponType(udg_NextDamageWeaponT)\r
                set udg_NextDamageWeaponT = 0\r
            endif\r
        else\r
            set d.userType = 0\r
\r
            if d.damageType == DAMAGE_TYPE_NORMAL and d.isAttack then\r
\r
                // Added in version 5.A in order to allow an optional external \r
                // Attack Indexer system to reset the event weapon type to normal.\r
                //! runtextmacro optional ATTACK_INDEXER_ADJUSTMENTS()\r
\r
                static if USE_MELEE_RANGE then\r
                    set d.isMelee = IsUnitType(d.sourceUnit, UNIT_TYPE_MELEE_ATTACKER)\r
                    set d.isRanged = IsUnitType(d.sourceUnit, UNIT_TYPE_RANGED_ATTACKER)\r
\r
                    if d.isMelee and d.isRanged then\r
                        // Melee units always play a sound when damaging in WC3, \r
                        // so this is an easy check.\r
                        set d.isMelee = d.weaponType != null\r
\r
                        // In the case where a unit is both ranged and melee,\r
                        // the ranged attack plays no sound.\r
                        set d.isRanged = not d.isMelee\r
                    endif\r
\r
                    if d.isMelee then\r
                        set d.eFilter = FILTER_MELEE\r
                    elseif d.isRanged then\r
                        set d.eFilter = FILTER_RANGED\r
                    else\r
                        set d.eFilter = FILTER_ATTACK\r
                    endif\r
                else\r
                    set d.eFilter = FILTER_ATTACK\r
                endif\r
            else\r
                if d.isSpell then\r
                    set d.eFilter = FILTER_SPELL\r
                else\r
                    set d.eFilter = FILTER_OTHER\r
                endif\r
\r
                static if USE_MELEE_RANGE then\r
                    // Spells are neither melee nor ranged.\r
                    set d.isMelee = false\r
                    set d.isRanged = false\r
                endif\r
            endif\r
        endif\r
        call clearNexts()\r
        return d\r
    endmethod\r
\r
    private static method onRecursiveDamageCallback takes nothing returns boolean\r
        local Damage d  = Damage.createFromEvent()\r
        call d.addRecursive()\r
        call BlzSetEventDamage(0.00)\r
        return false\r
    endmethod\r
\r
    private static method onDamagingCallback takes nothing returns boolean\r
        local Damage d = Damage.createFromEvent()\r
\r
        //call BJDebugMsg("Pre-damage event running for " + GetUnitName(GetTriggerUnit()))\r
\r
        if timerStarted then\r
            if waitingForDamageEventToRun then\r
                //WarCraft 3 didn't run the DAMAGED event despite running the DAMAGING event.\r
\r
                if d.damageType == DAMAGE_TYPE_SPIRIT_LINK or /*\r
                    */ d.damageType == DAMAGE_TYPE_DEFENSIVE or /*\r
                    */ d.damageType == DAMAGE_TYPE_PLANT /*\r
                */ then\r
                    set waitingForDamageEventToRun = false\r
                    set lastInstance = Damage.index\r
                    set isNotNativeRecursiveDamage = false\r
                else\r
                    call failsafeClear() //Not an overlapping event - just wrap it up\r
                endif\r
            else\r
                call runAfterDamageEvents() //wrap up any previous damage index\r
            endif\r
\r
            static if USE_EXTRA then\r
                if d.sourceUnit != udg_AOEDamageSource then\r
\r
                    call onAOEEnd()\r
                    set udg_AOEDamageSource = d.sourceUnit\r
                    set udg_EnhancedDamageTarget = d.targetUnit\r
\r
                elseif d.targetUnit == udg_EnhancedDamageTarget then\r
\r
                    set udg_DamageEventLevel= udg_DamageEventLevel + 1\r
\r
                elseif not IsUnitInGroup(d.targetUnit, udg_DamageEventAOEGroup) then\r
                    set udg_DamageEventAOE  = udg_DamageEventAOE + 1\r
                endif\r
            endif\r
        else\r
            call TimerStart(async, 0.00, false, function Damage.asyncCallback)\r
            set timerStarted = true\r
\r
            static if USE_EXTRA then\r
                set udg_AOEDamageSource     = d.sourceUnit\r
                set udg_EnhancedDamageTarget= d.targetUnit\r
            endif\r
        endif\r
\r
        static if USE_EXTRA then\r
            call GroupAddUnit(udg_DamageEventAOEGroup, d.targetUnit)\r
        endif\r
\r
        if d.runDamagingEvents(true) then\r
            call DamageTrigger.ZERO.run()\r
            set isNotNativeRecursiveDamage = true\r
            call runAfterDamageEvents()\r
        endif\r
\r
        set waitingForDamageEventToRun = lastInstance == 0 or /*\r
            */ attacksImmune[udg_DamageEventAttackT] or /*\r
            */ damagesImmune[udg_DamageEventDamageT] or /*\r
            */ not IsUnitType(udg_DamageEventTarget, UNIT_TYPE_MAGIC_IMMUNE)\r
\r
        return false\r
    endmethod\r
\r
    private static method onDamagedCallback takes nothing returns boolean\r
        local real r = GetEventDamage()\r
        local Damage d = Damage.index\r
\r
        //call BJDebugMsg("Second damage event running for " + GetUnitName(GetTriggerUnit()))\r
\r
        if prepped > 0 then\r
            set prepped = 0\r
        elseif callbacksInProgress or d.prevAmt == 0.00 then\r
            return false\r
        elseif waitingForDamageEventToRun then\r
            set waitingForDamageEventToRun = false\r
        else\r
        /*\r
            This should only happen for native recursive WarCraft 3 damage\r
            such as Spirit Link, Thorns Aura, or Spiked Carapace / Barricades.\r
        */    \r
            call afterDamage()\r
            set Damage.index = lastInstance\r
            set lastInstance = 0\r
            set d = Damage.index\r
\r
        /*\r
            Since the native recursive damage has now wrapped up, we can resume\r
            handling events as normal at this point. This means that the original\r
            target that the DAMAGING event was triggered for is now finally getting\r
            its DAMAGED event.\r
        */\r
            set isNotNativeRecursiveDamage = true\r
\r
            call DamageTrigger.setGUIFromStruct(true)\r
        endif\r
\r
        static if USE_ARMOR_MOD then\r
            call d.setArmor(true)\r
        endif\r
\r
        static if USE_SCALING then\r
            if not (udg_DamageEventAmount == 0.00) and not (r == 0.00) then\r
                set udg_DamageScalingWC3 = r / udg_DamageEventAmount\r
            elseif udg_DamageEventAmount > 0.00 then\r
                set udg_DamageScalingWC3 = 0.00\r
            else\r
                set udg_DamageScalingWC3 = 1.00\r
                if udg_DamageEventPrevAmt == 0.00 then\r
                    set udg_DamageScalingUser = 0.00\r
                else\r
                    set udg_DamageScalingUser = /*\r
                        */ udg_DamageEventAmount / udg_DamageEventPrevAmt\r
                endif\r
            endif\r
        endif\r
        set udg_DamageEventAmount = r\r
        set d.damage = r\r
\r
        //! runtextmacro optional DAMAGE_EVENT_VARS_PLUGIN_GDD()\r
        //! runtextmacro optional DAMAGE_EVENT_VARS_PLUGIN_PDD()\r
        //! runtextmacro optional DAMAGE_EVENT_VARS_PLUGIN_01()\r
        //! runtextmacro optional DAMAGE_EVENT_VARS_PLUGIN_02()\r
        //! runtextmacro optional DAMAGE_EVENT_VARS_PLUGIN_03()\r
        //! runtextmacro optional DAMAGE_EVENT_VARS_PLUGIN_04()\r
        //! runtextmacro optional DAMAGE_EVENT_VARS_PLUGIN_05()\r
\r
        if udg_DamageEventAmount > 0.00 then\r
\r
            call DamageTrigger.SHIELD.run()\r
\r
            static if not USE_GUI then\r
                set udg_DamageEventAmount = d.damage\r
            endif\r
\r
            static if USE_LETHAL then\r
                if atLeastOneLethalDamageEventRegistered or udg_DamageEventType < 0 then\r
                    set udg_LethalDamageHP = /*\r
                        */ GetWidgetLife(udg_DamageEventTarget) - udg_DamageEventAmount\r
\r
                    if udg_LethalDamageHP <= DEATH_VAL then\r
                        if atLeastOneLethalDamageEventRegistered then\r
                            call DamageTrigger.LETHAL.run()\r
\r
                            set udg_DamageEventAmount = /*\r
                                */ GetWidgetLife(udg_DamageEventTarget) - udg_LethalDamageHP\r
                            set d.damage = udg_DamageEventAmount\r
                        endif\r
                        if udg_DamageEventType < 0 and /*\r
                            */ udg_LethalDamageHP <= DEATH_VAL /*\r
                        */ then\r
                            call SetUnitExploded(udg_DamageEventTarget, true)\r
                        endif\r
                    endif\r
                endif\r
            endif\r
\r
            static if USE_SCALING then\r
                if udg_DamageEventPrevAmt == 0.00 or /*\r
                    */ udg_DamageScalingWC3 == 0.00 /*\r
                */ then\r
                    set udg_DamageScalingUser = 0.00\r
                else\r
                    set udg_DamageScalingUser = /*\r
                        */ udg_DamageEventAmount / udg_DamageEventPrevAmt / udg_DamageScalingWC3\r
                endif\r
            endif\r
        endif\r
\r
        if udg_DamageEventDamageT != 0 then\r
            call DamageTrigger.DAMAGE.run()\r
        endif\r
\r
        call BlzSetEventDamage(udg_DamageEventAmount)\r
\r
        set nativeEventsCompleted = true\r
\r
        if udg_DamageEventAmount == 0.00 then\r
            call runAfterDamageEvents()\r
        endif\r
\r
        // This return statement was needed years ago to avoid potential crashes on Mac.\r
        // I am not sure if that's still a thing.\r
        return false\r
    endmethod\r
\r
    static method apply takes /*\r
        */ unit src, /*\r
        */ unit tgt, /*\r
        */ real amt, /*\r
        */ boolean a, /*\r
        */ boolean r, /*\r
        */ attacktype at, /*\r
        */ damagetype dt, /*\r
        */ weapontype wt /*\r
    */ returns Damage\r
        local Damage d\r
\r
        if udg_NextDamageType == 0 then\r
           set udg_NextDamageType = TYPE_CODE\r
        endif\r
\r
        if callbacksInProgress then\r
            set d = create(src, tgt, amt, a, at, dt, wt)\r
            set d.isCode = true\r
            set d.eFilter = FILTER_CODE\r
\r
            set d.userType = udg_NextDamageType\r
\r
            static if USE_MELEE_RANGE then\r
                if not d.isSpell then\r
                    set d.isRanged = udg_NextDamageIsRanged or r\r
                    set d.isMelee  = not d.isRanged\r
                endif\r
            endif\r
\r
            call d.addRecursive()\r
        else\r
            call UnitDamageTarget(src, tgt, amt, a, r, at, dt, wt)\r
\r
            set d = Damage.index\r
\r
            call runAfterDamageEvents()\r
        endif\r
\r
        call clearNexts()\r
\r
        return d\r
    endmethod\r
\r
    static method applySpell takes /*\r
        */ unit src, /*\r
        */ unit tgt, /*\r
        */ real amt, /*\r
        */ damagetype dt /*\r
    */ returns Damage\r
        return apply(src, tgt, amt, false, false, null, dt, null)\r
    endmethod\r
\r
    static method applyAttack takes /*\r
        */ unit src, /*\r
        */ unit tgt, /*\r
        */ real amt, /*\r
        */ boolean ranged, /*\r
        */ attacktype at, /*\r
        */ weapontype wt /*\r
    */ returns Damage\r
        return apply(src, tgt, amt, true, ranged, at, DAMAGE_TYPE_NORMAL, wt)\r
    endmethod\r
\r
/*\r
    This part is the most critical to get things kicked off. All the code we've seen up until now\r
    is related to event handling, trigger assignment, edge cases, etc. But it's the following that\r
    is really quite esesntial for any damage engine - not just this one.\r
*/\r
    private static method onInit takes nothing returns nothing\r
        set async = CreateTimer()\r
\r
        set recursionSources = CreateGroup()\r
        set recursionTargets = CreateGroup()\r
\r
        set damagingTrigger  = CreateTrigger()\r
        set damagedTrigger   = CreateTrigger()\r
        set recursiveTrigger = CreateTrigger() //Moved from globals block as per request of user Ricola3D\r
\r
        call TriggerRegisterAnyUnitEventBJ(damagingTrigger, EVENT_PLAYER_UNIT_DAMAGING)\r
        call TriggerAddCondition(damagingTrigger, Filter(function Damage.onDamagingCallback))\r
\r
        call TriggerRegisterAnyUnitEventBJ(damagedTrigger, EVENT_PLAYER_UNIT_DAMAGED)\r
        call TriggerAddCondition(damagedTrigger, Filter(function Damage.onDamagedCallback))\r
\r
        //For recursion\r
        call TriggerRegisterAnyUnitEventBJ(recursiveTrigger, EVENT_PLAYER_UNIT_DAMAGING)\r
        call TriggerAddCondition(recursiveTrigger, Filter(function Damage.onRecursiveDamageCallback))\r
        call DisableTrigger(recursiveTrigger) //starts disabled. Will be enabled during recursive event handling.\r
\r
    /*\r
        For preventing Thorns/Defensive glitch.\r
        Data gathered from https://www.hiveworkshop.com/threads/repo-in-progress-mapping-damage-types-to-their-abilities.316271/\r
    */        \r
        set attacksImmune[0]  = false //ATTACK_TYPE_NORMAL\r
        set attacksImmune[1]  = true  //ATTACK_TYPE_MELEE\r
        set attacksImmune[2]  = true  //ATTACK_TYPE_PIERCE\r
        set attacksImmune[3]  = true  //ATTACK_TYPE_SIEGE\r
        set attacksImmune[4]  = false //ATTACK_TYPE_MAGIC\r
        set attacksImmune[5]  = true  //ATTACK_TYPE_CHAOS\r
        set attacksImmune[6]  = true  //ATTACK_TYPE_HERO\r
\r
        set damagesImmune[0]  = true  //DAMAGE_TYPE_UNKNOWN\r
        set damagesImmune[4]  = true  //DAMAGE_TYPE_NORMAL\r
        set damagesImmune[5]  = true  //DAMAGE_TYPE_ENHANCED\r
        set damagesImmune[8]  = false //DAMAGE_TYPE_FIRE\r
        set damagesImmune[9]  = false //DAMAGE_TYPE_COLD\r
        set damagesImmune[10] = false //DAMAGE_TYPE_LIGHTNING\r
        set damagesImmune[11] = true  //DAMAGE_TYPE_POISON\r
        set damagesImmune[12] = true  //DAMAGE_TYPE_DISEASE\r
        set damagesImmune[13] = false //DAMAGE_TYPE_DIVINE\r
        set damagesImmune[14] = false //DAMAGE_TYPE_MAGIC\r
        set damagesImmune[15] = false //DAMAGE_TYPE_SONIC\r
        set damagesImmune[16] = true  //DAMAGE_TYPE_ACID\r
        set damagesImmune[17] = false //DAMAGE_TYPE_FORCE\r
        set damagesImmune[18] = false //DAMAGE_TYPE_DEATH\r
        set damagesImmune[19] = false //DAMAGE_TYPE_MIND\r
        set damagesImmune[20] = false //DAMAGE_TYPE_PLANT\r
        set damagesImmune[21] = false //DAMAGE_TYPE_DEFENSIVE\r
        set damagesImmune[22] = true  //DAMAGE_TYPE_DEMOLITION\r
        set damagesImmune[23] = true  //DAMAGE_TYPE_SLOW_POISON\r
        set damagesImmune[24] = false //DAMAGE_TYPE_SPIRIT_LINK\r
        set damagesImmune[25] = false //DAMAGE_TYPE_SHADOW_STRIKE\r
        set damagesImmune[26] = true  //DAMAGE_TYPE_UNIVERSAL\r
    endmethod\r
\r
    //! runtextmacro optional DAMAGE_EVENT_STRUCT_PLUGIN_DMGPKG()\r
    //! runtextmacro optional DAMAGE_EVENT_STRUCT_PLUGIN_01()\r
    //! runtextmacro optional DAMAGE_EVENT_STRUCT_PLUGIN_02()\r
    //! runtextmacro optional DAMAGE_EVENT_STRUCT_PLUGIN_03()\r
    //! runtextmacro optional DAMAGE_EVENT_STRUCT_PLUGIN_04()\r
    //! runtextmacro optional DAMAGE_EVENT_STRUCT_PLUGIN_05()\r
\r
endstruct\r
\r
// Called from the GUI configuration trigger once the assignments are in place.\r
public function DebugStr takes nothing returns nothing\r
    local integer i = 0\r
    loop\r
        set udg_CONVERTED_ATTACK_TYPE[i] = ConvertAttackType(i)\r
        exitwhen i == 6\r
        set i = i + 1\r
    endloop\r
\r
    set i = 0\r
    loop\r
        set udg_CONVERTED_DAMAGE_TYPE[i] = ConvertDamageType(i)\r
        exitwhen i == 26\r
        set i = i + 1\r
    endloop\r
\r
    set udg_AttackTypeDebugStr[0]  = "SPELLS"   //ATTACK_TYPE_NORMAL in JASS\r
    set udg_AttackTypeDebugStr[1]  = "NORMAL"   //ATTACK_TYPE_MELEE in JASS\r
    set udg_AttackTypeDebugStr[2]  = "PIERCE"\r
    set udg_AttackTypeDebugStr[3]  = "SIEGE"\r
    set udg_AttackTypeDebugStr[4]  = "MAGIC"\r
    set udg_AttackTypeDebugStr[5]  = "CHAOS"\r
    set udg_AttackTypeDebugStr[6]  = "HERO"\r
    set udg_DamageTypeDebugStr[0]  = "UNKNOWN"\r
    set udg_DamageTypeDebugStr[4]  = "NORMAL"\r
    set udg_DamageTypeDebugStr[5]  = "ENHANCED"\r
    set udg_DamageTypeDebugStr[8]  = "FIRE"\r
    set udg_DamageTypeDebugStr[9]  = "COLD"\r
    set udg_DamageTypeDebugStr[10] = "LIGHTNING"\r
    set udg_DamageTypeDebugStr[11] = "POISON"\r
    set udg_DamageTypeDebugStr[12] = "DISEASE"\r
    set udg_DamageTypeDebugStr[13] = "DIVINE"\r
    set udg_DamageTypeDebugStr[14] = "MAGIC"\r
    set udg_DamageTypeDebugStr[15] = "SONIC"\r
    set udg_DamageTypeDebugStr[16] = "ACID"\r
    set udg_DamageTypeDebugStr[17] = "FORCE"\r
    set udg_DamageTypeDebugStr[18] = "DEATH"\r
    set udg_DamageTypeDebugStr[19] = "MIND"\r
    set udg_DamageTypeDebugStr[20] = "PLANT"\r
    set udg_DamageTypeDebugStr[21] = "DEFENSIVE"\r
    set udg_DamageTypeDebugStr[22] = "DEMOLITION"\r
    set udg_DamageTypeDebugStr[23] = "SLOW_POISON"\r
    set udg_DamageTypeDebugStr[24] = "SPIRIT_LINK"\r
    set udg_DamageTypeDebugStr[25] = "SHADOW_STRIKE"\r
    set udg_DamageTypeDebugStr[26] = "UNIVERSAL"\r
    set udg_WeaponTypeDebugStr[0]  = "NONE"    //WEAPON_TYPE_WHOKNOWS in JASS\r
    set udg_WeaponTypeDebugStr[1]  = "METAL_LIGHT_CHOP"\r
    set udg_WeaponTypeDebugStr[2]  = "METAL_MEDIUM_CHOP"\r
    set udg_WeaponTypeDebugStr[3]  = "METAL_HEAVY_CHOP"\r
    set udg_WeaponTypeDebugStr[4]  = "METAL_LIGHT_SLICE"\r
    set udg_WeaponTypeDebugStr[5]  = "METAL_MEDIUM_SLICE"\r
    set udg_WeaponTypeDebugStr[6]  = "METAL_HEAVY_SLICE"\r
    set udg_WeaponTypeDebugStr[7]  = "METAL_MEDIUM_BASH"\r
    set udg_WeaponTypeDebugStr[8]  = "METAL_HEAVY_BASH"\r
    set udg_WeaponTypeDebugStr[9]  = "METAL_MEDIUM_STAB"\r
    set udg_WeaponTypeDebugStr[10] = "METAL_HEAVY_STAB"\r
    set udg_WeaponTypeDebugStr[11] = "WOOD_LIGHT_SLICE"\r
    set udg_WeaponTypeDebugStr[12] = "WOOD_MEDIUM_SLICE"\r
    set udg_WeaponTypeDebugStr[13] = "WOOD_HEAVY_SLICE"\r
    set udg_WeaponTypeDebugStr[14] = "WOOD_LIGHT_BASH"\r
    set udg_WeaponTypeDebugStr[15] = "WOOD_MEDIUM_BASH"\r
    set udg_WeaponTypeDebugStr[16] = "WOOD_HEAVY_BASH"\r
    set udg_WeaponTypeDebugStr[17] = "WOOD_LIGHT_STAB"\r
    set udg_WeaponTypeDebugStr[18] = "WOOD_MEDIUM_STAB"\r
    set udg_WeaponTypeDebugStr[19] = "CLAW_LIGHT_SLICE"\r
    set udg_WeaponTypeDebugStr[20] = "CLAW_MEDIUM_SLICE"\r
    set udg_WeaponTypeDebugStr[21] = "CLAW_HEAVY_SLICE"\r
    set udg_WeaponTypeDebugStr[22] = "AXE_MEDIUM_CHOP"\r
    set udg_WeaponTypeDebugStr[23] = "ROCK_HEAVY_BASH"\r
    set udg_DefenseTypeDebugStr[0] = "LIGHT"\r
    set udg_DefenseTypeDebugStr[1] = "MEDIUM"\r
    set udg_DefenseTypeDebugStr[2] = "HEAVY"\r
    set udg_DefenseTypeDebugStr[3] = "FORTIFIED"\r
    set udg_DefenseTypeDebugStr[4] = "NORMAL"   //Typically deals flat damage to all armor types\r
    set udg_DefenseTypeDebugStr[5] = "HERO"\r
    set udg_DefenseTypeDebugStr[6] = "DIVINE"\r
    set udg_DefenseTypeDebugStr[7] = "UNARMORED"\r
    set udg_ArmorTypeDebugStr[0]   = "NONE"      //ARMOR_TYPE_WHOKNOWS in JASS, added in 1.31\r
    set udg_ArmorTypeDebugStr[1]   = "FLESH"\r
    set udg_ArmorTypeDebugStr[2]   = "METAL"\r
    set udg_ArmorTypeDebugStr[3]   = "WOOD"\r
    set udg_ArmorTypeDebugStr[4]   = "ETHEREAL"\r
    set udg_ArmorTypeDebugStr[5]   = "STONE"\r
    \r
    // Added 25 July 2017 to allow detection of things like Bash or Pulverize or AOE spread\r
    set udg_DamageEventAOE = 1\r
    set udg_DamageEventLevel = 1\r
/*\r
    In-game World Editor doesn't allow Attack Type and Damage Type comparisons.\r
    Therefore, I need to code them as integers into GUI\r
*/\r
    set udg_ATTACK_TYPE_SPELLS = 0\r
    set udg_ATTACK_TYPE_NORMAL = 1\r
    set udg_ATTACK_TYPE_PIERCE = 2\r
    set udg_ATTACK_TYPE_SIEGE = 3\r
    set udg_ATTACK_TYPE_MAGIC = 4\r
    set udg_ATTACK_TYPE_CHAOS = 5\r
    set udg_ATTACK_TYPE_HERO = 6\r
    // -\r
    set udg_DAMAGE_TYPE_UNKNOWN = 0\r
    set udg_DAMAGE_TYPE_NORMAL = 4\r
    set udg_DAMAGE_TYPE_ENHANCED = 5\r
    set udg_DAMAGE_TYPE_FIRE = 8\r
    set udg_DAMAGE_TYPE_COLD = 9\r
    set udg_DAMAGE_TYPE_LIGHTNING = 10\r
    set udg_DAMAGE_TYPE_POISON = 11\r
    set udg_DAMAGE_TYPE_DISEASE = 12\r
    set udg_DAMAGE_TYPE_DIVINE = 13\r
    set udg_DAMAGE_TYPE_MAGIC = 14\r
    set udg_DAMAGE_TYPE_SONIC = 15\r
    set udg_DAMAGE_TYPE_ACID = 16\r
    set udg_DAMAGE_TYPE_FORCE = 17\r
    set udg_DAMAGE_TYPE_DEATH = 18\r
    set udg_DAMAGE_TYPE_MIND = 19\r
    set udg_DAMAGE_TYPE_PLANT = 20\r
    set udg_DAMAGE_TYPE_DEFENSIVE = 21\r
    set udg_DAMAGE_TYPE_DEMOLITION = 22\r
    set udg_DAMAGE_TYPE_SLOW_POISON = 23\r
    set udg_DAMAGE_TYPE_SPIRIT_LINK = 24\r
    set udg_DAMAGE_TYPE_SHADOW_STRIKE = 25\r
    set udg_DAMAGE_TYPE_UNIVERSAL = 26\r
    \r
/*\r
    The below variables don't affect damage amount, but do affect the sound played\r
    They also give important information about the type of attack used.\r
    They can differentiate between ranged and melee for units who are both\r
*/    \r
    \r
    set udg_WEAPON_TYPE_NONE = 0\r
\r
    // Metal Light/Medium/Heavy\r
    set udg_WEAPON_TYPE_ML_CHOP = 1\r
    set udg_WEAPON_TYPE_MM_CHOP = 2\r
    set udg_WEAPON_TYPE_MH_CHOP = 3\r
    set udg_WEAPON_TYPE_ML_SLICE = 4\r
    set udg_WEAPON_TYPE_MM_SLICE = 5\r
    set udg_WEAPON_TYPE_MH_SLICE = 6\r
    set udg_WEAPON_TYPE_MM_BASH = 7\r
    set udg_WEAPON_TYPE_MH_BASH = 8\r
    set udg_WEAPON_TYPE_MM_STAB = 9\r
    set udg_WEAPON_TYPE_MH_STAB = 10\r
\r
    // Wood Light/Medium/Heavy\r
    set udg_WEAPON_TYPE_WL_SLICE = 11\r
    set udg_WEAPON_TYPE_WM_SLICE = 12\r
    set udg_WEAPON_TYPE_WH_SLICE = 13\r
    set udg_WEAPON_TYPE_WL_BASH = 14\r
    set udg_WEAPON_TYPE_WM_BASH = 15\r
    set udg_WEAPON_TYPE_WH_BASH = 16\r
    set udg_WEAPON_TYPE_WL_STAB = 17\r
    set udg_WEAPON_TYPE_WM_STAB = 18\r
\r
    // Claw Light/Medium/Heavy\r
    set udg_WEAPON_TYPE_CL_SLICE = 19\r
    set udg_WEAPON_TYPE_CM_SLICE = 20\r
    set udg_WEAPON_TYPE_CH_SLICE = 21\r
\r
    // Axe Medium\r
    set udg_WEAPON_TYPE_AM_CHOP = 22\r
\r
    // Rock Heavy\r
    set udg_WEAPON_TYPE_RH_BASH = 23\r
\r
/*\r
    Since GUI still doesn't provide Defense Type and Armor Types,\r
    I needed to include the below:\r
*/\r
    set udg_ARMOR_TYPE_NONE = 0\r
    set udg_ARMOR_TYPE_FLESH = 1\r
    set udg_ARMOR_TYPE_METAL = 2\r
    set udg_ARMOR_TYPE_WOOD = 3\r
    set udg_ARMOR_TYPE_ETHEREAL = 4\r
    set udg_ARMOR_TYPE_STONE = 5\r
\r
    set udg_DEFENSE_TYPE_LIGHT = 0\r
    set udg_DEFENSE_TYPE_MEDIUM = 1\r
    set udg_DEFENSE_TYPE_HEAVY = 2\r
    set udg_DEFENSE_TYPE_FORTIFIED = 3\r
    set udg_DEFENSE_TYPE_NORMAL = 4\r
    set udg_DEFENSE_TYPE_HERO = 5\r
    set udg_DEFENSE_TYPE_DIVINE = 6\r
    set udg_DEFENSE_TYPE_UNARMORED = 7\r
\r
/*\r
    The remaining stuff is an ugly 'optimization' that I did a long\r
    time ago, thinking that it would improve performance for GUI users\r
    by not having so many different triggerconditions evaluating per\r
    damage event. I am not sure if it even worked; in Lua it might\r
    perform worse, but in vJass it remains to be tested.\r
*/\r
\r
    set udg_UNIT_CLASS_HERO = 0\r
    set udg_UNIT_CLASS_DEAD = 1\r
    set udg_UNIT_CLASS_STRUCTURE = 2\r
\r
    set udg_UNIT_CLASS_FLYING = 3\r
    set udg_UNIT_CLASS_GROUND = 4\r
\r
    set udg_UNIT_CLASS_ATTACKS_FLYING = 5\r
    set udg_UNIT_CLASS_ATTACKS_GROUND = 6\r
\r
    set udg_UNIT_CLASS_MELEE = 7\r
    set udg_UNIT_CLASS_RANGED = 8\r
\r
    set udg_UNIT_CLASS_GIANT = 9\r
    set udg_UNIT_CLASS_SUMMONED = 10\r
    set udg_UNIT_CLASS_STUNNED = 11\r
    set udg_UNIT_CLASS_PLAGUED = 12\r
    set udg_UNIT_CLASS_SNARED = 13\r
\r
    set udg_UNIT_CLASS_UNDEAD = 14\r
    set udg_UNIT_CLASS_MECHANICAL = 15\r
    set udg_UNIT_CLASS_PEON = 16\r
    set udg_UNIT_CLASS_SAPPER = 17\r
    set udg_UNIT_CLASS_TOWNHALL = 18\r
    set udg_UNIT_CLASS_ANCIENT = 19\r
\r
    set udg_UNIT_CLASS_TAUREN = 20\r
    set udg_UNIT_CLASS_POISONED = 21\r
    set udg_UNIT_CLASS_POLYMORPHED = 22\r
    set udg_UNIT_CLASS_SLEEPING = 23\r
    set udg_UNIT_CLASS_RESISTANT = 24\r
    set udg_UNIT_CLASS_ETHEREAL = 25\r
    set udg_UNIT_CLASS_MAGIC_IMMUNE = 26\r
\r
    set udg_DamageFilterAttackT = -1\r
    set udg_DamageFilterDamageT = -1\r
    set udg_DamageFilterSourceC = -1\r
    set udg_DamageFilterTargetC = -1\r
    set udg_DamageFilterRunChance = 1.00\r
endfunction\r
\r
public function RegisterFromHook takes /*\r
    */ trigger whichTrig, /*\r
    */ string var, /*\r
    */ limitop op, /*\r
    */ real value /*\r
*/ returns nothing\r
    call DamageTrigger.registerVerbose(whichTrig, var, value, true, GetHandleId(op))\r
endfunction\r
hook TriggerRegisterVariableEvent RegisterFromHook\r
\r
function TriggerRegisterDamageEngineEx takes /*\r
    */ trigger whichTrig, /*\r
    */ string eventName, /*\r
    */ real value, /*\r
    */ integer opId /*\r
*/ returns DamageTrigger\r
    return DamageTrigger.registerVerbose( /*\r
        */ whichTrig, /*\r
        */ DamageTrigger.getVerboseStr(eventName), /*\r
        */ value, /*\r
        */ false, /*\r
        */ opId /*\r
    */ )\r
endfunction\r
\r
function TriggerRegisterDamageEngine takes /*\r
    */ trigger whichTrig, /*\r
    */ string eventName, /*\r
    */ real value /*\r
*/ returns DamageTrigger\r
    return DamageTrigger.registerTrigger(whichTrig, eventName, value)\r
endfunction\r
\r
function RegisterDamageEngineEx takes /*\r
    */ code callback, /*\r
    */ string eventName, /*\r
    */ real value, /*\r
    */ integer opId /*\r
*/ returns DamageTrigger\r
    return TriggerRegisterDamageEngineEx(DamageTrigger[callback], eventName, value, opId)\r
endfunction\r
\r
//Similar to TriggerRegisterDamageEvent, but takes code instead of trigger as the first argument.\r
function RegisterDamageEngine takes /*\r
    */ code callback, /*\r
    */ string eventName, /*\r
    */ real value /*\r
*/ returns DamageTrigger\r
    return RegisterDamageEngineEx(callback, eventName, value, FILTER_OTHER)\r
endfunction\r
\r
/*\r
    The below macros are for GUI to tap into more powerful vJass event filtering:\r
*/\r
\r
//! textmacro DAMAGE_TRIGGER_CONFIG\r
    if not DamageTrigger.eventIndex.configured then\r
//! endtextmacro\r
\r
//! textmacro DAMAGE_TRIGGER_CONFIG_END\r
        call DamageTrigger.eventIndex.configure()\r
    endif\r
    if not DamageTrigger.eventIndex.checkConfig() then\r
        return\r
    endif\r
//! endtextmacro\r
\r
endlibrary\r
`,xg=`//! zinc\r
\r
library RetroFade {\r
/*\r
 *  The current fade-functionality is very primitive at the moment.  If you have dynamic fog in your\r
 *  map that changes sometimes, I don't recommend this library for you.\r
 */\r
    constant real\r
\r
        DURATION                = 2.00      ,\r
        MAX_DISTANCE            = 1000.0    ,   /* Players whose cameras are out of this range will not see the fog fade */\r
        FLICKER_MAGNITUDE       = 300.0     ;   /* Factors between Z-End + this & Z-End - this */\r
\r
    constant boolean\r
\r
        FLICKER                 = true      ;\r
\r
    real fog[];\r
    integer units[];\r
    boolean paused = true, want = false, to = true;\r
    constant integer Fz = 18, FZ = 19, Fd = 20, Fr = 21, Fg = 22, Fb = 23;\r
\r
    function onInit() {\r
        integer i;  /*    Your fog settings     Retro's fog settings\r
    Fog type                     |                       |                   Allowed values\r
    ¯¯¯¯¯¯¯¯                     V                       V                   ¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
    |  Z-Start */    fog[0]  = 3000.00   ;     fog[6]  = 1250.0    ; /*      0.00  to  ????\r
    ---------------------------------------------------------------------------------------\r
    |    Z-End */    fog[1]  = 5000.00   ;     fog[7]  = 3250.00   ; /*      0.00  to  ????\r
    ---------------------------------------------------------------------------------------\r
    |  Density */    fog[2]  = 0.50      ;     fog[8]  = 0.1       ; /*      0.00  to  1.00\r
    ---------------------------------------------------------------------------------------\r
    |      Red */    fog[3]  = 1.00      ;     fog[9]  = 0.35      ; /*      0.00  to  1.00\r
    ---------------------------------------------------------------------------------------\r
    |    Green */    fog[4]  = 1.00      ;     fog[10] = 0.35      ; /*      0.00  to  1.00\r
    ---------------------------------------------------------------------------------------\r
    |     Blue */    fog[5]  = 1.00      ;     fog[11] = 0.00      ; /*      0.00  to  1.00\r
    ---------------------------------------------------------------------------------------\r
 */\r
        for (i = 0; i < 24; i+= 1)  i:units = 0;\r
        for (i = 0; i < 6;  i+= 1) {\r
\r
            if (i:fog==fog[i + 6]) {\r
                if (i:fog < 0.999)  i:fog+= 0.001;\r
                else                i:fog-= 0.001;\r
            }\r
\r
            fog[i + 12] = (i:fog - fog[i + 6])/(DURATION / RETRO_TIMEOUT);\r
            fog[i + 18] =  i:fog;\r
        }\r
    }\r
\r
    public struct retrofade [] {\r
\r
        private static method handler()-> boolean {\r
            integer i = 18;\r
\r
            if (!want && paused)\r
                return false;\r
\r
            static if (FLICKER) {\r
                if (GetRandomReal(0.0, 2.0)<=RETRO_TIMEOUT)\r
                    SetTerrainFogEx(0, Fz:fog, GetRandomReal(FZ:fog - FLICKER_MAGNITUDE, FZ:fog + FLICKER_MAGNITUDE), Fd:fog, Fr:fog, Fg:fog, Fb:fog);\r
            }\r
\r
            if (paused)\r
                return false;\r
\r
            if (to) while (i < 24) { /* Fade into retro-fog */\r
\r
                if   ( i:fog <= fog[i - 12]) {\r
                       i:fog  = fog[i - 12];        paused = true;  break;\r
                } else i:fog -= fog[i -  6];                        i+= 1;\r
            }\r
            else while (i < 24) { /* Fade into normal-fog */\r
\r
                if   ( i:fog >= fog[i - 18]) {\r
                       i:fog  = fog[i - 18];        paused = true;  break;\r
                } else i:fog += fog[i -  6];                        i+= 1;\r
            }\r
\r
            SetTerrainFogEx (0, Fz:fog, FZ:fog, Fd:fog, Fr:fog, Fg:fog, Fb:fog);\r
\r
            return false;\r
        }\r
\r
        module RetroTimerModule;\r
\r
        static method CamCheck (real centerX, real centerY) -> boolean {\r
         real   cam_x= GetCameraTargetPositionX(), cam_y= GetCameraTargetPositionY();\r
         return(cam_x >= centerX - MAX_DISTANCE && cam_y >= centerY - MAX_DISTANCE &&\r
                cam_x <= centerX + MAX_DISTANCE && cam_y <= centerY + MAX_DISTANCE );\r
        }\r
\r
        static method yes (player whichPlayer, real x, real y) {\r
            integer id = GetPlayerId(whichPlayer);\r
            if (GetLocalPlayer() != whichPlayer || whichPlayer == null || id > 11)\r
                return;\r
\r
            if (CamCheck(x, y)) {\r
                to = true;\r
                want = true;\r
                if (paused)\r
                    paused = false;\r
            }\r
\r
            units[id]+= 1;\r
        }\r
\r
        static method no (player whichPlayer) {\r
            integer id = GetPlayerId(whichPlayer);\r
            if (GetLocalPlayer() != whichPlayer || whichPlayer==null || id > 11)\r
                return;\r
\r
            units[id]-= 1;\r
            if (units[id] <= 0) {\r
                units[id] = 0;\r
                to = false;\r
                want = false;\r
                if (paused)\r
                    paused = false;\r
            }\r
        }\r
\r
    }\r
}\r
//! endzinc\r
`,Gg=`library Table /* made by Bribe, special thanks to Vexorian & Nestharus, version 6\r
\r
    One map, one hashtable, one Table struct.\r
\r
    Version 6 combines multi-dimensional Tables, TableArray, HandleTable and StringTable into...\r
\r
        ...Table.\r
\r
    What's changed? What does the API look like now? Read on to find out:\r
\r
    Universal Table operations:\r
    | static method create takes nothing returns Table\r
    |     create a new Table\r
    |\r
    | method destroy takes nothing returns nothing\r
    |     flush and destroy the Table.\r
    |\r
    |     NOTE: this method incorporates the former TableArray.flush() method.\r
    |\r
    | method flush takes nothing returns nothing\r
    |     Erase all saved values inside of the Table\r
    |\r
    |     NOTE: This does not flush all parallel instances in a forked Table.\r
    |           It only flushes the current Table instance.\r
    |\r
    | static method createFork takes integer width returns Table\r
    |     creates a Table that is a negative integer rather than positive one.\r
    |\r
    |     NOTE: formerly, this was \`static method operator []\` on TableArray.\r
    |\r
    | method switch takes integer offset returns Table\r
    |     switches from the current Table to any offset between 0 and 'width - 1'\r
    |\r
    |     NOTE: formerly, this was \`method operator []\` on TableArray.\r
    |\r
    |     NOTE: Only works with Tables created as forks.\r
    |\r
    | method measureFork takes nothing returns integer\r
    |     returns the number passed to \`createFork\`.\r
    |     formerly, this was \`method size\` on TableArray.\r
    |\r
    | method getKeys takes nothing returns Table\r
    |     returns a readonly Table containing:\r
    |       [0] - the number of tracked keys in the Table\r
    |       [1->number of keys] - contiguous list of keys found inside of the Table.\r
    |           Effectively combines Object.keys(obj) from JavaScript with 1-based arrays of Lua.\r
    |\r
    | -> How to iterate to access values:\r
    |\r
    |     local Table keys = myTable.getKeys()\r
    |     local integer i = keys[0]\r
    |     loop\r
    |         exitwhen i == 0\r
    |         call BJDebugMsg("My value is: " + I2S(myTable[keys[i]]))\r
    |         set i = i - 1\r
    |     endloop\r
    |\r
\r
    Standard Table operations (store Tables or integers against integer keys):\r
    | method operator [] takes integer key returns Table\r
    |     load the value at index \`key\`\r
    |\r
    | method operator []= takes integer key, Table value returns nothing\r
    |     assign "value" to index \`key\` without tracking it. Like \`rawset\` in Lua.\r
    |\r
    | method remove takes integer key returns nothing\r
    |     remove the value at index \`key\`\r
    |\r
    | method has takes integer key returns boolean\r
    |     whether or not \`key\` has been assigned\r
    |\r
    | method save takes integer key, Table value returns Table\r
    |     a new method to not just add the value to the Table, but to also track it.\r
    |     Returns \`this\` Table, so \`save\` calls can be daisy-chained.\r
    |\r
\r
    Multi-Dimensional Table operations (store nested Tables against integer keys):\r
    | method link takes integer key returns Table\r
    |     Checks if a Table already exists at the key, and creates one if not.\r
    |\r
    |     Note: Formerly, you needed to create a Table2/3/4/5D/T to access this method.\r
    |     Note: Can be substituted for \`[]\` if you are certain that the key is set.\r
    |\r
    |     Note: Links are all tracked by default. To avoid the extra tracking behavior,\r
    |           you can either use a static Table (\`struct.typeid\` or \`key\`) or you can\r
    |           use Table.createFork(1) instead of Table.create() or\r
    |           myTable.forkLink(1, key) instead of myTable.link(key)\r
    |\r
    | method forkLink takes integer width, integer key returns Table\r
    |       Checks if a Fork already exists at the key, and creates one with the chosen size if not.\r
\r
    HandleTable operations (store Tables against handle keys):\r
    | method operator get takes handle key returns Tables\r
    |     Alias for \`[]\`\r
    |\r
    | method operator store takes handle key, Table value returns Table\r
    |     Alias for \`save\`\r
    |\r
    | method forget takes handle key returns nothing\r
    |     Alias for \`remove\`\r
    |\r
    | method stores takes handle key returns boolean\r
    |     Alias for \`has\`\r
    |\r
    | method bind takes handle key returns Table\r
    |     Alias for \`link\`\r
    |\r
    | method forkBind takes handle key returns Table\r
    |     Alias for \`forkLink\`\r
\r
    StringTable operations (store Tables against string keys):\r
    | method operator read takes string key returns Table\r
    |     Alias for \`[]\`\r
    |\r
    | method operator write takes string key, Table value returns Table\r
    |     Alias for \`save\`\r
    |\r
    | method delete takes string key returns nothing\r
    |     Alias for \`remove\`\r
    |\r
    | method written takes string key returns boolean\r
    |     Alias for \`has\`\r
    |\r
    | method join takes string key returns Table\r
    |     Alias for \`link\`\r
    |\r
    | method forkJoin takes string key returns Table\r
    |     Alias for \`forkLink\`\r
\r
    Tables that store non-integer/Table values can access the \`standard\` Table API just by using .type syntax:\r
    | myTable.unit[5] = GetTriggerUnit()\r
    | myTable.unit.save(10, GetTriggerUnit())\r
    | myTable.unit.store(GetAttacker(), GetTriggerUnit())\r
    | myTable.unit.write("whatever you want", GetTriggerUnit())\r
    |\r
    | myTable.handle.remove(10)\r
    | myTable.handle.forget(GetAttacker())\r
    | myTable.handle.delete("whatever you want")\r
    |\r
    | local string s = myTable.string[15]\r
    | local string t = myTable.string.get(GetSpellTargetUnit())\r
    | local string u = myTable.string.read("something you want")\r
    |\r
    | local boolean b = myTable.string.has(15)\r
    | local boolean c = myTable.string.stores(GetSpellTargetUnit())\r
    | local boolean d = myTable.string.written("something you want")\r
\r
*/ requires optional Table5BC, optional TableVBC\r
\r
globals\r
    private integer tableKeyGen = 8190  //Index generation for Tables starts from here. Configure it if your map contains more than this many structs or 'key' objects.\r
\r
    private hashtable hashTable = InitHashtable() // The last hashtable.\r
\r
    private constant boolean TEST = false      // set to \`true\` to enable error messages and \`print\`/\`toString\` API.\r
    private constant boolean DEEP_TEST = false // set to \`true\` to enable informational messages.\r
\r
    private keyword addKey\r
    private keyword addTypedKey\r
\r
    private keyword IntegerModule\r
    private keyword RealModule\r
    private keyword BooleanModule\r
    private keyword StringModule\r
    private keyword PlayerModule\r
    private keyword WidgetModule\r
    private keyword DestructableModule\r
    private keyword ItemModule\r
    private keyword UnitModule\r
    private keyword AbilityModule\r
    private keyword TimerModule\r
    private keyword TriggerModule\r
    private keyword TriggerConditionModule\r
    private keyword TriggerActionModule\r
    private keyword TriggerEventModule\r
    private keyword ForceModule\r
    private keyword GroupModule\r
    private keyword LocationModule\r
    private keyword RectModule\r
    private keyword BooleanExprModule\r
    private keyword SoundModule\r
    private keyword EffectModule\r
    private keyword UnitPoolModule\r
    private keyword ItemPoolModule\r
    private keyword QuestModule\r
    private keyword QuestItemModule\r
    private keyword DefeatConditionModule\r
    private keyword TimerDialogModule\r
    private keyword LeaderboardModule\r
    private keyword MultiboardModule\r
    private keyword MultiboardItemModule\r
    private keyword TrackableModule\r
    private keyword DialogModule\r
    private keyword ButtonModule\r
    private keyword TextTagModule\r
    private keyword LightningModule\r
    private keyword ImageModule\r
    private keyword UbersplatModule\r
    private keyword RegionModule\r
    private keyword FogStateModule\r
    private keyword FogModifierModule\r
    private keyword HashtableModule\r
    private keyword FrameModule\r
\r
    private keyword AgentStruct\r
    private keyword HandleStruct\r
    private keyword IntegerStruct\r
    private keyword RealStruct\r
    private keyword BooleanStruct\r
    private keyword StringStruct\r
    private keyword PlayerStruct\r
    private keyword WidgetStruct\r
    private keyword DestructableStruct\r
    private keyword ItemStruct\r
    private keyword UnitStruct\r
    private keyword AbilityStruct\r
    private keyword TimerStruct\r
    private keyword TriggerStruct\r
    private keyword TriggerConditionStruct\r
    private keyword TriggerActionStruct\r
    private keyword TriggerEventStruct\r
    private keyword ForceStruct\r
    private keyword GroupStruct\r
    private keyword LocationStruct\r
    private keyword RectStruct\r
    private keyword BooleanExprStruct\r
    private keyword SoundStruct\r
    private keyword EffectStruct\r
    private keyword UnitPoolStruct\r
    private keyword ItemPoolStruct\r
    private keyword QuestStruct\r
    private keyword QuestItemStruct\r
    private keyword DefeatConditionStruct\r
    private keyword TimerDialogStruct\r
    private keyword LeaderboardStruct\r
    private keyword MultiboardStruct\r
    private keyword MultiboardItemStruct\r
    private keyword TrackableStruct\r
    private keyword DialogStruct\r
    private keyword ButtonStruct\r
    private keyword TextTagStruct\r
    private keyword LightningStruct\r
    private keyword ImageStruct\r
    private keyword UbersplatStruct\r
    private keyword RegionStruct\r
    private keyword FogStateStruct\r
    private keyword FogModifierStruct\r
    private keyword HashtableStruct\r
    private keyword FrameStruct\r
endglobals\r
\r
struct Table extends array\r
    private static method operator shadowTable takes nothing returns Table\r
        // Table:Table:integer|real|string\r
        return HashtableStruct.typeid\r
    endmethod\r
    private static method operator parentTable takes nothing returns Table\r
        // Table:Table\r
        return RealStruct.typeid\r
    endmethod\r
    private static method operator hasChildTables takes nothing returns Table\r
        // Table:boolean\r
        return BooleanStruct.typeid\r
    endmethod\r
    private static method operator seenTables takes nothing returns Table\r
        // Table:boolean\r
        return StringStruct.typeid\r
    endmethod\r
    private static method operator instanceData takes nothing returns Table\r
        // Table:integer\r
        return Table.typeid\r
    endmethod\r
    private static method operator widths takes nothing returns Table\r
        // Table:integer\r
        return HandleStruct.typeid\r
    endmethod\r
    private static method operator recycledArrays takes nothing returns Table\r
        // The same table, but with a better name for its purpose.\r
        return HandleStruct.typeid\r
    endmethod\r
    private static integer forkKeyGen = 0\r
    private static boolean isShadow = false\r
    private static integer cleanUntil\r
    private static Table tableToClean\r
\r
    method operator [] takes integer key returns Table\r
        return LoadInteger(hashTable, this, key)\r
    endmethod\r
    method read takes string key returns Table\r
        return this[StringHash(key)]\r
    endmethod\r
    method get takes handle key returns Table\r
        return this[GetHandleId(key)]\r
    endmethod\r
\r
    method operator []= takes integer key, Table value returns nothing\r
        call SaveInteger(hashTable, this, key, value)\r
    endmethod\r
\r
    method has takes integer key returns boolean\r
        return HaveSavedInteger(hashTable, this, key)\r
    endmethod\r
    method written takes string key returns boolean\r
        return this.has(StringHash(key))\r
    endmethod\r
    method stores takes handle key returns boolean\r
        return this.has(GetHandleId(key))\r
    endmethod\r
\r
    // Remove all keys and values from a Table instance\r
    method flush takes nothing returns nothing\r
        local Table shadow = shadowTable[this]\r
        call FlushChildHashtable(hashTable, this)\r
        if this > 0 and shadow > 0 then\r
            call FlushChildHashtable(hashTable, shadow)\r
        endif\r
        call RemoveSavedBoolean(hashTable, hasChildTables, this)\r
    endmethod\r
\r
    // This method enables quick table[parentIndex][childIndex].\r
    //\r
    // local Table table = Table.createFork(3)\r
    // set table[15] = 40 // index 0 remains on the same table, so there is no need to switch to one of the parallel tables.\r
    // set table.switch(1).unit[5] = GetTriggerUnit()\r
    // set table.switch(2)[10] = 20\r
    //\r
    // Inline-friendly when not running in \`TEST\` mode\r
    //\r
    method switch takes integer key returns Table\r
        static if TEST then\r
            local integer i = widths[this]\r
            if i == 0 then\r
                call BJDebugMsg("Table.switch Error: Tried to invoke 'switch' method on invalid Table: " + I2S(this))\r
            elseif key < 0 or key >= i then\r
                call BJDebugMsg("Table.switch Error: Tried to get key [" + I2S(key) + "] from outside bounds: " + I2S(i))\r
            endif\r
        endif\r
        return this + key\r
    endmethod\r
\r
    // Returns a new Table instance that can save/load any hashtable-compatible data type.\r
    static method create takes nothing returns Table\r
        local Table table = instanceData[0]\r
\r
        if table == 0 then\r
            set table = tableKeyGen + 1\r
            set tableKeyGen = table\r
            static if DEEP_TEST then\r
                call BJDebugMsg("Table.create getting new index: " + I2S(table))\r
            endif\r
        else\r
            set instanceData[0] = instanceData[table]\r
            static if DEEP_TEST then\r
                call BJDebugMsg("Table.create recycling index: " + I2S(table))\r
            endif\r
        endif\r
\r
        set instanceData[table] = -1\r
\r
        if isShadow then\r
            set isShadow = false\r
        else\r
            set isShadow = true\r
            set shadowTable[table] = Table.create()\r
        endif\r
\r
        return table\r
    endmethod\r
\r
    private method recycle takes nothing returns nothing\r
        call this.flush()\r
        if instanceData[this] != -1 then\r
            static if TEST then\r
                call BJDebugMsg("Table.recycle Error: " + I2S(this) + " is already inactive!")\r
            endif\r
            return\r
        endif\r
        set instanceData[this] = instanceData[0]\r
        set instanceData[0] = this\r
    endmethod\r
\r
    private method setInactive takes nothing returns nothing\r
        local Table shadow = shadowTable[this]\r
        call this.recycle()\r
        if shadow > 0 then\r
            static if DEEP_TEST then\r
                call BJDebugMsg("Setting " + I2S(this) + " and its shadow " + I2S(shadow) + " to inactive state.")\r
            endif\r
            call shadow.recycle()\r
            call RemoveSavedInteger(hashTable, shadowTable, this)\r
            call RemoveSavedInteger(hashTable, parentTable, this)\r
        else\r
            static if DEEP_TEST then\r
                call BJDebugMsg("Setting Table: " + I2S(this) + " to inactive state.")\r
            endif\r
        endif\r
    endmethod\r
\r
    // Returns:\r
    // -1: invalid Table for this operation (key/typeid/fork Table, or simply a destroyed/incorrect reference to a Table).\r
    //  0: key does not exist yet in the Table\r
    // >0: key exists in the Table.\r
    method getKeyIndex takes integer key returns integer\r
        local Table shadow = shadowTable[this]\r
        if this <= 0 or shadow == 0 then\r
            return -1\r
        endif\r
        return R2I(LoadReal(hashTable, shadow, key))\r
    endmethod\r
\r
    method addKey takes integer key returns nothing\r
        local Table shadow\r
        local integer i = this.getKeyIndex(key)\r
        if i == 0 then\r
            set shadow = shadowTable[this]\r
            set i = shadow[0] + 1\r
            set shadow[0] = i\r
            set shadow[i] = key\r
            call SaveReal(hashTable, shadow, key, i)\r
            static if DEEP_TEST then\r
                call BJDebugMsg("Increasing table " + I2S(this) + "'s' key size to " + I2S(i))\r
            endif\r
        endif\r
    endmethod\r
\r
    static if TEST then\r
        method addTypedKey takes integer key, string whichType returns nothing\r
            local Table shadow = shadowTable[this]\r
            local string oldType = LoadStr(hashTable, shadow, key)\r
            if oldType != null and oldType != whichType then\r
                call BJDebugMsg("Table.addKey Error: Type " + whichType + " and " + oldType + " saved at key: " + I2S(key))\r
            endif\r
            call SaveStr(hashTable, shadow, key, whichType)\r
            call this.addKey(key)\r
        endmethod\r
    endif\r
\r
    private method nestTable takes integer key, Table table returns nothing\r
        set this[key] = table\r
        static if TEST then\r
            call this.addTypedKey(key, "Table")\r
        else\r
            call this.addKey(key)\r
        endif\r
        set parentTable[table] = this\r
        call SaveBoolean(hashTable, hasChildTables, this, true)\r
    endmethod\r
\r
    method link takes integer key returns Table\r
        local Table table = this[key]\r
        if table == 0 then\r
            set table = Table.create()\r
            static if DEEP_TEST then\r
                call BJDebugMsg("Table(" + I2S(this) + ")[" + I2S(key) + "] => Table(" + I2S(table) + ")")\r
            endif\r
        elseif instanceData[table] != -1 then\r
            static if TEST then\r
                call BJDebugMsg("Table.link Error: Invalid Table " + I2S(table) + " found at key " + I2S(key))\r
            endif\r
            return 0\r
        endif\r
        call this.nestTable(key, table)\r
        return table\r
    endmethod\r
\r
    method save takes integer key, Table value returns Table\r
        static if TEST then\r
            call Table(this).addTypedKey(key, "Table")\r
        else\r
            call Table(this).addKey(key)\r
        endif\r
        set this[key] = value\r
        return this\r
    endmethod\r
    method write takes string key, Table value returns Table\r
        return this.save(StringHash(key), value)\r
    endmethod\r
    method store takes handle key, Table value returns Table\r
        return this.save(GetHandleId(key), value)\r
    endmethod\r
\r
    method join takes string key returns Table\r
        return this.link(StringHash(key))\r
    endmethod\r
\r
    method bind takes handle key returns Table\r
        return this.link(GetHandleId(key))\r
    endmethod\r
\r
    private static method cleanFork takes nothing returns nothing\r
        local Table table = tableToClean\r
        local integer exitWhen = table + 0x1000\r
        if exitWhen < cleanUntil then\r
            set tableToClean = exitWhen\r
            //Avoids hitting the op limit\r
            call ForForce(bj_FORCE_PLAYER[0], function Table.cleanFork)\r
        else\r
            set exitWhen = cleanUntil\r
        endif\r
        loop\r
            exitwhen table == exitWhen\r
            call table.flush()\r
            set table = table + 1\r
        endloop\r
    endmethod\r
\r
    private method destroyFork takes nothing returns boolean\r
        local integer width = widths[this]\r
        local Table recycled\r
        local integer i = width\r
\r
        if this >= 0 or width == 0 then\r
            return false\r
        endif\r
\r
        set tableToClean = this\r
        set cleanUntil = this + widths[this]\r
        call Table.cleanFork()\r
\r
        call RemoveSavedInteger(hashTable, widths, this) //Clear the array size from hash memory\r
\r
        set recycled = recycledArrays.link(width)\r
        set recycled[this] = recycled[0]\r
        set recycled[0] = this\r
\r
        return true\r
    endmethod\r
\r
    // Returns a special type of Table with \`width\` parallel indices.\r
    //\r
    // local Table fork = Table.fork(width)\r
    //\r
    static method createFork takes integer width returns Table\r
        local Table recycled = recycledArrays.link(width) //Get the unique recycle list for this array size\r
        local Table fork = recycled[0]                         //The last-destroyed fork that had this array size\r
\r
        if width <= 0 then\r
            static if TEST then\r
                call BJDebugMsg("Table.createFork Error: Invalid specified width: " + I2S(width))\r
            endif\r
            return 0\r
        endif\r
\r
        if fork == 0 then\r
            set fork = forkKeyGen - width // If we start with 8190, the first fork index will be -8190\r
            set forkKeyGen = fork\r
        else\r
            set recycled[0] = recycled[fork]  //Set the last destroyed to the last-last destroyed\r
            call RemoveSavedInteger(hashTable, recycled, fork)\r
        endif\r
\r
        set widths[fork] = width\r
        return fork\r
    endmethod\r
\r
    method forkLink takes integer width, integer key returns Table\r
        local Table table = this[key]\r
        if table == 0 then\r
            set table = Table.createFork(width)\r
        elseif widths[this] == 0 then\r
            static if TEST then\r
                call BJDebugMsg("Table.forkLink Error: Invalid Table " + I2S(table) + " found at key " + I2S(key))\r
            endif\r
            return 0\r
        endif\r
        call this.nestTable(key, table)\r
        return table\r
    endmethod\r
\r
    method forkJoin takes integer width, string key returns Table\r
        return this.forkLink(width, StringHash(key))\r
    endmethod\r
\r
    method forkBind takes integer width, handle key returns Table\r
        return this.forkLink(width, GetHandleId(key))\r
    endmethod\r
\r
    method getKeys takes nothing returns integer\r
        local Table shadow = shadowTable[this]\r
        if this <= 0 or shadow == 0 then\r
            static if TEST then\r
                call BJDebugMsg("Table.getKeys Error: Called on invalid Table " + I2S(this))\r
            endif\r
            return 0\r
        endif\r
        return shadow\r
    endmethod\r
\r
    method measureFork takes nothing returns integer\r
        return widths[this]\r
    endmethod\r
\r
    private method destroyDeep takes nothing returns nothing\r
        local Table shadow = shadowTable[this]\r
        local integer i = shadow[0] //get the number of tracked indices\r
        local Table table\r
\r
        static if DEEP_TEST then\r
            call BJDebugMsg("Destroying Table: " + I2S(this) + " and all of its child tables.")\r
        endif\r
\r
        // Mark this table as seen to avoid potentially-infinite recursion\r
        call SaveBoolean(hashTable, seenTables, this, true)\r
\r
        loop\r
            exitwhen i == 0\r
            // Get the actual table using the index from shadow\r
            set table = this[shadow[i]]\r
            if table > 0 then\r
                if instanceData[table] == -1 and /*\r
                    */ parentTable[table] == this and /*\r
                    */ not LoadBoolean(hashTable, seenTables, table) /*\r
                */ then\r
                    if LoadBoolean(hashTable, hasChildTables, table) then\r
                        call table.destroyDeep()\r
                    else\r
                        call table.setInactive()\r
                    endif\r
                endif\r
            elseif table < 0 then\r
                call this.destroyFork()\r
            endif\r
            set i = i - 1\r
        endloop\r
        call this.setInactive()\r
    endmethod\r
\r
    // Removes all data from a Table instance and recycles its index.\r
    method destroy takes nothing returns nothing\r
        if instanceData[this] != -1 then\r
            if not this.destroyFork() then\r
                static if TEST then\r
                    call BJDebugMsg("Table.destroy Error: Inactive Table: " + I2S(this))\r
                endif\r
            endif\r
        else\r
            if LoadBoolean(hashTable, hasChildTables, this) then\r
                call this.destroyDeep()\r
                call FlushChildHashtable(hashTable, seenTables)\r
            else\r
                call this.setInactive()\r
            endif\r
        endif\r
    endmethod\r
\r
    method removeKey takes integer key returns nothing\r
        local Table shadow\r
        local Table child = this[key]\r
        local integer i = this.getKeyIndex(key)\r
        local integer top\r
        if i > 0 then\r
            set shadow = shadowTable[this]\r
            static if TEST then\r
                call RemoveSavedString(hashTable, shadow, key)\r
            endif\r
            set top = shadow[0]\r
            if top == 1 then\r
                call FlushChildHashtable(hashTable, shadow)\r
            else\r
                call RemoveSavedReal(hashTable, shadow, key)\r
                set shadow[0] = top - 1\r
                if top != i then\r
                    set key = shadow[top]\r
                    set shadow[i] = key\r
                    call SaveReal(hashTable, shadow, key, i)\r
                endif\r
                call RemoveSavedInteger(hashTable, shadow, top)\r
            endif\r
        endif\r
        if child > 0 and /*\r
            */ instanceData[child] == -1 and /*\r
            */ parentTable[child] == this /*\r
        */ then\r
            call child.destroy()\r
        endif\r
    endmethod\r
\r
    method remove takes integer key returns nothing\r
        call this.removeKey(key)\r
        call RemoveSavedInteger(hashTable, this, key)\r
    endmethod\r
    method delete takes string key returns nothing\r
        call this.remove(StringHash(key))\r
    endmethod\r
    method forget takes handle key returns nothing\r
        call this.remove(GetHandleId(key))\r
    endmethod\r
\r
    method operator handle takes nothing returns HandleStruct\r
        return this\r
    endmethod\r
\r
    method operator agent takes nothing returns AgentStruct\r
        return this\r
    endmethod\r
\r
    // Implement modules for handle/agent/integer/real/boolean/string/etc syntax.\r
    implement IntegerModule\r
    implement RealModule\r
    implement BooleanModule\r
    implement StringModule\r
    implement PlayerModule\r
    implement WidgetModule\r
    implement DestructableModule\r
    implement ItemModule\r
    implement UnitModule\r
    implement AbilityModule\r
    implement TimerModule\r
    implement TriggerModule\r
    implement TriggerConditionModule\r
    implement TriggerActionModule\r
    implement TriggerEventModule\r
    implement ForceModule\r
    implement GroupModule\r
    implement LocationModule\r
    implement RectModule\r
    implement BooleanExprModule\r
    implement SoundModule\r
    implement EffectModule\r
    implement UnitPoolModule\r
    implement ItemPoolModule\r
    implement QuestModule\r
    implement QuestItemModule\r
    implement DefeatConditionModule\r
    implement TimerDialogModule\r
    implement LeaderboardModule\r
    implement MultiboardModule\r
    implement MultiboardItemModule\r
    implement TrackableModule\r
    implement DialogModule\r
    implement ButtonModule\r
    implement TextTagModule\r
    implement LightningModule\r
    implement ImageModule\r
    implement UbersplatModule\r
    implement RegionModule\r
    implement FogStateModule\r
    implement FogModifierModule\r
    implement HashtableModule\r
    implement FrameModule\r
\r
    static if TEST then\r
        private method toStringFn takes integer depth returns string\r
            local Table shadow = shadowTable[this]\r
            local integer i = shadow[0]\r
            local string indent = ""\r
            local integer k = 0\r
            local string output\r
            local Table table\r
            local string typeOf\r
            local string value\r
            local integer keyOf\r
            local string parsedKey\r
\r
            // Determine if this is a tracked table and if it's already been seen\r
            if this > 0 and shadow > 0 then\r
                if HaveSavedBoolean(hashTable, seenTables, this) then\r
                    // Show already-referenced Table:\r
                    return "Seen Table(" + I2S(this) + ")"\r
                endif\r
                call SaveBoolean(hashTable, seenTables, this, true)\r
                if i == 0 then\r
                    // Show empty Table:\r
                    return "Table(" + I2S(this) + ")[]"\r
                endif\r
                set output = "Table(" + I2S(this) + ")["\r
            elseif instanceData[this] > 0 then\r
                return "Destroyed Table(" + I2S(this) + ")"\r
            elseif widths[this] > 0 then\r
                return "Tables " + I2S(this) + " through " + I2S(this + widths[this] - 1)\r
            elseif instanceData[this] == 0 then\r
                return "Invalid Table(" + I2S(this) + ")"\r
            endif\r
\r
            loop\r
                exitwhen k == depth\r
                set indent = indent + "  "\r
                set k = k + 1\r
            endloop\r
\r
            loop\r
                exitwhen i == 0\r
                set keyOf = shadow[i]\r
                set typeOf = LoadStr(hashTable, shadow, keyOf)\r
                set parsedKey = I2S(keyOf)\r
                if typeOf == "Table" then\r
                    set table = this[keyOf]\r
                    set typeOf = ""\r
                    if instanceData[keyOf] == -1 or widths[keyOf] > 0 then\r
                        set parsedKey = Table(keyOf).toStringFn(depth)\r
                    endif\r
                    if instanceData[table] == -1 or widths[table] > 0 then\r
                        set value = table.toStringFn(depth + 1)\r
                    else\r
                        set value = I2S(table) // simple integer\r
                    endif\r
                elseif typeOf == "integer" then\r
                    set typeOf = ""\r
                    set value = I2S(this[keyOf])\r
                elseif typeOf == "string" then\r
                    set typeOf = ""\r
                    set value = "\\"" + LoadStr(hashTable, this, keyOf) + "\\""\r
                elseif typeOf == "real" then\r
                    set typeOf = ""\r
                    set value = R2S(LoadReal(hashTable, this, keyOf))\r
                elseif typeOf == "boolean" then\r
                    set typeOf = ""\r
                    if LoadBoolean(hashTable, this, keyOf) then\r
                        set value = "true"\r
                    else\r
                        set value = "false"\r
                    endif\r
                elseif typeOf == null then\r
                    set typeOf = ""\r
                    set value = "untracked value"\r
                else\r
                    set value = ""\r
                endif\r
                set output = output + "\\n" + indent + "  [" + parsedKey + "] = " + typeOf + value\r
                set i = i - 1\r
            endloop\r
\r
            return output + "\\n" + indent + "]"\r
        endmethod\r
\r
        method toString takes nothing returns string\r
            local string result = this.toStringFn(0)\r
            call seenTables.flush()\r
            return result\r
        endmethod\r
\r
        method print takes nothing returns nothing\r
            call BJDebugMsg(toString())\r
        endmethod\r
    endif\r
\r
    //! runtextmacro optional TABLE_VBC_METHODS()\r
endstruct\r
\r
/*\r
    Create API for stuff like:\r
        set table.unit[key] = GetTriggerUnit()\r
        local boolean b = table.handle.has(key)\r
        local unit u = table.unit[key]\r
        set table.handle.remove(key)\r
\r
    These structs include the entire hashtable API as wrappers.\r
\r
    Feel free to remove any types that you don't use.\r
*/\r
\r
struct HandleStruct extends array\r
    method remove takes integer key returns nothing\r
        call Table(this).removeKey(key)\r
        call RemoveSavedHandle(hashTable, this, key)\r
    endmethod\r
    method delete takes string key returns nothing\r
        call this.remove(StringHash(key))\r
    endmethod\r
    method forget takes handle key returns nothing\r
        call this.remove(GetHandleId(key))\r
    endmethod\r
\r
    method operator []= takes integer key, handle h returns nothing\r
        if h != null then\r
            // "But I need hashtables to typecast generic handles into ..." - say no more. I got u fam.\r
            call SaveFogStateHandle(hashTable, this, key, ConvertFogState(GetHandleId(h)))\r
        else\r
            call this.remove(key)\r
        endif\r
    endmethod\r
    method save takes integer key, agent value returns Table\r
        static if TEST then\r
            call Table(this).addTypedKey(key, "handle")\r
        else\r
            call Table(this).addKey(key)\r
        endif\r
        set this[key] = value\r
        return this\r
    endmethod\r
    method write takes string key, agent value returns Table\r
        return this.save(StringHash(key), value)\r
    endmethod\r
    method store takes handle key, agent value returns Table\r
        return this.save(GetHandleId(key), value)\r
    endmethod\r
\r
    method has takes integer key returns boolean\r
        return HaveSavedHandle(hashTable, this, key)\r
    endmethod\r
    method written takes string key returns boolean\r
        return this.has(StringHash(key))\r
    endmethod\r
    method stores takes handle key returns boolean\r
        return this.has(GetHandleId(key))\r
    endmethod\r
endstruct\r
\r
struct AgentStruct extends array\r
    method operator []= takes integer key, agent value returns nothing\r
        call SaveAgentHandle(hashTable, this, key, value)\r
    endmethod\r
    method save takes integer key, agent value returns Table\r
        static if TEST then\r
            call Table(this).addTypedKey(key, "agent")\r
        else\r
            call Table(this).addKey(key)\r
        endif\r
        set this[key] = value\r
        return this\r
    endmethod\r
    method write takes string key, agent value returns Table\r
        return this.save(StringHash(key), value)\r
    endmethod\r
    method store takes handle key, agent value returns Table\r
        return this.save(GetHandleId(key), value)\r
    endmethod\r
endstruct\r
\r
//! textmacro BASIC_VALUE_TABLE takes SUPER, FUNC, TYPE\r
struct $SUPER$Struct extends array\r
    method operator [] takes integer key returns $TYPE$\r
        return Load$FUNC$(hashTable, this, key)\r
    endmethod\r
    method get takes handle key returns $TYPE$\r
        return this[GetHandleId(key)]\r
    endmethod\r
    method read takes string key returns $TYPE$\r
        return this[StringHash(key)]\r
    endmethod\r
\r
    method operator []= takes integer key, $TYPE$ value returns nothing\r
        call Save$FUNC$(hashTable, this, key, value)\r
    endmethod\r
    method save takes integer key, $TYPE$ value returns Table\r
        static if TEST then\r
            call Table(this).addTypedKey(key, "$TYPE$")\r
        else\r
            call Table(this).addKey(key)\r
        endif\r
        set this[key] = value\r
        return this\r
    endmethod\r
    method store takes handle key, $TYPE$ value returns Table\r
        return this.save(GetHandleId(key), value)\r
    endmethod\r
    method write takes string key, $TYPE$ value returns Table\r
        return this.save(StringHash(key), value)\r
    endmethod\r
\r
    method has takes integer key returns boolean\r
        return HaveSaved$SUPER$(hashTable, this, key)\r
    endmethod\r
    method written takes string key returns boolean\r
        return this.has(StringHash(key))\r
    endmethod\r
    method stores takes handle key returns boolean\r
        return this.has(GetHandleId(key))\r
    endmethod\r
\r
    method remove takes integer key returns nothing\r
        call Table(this).removeKey(key)\r
        call RemoveSaved$SUPER$(hashTable, this, key)\r
    endmethod\r
    method delete takes string key returns nothing\r
        call this.remove(StringHash(key))\r
    endmethod\r
    method forget takes handle key returns nothing\r
        call this.remove(GetHandleId(key))\r
    endmethod\r
endstruct\r
module $SUPER$Module\r
    method operator $TYPE$ takes nothing returns $SUPER$Struct\r
        return this\r
    endmethod\r
endmodule\r
//! endtextmacro\r
//! runtextmacro BASIC_VALUE_TABLE("Real", "Real", "real")\r
//! runtextmacro BASIC_VALUE_TABLE("Boolean", "Boolean", "boolean")\r
//! runtextmacro BASIC_VALUE_TABLE("String", "Str", "string")\r
//! runtextmacro BASIC_VALUE_TABLE("Integer", "Integer", "integer")\r
\r
//! textmacro HANDLE_VALUE_TABLE takes FUNC, TYPE\r
struct $FUNC$Struct extends array\r
    method operator [] takes integer key returns $TYPE$\r
        return Load$FUNC$Handle(hashTable, this, key)\r
    endmethod\r
    method get takes handle key returns $TYPE$\r
        return this[GetHandleId(key)]\r
    endmethod\r
    method read takes string key returns $TYPE$\r
        return this[StringHash(key)]\r
    endmethod\r
\r
    method operator []= takes integer key, $TYPE$ value returns nothing\r
        call Save$FUNC$Handle(hashTable, this, key, value)\r
    endmethod\r
    method save takes integer key, $TYPE$ value returns Table\r
        static if TEST then\r
            call Table(this).addTypedKey(key, "$TYPE$")\r
        else\r
            call Table(this).addKey(key)\r
        endif\r
        set this[key] = value\r
        return this\r
    endmethod\r
    method store takes handle key, $TYPE$ value returns Table\r
        return this.save(GetHandleId(key), value)\r
    endmethod\r
    method write takes string key, $TYPE$ value returns Table\r
        return this.save(StringHash(key), value)\r
    endmethod\r
\r
    // deprecated; use handle.has/stores/written\r
    method has takes integer key returns boolean\r
        return HaveSavedHandle(hashTable, this, key)\r
    endmethod\r
\r
    // deprecated; use handle.remove/forget/delete\r
    method remove takes integer key returns nothing\r
        call HandleStruct(this).remove(key)\r
    endmethod\r
endstruct\r
module $FUNC$Module\r
    method operator $TYPE$ takes nothing returns $FUNC$Struct\r
        return this\r
    endmethod\r
endmodule\r
//! endtextmacro\r
//! runtextmacro HANDLE_VALUE_TABLE("Player", "player")\r
//! runtextmacro HANDLE_VALUE_TABLE("Widget", "widget")\r
//! runtextmacro HANDLE_VALUE_TABLE("Destructable", "destructable")\r
//! runtextmacro HANDLE_VALUE_TABLE("Item", "item")\r
//! runtextmacro HANDLE_VALUE_TABLE("Unit", "unit")\r
//! runtextmacro HANDLE_VALUE_TABLE("Ability", "ability")\r
//! runtextmacro HANDLE_VALUE_TABLE("Timer", "timer")\r
//! runtextmacro HANDLE_VALUE_TABLE("Trigger", "trigger")\r
//! runtextmacro HANDLE_VALUE_TABLE("TriggerCondition", "triggercondition")\r
//! runtextmacro HANDLE_VALUE_TABLE("TriggerAction", "triggeraction")\r
//! runtextmacro HANDLE_VALUE_TABLE("TriggerEvent", "event")\r
//! runtextmacro HANDLE_VALUE_TABLE("Force", "force")\r
//! runtextmacro HANDLE_VALUE_TABLE("Group", "group")\r
//! runtextmacro HANDLE_VALUE_TABLE("Location", "location")\r
//! runtextmacro HANDLE_VALUE_TABLE("Rect", "rect")\r
//! runtextmacro HANDLE_VALUE_TABLE("BooleanExpr", "boolexpr")\r
//! runtextmacro HANDLE_VALUE_TABLE("Sound", "sound")\r
//! runtextmacro HANDLE_VALUE_TABLE("Effect", "effect")\r
//! runtextmacro HANDLE_VALUE_TABLE("UnitPool", "unitpool")\r
//! runtextmacro HANDLE_VALUE_TABLE("ItemPool", "itempool")\r
//! runtextmacro HANDLE_VALUE_TABLE("Quest", "quest")\r
//! runtextmacro HANDLE_VALUE_TABLE("QuestItem", "questitem")\r
//! runtextmacro HANDLE_VALUE_TABLE("DefeatCondition", "defeatcondition")\r
//! runtextmacro HANDLE_VALUE_TABLE("TimerDialog", "timerdialog")\r
//! runtextmacro HANDLE_VALUE_TABLE("Leaderboard", "leaderboard")\r
//! runtextmacro HANDLE_VALUE_TABLE("Multiboard", "multiboard")\r
//! runtextmacro HANDLE_VALUE_TABLE("MultiboardItem", "multiboarditem")\r
//! runtextmacro HANDLE_VALUE_TABLE("Trackable", "trackable")\r
//! runtextmacro HANDLE_VALUE_TABLE("Dialog", "dialog")\r
//! runtextmacro HANDLE_VALUE_TABLE("Button", "button")\r
//! runtextmacro HANDLE_VALUE_TABLE("TextTag", "texttag")\r
//! runtextmacro HANDLE_VALUE_TABLE("Lightning", "lightning")\r
//! runtextmacro HANDLE_VALUE_TABLE("Image", "image")\r
//! runtextmacro HANDLE_VALUE_TABLE("Ubersplat", "ubersplat")\r
//! runtextmacro HANDLE_VALUE_TABLE("Region", "region")\r
//! runtextmacro HANDLE_VALUE_TABLE("FogState", "fogstate")\r
//! runtextmacro HANDLE_VALUE_TABLE("FogModifier", "fogmodifier")\r
//! runtextmacro HANDLE_VALUE_TABLE("Hashtable", "hashtable")\r
//! runtextmacro HANDLE_VALUE_TABLE("Frame", "framehandle")\r
\r
//! runtextmacro optional TABLE_VBC_STRUCTS()\r
\r
// Run these only to support backwards-compatibility.\r
// If you want to use them, include the Table5BC library in your script.\r
//! runtextmacro optional TABLE_ARRAY_BC()\r
//! runtextmacro optional TableXD("Table2D", "Table", "createFork(1)")\r
//! runtextmacro optional TableXD("Table3D", "Table2D", "createFork(1)")\r
//! runtextmacro optional TableXD("Table4D", "Table3D", "createFork(1)")\r
//! runtextmacro optional TableXD("Table5D", "Table4D", "createFork(1)")\r
//! runtextmacro optional TableXD("Table2DT", "Table", "create()")\r
//! runtextmacro optional TableXD("Table3DT", "Table2DT", "create()")\r
//! runtextmacro optional TableXD("Table4DT", "Table3DT", "create()")\r
//! runtextmacro optional TableXD("Table5DT", "Table4DT", "create()")\r
//! runtextmacro optional TableXD("HashTable", "Table", "createFork(1)")\r
//! runtextmacro optional TableXD("HashTableEx", "Table", "create()")\r
\r
endlibrary\r
`,Yg=`library Projectile requires Vector, optional ProjectileArt\r
//##########################################################################################################\r
//#\r
//#     P R O J E C T I L E\r
//#                         by Berb\r
//#\r
//##########################################################################################################\r
\r
//**********************************************************************************************************\r
//*\r
//*     WarCraft III: Custom Projectiles Library\r
//*     ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
//*     Author:     Berb / TheKid\r
//*     Version:    2.2.0\r
//*\r
//*     Requirements:\r
//*     ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
//*         • JassHelper 0.A.2.B\r
//*         • Vector by Anitarf\r
//*\r
//*     To Know:\r
//*     ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
//*         • Pitch variance requires the dummy.mdx model that is included in "xebasic".\r
//*         • Projectile groups are limited by the number of projectiles that they can contain.\r
//*\r
//*     Description:\r
//*     ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
//*         The purpose of this library is to provide users with an interface by which they can easily\r
//*         manage their projectiles. It is recommended that the user read through the API to discover\r
//*         which control features he/she has access to.\r
//*\r
//*     Recent Changes:\r
//*     ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
//*         2.1.1   - Removed the "FLAG__onFinish" state flag which disallowed projectiles from being\r
//*                   launched properly in succession. It isn't actually very useful, and it doesn't provide\r
//*                   any bonus functionality - I'm not sure why I put it in there in the first place.\r
//*\r
//*                 - If necessary, projectiles can be launched in their "onFinish" method response as they\r
//*                   are deactivated before that response is executed. By deactivating the "toDestroy"\r
//*                   member users will more easily be able to make projectiles "bounce" from one target\r
//*                   to another.\r
//*\r
//*         2.1.2   - Optimized the "enumNearby" method as corrected by Bribe.\r
//*\r
//*         2.1.3   - Fixed a very minor issue with projectiles being destroyed prematurely by adding a member\r
//*                   "destroyed" to the projectile members.\r
//*\r
//*                     > Instead of checking "if (proj == 0) then" to detect if a projectile has been\r
//*                       destroyed, the user can now do: "if (proj.destroyed) then". This simply removes\r
//*                       the "double-free" message from a projectile being destroyed twice.\r
//*\r
//*                     > The value "destroyed" is defaulted to false, and set to true in the "onDestroy"\r
//*                       method.\r
//*\r
//*                 - Added method operator to the "projectilegroup" struct to reference members of the\r
//*                   group with array syntax, rather than using the array member "indexOf[]".\r
//*\r
//*                 - Changed the members "DATA__stack" and "DATA__size" to readonly so that users can\r
//*                   perform iterations on the entire stack of projectiles.\r
//*\r
//*         2.2.0   - Removed the indexOf[] array member from the projectile-group struct. In substitution,\r
//*                   the array syntax operator [] is available (since 2.1.3).\r
//*\r
//*                 - Removed one of the hashtable requirements for projectile group referencing. Instead,\r
//*                   only one hashtable is required for this (and another for projectile groups).\r
//*\r
//*                 - Removed the limit on the amount of projectiles that can be stored in a projectile\r
//*                   group by further utilizing the hashtable that was already used for the very quick\r
//*                   "inGroup" method.\r
//*\r
//*\r
//*\r
//**********************************************************************************************************\r
\r
\r
globals\r
//**************************\r
//* Configuration\r
//* ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
//*     Includes default definitions of projectile settings in addition to other values that are used\r
//*     within the system but rely on a value in order to function.\r
//*\r
//* Fly Height Modifier Ability\r
//* ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
    public      constant integer            ID__flyHeightModifier           = 'Amrf'\r
//*\r
//* Settings\r
//* ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
    public      constant real               COLLISION__default              = 70.00         // The maximum and default settings for projectile collision.\r
    public      constant real               COLLISION__sizeMax              = 200.00\r
//*\r
//* Default Features Config\r
//* ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
    private     constant boolean            DEFAULT__targetFollow           = true          // These features enable certain elements of each projectile, giving the user\r
    private     constant boolean            DEFAULT__unitCollision          = false         // the option to customize what properties the projectile displays - like whether\r
    private     constant boolean            DEFAULT__destCollision          = false         // it can collide with units/destructables to whether or not it is a target\r
    private     constant boolean            DEFAULT__faceRotation           = true          // "seeking" or following target.\r
    private     constant boolean            DEFAULT__facePitch              = true\r
    private     constant boolean            DEFAULT__toExpire               = true\r
    private     constant boolean            DEFAULT__toKill                 = true\r
    private     constant boolean            DEFAULT__toRemove               = false\r
//*\r
//*\r
    public      constant real               SETTING__timeout                = 0.03          // This identifies the amount of time (in seconds) that lapses between each\r
//*                                                                                         // iteration that the projectiles are "updated".\r
//*\r
//*\r
//**********************************************************************************************************\r
endglobals\r
\r
\r
\r
\r
interface projectileinterface\r
//**************************\r
//* Projectile Interface\r
//* ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
//*     Includes the names for methods (and their parameters) that users can declare in child-structures to\r
//*     acquire reference to a projectile on different occurances that prompt a response.\r
//*\r
//* Event Response - State\r
//* ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
    method  onStart             takes nothing returns nothing           defaults nothing\r
    method  onFinish            takes nothing returns nothing           defaults nothing    // Projectile completes trajectory.\r
    method  onGround            takes nothing returns nothing           defaults nothing    // Impact with terran.\r
//*\r
//* Event Response - Collision\r
//* ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
    method  onUnitCollision     takes unit u returns nothing            defaults nothing\r
    method  onDestCollision     takes destructable d returns nothing    defaults nothing\r
//*\r
//* Filters\r
//* ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
    method  isValidTargetUnit   takes unit u returns boolean            defaults true\r
    method  isValidTargetDest   takes destructable d returns boolean    defaults true\r
//*\r
//*\r
//**********************************************************************************************************\r
endinterface\r
\r
\r
\r
\r
globals\r
//**************************\r
//* Dynamic Storage\r
//* ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
//*     In order to optimize the Projectiles efficiency, certain global variables are required to make\r
//*     special calculations and operations; such as GetLocationZ().\r
//*\r
//* References\r
//* ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
    private     projectile          projRef\r
    private     location            loc                     = Location(0, 0)\r
    private     group               grp                     = CreateGroup()\r
    private     rect                rct\r
//*\r
    private     hashtable           projGroupTable          = InitHashtable( )\r
//*\r
//* Misc\r
//* ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
    private     integer             totalProjectiles        = 0\r
//*\r
//*\r
//**********************************************************************************************************\r
endglobals\r
\r
\r
\r
\r
//**************************\r
//* Total Projectile Count\r
//* ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
//*     The amount of projectiles that are currently in operation. The value that is returned is added to\r
//*     and subtracted from whenever a projectile is created/destroyed.\r
//*\r
function GetTotalProjectiles takes nothing returns integer\r
    return totalProjectiles\r
\r
endfunction\r
//*\r
//*\r
//**********************************************************************************************************\r
\r
\r
\r
struct projectilegroup\r
//**************************\r
//* Projectile Group\r
//* ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
//*     Enumeration is a big part of WarCraft III, and it would be hard to really utilize projectiles\r
//*     properly without having some method of enumeration.\r
//*\r
//* API:\r
//* ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
//*     @[]                     - Method operator for referencing members of the group with array syntax.\r
//*     @size                   - The amount of projectiles that are currently stored in the group.\r
//*\r
//*     @add( )                 - Adds a specified projectile to the group if it hasn't been already.\r
//*     @remove( )              - Removes a specified projectile from the group if it has been added.\r
//*\r
//*     @inGroup( )             - Returns true if the designated projectile is included in the group.\r
//*\r
//* Components\r
//* ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
    readonly        integer             size            = 0\r
    private static  hashtable           table           = InitHashtable( )\r
//*\r
//* Operators\r
//* ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
    method operator [] takes integer index returns projectile\r
        return LoadInteger(table, this+8092, index)\r
    endmethod\r
//*\r
//* Utility Methods\r
//* ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
    method inGroup takes projectile p returns boolean               // This will return true if the\r
        return HaveSavedInteger(thistype.table, this, p)            // specified projectile is included in\r
                                                                    // "this" group.\r
    endmethod\r
//*\r
//* Group Operators\r
//* ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
    method add takes projectile p returns boolean\r
        local integer indexOfLast\r
        if not inGroup(p) then\r
            call SaveInteger(thistype.table, this, p, size)\r
            call SaveInteger(thistype.table, this+8092, size, p)\r
            set size = size + 1\r
\r
            set indexOfLast = 0\r
            if HaveSavedInteger(projGroupTable, p, -1) then\r
                set indexOfLast = LoadInteger(projGroupTable, p, -1)\r
            endif\r
            call SaveInteger(projGroupTable, p, indexOfLast, this)\r
            call SaveInteger(projGroupTable, p+8092, this, indexOfLast)\r
            call SaveInteger(projGroupTable, p, -1, indexOfLast + 1)\r
\r
            return true\r
        endif\r
        return false\r
    endmethod\r
    method remove takes projectile p returns boolean\r
        local integer indexOfLast\r
        local integer indexOfThis\r
        if inGroup(p) then\r
            set size = size - 1\r
            set indexOfThis = LoadInteger(table, this, p)\r
            call SaveInteger(table, this+8092, indexOfThis, LoadInteger(table, this+8092, size))\r
            call SaveInteger(table, this, LoadInteger(table, this+8092, indexOfThis), indexOfThis)\r
            call RemoveSavedInteger(table, this+8092, size)\r
            call RemoveSavedInteger(table, this, p)\r
\r
            set indexOfLast = LoadInteger(projGroupTable, p, -1) - 1\r
            set indexOfThis = LoadInteger(projGroupTable, p+8092, this)\r
            call SaveInteger(projGroupTable, p, -1, indexOfLast)\r
            call SaveInteger(projGroupTable, p, indexOfThis, LoadInteger(projGroupTable, p, indexOfLast))\r
            call SaveInteger(projGroupTable, p+8092, LoadInteger(projGroupTable, p, indexOfThis), indexOfThis)\r
\r
            if indexOfLast < 1 then\r
                call FlushChildHashtable(projGroupTable, p)\r
                call FlushChildHashtable(projGroupTable, p+8092)\r
\r
            endif\r
            return true\r
        endif\r
        return false\r
    endmethod\r
//*\r
//* Destructor & Clear\r
//* ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
//*     Both the .clear( ) and .destroy( ) methods will perform the exact same actions, however when\r
//*     .destroy( ) is used it will recycle the group struct. If .clear( ) is used it will simply ensure\r
//*     there are no projectiles included in the projectilegroup.\r
//*\r
    method clear takes nothing returns nothing\r
        local integer i = size - 1\r
        loop\r
            exitwhen i < 0\r
            call remove(LoadInteger(table, this+8092, i))\r
            set i = i - 1\r
        endloop\r
    endmethod\r
    method onDestroy takes nothing returns nothing\r
        local integer i = size - 1\r
        loop\r
            exitwhen i < 0\r
            call remove(LoadInteger(table, this+8092, i))\r
            set i = i - 1\r
        endloop\r
    endmethod\r
//*\r
//*\r
//*********************************************************************************************************\r
endstruct\r
\r
\r
\r
struct projectile extends projectileinterface\r
//*******************************************\r
//* Projectile\r
//* ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
//*     The projectile struct controls all aspects of the projectile motion, from creating it with a unit\r
//*     handle to launching it through the air and destroying it. It has an extensive API as control can\r
//*     get a little complex in areas.\r
//*\r
//* API: members\r
//* ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
//*     @toUnit                     - The unit handle that represents the projectile in-game.\r
//*     @speed                      - The speed at which the projectile is moving in a 2D perspective.\r
//*     @arc                        - The arc at which the projectile is moving.\r
//*\r
//*     @activeTargetFollow         - Enables/disables projectile homing.\r
//*     @activePitch                - Enables/disables projectile pitch rotation (cosmetic).\r
//*     @activeRotation             - Enables/disables projectile rotation (cosmetic).\r
//*     @activeUnitCollision        - Enables/disables projectile-unit collision.\r
//*     @activeDestCollision        - Enables/disables projectile-destructable collision.\r
//*\r
//*     @destroyed                  - Value of 'true' if the projectile has been destroyed.\r
//*     @toDestroy                  - Allows the projectile struct to be destroyed once it finishes.\r
//*     @toRemove (optimal)         - Allows "toUnit" to be removed upon projectile destruction.\r
//*     @toKill                     - Allows "toUnit" to be killed upon projectile destruction.\r
//*\r
//*     @x                          - "x" coordinate of the projectile object.\r
//*     @y                          - "y" coordinate of the projectile object.\r
//*     @z                          - "z" coordinate of the projectile object.\r
//*     @collision                  - The collision-size of the projectile object.\r
//*     @timescale                  - The execution time-scale of the projectile. Setting this to 0 will\r
//*                                   freeze the projectile in position until it is "unpaused".\r
//*\r
//*     @source                     - The source unit of the projectile being launched.\r
//*     @target                     - The target unit of the projectile being launched.\r
//*     @targetX                    - "x" coordinate of the projectile target.\r
//*     @targetY                    - "y" coordinate of the projectile target.\r
//*     @targetZ                    - "z" coordinate of the projectile target.\r
//*     @targetZOffset              - "z" coordinate offset of the projectile target.\r
//*\r
//* API: instance methods\r
//* ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
//*     @setTargetPos               - Updates a projectile's target with 3 coordinate input parameters.\r
//*\r
//*     @launch                     - Launches a projectile from one point to another with given input.\r
//*                                 @start      - The initial position vector.\r
//*                                 @finish     - The final position vector.\r
//*                                 @speed      - The velocity of the projectile in a 2D perspective.\r
//*                                 @arc        - The arc that the projectile will be launched at.\r
//*\r
//*     @destroy                    - Destroys a projectile, cleaning all of its members and deallocating\r
//*                                 it from the projectile engine in addition to removing the projectile\r
//*                                 from any "projectilegroup" it was included in.\r
//*\r
//* API: static methods\r
//* ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
//*     @create                     - Creates a projectile object from a unit handle.\r
//*\r
//*     @enumNearby                 - Gathers nearby projectiles in a specified "projectilegroup".\r
//*\r
//*\r
//* ########################################################################################################\r
//*\r
    readonly        unit            toUnit                      = null\r
    readonly        real            speed                                                   // In order to launch a projectile, a "speed" and "arc" input is necessary. These\r
    readonly        real            arc                                                     // values are stored in readonly-scope variables so that they can be referenced\r
//*                                                                                         // externally.\r
//*\r
    private         unit            PROP__target                = null                      // Both .priv_target and .priv_source can be referenced publicly by using the\r
    private         unit            PROP__source                = null                      // method operators without the "priv_" prefix.\r
    private         real            PROP__timescale             = 1.00\r
    private         real            PROP__collision             = COLLISION__default\r
    private         real            PROP__targetHeight          = 0\r
//*\r
//*\r
    public          boolean         activeTargetFollow          = DEFAULT__targetFollow     // These settings are all defaulted to the configuration constants that are\r
    public          boolean         activePitch                 = DEFAULT__facePitch        // declared above when the projectile is created. If the user wants to customize\r
    public          boolean         activeRotation              = DEFAULT__faceRotation     // these settings beyond their defaults (or change them mid-flight) then they can\r
    public          boolean         activeUnitCollision         = DEFAULT__unitCollision    // be referenced publicly and flagged on/off (true/false).\r
    public          boolean         activeDestCollision         = DEFAULT__destCollision\r
//*\r
//*\r
    public          boolean         destroyed                   = false\r
    public          boolean         toDestroy                   = DEFAULT__toExpire         // These flags are specific to the end-phase of the projectile flight. Flags that\r
    public          boolean         toKill                      = DEFAULT__toKill           // control whether the unit handle is killed/removed upon projectile destruction,\r
    public          boolean         toRemove                    = DEFAULT__toRemove         // and whether or not a projectile is destroyed upon its "finish" event.\r
//*\r
//*\r
    private         boolean         FLAG__onGround              = true\r
    private         boolean         FLAG__active                = false\r
    private         boolean         FLAG__targetFollow          = false\r
    private         boolean         FLAG__followUnit            = false\r
    private         boolean         FLAG__isPaused              = false\r
//*\r
//*\r
    private         vector          VECTOR__position                                // Each projectile allocates 5 vectors that control its motion. These vectors\r
    private         vector          VECTOR__velocity                                // are mainly initiated to 0-vectors except for the "position vector", which\r
    private         vector          VECTOR__acceleration                            // immediately occupies with the projectile's in-game coordinates.\r
    private         vector          VECTOR__target\r
    private         vector          VECTOR__start                                   // The starting-position is necessary to reference the "total" distance that\r
//*                                                                                 // the projectile has traveled from where it began (cosmetic calculations).\r
//*\r
    private         integer         DATA__index\r
    readonly static thistype array  DATA__stack\r
    readonly static integer         DATA__size                  = 0\r
    private static  timer           DATA__loop                  = CreateTimer()\r
    private static  constant real   DATA__loopRef               = SETTING__timeout\r
    private         real            DATA__timeLeft\r
//*\r
//*\r
    private static  boolexpr        FUNC__enumUnits             = null\r
    private static  boolexpr        FUNC__enumDests             = null\r
//*\r
//*\r
//*\r
//* ########################################################################################################\r
//* - MODULE IMPLEMENTATION -\r
    implement optional              ProjectileArt\r
//*\r
//* ########################################################################################################\r
//*\r
//* Position Interface\r
//* ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
    method operator x takes nothing returns real\r
        return VECTOR__position.x\r
    endmethod\r
    method operator y takes nothing returns real\r
        return VECTOR__position.y\r
    endmethod\r
    method operator z takes nothing returns real\r
        return VECTOR__position.z\r
    endmethod\r
//*\r
//*\r
//* Timescale Interface\r
//* ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
    method operator timescale takes nothing returns real\r
        if FLAG__isPaused then\r
            return 0.00\r
        endif\r
        return PROP__timescale\r
    endmethod\r
    method operator timescale= takes real r returns nothing\r
        if (r == 0) then\r
            set FLAG__isPaused = true\r
        else\r
            set FLAG__isPaused = false\r
            set PROP__timescale = r\r
        endif\r
    endmethod\r
//*\r
//*\r
//* Collision Interface\r
//* ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
    method operator collision takes nothing returns real\r
        return PROP__collision\r
    endmethod\r
    method operator collision= takes real r returns nothing\r
        if r > COLLISION__sizeMax then\r
            set r = COLLISION__sizeMax\r
        elseif r < 0 then\r
            set r = 0\r
        endif\r
        set PROP__collision = r\r
    endmethod\r
//*\r
//*\r
//* Source Interface\r
//* ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
    method operator source takes nothing returns unit\r
        return PROP__source\r
    endmethod\r
    method operator source= takes unit who returns nothing\r
        set PROP__source = who\r
    endmethod\r
//*\r
//*\r
//* Target Interface\r
//* ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
//* ========================================================================================================\r
    method operator target takes nothing returns unit           //* The target object (unit-only) can be\r
        return PROP__target                                     //* referenced at any time through the\r
                                                                //* projectile.\r
    endmethod\r
    method operator target= takes unit who returns nothing      //* The target can also be changed at any\r
        if GetUnitTypeId(who) != 0 then                         //* time; setting the target to "null" or\r
            set PROP__target = who                              //* even a removed unit will reset the\r
            set FLAG__followUnit = true                         //* effects of modifying the target.\r
        else\r
            set PROP__target = null                             //* If a target is selected then the system\r
            set FLAG__followUnit = false                        //* will automatically follow the unit's\r
        endif                                                   //* position as the target vector.\r
    endmethod\r
//*\r
//* ========================================================================================================\r
    method operator targetX takes nothing returns real\r
        return VECTOR__target.x\r
    endmethod\r
    method operator targetY takes nothing returns real\r
        return VECTOR__target.y\r
    endmethod\r
    method operator targetZ takes nothing returns real\r
        return VECTOR__target.z\r
    endmethod\r
//*\r
//* ========================================================================================================\r
    method operator targetZOffset takes nothing returns real\r
        return PROP__targetHeight\r
    endmethod\r
    method operator targetZOffset= takes real r returns nothing\r
        if r < 0 then\r
            set r = 0\r
        endif\r
        set PROP__targetHeight = r\r
    endmethod\r
//*\r
//* ========================================================================================================\r
    method setTargetPos takes real x1, real y1, real z1 returns boolean\r
        local real xA\r
        local real yA\r
        local vector v = VECTOR__velocity\r
        if (x1 != VECTOR__target.x) or (y1 != VECTOR__target.y) or (z1 != VECTOR__target.z) then\r
            set VECTOR__target.x    = x1\r
            set VECTOR__target.y    = y1\r
            set VECTOR__target.z    = z1 + PROP__targetHeight\r
            set xA                  = VECTOR__position.x\r
            set yA                  = VECTOR__position.y\r
\r
            set xA                  = (x1-xA)*(x1-xA) + (y1-yA)*(y1-yA)\r
            set yA                  = (v.x*v.x + v.y*v.y)/(thistype.DATA__loopRef*thistype.DATA__loopRef)\r
            set DATA__timeLeft      = SquareRoot(xA/yA)\r
\r
            set FLAG__targetFollow = true       // The "targetFollow" flag will be toggled to notify the\r
            return true                         // engine that the target has been changed from its\r
                                                // original position.\r
        endif\r
        return false\r
    endmethod\r
//*\r
//*\r
//* Destructor\r
//* ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
    method onDestroy takes nothing returns nothing\r
        local integer i\r
        if not (destroyed) then\r
            set thistype.DATA__size = thistype.DATA__size - 1\r
            set thistype.DATA__stack[DATA__index] = thistype.DATA__stack[thistype.DATA__size]\r
            set thistype.DATA__stack[DATA__index].DATA__index = DATA__index\r
            if (thistype.DATA__size == 0) then\r
                call PauseTimer(thistype.DATA__loop)\r
\r
            endif\r
            set totalProjectiles = totalProjectiles - 1\r
\r
            if LIBRARY_ProjectileArt then       // If the ProjectileArt module was implemented, this will execute\r
                call killModel( )               // a command to remove the model art.\r
            endif\r
            if toRemove then                    // The projectile unit handle can either be removed or killed,\r
                call RemoveUnit(toUnit)         // with removal in priority if they are both flagged.\r
            elseif toKill then\r
                call KillUnit(toUnit)\r
            endif\r
\r
            call VECTOR__position.destroy( )\r
            call VECTOR__velocity.destroy( )\r
            call VECTOR__acceleration.destroy( )\r
            call VECTOR__target.destroy( )\r
            call VECTOR__start.destroy( )\r
\r
            if HaveSavedInteger(projGroupTable, this, -1) then\r
                set i = LoadInteger(projGroupTable, this, -1) - 1\r
                loop\r
                    exitwhen i < 0\r
                    call projectilegroup(LoadInteger(projGroupTable, this, i)).remove(this)\r
                    set i = i - 1\r
                endloop\r
                call FlushChildHashtable(projGroupTable, this)\r
                call FlushChildHashtable(projGroupTable, this+8092)\r
            endif\r
            set destroyed = true\r
        endif\r
    endmethod\r
//*\r
//*\r
//* Projectile Enumeration\r
//* ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
    static method enumNearby takes projectilegroup g, real x, real y, real z, real radius returns nothing\r
        local integer i=0\r
        local real x2\r
        local real y2\r
        local real z2\r
        local real r2 = radius*radius\r
        local thistype p\r
        local vector v\r
        loop\r
            exitwhen i == DATA__size\r
            set p  = DATA__stack[i]\r
            set v  = p.VECTOR__position\r
            set x2 = v.x\r
            set y2 = v.y\r
            set z2 = v.z\r
            if ((x2-x)*(x2-x)+(y2-y)*(y2-y)+(z2-z)*(z2-z)) <= (r2) then\r
                call g.add(DATA__stack[i])\r
            endif\r
            set i=i+1\r
        endloop\r
    endmethod\r
//*\r
//*\r
//* Launch Projectile\r
//* ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
    method launch takes vector start, vector finish, real speed, real arc returns boolean\r
        local real d\r
        local real a\r
        local boolean instant = false\r
        if (start != 0) and (finish != 0) and not (FLAG__active) then\r
            set VECTOR__position.x      = start.x\r
            set VECTOR__position.y      = start.y\r
            set VECTOR__position.z      = start.z\r
            set VECTOR__target.x        = finish.x\r
            set VECTOR__target.y        = finish.y\r
            set VECTOR__target.z        = finish.z + PROP__targetHeight\r
            set VECTOR__start.x         = start.x\r
            set VECTOR__start.y         = start.y\r
            set VECTOR__start.z         = start.z\r
            set this.speed              = speed\r
            set this.arc                = arc\r
\r
            set d = SquareRoot((finish.x-start.x)*(finish.x-start.x) + (finish.y-start.y)*(finish.y-start.y))\r
            set a = Atan2(finish.y-start.y, finish.x-start.x)\r
\r
            if (d == 0) or (speed == 0) then\r
                set VECTOR__position.x      = VECTOR__target.x      // If the projectile speed is 0 or the distance to the target\r
                set VECTOR__position.y      = VECTOR__target.y      // is 0 then the projectile will be considered "instant", and\r
                set VECTOR__position.z      = VECTOR__target.z      // launch to its destination immediately.\r
                set DATA__timeLeft          = 0.00\r
                set instant                 = true\r
            else\r
                set DATA__timeLeft          = d/speed\r
                set VECTOR__acceleration.z  = (-8*arc*speed*speed/d)\r
                set VECTOR__velocity.x      = speed*Cos(a)  *thistype.DATA__loopRef\r
                set VECTOR__velocity.y      = speed*Sin(a)  *thistype.DATA__loopRef\r
                set VECTOR__velocity.z      = (-VECTOR__acceleration.z * (d/speed)/2 + (VECTOR__target.z-start.z)/(d/speed)) /*\r
                                                        */  *thistype.DATA__loopRef\r
                set VECTOR__acceleration.z  = VECTOR__acceleration.z *thistype.DATA__loopRef*thistype.DATA__loopRef\r
\r
            endif\r
\r
            call SetUnitX(toUnit, VECTOR__position.x)\r
            call SetUnitY(toUnit, VECTOR__position.y)\r
            call MoveLocation(loc, VECTOR__position.x, VECTOR__position.y)\r
            call SetUnitFlyHeight(toUnit, VECTOR__position.z-GetLocationZ(loc), 0)\r
\r
            call onStart( )\r
            set FLAG__active = true\r
            if instant then\r
                set FLAG__active = false\r
                call onFinish( )\r
                if (toDestroy and not destroyed) then\r
                    call destroy( )\r
                endif\r
            endif\r
            return true\r
        endif\r
        return false\r
    endmethod\r
//*\r
//* Filter Enumeration Methods\r
//* ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
//*     In order to efficiently cycle through nearby units and destructables it is necessary to use a\r
//*     filterfunc callback which is automatically executed by the enumeration natives. These two filters\r
//*     have global "boolexpr" references for efficient reference without having to use the Filter() native.\r
//*\r
    private static method doLoopDestFilter takes nothing returns boolean\r
        local destructable d = GetFilterDestructable()\r
        local real x         = GetDestructableX(d)\r
        local real y         = GetDestructableY(d)\r
        local real xB        = projRef.VECTOR__position.x\r
        local real yB        = projRef.VECTOR__position.y\r
        if ((xB-x)*(xB-x) + (yB-y)*(yB-y)) <= projRef.PROP__collision*projRef.PROP__collision then\r
            if projRef.isValidTargetDest(d) then\r
                call projRef.onDestCollision(d)\r
            endif\r
        endif               // Destructibles are picked if their x/y coordinates fall within a\r
        set d = null        // Circular area around the projectile.\r
        return false\r
    endmethod\r
    private static method doLoopEnum takes nothing returns boolean\r
        local unit filt = GetFilterUnit()\r
        local real xA   = GetUnitX(filt)\r
        local real yA   = GetUnitY(filt)\r
        local real xB   = projRef.VECTOR__position.x\r
        local real yB   = projRef.VECTOR__position.y\r
        if (((xA-xB)*(xA-xB) + (yA-yB)*(yA-yB)) <= projRef.PROP__collision*projRef.PROP__collision) then\r
            if (projRef.isValidTargetUnit(filt)) then\r
                call projRef.onUnitCollision(filt)\r
            endif\r
        endif\r
        set filt = null\r
        return false\r
    endmethod\r
//*\r
//* Control Loop Iterator\r
//* ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
//*     The loop will run through each member in the stack of projectiles and use it's acceleration and\r
//*     velocity to calculate its motion path. This control loop will detect when the projectile collides\r
//*     with units, destructables, or even the terrain; in addition to throwing a few interface methods\r
//*     that allow the user to customize the actions to his/her preference.\r
//*\r
    private static method doLoop takes nothing returns nothing\r
        local integer i = DATA__size - 1\r
        local thistype dat\r
        local vector vA\r
        local vector vB\r
        local vector vC\r
        local real x\r
        local real y\r
        local real z\r
        local real x2\r
        local real y2\r
        local real z2\r
        local real e\r
        local unit u\r
        loop\r
            exitwhen (i < 0)\r
            set dat = DATA__stack[i]\r
            if (dat != 0) then\r
                if dat.FLAG__active then\r
                    set e       = dat.timescale\r
                    set vA      = dat.VECTOR__velocity\r
                    set vB      = dat.VECTOR__acceleration\r
                    set vA.x    = vA.x + vB.x *e\r
                    set vA.y    = vA.y + vB.y *e\r
                    set vA.z    = vA.z + vB.z *e\r
                    set vB      = dat.VECTOR__position\r
                    set vB.x    = vB.x + vA.x *e\r
                    set vB.y    = vB.y + vA.y *e\r
                    set vB.z    = vB.z + vA.z *e\r
                else\r
                    set vA      = dat.VECTOR__velocity\r
                    set vB      = dat.VECTOR__position\r
                endif\r
\r
                set u = dat.toUnit\r
                set x = vB.x\r
                set y = vB.y\r
                set z = vB.z\r
                call SetUnitX(u, x)\r
                call SetUnitY(u, y)\r
                call MoveLocation(loc, x, y)\r
                call SetUnitFlyHeight(u, z-GetLocationZ(loc), 0)\r
\r
                set x2 = vA.x\r
                set y2 = vA.y\r
                set z2 = vA.z\r
                if (dat.FLAG__active) and (x2 != 0 or y2 != 0 or z2 != 0) then\r
                    if dat.activePitch then\r
                        call SetUnitAnimationByIndex(u, R2I(bj_RADTODEG*Atan2(z2, dat.speed*DATA__loopRef)+0.5)+90)\r
                        // This requires the dummy.mdx file that is included in xepreload. I should really make\r
                        // xepreload a requirement (perhaps optional requirement) of this system.\r
                    endif\r
                    if dat.activeRotation then\r
                        call SetUnitFacingTimed(u, Atan2(y2, x2)*bj_RADTODEG, 0)\r
                    endif\r
                endif\r
\r
                if dat != 0 then\r
                    if (z <= GetLocationZ(loc)) then\r
                        if not (dat.FLAG__onGround) then            // The ".onGround( )" method callback will only be executed\r
                            set dat.FLAG__onGround = true           // once upon hitting the ground, and not repeatedly if the\r
                            call dat.onGround( )                    // projectile remains under the terrain level.\r
                        endif\r
                    else\r
                        if (dat.FLAG__onGround) then\r
                            set dat.FLAG__onGround = false\r
                        endif\r
                    endif\r
                endif\r
\r
                if (dat.activeUnitCollision) and dat != 0 then // Unit Collision\r
                    set projRef = dat\r
                    call GroupEnumUnitsInRange(grp, x, y, dat.PROP__collision, FUNC__enumUnits)\r
                endif\r
                if (dat.activeDestCollision) and dat != 0 then // Destructable Collision\r
                    set projRef = dat\r
                    call SetRect(rct, 0, 0, dat.PROP__collision, dat.PROP__collision)\r
                    call MoveRectTo(rct, x, y)\r
                    call EnumDestructablesInRect(rct, FUNC__enumDests, null)\r
                endif\r
\r
                if (dat != 0) and (dat.FLAG__active) and (dat.activeTargetFollow) then\r
                    if (dat.FLAG__followUnit) and GetUnitTypeId(dat.target) != 0 then\r
                        set x = GetUnitX(dat.target)\r
                        set y = GetUnitY(dat.target)\r
                        call MoveLocation(loc, x, y)\r
                        set z = GetLocationZ(loc)+GetUnitFlyHeight(dat.target)\r
\r
                        call dat.setTargetPos(x, y, z)\r
                    endif\r
                    if (dat.FLAG__targetFollow) then\r
                        set vC           = dat.VECTOR__target\r
                        set x            = Atan2(vC.y-vB.y, vC.x-vB.x)                                      // Direction To Target (radians)\r
                        set y            = SquareRoot((vC.x-vB.x)*(vC.x-vB.x) + (vC.y-vB.y)*(vC.y-vB.y))    // Distance To Target\r
                        set z2           = vC.z-vB.z                                                        // Height Difference\r
\r
                        set vA.x         = dat.speed * Cos(x) * DATA__loopRef\r
                        set vA.y         = dat.speed * Sin(x) * DATA__loopRef\r
                        set vB           = dat.VECTOR__start\r
                        set x            = SquareRoot((vB.x-vC.x)*(vB.x-vC.x) + (vB.y-vC.y)*(vB.y-vC.y))    // Total Distance\r
\r
                        set dat.VECTOR__acceleration.z  = -8*dat.arc*dat.speed*dat.speed/x\r
                        set vA.z                        = -dat.VECTOR__acceleration.z * y/(dat.speed*2) + dat.speed*z2/y\r
\r
                        set dat.VECTOR__acceleration.z  = dat.VECTOR__acceleration.z   *DATA__loopRef*DATA__loopRef\r
                        set vA.z                        = vA.z                         *DATA__loopRef\r
                    endif\r
                endif\r
\r
                if dat.FLAG__active then\r
                    if not dat.FLAG__isPaused then\r
                        set dat.DATA__timeLeft = dat.DATA__timeLeft - (DATA__loopRef*dat.timescale)\r
                    endif\r
                    if dat.DATA__timeLeft <= 0.00  then\r
                        set dat.FLAG__active = false\r
                        call dat.onFinish( )\r
                        if (dat.toDestroy and not dat.destroyed) then\r
                            call dat.destroy( )\r
                        endif\r
                    endif\r
                endif\r
            endif\r
            set i = i - 1\r
        endloop\r
        set u = null\r
    endmethod\r
//*\r
//*\r
//* Constructor\r
//* ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
    static method create takes unit u returns thistype\r
        local thistype dat  = thistype.allocate()\r
        local real x        = GetUnitX(u)\r
        local real y        = GetUnitY(u)\r
\r
        call UnitAddAbility(u, ID__flyHeightModifier)\r
        call UnitRemoveAbility(u, ID__flyHeightModifier)\r
        if DATA__size == 0 then\r
            call TimerStart(DATA__loop, DATA__loopRef, true, function thistype.doLoop)\r
\r
        endif\r
        call MoveLocation(loc, x, y)\r
        set totalProjectiles = totalProjectiles + 1\r
\r
        set dat.toUnit                  = u\r
        set dat.DATA__index             = DATA__size\r
        set dat.VECTOR__position        = vector.create(x, y, GetLocationZ(loc)+GetUnitFlyHeight(u))\r
        set dat.VECTOR__target          = vector.create(0, 0, 0)\r
        set dat.VECTOR__velocity        = vector.create(0, 0, 0)\r
        set dat.VECTOR__acceleration    = vector.create(0, 0, 0)\r
        set dat.VECTOR__start           = vector.create(0, 0, 0)\r
        set DATA__stack[DATA__size]     = dat\r
        set DATA__size                  = DATA__size + 1\r
\r
        return dat\r
    endmethod\r
//*\r
//*\r
//* Setup & Initialization\r
//* ¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯¯\r
    private static method onInit takes nothing returns nothing\r
        set rct = Rect(0, 0, COLLISION__sizeMax, COLLISION__sizeMax)\r
\r
        set FUNC__enumUnits = Filter(function thistype.doLoopEnum)\r
        set FUNC__enumDests = Filter(function thistype.doLoopDestFilter)\r
\r
    endmethod\r
//*\r
//*\r
//*********************************************************************************************************\r
endstruct\r
\r
\r
\r
\r
endlibrary`,kg=`library Vector\r
\r
//*****************************************************************\r
//*  VECTOR LIBRARY\r
//*\r
//*  written by: Anitarf\r
//*\r
//*  The library contains a struct named vector, which represents a\r
//*  point in 3D space. As such, it has three real members, one for\r
//*  each coordinate: x, y, z. It also has the following methods:\r
//*\r
//*        static method create takes real x, real y, real z returns vector\r
//*  Creates a new vector with the given coordinates.\r
//*\r
//*        method getLength takes nothing returns real\r
//*  Returns the length of the vector it is called on.\r
//*\r
//*        static method sum takes vector augend, vector addend returns vector\r
//*  Returns the sum of two vectors as a new vector.\r
//*\r
//*        method add takes vector addend returns nothing\r
//*  Similar to sum, except that it doesn't create a new vector for the result,\r
//*  but changes the vector it is called on by adding the "added" to it.\r
//*\r
//*        static method difference takes vector minuend, vector subtrahend returns vector\r
//*  Returns the difference between two vectors as a new vector.\r
//*\r
//*        method subtract takes vector subtrahend returns nothing\r
//*  Similar to difference, except that it doesn't create a new vector for the result,\r
//*  but changes the vector it is called on by subtracting the "subtrahend" from it.\r
//*\r
//*        method scale takes real factor returns nothing\r
//*  Scales the vector it is called on by the given factor.\r
//*\r
//*        method setLength takes real length returns nothing\r
//*  Sets the length of the vector it is called on to the given value, maintaining its orientation.\r
//*\r
//*        static method dotProduct takes vector a, vector b returns real\r
//*  Calculates the dot product (also called scalar product) of two vectors.\r
//*\r
//*        static method crossProduct takes vector a, vector b returns vector\r
//*  Calculates the cross product (also called vector product) of two vectors\r
//*  and returns it as a new vector.\r
//*\r
//*        static method tripleProductScalar takes vector a, vector b, vector c returns real\r
//*  Calculates the triple scalar product of three vectors.\r
//*\r
//*        static method tripleProductVector takes vector a, vector b, vector c returns vector\r
//*  Calculates the triple vector product of three vectors and returns it as a new vector.\r
//*\r
//*\r
//*        static method projectionVector takes vector projected, vector direction returns vector\r
//*  Calculates the projection of the vector "projected" onto the vector "direction"\r
//*  and returns it as a new vector.\r
//*  Returns null if the vector "direction" has a length of 0.\r
//*\r
//*        method projectVector takes vector direction returns nothing\r
//*  Projects the vector it is called on onto the vector "direction".\r
//*  Does nothing if the vector "direction" has a length of 0.\r
//*\r
//*        static method projectionPlane takes vector projected, vector normal returns vector\r
//*  Calculates the projection of the vector "projected" onto a plane defined by\r
//*  its normal vector and returns it as a new vector.\r
//*  Returns null if the vector "normal" has a length of 0.\r
//*\r
//*        method projectPlane takes vector normal returns nothing\r
//*  Projects the vector it is called on onto a plane defined by its normal vector.\r
//*  Does nothing if the vector "normal" has a length of 0.\r
//*\r
//*        static method getAngle takes vector a, vector b returns real\r
//*  Returns the angle between two vectors, in radians, returns a value between 0 and pi.\r
//*  Returns 0.0 if any of the vectors are 0 units long.\r
//*\r
//*        method rotate takes vector axis, real angle returns nothing\r
//*  Rotates the vector it is called on around the axis defined by the vector "axis"\r
//*  by the given angle, which should be input in radians.\r
//*  Does nothing if axis is 0 units long.\r
//*\r
//*\r
//*        static method createTerrainPoint takes real x, real y returns vector\r
//*  Creates a vector to the given terrain coordinate, taking its z height into account.\r
//*\r
//*        method getTerrainPoint takes real x, real y returns nothing\r
//*  Sets the vector it is called on to the given terrain coordinate, taking its z height into account.\r
//*\r
//*        static method createTerrainNormal takes real x, real y, real sampleRadius returns vector\r
//*  Creates the normal vector of the terrain at given coordinates. "sampleRadius" defines\r
//*  how far apart the reference points will be, if they are further apart, the result will\r
//*  be an impression of smoother terrain; normaly the value should be between 0 and 128.\r
//*\r
//*        method getTerrainNormal takes real x, real y, real sampleRadius returns nothing\r
//*  Sets the vector it is called on to the normal of the terrain at given coordinates.\r
//*\r
//*\r
//*        method isInCylinder takes vector cylinderOrigin, vector cylinderHeight, real cylinderRadius returns boolean\r
//*  Determines if a point is within a given cylinder. The cylinder's origin vector points\r
//*  to the center of one of the two paralel circular sides, and the height vector points\r
//*  from the origin point to the center of the other of the two paralel circular sides.\r
//*  Returns false if the point is not in the cylinder or if the vector cylinderHeight is 0 units long.\r
//*\r
//*        method isInCone takes vector coneOrigin, vector coneHeight, real coneRadius returns boolean\r
//*  Determines if a point is within a given cone. The cone's origin vector points to the\r
//*  center of the circular side, and the height vector points from the origin point to\r
//*  the tip of the cone.\r
//*  Returns false if the point is not in the cylinder or if the vector coneHeight is 0 units long.\r
//*\r
//*        method isInSphere takes vector sphereOrigin, real sphereRadius returns boolean\r
//*  Determines if a point is within a give sphere. The sphere's origin vector points to the\r
//*  center of the sphere.\r
//*  Returns false if the point is not in the sphere.\r
//*****************************************************************\r
\r
    struct vector\r
        real x\r
        real y\r
        real z\r
\r
        static method create takes real x, real y, real z returns vector\r
            local vector v = vector.allocate()\r
            set v.x=x\r
            set v.y=y\r
            set v.z=z\r
            return v\r
        endmethod\r
\r
        method getLength takes nothing returns real\r
          return SquareRoot(.x*.x + .y*.y + .z*.z)\r
        endmethod\r
\r
        static method sum takes vector augend, vector addend returns vector\r
            local vector v = vector.allocate()\r
            set v.x = augend.x+addend.x\r
            set v.y = augend.y+addend.y\r
            set v.z = augend.z+addend.z\r
            return v\r
        endmethod\r
        method add takes vector addend returns nothing\r
            set this.x=this.x+addend.x\r
            set this.y=this.y+addend.y\r
            set this.z=this.z+addend.z\r
        endmethod\r
\r
        static method difference takes vector minuend, vector subtrahend returns vector\r
            local vector v = vector.allocate()\r
            set v.x = minuend.x-subtrahend.x\r
            set v.y = minuend.y-subtrahend.y\r
            set v.z = minuend.z-subtrahend.z\r
            return v\r
        endmethod\r
        method subtract takes vector subtrahend returns nothing\r
            set this.x=this.x-subtrahend.x\r
            set this.y=this.y-subtrahend.y\r
            set this.z=this.z-subtrahend.z\r
        endmethod\r
\r
        method scale takes real factor returns nothing\r
            set this.x=this.x*factor\r
            set this.y=this.y*factor\r
            set this.z=this.z*factor\r
        endmethod\r
\r
        method setLength takes real length returns nothing\r
            local real l = SquareRoot(.x*.x + .y*.y + .z*.z)\r
            if l == 0.0 then\r
                debug call BJDebugMsg("vector.setLength error: The length of the vector is 0.0!")\r
                return\r
            endif\r
            set l = length/l\r
            set this.x = this.x*l\r
            set this.y = this.y*l\r
            set this.z = this.z*l\r
        endmethod\r
\r
        static method dotProduct takes vector a, vector b returns real\r
            return (a.x*b.x+a.y*b.y+a.z*b.z)\r
        endmethod\r
\r
        static method crossProduct takes vector a, vector b returns vector\r
            local vector v = vector.allocate()\r
            set v.x = a.y*b.z - a.z*b.y\r
            set v.y = a.z*b.x - a.x*b.z\r
            set v.z = a.x*b.y - a.y*b.x\r
            return v\r
        endmethod\r
\r
        static method tripleProductScalar takes vector a, vector b, vector c returns real\r
            return ((a.y*b.z - a.z*b.y)*c.x+(a.z*b.x - a.x*b.z)*c.y+(a.x*b.y - a.y*b.x)*c.z)\r
        endmethod\r
\r
        static method tripleProductVector takes vector a, vector b, vector c returns vector\r
            local vector v = vector.allocate()\r
            local real n = a.x*c.x+a.y*c.y+a.z*c.z\r
            local real m = a.x*b.x+a.y*b.y+a.z*b.z\r
            set v.x = b.x*n-c.x*m\r
            set v.y = b.y*n-c.y*m\r
            set v.z = b.z*n-c.z*m\r
            return v\r
        endmethod\r
\r
// ================================================================\r
\r
        static method projectionVector takes vector projected, vector direction returns vector\r
            local vector v = vector.allocate()\r
            local real l = direction.x*direction.x+direction.y*direction.y+direction.z*direction.z\r
            if l == 0.0 then\r
                call v.destroy()\r
                debug call BJDebugMsg("vector.projectionVector error: The length of the direction vector is 0.0!")\r
                return 0\r
            endif\r
            set l = (projected.x*direction.x+projected.y*direction.y+projected.z*direction.z) / l\r
            set v.x = direction.x*l\r
            set v.y = direction.y*l\r
            set v.z = direction.z*l\r
            return v\r
        endmethod\r
        method projectVector takes vector direction returns nothing\r
            local real l = direction.x*direction.x+direction.y*direction.y+direction.z*direction.z\r
            if l == 0.0 then\r
                debug call BJDebugMsg("vector.projectVector error: The length of the direction vector is 0.0!")\r
                return\r
            endif\r
            set l = (this.x*direction.x+this.y*direction.y+this.z*direction.z) / l\r
            set this.x = direction.x*l\r
            set this.y = direction.y*l\r
            set this.z = direction.z*l\r
        endmethod\r
\r
        static method projectionPlane takes vector projected, vector normal returns vector\r
            local vector v = vector.allocate()\r
            local real l = normal.x*normal.x+normal.y*normal.y+normal.z*normal.z\r
            if l == 0.0 then\r
                call v.destroy()\r
                debug call BJDebugMsg("vector.projectionPlane error: The length of the normal vector is 0.0!")\r
                return 0\r
            endif\r
            set l = (projected.x*normal.x+projected.y*normal.y+projected.z*normal.z) / l\r
            set v.x = projected.x - normal.x*l\r
            set v.y = projected.y - normal.y*l\r
            set v.z = projected.z - normal.z*l\r
            return v\r
        endmethod\r
        method projectPlane takes vector normal returns nothing\r
            local real l = normal.x*normal.x+normal.y*normal.y+normal.z*normal.z\r
            if l == 0.0 then\r
                debug call BJDebugMsg("vector.projectPlane error: The length of the normal vector is 0.0!")\r
                return\r
            endif\r
            set l = (this.x*normal.x+this.y*normal.y+this.z*normal.z) / l\r
            set this.x = this.x - normal.x*l\r
            set this.y = this.y - normal.y*l\r
            set this.z = this.z - normal.z*l\r
        endmethod\r
\r
        static method getAngle takes vector a, vector b returns real\r
            local real l = SquareRoot(a.x*a.x + a.y*a.y + a.z*a.z)*SquareRoot(b.x*b.x + b.y*b.y + b.z*b.z)\r
            if l == 0 then\r
                debug call BJDebugMsg("vector.getAngle error: The length of at least one of the vectors is 0.0!")\r
                return 0.0\r
            endif\r
            return Acos((a.x*b.x+a.y*b.y+a.z*b.z)/l) //angle is returned in radians\r
        endmethod\r
\r
        method rotate takes vector axis, real angle returns nothing //angle is taken in radians\r
            local real xx\r
            local real xy\r
            local real xz\r
            local real yx\r
            local real yy\r
            local real yz\r
            local real zx\r
            local real zy\r
            local real zz\r
            local real al = axis.x*axis.x+axis.y*axis.y+axis.z*axis.z //axis length^2\r
            local real f\r
            local real c = Cos(angle)\r
            local real s = Sin(angle)\r
            if al == 0.0 then\r
                debug call BJDebugMsg("vector.rotate error: The length of the axis vector is 0.0!")\r
                return\r
            endif\r
            set f = (this.x*axis.x+this.y*axis.y+this.z*axis.z) / al\r
            set zx = axis.x*f\r
            set zy = axis.y*f\r
            set zz = axis.z*f //axis component of rotated vector\r
            set xx = this.x-zx\r
            set xy = this.y-zy\r
            set xz = this.z-zz //component of vector perpendicular to axis\r
            set al = SquareRoot(al)\r
            set yx = (axis.y*xz - axis.z*xy)/al\r
            set yy = (axis.z*xx - axis.x*xz)/al //y same length as x by using cross product and dividing with axis length\r
            set yz = (axis.x*xy - axis.y*xx)/al //x,y - coordinate system in which we rotate\r
            set this.x=xx*c+yx*s+zx\r
            set this.y=xy*c+yy*s+zy\r
            set this.z=xz*c+yz*s+zz\r
        endmethod\r
\r
// ================================================================\r
\r
        private static location loc = Location(0.0,0.0)\r
\r
        static method createTerrainPoint takes real x, real y returns vector\r
            local vector v = vector.allocate()\r
            call MoveLocation(vector.loc,x,y)\r
            set v.x=x\r
            set v.y=y\r
            set v.z=GetLocationZ(loc)\r
            return v\r
        endmethod\r
        method getTerrainPoint takes real x, real y returns nothing\r
            call MoveLocation(vector.loc,x,y)\r
            set this.x=x\r
            set this.y=y\r
            set this.z=GetLocationZ(loc)\r
        endmethod\r
\r
        static method createTerrainNormal takes real x, real y, real sampleRadius returns vector\r
            local vector v = vector.allocate()\r
            local real zx\r
            local real zy\r
            call MoveLocation(vector.loc, x-sampleRadius, y)\r
            set zx=GetLocationZ(vector.loc)\r
            call MoveLocation(vector.loc, x+sampleRadius, y)\r
            set zx=zx-GetLocationZ(vector.loc)\r
            call MoveLocation(vector.loc, x, y-sampleRadius)\r
            set zy=GetLocationZ(vector.loc)\r
            call MoveLocation(vector.loc, x, y+sampleRadius)\r
            set zy=zy-GetLocationZ(vector.loc)\r
            set sampleRadius=2*sampleRadius\r
            set v.x = zx*sampleRadius\r
            set v.y = zy*sampleRadius\r
            set v.z = sampleRadius*sampleRadius\r
            return v\r
        endmethod\r
        method getTerrainNormal takes real x, real y, real sampleRadius returns nothing\r
            local real zx\r
            local real zy\r
            call MoveLocation(vector.loc, x-sampleRadius, y)\r
            set zx=GetLocationZ(vector.loc)\r
            call MoveLocation(vector.loc, x+sampleRadius, y)\r
            set zx=zx-GetLocationZ(vector.loc)\r
            call MoveLocation(vector.loc, x, y-sampleRadius)\r
            set zy=GetLocationZ(vector.loc)\r
            call MoveLocation(vector.loc, x, y+sampleRadius)\r
            set zy=zy-GetLocationZ(vector.loc)\r
            set sampleRadius=2*sampleRadius\r
            set this.x = zx*sampleRadius\r
            set this.y = zy*sampleRadius\r
            set this.z = sampleRadius*sampleRadius\r
        endmethod\r
\r
// ================================================================\r
\r
        method isInCylinder takes vector cylinderOrigin, vector cylinderHeight, real cylinderRadius returns boolean\r
            local real l\r
\r
            local real x = this.x-cylinderOrigin.x\r
            local real y = this.y-cylinderOrigin.y\r
            local real z = this.z-cylinderOrigin.z\r
            if x*cylinderHeight.x+y*cylinderHeight.y+z*cylinderHeight.z < 0.0 then //point below cylinder\r
                return false\r
            endif\r
\r
            set x = x-cylinderHeight.x\r
            set y = y-cylinderHeight.y\r
            set z = z-cylinderHeight.z\r
            if x*cylinderHeight.x+y*cylinderHeight.y+z*cylinderHeight.z > 0.0 then //point above cylinder\r
                return false\r
            endif\r
\r
            set l = cylinderHeight.x*cylinderHeight.x+cylinderHeight.y*cylinderHeight.y+cylinderHeight.z*cylinderHeight.z\r
            if l == 0.0 then\r
                debug call BJDebugMsg("vector.isInCylinder error: The length of the cylinderHeight vector is 0.0!")\r
                return false\r
            endif\r
            set l = (x*cylinderHeight.x+y*cylinderHeight.y+z*cylinderHeight.z) / l\r
            set x = x - cylinderHeight.x*l\r
            set y = y - cylinderHeight.y*l\r
            set z = z - cylinderHeight.z*l\r
            if x*x+y*y+z*z > cylinderRadius*cylinderRadius then //point outside cylinder\r
                return false\r
            endif\r
\r
            return true\r
        endmethod\r
\r
        method isInCone takes vector coneOrigin, vector coneHeight, real coneRadius returns boolean\r
            local real l\r
\r
            local real x = this.x-coneOrigin.x\r
            local real y = this.y-coneOrigin.y\r
            local real z = this.z-coneOrigin.z\r
            if x*coneHeight.x+y*coneHeight.y+z*coneHeight.z < 0.0 then //point below cone\r
                return false\r
            endif\r
\r
            set l = coneHeight.x*coneHeight.x+coneHeight.y*coneHeight.y+coneHeight.z*coneHeight.z\r
            if l == 0.0 then\r
                debug call BJDebugMsg("vector.isInCone error: The length of the coneHeight vector is 0.0!")\r
                return false\r
            endif\r
            set l = (x*coneHeight.x+y*coneHeight.y+z*coneHeight.z) / l\r
            set x = x - coneHeight.x*l\r
            set y = y - coneHeight.y*l\r
            set z = z - coneHeight.z*l\r
            if SquareRoot(x*x+y*y+z*z) > coneRadius*(1.0-l) then //point outside cone\r
                return false\r
            endif\r
\r
            return true\r
        endmethod\r
\r
        method isInSphere takes vector sphereOrigin, real sphereRadius returns boolean\r
            if sphereRadius*sphereRadius < ((this.x-sphereOrigin.x)*(this.x-sphereOrigin.x)+(this.y-sphereOrigin.y)*(this.y-sphereOrigin.y)+(this.z-sphereOrigin.z)*(this.z-sphereOrigin.z)) then\r
                return false\r
            endif\r
            return true\r
        endmethod\r
    endstruct\r
\r
endlibrary\r
library VectorLib requires Vector // For backwards compatibility.\r
endlibrary`,ad=[{name:"Damage Engine",source:bg},{name:"RetroFade",source:xg},{name:"Table",source:Gg},{name:"Custom Projectiles",source:Yg,dependencies:[kg]}],ll={"Damage Engine":{description:"One of vJASS’s best-known systems. Detect and modify damage events through a mature framework used by GUI triggers and vJASS resources.",resourceUrl:"https://www.hiveworkshop.com/threads/damage-engine-5-a-0-0.201016/"},RetroFade:{description:"A compact Zinc example to compare brace syntax with Lua."},Table:{description:"A long-standing staple in vJASS maps. It provides shared hashtable-backed storage with typed access and a rich multi-dimensional API.",resourceUrl:"https://www.hiveworkshop.com/threads/lua-vjass-new-table.188084/"},"Custom Projectiles":{description:"Berb’s classic vJASS projectile system. It requires Vector, demonstrating how dependencies join the same conversion.",resourceUrl:"https://www.hiveworkshop.com/threads/system-custom-projectiles.162121/"}},wg=()=>{const e=W.useContext(Mn);return L.jsxs("div",{className:"examples-panel",children:[L.jsxs("div",{className:"examples-heading",children:[L.jsxs("div",{children:[L.jsx("span",{className:"guide-eyebrow",children:"START WITH A SAMPLE"}),L.jsx("h2",{children:"Explore a translation"})]}),L.jsx("p",{children:"Examples open in their own source tabs and convert into matching Lua output tabs."})]}),L.jsx("div",{className:"example-actions",children:ad.map(t=>L.jsxs("article",{className:"example-card",children:[L.jsxs("div",{className:"example-card-heading",children:[L.jsx("span",{className:"example-kind",children:"dependencies"in t?"vJASS · DEPENDENCY":t.name==="RetroFade"?"ZINC":"vJASS"}),L.jsx("span",{className:"example-index",children:String(ad.indexOf(t)+1).padStart(2,"0")})]}),L.jsx("h3",{children:t.name}),L.jsx("p",{children:ll[t.name].description}),ll[t.name].resourceUrl&&L.jsxs("a",{className:"example-reference",href:ll[t.name].resourceUrl,target:"_blank",rel:"noreferrer",children:["HiveWorkshop resource ",L.jsx("span",{"aria-hidden":"true",children:"↗"})]}),L.jsxs("button",{type:"button",className:"example-open","aria-label":`Open ${t.name} example`,onClick:()=>Ca(e,t.source,"dependencies"in t?t.dependencies:[]),children:[L.jsx("span",{children:"Open example"}),L.jsx("span",{"aria-hidden":"true",children:"→"})]})]},t.name))})]})};const Hg=()=>{const e={how:{title:"How to use",component:Og},examples:{title:"Examples",component:wg},reqs:{title:"Requirements",component:Mg},opt:{title:"Optional",component:Pg},faq:{title:"FAQs",component:Ug}},[t,n]=W.useState("how");return L.jsxs("div",{className:"footer",children:[L.jsx("div",{className:"tab-buttons",role:"tablist","aria-label":"Information",children:Object.entries(e).map(([r,{title:a}])=>L.jsx("button",{type:"button",role:"tab","aria-selected":t===r,"aria-controls":`tab-panel-${r}`,className:t===r?"active":"",onClick:()=>n(r),children:a},r))}),L.jsx("div",{id:`tab-panel-${t}`,role:"tabpanel",className:"tab-panel",children:Zt.createElement(e[t].component)})]})};const jg=()=>{const e=Mm();return L.jsx("div",{className:"app",children:L.jsxs(Mn.Provider,{value:e,children:[L.jsxs("header",{className:"app-header",children:[L.jsxs("div",{className:"app-brand",children:[L.jsxs("div",{className:"brand-kicker",children:[L.jsx("span",{className:"brand-kicker-dot"})," WARCRAFT III · SOURCE TRANSPILER"]}),L.jsxs("h1",{children:["vJass",L.jsx("span",{children:"2Lua"})]}),L.jsx("p",{children:"Transcompile vJASS and Zinc into Warcraft III Lua."})]}),L.jsx(Ng,{})]}),L.jsx("div",{className:"editor-area",children:L.jsx(Rg,{})}),L.jsx(jE,{}),L.jsx(Hg,{})]})})};sl.createRoot(document.getElementById("root")).render(L.jsx(Zt.StrictMode,{children:L.jsx(jg,{})}));
