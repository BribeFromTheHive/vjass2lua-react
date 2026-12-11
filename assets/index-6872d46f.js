(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(a){if(a.ep)return;a.ep=!0;const i=n(a);fetch(a.href,i)}})();var Ro=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function nd(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var rd={exports:{}},qi={},ad={exports:{}},ue={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ca=Symbol.for("react.element"),dT=Symbol.for("react.portal"),_T=Symbol.for("react.fragment"),ET=Symbol.for("react.strict_mode"),TT=Symbol.for("react.profiler"),fT=Symbol.for("react.provider"),IT=Symbol.for("react.context"),gT=Symbol.for("react.forward_ref"),AT=Symbol.for("react.suspense"),mT=Symbol.for("react.memo"),pT=Symbol.for("react.lazy"),pu=Symbol.iterator;function hT(e){return e===null||typeof e!="object"?null:(e=pu&&e[pu]||e["@@iterator"],typeof e=="function"?e:null)}var id={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},od=Object.assign,ld={};function Cr(e,t,n){this.props=e,this.context=t,this.refs=ld,this.updater=n||id}Cr.prototype.isReactComponent={};Cr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Cr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function sd(){}sd.prototype=Cr.prototype;function us(e,t,n){this.props=e,this.context=t,this.refs=ld,this.updater=n||id}var cs=us.prototype=new sd;cs.constructor=us;od(cs,Cr.prototype);cs.isPureReactComponent=!0;var hu=Array.isArray,ud=Object.prototype.hasOwnProperty,ds={current:null},cd={key:!0,ref:!0,__self:!0,__source:!0};function dd(e,t,n){var r,a={},i=null,o=null;if(t!=null)for(r in t.ref!==void 0&&(o=t.ref),t.key!==void 0&&(i=""+t.key),t)ud.call(t,r)&&!cd.hasOwnProperty(r)&&(a[r]=t[r]);var l=arguments.length-2;if(l===1)a.children=n;else if(1<l){for(var s=Array(l),u=0;u<l;u++)s[u]=arguments[u+2];a.children=s}if(e&&e.defaultProps)for(r in l=e.defaultProps,l)a[r]===void 0&&(a[r]=l[r]);return{$$typeof:Ca,type:e,key:i,ref:o,props:a,_owner:ds.current}}function ST(e,t){return{$$typeof:Ca,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function _s(e){return typeof e=="object"&&e!==null&&e.$$typeof===Ca}function LT(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Su=/\/+/g;function yo(e,t){return typeof e=="object"&&e!==null&&e.key!=null?LT(""+e.key):t.toString(36)}function si(e,t,n,r,a){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(i){case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case Ca:case dT:o=!0}}if(o)return o=e,a=a(o),e=r===""?"."+yo(o,0):r,hu(a)?(n="",e!=null&&(n=e.replace(Su,"$&/")+"/"),si(a,t,n,"",function(u){return u})):a!=null&&(_s(a)&&(a=ST(a,n+(!a.key||o&&o.key===a.key?"":(""+a.key).replace(Su,"$&/")+"/")+e)),t.push(a)),1;if(o=0,r=r===""?".":r+":",hu(e))for(var l=0;l<e.length;l++){i=e[l];var s=r+yo(i,l);o+=si(i,t,n,s,a)}else if(s=hT(e),typeof s=="function")for(e=s.call(e),l=0;!(i=e.next()).done;)i=i.value,s=r+yo(i,l++),o+=si(i,t,n,s,a);else if(i==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return o}function Ha(e,t,n){if(e==null)return e;var r=[],a=0;return si(e,r,"","",function(i){return t.call(n,i,a++)}),r}function RT(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Ze={current:null},ui={transition:null},yT={ReactCurrentDispatcher:Ze,ReactCurrentBatchConfig:ui,ReactCurrentOwner:ds};ue.Children={map:Ha,forEach:function(e,t,n){Ha(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Ha(e,function(){t++}),t},toArray:function(e){return Ha(e,function(t){return t})||[]},only:function(e){if(!_s(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};ue.Component=Cr;ue.Fragment=_T;ue.Profiler=TT;ue.PureComponent=us;ue.StrictMode=ET;ue.Suspense=AT;ue.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=yT;ue.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=od({},e.props),a=e.key,i=e.ref,o=e._owner;if(t!=null){if(t.ref!==void 0&&(i=t.ref,o=ds.current),t.key!==void 0&&(a=""+t.key),e.type&&e.type.defaultProps)var l=e.type.defaultProps;for(s in t)ud.call(t,s)&&!cd.hasOwnProperty(s)&&(r[s]=t[s]===void 0&&l!==void 0?l[s]:t[s])}var s=arguments.length-2;if(s===1)r.children=n;else if(1<s){l=Array(s);for(var u=0;u<s;u++)l[u]=arguments[u+2];r.children=l}return{$$typeof:Ca,type:e.type,key:a,ref:i,props:r,_owner:o}};ue.createContext=function(e){return e={$$typeof:IT,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:fT,_context:e},e.Consumer=e};ue.createElement=dd;ue.createFactory=function(e){var t=dd.bind(null,e);return t.type=e,t};ue.createRef=function(){return{current:null}};ue.forwardRef=function(e){return{$$typeof:gT,render:e}};ue.isValidElement=_s;ue.lazy=function(e){return{$$typeof:pT,_payload:{_status:-1,_result:e},_init:RT}};ue.memo=function(e,t){return{$$typeof:mT,type:e,compare:t===void 0?null:t}};ue.startTransition=function(e){var t=ui.transition;ui.transition={};try{e()}finally{ui.transition=t}};ue.unstable_act=function(){throw Error("act(...) is not supported in production builds of React.")};ue.useCallback=function(e,t){return Ze.current.useCallback(e,t)};ue.useContext=function(e){return Ze.current.useContext(e)};ue.useDebugValue=function(){};ue.useDeferredValue=function(e){return Ze.current.useDeferredValue(e)};ue.useEffect=function(e,t){return Ze.current.useEffect(e,t)};ue.useId=function(){return Ze.current.useId()};ue.useImperativeHandle=function(e,t,n){return Ze.current.useImperativeHandle(e,t,n)};ue.useInsertionEffect=function(e,t){return Ze.current.useInsertionEffect(e,t)};ue.useLayoutEffect=function(e,t){return Ze.current.useLayoutEffect(e,t)};ue.useMemo=function(e,t){return Ze.current.useMemo(e,t)};ue.useReducer=function(e,t,n){return Ze.current.useReducer(e,t,n)};ue.useRef=function(e){return Ze.current.useRef(e)};ue.useState=function(e){return Ze.current.useState(e)};ue.useSyncExternalStore=function(e,t,n){return Ze.current.useSyncExternalStore(e,t,n)};ue.useTransition=function(){return Ze.current.useTransition()};ue.version="18.2.0";ad.exports=ue;var Y=ad.exports;const Qt=nd(Y);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vT=Y,NT=Symbol.for("react.element"),DT=Symbol.for("react.fragment"),OT=Object.prototype.hasOwnProperty,CT=vT.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,BT={key:!0,ref:!0,__self:!0,__source:!0};function _d(e,t,n){var r,a={},i=null,o=null;n!==void 0&&(i=""+n),t.key!==void 0&&(i=""+t.key),t.ref!==void 0&&(o=t.ref);for(r in t)OT.call(t,r)&&!BT.hasOwnProperty(r)&&(a[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)a[r]===void 0&&(a[r]=t[r]);return{$$typeof:NT,type:e,key:i,ref:o,props:a,_owner:CT.current}}qi.Fragment=DT;qi.jsx=_d;qi.jsxs=_d;rd.exports=qi;var S=rd.exports,sl={},Ed={exports:{}},ft={},Td={exports:{}},fd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(U,p){var R=U.length;U.push(p);e:for(;0<R;){var M=R-1>>>1,w=U[M];if(0<a(w,p))U[M]=p,U[R]=w,R=M;else break e}}function n(U){return U.length===0?null:U[0]}function r(U){if(U.length===0)return null;var p=U[0],R=U.pop();if(R!==p){U[0]=R;e:for(var M=0,w=U.length,q=w>>>1;M<q;){var V=2*(M+1)-1,J=U[V],ne=V+1,Ee=U[ne];if(0>a(J,R))ne<w&&0>a(Ee,J)?(U[M]=Ee,U[ne]=R,M=ne):(U[M]=J,U[V]=R,M=V);else if(ne<w&&0>a(Ee,R))U[M]=Ee,U[ne]=R,M=ne;else break e}}return p}function a(U,p){var R=U.sortIndex-p.sortIndex;return R!==0?R:U.id-p.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var o=Date,l=o.now();e.unstable_now=function(){return o.now()-l}}var s=[],u=[],d=1,_=null,E=3,f=!1,A=!1,h=!1,v=typeof setTimeout=="function"?setTimeout:null,g=typeof clearTimeout=="function"?clearTimeout:null,T=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function I(U){for(var p=n(u);p!==null;){if(p.callback===null)r(u);else if(p.startTime<=U)r(u),p.sortIndex=p.expirationTime,t(s,p);else break;p=n(u)}}function L(U){if(h=!1,I(U),!A)if(n(s)!==null)A=!0,G(y);else{var p=n(u);p!==null&&H(L,p.startTime-U)}}function y(U,p){A=!1,h&&(h=!1,g(O),O=-1),f=!0;var R=E;try{for(I(p),_=n(s);_!==null&&(!(_.expirationTime>p)||U&&!X());){var M=_.callback;if(typeof M=="function"){_.callback=null,E=_.priorityLevel;var w=M(_.expirationTime<=p);p=e.unstable_now(),typeof w=="function"?_.callback=w:_===n(s)&&r(s),I(p)}else r(s);_=n(s)}if(_!==null)var q=!0;else{var V=n(u);V!==null&&H(L,V.startTime-p),q=!1}return q}finally{_=null,E=R,f=!1}}var N=!1,D=null,O=-1,b=5,F=-1;function X(){return!(e.unstable_now()-F<b)}function k(){if(D!==null){var U=e.unstable_now();F=U;var p=!0;try{p=D(!0,U)}finally{p?W():(N=!1,D=null)}}else N=!1}var W;if(typeof T=="function")W=function(){T(k)};else if(typeof MessageChannel<"u"){var P=new MessageChannel,B=P.port2;P.port1.onmessage=k,W=function(){B.postMessage(null)}}else W=function(){v(k,0)};function G(U){D=U,N||(N=!0,W())}function H(U,p){O=v(function(){U(e.unstable_now())},p)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(U){U.callback=null},e.unstable_continueExecution=function(){A||f||(A=!0,G(y))},e.unstable_forceFrameRate=function(U){0>U||125<U?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<U?Math.floor(1e3/U):5},e.unstable_getCurrentPriorityLevel=function(){return E},e.unstable_getFirstCallbackNode=function(){return n(s)},e.unstable_next=function(U){switch(E){case 1:case 2:case 3:var p=3;break;default:p=E}var R=E;E=p;try{return U()}finally{E=R}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(U,p){switch(U){case 1:case 2:case 3:case 4:case 5:break;default:U=3}var R=E;E=U;try{return p()}finally{E=R}},e.unstable_scheduleCallback=function(U,p,R){var M=e.unstable_now();switch(typeof R=="object"&&R!==null?(R=R.delay,R=typeof R=="number"&&0<R?M+R:M):R=M,U){case 1:var w=-1;break;case 2:w=250;break;case 5:w=1073741823;break;case 4:w=1e4;break;default:w=5e3}return w=R+w,U={id:d++,callback:p,priorityLevel:U,startTime:R,expirationTime:w,sortIndex:-1},R>M?(U.sortIndex=R,t(u,U),n(s)===null&&U===n(u)&&(h?(g(O),O=-1):h=!0,H(L,R-M))):(U.sortIndex=w,t(s,U),A||f||(A=!0,G(y))),U},e.unstable_shouldYield=X,e.unstable_wrapCallback=function(U){var p=E;return function(){var R=E;E=p;try{return U.apply(this,arguments)}finally{E=R}}}})(fd);Td.exports=fd;var MT=Td.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Id=Y,Tt=MT;function j(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var gd=new Set,da={};function $n(e,t){hr(e,t),hr(e+"Capture",t)}function hr(e,t){for(da[e]=t,e=0;e<t.length;e++)gd.add(t[e])}var Zt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ul=Object.prototype.hasOwnProperty,PT=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Lu={},Ru={};function FT(e){return ul.call(Ru,e)?!0:ul.call(Lu,e)?!1:PT.test(e)?Ru[e]=!0:(Lu[e]=!0,!1)}function UT(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function bT(e,t,n,r){if(t===null||typeof t>"u"||UT(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function et(e,t,n,r,a,i,o){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=a,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=i,this.removeEmptyString=o}var ze={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){ze[e]=new et(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];ze[t]=new et(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){ze[e]=new et(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){ze[e]=new et(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){ze[e]=new et(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){ze[e]=new et(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){ze[e]=new et(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){ze[e]=new et(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){ze[e]=new et(e,5,!1,e.toLowerCase(),null,!1,!1)});var Es=/[\-:]([a-z])/g;function Ts(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Es,Ts);ze[t]=new et(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Es,Ts);ze[t]=new et(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Es,Ts);ze[t]=new et(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){ze[e]=new et(e,1,!1,e.toLowerCase(),null,!1,!1)});ze.xlinkHref=new et("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){ze[e]=new et(e,1,!1,e.toLowerCase(),null,!0,!0)});function fs(e,t,n,r){var a=ze.hasOwnProperty(t)?ze[t]:null;(a!==null?a.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(bT(t,n,a,r)&&(n=null),r||a===null?FT(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):a.mustUseProperty?e[a.propertyName]=n===null?a.type===3?!1:"":n:(t=a.attributeName,r=a.attributeNamespace,n===null?e.removeAttribute(t):(a=a.type,n=a===3||a===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var an=Id.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ja=Symbol.for("react.element"),nr=Symbol.for("react.portal"),rr=Symbol.for("react.fragment"),Is=Symbol.for("react.strict_mode"),cl=Symbol.for("react.profiler"),Ad=Symbol.for("react.provider"),md=Symbol.for("react.context"),gs=Symbol.for("react.forward_ref"),dl=Symbol.for("react.suspense"),_l=Symbol.for("react.suspense_list"),As=Symbol.for("react.memo"),un=Symbol.for("react.lazy"),pd=Symbol.for("react.offscreen"),yu=Symbol.iterator;function br(e){return e===null||typeof e!="object"?null:(e=yu&&e[yu]||e["@@iterator"],typeof e=="function"?e:null)}var De=Object.assign,vo;function Jr(e){if(vo===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);vo=t&&t[1]||""}return`
`+vo+e}var No=!1;function Do(e,t){if(!e||No)return"";No=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(u){var r=u}Reflect.construct(e,[],t)}else{try{t.call()}catch(u){r=u}e.call(t.prototype)}else{try{throw Error()}catch(u){r=u}e()}}catch(u){if(u&&r&&typeof u.stack=="string"){for(var a=u.stack.split(`
`),i=r.stack.split(`
`),o=a.length-1,l=i.length-1;1<=o&&0<=l&&a[o]!==i[l];)l--;for(;1<=o&&0<=l;o--,l--)if(a[o]!==i[l]){if(o!==1||l!==1)do if(o--,l--,0>l||a[o]!==i[l]){var s=`
`+a[o].replace(" at new "," at ");return e.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",e.displayName)),s}while(1<=o&&0<=l);break}}}finally{No=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?Jr(e):""}function GT(e){switch(e.tag){case 5:return Jr(e.type);case 16:return Jr("Lazy");case 13:return Jr("Suspense");case 19:return Jr("SuspenseList");case 0:case 2:case 15:return e=Do(e.type,!1),e;case 11:return e=Do(e.type.render,!1),e;case 1:return e=Do(e.type,!0),e;default:return""}}function El(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case rr:return"Fragment";case nr:return"Portal";case cl:return"Profiler";case Is:return"StrictMode";case dl:return"Suspense";case _l:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case md:return(e.displayName||"Context")+".Consumer";case Ad:return(e._context.displayName||"Context")+".Provider";case gs:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case As:return t=e.displayName||null,t!==null?t:El(e.type)||"Memo";case un:t=e._payload,e=e._init;try{return El(e(t))}catch{}}return null}function xT(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return El(t);case 8:return t===Is?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function yn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function hd(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function YT(e){var t=hd(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var a=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(o){r=""+o,i.call(this,o)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function za(e){e._valueTracker||(e._valueTracker=YT(e))}function Sd(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=hd(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function pi(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Tl(e,t){var n=t.checked;return De({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function vu(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=yn(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Ld(e,t){t=t.checked,t!=null&&fs(e,"checked",t,!1)}function fl(e,t){Ld(e,t);var n=yn(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Il(e,t.type,n):t.hasOwnProperty("defaultValue")&&Il(e,t.type,yn(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Nu(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function Il(e,t,n){(t!=="number"||pi(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Wr=Array.isArray;function fr(e,t,n,r){if(e=e.options,t){t={};for(var a=0;a<n.length;a++)t["$"+n[a]]=!0;for(n=0;n<e.length;n++)a=t.hasOwnProperty("$"+e[n].value),e[n].selected!==a&&(e[n].selected=a),a&&r&&(e[n].defaultSelected=!0)}else{for(n=""+yn(n),t=null,a=0;a<e.length;a++){if(e[a].value===n){e[a].selected=!0,r&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function gl(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(j(91));return De({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Du(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(j(92));if(Wr(n)){if(1<n.length)throw Error(j(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:yn(n)}}function Rd(e,t){var n=yn(t.value),r=yn(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function Ou(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function yd(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Al(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?yd(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Va,vd=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,a){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,a)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Va=Va||document.createElement("div"),Va.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Va.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function _a(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Zr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},kT=["Webkit","ms","Moz","O"];Object.keys(Zr).forEach(function(e){kT.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Zr[t]=Zr[e]})});function Nd(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Zr.hasOwnProperty(e)&&Zr[e]?(""+t).trim():t+"px"}function Dd(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,a=Nd(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,a):e[n]=a}}var wT=De({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ml(e,t){if(t){if(wT[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(j(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(j(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(j(61))}if(t.style!=null&&typeof t.style!="object")throw Error(j(62))}}function pl(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var hl=null;function ms(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Sl=null,Ir=null,gr=null;function Cu(e){if(e=Pa(e)){if(typeof Sl!="function")throw Error(j(280));var t=e.stateNode;t&&(t=ro(t),Sl(e.stateNode,e.type,t))}}function Od(e){Ir?gr?gr.push(e):gr=[e]:Ir=e}function Cd(){if(Ir){var e=Ir,t=gr;if(gr=Ir=null,Cu(e),t)for(e=0;e<t.length;e++)Cu(t[e])}}function Bd(e,t){return e(t)}function Md(){}var Oo=!1;function Pd(e,t,n){if(Oo)return e(t,n);Oo=!0;try{return Bd(e,t,n)}finally{Oo=!1,(Ir!==null||gr!==null)&&(Md(),Cd())}}function Ea(e,t){var n=e.stateNode;if(n===null)return null;var r=ro(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(j(231,t,typeof n));return n}var Ll=!1;if(Zt)try{var Gr={};Object.defineProperty(Gr,"passive",{get:function(){Ll=!0}}),window.addEventListener("test",Gr,Gr),window.removeEventListener("test",Gr,Gr)}catch{Ll=!1}function HT(e,t,n,r,a,i,o,l,s){var u=Array.prototype.slice.call(arguments,3);try{t.apply(n,u)}catch(d){this.onError(d)}}var ea=!1,hi=null,Si=!1,Rl=null,jT={onError:function(e){ea=!0,hi=e}};function zT(e,t,n,r,a,i,o,l,s){ea=!1,hi=null,HT.apply(jT,arguments)}function VT(e,t,n,r,a,i,o,l,s){if(zT.apply(this,arguments),ea){if(ea){var u=hi;ea=!1,hi=null}else throw Error(j(198));Si||(Si=!0,Rl=u)}}function Xn(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Fd(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Bu(e){if(Xn(e)!==e)throw Error(j(188))}function JT(e){var t=e.alternate;if(!t){if(t=Xn(e),t===null)throw Error(j(188));return t!==e?null:e}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var i=a.alternate;if(i===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===i.child){for(i=a.child;i;){if(i===n)return Bu(a),e;if(i===r)return Bu(a),t;i=i.sibling}throw Error(j(188))}if(n.return!==r.return)n=a,r=i;else{for(var o=!1,l=a.child;l;){if(l===n){o=!0,n=a,r=i;break}if(l===r){o=!0,r=a,n=i;break}l=l.sibling}if(!o){for(l=i.child;l;){if(l===n){o=!0,n=i,r=a;break}if(l===r){o=!0,r=i,n=a;break}l=l.sibling}if(!o)throw Error(j(189))}}if(n.alternate!==r)throw Error(j(190))}if(n.tag!==3)throw Error(j(188));return n.stateNode.current===n?e:t}function Ud(e){return e=JT(e),e!==null?bd(e):null}function bd(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=bd(e);if(t!==null)return t;e=e.sibling}return null}var Gd=Tt.unstable_scheduleCallback,Mu=Tt.unstable_cancelCallback,WT=Tt.unstable_shouldYield,KT=Tt.unstable_requestPaint,Ce=Tt.unstable_now,$T=Tt.unstable_getCurrentPriorityLevel,ps=Tt.unstable_ImmediatePriority,xd=Tt.unstable_UserBlockingPriority,Li=Tt.unstable_NormalPriority,XT=Tt.unstable_LowPriority,Yd=Tt.unstable_IdlePriority,Zi=null,Yt=null;function QT(e){if(Yt&&typeof Yt.onCommitFiberRoot=="function")try{Yt.onCommitFiberRoot(Zi,e,void 0,(e.current.flags&128)===128)}catch{}}var Bt=Math.clz32?Math.clz32:ef,qT=Math.log,ZT=Math.LN2;function ef(e){return e>>>=0,e===0?32:31-(qT(e)/ZT|0)|0}var Ja=64,Wa=4194304;function Kr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Ri(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,a=e.suspendedLanes,i=e.pingedLanes,o=n&268435455;if(o!==0){var l=o&~a;l!==0?r=Kr(l):(i&=o,i!==0&&(r=Kr(i)))}else o=n&~a,o!==0?r=Kr(o):i!==0&&(r=Kr(i));if(r===0)return 0;if(t!==0&&t!==r&&!(t&a)&&(a=r&-r,i=t&-t,a>=i||a===16&&(i&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-Bt(t),a=1<<n,r|=e[n],t&=~a;return r}function tf(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function nf(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,a=e.expirationTimes,i=e.pendingLanes;0<i;){var o=31-Bt(i),l=1<<o,s=a[o];s===-1?(!(l&n)||l&r)&&(a[o]=tf(l,t)):s<=t&&(e.expiredLanes|=l),i&=~l}}function yl(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function kd(){var e=Ja;return Ja<<=1,!(Ja&4194240)&&(Ja=64),e}function Co(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Ba(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Bt(t),e[t]=n}function rf(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var a=31-Bt(n),i=1<<a;t[a]=0,r[a]=-1,e[a]=-1,n&=~i}}function hs(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Bt(n),a=1<<r;a&t|e[r]&t&&(e[r]|=t),n&=~a}}var Ie=0;function wd(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Hd,Ss,jd,zd,Vd,vl=!1,Ka=[],In=null,gn=null,An=null,Ta=new Map,fa=new Map,dn=[],af="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Pu(e,t){switch(e){case"focusin":case"focusout":In=null;break;case"dragenter":case"dragleave":gn=null;break;case"mouseover":case"mouseout":An=null;break;case"pointerover":case"pointerout":Ta.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":fa.delete(t.pointerId)}}function xr(e,t,n,r,a,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[a]},t!==null&&(t=Pa(t),t!==null&&Ss(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function of(e,t,n,r,a){switch(t){case"focusin":return In=xr(In,e,t,n,r,a),!0;case"dragenter":return gn=xr(gn,e,t,n,r,a),!0;case"mouseover":return An=xr(An,e,t,n,r,a),!0;case"pointerover":var i=a.pointerId;return Ta.set(i,xr(Ta.get(i)||null,e,t,n,r,a)),!0;case"gotpointercapture":return i=a.pointerId,fa.set(i,xr(fa.get(i)||null,e,t,n,r,a)),!0}return!1}function Jd(e){var t=Gn(e.target);if(t!==null){var n=Xn(t);if(n!==null){if(t=n.tag,t===13){if(t=Fd(n),t!==null){e.blockedOn=t,Vd(e.priority,function(){jd(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ci(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Nl(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);hl=r,n.target.dispatchEvent(r),hl=null}else return t=Pa(n),t!==null&&Ss(t),e.blockedOn=n,!1;t.shift()}return!0}function Fu(e,t,n){ci(e)&&n.delete(t)}function lf(){vl=!1,In!==null&&ci(In)&&(In=null),gn!==null&&ci(gn)&&(gn=null),An!==null&&ci(An)&&(An=null),Ta.forEach(Fu),fa.forEach(Fu)}function Yr(e,t){e.blockedOn===t&&(e.blockedOn=null,vl||(vl=!0,Tt.unstable_scheduleCallback(Tt.unstable_NormalPriority,lf)))}function Ia(e){function t(a){return Yr(a,e)}if(0<Ka.length){Yr(Ka[0],e);for(var n=1;n<Ka.length;n++){var r=Ka[n];r.blockedOn===e&&(r.blockedOn=null)}}for(In!==null&&Yr(In,e),gn!==null&&Yr(gn,e),An!==null&&Yr(An,e),Ta.forEach(t),fa.forEach(t),n=0;n<dn.length;n++)r=dn[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<dn.length&&(n=dn[0],n.blockedOn===null);)Jd(n),n.blockedOn===null&&dn.shift()}var Ar=an.ReactCurrentBatchConfig,yi=!0;function sf(e,t,n,r){var a=Ie,i=Ar.transition;Ar.transition=null;try{Ie=1,Ls(e,t,n,r)}finally{Ie=a,Ar.transition=i}}function uf(e,t,n,r){var a=Ie,i=Ar.transition;Ar.transition=null;try{Ie=4,Ls(e,t,n,r)}finally{Ie=a,Ar.transition=i}}function Ls(e,t,n,r){if(yi){var a=Nl(e,t,n,r);if(a===null)ko(e,t,r,vi,n),Pu(e,r);else if(of(a,e,t,n,r))r.stopPropagation();else if(Pu(e,r),t&4&&-1<af.indexOf(e)){for(;a!==null;){var i=Pa(a);if(i!==null&&Hd(i),i=Nl(e,t,n,r),i===null&&ko(e,t,r,vi,n),i===a)break;a=i}a!==null&&r.stopPropagation()}else ko(e,t,r,null,n)}}var vi=null;function Nl(e,t,n,r){if(vi=null,e=ms(r),e=Gn(e),e!==null)if(t=Xn(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Fd(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return vi=e,null}function Wd(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch($T()){case ps:return 1;case xd:return 4;case Li:case XT:return 16;case Yd:return 536870912;default:return 16}default:return 16}}var Tn=null,Rs=null,di=null;function Kd(){if(di)return di;var e,t=Rs,n=t.length,r,a="value"in Tn?Tn.value:Tn.textContent,i=a.length;for(e=0;e<n&&t[e]===a[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===a[i-r];r++);return di=a.slice(e,1<r?1-r:void 0)}function _i(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function $a(){return!0}function Uu(){return!1}function It(e){function t(n,r,a,i,o){this._reactName=n,this._targetInst=a,this.type=r,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(n=e[l],this[l]=n?n(i):i[l]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?$a:Uu,this.isPropagationStopped=Uu,this}return De(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=$a)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=$a)},persist:function(){},isPersistent:$a}),t}var Br={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ys=It(Br),Ma=De({},Br,{view:0,detail:0}),cf=It(Ma),Bo,Mo,kr,eo=De({},Ma,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:vs,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==kr&&(kr&&e.type==="mousemove"?(Bo=e.screenX-kr.screenX,Mo=e.screenY-kr.screenY):Mo=Bo=0,kr=e),Bo)},movementY:function(e){return"movementY"in e?e.movementY:Mo}}),bu=It(eo),df=De({},eo,{dataTransfer:0}),_f=It(df),Ef=De({},Ma,{relatedTarget:0}),Po=It(Ef),Tf=De({},Br,{animationName:0,elapsedTime:0,pseudoElement:0}),ff=It(Tf),If=De({},Br,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),gf=It(If),Af=De({},Br,{data:0}),Gu=It(Af),mf={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},pf={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},hf={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Sf(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=hf[e])?!!t[e]:!1}function vs(){return Sf}var Lf=De({},Ma,{key:function(e){if(e.key){var t=mf[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=_i(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?pf[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:vs,charCode:function(e){return e.type==="keypress"?_i(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?_i(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Rf=It(Lf),yf=De({},eo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),xu=It(yf),vf=De({},Ma,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:vs}),Nf=It(vf),Df=De({},Br,{propertyName:0,elapsedTime:0,pseudoElement:0}),Of=It(Df),Cf=De({},eo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Bf=It(Cf),Mf=[9,13,27,32],Ns=Zt&&"CompositionEvent"in window,ta=null;Zt&&"documentMode"in document&&(ta=document.documentMode);var Pf=Zt&&"TextEvent"in window&&!ta,$d=Zt&&(!Ns||ta&&8<ta&&11>=ta),Yu=String.fromCharCode(32),ku=!1;function Xd(e,t){switch(e){case"keyup":return Mf.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Qd(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ar=!1;function Ff(e,t){switch(e){case"compositionend":return Qd(t);case"keypress":return t.which!==32?null:(ku=!0,Yu);case"textInput":return e=t.data,e===Yu&&ku?null:e;default:return null}}function Uf(e,t){if(ar)return e==="compositionend"||!Ns&&Xd(e,t)?(e=Kd(),di=Rs=Tn=null,ar=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return $d&&t.locale!=="ko"?null:t.data;default:return null}}var bf={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function wu(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!bf[e.type]:t==="textarea"}function qd(e,t,n,r){Od(r),t=Ni(t,"onChange"),0<t.length&&(n=new ys("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var na=null,ga=null;function Gf(e){u_(e,0)}function to(e){var t=lr(e);if(Sd(t))return e}function xf(e,t){if(e==="change")return t}var Zd=!1;if(Zt){var Fo;if(Zt){var Uo="oninput"in document;if(!Uo){var Hu=document.createElement("div");Hu.setAttribute("oninput","return;"),Uo=typeof Hu.oninput=="function"}Fo=Uo}else Fo=!1;Zd=Fo&&(!document.documentMode||9<document.documentMode)}function ju(){na&&(na.detachEvent("onpropertychange",e_),ga=na=null)}function e_(e){if(e.propertyName==="value"&&to(ga)){var t=[];qd(t,ga,e,ms(e)),Pd(Gf,t)}}function Yf(e,t,n){e==="focusin"?(ju(),na=t,ga=n,na.attachEvent("onpropertychange",e_)):e==="focusout"&&ju()}function kf(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return to(ga)}function wf(e,t){if(e==="click")return to(t)}function Hf(e,t){if(e==="input"||e==="change")return to(t)}function jf(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Pt=typeof Object.is=="function"?Object.is:jf;function Aa(e,t){if(Pt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var a=n[r];if(!ul.call(t,a)||!Pt(e[a],t[a]))return!1}return!0}function zu(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Vu(e,t){var n=zu(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=zu(n)}}function t_(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?t_(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function n_(){for(var e=window,t=pi();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=pi(e.document)}return t}function Ds(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function zf(e){var t=n_(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&t_(n.ownerDocument.documentElement,n)){if(r!==null&&Ds(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var a=n.textContent.length,i=Math.min(r.start,a);r=r.end===void 0?i:Math.min(r.end,a),!e.extend&&i>r&&(a=r,r=i,i=a),a=Vu(n,i);var o=Vu(n,r);a&&o&&(e.rangeCount!==1||e.anchorNode!==a.node||e.anchorOffset!==a.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(t=t.createRange(),t.setStart(a.node,a.offset),e.removeAllRanges(),i>r?(e.addRange(t),e.extend(o.node,o.offset)):(t.setEnd(o.node,o.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Vf=Zt&&"documentMode"in document&&11>=document.documentMode,ir=null,Dl=null,ra=null,Ol=!1;function Ju(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ol||ir==null||ir!==pi(r)||(r=ir,"selectionStart"in r&&Ds(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ra&&Aa(ra,r)||(ra=r,r=Ni(Dl,"onSelect"),0<r.length&&(t=new ys("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=ir)))}function Xa(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var or={animationend:Xa("Animation","AnimationEnd"),animationiteration:Xa("Animation","AnimationIteration"),animationstart:Xa("Animation","AnimationStart"),transitionend:Xa("Transition","TransitionEnd")},bo={},r_={};Zt&&(r_=document.createElement("div").style,"AnimationEvent"in window||(delete or.animationend.animation,delete or.animationiteration.animation,delete or.animationstart.animation),"TransitionEvent"in window||delete or.transitionend.transition);function no(e){if(bo[e])return bo[e];if(!or[e])return e;var t=or[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in r_)return bo[e]=t[n];return e}var a_=no("animationend"),i_=no("animationiteration"),o_=no("animationstart"),l_=no("transitionend"),s_=new Map,Wu="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Nn(e,t){s_.set(e,t),$n(t,[e])}for(var Go=0;Go<Wu.length;Go++){var xo=Wu[Go],Jf=xo.toLowerCase(),Wf=xo[0].toUpperCase()+xo.slice(1);Nn(Jf,"on"+Wf)}Nn(a_,"onAnimationEnd");Nn(i_,"onAnimationIteration");Nn(o_,"onAnimationStart");Nn("dblclick","onDoubleClick");Nn("focusin","onFocus");Nn("focusout","onBlur");Nn(l_,"onTransitionEnd");hr("onMouseEnter",["mouseout","mouseover"]);hr("onMouseLeave",["mouseout","mouseover"]);hr("onPointerEnter",["pointerout","pointerover"]);hr("onPointerLeave",["pointerout","pointerover"]);$n("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));$n("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));$n("onBeforeInput",["compositionend","keypress","textInput","paste"]);$n("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));$n("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));$n("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var $r="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Kf=new Set("cancel close invalid load scroll toggle".split(" ").concat($r));function Ku(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,VT(r,t,void 0,e),e.currentTarget=null}function u_(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],a=r.event;r=r.listeners;e:{var i=void 0;if(t)for(var o=r.length-1;0<=o;o--){var l=r[o],s=l.instance,u=l.currentTarget;if(l=l.listener,s!==i&&a.isPropagationStopped())break e;Ku(a,l,u),i=s}else for(o=0;o<r.length;o++){if(l=r[o],s=l.instance,u=l.currentTarget,l=l.listener,s!==i&&a.isPropagationStopped())break e;Ku(a,l,u),i=s}}}if(Si)throw e=Rl,Si=!1,Rl=null,e}function pe(e,t){var n=t[Fl];n===void 0&&(n=t[Fl]=new Set);var r=e+"__bubble";n.has(r)||(c_(t,e,2,!1),n.add(r))}function Yo(e,t,n){var r=0;t&&(r|=4),c_(n,e,r,t)}var Qa="_reactListening"+Math.random().toString(36).slice(2);function ma(e){if(!e[Qa]){e[Qa]=!0,gd.forEach(function(n){n!=="selectionchange"&&(Kf.has(n)||Yo(n,!1,e),Yo(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Qa]||(t[Qa]=!0,Yo("selectionchange",!1,t))}}function c_(e,t,n,r){switch(Wd(t)){case 1:var a=sf;break;case 4:a=uf;break;default:a=Ls}n=a.bind(null,t,n,e),a=void 0,!Ll||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),r?a!==void 0?e.addEventListener(t,n,{capture:!0,passive:a}):e.addEventListener(t,n,!0):a!==void 0?e.addEventListener(t,n,{passive:a}):e.addEventListener(t,n,!1)}function ko(e,t,n,r,a){var i=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var l=r.stateNode.containerInfo;if(l===a||l.nodeType===8&&l.parentNode===a)break;if(o===4)for(o=r.return;o!==null;){var s=o.tag;if((s===3||s===4)&&(s=o.stateNode.containerInfo,s===a||s.nodeType===8&&s.parentNode===a))return;o=o.return}for(;l!==null;){if(o=Gn(l),o===null)return;if(s=o.tag,s===5||s===6){r=i=o;continue e}l=l.parentNode}}r=r.return}Pd(function(){var u=i,d=ms(n),_=[];e:{var E=s_.get(e);if(E!==void 0){var f=ys,A=e;switch(e){case"keypress":if(_i(n)===0)break e;case"keydown":case"keyup":f=Rf;break;case"focusin":A="focus",f=Po;break;case"focusout":A="blur",f=Po;break;case"beforeblur":case"afterblur":f=Po;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":f=bu;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":f=_f;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":f=Nf;break;case a_:case i_:case o_:f=ff;break;case l_:f=Of;break;case"scroll":f=cf;break;case"wheel":f=Bf;break;case"copy":case"cut":case"paste":f=gf;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":f=xu}var h=(t&4)!==0,v=!h&&e==="scroll",g=h?E!==null?E+"Capture":null:E;h=[];for(var T=u,I;T!==null;){I=T;var L=I.stateNode;if(I.tag===5&&L!==null&&(I=L,g!==null&&(L=Ea(T,g),L!=null&&h.push(pa(T,L,I)))),v)break;T=T.return}0<h.length&&(E=new f(E,A,null,n,d),_.push({event:E,listeners:h}))}}if(!(t&7)){e:{if(E=e==="mouseover"||e==="pointerover",f=e==="mouseout"||e==="pointerout",E&&n!==hl&&(A=n.relatedTarget||n.fromElement)&&(Gn(A)||A[en]))break e;if((f||E)&&(E=d.window===d?d:(E=d.ownerDocument)?E.defaultView||E.parentWindow:window,f?(A=n.relatedTarget||n.toElement,f=u,A=A?Gn(A):null,A!==null&&(v=Xn(A),A!==v||A.tag!==5&&A.tag!==6)&&(A=null)):(f=null,A=u),f!==A)){if(h=bu,L="onMouseLeave",g="onMouseEnter",T="mouse",(e==="pointerout"||e==="pointerover")&&(h=xu,L="onPointerLeave",g="onPointerEnter",T="pointer"),v=f==null?E:lr(f),I=A==null?E:lr(A),E=new h(L,T+"leave",f,n,d),E.target=v,E.relatedTarget=I,L=null,Gn(d)===u&&(h=new h(g,T+"enter",A,n,d),h.target=I,h.relatedTarget=v,L=h),v=L,f&&A)t:{for(h=f,g=A,T=0,I=h;I;I=er(I))T++;for(I=0,L=g;L;L=er(L))I++;for(;0<T-I;)h=er(h),T--;for(;0<I-T;)g=er(g),I--;for(;T--;){if(h===g||g!==null&&h===g.alternate)break t;h=er(h),g=er(g)}h=null}else h=null;f!==null&&$u(_,E,f,h,!1),A!==null&&v!==null&&$u(_,v,A,h,!0)}}e:{if(E=u?lr(u):window,f=E.nodeName&&E.nodeName.toLowerCase(),f==="select"||f==="input"&&E.type==="file")var y=xf;else if(wu(E))if(Zd)y=Hf;else{y=kf;var N=Yf}else(f=E.nodeName)&&f.toLowerCase()==="input"&&(E.type==="checkbox"||E.type==="radio")&&(y=wf);if(y&&(y=y(e,u))){qd(_,y,n,d);break e}N&&N(e,E,u),e==="focusout"&&(N=E._wrapperState)&&N.controlled&&E.type==="number"&&Il(E,"number",E.value)}switch(N=u?lr(u):window,e){case"focusin":(wu(N)||N.contentEditable==="true")&&(ir=N,Dl=u,ra=null);break;case"focusout":ra=Dl=ir=null;break;case"mousedown":Ol=!0;break;case"contextmenu":case"mouseup":case"dragend":Ol=!1,Ju(_,n,d);break;case"selectionchange":if(Vf)break;case"keydown":case"keyup":Ju(_,n,d)}var D;if(Ns)e:{switch(e){case"compositionstart":var O="onCompositionStart";break e;case"compositionend":O="onCompositionEnd";break e;case"compositionupdate":O="onCompositionUpdate";break e}O=void 0}else ar?Xd(e,n)&&(O="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(O="onCompositionStart");O&&($d&&n.locale!=="ko"&&(ar||O!=="onCompositionStart"?O==="onCompositionEnd"&&ar&&(D=Kd()):(Tn=d,Rs="value"in Tn?Tn.value:Tn.textContent,ar=!0)),N=Ni(u,O),0<N.length&&(O=new Gu(O,e,null,n,d),_.push({event:O,listeners:N}),D?O.data=D:(D=Qd(n),D!==null&&(O.data=D)))),(D=Pf?Ff(e,n):Uf(e,n))&&(u=Ni(u,"onBeforeInput"),0<u.length&&(d=new Gu("onBeforeInput","beforeinput",null,n,d),_.push({event:d,listeners:u}),d.data=D))}u_(_,t)})}function pa(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ni(e,t){for(var n=t+"Capture",r=[];e!==null;){var a=e,i=a.stateNode;a.tag===5&&i!==null&&(a=i,i=Ea(e,n),i!=null&&r.unshift(pa(e,i,a)),i=Ea(e,t),i!=null&&r.push(pa(e,i,a))),e=e.return}return r}function er(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function $u(e,t,n,r,a){for(var i=t._reactName,o=[];n!==null&&n!==r;){var l=n,s=l.alternate,u=l.stateNode;if(s!==null&&s===r)break;l.tag===5&&u!==null&&(l=u,a?(s=Ea(n,i),s!=null&&o.unshift(pa(n,s,l))):a||(s=Ea(n,i),s!=null&&o.push(pa(n,s,l)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var $f=/\r\n?/g,Xf=/\u0000|\uFFFD/g;function Xu(e){return(typeof e=="string"?e:""+e).replace($f,`
`).replace(Xf,"")}function qa(e,t,n){if(t=Xu(t),Xu(e)!==t&&n)throw Error(j(425))}function Di(){}var Cl=null,Bl=null;function Ml(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Pl=typeof setTimeout=="function"?setTimeout:void 0,Qf=typeof clearTimeout=="function"?clearTimeout:void 0,Qu=typeof Promise=="function"?Promise:void 0,qf=typeof queueMicrotask=="function"?queueMicrotask:typeof Qu<"u"?function(e){return Qu.resolve(null).then(e).catch(Zf)}:Pl;function Zf(e){setTimeout(function(){throw e})}function wo(e,t){var n=t,r=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(r===0){e.removeChild(a),Ia(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=a}while(n);Ia(t)}function mn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function qu(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Mr=Math.random().toString(36).slice(2),xt="__reactFiber$"+Mr,ha="__reactProps$"+Mr,en="__reactContainer$"+Mr,Fl="__reactEvents$"+Mr,eI="__reactListeners$"+Mr,tI="__reactHandles$"+Mr;function Gn(e){var t=e[xt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[en]||n[xt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=qu(e);e!==null;){if(n=e[xt])return n;e=qu(e)}return t}e=n,n=e.parentNode}return null}function Pa(e){return e=e[xt]||e[en],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function lr(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(j(33))}function ro(e){return e[ha]||null}var Ul=[],sr=-1;function Dn(e){return{current:e}}function Se(e){0>sr||(e.current=Ul[sr],Ul[sr]=null,sr--)}function me(e,t){sr++,Ul[sr]=e.current,e.current=t}var vn={},Ke=Dn(vn),it=Dn(!1),jn=vn;function Sr(e,t){var n=e.type.contextTypes;if(!n)return vn;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var a={},i;for(i in n)a[i]=t[i];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=a),a}function ot(e){return e=e.childContextTypes,e!=null}function Oi(){Se(it),Se(Ke)}function Zu(e,t,n){if(Ke.current!==vn)throw Error(j(168));me(Ke,t),me(it,n)}function d_(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var a in r)if(!(a in t))throw Error(j(108,xT(e)||"Unknown",a));return De({},n,r)}function Ci(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||vn,jn=Ke.current,me(Ke,e),me(it,it.current),!0}function ec(e,t,n){var r=e.stateNode;if(!r)throw Error(j(169));n?(e=d_(e,t,jn),r.__reactInternalMemoizedMergedChildContext=e,Se(it),Se(Ke),me(Ke,e)):Se(it),me(it,n)}var Wt=null,ao=!1,Ho=!1;function __(e){Wt===null?Wt=[e]:Wt.push(e)}function nI(e){ao=!0,__(e)}function On(){if(!Ho&&Wt!==null){Ho=!0;var e=0,t=Ie;try{var n=Wt;for(Ie=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}Wt=null,ao=!1}catch(a){throw Wt!==null&&(Wt=Wt.slice(e+1)),Gd(ps,On),a}finally{Ie=t,Ho=!1}}return null}var ur=[],cr=0,Bi=null,Mi=0,At=[],mt=0,zn=null,$t=1,Xt="";function Fn(e,t){ur[cr++]=Mi,ur[cr++]=Bi,Bi=e,Mi=t}function E_(e,t,n){At[mt++]=$t,At[mt++]=Xt,At[mt++]=zn,zn=e;var r=$t;e=Xt;var a=32-Bt(r)-1;r&=~(1<<a),n+=1;var i=32-Bt(t)+a;if(30<i){var o=a-a%5;i=(r&(1<<o)-1).toString(32),r>>=o,a-=o,$t=1<<32-Bt(t)+a|n<<a|r,Xt=i+e}else $t=1<<i|n<<a|r,Xt=e}function Os(e){e.return!==null&&(Fn(e,1),E_(e,1,0))}function Cs(e){for(;e===Bi;)Bi=ur[--cr],ur[cr]=null,Mi=ur[--cr],ur[cr]=null;for(;e===zn;)zn=At[--mt],At[mt]=null,Xt=At[--mt],At[mt]=null,$t=At[--mt],At[mt]=null}var Et=null,dt=null,ye=!1,Ct=null;function T_(e,t){var n=pt(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function tc(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Et=e,dt=mn(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Et=e,dt=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=zn!==null?{id:$t,overflow:Xt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=pt(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Et=e,dt=null,!0):!1;default:return!1}}function bl(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Gl(e){if(ye){var t=dt;if(t){var n=t;if(!tc(e,t)){if(bl(e))throw Error(j(418));t=mn(n.nextSibling);var r=Et;t&&tc(e,t)?T_(r,n):(e.flags=e.flags&-4097|2,ye=!1,Et=e)}}else{if(bl(e))throw Error(j(418));e.flags=e.flags&-4097|2,ye=!1,Et=e}}}function nc(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Et=e}function Za(e){if(e!==Et)return!1;if(!ye)return nc(e),ye=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Ml(e.type,e.memoizedProps)),t&&(t=dt)){if(bl(e))throw f_(),Error(j(418));for(;t;)T_(e,t),t=mn(t.nextSibling)}if(nc(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(j(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){dt=mn(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}dt=null}}else dt=Et?mn(e.stateNode.nextSibling):null;return!0}function f_(){for(var e=dt;e;)e=mn(e.nextSibling)}function Lr(){dt=Et=null,ye=!1}function Bs(e){Ct===null?Ct=[e]:Ct.push(e)}var rI=an.ReactCurrentBatchConfig;function Dt(e,t){if(e&&e.defaultProps){t=De({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}var Pi=Dn(null),Fi=null,dr=null,Ms=null;function Ps(){Ms=dr=Fi=null}function Fs(e){var t=Pi.current;Se(Pi),e._currentValue=t}function xl(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function mr(e,t){Fi=e,Ms=dr=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(at=!0),e.firstContext=null)}function St(e){var t=e._currentValue;if(Ms!==e)if(e={context:e,memoizedValue:t,next:null},dr===null){if(Fi===null)throw Error(j(308));dr=e,Fi.dependencies={lanes:0,firstContext:e}}else dr=dr.next=e;return t}var xn=null;function Us(e){xn===null?xn=[e]:xn.push(e)}function I_(e,t,n,r){var a=t.interleaved;return a===null?(n.next=n,Us(t)):(n.next=a.next,a.next=n),t.interleaved=n,tn(e,r)}function tn(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var cn=!1;function bs(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function g_(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function qt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function pn(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,_e&2){var a=r.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),r.pending=t,tn(e,n)}return a=r.interleaved,a===null?(t.next=t,Us(r)):(t.next=a.next,a.next=t),r.interleaved=t,tn(e,n)}function Ei(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,hs(e,n)}}function rc(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var a=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?a=i=o:i=i.next=o,n=n.next}while(n!==null);i===null?a=i=t:i=i.next=t}else a=i=t;n={baseState:r.baseState,firstBaseUpdate:a,lastBaseUpdate:i,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Ui(e,t,n,r){var a=e.updateQueue;cn=!1;var i=a.firstBaseUpdate,o=a.lastBaseUpdate,l=a.shared.pending;if(l!==null){a.shared.pending=null;var s=l,u=s.next;s.next=null,o===null?i=u:o.next=u,o=s;var d=e.alternate;d!==null&&(d=d.updateQueue,l=d.lastBaseUpdate,l!==o&&(l===null?d.firstBaseUpdate=u:l.next=u,d.lastBaseUpdate=s))}if(i!==null){var _=a.baseState;o=0,d=u=s=null,l=i;do{var E=l.lane,f=l.eventTime;if((r&E)===E){d!==null&&(d=d.next={eventTime:f,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var A=e,h=l;switch(E=t,f=n,h.tag){case 1:if(A=h.payload,typeof A=="function"){_=A.call(f,_,E);break e}_=A;break e;case 3:A.flags=A.flags&-65537|128;case 0:if(A=h.payload,E=typeof A=="function"?A.call(f,_,E):A,E==null)break e;_=De({},_,E);break e;case 2:cn=!0}}l.callback!==null&&l.lane!==0&&(e.flags|=64,E=a.effects,E===null?a.effects=[l]:E.push(l))}else f={eventTime:f,lane:E,tag:l.tag,payload:l.payload,callback:l.callback,next:null},d===null?(u=d=f,s=_):d=d.next=f,o|=E;if(l=l.next,l===null){if(l=a.shared.pending,l===null)break;E=l,l=E.next,E.next=null,a.lastBaseUpdate=E,a.shared.pending=null}}while(1);if(d===null&&(s=_),a.baseState=s,a.firstBaseUpdate=u,a.lastBaseUpdate=d,t=a.shared.interleaved,t!==null){a=t;do o|=a.lane,a=a.next;while(a!==t)}else i===null&&(a.shared.lanes=0);Jn|=o,e.lanes=o,e.memoizedState=_}}function ac(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],a=r.callback;if(a!==null){if(r.callback=null,r=n,typeof a!="function")throw Error(j(191,a));a.call(r)}}}var A_=new Id.Component().refs;function Yl(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:De({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var io={isMounted:function(e){return(e=e._reactInternals)?Xn(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=qe(),a=Sn(e),i=qt(r,a);i.payload=t,n!=null&&(i.callback=n),t=pn(e,i,a),t!==null&&(Mt(t,e,a,r),Ei(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=qe(),a=Sn(e),i=qt(r,a);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=pn(e,i,a),t!==null&&(Mt(t,e,a,r),Ei(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=qe(),r=Sn(e),a=qt(n,r);a.tag=2,t!=null&&(a.callback=t),t=pn(e,a,r),t!==null&&(Mt(t,e,r,n),Ei(t,e,r))}};function ic(e,t,n,r,a,i,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,i,o):t.prototype&&t.prototype.isPureReactComponent?!Aa(n,r)||!Aa(a,i):!0}function m_(e,t,n){var r=!1,a=vn,i=t.contextType;return typeof i=="object"&&i!==null?i=St(i):(a=ot(t)?jn:Ke.current,r=t.contextTypes,i=(r=r!=null)?Sr(e,a):vn),t=new t(n,i),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=io,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=a,e.__reactInternalMemoizedMaskedChildContext=i),t}function oc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&io.enqueueReplaceState(t,t.state,null)}function kl(e,t,n,r){var a=e.stateNode;a.props=n,a.state=e.memoizedState,a.refs=A_,bs(e);var i=t.contextType;typeof i=="object"&&i!==null?a.context=St(i):(i=ot(t)?jn:Ke.current,a.context=Sr(e,i)),a.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(Yl(e,t,i,n),a.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(t=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),t!==a.state&&io.enqueueReplaceState(a,a.state,null),Ui(e,n,a,r),a.state=e.memoizedState),typeof a.componentDidMount=="function"&&(e.flags|=4194308)}function wr(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(j(309));var r=n.stateNode}if(!r)throw Error(j(147,e));var a=r,i=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===i?t.ref:(t=function(o){var l=a.refs;l===A_&&(l=a.refs={}),o===null?delete l[i]:l[i]=o},t._stringRef=i,t)}if(typeof e!="string")throw Error(j(284));if(!n._owner)throw Error(j(290,e))}return e}function ei(e,t){throw e=Object.prototype.toString.call(t),Error(j(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function lc(e){var t=e._init;return t(e._payload)}function p_(e){function t(g,T){if(e){var I=g.deletions;I===null?(g.deletions=[T],g.flags|=16):I.push(T)}}function n(g,T){if(!e)return null;for(;T!==null;)t(g,T),T=T.sibling;return null}function r(g,T){for(g=new Map;T!==null;)T.key!==null?g.set(T.key,T):g.set(T.index,T),T=T.sibling;return g}function a(g,T){return g=Ln(g,T),g.index=0,g.sibling=null,g}function i(g,T,I){return g.index=I,e?(I=g.alternate,I!==null?(I=I.index,I<T?(g.flags|=2,T):I):(g.flags|=2,T)):(g.flags|=1048576,T)}function o(g){return e&&g.alternate===null&&(g.flags|=2),g}function l(g,T,I,L){return T===null||T.tag!==6?(T=$o(I,g.mode,L),T.return=g,T):(T=a(T,I),T.return=g,T)}function s(g,T,I,L){var y=I.type;return y===rr?d(g,T,I.props.children,L,I.key):T!==null&&(T.elementType===y||typeof y=="object"&&y!==null&&y.$$typeof===un&&lc(y)===T.type)?(L=a(T,I.props),L.ref=wr(g,T,I),L.return=g,L):(L=mi(I.type,I.key,I.props,null,g.mode,L),L.ref=wr(g,T,I),L.return=g,L)}function u(g,T,I,L){return T===null||T.tag!==4||T.stateNode.containerInfo!==I.containerInfo||T.stateNode.implementation!==I.implementation?(T=Xo(I,g.mode,L),T.return=g,T):(T=a(T,I.children||[]),T.return=g,T)}function d(g,T,I,L,y){return T===null||T.tag!==7?(T=Hn(I,g.mode,L,y),T.return=g,T):(T=a(T,I),T.return=g,T)}function _(g,T,I){if(typeof T=="string"&&T!==""||typeof T=="number")return T=$o(""+T,g.mode,I),T.return=g,T;if(typeof T=="object"&&T!==null){switch(T.$$typeof){case ja:return I=mi(T.type,T.key,T.props,null,g.mode,I),I.ref=wr(g,null,T),I.return=g,I;case nr:return T=Xo(T,g.mode,I),T.return=g,T;case un:var L=T._init;return _(g,L(T._payload),I)}if(Wr(T)||br(T))return T=Hn(T,g.mode,I,null),T.return=g,T;ei(g,T)}return null}function E(g,T,I,L){var y=T!==null?T.key:null;if(typeof I=="string"&&I!==""||typeof I=="number")return y!==null?null:l(g,T,""+I,L);if(typeof I=="object"&&I!==null){switch(I.$$typeof){case ja:return I.key===y?s(g,T,I,L):null;case nr:return I.key===y?u(g,T,I,L):null;case un:return y=I._init,E(g,T,y(I._payload),L)}if(Wr(I)||br(I))return y!==null?null:d(g,T,I,L,null);ei(g,I)}return null}function f(g,T,I,L,y){if(typeof L=="string"&&L!==""||typeof L=="number")return g=g.get(I)||null,l(T,g,""+L,y);if(typeof L=="object"&&L!==null){switch(L.$$typeof){case ja:return g=g.get(L.key===null?I:L.key)||null,s(T,g,L,y);case nr:return g=g.get(L.key===null?I:L.key)||null,u(T,g,L,y);case un:var N=L._init;return f(g,T,I,N(L._payload),y)}if(Wr(L)||br(L))return g=g.get(I)||null,d(T,g,L,y,null);ei(T,L)}return null}function A(g,T,I,L){for(var y=null,N=null,D=T,O=T=0,b=null;D!==null&&O<I.length;O++){D.index>O?(b=D,D=null):b=D.sibling;var F=E(g,D,I[O],L);if(F===null){D===null&&(D=b);break}e&&D&&F.alternate===null&&t(g,D),T=i(F,T,O),N===null?y=F:N.sibling=F,N=F,D=b}if(O===I.length)return n(g,D),ye&&Fn(g,O),y;if(D===null){for(;O<I.length;O++)D=_(g,I[O],L),D!==null&&(T=i(D,T,O),N===null?y=D:N.sibling=D,N=D);return ye&&Fn(g,O),y}for(D=r(g,D);O<I.length;O++)b=f(D,g,O,I[O],L),b!==null&&(e&&b.alternate!==null&&D.delete(b.key===null?O:b.key),T=i(b,T,O),N===null?y=b:N.sibling=b,N=b);return e&&D.forEach(function(X){return t(g,X)}),ye&&Fn(g,O),y}function h(g,T,I,L){var y=br(I);if(typeof y!="function")throw Error(j(150));if(I=y.call(I),I==null)throw Error(j(151));for(var N=y=null,D=T,O=T=0,b=null,F=I.next();D!==null&&!F.done;O++,F=I.next()){D.index>O?(b=D,D=null):b=D.sibling;var X=E(g,D,F.value,L);if(X===null){D===null&&(D=b);break}e&&D&&X.alternate===null&&t(g,D),T=i(X,T,O),N===null?y=X:N.sibling=X,N=X,D=b}if(F.done)return n(g,D),ye&&Fn(g,O),y;if(D===null){for(;!F.done;O++,F=I.next())F=_(g,F.value,L),F!==null&&(T=i(F,T,O),N===null?y=F:N.sibling=F,N=F);return ye&&Fn(g,O),y}for(D=r(g,D);!F.done;O++,F=I.next())F=f(D,g,O,F.value,L),F!==null&&(e&&F.alternate!==null&&D.delete(F.key===null?O:F.key),T=i(F,T,O),N===null?y=F:N.sibling=F,N=F);return e&&D.forEach(function(k){return t(g,k)}),ye&&Fn(g,O),y}function v(g,T,I,L){if(typeof I=="object"&&I!==null&&I.type===rr&&I.key===null&&(I=I.props.children),typeof I=="object"&&I!==null){switch(I.$$typeof){case ja:e:{for(var y=I.key,N=T;N!==null;){if(N.key===y){if(y=I.type,y===rr){if(N.tag===7){n(g,N.sibling),T=a(N,I.props.children),T.return=g,g=T;break e}}else if(N.elementType===y||typeof y=="object"&&y!==null&&y.$$typeof===un&&lc(y)===N.type){n(g,N.sibling),T=a(N,I.props),T.ref=wr(g,N,I),T.return=g,g=T;break e}n(g,N);break}else t(g,N);N=N.sibling}I.type===rr?(T=Hn(I.props.children,g.mode,L,I.key),T.return=g,g=T):(L=mi(I.type,I.key,I.props,null,g.mode,L),L.ref=wr(g,T,I),L.return=g,g=L)}return o(g);case nr:e:{for(N=I.key;T!==null;){if(T.key===N)if(T.tag===4&&T.stateNode.containerInfo===I.containerInfo&&T.stateNode.implementation===I.implementation){n(g,T.sibling),T=a(T,I.children||[]),T.return=g,g=T;break e}else{n(g,T);break}else t(g,T);T=T.sibling}T=Xo(I,g.mode,L),T.return=g,g=T}return o(g);case un:return N=I._init,v(g,T,N(I._payload),L)}if(Wr(I))return A(g,T,I,L);if(br(I))return h(g,T,I,L);ei(g,I)}return typeof I=="string"&&I!==""||typeof I=="number"?(I=""+I,T!==null&&T.tag===6?(n(g,T.sibling),T=a(T,I),T.return=g,g=T):(n(g,T),T=$o(I,g.mode,L),T.return=g,g=T),o(g)):n(g,T)}return v}var Rr=p_(!0),h_=p_(!1),Fa={},kt=Dn(Fa),Sa=Dn(Fa),La=Dn(Fa);function Yn(e){if(e===Fa)throw Error(j(174));return e}function Gs(e,t){switch(me(La,t),me(Sa,e),me(kt,Fa),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Al(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Al(t,e)}Se(kt),me(kt,t)}function yr(){Se(kt),Se(Sa),Se(La)}function S_(e){Yn(La.current);var t=Yn(kt.current),n=Al(t,e.type);t!==n&&(me(Sa,e),me(kt,n))}function xs(e){Sa.current===e&&(Se(kt),Se(Sa))}var ve=Dn(0);function bi(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var jo=[];function Ys(){for(var e=0;e<jo.length;e++)jo[e]._workInProgressVersionPrimary=null;jo.length=0}var Ti=an.ReactCurrentDispatcher,zo=an.ReactCurrentBatchConfig,Vn=0,Ne=null,Ue=null,Ye=null,Gi=!1,aa=!1,Ra=0,aI=0;function Ve(){throw Error(j(321))}function ks(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Pt(e[n],t[n]))return!1;return!0}function ws(e,t,n,r,a,i){if(Vn=i,Ne=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Ti.current=e===null||e.memoizedState===null?sI:uI,e=n(r,a),aa){i=0;do{if(aa=!1,Ra=0,25<=i)throw Error(j(301));i+=1,Ye=Ue=null,t.updateQueue=null,Ti.current=cI,e=n(r,a)}while(aa)}if(Ti.current=xi,t=Ue!==null&&Ue.next!==null,Vn=0,Ye=Ue=Ne=null,Gi=!1,t)throw Error(j(300));return e}function Hs(){var e=Ra!==0;return Ra=0,e}function Gt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ye===null?Ne.memoizedState=Ye=e:Ye=Ye.next=e,Ye}function Lt(){if(Ue===null){var e=Ne.alternate;e=e!==null?e.memoizedState:null}else e=Ue.next;var t=Ye===null?Ne.memoizedState:Ye.next;if(t!==null)Ye=t,Ue=e;else{if(e===null)throw Error(j(310));Ue=e,e={memoizedState:Ue.memoizedState,baseState:Ue.baseState,baseQueue:Ue.baseQueue,queue:Ue.queue,next:null},Ye===null?Ne.memoizedState=Ye=e:Ye=Ye.next=e}return Ye}function ya(e,t){return typeof t=="function"?t(e):t}function Vo(e){var t=Lt(),n=t.queue;if(n===null)throw Error(j(311));n.lastRenderedReducer=e;var r=Ue,a=r.baseQueue,i=n.pending;if(i!==null){if(a!==null){var o=a.next;a.next=i.next,i.next=o}r.baseQueue=a=i,n.pending=null}if(a!==null){i=a.next,r=r.baseState;var l=o=null,s=null,u=i;do{var d=u.lane;if((Vn&d)===d)s!==null&&(s=s.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),r=u.hasEagerState?u.eagerState:e(r,u.action);else{var _={lane:d,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};s===null?(l=s=_,o=r):s=s.next=_,Ne.lanes|=d,Jn|=d}u=u.next}while(u!==null&&u!==i);s===null?o=r:s.next=l,Pt(r,t.memoizedState)||(at=!0),t.memoizedState=r,t.baseState=o,t.baseQueue=s,n.lastRenderedState=r}if(e=n.interleaved,e!==null){a=e;do i=a.lane,Ne.lanes|=i,Jn|=i,a=a.next;while(a!==e)}else a===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Jo(e){var t=Lt(),n=t.queue;if(n===null)throw Error(j(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,i=t.memoizedState;if(a!==null){n.pending=null;var o=a=a.next;do i=e(i,o.action),o=o.next;while(o!==a);Pt(i,t.memoizedState)||(at=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,r]}function L_(){}function R_(e,t){var n=Ne,r=Lt(),a=t(),i=!Pt(r.memoizedState,a);if(i&&(r.memoizedState=a,at=!0),r=r.queue,js(N_.bind(null,n,r,e),[e]),r.getSnapshot!==t||i||Ye!==null&&Ye.memoizedState.tag&1){if(n.flags|=2048,va(9,v_.bind(null,n,r,a,t),void 0,null),ke===null)throw Error(j(349));Vn&30||y_(n,t,a)}return a}function y_(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Ne.updateQueue,t===null?(t={lastEffect:null,stores:null},Ne.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function v_(e,t,n,r){t.value=n,t.getSnapshot=r,D_(t)&&O_(e)}function N_(e,t,n){return n(function(){D_(t)&&O_(e)})}function D_(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Pt(e,n)}catch{return!0}}function O_(e){var t=tn(e,1);t!==null&&Mt(t,e,1,-1)}function sc(e){var t=Gt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:e},t.queue=e,e=e.dispatch=lI.bind(null,Ne,e),[t.memoizedState,e]}function va(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=Ne.updateQueue,t===null?(t={lastEffect:null,stores:null},Ne.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function C_(){return Lt().memoizedState}function fi(e,t,n,r){var a=Gt();Ne.flags|=e,a.memoizedState=va(1|t,n,void 0,r===void 0?null:r)}function oo(e,t,n,r){var a=Lt();r=r===void 0?null:r;var i=void 0;if(Ue!==null){var o=Ue.memoizedState;if(i=o.destroy,r!==null&&ks(r,o.deps)){a.memoizedState=va(t,n,i,r);return}}Ne.flags|=e,a.memoizedState=va(1|t,n,i,r)}function uc(e,t){return fi(8390656,8,e,t)}function js(e,t){return oo(2048,8,e,t)}function B_(e,t){return oo(4,2,e,t)}function M_(e,t){return oo(4,4,e,t)}function P_(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function F_(e,t,n){return n=n!=null?n.concat([e]):null,oo(4,4,P_.bind(null,t,e),n)}function zs(){}function U_(e,t){var n=Lt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&ks(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function b_(e,t){var n=Lt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&ks(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function G_(e,t,n){return Vn&21?(Pt(n,t)||(n=kd(),Ne.lanes|=n,Jn|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,at=!0),e.memoizedState=n)}function iI(e,t){var n=Ie;Ie=n!==0&&4>n?n:4,e(!0);var r=zo.transition;zo.transition={};try{e(!1),t()}finally{Ie=n,zo.transition=r}}function x_(){return Lt().memoizedState}function oI(e,t,n){var r=Sn(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Y_(e))k_(t,n);else if(n=I_(e,t,n,r),n!==null){var a=qe();Mt(n,e,r,a),w_(n,t,r)}}function lI(e,t,n){var r=Sn(e),a={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Y_(e))k_(t,a);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var o=t.lastRenderedState,l=i(o,n);if(a.hasEagerState=!0,a.eagerState=l,Pt(l,o)){var s=t.interleaved;s===null?(a.next=a,Us(t)):(a.next=s.next,s.next=a),t.interleaved=a;return}}catch{}finally{}n=I_(e,t,a,r),n!==null&&(a=qe(),Mt(n,e,r,a),w_(n,t,r))}}function Y_(e){var t=e.alternate;return e===Ne||t!==null&&t===Ne}function k_(e,t){aa=Gi=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function w_(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,hs(e,n)}}var xi={readContext:St,useCallback:Ve,useContext:Ve,useEffect:Ve,useImperativeHandle:Ve,useInsertionEffect:Ve,useLayoutEffect:Ve,useMemo:Ve,useReducer:Ve,useRef:Ve,useState:Ve,useDebugValue:Ve,useDeferredValue:Ve,useTransition:Ve,useMutableSource:Ve,useSyncExternalStore:Ve,useId:Ve,unstable_isNewReconciler:!1},sI={readContext:St,useCallback:function(e,t){return Gt().memoizedState=[e,t===void 0?null:t],e},useContext:St,useEffect:uc,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,fi(4194308,4,P_.bind(null,t,e),n)},useLayoutEffect:function(e,t){return fi(4194308,4,e,t)},useInsertionEffect:function(e,t){return fi(4,2,e,t)},useMemo:function(e,t){var n=Gt();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Gt();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=oI.bind(null,Ne,e),[r.memoizedState,e]},useRef:function(e){var t=Gt();return e={current:e},t.memoizedState=e},useState:sc,useDebugValue:zs,useDeferredValue:function(e){return Gt().memoizedState=e},useTransition:function(){var e=sc(!1),t=e[0];return e=iI.bind(null,e[1]),Gt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=Ne,a=Gt();if(ye){if(n===void 0)throw Error(j(407));n=n()}else{if(n=t(),ke===null)throw Error(j(349));Vn&30||y_(r,t,n)}a.memoizedState=n;var i={value:n,getSnapshot:t};return a.queue=i,uc(N_.bind(null,r,i,e),[e]),r.flags|=2048,va(9,v_.bind(null,r,i,n,t),void 0,null),n},useId:function(){var e=Gt(),t=ke.identifierPrefix;if(ye){var n=Xt,r=$t;n=(r&~(1<<32-Bt(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Ra++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=aI++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},uI={readContext:St,useCallback:U_,useContext:St,useEffect:js,useImperativeHandle:F_,useInsertionEffect:B_,useLayoutEffect:M_,useMemo:b_,useReducer:Vo,useRef:C_,useState:function(){return Vo(ya)},useDebugValue:zs,useDeferredValue:function(e){var t=Lt();return G_(t,Ue.memoizedState,e)},useTransition:function(){var e=Vo(ya)[0],t=Lt().memoizedState;return[e,t]},useMutableSource:L_,useSyncExternalStore:R_,useId:x_,unstable_isNewReconciler:!1},cI={readContext:St,useCallback:U_,useContext:St,useEffect:js,useImperativeHandle:F_,useInsertionEffect:B_,useLayoutEffect:M_,useMemo:b_,useReducer:Jo,useRef:C_,useState:function(){return Jo(ya)},useDebugValue:zs,useDeferredValue:function(e){var t=Lt();return Ue===null?t.memoizedState=e:G_(t,Ue.memoizedState,e)},useTransition:function(){var e=Jo(ya)[0],t=Lt().memoizedState;return[e,t]},useMutableSource:L_,useSyncExternalStore:R_,useId:x_,unstable_isNewReconciler:!1};function vr(e,t){try{var n="",r=t;do n+=GT(r),r=r.return;while(r);var a=n}catch(i){a=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:t,stack:a,digest:null}}function Wo(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function wl(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var dI=typeof WeakMap=="function"?WeakMap:Map;function H_(e,t,n){n=qt(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){ki||(ki=!0,Ql=r),wl(e,t)},n}function j_(e,t,n){n=qt(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var a=t.value;n.payload=function(){return r(a)},n.callback=function(){wl(e,t)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){wl(e,t),typeof r!="function"&&(hn===null?hn=new Set([this]):hn.add(this));var o=t.stack;this.componentDidCatch(t.value,{componentStack:o!==null?o:""})}),n}function cc(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new dI;var a=new Set;r.set(t,a)}else a=r.get(t),a===void 0&&(a=new Set,r.set(t,a));a.has(n)||(a.add(n),e=yI.bind(null,e,t,n),t.then(e,e))}function dc(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function _c(e,t,n,r,a){return e.mode&1?(e.flags|=65536,e.lanes=a,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=qt(-1,1),t.tag=2,pn(n,t,1))),n.lanes|=1),e)}var _I=an.ReactCurrentOwner,at=!1;function Xe(e,t,n,r){t.child=e===null?h_(t,null,n,r):Rr(t,e.child,n,r)}function Ec(e,t,n,r,a){n=n.render;var i=t.ref;return mr(t,a),r=ws(e,t,n,r,i,a),n=Hs(),e!==null&&!at?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a,nn(e,t,a)):(ye&&n&&Os(t),t.flags|=1,Xe(e,t,r,a),t.child)}function Tc(e,t,n,r,a){if(e===null){var i=n.type;return typeof i=="function"&&!qs(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=i,z_(e,t,i,r,a)):(e=mi(n.type,null,r,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!(e.lanes&a)){var o=i.memoizedProps;if(n=n.compare,n=n!==null?n:Aa,n(o,r)&&e.ref===t.ref)return nn(e,t,a)}return t.flags|=1,e=Ln(i,r),e.ref=t.ref,e.return=t,t.child=e}function z_(e,t,n,r,a){if(e!==null){var i=e.memoizedProps;if(Aa(i,r)&&e.ref===t.ref)if(at=!1,t.pendingProps=r=i,(e.lanes&a)!==0)e.flags&131072&&(at=!0);else return t.lanes=e.lanes,nn(e,t,a)}return Hl(e,t,n,r,a)}function V_(e,t,n){var r=t.pendingProps,a=r.children,i=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},me(Er,ut),ut|=n;else{if(!(n&1073741824))return e=i!==null?i.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,me(Er,ut),ut|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:n,me(Er,ut),ut|=r}else i!==null?(r=i.baseLanes|n,t.memoizedState=null):r=n,me(Er,ut),ut|=r;return Xe(e,t,a,n),t.child}function J_(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Hl(e,t,n,r,a){var i=ot(n)?jn:Ke.current;return i=Sr(t,i),mr(t,a),n=ws(e,t,n,r,i,a),r=Hs(),e!==null&&!at?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a,nn(e,t,a)):(ye&&r&&Os(t),t.flags|=1,Xe(e,t,n,a),t.child)}function fc(e,t,n,r,a){if(ot(n)){var i=!0;Ci(t)}else i=!1;if(mr(t,a),t.stateNode===null)Ii(e,t),m_(t,n,r),kl(t,n,r,a),r=!0;else if(e===null){var o=t.stateNode,l=t.memoizedProps;o.props=l;var s=o.context,u=n.contextType;typeof u=="object"&&u!==null?u=St(u):(u=ot(n)?jn:Ke.current,u=Sr(t,u));var d=n.getDerivedStateFromProps,_=typeof d=="function"||typeof o.getSnapshotBeforeUpdate=="function";_||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==r||s!==u)&&oc(t,o,r,u),cn=!1;var E=t.memoizedState;o.state=E,Ui(t,r,o,a),s=t.memoizedState,l!==r||E!==s||it.current||cn?(typeof d=="function"&&(Yl(t,n,d,r),s=t.memoizedState),(l=cn||ic(t,n,l,r,E,s,u))?(_||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=s),o.props=r,o.state=s,o.context=u,r=l):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{o=t.stateNode,g_(e,t),l=t.memoizedProps,u=t.type===t.elementType?l:Dt(t.type,l),o.props=u,_=t.pendingProps,E=o.context,s=n.contextType,typeof s=="object"&&s!==null?s=St(s):(s=ot(n)?jn:Ke.current,s=Sr(t,s));var f=n.getDerivedStateFromProps;(d=typeof f=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==_||E!==s)&&oc(t,o,r,s),cn=!1,E=t.memoizedState,o.state=E,Ui(t,r,o,a);var A=t.memoizedState;l!==_||E!==A||it.current||cn?(typeof f=="function"&&(Yl(t,n,f,r),A=t.memoizedState),(u=cn||ic(t,n,u,r,E,A,s)||!1)?(d||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,A,s),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,A,s)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||l===e.memoizedProps&&E===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&E===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=A),o.props=r,o.state=A,o.context=s,r=u):(typeof o.componentDidUpdate!="function"||l===e.memoizedProps&&E===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&E===e.memoizedState||(t.flags|=1024),r=!1)}return jl(e,t,n,r,i,a)}function jl(e,t,n,r,a,i){J_(e,t);var o=(t.flags&128)!==0;if(!r&&!o)return a&&ec(t,n,!1),nn(e,t,i);r=t.stateNode,_I.current=t;var l=o&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&o?(t.child=Rr(t,e.child,null,i),t.child=Rr(t,null,l,i)):Xe(e,t,l,i),t.memoizedState=r.state,a&&ec(t,n,!0),t.child}function W_(e){var t=e.stateNode;t.pendingContext?Zu(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Zu(e,t.context,!1),Gs(e,t.containerInfo)}function Ic(e,t,n,r,a){return Lr(),Bs(a),t.flags|=256,Xe(e,t,n,r),t.child}var zl={dehydrated:null,treeContext:null,retryLane:0};function Vl(e){return{baseLanes:e,cachePool:null,transitions:null}}function K_(e,t,n){var r=t.pendingProps,a=ve.current,i=!1,o=(t.flags&128)!==0,l;if((l=o)||(l=e!==null&&e.memoizedState===null?!1:(a&2)!==0),l?(i=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(a|=1),me(ve,a&1),e===null)return Gl(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(o=r.children,e=r.fallback,i?(r=t.mode,i=t.child,o={mode:"hidden",children:o},!(r&1)&&i!==null?(i.childLanes=0,i.pendingProps=o):i=uo(o,r,0,null),e=Hn(e,r,n,null),i.return=t,e.return=t,i.sibling=e,t.child=i,t.child.memoizedState=Vl(n),t.memoizedState=zl,e):Vs(t,o));if(a=e.memoizedState,a!==null&&(l=a.dehydrated,l!==null))return EI(e,t,o,r,l,a,n);if(i){i=r.fallback,o=t.mode,a=e.child,l=a.sibling;var s={mode:"hidden",children:r.children};return!(o&1)&&t.child!==a?(r=t.child,r.childLanes=0,r.pendingProps=s,t.deletions=null):(r=Ln(a,s),r.subtreeFlags=a.subtreeFlags&14680064),l!==null?i=Ln(l,i):(i=Hn(i,o,n,null),i.flags|=2),i.return=t,r.return=t,r.sibling=i,t.child=r,r=i,i=t.child,o=e.child.memoizedState,o=o===null?Vl(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},i.memoizedState=o,i.childLanes=e.childLanes&~n,t.memoizedState=zl,r}return i=e.child,e=i.sibling,r=Ln(i,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Vs(e,t){return t=uo({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function ti(e,t,n,r){return r!==null&&Bs(r),Rr(t,e.child,null,n),e=Vs(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function EI(e,t,n,r,a,i,o){if(n)return t.flags&256?(t.flags&=-257,r=Wo(Error(j(422))),ti(e,t,o,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(i=r.fallback,a=t.mode,r=uo({mode:"visible",children:r.children},a,0,null),i=Hn(i,a,o,null),i.flags|=2,r.return=t,i.return=t,r.sibling=i,t.child=r,t.mode&1&&Rr(t,e.child,null,o),t.child.memoizedState=Vl(o),t.memoizedState=zl,i);if(!(t.mode&1))return ti(e,t,o,null);if(a.data==="$!"){if(r=a.nextSibling&&a.nextSibling.dataset,r)var l=r.dgst;return r=l,i=Error(j(419)),r=Wo(i,r,void 0),ti(e,t,o,r)}if(l=(o&e.childLanes)!==0,at||l){if(r=ke,r!==null){switch(o&-o){case 4:a=2;break;case 16:a=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:a=32;break;case 536870912:a=268435456;break;default:a=0}a=a&(r.suspendedLanes|o)?0:a,a!==0&&a!==i.retryLane&&(i.retryLane=a,tn(e,a),Mt(r,e,a,-1))}return Qs(),r=Wo(Error(j(421))),ti(e,t,o,r)}return a.data==="$?"?(t.flags|=128,t.child=e.child,t=vI.bind(null,e),a._reactRetry=t,null):(e=i.treeContext,dt=mn(a.nextSibling),Et=t,ye=!0,Ct=null,e!==null&&(At[mt++]=$t,At[mt++]=Xt,At[mt++]=zn,$t=e.id,Xt=e.overflow,zn=t),t=Vs(t,r.children),t.flags|=4096,t)}function gc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),xl(e.return,t,n)}function Ko(e,t,n,r,a){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:a}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=a)}function $_(e,t,n){var r=t.pendingProps,a=r.revealOrder,i=r.tail;if(Xe(e,t,r.children,n),r=ve.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&gc(e,n,t);else if(e.tag===19)gc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(me(ve,r),!(t.mode&1))t.memoizedState=null;else switch(a){case"forwards":for(n=t.child,a=null;n!==null;)e=n.alternate,e!==null&&bi(e)===null&&(a=n),n=n.sibling;n=a,n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null),Ko(t,!1,a,n,i);break;case"backwards":for(n=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&bi(e)===null){t.child=a;break}e=a.sibling,a.sibling=n,n=a,a=e}Ko(t,!0,n,null,i);break;case"together":Ko(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Ii(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function nn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Jn|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(j(153));if(t.child!==null){for(e=t.child,n=Ln(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ln(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function TI(e,t,n){switch(t.tag){case 3:W_(t),Lr();break;case 5:S_(t);break;case 1:ot(t.type)&&Ci(t);break;case 4:Gs(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,a=t.memoizedProps.value;me(Pi,r._currentValue),r._currentValue=a;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(me(ve,ve.current&1),t.flags|=128,null):n&t.child.childLanes?K_(e,t,n):(me(ve,ve.current&1),e=nn(e,t,n),e!==null?e.sibling:null);me(ve,ve.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return $_(e,t,n);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),me(ve,ve.current),r)break;return null;case 22:case 23:return t.lanes=0,V_(e,t,n)}return nn(e,t,n)}var X_,Jl,Q_,q_;X_=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Jl=function(){};Q_=function(e,t,n,r){var a=e.memoizedProps;if(a!==r){e=t.stateNode,Yn(kt.current);var i=null;switch(n){case"input":a=Tl(e,a),r=Tl(e,r),i=[];break;case"select":a=De({},a,{value:void 0}),r=De({},r,{value:void 0}),i=[];break;case"textarea":a=gl(e,a),r=gl(e,r),i=[];break;default:typeof a.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Di)}ml(n,r);var o;n=null;for(u in a)if(!r.hasOwnProperty(u)&&a.hasOwnProperty(u)&&a[u]!=null)if(u==="style"){var l=a[u];for(o in l)l.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(da.hasOwnProperty(u)?i||(i=[]):(i=i||[]).push(u,null));for(u in r){var s=r[u];if(l=a!=null?a[u]:void 0,r.hasOwnProperty(u)&&s!==l&&(s!=null||l!=null))if(u==="style")if(l){for(o in l)!l.hasOwnProperty(o)||s&&s.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in s)s.hasOwnProperty(o)&&l[o]!==s[o]&&(n||(n={}),n[o]=s[o])}else n||(i||(i=[]),i.push(u,n)),n=s;else u==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,l=l?l.__html:void 0,s!=null&&l!==s&&(i=i||[]).push(u,s)):u==="children"?typeof s!="string"&&typeof s!="number"||(i=i||[]).push(u,""+s):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(da.hasOwnProperty(u)?(s!=null&&u==="onScroll"&&pe("scroll",e),i||l===s||(i=[])):(i=i||[]).push(u,s))}n&&(i=i||[]).push("style",n);var u=i;(t.updateQueue=u)&&(t.flags|=4)}};q_=function(e,t,n,r){n!==r&&(t.flags|=4)};function Hr(e,t){if(!ye)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Je(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var a=e.child;a!==null;)n|=a.lanes|a.childLanes,r|=a.subtreeFlags&14680064,r|=a.flags&14680064,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)n|=a.lanes|a.childLanes,r|=a.subtreeFlags,r|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function fI(e,t,n){var r=t.pendingProps;switch(Cs(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Je(t),null;case 1:return ot(t.type)&&Oi(),Je(t),null;case 3:return r=t.stateNode,yr(),Se(it),Se(Ke),Ys(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Za(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Ct!==null&&(es(Ct),Ct=null))),Jl(e,t),Je(t),null;case 5:xs(t);var a=Yn(La.current);if(n=t.type,e!==null&&t.stateNode!=null)Q_(e,t,n,r,a),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(j(166));return Je(t),null}if(e=Yn(kt.current),Za(t)){r=t.stateNode,n=t.type;var i=t.memoizedProps;switch(r[xt]=t,r[ha]=i,e=(t.mode&1)!==0,n){case"dialog":pe("cancel",r),pe("close",r);break;case"iframe":case"object":case"embed":pe("load",r);break;case"video":case"audio":for(a=0;a<$r.length;a++)pe($r[a],r);break;case"source":pe("error",r);break;case"img":case"image":case"link":pe("error",r),pe("load",r);break;case"details":pe("toggle",r);break;case"input":vu(r,i),pe("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},pe("invalid",r);break;case"textarea":Du(r,i),pe("invalid",r)}ml(n,i),a=null;for(var o in i)if(i.hasOwnProperty(o)){var l=i[o];o==="children"?typeof l=="string"?r.textContent!==l&&(i.suppressHydrationWarning!==!0&&qa(r.textContent,l,e),a=["children",l]):typeof l=="number"&&r.textContent!==""+l&&(i.suppressHydrationWarning!==!0&&qa(r.textContent,l,e),a=["children",""+l]):da.hasOwnProperty(o)&&l!=null&&o==="onScroll"&&pe("scroll",r)}switch(n){case"input":za(r),Nu(r,i,!0);break;case"textarea":za(r),Ou(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=Di)}r=a,t.updateQueue=r,r!==null&&(t.flags|=4)}else{o=a.nodeType===9?a:a.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=yd(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=o.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=o.createElement(n,{is:r.is}):(e=o.createElement(n),n==="select"&&(o=e,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):e=o.createElementNS(e,n),e[xt]=t,e[ha]=r,X_(e,t,!1,!1),t.stateNode=e;e:{switch(o=pl(n,r),n){case"dialog":pe("cancel",e),pe("close",e),a=r;break;case"iframe":case"object":case"embed":pe("load",e),a=r;break;case"video":case"audio":for(a=0;a<$r.length;a++)pe($r[a],e);a=r;break;case"source":pe("error",e),a=r;break;case"img":case"image":case"link":pe("error",e),pe("load",e),a=r;break;case"details":pe("toggle",e),a=r;break;case"input":vu(e,r),a=Tl(e,r),pe("invalid",e);break;case"option":a=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},a=De({},r,{value:void 0}),pe("invalid",e);break;case"textarea":Du(e,r),a=gl(e,r),pe("invalid",e);break;default:a=r}ml(n,a),l=a;for(i in l)if(l.hasOwnProperty(i)){var s=l[i];i==="style"?Dd(e,s):i==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,s!=null&&vd(e,s)):i==="children"?typeof s=="string"?(n!=="textarea"||s!=="")&&_a(e,s):typeof s=="number"&&_a(e,""+s):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(da.hasOwnProperty(i)?s!=null&&i==="onScroll"&&pe("scroll",e):s!=null&&fs(e,i,s,o))}switch(n){case"input":za(e),Nu(e,r,!1);break;case"textarea":za(e),Ou(e);break;case"option":r.value!=null&&e.setAttribute("value",""+yn(r.value));break;case"select":e.multiple=!!r.multiple,i=r.value,i!=null?fr(e,!!r.multiple,i,!1):r.defaultValue!=null&&fr(e,!!r.multiple,r.defaultValue,!0);break;default:typeof a.onClick=="function"&&(e.onclick=Di)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Je(t),null;case 6:if(e&&t.stateNode!=null)q_(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(j(166));if(n=Yn(La.current),Yn(kt.current),Za(t)){if(r=t.stateNode,n=t.memoizedProps,r[xt]=t,(i=r.nodeValue!==n)&&(e=Et,e!==null))switch(e.tag){case 3:qa(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&qa(r.nodeValue,n,(e.mode&1)!==0)}i&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[xt]=t,t.stateNode=r}return Je(t),null;case 13:if(Se(ve),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(ye&&dt!==null&&t.mode&1&&!(t.flags&128))f_(),Lr(),t.flags|=98560,i=!1;else if(i=Za(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(j(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(j(317));i[xt]=t}else Lr(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Je(t),i=!1}else Ct!==null&&(es(Ct),Ct=null),i=!0;if(!i)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||ve.current&1?be===0&&(be=3):Qs())),t.updateQueue!==null&&(t.flags|=4),Je(t),null);case 4:return yr(),Jl(e,t),e===null&&ma(t.stateNode.containerInfo),Je(t),null;case 10:return Fs(t.type._context),Je(t),null;case 17:return ot(t.type)&&Oi(),Je(t),null;case 19:if(Se(ve),i=t.memoizedState,i===null)return Je(t),null;if(r=(t.flags&128)!==0,o=i.rendering,o===null)if(r)Hr(i,!1);else{if(be!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=bi(e),o!==null){for(t.flags|=128,Hr(i,!1),r=o.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)i=n,e=r,i.flags&=14680066,o=i.alternate,o===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=o.childLanes,i.lanes=o.lanes,i.child=o.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=o.memoizedProps,i.memoizedState=o.memoizedState,i.updateQueue=o.updateQueue,i.type=o.type,e=o.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return me(ve,ve.current&1|2),t.child}e=e.sibling}i.tail!==null&&Ce()>Nr&&(t.flags|=128,r=!0,Hr(i,!1),t.lanes=4194304)}else{if(!r)if(e=bi(o),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Hr(i,!0),i.tail===null&&i.tailMode==="hidden"&&!o.alternate&&!ye)return Je(t),null}else 2*Ce()-i.renderingStartTime>Nr&&n!==1073741824&&(t.flags|=128,r=!0,Hr(i,!1),t.lanes=4194304);i.isBackwards?(o.sibling=t.child,t.child=o):(n=i.last,n!==null?n.sibling=o:t.child=o,i.last=o)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=Ce(),t.sibling=null,n=ve.current,me(ve,r?n&1|2:n&1),t):(Je(t),null);case 22:case 23:return Xs(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?ut&1073741824&&(Je(t),t.subtreeFlags&6&&(t.flags|=8192)):Je(t),null;case 24:return null;case 25:return null}throw Error(j(156,t.tag))}function II(e,t){switch(Cs(t),t.tag){case 1:return ot(t.type)&&Oi(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return yr(),Se(it),Se(Ke),Ys(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return xs(t),null;case 13:if(Se(ve),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(j(340));Lr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Se(ve),null;case 4:return yr(),null;case 10:return Fs(t.type._context),null;case 22:case 23:return Xs(),null;case 24:return null;default:return null}}var ni=!1,We=!1,gI=typeof WeakSet=="function"?WeakSet:Set,K=null;function _r(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){Oe(e,t,r)}else n.current=null}function Wl(e,t,n){try{n()}catch(r){Oe(e,t,r)}}var Ac=!1;function AI(e,t){if(Cl=yi,e=n_(),Ds(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var a=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var o=0,l=-1,s=-1,u=0,d=0,_=e,E=null;t:for(;;){for(var f;_!==n||a!==0&&_.nodeType!==3||(l=o+a),_!==i||r!==0&&_.nodeType!==3||(s=o+r),_.nodeType===3&&(o+=_.nodeValue.length),(f=_.firstChild)!==null;)E=_,_=f;for(;;){if(_===e)break t;if(E===n&&++u===a&&(l=o),E===i&&++d===r&&(s=o),(f=_.nextSibling)!==null)break;_=E,E=_.parentNode}_=f}n=l===-1||s===-1?null:{start:l,end:s}}else n=null}n=n||{start:0,end:0}}else n=null;for(Bl={focusedElem:e,selectionRange:n},yi=!1,K=t;K!==null;)if(t=K,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,K=e;else for(;K!==null;){t=K;try{var A=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(A!==null){var h=A.memoizedProps,v=A.memoizedState,g=t.stateNode,T=g.getSnapshotBeforeUpdate(t.elementType===t.type?h:Dt(t.type,h),v);g.__reactInternalSnapshotBeforeUpdate=T}break;case 3:var I=t.stateNode.containerInfo;I.nodeType===1?I.textContent="":I.nodeType===9&&I.documentElement&&I.removeChild(I.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(j(163))}}catch(L){Oe(t,t.return,L)}if(e=t.sibling,e!==null){e.return=t.return,K=e;break}K=t.return}return A=Ac,Ac=!1,A}function ia(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var a=r=r.next;do{if((a.tag&e)===e){var i=a.destroy;a.destroy=void 0,i!==void 0&&Wl(t,n,i)}a=a.next}while(a!==r)}}function lo(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Kl(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function Z_(e){var t=e.alternate;t!==null&&(e.alternate=null,Z_(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[xt],delete t[ha],delete t[Fl],delete t[eI],delete t[tI])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function eE(e){return e.tag===5||e.tag===3||e.tag===4}function mc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||eE(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function $l(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Di));else if(r!==4&&(e=e.child,e!==null))for($l(e,t,n),e=e.sibling;e!==null;)$l(e,t,n),e=e.sibling}function Xl(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Xl(e,t,n),e=e.sibling;e!==null;)Xl(e,t,n),e=e.sibling}var we=null,Ot=!1;function ln(e,t,n){for(n=n.child;n!==null;)tE(e,t,n),n=n.sibling}function tE(e,t,n){if(Yt&&typeof Yt.onCommitFiberUnmount=="function")try{Yt.onCommitFiberUnmount(Zi,n)}catch{}switch(n.tag){case 5:We||_r(n,t);case 6:var r=we,a=Ot;we=null,ln(e,t,n),we=r,Ot=a,we!==null&&(Ot?(e=we,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):we.removeChild(n.stateNode));break;case 18:we!==null&&(Ot?(e=we,n=n.stateNode,e.nodeType===8?wo(e.parentNode,n):e.nodeType===1&&wo(e,n),Ia(e)):wo(we,n.stateNode));break;case 4:r=we,a=Ot,we=n.stateNode.containerInfo,Ot=!0,ln(e,t,n),we=r,Ot=a;break;case 0:case 11:case 14:case 15:if(!We&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){a=r=r.next;do{var i=a,o=i.destroy;i=i.tag,o!==void 0&&(i&2||i&4)&&Wl(n,t,o),a=a.next}while(a!==r)}ln(e,t,n);break;case 1:if(!We&&(_r(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(l){Oe(n,t,l)}ln(e,t,n);break;case 21:ln(e,t,n);break;case 22:n.mode&1?(We=(r=We)||n.memoizedState!==null,ln(e,t,n),We=r):ln(e,t,n);break;default:ln(e,t,n)}}function pc(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new gI),t.forEach(function(r){var a=NI.bind(null,e,r);n.has(r)||(n.add(r),r.then(a,a))})}}function vt(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r];try{var i=e,o=t,l=o;e:for(;l!==null;){switch(l.tag){case 5:we=l.stateNode,Ot=!1;break e;case 3:we=l.stateNode.containerInfo,Ot=!0;break e;case 4:we=l.stateNode.containerInfo,Ot=!0;break e}l=l.return}if(we===null)throw Error(j(160));tE(i,o,a),we=null,Ot=!1;var s=a.alternate;s!==null&&(s.return=null),a.return=null}catch(u){Oe(a,t,u)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)nE(t,e),t=t.sibling}function nE(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(vt(t,e),bt(e),r&4){try{ia(3,e,e.return),lo(3,e)}catch(h){Oe(e,e.return,h)}try{ia(5,e,e.return)}catch(h){Oe(e,e.return,h)}}break;case 1:vt(t,e),bt(e),r&512&&n!==null&&_r(n,n.return);break;case 5:if(vt(t,e),bt(e),r&512&&n!==null&&_r(n,n.return),e.flags&32){var a=e.stateNode;try{_a(a,"")}catch(h){Oe(e,e.return,h)}}if(r&4&&(a=e.stateNode,a!=null)){var i=e.memoizedProps,o=n!==null?n.memoizedProps:i,l=e.type,s=e.updateQueue;if(e.updateQueue=null,s!==null)try{l==="input"&&i.type==="radio"&&i.name!=null&&Ld(a,i),pl(l,o);var u=pl(l,i);for(o=0;o<s.length;o+=2){var d=s[o],_=s[o+1];d==="style"?Dd(a,_):d==="dangerouslySetInnerHTML"?vd(a,_):d==="children"?_a(a,_):fs(a,d,_,u)}switch(l){case"input":fl(a,i);break;case"textarea":Rd(a,i);break;case"select":var E=a._wrapperState.wasMultiple;a._wrapperState.wasMultiple=!!i.multiple;var f=i.value;f!=null?fr(a,!!i.multiple,f,!1):E!==!!i.multiple&&(i.defaultValue!=null?fr(a,!!i.multiple,i.defaultValue,!0):fr(a,!!i.multiple,i.multiple?[]:"",!1))}a[ha]=i}catch(h){Oe(e,e.return,h)}}break;case 6:if(vt(t,e),bt(e),r&4){if(e.stateNode===null)throw Error(j(162));a=e.stateNode,i=e.memoizedProps;try{a.nodeValue=i}catch(h){Oe(e,e.return,h)}}break;case 3:if(vt(t,e),bt(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Ia(t.containerInfo)}catch(h){Oe(e,e.return,h)}break;case 4:vt(t,e),bt(e);break;case 13:vt(t,e),bt(e),a=e.child,a.flags&8192&&(i=a.memoizedState!==null,a.stateNode.isHidden=i,!i||a.alternate!==null&&a.alternate.memoizedState!==null||(Ks=Ce())),r&4&&pc(e);break;case 22:if(d=n!==null&&n.memoizedState!==null,e.mode&1?(We=(u=We)||d,vt(t,e),We=u):vt(t,e),bt(e),r&8192){if(u=e.memoizedState!==null,(e.stateNode.isHidden=u)&&!d&&e.mode&1)for(K=e,d=e.child;d!==null;){for(_=K=d;K!==null;){switch(E=K,f=E.child,E.tag){case 0:case 11:case 14:case 15:ia(4,E,E.return);break;case 1:_r(E,E.return);var A=E.stateNode;if(typeof A.componentWillUnmount=="function"){r=E,n=E.return;try{t=r,A.props=t.memoizedProps,A.state=t.memoizedState,A.componentWillUnmount()}catch(h){Oe(r,n,h)}}break;case 5:_r(E,E.return);break;case 22:if(E.memoizedState!==null){Sc(_);continue}}f!==null?(f.return=E,K=f):Sc(_)}d=d.sibling}e:for(d=null,_=e;;){if(_.tag===5){if(d===null){d=_;try{a=_.stateNode,u?(i=a.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(l=_.stateNode,s=_.memoizedProps.style,o=s!=null&&s.hasOwnProperty("display")?s.display:null,l.style.display=Nd("display",o))}catch(h){Oe(e,e.return,h)}}}else if(_.tag===6){if(d===null)try{_.stateNode.nodeValue=u?"":_.memoizedProps}catch(h){Oe(e,e.return,h)}}else if((_.tag!==22&&_.tag!==23||_.memoizedState===null||_===e)&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===e)break e;for(;_.sibling===null;){if(_.return===null||_.return===e)break e;d===_&&(d=null),_=_.return}d===_&&(d=null),_.sibling.return=_.return,_=_.sibling}}break;case 19:vt(t,e),bt(e),r&4&&pc(e);break;case 21:break;default:vt(t,e),bt(e)}}function bt(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(eE(n)){var r=n;break e}n=n.return}throw Error(j(160))}switch(r.tag){case 5:var a=r.stateNode;r.flags&32&&(_a(a,""),r.flags&=-33);var i=mc(e);Xl(e,i,a);break;case 3:case 4:var o=r.stateNode.containerInfo,l=mc(e);$l(e,l,o);break;default:throw Error(j(161))}}catch(s){Oe(e,e.return,s)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function mI(e,t,n){K=e,rE(e)}function rE(e,t,n){for(var r=(e.mode&1)!==0;K!==null;){var a=K,i=a.child;if(a.tag===22&&r){var o=a.memoizedState!==null||ni;if(!o){var l=a.alternate,s=l!==null&&l.memoizedState!==null||We;l=ni;var u=We;if(ni=o,(We=s)&&!u)for(K=a;K!==null;)o=K,s=o.child,o.tag===22&&o.memoizedState!==null?Lc(a):s!==null?(s.return=o,K=s):Lc(a);for(;i!==null;)K=i,rE(i),i=i.sibling;K=a,ni=l,We=u}hc(e)}else a.subtreeFlags&8772&&i!==null?(i.return=a,K=i):hc(e)}}function hc(e){for(;K!==null;){var t=K;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:We||lo(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!We)if(n===null)r.componentDidMount();else{var a=t.elementType===t.type?n.memoizedProps:Dt(t.type,n.memoizedProps);r.componentDidUpdate(a,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=t.updateQueue;i!==null&&ac(t,i,r);break;case 3:var o=t.updateQueue;if(o!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}ac(t,o,n)}break;case 5:var l=t.stateNode;if(n===null&&t.flags&4){n=l;var s=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":s.autoFocus&&n.focus();break;case"img":s.src&&(n.src=s.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var u=t.alternate;if(u!==null){var d=u.memoizedState;if(d!==null){var _=d.dehydrated;_!==null&&Ia(_)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(j(163))}We||t.flags&512&&Kl(t)}catch(E){Oe(t,t.return,E)}}if(t===e){K=null;break}if(n=t.sibling,n!==null){n.return=t.return,K=n;break}K=t.return}}function Sc(e){for(;K!==null;){var t=K;if(t===e){K=null;break}var n=t.sibling;if(n!==null){n.return=t.return,K=n;break}K=t.return}}function Lc(e){for(;K!==null;){var t=K;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{lo(4,t)}catch(s){Oe(t,n,s)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var a=t.return;try{r.componentDidMount()}catch(s){Oe(t,a,s)}}var i=t.return;try{Kl(t)}catch(s){Oe(t,i,s)}break;case 5:var o=t.return;try{Kl(t)}catch(s){Oe(t,o,s)}}}catch(s){Oe(t,t.return,s)}if(t===e){K=null;break}var l=t.sibling;if(l!==null){l.return=t.return,K=l;break}K=t.return}}var pI=Math.ceil,Yi=an.ReactCurrentDispatcher,Js=an.ReactCurrentOwner,ht=an.ReactCurrentBatchConfig,_e=0,ke=null,Be=null,He=0,ut=0,Er=Dn(0),be=0,Na=null,Jn=0,so=0,Ws=0,oa=null,rt=null,Ks=0,Nr=1/0,Jt=null,ki=!1,Ql=null,hn=null,ri=!1,fn=null,wi=0,la=0,ql=null,gi=-1,Ai=0;function qe(){return _e&6?Ce():gi!==-1?gi:gi=Ce()}function Sn(e){return e.mode&1?_e&2&&He!==0?He&-He:rI.transition!==null?(Ai===0&&(Ai=kd()),Ai):(e=Ie,e!==0||(e=window.event,e=e===void 0?16:Wd(e.type)),e):1}function Mt(e,t,n,r){if(50<la)throw la=0,ql=null,Error(j(185));Ba(e,n,r),(!(_e&2)||e!==ke)&&(e===ke&&(!(_e&2)&&(so|=n),be===4&&_n(e,He)),lt(e,r),n===1&&_e===0&&!(t.mode&1)&&(Nr=Ce()+500,ao&&On()))}function lt(e,t){var n=e.callbackNode;nf(e,t);var r=Ri(e,e===ke?He:0);if(r===0)n!==null&&Mu(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&Mu(n),t===1)e.tag===0?nI(Rc.bind(null,e)):__(Rc.bind(null,e)),qf(function(){!(_e&6)&&On()}),n=null;else{switch(wd(r)){case 1:n=ps;break;case 4:n=xd;break;case 16:n=Li;break;case 536870912:n=Yd;break;default:n=Li}n=dE(n,aE.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function aE(e,t){if(gi=-1,Ai=0,_e&6)throw Error(j(327));var n=e.callbackNode;if(pr()&&e.callbackNode!==n)return null;var r=Ri(e,e===ke?He:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=Hi(e,r);else{t=r;var a=_e;_e|=2;var i=oE();(ke!==e||He!==t)&&(Jt=null,Nr=Ce()+500,wn(e,t));do try{LI();break}catch(l){iE(e,l)}while(1);Ps(),Yi.current=i,_e=a,Be!==null?t=0:(ke=null,He=0,t=be)}if(t!==0){if(t===2&&(a=yl(e),a!==0&&(r=a,t=Zl(e,a))),t===1)throw n=Na,wn(e,0),_n(e,r),lt(e,Ce()),n;if(t===6)_n(e,r);else{if(a=e.current.alternate,!(r&30)&&!hI(a)&&(t=Hi(e,r),t===2&&(i=yl(e),i!==0&&(r=i,t=Zl(e,i))),t===1))throw n=Na,wn(e,0),_n(e,r),lt(e,Ce()),n;switch(e.finishedWork=a,e.finishedLanes=r,t){case 0:case 1:throw Error(j(345));case 2:Un(e,rt,Jt);break;case 3:if(_n(e,r),(r&130023424)===r&&(t=Ks+500-Ce(),10<t)){if(Ri(e,0)!==0)break;if(a=e.suspendedLanes,(a&r)!==r){qe(),e.pingedLanes|=e.suspendedLanes&a;break}e.timeoutHandle=Pl(Un.bind(null,e,rt,Jt),t);break}Un(e,rt,Jt);break;case 4:if(_n(e,r),(r&4194240)===r)break;for(t=e.eventTimes,a=-1;0<r;){var o=31-Bt(r);i=1<<o,o=t[o],o>a&&(a=o),r&=~i}if(r=a,r=Ce()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*pI(r/1960))-r,10<r){e.timeoutHandle=Pl(Un.bind(null,e,rt,Jt),r);break}Un(e,rt,Jt);break;case 5:Un(e,rt,Jt);break;default:throw Error(j(329))}}}return lt(e,Ce()),e.callbackNode===n?aE.bind(null,e):null}function Zl(e,t){var n=oa;return e.current.memoizedState.isDehydrated&&(wn(e,t).flags|=256),e=Hi(e,t),e!==2&&(t=rt,rt=n,t!==null&&es(t)),e}function es(e){rt===null?rt=e:rt.push.apply(rt,e)}function hI(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var a=n[r],i=a.getSnapshot;a=a.value;try{if(!Pt(i(),a))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function _n(e,t){for(t&=~Ws,t&=~so,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Bt(t),r=1<<n;e[n]=-1,t&=~r}}function Rc(e){if(_e&6)throw Error(j(327));pr();var t=Ri(e,0);if(!(t&1))return lt(e,Ce()),null;var n=Hi(e,t);if(e.tag!==0&&n===2){var r=yl(e);r!==0&&(t=r,n=Zl(e,r))}if(n===1)throw n=Na,wn(e,0),_n(e,t),lt(e,Ce()),n;if(n===6)throw Error(j(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Un(e,rt,Jt),lt(e,Ce()),null}function $s(e,t){var n=_e;_e|=1;try{return e(t)}finally{_e=n,_e===0&&(Nr=Ce()+500,ao&&On())}}function Wn(e){fn!==null&&fn.tag===0&&!(_e&6)&&pr();var t=_e;_e|=1;var n=ht.transition,r=Ie;try{if(ht.transition=null,Ie=1,e)return e()}finally{Ie=r,ht.transition=n,_e=t,!(_e&6)&&On()}}function Xs(){ut=Er.current,Se(Er)}function wn(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Qf(n)),Be!==null)for(n=Be.return;n!==null;){var r=n;switch(Cs(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Oi();break;case 3:yr(),Se(it),Se(Ke),Ys();break;case 5:xs(r);break;case 4:yr();break;case 13:Se(ve);break;case 19:Se(ve);break;case 10:Fs(r.type._context);break;case 22:case 23:Xs()}n=n.return}if(ke=e,Be=e=Ln(e.current,null),He=ut=t,be=0,Na=null,Ws=so=Jn=0,rt=oa=null,xn!==null){for(t=0;t<xn.length;t++)if(n=xn[t],r=n.interleaved,r!==null){n.interleaved=null;var a=r.next,i=n.pending;if(i!==null){var o=i.next;i.next=a,r.next=o}n.pending=r}xn=null}return e}function iE(e,t){do{var n=Be;try{if(Ps(),Ti.current=xi,Gi){for(var r=Ne.memoizedState;r!==null;){var a=r.queue;a!==null&&(a.pending=null),r=r.next}Gi=!1}if(Vn=0,Ye=Ue=Ne=null,aa=!1,Ra=0,Js.current=null,n===null||n.return===null){be=1,Na=t,Be=null;break}e:{var i=e,o=n.return,l=n,s=t;if(t=He,l.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){var u=s,d=l,_=d.tag;if(!(d.mode&1)&&(_===0||_===11||_===15)){var E=d.alternate;E?(d.updateQueue=E.updateQueue,d.memoizedState=E.memoizedState,d.lanes=E.lanes):(d.updateQueue=null,d.memoizedState=null)}var f=dc(o);if(f!==null){f.flags&=-257,_c(f,o,l,i,t),f.mode&1&&cc(i,u,t),t=f,s=u;var A=t.updateQueue;if(A===null){var h=new Set;h.add(s),t.updateQueue=h}else A.add(s);break e}else{if(!(t&1)){cc(i,u,t),Qs();break e}s=Error(j(426))}}else if(ye&&l.mode&1){var v=dc(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),_c(v,o,l,i,t),Bs(vr(s,l));break e}}i=s=vr(s,l),be!==4&&(be=2),oa===null?oa=[i]:oa.push(i),i=o;do{switch(i.tag){case 3:i.flags|=65536,t&=-t,i.lanes|=t;var g=H_(i,s,t);rc(i,g);break e;case 1:l=s;var T=i.type,I=i.stateNode;if(!(i.flags&128)&&(typeof T.getDerivedStateFromError=="function"||I!==null&&typeof I.componentDidCatch=="function"&&(hn===null||!hn.has(I)))){i.flags|=65536,t&=-t,i.lanes|=t;var L=j_(i,l,t);rc(i,L);break e}}i=i.return}while(i!==null)}sE(n)}catch(y){t=y,Be===n&&n!==null&&(Be=n=n.return);continue}break}while(1)}function oE(){var e=Yi.current;return Yi.current=xi,e===null?xi:e}function Qs(){(be===0||be===3||be===2)&&(be=4),ke===null||!(Jn&268435455)&&!(so&268435455)||_n(ke,He)}function Hi(e,t){var n=_e;_e|=2;var r=oE();(ke!==e||He!==t)&&(Jt=null,wn(e,t));do try{SI();break}catch(a){iE(e,a)}while(1);if(Ps(),_e=n,Yi.current=r,Be!==null)throw Error(j(261));return ke=null,He=0,be}function SI(){for(;Be!==null;)lE(Be)}function LI(){for(;Be!==null&&!WT();)lE(Be)}function lE(e){var t=cE(e.alternate,e,ut);e.memoizedProps=e.pendingProps,t===null?sE(e):Be=t,Js.current=null}function sE(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=II(n,t),n!==null){n.flags&=32767,Be=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{be=6,Be=null;return}}else if(n=fI(n,t,ut),n!==null){Be=n;return}if(t=t.sibling,t!==null){Be=t;return}Be=t=e}while(t!==null);be===0&&(be=5)}function Un(e,t,n){var r=Ie,a=ht.transition;try{ht.transition=null,Ie=1,RI(e,t,n,r)}finally{ht.transition=a,Ie=r}return null}function RI(e,t,n,r){do pr();while(fn!==null);if(_e&6)throw Error(j(327));n=e.finishedWork;var a=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(j(177));e.callbackNode=null,e.callbackPriority=0;var i=n.lanes|n.childLanes;if(rf(e,i),e===ke&&(Be=ke=null,He=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||ri||(ri=!0,dE(Li,function(){return pr(),null})),i=(n.flags&15990)!==0,n.subtreeFlags&15990||i){i=ht.transition,ht.transition=null;var o=Ie;Ie=1;var l=_e;_e|=4,Js.current=null,AI(e,n),nE(n,e),zf(Bl),yi=!!Cl,Bl=Cl=null,e.current=n,mI(n),KT(),_e=l,Ie=o,ht.transition=i}else e.current=n;if(ri&&(ri=!1,fn=e,wi=a),i=e.pendingLanes,i===0&&(hn=null),QT(n.stateNode),lt(e,Ce()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)a=t[n],r(a.value,{componentStack:a.stack,digest:a.digest});if(ki)throw ki=!1,e=Ql,Ql=null,e;return wi&1&&e.tag!==0&&pr(),i=e.pendingLanes,i&1?e===ql?la++:(la=0,ql=e):la=0,On(),null}function pr(){if(fn!==null){var e=wd(wi),t=ht.transition,n=Ie;try{if(ht.transition=null,Ie=16>e?16:e,fn===null)var r=!1;else{if(e=fn,fn=null,wi=0,_e&6)throw Error(j(331));var a=_e;for(_e|=4,K=e.current;K!==null;){var i=K,o=i.child;if(K.flags&16){var l=i.deletions;if(l!==null){for(var s=0;s<l.length;s++){var u=l[s];for(K=u;K!==null;){var d=K;switch(d.tag){case 0:case 11:case 15:ia(8,d,i)}var _=d.child;if(_!==null)_.return=d,K=_;else for(;K!==null;){d=K;var E=d.sibling,f=d.return;if(Z_(d),d===u){K=null;break}if(E!==null){E.return=f,K=E;break}K=f}}}var A=i.alternate;if(A!==null){var h=A.child;if(h!==null){A.child=null;do{var v=h.sibling;h.sibling=null,h=v}while(h!==null)}}K=i}}if(i.subtreeFlags&2064&&o!==null)o.return=i,K=o;else e:for(;K!==null;){if(i=K,i.flags&2048)switch(i.tag){case 0:case 11:case 15:ia(9,i,i.return)}var g=i.sibling;if(g!==null){g.return=i.return,K=g;break e}K=i.return}}var T=e.current;for(K=T;K!==null;){o=K;var I=o.child;if(o.subtreeFlags&2064&&I!==null)I.return=o,K=I;else e:for(o=T;K!==null;){if(l=K,l.flags&2048)try{switch(l.tag){case 0:case 11:case 15:lo(9,l)}}catch(y){Oe(l,l.return,y)}if(l===o){K=null;break e}var L=l.sibling;if(L!==null){L.return=l.return,K=L;break e}K=l.return}}if(_e=a,On(),Yt&&typeof Yt.onPostCommitFiberRoot=="function")try{Yt.onPostCommitFiberRoot(Zi,e)}catch{}r=!0}return r}finally{Ie=n,ht.transition=t}}return!1}function yc(e,t,n){t=vr(n,t),t=H_(e,t,1),e=pn(e,t,1),t=qe(),e!==null&&(Ba(e,1,t),lt(e,t))}function Oe(e,t,n){if(e.tag===3)yc(e,e,n);else for(;t!==null;){if(t.tag===3){yc(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(hn===null||!hn.has(r))){e=vr(n,e),e=j_(t,e,1),t=pn(t,e,1),e=qe(),t!==null&&(Ba(t,1,e),lt(t,e));break}}t=t.return}}function yI(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=qe(),e.pingedLanes|=e.suspendedLanes&n,ke===e&&(He&n)===n&&(be===4||be===3&&(He&130023424)===He&&500>Ce()-Ks?wn(e,0):Ws|=n),lt(e,t)}function uE(e,t){t===0&&(e.mode&1?(t=Wa,Wa<<=1,!(Wa&130023424)&&(Wa=4194304)):t=1);var n=qe();e=tn(e,t),e!==null&&(Ba(e,t,n),lt(e,n))}function vI(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),uE(e,n)}function NI(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(j(314))}r!==null&&r.delete(t),uE(e,n)}var cE;cE=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||it.current)at=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return at=!1,TI(e,t,n);at=!!(e.flags&131072)}else at=!1,ye&&t.flags&1048576&&E_(t,Mi,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Ii(e,t),e=t.pendingProps;var a=Sr(t,Ke.current);mr(t,n),a=ws(null,t,r,e,a,n);var i=Hs();return t.flags|=1,typeof a=="object"&&a!==null&&typeof a.render=="function"&&a.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,ot(r)?(i=!0,Ci(t)):i=!1,t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,bs(t),a.updater=io,t.stateNode=a,a._reactInternals=t,kl(t,r,e,n),t=jl(null,t,r,!0,i,n)):(t.tag=0,ye&&i&&Os(t),Xe(null,t,a,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Ii(e,t),e=t.pendingProps,a=r._init,r=a(r._payload),t.type=r,a=t.tag=OI(r),e=Dt(r,e),a){case 0:t=Hl(null,t,r,e,n);break e;case 1:t=fc(null,t,r,e,n);break e;case 11:t=Ec(null,t,r,e,n);break e;case 14:t=Tc(null,t,r,Dt(r.type,e),n);break e}throw Error(j(306,r,""))}return t;case 0:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:Dt(r,a),Hl(e,t,r,a,n);case 1:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:Dt(r,a),fc(e,t,r,a,n);case 3:e:{if(W_(t),e===null)throw Error(j(387));r=t.pendingProps,i=t.memoizedState,a=i.element,g_(e,t),Ui(t,r,null,n);var o=t.memoizedState;if(r=o.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){a=vr(Error(j(423)),t),t=Ic(e,t,r,n,a);break e}else if(r!==a){a=vr(Error(j(424)),t),t=Ic(e,t,r,n,a);break e}else for(dt=mn(t.stateNode.containerInfo.firstChild),Et=t,ye=!0,Ct=null,n=h_(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Lr(),r===a){t=nn(e,t,n);break e}Xe(e,t,r,n)}t=t.child}return t;case 5:return S_(t),e===null&&Gl(t),r=t.type,a=t.pendingProps,i=e!==null?e.memoizedProps:null,o=a.children,Ml(r,a)?o=null:i!==null&&Ml(r,i)&&(t.flags|=32),J_(e,t),Xe(e,t,o,n),t.child;case 6:return e===null&&Gl(t),null;case 13:return K_(e,t,n);case 4:return Gs(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Rr(t,null,r,n):Xe(e,t,r,n),t.child;case 11:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:Dt(r,a),Ec(e,t,r,a,n);case 7:return Xe(e,t,t.pendingProps,n),t.child;case 8:return Xe(e,t,t.pendingProps.children,n),t.child;case 12:return Xe(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,a=t.pendingProps,i=t.memoizedProps,o=a.value,me(Pi,r._currentValue),r._currentValue=o,i!==null)if(Pt(i.value,o)){if(i.children===a.children&&!it.current){t=nn(e,t,n);break e}}else for(i=t.child,i!==null&&(i.return=t);i!==null;){var l=i.dependencies;if(l!==null){o=i.child;for(var s=l.firstContext;s!==null;){if(s.context===r){if(i.tag===1){s=qt(-1,n&-n),s.tag=2;var u=i.updateQueue;if(u!==null){u=u.shared;var d=u.pending;d===null?s.next=s:(s.next=d.next,d.next=s),u.pending=s}}i.lanes|=n,s=i.alternate,s!==null&&(s.lanes|=n),xl(i.return,n,t),l.lanes|=n;break}s=s.next}}else if(i.tag===10)o=i.type===t.type?null:i.child;else if(i.tag===18){if(o=i.return,o===null)throw Error(j(341));o.lanes|=n,l=o.alternate,l!==null&&(l.lanes|=n),xl(o,n,t),o=i.sibling}else o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===t){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}Xe(e,t,a.children,n),t=t.child}return t;case 9:return a=t.type,r=t.pendingProps.children,mr(t,n),a=St(a),r=r(a),t.flags|=1,Xe(e,t,r,n),t.child;case 14:return r=t.type,a=Dt(r,t.pendingProps),a=Dt(r.type,a),Tc(e,t,r,a,n);case 15:return z_(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:Dt(r,a),Ii(e,t),t.tag=1,ot(r)?(e=!0,Ci(t)):e=!1,mr(t,n),m_(t,r,a),kl(t,r,a,n),jl(null,t,r,!0,e,n);case 19:return $_(e,t,n);case 22:return V_(e,t,n)}throw Error(j(156,t.tag))};function dE(e,t){return Gd(e,t)}function DI(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function pt(e,t,n,r){return new DI(e,t,n,r)}function qs(e){return e=e.prototype,!(!e||!e.isReactComponent)}function OI(e){if(typeof e=="function")return qs(e)?1:0;if(e!=null){if(e=e.$$typeof,e===gs)return 11;if(e===As)return 14}return 2}function Ln(e,t){var n=e.alternate;return n===null?(n=pt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function mi(e,t,n,r,a,i){var o=2;if(r=e,typeof e=="function")qs(e)&&(o=1);else if(typeof e=="string")o=5;else e:switch(e){case rr:return Hn(n.children,a,i,t);case Is:o=8,a|=8;break;case cl:return e=pt(12,n,t,a|2),e.elementType=cl,e.lanes=i,e;case dl:return e=pt(13,n,t,a),e.elementType=dl,e.lanes=i,e;case _l:return e=pt(19,n,t,a),e.elementType=_l,e.lanes=i,e;case pd:return uo(n,a,i,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Ad:o=10;break e;case md:o=9;break e;case gs:o=11;break e;case As:o=14;break e;case un:o=16,r=null;break e}throw Error(j(130,e==null?e:typeof e,""))}return t=pt(o,n,t,a),t.elementType=e,t.type=r,t.lanes=i,t}function Hn(e,t,n,r){return e=pt(7,e,r,t),e.lanes=n,e}function uo(e,t,n,r){return e=pt(22,e,r,t),e.elementType=pd,e.lanes=n,e.stateNode={isHidden:!1},e}function $o(e,t,n){return e=pt(6,e,null,t),e.lanes=n,e}function Xo(e,t,n){return t=pt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function CI(e,t,n,r,a){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Co(0),this.expirationTimes=Co(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Co(0),this.identifierPrefix=r,this.onRecoverableError=a,this.mutableSourceEagerHydrationData=null}function Zs(e,t,n,r,a,i,o,l,s){return e=new CI(e,t,n,l,s),t===1?(t=1,i===!0&&(t|=8)):t=0,i=pt(3,null,null,t),e.current=i,i.stateNode=e,i.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},bs(i),e}function BI(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:nr,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function _E(e){if(!e)return vn;e=e._reactInternals;e:{if(Xn(e)!==e||e.tag!==1)throw Error(j(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(ot(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(j(171))}if(e.tag===1){var n=e.type;if(ot(n))return d_(e,n,t)}return t}function EE(e,t,n,r,a,i,o,l,s){return e=Zs(n,r,!0,e,a,i,o,l,s),e.context=_E(null),n=e.current,r=qe(),a=Sn(n),i=qt(r,a),i.callback=t??null,pn(n,i,a),e.current.lanes=a,Ba(e,a,r),lt(e,r),e}function co(e,t,n,r){var a=t.current,i=qe(),o=Sn(a);return n=_E(n),t.context===null?t.context=n:t.pendingContext=n,t=qt(i,o),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=pn(a,t,o),e!==null&&(Mt(e,a,o,i),Ei(e,a,o)),o}function ji(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function vc(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function eu(e,t){vc(e,t),(e=e.alternate)&&vc(e,t)}function MI(){return null}var TE=typeof reportError=="function"?reportError:function(e){console.error(e)};function tu(e){this._internalRoot=e}_o.prototype.render=tu.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(j(409));co(e,t,null,null)};_o.prototype.unmount=tu.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Wn(function(){co(null,e,null,null)}),t[en]=null}};function _o(e){this._internalRoot=e}_o.prototype.unstable_scheduleHydration=function(e){if(e){var t=zd();e={blockedOn:null,target:e,priority:t};for(var n=0;n<dn.length&&t!==0&&t<dn[n].priority;n++);dn.splice(n,0,e),n===0&&Jd(e)}};function nu(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Eo(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Nc(){}function PI(e,t,n,r,a){if(a){if(typeof r=="function"){var i=r;r=function(){var u=ji(o);i.call(u)}}var o=EE(t,r,e,0,null,!1,!1,"",Nc);return e._reactRootContainer=o,e[en]=o.current,ma(e.nodeType===8?e.parentNode:e),Wn(),o}for(;a=e.lastChild;)e.removeChild(a);if(typeof r=="function"){var l=r;r=function(){var u=ji(s);l.call(u)}}var s=Zs(e,0,!1,null,null,!1,!1,"",Nc);return e._reactRootContainer=s,e[en]=s.current,ma(e.nodeType===8?e.parentNode:e),Wn(function(){co(t,s,n,r)}),s}function To(e,t,n,r,a){var i=n._reactRootContainer;if(i){var o=i;if(typeof a=="function"){var l=a;a=function(){var s=ji(o);l.call(s)}}co(t,o,e,a)}else o=PI(n,t,e,a,r);return ji(o)}Hd=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Kr(t.pendingLanes);n!==0&&(hs(t,n|1),lt(t,Ce()),!(_e&6)&&(Nr=Ce()+500,On()))}break;case 13:Wn(function(){var r=tn(e,1);if(r!==null){var a=qe();Mt(r,e,1,a)}}),eu(e,1)}};Ss=function(e){if(e.tag===13){var t=tn(e,134217728);if(t!==null){var n=qe();Mt(t,e,134217728,n)}eu(e,134217728)}};jd=function(e){if(e.tag===13){var t=Sn(e),n=tn(e,t);if(n!==null){var r=qe();Mt(n,e,t,r)}eu(e,t)}};zd=function(){return Ie};Vd=function(e,t){var n=Ie;try{return Ie=e,t()}finally{Ie=n}};Sl=function(e,t,n){switch(t){case"input":if(fl(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=ro(r);if(!a)throw Error(j(90));Sd(r),fl(r,a)}}}break;case"textarea":Rd(e,n);break;case"select":t=n.value,t!=null&&fr(e,!!n.multiple,t,!1)}};Bd=$s;Md=Wn;var FI={usingClientEntryPoint:!1,Events:[Pa,lr,ro,Od,Cd,$s]},jr={findFiberByHostInstance:Gn,bundleType:0,version:"18.2.0",rendererPackageName:"react-dom"},UI={bundleType:jr.bundleType,version:jr.version,rendererPackageName:jr.rendererPackageName,rendererConfig:jr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:an.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Ud(e),e===null?null:e.stateNode},findFiberByHostInstance:jr.findFiberByHostInstance||MI,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.2.0-next-9e3b772b8-20220608"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ai=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ai.isDisabled&&ai.supportsFiber)try{Zi=ai.inject(UI),Yt=ai}catch{}}ft.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=FI;ft.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!nu(t))throw Error(j(200));return BI(e,t,null,n)};ft.createRoot=function(e,t){if(!nu(e))throw Error(j(299));var n=!1,r="",a=TE;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),t=Zs(e,1,!1,null,null,n,!1,r,a),e[en]=t.current,ma(e.nodeType===8?e.parentNode:e),new tu(t)};ft.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(j(188)):(e=Object.keys(e).join(","),Error(j(268,e)));return e=Ud(t),e=e===null?null:e.stateNode,e};ft.flushSync=function(e){return Wn(e)};ft.hydrate=function(e,t,n){if(!Eo(t))throw Error(j(200));return To(null,e,t,!0,n)};ft.hydrateRoot=function(e,t,n){if(!nu(e))throw Error(j(405));var r=n!=null&&n.hydratedSources||null,a=!1,i="",o=TE;if(n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),t=EE(t,null,e,1,n??null,a,!1,i,o),e[en]=t.current,ma(e),r)for(e=0;e<r.length;e++)n=r[e],a=n._getVersion,a=a(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,a]:t.mutableSourceEagerHydrationData.push(n,a);return new _o(t)};ft.render=function(e,t,n){if(!Eo(t))throw Error(j(200));return To(null,e,t,!1,n)};ft.unmountComponentAtNode=function(e){if(!Eo(e))throw Error(j(40));return e._reactRootContainer?(Wn(function(){To(null,null,e,!1,function(){e._reactRootContainer=null,e[en]=null})}),!0):!1};ft.unstable_batchedUpdates=$s;ft.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Eo(n))throw Error(j(200));if(e==null||e._reactInternals===void 0)throw Error(j(38));return To(e,t,n,!1,r)};ft.version="18.2.0-next-9e3b772b8-20220608";function fE(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(fE)}catch(e){console.error(e)}}fE(),Ed.exports=ft;var fo=Ed.exports,Dc=fo;sl.createRoot=Dc.createRoot,sl.hydrateRoot=Dc.hydrateRoot;const ru={commentDebug:{label:"Comment-out debug lines",defaultValue:!0},deleteComments:{label:"Delete comments",defaultValue:!1},includeEmmy:{label:"Include Emmy annotations",defaultValue:!0},useAlias:{label:"Use @type one-liner instead of @param/@return",defaultValue:!1},shouldDeleteLineBreaks:{label:"Delete extra linebreaks",defaultValue:!1,change:"deleteLineBreaks()"},avoidRepeatUntil:{label:"Use while loops instead of repeat...until",defaultValue:!1},deleteNatives:{label:"Comment-out native declarations",defaultValue:!0},exportPublicApis:{label:"Export public APIs",description:"Keeps public functions and methods available under their scope-prefixed _G names while preserving their local names for code inside the library.",defaultValue:!0},preserveAssignmentAlignment:{label:"Preserve assignment alignment",description:"Keeps the original spacing before assignment operators in globals, locals, and struct fields so aligned values remain aligned in Lua.",defaultValue:!0},includeWatermark:{label:"Include conversion watermark",description:"Adds a final comment identifying generated Lua as converted by vJass2Lua.",defaultValue:!0}},IE=Object.keys(ru),bI=Object.fromEntries(IE.map(e=>[e,ru[e].defaultValue])),zi=e=>{var n,r,a;let t=((n=e[0])==null?void 0:n.text)==="."?1:0;if(((r=e[t++])==null?void 0:r.kind)!=="word")return!1;for(;t<e.length;){const i=e[t++].text;if(i==="(")return!0;if(i==="."||i===":"){if(((a=e[t++])==null?void 0:a.kind)!=="word")return!1}else if(i==="["){let o=1;for(;t<e.length&&o;){const l=e[t++].text;l==="["&&o++,l==="]"&&o--}if(o)return!1}else return!1}return!1},GI={"'":"'","\\":"\\",n:`
`,r:"\r",t:"	"},gE=e=>{if(e.kind!=="string"||!e.text.startsWith("'")||!e.text.endsWith("'"))return;let t="";for(let n=1;n<e.text.length-1;n++){const r=e.text[n];if(r==="\\"&&++n===e.text.length-1)return;const a=r==="\\"?GI[e.text[n]]:r;if(a===void 0||a.charCodeAt(0)>127)return;t+=a}return t},ee=(e,t="jass")=>{const n=[];let r=0;for(;r<e.length;){const a=r,i=e[r];if(/\s/.test(i)){r++;continue}if(t==="lua"&&e.startsWith("--[[",r)){const o=e.indexOf("]]",r+4);r=o<0?e.length:o+2,n.push({kind:"comment",text:e.slice(a,r),start:a,end:r});continue}if(e.startsWith(t==="lua"?"--":"//",r)||t==="jass"&&e.startsWith("--!",r)){for(r+=2;r<e.length&&e[r]!==`
`;)r++;n.push({kind:"comment",text:e.slice(a,r),start:a,end:r});continue}if(t==="jass"&&e.startsWith("/*",r)){for(r+=2;r<e.length&&!e.startsWith("*/",r);)r++;r=Math.min(e.length,r+2),n.push({kind:"comment",text:e.slice(a,r),start:a,end:r});continue}if(i==='"'||i==="'"){const o=i;for(r++;r<e.length;)if(e[r]==="\\")r+=2;else if(e[r++]===o)break;n.push({kind:"string",text:e.slice(a,r),start:a,end:r});continue}if(/[A-Za-z_$]/.test(i)){for(r++;r<e.length&&/[A-Za-z0-9_$]/.test(e[r]);)r++;n.push({kind:"word",text:e.slice(a,r),start:a,end:r});continue}if("+-*/=<>!&|".includes(i)){r++,r<e.length&&"=<>|&".includes(e[r])&&r++,n.push({kind:"operator",text:e.slice(a,r),start:a,end:r});continue}r++,n.push({kind:"other",text:i,start:a,end:r})}return n},au=e=>ee(e).filter(t=>t.kind==="comment"&&t.text.startsWith("/*")).reduceRight((t,n)=>{const r=e.lastIndexOf(`
`,n.start-1)+1,a=e.indexOf(`
`,n.end),i=e.slice(r,n.start).trim(),o=e.slice(n.end,a<0?void 0:a).trim(),l=n.text.slice(2,-2).split(`
`),s=i&&o?" ":o?`
`.repeat(l.length-1)+" ":l.map(u=>`//${u}`).join(`
`);return t.slice(0,n.start)+s+t.slice(n.end)},e),AE={globals:["endglobals"],function:["endfunction"],method:["endmethod","endfunction"],library:["endlibrary"],scope:["endscope"],struct:["endstruct"],module:["endmodule"],interface:["endinterface"],textmacro:["endtextmacro"],zinc:["endzinc"],novjass:["endnovjass"]},xI=new Set(["globals","function","method","library","scope","struct","module","interface","textmacro","zinc","novjass"]),Xr=(e,t)=>{const n=e.lastIndexOf(`
`,t-1);return n<0?0:n+1},ts=(e,t)=>{const n=e.indexOf(`
`,t);return n<0?e.length:n},Vi=(e,t)=>e.slice(0,t).split(`
`).length,YI=(e,t)=>{const n=Xr(e,t.start),r=ts(e,t.start);return ee(e.slice(n,r)).filter(a=>a.kind!=="comment")},kI=e=>{if(e.kind!=="comment")return;const t=e.text.trim();if(!t.startsWith("//!")&&!t.startsWith("--!"))return;const n=t.slice(3).trim().split(" ").filter(Boolean);return{command:n[0]??"",words:n}},wI=(e,t)=>{if(t==="textmacro")return"textmacro";if(t==="zinc")return"zinc";if(t==="novjass")return"novjass";const n=e.map(o=>o.text);if(n[0]==="globals")return"globals";const r=n.indexOf("function"),a=n.slice(0,Math.max(r,0));if(r>=0&&(r===0||a.every(o=>["private","public","stub","constant"].includes(o))))return n[r+1]==="interface"?"interface":"function";if(n.includes("method"))return"method";if(n[0]==="library"||n[1]==="library")return"library";if(n[0]==="scope"||n[1]==="scope")return"scope";if(n[0]==="struct"||n[1]==="struct")return"struct";if(n[0]==="module"||n[1]==="module")return"module";if(n[0]==="interface"||n[1]==="interface")return"interface"},HI=e=>{for(const[t,n]of Object.entries(AE))if(n!=null&&n.includes(e))return t},Oc=(e,t,n,r)=>({kind:e,header:t.slice(n,r).trimEnd(),body:"",children:[],location:{start:n,end:r,line:Vi(t,n)},bodyLocation:{start:r,end:r,line:Vi(t,r)}}),Ji=e=>{var l,s;const t={kind:"program",source:e,children:[],diagnostics:[]},n=[],r=ee(e),a=u=>{var _;const d=(_=n.at(-1))==null?void 0:_.node;d?d.children.push(u):t.children.push(u)};for(const u of r){if(!(u.start===Xr(e,u.start)||e.slice(Xr(e,u.start),u.start).trim()===""))continue;const _=kI(u);if(((l=n.at(-1))==null?void 0:l.node.kind)==="novjass"&&(_==null?void 0:_.command)!=="endnovjass")continue;if(_){_.command==="endzinc"||_.command==="endnovjass"||_.command==="endtextmacro"?o(_.command.slice(3),u):xI.has(_.command)&&i(_.command,u.start,u.end);continue}if(u.kind!=="word")continue;const E=u.text,f=HI(E);if(f){o(f,u);continue}const A=YI(e,u),h=wI(A);if(h){if(h==="method"&&((s=n.at(-1))==null?void 0:s.node.kind)==="interface")continue;h==="interface"&&A.some(g=>g.text==="function")&&A.some(g=>g.text==="interface")?a(Oc(h,e,Xr(e,u.start),ts(e,u.start))):i(h,Xr(e,u.start),ts(e,u.start))}}for(const u of n)t.diagnostics.push(`Unclosed ${u.node.kind} at line ${u.node.location.line}`),u.node.body=e.slice(u.node.bodyLocation.start),u.node.location.end=e.length,u.node.bodyLocation.end=e.length;return t;function i(u,d,_){const E=Oc(u,e,d,_);E.bodyLocation.start=Math.min(e.length,_+(e[_]===`
`?1:0)),a(E),n.push({node:E,closeWords:AE[u]??[]})}function o(u,d){const _=n.at(-1);if(!_){t.diagnostics.push(`Unexpected ${d.text} at line ${Vi(e,d.start)}`);return}if(!_.closeWords.includes(d.text)&&u!==_.node.kind){t.diagnostics.push(`Expected ${_.closeWords.join(" or ")} but found ${d.text} at line ${Vi(e,d.start)}`);return}n.pop();const E=d.end;_.node.body=e.slice(_.node.bodyLocation.start,d.start),_.node.location.end=E,_.node.bodyLocation.end=d.start}},jI={bool:"boolean",int:"integer",real:"real",void:"nothing"},bn=e=>jI[e]??e,mE=e=>{let t=0;const n=ee(e).filter(i=>(i.text==="("&&t++,i.text===")"&&t--,i.kind==="other"&&["{","}",";"].includes(i.text)&&(i.text!==";"||t===0)));if(!n.length)return[e];const r=[];let a=0;for(const i of n)e.slice(a,i.start).trim()&&r.push(e.slice(a,i.start)),r.push(i.text),a=i.end;return e.slice(a).trim()&&r.push(e.slice(a)),r},zI=e=>e.split(",").map(t=>t.trim()).filter(Boolean).map(t=>{const n=ee(t).filter(i=>i.kind==="word").map(i=>i.text),r=bn(n[0]??"handle"),a=n[1]??"value";return`${r} ${a}`}),VI=(e,t)=>{const n=e.indexOf("("),r=e.lastIndexOf(")");if(n<0||r<n)return;const a=e.slice(0,n).trim(),i=ee(a).filter(_=>_.kind==="word").map(_=>_.text),o=i.at(-1);if(!o)return;const l=e.indexOf("->",r),s=l>=0?bn(e.slice(l+2).trim()):"nothing",u=zI(e.slice(n+1,r)),d=i.filter(_=>["public","private","static"].includes(_));return`${d.length?d.join(" ")+" ":""}${t} ${o} takes ${u.length?u.join(", "):"nothing"} returns ${s}`},JI=e=>{const t=ee(e).filter(n=>n.kind!=="comment");return t.some((n,r)=>{var a;return n.kind==="word"&&n.text==="function"&&((a=t[r+1])==null?void 0:a.text)==="("})},Nt=e=>{var r,a,i,o,l,s;const t=ee(e),n=[];for(let u=0;u<t.length;u++){const d=t[u];if(d.kind==="operator"&&["&&","||"].includes(d.text)&&n.push([((r=t[u-1])==null?void 0:r.end)??d.start,((a=t[u+1])==null?void 0:a.start)??d.end,d.text==="&&"?" and ":" or "]),d.kind==="operator"&&d.text==="!"&&n.push([d.start,d.end,"not "]),d.text===":"&&((i=t[u-1])==null?void 0:i.kind)==="word"&&((o=t[u+1])==null?void 0:o.kind)==="word"){const _=t[u-1],E=t[u+1];n.push([_.start,E.end,`${E.text}[${_.text}]`]),u++}if(d.kind==="operator"&&["+=","-=","*=","/="].includes(d.text)&&((l=t[0])==null?void 0:l.kind)==="word"){const _=Nt(e.slice(0,d.start)).trim();n.push([t[u-1].end,((s=t[u+1])==null?void 0:s.start)??d.end,` = ${_} ${d.text[0]} `])}}return n.reduceRight((u,[d,_,E])=>u.slice(0,d)+E+u.slice(_),e)},ii=(e,t)=>{var n,r,a;return((n=e[t])==null?void 0:n.kind)==="word"&&((r=e[t+1])==null?void 0:r.text)==="["&&((a=e[t+2])==null?void 0:a.text)==="]"},Cc=new Set(["int","bool","real","integer","boolean"]),Qo=(e,t)=>{const n=ee(e.slice(t));let r=0;for(const a of n)if(a.text==="("&&r++,a.text===")"&&(r--,r===0))return t+a.start;return-1},Pn=e=>{var a;const t=Nt(e).trim(),n=ee(t).filter(i=>i.kind!=="comment"),r=((a=n[0])==null?void 0:a.text)??"";return n.some(i=>i.kind==="operator"&&i.text==="=")&&!["local","set","return","call","if","while","for","constant","integer","boolean","real","int","bool"].includes(r)?`set ${t}`:r!=="return"&&zi(n)?`call ${t}`:t},qo=e=>{const t=[];let n=0,r=0;for(const a of ee(e))(a.text==="("||a.text==="[")&&r++,(a.text===")"||a.text==="]")&&r--,a.text===","&&r===0&&(t.push(e.slice(n,a.start).trim()),n=a.end);return t.push(e.slice(n).trim()),t.filter(Boolean)},WI=e=>{var r,a,i,o;let t=!1;const n=[];for(const l of ee(e)){if(l.kind!=="comment")continue;const s=l.text.trim();if(s==="//! zinc"||s==="--! zinc"){t=!0;continue}if(s==="//! endzinc"||s==="--! endzinc"){t=!1;continue}if(!t||!l.text.startsWith("/*"))continue;const u=e.indexOf(`
`,l.end),d=u<0?e.length:u,_=e.lastIndexOf(`
`,l.start-1)+1,E=e.slice(_,l.start),f=e.slice(l.end,d),A=ee(f).find(k=>k.kind==="comment"),h=A?f.slice(0,A.start):f,v=l.text.slice(2,l.text.endsWith("*/")?-2:void 0).split(/\r\n|\n|\r/u),g=((r=f.match(/^\s*/u))==null?void 0:r[0])??"",T=[...v];E.trim()&&(((a=T[0].match(/^[ \t]*/u))==null?void 0:a[0].length)??0)>=2&&(T[0]=T[0].replace(/^[ \t]{2}/u,""));const I=((i=E.match(/[ \t]*$/u))==null?void 0:i[0])??"",L=ee(E).filter(k=>k.kind==="other"&&k.text===";"),y=((o=E.match(/[ \t]*;[ \t]*$/u))==null?void 0:o[0])??"",N=encodeURIComponent(JSON.stringify({whitespace:I,preserveSemicolon:L.length>1,semicolonWhitespace:y})),O=mE(h).filter(k=>k.trim()&&k.trim()!==";"),F=ee(h).filter(k=>k.kind==="other"&&k.text===";").slice(0,Math.max(0,O.length-1)).map(k=>{var B,G;const W=((B=h.slice(0,k.start).match(/[ \t]*$/u))==null?void 0:B[0])??"",P=((G=h.slice(k.end).match(/^[ \t]*/u))==null?void 0:G[0])??"";return`${W};${P}`}),X=[E.trim()?`//__VJASS2LUA_ZINC_BLOCK_OPEN_INLINE__${N}`:"//__VJASS2LUA_ZINC_BLOCK_OPEN_STANDALONE__",...T.map(k=>`//__VJASS2LUA_ZINC_BLOCK_LINE__${encodeURIComponent(k)}`),"//__VJASS2LUA_ZINC_BLOCK_CLOSE__",...h.trim()?[`//__VJASS2LUA_ZINC_BLOCK_SUFFIX__${encodeURIComponent(JSON.stringify({whitespace:g,statementCount:O.length,separators:F}))}`]:[]].join(`
`);n.push({start:l.start,end:l.end,text:(E.trim()?`
`:"")+X+(h.trim()?`
`:"")})}return n.reduceRight((l,s)=>l.slice(0,s.start)+s.text+l.slice(s.end),e)},Bc=e=>{const t=e.split(`
`),n=[];let r=!1;for(let a=0;a<t.length;a+=1){const i=t[a],o=i.trimStart(),l=i.slice(0,i.length-o.length);if(o.startsWith("--__VJASS2LUA_ZINC_BLOCK_OPEN_INLINE__")){const s=o.slice(38),u=s?JSON.parse(decodeURIComponent(s)):{whitespace:" ",preserveSemicolon:!1,semicolonWhitespace:""},d=n.pop(),_=u.whitespace||" ",E=u.preserveSemicolon?u.semicolonWhitespace.replace(/;[ \t]*$/u,"")+";":"";if(d!==void 0){const f=d.match(/^(.*?)(\s+---@type\s+.+)$/u);f?(n.push(l+f[2].trimStart()),n.push(f[1]+E+_+"--[[")):n.push(d+E+_+"--[[")}else n.push(l+E+_+"--[[");r=!0;continue}if(o==="--__VJASS2LUA_ZINC_BLOCK_OPEN_STANDALONE__"){n.push(l+"--[["),r=!1;continue}if(o.startsWith("--__VJASS2LUA_ZINC_BLOCK_LINE__")){const s=decodeURIComponent(o.slice(31));r&&n.length?n[n.length-1]+=s:n.push(s),r=!1;continue}if(o==="--__VJASS2LUA_ZINC_BLOCK_CLOSE__"){n.length?n[n.length-1]+="]]":n.push(l+"--[[]]");continue}if(o.startsWith("--__VJASS2LUA_ZINC_BLOCK_SUFFIX__")){const s=JSON.parse(decodeURIComponent(o.slice(33))),u=t.slice(a+1,a+1+s.statementCount).map(d=>d.trim());if(a+=u.length,n.length&&u.length){const d=u.slice(1).reduce((_,E,f)=>_+(s.separators[f]??"; ")+E,u[0]);n[n.length-1]+=s.whitespace+d}continue}n.push(i)}return n.join(`
`)},iu=e=>{var h,v,g,T,I,L,y,N,D,O,b,F,X,k;const t=WI(e).split(/\r?\n/u),n=[];for(let W=0;W<t.length;W+=1){let P=t[W];const B=P.trim(),G=ee(B);let H=((h=G[0])==null?void 0:h.text)==="if"||((v=G[0])==null?void 0:v.text)==="elseif",U=0,p=-1;for(const R of G)R.text==="("&&U++,R.text===")"&&(U--,U===0&&(p=R.end));if(H=H&&p>=0&&!B.slice(p).trim(),H){const R=t[W+1];R&&R.trim()&&!R.trim().startsWith("{")&&(P=`${P} ${R.trim()}`,W+=1)}(g=n.at(-1))!=null&&g.trim().endsWith("&&")||(T=n.at(-1))!=null&&T.trim().endsWith("||")?n[n.length-1]+=` ${P.trim()}`:n.push(P)}const r=[],a=[],i=new Map,o=new Map,l=[];let s=!1,u=!1,d=0,_=!1,E=!1,f;const A=(W,P=d)=>r.push(`${" ".repeat(4*Math.max(P,0))}${W}`);for(let W=0;W<n.length;W++){const P=n[W];let B=P;const G=B.trim();if(G==="//! zinc"||G==="--! zinc"){s=!0,u=!0;continue}if(s&&(G==="//! endzinc"||G==="--! endzinc")){for(;a.length;){const U=a.pop();d--,A(U==="function"?"endfunction":U==="method"?"endmethod":U==="anonymous"?"end":U==="library"?"endlibrary":U==="scope"?"endscope":U==="struct"?"endstruct":U==="module"?"endmodule":U==="while"?"endloop":"endif",d)}s=!1;continue}if(!s){r.push(P);continue}if(!G)continue;if(/^(?:(?:private|public)\s+)?constant\s+[\w$]+$/u.test(G)){f=G;continue}f&&!G.startsWith("//")&&(B=`${f} ${G}`,G.endsWith(";")&&(f=void 0));const H=mE(B);for(let U=0;U<H.length;U+=1){const R=H[U].trim();if(!R||R===";")continue;if(_&&!/^else\b/u.test(R)&&(A("endif",d),_=!1),R==="}"){const Q=o.get(a.length);Q&&(A(Q),o.delete(a.length));const ie=a.pop();if(d--,!ie){l.push(`Unexpected Zinc closing brace at line ${W+1}`);continue}const le=((I=H[U+1])==null?void 0:I.trim())??"";if(ie==="anonymous"){const ge=le.startsWith(")")?le.endsWith(";")?le.slice(0,-1):le:"";A(`end${ge}`,d),ge&&U++}else ie==="if"&&/^else\b/u.test(le)?_=!0:(A(ie==="function"?"endfunction":ie==="method"?"endmethod":ie==="library"?"endlibrary":ie==="scope"?"endscope":ie==="struct"?"endstruct":ie==="module"?"endmodule":ie==="while"?"endloop":"endif",d),ie==="while"&&E&&a.at(-1)==="inline-if"&&(a.pop(),d--,A("endif",d),E=!1));continue}if(R==="{"){(((L=r.at(-1))==null?void 0:L.trim())??"")==="else"&&a.push("if");continue}if(R==="else"){A("else"),d++,_=!1;continue}const M=R.endsWith("{")?R.slice(0,-1).trim():R;if(JI(M)&&((y=H[U+1])==null?void 0:y.trim())==="{"){A(Pn(M)),a.push("anonymous"),d++,U++;continue}const w=ee(M).filter(Q=>Q.kind==="word").map(Q=>Q.text),q=w.includes("function")?"function":w.includes("method")?"method":void 0;if(q){const Q=VI(M,q);if(!Q){l.push(`Unsupported Zinc function header at line ${W+1}`),A(M);continue}const ie=q==="function"&&a.at(-1)==="library"&&/^(?:private )?function onInit takes nothing returns nothing$/u.test(Q);if(ie){const le=i.get(d-1);if(le!==void 0){const ge=ee(r[le]),Ae=ge[ge.findIndex(ae=>ae.text==="library")+1];r[le]=r[le].slice(0,Ae.end)+" initializer onInit"+r[le].slice(Ae.end)}}A(ie?"private function onInit takes nothing returns nothing":Q),a.push(q),d++;continue}const V=H.some(Q=>Q.trim()==="{"),J=w.find(Q=>["library","scope","struct","module"].includes(Q));if(J&&(J!=="module"||V)){const Q=J;Q==="library"&&i.set(d,r.length);const ie=ee(M),le=ie.findIndex(ae=>ae.text===Q)+1;let ge=ii(ie,le)?M.slice(0,ie[le].end)+M.slice(ie[le+2].end):M;const Ae=ie.find((ae,de)=>de<le&&ae.text==="constant");Ae&&(ge=ge.slice(0,Ae.start)+ge.slice(Ae.end).trimStart()),A(ge),a.push(Q),d++;continue}if(w[0]==="module"&&!V){A(`implement ${w[1]??"Anonymous"}`);continue}if(w[0]==="else"&&!/^else\s+while\b/u.test(M)){A("else");const Q=M.slice(4).trim();Q&&A(Pn(Q),d+1),A("endif"),_=!1;continue}if(w[0]==="for"){const Q=M.indexOf("("),ie=Qo(M,Q),le=Q>=0&&ie>Q?M.slice(Q+1,ie).split(";").map(de=>de.trim()):[],ge=ie>0?M.slice(ie+1).trim():"";if(le.length!==3){l.push(`Unsupported Zinc for loop at line ${W+1}`),A(Nt(M));continue}const Ae=ee(le[0]),ae=Ae[0];A(ae&&Cc.has(ae.text)&&((N=Ae[1])==null?void 0:N.kind)==="word"?`local ${bn(ae.text)} ${Nt(le[0].slice(ae.end)).trim()}`:Pn(le[0])),A("loop"),A(`exitwhen not (${Nt(le[1])})`,d+1),d++,a.push("while"),ge?(A(Pn(ge),d),A(Pn(le[2]),d),d--,a.pop(),A("endloop",d)):o.set(a.length,Pn(le[2]));continue}const ne=(Q,ie)=>{const le=ie.indexOf("while",Q.length),ge=ie.indexOf("(",le),Ae=Qo(ie,ge);if(le<0||ge<0||Ae<0)return!1;const ae=Nt(ie.slice(ge+1,Ae));return A(Q==="else"?"else":`if ${Nt(ie.slice(Q.length,ie.indexOf("while",Q.length))).trim()} then`,Q==="else"?Math.max(d-1,0):d),Q!=="else"&&(a.push("inline-if"),d++),A("loop"),A(`exitwhen not (${ae})`,d+1),a.push("while"),d++,Q==="else"&&(E=!0),!0};if(w[0]==="if"||w[0]==="while"||w[0]==="static"&&w[1]==="if"){const Q=w[0]==="static"?"if":w[0],ie=M.indexOf("("),le=Qo(M,ie),ge=ie>=0&&le>ie?Nt(M.slice(ie+1,le)):"true",Ae=le>0?M.slice(le+1).trim():"";if(Q==="if"&&/^while\b/u.test(Ae)){ne("if",M);continue}if(Q==="while")A("loop"),A(`exitwhen not (${ge})`),a.push("while");else{const ae=w[0]==="static"&&ee(ge).some(({kind:de,text:Te})=>de==="word"&&Te.startsWith("LIBRARY_"));A(`${ae?"static ":""}if ${ge} then`),a.push("if")}d++,Ae&&(A(Pn(Ae),d),d--,a.pop(),Q==="if"?_=!0:A("endloop",d));continue}if(w[0]==="else"&&/^else\s+while\b/u.test(M)){ne("else",M);continue}if(a.at(-1)==="library"){const Q=ee(M).filter(Ae=>Ae.kind!=="comment"),ie=Q.findIndex(Ae=>!["private","public","constant"].includes(Ae.text)),le=Q[ie],ge=Q[ie+1];if(ie>=0&&(le==null?void 0:le.kind)==="word"&&(ge==null?void 0:ge.kind)==="word"){const Ae=Q.slice(0,ie).map(Re=>Re.text),ae=Ae.includes("public")?"public":"private",de=Ae.includes("constant")?" constant":"",Te=((D=ee(M).find(Re=>Re.kind==="comment"))==null?void 0:D.start)??M.length,Ga=qo(M.slice(le.end,Te)),wt=Ga.map(Re=>{const Rt=ee(Re).filter(Pr=>Pr.kind!=="comment"),Bn=Rt[0],go=Rt.find(Pr=>Pr.text==="=");return{declarator:Re,variable:Bn,assignment:go,isArray:ii(Rt,0)}});if(A("globals"),wt.length>1&&wt.every(({variable:Re,assignment:Rt,isArray:Bn})=>(Re==null?void 0:Re.kind)==="word"&&Rt&&!Bn))A(`${ae}${de} ${bn(le.text)} ${wt.map(({declarator:Re})=>Nt(Re)).join(", ")}`);else for(const Re of Ga){const Rt=ee(Re),Bn=ii(Rt,0)?`array ${Rt[0].text}${Re.slice(Rt[2].end)}`:Re;A(`${ae}${de} ${bn(le.text)} ${Nt(Bn)}`)}A("endglobals");continue}}const Ee=ee(M),$=((O=Ee[0])==null?void 0:O.text)==="constant"?1:0,te=Ee[$],re=te&&Cc.has(te.text)&&ii(Ee,$+1)?`${te.text} array ${Ee[$+1].text}${M.slice(Ee[$+3].end)}`:M.slice(((b=Ee[$])==null?void 0:b.start)??0);let Z=Nt(re);const Ge=ee(Z).filter(Q=>Q.kind!=="comment"),Le=Ge.filter(Q=>Q.kind==="word").map(Q=>Q.text),oe=a.includes("function")||a.includes("method")||a.includes("anonymous"),gt=oe&&((F=Ge[0])==null?void 0:F.kind)==="word"&&((X=Ge[1])==null?void 0:X.kind)==="word"&&!["return","call","set","if","else","for","while","local","implement"].includes(Le[0]),ba=gt&&!Z.startsWith("local ")?{name:Ge[1].start,assignment:((k=Ge.find(Q=>Q.text==="="))==null?void 0:k.start)??null}:void 0,Qn=["int","bool","real","integer","boolean"].includes(Le[0]??"")?Le[0]:void 0;if(Qn&&qo(Z.slice(Qn.length).trim()).length>1){for(const Q of qo(Z.slice(Qn.length).trim()))A(`${oe?"local ":""}${bn(Qn)} ${Q}`);continue}Ge.some(Q=>Q.kind==="operator"&&Q.text==="=")&&!gt&&!["local","set","return","call","if","while","for","constant","integer","boolean","real","int","bool"].includes(Le[0]??"")&&oe&&(Z=`set ${Z}`),gt&&!Z.startsWith("local ")&&(Z=`local ${bn(Le[0])} ${Z.slice(Le[0].length).trim()}`),oe&&Le[0]!=="return"&&zi(Ge)&&(Z=`call ${Z}`),Z.endsWith(";")&&(Z=Z.slice(0,-1).trimEnd()),ba&&(Z+=` //__VJASS2LUA_ZINC_LOCAL_COLUMNS_${encodeURIComponent(JSON.stringify(ba))}__`),A(Z)}}return s&&l.push("Unclosed Zinc block"),{code:r.join(`
`),diagnostics:l,changed:u}},ns=e=>{const{children:t}=Ji(au(iu(e).code));for(const n of["library","struct","scope"])for(const r of t){if(r.kind!==n)continue;const a=ee(r.header).filter(({kind:o})=>o!=="comment"),i=a[a.findIndex(({text:o})=>o===n)+1];if((i==null?void 0:i.kind)==="word")return i.text}},Mc=e=>{var r;const t=[],n=Ji(au(iu(e).code));for(const{header:a,kind:i}of n.children){if(i!=="library")continue;const o=a.match(/^\s*(?:private\s+|public\s+)?library\s+([A-Za-z_]\w*)(.*)$/i);if(!o)continue;const l=(r=o[2].match(/\b(?:requires|needs|uses)\s+(.+?)(?=\s+initializer\b|\s+onInit\b|$)/i))==null?void 0:r[1],s=[],u=[];if(l)for(const d of l.split(",")){const _=d.trim().match(/^(optional\s+)?([A-Za-z_]\w*)/i);if(!_)continue;const E=_[1]?u:s;E.includes(_[2])||E.push(_[2])}t.push({library:o[1],required:s,optional:u})}return t},KI=(e,t=[])=>{const n=e.flatMap(Mc),r=new Set([...n,...t.flatMap(Mc)].map(({library:o})=>o)),a=new Set,i=new Set;for(const o of n)o.required.forEach(l=>{r.has(l)||a.add(l)}),o.optional.forEach(l=>{r.has(l)||i.add(l)});return{missingRequired:[...a],skippedOptional:[...i]}},$I=new Map([["real","number"],["code","function"]]),Kt=e=>$I.get(e)??e,XI=e=>(e==null?void 0:e.kind)==="word",pE=e=>{switch(e){case"integer":case"real":return"__jarray(0)";case"boolean":return"__jarray(false)";case"string":return"__jarray('')";default:return"{}"}},kn=e=>ee(e).filter(t=>t.kind!=="comment"),QI=e=>{const t=[];let n=0,r=0;for(const a of kn(e))["(","[","{"].includes(a.text)&&r++,[")","]","}"].includes(a.text)&&r--,a.text===","&&r===0&&(t.push(e.slice(n,a.start).trim()),n=a.end);return t.push(e.slice(n).trim()),t.filter(Boolean)},qI=e=>{const t=ee(e).find(n=>n.kind==="comment");return t?e.slice(0,t.start).trimEnd():e.trimEnd()},Pc=(e,t)=>t.reduceRight((n,[r,a,i])=>n.slice(0,r)+i+n.slice(a),e),nt=(e,t=!1,n=!1,r=new Set)=>{var d;const a=e.trim(),i=ee(a).filter(_=>_.kind!=="comment"),o=[];for(const[_,E]of i.entries()){E.kind==="word"&&E.text==="null"&&o.push([E.start,E.end,"nil"]),E.kind==="word"&&E.text==="function"&&((d=i[_+1])==null?void 0:d.kind)==="word"&&o.push([E.start,i[_+1].start,""]);const f=gE(E);(f==null?void 0:f.length)===1&&o.push([E.start,E.end,String(f.charCodeAt(0))]),(f==null?void 0:f.length)===4&&o.push([E.start,E.end,`FourCC(${E.text})`]),E.kind==="operator"&&E.text==="!="&&o.push([E.start,E.end,"~="]),t&&E.kind==="operator"&&E.text==="/"&&o.push([E.start,E.end,"//"])}const l=Pc(a,o),s=ee(l).filter(_=>_.kind!=="comment"),u=[];for(let _=0;_<s.length;_++){const E=s[_];if(E.kind!=="operator"||E.text!=="+")continue;const f=s[_-1],A=s[_+1],h=(f==null?void 0:f.kind)==="string"||(A==null?void 0:A.kind)==="string"||(f==null?void 0:f.kind)==="word"&&r.has(f.text)||(A==null?void 0:A.kind)==="word"&&r.has(A.text);(n||h)&&u.push([E.start,E.end,".."])}return Pc(l,u).trim()},ZI=(e,t,n)=>{var l,s,u,d;const r=[],a=new Set,i=new Set,o=[];if(((l=e[t])==null?void 0:l.text)==="nothing")return{names:r,integers:a,strings:i,annotations:o};for(let _=t;_<n;){if(e[_].text===","){_++;continue}const E=(s=e[_])==null?void 0:s.text,f=((u=e[_+1])==null?void 0:u.text)==="array",A=(d=e[_+(f?2:1)])==null?void 0:d.text;if(!E||!A)break;r.push(A),E==="integer"&&a.add(A),E==="string"&&i.add(A),o.push({name:A,type:`${Kt(E)}${f?"[]":""}`}),_+=f?3:2}return{names:r,integers:a,strings:i,annotations:o}},Fc=e=>{const t=ee(e).find(n=>n.kind==="comment");return t?e.slice(0,t.start).trimEnd():e},eg=(e,t)=>{const n=new Map,r=[],a=e.map(o=>{var l;return(l=kn(o)[0])==null?void 0:l.text});let i;for(const[o,l]of a.entries()){if(!l)continue;const s=r.at(-1);s&&s.first===void 0&&(s.first=o),l==="loop"&&r.push({start:o}),l==="endloop"&&s&&(r.pop(),s.first!==void 0&&a[s.first]==="exitwhen"?n.set(s.start,{index:s.first,kind:"head",end:o}):!t&&i!==void 0&&a[i]==="exitwhen"&&n.set(s.start,{index:i,kind:"tail",end:o})),i=o}return n},tg=e=>{var n,r;const t=kn(e);if(((n=t[0])==null?void 0:n.text)==="not"&&((r=t[1])==null?void 0:r.text)==="("){let a=0;for(const[i,o]of t.entries())if(o.text==="("&&a++,o.text===")"&&--a===0){if(i===t.length-1)return e.slice(t[1].start);break}}return`not (${e})`},Dr=(e,t={})=>{var A,h,v,g,T,I,L,y,N,D,O;const n=" ".repeat(t.spacing??4),r=e.split(/\r\n|\n|\r/),a=eg(r,t.avoidRepeatUntil??!1),i=new Map([...a.values()].map(b=>[b.index,b])),o=new Map,l=[],s=new Set(t.integerNames),u=new Set(t.stringNames);let d=0,_="nothing",E=!1;const f=(b,F=d)=>l.push(n.repeat(Math.max(0,F))+b);for(const[b,F]of r.entries()){const X=Fc(F);let k=X.trimStart();const W=F.slice(F.indexOf(X)+X.length).trim();let P=kn(k);if(P.length===0){W?f("--"+W.slice(2)):l.length&&l.at(-1)!==""&&l.push("");continue}if(P[0].text==="static"&&((A=P[1])==null?void 0:A.text)==="if"&&(k=k.slice(P[1].start),P=kn(k)),P[0].text==="debug"&&P[1]){if(t.commentDebug!==!1){f("-- "+k);continue}k=k.slice(P[1].start),P=kn(k)}const B=P[0].text;if(B==="function"&&((h=P[1])==null?void 0:h.text)==="("){f(nt(k,!1,!1,u));continue}if(B==="function"||B==="native"&&t.deleteNatives===!1){const G=P.findIndex(R=>R.text==="takes"),H=P.findIndex(R=>R.text==="returns"),U=((v=P[1])==null?void 0:v.text)??"anonymous",p=ZI(P,G+1,H);if(_=((g=P[H+1])==null?void 0:g.text)??"nothing",p.integers.forEach(R=>s.add(R)),p.strings.forEach(R=>u.add(R)),t.useAlias){const R=p.annotations.map(({name:w,type:q})=>`${w}: ${q}`).join(", "),M=_==="nothing"?"":`:${Kt(_)}`;(R||M)&&f(`---@type fun(${R})${M}`,0)}else p.annotations.forEach(({name:R,type:M})=>f(`---@param ${R} ${M}`,0)),_!=="nothing"&&f(`---@return ${Kt(_)}`,0);if(B==="native"){f(`function ${U}(${p.names.join(", ")}) end -- native stub`,0),s.clear(),u.clear(),_="nothing";continue}f(`function ${U}(${p.names.join(", ")})`,0),d=1;continue}if(B==="endfunction"){d=0,f("end",0),s.clear(),u.clear(),_="nothing";continue}if(B==="globals"){E=!0;continue}if(B==="endglobals"){E=!1;continue}if(B==="native"){f("-- "+X);continue}if(B==="hook"&&P[1]&&P[2]){f(`vJass.hook('${P[1].text}', ${k.slice(P[2].start)})`);continue}if(!(B==="keyword"||((T=P[1])==null?void 0:T.text)==="keyword")){if(B==="type"&&((I=P[2])==null?void 0:I.text)==="extends"){f(`---@class ${P[1].text}: ${Kt(((L=P[3])==null?void 0:L.text)??"handle")}`);continue}if(E&&XI(P[0])){const G=B==="private"||B==="public"?B:void 0,H=G?1:0,U=((y=P[H])==null?void 0:y.text)==="constant",p=H+Number(U),R=(N=P[p])==null?void 0:N.text,M=((D=P[p+1])==null?void 0:D.text)==="array",w=P[p+(M?2:1)],q=w==null?void 0:w.text;if(q){const V=P.find(Z=>Z.text==="="),J=QI(qI(k.slice(w.start))).map(Z=>{const Ge=kn(Z),Le=Ge[0],oe=Ge.find(gt=>gt.text==="=");return{name:(Le==null?void 0:Le.kind)==="word"?Le.text:void 0,assignment:oe,value:oe?Z.slice(oe.end).trim():void 0}}),ne=J.flatMap(Z=>Z.name&&Z.assignment&&Z.value?[{...Z,name:Z.name,value:Z.value}]:[]);if(ne.length>1&&ne.length===J.length){ne.forEach(oe=>{R==="integer"&&s.add(oe.name),R==="string"&&u.add(oe.name)});const Z=`${G?"local ":""}${ne.map(oe=>oe.name).join(", ")}`,Ge=t.preserveAssignmentAlignment?" ".repeat(Math.max(1,((V==null?void 0:V.start)??w.start)-Z.length)):" ",Le=ne.map(oe=>nt(oe.value,R==="integer",R==="string",u));if(f(`${Z}${Ge}= ${Le.join(", ")}`,0),G==="public"&&t.publicPrefix)for(const oe of ne){const gt=t.publicPrefixExpression?`${t.publicPrefixExpression}${oe.name}'`:`'${t.publicPrefix}${oe.name}'`;f(U?`_G[${gt}] = ${oe.name}`:`GlobalRemap(${gt}, function() return ${oe.name} end, function(value) ${oe.name} = value end)`,0)}continue}R==="integer"&&s.add(q),R==="string"&&u.add(q);const Ee=!!V||M,$=V?nt(k.slice(V.end),R==="integer",R==="string",u):M?pE(R):"",te=`${G?"local ":""}${q}`,se=t.preserveAssignmentAlignment&&V?" ".repeat(Math.max(1,V.start-te.length)):" ",re=t.includeEmmy?` ---@type ${Kt(R)}${M?"[]":""}`:"";if(f(Ee||G?`${te}${Ee?`${se}= ${$}`:""}${re}`:re||"",0),G==="public"&&t.publicPrefix){const Z=t.publicPrefixExpression?`${t.publicPrefixExpression}${q}'`:`'${t.publicPrefix}${q}'`;f(U||M?`_G[${Z}] = ${q}`:`GlobalRemap(${Z}, function() return ${q} end, function(value) ${q} = value end)`,0)}continue}}if(B==="local"){const G=((O=P[1])==null?void 0:O.text)??"any",H=P[2],U=(H==null?void 0:H.text)??"value",p=P.find(te=>te.text==="="),R=(p==null?void 0:p.start)??-1,M=W.match(/__VJASS2LUA_ZINC_LOCAL_COLUMNS_(.+)__$/u),w=M?JSON.parse(decodeURIComponent(M[1])):void 0;G==="integer"&&s.add(U),G==="string"&&u.add(U);const q=t.preserveAssignmentAlignment?Math.max(5,((H==null?void 0:H.start)??6)-5-1):0,V=w&&t.preserveAssignmentAlignment?Math.max(3,w.name-5):void 0,J=V!==void 0?`local${" ".repeat(V)}${U}`:t.preserveAssignmentAlignment?`local ${" ".repeat(q)}${U}`:`local ${U}`,ne=(w==null?void 0:w.assignment)??R,Ee=t.preserveAssignmentAlignment&&p?" ".repeat(Math.max(1,ne-J.length)):" ",$=t.includeEmmy?` ---@type ${Kt(G)}`:"";f(`${J}${R>=0?`${Ee}= ${nt(k.slice(R+1),G==="integer",G==="string",u)}`:""}${$}`);continue}if(B==="set"||B==="call"){const G=B==="set"?P.find(U=>U.kind==="operator"&&U.text==="="):void 0,H=k.slice(B.length,G==null?void 0:G.start).trim();if(G){const U=nt(H),p=k.indexOf(H,B.length),R=t.preserveAssignmentAlignment?" ".repeat(Math.max(1,G.start-p-U.length)):" ";f(`${U}${R}= ${nt(k.slice(G.end),s.has(H),u.has(H),u)}`)}else f(nt(H,!1,!1,u));continue}if(B==="return"){const G=k.slice(6).trim();f(G?`return ${nt(G,_==="integer",_==="string",u)}`:"return");continue}if(B==="if"){const G=P.find(H=>H.kind==="word"&&H.text==="then");f(`if ${nt(k.slice(2,G==null?void 0:G.start),!1,!1,u)} then`),d++;continue}if(B==="elseif"){d--;const G=P.find(H=>H.kind==="word"&&H.text==="then");f(`elseif ${nt(k.slice(6,G==null?void 0:G.start),!1,!1,u)} then`),d++;continue}if(B==="else"){d--,f("else"),d++;continue}if(B==="endif"||B==="endloop"){d--;const G=B==="endloop"?o.get(b):void 0;f(G===void 0?"end":`until ${G}`);continue}if(B==="loop"){const G=a.get(b);if((G==null?void 0:G.kind)==="head"){const H=Fc(r[G.index]).trimStart(),U=nt(H.slice(8),!1,!1,u);f(`while ${tg(U)} do`)}else f((G==null?void 0:G.kind)==="tail"?"repeat":"while true do");d++;continue}if(B==="exitwhen"){const G=nt(k.slice(8),!1,!1,u),H=i.get(b);(H==null?void 0:H.kind)==="tail"&&o.set(H.end,G),H||f(`if ${G} then break end`);continue}f(nt(k,!1,!1,u))}}for(;l.at(-1)==="";)l.pop();return l.join(`
`)},ng=e=>{const t=new Set(["library","endlibrary","scope","endscope","struct","endstruct","module","endmodule","//!","textmacro","zinc"]);return!e.includes("//!")&&!ee(e).some(n=>n.kind==="word"&&t.has(n.text))},rg=new Set(["zinc","textmacro"]),rn=e=>ee(e).filter(t=>t.kind==="word"||t.kind==="other").map(t=>t.text),Qe=(e,t,n)=>e.split(`
`).map(r=>r.trim()?n.repeat(t)+r:r).join(`
`),sa=(e,t,n)=>ee(e).filter(a=>a.kind==="word"&&a.text===t).map(a=>[a.start,a.end,n]).reduceRight((a,[i,o,l])=>a.slice(0,i)+l+a.slice(o),e),ag=new Set(["and","or","not","if","elseif","exitwhen","return","set","call"]),ig=(e,t,n,r)=>{var o,l,s,u,d,_,E,f,A;if(!t.receiver)return e;const a=ee(e).filter(h=>h.kind!=="comment"),i=[];for(let h=0;h<a.length;h++){const v=a[h];if(v.kind!=="word")continue;const g=a[h-1],T=((o=a[h+1])==null?void 0:o.text)==="(";if((g==null?void 0:g.text)==="."||(g==null?void 0:g.text)===":"){const I=a[h-2];if(!(I&&(I.kind==="word"&&!ag.has(I.text)||I.text===")"||I.text==="]"))&&g.text==="."){const N=((l=t.staticFields)==null?void 0:l.has(v.text))||T&&((s=t.staticMethods)==null?void 0:s.has(v.text))||!n?t.receiver:"self",D=N==="self"&&T?":":".";i.push([g.start,g.end,`${N}${D}`])}else g.text==="."&&(I==null?void 0:I.text)==="self"&&n&&T&&((u=t.instanceMethods)!=null&&u.has(v.text))&&((d=a[h-3])==null?void 0:d.text)!=="."&&i.push([g.start,g.end,":"]);continue}r.has(v.text)||((_=t.staticFields)!=null&&_.has(v.text)||T&&((E=t.staticMethods)!=null&&E.has(v.text))?i.push([v.start,v.start,`${t.receiver}.`]):n&&T&&((f=t.instanceMethods)!=null&&f.has(v.text))?i.push([v.start,v.start,"self:"]):n&&((A=t.fields)!=null&&A.has(v.text))&&i.push([v.start,v.start,"self."]))}return i.reduceRight((h,[v,g,T])=>h.slice(0,v)+T+h.slice(g),e)},hE=e=>{const t=ee(e).filter(s=>s.kind!=="comment").map(s=>s.text),n=t.indexOf("function"),r=t.indexOf("method"),a=n>=0?n:r,i=a>=0?t[a+1]:void 0,o=t.indexOf("takes"),l=t.indexOf("returns");if(!(!i||o<0||l<0))return{name:i==="operator"?t.slice(a+2,o).join(""):i,isOperator:i==="operator",parameters:t.slice(o+1,l),returnType:t[l+1]??"nothing",isPrivate:t.slice(0,a).includes("private"),isPublic:t.slice(0,a).includes("public")}},SE=e=>{const t=rn(e),n=t.findIndex(s=>s==="library"||s==="scope"),r=t[n+1]??"Anonymous",a=t.indexOf("initializer"),i=t.findIndex((s,u)=>u>n&&["requires","needs","uses"].includes(s)),o=a>=0?t[a+1]:void 0,l=[];if(i>=0){const s=t.slice(i+1).filter(u=>u!==",");for(let u=0;u<s.length;u++){const d=s[u]==="optional",_=d?s[++u]:s[u];_&&l.push({name:_,optional:d})}}return{name:r,initializer:o,requirements:l}},og=e=>{const t=[];for(let n=0;n<e.length;){if(e[n]===","){n++;continue}const r=e[n],a=e[n+1]==="array",i=e[n+(a?2:1)];if(!r||!i||r==="nothing")break;t.push({name:i,type:`${Kt(r)}${a?"[]":""}`}),n+=a?3:2}return t},Uc=new Set(["call","debug","else","elseif","end","endif","endloop","exitwhen","if","local","loop","return","set","then","while"]),LE=e=>{var s,u;const t=ee(e).filter(d=>d.kind!=="comment"),n=t.filter(d=>d.kind==="word").map(d=>d.text);if(t.length<2||Uc.has(n[0]??"")||n.includes("function")||n.includes("method"))return;let r=0;for(;["constant","private","public","readonly","static","stub"].includes(n[r]??"");)r++;const a=n[r];if(!a||Uc.has(a)||a==="keyword")return;const i=n[r+1]==="array",o=n[r+(i?2:1)];if(!a||!o||!/^[A-Za-z_$][\w$]*$/u.test(o)||((s=t[r+(i?2:1)])==null?void 0:s.text)!==o)return;const l=t.find(d=>d.kind==="operator"&&d.text==="=");return{name:o,isPrivate:n.slice(0,r).includes("private"),isStatic:n.slice(0,r).includes("static"),type:`${Kt(a)}${i?"[]":""}`,value:l?nt(e.slice(l.end,(u=t.at(-1))==null?void 0:u.end)):i?pE(a):"",hasInitializer:!!l||i,assignmentColumn:(l==null?void 0:l.start)??0}},bc=(e,t,n)=>{const r=" ".repeat(n.spacing??4);return e.split(/\r?\n/u).map(a=>{var s,u,d,_;const i=a.trim();if(!i)return"";const o=rn(i);if(o[1]==="keyword"||o[0]==="keyword")return"";if(o[0]==="implement"){const E=o[o[1]==="optional"?2:1];if(!E)return"";const f=(s=t.resolveModule)==null?void 0:s.call(t,E,t.moduleScope??"");if(!f)return o[1]==="optional"?"":`${r.repeat(t.indent)}vJass.implement('${E}', ${t.scopePrefix??"''"}, ${t.receiver})`;if((u=t.expandingModules)!=null&&u.has(f.node))return(d=t.diagnostics)==null||d.push(`Circular module implementation involving ${E}`),"";const A=`'${f.scope?f.scope+"_":""}'`,h=`${r.repeat(t.indent)}vJass.implement('${E}', ${A}, ${t.receiver})`;return!t.expandingModules&&f.program===t.owner&&f.scope===(t.moduleScope??"")&&f.node.location.end<=(t.classStart??0)?h:`${RE(f.program,f.node,{...t,moduleScope:f.scope,scopePrefix:A,expandingModules:new Set([...t.expandingModules??[],f.node])},n)}
${h}`}const l=LE(i);if(l&&t.receiver){if(!l.hasInitializer)return`${r.repeat(t.indent)}---@field ${l.name} ${l.type}`;const E=sa(l.value,"thistype",t.receiver),f=sa(l.type,"thistype",t.receiver),A=(_=t.privateFields)!=null&&_.has(l.name)?`local ${l.name}`:`${t.receiver}.${l.name}`,h=n.preserveAssignmentAlignment?" ".repeat(Math.max(1,l.assignmentColumn-A.length)):" ";return`${r.repeat(t.indent)}${A}${h}= ${E} ---@type ${f}`}return Qe(Dr(i,n),t.indent,r)}).join(`
`)},RE=(e,t,n,r)=>{var X;const a=" ".repeat(r.spacing??4),i=rn(t.header),o=i.includes("module")?"module":"struct",l=i.indexOf(o),s=i[l+1]??"Anonymous",u=i.slice(0,l).find(k=>k==="public"||k==="private")??"",d=i.indexOf("extends"),_=d>=0&&i[d+1]!=="array"?i[d+1]:"",E=new Map,f=new Set,A=new Map,h=k=>{k.split(/\r?\n/u).forEach(W=>{const P=LE(W.trim());if(P){const B=o==="module"&&P.isPrivate?A:E;B.set(P.name,P.type),P.isStatic&&B===E&&f.add(P.name)}})};let v=t.bodyLocation.start;for(const k of t.children)h(e.source.slice(v,k.location.start)),v=k.location.end;h(e.source.slice(v,t.bodyLocation.end));const g=new Map,T=new Set,I=new Set;for(const k of t.children){const W=rn(k.header),P=W.indexOf("method");if(P<0)continue;const B=W.slice(0,P),G=B.includes("static");if(W[P+1]==="operator"){const H=(X=hE(k.header))==null?void 0:X.name;if(H&&!H.startsWith("[")){const U=H.endsWith("=")?H.slice(0,-1):H;E.set(U,"any"),G&&f.add(U)}continue}o==="module"&&B.includes("private")?g.set(W[P+1],G):G?I.add(W[P+1]):T.add(W[P+1])}const L={...n,owner:e,classStart:t.location.start,indent:n.indent+1,className:s,classKind:o,receiver:o==="module"?"thistype":s,instanceMethods:T,staticMethods:I,staticFields:f,fields:E,privateFields:A,privateMethods:g},y=[];let N=t.bodyLocation.start;for(const k of t.children){const W=e.source.slice(N,k.location.start);W.trim()&&y.push(bc(W,L,r));const P=NE(e,k,L,r);P&&y.push(P),N=k.location.end}const D=e.source.slice(N,t.bodyLocation.end);D.trim()&&y.push(bc(D,L,r));const O=y.filter(Boolean).join(`
`);if(o==="module"){const k=n.moduleScope??"";return Qe([`vJass.module('${s}', '${u}', ${n.scopePrefix??"''"}, function(private, thistype)`,...yE(t.body,k).map(W=>a+W),O,"end)"].join(`
`),n.indent,a)}const b=`${u==="private"?"local ":""}${s} = Struct(${_}) ---@class ${s}${_?` : ${_}`:""}`,F=u==="public"&&n.publicPrefix?`${a.repeat(n.indent)}_G[SCOPE_PREFIX .. '${s}'] = ${s}`:"";return[Qe(b,n.indent,a),F,O].filter(Boolean).join(`
`)},yE=(e,t,n=!1)=>{const r=new Set(ee(e).filter(a=>a.kind==="word").map(a=>a.text));return[["SCOPE_PREFIX","_"],["SCOPE_PRIVATE","__"]].flatMap(([a,i])=>r.has(a)||a==="SCOPE_PREFIX"&&n?[`local ${a} = '${t?t+i:""}' ---@type string`]:[])},lg=(e,t,n)=>{const r=" ".repeat(n.spacing??4),a=rn(e.header),i=a.includes("function"),o=i?a[a.indexOf("interface")+1]??"Anonymous":a.at(-1)??"Anonymous",l=e.body.trim();return Qe(i?`---@class ${o}:function --`:[`local ${o} = vJass.interface(true) ---@class ${o}`,l?`--[[${l}]]`:""].filter(Boolean).join(`
`),t.indent,r)},sg=(e,t,n)=>{var k,W,P,B,G,H,U,p;const r=hE(e.header);if(!r)return;const a=" ".repeat(n.spacing??4),i=R=>t.receiver?sa(R,"thistype",t.receiver):R,o=og(r.parameters).map(({name:R,type:M})=>({name:R,type:i(M)})),l=i(Kt(r.returnType)),s=rn(e.header),u=e.kind==="method"||!!(t.classKind&&s.includes("method")),d=s.indexOf("method"),_=d>=0&&s.slice(0,d).includes("static"),E=u&&(!_||r.isOperator),f=E?[{name:"self",type:t.receiver??"thistype"},...o]:o,A=n.useAlias?`---@type fun(${f.map(({name:R,type:M})=>`${R}: ${M}`).join(", ")})${r.returnType==="nothing"?"":`:${l}`}`:[...f.map(({name:R,type:M})=>`---@param ${R} ${M}`),...r.returnType==="nothing"?[]:[`---@return ${l}`]].join(`
`),h=n.exportPublicApis!==!1,v=h&&!u&&r.isPublic&&t.publicPrefix?`${t.publicPrefix}${r.name}`:void 0,g=h&&u&&r.isPublic&&t.publicPrefix&&t.className?`${t.className}_${r.name}`:void 0,T=u&&((k=t.privateMethods)==null?void 0:k.has(r.name)),I=T||!u&&(r.isPrivate||r.isPublic&&t.publicPrefix)?"local function":"function",L=u&&t.className&&!T?`${t.receiver}${_?".":":"}${r.name}`:r.name,y=new Set([...o.map(({name:R})=>R),...e.body.split(/\r?\n/u).flatMap(R=>{const M=ee(R).filter(w=>w.kind==="word").map(w=>w.text);return M[0]==="local"&&M[2]?[M[2]]:[]})]),N=ig(E?sa(e.body,"this","self"):e.body,t,E,y),D=[...t.fields??new Map].filter(([,R])=>R==="integer").map(([R])=>{var M;return`${(M=t.staticFields)!=null&&M.has(R)?t.receiver:"self"}.${R}`}),O=[...t.fields??new Map].filter(([,R])=>R==="string").map(([R])=>{var M;return`${(M=t.staticFields)!=null&&M.has(R)?t.receiver:"self"}.${R}`});let b=t.receiver?sa(N,"thistype",t.receiver):N;if((W=t.privateFields)!=null&&W.size||(P=t.privateMethods)!=null&&P.size){const R=ee(b);for(let M=R.length-1;M>=0;M--){const w=R[M];if(w.kind!=="word")continue;const q=(B=R[M-1])==null?void 0:B.text,V=q==="."||q===":",J=V?R[M-2]:void 0;if(V&&(J==null?void 0:J.text)!=="self"&&(J==null?void 0:J.text)!=="thistype"||!V&&y.has(w.text))continue;const ne=(G=t.privateMethods)==null?void 0:G.get(w.text);if(ne===!1&&((H=R[M+1])==null?void 0:H.text)==="("&&(J||!_)){const Ee=R[M+1],$=((U=R[M+2])==null?void 0:U.text)===")"?"self":"self, ";b=b.slice(0,Ee.end)+$+b.slice(Ee.end)}J&&((p=t.privateFields)!=null&&p.has(w.text)||ne!==void 0)&&(b=b.slice(0,J.start)+b.slice(w.start))}}const F=Qe(Dr(b,{...n,integerNames:D,stringNames:O}),1,a);if(r.isOperator&&t.receiver){const R=r.name.endsWith("="),M=f.map(({name:ne})=>ne).join(", "),w=r.name==="[]"||r.name==="[]=",q=R?"_setindex":"_getindex",V=R?"_operatorset":"_operatorget",J=w?`rawset(${t.receiver}, '${q}', function(${M})`:`${t.receiver}:${V}('${R?r.name.slice(0,-1):r.name}', function(${M})`;return Qe([A,J,F,"end)"].filter(Boolean).join(`
`),t.indent,a)}const X=[A,`${I} ${L}(${(T?f:o).map(({name:R})=>R).join(", ")})`,F,"end",T&&_&&r.name==="onInit"?"private.onInit = onInit":"",v?`_G[SCOPE_PREFIX .. '${r.name}'] = ${r.name}`:"",g?`_G[SCOPE_PREFIX .. '${g}'] = ${t.receiver}.${r.name}`:""].filter(Boolean).join(`
`);return Qe(X,t.indent,a)},vE=(e,t,n,r,a=e.source.length,i=0)=>{const o=" ".repeat(r.spacing??4),l=[];let s=i;for(const d of t){const _=e.source.slice(s,d.location.start);_.trim()&&l.push(Qe(Dr(_,r),n.indent,o));const E=NE(e,d,n,r);E&&l.push(E),s=d.location.end}const u=e.source.slice(s,a);return u.trim()&&l.push(Qe(Dr(u,r),n.indent,o)),l.filter(Boolean).join(`
`).trimEnd()},NE=(e,t,n,r)=>{var i;const a=" ".repeat(r.spacing??4);if(t.kind==="function"||t.kind==="method")return sg(t,n,r);if(t.kind==="globals"){const o=Dr(`globals
${t.body}
endglobals`,{...r,publicPrefix:n.publicPrefix,publicPrefixExpression:n.publicPrefix?"SCOPE_PREFIX .. '":void 0});return Qe(o,n.indent,a)}if(t.kind==="library"||t.kind==="scope"){const o=SE(t.header),l=`${n.qualifiedPrefix??""}${o.name}`,s=`${l}${rn(t.header)[0]==="public"?"_":"__"}`,u=o.requirements.map(I=>`${a}Require${I.optional?".optional":""} '${I.name}'`),d=[`OnInit(${t.kind==="library"?`'${o.name}', `:""}function()`,...u],_=`LIBRARY_${o.name}`;t.kind==="library"&&((i=r.referencedLibraryFlags)!=null&&i.has(_))&&d.push(`${a}${_} = true`);const E=t.children.filter(({kind:I})=>["library","scope","module","novjass"].includes(I));let f=t.bodyLocation.start;const A=E.map(({location:I})=>{const L=e.source.slice(f,I.start);return f=I.end,L}).concat(e.source.slice(f,t.bodyLocation.end)).join(`
`),h=ee(A).filter(I=>I.kind!=="comment"),v=h.some((I,L)=>{if(I.kind!=="word"||I.text!=="public")return!1;const y=h.slice(L+1,L+4).find(N=>["function","method","struct","module"].includes(N.text));return(y==null?void 0:y.text)==="struct"||(y==null?void 0:y.text)==="module"||r.exportPublicApis!==!1&&((y==null?void 0:y.text)==="function"||(y==null?void 0:y.text)==="method")||!y});d.push(...yE(A,l,v).map(I=>a+I));const g=vE(e,t.children,{...n,indent:n.indent+1,scopePrefix:`'${l}_'`,moduleScope:l,qualifiedPrefix:s,publicPrefix:`${l}_`},r,t.bodyLocation.end,t.bodyLocation.start),T=o.initializer?`Require('Init vJass ${t.kind==="library"?"Libraries":"Scopes"}'); ${o.initializer}()`:"";return[Qe(d.join(`
`),n.indent,a),g,Qe(T,n.indent+1,a),Qe("end)",n.indent,a)].filter(I=>I.trim()).join(`
`)}if(t.kind==="struct"||t.kind==="module")return RE(e,t,n,r);if(t.kind==="interface")return lg(t,n,r);if(t.kind==="novjass"){const o=e.source.slice(t.location.start,t.location.end).split(`
`);return Qe(o.map(l=>"-- "+l.trimEnd()).join(`
`),n.indent,a)}},ug=e=>{const t=n=>rg.has(n.kind)?!1:n.children.every(t);return e.children.every(t)},cg=(e,t={})=>{const n=new Map,r=new Map;function a(i,o,l="",s=""){for(const u of o)if(u.kind==="library"||u.kind==="scope"){const d=l+SE(u.header).name;a(i,u.children,d+(rn(u.header)[0]==="public"?"_":"__"),d)}else if(u.kind==="module"){const d=rn(u.header),_=d.indexOf("module"),E=d[_+1],f={program:i,node:u,scope:s};d.slice(0,_).includes("private")?r.set(`${s}:${E}`,f):n.set(E,f)}}for(const i of e)a(i,i.children);return i=>{const o=[...i.diagnostics];return{code:vE(i,i.children,{indent:0,diagnostics:o,resolveModule:(s,u)=>r.get(`${u}:${s}`)??n.get(s)},t),diagnostics:o}}},Zo=e=>{const t=e.trim();if(t.startsWith("//!")||t.startsWith("--!"))return t.slice(3).trim().split(/\s+/u).filter(Boolean)},dg=e=>e.split(",").map(t=>t.trim()).filter(Boolean),_g=e=>{if(!e.trim())return[];const t=[],n=ee(e);let r=0,a=0;for(const i of n)i.kind==="other"&&(["(","[","{"].includes(i.text)&&a++,[")","]","}"].includes(i.text)&&a--,!(i.text!==","||a!==0)&&(t.push(e.slice(r,i.start).trim()),r=i.end));return t.push(e.slice(r).trim()),t.map(i=>{const[o,l]=ee(i);if((o==null?void 0:o.kind)!=="string"||l||!i.startsWith('"')||!i.endsWith('"'))return i;let s="";for(let u=1;u<i.length-1;u++)i[u]==="\\"&&(i[u+1]==='"'||i[u+1]==="\\")&&u++,s+=i[u];return s})},Eg=(e,t,n)=>(t.forEach((r,a)=>{const i=n[a]??"";e=e.split(`$${r}$`).join(i),e=e.split(`$${r}`).join(i)}),e),Tg=e=>{const t=new Map;function n(a,i){const o=a.split(/\r?\n/u),l=[];for(let s=0;s<o.length;s++){const u=Zo(o[s]);if(!u||u[0]!=="textmacro"){l.push(o[s]);continue}const d=u[1];if(!d){i.push(`Textmacro without a name at line ${s+1}`);continue}const _=u.indexOf("takes"),E=_>=0?dg(u.slice(_+1).join(" ")):[],f=[];let A=!1;for(s++;s<o.length;s++){const h=Zo(o[s]);if((h==null?void 0:h[0])==="endtextmacro"){A=!0;break}f.push(o[s])}A||i.push(`Unclosed textmacro ${d} at line ${s+1}`),t.set(d,{arguments:E,body:f.join(`
`)})}return l}return e.map(a=>{const i=[];return{remaining:n(a,i),diagnostics:i}}).map(({remaining:a,diagnostics:i})=>{let o=a.join(`
`);for(let l=0;l<16;l++){let s=!1;if(o=o.split(/\r?\n/u).map(u=>{const d=Zo(u);if(!d||d[0]!=="runtextmacro")return u;let _=u.trim().slice(3).trim().slice(12).trim();const E=_.startsWith("optional ");E&&(_=_.slice(9).trim());const f=_.search(/[\s(]/u),A=_.slice(0,f>=0?f:_.length),h=u.indexOf("("),v=u.lastIndexOf(")"),g=h>=0&&v>h?u.slice(h+1,v):"";if(!A)return u;const T=t.get(A);if(!T){E||i.push(`Unresolved textmacro ${A}`);const y=u.slice(0,u.length-u.trimStart().length),N=g.trim()?`, ${g.trim()}`:"";return`${y}call vJass.runtextmacro("${A}"${N})`}s=!0;const I=_g(g),L=u.slice(0,u.length-u.trimStart().length);return Eg(T.body,T.arguments,I).split(`
`).map(y=>y.trim()?L+y:y).join(`
`)}).join(`
`),!s)break}return{code:o,diagnostics:i}})},fg=(e,t)=>e.slice(0,t).split(`
`).length,DE=(e,t,n)=>e.split(/\r?\n/u).map((r,a)=>({line:r,lineNumber:fg(n,t)+a})),Ig=e=>ee(e).filter(t=>t.kind==="word").map(t=>t.text),gg=new Set(["return","if","elseif","exitwhen","while","for","set","local"]),Ag=e=>{var r,a,i;const t=[];let n=!1;for(const[o,l]of e.split(/\r?\n/u).entries()){const s=l.trim();if((s==="//! novjass"||s==="--! novjass")&&(n=!0),(s==="//! endnovjass"||s==="--! endnovjass")&&(n=!1),n)continue;const u=o+1,d=ee(l).filter(f=>f.kind!=="comment"),_=((r=d[0])==null?void 0:r.text)==="debug"?d.slice(1):d,E=(a=_[0])==null?void 0:a.text;E==="call"&&!zi(_.slice(1))?t.push(`JASS 'call' must be followed by a function call at line ${u}`):E&&!gg.has(E)&&zi(_)&&t.push(`JASS function calls must use 'call' at line ${u}`);for(const f of _){if(f.kind!=="string"||!f.text.startsWith("'"))continue;const A=(i=gE(f))==null?void 0:i.length;A!==1&&A!==4&&t.push(`JASS character literals must contain exactly 1 or 4 ASCII characters at line ${u}`)}}return t},mg=(e,t)=>{var r;const n=[];for(const{line:a,lineNumber:i}of DE(e.body,e.bodyLocation.start,t)){const o=a.trim();if(!o||o.startsWith("//"))continue;const l=ee(o).filter(f=>f.kind!=="comment"),s=((r=l[0])==null?void 0:r.text)==="debug"?l.slice(1):l,d=s.filter(f=>f.kind==="word").map(f=>f.text)[0];if(!d)continue;s.some(f=>f.kind==="operator"&&f.text==="=")&&!new Set(["set","local","if","elseif","while","for","return"]).has(d)&&!["function","method"].includes(d)&&n.push(`JASS assignments must use 'set' at line ${i}`)}return n},pg=e=>{const t=Ag(e.source),n=(r,a)=>{if(r.kind==="globals"&&!a)for(const{line:i,lineNumber:o}of DE(r.body,r.bodyLocation.start,e.source)){const l=Ig(i.trim());(l[0]==="private"||l[0]==="public")&&t.push(`'${l[0]}' globals are only valid inside a library or scope at line ${o}`)}(r.kind==="function"||r.kind==="method")&&r.body&&t.push(...mg(r,e.source)),r.children.forEach(i=>n(i,r))};return e.children.forEach(r=>n(r)),t},hg=(e,t)=>{let n=0,r=!0;const a=()=>{const s=e[n++];if(s==="not"){const u=a();return u===void 0?void 0:!u}if(s==="("){const u=o(!1);return e[n++]!==")"&&(r=!1),u}if(s==="true"||s==="false")return s==="true";if(s!=null&&s.startsWith("LIBRARY_"))return t.has(s.slice(8));(!s||!/^\w+$/u.test(s))&&(r=!1)},i=()=>{const s=a(),u=e[n];if(u!=="=="&&u!=="!=")return s;n++;const d=a();if(!(s===void 0||d===void 0))return u==="=="?s===d:s!==d},o=s=>{let u=s?i():o(!0);const d=s?"and":"or";for(;e[n]===d;){n++;const _=s?i():o(!0);s?u=u===!1||_===!1?!1:u===!0&&_===!0?!0:void 0:u=u===!0||_===!0?!0:u===!1&&_===!1?!1:void 0}return u},l=o(!1);return r&&n===e.length?l:void 0},Sg=(e,t)=>{var o;const n=e.split(/\r?\n/u),r=n.map(l=>ee(l).filter(s=>s.kind!=="comment").map(({text:s})=>s)),a=[...n],i=[];for(const[l,s]of r.entries()){const[u,d]=s;if(u==="if"||u==="static"&&d==="if")i.push({start:l,branches:[l],isStatic:u==="static"});else if(u==="else"||u==="elseif")(o=i.at(-1))==null||o.branches.push(l);else if(u==="endif"){const _=i.pop();if(!(_!=null&&_.isStatic))continue;const E=_.branches.map((h,v)=>{const g=r[h];return g[0]==="else"?[]:g.slice(v===0?2:1,-1)});if(!E.some(h=>h.some(v=>v.startsWith("LIBRARY_"))))continue;let f=-1,A=!1;for(const[h,v]of E.entries()){const g=r[_.branches[h]][0]==="else"?!0:hg(v,t);if(g===void 0){A=!0;break}if(g){f=h;break}}if(A){a[_.start]=a[_.start].replace(/^(\s*)static\s+/u,"$1");continue}for(const[h,v]of _.branches.entries()){if(a[v]="",h===f)continue;const g=_.branches[h+1]??l;for(let T=v+1;T<g;T++)n[T].trim()&&(a[T]=n[T].replace(/^(\s*)/u,"$1// "))}a[l]=""}}return a.join(`
`)};var Wi={exports:{}};Wi.exports;(function(e,t){(function(n,r,a){var i=t&&!t.nodeType&&t,o=e&&!e.nodeType&&e,l=i&&o&&typeof Ro=="object"&&Ro,s=o&&o.exports===i&&i;l&&(l.global===l||l.window===l||l.self===l)&&(n=l),a(i&&o?s?o.exports:i:n[r]={})})(Ro,"luaparse",function(n){n.version="0.3.1";var r,a,i,o,l,s=n.defaultOptions={wait:!1,comments:!0,scope:!1,locations:!1,ranges:!1,onCreateNode:null,onCreateScope:null,onDestroyScope:null,onLocalDeclaration:null,luaVersion:"5.1",encodingMode:"none"};function u(c,m){return m=m||0,c<128?String.fromCharCode(c):c<2048?String.fromCharCode(m|192|c>>6,m|128|c&63):c<65536?String.fromCharCode(m|224|c>>12,m|128|c>>6&63,m|128|c&63):c<1114112?String.fromCharCode(m|240|c>>18,m|128|c>>12&63,m|128|c>>6&63,m|128|c&63):null}function d(c,m){for(var C=c.toString(16);C.length<m;)C="0"+C;return C}function _(c){return function(m){var C=c.exec(m);if(!C)return m;B(null,N.invalidCodeUnit,d(C[0].charCodeAt(0),4).toUpperCase())}}var E={"pseudo-latin1":{fixup:_(/[^\x00-\xff]/),encodeByte:function(c){return c===null?"":String.fromCharCode(c)},encodeUTF8:function(c){return u(c)}},"x-user-defined":{fixup:_(/[^\x00-\x7f\uf780-\uf7ff]/),encodeByte:function(c){return c===null?"":c>=128?String.fromCharCode(c|63232):String.fromCharCode(c)},encodeUTF8:function(c){return u(c,63232)}},none:{discardStrings:!0,fixup:function(c){return c},encodeByte:function(c){return""},encodeUTF8:function(c){return""}}},f=1,A=2,h=4,v=8,g=16,T=32,I=64,L=128,y=256;n.tokenTypes={EOF:f,StringLiteral:A,Keyword:h,Identifier:v,NumericLiteral:g,Punctuator:T,BooleanLiteral:I,NilLiteral:L,VarargLiteral:y};var N=n.errors={unexpected:"unexpected %1 '%2' near '%3'",unexpectedEOF:"unexpected symbol near '<eof>'",expected:"'%1' expected near '%2'",expectedToken:"%1 expected near '%2'",unfinishedString:"unfinished string near '%1'",malformedNumber:"malformed number near '%1'",decimalEscapeTooLarge:"decimal escape too large near '%1'",invalidEscape:"invalid escape sequence near '%1'",hexadecimalDigitExpected:"hexadecimal digit expected near '%1'",braceExpected:"missing '%1' near '%2'",tooLargeCodepoint:"UTF-8 value too large near '%1'",unfinishedLongString:"unfinished long string (starting at line %1) near '%2'",unfinishedLongComment:"unfinished long comment (starting at line %1) near '%2'",ambiguousSyntax:"ambiguous syntax (function call x new statement) near '%1'",noLoopToBreak:"no loop to break near '%1'",labelAlreadyDefined:"label '%1' already defined on line %2",labelNotVisible:"no visible label '%1' for <goto>",gotoJumpInLocalScope:"<goto %1> jumps into the scope of local '%2'",cannotUseVararg:"cannot use '...' outside a vararg function near '%1'",invalidCodeUnit:"code unit U+%1 is not allowed in the current encoding mode"},D=n.ast={labelStatement:function(c){return{type:"LabelStatement",label:c}},breakStatement:function(){return{type:"BreakStatement"}},gotoStatement:function(c){return{type:"GotoStatement",label:c}},returnStatement:function(c){return{type:"ReturnStatement",arguments:c}},ifStatement:function(c){return{type:"IfStatement",clauses:c}},ifClause:function(c,m){return{type:"IfClause",condition:c,body:m}},elseifClause:function(c,m){return{type:"ElseifClause",condition:c,body:m}},elseClause:function(c){return{type:"ElseClause",body:c}},whileStatement:function(c,m){return{type:"WhileStatement",condition:c,body:m}},doStatement:function(c){return{type:"DoStatement",body:c}},repeatStatement:function(c,m){return{type:"RepeatStatement",condition:c,body:m}},localStatement:function(c,m){return{type:"LocalStatement",variables:c,init:m}},assignmentStatement:function(c,m){return{type:"AssignmentStatement",variables:c,init:m}},callStatement:function(c){return{type:"CallStatement",expression:c}},functionStatement:function(c,m,C,x){return{type:"FunctionDeclaration",identifier:c,isLocal:C,parameters:m,body:x}},forNumericStatement:function(c,m,C,x,z){return{type:"ForNumericStatement",variable:c,start:m,end:C,step:x,body:z}},forGenericStatement:function(c,m,C){return{type:"ForGenericStatement",variables:c,iterators:m,body:C}},chunk:function(c){return{type:"Chunk",body:c}},identifier:function(c){return{type:"Identifier",name:c}},literal:function(c,m,C){return c=c===A?"StringLiteral":c===g?"NumericLiteral":c===I?"BooleanLiteral":c===L?"NilLiteral":"VarargLiteral",{type:c,value:m,raw:C}},tableKey:function(c,m){return{type:"TableKey",key:c,value:m}},tableKeyString:function(c,m){return{type:"TableKeyString",key:c,value:m}},tableValue:function(c){return{type:"TableValue",value:c}},tableConstructorExpression:function(c){return{type:"TableConstructorExpression",fields:c}},binaryExpression:function(c,m,C){var x=c==="and"||c==="or"?"LogicalExpression":"BinaryExpression";return{type:x,operator:c,left:m,right:C}},unaryExpression:function(c,m){return{type:"UnaryExpression",operator:c,argument:m}},memberExpression:function(c,m,C){return{type:"MemberExpression",indexer:m,identifier:C,base:c}},indexExpression:function(c,m){return{type:"IndexExpression",base:c,index:m}},callExpression:function(c,m){return{type:"CallExpression",base:c,arguments:m}},tableCallExpression:function(c,m){return{type:"TableCallExpression",base:c,arguments:m}},stringCallExpression:function(c,m){return{type:"StringCallExpression",base:c,argument:m}},comment:function(c,m){return{type:"Comment",value:c,raw:m}}};function O(c){if(xe){var m=st.pop();m.complete(),m.bless(c)}return a.onCreateNode&&a.onCreateNode(c),c}var b=Array.prototype.slice,F=function(c,m){for(var C=0,x=c.length;C<x;++C)if(c[C]===m)return C;return-1};Array.prototype.indexOf&&(F=function(c,m){return c.indexOf(m)});function X(c,m,C){for(var x=0,z=c.length;x<z;++x)if(c[x][m]===C)return x;return-1}function k(c){var m=b.call(arguments,1);return c=c.replace(/%(\d)/g,function(C,x){return""+m[x-1]||""}),c}var W=function(c){for(var m=b.call(arguments,1),C,x,z=0,ce=m.length;z<ce;++z){C=m[z];for(x in C)Object.prototype.hasOwnProperty.call(C,x)&&(c[x]=C[x])}return c};Object.assign&&(W=Object.assign),n.SyntaxError=SyntaxError;function P(c){return Object.create?Object.create(c,{line:{writable:!0,value:c.line},index:{writable:!0,value:c.index},column:{writable:!0,value:c.column}}):c}function B(c){var m=k.apply(null,b.call(arguments,1)),C,x;throw c===null||typeof c.line>"u"?(x=p-ne+1,C=P(new SyntaxError(k("[%1:%2] %3",J,x,m))),C.index=p,C.line=J,C.column=x):(x=c.range[0]-c.lineStart,C=P(new SyntaxError(k("[%1:%2] %3",c.line,x,m))),C.line=c.line,C.index=c.range[0],C.column=x),C}function G(c){var m=r.slice(c.range[0],c.range[1]);return m||c.value}function H(c,m){B(m,N.expectedToken,c,G(m))}function U(c){var m=G(w);if(typeof c.type<"u"){var C;switch(c.type){case A:C="string";break;case h:C="keyword";break;case v:C="identifier";break;case g:C="number";break;case T:C="symbol";break;case I:C="boolean";break;case L:return B(c,N.unexpected,"symbol","nil",m);case f:return B(c,N.unexpectedEOF)}return B(c,N.unexpected,C,G(c),m)}return B(c,N.unexpected,"symbol",c,m)}var p,R,M,w,q,V,J,ne;n.lex=Ee;function Ee(){for(te();r.charCodeAt(p)===45&&r.charCodeAt(p+1)===45;)ge(),te();if(p>=i)return{type:f,value:"<eof>",line:J,lineStart:ne,range:[p,p]};var c=r.charCodeAt(p),m=r.charCodeAt(p+1);if(V=p,Rt(c))return se();switch(c){case 39:case 34:return Ge();case 48:case 49:case 50:case 51:case 52:case 53:case 54:case 55:case 56:case 57:return oe();case 46:return Ht(m)?oe():m===46?r.charCodeAt(p+2)===46?Z():re(".."):re(".");case 61:return re(m===61?"==":"=");case 62:return o.bitwiseOperators&&m===62?re(">>"):re(m===61?">=":">");case 60:return o.bitwiseOperators&&m===60?re("<<"):re(m===61?"<=":"<");case 126:if(m===61)return re("~=");if(!o.bitwiseOperators)break;return re("~");case 58:return o.labels&&m===58?re("::"):re(":");case 91:return m===91||m===61?Le():re("[");case 47:return o.integerDivision&&m===47?re("//"):re("/");case 38:case 124:if(!o.bitwiseOperators)break;case 42:case 94:case 37:case 44:case 123:case 125:case 93:case 40:case 41:case 59:case 35:case 45:case 43:return re(r.charAt(p))}return U(r.charAt(p))}function $(){var c=r.charCodeAt(p),m=r.charCodeAt(p+1);return wt(c)?(c===10&&m===13&&++p,c===13&&m===10&&++p,++J,ne=++p,!0):!1}function te(){for(;p<i;){var c=r.charCodeAt(p);if(Ga(c))++p;else if(!$())break}}function se(){for(var c,m;Bn(r.charCodeAt(++p)););return c=l.fixup(r.slice(V,p)),go(c)?m=h:c==="true"||c==="false"?(m=I,c=c==="true"):c==="nil"?(m=L,c=null):m=v,{type:m,value:c,line:J,lineStart:ne,range:[V,p]}}function re(c){return p+=c.length,{type:T,value:c,line:J,lineStart:ne,range:[V,p]}}function Z(){return p+=3,{type:y,value:"...",line:J,lineStart:ne,range:[V,p]}}function Ge(){for(var c=r.charCodeAt(p++),m=J,C=ne,x=p,z=l.discardStrings?null:"",ce;ce=r.charCodeAt(p++),c!==ce;)if((p>i||wt(ce))&&(z+=r.slice(x,p-1),B(null,N.unfinishedString,r.slice(V,p-1))),ce===92){if(!l.discardStrings){var fe=r.slice(x,p-1);z+=l.fixup(fe)}var Pe=le();l.discardStrings||(z+=Pe),x=p}return l.discardStrings||(z+=l.encodeByte(null),z+=l.fixup(r.slice(x,p-1))),{type:A,value:z,line:m,lineStart:C,lastLine:J,lastLineStart:ne,range:[V,p]}}function Le(){var c=J,m=ne,C=Ae(!1);return C===!1&&B(R,N.expected,"[",G(R)),{type:A,value:l.discardStrings?null:l.fixup(C),line:c,lineStart:m,lastLine:J,lastLineStart:ne,range:[V,p]}}function oe(){var c=r.charAt(p),m=r.charAt(p+1),C=c==="0"&&"xX".indexOf(m||null)>=0?Qn():Q(),x=gt(),z=ba();return z&&(x||C.hasFractionPart)&&B(null,N.malformedNumber,r.slice(V,p)),{type:g,value:C.value,line:J,lineStart:ne,range:[V,p]}}function gt(){if(o.imaginaryNumbers)return"iI".indexOf(r.charAt(p)||null)>=0?(++p,!0):!1}function ba(){if(o.integerSuffixes){if("uU".indexOf(r.charAt(p)||null)>=0)if(++p,"lL".indexOf(r.charAt(p)||null)>=0){if(++p,"lL".indexOf(r.charAt(p)||null)>=0)return++p,"ULL";B(null,N.malformedNumber,r.slice(V,p))}else B(null,N.malformedNumber,r.slice(V,p));else if("lL".indexOf(r.charAt(p)||null)>=0){if(++p,"lL".indexOf(r.charAt(p)||null)>=0)return++p,"LL";B(null,N.malformedNumber,r.slice(V,p))}}}function Qn(){var c=0,m=1,C=1,x,z,ce,fe;for(fe=p+=2,Re(r.charCodeAt(p))||B(null,N.malformedNumber,r.slice(V,p));Re(r.charCodeAt(p));)++p;x=parseInt(r.slice(fe,p),16);var Pe=!1;if(r.charAt(p)==="."){for(Pe=!0,z=++p;Re(r.charCodeAt(p));)++p;c=r.slice(z,p),c=z===p?0:parseInt(c,16)/Math.pow(16,p-z)}var wa=!1;if("pP".indexOf(r.charAt(p)||null)>=0){for(wa=!0,++p,"+-".indexOf(r.charAt(p)||null)>=0&&(C=r.charAt(p++)==="+"?1:-1),ce=p,Ht(r.charCodeAt(p))||B(null,N.malformedNumber,r.slice(V,p));Ht(r.charCodeAt(p));)++p;m=r.slice(ce,p),m=Math.pow(2,m*C)}return{value:(x+c)*m,hasFractionPart:Pe||wa}}function Q(){for(;Ht(r.charCodeAt(p));)++p;var c=!1;if(r.charAt(p)===".")for(c=!0,++p;Ht(r.charCodeAt(p));)++p;var m=!1;if("eE".indexOf(r.charAt(p)||null)>=0)for(m=!0,++p,"+-".indexOf(r.charAt(p)||null)>=0&&++p,Ht(r.charCodeAt(p))||B(null,N.malformedNumber,r.slice(V,p));Ht(r.charCodeAt(p));)++p;return{value:parseFloat(r.slice(V,p)),hasFractionPart:c||m}}function ie(){var c=p++;for(r.charAt(p++)!=="{"&&B(null,N.braceExpected,"{","\\"+r.slice(c,p)),Re(r.charCodeAt(p))||B(null,N.hexadecimalDigitExpected,"\\"+r.slice(c,p));r.charCodeAt(p)===48;)++p;for(var m=p;Re(r.charCodeAt(p));)++p,p-m>6&&B(null,N.tooLargeCodepoint,"\\"+r.slice(c,p));var C=r.charAt(p++);C!=="}"&&(C==='"'||C==="'"?B(null,N.braceExpected,"}","\\"+r.slice(c,p--)):B(null,N.hexadecimalDigitExpected,"\\"+r.slice(c,p)));var x=parseInt(r.slice(m,p-1)||"0",16),z="\\"+r.slice(c,p);return x>1114111&&B(null,N.tooLargeCodepoint,z),l.encodeUTF8(x,z)}function le(){var c=p;switch(r.charAt(p)){case"a":return++p,"\x07";case"n":return++p,`
`;case"r":return++p,"\r";case"t":return++p,"	";case"v":return++p,"\v";case"b":return++p,"\b";case"f":return++p,"\f";case"\r":case`
`:return $(),`
`;case"0":case"1":case"2":case"3":case"4":case"5":case"6":case"7":case"8":case"9":for(;Ht(r.charCodeAt(p))&&p-c<3;)++p;var m=r.slice(c,p),C=parseInt(m,10);return C>255&&B(null,N.decimalEscapeTooLarge,"\\"+C),l.encodeByte(C,"\\"+m);case"z":if(o.skipWhitespaceEscape)return++p,te(),"";break;case"x":if(o.hexEscapes){if(Re(r.charCodeAt(p+1))&&Re(r.charCodeAt(p+2)))return p+=3,l.encodeByte(parseInt(r.slice(c+1,p),16),"\\"+r.slice(c,p));B(null,N.hexadecimalDigitExpected,"\\"+r.slice(c,p+2))}break;case"u":if(o.unicodeEscapes)return ie();break;case"\\":case'"':case"'":return r.charAt(p++)}return o.strictEscapes&&B(null,N.invalidEscape,"\\"+r.slice(c,p+1)),r.charAt(p++)}function ge(){V=p,p+=2;var c=r.charAt(p),m="",C=!1,x=p,z=ne,ce=J;if(c==="["&&(m=Ae(!0),m===!1?m=c:C=!0),!C){for(;p<i&&!wt(r.charCodeAt(p));)++p;a.comments&&(m=r.slice(x,p))}if(a.comments){var fe=D.comment(m,r.slice(V,p));a.locations&&(fe.loc={start:{line:ce,column:V-z},end:{line:J,column:p-ne}}),a.ranges&&(fe.range=[V,p]),a.onCreateNode&&a.onCreateNode(fe),q.push(fe)}}function Ae(c){var m=0,C="",x=!1,z,ce,fe=J;for(++p;r.charAt(p+m)==="=";)++m;if(r.charAt(p+m)!=="[")return!1;for(p+=m+1,wt(r.charCodeAt(p))&&$(),ce=p;p<i;){for(;wt(r.charCodeAt(p));)$();if(z=r.charAt(p++),z==="]"){x=!0;for(var Pe=0;Pe<m;++Pe)r.charAt(p+Pe)!=="="&&(x=!1);r.charAt(p+m)!=="]"&&(x=!1)}if(x)return C+=r.slice(ce,p-1),p+=m+1,C}B(null,c?N.unfinishedLongComment:N.unfinishedLongString,fe,"<eof>")}function ae(){M=R,R=w,w=Ee()}function de(c){return c===R.value?(ae(),!0):!1}function Te(c){c===R.value?ae():B(R,N.expected,c,G(R))}function Ga(c){return c===9||c===32||c===11||c===12}function wt(c){return c===10||c===13}function Ht(c){return c>=48&&c<=57}function Re(c){return c>=48&&c<=57||c>=97&&c<=102||c>=65&&c<=70}function Rt(c){return!!(c>=65&&c<=90||c>=97&&c<=122||c===95||o.extendedIdentifiers&&c>=128)}function Bn(c){return!!(c>=65&&c<=90||c>=97&&c<=122||c===95||c>=48&&c<=57||o.extendedIdentifiers&&c>=128)}function go(c){switch(c.length){case 2:return c==="do"||c==="if"||c==="in"||c==="or";case 3:return c==="and"||c==="end"||c==="for"||c==="not";case 4:return c==="else"||c==="then"?!0:o.labels&&!o.contextualGoto?c==="goto":!1;case 5:return c==="break"||c==="local"||c==="until"||c==="while";case 6:return c==="elseif"||c==="repeat"||c==="return";case 8:return c==="function"}return!1}function Pr(c){return T===c.type?"#-~".indexOf(c.value)>=0:h===c.type?c.value==="not":!1}function $E(c){if(f===c.type)return!0;if(h!==c.type)return!1;switch(c.value){case"else":case"elseif":case"end":case"until":return!0;default:return!1}}var Mn,qn,xa;function yt(){var c=Mn[qn++].slice();Mn.push(c),a.onCreateScope&&a.onCreateScope()}function Ft(){Mn.pop(),--qn,a.onDestroyScope&&a.onDestroyScope()}function Ao(c){a.onLocalDeclaration&&a.onLocalDeclaration(c),F(Mn[qn],c)===-1&&Mn[qn].push(c)}function Fr(c){Ao(c.name),Ur(c,!0)}function Ur(c,m){!m&&X(xa,"name",c.name)===-1&&xa.push(c),c.isLocal=m}function mo(c){return F(Mn[qn],c)!==-1}var st=[],xe;function jt(){return new Ya(R)}function Ya(c){a.locations&&(this.loc={start:{line:c.line,column:c.range[0]-c.lineStart},end:{line:0,column:0}}),a.ranges&&(this.range=[c.range[0],0])}Ya.prototype.complete=function(){a.locations&&(this.loc.end.line=M.lastLine||M.line,this.loc.end.column=M.range[1]-(M.lastLineStart||M.lineStart)),a.ranges&&(this.range[1]=M.range[1])},Ya.prototype.bless=function(c){if(this.loc){var m=this.loc;c.loc={start:{line:m.start.line,column:m.start.column},end:{line:m.end.line,column:m.end.column}}}this.range&&(c.range=[this.range[0],this.range[1]])};function Zn(){xe&&st.push(jt())}function tt(c){xe&&st.push(c)}function zt(){this.scopes=[],this.pendingGotos=[]}zt.prototype.isInLoop=function(){for(var c=this.scopes.length;c-- >0;)if(this.scopes[c].isLoop)return!0;return!1},zt.prototype.pushScope=function(c){var m={labels:{},locals:[],deferredGotos:[],isLoop:!!c};this.scopes.push(m)},zt.prototype.popScope=function(){for(var c=0;c<this.pendingGotos.length;++c){var m=this.pendingGotos[c];m.maxDepth>=this.scopes.length&&--m.maxDepth<=0&&B(m.token,N.labelNotVisible,m.target)}this.scopes.pop()},zt.prototype.addGoto=function(c,m){for(var C=[],x=0;x<this.scopes.length;++x){var z=this.scopes[x];if(C.push(z.locals.length),Object.prototype.hasOwnProperty.call(z.labels,c))return}this.pendingGotos.push({maxDepth:this.scopes.length,target:c,token:m,localCounts:C})},zt.prototype.addLabel=function(c,m){var C=this.currentScope();if(Object.prototype.hasOwnProperty.call(C.labels,c))B(m,N.labelAlreadyDefined,c,C.labels[c].line);else{for(var x=[],z=0;z<this.pendingGotos.length;++z){var ce=this.pendingGotos[z];if(ce.maxDepth>=this.scopes.length&&ce.target===c){ce.localCounts[this.scopes.length-1]<C.locals.length&&C.deferredGotos.push(ce);continue}x.push(ce)}this.pendingGotos=x}C.labels[c]={localCount:C.locals.length,line:m.line}},zt.prototype.addLocal=function(c,m){this.currentScope().locals.push({name:c,token:m})},zt.prototype.currentScope=function(){return this.scopes[this.scopes.length-1]},zt.prototype.raiseDeferredErrors=function(){for(var c=this.currentScope(),m=c.deferredGotos,C=0;C<m.length;++C){var x=m[C];B(x.token,N.gotoJumpInLocalScope,x.target,c.locals[x.localCounts[this.scopes.length-1]].name)}};function on(){this.level=0,this.loopLevels=[]}on.prototype.isInLoop=function(){return!!this.loopLevels.length},on.prototype.pushScope=function(c){++this.level,c&&this.loopLevels.push(this.level)},on.prototype.popScope=function(){var c=this.loopLevels,m=c.length;m&&c[m-1]===this.level&&c.pop(),--this.level},on.prototype.addGoto=on.prototype.addLabel=function(){throw new Error("This should never happen")},on.prototype.addLocal=on.prototype.raiseDeferredErrors=function(){};function _u(){return o.labels?new zt:new on}function XE(){ae(),Zn(),a.scope&&yt();var c=_u();c.allowVararg=!0,c.pushScope();var m=Ut(c);return c.popScope(),a.scope&&Ft(),f!==R.type&&U(R),xe&&!m.length&&(M=R),O(D.chunk(m))}function Ut(c){for(var m=[],C;!$E(R);){if(R.value==="return"||!o.relaxedBreak&&R.value==="break"){m.push(Eu(c));break}C=Eu(c),de(";"),C&&m.push(C)}return m}function Eu(c){if(Zn(),T===R.type&&de("::"))return QE(c);if(o.emptyStatement&&de(";")){xe&&st.pop();return}if(c.raiseDeferredErrors(),h===R.type)switch(R.value){case"local":return ae(),iT(c);case"if":return ae(),rT(c);case"return":return ae(),nT(c);case"function":ae();var m=lT();return po(m);case"while":return ae(),eT(c);case"for":return ae(),aT(c);case"repeat":return ae(),tT(c);case"break":return ae(),c.isInLoop()||B(R,N.noLoopToBreak,R.value),qE();case"do":return ae(),ZE(c);case"goto":return ae(),Tu(c)}return o.contextualGoto&&R.type===v&&R.value==="goto"&&w.type===v&&w.value!=="goto"?(ae(),Tu(c)):(xe&&st.pop(),oT(c))}function QE(c){var m=R,C=$e();return a.scope&&(Ao("::"+m.value+"::"),Ur(C,!0)),Te("::"),c.addLabel(m.value,m),O(D.labelStatement(C))}function qE(){return O(D.breakStatement())}function Tu(c){var m=R.value,C=M,x=$e();return c.addGoto(m,C),O(D.gotoStatement(x))}function ZE(c){a.scope&&yt(),c.pushScope();var m=Ut(c);return c.popScope(),a.scope&&Ft(),Te("end"),O(D.doStatement(m))}function eT(c){var m=Me(c);Te("do"),a.scope&&yt(),c.pushScope(!0);var C=Ut(c);return c.popScope(),a.scope&&Ft(),Te("end"),O(D.whileStatement(m,C))}function tT(c){a.scope&&yt(),c.pushScope(!0);var m=Ut(c);Te("until"),c.raiseDeferredErrors();var C=Me(c);return c.popScope(),a.scope&&Ft(),O(D.repeatStatement(C,m))}function nT(c){var m=[];if(R.value!=="end"){var C=ka(c);for(C!=null&&m.push(C);de(",");)C=Me(c),m.push(C);de(";")}return O(D.returnStatement(m))}function rT(c){var m=[],C,x,z;for(xe&&(z=st[st.length-1],st.push(z)),C=Me(c),Te("then"),a.scope&&yt(),c.pushScope(),x=Ut(c),c.popScope(),a.scope&&Ft(),m.push(O(D.ifClause(C,x))),xe&&(z=jt());de("elseif");)tt(z),C=Me(c),Te("then"),a.scope&&yt(),c.pushScope(),x=Ut(c),c.popScope(),a.scope&&Ft(),m.push(O(D.elseifClause(C,x))),xe&&(z=jt());return de("else")&&(xe&&(z=new Ya(M),st.push(z)),a.scope&&yt(),c.pushScope(),x=Ut(c),c.popScope(),a.scope&&Ft(),m.push(O(D.elseClause(x)))),Te("end"),O(D.ifStatement(m))}function aT(c){var m=$e(),C;if(a.scope&&(yt(),Fr(m)),de("=")){var x=Me(c);Te(",");var z=Me(c),ce=de(",")?Me(c):null;return Te("do"),c.pushScope(!0),C=Ut(c),c.popScope(),Te("end"),a.scope&&Ft(),O(D.forNumericStatement(m,x,z,ce,C))}else{for(var fe=[m];de(",");)m=$e(),a.scope&&Fr(m),fe.push(m);Te("in");var Pe=[];do{var wa=Me(c);Pe.push(wa)}while(de(","));return Te("do"),c.pushScope(!0),C=Ut(c),c.popScope(),Te("end"),a.scope&&Ft(),O(D.forGenericStatement(fe,Pe,C))}}function iT(c){var m,C=M;if(v===R.type){var x=[],z=[];do m=$e(),x.push(m),c.addLocal(m.name,C);while(de(","));if(de("="))do{var ce=Me(c);z.push(ce)}while(de(","));if(a.scope)for(var fe=0,Pe=x.length;fe<Pe;++fe)Fr(x[fe]);return O(D.localStatement(x,z))}if(de("function"))return m=$e(),c.addLocal(m.name,C),a.scope&&(Fr(m),yt()),po(m,!0);H("<name>",R)}function oT(c){var m,C,x,z,ce,fe=[];xe&&(C=jt());do{if(xe&&(m=jt()),v===R.type)ce=R.value,z=$e(),a.scope&&Ur(z,mo(ce)),x=!0;else if(R.value==="(")ae(),z=Me(c),Te(")"),x=!1;else return U(R);e:for(;;){switch(A===R.type?'"':R.value){case".":case"[":x=!0;break;case":":case"(":case"{":case'"':x=null;break;default:break e}z=Iu(z,m,c)}if(fe.push(z),R.value!==",")break;if(!x)return U(R);ae()}while(!0);if(fe.length===1&&x===null)return tt(m),O(D.callStatement(fe[0]));if(!x)return U(R);Te("=");var Pe=[];do Pe.push(Me(c));while(de(","));return tt(C),O(D.assignmentStatement(fe,Pe))}function $e(){Zn();var c=R.value;return v!==R.type&&H("<name>",R),ae(),O(D.identifier(c))}function po(c,m){var C=_u();C.pushScope();var x=[];if(Te("("),!de(")"))for(;;){if(v===R.type){var z=$e();if(a.scope&&Fr(z),x.push(z),de(","))continue}else y===R.type?(C.allowVararg=!0,x.push(Lo(C))):H("<name> or '...'",R);Te(")");break}var ce=Ut(C);return C.popScope(),Te("end"),a.scope&&Ft(),m=m||!1,O(D.functionStatement(c,x,m,ce))}function lT(){var c,m,C;for(xe&&(C=jt()),c=$e(),a.scope&&(Ur(c,mo(c.name)),yt());de(".");)tt(C),m=$e(),c=O(D.memberExpression(c,".",m));return de(":")&&(tt(C),m=$e(),c=O(D.memberExpression(c,":",m)),a.scope&&Ao("self")),c}function fu(c){for(var m=[],C,x;;){if(Zn(),T===R.type&&de("["))C=Me(c),Te("]"),Te("="),x=Me(c),m.push(O(D.tableKey(C,x)));else if(v===R.type)w.value==="="?(C=$e(),ae(),x=Me(c),m.push(O(D.tableKeyString(C,x)))):(x=Me(c),m.push(O(D.tableValue(x))));else{if((x=ka(c))==null){st.pop();break}m.push(O(D.tableValue(x)))}if(",;".indexOf(R.value)>=0){ae();continue}break}return Te("}"),O(D.tableConstructorExpression(m))}function ka(c){var m=ho(0,c);return m}function Me(c){var m=ka(c);if(m==null)H("<expression>",R);else return m}function sT(c){var m=c.charCodeAt(0),C=c.length;if(C===1)switch(m){case 94:return 12;case 42:case 47:case 37:return 10;case 43:case 45:return 9;case 38:return 6;case 126:return 5;case 124:return 4;case 60:case 62:return 3}else if(C===2)switch(m){case 47:return 10;case 46:return 8;case 60:case 62:return c==="<<"||c===">>"?7:3;case 61:case 126:return 3;case 111:return 1}else if(m===97&&c==="and")return 2;return 0}function ho(c,m){var C=R.value,x,z;if(xe&&(z=jt()),Pr(R)){Zn(),ae();var ce=ho(10,m);ce==null&&H("<expression>",R),x=O(D.unaryExpression(C,ce))}if(x==null&&(x=Lo(m),x==null&&(x=uT(m))),x==null)return null;for(var fe;C=R.value,fe=T===R.type||h===R.type?sT(C):0,!(fe===0||fe<=c);){(C==="^"||C==="..")&&--fe,ae();var Pe=ho(fe,m);Pe==null&&H("<expression>",R),xe&&st.push(z),x=O(D.binaryExpression(C,x,Pe))}return x}function Iu(c,m,C){var x,z;if(T===R.type)switch(R.value){case"[":return tt(m),ae(),x=Me(C),Te("]"),O(D.indexExpression(c,x));case".":return tt(m),ae(),z=$e(),O(D.memberExpression(c,".",z));case":":return tt(m),ae(),z=$e(),c=O(D.memberExpression(c,":",z)),tt(m),So(c,C);case"(":case"{":return tt(m),So(c,C)}else if(A===R.type)return tt(m),So(c,C);return null}function uT(c){var m,C,x;if(xe&&(x=jt()),v===R.type)C=R.value,m=$e(),a.scope&&Ur(m,mo(C));else if(de("("))m=Me(c),Te(")");else return null;for(;;){var z=Iu(m,x,c);if(z===null)break;m=z}return m}function So(c,m){if(T===R.type)switch(R.value){case"(":o.emptyStatement||R.line!==M.line&&B(null,N.ambiguousSyntax,R.value),ae();var C=[],x=ka(m);for(x!=null&&C.push(x);de(",");)x=Me(m),C.push(x);return Te(")"),O(D.callExpression(c,C));case"{":Zn(),ae();var z=fu(m);return O(D.tableCallExpression(c,z))}else if(A===R.type)return O(D.stringCallExpression(c,Lo(m)));H("function arguments",R)}function Lo(c){var m=A|g|I|L|y,C=R.value,x=R.type,z;if(xe&&(z=jt()),x===y&&!c.allowVararg&&B(R,N.cannotUseVararg,R.value),x&m){tt(z);var ce=r.slice(R.range[0],R.range[1]);return ae(),O(D.literal(x,C,ce))}else{if(h===x&&C==="function")return tt(z),ae(),a.scope&&yt(),po(null);if(de("{"))return tt(z),fu(c)}}n.parse=cT;var gu={"5.1":{},"5.2":{labels:!0,emptyStatement:!0,hexEscapes:!0,skipWhitespaceEscape:!0,strictEscapes:!0,relaxedBreak:!0},"5.3":{labels:!0,emptyStatement:!0,hexEscapes:!0,skipWhitespaceEscape:!0,strictEscapes:!0,unicodeEscapes:!0,bitwiseOperators:!0,integerDivision:!0,relaxedBreak:!0},LuaJIT:{labels:!0,contextualGoto:!0,hexEscapes:!0,skipWhitespaceEscape:!0,strictEscapes:!0,unicodeEscapes:!0,imaginaryNumbers:!0,integerSuffixes:!0}};function cT(c,m){if(typeof m>"u"&&typeof c=="object"&&(m=c,c=void 0),m||(m={}),r=c||"",a=W({},s,m),p=0,J=1,ne=0,i=r.length,Mn=[[]],qn=0,xa=[],st=[],!Object.prototype.hasOwnProperty.call(gu,a.luaVersion))throw new Error(k("Lua version '%1' not supported",a.luaVersion));if(o=W({},gu[a.luaVersion]),a.extendedIdentifiers!==void 0&&(o.extendedIdentifiers=!!a.extendedIdentifiers),!Object.prototype.hasOwnProperty.call(E,a.encodingMode))throw new Error(k("Encoding mode '%1' not supported",a.encodingMode));return l=E[a.encodingMode],a.comments&&(q=[]),a.wait?n:mu()}n.write=Au;function Au(c){return r+=String(c),i=r.length,n}n.end=mu;function mu(c){typeof c<"u"&&Au(c),r&&r.substr(0,2)==="#!"&&(r=r.replace(/^.*/,function(C){return C.replace(/./g," ")})),i=r.length,xe=a.locations||a.ranges,w=Ee();var m=XE();if(a.comments&&(m.comments=q),a.scope&&(m.globals=xa),st.length>0)throw new Error("Location tracking failed. This is most likely a bug in luaparse");return m}})})(Wi,Wi.exports);var Lg=Wi.exports;const OE=nd(Lg),Gc=e=>{try{return OE.parse(e,{luaVersion:"5.3"}),[]}catch(t){const n=t;return[`Lua syntax error at line ${n.line??1}: ${n.message??"unexpected token"}`]}},CE=(e,t={},n=[])=>{const r=Tg([...e,...n]).map(d=>{const _=iu(d.code);return{code:au(_.code),diagnostics:[...d.diagnostics,..._.diagnostics]}}),a=new Set,i=r.map(({code:d})=>Ji(d));for(const d of i)for(const _ of d.children){if(_.kind!=="library")continue;const E=ee(_.header).filter(h=>h.kind!=="comment"),f=E.findIndex(({text:h})=>h==="library"),A=E[f+1];(A==null?void 0:A.kind)==="word"&&a.add(A.text)}const o=r.map(({code:d})=>Sg(d,a)),l=new Set(o.flatMap(d=>ee(d).filter(({kind:_,text:E})=>_==="word"&&E.startsWith("LIBRARY_")).map(({text:_})=>_))),s=o.map((d,_)=>d===r[_].code?i[_]:Ji(d)),u=cg(s,{...t,referencedLibraryFlags:l});return e.map((d,_)=>{const E=s[_],f=E.source;if(E.diagnostics.unshift(...r[_].diagnostics),E.diagnostics.push(...pg(E)),!ug(E)&&E.diagnostics.length===0&&E.diagnostics.push("Unsupported source construct; conversion was not applied."),E.diagnostics.length)return{code:d,processor:"unsupported",diagnostics:E.diagnostics,fatalDiagnostics:E.diagnostics};if(E.children.some(({kind:v})=>["library","scope","globals","function","method","struct","module","interface","novjass"].includes(v))){const v=u(E);if(v.diagnostics.length>E.diagnostics.length)return{code:d,processor:"unsupported",diagnostics:v.diagnostics,fatalDiagnostics:v.diagnostics};const g=Bc(v.code),T=Gc(g);return{code:g,processor:"ast",diagnostics:[...v.diagnostics,...T],fatalDiagnostics:T}}if(!ng(f)){const v=["Unsupported source construct; conversion was not applied."];return{code:d,processor:"unsupported",diagnostics:v,fatalDiagnostics:v}}const A=Bc(Dr(f,t)),h=Gc(A);return{code:A,processor:"line",diagnostics:h,fatalDiagnostics:h}})},Rg=(e,t={},n=[])=>CE([e],t,n)[0],BE="--Conversion by vJass2Lua",Qr=e=>e.trimEnd().split(`
`).at(-1)===BE,yg=(e,{spacing:t,config:n},r=[])=>CE(e,{spacing:t,useAlias:n.useAlias,commentDebug:n.commentDebug,deleteNatives:n.deleteNatives,avoidRepeatUntil:n.avoidRepeatUntil,exportPublicApis:n.exportPublicApis,preserveAssignmentAlignment:n.preserveAssignmentAlignment,includeEmmy:n.includeEmmy},r).map(a=>{var i;return(i=a.fatalDiagnostics)!=null&&i.length?a:{...a,code:vg(a.code,n)}}),vg=(e,t)=>{let n=e;return(t.deleteComments||t.includeEmmy===!1)&&(n=ee(n,"lua").filter(r=>r.kind!=="comment"?!1:r.text.startsWith("---@")?t.includeEmmy===!1:t.deleteComments).reduceRight((r,{start:a,end:i})=>{for(;r[a-1]===" "||r[a-1]==="	";)a--;return r.slice(0,a)+r.slice(i)},n)),t.shouldDeleteLineBreaks&&(n=n.split(`
`).filter(r=>r.trim()).join(`
`)),t.includeWatermark!==!1&&(n+=`
`+BE),n},rs=e=>[...new Set((e??[]).flatMap(t=>[...t.matchAll(/line\s+(\d+)/gi)].map(n=>Number(n[1]))))],Ng=(e,t)=>(e==null?void 0:e.replace(/\r\n?/gu,`
`))===t.replace(/\r\n?/gu,`
`),Dg=()=>{const[e,t]=Y.useState(4),[n,r]=Y.useState(bI),[a,i]=Y.useState(""),[o,l]=Y.useState("jass"),[s,u]=Y.useState([{id:"tab-1",name:"Untitled 1",source:"",language:"jass"}]),[d,_]=Y.useState("tab-1"),[E,f]=Y.useState(),[A,h]=Y.useState("automatic"),v=Y.useRef(d);v.current=d;const g=Y.useRef(2),T=Y.useRef(1),I=Y.useRef(new Map),L=($,te)=>{const se=I.current.get($);if(se)return se;const re=te??`${$}-auto-lua-${T.current++}`;return I.current.set($,re),re},y=$=>I.current.get($),N=$=>I.current.delete($),D=$=>{i($);const te=Qr($),se=te?void 0:ns($);u(re=>re.map(Z=>Z.id===v.current?Z.source===$?Z:{...Z,source:$,conversionErrors:void 0,name:Z.customName?Z.name:se??(te?Z.name:`Untitled ${Z.id.slice(4)}`)}:Z))},O=$=>{l($),u(te=>te.map(se=>se.id===v.current?{...se,language:$}:se))},b=$=>{var re;const te=s.find(Z=>Z.id===$);if(!te)return;if(te.language==="lua"){f($);return}_($),i(te.source),l(te.language);const se=s.find(Z=>Z.sourceTabId===te.id&&Z.name===te.name);p(te.language==="jass"&&!!te.source.trim()&&!Ng(se==null?void 0:se.sourceSnapshot,te.source)),q(void 0),Ee((re=te.conversionErrors)!=null&&re.length?{kind:"error",message:te.conversionErrors.join(`
`),lines:rs(te.conversionErrors)}:{kind:"idle",message:""})},F=$=>{s.some(te=>te.id===$&&te.language==="lua")&&f($)},X=($="")=>{const te=g.current++;return{id:`tab-${te}`,name:ns($)??`Untitled ${te}`,source:$,language:"jass"}},k=()=>{const $=X();u(te=>[...te,$]),_($.id),i(""),l("jass"),p(!1)},W=$=>{const te=s.filter(oe=>$.includes(oe.id)),se=s.filter(oe=>!$.includes(oe.id));let re;if(!se.some(oe=>oe.language==="jass")){const oe=te.find(gt=>gt.language==="jass");oe&&(re={...oe,source:"",sourceSnapshot:void 0,conversionErrors:void 0},se.push(re))}se.length||se.push(X());const Z=se.find(oe=>oe.id===d),Ge=s.findIndex(oe=>oe.id===d),Le=Z??($.includes(d)&&re?re:se[Math.min(Math.max(0,Ge-1),se.length-1)]);H(se,Le.id),Z||(p(Le.language==="jass"&&!!Le.source.trim()),q(void 0),Ee({kind:"idle",message:""}))},P=$=>W([$]),B=$=>W(s.filter(te=>te.language===$).map(te=>te.id)),G=($,te)=>{u(se=>se.map(re=>re.id===$&&re.language==="jass"?{...re,name:te,customName:!0}:re))},H=($,te=d)=>{u($);const se=$.find(re=>re.id===te);if((se==null?void 0:se.language)==="lua"){f(se.id);return}se&&(_(se.id),i(se.source),l(se.language))},[U,p]=Y.useState(!1),[R,M]=Y.useState([]),[w,q]=Y.useState(),V=Y.useRef(!1),J=Y.useRef(""),[ne,Ee]=Y.useState({kind:"idle",message:""});return{spacing:e,setSpacing:t,config:n,setConfig:r,codeInput:a,setCodeInput:D,sourceLanguage:o,setSourceLanguage:O,tabs:s,activeTabId:d,activeLuaTabId:E,conversionMode:A,setConversionMode:h,getAutoOutputId:L,findAutoOutputId:y,beginAutoOutputSession:N,activateTab:b,activateLuaTab:F,addTab:k,createTab:X,closeTab:P,closeTabGroup:B,renameTab:G,setTabs:H,needsConversion:U,setNeedsConversion:p,missingDependencies:R,setMissingDependencies:M,focusLine:w,setFocusLine:q,isConverted:V,prevText:J,status:ne,setStatus:Ee}},Cn=Qt.createContext(null);var je=Uint8Array,_t=Uint16Array,ou=Int32Array,lu=new je([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),su=new je([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),xc=new je([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ME=function(e,t){for(var n=new _t(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var a=new ou(n[30]),r=1;r<30;++r)for(var i=n[r];i<n[r+1];++i)a[i]=i-n[r]<<5|r;return{b:n,r:a}},PE=ME(lu,2),Og=PE.b,as=PE.r;Og[28]=258,as[258]=28;var Cg=ME(su,0),Yc=Cg.r,is=new _t(32768);for(var he=0;he<32768;++he){var sn=(he&43690)>>1|(he&21845)<<1;sn=(sn&52428)>>2|(sn&13107)<<2,sn=(sn&61680)>>4|(sn&3855)<<4,is[he]=((sn&65280)>>8|(sn&255)<<8)>>1}var ua=function(e,t,n){for(var r=e.length,a=0,i=new _t(t);a<r;++a)e[a]&&++i[e[a]-1];var o=new _t(t);for(a=1;a<t;++a)o[a]=o[a-1]+i[a-1]<<1;var l;if(n){l=new _t(1<<t);var s=15-t;for(a=0;a<r;++a)if(e[a])for(var u=a<<4|e[a],d=t-e[a],_=o[e[a]-1]++<<d,E=_|(1<<d)-1;_<=E;++_)l[is[_]>>s]=u}else for(l=new _t(r),a=0;a<r;++a)e[a]&&(l[a]=is[o[e[a]-1]++]>>15-e[a]);return l},Kn=new je(288);for(var he=0;he<144;++he)Kn[he]=8;for(var he=144;he<256;++he)Kn[he]=9;for(var he=256;he<280;++he)Kn[he]=7;for(var he=280;he<288;++he)Kn[he]=8;var Ki=new je(32);for(var he=0;he<32;++he)Ki[he]=5;var Bg=ua(Kn,9,0),Mg=ua(Ki,5,0),FE=function(e){return(e+7)/8|0},UE=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new je(e.subarray(t,n))},Pg=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Or=function(e,t,n){var r=new Error(t||Pg[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,Or),!n)throw r;return r},Vt=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8},zr=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8,e[r+2]|=n>>16},el=function(e,t){for(var n=[],r=0;r<e.length;++r)e[r]&&n.push({s:r,f:e[r]});var a=n.length,i=n.slice();if(a<=1){var o=a&&n[0].s,l=new je(o+1);return l[o]=1,{t:l,l:1}}n.sort(function(N,D){return N.f-D.f}),n.push({s:-1,f:25001});var s=n[0],u=n[1],d=0,_=1,E=2;for(n[0]={s:-1,f:s.f+u.f,l:s,r:u};_!=a-1;)s=n[n[d].f<n[E].f?d++:E++],u=n[d!=_&&n[d].f<n[E].f?d++:E++],n[_++]={s:-1,f:s.f+u.f,l:s,r:u};for(var f=i[0].s,r=1;r<a;++r)i[r].s>f&&(f=i[r].s);var A=new _t(f+1),h=os(n[_-1],A,0);if(h>t){var r=0,v=0,g=h-t,T=1<<g;for(i.sort(function(D,O){return A[O.s]-A[D.s]||D.f-O.f});r<a;++r){var I=i[r].s;if(A[I]>t)v+=T-(1<<h-A[I]),A[I]=t;else break}for(v>>=g;v>0;){var L=i[r].s;A[L]<t?v-=1<<t-A[L]++-1:++r}for(;r>=0&&v;--r){var y=i[r].s;A[y]==t&&(--A[y],++v)}h=t}return{t:new je(A),l:h}},os=function(e,t,n){return e.s==-1?Math.max(os(e.l,t,n+1),os(e.r,t,n+1)):t[e.s]=n},kc=function(e){for(var t=e.length;t&&!e[--t];);for(var n=new _t(++t),r=0,a=e[0],i=1,o=function(s){n[r++]=s},l=1;l<=t;++l)if(e[l]==a&&l!=t)++i;else{if(!a&&i>2){for(;i>138;i-=138)o(32754);i>2&&(o(i>10?i-11<<5|28690:i-3<<5|12305),i=0)}else if(i>3){for(o(a),--i;i>6;i-=6)o(8304);i>2&&(o(i-3<<5|8208),i=0)}for(;i--;)o(a);i=1,a=e[l]}return{c:n.subarray(0,r),n:t}},Vr=function(e,t){for(var n=0,r=0;r<t.length;++r)n+=e[r]*t[r];return n},bE=function(e,t,n){var r=n.length,a=FE(t+2);e[a]=r,e[a+1]=r>>8,e[a+2]=e[a]^255,e[a+3]=e[a+1]^255;for(var i=0;i<r;++i)e[a+i+4]=n[i];return(a+4+r)*8},wc=function(e,t,n,r,a,i,o,l,s,u,d){Vt(t,d++,n),++a[256];for(var _=el(a,15),E=_.t,f=_.l,A=el(i,15),h=A.t,v=A.l,g=kc(E),T=g.c,I=g.n,L=kc(h),y=L.c,N=L.n,D=new _t(19),O=0;O<T.length;++O)++D[T[O]&31];for(var O=0;O<y.length;++O)++D[y[O]&31];for(var b=el(D,7),F=b.t,X=b.l,k=19;k>4&&!F[xc[k-1]];--k);var W=u+5<<3,P=Vr(a,Kn)+Vr(i,Ki)+o,B=Vr(a,E)+Vr(i,h)+o+14+3*k+Vr(D,F)+2*D[16]+3*D[17]+7*D[18];if(s>=0&&W<=P&&W<=B)return bE(t,d,e.subarray(s,s+u));var G,H,U,p;if(Vt(t,d,1+(B<P)),d+=2,B<P){G=ua(E,f,0),H=E,U=ua(h,v,0),p=h;var R=ua(F,X,0);Vt(t,d,I-257),Vt(t,d+5,N-1),Vt(t,d+10,k-4),d+=14;for(var O=0;O<k;++O)Vt(t,d+3*O,F[xc[O]]);d+=3*k;for(var M=[T,y],w=0;w<2;++w)for(var q=M[w],O=0;O<q.length;++O){var V=q[O]&31;Vt(t,d,R[V]),d+=F[V],V>15&&(Vt(t,d,q[O]>>5&127),d+=q[O]>>12)}}else G=Bg,H=Kn,U=Mg,p=Ki;for(var O=0;O<l;++O){var J=r[O];if(J>255){var V=J>>18&31;zr(t,d,G[V+257]),d+=H[V+257],V>7&&(Vt(t,d,J>>23&31),d+=lu[V]);var ne=J&31;zr(t,d,U[ne]),d+=p[ne],ne>3&&(zr(t,d,J>>5&8191),d+=su[ne])}else zr(t,d,G[J]),d+=H[J]}return zr(t,d,G[256]),d+H[256]},Fg=new ou([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Ug=new je(0),bg=function(e,t,n,r,a,i){var o=i.z==null?e.length:i.z,l=new je(r+o+5*(1+Math.ceil(o/7e3))+a),s=l.subarray(r,l.length-a),u=i.l,d=(i.r||0)&7,_=i.w||0;if(t){d&&(s[0]=i.r>>3);for(var E=Fg[t-1],f=E>>13,A=E&8191,h=(1<<n)-1,v=i.p||new _t(32768),g=i.h||new _t(h+1),T=Math.ceil(n/3),I=2*T,L=function(oe){return(e[oe]^e[oe+1]<<T^e[oe+2]<<I)&h},y=new ou(25e3),N=new _t(288),D=new _t(32),O=0,b=0,F=i.i||0,X=0,k=_;F+2<o;++F){var W=L(F),P=F&32767,B=g[W];if(v[P]=B,g[W]=P,_<=F){var G=o-F;if((O>7e3||X>24576)&&(G>423||!u)){d=wc(e,s,0,y,N,D,b,X,k,F-k,d),X=O=b=0,k=F;for(var H=0;H<286;++H)N[H]=0;for(var H=0;H<30;++H)D[H]=0}var U=2,p=0,R=A,M=P-B&32767;if(G>2&&W==L(F-M))for(var w=Math.min(f,G)-1,q=Math.min(32767,F),V=Math.min(258,G);M<=q&&--R&&P!=B;){if(e[F+U]==e[F+U-M]){for(var J=0;J<V&&e[F+J]==e[F+J-M];++J);if(J>U){if(U=J,p=M,J>w)break;for(var ne=Math.min(M,J-2),Ee=0,H=0;H<ne;++H){var $=F-M+H&32767,te=v[$],se=$-te&32767;se>Ee&&(Ee=se,B=$)}}}P=B,B=v[P],M+=P-B&32767}if(p){y[X++]=268435456|as[U]<<18|Yc[p];var re=as[U]&31,Z=Yc[p]&31;b+=lu[re]+su[Z],++N[257+re],++D[Z],_=F+U,++O}else y[X++]=e[F],++N[e[F]]}}for(F=Math.max(F,_);F<o;++F)y[X++]=e[F],++N[e[F]];d=wc(e,s,u,y,N,D,b,X,k,F-k,d),u||(i.r=d&7|s[d/8|0]<<3,d-=7,i.h=g,i.p=v,i.i=F)}else{for(var Ge=Math.max(o,_+u),F=_;F<Ge;F+=65535){var Le=F+65535;Le>=o&&(s[d/8|0]=u,Le=o),d=bE(s,d+1,e.subarray(F,Le))}i.i=o}return UE(l,0,r+FE(d)+a)},Gg=function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var n=t,r=9;--r;)n=(n&1&&-306674912)^n>>>1;e[t]=n}return e}(),xg=function(){var e=-1;return{p:function(t){for(var n=e,r=0;r<t.length;++r)n=Gg[n&255^t[r]]^n>>>8;e=n},d:function(){return~e}}},Yg=function(e,t,n,r,a){if(!a&&(a={l:1},t.dictionary)){var i=t.dictionary.subarray(-32768),o=new je(i.length+e.length);o.set(i),o.set(e,i.length),e=o,a.w=i.length}return bg(e,t.level==null?6:t.level,t.mem==null?a.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,n,r,a)},uu=function(e,t){var n={};for(var r in e)n[r]=e[r];for(var r in t)n[r]=t[r];return n},Fe=function(e,t,n){for(;n;++t)e[t]=n,n>>>=8},En=function(e,t,n){for(;n;++t)n-=e[t]=n%256,n/=256};function kg(e,t){return Yg(e,t||{},0,0)}var GE=function(e,t,n,r){for(var a in e){var i=e[a],o=t+a,l=r;Array.isArray(i)&&(l=uu(r,i[1]),i=i[0]),ArrayBuffer.isView(i)?n[o]=[i,l]:(n[o+="/"]=[new je(0),l],GE(i,o,n,r))}},Hc=typeof TextEncoder<"u"&&new TextEncoder,wg=typeof TextDecoder<"u"&&new TextDecoder,Hg=0;try{wg.decode(Ug,{stream:!0}),Hg=1}catch{}function $i(e,t){if(t){for(var n=new je(e.length),r=0;r<e.length;++r)n[r]=e.charCodeAt(r);return n}if(Hc)return Hc.encode(e);for(var a=e.length,i=new je(e.length+(e.length>>1)),o=0,l=function(d){i[o++]=d},r=0;r<a;++r){if(o+5>i.length){var s=new je(o+8+(a-r<<1));s.set(i),i=s}var u=e.charCodeAt(r);u<128||t?l(u):u<2048?(l(192|u>>6),l(128|u&63)):u>55295&&u<57344?(u=65536+((u&1023)<<10)|e.charCodeAt(++r)&1023,l(240|u>>18),l(128|u>>12&63),l(128|u>>6&63),l(128|u&63)):(l(224|u>>12),l(128|u>>6&63),l(128|u&63))}return UE(i,0,o)}var xE=function(e){var t=0;if(e)for(var n in e){var r=e[n].length;t+=r+4}return t>65535&&Or(9),t},ls=function(e,t,n){return Math.max(e,t,n)>4294967295?n<0?20:28:0},jc=function(e,t,n,r,a,i,o,l){var s=r.length,u=l&&l.length,d=n.extra,_=n.size;d&&d[1]&&Or(9),Fe(e,t,o>=0?33639248:67324752),t+=4,o>=0&&(e[t++]=20,e[t++]=n.os),e[t]=20,t+=2,e[t++]=n.flag<<1|(i<0&&8),e[t++]=a&&8,e[t++]=n.compression,e[t++]=n.compression>>8;var E=new Date(n.mtime==null?Date.now():n.mtime),f=E.getFullYear()-1980;if((f<0||f>119)&&Or(10),Fe(e,t,f<<25|E.getMonth()+1<<21|E.getDate()<<16|E.getHours()<<11|E.getMinutes()<<5|E.getSeconds()>>1),t+=4,i>=0){var A=ls(_,i,o);if(A){var h=new je(A-4);d=uu(d||{},{1:h}),En(h,0,_),En(h,8,i),o>=0&&(En(h,16,o),o=4294967295),_=i=4294967295}Fe(e,t,n.crc),Fe(e,t+4,i),Fe(e,t+8,_)}Fe(e,t+12,s),Fe(e,t+14,xE(d)),t+=16,o>=0&&(Fe(e,t,u),Fe(e,t+6,n.attrs),Fe(e,t+10,o),t+=14),e.set(r,t),t+=s;for(var v in d){var g=d[v],T=g.length;Fe(e,t,+v),Fe(e,t+2,T),e.set(g,t+4),t+=4+T}return u&&(e.set(l,t),t+=u),t},jg=function(e,t){return e>65535||t>4294967295?98:22},zg=function(e,t,n,r,a,i){(r>65535||i>4294967295)&&(Fe(e,t,101075792),e[t+4]=44,e[t+12]=e[t+14]=45,En(e,t+24,r),En(e,t+32,r),En(e,t+40,a),En(e,t+48,i),Fe(e,t+56,117853008),En(e,t+64,t+n),e[t+72]=1,r=65535,a=i=4294967295,t+=76),Fe(e,t,101010256),Fe(e,t+8,r),Fe(e,t+10,r),Fe(e,t+12,a),Fe(e,t+16,i)};function Vg(e,t){t||(t={});var n=Object.create(null),r=[];GE(e,"",n,t);var a=0,i=0;for(var o in n){var l=n[o],s=l[0],u=l[1],d=u.level==0?0:8,_=$i(o),E=_.length,f=u.comment,A=f&&$i(f),h=A?A.length:0,v=xE(u.extra);E>65535&&Or(11),h>65535&&Or(15);var g=d?kg(s,u):s,T=g.length,I=xg();I.p(s),r.push(uu(u,{size:s.length,crc:I.d(),c:g,f:_,m:A,u:E!=o.length||A&&f.length!=h,o:a,compression:d}));var L=30+E+v+ls(s.length,T,-1)+T;i+=L+46+E+v+ls(s.length,T,a)+h,a+=L}for(var y=new je(i+jg(r.length,a)),N=a,D=i-a,O=0;O<r.length;++O){var _=r[O];y.set(_.c,jc(y,_.o,_,_.f,_.u,_.c.length,-1)),a=jc(y,a,_,_.f,_.u,_.c.length,_.o,_.m)}return zg(y,a,0,r.length,D,N),y}const Jg=e=>{const t=new Set;return e.filter(n=>n.source.trim()).map(n=>{const r=[...n.name].map(i=>{const o=i.codePointAt(0)??0;return/[<>:"/\\|?*]/u.test(i)||o<32?"_":i}).join("").replace(/[. ]+$/u,"")||"Untitled";let a=`${r}.lua`;for(let i=2;t.has(a.toLowerCase());i++)a=`${r} (${i}).lua`;return t.add(a.toLowerCase()),{name:a,source:n.source}})},Wg=e=>{if(!e.some(s=>s.source.trim()))return;const t=e.length===1,n=new Date,r=[n.getFullYear()%100,n.getMonth()+1,n.getDate(),n.getHours(),n.getMinutes()].map(s=>String(s).padStart(2,"0")).join(""),a=t?e[0].name:`vJass2Lua-${r}.zip`,i=t?$i(e[0].source):Vg(Object.fromEntries(e.map(s=>[s.name,$i(s.source)]))),o=URL.createObjectURL(new Blob([new Uint8Array(i).buffer],{type:t?"text/plain;charset=utf-8":"application/zip"})),l=document.createElement("a");l.href=o,l.download=a,l.click(),window.setTimeout(()=>URL.revokeObjectURL(o),1e3)};function YE({tabs:e,onClose:t}){const n=Y.useRef(null),r=Y.useRef(null),[a,i]=Y.useState("");Y.useEffect(()=>{var d;const s=n.current;if(!s)return;s.open||s.showModal(),(d=r.current)==null||d.focus();const u=_=>{_.key!=="Escape"||!s.open||(_.preventDefault(),_.stopPropagation(),s.close())};return window.addEventListener("keydown",u,!0),()=>window.removeEventListener("keydown",u,!0)},[]);const o=Jg(e),l=async(s,u)=>{try{await navigator.clipboard.writeText(u),i(`Copied ${s} to clipboard.`)}catch{i(`Could not copy ${s}. Clipboard access was denied.`)}};return S.jsxs("dialog",{ref:n,className:"export-dialog","aria-labelledby":"export-title",onClose:t,onCancel:s=>{s.preventDefault(),s.currentTarget.close()},children:[S.jsxs("header",{children:[S.jsx("h2",{id:"export-title",ref:r,tabIndex:-1,children:"Share Lua"}),S.jsx("button",{className:"export-close",type:"button","aria-label":"Close share dialog",onClick:()=>{var s;return(s=n.current)==null?void 0:s.close()},children:S.jsx("span",{className:"export-close-icon","aria-hidden":"true"})})]}),S.jsx("ul",{children:o.map(({name:s,source:u})=>S.jsxs("li",{children:[S.jsx("span",{className:"export-filename",children:s}),S.jsxs("button",{type:"button",className:"export-copy","aria-label":`Copy ${s} to clipboard`,onClick:()=>void l(s,u),children:[S.jsx("span",{className:"export-copy-icon","aria-hidden":"true"}),"Copy"]})]},s))}),S.jsx("footer",{children:o.length>0?S.jsxs("button",{className:"export-download",type:"button",onClick:()=>Wg(o),children:[S.jsx("span",{className:"export-download-icon","aria-hidden":"true",children:"↓"}),o.length===1?"Download Lua file":"Download all as ZIP"]}):S.jsx("p",{className:"export-empty",children:"No Lua files are available to share."})}),S.jsx("p",{role:"status",children:a})]})}const tr=e=>e.name+(e.language==="lua"?".lua":".j");function Kg({tab:e,onSave:t,onClose:n}){const r=Y.useRef(null),a=Y.useRef(null),[i,o]=Y.useState(e.name),l=i.trim().replace(/\.j$/iu,""),s=!!l&&!/[<>:"/\\|?*]/u.test(l)&&![...l].some(u=>(u.codePointAt(0)??0)<32)&&!/[. ]$/u.test(l);return Y.useEffect(()=>{var u,d,_;(u=r.current)!=null&&u.open||(d=r.current)==null||d.showModal(),(_=a.current)==null||_.select()},[]),S.jsx("dialog",{ref:r,className:"export-dialog rename-tab-dialog","aria-labelledby":"rename-tab-title",onClose:n,children:S.jsxs("form",{onSubmit:u=>{var d;u.preventDefault(),s&&((d=r.current)==null||d.close(),t(l))},children:[S.jsx("h2",{id:"rename-tab-title",children:"Rename vJASS file"}),S.jsx("label",{htmlFor:"rename-tab-input",children:"File name"}),S.jsxs("div",{className:"rename-tab-field",children:[S.jsx("input",{ref:a,id:"rename-tab-input",value:i,"aria-describedby":"rename-tab-suffix",onChange:u=>o(u.target.value)}),S.jsx("span",{id:"rename-tab-suffix",children:".j"})]}),!s&&S.jsx("p",{children:"Enter a valid filename."}),S.jsxs("footer",{children:[S.jsx("button",{type:"button",onClick:()=>{var u;return(u=r.current)==null?void 0:u.close()},children:"Cancel"}),S.jsx("button",{type:"submit",className:"export-download",disabled:!s,children:"Rename"})]})]})})}function $g({language:e}){const t=Y.useContext(Cn),n=Y.useRef(null),r=Y.useRef(null),[a,i]=Y.useState(),[o,l]=Y.useState(),[s,u]=Y.useState();Y.useEffect(()=>{var O,b;const L=(b=(O=n.current)==null?void 0:O.querySelector('[aria-selected="true"]'))==null?void 0:b.parentElement,y=L==null?void 0:L.parentElement;if(!L||!y)return;const N=y.getBoundingClientRect(),D=L.getBoundingClientRect();D.left<N.left?y.scrollLeft+=D.left-N.left:D.right>N.right&&(y.scrollLeft+=D.right-N.right)},[t.activeTabId]),Y.useLayoutEffect(()=>{var D;const L=r.current;if(!a||!L)return;const{width:y,height:N}=L.getBoundingClientRect();L.style.left=Math.max(8,Math.min(a.x,window.innerWidth-y-8))+"px",L.style.top=Math.max(8,Math.min(a.y,window.innerHeight-N-8))+"px",(D=L.querySelector("button"))==null||D.focus()},[a]),Y.useEffect(()=>{if(!a)return;const L=y=>{var N;(N=r.current)!=null&&N.contains(y.target)||i(void 0)};return window.addEventListener("pointerdown",L,!0),()=>window.removeEventListener("pointerdown",L,!0)},[a]);const d=(L,y,N,D)=>{const O=y.getBoundingClientRect();i({language:L,trigger:y,tab:N,x:(D==null?void 0:D.x)??O.left,y:(D==null?void 0:D.y)??O.bottom})},_=()=>{i(void 0),a==null||a.trigger.focus()},E=async L=>{_();try{await navigator.clipboard.writeText(L.source),t.setStatus({kind:"success",message:"Copied "+tr(L)+" to clipboard."})}catch{t.setStatus({kind:"error",message:"Clipboard access was denied."})}},f=t.tabs.filter(L=>L.language===e),A=f.filter(L=>L.source.trim()),h=a==null?void 0:a.tab,v=o,g=v==null?void 0:v.tab,T=e==="jass"?"vJASS":"Lua",I=e==="jass"?t.activeTabId:t.activeLuaTabId;return S.jsxs("div",{className:"editor-tab-groups",ref:n,children:[S.jsxs("section",{className:"editor-tab-group","aria-label":T,onContextMenu:L=>{L.preventDefault();const y=L.currentTarget.querySelector(".editor-tab-group-label");y&&d(e,y,void 0,{x:L.clientX,y:L.clientY})},children:[S.jsx("button",{type:"button",className:"editor-tab-group-label",title:T+" file actions","aria-haspopup":"menu","aria-expanded":(a==null?void 0:a.language)===e&&!a.tab,onClick:L=>d(e,L.currentTarget),"aria-label":T+" menu",children:S.jsxs("svg",{"aria-hidden":"true",viewBox:"0 0 16 16",width:"16",height:"16",fill:"currentColor",children:[S.jsx("circle",{cx:"8",cy:"3",r:"1.25"}),S.jsx("circle",{cx:"8",cy:"8",r:"1.25"}),S.jsx("circle",{cx:"8",cy:"13",r:"1.25"})]})}),S.jsx("div",{className:"editor-tabs",role:"tablist","aria-label":T,children:f.map(L=>{const y=L.id===I;return S.jsxs("div",{className:"editor-tab"+(y?" active":""),"data-tab-id":L.id,onContextMenu:N=>{N.preventDefault(),N.stopPropagation();const D=N.currentTarget.querySelector('[role="tab"]');D&&d(e,D,L,{x:N.clientX,y:N.clientY})},children:[S.jsx("button",{type:"button",role:"tab","aria-selected":y,"aria-haspopup":"menu",title:tr(L)+" · right-click for file actions",onClick:N=>y?d(e,N.currentTarget,L):t.activateTab(L.id),onKeyDown:N=>{N.key!=="ContextMenu"&&!(N.shiftKey&&N.key==="F10")||(N.preventDefault(),d(e,N.currentTarget,L))},children:tr(L)}),S.jsx("button",{type:"button",className:"editor-tab-close","aria-label":"Close "+tr(L),onClick:()=>t.closeTab(L.id),children:"x"})]},L.id)})}),e==="jass"&&S.jsx("button",{type:"button",className:"editor-tab-add",onClick:t.addTab,"aria-label":"Add source tab",title:"Add source tab",children:"+"})]}),a&&fo.createPortal(S.jsxs("div",{ref:r,className:"editor-tab-menu",role:"menu","aria-label":a.tab?tr(a.tab)+" actions":a.language+" group actions",onKeyDown:L=>{var O;if(L.key==="Escape"){L.preventDefault(),_();return}if(L.key==="Tab"){_();return}if(!["ArrowDown","ArrowUp","Home","End"].includes(L.key))return;L.preventDefault();const y=[...L.currentTarget.querySelectorAll("button")],N=y.indexOf(document.activeElement),D=L.key==="Home"?0:L.key==="End"?y.length-1:(N+(L.key==="ArrowDown"?1:-1)+y.length)%y.length;(O=y[D])==null||O.focus()},children:[a.tab&&a.language==="jass"&&S.jsx("button",{type:"button",role:"menuitem",onClick:()=>{l(a),i(void 0)},children:"Rename file…"}),a.language==="lua"&&S.jsxs(S.Fragment,{children:[(h==null?void 0:h.source.trim())&&S.jsxs("button",{type:"button",role:"menuitem",onClick:()=>void E(h),children:["Copy ",tr(h)," to clipboard"]}),A.length>0&&S.jsx("button",{type:"button",role:"menuitem",onClick:()=>{u(a),i(void 0)},children:"Share Lua…"})]}),h&&S.jsx("button",{type:"button",role:"menuitem",onClick:()=>{i(void 0),t.closeTab(h.id)},children:"Close tab"}),S.jsx("button",{type:"button",role:"menuitem",onClick:()=>{i(void 0),t.closeTabGroup(a.language)},children:"Close all tabs in group"})]}),document.body),g&&v&&S.jsx(Kg,{tab:g,onSave:L=>{t.renameTab(g.id,L),l(void 0),v.trigger.focus()},onClose:()=>{l(void 0),v.trigger.focus()}}),s&&A.length>0&&S.jsx(YE,{tabs:A,onClose:()=>{u(void 0),s.trigger.focus()}})]})}const kE=({placement:e="global"})=>{var r;const{status:t,setFocusLine:n}=Y.useContext(Cn);return S.jsx("div",{className:`editor-footer editor-footer-${e} ${t.kind==="error"?"has-error":""}`,children:S.jsxs("div",{className:`status-message status-${t.kind}`,role:"status","aria-live":"polite",children:[t.message,(r=t.lines)!=null&&r.length?S.jsxs("button",{type:"button",className:"status-diagnostic-link",onClick:()=>{var a;return n((a=t.lines)==null?void 0:a[0])},children:["View problematic line",t.lines.length>1?"s":""," (",t.lines.join(", "),")"]}):null]})})};function Xg(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function zc(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Vc(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?zc(Object(n),!0).forEach(function(r){Xg(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):zc(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function Qg(e,t){if(e==null)return{};var n={},r=Object.keys(e),a,i;for(i=0;i<r.length;i++)a=r[i],!(t.indexOf(a)>=0)&&(n[a]=e[a]);return n}function qg(e,t){if(e==null)return{};var n=Qg(e,t),r,a;if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);for(a=0;a<i.length;a++)r=i[a],!(t.indexOf(r)>=0)&&Object.prototype.propertyIsEnumerable.call(e,r)&&(n[r]=e[r])}return n}function Zg(e,t){return eA(e)||tA(e,t)||nA(e,t)||rA()}function eA(e){if(Array.isArray(e))return e}function tA(e,t){if(!(typeof Symbol>"u"||!(Symbol.iterator in Object(e)))){var n=[],r=!0,a=!1,i=void 0;try{for(var o=e[Symbol.iterator](),l;!(r=(l=o.next()).done)&&(n.push(l.value),!(t&&n.length===t));r=!0);}catch(s){a=!0,i=s}finally{try{!r&&o.return!=null&&o.return()}finally{if(a)throw i}}return n}}function nA(e,t){if(e){if(typeof e=="string")return Jc(e,t);var n=Object.prototype.toString.call(e).slice(8,-1);if(n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set")return Array.from(e);if(n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))return Jc(e,t)}}function Jc(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=new Array(t);n<t;n++)r[n]=e[n];return r}function rA(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function aA(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Wc(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Kc(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Wc(Object(n),!0).forEach(function(r){aA(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Wc(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function iA(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(r){return t.reduceRight(function(a,i){return i(a)},r)}}function qr(e){return function t(){for(var n=this,r=arguments.length,a=new Array(r),i=0;i<r;i++)a[i]=arguments[i];return a.length>=e.length?e.apply(this,a):function(){for(var o=arguments.length,l=new Array(o),s=0;s<o;s++)l[s]=arguments[s];return t.apply(n,[].concat(a,l))}}}function Xi(e){return{}.toString.call(e).includes("Object")}function oA(e){return!Object.keys(e).length}function Da(e){return typeof e=="function"}function lA(e,t){return Object.prototype.hasOwnProperty.call(e,t)}function sA(e,t){return Xi(t)||Rn("changeType"),Object.keys(t).some(function(n){return!lA(e,n)})&&Rn("changeField"),t}function uA(e){Da(e)||Rn("selectorType")}function cA(e){Da(e)||Xi(e)||Rn("handlerType"),Xi(e)&&Object.values(e).some(function(t){return!Da(t)})&&Rn("handlersType")}function dA(e){e||Rn("initialIsRequired"),Xi(e)||Rn("initialType"),oA(e)&&Rn("initialContent")}function _A(e,t){throw new Error(e[t]||e.default)}var EA={initialIsRequired:"initial state is required",initialType:"initial state should be an object",initialContent:"initial state shouldn't be an empty object",handlerType:"handler should be an object or a function",handlersType:"all handlers should be a functions",selectorType:"selector should be a function",changeType:"provided value of changes should be an object",changeField:'it seams you want to change a field in the state which is not specified in the "initial" state',default:"an unknown error accured in `state-local` package"},Rn=qr(_A)(EA),oi={changes:sA,selector:uA,handler:cA,initial:dA};function TA(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};oi.initial(e),oi.handler(t);var n={current:e},r=qr(gA)(n,t),a=qr(IA)(n),i=qr(oi.changes)(e),o=qr(fA)(n);function l(){var u=arguments.length>0&&arguments[0]!==void 0?arguments[0]:function(d){return d};return oi.selector(u),u(n.current)}function s(u){iA(r,a,i,o)(u)}return[l,s]}function fA(e,t){return Da(t)?t(e.current):t}function IA(e,t){return e.current=Kc(Kc({},e.current),t),t}function gA(e,t,n){return Da(t)?t(e.current):Object.keys(n).forEach(function(r){var a;return(a=t[r])===null||a===void 0?void 0:a.call(t,e.current[r])}),n}var AA={create:TA},mA={paths:{vs:"https://cdn.jsdelivr.net/npm/monaco-editor@0.36.1/min/vs"}};function pA(e){return function t(){for(var n=this,r=arguments.length,a=new Array(r),i=0;i<r;i++)a[i]=arguments[i];return a.length>=e.length?e.apply(this,a):function(){for(var o=arguments.length,l=new Array(o),s=0;s<o;s++)l[s]=arguments[s];return t.apply(n,[].concat(a,l))}}}function hA(e){return{}.toString.call(e).includes("Object")}function SA(e){return e||$c("configIsRequired"),hA(e)||$c("configType"),e.urls?(LA(),{paths:{vs:e.urls.monacoBase}}):e}function LA(){console.warn(wE.deprecation)}function RA(e,t){throw new Error(e[t]||e.default)}var wE={configIsRequired:"the configuration object is required",configType:"the configuration object should be an object",default:"an unknown error accured in `@monaco-editor/loader` package",deprecation:`Deprecation warning!
    You are using deprecated way of configuration.

    Instead of using
      monaco.config({ urls: { monacoBase: '...' } })
    use
      monaco.config({ paths: { vs: '...' } })

    For more please check the link https://github.com/suren-atoyan/monaco-loader#config
  `},$c=pA(RA)(wE),yA={config:SA},vA=function(){for(var t=arguments.length,n=new Array(t),r=0;r<t;r++)n[r]=arguments[r];return function(a){return n.reduceRight(function(i,o){return o(i)},a)}};function HE(e,t){return Object.keys(t).forEach(function(n){t[n]instanceof Object&&e[n]&&Object.assign(t[n],HE(e[n],t[n]))}),Vc(Vc({},e),t)}var NA={type:"cancelation",msg:"operation is manually canceled"};function tl(e){var t=!1,n=new Promise(function(r,a){e.then(function(i){return t?a(NA):r(i)}),e.catch(a)});return n.cancel=function(){return t=!0},n}var DA=AA.create({config:mA,isInitialized:!1,resolve:null,reject:null,monaco:null}),jE=Zg(DA,2),Ua=jE[0],Io=jE[1];function OA(e){var t=yA.config(e),n=t.monaco,r=qg(t,["monaco"]);Io(function(a){return{config:HE(a.config,r),monaco:n}})}function CA(){var e=Ua(function(t){var n=t.monaco,r=t.isInitialized,a=t.resolve;return{monaco:n,isInitialized:r,resolve:a}});if(!e.isInitialized){if(Io({isInitialized:!0}),e.monaco)return e.resolve(e.monaco),tl(nl);if(window.monaco&&window.monaco.editor)return zE(window.monaco),e.resolve(window.monaco),tl(nl);vA(BA,PA)(FA)}return tl(nl)}function BA(e){return document.body.appendChild(e)}function MA(e){var t=document.createElement("script");return e&&(t.src=e),t}function PA(e){var t=Ua(function(r){var a=r.config,i=r.reject;return{config:a,reject:i}}),n=MA("".concat(t.config.paths.vs,"/loader.js"));return n.onload=function(){return e()},n.onerror=t.reject,n}function FA(){var e=Ua(function(n){var r=n.config,a=n.resolve,i=n.reject;return{config:r,resolve:a,reject:i}}),t=window.require;t.config(e.config),t(["vs/editor/editor.main"],function(n){zE(n),e.resolve(n)},function(n){e.reject(n)})}function zE(e){Ua().monaco||Io({monaco:e})}function UA(){return Ua(function(e){var t=e.monaco;return t})}var nl=new Promise(function(e,t){return Io({resolve:e,reject:t})}),VE={config:OA,init:CA,__getMonacoInstance:UA},bA={wrapper:{display:"flex",position:"relative",textAlign:"initial"},fullWidth:{width:"100%"},hide:{display:"none"}},rl=bA,GA={container:{display:"flex",height:"100%",width:"100%",justifyContent:"center",alignItems:"center"}},xA=GA;function YA({children:e}){return Qt.createElement("div",{style:xA.container},e)}var kA=YA,wA=kA;function HA({width:e,height:t,isEditorReady:n,loading:r,_ref:a,className:i,wrapperProps:o}){return Qt.createElement("section",{style:{...rl.wrapper,width:e,height:t},...o},!n&&Qt.createElement(wA,null,r),Qt.createElement("div",{ref:a,style:{...rl.fullWidth,...!n&&rl.hide},className:i}))}var jA=HA,JE=Y.memo(jA);function zA(e){Y.useEffect(e,[])}var WE=zA;function VA(e,t,n=!0){let r=Y.useRef(!0);Y.useEffect(r.current||!n?()=>{r.current=!1}:e,t)}var ct=VA;function ca(){}function Tr(e,t,n,r){return JA(e,r)||WA(e,t,n,r)}function JA(e,t){return e.editor.getModel(KE(e,t))}function WA(e,t,n,r){return e.editor.createModel(t,n,r?KE(e,r):void 0)}function KE(e,t){return e.Uri.parse(t)}function KA({original:e,modified:t,language:n,originalLanguage:r,modifiedLanguage:a,originalModelPath:i,modifiedModelPath:o,keepCurrentOriginalModel:l=!1,keepCurrentModifiedModel:s=!1,theme:u="light",loading:d="Loading...",options:_={},height:E="100%",width:f="100%",className:A,wrapperProps:h={},beforeMount:v=ca,onMount:g=ca}){let[T,I]=Y.useState(!1),[L,y]=Y.useState(!0),N=Y.useRef(null),D=Y.useRef(null),O=Y.useRef(null),b=Y.useRef(g),F=Y.useRef(v),X=Y.useRef(!1);WE(()=>{let B=VE.init();return B.then(G=>(D.current=G)&&y(!1)).catch(G=>(G==null?void 0:G.type)!=="cancelation"&&console.error("Monaco initialization: error:",G)),()=>N.current?P():B.cancel()}),ct(()=>{let B=N.current.getModifiedEditor();B.getOption(D.current.editor.EditorOption.readOnly)?B.setValue(t||""):t!==B.getValue()&&(B.executeEdits("",[{range:B.getModel().getFullModelRange(),text:t||"",forceMoveMarkers:!0}]),B.pushUndoStop())},[t],T),ct(()=>{var B,G;(G=(B=N.current)==null?void 0:B.getModel())==null||G.original.setValue(e||"")},[e],T),ct(()=>{let{original:B,modified:G}=N.current.getModel();D.current.editor.setModelLanguage(B,r||n||"text"),D.current.editor.setModelLanguage(G,a||n||"text")},[n,r,a],T),ct(()=>{var B;(B=D.current)==null||B.editor.setTheme(u)},[u],T),ct(()=>{var B;(B=N.current)==null||B.updateOptions(_)},[_],T);let k=Y.useCallback(()=>{var H;if(!D.current)return;F.current(D.current);let B=Tr(D.current,e||"",r||n||"text",i||""),G=Tr(D.current,t||"",a||n||"text",o||"");(H=N.current)==null||H.setModel({original:B,modified:G})},[n,t,a,e,r,i,o]),W=Y.useCallback(()=>{var B;!X.current&&O.current&&(N.current=D.current.editor.createDiffEditor(O.current,{automaticLayout:!0,..._}),k(),(B=D.current)==null||B.editor.setTheme(u),I(!0),X.current=!0)},[_,u,k]);Y.useEffect(()=>{T&&b.current(N.current,D.current)},[T]),Y.useEffect(()=>{!L&&!T&&W()},[L,T,W]),ct(()=>{if(N.current&&D.current){let B=N.current.getOriginalEditor(),G=Tr(D.current,e||"",r||n||"text",i||"");G!==B.getModel()&&B.setModel(G)}},[i],T),ct(()=>{if(N.current&&D.current){let B=N.current.getModifiedEditor(),G=Tr(D.current,t||"",a||n||"text",o||"");G!==B.getModel()&&B.setModel(G)}},[o],T);function P(){var G,H,U,p;let B=(G=N.current)==null?void 0:G.getModel();l||((H=B==null?void 0:B.original)==null||H.dispose()),s||((U=B==null?void 0:B.modified)==null||U.dispose()),(p=N.current)==null||p.dispose()}return Qt.createElement(JE,{width:f,height:E,isEditorReady:T,loading:d,_ref:O,className:A,wrapperProps:h})}var $A=KA;Y.memo($A);function XA(e){let t=Y.useRef();return Y.useEffect(()=>{t.current=e},[e]),t.current}var QA=XA,li=new Map;function qA({defaultValue:e,defaultLanguage:t,defaultPath:n,value:r,language:a,path:i,theme:o="light",line:l,loading:s="Loading...",options:u={},overrideServices:d={},saveViewState:_=!0,keepCurrentModel:E=!1,width:f="100%",height:A="100%",className:h,wrapperProps:v={},beforeMount:g=ca,onMount:T=ca,onChange:I,onValidate:L=ca}){let[y,N]=Y.useState(!1),[D,O]=Y.useState(!0),b=Y.useRef(null),F=Y.useRef(null),X=Y.useRef(null),k=Y.useRef(T),W=Y.useRef(g),P=Y.useRef(),B=Y.useRef(r),G=QA(i),H=Y.useRef(!1),U=Y.useRef(!1);WE(()=>{let M=VE.init();return M.then(w=>(b.current=w)&&O(!1)).catch(w=>(w==null?void 0:w.type)!=="cancelation"&&console.error("Monaco initialization: error:",w)),()=>F.current?R():M.cancel()}),ct(()=>{var w,q,V,J;let M=Tr(b.current,e||r||"",t||a||"",i||n||"");M!==((w=F.current)==null?void 0:w.getModel())&&(_&&li.set(G,(q=F.current)==null?void 0:q.saveViewState()),(V=F.current)==null||V.setModel(M),_&&((J=F.current)==null||J.restoreViewState(li.get(i))))},[i],y),ct(()=>{var M;(M=F.current)==null||M.updateOptions(u)},[u],y),ct(()=>{!F.current||r===void 0||(F.current.getOption(b.current.editor.EditorOption.readOnly)?F.current.setValue(r):r!==F.current.getValue()&&(U.current=!0,F.current.executeEdits("",[{range:F.current.getModel().getFullModelRange(),text:r,forceMoveMarkers:!0}]),F.current.pushUndoStop(),U.current=!1))},[r],y),ct(()=>{var w,q;let M=(w=F.current)==null?void 0:w.getModel();M&&a&&((q=b.current)==null||q.editor.setModelLanguage(M,a))},[a],y),ct(()=>{var M;l!==void 0&&((M=F.current)==null||M.revealLine(l))},[l],y),ct(()=>{var M;(M=b.current)==null||M.editor.setTheme(o)},[o],y);let p=Y.useCallback(()=>{var M;if(!(!X.current||!b.current)&&!H.current){W.current(b.current);let w=i||n,q=Tr(b.current,r||e||"",t||a||"",w||"");F.current=(M=b.current)==null?void 0:M.editor.create(X.current,{model:q,automaticLayout:!0,...u},d),_&&F.current.restoreViewState(li.get(w)),b.current.editor.setTheme(o),N(!0),H.current=!0}},[e,t,n,r,a,i,u,d,_,o]);Y.useEffect(()=>{y&&k.current(F.current,b.current)},[y]),Y.useEffect(()=>{!D&&!y&&p()},[D,y,p]),B.current=r,Y.useEffect(()=>{var M,w;y&&I&&((M=P.current)==null||M.dispose(),P.current=(w=F.current)==null?void 0:w.onDidChangeModelContent(q=>{U.current||I(F.current.getValue(),q)}))},[y,I]),Y.useEffect(()=>{if(y){let M=b.current.editor.onDidChangeMarkers(w=>{var V;let q=(V=F.current.getModel())==null?void 0:V.uri;if(q&&w.find(J=>J.path===q.path)){let J=b.current.editor.getModelMarkers({resource:q});L==null||L(J)}});return()=>{M==null||M.dispose()}}return()=>{}},[y,L]);function R(){var M,w;(M=P.current)==null||M.dispose(),E?_&&li.set(i,F.current.saveViewState()):(w=F.current.getModel())==null||w.dispose(),F.current.dispose()}return Qt.createElement(JE,{width:f,height:A,isEditorReady:y,loading:s,_ref:X,className:h,wrapperProps:v})}var ZA=qA,em=Y.memo(ZA),tm=em;const nm=["ability","abilitybooleanfield","abilitybooleanlevelarrayfield","abilitybooleanlevelfield","abilityintegerfield","abilityintegerlevelarrayfield","abilityintegerlevelfield","abilityrealfield","abilityreallevelarrayfield","abilityreallevelfield","abilitystringfield","abilitystringlevelarrayfield","abilitystringlevelfield","agent","aidifficulty","alliancetype","animtype","armortype","attacktype","blendmode","boolexpr","buff","button","camerafield","camerasetup","commandbuttoneffect","conditionfunc","damagetype","defeatcondition","defensetype","destructable","dialog","dialogevent","effect","effecttype","equipmentType","event","eventid","fgamestate","filterfunc","fogmodifier","fogstate","fogstyle","force","frameeventtype","framehandle","framepointtype","gamecache","gamedifficulty","gameevent","gamespeed","gamestate","gametype","group","hashtable","heroattribute","igamestate","image","item","itembooleanfield","itemintegerfield","itempool","itemrealfield","itemstringfield","itemTag","itemtype","leaderboard","lightning","limitop","loadoutslot","location","mapcontrol","mapdensity","mapflag","mapsetting","mapvisibility","metakeytype","minimapicon","mousebuttontype","movetype","multiboard","multiboarditem","originframetype","oskeytype","pathingflag","pathingtype","placement","player","playercolor","playerevent","playergameresult","playerscore","playerslotstate","playerstate","playerunitevent","quest","questitem","race","racepreference","raritycontrol","rect","regentype","region","sound","soundtype","startlocprio","subanimtype","targetflag","terraindeformation","texmapflags","textaligntype","texttag","timer","timerdialog","trackable","trigger","triggeraction","triggercondition","ubersplat","unit","unitbooleanfield","unitcategory","unitevent","unitintegerfield","unitpool","unitrealfield","unitstate","unitstringfield","unittype","unitweaponbooleanfield","unitweaponintegerfield","unitweaponrealfield","unitweaponstringfield","version","volumegroup","weapontype","weathereffect","widget","widgetevent"],cu=["Acos","AddAssault","AddCameraBlocker","AddDefenders","AddGuardPost","AddHeroXP","AddIndicator","AddItemToAllStock","AddItemToStock","AddLightning","AddLightningEx","AddResourceAmount","AddSpecialEffect","AddSpecialEffectLoc","AddSpecialEffectTarget","AddSpellEffect","AddSpellEffectById","AddSpellEffectByIdLoc","AddSpellEffectLoc","AddSpellEffectTarget","AddSpellEffectTargetById","AddUnitAnimationProperties","AddUnitToAllStock","AddUnitToStock","AddWeatherEffect","AdjustCameraField","AllowHeroGlowOnUnit","And","Asin","Atan","Atan2","AttachSoundToUnit","AttackMoveKill","AttackMoveXY","AutomationSetTestType","AutomationTestEnd","AutomationTestingFinished","AutomationTestStart","BlzAddAbilityBooleanLevelArrayField","BlzAddAbilityIntegerLevelArrayField","BlzAddAbilityRealLevelArrayField","BlzAddAbilityStringLevelArrayField","BlzAdjustUnitAbilityCooldownPercent","BlzAdjustUnitAbilityCooldownRemaining","BlzBitAnd","BlzBitOr","BlzBitXor","BlzCameraGetCameraType","BlzCameraSetCameraType","BlzCameraSetupApplyForceDurationSmooth","BlzCameraSetupGetCameraType","BlzCameraSetupGetLabel","BlzCameraSetupSetCameraType","BlzCameraSetupSetLabel","BlzChangeMinimapTerrainTex","BlzConvertColor","BlzCreateDeadDestructablePitchRoll","BlzCreateDeadDestructablePitchRollWithColor","BlzCreateDeadDestructableWithColor","BlzCreateDeadDestructableWithSkin","BlzCreateDeadDestructableWithSkinColor","BlzCreateDeadDestructableWithSkinPitchRoll","BlzCreateDeadDestructableWithSkinPitchRollColor","BlzCreateDeadDestructableZPitchRoll","BlzCreateDeadDestructableZPitchRollWithColor","BlzCreateDeadDestructableZWithColor","BlzCreateDeadDestructableZWithSkin","BlzCreateDeadDestructableZWithSkinColor","BlzCreateDeadDestructableZWithSkinPitchRoll","BlzCreateDeadDestructableZWithSkinPitchRollColor","BlzCreateDestructablePitchRoll","BlzCreateDestructablePitchRollWithColor","BlzCreateDestructableWithColor","BlzCreateDestructableWithSkin","BlzCreateDestructableWithSkinColor","BlzCreateDestructableWithSkinPitchRoll","BlzCreateDestructableWithSkinPitchRollColor","BlzCreateDestructableZPitchRoll","BlzCreateDestructableZPitchRollWithColor","BlzCreateDestructableZWithColor","BlzCreateDestructableZWithSkin","BlzCreateDestructableZWithSkinColor","BlzCreateDestructableZWithSkinPitchRoll","BlzCreateDestructableZWithSkinPitchRollColor","BlzCreateFrame","BlzCreateFrameByType","BlzCreateItemWithSkin","BlzCreateSimpleFrame","BlzCreateUnitWithSkin","BlzDecPlayerTechResearched","BlzDestroyFrame","BlzDisplayChatMessage","BlzEnableCursor","BlzEnableSelections","BlzEnableTargetIndicator","BlzEnableUIAutoPosition","BlzEndRecording","BlzEndUnitAbilityCooldown","BlzForceHasPlayer","BlzFrameAddText","BlzFrameCageMouse","BlzFrameClearAllPoints","BlzFrameClick","BlzFrameGetAlpha","BlzFrameGetChild","BlzFrameGetChildrenCount","BlzFrameGetEnable","BlzFrameGetHeight","BlzFrameGetName","BlzFrameGetParent","BlzFrameGetText","BlzFrameGetTextSizeLimit","BlzFrameGetValue","BlzFrameGetWidth","BlzFrameIsVisible","BlzFrameSetAbsPoint","BlzFrameSetAllPoints","BlzFrameSetAlpha","BlzFrameSetEnable","BlzFrameSetFocus","BlzFrameSetFont","BlzFrameSetLevel","BlzFrameSetMinMaxValue","BlzFrameSetModel","BlzFrameSetParent","BlzFrameSetPoint","BlzFrameSetScale","BlzFrameSetSize","BlzFrameSetSpriteAnimate","BlzFrameSetStepSize","BlzFrameSetText","BlzFrameSetTextAlignment","BlzFrameSetTextColor","BlzFrameSetTextSizeLimit","BlzFrameSetTexture","BlzFrameSetTooltip","BlzFrameSetValue","BlzFrameSetVertexColor","BlzFrameSetVisible","BlzFrameToPixelX","BlzFrameToPixelY","BlzGetAbilityActivatedExtendedTooltip","BlzGetAbilityActivatedIcon","BlzGetAbilityActivatedPosX","BlzGetAbilityActivatedPosY","BlzGetAbilityActivatedTooltip","BlzGetAbilityBooleanField","BlzGetAbilityBooleanLevelArrayField","BlzGetAbilityBooleanLevelField","BlzGetAbilityCooldown","BlzGetAbilityExtendedTooltip","BlzGetAbilityIcon","BlzGetAbilityId","BlzGetAbilityIntegerField","BlzGetAbilityIntegerLevelArrayField","BlzGetAbilityIntegerLevelField","BlzGetAbilityManaCost","BlzGetAbilityPosX","BlzGetAbilityPosY","BlzGetAbilityRealField","BlzGetAbilityRealLevelArrayField","BlzGetAbilityRealLevelField","BlzGetAbilityResearchExtendedTooltip","BlzGetAbilityResearchTooltip","BlzGetAbilityStringField","BlzGetAbilityStringLevelArrayField","BlzGetAbilityStringLevelField","BlzGetAbilityTooltip","BlzGetAnimName","BlzGetCameraAllowsHotkeyTargetLock","BlzGetDoodadId","BlzGetDoodadIsUsingModelAxes","BlzGetDoodadPitch","BlzGetDoodadRoll","BlzGetDoodadScaleX","BlzGetDoodadScaleY","BlzGetDoodadScaleZ","BlzGetDoodadVariation","BlzGetDoodadX","BlzGetDoodadY","BlzGetDoodadYaw","BlzGetDoodadZ","BlzGetEventAttackType","BlzGetEventDamageTarget","BlzGetEventDamageType","BlzGetEventIsAttack","BlzGetEventWeaponType","BlzGetFrameByName","BlzGetHUDScale","BlzGetItemAbility","BlzGetItemAbilityByIndex","BlzGetItemBooleanField","BlzGetItemDescription","BlzGetItemEquipmentType","BlzGetItemExtendedTooltip","BlzGetItemIconPath","BlzGetItemIntegerField","BlzGetItemRealField","BlzGetItemSkin","BlzGetItemStringField","BlzGetItemTag","BlzGetItemTooltip","BlzGetLocalClientHeight","BlzGetLocalClientWidth","BlzGetLocale","BlzGetLocalSpecialEffectX","BlzGetLocalSpecialEffectY","BlzGetLocalSpecialEffectZ","BlzGetLocalUnitZ","BlzGetMinShadowCastingPointLightCount","BlzGetModelCinematicGameCurrentShot","BlzGetModelCinematicGameRemainingTime","BlzGetModelCinematicGameShotCount","BlzGetMouseFocusUnit","BlzGetMouseScreenPosX","BlzGetMouseScreenPosY","BlzGetNumDoodads","BlzGetOriginFrame","BlzGetPlayerTownHallCount","BlzGetSpecialEffectScale","BlzGetTriggerFrame","BlzGetTriggerFrameEvent","BlzGetTriggerFrameText","BlzGetTriggerFrameValue","BlzGetTriggerPlayerIsKeyDown","BlzGetTriggerPlayerKey","BlzGetTriggerPlayerMetaKey","BlzGetTriggerPlayerMouseButton","BlzGetTriggerPlayerMousePosition","BlzGetTriggerPlayerMouseX","BlzGetTriggerPlayerMouseY","BlzGetTriggerSyncData","BlzGetTriggerSyncPrefix","BlzGetUnitAbility","BlzGetUnitAbilityByIndex","BlzGetUnitAbilityCooldown","BlzGetUnitAbilityCooldownPercent","BlzGetUnitAbilityCooldownRemaining","BlzGetUnitAbilityManaCost","BlzGetUnitAnimationDuration","BlzGetUnitAnimationDurationByIndex","BlzGetUnitArmor","BlzGetUnitAttackCooldown","BlzGetUnitBaseDamage","BlzGetUnitBooleanField","BlzGetUnitCollisionSize","BlzGetUnitDiceNumber","BlzGetUnitDiceSides","BlzGetUnitIntegerField","BlzGetUnitMaxHP","BlzGetUnitMaxMana","BlzGetUnitOrderCount","BlzGetUnitRealField","BlzGetUnitSkin","BlzGetUnitStringField","BlzGetUnitWeaponBooleanField","BlzGetUnitWeaponIntegerField","BlzGetUnitWeaponRealField","BlzGetUnitWeaponStringField","BlzGetUnitZ","BlzGroupAddGroupFast","BlzGroupGetSize","BlzGroupRemoveGroupFast","BlzGroupUnitAt","BlzHideCinematicPanels","BlzHideOriginFrames","BlzIsItemEquipped","BlzIsItemInBag","BlzIsKeyPressed","BlzIsLocalClientActive","BlzIsMetaKeyPressed","BlzIsMouseButtonPressed","BlzIsSelectionCircleEnabled","BlzIsSelectionEnabled","BlzIsTargetIndicatorEnabled","BlzIsTerrainPathableEx","BlzIsUnitInvulnerable","BlzIsUnitSelectable","BlzItemAddAbility","BlzItemRemoveAbility","BlzLoadTOCFile","BlzLockHUDScale","BlzPauseThematicMusicOnFocusLost","BlzPauseUnitEx","BlzPixelToFrameX","BlzPixelToFrameY","BlzPlayModelCinematicGameAtPosition","BlzPlaySpecialEffect","BlzPlaySpecialEffectWithTimeScale","BlzQueueBuildOrderById","BlzQueueImmediateOrderById","BlzQueueInstantPointOrderById","BlzQueueInstantTargetOrderById","BlzQueueNeutralImmediateOrderById","BlzQueueNeutralPointOrderById","BlzQueueNeutralTargetOrderById","BlzQueuePointOrderById","BlzQueueSpecialEffectAnimation","BlzQueueTargetOrderById","BlzRemoveAbilityBooleanLevelArrayField","BlzRemoveAbilityIntegerLevelArrayField","BlzRemoveAbilityRealLevelArrayField","BlzRemoveAbilityStringLevelArrayField","BlzRemoveEffect","BlzResetSpecialEffectMatrix","BlzResetUnitAttack","BlzResetUnitTalents","BlzSendSyncData","BlzSetAbilityActivatedExtendedTooltip","BlzSetAbilityActivatedIcon","BlzSetAbilityActivatedPosX","BlzSetAbilityActivatedPosY","BlzSetAbilityActivatedTooltip","BlzSetAbilityBooleanField","BlzSetAbilityBooleanLevelArrayField","BlzSetAbilityBooleanLevelField","BlzSetAbilityExtendedTooltip","BlzSetAbilityIcon","BlzSetAbilityIntegerField","BlzSetAbilityIntegerLevelArrayField","BlzSetAbilityIntegerLevelField","BlzSetAbilityPosX","BlzSetAbilityPosY","BlzSetAbilityRealField","BlzSetAbilityRealLevelArrayField","BlzSetAbilityRealLevelField","BlzSetAbilityResearchExtendedTooltip","BlzSetAbilityResearchTooltip","BlzSetAbilityStringField","BlzSetAbilityStringLevelArrayField","BlzSetAbilityStringLevelField","BlzSetAbilityTooltip","BlzSetCameraAllowsHotkeyTargetLock","BlzSetCinematicEnabledDE","BlzSetEventAttackType","BlzSetEventDamage","BlzSetEventDamageType","BlzSetEventWeaponType","BlzSetHDWaterColor","BlzSetHDWaterColorOverride","BlzSetHDWaterEdgeSoftness","BlzSetHDWaterEmissivity","BlzSetHDWaterEnvMapStrength","BlzSetHDWaterMaxOpacity","BlzSetHDWaterMinOpacity","BlzSetHDWaterReflectivity","BlzSetHDWaterVertexDisplacement","BlzSetHDWaterWaveStrength","BlzSetHeroProperName","BlzSetHUDScale","BlzSetItemBooleanField","BlzSetItemColor","BlzSetItemDescription","BlzSetItemExtendedTooltip","BlzSetItemIconPath","BlzSetItemIntegerField","BlzSetItemName","BlzSetItemRealField","BlzSetItemSkin","BlzSetItemStringField","BlzSetItemTooltip","BlzSetMinShadowCastingPointLightCount","BlzSetMousePos","BlzSetSingleDoodadAnimation","BlzSetSingleDoodadColor","BlzSetSpecialEffectAlpha","BlzSetSpecialEffectAnimation","BlzSetSpecialEffectAnimationBlendTime","BlzSetSpecialEffectColor","BlzSetSpecialEffectColorByPlayer","BlzSetSpecialEffectHeight","BlzSetSpecialEffectMatrixScale","BlzSetSpecialEffectOrientation","BlzSetSpecialEffectPitch","BlzSetSpecialEffectPosition","BlzSetSpecialEffectPositionLoc","BlzSetSpecialEffectRoll","BlzSetSpecialEffectScale","BlzSetSpecialEffectTime","BlzSetSpecialEffectTimeScale","BlzSetSpecialEffectX","BlzSetSpecialEffectY","BlzSetSpecialEffectYaw","BlzSetSpecialEffectZ","BlzSetTerrainFogColor","BlzSetTerrainFogDensity","BlzSetTerrainFogDrawOverSky","BlzSetTerrainFogHeightEnd","BlzSetTerrainFogHeightStart","BlzSetTerrainFogLinearEnd","BlzSetTerrainFogLinearStart","BlzSetTerrainFogMaxLinearDensity","BlzSetTerrainFogStyle","BlzSetTerrainFogZEnd","BlzSetTerrainFogZStart","BlzSetThematicMusicAbsoluteVolume","BlzSetUnitAbilityCooldown","BlzSetUnitAbilityCooldownPercent","BlzSetUnitAbilityCooldownRemaining","BlzSetUnitAbilityManaCost","BlzSetUnitArmor","BlzSetUnitAttackCooldown","BlzSetUnitBaseDamage","BlzSetUnitBooleanField","BlzSetUnitDiceNumber","BlzSetUnitDiceSides","BlzSetUnitFacingEx","BlzSetUnitIntegerField","BlzSetUnitMaxHP","BlzSetUnitMaxMana","BlzSetUnitName","BlzSetUnitRealField","BlzSetUnitSkin","BlzSetUnitStringField","BlzSetUnitWeaponBooleanField","BlzSetUnitWeaponIntegerField","BlzSetUnitWeaponRealField","BlzSetUnitWeaponStringField","BlzShowSkyBox","BlzShowTerrain","BlzShowUnitTeamGlow","BlzSpecialEffectAddSubAnimation","BlzSpecialEffectClearSubAnimations","BlzSpecialEffectRemoveSubAnimation","BlzStartRecording","BlzStartUnitAbilityCooldown","BlzTextAreaFrameSetAutoScroll","BlzTriggerInterrupt","BlzTriggerIsRunning","BlzTriggerRegisterFrameEvent","BlzTriggerRegisterPlayerKeyEvent","BlzTriggerRegisterPlayerSyncEvent","BlzUnitCancelTimedLife","BlzUnitCanEquipItemOfEquipmentType","BlzUnitClearOrders","BlzUnitDisableAbility","BlzUnitEnableAuras","BlzUnitEquipItem","BlzUnitExtendedInventorySize","BlzUnitForceStopOrder","BlzUnitHasAnyItemEquipped","BlzUnitHasItemBagged","BlzUnitHasItemEquipmentOfType","BlzUnitHasItemEquipped","BlzUnitHasLoadoutSlotEmpty","BlzUnitHeal","BlzUnitHideAbility","BlzUnitInterruptAttack","BlzUnitIsAlive","BlzUnitItemInBagSlot","BlzUnitItemInEquipmentSlot","BlzUnitUnequipItem","BlzUnitUnequipItemFromSlot","BlzUnlockHUDScale","CachePlayerHeroData","CameraSetDepthOfFieldScale","CameraSetFocalDistance","CameraSetSmoothingFactor","CameraSetSourceNoise","CameraSetSourceNoiseEx","CameraSetTargetNoise","CameraSetTargetNoiseEx","CameraSetupApply","CameraSetupApplyForceDuration","CameraSetupApplyForceDurationWithZ","CameraSetupApplyWithZ","CameraSetupGetDestPositionLoc","CameraSetupGetDestPositionX","CameraSetupGetDestPositionY","CameraSetupGetField","CameraSetupSetDestPosition","CameraSetupSetField","CaptainAtGoal","CaptainAttack","CaptainGoHome","CaptainGroupSize","CaptainInCombat","CaptainIsEmpty","CaptainIsFull","CaptainIsHome","CaptainReadiness","CaptainReadinessHP","CaptainReadinessMa","CaptainRetreating","CaptainVsPlayer","CaptainVsUnits","ChangeLevel","Cheat","ChooseRandomCreep","ChooseRandomItem","ChooseRandomItemEx","ChooseRandomItemExWithFilter","ChooseRandomItemExWithFilterAndIncludes","ChooseRandomNPBuilding","ClearCaptainTargets","ClearHarvestAI","ClearMapMusic","ClearSelection","ClearTextMessages","CommandAI","CommandsWaiting","Condition","ConvertUnits","CopySaveGame","Cos","CreateBlightedGoldmine","CreateCameraSetup","CreateCaptains","CreateCommandButtonEffect","CreateCorpse","CreateDeadDestructable","CreateDeadDestructableZ","CreateDefeatCondition","CreateDestructable","CreateDestructableZ","CreateFogModifierRadius","CreateFogModifierRadiusLoc","CreateFogModifierRect","CreateForce","CreateGroup","CreateImage","CreateItem","CreateItemPool","CreateLeaderboard","CreateLearnCommandButtonEffect","CreateMIDISound","CreateMinimapIcon","CreateMinimapIconAtLoc","CreateMinimapIconOnUnit","CreateMultiboard","CreateQuest","CreateRegion","CreateSound","CreateSoundFilenameWithLabel","CreateSoundFromLabel","CreateTextTag","CreateTimer","CreateTimerDialog","CreateTrackable","CreateTrigger","CreateUbersplat","CreateUnit","CreateUnitAtLoc","CreateUnitAtLocByName","CreateUnitByName","CreateUnitPool","CreateUpgradeCommandButtonEffect","CreepsOnMap","CripplePlayer","DebugFI","DebugS","DebugUnitID","DecUnitAbilityLevel","DefeatConditionSetDescription","DefineStartLocation","DefineStartLocationLoc","Deg2Rad","DestroyBoolExpr","DestroyCommandButtonEffect","DestroyCondition","DestroyDefeatCondition","DestroyEffect","DestroyFilter","DestroyFogModifier","DestroyForce","DestroyGroup","DestroyImage","DestroyItemPool","DestroyLeaderboard","DestroyLightning","DestroyMinimapIcon","DestroyMultiboard","DestroyQuest","DestroyTextTag","DestroyTimer","DestroyTimerDialog","DestroyTrigger","DestroyUbersplat","DestroyUnitPool","DestructableRestoreLife","DialogAddButton","DialogAddQuitButton","DialogClear","DialogCreate","DialogDestroy","DialogDisplay","DialogSetMessage","DisablePathing","DisableRestartMission","DisableTrigger","DisallowHeroGlowOnUnit","DisplayCineFilter","DisplayLoadDialog","DisplayText","DisplayTextI","DisplayTextII","DisplayTextIII","DisplayTextToPlayer","DisplayTimedTextFromPlayer","DisplayTimedTextToPlayer","DoAiScriptDebug","DoNotSaveReplay","EnableCameraBlocker","EnableDragSelect","EnableMinimapFilterButtons","EnableOcclusion","EnablePreSelect","EnableSelect","EnableTrigger","EnableUserControl","EnableUserUI","EnableWeatherEffect","EnableWorldFogBoundary","EndCinematicScene","EndGame","EndThematicMusic","EnumDestructablesInRect","EnumItemsInRect","ExecuteFunc","FillGuardPosts","Filter","FinishUbersplat","FirstOfGroup","FlashQuestDialogButton","FlushChildHashtable","FlushGameCache","FlushParentHashtable","FlushStoredBoolean","FlushStoredInteger","FlushStoredMission","FlushStoredReal","FlushStoredString","FlushStoredUnit","FogEnable","FogMaskEnable","FogModifierStart","FogModifierStop","ForceAddPlayer","ForceCampaignSelectScreen","ForceCinematicSubtitles","ForceClear","ForceEnumAllies","ForceEnumEnemies","ForceEnumPlayers","ForceEnumPlayersCounted","ForcePlayerStartLocation","ForceQuestDialogUpdate","ForceRemovePlayer","ForceUICancel","ForceUIKey","ForForce","ForGroup","GetAbilityEffect","GetAbilityEffectById","GetAbilitySound","GetAbilitySoundById","GetAIDifficulty","GetAiPlayer","GetAllianceTarget","GetAllyColorFilterState","GetBuilding","GetCameraFieldControlledByInput","GetCameraMargin","GetCreepCamp","GetCreepCampFilterState","GetCustomCampaignButtonVisible","GetDefaultDifficulty","GetDestructableLife","GetDestructableMaxLife","GetDestructableName","GetDestructableOccluderHeight","GetDestructableTypeId","GetDestructableX","GetDestructableY","GetDialogueSpeakerNameKey","GetDialogueTextKey","GetEnemyBase","GetEnemyExpansion","GetEnemyPower","GetExpansionFoe","GetExpansionPeon","GetExpansionX","GetExpansionY","GetExpiredTimer","GetGameTypeSelected","GetGoldOwned","GetHandleId","GetHeroAgi","GetHeroId","GetHeroInt","GetHeroLevelAI","GetHeroProperName","GetHeroSkillPoints","GetHeroStr","GetHeroXP","GetItemCharges","GetItemEquipmentType","GetItemLevel","GetItemPlayer","GetItemTag","GetItemType","GetItemTypeId","GetItemUserData","GetItemX","GetItemY","GetLastCommand","GetLastData","GetLightningColorA","GetLightningColorB","GetLightningColorG","GetLightningColorR","GetLocalizedHotkey","GetLocalizedString","GetLocationX","GetLocationY","GetLocationZ","GetMegaTarget","GetMinesOwned","GetNextExpansion","GetPlayerColor","GetPlayerController","GetPlayerName","GetPlayers","GetPlayerSelectable","GetPlayerSlotState","GetPlayerStartLocation","GetPlayerTaxRate","GetPlayerTeam","GetPlayerUnitTypeCount","GetRandomInt","GetRandomReal","GetRectCenterX","GetRectCenterY","GetRectMaxX","GetRectMaxY","GetRectMinX","GetRectMinY","GetResourceAmount","GetSoundDuration","GetSoundFileDuration","GetSoundIsLoading","GetSoundIsPlaying","GetStartLocPrio","GetStartLocPrioSlot","GetStoredBoolean","GetStoredInteger","GetStoredReal","GetStoredString","GetTeams","GetTerrainCliffLevel","GetTerrainType","GetTerrainVariance","GetTimeOfDayScale","GetTownUnitCount","GetUnitAbilityLevel","GetUnitAcquireRange","GetUnitBuildTime","GetUnitCount","GetUnitCountDone","GetUnitCurrentOrder","GetUnitDefaultAcquireRange","GetUnitDefaultFlyHeight","GetUnitDefaultPropWindow","GetUnitDefaultTurnSpeed","GetUnitFlyHeight","GetUnitGoldCost","GetUnitPointValue","GetUnitPointValueByType","GetUnitPropWindow","GetUnitTurnSpeed","GetUnitUserData","GetUnitWoodCost","GetUpgradeGoldCost","GetUpgradeLevel","GetUpgradeWoodCost","GetWidgetLife","GetWidgetX","GetWidgetY","GetWorldBounds","GroupAddUnit","GroupClear","GroupEnumUnitsInRange","GroupEnumUnitsInRangeCounted","GroupEnumUnitsInRangeOfLoc","GroupEnumUnitsInRangeOfLocCounted","GroupEnumUnitsInRect","GroupEnumUnitsInRectCounted","GroupEnumUnitsOfPlayer","GroupEnumUnitsOfType","GroupEnumUnitsOfTypeCounted","GroupEnumUnitsSelected","GroupImmediateOrder","GroupImmediateOrderById","GroupPointOrder","GroupPointOrderById","GroupPointOrderByIdLoc","GroupPointOrderLoc","GroupRemoveUnit","GroupTargetOrder","GroupTargetOrderById","GroupTimedLife","HarvestGold","HarvestWood","HaveSavedBoolean","HaveSavedHandle","HaveSavedInteger","HaveSavedReal","HaveSavedString","HaveStoredBoolean","HaveStoredInteger","HaveStoredReal","HaveStoredString","HaveStoredUnit","HeroGlowIsAllowedOnUnit","I2R","I2S","IgnoredUnits","IncUnitAbilityLevel","InitAssault","InitGameCache","InitHashtable","IsCineFilterDisplayed","IsDestructableInvulnerable","IsFogEnabled","IsFogMaskEnabled","IsGameTypeSupported","IsItemEquipped","IsItemIdPawnable","IsItemIdPowerup","IsItemIdSellable","IsItemInBag","IsItemInvulnerable","IsItemOwned","IsItemPawnable","IsItemPowerup","IsItemSellable","IsItemVisible","IsLeaderboardDisplayed","IsLocationInRegion","IsMapFlagSet","IsMultiboardDisplayed","IsMultiboardMinimized","IsNoDefeatCheat","IsNoVictoryCheat","IsPlayerRacePrefSet","IsPointBlighted","IsPointInRegion","IsQuestCompleted","IsQuestDiscovered","IsQuestEnabled","IsQuestFailed","IsQuestItemCompleted","IsQuestRequired","IssueBuildOrder","IssueBuildOrderById","IssueImmediateOrder","IssueImmediateOrderById","IssueInstantPointOrder","IssueInstantPointOrderById","IssueInstantTargetOrder","IssueInstantTargetOrderById","IssueNeutralImmediateOrder","IssueNeutralImmediateOrderById","IssueNeutralPointOrder","IssueNeutralPointOrderById","IssueNeutralTargetOrder","IssueNeutralTargetOrderById","IssuePointOrder","IssuePointOrderById","IssuePointOrderByIdLoc","IssuePointOrderLoc","IssueTargetOrder","IssueTargetOrderById","IsSuspendedXP","IsTerrainPathable","IsTimerDialogDisplayed","IsTowered","IsTriggerEnabled","IsTriggerWaitOnSleeps","IsUnitInRegion","IsUnitPaused","ItemPoolAddItemType","ItemPoolRemoveItemType","KillDestructable","KillSoundWhenDone","KillUnit","LeaderboardAddItem","LeaderboardClear","LeaderboardDisplay","LeaderboardGetItemCount","LeaderboardGetLabelText","LeaderboardGetPlayerIndex","LeaderboardHasPlayerItem","LeaderboardRemoveItem","LeaderboardRemovePlayerItem","LeaderboardSetItemLabel","LeaderboardSetItemLabelColor","LeaderboardSetItemStyle","LeaderboardSetItemValue","LeaderboardSetItemValueColor","LeaderboardSetLabel","LeaderboardSetLabelColor","LeaderboardSetSizeByItemCount","LeaderboardSetStyle","LeaderboardSetValueColor","LeaderboardSortItemsByLabel","LeaderboardSortItemsByPlayer","LeaderboardSortItemsByValue","LoadAbilityHandle","LoadBoolean","LoadBooleanExprHandle","LoadButtonHandle","LoadDefeatConditionHandle","LoadDestructableHandle","LoadDialogHandle","LoadEffectHandle","LoadFogModifierHandle","LoadFogStateHandle","LoadForceHandle","LoadFrameHandle","LoadGame","LoadGroupHandle","LoadHashtableHandle","LoadImageHandle","LoadInteger","LoadItemHandle","LoadItemPoolHandle","LoadLeaderboardHandle","LoadLightningHandle","LoadLocationHandle","LoadMultiboardHandle","LoadMultiboardItemHandle","LoadPlayerHandle","LoadQuestHandle","LoadQuestItemHandle","LoadReal","LoadRectHandle","LoadRegionHandle","LoadSoundHandle","LoadStr","LoadTextTagHandle","LoadTimerDialogHandle","LoadTimerHandle","LoadTrackableHandle","LoadTriggerActionHandle","LoadTriggerConditionHandle","LoadTriggerEventHandle","LoadTriggerHandle","LoadUbersplatHandle","LoadUnitHandle","LoadUnitPoolHandle","LoadWidgetHandle","LoadZepWave","Location","MeleeDifficulty","MergeUnits","MoveLightning","MoveLightningEx","MoveLocation","MoveRectTo","MoveRectToLoc","MultiboardClear","MultiboardDisplay","MultiboardGetColumnCount","MultiboardGetItem","MultiboardGetRowCount","MultiboardGetTitleText","MultiboardMinimize","MultiboardReleaseItem","MultiboardSetColumnCount","MultiboardSetItemIcon","MultiboardSetItemsIcon","MultiboardSetItemsStyle","MultiboardSetItemStyle","MultiboardSetItemsValue","MultiboardSetItemsValueColor","MultiboardSetItemsWidth","MultiboardSetItemValue","MultiboardSetItemValueColor","MultiboardSetItemWidth","MultiboardSetRowCount","MultiboardSetTitleText","MultiboardSetTitleTextColor","MultiboardSuppressDisplay","NewSoundEnvironment","Not","Or","PanCameraTo","PanCameraToTimed","PanCameraToTimedWithZ","PanCameraToWithZ","PauseCompAI","PauseGame","PauseTimer","PauseUnit","PingMinimap","PingMinimapEx","PlaceRandomItem","PlaceRandomUnit","PlayCinematic","PlayerGetLeaderboard","PlayerSetLeaderboard","PlayModelCinematic","PlayMusic","PlayMusicEx","PlayThematicMusic","PlayThematicMusicEx","PopLastCommand","Pow","Preload","PreloadEnd","PreloadEndEx","Preloader","PreloadGenClear","PreloadGenEnd","PreloadGenStart","PreloadRefresh","PreloadStart","PurchaseZeppelin","QuestCreateItem","QuestItemSetCompleted","QuestItemSetDescription","QuestSetCompleted","QuestSetDescription","QuestSetDiscovered","QuestSetEnabled","QuestSetFailed","QuestSetIconPath","QuestSetRequired","QuestSetTitle","QueueDestructableAnimation","QueueUnitAnimation","R2I","R2S","R2SW","Rad2Deg","Rect","RectFromLoc","RecycleGuardPosition","RegionAddCell","RegionAddCellAtLoc","RegionAddRect","RegionClearCell","RegionClearCellAtLoc","RegionClearRect","RegisterStackedSound","ReloadGame","ReloadGameCachesFromDisk","RemoveAllGuardPositions","RemoveDestructable","RemoveGuardPosition","RemoveInjuries","RemoveItem","RemoveItemFromAllStock","RemoveItemFromStock","RemoveLocation","RemovePlayer","RemoveRect","RemoveRegion","RemoveSavedBoolean","RemoveSavedHandle","RemoveSavedInteger","RemoveSaveDirectory","RemoveSavedReal","RemoveSavedString","RemoveSiege","RemoveUnit","RemoveUnitFromAllStock","RemoveUnitFromStock","RemoveWeatherEffect","RenameSaveDirectory","ResetCaptainLocs","ResetTerrainFog","ResetToGameCamera","ResetTrigger","ResetUbersplat","ResetUnitLookAt","RestartGame","RestoreUnit","ResumeMusic","ResumeTimer","ReturnGuardPosts","ReviveHero","ReviveHeroLoc","S2I","S2R","SaveAbilityHandle","SaveAgentHandle","SaveBoolean","SaveBooleanExprHandle","SaveButtonHandle","SaveDefeatConditionHandle","SaveDestructableHandle","SaveDialogHandle","SaveEffectHandle","SaveFogModifierHandle","SaveFogStateHandle","SaveForceHandle","SaveFrameHandle","SaveGame","SaveGameCache","SaveGameCheckpoint","SaveGameExists","SaveGroupHandle","SaveHashtableHandle","SaveImageHandle","SaveInteger","SaveItemHandle","SaveItemPoolHandle","SaveLeaderboardHandle","SaveLightningHandle","SaveLocationHandle","SaveMultiboardHandle","SaveMultiboardItemHandle","SavePlayerHandle","SaveQuestHandle","SaveQuestItemHandle","SaveReal","SaveRectHandle","SaveRegionHandle","SaveSoundHandle","SaveStr","SaveTextTagHandle","SaveTimerDialogHandle","SaveTimerHandle","SaveTrackableHandle","SaveTriggerActionHandle","SaveTriggerConditionHandle","SaveTriggerEventHandle","SaveTriggerHandle","SaveUbersplatHandle","SaveUnitHandle","SaveUnitPoolHandle","SaveWidgetHandle","SelectHeroSkill","SelectUnit","SetAllianceTarget","SetAllItemTypeSlots","SetAllUnitTypeSlots","SetAllyColorFilterState","SetAltMinimapIcon","SetAmphibious","SetBlight","SetBlightLoc","SetBlightPoint","SetBlightRect","SetCameraBounds","SetCameraField","SetCameraFieldControlledByInput","SetCameraOrientController","SetCameraPosition","SetCameraQuickPosition","SetCameraRotateMode","SetCameraTargetController","SetCampaignAI","SetCampaignAvailable","SetCampaignMenuRace","SetCampaignMenuRaceEx","SetCaptainChanges","SetCaptainHome","SetCineFilterBlendMode","SetCineFilterDuration","SetCineFilterEndColor","SetCineFilterEndUV","SetCineFilterStartColor","SetCineFilterStartUV","SetCineFilterTexMapFlags","SetCineFilterTexture","SetCinematicAudio","SetCinematicCamera","SetCinematicScene","SetCreatureDensity","SetCreepCampFilterState","SetCustomCampaignButtonVisible","SetDayNightModels","SetDefaultDifficulty","SetDefendPlayer","SetDestructableAnimation","SetDestructableAnimationSpeed","SetDestructableColor","SetDestructableInvulnerable","SetDestructableLife","SetDestructableMaxLife","SetDestructableOccluderHeight","SetDestructableVertexColor","SetDialogueSpeakerNameKey","SetDialogueTextKey","SetDoodadAnimation","SetDoodadAnimationRect","SetDoodadColor","SetDoodadColorRect","SetEdCinematicAvailable","SetEnemyStartLocPrio","SetEnemyStartLocPrioCount","SetExpansion","SetFloatGameState","SetFogStateRadius","SetFogStateRadiusLoc","SetFogStateRect","SetGameDifficulty","SetGamePlacement","SetGameSpeed","SetGameTypeSupported","SetGroupsFlee","SetHDWaterParams","SetHDWaterParamsEx","SetHeroAgi","SetHeroesBuyItems","SetHeroesFlee","SetHeroesTakeItems","SetHeroInt","SetHeroLevel","SetHeroLevels","SetHeroStr","SetHeroXP","SetIgnoreInjured","SetImageAboveWater","SetImageColor","SetImageConstantHeight","SetImagePosition","SetImageRender","SetImageRenderAlways","SetImageType","SetIntegerGameState","SetIntroShotModel","SetIntroShotText","SetItemCharges","SetItemColor","SetItemDropID","SetItemDropOnDeath","SetItemDroppable","SetItemInvulnerable","SetItemPawnable","SetItemPlayer","SetItemPosition","SetItemTypeSlots","SetItemUserData","SetItemVisible","SetLightningColor","SetMapDescription","SetMapFlag","SetMapMusic","SetMapName","SetMaxCheckpointSaves","SetMeleeAI","SetMinimapIconOrphanDestroy","SetMinimapIconVisible","SetMissionAvailable","SetMusicPlayPosition","SetMusicVolume","SetNewHeroes","SetOpCinematicAvailable","SetPeonsRepair","SetPlayerAbilityAvailable","SetPlayerAlliance","SetPlayerColor","SetPlayerController","SetPlayerName","SetPlayerOnScoreScreen","SetPlayerRacePreference","SetPlayerRaceSelectable","SetPlayerRaceSkin","SetPlayers","SetPlayerStartLocation","SetPlayerState","SetPlayerTaxRate","SetPlayerTeam","SetPlayerUnitsOwner","SetPortraitLight","SetProduce","SetRandomPaths","SetRandomSeed","SetRect","SetRectFromLoc","SetReplacementCount","SetReservedLocalHeroButtons","SetResourceAmount","SetResourceDensity","SetSkyModel","SetSlowChopping","SetSmartArtillery","SetSoundChannel","SetSoundConeAngles","SetSoundConeOrientation","SetSoundDistanceCutoff","SetSoundDistances","SetSoundDuration","SetSoundFacialAnimationGroupLabel","SetSoundFacialAnimationLabel","SetSoundFacialAnimationSetFilepath","SetSoundParamsFromLabel","SetSoundPitch","SetSoundPlayPosition","SetSoundPosition","SetSoundVelocity","SetSoundVolume","SetStagePoint","SetStartLocPrio","SetStartLocPrioCount","SetTargetHeroes","SetTeams","SetTerrainFog","SetTerrainFogEx","SetTerrainFogExV","SetTerrainPathable","SetTerrainType","SetTextTagAge","SetTextTagColor","SetTextTagFadepoint","SetTextTagLifespan","SetTextTagPermanent","SetTextTagPos","SetTextTagPosUnit","SetTextTagSuspended","SetTextTagText","SetTextTagVelocity","SetTextTagVisibility","SetThematicMusicPlayPosition","SetThematicMusicVolume","SetTimeOfDayScale","SetTutorialCleared","SetUbersplatRender","SetUbersplatRenderAlways","SetUnitAbilityLevel","SetUnitAcquireRange","SetUnitAnimation","SetUnitAnimationByIndex","SetUnitAnimationWithRarity","SetUnitBlendTime","SetUnitColor","SetUnitCreepGuard","SetUnitExploded","SetUnitFacing","SetUnitFacingTimed","SetUnitFlyHeight","SetUnitFog","SetUnitInvulnerable","SetUnitLookAt","SetUnitMoveSpeed","SetUnitOwner","SetUnitPathing","SetUnitPosition","SetUnitPositionLoc","SetUnitPropWindow","SetUnitRescuable","SetUnitRescueRange","SetUnitScale","SetUnitsFlee","SetUnitState","SetUnitTimeScale","SetUnitTurnSpeed","SetUnitTypeSlots","SetUnitUseFood","SetUnitUserData","SetUnitVertexColor","SetUnitX","SetUnitY","SetUpgrade","SetWatchMegaTargets","SetWaterBaseColor","SetWaterDeforms","SetWidgetLife","ShiftTownSpot","ShowDestructable","ShowImage","ShowInterface","ShowUbersplat","ShowUnit","Sin","SkinManagerGetLocalPath","Sleep","SquareRoot","StartCampaignAI","StartGetEnemyBase","StartMeleeAI","StartSound","StartSoundEx","StartThread","StopCamera","StopGathering","StopMusic","StopSound","StoreBoolean","StoreInteger","StoreReal","StoreString","StoreUnit","StringCase","StringHash","StringLength","SubString","SuicidePlayer","SuicidePlayerUnits","SuicideUnit","SuicideUnitEx","SuspendHeroXP","SuspendTimeOfDay","SyncSelections","SyncStoredBoolean","SyncStoredInteger","SyncStoredReal","SyncStoredString","SyncStoredUnit","Tan","TeleportCaptain","TerrainDeformCrater","TerrainDeformRandom","TerrainDeformRipple","TerrainDeformStop","TerrainDeformStopAll","TerrainDeformWave","TimerDialogDisplay","TimerDialogSetRealTimeRemaining","TimerDialogSetSpeed","TimerDialogSetTimeColor","TimerDialogSetTitle","TimerDialogSetTitleColor","TimerGetElapsed","TimerGetRemaining","TimerGetTimeout","TimerStart","TownHasHall","TownHasMine","TownThreatened","TownWithMine","TriggerAddAction","TriggerAddCondition","TriggerClearActions","TriggerClearConditions","TriggerEvaluate","TriggerExecute","TriggerExecuteWait","TriggerRegisterCommandEvent","TriggerRegisterDeathEvent","TriggerRegisterDialogButtonEvent","TriggerRegisterDialogEvent","TriggerRegisterEnterRegion","TriggerRegisterFilterUnitEvent","TriggerRegisterGameEvent","TriggerRegisterGameStateEvent","TriggerRegisterLeaveRegion","TriggerRegisterPlayerAllianceChange","TriggerRegisterPlayerChatEvent","TriggerRegisterPlayerEvent","TriggerRegisterPlayerStateEvent","TriggerRegisterPlayerUnitEvent","TriggerRegisterTimerEvent","TriggerRegisterTimerExpireEvent","TriggerRegisterTrackableHitEvent","TriggerRegisterTrackableTrackEvent","TriggerRegisterUnitEvent","TriggerRegisterUnitInRange","TriggerRegisterUnitStateEvent","TriggerRegisterUpgradeCommandEvent","TriggerRegisterVariableEvent","TriggerRemoveAction","TriggerRemoveCondition","TriggerSleepAction","TriggerSyncReady","TriggerSyncStart","TriggerWaitForSound","TriggerWaitOnSleeps","UnitAddAbility","UnitAddIndicator","UnitAddItem","UnitAddItemById","UnitAddItemToSlotById","UnitAddSleep","UnitAddSleepPerm","UnitAddType","UnitAlive","UnitApplyTimedLife","UnitCanEquipItemOfEquipmentType","UnitCanSleep","UnitCanSleepPerm","UnitCountBuffsEx","UnitDamagePoint","UnitDamageTarget","UnitDropItemPoint","UnitDropItemSlot","UnitDropItemTarget","UnitEquipItem","UnitExtendedInventorySize","UnitHasAnyItemEquiped","UnitHasBuffsEx","UnitHasItem","UnitHasItemBagged","UnitHasItemEquipmentOfType","UnitHasItemEquipped","UnitHasLoadoutSlotEmpty","UnitIgnoreAlarm","UnitIgnoreAlarmToggled","UnitInventorySize","UnitInvis","UnitIsSleeping","UnitItemInBagSlot","UnitItemInEquipmentSlot","UnitItemInSlot","UnitMakeAbilityPermanent","UnitModifySkillPoints","UnitPauseTimedLife","UnitPoolAddUnitType","UnitPoolRemoveUnitType","UnitRemoveAbility","UnitRemoveBuffs","UnitRemoveBuffsEx","UnitRemoveItem","UnitRemoveItemFromSlot","UnitRemoveType","UnitResetCooldown","UnitSetConstructionProgress","UnitSetUpgradeProgress","UnitSetUsesAltIcon","UnitShareVision","UnitStripHeroLevel","UnitSuspendDecay","UnitUnequipItem","UnitUnequipItemFromSlot","UnitUseItem","UnitUseItemPoint","UnitUseItemTarget","UnitWakeUp","UnregisterStackedSound","Unsummon","VersionCompatible","VersionGet","VersionSupported","VolumeGroupReset","VolumeGroupSetVolume","WaitGetEnemyBase","WaygateActivate","WaygateGetDestinationX","WaygateGetDestinationY","WaygateIsActive","WaygateSetDestination"],du=["AbortCinematicFadeBJ","AcosBJ","AddHeroXPSwapped","AddItemToStockBJ","AddLightningLoc","AddResourceAmountBJ","AddSpecialEffectLocBJ","AddSpecialEffectTargetUnitBJ","AddUnitAnimationPropertiesBJ","AddUnitToStockBJ","AddWeatherEffectSaveLast","AdjustCameraBoundsBJ","AdjustCameraBoundsForPlayerBJ","AdjustPlayerStateBJ","AdjustPlayerStateSimpleBJ","AllowHeroGlowOnAllUnitsBJ","AllowHeroGlowOnUnitBJ","AllowVictoryDefeat","AngleBetweenPoints","AsinBJ","Atan2BJ","AtanBJ","AttachSoundToUnitBJ","BJDebugMsg","BlightGoldMineForPlayer","BlightGoldMineForPlayerBJ","BlzAddAbilityBooleanLevelArrayFieldBJ","BlzAddAbilityIntegerLevelArrayFieldBJ","BlzAddAbilityRealLevelArrayFieldBJ","BlzAddAbilityStringLevelArrayFieldBJ","BlzAllUnitsEnableAurasBJ","BlzAllUnitsEnableAurasBJEnum","BlzClearHDWaterColorOverrideBJ","BlzEnableAuras","BlzIsLastInstanceObjectFunctionSuccessful","BlzItemAddAbilityBJ","BlzItemRemoveAbilityBJ","BlzRemoveAbilityBooleanLevelArrayFieldBJ","BlzRemoveAbilityIntegerLevelArrayFieldBJ","BlzRemoveAbilityRealLevelArrayFieldBJ","BlzRemoveAbilityStringLevelArrayFieldBJ","BlzSetAbilityBooleanFieldBJ","BlzSetAbilityBooleanLevelArrayFieldBJ","BlzSetAbilityBooleanLevelFieldBJ","BlzSetAbilityIntegerFieldBJ","BlzSetAbilityIntegerLevelArrayFieldBJ","BlzSetAbilityIntegerLevelFieldBJ","BlzSetAbilityRealFieldBJ","BlzSetAbilityRealLevelArrayFieldBJ","BlzSetAbilityRealLevelFieldBJ","BlzSetAbilityStringFieldBJ","BlzSetAbilityStringLevelArrayFieldBJ","BlzSetAbilityStringLevelFieldBJ","BlzSetHDWaterColorBJ","BlzSetHDWaterColorOverrideBJ","BlzSetHDWaterEdgeSoftnessBJ","BlzSetHDWaterEmissivityBJ","BlzSetHDWaterEnvMapStrengthBJ","BlzSetHDWaterMaxOpacityBJ","BlzSetHDWaterMinOpacityBJ","BlzSetHDWaterReflectivityBJ","BlzSetHDWaterVertexDisplacementBJ","BlzSetHDWaterWaveStrengthBJ","BlzSetItemBooleanFieldBJ","BlzSetItemIntegerFieldBJ","BlzSetItemRealFieldBJ","BlzSetItemStringFieldBJ","BlzSetSingleDoodadAnimationBJ","BlzSetSingleDoodadColorBJ","BlzSetTerrainFogColorBJ","BlzSetTerrainFogDensityBJ","BlzSetTerrainFogDrawOverSkyBJ","BlzSetTerrainFogHeightEndBJ","BlzSetTerrainFogHeightStartBJ","BlzSetTerrainFogLinearEndBJ","BlzSetTerrainFogLinearStartBJ","BlzSetTerrainFogMaxLinearDensityBJ","BlzSetTerrainFogStyleBJ","BlzSetTerrainFogZEndBJ","BlzSetTerrainFogZStartBJ","BlzSetUnitBooleanFieldBJ","BlzSetUnitIntegerFieldBJ","BlzSetUnitRealFieldBJ","BlzSetUnitStringFieldBJ","BlzSetUnitWeaponBooleanFieldBJ","BlzSetUnitWeaponIntegerFieldBJ","BlzSetUnitWeaponRealFieldBJ","BlzSetUnitWeaponStringFieldBJ","CameraClearNoiseForPlayer","CameraResetSmoothingFactorBJ","CameraSetEQNoiseForPlayer","CameraSetSmoothingFactorBJ","CameraSetSourceNoiseForPlayer","CameraSetTargetNoiseForPlayer","CameraSetupApplyForPlayer","CameraSetupApplyForPlayerSmooth","CameraSetupGetFieldSwap","CampaignMinimapIconLocBJ","CampaignMinimapIconUnitBJ","CancelCineSceneBJ","ChangeElevatorHeight","ChangeElevatorWallBlocker","ChangeElevatorWalls","CheckInitPlayerSlotAvailability","CheckItemcodeStatus","CheckItemStatus","ChooseRandomCreepBJ","ChooseRandomItemBJ","ChooseRandomItemExBJ","ChooseRandomItemExWithFilterAndIncludesBJ","ChooseRandomItemExWithFilterBJ","ChooseRandomNPBuildingBJ","CinematicFadeBJ","CinematicFadeCommonBJ","CinematicFilterGenericBJ","CinematicModeBJ","CinematicModeExBJ","ClearMapMusicBJ","ClearSelectionForPlayer","ClearTextMessagesBJ","ClearWantDestroyGroupBJ","CommentString","CompareLocationsBJ","CompareRectsBJ","ConditionalTriggerExecute","ConfigureNeutralVictim","ContinueCinematicFadeAfterBJ","ContinueCinematicFadeBJ","ConvertedPlayer","CopySaveGameBJ","CosBJ","CountLivingPlayerUnitsOfTypeId","CountPlayersInForceBJ","CountPlayersInForceEnum","CountUnitsInGroup","CountUnitsInGroupEnum","CreateBuildCommandButtonEffectBJ","CreateCommandButtonEffectBJ","CreateCommonCommandButtonEffectBJ","CreateCorpseLocBJ","CreateDeadDestructableLocBJ","CreateDefeatConditionBJ","CreateDestructableLoc","CreateFogModifierRadiusLocBJ","CreateFogModifierRadiusLocSimple","CreateFogModifierRectBJ","CreateFogModifierRectSimple","CreateImageBJ","CreateItemLoc","CreateLeaderboardBJ","CreateLearnCommandButtonEffectBJ","CreateMinimapIconAtLocBJ","CreateMinimapIconBJ","CreateMinimapIconOnUnitBJ","CreateMultiboardBJ","CreateNUnitsAtLoc","CreateNUnitsAtLocFacingLocBJ","CreatePermanentCorpseLocBJ","CreateQuestBJ","CreateQuestItemBJ","CreateTextTagLocBJ","CreateTextTagUnitBJ","CreateTimerBJ","CreateTimerDialogBJ","CreateTrainCommandButtonEffectBJ","CreateUbersplatBJ","CreateUnitAtLocSaveLast","CreateUpgradeCommandButtonEffectBJ","CustomDefeatBJ","CustomDefeatDialogBJ","CustomDefeatLoadBJ","CustomDefeatQuitBJ","CustomDefeatReduceDifficultyBJ","CustomDefeatRestartBJ","CustomVictoryBJ","CustomVictoryDialogBJ","CustomVictoryOkBJ","CustomVictoryQuitBJ","CustomVictorySkipBJ","DecUnitAbilityLevelSwapped","DefeatConditionSetDescriptionBJ","DelayedSuspendDecay","DelayedSuspendDecayBoneEnum","DelayedSuspendDecayCreate","DelayedSuspendDecayFleshEnum","DelayedSuspendDecayStopAnimEnum","DestroyDefeatConditionBJ","DestroyEffectAfterTimeBJ","DestroyEffectAsyncBJ","DestroyEffectBJ","DestroyLeaderboardBJ","DestroyLightningBJ","DestroyMultiboardBJ","DestroyQuestBJ","DestroyTextTagBJ","DestroyTimerBJ","DestroyTimerDialogBJ","DestructableAddIndicatorBJ","DetectGameStarted","DialogAddButtonBJ","DialogAddButtonWithHotkeyBJ","DialogClearBJ","DialogDisplayBJ","DialogSetMessageBJ","DisallowHeroGlowOnAllUnitsBJ","DisallowHeroGlowOnUnitBJ","DisplayCineFilterBJ","DisplayTextToForce","DisplayTimedTextToForce","DistanceBetweenPoints","DoesUnitGenerateAlarms","DoNothing","DoTransmissionBasicsXYBJ","EnableCreepSleepBJ","EnableDawnDusk","EnableOcclusionBJ","EnableWorldFogBoundaryBJ","EndGameBJ","EndThematicMusicBJ","EnumDestructablesInCircleBJ","EnumDestructablesInCircleBJFilter","EnumDestructablesInRectAll","EnumItemsInRectBJ","EnumUnitsSelected","ExplodeUnitBJ","FFAInitPlayerSlots","FindElevatorWallBlockerEnum","FinishCinematicFadeAfterBJ","FinishCinematicFadeBJ","FlashQuestDialogButtonBJ","FlushChildHashtableBJ","FlushGameCacheBJ","FlushParentHashtableBJ","FlushStoredMissionBJ","FogEnableOff","FogEnableOn","FogMaskEnableOff","FogMaskEnableOn","ForceAddPlayerSimple","ForceCinematicSubtitlesBJ","ForcePickRandomPlayer","ForcePickRandomPlayerEnum","ForceRemovePlayerSimple","ForceSetLeaderboardBJ","ForceUICancelBJ","ForceUIKeyBJ","ForGroupBJ","GameOverDialogBJ","GetAbilityEffectBJ","GetAbilityName","GetAbilitySoundBJ","GetAttackedUnitBJ","GetBooleanAnd","GetBooleanOr","GetCameraBoundsMapRect","GetClickedButtonBJ","GetClickedDialogBJ","GetConvertedPlayerId","GetCurrentCameraBoundsMapRectBJ","GetCurrentCameraSetup","GetDestructableLoc","GetDyingDestructable","GetElevatorHeight","GetEntireMapRect","GetEquipmentInventoryIndexOfEquipmentTypeBJ","GetEquipmentInventoryIndexOfItemTypeBJ","GetFadeFromSeconds","GetFadeFromSecondsAsReal","GetForceOfPlayer","GetForLoopIndexA","GetForLoopIndexB","GetHandleIdBJ","GetHeroStatBJ","GetInventoryBagIndexOfEquipmentTypeBJ","GetInventoryBagIndexOfItemTypeBJ","GetInventoryIndexOfItemTypeBJ","GetIssuedOrderIdBJ","GetItemEquippedByHeroOfEquipmentTypeBJ","GetItemEquippedByHeroOfTypeBJ","GetItemLifeBJ","GetItemLoc","GetItemOfEquipmentTypeFromUnitBagBJ","GetItemOfTypeFromUnitBagBJ","GetItemOfTypeFromUnitBJ","GetKillingUnitBJ","GetLastCreatedButtonBJ","GetLastCreatedCommandButtonEffectBJ","GetLastCreatedDefeatConditionBJ","GetLastCreatedDestructable","GetLastCreatedEffectBJ","GetLastCreatedFogModifier","GetLastCreatedGameCacheBJ","GetLastCreatedGroup","GetLastCreatedGroupEnum","GetLastCreatedHashtableBJ","GetLastCreatedImage","GetLastCreatedItem","GetLastCreatedLeaderboard","GetLastCreatedLightningBJ","GetLastCreatedMinimapIcon","GetLastCreatedMultiboard","GetLastCreatedQuestBJ","GetLastCreatedQuestItemBJ","GetLastCreatedTerrainDeformation","GetLastCreatedTextTag","GetLastCreatedTimerBJ","GetLastCreatedTimerDialogBJ","GetLastCreatedUbersplat","GetLastCreatedUnit","GetLastCreatedWeatherEffect","GetLastEquippedItem","GetLastHauntedGoldMine","GetLastPlayedMusic","GetLastPlayedSound","GetLastRemovedItem","GetLastReplacedUnitBJ","GetLastRestoredUnitBJ","GetLastTransmissionDurationBJ","GetLastUnequippedItem","GetLearnedSkillBJ","GetLightningColorABJ","GetLightningColorBBJ","GetLightningColorGBJ","GetLightningColorRBJ","GetLoadedUnitBJ","GetPlayableMapRect","GetPlayerHandicapBJ","GetPlayerHandicapDamageBJ","GetPlayerHandicapReviveTimeBJ","GetPlayerHandicapXPBJ","GetPlayersAll","GetPlayersAllies","GetPlayersByMapControl","GetPlayersEnemies","GetPlayersMatching","GetPlayerStartLocationLoc","GetPlayerStartLocationX","GetPlayerStartLocationY","GetPlayerTaxRateBJ","GetPlayerTechCountSimple","GetPlayerTechMaxAllowedSwap","GetRandomDirectionDeg","GetRandomLocInRect","GetRandomPercentageBJ","GetRandomSubGroup","GetRandomSubGroupEnum","GetRectCenter","GetRectFromCircleBJ","GetRectHeightBJ","GetRectWidthBJ","GetSoundDurationBJ","GetSoundFileDurationBJ","GetSoundIsPlayingBJ","GetStoredBooleanBJ","GetStoredIntegerBJ","GetStoredRealBJ","GetStoredStringBJ","GetTerrainCliffLevelBJ","GetTerrainTypeBJ","GetTerrainVarianceBJ","GetTimeOfDay","GetTimeOfDayScalePercentBJ","GetTransmissionDuration","GetTransportUnitBJ","GetUnitAbilityLevelSwapped","GetUnitDefaultPropWindowBJ","GetUnitLifePercent","GetUnitManaPercent","GetUnitPropWindowBJ","GetUnitsInRangeOfLocAll","GetUnitsInRangeOfLocMatching","GetUnitsInRectAll","GetUnitsInRectMatching","GetUnitsInRectOfPlayer","GetUnitsInRectOfPlayerFilter","GetUnitsOfPlayerAll","GetUnitsOfPlayerAndTypeId","GetUnitsOfPlayerAndTypeIdFilter","GetUnitsOfPlayerMatching","GetUnitsOfTypeIdAll","GetUnitsOfTypeIdAllFilter","GetUnitsSelectedAll","GetUnitStatePercent","GetUnitStateSwap","GetWantDestroyGroupBJ","GroupAddGroup","GroupAddGroupEnum","GroupAddUnitSimple","GroupImmediateOrderBJ","GroupPickRandomUnit","GroupPickRandomUnitEnum","GroupPointOrderLocBJ","GroupRemoveGroup","GroupRemoveGroupEnum","GroupRemoveUnitSimple","GroupTargetDestructableOrder","GroupTargetItemOrder","GroupTargetOrderBJ","GroupTrainOrderByIdBJ","HaveSavedValue","HaveStoredValue","HeroGlowIsAllowedOnUnitBJ","IAbsBJ","IMaxBJ","IMinBJ","IncUnitAbilityLevelSwapped","InitBlizzard","InitBlizzardGlobals","InitDNCSounds","InitGameCacheBJ","InitGenericPlayerSlots","InitHashtableBJ","InitMapRects","InitNeutralBuildings","InitQueuedTriggers","InitRescuableBehaviorBJ","InitSummonableCaps","IntegerTertiaryOp","IsCustomCampaignButtonVisibile","IsDawnDuskEnabled","IsDestructableAliveBJ","IsDestructableDeadBJ","IsDestructableInvulnerableBJ","ISignBJ","IsItemHiddenBJ","IsKeyPressedBJ","IsMetaKeyPressedBJ","IsMouseButtonPressedBJ","IsPlayerFlagSetBJ","IsPlayerSlotState","IsPointBlightedBJ","IssueBuildOrderByIdLocBJ","IssueHauntOrderAtLocBJ","IssueHauntOrderAtLocBJFilter","IssueImmediateOrderBJ","IssuePointOrderLocBJ","IssueTargetDestructableOrder","IssueTargetItemOrder","IssueTargetOrderBJ","IssueTrainOrderByIdBJ","IssueUpgradeOrderByIdBJ","IsTerrainPathableBJ","IsTriggerQueuedBJ","IsTriggerQueueEmptyBJ","IsUnitAliveBJ","IsUnitDeadBJ","IsUnitGroupDeadBJ","IsUnitGroupDeadBJEnum","IsUnitGroupEmptyBJ","IsUnitGroupEmptyBJEnum","IsUnitGroupInRectBJ","IsUnitGroupInRectBJEnum","IsUnitHiddenBJ","IsUnitIllusionBJ","IsUnitInTransportBJ","IsUnitLoadedBJ","IsUnitPausedBJ","ItemAddIndicatorBJ","KillSoundWhenDoneBJ","LeaderboardAddItemBJ","LeaderboardDisplayBJ","LeaderboardGetIndexedPlayerBJ","LeaderboardGetItemCountBJ","LeaderboardGetPlayerIndexBJ","LeaderboardHasPlayerItemBJ","LeaderboardRemovePlayerItemBJ","LeaderboardResizeBJ","LeaderboardSetLabelBJ","LeaderboardSetLabelColorBJ","LeaderboardSetPlayerItemLabelBJ","LeaderboardSetPlayerItemLabelColorBJ","LeaderboardSetPlayerItemStyleBJ","LeaderboardSetPlayerItemValueBJ","LeaderboardSetPlayerItemValueColorBJ","LeaderboardSetStyleBJ","LeaderboardSetValueColorBJ","LeaderboardSortItemsBJ","LeaderboardSortItemsByLabelBJ","LeaderboardSortItemsByPlayerBJ","LivingPlayerUnitsOfTypeIdFilter","LoadAbilityHandleBJ","LoadBooleanBJ","LoadBooleanExprHandleBJ","LoadButtonHandleBJ","LoadDefeatConditionHandleBJ","LoadDestructableHandleBJ","LoadDialogHandleBJ","LoadEffectHandleBJ","LoadFogModifierHandleBJ","LoadFogStateHandleBJ","LoadForceHandleBJ","LoadGameBJ","LoadGroupHandleBJ","LoadHashtableHandleBJ","LoadImageHandleBJ","LoadIntegerBJ","LoadItemHandleBJ","LoadItemPoolHandleBJ","LoadLeaderboardHandleBJ","LoadLightningHandleBJ","LoadLocationHandleBJ","LoadMultiboardHandleBJ","LoadMultiboardItemHandleBJ","LoadPlayerHandleBJ","LoadQuestHandleBJ","LoadQuestItemHandleBJ","LoadRealBJ","LoadRectHandleBJ","LoadRegionHandleBJ","LoadSoundHandleBJ","LoadStringBJ","LoadTextTagHandleBJ","LoadTimerDialogHandleBJ","LoadTimerHandleBJ","LoadTrackableHandleBJ","LoadTriggerActionHandleBJ","LoadTriggerConditionHandleBJ","LoadTriggerEventHandleBJ","LoadTriggerHandleBJ","LoadUbersplatHandleBJ","LoadUnitHandleBJ","LoadUnitPoolHandleBJ","LoadWidgetHandleBJ","LockGameSpeedBJ","LockGuardPosition","MakeUnitRescuableToForceBJ","MakeUnitRescuableToForceBJEnum","MakeUnitsPassiveForPlayer","MakeUnitsPassiveForPlayerEnum","MakeUnitsPassiveForTeam","MarkGameStarted","MeleeCheckAddedUnit","MeleeCheckForCrippledPlayers","MeleeCheckForLosersAndVictors","MeleeCheckForVictors","MeleeCheckLostUnit","MeleeClearExcessUnit","MeleeClearExcessUnits","MeleeClearNearbyUnits","MeleeCrippledPlayerTimeout","MeleeDefeatDialogBJ","MeleeDoDefeat","MeleeDoDefeatEnum","MeleeDoDrawEnum","MeleeDoLeave","MeleeDoVictoryEnum","MeleeEnumFindNearestMine","MeleeExposeAllPlayers","MeleeExposePlayer","MeleeFindNearestMine","MeleeGetAllyCount","MeleeGetAllyKeyStructureCount","MeleeGetAllyStructureCount","MeleeGetCrippledRevealedMessage","MeleeGetCrippledTimerMessage","MeleeGetCrippledWarningMessage","MeleeGetLocWithinRect","MeleeGetNearestValueWithin","MeleeGetProjectedLoc","MeleeGrantHeroItems","MeleeGrantItemsToHero","MeleeGrantItemsToHiredHero","MeleeGrantItemsToTrainedHero","MeleeInitPlayerSlots","MeleeInitVictoryDefeat","MeleePlayerIsCrippled","MeleePlayerIsOpponent","MeleeRandomHeroLoc","MeleeRemoveObservers","MeleeStartingAI","MeleeStartingHeroLimit","MeleeStartingResources","MeleeStartingUnits","MeleeStartingUnitsForPlayer","MeleeStartingUnitsHuman","MeleeStartingUnitsNightElf","MeleeStartingUnitsOrc","MeleeStartingUnitsUndead","MeleeStartingUnitsUnknownRace","MeleeStartingVisibility","MeleeTournamentFinishNowRuleA","MeleeTrainedUnitIsHeroBJFilter","MeleeTriggerActionAllianceChange","MeleeTriggerActionConstructCancel","MeleeTriggerActionPlayerDefeated","MeleeTriggerActionPlayerLeft","MeleeTriggerActionUnitConstructionStart","MeleeTriggerActionUnitDeath","MeleeTriggerTournamentFinishNow","MeleeTriggerTournamentFinishSoon","MeleeVictoryDialogBJ","MeleeWasUserPlayer","ModifyGateBJ","ModifyHeroSkillPoints","ModifyHeroStat","ModuloInteger","ModuloReal","MoveLightningLoc","MultiboardAllowDisplayBJ","MultiboardDisplayBJ","MultiboardMinimizeBJ","MultiboardSetItemColorBJ","MultiboardSetItemIconBJ","MultiboardSetItemStyleBJ","MultiboardSetItemValueBJ","MultiboardSetItemWidthBJ","MultiboardSetTitleTextColorBJ","NearbyElevatorExists","NearbyElevatorExistsEnum","NudgeItemsInRectEnum","NudgeObjectsInRect","NudgeUnitsInRectEnum","OffsetLocation","OffsetRectBJ","OneOnOneInitPlayerSlots","OrderId2StringBJ","PanCameraToForPlayer","PanCameraToLocForPlayer","PanCameraToTimedForPlayer","PanCameraToTimedLocForPlayer","PanCameraToTimedLocWithZForPlayer","PauseAllUnitsBJ","PauseAllUnitsBJEnum","PauseGameOff","PauseGameOn","PauseTimerBJ","PauseUnitBJ","PercentTo255","PercentToInt","PerformStockUpdates","PickMeleeAI","PingMinimapForForce","PingMinimapForForceEx","PingMinimapForPlayer","PingMinimapLocForForce","PingMinimapLocForForceEx","PingMinimapLocForPlayer","PlayDialogueFromSpeakerEx","PlayDialogueFromSpeakerTypeEx","PlayerGetLeaderboardBJ","PlayersAreCoAllied","PlayMusicBJ","PlayMusicExBJ","PlaySound","PlaySoundAtPointBJ","PlaySoundBJ","PlaySoundFromOffsetBJ","PlaySoundOnUnitBJ","PlayThematicMusicBJ","PlayThematicMusicExBJ","PolarProjectionBJ","PolledWait","PostTriggerExecuteBJ","QuestItemSetCompletedBJ","QuestItemSetDescriptionBJ","QuestMessageBJ","QuestSetCompletedBJ","QuestSetDescriptionBJ","QuestSetDiscoveredBJ","QuestSetEnabledBJ","QuestSetFailedBJ","QuestSetTitleBJ","QueueDestructableAnimationBJ","QueuedTriggerAddBJ","QueuedTriggerAttemptExec","QueuedTriggerCheck","QueuedTriggerClearBJ","QueuedTriggerClearInactiveBJ","QueuedTriggerCountBJ","QueuedTriggerDoneBJ","QueuedTriggerGetIndex","QueuedTriggerRemoveBJ","QueuedTriggerRemoveByIndex","QueueUnitAnimationBJ","RAbsBJ","RandomDestructableInRectBJ","RandomDestructableInRectBJEnum","RandomDestructableInRectSimpleBJ","RandomDistAddItem","RandomDistChoose","RandomDistReset","RandomItemInRectBJ","RandomItemInRectBJEnum","RandomItemInRectSimpleBJ","RectContainsCoords","RectContainsItem","RectContainsLoc","RectContainsUnit","RectFromCenterSizeBJ","ReducePlayerTechMaxAllowed","RegisterDestDeathInRegionEnum","RemoveEffectAfterTimeBJ","RemoveEffectAsyncBJ","RemoveEffectBJ","RemoveItemFromStockBJ","RemovePlayerPreserveUnitsBJ","RemovePurchasedItem","RemoveSaveDirectoryBJ","RemoveUnitFromStockBJ","RemoveWeatherEffectBJ","RenameSaveDirectoryBJ","ReplaceUnitBJ","RescueUnitBJ","ResetTerrainFogBJ","ResetToGameCameraForPlayer","ResetUnitAnimation","RestoreUnitLocFacingAngleBJ","RestoreUnitLocFacingPointBJ","ResumeMusicBJ","RMaxBJ","RMinBJ","RotateCameraAroundLocBJ","RSignBJ","SaveAbilityHandleBJ","SaveAgentHandleBJ","SaveAndChangeLevelBJ","SaveAndLoadGameBJ","SaveBooleanBJ","SaveBooleanExprHandleBJ","SaveButtonHandleBJ","SaveDefeatConditionHandleBJ","SaveDestructableHandleBJ","SaveDialogHandleBJ","SaveDyingWidget","SaveEffectHandleBJ","SaveFogModifierHandleBJ","SaveFogStateHandleBJ","SaveForceHandleBJ","SaveGameCacheBJ","SaveGameCheckPointBJ","SaveGroupHandleBJ","SaveHashtableHandleBJ","SaveImageHandleBJ","SaveIntegerBJ","SaveItemHandleBJ","SaveItemPoolHandleBJ","SaveLeaderboardHandleBJ","SaveLightningHandleBJ","SaveLocationHandleBJ","SaveMultiboardHandleBJ","SaveMultiboardItemHandleBJ","SavePlayerHandleBJ","SaveQuestHandleBJ","SaveQuestItemHandleBJ","SaveRealBJ","SaveRectHandleBJ","SaveRegionHandleBJ","SaveSoundHandleBJ","SaveStringBJ","SaveTextTagHandleBJ","SaveTimerDialogHandleBJ","SaveTimerHandleBJ","SaveTrackableHandleBJ","SaveTriggerActionHandleBJ","SaveTriggerConditionHandleBJ","SaveTriggerEventHandleBJ","SaveTriggerHandleBJ","SaveUbersplatHandleBJ","SaveUnitHandleBJ","SaveUnitPoolHandleBJ","SaveWidgetHandleBJ","SelectGroupBJ","SelectGroupBJEnum","SelectGroupForPlayerBJ","SelectUnitAdd","SelectUnitAddForPlayer","SelectUnitForPlayerSingle","SelectUnitRemove","SelectUnitRemoveForPlayer","SelectUnitSingle","SetAmbientDaySound","SetAmbientNightSound","SetBlightRadiusLocBJ","SetBlightRectBJ","SetCameraBlockerForPlayerBJ","SetCameraBoundsToRect","SetCameraBoundsToRectForPlayerBJ","SetCameraFieldControlledByInputForPlayer","SetCameraFieldForPlayer","SetCameraOrientControllerForPlayerBJ","SetCameraPositionForPlayer","SetCameraPositionLocForPlayer","SetCameraQuickPositionForPlayer","SetCameraQuickPositionLoc","SetCameraQuickPositionLocForPlayer","SetCameraTargetControllerNoZForPlayer","SetCampaignAvailableBJ","SetCampaignMenuRaceBJ","SetCinematicAvailableBJ","SetCinematicCameraForPlayer","SetCinematicSceneBJ","SetCineModeVolumeGroupsBJ","SetCineModeVolumeGroupsImmediateBJ","SetDestAnimationSpeedPercent","SetDestructableAnimationBJ","SetDestructableInvulnerableBJ","SetDestructableLifePercentBJ","SetDestructableMaxLifeBJ","SetDestructableVertexColorBJ","SetDNCSoundsDawn","SetDNCSoundsDay","SetDNCSoundsDusk","SetDNCSoundsNight","SetDoodadAnimationBJ","SetDoodadAnimationRectBJ","SetDoodadColorBJ","SetDoodadColorRectBJ","SetForceAllianceStateBJ","SetForLoopIndexA","SetForLoopIndexB","SetHDWaterParamsExBJ","SetHeroLevelBJ","SetHeroStat","SetImageColorBJ","SetImagePositionBJ","SetItemDropOnDeathBJ","SetItemDroppableBJ","SetItemInvulnerableBJ","SetItemLifeBJ","SetItemPlayerBJ","SetItemPositionLoc","SetItemVisibleBJ","SetLightningColorBJ","SetMapMusicIndexedBJ","SetMapMusicRandomBJ","SetMissionAvailableBJ","SetMusicOffsetBJ","SetMusicVolumeBJ","SetNextLevelBJ","SetPlayerAbilityAvailableBJ","SetPlayerAllianceBJ","SetPlayerAllianceStateAllyBJ","SetPlayerAllianceStateBJ","SetPlayerAllianceStateControlBJ","SetPlayerAllianceStateFullControlBJ","SetPlayerAllianceStateVisionBJ","SetPlayerColorBJ","SetPlayerColorBJEnum","SetPlayerFlagBJ","SetPlayerHandicapBJ","SetPlayerHandicapDamageBJ","SetPlayerHandicapReviveTimeBJ","SetPlayerHandicapXPBJ","SetPlayerMaxHeroesAllowed","SetPlayerOnScoreScreenBJ","SetPlayerSlotAvailable","SetPlayerStateBJ","SetPlayerTaxRateBJ","SetPlayerTechMaxAllowedSwap","SetPlayerTechResearchedSwap","SetPlayerUnitAvailableBJ","SetRescueBuildingColorChangeBJ","SetRescueUnitColorChangeBJ","SetSoundConeAnglesBJ","SetSoundDistanceCutoffBJ","SetSoundOffsetBJ","SetSoundPitchBJ","SetSoundPositionLocBJ","SetSoundVolumeBJ","SetSpeechVolumeGroupsBJ","SetSpeechVolumeGroupsImmediateBJ","SetStackedSoundBJ","SetTerrainFogExBJ","SetTerrainFogExVBJ","SetTerrainPathableBJ","SetTerrainTypeBJ","SetTextTagAgeBJ","SetTextTagColorBJ","SetTextTagFadepointBJ","SetTextTagLifespanBJ","SetTextTagPermanentBJ","SetTextTagPosBJ","SetTextTagPosUnitBJ","SetTextTagSuspendedBJ","SetTextTagTextBJ","SetTextTagVelocityBJ","SetThematicMusicOffsetBJ","SetThematicMusicVolumeBJ","SetTimeOfDay","SetTimeOfDayScalePercentBJ","SetUnitAbilityLevelSwapped","SetUnitAcquireRangeBJ","SetUnitBlendTimeBJ","SetUnitExplodedBJ","SetUnitFacingToFaceLocTimed","SetUnitFacingToFaceUnitTimed","SetUnitFlyHeightBJ","SetUnitLifeBJ","SetUnitLifePercentBJ","SetUnitManaBJ","SetUnitManaPercentBJ","SetUnitPositionLocFacingBJ","SetUnitPositionLocFacingLocBJ","SetUnitPropWindowBJ","SetUnitRallyDestructable","SetUnitRallyPoint","SetUnitRallyUnit","SetUnitScalePercent","SetUnitTimeScalePercent","SetUnitTurnSpeedBJ","SetUnitUseFoodBJ","SetUnitVertexColorBJ","SetUserControlForceOff","SetUserControlForceOn","SetWantDestroyGroupBJ","SetWaterBaseColorBJ","ShareEverythingWithTeam","ShareEverythingWithTeamAI","ShowCustomCampaignButton","ShowDestructableBJ","ShowImageBJ","ShowInterfaceForceOff","ShowInterfaceForceOn","ShowTextTagForceBJ","ShowUbersplatBJ","ShowUnitHide","ShowUnitShow","SinBJ","SmartCameraPanBJ","StartSoundForPlayerBJ","StartStockUpdates","StartTimerBJ","StopCameraForPlayerBJ","StopMusicBJ","StopSoundBJ","StoreBooleanBJ","StoreIntegerBJ","StoreRealBJ","StoreStringBJ","StoreUnitBJ","String2OrderIdBJ","String2UnitIdBJ","StringHashBJ","StringIdentity","SubStringBJ","SuspendHeroXPBJ","TanBJ","TeamInitPlayerSlots","TerrainDeformationCraterBJ","TerrainDeformationRandomBJ","TerrainDeformationRippleBJ","TerrainDeformationStopBJ","TerrainDeformationWaveBJ","TextTagSize2Height","TextTagSpeed2Velocity","TimerDialogDisplayBJ","TimerDialogDisplayForPlayerBJ","TimerDialogSetSpeedBJ","TimerDialogSetTimeColorBJ","TimerDialogSetTitleBJ","TimerDialogSetTitleColorBJ","ToggleHeroGlowOnAllUnitsBJ","ToggleHeroGlowOnAllUnitsBJEnum","TransmissionFromUnitTypeWithNameBJ","TransmissionFromUnitWithNameBJ","TriggerActionUnitRescuedBJ","TriggerExecuteBJ","TriggerRegisterAnyUnitEventBJ","TriggerRegisterBuildCommandEventBJ","TriggerRegisterBuildSubmenuEventBJ","TriggerRegisterCommonCommandEventBJ","TriggerRegisterDestDeathInRegionEvent","TriggerRegisterDialogEventBJ","TriggerRegisterDistanceBetweenUnits","TriggerRegisterEnterRectSimple","TriggerRegisterEnterRegionSimple","TriggerRegisterGameLoadedEventBJ","TriggerRegisterGameSavedEventBJ","TriggerRegisterGameStateEventTimeOfDay","TriggerRegisterLeaveRectSimple","TriggerRegisterLeaveRegionSimple","TriggerRegisterPlayerEventAllianceChanged","TriggerRegisterPlayerEventDefeat","TriggerRegisterPlayerEventEndCinematic","TriggerRegisterPlayerEventLeave","TriggerRegisterPlayerEventVictory","TriggerRegisterPlayerKeyEventBJ","TriggerRegisterPlayerMouseEventBJ","TriggerRegisterPlayerSelectionEventBJ","TriggerRegisterPlayerUnitEventSimple","TriggerRegisterShowSkillEventBJ","TriggerRegisterTimerEventPeriodic","TriggerRegisterTimerEventSingle","TriggerRegisterTimerExpireEventBJ","TriggerRegisterTrainCommandEventBJ","TriggerRegisterUnitInRangeSimple","TriggerRegisterUnitLifeEvent","TriggerRegisterUnitManaEvent","TriggerRegisterUpgradeCommandEventBJ","TryInitCinematicBehaviorBJ","TryInitRescuableTriggersBJ","UnitAddAbilityBJ","UnitAddIndicatorBJ","UnitAddItemByIdSwapped","UnitAddItemSwapped","UnitAddTypeBJ","UnitApplyTimedLifeBJ","UnitCanSleepBJ","UnitCountBuffsExBJ","UnitDamagePointLoc","UnitDamageTargetBJ","UnitDropItem","UnitDropItemPointBJ","UnitDropItemPointLoc","UnitDropItemSlotBJ","UnitDropItemTargetBJ","UnitEquipItemByIdSwapped","UnitEquipItemSwapped","UnitEquipmentCount","UnitExtendedInventoryCount","UnitExtendedInventorySizeBJ","UnitGenerateAlarms","UnitHasBuffBJ","UnitHasItemOfTypeBaggedBJ","UnitHasItemOfTypeBJ","UnitHasItemOfTypeEquippedBJ","UnitHealBJ","UnitHealFromOtherBJ","UnitId2OrderIdBJ","UnitId2StringBJ","UnitInventoryCount","UnitInventorySizeBJ","UnitIsAliveBJ","UnitIsDeadBJ","UnitIsSleepingBJ","UnitItemInBagSlotBJ","UnitItemInEquipmentSlotBJ","UnitItemInSlotBJ","UnitMakeAbilityPermanentBJ","UnitPauseTimedLifeBJ","UnitRemoveAbilityBJ","UnitRemoveBuffBJ","UnitRemoveBuffsBJ","UnitRemoveBuffsExBJ","UnitRemoveItemFromSlotSwapped","UnitRemoveItemSwapped","UnitRemoveTypeBJ","UnitSetCanSleepBJ","UnitSetUsesAltIconBJ","UnitShareVisionBJ","UnitSuspendDecayBJ","UnitUnequipItemFromSlotSwapped","UnitUnequipItemSwapped","UnitUseItemDestructable","UnitUseItemPointLoc","UnitWakeUpBJ","UnlockGameSpeedBJ","UpdateEachStockBuilding","UpdateEachStockBuildingEnum","UpdateStockAvailability","UseTimeOfDayBJ","VolumeGroupResetBJ","VolumeGroupResetImmediateBJ","VolumeGroupSetVolumeBJ","VolumeGroupSetVolumeForPlayerBJ","WaitForSoundBJ","WaitTransmissionDuration","WakePlayerUnits","WakePlayerUnitsEnum","WaygateActivateBJ","WaygateGetDestinationLocBJ","WaygateIsActiveBJ","WaygateSetDestinationLocBJ","WidgetDropItem"],rm=["FALSE","TRUE","JASS_MAX_ARRAY_SIZE","PLAYER_NEUTRAL_PASSIVE","PLAYER_NEUTRAL_AGGRESSIVE","PLAYER_COLOR_RED","PLAYER_COLOR_BLUE","PLAYER_COLOR_CYAN","PLAYER_COLOR_PURPLE","PLAYER_COLOR_YELLOW","PLAYER_COLOR_ORANGE","PLAYER_COLOR_GREEN","PLAYER_COLOR_PINK","PLAYER_COLOR_LIGHT_GRAY","PLAYER_COLOR_LIGHT_BLUE","PLAYER_COLOR_AQUA","PLAYER_COLOR_BROWN","PLAYER_COLOR_MAROON","PLAYER_COLOR_NAVY","PLAYER_COLOR_TURQUOISE","PLAYER_COLOR_VIOLET","PLAYER_COLOR_WHEAT","PLAYER_COLOR_PEACH","PLAYER_COLOR_MINT","PLAYER_COLOR_LAVENDER","PLAYER_COLOR_COAL","PLAYER_COLOR_SNOW","PLAYER_COLOR_EMERALD","PLAYER_COLOR_PEANUT","PLAYER_COLOR_BLACK","RACE_HUMAN","RACE_ORC","RACE_UNDEAD","RACE_NIGHTELF","RACE_DEMON","RACE_OTHER","PLAYER_GAME_RESULT_VICTORY","PLAYER_GAME_RESULT_DEFEAT","PLAYER_GAME_RESULT_TIE","PLAYER_GAME_RESULT_NEUTRAL","ALLIANCE_PASSIVE","ALLIANCE_HELP_REQUEST","ALLIANCE_HELP_RESPONSE","ALLIANCE_SHARED_XP","ALLIANCE_SHARED_SPELLS","ALLIANCE_SHARED_VISION","ALLIANCE_SHARED_CONTROL","ALLIANCE_SHARED_ADVANCED_CONTROL","ALLIANCE_RESCUABLE","ALLIANCE_SHARED_VISION_FORCED","VERSION_REIGN_OF_CHAOS","VERSION_FROZEN_THRONE","ATTACK_TYPE_NORMAL","ATTACK_TYPE_MELEE","ATTACK_TYPE_PIERCE","ATTACK_TYPE_SIEGE","ATTACK_TYPE_MAGIC","ATTACK_TYPE_CHAOS","ATTACK_TYPE_HERO","DAMAGE_TYPE_UNKNOWN","DAMAGE_TYPE_NORMAL","DAMAGE_TYPE_ENHANCED","DAMAGE_TYPE_FIRE","DAMAGE_TYPE_COLD","DAMAGE_TYPE_LIGHTNING","DAMAGE_TYPE_POISON","DAMAGE_TYPE_DISEASE","DAMAGE_TYPE_DIVINE","DAMAGE_TYPE_MAGIC","DAMAGE_TYPE_SONIC","DAMAGE_TYPE_ACID","DAMAGE_TYPE_FORCE","DAMAGE_TYPE_DEATH","DAMAGE_TYPE_MIND","DAMAGE_TYPE_PLANT","DAMAGE_TYPE_DEFENSIVE","DAMAGE_TYPE_DEMOLITION","DAMAGE_TYPE_SLOW_POISON","DAMAGE_TYPE_SPIRIT_LINK","DAMAGE_TYPE_SHADOW_STRIKE","DAMAGE_TYPE_UNIVERSAL","WEAPON_TYPE_WHOKNOWS","WEAPON_TYPE_METAL_LIGHT_CHOP","WEAPON_TYPE_METAL_MEDIUM_CHOP","WEAPON_TYPE_METAL_HEAVY_CHOP","WEAPON_TYPE_METAL_LIGHT_SLICE","WEAPON_TYPE_METAL_MEDIUM_SLICE","WEAPON_TYPE_METAL_HEAVY_SLICE","WEAPON_TYPE_METAL_MEDIUM_BASH","WEAPON_TYPE_METAL_HEAVY_BASH","WEAPON_TYPE_METAL_MEDIUM_STAB","WEAPON_TYPE_METAL_HEAVY_STAB","WEAPON_TYPE_WOOD_LIGHT_SLICE","WEAPON_TYPE_WOOD_MEDIUM_SLICE","WEAPON_TYPE_WOOD_HEAVY_SLICE","WEAPON_TYPE_WOOD_LIGHT_BASH","WEAPON_TYPE_WOOD_MEDIUM_BASH","WEAPON_TYPE_WOOD_HEAVY_BASH","WEAPON_TYPE_WOOD_LIGHT_STAB","WEAPON_TYPE_WOOD_MEDIUM_STAB","WEAPON_TYPE_CLAW_LIGHT_SLICE","WEAPON_TYPE_CLAW_MEDIUM_SLICE","WEAPON_TYPE_CLAW_HEAVY_SLICE","WEAPON_TYPE_AXE_MEDIUM_CHOP","WEAPON_TYPE_ROCK_HEAVY_BASH","PATHING_TYPE_ANY","PATHING_TYPE_WALKABILITY","PATHING_TYPE_FLYABILITY","PATHING_TYPE_BUILDABILITY","PATHING_TYPE_PEONHARVESTPATHING","PATHING_TYPE_BLIGHTPATHING","PATHING_TYPE_FLOATABILITY","PATHING_TYPE_AMPHIBIOUSPATHING","MOUSE_BUTTON_TYPE_LEFT","MOUSE_BUTTON_TYPE_MIDDLE","MOUSE_BUTTON_TYPE_RIGHT","ANIM_TYPE_BIRTH","ANIM_TYPE_DEATH","ANIM_TYPE_DECAY","ANIM_TYPE_DISSIPATE","ANIM_TYPE_STAND","ANIM_TYPE_WALK","ANIM_TYPE_ATTACK","ANIM_TYPE_MORPH","ANIM_TYPE_SLEEP","ANIM_TYPE_SPELL","ANIM_TYPE_PORTRAIT","SUBANIM_TYPE_ROOTED","SUBANIM_TYPE_ALTERNATE_EX","SUBANIM_TYPE_LOOPING","SUBANIM_TYPE_SLAM","SUBANIM_TYPE_THROW","SUBANIM_TYPE_SPIKED","SUBANIM_TYPE_FAST","SUBANIM_TYPE_SPIN","SUBANIM_TYPE_READY","SUBANIM_TYPE_CHANNEL","SUBANIM_TYPE_DEFEND","SUBANIM_TYPE_VICTORY","SUBANIM_TYPE_TURN","SUBANIM_TYPE_LEFT","SUBANIM_TYPE_RIGHT","SUBANIM_TYPE_FIRE","SUBANIM_TYPE_FLESH","SUBANIM_TYPE_HIT","SUBANIM_TYPE_WOUNDED","SUBANIM_TYPE_LIGHT","SUBANIM_TYPE_MODERATE","SUBANIM_TYPE_SEVERE","SUBANIM_TYPE_CRITICAL","SUBANIM_TYPE_COMPLETE","SUBANIM_TYPE_GOLD","SUBANIM_TYPE_LUMBER","SUBANIM_TYPE_WORK","SUBANIM_TYPE_TALK","SUBANIM_TYPE_FIRST","SUBANIM_TYPE_SECOND","SUBANIM_TYPE_THIRD","SUBANIM_TYPE_FOURTH","SUBANIM_TYPE_FIFTH","SUBANIM_TYPE_ONE","SUBANIM_TYPE_TWO","SUBANIM_TYPE_THREE","SUBANIM_TYPE_FOUR","SUBANIM_TYPE_FIVE","SUBANIM_TYPE_SMALL","SUBANIM_TYPE_MEDIUM","SUBANIM_TYPE_LARGE","SUBANIM_TYPE_UPGRADE","SUBANIM_TYPE_DRAIN","SUBANIM_TYPE_FILL","SUBANIM_TYPE_CHAINLIGHTNING","SUBANIM_TYPE_EATTREE","SUBANIM_TYPE_PUKE","SUBANIM_TYPE_FLAIL","SUBANIM_TYPE_OFF","SUBANIM_TYPE_SWIM","SUBANIM_TYPE_ENTANGLE","SUBANIM_TYPE_BERSERK","RACE_PREF_HUMAN","RACE_PREF_ORC","RACE_PREF_NIGHTELF","RACE_PREF_UNDEAD","RACE_PREF_DEMON","RACE_PREF_RANDOM","RACE_PREF_USER_SELECTABLE","RACE_PREF_FORSAKEN","MAP_CONTROL_USER","MAP_CONTROL_COMPUTER","MAP_CONTROL_RESCUABLE","MAP_CONTROL_NEUTRAL","MAP_CONTROL_CREEP","MAP_CONTROL_NONE","GAME_TYPE_MELEE","GAME_TYPE_FFA","GAME_TYPE_USE_MAP_SETTINGS","GAME_TYPE_BLIZ","GAME_TYPE_ONE_ON_ONE","GAME_TYPE_TWO_TEAM_PLAY","GAME_TYPE_THREE_TEAM_PLAY","GAME_TYPE_FOUR_TEAM_PLAY","MAP_FOG_HIDE_TERRAIN","MAP_FOG_MAP_EXPLORED","MAP_FOG_ALWAYS_VISIBLE","MAP_USE_HANDICAPS","MAP_OBSERVERS","MAP_OBSERVERS_ON_DEATH","MAP_FIXED_COLORS","MAP_LOCK_RESOURCE_TRADING","MAP_RESOURCE_TRADING_ALLIES_ONLY","MAP_LOCK_ALLIANCE_CHANGES","MAP_ALLIANCE_CHANGES_HIDDEN","MAP_CHEATS","MAP_CHEATS_HIDDEN","MAP_LOCK_SPEED","MAP_LOCK_RANDOM_SEED","MAP_SHARED_ADVANCED_CONTROL","MAP_RANDOM_HERO","MAP_RANDOM_RACES","MAP_RELOADED","MAP_PLACEMENT_RANDOM","MAP_PLACEMENT_FIXED","MAP_PLACEMENT_USE_MAP_SETTINGS","MAP_PLACEMENT_TEAMS_TOGETHER","MAP_LOC_PRIO_LOW","MAP_LOC_PRIO_HIGH","MAP_LOC_PRIO_NOT","MAP_DENSITY_NONE","MAP_DENSITY_LIGHT","MAP_DENSITY_MEDIUM","MAP_DENSITY_HEAVY","MAP_DIFFICULTY_EASY","MAP_DIFFICULTY_NORMAL","MAP_DIFFICULTY_HARD","MAP_DIFFICULTY_INSANE","MAP_SPEED_SLOWEST","MAP_SPEED_SLOW","MAP_SPEED_NORMAL","MAP_SPEED_FAST","MAP_SPEED_FASTEST","PLAYER_SLOT_STATE_EMPTY","PLAYER_SLOT_STATE_PLAYING","PLAYER_SLOT_STATE_LEFT","FOG_STYLE_LINEAR","FOG_STYLE_EXP","FOG_STYLE_EXP2","FOG_STYLE_HEIGHT","FOG_STYLE_NEW_EXP","FOG_STYLE_NEW_EXP_2","SOUND_VOLUMEGROUP_UNITMOVEMENT","SOUND_VOLUMEGROUP_UNITSOUNDS","SOUND_VOLUMEGROUP_COMBAT","SOUND_VOLUMEGROUP_SPELLS","SOUND_VOLUMEGROUP_UI","SOUND_VOLUMEGROUP_MUSIC","SOUND_VOLUMEGROUP_AMBIENTSOUNDS","SOUND_VOLUMEGROUP_FIRE","SOUND_VOLUMEGROUP_CINEMATIC_GENERAL","SOUND_VOLUMEGROUP_CINEMATIC_AMBIENT","SOUND_VOLUMEGROUP_CINEMATIC_MUSIC","SOUND_VOLUMEGROUP_CINEMATIC_DIALOGUE","SOUND_VOLUMEGROUP_CINEMATIC_SOUND_EFFECTS_1","SOUND_VOLUMEGROUP_CINEMATIC_SOUND_EFFECTS_2","SOUND_VOLUMEGROUP_CINEMATIC_SOUND_EFFECTS_3","GAME_STATE_DIVINE_INTERVENTION","GAME_STATE_DISCONNECTED","GAME_STATE_TIME_OF_DAY","PLAYER_STATE_GAME_RESULT","PLAYER_STATE_RESOURCE_GOLD","PLAYER_STATE_RESOURCE_LUMBER","PLAYER_STATE_RESOURCE_HERO_TOKENS","PLAYER_STATE_RESOURCE_FOOD_CAP","PLAYER_STATE_RESOURCE_FOOD_USED","PLAYER_STATE_FOOD_CAP_CEILING","PLAYER_STATE_GIVES_BOUNTY","PLAYER_STATE_ALLIED_VICTORY","PLAYER_STATE_PLACED","PLAYER_STATE_OBSERVER_ON_DEATH","PLAYER_STATE_OBSERVER","PLAYER_STATE_UNFOLLOWABLE","PLAYER_STATE_GOLD_UPKEEP_RATE","PLAYER_STATE_LUMBER_UPKEEP_RATE","PLAYER_STATE_GOLD_GATHERED","PLAYER_STATE_LUMBER_GATHERED","PLAYER_STATE_NO_CREEP_SLEEP","UNIT_STATE_LIFE","UNIT_STATE_MAX_LIFE","UNIT_STATE_MANA","UNIT_STATE_MAX_MANA","AI_DIFFICULTY_NEWBIE","AI_DIFFICULTY_NORMAL","AI_DIFFICULTY_INSANE","PLAYER_SCORE_UNITS_TRAINED","PLAYER_SCORE_UNITS_KILLED","PLAYER_SCORE_STRUCT_BUILT","PLAYER_SCORE_STRUCT_RAZED","PLAYER_SCORE_TECH_PERCENT","PLAYER_SCORE_FOOD_MAXPROD","PLAYER_SCORE_FOOD_MAXUSED","PLAYER_SCORE_HEROES_KILLED","PLAYER_SCORE_ITEMS_GAINED","PLAYER_SCORE_MERCS_HIRED","PLAYER_SCORE_GOLD_MINED_TOTAL","PLAYER_SCORE_GOLD_MINED_UPKEEP","PLAYER_SCORE_GOLD_LOST_UPKEEP","PLAYER_SCORE_GOLD_LOST_TAX","PLAYER_SCORE_GOLD_GIVEN","PLAYER_SCORE_GOLD_RECEIVED","PLAYER_SCORE_LUMBER_TOTAL","PLAYER_SCORE_LUMBER_LOST_UPKEEP","PLAYER_SCORE_LUMBER_LOST_TAX","PLAYER_SCORE_LUMBER_GIVEN","PLAYER_SCORE_LUMBER_RECEIVED","PLAYER_SCORE_UNIT_TOTAL","PLAYER_SCORE_HERO_TOTAL","PLAYER_SCORE_RESOURCE_TOTAL","PLAYER_SCORE_TOTAL","EVENT_GAME_VICTORY","EVENT_GAME_END_LEVEL","EVENT_GAME_VARIABLE_LIMIT","EVENT_GAME_STATE_LIMIT","EVENT_GAME_TIMER_EXPIRED","EVENT_GAME_ENTER_REGION","EVENT_GAME_LEAVE_REGION","EVENT_GAME_TRACKABLE_HIT","EVENT_GAME_TRACKABLE_TRACK","EVENT_GAME_SHOW_SKILL","EVENT_GAME_BUILD_SUBMENU","EVENT_PLAYER_STATE_LIMIT","EVENT_PLAYER_ALLIANCE_CHANGED","EVENT_PLAYER_DEFEAT","EVENT_PLAYER_VICTORY","EVENT_PLAYER_LEAVE","EVENT_PLAYER_CHAT","EVENT_PLAYER_END_CINEMATIC","EVENT_PLAYER_UNIT_ATTACKED","EVENT_PLAYER_UNIT_RESCUED","EVENT_PLAYER_UNIT_DEATH","EVENT_PLAYER_UNIT_DECAY","EVENT_PLAYER_UNIT_DETECTED","EVENT_PLAYER_UNIT_HIDDEN","EVENT_PLAYER_UNIT_SELECTED","EVENT_PLAYER_UNIT_DESELECTED","EVENT_PLAYER_UNIT_CONSTRUCT_START","EVENT_PLAYER_UNIT_CONSTRUCT_CANCEL","EVENT_PLAYER_UNIT_CONSTRUCT_FINISH","EVENT_PLAYER_UNIT_UPGRADE_START","EVENT_PLAYER_UNIT_UPGRADE_CANCEL","EVENT_PLAYER_UNIT_UPGRADE_FINISH","EVENT_PLAYER_UNIT_TRAIN_START","EVENT_PLAYER_UNIT_TRAIN_CANCEL","EVENT_PLAYER_UNIT_TRAIN_FINISH","EVENT_PLAYER_UNIT_RESEARCH_START","EVENT_PLAYER_UNIT_RESEARCH_CANCEL","EVENT_PLAYER_UNIT_RESEARCH_FINISH","EVENT_PLAYER_UNIT_ISSUED_ORDER","EVENT_PLAYER_UNIT_ISSUED_POINT_ORDER","EVENT_PLAYER_UNIT_ISSUED_TARGET_ORDER","EVENT_PLAYER_UNIT_ISSUED_UNIT_ORDER","EVENT_PLAYER_HERO_LEVEL","EVENT_PLAYER_HERO_SKILL","EVENT_PLAYER_HERO_REVIVABLE","EVENT_PLAYER_HERO_REVIVE_START","EVENT_PLAYER_HERO_REVIVE_CANCEL","EVENT_PLAYER_HERO_REVIVE_FINISH","EVENT_PLAYER_UNIT_SUMMON","EVENT_PLAYER_UNIT_DROP_ITEM","EVENT_PLAYER_UNIT_PICKUP_ITEM","EVENT_PLAYER_UNIT_USE_ITEM","EVENT_PLAYER_UNIT_LOADED","EVENT_PLAYER_UNIT_DAMAGED","EVENT_PLAYER_UNIT_DAMAGING","EVENT_UNIT_DAMAGED","EVENT_UNIT_DAMAGING","EVENT_UNIT_DEATH","EVENT_UNIT_DECAY","EVENT_UNIT_DETECTED","EVENT_UNIT_HIDDEN","EVENT_UNIT_SELECTED","EVENT_UNIT_DESELECTED","EVENT_UNIT_STATE_LIMIT","EVENT_UNIT_ACQUIRED_TARGET","EVENT_UNIT_TARGET_IN_RANGE","EVENT_UNIT_ATTACKED","EVENT_UNIT_RESCUED","EVENT_UNIT_CONSTRUCT_CANCEL","EVENT_UNIT_CONSTRUCT_FINISH","EVENT_UNIT_UPGRADE_START","EVENT_UNIT_UPGRADE_CANCEL","EVENT_UNIT_UPGRADE_FINISH","EVENT_UNIT_TRAIN_START","EVENT_UNIT_TRAIN_CANCEL","EVENT_UNIT_TRAIN_FINISH","EVENT_UNIT_RESEARCH_START","EVENT_UNIT_RESEARCH_CANCEL","EVENT_UNIT_RESEARCH_FINISH","EVENT_UNIT_ISSUED_ORDER","EVENT_UNIT_ISSUED_POINT_ORDER","EVENT_UNIT_ISSUED_TARGET_ORDER","EVENT_UNIT_HERO_LEVEL","EVENT_UNIT_HERO_SKILL","EVENT_UNIT_HERO_REVIVABLE","EVENT_UNIT_HERO_REVIVE_START","EVENT_UNIT_HERO_REVIVE_CANCEL","EVENT_UNIT_HERO_REVIVE_FINISH","EVENT_UNIT_SUMMON","EVENT_UNIT_DROP_ITEM","EVENT_UNIT_PICKUP_ITEM","EVENT_UNIT_USE_ITEM","EVENT_UNIT_LOADED","EVENT_WIDGET_DEATH","EVENT_DIALOG_BUTTON_CLICK","EVENT_DIALOG_CLICK","EVENT_GAME_LOADED","EVENT_GAME_TOURNAMENT_FINISH_SOON","EVENT_GAME_TOURNAMENT_FINISH_NOW","EVENT_GAME_SAVE","EVENT_GAME_CUSTOM_UI_FRAME","EVENT_PLAYER_ARROW_LEFT_DOWN","EVENT_PLAYER_ARROW_LEFT_UP","EVENT_PLAYER_ARROW_RIGHT_DOWN","EVENT_PLAYER_ARROW_RIGHT_UP","EVENT_PLAYER_ARROW_DOWN_DOWN","EVENT_PLAYER_ARROW_DOWN_UP","EVENT_PLAYER_ARROW_UP_DOWN","EVENT_PLAYER_ARROW_UP_UP","EVENT_PLAYER_MOUSE_DOWN","EVENT_PLAYER_MOUSE_UP","EVENT_PLAYER_MOUSE_MOVE","EVENT_PLAYER_SYNC_DATA","EVENT_PLAYER_KEY","EVENT_PLAYER_KEY_DOWN","EVENT_PLAYER_KEY_UP","EVENT_PLAYER_UNIT_SELL","EVENT_PLAYER_UNIT_CHANGE_OWNER","EVENT_PLAYER_UNIT_SELL_ITEM","EVENT_PLAYER_UNIT_SPELL_CHANNEL","EVENT_PLAYER_UNIT_SPELL_CAST","EVENT_PLAYER_UNIT_SPELL_EFFECT","EVENT_PLAYER_UNIT_SPELL_FINISH","EVENT_PLAYER_UNIT_SPELL_ENDCAST","EVENT_PLAYER_UNIT_PAWN_ITEM","EVENT_PLAYER_UNIT_STACK_ITEM","EVENT_PLAYER_UNIT_EQUIP_ITEM","EVENT_PLAYER_UNIT_UNEQUIP_ITEM","EVENT_UNIT_SELL","EVENT_UNIT_CHANGE_OWNER","EVENT_UNIT_SELL_ITEM","EVENT_UNIT_SPELL_CHANNEL","EVENT_UNIT_SPELL_CAST","EVENT_UNIT_SPELL_EFFECT","EVENT_UNIT_SPELL_FINISH","EVENT_UNIT_SPELL_ENDCAST","EVENT_UNIT_PAWN_ITEM","EVENT_UNIT_STACK_ITEM","EVENT_UNIT_EQUIP_ITEM","EVENT_UNIT_UNEQUIP_ITEM","LESS_THAN","LESS_THAN_OR_EQUAL","EQUAL","GREATER_THAN_OR_EQUAL","GREATER_THAN","NOT_EQUAL","UNIT_TYPE_HERO","UNIT_TYPE_DEAD","UNIT_TYPE_STRUCTURE","UNIT_TYPE_FLYING","UNIT_TYPE_GROUND","UNIT_TYPE_ATTACKS_FLYING","UNIT_TYPE_ATTACKS_GROUND","UNIT_TYPE_MELEE_ATTACKER","UNIT_TYPE_RANGED_ATTACKER","UNIT_TYPE_GIANT","UNIT_TYPE_SUMMONED","UNIT_TYPE_STUNNED","UNIT_TYPE_PLAGUED","UNIT_TYPE_SNARED","UNIT_TYPE_UNDEAD","UNIT_TYPE_MECHANICAL","UNIT_TYPE_PEON","UNIT_TYPE_SAPPER","UNIT_TYPE_TOWNHALL","UNIT_TYPE_ANCIENT","UNIT_TYPE_TAUREN","UNIT_TYPE_POISONED","UNIT_TYPE_POLYMORPHED","UNIT_TYPE_SLEEPING","UNIT_TYPE_RESISTANT","UNIT_TYPE_ETHEREAL","UNIT_TYPE_MAGIC_IMMUNE","ITEM_TYPE_PERMANENT","ITEM_TYPE_CHARGED","ITEM_TYPE_POWERUP","ITEM_TYPE_ARTIFACT","ITEM_TYPE_PURCHASABLE","ITEM_TYPE_CAMPAIGN","ITEM_TYPE_MISCELLANEOUS","ITEM_TYPE_EQUIPMENT","ITEM_TYPE_UNKNOWN","ITEM_TYPE_ANY","ITEM_TYPE_TOME","EQUIPMENT_TYPE_NONE","EQUIPMENT_TYPE_HEAD","EQUIPMENT_TYPE_CHEST","EQUIPMENT_TYPE_GLOVES","EQUIPMENT_TYPE_BOOTS","EQUIPMENT_TYPE_RING","EQUIPMENT_TYPE_PRIMARY","EQUIPMENT_TYPE_OFFHAND","EQUIPMENT_TYPE_TRINKET","EQUIPMENT_TYPE_ANY","ITEMTAG_TYPE_UNDEFINED","ITEMTAG_TYPE_DROPPABLE","ITEMTAG_TYPE_QUESTREWARD","ITEMTAG_TYPE_BOSSDROP","ITEMTAG_TYPE_SECRET","ITEMTAG_TYPE_PUZZLE","ITEMTAG_TYPE_WORLD","ITEMTAG_TYPE_SHOP","ITEMTAG_TYPE_ANY","EQUIPMENT_LOADOUT_SLOT_HEAD","EQUIPMENT_LOADOUT_SLOT_CHEST","EQUIPMENT_LOADOUT_SLOT_GLOVES","EQUIPMENT_LOADOUT_SLOT_BOOTS","EQUIPMENT_LOADOUT_SLOT_RING","EQUIPMENT_LOADOUT_SLOT_RINGALT","EQUIPMENT_LOADOUT_SLOT_PRIMARY","EQUIPMENT_LOADOUT_SLOT_OFFHAND","EQUIPMENT_LOADOUT_SLOT_TRINKET","CAMERA_FIELD_TARGET_DISTANCE","CAMERA_FIELD_FARZ","CAMERA_FIELD_ANGLE_OF_ATTACK","CAMERA_FIELD_FIELD_OF_VIEW","CAMERA_FIELD_ROLL","CAMERA_FIELD_ROTATION","CAMERA_FIELD_ZOFFSET","CAMERA_FIELD_NEARZ","CAMERA_FIELD_LOCAL_PITCH","CAMERA_FIELD_LOCAL_YAW","CAMERA_FIELD_LOCAL_ROLL","CAMERA_FIELD_DEPTH_OF_FIELD_DISTANCE","CAMERA_FIELD_DEPTH_OF_FIELD_SCALE","CAMERA_FIELD_ZABSOLUTE","BLEND_MODE_NONE","BLEND_MODE_DONT_CARE","BLEND_MODE_KEYALPHA","BLEND_MODE_BLEND","BLEND_MODE_ADDITIVE","BLEND_MODE_MODULATE","BLEND_MODE_MODULATE_2X","RARITY_FREQUENT","RARITY_RARE","TEXMAP_FLAG_NONE","TEXMAP_FLAG_WRAP_U","TEXMAP_FLAG_WRAP_V","TEXMAP_FLAG_WRAP_UV","FOG_OF_WAR_MASKED","FOG_OF_WAR_FOGGED","FOG_OF_WAR_VISIBLE","CAMERA_MARGIN_LEFT","CAMERA_MARGIN_RIGHT","CAMERA_MARGIN_TOP","CAMERA_MARGIN_BOTTOM","EFFECT_TYPE_EFFECT","EFFECT_TYPE_TARGET","EFFECT_TYPE_CASTER","EFFECT_TYPE_SPECIAL","EFFECT_TYPE_AREA_EFFECT","EFFECT_TYPE_MISSILE","EFFECT_TYPE_LIGHTNING","SOUND_TYPE_EFFECT","SOUND_TYPE_EFFECT_LOOPED","ORIGIN_FRAME_GAME_UI","ORIGIN_FRAME_COMMAND_BUTTON","ORIGIN_FRAME_HERO_BAR","ORIGIN_FRAME_HERO_BUTTON","ORIGIN_FRAME_HERO_HP_BAR","ORIGIN_FRAME_HERO_MANA_BAR","ORIGIN_FRAME_HERO_BUTTON_INDICATOR","ORIGIN_FRAME_ITEM_BUTTON","ORIGIN_FRAME_MINIMAP","ORIGIN_FRAME_MINIMAP_BUTTON","ORIGIN_FRAME_SYSTEM_BUTTON","ORIGIN_FRAME_TOOLTIP","ORIGIN_FRAME_UBERTOOLTIP","ORIGIN_FRAME_CHAT_MSG","ORIGIN_FRAME_UNIT_MSG","ORIGIN_FRAME_TOP_MSG","ORIGIN_FRAME_PORTRAIT","ORIGIN_FRAME_WORLD_FRAME","ORIGIN_FRAME_SIMPLE_UI_PARENT","ORIGIN_FRAME_PORTRAIT_HP_TEXT","ORIGIN_FRAME_PORTRAIT_MANA_TEXT","ORIGIN_FRAME_UNIT_PANEL_BUFF_BAR","ORIGIN_FRAME_UNIT_PANEL_BUFF_BAR_LABEL","FRAMEPOINT_TOPLEFT","FRAMEPOINT_TOP","FRAMEPOINT_TOPRIGHT","FRAMEPOINT_LEFT","FRAMEPOINT_CENTER","FRAMEPOINT_RIGHT","FRAMEPOINT_BOTTOMLEFT","FRAMEPOINT_BOTTOM","FRAMEPOINT_BOTTOMRIGHT","TEXT_JUSTIFY_TOP","TEXT_JUSTIFY_MIDDLE","TEXT_JUSTIFY_BOTTOM","TEXT_JUSTIFY_LEFT","TEXT_JUSTIFY_CENTER","TEXT_JUSTIFY_RIGHT","FRAMEEVENT_CONTROL_CLICK","FRAMEEVENT_MOUSE_ENTER","FRAMEEVENT_MOUSE_LEAVE","FRAMEEVENT_MOUSE_UP","FRAMEEVENT_MOUSE_DOWN","FRAMEEVENT_MOUSE_WHEEL","FRAMEEVENT_CHECKBOX_CHECKED","FRAMEEVENT_CHECKBOX_UNCHECKED","FRAMEEVENT_EDITBOX_TEXT_CHANGED","FRAMEEVENT_POPUPMENU_ITEM_CHANGED","FRAMEEVENT_MOUSE_DOUBLECLICK","FRAMEEVENT_SPRITE_ANIM_UPDATE","FRAMEEVENT_SLIDER_VALUE_CHANGED","FRAMEEVENT_DIALOG_CANCEL","FRAMEEVENT_DIALOG_ACCEPT","FRAMEEVENT_EDITBOX_ENTER","OSKEY_BACKSPACE","OSKEY_TAB","OSKEY_CLEAR","OSKEY_RETURN","OSKEY_SHIFT","OSKEY_CONTROL","OSKEY_ALT","OSKEY_PAUSE","OSKEY_CAPSLOCK","OSKEY_KANA","OSKEY_HANGUL","OSKEY_JUNJA","OSKEY_FINAL","OSKEY_HANJA","OSKEY_KANJI","OSKEY_ESCAPE","OSKEY_CONVERT","OSKEY_NONCONVERT","OSKEY_ACCEPT","OSKEY_MODECHANGE","OSKEY_SPACE","OSKEY_PAGEUP","OSKEY_PAGEDOWN","OSKEY_END","OSKEY_HOME","OSKEY_LEFT","OSKEY_UP","OSKEY_RIGHT","OSKEY_DOWN","OSKEY_SELECT","OSKEY_PRINT","OSKEY_EXECUTE","OSKEY_PRINTSCREEN","OSKEY_INSERT","OSKEY_DELETE","OSKEY_HELP","OSKEY_0","OSKEY_1","OSKEY_2","OSKEY_3","OSKEY_4","OSKEY_5","OSKEY_6","OSKEY_7","OSKEY_8","OSKEY_9","OSKEY_A","OSKEY_B","OSKEY_C","OSKEY_D","OSKEY_E","OSKEY_F","OSKEY_G","OSKEY_H","OSKEY_I","OSKEY_J","OSKEY_K","OSKEY_L","OSKEY_M","OSKEY_N","OSKEY_O","OSKEY_P","OSKEY_Q","OSKEY_R","OSKEY_S","OSKEY_T","OSKEY_U","OSKEY_V","OSKEY_W","OSKEY_X","OSKEY_Y","OSKEY_Z","OSKEY_LMETA","OSKEY_RMETA","OSKEY_APPS","OSKEY_SLEEP","OSKEY_NUMPAD0","OSKEY_NUMPAD1","OSKEY_NUMPAD2","OSKEY_NUMPAD3","OSKEY_NUMPAD4","OSKEY_NUMPAD5","OSKEY_NUMPAD6","OSKEY_NUMPAD7","OSKEY_NUMPAD8","OSKEY_NUMPAD9","OSKEY_MULTIPLY","OSKEY_ADD","OSKEY_SEPARATOR","OSKEY_SUBTRACT","OSKEY_DECIMAL","OSKEY_DIVIDE","OSKEY_F1","OSKEY_F2","OSKEY_F3","OSKEY_F4","OSKEY_F5","OSKEY_F6","OSKEY_F7","OSKEY_F8","OSKEY_F9","OSKEY_F10","OSKEY_F11","OSKEY_F12","OSKEY_F13","OSKEY_F14","OSKEY_F15","OSKEY_F16","OSKEY_F17","OSKEY_F18","OSKEY_F19","OSKEY_F20","OSKEY_F21","OSKEY_F22","OSKEY_F23","OSKEY_F24","OSKEY_NUMLOCK","OSKEY_SCROLLLOCK","OSKEY_OEM_NEC_EQUAL","OSKEY_OEM_FJ_JISHO","OSKEY_OEM_FJ_MASSHOU","OSKEY_OEM_FJ_TOUROKU","OSKEY_OEM_FJ_LOYA","OSKEY_OEM_FJ_ROYA","OSKEY_LSHIFT","OSKEY_RSHIFT","OSKEY_LCONTROL","OSKEY_RCONTROL","OSKEY_LALT","OSKEY_RALT","OSKEY_BROWSER_BACK","OSKEY_BROWSER_FORWARD","OSKEY_BROWSER_REFRESH","OSKEY_BROWSER_STOP","OSKEY_BROWSER_SEARCH","OSKEY_BROWSER_FAVORITES","OSKEY_BROWSER_HOME","OSKEY_VOLUME_MUTE","OSKEY_VOLUME_DOWN","OSKEY_VOLUME_UP","OSKEY_MEDIA_NEXT_TRACK","OSKEY_MEDIA_PREV_TRACK","OSKEY_MEDIA_STOP","OSKEY_MEDIA_PLAY_PAUSE","OSKEY_LAUNCH_MAIL","OSKEY_LAUNCH_MEDIA_SELECT","OSKEY_LAUNCH_APP1","OSKEY_LAUNCH_APP2","OSKEY_OEM_1","OSKEY_OEM_PLUS","OSKEY_OEM_COMMA","OSKEY_OEM_MINUS","OSKEY_OEM_PERIOD","OSKEY_OEM_2","OSKEY_OEM_3","OSKEY_OEM_4","OSKEY_OEM_5","OSKEY_OEM_6","OSKEY_OEM_7","OSKEY_OEM_8","OSKEY_OEM_AX","OSKEY_OEM_102","OSKEY_ICO_HELP","OSKEY_ICO_00","OSKEY_PROCESSKEY","OSKEY_ICO_CLEAR","OSKEY_PACKET","OSKEY_OEM_RESET","OSKEY_OEM_JUMP","OSKEY_OEM_PA1","OSKEY_OEM_PA2","OSKEY_OEM_PA3","OSKEY_OEM_WSCTRL","OSKEY_OEM_CUSEL","OSKEY_OEM_ATTN","OSKEY_OEM_FINISH","OSKEY_OEM_COPY","OSKEY_OEM_AUTO","OSKEY_OEM_ENLW","OSKEY_OEM_BACKTAB","OSKEY_ATTN","OSKEY_CRSEL","OSKEY_EXSEL","OSKEY_EREOF","OSKEY_PLAY","OSKEY_ZOOM","OSKEY_NONAME","OSKEY_PA1","OSKEY_OEM_CLEAR","METAKEY_NONE","METAKEY_SHIFT","METAKEY_CTRL","METAKEY_ALT","METAKEY_WINKEYS","ABILITY_IF_BUTTON_POSITION_NORMAL_X","ABILITY_IF_BUTTON_POSITION_NORMAL_Y","ABILITY_IF_BUTTON_POSITION_ACTIVATED_X","ABILITY_IF_BUTTON_POSITION_ACTIVATED_Y","ABILITY_IF_BUTTON_POSITION_RESEARCH_X","ABILITY_IF_BUTTON_POSITION_RESEARCH_Y","ABILITY_IF_MISSILE_SPEED","ABILITY_IF_TARGET_ATTACHMENTS","ABILITY_IF_CASTER_ATTACHMENTS","ABILITY_IF_PRIORITY","ABILITY_IF_LEVELS","ABILITY_IF_REQUIRED_LEVEL","ABILITY_IF_LEVEL_SKIP_REQUIREMENT","ABILITY_BF_HERO_ABILITY","ABILITY_BF_ITEM_ABILITY","ABILITY_BF_CHECK_DEPENDENCIES","ABILITY_RF_ARF_MISSILE_ARC","ABILITY_SF_NAME","ABILITY_SF_ICON_ACTIVATED","ABILITY_SF_ICON_RESEARCH","ABILITY_SF_EFFECT_SOUND","ABILITY_SF_EFFECT_SOUND_LOOPING","ABILITY_ILF_MANA_COST","ABILITY_ILF_NUMBER_OF_WAVES","ABILITY_ILF_NUMBER_OF_SHARDS","ABILITY_ILF_NUMBER_OF_UNITS_TELEPORTED","ABILITY_ILF_SUMMONED_UNIT_COUNT_HWE2","ABILITY_ILF_NUMBER_OF_IMAGES","ABILITY_ILF_NUMBER_OF_CORPSES_RAISED_UAN1","ABILITY_ILF_MORPHING_FLAGS","ABILITY_ILF_STRENGTH_BONUS_NRG5","ABILITY_ILF_DEFENSE_BONUS_NRG6","ABILITY_ILF_NUMBER_OF_TARGETS_HIT","ABILITY_ILF_DETECTION_TYPE_OFS1","ABILITY_ILF_NUMBER_OF_SUMMONED_UNITS_OSF2","ABILITY_ILF_NUMBER_OF_SUMMONED_UNITS_EFN1","ABILITY_ILF_NUMBER_OF_CORPSES_RAISED_HRE1","ABILITY_ILF_STACK_FLAGS","ABILITY_ILF_MINIMUM_NUMBER_OF_UNITS","ABILITY_ILF_MAXIMUM_NUMBER_OF_UNITS_NDP3","ABILITY_ILF_NUMBER_OF_UNITS_CREATED_NRC2","ABILITY_ILF_SHIELD_LIFE","ABILITY_ILF_MANA_LOSS_AMS4","ABILITY_ILF_GOLD_PER_INTERVAL_BGM1","ABILITY_ILF_MAX_NUMBER_OF_MINERS","ABILITY_ILF_CARGO_CAPACITY","ABILITY_ILF_MAXIMUM_CREEP_LEVEL_DEV3","ABILITY_ILF_MAX_CREEP_LEVEL_DEV1","ABILITY_ILF_GOLD_PER_INTERVAL_EGM1","ABILITY_ILF_DEFENSE_REDUCTION","ABILITY_ILF_DETECTION_TYPE_FLA1","ABILITY_ILF_FLARE_COUNT","ABILITY_ILF_MAX_GOLD","ABILITY_ILF_MINING_CAPACITY","ABILITY_ILF_MAXIMUM_NUMBER_OF_CORPSES_GYD1","ABILITY_ILF_DAMAGE_TO_TREE","ABILITY_ILF_LUMBER_CAPACITY","ABILITY_ILF_GOLD_CAPACITY","ABILITY_ILF_DEFENSE_INCREASE_INF2","ABILITY_ILF_INTERACTION_TYPE","ABILITY_ILF_GOLD_COST_NDT1","ABILITY_ILF_LUMBER_COST_NDT2","ABILITY_ILF_DETECTION_TYPE_NDT3","ABILITY_ILF_STACKING_TYPE_POI4","ABILITY_ILF_STACKING_TYPE_POA5","ABILITY_ILF_MAXIMUM_CREEP_LEVEL_PLY1","ABILITY_ILF_MAXIMUM_CREEP_LEVEL_POS1","ABILITY_ILF_MOVEMENT_UPDATE_FREQUENCY_PRG1","ABILITY_ILF_ATTACK_UPDATE_FREQUENCY_PRG2","ABILITY_ILF_MANA_LOSS_PRG6","ABILITY_ILF_UNITS_SUMMONED_TYPE_ONE","ABILITY_ILF_UNITS_SUMMONED_TYPE_TWO","ABILITY_ILF_MAX_UNITS_SUMMONED","ABILITY_ILF_ALLOW_WHEN_FULL_REJ3","ABILITY_ILF_MAXIMUM_UNITS_CHARGED_TO_CASTER","ABILITY_ILF_MAXIMUM_UNITS_AFFECTED","ABILITY_ILF_DEFENSE_INCREASE_ROA2","ABILITY_ILF_MAX_UNITS_ROA7","ABILITY_ILF_ROOTED_WEAPONS","ABILITY_ILF_UPROOTED_WEAPONS","ABILITY_ILF_UPROOTED_DEFENSE_TYPE","ABILITY_ILF_ACCUMULATION_STEP","ABILITY_ILF_NUMBER_OF_OWLS","ABILITY_ILF_STACKING_TYPE_SPO4","ABILITY_ILF_NUMBER_OF_UNITS","ABILITY_ILF_SPIDER_CAPACITY","ABILITY_ILF_INTERVALS_BEFORE_CHANGING_TREES","ABILITY_ILF_AGILITY_BONUS","ABILITY_ILF_INTELLIGENCE_BONUS","ABILITY_ILF_STRENGTH_BONUS_ISTR","ABILITY_ILF_ATTACK_BONUS","ABILITY_ILF_DEFENSE_BONUS_IDEF","ABILITY_ILF_SUMMON_1_AMOUNT","ABILITY_ILF_SUMMON_2_AMOUNT","ABILITY_ILF_EXPERIENCE_GAINED","ABILITY_ILF_HIT_POINTS_GAINED_IHPG","ABILITY_ILF_MANA_POINTS_GAINED_IMPG","ABILITY_ILF_HIT_POINTS_GAINED_IHP2","ABILITY_ILF_MANA_POINTS_GAINED_IMP2","ABILITY_ILF_DAMAGE_BONUS_DICE","ABILITY_ILF_ARMOR_PENALTY_IARP","ABILITY_ILF_ENABLED_ATTACK_INDEX_IOB5","ABILITY_ILF_LEVELS_GAINED","ABILITY_ILF_MAX_LIFE_GAINED","ABILITY_ILF_MAX_MANA_GAINED","ABILITY_ILF_GOLD_GIVEN","ABILITY_ILF_LUMBER_GIVEN","ABILITY_ILF_DETECTION_TYPE_IFA1","ABILITY_ILF_MAXIMUM_CREEP_LEVEL_ICRE","ABILITY_ILF_MOVEMENT_SPEED_BONUS","ABILITY_ILF_HIT_POINTS_REGENERATED_PER_SECOND","ABILITY_ILF_SIGHT_RANGE_BONUS","ABILITY_ILF_DAMAGE_PER_DURATION","ABILITY_ILF_MANA_USED_PER_SECOND","ABILITY_ILF_EXTRA_MANA_REQUIRED","ABILITY_ILF_DETECTION_RADIUS_IDET","ABILITY_ILF_MANA_LOSS_PER_UNIT_IDIM","ABILITY_ILF_DAMAGE_TO_SUMMONED_UNITS_IDID","ABILITY_ILF_MAXIMUM_NUMBER_OF_UNITS_IREC","ABILITY_ILF_DELAY_AFTER_DEATH_SECONDS","ABILITY_ILF_RESTORED_LIFE","ABILITY_ILF_RESTORED_MANA__1_FOR_CURRENT","ABILITY_ILF_HIT_POINTS_RESTORED","ABILITY_ILF_MANA_POINTS_RESTORED","ABILITY_ILF_MAXIMUM_NUMBER_OF_UNITS_ITPM","ABILITY_ILF_NUMBER_OF_CORPSES_RAISED_CAD1","ABILITY_ILF_TERRAIN_DEFORMATION_DURATION_MS","ABILITY_ILF_MAXIMUM_UNITS","ABILITY_ILF_DETECTION_TYPE_DET1","ABILITY_ILF_GOLD_COST_PER_STRUCTURE","ABILITY_ILF_LUMBER_COST_PER_USE","ABILITY_ILF_DETECTION_TYPE_NSP3","ABILITY_ILF_NUMBER_OF_SWARM_UNITS","ABILITY_ILF_MAX_SWARM_UNITS_PER_TARGET","ABILITY_ILF_NUMBER_OF_SUMMONED_UNITS_NBA2","ABILITY_ILF_MAXIMUM_CREEP_LEVEL_NCH1","ABILITY_ILF_ATTACKS_PREVENTED","ABILITY_ILF_MAXIMUM_NUMBER_OF_TARGETS_EFK3","ABILITY_ILF_NUMBER_OF_SUMMONED_UNITS_ESV1","ABILITY_ILF_MAXIMUM_NUMBER_OF_CORPSES_EXH1","ABILITY_ILF_ITEM_CAPACITY","ABILITY_ILF_MAXIMUM_NUMBER_OF_TARGETS_SPL2","ABILITY_ILF_ALLOW_WHEN_FULL_IRL3","ABILITY_ILF_MAXIMUM_DISPELLED_UNITS","ABILITY_ILF_NUMBER_OF_LURES","ABILITY_ILF_NEW_TIME_OF_DAY_HOUR","ABILITY_ILF_NEW_TIME_OF_DAY_MINUTE","ABILITY_ILF_NUMBER_OF_UNITS_CREATED_MEC1","ABILITY_ILF_MINIMUM_SPELLS","ABILITY_ILF_MAXIMUM_SPELLS","ABILITY_ILF_DISABLED_ATTACK_INDEX","ABILITY_ILF_ENABLED_ATTACK_INDEX_GRA4","ABILITY_ILF_MAXIMUM_ATTACKS","ABILITY_ILF_BUILDING_TYPES_ALLOWED_NPR1","ABILITY_ILF_BUILDING_TYPES_ALLOWED_NSA1","ABILITY_ILF_ATTACK_MODIFICATION","ABILITY_ILF_SUMMONED_UNIT_COUNT_NPA5","ABILITY_ILF_UPGRADE_LEVELS","ABILITY_ILF_NUMBER_OF_SUMMONED_UNITS_NDO2","ABILITY_ILF_BEASTS_PER_SECOND","ABILITY_ILF_TARGET_TYPE","ABILITY_ILF_OPTIONS","ABILITY_ILF_ARMOR_PENALTY_NAB3","ABILITY_ILF_WAVE_COUNT_NHS6","ABILITY_ILF_MAX_CREEP_LEVEL_NTM3","ABILITY_ILF_MISSILE_COUNT","ABILITY_ILF_SPLIT_ATTACK_COUNT","ABILITY_ILF_GENERATION_COUNT","ABILITY_ILF_ROCK_RING_COUNT","ABILITY_ILF_WAVE_COUNT_NVC2","ABILITY_ILF_PREFER_HOSTILES_TAU1","ABILITY_ILF_PREFER_FRIENDLIES_TAU2","ABILITY_ILF_MAX_UNITS_TAU3","ABILITY_ILF_NUMBER_OF_PULSES","ABILITY_ILF_SUMMONED_UNIT_TYPE_HWE1","ABILITY_ILF_SUMMONED_UNIT_UIN4","ABILITY_ILF_SUMMONED_UNIT_OSF1","ABILITY_ILF_SUMMONED_UNIT_TYPE_EFNU","ABILITY_ILF_SUMMONED_UNIT_TYPE_NBAU","ABILITY_ILF_SUMMONED_UNIT_TYPE_NTOU","ABILITY_ILF_SUMMONED_UNIT_TYPE_ESVU","ABILITY_ILF_SUMMONED_UNIT_TYPES","ABILITY_ILF_SUMMONED_UNIT_TYPE_NDOU","ABILITY_ILF_ALTERNATE_FORM_UNIT_EMEU","ABILITY_ILF_PLAGUE_WARD_UNIT_TYPE","ABILITY_ILF_ALLOWED_UNIT_TYPE_BTL1","ABILITY_ILF_NEW_UNIT_TYPE","ABILITY_ILF_RESULTING_UNIT_TYPE_ENT1","ABILITY_ILF_CORPSE_UNIT_TYPE","ABILITY_ILF_ALLOWED_UNIT_TYPE_LOA1","ABILITY_ILF_UNIT_TYPE_FOR_LIMIT_CHECK","ABILITY_ILF_WARD_UNIT_TYPE_STAU","ABILITY_ILF_EFFECT_ABILITY","ABILITY_ILF_CONVERSION_UNIT","ABILITY_ILF_UNIT_TO_PRESERVE","ABILITY_ILF_UNIT_TYPE_ALLOWED","ABILITY_ILF_SWARM_UNIT_TYPE","ABILITY_ILF_RESULTING_UNIT_TYPE_COAU","ABILITY_ILF_UNIT_TYPE_EXHU","ABILITY_ILF_WARD_UNIT_TYPE_HWDU","ABILITY_ILF_LURE_UNIT_TYPE","ABILITY_ILF_UNIT_TYPE_IPMU","ABILITY_ILF_FACTORY_UNIT_ID","ABILITY_ILF_SPAWN_UNIT_ID_NFYU","ABILITY_ILF_DESTRUCTIBLE_ID","ABILITY_ILF_UPGRADE_TYPE","ABILITY_ILF_MIND_CONTROLLED_UNIT_LIMIT","ABILITY_ILF_DAMAGE_STRENGTH_MODIFIER_PERCENT","ABILITY_ILF_MAX_TARGETS_HIT","ABILITY_ILF_ATTACK_SPEED_REDUCTION_PERCENT_SWP9","ABILITY_ILF_ALLY_PASSIVE_STAT_AMPLIFY_PERCENT","ABILITY_ILF_ATTACK_SPEED_GAIN_PERCENT","ABILITY_ILF_MOVEMENT_SPEED_GAIN_PERCENT","ABILITY_ILF_HEALTH_COST_PERCENT","ABILITY_ILF_BONUS_STRENGTH_UVG2","ABILITY_ILF_BONUS_RESOLVE_PERCENT","ABILITY_ILF_BONUS_LIFE_STEAL_PERCENT","ABILITY_ILF_BONUS_SPELL_VAMP_PERCENT","ABILITY_ILF_DOUBLE_BONUS_BELOW_HEALTH_PERCENT","ABILITY_ILF_MAX_CHARGES_UBR3","ABILITY_ILF_STACKS_REQUIRED","ABILITY_ILF_MAX_ATTACK_SPEED_STACKS","ABILITY_ILF_MAX_CHARGES_UWF1","ABILITY_ILF_TARGET_ARMOR_REDUCTION","ABILITY_RLF_CASTING_TIME","ABILITY_RLF_DURATION_NORMAL","ABILITY_RLF_DURATION_HERO","ABILITY_RLF_COOLDOWN","ABILITY_RLF_AREA_OF_EFFECT","ABILITY_RLF_CAST_RANGE","ABILITY_RLF_DAMAGE_HBZ2","ABILITY_RLF_BUILDING_REDUCTION_HBZ4","ABILITY_RLF_DAMAGE_PER_SECOND_HBZ5","ABILITY_RLF_MAXIMUM_DAMAGE_PER_WAVE","ABILITY_RLF_MANA_REGENERATION_INCREASE","ABILITY_RLF_CASTING_DELAY","ABILITY_RLF_DAMAGE_PER_SECOND_OWW1","ABILITY_RLF_MAGIC_DAMAGE_REDUCTION_OWW2","ABILITY_RLF_CHANCE_TO_CRITICAL_STRIKE","ABILITY_RLF_DAMAGE_MULTIPLIER_OCR2","ABILITY_RLF_DAMAGE_BONUS_OCR3","ABILITY_RLF_CHANCE_TO_EVADE_OCR4","ABILITY_RLF_DAMAGE_DEALT_PERCENT_OMI2","ABILITY_RLF_DAMAGE_TAKEN_PERCENT_OMI3","ABILITY_RLF_ANIMATION_DELAY","ABILITY_RLF_TRANSITION_TIME","ABILITY_RLF_MOVEMENT_SPEED_INCREASE_PERCENT_OWK2","ABILITY_RLF_BACKSTAB_DAMAGE","ABILITY_RLF_AMOUNT_HEALED_DAMAGED_UDC1","ABILITY_RLF_LIFE_CONVERTED_TO_MANA","ABILITY_RLF_LIFE_CONVERTED_TO_LIFE","ABILITY_RLF_MOVEMENT_SPEED_INCREASE_PERCENT_UAU1","ABILITY_RLF_LIFE_REGENERATION_INCREASE_PERCENT","ABILITY_RLF_CHANCE_TO_EVADE_EEV1","ABILITY_RLF_DAMAGE_PER_INTERVAL","ABILITY_RLF_MANA_DRAINED_PER_SECOND_EIM2","ABILITY_RLF_BUFFER_MANA_REQUIRED","ABILITY_RLF_MAX_MANA_DRAINED","ABILITY_RLF_BOLT_DELAY","ABILITY_RLF_BOLT_LIFETIME","ABILITY_RLF_ALTITUDE_ADJUSTMENT_DURATION","ABILITY_RLF_LANDING_DELAY_TIME","ABILITY_RLF_ALTERNATE_FORM_HIT_POINT_BONUS","ABILITY_RLF_MOVE_SPEED_BONUS_INFO_PANEL_ONLY","ABILITY_RLF_ATTACK_SPEED_BONUS_INFO_PANEL_ONLY","ABILITY_RLF_LIFE_REGENERATION_RATE_PER_SECOND","ABILITY_RLF_STUN_DURATION_USL1","ABILITY_RLF_ATTACK_DAMAGE_STOLEN_PERCENT","ABILITY_RLF_DAMAGE_UCS1","ABILITY_RLF_MAX_DAMAGE_UCS2","ABILITY_RLF_DISTANCE_UCS3","ABILITY_RLF_FINAL_AREA_UCS4","ABILITY_RLF_DAMAGE_UIN1","ABILITY_RLF_DURATION","ABILITY_RLF_IMPACT_DELAY","ABILITY_RLF_DAMAGE_PER_TARGET_OCL1","ABILITY_RLF_DAMAGE_REDUCTION_PER_TARGET","ABILITY_RLF_EFFECT_DELAY_OEQ1","ABILITY_RLF_DAMAGE_PER_SECOND_TO_BUILDINGS","ABILITY_RLF_UNITS_SLOWED_PERCENT","ABILITY_RLF_FINAL_AREA_OEQ4","ABILITY_RLF_DAMAGE_PER_SECOND_EER1","ABILITY_RLF_DAMAGE_DEALT_TO_ATTACKERS","ABILITY_RLF_LIFE_HEALED","ABILITY_RLF_HEAL_INTERVAL","ABILITY_RLF_BUILDING_REDUCTION_ETQ3","ABILITY_RLF_INITIAL_IMMUNITY_DURATION","ABILITY_RLF_MAX_LIFE_DRAINED_PER_SECOND_PERCENT","ABILITY_RLF_BUILDING_REDUCTION_UDD2","ABILITY_RLF_ARMOR_DURATION","ABILITY_RLF_ARMOR_BONUS_UFA2","ABILITY_RLF_AREA_OF_EFFECT_DAMAGE","ABILITY_RLF_SPECIFIC_TARGET_DAMAGE_UFN2","ABILITY_RLF_DAMAGE_BONUS_HFA1","ABILITY_RLF_DAMAGE_DEALT_ESF1","ABILITY_RLF_DAMAGE_INTERVAL_ESF2","ABILITY_RLF_BUILDING_REDUCTION_ESF3","ABILITY_RLF_DAMAGE_BONUS_PERCENT","ABILITY_RLF_DEFENSE_BONUS_HAV1","ABILITY_RLF_HIT_POINT_BONUS","ABILITY_RLF_DAMAGE_BONUS_HAV3","ABILITY_RLF_MAGIC_DAMAGE_REDUCTION_HAV4","ABILITY_RLF_CHANCE_TO_BASH","ABILITY_RLF_DAMAGE_MULTIPLIER_HBH2","ABILITY_RLF_DAMAGE_BONUS_HBH3","ABILITY_RLF_CHANCE_TO_MISS_HBH4","ABILITY_RLF_DAMAGE_HTB1","ABILITY_RLF_AOE_DAMAGE","ABILITY_RLF_SPECIFIC_TARGET_DAMAGE_HTC2","ABILITY_RLF_MOVEMENT_SPEED_REDUCTION_PERCENT_HTC3","ABILITY_RLF_ATTACK_SPEED_REDUCTION_PERCENT_HTC4","ABILITY_RLF_ARMOR_BONUS_HAD1","ABILITY_RLF_AMOUNT_HEALED_DAMAGED_HHB1","ABILITY_RLF_EXTRA_DAMAGE_HCA1","ABILITY_RLF_MOVEMENT_SPEED_FACTOR_HCA2","ABILITY_RLF_ATTACK_SPEED_FACTOR_HCA3","ABILITY_RLF_MOVEMENT_SPEED_INCREASE_PERCENT_OAE1","ABILITY_RLF_ATTACK_SPEED_INCREASE_PERCENT_OAE2","ABILITY_RLF_REINCARNATION_DELAY","ABILITY_RLF_DAMAGE_OSH1","ABILITY_RLF_MAXIMUM_DAMAGE_OSH2","ABILITY_RLF_DISTANCE_OSH3","ABILITY_RLF_FINAL_AREA_OSH4","ABILITY_RLF_GRAPHIC_DELAY_NFD1","ABILITY_RLF_GRAPHIC_DURATION_NFD2","ABILITY_RLF_DAMAGE_NFD3","ABILITY_RLF_SUMMONED_UNIT_DAMAGE_AMS1","ABILITY_RLF_MAGIC_DAMAGE_REDUCTION_AMS2","ABILITY_RLF_AURA_DURATION","ABILITY_RLF_DAMAGE_PER_SECOND_APL2","ABILITY_RLF_DURATION_OF_PLAGUE_WARD","ABILITY_RLF_AMOUNT_OF_HIT_POINTS_REGENERATED","ABILITY_RLF_ATTACK_DAMAGE_INCREASE_AKB1","ABILITY_RLF_MANA_LOSS_ADM1","ABILITY_RLF_SUMMONED_UNIT_DAMAGE_ADM2","ABILITY_RLF_EXPANSION_AMOUNT","ABILITY_RLF_INTERVAL_DURATION_BGM2","ABILITY_RLF_RADIUS_OF_MINING_RING","ABILITY_RLF_ATTACK_SPEED_INCREASE_PERCENT_BLO1","ABILITY_RLF_MOVEMENT_SPEED_INCREASE_PERCENT_BLO2","ABILITY_RLF_SCALING_FACTOR","ABILITY_RLF_HIT_POINTS_PER_SECOND_CAN1","ABILITY_RLF_MAX_HIT_POINTS","ABILITY_RLF_DAMAGE_PER_SECOND_DEV2","ABILITY_RLF_MOVEMENT_UPDATE_FREQUENCY_CHD1","ABILITY_RLF_ATTACK_UPDATE_FREQUENCY_CHD2","ABILITY_RLF_SUMMONED_UNIT_DAMAGE_CHD3","ABILITY_RLF_MOVEMENT_SPEED_REDUCTION_PERCENT_CRI1","ABILITY_RLF_ATTACK_SPEED_REDUCTION_PERCENT_CRI2","ABILITY_RLF_DAMAGE_REDUCTION_CRI3","ABILITY_RLF_CHANCE_TO_MISS_CRS","ABILITY_RLF_FULL_DAMAGE_RADIUS_DDA1","ABILITY_RLF_FULL_DAMAGE_AMOUNT_DDA2","ABILITY_RLF_PARTIAL_DAMAGE_RADIUS","ABILITY_RLF_PARTIAL_DAMAGE_AMOUNT","ABILITY_RLF_BUILDING_DAMAGE_FACTOR_SDS1","ABILITY_RLF_MAX_DAMAGE_UCO5","ABILITY_RLF_MOVE_SPEED_BONUS_UCO6","ABILITY_RLF_DAMAGE_TAKEN_PERCENT_DEF1","ABILITY_RLF_DAMAGE_DEALT_PERCENT_DEF2","ABILITY_RLF_MOVEMENT_SPEED_FACTOR_DEF3","ABILITY_RLF_ATTACK_SPEED_FACTOR_DEF4","ABILITY_RLF_MAGIC_DAMAGE_REDUCTION_DEF5","ABILITY_RLF_CHANCE_TO_DEFLECT","ABILITY_RLF_DEFLECT_DAMAGE_TAKEN_PIERCING","ABILITY_RLF_DEFLECT_DAMAGE_TAKEN_SPELLS","ABILITY_RLF_RIP_DELAY","ABILITY_RLF_EAT_DELAY","ABILITY_RLF_HIT_POINTS_GAINED_EAT3","ABILITY_RLF_AIR_UNIT_LOWER_DURATION","ABILITY_RLF_AIR_UNIT_HEIGHT","ABILITY_RLF_MELEE_ATTACK_RANGE","ABILITY_RLF_INTERVAL_DURATION_EGM2","ABILITY_RLF_EFFECT_DELAY_FLA2","ABILITY_RLF_MINING_DURATION","ABILITY_RLF_RADIUS_OF_GRAVESTONES","ABILITY_RLF_RADIUS_OF_CORPSES","ABILITY_RLF_HIT_POINTS_GAINED_HEA1","ABILITY_RLF_DAMAGE_INCREASE_PERCENT_INF1","ABILITY_RLF_AUTOCAST_RANGE","ABILITY_RLF_LIFE_REGEN_RATE","ABILITY_RLF_GRAPHIC_DELAY_LIT1","ABILITY_RLF_GRAPHIC_DURATION_LIT2","ABILITY_RLF_DAMAGE_PER_SECOND_LSH1","ABILITY_RLF_MANA_GAINED","ABILITY_RLF_HIT_POINTS_GAINED_MBT2","ABILITY_RLF_AUTOCAST_REQUIREMENT","ABILITY_RLF_WATER_HEIGHT","ABILITY_RLF_ACTIVATION_DELAY_MIN1","ABILITY_RLF_INVISIBILITY_TRANSITION_TIME","ABILITY_RLF_ACTIVATION_RADIUS","ABILITY_RLF_AMOUNT_REGENERATED","ABILITY_RLF_DAMAGE_PER_SECOND_POI1","ABILITY_RLF_ATTACK_SPEED_FACTOR_POI2","ABILITY_RLF_MOVEMENT_SPEED_FACTOR_POI3","ABILITY_RLF_EXTRA_DAMAGE_POA1","ABILITY_RLF_DAMAGE_PER_SECOND_POA2","ABILITY_RLF_ATTACK_SPEED_FACTOR_POA3","ABILITY_RLF_MOVEMENT_SPEED_FACTOR_POA4","ABILITY_RLF_DAMAGE_AMPLIFICATION","ABILITY_RLF_CHANCE_TO_STOMP_PERCENT","ABILITY_RLF_DAMAGE_DEALT_WAR2","ABILITY_RLF_FULL_DAMAGE_RADIUS_WAR3","ABILITY_RLF_HALF_DAMAGE_RADIUS_WAR4","ABILITY_RLF_SUMMONED_UNIT_DAMAGE_PRG3","ABILITY_RLF_UNIT_PAUSE_DURATION","ABILITY_RLF_HERO_PAUSE_DURATION","ABILITY_RLF_HIT_POINTS_GAINED_REJ1","ABILITY_RLF_MANA_POINTS_GAINED_REJ2","ABILITY_RLF_MINIMUM_LIFE_REQUIRED","ABILITY_RLF_MINIMUM_MANA_REQUIRED","ABILITY_RLF_REPAIR_COST_RATIO","ABILITY_RLF_REPAIR_TIME_RATIO","ABILITY_RLF_POWERBUILD_COST","ABILITY_RLF_POWERBUILD_RATE","ABILITY_RLF_NAVAL_RANGE_BONUS","ABILITY_RLF_DAMAGE_INCREASE_PERCENT_ROA1","ABILITY_RLF_LIFE_REGENERATION_RATE","ABILITY_RLF_MANA_REGEN","ABILITY_RLF_DAMAGE_INCREASE","ABILITY_RLF_SALVAGE_COST_RATIO","ABILITY_RLF_IN_FLIGHT_SIGHT_RADIUS","ABILITY_RLF_HOVERING_SIGHT_RADIUS","ABILITY_RLF_HOVERING_HEIGHT","ABILITY_RLF_DURATION_OF_OWLS","ABILITY_RLF_FADE_DURATION","ABILITY_RLF_DAY_NIGHT_DURATION","ABILITY_RLF_ACTION_DURATION","ABILITY_RLF_MOVEMENT_SPEED_FACTOR_SLO1","ABILITY_RLF_ATTACK_SPEED_FACTOR_SLO2","ABILITY_RLF_DAMAGE_PER_SECOND_SPO1","ABILITY_RLF_MOVEMENT_SPEED_FACTOR_SPO2","ABILITY_RLF_ATTACK_SPEED_FACTOR_SPO3","ABILITY_RLF_ACTIVATION_DELAY_STA1","ABILITY_RLF_DETECTION_RADIUS_STA2","ABILITY_RLF_DETONATION_RADIUS","ABILITY_RLF_STUN_DURATION_STA4","ABILITY_RLF_ATTACK_SPEED_BONUS_PERCENT","ABILITY_RLF_DAMAGE_PER_SECOND_UHF2","ABILITY_RLF_LUMBER_PER_INTERVAL","ABILITY_RLF_ART_ATTACHMENT_HEIGHT","ABILITY_RLF_TELEPORT_AREA_WIDTH","ABILITY_RLF_TELEPORT_AREA_HEIGHT","ABILITY_RLF_LIFE_STOLEN_PER_ATTACK","ABILITY_RLF_DAMAGE_BONUS_IDAM","ABILITY_RLF_CHANCE_TO_HIT_UNITS_PERCENT","ABILITY_RLF_CHANCE_TO_HIT_HEROS_PERCENT","ABILITY_RLF_CHANCE_TO_HIT_SUMMONS_PERCENT","ABILITY_RLF_DELAY_FOR_TARGET_EFFECT","ABILITY_RLF_DAMAGE_DEALT_PERCENT_OF_NORMAL","ABILITY_RLF_DAMAGE_RECEIVED_MULTIPLIER","ABILITY_RLF_MANA_REGENERATION_BONUS_AS_FRACTION_OF_NORMAL","ABILITY_RLF_MOVEMENT_SPEED_INCREASE_ISPI","ABILITY_RLF_DAMAGE_PER_SECOND_IDPS","ABILITY_RLF_ATTACK_DAMAGE_INCREASE_CAC1","ABILITY_RLF_DAMAGE_PER_SECOND_COR1","ABILITY_RLF_ATTACK_SPEED_INCREASE_ISX1","ABILITY_RLF_DAMAGE_WRS1","ABILITY_RLF_TERRAIN_DEFORMATION_AMPLITUDE","ABILITY_RLF_DAMAGE_CTC1","ABILITY_RLF_EXTRA_DAMAGE_TO_TARGET","ABILITY_RLF_MOVEMENT_SPEED_REDUCTION_CTC3","ABILITY_RLF_ATTACK_SPEED_REDUCTION_CTC4","ABILITY_RLF_DAMAGE_CTB1","ABILITY_RLF_CASTING_DELAY_SECONDS","ABILITY_RLF_MANA_LOSS_PER_UNIT_DTN1","ABILITY_RLF_DAMAGE_TO_SUMMONED_UNITS_DTN2","ABILITY_RLF_TRANSITION_TIME_SECONDS","ABILITY_RLF_MANA_DRAINED_PER_SECOND_NMR1","ABILITY_RLF_CHANCE_TO_REDUCE_DAMAGE_PERCENT","ABILITY_RLF_MINIMUM_DAMAGE","ABILITY_RLF_IGNORED_DAMAGE","ABILITY_RLF_FULL_DAMAGE_DEALT","ABILITY_RLF_FULL_DAMAGE_INTERVAL","ABILITY_RLF_HALF_DAMAGE_DEALT","ABILITY_RLF_HALF_DAMAGE_INTERVAL","ABILITY_RLF_BUILDING_REDUCTION_HFS5","ABILITY_RLF_MAXIMUM_DAMAGE_HFS6","ABILITY_RLF_MANA_PER_HIT_POINT","ABILITY_RLF_DAMAGE_ABSORBED_PERCENT","ABILITY_RLF_WAVE_DISTANCE","ABILITY_RLF_WAVE_TIME_SECONDS","ABILITY_RLF_DAMAGE_DEALT_UIM3","ABILITY_RLF_AIR_TIME_SECONDS_UIM4","ABILITY_RLF_UNIT_RELEASE_INTERVAL_SECONDS","ABILITY_RLF_DAMAGE_RETURN_FACTOR","ABILITY_RLF_DAMAGE_RETURN_THRESHOLD","ABILITY_RLF_RETURNED_DAMAGE_FACTOR","ABILITY_RLF_RECEIVED_DAMAGE_FACTOR","ABILITY_RLF_DEFENSE_BONUS_UTS3","ABILITY_RLF_DAMAGE_BONUS_NBA1","ABILITY_RLF_SUMMONED_UNIT_DURATION_SECONDS_NBA3","ABILITY_RLF_MANA_PER_SUMMONED_HITPOINT","ABILITY_RLF_CHARGE_FOR_CURRENT_LIFE","ABILITY_RLF_HIT_POINTS_DRAINED","ABILITY_RLF_MANA_POINTS_DRAINED","ABILITY_RLF_DRAIN_INTERVAL_SECONDS","ABILITY_RLF_LIFE_TRANSFERRED_PER_SECOND","ABILITY_RLF_MANA_TRANSFERRED_PER_SECOND","ABILITY_RLF_BONUS_LIFE_FACTOR","ABILITY_RLF_BONUS_LIFE_DECAY","ABILITY_RLF_BONUS_MANA_FACTOR","ABILITY_RLF_BONUS_MANA_DECAY","ABILITY_RLF_CHANCE_TO_MISS_PERCENT","ABILITY_RLF_MOVEMENT_SPEED_MODIFIER","ABILITY_RLF_ATTACK_SPEED_MODIFIER","ABILITY_RLF_DAMAGE_PER_SECOND_TDG1","ABILITY_RLF_MEDIUM_DAMAGE_RADIUS_TDG2","ABILITY_RLF_MEDIUM_DAMAGE_PER_SECOND","ABILITY_RLF_SMALL_DAMAGE_RADIUS_TDG4","ABILITY_RLF_SMALL_DAMAGE_PER_SECOND","ABILITY_RLF_AIR_TIME_SECONDS_TSP1","ABILITY_RLF_MINIMUM_HIT_INTERVAL_SECONDS","ABILITY_RLF_DAMAGE_PER_SECOND_NBF5","ABILITY_RLF_MAXIMUM_RANGE","ABILITY_RLF_MINIMUM_RANGE","ABILITY_RLF_DAMAGE_PER_TARGET_EFK1","ABILITY_RLF_MAXIMUM_TOTAL_DAMAGE","ABILITY_RLF_MAXIMUM_SPEED_ADJUSTMENT","ABILITY_RLF_DECAYING_DAMAGE","ABILITY_RLF_MOVEMENT_SPEED_FACTOR_ESH2","ABILITY_RLF_ATTACK_SPEED_FACTOR_ESH3","ABILITY_RLF_DECAY_POWER","ABILITY_RLF_INITIAL_DAMAGE_ESH5","ABILITY_RLF_MAXIMUM_LIFE_ABSORBED","ABILITY_RLF_MAXIMUM_MANA_ABSORBED","ABILITY_RLF_MOVEMENT_SPEED_INCREASE_BSK1","ABILITY_RLF_ATTACK_SPEED_INCREASE_BSK2","ABILITY_RLF_DAMAGE_TAKEN_INCREASE","ABILITY_RLF_LIFE_PER_UNIT","ABILITY_RLF_MANA_PER_UNIT","ABILITY_RLF_LIFE_PER_BUFF","ABILITY_RLF_MANA_PER_BUFF","ABILITY_RLF_SUMMONED_UNIT_DAMAGE_DVM5","ABILITY_RLF_DAMAGE_BONUS_FAK1","ABILITY_RLF_MEDIUM_DAMAGE_FACTOR_FAK2","ABILITY_RLF_SMALL_DAMAGE_FACTOR_FAK3","ABILITY_RLF_FULL_DAMAGE_RADIUS_FAK4","ABILITY_RLF_HALF_DAMAGE_RADIUS_FAK5","ABILITY_RLF_EXTRA_DAMAGE_PER_SECOND","ABILITY_RLF_MOVEMENT_SPEED_REDUCTION_LIQ2","ABILITY_RLF_ATTACK_SPEED_REDUCTION_LIQ3","ABILITY_RLF_MAGIC_DAMAGE_FACTOR","ABILITY_RLF_UNIT_DAMAGE_PER_MANA_POINT","ABILITY_RLF_HERO_DAMAGE_PER_MANA_POINT","ABILITY_RLF_UNIT_MAXIMUM_DAMAGE","ABILITY_RLF_HERO_MAXIMUM_DAMAGE","ABILITY_RLF_DAMAGE_COOLDOWN","ABILITY_RLF_DISTRIBUTED_DAMAGE_FACTOR_SPL1","ABILITY_RLF_LIFE_REGENERATED","ABILITY_RLF_MANA_REGENERATED","ABILITY_RLF_MANA_LOSS_PER_UNIT_IDC1","ABILITY_RLF_SUMMONED_UNIT_DAMAGE_IDC2","ABILITY_RLF_ACTIVATION_DELAY_IMO2","ABILITY_RLF_LURE_INTERVAL_SECONDS","ABILITY_RLF_DAMAGE_BONUS_ISR1","ABILITY_RLF_DAMAGE_REDUCTION_ISR2","ABILITY_RLF_DAMAGE_BONUS_IPV1","ABILITY_RLF_LIFE_STEAL_AMOUNT","ABILITY_RLF_LIFE_RESTORED_FACTOR","ABILITY_RLF_MANA_RESTORED_FACTOR","ABILITY_RLF_ATTACH_DELAY","ABILITY_RLF_REMOVE_DELAY","ABILITY_RLF_HERO_REGENERATION_DELAY","ABILITY_RLF_UNIT_REGENERATION_DELAY","ABILITY_RLF_MAGIC_DAMAGE_REDUCTION_NSA4","ABILITY_RLF_HIT_POINTS_PER_SECOND_NSA5","ABILITY_RLF_DAMAGE_TO_SUMMONED_UNITS_IXS1","ABILITY_RLF_MAGIC_DAMAGE_REDUCTION_IXS2","ABILITY_RLF_SUMMONED_UNIT_DURATION","ABILITY_RLF_SHIELD_COOLDOWN_TIME","ABILITY_RLF_DAMAGE_PER_SECOND_NDO1","ABILITY_RLF_SUMMONED_UNIT_DURATION_SECONDS_NDO3","ABILITY_RLF_MEDIUM_DAMAGE_RADIUS_FLK1","ABILITY_RLF_SMALL_DAMAGE_RADIUS_FLK2","ABILITY_RLF_FULL_DAMAGE_AMOUNT_FLK3","ABILITY_RLF_MEDIUM_DAMAGE_AMOUNT","ABILITY_RLF_SMALL_DAMAGE_AMOUNT","ABILITY_RLF_MOVEMENT_SPEED_REDUCTION_PERCENT_HBN1","ABILITY_RLF_ATTACK_SPEED_REDUCTION_PERCENT_HBN2","ABILITY_RLF_MAX_MANA_DRAINED_UNITS","ABILITY_RLF_DAMAGE_RATIO_UNITS_PERCENT","ABILITY_RLF_MAX_MANA_DRAINED_HEROS","ABILITY_RLF_DAMAGE_RATIO_HEROS_PERCENT","ABILITY_RLF_SUMMONED_DAMAGE","ABILITY_RLF_DISTRIBUTED_DAMAGE_FACTOR_NCA1","ABILITY_RLF_INITIAL_DAMAGE_PXF1","ABILITY_RLF_DAMAGE_PER_SECOND_PXF2","ABILITY_RLF_DAMAGE_PER_SECOND_MLS1","ABILITY_RLF_BEAST_COLLISION_RADIUS","ABILITY_RLF_DAMAGE_AMOUNT_NST3","ABILITY_RLF_DAMAGE_RADIUS","ABILITY_RLF_DAMAGE_DELAY","ABILITY_RLF_FOLLOW_THROUGH_TIME","ABILITY_RLF_ART_DURATION","ABILITY_RLF_MOVEMENT_SPEED_REDUCTION_PERCENT_NAB1","ABILITY_RLF_ATTACK_SPEED_REDUCTION_PERCENT_NAB2","ABILITY_RLF_PRIMARY_DAMAGE","ABILITY_RLF_SECONDARY_DAMAGE","ABILITY_RLF_DAMAGE_INTERVAL_NAB6","ABILITY_RLF_GOLD_COST_FACTOR","ABILITY_RLF_LUMBER_COST_FACTOR","ABILITY_RLF_MOVE_SPEED_BONUS_NEG1","ABILITY_RLF_DAMAGE_BONUS_NEG2","ABILITY_RLF_DAMAGE_AMOUNT_NCS1","ABILITY_RLF_DAMAGE_INTERVAL_NCS2","ABILITY_RLF_MAX_DAMAGE_NCS4","ABILITY_RLF_BUILDING_DAMAGE_FACTOR_NCS5","ABILITY_RLF_EFFECT_DURATION","ABILITY_RLF_SPAWN_INTERVAL_NSY1","ABILITY_RLF_SPAWN_UNIT_DURATION","ABILITY_RLF_SPAWN_UNIT_OFFSET","ABILITY_RLF_LEASH_RANGE_NSY5","ABILITY_RLF_SPAWN_INTERVAL_NFY1","ABILITY_RLF_LEASH_RANGE_NFY2","ABILITY_RLF_CHANCE_TO_DEMOLISH","ABILITY_RLF_DAMAGE_MULTIPLIER_BUILDINGS","ABILITY_RLF_DAMAGE_MULTIPLIER_UNITS","ABILITY_RLF_DAMAGE_MULTIPLIER_HEROES","ABILITY_RLF_BONUS_DAMAGE_MULTIPLIER","ABILITY_RLF_DEATH_DAMAGE_FULL_AMOUNT","ABILITY_RLF_DEATH_DAMAGE_FULL_AREA","ABILITY_RLF_DEATH_DAMAGE_HALF_AMOUNT","ABILITY_RLF_DEATH_DAMAGE_HALF_AREA","ABILITY_RLF_DEATH_DAMAGE_DELAY","ABILITY_RLF_DAMAGE_AMOUNT_NSO1","ABILITY_RLF_DAMAGE_PERIOD","ABILITY_RLF_DAMAGE_PENALTY","ABILITY_RLF_MOVEMENT_SPEED_REDUCTION_PERCENT_NSO4","ABILITY_RLF_ATTACK_SPEED_REDUCTION_PERCENT_NSO5","ABILITY_RLF_SPLIT_DELAY","ABILITY_RLF_MAX_HITPOINT_FACTOR","ABILITY_RLF_LIFE_DURATION_SPLIT_BONUS","ABILITY_RLF_WAVE_INTERVAL","ABILITY_RLF_BUILDING_DAMAGE_FACTOR_NVC4","ABILITY_RLF_FULL_DAMAGE_AMOUNT_NVC5","ABILITY_RLF_HALF_DAMAGE_FACTOR","ABILITY_RLF_INTERVAL_BETWEEN_PULSES","ABILITY_RLF_ALLY_HEALING_PER_SECOND","ABILITY_RLF_ENEMY_DAMAGE_PER_SECOND","ABILITY_RLF_ENEMY_HEALING_REDUCTION_PERCENT","ABILITY_RLF_ALLY_HEALING_BASE","ABILITY_RLF_HEALING_PER_DEBUFF_REMOVED","ABILITY_RLF_ALLY_BUFF_DURATION","ABILITY_RLF_ALLY_DAMAGE_BONUS_PERCENT_BASE","ABILITY_RLF_ALLY_DAMAGE_BONUS_PERCENT_PER_DEBUFF_REMOVED","ABILITY_RLF_ENEMY_STUN_DURATION","ABILITY_RLF_DAMAGE_TO_SUMMONS","ABILITY_RLF_ALLY_PERCENT_MAGIC_RESIST_INCREASE","ABILITY_RLF_ALLY_PERCENT_HEALING_INCREASE","ABILITY_RLF_ALLY_PERCENT_COOLDOWN_DECREASE","ABILITY_RLF_ENEMY_PERCENT_MAGIC_RESIST_DECREASE","ABILITY_RLF_ENEMY_PERCENT_HEALING_DECREASE","ABILITY_RLF_ENEMY_PERCENT_COOLDOWN_INCREASE","ABILITY_RLF_ALLY_FLAT_MANA_REGEN","ABILITY_RLF_DASH_SPEED","ABILITY_RLF_DASH_DAMAGE","ABILITY_RLF_BONUS_CRITICAL_STRIKE","ABILITY_RLF_NORMAL_BONUS_CRITICAL_STRIKE_DURATION","ABILITY_RLF_HERO_BONUS_CRITICAL_STRIKE_DURATION","ABILITY_RLF_STUN_DURATION_ENS4","ABILITY_RLF_ATTACK_SPEED_REDUCTION_PERCENT_ENS5","ABILITY_RLF_BONUS_DAMAGE_TAKEN_PERCENT_ENS6","ABILITY_RLF_DAMAGE_SWP1","ABILITY_RLF_ATTACK_DISTANCE_SWP2","ABILITY_RLF_ATTACK_ANGLE_SWP3","ABILITY_RLF_DAMAGE_DELAY_SWP4","ABILITY_RLF_DAMAGE_HSL1","ABILITY_RLF_BONUS_DAMAGE_PERCENT_AGAINST_DEBUFFED","ABILITY_RLF_HEAL_PERCENT_ON_DAMAGE_DEALT","ABILITY_RLF_TARGET_INTERSECT_RADIUS","ABILITY_RLF_BURN_DAMAGE","ABILITY_RLF_BURN_DAMAGE_PULSE_FREQUENCY","ABILITY_RLF_BONUS_DAMAGE_TO_SUMMONS","ABILITY_RLF_HEAL_AMOUNT_TO_ALLY_UNITS","ABILITY_RLF_DEFENSE_HIC1","ABILITY_RLF_SPELL_DAMAGE_RESISTANCE","ABILITY_RLF_HEALING_HIC4","ABILITY_RLF_EXPLOSION_DAMAGE","ABILITY_RLF_HEALING_PER_TARGET_HIT","ABILITY_RLF_ARMOR_REDUCTION_SWP8","ABILITY_RLF_DAMAGE_PERCENT_OF_TARGET_MAX_HEALTH","ABILITY_RLF_COOLDOWN_REDUCTION_ON_HIT","ABILITY_RLF_DAMAGE_BONUS_HHR1","ABILITY_RLF_STUN_DURATION_NORMAL","ABILITY_RLF_STUN_DURATION_HERO","ABILITY_RLF_BONUS_DAMAGE_DEBUFF_DURATION_NORMAL","ABILITY_RLF_BONUS_DAMAGE_DEBUFF_DURATION_HERO","ABILITY_RLF_DEBUFF_BONUS_DAMAGE_RECEIVED_PERCENT","ABILITY_RLF_DEFENSE_INCREASE","ABILITY_RLF_DEFENSE_CAP","ABILITY_RLF_MAGIC_RESISTANCE_AT_CAP","ABILITY_RLF_BONUS_ATTACK_DAMAGE_PERCENT_AT_CAP","ABILITY_RLF_ARMOR_REDUCTION_DURATION_NORMAL","ABILITY_RLF_ARMOR_REDUCTION_DURATION_HERO","ABILITY_RLF_ALLY_INSTANT_HEAL","ABILITY_RLF_ALLY_HEAL_PER_SECOND","ABILITY_RLF_ALLY_MANA_RESTORE","ABILITY_RLF_ALLY_PASSIVE_COOLDOWN","ABILITY_RLF_ALLY_PASSIVE_DURATION","ABILITY_RLF_PASSIVE_RADIUS","ABILITY_RLF_MIND_CONTROL_DURATION_NORMAL","ABILITY_RLF_EXPLOSION_RADIUS_MCRD","ABILITY_RLF_EXPLOSION_RADIUS_SFRD","ABILITY_RLF_DAMAGE_REDUCTION_PERCENT_BLD1","ABILITY_RLF_MOVEMENT_SPEED_REDUCTION_PERCENT_BLD2","ABILITY_RLF_ATTACK_SPEED_INCREASE_PERCENT_BLD3","ABILITY_RLF_ON_DAMAGE_TAKEN_BONUS_DURATION","ABILITY_RLF_SWEEP_COOLDOWN_REDUCTION_ON_HIT","ABILITY_RLF_DAMAGE_REFLECTION_PERCENT","ABILITY_RLF_FLAT_DAMAGE_REFLECTION","ABILITY_RLF_ABILITY_SPEED_INCREASE_PERCENT","ABILITY_RLF_SHIELD_HEALTH","ABILITY_RLF_SHIELD_REFLECT_PERCENT","ABILITY_RLF_SHIELD_DURATION","ABILITY_RLF_TAUNTED_DEFENSE_REDUCTION","ABILITY_RLF_BONUS_ATTACK_SPEED_PERCENT_HGH1","ABILITY_RLF_BONUS_MOVE_SPEED_PERCENT_HGH2","ABILITY_RLF_BONUS_CRITICAL_HIT_PERCENT","ABILITY_RLF_BONUS_CRITICAL_DAMAGE_PERCENT","ABILITY_RLF_MANA_PER_SECOND_HGH6","ABILITY_RLF_BONUS_COOLDOWN_REDUCTION_PERCENT","ABILITY_RLF_BONUS_DAMAGE_UBR1","ABILITY_RLF_BONUS_DAMAGE_DURATION_UBR2","ABILITY_RLF_CHARGE_REGEN_TIME_UBR4","ABILITY_RLF_ALLY_MANA_PER_SECOND","ABILITY_RLF_ALLY_HEALING_PER_SECOND_ULA2","ABILITY_RLF_ALLY_SPELL_RESIST_PERCENT","ABILITY_RLF_ALLY_SPELL_AMP_PERCENT","ABILITY_RLF_ALLY_SPELL_CRIT_HIT_PERCENT","ABILITY_RLF_ALLY_MOVEMENT_SPEED_PERCENT","ABILITY_RLF_ENEMY_MANA_PER_SECOND","ABILITY_RLF_ENEMY_DAMAGE_PER_SECOND_ULA8","ABILITY_RLF_FLAT_MANA_GAIN","ABILITY_RLF_HEALING_RADIUS","ABILITY_RLF_FLAT_DAMAGE_UDB1","ABILITY_RLF_PERCENT_DAMAGE_UDB2","ABILITY_RLF_BONUS_ATTACK_SPEED_PER_ATTACK","ABILITY_RLF_CHARGE_REGEN_TIME_UWF2","ABILITY_RLF_DAMAGE_UWF3","ABILITY_RLF_COOLDOWN_REDUCTION_ON_AUTO_ATTACK","ABILITY_RLF_ATTACK_SPEED_REDUCTION_DURATION_NORMAL","ABILITY_RLF_ATTACK_SPEED_REDUCTION_DURATION_HERO","ABILITY_RLF_DAMAGE_BY_TARGET_MAX_HEALTH_DURATION_NORMAL","ABILITY_RLF_DAMAGE_BY_TARGET_MAX_HEALTH_DURATION_HERO","ABILITY_BLF_PERCENT_BONUS_HAB2","ABILITY_BLF_USE_TELEPORT_CLUSTERING_HMT3","ABILITY_BLF_NEVER_MISS_OCR5","ABILITY_BLF_EXCLUDE_ITEM_DAMAGE","ABILITY_BLF_BACKSTAB_DAMAGE","ABILITY_BLF_INHERIT_UPGRADES_UAN3","ABILITY_BLF_MANA_CONVERSION_AS_PERCENT","ABILITY_BLF_LIFE_CONVERSION_AS_PERCENT","ABILITY_BLF_LEAVE_TARGET_ALIVE","ABILITY_BLF_PERCENT_BONUS_UAU3","ABILITY_BLF_DAMAGE_IS_PERCENT_RECEIVED","ABILITY_BLF_MELEE_BONUS","ABILITY_BLF_RANGED_BONUS","ABILITY_BLF_FLAT_BONUS","ABILITY_BLF_NEVER_MISS_HBH5","ABILITY_BLF_PERCENT_BONUS_HAD2","ABILITY_BLF_CAN_DEACTIVATE","ABILITY_BLF_RAISED_UNITS_ARE_INVULNERABLE","ABILITY_BLF_PERCENTAGE_OAR2","ABILITY_BLF_SUMMON_BUSY_UNITS","ABILITY_BLF_CREATES_BLIGHT","ABILITY_BLF_EXPLODES_ON_DEATH","ABILITY_BLF_ALWAYS_AUTOCAST_FAE2","ABILITY_BLF_REGENERATE_ONLY_AT_NIGHT","ABILITY_BLF_SHOW_SELECT_UNIT_BUTTON","ABILITY_BLF_SHOW_UNIT_INDICATOR","ABILITY_BLF_CHARGE_OWNING_PLAYER","ABILITY_BLF_PERCENTAGE_ARM2","ABILITY_BLF_TARGET_IS_INVULNERABLE","ABILITY_BLF_TARGET_IS_MAGIC_IMMUNE","ABILITY_BLF_KILL_ON_CASTER_DEATH","ABILITY_BLF_NO_TARGET_REQUIRED_REJ4","ABILITY_BLF_ACCEPTS_GOLD","ABILITY_BLF_ACCEPTS_LUMBER","ABILITY_BLF_PREFER_HOSTILES_ROA5","ABILITY_BLF_PREFER_FRIENDLIES_ROA6","ABILITY_BLF_ROOTED_TURNING","ABILITY_BLF_ALWAYS_AUTOCAST_SLO3","ABILITY_BLF_HIDE_BUTTON","ABILITY_BLF_USE_TELEPORT_CLUSTERING_ITP2","ABILITY_BLF_IMMUNE_TO_MORPH_EFFECTS","ABILITY_BLF_DOES_NOT_BLOCK_BUILDINGS","ABILITY_BLF_AUTO_ACQUIRE_ATTACK_TARGETS","ABILITY_BLF_IMMUNE_TO_MORPH_EFFECTS_GHO2","ABILITY_BLF_DO_NOT_BLOCK_BUILDINGS","ABILITY_BLF_INCLUDE_RANGED_DAMAGE","ABILITY_BLF_INCLUDE_MELEE_DAMAGE","ABILITY_BLF_MOVE_TO_PARTNER","ABILITY_BLF_CAN_BE_DISPELLED","ABILITY_BLF_IGNORE_FRIENDLY_BUFFS","ABILITY_BLF_DROP_ITEMS_ON_DEATH","ABILITY_BLF_CAN_USE_ITEMS","ABILITY_BLF_CAN_GET_ITEMS","ABILITY_BLF_CAN_DROP_ITEMS","ABILITY_BLF_REPAIRS_ALLOWED","ABILITY_BLF_CASTER_ONLY_SPLASH","ABILITY_BLF_NO_TARGET_REQUIRED_IRL4","ABILITY_BLF_DISPEL_ON_ATTACK","ABILITY_BLF_AMOUNT_IS_RAW_VALUE","ABILITY_BLF_SHARED_SPELL_COOLDOWN","ABILITY_BLF_SLEEP_ONCE","ABILITY_BLF_ALLOW_ON_ANY_PLAYER_SLOT","ABILITY_BLF_DISABLE_OTHER_ABILITIES","ABILITY_BLF_ALLOW_BOUNTY","ABILITY_BLF_REMOVE_BUFFS_ON_ABILITY_START","ABILITY_BLF_SILENCES_WHEN_ENSNARED","ABILITY_BLF_REFRESH_COOLDOWN_ON_KILL_HSL3","ABILITY_BLF_ENABLE_CHAIN_EXPLOSION","ABILITY_BLF_DISPEL_MAGIC_BONUS_DAMAGE_TO_SUMMONS","ABILITY_BLF_REMOVES_NEGATIVE_DEBUFFS","ABILITY_BLF_REFRESH_COOLDOWN_ON_KILL_HHR7","ABILITY_BLF_MAKES_UNITS_UNDYING","ABILITY_SLF_ICON_NORMAL","ABILITY_SLF_CASTER","ABILITY_SLF_TARGET","ABILITY_SLF_SPECIAL","ABILITY_SLF_EFFECT","ABILITY_SLF_AREA_EFFECT","ABILITY_SLF_LIGHTNING_EFFECTS","ABILITY_SLF_MISSILE_ART","ABILITY_SLF_TOOLTIP_LEARN","ABILITY_SLF_TOOLTIP_LEARN_EXTENDED","ABILITY_SLF_TOOLTIP_NORMAL","ABILITY_SLF_TOOLTIP_TURN_OFF","ABILITY_SLF_TOOLTIP_NORMAL_EXTENDED","ABILITY_SLF_TOOLTIP_TURN_OFF_EXTENDED","ABILITY_SLF_NORMAL_FORM_UNIT_EME1","ABILITY_SLF_SPAWNED_UNITS","ABILITY_SLF_ABILITY_FOR_UNIT_CREATION","ABILITY_SLF_NORMAL_FORM_UNIT_MIL1","ABILITY_SLF_ALTERNATE_FORM_UNIT_MIL2","ABILITY_SLF_BASE_ORDER_ID_ANS5","ABILITY_SLF_MORPH_UNITS_GROUND","ABILITY_SLF_MORPH_UNITS_AIR","ABILITY_SLF_MORPH_UNITS_AMPHIBIOUS","ABILITY_SLF_MORPH_UNITS_WATER","ABILITY_SLF_UNIT_TYPE_ONE","ABILITY_SLF_UNIT_TYPE_TWO","ABILITY_SLF_UNIT_TYPE_SOD2","ABILITY_SLF_SUMMON_1_UNIT_TYPE","ABILITY_SLF_SUMMON_2_UNIT_TYPE","ABILITY_SLF_RACE_TO_CONVERT","ABILITY_SLF_PARTNER_UNIT_TYPE","ABILITY_SLF_PARTNER_UNIT_TYPE_ONE","ABILITY_SLF_PARTNER_UNIT_TYPE_TWO","ABILITY_SLF_REQUIRED_UNIT_TYPE","ABILITY_SLF_CONVERTED_UNIT_TYPE","ABILITY_SLF_SPELL_LIST","ABILITY_SLF_BASE_ORDER_ID_SPB5","ABILITY_SLF_BASE_ORDER_ID_NCL6","ABILITY_SLF_ABILITY_UPGRADE_1","ABILITY_SLF_ABILITY_UPGRADE_2","ABILITY_SLF_ABILITY_UPGRADE_3","ABILITY_SLF_ABILITY_UPGRADE_4","ABILITY_SLF_SPAWN_UNIT_ID_NSY2","ITEM_IF_LEVEL","ITEM_IF_NUMBER_OF_CHARGES","ITEM_IF_COOLDOWN_GROUP","ITEM_IF_MAX_HIT_POINTS","ITEM_IF_HIT_POINTS","ITEM_IF_PRIORITY","ITEM_IF_ARMOR_TYPE","ITEM_IF_TINTING_COLOR_RED","ITEM_IF_TINTING_COLOR_GREEN","ITEM_IF_TINTING_COLOR_BLUE","ITEM_IF_TINTING_COLOR_ALPHA","ITEM_RF_SCALING_VALUE","ITEM_BF_DROPPED_WHEN_CARRIER_DIES","ITEM_BF_CAN_BE_DROPPED","ITEM_BF_PERISHABLE","ITEM_BF_INCLUDE_AS_RANDOM_CHOICE","ITEM_BF_USE_AUTOMATICALLY_WHEN_ACQUIRED","ITEM_BF_CAN_BE_SOLD_TO_MERCHANTS","ITEM_BF_ACTIVELY_USED","ITEM_SF_MODEL_USED","UNIT_IF_DEFENSE_TYPE","UNIT_IF_ARMOR_TYPE","UNIT_IF_LOOPING_FADE_IN_RATE","UNIT_IF_LOOPING_FADE_OUT_RATE","UNIT_IF_AGILITY","UNIT_IF_INTELLIGENCE","UNIT_IF_STRENGTH","UNIT_IF_AGILITY_PERMANENT","UNIT_IF_INTELLIGENCE_PERMANENT","UNIT_IF_STRENGTH_PERMANENT","UNIT_IF_AGILITY_WITH_BONUS","UNIT_IF_INTELLIGENCE_WITH_BONUS","UNIT_IF_STRENGTH_WITH_BONUS","UNIT_IF_GOLD_BOUNTY_AWARDED_NUMBER_OF_DICE","UNIT_IF_GOLD_BOUNTY_AWARDED_BASE","UNIT_IF_GOLD_BOUNTY_AWARDED_SIDES_PER_DIE","UNIT_IF_LUMBER_BOUNTY_AWARDED_NUMBER_OF_DICE","UNIT_IF_LUMBER_BOUNTY_AWARDED_BASE","UNIT_IF_LUMBER_BOUNTY_AWARDED_SIDES_PER_DIE","UNIT_IF_LEVEL","UNIT_IF_FORMATION_RANK","UNIT_IF_ORIENTATION_INTERPOLATION","UNIT_IF_ELEVATION_SAMPLE_POINTS","UNIT_IF_TINTING_COLOR_RED","UNIT_IF_TINTING_COLOR_GREEN","UNIT_IF_TINTING_COLOR_BLUE","UNIT_IF_TINTING_COLOR_ALPHA","UNIT_IF_MOVE_TYPE","UNIT_IF_TARGETED_AS","UNIT_IF_UNIT_CLASSIFICATION","UNIT_IF_HIT_POINTS_REGENERATION_TYPE","UNIT_IF_PLACEMENT_PREVENTED_BY","UNIT_IF_PRIMARY_ATTRIBUTE","UNIT_RF_STRENGTH_PER_LEVEL","UNIT_RF_AGILITY_PER_LEVEL","UNIT_RF_INTELLIGENCE_PER_LEVEL","UNIT_RF_HIT_POINTS_REGENERATION_RATE","UNIT_RF_MANA_REGENERATION","UNIT_RF_DEATH_TIME","UNIT_RF_FLY_HEIGHT","UNIT_RF_FLY_MAX_HEIGHT","UNIT_RF_TURN_RATE","UNIT_RF_ELEVATION_SAMPLE_RADIUS","UNIT_RF_FOG_OF_WAR_SAMPLE_RADIUS","UNIT_RF_MAXIMUM_PITCH_ANGLE_DEGREES","UNIT_RF_MAXIMUM_ROLL_ANGLE_DEGREES","UNIT_RF_SCALING_VALUE","UNIT_RF_ANIMATION_RUN_SPEED","UNIT_RF_SELECTION_SCALE","UNIT_RF_SELECTION_CIRCLE_HEIGHT","UNIT_RF_SHADOW_IMAGE_HEIGHT","UNIT_RF_SHADOW_IMAGE_WIDTH","UNIT_RF_SHADOW_IMAGE_CENTER_X","UNIT_RF_SHADOW_IMAGE_CENTER_Y","UNIT_RF_ANIMATION_WALK_SPEED","UNIT_RF_DEFENSE","UNIT_RF_SIGHT_RADIUS","UNIT_RF_PRIORITY","UNIT_RF_SPEED","UNIT_RF_OCCLUDER_HEIGHT","UNIT_RF_HP","UNIT_RF_MANA","UNIT_RF_ACQUISITION_RANGE","UNIT_RF_CAST_BACK_SWING","UNIT_RF_CAST_POINT","UNIT_RF_MINIMUM_ATTACK_RANGE","UNIT_BF_RAISABLE","UNIT_BF_DECAYABLE","UNIT_BF_IS_A_BUILDING","UNIT_BF_USE_EXTENDED_LINE_OF_SIGHT","UNIT_BF_NEUTRAL_BUILDING_SHOWS_MINIMAP_ICON","UNIT_BF_HERO_HIDE_HERO_INTERFACE_ICON","UNIT_BF_HERO_HIDE_HERO_MINIMAP_DISPLAY","UNIT_BF_HERO_HIDE_HERO_DEATH_MESSAGE","UNIT_BF_HIDE_MINIMAP_DISPLAY","UNIT_BF_SCALE_PROJECTILES","UNIT_BF_SELECTION_CIRCLE_ON_WATER","UNIT_BF_HAS_WATER_SHADOW","UNIT_BF_SHOW_AIR_TO_GROUND","UNIT_BF_FORCE_DISPLAY_HP","UNIT_SF_NAME","UNIT_SF_PROPER_NAMES","UNIT_SF_GROUND_TEXTURE","UNIT_SF_SHADOW_IMAGE_UNIT","UNIT_WEAPON_IF_ATTACK_DAMAGE_NUMBER_OF_DICE","UNIT_WEAPON_IF_ATTACK_DAMAGE_BASE","UNIT_WEAPON_IF_ATTACK_DAMAGE_SIDES_PER_DIE","UNIT_WEAPON_IF_ATTACK_MAXIMUM_NUMBER_OF_TARGETS","UNIT_WEAPON_IF_ATTACK_ATTACK_TYPE","UNIT_WEAPON_IF_ATTACK_WEAPON_SOUND","UNIT_WEAPON_IF_ATTACK_AREA_OF_EFFECT_TARGETS","UNIT_WEAPON_IF_ATTACK_TARGETS_ALLOWED","UNIT_WEAPON_RF_ATTACK_BACKSWING_POINT","UNIT_WEAPON_RF_ATTACK_DAMAGE_POINT","UNIT_WEAPON_RF_ATTACK_BASE_COOLDOWN","UNIT_WEAPON_RF_ATTACK_DAMAGE_LOSS_FACTOR","UNIT_WEAPON_RF_ATTACK_DAMAGE_FACTOR_MEDIUM","UNIT_WEAPON_RF_ATTACK_DAMAGE_FACTOR_SMALL","UNIT_WEAPON_RF_ATTACK_DAMAGE_SPILL_DISTANCE","UNIT_WEAPON_RF_ATTACK_DAMAGE_SPILL_RADIUS","UNIT_WEAPON_RF_ATTACK_PROJECTILE_SPEED","UNIT_WEAPON_RF_ATTACK_PROJECTILE_ARC","UNIT_WEAPON_RF_ATTACK_AREA_OF_EFFECT_FULL_DAMAGE","UNIT_WEAPON_RF_ATTACK_AREA_OF_EFFECT_MEDIUM_DAMAGE","UNIT_WEAPON_RF_ATTACK_AREA_OF_EFFECT_SMALL_DAMAGE","UNIT_WEAPON_RF_ATTACK_RANGE","UNIT_WEAPON_BF_ATTACK_SHOW_UI","UNIT_WEAPON_BF_ATTACKS_ENABLED","UNIT_WEAPON_BF_ATTACK_PROJECTILE_HOMING_ENABLED","UNIT_WEAPON_SF_ATTACK_PROJECTILE_ART","MOVE_TYPE_UNKNOWN","MOVE_TYPE_FOOT","MOVE_TYPE_FLY","MOVE_TYPE_HORSE","MOVE_TYPE_HOVER","MOVE_TYPE_FLOAT","MOVE_TYPE_AMPHIBIOUS","MOVE_TYPE_UNBUILDABLE","TARGET_FLAG_NONE","TARGET_FLAG_GROUND","TARGET_FLAG_AIR","TARGET_FLAG_STRUCTURE","TARGET_FLAG_WARD","TARGET_FLAG_ITEM","TARGET_FLAG_TREE","TARGET_FLAG_WALL","TARGET_FLAG_DEBRIS","TARGET_FLAG_DECORATION","TARGET_FLAG_BRIDGE","DEFENSE_TYPE_LIGHT","DEFENSE_TYPE_MEDIUM","DEFENSE_TYPE_LARGE","DEFENSE_TYPE_FORT","DEFENSE_TYPE_NORMAL","DEFENSE_TYPE_HERO","DEFENSE_TYPE_DIVINE","DEFENSE_TYPE_NONE","HERO_ATTRIBUTE_STR","HERO_ATTRIBUTE_INT","HERO_ATTRIBUTE_AGI","ARMOR_TYPE_WHOKNOWS","ARMOR_TYPE_FLESH","ARMOR_TYPE_METAL","ARMOR_TYPE_WOOD","ARMOR_TYPE_ETHREAL","ARMOR_TYPE_STONE","REGENERATION_TYPE_NONE","REGENERATION_TYPE_ALWAYS","REGENERATION_TYPE_BLIGHT","REGENERATION_TYPE_DAY","REGENERATION_TYPE_NIGHT","UNIT_CATEGORY_GIANT","UNIT_CATEGORY_UNDEAD","UNIT_CATEGORY_SUMMONED","UNIT_CATEGORY_MECHANICAL","UNIT_CATEGORY_PEON","UNIT_CATEGORY_SAPPER","UNIT_CATEGORY_TOWNHALL","UNIT_CATEGORY_ANCIENT","UNIT_CATEGORY_NEUTRAL","UNIT_CATEGORY_WARD","UNIT_CATEGORY_STANDON","UNIT_CATEGORY_TAUREN","PATHING_FLAG_UNWALKABLE","PATHING_FLAG_UNFLYABLE","PATHING_FLAG_UNBUILDABLE","PATHING_FLAG_UNPEONHARVEST","PATHING_FLAG_BLIGHTED","PATHING_FLAG_UNFLOATABLE","PATHING_FLAG_UNAMPHIBIOUS","PATHING_FLAG_UNITEMPLACABLE"],am=["bj_PI","bj_E","bj_CELLWIDTH","bj_CLIFFHEIGHT","bj_UNIT_FACING","bj_RADTODEG","bj_DEGTORAD","bj_TEXT_DELAY_QUEST","bj_TEXT_DELAY_QUESTUPDATE","bj_TEXT_DELAY_QUESTDONE","bj_TEXT_DELAY_QUESTFAILED","bj_TEXT_DELAY_QUESTREQUIREMENT","bj_TEXT_DELAY_MISSIONFAILED","bj_TEXT_DELAY_ALWAYSHINT","bj_TEXT_DELAY_HINT","bj_TEXT_DELAY_SECRET","bj_TEXT_DELAY_UNITACQUIRED","bj_TEXT_DELAY_UNITAVAILABLE","bj_TEXT_DELAY_ITEMACQUIRED","bj_TEXT_DELAY_WARNING","bj_QUEUE_DELAY_QUEST","bj_QUEUE_DELAY_HINT","bj_QUEUE_DELAY_SECRET","bj_HANDICAP_EASY","bj_HANDICAP_NORMAL","bj_HANDICAPDAMAGE_EASY","bj_HANDICAPDAMAGE_NORMAL","bj_HANDICAPREVIVE_NOTHARD","bj_GAME_STARTED_THRESHOLD","bj_WAIT_FOR_COND_MIN_INTERVAL","bj_POLLED_WAIT_INTERVAL","bj_POLLED_WAIT_SKIP_THRESHOLD","bj_MAX_INVENTORY","bj_MAX_EXTENDED_INVENTORY","bj_MAX_EQUIPMENT_INVENTORY","bj_MAX_PLAYERS","bj_PLAYER_NEUTRAL_VICTIM","bj_PLAYER_NEUTRAL_EXTRA","bj_MAX_PLAYER_SLOTS","bj_MAX_SKELETONS","bj_MAX_STOCK_ITEM_SLOTS","bj_MAX_STOCK_UNIT_SLOTS","bj_MAX_ITEM_LEVEL","bj_MAX_CHECKPOINTS","bj_TOD_DAWN","bj_TOD_DUSK","bj_MELEE_STARTING_TOD","bj_MELEE_STARTING_GOLD_V0","bj_MELEE_STARTING_GOLD_V1","bj_MELEE_STARTING_LUMBER_V0","bj_MELEE_STARTING_LUMBER_V1","bj_MELEE_STARTING_HERO_TOKENS","bj_MELEE_HERO_LIMIT","bj_MELEE_HERO_TYPE_LIMIT","bj_MELEE_MINE_SEARCH_RADIUS","bj_MELEE_CLEAR_UNITS_RADIUS","bj_MELEE_CRIPPLE_TIMEOUT","bj_MELEE_CRIPPLE_MSG_DURATION","bj_MELEE_MAX_TWINKED_HEROES_V0","bj_MELEE_MAX_TWINKED_HEROES_V1","bj_CREEP_ITEM_DELAY","bj_STOCK_RESTOCK_INITIAL_DELAY","bj_STOCK_RESTOCK_INTERVAL","bj_STOCK_MAX_ITERATIONS","bj_MAX_DEST_IN_REGION_EVENTS","bj_CAMERA_MIN_FARZ","bj_CAMERA_DEFAULT_DISTANCE","bj_CAMERA_DEFAULT_FARZ","bj_CAMERA_DEFAULT_AOA","bj_CAMERA_DEFAULT_FOV","bj_CAMERA_DEFAULT_ROLL","bj_CAMERA_DEFAULT_ROTATION","bj_RESCUE_PING_TIME","bj_NOTHING_SOUND_DURATION","bj_TRANSMISSION_PING_TIME","bj_TRANSMISSION_IND_RED","bj_TRANSMISSION_IND_BLUE","bj_TRANSMISSION_IND_GREEN","bj_TRANSMISSION_IND_ALPHA","bj_TRANSMISSION_PORT_HANGTIME","bj_CINEMODE_INTERFACEFADE","bj_CINEMODE_GAMESPEED","bj_CINEMODE_VOLUME_UNITMOVEMENT","bj_CINEMODE_VOLUME_UNITSOUNDS","bj_CINEMODE_VOLUME_COMBAT","bj_CINEMODE_VOLUME_SPELLS","bj_CINEMODE_VOLUME_UI","bj_CINEMODE_VOLUME_MUSIC","bj_CINEMODE_VOLUME_AMBIENTSOUNDS","bj_CINEMODE_VOLUME_FIRE","bj_SPEECH_VOLUME_UNITMOVEMENT","bj_SPEECH_VOLUME_UNITSOUNDS","bj_SPEECH_VOLUME_COMBAT","bj_SPEECH_VOLUME_SPELLS","bj_SPEECH_VOLUME_UI","bj_SPEECH_VOLUME_MUSIC","bj_SPEECH_VOLUME_AMBIENTSOUNDS","bj_SPEECH_VOLUME_FIRE","bj_SMARTPAN_TRESHOLD_PAN","bj_SMARTPAN_TRESHOLD_SNAP","bj_MAX_QUEUED_TRIGGERS","bj_QUEUED_TRIGGER_TIMEOUT","bj_CAMPAIGN_INDEX_T","bj_CAMPAIGN_INDEX_H","bj_CAMPAIGN_INDEX_U","bj_CAMPAIGN_INDEX_O","bj_CAMPAIGN_INDEX_N","bj_CAMPAIGN_INDEX_XN","bj_CAMPAIGN_INDEX_XH","bj_CAMPAIGN_INDEX_XU","bj_CAMPAIGN_INDEX_XO","bj_CAMPAIGN_INDEX_RH","bj_CAMPAIGN_INDEX_RU","bj_CAMPAIGN_OFFSET_T","bj_CAMPAIGN_OFFSET_H","bj_CAMPAIGN_OFFSET_U","bj_CAMPAIGN_OFFSET_O","bj_CAMPAIGN_OFFSET_N","bj_CAMPAIGN_OFFSET_XN","bj_CAMPAIGN_OFFSET_XH","bj_CAMPAIGN_OFFSET_XU","bj_CAMPAIGN_OFFSET_XO","bj_CAMPAIGN_OFFSET_RH","bj_CAMPAIGN_OFFSET_RU","bj_MISSION_INDEX_T00","bj_MISSION_INDEX_T01","bj_MISSION_INDEX_T02","bj_MISSION_INDEX_T03","bj_MISSION_INDEX_T04","bj_MISSION_INDEX_H00","bj_MISSION_INDEX_H01","bj_MISSION_INDEX_H02","bj_MISSION_INDEX_H03","bj_MISSION_INDEX_H04","bj_MISSION_INDEX_H05","bj_MISSION_INDEX_H06","bj_MISSION_INDEX_H07","bj_MISSION_INDEX_H08","bj_MISSION_INDEX_H09","bj_MISSION_INDEX_H10","bj_MISSION_INDEX_H11","bj_MISSION_INDEX_U00","bj_MISSION_INDEX_U01","bj_MISSION_INDEX_U02","bj_MISSION_INDEX_U03","bj_MISSION_INDEX_U05","bj_MISSION_INDEX_U07","bj_MISSION_INDEX_U08","bj_MISSION_INDEX_U09","bj_MISSION_INDEX_U10","bj_MISSION_INDEX_U11","bj_MISSION_INDEX_O00","bj_MISSION_INDEX_O01","bj_MISSION_INDEX_O02","bj_MISSION_INDEX_O03","bj_MISSION_INDEX_O04","bj_MISSION_INDEX_O05","bj_MISSION_INDEX_O06","bj_MISSION_INDEX_O07","bj_MISSION_INDEX_O08","bj_MISSION_INDEX_O09","bj_MISSION_INDEX_O10","bj_MISSION_INDEX_N00","bj_MISSION_INDEX_N01","bj_MISSION_INDEX_N02","bj_MISSION_INDEX_N03","bj_MISSION_INDEX_N04","bj_MISSION_INDEX_N05","bj_MISSION_INDEX_N06","bj_MISSION_INDEX_N07","bj_MISSION_INDEX_N08","bj_MISSION_INDEX_N09","bj_MISSION_INDEX_XN00","bj_MISSION_INDEX_XN01","bj_MISSION_INDEX_XN02","bj_MISSION_INDEX_XN03","bj_MISSION_INDEX_XN04","bj_MISSION_INDEX_XN05","bj_MISSION_INDEX_XN06","bj_MISSION_INDEX_XN07","bj_MISSION_INDEX_XN08","bj_MISSION_INDEX_XN09","bj_MISSION_INDEX_XN10","bj_MISSION_INDEX_XH00","bj_MISSION_INDEX_XH01","bj_MISSION_INDEX_XH02","bj_MISSION_INDEX_XH03","bj_MISSION_INDEX_XH04","bj_MISSION_INDEX_XH05","bj_MISSION_INDEX_XH06","bj_MISSION_INDEX_XH07","bj_MISSION_INDEX_XH08","bj_MISSION_INDEX_XH09","bj_MISSION_INDEX_XU00","bj_MISSION_INDEX_XU01","bj_MISSION_INDEX_XU02","bj_MISSION_INDEX_XU03","bj_MISSION_INDEX_XU04","bj_MISSION_INDEX_XU05","bj_MISSION_INDEX_XU06","bj_MISSION_INDEX_XU07","bj_MISSION_INDEX_XU08","bj_MISSION_INDEX_XU09","bj_MISSION_INDEX_XU10","bj_MISSION_INDEX_XU11","bj_MISSION_INDEX_XU12","bj_MISSION_INDEX_XU13","bj_MISSION_INDEX_XO00","bj_MISSION_INDEX_XO01","bj_MISSION_INDEX_XO02","bj_MISSION_INDEX_XO03","bj_MISSION_INDEX_RH00","bj_MISSION_INDEX_RH01","bj_MISSION_INDEX_RH02","bj_MISSION_INDEX_RH03","bj_MISSION_INDEX_RH04","bj_MISSION_INDEX_RU00","bj_MISSION_INDEX_RU01","bj_MISSION_INDEX_RU02","bj_MISSION_INDEX_RU03","bj_CINEMATICINDEX_TOP","bj_CINEMATICINDEX_HOP","bj_CINEMATICINDEX_HED","bj_CINEMATICINDEX_OOP","bj_CINEMATICINDEX_OED","bj_CINEMATICINDEX_UOP","bj_CINEMATICINDEX_UED","bj_CINEMATICINDEX_NOP","bj_CINEMATICINDEX_NED","bj_CINEMATICINDEX_XOP","bj_CINEMATICINDEX_XED","bj_CINEMATICINDEX_HFO","bj_CINEMATICINDEX_UFE","bj_ALLIANCE_UNALLIED","bj_ALLIANCE_UNALLIED_VISION","bj_ALLIANCE_ALLIED","bj_ALLIANCE_ALLIED_VISION","bj_ALLIANCE_ALLIED_UNITS","bj_ALLIANCE_ALLIED_ADVUNITS","bj_ALLIANCE_NEUTRAL","bj_ALLIANCE_NEUTRAL_VISION","bj_KEYEVENTTYPE_DEPRESS","bj_KEYEVENTTYPE_RELEASE","bj_KEYEVENTKEY_LEFT","bj_KEYEVENTKEY_RIGHT","bj_KEYEVENTKEY_DOWN","bj_KEYEVENTKEY_UP","bj_KEYEVENTKEY_A","bj_MOUSEEVENTTYPE_DOWN","bj_MOUSEEVENTTYPE_UP","bj_MOUSEEVENTTYPE_MOVE","bj_TIMETYPE_ADD","bj_TIMETYPE_SET","bj_TIMETYPE_SUB","bj_CAMERABOUNDS_ADJUST_ADD","bj_CAMERABOUNDS_ADJUST_SUB","bj_QUESTTYPE_REQ_DISCOVERED","bj_QUESTTYPE_REQ_UNDISCOVERED","bj_QUESTTYPE_OPT_DISCOVERED","bj_QUESTTYPE_OPT_UNDISCOVERED","bj_QUESTMESSAGE_DISCOVERED","bj_QUESTMESSAGE_UPDATED","bj_QUESTMESSAGE_COMPLETED","bj_QUESTMESSAGE_FAILED","bj_QUESTMESSAGE_REQUIREMENT","bj_QUESTMESSAGE_MISSIONFAILED","bj_QUESTMESSAGE_ALWAYSHINT","bj_QUESTMESSAGE_HINT","bj_QUESTMESSAGE_SECRET","bj_QUESTMESSAGE_UNITACQUIRED","bj_QUESTMESSAGE_UNITAVAILABLE","bj_QUESTMESSAGE_ITEMACQUIRED","bj_QUESTMESSAGE_WARNING","bj_SORTTYPE_SORTBYVALUE","bj_SORTTYPE_SORTBYPLAYER","bj_SORTTYPE_SORTBYLABEL","bj_CINEFADETYPE_FADEIN","bj_CINEFADETYPE_FADEOUT","bj_CINEFADETYPE_FADEOUTIN","bj_REMOVEBUFFS_POSITIVE","bj_REMOVEBUFFS_NEGATIVE","bj_REMOVEBUFFS_ALL","bj_REMOVEBUFFS_NONTLIFE","bj_BUFF_POLARITY_POSITIVE","bj_BUFF_POLARITY_NEGATIVE","bj_BUFF_POLARITY_EITHER","bj_BUFF_RESIST_MAGIC","bj_BUFF_RESIST_PHYSICAL","bj_BUFF_RESIST_EITHER","bj_BUFF_RESIST_BOTH","bj_HEROSTAT_STR","bj_HEROSTAT_AGI","bj_HEROSTAT_INT","bj_MODIFYMETHOD_ADD","bj_MODIFYMETHOD_SUB","bj_MODIFYMETHOD_SET","bj_UNIT_STATE_METHOD_ABSOLUTE","bj_UNIT_STATE_METHOD_RELATIVE","bj_UNIT_STATE_METHOD_DEFAULTS","bj_UNIT_STATE_METHOD_MAXIMUM","bj_GATEOPERATION_CLOSE","bj_GATEOPERATION_OPEN","bj_GATEOPERATION_DESTROY","bj_GAMECACHE_BOOLEAN","bj_GAMECACHE_INTEGER","bj_GAMECACHE_REAL","bj_GAMECACHE_UNIT","bj_GAMECACHE_STRING","bj_HASHTABLE_BOOLEAN","bj_HASHTABLE_INTEGER","bj_HASHTABLE_REAL","bj_HASHTABLE_STRING","bj_HASHTABLE_HANDLE","bj_ITEM_STATUS_HIDDEN","bj_ITEM_STATUS_OWNED","bj_ITEM_STATUS_INVULNERABLE","bj_ITEM_STATUS_POWERUP","bj_ITEM_STATUS_SELLABLE","bj_ITEM_STATUS_PAWNABLE","bj_ITEMCODE_STATUS_POWERUP","bj_ITEMCODE_STATUS_SELLABLE","bj_ITEMCODE_STATUS_PAWNABLE","bj_MINIMAPPINGSTYLE_SIMPLE","bj_MINIMAPPINGSTYLE_FLASHY","bj_MINIMAPPINGSTYLE_ATTACK","bj_CAMPPINGSTYLE_PRIMARY","bj_CAMPPINGSTYLE_PRIMARY_GREEN","bj_CAMPPINGSTYLE_PRIMARY_RED","bj_CAMPPINGSTYLE_BONUS","bj_CAMPPINGSTYLE_TURNIN","bj_CAMPPINGSTYLE_BOSS","bj_CAMPPINGSTYLE_CONTROL_ALLY","bj_CAMPPINGSTYLE_CONTROL_NEUTRAL","bj_CAMPPINGSTYLE_CONTROL_ENEMY","bj_CORPSE_MAX_DEATH_TIME","bj_CORPSETYPE_FLESH","bj_CORPSETYPE_BONE","bj_ELEVATOR_BLOCKER_CODE","bj_ELEVATOR_CODE01","bj_ELEVATOR_CODE02","bj_ELEVATOR_WALL_TYPE_ALL","bj_ELEVATOR_WALL_TYPE_EAST","bj_ELEVATOR_WALL_TYPE_NORTH","bj_ELEVATOR_WALL_TYPE_SOUTH","bj_ELEVATOR_WALL_TYPE_WEST","bj_FORCE_ALL_PLAYERS","bj_FORCE_PLAYER","bj_MELEE_MAX_TWINKED_HEROES","bj_mapInitialPlayableArea","bj_mapInitialCameraBounds","bj_forLoopAIndex","bj_forLoopBIndex","bj_forLoopAIndexEnd","bj_forLoopBIndexEnd","bj_slotControlReady","bj_slotControlUsed","bj_slotControl","bj_gameStartedTimer","bj_gameStarted","bj_volumeGroupsTimer","bj_isSinglePlayer","bj_dncSoundsDay","bj_dncSoundsNight","bj_dayAmbientSound","bj_nightAmbientSound","bj_dncSoundsDawn","bj_dncSoundsDusk","bj_dawnSound","bj_duskSound","bj_useDawnDuskSounds","bj_dncIsDaytime","bj_rescueSound","bj_questDiscoveredSound","bj_questUpdatedSound","bj_questCompletedSound","bj_questFailedSound","bj_questHintSound","bj_questSecretSound","bj_questItemAcquiredSound","bj_questWarningSound","bj_victoryDialogSound","bj_defeatDialogSound","bj_stockItemPurchased","bj_stockUpdateTimer","bj_stockAllowedPermanent","bj_stockAllowedCharged","bj_stockAllowedArtifact","bj_stockPickedItemLevel","bj_stockPickedItemType","bj_meleeVisibilityTrained","bj_meleeVisibilityIsDay","bj_meleeGrantHeroItems","bj_meleeNearestMineToLoc","bj_meleeNearestMine","bj_meleeNearestMineDist","bj_meleeGameOver","bj_meleeDefeated","bj_meleeVictoried","bj_ghoul","bj_crippledTimer","bj_crippledTimerWindows","bj_playerIsCrippled","bj_playerIsExposed","bj_finishSoonAllExposed","bj_finishSoonTimerDialog","bj_meleeTwinkedHeroes","bj_rescueUnitBehavior","bj_rescueChangeColorUnit","bj_rescueChangeColorBldg","bj_cineSceneEndingTimer","bj_cineSceneLastSound","bj_cineSceneBeingSkipped","bj_cineModePriorSpeed","bj_cineModePriorFogSetting","bj_cineModePriorMaskSetting","bj_cineModeAlreadyIn","bj_cineModePriorDawnDusk","bj_cineModeSavedSeed","bj_cineFadeFinishTimer","bj_cineFadeContinueTimer","bj_cineFadeContinueRed","bj_cineFadeContinueGreen","bj_cineFadeContinueBlue","bj_cineFadeContinueTrans","bj_cineFadeContinueDuration","bj_cineFadeContinueTex","bj_queuedExecTotal","bj_queuedExecTriggers","bj_queuedExecUseConds","bj_queuedExecTimeoutTimer","bj_queuedExecTimeout","bj_destInRegionDiesCount","bj_destInRegionDiesTrig","bj_groupCountUnits","bj_forceCountPlayers","bj_groupEnumTypeId","bj_groupEnumOwningPlayer","bj_groupAddGroupDest","bj_groupRemoveGroupDest","bj_groupRandomConsidered","bj_groupRandomCurrentPick","bj_groupLastCreatedDest","bj_randomSubGroupGroup","bj_randomSubGroupWant","bj_randomSubGroupTotal","bj_randomSubGroupChance","bj_destRandomConsidered","bj_destRandomCurrentPick","bj_elevatorWallBlocker","bj_elevatorNeighbor","bj_itemRandomConsidered","bj_itemRandomCurrentPick","bj_forceRandomConsidered","bj_forceRandomCurrentPick","bj_makeUnitRescuableUnit","bj_makeUnitRescuableFlag","bj_pauseAllUnitsFlag","bj_enumDestructableCenter","bj_enumDestructableRadius","bj_setPlayerTargetColor","bj_isUnitGroupDeadResult","bj_isUnitGroupEmptyResult","bj_isUnitGroupInRectResult","bj_isUnitGroupInRectRect","bj_changeLevelShowScores","bj_changeLevelMapName","bj_suspendDecayFleshGroup","bj_suspendDecayBoneGroup","bj_delayedSuspendDecayTimer","bj_delayedSuspendDecayTrig","bj_livingPlayerUnitsTypeId","bj_lastDyingWidget","bj_HeroGlowAllUnitsFlag","bj_enableAurasAllUnits","bj_affectsUIAurasAllUnits","bj_randDistCount","bj_randDistID","bj_randDistChance","bj_lastCreatedUnit","bj_lastCreatedItem","bj_lastRemovedItem","bj_lastHauntedGoldMine","bj_lastCreatedDestructable","bj_lastCreatedGroup","bj_lastCreatedFogModifier","bj_lastCreatedEffect","bj_lastCreatedWeatherEffect","bj_lastCreatedTerrainDeformation","bj_lastCreatedQuest","bj_lastCreatedQuestItem","bj_lastCreatedDefeatCondition","bj_lastStartedTimer","bj_lastCreatedTimerDialog","bj_lastCreatedLeaderboard","bj_lastCreatedMultiboard","bj_lastPlayedSound","bj_lastPlayedMusic","bj_lastTransmissionDuration","bj_lastCreatedGameCache","bj_lastCreatedHashtable","bj_lastLoadedUnit","bj_lastCreatedButton","bj_lastReplacedUnit","bj_lastCreatedTextTag","bj_lastCreatedLightning","bj_lastCreatedImage","bj_lastCreatedUbersplat","bj_lastCreatedMinimapIcon","bj_lastCreatedCommandButtonEffect","bj_lastEquippedItem","bj_lastUnequippedItem","filterIssueHauntOrderAtLocBJ","filterEnumDestructablesInCircleBJ","filterGetUnitsInRectOfPlayer","filterGetUnitsOfTypeIdAll","filterGetUnitsOfPlayerAndTypeId","filterMeleeTrainedUnitIsHeroBJ","filterLivingPlayerUnitsOfTypeId","bj_wantDestroyGroup","bj_destroyOrRemoveEffectAsyncEffect","bj_destroyOrRemoveEffectAsyncTime","bj_lastInstObjFuncSuccessful"];let al=!1;const Xc=new Set(cu.map(e=>e.toLowerCase())),im=new Set(du.map(e=>e.toLowerCase())),om=new Set([...rm,...am].map(e=>e.toLowerCase())),lm=e=>ee(e).filter(t=>t.kind==="word"&&(Xc.has(t.text.toLowerCase())||im.has(t.text.toLowerCase()))).map(t=>({start:t.start,end:t.end,kind:Xc.has(t.text.toLowerCase())?"common":"blizzard"})),sm=new Set(["and","array","call","constant","debug","defaults","else","elseif","endif","endfunction","endglobals","endinterface","endloop","endlibrary","endmethod","endmodule","endscope","endstruct","extends","function","globals","if","implement","implements","initializer","interface","library","local","loop","method","module","native","not","nothing","operator","optional","or","private","public","readonly","return","returns","scope","set","static","struct","takes","textmacro","then","thistype","this","type","until","uses","while","runtextmacro","endtextmacro","exitwhen","requires","null","true","false"]),ss=(e=!1)=>({inBlockComment:e,clone(){return ss(e)},equals(t){return t.inBlockComment===e}}),um=()=>{const e=new Set([...nm,"boolean","integer","real","string","code","nothing","handle"].map(r=>r.toLowerCase())),t=new Set(cu.map(r=>r.toLowerCase())),n=new Set(du.map(r=>r.toLowerCase()));return{getInitialState:()=>ss(),tokenize(r,a){var u,d;let i=a.inBlockComment??!1;const o=[],l=(_,E)=>o.push({startIndex:_,scopes:E});let s=0;for(;s<r.length;){if(i){const f=r.indexOf("*/",s);if(f<0){l(s,"comment"),s=r.length;break}l(s,"comment"),s=f+2,i=!1;continue}if(r.startsWith("//",s)){l(s,r.startsWith("//!",s)?"annotation":"comment");break}if(r.startsWith("/*",s)){i=!0;continue}const _=r[s];if(_==='"'||_==="'"){const f=s++;for(;s<r.length&&r[s]!==_;)s+=r[s]==="\\"?2:1;s<r.length&&s++,l(f,"string");continue}const E=(u=r.slice(s).match(/^[A-Za-z_$][\w$]*/))==null?void 0:u[0];if(E){const f=E.toLowerCase(),A=e.has(f)?"keyword":t.has(f)?"support.function":n.has(f)?"entity.name.function":sm.has(f)||om.has(f)?"keyword":"identifier";l(s,A),s+=E.length;continue}if(/\d/.test(_)){const f=((d=r.slice(s).match(/^\d+(?:\.\d+)?/))==null?void 0:d[0])??_;l(s,"number"),s+=f.length;continue}s++}return(!o.length||o[0].startIndex>0)&&o.unshift({startIndex:0,scopes:"source"}),{tokens:o,endState:ss(i)}}}},cm=e=>{if(e.editor.defineTheme("vjass-dark",{base:"vs-dark",inherit:!0,rules:[{token:"keyword",foreground:"569CD6"},{token:"keyword.jass",foreground:"569CD6"},{token:"type",foreground:"569CD6",fontStyle:"bold"},{token:"type.jass",foreground:"569CD6",fontStyle:"bold"},{token:"blizzardFunction",foreground:"D16969"},{token:"blizzardFunction.jass",foreground:"D16969"},{token:"commonNative",foreground:"C586C0"},{token:"commonNative.jass",foreground:"C586C0"},{token:"entity.name.function",foreground:"D16969"},{token:"support.function",foreground:"C586C0"},{token:"warcraftGlobal",foreground:"569CD6"}],colors:{}}),e.editor.setTheme("vjass-dark"),al){al=!0;return}e.languages.getLanguages().some(({id:t})=>t==="jass")||e.languages.register({id:"jass",extensions:[".j",".jass",".vjass"]}),e.languages.setTokensProvider("jass",um()),e.languages.setLanguageConfiguration("jass",{comments:{lineComment:"//",blockComment:["/*","*/"]},brackets:[["{","}"],["(",")"],["[","]"]],autoClosingPairs:[{open:"(",close:")"},{open:"[",close:"]"},{open:'"',close:'"'}],surroundingPairs:[{open:"(",close:")"},{open:"[",close:"]"},{open:"{",close:"}"},{open:'"',close:'"'}],indentationRules:{increaseIndentPattern:/^\s*(?:.*\{\s*|(?:library|scope|struct|module|interface|globals|function|method|loop)\b.*|if\b.*\bthen\s*)$/i,decreaseIndentPattern:/^\s*(?:\}|end(?:function|method|struct|module|interface|library|scope|globals|loop)|endif|else|elseif\b).*$/i},onEnterRules:[{beforeText:/^.*\{\s*$/,action:{indentAction:e.languages.IndentAction.Indent}},{beforeText:/^\s*(?:endfunction|endmethod|endstruct|endmodule|endinterface|endlibrary|endscope|endglobals|endloop|endif|else|elseif\b).*$/i,action:{indentAction:e.languages.IndentAction.Outdent}}]}),al=!0};let il=!1;const dm=new Set(["_G","_VERSION","assert","collectgarbage","dofile","error","getmetatable","ipairs","load","loadfile","next","pairs","pcall","print","rawequal","rawget","rawlen","rawset","require","select","setmetatable","tonumber","tostring","type","warn","xpcall","FourCC","coroutine","debug","io","math","os","package","string","table","utf8"].map(e=>e.toLowerCase())),Qc=new Set(cu.map(e=>e.toLowerCase())),qc=new Set(du.map(e=>e.toLowerCase())),_m=e=>ee(e,"lua").filter(t=>t.kind==="word"&&(dm.has(t.text.toLowerCase())||Qc.has(t.text.toLowerCase())||qc.has(t.text.toLowerCase()))).map(t=>({start:t.start,end:t.end,kind:Qc.has(t.text.toLowerCase())?"common":qc.has(t.text.toLowerCase())?"blizzard":"lua"})),Em=e=>{if(il||e.languages.getLanguages().some(({id:t})=>t==="lua")){il=!0;return}e.languages.register({id:"lua",extensions:[".lua"]}),e.languages.setMonarchTokensProvider("lua",{keywords:["and","break","do","else","elseif","end","false","for","function","goto","if","in","local","nil","not","or","repeat","return","then","true","until","while"],tokenizer:{root:[[/--\[\[/,{token:"comment",next:"@comment"}],[/--.*$/,"comment"],[/[a-zA-Z_][\w]*/,{cases:{"@keywords":"keyword","@default":"identifier"}}],[/\d+(?:\.\d+)?/,"number"],[/[{}()[\]]/,"@brackets"],[/[=<>~]=|\.\.|[+\-*%#^<>=/]/,"operator"],[/[;,.:]/,"delimiter"],[/'([^'\\]|\\.)*'/,"string"],[/"([^"\\]|\\.)*"/,"string"]],comment:[[/\]\]/,{token:"comment",next:"@pop"}],[/./,"comment"]]}}),e.languages.setLanguageConfiguration("lua",{comments:{lineComment:"--",blockComment:["--[[","]]"]},brackets:[["{","}"],["[","]"],["(",")"]],autoClosingPairs:[{open:"(",close:")"},{open:"[",close:"]"},{open:"{",close:"}"},{open:'"',close:'"'},{open:"'",close:"'"}]}),il=!0},Tm=new Set(["library","scope","struct","module","interface","globals","endglobals","native","type","takes","endfunction","endmethod","set","call","endloop","endif"]),Qi=e=>{const t=ee(e);if(t.some(({kind:n,text:r})=>n==="comment"&&/^(?:\/\/!|--!)\s*(?:zinc|novjass|textmacro|runtextmacro)\b/u.test(r)))return"jass";try{if(OE.parse(e,{luaVersion:"5.3"}).body.length)return"lua"}catch{}return t.some(({kind:n,text:r})=>n==="word"&&Tm.has(r))?"jass":"unknown"},Oa=(e,t,n,r={})=>{var g,T;const a=e.tabs.find(I=>I.id===e.activeTabId),i=n?new Set:void 0,o=i&&(a!=null&&a.sourceTabId||a!=null&&a.source.trim())?void 0:a,l=[...e.tabs];let s=(o==null?void 0:o.id)??e.activeTabId;if(t!==void 0){const I={...o??e.createTab(t),source:t,name:!i&&(o!=null&&o.customName)?o.name:ns(t)??(o==null?void 0:o.name)??"Untitled",customName:!i&&(o==null?void 0:o.customName),language:"jass",conversionErrors:void 0};s=I.id,i==null||i.add(I.id);const L=l.findIndex(N=>N.id===I.id);L<0?l.push(I):l[L]=I;const y=[];for(const N of n??[]){const D=l.find(b=>!b.sourceTabId&&b.source===N),O=D??e.createTab(N);D||y.push(O),l.some(b=>b.sourceTabId===O.id&&b.name===O.name)||i==null||i.add(O.id)}l.splice(l.indexOf(I)+1,0,...y),e.setTabs(l,s)}const d=l.filter(I=>!I.sourceTabId&&I.source.trim()).map(I=>({tab:I,kind:Qi(I.source)})),_=d.find(({tab:I})=>I.id===s);if(t===void 0&&(a!=null&&a.sourceTabId||(_==null?void 0:_.kind)==="lua")){e.setStatus({kind:"info",message:"This tab already contains Lua."});return}const E=d.filter(({tab:I})=>!i||i.has(I.id)),f=E.filter(({kind:I})=>I!=="lua").map(({tab:I})=>I),A=d.filter(({tab:I,kind:L})=>L==="jass"&&i&&!i.has(I.id)).map(({tab:I})=>I.source);if(!f.length){e.setStatus({kind:"error",message:"Paste or enter vJASS code first."});return}const{missingRequired:h,skippedOptional:v}=KI(f.map(I=>I.source),A);if(h.length){e.setMissingDependencies(h),e.setStatus({kind:"error",message:`Missing required libraries: ${h.join(", ")}.`});return}try{const I=E.filter(({kind:P})=>P==="jass").map(({tab:P})=>P),L=yg(I.map(P=>P.source),e,A),y=new Map(I.map((P,B)=>[P.id,L[B]]));for(const{tab:P,kind:B}of E)B==="unknown"&&y.set(P.id,{code:P.source,processor:"unsupported",fatalDiagnostics:["No recognizable vJASS or Zinc syntax."]});const N=f.filter(P=>{var B,G;return(G=(B=y.get(P.id))==null?void 0:B.fatalDiagnostics)==null?void 0:G.length});if(N.length){e.setTabs(l.map(B=>{var G;return{...B,conversionErrors:(G=y.get(B.id))==null?void 0:G.fatalDiagnostics}}),s);const P=(g=y.get(s))==null?void 0:g.fatalDiagnostics;e.setStatus({kind:"error",message:P!=null&&P.length?P.join(`
`):"Conversion stopped. See diagnostics in "+N.map(B=>B.name).join(", ")+".",lines:rs(P??[])});return}const D=f.map(P=>P.name),O=D.length>1?`${D.slice(0,-1).join(", ")} and ${D.at(-1)}`:D[0],b=D.length===1&&/^Untitled \d+$/.test(O)?"Converted to Lua.":`Converted ${O} to Lua.`,F=new Map(I.map(P=>{const B=e.findAutoOutputId(P.id),G=r.pasteSession?void 0:l.find(p=>p.id===B)??l.find(p=>p.sourceTabId===P.id&&p.name===P.name),H=y.get(P.id);if(!H)throw new Error(`No conversion result was produced for ${P.name}.`);const U=r.automatic?e.getAutoOutputId(P.id,G==null?void 0:G.id):(G==null?void 0:G.id)??`${P.id}-lua-${encodeURIComponent(P.name)}`;return[P.id,{id:U,name:P.name,source:H.code,sourceTabId:P.id,sourceSnapshot:P.source,autoManaged:r.automatic||(G==null?void 0:G.autoManaged),language:"lua"}]})),X=new Map([...F.values()].map(P=>[P.id,P])),k=new Set(l.map(P=>P.id)),W=l.flatMap(P=>{const B=X.get(P.id);if(B)return[B];const G=F.get(P.id);if(!G)return[P];const H={...P,conversionErrors:void 0};return k.has(G.id)?[H]:[H,G]});if(e.setTabs(W,((T=F.get(s))==null?void 0:T.id)??s),e.setNeedsConversion(!1),e.setStatus(v.length?{kind:"info",message:`${b} Optional libraries not included: ${v.join(", ")}.`}:{kind:"success",message:b}),r.copy){const P=F.get(s);P&&typeof navigator<"u"&&navigator.clipboard&&navigator.clipboard.writeText(P.source).catch(()=>{e.setStatus({kind:"error",message:"Clipboard access was denied."})})}}catch(I){const L=I instanceof Error?I.message:"Conversion failed.";e.setStatus({kind:"error",message:L,lines:rs([L])})}},fm=(e,t)=>{let n=e.trim().replace(/^(?:\/\/|--)/u,"--").replace(/^--\s*/u,"");if(!n)return"";const r=n.match(/^(?:public\s+|private\s+)?(struct|module)\s+(\w+)/iu),a=n.match(/^(?:local\s+)?(\w+)\s*=\s*Struct\(/u);if(r)return`${r[1].toLowerCase()} ${r[2].toLowerCase()}`;if(a)return`struct ${a[1].toLowerCase()}`;const i=n.match(/^interface\s+([\w]+)/iu),o=n.match(/^(?:local\s+)?([\w]+)\s*=\s*vJass\.interface\(/u);if(i)return`interface ${i[1].toLowerCase()}`;if(o)return`interface ${o[1].toLowerCase()}`;const l=n.match(/^(?:private\s+|public\s+|static\s+)*method\s+(\w+)/iu),s=n.match(/^(?:private\s+|public\s+|static\s+)*function\s+(\w+)/iu),u=n.match(/^function\s+([\w.]+):([\w]+)/iu);if(l)return`method ${(t==null?void 0:t.toLowerCase())??""}.${l[1].toLowerCase()}`;if(u)return`method ${u[1].toLowerCase()}.${u[2].toLowerCase()}`;const d=n.match(/^function\s+([\w.]+)/iu),_=s??d;if(_)return`function ${_[1].toLowerCase()}`;const E=n.match(/^(?:local\s+)?(?:(?:private|public|static|constant|readonly)\s+)*(?:[\w]+\s+)+(?:array\s+)?([\w]+)(?:\s*=.*)?$/iu),f=n.match(/^local\s+([\w]+)(?:\s*=.*)?(?:\s+---@type\b.*)?$/iu);return E?`local ${E[1].toLowerCase()}`:f?`local ${f[1].toLowerCase()}`:/^(?:endfunction|endmethod|endstruct|endif|endloop|end)$/u.test(n)?"end":(n=n.replace(/^(?:call|set)\s+/u,"").replace(/\s+/gu," "),n)},Zc=(e,t,n,r,a)=>{const i=n-t,o=a-r;for(let l=t;l<=n;l++){const s=i?(l-t)/i:0;e[l]=Math.round(r+s*o)}},Im=(e,t)=>{const n=e.split(/\r?\n/u),r=t.split(/\r?\n/u),a=(f,A)=>{let h;return f.map(v=>{const g=v.trim(),T=g.match(/^(?:public\s+|private\s+)?struct\s+(\w+)/iu),I=g.match(/^(?:local\s+)?(\w+)\s*=\s*Struct\(/u),L=fm(v,h);return T&&(h=T[1]),I&&(h=I[1]),A&&/^end\s*--\s*struct\b/iu.test(g)&&(h=void 0),!A&&/^endstruct\b/iu.test(g)&&(h=void 0),L})},i=a(n,!1),o=a(r,!0),l=new Array(n.length+1).fill(1),s=new Array(r.length+1).fill(1),u=n.length*r.length,d=[];if(u<=1e6){const f=r.length+1,A=new Uint32Array((n.length+1)*f);for(let g=n.length-1;g>=0;g--)for(let T=r.length-1;T>=0;T--){const I=g*f+T;A[I]=i[g]&&i[g]===o[T]?A[(g+1)*f+T+1]+1:Math.max(A[(g+1)*f+T],A[I+1])}let h=0,v=0;for(;h<n.length&&v<r.length;){const g=h*f+v;i[h]&&i[h]===o[v]?d.push([h++,v++]):A[(h+1)*f+v]>=A[g+1]?h++:v++}}const _=[[0,0],...d,[n.length-1,r.length-1]];for(let f=0;f<_.length-1;f++){const[A,h]=_[f],[v,g]=_[f+1];Zc(l,A,v,h,g)}for(const[f,A]of d)l[f]=A,s[A]=f;const E=[[0,0],...d.map(([f,A])=>[A,f]),[r.length-1,n.length-1]];for(let f=0;f<E.length-1;f++){const[A,h]=E[f],[v,g]=E[f+1];Zc(s,A,v,h,g)}return{sourceToOutput:l.slice(0,n.length).map(f=>f+1),outputToSource:s.slice(0,r.length).map(f=>f+1)}},gm={selectOnLineNumbers:!0,roundedSelection:!1,readOnly:!1,cursorStyle:"line",automaticLayout:!0,autoIndent:"advanced",tabSize:4,insertSpaces:!0,detectIndentation:!1,tabFocusMode:!1};function ed({language:e,tab:t,scrollLink:n}){const r=Y.useContext(Cn),a=Y.useRef(r);a.current=r;const i=Y.useRef(null),o=Y.useRef(),l=e==="lua"?"lua":"jass",s=e==="lua"?(t==null?void 0:t.source)??"":r.codeInput;return Y.useEffect(()=>{e==="jass"&&i.current&&r.focusLine&&(i.current.revealLineInCenter(r.focusLine),i.current.setPosition({lineNumber:r.focusLine,column:1}),i.current.focus())},[r.focusLine,e]),Y.useEffect(()=>()=>window.clearTimeout(o.current),[]),S.jsxs("section",{className:"editor-pane editor-pane-"+e,"aria-label":e==="lua"?"Lua editor":"vJASS editor",children:[S.jsx("div",{className:"editor-pane-heading",children:S.jsxs("div",{className:"source-mode-label source-mode-"+e,children:[S.jsx("span",{className:"source-mode-dot","aria-hidden":"true"}),S.jsx("span",{children:e==="lua"?"Lua Output":"vJass Source"})]})}),S.jsx($g,{language:e}),S.jsx("div",{className:"editor-shell","data-testid":e==="lua"?"lua-editor":"jass-editor","data-language":l,children:S.jsx("div",{className:"editor-mount",children:S.jsx(tm,{width:"100%",height:"100%",language:l,path:`file:///workspace/${e}/${(t==null?void 0:t.id)??(e==="lua"?"empty":r.activeTabId)}`,theme:e==="lua"?"vs-dark":"vjass-dark",value:s,options:{...gm,readOnly:e==="lua",ariaLabel:e==="lua"?"Lua source editor":"vJASS source editor"},beforeMount:u=>{cm(u),Em(u)},onMount:(u,d)=>{i.current=u;let _=[];const E=()=>{const A=u.getModel();if(!A)return;const h=A.getValue(),v=e==="jass"?lm(h):_m(h);_=u.deltaDecorations(_,v.map(({start:g,end:T,kind:I})=>{const L=A.getPositionAt(g),y=A.getPositionAt(T);return{range:new d.Range(L.lineNumber,L.column,y.lineNumber,y.column),options:{inlineClassName:I==="common"?"api-common-native":I==="blizzard"?"api-blizzard-function":"lua-builtin-global"}}}))};E(),e==="jass"?n.current.jass=u:n.current.lua=u,u.onDidScrollChange(A=>{var g,T,I;const h=n.current;if(h.syncing)return;const v=e==="jass"?h.lua:h.jass;if(v){h.syncing=!0;try{const L=((g=u.getVisibleRanges()[0])==null?void 0:g.startLineNumber)??1,y=e==="jass"?(T=h.alignment)==null?void 0:T.sourceToOutput:(I=h.alignment)==null?void 0:I.outputToSource,N=(y==null?void 0:y[L-1])??L,D=A.scrollTop-u.getTopForLineNumber(L),O=Math.max(0,v.getScrollHeight()-v.getLayoutInfo().height),b=Math.min(O,Math.max(0,v.getTopForLineNumber(N)+D));Math.abs(v.getScrollTop()-b)>1&&v.setScrollTop(b);const F=Math.max(0,u.getScrollWidth()-u.getLayoutInfo().width),X=Math.max(0,v.getScrollWidth()-v.getLayoutInfo().width),k=()=>{h.syncing=!0;try{v.layout();const W=Math.max(0,v.getScrollWidth()-v.getLayoutInfo().width),P=Math.min(A.scrollLeft,W);Math.abs(v.getScrollLeft()-P)>1&&v.setScrollLeft(P)}finally{h.syncing=!1}};F>0&&X===0?window.requestAnimationFrame(k):k()}finally{h.syncing=!1}}});const f=A=>{const h=u.getModel();if(!h)return;if(e==="lua"||Qr(A)||Qi(A)==="lua"){d.editor.setModelMarkers(h,"vjass2lua",[]);return}const v=a.current,g=Rg(A,{spacing:v.spacing,useAlias:v.config.useAlias},v.tabs.filter(T=>T.id!==v.activeTabId&&!T.sourceTabId).map(T=>T.source));d.editor.setModelMarkers(h,"vjass2lua",(g.fatalDiagnostics??g.diagnostics??[]).map(T=>{var L;const I=Number(((L=T.match(/line\s+(\d+)/i))==null?void 0:L[1])??1);return{startLineNumber:I,startColumn:1,endLineNumber:I,endColumn:1,message:T,severity:d.MarkerSeverity.Error}}))};f(u.getValue()),u.onDidChangeModelContent(A=>{var g;if(E(),A.isFlush)return;if(e==="jass"&&A.changes.some(({text:T})=>T==="}")){const T=u.getPosition(),I=u.getModel();T&&I&&/^\s*\}\s*$/u.test(I.getLineContent(T.lineNumber))&&I.getLineFirstNonWhitespaceColumn(T.lineNumber)>1&&u.trigger("electric-outdent","editor.action.outdentLines",null)}const h=u.getValue();f(h);const v=a.current;if(e==="jass"&&h!==v.codeInput){v.setCodeInput(h);const T=v.tabs.find(L=>L.id===v.activeTabId),I=v.tabs.find(L=>L.sourceTabId===(T==null?void 0:T.id)&&L.name===(T==null?void 0:T.name));v.setNeedsConversion(!!h.trim()&&!Qr(h)&&((g=I==null?void 0:I.sourceSnapshot)==null?void 0:g.replace(/\r\n?/gu,`
`))!==h.replace(/\r\n?/gu,`
`)&&v.sourceLanguage==="jass"),window.clearTimeout(o.current),v.conversionMode==="automatic"&&h.trim()&&!Qr(h)&&(o.current=window.setTimeout(()=>{const L=a.current;L.conversionMode==="automatic"&&Oa(L,void 0,void 0,{automatic:!0})},600))}}),e==="jass"&&u.onDidPaste(()=>{const A=a.current,h=u.getValue();if(Qr(h)||Qi(h)==="lua"){A.setSourceLanguage("lua"),A.setNeedsConversion(!1),A.setStatus({kind:"info",message:"Pasted Lua."});return}A.setSourceLanguage("jass"),f(h),h.trim()&&(A.beginAutoOutputSession(A.activeTabId),A.conversionMode==="paste-copy"&&(window.clearTimeout(o.current),Oa(A,h,void 0,{automatic:!0,pasteSession:!0,copy:A.conversionMode==="paste-copy"})))})}})})})]})}function Am(){const e=Y.useContext(Cn),t=Y.useRef({syncing:!1}),n=e.tabs.find(l=>l.id===e.activeTabId&&l.language==="jass"),r=e.tabs.filter(l=>l.language==="lua"),a=r.find(l=>l.id===e.activeLuaTabId)??r[0],i=n==null?void 0:n.source,o=a==null?void 0:a.source;return Y.useEffect(()=>{t.current.alignment=i!==void 0&&o!==void 0?Im(i,o):void 0},[i,o]),Y.useEffect(()=>{a&&a.id!==e.activeLuaTabId&&e.activateLuaTab(a.id)},[a,e]),S.jsxs("div",{className:"editor-workspace",children:[S.jsxs("div",{className:"source-pane-column",children:[S.jsx(ed,{language:"jass",tab:n,scrollLink:t}),S.jsx(kE,{placement:"source"})]}),S.jsx(ed,{language:"lua",tab:a,scrollLink:t})]})}const mm=()=>{const{spacing:e,setSpacing:t,config:n,setConfig:r}=Y.useContext(Cn),[a,i]=Y.useState(!1),[o,l]=Y.useState(),[s,u]=Y.useState(),d=Y.useRef(null),_=Y.useRef(null);return Y.useEffect(()=>{var A;if(!a)return;const E=_.current,f=h=>{h.key==="Escape"&&i(!1)};return document.addEventListener("keydown",f,!0),(A=d.current)==null||A.focus(),()=>{document.removeEventListener("keydown",f,!0),E==null||E.focus()}},[a]),S.jsxs(S.Fragment,{children:[S.jsx("button",{ref:_,type:"button",className:"config-trigger","aria-label":"Open editor options","aria-expanded":a,"aria-haspopup":"dialog",title:"Editor options",onClick:()=>i(!0),children:S.jsx("span",{className:"config-icon","aria-hidden":"true",children:"⚙"})}),a&&fo.createPortal(S.jsx("div",{className:"config-modal-backdrop",role:"presentation",onMouseDown:E=>{E.target===E.currentTarget&&i(!1)},children:S.jsxs("section",{className:"config-modal",role:"dialog","aria-modal":"true","aria-labelledby":"editor-options-title",onMouseDown:E=>E.stopPropagation(),children:[S.jsxs("header",{className:"config-modal-header",children:[S.jsxs("div",{children:[S.jsx("div",{className:"config-modal-kicker",children:"Configurables"}),S.jsx("h2",{id:"editor-options-title",children:"Editor options"})]}),S.jsx("button",{ref:d,type:"button",className:"config-modal-close","aria-label":"Close editor options",onClick:()=>i(!1),children:"×"})]}),S.jsxs("div",{className:"config-panel",children:[S.jsxs("label",{className:"config-label config-spacing-row",children:[S.jsx("span",{className:"spacing-text",children:"Spacing:"}),S.jsx("select",{value:e,onChange:E=>t(Number(E.target.value)),name:"spacing",className:"custom-select",children:[2,3,4,6,8].map(E=>S.jsx("option",{value:E,children:E},E))})]}),IE.map(E=>{const f=ru[E],A=n.deleteComments&&E==="commentDebug"?"Delete debug lines":n.deleteComments&&E==="deleteNatives"?"Delete native declarations":f.label;return S.jsxs("div",{className:"form-check"+(E==="useAlias"?" form-check-suboption":""),children:[S.jsxs("label",{className:"form-check-main",children:[S.jsx("input",{type:"checkbox",className:"form-check-input",checked:n[E],disabled:E==="useAlias"&&!n.includeEmmy,onChange:()=>r(h=>{const v=!h[E];return{...h,[E]:v,...E==="includeEmmy"&&!v?{useAlias:!1}:{}}})}),S.jsx("span",{className:"form-check-label option-label",children:A})]}),f.description&&S.jsxs("span",{className:"option-help-wrap",onMouseEnter:()=>l(E),onMouseLeave:()=>{s!==E&&l(void 0)},children:[S.jsx("button",{type:"button",className:"option-help","aria-label":`More information about ${f.label}`,"aria-expanded":o===E,"aria-describedby":o===E?`help-${E}`:void 0,onFocus:()=>l(E),onBlur:()=>{s!==E&&l(void 0)},onClick:()=>u(h=>{const v=h===E?void 0:E;return l(v),v}),children:"i"}),o===E&&S.jsx("span",{className:"option-tooltip",role:"tooltip",id:`help-${E}`,children:f.description})]})]},E)})]})]})}),document.body)]})},ol=[{value:"automatic",label:"Convert automatically"},{value:"manual",label:"Convert manually"},{value:"paste-copy",label:"Convert & copy on paste"}],pm=()=>S.jsxs("svg",{"aria-hidden":"true",viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",children:[S.jsx("path",{d:"M6 3h7v7M13 3 6 10",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"}),S.jsx("path",{d:"M11 9v4H3V5h4",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})]}),hm=()=>{const e=Y.useContext(Cn),[t,n]=Y.useState(!1),[r,a]=Y.useState(!1),i=Y.useRef(null),o=Y.useRef(null),l=Y.useRef(null),{missingDependencies:s,setMissingDependencies:u}=e,{codeInput:d,setCodeInput:_,setSourceLanguage:E,setNeedsConversion:f}=e,A=e.tabs.find(b=>b.id===e.activeTabId),h=Y.useMemo(()=>A!=null&&A.sourceTabId?"lua":Qi(d),[A==null?void 0:A.sourceTabId,d]),v=e.tabs.filter(b=>b.language==="lua"&&b.source.trim()),g=e.tabs.find(b=>b.id===e.activeLuaTabId&&b.language==="lua"),T=!!(g!=null&&g.source.trim()&&v.some(b=>b.id===g.id)),L=e.tabs.filter(b=>b.language==="jass"&&b.source.trim()).some(b=>{var F,X;return((X=(F=e.tabs.find(k=>k.sourceTabId===b.id&&k.name===b.name))==null?void 0:F.sourceSnapshot)==null?void 0:X.replace(/\r\n?/gu,`
`))!==b.source.replace(/\r\n?/gu,`
`)}),y=h!=="lua"&&L,N=ol.find(b=>b.value===e.conversionMode)??ol[0],D=b=>{a(!1),e.setConversionMode(b),b==="manual"&&L&&Oa(e),window.requestAnimationFrame(()=>{var F;return(F=l.current)==null?void 0:F.focus()})};Y.useEffect(()=>{if(!r)return;const b=X=>{var k;(k=o.current)!=null&&k.contains(X.target)||a(!1)},F=X=>{var k;X.key==="Escape"&&(a(!1),(k=l.current)==null||k.focus())};return document.addEventListener("pointerdown",b,!0),document.addEventListener("keydown",F,!0),()=>{document.removeEventListener("pointerdown",b,!0),document.removeEventListener("keydown",F,!0)}},[r]);const O=[{text:"Add {zinc} wrapper",icon:"+",compactIcon:"{}",title:"Wrap the current source in a Zinc block",clickHandler:()=>{_(`//! zinc
${d}
//! endzinc`),E("jass"),f(!0)}}];return S.jsxs(S.Fragment,{children:[S.jsx("div",{className:"button-container",children:S.jsxs("div",{className:"button-row",role:"toolbar","aria-label":"Source actions",children:[S.jsxs("div",{className:"button-group button-group-primary",children:[S.jsxs("div",{className:"conversion-mode-control",ref:o,children:[S.jsx("button",{type:"button",className:"btn btn-primary conversion-mode-action"+(y&&h==="jass"?" btn-recommended":""),"data-mode":e.conversionMode,"aria-label":e.conversionMode==="manual"?"Convert now":"Conversion mode: "+N.label,title:"Convert the current source files to Lua",disabled:!y,onClick:()=>Oa(e,void 0,void 0,{copy:e.conversionMode==="paste-copy"}),children:N.label}),S.jsx("button",{ref:l,type:"button",className:"btn btn-primary conversion-mode-toggle","aria-label":"Open conversion mode menu","aria-haspopup":"menu","aria-expanded":r,title:"Choose conversion mode",onClick:()=>a(b=>!b),children:S.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",children:S.jsx("path",{d:"m4 6 4 4 4-4",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"})})}),r&&S.jsx("div",{className:"conversion-mode-menu",role:"menu","aria-label":"Conversion modes",onKeyDown:b=>{var F;b.key==="Escape"&&(b.preventDefault(),a(!1),(F=l.current)==null||F.focus())},children:ol.map(b=>S.jsxs("button",{type:"button",role:"menuitemradio","aria-checked":e.conversionMode===b.value,onClick:()=>D(b.value),children:[S.jsx("span",{children:b.label}),e.conversionMode===b.value&&S.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",children:S.jsx("path",{d:"m3 8 3.2 3.2L13 4.5",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})})]},b.value))})]}),S.jsxs("button",{type:"button","aria-label":"Share",title:"Copy or download generated Lua",ref:i,"aria-haspopup":"dialog",disabled:!T,className:"btn btn-primary share-action"+(T?" btn-recommended":""),onClick:()=>n(!0),children:[S.jsx("span",{className:"action-icon",children:S.jsx(pm,{})}),S.jsx("span",{className:"action-label",children:"Share"}),S.jsx("span",{className:"action-label-compact","aria-hidden":"true",children:"Share"})]})]}),S.jsxs("div",{className:"button-group button-group-utility",children:[O.map(b=>S.jsxs("button",{type:"button","aria-label":b.text,title:b.title,disabled:h==="lua",className:"btn btn-primary btn-zinc",onClick:b.clickHandler,children:[S.jsx("span",{className:"action-icon","aria-hidden":"true","data-compact-icon":b.compactIcon,children:b.icon}),S.jsx("span",{className:"action-label",children:b.text})]},b.text)),S.jsx(mm,{})]})]})}),t&&T&&S.jsx(YE,{tabs:v,onClose:()=>{var b;n(!1),(b=i.current)==null||b.focus()}}),s.length>0&&S.jsx("div",{className:"dependency-modal-backdrop",role:"presentation",children:S.jsxs("section",{className:"dependency-modal",role:"dialog","aria-modal":"true","aria-labelledby":"dependency-title",children:[S.jsx("button",{type:"button",className:"dependency-modal-close","aria-label":"Close",onClick:()=>u([]),children:"×"}),S.jsx("h2",{id:"dependency-title",children:"Required library missing"}),S.jsx("p",{children:"Conversion was stopped because these required libraries are not open in a source tab:"}),S.jsx("ul",{children:s.map(b=>S.jsx("li",{children:b},b))}),S.jsx("p",{children:"Add each dependency in a new tab, then convert again."}),S.jsx("button",{type:"button",onClick:()=>u([]),children:"OK"})]})})]})},Sm=[{number:"01",title:"Edit vJASS or Zinc",description:"Syntax highlighting helps you read the source as you type. Open related libraries in extra tabs when the code depends on them.",image:"./how-to/01-live-translation.png",alt:"vJASS source and translated Lua displayed side by side in the editor."},{number:"02",title:"Follow the Lua output",description:"Automatic mode refreshes after a short pause. The two panes follow corresponding lines, even when translation changes the line count.",image:"./how-to/02-dependencies.png",alt:"Custom Projectiles and its Vector dependency open as source and Lua tabs."},{number:"03",title:"Copy or export your result",description:"Share one Lua file or download all generated files together. Review the translation and test it in your map before use.",image:"./how-to/03-share-output.png",alt:"Share Lua dialog with individual file copy actions and a download all as ZIP option."}],Lm=()=>S.jsx(Rm,{}),Rm=()=>{const[e,t]=Y.useState(null),n=Y.useRef(null),r=Y.useRef(null);return Y.useEffect(()=>{var o;if(!e)return;const a=document.body.style.overflow;document.body.style.overflow="hidden",(o=n.current)==null||o.focus();const i=l=>{var s;l.key==="Escape"?(l.preventDefault(),t(null)):l.key==="Tab"&&(l.preventDefault(),(s=n.current)==null||s.focus())};return document.addEventListener("keydown",i),()=>{var l;document.removeEventListener("keydown",i),document.body.style.overflow=a,(l=r.current)==null||l.focus()}},[e]),S.jsxs(S.Fragment,{children:[S.jsxs("div",{className:"how-to-guide",children:[S.jsxs("div",{className:"guide-intro",children:[S.jsxs("div",{className:"guide-intro-copy",children:[S.jsx("span",{className:"guide-eyebrow",children:"A QUICK TOUR"}),S.jsx("h2",{children:"Convert vJASS and Zinc into Lua"}),S.jsx("p",{children:"vJass2Lua understands vJASS and Zinc syntax, highlights your source, and lets you inspect the Lua translation as you work. Choose automatic conversion to experiment live, or switch to manual mode when you want to control each conversion."})]}),S.jsxs("div",{className:"guide-flow","aria-label":"Source flows into Lua output",children:[S.jsx("span",{children:"vJASS"}),S.jsx("i",{"aria-hidden":"true",children:"→"}),S.jsx("span",{children:"Lua"})]})]}),S.jsx("div",{className:"guide-steps",children:Sm.map(a=>S.jsxs("article",{className:"guide-step",children:[S.jsxs("div",{className:"guide-step-copy",children:[S.jsx("span",{className:"guide-step-number",children:a.number}),S.jsxs("div",{children:[S.jsx("h3",{children:a.title}),S.jsx("p",{children:a.description})]})]}),S.jsx("figure",{children:S.jsxs("button",{type:"button",className:"guide-image-button","aria-label":`Expand image: ${a.title}`,onClick:i=>{r.current=i.currentTarget,t(a)},children:[S.jsx("img",{src:a.image,alt:a.alt,loading:"lazy"}),S.jsx("span",{className:"guide-image-zoom","aria-hidden":"true",children:S.jsx("svg",{viewBox:"0 0 24 24",fill:"none",children:S.jsx("path",{d:"M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3M8 8 3 3m13 5 5-5M3 21l5-5m13 5-5-5"})})})]})})]},a.number))}),S.jsx("p",{className:"guide-note",children:"Required libraries must be open in a source tab before conversion. Missing optional libraries are listed in the status message and skipped. Generated Lua is a candidate translation; validate it in your Warcraft III project."})]}),e&&fo.createPortal(S.jsx("div",{className:"guide-image-backdrop",onMouseDown:a=>{a.target===a.currentTarget&&t(null)},children:S.jsxs("section",{className:"guide-image-dialog",role:"dialog","aria-modal":"true","aria-labelledby":"guide-image-title",children:[S.jsxs("header",{className:"guide-image-dialog-header",children:[S.jsx("h2",{id:"guide-image-title",children:e.title}),S.jsx("button",{ref:n,type:"button",className:"guide-image-dialog-close","aria-label":"Close image preview",onClick:()=>t(null),children:S.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:S.jsx("path",{d:"m6 6 12 12M18 6 6 18"})})})]}),S.jsx("img",{className:"guide-image-expanded",src:e.image,alt:e.alt})]})}),document.body)]})},ym=[{label:"01 · Protect your work",title:"Keep a backup",body:"Save a version-controlled or backup copy of the map before changing its script language or integrating generated Lua."},{label:"02 · Configure Warcraft III",title:"Enable Lua in the map",body:"In World Editor, open Scenario → Map Options and select Lua as the script language. Follow Blizzard’s guidance for maps with custom script and custom triggers."},{label:"03 · Integrate deliberately",title:"Review and test output",body:"Check API globals, initialization order, runtime assumptions, and map-specific dependencies. Test the result in the target map before relying on it."}],vm=()=>S.jsxs("div",{className:"info-panel",children:[S.jsxs("div",{className:"info-heading",children:[S.jsxs("div",{children:[S.jsx("span",{className:"guide-eyebrow",children:"BEFORE YOU INTEGRATE"}),S.jsx("h2",{children:"Prepare the target map"})]}),S.jsx("p",{children:"This browser tool converts source text; it does not edit or save a Warcraft III map."})]}),S.jsx("div",{className:"info-card-grid",children:ym.map(e=>S.jsxs("article",{className:"info-card",children:[S.jsx("span",{className:"info-card-label",children:e.label}),S.jsx("h3",{children:e.title}),S.jsx("p",{children:e.body})]},e.title))}),S.jsxs("div",{className:"runtime-note",children:[S.jsx("span",{className:"runtime-note-icon","aria-hidden":"true",children:"i"}),S.jsxs("p",{children:["Some generated code uses the ",S.jsx("a",{href:"https://github.com/BribeFromTheHive/Lua-Core/blob/main/vJass2Lua%20Runtime%20Plugin.lua",children:"vJass2Lua Runtime Plugin"})," for struct or module behavior, or ",S.jsx("a",{href:"https://www.hiveworkshop.com/threads/global-initialization.317099/",children:"Total Initialization"})," for its initialization model. Include these only when the translated code needs them; neither tool converts a whole map."]})]})]}),Nm=()=>S.jsxs("div",{className:"info-panel",children:[S.jsxs("div",{className:"info-heading",children:[S.jsxs("div",{children:[S.jsx("span",{className:"guide-eyebrow",children:"OPTIONAL COMPATIBILITY"}),S.jsx("h2",{children:"Support for public globals"})]}),S.jsx("p",{children:"Add compatibility code only when your translated resources rely on it."})]}),S.jsxs("article",{className:"info-feature-card",children:[S.jsx("div",{className:"info-feature-mark","aria-hidden":"true",children:"_G"}),S.jsxs("div",{children:[S.jsx("span",{className:"info-card-label",children:"OPTIONAL RUNTIME PLUGIN"}),S.jsx("h3",{children:"Global Variable Remapper"}),S.jsxs("p",{children:["Use the ",S.jsx("a",{href:"https://github.com/BribeFromTheHive/Lua-Core/blob/main/Global%20Variable%20Remapper.lua",children:"Global Variable Remapper"})," when public non-constant vJASS variables need to keep their external prefixed names while remaining accessible internally without that prefix."]})]})]})]}),Dm=[{question:"What does vJass2Lua convert?",answer:"It converts vJASS or Zinc source into candidate Lua. It does not open map archives, convert GUI triggers, inspect a complete map dependency graph, or write a finished map."},{question:"Can I convert my entire map here?",answer:"No. Use the editor for source files or manually managed script sections. A whole-map workflow would need to handle map metadata, triggers, resource order, dependencies, and safe map writing."},{question:"How do I enable Lua in Warcraft III?",answer:"In World Editor, open Scenario → Map Options and choose Lua as the script language. Keep a backup and follow Blizzard’s guidance for maps with custom script and custom triggers."},{question:"When do I need the runtime plugin?",answer:"Some output relies on the vJass2Lua Runtime Plugin for struct or module behavior. Total Initialization may be needed for code that relies on its initialization model. Check the generated output and your map setup."},{question:"Does the editor connect to HiveWE?",answer:"No. This is a browser-based source editor and does not read or write local maps or HiveWE projects."},{question:"What should I check before using the Lua?",answer:"Review dependencies, initialization order, Warcraft API use, and runtime assumptions. Test the generated script in a backed-up copy of the target map."}],Om=()=>{const[e,t]=Y.useState(()=>window.matchMedia("(max-width: 700px)").matches);return Y.useEffect(()=>{const n=window.matchMedia("(max-width: 700px)"),r=a=>t(a.matches);return n.addEventListener("change",r),()=>n.removeEventListener("change",r)},[]),S.jsxs("div",{className:"faq-panel",children:[S.jsxs("div",{className:"info-heading",children:[S.jsxs("div",{children:[S.jsx("span",{className:"guide-eyebrow",children:"QUICK ANSWERS"}),S.jsx("h2",{children:"Frequently asked questions"})]}),S.jsx("p",{children:"About conversion, Warcraft III, and what this browser tool can do."})]}),S.jsx("div",{className:"faq-grid",children:Dm.map(({question:n,answer:r},a)=>S.jsxs("details",{className:"faq-card",open:e&&a===0,children:[S.jsxs("summary",{children:[S.jsx("span",{className:"faq-marker",children:String(a+1).padStart(2,"0")}),n]}),S.jsx("p",{children:r})]},n))})]})},Cm=`/*\r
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
`,Bm=`//! zinc\r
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
`,Mm=`library Table /* made by Bribe, special thanks to Vexorian & Nestharus, version 6\r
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
`,Pm=`library Projectile requires Vector, optional ProjectileArt\r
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
endlibrary`,Fm=`library Vector\r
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
endlibrary`,td=[{name:"Damage Engine",source:Cm},{name:"RetroFade",source:Bm},{name:"Table",source:Mm},{name:"Custom Projectiles",source:Pm,dependencies:[Fm]}],ll={"Damage Engine":{description:"One of vJASS’s best-known systems. Detect and modify damage events through a mature framework used by GUI triggers and vJASS resources.",resourceUrl:"https://www.hiveworkshop.com/threads/damage-engine-5-a-0-0.201016/"},RetroFade:{description:"A compact Zinc example to compare brace syntax with Lua."},Table:{description:"A long-standing staple in vJASS maps. It provides shared hashtable-backed storage with typed access and a rich multi-dimensional API.",resourceUrl:"https://www.hiveworkshop.com/threads/lua-vjass-new-table.188084/"},"Custom Projectiles":{description:"Berb’s classic vJASS projectile system. It requires Vector, demonstrating how dependencies join the same conversion.",resourceUrl:"https://www.hiveworkshop.com/threads/system-custom-projectiles.162121/"}},Um=()=>{const e=Y.useContext(Cn);return S.jsxs("div",{className:"examples-panel",children:[S.jsxs("div",{className:"examples-heading",children:[S.jsxs("div",{children:[S.jsx("span",{className:"guide-eyebrow",children:"START WITH A SAMPLE"}),S.jsx("h2",{children:"Explore a translation"})]}),S.jsx("p",{children:"Examples open in their own source tabs and convert into matching Lua output tabs."})]}),S.jsx("div",{className:"example-actions",children:td.map(t=>S.jsxs("article",{className:"example-card",children:[S.jsxs("div",{className:"example-card-heading",children:[S.jsx("span",{className:"example-kind",children:"dependencies"in t?"vJASS · DEPENDENCY":t.name==="RetroFade"?"ZINC":"vJASS"}),S.jsx("span",{className:"example-index",children:String(td.indexOf(t)+1).padStart(2,"0")})]}),S.jsx("h3",{children:t.name}),S.jsx("p",{children:ll[t.name].description}),ll[t.name].resourceUrl&&S.jsxs("a",{className:"example-reference",href:ll[t.name].resourceUrl,target:"_blank",rel:"noreferrer",children:["HiveWorkshop resource ",S.jsx("span",{"aria-hidden":"true",children:"↗"})]}),S.jsxs("button",{type:"button",className:"example-open","aria-label":`Open ${t.name} example`,onClick:()=>Oa(e,t.source,"dependencies"in t?t.dependencies:[]),children:[S.jsx("span",{children:"Open example"}),S.jsx("span",{"aria-hidden":"true",children:"→"})]})]},t.name))})]})};const bm=()=>{const e={how:{title:"How to use",component:Lm},examples:{title:"Examples",component:Um},reqs:{title:"Requirements",component:vm},opt:{title:"Optional",component:Nm},faq:{title:"FAQs",component:Om}},[t,n]=Y.useState("how");return S.jsxs("div",{className:"footer",children:[S.jsx("div",{className:"tab-buttons",role:"tablist","aria-label":"Information",children:Object.entries(e).map(([r,{title:a}])=>S.jsx("button",{type:"button",role:"tab","aria-selected":t===r,"aria-controls":`tab-panel-${r}`,className:t===r?"active":"",onClick:()=>n(r),children:a},r))}),S.jsx("div",{id:`tab-panel-${t}`,role:"tabpanel",className:"tab-panel",children:Qt.createElement(e[t].component)})]})};const Gm=()=>{const e=Dg();return S.jsx("div",{className:"app",children:S.jsxs(Cn.Provider,{value:e,children:[S.jsxs("header",{className:"app-header",children:[S.jsxs("div",{className:"app-brand",children:[S.jsxs("div",{className:"brand-kicker",children:[S.jsx("span",{className:"brand-kicker-dot"})," WARCRAFT III · SOURCE TRANSPILER"]}),S.jsxs("h1",{children:["vJass",S.jsx("span",{children:"2Lua"})]}),S.jsx("p",{children:"Transcompile vJASS and Zinc into Warcraft III Lua."})]}),S.jsx(hm,{})]}),S.jsx("div",{className:"editor-area",children:S.jsx(Am,{})}),S.jsx(kE,{}),S.jsx(bm,{})]})})};sl.createRoot(document.getElementById("root")).render(S.jsx(Qt.StrictMode,{children:S.jsx(Gm,{})}));
