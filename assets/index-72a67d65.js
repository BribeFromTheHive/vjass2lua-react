(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(i){if(i.ep)return;i.ep=!0;const a=t(i);fetch(i.href,a)}})();var mo=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Bc(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Hc={exports:{}},Va={},Vc={exports:{}},oe={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bi=Symbol.for("react.element"),th=Symbol.for("react.portal"),rh=Symbol.for("react.fragment"),ih=Symbol.for("react.strict_mode"),ah=Symbol.for("react.profiler"),oh=Symbol.for("react.provider"),sh=Symbol.for("react.context"),lh=Symbol.for("react.forward_ref"),uh=Symbol.for("react.suspense"),ch=Symbol.for("react.memo"),dh=Symbol.for("react.lazy"),du=Symbol.iterator;function fh(e){return e===null||typeof e!="object"?null:(e=du&&e[du]||e["@@iterator"],typeof e=="function"?e:null)}var Wc={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Yc=Object.assign,Kc={};function Sr(e,n,t){this.props=e,this.context=n,this.refs=Kc,this.updater=t||Wc}Sr.prototype.isReactComponent={};Sr.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};Sr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Jc(){}Jc.prototype=Sr.prototype;function el(e,n,t){this.props=e,this.context=n,this.refs=Kc,this.updater=t||Wc}var nl=el.prototype=new Jc;nl.constructor=el;Yc(nl,Sr.prototype);nl.isPureReactComponent=!0;var fu=Array.isArray,Qc=Object.prototype.hasOwnProperty,tl={current:null},Xc={key:!0,ref:!0,__self:!0,__source:!0};function qc(e,n,t){var r,i={},a=null,o=null;if(n!=null)for(r in n.ref!==void 0&&(o=n.ref),n.key!==void 0&&(a=""+n.key),n)Qc.call(n,r)&&!Xc.hasOwnProperty(r)&&(i[r]=n[r]);var s=arguments.length-2;if(s===1)i.children=t;else if(1<s){for(var l=Array(s),u=0;u<s;u++)l[u]=arguments[u+2];i.children=l}if(e&&e.defaultProps)for(r in s=e.defaultProps,s)i[r]===void 0&&(i[r]=s[r]);return{$$typeof:bi,type:e,key:a,ref:o,props:i,_owner:tl.current}}function ph(e,n){return{$$typeof:bi,type:e.type,key:n,ref:e.ref,props:e.props,_owner:e._owner}}function rl(e){return typeof e=="object"&&e!==null&&e.$$typeof===bi}function hh(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var pu=/\/+/g;function vo(e,n){return typeof e=="object"&&e!==null&&e.key!=null?hh(""+e.key):n.toString(36)}function na(e,n,t,r,i){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(a){case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case bi:case th:o=!0}}if(o)return o=e,i=i(o),e=r===""?"."+vo(o,0):r,fu(i)?(t="",e!=null&&(t=e.replace(pu,"$&/")+"/"),na(i,n,t,"",function(u){return u})):i!=null&&(rl(i)&&(i=ph(i,t+(!i.key||o&&o.key===i.key?"":(""+i.key).replace(pu,"$&/")+"/")+e)),n.push(i)),1;if(o=0,r=r===""?".":r+":",fu(e))for(var s=0;s<e.length;s++){a=e[s];var l=r+vo(a,s);o+=na(a,n,t,l,i)}else if(l=fh(e),typeof l=="function")for(e=l.call(e),s=0;!(a=e.next()).done;)a=a.value,l=r+vo(a,s++),o+=na(a,n,t,l,i);else if(a==="object")throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.");return o}function Oi(e,n,t){if(e==null)return e;var r=[],i=0;return na(e,r,"","",function(a){return n.call(t,a,i++)}),r}function gh(e){if(e._status===-1){var n=e._result;n=n(),n.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var Qe={current:null},ta={transition:null},mh={ReactCurrentDispatcher:Qe,ReactCurrentBatchConfig:ta,ReactCurrentOwner:tl};oe.Children={map:Oi,forEach:function(e,n,t){Oi(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return Oi(e,function(){n++}),n},toArray:function(e){return Oi(e,function(n){return n})||[]},only:function(e){if(!rl(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};oe.Component=Sr;oe.Fragment=rh;oe.Profiler=ah;oe.PureComponent=el;oe.StrictMode=ih;oe.Suspense=uh;oe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=mh;oe.cloneElement=function(e,n,t){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Yc({},e.props),i=e.key,a=e.ref,o=e._owner;if(n!=null){if(n.ref!==void 0&&(a=n.ref,o=tl.current),n.key!==void 0&&(i=""+n.key),e.type&&e.type.defaultProps)var s=e.type.defaultProps;for(l in n)Qc.call(n,l)&&!Xc.hasOwnProperty(l)&&(r[l]=n[l]===void 0&&s!==void 0?s[l]:n[l])}var l=arguments.length-2;if(l===1)r.children=t;else if(1<l){s=Array(l);for(var u=0;u<l;u++)s[u]=arguments[u+2];r.children=s}return{$$typeof:bi,type:e.type,key:i,ref:a,props:r,_owner:o}};oe.createContext=function(e){return e={$$typeof:sh,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:oh,_context:e},e.Consumer=e};oe.createElement=qc;oe.createFactory=function(e){var n=qc.bind(null,e);return n.type=e,n};oe.createRef=function(){return{current:null}};oe.forwardRef=function(e){return{$$typeof:lh,render:e}};oe.isValidElement=rl;oe.lazy=function(e){return{$$typeof:dh,_payload:{_status:-1,_result:e},_init:gh}};oe.memo=function(e,n){return{$$typeof:ch,type:e,compare:n===void 0?null:n}};oe.startTransition=function(e){var n=ta.transition;ta.transition={};try{e()}finally{ta.transition=n}};oe.unstable_act=function(){throw Error("act(...) is not supported in production builds of React.")};oe.useCallback=function(e,n){return Qe.current.useCallback(e,n)};oe.useContext=function(e){return Qe.current.useContext(e)};oe.useDebugValue=function(){};oe.useDeferredValue=function(e){return Qe.current.useDeferredValue(e)};oe.useEffect=function(e,n){return Qe.current.useEffect(e,n)};oe.useId=function(){return Qe.current.useId()};oe.useImperativeHandle=function(e,n,t){return Qe.current.useImperativeHandle(e,n,t)};oe.useInsertionEffect=function(e,n){return Qe.current.useInsertionEffect(e,n)};oe.useLayoutEffect=function(e,n){return Qe.current.useLayoutEffect(e,n)};oe.useMemo=function(e,n){return Qe.current.useMemo(e,n)};oe.useReducer=function(e,n,t){return Qe.current.useReducer(e,n,t)};oe.useRef=function(e){return Qe.current.useRef(e)};oe.useState=function(e){return Qe.current.useState(e)};oe.useSyncExternalStore=function(e,n,t){return Qe.current.useSyncExternalStore(e,n,t)};oe.useTransition=function(){return Qe.current.useTransition()};oe.version="18.2.0";Vc.exports=oe;var z=Vc.exports;const Wn=Bc(z);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vh=z,yh=Symbol.for("react.element"),Th=Symbol.for("react.fragment"),Eh=Object.prototype.hasOwnProperty,_h=vh.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,kh={key:!0,ref:!0,__self:!0,__source:!0};function Zc(e,n,t){var r,i={},a=null,o=null;t!==void 0&&(a=""+t),n.key!==void 0&&(a=""+n.key),n.ref!==void 0&&(o=n.ref);for(r in n)Eh.call(n,r)&&!kh.hasOwnProperty(r)&&(i[r]=n[r]);if(e&&e.defaultProps)for(r in n=e.defaultProps,n)i[r]===void 0&&(i[r]=n[r]);return{$$typeof:yh,type:e,key:a,ref:o,props:i,_owner:_h.current}}Va.Fragment=Th;Va.jsx=Zc;Va.jsxs=Zc;Hc.exports=Va;var k=Hc.exports,es={},ed={exports:{}},pn={},nd={exports:{}},td={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function n(M,E){var w=M.length;M.push(E);e:for(;0<w;){var O=w-1>>>1,H=M[O];if(0<i(H,E))M[O]=E,M[w]=H,w=O;else break e}}function t(M){return M.length===0?null:M[0]}function r(M){if(M.length===0)return null;var E=M[0],w=M.pop();if(w!==E){M[0]=w;e:for(var O=0,H=M.length,q=H>>>1;O<q;){var K=2*(O+1)-1,Q=M[K],ae=K+1,ge=M[ae];if(0>i(Q,w))ae<H&&0>i(ge,Q)?(M[O]=ge,M[ae]=w,O=ae):(M[O]=Q,M[K]=w,O=K);else if(ae<H&&0>i(ge,w))M[O]=ge,M[ae]=w,O=ae;else break e}}return E}function i(M,E){var w=M.sortIndex-E.sortIndex;return w!==0?w:M.id-E.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var l=[],u=[],d=1,f=null,p=3,m=!1,T=!1,_=!1,A=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function h(M){for(var E=t(u);E!==null;){if(E.callback===null)r(u);else if(E.startTime<=M)r(u),E.sortIndex=E.expirationTime,n(l,E);else break;E=t(u)}}function S(M){if(_=!1,h(M),!T)if(t(l)!==null)T=!0,P(x);else{var E=t(u);E!==null&&U(S,E.startTime-M)}}function x(M,E){T=!1,_&&(_=!1,y(C),C=-1),m=!0;var w=p;try{for(h(E),f=t(l);f!==null&&(!(f.expirationTime>E)||M&&!F());){var O=f.callback;if(typeof O=="function"){f.callback=null,p=f.priorityLevel;var H=O(f.expirationTime<=E);E=e.unstable_now(),typeof H=="function"?f.callback=H:f===t(l)&&r(l),h(E)}else r(l);f=t(l)}if(f!==null)var q=!0;else{var K=t(u);K!==null&&U(S,K.startTime-E),q=!1}return q}finally{f=null,p=w,m=!1}}var b=!1,D=null,C=-1,$=5,N=-1;function F(){return!(e.unstable_now()-N<$)}function G(){if(D!==null){var M=e.unstable_now();N=M;var E=!0;try{E=D(!0,M)}finally{E?X():(b=!1,D=null)}}else b=!1}var X;if(typeof g=="function")X=function(){g(G)};else if(typeof MessageChannel<"u"){var L=new MessageChannel,R=L.port2;L.port1.onmessage=G,X=function(){R.postMessage(null)}}else X=function(){A(G,0)};function P(M){D=M,b||(b=!0,X())}function U(M,E){C=A(function(){M(e.unstable_now())},E)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(M){M.callback=null},e.unstable_continueExecution=function(){T||m||(T=!0,P(x))},e.unstable_forceFrameRate=function(M){0>M||125<M?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):$=0<M?Math.floor(1e3/M):5},e.unstable_getCurrentPriorityLevel=function(){return p},e.unstable_getFirstCallbackNode=function(){return t(l)},e.unstable_next=function(M){switch(p){case 1:case 2:case 3:var E=3;break;default:E=p}var w=p;p=E;try{return M()}finally{p=w}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(M,E){switch(M){case 1:case 2:case 3:case 4:case 5:break;default:M=3}var w=p;p=M;try{return E()}finally{p=w}},e.unstable_scheduleCallback=function(M,E,w){var O=e.unstable_now();switch(typeof w=="object"&&w!==null?(w=w.delay,w=typeof w=="number"&&0<w?O+w:O):w=O,M){case 1:var H=-1;break;case 2:H=250;break;case 5:H=1073741823;break;case 4:H=1e4;break;default:H=5e3}return H=w+H,M={id:d++,callback:E,priorityLevel:M,startTime:w,expirationTime:H,sortIndex:-1},w>O?(M.sortIndex=w,n(u,M),t(l)===null&&M===t(u)&&(_?(y(C),C=-1):_=!0,U(S,w-O))):(M.sortIndex=H,n(l,M),T||m||(T=!0,P(x))),M},e.unstable_shouldYield=F,e.unstable_wrapCallback=function(M){var E=p;return function(){var w=p;p=E;try{return M.apply(this,arguments)}finally{p=w}}}})(td);nd.exports=td;var xh=nd.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rd=z,fn=xh;function B(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,t=1;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var id=new Set,si={};function Bt(e,n){gr(e,n),gr(e+"Capture",n)}function gr(e,n){for(si[e]=n,e=0;e<n.length;e++)id.add(n[e])}var Kn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ns=Object.prototype.hasOwnProperty,Sh=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,hu={},gu={};function wh(e){return ns.call(gu,e)?!0:ns.call(hu,e)?!1:Sh.test(e)?gu[e]=!0:(hu[e]=!0,!1)}function bh(e,n,t,r){if(t!==null&&t.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return r?!1:t!==null?!t.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Ah(e,n,t,r){if(n===null||typeof n>"u"||bh(e,n,t,r))return!0;if(r)return!1;if(t!==null)switch(t.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function Xe(e,n,t,r,i,a,o){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=t,this.propertyName=e,this.type=n,this.sanitizeURL=a,this.removeEmptyString=o}var Ge={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Ge[e]=new Xe(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];Ge[n]=new Xe(n,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Ge[e]=new Xe(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Ge[e]=new Xe(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Ge[e]=new Xe(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Ge[e]=new Xe(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Ge[e]=new Xe(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Ge[e]=new Xe(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Ge[e]=new Xe(e,5,!1,e.toLowerCase(),null,!1,!1)});var il=/[\-:]([a-z])/g;function al(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(il,al);Ge[n]=new Xe(n,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(il,al);Ge[n]=new Xe(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(il,al);Ge[n]=new Xe(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Ge[e]=new Xe(e,1,!1,e.toLowerCase(),null,!1,!1)});Ge.xlinkHref=new Xe("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Ge[e]=new Xe(e,1,!1,e.toLowerCase(),null,!0,!0)});function ol(e,n,t,r){var i=Ge.hasOwnProperty(n)?Ge[n]:null;(i!==null?i.type!==0:r||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(Ah(n,t,i,r)&&(t=null),r||i===null?wh(n)&&(t===null?e.removeAttribute(n):e.setAttribute(n,""+t)):i.mustUseProperty?e[i.propertyName]=t===null?i.type===3?!1:"":t:(n=i.attributeName,r=i.attributeNamespace,t===null?e.removeAttribute(n):(i=i.type,t=i===3||i===4&&t===!0?"":""+t,r?e.setAttributeNS(r,n,t):e.setAttribute(n,t))))}var Zn=rd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ji=Symbol.for("react.element"),Jt=Symbol.for("react.portal"),Qt=Symbol.for("react.fragment"),sl=Symbol.for("react.strict_mode"),ts=Symbol.for("react.profiler"),ad=Symbol.for("react.provider"),od=Symbol.for("react.context"),ll=Symbol.for("react.forward_ref"),rs=Symbol.for("react.suspense"),is=Symbol.for("react.suspense_list"),ul=Symbol.for("react.memo"),it=Symbol.for("react.lazy"),sd=Symbol.for("react.offscreen"),mu=Symbol.iterator;function Cr(e){return e===null||typeof e!="object"?null:(e=mu&&e[mu]||e["@@iterator"],typeof e=="function"?e:null)}var we=Object.assign,yo;function Gr(e){if(yo===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);yo=n&&n[1]||""}return`
`+yo+e}var To=!1;function Eo(e,n){if(!e||To)return"";To=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(u){var r=u}Reflect.construct(e,[],n)}else{try{n.call()}catch(u){r=u}e.call(n.prototype)}else{try{throw Error()}catch(u){r=u}e()}}catch(u){if(u&&r&&typeof u.stack=="string"){for(var i=u.stack.split(`
`),a=r.stack.split(`
`),o=i.length-1,s=a.length-1;1<=o&&0<=s&&i[o]!==a[s];)s--;for(;1<=o&&0<=s;o--,s--)if(i[o]!==a[s]){if(o!==1||s!==1)do if(o--,s--,0>s||i[o]!==a[s]){var l=`
`+i[o].replace(" at new "," at ");return e.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",e.displayName)),l}while(1<=o&&0<=s);break}}}finally{To=!1,Error.prepareStackTrace=t}return(e=e?e.displayName||e.name:"")?Gr(e):""}function Dh(e){switch(e.tag){case 5:return Gr(e.type);case 16:return Gr("Lazy");case 13:return Gr("Suspense");case 19:return Gr("SuspenseList");case 0:case 2:case 15:return e=Eo(e.type,!1),e;case 11:return e=Eo(e.type.render,!1),e;case 1:return e=Eo(e.type,!0),e;default:return""}}function as(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Qt:return"Fragment";case Jt:return"Portal";case ts:return"Profiler";case sl:return"StrictMode";case rs:return"Suspense";case is:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case od:return(e.displayName||"Context")+".Consumer";case ad:return(e._context.displayName||"Context")+".Provider";case ll:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ul:return n=e.displayName||null,n!==null?n:as(e.type)||"Memo";case it:n=e._payload,e=e._init;try{return as(e(n))}catch{}}return null}function Ih(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return as(n);case 8:return n===sl?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function Et(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ld(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Lh(e){var n=ld(e)?"checked":"value",t=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),r=""+e[n];if(!e.hasOwnProperty(n)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var i=t.get,a=t.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return i.call(this)},set:function(o){r=""+o,a.call(this,o)}}),Object.defineProperty(e,n,{enumerable:t.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Ui(e){e._valueTracker||(e._valueTracker=Lh(e))}function ud(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),r="";return e&&(r=ld(e)?e.checked?"true":"false":e.value),e=r,e!==t?(n.setValue(e),!0):!1}function pa(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function os(e,n){var t=n.checked;return we({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??e._wrapperState.initialChecked})}function vu(e,n){var t=n.defaultValue==null?"":n.defaultValue,r=n.checked!=null?n.checked:n.defaultChecked;t=Et(n.value!=null?n.value:t),e._wrapperState={initialChecked:r,initialValue:t,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function cd(e,n){n=n.checked,n!=null&&ol(e,"checked",n,!1)}function ss(e,n){cd(e,n);var t=Et(n.value),r=n.type;if(t!=null)r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+t):e.value!==""+t&&(e.value=""+t);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?ls(e,n.type,t):n.hasOwnProperty("defaultValue")&&ls(e,n.type,Et(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function yu(e,n,t){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var r=n.type;if(!(r!=="submit"&&r!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,t||n===e.value||(e.value=n),e.defaultValue=n}t=e.name,t!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,t!==""&&(e.name=t)}function ls(e,n,t){(n!=="number"||pa(e.ownerDocument)!==e)&&(t==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+t&&(e.defaultValue=""+t))}var $r=Array.isArray;function ur(e,n,t,r){if(e=e.options,n){n={};for(var i=0;i<t.length;i++)n["$"+t[i]]=!0;for(t=0;t<e.length;t++)i=n.hasOwnProperty("$"+e[t].value),e[t].selected!==i&&(e[t].selected=i),i&&r&&(e[t].defaultSelected=!0)}else{for(t=""+Et(t),n=null,i=0;i<e.length;i++){if(e[i].value===t){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}n!==null||e[i].disabled||(n=e[i])}n!==null&&(n.selected=!0)}}function us(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(B(91));return we({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Tu(e,n){var t=n.value;if(t==null){if(t=n.children,n=n.defaultValue,t!=null){if(n!=null)throw Error(B(92));if($r(t)){if(1<t.length)throw Error(B(93));t=t[0]}n=t}n==null&&(n=""),t=n}e._wrapperState={initialValue:Et(t)}}function dd(e,n){var t=Et(n.value),r=Et(n.defaultValue);t!=null&&(t=""+t,t!==e.value&&(e.value=t),n.defaultValue==null&&e.defaultValue!==t&&(e.defaultValue=t)),r!=null&&(e.defaultValue=""+r)}function Eu(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function fd(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function cs(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?fd(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Fi,pd=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,t,r,i){MSApp.execUnsafeLocalFunction(function(){return e(n,t,r,i)})}:e}(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(Fi=Fi||document.createElement("div"),Fi.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=Fi.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function li(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var Kr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ch=["Webkit","ms","Moz","O"];Object.keys(Kr).forEach(function(e){Ch.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),Kr[n]=Kr[e]})});function hd(e,n,t){return n==null||typeof n=="boolean"||n===""?"":t||typeof n!="number"||n===0||Kr.hasOwnProperty(e)&&Kr[e]?(""+n).trim():n+"px"}function gd(e,n){e=e.style;for(var t in n)if(n.hasOwnProperty(t)){var r=t.indexOf("--")===0,i=hd(t,n[t],r);t==="float"&&(t="cssFloat"),r?e.setProperty(t,i):e[t]=i}}var Rh=we({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ds(e,n){if(n){if(Rh[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(B(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(B(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(B(61))}if(n.style!=null&&typeof n.style!="object")throw Error(B(62))}}function fs(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ps=null;function cl(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var hs=null,cr=null,dr=null;function _u(e){if(e=Ii(e)){if(typeof hs!="function")throw Error(B(280));var n=e.stateNode;n&&(n=Qa(n),hs(e.stateNode,e.type,n))}}function md(e){cr?dr?dr.push(e):dr=[e]:cr=e}function vd(){if(cr){var e=cr,n=dr;if(dr=cr=null,_u(e),n)for(e=0;e<n.length;e++)_u(n[e])}}function yd(e,n){return e(n)}function Td(){}var _o=!1;function Ed(e,n,t){if(_o)return e(n,t);_o=!0;try{return yd(e,n,t)}finally{_o=!1,(cr!==null||dr!==null)&&(Td(),vd())}}function ui(e,n){var t=e.stateNode;if(t===null)return null;var r=Qa(t);if(r===null)return null;t=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(B(231,n,typeof t));return t}var gs=!1;if(Kn)try{var Rr={};Object.defineProperty(Rr,"passive",{get:function(){gs=!0}}),window.addEventListener("test",Rr,Rr),window.removeEventListener("test",Rr,Rr)}catch{gs=!1}function Nh(e,n,t,r,i,a,o,s,l){var u=Array.prototype.slice.call(arguments,3);try{n.apply(t,u)}catch(d){this.onError(d)}}var Jr=!1,ha=null,ga=!1,ms=null,Ph={onError:function(e){Jr=!0,ha=e}};function Mh(e,n,t,r,i,a,o,s,l){Jr=!1,ha=null,Nh.apply(Ph,arguments)}function Oh(e,n,t,r,i,a,o,s,l){if(Mh.apply(this,arguments),Jr){if(Jr){var u=ha;Jr=!1,ha=null}else throw Error(B(198));ga||(ga=!0,ms=u)}}function Ht(e){var n=e,t=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,n.flags&4098&&(t=n.return),e=n.return;while(e)}return n.tag===3?t:null}function _d(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function ku(e){if(Ht(e)!==e)throw Error(B(188))}function jh(e){var n=e.alternate;if(!n){if(n=Ht(e),n===null)throw Error(B(188));return n!==e?null:e}for(var t=e,r=n;;){var i=t.return;if(i===null)break;var a=i.alternate;if(a===null){if(r=i.return,r!==null){t=r;continue}break}if(i.child===a.child){for(a=i.child;a;){if(a===t)return ku(i),e;if(a===r)return ku(i),n;a=a.sibling}throw Error(B(188))}if(t.return!==r.return)t=i,r=a;else{for(var o=!1,s=i.child;s;){if(s===t){o=!0,t=i,r=a;break}if(s===r){o=!0,r=i,t=a;break}s=s.sibling}if(!o){for(s=a.child;s;){if(s===t){o=!0,t=a,r=i;break}if(s===r){o=!0,r=a,t=i;break}s=s.sibling}if(!o)throw Error(B(189))}}if(t.alternate!==r)throw Error(B(190))}if(t.tag!==3)throw Error(B(188));return t.stateNode.current===t?e:n}function kd(e){return e=jh(e),e!==null?xd(e):null}function xd(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=xd(e);if(n!==null)return n;e=e.sibling}return null}var Sd=fn.unstable_scheduleCallback,xu=fn.unstable_cancelCallback,Uh=fn.unstable_shouldYield,Fh=fn.unstable_requestPaint,Ae=fn.unstable_now,zh=fn.unstable_getCurrentPriorityLevel,dl=fn.unstable_ImmediatePriority,wd=fn.unstable_UserBlockingPriority,ma=fn.unstable_NormalPriority,Gh=fn.unstable_LowPriority,bd=fn.unstable_IdlePriority,Wa=null,Mn=null;function $h(e){if(Mn&&typeof Mn.onCommitFiberRoot=="function")try{Mn.onCommitFiberRoot(Wa,e,void 0,(e.current.flags&128)===128)}catch{}}var bn=Math.clz32?Math.clz32:Vh,Bh=Math.log,Hh=Math.LN2;function Vh(e){return e>>>=0,e===0?32:31-(Bh(e)/Hh|0)|0}var zi=64,Gi=4194304;function Br(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function va(e,n){var t=e.pendingLanes;if(t===0)return 0;var r=0,i=e.suspendedLanes,a=e.pingedLanes,o=t&268435455;if(o!==0){var s=o&~i;s!==0?r=Br(s):(a&=o,a!==0&&(r=Br(a)))}else o=t&~i,o!==0?r=Br(o):a!==0&&(r=Br(a));if(r===0)return 0;if(n!==0&&n!==r&&!(n&i)&&(i=r&-r,a=n&-n,i>=a||i===16&&(a&4194240)!==0))return n;if(r&4&&(r|=t&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=r;0<n;)t=31-bn(n),i=1<<t,r|=e[t],n&=~i;return r}function Wh(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Yh(e,n){for(var t=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes;0<a;){var o=31-bn(a),s=1<<o,l=i[o];l===-1?(!(s&t)||s&r)&&(i[o]=Wh(s,n)):l<=n&&(e.expiredLanes|=s),a&=~s}}function vs(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Ad(){var e=zi;return zi<<=1,!(zi&4194240)&&(zi=64),e}function ko(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function Ai(e,n,t){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-bn(n),e[n]=t}function Kh(e,n){var t=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<t;){var i=31-bn(t),a=1<<i;n[i]=0,r[i]=-1,e[i]=-1,t&=~a}}function fl(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var r=31-bn(t),i=1<<r;i&n|e[r]&n&&(e[r]|=n),t&=~i}}var ce=0;function Dd(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Id,pl,Ld,Cd,Rd,ys=!1,$i=[],dt=null,ft=null,pt=null,ci=new Map,di=new Map,ot=[],Jh="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Su(e,n){switch(e){case"focusin":case"focusout":dt=null;break;case"dragenter":case"dragleave":ft=null;break;case"mouseover":case"mouseout":pt=null;break;case"pointerover":case"pointerout":ci.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":di.delete(n.pointerId)}}function Nr(e,n,t,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:n,domEventName:t,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},n!==null&&(n=Ii(n),n!==null&&pl(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,i!==null&&n.indexOf(i)===-1&&n.push(i),e)}function Qh(e,n,t,r,i){switch(n){case"focusin":return dt=Nr(dt,e,n,t,r,i),!0;case"dragenter":return ft=Nr(ft,e,n,t,r,i),!0;case"mouseover":return pt=Nr(pt,e,n,t,r,i),!0;case"pointerover":var a=i.pointerId;return ci.set(a,Nr(ci.get(a)||null,e,n,t,r,i)),!0;case"gotpointercapture":return a=i.pointerId,di.set(a,Nr(di.get(a)||null,e,n,t,r,i)),!0}return!1}function Nd(e){var n=Ct(e.target);if(n!==null){var t=Ht(n);if(t!==null){if(n=t.tag,n===13){if(n=_d(t),n!==null){e.blockedOn=n,Rd(e.priority,function(){Ld(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ra(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=Ts(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(t===null){t=e.nativeEvent;var r=new t.constructor(t.type,t);ps=r,t.target.dispatchEvent(r),ps=null}else return n=Ii(t),n!==null&&pl(n),e.blockedOn=t,!1;n.shift()}return!0}function wu(e,n,t){ra(e)&&t.delete(n)}function Xh(){ys=!1,dt!==null&&ra(dt)&&(dt=null),ft!==null&&ra(ft)&&(ft=null),pt!==null&&ra(pt)&&(pt=null),ci.forEach(wu),di.forEach(wu)}function Pr(e,n){e.blockedOn===n&&(e.blockedOn=null,ys||(ys=!0,fn.unstable_scheduleCallback(fn.unstable_NormalPriority,Xh)))}function fi(e){function n(i){return Pr(i,e)}if(0<$i.length){Pr($i[0],e);for(var t=1;t<$i.length;t++){var r=$i[t];r.blockedOn===e&&(r.blockedOn=null)}}for(dt!==null&&Pr(dt,e),ft!==null&&Pr(ft,e),pt!==null&&Pr(pt,e),ci.forEach(n),di.forEach(n),t=0;t<ot.length;t++)r=ot[t],r.blockedOn===e&&(r.blockedOn=null);for(;0<ot.length&&(t=ot[0],t.blockedOn===null);)Nd(t),t.blockedOn===null&&ot.shift()}var fr=Zn.ReactCurrentBatchConfig,ya=!0;function qh(e,n,t,r){var i=ce,a=fr.transition;fr.transition=null;try{ce=1,hl(e,n,t,r)}finally{ce=i,fr.transition=a}}function Zh(e,n,t,r){var i=ce,a=fr.transition;fr.transition=null;try{ce=4,hl(e,n,t,r)}finally{ce=i,fr.transition=a}}function hl(e,n,t,r){if(ya){var i=Ts(e,n,t,r);if(i===null)Ro(e,n,r,Ta,t),Su(e,r);else if(Qh(i,e,n,t,r))r.stopPropagation();else if(Su(e,r),n&4&&-1<Jh.indexOf(e)){for(;i!==null;){var a=Ii(i);if(a!==null&&Id(a),a=Ts(e,n,t,r),a===null&&Ro(e,n,r,Ta,t),a===i)break;i=a}i!==null&&r.stopPropagation()}else Ro(e,n,r,null,t)}}var Ta=null;function Ts(e,n,t,r){if(Ta=null,e=cl(r),e=Ct(e),e!==null)if(n=Ht(e),n===null)e=null;else if(t=n.tag,t===13){if(e=_d(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return Ta=e,null}function Pd(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(zh()){case dl:return 1;case wd:return 4;case ma:case Gh:return 16;case bd:return 536870912;default:return 16}default:return 16}}var ut=null,gl=null,ia=null;function Md(){if(ia)return ia;var e,n=gl,t=n.length,r,i="value"in ut?ut.value:ut.textContent,a=i.length;for(e=0;e<t&&n[e]===i[e];e++);var o=t-e;for(r=1;r<=o&&n[t-r]===i[a-r];r++);return ia=i.slice(e,1<r?1-r:void 0)}function aa(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Bi(){return!0}function bu(){return!1}function hn(e){function n(t,r,i,a,o){this._reactName=t,this._targetInst=i,this.type=r,this.nativeEvent=a,this.target=o,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(t=e[s],this[s]=t?t(a):a[s]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?Bi:bu,this.isPropagationStopped=bu,this}return we(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Bi)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Bi)},persist:function(){},isPersistent:Bi}),n}var wr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ml=hn(wr),Di=we({},wr,{view:0,detail:0}),eg=hn(Di),xo,So,Mr,Ya=we({},Di,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:vl,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Mr&&(Mr&&e.type==="mousemove"?(xo=e.screenX-Mr.screenX,So=e.screenY-Mr.screenY):So=xo=0,Mr=e),xo)},movementY:function(e){return"movementY"in e?e.movementY:So}}),Au=hn(Ya),ng=we({},Ya,{dataTransfer:0}),tg=hn(ng),rg=we({},Di,{relatedTarget:0}),wo=hn(rg),ig=we({},wr,{animationName:0,elapsedTime:0,pseudoElement:0}),ag=hn(ig),og=we({},wr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),sg=hn(og),lg=we({},wr,{data:0}),Du=hn(lg),ug={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},cg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},dg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function fg(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=dg[e])?!!n[e]:!1}function vl(){return fg}var pg=we({},Di,{key:function(e){if(e.key){var n=ug[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=aa(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?cg[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:vl,charCode:function(e){return e.type==="keypress"?aa(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?aa(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),hg=hn(pg),gg=we({},Ya,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Iu=hn(gg),mg=we({},Di,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:vl}),vg=hn(mg),yg=we({},wr,{propertyName:0,elapsedTime:0,pseudoElement:0}),Tg=hn(yg),Eg=we({},Ya,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),_g=hn(Eg),kg=[9,13,27,32],yl=Kn&&"CompositionEvent"in window,Qr=null;Kn&&"documentMode"in document&&(Qr=document.documentMode);var xg=Kn&&"TextEvent"in window&&!Qr,Od=Kn&&(!yl||Qr&&8<Qr&&11>=Qr),Lu=String.fromCharCode(32),Cu=!1;function jd(e,n){switch(e){case"keyup":return kg.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ud(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Xt=!1;function Sg(e,n){switch(e){case"compositionend":return Ud(n);case"keypress":return n.which!==32?null:(Cu=!0,Lu);case"textInput":return e=n.data,e===Lu&&Cu?null:e;default:return null}}function wg(e,n){if(Xt)return e==="compositionend"||!yl&&jd(e,n)?(e=Md(),ia=gl=ut=null,Xt=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Od&&n.locale!=="ko"?null:n.data;default:return null}}var bg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ru(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!bg[e.type]:n==="textarea"}function Fd(e,n,t,r){md(r),n=Ea(n,"onChange"),0<n.length&&(t=new ml("onChange","change",null,t,r),e.push({event:t,listeners:n}))}var Xr=null,pi=null;function Ag(e){Qd(e,0)}function Ka(e){var n=er(e);if(ud(n))return e}function Dg(e,n){if(e==="change")return n}var zd=!1;if(Kn){var bo;if(Kn){var Ao="oninput"in document;if(!Ao){var Nu=document.createElement("div");Nu.setAttribute("oninput","return;"),Ao=typeof Nu.oninput=="function"}bo=Ao}else bo=!1;zd=bo&&(!document.documentMode||9<document.documentMode)}function Pu(){Xr&&(Xr.detachEvent("onpropertychange",Gd),pi=Xr=null)}function Gd(e){if(e.propertyName==="value"&&Ka(pi)){var n=[];Fd(n,pi,e,cl(e)),Ed(Ag,n)}}function Ig(e,n,t){e==="focusin"?(Pu(),Xr=n,pi=t,Xr.attachEvent("onpropertychange",Gd)):e==="focusout"&&Pu()}function Lg(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ka(pi)}function Cg(e,n){if(e==="click")return Ka(n)}function Rg(e,n){if(e==="input"||e==="change")return Ka(n)}function Ng(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Dn=typeof Object.is=="function"?Object.is:Ng;function hi(e,n){if(Dn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(r=0;r<t.length;r++){var i=t[r];if(!ns.call(n,i)||!Dn(e[i],n[i]))return!1}return!0}function Mu(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ou(e,n){var t=Mu(e);e=0;for(var r;t;){if(t.nodeType===3){if(r=e+t.textContent.length,e<=n&&r>=n)return{node:t,offset:n-e};e=r}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Mu(t)}}function $d(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?$d(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Bd(){for(var e=window,n=pa();n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=pa(e.document)}return n}function Tl(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function Pg(e){var n=Bd(),t=e.focusedElem,r=e.selectionRange;if(n!==t&&t&&t.ownerDocument&&$d(t.ownerDocument.documentElement,t)){if(r!==null&&Tl(t)){if(n=r.start,e=r.end,e===void 0&&(e=n),"selectionStart"in t)t.selectionStart=n,t.selectionEnd=Math.min(e,t.value.length);else if(e=(n=t.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var i=t.textContent.length,a=Math.min(r.start,i);r=r.end===void 0?a:Math.min(r.end,i),!e.extend&&a>r&&(i=r,r=a,a=i),i=Ou(t,a);var o=Ou(t,r);i&&o&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(n=n.createRange(),n.setStart(i.node,i.offset),e.removeAllRanges(),a>r?(e.addRange(n),e.extend(o.node,o.offset)):(n.setEnd(o.node,o.offset),e.addRange(n)))}}for(n=[],e=t;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<n.length;t++)e=n[t],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Mg=Kn&&"documentMode"in document&&11>=document.documentMode,qt=null,Es=null,qr=null,_s=!1;function ju(e,n,t){var r=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;_s||qt==null||qt!==pa(r)||(r=qt,"selectionStart"in r&&Tl(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),qr&&hi(qr,r)||(qr=r,r=Ea(Es,"onSelect"),0<r.length&&(n=new ml("onSelect","select",null,n,t),e.push({event:n,listeners:r}),n.target=qt)))}function Hi(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var Zt={animationend:Hi("Animation","AnimationEnd"),animationiteration:Hi("Animation","AnimationIteration"),animationstart:Hi("Animation","AnimationStart"),transitionend:Hi("Transition","TransitionEnd")},Do={},Hd={};Kn&&(Hd=document.createElement("div").style,"AnimationEvent"in window||(delete Zt.animationend.animation,delete Zt.animationiteration.animation,delete Zt.animationstart.animation),"TransitionEvent"in window||delete Zt.transitionend.transition);function Ja(e){if(Do[e])return Do[e];if(!Zt[e])return e;var n=Zt[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in Hd)return Do[e]=n[t];return e}var Vd=Ja("animationend"),Wd=Ja("animationiteration"),Yd=Ja("animationstart"),Kd=Ja("transitionend"),Jd=new Map,Uu="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function kt(e,n){Jd.set(e,n),Bt(n,[e])}for(var Io=0;Io<Uu.length;Io++){var Lo=Uu[Io],Og=Lo.toLowerCase(),jg=Lo[0].toUpperCase()+Lo.slice(1);kt(Og,"on"+jg)}kt(Vd,"onAnimationEnd");kt(Wd,"onAnimationIteration");kt(Yd,"onAnimationStart");kt("dblclick","onDoubleClick");kt("focusin","onFocus");kt("focusout","onBlur");kt(Kd,"onTransitionEnd");gr("onMouseEnter",["mouseout","mouseover"]);gr("onMouseLeave",["mouseout","mouseover"]);gr("onPointerEnter",["pointerout","pointerover"]);gr("onPointerLeave",["pointerout","pointerover"]);Bt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Bt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Bt("onBeforeInput",["compositionend","keypress","textInput","paste"]);Bt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Bt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Bt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Hr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ug=new Set("cancel close invalid load scroll toggle".split(" ").concat(Hr));function Fu(e,n,t){var r=e.type||"unknown-event";e.currentTarget=t,Oh(r,n,void 0,e),e.currentTarget=null}function Qd(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var r=e[t],i=r.event;r=r.listeners;e:{var a=void 0;if(n)for(var o=r.length-1;0<=o;o--){var s=r[o],l=s.instance,u=s.currentTarget;if(s=s.listener,l!==a&&i.isPropagationStopped())break e;Fu(i,s,u),a=l}else for(o=0;o<r.length;o++){if(s=r[o],l=s.instance,u=s.currentTarget,s=s.listener,l!==a&&i.isPropagationStopped())break e;Fu(i,s,u),a=l}}}if(ga)throw e=ms,ga=!1,ms=null,e}function ye(e,n){var t=n[bs];t===void 0&&(t=n[bs]=new Set);var r=e+"__bubble";t.has(r)||(Xd(n,e,2,!1),t.add(r))}function Co(e,n,t){var r=0;n&&(r|=4),Xd(t,e,r,n)}var Vi="_reactListening"+Math.random().toString(36).slice(2);function gi(e){if(!e[Vi]){e[Vi]=!0,id.forEach(function(t){t!=="selectionchange"&&(Ug.has(t)||Co(t,!1,e),Co(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Vi]||(n[Vi]=!0,Co("selectionchange",!1,n))}}function Xd(e,n,t,r){switch(Pd(n)){case 1:var i=qh;break;case 4:i=Zh;break;default:i=hl}t=i.bind(null,n,t,e),i=void 0,!gs||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(i=!0),r?i!==void 0?e.addEventListener(n,t,{capture:!0,passive:i}):e.addEventListener(n,t,!0):i!==void 0?e.addEventListener(n,t,{passive:i}):e.addEventListener(n,t,!1)}function Ro(e,n,t,r,i){var a=r;if(!(n&1)&&!(n&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===i||s.nodeType===8&&s.parentNode===i)break;if(o===4)for(o=r.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===i||l.nodeType===8&&l.parentNode===i))return;o=o.return}for(;s!==null;){if(o=Ct(s),o===null)return;if(l=o.tag,l===5||l===6){r=a=o;continue e}s=s.parentNode}}r=r.return}Ed(function(){var u=a,d=cl(t),f=[];e:{var p=Jd.get(e);if(p!==void 0){var m=ml,T=e;switch(e){case"keypress":if(aa(t)===0)break e;case"keydown":case"keyup":m=hg;break;case"focusin":T="focus",m=wo;break;case"focusout":T="blur",m=wo;break;case"beforeblur":case"afterblur":m=wo;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=Au;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=tg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=vg;break;case Vd:case Wd:case Yd:m=ag;break;case Kd:m=Tg;break;case"scroll":m=eg;break;case"wheel":m=_g;break;case"copy":case"cut":case"paste":m=sg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=Iu}var _=(n&4)!==0,A=!_&&e==="scroll",y=_?p!==null?p+"Capture":null:p;_=[];for(var g=u,h;g!==null;){h=g;var S=h.stateNode;if(h.tag===5&&S!==null&&(h=S,y!==null&&(S=ui(g,y),S!=null&&_.push(mi(g,S,h)))),A)break;g=g.return}0<_.length&&(p=new m(p,T,null,t,d),f.push({event:p,listeners:_}))}}if(!(n&7)){e:{if(p=e==="mouseover"||e==="pointerover",m=e==="mouseout"||e==="pointerout",p&&t!==ps&&(T=t.relatedTarget||t.fromElement)&&(Ct(T)||T[Jn]))break e;if((m||p)&&(p=d.window===d?d:(p=d.ownerDocument)?p.defaultView||p.parentWindow:window,m?(T=t.relatedTarget||t.toElement,m=u,T=T?Ct(T):null,T!==null&&(A=Ht(T),T!==A||T.tag!==5&&T.tag!==6)&&(T=null)):(m=null,T=u),m!==T)){if(_=Au,S="onMouseLeave",y="onMouseEnter",g="mouse",(e==="pointerout"||e==="pointerover")&&(_=Iu,S="onPointerLeave",y="onPointerEnter",g="pointer"),A=m==null?p:er(m),h=T==null?p:er(T),p=new _(S,g+"leave",m,t,d),p.target=A,p.relatedTarget=h,S=null,Ct(d)===u&&(_=new _(y,g+"enter",T,t,d),_.target=h,_.relatedTarget=A,S=_),A=S,m&&T)n:{for(_=m,y=T,g=0,h=_;h;h=Yt(h))g++;for(h=0,S=y;S;S=Yt(S))h++;for(;0<g-h;)_=Yt(_),g--;for(;0<h-g;)y=Yt(y),h--;for(;g--;){if(_===y||y!==null&&_===y.alternate)break n;_=Yt(_),y=Yt(y)}_=null}else _=null;m!==null&&zu(f,p,m,_,!1),T!==null&&A!==null&&zu(f,A,T,_,!0)}}e:{if(p=u?er(u):window,m=p.nodeName&&p.nodeName.toLowerCase(),m==="select"||m==="input"&&p.type==="file")var x=Dg;else if(Ru(p))if(zd)x=Rg;else{x=Lg;var b=Ig}else(m=p.nodeName)&&m.toLowerCase()==="input"&&(p.type==="checkbox"||p.type==="radio")&&(x=Cg);if(x&&(x=x(e,u))){Fd(f,x,t,d);break e}b&&b(e,p,u),e==="focusout"&&(b=p._wrapperState)&&b.controlled&&p.type==="number"&&ls(p,"number",p.value)}switch(b=u?er(u):window,e){case"focusin":(Ru(b)||b.contentEditable==="true")&&(qt=b,Es=u,qr=null);break;case"focusout":qr=Es=qt=null;break;case"mousedown":_s=!0;break;case"contextmenu":case"mouseup":case"dragend":_s=!1,ju(f,t,d);break;case"selectionchange":if(Mg)break;case"keydown":case"keyup":ju(f,t,d)}var D;if(yl)e:{switch(e){case"compositionstart":var C="onCompositionStart";break e;case"compositionend":C="onCompositionEnd";break e;case"compositionupdate":C="onCompositionUpdate";break e}C=void 0}else Xt?jd(e,t)&&(C="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(C="onCompositionStart");C&&(Od&&t.locale!=="ko"&&(Xt||C!=="onCompositionStart"?C==="onCompositionEnd"&&Xt&&(D=Md()):(ut=d,gl="value"in ut?ut.value:ut.textContent,Xt=!0)),b=Ea(u,C),0<b.length&&(C=new Du(C,e,null,t,d),f.push({event:C,listeners:b}),D?C.data=D:(D=Ud(t),D!==null&&(C.data=D)))),(D=xg?Sg(e,t):wg(e,t))&&(u=Ea(u,"onBeforeInput"),0<u.length&&(d=new Du("onBeforeInput","beforeinput",null,t,d),f.push({event:d,listeners:u}),d.data=D))}Qd(f,n)})}function mi(e,n,t){return{instance:e,listener:n,currentTarget:t}}function Ea(e,n){for(var t=n+"Capture",r=[];e!==null;){var i=e,a=i.stateNode;i.tag===5&&a!==null&&(i=a,a=ui(e,t),a!=null&&r.unshift(mi(e,a,i)),a=ui(e,n),a!=null&&r.push(mi(e,a,i))),e=e.return}return r}function Yt(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function zu(e,n,t,r,i){for(var a=n._reactName,o=[];t!==null&&t!==r;){var s=t,l=s.alternate,u=s.stateNode;if(l!==null&&l===r)break;s.tag===5&&u!==null&&(s=u,i?(l=ui(t,a),l!=null&&o.unshift(mi(t,l,s))):i||(l=ui(t,a),l!=null&&o.push(mi(t,l,s)))),t=t.return}o.length!==0&&e.push({event:n,listeners:o})}var Fg=/\r\n?/g,zg=/\u0000|\uFFFD/g;function Gu(e){return(typeof e=="string"?e:""+e).replace(Fg,`
`).replace(zg,"")}function Wi(e,n,t){if(n=Gu(n),Gu(e)!==n&&t)throw Error(B(425))}function _a(){}var ks=null,xs=null;function Ss(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var ws=typeof setTimeout=="function"?setTimeout:void 0,Gg=typeof clearTimeout=="function"?clearTimeout:void 0,$u=typeof Promise=="function"?Promise:void 0,$g=typeof queueMicrotask=="function"?queueMicrotask:typeof $u<"u"?function(e){return $u.resolve(null).then(e).catch(Bg)}:ws;function Bg(e){setTimeout(function(){throw e})}function No(e,n){var t=n,r=0;do{var i=t.nextSibling;if(e.removeChild(t),i&&i.nodeType===8)if(t=i.data,t==="/$"){if(r===0){e.removeChild(i),fi(n);return}r--}else t!=="$"&&t!=="$?"&&t!=="$!"||r++;t=i}while(t);fi(n)}function ht(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function Bu(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"){if(n===0)return e;n--}else t==="/$"&&n++}e=e.previousSibling}return null}var br=Math.random().toString(36).slice(2),Pn="__reactFiber$"+br,vi="__reactProps$"+br,Jn="__reactContainer$"+br,bs="__reactEvents$"+br,Hg="__reactListeners$"+br,Vg="__reactHandles$"+br;function Ct(e){var n=e[Pn];if(n)return n;for(var t=e.parentNode;t;){if(n=t[Jn]||t[Pn]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=Bu(e);e!==null;){if(t=e[Pn])return t;e=Bu(e)}return n}e=t,t=e.parentNode}return null}function Ii(e){return e=e[Pn]||e[Jn],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function er(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(B(33))}function Qa(e){return e[vi]||null}var As=[],nr=-1;function xt(e){return{current:e}}function Ee(e){0>nr||(e.current=As[nr],As[nr]=null,nr--)}function he(e,n){nr++,As[nr]=e.current,e.current=n}var _t={},Ve=xt(_t),nn=xt(!1),jt=_t;function mr(e,n){var t=e.type.contextTypes;if(!t)return _t;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===n)return r.__reactInternalMemoizedMaskedChildContext;var i={},a;for(a in t)i[a]=n[a];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=i),i}function tn(e){return e=e.childContextTypes,e!=null}function ka(){Ee(nn),Ee(Ve)}function Hu(e,n,t){if(Ve.current!==_t)throw Error(B(168));he(Ve,n),he(nn,t)}function qd(e,n,t){var r=e.stateNode;if(n=n.childContextTypes,typeof r.getChildContext!="function")return t;r=r.getChildContext();for(var i in r)if(!(i in n))throw Error(B(108,Ih(e)||"Unknown",i));return we({},t,r)}function xa(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||_t,jt=Ve.current,he(Ve,e),he(nn,nn.current),!0}function Vu(e,n,t){var r=e.stateNode;if(!r)throw Error(B(169));t?(e=qd(e,n,jt),r.__reactInternalMemoizedMergedChildContext=e,Ee(nn),Ee(Ve),he(Ve,e)):Ee(nn),he(nn,t)}var Bn=null,Xa=!1,Po=!1;function Zd(e){Bn===null?Bn=[e]:Bn.push(e)}function Wg(e){Xa=!0,Zd(e)}function St(){if(!Po&&Bn!==null){Po=!0;var e=0,n=ce;try{var t=Bn;for(ce=1;e<t.length;e++){var r=t[e];do r=r(!0);while(r!==null)}Bn=null,Xa=!1}catch(i){throw Bn!==null&&(Bn=Bn.slice(e+1)),Sd(dl,St),i}finally{ce=n,Po=!1}}return null}var tr=[],rr=0,Sa=null,wa=0,gn=[],mn=0,Ut=null,Hn=1,Vn="";function It(e,n){tr[rr++]=wa,tr[rr++]=Sa,Sa=e,wa=n}function ef(e,n,t){gn[mn++]=Hn,gn[mn++]=Vn,gn[mn++]=Ut,Ut=e;var r=Hn;e=Vn;var i=32-bn(r)-1;r&=~(1<<i),t+=1;var a=32-bn(n)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Hn=1<<32-bn(n)+i|t<<i|r,Vn=a+e}else Hn=1<<a|t<<i|r,Vn=e}function El(e){e.return!==null&&(It(e,1),ef(e,1,0))}function _l(e){for(;e===Sa;)Sa=tr[--rr],tr[rr]=null,wa=tr[--rr],tr[rr]=null;for(;e===Ut;)Ut=gn[--mn],gn[mn]=null,Vn=gn[--mn],gn[mn]=null,Hn=gn[--mn],gn[mn]=null}var dn=null,un=null,ke=!1,wn=null;function nf(e,n){var t=vn(5,null,null,0);t.elementType="DELETED",t.stateNode=n,t.return=e,n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)}function Wu(e,n){switch(e.tag){case 5:var t=e.type;return n=n.nodeType!==1||t.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,dn=e,un=ht(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,dn=e,un=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(t=Ut!==null?{id:Hn,overflow:Vn}:null,e.memoizedState={dehydrated:n,treeContext:t,retryLane:1073741824},t=vn(18,null,null,0),t.stateNode=n,t.return=e,e.child=t,dn=e,un=null,!0):!1;default:return!1}}function Ds(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Is(e){if(ke){var n=un;if(n){var t=n;if(!Wu(e,n)){if(Ds(e))throw Error(B(418));n=ht(t.nextSibling);var r=dn;n&&Wu(e,n)?nf(r,t):(e.flags=e.flags&-4097|2,ke=!1,dn=e)}}else{if(Ds(e))throw Error(B(418));e.flags=e.flags&-4097|2,ke=!1,dn=e}}}function Yu(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;dn=e}function Yi(e){if(e!==dn)return!1;if(!ke)return Yu(e),ke=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!Ss(e.type,e.memoizedProps)),n&&(n=un)){if(Ds(e))throw tf(),Error(B(418));for(;n;)nf(e,n),n=ht(n.nextSibling)}if(Yu(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(B(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"){if(n===0){un=ht(e.nextSibling);break e}n--}else t!=="$"&&t!=="$!"&&t!=="$?"||n++}e=e.nextSibling}un=null}}else un=dn?ht(e.stateNode.nextSibling):null;return!0}function tf(){for(var e=un;e;)e=ht(e.nextSibling)}function vr(){un=dn=null,ke=!1}function kl(e){wn===null?wn=[e]:wn.push(e)}var Yg=Zn.ReactCurrentBatchConfig;function xn(e,n){if(e&&e.defaultProps){n=we({},n),e=e.defaultProps;for(var t in e)n[t]===void 0&&(n[t]=e[t]);return n}return n}var ba=xt(null),Aa=null,ir=null,xl=null;function Sl(){xl=ir=Aa=null}function wl(e){var n=ba.current;Ee(ba),e._currentValue=n}function Ls(e,n,t){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===t)break;e=e.return}}function pr(e,n){Aa=e,xl=ir=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&n&&(en=!0),e.firstContext=null)}function Tn(e){var n=e._currentValue;if(xl!==e)if(e={context:e,memoizedValue:n,next:null},ir===null){if(Aa===null)throw Error(B(308));ir=e,Aa.dependencies={lanes:0,firstContext:e}}else ir=ir.next=e;return n}var Rt=null;function bl(e){Rt===null?Rt=[e]:Rt.push(e)}function rf(e,n,t,r){var i=n.interleaved;return i===null?(t.next=t,bl(n)):(t.next=i.next,i.next=t),n.interleaved=t,Qn(e,r)}function Qn(e,n){e.lanes|=n;var t=e.alternate;for(t!==null&&(t.lanes|=n),t=e,e=e.return;e!==null;)e.childLanes|=n,t=e.alternate,t!==null&&(t.childLanes|=n),t=e,e=e.return;return t.tag===3?t.stateNode:null}var at=!1;function Al(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function af(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Yn(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function gt(e,n,t){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,le&2){var i=r.pending;return i===null?n.next=n:(n.next=i.next,i.next=n),r.pending=n,Qn(e,t)}return i=r.interleaved,i===null?(n.next=n,bl(r)):(n.next=i.next,i.next=n),r.interleaved=n,Qn(e,t)}function oa(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194240)!==0)){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,fl(e,t)}}function Ku(e,n){var t=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,t===r)){var i=null,a=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};a===null?i=a=o:a=a.next=o,t=t.next}while(t!==null);a===null?i=a=n:a=a.next=n}else i=a=n;t={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,effects:r.effects},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}function Da(e,n,t,r){var i=e.updateQueue;at=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var l=s,u=l.next;l.next=null,o===null?a=u:o.next=u,o=l;var d=e.alternate;d!==null&&(d=d.updateQueue,s=d.lastBaseUpdate,s!==o&&(s===null?d.firstBaseUpdate=u:s.next=u,d.lastBaseUpdate=l))}if(a!==null){var f=i.baseState;o=0,d=u=l=null,s=a;do{var p=s.lane,m=s.eventTime;if((r&p)===p){d!==null&&(d=d.next={eventTime:m,lane:0,tag:s.tag,payload:s.payload,callback:s.callback,next:null});e:{var T=e,_=s;switch(p=n,m=t,_.tag){case 1:if(T=_.payload,typeof T=="function"){f=T.call(m,f,p);break e}f=T;break e;case 3:T.flags=T.flags&-65537|128;case 0:if(T=_.payload,p=typeof T=="function"?T.call(m,f,p):T,p==null)break e;f=we({},f,p);break e;case 2:at=!0}}s.callback!==null&&s.lane!==0&&(e.flags|=64,p=i.effects,p===null?i.effects=[s]:p.push(s))}else m={eventTime:m,lane:p,tag:s.tag,payload:s.payload,callback:s.callback,next:null},d===null?(u=d=m,l=f):d=d.next=m,o|=p;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);if(d===null&&(l=f),i.baseState=l,i.firstBaseUpdate=u,i.lastBaseUpdate=d,n=i.shared.interleaved,n!==null){i=n;do o|=i.lane,i=i.next;while(i!==n)}else a===null&&(i.shared.lanes=0);zt|=o,e.lanes=o,e.memoizedState=f}}function Ju(e,n,t){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var r=e[n],i=r.callback;if(i!==null){if(r.callback=null,r=t,typeof i!="function")throw Error(B(191,i));i.call(r)}}}var of=new rd.Component().refs;function Cs(e,n,t,r){n=e.memoizedState,t=t(r,n),t=t==null?n:we({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var qa={isMounted:function(e){return(e=e._reactInternals)?Ht(e)===e:!1},enqueueSetState:function(e,n,t){e=e._reactInternals;var r=Je(),i=vt(e),a=Yn(r,i);a.payload=n,t!=null&&(a.callback=t),n=gt(e,a,i),n!==null&&(An(n,e,i,r),oa(n,e,i))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var r=Je(),i=vt(e),a=Yn(r,i);a.tag=1,a.payload=n,t!=null&&(a.callback=t),n=gt(e,a,i),n!==null&&(An(n,e,i,r),oa(n,e,i))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=Je(),r=vt(e),i=Yn(t,r);i.tag=2,n!=null&&(i.callback=n),n=gt(e,i,r),n!==null&&(An(n,e,r,t),oa(n,e,r))}};function Qu(e,n,t,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,a,o):n.prototype&&n.prototype.isPureReactComponent?!hi(t,r)||!hi(i,a):!0}function sf(e,n,t){var r=!1,i=_t,a=n.contextType;return typeof a=="object"&&a!==null?a=Tn(a):(i=tn(n)?jt:Ve.current,r=n.contextTypes,a=(r=r!=null)?mr(e,i):_t),n=new n(t,a),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=qa,e.stateNode=n,n._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=a),n}function Xu(e,n,t,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,r),n.state!==e&&qa.enqueueReplaceState(n,n.state,null)}function Rs(e,n,t,r){var i=e.stateNode;i.props=t,i.state=e.memoizedState,i.refs=of,Al(e);var a=n.contextType;typeof a=="object"&&a!==null?i.context=Tn(a):(a=tn(n)?jt:Ve.current,i.context=mr(e,a)),i.state=e.memoizedState,a=n.getDerivedStateFromProps,typeof a=="function"&&(Cs(e,n,a,t),i.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(n=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),n!==i.state&&qa.enqueueReplaceState(i,i.state,null),Da(e,t,i,r),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308)}function Or(e,n,t){if(e=t.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(B(309));var r=t.stateNode}if(!r)throw Error(B(147,e));var i=r,a=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===a?n.ref:(n=function(o){var s=i.refs;s===of&&(s=i.refs={}),o===null?delete s[a]:s[a]=o},n._stringRef=a,n)}if(typeof e!="string")throw Error(B(284));if(!t._owner)throw Error(B(290,e))}return e}function Ki(e,n){throw e=Object.prototype.toString.call(n),Error(B(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function qu(e){var n=e._init;return n(e._payload)}function lf(e){function n(y,g){if(e){var h=y.deletions;h===null?(y.deletions=[g],y.flags|=16):h.push(g)}}function t(y,g){if(!e)return null;for(;g!==null;)n(y,g),g=g.sibling;return null}function r(y,g){for(y=new Map;g!==null;)g.key!==null?y.set(g.key,g):y.set(g.index,g),g=g.sibling;return y}function i(y,g){return y=yt(y,g),y.index=0,y.sibling=null,y}function a(y,g,h){return y.index=h,e?(h=y.alternate,h!==null?(h=h.index,h<g?(y.flags|=2,g):h):(y.flags|=2,g)):(y.flags|=1048576,g)}function o(y){return e&&y.alternate===null&&(y.flags|=2),y}function s(y,g,h,S){return g===null||g.tag!==6?(g=Go(h,y.mode,S),g.return=y,g):(g=i(g,h),g.return=y,g)}function l(y,g,h,S){var x=h.type;return x===Qt?d(y,g,h.props.children,S,h.key):g!==null&&(g.elementType===x||typeof x=="object"&&x!==null&&x.$$typeof===it&&qu(x)===g.type)?(S=i(g,h.props),S.ref=Or(y,g,h),S.return=y,S):(S=fa(h.type,h.key,h.props,null,y.mode,S),S.ref=Or(y,g,h),S.return=y,S)}function u(y,g,h,S){return g===null||g.tag!==4||g.stateNode.containerInfo!==h.containerInfo||g.stateNode.implementation!==h.implementation?(g=$o(h,y.mode,S),g.return=y,g):(g=i(g,h.children||[]),g.return=y,g)}function d(y,g,h,S,x){return g===null||g.tag!==7?(g=Mt(h,y.mode,S,x),g.return=y,g):(g=i(g,h),g.return=y,g)}function f(y,g,h){if(typeof g=="string"&&g!==""||typeof g=="number")return g=Go(""+g,y.mode,h),g.return=y,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case ji:return h=fa(g.type,g.key,g.props,null,y.mode,h),h.ref=Or(y,null,g),h.return=y,h;case Jt:return g=$o(g,y.mode,h),g.return=y,g;case it:var S=g._init;return f(y,S(g._payload),h)}if($r(g)||Cr(g))return g=Mt(g,y.mode,h,null),g.return=y,g;Ki(y,g)}return null}function p(y,g,h,S){var x=g!==null?g.key:null;if(typeof h=="string"&&h!==""||typeof h=="number")return x!==null?null:s(y,g,""+h,S);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case ji:return h.key===x?l(y,g,h,S):null;case Jt:return h.key===x?u(y,g,h,S):null;case it:return x=h._init,p(y,g,x(h._payload),S)}if($r(h)||Cr(h))return x!==null?null:d(y,g,h,S,null);Ki(y,h)}return null}function m(y,g,h,S,x){if(typeof S=="string"&&S!==""||typeof S=="number")return y=y.get(h)||null,s(g,y,""+S,x);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case ji:return y=y.get(S.key===null?h:S.key)||null,l(g,y,S,x);case Jt:return y=y.get(S.key===null?h:S.key)||null,u(g,y,S,x);case it:var b=S._init;return m(y,g,h,b(S._payload),x)}if($r(S)||Cr(S))return y=y.get(h)||null,d(g,y,S,x,null);Ki(g,S)}return null}function T(y,g,h,S){for(var x=null,b=null,D=g,C=g=0,$=null;D!==null&&C<h.length;C++){D.index>C?($=D,D=null):$=D.sibling;var N=p(y,D,h[C],S);if(N===null){D===null&&(D=$);break}e&&D&&N.alternate===null&&n(y,D),g=a(N,g,C),b===null?x=N:b.sibling=N,b=N,D=$}if(C===h.length)return t(y,D),ke&&It(y,C),x;if(D===null){for(;C<h.length;C++)D=f(y,h[C],S),D!==null&&(g=a(D,g,C),b===null?x=D:b.sibling=D,b=D);return ke&&It(y,C),x}for(D=r(y,D);C<h.length;C++)$=m(D,y,C,h[C],S),$!==null&&(e&&$.alternate!==null&&D.delete($.key===null?C:$.key),g=a($,g,C),b===null?x=$:b.sibling=$,b=$);return e&&D.forEach(function(F){return n(y,F)}),ke&&It(y,C),x}function _(y,g,h,S){var x=Cr(h);if(typeof x!="function")throw Error(B(150));if(h=x.call(h),h==null)throw Error(B(151));for(var b=x=null,D=g,C=g=0,$=null,N=h.next();D!==null&&!N.done;C++,N=h.next()){D.index>C?($=D,D=null):$=D.sibling;var F=p(y,D,N.value,S);if(F===null){D===null&&(D=$);break}e&&D&&F.alternate===null&&n(y,D),g=a(F,g,C),b===null?x=F:b.sibling=F,b=F,D=$}if(N.done)return t(y,D),ke&&It(y,C),x;if(D===null){for(;!N.done;C++,N=h.next())N=f(y,N.value,S),N!==null&&(g=a(N,g,C),b===null?x=N:b.sibling=N,b=N);return ke&&It(y,C),x}for(D=r(y,D);!N.done;C++,N=h.next())N=m(D,y,C,N.value,S),N!==null&&(e&&N.alternate!==null&&D.delete(N.key===null?C:N.key),g=a(N,g,C),b===null?x=N:b.sibling=N,b=N);return e&&D.forEach(function(G){return n(y,G)}),ke&&It(y,C),x}function A(y,g,h,S){if(typeof h=="object"&&h!==null&&h.type===Qt&&h.key===null&&(h=h.props.children),typeof h=="object"&&h!==null){switch(h.$$typeof){case ji:e:{for(var x=h.key,b=g;b!==null;){if(b.key===x){if(x=h.type,x===Qt){if(b.tag===7){t(y,b.sibling),g=i(b,h.props.children),g.return=y,y=g;break e}}else if(b.elementType===x||typeof x=="object"&&x!==null&&x.$$typeof===it&&qu(x)===b.type){t(y,b.sibling),g=i(b,h.props),g.ref=Or(y,b,h),g.return=y,y=g;break e}t(y,b);break}else n(y,b);b=b.sibling}h.type===Qt?(g=Mt(h.props.children,y.mode,S,h.key),g.return=y,y=g):(S=fa(h.type,h.key,h.props,null,y.mode,S),S.ref=Or(y,g,h),S.return=y,y=S)}return o(y);case Jt:e:{for(b=h.key;g!==null;){if(g.key===b)if(g.tag===4&&g.stateNode.containerInfo===h.containerInfo&&g.stateNode.implementation===h.implementation){t(y,g.sibling),g=i(g,h.children||[]),g.return=y,y=g;break e}else{t(y,g);break}else n(y,g);g=g.sibling}g=$o(h,y.mode,S),g.return=y,y=g}return o(y);case it:return b=h._init,A(y,g,b(h._payload),S)}if($r(h))return T(y,g,h,S);if(Cr(h))return _(y,g,h,S);Ki(y,h)}return typeof h=="string"&&h!==""||typeof h=="number"?(h=""+h,g!==null&&g.tag===6?(t(y,g.sibling),g=i(g,h),g.return=y,y=g):(t(y,g),g=Go(h,y.mode,S),g.return=y,y=g),o(y)):t(y,g)}return A}var yr=lf(!0),uf=lf(!1),Li={},On=xt(Li),yi=xt(Li),Ti=xt(Li);function Nt(e){if(e===Li)throw Error(B(174));return e}function Dl(e,n){switch(he(Ti,n),he(yi,e),he(On,Li),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:cs(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=cs(n,e)}Ee(On),he(On,n)}function Tr(){Ee(On),Ee(yi),Ee(Ti)}function cf(e){Nt(Ti.current);var n=Nt(On.current),t=cs(n,e.type);n!==t&&(he(yi,e),he(On,t))}function Il(e){yi.current===e&&(Ee(On),Ee(yi))}var xe=xt(0);function Ia(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if(n.flags&128)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Mo=[];function Ll(){for(var e=0;e<Mo.length;e++)Mo[e]._workInProgressVersionPrimary=null;Mo.length=0}var sa=Zn.ReactCurrentDispatcher,Oo=Zn.ReactCurrentBatchConfig,Ft=0,Se=null,Re=null,Oe=null,La=!1,Zr=!1,Ei=0,Kg=0;function $e(){throw Error(B(321))}function Cl(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!Dn(e[t],n[t]))return!1;return!0}function Rl(e,n,t,r,i,a){if(Ft=a,Se=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,sa.current=e===null||e.memoizedState===null?qg:Zg,e=t(r,i),Zr){a=0;do{if(Zr=!1,Ei=0,25<=a)throw Error(B(301));a+=1,Oe=Re=null,n.updateQueue=null,sa.current=em,e=t(r,i)}while(Zr)}if(sa.current=Ca,n=Re!==null&&Re.next!==null,Ft=0,Oe=Re=Se=null,La=!1,n)throw Error(B(300));return e}function Nl(){var e=Ei!==0;return Ei=0,e}function Rn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Oe===null?Se.memoizedState=Oe=e:Oe=Oe.next=e,Oe}function En(){if(Re===null){var e=Se.alternate;e=e!==null?e.memoizedState:null}else e=Re.next;var n=Oe===null?Se.memoizedState:Oe.next;if(n!==null)Oe=n,Re=e;else{if(e===null)throw Error(B(310));Re=e,e={memoizedState:Re.memoizedState,baseState:Re.baseState,baseQueue:Re.baseQueue,queue:Re.queue,next:null},Oe===null?Se.memoizedState=Oe=e:Oe=Oe.next=e}return Oe}function _i(e,n){return typeof n=="function"?n(e):n}function jo(e){var n=En(),t=n.queue;if(t===null)throw Error(B(311));t.lastRenderedReducer=e;var r=Re,i=r.baseQueue,a=t.pending;if(a!==null){if(i!==null){var o=i.next;i.next=a.next,a.next=o}r.baseQueue=i=a,t.pending=null}if(i!==null){a=i.next,r=r.baseState;var s=o=null,l=null,u=a;do{var d=u.lane;if((Ft&d)===d)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),r=u.hasEagerState?u.eagerState:e(r,u.action);else{var f={lane:d,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(s=l=f,o=r):l=l.next=f,Se.lanes|=d,zt|=d}u=u.next}while(u!==null&&u!==a);l===null?o=r:l.next=s,Dn(r,n.memoizedState)||(en=!0),n.memoizedState=r,n.baseState=o,n.baseQueue=l,t.lastRenderedState=r}if(e=t.interleaved,e!==null){i=e;do a=i.lane,Se.lanes|=a,zt|=a,i=i.next;while(i!==e)}else i===null&&(t.lanes=0);return[n.memoizedState,t.dispatch]}function Uo(e){var n=En(),t=n.queue;if(t===null)throw Error(B(311));t.lastRenderedReducer=e;var r=t.dispatch,i=t.pending,a=n.memoizedState;if(i!==null){t.pending=null;var o=i=i.next;do a=e(a,o.action),o=o.next;while(o!==i);Dn(a,n.memoizedState)||(en=!0),n.memoizedState=a,n.baseQueue===null&&(n.baseState=a),t.lastRenderedState=a}return[a,r]}function df(){}function ff(e,n){var t=Se,r=En(),i=n(),a=!Dn(r.memoizedState,i);if(a&&(r.memoizedState=i,en=!0),r=r.queue,Pl(gf.bind(null,t,r,e),[e]),r.getSnapshot!==n||a||Oe!==null&&Oe.memoizedState.tag&1){if(t.flags|=2048,ki(9,hf.bind(null,t,r,i,n),void 0,null),je===null)throw Error(B(349));Ft&30||pf(t,n,i)}return i}function pf(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=Se.updateQueue,n===null?(n={lastEffect:null,stores:null},Se.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function hf(e,n,t,r){n.value=t,n.getSnapshot=r,mf(n)&&vf(e)}function gf(e,n,t){return t(function(){mf(n)&&vf(e)})}function mf(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!Dn(e,t)}catch{return!0}}function vf(e){var n=Qn(e,1);n!==null&&An(n,e,1,-1)}function Zu(e){var n=Rn();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:_i,lastRenderedState:e},n.queue=e,e=e.dispatch=Xg.bind(null,Se,e),[n.memoizedState,e]}function ki(e,n,t,r){return e={tag:e,create:n,destroy:t,deps:r,next:null},n=Se.updateQueue,n===null?(n={lastEffect:null,stores:null},Se.updateQueue=n,n.lastEffect=e.next=e):(t=n.lastEffect,t===null?n.lastEffect=e.next=e:(r=t.next,t.next=e,e.next=r,n.lastEffect=e)),e}function yf(){return En().memoizedState}function la(e,n,t,r){var i=Rn();Se.flags|=e,i.memoizedState=ki(1|n,t,void 0,r===void 0?null:r)}function Za(e,n,t,r){var i=En();r=r===void 0?null:r;var a=void 0;if(Re!==null){var o=Re.memoizedState;if(a=o.destroy,r!==null&&Cl(r,o.deps)){i.memoizedState=ki(n,t,a,r);return}}Se.flags|=e,i.memoizedState=ki(1|n,t,a,r)}function ec(e,n){return la(8390656,8,e,n)}function Pl(e,n){return Za(2048,8,e,n)}function Tf(e,n){return Za(4,2,e,n)}function Ef(e,n){return Za(4,4,e,n)}function _f(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function kf(e,n,t){return t=t!=null?t.concat([e]):null,Za(4,4,_f.bind(null,n,e),t)}function Ml(){}function xf(e,n){var t=En();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&Cl(n,r[1])?r[0]:(t.memoizedState=[e,n],e)}function Sf(e,n){var t=En();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&Cl(n,r[1])?r[0]:(e=e(),t.memoizedState=[e,n],e)}function wf(e,n,t){return Ft&21?(Dn(t,n)||(t=Ad(),Se.lanes|=t,zt|=t,e.baseState=!0),n):(e.baseState&&(e.baseState=!1,en=!0),e.memoizedState=t)}function Jg(e,n){var t=ce;ce=t!==0&&4>t?t:4,e(!0);var r=Oo.transition;Oo.transition={};try{e(!1),n()}finally{ce=t,Oo.transition=r}}function bf(){return En().memoizedState}function Qg(e,n,t){var r=vt(e);if(t={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null},Af(e))Df(n,t);else if(t=rf(e,n,t,r),t!==null){var i=Je();An(t,e,r,i),If(t,n,r)}}function Xg(e,n,t){var r=vt(e),i={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null};if(Af(e))Df(n,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=n.lastRenderedReducer,a!==null))try{var o=n.lastRenderedState,s=a(o,t);if(i.hasEagerState=!0,i.eagerState=s,Dn(s,o)){var l=n.interleaved;l===null?(i.next=i,bl(n)):(i.next=l.next,l.next=i),n.interleaved=i;return}}catch{}finally{}t=rf(e,n,i,r),t!==null&&(i=Je(),An(t,e,r,i),If(t,n,r))}}function Af(e){var n=e.alternate;return e===Se||n!==null&&n===Se}function Df(e,n){Zr=La=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function If(e,n,t){if(t&4194240){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,fl(e,t)}}var Ca={readContext:Tn,useCallback:$e,useContext:$e,useEffect:$e,useImperativeHandle:$e,useInsertionEffect:$e,useLayoutEffect:$e,useMemo:$e,useReducer:$e,useRef:$e,useState:$e,useDebugValue:$e,useDeferredValue:$e,useTransition:$e,useMutableSource:$e,useSyncExternalStore:$e,useId:$e,unstable_isNewReconciler:!1},qg={readContext:Tn,useCallback:function(e,n){return Rn().memoizedState=[e,n===void 0?null:n],e},useContext:Tn,useEffect:ec,useImperativeHandle:function(e,n,t){return t=t!=null?t.concat([e]):null,la(4194308,4,_f.bind(null,n,e),t)},useLayoutEffect:function(e,n){return la(4194308,4,e,n)},useInsertionEffect:function(e,n){return la(4,2,e,n)},useMemo:function(e,n){var t=Rn();return n=n===void 0?null:n,e=e(),t.memoizedState=[e,n],e},useReducer:function(e,n,t){var r=Rn();return n=t!==void 0?t(n):n,r.memoizedState=r.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},r.queue=e,e=e.dispatch=Qg.bind(null,Se,e),[r.memoizedState,e]},useRef:function(e){var n=Rn();return e={current:e},n.memoizedState=e},useState:Zu,useDebugValue:Ml,useDeferredValue:function(e){return Rn().memoizedState=e},useTransition:function(){var e=Zu(!1),n=e[0];return e=Jg.bind(null,e[1]),Rn().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,t){var r=Se,i=Rn();if(ke){if(t===void 0)throw Error(B(407));t=t()}else{if(t=n(),je===null)throw Error(B(349));Ft&30||pf(r,n,t)}i.memoizedState=t;var a={value:t,getSnapshot:n};return i.queue=a,ec(gf.bind(null,r,a,e),[e]),r.flags|=2048,ki(9,hf.bind(null,r,a,t,n),void 0,null),t},useId:function(){var e=Rn(),n=je.identifierPrefix;if(ke){var t=Vn,r=Hn;t=(r&~(1<<32-bn(r)-1)).toString(32)+t,n=":"+n+"R"+t,t=Ei++,0<t&&(n+="H"+t.toString(32)),n+=":"}else t=Kg++,n=":"+n+"r"+t.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},Zg={readContext:Tn,useCallback:xf,useContext:Tn,useEffect:Pl,useImperativeHandle:kf,useInsertionEffect:Tf,useLayoutEffect:Ef,useMemo:Sf,useReducer:jo,useRef:yf,useState:function(){return jo(_i)},useDebugValue:Ml,useDeferredValue:function(e){var n=En();return wf(n,Re.memoizedState,e)},useTransition:function(){var e=jo(_i)[0],n=En().memoizedState;return[e,n]},useMutableSource:df,useSyncExternalStore:ff,useId:bf,unstable_isNewReconciler:!1},em={readContext:Tn,useCallback:xf,useContext:Tn,useEffect:Pl,useImperativeHandle:kf,useInsertionEffect:Tf,useLayoutEffect:Ef,useMemo:Sf,useReducer:Uo,useRef:yf,useState:function(){return Uo(_i)},useDebugValue:Ml,useDeferredValue:function(e){var n=En();return Re===null?n.memoizedState=e:wf(n,Re.memoizedState,e)},useTransition:function(){var e=Uo(_i)[0],n=En().memoizedState;return[e,n]},useMutableSource:df,useSyncExternalStore:ff,useId:bf,unstable_isNewReconciler:!1};function Er(e,n){try{var t="",r=n;do t+=Dh(r),r=r.return;while(r);var i=t}catch(a){i=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:n,stack:i,digest:null}}function Fo(e,n,t){return{value:e,source:null,stack:t??null,digest:n??null}}function Ns(e,n){try{console.error(n.value)}catch(t){setTimeout(function(){throw t})}}var nm=typeof WeakMap=="function"?WeakMap:Map;function Lf(e,n,t){t=Yn(-1,t),t.tag=3,t.payload={element:null};var r=n.value;return t.callback=function(){Na||(Na=!0,Bs=r),Ns(e,n)},t}function Cf(e,n,t){t=Yn(-1,t),t.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var i=n.value;t.payload=function(){return r(i)},t.callback=function(){Ns(e,n)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(t.callback=function(){Ns(e,n),typeof r!="function"&&(mt===null?mt=new Set([this]):mt.add(this));var o=n.stack;this.componentDidCatch(n.value,{componentStack:o!==null?o:""})}),t}function nc(e,n,t){var r=e.pingCache;if(r===null){r=e.pingCache=new nm;var i=new Set;r.set(n,i)}else i=r.get(n),i===void 0&&(i=new Set,r.set(n,i));i.has(t)||(i.add(t),e=gm.bind(null,e,n,t),n.then(e,e))}function tc(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function rc(e,n,t,r,i){return e.mode&1?(e.flags|=65536,e.lanes=i,e):(e===n?e.flags|=65536:(e.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(n=Yn(-1,1),n.tag=2,gt(t,n,1))),t.lanes|=1),e)}var tm=Zn.ReactCurrentOwner,en=!1;function Ye(e,n,t,r){n.child=e===null?uf(n,null,t,r):yr(n,e.child,t,r)}function ic(e,n,t,r,i){t=t.render;var a=n.ref;return pr(n,i),r=Rl(e,n,t,r,a,i),t=Nl(),e!==null&&!en?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~i,Xn(e,n,i)):(ke&&t&&El(n),n.flags|=1,Ye(e,n,r,i),n.child)}function ac(e,n,t,r,i){if(e===null){var a=t.type;return typeof a=="function"&&!Bl(a)&&a.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(n.tag=15,n.type=a,Rf(e,n,a,r,i)):(e=fa(t.type,null,r,n,n.mode,i),e.ref=n.ref,e.return=n,n.child=e)}if(a=e.child,!(e.lanes&i)){var o=a.memoizedProps;if(t=t.compare,t=t!==null?t:hi,t(o,r)&&e.ref===n.ref)return Xn(e,n,i)}return n.flags|=1,e=yt(a,r),e.ref=n.ref,e.return=n,n.child=e}function Rf(e,n,t,r,i){if(e!==null){var a=e.memoizedProps;if(hi(a,r)&&e.ref===n.ref)if(en=!1,n.pendingProps=r=a,(e.lanes&i)!==0)e.flags&131072&&(en=!0);else return n.lanes=e.lanes,Xn(e,n,i)}return Ps(e,n,t,r,i)}function Nf(e,n,t){var r=n.pendingProps,i=r.children,a=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(n.mode&1))n.memoizedState={baseLanes:0,cachePool:null,transitions:null},he(or,sn),sn|=t;else{if(!(t&1073741824))return e=a!==null?a.baseLanes|t:t,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,he(or,sn),sn|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=a!==null?a.baseLanes:t,he(or,sn),sn|=r}else a!==null?(r=a.baseLanes|t,n.memoizedState=null):r=t,he(or,sn),sn|=r;return Ye(e,n,i,t),n.child}function Pf(e,n){var t=n.ref;(e===null&&t!==null||e!==null&&e.ref!==t)&&(n.flags|=512,n.flags|=2097152)}function Ps(e,n,t,r,i){var a=tn(t)?jt:Ve.current;return a=mr(n,a),pr(n,i),t=Rl(e,n,t,r,a,i),r=Nl(),e!==null&&!en?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~i,Xn(e,n,i)):(ke&&r&&El(n),n.flags|=1,Ye(e,n,t,i),n.child)}function oc(e,n,t,r,i){if(tn(t)){var a=!0;xa(n)}else a=!1;if(pr(n,i),n.stateNode===null)ua(e,n),sf(n,t,r),Rs(n,t,r,i),r=!0;else if(e===null){var o=n.stateNode,s=n.memoizedProps;o.props=s;var l=o.context,u=t.contextType;typeof u=="object"&&u!==null?u=Tn(u):(u=tn(t)?jt:Ve.current,u=mr(n,u));var d=t.getDerivedStateFromProps,f=typeof d=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(s!==r||l!==u)&&Xu(n,o,r,u),at=!1;var p=n.memoizedState;o.state=p,Da(n,r,o,i),l=n.memoizedState,s!==r||p!==l||nn.current||at?(typeof d=="function"&&(Cs(n,t,d,r),l=n.memoizedState),(s=at||Qu(n,t,s,r,p,l,u))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(n.flags|=4194308)):(typeof o.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=l),o.props=r,o.state=l,o.context=u,r=s):(typeof o.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{o=n.stateNode,af(e,n),s=n.memoizedProps,u=n.type===n.elementType?s:xn(n.type,s),o.props=u,f=n.pendingProps,p=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=Tn(l):(l=tn(t)?jt:Ve.current,l=mr(n,l));var m=t.getDerivedStateFromProps;(d=typeof m=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(s!==f||p!==l)&&Xu(n,o,r,l),at=!1,p=n.memoizedState,o.state=p,Da(n,r,o,i);var T=n.memoizedState;s!==f||p!==T||nn.current||at?(typeof m=="function"&&(Cs(n,t,m,r),T=n.memoizedState),(u=at||Qu(n,t,u,r,p,T,l)||!1)?(d||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,T,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,T,l)),typeof o.componentDidUpdate=="function"&&(n.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof o.componentDidUpdate!="function"||s===e.memoizedProps&&p===e.memoizedState||(n.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&p===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=T),o.props=r,o.state=T,o.context=l,r=u):(typeof o.componentDidUpdate!="function"||s===e.memoizedProps&&p===e.memoizedState||(n.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&p===e.memoizedState||(n.flags|=1024),r=!1)}return Ms(e,n,t,r,a,i)}function Ms(e,n,t,r,i,a){Pf(e,n);var o=(n.flags&128)!==0;if(!r&&!o)return i&&Vu(n,t,!1),Xn(e,n,a);r=n.stateNode,tm.current=n;var s=o&&typeof t.getDerivedStateFromError!="function"?null:r.render();return n.flags|=1,e!==null&&o?(n.child=yr(n,e.child,null,a),n.child=yr(n,null,s,a)):Ye(e,n,s,a),n.memoizedState=r.state,i&&Vu(n,t,!0),n.child}function Mf(e){var n=e.stateNode;n.pendingContext?Hu(e,n.pendingContext,n.pendingContext!==n.context):n.context&&Hu(e,n.context,!1),Dl(e,n.containerInfo)}function sc(e,n,t,r,i){return vr(),kl(i),n.flags|=256,Ye(e,n,t,r),n.child}var Os={dehydrated:null,treeContext:null,retryLane:0};function js(e){return{baseLanes:e,cachePool:null,transitions:null}}function Of(e,n,t){var r=n.pendingProps,i=xe.current,a=!1,o=(n.flags&128)!==0,s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:(i&2)!==0),s?(a=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),he(xe,i&1),e===null)return Is(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(n.mode&1?e.data==="$!"?n.lanes=8:n.lanes=1073741824:n.lanes=1,null):(o=r.children,e=r.fallback,a?(r=n.mode,a=n.child,o={mode:"hidden",children:o},!(r&1)&&a!==null?(a.childLanes=0,a.pendingProps=o):a=to(o,r,0,null),e=Mt(e,r,t,null),a.return=n,e.return=n,a.sibling=e,n.child=a,n.child.memoizedState=js(t),n.memoizedState=Os,e):Ol(n,o));if(i=e.memoizedState,i!==null&&(s=i.dehydrated,s!==null))return rm(e,n,o,r,s,i,t);if(a){a=r.fallback,o=n.mode,i=e.child,s=i.sibling;var l={mode:"hidden",children:r.children};return!(o&1)&&n.child!==i?(r=n.child,r.childLanes=0,r.pendingProps=l,n.deletions=null):(r=yt(i,l),r.subtreeFlags=i.subtreeFlags&14680064),s!==null?a=yt(s,a):(a=Mt(a,o,t,null),a.flags|=2),a.return=n,r.return=n,r.sibling=a,n.child=r,r=a,a=n.child,o=e.child.memoizedState,o=o===null?js(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},a.memoizedState=o,a.childLanes=e.childLanes&~t,n.memoizedState=Os,r}return a=e.child,e=a.sibling,r=yt(a,{mode:"visible",children:r.children}),!(n.mode&1)&&(r.lanes=t),r.return=n,r.sibling=null,e!==null&&(t=n.deletions,t===null?(n.deletions=[e],n.flags|=16):t.push(e)),n.child=r,n.memoizedState=null,r}function Ol(e,n){return n=to({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function Ji(e,n,t,r){return r!==null&&kl(r),yr(n,e.child,null,t),e=Ol(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function rm(e,n,t,r,i,a,o){if(t)return n.flags&256?(n.flags&=-257,r=Fo(Error(B(422))),Ji(e,n,o,r)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(a=r.fallback,i=n.mode,r=to({mode:"visible",children:r.children},i,0,null),a=Mt(a,i,o,null),a.flags|=2,r.return=n,a.return=n,r.sibling=a,n.child=r,n.mode&1&&yr(n,e.child,null,o),n.child.memoizedState=js(o),n.memoizedState=Os,a);if(!(n.mode&1))return Ji(e,n,o,null);if(i.data==="$!"){if(r=i.nextSibling&&i.nextSibling.dataset,r)var s=r.dgst;return r=s,a=Error(B(419)),r=Fo(a,r,void 0),Ji(e,n,o,r)}if(s=(o&e.childLanes)!==0,en||s){if(r=je,r!==null){switch(o&-o){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=i&(r.suspendedLanes|o)?0:i,i!==0&&i!==a.retryLane&&(a.retryLane=i,Qn(e,i),An(r,e,i,-1))}return $l(),r=Fo(Error(B(421))),Ji(e,n,o,r)}return i.data==="$?"?(n.flags|=128,n.child=e.child,n=mm.bind(null,e),i._reactRetry=n,null):(e=a.treeContext,un=ht(i.nextSibling),dn=n,ke=!0,wn=null,e!==null&&(gn[mn++]=Hn,gn[mn++]=Vn,gn[mn++]=Ut,Hn=e.id,Vn=e.overflow,Ut=n),n=Ol(n,r.children),n.flags|=4096,n)}function lc(e,n,t){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),Ls(e.return,n,t)}function zo(e,n,t,r,i){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:t,tailMode:i}:(a.isBackwards=n,a.rendering=null,a.renderingStartTime=0,a.last=r,a.tail=t,a.tailMode=i)}function jf(e,n,t){var r=n.pendingProps,i=r.revealOrder,a=r.tail;if(Ye(e,n,r.children,t),r=xe.current,r&2)r=r&1|2,n.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&lc(e,t,n);else if(e.tag===19)lc(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(he(xe,r),!(n.mode&1))n.memoizedState=null;else switch(i){case"forwards":for(t=n.child,i=null;t!==null;)e=t.alternate,e!==null&&Ia(e)===null&&(i=t),t=t.sibling;t=i,t===null?(i=n.child,n.child=null):(i=t.sibling,t.sibling=null),zo(n,!1,i,t,a);break;case"backwards":for(t=null,i=n.child,n.child=null;i!==null;){if(e=i.alternate,e!==null&&Ia(e)===null){n.child=i;break}e=i.sibling,i.sibling=t,t=i,i=e}zo(n,!0,t,null,a);break;case"together":zo(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function ua(e,n){!(n.mode&1)&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function Xn(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),zt|=n.lanes,!(t&n.childLanes))return null;if(e!==null&&n.child!==e.child)throw Error(B(153));if(n.child!==null){for(e=n.child,t=yt(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=yt(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function im(e,n,t){switch(n.tag){case 3:Mf(n),vr();break;case 5:cf(n);break;case 1:tn(n.type)&&xa(n);break;case 4:Dl(n,n.stateNode.containerInfo);break;case 10:var r=n.type._context,i=n.memoizedProps.value;he(ba,r._currentValue),r._currentValue=i;break;case 13:if(r=n.memoizedState,r!==null)return r.dehydrated!==null?(he(xe,xe.current&1),n.flags|=128,null):t&n.child.childLanes?Of(e,n,t):(he(xe,xe.current&1),e=Xn(e,n,t),e!==null?e.sibling:null);he(xe,xe.current&1);break;case 19:if(r=(t&n.childLanes)!==0,e.flags&128){if(r)return jf(e,n,t);n.flags|=128}if(i=n.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),he(xe,xe.current),r)break;return null;case 22:case 23:return n.lanes=0,Nf(e,n,t)}return Xn(e,n,t)}var Uf,Us,Ff,zf;Uf=function(e,n){for(var t=n.child;t!==null;){if(t.tag===5||t.tag===6)e.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break;for(;t.sibling===null;){if(t.return===null||t.return===n)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Us=function(){};Ff=function(e,n,t,r){var i=e.memoizedProps;if(i!==r){e=n.stateNode,Nt(On.current);var a=null;switch(t){case"input":i=os(e,i),r=os(e,r),a=[];break;case"select":i=we({},i,{value:void 0}),r=we({},r,{value:void 0}),a=[];break;case"textarea":i=us(e,i),r=us(e,r),a=[];break;default:typeof i.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=_a)}ds(t,r);var o;t=null;for(u in i)if(!r.hasOwnProperty(u)&&i.hasOwnProperty(u)&&i[u]!=null)if(u==="style"){var s=i[u];for(o in s)s.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(si.hasOwnProperty(u)?a||(a=[]):(a=a||[]).push(u,null));for(u in r){var l=r[u];if(s=i!=null?i[u]:void 0,r.hasOwnProperty(u)&&l!==s&&(l!=null||s!=null))if(u==="style")if(s){for(o in s)!s.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&s[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(a||(a=[]),a.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,s=s?s.__html:void 0,l!=null&&s!==l&&(a=a||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(a=a||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(si.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&ye("scroll",e),a||s===l||(a=[])):(a=a||[]).push(u,l))}t&&(a=a||[]).push("style",t);var u=a;(n.updateQueue=u)&&(n.flags|=4)}};zf=function(e,n,t,r){t!==r&&(n.flags|=4)};function jr(e,n){if(!ke)switch(e.tailMode){case"hidden":n=e.tail;for(var t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null;break;case"collapsed":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Be(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,r=0;if(n)for(var i=e.child;i!==null;)t|=i.lanes|i.childLanes,r|=i.subtreeFlags&14680064,r|=i.flags&14680064,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)t|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=t,n}function am(e,n,t){var r=n.pendingProps;switch(_l(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Be(n),null;case 1:return tn(n.type)&&ka(),Be(n),null;case 3:return r=n.stateNode,Tr(),Ee(nn),Ee(Ve),Ll(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Yi(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&!(n.flags&256)||(n.flags|=1024,wn!==null&&(Ws(wn),wn=null))),Us(e,n),Be(n),null;case 5:Il(n);var i=Nt(Ti.current);if(t=n.type,e!==null&&n.stateNode!=null)Ff(e,n,t,r,i),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!r){if(n.stateNode===null)throw Error(B(166));return Be(n),null}if(e=Nt(On.current),Yi(n)){r=n.stateNode,t=n.type;var a=n.memoizedProps;switch(r[Pn]=n,r[vi]=a,e=(n.mode&1)!==0,t){case"dialog":ye("cancel",r),ye("close",r);break;case"iframe":case"object":case"embed":ye("load",r);break;case"video":case"audio":for(i=0;i<Hr.length;i++)ye(Hr[i],r);break;case"source":ye("error",r);break;case"img":case"image":case"link":ye("error",r),ye("load",r);break;case"details":ye("toggle",r);break;case"input":vu(r,a),ye("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!a.multiple},ye("invalid",r);break;case"textarea":Tu(r,a),ye("invalid",r)}ds(t,a),i=null;for(var o in a)if(a.hasOwnProperty(o)){var s=a[o];o==="children"?typeof s=="string"?r.textContent!==s&&(a.suppressHydrationWarning!==!0&&Wi(r.textContent,s,e),i=["children",s]):typeof s=="number"&&r.textContent!==""+s&&(a.suppressHydrationWarning!==!0&&Wi(r.textContent,s,e),i=["children",""+s]):si.hasOwnProperty(o)&&s!=null&&o==="onScroll"&&ye("scroll",r)}switch(t){case"input":Ui(r),yu(r,a,!0);break;case"textarea":Ui(r),Eu(r);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(r.onclick=_a)}r=i,n.updateQueue=r,r!==null&&(n.flags|=4)}else{o=i.nodeType===9?i:i.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=fd(t)),e==="http://www.w3.org/1999/xhtml"?t==="script"?(e=o.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=o.createElement(t,{is:r.is}):(e=o.createElement(t),t==="select"&&(o=e,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):e=o.createElementNS(e,t),e[Pn]=n,e[vi]=r,Uf(e,n,!1,!1),n.stateNode=e;e:{switch(o=fs(t,r),t){case"dialog":ye("cancel",e),ye("close",e),i=r;break;case"iframe":case"object":case"embed":ye("load",e),i=r;break;case"video":case"audio":for(i=0;i<Hr.length;i++)ye(Hr[i],e);i=r;break;case"source":ye("error",e),i=r;break;case"img":case"image":case"link":ye("error",e),ye("load",e),i=r;break;case"details":ye("toggle",e),i=r;break;case"input":vu(e,r),i=os(e,r),ye("invalid",e);break;case"option":i=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},i=we({},r,{value:void 0}),ye("invalid",e);break;case"textarea":Tu(e,r),i=us(e,r),ye("invalid",e);break;default:i=r}ds(t,i),s=i;for(a in s)if(s.hasOwnProperty(a)){var l=s[a];a==="style"?gd(e,l):a==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&pd(e,l)):a==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&li(e,l):typeof l=="number"&&li(e,""+l):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(si.hasOwnProperty(a)?l!=null&&a==="onScroll"&&ye("scroll",e):l!=null&&ol(e,a,l,o))}switch(t){case"input":Ui(e),yu(e,r,!1);break;case"textarea":Ui(e),Eu(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Et(r.value));break;case"select":e.multiple=!!r.multiple,a=r.value,a!=null?ur(e,!!r.multiple,a,!1):r.defaultValue!=null&&ur(e,!!r.multiple,r.defaultValue,!0);break;default:typeof i.onClick=="function"&&(e.onclick=_a)}switch(t){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return Be(n),null;case 6:if(e&&n.stateNode!=null)zf(e,n,e.memoizedProps,r);else{if(typeof r!="string"&&n.stateNode===null)throw Error(B(166));if(t=Nt(Ti.current),Nt(On.current),Yi(n)){if(r=n.stateNode,t=n.memoizedProps,r[Pn]=n,(a=r.nodeValue!==t)&&(e=dn,e!==null))switch(e.tag){case 3:Wi(r.nodeValue,t,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Wi(r.nodeValue,t,(e.mode&1)!==0)}a&&(n.flags|=4)}else r=(t.nodeType===9?t:t.ownerDocument).createTextNode(r),r[Pn]=n,n.stateNode=r}return Be(n),null;case 13:if(Ee(xe),r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(ke&&un!==null&&n.mode&1&&!(n.flags&128))tf(),vr(),n.flags|=98560,a=!1;else if(a=Yi(n),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(B(318));if(a=n.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(B(317));a[Pn]=n}else vr(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;Be(n),a=!1}else wn!==null&&(Ws(wn),wn=null),a=!0;if(!a)return n.flags&65536?n:null}return n.flags&128?(n.lanes=t,n):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(n.child.flags|=8192,n.mode&1&&(e===null||xe.current&1?Ne===0&&(Ne=3):$l())),n.updateQueue!==null&&(n.flags|=4),Be(n),null);case 4:return Tr(),Us(e,n),e===null&&gi(n.stateNode.containerInfo),Be(n),null;case 10:return wl(n.type._context),Be(n),null;case 17:return tn(n.type)&&ka(),Be(n),null;case 19:if(Ee(xe),a=n.memoizedState,a===null)return Be(n),null;if(r=(n.flags&128)!==0,o=a.rendering,o===null)if(r)jr(a,!1);else{if(Ne!==0||e!==null&&e.flags&128)for(e=n.child;e!==null;){if(o=Ia(e),o!==null){for(n.flags|=128,jr(a,!1),r=o.updateQueue,r!==null&&(n.updateQueue=r,n.flags|=4),n.subtreeFlags=0,r=t,t=n.child;t!==null;)a=t,e=r,a.flags&=14680066,o=a.alternate,o===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=o.childLanes,a.lanes=o.lanes,a.child=o.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=o.memoizedProps,a.memoizedState=o.memoizedState,a.updateQueue=o.updateQueue,a.type=o.type,e=o.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t=t.sibling;return he(xe,xe.current&1|2),n.child}e=e.sibling}a.tail!==null&&Ae()>_r&&(n.flags|=128,r=!0,jr(a,!1),n.lanes=4194304)}else{if(!r)if(e=Ia(o),e!==null){if(n.flags|=128,r=!0,t=e.updateQueue,t!==null&&(n.updateQueue=t,n.flags|=4),jr(a,!0),a.tail===null&&a.tailMode==="hidden"&&!o.alternate&&!ke)return Be(n),null}else 2*Ae()-a.renderingStartTime>_r&&t!==1073741824&&(n.flags|=128,r=!0,jr(a,!1),n.lanes=4194304);a.isBackwards?(o.sibling=n.child,n.child=o):(t=a.last,t!==null?t.sibling=o:n.child=o,a.last=o)}return a.tail!==null?(n=a.tail,a.rendering=n,a.tail=n.sibling,a.renderingStartTime=Ae(),n.sibling=null,t=xe.current,he(xe,r?t&1|2:t&1),n):(Be(n),null);case 22:case 23:return Gl(),r=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(n.flags|=8192),r&&n.mode&1?sn&1073741824&&(Be(n),n.subtreeFlags&6&&(n.flags|=8192)):Be(n),null;case 24:return null;case 25:return null}throw Error(B(156,n.tag))}function om(e,n){switch(_l(n),n.tag){case 1:return tn(n.type)&&ka(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Tr(),Ee(nn),Ee(Ve),Ll(),e=n.flags,e&65536&&!(e&128)?(n.flags=e&-65537|128,n):null;case 5:return Il(n),null;case 13:if(Ee(xe),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(B(340));vr()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Ee(xe),null;case 4:return Tr(),null;case 10:return wl(n.type._context),null;case 22:case 23:return Gl(),null;case 24:return null;default:return null}}var Qi=!1,He=!1,sm=typeof WeakSet=="function"?WeakSet:Set,Y=null;function ar(e,n){var t=e.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(r){be(e,n,r)}else t.current=null}function Fs(e,n,t){try{t()}catch(r){be(e,n,r)}}var uc=!1;function lm(e,n){if(ks=ya,e=Bd(),Tl(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var r=t.getSelection&&t.getSelection();if(r&&r.rangeCount!==0){t=r.anchorNode;var i=r.anchorOffset,a=r.focusNode;r=r.focusOffset;try{t.nodeType,a.nodeType}catch{t=null;break e}var o=0,s=-1,l=-1,u=0,d=0,f=e,p=null;n:for(;;){for(var m;f!==t||i!==0&&f.nodeType!==3||(s=o+i),f!==a||r!==0&&f.nodeType!==3||(l=o+r),f.nodeType===3&&(o+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break n;if(p===t&&++u===i&&(s=o),p===a&&++d===r&&(l=o),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}t=s===-1||l===-1?null:{start:s,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(xs={focusedElem:e,selectionRange:t},ya=!1,Y=n;Y!==null;)if(n=Y,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,Y=e;else for(;Y!==null;){n=Y;try{var T=n.alternate;if(n.flags&1024)switch(n.tag){case 0:case 11:case 15:break;case 1:if(T!==null){var _=T.memoizedProps,A=T.memoizedState,y=n.stateNode,g=y.getSnapshotBeforeUpdate(n.elementType===n.type?_:xn(n.type,_),A);y.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var h=n.stateNode.containerInfo;h.nodeType===1?h.textContent="":h.nodeType===9&&h.documentElement&&h.removeChild(h.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(B(163))}}catch(S){be(n,n.return,S)}if(e=n.sibling,e!==null){e.return=n.return,Y=e;break}Y=n.return}return T=uc,uc=!1,T}function ei(e,n,t){var r=n.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var i=r=r.next;do{if((i.tag&e)===e){var a=i.destroy;i.destroy=void 0,a!==void 0&&Fs(n,t,a)}i=i.next}while(i!==r)}}function eo(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var t=n=n.next;do{if((t.tag&e)===e){var r=t.create;t.destroy=r()}t=t.next}while(t!==n)}}function zs(e){var n=e.ref;if(n!==null){var t=e.stateNode;switch(e.tag){case 5:e=t;break;default:e=t}typeof n=="function"?n(e):n.current=e}}function Gf(e){var n=e.alternate;n!==null&&(e.alternate=null,Gf(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[Pn],delete n[vi],delete n[bs],delete n[Hg],delete n[Vg])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function $f(e){return e.tag===5||e.tag===3||e.tag===4}function cc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||$f(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Gs(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.nodeType===8?t.parentNode.insertBefore(e,n):t.insertBefore(e,n):(t.nodeType===8?(n=t.parentNode,n.insertBefore(e,t)):(n=t,n.appendChild(e)),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=_a));else if(r!==4&&(e=e.child,e!==null))for(Gs(e,n,t),e=e.sibling;e!==null;)Gs(e,n,t),e=e.sibling}function $s(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.insertBefore(e,n):t.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for($s(e,n,t),e=e.sibling;e!==null;)$s(e,n,t),e=e.sibling}var Ue=null,Sn=!1;function tt(e,n,t){for(t=t.child;t!==null;)Bf(e,n,t),t=t.sibling}function Bf(e,n,t){if(Mn&&typeof Mn.onCommitFiberUnmount=="function")try{Mn.onCommitFiberUnmount(Wa,t)}catch{}switch(t.tag){case 5:He||ar(t,n);case 6:var r=Ue,i=Sn;Ue=null,tt(e,n,t),Ue=r,Sn=i,Ue!==null&&(Sn?(e=Ue,t=t.stateNode,e.nodeType===8?e.parentNode.removeChild(t):e.removeChild(t)):Ue.removeChild(t.stateNode));break;case 18:Ue!==null&&(Sn?(e=Ue,t=t.stateNode,e.nodeType===8?No(e.parentNode,t):e.nodeType===1&&No(e,t),fi(e)):No(Ue,t.stateNode));break;case 4:r=Ue,i=Sn,Ue=t.stateNode.containerInfo,Sn=!0,tt(e,n,t),Ue=r,Sn=i;break;case 0:case 11:case 14:case 15:if(!He&&(r=t.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){i=r=r.next;do{var a=i,o=a.destroy;a=a.tag,o!==void 0&&(a&2||a&4)&&Fs(t,n,o),i=i.next}while(i!==r)}tt(e,n,t);break;case 1:if(!He&&(ar(t,n),r=t.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=t.memoizedProps,r.state=t.memoizedState,r.componentWillUnmount()}catch(s){be(t,n,s)}tt(e,n,t);break;case 21:tt(e,n,t);break;case 22:t.mode&1?(He=(r=He)||t.memoizedState!==null,tt(e,n,t),He=r):tt(e,n,t);break;default:tt(e,n,t)}}function dc(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var t=e.stateNode;t===null&&(t=e.stateNode=new sm),n.forEach(function(r){var i=vm.bind(null,e,r);t.has(r)||(t.add(r),r.then(i,i))})}}function kn(e,n){var t=n.deletions;if(t!==null)for(var r=0;r<t.length;r++){var i=t[r];try{var a=e,o=n,s=o;e:for(;s!==null;){switch(s.tag){case 5:Ue=s.stateNode,Sn=!1;break e;case 3:Ue=s.stateNode.containerInfo,Sn=!0;break e;case 4:Ue=s.stateNode.containerInfo,Sn=!0;break e}s=s.return}if(Ue===null)throw Error(B(160));Bf(a,o,i),Ue=null,Sn=!1;var l=i.alternate;l!==null&&(l.return=null),i.return=null}catch(u){be(i,n,u)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)Hf(n,e),n=n.sibling}function Hf(e,n){var t=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(kn(n,e),Cn(e),r&4){try{ei(3,e,e.return),eo(3,e)}catch(_){be(e,e.return,_)}try{ei(5,e,e.return)}catch(_){be(e,e.return,_)}}break;case 1:kn(n,e),Cn(e),r&512&&t!==null&&ar(t,t.return);break;case 5:if(kn(n,e),Cn(e),r&512&&t!==null&&ar(t,t.return),e.flags&32){var i=e.stateNode;try{li(i,"")}catch(_){be(e,e.return,_)}}if(r&4&&(i=e.stateNode,i!=null)){var a=e.memoizedProps,o=t!==null?t.memoizedProps:a,s=e.type,l=e.updateQueue;if(e.updateQueue=null,l!==null)try{s==="input"&&a.type==="radio"&&a.name!=null&&cd(i,a),fs(s,o);var u=fs(s,a);for(o=0;o<l.length;o+=2){var d=l[o],f=l[o+1];d==="style"?gd(i,f):d==="dangerouslySetInnerHTML"?pd(i,f):d==="children"?li(i,f):ol(i,d,f,u)}switch(s){case"input":ss(i,a);break;case"textarea":dd(i,a);break;case"select":var p=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!a.multiple;var m=a.value;m!=null?ur(i,!!a.multiple,m,!1):p!==!!a.multiple&&(a.defaultValue!=null?ur(i,!!a.multiple,a.defaultValue,!0):ur(i,!!a.multiple,a.multiple?[]:"",!1))}i[vi]=a}catch(_){be(e,e.return,_)}}break;case 6:if(kn(n,e),Cn(e),r&4){if(e.stateNode===null)throw Error(B(162));i=e.stateNode,a=e.memoizedProps;try{i.nodeValue=a}catch(_){be(e,e.return,_)}}break;case 3:if(kn(n,e),Cn(e),r&4&&t!==null&&t.memoizedState.isDehydrated)try{fi(n.containerInfo)}catch(_){be(e,e.return,_)}break;case 4:kn(n,e),Cn(e);break;case 13:kn(n,e),Cn(e),i=e.child,i.flags&8192&&(a=i.memoizedState!==null,i.stateNode.isHidden=a,!a||i.alternate!==null&&i.alternate.memoizedState!==null||(Fl=Ae())),r&4&&dc(e);break;case 22:if(d=t!==null&&t.memoizedState!==null,e.mode&1?(He=(u=He)||d,kn(n,e),He=u):kn(n,e),Cn(e),r&8192){if(u=e.memoizedState!==null,(e.stateNode.isHidden=u)&&!d&&e.mode&1)for(Y=e,d=e.child;d!==null;){for(f=Y=d;Y!==null;){switch(p=Y,m=p.child,p.tag){case 0:case 11:case 14:case 15:ei(4,p,p.return);break;case 1:ar(p,p.return);var T=p.stateNode;if(typeof T.componentWillUnmount=="function"){r=p,t=p.return;try{n=r,T.props=n.memoizedProps,T.state=n.memoizedState,T.componentWillUnmount()}catch(_){be(r,t,_)}}break;case 5:ar(p,p.return);break;case 22:if(p.memoizedState!==null){pc(f);continue}}m!==null?(m.return=p,Y=m):pc(f)}d=d.sibling}e:for(d=null,f=e;;){if(f.tag===5){if(d===null){d=f;try{i=f.stateNode,u?(a=i.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(s=f.stateNode,l=f.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,s.style.display=hd("display",o))}catch(_){be(e,e.return,_)}}}else if(f.tag===6){if(d===null)try{f.stateNode.nodeValue=u?"":f.memoizedProps}catch(_){be(e,e.return,_)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===e)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===e)break e;for(;f.sibling===null;){if(f.return===null||f.return===e)break e;d===f&&(d=null),f=f.return}d===f&&(d=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:kn(n,e),Cn(e),r&4&&dc(e);break;case 21:break;default:kn(n,e),Cn(e)}}function Cn(e){var n=e.flags;if(n&2){try{e:{for(var t=e.return;t!==null;){if($f(t)){var r=t;break e}t=t.return}throw Error(B(160))}switch(r.tag){case 5:var i=r.stateNode;r.flags&32&&(li(i,""),r.flags&=-33);var a=cc(e);$s(e,a,i);break;case 3:case 4:var o=r.stateNode.containerInfo,s=cc(e);Gs(e,s,o);break;default:throw Error(B(161))}}catch(l){be(e,e.return,l)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function um(e,n,t){Y=e,Vf(e)}function Vf(e,n,t){for(var r=(e.mode&1)!==0;Y!==null;){var i=Y,a=i.child;if(i.tag===22&&r){var o=i.memoizedState!==null||Qi;if(!o){var s=i.alternate,l=s!==null&&s.memoizedState!==null||He;s=Qi;var u=He;if(Qi=o,(He=l)&&!u)for(Y=i;Y!==null;)o=Y,l=o.child,o.tag===22&&o.memoizedState!==null?hc(i):l!==null?(l.return=o,Y=l):hc(i);for(;a!==null;)Y=a,Vf(a),a=a.sibling;Y=i,Qi=s,He=u}fc(e)}else i.subtreeFlags&8772&&a!==null?(a.return=i,Y=a):fc(e)}}function fc(e){for(;Y!==null;){var n=Y;if(n.flags&8772){var t=n.alternate;try{if(n.flags&8772)switch(n.tag){case 0:case 11:case 15:He||eo(5,n);break;case 1:var r=n.stateNode;if(n.flags&4&&!He)if(t===null)r.componentDidMount();else{var i=n.elementType===n.type?t.memoizedProps:xn(n.type,t.memoizedProps);r.componentDidUpdate(i,t.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var a=n.updateQueue;a!==null&&Ju(n,a,r);break;case 3:var o=n.updateQueue;if(o!==null){if(t=null,n.child!==null)switch(n.child.tag){case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}Ju(n,o,t)}break;case 5:var s=n.stateNode;if(t===null&&n.flags&4){t=s;var l=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var u=n.alternate;if(u!==null){var d=u.memoizedState;if(d!==null){var f=d.dehydrated;f!==null&&fi(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(B(163))}He||n.flags&512&&zs(n)}catch(p){be(n,n.return,p)}}if(n===e){Y=null;break}if(t=n.sibling,t!==null){t.return=n.return,Y=t;break}Y=n.return}}function pc(e){for(;Y!==null;){var n=Y;if(n===e){Y=null;break}var t=n.sibling;if(t!==null){t.return=n.return,Y=t;break}Y=n.return}}function hc(e){for(;Y!==null;){var n=Y;try{switch(n.tag){case 0:case 11:case 15:var t=n.return;try{eo(4,n)}catch(l){be(n,t,l)}break;case 1:var r=n.stateNode;if(typeof r.componentDidMount=="function"){var i=n.return;try{r.componentDidMount()}catch(l){be(n,i,l)}}var a=n.return;try{zs(n)}catch(l){be(n,a,l)}break;case 5:var o=n.return;try{zs(n)}catch(l){be(n,o,l)}}}catch(l){be(n,n.return,l)}if(n===e){Y=null;break}var s=n.sibling;if(s!==null){s.return=n.return,Y=s;break}Y=n.return}}var cm=Math.ceil,Ra=Zn.ReactCurrentDispatcher,jl=Zn.ReactCurrentOwner,yn=Zn.ReactCurrentBatchConfig,le=0,je=null,De=null,Fe=0,sn=0,or=xt(0),Ne=0,xi=null,zt=0,no=0,Ul=0,ni=null,Ze=null,Fl=0,_r=1/0,$n=null,Na=!1,Bs=null,mt=null,Xi=!1,ct=null,Pa=0,ti=0,Hs=null,ca=-1,da=0;function Je(){return le&6?Ae():ca!==-1?ca:ca=Ae()}function vt(e){return e.mode&1?le&2&&Fe!==0?Fe&-Fe:Yg.transition!==null?(da===0&&(da=Ad()),da):(e=ce,e!==0||(e=window.event,e=e===void 0?16:Pd(e.type)),e):1}function An(e,n,t,r){if(50<ti)throw ti=0,Hs=null,Error(B(185));Ai(e,t,r),(!(le&2)||e!==je)&&(e===je&&(!(le&2)&&(no|=t),Ne===4&&st(e,Fe)),rn(e,r),t===1&&le===0&&!(n.mode&1)&&(_r=Ae()+500,Xa&&St()))}function rn(e,n){var t=e.callbackNode;Yh(e,n);var r=va(e,e===je?Fe:0);if(r===0)t!==null&&xu(t),e.callbackNode=null,e.callbackPriority=0;else if(n=r&-r,e.callbackPriority!==n){if(t!=null&&xu(t),n===1)e.tag===0?Wg(gc.bind(null,e)):Zd(gc.bind(null,e)),$g(function(){!(le&6)&&St()}),t=null;else{switch(Dd(r)){case 1:t=dl;break;case 4:t=wd;break;case 16:t=ma;break;case 536870912:t=bd;break;default:t=ma}t=Zf(t,Wf.bind(null,e))}e.callbackPriority=n,e.callbackNode=t}}function Wf(e,n){if(ca=-1,da=0,le&6)throw Error(B(327));var t=e.callbackNode;if(hr()&&e.callbackNode!==t)return null;var r=va(e,e===je?Fe:0);if(r===0)return null;if(r&30||r&e.expiredLanes||n)n=Ma(e,r);else{n=r;var i=le;le|=2;var a=Kf();(je!==e||Fe!==n)&&($n=null,_r=Ae()+500,Pt(e,n));do try{pm();break}catch(s){Yf(e,s)}while(1);Sl(),Ra.current=a,le=i,De!==null?n=0:(je=null,Fe=0,n=Ne)}if(n!==0){if(n===2&&(i=vs(e),i!==0&&(r=i,n=Vs(e,i))),n===1)throw t=xi,Pt(e,0),st(e,r),rn(e,Ae()),t;if(n===6)st(e,r);else{if(i=e.current.alternate,!(r&30)&&!dm(i)&&(n=Ma(e,r),n===2&&(a=vs(e),a!==0&&(r=a,n=Vs(e,a))),n===1))throw t=xi,Pt(e,0),st(e,r),rn(e,Ae()),t;switch(e.finishedWork=i,e.finishedLanes=r,n){case 0:case 1:throw Error(B(345));case 2:Lt(e,Ze,$n);break;case 3:if(st(e,r),(r&130023424)===r&&(n=Fl+500-Ae(),10<n)){if(va(e,0)!==0)break;if(i=e.suspendedLanes,(i&r)!==r){Je(),e.pingedLanes|=e.suspendedLanes&i;break}e.timeoutHandle=ws(Lt.bind(null,e,Ze,$n),n);break}Lt(e,Ze,$n);break;case 4:if(st(e,r),(r&4194240)===r)break;for(n=e.eventTimes,i=-1;0<r;){var o=31-bn(r);a=1<<o,o=n[o],o>i&&(i=o),r&=~a}if(r=i,r=Ae()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*cm(r/1960))-r,10<r){e.timeoutHandle=ws(Lt.bind(null,e,Ze,$n),r);break}Lt(e,Ze,$n);break;case 5:Lt(e,Ze,$n);break;default:throw Error(B(329))}}}return rn(e,Ae()),e.callbackNode===t?Wf.bind(null,e):null}function Vs(e,n){var t=ni;return e.current.memoizedState.isDehydrated&&(Pt(e,n).flags|=256),e=Ma(e,n),e!==2&&(n=Ze,Ze=t,n!==null&&Ws(n)),e}function Ws(e){Ze===null?Ze=e:Ze.push.apply(Ze,e)}function dm(e){for(var n=e;;){if(n.flags&16384){var t=n.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var r=0;r<t.length;r++){var i=t[r],a=i.getSnapshot;i=i.value;try{if(!Dn(a(),i))return!1}catch{return!1}}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function st(e,n){for(n&=~Ul,n&=~no,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var t=31-bn(n),r=1<<t;e[t]=-1,n&=~r}}function gc(e){if(le&6)throw Error(B(327));hr();var n=va(e,0);if(!(n&1))return rn(e,Ae()),null;var t=Ma(e,n);if(e.tag!==0&&t===2){var r=vs(e);r!==0&&(n=r,t=Vs(e,r))}if(t===1)throw t=xi,Pt(e,0),st(e,n),rn(e,Ae()),t;if(t===6)throw Error(B(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,Lt(e,Ze,$n),rn(e,Ae()),null}function zl(e,n){var t=le;le|=1;try{return e(n)}finally{le=t,le===0&&(_r=Ae()+500,Xa&&St())}}function Gt(e){ct!==null&&ct.tag===0&&!(le&6)&&hr();var n=le;le|=1;var t=yn.transition,r=ce;try{if(yn.transition=null,ce=1,e)return e()}finally{ce=r,yn.transition=t,le=n,!(le&6)&&St()}}function Gl(){sn=or.current,Ee(or)}function Pt(e,n){e.finishedWork=null,e.finishedLanes=0;var t=e.timeoutHandle;if(t!==-1&&(e.timeoutHandle=-1,Gg(t)),De!==null)for(t=De.return;t!==null;){var r=t;switch(_l(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&ka();break;case 3:Tr(),Ee(nn),Ee(Ve),Ll();break;case 5:Il(r);break;case 4:Tr();break;case 13:Ee(xe);break;case 19:Ee(xe);break;case 10:wl(r.type._context);break;case 22:case 23:Gl()}t=t.return}if(je=e,De=e=yt(e.current,null),Fe=sn=n,Ne=0,xi=null,Ul=no=zt=0,Ze=ni=null,Rt!==null){for(n=0;n<Rt.length;n++)if(t=Rt[n],r=t.interleaved,r!==null){t.interleaved=null;var i=r.next,a=t.pending;if(a!==null){var o=a.next;a.next=i,r.next=o}t.pending=r}Rt=null}return e}function Yf(e,n){do{var t=De;try{if(Sl(),sa.current=Ca,La){for(var r=Se.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}La=!1}if(Ft=0,Oe=Re=Se=null,Zr=!1,Ei=0,jl.current=null,t===null||t.return===null){Ne=1,xi=n,De=null;break}e:{var a=e,o=t.return,s=t,l=n;if(n=Fe,s.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,d=s,f=d.tag;if(!(d.mode&1)&&(f===0||f===11||f===15)){var p=d.alternate;p?(d.updateQueue=p.updateQueue,d.memoizedState=p.memoizedState,d.lanes=p.lanes):(d.updateQueue=null,d.memoizedState=null)}var m=tc(o);if(m!==null){m.flags&=-257,rc(m,o,s,a,n),m.mode&1&&nc(a,u,n),n=m,l=u;var T=n.updateQueue;if(T===null){var _=new Set;_.add(l),n.updateQueue=_}else T.add(l);break e}else{if(!(n&1)){nc(a,u,n),$l();break e}l=Error(B(426))}}else if(ke&&s.mode&1){var A=tc(o);if(A!==null){!(A.flags&65536)&&(A.flags|=256),rc(A,o,s,a,n),kl(Er(l,s));break e}}a=l=Er(l,s),Ne!==4&&(Ne=2),ni===null?ni=[a]:ni.push(a),a=o;do{switch(a.tag){case 3:a.flags|=65536,n&=-n,a.lanes|=n;var y=Lf(a,l,n);Ku(a,y);break e;case 1:s=l;var g=a.type,h=a.stateNode;if(!(a.flags&128)&&(typeof g.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(mt===null||!mt.has(h)))){a.flags|=65536,n&=-n,a.lanes|=n;var S=Cf(a,s,n);Ku(a,S);break e}}a=a.return}while(a!==null)}Qf(t)}catch(x){n=x,De===t&&t!==null&&(De=t=t.return);continue}break}while(1)}function Kf(){var e=Ra.current;return Ra.current=Ca,e===null?Ca:e}function $l(){(Ne===0||Ne===3||Ne===2)&&(Ne=4),je===null||!(zt&268435455)&&!(no&268435455)||st(je,Fe)}function Ma(e,n){var t=le;le|=2;var r=Kf();(je!==e||Fe!==n)&&($n=null,Pt(e,n));do try{fm();break}catch(i){Yf(e,i)}while(1);if(Sl(),le=t,Ra.current=r,De!==null)throw Error(B(261));return je=null,Fe=0,Ne}function fm(){for(;De!==null;)Jf(De)}function pm(){for(;De!==null&&!Uh();)Jf(De)}function Jf(e){var n=qf(e.alternate,e,sn);e.memoizedProps=e.pendingProps,n===null?Qf(e):De=n,jl.current=null}function Qf(e){var n=e;do{var t=n.alternate;if(e=n.return,n.flags&32768){if(t=om(t,n),t!==null){t.flags&=32767,De=t;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Ne=6,De=null;return}}else if(t=am(t,n,sn),t!==null){De=t;return}if(n=n.sibling,n!==null){De=n;return}De=n=e}while(n!==null);Ne===0&&(Ne=5)}function Lt(e,n,t){var r=ce,i=yn.transition;try{yn.transition=null,ce=1,hm(e,n,t,r)}finally{yn.transition=i,ce=r}return null}function hm(e,n,t,r){do hr();while(ct!==null);if(le&6)throw Error(B(327));t=e.finishedWork;var i=e.finishedLanes;if(t===null)return null;if(e.finishedWork=null,e.finishedLanes=0,t===e.current)throw Error(B(177));e.callbackNode=null,e.callbackPriority=0;var a=t.lanes|t.childLanes;if(Kh(e,a),e===je&&(De=je=null,Fe=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Xi||(Xi=!0,Zf(ma,function(){return hr(),null})),a=(t.flags&15990)!==0,t.subtreeFlags&15990||a){a=yn.transition,yn.transition=null;var o=ce;ce=1;var s=le;le|=4,jl.current=null,lm(e,t),Hf(t,e),Pg(xs),ya=!!ks,xs=ks=null,e.current=t,um(t),Fh(),le=s,ce=o,yn.transition=a}else e.current=t;if(Xi&&(Xi=!1,ct=e,Pa=i),a=e.pendingLanes,a===0&&(mt=null),$h(t.stateNode),rn(e,Ae()),n!==null)for(r=e.onRecoverableError,t=0;t<n.length;t++)i=n[t],r(i.value,{componentStack:i.stack,digest:i.digest});if(Na)throw Na=!1,e=Bs,Bs=null,e;return Pa&1&&e.tag!==0&&hr(),a=e.pendingLanes,a&1?e===Hs?ti++:(ti=0,Hs=e):ti=0,St(),null}function hr(){if(ct!==null){var e=Dd(Pa),n=yn.transition,t=ce;try{if(yn.transition=null,ce=16>e?16:e,ct===null)var r=!1;else{if(e=ct,ct=null,Pa=0,le&6)throw Error(B(331));var i=le;for(le|=4,Y=e.current;Y!==null;){var a=Y,o=a.child;if(Y.flags&16){var s=a.deletions;if(s!==null){for(var l=0;l<s.length;l++){var u=s[l];for(Y=u;Y!==null;){var d=Y;switch(d.tag){case 0:case 11:case 15:ei(8,d,a)}var f=d.child;if(f!==null)f.return=d,Y=f;else for(;Y!==null;){d=Y;var p=d.sibling,m=d.return;if(Gf(d),d===u){Y=null;break}if(p!==null){p.return=m,Y=p;break}Y=m}}}var T=a.alternate;if(T!==null){var _=T.child;if(_!==null){T.child=null;do{var A=_.sibling;_.sibling=null,_=A}while(_!==null)}}Y=a}}if(a.subtreeFlags&2064&&o!==null)o.return=a,Y=o;else e:for(;Y!==null;){if(a=Y,a.flags&2048)switch(a.tag){case 0:case 11:case 15:ei(9,a,a.return)}var y=a.sibling;if(y!==null){y.return=a.return,Y=y;break e}Y=a.return}}var g=e.current;for(Y=g;Y!==null;){o=Y;var h=o.child;if(o.subtreeFlags&2064&&h!==null)h.return=o,Y=h;else e:for(o=g;Y!==null;){if(s=Y,s.flags&2048)try{switch(s.tag){case 0:case 11:case 15:eo(9,s)}}catch(x){be(s,s.return,x)}if(s===o){Y=null;break e}var S=s.sibling;if(S!==null){S.return=s.return,Y=S;break e}Y=s.return}}if(le=i,St(),Mn&&typeof Mn.onPostCommitFiberRoot=="function")try{Mn.onPostCommitFiberRoot(Wa,e)}catch{}r=!0}return r}finally{ce=t,yn.transition=n}}return!1}function mc(e,n,t){n=Er(t,n),n=Lf(e,n,1),e=gt(e,n,1),n=Je(),e!==null&&(Ai(e,1,n),rn(e,n))}function be(e,n,t){if(e.tag===3)mc(e,e,t);else for(;n!==null;){if(n.tag===3){mc(n,e,t);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(mt===null||!mt.has(r))){e=Er(t,e),e=Cf(n,e,1),n=gt(n,e,1),e=Je(),n!==null&&(Ai(n,1,e),rn(n,e));break}}n=n.return}}function gm(e,n,t){var r=e.pingCache;r!==null&&r.delete(n),n=Je(),e.pingedLanes|=e.suspendedLanes&t,je===e&&(Fe&t)===t&&(Ne===4||Ne===3&&(Fe&130023424)===Fe&&500>Ae()-Fl?Pt(e,0):Ul|=t),rn(e,n)}function Xf(e,n){n===0&&(e.mode&1?(n=Gi,Gi<<=1,!(Gi&130023424)&&(Gi=4194304)):n=1);var t=Je();e=Qn(e,n),e!==null&&(Ai(e,n,t),rn(e,t))}function mm(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),Xf(e,t)}function vm(e,n){var t=0;switch(e.tag){case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(t=i.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(B(314))}r!==null&&r.delete(n),Xf(e,t)}var qf;qf=function(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps||nn.current)en=!0;else{if(!(e.lanes&t)&&!(n.flags&128))return en=!1,im(e,n,t);en=!!(e.flags&131072)}else en=!1,ke&&n.flags&1048576&&ef(n,wa,n.index);switch(n.lanes=0,n.tag){case 2:var r=n.type;ua(e,n),e=n.pendingProps;var i=mr(n,Ve.current);pr(n,t),i=Rl(null,n,r,e,i,t);var a=Nl();return n.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,tn(r)?(a=!0,xa(n)):a=!1,n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,Al(n),i.updater=qa,n.stateNode=i,i._reactInternals=n,Rs(n,r,e,t),n=Ms(null,n,r,!0,a,t)):(n.tag=0,ke&&a&&El(n),Ye(null,n,i,t),n=n.child),n;case 16:r=n.elementType;e:{switch(ua(e,n),e=n.pendingProps,i=r._init,r=i(r._payload),n.type=r,i=n.tag=Tm(r),e=xn(r,e),i){case 0:n=Ps(null,n,r,e,t);break e;case 1:n=oc(null,n,r,e,t);break e;case 11:n=ic(null,n,r,e,t);break e;case 14:n=ac(null,n,r,xn(r.type,e),t);break e}throw Error(B(306,r,""))}return n;case 0:return r=n.type,i=n.pendingProps,i=n.elementType===r?i:xn(r,i),Ps(e,n,r,i,t);case 1:return r=n.type,i=n.pendingProps,i=n.elementType===r?i:xn(r,i),oc(e,n,r,i,t);case 3:e:{if(Mf(n),e===null)throw Error(B(387));r=n.pendingProps,a=n.memoizedState,i=a.element,af(e,n),Da(n,r,null,t);var o=n.memoizedState;if(r=o.element,a.isDehydrated)if(a={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},n.updateQueue.baseState=a,n.memoizedState=a,n.flags&256){i=Er(Error(B(423)),n),n=sc(e,n,r,t,i);break e}else if(r!==i){i=Er(Error(B(424)),n),n=sc(e,n,r,t,i);break e}else for(un=ht(n.stateNode.containerInfo.firstChild),dn=n,ke=!0,wn=null,t=uf(n,null,r,t),n.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(vr(),r===i){n=Xn(e,n,t);break e}Ye(e,n,r,t)}n=n.child}return n;case 5:return cf(n),e===null&&Is(n),r=n.type,i=n.pendingProps,a=e!==null?e.memoizedProps:null,o=i.children,Ss(r,i)?o=null:a!==null&&Ss(r,a)&&(n.flags|=32),Pf(e,n),Ye(e,n,o,t),n.child;case 6:return e===null&&Is(n),null;case 13:return Of(e,n,t);case 4:return Dl(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=yr(n,null,r,t):Ye(e,n,r,t),n.child;case 11:return r=n.type,i=n.pendingProps,i=n.elementType===r?i:xn(r,i),ic(e,n,r,i,t);case 7:return Ye(e,n,n.pendingProps,t),n.child;case 8:return Ye(e,n,n.pendingProps.children,t),n.child;case 12:return Ye(e,n,n.pendingProps.children,t),n.child;case 10:e:{if(r=n.type._context,i=n.pendingProps,a=n.memoizedProps,o=i.value,he(ba,r._currentValue),r._currentValue=o,a!==null)if(Dn(a.value,o)){if(a.children===i.children&&!nn.current){n=Xn(e,n,t);break e}}else for(a=n.child,a!==null&&(a.return=n);a!==null;){var s=a.dependencies;if(s!==null){o=a.child;for(var l=s.firstContext;l!==null;){if(l.context===r){if(a.tag===1){l=Yn(-1,t&-t),l.tag=2;var u=a.updateQueue;if(u!==null){u=u.shared;var d=u.pending;d===null?l.next=l:(l.next=d.next,d.next=l),u.pending=l}}a.lanes|=t,l=a.alternate,l!==null&&(l.lanes|=t),Ls(a.return,t,n),s.lanes|=t;break}l=l.next}}else if(a.tag===10)o=a.type===n.type?null:a.child;else if(a.tag===18){if(o=a.return,o===null)throw Error(B(341));o.lanes|=t,s=o.alternate,s!==null&&(s.lanes|=t),Ls(o,t,n),o=a.sibling}else o=a.child;if(o!==null)o.return=a;else for(o=a;o!==null;){if(o===n){o=null;break}if(a=o.sibling,a!==null){a.return=o.return,o=a;break}o=o.return}a=o}Ye(e,n,i.children,t),n=n.child}return n;case 9:return i=n.type,r=n.pendingProps.children,pr(n,t),i=Tn(i),r=r(i),n.flags|=1,Ye(e,n,r,t),n.child;case 14:return r=n.type,i=xn(r,n.pendingProps),i=xn(r.type,i),ac(e,n,r,i,t);case 15:return Rf(e,n,n.type,n.pendingProps,t);case 17:return r=n.type,i=n.pendingProps,i=n.elementType===r?i:xn(r,i),ua(e,n),n.tag=1,tn(r)?(e=!0,xa(n)):e=!1,pr(n,t),sf(n,r,i),Rs(n,r,i,t),Ms(null,n,r,!0,e,t);case 19:return jf(e,n,t);case 22:return Nf(e,n,t)}throw Error(B(156,n.tag))};function Zf(e,n){return Sd(e,n)}function ym(e,n,t,r){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function vn(e,n,t,r){return new ym(e,n,t,r)}function Bl(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Tm(e){if(typeof e=="function")return Bl(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ll)return 11;if(e===ul)return 14}return 2}function yt(e,n){var t=e.alternate;return t===null?(t=vn(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&14680064,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t}function fa(e,n,t,r,i,a){var o=2;if(r=e,typeof e=="function")Bl(e)&&(o=1);else if(typeof e=="string")o=5;else e:switch(e){case Qt:return Mt(t.children,i,a,n);case sl:o=8,i|=8;break;case ts:return e=vn(12,t,n,i|2),e.elementType=ts,e.lanes=a,e;case rs:return e=vn(13,t,n,i),e.elementType=rs,e.lanes=a,e;case is:return e=vn(19,t,n,i),e.elementType=is,e.lanes=a,e;case sd:return to(t,i,a,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case ad:o=10;break e;case od:o=9;break e;case ll:o=11;break e;case ul:o=14;break e;case it:o=16,r=null;break e}throw Error(B(130,e==null?e:typeof e,""))}return n=vn(o,t,n,i),n.elementType=e,n.type=r,n.lanes=a,n}function Mt(e,n,t,r){return e=vn(7,e,r,n),e.lanes=t,e}function to(e,n,t,r){return e=vn(22,e,r,n),e.elementType=sd,e.lanes=t,e.stateNode={isHidden:!1},e}function Go(e,n,t){return e=vn(6,e,null,n),e.lanes=t,e}function $o(e,n,t){return n=vn(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function Em(e,n,t,r,i){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ko(0),this.expirationTimes=ko(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ko(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function Hl(e,n,t,r,i,a,o,s,l){return e=new Em(e,n,t,s,l),n===1?(n=1,a===!0&&(n|=8)):n=0,a=vn(3,null,null,n),e.current=a,a.stateNode=e,a.memoizedState={element:r,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Al(a),e}function _m(e,n,t){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Jt,key:r==null?null:""+r,children:e,containerInfo:n,implementation:t}}function ep(e){if(!e)return _t;e=e._reactInternals;e:{if(Ht(e)!==e||e.tag!==1)throw Error(B(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(tn(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(B(171))}if(e.tag===1){var t=e.type;if(tn(t))return qd(e,t,n)}return n}function np(e,n,t,r,i,a,o,s,l){return e=Hl(t,r,!0,e,i,a,o,s,l),e.context=ep(null),t=e.current,r=Je(),i=vt(t),a=Yn(r,i),a.callback=n??null,gt(t,a,i),e.current.lanes=i,Ai(e,i,r),rn(e,r),e}function ro(e,n,t,r){var i=n.current,a=Je(),o=vt(i);return t=ep(t),n.context===null?n.context=t:n.pendingContext=t,n=Yn(a,o),n.payload={element:e},r=r===void 0?null:r,r!==null&&(n.callback=r),e=gt(i,n,o),e!==null&&(An(e,i,o,a),oa(e,i,o)),o}function Oa(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function vc(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function Vl(e,n){vc(e,n),(e=e.alternate)&&vc(e,n)}function km(){return null}var tp=typeof reportError=="function"?reportError:function(e){console.error(e)};function Wl(e){this._internalRoot=e}io.prototype.render=Wl.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(B(409));ro(e,n,null,null)};io.prototype.unmount=Wl.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;Gt(function(){ro(null,e,null,null)}),n[Jn]=null}};function io(e){this._internalRoot=e}io.prototype.unstable_scheduleHydration=function(e){if(e){var n=Cd();e={blockedOn:null,target:e,priority:n};for(var t=0;t<ot.length&&n!==0&&n<ot[t].priority;t++);ot.splice(t,0,e),t===0&&Nd(e)}};function Yl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function ao(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function yc(){}function xm(e,n,t,r,i){if(i){if(typeof r=="function"){var a=r;r=function(){var u=Oa(o);a.call(u)}}var o=np(n,r,e,0,null,!1,!1,"",yc);return e._reactRootContainer=o,e[Jn]=o.current,gi(e.nodeType===8?e.parentNode:e),Gt(),o}for(;i=e.lastChild;)e.removeChild(i);if(typeof r=="function"){var s=r;r=function(){var u=Oa(l);s.call(u)}}var l=Hl(e,0,!1,null,null,!1,!1,"",yc);return e._reactRootContainer=l,e[Jn]=l.current,gi(e.nodeType===8?e.parentNode:e),Gt(function(){ro(n,l,t,r)}),l}function oo(e,n,t,r,i){var a=t._reactRootContainer;if(a){var o=a;if(typeof i=="function"){var s=i;i=function(){var l=Oa(o);s.call(l)}}ro(n,o,e,i)}else o=xm(t,n,e,i,r);return Oa(o)}Id=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var t=Br(n.pendingLanes);t!==0&&(fl(n,t|1),rn(n,Ae()),!(le&6)&&(_r=Ae()+500,St()))}break;case 13:Gt(function(){var r=Qn(e,1);if(r!==null){var i=Je();An(r,e,1,i)}}),Vl(e,1)}};pl=function(e){if(e.tag===13){var n=Qn(e,134217728);if(n!==null){var t=Je();An(n,e,134217728,t)}Vl(e,134217728)}};Ld=function(e){if(e.tag===13){var n=vt(e),t=Qn(e,n);if(t!==null){var r=Je();An(t,e,n,r)}Vl(e,n)}};Cd=function(){return ce};Rd=function(e,n){var t=ce;try{return ce=e,n()}finally{ce=t}};hs=function(e,n,t){switch(n){case"input":if(ss(e,t),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<t.length;n++){var r=t[n];if(r!==e&&r.form===e.form){var i=Qa(r);if(!i)throw Error(B(90));ud(r),ss(r,i)}}}break;case"textarea":dd(e,t);break;case"select":n=t.value,n!=null&&ur(e,!!t.multiple,n,!1)}};yd=zl;Td=Gt;var Sm={usingClientEntryPoint:!1,Events:[Ii,er,Qa,md,vd,zl]},Ur={findFiberByHostInstance:Ct,bundleType:0,version:"18.2.0",rendererPackageName:"react-dom"},wm={bundleType:Ur.bundleType,version:Ur.version,rendererPackageName:Ur.rendererPackageName,rendererConfig:Ur.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Zn.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=kd(e),e===null?null:e.stateNode},findFiberByHostInstance:Ur.findFiberByHostInstance||km,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.2.0-next-9e3b772b8-20220608"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var qi=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!qi.isDisabled&&qi.supportsFiber)try{Wa=qi.inject(wm),Mn=qi}catch{}}pn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Sm;pn.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Yl(n))throw Error(B(200));return _m(e,n,null,t)};pn.createRoot=function(e,n){if(!Yl(e))throw Error(B(299));var t=!1,r="",i=tp;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),n=Hl(e,1,!1,null,null,t,!1,r,i),e[Jn]=n.current,gi(e.nodeType===8?e.parentNode:e),new Wl(n)};pn.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(B(188)):(e=Object.keys(e).join(","),Error(B(268,e)));return e=kd(n),e=e===null?null:e.stateNode,e};pn.flushSync=function(e){return Gt(e)};pn.hydrate=function(e,n,t){if(!ao(n))throw Error(B(200));return oo(null,e,n,!0,t)};pn.hydrateRoot=function(e,n,t){if(!Yl(e))throw Error(B(405));var r=t!=null&&t.hydratedSources||null,i=!1,a="",o=tp;if(t!=null&&(t.unstable_strictMode===!0&&(i=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),n=np(n,null,e,1,t??null,i,!1,a,o),e[Jn]=n.current,gi(e),r)for(e=0;e<r.length;e++)t=r[e],i=t._getVersion,i=i(t._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[t,i]:n.mutableSourceEagerHydrationData.push(t,i);return new io(n)};pn.render=function(e,n,t){if(!ao(n))throw Error(B(200));return oo(null,e,n,!1,t)};pn.unmountComponentAtNode=function(e){if(!ao(e))throw Error(B(40));return e._reactRootContainer?(Gt(function(){oo(null,null,e,!1,function(){e._reactRootContainer=null,e[Jn]=null})}),!0):!1};pn.unstable_batchedUpdates=zl;pn.unstable_renderSubtreeIntoContainer=function(e,n,t,r){if(!ao(t))throw Error(B(200));if(e==null||e._reactInternals===void 0)throw Error(B(38));return oo(e,n,t,!1,r)};pn.version="18.2.0-next-9e3b772b8-20220608";function rp(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(rp)}catch(e){console.error(e)}}rp(),ed.exports=pn;var Kl=ed.exports,Tc=Kl;es.createRoot=Tc.createRoot,es.hydrateRoot=Tc.hydrateRoot;const Jl={commentDebug:{label:"Comment-out debug lines",defaultValue:!0},deleteComments:{label:"Delete comments",defaultValue:!1},includeEmmy:{label:"Include Emmy annotations",defaultValue:!0},useAlias:{label:"Use @type one-liner instead of @param/@return",defaultValue:!0},shouldDeleteLineBreaks:{label:"Delete extra linebreaks",defaultValue:!1,change:"deleteLineBreaks()"},avoidRepeatUntil:{label:"Use while loops instead of repeat...until",defaultValue:!1},deleteNatives:{label:"Comment-out native declarations",defaultValue:!0},exportPublicApis:{label:"Export public APIs",description:"Keeps public functions and methods available under their scope-prefixed _G names while preserving their local names for code inside the library.",defaultValue:!0},preserveAssignmentAlignment:{label:"Preserve assignment alignment",description:"Keeps the original spacing before assignment operators in globals, locals, and struct fields so aligned values remain aligned in Lua.",defaultValue:!1},includeWatermark:{label:"Include conversion watermark",description:"Adds a final comment identifying generated Lua as converted by vJass2Lua.",defaultValue:!0}},ip=Object.keys(Jl),bm=Object.fromEntries(ip.map(e=>[e,Jl[e].defaultValue])),ja=e=>{var t,r,i;let n=((t=e[0])==null?void 0:t.text)==="."?1:0;if(((r=e[n++])==null?void 0:r.kind)!=="word")return!1;for(;n<e.length;){const a=e[n++].text;if(a==="(")return!0;if(a==="."||a===":"){if(((i=e[n++])==null?void 0:i.kind)!=="word")return!1}else if(a==="["){let o=1;for(;n<e.length&&o;){const s=e[n++].text;s==="["&&o++,s==="]"&&o--}if(o)return!1}else return!1}return!1},Am={"'":"'","\\":"\\",n:`
`,r:"\r",t:"	"},ap=e=>{if(e.kind!=="string"||!e.text.startsWith("'")||!e.text.endsWith("'"))return;let n="";for(let t=1;t<e.text.length-1;t++){const r=e.text[t];if(r==="\\"&&++t===e.text.length-1)return;const i=r==="\\"?Am[e.text[t]]:r;if(i===void 0||i.charCodeAt(0)>127)return;n+=i}return n},ne=(e,n="jass")=>{const t=[];let r=0;for(;r<e.length;){const i=r,a=e[r];if(/\s/.test(a)){r++;continue}if(n==="lua"&&e.startsWith("--[[",r)){const o=e.indexOf("]]",r+4);r=o<0?e.length:o+2,t.push({kind:"comment",text:e.slice(i,r),start:i,end:r});continue}if(e.startsWith(n==="lua"?"--":"//",r)||n==="jass"&&e.startsWith("--!",r)){for(r+=2;r<e.length&&e[r]!==`
`;)r++;t.push({kind:"comment",text:e.slice(i,r),start:i,end:r});continue}if(n==="jass"&&e.startsWith("/*",r)){for(r+=2;r<e.length&&!e.startsWith("*/",r);)r++;r=Math.min(e.length,r+2),t.push({kind:"comment",text:e.slice(i,r),start:i,end:r});continue}if(a==='"'||a==="'"){const o=a;for(r++;r<e.length;)if(e[r]==="\\")r+=2;else if(e[r++]===o)break;t.push({kind:"string",text:e.slice(i,r),start:i,end:r});continue}if(/[A-Za-z_$]/.test(a)){for(r++;r<e.length&&/[A-Za-z0-9_$]/.test(e[r]);)r++;t.push({kind:"word",text:e.slice(i,r),start:i,end:r});continue}if("+-*/=<>!&|".includes(a)){r++,r<e.length&&"=<>|&".includes(e[r])&&r++,t.push({kind:"operator",text:e.slice(i,r),start:i,end:r});continue}r++,t.push({kind:"other",text:a,start:i,end:r})}return t},Ql=e=>ne(e).filter(n=>n.kind==="comment"&&n.text.startsWith("/*")).reduceRight((n,t)=>{const r=e.lastIndexOf(`
`,t.start-1)+1,i=e.indexOf(`
`,t.end),a=e.slice(r,t.start).trim(),o=e.slice(t.end,i<0?void 0:i).trim(),s=t.text.slice(2,-2).split(`
`),l=a&&o?" ":o?`
`.repeat(s.length-1)+" ":s.map(u=>`//${u}`).join(`
`);return n.slice(0,t.start)+l+n.slice(t.end)},e),op={globals:["endglobals"],function:["endfunction"],method:["endmethod","endfunction"],library:["endlibrary"],scope:["endscope"],struct:["endstruct"],module:["endmodule"],interface:["endinterface"],textmacro:["endtextmacro"],zinc:["endzinc"],novjass:["endnovjass"]},Dm=new Set(["globals","function","method","library","scope","struct","module","interface","textmacro","zinc","novjass"]),Vr=(e,n)=>{const t=e.lastIndexOf(`
`,n-1);return t<0?0:t+1},Ys=(e,n)=>{const t=e.indexOf(`
`,n);return t<0?e.length:t},Ua=(e,n)=>e.slice(0,n).split(`
`).length,Im=(e,n)=>{const t=Vr(e,n.start),r=Ys(e,n.start);return ne(e.slice(t,r)).filter(i=>i.kind!=="comment")},Lm=e=>{if(e.kind!=="comment")return;const n=e.text.trim();if(!n.startsWith("//!")&&!n.startsWith("--!"))return;const t=n.slice(3).trim().split(" ").filter(Boolean);return{command:t[0]??"",words:t}},Cm=(e,n)=>{if(n==="textmacro")return"textmacro";if(n==="zinc")return"zinc";if(n==="novjass")return"novjass";const t=e.map(o=>o.text);if(t[0]==="globals")return"globals";const r=t.indexOf("function"),i=t.slice(0,Math.max(r,0));if(r>=0&&(r===0||i.every(o=>["private","public","stub","constant"].includes(o))))return t[r+1]==="interface"?"interface":"function";if(t.includes("method"))return"method";if(t[0]==="library"||t[1]==="library")return"library";if(t[0]==="scope"||t[1]==="scope")return"scope";if(t[0]==="struct"||t[1]==="struct")return"struct";if(t[0]==="module"||t[1]==="module")return"module";if(t[0]==="interface"||t[1]==="interface")return"interface"},Rm=e=>{for(const[n,t]of Object.entries(op))if(t!=null&&t.includes(e))return n},Ec=(e,n,t,r)=>({kind:e,header:n.slice(t,r).trimEnd(),body:"",children:[],location:{start:t,end:r,line:Ua(n,t)},bodyLocation:{start:r,end:r,line:Ua(n,r)}}),Fa=e=>{var s,l;const n={kind:"program",source:e,children:[],diagnostics:[]},t=[],r=ne(e),i=u=>{var f;const d=(f=t.at(-1))==null?void 0:f.node;d?d.children.push(u):n.children.push(u)};for(const u of r){if(!(u.start===Vr(e,u.start)||e.slice(Vr(e,u.start),u.start).trim()===""))continue;const f=Lm(u);if(((s=t.at(-1))==null?void 0:s.node.kind)==="novjass"&&(f==null?void 0:f.command)!=="endnovjass")continue;if(f){f.command==="endzinc"||f.command==="endnovjass"||f.command==="endtextmacro"?o(f.command.slice(3),u):Dm.has(f.command)&&a(f.command,u.start,u.end);continue}if(u.kind!=="word")continue;const p=u.text,m=Rm(p);if(m){o(m,u);continue}const T=Im(e,u),_=Cm(T);if(_){if(_==="method"&&((l=t.at(-1))==null?void 0:l.node.kind)==="interface")continue;_==="interface"&&T.some(y=>y.text==="function")&&T.some(y=>y.text==="interface")?i(Ec(_,e,Vr(e,u.start),Ys(e,u.start))):a(_,Vr(e,u.start),Ys(e,u.start))}}for(const u of t)n.diagnostics.push(`Unclosed ${u.node.kind} at line ${u.node.location.line}`),u.node.body=e.slice(u.node.bodyLocation.start),u.node.location.end=e.length,u.node.bodyLocation.end=e.length;return n;function a(u,d,f){const p=Ec(u,e,d,f);p.bodyLocation.start=Math.min(e.length,f+(e[f]===`
`?1:0)),i(p),t.push({node:p,closeWords:op[u]??[]})}function o(u,d){const f=t.at(-1);if(!f){n.diagnostics.push(`Unexpected ${d.text} at line ${Ua(e,d.start)}`);return}if(!f.closeWords.includes(d.text)&&u!==f.node.kind){n.diagnostics.push(`Expected ${f.closeWords.join(" or ")} but found ${d.text} at line ${Ua(e,d.start)}`);return}t.pop();const p=d.end;f.node.body=e.slice(f.node.bodyLocation.start,d.start),f.node.location.end=p,f.node.bodyLocation.end=d.start}},Nm={bool:"boolean",int:"integer",real:"real",void:"nothing"},sr=e=>Nm[e]??e,Pm=e=>{let n=0;const t=ne(e).filter(a=>(a.text==="("&&n++,a.text===")"&&n--,a.kind==="other"&&["{","}",";"].includes(a.text)&&(a.text!==";"||n===0)));if(!t.length)return[e];const r=[];let i=0;for(const a of t)e.slice(i,a.start).trim()&&r.push(e.slice(i,a.start)),r.push(a.text),i=a.end;return e.slice(i).trim()&&r.push(e.slice(i)),r},Mm=e=>e.split(",").map(n=>n.trim()).filter(Boolean).map(n=>{const t=ne(n).filter(a=>a.kind==="word").map(a=>a.text),r=sr(t[0]??"handle"),i=t[1]??"value";return`${r} ${i}`}),Om=(e,n)=>{const t=e.indexOf("("),r=e.lastIndexOf(")");if(t<0||r<t)return;const i=e.slice(0,t).trim(),a=ne(i).filter(f=>f.kind==="word").map(f=>f.text),o=a.at(-1);if(!o)return;const s=e.indexOf("->",r),l=s>=0?sr(e.slice(s+2).trim()):"nothing",u=Mm(e.slice(t+1,r)),d=a.filter(f=>["public","private","static"].includes(f));return`${d.length?d.join(" ")+" ":""}${n} ${o} takes ${u.length?u.join(", "):"nothing"} returns ${l}`},jm=e=>{const n=ne(e).filter(t=>t.kind!=="comment");return n.some((t,r)=>{var i;return t.kind==="word"&&t.text==="function"&&((i=n[r+1])==null?void 0:i.text)==="("})},Nn=e=>{var r,i,a,o,s,l;const n=ne(e),t=[];for(let u=0;u<n.length;u++){const d=n[u];if(d.kind==="operator"&&["&&","||"].includes(d.text)&&t.push([((r=n[u-1])==null?void 0:r.end)??d.start,((i=n[u+1])==null?void 0:i.start)??d.end,d.text==="&&"?" and ":" or "]),d.kind==="operator"&&d.text==="!"&&t.push([d.start,d.end,"not "]),d.text===":"&&((a=n[u-1])==null?void 0:a.kind)==="word"&&((o=n[u+1])==null?void 0:o.kind)==="word"){const f=n[u-1],p=n[u+1];t.push([f.start,p.end,`${p.text}[${f.text}]`]),u++}if(d.kind==="operator"&&["+=","-=","*=","/="].includes(d.text)&&((s=n[0])==null?void 0:s.kind)==="word"){const f=Nn(e.slice(0,d.start)).trim();t.push([n[u-1].end,((l=n[u+1])==null?void 0:l.start)??d.end,` = ${f} ${d.text[0]} `])}}return t.reduceRight((u,[d,f,p])=>u.slice(0,d)+p+u.slice(f),e)},Bo=(e,n)=>{var t,r,i;return((t=e[n])==null?void 0:t.kind)==="word"&&((r=e[n+1])==null?void 0:r.text)==="["&&((i=e[n+2])==null?void 0:i.text)==="]"},_c=new Set(["int","bool","real","integer","boolean"]),Ho=(e,n)=>{const t=ne(e.slice(n));let r=0;for(const i of t)if(i.text==="("&&r++,i.text===")"&&(r--,r===0))return n+i.start;return-1},Dt=e=>{var i;const n=Nn(e).trim(),t=ne(n).filter(a=>a.kind!=="comment"),r=((i=t[0])==null?void 0:i.text)??"";return t.some(a=>a.kind==="operator"&&a.text==="=")&&!["local","set","return","call","if","while","for","constant","integer","boolean","real","int","bool"].includes(r)?`set ${n}`:r!=="return"&&ja(t)?`call ${n}`:n},Vo=e=>{const n=[];let t=0,r=0;for(const i of ne(e))(i.text==="("||i.text==="[")&&r++,(i.text===")"||i.text==="]")&&r--,i.text===","&&r===0&&(n.push(e.slice(t,i.start).trim()),t=i.end);return n.push(e.slice(t).trim()),n.filter(Boolean)},Um=e=>{let n=!1;return ne(e).filter(t=>{if(t.kind!=="comment")return!1;const r=t.text.trim();return(r==="//! zinc"||r==="--! zinc")&&(n=!0),(r==="//! endzinc"||r==="--! endzinc")&&(n=!1),n&&r.startsWith("/*")}).reduceRight((t,{start:r,end:i,text:a})=>t.slice(0,r)+" "+`
`.repeat(a.split(`
`).length-1)+t.slice(i),e)},Xl=e=>{var _,A,y,g,h,S,x,b,D,C;const n=Um(e).split(/\r?\n/u),t=[];for(let $=0;$<n.length;$+=1){let N=n[$];const F=N.trim(),G=ne(F);let X=((_=G[0])==null?void 0:_.text)==="if"||((A=G[0])==null?void 0:A.text)==="elseif",L=0,R=-1;for(const P of G)P.text==="("&&L++,P.text===")"&&(L--,L===0&&(R=P.end));if(X=X&&R>=0&&!F.slice(R).trim(),X){const P=n[$+1];P&&P.trim()&&!P.trim().startsWith("{")&&(N=`${N} ${P.trim()}`,$+=1)}(y=t.at(-1))!=null&&y.trim().endsWith("&&")||(g=t.at(-1))!=null&&g.trim().endsWith("||")?t[t.length-1]+=` ${N.trim()}`:t.push(N)}const r=[],i=[],a=new Map,o=new Map,s=[];let l=!1,u=!1,d=0,f=!1,p=!1,m;const T=($,N=d)=>r.push(`${" ".repeat(4*Math.max(N,0))}${$}`);for(let $=0;$<t.length;$++){const N=t[$];let F=N;const G=F.trim();if(G==="//! zinc"||G==="--! zinc"){l=!0,u=!0;continue}if(l&&(G==="//! endzinc"||G==="--! endzinc")){for(;i.length;){const L=i.pop();d--,T(L==="function"?"endfunction":L==="method"?"endmethod":L==="anonymous"?"end":L==="library"?"endlibrary":L==="scope"?"endscope":L==="struct"?"endstruct":L==="module"?"endmodule":L==="while"?"endloop":"endif",d)}l=!1;continue}if(!l){r.push(N);continue}if(!G)continue;if(/^(?:(?:private|public)\s+)?constant\s+[\w$]+$/u.test(G)){m=G;continue}m&&(F=`${m} ${G}`,G.endsWith(";")&&(m=void 0));const X=Pm(F);for(let L=0;L<X.length;L+=1){const P=X[L].trim();if(!P||P===";")continue;if(f&&!/^else\b/u.test(P)&&(T("endif",d),f=!1),P==="}"){const J=o.get(i.length);J&&(T(J),o.delete(i.length));const ee=i.pop();if(d--,!ee){s.push(`Unexpected Zinc closing brace at line ${$+1}`);continue}const te=((h=X[L+1])==null?void 0:h.trim())??"";if(ee==="anonymous"){const pe=te.startsWith(")")?te.endsWith(";")?te.slice(0,-1):te:"";T(`end${pe}`,d),pe&&L++}else ee==="if"&&/^else\b/u.test(te)?f=!0:(T(ee==="function"?"endfunction":ee==="method"?"endmethod":ee==="library"?"endlibrary":ee==="scope"?"endscope":ee==="struct"?"endstruct":ee==="module"?"endmodule":ee==="while"?"endloop":"endif",d),ee==="while"&&p&&i.at(-1)==="inline-if"&&(i.pop(),d--,T("endif",d),p=!1));continue}if(P==="{"){(((S=r.at(-1))==null?void 0:S.trim())??"")==="else"&&i.push("if");continue}if(P==="else"){T("else"),d++,f=!1;continue}const U=P.endsWith("{")?P.slice(0,-1).trim():P;if(jm(U)&&((x=X[L+1])==null?void 0:x.trim())==="{"){T(Dt(U)),i.push("anonymous"),d++,L++;continue}const M=ne(U).filter(J=>J.kind==="word").map(J=>J.text),E=M.includes("function")?"function":M.includes("method")?"method":void 0;if(E){const J=Om(U,E);if(!J){s.push(`Unsupported Zinc function header at line ${$+1}`),T(U);continue}const ee=E==="function"&&i.at(-1)==="library"&&/^(?:private )?function onInit takes nothing returns nothing$/u.test(J);if(ee){const te=a.get(d-1);if(te!==void 0){const pe=ne(r[te]),me=pe[pe.findIndex(Pe=>Pe.text==="library")+1];r[te]=r[te].slice(0,me.end)+" initializer onInit"+r[te].slice(me.end)}}T(ee?"private function onInit takes nothing returns nothing":J),i.push(E),d++;continue}const w=X.some(J=>J.trim()==="{"),O=M.find(J=>["library","scope","struct","module"].includes(J));if(O&&(O!=="module"||w)){const J=O;J==="library"&&a.set(d,r.length);const ee=ne(U),te=ee.findIndex(Pe=>Pe.text===J)+1;let pe=Bo(ee,te)?U.slice(0,ee[te].end)+U.slice(ee[te+2].end):U;const me=ee.find((Pe,jn)=>jn<te&&Pe.text==="constant");me&&(pe=pe.slice(0,me.start)+pe.slice(me.end).trimStart()),T(pe),i.push(J),d++;continue}if(M[0]==="module"&&!w){T(`implement ${M[1]??"Anonymous"}`);continue}if(M[0]==="else"&&!/^else\s+while\b/u.test(U)){T("else");const J=U.slice(4).trim();J&&T(Dt(J),d+1),T("endif"),f=!1;continue}if(M[0]==="for"){const J=U.indexOf("("),ee=Ho(U,J),te=J>=0&&ee>J?U.slice(J+1,ee).split(";").map(jn=>jn.trim()):[],pe=ee>0?U.slice(ee+1).trim():"";if(te.length!==3){s.push(`Unsupported Zinc for loop at line ${$+1}`),T(Nn(U));continue}const me=ne(te[0]),Pe=me[0];T(Pe&&_c.has(Pe.text)&&((b=me[1])==null?void 0:b.kind)==="word"?`local ${sr(Pe.text)} ${Nn(te[0].slice(Pe.end)).trim()}`:Dt(te[0])),T("loop"),T(`exitwhen not (${Nn(te[1])})`,d+1),d++,i.push("while"),pe?(T(Dt(pe),d),T(Dt(te[2]),d),d--,i.pop(),T("endloop",d)):o.set(i.length,Dt(te[2]));continue}const H=(J,ee)=>{const te=ee.indexOf("while",J.length),pe=ee.indexOf("(",te),me=Ho(ee,pe);if(te<0||pe<0||me<0)return!1;const Pe=Nn(ee.slice(pe+1,me));return T(J==="else"?"else":`if ${Nn(ee.slice(J.length,ee.indexOf("while",J.length))).trim()} then`,J==="else"?Math.max(d-1,0):d),J!=="else"&&(i.push("inline-if"),d++),T("loop"),T(`exitwhen not (${Pe})`,d+1),i.push("while"),d++,J==="else"&&(p=!0),!0};if(M[0]==="if"||M[0]==="while"||M[0]==="static"&&M[1]==="if"){const J=M[0]==="static"?"if":M[0],ee=U.indexOf("("),te=Ho(U,ee),pe=ee>=0&&te>ee?Nn(U.slice(ee+1,te)):"true",me=te>0?U.slice(te+1).trim():"";if(J==="if"&&/^while\b/u.test(me)){H("if",U);continue}if(J==="while")T("loop"),T(`exitwhen not (${pe})`),i.push("while");else{const Pe=M[0]==="static"&&ne(pe).some(({kind:jn,text:Un})=>jn==="word"&&Un.startsWith("LIBRARY_"));T(`${Pe?"static ":""}if ${pe} then`),i.push("if")}d++,me&&(T(Dt(me),d),d--,i.pop(),J==="if"?f=!0:T("endloop",d));continue}if(M[0]==="else"&&/^else\s+while\b/u.test(U)){H("else",U);continue}if(i.at(-1)==="library"){const J=ne(U).filter(me=>me.kind!=="comment"),ee=J.findIndex(me=>!["private","public","constant"].includes(me.text)),te=J[ee],pe=J[ee+1];if(ee>=0&&(te==null?void 0:te.kind)==="word"&&(pe==null?void 0:pe.kind)==="word"){const me=J.slice(0,ee).map(Un=>Un.text),Pe=me.includes("public")?"public":"private",jn=me.includes("constant")?" constant":"";T("globals");for(const Un of Vo(U.slice(te.end))){const Ar=ne(Un),lo=Bo(Ar,0)?`array ${Ar[0].text}${Un.slice(Ar[2].end)}`:Un;T(`${Pe}${jn} ${sr(te.text)} ${Nn(lo)}`)}T("endglobals");continue}}const q=ne(U),K=((D=q[0])==null?void 0:D.text)==="constant"?1:0,Q=q[K],ge=Q&&_c.has(Q.text)&&Bo(q,K+1)?`${Q.text} array ${q[K+1].text}${U.slice(q[K+3].end)}`:U.slice(((C=q[K])==null?void 0:C.start)??0);let W=Nn(ge);const Z=ne(W).filter(J=>J.kind!=="comment"),ie=Z.filter(J=>J.kind==="word").map(J=>J.text),re=i.includes("function")||i.includes("method")||i.includes("anonymous"),de=["int","bool","real","integer","boolean"].includes(ie[0]??"")?ie[0]:void 0;if(de&&Vo(W.slice(de.length).trim()).length>1){for(const J of Vo(W.slice(de.length).trim()))T(`${re?"local ":""}${sr(de)} ${J}`);continue}Z.some(J=>J.kind==="operator"&&J.text==="=")&&!["local","set","return","call","if","while","for","constant","integer","boolean","real","int","bool"].includes(ie[0]??"")&&re&&(W=`set ${W}`),re&&["int","bool","real"].includes(ie[0]??"")&&(W=`local ${sr(ie[0])} ${W.slice(ie[0].length).trim()}`),re&&["integer","boolean","real"].includes(ie[0]??"")&&!W.startsWith("local ")&&(W=`local ${W}`),re&&ie[0]!=="return"&&ja(Z)&&(W=`call ${W}`),W.endsWith(";")&&(W=W.slice(0,-1).trimEnd()),T(W)}}return l&&s.push("Unclosed Zinc block"),{code:r.join(`
`),diagnostics:s,changed:u}},Ks=e=>{const{children:n}=Fa(Ql(Xl(e).code));for(const t of["library","struct","scope"])for(const r of n){if(r.kind!==t)continue;const i=ne(r.header).filter(({kind:o})=>o!=="comment"),a=i[i.findIndex(({text:o})=>o===t)+1];if((a==null?void 0:a.kind)==="word")return a.text}},kc=e=>{var r;const n=[],t=Fa(Ql(Xl(e).code));for(const{header:i,kind:a}of t.children){if(a!=="library")continue;const o=i.match(/^\s*(?:private\s+|public\s+)?library\s+([A-Za-z_]\w*)(.*)$/i);if(!o)continue;const s=(r=o[2].match(/\b(?:requires|needs|uses)\s+(.+?)(?=\s+initializer\b|\s+onInit\b|$)/i))==null?void 0:r[1],l=[],u=[];if(s)for(const d of s.split(",")){const f=d.trim().match(/^(optional\s+)?([A-Za-z_]\w*)/i);if(!f)continue;const p=f[1]?u:l;p.includes(f[2])||p.push(f[2])}n.push({library:o[1],required:l,optional:u})}return n},Fm=(e,n=[])=>{const t=e.flatMap(kc),r=new Set([...t,...n.flatMap(kc)].map(({library:o})=>o)),i=new Set,a=new Set;for(const o of t)o.required.forEach(s=>{r.has(s)||i.add(s)}),o.optional.forEach(s=>{r.has(s)||a.add(s)});return{missingRequired:[...i],skippedOptional:[...a]}},zm=new Map([["real","number"],["code","function"]]),Ot=e=>zm.get(e)??e,Gm=e=>(e==null?void 0:e.kind)==="word",sp=e=>{switch(e){case"integer":case"real":return"__jarray(0)";case"boolean":return"__jarray(false)";case"string":return"__jarray('')";default:return"{}"}},ri=e=>ne(e).filter(n=>n.kind!=="comment"),xc=(e,n)=>n.reduceRight((t,[r,i,a])=>t.slice(0,r)+a+t.slice(i),e),on=(e,n=!1,t=!1,r=new Set)=>{var d;const i=e.trim(),a=ne(i).filter(f=>f.kind!=="comment"),o=[];for(const[f,p]of a.entries()){p.kind==="word"&&p.text==="null"&&o.push([p.start,p.end,"nil"]),p.kind==="word"&&p.text==="function"&&((d=a[f+1])==null?void 0:d.kind)==="word"&&o.push([p.start,a[f+1].start,""]);const m=ap(p);(m==null?void 0:m.length)===1&&o.push([p.start,p.end,String(m.charCodeAt(0))]),(m==null?void 0:m.length)===4&&o.push([p.start,p.end,`FourCC(${p.text})`]),p.kind==="operator"&&p.text==="!="&&o.push([p.start,p.end,"~="]),n&&p.kind==="operator"&&p.text==="/"&&o.push([p.start,p.end,"//"])}const s=xc(i,o),l=ne(s).filter(f=>f.kind!=="comment"),u=[];for(let f=0;f<l.length;f++){const p=l[f];if(p.kind!=="operator"||p.text!=="+")continue;const m=l[f-1],T=l[f+1],_=(m==null?void 0:m.kind)==="string"||(T==null?void 0:T.kind)==="string"||(m==null?void 0:m.kind)==="word"&&r.has(m.text)||(T==null?void 0:T.kind)==="word"&&r.has(T.text);(t||_)&&u.push([p.start,p.end,".."])}return xc(s,u).trim()},$m=(e,n,t)=>{var s,l,u,d;const r=[],i=new Set,a=new Set,o=[];if(((s=e[n])==null?void 0:s.text)==="nothing")return{names:r,integers:i,strings:a,annotations:o};for(let f=n;f<t;){if(e[f].text===","){f++;continue}const p=(l=e[f])==null?void 0:l.text,m=((u=e[f+1])==null?void 0:u.text)==="array",T=(d=e[f+(m?2:1)])==null?void 0:d.text;if(!p||!T)break;r.push(T),p==="integer"&&i.add(T),p==="string"&&a.add(T),o.push({name:T,type:`${Ot(p)}${m?"[]":""}`}),f+=m?3:2}return{names:r,integers:i,strings:a,annotations:o}},Sc=e=>{const n=ne(e).find(t=>t.kind==="comment");return n?e.slice(0,n.start).trimEnd():e},Bm=(e,n)=>{const t=new Map,r=[],i=e.map(o=>{var s;return(s=ri(o)[0])==null?void 0:s.text});let a;for(const[o,s]of i.entries()){if(!s)continue;const l=r.at(-1);l&&l.first===void 0&&(l.first=o),s==="loop"&&r.push({start:o}),s==="endloop"&&l&&(r.pop(),l.first!==void 0&&i[l.first]==="exitwhen"?t.set(l.start,{index:l.first,kind:"head",end:o}):!n&&a!==void 0&&i[a]==="exitwhen"&&t.set(l.start,{index:a,kind:"tail",end:o})),a=o}return t},Hm=e=>{var t,r;const n=ri(e);if(((t=n[0])==null?void 0:t.text)==="not"&&((r=n[1])==null?void 0:r.text)==="("){let i=0;for(const[a,o]of n.entries())if(o.text==="("&&i++,o.text===")"&&--i===0){if(a===n.length-1)return e.slice(n[1].start);break}}return`not (${e})`},kr=(e,n={})=>{var T,_,A,y,g,h,S,x,b,D,C;const t=" ".repeat(n.spacing??4),r=e.split(/\r\n|\n|\r/),i=Bm(r,n.avoidRepeatUntil??!1),a=new Map([...i.values()].map($=>[$.index,$])),o=new Map,s=[],l=new Set(n.integerNames),u=new Set(n.stringNames);let d=0,f="nothing",p=!1;const m=($,N=d)=>s.push(t.repeat(Math.max(0,N))+$);for(const[$,N]of r.entries()){const F=Sc(N);let G=F.trimStart();const X=N.slice(N.indexOf(F)+F.length).trim();let L=ri(G);if(L.length===0){X?m("--"+X.slice(2)):s.length&&s.at(-1)!==""&&s.push("");continue}if(L[0].text==="static"&&((T=L[1])==null?void 0:T.text)==="if"&&(G=G.slice(L[1].start),L=ri(G)),L[0].text==="debug"&&L[1]){if(n.commentDebug!==!1){m("-- "+G);continue}G=G.slice(L[1].start),L=ri(G)}const R=L[0].text;if(R==="function"&&((_=L[1])==null?void 0:_.text)==="("){m(on(G,!1,!1,u));continue}if(R==="function"||R==="native"&&n.deleteNatives===!1){const P=L.findIndex(w=>w.text==="takes"),U=L.findIndex(w=>w.text==="returns"),M=((A=L[1])==null?void 0:A.text)??"anonymous",E=$m(L,P+1,U);if(f=((y=L[U+1])==null?void 0:y.text)??"nothing",E.integers.forEach(w=>l.add(w)),E.strings.forEach(w=>u.add(w)),n.useAlias){const w=E.annotations.map(({name:H,type:q})=>`${H}: ${q}`).join(", "),O=f==="nothing"?"":`:${Ot(f)}`;(w||O)&&m(`---@type fun(${w})${O}`,0)}else E.annotations.forEach(({name:w,type:O})=>m(`---@param ${w} ${O}`,0)),f!=="nothing"&&m(`---@return ${Ot(f)}`,0);if(R==="native"){m(`function ${M}(${E.names.join(", ")}) end -- native stub`,0),l.clear(),u.clear(),f="nothing";continue}m(`function ${M}(${E.names.join(", ")})`,0),d=1;continue}if(R==="endfunction"){d=0,m("end",0),l.clear(),u.clear(),f="nothing";continue}if(R==="globals"){p=!0;continue}if(R==="endglobals"){p=!1;continue}if(R==="native"){m("-- "+F);continue}if(R==="hook"&&L[1]&&L[2]){m(`vJass.hook('${L[1].text}', ${G.slice(L[2].start)})`);continue}if(!(R==="keyword"||((g=L[1])==null?void 0:g.text)==="keyword")){if(R==="type"&&((h=L[2])==null?void 0:h.text)==="extends"){m(`---@class ${L[1].text}: ${Ot(((S=L[3])==null?void 0:S.text)??"handle")}`);continue}if(p&&Gm(L[0])){const P=R==="private"||R==="public"?R:void 0,U=P?1:0,M=((x=L[U])==null?void 0:x.text)==="constant",E=U+Number(M),w=(b=L[E])==null?void 0:b.text,O=((D=L[E+1])==null?void 0:D.text)==="array",H=L[E+(O?2:1)],q=H==null?void 0:H.text;if(q){const K=L.find(ge=>ge.text==="=");w==="integer"&&l.add(q),w==="string"&&u.add(q);const Q=K?on(G.slice(K.end),w==="integer",w==="string",u):O?sp(w):"nil",ae=n.preserveAssignmentAlignment&&K&&H&&G.slice(H.end,K.start)||" ";if(m(`${P?"local ":""}${q}${ae}= ${Q}`,0),P==="public"&&n.publicPrefix){const ge=n.publicPrefixExpression?`${n.publicPrefixExpression}${q}'`:`'${n.publicPrefix}${q}'`;m(M||O?`_G[${ge}] = ${q}`:`GlobalRemap(${ge}, function() return ${q} end, function(value) ${q} = value end)`,0)}continue}}if(R==="local"){const P=((C=L[1])==null?void 0:C.text)??"any",U=L[2],M=(U==null?void 0:U.text)??"value",E=L.find(H=>H.text==="="),w=(E==null?void 0:E.start)??-1;P==="integer"&&l.add(M),P==="string"&&u.add(M);const O=n.preserveAssignmentAlignment&&E&&U&&G.slice(U.end,w)||" ";m(`local ${M}${w>=0?`${O}= ${on(G.slice(w+1),P==="integer",P==="string",u)}`:""}`);continue}if(R==="set"||R==="call"){const P=R==="set"?L.find(M=>M.kind==="operator"&&M.text==="="):void 0,U=G.slice(R.length,P==null?void 0:P.start).trim();m(P?`${on(U)} = ${on(G.slice(P.end),l.has(U),u.has(U),u)}`:on(U,!1,!1,u));continue}if(R==="return"){const P=G.slice(6).trim();m(P?`return ${on(P,f==="integer",f==="string",u)}`:"return");continue}if(R==="if"){const P=L.find(U=>U.kind==="word"&&U.text==="then");m(`if ${on(G.slice(2,P==null?void 0:P.start),!1,!1,u)} then`),d++;continue}if(R==="elseif"){d--;const P=L.find(U=>U.kind==="word"&&U.text==="then");m(`elseif ${on(G.slice(6,P==null?void 0:P.start),!1,!1,u)} then`),d++;continue}if(R==="else"){d--,m("else"),d++;continue}if(R==="endif"||R==="endloop"){d--;const P=R==="endloop"?o.get($):void 0;m(P===void 0?"end":`until ${P}`);continue}if(R==="loop"){const P=i.get($);if((P==null?void 0:P.kind)==="head"){const U=Sc(r[P.index]).trimStart(),M=on(U.slice(8),!1,!1,u);m(`while ${Hm(M)} do`)}else m((P==null?void 0:P.kind)==="tail"?"repeat":"while true do");d++;continue}if(R==="exitwhen"){const P=on(G.slice(8),!1,!1,u),U=a.get($);(U==null?void 0:U.kind)==="tail"&&o.set(U.end,P),U||m(`if ${P} then break end`);continue}m(on(G,!1,!1,u))}}for(;s.at(-1)==="";)s.pop();return s.join(`
`)},Vm=e=>{const n=new Set(["library","endlibrary","scope","endscope","struct","endstruct","module","endmodule","//!","textmacro","zinc"]);return!e.includes("//!")&&!ne(e).some(t=>t.kind==="word"&&n.has(t.text))},Wm=new Set(["zinc","textmacro"]),qn=e=>ne(e).filter(n=>n.kind==="word"||n.kind==="other").map(n=>n.text),Ke=(e,n,t)=>e.split(`
`).map(r=>r.trim()?t.repeat(n)+r:r).join(`
`),ii=(e,n,t)=>ne(e).filter(i=>i.kind==="word"&&i.text===n).map(i=>[i.start,i.end,t]).reduceRight((i,[a,o,s])=>i.slice(0,a)+s+i.slice(o),e),Ym=new Set(["and","or","not","if","elseif","exitwhen","return","set","call"]),Km=(e,n,t,r)=>{var o,s,l,u,d,f,p,m,T;if(!n.receiver)return e;const i=ne(e).filter(_=>_.kind!=="comment"),a=[];for(let _=0;_<i.length;_++){const A=i[_];if(A.kind!=="word")continue;const y=i[_-1],g=((o=i[_+1])==null?void 0:o.text)==="(";if((y==null?void 0:y.text)==="."||(y==null?void 0:y.text)===":"){const h=i[_-2];if(!(h&&(h.kind==="word"&&!Ym.has(h.text)||h.text===")"||h.text==="]"))&&y.text==="."){const b=((s=n.staticFields)==null?void 0:s.has(A.text))||g&&((l=n.staticMethods)==null?void 0:l.has(A.text))||!t?n.receiver:"self",D=b==="self"&&g?":":".";a.push([y.start,y.end,`${b}${D}`])}else y.text==="."&&(h==null?void 0:h.text)==="self"&&t&&g&&((u=n.instanceMethods)!=null&&u.has(A.text))&&((d=i[_-3])==null?void 0:d.text)!=="."&&a.push([y.start,y.end,":"]);continue}r.has(A.text)||((f=n.staticFields)!=null&&f.has(A.text)||g&&((p=n.staticMethods)!=null&&p.has(A.text))?a.push([A.start,A.start,`${n.receiver}.`]):t&&g&&((m=n.instanceMethods)!=null&&m.has(A.text))?a.push([A.start,A.start,"self:"]):t&&((T=n.fields)!=null&&T.has(A.text))&&a.push([A.start,A.start,"self."]))}return a.reduceRight((_,[A,y,g])=>_.slice(0,A)+g+_.slice(y),e)},lp=e=>{const n=ne(e).filter(l=>l.kind!=="comment").map(l=>l.text),t=n.indexOf("function"),r=n.indexOf("method"),i=t>=0?t:r,a=i>=0?n[i+1]:void 0,o=n.indexOf("takes"),s=n.indexOf("returns");if(!(!a||o<0||s<0))return{name:a==="operator"?n.slice(i+2,o).join(""):a,isOperator:a==="operator",parameters:n.slice(o+1,s),returnType:n[s+1]??"nothing",isPrivate:n.slice(0,i).includes("private"),isPublic:n.slice(0,i).includes("public")}},up=e=>{const n=qn(e),t=n.findIndex(l=>l==="library"||l==="scope"),r=n[t+1]??"Anonymous",i=n.indexOf("initializer"),a=n.findIndex((l,u)=>u>t&&["requires","needs","uses"].includes(l)),o=i>=0?n[i+1]:void 0,s=[];if(a>=0){const l=n.slice(a+1).filter(u=>u!==",");for(let u=0;u<l.length;u++){const d=l[u]==="optional",f=d?l[++u]:l[u];f&&s.push({name:f,optional:d})}}return{name:r,initializer:o,requirements:s}},Jm=e=>{const n=[];for(let t=0;t<e.length;){if(e[t]===","){t++;continue}const r=e[t],i=e[t+1]==="array",a=e[t+(i?2:1)];if(!r||!a||r==="nothing")break;n.push({name:a,type:`${Ot(r)}${i?"[]":""}`}),t+=i?3:2}return n},wc=new Set(["call","debug","else","elseif","end","endif","endloop","exitwhen","if","local","loop","return","set","then","while"]),cp=e=>{var l,u,d;const n=ne(e).filter(f=>f.kind!=="comment"),t=n.filter(f=>f.kind==="word").map(f=>f.text);if(n.length<2||wc.has(t[0]??"")||t.includes("function")||t.includes("method"))return;let r=0;for(;["constant","private","public","readonly","static","stub"].includes(t[r]??"");)r++;const i=t[r];if(!i||wc.has(i)||i==="keyword")return;const a=t[r+1]==="array",o=t[r+(a?2:1)];if(!i||!o||!/^[A-Za-z_$][\w$]*$/u.test(o)||((l=n[r+(a?2:1)])==null?void 0:l.text)!==o)return;const s=n.find(f=>f.kind==="operator"&&f.text==="=");return{name:o,isPrivate:t.slice(0,r).includes("private"),isStatic:t.slice(0,r).includes("static"),type:`${Ot(i)}${a?"[]":""}`,value:s?on(e.slice(s.end,(u=n.at(-1))==null?void 0:u.end)):a?sp(i):"nil",assignmentGap:s?e.slice(((d=n.find(f=>f.text===o))==null?void 0:d.end)??s.start,s.start):" "}},bc=(e,n,t)=>{const r=" ".repeat(t.spacing??4);return e.split(/\r?\n/u).map(i=>{var l,u,d,f;const a=i.trim();if(!a)return"";const o=qn(a);if(o[1]==="keyword"||o[0]==="keyword")return"";if(o[0]==="implement"){const p=o[o[1]==="optional"?2:1];if(!p)return"";const m=(l=n.resolveModule)==null?void 0:l.call(n,p,n.moduleScope??"");if(!m)return o[1]==="optional"?"":`${r.repeat(n.indent)}vJass.implement('${p}', ${n.scopePrefix??"''"}, ${n.receiver})`;if((u=n.expandingModules)!=null&&u.has(m.node))return(d=n.diagnostics)==null||d.push(`Circular module implementation involving ${p}`),"";const T=`'${m.scope?m.scope+"_":""}'`,_=`${r.repeat(n.indent)}vJass.implement('${p}', ${T}, ${n.receiver})`;return!n.expandingModules&&m.program===n.owner&&m.scope===(n.moduleScope??"")&&m.node.location.end<=(n.classStart??0)?_:`${dp(m.program,m.node,{...n,moduleScope:m.scope,scopePrefix:T,expandingModules:new Set([...n.expandingModules??[],m.node])},t)}
${_}`}const s=cp(a);if(s&&n.receiver){const p=ii(s.value,"thistype",n.receiver),m=ii(s.type,"thistype",n.receiver),T=(f=n.privateFields)!=null&&f.has(s.name)?`local ${s.name}`:`${n.receiver}.${s.name}`,_=t.preserveAssignmentAlignment&&s.assignmentGap||" ";return`${r.repeat(n.indent)}${T}${_}= ${p} ---@type ${m}`}return Ke(kr(a,t),n.indent,r)}).join(`
`)},dp=(e,n,t,r)=>{var F;const i=" ".repeat(r.spacing??4),a=qn(n.header),o=a.includes("module")?"module":"struct",s=a.indexOf(o),l=a[s+1]??"Anonymous",u=a.slice(0,s).find(G=>G==="public"||G==="private")??"",d=a.indexOf("extends"),f=d>=0&&a[d+1]!=="array"?a[d+1]:"",p=new Map,m=new Set,T=new Map,_=G=>{G.split(/\r?\n/u).forEach(X=>{const L=cp(X.trim());if(L){const R=o==="module"&&L.isPrivate?T:p;R.set(L.name,L.type),L.isStatic&&R===p&&m.add(L.name)}})};let A=n.bodyLocation.start;for(const G of n.children)_(e.source.slice(A,G.location.start)),A=G.location.end;_(e.source.slice(A,n.bodyLocation.end));const y=new Map,g=new Set,h=new Set;for(const G of n.children){const X=qn(G.header),L=X.indexOf("method");if(L<0)continue;const R=X.slice(0,L),P=R.includes("static");if(X[L+1]==="operator"){const U=(F=lp(G.header))==null?void 0:F.name;if(U&&!U.startsWith("[")){const M=U.endsWith("=")?U.slice(0,-1):U;p.set(M,"any"),P&&m.add(M)}continue}o==="module"&&R.includes("private")?y.set(X[L+1],P):P?h.add(X[L+1]):g.add(X[L+1])}const S={...t,owner:e,classStart:n.location.start,indent:t.indent+1,className:l,classKind:o,receiver:o==="module"?"thistype":l,instanceMethods:g,staticMethods:h,staticFields:m,fields:p,privateFields:T,privateMethods:y},x=[];let b=n.bodyLocation.start;for(const G of n.children){const X=e.source.slice(b,G.location.start);X.trim()&&x.push(bc(X,S,r));const L=hp(e,G,S,r);L&&x.push(L),b=G.location.end}const D=e.source.slice(b,n.bodyLocation.end);D.trim()&&x.push(bc(D,S,r));const C=x.filter(Boolean).join(`
`);if(o==="module"){const G=t.moduleScope??"";return Ke([`vJass.module('${l}', '${u}', ${t.scopePrefix??"''"}, function(private, thistype)`,...fp(n.body,G).map(X=>i+X),C,"end)"].join(`
`),t.indent,i)}const $=`${u==="private"?"local ":""}${l} = Struct(${f}) ---@class ${l}${f?` : ${f}`:""}`,N=u==="public"&&t.publicPrefix?`${i.repeat(t.indent)}_G[SCOPE_PREFIX .. '${l}'] = ${l}`:"";return[Ke($,t.indent,i),N,C].filter(Boolean).join(`
`)},fp=(e,n,t=!1)=>{const r=new Set(ne(e).filter(i=>i.kind==="word").map(i=>i.text));return[["SCOPE_PREFIX","_"],["SCOPE_PRIVATE","__"]].flatMap(([i,a])=>r.has(i)||i==="SCOPE_PREFIX"&&t?[`local ${i} = '${n?n+a:""}' ---@type string`]:[])},Qm=(e,n,t)=>{const r=" ".repeat(t.spacing??4),i=qn(e.header),a=i.includes("function"),o=a?i[i.indexOf("interface")+1]??"Anonymous":i.at(-1)??"Anonymous",s=e.body.trim();return Ke(a?`---@class ${o}:function --`:[`local ${o} = vJass.interface(true) ---@class ${o}`,s?`--[[${s}]]`:""].filter(Boolean).join(`
`),n.indent,r)},Xm=(e,n,t)=>{var G,X,L,R,P,U,M,E;const r=lp(e.header);if(!r)return;const i=" ".repeat(t.spacing??4),a=w=>n.receiver?ii(w,"thistype",n.receiver):w,o=Jm(r.parameters).map(({name:w,type:O})=>({name:w,type:a(O)})),s=a(Ot(r.returnType)),l=qn(e.header),u=e.kind==="method"||!!(n.classKind&&l.includes("method")),d=l.indexOf("method"),f=d>=0&&l.slice(0,d).includes("static"),p=u&&(!f||r.isOperator),m=p?[{name:"self",type:n.receiver??"thistype"},...o]:o,T=t.useAlias?`---@type fun(${m.map(({name:w,type:O})=>`${w}: ${O}`).join(", ")})${r.returnType==="nothing"?"":`:${s}`}`:[...m.map(({name:w,type:O})=>`---@param ${w} ${O}`),...r.returnType==="nothing"?[]:[`---@return ${s}`]].join(`
`),_=t.exportPublicApis!==!1,A=_&&!u&&r.isPublic&&n.publicPrefix?`${n.publicPrefix}${r.name}`:void 0,y=_&&u&&r.isPublic&&n.publicPrefix&&n.className?`${n.className}_${r.name}`:void 0,g=u&&((G=n.privateMethods)==null?void 0:G.has(r.name)),h=g||!u&&(r.isPrivate||r.isPublic&&n.publicPrefix)?"local function":"function",S=u&&n.className&&!g?`${n.receiver}${f?".":":"}${r.name}`:r.name,x=new Set([...o.map(({name:w})=>w),...e.body.split(/\r?\n/u).flatMap(w=>{const O=ne(w).filter(H=>H.kind==="word").map(H=>H.text);return O[0]==="local"&&O[2]?[O[2]]:[]})]),b=Km(p?ii(e.body,"this","self"):e.body,n,p,x),D=[...n.fields??new Map].filter(([,w])=>w==="integer").map(([w])=>{var O;return`${(O=n.staticFields)!=null&&O.has(w)?n.receiver:"self"}.${w}`}),C=[...n.fields??new Map].filter(([,w])=>w==="string").map(([w])=>{var O;return`${(O=n.staticFields)!=null&&O.has(w)?n.receiver:"self"}.${w}`});let $=n.receiver?ii(b,"thistype",n.receiver):b;if((X=n.privateFields)!=null&&X.size||(L=n.privateMethods)!=null&&L.size){const w=ne($);for(let O=w.length-1;O>=0;O--){const H=w[O];if(H.kind!=="word")continue;const q=(R=w[O-1])==null?void 0:R.text,K=q==="."||q===":",Q=K?w[O-2]:void 0;if(K&&(Q==null?void 0:Q.text)!=="self"&&(Q==null?void 0:Q.text)!=="thistype"||!K&&x.has(H.text))continue;const ae=(P=n.privateMethods)==null?void 0:P.get(H.text);if(ae===!1&&((U=w[O+1])==null?void 0:U.text)==="("&&(Q||!f)){const ge=w[O+1],W=((M=w[O+2])==null?void 0:M.text)===")"?"self":"self, ";$=$.slice(0,ge.end)+W+$.slice(ge.end)}Q&&((E=n.privateFields)!=null&&E.has(H.text)||ae!==void 0)&&($=$.slice(0,Q.start)+$.slice(H.start))}}const N=Ke(kr($,{...t,integerNames:D,stringNames:C}),1,i);if(r.isOperator&&n.receiver){const w=r.name.endsWith("="),O=m.map(({name:ae})=>ae).join(", "),H=r.name==="[]"||r.name==="[]=",q=w?"_setindex":"_getindex",K=w?"_operatorset":"_operatorget",Q=H?`rawset(${n.receiver}, '${q}', function(${O})`:`${n.receiver}:${K}('${w?r.name.slice(0,-1):r.name}', function(${O})`;return Ke([T,Q,N,"end)"].filter(Boolean).join(`
`),n.indent,i)}const F=[T,`${h} ${S}(${(g?m:o).map(({name:w})=>w).join(", ")})`,N,"end",g&&f&&r.name==="onInit"?"private.onInit = onInit":"",A?`_G[SCOPE_PREFIX .. '${r.name}'] = ${r.name}`:"",y?`_G[SCOPE_PREFIX .. '${y}'] = ${n.receiver}.${r.name}`:""].filter(Boolean).join(`
`);return Ke(F,n.indent,i)},pp=(e,n,t,r,i=e.source.length,a=0)=>{const o=" ".repeat(r.spacing??4),s=[];let l=a;for(const d of n){const f=e.source.slice(l,d.location.start);f.trim()&&s.push(Ke(kr(f,r),t.indent,o));const p=hp(e,d,t,r);p&&s.push(p),l=d.location.end}const u=e.source.slice(l,i);return u.trim()&&s.push(Ke(kr(u,r),t.indent,o)),s.filter(Boolean).join(`
`).trimEnd()},hp=(e,n,t,r)=>{var a;const i=" ".repeat(r.spacing??4);if(n.kind==="function"||n.kind==="method")return Xm(n,t,r);if(n.kind==="globals"){const o=kr(`globals
${n.body}
endglobals`,{...r,publicPrefix:t.publicPrefix,publicPrefixExpression:t.publicPrefix?"SCOPE_PREFIX .. '":void 0});return Ke(o,t.indent,i)}if(n.kind==="library"||n.kind==="scope"){const o=up(n.header),s=`${t.qualifiedPrefix??""}${o.name}`,l=`${s}${qn(n.header)[0]==="public"?"_":"__"}`,u=o.requirements.map(h=>`${i}Require${h.optional?".optional":""} '${h.name}'`),d=[`OnInit(${n.kind==="library"?`'${o.name}', `:""}function()`,...u],f=`LIBRARY_${o.name}`;n.kind==="library"&&((a=r.referencedLibraryFlags)!=null&&a.has(f))&&d.push(`${i}${f} = true`);const p=n.children.filter(({kind:h})=>["library","scope","module","novjass"].includes(h));let m=n.bodyLocation.start;const T=p.map(({location:h})=>{const S=e.source.slice(m,h.start);return m=h.end,S}).concat(e.source.slice(m,n.bodyLocation.end)).join(`
`),_=ne(T).filter(h=>h.kind!=="comment"),A=_.some((h,S)=>{if(h.kind!=="word"||h.text!=="public")return!1;const x=_.slice(S+1,S+4).find(b=>["function","method","struct","module"].includes(b.text));return(x==null?void 0:x.text)==="struct"||(x==null?void 0:x.text)==="module"||r.exportPublicApis!==!1&&((x==null?void 0:x.text)==="function"||(x==null?void 0:x.text)==="method")||!x});d.push(...fp(T,s,A).map(h=>i+h));const y=pp(e,n.children,{...t,indent:t.indent+1,scopePrefix:`'${s}_'`,moduleScope:s,qualifiedPrefix:l,publicPrefix:`${s}_`},r,n.bodyLocation.end,n.bodyLocation.start),g=o.initializer?`Require('Init vJass ${n.kind==="library"?"Libraries":"Scopes"}'); ${o.initializer}()`:"";return[Ke(d.join(`
`),t.indent,i),y,Ke(g,t.indent+1,i),Ke("end)",t.indent,i)].filter(h=>h.trim()).join(`
`)}if(n.kind==="struct"||n.kind==="module")return dp(e,n,t,r);if(n.kind==="interface")return Qm(n,t,r);if(n.kind==="novjass"){const o=e.source.slice(n.location.start,n.location.end).split(`
`);return Ke(o.map(s=>"-- "+s.trimEnd()).join(`
`),t.indent,i)}},qm=e=>{const n=t=>Wm.has(t.kind)?!1:t.children.every(n);return e.children.every(n)},Zm=(e,n={})=>{const t=new Map,r=new Map;function i(a,o,s="",l=""){for(const u of o)if(u.kind==="library"||u.kind==="scope"){const d=s+up(u.header).name;i(a,u.children,d+(qn(u.header)[0]==="public"?"_":"__"),d)}else if(u.kind==="module"){const d=qn(u.header),f=d.indexOf("module"),p=d[f+1],m={program:a,node:u,scope:l};d.slice(0,f).includes("private")?r.set(`${l}:${p}`,m):t.set(p,m)}}for(const a of e)i(a,a.children);return a=>{const o=[...a.diagnostics];return{code:pp(a,a.children,{indent:0,diagnostics:o,resolveModule:(l,u)=>r.get(`${u}:${l}`)??t.get(l)},n),diagnostics:o}}},Wo=e=>{const n=e.trim();if(n.startsWith("//!")||n.startsWith("--!"))return n.slice(3).trim().split(/\s+/u).filter(Boolean)},ev=e=>e.split(",").map(n=>n.trim()).filter(Boolean),nv=e=>{if(!e.trim())return[];const n=[],t=ne(e);let r=0,i=0;for(const a of t)a.kind==="other"&&(["(","[","{"].includes(a.text)&&i++,[")","]","}"].includes(a.text)&&i--,!(a.text!==","||i!==0)&&(n.push(e.slice(r,a.start).trim()),r=a.end));return n.push(e.slice(r).trim()),n.map(a=>{const[o,s]=ne(a);if((o==null?void 0:o.kind)!=="string"||s||!a.startsWith('"')||!a.endsWith('"'))return a;let l="";for(let u=1;u<a.length-1;u++)a[u]==="\\"&&(a[u+1]==='"'||a[u+1]==="\\")&&u++,l+=a[u];return l})},tv=(e,n,t)=>(n.forEach((r,i)=>{const a=t[i]??"";e=e.split(`$${r}$`).join(a),e=e.split(`$${r}`).join(a)}),e),rv=e=>{const n=new Map;function t(i,a){const o=i.split(/\r?\n/u),s=[];for(let l=0;l<o.length;l++){const u=Wo(o[l]);if(!u||u[0]!=="textmacro"){s.push(o[l]);continue}const d=u[1];if(!d){a.push(`Textmacro without a name at line ${l+1}`);continue}const f=u.indexOf("takes"),p=f>=0?ev(u.slice(f+1).join(" ")):[],m=[];let T=!1;for(l++;l<o.length;l++){const _=Wo(o[l]);if((_==null?void 0:_[0])==="endtextmacro"){T=!0;break}m.push(o[l])}T||a.push(`Unclosed textmacro ${d} at line ${l+1}`),n.set(d,{arguments:p,body:m.join(`
`)})}return s}return e.map(i=>{const a=[];return{remaining:t(i,a),diagnostics:a}}).map(({remaining:i,diagnostics:a})=>{let o=i.join(`
`);for(let s=0;s<16;s++){let l=!1;if(o=o.split(/\r?\n/u).map(u=>{const d=Wo(u);if(!d||d[0]!=="runtextmacro")return u;let f=u.trim().slice(3).trim().slice(12).trim();const p=f.startsWith("optional ");p&&(f=f.slice(9).trim());const m=f.search(/[\s(]/u),T=f.slice(0,m>=0?m:f.length),_=u.indexOf("("),A=u.lastIndexOf(")"),y=_>=0&&A>_?u.slice(_+1,A):"";if(!T)return u;const g=n.get(T);if(!g){p||a.push(`Unresolved textmacro ${T}`);const x=u.slice(0,u.length-u.trimStart().length),b=y.trim()?`, ${y.trim()}`:"";return`${x}call vJass.runtextmacro("${T}"${b})`}l=!0;const h=nv(y),S=u.slice(0,u.length-u.trimStart().length);return tv(g.body,g.arguments,h).split(`
`).map(x=>x.trim()?S+x:x).join(`
`)}).join(`
`),!l)break}return{code:o,diagnostics:a}})},iv=(e,n)=>e.slice(0,n).split(`
`).length,gp=(e,n,t)=>e.split(/\r?\n/u).map((r,i)=>({line:r,lineNumber:iv(t,n)+i})),av=e=>ne(e).filter(n=>n.kind==="word").map(n=>n.text),ov=new Set(["return","if","elseif","exitwhen","while","for","set","local"]),sv=e=>{var r,i,a;const n=[];let t=!1;for(const[o,s]of e.split(/\r?\n/u).entries()){const l=s.trim();if((l==="//! novjass"||l==="--! novjass")&&(t=!0),(l==="//! endnovjass"||l==="--! endnovjass")&&(t=!1),t)continue;const u=o+1,d=ne(s).filter(m=>m.kind!=="comment"),f=((r=d[0])==null?void 0:r.text)==="debug"?d.slice(1):d,p=(i=f[0])==null?void 0:i.text;p==="call"&&!ja(f.slice(1))?n.push(`JASS 'call' must be followed by a function call at line ${u}`):p&&!ov.has(p)&&ja(f)&&n.push(`JASS function calls must use 'call' at line ${u}`);for(const m of f){if(m.kind!=="string"||!m.text.startsWith("'"))continue;const T=(a=ap(m))==null?void 0:a.length;T!==1&&T!==4&&n.push(`JASS character literals must contain exactly 1 or 4 ASCII characters at line ${u}`)}}return n},lv=(e,n)=>{var r;const t=[];for(const{line:i,lineNumber:a}of gp(e.body,e.bodyLocation.start,n)){const o=i.trim();if(!o||o.startsWith("//"))continue;const s=ne(o).filter(m=>m.kind!=="comment"),l=((r=s[0])==null?void 0:r.text)==="debug"?s.slice(1):s,d=l.filter(m=>m.kind==="word").map(m=>m.text)[0];if(!d)continue;l.some(m=>m.kind==="operator"&&m.text==="=")&&!new Set(["set","local","if","elseif","while","for","return"]).has(d)&&!["function","method"].includes(d)&&t.push(`JASS assignments must use 'set' at line ${a}`)}return t},uv=e=>{const n=sv(e.source),t=(r,i)=>{if(r.kind==="globals"&&!i)for(const{line:a,lineNumber:o}of gp(r.body,r.bodyLocation.start,e.source)){const s=av(a.trim());(s[0]==="private"||s[0]==="public")&&n.push(`'${s[0]}' globals are only valid inside a library or scope at line ${o}`)}(r.kind==="function"||r.kind==="method")&&r.body&&n.push(...lv(r,e.source)),r.children.forEach(a=>t(a,r))};return e.children.forEach(r=>t(r)),n},cv=(e,n)=>{let t=0,r=!0;const i=()=>{const l=e[t++];if(l==="not"){const u=i();return u===void 0?void 0:!u}if(l==="("){const u=o(!1);return e[t++]!==")"&&(r=!1),u}if(l==="true"||l==="false")return l==="true";if(l!=null&&l.startsWith("LIBRARY_"))return n.has(l.slice(8));(!l||!/^\w+$/u.test(l))&&(r=!1)},a=()=>{const l=i(),u=e[t];if(u!=="=="&&u!=="!=")return l;t++;const d=i();if(!(l===void 0||d===void 0))return u==="=="?l===d:l!==d},o=l=>{let u=l?a():o(!0);const d=l?"and":"or";for(;e[t]===d;){t++;const f=l?a():o(!0);l?u=u===!1||f===!1?!1:u===!0&&f===!0?!0:void 0:u=u===!0||f===!0?!0:u===!1&&f===!1?!1:void 0}return u},s=o(!1);return r&&t===e.length?s:void 0},dv=(e,n)=>{var o;const t=e.split(/\r?\n/u),r=t.map(s=>ne(s).filter(l=>l.kind!=="comment").map(({text:l})=>l)),i=[...t],a=[];for(const[s,l]of r.entries()){const[u,d]=l;if(u==="if"||u==="static"&&d==="if")a.push({start:s,branches:[s],isStatic:u==="static"});else if(u==="else"||u==="elseif")(o=a.at(-1))==null||o.branches.push(s);else if(u==="endif"){const f=a.pop();if(!(f!=null&&f.isStatic))continue;const p=f.branches.map((_,A)=>{const y=r[_];return y[0]==="else"?[]:y.slice(A===0?2:1,-1)});if(!p.some(_=>_.some(A=>A.startsWith("LIBRARY_"))))continue;let m=-1,T=!1;for(const[_,A]of p.entries()){const y=r[f.branches[_]][0]==="else"?!0:cv(A,n);if(y===void 0){T=!0;break}if(y){m=_;break}}if(T){i[f.start]=i[f.start].replace(/^(\s*)static\s+/u,"$1");continue}for(const[_,A]of f.branches.entries()){if(i[A]="",_===m)continue;const y=f.branches[_+1]??s;for(let g=A+1;g<y;g++)t[g].trim()&&(i[g]=t[g].replace(/^(\s*)/u,"$1// "))}i[s]=""}}return i.join(`
`)};var za={exports:{}};za.exports;(function(e,n){(function(t,r,i){var a=n&&!n.nodeType&&n,o=e&&!e.nodeType&&e,s=a&&o&&typeof mo=="object"&&mo,l=o&&o.exports===a&&a;s&&(s.global===s||s.window===s||s.self===s)&&(t=s),i(a&&o?l?o.exports:a:t[r]={})})(mo,"luaparse",function(t){t.version="0.3.1";var r,i,a,o,s,l=t.defaultOptions={wait:!1,comments:!0,scope:!1,locations:!1,ranges:!1,onCreateNode:null,onCreateScope:null,onDestroyScope:null,onLocalDeclaration:null,luaVersion:"5.1",encodingMode:"none"};function u(c,v){return v=v||0,c<128?String.fromCharCode(c):c<2048?String.fromCharCode(v|192|c>>6,v|128|c&63):c<65536?String.fromCharCode(v|224|c>>12,v|128|c>>6&63,v|128|c&63):c<1114112?String.fromCharCode(v|240|c>>18,v|128|c>>12&63,v|128|c>>6&63,v|128|c&63):null}function d(c,v){for(var I=c.toString(16);I.length<v;)I="0"+I;return I}function f(c){return function(v){var I=c.exec(v);if(!I)return v;R(null,b.invalidCodeUnit,d(I[0].charCodeAt(0),4).toUpperCase())}}var p={"pseudo-latin1":{fixup:f(/[^\x00-\xff]/),encodeByte:function(c){return c===null?"":String.fromCharCode(c)},encodeUTF8:function(c){return u(c)}},"x-user-defined":{fixup:f(/[^\x00-\x7f\uf780-\uf7ff]/),encodeByte:function(c){return c===null?"":c>=128?String.fromCharCode(c|63232):String.fromCharCode(c)},encodeUTF8:function(c){return u(c,63232)}},none:{discardStrings:!0,fixup:function(c){return c},encodeByte:function(c){return""},encodeUTF8:function(c){return""}}},m=1,T=2,_=4,A=8,y=16,g=32,h=64,S=128,x=256;t.tokenTypes={EOF:m,StringLiteral:T,Keyword:_,Identifier:A,NumericLiteral:y,Punctuator:g,BooleanLiteral:h,NilLiteral:S,VarargLiteral:x};var b=t.errors={unexpected:"unexpected %1 '%2' near '%3'",unexpectedEOF:"unexpected symbol near '<eof>'",expected:"'%1' expected near '%2'",expectedToken:"%1 expected near '%2'",unfinishedString:"unfinished string near '%1'",malformedNumber:"malformed number near '%1'",decimalEscapeTooLarge:"decimal escape too large near '%1'",invalidEscape:"invalid escape sequence near '%1'",hexadecimalDigitExpected:"hexadecimal digit expected near '%1'",braceExpected:"missing '%1' near '%2'",tooLargeCodepoint:"UTF-8 value too large near '%1'",unfinishedLongString:"unfinished long string (starting at line %1) near '%2'",unfinishedLongComment:"unfinished long comment (starting at line %1) near '%2'",ambiguousSyntax:"ambiguous syntax (function call x new statement) near '%1'",noLoopToBreak:"no loop to break near '%1'",labelAlreadyDefined:"label '%1' already defined on line %2",labelNotVisible:"no visible label '%1' for <goto>",gotoJumpInLocalScope:"<goto %1> jumps into the scope of local '%2'",cannotUseVararg:"cannot use '...' outside a vararg function near '%1'",invalidCodeUnit:"code unit U+%1 is not allowed in the current encoding mode"},D=t.ast={labelStatement:function(c){return{type:"LabelStatement",label:c}},breakStatement:function(){return{type:"BreakStatement"}},gotoStatement:function(c){return{type:"GotoStatement",label:c}},returnStatement:function(c){return{type:"ReturnStatement",arguments:c}},ifStatement:function(c){return{type:"IfStatement",clauses:c}},ifClause:function(c,v){return{type:"IfClause",condition:c,body:v}},elseifClause:function(c,v){return{type:"ElseifClause",condition:c,body:v}},elseClause:function(c){return{type:"ElseClause",body:c}},whileStatement:function(c,v){return{type:"WhileStatement",condition:c,body:v}},doStatement:function(c){return{type:"DoStatement",body:c}},repeatStatement:function(c,v){return{type:"RepeatStatement",condition:c,body:v}},localStatement:function(c,v){return{type:"LocalStatement",variables:c,init:v}},assignmentStatement:function(c,v){return{type:"AssignmentStatement",variables:c,init:v}},callStatement:function(c){return{type:"CallStatement",expression:c}},functionStatement:function(c,v,I,j){return{type:"FunctionDeclaration",identifier:c,isLocal:I,parameters:v,body:j}},forNumericStatement:function(c,v,I,j,V){return{type:"ForNumericStatement",variable:c,start:v,end:I,step:j,body:V}},forGenericStatement:function(c,v,I){return{type:"ForGenericStatement",variables:c,iterators:v,body:I}},chunk:function(c){return{type:"Chunk",body:c}},identifier:function(c){return{type:"Identifier",name:c}},literal:function(c,v,I){return c=c===T?"StringLiteral":c===y?"NumericLiteral":c===h?"BooleanLiteral":c===S?"NilLiteral":"VarargLiteral",{type:c,value:v,raw:I}},tableKey:function(c,v){return{type:"TableKey",key:c,value:v}},tableKeyString:function(c,v){return{type:"TableKeyString",key:c,value:v}},tableValue:function(c){return{type:"TableValue",value:c}},tableConstructorExpression:function(c){return{type:"TableConstructorExpression",fields:c}},binaryExpression:function(c,v,I){var j=c==="and"||c==="or"?"LogicalExpression":"BinaryExpression";return{type:j,operator:c,left:v,right:I}},unaryExpression:function(c,v){return{type:"UnaryExpression",operator:c,argument:v}},memberExpression:function(c,v,I){return{type:"MemberExpression",indexer:v,identifier:I,base:c}},indexExpression:function(c,v){return{type:"IndexExpression",base:c,index:v}},callExpression:function(c,v){return{type:"CallExpression",base:c,arguments:v}},tableCallExpression:function(c,v){return{type:"TableCallExpression",base:c,arguments:v}},stringCallExpression:function(c,v){return{type:"StringCallExpression",base:c,argument:v}},comment:function(c,v){return{type:"Comment",value:c,raw:v}}};function C(c){if(Me){var v=an.pop();v.complete(),v.bless(c)}return i.onCreateNode&&i.onCreateNode(c),c}var $=Array.prototype.slice,N=function(c,v){for(var I=0,j=c.length;I<j;++I)if(c[I]===v)return I;return-1};Array.prototype.indexOf&&(N=function(c,v){return c.indexOf(v)});function F(c,v,I){for(var j=0,V=c.length;j<V;++j)if(c[j][v]===I)return j;return-1}function G(c){var v=$.call(arguments,1);return c=c.replace(/%(\d)/g,function(I,j){return""+v[j-1]||""}),c}var X=function(c){for(var v=$.call(arguments,1),I,j,V=0,se=v.length;V<se;++V){I=v[V];for(j in I)Object.prototype.hasOwnProperty.call(I,j)&&(c[j]=I[j])}return c};Object.assign&&(X=Object.assign),t.SyntaxError=SyntaxError;function L(c){return Object.create?Object.create(c,{line:{writable:!0,value:c.line},index:{writable:!0,value:c.index},column:{writable:!0,value:c.column}}):c}function R(c){var v=G.apply(null,$.call(arguments,1)),I,j;throw c===null||typeof c.line>"u"?(j=E-ae+1,I=L(new SyntaxError(G("[%1:%2] %3",Q,j,v))),I.index=E,I.line=Q,I.column=j):(j=c.range[0]-c.lineStart,I=L(new SyntaxError(G("[%1:%2] %3",c.line,j,v))),I.line=c.line,I.index=c.range[0],I.column=j),I}function P(c){var v=r.slice(c.range[0],c.range[1]);return v||c.value}function U(c,v){R(v,b.expectedToken,c,P(v))}function M(c){var v=P(H);if(typeof c.type<"u"){var I;switch(c.type){case T:I="string";break;case _:I="keyword";break;case A:I="identifier";break;case y:I="number";break;case g:I="symbol";break;case h:I="boolean";break;case S:return R(c,b.unexpected,"symbol","nil",v);case m:return R(c,b.unexpectedEOF)}return R(c,b.unexpected,I,P(c),v)}return R(c,b.unexpected,"symbol",c,v)}var E,w,O,H,q,K,Q,ae;t.lex=ge;function ge(){for(Z();r.charCodeAt(E)===45&&r.charCodeAt(E+1)===45;)lo(),Z();if(E>=a)return{type:m,value:"<eof>",line:Q,lineStart:ae,range:[E,E]};var c=r.charCodeAt(E),v=r.charCodeAt(E+1);if(K=E,Op(c))return ie();switch(c){case 39:case 34:return J();case 48:case 49:case 50:case 51:case 52:case 53:case 54:case 55:case 56:case 57:return te();case 46:return et(v)?te():v===46?r.charCodeAt(E+2)===46?de():re(".."):re(".");case 61:return re(v===61?"==":"=");case 62:return o.bitwiseOperators&&v===62?re(">>"):re(v===61?">=":">");case 60:return o.bitwiseOperators&&v===60?re("<<"):re(v===61?"<=":"<");case 126:if(v===61)return re("~=");if(!o.bitwiseOperators)break;return re("~");case 58:return o.labels&&v===58?re("::"):re(":");case 91:return v===91||v===61?ee():re("[");case 47:return o.integerDivision&&v===47?re("//"):re("/");case 38:case 124:if(!o.bitwiseOperators)break;case 42:case 94:case 37:case 44:case 123:case 125:case 93:case 40:case 41:case 59:case 35:case 45:case 43:return re(r.charAt(E))}return M(r.charAt(E))}function W(){var c=r.charCodeAt(E),v=r.charCodeAt(E+1);return Dr(c)?(c===10&&v===13&&++E,c===13&&v===10&&++E,++Q,ae=++E,!0):!1}function Z(){for(;E<a;){var c=r.charCodeAt(E);if(Mp(c))++E;else if(!W())break}}function ie(){for(var c,v;jp(r.charCodeAt(++E)););return c=s.fixup(r.slice(K,E)),Up(c)?v=_:c==="true"||c==="false"?(v=h,c=c==="true"):c==="nil"?(v=S,c=null):v=A,{type:v,value:c,line:Q,lineStart:ae,range:[K,E]}}function re(c){return E+=c.length,{type:g,value:c,line:Q,lineStart:ae,range:[K,E]}}function de(){return E+=3,{type:x,value:"...",line:Q,lineStart:ae,range:[K,E]}}function J(){for(var c=r.charCodeAt(E++),v=Q,I=ae,j=E,V=s.discardStrings?null:"",se;se=r.charCodeAt(E++),c!==se;)if((E>a||Dr(se))&&(V+=r.slice(j,E-1),R(null,b.unfinishedString,r.slice(K,E-1))),se===92){if(!s.discardStrings){var ue=r.slice(j,E-1);V+=s.fixup(ue)}var Le=Ar();s.discardStrings||(V+=Le),j=E}return s.discardStrings||(V+=s.encodeByte(null),V+=s.fixup(r.slice(j,E-1))),{type:T,value:V,line:v,lineStart:I,lastLine:Q,lastLineStart:ae,range:[K,E]}}function ee(){var c=Q,v=ae,I=tu(!1);return I===!1&&R(w,b.expected,"[",P(w)),{type:T,value:s.discardStrings?null:s.fixup(I),line:c,lineStart:v,lastLine:Q,lastLineStart:ae,range:[K,E]}}function te(){var c=r.charAt(E),v=r.charAt(E+1),I=c==="0"&&"xX".indexOf(v||null)>=0?Pe():jn(),j=pe(),V=me();return V&&(j||I.hasFractionPart)&&R(null,b.malformedNumber,r.slice(K,E)),{type:y,value:I.value,line:Q,lineStart:ae,range:[K,E]}}function pe(){if(o.imaginaryNumbers)return"iI".indexOf(r.charAt(E)||null)>=0?(++E,!0):!1}function me(){if(o.integerSuffixes){if("uU".indexOf(r.charAt(E)||null)>=0)if(++E,"lL".indexOf(r.charAt(E)||null)>=0){if(++E,"lL".indexOf(r.charAt(E)||null)>=0)return++E,"ULL";R(null,b.malformedNumber,r.slice(K,E))}else R(null,b.malformedNumber,r.slice(K,E));else if("lL".indexOf(r.charAt(E)||null)>=0){if(++E,"lL".indexOf(r.charAt(E)||null)>=0)return++E,"LL";R(null,b.malformedNumber,r.slice(K,E))}}}function Pe(){var c=0,v=1,I=1,j,V,se,ue;for(ue=E+=2,bt(r.charCodeAt(E))||R(null,b.malformedNumber,r.slice(K,E));bt(r.charCodeAt(E));)++E;j=parseInt(r.slice(ue,E),16);var Le=!1;if(r.charAt(E)==="."){for(Le=!0,V=++E;bt(r.charCodeAt(E));)++E;c=r.slice(V,E),c=V===E?0:parseInt(c,16)/Math.pow(16,E-V)}var Mi=!1;if("pP".indexOf(r.charAt(E)||null)>=0){for(Mi=!0,++E,"+-".indexOf(r.charAt(E)||null)>=0&&(I=r.charAt(E++)==="+"?1:-1),se=E,et(r.charCodeAt(E))||R(null,b.malformedNumber,r.slice(K,E));et(r.charCodeAt(E));)++E;v=r.slice(se,E),v=Math.pow(2,v*I)}return{value:(j+c)*v,hasFractionPart:Le||Mi}}function jn(){for(;et(r.charCodeAt(E));)++E;var c=!1;if(r.charAt(E)===".")for(c=!0,++E;et(r.charCodeAt(E));)++E;var v=!1;if("eE".indexOf(r.charAt(E)||null)>=0)for(v=!0,++E,"+-".indexOf(r.charAt(E)||null)>=0&&++E,et(r.charCodeAt(E))||R(null,b.malformedNumber,r.slice(K,E));et(r.charCodeAt(E));)++E;return{value:parseFloat(r.slice(K,E)),hasFractionPart:c||v}}function Un(){var c=E++;for(r.charAt(E++)!=="{"&&R(null,b.braceExpected,"{","\\"+r.slice(c,E)),bt(r.charCodeAt(E))||R(null,b.hexadecimalDigitExpected,"\\"+r.slice(c,E));r.charCodeAt(E)===48;)++E;for(var v=E;bt(r.charCodeAt(E));)++E,E-v>6&&R(null,b.tooLargeCodepoint,"\\"+r.slice(c,E));var I=r.charAt(E++);I!=="}"&&(I==='"'||I==="'"?R(null,b.braceExpected,"}","\\"+r.slice(c,E--)):R(null,b.hexadecimalDigitExpected,"\\"+r.slice(c,E)));var j=parseInt(r.slice(v,E-1)||"0",16),V="\\"+r.slice(c,E);return j>1114111&&R(null,b.tooLargeCodepoint,V),s.encodeUTF8(j,V)}function Ar(){var c=E;switch(r.charAt(E)){case"a":return++E,"\x07";case"n":return++E,`
`;case"r":return++E,"\r";case"t":return++E,"	";case"v":return++E,"\v";case"b":return++E,"\b";case"f":return++E,"\f";case"\r":case`
`:return W(),`
`;case"0":case"1":case"2":case"3":case"4":case"5":case"6":case"7":case"8":case"9":for(;et(r.charCodeAt(E))&&E-c<3;)++E;var v=r.slice(c,E),I=parseInt(v,10);return I>255&&R(null,b.decimalEscapeTooLarge,"\\"+I),s.encodeByte(I,"\\"+v);case"z":if(o.skipWhitespaceEscape)return++E,Z(),"";break;case"x":if(o.hexEscapes){if(bt(r.charCodeAt(E+1))&&bt(r.charCodeAt(E+2)))return E+=3,s.encodeByte(parseInt(r.slice(c+1,E),16),"\\"+r.slice(c,E));R(null,b.hexadecimalDigitExpected,"\\"+r.slice(c,E+2))}break;case"u":if(o.unicodeEscapes)return Un();break;case"\\":case'"':case"'":return r.charAt(E++)}return o.strictEscapes&&R(null,b.invalidEscape,"\\"+r.slice(c,E+1)),r.charAt(E++)}function lo(){K=E,E+=2;var c=r.charAt(E),v="",I=!1,j=E,V=ae,se=Q;if(c==="["&&(v=tu(!0),v===!1?v=c:I=!0),!I){for(;E<a&&!Dr(r.charCodeAt(E));)++E;i.comments&&(v=r.slice(j,E))}if(i.comments){var ue=D.comment(v,r.slice(K,E));i.locations&&(ue.loc={start:{line:se,column:K-V},end:{line:Q,column:E-ae}}),i.ranges&&(ue.range=[K,E]),i.onCreateNode&&i.onCreateNode(ue),q.push(ue)}}function tu(c){var v=0,I="",j=!1,V,se,ue=Q;for(++E;r.charAt(E+v)==="=";)++v;if(r.charAt(E+v)!=="[")return!1;for(E+=v+1,Dr(r.charCodeAt(E))&&W(),se=E;E<a;){for(;Dr(r.charCodeAt(E));)W();if(V=r.charAt(E++),V==="]"){j=!0;for(var Le=0;Le<v;++Le)r.charAt(E+Le)!=="="&&(j=!1);r.charAt(E+v)!=="]"&&(j=!1)}if(j)return I+=r.slice(se,E-1),E+=v+1,I}R(null,c?b.unfinishedLongComment:b.unfinishedLongString,ue,"<eof>")}function fe(){O=w,w=H,H=ge()}function _e(c){return c===w.value?(fe(),!0):!1}function ve(c){c===w.value?fe():R(w,b.expected,c,P(w))}function Mp(c){return c===9||c===32||c===11||c===12}function Dr(c){return c===10||c===13}function et(c){return c>=48&&c<=57}function bt(c){return c>=48&&c<=57||c>=97&&c<=102||c>=65&&c<=70}function Op(c){return!!(c>=65&&c<=90||c>=97&&c<=122||c===95||o.extendedIdentifiers&&c>=128)}function jp(c){return!!(c>=65&&c<=90||c>=97&&c<=122||c===95||c>=48&&c<=57||o.extendedIdentifiers&&c>=128)}function Up(c){switch(c.length){case 2:return c==="do"||c==="if"||c==="in"||c==="or";case 3:return c==="and"||c==="end"||c==="for"||c==="not";case 4:return c==="else"||c==="then"?!0:o.labels&&!o.contextualGoto?c==="goto":!1;case 5:return c==="break"||c==="local"||c==="until"||c==="while";case 6:return c==="elseif"||c==="repeat"||c==="return";case 8:return c==="function"}return!1}function Fp(c){return g===c.type?"#-~".indexOf(c.value)>=0:_===c.type?c.value==="not":!1}function zp(c){if(m===c.type)return!0;if(_!==c.type)return!1;switch(c.value){case"else":case"elseif":case"end":case"until":return!0;default:return!1}}var At,Vt,Ri;function _n(){var c=At[Vt++].slice();At.push(c),i.onCreateScope&&i.onCreateScope()}function In(){At.pop(),--Vt,i.onDestroyScope&&i.onDestroyScope()}function uo(c){i.onLocalDeclaration&&i.onLocalDeclaration(c),N(At[Vt],c)===-1&&At[Vt].push(c)}function Ir(c){uo(c.name),Lr(c,!0)}function Lr(c,v){!v&&F(Ri,"name",c.name)===-1&&Ri.push(c),c.isLocal=v}function co(c){return N(At[Vt],c)!==-1}var an=[],Me;function Fn(){return new Ni(w)}function Ni(c){i.locations&&(this.loc={start:{line:c.line,column:c.range[0]-c.lineStart},end:{line:0,column:0}}),i.ranges&&(this.range=[c.range[0],0])}Ni.prototype.complete=function(){i.locations&&(this.loc.end.line=O.lastLine||O.line,this.loc.end.column=O.range[1]-(O.lastLineStart||O.lineStart)),i.ranges&&(this.range[1]=O.range[1])},Ni.prototype.bless=function(c){if(this.loc){var v=this.loc;c.loc={start:{line:v.start.line,column:v.start.column},end:{line:v.end.line,column:v.end.column}}}this.range&&(c.range=[this.range[0],this.range[1]])};function Wt(){Me&&an.push(Fn())}function qe(c){Me&&an.push(c)}function zn(){this.scopes=[],this.pendingGotos=[]}zn.prototype.isInLoop=function(){for(var c=this.scopes.length;c-- >0;)if(this.scopes[c].isLoop)return!0;return!1},zn.prototype.pushScope=function(c){var v={labels:{},locals:[],deferredGotos:[],isLoop:!!c};this.scopes.push(v)},zn.prototype.popScope=function(){for(var c=0;c<this.pendingGotos.length;++c){var v=this.pendingGotos[c];v.maxDepth>=this.scopes.length&&--v.maxDepth<=0&&R(v.token,b.labelNotVisible,v.target)}this.scopes.pop()},zn.prototype.addGoto=function(c,v){for(var I=[],j=0;j<this.scopes.length;++j){var V=this.scopes[j];if(I.push(V.locals.length),Object.prototype.hasOwnProperty.call(V.labels,c))return}this.pendingGotos.push({maxDepth:this.scopes.length,target:c,token:v,localCounts:I})},zn.prototype.addLabel=function(c,v){var I=this.currentScope();if(Object.prototype.hasOwnProperty.call(I.labels,c))R(v,b.labelAlreadyDefined,c,I.labels[c].line);else{for(var j=[],V=0;V<this.pendingGotos.length;++V){var se=this.pendingGotos[V];if(se.maxDepth>=this.scopes.length&&se.target===c){se.localCounts[this.scopes.length-1]<I.locals.length&&I.deferredGotos.push(se);continue}j.push(se)}this.pendingGotos=j}I.labels[c]={localCount:I.locals.length,line:v.line}},zn.prototype.addLocal=function(c,v){this.currentScope().locals.push({name:c,token:v})},zn.prototype.currentScope=function(){return this.scopes[this.scopes.length-1]},zn.prototype.raiseDeferredErrors=function(){for(var c=this.currentScope(),v=c.deferredGotos,I=0;I<v.length;++I){var j=v[I];R(j.token,b.gotoJumpInLocalScope,j.target,c.locals[j.localCounts[this.scopes.length-1]].name)}};function nt(){this.level=0,this.loopLevels=[]}nt.prototype.isInLoop=function(){return!!this.loopLevels.length},nt.prototype.pushScope=function(c){++this.level,c&&this.loopLevels.push(this.level)},nt.prototype.popScope=function(){var c=this.loopLevels,v=c.length;v&&c[v-1]===this.level&&c.pop(),--this.level},nt.prototype.addGoto=nt.prototype.addLabel=function(){throw new Error("This should never happen")},nt.prototype.addLocal=nt.prototype.raiseDeferredErrors=function(){};function ru(){return o.labels?new zn:new nt}function Gp(){fe(),Wt(),i.scope&&_n();var c=ru();c.allowVararg=!0,c.pushScope();var v=Ln(c);return c.popScope(),i.scope&&In(),m!==w.type&&M(w),Me&&!v.length&&(O=w),C(D.chunk(v))}function Ln(c){for(var v=[],I;!zp(w);){if(w.value==="return"||!o.relaxedBreak&&w.value==="break"){v.push(iu(c));break}I=iu(c),_e(";"),I&&v.push(I)}return v}function iu(c){if(Wt(),g===w.type&&_e("::"))return $p(c);if(o.emptyStatement&&_e(";")){Me&&an.pop();return}if(c.raiseDeferredErrors(),_===w.type)switch(w.value){case"local":return fe(),Qp(c);case"if":return fe(),Kp(c);case"return":return fe(),Yp(c);case"function":fe();var v=qp();return fo(v);case"while":return fe(),Vp(c);case"for":return fe(),Jp(c);case"repeat":return fe(),Wp(c);case"break":return fe(),c.isInLoop()||R(w,b.noLoopToBreak,w.value),Bp();case"do":return fe(),Hp(c);case"goto":return fe(),au(c)}return o.contextualGoto&&w.type===A&&w.value==="goto"&&H.type===A&&H.value!=="goto"?(fe(),au(c)):(Me&&an.pop(),Xp(c))}function $p(c){var v=w,I=We();return i.scope&&(uo("::"+v.value+"::"),Lr(I,!0)),ve("::"),c.addLabel(v.value,v),C(D.labelStatement(I))}function Bp(){return C(D.breakStatement())}function au(c){var v=w.value,I=O,j=We();return c.addGoto(v,I),C(D.gotoStatement(j))}function Hp(c){i.scope&&_n(),c.pushScope();var v=Ln(c);return c.popScope(),i.scope&&In(),ve("end"),C(D.doStatement(v))}function Vp(c){var v=Ie(c);ve("do"),i.scope&&_n(),c.pushScope(!0);var I=Ln(c);return c.popScope(),i.scope&&In(),ve("end"),C(D.whileStatement(v,I))}function Wp(c){i.scope&&_n(),c.pushScope(!0);var v=Ln(c);ve("until"),c.raiseDeferredErrors();var I=Ie(c);return c.popScope(),i.scope&&In(),C(D.repeatStatement(I,v))}function Yp(c){var v=[];if(w.value!=="end"){var I=Pi(c);for(I!=null&&v.push(I);_e(",");)I=Ie(c),v.push(I);_e(";")}return C(D.returnStatement(v))}function Kp(c){var v=[],I,j,V;for(Me&&(V=an[an.length-1],an.push(V)),I=Ie(c),ve("then"),i.scope&&_n(),c.pushScope(),j=Ln(c),c.popScope(),i.scope&&In(),v.push(C(D.ifClause(I,j))),Me&&(V=Fn());_e("elseif");)qe(V),I=Ie(c),ve("then"),i.scope&&_n(),c.pushScope(),j=Ln(c),c.popScope(),i.scope&&In(),v.push(C(D.elseifClause(I,j))),Me&&(V=Fn());return _e("else")&&(Me&&(V=new Ni(O),an.push(V)),i.scope&&_n(),c.pushScope(),j=Ln(c),c.popScope(),i.scope&&In(),v.push(C(D.elseClause(j)))),ve("end"),C(D.ifStatement(v))}function Jp(c){var v=We(),I;if(i.scope&&(_n(),Ir(v)),_e("=")){var j=Ie(c);ve(",");var V=Ie(c),se=_e(",")?Ie(c):null;return ve("do"),c.pushScope(!0),I=Ln(c),c.popScope(),ve("end"),i.scope&&In(),C(D.forNumericStatement(v,j,V,se,I))}else{for(var ue=[v];_e(",");)v=We(),i.scope&&Ir(v),ue.push(v);ve("in");var Le=[];do{var Mi=Ie(c);Le.push(Mi)}while(_e(","));return ve("do"),c.pushScope(!0),I=Ln(c),c.popScope(),ve("end"),i.scope&&In(),C(D.forGenericStatement(ue,Le,I))}}function Qp(c){var v,I=O;if(A===w.type){var j=[],V=[];do v=We(),j.push(v),c.addLocal(v.name,I);while(_e(","));if(_e("="))do{var se=Ie(c);V.push(se)}while(_e(","));if(i.scope)for(var ue=0,Le=j.length;ue<Le;++ue)Ir(j[ue]);return C(D.localStatement(j,V))}if(_e("function"))return v=We(),c.addLocal(v.name,I),i.scope&&(Ir(v),_n()),fo(v,!0);U("<name>",w)}function Xp(c){var v,I,j,V,se,ue=[];Me&&(I=Fn());do{if(Me&&(v=Fn()),A===w.type)se=w.value,V=We(),i.scope&&Lr(V,co(se)),j=!0;else if(w.value==="(")fe(),V=Ie(c),ve(")"),j=!1;else return M(w);e:for(;;){switch(T===w.type?'"':w.value){case".":case"[":j=!0;break;case":":case"(":case"{":case'"':j=null;break;default:break e}V=su(V,v,c)}if(ue.push(V),w.value!==",")break;if(!j)return M(w);fe()}while(!0);if(ue.length===1&&j===null)return qe(v),C(D.callStatement(ue[0]));if(!j)return M(w);ve("=");var Le=[];do Le.push(Ie(c));while(_e(","));return qe(I),C(D.assignmentStatement(ue,Le))}function We(){Wt();var c=w.value;return A!==w.type&&U("<name>",w),fe(),C(D.identifier(c))}function fo(c,v){var I=ru();I.pushScope();var j=[];if(ve("("),!_e(")"))for(;;){if(A===w.type){var V=We();if(i.scope&&Ir(V),j.push(V),_e(","))continue}else x===w.type?(I.allowVararg=!0,j.push(go(I))):U("<name> or '...'",w);ve(")");break}var se=Ln(I);return I.popScope(),ve("end"),i.scope&&In(),v=v||!1,C(D.functionStatement(c,j,v,se))}function qp(){var c,v,I;for(Me&&(I=Fn()),c=We(),i.scope&&(Lr(c,co(c.name)),_n());_e(".");)qe(I),v=We(),c=C(D.memberExpression(c,".",v));return _e(":")&&(qe(I),v=We(),c=C(D.memberExpression(c,":",v)),i.scope&&uo("self")),c}function ou(c){for(var v=[],I,j;;){if(Wt(),g===w.type&&_e("["))I=Ie(c),ve("]"),ve("="),j=Ie(c),v.push(C(D.tableKey(I,j)));else if(A===w.type)H.value==="="?(I=We(),fe(),j=Ie(c),v.push(C(D.tableKeyString(I,j)))):(j=Ie(c),v.push(C(D.tableValue(j))));else{if((j=Pi(c))==null){an.pop();break}v.push(C(D.tableValue(j)))}if(",;".indexOf(w.value)>=0){fe();continue}break}return ve("}"),C(D.tableConstructorExpression(v))}function Pi(c){var v=po(0,c);return v}function Ie(c){var v=Pi(c);if(v==null)U("<expression>",w);else return v}function Zp(c){var v=c.charCodeAt(0),I=c.length;if(I===1)switch(v){case 94:return 12;case 42:case 47:case 37:return 10;case 43:case 45:return 9;case 38:return 6;case 126:return 5;case 124:return 4;case 60:case 62:return 3}else if(I===2)switch(v){case 47:return 10;case 46:return 8;case 60:case 62:return c==="<<"||c===">>"?7:3;case 61:case 126:return 3;case 111:return 1}else if(v===97&&c==="and")return 2;return 0}function po(c,v){var I=w.value,j,V;if(Me&&(V=Fn()),Fp(w)){Wt(),fe();var se=po(10,v);se==null&&U("<expression>",w),j=C(D.unaryExpression(I,se))}if(j==null&&(j=go(v),j==null&&(j=eh(v))),j==null)return null;for(var ue;I=w.value,ue=g===w.type||_===w.type?Zp(I):0,!(ue===0||ue<=c);){(I==="^"||I==="..")&&--ue,fe();var Le=po(ue,v);Le==null&&U("<expression>",w),Me&&an.push(V),j=C(D.binaryExpression(I,j,Le))}return j}function su(c,v,I){var j,V;if(g===w.type)switch(w.value){case"[":return qe(v),fe(),j=Ie(I),ve("]"),C(D.indexExpression(c,j));case".":return qe(v),fe(),V=We(),C(D.memberExpression(c,".",V));case":":return qe(v),fe(),V=We(),c=C(D.memberExpression(c,":",V)),qe(v),ho(c,I);case"(":case"{":return qe(v),ho(c,I)}else if(T===w.type)return qe(v),ho(c,I);return null}function eh(c){var v,I,j;if(Me&&(j=Fn()),A===w.type)I=w.value,v=We(),i.scope&&Lr(v,co(I));else if(_e("("))v=Ie(c),ve(")");else return null;for(;;){var V=su(v,j,c);if(V===null)break;v=V}return v}function ho(c,v){if(g===w.type)switch(w.value){case"(":o.emptyStatement||w.line!==O.line&&R(null,b.ambiguousSyntax,w.value),fe();var I=[],j=Pi(v);for(j!=null&&I.push(j);_e(",");)j=Ie(v),I.push(j);return ve(")"),C(D.callExpression(c,I));case"{":Wt(),fe();var V=ou(v);return C(D.tableCallExpression(c,V))}else if(T===w.type)return C(D.stringCallExpression(c,go(v)));U("function arguments",w)}function go(c){var v=T|y|h|S|x,I=w.value,j=w.type,V;if(Me&&(V=Fn()),j===x&&!c.allowVararg&&R(w,b.cannotUseVararg,w.value),j&v){qe(V);var se=r.slice(w.range[0],w.range[1]);return fe(),C(D.literal(j,I,se))}else{if(_===j&&I==="function")return qe(V),fe(),i.scope&&_n(),fo(null);if(_e("{"))return qe(V),ou(c)}}t.parse=nh;var lu={"5.1":{},"5.2":{labels:!0,emptyStatement:!0,hexEscapes:!0,skipWhitespaceEscape:!0,strictEscapes:!0,relaxedBreak:!0},"5.3":{labels:!0,emptyStatement:!0,hexEscapes:!0,skipWhitespaceEscape:!0,strictEscapes:!0,unicodeEscapes:!0,bitwiseOperators:!0,integerDivision:!0,relaxedBreak:!0},LuaJIT:{labels:!0,contextualGoto:!0,hexEscapes:!0,skipWhitespaceEscape:!0,strictEscapes:!0,unicodeEscapes:!0,imaginaryNumbers:!0,integerSuffixes:!0}};function nh(c,v){if(typeof v>"u"&&typeof c=="object"&&(v=c,c=void 0),v||(v={}),r=c||"",i=X({},l,v),E=0,Q=1,ae=0,a=r.length,At=[[]],Vt=0,Ri=[],an=[],!Object.prototype.hasOwnProperty.call(lu,i.luaVersion))throw new Error(G("Lua version '%1' not supported",i.luaVersion));if(o=X({},lu[i.luaVersion]),i.extendedIdentifiers!==void 0&&(o.extendedIdentifiers=!!i.extendedIdentifiers),!Object.prototype.hasOwnProperty.call(p,i.encodingMode))throw new Error(G("Encoding mode '%1' not supported",i.encodingMode));return s=p[i.encodingMode],i.comments&&(q=[]),i.wait?t:cu()}t.write=uu;function uu(c){return r+=String(c),a=r.length,t}t.end=cu;function cu(c){typeof c<"u"&&uu(c),r&&r.substr(0,2)==="#!"&&(r=r.replace(/^.*/,function(I){return I.replace(/./g," ")})),a=r.length,Me=i.locations||i.ranges,H=ge();var v=Gp();if(i.comments&&(v.comments=q),i.scope&&(v.globals=Ri),an.length>0)throw new Error("Location tracking failed. This is most likely a bug in luaparse");return v}})})(za,za.exports);var fv=za.exports;const mp=Bc(fv),Ac=e=>{try{return mp.parse(e,{luaVersion:"5.3"}),[]}catch(n){const t=n;return[`Lua syntax error at line ${t.line??1}: ${t.message??"unexpected token"}`]}},vp=(e,n={},t=[])=>{const r=rv([...e,...t]).map(d=>{const f=Xl(d.code);return{code:Ql(f.code),diagnostics:[...d.diagnostics,...f.diagnostics]}}),i=new Set,a=r.map(({code:d})=>Fa(d));for(const d of a)for(const f of d.children){if(f.kind!=="library")continue;const p=ne(f.header).filter(_=>_.kind!=="comment"),m=p.findIndex(({text:_})=>_==="library"),T=p[m+1];(T==null?void 0:T.kind)==="word"&&i.add(T.text)}const o=r.map(({code:d})=>dv(d,i)),s=new Set(o.flatMap(d=>ne(d).filter(({kind:f,text:p})=>f==="word"&&p.startsWith("LIBRARY_")).map(({text:f})=>f))),l=o.map((d,f)=>d===r[f].code?a[f]:Fa(d)),u=Zm(l,{...n,referencedLibraryFlags:s});return e.map((d,f)=>{const p=l[f],m=p.source;if(p.diagnostics.unshift(...r[f].diagnostics),p.diagnostics.push(...uv(p)),!qm(p)&&p.diagnostics.length===0&&p.diagnostics.push("Unsupported source construct; conversion was not applied."),p.diagnostics.length)return{code:d,processor:"unsupported",diagnostics:p.diagnostics,fatalDiagnostics:p.diagnostics};if(p.children.some(({kind:A})=>["library","scope","globals","function","method","struct","module","interface","novjass"].includes(A))){const A=u(p);if(A.diagnostics.length>p.diagnostics.length)return{code:d,processor:"unsupported",diagnostics:A.diagnostics,fatalDiagnostics:A.diagnostics};const y=Ac(A.code);return{code:A.code,processor:"ast",diagnostics:[...A.diagnostics,...y],fatalDiagnostics:y}}if(!Vm(m)){const A=["Unsupported source construct; conversion was not applied."];return{code:d,processor:"unsupported",diagnostics:A,fatalDiagnostics:A}}const T=kr(m,n),_=Ac(T);return{code:T,processor:"line",diagnostics:_,fatalDiagnostics:_}})},pv=(e,n={},t=[])=>vp([e],n,t)[0],yp="--Conversion by vJass2Lua",Wr=e=>e.trimEnd().split(`
`).at(-1)===yp,hv=(e,{spacing:n,config:t},r=[])=>vp(e,{spacing:n,useAlias:t.useAlias,commentDebug:t.commentDebug,deleteNatives:t.deleteNatives,avoidRepeatUntil:t.avoidRepeatUntil,exportPublicApis:t.exportPublicApis,preserveAssignmentAlignment:t.preserveAssignmentAlignment},r).map(i=>{var a;return(a=i.fatalDiagnostics)!=null&&a.length?i:{...i,code:gv(i.code,t)}}),gv=(e,n)=>{let t=e;return(n.deleteComments||n.includeEmmy===!1)&&(t=ne(t,"lua").filter(r=>r.kind!=="comment"?!1:r.text.startsWith("---@")?n.includeEmmy===!1:n.deleteComments).reduceRight((r,{start:i,end:a})=>{for(;r[i-1]===" "||r[i-1]==="	";)i--;return r.slice(0,i)+r.slice(a)},t)),n.shouldDeleteLineBreaks&&(t=t.split(`
`).filter(r=>r.trim()).join(`
`)),n.includeWatermark!==!1&&(t+=`
`+yp),t},Js=e=>[...new Set((e??[]).flatMap(n=>[...n.matchAll(/line\s+(\d+)/gi)].map(t=>Number(t[1]))))],mv=(e,n)=>(e==null?void 0:e.replace(/\r\n?/gu,`
`))===n.replace(/\r\n?/gu,`
`),vv=()=>{const[e,n]=z.useState(4),[t,r]=z.useState(bm),[i,a]=z.useState(""),[o,s]=z.useState("jass"),[l,u]=z.useState([{id:"tab-1",name:"Untitled 1",source:"",language:"jass"}]),[d,f]=z.useState("tab-1"),[p,m]=z.useState(),[T,_]=z.useState("automatic"),A=z.useRef(d);A.current=d;const y=z.useRef(2),g=z.useRef(1),h=z.useRef(new Map),S=(W,Z)=>{const ie=h.current.get(W);if(ie)return ie;const re=Z??`${W}-auto-lua-${g.current++}`;return h.current.set(W,re),re},x=W=>h.current.get(W),b=W=>h.current.delete(W),D=W=>{a(W);const Z=Wr(W),ie=Z?void 0:Ks(W);u(re=>re.map(de=>de.id===A.current?de.source===W?de:{...de,source:W,conversionErrors:void 0,name:de.customName?de.name:ie??(Z?de.name:`Untitled ${de.id.slice(4)}`)}:de))},C=W=>{s(W),u(Z=>Z.map(ie=>ie.id===A.current?{...ie,language:W}:ie))},$=W=>{var re;const Z=l.find(de=>de.id===W);if(!Z)return;if(Z.language==="lua"){m(W);return}f(W),a(Z.source),s(Z.language);const ie=l.find(de=>de.sourceTabId===Z.id&&de.name===Z.name);E(Z.language==="jass"&&!!Z.source.trim()&&!mv(ie==null?void 0:ie.sourceSnapshot,Z.source)),q(void 0),ge((re=Z.conversionErrors)!=null&&re.length?{kind:"error",message:Z.conversionErrors.join(`
`),lines:Js(Z.conversionErrors)}:{kind:"idle",message:""})},N=W=>{l.some(Z=>Z.id===W&&Z.language==="lua")&&m(W)},F=(W="")=>{const Z=y.current++;return{id:`tab-${Z}`,name:Ks(W)??`Untitled ${Z}`,source:W,language:"jass"}},G=()=>{const W=F();u(Z=>[...Z,W]),f(W.id),a(""),s("jass"),E(!1)},X=W=>{const Z=l.filter(J=>!W.includes(J.id));Z.length||Z.push(F());const ie=Z.find(J=>J.id===d),re=l.findIndex(J=>J.id===d),de=ie??Z[Math.min(Math.max(0,re-1),Z.length-1)];U(Z,de.id),ie||(E(de.language==="jass"&&!!de.source.trim()),q(void 0),ge({kind:"idle",message:""}))},L=W=>X([W]),R=W=>X(l.filter(Z=>Z.language===W).map(Z=>Z.id)),P=(W,Z)=>{u(ie=>ie.map(re=>re.id===W&&re.language==="jass"?{...re,name:Z,customName:!0}:re))},U=(W,Z=d)=>{u(W);const ie=W.find(re=>re.id===Z);if((ie==null?void 0:ie.language)==="lua"){m(ie.id);return}ie&&(f(ie.id),a(ie.source),s(ie.language))},[M,E]=z.useState(!1),[w,O]=z.useState([]),[H,q]=z.useState(),K=z.useRef(!1),Q=z.useRef(""),[ae,ge]=z.useState({kind:"idle",message:""});return{spacing:e,setSpacing:n,config:t,setConfig:r,codeInput:i,setCodeInput:D,sourceLanguage:o,setSourceLanguage:C,tabs:l,activeTabId:d,activeLuaTabId:p,conversionMode:T,setConversionMode:_,getAutoOutputId:S,findAutoOutputId:x,beginAutoOutputSession:b,activateTab:$,activateLuaTab:N,addTab:G,createTab:F,closeTab:L,closeTabGroup:R,renameTab:P,setTabs:U,needsConversion:M,setNeedsConversion:E,missingDependencies:w,setMissingDependencies:O,focusLine:H,setFocusLine:q,isConverted:K,prevText:Q,status:ae,setStatus:ge}},wt=Wn.createContext(null);var ze=Uint8Array,cn=Uint16Array,ql=Int32Array,Zl=new ze([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),eu=new ze([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Dc=new ze([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Tp=function(e,n){for(var t=new cn(31),r=0;r<31;++r)t[r]=n+=1<<e[r-1];for(var i=new ql(t[30]),r=1;r<30;++r)for(var a=t[r];a<t[r+1];++a)i[a]=a-t[r]<<5|r;return{b:t,r:i}},Ep=Tp(Zl,2),yv=Ep.b,Qs=Ep.r;yv[28]=258,Qs[258]=28;var Tv=Tp(eu,0),Ic=Tv.r,Xs=new cn(32768);for(var Te=0;Te<32768;++Te){var rt=(Te&43690)>>1|(Te&21845)<<1;rt=(rt&52428)>>2|(rt&13107)<<2,rt=(rt&61680)>>4|(rt&3855)<<4,Xs[Te]=((rt&65280)>>8|(rt&255)<<8)>>1}var ai=function(e,n,t){for(var r=e.length,i=0,a=new cn(n);i<r;++i)e[i]&&++a[e[i]-1];var o=new cn(n);for(i=1;i<n;++i)o[i]=o[i-1]+a[i-1]<<1;var s;if(t){s=new cn(1<<n);var l=15-n;for(i=0;i<r;++i)if(e[i])for(var u=i<<4|e[i],d=n-e[i],f=o[e[i]-1]++<<d,p=f|(1<<d)-1;f<=p;++f)s[Xs[f]>>l]=u}else for(s=new cn(r),i=0;i<r;++i)e[i]&&(s[i]=Xs[o[e[i]-1]++]>>15-e[i]);return s},$t=new ze(288);for(var Te=0;Te<144;++Te)$t[Te]=8;for(var Te=144;Te<256;++Te)$t[Te]=9;for(var Te=256;Te<280;++Te)$t[Te]=7;for(var Te=280;Te<288;++Te)$t[Te]=8;var Ga=new ze(32);for(var Te=0;Te<32;++Te)Ga[Te]=5;var Ev=ai($t,9,0),_v=ai(Ga,5,0),_p=function(e){return(e+7)/8|0},kp=function(e,n,t){return(n==null||n<0)&&(n=0),(t==null||t>e.length)&&(t=e.length),new ze(e.subarray(n,t))},kv=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],xr=function(e,n,t){var r=new Error(n||kv[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,xr),!t)throw r;return r},Gn=function(e,n,t){t<<=n&7;var r=n/8|0;e[r]|=t,e[r+1]|=t>>8},Fr=function(e,n,t){t<<=n&7;var r=n/8|0;e[r]|=t,e[r+1]|=t>>8,e[r+2]|=t>>16},Yo=function(e,n){for(var t=[],r=0;r<e.length;++r)e[r]&&t.push({s:r,f:e[r]});var i=t.length,a=t.slice();if(i<=1){var o=i&&t[0].s,s=new ze(o+1);return s[o]=1,{t:s,l:1}}t.sort(function(b,D){return b.f-D.f}),t.push({s:-1,f:25001});var l=t[0],u=t[1],d=0,f=1,p=2;for(t[0]={s:-1,f:l.f+u.f,l,r:u};f!=i-1;)l=t[t[d].f<t[p].f?d++:p++],u=t[d!=f&&t[d].f<t[p].f?d++:p++],t[f++]={s:-1,f:l.f+u.f,l,r:u};for(var m=a[0].s,r=1;r<i;++r)a[r].s>m&&(m=a[r].s);var T=new cn(m+1),_=qs(t[f-1],T,0);if(_>n){var r=0,A=0,y=_-n,g=1<<y;for(a.sort(function(D,C){return T[C.s]-T[D.s]||D.f-C.f});r<i;++r){var h=a[r].s;if(T[h]>n)A+=g-(1<<_-T[h]),T[h]=n;else break}for(A>>=y;A>0;){var S=a[r].s;T[S]<n?A-=1<<n-T[S]++-1:++r}for(;r>=0&&A;--r){var x=a[r].s;T[x]==n&&(--T[x],++A)}_=n}return{t:new ze(T),l:_}},qs=function(e,n,t){return e.s==-1?Math.max(qs(e.l,n,t+1),qs(e.r,n,t+1)):n[e.s]=t},Lc=function(e){for(var n=e.length;n&&!e[--n];);for(var t=new cn(++n),r=0,i=e[0],a=1,o=function(l){t[r++]=l},s=1;s<=n;++s)if(e[s]==i&&s!=n)++a;else{if(!i&&a>2){for(;a>138;a-=138)o(32754);a>2&&(o(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(o(i),--a;a>6;a-=6)o(8304);a>2&&(o(a-3<<5|8208),a=0)}for(;a--;)o(i);a=1,i=e[s]}return{c:t.subarray(0,r),n}},zr=function(e,n){for(var t=0,r=0;r<n.length;++r)t+=e[r]*n[r];return t},xp=function(e,n,t){var r=t.length,i=_p(n+2);e[i]=r,e[i+1]=r>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var a=0;a<r;++a)e[i+a+4]=t[a];return(i+4+r)*8},Cc=function(e,n,t,r,i,a,o,s,l,u,d){Gn(n,d++,t),++i[256];for(var f=Yo(i,15),p=f.t,m=f.l,T=Yo(a,15),_=T.t,A=T.l,y=Lc(p),g=y.c,h=y.n,S=Lc(_),x=S.c,b=S.n,D=new cn(19),C=0;C<g.length;++C)++D[g[C]&31];for(var C=0;C<x.length;++C)++D[x[C]&31];for(var $=Yo(D,7),N=$.t,F=$.l,G=19;G>4&&!N[Dc[G-1]];--G);var X=u+5<<3,L=zr(i,$t)+zr(a,Ga)+o,R=zr(i,p)+zr(a,_)+o+14+3*G+zr(D,N)+2*D[16]+3*D[17]+7*D[18];if(l>=0&&X<=L&&X<=R)return xp(n,d,e.subarray(l,l+u));var P,U,M,E;if(Gn(n,d,1+(R<L)),d+=2,R<L){P=ai(p,m,0),U=p,M=ai(_,A,0),E=_;var w=ai(N,F,0);Gn(n,d,h-257),Gn(n,d+5,b-1),Gn(n,d+10,G-4),d+=14;for(var C=0;C<G;++C)Gn(n,d+3*C,N[Dc[C]]);d+=3*G;for(var O=[g,x],H=0;H<2;++H)for(var q=O[H],C=0;C<q.length;++C){var K=q[C]&31;Gn(n,d,w[K]),d+=N[K],K>15&&(Gn(n,d,q[C]>>5&127),d+=q[C]>>12)}}else P=Ev,U=$t,M=_v,E=Ga;for(var C=0;C<s;++C){var Q=r[C];if(Q>255){var K=Q>>18&31;Fr(n,d,P[K+257]),d+=U[K+257],K>7&&(Gn(n,d,Q>>23&31),d+=Zl[K]);var ae=Q&31;Fr(n,d,M[ae]),d+=E[ae],ae>3&&(Fr(n,d,Q>>5&8191),d+=eu[ae])}else Fr(n,d,P[Q]),d+=U[Q]}return Fr(n,d,P[256]),d+U[256]},xv=new ql([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Sv=new ze(0),wv=function(e,n,t,r,i,a){var o=a.z==null?e.length:a.z,s=new ze(r+o+5*(1+Math.ceil(o/7e3))+i),l=s.subarray(r,s.length-i),u=a.l,d=(a.r||0)&7,f=a.w||0;if(n){d&&(l[0]=a.r>>3);for(var p=xv[n-1],m=p>>13,T=p&8191,_=(1<<t)-1,A=a.p||new cn(32768),y=a.h||new cn(_+1),g=Math.ceil(t/3),h=2*g,S=function(te){return(e[te]^e[te+1]<<g^e[te+2]<<h)&_},x=new ql(25e3),b=new cn(288),D=new cn(32),C=0,$=0,N=a.i||0,F=0,G=f;N+2<o;++N){var X=S(N),L=N&32767,R=y[X];if(A[L]=R,y[X]=L,f<=N){var P=o-N;if((C>7e3||F>24576)&&(P>423||!u)){d=Cc(e,l,0,x,b,D,$,F,G,N-G,d),F=C=$=0,G=N;for(var U=0;U<286;++U)b[U]=0;for(var U=0;U<30;++U)D[U]=0}var M=2,E=0,w=T,O=L-R&32767;if(P>2&&X==S(N-O))for(var H=Math.min(m,P)-1,q=Math.min(32767,N),K=Math.min(258,P);O<=q&&--w&&L!=R;){if(e[N+M]==e[N+M-O]){for(var Q=0;Q<K&&e[N+Q]==e[N+Q-O];++Q);if(Q>M){if(M=Q,E=O,Q>H)break;for(var ae=Math.min(O,Q-2),ge=0,U=0;U<ae;++U){var W=N-O+U&32767,Z=A[W],ie=W-Z&32767;ie>ge&&(ge=ie,R=W)}}}L=R,R=A[L],O+=L-R&32767}if(E){x[F++]=268435456|Qs[M]<<18|Ic[E];var re=Qs[M]&31,de=Ic[E]&31;$+=Zl[re]+eu[de],++b[257+re],++D[de],f=N+M,++C}else x[F++]=e[N],++b[e[N]]}}for(N=Math.max(N,f);N<o;++N)x[F++]=e[N],++b[e[N]];d=Cc(e,l,u,x,b,D,$,F,G,N-G,d),u||(a.r=d&7|l[d/8|0]<<3,d-=7,a.h=y,a.p=A,a.i=N)}else{for(var J=Math.max(o,f+u),N=f;N<J;N+=65535){var ee=N+65535;ee>=o&&(l[d/8|0]=u,ee=o),d=xp(l,d+1,e.subarray(N,ee))}a.i=o}return kp(s,0,r+_p(d)+i)},bv=function(){for(var e=new Int32Array(256),n=0;n<256;++n){for(var t=n,r=9;--r;)t=(t&1&&-306674912)^t>>>1;e[n]=t}return e}(),Av=function(){var e=-1;return{p:function(n){for(var t=e,r=0;r<n.length;++r)t=bv[t&255^n[r]]^t>>>8;e=t},d:function(){return~e}}},Dv=function(e,n,t,r,i){if(!i&&(i={l:1},n.dictionary)){var a=n.dictionary.subarray(-32768),o=new ze(a.length+e.length);o.set(a),o.set(e,a.length),e=o,i.w=a.length}return wv(e,n.level==null?6:n.level,n.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+n.mem,t,r,i)},nu=function(e,n){var t={};for(var r in e)t[r]=e[r];for(var r in n)t[r]=n[r];return t},Ce=function(e,n,t){for(;t;++n)e[n]=t,t>>>=8},lt=function(e,n,t){for(;t;++n)t-=e[n]=t%256,t/=256};function Iv(e,n){return Dv(e,n||{},0,0)}var Sp=function(e,n,t,r){for(var i in e){var a=e[i],o=n+i,s=r;Array.isArray(a)&&(s=nu(r,a[1]),a=a[0]),ArrayBuffer.isView(a)?t[o]=[a,s]:(t[o+="/"]=[new ze(0),s],Sp(a,o,t,r))}},Rc=typeof TextEncoder<"u"&&new TextEncoder,Lv=typeof TextDecoder<"u"&&new TextDecoder,Cv=0;try{Lv.decode(Sv,{stream:!0}),Cv=1}catch{}function $a(e,n){if(n){for(var t=new ze(e.length),r=0;r<e.length;++r)t[r]=e.charCodeAt(r);return t}if(Rc)return Rc.encode(e);for(var i=e.length,a=new ze(e.length+(e.length>>1)),o=0,s=function(d){a[o++]=d},r=0;r<i;++r){if(o+5>a.length){var l=new ze(o+8+(i-r<<1));l.set(a),a=l}var u=e.charCodeAt(r);u<128||n?s(u):u<2048?(s(192|u>>6),s(128|u&63)):u>55295&&u<57344?(u=65536+((u&1023)<<10)|e.charCodeAt(++r)&1023,s(240|u>>18),s(128|u>>12&63),s(128|u>>6&63),s(128|u&63)):(s(224|u>>12),s(128|u>>6&63),s(128|u&63))}return kp(a,0,o)}var wp=function(e){var n=0;if(e)for(var t in e){var r=e[t].length;n+=r+4}return n>65535&&xr(9),n},Zs=function(e,n,t){return Math.max(e,n,t)>4294967295?t<0?20:28:0},Nc=function(e,n,t,r,i,a,o,s){var l=r.length,u=s&&s.length,d=t.extra,f=t.size;d&&d[1]&&xr(9),Ce(e,n,o>=0?33639248:67324752),n+=4,o>=0&&(e[n++]=20,e[n++]=t.os),e[n]=20,n+=2,e[n++]=t.flag<<1|(a<0&&8),e[n++]=i&&8,e[n++]=t.compression,e[n++]=t.compression>>8;var p=new Date(t.mtime==null?Date.now():t.mtime),m=p.getFullYear()-1980;if((m<0||m>119)&&xr(10),Ce(e,n,m<<25|p.getMonth()+1<<21|p.getDate()<<16|p.getHours()<<11|p.getMinutes()<<5|p.getSeconds()>>1),n+=4,a>=0){var T=Zs(f,a,o);if(T){var _=new ze(T-4);d=nu(d||{},{1:_}),lt(_,0,f),lt(_,8,a),o>=0&&(lt(_,16,o),o=4294967295),f=a=4294967295}Ce(e,n,t.crc),Ce(e,n+4,a),Ce(e,n+8,f)}Ce(e,n+12,l),Ce(e,n+14,wp(d)),n+=16,o>=0&&(Ce(e,n,u),Ce(e,n+6,t.attrs),Ce(e,n+10,o),n+=14),e.set(r,n),n+=l;for(var A in d){var y=d[A],g=y.length;Ce(e,n,+A),Ce(e,n+2,g),e.set(y,n+4),n+=4+g}return u&&(e.set(s,n),n+=u),n},Rv=function(e,n){return e>65535||n>4294967295?98:22},Nv=function(e,n,t,r,i,a){(r>65535||a>4294967295)&&(Ce(e,n,101075792),e[n+4]=44,e[n+12]=e[n+14]=45,lt(e,n+24,r),lt(e,n+32,r),lt(e,n+40,i),lt(e,n+48,a),Ce(e,n+56,117853008),lt(e,n+64,n+t),e[n+72]=1,r=65535,i=a=4294967295,n+=76),Ce(e,n,101010256),Ce(e,n+8,r),Ce(e,n+10,r),Ce(e,n+12,i),Ce(e,n+16,a)};function Pv(e,n){n||(n={});var t=Object.create(null),r=[];Sp(e,"",t,n);var i=0,a=0;for(var o in t){var s=t[o],l=s[0],u=s[1],d=u.level==0?0:8,f=$a(o),p=f.length,m=u.comment,T=m&&$a(m),_=T?T.length:0,A=wp(u.extra);p>65535&&xr(11),_>65535&&xr(15);var y=d?Iv(l,u):l,g=y.length,h=Av();h.p(l),r.push(nu(u,{size:l.length,crc:h.d(),c:y,f,m:T,u:p!=o.length||T&&m.length!=_,o:i,compression:d}));var S=30+p+A+Zs(l.length,g,-1)+g;a+=S+46+p+A+Zs(l.length,g,i)+_,i+=S}for(var x=new ze(a+Rv(r.length,i)),b=i,D=a-i,C=0;C<r.length;++C){var f=r[C];x.set(f.c,Nc(x,f.o,f,f.f,f.u,f.c.length,-1)),i=Nc(x,i,f,f.f,f.u,f.c.length,f.o,f.m)}return Nv(x,i,0,r.length,D,b),x}const Mv=e=>{const n=new Set;return e.map(t=>{const r=[...t.name].map(a=>{const o=a.codePointAt(0)??0;return/[<>:"/\\|?*]/u.test(a)||o<32?"_":a}).join("").replace(/[. ]+$/u,"")||"Untitled";let i=`${r}.lua`;for(let a=2;n.has(i.toLowerCase());a++)i=`${r} (${a}).lua`;return n.add(i.toLowerCase()),{name:i,source:t.source}})},Ov=e=>{if(!e.length)return;const n=e.length===1,t=new Date,r=[t.getFullYear()%100,t.getMonth()+1,t.getDate(),t.getHours(),t.getMinutes()].map(l=>String(l).padStart(2,"0")).join(""),i=n?e[0].name:`vJass2Lua-${r}.zip`,a=n?$a(e[0].source):Pv(Object.fromEntries(e.map(l=>[l.name,$a(l.source)]))),o=URL.createObjectURL(new Blob([new Uint8Array(a).buffer],{type:n?"text/plain;charset=utf-8":"application/zip"})),s=document.createElement("a");s.href=o,s.download=i,s.click(),window.setTimeout(()=>URL.revokeObjectURL(o),1e3)};function bp({tabs:e,onClose:n}){const t=z.useRef(null),r=z.useRef(null),[i,a]=z.useState("");z.useEffect(()=>{var d;const l=t.current;if(!l)return;l.open||l.showModal(),(d=r.current)==null||d.focus();const u=f=>{f.key!=="Escape"||!l.open||(f.preventDefault(),f.stopPropagation(),l.close())};return window.addEventListener("keydown",u,!0),()=>window.removeEventListener("keydown",u,!0)},[]);const o=Mv(e),s=async(l,u)=>{try{await navigator.clipboard.writeText(u),a(`Copied ${l} to clipboard.`)}catch{a(`Could not copy ${l}. Clipboard access was denied.`)}};return k.jsxs("dialog",{ref:t,className:"export-dialog","aria-labelledby":"export-title",onClose:n,onCancel:l=>{l.preventDefault(),l.currentTarget.close()},children:[k.jsxs("header",{children:[k.jsx("h2",{id:"export-title",ref:r,tabIndex:-1,children:"Share Lua"}),k.jsx("button",{className:"export-close",type:"button","aria-label":"Close share dialog",onClick:()=>{var l;return(l=t.current)==null?void 0:l.close()},children:k.jsx("span",{className:"export-close-icon","aria-hidden":"true"})})]}),k.jsx("ul",{children:o.map(({name:l,source:u})=>k.jsxs("li",{children:[k.jsx("span",{className:"export-filename",children:l}),k.jsxs("button",{type:"button",className:"export-copy","aria-label":`Copy ${l} to clipboard`,onClick:()=>void s(l,u),children:[k.jsx("span",{className:"export-copy-icon","aria-hidden":"true"}),"Copy"]})]},l))}),k.jsx("footer",{children:k.jsxs("button",{className:"export-download",type:"button",onClick:()=>Ov(o),children:[k.jsx("span",{className:"export-download-icon","aria-hidden":"true",children:"↓"}),o.length===1?"Download Lua file":"Download all as ZIP"]})}),k.jsx("p",{role:"status",children:i})]})}const Kt=e=>e.name+(e.language==="lua"?".lua":".j");function jv({tab:e,onSave:n,onClose:t}){const r=z.useRef(null),i=z.useRef(null),[a,o]=z.useState(e.name),s=a.trim().replace(/\.j$/iu,""),l=!!s&&!/[<>:"/\\|?*]/u.test(s)&&![...s].some(u=>(u.codePointAt(0)??0)<32)&&!/[. ]$/u.test(s);return z.useEffect(()=>{var u,d,f;(u=r.current)!=null&&u.open||(d=r.current)==null||d.showModal(),(f=i.current)==null||f.select()},[]),k.jsx("dialog",{ref:r,className:"export-dialog rename-tab-dialog","aria-labelledby":"rename-tab-title",onClose:t,children:k.jsxs("form",{onSubmit:u=>{var d;u.preventDefault(),l&&((d=r.current)==null||d.close(),n(s))},children:[k.jsx("h2",{id:"rename-tab-title",children:"Rename vJASS file"}),k.jsx("label",{htmlFor:"rename-tab-input",children:"File name"}),k.jsxs("div",{className:"rename-tab-field",children:[k.jsx("input",{ref:i,id:"rename-tab-input",value:a,"aria-describedby":"rename-tab-suffix",onChange:u=>o(u.target.value)}),k.jsx("span",{id:"rename-tab-suffix",children:".j"})]}),!l&&k.jsx("p",{children:"Enter a valid filename."}),k.jsxs("footer",{children:[k.jsx("button",{type:"button",onClick:()=>{var u;return(u=r.current)==null?void 0:u.close()},children:"Cancel"}),k.jsx("button",{type:"submit",className:"export-download",disabled:!l,children:"Rename"})]})]})})}function Uv({language:e}){const n=z.useContext(wt),t=z.useRef(null),r=z.useRef(null),[i,a]=z.useState(),[o,s]=z.useState(),[l,u]=z.useState();z.useEffect(()=>{var D,C;const h=(C=(D=t.current)==null?void 0:D.querySelector('[aria-selected="true"]'))==null?void 0:C.parentElement,S=h==null?void 0:h.parentElement;if(!h||!S)return;const x=S.getBoundingClientRect(),b=h.getBoundingClientRect();b.left<x.left?S.scrollLeft+=b.left-x.left:b.right>x.right&&(S.scrollLeft+=b.right-x.right)},[n.activeTabId]),z.useLayoutEffect(()=>{var b;const h=r.current;if(!i||!h)return;const{width:S,height:x}=h.getBoundingClientRect();h.style.left=Math.max(8,Math.min(i.x,window.innerWidth-S-8))+"px",h.style.top=Math.max(8,Math.min(i.y,window.innerHeight-x-8))+"px",(b=h.querySelector("button"))==null||b.focus()},[i]),z.useEffect(()=>{if(!i)return;const h=S=>{var x;(x=r.current)!=null&&x.contains(S.target)||a(void 0)};return window.addEventListener("pointerdown",h,!0),()=>window.removeEventListener("pointerdown",h,!0)},[i]);const d=(h,S,x,b)=>{const D=S.getBoundingClientRect();a({language:h,trigger:S,tab:x,x:(b==null?void 0:b.x)??D.left,y:(b==null?void 0:b.y)??D.bottom})},f=()=>{a(void 0),i==null||i.trigger.focus()},p=async h=>{f();try{await navigator.clipboard.writeText(h.source),n.setStatus({kind:"success",message:"Copied "+Kt(h)+" to clipboard."})}catch{n.setStatus({kind:"error",message:"Clipboard access was denied."})}},m=n.tabs.filter(h=>h.language===e),T=i==null?void 0:i.tab,_=o,A=_==null?void 0:_.tab,y=e==="jass"?"vJASS":"Lua",g=e==="jass"?n.activeTabId:n.activeLuaTabId;return k.jsxs("div",{className:"editor-tab-groups",ref:t,children:[k.jsxs("section",{className:"editor-tab-group","aria-label":y,onContextMenu:h=>{h.preventDefault();const S=h.currentTarget.querySelector(".editor-tab-group-label");S&&d(e,S,void 0,{x:h.clientX,y:h.clientY})},children:[k.jsx("button",{type:"button",className:"editor-tab-group-label",title:y+" file actions","aria-haspopup":"menu","aria-expanded":(i==null?void 0:i.language)===e&&!i.tab,onClick:h=>d(e,h.currentTarget),"aria-label":y+" menu",children:k.jsxs("svg",{"aria-hidden":"true",viewBox:"0 0 16 16",width:"16",height:"16",fill:"currentColor",children:[k.jsx("circle",{cx:"8",cy:"3",r:"1.25"}),k.jsx("circle",{cx:"8",cy:"8",r:"1.25"}),k.jsx("circle",{cx:"8",cy:"13",r:"1.25"})]})}),k.jsx("div",{className:"editor-tabs",role:"tablist","aria-label":y,children:m.map(h=>{const S=h.id===g;return k.jsxs("div",{className:"editor-tab"+(S?" active":""),"data-tab-id":h.id,onContextMenu:x=>{x.preventDefault(),x.stopPropagation();const b=x.currentTarget.querySelector('[role="tab"]');b&&d(e,b,h,{x:x.clientX,y:x.clientY})},children:[k.jsx("button",{type:"button",role:"tab","aria-selected":S,"aria-haspopup":"menu",title:Kt(h)+" · right-click for file actions",onClick:x=>S?d(e,x.currentTarget,h):n.activateTab(h.id),onKeyDown:x=>{x.key!=="ContextMenu"&&!(x.shiftKey&&x.key==="F10")||(x.preventDefault(),d(e,x.currentTarget,h))},children:Kt(h)}),k.jsx("button",{type:"button",className:"editor-tab-close","aria-label":"Close "+Kt(h),onClick:()=>n.closeTab(h.id),children:"x"})]},h.id)})}),e==="jass"&&k.jsx("button",{type:"button",className:"editor-tab-add",onClick:n.addTab,"aria-label":"Add source tab",title:"Add source tab",children:"+"})]}),i&&Kl.createPortal(k.jsxs("div",{ref:r,className:"editor-tab-menu",role:"menu","aria-label":i.tab?Kt(i.tab)+" actions":i.language+" group actions",onKeyDown:h=>{var D;if(h.key==="Escape"){h.preventDefault(),f();return}if(h.key==="Tab"){f();return}if(!["ArrowDown","ArrowUp","Home","End"].includes(h.key))return;h.preventDefault();const S=[...h.currentTarget.querySelectorAll("button")],x=S.indexOf(document.activeElement),b=h.key==="Home"?0:h.key==="End"?S.length-1:(x+(h.key==="ArrowDown"?1:-1)+S.length)%S.length;(D=S[b])==null||D.focus()},children:[i.tab&&i.language==="jass"&&k.jsx("button",{type:"button",role:"menuitem",onClick:()=>{s(i),a(void 0)},children:"Rename file…"}),i.language==="lua"&&k.jsxs(k.Fragment,{children:[T&&k.jsxs("button",{type:"button",role:"menuitem",onClick:()=>void p(T),children:["Copy ",Kt(T)," to clipboard"]}),k.jsx("button",{type:"button",role:"menuitem",onClick:()=>{u(i),a(void 0)},children:"Share Lua…"})]}),T&&k.jsx("button",{type:"button",role:"menuitem",onClick:()=>{a(void 0),n.closeTab(T.id)},children:"Close tab"}),k.jsx("button",{type:"button",role:"menuitem",onClick:()=>{a(void 0),n.closeTabGroup(i.language)},children:"Close all tabs in group"})]}),document.body),A&&_&&k.jsx(jv,{tab:A,onSave:h=>{n.renameTab(A.id,h),s(void 0),_.trigger.focus()},onClose:()=>{s(void 0),_.trigger.focus()}}),l&&k.jsx(bp,{tabs:m,onClose:()=>{u(void 0),l.trigger.focus()}})]})}function Fv(e,n,t){return n in e?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,e}function Pc(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);n&&(r=r.filter(function(i){return Object.getOwnPropertyDescriptor(e,i).enumerable})),t.push.apply(t,r)}return t}function Mc(e){for(var n=1;n<arguments.length;n++){var t=arguments[n]!=null?arguments[n]:{};n%2?Pc(Object(t),!0).forEach(function(r){Fv(e,r,t[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):Pc(Object(t)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(t,r))})}return e}function zv(e,n){if(e==null)return{};var t={},r=Object.keys(e),i,a;for(a=0;a<r.length;a++)i=r[a],!(n.indexOf(i)>=0)&&(t[i]=e[i]);return t}function Gv(e,n){if(e==null)return{};var t=zv(e,n),r,i;if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);for(i=0;i<a.length;i++)r=a[i],!(n.indexOf(r)>=0)&&Object.prototype.propertyIsEnumerable.call(e,r)&&(t[r]=e[r])}return t}function $v(e,n){return Bv(e)||Hv(e,n)||Vv(e,n)||Wv()}function Bv(e){if(Array.isArray(e))return e}function Hv(e,n){if(!(typeof Symbol>"u"||!(Symbol.iterator in Object(e)))){var t=[],r=!0,i=!1,a=void 0;try{for(var o=e[Symbol.iterator](),s;!(r=(s=o.next()).done)&&(t.push(s.value),!(n&&t.length===n));r=!0);}catch(l){i=!0,a=l}finally{try{!r&&o.return!=null&&o.return()}finally{if(i)throw a}}return t}}function Vv(e,n){if(e){if(typeof e=="string")return Oc(e,n);var t=Object.prototype.toString.call(e).slice(8,-1);if(t==="Object"&&e.constructor&&(t=e.constructor.name),t==="Map"||t==="Set")return Array.from(e);if(t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t))return Oc(e,n)}}function Oc(e,n){(n==null||n>e.length)&&(n=e.length);for(var t=0,r=new Array(n);t<n;t++)r[t]=e[t];return r}function Wv(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Yv(e,n,t){return n in e?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,e}function jc(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);n&&(r=r.filter(function(i){return Object.getOwnPropertyDescriptor(e,i).enumerable})),t.push.apply(t,r)}return t}function Uc(e){for(var n=1;n<arguments.length;n++){var t=arguments[n]!=null?arguments[n]:{};n%2?jc(Object(t),!0).forEach(function(r){Yv(e,r,t[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):jc(Object(t)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(t,r))})}return e}function Kv(){for(var e=arguments.length,n=new Array(e),t=0;t<e;t++)n[t]=arguments[t];return function(r){return n.reduceRight(function(i,a){return a(i)},r)}}function Yr(e){return function n(){for(var t=this,r=arguments.length,i=new Array(r),a=0;a<r;a++)i[a]=arguments[a];return i.length>=e.length?e.apply(this,i):function(){for(var o=arguments.length,s=new Array(o),l=0;l<o;l++)s[l]=arguments[l];return n.apply(t,[].concat(i,s))}}}function Ba(e){return{}.toString.call(e).includes("Object")}function Jv(e){return!Object.keys(e).length}function Si(e){return typeof e=="function"}function Qv(e,n){return Object.prototype.hasOwnProperty.call(e,n)}function Xv(e,n){return Ba(n)||Tt("changeType"),Object.keys(n).some(function(t){return!Qv(e,t)})&&Tt("changeField"),n}function qv(e){Si(e)||Tt("selectorType")}function Zv(e){Si(e)||Ba(e)||Tt("handlerType"),Ba(e)&&Object.values(e).some(function(n){return!Si(n)})&&Tt("handlersType")}function ey(e){e||Tt("initialIsRequired"),Ba(e)||Tt("initialType"),Jv(e)&&Tt("initialContent")}function ny(e,n){throw new Error(e[n]||e.default)}var ty={initialIsRequired:"initial state is required",initialType:"initial state should be an object",initialContent:"initial state shouldn't be an empty object",handlerType:"handler should be an object or a function",handlersType:"all handlers should be a functions",selectorType:"selector should be a function",changeType:"provided value of changes should be an object",changeField:'it seams you want to change a field in the state which is not specified in the "initial" state',default:"an unknown error accured in `state-local` package"},Tt=Yr(ny)(ty),Zi={changes:Xv,selector:qv,handler:Zv,initial:ey};function ry(e){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};Zi.initial(e),Zi.handler(n);var t={current:e},r=Yr(oy)(t,n),i=Yr(ay)(t),a=Yr(Zi.changes)(e),o=Yr(iy)(t);function s(){var u=arguments.length>0&&arguments[0]!==void 0?arguments[0]:function(d){return d};return Zi.selector(u),u(t.current)}function l(u){Kv(r,i,a,o)(u)}return[s,l]}function iy(e,n){return Si(n)?n(e.current):n}function ay(e,n){return e.current=Uc(Uc({},e.current),n),n}function oy(e,n,t){return Si(n)?n(e.current):Object.keys(t).forEach(function(r){var i;return(i=n[r])===null||i===void 0?void 0:i.call(n,e.current[r])}),t}var sy={create:ry},ly={paths:{vs:"https://cdn.jsdelivr.net/npm/monaco-editor@0.36.1/min/vs"}};function uy(e){return function n(){for(var t=this,r=arguments.length,i=new Array(r),a=0;a<r;a++)i[a]=arguments[a];return i.length>=e.length?e.apply(this,i):function(){for(var o=arguments.length,s=new Array(o),l=0;l<o;l++)s[l]=arguments[l];return n.apply(t,[].concat(i,s))}}}function cy(e){return{}.toString.call(e).includes("Object")}function dy(e){return e||Fc("configIsRequired"),cy(e)||Fc("configType"),e.urls?(fy(),{paths:{vs:e.urls.monacoBase}}):e}function fy(){console.warn(Ap.deprecation)}function py(e,n){throw new Error(e[n]||e.default)}var Ap={configIsRequired:"the configuration object is required",configType:"the configuration object should be an object",default:"an unknown error accured in `@monaco-editor/loader` package",deprecation:`Deprecation warning!
    You are using deprecated way of configuration.

    Instead of using
      monaco.config({ urls: { monacoBase: '...' } })
    use
      monaco.config({ paths: { vs: '...' } })

    For more please check the link https://github.com/suren-atoyan/monaco-loader#config
  `},Fc=uy(py)(Ap),hy={config:dy},gy=function(){for(var n=arguments.length,t=new Array(n),r=0;r<n;r++)t[r]=arguments[r];return function(i){return t.reduceRight(function(a,o){return o(a)},i)}};function Dp(e,n){return Object.keys(n).forEach(function(t){n[t]instanceof Object&&e[t]&&Object.assign(n[t],Dp(e[t],n[t]))}),Mc(Mc({},e),n)}var my={type:"cancelation",msg:"operation is manually canceled"};function Ko(e){var n=!1,t=new Promise(function(r,i){e.then(function(a){return n?i(my):r(a)}),e.catch(i)});return t.cancel=function(){return n=!0},t}var vy=sy.create({config:ly,isInitialized:!1,resolve:null,reject:null,monaco:null}),Ip=$v(vy,2),Ci=Ip[0],so=Ip[1];function yy(e){var n=hy.config(e),t=n.monaco,r=Gv(n,["monaco"]);so(function(i){return{config:Dp(i.config,r),monaco:t}})}function Ty(){var e=Ci(function(n){var t=n.monaco,r=n.isInitialized,i=n.resolve;return{monaco:t,isInitialized:r,resolve:i}});if(!e.isInitialized){if(so({isInitialized:!0}),e.monaco)return e.resolve(e.monaco),Ko(Jo);if(window.monaco&&window.monaco.editor)return Lp(window.monaco),e.resolve(window.monaco),Ko(Jo);gy(Ey,ky)(xy)}return Ko(Jo)}function Ey(e){return document.body.appendChild(e)}function _y(e){var n=document.createElement("script");return e&&(n.src=e),n}function ky(e){var n=Ci(function(r){var i=r.config,a=r.reject;return{config:i,reject:a}}),t=_y("".concat(n.config.paths.vs,"/loader.js"));return t.onload=function(){return e()},t.onerror=n.reject,t}function xy(){var e=Ci(function(t){var r=t.config,i=t.resolve,a=t.reject;return{config:r,resolve:i,reject:a}}),n=window.require;n.config(e.config),n(["vs/editor/editor.main"],function(t){Lp(t),e.resolve(t)},function(t){e.reject(t)})}function Lp(e){Ci().monaco||so({monaco:e})}function Sy(){return Ci(function(e){var n=e.monaco;return n})}var Jo=new Promise(function(e,n){return so({resolve:e,reject:n})}),Cp={config:yy,init:Ty,__getMonacoInstance:Sy},wy={wrapper:{display:"flex",position:"relative",textAlign:"initial"},fullWidth:{width:"100%"},hide:{display:"none"}},Qo=wy,by={container:{display:"flex",height:"100%",width:"100%",justifyContent:"center",alignItems:"center"}},Ay=by;function Dy({children:e}){return Wn.createElement("div",{style:Ay.container},e)}var Iy=Dy,Ly=Iy;function Cy({width:e,height:n,isEditorReady:t,loading:r,_ref:i,className:a,wrapperProps:o}){return Wn.createElement("section",{style:{...Qo.wrapper,width:e,height:n},...o},!t&&Wn.createElement(Ly,null,r),Wn.createElement("div",{ref:i,style:{...Qo.fullWidth,...!t&&Qo.hide},className:a}))}var Ry=Cy,Rp=z.memo(Ry);function Ny(e){z.useEffect(e,[])}var Np=Ny;function Py(e,n,t=!0){let r=z.useRef(!0);z.useEffect(r.current||!t?()=>{r.current=!1}:e,n)}var ln=Py;function oi(){}function lr(e,n,t,r){return My(e,r)||Oy(e,n,t,r)}function My(e,n){return e.editor.getModel(Pp(e,n))}function Oy(e,n,t,r){return e.editor.createModel(n,t,r?Pp(e,r):void 0)}function Pp(e,n){return e.Uri.parse(n)}function jy({original:e,modified:n,language:t,originalLanguage:r,modifiedLanguage:i,originalModelPath:a,modifiedModelPath:o,keepCurrentOriginalModel:s=!1,keepCurrentModifiedModel:l=!1,theme:u="light",loading:d="Loading...",options:f={},height:p="100%",width:m="100%",className:T,wrapperProps:_={},beforeMount:A=oi,onMount:y=oi}){let[g,h]=z.useState(!1),[S,x]=z.useState(!0),b=z.useRef(null),D=z.useRef(null),C=z.useRef(null),$=z.useRef(y),N=z.useRef(A),F=z.useRef(!1);Np(()=>{let R=Cp.init();return R.then(P=>(D.current=P)&&x(!1)).catch(P=>(P==null?void 0:P.type)!=="cancelation"&&console.error("Monaco initialization: error:",P)),()=>b.current?L():R.cancel()}),ln(()=>{let R=b.current.getModifiedEditor();R.getOption(D.current.editor.EditorOption.readOnly)?R.setValue(n||""):n!==R.getValue()&&(R.executeEdits("",[{range:R.getModel().getFullModelRange(),text:n||"",forceMoveMarkers:!0}]),R.pushUndoStop())},[n],g),ln(()=>{var R,P;(P=(R=b.current)==null?void 0:R.getModel())==null||P.original.setValue(e||"")},[e],g),ln(()=>{let{original:R,modified:P}=b.current.getModel();D.current.editor.setModelLanguage(R,r||t||"text"),D.current.editor.setModelLanguage(P,i||t||"text")},[t,r,i],g),ln(()=>{var R;(R=D.current)==null||R.editor.setTheme(u)},[u],g),ln(()=>{var R;(R=b.current)==null||R.updateOptions(f)},[f],g);let G=z.useCallback(()=>{var U;if(!D.current)return;N.current(D.current);let R=lr(D.current,e||"",r||t||"text",a||""),P=lr(D.current,n||"",i||t||"text",o||"");(U=b.current)==null||U.setModel({original:R,modified:P})},[t,n,i,e,r,a,o]),X=z.useCallback(()=>{var R;!F.current&&C.current&&(b.current=D.current.editor.createDiffEditor(C.current,{automaticLayout:!0,...f}),G(),(R=D.current)==null||R.editor.setTheme(u),h(!0),F.current=!0)},[f,u,G]);z.useEffect(()=>{g&&$.current(b.current,D.current)},[g]),z.useEffect(()=>{!S&&!g&&X()},[S,g,X]),ln(()=>{if(b.current&&D.current){let R=b.current.getOriginalEditor(),P=lr(D.current,e||"",r||t||"text",a||"");P!==R.getModel()&&R.setModel(P)}},[a],g),ln(()=>{if(b.current&&D.current){let R=b.current.getModifiedEditor(),P=lr(D.current,n||"",i||t||"text",o||"");P!==R.getModel()&&R.setModel(P)}},[o],g);function L(){var P,U,M,E;let R=(P=b.current)==null?void 0:P.getModel();s||((U=R==null?void 0:R.original)==null||U.dispose()),l||((M=R==null?void 0:R.modified)==null||M.dispose()),(E=b.current)==null||E.dispose()}return Wn.createElement(Rp,{width:m,height:p,isEditorReady:g,loading:d,_ref:C,className:T,wrapperProps:_})}var Uy=jy;z.memo(Uy);function Fy(e){let n=z.useRef();return z.useEffect(()=>{n.current=e},[e]),n.current}var zy=Fy,ea=new Map;function Gy({defaultValue:e,defaultLanguage:n,defaultPath:t,value:r,language:i,path:a,theme:o="light",line:s,loading:l="Loading...",options:u={},overrideServices:d={},saveViewState:f=!0,keepCurrentModel:p=!1,width:m="100%",height:T="100%",className:_,wrapperProps:A={},beforeMount:y=oi,onMount:g=oi,onChange:h,onValidate:S=oi}){let[x,b]=z.useState(!1),[D,C]=z.useState(!0),$=z.useRef(null),N=z.useRef(null),F=z.useRef(null),G=z.useRef(g),X=z.useRef(y),L=z.useRef(),R=z.useRef(r),P=zy(a),U=z.useRef(!1),M=z.useRef(!1);Np(()=>{let O=Cp.init();return O.then(H=>($.current=H)&&C(!1)).catch(H=>(H==null?void 0:H.type)!=="cancelation"&&console.error("Monaco initialization: error:",H)),()=>N.current?w():O.cancel()}),ln(()=>{var H,q,K,Q;let O=lr($.current,e||r||"",n||i||"",a||t||"");O!==((H=N.current)==null?void 0:H.getModel())&&(f&&ea.set(P,(q=N.current)==null?void 0:q.saveViewState()),(K=N.current)==null||K.setModel(O),f&&((Q=N.current)==null||Q.restoreViewState(ea.get(a))))},[a],x),ln(()=>{var O;(O=N.current)==null||O.updateOptions(u)},[u],x),ln(()=>{!N.current||r===void 0||(N.current.getOption($.current.editor.EditorOption.readOnly)?N.current.setValue(r):r!==N.current.getValue()&&(M.current=!0,N.current.executeEdits("",[{range:N.current.getModel().getFullModelRange(),text:r,forceMoveMarkers:!0}]),N.current.pushUndoStop(),M.current=!1))},[r],x),ln(()=>{var H,q;let O=(H=N.current)==null?void 0:H.getModel();O&&i&&((q=$.current)==null||q.editor.setModelLanguage(O,i))},[i],x),ln(()=>{var O;s!==void 0&&((O=N.current)==null||O.revealLine(s))},[s],x),ln(()=>{var O;(O=$.current)==null||O.editor.setTheme(o)},[o],x);let E=z.useCallback(()=>{var O;if(!(!F.current||!$.current)&&!U.current){X.current($.current);let H=a||t,q=lr($.current,r||e||"",n||i||"",H||"");N.current=(O=$.current)==null?void 0:O.editor.create(F.current,{model:q,automaticLayout:!0,...u},d),f&&N.current.restoreViewState(ea.get(H)),$.current.editor.setTheme(o),b(!0),U.current=!0}},[e,n,t,r,i,a,u,d,f,o]);z.useEffect(()=>{x&&G.current(N.current,$.current)},[x]),z.useEffect(()=>{!D&&!x&&E()},[D,x,E]),R.current=r,z.useEffect(()=>{var O,H;x&&h&&((O=L.current)==null||O.dispose(),L.current=(H=N.current)==null?void 0:H.onDidChangeModelContent(q=>{M.current||h(N.current.getValue(),q)}))},[x,h]),z.useEffect(()=>{if(x){let O=$.current.editor.onDidChangeMarkers(H=>{var K;let q=(K=N.current.getModel())==null?void 0:K.uri;if(q&&H.find(Q=>Q.path===q.path)){let Q=$.current.editor.getModelMarkers({resource:q});S==null||S(Q)}});return()=>{O==null||O.dispose()}}return()=>{}},[x,S]);function w(){var O,H;(O=L.current)==null||O.dispose(),p?f&&ea.set(a,N.current.saveViewState()):(H=N.current.getModel())==null||H.dispose(),N.current.dispose()}return Wn.createElement(Rp,{width:m,height:T,isEditorReady:x,loading:l,_ref:F,className:_,wrapperProps:A})}var $y=Gy,By=z.memo($y),Hy=By;let Xo=!1;const Vy=e=>{if(Xo||e.languages.getLanguages().some(({id:n})=>n==="jass")){Xo=!0;return}e.languages.register({id:"jass",extensions:[".j",".jass",".vjass"]}),e.languages.setMonarchTokensProvider("jass",{defaultToken:"",tokenPostfix:".jass",keywords:["and","array","call","constant","debug","else","elseif","endfunction","endif","endloop","endmethod","endstruct","endglobals","endlibrary","endscope","extends","function","globals","if","implements","initializer","integer","library","loop","method","module","native","not","nothing","or","private","public","return","scope","set","static","struct","takes","then","type","until","uses","while","returns","local"],operators:["=","==","!=","<",">","<=",">=","+","-","*","/","and","or","not"],tokenizer:{root:[[/\/\/!.*/,"annotation"],[/\/\/.*/,"comment"],[/\/\*/,"comment","@comment"],[/[{}()[\]]/,"@brackets"],[/[;,.]/,"delimiter"],[/[0-9]+(\.[0-9]+)?/,"number"],[/[a-zA-Z_$][\w$]*/,{cases:{"@keywords":"keyword","@default":"identifier"}}],[/[=><!+*/-]/,{cases:{"@operators":"operator","@default":""}}],[/["']([^"'\\]|\\.)*["']/,"string"],[/\s+/,"white"]],comment:[[/[^*/]+/,"comment"],[/\*\//,"comment","@pop"],[new RegExp("[*/]"),"comment"]]}}),e.languages.setLanguageConfiguration("jass",{comments:{lineComment:"//",blockComment:["/*","*/"]},brackets:[["{","}"],["(",")"],["[","]"]],autoClosingPairs:[{open:"(",close:")"},{open:"[",close:"]"},{open:'"',close:'"'}]}),Xo=!0};let qo=!1;const Wy=e=>{if(qo||e.languages.getLanguages().some(({id:n})=>n==="lua")){qo=!0;return}e.languages.register({id:"lua",extensions:[".lua"]}),e.languages.setMonarchTokensProvider("lua",{keywords:["and","break","do","else","elseif","end","false","for","function","goto","if","in","local","nil","not","or","repeat","return","then","true","until","while"],tokenizer:{root:[[/--\[\[/,{token:"comment",next:"@comment"}],[/--.*$/,"comment"],[/[a-zA-Z_][\w]*/,{cases:{"@keywords":"keyword","@default":"identifier"}}],[/\d+(?:\.\d+)?/,"number"],[/[{}()[\]]/,"@brackets"],[/[=<>~]=|\.\.|[+\-*%#^<>=/]/,"operator"],[/[;,.:]/,"delimiter"],[/'([^'\\]|\\.)*'/,"string"],[/"([^"\\]|\\.)*"/,"string"]],comment:[[/\]\]/,{token:"comment",next:"@pop"}],[/./,"comment"]]}}),e.languages.setLanguageConfiguration("lua",{comments:{lineComment:"--",blockComment:["--[[","]]"]},brackets:[["{","}"],["[","]"],["(",")"]],autoClosingPairs:[{open:"(",close:")"},{open:"[",close:"]"},{open:"{",close:"}"},{open:'"',close:'"'},{open:"'",close:"'"}]}),qo=!0},Yy=new Set(["library","scope","struct","module","interface","globals","endglobals","native","type","takes","endfunction","endmethod","set","call","endloop","endif"]),Ha=e=>{const n=ne(e);if(n.some(({kind:t,text:r})=>t==="comment"&&/^(?:\/\/!|--!)\s*(?:zinc|novjass|textmacro|runtextmacro)\b/u.test(r)))return"jass";try{if(mp.parse(e,{luaVersion:"5.3"}).body.length)return"lua"}catch{}return n.some(({kind:t,text:r})=>t==="word"&&Yy.has(r))?"jass":"unknown"},wi=(e,n,t,r={})=>{var y,g;const i=e.tabs.find(h=>h.id===e.activeTabId),a=t?new Set:void 0,o=a&&(i!=null&&i.sourceTabId||i!=null&&i.source.trim())?void 0:i,s=[...e.tabs];let l=(o==null?void 0:o.id)??e.activeTabId;if(n!==void 0){const h={...o??e.createTab(n),source:n,name:!a&&(o!=null&&o.customName)?o.name:Ks(n)??(o==null?void 0:o.name)??"Untitled",customName:!a&&(o==null?void 0:o.customName),language:"jass",conversionErrors:void 0};l=h.id,a==null||a.add(h.id);const S=s.findIndex(b=>b.id===h.id);S<0?s.push(h):s[S]=h;const x=[];for(const b of t??[]){const D=s.find($=>!$.sourceTabId&&$.source===b),C=D??e.createTab(b);D||x.push(C),s.some($=>$.sourceTabId===C.id&&$.name===C.name)||a==null||a.add(C.id)}s.splice(s.indexOf(h)+1,0,...x),e.setTabs(s,l)}const d=s.filter(h=>!h.sourceTabId&&h.source.trim()).map(h=>({tab:h,kind:Ha(h.source)})),f=d.find(({tab:h})=>h.id===l);if(n===void 0&&(i!=null&&i.sourceTabId||(f==null?void 0:f.kind)==="lua")){e.setStatus({kind:"info",message:"This tab already contains Lua."});return}const p=d.filter(({tab:h})=>!a||a.has(h.id)),m=p.filter(({kind:h})=>h!=="lua").map(({tab:h})=>h),T=d.filter(({tab:h,kind:S})=>S==="jass"&&a&&!a.has(h.id)).map(({tab:h})=>h.source);if(!m.length){e.setStatus({kind:"error",message:"Paste or enter vJASS code first."});return}const{missingRequired:_,skippedOptional:A}=Fm(m.map(h=>h.source),T);if(_.length){e.setMissingDependencies(_),e.setStatus({kind:"error",message:`Missing required libraries: ${_.join(", ")}.`});return}try{const h=p.filter(({kind:L})=>L==="jass").map(({tab:L})=>L),S=hv(h.map(L=>L.source),e,T),x=new Map(h.map((L,R)=>[L.id,S[R]]));for(const{tab:L,kind:R}of p)R==="unknown"&&x.set(L.id,{code:L.source,processor:"unsupported",fatalDiagnostics:["No recognizable vJASS or Zinc syntax."]});const b=m.filter(L=>{var R,P;return(P=(R=x.get(L.id))==null?void 0:R.fatalDiagnostics)==null?void 0:P.length});if(b.length){e.setTabs(s.map(R=>{var P;return{...R,conversionErrors:(P=x.get(R.id))==null?void 0:P.fatalDiagnostics}}),l);const L=(y=x.get(l))==null?void 0:y.fatalDiagnostics;e.setStatus({kind:"error",message:L!=null&&L.length?L.join(`
`):"Conversion stopped. See diagnostics in "+b.map(R=>R.name).join(", ")+".",lines:Js(L??[])});return}const D=m.map(L=>L.name),C=D.length>1?`${D.slice(0,-1).join(", ")} and ${D.at(-1)}`:D[0],$=D.length===1&&/^Untitled \d+$/.test(C)?"Converted to Lua.":`Converted ${C} to Lua.`,N=new Map(h.map(L=>{const R=e.findAutoOutputId(L.id),P=r.pasteSession?void 0:s.find(E=>E.id===R)??s.find(E=>E.sourceTabId===L.id&&E.name===L.name),U=x.get(L.id);if(!U)throw new Error(`No conversion result was produced for ${L.name}.`);const M=r.automatic?e.getAutoOutputId(L.id,P==null?void 0:P.id):(P==null?void 0:P.id)??`${L.id}-lua-${encodeURIComponent(L.name)}`;return[L.id,{id:M,name:L.name,source:U.code,sourceTabId:L.id,sourceSnapshot:L.source,autoManaged:r.automatic||(P==null?void 0:P.autoManaged),language:"lua"}]})),F=new Map([...N.values()].map(L=>[L.id,L])),G=new Set(s.map(L=>L.id)),X=s.flatMap(L=>{const R=F.get(L.id);if(R)return[R];const P=N.get(L.id);if(!P)return[L];const U={...L,conversionErrors:void 0};return G.has(P.id)?[U]:[U,P]});if(e.setTabs(X,((g=N.get(l))==null?void 0:g.id)??l),e.setNeedsConversion(!1),e.setStatus(A.length?{kind:"info",message:`${$} Optional libraries not included: ${A.join(", ")}.`}:{kind:"success",message:$}),r.copy){const L=N.get(l);L&&typeof navigator<"u"&&navigator.clipboard&&navigator.clipboard.writeText(L.source).catch(()=>{e.setStatus({kind:"error",message:"Clipboard access was denied."})})}}catch(h){const S=h instanceof Error?h.message:"Conversion failed.";e.setStatus({kind:"error",message:S,lines:Js([S])})}},zc=e=>{let n=e.trim().replace(/^(?:\/\/|--)/u,"--").replace(/^--\s*/u,"");if(!n)return"";const t=n.match(/^(?:private\s+|public\s+|static\s+)*(?:function|method)\s+(\w+)/u)??n.match(/^function\s+(?:[\w.]+:)?([\w]+)/u);return t?`function ${t[1]}`:/^(?:endfunction|endif|endloop|end)$/u.test(n)?"end":(n=n.replace(/^(?:call|set)\s+/u,"").replace(/\s+/gu," "),n)},Gc=(e,n,t,r,i)=>{const a=t-n,o=i-r;for(let s=n;s<=t;s++){const l=a?(s-n)/a:0;e[s]=Math.round(r+l*o)}},Ky=(e,n)=>{const t=e.split(/\r?\n/u),r=n.split(/\r?\n/u),i=t.map(zc),a=r.map(zc),o=new Array(t.length+1).fill(1),s=new Array(r.length+1).fill(1),l=t.length*r.length,u=[];if(l<=1e6){const p=r.length+1,m=new Uint32Array((t.length+1)*p);for(let A=t.length-1;A>=0;A--)for(let y=r.length-1;y>=0;y--){const g=A*p+y;m[g]=i[A]&&i[A]===a[y]?m[(A+1)*p+y+1]+1:Math.max(m[(A+1)*p+y],m[g+1])}let T=0,_=0;for(;T<t.length&&_<r.length;){const A=T*p+_;i[T]&&i[T]===a[_]?u.push([T++,_++]):m[(T+1)*p+_]>=m[A+1]?T++:_++}}const d=[[0,0],...u,[t.length-1,r.length-1]];for(let p=0;p<d.length-1;p++){const[m,T]=d[p],[_,A]=d[p+1];Gc(o,m,_,T,A)}for(const[p,m]of u)o[p]=m,s[m]=p;const f=[[0,0],...u.map(([p,m])=>[m,p]),[r.length-1,t.length-1]];for(let p=0;p<f.length-1;p++){const[m,T]=f[p],[_,A]=f[p+1];Gc(s,m,_,T,A)}return{sourceToOutput:o.slice(0,t.length).map(p=>p+1),outputToSource:s.slice(0,r.length).map(p=>p+1)}},Jy={selectOnLineNumbers:!0,roundedSelection:!1,readOnly:!1,cursorStyle:"line",automaticLayout:!0};function $c({language:e,tab:n,scrollLink:t}){const r=z.useContext(wt),i=z.useRef(r);i.current=r;const a=z.useRef(null),o=z.useRef(),s=e==="lua"?"lua":"jass",l=e==="lua"?(n==null?void 0:n.source)??"":r.codeInput;return z.useEffect(()=>{e==="jass"&&a.current&&r.focusLine&&(a.current.revealLineInCenter(r.focusLine),a.current.setPosition({lineNumber:r.focusLine,column:1}),a.current.focus())},[r.focusLine,e]),z.useEffect(()=>()=>window.clearTimeout(o.current),[]),k.jsxs("section",{className:"editor-pane editor-pane-"+e,"aria-label":e==="lua"?"Lua editor":"vJASS editor",children:[k.jsx("div",{className:"editor-pane-heading",children:k.jsxs("div",{className:"source-mode-label source-mode-"+e,children:[k.jsx("span",{className:"source-mode-dot","aria-hidden":"true"}),k.jsx("span",{children:e==="lua"?"Lua Output":"vJass Source"})]})}),k.jsx(Uv,{language:e}),k.jsx("div",{className:"editor-shell","data-testid":e==="lua"?"lua-editor":"jass-editor","data-language":s,children:k.jsx("div",{className:"editor-mount",children:k.jsx(Hy,{width:"100%",height:"100%",language:s,path:`file:///workspace/${e}/${(n==null?void 0:n.id)??(e==="lua"?"empty":r.activeTabId)}`,theme:"vs-dark",value:l,options:{...Jy,readOnly:e==="lua",ariaLabel:e==="lua"?"Lua source editor":"vJASS source editor"},beforeMount:u=>{Vy(u),Wy(u)},onMount:(u,d)=>{a.current=u,e==="jass"?t.current.jass=u:t.current.lua=u,u.onDidScrollChange(p=>{var S,x,b;const m=t.current;if(m.syncing)return;const T=e==="jass"?m.lua:m.jass;if(!T)return;m.syncing=!0;const _=((S=u.getVisibleRanges()[0])==null?void 0:S.startLineNumber)??1,A=e==="jass"?(x=m.alignment)==null?void 0:x.sourceToOutput:(b=m.alignment)==null?void 0:b.outputToSource,y=(A==null?void 0:A[_-1])??_,g=p.scrollTop-u.getTopForLineNumber(_),h=T.getTopForLineNumber(y)+g;Math.abs(T.getScrollTop()-h)>1&&T.setScrollTop(h),Math.abs(T.getScrollLeft()-p.scrollLeft)>1&&T.setScrollLeft(p.scrollLeft),m.syncing=!1});const f=p=>{const m=u.getModel();if(!m)return;if(e==="lua"||Wr(p)||Ha(p)==="lua"){d.editor.setModelMarkers(m,"vjass2lua",[]);return}const T=i.current,_=pv(p,{spacing:T.spacing,useAlias:T.config.useAlias},T.tabs.filter(A=>A.id!==T.activeTabId&&!A.sourceTabId).map(A=>A.source));d.editor.setModelMarkers(m,"vjass2lua",(_.fatalDiagnostics??_.diagnostics??[]).map(A=>{var g;const y=Number(((g=A.match(/line\s+(\d+)/i))==null?void 0:g[1])??1);return{startLineNumber:y,startColumn:1,endLineNumber:y,endColumn:1,message:A,severity:d.MarkerSeverity.Error}}))};f(u.getValue()),u.onDidChangeModelContent(p=>{var _;if(p.isFlush)return;const m=u.getValue();f(m);const T=i.current;if(e==="jass"&&m!==T.codeInput){T.setCodeInput(m);const A=T.tabs.find(g=>g.id===T.activeTabId),y=T.tabs.find(g=>g.sourceTabId===(A==null?void 0:A.id)&&g.name===(A==null?void 0:A.name));T.setNeedsConversion(!!m.trim()&&!Wr(m)&&((_=y==null?void 0:y.sourceSnapshot)==null?void 0:_.replace(/\r\n?/gu,`
`))!==m.replace(/\r\n?/gu,`
`)&&T.sourceLanguage==="jass"),window.clearTimeout(o.current),T.conversionMode==="automatic"&&m.trim()&&!Wr(m)&&(o.current=window.setTimeout(()=>{const g=i.current;g.conversionMode==="automatic"&&wi(g,void 0,void 0,{automatic:!0})},600))}}),e==="jass"&&u.onDidPaste(()=>{const p=i.current,m=u.getValue();if(Wr(m)||Ha(m)==="lua"){p.setSourceLanguage("lua"),p.setNeedsConversion(!1),p.setStatus({kind:"info",message:"Pasted Lua."});return}p.setSourceLanguage("jass"),f(m),m.trim()&&(p.beginAutoOutputSession(p.activeTabId),p.conversionMode==="paste-copy"&&(window.clearTimeout(o.current),wi(p,m,void 0,{automatic:!0,pasteSession:!0,copy:p.conversionMode==="paste-copy"})))})}})})})]})}function Qy(){const e=z.useContext(wt),n=z.useRef({syncing:!1}),t=e.tabs.find(s=>s.id===e.activeTabId&&s.language==="jass"),r=e.tabs.filter(s=>s.language==="lua"),i=r.find(s=>s.id===e.activeLuaTabId)??r[0],a=t==null?void 0:t.source,o=i==null?void 0:i.source;return z.useEffect(()=>{n.current.alignment=a!==void 0&&o!==void 0?Ky(a,o):void 0},[a,o]),z.useEffect(()=>{i&&i.id!==e.activeLuaTabId&&e.activateLuaTab(i.id)},[i,e]),k.jsxs("div",{className:"editor-workspace",children:[k.jsx($c,{language:"jass",tab:t,scrollLink:n}),k.jsx($c,{language:"lua",tab:i,scrollLink:n})]})}const Xy=()=>{var t;const{status:e,setFocusLine:n}=z.useContext(wt);return k.jsx("div",{className:"editor-footer",children:k.jsxs("div",{className:`status-message status-${e.kind}`,role:"status","aria-live":"polite",children:[e.message,(t=e.lines)!=null&&t.length?k.jsxs("button",{type:"button",className:"status-diagnostic-link",onClick:()=>{var r;return n((r=e.lines)==null?void 0:r[0])},children:["View problematic line",e.lines.length>1?"s":""," (",e.lines.join(", "),")"]}):null]})})};const qy=()=>{const{spacing:e,setSpacing:n,config:t,setConfig:r}=z.useContext(wt),[i,a]=z.useState(!1),[o,s]=z.useState(),[l,u]=z.useState(),d=z.useRef(null),f=z.useRef(null);return z.useEffect(()=>{var T;if(!i)return;const p=f.current,m=_=>{_.key==="Escape"&&a(!1)};return document.addEventListener("keydown",m,!0),(T=d.current)==null||T.focus(),()=>{document.removeEventListener("keydown",m,!0),p==null||p.focus()}},[i]),k.jsxs(k.Fragment,{children:[k.jsx("button",{ref:f,type:"button",className:"config-trigger","aria-label":"Open editor options","aria-expanded":i,"aria-haspopup":"dialog",title:"Editor options",onClick:()=>a(!0),children:k.jsx("span",{className:"config-icon","aria-hidden":"true",children:"⚙"})}),i&&Kl.createPortal(k.jsx("div",{className:"config-modal-backdrop",role:"presentation",onMouseDown:p=>{p.target===p.currentTarget&&a(!1)},children:k.jsxs("section",{className:"config-modal",role:"dialog","aria-modal":"true","aria-labelledby":"editor-options-title",onMouseDown:p=>p.stopPropagation(),children:[k.jsxs("header",{className:"config-modal-header",children:[k.jsxs("div",{children:[k.jsx("div",{className:"config-modal-kicker",children:"Configurables"}),k.jsx("h2",{id:"editor-options-title",children:"Editor options"})]}),k.jsx("button",{ref:d,type:"button",className:"config-modal-close","aria-label":"Close editor options",onClick:()=>a(!1),children:"×"})]}),k.jsxs("div",{className:"config-panel",children:[k.jsxs("label",{className:"config-label config-spacing-row",children:[k.jsx("span",{className:"spacing-text",children:"Spacing:"}),k.jsx("select",{value:e,onChange:p=>n(Number(p.target.value)),name:"spacing",className:"custom-select",children:[2,3,4,6,8].map(p=>k.jsx("option",{value:p,children:p},p))})]}),ip.map(p=>{const m=Jl[p],T=t.deleteComments&&p==="commentDebug"?"Delete debug lines":t.deleteComments&&p==="deleteNatives"?"Delete native declarations":m.label;return k.jsxs("div",{className:"form-check"+(p==="useAlias"?" form-check-suboption":""),children:[k.jsxs("label",{className:"form-check-main",children:[k.jsx("input",{type:"checkbox",className:"form-check-input",checked:t[p],disabled:p==="useAlias"&&!t.includeEmmy,onChange:()=>r(_=>({..._,[p]:!_[p]}))}),k.jsx("span",{className:"form-check-label option-label",children:T})]}),m.description&&k.jsxs("span",{className:"option-help-wrap",onMouseEnter:()=>s(p),onMouseLeave:()=>{l!==p&&s(void 0)},children:[k.jsx("button",{type:"button",className:"option-help","aria-label":`More information about ${m.label}`,"aria-expanded":o===p,"aria-describedby":o===p?`help-${p}`:void 0,onFocus:()=>s(p),onBlur:()=>{l!==p&&s(void 0)},onClick:()=>u(_=>{const A=_===p?void 0:p;return s(A),A}),children:"i"}),o===p&&k.jsx("span",{className:"option-tooltip",role:"tooltip",id:`help-${p}`,children:m.description})]})]},p)})]})]})}),document.body)]})},Zo=[{value:"automatic",label:"Convert automatically"},{value:"manual",label:"Convert manually"},{value:"paste-copy",label:"Convert & copy on paste"}],Zy=()=>k.jsxs("svg",{"aria-hidden":"true",viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",children:[k.jsx("path",{d:"M6 3h7v7M13 3 6 10",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"}),k.jsx("path",{d:"M11 9v4H3V5h4",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})]}),e0=()=>{const e=z.useContext(wt),[n,t]=z.useState(!1),[r,i]=z.useState(!1),[a,o]=z.useState(!1),s=z.useRef(null),l=z.useRef(null),u=z.useRef(null),{missingDependencies:d,setMissingDependencies:f}=e,{codeInput:p,setCodeInput:m,setSourceLanguage:T,setNeedsConversion:_}=e,A=e.tabs.find(F=>F.id===e.activeTabId),y=z.useMemo(()=>A!=null&&A.sourceTabId?"lua":Ha(p),[A==null?void 0:A.sourceTabId,p]),g=e.tabs.filter(F=>F.sourceTabId),h=e.tabs.find(F=>F.id===e.activeLuaTabId&&F.language==="lua"),S=!!(h!=null&&h.source.trim()),b=e.tabs.filter(F=>F.language==="jass"&&F.source.trim()).some(F=>{var G,X;return((X=(G=e.tabs.find(L=>L.sourceTabId===F.id&&L.name===F.name))==null?void 0:G.sourceSnapshot)==null?void 0:X.replace(/\r\n?/gu,`
`))!==F.source.replace(/\r\n?/gu,`
`)}),D=y!=="lua"&&b,C=Zo.find(F=>F.value===e.conversionMode)??Zo[0],$=F=>{o(!1),e.setConversionMode(F),F==="manual"&&b&&wi(e),window.requestAnimationFrame(()=>{var G;return(G=u.current)==null?void 0:G.focus()})};z.useEffect(()=>{if(!a)return;const F=X=>{var L;(L=l.current)!=null&&L.contains(X.target)||o(!1)},G=X=>{var L;X.key==="Escape"&&(o(!1),(L=u.current)==null||L.focus())};return document.addEventListener("pointerdown",F,!0),document.addEventListener("keydown",G,!0),()=>{document.removeEventListener("pointerdown",F,!0),document.removeEventListener("keydown",G,!0)}},[a]);const N=[{text:"Add {zinc} wrapper",icon:"+",compactIcon:"{zinc}",compactLabel:"",title:"Wrap the current source in a Zinc block",clickHandler:()=>{m(`//! zinc
${p}
//! endzinc`),T("jass"),_(!0)}}];return k.jsxs(k.Fragment,{children:[k.jsx("div",{className:"button-container",children:k.jsxs("div",{className:"button-row",role:"toolbar","aria-label":"Source actions",children:[k.jsxs("div",{className:"button-group button-group-primary",children:[k.jsxs("div",{className:"conversion-mode-control",ref:l,children:[k.jsx("button",{type:"button",className:"btn btn-primary conversion-mode-action"+(D&&y==="jass"?" btn-recommended":""),"data-mode":e.conversionMode,"aria-label":e.conversionMode==="manual"?"Convert now":"Conversion mode: "+C.label,title:"Convert the current source files to Lua",disabled:!D,onClick:()=>wi(e,void 0,void 0,{copy:e.conversionMode==="paste-copy"}),children:C.label}),k.jsx("button",{ref:u,type:"button",className:"btn btn-primary conversion-mode-toggle","aria-label":"Open conversion mode menu","aria-haspopup":"menu","aria-expanded":a,title:"Choose conversion mode",onClick:()=>o(F=>!F),children:k.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",children:k.jsx("path",{d:"m4 6 4 4 4-4",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"})})}),a&&k.jsx("div",{className:"conversion-mode-menu",role:"menu","aria-label":"Conversion modes",onKeyDown:F=>{var G;F.key==="Escape"&&(F.preventDefault(),o(!1),(G=u.current)==null||G.focus())},children:Zo.map(F=>k.jsxs("button",{type:"button",role:"menuitemradio","aria-checked":e.conversionMode===F.value,onClick:()=>$(F.value),children:[k.jsx("span",{children:F.label}),e.conversionMode===F.value&&k.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",children:k.jsx("path",{d:"m3 8 3.2 3.2L13 4.5",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})})]},F.value))})]}),k.jsxs("button",{type:"button","aria-label":"Share",title:"Copy or download generated Lua",ref:s,"aria-haspopup":"dialog",disabled:!S,className:"btn btn-primary share-action"+(S?" btn-recommended":""),onClick:()=>t(!0),children:[k.jsx("span",{className:"action-icon",children:k.jsx(Zy,{})}),k.jsx("span",{className:"action-label",children:"Share"}),k.jsx("span",{className:"action-label-compact","aria-hidden":"true",children:"Share"})]})]}),k.jsxs("button",{type:"button",className:"mobile-menu-toggle","aria-label":"Open actions menu","aria-expanded":r,onClick:()=>i(F=>!F),children:[k.jsx("span",{}),k.jsx("span",{}),k.jsx("span",{})]}),k.jsxs("div",{className:"button-group button-group-utility"+(r?" mobile-menu-open":""),children:[N.map(F=>k.jsxs("button",{type:"button","aria-label":F.text,title:F.title,disabled:y==="lua",className:"btn btn-primary btn-zinc",onClick:F.clickHandler,children:[k.jsx("span",{className:"action-icon","aria-hidden":"true","data-compact-icon":F.compactIcon,children:F.icon}),k.jsx("span",{className:"action-label",children:F.text}),k.jsx("span",{className:"action-label-compact","aria-hidden":"true",children:F.compactLabel})]},F.text)),k.jsx(qy,{})]})]})}),n&&S&&k.jsx(bp,{tabs:g,onClose:()=>{var F;t(!1),(F=s.current)==null||F.focus()}}),d.length>0&&k.jsx("div",{className:"dependency-modal-backdrop",role:"presentation",children:k.jsxs("section",{className:"dependency-modal",role:"dialog","aria-modal":"true","aria-labelledby":"dependency-title",children:[k.jsx("button",{type:"button",className:"dependency-modal-close","aria-label":"Close",onClick:()=>f([]),children:"×"}),k.jsx("h2",{id:"dependency-title",children:"Required library missing"}),k.jsx("p",{children:"Conversion was stopped because these required libraries are not open in a source tab:"}),k.jsx("ul",{children:d.map(F=>k.jsx("li",{children:F},F))}),k.jsx("p",{children:"Add each dependency in a new tab, then convert again."}),k.jsx("button",{type:"button",onClick:()=>f([]),children:"OK"})]})})]})},n0=()=>k.jsx("p",{children:"This page converts pasted vJASS or Zinc source into candidate Warcraft III Lua. It is a source transcompiler, not a map editor or whole-map migration tool. Paste source into the editor, review the generated Lua and annotations, then integrate and test it in a Lua-configured map. Choose automatic conversion as you type, manual conversion, or conversion with a copy on paste. Lua can be copied from its context menu or Share."}),t0=()=>k.jsxs("div",{children:[k.jsx("p",{children:"This page is a source transcompiler. It does not currently open, modify, or save Warcraft III map files."}),k.jsxs("ul",{children:[k.jsx("li",{children:"A backup or version-controlled copy of the map."}),k.jsx("li",{children:"A Warcraft III version with Lua map support and a map whose script language is set to Lua in the World Editor."}),k.jsx("li",{children:"Manual review of generated Lua, including Warcraft API globals, initialization order, and runtime behavior."}),k.jsxs("li",{children:[k.jsx("a",{href:"https://github.com/BribeFromTheHive/Lua-Core/blob/main/vJass2Lua%20Runtime%20Plugin.lua",children:"The vJass2Lua Runtime Plugin"})," ","only when the generated code relies on its compatibility layer."]}),k.jsxs("li",{children:[k.jsx("a",{href:"https://www.hiveworkshop.com/threads/global-initialization.317099/",children:"Total Initialization"})," ","when the converted code relies on its initialization model."]})]})]}),r0=()=>{const e="getmetatable('').__add = function(obj, obj2) return obj .. obj2 end";return k.jsxs(k.Fragment,{children:[k.jsxs("p",{children:[k.jsx("a",{href:"https://github.com/BribeFromTheHive/Lua-Core/blob/main/Global%20Variable%20Remapper.lua",children:"Global Variable Remapper"}),"is needed to replicate the functionality of public non-constant vJass variables. It allows the service to use non- prefixed variable names internally, while allowing read-and-write access externally to those who use the prefix."]}),k.jsx("hr",{}),k.jsx("p",{children:"Consider the following alternative to the vJass2Lua Runtime Plugin, particularly if you are only converting a vanilla JASS script:"}),k.jsx("ul",{children:k.jsx("li",{children:"Add the following snippet to the top trigger in your map. This can help address any string concatenation issues that might have been missed during the conversion process:"})}),k.jsx("br",{}),k.jsxs("div",{className:"input-group mb-3",children:[k.jsx("input",{type:"text",className:"form-control stringmt-input",value:e,readOnly:!0}),k.jsx("div",{className:"input-group-append",children:k.jsx("button",{type:"button",onClick:()=>navigator.clipboard.writeText(e).catch(console.error),className:"btn btn-primary",children:"Copy"})})]})]})},i0=()=>k.jsxs("ol",{children:[k.jsxs("li",{children:[k.jsx("strong",{children:"Q: What does vJass2Lua convert?"}),k.jsx("br",{}),"A: It converts pasted vJASS or Zinc source into candidate Lua source. It does not open a Warcraft III map, read a trigger tree, convert GUI triggers, resolve every map dependency, or write a finished map file. Review and test the generated Lua before using it in a map."]}),k.jsxs("li",{children:[k.jsx("strong",{children:"Q: Can I convert my entire map with this page?"}),k.jsx("br",{}),"A: No. The current tool has no .w3x/.w3m/.wtg import or export pipeline and cannot convert an entire map in one operation. Use it for source snippets or manually managed script sections."]}),k.jsxs("li",{children:[k.jsx("strong",{children:"Q: How do I enable Lua in a Warcraft III map?"}),k.jsx("br",{}),"A: This is a Warcraft III World Editor operation, separate from this page. On a backup copy, open Scenario > Map Options and select Lua in the Script Language dropdown. Blizzard’s Lua rollout notes say that maps using custom script must disable all custom triggers before conversion, so maps containing vJASS/custom script may require a staged migration rather than a simple switch. After switching, recreate or paste the reviewed Lua into the map’s Lua custom-script locations and test in-game."]}),k.jsxs("li",{children:[k.jsx("strong",{children:"Q: Does the runtime plugin make map conversion automatic?"}),k.jsx("br",{}),"A: No. The runtime plugin supplies compatibility behavior used by some generated Lua, such as struct/module-style support. It does not provide map-file access, trigger editing, GUI conversion, or dependency discovery. Its availability and compatibility still need to be verified for the target map and Warcraft III version."]}),k.jsxs("li",{children:[k.jsx("strong",{children:"Q: Can this page edit a HiveWE map directly?"}),k.jsx("br",{}),"A: Not currently. A browser page cannot safely write to a local HiveWE project or map without a local companion application and an explicit bridge. HiveWE’s current upstream feature list focuses on terrain, object, pathing, and related editor features; its README points to WC3 TypeScript as a separate trigger-editing tool. A direct integration would therefore require coordinated changes in the native editor and a local bridge API."]}),k.jsxs("li",{children:[k.jsx("strong",{children:"Q: What is the safest current workflow?"}),k.jsx("br",{}),"A: Keep the original map under version control or backups, export or copy one source unit at a time, convert it here, inspect the generated Lua and EmmyLua annotations, install any required runtime code, then test in a Lua-configured map. Treat warnings, undeclared API globals, initialization order, and runtime behavior as manual review items."]})]}),a0=`/*\r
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
`,o0=`//! zinc\r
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
`,s0=`library Table /* made by Bribe, special thanks to Vexorian & Nestharus, version 6\r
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
`,l0=`library Projectile requires Vector, optional ProjectileArt\r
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
endlibrary`,u0=`library Vector\r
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
endlibrary`,c0=[{name:"Damage Engine",source:a0},{name:"RetroFade",source:o0},{name:"Table",source:s0},{name:"Custom Projectiles",source:l0,dependencies:[u0]}],d0=()=>{const e=z.useContext(wt);return k.jsx("div",{className:"example-actions",children:c0.map(n=>k.jsx("button",{type:"button",className:"btn btn-primary",onClick:()=>wi(e,n.source,"dependencies"in n?n.dependencies:[]),children:n.name},n.name))})};const f0=()=>{const e={intro:{title:"Introduction",component:n0},reqs:{title:"Requirements",component:t0},opt:{title:"Optional",component:r0},faq:{title:"FAQs",component:i0},examples:{title:"Examples",component:d0}},[n,t]=z.useState("intro");return k.jsxs("div",{className:"footer",children:[k.jsx("div",{className:"tab-buttons",role:"tablist","aria-label":"Information",children:Object.entries(e).map(([r,{title:i}])=>k.jsx("button",{type:"button",role:"tab","aria-selected":n===r,"aria-controls":`tab-panel-${r}`,className:n===r?"active":"",onClick:()=>t(r),children:i},r))}),k.jsx("div",{id:`tab-panel-${n}`,role:"tabpanel",className:"tab-panel",children:Wn.createElement(e[n].component)})]})};const p0=()=>{const e=vv();return k.jsx("div",{className:"app",children:k.jsxs(wt.Provider,{value:e,children:[k.jsxs("header",{className:"app-header",children:[k.jsxs("div",{className:"app-brand",children:[k.jsx("h1",{children:"vJass2Lua"}),k.jsx("p",{children:"Transcompile vJASS and Zinc into Warcraft III Lua."})]}),k.jsx(e0,{})]}),k.jsx("div",{className:"editor-area",children:k.jsx(Qy,{})}),k.jsx(Xy,{}),k.jsx(f0,{})]})})};es.createRoot(document.getElementById("root")).render(k.jsx(Wn.StrictMode,{children:k.jsx(p0,{})}));
