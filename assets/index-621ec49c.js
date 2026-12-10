(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(i){if(i.ep)return;i.ep=!0;const a=t(i);fetch(i.href,a)}})();var Qa=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function ec(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var nc={exports:{}},Aa={},tc={exports:{}},ne={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var di=Symbol.for("react.element"),ig=Symbol.for("react.portal"),ag=Symbol.for("react.fragment"),og=Symbol.for("react.strict_mode"),lg=Symbol.for("react.profiler"),sg=Symbol.for("react.provider"),ug=Symbol.for("react.context"),cg=Symbol.for("react.forward_ref"),dg=Symbol.for("react.suspense"),fg=Symbol.for("react.memo"),gg=Symbol.for("react.lazy"),Ns=Symbol.iterator;function pg(e){return e===null||typeof e!="object"?null:(e=Ns&&e[Ns]||e["@@iterator"],typeof e=="function"?e:null)}var rc={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ic=Object.assign,ac={};function gr(e,n,t){this.props=e,this.context=n,this.refs=ac,this.updater=t||rc}gr.prototype.isReactComponent={};gr.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};gr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function oc(){}oc.prototype=gr.prototype;function bl(e,n,t){this.props=e,this.context=n,this.refs=ac,this.updater=t||rc}var Il=bl.prototype=new oc;Il.constructor=bl;ic(Il,gr.prototype);Il.isPureReactComponent=!0;var Ms=Array.isArray,lc=Object.prototype.hasOwnProperty,Ll={current:null},sc={key:!0,ref:!0,__self:!0,__source:!0};function uc(e,n,t){var r,i={},a=null,o=null;if(n!=null)for(r in n.ref!==void 0&&(o=n.ref),n.key!==void 0&&(a=""+n.key),n)lc.call(n,r)&&!sc.hasOwnProperty(r)&&(i[r]=n[r]);var s=arguments.length-2;if(s===1)i.children=t;else if(1<s){for(var u=Array(s),c=0;c<s;c++)u[c]=arguments[c+2];i.children=u}if(e&&e.defaultProps)for(r in s=e.defaultProps,s)i[r]===void 0&&(i[r]=s[r]);return{$$typeof:di,type:e,key:a,ref:o,props:i,_owner:Ll.current}}function mg(e,n){return{$$typeof:di,type:e.type,key:n,ref:e.ref,props:e.props,_owner:e._owner}}function Cl(e){return typeof e=="object"&&e!==null&&e.$$typeof===di}function hg(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var Ps=/\/+/g;function Xa(e,n){return typeof e=="object"&&e!==null&&e.key!=null?hg(""+e.key):n.toString(36)}function Gi(e,n,t,r,i){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(a){case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case di:case ig:o=!0}}if(o)return o=e,i=i(o),e=r===""?"."+Xa(o,0):r,Ms(i)?(t="",e!=null&&(t=e.replace(Ps,"$&/")+"/"),Gi(i,n,t,"",function(c){return c})):i!=null&&(Cl(i)&&(i=mg(i,t+(!i.key||o&&o.key===i.key?"":(""+i.key).replace(Ps,"$&/")+"/")+e)),n.push(i)),1;if(o=0,r=r===""?".":r+":",Ms(e))for(var s=0;s<e.length;s++){a=e[s];var u=r+Xa(a,s);o+=Gi(a,n,t,u,i)}else if(u=pg(e),typeof u=="function")for(e=u.call(e),s=0;!(a=e.next()).done;)a=a.value,u=r+Xa(a,s++),o+=Gi(a,n,t,u,i);else if(a==="object")throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.");return o}function _i(e,n,t){if(e==null)return e;var r=[],i=0;return Gi(e,r,"","",function(a){return n.call(t,a,i++)}),r}function vg(e){if(e._status===-1){var n=e._result;n=n(),n.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var Be={current:null},ji={transition:null},yg={ReactCurrentDispatcher:Be,ReactCurrentBatchConfig:ji,ReactCurrentOwner:Ll};ne.Children={map:_i,forEach:function(e,n,t){_i(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return _i(e,function(){n++}),n},toArray:function(e){return _i(e,function(n){return n})||[]},only:function(e){if(!Cl(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};ne.Component=gr;ne.Fragment=ag;ne.Profiler=lg;ne.PureComponent=bl;ne.StrictMode=og;ne.Suspense=dg;ne.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=yg;ne.cloneElement=function(e,n,t){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=ic({},e.props),i=e.key,a=e.ref,o=e._owner;if(n!=null){if(n.ref!==void 0&&(a=n.ref,o=Ll.current),n.key!==void 0&&(i=""+n.key),e.type&&e.type.defaultProps)var s=e.type.defaultProps;for(u in n)lc.call(n,u)&&!sc.hasOwnProperty(u)&&(r[u]=n[u]===void 0&&s!==void 0?s[u]:n[u])}var u=arguments.length-2;if(u===1)r.children=t;else if(1<u){s=Array(u);for(var c=0;c<u;c++)s[c]=arguments[c+2];r.children=s}return{$$typeof:di,type:e.type,key:i,ref:a,props:r,_owner:o}};ne.createContext=function(e){return e={$$typeof:ug,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:sg,_context:e},e.Consumer=e};ne.createElement=uc;ne.createFactory=function(e){var n=uc.bind(null,e);return n.type=e,n};ne.createRef=function(){return{current:null}};ne.forwardRef=function(e){return{$$typeof:cg,render:e}};ne.isValidElement=Cl;ne.lazy=function(e){return{$$typeof:gg,_payload:{_status:-1,_result:e},_init:vg}};ne.memo=function(e,n){return{$$typeof:fg,type:e,compare:n===void 0?null:n}};ne.startTransition=function(e){var n=ji.transition;ji.transition={};try{e()}finally{ji.transition=n}};ne.unstable_act=function(){throw Error("act(...) is not supported in production builds of React.")};ne.useCallback=function(e,n){return Be.current.useCallback(e,n)};ne.useContext=function(e){return Be.current.useContext(e)};ne.useDebugValue=function(){};ne.useDeferredValue=function(e){return Be.current.useDeferredValue(e)};ne.useEffect=function(e,n){return Be.current.useEffect(e,n)};ne.useId=function(){return Be.current.useId()};ne.useImperativeHandle=function(e,n,t){return Be.current.useImperativeHandle(e,n,t)};ne.useInsertionEffect=function(e,n){return Be.current.useInsertionEffect(e,n)};ne.useLayoutEffect=function(e,n){return Be.current.useLayoutEffect(e,n)};ne.useMemo=function(e,n){return Be.current.useMemo(e,n)};ne.useReducer=function(e,n,t){return Be.current.useReducer(e,n,t)};ne.useRef=function(e){return Be.current.useRef(e)};ne.useState=function(e){return Be.current.useState(e)};ne.useSyncExternalStore=function(e,n,t){return Be.current.useSyncExternalStore(e,n,t)};ne.useTransition=function(){return Be.current.useTransition()};ne.version="18.2.0";tc.exports=ne;var B=tc.exports;const Un=ec(B);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Eg=B,Tg=Symbol.for("react.element"),_g=Symbol.for("react.fragment"),kg=Object.prototype.hasOwnProperty,Sg=Eg.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Dg={key:!0,ref:!0,__self:!0,__source:!0};function cc(e,n,t){var r,i={},a=null,o=null;t!==void 0&&(a=""+t),n.key!==void 0&&(a=""+n.key),n.ref!==void 0&&(o=n.ref);for(r in n)kg.call(n,r)&&!Dg.hasOwnProperty(r)&&(i[r]=n[r]);if(e&&e.defaultProps)for(r in n=e.defaultProps,n)i[r]===void 0&&(i[r]=n[r]);return{$$typeof:Tg,type:e,key:a,ref:o,props:i,_owner:Sg.current}}Aa.Fragment=_g;Aa.jsx=cc;Aa.jsxs=cc;nc.exports=Aa;var C=nc.exports,Mo={},dc={exports:{}},on={},fc={exports:{}},gc={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function n(T,f){var S=T.length;T.push(f);e:for(;0<S;){var U=S-1>>>1,$=T[U];if(0<i($,f))T[U]=f,T[S]=$,S=U;else break e}}function t(T){return T.length===0?null:T[0]}function r(T){if(T.length===0)return null;var f=T[0],S=T.pop();if(S!==f){T[0]=S;e:for(var U=0,$=T.length,K=$>>>1;U<K;){var V=2*(U+1)-1,q=T[V],le=V+1,$e=T[le];if(0>i(q,S))le<$&&0>i($e,q)?(T[U]=$e,T[le]=S,U=le):(T[U]=q,T[V]=S,U=V);else if(le<$&&0>i($e,S))T[U]=$e,T[le]=S,U=le;else break e}}return f}function i(T,f){var S=T.sortIndex-f.sortIndex;return S!==0?S:T.id-f.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var u=[],c=[],g=1,m=null,h=3,E=!1,k=!1,b=!1,F=typeof setTimeout=="function"?setTimeout:null,v=typeof clearTimeout=="function"?clearTimeout:null,p=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(T){for(var f=t(c);f!==null;){if(f.callback===null)r(c);else if(f.startTime<=T)r(c),f.sortIndex=f.expirationTime,n(u,f);else break;f=t(c)}}function w(T){if(b=!1,y(T),!k)if(t(u)!==null)k=!0,N(L);else{var f=t(c);f!==null&&R(w,f.startTime-T)}}function L(T,f){k=!1,b&&(b=!1,v(I),I=-1),E=!0;var S=h;try{for(y(f),m=t(u);m!==null&&(!(m.expirationTime>f)||T&&!X());){var U=m.callback;if(typeof U=="function"){m.callback=null,h=m.priorityLevel;var $=U(m.expirationTime<=f);f=e.unstable_now(),typeof $=="function"?m.callback=$:m===t(u)&&r(u),y(f)}else r(u);m=t(u)}if(m!==null)var K=!0;else{var V=t(c);V!==null&&R(w,V.startTime-f),K=!1}return K}finally{m=null,h=S,E=!1}}var A=!1,D=null,I=-1,H=5,O=-1;function X(){return!(e.unstable_now()-O<H)}function Y(){if(D!==null){var T=e.unstable_now();O=T;var f=!0;try{f=D(!0,T)}finally{f?J():(A=!1,D=null)}}else A=!1}var J;if(typeof p=="function")J=function(){p(Y)};else if(typeof MessageChannel<"u"){var j=new MessageChannel,P=j.port2;j.port1.onmessage=Y,J=function(){P.postMessage(null)}}else J=function(){F(Y,0)};function N(T){D=T,A||(A=!0,J())}function R(T,f){I=F(function(){T(e.unstable_now())},f)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(T){T.callback=null},e.unstable_continueExecution=function(){k||E||(k=!0,N(L))},e.unstable_forceFrameRate=function(T){0>T||125<T?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):H=0<T?Math.floor(1e3/T):5},e.unstable_getCurrentPriorityLevel=function(){return h},e.unstable_getFirstCallbackNode=function(){return t(u)},e.unstable_next=function(T){switch(h){case 1:case 2:case 3:var f=3;break;default:f=h}var S=h;h=f;try{return T()}finally{h=S}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(T,f){switch(T){case 1:case 2:case 3:case 4:case 5:break;default:T=3}var S=h;h=T;try{return f()}finally{h=S}},e.unstable_scheduleCallback=function(T,f,S){var U=e.unstable_now();switch(typeof S=="object"&&S!==null?(S=S.delay,S=typeof S=="number"&&0<S?U+S:U):S=U,T){case 1:var $=-1;break;case 2:$=250;break;case 5:$=1073741823;break;case 4:$=1e4;break;default:$=5e3}return $=S+$,T={id:g++,callback:f,priorityLevel:T,startTime:S,expirationTime:$,sortIndex:-1},S>U?(T.sortIndex=S,n(c,T),t(u)===null&&T===t(c)&&(b?(v(I),I=-1):b=!0,R(w,S-U))):(T.sortIndex=$,n(u,T),k||E||(k=!0,N(L))),T},e.unstable_shouldYield=X,e.unstable_wrapCallback=function(T){var f=h;return function(){var S=h;h=f;try{return T.apply(this,arguments)}finally{h=S}}}})(gc);fc.exports=gc;var wg=fc.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var pc=B,an=wg;function M(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,t=1;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var mc=new Set,Yr={};function Mt(e,n){ar(e,n),ar(e+"Capture",n)}function ar(e,n){for(Yr[e]=n,e=0;e<n.length;e++)mc.add(n[e])}var $n=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Po=Object.prototype.hasOwnProperty,Ag=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Rs={},Os={};function xg(e){return Po.call(Os,e)?!0:Po.call(Rs,e)?!1:Ag.test(e)?Os[e]=!0:(Rs[e]=!0,!1)}function bg(e,n,t,r){if(t!==null&&t.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return r?!1:t!==null?!t.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Ig(e,n,t,r){if(n===null||typeof n>"u"||bg(e,n,t,r))return!0;if(r)return!1;if(t!==null)switch(t.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function Ve(e,n,t,r,i,a,o){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=t,this.propertyName=e,this.type=n,this.sanitizeURL=a,this.removeEmptyString=o}var Me={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Me[e]=new Ve(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];Me[n]=new Ve(n,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Me[e]=new Ve(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Me[e]=new Ve(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Me[e]=new Ve(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Me[e]=new Ve(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Me[e]=new Ve(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Me[e]=new Ve(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Me[e]=new Ve(e,5,!1,e.toLowerCase(),null,!1,!1)});var Nl=/[\-:]([a-z])/g;function Ml(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(Nl,Ml);Me[n]=new Ve(n,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(Nl,Ml);Me[n]=new Ve(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(Nl,Ml);Me[n]=new Ve(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Me[e]=new Ve(e,1,!1,e.toLowerCase(),null,!1,!1)});Me.xlinkHref=new Ve("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Me[e]=new Ve(e,1,!1,e.toLowerCase(),null,!0,!0)});function Pl(e,n,t,r){var i=Me.hasOwnProperty(n)?Me[n]:null;(i!==null?i.type!==0:r||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(Ig(n,t,i,r)&&(t=null),r||i===null?xg(n)&&(t===null?e.removeAttribute(n):e.setAttribute(n,""+t)):i.mustUseProperty?e[i.propertyName]=t===null?i.type===3?!1:"":t:(n=i.attributeName,r=i.attributeNamespace,t===null?e.removeAttribute(n):(i=i.type,t=i===3||i===4&&t===!0?"":""+t,r?e.setAttributeNS(r,n,t):e.setAttribute(n,t))))}var Hn=pc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ki=Symbol.for("react.element"),$t=Symbol.for("react.portal"),Gt=Symbol.for("react.fragment"),Rl=Symbol.for("react.strict_mode"),Ro=Symbol.for("react.profiler"),hc=Symbol.for("react.provider"),vc=Symbol.for("react.context"),Ol=Symbol.for("react.forward_ref"),Oo=Symbol.for("react.suspense"),Uo=Symbol.for("react.suspense_list"),Ul=Symbol.for("react.memo"),Yn=Symbol.for("react.lazy"),yc=Symbol.for("react.offscreen"),Us=Symbol.iterator;function _r(e){return e===null||typeof e!="object"?null:(e=Us&&e[Us]||e["@@iterator"],typeof e=="function"?e:null)}var Ee=Object.assign,Za;function Ir(e){if(Za===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);Za=n&&n[1]||""}return`
`+Za+e}var qa=!1;function eo(e,n){if(!e||qa)return"";qa=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(c){var r=c}Reflect.construct(e,[],n)}else{try{n.call()}catch(c){r=c}e.call(n.prototype)}else{try{throw Error()}catch(c){r=c}e()}}catch(c){if(c&&r&&typeof c.stack=="string"){for(var i=c.stack.split(`
`),a=r.stack.split(`
`),o=i.length-1,s=a.length-1;1<=o&&0<=s&&i[o]!==a[s];)s--;for(;1<=o&&0<=s;o--,s--)if(i[o]!==a[s]){if(o!==1||s!==1)do if(o--,s--,0>s||i[o]!==a[s]){var u=`
`+i[o].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=o&&0<=s);break}}}finally{qa=!1,Error.prepareStackTrace=t}return(e=e?e.displayName||e.name:"")?Ir(e):""}function Lg(e){switch(e.tag){case 5:return Ir(e.type);case 16:return Ir("Lazy");case 13:return Ir("Suspense");case 19:return Ir("SuspenseList");case 0:case 2:case 15:return e=eo(e.type,!1),e;case 11:return e=eo(e.type.render,!1),e;case 1:return e=eo(e.type,!0),e;default:return""}}function Fo(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Gt:return"Fragment";case $t:return"Portal";case Ro:return"Profiler";case Rl:return"StrictMode";case Oo:return"Suspense";case Uo:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case vc:return(e.displayName||"Context")+".Consumer";case hc:return(e._context.displayName||"Context")+".Provider";case Ol:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Ul:return n=e.displayName||null,n!==null?n:Fo(e.type)||"Memo";case Yn:n=e._payload,e=e._init;try{return Fo(e(n))}catch{}}return null}function Cg(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Fo(n);case 8:return n===Rl?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function st(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Ec(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Ng(e){var n=Ec(e)?"checked":"value",t=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),r=""+e[n];if(!e.hasOwnProperty(n)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var i=t.get,a=t.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return i.call(this)},set:function(o){r=""+o,a.call(this,o)}}),Object.defineProperty(e,n,{enumerable:t.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Si(e){e._valueTracker||(e._valueTracker=Ng(e))}function Tc(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),r="";return e&&(r=Ec(e)?e.checked?"true":"false":e.value),e=r,e!==t?(n.setValue(e),!0):!1}function Zi(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function $o(e,n){var t=n.checked;return Ee({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??e._wrapperState.initialChecked})}function Fs(e,n){var t=n.defaultValue==null?"":n.defaultValue,r=n.checked!=null?n.checked:n.defaultChecked;t=st(n.value!=null?n.value:t),e._wrapperState={initialChecked:r,initialValue:t,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function _c(e,n){n=n.checked,n!=null&&Pl(e,"checked",n,!1)}function Go(e,n){_c(e,n);var t=st(n.value),r=n.type;if(t!=null)r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+t):e.value!==""+t&&(e.value=""+t);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?jo(e,n.type,t):n.hasOwnProperty("defaultValue")&&jo(e,n.type,st(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function $s(e,n,t){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var r=n.type;if(!(r!=="submit"&&r!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,t||n===e.value||(e.value=n),e.defaultValue=n}t=e.name,t!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,t!==""&&(e.name=t)}function jo(e,n,t){(n!=="number"||Zi(e.ownerDocument)!==e)&&(t==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+t&&(e.defaultValue=""+t))}var Lr=Array.isArray;function qt(e,n,t,r){if(e=e.options,n){n={};for(var i=0;i<t.length;i++)n["$"+t[i]]=!0;for(t=0;t<e.length;t++)i=n.hasOwnProperty("$"+e[t].value),e[t].selected!==i&&(e[t].selected=i),i&&r&&(e[t].defaultSelected=!0)}else{for(t=""+st(t),n=null,i=0;i<e.length;i++){if(e[i].value===t){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}n!==null||e[i].disabled||(n=e[i])}n!==null&&(n.selected=!0)}}function zo(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(M(91));return Ee({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Gs(e,n){var t=n.value;if(t==null){if(t=n.children,n=n.defaultValue,t!=null){if(n!=null)throw Error(M(92));if(Lr(t)){if(1<t.length)throw Error(M(93));t=t[0]}n=t}n==null&&(n=""),t=n}e._wrapperState={initialValue:st(t)}}function kc(e,n){var t=st(n.value),r=st(n.defaultValue);t!=null&&(t=""+t,t!==e.value&&(e.value=t),n.defaultValue==null&&e.defaultValue!==t&&(e.defaultValue=t)),r!=null&&(e.defaultValue=""+r)}function js(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function Sc(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ho(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?Sc(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Di,Dc=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,t,r,i){MSApp.execUnsafeLocalFunction(function(){return e(n,t,r,i)})}:e}(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(Di=Di||document.createElement("div"),Di.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=Di.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function Kr(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var Rr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Mg=["Webkit","ms","Moz","O"];Object.keys(Rr).forEach(function(e){Mg.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),Rr[n]=Rr[e]})});function wc(e,n,t){return n==null||typeof n=="boolean"||n===""?"":t||typeof n!="number"||n===0||Rr.hasOwnProperty(e)&&Rr[e]?(""+n).trim():n+"px"}function Ac(e,n){e=e.style;for(var t in n)if(n.hasOwnProperty(t)){var r=t.indexOf("--")===0,i=wc(t,n[t],r);t==="float"&&(t="cssFloat"),r?e.setProperty(t,i):e[t]=i}}var Pg=Ee({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Bo(e,n){if(n){if(Pg[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(M(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(M(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(M(61))}if(n.style!=null&&typeof n.style!="object")throw Error(M(62))}}function Vo(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Wo=null;function Fl(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Yo=null,er=null,nr=null;function zs(e){if(e=pi(e)){if(typeof Yo!="function")throw Error(M(280));var n=e.stateNode;n&&(n=Ca(n),Yo(e.stateNode,e.type,n))}}function xc(e){er?nr?nr.push(e):nr=[e]:er=e}function bc(){if(er){var e=er,n=nr;if(nr=er=null,zs(e),n)for(e=0;e<n.length;e++)zs(n[e])}}function Ic(e,n){return e(n)}function Lc(){}var no=!1;function Cc(e,n,t){if(no)return e(n,t);no=!0;try{return Ic(e,n,t)}finally{no=!1,(er!==null||nr!==null)&&(Lc(),bc())}}function Jr(e,n){var t=e.stateNode;if(t===null)return null;var r=Ca(t);if(r===null)return null;t=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(M(231,n,typeof t));return t}var Ko=!1;if($n)try{var kr={};Object.defineProperty(kr,"passive",{get:function(){Ko=!0}}),window.addEventListener("test",kr,kr),window.removeEventListener("test",kr,kr)}catch{Ko=!1}function Rg(e,n,t,r,i,a,o,s,u){var c=Array.prototype.slice.call(arguments,3);try{n.apply(t,c)}catch(g){this.onError(g)}}var Or=!1,qi=null,ea=!1,Jo=null,Og={onError:function(e){Or=!0,qi=e}};function Ug(e,n,t,r,i,a,o,s,u){Or=!1,qi=null,Rg.apply(Og,arguments)}function Fg(e,n,t,r,i,a,o,s,u){if(Ug.apply(this,arguments),Or){if(Or){var c=qi;Or=!1,qi=null}else throw Error(M(198));ea||(ea=!0,Jo=c)}}function Pt(e){var n=e,t=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,n.flags&4098&&(t=n.return),e=n.return;while(e)}return n.tag===3?t:null}function Nc(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function Hs(e){if(Pt(e)!==e)throw Error(M(188))}function $g(e){var n=e.alternate;if(!n){if(n=Pt(e),n===null)throw Error(M(188));return n!==e?null:e}for(var t=e,r=n;;){var i=t.return;if(i===null)break;var a=i.alternate;if(a===null){if(r=i.return,r!==null){t=r;continue}break}if(i.child===a.child){for(a=i.child;a;){if(a===t)return Hs(i),e;if(a===r)return Hs(i),n;a=a.sibling}throw Error(M(188))}if(t.return!==r.return)t=i,r=a;else{for(var o=!1,s=i.child;s;){if(s===t){o=!0,t=i,r=a;break}if(s===r){o=!0,r=i,t=a;break}s=s.sibling}if(!o){for(s=a.child;s;){if(s===t){o=!0,t=a,r=i;break}if(s===r){o=!0,r=a,t=i;break}s=s.sibling}if(!o)throw Error(M(189))}}if(t.alternate!==r)throw Error(M(190))}if(t.tag!==3)throw Error(M(188));return t.stateNode.current===t?e:n}function Mc(e){return e=$g(e),e!==null?Pc(e):null}function Pc(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=Pc(e);if(n!==null)return n;e=e.sibling}return null}var Rc=an.unstable_scheduleCallback,Bs=an.unstable_cancelCallback,Gg=an.unstable_shouldYield,jg=an.unstable_requestPaint,ke=an.unstable_now,zg=an.unstable_getCurrentPriorityLevel,$l=an.unstable_ImmediatePriority,Oc=an.unstable_UserBlockingPriority,na=an.unstable_NormalPriority,Hg=an.unstable_LowPriority,Uc=an.unstable_IdlePriority,xa=null,In=null;function Bg(e){if(In&&typeof In.onCommitFiberRoot=="function")try{In.onCommitFiberRoot(xa,e,void 0,(e.current.flags&128)===128)}catch{}}var En=Math.clz32?Math.clz32:Yg,Vg=Math.log,Wg=Math.LN2;function Yg(e){return e>>>=0,e===0?32:31-(Vg(e)/Wg|0)|0}var wi=64,Ai=4194304;function Cr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function ta(e,n){var t=e.pendingLanes;if(t===0)return 0;var r=0,i=e.suspendedLanes,a=e.pingedLanes,o=t&268435455;if(o!==0){var s=o&~i;s!==0?r=Cr(s):(a&=o,a!==0&&(r=Cr(a)))}else o=t&~i,o!==0?r=Cr(o):a!==0&&(r=Cr(a));if(r===0)return 0;if(n!==0&&n!==r&&!(n&i)&&(i=r&-r,a=n&-n,i>=a||i===16&&(a&4194240)!==0))return n;if(r&4&&(r|=t&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=r;0<n;)t=31-En(n),i=1<<t,r|=e[t],n&=~i;return r}function Kg(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Jg(e,n){for(var t=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes;0<a;){var o=31-En(a),s=1<<o,u=i[o];u===-1?(!(s&t)||s&r)&&(i[o]=Kg(s,n)):u<=n&&(e.expiredLanes|=s),a&=~s}}function Qo(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Fc(){var e=wi;return wi<<=1,!(wi&4194240)&&(wi=64),e}function to(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function fi(e,n,t){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-En(n),e[n]=t}function Qg(e,n){var t=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<t;){var i=31-En(t),a=1<<i;n[i]=0,r[i]=-1,e[i]=-1,t&=~a}}function Gl(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var r=31-En(t),i=1<<r;i&n|e[r]&n&&(e[r]|=n),t&=~i}}var ae=0;function $c(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Gc,jl,jc,zc,Hc,Xo=!1,xi=[],qn=null,et=null,nt=null,Qr=new Map,Xr=new Map,Jn=[],Xg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Vs(e,n){switch(e){case"focusin":case"focusout":qn=null;break;case"dragenter":case"dragleave":et=null;break;case"mouseover":case"mouseout":nt=null;break;case"pointerover":case"pointerout":Qr.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Xr.delete(n.pointerId)}}function Sr(e,n,t,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:n,domEventName:t,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},n!==null&&(n=pi(n),n!==null&&jl(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,i!==null&&n.indexOf(i)===-1&&n.push(i),e)}function Zg(e,n,t,r,i){switch(n){case"focusin":return qn=Sr(qn,e,n,t,r,i),!0;case"dragenter":return et=Sr(et,e,n,t,r,i),!0;case"mouseover":return nt=Sr(nt,e,n,t,r,i),!0;case"pointerover":var a=i.pointerId;return Qr.set(a,Sr(Qr.get(a)||null,e,n,t,r,i)),!0;case"gotpointercapture":return a=i.pointerId,Xr.set(a,Sr(Xr.get(a)||null,e,n,t,r,i)),!0}return!1}function Bc(e){var n=_t(e.target);if(n!==null){var t=Pt(n);if(t!==null){if(n=t.tag,n===13){if(n=Nc(t),n!==null){e.blockedOn=n,Hc(e.priority,function(){jc(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function zi(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=Zo(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(t===null){t=e.nativeEvent;var r=new t.constructor(t.type,t);Wo=r,t.target.dispatchEvent(r),Wo=null}else return n=pi(t),n!==null&&jl(n),e.blockedOn=t,!1;n.shift()}return!0}function Ws(e,n,t){zi(e)&&t.delete(n)}function qg(){Xo=!1,qn!==null&&zi(qn)&&(qn=null),et!==null&&zi(et)&&(et=null),nt!==null&&zi(nt)&&(nt=null),Qr.forEach(Ws),Xr.forEach(Ws)}function Dr(e,n){e.blockedOn===n&&(e.blockedOn=null,Xo||(Xo=!0,an.unstable_scheduleCallback(an.unstable_NormalPriority,qg)))}function Zr(e){function n(i){return Dr(i,e)}if(0<xi.length){Dr(xi[0],e);for(var t=1;t<xi.length;t++){var r=xi[t];r.blockedOn===e&&(r.blockedOn=null)}}for(qn!==null&&Dr(qn,e),et!==null&&Dr(et,e),nt!==null&&Dr(nt,e),Qr.forEach(n),Xr.forEach(n),t=0;t<Jn.length;t++)r=Jn[t],r.blockedOn===e&&(r.blockedOn=null);for(;0<Jn.length&&(t=Jn[0],t.blockedOn===null);)Bc(t),t.blockedOn===null&&Jn.shift()}var tr=Hn.ReactCurrentBatchConfig,ra=!0;function ep(e,n,t,r){var i=ae,a=tr.transition;tr.transition=null;try{ae=1,zl(e,n,t,r)}finally{ae=i,tr.transition=a}}function np(e,n,t,r){var i=ae,a=tr.transition;tr.transition=null;try{ae=4,zl(e,n,t,r)}finally{ae=i,tr.transition=a}}function zl(e,n,t,r){if(ra){var i=Zo(e,n,t,r);if(i===null)go(e,n,r,ia,t),Vs(e,r);else if(Zg(i,e,n,t,r))r.stopPropagation();else if(Vs(e,r),n&4&&-1<Xg.indexOf(e)){for(;i!==null;){var a=pi(i);if(a!==null&&Gc(a),a=Zo(e,n,t,r),a===null&&go(e,n,r,ia,t),a===i)break;i=a}i!==null&&r.stopPropagation()}else go(e,n,r,null,t)}}var ia=null;function Zo(e,n,t,r){if(ia=null,e=Fl(r),e=_t(e),e!==null)if(n=Pt(e),n===null)e=null;else if(t=n.tag,t===13){if(e=Nc(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return ia=e,null}function Vc(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(zg()){case $l:return 1;case Oc:return 4;case na:case Hg:return 16;case Uc:return 536870912;default:return 16}default:return 16}}var Xn=null,Hl=null,Hi=null;function Wc(){if(Hi)return Hi;var e,n=Hl,t=n.length,r,i="value"in Xn?Xn.value:Xn.textContent,a=i.length;for(e=0;e<t&&n[e]===i[e];e++);var o=t-e;for(r=1;r<=o&&n[t-r]===i[a-r];r++);return Hi=i.slice(e,1<r?1-r:void 0)}function Bi(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function bi(){return!0}function Ys(){return!1}function ln(e){function n(t,r,i,a,o){this._reactName=t,this._targetInst=i,this.type=r,this.nativeEvent=a,this.target=o,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(t=e[s],this[s]=t?t(a):a[s]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?bi:Ys,this.isPropagationStopped=Ys,this}return Ee(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=bi)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=bi)},persist:function(){},isPersistent:bi}),n}var pr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Bl=ln(pr),gi=Ee({},pr,{view:0,detail:0}),tp=ln(gi),ro,io,wr,ba=Ee({},gi,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Vl,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==wr&&(wr&&e.type==="mousemove"?(ro=e.screenX-wr.screenX,io=e.screenY-wr.screenY):io=ro=0,wr=e),ro)},movementY:function(e){return"movementY"in e?e.movementY:io}}),Ks=ln(ba),rp=Ee({},ba,{dataTransfer:0}),ip=ln(rp),ap=Ee({},gi,{relatedTarget:0}),ao=ln(ap),op=Ee({},pr,{animationName:0,elapsedTime:0,pseudoElement:0}),lp=ln(op),sp=Ee({},pr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),up=ln(sp),cp=Ee({},pr,{data:0}),Js=ln(cp),dp={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},fp={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},gp={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function pp(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=gp[e])?!!n[e]:!1}function Vl(){return pp}var mp=Ee({},gi,{key:function(e){if(e.key){var n=dp[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Bi(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?fp[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Vl,charCode:function(e){return e.type==="keypress"?Bi(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Bi(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),hp=ln(mp),vp=Ee({},ba,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Qs=ln(vp),yp=Ee({},gi,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Vl}),Ep=ln(yp),Tp=Ee({},pr,{propertyName:0,elapsedTime:0,pseudoElement:0}),_p=ln(Tp),kp=Ee({},ba,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Sp=ln(kp),Dp=[9,13,27,32],Wl=$n&&"CompositionEvent"in window,Ur=null;$n&&"documentMode"in document&&(Ur=document.documentMode);var wp=$n&&"TextEvent"in window&&!Ur,Yc=$n&&(!Wl||Ur&&8<Ur&&11>=Ur),Xs=String.fromCharCode(32),Zs=!1;function Kc(e,n){switch(e){case"keyup":return Dp.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Jc(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var jt=!1;function Ap(e,n){switch(e){case"compositionend":return Jc(n);case"keypress":return n.which!==32?null:(Zs=!0,Xs);case"textInput":return e=n.data,e===Xs&&Zs?null:e;default:return null}}function xp(e,n){if(jt)return e==="compositionend"||!Wl&&Kc(e,n)?(e=Wc(),Hi=Hl=Xn=null,jt=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Yc&&n.locale!=="ko"?null:n.data;default:return null}}var bp={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function qs(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!bp[e.type]:n==="textarea"}function Qc(e,n,t,r){xc(r),n=aa(n,"onChange"),0<n.length&&(t=new Bl("onChange","change",null,t,r),e.push({event:t,listeners:n}))}var Fr=null,qr=null;function Ip(e){ld(e,0)}function Ia(e){var n=Bt(e);if(Tc(n))return e}function Lp(e,n){if(e==="change")return n}var Xc=!1;if($n){var oo;if($n){var lo="oninput"in document;if(!lo){var eu=document.createElement("div");eu.setAttribute("oninput","return;"),lo=typeof eu.oninput=="function"}oo=lo}else oo=!1;Xc=oo&&(!document.documentMode||9<document.documentMode)}function nu(){Fr&&(Fr.detachEvent("onpropertychange",Zc),qr=Fr=null)}function Zc(e){if(e.propertyName==="value"&&Ia(qr)){var n=[];Qc(n,qr,e,Fl(e)),Cc(Ip,n)}}function Cp(e,n,t){e==="focusin"?(nu(),Fr=n,qr=t,Fr.attachEvent("onpropertychange",Zc)):e==="focusout"&&nu()}function Np(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ia(qr)}function Mp(e,n){if(e==="click")return Ia(n)}function Pp(e,n){if(e==="input"||e==="change")return Ia(n)}function Rp(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var _n=typeof Object.is=="function"?Object.is:Rp;function ei(e,n){if(_n(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(r=0;r<t.length;r++){var i=t[r];if(!Po.call(n,i)||!_n(e[i],n[i]))return!1}return!0}function tu(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ru(e,n){var t=tu(e);e=0;for(var r;t;){if(t.nodeType===3){if(r=e+t.textContent.length,e<=n&&r>=n)return{node:t,offset:n-e};e=r}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=tu(t)}}function qc(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?qc(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function ed(){for(var e=window,n=Zi();n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=Zi(e.document)}return n}function Yl(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function Op(e){var n=ed(),t=e.focusedElem,r=e.selectionRange;if(n!==t&&t&&t.ownerDocument&&qc(t.ownerDocument.documentElement,t)){if(r!==null&&Yl(t)){if(n=r.start,e=r.end,e===void 0&&(e=n),"selectionStart"in t)t.selectionStart=n,t.selectionEnd=Math.min(e,t.value.length);else if(e=(n=t.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var i=t.textContent.length,a=Math.min(r.start,i);r=r.end===void 0?a:Math.min(r.end,i),!e.extend&&a>r&&(i=r,r=a,a=i),i=ru(t,a);var o=ru(t,r);i&&o&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(n=n.createRange(),n.setStart(i.node,i.offset),e.removeAllRanges(),a>r?(e.addRange(n),e.extend(o.node,o.offset)):(n.setEnd(o.node,o.offset),e.addRange(n)))}}for(n=[],e=t;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<n.length;t++)e=n[t],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Up=$n&&"documentMode"in document&&11>=document.documentMode,zt=null,qo=null,$r=null,el=!1;function iu(e,n,t){var r=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;el||zt==null||zt!==Zi(r)||(r=zt,"selectionStart"in r&&Yl(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),$r&&ei($r,r)||($r=r,r=aa(qo,"onSelect"),0<r.length&&(n=new Bl("onSelect","select",null,n,t),e.push({event:n,listeners:r}),n.target=zt)))}function Ii(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var Ht={animationend:Ii("Animation","AnimationEnd"),animationiteration:Ii("Animation","AnimationIteration"),animationstart:Ii("Animation","AnimationStart"),transitionend:Ii("Transition","TransitionEnd")},so={},nd={};$n&&(nd=document.createElement("div").style,"AnimationEvent"in window||(delete Ht.animationend.animation,delete Ht.animationiteration.animation,delete Ht.animationstart.animation),"TransitionEvent"in window||delete Ht.transitionend.transition);function La(e){if(so[e])return so[e];if(!Ht[e])return e;var n=Ht[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in nd)return so[e]=n[t];return e}var td=La("animationend"),rd=La("animationiteration"),id=La("animationstart"),ad=La("transitionend"),od=new Map,au="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ct(e,n){od.set(e,n),Mt(n,[e])}for(var uo=0;uo<au.length;uo++){var co=au[uo],Fp=co.toLowerCase(),$p=co[0].toUpperCase()+co.slice(1);ct(Fp,"on"+$p)}ct(td,"onAnimationEnd");ct(rd,"onAnimationIteration");ct(id,"onAnimationStart");ct("dblclick","onDoubleClick");ct("focusin","onFocus");ct("focusout","onBlur");ct(ad,"onTransitionEnd");ar("onMouseEnter",["mouseout","mouseover"]);ar("onMouseLeave",["mouseout","mouseover"]);ar("onPointerEnter",["pointerout","pointerover"]);ar("onPointerLeave",["pointerout","pointerover"]);Mt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Mt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Mt("onBeforeInput",["compositionend","keypress","textInput","paste"]);Mt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Mt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Mt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Nr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Gp=new Set("cancel close invalid load scroll toggle".split(" ").concat(Nr));function ou(e,n,t){var r=e.type||"unknown-event";e.currentTarget=t,Fg(r,n,void 0,e),e.currentTarget=null}function ld(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var r=e[t],i=r.event;r=r.listeners;e:{var a=void 0;if(n)for(var o=r.length-1;0<=o;o--){var s=r[o],u=s.instance,c=s.currentTarget;if(s=s.listener,u!==a&&i.isPropagationStopped())break e;ou(i,s,c),a=u}else for(o=0;o<r.length;o++){if(s=r[o],u=s.instance,c=s.currentTarget,s=s.listener,u!==a&&i.isPropagationStopped())break e;ou(i,s,c),a=u}}}if(ea)throw e=Jo,ea=!1,Jo=null,e}function fe(e,n){var t=n[al];t===void 0&&(t=n[al]=new Set);var r=e+"__bubble";t.has(r)||(sd(n,e,2,!1),t.add(r))}function fo(e,n,t){var r=0;n&&(r|=4),sd(t,e,r,n)}var Li="_reactListening"+Math.random().toString(36).slice(2);function ni(e){if(!e[Li]){e[Li]=!0,mc.forEach(function(t){t!=="selectionchange"&&(Gp.has(t)||fo(t,!1,e),fo(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Li]||(n[Li]=!0,fo("selectionchange",!1,n))}}function sd(e,n,t,r){switch(Vc(n)){case 1:var i=ep;break;case 4:i=np;break;default:i=zl}t=i.bind(null,n,t,e),i=void 0,!Ko||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(i=!0),r?i!==void 0?e.addEventListener(n,t,{capture:!0,passive:i}):e.addEventListener(n,t,!0):i!==void 0?e.addEventListener(n,t,{passive:i}):e.addEventListener(n,t,!1)}function go(e,n,t,r,i){var a=r;if(!(n&1)&&!(n&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===i||s.nodeType===8&&s.parentNode===i)break;if(o===4)for(o=r.return;o!==null;){var u=o.tag;if((u===3||u===4)&&(u=o.stateNode.containerInfo,u===i||u.nodeType===8&&u.parentNode===i))return;o=o.return}for(;s!==null;){if(o=_t(s),o===null)return;if(u=o.tag,u===5||u===6){r=a=o;continue e}s=s.parentNode}}r=r.return}Cc(function(){var c=a,g=Fl(t),m=[];e:{var h=od.get(e);if(h!==void 0){var E=Bl,k=e;switch(e){case"keypress":if(Bi(t)===0)break e;case"keydown":case"keyup":E=hp;break;case"focusin":k="focus",E=ao;break;case"focusout":k="blur",E=ao;break;case"beforeblur":case"afterblur":E=ao;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":E=Ks;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":E=ip;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":E=Ep;break;case td:case rd:case id:E=lp;break;case ad:E=_p;break;case"scroll":E=tp;break;case"wheel":E=Sp;break;case"copy":case"cut":case"paste":E=up;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":E=Qs}var b=(n&4)!==0,F=!b&&e==="scroll",v=b?h!==null?h+"Capture":null:h;b=[];for(var p=c,y;p!==null;){y=p;var w=y.stateNode;if(y.tag===5&&w!==null&&(y=w,v!==null&&(w=Jr(p,v),w!=null&&b.push(ti(p,w,y)))),F)break;p=p.return}0<b.length&&(h=new E(h,k,null,t,g),m.push({event:h,listeners:b}))}}if(!(n&7)){e:{if(h=e==="mouseover"||e==="pointerover",E=e==="mouseout"||e==="pointerout",h&&t!==Wo&&(k=t.relatedTarget||t.fromElement)&&(_t(k)||k[Gn]))break e;if((E||h)&&(h=g.window===g?g:(h=g.ownerDocument)?h.defaultView||h.parentWindow:window,E?(k=t.relatedTarget||t.toElement,E=c,k=k?_t(k):null,k!==null&&(F=Pt(k),k!==F||k.tag!==5&&k.tag!==6)&&(k=null)):(E=null,k=c),E!==k)){if(b=Ks,w="onMouseLeave",v="onMouseEnter",p="mouse",(e==="pointerout"||e==="pointerover")&&(b=Qs,w="onPointerLeave",v="onPointerEnter",p="pointer"),F=E==null?h:Bt(E),y=k==null?h:Bt(k),h=new b(w,p+"leave",E,t,g),h.target=F,h.relatedTarget=y,w=null,_t(g)===c&&(b=new b(v,p+"enter",k,t,g),b.target=y,b.relatedTarget=F,w=b),F=w,E&&k)n:{for(b=E,v=k,p=0,y=b;y;y=Ft(y))p++;for(y=0,w=v;w;w=Ft(w))y++;for(;0<p-y;)b=Ft(b),p--;for(;0<y-p;)v=Ft(v),y--;for(;p--;){if(b===v||v!==null&&b===v.alternate)break n;b=Ft(b),v=Ft(v)}b=null}else b=null;E!==null&&lu(m,h,E,b,!1),k!==null&&F!==null&&lu(m,F,k,b,!0)}}e:{if(h=c?Bt(c):window,E=h.nodeName&&h.nodeName.toLowerCase(),E==="select"||E==="input"&&h.type==="file")var L=Lp;else if(qs(h))if(Xc)L=Pp;else{L=Np;var A=Cp}else(E=h.nodeName)&&E.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(L=Mp);if(L&&(L=L(e,c))){Qc(m,L,t,g);break e}A&&A(e,h,c),e==="focusout"&&(A=h._wrapperState)&&A.controlled&&h.type==="number"&&jo(h,"number",h.value)}switch(A=c?Bt(c):window,e){case"focusin":(qs(A)||A.contentEditable==="true")&&(zt=A,qo=c,$r=null);break;case"focusout":$r=qo=zt=null;break;case"mousedown":el=!0;break;case"contextmenu":case"mouseup":case"dragend":el=!1,iu(m,t,g);break;case"selectionchange":if(Up)break;case"keydown":case"keyup":iu(m,t,g)}var D;if(Wl)e:{switch(e){case"compositionstart":var I="onCompositionStart";break e;case"compositionend":I="onCompositionEnd";break e;case"compositionupdate":I="onCompositionUpdate";break e}I=void 0}else jt?Kc(e,t)&&(I="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(I="onCompositionStart");I&&(Yc&&t.locale!=="ko"&&(jt||I!=="onCompositionStart"?I==="onCompositionEnd"&&jt&&(D=Wc()):(Xn=g,Hl="value"in Xn?Xn.value:Xn.textContent,jt=!0)),A=aa(c,I),0<A.length&&(I=new Js(I,e,null,t,g),m.push({event:I,listeners:A}),D?I.data=D:(D=Jc(t),D!==null&&(I.data=D)))),(D=wp?Ap(e,t):xp(e,t))&&(c=aa(c,"onBeforeInput"),0<c.length&&(g=new Js("onBeforeInput","beforeinput",null,t,g),m.push({event:g,listeners:c}),g.data=D))}ld(m,n)})}function ti(e,n,t){return{instance:e,listener:n,currentTarget:t}}function aa(e,n){for(var t=n+"Capture",r=[];e!==null;){var i=e,a=i.stateNode;i.tag===5&&a!==null&&(i=a,a=Jr(e,t),a!=null&&r.unshift(ti(e,a,i)),a=Jr(e,n),a!=null&&r.push(ti(e,a,i))),e=e.return}return r}function Ft(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function lu(e,n,t,r,i){for(var a=n._reactName,o=[];t!==null&&t!==r;){var s=t,u=s.alternate,c=s.stateNode;if(u!==null&&u===r)break;s.tag===5&&c!==null&&(s=c,i?(u=Jr(t,a),u!=null&&o.unshift(ti(t,u,s))):i||(u=Jr(t,a),u!=null&&o.push(ti(t,u,s)))),t=t.return}o.length!==0&&e.push({event:n,listeners:o})}var jp=/\r\n?/g,zp=/\u0000|\uFFFD/g;function su(e){return(typeof e=="string"?e:""+e).replace(jp,`
`).replace(zp,"")}function Ci(e,n,t){if(n=su(n),su(e)!==n&&t)throw Error(M(425))}function oa(){}var nl=null,tl=null;function rl(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var il=typeof setTimeout=="function"?setTimeout:void 0,Hp=typeof clearTimeout=="function"?clearTimeout:void 0,uu=typeof Promise=="function"?Promise:void 0,Bp=typeof queueMicrotask=="function"?queueMicrotask:typeof uu<"u"?function(e){return uu.resolve(null).then(e).catch(Vp)}:il;function Vp(e){setTimeout(function(){throw e})}function po(e,n){var t=n,r=0;do{var i=t.nextSibling;if(e.removeChild(t),i&&i.nodeType===8)if(t=i.data,t==="/$"){if(r===0){e.removeChild(i),Zr(n);return}r--}else t!=="$"&&t!=="$?"&&t!=="$!"||r++;t=i}while(t);Zr(n)}function tt(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function cu(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"){if(n===0)return e;n--}else t==="/$"&&n++}e=e.previousSibling}return null}var mr=Math.random().toString(36).slice(2),bn="__reactFiber$"+mr,ri="__reactProps$"+mr,Gn="__reactContainer$"+mr,al="__reactEvents$"+mr,Wp="__reactListeners$"+mr,Yp="__reactHandles$"+mr;function _t(e){var n=e[bn];if(n)return n;for(var t=e.parentNode;t;){if(n=t[Gn]||t[bn]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=cu(e);e!==null;){if(t=e[bn])return t;e=cu(e)}return n}e=t,t=e.parentNode}return null}function pi(e){return e=e[bn]||e[Gn],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Bt(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(M(33))}function Ca(e){return e[ri]||null}var ol=[],Vt=-1;function dt(e){return{current:e}}function ge(e){0>Vt||(e.current=ol[Vt],ol[Vt]=null,Vt--)}function ue(e,n){Vt++,ol[Vt]=e.current,e.current=n}var ut={},Fe=dt(ut),Je=dt(!1),xt=ut;function or(e,n){var t=e.type.contextTypes;if(!t)return ut;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===n)return r.__reactInternalMemoizedMaskedChildContext;var i={},a;for(a in t)i[a]=n[a];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=i),i}function Qe(e){return e=e.childContextTypes,e!=null}function la(){ge(Je),ge(Fe)}function du(e,n,t){if(Fe.current!==ut)throw Error(M(168));ue(Fe,n),ue(Je,t)}function ud(e,n,t){var r=e.stateNode;if(n=n.childContextTypes,typeof r.getChildContext!="function")return t;r=r.getChildContext();for(var i in r)if(!(i in n))throw Error(M(108,Cg(e)||"Unknown",i));return Ee({},t,r)}function sa(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||ut,xt=Fe.current,ue(Fe,e),ue(Je,Je.current),!0}function fu(e,n,t){var r=e.stateNode;if(!r)throw Error(M(169));t?(e=ud(e,n,xt),r.__reactInternalMemoizedMergedChildContext=e,ge(Je),ge(Fe),ue(Fe,e)):ge(Je),ue(Je,t)}var Pn=null,Na=!1,mo=!1;function cd(e){Pn===null?Pn=[e]:Pn.push(e)}function Kp(e){Na=!0,cd(e)}function ft(){if(!mo&&Pn!==null){mo=!0;var e=0,n=ae;try{var t=Pn;for(ae=1;e<t.length;e++){var r=t[e];do r=r(!0);while(r!==null)}Pn=null,Na=!1}catch(i){throw Pn!==null&&(Pn=Pn.slice(e+1)),Rc($l,ft),i}finally{ae=n,mo=!1}}return null}var Wt=[],Yt=0,ua=null,ca=0,sn=[],un=0,bt=null,Rn=1,On="";function Et(e,n){Wt[Yt++]=ca,Wt[Yt++]=ua,ua=e,ca=n}function dd(e,n,t){sn[un++]=Rn,sn[un++]=On,sn[un++]=bt,bt=e;var r=Rn;e=On;var i=32-En(r)-1;r&=~(1<<i),t+=1;var a=32-En(n)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Rn=1<<32-En(n)+i|t<<i|r,On=a+e}else Rn=1<<a|t<<i|r,On=e}function Kl(e){e.return!==null&&(Et(e,1),dd(e,1,0))}function Jl(e){for(;e===ua;)ua=Wt[--Yt],Wt[Yt]=null,ca=Wt[--Yt],Wt[Yt]=null;for(;e===bt;)bt=sn[--un],sn[un]=null,On=sn[--un],sn[un]=null,Rn=sn[--un],sn[un]=null}var rn=null,tn=null,he=!1,yn=null;function fd(e,n){var t=cn(5,null,null,0);t.elementType="DELETED",t.stateNode=n,t.return=e,n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)}function gu(e,n){switch(e.tag){case 5:var t=e.type;return n=n.nodeType!==1||t.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,rn=e,tn=tt(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,rn=e,tn=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(t=bt!==null?{id:Rn,overflow:On}:null,e.memoizedState={dehydrated:n,treeContext:t,retryLane:1073741824},t=cn(18,null,null,0),t.stateNode=n,t.return=e,e.child=t,rn=e,tn=null,!0):!1;default:return!1}}function ll(e){return(e.mode&1)!==0&&(e.flags&128)===0}function sl(e){if(he){var n=tn;if(n){var t=n;if(!gu(e,n)){if(ll(e))throw Error(M(418));n=tt(t.nextSibling);var r=rn;n&&gu(e,n)?fd(r,t):(e.flags=e.flags&-4097|2,he=!1,rn=e)}}else{if(ll(e))throw Error(M(418));e.flags=e.flags&-4097|2,he=!1,rn=e}}}function pu(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;rn=e}function Ni(e){if(e!==rn)return!1;if(!he)return pu(e),he=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!rl(e.type,e.memoizedProps)),n&&(n=tn)){if(ll(e))throw gd(),Error(M(418));for(;n;)fd(e,n),n=tt(n.nextSibling)}if(pu(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(M(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"){if(n===0){tn=tt(e.nextSibling);break e}n--}else t!=="$"&&t!=="$!"&&t!=="$?"||n++}e=e.nextSibling}tn=null}}else tn=rn?tt(e.stateNode.nextSibling):null;return!0}function gd(){for(var e=tn;e;)e=tt(e.nextSibling)}function lr(){tn=rn=null,he=!1}function Ql(e){yn===null?yn=[e]:yn.push(e)}var Jp=Hn.ReactCurrentBatchConfig;function hn(e,n){if(e&&e.defaultProps){n=Ee({},n),e=e.defaultProps;for(var t in e)n[t]===void 0&&(n[t]=e[t]);return n}return n}var da=dt(null),fa=null,Kt=null,Xl=null;function Zl(){Xl=Kt=fa=null}function ql(e){var n=da.current;ge(da),e._currentValue=n}function ul(e,n,t){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===t)break;e=e.return}}function rr(e,n){fa=e,Xl=Kt=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&n&&(Ke=!0),e.firstContext=null)}function fn(e){var n=e._currentValue;if(Xl!==e)if(e={context:e,memoizedValue:n,next:null},Kt===null){if(fa===null)throw Error(M(308));Kt=e,fa.dependencies={lanes:0,firstContext:e}}else Kt=Kt.next=e;return n}var kt=null;function es(e){kt===null?kt=[e]:kt.push(e)}function pd(e,n,t,r){var i=n.interleaved;return i===null?(t.next=t,es(n)):(t.next=i.next,i.next=t),n.interleaved=t,jn(e,r)}function jn(e,n){e.lanes|=n;var t=e.alternate;for(t!==null&&(t.lanes|=n),t=e,e=e.return;e!==null;)e.childLanes|=n,t=e.alternate,t!==null&&(t.childLanes|=n),t=e,e=e.return;return t.tag===3?t.stateNode:null}var Kn=!1;function ns(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function md(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Fn(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function rt(e,n,t){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,re&2){var i=r.pending;return i===null?n.next=n:(n.next=i.next,i.next=n),r.pending=n,jn(e,t)}return i=r.interleaved,i===null?(n.next=n,es(r)):(n.next=i.next,i.next=n),r.interleaved=n,jn(e,t)}function Vi(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194240)!==0)){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,Gl(e,t)}}function mu(e,n){var t=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,t===r)){var i=null,a=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};a===null?i=a=o:a=a.next=o,t=t.next}while(t!==null);a===null?i=a=n:a=a.next=n}else i=a=n;t={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,effects:r.effects},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}function ga(e,n,t,r){var i=e.updateQueue;Kn=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var u=s,c=u.next;u.next=null,o===null?a=c:o.next=c,o=u;var g=e.alternate;g!==null&&(g=g.updateQueue,s=g.lastBaseUpdate,s!==o&&(s===null?g.firstBaseUpdate=c:s.next=c,g.lastBaseUpdate=u))}if(a!==null){var m=i.baseState;o=0,g=c=u=null,s=a;do{var h=s.lane,E=s.eventTime;if((r&h)===h){g!==null&&(g=g.next={eventTime:E,lane:0,tag:s.tag,payload:s.payload,callback:s.callback,next:null});e:{var k=e,b=s;switch(h=n,E=t,b.tag){case 1:if(k=b.payload,typeof k=="function"){m=k.call(E,m,h);break e}m=k;break e;case 3:k.flags=k.flags&-65537|128;case 0:if(k=b.payload,h=typeof k=="function"?k.call(E,m,h):k,h==null)break e;m=Ee({},m,h);break e;case 2:Kn=!0}}s.callback!==null&&s.lane!==0&&(e.flags|=64,h=i.effects,h===null?i.effects=[s]:h.push(s))}else E={eventTime:E,lane:h,tag:s.tag,payload:s.payload,callback:s.callback,next:null},g===null?(c=g=E,u=m):g=g.next=E,o|=h;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;h=s,s=h.next,h.next=null,i.lastBaseUpdate=h,i.shared.pending=null}}while(1);if(g===null&&(u=m),i.baseState=u,i.firstBaseUpdate=c,i.lastBaseUpdate=g,n=i.shared.interleaved,n!==null){i=n;do o|=i.lane,i=i.next;while(i!==n)}else a===null&&(i.shared.lanes=0);Lt|=o,e.lanes=o,e.memoizedState=m}}function hu(e,n,t){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var r=e[n],i=r.callback;if(i!==null){if(r.callback=null,r=t,typeof i!="function")throw Error(M(191,i));i.call(r)}}}var hd=new pc.Component().refs;function cl(e,n,t,r){n=e.memoizedState,t=t(r,n),t=t==null?n:Ee({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var Ma={isMounted:function(e){return(e=e._reactInternals)?Pt(e)===e:!1},enqueueSetState:function(e,n,t){e=e._reactInternals;var r=He(),i=at(e),a=Fn(r,i);a.payload=n,t!=null&&(a.callback=t),n=rt(e,a,i),n!==null&&(Tn(n,e,i,r),Vi(n,e,i))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var r=He(),i=at(e),a=Fn(r,i);a.tag=1,a.payload=n,t!=null&&(a.callback=t),n=rt(e,a,i),n!==null&&(Tn(n,e,i,r),Vi(n,e,i))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=He(),r=at(e),i=Fn(t,r);i.tag=2,n!=null&&(i.callback=n),n=rt(e,i,r),n!==null&&(Tn(n,e,r,t),Vi(n,e,r))}};function vu(e,n,t,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,a,o):n.prototype&&n.prototype.isPureReactComponent?!ei(t,r)||!ei(i,a):!0}function vd(e,n,t){var r=!1,i=ut,a=n.contextType;return typeof a=="object"&&a!==null?a=fn(a):(i=Qe(n)?xt:Fe.current,r=n.contextTypes,a=(r=r!=null)?or(e,i):ut),n=new n(t,a),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Ma,e.stateNode=n,n._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=a),n}function yu(e,n,t,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,r),n.state!==e&&Ma.enqueueReplaceState(n,n.state,null)}function dl(e,n,t,r){var i=e.stateNode;i.props=t,i.state=e.memoizedState,i.refs=hd,ns(e);var a=n.contextType;typeof a=="object"&&a!==null?i.context=fn(a):(a=Qe(n)?xt:Fe.current,i.context=or(e,a)),i.state=e.memoizedState,a=n.getDerivedStateFromProps,typeof a=="function"&&(cl(e,n,a,t),i.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(n=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),n!==i.state&&Ma.enqueueReplaceState(i,i.state,null),ga(e,t,i,r),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308)}function Ar(e,n,t){if(e=t.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(M(309));var r=t.stateNode}if(!r)throw Error(M(147,e));var i=r,a=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===a?n.ref:(n=function(o){var s=i.refs;s===hd&&(s=i.refs={}),o===null?delete s[a]:s[a]=o},n._stringRef=a,n)}if(typeof e!="string")throw Error(M(284));if(!t._owner)throw Error(M(290,e))}return e}function Mi(e,n){throw e=Object.prototype.toString.call(n),Error(M(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function Eu(e){var n=e._init;return n(e._payload)}function yd(e){function n(v,p){if(e){var y=v.deletions;y===null?(v.deletions=[p],v.flags|=16):y.push(p)}}function t(v,p){if(!e)return null;for(;p!==null;)n(v,p),p=p.sibling;return null}function r(v,p){for(v=new Map;p!==null;)p.key!==null?v.set(p.key,p):v.set(p.index,p),p=p.sibling;return v}function i(v,p){return v=ot(v,p),v.index=0,v.sibling=null,v}function a(v,p,y){return v.index=y,e?(y=v.alternate,y!==null?(y=y.index,y<p?(v.flags|=2,p):y):(v.flags|=2,p)):(v.flags|=1048576,p)}function o(v){return e&&v.alternate===null&&(v.flags|=2),v}function s(v,p,y,w){return p===null||p.tag!==6?(p=ko(y,v.mode,w),p.return=v,p):(p=i(p,y),p.return=v,p)}function u(v,p,y,w){var L=y.type;return L===Gt?g(v,p,y.props.children,w,y.key):p!==null&&(p.elementType===L||typeof L=="object"&&L!==null&&L.$$typeof===Yn&&Eu(L)===p.type)?(w=i(p,y.props),w.ref=Ar(v,p,y),w.return=v,w):(w=Xi(y.type,y.key,y.props,null,v.mode,w),w.ref=Ar(v,p,y),w.return=v,w)}function c(v,p,y,w){return p===null||p.tag!==4||p.stateNode.containerInfo!==y.containerInfo||p.stateNode.implementation!==y.implementation?(p=So(y,v.mode,w),p.return=v,p):(p=i(p,y.children||[]),p.return=v,p)}function g(v,p,y,w,L){return p===null||p.tag!==7?(p=wt(y,v.mode,w,L),p.return=v,p):(p=i(p,y),p.return=v,p)}function m(v,p,y){if(typeof p=="string"&&p!==""||typeof p=="number")return p=ko(""+p,v.mode,y),p.return=v,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case ki:return y=Xi(p.type,p.key,p.props,null,v.mode,y),y.ref=Ar(v,null,p),y.return=v,y;case $t:return p=So(p,v.mode,y),p.return=v,p;case Yn:var w=p._init;return m(v,w(p._payload),y)}if(Lr(p)||_r(p))return p=wt(p,v.mode,y,null),p.return=v,p;Mi(v,p)}return null}function h(v,p,y,w){var L=p!==null?p.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return L!==null?null:s(v,p,""+y,w);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case ki:return y.key===L?u(v,p,y,w):null;case $t:return y.key===L?c(v,p,y,w):null;case Yn:return L=y._init,h(v,p,L(y._payload),w)}if(Lr(y)||_r(y))return L!==null?null:g(v,p,y,w,null);Mi(v,y)}return null}function E(v,p,y,w,L){if(typeof w=="string"&&w!==""||typeof w=="number")return v=v.get(y)||null,s(p,v,""+w,L);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case ki:return v=v.get(w.key===null?y:w.key)||null,u(p,v,w,L);case $t:return v=v.get(w.key===null?y:w.key)||null,c(p,v,w,L);case Yn:var A=w._init;return E(v,p,y,A(w._payload),L)}if(Lr(w)||_r(w))return v=v.get(y)||null,g(p,v,w,L,null);Mi(p,w)}return null}function k(v,p,y,w){for(var L=null,A=null,D=p,I=p=0,H=null;D!==null&&I<y.length;I++){D.index>I?(H=D,D=null):H=D.sibling;var O=h(v,D,y[I],w);if(O===null){D===null&&(D=H);break}e&&D&&O.alternate===null&&n(v,D),p=a(O,p,I),A===null?L=O:A.sibling=O,A=O,D=H}if(I===y.length)return t(v,D),he&&Et(v,I),L;if(D===null){for(;I<y.length;I++)D=m(v,y[I],w),D!==null&&(p=a(D,p,I),A===null?L=D:A.sibling=D,A=D);return he&&Et(v,I),L}for(D=r(v,D);I<y.length;I++)H=E(D,v,I,y[I],w),H!==null&&(e&&H.alternate!==null&&D.delete(H.key===null?I:H.key),p=a(H,p,I),A===null?L=H:A.sibling=H,A=H);return e&&D.forEach(function(X){return n(v,X)}),he&&Et(v,I),L}function b(v,p,y,w){var L=_r(y);if(typeof L!="function")throw Error(M(150));if(y=L.call(y),y==null)throw Error(M(151));for(var A=L=null,D=p,I=p=0,H=null,O=y.next();D!==null&&!O.done;I++,O=y.next()){D.index>I?(H=D,D=null):H=D.sibling;var X=h(v,D,O.value,w);if(X===null){D===null&&(D=H);break}e&&D&&X.alternate===null&&n(v,D),p=a(X,p,I),A===null?L=X:A.sibling=X,A=X,D=H}if(O.done)return t(v,D),he&&Et(v,I),L;if(D===null){for(;!O.done;I++,O=y.next())O=m(v,O.value,w),O!==null&&(p=a(O,p,I),A===null?L=O:A.sibling=O,A=O);return he&&Et(v,I),L}for(D=r(v,D);!O.done;I++,O=y.next())O=E(D,v,I,O.value,w),O!==null&&(e&&O.alternate!==null&&D.delete(O.key===null?I:O.key),p=a(O,p,I),A===null?L=O:A.sibling=O,A=O);return e&&D.forEach(function(Y){return n(v,Y)}),he&&Et(v,I),L}function F(v,p,y,w){if(typeof y=="object"&&y!==null&&y.type===Gt&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case ki:e:{for(var L=y.key,A=p;A!==null;){if(A.key===L){if(L=y.type,L===Gt){if(A.tag===7){t(v,A.sibling),p=i(A,y.props.children),p.return=v,v=p;break e}}else if(A.elementType===L||typeof L=="object"&&L!==null&&L.$$typeof===Yn&&Eu(L)===A.type){t(v,A.sibling),p=i(A,y.props),p.ref=Ar(v,A,y),p.return=v,v=p;break e}t(v,A);break}else n(v,A);A=A.sibling}y.type===Gt?(p=wt(y.props.children,v.mode,w,y.key),p.return=v,v=p):(w=Xi(y.type,y.key,y.props,null,v.mode,w),w.ref=Ar(v,p,y),w.return=v,v=w)}return o(v);case $t:e:{for(A=y.key;p!==null;){if(p.key===A)if(p.tag===4&&p.stateNode.containerInfo===y.containerInfo&&p.stateNode.implementation===y.implementation){t(v,p.sibling),p=i(p,y.children||[]),p.return=v,v=p;break e}else{t(v,p);break}else n(v,p);p=p.sibling}p=So(y,v.mode,w),p.return=v,v=p}return o(v);case Yn:return A=y._init,F(v,p,A(y._payload),w)}if(Lr(y))return k(v,p,y,w);if(_r(y))return b(v,p,y,w);Mi(v,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,p!==null&&p.tag===6?(t(v,p.sibling),p=i(p,y),p.return=v,v=p):(t(v,p),p=ko(y,v.mode,w),p.return=v,v=p),o(v)):t(v,p)}return F}var sr=yd(!0),Ed=yd(!1),mi={},Ln=dt(mi),ii=dt(mi),ai=dt(mi);function St(e){if(e===mi)throw Error(M(174));return e}function ts(e,n){switch(ue(ai,n),ue(ii,e),ue(Ln,mi),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:Ho(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=Ho(n,e)}ge(Ln),ue(Ln,n)}function ur(){ge(Ln),ge(ii),ge(ai)}function Td(e){St(ai.current);var n=St(Ln.current),t=Ho(n,e.type);n!==t&&(ue(ii,e),ue(Ln,t))}function rs(e){ii.current===e&&(ge(Ln),ge(ii))}var ve=dt(0);function pa(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if(n.flags&128)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ho=[];function is(){for(var e=0;e<ho.length;e++)ho[e]._workInProgressVersionPrimary=null;ho.length=0}var Wi=Hn.ReactCurrentDispatcher,vo=Hn.ReactCurrentBatchConfig,It=0,ye=null,Ae=null,Ie=null,ma=!1,Gr=!1,oi=0,Qp=0;function Re(){throw Error(M(321))}function as(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!_n(e[t],n[t]))return!1;return!0}function os(e,n,t,r,i,a){if(It=a,ye=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Wi.current=e===null||e.memoizedState===null?em:nm,e=t(r,i),Gr){a=0;do{if(Gr=!1,oi=0,25<=a)throw Error(M(301));a+=1,Ie=Ae=null,n.updateQueue=null,Wi.current=tm,e=t(r,i)}while(Gr)}if(Wi.current=ha,n=Ae!==null&&Ae.next!==null,It=0,Ie=Ae=ye=null,ma=!1,n)throw Error(M(300));return e}function ls(){var e=oi!==0;return oi=0,e}function An(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ie===null?ye.memoizedState=Ie=e:Ie=Ie.next=e,Ie}function gn(){if(Ae===null){var e=ye.alternate;e=e!==null?e.memoizedState:null}else e=Ae.next;var n=Ie===null?ye.memoizedState:Ie.next;if(n!==null)Ie=n,Ae=e;else{if(e===null)throw Error(M(310));Ae=e,e={memoizedState:Ae.memoizedState,baseState:Ae.baseState,baseQueue:Ae.baseQueue,queue:Ae.queue,next:null},Ie===null?ye.memoizedState=Ie=e:Ie=Ie.next=e}return Ie}function li(e,n){return typeof n=="function"?n(e):n}function yo(e){var n=gn(),t=n.queue;if(t===null)throw Error(M(311));t.lastRenderedReducer=e;var r=Ae,i=r.baseQueue,a=t.pending;if(a!==null){if(i!==null){var o=i.next;i.next=a.next,a.next=o}r.baseQueue=i=a,t.pending=null}if(i!==null){a=i.next,r=r.baseState;var s=o=null,u=null,c=a;do{var g=c.lane;if((It&g)===g)u!==null&&(u=u.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),r=c.hasEagerState?c.eagerState:e(r,c.action);else{var m={lane:g,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};u===null?(s=u=m,o=r):u=u.next=m,ye.lanes|=g,Lt|=g}c=c.next}while(c!==null&&c!==a);u===null?o=r:u.next=s,_n(r,n.memoizedState)||(Ke=!0),n.memoizedState=r,n.baseState=o,n.baseQueue=u,t.lastRenderedState=r}if(e=t.interleaved,e!==null){i=e;do a=i.lane,ye.lanes|=a,Lt|=a,i=i.next;while(i!==e)}else i===null&&(t.lanes=0);return[n.memoizedState,t.dispatch]}function Eo(e){var n=gn(),t=n.queue;if(t===null)throw Error(M(311));t.lastRenderedReducer=e;var r=t.dispatch,i=t.pending,a=n.memoizedState;if(i!==null){t.pending=null;var o=i=i.next;do a=e(a,o.action),o=o.next;while(o!==i);_n(a,n.memoizedState)||(Ke=!0),n.memoizedState=a,n.baseQueue===null&&(n.baseState=a),t.lastRenderedState=a}return[a,r]}function _d(){}function kd(e,n){var t=ye,r=gn(),i=n(),a=!_n(r.memoizedState,i);if(a&&(r.memoizedState=i,Ke=!0),r=r.queue,ss(wd.bind(null,t,r,e),[e]),r.getSnapshot!==n||a||Ie!==null&&Ie.memoizedState.tag&1){if(t.flags|=2048,si(9,Dd.bind(null,t,r,i,n),void 0,null),Le===null)throw Error(M(349));It&30||Sd(t,n,i)}return i}function Sd(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=ye.updateQueue,n===null?(n={lastEffect:null,stores:null},ye.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function Dd(e,n,t,r){n.value=t,n.getSnapshot=r,Ad(n)&&xd(e)}function wd(e,n,t){return t(function(){Ad(n)&&xd(e)})}function Ad(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!_n(e,t)}catch{return!0}}function xd(e){var n=jn(e,1);n!==null&&Tn(n,e,1,-1)}function Tu(e){var n=An();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:li,lastRenderedState:e},n.queue=e,e=e.dispatch=qp.bind(null,ye,e),[n.memoizedState,e]}function si(e,n,t,r){return e={tag:e,create:n,destroy:t,deps:r,next:null},n=ye.updateQueue,n===null?(n={lastEffect:null,stores:null},ye.updateQueue=n,n.lastEffect=e.next=e):(t=n.lastEffect,t===null?n.lastEffect=e.next=e:(r=t.next,t.next=e,e.next=r,n.lastEffect=e)),e}function bd(){return gn().memoizedState}function Yi(e,n,t,r){var i=An();ye.flags|=e,i.memoizedState=si(1|n,t,void 0,r===void 0?null:r)}function Pa(e,n,t,r){var i=gn();r=r===void 0?null:r;var a=void 0;if(Ae!==null){var o=Ae.memoizedState;if(a=o.destroy,r!==null&&as(r,o.deps)){i.memoizedState=si(n,t,a,r);return}}ye.flags|=e,i.memoizedState=si(1|n,t,a,r)}function _u(e,n){return Yi(8390656,8,e,n)}function ss(e,n){return Pa(2048,8,e,n)}function Id(e,n){return Pa(4,2,e,n)}function Ld(e,n){return Pa(4,4,e,n)}function Cd(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Nd(e,n,t){return t=t!=null?t.concat([e]):null,Pa(4,4,Cd.bind(null,n,e),t)}function us(){}function Md(e,n){var t=gn();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&as(n,r[1])?r[0]:(t.memoizedState=[e,n],e)}function Pd(e,n){var t=gn();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&as(n,r[1])?r[0]:(e=e(),t.memoizedState=[e,n],e)}function Rd(e,n,t){return It&21?(_n(t,n)||(t=Fc(),ye.lanes|=t,Lt|=t,e.baseState=!0),n):(e.baseState&&(e.baseState=!1,Ke=!0),e.memoizedState=t)}function Xp(e,n){var t=ae;ae=t!==0&&4>t?t:4,e(!0);var r=vo.transition;vo.transition={};try{e(!1),n()}finally{ae=t,vo.transition=r}}function Od(){return gn().memoizedState}function Zp(e,n,t){var r=at(e);if(t={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null},Ud(e))Fd(n,t);else if(t=pd(e,n,t,r),t!==null){var i=He();Tn(t,e,r,i),$d(t,n,r)}}function qp(e,n,t){var r=at(e),i={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null};if(Ud(e))Fd(n,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=n.lastRenderedReducer,a!==null))try{var o=n.lastRenderedState,s=a(o,t);if(i.hasEagerState=!0,i.eagerState=s,_n(s,o)){var u=n.interleaved;u===null?(i.next=i,es(n)):(i.next=u.next,u.next=i),n.interleaved=i;return}}catch{}finally{}t=pd(e,n,i,r),t!==null&&(i=He(),Tn(t,e,r,i),$d(t,n,r))}}function Ud(e){var n=e.alternate;return e===ye||n!==null&&n===ye}function Fd(e,n){Gr=ma=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function $d(e,n,t){if(t&4194240){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,Gl(e,t)}}var ha={readContext:fn,useCallback:Re,useContext:Re,useEffect:Re,useImperativeHandle:Re,useInsertionEffect:Re,useLayoutEffect:Re,useMemo:Re,useReducer:Re,useRef:Re,useState:Re,useDebugValue:Re,useDeferredValue:Re,useTransition:Re,useMutableSource:Re,useSyncExternalStore:Re,useId:Re,unstable_isNewReconciler:!1},em={readContext:fn,useCallback:function(e,n){return An().memoizedState=[e,n===void 0?null:n],e},useContext:fn,useEffect:_u,useImperativeHandle:function(e,n,t){return t=t!=null?t.concat([e]):null,Yi(4194308,4,Cd.bind(null,n,e),t)},useLayoutEffect:function(e,n){return Yi(4194308,4,e,n)},useInsertionEffect:function(e,n){return Yi(4,2,e,n)},useMemo:function(e,n){var t=An();return n=n===void 0?null:n,e=e(),t.memoizedState=[e,n],e},useReducer:function(e,n,t){var r=An();return n=t!==void 0?t(n):n,r.memoizedState=r.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},r.queue=e,e=e.dispatch=Zp.bind(null,ye,e),[r.memoizedState,e]},useRef:function(e){var n=An();return e={current:e},n.memoizedState=e},useState:Tu,useDebugValue:us,useDeferredValue:function(e){return An().memoizedState=e},useTransition:function(){var e=Tu(!1),n=e[0];return e=Xp.bind(null,e[1]),An().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,t){var r=ye,i=An();if(he){if(t===void 0)throw Error(M(407));t=t()}else{if(t=n(),Le===null)throw Error(M(349));It&30||Sd(r,n,t)}i.memoizedState=t;var a={value:t,getSnapshot:n};return i.queue=a,_u(wd.bind(null,r,a,e),[e]),r.flags|=2048,si(9,Dd.bind(null,r,a,t,n),void 0,null),t},useId:function(){var e=An(),n=Le.identifierPrefix;if(he){var t=On,r=Rn;t=(r&~(1<<32-En(r)-1)).toString(32)+t,n=":"+n+"R"+t,t=oi++,0<t&&(n+="H"+t.toString(32)),n+=":"}else t=Qp++,n=":"+n+"r"+t.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},nm={readContext:fn,useCallback:Md,useContext:fn,useEffect:ss,useImperativeHandle:Nd,useInsertionEffect:Id,useLayoutEffect:Ld,useMemo:Pd,useReducer:yo,useRef:bd,useState:function(){return yo(li)},useDebugValue:us,useDeferredValue:function(e){var n=gn();return Rd(n,Ae.memoizedState,e)},useTransition:function(){var e=yo(li)[0],n=gn().memoizedState;return[e,n]},useMutableSource:_d,useSyncExternalStore:kd,useId:Od,unstable_isNewReconciler:!1},tm={readContext:fn,useCallback:Md,useContext:fn,useEffect:ss,useImperativeHandle:Nd,useInsertionEffect:Id,useLayoutEffect:Ld,useMemo:Pd,useReducer:Eo,useRef:bd,useState:function(){return Eo(li)},useDebugValue:us,useDeferredValue:function(e){var n=gn();return Ae===null?n.memoizedState=e:Rd(n,Ae.memoizedState,e)},useTransition:function(){var e=Eo(li)[0],n=gn().memoizedState;return[e,n]},useMutableSource:_d,useSyncExternalStore:kd,useId:Od,unstable_isNewReconciler:!1};function cr(e,n){try{var t="",r=n;do t+=Lg(r),r=r.return;while(r);var i=t}catch(a){i=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:n,stack:i,digest:null}}function To(e,n,t){return{value:e,source:null,stack:t??null,digest:n??null}}function fl(e,n){try{console.error(n.value)}catch(t){setTimeout(function(){throw t})}}var rm=typeof WeakMap=="function"?WeakMap:Map;function Gd(e,n,t){t=Fn(-1,t),t.tag=3,t.payload={element:null};var r=n.value;return t.callback=function(){ya||(ya=!0,kl=r),fl(e,n)},t}function jd(e,n,t){t=Fn(-1,t),t.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var i=n.value;t.payload=function(){return r(i)},t.callback=function(){fl(e,n)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(t.callback=function(){fl(e,n),typeof r!="function"&&(it===null?it=new Set([this]):it.add(this));var o=n.stack;this.componentDidCatch(n.value,{componentStack:o!==null?o:""})}),t}function ku(e,n,t){var r=e.pingCache;if(r===null){r=e.pingCache=new rm;var i=new Set;r.set(n,i)}else i=r.get(n),i===void 0&&(i=new Set,r.set(n,i));i.has(t)||(i.add(t),e=vm.bind(null,e,n,t),n.then(e,e))}function Su(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function Du(e,n,t,r,i){return e.mode&1?(e.flags|=65536,e.lanes=i,e):(e===n?e.flags|=65536:(e.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(n=Fn(-1,1),n.tag=2,rt(t,n,1))),t.lanes|=1),e)}var im=Hn.ReactCurrentOwner,Ke=!1;function je(e,n,t,r){n.child=e===null?Ed(n,null,t,r):sr(n,e.child,t,r)}function wu(e,n,t,r,i){t=t.render;var a=n.ref;return rr(n,i),r=os(e,n,t,r,a,i),t=ls(),e!==null&&!Ke?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~i,zn(e,n,i)):(he&&t&&Kl(n),n.flags|=1,je(e,n,r,i),n.child)}function Au(e,n,t,r,i){if(e===null){var a=t.type;return typeof a=="function"&&!vs(a)&&a.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(n.tag=15,n.type=a,zd(e,n,a,r,i)):(e=Xi(t.type,null,r,n,n.mode,i),e.ref=n.ref,e.return=n,n.child=e)}if(a=e.child,!(e.lanes&i)){var o=a.memoizedProps;if(t=t.compare,t=t!==null?t:ei,t(o,r)&&e.ref===n.ref)return zn(e,n,i)}return n.flags|=1,e=ot(a,r),e.ref=n.ref,e.return=n,n.child=e}function zd(e,n,t,r,i){if(e!==null){var a=e.memoizedProps;if(ei(a,r)&&e.ref===n.ref)if(Ke=!1,n.pendingProps=r=a,(e.lanes&i)!==0)e.flags&131072&&(Ke=!0);else return n.lanes=e.lanes,zn(e,n,i)}return gl(e,n,t,r,i)}function Hd(e,n,t){var r=n.pendingProps,i=r.children,a=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(n.mode&1))n.memoizedState={baseLanes:0,cachePool:null,transitions:null},ue(Qt,en),en|=t;else{if(!(t&1073741824))return e=a!==null?a.baseLanes|t:t,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,ue(Qt,en),en|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=a!==null?a.baseLanes:t,ue(Qt,en),en|=r}else a!==null?(r=a.baseLanes|t,n.memoizedState=null):r=t,ue(Qt,en),en|=r;return je(e,n,i,t),n.child}function Bd(e,n){var t=n.ref;(e===null&&t!==null||e!==null&&e.ref!==t)&&(n.flags|=512,n.flags|=2097152)}function gl(e,n,t,r,i){var a=Qe(t)?xt:Fe.current;return a=or(n,a),rr(n,i),t=os(e,n,t,r,a,i),r=ls(),e!==null&&!Ke?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~i,zn(e,n,i)):(he&&r&&Kl(n),n.flags|=1,je(e,n,t,i),n.child)}function xu(e,n,t,r,i){if(Qe(t)){var a=!0;sa(n)}else a=!1;if(rr(n,i),n.stateNode===null)Ki(e,n),vd(n,t,r),dl(n,t,r,i),r=!0;else if(e===null){var o=n.stateNode,s=n.memoizedProps;o.props=s;var u=o.context,c=t.contextType;typeof c=="object"&&c!==null?c=fn(c):(c=Qe(t)?xt:Fe.current,c=or(n,c));var g=t.getDerivedStateFromProps,m=typeof g=="function"||typeof o.getSnapshotBeforeUpdate=="function";m||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(s!==r||u!==c)&&yu(n,o,r,c),Kn=!1;var h=n.memoizedState;o.state=h,ga(n,r,o,i),u=n.memoizedState,s!==r||h!==u||Je.current||Kn?(typeof g=="function"&&(cl(n,t,g,r),u=n.memoizedState),(s=Kn||vu(n,t,s,r,h,u,c))?(m||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(n.flags|=4194308)):(typeof o.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=u),o.props=r,o.state=u,o.context=c,r=s):(typeof o.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{o=n.stateNode,md(e,n),s=n.memoizedProps,c=n.type===n.elementType?s:hn(n.type,s),o.props=c,m=n.pendingProps,h=o.context,u=t.contextType,typeof u=="object"&&u!==null?u=fn(u):(u=Qe(t)?xt:Fe.current,u=or(n,u));var E=t.getDerivedStateFromProps;(g=typeof E=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(s!==m||h!==u)&&yu(n,o,r,u),Kn=!1,h=n.memoizedState,o.state=h,ga(n,r,o,i);var k=n.memoizedState;s!==m||h!==k||Je.current||Kn?(typeof E=="function"&&(cl(n,t,E,r),k=n.memoizedState),(c=Kn||vu(n,t,c,r,h,k,u)||!1)?(g||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,k,u),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,k,u)),typeof o.componentDidUpdate=="function"&&(n.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof o.componentDidUpdate!="function"||s===e.memoizedProps&&h===e.memoizedState||(n.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&h===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=k),o.props=r,o.state=k,o.context=u,r=c):(typeof o.componentDidUpdate!="function"||s===e.memoizedProps&&h===e.memoizedState||(n.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&h===e.memoizedState||(n.flags|=1024),r=!1)}return pl(e,n,t,r,a,i)}function pl(e,n,t,r,i,a){Bd(e,n);var o=(n.flags&128)!==0;if(!r&&!o)return i&&fu(n,t,!1),zn(e,n,a);r=n.stateNode,im.current=n;var s=o&&typeof t.getDerivedStateFromError!="function"?null:r.render();return n.flags|=1,e!==null&&o?(n.child=sr(n,e.child,null,a),n.child=sr(n,null,s,a)):je(e,n,s,a),n.memoizedState=r.state,i&&fu(n,t,!0),n.child}function Vd(e){var n=e.stateNode;n.pendingContext?du(e,n.pendingContext,n.pendingContext!==n.context):n.context&&du(e,n.context,!1),ts(e,n.containerInfo)}function bu(e,n,t,r,i){return lr(),Ql(i),n.flags|=256,je(e,n,t,r),n.child}var ml={dehydrated:null,treeContext:null,retryLane:0};function hl(e){return{baseLanes:e,cachePool:null,transitions:null}}function Wd(e,n,t){var r=n.pendingProps,i=ve.current,a=!1,o=(n.flags&128)!==0,s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:(i&2)!==0),s?(a=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),ue(ve,i&1),e===null)return sl(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(n.mode&1?e.data==="$!"?n.lanes=8:n.lanes=1073741824:n.lanes=1,null):(o=r.children,e=r.fallback,a?(r=n.mode,a=n.child,o={mode:"hidden",children:o},!(r&1)&&a!==null?(a.childLanes=0,a.pendingProps=o):a=Ua(o,r,0,null),e=wt(e,r,t,null),a.return=n,e.return=n,a.sibling=e,n.child=a,n.child.memoizedState=hl(t),n.memoizedState=ml,e):cs(n,o));if(i=e.memoizedState,i!==null&&(s=i.dehydrated,s!==null))return am(e,n,o,r,s,i,t);if(a){a=r.fallback,o=n.mode,i=e.child,s=i.sibling;var u={mode:"hidden",children:r.children};return!(o&1)&&n.child!==i?(r=n.child,r.childLanes=0,r.pendingProps=u,n.deletions=null):(r=ot(i,u),r.subtreeFlags=i.subtreeFlags&14680064),s!==null?a=ot(s,a):(a=wt(a,o,t,null),a.flags|=2),a.return=n,r.return=n,r.sibling=a,n.child=r,r=a,a=n.child,o=e.child.memoizedState,o=o===null?hl(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},a.memoizedState=o,a.childLanes=e.childLanes&~t,n.memoizedState=ml,r}return a=e.child,e=a.sibling,r=ot(a,{mode:"visible",children:r.children}),!(n.mode&1)&&(r.lanes=t),r.return=n,r.sibling=null,e!==null&&(t=n.deletions,t===null?(n.deletions=[e],n.flags|=16):t.push(e)),n.child=r,n.memoizedState=null,r}function cs(e,n){return n=Ua({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function Pi(e,n,t,r){return r!==null&&Ql(r),sr(n,e.child,null,t),e=cs(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function am(e,n,t,r,i,a,o){if(t)return n.flags&256?(n.flags&=-257,r=To(Error(M(422))),Pi(e,n,o,r)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(a=r.fallback,i=n.mode,r=Ua({mode:"visible",children:r.children},i,0,null),a=wt(a,i,o,null),a.flags|=2,r.return=n,a.return=n,r.sibling=a,n.child=r,n.mode&1&&sr(n,e.child,null,o),n.child.memoizedState=hl(o),n.memoizedState=ml,a);if(!(n.mode&1))return Pi(e,n,o,null);if(i.data==="$!"){if(r=i.nextSibling&&i.nextSibling.dataset,r)var s=r.dgst;return r=s,a=Error(M(419)),r=To(a,r,void 0),Pi(e,n,o,r)}if(s=(o&e.childLanes)!==0,Ke||s){if(r=Le,r!==null){switch(o&-o){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=i&(r.suspendedLanes|o)?0:i,i!==0&&i!==a.retryLane&&(a.retryLane=i,jn(e,i),Tn(r,e,i,-1))}return hs(),r=To(Error(M(421))),Pi(e,n,o,r)}return i.data==="$?"?(n.flags|=128,n.child=e.child,n=ym.bind(null,e),i._reactRetry=n,null):(e=a.treeContext,tn=tt(i.nextSibling),rn=n,he=!0,yn=null,e!==null&&(sn[un++]=Rn,sn[un++]=On,sn[un++]=bt,Rn=e.id,On=e.overflow,bt=n),n=cs(n,r.children),n.flags|=4096,n)}function Iu(e,n,t){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),ul(e.return,n,t)}function _o(e,n,t,r,i){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:t,tailMode:i}:(a.isBackwards=n,a.rendering=null,a.renderingStartTime=0,a.last=r,a.tail=t,a.tailMode=i)}function Yd(e,n,t){var r=n.pendingProps,i=r.revealOrder,a=r.tail;if(je(e,n,r.children,t),r=ve.current,r&2)r=r&1|2,n.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Iu(e,t,n);else if(e.tag===19)Iu(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(ue(ve,r),!(n.mode&1))n.memoizedState=null;else switch(i){case"forwards":for(t=n.child,i=null;t!==null;)e=t.alternate,e!==null&&pa(e)===null&&(i=t),t=t.sibling;t=i,t===null?(i=n.child,n.child=null):(i=t.sibling,t.sibling=null),_o(n,!1,i,t,a);break;case"backwards":for(t=null,i=n.child,n.child=null;i!==null;){if(e=i.alternate,e!==null&&pa(e)===null){n.child=i;break}e=i.sibling,i.sibling=t,t=i,i=e}_o(n,!0,t,null,a);break;case"together":_o(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function Ki(e,n){!(n.mode&1)&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function zn(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),Lt|=n.lanes,!(t&n.childLanes))return null;if(e!==null&&n.child!==e.child)throw Error(M(153));if(n.child!==null){for(e=n.child,t=ot(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=ot(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function om(e,n,t){switch(n.tag){case 3:Vd(n),lr();break;case 5:Td(n);break;case 1:Qe(n.type)&&sa(n);break;case 4:ts(n,n.stateNode.containerInfo);break;case 10:var r=n.type._context,i=n.memoizedProps.value;ue(da,r._currentValue),r._currentValue=i;break;case 13:if(r=n.memoizedState,r!==null)return r.dehydrated!==null?(ue(ve,ve.current&1),n.flags|=128,null):t&n.child.childLanes?Wd(e,n,t):(ue(ve,ve.current&1),e=zn(e,n,t),e!==null?e.sibling:null);ue(ve,ve.current&1);break;case 19:if(r=(t&n.childLanes)!==0,e.flags&128){if(r)return Yd(e,n,t);n.flags|=128}if(i=n.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),ue(ve,ve.current),r)break;return null;case 22:case 23:return n.lanes=0,Hd(e,n,t)}return zn(e,n,t)}var Kd,vl,Jd,Qd;Kd=function(e,n){for(var t=n.child;t!==null;){if(t.tag===5||t.tag===6)e.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break;for(;t.sibling===null;){if(t.return===null||t.return===n)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};vl=function(){};Jd=function(e,n,t,r){var i=e.memoizedProps;if(i!==r){e=n.stateNode,St(Ln.current);var a=null;switch(t){case"input":i=$o(e,i),r=$o(e,r),a=[];break;case"select":i=Ee({},i,{value:void 0}),r=Ee({},r,{value:void 0}),a=[];break;case"textarea":i=zo(e,i),r=zo(e,r),a=[];break;default:typeof i.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=oa)}Bo(t,r);var o;t=null;for(c in i)if(!r.hasOwnProperty(c)&&i.hasOwnProperty(c)&&i[c]!=null)if(c==="style"){var s=i[c];for(o in s)s.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Yr.hasOwnProperty(c)?a||(a=[]):(a=a||[]).push(c,null));for(c in r){var u=r[c];if(s=i!=null?i[c]:void 0,r.hasOwnProperty(c)&&u!==s&&(u!=null||s!=null))if(c==="style")if(s){for(o in s)!s.hasOwnProperty(o)||u&&u.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in u)u.hasOwnProperty(o)&&s[o]!==u[o]&&(t||(t={}),t[o]=u[o])}else t||(a||(a=[]),a.push(c,t)),t=u;else c==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,s=s?s.__html:void 0,u!=null&&s!==u&&(a=a||[]).push(c,u)):c==="children"?typeof u!="string"&&typeof u!="number"||(a=a||[]).push(c,""+u):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Yr.hasOwnProperty(c)?(u!=null&&c==="onScroll"&&fe("scroll",e),a||s===u||(a=[])):(a=a||[]).push(c,u))}t&&(a=a||[]).push("style",t);var c=a;(n.updateQueue=c)&&(n.flags|=4)}};Qd=function(e,n,t,r){t!==r&&(n.flags|=4)};function xr(e,n){if(!he)switch(e.tailMode){case"hidden":n=e.tail;for(var t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null;break;case"collapsed":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Oe(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,r=0;if(n)for(var i=e.child;i!==null;)t|=i.lanes|i.childLanes,r|=i.subtreeFlags&14680064,r|=i.flags&14680064,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)t|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=t,n}function lm(e,n,t){var r=n.pendingProps;switch(Jl(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Oe(n),null;case 1:return Qe(n.type)&&la(),Oe(n),null;case 3:return r=n.stateNode,ur(),ge(Je),ge(Fe),is(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Ni(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&!(n.flags&256)||(n.flags|=1024,yn!==null&&(wl(yn),yn=null))),vl(e,n),Oe(n),null;case 5:rs(n);var i=St(ai.current);if(t=n.type,e!==null&&n.stateNode!=null)Jd(e,n,t,r,i),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!r){if(n.stateNode===null)throw Error(M(166));return Oe(n),null}if(e=St(Ln.current),Ni(n)){r=n.stateNode,t=n.type;var a=n.memoizedProps;switch(r[bn]=n,r[ri]=a,e=(n.mode&1)!==0,t){case"dialog":fe("cancel",r),fe("close",r);break;case"iframe":case"object":case"embed":fe("load",r);break;case"video":case"audio":for(i=0;i<Nr.length;i++)fe(Nr[i],r);break;case"source":fe("error",r);break;case"img":case"image":case"link":fe("error",r),fe("load",r);break;case"details":fe("toggle",r);break;case"input":Fs(r,a),fe("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!a.multiple},fe("invalid",r);break;case"textarea":Gs(r,a),fe("invalid",r)}Bo(t,a),i=null;for(var o in a)if(a.hasOwnProperty(o)){var s=a[o];o==="children"?typeof s=="string"?r.textContent!==s&&(a.suppressHydrationWarning!==!0&&Ci(r.textContent,s,e),i=["children",s]):typeof s=="number"&&r.textContent!==""+s&&(a.suppressHydrationWarning!==!0&&Ci(r.textContent,s,e),i=["children",""+s]):Yr.hasOwnProperty(o)&&s!=null&&o==="onScroll"&&fe("scroll",r)}switch(t){case"input":Si(r),$s(r,a,!0);break;case"textarea":Si(r),js(r);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(r.onclick=oa)}r=i,n.updateQueue=r,r!==null&&(n.flags|=4)}else{o=i.nodeType===9?i:i.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Sc(t)),e==="http://www.w3.org/1999/xhtml"?t==="script"?(e=o.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=o.createElement(t,{is:r.is}):(e=o.createElement(t),t==="select"&&(o=e,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):e=o.createElementNS(e,t),e[bn]=n,e[ri]=r,Kd(e,n,!1,!1),n.stateNode=e;e:{switch(o=Vo(t,r),t){case"dialog":fe("cancel",e),fe("close",e),i=r;break;case"iframe":case"object":case"embed":fe("load",e),i=r;break;case"video":case"audio":for(i=0;i<Nr.length;i++)fe(Nr[i],e);i=r;break;case"source":fe("error",e),i=r;break;case"img":case"image":case"link":fe("error",e),fe("load",e),i=r;break;case"details":fe("toggle",e),i=r;break;case"input":Fs(e,r),i=$o(e,r),fe("invalid",e);break;case"option":i=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},i=Ee({},r,{value:void 0}),fe("invalid",e);break;case"textarea":Gs(e,r),i=zo(e,r),fe("invalid",e);break;default:i=r}Bo(t,i),s=i;for(a in s)if(s.hasOwnProperty(a)){var u=s[a];a==="style"?Ac(e,u):a==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,u!=null&&Dc(e,u)):a==="children"?typeof u=="string"?(t!=="textarea"||u!=="")&&Kr(e,u):typeof u=="number"&&Kr(e,""+u):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(Yr.hasOwnProperty(a)?u!=null&&a==="onScroll"&&fe("scroll",e):u!=null&&Pl(e,a,u,o))}switch(t){case"input":Si(e),$s(e,r,!1);break;case"textarea":Si(e),js(e);break;case"option":r.value!=null&&e.setAttribute("value",""+st(r.value));break;case"select":e.multiple=!!r.multiple,a=r.value,a!=null?qt(e,!!r.multiple,a,!1):r.defaultValue!=null&&qt(e,!!r.multiple,r.defaultValue,!0);break;default:typeof i.onClick=="function"&&(e.onclick=oa)}switch(t){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return Oe(n),null;case 6:if(e&&n.stateNode!=null)Qd(e,n,e.memoizedProps,r);else{if(typeof r!="string"&&n.stateNode===null)throw Error(M(166));if(t=St(ai.current),St(Ln.current),Ni(n)){if(r=n.stateNode,t=n.memoizedProps,r[bn]=n,(a=r.nodeValue!==t)&&(e=rn,e!==null))switch(e.tag){case 3:Ci(r.nodeValue,t,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Ci(r.nodeValue,t,(e.mode&1)!==0)}a&&(n.flags|=4)}else r=(t.nodeType===9?t:t.ownerDocument).createTextNode(r),r[bn]=n,n.stateNode=r}return Oe(n),null;case 13:if(ge(ve),r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(he&&tn!==null&&n.mode&1&&!(n.flags&128))gd(),lr(),n.flags|=98560,a=!1;else if(a=Ni(n),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(M(318));if(a=n.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(M(317));a[bn]=n}else lr(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;Oe(n),a=!1}else yn!==null&&(wl(yn),yn=null),a=!0;if(!a)return n.flags&65536?n:null}return n.flags&128?(n.lanes=t,n):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(n.child.flags|=8192,n.mode&1&&(e===null||ve.current&1?xe===0&&(xe=3):hs())),n.updateQueue!==null&&(n.flags|=4),Oe(n),null);case 4:return ur(),vl(e,n),e===null&&ni(n.stateNode.containerInfo),Oe(n),null;case 10:return ql(n.type._context),Oe(n),null;case 17:return Qe(n.type)&&la(),Oe(n),null;case 19:if(ge(ve),a=n.memoizedState,a===null)return Oe(n),null;if(r=(n.flags&128)!==0,o=a.rendering,o===null)if(r)xr(a,!1);else{if(xe!==0||e!==null&&e.flags&128)for(e=n.child;e!==null;){if(o=pa(e),o!==null){for(n.flags|=128,xr(a,!1),r=o.updateQueue,r!==null&&(n.updateQueue=r,n.flags|=4),n.subtreeFlags=0,r=t,t=n.child;t!==null;)a=t,e=r,a.flags&=14680066,o=a.alternate,o===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=o.childLanes,a.lanes=o.lanes,a.child=o.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=o.memoizedProps,a.memoizedState=o.memoizedState,a.updateQueue=o.updateQueue,a.type=o.type,e=o.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t=t.sibling;return ue(ve,ve.current&1|2),n.child}e=e.sibling}a.tail!==null&&ke()>dr&&(n.flags|=128,r=!0,xr(a,!1),n.lanes=4194304)}else{if(!r)if(e=pa(o),e!==null){if(n.flags|=128,r=!0,t=e.updateQueue,t!==null&&(n.updateQueue=t,n.flags|=4),xr(a,!0),a.tail===null&&a.tailMode==="hidden"&&!o.alternate&&!he)return Oe(n),null}else 2*ke()-a.renderingStartTime>dr&&t!==1073741824&&(n.flags|=128,r=!0,xr(a,!1),n.lanes=4194304);a.isBackwards?(o.sibling=n.child,n.child=o):(t=a.last,t!==null?t.sibling=o:n.child=o,a.last=o)}return a.tail!==null?(n=a.tail,a.rendering=n,a.tail=n.sibling,a.renderingStartTime=ke(),n.sibling=null,t=ve.current,ue(ve,r?t&1|2:t&1),n):(Oe(n),null);case 22:case 23:return ms(),r=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(n.flags|=8192),r&&n.mode&1?en&1073741824&&(Oe(n),n.subtreeFlags&6&&(n.flags|=8192)):Oe(n),null;case 24:return null;case 25:return null}throw Error(M(156,n.tag))}function sm(e,n){switch(Jl(n),n.tag){case 1:return Qe(n.type)&&la(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return ur(),ge(Je),ge(Fe),is(),e=n.flags,e&65536&&!(e&128)?(n.flags=e&-65537|128,n):null;case 5:return rs(n),null;case 13:if(ge(ve),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(M(340));lr()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return ge(ve),null;case 4:return ur(),null;case 10:return ql(n.type._context),null;case 22:case 23:return ms(),null;case 24:return null;default:return null}}var Ri=!1,Ue=!1,um=typeof WeakSet=="function"?WeakSet:Set,z=null;function Jt(e,n){var t=e.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(r){Te(e,n,r)}else t.current=null}function yl(e,n,t){try{t()}catch(r){Te(e,n,r)}}var Lu=!1;function cm(e,n){if(nl=ra,e=ed(),Yl(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var r=t.getSelection&&t.getSelection();if(r&&r.rangeCount!==0){t=r.anchorNode;var i=r.anchorOffset,a=r.focusNode;r=r.focusOffset;try{t.nodeType,a.nodeType}catch{t=null;break e}var o=0,s=-1,u=-1,c=0,g=0,m=e,h=null;n:for(;;){for(var E;m!==t||i!==0&&m.nodeType!==3||(s=o+i),m!==a||r!==0&&m.nodeType!==3||(u=o+r),m.nodeType===3&&(o+=m.nodeValue.length),(E=m.firstChild)!==null;)h=m,m=E;for(;;){if(m===e)break n;if(h===t&&++c===i&&(s=o),h===a&&++g===r&&(u=o),(E=m.nextSibling)!==null)break;m=h,h=m.parentNode}m=E}t=s===-1||u===-1?null:{start:s,end:u}}else t=null}t=t||{start:0,end:0}}else t=null;for(tl={focusedElem:e,selectionRange:t},ra=!1,z=n;z!==null;)if(n=z,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,z=e;else for(;z!==null;){n=z;try{var k=n.alternate;if(n.flags&1024)switch(n.tag){case 0:case 11:case 15:break;case 1:if(k!==null){var b=k.memoizedProps,F=k.memoizedState,v=n.stateNode,p=v.getSnapshotBeforeUpdate(n.elementType===n.type?b:hn(n.type,b),F);v.__reactInternalSnapshotBeforeUpdate=p}break;case 3:var y=n.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(M(163))}}catch(w){Te(n,n.return,w)}if(e=n.sibling,e!==null){e.return=n.return,z=e;break}z=n.return}return k=Lu,Lu=!1,k}function jr(e,n,t){var r=n.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var i=r=r.next;do{if((i.tag&e)===e){var a=i.destroy;i.destroy=void 0,a!==void 0&&yl(n,t,a)}i=i.next}while(i!==r)}}function Ra(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var t=n=n.next;do{if((t.tag&e)===e){var r=t.create;t.destroy=r()}t=t.next}while(t!==n)}}function El(e){var n=e.ref;if(n!==null){var t=e.stateNode;switch(e.tag){case 5:e=t;break;default:e=t}typeof n=="function"?n(e):n.current=e}}function Xd(e){var n=e.alternate;n!==null&&(e.alternate=null,Xd(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[bn],delete n[ri],delete n[al],delete n[Wp],delete n[Yp])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Zd(e){return e.tag===5||e.tag===3||e.tag===4}function Cu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Zd(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Tl(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.nodeType===8?t.parentNode.insertBefore(e,n):t.insertBefore(e,n):(t.nodeType===8?(n=t.parentNode,n.insertBefore(e,t)):(n=t,n.appendChild(e)),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=oa));else if(r!==4&&(e=e.child,e!==null))for(Tl(e,n,t),e=e.sibling;e!==null;)Tl(e,n,t),e=e.sibling}function _l(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.insertBefore(e,n):t.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(_l(e,n,t),e=e.sibling;e!==null;)_l(e,n,t),e=e.sibling}var Ce=null,vn=!1;function Wn(e,n,t){for(t=t.child;t!==null;)qd(e,n,t),t=t.sibling}function qd(e,n,t){if(In&&typeof In.onCommitFiberUnmount=="function")try{In.onCommitFiberUnmount(xa,t)}catch{}switch(t.tag){case 5:Ue||Jt(t,n);case 6:var r=Ce,i=vn;Ce=null,Wn(e,n,t),Ce=r,vn=i,Ce!==null&&(vn?(e=Ce,t=t.stateNode,e.nodeType===8?e.parentNode.removeChild(t):e.removeChild(t)):Ce.removeChild(t.stateNode));break;case 18:Ce!==null&&(vn?(e=Ce,t=t.stateNode,e.nodeType===8?po(e.parentNode,t):e.nodeType===1&&po(e,t),Zr(e)):po(Ce,t.stateNode));break;case 4:r=Ce,i=vn,Ce=t.stateNode.containerInfo,vn=!0,Wn(e,n,t),Ce=r,vn=i;break;case 0:case 11:case 14:case 15:if(!Ue&&(r=t.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){i=r=r.next;do{var a=i,o=a.destroy;a=a.tag,o!==void 0&&(a&2||a&4)&&yl(t,n,o),i=i.next}while(i!==r)}Wn(e,n,t);break;case 1:if(!Ue&&(Jt(t,n),r=t.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=t.memoizedProps,r.state=t.memoizedState,r.componentWillUnmount()}catch(s){Te(t,n,s)}Wn(e,n,t);break;case 21:Wn(e,n,t);break;case 22:t.mode&1?(Ue=(r=Ue)||t.memoizedState!==null,Wn(e,n,t),Ue=r):Wn(e,n,t);break;default:Wn(e,n,t)}}function Nu(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var t=e.stateNode;t===null&&(t=e.stateNode=new um),n.forEach(function(r){var i=Em.bind(null,e,r);t.has(r)||(t.add(r),r.then(i,i))})}}function mn(e,n){var t=n.deletions;if(t!==null)for(var r=0;r<t.length;r++){var i=t[r];try{var a=e,o=n,s=o;e:for(;s!==null;){switch(s.tag){case 5:Ce=s.stateNode,vn=!1;break e;case 3:Ce=s.stateNode.containerInfo,vn=!0;break e;case 4:Ce=s.stateNode.containerInfo,vn=!0;break e}s=s.return}if(Ce===null)throw Error(M(160));qd(a,o,i),Ce=null,vn=!1;var u=i.alternate;u!==null&&(u.return=null),i.return=null}catch(c){Te(i,n,c)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)ef(n,e),n=n.sibling}function ef(e,n){var t=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(mn(n,e),wn(e),r&4){try{jr(3,e,e.return),Ra(3,e)}catch(b){Te(e,e.return,b)}try{jr(5,e,e.return)}catch(b){Te(e,e.return,b)}}break;case 1:mn(n,e),wn(e),r&512&&t!==null&&Jt(t,t.return);break;case 5:if(mn(n,e),wn(e),r&512&&t!==null&&Jt(t,t.return),e.flags&32){var i=e.stateNode;try{Kr(i,"")}catch(b){Te(e,e.return,b)}}if(r&4&&(i=e.stateNode,i!=null)){var a=e.memoizedProps,o=t!==null?t.memoizedProps:a,s=e.type,u=e.updateQueue;if(e.updateQueue=null,u!==null)try{s==="input"&&a.type==="radio"&&a.name!=null&&_c(i,a),Vo(s,o);var c=Vo(s,a);for(o=0;o<u.length;o+=2){var g=u[o],m=u[o+1];g==="style"?Ac(i,m):g==="dangerouslySetInnerHTML"?Dc(i,m):g==="children"?Kr(i,m):Pl(i,g,m,c)}switch(s){case"input":Go(i,a);break;case"textarea":kc(i,a);break;case"select":var h=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!a.multiple;var E=a.value;E!=null?qt(i,!!a.multiple,E,!1):h!==!!a.multiple&&(a.defaultValue!=null?qt(i,!!a.multiple,a.defaultValue,!0):qt(i,!!a.multiple,a.multiple?[]:"",!1))}i[ri]=a}catch(b){Te(e,e.return,b)}}break;case 6:if(mn(n,e),wn(e),r&4){if(e.stateNode===null)throw Error(M(162));i=e.stateNode,a=e.memoizedProps;try{i.nodeValue=a}catch(b){Te(e,e.return,b)}}break;case 3:if(mn(n,e),wn(e),r&4&&t!==null&&t.memoizedState.isDehydrated)try{Zr(n.containerInfo)}catch(b){Te(e,e.return,b)}break;case 4:mn(n,e),wn(e);break;case 13:mn(n,e),wn(e),i=e.child,i.flags&8192&&(a=i.memoizedState!==null,i.stateNode.isHidden=a,!a||i.alternate!==null&&i.alternate.memoizedState!==null||(gs=ke())),r&4&&Nu(e);break;case 22:if(g=t!==null&&t.memoizedState!==null,e.mode&1?(Ue=(c=Ue)||g,mn(n,e),Ue=c):mn(n,e),wn(e),r&8192){if(c=e.memoizedState!==null,(e.stateNode.isHidden=c)&&!g&&e.mode&1)for(z=e,g=e.child;g!==null;){for(m=z=g;z!==null;){switch(h=z,E=h.child,h.tag){case 0:case 11:case 14:case 15:jr(4,h,h.return);break;case 1:Jt(h,h.return);var k=h.stateNode;if(typeof k.componentWillUnmount=="function"){r=h,t=h.return;try{n=r,k.props=n.memoizedProps,k.state=n.memoizedState,k.componentWillUnmount()}catch(b){Te(r,t,b)}}break;case 5:Jt(h,h.return);break;case 22:if(h.memoizedState!==null){Pu(m);continue}}E!==null?(E.return=h,z=E):Pu(m)}g=g.sibling}e:for(g=null,m=e;;){if(m.tag===5){if(g===null){g=m;try{i=m.stateNode,c?(a=i.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(s=m.stateNode,u=m.memoizedProps.style,o=u!=null&&u.hasOwnProperty("display")?u.display:null,s.style.display=wc("display",o))}catch(b){Te(e,e.return,b)}}}else if(m.tag===6){if(g===null)try{m.stateNode.nodeValue=c?"":m.memoizedProps}catch(b){Te(e,e.return,b)}}else if((m.tag!==22&&m.tag!==23||m.memoizedState===null||m===e)&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===e)break e;for(;m.sibling===null;){if(m.return===null||m.return===e)break e;g===m&&(g=null),m=m.return}g===m&&(g=null),m.sibling.return=m.return,m=m.sibling}}break;case 19:mn(n,e),wn(e),r&4&&Nu(e);break;case 21:break;default:mn(n,e),wn(e)}}function wn(e){var n=e.flags;if(n&2){try{e:{for(var t=e.return;t!==null;){if(Zd(t)){var r=t;break e}t=t.return}throw Error(M(160))}switch(r.tag){case 5:var i=r.stateNode;r.flags&32&&(Kr(i,""),r.flags&=-33);var a=Cu(e);_l(e,a,i);break;case 3:case 4:var o=r.stateNode.containerInfo,s=Cu(e);Tl(e,s,o);break;default:throw Error(M(161))}}catch(u){Te(e,e.return,u)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function dm(e,n,t){z=e,nf(e)}function nf(e,n,t){for(var r=(e.mode&1)!==0;z!==null;){var i=z,a=i.child;if(i.tag===22&&r){var o=i.memoizedState!==null||Ri;if(!o){var s=i.alternate,u=s!==null&&s.memoizedState!==null||Ue;s=Ri;var c=Ue;if(Ri=o,(Ue=u)&&!c)for(z=i;z!==null;)o=z,u=o.child,o.tag===22&&o.memoizedState!==null?Ru(i):u!==null?(u.return=o,z=u):Ru(i);for(;a!==null;)z=a,nf(a),a=a.sibling;z=i,Ri=s,Ue=c}Mu(e)}else i.subtreeFlags&8772&&a!==null?(a.return=i,z=a):Mu(e)}}function Mu(e){for(;z!==null;){var n=z;if(n.flags&8772){var t=n.alternate;try{if(n.flags&8772)switch(n.tag){case 0:case 11:case 15:Ue||Ra(5,n);break;case 1:var r=n.stateNode;if(n.flags&4&&!Ue)if(t===null)r.componentDidMount();else{var i=n.elementType===n.type?t.memoizedProps:hn(n.type,t.memoizedProps);r.componentDidUpdate(i,t.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var a=n.updateQueue;a!==null&&hu(n,a,r);break;case 3:var o=n.updateQueue;if(o!==null){if(t=null,n.child!==null)switch(n.child.tag){case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}hu(n,o,t)}break;case 5:var s=n.stateNode;if(t===null&&n.flags&4){t=s;var u=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":u.autoFocus&&t.focus();break;case"img":u.src&&(t.src=u.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var c=n.alternate;if(c!==null){var g=c.memoizedState;if(g!==null){var m=g.dehydrated;m!==null&&Zr(m)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(M(163))}Ue||n.flags&512&&El(n)}catch(h){Te(n,n.return,h)}}if(n===e){z=null;break}if(t=n.sibling,t!==null){t.return=n.return,z=t;break}z=n.return}}function Pu(e){for(;z!==null;){var n=z;if(n===e){z=null;break}var t=n.sibling;if(t!==null){t.return=n.return,z=t;break}z=n.return}}function Ru(e){for(;z!==null;){var n=z;try{switch(n.tag){case 0:case 11:case 15:var t=n.return;try{Ra(4,n)}catch(u){Te(n,t,u)}break;case 1:var r=n.stateNode;if(typeof r.componentDidMount=="function"){var i=n.return;try{r.componentDidMount()}catch(u){Te(n,i,u)}}var a=n.return;try{El(n)}catch(u){Te(n,a,u)}break;case 5:var o=n.return;try{El(n)}catch(u){Te(n,o,u)}}}catch(u){Te(n,n.return,u)}if(n===e){z=null;break}var s=n.sibling;if(s!==null){s.return=n.return,z=s;break}z=n.return}}var fm=Math.ceil,va=Hn.ReactCurrentDispatcher,ds=Hn.ReactCurrentOwner,dn=Hn.ReactCurrentBatchConfig,re=0,Le=null,Se=null,Ne=0,en=0,Qt=dt(0),xe=0,ui=null,Lt=0,Oa=0,fs=0,zr=null,Ye=null,gs=0,dr=1/0,Mn=null,ya=!1,kl=null,it=null,Oi=!1,Zn=null,Ea=0,Hr=0,Sl=null,Ji=-1,Qi=0;function He(){return re&6?ke():Ji!==-1?Ji:Ji=ke()}function at(e){return e.mode&1?re&2&&Ne!==0?Ne&-Ne:Jp.transition!==null?(Qi===0&&(Qi=Fc()),Qi):(e=ae,e!==0||(e=window.event,e=e===void 0?16:Vc(e.type)),e):1}function Tn(e,n,t,r){if(50<Hr)throw Hr=0,Sl=null,Error(M(185));fi(e,t,r),(!(re&2)||e!==Le)&&(e===Le&&(!(re&2)&&(Oa|=t),xe===4&&Qn(e,Ne)),Xe(e,r),t===1&&re===0&&!(n.mode&1)&&(dr=ke()+500,Na&&ft()))}function Xe(e,n){var t=e.callbackNode;Jg(e,n);var r=ta(e,e===Le?Ne:0);if(r===0)t!==null&&Bs(t),e.callbackNode=null,e.callbackPriority=0;else if(n=r&-r,e.callbackPriority!==n){if(t!=null&&Bs(t),n===1)e.tag===0?Kp(Ou.bind(null,e)):cd(Ou.bind(null,e)),Bp(function(){!(re&6)&&ft()}),t=null;else{switch($c(r)){case 1:t=$l;break;case 4:t=Oc;break;case 16:t=na;break;case 536870912:t=Uc;break;default:t=na}t=cf(t,tf.bind(null,e))}e.callbackPriority=n,e.callbackNode=t}}function tf(e,n){if(Ji=-1,Qi=0,re&6)throw Error(M(327));var t=e.callbackNode;if(ir()&&e.callbackNode!==t)return null;var r=ta(e,e===Le?Ne:0);if(r===0)return null;if(r&30||r&e.expiredLanes||n)n=Ta(e,r);else{n=r;var i=re;re|=2;var a=af();(Le!==e||Ne!==n)&&(Mn=null,dr=ke()+500,Dt(e,n));do try{mm();break}catch(s){rf(e,s)}while(1);Zl(),va.current=a,re=i,Se!==null?n=0:(Le=null,Ne=0,n=xe)}if(n!==0){if(n===2&&(i=Qo(e),i!==0&&(r=i,n=Dl(e,i))),n===1)throw t=ui,Dt(e,0),Qn(e,r),Xe(e,ke()),t;if(n===6)Qn(e,r);else{if(i=e.current.alternate,!(r&30)&&!gm(i)&&(n=Ta(e,r),n===2&&(a=Qo(e),a!==0&&(r=a,n=Dl(e,a))),n===1))throw t=ui,Dt(e,0),Qn(e,r),Xe(e,ke()),t;switch(e.finishedWork=i,e.finishedLanes=r,n){case 0:case 1:throw Error(M(345));case 2:Tt(e,Ye,Mn);break;case 3:if(Qn(e,r),(r&130023424)===r&&(n=gs+500-ke(),10<n)){if(ta(e,0)!==0)break;if(i=e.suspendedLanes,(i&r)!==r){He(),e.pingedLanes|=e.suspendedLanes&i;break}e.timeoutHandle=il(Tt.bind(null,e,Ye,Mn),n);break}Tt(e,Ye,Mn);break;case 4:if(Qn(e,r),(r&4194240)===r)break;for(n=e.eventTimes,i=-1;0<r;){var o=31-En(r);a=1<<o,o=n[o],o>i&&(i=o),r&=~a}if(r=i,r=ke()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*fm(r/1960))-r,10<r){e.timeoutHandle=il(Tt.bind(null,e,Ye,Mn),r);break}Tt(e,Ye,Mn);break;case 5:Tt(e,Ye,Mn);break;default:throw Error(M(329))}}}return Xe(e,ke()),e.callbackNode===t?tf.bind(null,e):null}function Dl(e,n){var t=zr;return e.current.memoizedState.isDehydrated&&(Dt(e,n).flags|=256),e=Ta(e,n),e!==2&&(n=Ye,Ye=t,n!==null&&wl(n)),e}function wl(e){Ye===null?Ye=e:Ye.push.apply(Ye,e)}function gm(e){for(var n=e;;){if(n.flags&16384){var t=n.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var r=0;r<t.length;r++){var i=t[r],a=i.getSnapshot;i=i.value;try{if(!_n(a(),i))return!1}catch{return!1}}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Qn(e,n){for(n&=~fs,n&=~Oa,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var t=31-En(n),r=1<<t;e[t]=-1,n&=~r}}function Ou(e){if(re&6)throw Error(M(327));ir();var n=ta(e,0);if(!(n&1))return Xe(e,ke()),null;var t=Ta(e,n);if(e.tag!==0&&t===2){var r=Qo(e);r!==0&&(n=r,t=Dl(e,r))}if(t===1)throw t=ui,Dt(e,0),Qn(e,n),Xe(e,ke()),t;if(t===6)throw Error(M(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,Tt(e,Ye,Mn),Xe(e,ke()),null}function ps(e,n){var t=re;re|=1;try{return e(n)}finally{re=t,re===0&&(dr=ke()+500,Na&&ft())}}function Ct(e){Zn!==null&&Zn.tag===0&&!(re&6)&&ir();var n=re;re|=1;var t=dn.transition,r=ae;try{if(dn.transition=null,ae=1,e)return e()}finally{ae=r,dn.transition=t,re=n,!(re&6)&&ft()}}function ms(){en=Qt.current,ge(Qt)}function Dt(e,n){e.finishedWork=null,e.finishedLanes=0;var t=e.timeoutHandle;if(t!==-1&&(e.timeoutHandle=-1,Hp(t)),Se!==null)for(t=Se.return;t!==null;){var r=t;switch(Jl(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&la();break;case 3:ur(),ge(Je),ge(Fe),is();break;case 5:rs(r);break;case 4:ur();break;case 13:ge(ve);break;case 19:ge(ve);break;case 10:ql(r.type._context);break;case 22:case 23:ms()}t=t.return}if(Le=e,Se=e=ot(e.current,null),Ne=en=n,xe=0,ui=null,fs=Oa=Lt=0,Ye=zr=null,kt!==null){for(n=0;n<kt.length;n++)if(t=kt[n],r=t.interleaved,r!==null){t.interleaved=null;var i=r.next,a=t.pending;if(a!==null){var o=a.next;a.next=i,r.next=o}t.pending=r}kt=null}return e}function rf(e,n){do{var t=Se;try{if(Zl(),Wi.current=ha,ma){for(var r=ye.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}ma=!1}if(It=0,Ie=Ae=ye=null,Gr=!1,oi=0,ds.current=null,t===null||t.return===null){xe=1,ui=n,Se=null;break}e:{var a=e,o=t.return,s=t,u=n;if(n=Ne,s.flags|=32768,u!==null&&typeof u=="object"&&typeof u.then=="function"){var c=u,g=s,m=g.tag;if(!(g.mode&1)&&(m===0||m===11||m===15)){var h=g.alternate;h?(g.updateQueue=h.updateQueue,g.memoizedState=h.memoizedState,g.lanes=h.lanes):(g.updateQueue=null,g.memoizedState=null)}var E=Su(o);if(E!==null){E.flags&=-257,Du(E,o,s,a,n),E.mode&1&&ku(a,c,n),n=E,u=c;var k=n.updateQueue;if(k===null){var b=new Set;b.add(u),n.updateQueue=b}else k.add(u);break e}else{if(!(n&1)){ku(a,c,n),hs();break e}u=Error(M(426))}}else if(he&&s.mode&1){var F=Su(o);if(F!==null){!(F.flags&65536)&&(F.flags|=256),Du(F,o,s,a,n),Ql(cr(u,s));break e}}a=u=cr(u,s),xe!==4&&(xe=2),zr===null?zr=[a]:zr.push(a),a=o;do{switch(a.tag){case 3:a.flags|=65536,n&=-n,a.lanes|=n;var v=Gd(a,u,n);mu(a,v);break e;case 1:s=u;var p=a.type,y=a.stateNode;if(!(a.flags&128)&&(typeof p.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(it===null||!it.has(y)))){a.flags|=65536,n&=-n,a.lanes|=n;var w=jd(a,s,n);mu(a,w);break e}}a=a.return}while(a!==null)}lf(t)}catch(L){n=L,Se===t&&t!==null&&(Se=t=t.return);continue}break}while(1)}function af(){var e=va.current;return va.current=ha,e===null?ha:e}function hs(){(xe===0||xe===3||xe===2)&&(xe=4),Le===null||!(Lt&268435455)&&!(Oa&268435455)||Qn(Le,Ne)}function Ta(e,n){var t=re;re|=2;var r=af();(Le!==e||Ne!==n)&&(Mn=null,Dt(e,n));do try{pm();break}catch(i){rf(e,i)}while(1);if(Zl(),re=t,va.current=r,Se!==null)throw Error(M(261));return Le=null,Ne=0,xe}function pm(){for(;Se!==null;)of(Se)}function mm(){for(;Se!==null&&!Gg();)of(Se)}function of(e){var n=uf(e.alternate,e,en);e.memoizedProps=e.pendingProps,n===null?lf(e):Se=n,ds.current=null}function lf(e){var n=e;do{var t=n.alternate;if(e=n.return,n.flags&32768){if(t=sm(t,n),t!==null){t.flags&=32767,Se=t;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{xe=6,Se=null;return}}else if(t=lm(t,n,en),t!==null){Se=t;return}if(n=n.sibling,n!==null){Se=n;return}Se=n=e}while(n!==null);xe===0&&(xe=5)}function Tt(e,n,t){var r=ae,i=dn.transition;try{dn.transition=null,ae=1,hm(e,n,t,r)}finally{dn.transition=i,ae=r}return null}function hm(e,n,t,r){do ir();while(Zn!==null);if(re&6)throw Error(M(327));t=e.finishedWork;var i=e.finishedLanes;if(t===null)return null;if(e.finishedWork=null,e.finishedLanes=0,t===e.current)throw Error(M(177));e.callbackNode=null,e.callbackPriority=0;var a=t.lanes|t.childLanes;if(Qg(e,a),e===Le&&(Se=Le=null,Ne=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Oi||(Oi=!0,cf(na,function(){return ir(),null})),a=(t.flags&15990)!==0,t.subtreeFlags&15990||a){a=dn.transition,dn.transition=null;var o=ae;ae=1;var s=re;re|=4,ds.current=null,cm(e,t),ef(t,e),Op(tl),ra=!!nl,tl=nl=null,e.current=t,dm(t),jg(),re=s,ae=o,dn.transition=a}else e.current=t;if(Oi&&(Oi=!1,Zn=e,Ea=i),a=e.pendingLanes,a===0&&(it=null),Bg(t.stateNode),Xe(e,ke()),n!==null)for(r=e.onRecoverableError,t=0;t<n.length;t++)i=n[t],r(i.value,{componentStack:i.stack,digest:i.digest});if(ya)throw ya=!1,e=kl,kl=null,e;return Ea&1&&e.tag!==0&&ir(),a=e.pendingLanes,a&1?e===Sl?Hr++:(Hr=0,Sl=e):Hr=0,ft(),null}function ir(){if(Zn!==null){var e=$c(Ea),n=dn.transition,t=ae;try{if(dn.transition=null,ae=16>e?16:e,Zn===null)var r=!1;else{if(e=Zn,Zn=null,Ea=0,re&6)throw Error(M(331));var i=re;for(re|=4,z=e.current;z!==null;){var a=z,o=a.child;if(z.flags&16){var s=a.deletions;if(s!==null){for(var u=0;u<s.length;u++){var c=s[u];for(z=c;z!==null;){var g=z;switch(g.tag){case 0:case 11:case 15:jr(8,g,a)}var m=g.child;if(m!==null)m.return=g,z=m;else for(;z!==null;){g=z;var h=g.sibling,E=g.return;if(Xd(g),g===c){z=null;break}if(h!==null){h.return=E,z=h;break}z=E}}}var k=a.alternate;if(k!==null){var b=k.child;if(b!==null){k.child=null;do{var F=b.sibling;b.sibling=null,b=F}while(b!==null)}}z=a}}if(a.subtreeFlags&2064&&o!==null)o.return=a,z=o;else e:for(;z!==null;){if(a=z,a.flags&2048)switch(a.tag){case 0:case 11:case 15:jr(9,a,a.return)}var v=a.sibling;if(v!==null){v.return=a.return,z=v;break e}z=a.return}}var p=e.current;for(z=p;z!==null;){o=z;var y=o.child;if(o.subtreeFlags&2064&&y!==null)y.return=o,z=y;else e:for(o=p;z!==null;){if(s=z,s.flags&2048)try{switch(s.tag){case 0:case 11:case 15:Ra(9,s)}}catch(L){Te(s,s.return,L)}if(s===o){z=null;break e}var w=s.sibling;if(w!==null){w.return=s.return,z=w;break e}z=s.return}}if(re=i,ft(),In&&typeof In.onPostCommitFiberRoot=="function")try{In.onPostCommitFiberRoot(xa,e)}catch{}r=!0}return r}finally{ae=t,dn.transition=n}}return!1}function Uu(e,n,t){n=cr(t,n),n=Gd(e,n,1),e=rt(e,n,1),n=He(),e!==null&&(fi(e,1,n),Xe(e,n))}function Te(e,n,t){if(e.tag===3)Uu(e,e,t);else for(;n!==null;){if(n.tag===3){Uu(n,e,t);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(it===null||!it.has(r))){e=cr(t,e),e=jd(n,e,1),n=rt(n,e,1),e=He(),n!==null&&(fi(n,1,e),Xe(n,e));break}}n=n.return}}function vm(e,n,t){var r=e.pingCache;r!==null&&r.delete(n),n=He(),e.pingedLanes|=e.suspendedLanes&t,Le===e&&(Ne&t)===t&&(xe===4||xe===3&&(Ne&130023424)===Ne&&500>ke()-gs?Dt(e,0):fs|=t),Xe(e,n)}function sf(e,n){n===0&&(e.mode&1?(n=Ai,Ai<<=1,!(Ai&130023424)&&(Ai=4194304)):n=1);var t=He();e=jn(e,n),e!==null&&(fi(e,n,t),Xe(e,t))}function ym(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),sf(e,t)}function Em(e,n){var t=0;switch(e.tag){case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(t=i.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(M(314))}r!==null&&r.delete(n),sf(e,t)}var uf;uf=function(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps||Je.current)Ke=!0;else{if(!(e.lanes&t)&&!(n.flags&128))return Ke=!1,om(e,n,t);Ke=!!(e.flags&131072)}else Ke=!1,he&&n.flags&1048576&&dd(n,ca,n.index);switch(n.lanes=0,n.tag){case 2:var r=n.type;Ki(e,n),e=n.pendingProps;var i=or(n,Fe.current);rr(n,t),i=os(null,n,r,e,i,t);var a=ls();return n.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,Qe(r)?(a=!0,sa(n)):a=!1,n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,ns(n),i.updater=Ma,n.stateNode=i,i._reactInternals=n,dl(n,r,e,t),n=pl(null,n,r,!0,a,t)):(n.tag=0,he&&a&&Kl(n),je(null,n,i,t),n=n.child),n;case 16:r=n.elementType;e:{switch(Ki(e,n),e=n.pendingProps,i=r._init,r=i(r._payload),n.type=r,i=n.tag=_m(r),e=hn(r,e),i){case 0:n=gl(null,n,r,e,t);break e;case 1:n=xu(null,n,r,e,t);break e;case 11:n=wu(null,n,r,e,t);break e;case 14:n=Au(null,n,r,hn(r.type,e),t);break e}throw Error(M(306,r,""))}return n;case 0:return r=n.type,i=n.pendingProps,i=n.elementType===r?i:hn(r,i),gl(e,n,r,i,t);case 1:return r=n.type,i=n.pendingProps,i=n.elementType===r?i:hn(r,i),xu(e,n,r,i,t);case 3:e:{if(Vd(n),e===null)throw Error(M(387));r=n.pendingProps,a=n.memoizedState,i=a.element,md(e,n),ga(n,r,null,t);var o=n.memoizedState;if(r=o.element,a.isDehydrated)if(a={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},n.updateQueue.baseState=a,n.memoizedState=a,n.flags&256){i=cr(Error(M(423)),n),n=bu(e,n,r,t,i);break e}else if(r!==i){i=cr(Error(M(424)),n),n=bu(e,n,r,t,i);break e}else for(tn=tt(n.stateNode.containerInfo.firstChild),rn=n,he=!0,yn=null,t=Ed(n,null,r,t),n.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(lr(),r===i){n=zn(e,n,t);break e}je(e,n,r,t)}n=n.child}return n;case 5:return Td(n),e===null&&sl(n),r=n.type,i=n.pendingProps,a=e!==null?e.memoizedProps:null,o=i.children,rl(r,i)?o=null:a!==null&&rl(r,a)&&(n.flags|=32),Bd(e,n),je(e,n,o,t),n.child;case 6:return e===null&&sl(n),null;case 13:return Wd(e,n,t);case 4:return ts(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=sr(n,null,r,t):je(e,n,r,t),n.child;case 11:return r=n.type,i=n.pendingProps,i=n.elementType===r?i:hn(r,i),wu(e,n,r,i,t);case 7:return je(e,n,n.pendingProps,t),n.child;case 8:return je(e,n,n.pendingProps.children,t),n.child;case 12:return je(e,n,n.pendingProps.children,t),n.child;case 10:e:{if(r=n.type._context,i=n.pendingProps,a=n.memoizedProps,o=i.value,ue(da,r._currentValue),r._currentValue=o,a!==null)if(_n(a.value,o)){if(a.children===i.children&&!Je.current){n=zn(e,n,t);break e}}else for(a=n.child,a!==null&&(a.return=n);a!==null;){var s=a.dependencies;if(s!==null){o=a.child;for(var u=s.firstContext;u!==null;){if(u.context===r){if(a.tag===1){u=Fn(-1,t&-t),u.tag=2;var c=a.updateQueue;if(c!==null){c=c.shared;var g=c.pending;g===null?u.next=u:(u.next=g.next,g.next=u),c.pending=u}}a.lanes|=t,u=a.alternate,u!==null&&(u.lanes|=t),ul(a.return,t,n),s.lanes|=t;break}u=u.next}}else if(a.tag===10)o=a.type===n.type?null:a.child;else if(a.tag===18){if(o=a.return,o===null)throw Error(M(341));o.lanes|=t,s=o.alternate,s!==null&&(s.lanes|=t),ul(o,t,n),o=a.sibling}else o=a.child;if(o!==null)o.return=a;else for(o=a;o!==null;){if(o===n){o=null;break}if(a=o.sibling,a!==null){a.return=o.return,o=a;break}o=o.return}a=o}je(e,n,i.children,t),n=n.child}return n;case 9:return i=n.type,r=n.pendingProps.children,rr(n,t),i=fn(i),r=r(i),n.flags|=1,je(e,n,r,t),n.child;case 14:return r=n.type,i=hn(r,n.pendingProps),i=hn(r.type,i),Au(e,n,r,i,t);case 15:return zd(e,n,n.type,n.pendingProps,t);case 17:return r=n.type,i=n.pendingProps,i=n.elementType===r?i:hn(r,i),Ki(e,n),n.tag=1,Qe(r)?(e=!0,sa(n)):e=!1,rr(n,t),vd(n,r,i),dl(n,r,i,t),pl(null,n,r,!0,e,t);case 19:return Yd(e,n,t);case 22:return Hd(e,n,t)}throw Error(M(156,n.tag))};function cf(e,n){return Rc(e,n)}function Tm(e,n,t,r){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function cn(e,n,t,r){return new Tm(e,n,t,r)}function vs(e){return e=e.prototype,!(!e||!e.isReactComponent)}function _m(e){if(typeof e=="function")return vs(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Ol)return 11;if(e===Ul)return 14}return 2}function ot(e,n){var t=e.alternate;return t===null?(t=cn(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&14680064,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t}function Xi(e,n,t,r,i,a){var o=2;if(r=e,typeof e=="function")vs(e)&&(o=1);else if(typeof e=="string")o=5;else e:switch(e){case Gt:return wt(t.children,i,a,n);case Rl:o=8,i|=8;break;case Ro:return e=cn(12,t,n,i|2),e.elementType=Ro,e.lanes=a,e;case Oo:return e=cn(13,t,n,i),e.elementType=Oo,e.lanes=a,e;case Uo:return e=cn(19,t,n,i),e.elementType=Uo,e.lanes=a,e;case yc:return Ua(t,i,a,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case hc:o=10;break e;case vc:o=9;break e;case Ol:o=11;break e;case Ul:o=14;break e;case Yn:o=16,r=null;break e}throw Error(M(130,e==null?e:typeof e,""))}return n=cn(o,t,n,i),n.elementType=e,n.type=r,n.lanes=a,n}function wt(e,n,t,r){return e=cn(7,e,r,n),e.lanes=t,e}function Ua(e,n,t,r){return e=cn(22,e,r,n),e.elementType=yc,e.lanes=t,e.stateNode={isHidden:!1},e}function ko(e,n,t){return e=cn(6,e,null,n),e.lanes=t,e}function So(e,n,t){return n=cn(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function km(e,n,t,r,i){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=to(0),this.expirationTimes=to(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=to(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function ys(e,n,t,r,i,a,o,s,u){return e=new km(e,n,t,s,u),n===1?(n=1,a===!0&&(n|=8)):n=0,a=cn(3,null,null,n),e.current=a,a.stateNode=e,a.memoizedState={element:r,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},ns(a),e}function Sm(e,n,t){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:$t,key:r==null?null:""+r,children:e,containerInfo:n,implementation:t}}function df(e){if(!e)return ut;e=e._reactInternals;e:{if(Pt(e)!==e||e.tag!==1)throw Error(M(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(Qe(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(M(171))}if(e.tag===1){var t=e.type;if(Qe(t))return ud(e,t,n)}return n}function ff(e,n,t,r,i,a,o,s,u){return e=ys(t,r,!0,e,i,a,o,s,u),e.context=df(null),t=e.current,r=He(),i=at(t),a=Fn(r,i),a.callback=n??null,rt(t,a,i),e.current.lanes=i,fi(e,i,r),Xe(e,r),e}function Fa(e,n,t,r){var i=n.current,a=He(),o=at(i);return t=df(t),n.context===null?n.context=t:n.pendingContext=t,n=Fn(a,o),n.payload={element:e},r=r===void 0?null:r,r!==null&&(n.callback=r),e=rt(i,n,o),e!==null&&(Tn(e,i,o,a),Vi(e,i,o)),o}function _a(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Fu(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function Es(e,n){Fu(e,n),(e=e.alternate)&&Fu(e,n)}function Dm(){return null}var gf=typeof reportError=="function"?reportError:function(e){console.error(e)};function Ts(e){this._internalRoot=e}$a.prototype.render=Ts.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(M(409));Fa(e,n,null,null)};$a.prototype.unmount=Ts.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;Ct(function(){Fa(null,e,null,null)}),n[Gn]=null}};function $a(e){this._internalRoot=e}$a.prototype.unstable_scheduleHydration=function(e){if(e){var n=zc();e={blockedOn:null,target:e,priority:n};for(var t=0;t<Jn.length&&n!==0&&n<Jn[t].priority;t++);Jn.splice(t,0,e),t===0&&Bc(e)}};function _s(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Ga(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function $u(){}function wm(e,n,t,r,i){if(i){if(typeof r=="function"){var a=r;r=function(){var c=_a(o);a.call(c)}}var o=ff(n,r,e,0,null,!1,!1,"",$u);return e._reactRootContainer=o,e[Gn]=o.current,ni(e.nodeType===8?e.parentNode:e),Ct(),o}for(;i=e.lastChild;)e.removeChild(i);if(typeof r=="function"){var s=r;r=function(){var c=_a(u);s.call(c)}}var u=ys(e,0,!1,null,null,!1,!1,"",$u);return e._reactRootContainer=u,e[Gn]=u.current,ni(e.nodeType===8?e.parentNode:e),Ct(function(){Fa(n,u,t,r)}),u}function ja(e,n,t,r,i){var a=t._reactRootContainer;if(a){var o=a;if(typeof i=="function"){var s=i;i=function(){var u=_a(o);s.call(u)}}Fa(n,o,e,i)}else o=wm(t,n,e,i,r);return _a(o)}Gc=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var t=Cr(n.pendingLanes);t!==0&&(Gl(n,t|1),Xe(n,ke()),!(re&6)&&(dr=ke()+500,ft()))}break;case 13:Ct(function(){var r=jn(e,1);if(r!==null){var i=He();Tn(r,e,1,i)}}),Es(e,1)}};jl=function(e){if(e.tag===13){var n=jn(e,134217728);if(n!==null){var t=He();Tn(n,e,134217728,t)}Es(e,134217728)}};jc=function(e){if(e.tag===13){var n=at(e),t=jn(e,n);if(t!==null){var r=He();Tn(t,e,n,r)}Es(e,n)}};zc=function(){return ae};Hc=function(e,n){var t=ae;try{return ae=e,n()}finally{ae=t}};Yo=function(e,n,t){switch(n){case"input":if(Go(e,t),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<t.length;n++){var r=t[n];if(r!==e&&r.form===e.form){var i=Ca(r);if(!i)throw Error(M(90));Tc(r),Go(r,i)}}}break;case"textarea":kc(e,t);break;case"select":n=t.value,n!=null&&qt(e,!!t.multiple,n,!1)}};Ic=ps;Lc=Ct;var Am={usingClientEntryPoint:!1,Events:[pi,Bt,Ca,xc,bc,ps]},br={findFiberByHostInstance:_t,bundleType:0,version:"18.2.0",rendererPackageName:"react-dom"},xm={bundleType:br.bundleType,version:br.version,rendererPackageName:br.rendererPackageName,rendererConfig:br.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Hn.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Mc(e),e===null?null:e.stateNode},findFiberByHostInstance:br.findFiberByHostInstance||Dm,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.2.0-next-9e3b772b8-20220608"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ui=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ui.isDisabled&&Ui.supportsFiber)try{xa=Ui.inject(xm),In=Ui}catch{}}on.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Am;on.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_s(n))throw Error(M(200));return Sm(e,n,null,t)};on.createRoot=function(e,n){if(!_s(e))throw Error(M(299));var t=!1,r="",i=gf;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),n=ys(e,1,!1,null,null,t,!1,r,i),e[Gn]=n.current,ni(e.nodeType===8?e.parentNode:e),new Ts(n)};on.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(M(188)):(e=Object.keys(e).join(","),Error(M(268,e)));return e=Mc(n),e=e===null?null:e.stateNode,e};on.flushSync=function(e){return Ct(e)};on.hydrate=function(e,n,t){if(!Ga(n))throw Error(M(200));return ja(null,e,n,!0,t)};on.hydrateRoot=function(e,n,t){if(!_s(e))throw Error(M(405));var r=t!=null&&t.hydratedSources||null,i=!1,a="",o=gf;if(t!=null&&(t.unstable_strictMode===!0&&(i=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),n=ff(n,null,e,1,t??null,i,!1,a,o),e[Gn]=n.current,ni(e),r)for(e=0;e<r.length;e++)t=r[e],i=t._getVersion,i=i(t._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[t,i]:n.mutableSourceEagerHydrationData.push(t,i);return new $a(n)};on.render=function(e,n,t){if(!Ga(n))throw Error(M(200));return ja(null,e,n,!1,t)};on.unmountComponentAtNode=function(e){if(!Ga(e))throw Error(M(40));return e._reactRootContainer?(Ct(function(){ja(null,null,e,!1,function(){e._reactRootContainer=null,e[Gn]=null})}),!0):!1};on.unstable_batchedUpdates=ps;on.unstable_renderSubtreeIntoContainer=function(e,n,t,r){if(!Ga(t))throw Error(M(200));if(e==null||e._reactInternals===void 0)throw Error(M(38));return ja(e,n,t,!1,r)};on.version="18.2.0-next-9e3b772b8-20220608";function pf(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(pf)}catch(e){console.error(e)}}pf(),dc.exports=on;var bm=dc.exports,Gu=bm;Mo.createRoot=Gu.createRoot,Mo.hydrateRoot=Gu.hydrateRoot;const ks={autoConvert:{label:"Convert on paste",defaultValue:!1},autoCopy:{label:"Copy on convert",defaultValue:!0},commentDebug:{label:"Comment-out debug lines",defaultValue:!0},deleteComments:{label:"Delete comments",defaultValue:!1},deleteEmmy:{label:"Delete Emmy Annotation",defaultValue:!1,change:"onDeleteEmmy()"},shouldDeleteLineBreaks:{label:"Delete extra linebreaks",defaultValue:!1,change:"deleteLineBreaks()"},avoidRepeatUntil:{label:"Don't use repeat...until loops",defaultValue:!1},deleteNatives:{label:"Comment-out native declarations",defaultValue:!0},useAlias:{label:"Use @type one-liner instead of multi-line @param",defaultValue:!1}},mf=Object.keys(ks),Im=Object.fromEntries(mf.map(e=>[e,ks[e].defaultValue])),Lm=()=>{const[e,n]=B.useState(4),[t,r]=B.useState(Im),[i,a]=B.useState(""),[o,s]=B.useState("jass"),[u,c]=B.useState(!1),[g,m]=B.useState(),h=B.useRef(!1),E=B.useRef(""),[k,b]=B.useState({kind:"idle",message:""});return{spacing:e,setSpacing:n,config:t,setConfig:r,codeInput:i,setCodeInput:a,sourceLanguage:o,setSourceLanguage:s,needsConversion:u,setNeedsConversion:c,focusLine:g,setFocusLine:m,isConverted:h,prevText:E,status:k,setStatus:b}},hr=Un.createContext(null);function Cm(e,n,t){return n in e?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,e}function ju(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);n&&(r=r.filter(function(i){return Object.getOwnPropertyDescriptor(e,i).enumerable})),t.push.apply(t,r)}return t}function zu(e){for(var n=1;n<arguments.length;n++){var t=arguments[n]!=null?arguments[n]:{};n%2?ju(Object(t),!0).forEach(function(r){Cm(e,r,t[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):ju(Object(t)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(t,r))})}return e}function Nm(e,n){if(e==null)return{};var t={},r=Object.keys(e),i,a;for(a=0;a<r.length;a++)i=r[a],!(n.indexOf(i)>=0)&&(t[i]=e[i]);return t}function Mm(e,n){if(e==null)return{};var t=Nm(e,n),r,i;if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);for(i=0;i<a.length;i++)r=a[i],!(n.indexOf(r)>=0)&&Object.prototype.propertyIsEnumerable.call(e,r)&&(t[r]=e[r])}return t}function Pm(e,n){return Rm(e)||Om(e,n)||Um(e,n)||Fm()}function Rm(e){if(Array.isArray(e))return e}function Om(e,n){if(!(typeof Symbol>"u"||!(Symbol.iterator in Object(e)))){var t=[],r=!0,i=!1,a=void 0;try{for(var o=e[Symbol.iterator](),s;!(r=(s=o.next()).done)&&(t.push(s.value),!(n&&t.length===n));r=!0);}catch(u){i=!0,a=u}finally{try{!r&&o.return!=null&&o.return()}finally{if(i)throw a}}return t}}function Um(e,n){if(e){if(typeof e=="string")return Hu(e,n);var t=Object.prototype.toString.call(e).slice(8,-1);if(t==="Object"&&e.constructor&&(t=e.constructor.name),t==="Map"||t==="Set")return Array.from(e);if(t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t))return Hu(e,n)}}function Hu(e,n){(n==null||n>e.length)&&(n=e.length);for(var t=0,r=new Array(n);t<n;t++)r[t]=e[t];return r}function Fm(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function $m(e,n,t){return n in e?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,e}function Bu(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);n&&(r=r.filter(function(i){return Object.getOwnPropertyDescriptor(e,i).enumerable})),t.push.apply(t,r)}return t}function Vu(e){for(var n=1;n<arguments.length;n++){var t=arguments[n]!=null?arguments[n]:{};n%2?Bu(Object(t),!0).forEach(function(r){$m(e,r,t[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):Bu(Object(t)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(t,r))})}return e}function Gm(){for(var e=arguments.length,n=new Array(e),t=0;t<e;t++)n[t]=arguments[t];return function(r){return n.reduceRight(function(i,a){return a(i)},r)}}function Mr(e){return function n(){for(var t=this,r=arguments.length,i=new Array(r),a=0;a<r;a++)i[a]=arguments[a];return i.length>=e.length?e.apply(this,i):function(){for(var o=arguments.length,s=new Array(o),u=0;u<o;u++)s[u]=arguments[u];return n.apply(t,[].concat(i,s))}}}function ka(e){return{}.toString.call(e).includes("Object")}function jm(e){return!Object.keys(e).length}function ci(e){return typeof e=="function"}function zm(e,n){return Object.prototype.hasOwnProperty.call(e,n)}function Hm(e,n){return ka(n)||lt("changeType"),Object.keys(n).some(function(t){return!zm(e,t)})&&lt("changeField"),n}function Bm(e){ci(e)||lt("selectorType")}function Vm(e){ci(e)||ka(e)||lt("handlerType"),ka(e)&&Object.values(e).some(function(n){return!ci(n)})&&lt("handlersType")}function Wm(e){e||lt("initialIsRequired"),ka(e)||lt("initialType"),jm(e)&&lt("initialContent")}function Ym(e,n){throw new Error(e[n]||e.default)}var Km={initialIsRequired:"initial state is required",initialType:"initial state should be an object",initialContent:"initial state shouldn't be an empty object",handlerType:"handler should be an object or a function",handlersType:"all handlers should be a functions",selectorType:"selector should be a function",changeType:"provided value of changes should be an object",changeField:'it seams you want to change a field in the state which is not specified in the "initial" state',default:"an unknown error accured in `state-local` package"},lt=Mr(Ym)(Km),Fi={changes:Hm,selector:Bm,handler:Vm,initial:Wm};function Jm(e){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};Fi.initial(e),Fi.handler(n);var t={current:e},r=Mr(Zm)(t,n),i=Mr(Xm)(t),a=Mr(Fi.changes)(e),o=Mr(Qm)(t);function s(){var c=arguments.length>0&&arguments[0]!==void 0?arguments[0]:function(g){return g};return Fi.selector(c),c(t.current)}function u(c){Gm(r,i,a,o)(c)}return[s,u]}function Qm(e,n){return ci(n)?n(e.current):n}function Xm(e,n){return e.current=Vu(Vu({},e.current),n),n}function Zm(e,n,t){return ci(n)?n(e.current):Object.keys(t).forEach(function(r){var i;return(i=n[r])===null||i===void 0?void 0:i.call(n,e.current[r])}),t}var qm={create:Jm},eh={paths:{vs:"https://cdn.jsdelivr.net/npm/monaco-editor@0.36.1/min/vs"}};function nh(e){return function n(){for(var t=this,r=arguments.length,i=new Array(r),a=0;a<r;a++)i[a]=arguments[a];return i.length>=e.length?e.apply(this,i):function(){for(var o=arguments.length,s=new Array(o),u=0;u<o;u++)s[u]=arguments[u];return n.apply(t,[].concat(i,s))}}}function th(e){return{}.toString.call(e).includes("Object")}function rh(e){return e||Wu("configIsRequired"),th(e)||Wu("configType"),e.urls?(ih(),{paths:{vs:e.urls.monacoBase}}):e}function ih(){console.warn(hf.deprecation)}function ah(e,n){throw new Error(e[n]||e.default)}var hf={configIsRequired:"the configuration object is required",configType:"the configuration object should be an object",default:"an unknown error accured in `@monaco-editor/loader` package",deprecation:`Deprecation warning!
    You are using deprecated way of configuration.

    Instead of using
      monaco.config({ urls: { monacoBase: '...' } })
    use
      monaco.config({ paths: { vs: '...' } })

    For more please check the link https://github.com/suren-atoyan/monaco-loader#config
  `},Wu=nh(ah)(hf),oh={config:rh},lh=function(){for(var n=arguments.length,t=new Array(n),r=0;r<n;r++)t[r]=arguments[r];return function(i){return t.reduceRight(function(a,o){return o(a)},i)}};function vf(e,n){return Object.keys(n).forEach(function(t){n[t]instanceof Object&&e[t]&&Object.assign(n[t],vf(e[t],n[t]))}),zu(zu({},e),n)}var sh={type:"cancelation",msg:"operation is manually canceled"};function Do(e){var n=!1,t=new Promise(function(r,i){e.then(function(a){return n?i(sh):r(a)}),e.catch(i)});return t.cancel=function(){return n=!0},t}var uh=qm.create({config:eh,isInitialized:!1,resolve:null,reject:null,monaco:null}),yf=Pm(uh,2),hi=yf[0],za=yf[1];function ch(e){var n=oh.config(e),t=n.monaco,r=Mm(n,["monaco"]);za(function(i){return{config:vf(i.config,r),monaco:t}})}function dh(){var e=hi(function(n){var t=n.monaco,r=n.isInitialized,i=n.resolve;return{monaco:t,isInitialized:r,resolve:i}});if(!e.isInitialized){if(za({isInitialized:!0}),e.monaco)return e.resolve(e.monaco),Do(wo);if(window.monaco&&window.monaco.editor)return Ef(window.monaco),e.resolve(window.monaco),Do(wo);lh(fh,ph)(mh)}return Do(wo)}function fh(e){return document.body.appendChild(e)}function gh(e){var n=document.createElement("script");return e&&(n.src=e),n}function ph(e){var n=hi(function(r){var i=r.config,a=r.reject;return{config:i,reject:a}}),t=gh("".concat(n.config.paths.vs,"/loader.js"));return t.onload=function(){return e()},t.onerror=n.reject,t}function mh(){var e=hi(function(t){var r=t.config,i=t.resolve,a=t.reject;return{config:r,resolve:i,reject:a}}),n=window.require;n.config(e.config),n(["vs/editor/editor.main"],function(t){Ef(t),e.resolve(t)},function(t){e.reject(t)})}function Ef(e){hi().monaco||za({monaco:e})}function hh(){return hi(function(e){var n=e.monaco;return n})}var wo=new Promise(function(e,n){return za({resolve:e,reject:n})}),Tf={config:ch,init:dh,__getMonacoInstance:hh},vh={wrapper:{display:"flex",position:"relative",textAlign:"initial"},fullWidth:{width:"100%"},hide:{display:"none"}},Ao=vh,yh={container:{display:"flex",height:"100%",width:"100%",justifyContent:"center",alignItems:"center"}},Eh=yh;function Th({children:e}){return Un.createElement("div",{style:Eh.container},e)}var _h=Th,kh=_h;function Sh({width:e,height:n,isEditorReady:t,loading:r,_ref:i,className:a,wrapperProps:o}){return Un.createElement("section",{style:{...Ao.wrapper,width:e,height:n},...o},!t&&Un.createElement(kh,null,r),Un.createElement("div",{ref:i,style:{...Ao.fullWidth,...!t&&Ao.hide},className:a}))}var Dh=Sh,_f=B.memo(Dh);function wh(e){B.useEffect(e,[])}var kf=wh;function Ah(e,n,t=!0){let r=B.useRef(!0);B.useEffect(r.current||!t?()=>{r.current=!1}:e,n)}var nn=Ah;function Br(){}function Xt(e,n,t,r){return xh(e,r)||bh(e,n,t,r)}function xh(e,n){return e.editor.getModel(Sf(e,n))}function bh(e,n,t,r){return e.editor.createModel(n,t,r?Sf(e,r):void 0)}function Sf(e,n){return e.Uri.parse(n)}function Ih({original:e,modified:n,language:t,originalLanguage:r,modifiedLanguage:i,originalModelPath:a,modifiedModelPath:o,keepCurrentOriginalModel:s=!1,keepCurrentModifiedModel:u=!1,theme:c="light",loading:g="Loading...",options:m={},height:h="100%",width:E="100%",className:k,wrapperProps:b={},beforeMount:F=Br,onMount:v=Br}){let[p,y]=B.useState(!1),[w,L]=B.useState(!0),A=B.useRef(null),D=B.useRef(null),I=B.useRef(null),H=B.useRef(v),O=B.useRef(F),X=B.useRef(!1);kf(()=>{let P=Tf.init();return P.then(N=>(D.current=N)&&L(!1)).catch(N=>(N==null?void 0:N.type)!=="cancelation"&&console.error("Monaco initialization: error:",N)),()=>A.current?j():P.cancel()}),nn(()=>{let P=A.current.getModifiedEditor();P.getOption(D.current.editor.EditorOption.readOnly)?P.setValue(n||""):n!==P.getValue()&&(P.executeEdits("",[{range:P.getModel().getFullModelRange(),text:n||"",forceMoveMarkers:!0}]),P.pushUndoStop())},[n],p),nn(()=>{var P,N;(N=(P=A.current)==null?void 0:P.getModel())==null||N.original.setValue(e||"")},[e],p),nn(()=>{let{original:P,modified:N}=A.current.getModel();D.current.editor.setModelLanguage(P,r||t||"text"),D.current.editor.setModelLanguage(N,i||t||"text")},[t,r,i],p),nn(()=>{var P;(P=D.current)==null||P.editor.setTheme(c)},[c],p),nn(()=>{var P;(P=A.current)==null||P.updateOptions(m)},[m],p);let Y=B.useCallback(()=>{var R;if(!D.current)return;O.current(D.current);let P=Xt(D.current,e||"",r||t||"text",a||""),N=Xt(D.current,n||"",i||t||"text",o||"");(R=A.current)==null||R.setModel({original:P,modified:N})},[t,n,i,e,r,a,o]),J=B.useCallback(()=>{var P;!X.current&&I.current&&(A.current=D.current.editor.createDiffEditor(I.current,{automaticLayout:!0,...m}),Y(),(P=D.current)==null||P.editor.setTheme(c),y(!0),X.current=!0)},[m,c,Y]);B.useEffect(()=>{p&&H.current(A.current,D.current)},[p]),B.useEffect(()=>{!w&&!p&&J()},[w,p,J]),nn(()=>{if(A.current&&D.current){let P=A.current.getOriginalEditor(),N=Xt(D.current,e||"",r||t||"text",a||"");N!==P.getModel()&&P.setModel(N)}},[a],p),nn(()=>{if(A.current&&D.current){let P=A.current.getModifiedEditor(),N=Xt(D.current,n||"",i||t||"text",o||"");N!==P.getModel()&&P.setModel(N)}},[o],p);function j(){var N,R,T,f;let P=(N=A.current)==null?void 0:N.getModel();s||((R=P==null?void 0:P.original)==null||R.dispose()),u||((T=P==null?void 0:P.modified)==null||T.dispose()),(f=A.current)==null||f.dispose()}return Un.createElement(_f,{width:E,height:h,isEditorReady:p,loading:g,_ref:I,className:k,wrapperProps:b})}var Lh=Ih;B.memo(Lh);function Ch(e){let n=B.useRef();return B.useEffect(()=>{n.current=e},[e]),n.current}var Nh=Ch,$i=new Map;function Mh({defaultValue:e,defaultLanguage:n,defaultPath:t,value:r,language:i,path:a,theme:o="light",line:s,loading:u="Loading...",options:c={},overrideServices:g={},saveViewState:m=!0,keepCurrentModel:h=!1,width:E="100%",height:k="100%",className:b,wrapperProps:F={},beforeMount:v=Br,onMount:p=Br,onChange:y,onValidate:w=Br}){let[L,A]=B.useState(!1),[D,I]=B.useState(!0),H=B.useRef(null),O=B.useRef(null),X=B.useRef(null),Y=B.useRef(p),J=B.useRef(v),j=B.useRef(),P=B.useRef(r),N=Nh(a),R=B.useRef(!1),T=B.useRef(!1);kf(()=>{let U=Tf.init();return U.then($=>(H.current=$)&&I(!1)).catch($=>($==null?void 0:$.type)!=="cancelation"&&console.error("Monaco initialization: error:",$)),()=>O.current?S():U.cancel()}),nn(()=>{var $,K,V,q;let U=Xt(H.current,e||r||"",n||i||"",a||t||"");U!==(($=O.current)==null?void 0:$.getModel())&&(m&&$i.set(N,(K=O.current)==null?void 0:K.saveViewState()),(V=O.current)==null||V.setModel(U),m&&((q=O.current)==null||q.restoreViewState($i.get(a))))},[a],L),nn(()=>{var U;(U=O.current)==null||U.updateOptions(c)},[c],L),nn(()=>{!O.current||r===void 0||(O.current.getOption(H.current.editor.EditorOption.readOnly)?O.current.setValue(r):r!==O.current.getValue()&&(T.current=!0,O.current.executeEdits("",[{range:O.current.getModel().getFullModelRange(),text:r,forceMoveMarkers:!0}]),O.current.pushUndoStop(),T.current=!1))},[r],L),nn(()=>{var $,K;let U=($=O.current)==null?void 0:$.getModel();U&&i&&((K=H.current)==null||K.editor.setModelLanguage(U,i))},[i],L),nn(()=>{var U;s!==void 0&&((U=O.current)==null||U.revealLine(s))},[s],L),nn(()=>{var U;(U=H.current)==null||U.editor.setTheme(o)},[o],L);let f=B.useCallback(()=>{var U;if(!(!X.current||!H.current)&&!R.current){J.current(H.current);let $=a||t,K=Xt(H.current,r||e||"",n||i||"",$||"");O.current=(U=H.current)==null?void 0:U.editor.create(X.current,{model:K,automaticLayout:!0,...c},g),m&&O.current.restoreViewState($i.get($)),H.current.editor.setTheme(o),A(!0),R.current=!0}},[e,n,t,r,i,a,c,g,m,o]);B.useEffect(()=>{L&&Y.current(O.current,H.current)},[L]),B.useEffect(()=>{!D&&!L&&f()},[D,L,f]),P.current=r,B.useEffect(()=>{var U,$;L&&y&&((U=j.current)==null||U.dispose(),j.current=($=O.current)==null?void 0:$.onDidChangeModelContent(K=>{T.current||y(O.current.getValue(),K)}))},[L,y]),B.useEffect(()=>{if(L){let U=H.current.editor.onDidChangeMarkers($=>{var V;let K=(V=O.current.getModel())==null?void 0:V.uri;if(K&&$.find(q=>q.path===K.path)){let q=H.current.editor.getModelMarkers({resource:K});w==null||w(q)}});return()=>{U==null||U.dispose()}}return()=>{}},[L,w]);function S(){var U,$;(U=j.current)==null||U.dispose(),h?m&&$i.set(a,O.current.saveViewState()):($=O.current.getModel())==null||$.dispose(),O.current.dispose()}return Un.createElement(_f,{width:E,height:k,isEditorReady:L,loading:u,_ref:X,className:b,wrapperProps:F})}var Ph=Mh,Rh=B.memo(Ph),Oh=Rh;let xo=!1;const Uh=e=>{if(xo||e.languages.getLanguages().some(({id:n})=>n==="jass")){xo=!0;return}e.languages.register({id:"jass",extensions:[".j",".jass",".vjass"]}),e.languages.setMonarchTokensProvider("jass",{defaultToken:"",tokenPostfix:".jass",keywords:["and","array","call","constant","debug","else","elseif","endfunction","endif","endloop","endmethod","endstruct","endglobals","endlibrary","endscope","extends","function","globals","if","implements","initializer","integer","library","loop","method","module","native","not","nothing","or","private","public","return","scope","set","static","struct","takes","then","type","until","uses","while","returns","local"],operators:["=","==","!=","<",">","<=",">=","+","-","*","/","and","or","not"],tokenizer:{root:[[/\/\/!.*/,"annotation"],[/\/\/.*/,"comment"],[/\/\*/,"comment","@comment"],[/[{}()[\]]/,"@brackets"],[/[;,.]/,"delimiter"],[/[0-9]+(\.[0-9]+)?/,"number"],[/[a-zA-Z_$][\w$]*/,{cases:{"@keywords":"keyword","@default":"identifier"}}],[/[=><!+*/-]/,{cases:{"@operators":"operator","@default":""}}],[/["']([^"'\\]|\\.)*["']/,"string"],[/\s+/,"white"]],comment:[[/[^*/]+/,"comment"],[/\*\//,"comment","@pop"],[new RegExp("[*/]"),"comment"]]}}),e.languages.setLanguageConfiguration("jass",{comments:{lineComment:"//",blockComment:["/*","*/"]},brackets:[["{","}"],["(",")"],["[","]"]],autoClosingPairs:[{open:"(",close:")"},{open:"[",close:"]"},{open:'"',close:'"'}]}),xo=!0};let bo=!1;const Fh=e=>{if(bo||e.languages.getLanguages().some(({id:n})=>n==="lua")){bo=!0;return}e.languages.register({id:"lua",extensions:[".lua"]}),e.languages.setMonarchTokensProvider("lua",{keywords:["and","break","do","else","elseif","end","false","for","function","goto","if","in","local","nil","not","or","repeat","return","then","true","until","while"],tokenizer:{root:[[/--\[\[/,{token:"comment",next:"@comment"}],[/--.*$/,"comment"],[/[a-zA-Z_][\w]*/,{cases:{"@keywords":"keyword","@default":"identifier"}}],[/\d+(?:\.\d+)?/,"number"],[/[{}()[\]]/,"@brackets"],[/[=<>~]=|\.\.|[+\-*%#^<>=/]/,"operator"],[/[;,.:]/,"delimiter"],[/'([^'\\]|\\.)*'/,"string"],[/"([^"\\]|\\.)*"/,"string"]],comment:[[/\]\]/,{token:"comment",next:"@pop"}],[/./,"comment"]]}}),e.languages.setLanguageConfiguration("lua",{comments:{lineComment:"--",blockComment:["--[[","]]"]},brackets:[["{","}"],["[","]"],["(",")"]],autoClosingPairs:[{open:"(",close:")"},{open:"[",close:"]"},{open:"{",close:"}"},{open:'"',close:'"'},{open:"'",close:"'"}]}),bo=!0},Sa=e=>{var t,r,i;let n=((t=e[0])==null?void 0:t.text)==="."?1:0;if(((r=e[n++])==null?void 0:r.kind)!=="word")return!1;for(;n<e.length;){const a=e[n++].text;if(a==="(")return!0;if(a==="."||a===":"){if(((i=e[n++])==null?void 0:i.kind)!=="word")return!1}else if(a==="["){let o=1;for(;n<e.length&&o;){const s=e[n++].text;s==="["&&o++,s==="]"&&o--}if(o)return!1}else return!1}return!1},$h={"'":"'","\\":"\\",n:`
`,r:"\r",t:"	"},Df=e=>{if(e.kind!=="string"||!e.text.startsWith("'")||!e.text.endsWith("'"))return;let n="";for(let t=1;t<e.text.length-1;t++){const r=e.text[t];if(r==="\\"&&++t===e.text.length-1)return;const i=r==="\\"?$h[e.text[t]]:r;if(i===void 0||i.charCodeAt(0)>127)return;n+=i}return n},ee=(e,n="jass")=>{const t=[];let r=0;for(;r<e.length;){const i=r,a=e[r];if(/\s/.test(a)){r++;continue}if(n==="lua"&&e.startsWith("--[[",r)){const o=e.indexOf("]]",r+4);r=o<0?e.length:o+2,t.push({kind:"comment",text:e.slice(i,r),start:i,end:r});continue}if(e.startsWith(n==="lua"?"--":"//",r)||n==="jass"&&e.startsWith("--!",r)){for(r+=2;r<e.length&&e[r]!==`
`;)r++;t.push({kind:"comment",text:e.slice(i,r),start:i,end:r});continue}if(n==="jass"&&e.startsWith("/*",r)){for(r+=2;r<e.length&&!e.startsWith("*/",r);)r++;r=Math.min(e.length,r+2),t.push({kind:"comment",text:e.slice(i,r),start:i,end:r});continue}if(a==='"'||a==="'"){const o=a;for(r++;r<e.length;)if(e[r]==="\\")r+=2;else if(e[r++]===o)break;t.push({kind:"string",text:e.slice(i,r),start:i,end:r});continue}if(/[A-Za-z_$]/.test(a)){for(r++;r<e.length&&/[A-Za-z0-9_$]/.test(e[r]);)r++;t.push({kind:"word",text:e.slice(i,r),start:i,end:r});continue}if("+-*/=<>!&|".includes(a)){r++,r<e.length&&"=<>|&".includes(e[r])&&r++,t.push({kind:"operator",text:e.slice(i,r),start:i,end:r});continue}r++,t.push({kind:"other",text:a,start:i,end:r})}return t},Gh=e=>ee(e).filter(n=>n.kind==="comment"&&n.text.startsWith("/*")).reduceRight((n,t)=>{const r=e.lastIndexOf(`
`,t.start-1)+1,i=e.indexOf(`
`,t.end),a=e.slice(r,t.start).trim(),o=e.slice(t.end,i<0?void 0:i).trim(),s=t.text.slice(2,-2).split(`
`),u=a&&o?" ":o?`
`.repeat(s.length-1)+" ":s.map(c=>`//${c}`).join(`
`);return n.slice(0,t.start)+u+n.slice(t.end)},e),jh=new Map([["real","number"],["code","function"]]),At=e=>jh.get(e)??e,zh=e=>(e==null?void 0:e.kind)==="word",wf=e=>{switch(e){case"integer":case"real":return"__jarray(0)";case"boolean":return"__jarray(false)";case"string":return"__jarray('')";default:return"{}"}},Vr=e=>ee(e).filter(n=>n.kind!=="comment"),Yu=(e,n)=>n.reduceRight((t,[r,i,a])=>t.slice(0,r)+a+t.slice(i),e),qe=(e,n=!1,t=!1,r=new Set)=>{var g;const i=e.trim(),a=ee(i).filter(m=>m.kind!=="comment"),o=[];for(const[m,h]of a.entries()){h.kind==="word"&&h.text==="null"&&o.push([h.start,h.end,"nil"]),h.kind==="word"&&h.text==="function"&&((g=a[m+1])==null?void 0:g.kind)==="word"&&o.push([h.start,a[m+1].start,""]);const E=Df(h);(E==null?void 0:E.length)===1&&o.push([h.start,h.end,String(E.charCodeAt(0))]),(E==null?void 0:E.length)===4&&o.push([h.start,h.end,`FourCC(${h.text})`]),h.kind==="operator"&&h.text==="!="&&o.push([h.start,h.end,"~="]),n&&h.kind==="operator"&&h.text==="/"&&o.push([h.start,h.end,"//"])}const s=Yu(i,o),u=ee(s).filter(m=>m.kind!=="comment"),c=[];for(let m=0;m<u.length;m++){const h=u[m];if(h.kind!=="operator"||h.text!=="+")continue;const E=u[m-1],k=u[m+1],b=(E==null?void 0:E.kind)==="string"||(k==null?void 0:k.kind)==="string"||(E==null?void 0:E.kind)==="word"&&r.has(E.text)||(k==null?void 0:k.kind)==="word"&&r.has(k.text);(t||b)&&c.push([h.start,h.end,".."])}return Yu(s,c).trim()},Hh=(e,n,t)=>{var s,u,c,g;const r=[],i=new Set,a=new Set,o=[];if(((s=e[n])==null?void 0:s.text)==="nothing")return{names:r,integers:i,strings:a,annotations:o};for(let m=n;m<t;){if(e[m].text===","){m++;continue}const h=(u=e[m])==null?void 0:u.text,E=((c=e[m+1])==null?void 0:c.text)==="array",k=(g=e[m+(E?2:1)])==null?void 0:g.text;if(!h||!k)break;r.push(k),h==="integer"&&i.add(k),h==="string"&&a.add(k),o.push({name:k,type:`${At(h)}${E?"[]":""}`}),m+=E?3:2}return{names:r,integers:i,strings:a,annotations:o}},Ku=e=>{const n=ee(e).find(t=>t.kind==="comment");return n?e.slice(0,n.start).trimEnd():e},Bh=(e,n)=>{const t=new Map,r=[],i=e.map(o=>{var s;return(s=Vr(o)[0])==null?void 0:s.text});let a;for(const[o,s]of i.entries()){if(!s)continue;const u=r.at(-1);u&&u.first===void 0&&(u.first=o),s==="loop"&&r.push({start:o}),s==="endloop"&&u&&(r.pop(),u.first!==void 0&&i[u.first]==="exitwhen"?t.set(u.start,{index:u.first,kind:"head",end:o}):!n&&a!==void 0&&i[a]==="exitwhen"&&t.set(u.start,{index:a,kind:"tail",end:o})),a=o}return t},Vh=e=>{var t,r;const n=Vr(e);if(((t=n[0])==null?void 0:t.text)==="not"&&((r=n[1])==null?void 0:r.text)==="("){let i=0;for(const[a,o]of n.entries())if(o.text==="("&&i++,o.text===")"&&--i===0){if(a===n.length-1)return e.slice(n[1].start);break}}return`not (${e})`},fr=(e,n={})=>{var k,b,F,v,p,y,w,L,A,D,I,H,O;const t=" ".repeat(n.spacing??4),r=e.split(/\r\n|\n|\r/),i=Bh(r,n.avoidRepeatUntil??!1),a=new Map([...i.values()].map(X=>[X.index,X])),o=new Map,s=[],u=new Set(n.integerNames),c=new Set(n.stringNames);let g=0,m="nothing",h=!1;const E=(X,Y=g)=>s.push(t.repeat(Math.max(0,Y))+X);for(const[X,Y]of r.entries()){const J=Ku(Y);let j=J.trimStart();const P=Y.slice(Y.indexOf(J)+J.length).trim();let N=Vr(j);if(N.length===0){P?E("--"+P.slice(2)):s.length&&s.at(-1)!==""&&s.push("");continue}if(N[0].text==="static"&&((k=N[1])==null?void 0:k.text)==="if"&&(j=j.slice(N[1].start),N=Vr(j)),N[0].text==="debug"&&N[1]){if(n.commentDebug!==!1){E("-- "+j);continue}j=j.slice(N[1].start),N=Vr(j)}const R=N[0].text;if(R==="function"&&((b=N[1])==null?void 0:b.text)==="("){E(qe(j,!1,!1,c));continue}if(R==="function"||R==="native"&&n.deleteNatives===!1){const T=N.findIndex($=>$.text==="takes"),f=N.findIndex($=>$.text==="returns"),S=((F=N[1])==null?void 0:F.text)??"anonymous",U=Hh(N,T+1,f);if(m=((v=N[f+1])==null?void 0:v.text)??"nothing",U.integers.forEach($=>u.add($)),U.strings.forEach($=>c.add($)),n.useAlias){const $=U.annotations.map(({name:V,type:q})=>`${V}: ${q}`).join(", "),K=m==="nothing"?"":`:${At(m)}`;($||K)&&E(`---@type fun(${$})${K}`,0)}else U.annotations.forEach(({name:$,type:K})=>E(`---@param ${$} ${K}`,0)),m!=="nothing"&&E(`---@return ${At(m)}`,0);if(R==="native"){E(`function ${S}(${U.names.join(", ")}) end -- native stub`,0),u.clear(),c.clear(),m="nothing";continue}E(`function ${S}(${U.names.join(", ")})`,0),g=1;continue}if(R==="endfunction"){g=0,E("end",0),u.clear(),c.clear(),m="nothing";continue}if(R==="globals"){h=!0;continue}if(R==="endglobals"){h=!1;continue}if(R==="native"){E("-- "+J);continue}if(R==="hook"&&N[1]&&N[2]){E(`vJass.hook('${N[1].text}', ${j.slice(N[2].start)})`);continue}if(!(R==="keyword"||((p=N[1])==null?void 0:p.text)==="keyword")){if(R==="type"&&((y=N[2])==null?void 0:y.text)==="extends"){E(`---@class ${N[1].text}: ${At(((w=N[3])==null?void 0:w.text)??"handle")}`);continue}if(h&&zh(N[0])){const T=R==="private"||R==="public"?R:void 0,f=T?1:0,S=((L=N[f])==null?void 0:L.text)==="constant",U=f+Number(S),$=(A=N[U])==null?void 0:A.text,K=((D=N[U+1])==null?void 0:D.text)==="array",V=(I=N[U+(K?2:1)])==null?void 0:I.text;if(V){const q=N.find($e=>$e.text==="=");$==="integer"&&u.add(V),$==="string"&&c.add(V);const le=q?qe(j.slice(q.end),$==="integer",$==="string",c):K?wf($):"nil";if(E(`${T?"local ":""}${V} = ${le}`,0),T==="public"&&n.publicPrefix){const $e=`'${n.publicPrefix}${V}'`;E(S||K?`_G[${$e}] = ${V}`:`GlobalRemap(${$e}, function() return ${V} end, function(value) ${V} = value end)`,0)}continue}}if(R==="local"){const T=((H=N[1])==null?void 0:H.text)??"any",f=((O=N[2])==null?void 0:O.text)??"value",S=j.indexOf("=");T==="integer"&&u.add(f),T==="string"&&c.add(f),E(`local ${f}${S>=0?` = ${qe(j.slice(S+1),T==="integer",T==="string",c)}`:""}`);continue}if(R==="set"||R==="call"){const T=R==="set"?N.find(S=>S.kind==="operator"&&S.text==="="):void 0,f=j.slice(R.length,T==null?void 0:T.start).trim();E(T?`${qe(f)} = ${qe(j.slice(T.end),u.has(f),c.has(f),c)}`:qe(f,!1,!1,c));continue}if(R==="return"){const T=j.slice(6).trim();E(T?`return ${qe(T,m==="integer",m==="string",c)}`:"return");continue}if(R==="if"){const T=N.find(f=>f.kind==="word"&&f.text==="then");E(`if ${qe(j.slice(2,T==null?void 0:T.start),!1,!1,c)} then`),g++;continue}if(R==="elseif"){g--;const T=N.find(f=>f.kind==="word"&&f.text==="then");E(`elseif ${qe(j.slice(6,T==null?void 0:T.start),!1,!1,c)} then`),g++;continue}if(R==="else"){g--,E("else"),g++;continue}if(R==="endif"||R==="endloop"){g--;const T=R==="endloop"?o.get(X):void 0;E(T===void 0?"end":`until ${T}`);continue}if(R==="loop"){const T=i.get(X);if((T==null?void 0:T.kind)==="head"){const f=Ku(r[T.index]).trimStart(),S=qe(f.slice(8),!1,!1,c);E(`while ${Vh(S)} do`)}else E((T==null?void 0:T.kind)==="tail"?"repeat":"while true do");g++;continue}if(R==="exitwhen"){const T=qe(j.slice(8),!1,!1,c),f=a.get(X);(f==null?void 0:f.kind)==="tail"&&o.set(f.end,T),f||E(`if ${T} then break end`);continue}E(qe(j,!1,!1,c))}}for(;s.at(-1)==="";)s.pop();return s.join(`
`)},Wh=e=>{const n=new Set(["library","endlibrary","scope","endscope","struct","endstruct","module","endmodule","//!","textmacro","zinc"]);return!e.includes("//!")&&!ee(e).some(t=>t.kind==="word"&&n.has(t.text))},Af={globals:["endglobals"],function:["endfunction"],method:["endmethod","endfunction"],library:["endlibrary"],scope:["endscope"],struct:["endstruct"],module:["endmodule"],interface:["endinterface"],textmacro:["endtextmacro"],zinc:["endzinc"],novjass:["endnovjass"]},Yh=new Set(["globals","function","method","library","scope","struct","module","interface","textmacro","zinc","novjass"]),Pr=(e,n)=>{const t=e.lastIndexOf(`
`,n-1);return t<0?0:t+1},Al=(e,n)=>{const t=e.indexOf(`
`,n);return t<0?e.length:t},Da=(e,n)=>e.slice(0,n).split(`
`).length,Kh=(e,n)=>{const t=Pr(e,n.start),r=Al(e,n.start);return ee(e.slice(t,r)).filter(i=>i.kind!=="comment")},Jh=e=>{if(e.kind!=="comment")return;const n=e.text.trim();if(!n.startsWith("//!")&&!n.startsWith("--!"))return;const t=n.slice(3).trim().split(" ").filter(Boolean);return{command:t[0]??"",words:t}},Qh=(e,n)=>{if(n==="textmacro")return"textmacro";if(n==="zinc")return"zinc";if(n==="novjass")return"novjass";const t=e.map(o=>o.text);if(t[0]==="globals")return"globals";const r=t.indexOf("function"),i=t.slice(0,Math.max(r,0));if(r>=0&&(r===0||i.every(o=>["private","public","stub","constant"].includes(o))))return t[r+1]==="interface"?"interface":"function";if(t.includes("method"))return"method";if(t[0]==="library"||t[1]==="library")return"library";if(t[0]==="scope"||t[1]==="scope")return"scope";if(t[0]==="struct"||t[1]==="struct")return"struct";if(t[0]==="module"||t[1]==="module")return"module";if(t[0]==="interface"||t[1]==="interface")return"interface"},Xh=e=>{for(const[n,t]of Object.entries(Af))if(t!=null&&t.includes(e))return n},Ju=(e,n,t,r)=>({kind:e,header:n.slice(t,r).trimEnd(),body:"",children:[],location:{start:t,end:r,line:Da(n,t)},bodyLocation:{start:r,end:r,line:Da(n,r)}}),Zh=e=>{var s;const n={kind:"program",source:e,children:[],diagnostics:[]},t=[],r=ee(e),i=u=>{var g;const c=(g=t.at(-1))==null?void 0:g.node;c?c.children.push(u):n.children.push(u)};for(const u of r){const c=Kh(e,u);if(!(u.start===Pr(e,u.start)||e.slice(Pr(e,u.start),u.start).trim()===""))continue;const m=Jh(u);if(((s=t.at(-1))==null?void 0:s.node.kind)==="novjass"&&(m==null?void 0:m.command)!=="endnovjass")continue;if(m){m.command==="endzinc"||m.command==="endnovjass"||m.command==="endtextmacro"?o(m.command.slice(3),u):Yh.has(m.command)&&a(m.command,u.start,u.end);continue}if(u.kind!=="word")continue;const h=u.text,E=Xh(h);if(E){o(E,u);continue}const k=Qh(c);k&&(k==="interface"&&c.some(F=>F.text==="function")&&c.some(F=>F.text==="interface")?i(Ju(k,e,Pr(e,u.start),Al(e,u.start))):a(k,Pr(e,u.start),Al(e,u.start)))}for(const u of t)n.diagnostics.push(`Unclosed ${u.node.kind} at line ${u.node.location.line}`),u.node.body=e.slice(u.node.bodyLocation.start),u.node.location.end=e.length,u.node.bodyLocation.end=e.length;return n;function a(u,c,g){const m=Ju(u,e,c,g);m.bodyLocation.start=Math.min(e.length,g+(e[g]===`
`?1:0)),i(m),t.push({node:m,closeWords:Af[u]??[]})}function o(u,c){const g=t.at(-1);if(!g){n.diagnostics.push(`Unexpected ${c.text} at line ${Da(e,c.start)}`);return}if(!g.closeWords.includes(c.text)&&u!==g.node.kind){n.diagnostics.push(`Expected ${g.closeWords.join(" or ")} but found ${c.text} at line ${Da(e,c.start)}`);return}t.pop();const m=c.end;g.node.body=e.slice(g.node.bodyLocation.start,c.start),g.node.location.end=m,g.node.bodyLocation.end=c.start}},qh=new Set(["zinc","textmacro"]),Nt=e=>ee(e).filter(n=>n.kind==="word"||n.kind==="other").map(n=>n.text),ze=(e,n,t)=>e.split(`
`).map(r=>r.trim()?t.repeat(n)+r:r).join(`
`),Wr=(e,n,t)=>ee(e).filter(i=>i.kind==="word"&&i.text===n).map(i=>[i.start,i.end,t]).reduceRight((i,[a,o,s])=>i.slice(0,a)+s+i.slice(o),e),ev=new Set(["and","or","not","if","elseif","exitwhen","return","set","call"]),nv=(e,n,t,r)=>{var o,s,u,c,g,m,h,E,k;if(!n.receiver)return e;const i=ee(e).filter(b=>b.kind!=="comment"),a=[];for(let b=0;b<i.length;b++){const F=i[b];if(F.kind!=="word")continue;const v=i[b-1],p=((o=i[b+1])==null?void 0:o.text)==="(";if((v==null?void 0:v.text)==="."||(v==null?void 0:v.text)===":"){const y=i[b-2];if(!(y&&(y.kind==="word"&&!ev.has(y.text)||y.text===")"||y.text==="]"))&&v.text==="."){const A=((s=n.staticFields)==null?void 0:s.has(F.text))||p&&((u=n.staticMethods)==null?void 0:u.has(F.text))||!t?n.receiver:"self",D=A==="self"&&p?":":".";a.push([v.start,v.end,`${A}${D}`])}else v.text==="."&&(y==null?void 0:y.text)==="self"&&t&&p&&((c=n.instanceMethods)!=null&&c.has(F.text))&&((g=i[b-3])==null?void 0:g.text)!=="."&&a.push([v.start,v.end,":"]);continue}r.has(F.text)||((m=n.staticFields)!=null&&m.has(F.text)||p&&((h=n.staticMethods)!=null&&h.has(F.text))?a.push([F.start,F.start,`${n.receiver}.`]):t&&p&&((E=n.instanceMethods)!=null&&E.has(F.text))?a.push([F.start,F.start,"self:"]):t&&((k=n.fields)!=null&&k.has(F.text))&&a.push([F.start,F.start,"self."]))}return a.reduceRight((b,[F,v,p])=>b.slice(0,F)+p+b.slice(v),e)},xf=e=>{const n=ee(e).filter(u=>u.kind!=="comment").map(u=>u.text),t=n.indexOf("function"),r=n.indexOf("method"),i=t>=0?t:r,a=i>=0?n[i+1]:void 0,o=n.indexOf("takes"),s=n.indexOf("returns");if(!(!a||o<0||s<0))return{name:a==="operator"?n.slice(i+2,o).join(""):a,isOperator:a==="operator",parameters:n.slice(o+1,s),returnType:n[s+1]??"nothing",isPrivate:n.slice(0,i).includes("private"),isPublic:n.slice(0,i).includes("public")}},tv=e=>{const n=Nt(e),t=n.findIndex(u=>u==="library"||u==="scope"),r=n[t+1]??"Anonymous",i=n.indexOf("initializer"),a=n.findIndex((u,c)=>c>t&&["requires","needs","uses"].includes(u)),o=i>=0?n[i+1]:void 0,s=[];if(a>=0){const u=n.slice(a+1).filter(c=>c!==",");for(let c=0;c<u.length;c++){const g=u[c]==="optional",m=g?u[++c]:u[c];m&&s.push({name:m,optional:g})}}return{name:r,initializer:o,requirements:s}},rv=e=>{const n=[];for(let t=0;t<e.length;){if(e[t]===","){t++;continue}const r=e[t],i=e[t+1]==="array",a=e[t+(i?2:1)];if(!r||!a||r==="nothing")break;n.push({name:a,type:`${At(r)}${i?"[]":""}`}),t+=i?3:2}return n},Qu=new Set(["call","debug","else","elseif","end","endif","endloop","exitwhen","if","local","loop","return","set","then","while"]),bf=e=>{var u,c;const n=ee(e).filter(g=>g.kind!=="comment"),t=n.filter(g=>g.kind==="word").map(g=>g.text);if(n.length<2||Qu.has(t[0]??"")||t.includes("function")||t.includes("method"))return;let r=0;for(;["constant","private","public","readonly","static","stub"].includes(t[r]??"");)r++;const i=t[r];if(!i||Qu.has(i)||i==="keyword")return;const a=t[r+1]==="array",o=t[r+(a?2:1)];if(!i||!o||!/^[A-Za-z_$][\w$]*$/u.test(o)||((u=n[r+(a?2:1)])==null?void 0:u.text)!==o)return;const s=n.find(g=>g.kind==="operator"&&g.text==="=");return{name:o,isPrivate:t.slice(0,r).includes("private"),isStatic:t.slice(0,r).includes("static"),type:`${At(i)}${a?"[]":""}`,value:s?qe(e.slice(s.end,(c=n.at(-1))==null?void 0:c.end)):a?wf(i):"nil"}},Xu=(e,n,t)=>{const r=" ".repeat(t.spacing??4);return e.split(/\r?\n/u).map(i=>{var u;const a=i.trim();if(!a)return"";const o=Nt(a);if(o[1]==="keyword"||o[0]==="keyword")return"";if(o[0]==="implement"){const c=o[o[1]==="optional"?2:1];return c?`${r.repeat(n.indent)}vJass.implement('${c}', ${n.scopePrefix??"''"}, ${n.receiver})`:""}const s=bf(a);if(s&&n.receiver){const c=Wr(s.value,"thistype",n.receiver),g=Wr(s.type,"thistype",n.receiver),m=(u=n.privateFields)!=null&&u.has(s.name)?`local ${s.name}`:`${n.receiver}.${s.name}`;return`${r.repeat(n.indent)}${m} = ${c} ---@type ${g}`}return ze(fr(a,t),n.indent,r)}).join(`
`)},iv=(e,n,t,r)=>{var X;const i=" ".repeat(r.spacing??4),a=Nt(n.header),o=a.includes("module")?"module":"struct",s=a.indexOf(o),u=a[s+1]??"Anonymous",c=a.slice(0,s).find(Y=>Y==="public"||Y==="private")??"",g=a.indexOf("extends"),m=g>=0&&a[g+1]!=="array"?a[g+1]:"",h=new Map,E=new Set,k=new Map,b=Y=>{Y.split(/\r?\n/u).forEach(J=>{const j=bf(J.trim());if(j){const P=o==="module"&&j.isPrivate?k:h;P.set(j.name,j.type),j.isStatic&&P===h&&E.add(j.name)}})};let F=n.bodyLocation.start;for(const Y of n.children)b(e.source.slice(F,Y.location.start)),F=Y.location.end;b(e.source.slice(F,n.bodyLocation.end));const v=new Map,p=new Set,y=new Set;for(const Y of n.children){const J=Nt(Y.header),j=J.indexOf("method");if(j<0)continue;const P=J.slice(0,j),N=P.includes("static");if(J[j+1]==="operator"){const R=(X=xf(Y.header))==null?void 0:X.name;if(R&&!R.startsWith("[")){const T=R.endsWith("=")?R.slice(0,-1):R;h.set(T,"any"),N&&E.add(T)}continue}o==="module"&&P.includes("private")?v.set(J[j+1],N):N?y.add(J[j+1]):p.add(J[j+1])}const w={...t,indent:t.indent+1,className:u,classKind:o,receiver:o==="module"?"thistype":u,instanceMethods:p,staticMethods:y,staticFields:E,fields:h,privateFields:k,privateMethods:v},L=[];let A=n.bodyLocation.start;for(const Y of n.children){const J=e.source.slice(A,Y.location.start);J.trim()&&L.push(Xu(J,w,r));const j=Lf(e,Y,w,r);j&&L.push(j),A=Y.location.end}const D=e.source.slice(A,n.bodyLocation.end);D.trim()&&L.push(Xu(D,w,r));const I=L.filter(Boolean).join(`
`);if(o==="module")return ze([`vJass.module('${u}', '${c}', ${t.scopePrefix??"''"}, function(private, thistype)`,I,"end)"].join(`
`),t.indent,i);const H=`${c==="private"?"local ":""}${u} = Struct(${m}) ---@class ${u}${m?` : ${m}`:""}`,O=c==="public"&&t.publicPrefix?`${i.repeat(t.indent)}_G['${t.publicPrefix}${u}'] = ${u}`:"";return[ze(H,t.indent,i),O,I].filter(Boolean).join(`
`)},av=(e,n,t)=>{const r=" ".repeat(t.spacing??4),i=Nt(e.header),a=i.includes("function"),o=a?i[i.indexOf("interface")+1]??"Anonymous":i.at(-1)??"Anonymous",s=e.body.trim();return ze(a?`---@class ${o}:function --`:[`local ${o} = vJass.interface(true) ---@class ${o}`,s?`--[[${s}]]`:""].filter(Boolean).join(`
`),n.indent,r)},ov=(e,n,t)=>{var O,X,Y,J,j,P,N,R;const r=xf(e.header);if(!r)return;const i=" ".repeat(t.spacing??4),a=T=>n.receiver?Wr(T,"thistype",n.receiver):T,o=rv(r.parameters).map(({name:T,type:f})=>({name:T,type:a(f)})),s=a(At(r.returnType)),u=Nt(e.header),c=e.kind==="method"||!!(n.classKind&&u.includes("method")),g=u.indexOf("method"),m=g>=0&&u.slice(0,g).includes("static"),h=c&&(!m||r.isOperator),E=h?[{name:"self",type:n.receiver??"thistype"},...o]:o,k=t.useAlias?`---@type fun(${E.map(({name:T,type:f})=>`${T}: ${f}`).join(", ")})${r.returnType==="nothing"?"":`:${s}`}`:[...E.map(({name:T,type:f})=>`---@param ${T} ${f}`),...r.returnType==="nothing"?[]:[`---@return ${s}`]].join(`
`),b=!c&&r.isPublic&&n.publicPrefix?`${n.publicPrefix}${r.name}`:void 0,F=c&&((O=n.privateMethods)==null?void 0:O.has(r.name)),v=F||!c&&(r.isPrivate||b)?"local function":"function",p=c&&n.className&&!F?`${n.receiver}${m?".":":"}${r.name}`:r.name,y=new Set([...o.map(({name:T})=>T),...e.body.split(/\r?\n/u).flatMap(T=>{const f=ee(T).filter(S=>S.kind==="word").map(S=>S.text);return f[0]==="local"&&f[2]?[f[2]]:[]})]),w=nv(h?Wr(e.body,"this","self"):e.body,n,h,y),L=[...n.fields??new Map].filter(([,T])=>T==="integer").map(([T])=>{var f;return`${(f=n.staticFields)!=null&&f.has(T)?n.receiver:"self"}.${T}`}),A=[...n.fields??new Map].filter(([,T])=>T==="string").map(([T])=>{var f;return`${(f=n.staticFields)!=null&&f.has(T)?n.receiver:"self"}.${T}`});let D=n.receiver?Wr(w,"thistype",n.receiver):w;if((X=n.privateFields)!=null&&X.size||(Y=n.privateMethods)!=null&&Y.size){const T=ee(D);for(let f=T.length-1;f>=0;f--){const S=T[f];if(S.kind!=="word")continue;const U=(J=T[f-1])==null?void 0:J.text,$=U==="."||U===":",K=$?T[f-2]:void 0;if($&&(K==null?void 0:K.text)!=="self"&&(K==null?void 0:K.text)!=="thistype"||!$&&y.has(S.text))continue;const V=(j=n.privateMethods)==null?void 0:j.get(S.text);if(V===!1&&((P=T[f+1])==null?void 0:P.text)==="("&&(K||!m)){const q=T[f+1],le=((N=T[f+2])==null?void 0:N.text)===")"?"self":"self, ";D=D.slice(0,q.end)+le+D.slice(q.end)}K&&((R=n.privateFields)!=null&&R.has(S.text)||V!==void 0)&&(D=D.slice(0,K.start)+D.slice(S.start))}}const I=ze(fr(D,{...t,integerNames:L,stringNames:A}),1,i);if(r.isOperator&&n.receiver){const T=r.name.endsWith("="),f=E.map(({name:V})=>V).join(", "),S=r.name==="[]"||r.name==="[]=",U=T?"_setindex":"_getindex",$=T?"_operatorset":"_operatorget",K=S?`rawset(${n.receiver}, '${U}', function(${f})`:`${n.receiver}:${$}('${T?r.name.slice(0,-1):r.name}', function(${f})`;return ze([k,K,I,"end)"].filter(Boolean).join(`
`),n.indent,i)}const H=[k,`${v} ${p}(${(F?E:o).map(({name:T})=>T).join(", ")})`,I,"end",F&&m&&r.name==="onInit"?"private.onInit = onInit":"",b?`_G['${b}'] = ${r.name}`:""].filter(Boolean).join(`
`);return ze(H,n.indent,i)},If=(e,n,t,r,i=e.source.length,a=0)=>{const o=" ".repeat(r.spacing??4),s=[];let u=a;for(const g of n){const m=e.source.slice(u,g.location.start);m.trim()&&s.push(ze(fr(m,r),t.indent,o));const h=Lf(e,g,t,r);h&&s.push(h),u=g.location.end}const c=e.source.slice(u,i);return c.trim()&&s.push(ze(fr(c,r),t.indent,o)),s.filter(Boolean).join(`
`).trimEnd()},Lf=(e,n,t,r)=>{const i=" ".repeat(r.spacing??4);if(n.kind==="function"||n.kind==="method")return ov(n,t,r);if(n.kind==="globals"){const a=fr(`globals
${n.body}
endglobals`,{...r,publicPrefix:t.publicPrefix});return ze(a,t.indent,i)}if(n.kind==="library"||n.kind==="scope"){const a=tv(n.header),o=`${t.qualifiedPrefix??""}${a.name}`,s=`${o}${Nt(n.header)[0]==="public"?"_":"__"}`,u=a.requirements.map(h=>`${i}Require${h.optional?".optional":""} '${h.name}'`),c=[`OnInit(${n.kind==="library"?`'${a.name}', `:""}function()`,...u,`${i}LIBRARY_${a.name} = true`,`${i}local SCOPE_PREFIX = '${s}' ---@type string`],g=If(e,n.children,{indent:t.indent+1,scopePrefix:"SCOPE_PREFIX",qualifiedPrefix:s,publicPrefix:`${o}_`},r,n.bodyLocation.end,n.bodyLocation.start),m=a.initializer?`Require('Init vJass ${n.kind==="library"?"Libraries":"Scopes"}'); ${a.initializer}()`:"";return[ze(c.join(`
`),t.indent,i),g,ze(m,t.indent+1,i),ze("end)",t.indent,i)].filter(h=>h.trim()).join(`
`)}if(n.kind==="struct"||n.kind==="module")return iv(e,n,t,r);if(n.kind==="interface")return av(n,t,r);if(n.kind==="novjass"){const a=e.source.slice(n.location.start,n.location.end).split(`
`);return ze(a.map(o=>"-- "+o.trimEnd()).join(`
`),t.indent,i)}},lv=e=>{const n=t=>qh.has(t.kind)?!1:t.children.every(n);return e.children.every(n)},sv=(e,n={})=>({code:If(e,e.children,{indent:0},n),diagnostics:e.diagnostics}),Io=e=>{const n=e.trim();if(n.startsWith("//!")||n.startsWith("--!"))return n.slice(3).trim().split(/\s+/u).filter(Boolean)},uv=e=>e.split(",").map(n=>n.trim()).filter(Boolean),cv=e=>{if(!e.trim())return[];const n=[],t=ee(e);let r=0,i=0;for(const a of t)a.kind==="other"&&(["(","[","{"].includes(a.text)&&i++,[")","]","}"].includes(a.text)&&i--,!(a.text!==","||i!==0)&&(n.push(e.slice(r,a.start).trim()),r=a.end));return n.push(e.slice(r).trim()),n.map(a=>{const[o,s]=ee(a);if((o==null?void 0:o.kind)!=="string"||s||!a.startsWith('"')||!a.endsWith('"'))return a;let u="";for(let c=1;c<a.length-1;c++)a[c]==="\\"&&(a[c+1]==='"'||a[c+1]==="\\")&&c++,u+=a[c];return u})},dv=(e,n,t)=>(n.forEach((r,i)=>{const a=t[i]??"";e=e.split(`$${r}$`).join(a),e=e.split(`$${r}`).join(a)}),e),fv=e=>{const n=new Map,t=[],r=e.split(/\r?\n/u),i=[];for(let o=0;o<r.length;o++){const s=Io(r[o]);if(!s||s[0]!=="textmacro"){i.push(r[o]);continue}const u=s[1];if(!u){t.push(`Textmacro without a name at line ${o+1}`);continue}const c=s.indexOf("takes"),g=c>=0?uv(s.slice(c+1).join(" ")):[],m=[];let h=!1;for(o++;o<r.length;o++){const E=Io(r[o]);if((E==null?void 0:E[0])==="endtextmacro"){h=!0;break}m.push(r[o])}h||t.push(`Unclosed textmacro ${u} at line ${o+1}`),n.set(u,{arguments:g,body:m.join(`
`)})}let a=i.join(`
`);for(let o=0;o<16;o++){let s=!1;if(a=a.split(/\r?\n/u).map(u=>{const c=Io(u);if(!c||c[0]!=="runtextmacro")return u;let g=u.trim().slice(3).trim().slice(12).trim();const m=g.startsWith("optional ");m&&(g=g.slice(9).trim());const h=g.search(/[\s(]/u),E=g.slice(0,h>=0?h:g.length),k=u.indexOf("("),b=u.lastIndexOf(")"),F=k>=0&&b>k?u.slice(k+1,b):"";if(!E)return u;const v=n.get(E);if(!v){m||t.push(`Unresolved textmacro ${E}`);const w=u.slice(0,u.length-u.trimStart().length),L=F.trim()?`, ${F.trim()}`:"";return`${w}call vJass.runtextmacro("${E}"${L})`}s=!0;const p=cv(F),y=u.slice(0,u.length-u.trimStart().length);return dv(v.body,v.arguments,p).split(`
`).map(w=>w.trim()?y+w:w).join(`
`)}).join(`
`),!s)break}return{code:a,diagnostics:t}},gv={bool:"boolean",int:"integer",real:"real",void:"nothing"},Zt=e=>gv[e]??e,pv=e=>{let n=0;const t=ee(e).filter(a=>(a.text==="("&&n++,a.text===")"&&n--,a.kind==="other"&&["{","}",";"].includes(a.text)&&(a.text!==";"||n===0)));if(!t.length)return[e];const r=[];let i=0;for(const a of t)e.slice(i,a.start).trim()&&r.push(e.slice(i,a.start)),r.push(a.text),i=a.end;return e.slice(i).trim()&&r.push(e.slice(i)),r},mv=e=>e.split(",").map(n=>n.trim()).filter(Boolean).map(n=>{const t=ee(n).filter(a=>a.kind==="word").map(a=>a.text),r=Zt(t[0]??"handle"),i=t[1]??"value";return`${r} ${i}`}),hv=(e,n)=>{const t=e.indexOf("("),r=e.lastIndexOf(")");if(t<0||r<t)return;const i=e.slice(0,t).trim(),a=ee(i).filter(m=>m.kind==="word").map(m=>m.text),o=a.at(-1);if(!o)return;const s=e.indexOf("->",r),u=s>=0?Zt(e.slice(s+2).trim()):"nothing",c=mv(e.slice(t+1,r)),g=a.filter(m=>["public","private","static"].includes(m));return`${g.length?g.join(" ")+" ":""}${n} ${o} takes ${c.length?c.join(", "):"nothing"} returns ${u}`},vv=e=>{const n=ee(e).filter(t=>t.kind!=="comment");return n.some((t,r)=>{var i;return t.kind==="word"&&t.text==="function"&&((i=n[r+1])==null?void 0:i.text)==="("})},xn=e=>{var r,i,a,o,s,u;const n=ee(e),t=[];for(let c=0;c<n.length;c++){const g=n[c];if(g.kind==="operator"&&["&&","||"].includes(g.text)&&t.push([((r=n[c-1])==null?void 0:r.end)??g.start,((i=n[c+1])==null?void 0:i.start)??g.end,g.text==="&&"?" and ":" or "]),g.kind==="operator"&&g.text==="!"&&t.push([g.start,g.end,"not "]),g.text===":"&&((a=n[c-1])==null?void 0:a.kind)==="word"&&((o=n[c+1])==null?void 0:o.kind)==="word"){const m=n[c-1],h=n[c+1];t.push([m.start,h.end,`${h.text}[${m.text}]`]),c++}if(g.kind==="operator"&&["+=","-=","*=","/="].includes(g.text)&&((s=n[0])==null?void 0:s.kind)==="word"){const m=xn(e.slice(0,g.start)).trim();t.push([n[c-1].end,((u=n[c+1])==null?void 0:u.start)??g.end,` = ${m} ${g.text[0]} `])}}return t.reduceRight((c,[g,m,h])=>c.slice(0,g)+h+c.slice(m),e)},Lo=(e,n)=>{var t,r,i;return((t=e[n])==null?void 0:t.kind)==="word"&&((r=e[n+1])==null?void 0:r.text)==="["&&((i=e[n+2])==null?void 0:i.text)==="]"},Zu=new Set(["int","bool","real","integer","boolean"]),Co=(e,n)=>{const t=ee(e.slice(n));let r=0;for(const i of t)if(i.text==="("&&r++,i.text===")"&&(r--,r===0))return n+i.start;return-1},yt=e=>{var i;const n=xn(e).trim(),t=ee(n).filter(a=>a.kind!=="comment"),r=((i=t[0])==null?void 0:i.text)??"";return t.some(a=>a.kind==="operator"&&a.text==="=")&&!["local","set","return","call","if","while","for","constant","integer","boolean","real","int","bool"].includes(r)?`set ${n}`:r!=="return"&&Sa(t)?`call ${n}`:n},No=e=>{const n=[];let t=0,r=0;for(const i of ee(e))(i.text==="("||i.text==="[")&&r++,(i.text===")"||i.text==="]")&&r--,i.text===","&&r===0&&(n.push(e.slice(t,i.start).trim()),t=i.end);return n.push(e.slice(t).trim()),n.filter(Boolean)},yv=e=>{let n=!1;return ee(e).filter(t=>{if(t.kind!=="comment")return!1;const r=t.text.trim();return(r==="//! zinc"||r==="--! zinc")&&(n=!0),(r==="//! endzinc"||r==="--! endzinc")&&(n=!1),n&&r.startsWith("/*")}).reduceRight((t,{start:r,end:i,text:a})=>t.slice(0,r)+" "+`
`.repeat(a.split(`
`).length-1)+t.slice(i),e)},Ev=e=>{var b,F,v,p,y,w,L,A,D,I;const n=yv(e).split(/\r?\n/u),t=[];for(let H=0;H<n.length;H+=1){let O=n[H];const X=O.trim(),Y=ee(X);let J=((b=Y[0])==null?void 0:b.text)==="if"||((F=Y[0])==null?void 0:F.text)==="elseif",j=0,P=-1;for(const N of Y)N.text==="("&&j++,N.text===")"&&(j--,j===0&&(P=N.end));if(J=J&&P>=0&&!X.slice(P).trim(),J){const N=n[H+1];N&&N.trim()&&!N.trim().startsWith("{")&&(O=`${O} ${N.trim()}`,H+=1)}(v=t.at(-1))!=null&&v.trim().endsWith("&&")||(p=t.at(-1))!=null&&p.trim().endsWith("||")?t[t.length-1]+=` ${O.trim()}`:t.push(O)}const r=[],i=[],a=new Map,o=new Map,s=[];let u=!1,c=!1,g=0,m=!1,h=!1,E;const k=(H,O=g)=>r.push(`${" ".repeat(4*Math.max(O,0))}${H}`);for(let H=0;H<t.length;H++){const O=t[H];let X=O;const Y=X.trim();if(Y==="//! zinc"||Y==="--! zinc"){u=!0,c=!0;continue}if(u&&(Y==="//! endzinc"||Y==="--! endzinc")){for(;i.length;){const j=i.pop();g--,k(j==="function"?"endfunction":j==="method"?"endmethod":j==="anonymous"?"end":j==="library"?"endlibrary":j==="scope"?"endscope":j==="struct"?"endstruct":j==="module"?"endmodule":j==="while"?"endloop":"endif",g)}u=!1;continue}if(!u){r.push(O);continue}if(!Y)continue;if(/^(?:(?:private|public)\s+)?constant\s+[\w$]+$/u.test(Y)){E=Y;continue}E&&(X=`${E} ${Y}`,Y.endsWith(";")&&(E=void 0));const J=pv(X);for(let j=0;j<J.length;j+=1){const N=J[j].trim();if(!N||N===";")continue;if(m&&!/^else\b/u.test(N)&&(k("endif",g),m=!1),N==="}"){const W=o.get(i.length);W&&(k(W),o.delete(i.length));const Q=i.pop();if(g--,!Q){s.push(`Unexpected Zinc closing brace at line ${H+1}`);continue}const Z=((y=J[j+1])==null?void 0:y.trim())??"";if(Q==="anonymous"){const se=Z.startsWith(")")?Z.endsWith(";")?Z.slice(0,-1):Z:"";k(`end${se}`,g),se&&j++}else Q==="if"&&/^else\b/u.test(Z)?m=!0:(k(Q==="function"?"endfunction":Q==="method"?"endmethod":Q==="library"?"endlibrary":Q==="scope"?"endscope":Q==="struct"?"endstruct":Q==="module"?"endmodule":Q==="while"?"endloop":"endif",g),Q==="while"&&h&&i.at(-1)==="inline-if"&&(i.pop(),g--,k("endif",g),h=!1));continue}if(N==="{"){(((w=r.at(-1))==null?void 0:w.trim())??"")==="else"&&i.push("if");continue}if(N==="else"){k("else"),g++,m=!1;continue}const R=N.endsWith("{")?N.slice(0,-1).trim():N;if(vv(R)&&((L=J[j+1])==null?void 0:L.trim())==="{"){k(yt(R)),i.push("anonymous"),g++,j++;continue}const T=ee(R).filter(W=>W.kind==="word").map(W=>W.text),f=T.includes("function")?"function":T.includes("method")?"method":void 0;if(f){const W=hv(R,f);if(!W){s.push(`Unsupported Zinc function header at line ${H+1}`),k(R);continue}const Q=f==="function"&&i.at(-1)==="library"&&/^(?:private )?function onInit takes nothing returns nothing$/u.test(W);if(Q){const Z=a.get(g-1);if(Z!==void 0){const se=ee(r[Z]),ce=se[se.findIndex(Pe=>Pe.text==="library")+1];r[Z]=r[Z].slice(0,ce.end)+" initializer onInit"+r[Z].slice(ce.end)}}k(Q?"private function onInit takes nothing returns nothing":W),i.push(f),g++;continue}const S=J.some(W=>W.trim()==="{"),U=T.find(W=>["library","scope","struct","module"].includes(W));if(U&&(U!=="module"||S)){const W=U;W==="library"&&a.set(g,r.length);const Q=ee(R),Z=Q.findIndex(Pe=>Pe.text===W)+1;let se=Lo(Q,Z)?R.slice(0,Q[Z].end)+R.slice(Q[Z+2].end):R;const ce=Q.find((Pe,pt)=>pt<Z&&Pe.text==="constant");ce&&(se=se.slice(0,ce.start)+se.slice(ce.end).trimStart()),k(se),i.push(W),g++;continue}if(T[0]==="module"&&!S){k(`implement ${T[1]??"Anonymous"}`);continue}if(T[0]==="else"&&!/^else\s+while\b/u.test(R)){k("else");const W=R.slice(4).trim();W&&k(yt(W),g+1),k("endif"),m=!1;continue}if(T[0]==="for"){const W=R.indexOf("("),Q=Co(R,W),Z=W>=0&&Q>W?R.slice(W+1,Q).split(";").map(pt=>pt.trim()):[],se=Q>0?R.slice(Q+1).trim():"";if(Z.length!==3){s.push(`Unsupported Zinc for loop at line ${H+1}`),k(xn(R));continue}const ce=ee(Z[0]),Pe=ce[0];k(Pe&&Zu.has(Pe.text)&&((A=ce[1])==null?void 0:A.kind)==="word"?`local ${Zt(Pe.text)} ${xn(Z[0].slice(Pe.end)).trim()}`:yt(Z[0])),k("loop"),k(`exitwhen not (${xn(Z[1])})`,g+1),g++,i.push("while"),se?(k(yt(se),g),k(yt(Z[2]),g),g--,i.pop(),k("endloop",g)):o.set(i.length,yt(Z[2]));continue}const $=(W,Q)=>{const Z=Q.indexOf("while",W.length),se=Q.indexOf("(",Z),ce=Co(Q,se);if(Z<0||se<0||ce<0)return!1;const Pe=xn(Q.slice(se+1,ce));return k(W==="else"?"else":`if ${xn(Q.slice(W.length,Q.indexOf("while",W.length))).trim()} then`,W==="else"?Math.max(g-1,0):g),W!=="else"&&(i.push("inline-if"),g++),k("loop"),k(`exitwhen not (${Pe})`,g+1),i.push("while"),g++,W==="else"&&(h=!0),!0};if(T[0]==="if"||T[0]==="while"||T[0]==="static"&&T[1]==="if"){const W=T[0]==="static"?"if":T[0],Q=R.indexOf("("),Z=Co(R,Q),se=Q>=0&&Z>Q?xn(R.slice(Q+1,Z)):"true",ce=Z>0?R.slice(Z+1).trim():"";if(W==="if"&&/^while\b/u.test(ce)){$("if",R);continue}W==="while"?(k("loop"),k(`exitwhen not (${se})`),i.push("while")):(k(`if ${se} then`),i.push("if")),g++,ce&&(k(yt(ce),g),g--,i.pop(),W==="if"?m=!0:k("endloop",g));continue}if(T[0]==="else"&&/^else\s+while\b/u.test(R)){$("else",R);continue}if(i.at(-1)==="library"){const W=ee(R).filter(ce=>ce.kind!=="comment"),Q=W.findIndex(ce=>!["private","public","constant"].includes(ce.text)),Z=W[Q],se=W[Q+1];if(Q>=0&&(Z==null?void 0:Z.kind)==="word"&&(se==null?void 0:se.kind)==="word"){const ce=W.slice(0,Q).map(mt=>mt.text),Pe=ce.includes("public")?"public":"private",pt=ce.includes("constant")?" constant":"";k("globals");for(const mt of No(R.slice(Z.end))){const vr=ee(mt),Ha=Lo(vr,0)?`array ${vr[0].text}${mt.slice(vr[2].end)}`:mt;k(`${Pe}${pt} ${Zt(Z.text)} ${xn(Ha)}`)}k("endglobals");continue}}const K=ee(R),V=((D=K[0])==null?void 0:D.text)==="constant"?1:0,q=K[V],$e=q&&Zu.has(q.text)&&Lo(K,V+1)?`${q.text} array ${K[V+1].text}${R.slice(K[V+3].end)}`:R.slice(((I=K[V])==null?void 0:I.start)??0);let _e=xn($e);const gt=ee(_e).filter(W=>W.kind!=="comment"),kn=gt.filter(W=>W.kind==="word").map(W=>W.text),pe=i.includes("function")||i.includes("method")||i.includes("anonymous"),Rt=["int","bool","real","integer","boolean"].includes(kn[0]??"")?kn[0]:void 0;if(Rt&&No(_e.slice(Rt.length).trim()).length>1){for(const W of No(_e.slice(Rt.length).trim()))k(`${pe?"local ":""}${Zt(Rt)} ${W}`);continue}gt.some(W=>W.kind==="operator"&&W.text==="=")&&!["local","set","return","call","if","while","for","constant","integer","boolean","real","int","bool"].includes(kn[0]??"")&&pe&&(_e=`set ${_e}`),pe&&["int","bool","real"].includes(kn[0]??"")&&(_e=`local ${Zt(kn[0])} ${_e.slice(kn[0].length).trim()}`),pe&&["integer","boolean","real"].includes(kn[0]??"")&&!_e.startsWith("local ")&&(_e=`local ${_e}`),pe&&kn[0]!=="return"&&Sa(gt)&&(_e=`call ${_e}`),_e.endsWith(";")&&(_e=_e.slice(0,-1).trimEnd()),k(_e)}}return u&&s.push("Unclosed Zinc block"),{code:r.join(`
`),diagnostics:s,changed:c}},Tv=(e,n)=>e.slice(0,n).split(`
`).length,Cf=(e,n,t)=>e.split(/\r?\n/u).map((r,i)=>({line:r,lineNumber:Tv(t,n)+i})),_v=e=>ee(e).filter(n=>n.kind==="word").map(n=>n.text),kv=new Set(["return","if","elseif","exitwhen","while","for","set","local"]),Sv=e=>{var r,i,a;const n=[];let t=!1;for(const[o,s]of e.split(/\r?\n/u).entries()){const u=s.trim();if((u==="//! novjass"||u==="--! novjass")&&(t=!0),(u==="//! endnovjass"||u==="--! endnovjass")&&(t=!1),t)continue;const c=o+1,g=ee(s).filter(E=>E.kind!=="comment"),m=((r=g[0])==null?void 0:r.text)==="debug"?g.slice(1):g,h=(i=m[0])==null?void 0:i.text;h==="call"&&!Sa(m.slice(1))?n.push(`JASS 'call' must be followed by a function call at line ${c}`):h&&!kv.has(h)&&Sa(m)&&n.push(`JASS function calls must use 'call' at line ${c}`);for(const E of m){if(E.kind!=="string"||!E.text.startsWith("'"))continue;const k=(a=Df(E))==null?void 0:a.length;k!==1&&k!==4&&n.push(`JASS character literals must contain exactly 1 or 4 ASCII characters at line ${c}`)}}return n},Dv=(e,n)=>{var r;const t=[];for(const{line:i,lineNumber:a}of Cf(e.body,e.bodyLocation.start,n)){const o=i.trim();if(!o||o.startsWith("//"))continue;const s=ee(o).filter(E=>E.kind!=="comment"),u=((r=s[0])==null?void 0:r.text)==="debug"?s.slice(1):s,g=u.filter(E=>E.kind==="word").map(E=>E.text)[0];if(!g)continue;u.some(E=>E.kind==="operator"&&E.text==="=")&&!new Set(["set","local","if","elseif","while","for","return"]).has(g)&&!["function","method"].includes(g)&&t.push(`JASS assignments must use 'set' at line ${a}`)}return t},wv=e=>{const n=Sv(e.source),t=(r,i)=>{if(r.kind==="globals"&&!i)for(const{line:a,lineNumber:o}of Cf(r.body,r.bodyLocation.start,e.source)){const s=_v(a.trim());(s[0]==="private"||s[0]==="public")&&n.push(`'${s[0]}' globals are only valid inside a library or scope at line ${o}`)}(r.kind==="function"||r.kind==="method")&&r.body&&n.push(...Dv(r,e.source)),r.children.forEach(a=>t(a,r))};return e.children.forEach(r=>t(r)),n};var wa={exports:{}};wa.exports;(function(e,n){(function(t,r,i){var a=n&&!n.nodeType&&n,o=e&&!e.nodeType&&e,s=a&&o&&typeof Qa=="object"&&Qa,u=o&&o.exports===a&&a;s&&(s.global===s||s.window===s||s.self===s)&&(t=s),i(a&&o?u?o.exports:a:t[r]={})})(Qa,"luaparse",function(t){t.version="0.3.1";var r,i,a,o,s,u=t.defaultOptions={wait:!1,comments:!0,scope:!1,locations:!1,ranges:!1,onCreateNode:null,onCreateScope:null,onDestroyScope:null,onLocalDeclaration:null,luaVersion:"5.1",encodingMode:"none"};function c(l,d){return d=d||0,l<128?String.fromCharCode(l):l<2048?String.fromCharCode(d|192|l>>6,d|128|l&63):l<65536?String.fromCharCode(d|224|l>>12,d|128|l>>6&63,d|128|l&63):l<1114112?String.fromCharCode(d|240|l>>18,d|128|l>>12&63,d|128|l>>6&63,d|128|l&63):null}function g(l,d){for(var _=l.toString(16);_.length<d;)_="0"+_;return _}function m(l){return function(d){var _=l.exec(d);if(!_)return d;P(null,A.invalidCodeUnit,g(_[0].charCodeAt(0),4).toUpperCase())}}var h={"pseudo-latin1":{fixup:m(/[^\x00-\xff]/),encodeByte:function(l){return l===null?"":String.fromCharCode(l)},encodeUTF8:function(l){return c(l)}},"x-user-defined":{fixup:m(/[^\x00-\x7f\uf780-\uf7ff]/),encodeByte:function(l){return l===null?"":l>=128?String.fromCharCode(l|63232):String.fromCharCode(l)},encodeUTF8:function(l){return c(l,63232)}},none:{discardStrings:!0,fixup:function(l){return l},encodeByte:function(l){return""},encodeUTF8:function(l){return""}}},E=1,k=2,b=4,F=8,v=16,p=32,y=64,w=128,L=256;t.tokenTypes={EOF:E,StringLiteral:k,Keyword:b,Identifier:F,NumericLiteral:v,Punctuator:p,BooleanLiteral:y,NilLiteral:w,VarargLiteral:L};var A=t.errors={unexpected:"unexpected %1 '%2' near '%3'",unexpectedEOF:"unexpected symbol near '<eof>'",expected:"'%1' expected near '%2'",expectedToken:"%1 expected near '%2'",unfinishedString:"unfinished string near '%1'",malformedNumber:"malformed number near '%1'",decimalEscapeTooLarge:"decimal escape too large near '%1'",invalidEscape:"invalid escape sequence near '%1'",hexadecimalDigitExpected:"hexadecimal digit expected near '%1'",braceExpected:"missing '%1' near '%2'",tooLargeCodepoint:"UTF-8 value too large near '%1'",unfinishedLongString:"unfinished long string (starting at line %1) near '%2'",unfinishedLongComment:"unfinished long comment (starting at line %1) near '%2'",ambiguousSyntax:"ambiguous syntax (function call x new statement) near '%1'",noLoopToBreak:"no loop to break near '%1'",labelAlreadyDefined:"label '%1' already defined on line %2",labelNotVisible:"no visible label '%1' for <goto>",gotoJumpInLocalScope:"<goto %1> jumps into the scope of local '%2'",cannotUseVararg:"cannot use '...' outside a vararg function near '%1'",invalidCodeUnit:"code unit U+%1 is not allowed in the current encoding mode"},D=t.ast={labelStatement:function(l){return{type:"LabelStatement",label:l}},breakStatement:function(){return{type:"BreakStatement"}},gotoStatement:function(l){return{type:"GotoStatement",label:l}},returnStatement:function(l){return{type:"ReturnStatement",arguments:l}},ifStatement:function(l){return{type:"IfStatement",clauses:l}},ifClause:function(l,d){return{type:"IfClause",condition:l,body:d}},elseifClause:function(l,d){return{type:"ElseifClause",condition:l,body:d}},elseClause:function(l){return{type:"ElseClause",body:l}},whileStatement:function(l,d){return{type:"WhileStatement",condition:l,body:d}},doStatement:function(l){return{type:"DoStatement",body:l}},repeatStatement:function(l,d){return{type:"RepeatStatement",condition:l,body:d}},localStatement:function(l,d){return{type:"LocalStatement",variables:l,init:d}},assignmentStatement:function(l,d){return{type:"AssignmentStatement",variables:l,init:d}},callStatement:function(l){return{type:"CallStatement",expression:l}},functionStatement:function(l,d,_,x){return{type:"FunctionDeclaration",identifier:l,isLocal:_,parameters:d,body:x}},forNumericStatement:function(l,d,_,x,G){return{type:"ForNumericStatement",variable:l,start:d,end:_,step:x,body:G}},forGenericStatement:function(l,d,_){return{type:"ForGenericStatement",variables:l,iterators:d,body:_}},chunk:function(l){return{type:"Chunk",body:l}},identifier:function(l){return{type:"Identifier",name:l}},literal:function(l,d,_){return l=l===k?"StringLiteral":l===v?"NumericLiteral":l===y?"BooleanLiteral":l===w?"NilLiteral":"VarargLiteral",{type:l,value:d,raw:_}},tableKey:function(l,d){return{type:"TableKey",key:l,value:d}},tableKeyString:function(l,d){return{type:"TableKeyString",key:l,value:d}},tableValue:function(l){return{type:"TableValue",value:l}},tableConstructorExpression:function(l){return{type:"TableConstructorExpression",fields:l}},binaryExpression:function(l,d,_){var x=l==="and"||l==="or"?"LogicalExpression":"BinaryExpression";return{type:x,operator:l,left:d,right:_}},unaryExpression:function(l,d){return{type:"UnaryExpression",operator:l,argument:d}},memberExpression:function(l,d,_){return{type:"MemberExpression",indexer:d,identifier:_,base:l}},indexExpression:function(l,d){return{type:"IndexExpression",base:l,index:d}},callExpression:function(l,d){return{type:"CallExpression",base:l,arguments:d}},tableCallExpression:function(l,d){return{type:"TableCallExpression",base:l,arguments:d}},stringCallExpression:function(l,d){return{type:"StringCallExpression",base:l,argument:d}},comment:function(l,d){return{type:"Comment",value:l,raw:d}}};function I(l){if(be){var d=Ze.pop();d.complete(),d.bless(l)}return i.onCreateNode&&i.onCreateNode(l),l}var H=Array.prototype.slice,O=function(l,d){for(var _=0,x=l.length;_<x;++_)if(l[_]===d)return _;return-1};Array.prototype.indexOf&&(O=function(l,d){return l.indexOf(d)});function X(l,d,_){for(var x=0,G=l.length;x<G;++x)if(l[x][d]===_)return x;return-1}function Y(l){var d=H.call(arguments,1);return l=l.replace(/%(\d)/g,function(_,x){return""+d[x-1]||""}),l}var J=function(l){for(var d=H.call(arguments,1),_,x,G=0,te=d.length;G<te;++G){_=d[G];for(x in _)Object.prototype.hasOwnProperty.call(_,x)&&(l[x]=_[x])}return l};Object.assign&&(J=Object.assign),t.SyntaxError=SyntaxError;function j(l){return Object.create?Object.create(l,{line:{writable:!0,value:l.line},index:{writable:!0,value:l.index},column:{writable:!0,value:l.column}}):l}function P(l){var d=Y.apply(null,H.call(arguments,1)),_,x;throw l===null||typeof l.line>"u"?(x=f-le+1,_=j(new SyntaxError(Y("[%1:%2] %3",q,x,d))),_.index=f,_.line=q,_.column=x):(x=l.range[0]-l.lineStart,_=j(new SyntaxError(Y("[%1:%2] %3",l.line,x,d))),_.line=l.line,_.index=l.range[0],_.column=x),_}function N(l){var d=r.slice(l.range[0],l.range[1]);return d||l.value}function R(l,d){P(d,A.expectedToken,l,N(d))}function T(l){var d=N($);if(typeof l.type<"u"){var _;switch(l.type){case k:_="string";break;case b:_="keyword";break;case F:_="identifier";break;case v:_="number";break;case p:_="symbol";break;case y:_="boolean";break;case w:return P(l,A.unexpected,"symbol","nil",d);case E:return P(l,A.unexpectedEOF)}return P(l,A.unexpected,_,N(l),d)}return P(l,A.unexpected,"symbol",l,d)}var f,S,U,$,K,V,q,le;t.lex=$e;function $e(){for(gt();r.charCodeAt(f)===45&&r.charCodeAt(f+1)===45;)Ha(),gt();if(f>=a)return{type:E,value:"<eof>",line:q,lineStart:le,range:[f,f]};var l=r.charCodeAt(f),d=r.charCodeAt(f+1);if(V=f,Ff(l))return kn();switch(l){case 39:case 34:return W();case 48:case 49:case 50:case 51:case 52:case 53:case 54:case 55:case 56:case 57:return Z();case 46:return Bn(d)?Z():d===46?r.charCodeAt(f+2)===46?Rt():pe(".."):pe(".");case 61:return pe(d===61?"==":"=");case 62:return o.bitwiseOperators&&d===62?pe(">>"):pe(d===61?">=":">");case 60:return o.bitwiseOperators&&d===60?pe("<<"):pe(d===61?"<=":"<");case 126:if(d===61)return pe("~=");if(!o.bitwiseOperators)break;return pe("~");case 58:return o.labels&&d===58?pe("::"):pe(":");case 91:return d===91||d===61?Q():pe("[");case 47:return o.integerDivision&&d===47?pe("//"):pe("/");case 38:case 124:if(!o.bitwiseOperators)break;case 42:case 94:case 37:case 44:case 123:case 125:case 93:case 40:case 41:case 59:case 35:case 45:case 43:return pe(r.charAt(f))}return T(r.charAt(f))}function _e(){var l=r.charCodeAt(f),d=r.charCodeAt(f+1);return yr(l)?(l===10&&d===13&&++f,l===13&&d===10&&++f,++q,le=++f,!0):!1}function gt(){for(;f<a;){var l=r.charCodeAt(f);if(Uf(l))++f;else if(!_e())break}}function kn(){for(var l,d;$f(r.charCodeAt(++f)););return l=s.fixup(r.slice(V,f)),Gf(l)?d=b:l==="true"||l==="false"?(d=y,l=l==="true"):l==="nil"?(d=w,l=null):d=F,{type:d,value:l,line:q,lineStart:le,range:[V,f]}}function pe(l){return f+=l.length,{type:p,value:l,line:q,lineStart:le,range:[V,f]}}function Rt(){return f+=3,{type:L,value:"...",line:q,lineStart:le,range:[V,f]}}function W(){for(var l=r.charCodeAt(f++),d=q,_=le,x=f,G=s.discardStrings?null:"",te;te=r.charCodeAt(f++),l!==te;)if((f>a||yr(te))&&(G+=r.slice(x,f-1),P(null,A.unfinishedString,r.slice(V,f-1))),te===92){if(!s.discardStrings){var ie=r.slice(x,f-1);G+=s.fixup(ie)}var we=vr();s.discardStrings||(G+=we),x=f}return s.discardStrings||(G+=s.encodeByte(null),G+=s.fixup(r.slice(x,f-1))),{type:k,value:G,line:d,lineStart:_,lastLine:q,lastLineStart:le,range:[V,f]}}function Q(){var l=q,d=le,_=Ss(!1);return _===!1&&P(S,A.expected,"[",N(S)),{type:k,value:s.discardStrings?null:s.fixup(_),line:l,lineStart:d,lastLine:q,lastLineStart:le,range:[V,f]}}function Z(){var l=r.charAt(f),d=r.charAt(f+1),_=l==="0"&&"xX".indexOf(d||null)>=0?Pe():pt(),x=se(),G=ce();return G&&(x||_.hasFractionPart)&&P(null,A.malformedNumber,r.slice(V,f)),{type:v,value:_.value,line:q,lineStart:le,range:[V,f]}}function se(){if(o.imaginaryNumbers)return"iI".indexOf(r.charAt(f)||null)>=0?(++f,!0):!1}function ce(){if(o.integerSuffixes){if("uU".indexOf(r.charAt(f)||null)>=0)if(++f,"lL".indexOf(r.charAt(f)||null)>=0){if(++f,"lL".indexOf(r.charAt(f)||null)>=0)return++f,"ULL";P(null,A.malformedNumber,r.slice(V,f))}else P(null,A.malformedNumber,r.slice(V,f));else if("lL".indexOf(r.charAt(f)||null)>=0){if(++f,"lL".indexOf(r.charAt(f)||null)>=0)return++f,"LL";P(null,A.malformedNumber,r.slice(V,f))}}}function Pe(){var l=0,d=1,_=1,x,G,te,ie;for(ie=f+=2,ht(r.charCodeAt(f))||P(null,A.malformedNumber,r.slice(V,f));ht(r.charCodeAt(f));)++f;x=parseInt(r.slice(ie,f),16);var we=!1;if(r.charAt(f)==="."){for(we=!0,G=++f;ht(r.charCodeAt(f));)++f;l=r.slice(G,f),l=G===f?0:parseInt(l,16)/Math.pow(16,f-G)}var Ti=!1;if("pP".indexOf(r.charAt(f)||null)>=0){for(Ti=!0,++f,"+-".indexOf(r.charAt(f)||null)>=0&&(_=r.charAt(f++)==="+"?1:-1),te=f,Bn(r.charCodeAt(f))||P(null,A.malformedNumber,r.slice(V,f));Bn(r.charCodeAt(f));)++f;d=r.slice(te,f),d=Math.pow(2,d*_)}return{value:(x+l)*d,hasFractionPart:we||Ti}}function pt(){for(;Bn(r.charCodeAt(f));)++f;var l=!1;if(r.charAt(f)===".")for(l=!0,++f;Bn(r.charCodeAt(f));)++f;var d=!1;if("eE".indexOf(r.charAt(f)||null)>=0)for(d=!0,++f,"+-".indexOf(r.charAt(f)||null)>=0&&++f,Bn(r.charCodeAt(f))||P(null,A.malformedNumber,r.slice(V,f));Bn(r.charCodeAt(f));)++f;return{value:parseFloat(r.slice(V,f)),hasFractionPart:l||d}}function mt(){var l=f++;for(r.charAt(f++)!=="{"&&P(null,A.braceExpected,"{","\\"+r.slice(l,f)),ht(r.charCodeAt(f))||P(null,A.hexadecimalDigitExpected,"\\"+r.slice(l,f));r.charCodeAt(f)===48;)++f;for(var d=f;ht(r.charCodeAt(f));)++f,f-d>6&&P(null,A.tooLargeCodepoint,"\\"+r.slice(l,f));var _=r.charAt(f++);_!=="}"&&(_==='"'||_==="'"?P(null,A.braceExpected,"}","\\"+r.slice(l,f--)):P(null,A.hexadecimalDigitExpected,"\\"+r.slice(l,f)));var x=parseInt(r.slice(d,f-1)||"0",16),G="\\"+r.slice(l,f);return x>1114111&&P(null,A.tooLargeCodepoint,G),s.encodeUTF8(x,G)}function vr(){var l=f;switch(r.charAt(f)){case"a":return++f,"\x07";case"n":return++f,`
`;case"r":return++f,"\r";case"t":return++f,"	";case"v":return++f,"\v";case"b":return++f,"\b";case"f":return++f,"\f";case"\r":case`
`:return _e(),`
`;case"0":case"1":case"2":case"3":case"4":case"5":case"6":case"7":case"8":case"9":for(;Bn(r.charCodeAt(f))&&f-l<3;)++f;var d=r.slice(l,f),_=parseInt(d,10);return _>255&&P(null,A.decimalEscapeTooLarge,"\\"+_),s.encodeByte(_,"\\"+d);case"z":if(o.skipWhitespaceEscape)return++f,gt(),"";break;case"x":if(o.hexEscapes){if(ht(r.charCodeAt(f+1))&&ht(r.charCodeAt(f+2)))return f+=3,s.encodeByte(parseInt(r.slice(l+1,f),16),"\\"+r.slice(l,f));P(null,A.hexadecimalDigitExpected,"\\"+r.slice(l,f+2))}break;case"u":if(o.unicodeEscapes)return mt();break;case"\\":case'"':case"'":return r.charAt(f++)}return o.strictEscapes&&P(null,A.invalidEscape,"\\"+r.slice(l,f+1)),r.charAt(f++)}function Ha(){V=f,f+=2;var l=r.charAt(f),d="",_=!1,x=f,G=le,te=q;if(l==="["&&(d=Ss(!0),d===!1?d=l:_=!0),!_){for(;f<a&&!yr(r.charCodeAt(f));)++f;i.comments&&(d=r.slice(x,f))}if(i.comments){var ie=D.comment(d,r.slice(V,f));i.locations&&(ie.loc={start:{line:te,column:V-G},end:{line:q,column:f-le}}),i.ranges&&(ie.range=[V,f]),i.onCreateNode&&i.onCreateNode(ie),K.push(ie)}}function Ss(l){var d=0,_="",x=!1,G,te,ie=q;for(++f;r.charAt(f+d)==="=";)++d;if(r.charAt(f+d)!=="[")return!1;for(f+=d+1,yr(r.charCodeAt(f))&&_e(),te=f;f<a;){for(;yr(r.charCodeAt(f));)_e();if(G=r.charAt(f++),G==="]"){x=!0;for(var we=0;we<d;++we)r.charAt(f+we)!=="="&&(x=!1);r.charAt(f+d)!=="]"&&(x=!1)}if(x)return _+=r.slice(te,f-1),f+=d+1,_}P(null,l?A.unfinishedLongComment:A.unfinishedLongString,ie,"<eof>")}function oe(){U=S,S=$,$=$e()}function me(l){return l===S.value?(oe(),!0):!1}function de(l){l===S.value?oe():P(S,A.expected,l,N(S))}function Uf(l){return l===9||l===32||l===11||l===12}function yr(l){return l===10||l===13}function Bn(l){return l>=48&&l<=57}function ht(l){return l>=48&&l<=57||l>=97&&l<=102||l>=65&&l<=70}function Ff(l){return!!(l>=65&&l<=90||l>=97&&l<=122||l===95||o.extendedIdentifiers&&l>=128)}function $f(l){return!!(l>=65&&l<=90||l>=97&&l<=122||l===95||l>=48&&l<=57||o.extendedIdentifiers&&l>=128)}function Gf(l){switch(l.length){case 2:return l==="do"||l==="if"||l==="in"||l==="or";case 3:return l==="and"||l==="end"||l==="for"||l==="not";case 4:return l==="else"||l==="then"?!0:o.labels&&!o.contextualGoto?l==="goto":!1;case 5:return l==="break"||l==="local"||l==="until"||l==="while";case 6:return l==="elseif"||l==="repeat"||l==="return";case 8:return l==="function"}return!1}function jf(l){return p===l.type?"#-~".indexOf(l.value)>=0:b===l.type?l.value==="not":!1}function zf(l){if(E===l.type)return!0;if(b!==l.type)return!1;switch(l.value){case"else":case"elseif":case"end":case"until":return!0;default:return!1}}var vt,Ot,vi;function pn(){var l=vt[Ot++].slice();vt.push(l),i.onCreateScope&&i.onCreateScope()}function Sn(){vt.pop(),--Ot,i.onDestroyScope&&i.onDestroyScope()}function Ba(l){i.onLocalDeclaration&&i.onLocalDeclaration(l),O(vt[Ot],l)===-1&&vt[Ot].push(l)}function Er(l){Ba(l.name),Tr(l,!0)}function Tr(l,d){!d&&X(vi,"name",l.name)===-1&&vi.push(l),l.isLocal=d}function Va(l){return O(vt[Ot],l)!==-1}var Ze=[],be;function Cn(){return new yi(S)}function yi(l){i.locations&&(this.loc={start:{line:l.line,column:l.range[0]-l.lineStart},end:{line:0,column:0}}),i.ranges&&(this.range=[l.range[0],0])}yi.prototype.complete=function(){i.locations&&(this.loc.end.line=U.lastLine||U.line,this.loc.end.column=U.range[1]-(U.lastLineStart||U.lineStart)),i.ranges&&(this.range[1]=U.range[1])},yi.prototype.bless=function(l){if(this.loc){var d=this.loc;l.loc={start:{line:d.start.line,column:d.start.column},end:{line:d.end.line,column:d.end.column}}}this.range&&(l.range=[this.range[0],this.range[1]])};function Ut(){be&&Ze.push(Cn())}function We(l){be&&Ze.push(l)}function Nn(){this.scopes=[],this.pendingGotos=[]}Nn.prototype.isInLoop=function(){for(var l=this.scopes.length;l-- >0;)if(this.scopes[l].isLoop)return!0;return!1},Nn.prototype.pushScope=function(l){var d={labels:{},locals:[],deferredGotos:[],isLoop:!!l};this.scopes.push(d)},Nn.prototype.popScope=function(){for(var l=0;l<this.pendingGotos.length;++l){var d=this.pendingGotos[l];d.maxDepth>=this.scopes.length&&--d.maxDepth<=0&&P(d.token,A.labelNotVisible,d.target)}this.scopes.pop()},Nn.prototype.addGoto=function(l,d){for(var _=[],x=0;x<this.scopes.length;++x){var G=this.scopes[x];if(_.push(G.locals.length),Object.prototype.hasOwnProperty.call(G.labels,l))return}this.pendingGotos.push({maxDepth:this.scopes.length,target:l,token:d,localCounts:_})},Nn.prototype.addLabel=function(l,d){var _=this.currentScope();if(Object.prototype.hasOwnProperty.call(_.labels,l))P(d,A.labelAlreadyDefined,l,_.labels[l].line);else{for(var x=[],G=0;G<this.pendingGotos.length;++G){var te=this.pendingGotos[G];if(te.maxDepth>=this.scopes.length&&te.target===l){te.localCounts[this.scopes.length-1]<_.locals.length&&_.deferredGotos.push(te);continue}x.push(te)}this.pendingGotos=x}_.labels[l]={localCount:_.locals.length,line:d.line}},Nn.prototype.addLocal=function(l,d){this.currentScope().locals.push({name:l,token:d})},Nn.prototype.currentScope=function(){return this.scopes[this.scopes.length-1]},Nn.prototype.raiseDeferredErrors=function(){for(var l=this.currentScope(),d=l.deferredGotos,_=0;_<d.length;++_){var x=d[_];P(x.token,A.gotoJumpInLocalScope,x.target,l.locals[x.localCounts[this.scopes.length-1]].name)}};function Vn(){this.level=0,this.loopLevels=[]}Vn.prototype.isInLoop=function(){return!!this.loopLevels.length},Vn.prototype.pushScope=function(l){++this.level,l&&this.loopLevels.push(this.level)},Vn.prototype.popScope=function(){var l=this.loopLevels,d=l.length;d&&l[d-1]===this.level&&l.pop(),--this.level},Vn.prototype.addGoto=Vn.prototype.addLabel=function(){throw new Error("This should never happen")},Vn.prototype.addLocal=Vn.prototype.raiseDeferredErrors=function(){};function Ds(){return o.labels?new Nn:new Vn}function Hf(){oe(),Ut(),i.scope&&pn();var l=Ds();l.allowVararg=!0,l.pushScope();var d=Dn(l);return l.popScope(),i.scope&&Sn(),E!==S.type&&T(S),be&&!d.length&&(U=S),I(D.chunk(d))}function Dn(l){for(var d=[],_;!zf(S);){if(S.value==="return"||!o.relaxedBreak&&S.value==="break"){d.push(ws(l));break}_=ws(l),me(";"),_&&d.push(_)}return d}function ws(l){if(Ut(),p===S.type&&me("::"))return Bf(l);if(o.emptyStatement&&me(";")){be&&Ze.pop();return}if(l.raiseDeferredErrors(),b===S.type)switch(S.value){case"local":return oe(),Zf(l);case"if":return oe(),Qf(l);case"return":return oe(),Jf(l);case"function":oe();var d=eg();return Wa(d);case"while":return oe(),Yf(l);case"for":return oe(),Xf(l);case"repeat":return oe(),Kf(l);case"break":return oe(),l.isInLoop()||P(S,A.noLoopToBreak,S.value),Vf();case"do":return oe(),Wf(l);case"goto":return oe(),As(l)}return o.contextualGoto&&S.type===F&&S.value==="goto"&&$.type===F&&$.value!=="goto"?(oe(),As(l)):(be&&Ze.pop(),qf(l))}function Bf(l){var d=S,_=Ge();return i.scope&&(Ba("::"+d.value+"::"),Tr(_,!0)),de("::"),l.addLabel(d.value,d),I(D.labelStatement(_))}function Vf(){return I(D.breakStatement())}function As(l){var d=S.value,_=U,x=Ge();return l.addGoto(d,_),I(D.gotoStatement(x))}function Wf(l){i.scope&&pn(),l.pushScope();var d=Dn(l);return l.popScope(),i.scope&&Sn(),de("end"),I(D.doStatement(d))}function Yf(l){var d=De(l);de("do"),i.scope&&pn(),l.pushScope(!0);var _=Dn(l);return l.popScope(),i.scope&&Sn(),de("end"),I(D.whileStatement(d,_))}function Kf(l){i.scope&&pn(),l.pushScope(!0);var d=Dn(l);de("until"),l.raiseDeferredErrors();var _=De(l);return l.popScope(),i.scope&&Sn(),I(D.repeatStatement(_,d))}function Jf(l){var d=[];if(S.value!=="end"){var _=Ei(l);for(_!=null&&d.push(_);me(",");)_=De(l),d.push(_);me(";")}return I(D.returnStatement(d))}function Qf(l){var d=[],_,x,G;for(be&&(G=Ze[Ze.length-1],Ze.push(G)),_=De(l),de("then"),i.scope&&pn(),l.pushScope(),x=Dn(l),l.popScope(),i.scope&&Sn(),d.push(I(D.ifClause(_,x))),be&&(G=Cn());me("elseif");)We(G),_=De(l),de("then"),i.scope&&pn(),l.pushScope(),x=Dn(l),l.popScope(),i.scope&&Sn(),d.push(I(D.elseifClause(_,x))),be&&(G=Cn());return me("else")&&(be&&(G=new yi(U),Ze.push(G)),i.scope&&pn(),l.pushScope(),x=Dn(l),l.popScope(),i.scope&&Sn(),d.push(I(D.elseClause(x)))),de("end"),I(D.ifStatement(d))}function Xf(l){var d=Ge(),_;if(i.scope&&(pn(),Er(d)),me("=")){var x=De(l);de(",");var G=De(l),te=me(",")?De(l):null;return de("do"),l.pushScope(!0),_=Dn(l),l.popScope(),de("end"),i.scope&&Sn(),I(D.forNumericStatement(d,x,G,te,_))}else{for(var ie=[d];me(",");)d=Ge(),i.scope&&Er(d),ie.push(d);de("in");var we=[];do{var Ti=De(l);we.push(Ti)}while(me(","));return de("do"),l.pushScope(!0),_=Dn(l),l.popScope(),de("end"),i.scope&&Sn(),I(D.forGenericStatement(ie,we,_))}}function Zf(l){var d,_=U;if(F===S.type){var x=[],G=[];do d=Ge(),x.push(d),l.addLocal(d.name,_);while(me(","));if(me("="))do{var te=De(l);G.push(te)}while(me(","));if(i.scope)for(var ie=0,we=x.length;ie<we;++ie)Er(x[ie]);return I(D.localStatement(x,G))}if(me("function"))return d=Ge(),l.addLocal(d.name,_),i.scope&&(Er(d),pn()),Wa(d,!0);R("<name>",S)}function qf(l){var d,_,x,G,te,ie=[];be&&(_=Cn());do{if(be&&(d=Cn()),F===S.type)te=S.value,G=Ge(),i.scope&&Tr(G,Va(te)),x=!0;else if(S.value==="(")oe(),G=De(l),de(")"),x=!1;else return T(S);e:for(;;){switch(k===S.type?'"':S.value){case".":case"[":x=!0;break;case":":case"(":case"{":case'"':x=null;break;default:break e}G=bs(G,d,l)}if(ie.push(G),S.value!==",")break;if(!x)return T(S);oe()}while(!0);if(ie.length===1&&x===null)return We(d),I(D.callStatement(ie[0]));if(!x)return T(S);de("=");var we=[];do we.push(De(l));while(me(","));return We(_),I(D.assignmentStatement(ie,we))}function Ge(){Ut();var l=S.value;return F!==S.type&&R("<name>",S),oe(),I(D.identifier(l))}function Wa(l,d){var _=Ds();_.pushScope();var x=[];if(de("("),!me(")"))for(;;){if(F===S.type){var G=Ge();if(i.scope&&Er(G),x.push(G),me(","))continue}else L===S.type?(_.allowVararg=!0,x.push(Ja(_))):R("<name> or '...'",S);de(")");break}var te=Dn(_);return _.popScope(),de("end"),i.scope&&Sn(),d=d||!1,I(D.functionStatement(l,x,d,te))}function eg(){var l,d,_;for(be&&(_=Cn()),l=Ge(),i.scope&&(Tr(l,Va(l.name)),pn());me(".");)We(_),d=Ge(),l=I(D.memberExpression(l,".",d));return me(":")&&(We(_),d=Ge(),l=I(D.memberExpression(l,":",d)),i.scope&&Ba("self")),l}function xs(l){for(var d=[],_,x;;){if(Ut(),p===S.type&&me("["))_=De(l),de("]"),de("="),x=De(l),d.push(I(D.tableKey(_,x)));else if(F===S.type)$.value==="="?(_=Ge(),oe(),x=De(l),d.push(I(D.tableKeyString(_,x)))):(x=De(l),d.push(I(D.tableValue(x))));else{if((x=Ei(l))==null){Ze.pop();break}d.push(I(D.tableValue(x)))}if(",;".indexOf(S.value)>=0){oe();continue}break}return de("}"),I(D.tableConstructorExpression(d))}function Ei(l){var d=Ya(0,l);return d}function De(l){var d=Ei(l);if(d==null)R("<expression>",S);else return d}function ng(l){var d=l.charCodeAt(0),_=l.length;if(_===1)switch(d){case 94:return 12;case 42:case 47:case 37:return 10;case 43:case 45:return 9;case 38:return 6;case 126:return 5;case 124:return 4;case 60:case 62:return 3}else if(_===2)switch(d){case 47:return 10;case 46:return 8;case 60:case 62:return l==="<<"||l===">>"?7:3;case 61:case 126:return 3;case 111:return 1}else if(d===97&&l==="and")return 2;return 0}function Ya(l,d){var _=S.value,x,G;if(be&&(G=Cn()),jf(S)){Ut(),oe();var te=Ya(10,d);te==null&&R("<expression>",S),x=I(D.unaryExpression(_,te))}if(x==null&&(x=Ja(d),x==null&&(x=tg(d))),x==null)return null;for(var ie;_=S.value,ie=p===S.type||b===S.type?ng(_):0,!(ie===0||ie<=l);){(_==="^"||_==="..")&&--ie,oe();var we=Ya(ie,d);we==null&&R("<expression>",S),be&&Ze.push(G),x=I(D.binaryExpression(_,x,we))}return x}function bs(l,d,_){var x,G;if(p===S.type)switch(S.value){case"[":return We(d),oe(),x=De(_),de("]"),I(D.indexExpression(l,x));case".":return We(d),oe(),G=Ge(),I(D.memberExpression(l,".",G));case":":return We(d),oe(),G=Ge(),l=I(D.memberExpression(l,":",G)),We(d),Ka(l,_);case"(":case"{":return We(d),Ka(l,_)}else if(k===S.type)return We(d),Ka(l,_);return null}function tg(l){var d,_,x;if(be&&(x=Cn()),F===S.type)_=S.value,d=Ge(),i.scope&&Tr(d,Va(_));else if(me("("))d=De(l),de(")");else return null;for(;;){var G=bs(d,x,l);if(G===null)break;d=G}return d}function Ka(l,d){if(p===S.type)switch(S.value){case"(":o.emptyStatement||S.line!==U.line&&P(null,A.ambiguousSyntax,S.value),oe();var _=[],x=Ei(d);for(x!=null&&_.push(x);me(",");)x=De(d),_.push(x);return de(")"),I(D.callExpression(l,_));case"{":Ut(),oe();var G=xs(d);return I(D.tableCallExpression(l,G))}else if(k===S.type)return I(D.stringCallExpression(l,Ja(d)));R("function arguments",S)}function Ja(l){var d=k|v|y|w|L,_=S.value,x=S.type,G;if(be&&(G=Cn()),x===L&&!l.allowVararg&&P(S,A.cannotUseVararg,S.value),x&d){We(G);var te=r.slice(S.range[0],S.range[1]);return oe(),I(D.literal(x,_,te))}else{if(b===x&&_==="function")return We(G),oe(),i.scope&&pn(),Wa(null);if(me("{"))return We(G),xs(l)}}t.parse=rg;var Is={"5.1":{},"5.2":{labels:!0,emptyStatement:!0,hexEscapes:!0,skipWhitespaceEscape:!0,strictEscapes:!0,relaxedBreak:!0},"5.3":{labels:!0,emptyStatement:!0,hexEscapes:!0,skipWhitespaceEscape:!0,strictEscapes:!0,unicodeEscapes:!0,bitwiseOperators:!0,integerDivision:!0,relaxedBreak:!0},LuaJIT:{labels:!0,contextualGoto:!0,hexEscapes:!0,skipWhitespaceEscape:!0,strictEscapes:!0,unicodeEscapes:!0,imaginaryNumbers:!0,integerSuffixes:!0}};function rg(l,d){if(typeof d>"u"&&typeof l=="object"&&(d=l,l=void 0),d||(d={}),r=l||"",i=J({},u,d),f=0,q=1,le=0,a=r.length,vt=[[]],Ot=0,vi=[],Ze=[],!Object.prototype.hasOwnProperty.call(Is,i.luaVersion))throw new Error(Y("Lua version '%1' not supported",i.luaVersion));if(o=J({},Is[i.luaVersion]),i.extendedIdentifiers!==void 0&&(o.extendedIdentifiers=!!i.extendedIdentifiers),!Object.prototype.hasOwnProperty.call(h,i.encodingMode))throw new Error(Y("Encoding mode '%1' not supported",i.encodingMode));return s=h[i.encodingMode],i.comments&&(K=[]),i.wait?t:Cs()}t.write=Ls;function Ls(l){return r+=String(l),a=r.length,t}t.end=Cs;function Cs(l){typeof l<"u"&&Ls(l),r&&r.substr(0,2)==="#!"&&(r=r.replace(/^.*/,function(_){return _.replace(/./g," ")})),a=r.length,be=i.locations||i.ranges,$=$e();var d=Hf();if(i.comments&&(d.comments=K),i.scope&&(d.globals=vi),Ze.length>0)throw new Error("Location tracking failed. This is most likely a bug in luaparse");return d}})})(wa,wa.exports);var Av=wa.exports;const xv=ec(Av),qu=e=>{try{return xv.parse(e,{luaVersion:"5.3"}),[]}catch(n){const t=n;return[`Lua syntax error at line ${t.line??1}: ${t.message??"unexpected token"}`]}},Nf=(e,n={})=>{const t=e,r=Ev(e),i=fv(Gh(r.code));e=i.code;const a=Zh(e);if(a.diagnostics.unshift(...r.diagnostics,...i.diagnostics),a.diagnostics.push(...wv(a)),!lv(a)&&a.diagnostics.length===0&&a.diagnostics.push("Unsupported source construct; conversion was not applied."),a.diagnostics.length)return{code:t,processor:"unsupported",diagnostics:a.diagnostics,fatalDiagnostics:a.diagnostics};if(a.children.some(({kind:u})=>["library","scope","globals","function","method","struct","module","interface","novjass"].includes(u))){const u=sv(a,n),c=qu(u.code);return{code:u.code,processor:"ast",diagnostics:[...u.diagnostics,...c],fatalDiagnostics:c}}if(!Wh(e)){const u=["Unsupported source construct; conversion was not applied."];return{code:t,processor:"unsupported",diagnostics:u,fatalDiagnostics:u}}const o=fr(e,n),s=qu(o);return{code:o,processor:"line",diagnostics:s,fatalDiagnostics:s}},Mf="--Conversion by vJass2Lua",xl=e=>e.trimEnd().split(`
`).at(-1)===Mf,Pf=(e,{spacing:n,config:t,isConverted:r,prevText:i})=>{var s;const a=Nf(e,{spacing:n,useAlias:t.useAlias,commentDebug:t.commentDebug,deleteNatives:t.deleteNatives,avoidRepeatUntil:t.avoidRepeatUntil});if((s=a.fatalDiagnostics)!=null&&s.length)throw new Error(a.fatalDiagnostics.join(`
`));let o=a.code;return(t.deleteComments||t.deleteEmmy)&&(o=ee(o,"lua").filter(u=>u.kind!=="comment"?!1:u.text.startsWith("---@")?t.deleteEmmy:t.deleteComments).reduceRight((u,{start:c,end:g})=>{for(;u[c-1]===" "||u[c-1]==="	";)c--;return u.slice(0,c)+u.slice(g)},o)),t.shouldDeleteLineBreaks&&(o=o.split(`
`).filter(u=>u.trim()).join(`
`)),o+=`
`+Mf,t.autoCopy&&typeof navigator<"u"&&navigator.clipboard&&navigator.clipboard.writeText(o).catch(console.error),i.current=e,r.current=!0,o},Rf=e=>[...new Set((e??[]).flatMap(n=>[...n.matchAll(/line\s+(\d+)/gi)].map(t=>Number(t[1]))))],bv=(e,n)=>(e??[]).map(t=>{var i;const r=Number(((i=t.match(/line\s+(\d+)/i))==null?void 0:i[1])??1);return{startLineNumber:r,startColumn:1,endLineNumber:r,endColumn:1,message:t,severity:n.MarkerSeverity.Error}}),Iv={selectOnLineNumbers:!0,roundedSelection:!1,readOnly:!1,cursorStyle:"line",automaticLayout:!0},Lv=()=>{const e=B.useContext(hr),n=B.useRef(null);return B.useEffect(()=>{const t=n.current;!t||!e.focusLine||(t.revealLineInCenter(e.focusLine),t.setPosition({lineNumber:e.focusLine,column:1}),t.focus())},[e.focusLine]),C.jsx("div",{className:"editor-shell","data-testid":"jass-editor","data-language":e.sourceLanguage,children:C.jsx(Oh,{width:"100%",height:"100%",language:e.sourceLanguage,theme:"vs-dark",value:e.codeInput,options:{...Iv,ariaLabel:e.sourceLanguage==="lua"?"Lua source editor":"vJASS source editor"},beforeMount:t=>{Uh(t),Fh(t)},onMount:(t,r)=>{n.current=t;const i=a=>{const o=t.getModel();if(!o)return;if(o.getLanguageId()==="lua"||xl(a)){r.editor.setModelMarkers(o,"vjass2lua",[]);return}const s=Nf(a,{spacing:e.spacing,useAlias:e.config.useAlias});r.editor.setModelMarkers(o,"vjass2lua",bv(s.fatalDiagnostics??s.diagnostics,r))};i(t.getValue()),t.onDidChangeModelLanguage(()=>i(t.getValue())),t.onDidChangeModelContent(()=>{const a=t.getValue();e.setCodeInput(a),i(a),!e.isConverted.current&&a.trim()&&e.setNeedsConversion(!0)}),t.onDidPaste(()=>{const a=t.getValue();if(xl(a)){e.isConverted.current=!1,e.setSourceLanguage("lua"),e.setNeedsConversion(!1),e.setStatus({kind:"info",message:"Pasted converted Lua."});return}if(e.isConverted.current&&!e.config.autoConvert&&(e.isConverted.current=!1,e.setSourceLanguage("jass")),i(a),!!a.trim()){if(!e.config.autoConvert){e.setNeedsConversion(!0),e.setStatus({kind:"info",message:"Ready to convert pasted vJASS."});return}try{const o=Pf(a,e);t.setValue(o),e.setNeedsConversion(!1),e.isConverted.current=!0,e.setSourceLanguage("lua"),e.setStatus({kind:"success",message:"Converted pasted vJASS to Lua."})}catch(o){console.error(o);const s=o instanceof Error?o.message:"Conversion failed. Check the browser console for details.";e.setStatus({kind:"error",message:s,lines:Rf([s])})}}})}})})};const Cv=()=>{const{spacing:e,setSpacing:n,config:t,setConfig:r}=B.useContext(hr),[i,a]=B.useState(!1),o=B.useRef(null);return B.useEffect(()=>{var u;if(!i)return;const s=c=>{c.key==="Escape"&&a(!1)};return document.addEventListener("keydown",s),(u=o.current)==null||u.focus(),()=>document.removeEventListener("keydown",s)},[i]),C.jsxs(C.Fragment,{children:[C.jsx("button",{type:"button",className:"config-trigger","aria-label":"Open editor options","aria-expanded":i,title:"Editor options",onClick:()=>a(!0),children:C.jsx("span",{className:"config-icon","aria-hidden":"true",children:"⚙"})}),i&&C.jsx("div",{className:"config-modal-backdrop",role:"presentation",onMouseDown:s=>{s.target===s.currentTarget&&a(!1)},children:C.jsxs("section",{className:"config-modal",role:"dialog","aria-modal":"true","aria-labelledby":"editor-options-title",onMouseDown:s=>s.stopPropagation(),children:[C.jsxs("header",{className:"config-modal-header",children:[C.jsxs("div",{children:[C.jsx("div",{className:"config-modal-kicker",children:"Configurables"}),C.jsx("h2",{id:"editor-options-title",children:"Editor options"})]}),C.jsx("button",{ref:o,type:"button",className:"config-modal-close","aria-label":"Close editor options",onClick:()=>a(!1),children:"×"})]}),C.jsxs("div",{className:"config-panel",children:[C.jsxs("label",{className:"config-label config-spacing-row",children:[C.jsx("span",{className:"spacing-text",children:"Spacing:"}),C.jsx("select",{value:e,onChange:s=>n(Number(s.target.value)),name:"spacing",className:"custom-select",children:[2,3,4,6,8].map(s=>C.jsx("option",{value:s,children:s},s))})]}),mf.map(s=>C.jsxs("label",{className:"form-check",children:[C.jsx("input",{type:"checkbox",className:"form-check-input",checked:t[s],onChange:()=>r(u=>({...u,[s]:!u[s]}))}),C.jsx("span",{className:"form-check-label option-label",children:ks[s].label})]},s))]})]})})]})};const Nv=()=>{var o;const{codeInput:e,setNeedsConversion:n,setSourceLanguage:t,sourceLanguage:r,status:i,setFocusLine:a}=B.useContext(hr);return C.jsxs("div",{className:"editor-footer",children:[C.jsxs("div",{className:`status-message status-${i.kind}`,role:"status","aria-live":"polite",children:[i.message,(o=i.lines)!=null&&o.length?C.jsxs("button",{type:"button",className:"status-diagnostic-link",onClick:()=>{var s;return a((s=i.lines)==null?void 0:s[0])},children:["View problematic line",i.lines.length>1?"s":""," (",i.lines.join(", "),")"]}):null]}),C.jsxs("div",{className:"editor-footer-actions",children:[C.jsx(Cv,{}),C.jsxs("button",{type:"button",className:`mode-indicator mode-${r}`,"aria-label":"Change source mode","aria-pressed":r==="lua",title:"Click to switch syntax highlighting",onClick:()=>{const s=r==="jass"?"lua":"jass";t(s),n(s==="jass"&&!!e.trim())},children:[C.jsx("span",{className:"mode-indicator-label",children:"Source mode"}),C.jsx("span",{className:"mode-indicator-value",children:r==="lua"?"Lua":"vJASS"})]})]})]})},Of=(e,n=e.codeInput,t)=>{const{prevText:r,isConverted:i,setCodeInput:a,setSourceLanguage:o,setNeedsConversion:s,setStatus:u}=e;if(!n.trim()){u({kind:"error",message:"Paste or enter vJASS code first."});return}if(xl(n)){o("lua"),s(!1),u({kind:"info",message:"This code is already converted."});return}const c=r.current,g=i.current;try{const m=Pf(n,e);a(m),o("lua"),s(!1),i.current=!0,u({kind:"success",message:t?`Converted ${t} to Lua.`:"Converted to Lua."})}catch(m){r.current=c,i.current=g,console.error(m);const h=m instanceof Error?m.message:"Conversion failed. Check the browser console for details.";u({kind:"error",message:t?`Could not convert ${t}: ${h}`:h,lines:Rf([h])})}},Mv=()=>{const e=B.useContext(hr),{prevText:n,isConverted:t,codeInput:r,setCodeInput:i,setSourceLanguage:a,sourceLanguage:o,needsConversion:s,setNeedsConversion:u,setStatus:c}=e,m=[{text:"Convert to Lua",icon:"⇢",compactLabel:"Lua",title:"Convert vJASS or Zinc to Lua",clickHandler:()=>Of(e)},{text:"Revert to vJass",icon:"↶",compactLabel:"vJass",title:"Undo the last conversion and restore vJASS",clickHandler:()=>{t.current&&n.current!==r&&(t.current=!1,i(n.current),a("jass"),u(!1))}},{text:"Add {zinc} wrapper",icon:"+",compactIcon:"{zinc}",compactLabel:"",title:"Wrap the current source in a Zinc block",clickHandler:()=>{i(`//! zinc
${r}
//! endzinc`),a("jass"),u(!0)}},{text:"Copy to Clipboard",icon:"⧉",compactLabel:"",title:"Copy the current source to the clipboard",clickHandler:async()=>{try{await navigator.clipboard.writeText(r),c({kind:"success",message:"Copied to clipboard."})}catch(h){console.error(h),c({kind:"error",message:"Clipboard access was denied."})}}}];return C.jsx("div",{className:"button-container",children:C.jsxs("div",{className:"button-row",role:"toolbar","aria-label":"Source actions",children:[C.jsx("div",{className:"button-group button-group-primary",children:m.slice(0,2).map(h=>C.jsxs("button",{type:"button","aria-label":h.text,title:h.title,className:`btn btn-primary ${h.text==="Convert to Lua"&&s?"btn-recommended":h.text==="Revert to vJass"&&o==="lua"?"btn-regress":""}`,onClick:h.clickHandler,children:[C.jsx("span",{className:"action-icon","aria-hidden":"true",children:h.icon}),C.jsx("span",{className:"action-label",children:h.text}),C.jsx("span",{className:"action-label-compact","aria-hidden":"true",children:h.compactLabel})]},h.text))}),C.jsx("div",{className:"button-group button-group-utility",children:m.slice(2).map(h=>C.jsxs("button",{type:"button","aria-label":h.text,title:h.title,className:`btn btn-primary ${h.text==="Add {zinc} wrapper"?"btn-zinc":h.text==="Copy to Clipboard"?"btn-copy":""}`,onClick:h.clickHandler,children:[C.jsx("span",{className:"action-icon","aria-hidden":"true","data-compact-icon":"compactIcon"in h?h.compactIcon:void 0,children:h.icon}),C.jsx("span",{className:"action-label",children:h.text}),C.jsx("span",{className:"action-label-compact","aria-hidden":"true",children:h.compactLabel})]},h.text))})]})})},Pv=()=>C.jsx("p",{children:'This page converts pasted vJASS or Zinc source into candidate Warcraft III Lua. It is a source transcompiler, not a map editor or whole-map migration tool. Paste source into the editor, review the generated Lua and annotations, then integrate and test it in a Lua-configured map. If the "Copy on Convert" option is enabled, the result is also copied to your clipboard.'}),Rv=()=>C.jsxs("div",{children:[C.jsx("p",{children:"This page is a source transcompiler. It does not currently open, modify, or save Warcraft III map files."}),C.jsxs("ul",{children:[C.jsx("li",{children:"A backup or version-controlled copy of the map."}),C.jsx("li",{children:"A Warcraft III version with Lua map support and a map whose script language is set to Lua in the World Editor."}),C.jsx("li",{children:"Manual review of generated Lua, including Warcraft API globals, initialization order, and runtime behavior."}),C.jsxs("li",{children:[C.jsx("a",{href:"https://github.com/BribeFromTheHive/Lua-Core/blob/main/vJass2Lua%20Runtime%20Plugin.lua",children:"The vJass2Lua Runtime Plugin"})," ","only when the generated code relies on its compatibility layer."]}),C.jsxs("li",{children:[C.jsx("a",{href:"https://www.hiveworkshop.com/threads/global-initialization.317099/",children:"Total Initialization"})," ","when the converted code relies on its initialization model."]})]})]}),Ov=()=>{const e="getmetatable('').__add = function(obj, obj2) return obj .. obj2 end";return C.jsxs(C.Fragment,{children:[C.jsxs("p",{children:[C.jsx("a",{href:"https://github.com/BribeFromTheHive/Lua-Core/blob/main/Global%20Variable%20Remapper.lua",children:"Global Variable Remapper"}),"is needed to replicate the functionality of public non-constant vJass variables. It allows the service to use non- prefixed variable names internally, while allowing read-and-write access externally to those who use the prefix."]}),C.jsx("hr",{}),C.jsx("p",{children:"Consider the following alternative to the vJass2Lua Runtime Plugin, particularly if you are only converting a vanilla JASS script:"}),C.jsx("ul",{children:C.jsx("li",{children:"Add the following snippet to the top trigger in your map. This can help address any string concatenation issues that might have been missed during the conversion process:"})}),C.jsx("br",{}),C.jsxs("div",{className:"input-group mb-3",children:[C.jsx("input",{type:"text",className:"form-control stringmt-input",value:e,readOnly:!0}),C.jsx("div",{className:"input-group-append",children:C.jsx("button",{type:"button",onClick:()=>navigator.clipboard.writeText(e).catch(console.error),className:"btn btn-primary",children:"Copy"})})]})]})},Uv=()=>C.jsxs("ol",{children:[C.jsxs("li",{children:[C.jsx("strong",{children:"Q: What does vJass2Lua convert?"}),C.jsx("br",{}),"A: It converts pasted vJASS or Zinc source into candidate Lua source. It does not open a Warcraft III map, read a trigger tree, convert GUI triggers, resolve every map dependency, or write a finished map file. Review and test the generated Lua before using it in a map."]}),C.jsxs("li",{children:[C.jsx("strong",{children:"Q: Can I convert my entire map with this page?"}),C.jsx("br",{}),"A: No. The current tool has no .w3x/.w3m/.wtg import or export pipeline and cannot convert an entire map in one operation. Use it for source snippets or manually managed script sections."]}),C.jsxs("li",{children:[C.jsx("strong",{children:"Q: How do I enable Lua in a Warcraft III map?"}),C.jsx("br",{}),"A: This is a Warcraft III World Editor operation, separate from this page. On a backup copy, open Scenario > Map Options and select Lua in the Script Language dropdown. Blizzard’s Lua rollout notes say that maps using custom script must disable all custom triggers before conversion, so maps containing vJASS/custom script may require a staged migration rather than a simple switch. After switching, recreate or paste the reviewed Lua into the map’s Lua custom-script locations and test in-game."]}),C.jsxs("li",{children:[C.jsx("strong",{children:"Q: Does the runtime plugin make map conversion automatic?"}),C.jsx("br",{}),"A: No. The runtime plugin supplies compatibility behavior used by some generated Lua, such as struct/module-style support. It does not provide map-file access, trigger editing, GUI conversion, or dependency discovery. Its availability and compatibility still need to be verified for the target map and Warcraft III version."]}),C.jsxs("li",{children:[C.jsx("strong",{children:"Q: Can this page edit a HiveWE map directly?"}),C.jsx("br",{}),"A: Not currently. A browser page cannot safely write to a local HiveWE project or map without a local companion application and an explicit bridge. HiveWE’s current upstream feature list focuses on terrain, object, pathing, and related editor features; its README points to WC3 TypeScript as a separate trigger-editing tool. A direct integration would therefore require coordinated changes in the native editor and a local bridge API."]}),C.jsxs("li",{children:[C.jsx("strong",{children:"Q: What is the safest current workflow?"}),C.jsx("br",{}),"A: Keep the original map under version control or backups, export or copy one source unit at a time, convert it here, inspect the generated Lua and EmmyLua annotations, install any required runtime code, then test in a Lua-configured map. Treat warnings, undeclared API globals, initialization order, and runtime behavior as manual review items."]})]}),Fv=`/*\r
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
`,$v=`//! zinc

library RetroFade {
/*
 *  The current fade-functionality is very primitive at the moment.  If you have dynamic fog in your
 *  map that changes sometimes, I don't recommend this library for you.
 */
    constant real

        DURATION                = 2.00      ,
        MAX_DISTANCE            = 1000.0    ,   /* Players whose cameras are out of this range will not see the fog fade */
        FLICKER_MAGNITUDE       = 300.0     ;   /* Factors between Z-End + this & Z-End - this */

    constant boolean

        FLICKER                 = true      ;

    real fog[];
    integer units[];
    boolean paused = true, want = false, to = true;
    constant integer Fz = 18, FZ = 19, Fd = 20, Fr = 21, Fg = 22, Fb = 23;

    function onInit() {
        integer i;  /*    Your fog settings     Retro's fog settings
    Fog type                     |                       |                   Allowed values
    ¯¯¯¯¯¯¯¯                     V                       V                   ¯¯¯¯¯¯¯¯¯¯¯¯¯¯
    |  Z-Start */    fog[0]  = 3000.00   ;     fog[6]  = 1250.0    ; /*      0.00  to  ????
    ---------------------------------------------------------------------------------------
    |    Z-End */    fog[1]  = 5000.00   ;     fog[7]  = 3250.00   ; /*      0.00  to  ????
    ---------------------------------------------------------------------------------------
    |  Density */    fog[2]  = 0.50      ;     fog[8]  = 0.1       ; /*      0.00  to  1.00
    ---------------------------------------------------------------------------------------
    |      Red */    fog[3]  = 1.00      ;     fog[9]  = 0.35      ; /*      0.00  to  1.00
    ---------------------------------------------------------------------------------------
    |    Green */    fog[4]  = 1.00      ;     fog[10] = 0.35      ; /*      0.00  to  1.00
    ---------------------------------------------------------------------------------------
    |     Blue */    fog[5]  = 1.00      ;     fog[11] = 0.00      ; /*      0.00  to  1.00
    ---------------------------------------------------------------------------------------
 */
        for (i = 0; i < 24; i+= 1)  i:units = 0;
        for (i = 0; i < 6;  i+= 1) {

            if (i:fog==fog[i + 6]) {
                if (i:fog < 0.999)  i:fog+= 0.001;
                else                i:fog-= 0.001;
            }

            fog[i + 12] = (i:fog - fog[i + 6])/(DURATION / RETRO_TIMEOUT);
            fog[i + 18] =  i:fog;
        }
    }

    public struct retrofade [] {

        private static method handler()-> boolean {
            integer i = 18;

            if (!want && paused)
                return false;

            static if (FLICKER) {
                if (GetRandomReal(0.0, 2.0)<=RETRO_TIMEOUT)
                    SetTerrainFogEx(0, Fz:fog, GetRandomReal(FZ:fog - FLICKER_MAGNITUDE, FZ:fog + FLICKER_MAGNITUDE), Fd:fog, Fr:fog, Fg:fog, Fb:fog);
            }

            if (paused)
                return false;

            if (to) while (i < 24) { /* Fade into retro-fog */

                if   ( i:fog <= fog[i - 12]) {
                       i:fog  = fog[i - 12];        paused = true;  break;
                } else i:fog -= fog[i -  6];                        i+= 1;
            }
            else while (i < 24) { /* Fade into normal-fog */

                if   ( i:fog >= fog[i - 18]) {
                       i:fog  = fog[i - 18];        paused = true;  break;
                } else i:fog += fog[i -  6];                        i+= 1;
            }

            SetTerrainFogEx (0, Fz:fog, FZ:fog, Fd:fog, Fr:fog, Fg:fog, Fb:fog);

            return false;
        }

        module RetroTimerModule;

        static method CamCheck (real centerX, real centerY) -> boolean {
         real   cam_x= GetCameraTargetPositionX(), cam_y= GetCameraTargetPositionY();
         return(cam_x >= centerX - MAX_DISTANCE && cam_y >= centerY - MAX_DISTANCE &&
                cam_x <= centerX + MAX_DISTANCE && cam_y <= centerY + MAX_DISTANCE );
        }

        static method yes (player whichPlayer, real x, real y) {
            integer id = GetPlayerId(whichPlayer);
            if (GetLocalPlayer() != whichPlayer || whichPlayer == null || id > 11)
                return;

            if (CamCheck(x, y)) {
                to = true;
                want = true;
                if (paused)
                    paused = false;
            }

            units[id]+= 1;
        }

        static method no (player whichPlayer) {
            integer id = GetPlayerId(whichPlayer);
            if (GetLocalPlayer() != whichPlayer || whichPlayer==null || id > 11)
                return;

            units[id]-= 1;
            if (units[id] <= 0) {
                units[id] = 0;
                to = false;
                want = false;
                if (paused)
                    paused = false;
            }
        }

    }
}
//! endzinc
`,Gv=`library Table /* made by Bribe, special thanks to Vexorian & Nestharus, version 6

    One map, one hashtable, one Table struct.

    Version 6 combines multi-dimensional Tables, TableArray, HandleTable and StringTable into...

        ...Table.

    What's changed? What does the API look like now? Read on to find out:

    Universal Table operations:
    | static method create takes nothing returns Table
    |     create a new Table
    |
    | method destroy takes nothing returns nothing
    |     flush and destroy the Table.
    |
    |     NOTE: this method incorporates the former TableArray.flush() method.
    |
    | method flush takes nothing returns nothing
    |     Erase all saved values inside of the Table
    |
    |     NOTE: This does not flush all parallel instances in a forked Table.
    |           It only flushes the current Table instance.
    |
    | static method createFork takes integer width returns Table
    |     creates a Table that is a negative integer rather than positive one.
    |
    |     NOTE: formerly, this was \`static method operator []\` on TableArray.
    |
    | method switch takes integer offset returns Table
    |     switches from the current Table to any offset between 0 and 'width - 1'
    |
    |     NOTE: formerly, this was \`method operator []\` on TableArray.
    |
    |     NOTE: Only works with Tables created as forks.
    |
    | method measureFork takes nothing returns integer
    |     returns the number passed to \`createFork\`.
    |     formerly, this was \`method size\` on TableArray.
    |
    | method getKeys takes nothing returns Table
    |     returns a readonly Table containing:
    |       [0] - the number of tracked keys in the Table
    |       [1->number of keys] - contiguous list of keys found inside of the Table.
    |           Effectively combines Object.keys(obj) from JavaScript with 1-based arrays of Lua.
    |
    | -> How to iterate to access values:
    |
    |     local Table keys = myTable.getKeys()
    |     local integer i = keys[0]
    |     loop
    |         exitwhen i == 0
    |         call BJDebugMsg("My value is: " + I2S(myTable[keys[i]]))
    |         set i = i - 1
    |     endloop
    |

    Standard Table operations (store Tables or integers against integer keys):
    | method operator [] takes integer key returns Table
    |     load the value at index \`key\`
    |
    | method operator []= takes integer key, Table value returns nothing
    |     assign "value" to index \`key\` without tracking it. Like \`rawset\` in Lua.
    |
    | method remove takes integer key returns nothing
    |     remove the value at index \`key\`
    |
    | method has takes integer key returns boolean
    |     whether or not \`key\` has been assigned
    |
    | method save takes integer key, Table value returns Table
    |     a new method to not just add the value to the Table, but to also track it.
    |     Returns \`this\` Table, so \`save\` calls can be daisy-chained.
    |

    Multi-Dimensional Table operations (store nested Tables against integer keys):
    | method link takes integer key returns Table
    |     Checks if a Table already exists at the key, and creates one if not.
    |
    |     Note: Formerly, you needed to create a Table2/3/4/5D/T to access this method.
    |     Note: Can be substituted for \`[]\` if you are certain that the key is set.
    |
    |     Note: Links are all tracked by default. To avoid the extra tracking behavior,
    |           you can either use a static Table (\`struct.typeid\` or \`key\`) or you can
    |           use Table.createFork(1) instead of Table.create() or
    |           myTable.forkLink(1, key) instead of myTable.link(key)
    |
    | method forkLink takes integer width, integer key returns Table
    |       Checks if a Fork already exists at the key, and creates one with the chosen size if not.

    HandleTable operations (store Tables against handle keys):
    | method operator get takes handle key returns Tables
    |     Alias for \`[]\`
    |
    | method operator store takes handle key, Table value returns Table
    |     Alias for \`save\`
    |
    | method forget takes handle key returns nothing
    |     Alias for \`remove\`
    |
    | method stores takes handle key returns boolean
    |     Alias for \`has\`
    |
    | method bind takes handle key returns Table
    |     Alias for \`link\`
    |
    | method forkBind takes handle key returns Table
    |     Alias for \`forkLink\`

    StringTable operations (store Tables against string keys):
    | method operator read takes string key returns Table
    |     Alias for \`[]\`
    |
    | method operator write takes string key, Table value returns Table
    |     Alias for \`save\`
    |
    | method delete takes string key returns nothing
    |     Alias for \`remove\`
    |
    | method written takes string key returns boolean
    |     Alias for \`has\`
    |
    | method join takes string key returns Table
    |     Alias for \`link\`
    |
    | method forkJoin takes string key returns Table
    |     Alias for \`forkLink\`

    Tables that store non-integer/Table values can access the \`standard\` Table API just by using .type syntax:
    | myTable.unit[5] = GetTriggerUnit()
    | myTable.unit.save(10, GetTriggerUnit())
    | myTable.unit.store(GetAttacker(), GetTriggerUnit())
    | myTable.unit.write("whatever you want", GetTriggerUnit())
    |
    | myTable.handle.remove(10)
    | myTable.handle.forget(GetAttacker())
    | myTable.handle.delete("whatever you want")
    |
    | local string s = myTable.string[15]
    | local string t = myTable.string.get(GetSpellTargetUnit())
    | local string u = myTable.string.read("something you want")
    |
    | local boolean b = myTable.string.has(15)
    | local boolean c = myTable.string.stores(GetSpellTargetUnit())
    | local boolean d = myTable.string.written("something you want")

*/ requires optional Table5BC, optional TableVBC

globals
    private integer tableKeyGen = 8190  //Index generation for Tables starts from here. Configure it if your map contains more than this many structs or 'key' objects.

    private hashtable hashTable = InitHashtable() // The last hashtable.

    private constant boolean TEST = false      // set to \`true\` to enable error messages and \`print\`/\`toString\` API.
    private constant boolean DEEP_TEST = false // set to \`true\` to enable informational messages.

    private keyword addKey
    private keyword addTypedKey

    private keyword IntegerModule
    private keyword RealModule
    private keyword BooleanModule
    private keyword StringModule
    private keyword PlayerModule
    private keyword WidgetModule
    private keyword DestructableModule
    private keyword ItemModule
    private keyword UnitModule
    private keyword AbilityModule
    private keyword TimerModule
    private keyword TriggerModule
    private keyword TriggerConditionModule
    private keyword TriggerActionModule
    private keyword TriggerEventModule
    private keyword ForceModule
    private keyword GroupModule
    private keyword LocationModule
    private keyword RectModule
    private keyword BooleanExprModule
    private keyword SoundModule
    private keyword EffectModule
    private keyword UnitPoolModule
    private keyword ItemPoolModule
    private keyword QuestModule
    private keyword QuestItemModule
    private keyword DefeatConditionModule
    private keyword TimerDialogModule
    private keyword LeaderboardModule
    private keyword MultiboardModule
    private keyword MultiboardItemModule
    private keyword TrackableModule
    private keyword DialogModule
    private keyword ButtonModule
    private keyword TextTagModule
    private keyword LightningModule
    private keyword ImageModule
    private keyword UbersplatModule
    private keyword RegionModule
    private keyword FogStateModule
    private keyword FogModifierModule
    private keyword HashtableModule
    private keyword FrameModule

    private keyword AgentStruct
    private keyword HandleStruct
    private keyword IntegerStruct
    private keyword RealStruct
    private keyword BooleanStruct
    private keyword StringStruct
    private keyword PlayerStruct
    private keyword WidgetStruct
    private keyword DestructableStruct
    private keyword ItemStruct
    private keyword UnitStruct
    private keyword AbilityStruct
    private keyword TimerStruct
    private keyword TriggerStruct
    private keyword TriggerConditionStruct
    private keyword TriggerActionStruct
    private keyword TriggerEventStruct
    private keyword ForceStruct
    private keyword GroupStruct
    private keyword LocationStruct
    private keyword RectStruct
    private keyword BooleanExprStruct
    private keyword SoundStruct
    private keyword EffectStruct
    private keyword UnitPoolStruct
    private keyword ItemPoolStruct
    private keyword QuestStruct
    private keyword QuestItemStruct
    private keyword DefeatConditionStruct
    private keyword TimerDialogStruct
    private keyword LeaderboardStruct
    private keyword MultiboardStruct
    private keyword MultiboardItemStruct
    private keyword TrackableStruct
    private keyword DialogStruct
    private keyword ButtonStruct
    private keyword TextTagStruct
    private keyword LightningStruct
    private keyword ImageStruct
    private keyword UbersplatStruct
    private keyword RegionStruct
    private keyword FogStateStruct
    private keyword FogModifierStruct
    private keyword HashtableStruct
    private keyword FrameStruct
endglobals

struct Table extends array
    private static method operator shadowTable takes nothing returns Table
        // Table:Table:integer|real|string
        return HashtableStruct.typeid
    endmethod
    private static method operator parentTable takes nothing returns Table
        // Table:Table
        return RealStruct.typeid
    endmethod
    private static method operator hasChildTables takes nothing returns Table
        // Table:boolean
        return BooleanStruct.typeid
    endmethod
    private static method operator seenTables takes nothing returns Table
        // Table:boolean
        return StringStruct.typeid
    endmethod
    private static method operator instanceData takes nothing returns Table
        // Table:integer
        return Table.typeid
    endmethod
    private static method operator widths takes nothing returns Table
        // Table:integer
        return HandleStruct.typeid
    endmethod
    private static method operator recycledArrays takes nothing returns Table
        // The same table, but with a better name for its purpose.
        return HandleStruct.typeid
    endmethod
    private static integer forkKeyGen = 0
    private static boolean isShadow = false
    private static integer cleanUntil
    private static Table tableToClean

    method operator [] takes integer key returns Table
        return LoadInteger(hashTable, this, key)
    endmethod
    method read takes string key returns Table
        return this[StringHash(key)]
    endmethod
    method get takes handle key returns Table
        return this[GetHandleId(key)]
    endmethod

    method operator []= takes integer key, Table value returns nothing
        call SaveInteger(hashTable, this, key, value)
    endmethod

    method has takes integer key returns boolean
        return HaveSavedInteger(hashTable, this, key)
    endmethod
    method written takes string key returns boolean
        return this.has(StringHash(key))
    endmethod
    method stores takes handle key returns boolean
        return this.has(GetHandleId(key))
    endmethod

    // Remove all keys and values from a Table instance
    method flush takes nothing returns nothing
        local Table shadow = shadowTable[this]
        call FlushChildHashtable(hashTable, this)
        if this > 0 and shadow > 0 then
            call FlushChildHashtable(hashTable, shadow)
        endif
        call RemoveSavedBoolean(hashTable, hasChildTables, this)
    endmethod

    // This method enables quick table[parentIndex][childIndex].
    //
    // local Table table = Table.createFork(3)
    // set table[15] = 40 // index 0 remains on the same table, so there is no need to switch to one of the parallel tables.
    // set table.switch(1).unit[5] = GetTriggerUnit()
    // set table.switch(2)[10] = 20
    //
    // Inline-friendly when not running in \`TEST\` mode
    //
    method switch takes integer key returns Table
        static if TEST then
            local integer i = widths[this]
            if i == 0 then
                call BJDebugMsg("Table.switch Error: Tried to invoke 'switch' method on invalid Table: " + I2S(this))
            elseif key < 0 or key >= i then
                call BJDebugMsg("Table.switch Error: Tried to get key [" + I2S(key) + "] from outside bounds: " + I2S(i))
            endif
        endif
        return this + key
    endmethod

    // Returns a new Table instance that can save/load any hashtable-compatible data type.
    static method create takes nothing returns Table
        local Table table = instanceData[0]

        if table == 0 then
            set table = tableKeyGen + 1
            set tableKeyGen = table
            static if DEEP_TEST then
                call BJDebugMsg("Table.create getting new index: " + I2S(table))
            endif
        else
            set instanceData[0] = instanceData[table]
            static if DEEP_TEST then
                call BJDebugMsg("Table.create recycling index: " + I2S(table))
            endif
        endif

        set instanceData[table] = -1

        if isShadow then
            set isShadow = false
        else
            set isShadow = true
            set shadowTable[table] = Table.create()
        endif

        return table
    endmethod

    private method recycle takes nothing returns nothing
        call this.flush()
        if instanceData[this] != -1 then
            static if TEST then
                call BJDebugMsg("Table.recycle Error: " + I2S(this) + " is already inactive!")
            endif
            return
        endif
        set instanceData[this] = instanceData[0]
        set instanceData[0] = this
    endmethod

    private method setInactive takes nothing returns nothing
        local Table shadow = shadowTable[this]
        call this.recycle()
        if shadow > 0 then
            static if DEEP_TEST then
                call BJDebugMsg("Setting " + I2S(this) + " and its shadow " + I2S(shadow) + " to inactive state.")
            endif
            call shadow.recycle()
            call RemoveSavedInteger(hashTable, shadowTable, this)
            call RemoveSavedInteger(hashTable, parentTable, this)
        else
            static if DEEP_TEST then
                call BJDebugMsg("Setting Table: " + I2S(this) + " to inactive state.")
            endif
        endif
    endmethod

    // Returns:
    // -1: invalid Table for this operation (key/typeid/fork Table, or simply a destroyed/incorrect reference to a Table).
    //  0: key does not exist yet in the Table
    // >0: key exists in the Table.
    method getKeyIndex takes integer key returns integer
        local Table shadow = shadowTable[this]
        if this <= 0 or shadow == 0 then
            return -1
        endif
        return R2I(LoadReal(hashTable, shadow, key))
    endmethod

    method addKey takes integer key returns nothing
        local Table shadow
        local integer i = this.getKeyIndex(key)
        if i == 0 then
            set shadow = shadowTable[this]
            set i = shadow[0] + 1
            set shadow[0] = i
            set shadow[i] = key
            call SaveReal(hashTable, shadow, key, i)
            static if DEEP_TEST then
                call BJDebugMsg("Increasing table " + I2S(this) + "'s' key size to " + I2S(i))
            endif
        endif
    endmethod

    static if TEST then
        method addTypedKey takes integer key, string whichType returns nothing
            local Table shadow = shadowTable[this]
            local string oldType = LoadStr(hashTable, shadow, key)
            if oldType != null and oldType != whichType then
                call BJDebugMsg("Table.addKey Error: Type " + whichType + " and " + oldType + " saved at key: " + I2S(key))
            endif
            call SaveStr(hashTable, shadow, key, whichType)
            call this.addKey(key)
        endmethod
    endif

    private method nestTable takes integer key, Table table returns nothing
        set this[key] = table
        static if TEST then
            call this.addTypedKey(key, "Table")
        else
            call this.addKey(key)
        endif
        set parentTable[table] = this
        call SaveBoolean(hashTable, hasChildTables, this, true)
    endmethod

    method link takes integer key returns Table
        local Table table = this[key]
        if table == 0 then
            set table = Table.create()
            static if DEEP_TEST then
                call BJDebugMsg("Table(" + I2S(this) + ")[" + I2S(key) + "] => Table(" + I2S(table) + ")")
            endif
        elseif instanceData[table] != -1 then
            static if TEST then
                call BJDebugMsg("Table.link Error: Invalid Table " + I2S(table) + " found at key " + I2S(key))
            endif
            return 0
        endif
        call this.nestTable(key, table)
        return table
    endmethod

    method save takes integer key, Table value returns Table
        static if TEST then
            call Table(this).addTypedKey(key, "Table")
        else
            call Table(this).addKey(key)
        endif
        set this[key] = value
        return this
    endmethod
    method write takes string key, Table value returns Table
        return this.save(StringHash(key), value)
    endmethod
    method store takes handle key, Table value returns Table
        return this.save(GetHandleId(key), value)
    endmethod

    method join takes string key returns Table
        return this.link(StringHash(key))
    endmethod

    method bind takes handle key returns Table
        return this.link(GetHandleId(key))
    endmethod

    private static method cleanFork takes nothing returns nothing
        local Table table = tableToClean
        local integer exitWhen = table + 0x1000
        if exitWhen < cleanUntil then
            set tableToClean = exitWhen
            //Avoids hitting the op limit
            call ForForce(bj_FORCE_PLAYER[0], function Table.cleanFork)
        else
            set exitWhen = cleanUntil
        endif
        loop
            exitwhen table == exitWhen
            call table.flush()
            set table = table + 1
        endloop
    endmethod

    private method destroyFork takes nothing returns boolean
        local integer width = widths[this]
        local Table recycled
        local integer i = width

        if this >= 0 or width == 0 then
            return false
        endif

        set tableToClean = this
        set cleanUntil = this + widths[this]
        call Table.cleanFork()

        call RemoveSavedInteger(hashTable, widths, this) //Clear the array size from hash memory

        set recycled = recycledArrays.link(width)
        set recycled[this] = recycled[0]
        set recycled[0] = this

        return true
    endmethod

    // Returns a special type of Table with \`width\` parallel indices.
    //
    // local Table fork = Table.fork(width)
    //
    static method createFork takes integer width returns Table
        local Table recycled = recycledArrays.link(width) //Get the unique recycle list for this array size
        local Table fork = recycled[0]                         //The last-destroyed fork that had this array size

        if width <= 0 then
            static if TEST then
                call BJDebugMsg("Table.createFork Error: Invalid specified width: " + I2S(width))
            endif
            return 0
        endif

        if fork == 0 then
            set fork = forkKeyGen - width // If we start with 8190, the first fork index will be -8190
            set forkKeyGen = fork
        else
            set recycled[0] = recycled[fork]  //Set the last destroyed to the last-last destroyed
            call RemoveSavedInteger(hashTable, recycled, fork)
        endif

        set widths[fork] = width
        return fork
    endmethod

    method forkLink takes integer width, integer key returns Table
        local Table table = this[key]
        if table == 0 then
            set table = Table.createFork(width)
        elseif widths[this] == 0 then
            static if TEST then
                call BJDebugMsg("Table.forkLink Error: Invalid Table " + I2S(table) + " found at key " + I2S(key))
            endif
            return 0
        endif
        call this.nestTable(key, table)
        return table
    endmethod

    method forkJoin takes integer width, string key returns Table
        return this.forkLink(width, StringHash(key))
    endmethod

    method forkBind takes integer width, handle key returns Table
        return this.forkLink(width, GetHandleId(key))
    endmethod

    method getKeys takes nothing returns integer
        local Table shadow = shadowTable[this]
        if this <= 0 or shadow == 0 then
            static if TEST then
                call BJDebugMsg("Table.getKeys Error: Called on invalid Table " + I2S(this))
            endif
            return 0
        endif
        return shadow
    endmethod

    method measureFork takes nothing returns integer
        return widths[this]
    endmethod

    private method destroyDeep takes nothing returns nothing
        local Table shadow = shadowTable[this]
        local integer i = shadow[0] //get the number of tracked indices
        local Table table

        static if DEEP_TEST then
            call BJDebugMsg("Destroying Table: " + I2S(this) + " and all of its child tables.")
        endif

        // Mark this table as seen to avoid potentially-infinite recursion
        call SaveBoolean(hashTable, seenTables, this, true)

        loop
            exitwhen i == 0
            // Get the actual table using the index from shadow
            set table = this[shadow[i]]
            if table > 0 then
                if instanceData[table] == -1 and /*
                    */ parentTable[table] == this and /*
                    */ not LoadBoolean(hashTable, seenTables, table) /*
                */ then
                    if LoadBoolean(hashTable, hasChildTables, table) then
                        call table.destroyDeep()
                    else
                        call table.setInactive()
                    endif
                endif
            elseif table < 0 then
                call this.destroyFork()
            endif
            set i = i - 1
        endloop
        call this.setInactive()
    endmethod

    // Removes all data from a Table instance and recycles its index.
    method destroy takes nothing returns nothing
        if instanceData[this] != -1 then
            if not this.destroyFork() then
                static if TEST then
                    call BJDebugMsg("Table.destroy Error: Inactive Table: " + I2S(this))
                endif
            endif
        else
            if LoadBoolean(hashTable, hasChildTables, this) then
                call this.destroyDeep()
                call FlushChildHashtable(hashTable, seenTables)
            else
                call this.setInactive()
            endif
        endif
    endmethod

    method removeKey takes integer key returns nothing
        local Table shadow
        local Table child = this[key]
        local integer i = this.getKeyIndex(key)
        local integer top
        if i > 0 then
            set shadow = shadowTable[this]
            static if TEST then
                call RemoveSavedString(hashTable, shadow, key)
            endif
            set top = shadow[0]
            if top == 1 then
                call FlushChildHashtable(hashTable, shadow)
            else
                call RemoveSavedReal(hashTable, shadow, key)
                set shadow[0] = top - 1
                if top != i then
                    set key = shadow[top]
                    set shadow[i] = key
                    call SaveReal(hashTable, shadow, key, i)
                endif
                call RemoveSavedInteger(hashTable, shadow, top)
            endif
        endif
        if child > 0 and /*
            */ instanceData[child] == -1 and /*
            */ parentTable[child] == this /*
        */ then
            call child.destroy()
        endif
    endmethod

    method remove takes integer key returns nothing
        call this.removeKey(key)
        call RemoveSavedInteger(hashTable, this, key)
    endmethod
    method delete takes string key returns nothing
        call this.remove(StringHash(key))
    endmethod
    method forget takes handle key returns nothing
        call this.remove(GetHandleId(key))
    endmethod

    method operator handle takes nothing returns HandleStruct
        return this
    endmethod

    method operator agent takes nothing returns AgentStruct
        return this
    endmethod

    // Implement modules for handle/agent/integer/real/boolean/string/etc syntax.
    implement IntegerModule
    implement RealModule
    implement BooleanModule
    implement StringModule
    implement PlayerModule
    implement WidgetModule
    implement DestructableModule
    implement ItemModule
    implement UnitModule
    implement AbilityModule
    implement TimerModule
    implement TriggerModule
    implement TriggerConditionModule
    implement TriggerActionModule
    implement TriggerEventModule
    implement ForceModule
    implement GroupModule
    implement LocationModule
    implement RectModule
    implement BooleanExprModule
    implement SoundModule
    implement EffectModule
    implement UnitPoolModule
    implement ItemPoolModule
    implement QuestModule
    implement QuestItemModule
    implement DefeatConditionModule
    implement TimerDialogModule
    implement LeaderboardModule
    implement MultiboardModule
    implement MultiboardItemModule
    implement TrackableModule
    implement DialogModule
    implement ButtonModule
    implement TextTagModule
    implement LightningModule
    implement ImageModule
    implement UbersplatModule
    implement RegionModule
    implement FogStateModule
    implement FogModifierModule
    implement HashtableModule
    implement FrameModule

    static if TEST then
        private method toStringFn takes integer depth returns string
            local Table shadow = shadowTable[this]
            local integer i = shadow[0]
            local string indent = ""
            local integer k = 0
            local string output
            local Table table
            local string typeOf
            local string value
            local integer keyOf
            local string parsedKey

            // Determine if this is a tracked table and if it's already been seen
            if this > 0 and shadow > 0 then
                if HaveSavedBoolean(hashTable, seenTables, this) then
                    // Show already-referenced Table:
                    return "Seen Table(" + I2S(this) + ")"
                endif
                call SaveBoolean(hashTable, seenTables, this, true)
                if i == 0 then
                    // Show empty Table:
                    return "Table(" + I2S(this) + ")[]"
                endif
                set output = "Table(" + I2S(this) + ")["
            elseif instanceData[this] > 0 then
                return "Destroyed Table(" + I2S(this) + ")"
            elseif widths[this] > 0 then
                return "Tables " + I2S(this) + " through " + I2S(this + widths[this] - 1)
            elseif instanceData[this] == 0 then
                return "Invalid Table(" + I2S(this) + ")"
            endif

            loop
                exitwhen k == depth
                set indent = indent + "  "
                set k = k + 1
            endloop

            loop
                exitwhen i == 0
                set keyOf = shadow[i]
                set typeOf = LoadStr(hashTable, shadow, keyOf)
                set parsedKey = I2S(keyOf)
                if typeOf == "Table" then
                    set table = this[keyOf]
                    set typeOf = ""
                    if instanceData[keyOf] == -1 or widths[keyOf] > 0 then
                        set parsedKey = Table(keyOf).toStringFn(depth)
                    endif
                    if instanceData[table] == -1 or widths[table] > 0 then
                        set value = table.toStringFn(depth + 1)
                    else
                        set value = I2S(table) // simple integer
                    endif
                elseif typeOf == "integer" then
                    set typeOf = ""
                    set value = I2S(this[keyOf])
                elseif typeOf == "string" then
                    set typeOf = ""
                    set value = "\\"" + LoadStr(hashTable, this, keyOf) + "\\""
                elseif typeOf == "real" then
                    set typeOf = ""
                    set value = R2S(LoadReal(hashTable, this, keyOf))
                elseif typeOf == "boolean" then
                    set typeOf = ""
                    if LoadBoolean(hashTable, this, keyOf) then
                        set value = "true"
                    else
                        set value = "false"
                    endif
                elseif typeOf == null then
                    set typeOf = ""
                    set value = "untracked value"
                else
                    set value = ""
                endif
                set output = output + "\\n" + indent + "  [" + parsedKey + "] = " + typeOf + value
                set i = i - 1
            endloop

            return output + "\\n" + indent + "]"
        endmethod

        method toString takes nothing returns string
            local string result = this.toStringFn(0)
            call seenTables.flush()
            return result
        endmethod

        method print takes nothing returns nothing
            call BJDebugMsg(toString())
        endmethod
    endif

    //! runtextmacro optional TABLE_VBC_METHODS()
endstruct

/*
    Create API for stuff like:
        set table.unit[key] = GetTriggerUnit()
        local boolean b = table.handle.has(key)
        local unit u = table.unit[key]
        set table.handle.remove(key)

    These structs include the entire hashtable API as wrappers.

    Feel free to remove any types that you don't use.
*/

struct HandleStruct extends array
    method remove takes integer key returns nothing
        call Table(this).removeKey(key)
        call RemoveSavedHandle(hashTable, this, key)
    endmethod
    method delete takes string key returns nothing
        call this.remove(StringHash(key))
    endmethod
    method forget takes handle key returns nothing
        call this.remove(GetHandleId(key))
    endmethod

    method operator []= takes integer key, handle h returns nothing
        if h != null then
            // "But I need hashtables to typecast generic handles into ..." - say no more. I got u fam.
            call SaveFogStateHandle(hashTable, this, key, ConvertFogState(GetHandleId(h)))
        else
            call this.remove(key)
        endif
    endmethod
    method save takes integer key, agent value returns Table
        static if TEST then
            call Table(this).addTypedKey(key, "handle")
        else
            call Table(this).addKey(key)
        endif
        set this[key] = value
        return this
    endmethod
    method write takes string key, agent value returns Table
        return this.save(StringHash(key), value)
    endmethod
    method store takes handle key, agent value returns Table
        return this.save(GetHandleId(key), value)
    endmethod

    method has takes integer key returns boolean
        return HaveSavedHandle(hashTable, this, key)
    endmethod
    method written takes string key returns boolean
        return this.has(StringHash(key))
    endmethod
    method stores takes handle key returns boolean
        return this.has(GetHandleId(key))
    endmethod
endstruct

struct AgentStruct extends array
    method operator []= takes integer key, agent value returns nothing
        call SaveAgentHandle(hashTable, this, key, value)
    endmethod
    method save takes integer key, agent value returns Table
        static if TEST then
            call Table(this).addTypedKey(key, "agent")
        else
            call Table(this).addKey(key)
        endif
        set this[key] = value
        return this
    endmethod
    method write takes string key, agent value returns Table
        return this.save(StringHash(key), value)
    endmethod
    method store takes handle key, agent value returns Table
        return this.save(GetHandleId(key), value)
    endmethod
endstruct

//! textmacro BASIC_VALUE_TABLE takes SUPER, FUNC, TYPE
struct $SUPER$Struct extends array
    method operator [] takes integer key returns $TYPE$
        return Load$FUNC$(hashTable, this, key)
    endmethod
    method get takes handle key returns $TYPE$
        return this[GetHandleId(key)]
    endmethod
    method read takes string key returns $TYPE$
        return this[StringHash(key)]
    endmethod

    method operator []= takes integer key, $TYPE$ value returns nothing
        call Save$FUNC$(hashTable, this, key, value)
    endmethod
    method save takes integer key, $TYPE$ value returns Table
        static if TEST then
            call Table(this).addTypedKey(key, "$TYPE$")
        else
            call Table(this).addKey(key)
        endif
        set this[key] = value
        return this
    endmethod
    method store takes handle key, $TYPE$ value returns Table
        return this.save(GetHandleId(key), value)
    endmethod
    method write takes string key, $TYPE$ value returns Table
        return this.save(StringHash(key), value)
    endmethod

    method has takes integer key returns boolean
        return HaveSaved$SUPER$(hashTable, this, key)
    endmethod
    method written takes string key returns boolean
        return this.has(StringHash(key))
    endmethod
    method stores takes handle key returns boolean
        return this.has(GetHandleId(key))
    endmethod

    method remove takes integer key returns nothing
        call Table(this).removeKey(key)
        call RemoveSaved$SUPER$(hashTable, this, key)
    endmethod
    method delete takes string key returns nothing
        call this.remove(StringHash(key))
    endmethod
    method forget takes handle key returns nothing
        call this.remove(GetHandleId(key))
    endmethod
endstruct
module $SUPER$Module
    method operator $TYPE$ takes nothing returns $SUPER$Struct
        return this
    endmethod
endmodule
//! endtextmacro
//! runtextmacro BASIC_VALUE_TABLE("Real", "Real", "real")
//! runtextmacro BASIC_VALUE_TABLE("Boolean", "Boolean", "boolean")
//! runtextmacro BASIC_VALUE_TABLE("String", "Str", "string")
//! runtextmacro BASIC_VALUE_TABLE("Integer", "Integer", "integer")

//! textmacro HANDLE_VALUE_TABLE takes FUNC, TYPE
struct $FUNC$Struct extends array
    method operator [] takes integer key returns $TYPE$
        return Load$FUNC$Handle(hashTable, this, key)
    endmethod
    method get takes handle key returns $TYPE$
        return this[GetHandleId(key)]
    endmethod
    method read takes string key returns $TYPE$
        return this[StringHash(key)]
    endmethod

    method operator []= takes integer key, $TYPE$ value returns nothing
        call Save$FUNC$Handle(hashTable, this, key, value)
    endmethod
    method save takes integer key, $TYPE$ value returns Table
        static if TEST then
            call Table(this).addTypedKey(key, "$TYPE$")
        else
            call Table(this).addKey(key)
        endif
        set this[key] = value
        return this
    endmethod
    method store takes handle key, $TYPE$ value returns Table
        return this.save(GetHandleId(key), value)
    endmethod
    method write takes string key, $TYPE$ value returns Table
        return this.save(StringHash(key), value)
    endmethod

    // deprecated; use handle.has/stores/written
    method has takes integer key returns boolean
        return HaveSavedHandle(hashTable, this, key)
    endmethod

    // deprecated; use handle.remove/forget/delete
    method remove takes integer key returns nothing
        call HandleStruct(this).remove(key)
    endmethod
endstruct
module $FUNC$Module
    method operator $TYPE$ takes nothing returns $FUNC$Struct
        return this
    endmethod
endmodule
//! endtextmacro
//! runtextmacro HANDLE_VALUE_TABLE("Player", "player")
//! runtextmacro HANDLE_VALUE_TABLE("Widget", "widget")
//! runtextmacro HANDLE_VALUE_TABLE("Destructable", "destructable")
//! runtextmacro HANDLE_VALUE_TABLE("Item", "item")
//! runtextmacro HANDLE_VALUE_TABLE("Unit", "unit")
//! runtextmacro HANDLE_VALUE_TABLE("Ability", "ability")
//! runtextmacro HANDLE_VALUE_TABLE("Timer", "timer")
//! runtextmacro HANDLE_VALUE_TABLE("Trigger", "trigger")
//! runtextmacro HANDLE_VALUE_TABLE("TriggerCondition", "triggercondition")
//! runtextmacro HANDLE_VALUE_TABLE("TriggerAction", "triggeraction")
//! runtextmacro HANDLE_VALUE_TABLE("TriggerEvent", "event")
//! runtextmacro HANDLE_VALUE_TABLE("Force", "force")
//! runtextmacro HANDLE_VALUE_TABLE("Group", "group")
//! runtextmacro HANDLE_VALUE_TABLE("Location", "location")
//! runtextmacro HANDLE_VALUE_TABLE("Rect", "rect")
//! runtextmacro HANDLE_VALUE_TABLE("BooleanExpr", "boolexpr")
//! runtextmacro HANDLE_VALUE_TABLE("Sound", "sound")
//! runtextmacro HANDLE_VALUE_TABLE("Effect", "effect")
//! runtextmacro HANDLE_VALUE_TABLE("UnitPool", "unitpool")
//! runtextmacro HANDLE_VALUE_TABLE("ItemPool", "itempool")
//! runtextmacro HANDLE_VALUE_TABLE("Quest", "quest")
//! runtextmacro HANDLE_VALUE_TABLE("QuestItem", "questitem")
//! runtextmacro HANDLE_VALUE_TABLE("DefeatCondition", "defeatcondition")
//! runtextmacro HANDLE_VALUE_TABLE("TimerDialog", "timerdialog")
//! runtextmacro HANDLE_VALUE_TABLE("Leaderboard", "leaderboard")
//! runtextmacro HANDLE_VALUE_TABLE("Multiboard", "multiboard")
//! runtextmacro HANDLE_VALUE_TABLE("MultiboardItem", "multiboarditem")
//! runtextmacro HANDLE_VALUE_TABLE("Trackable", "trackable")
//! runtextmacro HANDLE_VALUE_TABLE("Dialog", "dialog")
//! runtextmacro HANDLE_VALUE_TABLE("Button", "button")
//! runtextmacro HANDLE_VALUE_TABLE("TextTag", "texttag")
//! runtextmacro HANDLE_VALUE_TABLE("Lightning", "lightning")
//! runtextmacro HANDLE_VALUE_TABLE("Image", "image")
//! runtextmacro HANDLE_VALUE_TABLE("Ubersplat", "ubersplat")
//! runtextmacro HANDLE_VALUE_TABLE("Region", "region")
//! runtextmacro HANDLE_VALUE_TABLE("FogState", "fogstate")
//! runtextmacro HANDLE_VALUE_TABLE("FogModifier", "fogmodifier")
//! runtextmacro HANDLE_VALUE_TABLE("Hashtable", "hashtable")
//! runtextmacro HANDLE_VALUE_TABLE("Frame", "framehandle")

//! runtextmacro optional TABLE_VBC_STRUCTS()

// Run these only to support backwards-compatibility.
// If you want to use them, include the Table5BC library in your script.
//! runtextmacro optional TABLE_ARRAY_BC()
//! runtextmacro optional TableXD("Table2D", "Table", "createFork(1)")
//! runtextmacro optional TableXD("Table3D", "Table2D", "createFork(1)")
//! runtextmacro optional TableXD("Table4D", "Table3D", "createFork(1)")
//! runtextmacro optional TableXD("Table5D", "Table4D", "createFork(1)")
//! runtextmacro optional TableXD("Table2DT", "Table", "create()")
//! runtextmacro optional TableXD("Table3DT", "Table2DT", "create()")
//! runtextmacro optional TableXD("Table4DT", "Table3DT", "create()")
//! runtextmacro optional TableXD("Table5DT", "Table4DT", "create()")
//! runtextmacro optional TableXD("HashTable", "Table", "createFork(1)")
//! runtextmacro optional TableXD("HashTableEx", "Table", "create()")

endlibrary
`,jv=[{name:"Damage Engine",source:Fv},{name:"RetroFade",source:$v},{name:"Table",source:Gv}],zv=()=>{const e=B.useContext(hr);return C.jsx("div",{className:"example-actions",children:jv.map(({name:n,source:t})=>C.jsx("button",{type:"button",className:"btn btn-primary",onClick:()=>Of(e,t,n),children:n},n))})};const Hv=()=>{const e={intro:{title:"Introduction",component:Pv},reqs:{title:"Requirements",component:Rv},opt:{title:"Optional",component:Ov},faq:{title:"FAQs",component:Uv},examples:{title:"Examples",component:zv}},[n,t]=B.useState("intro");return C.jsxs("div",{className:"footer",children:[C.jsx("div",{className:"tab-buttons",role:"tablist","aria-label":"Information",children:Object.entries(e).map(([r,{title:i}])=>C.jsx("button",{type:"button",role:"tab","aria-selected":n===r,"aria-controls":`tab-panel-${r}`,className:n===r?"active":"",onClick:()=>t(r),children:i},r))}),C.jsx("div",{id:`tab-panel-${n}`,role:"tabpanel",className:"tab-panel",children:Un.createElement(e[n].component)})]})};const Bv=()=>{const e=Lm();return C.jsx("div",{className:"app",children:C.jsxs(hr.Provider,{value:e,children:[C.jsxs("header",{className:"app-header",children:[C.jsxs("div",{className:"app-brand",children:[C.jsx("h1",{children:"vJass2Lua"}),C.jsx("p",{children:"Transcompile vJASS and Zinc into Warcraft III Lua."})]}),C.jsx(Mv,{})]}),C.jsx("div",{className:"editor-area",children:C.jsx(Lv,{})}),C.jsx(Nv,{}),C.jsx(Hv,{})]})})};Mo.createRoot(document.getElementById("root")).render(C.jsx(Un.StrictMode,{children:C.jsx(Bv,{})}));
