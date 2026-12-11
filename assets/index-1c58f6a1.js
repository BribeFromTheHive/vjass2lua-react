(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(i){if(i.ep)return;i.ep=!0;const a=t(i);fetch(i.href,a)}})();var mo=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Fc(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Gc={exports:{}},Va={},$c={exports:{}},oe={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bi=Symbol.for("react.element"),qh=Symbol.for("react.portal"),ep=Symbol.for("react.fragment"),np=Symbol.for("react.strict_mode"),tp=Symbol.for("react.profiler"),rp=Symbol.for("react.provider"),ip=Symbol.for("react.context"),ap=Symbol.for("react.forward_ref"),op=Symbol.for("react.suspense"),sp=Symbol.for("react.memo"),lp=Symbol.for("react.lazy"),cu=Symbol.iterator;function up(e){return e===null||typeof e!="object"?null:(e=cu&&e[cu]||e["@@iterator"],typeof e=="function"?e:null)}var Bc={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Hc=Object.assign,Vc={};function Sr(e,n,t){this.props=e,this.context=n,this.refs=Vc,this.updater=t||Bc}Sr.prototype.isReactComponent={};Sr.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};Sr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Wc(){}Wc.prototype=Sr.prototype;function qs(e,n,t){this.props=e,this.context=n,this.refs=Vc,this.updater=t||Bc}var el=qs.prototype=new Wc;el.constructor=qs;Hc(el,Sr.prototype);el.isPureReactComponent=!0;var du=Array.isArray,Yc=Object.prototype.hasOwnProperty,nl={current:null},Kc={key:!0,ref:!0,__self:!0,__source:!0};function Jc(e,n,t){var r,i={},a=null,o=null;if(n!=null)for(r in n.ref!==void 0&&(o=n.ref),n.key!==void 0&&(a=""+n.key),n)Yc.call(n,r)&&!Kc.hasOwnProperty(r)&&(i[r]=n[r]);var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){for(var s=Array(l),c=0;c<l;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in l=e.defaultProps,l)i[r]===void 0&&(i[r]=l[r]);return{$$typeof:bi,type:e,key:a,ref:o,props:i,_owner:nl.current}}function cp(e,n){return{$$typeof:bi,type:e.type,key:n,ref:e.ref,props:e.props,_owner:e._owner}}function tl(e){return typeof e=="object"&&e!==null&&e.$$typeof===bi}function dp(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var fu=/\/+/g;function vo(e,n){return typeof e=="object"&&e!==null&&e.key!=null?dp(""+e.key):n.toString(36)}function na(e,n,t,r,i){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(a){case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case bi:case qh:o=!0}}if(o)return o=e,i=i(o),e=r===""?"."+vo(o,0):r,du(i)?(t="",e!=null&&(t=e.replace(fu,"$&/")+"/"),na(i,n,t,"",function(c){return c})):i!=null&&(tl(i)&&(i=cp(i,t+(!i.key||o&&o.key===i.key?"":(""+i.key).replace(fu,"$&/")+"/")+e)),n.push(i)),1;if(o=0,r=r===""?".":r+":",du(e))for(var l=0;l<e.length;l++){a=e[l];var s=r+vo(a,l);o+=na(a,n,t,s,i)}else if(s=up(e),typeof s=="function")for(e=s.call(e),l=0;!(a=e.next()).done;)a=a.value,s=r+vo(a,l++),o+=na(a,n,t,s,i);else if(a==="object")throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.");return o}function Oi(e,n,t){if(e==null)return e;var r=[],i=0;return na(e,r,"","",function(a){return n.call(t,a,i++)}),r}function fp(e){if(e._status===-1){var n=e._result;n=n(),n.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var Qe={current:null},ta={transition:null},hp={ReactCurrentDispatcher:Qe,ReactCurrentBatchConfig:ta,ReactCurrentOwner:nl};oe.Children={map:Oi,forEach:function(e,n,t){Oi(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return Oi(e,function(){n++}),n},toArray:function(e){return Oi(e,function(n){return n})||[]},only:function(e){if(!tl(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};oe.Component=Sr;oe.Fragment=ep;oe.Profiler=tp;oe.PureComponent=qs;oe.StrictMode=np;oe.Suspense=op;oe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=hp;oe.cloneElement=function(e,n,t){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Hc({},e.props),i=e.key,a=e.ref,o=e._owner;if(n!=null){if(n.ref!==void 0&&(a=n.ref,o=nl.current),n.key!==void 0&&(i=""+n.key),e.type&&e.type.defaultProps)var l=e.type.defaultProps;for(s in n)Yc.call(n,s)&&!Kc.hasOwnProperty(s)&&(r[s]=n[s]===void 0&&l!==void 0?l[s]:n[s])}var s=arguments.length-2;if(s===1)r.children=t;else if(1<s){l=Array(s);for(var c=0;c<s;c++)l[c]=arguments[c+2];r.children=l}return{$$typeof:bi,type:e.type,key:i,ref:a,props:r,_owner:o}};oe.createContext=function(e){return e={$$typeof:ip,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:rp,_context:e},e.Consumer=e};oe.createElement=Jc;oe.createFactory=function(e){var n=Jc.bind(null,e);return n.type=e,n};oe.createRef=function(){return{current:null}};oe.forwardRef=function(e){return{$$typeof:ap,render:e}};oe.isValidElement=tl;oe.lazy=function(e){return{$$typeof:lp,_payload:{_status:-1,_result:e},_init:fp}};oe.memo=function(e,n){return{$$typeof:sp,type:e,compare:n===void 0?null:n}};oe.startTransition=function(e){var n=ta.transition;ta.transition={};try{e()}finally{ta.transition=n}};oe.unstable_act=function(){throw Error("act(...) is not supported in production builds of React.")};oe.useCallback=function(e,n){return Qe.current.useCallback(e,n)};oe.useContext=function(e){return Qe.current.useContext(e)};oe.useDebugValue=function(){};oe.useDeferredValue=function(e){return Qe.current.useDeferredValue(e)};oe.useEffect=function(e,n){return Qe.current.useEffect(e,n)};oe.useId=function(){return Qe.current.useId()};oe.useImperativeHandle=function(e,n,t){return Qe.current.useImperativeHandle(e,n,t)};oe.useInsertionEffect=function(e,n){return Qe.current.useInsertionEffect(e,n)};oe.useLayoutEffect=function(e,n){return Qe.current.useLayoutEffect(e,n)};oe.useMemo=function(e,n){return Qe.current.useMemo(e,n)};oe.useReducer=function(e,n,t){return Qe.current.useReducer(e,n,t)};oe.useRef=function(e){return Qe.current.useRef(e)};oe.useState=function(e){return Qe.current.useState(e)};oe.useSyncExternalStore=function(e,n,t){return Qe.current.useSyncExternalStore(e,n,t)};oe.useTransition=function(){return Qe.current.useTransition()};oe.version="18.2.0";$c.exports=oe;var z=$c.exports;const Wn=Fc(z);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var pp=z,gp=Symbol.for("react.element"),mp=Symbol.for("react.fragment"),vp=Object.prototype.hasOwnProperty,yp=pp.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Tp={key:!0,ref:!0,__self:!0,__source:!0};function Qc(e,n,t){var r,i={},a=null,o=null;t!==void 0&&(a=""+t),n.key!==void 0&&(a=""+n.key),n.ref!==void 0&&(o=n.ref);for(r in n)vp.call(n,r)&&!Tp.hasOwnProperty(r)&&(i[r]=n[r]);if(e&&e.defaultProps)for(r in n=e.defaultProps,n)i[r]===void 0&&(i[r]=n[r]);return{$$typeof:gp,type:e,key:a,ref:o,props:i,_owner:yp.current}}Va.Fragment=mp;Va.jsx=Qc;Va.jsxs=Qc;Gc.exports=Va;var S=Gc.exports,qo={},Xc={exports:{}},hn={},Zc={exports:{}},qc={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function n(x,g){var L=x.length;x.push(g);e:for(;0<L;){var U=L-1>>>1,G=x[U];if(0<i(G,g))x[U]=g,x[L]=G,L=U;else break e}}function t(x){return x.length===0?null:x[0]}function r(x){if(x.length===0)return null;var g=x[0],L=x.pop();if(L!==g){x[0]=L;e:for(var U=0,G=x.length,J=G>>>1;U<J;){var V=2*(U+1)-1,Z=x[V],ae=V+1,we=x[ae];if(0>i(Z,L))ae<G&&0>i(we,Z)?(x[U]=we,x[ae]=L,U=ae):(x[U]=Z,x[V]=L,U=V);else if(ae<G&&0>i(we,L))x[U]=we,x[ae]=L,U=ae;else break e}}return g}function i(x,g){var L=x.sortIndex-g.sortIndex;return L!==0?L:x.id-g.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,l=o.now();e.unstable_now=function(){return o.now()-l}}var s=[],c=[],d=1,f=null,p=3,T=!1,E=!1,k=!1,C=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function h(x){for(var g=t(c);g!==null;){if(g.callback===null)r(c);else if(g.startTime<=x)r(c),g.sortIndex=g.expirationTime,n(s,g);else break;g=t(c)}}function w(x){if(k=!1,h(x),!E)if(t(s)!==null)E=!0,P(A);else{var g=t(c);g!==null&&j(w,g.startTime-x)}}function A(x,g){E=!1,k&&(k=!1,y(I),I=-1),T=!0;var L=p;try{for(h(g),f=t(s);f!==null&&(!(f.expirationTime>g)||x&&!Q());){var U=f.callback;if(typeof U=="function"){f.callback=null,p=f.priorityLevel;var G=U(f.expirationTime<=g);g=e.unstable_now(),typeof G=="function"?f.callback=G:f===t(s)&&r(s),h(g)}else r(s);f=t(s)}if(f!==null)var J=!0;else{var V=t(c);V!==null&&j(w,V.startTime-g),J=!1}return J}finally{f=null,p=L,T=!1}}var b=!1,_=null,I=-1,$=5,N=-1;function Q(){return!(e.unstable_now()-N<$)}function H(){if(_!==null){var x=e.unstable_now();N=x;var g=!0;try{g=_(!0,x)}finally{g?X():(b=!1,_=null)}}else b=!1}var X;if(typeof m=="function")X=function(){m(H)};else if(typeof MessageChannel<"u"){var R=new MessageChannel,M=R.port2;R.port1.onmessage=H,X=function(){M.postMessage(null)}}else X=function(){C(H,0)};function P(x){_=x,b||(b=!0,X())}function j(x,g){I=C(function(){x(e.unstable_now())},g)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(x){x.callback=null},e.unstable_continueExecution=function(){E||T||(E=!0,P(A))},e.unstable_forceFrameRate=function(x){0>x||125<x?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):$=0<x?Math.floor(1e3/x):5},e.unstable_getCurrentPriorityLevel=function(){return p},e.unstable_getFirstCallbackNode=function(){return t(s)},e.unstable_next=function(x){switch(p){case 1:case 2:case 3:var g=3;break;default:g=p}var L=p;p=g;try{return x()}finally{p=L}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(x,g){switch(x){case 1:case 2:case 3:case 4:case 5:break;default:x=3}var L=p;p=x;try{return g()}finally{p=L}},e.unstable_scheduleCallback=function(x,g,L){var U=e.unstable_now();switch(typeof L=="object"&&L!==null?(L=L.delay,L=typeof L=="number"&&0<L?U+L:U):L=U,x){case 1:var G=-1;break;case 2:G=250;break;case 5:G=1073741823;break;case 4:G=1e4;break;default:G=5e3}return G=L+G,x={id:d++,callback:g,priorityLevel:x,startTime:L,expirationTime:G,sortIndex:-1},L>U?(x.sortIndex=L,n(c,x),t(s)===null&&x===t(c)&&(k?(y(I),I=-1):k=!0,j(w,L-U))):(x.sortIndex=G,n(s,x),E||T||(E=!0,P(A))),x},e.unstable_shouldYield=Q,e.unstable_wrapCallback=function(x){var g=p;return function(){var L=p;p=g;try{return x.apply(this,arguments)}finally{p=L}}}})(qc);Zc.exports=qc;var Ep=Zc.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ed=z,fn=Ep;function F(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,t=1;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var nd=new Set,si={};function Bt(e,n){gr(e,n),gr(e+"Capture",n)}function gr(e,n){for(si[e]=n,e=0;e<n.length;e++)nd.add(n[e])}var Kn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),es=Object.prototype.hasOwnProperty,_p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,hu={},pu={};function kp(e){return es.call(pu,e)?!0:es.call(hu,e)?!1:_p.test(e)?pu[e]=!0:(hu[e]=!0,!1)}function xp(e,n,t,r){if(t!==null&&t.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return r?!1:t!==null?!t.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Sp(e,n,t,r){if(n===null||typeof n>"u"||xp(e,n,t,r))return!0;if(r)return!1;if(t!==null)switch(t.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function Xe(e,n,t,r,i,a,o){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=t,this.propertyName=e,this.type=n,this.sanitizeURL=a,this.removeEmptyString=o}var Ge={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Ge[e]=new Xe(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];Ge[n]=new Xe(n,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Ge[e]=new Xe(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Ge[e]=new Xe(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Ge[e]=new Xe(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Ge[e]=new Xe(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Ge[e]=new Xe(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Ge[e]=new Xe(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Ge[e]=new Xe(e,5,!1,e.toLowerCase(),null,!1,!1)});var rl=/[\-:]([a-z])/g;function il(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(rl,il);Ge[n]=new Xe(n,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(rl,il);Ge[n]=new Xe(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(rl,il);Ge[n]=new Xe(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Ge[e]=new Xe(e,1,!1,e.toLowerCase(),null,!1,!1)});Ge.xlinkHref=new Xe("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Ge[e]=new Xe(e,1,!1,e.toLowerCase(),null,!0,!0)});function al(e,n,t,r){var i=Ge.hasOwnProperty(n)?Ge[n]:null;(i!==null?i.type!==0:r||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(Sp(n,t,i,r)&&(t=null),r||i===null?kp(n)&&(t===null?e.removeAttribute(n):e.setAttribute(n,""+t)):i.mustUseProperty?e[i.propertyName]=t===null?i.type===3?!1:"":t:(n=i.attributeName,r=i.attributeNamespace,t===null?e.removeAttribute(n):(i=i.type,t=i===3||i===4&&t===!0?"":""+t,r?e.setAttributeNS(r,n,t):e.setAttribute(n,t))))}var qn=ed.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ji=Symbol.for("react.element"),Jt=Symbol.for("react.portal"),Qt=Symbol.for("react.fragment"),ol=Symbol.for("react.strict_mode"),ns=Symbol.for("react.profiler"),td=Symbol.for("react.provider"),rd=Symbol.for("react.context"),sl=Symbol.for("react.forward_ref"),ts=Symbol.for("react.suspense"),rs=Symbol.for("react.suspense_list"),ll=Symbol.for("react.memo"),it=Symbol.for("react.lazy"),id=Symbol.for("react.offscreen"),gu=Symbol.iterator;function Cr(e){return e===null||typeof e!="object"?null:(e=gu&&e[gu]||e["@@iterator"],typeof e=="function"?e:null)}var Se=Object.assign,yo;function Gr(e){if(yo===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);yo=n&&n[1]||""}return`
`+yo+e}var To=!1;function Eo(e,n){if(!e||To)return"";To=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(c){var r=c}Reflect.construct(e,[],n)}else{try{n.call()}catch(c){r=c}e.call(n.prototype)}else{try{throw Error()}catch(c){r=c}e()}}catch(c){if(c&&r&&typeof c.stack=="string"){for(var i=c.stack.split(`
`),a=r.stack.split(`
`),o=i.length-1,l=a.length-1;1<=o&&0<=l&&i[o]!==a[l];)l--;for(;1<=o&&0<=l;o--,l--)if(i[o]!==a[l]){if(o!==1||l!==1)do if(o--,l--,0>l||i[o]!==a[l]){var s=`
`+i[o].replace(" at new "," at ");return e.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",e.displayName)),s}while(1<=o&&0<=l);break}}}finally{To=!1,Error.prepareStackTrace=t}return(e=e?e.displayName||e.name:"")?Gr(e):""}function wp(e){switch(e.tag){case 5:return Gr(e.type);case 16:return Gr("Lazy");case 13:return Gr("Suspense");case 19:return Gr("SuspenseList");case 0:case 2:case 15:return e=Eo(e.type,!1),e;case 11:return e=Eo(e.type.render,!1),e;case 1:return e=Eo(e.type,!0),e;default:return""}}function is(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Qt:return"Fragment";case Jt:return"Portal";case ns:return"Profiler";case ol:return"StrictMode";case ts:return"Suspense";case rs:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case rd:return(e.displayName||"Context")+".Consumer";case td:return(e._context.displayName||"Context")+".Provider";case sl:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ll:return n=e.displayName||null,n!==null?n:is(e.type)||"Memo";case it:n=e._payload,e=e._init;try{return is(e(n))}catch{}}return null}function bp(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return is(n);case 8:return n===ol?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function Et(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ad(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Ap(e){var n=ad(e)?"checked":"value",t=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),r=""+e[n];if(!e.hasOwnProperty(n)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var i=t.get,a=t.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return i.call(this)},set:function(o){r=""+o,a.call(this,o)}}),Object.defineProperty(e,n,{enumerable:t.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Ui(e){e._valueTracker||(e._valueTracker=Ap(e))}function od(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),r="";return e&&(r=ad(e)?e.checked?"true":"false":e.value),e=r,e!==t?(n.setValue(e),!0):!1}function ha(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function as(e,n){var t=n.checked;return Se({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??e._wrapperState.initialChecked})}function mu(e,n){var t=n.defaultValue==null?"":n.defaultValue,r=n.checked!=null?n.checked:n.defaultChecked;t=Et(n.value!=null?n.value:t),e._wrapperState={initialChecked:r,initialValue:t,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function sd(e,n){n=n.checked,n!=null&&al(e,"checked",n,!1)}function os(e,n){sd(e,n);var t=Et(n.value),r=n.type;if(t!=null)r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+t):e.value!==""+t&&(e.value=""+t);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?ss(e,n.type,t):n.hasOwnProperty("defaultValue")&&ss(e,n.type,Et(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function vu(e,n,t){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var r=n.type;if(!(r!=="submit"&&r!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,t||n===e.value||(e.value=n),e.defaultValue=n}t=e.name,t!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,t!==""&&(e.name=t)}function ss(e,n,t){(n!=="number"||ha(e.ownerDocument)!==e)&&(t==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+t&&(e.defaultValue=""+t))}var $r=Array.isArray;function ur(e,n,t,r){if(e=e.options,n){n={};for(var i=0;i<t.length;i++)n["$"+t[i]]=!0;for(t=0;t<e.length;t++)i=n.hasOwnProperty("$"+e[t].value),e[t].selected!==i&&(e[t].selected=i),i&&r&&(e[t].defaultSelected=!0)}else{for(t=""+Et(t),n=null,i=0;i<e.length;i++){if(e[i].value===t){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}n!==null||e[i].disabled||(n=e[i])}n!==null&&(n.selected=!0)}}function ls(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(F(91));return Se({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function yu(e,n){var t=n.value;if(t==null){if(t=n.children,n=n.defaultValue,t!=null){if(n!=null)throw Error(F(92));if($r(t)){if(1<t.length)throw Error(F(93));t=t[0]}n=t}n==null&&(n=""),t=n}e._wrapperState={initialValue:Et(t)}}function ld(e,n){var t=Et(n.value),r=Et(n.defaultValue);t!=null&&(t=""+t,t!==e.value&&(e.value=t),n.defaultValue==null&&e.defaultValue!==t&&(e.defaultValue=t)),r!=null&&(e.defaultValue=""+r)}function Tu(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function ud(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function us(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?ud(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var zi,cd=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,t,r,i){MSApp.execUnsafeLocalFunction(function(){return e(n,t,r,i)})}:e}(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(zi=zi||document.createElement("div"),zi.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=zi.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function li(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var Kr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Dp=["Webkit","ms","Moz","O"];Object.keys(Kr).forEach(function(e){Dp.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),Kr[n]=Kr[e]})});function dd(e,n,t){return n==null||typeof n=="boolean"||n===""?"":t||typeof n!="number"||n===0||Kr.hasOwnProperty(e)&&Kr[e]?(""+n).trim():n+"px"}function fd(e,n){e=e.style;for(var t in n)if(n.hasOwnProperty(t)){var r=t.indexOf("--")===0,i=dd(t,n[t],r);t==="float"&&(t="cssFloat"),r?e.setProperty(t,i):e[t]=i}}var Ip=Se({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function cs(e,n){if(n){if(Ip[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(F(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(F(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(F(61))}if(n.style!=null&&typeof n.style!="object")throw Error(F(62))}}function ds(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var fs=null;function ul(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var hs=null,cr=null,dr=null;function Eu(e){if(e=Ii(e)){if(typeof hs!="function")throw Error(F(280));var n=e.stateNode;n&&(n=Qa(n),hs(e.stateNode,e.type,n))}}function hd(e){cr?dr?dr.push(e):dr=[e]:cr=e}function pd(){if(cr){var e=cr,n=dr;if(dr=cr=null,Eu(e),n)for(e=0;e<n.length;e++)Eu(n[e])}}function gd(e,n){return e(n)}function md(){}var _o=!1;function vd(e,n,t){if(_o)return e(n,t);_o=!0;try{return gd(e,n,t)}finally{_o=!1,(cr!==null||dr!==null)&&(md(),pd())}}function ui(e,n){var t=e.stateNode;if(t===null)return null;var r=Qa(t);if(r===null)return null;t=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(F(231,n,typeof t));return t}var ps=!1;if(Kn)try{var Rr={};Object.defineProperty(Rr,"passive",{get:function(){ps=!0}}),window.addEventListener("test",Rr,Rr),window.removeEventListener("test",Rr,Rr)}catch{ps=!1}function Lp(e,n,t,r,i,a,o,l,s){var c=Array.prototype.slice.call(arguments,3);try{n.apply(t,c)}catch(d){this.onError(d)}}var Jr=!1,pa=null,ga=!1,gs=null,Cp={onError:function(e){Jr=!0,pa=e}};function Rp(e,n,t,r,i,a,o,l,s){Jr=!1,pa=null,Lp.apply(Cp,arguments)}function Np(e,n,t,r,i,a,o,l,s){if(Rp.apply(this,arguments),Jr){if(Jr){var c=pa;Jr=!1,pa=null}else throw Error(F(198));ga||(ga=!0,gs=c)}}function Ht(e){var n=e,t=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,n.flags&4098&&(t=n.return),e=n.return;while(e)}return n.tag===3?t:null}function yd(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function _u(e){if(Ht(e)!==e)throw Error(F(188))}function Pp(e){var n=e.alternate;if(!n){if(n=Ht(e),n===null)throw Error(F(188));return n!==e?null:e}for(var t=e,r=n;;){var i=t.return;if(i===null)break;var a=i.alternate;if(a===null){if(r=i.return,r!==null){t=r;continue}break}if(i.child===a.child){for(a=i.child;a;){if(a===t)return _u(i),e;if(a===r)return _u(i),n;a=a.sibling}throw Error(F(188))}if(t.return!==r.return)t=i,r=a;else{for(var o=!1,l=i.child;l;){if(l===t){o=!0,t=i,r=a;break}if(l===r){o=!0,r=i,t=a;break}l=l.sibling}if(!o){for(l=a.child;l;){if(l===t){o=!0,t=a,r=i;break}if(l===r){o=!0,r=a,t=i;break}l=l.sibling}if(!o)throw Error(F(189))}}if(t.alternate!==r)throw Error(F(190))}if(t.tag!==3)throw Error(F(188));return t.stateNode.current===t?e:n}function Td(e){return e=Pp(e),e!==null?Ed(e):null}function Ed(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=Ed(e);if(n!==null)return n;e=e.sibling}return null}var _d=fn.unstable_scheduleCallback,ku=fn.unstable_cancelCallback,Mp=fn.unstable_shouldYield,Op=fn.unstable_requestPaint,Ae=fn.unstable_now,jp=fn.unstable_getCurrentPriorityLevel,cl=fn.unstable_ImmediatePriority,kd=fn.unstable_UserBlockingPriority,ma=fn.unstable_NormalPriority,Up=fn.unstable_LowPriority,xd=fn.unstable_IdlePriority,Wa=null,Mn=null;function zp(e){if(Mn&&typeof Mn.onCommitFiberRoot=="function")try{Mn.onCommitFiberRoot(Wa,e,void 0,(e.current.flags&128)===128)}catch{}}var bn=Math.clz32?Math.clz32:$p,Fp=Math.log,Gp=Math.LN2;function $p(e){return e>>>=0,e===0?32:31-(Fp(e)/Gp|0)|0}var Fi=64,Gi=4194304;function Br(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function va(e,n){var t=e.pendingLanes;if(t===0)return 0;var r=0,i=e.suspendedLanes,a=e.pingedLanes,o=t&268435455;if(o!==0){var l=o&~i;l!==0?r=Br(l):(a&=o,a!==0&&(r=Br(a)))}else o=t&~i,o!==0?r=Br(o):a!==0&&(r=Br(a));if(r===0)return 0;if(n!==0&&n!==r&&!(n&i)&&(i=r&-r,a=n&-n,i>=a||i===16&&(a&4194240)!==0))return n;if(r&4&&(r|=t&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=r;0<n;)t=31-bn(n),i=1<<t,r|=e[t],n&=~i;return r}function Bp(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Hp(e,n){for(var t=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes;0<a;){var o=31-bn(a),l=1<<o,s=i[o];s===-1?(!(l&t)||l&r)&&(i[o]=Bp(l,n)):s<=n&&(e.expiredLanes|=l),a&=~l}}function ms(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Sd(){var e=Fi;return Fi<<=1,!(Fi&4194240)&&(Fi=64),e}function ko(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function Ai(e,n,t){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-bn(n),e[n]=t}function Vp(e,n){var t=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<t;){var i=31-bn(t),a=1<<i;n[i]=0,r[i]=-1,e[i]=-1,t&=~a}}function dl(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var r=31-bn(t),i=1<<r;i&n|e[r]&n&&(e[r]|=n),t&=~i}}var ce=0;function wd(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var bd,fl,Ad,Dd,Id,vs=!1,$i=[],dt=null,ft=null,ht=null,ci=new Map,di=new Map,ot=[],Wp="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function xu(e,n){switch(e){case"focusin":case"focusout":dt=null;break;case"dragenter":case"dragleave":ft=null;break;case"mouseover":case"mouseout":ht=null;break;case"pointerover":case"pointerout":ci.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":di.delete(n.pointerId)}}function Nr(e,n,t,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:n,domEventName:t,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},n!==null&&(n=Ii(n),n!==null&&fl(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,i!==null&&n.indexOf(i)===-1&&n.push(i),e)}function Yp(e,n,t,r,i){switch(n){case"focusin":return dt=Nr(dt,e,n,t,r,i),!0;case"dragenter":return ft=Nr(ft,e,n,t,r,i),!0;case"mouseover":return ht=Nr(ht,e,n,t,r,i),!0;case"pointerover":var a=i.pointerId;return ci.set(a,Nr(ci.get(a)||null,e,n,t,r,i)),!0;case"gotpointercapture":return a=i.pointerId,di.set(a,Nr(di.get(a)||null,e,n,t,r,i)),!0}return!1}function Ld(e){var n=Ct(e.target);if(n!==null){var t=Ht(n);if(t!==null){if(n=t.tag,n===13){if(n=yd(t),n!==null){e.blockedOn=n,Id(e.priority,function(){Ad(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ra(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=ys(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(t===null){t=e.nativeEvent;var r=new t.constructor(t.type,t);fs=r,t.target.dispatchEvent(r),fs=null}else return n=Ii(t),n!==null&&fl(n),e.blockedOn=t,!1;n.shift()}return!0}function Su(e,n,t){ra(e)&&t.delete(n)}function Kp(){vs=!1,dt!==null&&ra(dt)&&(dt=null),ft!==null&&ra(ft)&&(ft=null),ht!==null&&ra(ht)&&(ht=null),ci.forEach(Su),di.forEach(Su)}function Pr(e,n){e.blockedOn===n&&(e.blockedOn=null,vs||(vs=!0,fn.unstable_scheduleCallback(fn.unstable_NormalPriority,Kp)))}function fi(e){function n(i){return Pr(i,e)}if(0<$i.length){Pr($i[0],e);for(var t=1;t<$i.length;t++){var r=$i[t];r.blockedOn===e&&(r.blockedOn=null)}}for(dt!==null&&Pr(dt,e),ft!==null&&Pr(ft,e),ht!==null&&Pr(ht,e),ci.forEach(n),di.forEach(n),t=0;t<ot.length;t++)r=ot[t],r.blockedOn===e&&(r.blockedOn=null);for(;0<ot.length&&(t=ot[0],t.blockedOn===null);)Ld(t),t.blockedOn===null&&ot.shift()}var fr=qn.ReactCurrentBatchConfig,ya=!0;function Jp(e,n,t,r){var i=ce,a=fr.transition;fr.transition=null;try{ce=1,hl(e,n,t,r)}finally{ce=i,fr.transition=a}}function Qp(e,n,t,r){var i=ce,a=fr.transition;fr.transition=null;try{ce=4,hl(e,n,t,r)}finally{ce=i,fr.transition=a}}function hl(e,n,t,r){if(ya){var i=ys(e,n,t,r);if(i===null)Ro(e,n,r,Ta,t),xu(e,r);else if(Yp(i,e,n,t,r))r.stopPropagation();else if(xu(e,r),n&4&&-1<Wp.indexOf(e)){for(;i!==null;){var a=Ii(i);if(a!==null&&bd(a),a=ys(e,n,t,r),a===null&&Ro(e,n,r,Ta,t),a===i)break;i=a}i!==null&&r.stopPropagation()}else Ro(e,n,r,null,t)}}var Ta=null;function ys(e,n,t,r){if(Ta=null,e=ul(r),e=Ct(e),e!==null)if(n=Ht(e),n===null)e=null;else if(t=n.tag,t===13){if(e=yd(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return Ta=e,null}function Cd(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(jp()){case cl:return 1;case kd:return 4;case ma:case Up:return 16;case xd:return 536870912;default:return 16}default:return 16}}var ut=null,pl=null,ia=null;function Rd(){if(ia)return ia;var e,n=pl,t=n.length,r,i="value"in ut?ut.value:ut.textContent,a=i.length;for(e=0;e<t&&n[e]===i[e];e++);var o=t-e;for(r=1;r<=o&&n[t-r]===i[a-r];r++);return ia=i.slice(e,1<r?1-r:void 0)}function aa(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Bi(){return!0}function wu(){return!1}function pn(e){function n(t,r,i,a,o){this._reactName=t,this._targetInst=i,this.type=r,this.nativeEvent=a,this.target=o,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(t=e[l],this[l]=t?t(a):a[l]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?Bi:wu,this.isPropagationStopped=wu,this}return Se(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Bi)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Bi)},persist:function(){},isPersistent:Bi}),n}var wr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},gl=pn(wr),Di=Se({},wr,{view:0,detail:0}),Xp=pn(Di),xo,So,Mr,Ya=Se({},Di,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ml,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Mr&&(Mr&&e.type==="mousemove"?(xo=e.screenX-Mr.screenX,So=e.screenY-Mr.screenY):So=xo=0,Mr=e),xo)},movementY:function(e){return"movementY"in e?e.movementY:So}}),bu=pn(Ya),Zp=Se({},Ya,{dataTransfer:0}),qp=pn(Zp),eg=Se({},Di,{relatedTarget:0}),wo=pn(eg),ng=Se({},wr,{animationName:0,elapsedTime:0,pseudoElement:0}),tg=pn(ng),rg=Se({},wr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),ig=pn(rg),ag=Se({},wr,{data:0}),Au=pn(ag),og={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},sg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},lg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ug(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=lg[e])?!!n[e]:!1}function ml(){return ug}var cg=Se({},Di,{key:function(e){if(e.key){var n=og[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=aa(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?sg[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ml,charCode:function(e){return e.type==="keypress"?aa(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?aa(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),dg=pn(cg),fg=Se({},Ya,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Du=pn(fg),hg=Se({},Di,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ml}),pg=pn(hg),gg=Se({},wr,{propertyName:0,elapsedTime:0,pseudoElement:0}),mg=pn(gg),vg=Se({},Ya,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),yg=pn(vg),Tg=[9,13,27,32],vl=Kn&&"CompositionEvent"in window,Qr=null;Kn&&"documentMode"in document&&(Qr=document.documentMode);var Eg=Kn&&"TextEvent"in window&&!Qr,Nd=Kn&&(!vl||Qr&&8<Qr&&11>=Qr),Iu=String.fromCharCode(32),Lu=!1;function Pd(e,n){switch(e){case"keyup":return Tg.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Md(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Xt=!1;function _g(e,n){switch(e){case"compositionend":return Md(n);case"keypress":return n.which!==32?null:(Lu=!0,Iu);case"textInput":return e=n.data,e===Iu&&Lu?null:e;default:return null}}function kg(e,n){if(Xt)return e==="compositionend"||!vl&&Pd(e,n)?(e=Rd(),ia=pl=ut=null,Xt=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Nd&&n.locale!=="ko"?null:n.data;default:return null}}var xg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Cu(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!xg[e.type]:n==="textarea"}function Od(e,n,t,r){hd(r),n=Ea(n,"onChange"),0<n.length&&(t=new gl("onChange","change",null,t,r),e.push({event:t,listeners:n}))}var Xr=null,hi=null;function Sg(e){Yd(e,0)}function Ka(e){var n=er(e);if(od(n))return e}function wg(e,n){if(e==="change")return n}var jd=!1;if(Kn){var bo;if(Kn){var Ao="oninput"in document;if(!Ao){var Ru=document.createElement("div");Ru.setAttribute("oninput","return;"),Ao=typeof Ru.oninput=="function"}bo=Ao}else bo=!1;jd=bo&&(!document.documentMode||9<document.documentMode)}function Nu(){Xr&&(Xr.detachEvent("onpropertychange",Ud),hi=Xr=null)}function Ud(e){if(e.propertyName==="value"&&Ka(hi)){var n=[];Od(n,hi,e,ul(e)),vd(Sg,n)}}function bg(e,n,t){e==="focusin"?(Nu(),Xr=n,hi=t,Xr.attachEvent("onpropertychange",Ud)):e==="focusout"&&Nu()}function Ag(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ka(hi)}function Dg(e,n){if(e==="click")return Ka(n)}function Ig(e,n){if(e==="input"||e==="change")return Ka(n)}function Lg(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Dn=typeof Object.is=="function"?Object.is:Lg;function pi(e,n){if(Dn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(r=0;r<t.length;r++){var i=t[r];if(!es.call(n,i)||!Dn(e[i],n[i]))return!1}return!0}function Pu(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Mu(e,n){var t=Pu(e);e=0;for(var r;t;){if(t.nodeType===3){if(r=e+t.textContent.length,e<=n&&r>=n)return{node:t,offset:n-e};e=r}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Pu(t)}}function zd(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?zd(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Fd(){for(var e=window,n=ha();n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=ha(e.document)}return n}function yl(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function Cg(e){var n=Fd(),t=e.focusedElem,r=e.selectionRange;if(n!==t&&t&&t.ownerDocument&&zd(t.ownerDocument.documentElement,t)){if(r!==null&&yl(t)){if(n=r.start,e=r.end,e===void 0&&(e=n),"selectionStart"in t)t.selectionStart=n,t.selectionEnd=Math.min(e,t.value.length);else if(e=(n=t.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var i=t.textContent.length,a=Math.min(r.start,i);r=r.end===void 0?a:Math.min(r.end,i),!e.extend&&a>r&&(i=r,r=a,a=i),i=Mu(t,a);var o=Mu(t,r);i&&o&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(n=n.createRange(),n.setStart(i.node,i.offset),e.removeAllRanges(),a>r?(e.addRange(n),e.extend(o.node,o.offset)):(n.setEnd(o.node,o.offset),e.addRange(n)))}}for(n=[],e=t;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<n.length;t++)e=n[t],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Rg=Kn&&"documentMode"in document&&11>=document.documentMode,Zt=null,Ts=null,Zr=null,Es=!1;function Ou(e,n,t){var r=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Es||Zt==null||Zt!==ha(r)||(r=Zt,"selectionStart"in r&&yl(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Zr&&pi(Zr,r)||(Zr=r,r=Ea(Ts,"onSelect"),0<r.length&&(n=new gl("onSelect","select",null,n,t),e.push({event:n,listeners:r}),n.target=Zt)))}function Hi(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var qt={animationend:Hi("Animation","AnimationEnd"),animationiteration:Hi("Animation","AnimationIteration"),animationstart:Hi("Animation","AnimationStart"),transitionend:Hi("Transition","TransitionEnd")},Do={},Gd={};Kn&&(Gd=document.createElement("div").style,"AnimationEvent"in window||(delete qt.animationend.animation,delete qt.animationiteration.animation,delete qt.animationstart.animation),"TransitionEvent"in window||delete qt.transitionend.transition);function Ja(e){if(Do[e])return Do[e];if(!qt[e])return e;var n=qt[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in Gd)return Do[e]=n[t];return e}var $d=Ja("animationend"),Bd=Ja("animationiteration"),Hd=Ja("animationstart"),Vd=Ja("transitionend"),Wd=new Map,ju="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function kt(e,n){Wd.set(e,n),Bt(n,[e])}for(var Io=0;Io<ju.length;Io++){var Lo=ju[Io],Ng=Lo.toLowerCase(),Pg=Lo[0].toUpperCase()+Lo.slice(1);kt(Ng,"on"+Pg)}kt($d,"onAnimationEnd");kt(Bd,"onAnimationIteration");kt(Hd,"onAnimationStart");kt("dblclick","onDoubleClick");kt("focusin","onFocus");kt("focusout","onBlur");kt(Vd,"onTransitionEnd");gr("onMouseEnter",["mouseout","mouseover"]);gr("onMouseLeave",["mouseout","mouseover"]);gr("onPointerEnter",["pointerout","pointerover"]);gr("onPointerLeave",["pointerout","pointerover"]);Bt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Bt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Bt("onBeforeInput",["compositionend","keypress","textInput","paste"]);Bt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Bt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Bt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Hr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Mg=new Set("cancel close invalid load scroll toggle".split(" ").concat(Hr));function Uu(e,n,t){var r=e.type||"unknown-event";e.currentTarget=t,Np(r,n,void 0,e),e.currentTarget=null}function Yd(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var r=e[t],i=r.event;r=r.listeners;e:{var a=void 0;if(n)for(var o=r.length-1;0<=o;o--){var l=r[o],s=l.instance,c=l.currentTarget;if(l=l.listener,s!==a&&i.isPropagationStopped())break e;Uu(i,l,c),a=s}else for(o=0;o<r.length;o++){if(l=r[o],s=l.instance,c=l.currentTarget,l=l.listener,s!==a&&i.isPropagationStopped())break e;Uu(i,l,c),a=s}}}if(ga)throw e=gs,ga=!1,gs=null,e}function ve(e,n){var t=n[ws];t===void 0&&(t=n[ws]=new Set);var r=e+"__bubble";t.has(r)||(Kd(n,e,2,!1),t.add(r))}function Co(e,n,t){var r=0;n&&(r|=4),Kd(t,e,r,n)}var Vi="_reactListening"+Math.random().toString(36).slice(2);function gi(e){if(!e[Vi]){e[Vi]=!0,nd.forEach(function(t){t!=="selectionchange"&&(Mg.has(t)||Co(t,!1,e),Co(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Vi]||(n[Vi]=!0,Co("selectionchange",!1,n))}}function Kd(e,n,t,r){switch(Cd(n)){case 1:var i=Jp;break;case 4:i=Qp;break;default:i=hl}t=i.bind(null,n,t,e),i=void 0,!ps||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(i=!0),r?i!==void 0?e.addEventListener(n,t,{capture:!0,passive:i}):e.addEventListener(n,t,!0):i!==void 0?e.addEventListener(n,t,{passive:i}):e.addEventListener(n,t,!1)}function Ro(e,n,t,r,i){var a=r;if(!(n&1)&&!(n&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var l=r.stateNode.containerInfo;if(l===i||l.nodeType===8&&l.parentNode===i)break;if(o===4)for(o=r.return;o!==null;){var s=o.tag;if((s===3||s===4)&&(s=o.stateNode.containerInfo,s===i||s.nodeType===8&&s.parentNode===i))return;o=o.return}for(;l!==null;){if(o=Ct(l),o===null)return;if(s=o.tag,s===5||s===6){r=a=o;continue e}l=l.parentNode}}r=r.return}vd(function(){var c=a,d=ul(t),f=[];e:{var p=Wd.get(e);if(p!==void 0){var T=gl,E=e;switch(e){case"keypress":if(aa(t)===0)break e;case"keydown":case"keyup":T=dg;break;case"focusin":E="focus",T=wo;break;case"focusout":E="blur",T=wo;break;case"beforeblur":case"afterblur":T=wo;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":T=bu;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":T=qp;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":T=pg;break;case $d:case Bd:case Hd:T=tg;break;case Vd:T=mg;break;case"scroll":T=Xp;break;case"wheel":T=yg;break;case"copy":case"cut":case"paste":T=ig;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":T=Du}var k=(n&4)!==0,C=!k&&e==="scroll",y=k?p!==null?p+"Capture":null:p;k=[];for(var m=c,h;m!==null;){h=m;var w=h.stateNode;if(h.tag===5&&w!==null&&(h=w,y!==null&&(w=ui(m,y),w!=null&&k.push(mi(m,w,h)))),C)break;m=m.return}0<k.length&&(p=new T(p,E,null,t,d),f.push({event:p,listeners:k}))}}if(!(n&7)){e:{if(p=e==="mouseover"||e==="pointerover",T=e==="mouseout"||e==="pointerout",p&&t!==fs&&(E=t.relatedTarget||t.fromElement)&&(Ct(E)||E[Jn]))break e;if((T||p)&&(p=d.window===d?d:(p=d.ownerDocument)?p.defaultView||p.parentWindow:window,T?(E=t.relatedTarget||t.toElement,T=c,E=E?Ct(E):null,E!==null&&(C=Ht(E),E!==C||E.tag!==5&&E.tag!==6)&&(E=null)):(T=null,E=c),T!==E)){if(k=bu,w="onMouseLeave",y="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(k=Du,w="onPointerLeave",y="onPointerEnter",m="pointer"),C=T==null?p:er(T),h=E==null?p:er(E),p=new k(w,m+"leave",T,t,d),p.target=C,p.relatedTarget=h,w=null,Ct(d)===c&&(k=new k(y,m+"enter",E,t,d),k.target=h,k.relatedTarget=C,w=k),C=w,T&&E)n:{for(k=T,y=E,m=0,h=k;h;h=Yt(h))m++;for(h=0,w=y;w;w=Yt(w))h++;for(;0<m-h;)k=Yt(k),m--;for(;0<h-m;)y=Yt(y),h--;for(;m--;){if(k===y||y!==null&&k===y.alternate)break n;k=Yt(k),y=Yt(y)}k=null}else k=null;T!==null&&zu(f,p,T,k,!1),E!==null&&C!==null&&zu(f,C,E,k,!0)}}e:{if(p=c?er(c):window,T=p.nodeName&&p.nodeName.toLowerCase(),T==="select"||T==="input"&&p.type==="file")var A=wg;else if(Cu(p))if(jd)A=Ig;else{A=Ag;var b=bg}else(T=p.nodeName)&&T.toLowerCase()==="input"&&(p.type==="checkbox"||p.type==="radio")&&(A=Dg);if(A&&(A=A(e,c))){Od(f,A,t,d);break e}b&&b(e,p,c),e==="focusout"&&(b=p._wrapperState)&&b.controlled&&p.type==="number"&&ss(p,"number",p.value)}switch(b=c?er(c):window,e){case"focusin":(Cu(b)||b.contentEditable==="true")&&(Zt=b,Ts=c,Zr=null);break;case"focusout":Zr=Ts=Zt=null;break;case"mousedown":Es=!0;break;case"contextmenu":case"mouseup":case"dragend":Es=!1,Ou(f,t,d);break;case"selectionchange":if(Rg)break;case"keydown":case"keyup":Ou(f,t,d)}var _;if(vl)e:{switch(e){case"compositionstart":var I="onCompositionStart";break e;case"compositionend":I="onCompositionEnd";break e;case"compositionupdate":I="onCompositionUpdate";break e}I=void 0}else Xt?Pd(e,t)&&(I="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(I="onCompositionStart");I&&(Nd&&t.locale!=="ko"&&(Xt||I!=="onCompositionStart"?I==="onCompositionEnd"&&Xt&&(_=Rd()):(ut=d,pl="value"in ut?ut.value:ut.textContent,Xt=!0)),b=Ea(c,I),0<b.length&&(I=new Au(I,e,null,t,d),f.push({event:I,listeners:b}),_?I.data=_:(_=Md(t),_!==null&&(I.data=_)))),(_=Eg?_g(e,t):kg(e,t))&&(c=Ea(c,"onBeforeInput"),0<c.length&&(d=new Au("onBeforeInput","beforeinput",null,t,d),f.push({event:d,listeners:c}),d.data=_))}Yd(f,n)})}function mi(e,n,t){return{instance:e,listener:n,currentTarget:t}}function Ea(e,n){for(var t=n+"Capture",r=[];e!==null;){var i=e,a=i.stateNode;i.tag===5&&a!==null&&(i=a,a=ui(e,t),a!=null&&r.unshift(mi(e,a,i)),a=ui(e,n),a!=null&&r.push(mi(e,a,i))),e=e.return}return r}function Yt(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function zu(e,n,t,r,i){for(var a=n._reactName,o=[];t!==null&&t!==r;){var l=t,s=l.alternate,c=l.stateNode;if(s!==null&&s===r)break;l.tag===5&&c!==null&&(l=c,i?(s=ui(t,a),s!=null&&o.unshift(mi(t,s,l))):i||(s=ui(t,a),s!=null&&o.push(mi(t,s,l)))),t=t.return}o.length!==0&&e.push({event:n,listeners:o})}var Og=/\r\n?/g,jg=/\u0000|\uFFFD/g;function Fu(e){return(typeof e=="string"?e:""+e).replace(Og,`
`).replace(jg,"")}function Wi(e,n,t){if(n=Fu(n),Fu(e)!==n&&t)throw Error(F(425))}function _a(){}var _s=null,ks=null;function xs(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Ss=typeof setTimeout=="function"?setTimeout:void 0,Ug=typeof clearTimeout=="function"?clearTimeout:void 0,Gu=typeof Promise=="function"?Promise:void 0,zg=typeof queueMicrotask=="function"?queueMicrotask:typeof Gu<"u"?function(e){return Gu.resolve(null).then(e).catch(Fg)}:Ss;function Fg(e){setTimeout(function(){throw e})}function No(e,n){var t=n,r=0;do{var i=t.nextSibling;if(e.removeChild(t),i&&i.nodeType===8)if(t=i.data,t==="/$"){if(r===0){e.removeChild(i),fi(n);return}r--}else t!=="$"&&t!=="$?"&&t!=="$!"||r++;t=i}while(t);fi(n)}function pt(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function $u(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"){if(n===0)return e;n--}else t==="/$"&&n++}e=e.previousSibling}return null}var br=Math.random().toString(36).slice(2),Pn="__reactFiber$"+br,vi="__reactProps$"+br,Jn="__reactContainer$"+br,ws="__reactEvents$"+br,Gg="__reactListeners$"+br,$g="__reactHandles$"+br;function Ct(e){var n=e[Pn];if(n)return n;for(var t=e.parentNode;t;){if(n=t[Jn]||t[Pn]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=$u(e);e!==null;){if(t=e[Pn])return t;e=$u(e)}return n}e=t,t=e.parentNode}return null}function Ii(e){return e=e[Pn]||e[Jn],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function er(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(F(33))}function Qa(e){return e[vi]||null}var bs=[],nr=-1;function xt(e){return{current:e}}function Te(e){0>nr||(e.current=bs[nr],bs[nr]=null,nr--)}function pe(e,n){nr++,bs[nr]=e.current,e.current=n}var _t={},Ve=xt(_t),nn=xt(!1),jt=_t;function mr(e,n){var t=e.type.contextTypes;if(!t)return _t;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===n)return r.__reactInternalMemoizedMaskedChildContext;var i={},a;for(a in t)i[a]=n[a];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=i),i}function tn(e){return e=e.childContextTypes,e!=null}function ka(){Te(nn),Te(Ve)}function Bu(e,n,t){if(Ve.current!==_t)throw Error(F(168));pe(Ve,n),pe(nn,t)}function Jd(e,n,t){var r=e.stateNode;if(n=n.childContextTypes,typeof r.getChildContext!="function")return t;r=r.getChildContext();for(var i in r)if(!(i in n))throw Error(F(108,bp(e)||"Unknown",i));return Se({},t,r)}function xa(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||_t,jt=Ve.current,pe(Ve,e),pe(nn,nn.current),!0}function Hu(e,n,t){var r=e.stateNode;if(!r)throw Error(F(169));t?(e=Jd(e,n,jt),r.__reactInternalMemoizedMergedChildContext=e,Te(nn),Te(Ve),pe(Ve,e)):Te(nn),pe(nn,t)}var Bn=null,Xa=!1,Po=!1;function Qd(e){Bn===null?Bn=[e]:Bn.push(e)}function Bg(e){Xa=!0,Qd(e)}function St(){if(!Po&&Bn!==null){Po=!0;var e=0,n=ce;try{var t=Bn;for(ce=1;e<t.length;e++){var r=t[e];do r=r(!0);while(r!==null)}Bn=null,Xa=!1}catch(i){throw Bn!==null&&(Bn=Bn.slice(e+1)),_d(cl,St),i}finally{ce=n,Po=!1}}return null}var tr=[],rr=0,Sa=null,wa=0,gn=[],mn=0,Ut=null,Hn=1,Vn="";function It(e,n){tr[rr++]=wa,tr[rr++]=Sa,Sa=e,wa=n}function Xd(e,n,t){gn[mn++]=Hn,gn[mn++]=Vn,gn[mn++]=Ut,Ut=e;var r=Hn;e=Vn;var i=32-bn(r)-1;r&=~(1<<i),t+=1;var a=32-bn(n)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Hn=1<<32-bn(n)+i|t<<i|r,Vn=a+e}else Hn=1<<a|t<<i|r,Vn=e}function Tl(e){e.return!==null&&(It(e,1),Xd(e,1,0))}function El(e){for(;e===Sa;)Sa=tr[--rr],tr[rr]=null,wa=tr[--rr],tr[rr]=null;for(;e===Ut;)Ut=gn[--mn],gn[mn]=null,Vn=gn[--mn],gn[mn]=null,Hn=gn[--mn],gn[mn]=null}var dn=null,un=null,_e=!1,wn=null;function Zd(e,n){var t=vn(5,null,null,0);t.elementType="DELETED",t.stateNode=n,t.return=e,n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)}function Vu(e,n){switch(e.tag){case 5:var t=e.type;return n=n.nodeType!==1||t.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,dn=e,un=pt(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,dn=e,un=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(t=Ut!==null?{id:Hn,overflow:Vn}:null,e.memoizedState={dehydrated:n,treeContext:t,retryLane:1073741824},t=vn(18,null,null,0),t.stateNode=n,t.return=e,e.child=t,dn=e,un=null,!0):!1;default:return!1}}function As(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Ds(e){if(_e){var n=un;if(n){var t=n;if(!Vu(e,n)){if(As(e))throw Error(F(418));n=pt(t.nextSibling);var r=dn;n&&Vu(e,n)?Zd(r,t):(e.flags=e.flags&-4097|2,_e=!1,dn=e)}}else{if(As(e))throw Error(F(418));e.flags=e.flags&-4097|2,_e=!1,dn=e}}}function Wu(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;dn=e}function Yi(e){if(e!==dn)return!1;if(!_e)return Wu(e),_e=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!xs(e.type,e.memoizedProps)),n&&(n=un)){if(As(e))throw qd(),Error(F(418));for(;n;)Zd(e,n),n=pt(n.nextSibling)}if(Wu(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(F(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"){if(n===0){un=pt(e.nextSibling);break e}n--}else t!=="$"&&t!=="$!"&&t!=="$?"||n++}e=e.nextSibling}un=null}}else un=dn?pt(e.stateNode.nextSibling):null;return!0}function qd(){for(var e=un;e;)e=pt(e.nextSibling)}function vr(){un=dn=null,_e=!1}function _l(e){wn===null?wn=[e]:wn.push(e)}var Hg=qn.ReactCurrentBatchConfig;function xn(e,n){if(e&&e.defaultProps){n=Se({},n),e=e.defaultProps;for(var t in e)n[t]===void 0&&(n[t]=e[t]);return n}return n}var ba=xt(null),Aa=null,ir=null,kl=null;function xl(){kl=ir=Aa=null}function Sl(e){var n=ba.current;Te(ba),e._currentValue=n}function Is(e,n,t){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===t)break;e=e.return}}function hr(e,n){Aa=e,kl=ir=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&n&&(en=!0),e.firstContext=null)}function Tn(e){var n=e._currentValue;if(kl!==e)if(e={context:e,memoizedValue:n,next:null},ir===null){if(Aa===null)throw Error(F(308));ir=e,Aa.dependencies={lanes:0,firstContext:e}}else ir=ir.next=e;return n}var Rt=null;function wl(e){Rt===null?Rt=[e]:Rt.push(e)}function ef(e,n,t,r){var i=n.interleaved;return i===null?(t.next=t,wl(n)):(t.next=i.next,i.next=t),n.interleaved=t,Qn(e,r)}function Qn(e,n){e.lanes|=n;var t=e.alternate;for(t!==null&&(t.lanes|=n),t=e,e=e.return;e!==null;)e.childLanes|=n,t=e.alternate,t!==null&&(t.childLanes|=n),t=e,e=e.return;return t.tag===3?t.stateNode:null}var at=!1;function bl(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function nf(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Yn(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function gt(e,n,t){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,le&2){var i=r.pending;return i===null?n.next=n:(n.next=i.next,i.next=n),r.pending=n,Qn(e,t)}return i=r.interleaved,i===null?(n.next=n,wl(r)):(n.next=i.next,i.next=n),r.interleaved=n,Qn(e,t)}function oa(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194240)!==0)){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,dl(e,t)}}function Yu(e,n){var t=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,t===r)){var i=null,a=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};a===null?i=a=o:a=a.next=o,t=t.next}while(t!==null);a===null?i=a=n:a=a.next=n}else i=a=n;t={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,effects:r.effects},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}function Da(e,n,t,r){var i=e.updateQueue;at=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,l=i.shared.pending;if(l!==null){i.shared.pending=null;var s=l,c=s.next;s.next=null,o===null?a=c:o.next=c,o=s;var d=e.alternate;d!==null&&(d=d.updateQueue,l=d.lastBaseUpdate,l!==o&&(l===null?d.firstBaseUpdate=c:l.next=c,d.lastBaseUpdate=s))}if(a!==null){var f=i.baseState;o=0,d=c=s=null,l=a;do{var p=l.lane,T=l.eventTime;if((r&p)===p){d!==null&&(d=d.next={eventTime:T,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var E=e,k=l;switch(p=n,T=t,k.tag){case 1:if(E=k.payload,typeof E=="function"){f=E.call(T,f,p);break e}f=E;break e;case 3:E.flags=E.flags&-65537|128;case 0:if(E=k.payload,p=typeof E=="function"?E.call(T,f,p):E,p==null)break e;f=Se({},f,p);break e;case 2:at=!0}}l.callback!==null&&l.lane!==0&&(e.flags|=64,p=i.effects,p===null?i.effects=[l]:p.push(l))}else T={eventTime:T,lane:p,tag:l.tag,payload:l.payload,callback:l.callback,next:null},d===null?(c=d=T,s=f):d=d.next=T,o|=p;if(l=l.next,l===null){if(l=i.shared.pending,l===null)break;p=l,l=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);if(d===null&&(s=f),i.baseState=s,i.firstBaseUpdate=c,i.lastBaseUpdate=d,n=i.shared.interleaved,n!==null){i=n;do o|=i.lane,i=i.next;while(i!==n)}else a===null&&(i.shared.lanes=0);Ft|=o,e.lanes=o,e.memoizedState=f}}function Ku(e,n,t){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var r=e[n],i=r.callback;if(i!==null){if(r.callback=null,r=t,typeof i!="function")throw Error(F(191,i));i.call(r)}}}var tf=new ed.Component().refs;function Ls(e,n,t,r){n=e.memoizedState,t=t(r,n),t=t==null?n:Se({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var Za={isMounted:function(e){return(e=e._reactInternals)?Ht(e)===e:!1},enqueueSetState:function(e,n,t){e=e._reactInternals;var r=Je(),i=vt(e),a=Yn(r,i);a.payload=n,t!=null&&(a.callback=t),n=gt(e,a,i),n!==null&&(An(n,e,i,r),oa(n,e,i))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var r=Je(),i=vt(e),a=Yn(r,i);a.tag=1,a.payload=n,t!=null&&(a.callback=t),n=gt(e,a,i),n!==null&&(An(n,e,i,r),oa(n,e,i))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=Je(),r=vt(e),i=Yn(t,r);i.tag=2,n!=null&&(i.callback=n),n=gt(e,i,r),n!==null&&(An(n,e,r,t),oa(n,e,r))}};function Ju(e,n,t,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,a,o):n.prototype&&n.prototype.isPureReactComponent?!pi(t,r)||!pi(i,a):!0}function rf(e,n,t){var r=!1,i=_t,a=n.contextType;return typeof a=="object"&&a!==null?a=Tn(a):(i=tn(n)?jt:Ve.current,r=n.contextTypes,a=(r=r!=null)?mr(e,i):_t),n=new n(t,a),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Za,e.stateNode=n,n._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=a),n}function Qu(e,n,t,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,r),n.state!==e&&Za.enqueueReplaceState(n,n.state,null)}function Cs(e,n,t,r){var i=e.stateNode;i.props=t,i.state=e.memoizedState,i.refs=tf,bl(e);var a=n.contextType;typeof a=="object"&&a!==null?i.context=Tn(a):(a=tn(n)?jt:Ve.current,i.context=mr(e,a)),i.state=e.memoizedState,a=n.getDerivedStateFromProps,typeof a=="function"&&(Ls(e,n,a,t),i.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(n=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),n!==i.state&&Za.enqueueReplaceState(i,i.state,null),Da(e,t,i,r),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308)}function Or(e,n,t){if(e=t.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(F(309));var r=t.stateNode}if(!r)throw Error(F(147,e));var i=r,a=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===a?n.ref:(n=function(o){var l=i.refs;l===tf&&(l=i.refs={}),o===null?delete l[a]:l[a]=o},n._stringRef=a,n)}if(typeof e!="string")throw Error(F(284));if(!t._owner)throw Error(F(290,e))}return e}function Ki(e,n){throw e=Object.prototype.toString.call(n),Error(F(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function Xu(e){var n=e._init;return n(e._payload)}function af(e){function n(y,m){if(e){var h=y.deletions;h===null?(y.deletions=[m],y.flags|=16):h.push(m)}}function t(y,m){if(!e)return null;for(;m!==null;)n(y,m),m=m.sibling;return null}function r(y,m){for(y=new Map;m!==null;)m.key!==null?y.set(m.key,m):y.set(m.index,m),m=m.sibling;return y}function i(y,m){return y=yt(y,m),y.index=0,y.sibling=null,y}function a(y,m,h){return y.index=h,e?(h=y.alternate,h!==null?(h=h.index,h<m?(y.flags|=2,m):h):(y.flags|=2,m)):(y.flags|=1048576,m)}function o(y){return e&&y.alternate===null&&(y.flags|=2),y}function l(y,m,h,w){return m===null||m.tag!==6?(m=Go(h,y.mode,w),m.return=y,m):(m=i(m,h),m.return=y,m)}function s(y,m,h,w){var A=h.type;return A===Qt?d(y,m,h.props.children,w,h.key):m!==null&&(m.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===it&&Xu(A)===m.type)?(w=i(m,h.props),w.ref=Or(y,m,h),w.return=y,w):(w=fa(h.type,h.key,h.props,null,y.mode,w),w.ref=Or(y,m,h),w.return=y,w)}function c(y,m,h,w){return m===null||m.tag!==4||m.stateNode.containerInfo!==h.containerInfo||m.stateNode.implementation!==h.implementation?(m=$o(h,y.mode,w),m.return=y,m):(m=i(m,h.children||[]),m.return=y,m)}function d(y,m,h,w,A){return m===null||m.tag!==7?(m=Mt(h,y.mode,w,A),m.return=y,m):(m=i(m,h),m.return=y,m)}function f(y,m,h){if(typeof m=="string"&&m!==""||typeof m=="number")return m=Go(""+m,y.mode,h),m.return=y,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case ji:return h=fa(m.type,m.key,m.props,null,y.mode,h),h.ref=Or(y,null,m),h.return=y,h;case Jt:return m=$o(m,y.mode,h),m.return=y,m;case it:var w=m._init;return f(y,w(m._payload),h)}if($r(m)||Cr(m))return m=Mt(m,y.mode,h,null),m.return=y,m;Ki(y,m)}return null}function p(y,m,h,w){var A=m!==null?m.key:null;if(typeof h=="string"&&h!==""||typeof h=="number")return A!==null?null:l(y,m,""+h,w);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case ji:return h.key===A?s(y,m,h,w):null;case Jt:return h.key===A?c(y,m,h,w):null;case it:return A=h._init,p(y,m,A(h._payload),w)}if($r(h)||Cr(h))return A!==null?null:d(y,m,h,w,null);Ki(y,h)}return null}function T(y,m,h,w,A){if(typeof w=="string"&&w!==""||typeof w=="number")return y=y.get(h)||null,l(m,y,""+w,A);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case ji:return y=y.get(w.key===null?h:w.key)||null,s(m,y,w,A);case Jt:return y=y.get(w.key===null?h:w.key)||null,c(m,y,w,A);case it:var b=w._init;return T(y,m,h,b(w._payload),A)}if($r(w)||Cr(w))return y=y.get(h)||null,d(m,y,w,A,null);Ki(m,w)}return null}function E(y,m,h,w){for(var A=null,b=null,_=m,I=m=0,$=null;_!==null&&I<h.length;I++){_.index>I?($=_,_=null):$=_.sibling;var N=p(y,_,h[I],w);if(N===null){_===null&&(_=$);break}e&&_&&N.alternate===null&&n(y,_),m=a(N,m,I),b===null?A=N:b.sibling=N,b=N,_=$}if(I===h.length)return t(y,_),_e&&It(y,I),A;if(_===null){for(;I<h.length;I++)_=f(y,h[I],w),_!==null&&(m=a(_,m,I),b===null?A=_:b.sibling=_,b=_);return _e&&It(y,I),A}for(_=r(y,_);I<h.length;I++)$=T(_,y,I,h[I],w),$!==null&&(e&&$.alternate!==null&&_.delete($.key===null?I:$.key),m=a($,m,I),b===null?A=$:b.sibling=$,b=$);return e&&_.forEach(function(Q){return n(y,Q)}),_e&&It(y,I),A}function k(y,m,h,w){var A=Cr(h);if(typeof A!="function")throw Error(F(150));if(h=A.call(h),h==null)throw Error(F(151));for(var b=A=null,_=m,I=m=0,$=null,N=h.next();_!==null&&!N.done;I++,N=h.next()){_.index>I?($=_,_=null):$=_.sibling;var Q=p(y,_,N.value,w);if(Q===null){_===null&&(_=$);break}e&&_&&Q.alternate===null&&n(y,_),m=a(Q,m,I),b===null?A=Q:b.sibling=Q,b=Q,_=$}if(N.done)return t(y,_),_e&&It(y,I),A;if(_===null){for(;!N.done;I++,N=h.next())N=f(y,N.value,w),N!==null&&(m=a(N,m,I),b===null?A=N:b.sibling=N,b=N);return _e&&It(y,I),A}for(_=r(y,_);!N.done;I++,N=h.next())N=T(_,y,I,N.value,w),N!==null&&(e&&N.alternate!==null&&_.delete(N.key===null?I:N.key),m=a(N,m,I),b===null?A=N:b.sibling=N,b=N);return e&&_.forEach(function(H){return n(y,H)}),_e&&It(y,I),A}function C(y,m,h,w){if(typeof h=="object"&&h!==null&&h.type===Qt&&h.key===null&&(h=h.props.children),typeof h=="object"&&h!==null){switch(h.$$typeof){case ji:e:{for(var A=h.key,b=m;b!==null;){if(b.key===A){if(A=h.type,A===Qt){if(b.tag===7){t(y,b.sibling),m=i(b,h.props.children),m.return=y,y=m;break e}}else if(b.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===it&&Xu(A)===b.type){t(y,b.sibling),m=i(b,h.props),m.ref=Or(y,b,h),m.return=y,y=m;break e}t(y,b);break}else n(y,b);b=b.sibling}h.type===Qt?(m=Mt(h.props.children,y.mode,w,h.key),m.return=y,y=m):(w=fa(h.type,h.key,h.props,null,y.mode,w),w.ref=Or(y,m,h),w.return=y,y=w)}return o(y);case Jt:e:{for(b=h.key;m!==null;){if(m.key===b)if(m.tag===4&&m.stateNode.containerInfo===h.containerInfo&&m.stateNode.implementation===h.implementation){t(y,m.sibling),m=i(m,h.children||[]),m.return=y,y=m;break e}else{t(y,m);break}else n(y,m);m=m.sibling}m=$o(h,y.mode,w),m.return=y,y=m}return o(y);case it:return b=h._init,C(y,m,b(h._payload),w)}if($r(h))return E(y,m,h,w);if(Cr(h))return k(y,m,h,w);Ki(y,h)}return typeof h=="string"&&h!==""||typeof h=="number"?(h=""+h,m!==null&&m.tag===6?(t(y,m.sibling),m=i(m,h),m.return=y,y=m):(t(y,m),m=Go(h,y.mode,w),m.return=y,y=m),o(y)):t(y,m)}return C}var yr=af(!0),of=af(!1),Li={},On=xt(Li),yi=xt(Li),Ti=xt(Li);function Nt(e){if(e===Li)throw Error(F(174));return e}function Al(e,n){switch(pe(Ti,n),pe(yi,e),pe(On,Li),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:us(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=us(n,e)}Te(On),pe(On,n)}function Tr(){Te(On),Te(yi),Te(Ti)}function sf(e){Nt(Ti.current);var n=Nt(On.current),t=us(n,e.type);n!==t&&(pe(yi,e),pe(On,t))}function Dl(e){yi.current===e&&(Te(On),Te(yi))}var ke=xt(0);function Ia(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if(n.flags&128)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Mo=[];function Il(){for(var e=0;e<Mo.length;e++)Mo[e]._workInProgressVersionPrimary=null;Mo.length=0}var sa=qn.ReactCurrentDispatcher,Oo=qn.ReactCurrentBatchConfig,zt=0,xe=null,Re=null,Oe=null,La=!1,qr=!1,Ei=0,Vg=0;function $e(){throw Error(F(321))}function Ll(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!Dn(e[t],n[t]))return!1;return!0}function Cl(e,n,t,r,i,a){if(zt=a,xe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,sa.current=e===null||e.memoizedState===null?Jg:Qg,e=t(r,i),qr){a=0;do{if(qr=!1,Ei=0,25<=a)throw Error(F(301));a+=1,Oe=Re=null,n.updateQueue=null,sa.current=Xg,e=t(r,i)}while(qr)}if(sa.current=Ca,n=Re!==null&&Re.next!==null,zt=0,Oe=Re=xe=null,La=!1,n)throw Error(F(300));return e}function Rl(){var e=Ei!==0;return Ei=0,e}function Rn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Oe===null?xe.memoizedState=Oe=e:Oe=Oe.next=e,Oe}function En(){if(Re===null){var e=xe.alternate;e=e!==null?e.memoizedState:null}else e=Re.next;var n=Oe===null?xe.memoizedState:Oe.next;if(n!==null)Oe=n,Re=e;else{if(e===null)throw Error(F(310));Re=e,e={memoizedState:Re.memoizedState,baseState:Re.baseState,baseQueue:Re.baseQueue,queue:Re.queue,next:null},Oe===null?xe.memoizedState=Oe=e:Oe=Oe.next=e}return Oe}function _i(e,n){return typeof n=="function"?n(e):n}function jo(e){var n=En(),t=n.queue;if(t===null)throw Error(F(311));t.lastRenderedReducer=e;var r=Re,i=r.baseQueue,a=t.pending;if(a!==null){if(i!==null){var o=i.next;i.next=a.next,a.next=o}r.baseQueue=i=a,t.pending=null}if(i!==null){a=i.next,r=r.baseState;var l=o=null,s=null,c=a;do{var d=c.lane;if((zt&d)===d)s!==null&&(s=s.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),r=c.hasEagerState?c.eagerState:e(r,c.action);else{var f={lane:d,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};s===null?(l=s=f,o=r):s=s.next=f,xe.lanes|=d,Ft|=d}c=c.next}while(c!==null&&c!==a);s===null?o=r:s.next=l,Dn(r,n.memoizedState)||(en=!0),n.memoizedState=r,n.baseState=o,n.baseQueue=s,t.lastRenderedState=r}if(e=t.interleaved,e!==null){i=e;do a=i.lane,xe.lanes|=a,Ft|=a,i=i.next;while(i!==e)}else i===null&&(t.lanes=0);return[n.memoizedState,t.dispatch]}function Uo(e){var n=En(),t=n.queue;if(t===null)throw Error(F(311));t.lastRenderedReducer=e;var r=t.dispatch,i=t.pending,a=n.memoizedState;if(i!==null){t.pending=null;var o=i=i.next;do a=e(a,o.action),o=o.next;while(o!==i);Dn(a,n.memoizedState)||(en=!0),n.memoizedState=a,n.baseQueue===null&&(n.baseState=a),t.lastRenderedState=a}return[a,r]}function lf(){}function uf(e,n){var t=xe,r=En(),i=n(),a=!Dn(r.memoizedState,i);if(a&&(r.memoizedState=i,en=!0),r=r.queue,Nl(ff.bind(null,t,r,e),[e]),r.getSnapshot!==n||a||Oe!==null&&Oe.memoizedState.tag&1){if(t.flags|=2048,ki(9,df.bind(null,t,r,i,n),void 0,null),je===null)throw Error(F(349));zt&30||cf(t,n,i)}return i}function cf(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=xe.updateQueue,n===null?(n={lastEffect:null,stores:null},xe.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function df(e,n,t,r){n.value=t,n.getSnapshot=r,hf(n)&&pf(e)}function ff(e,n,t){return t(function(){hf(n)&&pf(e)})}function hf(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!Dn(e,t)}catch{return!0}}function pf(e){var n=Qn(e,1);n!==null&&An(n,e,1,-1)}function Zu(e){var n=Rn();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:_i,lastRenderedState:e},n.queue=e,e=e.dispatch=Kg.bind(null,xe,e),[n.memoizedState,e]}function ki(e,n,t,r){return e={tag:e,create:n,destroy:t,deps:r,next:null},n=xe.updateQueue,n===null?(n={lastEffect:null,stores:null},xe.updateQueue=n,n.lastEffect=e.next=e):(t=n.lastEffect,t===null?n.lastEffect=e.next=e:(r=t.next,t.next=e,e.next=r,n.lastEffect=e)),e}function gf(){return En().memoizedState}function la(e,n,t,r){var i=Rn();xe.flags|=e,i.memoizedState=ki(1|n,t,void 0,r===void 0?null:r)}function qa(e,n,t,r){var i=En();r=r===void 0?null:r;var a=void 0;if(Re!==null){var o=Re.memoizedState;if(a=o.destroy,r!==null&&Ll(r,o.deps)){i.memoizedState=ki(n,t,a,r);return}}xe.flags|=e,i.memoizedState=ki(1|n,t,a,r)}function qu(e,n){return la(8390656,8,e,n)}function Nl(e,n){return qa(2048,8,e,n)}function mf(e,n){return qa(4,2,e,n)}function vf(e,n){return qa(4,4,e,n)}function yf(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Tf(e,n,t){return t=t!=null?t.concat([e]):null,qa(4,4,yf.bind(null,n,e),t)}function Pl(){}function Ef(e,n){var t=En();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&Ll(n,r[1])?r[0]:(t.memoizedState=[e,n],e)}function _f(e,n){var t=En();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&Ll(n,r[1])?r[0]:(e=e(),t.memoizedState=[e,n],e)}function kf(e,n,t){return zt&21?(Dn(t,n)||(t=Sd(),xe.lanes|=t,Ft|=t,e.baseState=!0),n):(e.baseState&&(e.baseState=!1,en=!0),e.memoizedState=t)}function Wg(e,n){var t=ce;ce=t!==0&&4>t?t:4,e(!0);var r=Oo.transition;Oo.transition={};try{e(!1),n()}finally{ce=t,Oo.transition=r}}function xf(){return En().memoizedState}function Yg(e,n,t){var r=vt(e);if(t={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null},Sf(e))wf(n,t);else if(t=ef(e,n,t,r),t!==null){var i=Je();An(t,e,r,i),bf(t,n,r)}}function Kg(e,n,t){var r=vt(e),i={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null};if(Sf(e))wf(n,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=n.lastRenderedReducer,a!==null))try{var o=n.lastRenderedState,l=a(o,t);if(i.hasEagerState=!0,i.eagerState=l,Dn(l,o)){var s=n.interleaved;s===null?(i.next=i,wl(n)):(i.next=s.next,s.next=i),n.interleaved=i;return}}catch{}finally{}t=ef(e,n,i,r),t!==null&&(i=Je(),An(t,e,r,i),bf(t,n,r))}}function Sf(e){var n=e.alternate;return e===xe||n!==null&&n===xe}function wf(e,n){qr=La=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function bf(e,n,t){if(t&4194240){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,dl(e,t)}}var Ca={readContext:Tn,useCallback:$e,useContext:$e,useEffect:$e,useImperativeHandle:$e,useInsertionEffect:$e,useLayoutEffect:$e,useMemo:$e,useReducer:$e,useRef:$e,useState:$e,useDebugValue:$e,useDeferredValue:$e,useTransition:$e,useMutableSource:$e,useSyncExternalStore:$e,useId:$e,unstable_isNewReconciler:!1},Jg={readContext:Tn,useCallback:function(e,n){return Rn().memoizedState=[e,n===void 0?null:n],e},useContext:Tn,useEffect:qu,useImperativeHandle:function(e,n,t){return t=t!=null?t.concat([e]):null,la(4194308,4,yf.bind(null,n,e),t)},useLayoutEffect:function(e,n){return la(4194308,4,e,n)},useInsertionEffect:function(e,n){return la(4,2,e,n)},useMemo:function(e,n){var t=Rn();return n=n===void 0?null:n,e=e(),t.memoizedState=[e,n],e},useReducer:function(e,n,t){var r=Rn();return n=t!==void 0?t(n):n,r.memoizedState=r.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},r.queue=e,e=e.dispatch=Yg.bind(null,xe,e),[r.memoizedState,e]},useRef:function(e){var n=Rn();return e={current:e},n.memoizedState=e},useState:Zu,useDebugValue:Pl,useDeferredValue:function(e){return Rn().memoizedState=e},useTransition:function(){var e=Zu(!1),n=e[0];return e=Wg.bind(null,e[1]),Rn().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,t){var r=xe,i=Rn();if(_e){if(t===void 0)throw Error(F(407));t=t()}else{if(t=n(),je===null)throw Error(F(349));zt&30||cf(r,n,t)}i.memoizedState=t;var a={value:t,getSnapshot:n};return i.queue=a,qu(ff.bind(null,r,a,e),[e]),r.flags|=2048,ki(9,df.bind(null,r,a,t,n),void 0,null),t},useId:function(){var e=Rn(),n=je.identifierPrefix;if(_e){var t=Vn,r=Hn;t=(r&~(1<<32-bn(r)-1)).toString(32)+t,n=":"+n+"R"+t,t=Ei++,0<t&&(n+="H"+t.toString(32)),n+=":"}else t=Vg++,n=":"+n+"r"+t.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},Qg={readContext:Tn,useCallback:Ef,useContext:Tn,useEffect:Nl,useImperativeHandle:Tf,useInsertionEffect:mf,useLayoutEffect:vf,useMemo:_f,useReducer:jo,useRef:gf,useState:function(){return jo(_i)},useDebugValue:Pl,useDeferredValue:function(e){var n=En();return kf(n,Re.memoizedState,e)},useTransition:function(){var e=jo(_i)[0],n=En().memoizedState;return[e,n]},useMutableSource:lf,useSyncExternalStore:uf,useId:xf,unstable_isNewReconciler:!1},Xg={readContext:Tn,useCallback:Ef,useContext:Tn,useEffect:Nl,useImperativeHandle:Tf,useInsertionEffect:mf,useLayoutEffect:vf,useMemo:_f,useReducer:Uo,useRef:gf,useState:function(){return Uo(_i)},useDebugValue:Pl,useDeferredValue:function(e){var n=En();return Re===null?n.memoizedState=e:kf(n,Re.memoizedState,e)},useTransition:function(){var e=Uo(_i)[0],n=En().memoizedState;return[e,n]},useMutableSource:lf,useSyncExternalStore:uf,useId:xf,unstable_isNewReconciler:!1};function Er(e,n){try{var t="",r=n;do t+=wp(r),r=r.return;while(r);var i=t}catch(a){i=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:n,stack:i,digest:null}}function zo(e,n,t){return{value:e,source:null,stack:t??null,digest:n??null}}function Rs(e,n){try{console.error(n.value)}catch(t){setTimeout(function(){throw t})}}var Zg=typeof WeakMap=="function"?WeakMap:Map;function Af(e,n,t){t=Yn(-1,t),t.tag=3,t.payload={element:null};var r=n.value;return t.callback=function(){Na||(Na=!0,$s=r),Rs(e,n)},t}function Df(e,n,t){t=Yn(-1,t),t.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var i=n.value;t.payload=function(){return r(i)},t.callback=function(){Rs(e,n)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(t.callback=function(){Rs(e,n),typeof r!="function"&&(mt===null?mt=new Set([this]):mt.add(this));var o=n.stack;this.componentDidCatch(n.value,{componentStack:o!==null?o:""})}),t}function ec(e,n,t){var r=e.pingCache;if(r===null){r=e.pingCache=new Zg;var i=new Set;r.set(n,i)}else i=r.get(n),i===void 0&&(i=new Set,r.set(n,i));i.has(t)||(i.add(t),e=fm.bind(null,e,n,t),n.then(e,e))}function nc(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function tc(e,n,t,r,i){return e.mode&1?(e.flags|=65536,e.lanes=i,e):(e===n?e.flags|=65536:(e.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(n=Yn(-1,1),n.tag=2,gt(t,n,1))),t.lanes|=1),e)}var qg=qn.ReactCurrentOwner,en=!1;function Ye(e,n,t,r){n.child=e===null?of(n,null,t,r):yr(n,e.child,t,r)}function rc(e,n,t,r,i){t=t.render;var a=n.ref;return hr(n,i),r=Cl(e,n,t,r,a,i),t=Rl(),e!==null&&!en?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~i,Xn(e,n,i)):(_e&&t&&Tl(n),n.flags|=1,Ye(e,n,r,i),n.child)}function ic(e,n,t,r,i){if(e===null){var a=t.type;return typeof a=="function"&&!$l(a)&&a.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(n.tag=15,n.type=a,If(e,n,a,r,i)):(e=fa(t.type,null,r,n,n.mode,i),e.ref=n.ref,e.return=n,n.child=e)}if(a=e.child,!(e.lanes&i)){var o=a.memoizedProps;if(t=t.compare,t=t!==null?t:pi,t(o,r)&&e.ref===n.ref)return Xn(e,n,i)}return n.flags|=1,e=yt(a,r),e.ref=n.ref,e.return=n,n.child=e}function If(e,n,t,r,i){if(e!==null){var a=e.memoizedProps;if(pi(a,r)&&e.ref===n.ref)if(en=!1,n.pendingProps=r=a,(e.lanes&i)!==0)e.flags&131072&&(en=!0);else return n.lanes=e.lanes,Xn(e,n,i)}return Ns(e,n,t,r,i)}function Lf(e,n,t){var r=n.pendingProps,i=r.children,a=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(n.mode&1))n.memoizedState={baseLanes:0,cachePool:null,transitions:null},pe(or,sn),sn|=t;else{if(!(t&1073741824))return e=a!==null?a.baseLanes|t:t,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,pe(or,sn),sn|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=a!==null?a.baseLanes:t,pe(or,sn),sn|=r}else a!==null?(r=a.baseLanes|t,n.memoizedState=null):r=t,pe(or,sn),sn|=r;return Ye(e,n,i,t),n.child}function Cf(e,n){var t=n.ref;(e===null&&t!==null||e!==null&&e.ref!==t)&&(n.flags|=512,n.flags|=2097152)}function Ns(e,n,t,r,i){var a=tn(t)?jt:Ve.current;return a=mr(n,a),hr(n,i),t=Cl(e,n,t,r,a,i),r=Rl(),e!==null&&!en?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~i,Xn(e,n,i)):(_e&&r&&Tl(n),n.flags|=1,Ye(e,n,t,i),n.child)}function ac(e,n,t,r,i){if(tn(t)){var a=!0;xa(n)}else a=!1;if(hr(n,i),n.stateNode===null)ua(e,n),rf(n,t,r),Cs(n,t,r,i),r=!0;else if(e===null){var o=n.stateNode,l=n.memoizedProps;o.props=l;var s=o.context,c=t.contextType;typeof c=="object"&&c!==null?c=Tn(c):(c=tn(t)?jt:Ve.current,c=mr(n,c));var d=t.getDerivedStateFromProps,f=typeof d=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==r||s!==c)&&Qu(n,o,r,c),at=!1;var p=n.memoizedState;o.state=p,Da(n,r,o,i),s=n.memoizedState,l!==r||p!==s||nn.current||at?(typeof d=="function"&&(Ls(n,t,d,r),s=n.memoizedState),(l=at||Ju(n,t,l,r,p,s,c))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(n.flags|=4194308)):(typeof o.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=s),o.props=r,o.state=s,o.context=c,r=l):(typeof o.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{o=n.stateNode,nf(e,n),l=n.memoizedProps,c=n.type===n.elementType?l:xn(n.type,l),o.props=c,f=n.pendingProps,p=o.context,s=t.contextType,typeof s=="object"&&s!==null?s=Tn(s):(s=tn(t)?jt:Ve.current,s=mr(n,s));var T=t.getDerivedStateFromProps;(d=typeof T=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==f||p!==s)&&Qu(n,o,r,s),at=!1,p=n.memoizedState,o.state=p,Da(n,r,o,i);var E=n.memoizedState;l!==f||p!==E||nn.current||at?(typeof T=="function"&&(Ls(n,t,T,r),E=n.memoizedState),(c=at||Ju(n,t,c,r,p,E,s)||!1)?(d||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,E,s),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,E,s)),typeof o.componentDidUpdate=="function"&&(n.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof o.componentDidUpdate!="function"||l===e.memoizedProps&&p===e.memoizedState||(n.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&p===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=E),o.props=r,o.state=E,o.context=s,r=c):(typeof o.componentDidUpdate!="function"||l===e.memoizedProps&&p===e.memoizedState||(n.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&p===e.memoizedState||(n.flags|=1024),r=!1)}return Ps(e,n,t,r,a,i)}function Ps(e,n,t,r,i,a){Cf(e,n);var o=(n.flags&128)!==0;if(!r&&!o)return i&&Hu(n,t,!1),Xn(e,n,a);r=n.stateNode,qg.current=n;var l=o&&typeof t.getDerivedStateFromError!="function"?null:r.render();return n.flags|=1,e!==null&&o?(n.child=yr(n,e.child,null,a),n.child=yr(n,null,l,a)):Ye(e,n,l,a),n.memoizedState=r.state,i&&Hu(n,t,!0),n.child}function Rf(e){var n=e.stateNode;n.pendingContext?Bu(e,n.pendingContext,n.pendingContext!==n.context):n.context&&Bu(e,n.context,!1),Al(e,n.containerInfo)}function oc(e,n,t,r,i){return vr(),_l(i),n.flags|=256,Ye(e,n,t,r),n.child}var Ms={dehydrated:null,treeContext:null,retryLane:0};function Os(e){return{baseLanes:e,cachePool:null,transitions:null}}function Nf(e,n,t){var r=n.pendingProps,i=ke.current,a=!1,o=(n.flags&128)!==0,l;if((l=o)||(l=e!==null&&e.memoizedState===null?!1:(i&2)!==0),l?(a=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),pe(ke,i&1),e===null)return Ds(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(n.mode&1?e.data==="$!"?n.lanes=8:n.lanes=1073741824:n.lanes=1,null):(o=r.children,e=r.fallback,a?(r=n.mode,a=n.child,o={mode:"hidden",children:o},!(r&1)&&a!==null?(a.childLanes=0,a.pendingProps=o):a=to(o,r,0,null),e=Mt(e,r,t,null),a.return=n,e.return=n,a.sibling=e,n.child=a,n.child.memoizedState=Os(t),n.memoizedState=Ms,e):Ml(n,o));if(i=e.memoizedState,i!==null&&(l=i.dehydrated,l!==null))return em(e,n,o,r,l,i,t);if(a){a=r.fallback,o=n.mode,i=e.child,l=i.sibling;var s={mode:"hidden",children:r.children};return!(o&1)&&n.child!==i?(r=n.child,r.childLanes=0,r.pendingProps=s,n.deletions=null):(r=yt(i,s),r.subtreeFlags=i.subtreeFlags&14680064),l!==null?a=yt(l,a):(a=Mt(a,o,t,null),a.flags|=2),a.return=n,r.return=n,r.sibling=a,n.child=r,r=a,a=n.child,o=e.child.memoizedState,o=o===null?Os(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},a.memoizedState=o,a.childLanes=e.childLanes&~t,n.memoizedState=Ms,r}return a=e.child,e=a.sibling,r=yt(a,{mode:"visible",children:r.children}),!(n.mode&1)&&(r.lanes=t),r.return=n,r.sibling=null,e!==null&&(t=n.deletions,t===null?(n.deletions=[e],n.flags|=16):t.push(e)),n.child=r,n.memoizedState=null,r}function Ml(e,n){return n=to({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function Ji(e,n,t,r){return r!==null&&_l(r),yr(n,e.child,null,t),e=Ml(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function em(e,n,t,r,i,a,o){if(t)return n.flags&256?(n.flags&=-257,r=zo(Error(F(422))),Ji(e,n,o,r)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(a=r.fallback,i=n.mode,r=to({mode:"visible",children:r.children},i,0,null),a=Mt(a,i,o,null),a.flags|=2,r.return=n,a.return=n,r.sibling=a,n.child=r,n.mode&1&&yr(n,e.child,null,o),n.child.memoizedState=Os(o),n.memoizedState=Ms,a);if(!(n.mode&1))return Ji(e,n,o,null);if(i.data==="$!"){if(r=i.nextSibling&&i.nextSibling.dataset,r)var l=r.dgst;return r=l,a=Error(F(419)),r=zo(a,r,void 0),Ji(e,n,o,r)}if(l=(o&e.childLanes)!==0,en||l){if(r=je,r!==null){switch(o&-o){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=i&(r.suspendedLanes|o)?0:i,i!==0&&i!==a.retryLane&&(a.retryLane=i,Qn(e,i),An(r,e,i,-1))}return Gl(),r=zo(Error(F(421))),Ji(e,n,o,r)}return i.data==="$?"?(n.flags|=128,n.child=e.child,n=hm.bind(null,e),i._reactRetry=n,null):(e=a.treeContext,un=pt(i.nextSibling),dn=n,_e=!0,wn=null,e!==null&&(gn[mn++]=Hn,gn[mn++]=Vn,gn[mn++]=Ut,Hn=e.id,Vn=e.overflow,Ut=n),n=Ml(n,r.children),n.flags|=4096,n)}function sc(e,n,t){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),Is(e.return,n,t)}function Fo(e,n,t,r,i){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:t,tailMode:i}:(a.isBackwards=n,a.rendering=null,a.renderingStartTime=0,a.last=r,a.tail=t,a.tailMode=i)}function Pf(e,n,t){var r=n.pendingProps,i=r.revealOrder,a=r.tail;if(Ye(e,n,r.children,t),r=ke.current,r&2)r=r&1|2,n.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&sc(e,t,n);else if(e.tag===19)sc(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(pe(ke,r),!(n.mode&1))n.memoizedState=null;else switch(i){case"forwards":for(t=n.child,i=null;t!==null;)e=t.alternate,e!==null&&Ia(e)===null&&(i=t),t=t.sibling;t=i,t===null?(i=n.child,n.child=null):(i=t.sibling,t.sibling=null),Fo(n,!1,i,t,a);break;case"backwards":for(t=null,i=n.child,n.child=null;i!==null;){if(e=i.alternate,e!==null&&Ia(e)===null){n.child=i;break}e=i.sibling,i.sibling=t,t=i,i=e}Fo(n,!0,t,null,a);break;case"together":Fo(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function ua(e,n){!(n.mode&1)&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function Xn(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),Ft|=n.lanes,!(t&n.childLanes))return null;if(e!==null&&n.child!==e.child)throw Error(F(153));if(n.child!==null){for(e=n.child,t=yt(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=yt(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function nm(e,n,t){switch(n.tag){case 3:Rf(n),vr();break;case 5:sf(n);break;case 1:tn(n.type)&&xa(n);break;case 4:Al(n,n.stateNode.containerInfo);break;case 10:var r=n.type._context,i=n.memoizedProps.value;pe(ba,r._currentValue),r._currentValue=i;break;case 13:if(r=n.memoizedState,r!==null)return r.dehydrated!==null?(pe(ke,ke.current&1),n.flags|=128,null):t&n.child.childLanes?Nf(e,n,t):(pe(ke,ke.current&1),e=Xn(e,n,t),e!==null?e.sibling:null);pe(ke,ke.current&1);break;case 19:if(r=(t&n.childLanes)!==0,e.flags&128){if(r)return Pf(e,n,t);n.flags|=128}if(i=n.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),pe(ke,ke.current),r)break;return null;case 22:case 23:return n.lanes=0,Lf(e,n,t)}return Xn(e,n,t)}var Mf,js,Of,jf;Mf=function(e,n){for(var t=n.child;t!==null;){if(t.tag===5||t.tag===6)e.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break;for(;t.sibling===null;){if(t.return===null||t.return===n)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};js=function(){};Of=function(e,n,t,r){var i=e.memoizedProps;if(i!==r){e=n.stateNode,Nt(On.current);var a=null;switch(t){case"input":i=as(e,i),r=as(e,r),a=[];break;case"select":i=Se({},i,{value:void 0}),r=Se({},r,{value:void 0}),a=[];break;case"textarea":i=ls(e,i),r=ls(e,r),a=[];break;default:typeof i.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=_a)}cs(t,r);var o;t=null;for(c in i)if(!r.hasOwnProperty(c)&&i.hasOwnProperty(c)&&i[c]!=null)if(c==="style"){var l=i[c];for(o in l)l.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(si.hasOwnProperty(c)?a||(a=[]):(a=a||[]).push(c,null));for(c in r){var s=r[c];if(l=i!=null?i[c]:void 0,r.hasOwnProperty(c)&&s!==l&&(s!=null||l!=null))if(c==="style")if(l){for(o in l)!l.hasOwnProperty(o)||s&&s.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in s)s.hasOwnProperty(o)&&l[o]!==s[o]&&(t||(t={}),t[o]=s[o])}else t||(a||(a=[]),a.push(c,t)),t=s;else c==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,l=l?l.__html:void 0,s!=null&&l!==s&&(a=a||[]).push(c,s)):c==="children"?typeof s!="string"&&typeof s!="number"||(a=a||[]).push(c,""+s):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(si.hasOwnProperty(c)?(s!=null&&c==="onScroll"&&ve("scroll",e),a||l===s||(a=[])):(a=a||[]).push(c,s))}t&&(a=a||[]).push("style",t);var c=a;(n.updateQueue=c)&&(n.flags|=4)}};jf=function(e,n,t,r){t!==r&&(n.flags|=4)};function jr(e,n){if(!_e)switch(e.tailMode){case"hidden":n=e.tail;for(var t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null;break;case"collapsed":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Be(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,r=0;if(n)for(var i=e.child;i!==null;)t|=i.lanes|i.childLanes,r|=i.subtreeFlags&14680064,r|=i.flags&14680064,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)t|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=t,n}function tm(e,n,t){var r=n.pendingProps;switch(El(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Be(n),null;case 1:return tn(n.type)&&ka(),Be(n),null;case 3:return r=n.stateNode,Tr(),Te(nn),Te(Ve),Il(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Yi(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&!(n.flags&256)||(n.flags|=1024,wn!==null&&(Vs(wn),wn=null))),js(e,n),Be(n),null;case 5:Dl(n);var i=Nt(Ti.current);if(t=n.type,e!==null&&n.stateNode!=null)Of(e,n,t,r,i),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!r){if(n.stateNode===null)throw Error(F(166));return Be(n),null}if(e=Nt(On.current),Yi(n)){r=n.stateNode,t=n.type;var a=n.memoizedProps;switch(r[Pn]=n,r[vi]=a,e=(n.mode&1)!==0,t){case"dialog":ve("cancel",r),ve("close",r);break;case"iframe":case"object":case"embed":ve("load",r);break;case"video":case"audio":for(i=0;i<Hr.length;i++)ve(Hr[i],r);break;case"source":ve("error",r);break;case"img":case"image":case"link":ve("error",r),ve("load",r);break;case"details":ve("toggle",r);break;case"input":mu(r,a),ve("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!a.multiple},ve("invalid",r);break;case"textarea":yu(r,a),ve("invalid",r)}cs(t,a),i=null;for(var o in a)if(a.hasOwnProperty(o)){var l=a[o];o==="children"?typeof l=="string"?r.textContent!==l&&(a.suppressHydrationWarning!==!0&&Wi(r.textContent,l,e),i=["children",l]):typeof l=="number"&&r.textContent!==""+l&&(a.suppressHydrationWarning!==!0&&Wi(r.textContent,l,e),i=["children",""+l]):si.hasOwnProperty(o)&&l!=null&&o==="onScroll"&&ve("scroll",r)}switch(t){case"input":Ui(r),vu(r,a,!0);break;case"textarea":Ui(r),Tu(r);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(r.onclick=_a)}r=i,n.updateQueue=r,r!==null&&(n.flags|=4)}else{o=i.nodeType===9?i:i.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=ud(t)),e==="http://www.w3.org/1999/xhtml"?t==="script"?(e=o.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=o.createElement(t,{is:r.is}):(e=o.createElement(t),t==="select"&&(o=e,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):e=o.createElementNS(e,t),e[Pn]=n,e[vi]=r,Mf(e,n,!1,!1),n.stateNode=e;e:{switch(o=ds(t,r),t){case"dialog":ve("cancel",e),ve("close",e),i=r;break;case"iframe":case"object":case"embed":ve("load",e),i=r;break;case"video":case"audio":for(i=0;i<Hr.length;i++)ve(Hr[i],e);i=r;break;case"source":ve("error",e),i=r;break;case"img":case"image":case"link":ve("error",e),ve("load",e),i=r;break;case"details":ve("toggle",e),i=r;break;case"input":mu(e,r),i=as(e,r),ve("invalid",e);break;case"option":i=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},i=Se({},r,{value:void 0}),ve("invalid",e);break;case"textarea":yu(e,r),i=ls(e,r),ve("invalid",e);break;default:i=r}cs(t,i),l=i;for(a in l)if(l.hasOwnProperty(a)){var s=l[a];a==="style"?fd(e,s):a==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,s!=null&&cd(e,s)):a==="children"?typeof s=="string"?(t!=="textarea"||s!=="")&&li(e,s):typeof s=="number"&&li(e,""+s):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(si.hasOwnProperty(a)?s!=null&&a==="onScroll"&&ve("scroll",e):s!=null&&al(e,a,s,o))}switch(t){case"input":Ui(e),vu(e,r,!1);break;case"textarea":Ui(e),Tu(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Et(r.value));break;case"select":e.multiple=!!r.multiple,a=r.value,a!=null?ur(e,!!r.multiple,a,!1):r.defaultValue!=null&&ur(e,!!r.multiple,r.defaultValue,!0);break;default:typeof i.onClick=="function"&&(e.onclick=_a)}switch(t){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return Be(n),null;case 6:if(e&&n.stateNode!=null)jf(e,n,e.memoizedProps,r);else{if(typeof r!="string"&&n.stateNode===null)throw Error(F(166));if(t=Nt(Ti.current),Nt(On.current),Yi(n)){if(r=n.stateNode,t=n.memoizedProps,r[Pn]=n,(a=r.nodeValue!==t)&&(e=dn,e!==null))switch(e.tag){case 3:Wi(r.nodeValue,t,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Wi(r.nodeValue,t,(e.mode&1)!==0)}a&&(n.flags|=4)}else r=(t.nodeType===9?t:t.ownerDocument).createTextNode(r),r[Pn]=n,n.stateNode=r}return Be(n),null;case 13:if(Te(ke),r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(_e&&un!==null&&n.mode&1&&!(n.flags&128))qd(),vr(),n.flags|=98560,a=!1;else if(a=Yi(n),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(F(318));if(a=n.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(F(317));a[Pn]=n}else vr(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;Be(n),a=!1}else wn!==null&&(Vs(wn),wn=null),a=!0;if(!a)return n.flags&65536?n:null}return n.flags&128?(n.lanes=t,n):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(n.child.flags|=8192,n.mode&1&&(e===null||ke.current&1?Ne===0&&(Ne=3):Gl())),n.updateQueue!==null&&(n.flags|=4),Be(n),null);case 4:return Tr(),js(e,n),e===null&&gi(n.stateNode.containerInfo),Be(n),null;case 10:return Sl(n.type._context),Be(n),null;case 17:return tn(n.type)&&ka(),Be(n),null;case 19:if(Te(ke),a=n.memoizedState,a===null)return Be(n),null;if(r=(n.flags&128)!==0,o=a.rendering,o===null)if(r)jr(a,!1);else{if(Ne!==0||e!==null&&e.flags&128)for(e=n.child;e!==null;){if(o=Ia(e),o!==null){for(n.flags|=128,jr(a,!1),r=o.updateQueue,r!==null&&(n.updateQueue=r,n.flags|=4),n.subtreeFlags=0,r=t,t=n.child;t!==null;)a=t,e=r,a.flags&=14680066,o=a.alternate,o===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=o.childLanes,a.lanes=o.lanes,a.child=o.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=o.memoizedProps,a.memoizedState=o.memoizedState,a.updateQueue=o.updateQueue,a.type=o.type,e=o.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t=t.sibling;return pe(ke,ke.current&1|2),n.child}e=e.sibling}a.tail!==null&&Ae()>_r&&(n.flags|=128,r=!0,jr(a,!1),n.lanes=4194304)}else{if(!r)if(e=Ia(o),e!==null){if(n.flags|=128,r=!0,t=e.updateQueue,t!==null&&(n.updateQueue=t,n.flags|=4),jr(a,!0),a.tail===null&&a.tailMode==="hidden"&&!o.alternate&&!_e)return Be(n),null}else 2*Ae()-a.renderingStartTime>_r&&t!==1073741824&&(n.flags|=128,r=!0,jr(a,!1),n.lanes=4194304);a.isBackwards?(o.sibling=n.child,n.child=o):(t=a.last,t!==null?t.sibling=o:n.child=o,a.last=o)}return a.tail!==null?(n=a.tail,a.rendering=n,a.tail=n.sibling,a.renderingStartTime=Ae(),n.sibling=null,t=ke.current,pe(ke,r?t&1|2:t&1),n):(Be(n),null);case 22:case 23:return Fl(),r=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(n.flags|=8192),r&&n.mode&1?sn&1073741824&&(Be(n),n.subtreeFlags&6&&(n.flags|=8192)):Be(n),null;case 24:return null;case 25:return null}throw Error(F(156,n.tag))}function rm(e,n){switch(El(n),n.tag){case 1:return tn(n.type)&&ka(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Tr(),Te(nn),Te(Ve),Il(),e=n.flags,e&65536&&!(e&128)?(n.flags=e&-65537|128,n):null;case 5:return Dl(n),null;case 13:if(Te(ke),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(F(340));vr()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Te(ke),null;case 4:return Tr(),null;case 10:return Sl(n.type._context),null;case 22:case 23:return Fl(),null;case 24:return null;default:return null}}var Qi=!1,He=!1,im=typeof WeakSet=="function"?WeakSet:Set,Y=null;function ar(e,n){var t=e.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(r){be(e,n,r)}else t.current=null}function Us(e,n,t){try{t()}catch(r){be(e,n,r)}}var lc=!1;function am(e,n){if(_s=ya,e=Fd(),yl(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var r=t.getSelection&&t.getSelection();if(r&&r.rangeCount!==0){t=r.anchorNode;var i=r.anchorOffset,a=r.focusNode;r=r.focusOffset;try{t.nodeType,a.nodeType}catch{t=null;break e}var o=0,l=-1,s=-1,c=0,d=0,f=e,p=null;n:for(;;){for(var T;f!==t||i!==0&&f.nodeType!==3||(l=o+i),f!==a||r!==0&&f.nodeType!==3||(s=o+r),f.nodeType===3&&(o+=f.nodeValue.length),(T=f.firstChild)!==null;)p=f,f=T;for(;;){if(f===e)break n;if(p===t&&++c===i&&(l=o),p===a&&++d===r&&(s=o),(T=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=T}t=l===-1||s===-1?null:{start:l,end:s}}else t=null}t=t||{start:0,end:0}}else t=null;for(ks={focusedElem:e,selectionRange:t},ya=!1,Y=n;Y!==null;)if(n=Y,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,Y=e;else for(;Y!==null;){n=Y;try{var E=n.alternate;if(n.flags&1024)switch(n.tag){case 0:case 11:case 15:break;case 1:if(E!==null){var k=E.memoizedProps,C=E.memoizedState,y=n.stateNode,m=y.getSnapshotBeforeUpdate(n.elementType===n.type?k:xn(n.type,k),C);y.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var h=n.stateNode.containerInfo;h.nodeType===1?h.textContent="":h.nodeType===9&&h.documentElement&&h.removeChild(h.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(F(163))}}catch(w){be(n,n.return,w)}if(e=n.sibling,e!==null){e.return=n.return,Y=e;break}Y=n.return}return E=lc,lc=!1,E}function ei(e,n,t){var r=n.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var i=r=r.next;do{if((i.tag&e)===e){var a=i.destroy;i.destroy=void 0,a!==void 0&&Us(n,t,a)}i=i.next}while(i!==r)}}function eo(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var t=n=n.next;do{if((t.tag&e)===e){var r=t.create;t.destroy=r()}t=t.next}while(t!==n)}}function zs(e){var n=e.ref;if(n!==null){var t=e.stateNode;switch(e.tag){case 5:e=t;break;default:e=t}typeof n=="function"?n(e):n.current=e}}function Uf(e){var n=e.alternate;n!==null&&(e.alternate=null,Uf(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[Pn],delete n[vi],delete n[ws],delete n[Gg],delete n[$g])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function zf(e){return e.tag===5||e.tag===3||e.tag===4}function uc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||zf(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Fs(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.nodeType===8?t.parentNode.insertBefore(e,n):t.insertBefore(e,n):(t.nodeType===8?(n=t.parentNode,n.insertBefore(e,t)):(n=t,n.appendChild(e)),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=_a));else if(r!==4&&(e=e.child,e!==null))for(Fs(e,n,t),e=e.sibling;e!==null;)Fs(e,n,t),e=e.sibling}function Gs(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.insertBefore(e,n):t.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Gs(e,n,t),e=e.sibling;e!==null;)Gs(e,n,t),e=e.sibling}var Ue=null,Sn=!1;function tt(e,n,t){for(t=t.child;t!==null;)Ff(e,n,t),t=t.sibling}function Ff(e,n,t){if(Mn&&typeof Mn.onCommitFiberUnmount=="function")try{Mn.onCommitFiberUnmount(Wa,t)}catch{}switch(t.tag){case 5:He||ar(t,n);case 6:var r=Ue,i=Sn;Ue=null,tt(e,n,t),Ue=r,Sn=i,Ue!==null&&(Sn?(e=Ue,t=t.stateNode,e.nodeType===8?e.parentNode.removeChild(t):e.removeChild(t)):Ue.removeChild(t.stateNode));break;case 18:Ue!==null&&(Sn?(e=Ue,t=t.stateNode,e.nodeType===8?No(e.parentNode,t):e.nodeType===1&&No(e,t),fi(e)):No(Ue,t.stateNode));break;case 4:r=Ue,i=Sn,Ue=t.stateNode.containerInfo,Sn=!0,tt(e,n,t),Ue=r,Sn=i;break;case 0:case 11:case 14:case 15:if(!He&&(r=t.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){i=r=r.next;do{var a=i,o=a.destroy;a=a.tag,o!==void 0&&(a&2||a&4)&&Us(t,n,o),i=i.next}while(i!==r)}tt(e,n,t);break;case 1:if(!He&&(ar(t,n),r=t.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=t.memoizedProps,r.state=t.memoizedState,r.componentWillUnmount()}catch(l){be(t,n,l)}tt(e,n,t);break;case 21:tt(e,n,t);break;case 22:t.mode&1?(He=(r=He)||t.memoizedState!==null,tt(e,n,t),He=r):tt(e,n,t);break;default:tt(e,n,t)}}function cc(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var t=e.stateNode;t===null&&(t=e.stateNode=new im),n.forEach(function(r){var i=pm.bind(null,e,r);t.has(r)||(t.add(r),r.then(i,i))})}}function kn(e,n){var t=n.deletions;if(t!==null)for(var r=0;r<t.length;r++){var i=t[r];try{var a=e,o=n,l=o;e:for(;l!==null;){switch(l.tag){case 5:Ue=l.stateNode,Sn=!1;break e;case 3:Ue=l.stateNode.containerInfo,Sn=!0;break e;case 4:Ue=l.stateNode.containerInfo,Sn=!0;break e}l=l.return}if(Ue===null)throw Error(F(160));Ff(a,o,i),Ue=null,Sn=!1;var s=i.alternate;s!==null&&(s.return=null),i.return=null}catch(c){be(i,n,c)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)Gf(n,e),n=n.sibling}function Gf(e,n){var t=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(kn(n,e),Cn(e),r&4){try{ei(3,e,e.return),eo(3,e)}catch(k){be(e,e.return,k)}try{ei(5,e,e.return)}catch(k){be(e,e.return,k)}}break;case 1:kn(n,e),Cn(e),r&512&&t!==null&&ar(t,t.return);break;case 5:if(kn(n,e),Cn(e),r&512&&t!==null&&ar(t,t.return),e.flags&32){var i=e.stateNode;try{li(i,"")}catch(k){be(e,e.return,k)}}if(r&4&&(i=e.stateNode,i!=null)){var a=e.memoizedProps,o=t!==null?t.memoizedProps:a,l=e.type,s=e.updateQueue;if(e.updateQueue=null,s!==null)try{l==="input"&&a.type==="radio"&&a.name!=null&&sd(i,a),ds(l,o);var c=ds(l,a);for(o=0;o<s.length;o+=2){var d=s[o],f=s[o+1];d==="style"?fd(i,f):d==="dangerouslySetInnerHTML"?cd(i,f):d==="children"?li(i,f):al(i,d,f,c)}switch(l){case"input":os(i,a);break;case"textarea":ld(i,a);break;case"select":var p=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!a.multiple;var T=a.value;T!=null?ur(i,!!a.multiple,T,!1):p!==!!a.multiple&&(a.defaultValue!=null?ur(i,!!a.multiple,a.defaultValue,!0):ur(i,!!a.multiple,a.multiple?[]:"",!1))}i[vi]=a}catch(k){be(e,e.return,k)}}break;case 6:if(kn(n,e),Cn(e),r&4){if(e.stateNode===null)throw Error(F(162));i=e.stateNode,a=e.memoizedProps;try{i.nodeValue=a}catch(k){be(e,e.return,k)}}break;case 3:if(kn(n,e),Cn(e),r&4&&t!==null&&t.memoizedState.isDehydrated)try{fi(n.containerInfo)}catch(k){be(e,e.return,k)}break;case 4:kn(n,e),Cn(e);break;case 13:kn(n,e),Cn(e),i=e.child,i.flags&8192&&(a=i.memoizedState!==null,i.stateNode.isHidden=a,!a||i.alternate!==null&&i.alternate.memoizedState!==null||(Ul=Ae())),r&4&&cc(e);break;case 22:if(d=t!==null&&t.memoizedState!==null,e.mode&1?(He=(c=He)||d,kn(n,e),He=c):kn(n,e),Cn(e),r&8192){if(c=e.memoizedState!==null,(e.stateNode.isHidden=c)&&!d&&e.mode&1)for(Y=e,d=e.child;d!==null;){for(f=Y=d;Y!==null;){switch(p=Y,T=p.child,p.tag){case 0:case 11:case 14:case 15:ei(4,p,p.return);break;case 1:ar(p,p.return);var E=p.stateNode;if(typeof E.componentWillUnmount=="function"){r=p,t=p.return;try{n=r,E.props=n.memoizedProps,E.state=n.memoizedState,E.componentWillUnmount()}catch(k){be(r,t,k)}}break;case 5:ar(p,p.return);break;case 22:if(p.memoizedState!==null){fc(f);continue}}T!==null?(T.return=p,Y=T):fc(f)}d=d.sibling}e:for(d=null,f=e;;){if(f.tag===5){if(d===null){d=f;try{i=f.stateNode,c?(a=i.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(l=f.stateNode,s=f.memoizedProps.style,o=s!=null&&s.hasOwnProperty("display")?s.display:null,l.style.display=dd("display",o))}catch(k){be(e,e.return,k)}}}else if(f.tag===6){if(d===null)try{f.stateNode.nodeValue=c?"":f.memoizedProps}catch(k){be(e,e.return,k)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===e)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===e)break e;for(;f.sibling===null;){if(f.return===null||f.return===e)break e;d===f&&(d=null),f=f.return}d===f&&(d=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:kn(n,e),Cn(e),r&4&&cc(e);break;case 21:break;default:kn(n,e),Cn(e)}}function Cn(e){var n=e.flags;if(n&2){try{e:{for(var t=e.return;t!==null;){if(zf(t)){var r=t;break e}t=t.return}throw Error(F(160))}switch(r.tag){case 5:var i=r.stateNode;r.flags&32&&(li(i,""),r.flags&=-33);var a=uc(e);Gs(e,a,i);break;case 3:case 4:var o=r.stateNode.containerInfo,l=uc(e);Fs(e,l,o);break;default:throw Error(F(161))}}catch(s){be(e,e.return,s)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function om(e,n,t){Y=e,$f(e)}function $f(e,n,t){for(var r=(e.mode&1)!==0;Y!==null;){var i=Y,a=i.child;if(i.tag===22&&r){var o=i.memoizedState!==null||Qi;if(!o){var l=i.alternate,s=l!==null&&l.memoizedState!==null||He;l=Qi;var c=He;if(Qi=o,(He=s)&&!c)for(Y=i;Y!==null;)o=Y,s=o.child,o.tag===22&&o.memoizedState!==null?hc(i):s!==null?(s.return=o,Y=s):hc(i);for(;a!==null;)Y=a,$f(a),a=a.sibling;Y=i,Qi=l,He=c}dc(e)}else i.subtreeFlags&8772&&a!==null?(a.return=i,Y=a):dc(e)}}function dc(e){for(;Y!==null;){var n=Y;if(n.flags&8772){var t=n.alternate;try{if(n.flags&8772)switch(n.tag){case 0:case 11:case 15:He||eo(5,n);break;case 1:var r=n.stateNode;if(n.flags&4&&!He)if(t===null)r.componentDidMount();else{var i=n.elementType===n.type?t.memoizedProps:xn(n.type,t.memoizedProps);r.componentDidUpdate(i,t.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var a=n.updateQueue;a!==null&&Ku(n,a,r);break;case 3:var o=n.updateQueue;if(o!==null){if(t=null,n.child!==null)switch(n.child.tag){case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}Ku(n,o,t)}break;case 5:var l=n.stateNode;if(t===null&&n.flags&4){t=l;var s=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":s.autoFocus&&t.focus();break;case"img":s.src&&(t.src=s.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var c=n.alternate;if(c!==null){var d=c.memoizedState;if(d!==null){var f=d.dehydrated;f!==null&&fi(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(F(163))}He||n.flags&512&&zs(n)}catch(p){be(n,n.return,p)}}if(n===e){Y=null;break}if(t=n.sibling,t!==null){t.return=n.return,Y=t;break}Y=n.return}}function fc(e){for(;Y!==null;){var n=Y;if(n===e){Y=null;break}var t=n.sibling;if(t!==null){t.return=n.return,Y=t;break}Y=n.return}}function hc(e){for(;Y!==null;){var n=Y;try{switch(n.tag){case 0:case 11:case 15:var t=n.return;try{eo(4,n)}catch(s){be(n,t,s)}break;case 1:var r=n.stateNode;if(typeof r.componentDidMount=="function"){var i=n.return;try{r.componentDidMount()}catch(s){be(n,i,s)}}var a=n.return;try{zs(n)}catch(s){be(n,a,s)}break;case 5:var o=n.return;try{zs(n)}catch(s){be(n,o,s)}}}catch(s){be(n,n.return,s)}if(n===e){Y=null;break}var l=n.sibling;if(l!==null){l.return=n.return,Y=l;break}Y=n.return}}var sm=Math.ceil,Ra=qn.ReactCurrentDispatcher,Ol=qn.ReactCurrentOwner,yn=qn.ReactCurrentBatchConfig,le=0,je=null,De=null,ze=0,sn=0,or=xt(0),Ne=0,xi=null,Ft=0,no=0,jl=0,ni=null,qe=null,Ul=0,_r=1/0,$n=null,Na=!1,$s=null,mt=null,Xi=!1,ct=null,Pa=0,ti=0,Bs=null,ca=-1,da=0;function Je(){return le&6?Ae():ca!==-1?ca:ca=Ae()}function vt(e){return e.mode&1?le&2&&ze!==0?ze&-ze:Hg.transition!==null?(da===0&&(da=Sd()),da):(e=ce,e!==0||(e=window.event,e=e===void 0?16:Cd(e.type)),e):1}function An(e,n,t,r){if(50<ti)throw ti=0,Bs=null,Error(F(185));Ai(e,t,r),(!(le&2)||e!==je)&&(e===je&&(!(le&2)&&(no|=t),Ne===4&&st(e,ze)),rn(e,r),t===1&&le===0&&!(n.mode&1)&&(_r=Ae()+500,Xa&&St()))}function rn(e,n){var t=e.callbackNode;Hp(e,n);var r=va(e,e===je?ze:0);if(r===0)t!==null&&ku(t),e.callbackNode=null,e.callbackPriority=0;else if(n=r&-r,e.callbackPriority!==n){if(t!=null&&ku(t),n===1)e.tag===0?Bg(pc.bind(null,e)):Qd(pc.bind(null,e)),zg(function(){!(le&6)&&St()}),t=null;else{switch(wd(r)){case 1:t=cl;break;case 4:t=kd;break;case 16:t=ma;break;case 536870912:t=xd;break;default:t=ma}t=Qf(t,Bf.bind(null,e))}e.callbackPriority=n,e.callbackNode=t}}function Bf(e,n){if(ca=-1,da=0,le&6)throw Error(F(327));var t=e.callbackNode;if(pr()&&e.callbackNode!==t)return null;var r=va(e,e===je?ze:0);if(r===0)return null;if(r&30||r&e.expiredLanes||n)n=Ma(e,r);else{n=r;var i=le;le|=2;var a=Vf();(je!==e||ze!==n)&&($n=null,_r=Ae()+500,Pt(e,n));do try{cm();break}catch(l){Hf(e,l)}while(1);xl(),Ra.current=a,le=i,De!==null?n=0:(je=null,ze=0,n=Ne)}if(n!==0){if(n===2&&(i=ms(e),i!==0&&(r=i,n=Hs(e,i))),n===1)throw t=xi,Pt(e,0),st(e,r),rn(e,Ae()),t;if(n===6)st(e,r);else{if(i=e.current.alternate,!(r&30)&&!lm(i)&&(n=Ma(e,r),n===2&&(a=ms(e),a!==0&&(r=a,n=Hs(e,a))),n===1))throw t=xi,Pt(e,0),st(e,r),rn(e,Ae()),t;switch(e.finishedWork=i,e.finishedLanes=r,n){case 0:case 1:throw Error(F(345));case 2:Lt(e,qe,$n);break;case 3:if(st(e,r),(r&130023424)===r&&(n=Ul+500-Ae(),10<n)){if(va(e,0)!==0)break;if(i=e.suspendedLanes,(i&r)!==r){Je(),e.pingedLanes|=e.suspendedLanes&i;break}e.timeoutHandle=Ss(Lt.bind(null,e,qe,$n),n);break}Lt(e,qe,$n);break;case 4:if(st(e,r),(r&4194240)===r)break;for(n=e.eventTimes,i=-1;0<r;){var o=31-bn(r);a=1<<o,o=n[o],o>i&&(i=o),r&=~a}if(r=i,r=Ae()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*sm(r/1960))-r,10<r){e.timeoutHandle=Ss(Lt.bind(null,e,qe,$n),r);break}Lt(e,qe,$n);break;case 5:Lt(e,qe,$n);break;default:throw Error(F(329))}}}return rn(e,Ae()),e.callbackNode===t?Bf.bind(null,e):null}function Hs(e,n){var t=ni;return e.current.memoizedState.isDehydrated&&(Pt(e,n).flags|=256),e=Ma(e,n),e!==2&&(n=qe,qe=t,n!==null&&Vs(n)),e}function Vs(e){qe===null?qe=e:qe.push.apply(qe,e)}function lm(e){for(var n=e;;){if(n.flags&16384){var t=n.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var r=0;r<t.length;r++){var i=t[r],a=i.getSnapshot;i=i.value;try{if(!Dn(a(),i))return!1}catch{return!1}}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function st(e,n){for(n&=~jl,n&=~no,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var t=31-bn(n),r=1<<t;e[t]=-1,n&=~r}}function pc(e){if(le&6)throw Error(F(327));pr();var n=va(e,0);if(!(n&1))return rn(e,Ae()),null;var t=Ma(e,n);if(e.tag!==0&&t===2){var r=ms(e);r!==0&&(n=r,t=Hs(e,r))}if(t===1)throw t=xi,Pt(e,0),st(e,n),rn(e,Ae()),t;if(t===6)throw Error(F(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,Lt(e,qe,$n),rn(e,Ae()),null}function zl(e,n){var t=le;le|=1;try{return e(n)}finally{le=t,le===0&&(_r=Ae()+500,Xa&&St())}}function Gt(e){ct!==null&&ct.tag===0&&!(le&6)&&pr();var n=le;le|=1;var t=yn.transition,r=ce;try{if(yn.transition=null,ce=1,e)return e()}finally{ce=r,yn.transition=t,le=n,!(le&6)&&St()}}function Fl(){sn=or.current,Te(or)}function Pt(e,n){e.finishedWork=null,e.finishedLanes=0;var t=e.timeoutHandle;if(t!==-1&&(e.timeoutHandle=-1,Ug(t)),De!==null)for(t=De.return;t!==null;){var r=t;switch(El(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&ka();break;case 3:Tr(),Te(nn),Te(Ve),Il();break;case 5:Dl(r);break;case 4:Tr();break;case 13:Te(ke);break;case 19:Te(ke);break;case 10:Sl(r.type._context);break;case 22:case 23:Fl()}t=t.return}if(je=e,De=e=yt(e.current,null),ze=sn=n,Ne=0,xi=null,jl=no=Ft=0,qe=ni=null,Rt!==null){for(n=0;n<Rt.length;n++)if(t=Rt[n],r=t.interleaved,r!==null){t.interleaved=null;var i=r.next,a=t.pending;if(a!==null){var o=a.next;a.next=i,r.next=o}t.pending=r}Rt=null}return e}function Hf(e,n){do{var t=De;try{if(xl(),sa.current=Ca,La){for(var r=xe.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}La=!1}if(zt=0,Oe=Re=xe=null,qr=!1,Ei=0,Ol.current=null,t===null||t.return===null){Ne=1,xi=n,De=null;break}e:{var a=e,o=t.return,l=t,s=n;if(n=ze,l.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){var c=s,d=l,f=d.tag;if(!(d.mode&1)&&(f===0||f===11||f===15)){var p=d.alternate;p?(d.updateQueue=p.updateQueue,d.memoizedState=p.memoizedState,d.lanes=p.lanes):(d.updateQueue=null,d.memoizedState=null)}var T=nc(o);if(T!==null){T.flags&=-257,tc(T,o,l,a,n),T.mode&1&&ec(a,c,n),n=T,s=c;var E=n.updateQueue;if(E===null){var k=new Set;k.add(s),n.updateQueue=k}else E.add(s);break e}else{if(!(n&1)){ec(a,c,n),Gl();break e}s=Error(F(426))}}else if(_e&&l.mode&1){var C=nc(o);if(C!==null){!(C.flags&65536)&&(C.flags|=256),tc(C,o,l,a,n),_l(Er(s,l));break e}}a=s=Er(s,l),Ne!==4&&(Ne=2),ni===null?ni=[a]:ni.push(a),a=o;do{switch(a.tag){case 3:a.flags|=65536,n&=-n,a.lanes|=n;var y=Af(a,s,n);Yu(a,y);break e;case 1:l=s;var m=a.type,h=a.stateNode;if(!(a.flags&128)&&(typeof m.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(mt===null||!mt.has(h)))){a.flags|=65536,n&=-n,a.lanes|=n;var w=Df(a,l,n);Yu(a,w);break e}}a=a.return}while(a!==null)}Yf(t)}catch(A){n=A,De===t&&t!==null&&(De=t=t.return);continue}break}while(1)}function Vf(){var e=Ra.current;return Ra.current=Ca,e===null?Ca:e}function Gl(){(Ne===0||Ne===3||Ne===2)&&(Ne=4),je===null||!(Ft&268435455)&&!(no&268435455)||st(je,ze)}function Ma(e,n){var t=le;le|=2;var r=Vf();(je!==e||ze!==n)&&($n=null,Pt(e,n));do try{um();break}catch(i){Hf(e,i)}while(1);if(xl(),le=t,Ra.current=r,De!==null)throw Error(F(261));return je=null,ze=0,Ne}function um(){for(;De!==null;)Wf(De)}function cm(){for(;De!==null&&!Mp();)Wf(De)}function Wf(e){var n=Jf(e.alternate,e,sn);e.memoizedProps=e.pendingProps,n===null?Yf(e):De=n,Ol.current=null}function Yf(e){var n=e;do{var t=n.alternate;if(e=n.return,n.flags&32768){if(t=rm(t,n),t!==null){t.flags&=32767,De=t;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Ne=6,De=null;return}}else if(t=tm(t,n,sn),t!==null){De=t;return}if(n=n.sibling,n!==null){De=n;return}De=n=e}while(n!==null);Ne===0&&(Ne=5)}function Lt(e,n,t){var r=ce,i=yn.transition;try{yn.transition=null,ce=1,dm(e,n,t,r)}finally{yn.transition=i,ce=r}return null}function dm(e,n,t,r){do pr();while(ct!==null);if(le&6)throw Error(F(327));t=e.finishedWork;var i=e.finishedLanes;if(t===null)return null;if(e.finishedWork=null,e.finishedLanes=0,t===e.current)throw Error(F(177));e.callbackNode=null,e.callbackPriority=0;var a=t.lanes|t.childLanes;if(Vp(e,a),e===je&&(De=je=null,ze=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Xi||(Xi=!0,Qf(ma,function(){return pr(),null})),a=(t.flags&15990)!==0,t.subtreeFlags&15990||a){a=yn.transition,yn.transition=null;var o=ce;ce=1;var l=le;le|=4,Ol.current=null,am(e,t),Gf(t,e),Cg(ks),ya=!!_s,ks=_s=null,e.current=t,om(t),Op(),le=l,ce=o,yn.transition=a}else e.current=t;if(Xi&&(Xi=!1,ct=e,Pa=i),a=e.pendingLanes,a===0&&(mt=null),zp(t.stateNode),rn(e,Ae()),n!==null)for(r=e.onRecoverableError,t=0;t<n.length;t++)i=n[t],r(i.value,{componentStack:i.stack,digest:i.digest});if(Na)throw Na=!1,e=$s,$s=null,e;return Pa&1&&e.tag!==0&&pr(),a=e.pendingLanes,a&1?e===Bs?ti++:(ti=0,Bs=e):ti=0,St(),null}function pr(){if(ct!==null){var e=wd(Pa),n=yn.transition,t=ce;try{if(yn.transition=null,ce=16>e?16:e,ct===null)var r=!1;else{if(e=ct,ct=null,Pa=0,le&6)throw Error(F(331));var i=le;for(le|=4,Y=e.current;Y!==null;){var a=Y,o=a.child;if(Y.flags&16){var l=a.deletions;if(l!==null){for(var s=0;s<l.length;s++){var c=l[s];for(Y=c;Y!==null;){var d=Y;switch(d.tag){case 0:case 11:case 15:ei(8,d,a)}var f=d.child;if(f!==null)f.return=d,Y=f;else for(;Y!==null;){d=Y;var p=d.sibling,T=d.return;if(Uf(d),d===c){Y=null;break}if(p!==null){p.return=T,Y=p;break}Y=T}}}var E=a.alternate;if(E!==null){var k=E.child;if(k!==null){E.child=null;do{var C=k.sibling;k.sibling=null,k=C}while(k!==null)}}Y=a}}if(a.subtreeFlags&2064&&o!==null)o.return=a,Y=o;else e:for(;Y!==null;){if(a=Y,a.flags&2048)switch(a.tag){case 0:case 11:case 15:ei(9,a,a.return)}var y=a.sibling;if(y!==null){y.return=a.return,Y=y;break e}Y=a.return}}var m=e.current;for(Y=m;Y!==null;){o=Y;var h=o.child;if(o.subtreeFlags&2064&&h!==null)h.return=o,Y=h;else e:for(o=m;Y!==null;){if(l=Y,l.flags&2048)try{switch(l.tag){case 0:case 11:case 15:eo(9,l)}}catch(A){be(l,l.return,A)}if(l===o){Y=null;break e}var w=l.sibling;if(w!==null){w.return=l.return,Y=w;break e}Y=l.return}}if(le=i,St(),Mn&&typeof Mn.onPostCommitFiberRoot=="function")try{Mn.onPostCommitFiberRoot(Wa,e)}catch{}r=!0}return r}finally{ce=t,yn.transition=n}}return!1}function gc(e,n,t){n=Er(t,n),n=Af(e,n,1),e=gt(e,n,1),n=Je(),e!==null&&(Ai(e,1,n),rn(e,n))}function be(e,n,t){if(e.tag===3)gc(e,e,t);else for(;n!==null;){if(n.tag===3){gc(n,e,t);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(mt===null||!mt.has(r))){e=Er(t,e),e=Df(n,e,1),n=gt(n,e,1),e=Je(),n!==null&&(Ai(n,1,e),rn(n,e));break}}n=n.return}}function fm(e,n,t){var r=e.pingCache;r!==null&&r.delete(n),n=Je(),e.pingedLanes|=e.suspendedLanes&t,je===e&&(ze&t)===t&&(Ne===4||Ne===3&&(ze&130023424)===ze&&500>Ae()-Ul?Pt(e,0):jl|=t),rn(e,n)}function Kf(e,n){n===0&&(e.mode&1?(n=Gi,Gi<<=1,!(Gi&130023424)&&(Gi=4194304)):n=1);var t=Je();e=Qn(e,n),e!==null&&(Ai(e,n,t),rn(e,t))}function hm(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),Kf(e,t)}function pm(e,n){var t=0;switch(e.tag){case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(t=i.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(F(314))}r!==null&&r.delete(n),Kf(e,t)}var Jf;Jf=function(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps||nn.current)en=!0;else{if(!(e.lanes&t)&&!(n.flags&128))return en=!1,nm(e,n,t);en=!!(e.flags&131072)}else en=!1,_e&&n.flags&1048576&&Xd(n,wa,n.index);switch(n.lanes=0,n.tag){case 2:var r=n.type;ua(e,n),e=n.pendingProps;var i=mr(n,Ve.current);hr(n,t),i=Cl(null,n,r,e,i,t);var a=Rl();return n.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,tn(r)?(a=!0,xa(n)):a=!1,n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,bl(n),i.updater=Za,n.stateNode=i,i._reactInternals=n,Cs(n,r,e,t),n=Ps(null,n,r,!0,a,t)):(n.tag=0,_e&&a&&Tl(n),Ye(null,n,i,t),n=n.child),n;case 16:r=n.elementType;e:{switch(ua(e,n),e=n.pendingProps,i=r._init,r=i(r._payload),n.type=r,i=n.tag=mm(r),e=xn(r,e),i){case 0:n=Ns(null,n,r,e,t);break e;case 1:n=ac(null,n,r,e,t);break e;case 11:n=rc(null,n,r,e,t);break e;case 14:n=ic(null,n,r,xn(r.type,e),t);break e}throw Error(F(306,r,""))}return n;case 0:return r=n.type,i=n.pendingProps,i=n.elementType===r?i:xn(r,i),Ns(e,n,r,i,t);case 1:return r=n.type,i=n.pendingProps,i=n.elementType===r?i:xn(r,i),ac(e,n,r,i,t);case 3:e:{if(Rf(n),e===null)throw Error(F(387));r=n.pendingProps,a=n.memoizedState,i=a.element,nf(e,n),Da(n,r,null,t);var o=n.memoizedState;if(r=o.element,a.isDehydrated)if(a={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},n.updateQueue.baseState=a,n.memoizedState=a,n.flags&256){i=Er(Error(F(423)),n),n=oc(e,n,r,t,i);break e}else if(r!==i){i=Er(Error(F(424)),n),n=oc(e,n,r,t,i);break e}else for(un=pt(n.stateNode.containerInfo.firstChild),dn=n,_e=!0,wn=null,t=of(n,null,r,t),n.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(vr(),r===i){n=Xn(e,n,t);break e}Ye(e,n,r,t)}n=n.child}return n;case 5:return sf(n),e===null&&Ds(n),r=n.type,i=n.pendingProps,a=e!==null?e.memoizedProps:null,o=i.children,xs(r,i)?o=null:a!==null&&xs(r,a)&&(n.flags|=32),Cf(e,n),Ye(e,n,o,t),n.child;case 6:return e===null&&Ds(n),null;case 13:return Nf(e,n,t);case 4:return Al(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=yr(n,null,r,t):Ye(e,n,r,t),n.child;case 11:return r=n.type,i=n.pendingProps,i=n.elementType===r?i:xn(r,i),rc(e,n,r,i,t);case 7:return Ye(e,n,n.pendingProps,t),n.child;case 8:return Ye(e,n,n.pendingProps.children,t),n.child;case 12:return Ye(e,n,n.pendingProps.children,t),n.child;case 10:e:{if(r=n.type._context,i=n.pendingProps,a=n.memoizedProps,o=i.value,pe(ba,r._currentValue),r._currentValue=o,a!==null)if(Dn(a.value,o)){if(a.children===i.children&&!nn.current){n=Xn(e,n,t);break e}}else for(a=n.child,a!==null&&(a.return=n);a!==null;){var l=a.dependencies;if(l!==null){o=a.child;for(var s=l.firstContext;s!==null;){if(s.context===r){if(a.tag===1){s=Yn(-1,t&-t),s.tag=2;var c=a.updateQueue;if(c!==null){c=c.shared;var d=c.pending;d===null?s.next=s:(s.next=d.next,d.next=s),c.pending=s}}a.lanes|=t,s=a.alternate,s!==null&&(s.lanes|=t),Is(a.return,t,n),l.lanes|=t;break}s=s.next}}else if(a.tag===10)o=a.type===n.type?null:a.child;else if(a.tag===18){if(o=a.return,o===null)throw Error(F(341));o.lanes|=t,l=o.alternate,l!==null&&(l.lanes|=t),Is(o,t,n),o=a.sibling}else o=a.child;if(o!==null)o.return=a;else for(o=a;o!==null;){if(o===n){o=null;break}if(a=o.sibling,a!==null){a.return=o.return,o=a;break}o=o.return}a=o}Ye(e,n,i.children,t),n=n.child}return n;case 9:return i=n.type,r=n.pendingProps.children,hr(n,t),i=Tn(i),r=r(i),n.flags|=1,Ye(e,n,r,t),n.child;case 14:return r=n.type,i=xn(r,n.pendingProps),i=xn(r.type,i),ic(e,n,r,i,t);case 15:return If(e,n,n.type,n.pendingProps,t);case 17:return r=n.type,i=n.pendingProps,i=n.elementType===r?i:xn(r,i),ua(e,n),n.tag=1,tn(r)?(e=!0,xa(n)):e=!1,hr(n,t),rf(n,r,i),Cs(n,r,i,t),Ps(null,n,r,!0,e,t);case 19:return Pf(e,n,t);case 22:return Lf(e,n,t)}throw Error(F(156,n.tag))};function Qf(e,n){return _d(e,n)}function gm(e,n,t,r){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function vn(e,n,t,r){return new gm(e,n,t,r)}function $l(e){return e=e.prototype,!(!e||!e.isReactComponent)}function mm(e){if(typeof e=="function")return $l(e)?1:0;if(e!=null){if(e=e.$$typeof,e===sl)return 11;if(e===ll)return 14}return 2}function yt(e,n){var t=e.alternate;return t===null?(t=vn(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&14680064,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t}function fa(e,n,t,r,i,a){var o=2;if(r=e,typeof e=="function")$l(e)&&(o=1);else if(typeof e=="string")o=5;else e:switch(e){case Qt:return Mt(t.children,i,a,n);case ol:o=8,i|=8;break;case ns:return e=vn(12,t,n,i|2),e.elementType=ns,e.lanes=a,e;case ts:return e=vn(13,t,n,i),e.elementType=ts,e.lanes=a,e;case rs:return e=vn(19,t,n,i),e.elementType=rs,e.lanes=a,e;case id:return to(t,i,a,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case td:o=10;break e;case rd:o=9;break e;case sl:o=11;break e;case ll:o=14;break e;case it:o=16,r=null;break e}throw Error(F(130,e==null?e:typeof e,""))}return n=vn(o,t,n,i),n.elementType=e,n.type=r,n.lanes=a,n}function Mt(e,n,t,r){return e=vn(7,e,r,n),e.lanes=t,e}function to(e,n,t,r){return e=vn(22,e,r,n),e.elementType=id,e.lanes=t,e.stateNode={isHidden:!1},e}function Go(e,n,t){return e=vn(6,e,null,n),e.lanes=t,e}function $o(e,n,t){return n=vn(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function vm(e,n,t,r,i){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ko(0),this.expirationTimes=ko(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ko(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function Bl(e,n,t,r,i,a,o,l,s){return e=new vm(e,n,t,l,s),n===1?(n=1,a===!0&&(n|=8)):n=0,a=vn(3,null,null,n),e.current=a,a.stateNode=e,a.memoizedState={element:r,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},bl(a),e}function ym(e,n,t){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Jt,key:r==null?null:""+r,children:e,containerInfo:n,implementation:t}}function Xf(e){if(!e)return _t;e=e._reactInternals;e:{if(Ht(e)!==e||e.tag!==1)throw Error(F(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(tn(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(F(171))}if(e.tag===1){var t=e.type;if(tn(t))return Jd(e,t,n)}return n}function Zf(e,n,t,r,i,a,o,l,s){return e=Bl(t,r,!0,e,i,a,o,l,s),e.context=Xf(null),t=e.current,r=Je(),i=vt(t),a=Yn(r,i),a.callback=n??null,gt(t,a,i),e.current.lanes=i,Ai(e,i,r),rn(e,r),e}function ro(e,n,t,r){var i=n.current,a=Je(),o=vt(i);return t=Xf(t),n.context===null?n.context=t:n.pendingContext=t,n=Yn(a,o),n.payload={element:e},r=r===void 0?null:r,r!==null&&(n.callback=r),e=gt(i,n,o),e!==null&&(An(e,i,o,a),oa(e,i,o)),o}function Oa(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function mc(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function Hl(e,n){mc(e,n),(e=e.alternate)&&mc(e,n)}function Tm(){return null}var qf=typeof reportError=="function"?reportError:function(e){console.error(e)};function Vl(e){this._internalRoot=e}io.prototype.render=Vl.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(F(409));ro(e,n,null,null)};io.prototype.unmount=Vl.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;Gt(function(){ro(null,e,null,null)}),n[Jn]=null}};function io(e){this._internalRoot=e}io.prototype.unstable_scheduleHydration=function(e){if(e){var n=Dd();e={blockedOn:null,target:e,priority:n};for(var t=0;t<ot.length&&n!==0&&n<ot[t].priority;t++);ot.splice(t,0,e),t===0&&Ld(e)}};function Wl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function ao(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function vc(){}function Em(e,n,t,r,i){if(i){if(typeof r=="function"){var a=r;r=function(){var c=Oa(o);a.call(c)}}var o=Zf(n,r,e,0,null,!1,!1,"",vc);return e._reactRootContainer=o,e[Jn]=o.current,gi(e.nodeType===8?e.parentNode:e),Gt(),o}for(;i=e.lastChild;)e.removeChild(i);if(typeof r=="function"){var l=r;r=function(){var c=Oa(s);l.call(c)}}var s=Bl(e,0,!1,null,null,!1,!1,"",vc);return e._reactRootContainer=s,e[Jn]=s.current,gi(e.nodeType===8?e.parentNode:e),Gt(function(){ro(n,s,t,r)}),s}function oo(e,n,t,r,i){var a=t._reactRootContainer;if(a){var o=a;if(typeof i=="function"){var l=i;i=function(){var s=Oa(o);l.call(s)}}ro(n,o,e,i)}else o=Em(t,n,e,i,r);return Oa(o)}bd=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var t=Br(n.pendingLanes);t!==0&&(dl(n,t|1),rn(n,Ae()),!(le&6)&&(_r=Ae()+500,St()))}break;case 13:Gt(function(){var r=Qn(e,1);if(r!==null){var i=Je();An(r,e,1,i)}}),Hl(e,1)}};fl=function(e){if(e.tag===13){var n=Qn(e,134217728);if(n!==null){var t=Je();An(n,e,134217728,t)}Hl(e,134217728)}};Ad=function(e){if(e.tag===13){var n=vt(e),t=Qn(e,n);if(t!==null){var r=Je();An(t,e,n,r)}Hl(e,n)}};Dd=function(){return ce};Id=function(e,n){var t=ce;try{return ce=e,n()}finally{ce=t}};hs=function(e,n,t){switch(n){case"input":if(os(e,t),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<t.length;n++){var r=t[n];if(r!==e&&r.form===e.form){var i=Qa(r);if(!i)throw Error(F(90));od(r),os(r,i)}}}break;case"textarea":ld(e,t);break;case"select":n=t.value,n!=null&&ur(e,!!t.multiple,n,!1)}};gd=zl;md=Gt;var _m={usingClientEntryPoint:!1,Events:[Ii,er,Qa,hd,pd,zl]},Ur={findFiberByHostInstance:Ct,bundleType:0,version:"18.2.0",rendererPackageName:"react-dom"},km={bundleType:Ur.bundleType,version:Ur.version,rendererPackageName:Ur.rendererPackageName,rendererConfig:Ur.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:qn.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Td(e),e===null?null:e.stateNode},findFiberByHostInstance:Ur.findFiberByHostInstance||Tm,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.2.0-next-9e3b772b8-20220608"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Zi=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Zi.isDisabled&&Zi.supportsFiber)try{Wa=Zi.inject(km),Mn=Zi}catch{}}hn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=_m;hn.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Wl(n))throw Error(F(200));return ym(e,n,null,t)};hn.createRoot=function(e,n){if(!Wl(e))throw Error(F(299));var t=!1,r="",i=qf;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),n=Bl(e,1,!1,null,null,t,!1,r,i),e[Jn]=n.current,gi(e.nodeType===8?e.parentNode:e),new Vl(n)};hn.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(F(188)):(e=Object.keys(e).join(","),Error(F(268,e)));return e=Td(n),e=e===null?null:e.stateNode,e};hn.flushSync=function(e){return Gt(e)};hn.hydrate=function(e,n,t){if(!ao(n))throw Error(F(200));return oo(null,e,n,!0,t)};hn.hydrateRoot=function(e,n,t){if(!Wl(e))throw Error(F(405));var r=t!=null&&t.hydratedSources||null,i=!1,a="",o=qf;if(t!=null&&(t.unstable_strictMode===!0&&(i=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),n=Zf(n,null,e,1,t??null,i,!1,a,o),e[Jn]=n.current,gi(e),r)for(e=0;e<r.length;e++)t=r[e],i=t._getVersion,i=i(t._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[t,i]:n.mutableSourceEagerHydrationData.push(t,i);return new io(n)};hn.render=function(e,n,t){if(!ao(n))throw Error(F(200));return oo(null,e,n,!1,t)};hn.unmountComponentAtNode=function(e){if(!ao(e))throw Error(F(40));return e._reactRootContainer?(Gt(function(){oo(null,null,e,!1,function(){e._reactRootContainer=null,e[Jn]=null})}),!0):!1};hn.unstable_batchedUpdates=zl;hn.unstable_renderSubtreeIntoContainer=function(e,n,t,r){if(!ao(t))throw Error(F(200));if(e==null||e._reactInternals===void 0)throw Error(F(38));return oo(e,n,t,!1,r)};hn.version="18.2.0-next-9e3b772b8-20220608";function eh(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(eh)}catch(e){console.error(e)}}eh(),Xc.exports=hn;var Yl=Xc.exports,yc=Yl;qo.createRoot=yc.createRoot,qo.hydrateRoot=yc.hydrateRoot;const Kl={commentDebug:{label:"Comment-out debug lines",defaultValue:!0},deleteComments:{label:"Delete comments",defaultValue:!1},includeEmmy:{label:"Include Emmy annotations",defaultValue:!0},shouldDeleteLineBreaks:{label:"Delete extra linebreaks",defaultValue:!1,change:"deleteLineBreaks()"},avoidRepeatUntil:{label:"Use while loops instead of repeat...until",defaultValue:!1},deleteNatives:{label:"Comment-out native declarations",defaultValue:!0},useAlias:{label:"Use @type one-liner instead of @param/@return",defaultValue:!0}},nh=Object.keys(Kl),xm=Object.fromEntries(nh.map(e=>[e,Kl[e].defaultValue])),ja=e=>{var t,r,i;let n=((t=e[0])==null?void 0:t.text)==="."?1:0;if(((r=e[n++])==null?void 0:r.kind)!=="word")return!1;for(;n<e.length;){const a=e[n++].text;if(a==="(")return!0;if(a==="."||a===":"){if(((i=e[n++])==null?void 0:i.kind)!=="word")return!1}else if(a==="["){let o=1;for(;n<e.length&&o;){const l=e[n++].text;l==="["&&o++,l==="]"&&o--}if(o)return!1}else return!1}return!1},Sm={"'":"'","\\":"\\",n:`
`,r:"\r",t:"	"},th=e=>{if(e.kind!=="string"||!e.text.startsWith("'")||!e.text.endsWith("'"))return;let n="";for(let t=1;t<e.text.length-1;t++){const r=e.text[t];if(r==="\\"&&++t===e.text.length-1)return;const i=r==="\\"?Sm[e.text[t]]:r;if(i===void 0||i.charCodeAt(0)>127)return;n+=i}return n},ne=(e,n="jass")=>{const t=[];let r=0;for(;r<e.length;){const i=r,a=e[r];if(/\s/.test(a)){r++;continue}if(n==="lua"&&e.startsWith("--[[",r)){const o=e.indexOf("]]",r+4);r=o<0?e.length:o+2,t.push({kind:"comment",text:e.slice(i,r),start:i,end:r});continue}if(e.startsWith(n==="lua"?"--":"//",r)||n==="jass"&&e.startsWith("--!",r)){for(r+=2;r<e.length&&e[r]!==`
`;)r++;t.push({kind:"comment",text:e.slice(i,r),start:i,end:r});continue}if(n==="jass"&&e.startsWith("/*",r)){for(r+=2;r<e.length&&!e.startsWith("*/",r);)r++;r=Math.min(e.length,r+2),t.push({kind:"comment",text:e.slice(i,r),start:i,end:r});continue}if(a==='"'||a==="'"){const o=a;for(r++;r<e.length;)if(e[r]==="\\")r+=2;else if(e[r++]===o)break;t.push({kind:"string",text:e.slice(i,r),start:i,end:r});continue}if(/[A-Za-z_$]/.test(a)){for(r++;r<e.length&&/[A-Za-z0-9_$]/.test(e[r]);)r++;t.push({kind:"word",text:e.slice(i,r),start:i,end:r});continue}if("+-*/=<>!&|".includes(a)){r++,r<e.length&&"=<>|&".includes(e[r])&&r++,t.push({kind:"operator",text:e.slice(i,r),start:i,end:r});continue}r++,t.push({kind:"other",text:a,start:i,end:r})}return t},Jl=e=>ne(e).filter(n=>n.kind==="comment"&&n.text.startsWith("/*")).reduceRight((n,t)=>{const r=e.lastIndexOf(`
`,t.start-1)+1,i=e.indexOf(`
`,t.end),a=e.slice(r,t.start).trim(),o=e.slice(t.end,i<0?void 0:i).trim(),l=t.text.slice(2,-2).split(`
`),s=a&&o?" ":o?`
`.repeat(l.length-1)+" ":l.map(c=>`//${c}`).join(`
`);return n.slice(0,t.start)+s+n.slice(t.end)},e),rh={globals:["endglobals"],function:["endfunction"],method:["endmethod","endfunction"],library:["endlibrary"],scope:["endscope"],struct:["endstruct"],module:["endmodule"],interface:["endinterface"],textmacro:["endtextmacro"],zinc:["endzinc"],novjass:["endnovjass"]},wm=new Set(["globals","function","method","library","scope","struct","module","interface","textmacro","zinc","novjass"]),Vr=(e,n)=>{const t=e.lastIndexOf(`
`,n-1);return t<0?0:t+1},Ws=(e,n)=>{const t=e.indexOf(`
`,n);return t<0?e.length:t},Ua=(e,n)=>e.slice(0,n).split(`
`).length,bm=(e,n)=>{const t=Vr(e,n.start),r=Ws(e,n.start);return ne(e.slice(t,r)).filter(i=>i.kind!=="comment")},Am=e=>{if(e.kind!=="comment")return;const n=e.text.trim();if(!n.startsWith("//!")&&!n.startsWith("--!"))return;const t=n.slice(3).trim().split(" ").filter(Boolean);return{command:t[0]??"",words:t}},Dm=(e,n)=>{if(n==="textmacro")return"textmacro";if(n==="zinc")return"zinc";if(n==="novjass")return"novjass";const t=e.map(o=>o.text);if(t[0]==="globals")return"globals";const r=t.indexOf("function"),i=t.slice(0,Math.max(r,0));if(r>=0&&(r===0||i.every(o=>["private","public","stub","constant"].includes(o))))return t[r+1]==="interface"?"interface":"function";if(t.includes("method"))return"method";if(t[0]==="library"||t[1]==="library")return"library";if(t[0]==="scope"||t[1]==="scope")return"scope";if(t[0]==="struct"||t[1]==="struct")return"struct";if(t[0]==="module"||t[1]==="module")return"module";if(t[0]==="interface"||t[1]==="interface")return"interface"},Im=e=>{for(const[n,t]of Object.entries(rh))if(t!=null&&t.includes(e))return n},Tc=(e,n,t,r)=>({kind:e,header:n.slice(t,r).trimEnd(),body:"",children:[],location:{start:t,end:r,line:Ua(n,t)},bodyLocation:{start:r,end:r,line:Ua(n,r)}}),za=e=>{var l,s;const n={kind:"program",source:e,children:[],diagnostics:[]},t=[],r=ne(e),i=c=>{var f;const d=(f=t.at(-1))==null?void 0:f.node;d?d.children.push(c):n.children.push(c)};for(const c of r){if(!(c.start===Vr(e,c.start)||e.slice(Vr(e,c.start),c.start).trim()===""))continue;const f=Am(c);if(((l=t.at(-1))==null?void 0:l.node.kind)==="novjass"&&(f==null?void 0:f.command)!=="endnovjass")continue;if(f){f.command==="endzinc"||f.command==="endnovjass"||f.command==="endtextmacro"?o(f.command.slice(3),c):wm.has(f.command)&&a(f.command,c.start,c.end);continue}if(c.kind!=="word")continue;const p=c.text,T=Im(p);if(T){o(T,c);continue}const E=bm(e,c),k=Dm(E);if(k){if(k==="method"&&((s=t.at(-1))==null?void 0:s.node.kind)==="interface")continue;k==="interface"&&E.some(y=>y.text==="function")&&E.some(y=>y.text==="interface")?i(Tc(k,e,Vr(e,c.start),Ws(e,c.start))):a(k,Vr(e,c.start),Ws(e,c.start))}}for(const c of t)n.diagnostics.push(`Unclosed ${c.node.kind} at line ${c.node.location.line}`),c.node.body=e.slice(c.node.bodyLocation.start),c.node.location.end=e.length,c.node.bodyLocation.end=e.length;return n;function a(c,d,f){const p=Tc(c,e,d,f);p.bodyLocation.start=Math.min(e.length,f+(e[f]===`
`?1:0)),i(p),t.push({node:p,closeWords:rh[c]??[]})}function o(c,d){const f=t.at(-1);if(!f){n.diagnostics.push(`Unexpected ${d.text} at line ${Ua(e,d.start)}`);return}if(!f.closeWords.includes(d.text)&&c!==f.node.kind){n.diagnostics.push(`Expected ${f.closeWords.join(" or ")} but found ${d.text} at line ${Ua(e,d.start)}`);return}t.pop();const p=d.end;f.node.body=e.slice(f.node.bodyLocation.start,d.start),f.node.location.end=p,f.node.bodyLocation.end=d.start}},Lm={bool:"boolean",int:"integer",real:"real",void:"nothing"},sr=e=>Lm[e]??e,Cm=e=>{let n=0;const t=ne(e).filter(a=>(a.text==="("&&n++,a.text===")"&&n--,a.kind==="other"&&["{","}",";"].includes(a.text)&&(a.text!==";"||n===0)));if(!t.length)return[e];const r=[];let i=0;for(const a of t)e.slice(i,a.start).trim()&&r.push(e.slice(i,a.start)),r.push(a.text),i=a.end;return e.slice(i).trim()&&r.push(e.slice(i)),r},Rm=e=>e.split(",").map(n=>n.trim()).filter(Boolean).map(n=>{const t=ne(n).filter(a=>a.kind==="word").map(a=>a.text),r=sr(t[0]??"handle"),i=t[1]??"value";return`${r} ${i}`}),Nm=(e,n)=>{const t=e.indexOf("("),r=e.lastIndexOf(")");if(t<0||r<t)return;const i=e.slice(0,t).trim(),a=ne(i).filter(f=>f.kind==="word").map(f=>f.text),o=a.at(-1);if(!o)return;const l=e.indexOf("->",r),s=l>=0?sr(e.slice(l+2).trim()):"nothing",c=Rm(e.slice(t+1,r)),d=a.filter(f=>["public","private","static"].includes(f));return`${d.length?d.join(" ")+" ":""}${n} ${o} takes ${c.length?c.join(", "):"nothing"} returns ${s}`},Pm=e=>{const n=ne(e).filter(t=>t.kind!=="comment");return n.some((t,r)=>{var i;return t.kind==="word"&&t.text==="function"&&((i=n[r+1])==null?void 0:i.text)==="("})},Nn=e=>{var r,i,a,o,l,s;const n=ne(e),t=[];for(let c=0;c<n.length;c++){const d=n[c];if(d.kind==="operator"&&["&&","||"].includes(d.text)&&t.push([((r=n[c-1])==null?void 0:r.end)??d.start,((i=n[c+1])==null?void 0:i.start)??d.end,d.text==="&&"?" and ":" or "]),d.kind==="operator"&&d.text==="!"&&t.push([d.start,d.end,"not "]),d.text===":"&&((a=n[c-1])==null?void 0:a.kind)==="word"&&((o=n[c+1])==null?void 0:o.kind)==="word"){const f=n[c-1],p=n[c+1];t.push([f.start,p.end,`${p.text}[${f.text}]`]),c++}if(d.kind==="operator"&&["+=","-=","*=","/="].includes(d.text)&&((l=n[0])==null?void 0:l.kind)==="word"){const f=Nn(e.slice(0,d.start)).trim();t.push([n[c-1].end,((s=n[c+1])==null?void 0:s.start)??d.end,` = ${f} ${d.text[0]} `])}}return t.reduceRight((c,[d,f,p])=>c.slice(0,d)+p+c.slice(f),e)},Bo=(e,n)=>{var t,r,i;return((t=e[n])==null?void 0:t.kind)==="word"&&((r=e[n+1])==null?void 0:r.text)==="["&&((i=e[n+2])==null?void 0:i.text)==="]"},Ec=new Set(["int","bool","real","integer","boolean"]),Ho=(e,n)=>{const t=ne(e.slice(n));let r=0;for(const i of t)if(i.text==="("&&r++,i.text===")"&&(r--,r===0))return n+i.start;return-1},Dt=e=>{var i;const n=Nn(e).trim(),t=ne(n).filter(a=>a.kind!=="comment"),r=((i=t[0])==null?void 0:i.text)??"";return t.some(a=>a.kind==="operator"&&a.text==="=")&&!["local","set","return","call","if","while","for","constant","integer","boolean","real","int","bool"].includes(r)?`set ${n}`:r!=="return"&&ja(t)?`call ${n}`:n},Vo=e=>{const n=[];let t=0,r=0;for(const i of ne(e))(i.text==="("||i.text==="[")&&r++,(i.text===")"||i.text==="]")&&r--,i.text===","&&r===0&&(n.push(e.slice(t,i.start).trim()),t=i.end);return n.push(e.slice(t).trim()),n.filter(Boolean)},Mm=e=>{let n=!1;return ne(e).filter(t=>{if(t.kind!=="comment")return!1;const r=t.text.trim();return(r==="//! zinc"||r==="--! zinc")&&(n=!0),(r==="//! endzinc"||r==="--! endzinc")&&(n=!1),n&&r.startsWith("/*")}).reduceRight((t,{start:r,end:i,text:a})=>t.slice(0,r)+" "+`
`.repeat(a.split(`
`).length-1)+t.slice(i),e)},Ql=e=>{var k,C,y,m,h,w,A,b,_,I;const n=Mm(e).split(/\r?\n/u),t=[];for(let $=0;$<n.length;$+=1){let N=n[$];const Q=N.trim(),H=ne(Q);let X=((k=H[0])==null?void 0:k.text)==="if"||((C=H[0])==null?void 0:C.text)==="elseif",R=0,M=-1;for(const P of H)P.text==="("&&R++,P.text===")"&&(R--,R===0&&(M=P.end));if(X=X&&M>=0&&!Q.slice(M).trim(),X){const P=n[$+1];P&&P.trim()&&!P.trim().startsWith("{")&&(N=`${N} ${P.trim()}`,$+=1)}(y=t.at(-1))!=null&&y.trim().endsWith("&&")||(m=t.at(-1))!=null&&m.trim().endsWith("||")?t[t.length-1]+=` ${N.trim()}`:t.push(N)}const r=[],i=[],a=new Map,o=new Map,l=[];let s=!1,c=!1,d=0,f=!1,p=!1,T;const E=($,N=d)=>r.push(`${" ".repeat(4*Math.max(N,0))}${$}`);for(let $=0;$<t.length;$++){const N=t[$];let Q=N;const H=Q.trim();if(H==="//! zinc"||H==="--! zinc"){s=!0,c=!0;continue}if(s&&(H==="//! endzinc"||H==="--! endzinc")){for(;i.length;){const R=i.pop();d--,E(R==="function"?"endfunction":R==="method"?"endmethod":R==="anonymous"?"end":R==="library"?"endlibrary":R==="scope"?"endscope":R==="struct"?"endstruct":R==="module"?"endmodule":R==="while"?"endloop":"endif",d)}s=!1;continue}if(!s){r.push(N);continue}if(!H)continue;if(/^(?:(?:private|public)\s+)?constant\s+[\w$]+$/u.test(H)){T=H;continue}T&&(Q=`${T} ${H}`,H.endsWith(";")&&(T=void 0));const X=Cm(Q);for(let R=0;R<X.length;R+=1){const P=X[R].trim();if(!P||P===";")continue;if(f&&!/^else\b/u.test(P)&&(E("endif",d),f=!1),P==="}"){const K=o.get(i.length);K&&(E(K),o.delete(i.length));const ee=i.pop();if(d--,!ee){l.push(`Unexpected Zinc closing brace at line ${$+1}`);continue}const te=((h=X[R+1])==null?void 0:h.trim())??"";if(ee==="anonymous"){const he=te.startsWith(")")?te.endsWith(";")?te.slice(0,-1):te:"";E(`end${he}`,d),he&&R++}else ee==="if"&&/^else\b/u.test(te)?f=!0:(E(ee==="function"?"endfunction":ee==="method"?"endmethod":ee==="library"?"endlibrary":ee==="scope"?"endscope":ee==="struct"?"endstruct":ee==="module"?"endmodule":ee==="while"?"endloop":"endif",d),ee==="while"&&p&&i.at(-1)==="inline-if"&&(i.pop(),d--,E("endif",d),p=!1));continue}if(P==="{"){(((w=r.at(-1))==null?void 0:w.trim())??"")==="else"&&i.push("if");continue}if(P==="else"){E("else"),d++,f=!1;continue}const j=P.endsWith("{")?P.slice(0,-1).trim():P;if(Pm(j)&&((A=X[R+1])==null?void 0:A.trim())==="{"){E(Dt(j)),i.push("anonymous"),d++,R++;continue}const x=ne(j).filter(K=>K.kind==="word").map(K=>K.text),g=x.includes("function")?"function":x.includes("method")?"method":void 0;if(g){const K=Nm(j,g);if(!K){l.push(`Unsupported Zinc function header at line ${$+1}`),E(j);continue}const ee=g==="function"&&i.at(-1)==="library"&&/^(?:private )?function onInit takes nothing returns nothing$/u.test(K);if(ee){const te=a.get(d-1);if(te!==void 0){const he=ne(r[te]),ge=he[he.findIndex(Pe=>Pe.text==="library")+1];r[te]=r[te].slice(0,ge.end)+" initializer onInit"+r[te].slice(ge.end)}}E(ee?"private function onInit takes nothing returns nothing":K),i.push(g),d++;continue}const L=X.some(K=>K.trim()==="{"),U=x.find(K=>["library","scope","struct","module"].includes(K));if(U&&(U!=="module"||L)){const K=U;K==="library"&&a.set(d,r.length);const ee=ne(j),te=ee.findIndex(Pe=>Pe.text===K)+1;let he=Bo(ee,te)?j.slice(0,ee[te].end)+j.slice(ee[te+2].end):j;const ge=ee.find((Pe,jn)=>jn<te&&Pe.text==="constant");ge&&(he=he.slice(0,ge.start)+he.slice(ge.end).trimStart()),E(he),i.push(K),d++;continue}if(x[0]==="module"&&!L){E(`implement ${x[1]??"Anonymous"}`);continue}if(x[0]==="else"&&!/^else\s+while\b/u.test(j)){E("else");const K=j.slice(4).trim();K&&E(Dt(K),d+1),E("endif"),f=!1;continue}if(x[0]==="for"){const K=j.indexOf("("),ee=Ho(j,K),te=K>=0&&ee>K?j.slice(K+1,ee).split(";").map(jn=>jn.trim()):[],he=ee>0?j.slice(ee+1).trim():"";if(te.length!==3){l.push(`Unsupported Zinc for loop at line ${$+1}`),E(Nn(j));continue}const ge=ne(te[0]),Pe=ge[0];E(Pe&&Ec.has(Pe.text)&&((b=ge[1])==null?void 0:b.kind)==="word"?`local ${sr(Pe.text)} ${Nn(te[0].slice(Pe.end)).trim()}`:Dt(te[0])),E("loop"),E(`exitwhen not (${Nn(te[1])})`,d+1),d++,i.push("while"),he?(E(Dt(he),d),E(Dt(te[2]),d),d--,i.pop(),E("endloop",d)):o.set(i.length,Dt(te[2]));continue}const G=(K,ee)=>{const te=ee.indexOf("while",K.length),he=ee.indexOf("(",te),ge=Ho(ee,he);if(te<0||he<0||ge<0)return!1;const Pe=Nn(ee.slice(he+1,ge));return E(K==="else"?"else":`if ${Nn(ee.slice(K.length,ee.indexOf("while",K.length))).trim()} then`,K==="else"?Math.max(d-1,0):d),K!=="else"&&(i.push("inline-if"),d++),E("loop"),E(`exitwhen not (${Pe})`,d+1),i.push("while"),d++,K==="else"&&(p=!0),!0};if(x[0]==="if"||x[0]==="while"||x[0]==="static"&&x[1]==="if"){const K=x[0]==="static"?"if":x[0],ee=j.indexOf("("),te=Ho(j,ee),he=ee>=0&&te>ee?Nn(j.slice(ee+1,te)):"true",ge=te>0?j.slice(te+1).trim():"";if(K==="if"&&/^while\b/u.test(ge)){G("if",j);continue}if(K==="while")E("loop"),E(`exitwhen not (${he})`),i.push("while");else{const Pe=x[0]==="static"&&ne(he).some(({kind:jn,text:Un})=>jn==="word"&&Un.startsWith("LIBRARY_"));E(`${Pe?"static ":""}if ${he} then`),i.push("if")}d++,ge&&(E(Dt(ge),d),d--,i.pop(),K==="if"?f=!0:E("endloop",d));continue}if(x[0]==="else"&&/^else\s+while\b/u.test(j)){G("else",j);continue}if(i.at(-1)==="library"){const K=ne(j).filter(ge=>ge.kind!=="comment"),ee=K.findIndex(ge=>!["private","public","constant"].includes(ge.text)),te=K[ee],he=K[ee+1];if(ee>=0&&(te==null?void 0:te.kind)==="word"&&(he==null?void 0:he.kind)==="word"){const ge=K.slice(0,ee).map(Un=>Un.text),Pe=ge.includes("public")?"public":"private",jn=ge.includes("constant")?" constant":"";E("globals");for(const Un of Vo(j.slice(te.end))){const Ar=ne(Un),lo=Bo(Ar,0)?`array ${Ar[0].text}${Un.slice(Ar[2].end)}`:Un;E(`${Pe}${jn} ${sr(te.text)} ${Nn(lo)}`)}E("endglobals");continue}}const J=ne(j),V=((_=J[0])==null?void 0:_.text)==="constant"?1:0,Z=J[V],we=Z&&Ec.has(Z.text)&&Bo(J,V+1)?`${Z.text} array ${J[V+1].text}${j.slice(J[V+3].end)}`:j.slice(((I=J[V])==null?void 0:I.start)??0);let W=Nn(we);const q=ne(W).filter(K=>K.kind!=="comment"),ie=q.filter(K=>K.kind==="word").map(K=>K.text),re=i.includes("function")||i.includes("method")||i.includes("anonymous"),de=["int","bool","real","integer","boolean"].includes(ie[0]??"")?ie[0]:void 0;if(de&&Vo(W.slice(de.length).trim()).length>1){for(const K of Vo(W.slice(de.length).trim()))E(`${re?"local ":""}${sr(de)} ${K}`);continue}q.some(K=>K.kind==="operator"&&K.text==="=")&&!["local","set","return","call","if","while","for","constant","integer","boolean","real","int","bool"].includes(ie[0]??"")&&re&&(W=`set ${W}`),re&&["int","bool","real"].includes(ie[0]??"")&&(W=`local ${sr(ie[0])} ${W.slice(ie[0].length).trim()}`),re&&["integer","boolean","real"].includes(ie[0]??"")&&!W.startsWith("local ")&&(W=`local ${W}`),re&&ie[0]!=="return"&&ja(q)&&(W=`call ${W}`),W.endsWith(";")&&(W=W.slice(0,-1).trimEnd()),E(W)}}return s&&l.push("Unclosed Zinc block"),{code:r.join(`
`),diagnostics:l,changed:c}},Ys=e=>{const{children:n}=za(Jl(Ql(e).code));for(const t of["library","struct","scope"])for(const r of n){if(r.kind!==t)continue;const i=ne(r.header).filter(({kind:o})=>o!=="comment"),a=i[i.findIndex(({text:o})=>o===t)+1];if((a==null?void 0:a.kind)==="word")return a.text}},_c=e=>{var r;const n=[],t=za(Jl(Ql(e).code));for(const{header:i,kind:a}of t.children){if(a!=="library")continue;const o=i.match(/^\s*(?:private\s+|public\s+)?library\s+([A-Za-z_]\w*)(.*)$/i);if(!o)continue;const l=(r=o[2].match(/\b(?:requires|needs|uses)\s+(.+?)(?=\s+initializer\b|\s+onInit\b|$)/i))==null?void 0:r[1],s=[],c=[];if(l)for(const d of l.split(",")){const f=d.trim().match(/^(optional\s+)?([A-Za-z_]\w*)/i);if(!f)continue;const p=f[1]?c:s;p.includes(f[2])||p.push(f[2])}n.push({library:o[1],required:s,optional:c})}return n},Om=(e,n=[])=>{const t=e.flatMap(_c),r=new Set([...t,...n.flatMap(_c)].map(({library:o})=>o)),i=new Set,a=new Set;for(const o of t)o.required.forEach(l=>{r.has(l)||i.add(l)}),o.optional.forEach(l=>{r.has(l)||a.add(l)});return{missingRequired:[...i],skippedOptional:[...a]}},jm=new Map([["real","number"],["code","function"]]),Ot=e=>jm.get(e)??e,Um=e=>(e==null?void 0:e.kind)==="word",ih=e=>{switch(e){case"integer":case"real":return"__jarray(0)";case"boolean":return"__jarray(false)";case"string":return"__jarray('')";default:return"{}"}},ri=e=>ne(e).filter(n=>n.kind!=="comment"),kc=(e,n)=>n.reduceRight((t,[r,i,a])=>t.slice(0,r)+a+t.slice(i),e),on=(e,n=!1,t=!1,r=new Set)=>{var d;const i=e.trim(),a=ne(i).filter(f=>f.kind!=="comment"),o=[];for(const[f,p]of a.entries()){p.kind==="word"&&p.text==="null"&&o.push([p.start,p.end,"nil"]),p.kind==="word"&&p.text==="function"&&((d=a[f+1])==null?void 0:d.kind)==="word"&&o.push([p.start,a[f+1].start,""]);const T=th(p);(T==null?void 0:T.length)===1&&o.push([p.start,p.end,String(T.charCodeAt(0))]),(T==null?void 0:T.length)===4&&o.push([p.start,p.end,`FourCC(${p.text})`]),p.kind==="operator"&&p.text==="!="&&o.push([p.start,p.end,"~="]),n&&p.kind==="operator"&&p.text==="/"&&o.push([p.start,p.end,"//"])}const l=kc(i,o),s=ne(l).filter(f=>f.kind!=="comment"),c=[];for(let f=0;f<s.length;f++){const p=s[f];if(p.kind!=="operator"||p.text!=="+")continue;const T=s[f-1],E=s[f+1],k=(T==null?void 0:T.kind)==="string"||(E==null?void 0:E.kind)==="string"||(T==null?void 0:T.kind)==="word"&&r.has(T.text)||(E==null?void 0:E.kind)==="word"&&r.has(E.text);(t||k)&&c.push([p.start,p.end,".."])}return kc(l,c).trim()},zm=(e,n,t)=>{var l,s,c,d;const r=[],i=new Set,a=new Set,o=[];if(((l=e[n])==null?void 0:l.text)==="nothing")return{names:r,integers:i,strings:a,annotations:o};for(let f=n;f<t;){if(e[f].text===","){f++;continue}const p=(s=e[f])==null?void 0:s.text,T=((c=e[f+1])==null?void 0:c.text)==="array",E=(d=e[f+(T?2:1)])==null?void 0:d.text;if(!p||!E)break;r.push(E),p==="integer"&&i.add(E),p==="string"&&a.add(E),o.push({name:E,type:`${Ot(p)}${T?"[]":""}`}),f+=T?3:2}return{names:r,integers:i,strings:a,annotations:o}},xc=e=>{const n=ne(e).find(t=>t.kind==="comment");return n?e.slice(0,n.start).trimEnd():e},Fm=(e,n)=>{const t=new Map,r=[],i=e.map(o=>{var l;return(l=ri(o)[0])==null?void 0:l.text});let a;for(const[o,l]of i.entries()){if(!l)continue;const s=r.at(-1);s&&s.first===void 0&&(s.first=o),l==="loop"&&r.push({start:o}),l==="endloop"&&s&&(r.pop(),s.first!==void 0&&i[s.first]==="exitwhen"?t.set(s.start,{index:s.first,kind:"head",end:o}):!n&&a!==void 0&&i[a]==="exitwhen"&&t.set(s.start,{index:a,kind:"tail",end:o})),a=o}return t},Gm=e=>{var t,r;const n=ri(e);if(((t=n[0])==null?void 0:t.text)==="not"&&((r=n[1])==null?void 0:r.text)==="("){let i=0;for(const[a,o]of n.entries())if(o.text==="("&&i++,o.text===")"&&--i===0){if(a===n.length-1)return e.slice(n[1].start);break}}return`not (${e})`},kr=(e,n={})=>{var E,k,C,y,m,h,w,A,b,_,I,$,N;const t=" ".repeat(n.spacing??4),r=e.split(/\r\n|\n|\r/),i=Fm(r,n.avoidRepeatUntil??!1),a=new Map([...i.values()].map(Q=>[Q.index,Q])),o=new Map,l=[],s=new Set(n.integerNames),c=new Set(n.stringNames);let d=0,f="nothing",p=!1;const T=(Q,H=d)=>l.push(t.repeat(Math.max(0,H))+Q);for(const[Q,H]of r.entries()){const X=xc(H);let R=X.trimStart();const M=H.slice(H.indexOf(X)+X.length).trim();let P=ri(R);if(P.length===0){M?T("--"+M.slice(2)):l.length&&l.at(-1)!==""&&l.push("");continue}if(P[0].text==="static"&&((E=P[1])==null?void 0:E.text)==="if"&&(R=R.slice(P[1].start),P=ri(R)),P[0].text==="debug"&&P[1]){if(n.commentDebug!==!1){T("-- "+R);continue}R=R.slice(P[1].start),P=ri(R)}const j=P[0].text;if(j==="function"&&((k=P[1])==null?void 0:k.text)==="("){T(on(R,!1,!1,c));continue}if(j==="function"||j==="native"&&n.deleteNatives===!1){const x=P.findIndex(G=>G.text==="takes"),g=P.findIndex(G=>G.text==="returns"),L=((C=P[1])==null?void 0:C.text)??"anonymous",U=zm(P,x+1,g);if(f=((y=P[g+1])==null?void 0:y.text)??"nothing",U.integers.forEach(G=>s.add(G)),U.strings.forEach(G=>c.add(G)),n.useAlias){const G=U.annotations.map(({name:V,type:Z})=>`${V}: ${Z}`).join(", "),J=f==="nothing"?"":`:${Ot(f)}`;(G||J)&&T(`---@type fun(${G})${J}`,0)}else U.annotations.forEach(({name:G,type:J})=>T(`---@param ${G} ${J}`,0)),f!=="nothing"&&T(`---@return ${Ot(f)}`,0);if(j==="native"){T(`function ${L}(${U.names.join(", ")}) end -- native stub`,0),s.clear(),c.clear(),f="nothing";continue}T(`function ${L}(${U.names.join(", ")})`,0),d=1;continue}if(j==="endfunction"){d=0,T("end",0),s.clear(),c.clear(),f="nothing";continue}if(j==="globals"){p=!0;continue}if(j==="endglobals"){p=!1;continue}if(j==="native"){T("-- "+X);continue}if(j==="hook"&&P[1]&&P[2]){T(`vJass.hook('${P[1].text}', ${R.slice(P[2].start)})`);continue}if(!(j==="keyword"||((m=P[1])==null?void 0:m.text)==="keyword")){if(j==="type"&&((h=P[2])==null?void 0:h.text)==="extends"){T(`---@class ${P[1].text}: ${Ot(((w=P[3])==null?void 0:w.text)??"handle")}`);continue}if(p&&Um(P[0])){const x=j==="private"||j==="public"?j:void 0,g=x?1:0,L=((A=P[g])==null?void 0:A.text)==="constant",U=g+Number(L),G=(b=P[U])==null?void 0:b.text,J=((_=P[U+1])==null?void 0:_.text)==="array",V=(I=P[U+(J?2:1)])==null?void 0:I.text;if(V){const Z=P.find(we=>we.text==="=");G==="integer"&&s.add(V),G==="string"&&c.add(V);const ae=Z?on(R.slice(Z.end),G==="integer",G==="string",c):J?ih(G):"nil";if(T(`${x?"local ":""}${V} = ${ae}`,0),x==="public"&&n.publicPrefix){const we=`'${n.publicPrefix}${V}'`;T(L||J?`_G[${we}] = ${V}`:`GlobalRemap(${we}, function() return ${V} end, function(value) ${V} = value end)`,0)}continue}}if(j==="local"){const x=(($=P[1])==null?void 0:$.text)??"any",g=((N=P[2])==null?void 0:N.text)??"value",L=R.indexOf("=");x==="integer"&&s.add(g),x==="string"&&c.add(g),T(`local ${g}${L>=0?` = ${on(R.slice(L+1),x==="integer",x==="string",c)}`:""}`);continue}if(j==="set"||j==="call"){const x=j==="set"?P.find(L=>L.kind==="operator"&&L.text==="="):void 0,g=R.slice(j.length,x==null?void 0:x.start).trim();T(x?`${on(g)} = ${on(R.slice(x.end),s.has(g),c.has(g),c)}`:on(g,!1,!1,c));continue}if(j==="return"){const x=R.slice(6).trim();T(x?`return ${on(x,f==="integer",f==="string",c)}`:"return");continue}if(j==="if"){const x=P.find(g=>g.kind==="word"&&g.text==="then");T(`if ${on(R.slice(2,x==null?void 0:x.start),!1,!1,c)} then`),d++;continue}if(j==="elseif"){d--;const x=P.find(g=>g.kind==="word"&&g.text==="then");T(`elseif ${on(R.slice(6,x==null?void 0:x.start),!1,!1,c)} then`),d++;continue}if(j==="else"){d--,T("else"),d++;continue}if(j==="endif"||j==="endloop"){d--;const x=j==="endloop"?o.get(Q):void 0;T(x===void 0?"end":`until ${x}`);continue}if(j==="loop"){const x=i.get(Q);if((x==null?void 0:x.kind)==="head"){const g=xc(r[x.index]).trimStart(),L=on(g.slice(8),!1,!1,c);T(`while ${Gm(L)} do`)}else T((x==null?void 0:x.kind)==="tail"?"repeat":"while true do");d++;continue}if(j==="exitwhen"){const x=on(R.slice(8),!1,!1,c),g=a.get(Q);(g==null?void 0:g.kind)==="tail"&&o.set(g.end,x),g||T(`if ${x} then break end`);continue}T(on(R,!1,!1,c))}}for(;l.at(-1)==="";)l.pop();return l.join(`
`)},$m=e=>{const n=new Set(["library","endlibrary","scope","endscope","struct","endstruct","module","endmodule","//!","textmacro","zinc"]);return!e.includes("//!")&&!ne(e).some(t=>t.kind==="word"&&n.has(t.text))},Bm=new Set(["zinc","textmacro"]),Zn=e=>ne(e).filter(n=>n.kind==="word"||n.kind==="other").map(n=>n.text),Ke=(e,n,t)=>e.split(`
`).map(r=>r.trim()?t.repeat(n)+r:r).join(`
`),ii=(e,n,t)=>ne(e).filter(i=>i.kind==="word"&&i.text===n).map(i=>[i.start,i.end,t]).reduceRight((i,[a,o,l])=>i.slice(0,a)+l+i.slice(o),e),Hm=new Set(["and","or","not","if","elseif","exitwhen","return","set","call"]),Vm=(e,n,t,r)=>{var o,l,s,c,d,f,p,T,E;if(!n.receiver)return e;const i=ne(e).filter(k=>k.kind!=="comment"),a=[];for(let k=0;k<i.length;k++){const C=i[k];if(C.kind!=="word")continue;const y=i[k-1],m=((o=i[k+1])==null?void 0:o.text)==="(";if((y==null?void 0:y.text)==="."||(y==null?void 0:y.text)===":"){const h=i[k-2];if(!(h&&(h.kind==="word"&&!Hm.has(h.text)||h.text===")"||h.text==="]"))&&y.text==="."){const b=((l=n.staticFields)==null?void 0:l.has(C.text))||m&&((s=n.staticMethods)==null?void 0:s.has(C.text))||!t?n.receiver:"self",_=b==="self"&&m?":":".";a.push([y.start,y.end,`${b}${_}`])}else y.text==="."&&(h==null?void 0:h.text)==="self"&&t&&m&&((c=n.instanceMethods)!=null&&c.has(C.text))&&((d=i[k-3])==null?void 0:d.text)!=="."&&a.push([y.start,y.end,":"]);continue}r.has(C.text)||((f=n.staticFields)!=null&&f.has(C.text)||m&&((p=n.staticMethods)!=null&&p.has(C.text))?a.push([C.start,C.start,`${n.receiver}.`]):t&&m&&((T=n.instanceMethods)!=null&&T.has(C.text))?a.push([C.start,C.start,"self:"]):t&&((E=n.fields)!=null&&E.has(C.text))&&a.push([C.start,C.start,"self."]))}return a.reduceRight((k,[C,y,m])=>k.slice(0,C)+m+k.slice(y),e)},ah=e=>{const n=ne(e).filter(s=>s.kind!=="comment").map(s=>s.text),t=n.indexOf("function"),r=n.indexOf("method"),i=t>=0?t:r,a=i>=0?n[i+1]:void 0,o=n.indexOf("takes"),l=n.indexOf("returns");if(!(!a||o<0||l<0))return{name:a==="operator"?n.slice(i+2,o).join(""):a,isOperator:a==="operator",parameters:n.slice(o+1,l),returnType:n[l+1]??"nothing",isPrivate:n.slice(0,i).includes("private"),isPublic:n.slice(0,i).includes("public")}},oh=e=>{const n=Zn(e),t=n.findIndex(s=>s==="library"||s==="scope"),r=n[t+1]??"Anonymous",i=n.indexOf("initializer"),a=n.findIndex((s,c)=>c>t&&["requires","needs","uses"].includes(s)),o=i>=0?n[i+1]:void 0,l=[];if(a>=0){const s=n.slice(a+1).filter(c=>c!==",");for(let c=0;c<s.length;c++){const d=s[c]==="optional",f=d?s[++c]:s[c];f&&l.push({name:f,optional:d})}}return{name:r,initializer:o,requirements:l}},Wm=e=>{const n=[];for(let t=0;t<e.length;){if(e[t]===","){t++;continue}const r=e[t],i=e[t+1]==="array",a=e[t+(i?2:1)];if(!r||!a||r==="nothing")break;n.push({name:a,type:`${Ot(r)}${i?"[]":""}`}),t+=i?3:2}return n},Sc=new Set(["call","debug","else","elseif","end","endif","endloop","exitwhen","if","local","loop","return","set","then","while"]),sh=e=>{var s,c;const n=ne(e).filter(d=>d.kind!=="comment"),t=n.filter(d=>d.kind==="word").map(d=>d.text);if(n.length<2||Sc.has(t[0]??"")||t.includes("function")||t.includes("method"))return;let r=0;for(;["constant","private","public","readonly","static","stub"].includes(t[r]??"");)r++;const i=t[r];if(!i||Sc.has(i)||i==="keyword")return;const a=t[r+1]==="array",o=t[r+(a?2:1)];if(!i||!o||!/^[A-Za-z_$][\w$]*$/u.test(o)||((s=n[r+(a?2:1)])==null?void 0:s.text)!==o)return;const l=n.find(d=>d.kind==="operator"&&d.text==="=");return{name:o,isPrivate:t.slice(0,r).includes("private"),isStatic:t.slice(0,r).includes("static"),type:`${Ot(i)}${a?"[]":""}`,value:l?on(e.slice(l.end,(c=n.at(-1))==null?void 0:c.end)):a?ih(i):"nil"}},wc=(e,n,t)=>{const r=" ".repeat(t.spacing??4);return e.split(/\r?\n/u).map(i=>{var s,c,d,f;const a=i.trim();if(!a)return"";const o=Zn(a);if(o[1]==="keyword"||o[0]==="keyword")return"";if(o[0]==="implement"){const p=o[o[1]==="optional"?2:1];if(!p)return"";const T=(s=n.resolveModule)==null?void 0:s.call(n,p,n.moduleScope??"");if(!T)return o[1]==="optional"?"":`${r.repeat(n.indent)}vJass.implement('${p}', ${n.scopePrefix??"''"}, ${n.receiver})`;if((c=n.expandingModules)!=null&&c.has(T.node))return(d=n.diagnostics)==null||d.push(`Circular module implementation involving ${p}`),"";const E=`'${T.scope?T.scope+"_":""}'`,k=`${r.repeat(n.indent)}vJass.implement('${p}', ${E}, ${n.receiver})`;return!n.expandingModules&&T.program===n.owner&&T.scope===(n.moduleScope??"")&&T.node.location.end<=(n.classStart??0)?k:`${lh(T.program,T.node,{...n,moduleScope:T.scope,scopePrefix:E,expandingModules:new Set([...n.expandingModules??[],T.node])},t)}
${k}`}const l=sh(a);if(l&&n.receiver){const p=ii(l.value,"thistype",n.receiver),T=ii(l.type,"thistype",n.receiver),E=(f=n.privateFields)!=null&&f.has(l.name)?`local ${l.name}`:`${n.receiver}.${l.name}`;return`${r.repeat(n.indent)}${E} = ${p} ---@type ${T}`}return Ke(kr(a,t),n.indent,r)}).join(`
`)},lh=(e,n,t,r)=>{var Q;const i=" ".repeat(r.spacing??4),a=Zn(n.header),o=a.includes("module")?"module":"struct",l=a.indexOf(o),s=a[l+1]??"Anonymous",c=a.slice(0,l).find(H=>H==="public"||H==="private")??"",d=a.indexOf("extends"),f=d>=0&&a[d+1]!=="array"?a[d+1]:"",p=new Map,T=new Set,E=new Map,k=H=>{H.split(/\r?\n/u).forEach(X=>{const R=sh(X.trim());if(R){const M=o==="module"&&R.isPrivate?E:p;M.set(R.name,R.type),R.isStatic&&M===p&&T.add(R.name)}})};let C=n.bodyLocation.start;for(const H of n.children)k(e.source.slice(C,H.location.start)),C=H.location.end;k(e.source.slice(C,n.bodyLocation.end));const y=new Map,m=new Set,h=new Set;for(const H of n.children){const X=Zn(H.header),R=X.indexOf("method");if(R<0)continue;const M=X.slice(0,R),P=M.includes("static");if(X[R+1]==="operator"){const j=(Q=ah(H.header))==null?void 0:Q.name;if(j&&!j.startsWith("[")){const x=j.endsWith("=")?j.slice(0,-1):j;p.set(x,"any"),P&&T.add(x)}continue}o==="module"&&M.includes("private")?y.set(X[R+1],P):P?h.add(X[R+1]):m.add(X[R+1])}const w={...t,owner:e,classStart:n.location.start,indent:t.indent+1,className:s,classKind:o,receiver:o==="module"?"thistype":s,instanceMethods:m,staticMethods:h,staticFields:T,fields:p,privateFields:E,privateMethods:y},A=[];let b=n.bodyLocation.start;for(const H of n.children){const X=e.source.slice(b,H.location.start);X.trim()&&A.push(wc(X,w,r));const R=dh(e,H,w,r);R&&A.push(R),b=H.location.end}const _=e.source.slice(b,n.bodyLocation.end);_.trim()&&A.push(wc(_,w,r));const I=A.filter(Boolean).join(`
`);if(o==="module"){const H=t.moduleScope??"";return Ke([`vJass.module('${s}', '${c}', ${t.scopePrefix??"''"}, function(private, thistype)`,...uh(n.body,H).map(X=>i+X),I,"end)"].join(`
`),t.indent,i)}const $=`${c==="private"?"local ":""}${s} = Struct(${f}) ---@class ${s}${f?` : ${f}`:""}`,N=c==="public"&&t.publicPrefix?`${i.repeat(t.indent)}_G['${t.publicPrefix}${s}'] = ${s}`:"";return[Ke($,t.indent,i),N,I].filter(Boolean).join(`
`)},uh=(e,n)=>{const t=new Set(ne(e).filter(r=>r.kind==="word").map(r=>r.text));return[["SCOPE_PREFIX","_"],["SCOPE_PRIVATE","__"]].flatMap(([r,i])=>t.has(r)?[`local ${r} = '${n?n+i:""}' ---@type string`]:[])},Ym=(e,n,t)=>{const r=" ".repeat(t.spacing??4),i=Zn(e.header),a=i.includes("function"),o=a?i[i.indexOf("interface")+1]??"Anonymous":i.at(-1)??"Anonymous",l=e.body.trim();return Ke(a?`---@class ${o}:function --`:[`local ${o} = vJass.interface(true) ---@class ${o}`,l?`--[[${l}]]`:""].filter(Boolean).join(`
`),n.indent,r)},Km=(e,n,t)=>{var N,Q,H,X,R,M,P,j;const r=ah(e.header);if(!r)return;const i=" ".repeat(t.spacing??4),a=x=>n.receiver?ii(x,"thistype",n.receiver):x,o=Wm(r.parameters).map(({name:x,type:g})=>({name:x,type:a(g)})),l=a(Ot(r.returnType)),s=Zn(e.header),c=e.kind==="method"||!!(n.classKind&&s.includes("method")),d=s.indexOf("method"),f=d>=0&&s.slice(0,d).includes("static"),p=c&&(!f||r.isOperator),T=p?[{name:"self",type:n.receiver??"thistype"},...o]:o,E=t.useAlias?`---@type fun(${T.map(({name:x,type:g})=>`${x}: ${g}`).join(", ")})${r.returnType==="nothing"?"":`:${l}`}`:[...T.map(({name:x,type:g})=>`---@param ${x} ${g}`),...r.returnType==="nothing"?[]:[`---@return ${l}`]].join(`
`),k=!c&&r.isPublic&&n.publicPrefix?`${n.publicPrefix}${r.name}`:void 0,C=c&&((N=n.privateMethods)==null?void 0:N.has(r.name)),y=C||!c&&(r.isPrivate||k)?"local function":"function",m=c&&n.className&&!C?`${n.receiver}${f?".":":"}${r.name}`:r.name,h=new Set([...o.map(({name:x})=>x),...e.body.split(/\r?\n/u).flatMap(x=>{const g=ne(x).filter(L=>L.kind==="word").map(L=>L.text);return g[0]==="local"&&g[2]?[g[2]]:[]})]),w=Vm(p?ii(e.body,"this","self"):e.body,n,p,h),A=[...n.fields??new Map].filter(([,x])=>x==="integer").map(([x])=>{var g;return`${(g=n.staticFields)!=null&&g.has(x)?n.receiver:"self"}.${x}`}),b=[...n.fields??new Map].filter(([,x])=>x==="string").map(([x])=>{var g;return`${(g=n.staticFields)!=null&&g.has(x)?n.receiver:"self"}.${x}`});let _=n.receiver?ii(w,"thistype",n.receiver):w;if((Q=n.privateFields)!=null&&Q.size||(H=n.privateMethods)!=null&&H.size){const x=ne(_);for(let g=x.length-1;g>=0;g--){const L=x[g];if(L.kind!=="word")continue;const U=(X=x[g-1])==null?void 0:X.text,G=U==="."||U===":",J=G?x[g-2]:void 0;if(G&&(J==null?void 0:J.text)!=="self"&&(J==null?void 0:J.text)!=="thistype"||!G&&h.has(L.text))continue;const V=(R=n.privateMethods)==null?void 0:R.get(L.text);if(V===!1&&((M=x[g+1])==null?void 0:M.text)==="("&&(J||!f)){const Z=x[g+1],ae=((P=x[g+2])==null?void 0:P.text)===")"?"self":"self, ";_=_.slice(0,Z.end)+ae+_.slice(Z.end)}J&&((j=n.privateFields)!=null&&j.has(L.text)||V!==void 0)&&(_=_.slice(0,J.start)+_.slice(L.start))}}const I=Ke(kr(_,{...t,integerNames:A,stringNames:b}),1,i);if(r.isOperator&&n.receiver){const x=r.name.endsWith("="),g=T.map(({name:V})=>V).join(", "),L=r.name==="[]"||r.name==="[]=",U=x?"_setindex":"_getindex",G=x?"_operatorset":"_operatorget",J=L?`rawset(${n.receiver}, '${U}', function(${g})`:`${n.receiver}:${G}('${x?r.name.slice(0,-1):r.name}', function(${g})`;return Ke([E,J,I,"end)"].filter(Boolean).join(`
`),n.indent,i)}const $=[E,`${y} ${m}(${(C?T:o).map(({name:x})=>x).join(", ")})`,I,"end",C&&f&&r.name==="onInit"?"private.onInit = onInit":"",k?`_G['${k}'] = ${r.name}`:""].filter(Boolean).join(`
`);return Ke($,n.indent,i)},ch=(e,n,t,r,i=e.source.length,a=0)=>{const o=" ".repeat(r.spacing??4),l=[];let s=a;for(const d of n){const f=e.source.slice(s,d.location.start);f.trim()&&l.push(Ke(kr(f,r),t.indent,o));const p=dh(e,d,t,r);p&&l.push(p),s=d.location.end}const c=e.source.slice(s,i);return c.trim()&&l.push(Ke(kr(c,r),t.indent,o)),l.filter(Boolean).join(`
`).trimEnd()},dh=(e,n,t,r)=>{var a;const i=" ".repeat(r.spacing??4);if(n.kind==="function"||n.kind==="method")return Km(n,t,r);if(n.kind==="globals"){const o=kr(`globals
${n.body}
endglobals`,{...r,publicPrefix:t.publicPrefix});return Ke(o,t.indent,i)}if(n.kind==="library"||n.kind==="scope"){const o=oh(n.header),l=`${t.qualifiedPrefix??""}${o.name}`,s=`${l}${Zn(n.header)[0]==="public"?"_":"__"}`,c=o.requirements.map(y=>`${i}Require${y.optional?".optional":""} '${y.name}'`),d=[`OnInit(${n.kind==="library"?`'${o.name}', `:""}function()`,...c],f=`LIBRARY_${o.name}`;n.kind==="library"&&((a=r.referencedLibraryFlags)!=null&&a.has(f))&&d.push(`${i}${f} = true`);const p=ch(e,n.children,{...t,indent:t.indent+1,scopePrefix:`'${l}_'`,moduleScope:l,qualifiedPrefix:s,publicPrefix:`${l}_`},r,n.bodyLocation.end,n.bodyLocation.start),T=n.children.filter(({kind:y})=>["library","scope","module","novjass"].includes(y));let E=n.bodyLocation.start;const k=T.map(({location:y})=>{const m=e.source.slice(E,y.start);return E=y.end,m}).concat(e.source.slice(E,n.bodyLocation.end)).join(`
`);d.push(...uh(k,l).map(y=>i+y));const C=o.initializer?`Require('Init vJass ${n.kind==="library"?"Libraries":"Scopes"}'); ${o.initializer}()`:"";return[Ke(d.join(`
`),t.indent,i),p,Ke(C,t.indent+1,i),Ke("end)",t.indent,i)].filter(y=>y.trim()).join(`
`)}if(n.kind==="struct"||n.kind==="module")return lh(e,n,t,r);if(n.kind==="interface")return Ym(n,t,r);if(n.kind==="novjass"){const o=e.source.slice(n.location.start,n.location.end).split(`
`);return Ke(o.map(l=>"-- "+l.trimEnd()).join(`
`),t.indent,i)}},Jm=e=>{const n=t=>Bm.has(t.kind)?!1:t.children.every(n);return e.children.every(n)},Qm=(e,n={})=>{const t=new Map,r=new Map;function i(a,o,l="",s=""){for(const c of o)if(c.kind==="library"||c.kind==="scope"){const d=l+oh(c.header).name;i(a,c.children,d+(Zn(c.header)[0]==="public"?"_":"__"),d)}else if(c.kind==="module"){const d=Zn(c.header),f=d.indexOf("module"),p=d[f+1],T={program:a,node:c,scope:s};d.slice(0,f).includes("private")?r.set(`${s}:${p}`,T):t.set(p,T)}}for(const a of e)i(a,a.children);return a=>{const o=[...a.diagnostics];return{code:ch(a,a.children,{indent:0,diagnostics:o,resolveModule:(s,c)=>r.get(`${c}:${s}`)??t.get(s)},n),diagnostics:o}}},Wo=e=>{const n=e.trim();if(n.startsWith("//!")||n.startsWith("--!"))return n.slice(3).trim().split(/\s+/u).filter(Boolean)},Xm=e=>e.split(",").map(n=>n.trim()).filter(Boolean),Zm=e=>{if(!e.trim())return[];const n=[],t=ne(e);let r=0,i=0;for(const a of t)a.kind==="other"&&(["(","[","{"].includes(a.text)&&i++,[")","]","}"].includes(a.text)&&i--,!(a.text!==","||i!==0)&&(n.push(e.slice(r,a.start).trim()),r=a.end));return n.push(e.slice(r).trim()),n.map(a=>{const[o,l]=ne(a);if((o==null?void 0:o.kind)!=="string"||l||!a.startsWith('"')||!a.endsWith('"'))return a;let s="";for(let c=1;c<a.length-1;c++)a[c]==="\\"&&(a[c+1]==='"'||a[c+1]==="\\")&&c++,s+=a[c];return s})},qm=(e,n,t)=>(n.forEach((r,i)=>{const a=t[i]??"";e=e.split(`$${r}$`).join(a),e=e.split(`$${r}`).join(a)}),e),ev=e=>{const n=new Map;function t(i,a){const o=i.split(/\r?\n/u),l=[];for(let s=0;s<o.length;s++){const c=Wo(o[s]);if(!c||c[0]!=="textmacro"){l.push(o[s]);continue}const d=c[1];if(!d){a.push(`Textmacro without a name at line ${s+1}`);continue}const f=c.indexOf("takes"),p=f>=0?Xm(c.slice(f+1).join(" ")):[],T=[];let E=!1;for(s++;s<o.length;s++){const k=Wo(o[s]);if((k==null?void 0:k[0])==="endtextmacro"){E=!0;break}T.push(o[s])}E||a.push(`Unclosed textmacro ${d} at line ${s+1}`),n.set(d,{arguments:p,body:T.join(`
`)})}return l}return e.map(i=>{const a=[];return{remaining:t(i,a),diagnostics:a}}).map(({remaining:i,diagnostics:a})=>{let o=i.join(`
`);for(let l=0;l<16;l++){let s=!1;if(o=o.split(/\r?\n/u).map(c=>{const d=Wo(c);if(!d||d[0]!=="runtextmacro")return c;let f=c.trim().slice(3).trim().slice(12).trim();const p=f.startsWith("optional ");p&&(f=f.slice(9).trim());const T=f.search(/[\s(]/u),E=f.slice(0,T>=0?T:f.length),k=c.indexOf("("),C=c.lastIndexOf(")"),y=k>=0&&C>k?c.slice(k+1,C):"";if(!E)return c;const m=n.get(E);if(!m){p||a.push(`Unresolved textmacro ${E}`);const A=c.slice(0,c.length-c.trimStart().length),b=y.trim()?`, ${y.trim()}`:"";return`${A}call vJass.runtextmacro("${E}"${b})`}s=!0;const h=Zm(y),w=c.slice(0,c.length-c.trimStart().length);return qm(m.body,m.arguments,h).split(`
`).map(A=>A.trim()?w+A:A).join(`
`)}).join(`
`),!s)break}return{code:o,diagnostics:a}})},nv=(e,n)=>e.slice(0,n).split(`
`).length,fh=(e,n,t)=>e.split(/\r?\n/u).map((r,i)=>({line:r,lineNumber:nv(t,n)+i})),tv=e=>ne(e).filter(n=>n.kind==="word").map(n=>n.text),rv=new Set(["return","if","elseif","exitwhen","while","for","set","local"]),iv=e=>{var r,i,a;const n=[];let t=!1;for(const[o,l]of e.split(/\r?\n/u).entries()){const s=l.trim();if((s==="//! novjass"||s==="--! novjass")&&(t=!0),(s==="//! endnovjass"||s==="--! endnovjass")&&(t=!1),t)continue;const c=o+1,d=ne(l).filter(T=>T.kind!=="comment"),f=((r=d[0])==null?void 0:r.text)==="debug"?d.slice(1):d,p=(i=f[0])==null?void 0:i.text;p==="call"&&!ja(f.slice(1))?n.push(`JASS 'call' must be followed by a function call at line ${c}`):p&&!rv.has(p)&&ja(f)&&n.push(`JASS function calls must use 'call' at line ${c}`);for(const T of f){if(T.kind!=="string"||!T.text.startsWith("'"))continue;const E=(a=th(T))==null?void 0:a.length;E!==1&&E!==4&&n.push(`JASS character literals must contain exactly 1 or 4 ASCII characters at line ${c}`)}}return n},av=(e,n)=>{var r;const t=[];for(const{line:i,lineNumber:a}of fh(e.body,e.bodyLocation.start,n)){const o=i.trim();if(!o||o.startsWith("//"))continue;const l=ne(o).filter(T=>T.kind!=="comment"),s=((r=l[0])==null?void 0:r.text)==="debug"?l.slice(1):l,d=s.filter(T=>T.kind==="word").map(T=>T.text)[0];if(!d)continue;s.some(T=>T.kind==="operator"&&T.text==="=")&&!new Set(["set","local","if","elseif","while","for","return"]).has(d)&&!["function","method"].includes(d)&&t.push(`JASS assignments must use 'set' at line ${a}`)}return t},ov=e=>{const n=iv(e.source),t=(r,i)=>{if(r.kind==="globals"&&!i)for(const{line:a,lineNumber:o}of fh(r.body,r.bodyLocation.start,e.source)){const l=tv(a.trim());(l[0]==="private"||l[0]==="public")&&n.push(`'${l[0]}' globals are only valid inside a library or scope at line ${o}`)}(r.kind==="function"||r.kind==="method")&&r.body&&n.push(...av(r,e.source)),r.children.forEach(a=>t(a,r))};return e.children.forEach(r=>t(r)),n},sv=(e,n)=>{let t=0,r=!0;const i=()=>{const s=e[t++];if(s==="not"){const c=i();return c===void 0?void 0:!c}if(s==="("){const c=o(!1);return e[t++]!==")"&&(r=!1),c}if(s==="true"||s==="false")return s==="true";if(s!=null&&s.startsWith("LIBRARY_"))return n.has(s.slice(8));(!s||!/^\w+$/u.test(s))&&(r=!1)},a=()=>{const s=i(),c=e[t];if(c!=="=="&&c!=="!=")return s;t++;const d=i();if(!(s===void 0||d===void 0))return c==="=="?s===d:s!==d},o=s=>{let c=s?a():o(!0);const d=s?"and":"or";for(;e[t]===d;){t++;const f=s?a():o(!0);s?c=c===!1||f===!1?!1:c===!0&&f===!0?!0:void 0:c=c===!0||f===!0?!0:c===!1&&f===!1?!1:void 0}return c},l=o(!1);return r&&t===e.length?l:void 0},lv=(e,n)=>{var o;const t=e.split(/\r?\n/u),r=t.map(l=>ne(l).filter(s=>s.kind!=="comment").map(({text:s})=>s)),i=[...t],a=[];for(const[l,s]of r.entries()){const[c,d]=s;if(c==="if"||c==="static"&&d==="if")a.push({start:l,branches:[l],isStatic:c==="static"});else if(c==="else"||c==="elseif")(o=a.at(-1))==null||o.branches.push(l);else if(c==="endif"){const f=a.pop();if(!(f!=null&&f.isStatic))continue;const p=f.branches.map((k,C)=>{const y=r[k];return y[0]==="else"?[]:y.slice(C===0?2:1,-1)});if(!p.some(k=>k.some(C=>C.startsWith("LIBRARY_"))))continue;let T=-1,E=!1;for(const[k,C]of p.entries()){const y=r[f.branches[k]][0]==="else"?!0:sv(C,n);if(y===void 0){E=!0;break}if(y){T=k;break}}if(E){i[f.start]=i[f.start].replace(/^(\s*)static\s+/u,"$1");continue}for(const[k,C]of f.branches.entries()){if(i[C]="",k===T)continue;const y=f.branches[k+1]??l;for(let m=C+1;m<y;m++)t[m].trim()&&(i[m]=t[m].replace(/^(\s*)/u,"$1// "))}i[l]=""}}return i.join(`
`)};var Fa={exports:{}};Fa.exports;(function(e,n){(function(t,r,i){var a=n&&!n.nodeType&&n,o=e&&!e.nodeType&&e,l=a&&o&&typeof mo=="object"&&mo,s=o&&o.exports===a&&a;l&&(l.global===l||l.window===l||l.self===l)&&(t=l),i(a&&o?s?o.exports:a:t[r]={})})(mo,"luaparse",function(t){t.version="0.3.1";var r,i,a,o,l,s=t.defaultOptions={wait:!1,comments:!0,scope:!1,locations:!1,ranges:!1,onCreateNode:null,onCreateScope:null,onDestroyScope:null,onLocalDeclaration:null,luaVersion:"5.1",encodingMode:"none"};function c(u,v){return v=v||0,u<128?String.fromCharCode(u):u<2048?String.fromCharCode(v|192|u>>6,v|128|u&63):u<65536?String.fromCharCode(v|224|u>>12,v|128|u>>6&63,v|128|u&63):u<1114112?String.fromCharCode(v|240|u>>18,v|128|u>>12&63,v|128|u>>6&63,v|128|u&63):null}function d(u,v){for(var D=u.toString(16);D.length<v;)D="0"+D;return D}function f(u){return function(v){var D=u.exec(v);if(!D)return v;M(null,b.invalidCodeUnit,d(D[0].charCodeAt(0),4).toUpperCase())}}var p={"pseudo-latin1":{fixup:f(/[^\x00-\xff]/),encodeByte:function(u){return u===null?"":String.fromCharCode(u)},encodeUTF8:function(u){return c(u)}},"x-user-defined":{fixup:f(/[^\x00-\x7f\uf780-\uf7ff]/),encodeByte:function(u){return u===null?"":u>=128?String.fromCharCode(u|63232):String.fromCharCode(u)},encodeUTF8:function(u){return c(u,63232)}},none:{discardStrings:!0,fixup:function(u){return u},encodeByte:function(u){return""},encodeUTF8:function(u){return""}}},T=1,E=2,k=4,C=8,y=16,m=32,h=64,w=128,A=256;t.tokenTypes={EOF:T,StringLiteral:E,Keyword:k,Identifier:C,NumericLiteral:y,Punctuator:m,BooleanLiteral:h,NilLiteral:w,VarargLiteral:A};var b=t.errors={unexpected:"unexpected %1 '%2' near '%3'",unexpectedEOF:"unexpected symbol near '<eof>'",expected:"'%1' expected near '%2'",expectedToken:"%1 expected near '%2'",unfinishedString:"unfinished string near '%1'",malformedNumber:"malformed number near '%1'",decimalEscapeTooLarge:"decimal escape too large near '%1'",invalidEscape:"invalid escape sequence near '%1'",hexadecimalDigitExpected:"hexadecimal digit expected near '%1'",braceExpected:"missing '%1' near '%2'",tooLargeCodepoint:"UTF-8 value too large near '%1'",unfinishedLongString:"unfinished long string (starting at line %1) near '%2'",unfinishedLongComment:"unfinished long comment (starting at line %1) near '%2'",ambiguousSyntax:"ambiguous syntax (function call x new statement) near '%1'",noLoopToBreak:"no loop to break near '%1'",labelAlreadyDefined:"label '%1' already defined on line %2",labelNotVisible:"no visible label '%1' for <goto>",gotoJumpInLocalScope:"<goto %1> jumps into the scope of local '%2'",cannotUseVararg:"cannot use '...' outside a vararg function near '%1'",invalidCodeUnit:"code unit U+%1 is not allowed in the current encoding mode"},_=t.ast={labelStatement:function(u){return{type:"LabelStatement",label:u}},breakStatement:function(){return{type:"BreakStatement"}},gotoStatement:function(u){return{type:"GotoStatement",label:u}},returnStatement:function(u){return{type:"ReturnStatement",arguments:u}},ifStatement:function(u){return{type:"IfStatement",clauses:u}},ifClause:function(u,v){return{type:"IfClause",condition:u,body:v}},elseifClause:function(u,v){return{type:"ElseifClause",condition:u,body:v}},elseClause:function(u){return{type:"ElseClause",body:u}},whileStatement:function(u,v){return{type:"WhileStatement",condition:u,body:v}},doStatement:function(u){return{type:"DoStatement",body:u}},repeatStatement:function(u,v){return{type:"RepeatStatement",condition:u,body:v}},localStatement:function(u,v){return{type:"LocalStatement",variables:u,init:v}},assignmentStatement:function(u,v){return{type:"AssignmentStatement",variables:u,init:v}},callStatement:function(u){return{type:"CallStatement",expression:u}},functionStatement:function(u,v,D,O){return{type:"FunctionDeclaration",identifier:u,isLocal:D,parameters:v,body:O}},forNumericStatement:function(u,v,D,O,B){return{type:"ForNumericStatement",variable:u,start:v,end:D,step:O,body:B}},forGenericStatement:function(u,v,D){return{type:"ForGenericStatement",variables:u,iterators:v,body:D}},chunk:function(u){return{type:"Chunk",body:u}},identifier:function(u){return{type:"Identifier",name:u}},literal:function(u,v,D){return u=u===E?"StringLiteral":u===y?"NumericLiteral":u===h?"BooleanLiteral":u===w?"NilLiteral":"VarargLiteral",{type:u,value:v,raw:D}},tableKey:function(u,v){return{type:"TableKey",key:u,value:v}},tableKeyString:function(u,v){return{type:"TableKeyString",key:u,value:v}},tableValue:function(u){return{type:"TableValue",value:u}},tableConstructorExpression:function(u){return{type:"TableConstructorExpression",fields:u}},binaryExpression:function(u,v,D){var O=u==="and"||u==="or"?"LogicalExpression":"BinaryExpression";return{type:O,operator:u,left:v,right:D}},unaryExpression:function(u,v){return{type:"UnaryExpression",operator:u,argument:v}},memberExpression:function(u,v,D){return{type:"MemberExpression",indexer:v,identifier:D,base:u}},indexExpression:function(u,v){return{type:"IndexExpression",base:u,index:v}},callExpression:function(u,v){return{type:"CallExpression",base:u,arguments:v}},tableCallExpression:function(u,v){return{type:"TableCallExpression",base:u,arguments:v}},stringCallExpression:function(u,v){return{type:"StringCallExpression",base:u,argument:v}},comment:function(u,v){return{type:"Comment",value:u,raw:v}}};function I(u){if(Me){var v=an.pop();v.complete(),v.bless(u)}return i.onCreateNode&&i.onCreateNode(u),u}var $=Array.prototype.slice,N=function(u,v){for(var D=0,O=u.length;D<O;++D)if(u[D]===v)return D;return-1};Array.prototype.indexOf&&(N=function(u,v){return u.indexOf(v)});function Q(u,v,D){for(var O=0,B=u.length;O<B;++O)if(u[O][v]===D)return O;return-1}function H(u){var v=$.call(arguments,1);return u=u.replace(/%(\d)/g,function(D,O){return""+v[O-1]||""}),u}var X=function(u){for(var v=$.call(arguments,1),D,O,B=0,se=v.length;B<se;++B){D=v[B];for(O in D)Object.prototype.hasOwnProperty.call(D,O)&&(u[O]=D[O])}return u};Object.assign&&(X=Object.assign),t.SyntaxError=SyntaxError;function R(u){return Object.create?Object.create(u,{line:{writable:!0,value:u.line},index:{writable:!0,value:u.index},column:{writable:!0,value:u.column}}):u}function M(u){var v=H.apply(null,$.call(arguments,1)),D,O;throw u===null||typeof u.line>"u"?(O=g-ae+1,D=R(new SyntaxError(H("[%1:%2] %3",Z,O,v))),D.index=g,D.line=Z,D.column=O):(O=u.range[0]-u.lineStart,D=R(new SyntaxError(H("[%1:%2] %3",u.line,O,v))),D.line=u.line,D.index=u.range[0],D.column=O),D}function P(u){var v=r.slice(u.range[0],u.range[1]);return v||u.value}function j(u,v){M(v,b.expectedToken,u,P(v))}function x(u){var v=P(G);if(typeof u.type<"u"){var D;switch(u.type){case E:D="string";break;case k:D="keyword";break;case C:D="identifier";break;case y:D="number";break;case m:D="symbol";break;case h:D="boolean";break;case w:return M(u,b.unexpected,"symbol","nil",v);case T:return M(u,b.unexpectedEOF)}return M(u,b.unexpected,D,P(u),v)}return M(u,b.unexpected,"symbol",u,v)}var g,L,U,G,J,V,Z,ae;t.lex=we;function we(){for(q();r.charCodeAt(g)===45&&r.charCodeAt(g+1)===45;)lo(),q();if(g>=a)return{type:T,value:"<eof>",line:Z,lineStart:ae,range:[g,g]};var u=r.charCodeAt(g),v=r.charCodeAt(g+1);if(V=g,Nh(u))return ie();switch(u){case 39:case 34:return K();case 48:case 49:case 50:case 51:case 52:case 53:case 54:case 55:case 56:case 57:return te();case 46:return et(v)?te():v===46?r.charCodeAt(g+2)===46?de():re(".."):re(".");case 61:return re(v===61?"==":"=");case 62:return o.bitwiseOperators&&v===62?re(">>"):re(v===61?">=":">");case 60:return o.bitwiseOperators&&v===60?re("<<"):re(v===61?"<=":"<");case 126:if(v===61)return re("~=");if(!o.bitwiseOperators)break;return re("~");case 58:return o.labels&&v===58?re("::"):re(":");case 91:return v===91||v===61?ee():re("[");case 47:return o.integerDivision&&v===47?re("//"):re("/");case 38:case 124:if(!o.bitwiseOperators)break;case 42:case 94:case 37:case 44:case 123:case 125:case 93:case 40:case 41:case 59:case 35:case 45:case 43:return re(r.charAt(g))}return x(r.charAt(g))}function W(){var u=r.charCodeAt(g),v=r.charCodeAt(g+1);return Dr(u)?(u===10&&v===13&&++g,u===13&&v===10&&++g,++Z,ae=++g,!0):!1}function q(){for(;g<a;){var u=r.charCodeAt(g);if(Rh(u))++g;else if(!W())break}}function ie(){for(var u,v;Ph(r.charCodeAt(++g)););return u=l.fixup(r.slice(V,g)),Mh(u)?v=k:u==="true"||u==="false"?(v=h,u=u==="true"):u==="nil"?(v=w,u=null):v=C,{type:v,value:u,line:Z,lineStart:ae,range:[V,g]}}function re(u){return g+=u.length,{type:m,value:u,line:Z,lineStart:ae,range:[V,g]}}function de(){return g+=3,{type:A,value:"...",line:Z,lineStart:ae,range:[V,g]}}function K(){for(var u=r.charCodeAt(g++),v=Z,D=ae,O=g,B=l.discardStrings?null:"",se;se=r.charCodeAt(g++),u!==se;)if((g>a||Dr(se))&&(B+=r.slice(O,g-1),M(null,b.unfinishedString,r.slice(V,g-1))),se===92){if(!l.discardStrings){var ue=r.slice(O,g-1);B+=l.fixup(ue)}var Le=Ar();l.discardStrings||(B+=Le),O=g}return l.discardStrings||(B+=l.encodeByte(null),B+=l.fixup(r.slice(O,g-1))),{type:E,value:B,line:v,lineStart:D,lastLine:Z,lastLineStart:ae,range:[V,g]}}function ee(){var u=Z,v=ae,D=nu(!1);return D===!1&&M(L,b.expected,"[",P(L)),{type:E,value:l.discardStrings?null:l.fixup(D),line:u,lineStart:v,lastLine:Z,lastLineStart:ae,range:[V,g]}}function te(){var u=r.charAt(g),v=r.charAt(g+1),D=u==="0"&&"xX".indexOf(v||null)>=0?Pe():jn(),O=he(),B=ge();return B&&(O||D.hasFractionPart)&&M(null,b.malformedNumber,r.slice(V,g)),{type:y,value:D.value,line:Z,lineStart:ae,range:[V,g]}}function he(){if(o.imaginaryNumbers)return"iI".indexOf(r.charAt(g)||null)>=0?(++g,!0):!1}function ge(){if(o.integerSuffixes){if("uU".indexOf(r.charAt(g)||null)>=0)if(++g,"lL".indexOf(r.charAt(g)||null)>=0){if(++g,"lL".indexOf(r.charAt(g)||null)>=0)return++g,"ULL";M(null,b.malformedNumber,r.slice(V,g))}else M(null,b.malformedNumber,r.slice(V,g));else if("lL".indexOf(r.charAt(g)||null)>=0){if(++g,"lL".indexOf(r.charAt(g)||null)>=0)return++g,"LL";M(null,b.malformedNumber,r.slice(V,g))}}}function Pe(){var u=0,v=1,D=1,O,B,se,ue;for(ue=g+=2,bt(r.charCodeAt(g))||M(null,b.malformedNumber,r.slice(V,g));bt(r.charCodeAt(g));)++g;O=parseInt(r.slice(ue,g),16);var Le=!1;if(r.charAt(g)==="."){for(Le=!0,B=++g;bt(r.charCodeAt(g));)++g;u=r.slice(B,g),u=B===g?0:parseInt(u,16)/Math.pow(16,g-B)}var Mi=!1;if("pP".indexOf(r.charAt(g)||null)>=0){for(Mi=!0,++g,"+-".indexOf(r.charAt(g)||null)>=0&&(D=r.charAt(g++)==="+"?1:-1),se=g,et(r.charCodeAt(g))||M(null,b.malformedNumber,r.slice(V,g));et(r.charCodeAt(g));)++g;v=r.slice(se,g),v=Math.pow(2,v*D)}return{value:(O+u)*v,hasFractionPart:Le||Mi}}function jn(){for(;et(r.charCodeAt(g));)++g;var u=!1;if(r.charAt(g)===".")for(u=!0,++g;et(r.charCodeAt(g));)++g;var v=!1;if("eE".indexOf(r.charAt(g)||null)>=0)for(v=!0,++g,"+-".indexOf(r.charAt(g)||null)>=0&&++g,et(r.charCodeAt(g))||M(null,b.malformedNumber,r.slice(V,g));et(r.charCodeAt(g));)++g;return{value:parseFloat(r.slice(V,g)),hasFractionPart:u||v}}function Un(){var u=g++;for(r.charAt(g++)!=="{"&&M(null,b.braceExpected,"{","\\"+r.slice(u,g)),bt(r.charCodeAt(g))||M(null,b.hexadecimalDigitExpected,"\\"+r.slice(u,g));r.charCodeAt(g)===48;)++g;for(var v=g;bt(r.charCodeAt(g));)++g,g-v>6&&M(null,b.tooLargeCodepoint,"\\"+r.slice(u,g));var D=r.charAt(g++);D!=="}"&&(D==='"'||D==="'"?M(null,b.braceExpected,"}","\\"+r.slice(u,g--)):M(null,b.hexadecimalDigitExpected,"\\"+r.slice(u,g)));var O=parseInt(r.slice(v,g-1)||"0",16),B="\\"+r.slice(u,g);return O>1114111&&M(null,b.tooLargeCodepoint,B),l.encodeUTF8(O,B)}function Ar(){var u=g;switch(r.charAt(g)){case"a":return++g,"\x07";case"n":return++g,`
`;case"r":return++g,"\r";case"t":return++g,"	";case"v":return++g,"\v";case"b":return++g,"\b";case"f":return++g,"\f";case"\r":case`
`:return W(),`
`;case"0":case"1":case"2":case"3":case"4":case"5":case"6":case"7":case"8":case"9":for(;et(r.charCodeAt(g))&&g-u<3;)++g;var v=r.slice(u,g),D=parseInt(v,10);return D>255&&M(null,b.decimalEscapeTooLarge,"\\"+D),l.encodeByte(D,"\\"+v);case"z":if(o.skipWhitespaceEscape)return++g,q(),"";break;case"x":if(o.hexEscapes){if(bt(r.charCodeAt(g+1))&&bt(r.charCodeAt(g+2)))return g+=3,l.encodeByte(parseInt(r.slice(u+1,g),16),"\\"+r.slice(u,g));M(null,b.hexadecimalDigitExpected,"\\"+r.slice(u,g+2))}break;case"u":if(o.unicodeEscapes)return Un();break;case"\\":case'"':case"'":return r.charAt(g++)}return o.strictEscapes&&M(null,b.invalidEscape,"\\"+r.slice(u,g+1)),r.charAt(g++)}function lo(){V=g,g+=2;var u=r.charAt(g),v="",D=!1,O=g,B=ae,se=Z;if(u==="["&&(v=nu(!0),v===!1?v=u:D=!0),!D){for(;g<a&&!Dr(r.charCodeAt(g));)++g;i.comments&&(v=r.slice(O,g))}if(i.comments){var ue=_.comment(v,r.slice(V,g));i.locations&&(ue.loc={start:{line:se,column:V-B},end:{line:Z,column:g-ae}}),i.ranges&&(ue.range=[V,g]),i.onCreateNode&&i.onCreateNode(ue),J.push(ue)}}function nu(u){var v=0,D="",O=!1,B,se,ue=Z;for(++g;r.charAt(g+v)==="=";)++v;if(r.charAt(g+v)!=="[")return!1;for(g+=v+1,Dr(r.charCodeAt(g))&&W(),se=g;g<a;){for(;Dr(r.charCodeAt(g));)W();if(B=r.charAt(g++),B==="]"){O=!0;for(var Le=0;Le<v;++Le)r.charAt(g+Le)!=="="&&(O=!1);r.charAt(g+v)!=="]"&&(O=!1)}if(O)return D+=r.slice(se,g-1),g+=v+1,D}M(null,u?b.unfinishedLongComment:b.unfinishedLongString,ue,"<eof>")}function fe(){U=L,L=G,G=we()}function Ee(u){return u===L.value?(fe(),!0):!1}function me(u){u===L.value?fe():M(L,b.expected,u,P(L))}function Rh(u){return u===9||u===32||u===11||u===12}function Dr(u){return u===10||u===13}function et(u){return u>=48&&u<=57}function bt(u){return u>=48&&u<=57||u>=97&&u<=102||u>=65&&u<=70}function Nh(u){return!!(u>=65&&u<=90||u>=97&&u<=122||u===95||o.extendedIdentifiers&&u>=128)}function Ph(u){return!!(u>=65&&u<=90||u>=97&&u<=122||u===95||u>=48&&u<=57||o.extendedIdentifiers&&u>=128)}function Mh(u){switch(u.length){case 2:return u==="do"||u==="if"||u==="in"||u==="or";case 3:return u==="and"||u==="end"||u==="for"||u==="not";case 4:return u==="else"||u==="then"?!0:o.labels&&!o.contextualGoto?u==="goto":!1;case 5:return u==="break"||u==="local"||u==="until"||u==="while";case 6:return u==="elseif"||u==="repeat"||u==="return";case 8:return u==="function"}return!1}function Oh(u){return m===u.type?"#-~".indexOf(u.value)>=0:k===u.type?u.value==="not":!1}function jh(u){if(T===u.type)return!0;if(k!==u.type)return!1;switch(u.value){case"else":case"elseif":case"end":case"until":return!0;default:return!1}}var At,Vt,Ri;function _n(){var u=At[Vt++].slice();At.push(u),i.onCreateScope&&i.onCreateScope()}function In(){At.pop(),--Vt,i.onDestroyScope&&i.onDestroyScope()}function uo(u){i.onLocalDeclaration&&i.onLocalDeclaration(u),N(At[Vt],u)===-1&&At[Vt].push(u)}function Ir(u){uo(u.name),Lr(u,!0)}function Lr(u,v){!v&&Q(Ri,"name",u.name)===-1&&Ri.push(u),u.isLocal=v}function co(u){return N(At[Vt],u)!==-1}var an=[],Me;function zn(){return new Ni(L)}function Ni(u){i.locations&&(this.loc={start:{line:u.line,column:u.range[0]-u.lineStart},end:{line:0,column:0}}),i.ranges&&(this.range=[u.range[0],0])}Ni.prototype.complete=function(){i.locations&&(this.loc.end.line=U.lastLine||U.line,this.loc.end.column=U.range[1]-(U.lastLineStart||U.lineStart)),i.ranges&&(this.range[1]=U.range[1])},Ni.prototype.bless=function(u){if(this.loc){var v=this.loc;u.loc={start:{line:v.start.line,column:v.start.column},end:{line:v.end.line,column:v.end.column}}}this.range&&(u.range=[this.range[0],this.range[1]])};function Wt(){Me&&an.push(zn())}function Ze(u){Me&&an.push(u)}function Fn(){this.scopes=[],this.pendingGotos=[]}Fn.prototype.isInLoop=function(){for(var u=this.scopes.length;u-- >0;)if(this.scopes[u].isLoop)return!0;return!1},Fn.prototype.pushScope=function(u){var v={labels:{},locals:[],deferredGotos:[],isLoop:!!u};this.scopes.push(v)},Fn.prototype.popScope=function(){for(var u=0;u<this.pendingGotos.length;++u){var v=this.pendingGotos[u];v.maxDepth>=this.scopes.length&&--v.maxDepth<=0&&M(v.token,b.labelNotVisible,v.target)}this.scopes.pop()},Fn.prototype.addGoto=function(u,v){for(var D=[],O=0;O<this.scopes.length;++O){var B=this.scopes[O];if(D.push(B.locals.length),Object.prototype.hasOwnProperty.call(B.labels,u))return}this.pendingGotos.push({maxDepth:this.scopes.length,target:u,token:v,localCounts:D})},Fn.prototype.addLabel=function(u,v){var D=this.currentScope();if(Object.prototype.hasOwnProperty.call(D.labels,u))M(v,b.labelAlreadyDefined,u,D.labels[u].line);else{for(var O=[],B=0;B<this.pendingGotos.length;++B){var se=this.pendingGotos[B];if(se.maxDepth>=this.scopes.length&&se.target===u){se.localCounts[this.scopes.length-1]<D.locals.length&&D.deferredGotos.push(se);continue}O.push(se)}this.pendingGotos=O}D.labels[u]={localCount:D.locals.length,line:v.line}},Fn.prototype.addLocal=function(u,v){this.currentScope().locals.push({name:u,token:v})},Fn.prototype.currentScope=function(){return this.scopes[this.scopes.length-1]},Fn.prototype.raiseDeferredErrors=function(){for(var u=this.currentScope(),v=u.deferredGotos,D=0;D<v.length;++D){var O=v[D];M(O.token,b.gotoJumpInLocalScope,O.target,u.locals[O.localCounts[this.scopes.length-1]].name)}};function nt(){this.level=0,this.loopLevels=[]}nt.prototype.isInLoop=function(){return!!this.loopLevels.length},nt.prototype.pushScope=function(u){++this.level,u&&this.loopLevels.push(this.level)},nt.prototype.popScope=function(){var u=this.loopLevels,v=u.length;v&&u[v-1]===this.level&&u.pop(),--this.level},nt.prototype.addGoto=nt.prototype.addLabel=function(){throw new Error("This should never happen")},nt.prototype.addLocal=nt.prototype.raiseDeferredErrors=function(){};function tu(){return o.labels?new Fn:new nt}function Uh(){fe(),Wt(),i.scope&&_n();var u=tu();u.allowVararg=!0,u.pushScope();var v=Ln(u);return u.popScope(),i.scope&&In(),T!==L.type&&x(L),Me&&!v.length&&(U=L),I(_.chunk(v))}function Ln(u){for(var v=[],D;!jh(L);){if(L.value==="return"||!o.relaxedBreak&&L.value==="break"){v.push(ru(u));break}D=ru(u),Ee(";"),D&&v.push(D)}return v}function ru(u){if(Wt(),m===L.type&&Ee("::"))return zh(u);if(o.emptyStatement&&Ee(";")){Me&&an.pop();return}if(u.raiseDeferredErrors(),k===L.type)switch(L.value){case"local":return fe(),Yh(u);case"if":return fe(),Vh(u);case"return":return fe(),Hh(u);case"function":fe();var v=Jh();return fo(v);case"while":return fe(),$h(u);case"for":return fe(),Wh(u);case"repeat":return fe(),Bh(u);case"break":return fe(),u.isInLoop()||M(L,b.noLoopToBreak,L.value),Fh();case"do":return fe(),Gh(u);case"goto":return fe(),iu(u)}return o.contextualGoto&&L.type===C&&L.value==="goto"&&G.type===C&&G.value!=="goto"?(fe(),iu(u)):(Me&&an.pop(),Kh(u))}function zh(u){var v=L,D=We();return i.scope&&(uo("::"+v.value+"::"),Lr(D,!0)),me("::"),u.addLabel(v.value,v),I(_.labelStatement(D))}function Fh(){return I(_.breakStatement())}function iu(u){var v=L.value,D=U,O=We();return u.addGoto(v,D),I(_.gotoStatement(O))}function Gh(u){i.scope&&_n(),u.pushScope();var v=Ln(u);return u.popScope(),i.scope&&In(),me("end"),I(_.doStatement(v))}function $h(u){var v=Ie(u);me("do"),i.scope&&_n(),u.pushScope(!0);var D=Ln(u);return u.popScope(),i.scope&&In(),me("end"),I(_.whileStatement(v,D))}function Bh(u){i.scope&&_n(),u.pushScope(!0);var v=Ln(u);me("until"),u.raiseDeferredErrors();var D=Ie(u);return u.popScope(),i.scope&&In(),I(_.repeatStatement(D,v))}function Hh(u){var v=[];if(L.value!=="end"){var D=Pi(u);for(D!=null&&v.push(D);Ee(",");)D=Ie(u),v.push(D);Ee(";")}return I(_.returnStatement(v))}function Vh(u){var v=[],D,O,B;for(Me&&(B=an[an.length-1],an.push(B)),D=Ie(u),me("then"),i.scope&&_n(),u.pushScope(),O=Ln(u),u.popScope(),i.scope&&In(),v.push(I(_.ifClause(D,O))),Me&&(B=zn());Ee("elseif");)Ze(B),D=Ie(u),me("then"),i.scope&&_n(),u.pushScope(),O=Ln(u),u.popScope(),i.scope&&In(),v.push(I(_.elseifClause(D,O))),Me&&(B=zn());return Ee("else")&&(Me&&(B=new Ni(U),an.push(B)),i.scope&&_n(),u.pushScope(),O=Ln(u),u.popScope(),i.scope&&In(),v.push(I(_.elseClause(O)))),me("end"),I(_.ifStatement(v))}function Wh(u){var v=We(),D;if(i.scope&&(_n(),Ir(v)),Ee("=")){var O=Ie(u);me(",");var B=Ie(u),se=Ee(",")?Ie(u):null;return me("do"),u.pushScope(!0),D=Ln(u),u.popScope(),me("end"),i.scope&&In(),I(_.forNumericStatement(v,O,B,se,D))}else{for(var ue=[v];Ee(",");)v=We(),i.scope&&Ir(v),ue.push(v);me("in");var Le=[];do{var Mi=Ie(u);Le.push(Mi)}while(Ee(","));return me("do"),u.pushScope(!0),D=Ln(u),u.popScope(),me("end"),i.scope&&In(),I(_.forGenericStatement(ue,Le,D))}}function Yh(u){var v,D=U;if(C===L.type){var O=[],B=[];do v=We(),O.push(v),u.addLocal(v.name,D);while(Ee(","));if(Ee("="))do{var se=Ie(u);B.push(se)}while(Ee(","));if(i.scope)for(var ue=0,Le=O.length;ue<Le;++ue)Ir(O[ue]);return I(_.localStatement(O,B))}if(Ee("function"))return v=We(),u.addLocal(v.name,D),i.scope&&(Ir(v),_n()),fo(v,!0);j("<name>",L)}function Kh(u){var v,D,O,B,se,ue=[];Me&&(D=zn());do{if(Me&&(v=zn()),C===L.type)se=L.value,B=We(),i.scope&&Lr(B,co(se)),O=!0;else if(L.value==="(")fe(),B=Ie(u),me(")"),O=!1;else return x(L);e:for(;;){switch(E===L.type?'"':L.value){case".":case"[":O=!0;break;case":":case"(":case"{":case'"':O=null;break;default:break e}B=ou(B,v,u)}if(ue.push(B),L.value!==",")break;if(!O)return x(L);fe()}while(!0);if(ue.length===1&&O===null)return Ze(v),I(_.callStatement(ue[0]));if(!O)return x(L);me("=");var Le=[];do Le.push(Ie(u));while(Ee(","));return Ze(D),I(_.assignmentStatement(ue,Le))}function We(){Wt();var u=L.value;return C!==L.type&&j("<name>",L),fe(),I(_.identifier(u))}function fo(u,v){var D=tu();D.pushScope();var O=[];if(me("("),!Ee(")"))for(;;){if(C===L.type){var B=We();if(i.scope&&Ir(B),O.push(B),Ee(","))continue}else A===L.type?(D.allowVararg=!0,O.push(go(D))):j("<name> or '...'",L);me(")");break}var se=Ln(D);return D.popScope(),me("end"),i.scope&&In(),v=v||!1,I(_.functionStatement(u,O,v,se))}function Jh(){var u,v,D;for(Me&&(D=zn()),u=We(),i.scope&&(Lr(u,co(u.name)),_n());Ee(".");)Ze(D),v=We(),u=I(_.memberExpression(u,".",v));return Ee(":")&&(Ze(D),v=We(),u=I(_.memberExpression(u,":",v)),i.scope&&uo("self")),u}function au(u){for(var v=[],D,O;;){if(Wt(),m===L.type&&Ee("["))D=Ie(u),me("]"),me("="),O=Ie(u),v.push(I(_.tableKey(D,O)));else if(C===L.type)G.value==="="?(D=We(),fe(),O=Ie(u),v.push(I(_.tableKeyString(D,O)))):(O=Ie(u),v.push(I(_.tableValue(O))));else{if((O=Pi(u))==null){an.pop();break}v.push(I(_.tableValue(O)))}if(",;".indexOf(L.value)>=0){fe();continue}break}return me("}"),I(_.tableConstructorExpression(v))}function Pi(u){var v=ho(0,u);return v}function Ie(u){var v=Pi(u);if(v==null)j("<expression>",L);else return v}function Qh(u){var v=u.charCodeAt(0),D=u.length;if(D===1)switch(v){case 94:return 12;case 42:case 47:case 37:return 10;case 43:case 45:return 9;case 38:return 6;case 126:return 5;case 124:return 4;case 60:case 62:return 3}else if(D===2)switch(v){case 47:return 10;case 46:return 8;case 60:case 62:return u==="<<"||u===">>"?7:3;case 61:case 126:return 3;case 111:return 1}else if(v===97&&u==="and")return 2;return 0}function ho(u,v){var D=L.value,O,B;if(Me&&(B=zn()),Oh(L)){Wt(),fe();var se=ho(10,v);se==null&&j("<expression>",L),O=I(_.unaryExpression(D,se))}if(O==null&&(O=go(v),O==null&&(O=Xh(v))),O==null)return null;for(var ue;D=L.value,ue=m===L.type||k===L.type?Qh(D):0,!(ue===0||ue<=u);){(D==="^"||D==="..")&&--ue,fe();var Le=ho(ue,v);Le==null&&j("<expression>",L),Me&&an.push(B),O=I(_.binaryExpression(D,O,Le))}return O}function ou(u,v,D){var O,B;if(m===L.type)switch(L.value){case"[":return Ze(v),fe(),O=Ie(D),me("]"),I(_.indexExpression(u,O));case".":return Ze(v),fe(),B=We(),I(_.memberExpression(u,".",B));case":":return Ze(v),fe(),B=We(),u=I(_.memberExpression(u,":",B)),Ze(v),po(u,D);case"(":case"{":return Ze(v),po(u,D)}else if(E===L.type)return Ze(v),po(u,D);return null}function Xh(u){var v,D,O;if(Me&&(O=zn()),C===L.type)D=L.value,v=We(),i.scope&&Lr(v,co(D));else if(Ee("("))v=Ie(u),me(")");else return null;for(;;){var B=ou(v,O,u);if(B===null)break;v=B}return v}function po(u,v){if(m===L.type)switch(L.value){case"(":o.emptyStatement||L.line!==U.line&&M(null,b.ambiguousSyntax,L.value),fe();var D=[],O=Pi(v);for(O!=null&&D.push(O);Ee(",");)O=Ie(v),D.push(O);return me(")"),I(_.callExpression(u,D));case"{":Wt(),fe();var B=au(v);return I(_.tableCallExpression(u,B))}else if(E===L.type)return I(_.stringCallExpression(u,go(v)));j("function arguments",L)}function go(u){var v=E|y|h|w|A,D=L.value,O=L.type,B;if(Me&&(B=zn()),O===A&&!u.allowVararg&&M(L,b.cannotUseVararg,L.value),O&v){Ze(B);var se=r.slice(L.range[0],L.range[1]);return fe(),I(_.literal(O,D,se))}else{if(k===O&&D==="function")return Ze(B),fe(),i.scope&&_n(),fo(null);if(Ee("{"))return Ze(B),au(u)}}t.parse=Zh;var su={"5.1":{},"5.2":{labels:!0,emptyStatement:!0,hexEscapes:!0,skipWhitespaceEscape:!0,strictEscapes:!0,relaxedBreak:!0},"5.3":{labels:!0,emptyStatement:!0,hexEscapes:!0,skipWhitespaceEscape:!0,strictEscapes:!0,unicodeEscapes:!0,bitwiseOperators:!0,integerDivision:!0,relaxedBreak:!0},LuaJIT:{labels:!0,contextualGoto:!0,hexEscapes:!0,skipWhitespaceEscape:!0,strictEscapes:!0,unicodeEscapes:!0,imaginaryNumbers:!0,integerSuffixes:!0}};function Zh(u,v){if(typeof v>"u"&&typeof u=="object"&&(v=u,u=void 0),v||(v={}),r=u||"",i=X({},s,v),g=0,Z=1,ae=0,a=r.length,At=[[]],Vt=0,Ri=[],an=[],!Object.prototype.hasOwnProperty.call(su,i.luaVersion))throw new Error(H("Lua version '%1' not supported",i.luaVersion));if(o=X({},su[i.luaVersion]),i.extendedIdentifiers!==void 0&&(o.extendedIdentifiers=!!i.extendedIdentifiers),!Object.prototype.hasOwnProperty.call(p,i.encodingMode))throw new Error(H("Encoding mode '%1' not supported",i.encodingMode));return l=p[i.encodingMode],i.comments&&(J=[]),i.wait?t:uu()}t.write=lu;function lu(u){return r+=String(u),a=r.length,t}t.end=uu;function uu(u){typeof u<"u"&&lu(u),r&&r.substr(0,2)==="#!"&&(r=r.replace(/^.*/,function(D){return D.replace(/./g," ")})),a=r.length,Me=i.locations||i.ranges,G=we();var v=Uh();if(i.comments&&(v.comments=J),i.scope&&(v.globals=Ri),an.length>0)throw new Error("Location tracking failed. This is most likely a bug in luaparse");return v}})})(Fa,Fa.exports);var uv=Fa.exports;const hh=Fc(uv),bc=e=>{try{return hh.parse(e,{luaVersion:"5.3"}),[]}catch(n){const t=n;return[`Lua syntax error at line ${t.line??1}: ${t.message??"unexpected token"}`]}},ph=(e,n={},t=[])=>{const r=ev([...e,...t]).map(d=>{const f=Ql(d.code);return{code:Jl(f.code),diagnostics:[...d.diagnostics,...f.diagnostics]}}),i=new Set,a=r.map(({code:d})=>za(d));for(const d of a)for(const f of d.children){if(f.kind!=="library")continue;const p=ne(f.header).filter(k=>k.kind!=="comment"),T=p.findIndex(({text:k})=>k==="library"),E=p[T+1];(E==null?void 0:E.kind)==="word"&&i.add(E.text)}const o=r.map(({code:d})=>lv(d,i)),l=new Set(o.flatMap(d=>ne(d).filter(({kind:f,text:p})=>f==="word"&&p.startsWith("LIBRARY_")).map(({text:f})=>f))),s=o.map((d,f)=>d===r[f].code?a[f]:za(d)),c=Qm(s,{...n,referencedLibraryFlags:l});return e.map((d,f)=>{const p=s[f],T=p.source;if(p.diagnostics.unshift(...r[f].diagnostics),p.diagnostics.push(...ov(p)),!Jm(p)&&p.diagnostics.length===0&&p.diagnostics.push("Unsupported source construct; conversion was not applied."),p.diagnostics.length)return{code:d,processor:"unsupported",diagnostics:p.diagnostics,fatalDiagnostics:p.diagnostics};if(p.children.some(({kind:C})=>["library","scope","globals","function","method","struct","module","interface","novjass"].includes(C))){const C=c(p);if(C.diagnostics.length>p.diagnostics.length)return{code:d,processor:"unsupported",diagnostics:C.diagnostics,fatalDiagnostics:C.diagnostics};const y=bc(C.code);return{code:C.code,processor:"ast",diagnostics:[...C.diagnostics,...y],fatalDiagnostics:y}}if(!$m(T)){const C=["Unsupported source construct; conversion was not applied."];return{code:d,processor:"unsupported",diagnostics:C,fatalDiagnostics:C}}const E=kr(T,n),k=bc(E);return{code:E,processor:"line",diagnostics:k,fatalDiagnostics:k}})},cv=(e,n={},t=[])=>ph([e],n,t)[0],gh="--Conversion by vJass2Lua",Wr=e=>e.trimEnd().split(`
`).at(-1)===gh,dv=(e,{spacing:n,config:t},r=[])=>ph(e,{spacing:n,useAlias:t.useAlias,commentDebug:t.commentDebug,deleteNatives:t.deleteNatives,avoidRepeatUntil:t.avoidRepeatUntil},r).map(i=>{var a;return(a=i.fatalDiagnostics)!=null&&a.length?i:{...i,code:fv(i.code,t)}}),fv=(e,n)=>{let t=e;return(n.deleteComments||n.includeEmmy===!1)&&(t=ne(t,"lua").filter(r=>r.kind!=="comment"?!1:r.text.startsWith("---@")?n.includeEmmy===!1:n.deleteComments).reduceRight((r,{start:i,end:a})=>{for(;r[i-1]===" "||r[i-1]==="	";)i--;return r.slice(0,i)+r.slice(a)},t)),n.shouldDeleteLineBreaks&&(t=t.split(`
`).filter(r=>r.trim()).join(`
`)),t+=`
`+gh,t},Ks=e=>[...new Set((e??[]).flatMap(n=>[...n.matchAll(/line\s+(\d+)/gi)].map(t=>Number(t[1]))))],hv=(e,n)=>(e==null?void 0:e.replace(/\r\n?/gu,`
`))===n.replace(/\r\n?/gu,`
`),pv=()=>{const[e,n]=z.useState(4),[t,r]=z.useState(xm),[i,a]=z.useState(""),[o,l]=z.useState("jass"),[s,c]=z.useState([{id:"tab-1",name:"Untitled 1",source:"",language:"jass"}]),[d,f]=z.useState("tab-1"),[p,T]=z.useState(),[E,k]=z.useState("automatic"),C=z.useRef(d);C.current=d;const y=z.useRef(2),m=z.useRef(1),h=z.useRef(new Map),w=(W,q)=>{const ie=h.current.get(W);if(ie)return ie;const re=q??`${W}-auto-lua-${m.current++}`;return h.current.set(W,re),re},A=W=>h.current.get(W),b=W=>h.current.delete(W),_=W=>{a(W);const q=Wr(W),ie=q?void 0:Ys(W);c(re=>re.map(de=>de.id===C.current?de.source===W?de:{...de,source:W,conversionErrors:void 0,name:de.customName?de.name:ie??(q?de.name:`Untitled ${de.id.slice(4)}`)}:de))},I=W=>{l(W),c(q=>q.map(ie=>ie.id===C.current?{...ie,language:W}:ie))},$=W=>{var re;const q=s.find(de=>de.id===W);if(!q)return;if(q.language==="lua"){T(W);return}f(W),a(q.source),l(q.language);const ie=s.find(de=>de.sourceTabId===q.id&&de.name===q.name);g(q.language==="jass"&&!!q.source.trim()&&!hv(ie==null?void 0:ie.sourceSnapshot,q.source)),J(void 0),we((re=q.conversionErrors)!=null&&re.length?{kind:"error",message:q.conversionErrors.join(`
`),lines:Ks(q.conversionErrors)}:{kind:"idle",message:""})},N=W=>{s.some(q=>q.id===W&&q.language==="lua")&&T(W)},Q=(W="")=>{const q=y.current++;return{id:`tab-${q}`,name:Ys(W)??`Untitled ${q}`,source:W,language:"jass"}},H=()=>{const W=Q();c(q=>[...q,W]),f(W.id),a(""),l("jass"),g(!1)},X=W=>{const q=s.filter(K=>!W.includes(K.id));q.length||q.push(Q());const ie=q.find(K=>K.id===d),re=s.findIndex(K=>K.id===d),de=ie??q[Math.min(Math.max(0,re-1),q.length-1)];j(q,de.id),ie||(g(de.language==="jass"&&!!de.source.trim()),J(void 0),we({kind:"idle",message:""}))},R=W=>X([W]),M=W=>X(s.filter(q=>q.language===W).map(q=>q.id)),P=(W,q)=>{c(ie=>ie.map(re=>re.id===W&&re.language==="jass"?{...re,name:q,customName:!0}:re))},j=(W,q=d)=>{c(W);const ie=W.find(re=>re.id===q);if((ie==null?void 0:ie.language)==="lua"){T(ie.id);return}ie&&(f(ie.id),a(ie.source),l(ie.language))},[x,g]=z.useState(!1),[L,U]=z.useState([]),[G,J]=z.useState(),V=z.useRef(!1),Z=z.useRef(""),[ae,we]=z.useState({kind:"idle",message:""});return{spacing:e,setSpacing:n,config:t,setConfig:r,codeInput:i,setCodeInput:_,sourceLanguage:o,setSourceLanguage:I,tabs:s,activeTabId:d,activeLuaTabId:p,conversionMode:E,setConversionMode:k,getAutoOutputId:w,findAutoOutputId:A,beginAutoOutputSession:b,activateTab:$,activateLuaTab:N,addTab:H,createTab:Q,closeTab:R,closeTabGroup:M,renameTab:P,setTabs:j,needsConversion:x,setNeedsConversion:g,missingDependencies:L,setMissingDependencies:U,focusLine:G,setFocusLine:J,isConverted:V,prevText:Z,status:ae,setStatus:we}},wt=Wn.createContext(null);var Fe=Uint8Array,cn=Uint16Array,Xl=Int32Array,Zl=new Fe([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ql=new Fe([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Ac=new Fe([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),mh=function(e,n){for(var t=new cn(31),r=0;r<31;++r)t[r]=n+=1<<e[r-1];for(var i=new Xl(t[30]),r=1;r<30;++r)for(var a=t[r];a<t[r+1];++a)i[a]=a-t[r]<<5|r;return{b:t,r:i}},vh=mh(Zl,2),gv=vh.b,Js=vh.r;gv[28]=258,Js[258]=28;var mv=mh(ql,0),Dc=mv.r,Qs=new cn(32768);for(var ye=0;ye<32768;++ye){var rt=(ye&43690)>>1|(ye&21845)<<1;rt=(rt&52428)>>2|(rt&13107)<<2,rt=(rt&61680)>>4|(rt&3855)<<4,Qs[ye]=((rt&65280)>>8|(rt&255)<<8)>>1}var ai=function(e,n,t){for(var r=e.length,i=0,a=new cn(n);i<r;++i)e[i]&&++a[e[i]-1];var o=new cn(n);for(i=1;i<n;++i)o[i]=o[i-1]+a[i-1]<<1;var l;if(t){l=new cn(1<<n);var s=15-n;for(i=0;i<r;++i)if(e[i])for(var c=i<<4|e[i],d=n-e[i],f=o[e[i]-1]++<<d,p=f|(1<<d)-1;f<=p;++f)l[Qs[f]>>s]=c}else for(l=new cn(r),i=0;i<r;++i)e[i]&&(l[i]=Qs[o[e[i]-1]++]>>15-e[i]);return l},$t=new Fe(288);for(var ye=0;ye<144;++ye)$t[ye]=8;for(var ye=144;ye<256;++ye)$t[ye]=9;for(var ye=256;ye<280;++ye)$t[ye]=7;for(var ye=280;ye<288;++ye)$t[ye]=8;var Ga=new Fe(32);for(var ye=0;ye<32;++ye)Ga[ye]=5;var vv=ai($t,9,0),yv=ai(Ga,5,0),yh=function(e){return(e+7)/8|0},Th=function(e,n,t){return(n==null||n<0)&&(n=0),(t==null||t>e.length)&&(t=e.length),new Fe(e.subarray(n,t))},Tv=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],xr=function(e,n,t){var r=new Error(n||Tv[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,xr),!t)throw r;return r},Gn=function(e,n,t){t<<=n&7;var r=n/8|0;e[r]|=t,e[r+1]|=t>>8},zr=function(e,n,t){t<<=n&7;var r=n/8|0;e[r]|=t,e[r+1]|=t>>8,e[r+2]|=t>>16},Yo=function(e,n){for(var t=[],r=0;r<e.length;++r)e[r]&&t.push({s:r,f:e[r]});var i=t.length,a=t.slice();if(i<=1){var o=i&&t[0].s,l=new Fe(o+1);return l[o]=1,{t:l,l:1}}t.sort(function(b,_){return b.f-_.f}),t.push({s:-1,f:25001});var s=t[0],c=t[1],d=0,f=1,p=2;for(t[0]={s:-1,f:s.f+c.f,l:s,r:c};f!=i-1;)s=t[t[d].f<t[p].f?d++:p++],c=t[d!=f&&t[d].f<t[p].f?d++:p++],t[f++]={s:-1,f:s.f+c.f,l:s,r:c};for(var T=a[0].s,r=1;r<i;++r)a[r].s>T&&(T=a[r].s);var E=new cn(T+1),k=Xs(t[f-1],E,0);if(k>n){var r=0,C=0,y=k-n,m=1<<y;for(a.sort(function(_,I){return E[I.s]-E[_.s]||_.f-I.f});r<i;++r){var h=a[r].s;if(E[h]>n)C+=m-(1<<k-E[h]),E[h]=n;else break}for(C>>=y;C>0;){var w=a[r].s;E[w]<n?C-=1<<n-E[w]++-1:++r}for(;r>=0&&C;--r){var A=a[r].s;E[A]==n&&(--E[A],++C)}k=n}return{t:new Fe(E),l:k}},Xs=function(e,n,t){return e.s==-1?Math.max(Xs(e.l,n,t+1),Xs(e.r,n,t+1)):n[e.s]=t},Ic=function(e){for(var n=e.length;n&&!e[--n];);for(var t=new cn(++n),r=0,i=e[0],a=1,o=function(s){t[r++]=s},l=1;l<=n;++l)if(e[l]==i&&l!=n)++a;else{if(!i&&a>2){for(;a>138;a-=138)o(32754);a>2&&(o(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(o(i),--a;a>6;a-=6)o(8304);a>2&&(o(a-3<<5|8208),a=0)}for(;a--;)o(i);a=1,i=e[l]}return{c:t.subarray(0,r),n}},Fr=function(e,n){for(var t=0,r=0;r<n.length;++r)t+=e[r]*n[r];return t},Eh=function(e,n,t){var r=t.length,i=yh(n+2);e[i]=r,e[i+1]=r>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var a=0;a<r;++a)e[i+a+4]=t[a];return(i+4+r)*8},Lc=function(e,n,t,r,i,a,o,l,s,c,d){Gn(n,d++,t),++i[256];for(var f=Yo(i,15),p=f.t,T=f.l,E=Yo(a,15),k=E.t,C=E.l,y=Ic(p),m=y.c,h=y.n,w=Ic(k),A=w.c,b=w.n,_=new cn(19),I=0;I<m.length;++I)++_[m[I]&31];for(var I=0;I<A.length;++I)++_[A[I]&31];for(var $=Yo(_,7),N=$.t,Q=$.l,H=19;H>4&&!N[Ac[H-1]];--H);var X=c+5<<3,R=Fr(i,$t)+Fr(a,Ga)+o,M=Fr(i,p)+Fr(a,k)+o+14+3*H+Fr(_,N)+2*_[16]+3*_[17]+7*_[18];if(s>=0&&X<=R&&X<=M)return Eh(n,d,e.subarray(s,s+c));var P,j,x,g;if(Gn(n,d,1+(M<R)),d+=2,M<R){P=ai(p,T,0),j=p,x=ai(k,C,0),g=k;var L=ai(N,Q,0);Gn(n,d,h-257),Gn(n,d+5,b-1),Gn(n,d+10,H-4),d+=14;for(var I=0;I<H;++I)Gn(n,d+3*I,N[Ac[I]]);d+=3*H;for(var U=[m,A],G=0;G<2;++G)for(var J=U[G],I=0;I<J.length;++I){var V=J[I]&31;Gn(n,d,L[V]),d+=N[V],V>15&&(Gn(n,d,J[I]>>5&127),d+=J[I]>>12)}}else P=vv,j=$t,x=yv,g=Ga;for(var I=0;I<l;++I){var Z=r[I];if(Z>255){var V=Z>>18&31;zr(n,d,P[V+257]),d+=j[V+257],V>7&&(Gn(n,d,Z>>23&31),d+=Zl[V]);var ae=Z&31;zr(n,d,x[ae]),d+=g[ae],ae>3&&(zr(n,d,Z>>5&8191),d+=ql[ae])}else zr(n,d,P[Z]),d+=j[Z]}return zr(n,d,P[256]),d+j[256]},Ev=new Xl([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),_v=new Fe(0),kv=function(e,n,t,r,i,a){var o=a.z==null?e.length:a.z,l=new Fe(r+o+5*(1+Math.ceil(o/7e3))+i),s=l.subarray(r,l.length-i),c=a.l,d=(a.r||0)&7,f=a.w||0;if(n){d&&(s[0]=a.r>>3);for(var p=Ev[n-1],T=p>>13,E=p&8191,k=(1<<t)-1,C=a.p||new cn(32768),y=a.h||new cn(k+1),m=Math.ceil(t/3),h=2*m,w=function(te){return(e[te]^e[te+1]<<m^e[te+2]<<h)&k},A=new Xl(25e3),b=new cn(288),_=new cn(32),I=0,$=0,N=a.i||0,Q=0,H=f;N+2<o;++N){var X=w(N),R=N&32767,M=y[X];if(C[R]=M,y[X]=R,f<=N){var P=o-N;if((I>7e3||Q>24576)&&(P>423||!c)){d=Lc(e,s,0,A,b,_,$,Q,H,N-H,d),Q=I=$=0,H=N;for(var j=0;j<286;++j)b[j]=0;for(var j=0;j<30;++j)_[j]=0}var x=2,g=0,L=E,U=R-M&32767;if(P>2&&X==w(N-U))for(var G=Math.min(T,P)-1,J=Math.min(32767,N),V=Math.min(258,P);U<=J&&--L&&R!=M;){if(e[N+x]==e[N+x-U]){for(var Z=0;Z<V&&e[N+Z]==e[N+Z-U];++Z);if(Z>x){if(x=Z,g=U,Z>G)break;for(var ae=Math.min(U,Z-2),we=0,j=0;j<ae;++j){var W=N-U+j&32767,q=C[W],ie=W-q&32767;ie>we&&(we=ie,M=W)}}}R=M,M=C[R],U+=R-M&32767}if(g){A[Q++]=268435456|Js[x]<<18|Dc[g];var re=Js[x]&31,de=Dc[g]&31;$+=Zl[re]+ql[de],++b[257+re],++_[de],f=N+x,++I}else A[Q++]=e[N],++b[e[N]]}}for(N=Math.max(N,f);N<o;++N)A[Q++]=e[N],++b[e[N]];d=Lc(e,s,c,A,b,_,$,Q,H,N-H,d),c||(a.r=d&7|s[d/8|0]<<3,d-=7,a.h=y,a.p=C,a.i=N)}else{for(var K=Math.max(o,f+c),N=f;N<K;N+=65535){var ee=N+65535;ee>=o&&(s[d/8|0]=c,ee=o),d=Eh(s,d+1,e.subarray(N,ee))}a.i=o}return Th(l,0,r+yh(d)+i)},xv=function(){for(var e=new Int32Array(256),n=0;n<256;++n){for(var t=n,r=9;--r;)t=(t&1&&-306674912)^t>>>1;e[n]=t}return e}(),Sv=function(){var e=-1;return{p:function(n){for(var t=e,r=0;r<n.length;++r)t=xv[t&255^n[r]]^t>>>8;e=t},d:function(){return~e}}},wv=function(e,n,t,r,i){if(!i&&(i={l:1},n.dictionary)){var a=n.dictionary.subarray(-32768),o=new Fe(a.length+e.length);o.set(a),o.set(e,a.length),e=o,i.w=a.length}return kv(e,n.level==null?6:n.level,n.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+n.mem,t,r,i)},eu=function(e,n){var t={};for(var r in e)t[r]=e[r];for(var r in n)t[r]=n[r];return t},Ce=function(e,n,t){for(;t;++n)e[n]=t,t>>>=8},lt=function(e,n,t){for(;t;++n)t-=e[n]=t%256,t/=256};function bv(e,n){return wv(e,n||{},0,0)}var _h=function(e,n,t,r){for(var i in e){var a=e[i],o=n+i,l=r;Array.isArray(a)&&(l=eu(r,a[1]),a=a[0]),ArrayBuffer.isView(a)?t[o]=[a,l]:(t[o+="/"]=[new Fe(0),l],_h(a,o,t,r))}},Cc=typeof TextEncoder<"u"&&new TextEncoder,Av=typeof TextDecoder<"u"&&new TextDecoder,Dv=0;try{Av.decode(_v,{stream:!0}),Dv=1}catch{}function $a(e,n){if(n){for(var t=new Fe(e.length),r=0;r<e.length;++r)t[r]=e.charCodeAt(r);return t}if(Cc)return Cc.encode(e);for(var i=e.length,a=new Fe(e.length+(e.length>>1)),o=0,l=function(d){a[o++]=d},r=0;r<i;++r){if(o+5>a.length){var s=new Fe(o+8+(i-r<<1));s.set(a),a=s}var c=e.charCodeAt(r);c<128||n?l(c):c<2048?(l(192|c>>6),l(128|c&63)):c>55295&&c<57344?(c=65536+((c&1023)<<10)|e.charCodeAt(++r)&1023,l(240|c>>18),l(128|c>>12&63),l(128|c>>6&63),l(128|c&63)):(l(224|c>>12),l(128|c>>6&63),l(128|c&63))}return Th(a,0,o)}var kh=function(e){var n=0;if(e)for(var t in e){var r=e[t].length;n+=r+4}return n>65535&&xr(9),n},Zs=function(e,n,t){return Math.max(e,n,t)>4294967295?t<0?20:28:0},Rc=function(e,n,t,r,i,a,o,l){var s=r.length,c=l&&l.length,d=t.extra,f=t.size;d&&d[1]&&xr(9),Ce(e,n,o>=0?33639248:67324752),n+=4,o>=0&&(e[n++]=20,e[n++]=t.os),e[n]=20,n+=2,e[n++]=t.flag<<1|(a<0&&8),e[n++]=i&&8,e[n++]=t.compression,e[n++]=t.compression>>8;var p=new Date(t.mtime==null?Date.now():t.mtime),T=p.getFullYear()-1980;if((T<0||T>119)&&xr(10),Ce(e,n,T<<25|p.getMonth()+1<<21|p.getDate()<<16|p.getHours()<<11|p.getMinutes()<<5|p.getSeconds()>>1),n+=4,a>=0){var E=Zs(f,a,o);if(E){var k=new Fe(E-4);d=eu(d||{},{1:k}),lt(k,0,f),lt(k,8,a),o>=0&&(lt(k,16,o),o=4294967295),f=a=4294967295}Ce(e,n,t.crc),Ce(e,n+4,a),Ce(e,n+8,f)}Ce(e,n+12,s),Ce(e,n+14,kh(d)),n+=16,o>=0&&(Ce(e,n,c),Ce(e,n+6,t.attrs),Ce(e,n+10,o),n+=14),e.set(r,n),n+=s;for(var C in d){var y=d[C],m=y.length;Ce(e,n,+C),Ce(e,n+2,m),e.set(y,n+4),n+=4+m}return c&&(e.set(l,n),n+=c),n},Iv=function(e,n){return e>65535||n>4294967295?98:22},Lv=function(e,n,t,r,i,a){(r>65535||a>4294967295)&&(Ce(e,n,101075792),e[n+4]=44,e[n+12]=e[n+14]=45,lt(e,n+24,r),lt(e,n+32,r),lt(e,n+40,i),lt(e,n+48,a),Ce(e,n+56,117853008),lt(e,n+64,n+t),e[n+72]=1,r=65535,i=a=4294967295,n+=76),Ce(e,n,101010256),Ce(e,n+8,r),Ce(e,n+10,r),Ce(e,n+12,i),Ce(e,n+16,a)};function Cv(e,n){n||(n={});var t=Object.create(null),r=[];_h(e,"",t,n);var i=0,a=0;for(var o in t){var l=t[o],s=l[0],c=l[1],d=c.level==0?0:8,f=$a(o),p=f.length,T=c.comment,E=T&&$a(T),k=E?E.length:0,C=kh(c.extra);p>65535&&xr(11),k>65535&&xr(15);var y=d?bv(s,c):s,m=y.length,h=Sv();h.p(s),r.push(eu(c,{size:s.length,crc:h.d(),c:y,f,m:E,u:p!=o.length||E&&T.length!=k,o:i,compression:d}));var w=30+p+C+Zs(s.length,m,-1)+m;a+=w+46+p+C+Zs(s.length,m,i)+k,i+=w}for(var A=new Fe(a+Iv(r.length,i)),b=i,_=a-i,I=0;I<r.length;++I){var f=r[I];A.set(f.c,Rc(A,f.o,f,f.f,f.u,f.c.length,-1)),i=Rc(A,i,f,f.f,f.u,f.c.length,f.o,f.m)}return Lv(A,i,0,r.length,_,b),A}const Rv=e=>{const n=new Set;return e.map(t=>{const r=[...t.name].map(a=>{const o=a.codePointAt(0)??0;return/[<>:"/\\|?*]/u.test(a)||o<32?"_":a}).join("").replace(/[. ]+$/u,"")||"Untitled";let i=`${r}.lua`;for(let a=2;n.has(i.toLowerCase());a++)i=`${r} (${a}).lua`;return n.add(i.toLowerCase()),{name:i,source:t.source}})},Nv=e=>{if(!e.length)return;const n=e.length===1,t=new Date,r=[t.getFullYear()%100,t.getMonth()+1,t.getDate(),t.getHours(),t.getMinutes()].map(s=>String(s).padStart(2,"0")).join(""),i=n?e[0].name:`vJass2Lua-${r}.zip`,a=n?$a(e[0].source):Cv(Object.fromEntries(e.map(s=>[s.name,$a(s.source)]))),o=URL.createObjectURL(new Blob([new Uint8Array(a).buffer],{type:n?"text/plain;charset=utf-8":"application/zip"})),l=document.createElement("a");l.href=o,l.download=i,l.click(),window.setTimeout(()=>URL.revokeObjectURL(o),1e3)};function xh({tabs:e,onClose:n}){const t=z.useRef(null),r=z.useRef(null),[i,a]=z.useState("");z.useEffect(()=>{var d;const s=t.current;if(!s)return;s.open||s.showModal(),(d=r.current)==null||d.focus();const c=f=>{f.key!=="Escape"||!s.open||(f.preventDefault(),f.stopPropagation(),s.close())};return window.addEventListener("keydown",c,!0),()=>window.removeEventListener("keydown",c,!0)},[]);const o=Rv(e),l=async(s,c)=>{try{await navigator.clipboard.writeText(c),a(`Copied ${s} to clipboard.`)}catch{a(`Could not copy ${s}. Clipboard access was denied.`)}};return S.jsxs("dialog",{ref:t,className:"export-dialog","aria-labelledby":"export-title",onClose:n,onCancel:s=>{s.preventDefault(),s.currentTarget.close()},children:[S.jsxs("header",{children:[S.jsx("h2",{id:"export-title",ref:r,tabIndex:-1,children:"Share Lua"}),S.jsx("button",{className:"export-close",type:"button","aria-label":"Close share dialog",onClick:()=>{var s;return(s=t.current)==null?void 0:s.close()},children:S.jsx("span",{className:"export-close-icon","aria-hidden":"true"})})]}),S.jsx("ul",{children:o.map(({name:s,source:c})=>S.jsxs("li",{children:[S.jsx("span",{className:"export-filename",children:s}),S.jsxs("button",{type:"button",className:"export-copy","aria-label":`Copy ${s} to clipboard`,onClick:()=>void l(s,c),children:[S.jsx("span",{className:"export-copy-icon","aria-hidden":"true"}),"Copy"]})]},s))}),S.jsx("footer",{children:S.jsxs("button",{className:"export-download",type:"button",onClick:()=>Nv(o),children:[S.jsx("span",{className:"export-download-icon","aria-hidden":"true",children:"↓"}),o.length===1?"Download Lua file":"Download all as ZIP"]})}),S.jsx("p",{role:"status",children:i})]})}const Kt=e=>e.name+(e.language==="lua"?".lua":".j");function Pv({tab:e,onSave:n,onClose:t}){const r=z.useRef(null),i=z.useRef(null),[a,o]=z.useState(e.name),l=a.trim().replace(/\.j$/iu,""),s=!!l&&!/[<>:"/\\|?*]/u.test(l)&&![...l].some(c=>(c.codePointAt(0)??0)<32)&&!/[. ]$/u.test(l);return z.useEffect(()=>{var c,d,f;(c=r.current)!=null&&c.open||(d=r.current)==null||d.showModal(),(f=i.current)==null||f.select()},[]),S.jsx("dialog",{ref:r,className:"export-dialog rename-tab-dialog","aria-labelledby":"rename-tab-title",onClose:t,children:S.jsxs("form",{onSubmit:c=>{var d;c.preventDefault(),s&&((d=r.current)==null||d.close(),n(l))},children:[S.jsx("h2",{id:"rename-tab-title",children:"Rename vJASS file"}),S.jsx("label",{htmlFor:"rename-tab-input",children:"File name"}),S.jsxs("div",{className:"rename-tab-field",children:[S.jsx("input",{ref:i,id:"rename-tab-input",value:a,"aria-describedby":"rename-tab-suffix",onChange:c=>o(c.target.value)}),S.jsx("span",{id:"rename-tab-suffix",children:".j"})]}),!s&&S.jsx("p",{children:"Enter a valid filename."}),S.jsxs("footer",{children:[S.jsx("button",{type:"button",onClick:()=>{var c;return(c=r.current)==null?void 0:c.close()},children:"Cancel"}),S.jsx("button",{type:"submit",className:"export-download",disabled:!s,children:"Rename"})]})]})})}function Mv({language:e}){const n=z.useContext(wt),t=z.useRef(null),r=z.useRef(null),[i,a]=z.useState(),[o,l]=z.useState(),[s,c]=z.useState();z.useEffect(()=>{var _,I;const h=(I=(_=t.current)==null?void 0:_.querySelector('[aria-selected="true"]'))==null?void 0:I.parentElement,w=h==null?void 0:h.parentElement;if(!h||!w)return;const A=w.getBoundingClientRect(),b=h.getBoundingClientRect();b.left<A.left?w.scrollLeft+=b.left-A.left:b.right>A.right&&(w.scrollLeft+=b.right-A.right)},[n.activeTabId]),z.useLayoutEffect(()=>{var b;const h=r.current;if(!i||!h)return;const{width:w,height:A}=h.getBoundingClientRect();h.style.left=Math.max(8,Math.min(i.x,window.innerWidth-w-8))+"px",h.style.top=Math.max(8,Math.min(i.y,window.innerHeight-A-8))+"px",(b=h.querySelector("button"))==null||b.focus()},[i]),z.useEffect(()=>{if(!i)return;const h=w=>{var A;(A=r.current)!=null&&A.contains(w.target)||a(void 0)};return window.addEventListener("pointerdown",h,!0),()=>window.removeEventListener("pointerdown",h,!0)},[i]);const d=(h,w,A,b)=>{const _=w.getBoundingClientRect();a({language:h,trigger:w,tab:A,x:(b==null?void 0:b.x)??_.left,y:(b==null?void 0:b.y)??_.bottom})},f=()=>{a(void 0),i==null||i.trigger.focus()},p=async h=>{f();try{await navigator.clipboard.writeText(h.source),n.setStatus({kind:"success",message:"Copied "+Kt(h)+" to clipboard."})}catch{n.setStatus({kind:"error",message:"Clipboard access was denied."})}},T=n.tabs.filter(h=>h.language===e),E=i==null?void 0:i.tab,k=o,C=k==null?void 0:k.tab,y=e==="jass"?"vJASS":"Lua",m=e==="jass"?n.activeTabId:n.activeLuaTabId;return S.jsxs("div",{className:"editor-tab-groups",ref:t,children:[S.jsxs("section",{className:"editor-tab-group","aria-label":y,onContextMenu:h=>{h.preventDefault();const w=h.currentTarget.querySelector(".editor-tab-group-label");w&&d(e,w,void 0,{x:h.clientX,y:h.clientY})},children:[S.jsx("button",{type:"button",className:"editor-tab-group-label",title:y+" file actions","aria-haspopup":"menu",onClick:h=>d(e,h.currentTarget),"aria-label":y+" menu",children:S.jsx("span",{"aria-hidden":"true",children:"⋯"})}),S.jsx("div",{className:"editor-tabs",role:"tablist","aria-label":y,children:T.map(h=>{const w=h.id===m;return S.jsxs("div",{className:"editor-tab"+(w?" active":""),"data-tab-id":h.id,onContextMenu:A=>{A.preventDefault(),A.stopPropagation();const b=A.currentTarget.querySelector('[role="tab"]');b&&d(e,b,h,{x:A.clientX,y:A.clientY})},children:[S.jsx("button",{type:"button",role:"tab","aria-selected":w,"aria-haspopup":"menu",title:Kt(h)+" · right-click for file actions",onClick:A=>w?d(e,A.currentTarget,h):n.activateTab(h.id),onKeyDown:A=>{A.key!=="ContextMenu"&&!(A.shiftKey&&A.key==="F10")||(A.preventDefault(),d(e,A.currentTarget,h))},children:Kt(h)}),S.jsx("button",{type:"button",className:"editor-tab-close","aria-label":"Close "+Kt(h),onClick:()=>n.closeTab(h.id),children:"x"})]},h.id)})}),e==="jass"&&S.jsx("button",{type:"button",className:"editor-tab-add",onClick:n.addTab,"aria-label":"Add source tab",title:"Add source tab",children:"+"})]}),i&&Yl.createPortal(S.jsxs("div",{ref:r,className:"editor-tab-menu",role:"menu","aria-label":i.tab?Kt(i.tab)+" actions":i.language+" group actions",onKeyDown:h=>{var _;if(h.key==="Escape"){h.preventDefault(),f();return}if(h.key==="Tab"){f();return}if(!["ArrowDown","ArrowUp","Home","End"].includes(h.key))return;h.preventDefault();const w=[...h.currentTarget.querySelectorAll("button")],A=w.indexOf(document.activeElement),b=h.key==="Home"?0:h.key==="End"?w.length-1:(A+(h.key==="ArrowDown"?1:-1)+w.length)%w.length;(_=w[b])==null||_.focus()},children:[i.tab&&i.language==="jass"&&S.jsx("button",{type:"button",role:"menuitem",onClick:()=>{l(i),a(void 0)},children:"Rename file…"}),i.language==="lua"&&S.jsxs(S.Fragment,{children:[E&&S.jsxs("button",{type:"button",role:"menuitem",onClick:()=>void p(E),children:["Copy ",Kt(E)," to clipboard"]}),S.jsx("button",{type:"button",role:"menuitem",onClick:()=>{c(i),a(void 0)},children:"Share Lua…"})]}),E&&S.jsx("button",{type:"button",role:"menuitem",onClick:()=>{a(void 0),n.closeTab(E.id)},children:"Close tab"}),S.jsx("button",{type:"button",role:"menuitem",onClick:()=>{a(void 0),n.closeTabGroup(i.language)},children:"Close all tabs in group"})]}),document.body),C&&k&&S.jsx(Pv,{tab:C,onSave:h=>{n.renameTab(C.id,h),l(void 0),k.trigger.focus()},onClose:()=>{l(void 0),k.trigger.focus()}}),s&&S.jsx(xh,{tabs:T,onClose:()=>{c(void 0),s.trigger.focus()}})]})}function Ov(e,n,t){return n in e?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,e}function Nc(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);n&&(r=r.filter(function(i){return Object.getOwnPropertyDescriptor(e,i).enumerable})),t.push.apply(t,r)}return t}function Pc(e){for(var n=1;n<arguments.length;n++){var t=arguments[n]!=null?arguments[n]:{};n%2?Nc(Object(t),!0).forEach(function(r){Ov(e,r,t[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):Nc(Object(t)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(t,r))})}return e}function jv(e,n){if(e==null)return{};var t={},r=Object.keys(e),i,a;for(a=0;a<r.length;a++)i=r[a],!(n.indexOf(i)>=0)&&(t[i]=e[i]);return t}function Uv(e,n){if(e==null)return{};var t=jv(e,n),r,i;if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);for(i=0;i<a.length;i++)r=a[i],!(n.indexOf(r)>=0)&&Object.prototype.propertyIsEnumerable.call(e,r)&&(t[r]=e[r])}return t}function zv(e,n){return Fv(e)||Gv(e,n)||$v(e,n)||Bv()}function Fv(e){if(Array.isArray(e))return e}function Gv(e,n){if(!(typeof Symbol>"u"||!(Symbol.iterator in Object(e)))){var t=[],r=!0,i=!1,a=void 0;try{for(var o=e[Symbol.iterator](),l;!(r=(l=o.next()).done)&&(t.push(l.value),!(n&&t.length===n));r=!0);}catch(s){i=!0,a=s}finally{try{!r&&o.return!=null&&o.return()}finally{if(i)throw a}}return t}}function $v(e,n){if(e){if(typeof e=="string")return Mc(e,n);var t=Object.prototype.toString.call(e).slice(8,-1);if(t==="Object"&&e.constructor&&(t=e.constructor.name),t==="Map"||t==="Set")return Array.from(e);if(t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t))return Mc(e,n)}}function Mc(e,n){(n==null||n>e.length)&&(n=e.length);for(var t=0,r=new Array(n);t<n;t++)r[t]=e[t];return r}function Bv(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Hv(e,n,t){return n in e?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,e}function Oc(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);n&&(r=r.filter(function(i){return Object.getOwnPropertyDescriptor(e,i).enumerable})),t.push.apply(t,r)}return t}function jc(e){for(var n=1;n<arguments.length;n++){var t=arguments[n]!=null?arguments[n]:{};n%2?Oc(Object(t),!0).forEach(function(r){Hv(e,r,t[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):Oc(Object(t)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(t,r))})}return e}function Vv(){for(var e=arguments.length,n=new Array(e),t=0;t<e;t++)n[t]=arguments[t];return function(r){return n.reduceRight(function(i,a){return a(i)},r)}}function Yr(e){return function n(){for(var t=this,r=arguments.length,i=new Array(r),a=0;a<r;a++)i[a]=arguments[a];return i.length>=e.length?e.apply(this,i):function(){for(var o=arguments.length,l=new Array(o),s=0;s<o;s++)l[s]=arguments[s];return n.apply(t,[].concat(i,l))}}}function Ba(e){return{}.toString.call(e).includes("Object")}function Wv(e){return!Object.keys(e).length}function Si(e){return typeof e=="function"}function Yv(e,n){return Object.prototype.hasOwnProperty.call(e,n)}function Kv(e,n){return Ba(n)||Tt("changeType"),Object.keys(n).some(function(t){return!Yv(e,t)})&&Tt("changeField"),n}function Jv(e){Si(e)||Tt("selectorType")}function Qv(e){Si(e)||Ba(e)||Tt("handlerType"),Ba(e)&&Object.values(e).some(function(n){return!Si(n)})&&Tt("handlersType")}function Xv(e){e||Tt("initialIsRequired"),Ba(e)||Tt("initialType"),Wv(e)&&Tt("initialContent")}function Zv(e,n){throw new Error(e[n]||e.default)}var qv={initialIsRequired:"initial state is required",initialType:"initial state should be an object",initialContent:"initial state shouldn't be an empty object",handlerType:"handler should be an object or a function",handlersType:"all handlers should be a functions",selectorType:"selector should be a function",changeType:"provided value of changes should be an object",changeField:'it seams you want to change a field in the state which is not specified in the "initial" state',default:"an unknown error accured in `state-local` package"},Tt=Yr(Zv)(qv),qi={changes:Kv,selector:Jv,handler:Qv,initial:Xv};function ey(e){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};qi.initial(e),qi.handler(n);var t={current:e},r=Yr(ry)(t,n),i=Yr(ty)(t),a=Yr(qi.changes)(e),o=Yr(ny)(t);function l(){var c=arguments.length>0&&arguments[0]!==void 0?arguments[0]:function(d){return d};return qi.selector(c),c(t.current)}function s(c){Vv(r,i,a,o)(c)}return[l,s]}function ny(e,n){return Si(n)?n(e.current):n}function ty(e,n){return e.current=jc(jc({},e.current),n),n}function ry(e,n,t){return Si(n)?n(e.current):Object.keys(t).forEach(function(r){var i;return(i=n[r])===null||i===void 0?void 0:i.call(n,e.current[r])}),t}var iy={create:ey},ay={paths:{vs:"https://cdn.jsdelivr.net/npm/monaco-editor@0.36.1/min/vs"}};function oy(e){return function n(){for(var t=this,r=arguments.length,i=new Array(r),a=0;a<r;a++)i[a]=arguments[a];return i.length>=e.length?e.apply(this,i):function(){for(var o=arguments.length,l=new Array(o),s=0;s<o;s++)l[s]=arguments[s];return n.apply(t,[].concat(i,l))}}}function sy(e){return{}.toString.call(e).includes("Object")}function ly(e){return e||Uc("configIsRequired"),sy(e)||Uc("configType"),e.urls?(uy(),{paths:{vs:e.urls.monacoBase}}):e}function uy(){console.warn(Sh.deprecation)}function cy(e,n){throw new Error(e[n]||e.default)}var Sh={configIsRequired:"the configuration object is required",configType:"the configuration object should be an object",default:"an unknown error accured in `@monaco-editor/loader` package",deprecation:`Deprecation warning!
    You are using deprecated way of configuration.

    Instead of using
      monaco.config({ urls: { monacoBase: '...' } })
    use
      monaco.config({ paths: { vs: '...' } })

    For more please check the link https://github.com/suren-atoyan/monaco-loader#config
  `},Uc=oy(cy)(Sh),dy={config:ly},fy=function(){for(var n=arguments.length,t=new Array(n),r=0;r<n;r++)t[r]=arguments[r];return function(i){return t.reduceRight(function(a,o){return o(a)},i)}};function wh(e,n){return Object.keys(n).forEach(function(t){n[t]instanceof Object&&e[t]&&Object.assign(n[t],wh(e[t],n[t]))}),Pc(Pc({},e),n)}var hy={type:"cancelation",msg:"operation is manually canceled"};function Ko(e){var n=!1,t=new Promise(function(r,i){e.then(function(a){return n?i(hy):r(a)}),e.catch(i)});return t.cancel=function(){return n=!0},t}var py=iy.create({config:ay,isInitialized:!1,resolve:null,reject:null,monaco:null}),bh=zv(py,2),Ci=bh[0],so=bh[1];function gy(e){var n=dy.config(e),t=n.monaco,r=Uv(n,["monaco"]);so(function(i){return{config:wh(i.config,r),monaco:t}})}function my(){var e=Ci(function(n){var t=n.monaco,r=n.isInitialized,i=n.resolve;return{monaco:t,isInitialized:r,resolve:i}});if(!e.isInitialized){if(so({isInitialized:!0}),e.monaco)return e.resolve(e.monaco),Ko(Jo);if(window.monaco&&window.monaco.editor)return Ah(window.monaco),e.resolve(window.monaco),Ko(Jo);fy(vy,Ty)(Ey)}return Ko(Jo)}function vy(e){return document.body.appendChild(e)}function yy(e){var n=document.createElement("script");return e&&(n.src=e),n}function Ty(e){var n=Ci(function(r){var i=r.config,a=r.reject;return{config:i,reject:a}}),t=yy("".concat(n.config.paths.vs,"/loader.js"));return t.onload=function(){return e()},t.onerror=n.reject,t}function Ey(){var e=Ci(function(t){var r=t.config,i=t.resolve,a=t.reject;return{config:r,resolve:i,reject:a}}),n=window.require;n.config(e.config),n(["vs/editor/editor.main"],function(t){Ah(t),e.resolve(t)},function(t){e.reject(t)})}function Ah(e){Ci().monaco||so({monaco:e})}function _y(){return Ci(function(e){var n=e.monaco;return n})}var Jo=new Promise(function(e,n){return so({resolve:e,reject:n})}),Dh={config:gy,init:my,__getMonacoInstance:_y},ky={wrapper:{display:"flex",position:"relative",textAlign:"initial"},fullWidth:{width:"100%"},hide:{display:"none"}},Qo=ky,xy={container:{display:"flex",height:"100%",width:"100%",justifyContent:"center",alignItems:"center"}},Sy=xy;function wy({children:e}){return Wn.createElement("div",{style:Sy.container},e)}var by=wy,Ay=by;function Dy({width:e,height:n,isEditorReady:t,loading:r,_ref:i,className:a,wrapperProps:o}){return Wn.createElement("section",{style:{...Qo.wrapper,width:e,height:n},...o},!t&&Wn.createElement(Ay,null,r),Wn.createElement("div",{ref:i,style:{...Qo.fullWidth,...!t&&Qo.hide},className:a}))}var Iy=Dy,Ih=z.memo(Iy);function Ly(e){z.useEffect(e,[])}var Lh=Ly;function Cy(e,n,t=!0){let r=z.useRef(!0);z.useEffect(r.current||!t?()=>{r.current=!1}:e,n)}var ln=Cy;function oi(){}function lr(e,n,t,r){return Ry(e,r)||Ny(e,n,t,r)}function Ry(e,n){return e.editor.getModel(Ch(e,n))}function Ny(e,n,t,r){return e.editor.createModel(n,t,r?Ch(e,r):void 0)}function Ch(e,n){return e.Uri.parse(n)}function Py({original:e,modified:n,language:t,originalLanguage:r,modifiedLanguage:i,originalModelPath:a,modifiedModelPath:o,keepCurrentOriginalModel:l=!1,keepCurrentModifiedModel:s=!1,theme:c="light",loading:d="Loading...",options:f={},height:p="100%",width:T="100%",className:E,wrapperProps:k={},beforeMount:C=oi,onMount:y=oi}){let[m,h]=z.useState(!1),[w,A]=z.useState(!0),b=z.useRef(null),_=z.useRef(null),I=z.useRef(null),$=z.useRef(y),N=z.useRef(C),Q=z.useRef(!1);Lh(()=>{let M=Dh.init();return M.then(P=>(_.current=P)&&A(!1)).catch(P=>(P==null?void 0:P.type)!=="cancelation"&&console.error("Monaco initialization: error:",P)),()=>b.current?R():M.cancel()}),ln(()=>{let M=b.current.getModifiedEditor();M.getOption(_.current.editor.EditorOption.readOnly)?M.setValue(n||""):n!==M.getValue()&&(M.executeEdits("",[{range:M.getModel().getFullModelRange(),text:n||"",forceMoveMarkers:!0}]),M.pushUndoStop())},[n],m),ln(()=>{var M,P;(P=(M=b.current)==null?void 0:M.getModel())==null||P.original.setValue(e||"")},[e],m),ln(()=>{let{original:M,modified:P}=b.current.getModel();_.current.editor.setModelLanguage(M,r||t||"text"),_.current.editor.setModelLanguage(P,i||t||"text")},[t,r,i],m),ln(()=>{var M;(M=_.current)==null||M.editor.setTheme(c)},[c],m),ln(()=>{var M;(M=b.current)==null||M.updateOptions(f)},[f],m);let H=z.useCallback(()=>{var j;if(!_.current)return;N.current(_.current);let M=lr(_.current,e||"",r||t||"text",a||""),P=lr(_.current,n||"",i||t||"text",o||"");(j=b.current)==null||j.setModel({original:M,modified:P})},[t,n,i,e,r,a,o]),X=z.useCallback(()=>{var M;!Q.current&&I.current&&(b.current=_.current.editor.createDiffEditor(I.current,{automaticLayout:!0,...f}),H(),(M=_.current)==null||M.editor.setTheme(c),h(!0),Q.current=!0)},[f,c,H]);z.useEffect(()=>{m&&$.current(b.current,_.current)},[m]),z.useEffect(()=>{!w&&!m&&X()},[w,m,X]),ln(()=>{if(b.current&&_.current){let M=b.current.getOriginalEditor(),P=lr(_.current,e||"",r||t||"text",a||"");P!==M.getModel()&&M.setModel(P)}},[a],m),ln(()=>{if(b.current&&_.current){let M=b.current.getModifiedEditor(),P=lr(_.current,n||"",i||t||"text",o||"");P!==M.getModel()&&M.setModel(P)}},[o],m);function R(){var P,j,x,g;let M=(P=b.current)==null?void 0:P.getModel();l||((j=M==null?void 0:M.original)==null||j.dispose()),s||((x=M==null?void 0:M.modified)==null||x.dispose()),(g=b.current)==null||g.dispose()}return Wn.createElement(Ih,{width:T,height:p,isEditorReady:m,loading:d,_ref:I,className:E,wrapperProps:k})}var My=Py;z.memo(My);function Oy(e){let n=z.useRef();return z.useEffect(()=>{n.current=e},[e]),n.current}var jy=Oy,ea=new Map;function Uy({defaultValue:e,defaultLanguage:n,defaultPath:t,value:r,language:i,path:a,theme:o="light",line:l,loading:s="Loading...",options:c={},overrideServices:d={},saveViewState:f=!0,keepCurrentModel:p=!1,width:T="100%",height:E="100%",className:k,wrapperProps:C={},beforeMount:y=oi,onMount:m=oi,onChange:h,onValidate:w=oi}){let[A,b]=z.useState(!1),[_,I]=z.useState(!0),$=z.useRef(null),N=z.useRef(null),Q=z.useRef(null),H=z.useRef(m),X=z.useRef(y),R=z.useRef(),M=z.useRef(r),P=jy(a),j=z.useRef(!1),x=z.useRef(!1);Lh(()=>{let U=Dh.init();return U.then(G=>($.current=G)&&I(!1)).catch(G=>(G==null?void 0:G.type)!=="cancelation"&&console.error("Monaco initialization: error:",G)),()=>N.current?L():U.cancel()}),ln(()=>{var G,J,V,Z;let U=lr($.current,e||r||"",n||i||"",a||t||"");U!==((G=N.current)==null?void 0:G.getModel())&&(f&&ea.set(P,(J=N.current)==null?void 0:J.saveViewState()),(V=N.current)==null||V.setModel(U),f&&((Z=N.current)==null||Z.restoreViewState(ea.get(a))))},[a],A),ln(()=>{var U;(U=N.current)==null||U.updateOptions(c)},[c],A),ln(()=>{!N.current||r===void 0||(N.current.getOption($.current.editor.EditorOption.readOnly)?N.current.setValue(r):r!==N.current.getValue()&&(x.current=!0,N.current.executeEdits("",[{range:N.current.getModel().getFullModelRange(),text:r,forceMoveMarkers:!0}]),N.current.pushUndoStop(),x.current=!1))},[r],A),ln(()=>{var G,J;let U=(G=N.current)==null?void 0:G.getModel();U&&i&&((J=$.current)==null||J.editor.setModelLanguage(U,i))},[i],A),ln(()=>{var U;l!==void 0&&((U=N.current)==null||U.revealLine(l))},[l],A),ln(()=>{var U;(U=$.current)==null||U.editor.setTheme(o)},[o],A);let g=z.useCallback(()=>{var U;if(!(!Q.current||!$.current)&&!j.current){X.current($.current);let G=a||t,J=lr($.current,r||e||"",n||i||"",G||"");N.current=(U=$.current)==null?void 0:U.editor.create(Q.current,{model:J,automaticLayout:!0,...c},d),f&&N.current.restoreViewState(ea.get(G)),$.current.editor.setTheme(o),b(!0),j.current=!0}},[e,n,t,r,i,a,c,d,f,o]);z.useEffect(()=>{A&&H.current(N.current,$.current)},[A]),z.useEffect(()=>{!_&&!A&&g()},[_,A,g]),M.current=r,z.useEffect(()=>{var U,G;A&&h&&((U=R.current)==null||U.dispose(),R.current=(G=N.current)==null?void 0:G.onDidChangeModelContent(J=>{x.current||h(N.current.getValue(),J)}))},[A,h]),z.useEffect(()=>{if(A){let U=$.current.editor.onDidChangeMarkers(G=>{var V;let J=(V=N.current.getModel())==null?void 0:V.uri;if(J&&G.find(Z=>Z.path===J.path)){let Z=$.current.editor.getModelMarkers({resource:J});w==null||w(Z)}});return()=>{U==null||U.dispose()}}return()=>{}},[A,w]);function L(){var U,G;(U=R.current)==null||U.dispose(),p?f&&ea.set(a,N.current.saveViewState()):(G=N.current.getModel())==null||G.dispose(),N.current.dispose()}return Wn.createElement(Ih,{width:T,height:E,isEditorReady:A,loading:s,_ref:Q,className:k,wrapperProps:C})}var zy=Uy,Fy=z.memo(zy),Gy=Fy;let Xo=!1;const $y=e=>{if(Xo||e.languages.getLanguages().some(({id:n})=>n==="jass")){Xo=!0;return}e.languages.register({id:"jass",extensions:[".j",".jass",".vjass"]}),e.languages.setMonarchTokensProvider("jass",{defaultToken:"",tokenPostfix:".jass",keywords:["and","array","call","constant","debug","else","elseif","endfunction","endif","endloop","endmethod","endstruct","endglobals","endlibrary","endscope","extends","function","globals","if","implements","initializer","integer","library","loop","method","module","native","not","nothing","or","private","public","return","scope","set","static","struct","takes","then","type","until","uses","while","returns","local"],operators:["=","==","!=","<",">","<=",">=","+","-","*","/","and","or","not"],tokenizer:{root:[[/\/\/!.*/,"annotation"],[/\/\/.*/,"comment"],[/\/\*/,"comment","@comment"],[/[{}()[\]]/,"@brackets"],[/[;,.]/,"delimiter"],[/[0-9]+(\.[0-9]+)?/,"number"],[/[a-zA-Z_$][\w$]*/,{cases:{"@keywords":"keyword","@default":"identifier"}}],[/[=><!+*/-]/,{cases:{"@operators":"operator","@default":""}}],[/["']([^"'\\]|\\.)*["']/,"string"],[/\s+/,"white"]],comment:[[/[^*/]+/,"comment"],[/\*\//,"comment","@pop"],[new RegExp("[*/]"),"comment"]]}}),e.languages.setLanguageConfiguration("jass",{comments:{lineComment:"//",blockComment:["/*","*/"]},brackets:[["{","}"],["(",")"],["[","]"]],autoClosingPairs:[{open:"(",close:")"},{open:"[",close:"]"},{open:'"',close:'"'}]}),Xo=!0};let Zo=!1;const By=e=>{if(Zo||e.languages.getLanguages().some(({id:n})=>n==="lua")){Zo=!0;return}e.languages.register({id:"lua",extensions:[".lua"]}),e.languages.setMonarchTokensProvider("lua",{keywords:["and","break","do","else","elseif","end","false","for","function","goto","if","in","local","nil","not","or","repeat","return","then","true","until","while"],tokenizer:{root:[[/--\[\[/,{token:"comment",next:"@comment"}],[/--.*$/,"comment"],[/[a-zA-Z_][\w]*/,{cases:{"@keywords":"keyword","@default":"identifier"}}],[/\d+(?:\.\d+)?/,"number"],[/[{}()[\]]/,"@brackets"],[/[=<>~]=|\.\.|[+\-*%#^<>=/]/,"operator"],[/[;,.:]/,"delimiter"],[/'([^'\\]|\\.)*'/,"string"],[/"([^"\\]|\\.)*"/,"string"]],comment:[[/\]\]/,{token:"comment",next:"@pop"}],[/./,"comment"]]}}),e.languages.setLanguageConfiguration("lua",{comments:{lineComment:"--",blockComment:["--[[","]]"]},brackets:[["{","}"],["[","]"],["(",")"]],autoClosingPairs:[{open:"(",close:")"},{open:"[",close:"]"},{open:"{",close:"}"},{open:'"',close:'"'},{open:"'",close:"'"}]}),Zo=!0},Hy=new Set(["library","scope","struct","module","interface","globals","endglobals","native","type","takes","endfunction","endmethod","set","call","endloop","endif"]),Ha=e=>{const n=ne(e);if(n.some(({kind:t,text:r})=>t==="comment"&&/^(?:\/\/!|--!)\s*(?:zinc|novjass|textmacro|runtextmacro)\b/u.test(r)))return"jass";try{if(hh.parse(e,{luaVersion:"5.3"}).body.length)return"lua"}catch{}return n.some(({kind:t,text:r})=>t==="word"&&Hy.has(r))?"jass":"unknown"},wi=(e,n,t,r={})=>{var y,m;const i=e.tabs.find(h=>h.id===e.activeTabId),a=t?new Set:void 0,o=a&&(i!=null&&i.sourceTabId||i!=null&&i.source.trim())?void 0:i,l=[...e.tabs];let s=(o==null?void 0:o.id)??e.activeTabId;if(n!==void 0){const h={...o??e.createTab(n),source:n,name:!a&&(o!=null&&o.customName)?o.name:Ys(n)??(o==null?void 0:o.name)??"Untitled",customName:!a&&(o==null?void 0:o.customName),language:"jass",conversionErrors:void 0};s=h.id,a==null||a.add(h.id);const w=l.findIndex(b=>b.id===h.id);w<0?l.push(h):l[w]=h;const A=[];for(const b of t??[]){const _=l.find($=>!$.sourceTabId&&$.source===b),I=_??e.createTab(b);_||A.push(I),l.some($=>$.sourceTabId===I.id&&$.name===I.name)||a==null||a.add(I.id)}l.splice(l.indexOf(h)+1,0,...A),e.setTabs(l,s)}const d=l.filter(h=>!h.sourceTabId&&h.source.trim()).map(h=>({tab:h,kind:Ha(h.source)})),f=d.find(({tab:h})=>h.id===s);if(n===void 0&&(i!=null&&i.sourceTabId||(f==null?void 0:f.kind)==="lua")){e.setStatus({kind:"info",message:"This tab already contains Lua."});return}const p=d.filter(({tab:h})=>!a||a.has(h.id)),T=p.filter(({kind:h})=>h!=="lua").map(({tab:h})=>h),E=d.filter(({tab:h,kind:w})=>w==="jass"&&a&&!a.has(h.id)).map(({tab:h})=>h.source);if(!T.length){e.setStatus({kind:"error",message:"Paste or enter vJASS code first."});return}const{missingRequired:k,skippedOptional:C}=Om(T.map(h=>h.source),E);if(k.length){e.setMissingDependencies(k),e.setStatus({kind:"error",message:`Missing required libraries: ${k.join(", ")}.`});return}try{const h=p.filter(({kind:R})=>R==="jass").map(({tab:R})=>R),w=dv(h.map(R=>R.source),e,E),A=new Map(h.map((R,M)=>[R.id,w[M]]));for(const{tab:R,kind:M}of p)M==="unknown"&&A.set(R.id,{code:R.source,processor:"unsupported",fatalDiagnostics:["No recognizable vJASS or Zinc syntax."]});const b=T.filter(R=>{var M,P;return(P=(M=A.get(R.id))==null?void 0:M.fatalDiagnostics)==null?void 0:P.length});if(b.length){e.setTabs(l.map(M=>{var P;return{...M,conversionErrors:(P=A.get(M.id))==null?void 0:P.fatalDiagnostics}}),s);const R=(y=A.get(s))==null?void 0:y.fatalDiagnostics;e.setStatus({kind:"error",message:R!=null&&R.length?R.join(`
`):"Conversion stopped. See diagnostics in "+b.map(M=>M.name).join(", ")+".",lines:Ks(R??[])});return}const _=T.map(R=>R.name),I=_.length>1?`${_.slice(0,-1).join(", ")} and ${_.at(-1)}`:_[0],$=_.length===1&&/^Untitled \d+$/.test(I)?"Converted to Lua.":`Converted ${I} to Lua.`,N=new Map(h.map(R=>{const M=e.findAutoOutputId(R.id),P=r.pasteSession?void 0:l.find(g=>g.id===M)??l.find(g=>g.sourceTabId===R.id&&g.name===R.name),j=A.get(R.id);if(!j)throw new Error(`No conversion result was produced for ${R.name}.`);const x=r.automatic?e.getAutoOutputId(R.id,P==null?void 0:P.id):(P==null?void 0:P.id)??`${R.id}-lua-${encodeURIComponent(R.name)}`;return[R.id,{id:x,name:R.name,source:j.code,sourceTabId:R.id,sourceSnapshot:R.source,autoManaged:r.automatic||(P==null?void 0:P.autoManaged),language:"lua"}]})),Q=new Map([...N.values()].map(R=>[R.id,R])),H=new Set(l.map(R=>R.id)),X=l.flatMap(R=>{const M=Q.get(R.id);if(M)return[M];const P=N.get(R.id);if(!P)return[R];const j={...R,conversionErrors:void 0};return H.has(P.id)?[j]:[j,P]});if(e.setTabs(X,((m=N.get(s))==null?void 0:m.id)??s),e.setNeedsConversion(!1),e.setStatus(C.length?{kind:"info",message:`${$} Optional libraries not included: ${C.join(", ")}.`}:{kind:"success",message:$}),r.copy){const R=N.get(s);R&&typeof navigator<"u"&&navigator.clipboard&&navigator.clipboard.writeText(R.source).catch(()=>{e.setStatus({kind:"error",message:"Clipboard access was denied."})})}}catch(h){const w=h instanceof Error?h.message:"Conversion failed.";e.setStatus({kind:"error",message:w,lines:Ks([w])})}},Vy={selectOnLineNumbers:!0,roundedSelection:!1,readOnly:!1,cursorStyle:"line",automaticLayout:!0};function zc({language:e,tab:n}){const t=z.useContext(wt),r=z.useRef(t);r.current=t;const i=z.useRef(null),a=z.useRef(),o=e==="lua"?"lua":"jass",l=e==="lua"?(n==null?void 0:n.source)??"":t.codeInput;return z.useEffect(()=>{e==="jass"&&i.current&&t.focusLine&&(i.current.revealLineInCenter(t.focusLine),i.current.setPosition({lineNumber:t.focusLine,column:1}),i.current.focus())},[t.focusLine,e]),z.useEffect(()=>()=>window.clearTimeout(a.current),[]),S.jsxs("section",{className:"editor-pane editor-pane-"+e,"aria-label":e==="lua"?"Lua editor":"vJASS editor",children:[S.jsx("div",{className:"editor-pane-heading",children:S.jsxs("div",{className:"source-mode-label source-mode-"+e,children:[S.jsx("span",{className:"source-mode-dot","aria-hidden":"true"}),S.jsxs("span",{children:["Source mode: ",e==="lua"?"Lua":"vJass"]})]})}),S.jsx(Mv,{language:e}),S.jsx("div",{className:"editor-shell","data-testid":e==="lua"?"lua-editor":"jass-editor","data-language":o,children:S.jsx("div",{className:"editor-mount",children:S.jsx(Gy,{width:"100%",height:"100%",language:o,path:`file:///workspace/${e}/${(n==null?void 0:n.id)??(e==="lua"?"empty":t.activeTabId)}`,theme:"vs-dark",value:l,options:{...Vy,readOnly:e==="lua",ariaLabel:e==="lua"?"Lua source editor":"vJASS source editor"},beforeMount:s=>{$y(s),By(s)},onMount:(s,c)=>{i.current=s;const d=f=>{const p=s.getModel();if(!p)return;if(e==="lua"||Wr(f)||Ha(f)==="lua"){c.editor.setModelMarkers(p,"vjass2lua",[]);return}const T=r.current,E=cv(f,{spacing:T.spacing,useAlias:T.config.useAlias},T.tabs.filter(k=>k.id!==T.activeTabId&&!k.sourceTabId).map(k=>k.source));c.editor.setModelMarkers(p,"vjass2lua",(E.fatalDiagnostics??E.diagnostics??[]).map(k=>{var y;const C=Number(((y=k.match(/line\s+(\d+)/i))==null?void 0:y[1])??1);return{startLineNumber:C,startColumn:1,endLineNumber:C,endColumn:1,message:k,severity:c.MarkerSeverity.Error}}))};d(s.getValue()),s.onDidChangeModelContent(f=>{var E;if(f.isFlush)return;const p=s.getValue();d(p);const T=r.current;if(e==="jass"&&p!==T.codeInput){T.setCodeInput(p);const k=T.tabs.find(y=>y.id===T.activeTabId),C=T.tabs.find(y=>y.sourceTabId===(k==null?void 0:k.id)&&y.name===(k==null?void 0:k.name));T.setNeedsConversion(!!p.trim()&&!Wr(p)&&((E=C==null?void 0:C.sourceSnapshot)==null?void 0:E.replace(/\r\n?/gu,`
`))!==p.replace(/\r\n?/gu,`
`)&&T.sourceLanguage==="jass"),window.clearTimeout(a.current),T.conversionMode==="automatic"&&p.trim()&&!Wr(p)&&(a.current=window.setTimeout(()=>{const y=r.current;y.conversionMode==="automatic"&&wi(y,void 0,void 0,{automatic:!0})},600))}}),e==="jass"&&s.onDidPaste(()=>{const f=r.current,p=s.getValue();if(Wr(p)||Ha(p)==="lua"){f.setSourceLanguage("lua"),f.setNeedsConversion(!1),f.setStatus({kind:"info",message:"Pasted Lua."});return}f.setSourceLanguage("jass"),d(p),p.trim()&&(f.beginAutoOutputSession(f.activeTabId),(f.conversionMode==="paste"||f.conversionMode==="paste-copy")&&(window.clearTimeout(a.current),wi(f,p,void 0,{automatic:!0,pasteSession:!0,copy:f.conversionMode==="paste-copy"})))})}})})})]})}function Wy(){const e=z.useContext(wt),n=e.tabs.find(i=>i.id===e.activeTabId&&i.language==="jass"),t=e.tabs.filter(i=>i.language==="lua"),r=t.find(i=>i.id===e.activeLuaTabId)??t[0];return z.useEffect(()=>{r&&r.id!==e.activeLuaTabId&&e.activateLuaTab(r.id)},[r,e]),S.jsxs("div",{className:"editor-workspace",children:[S.jsx(zc,{language:"jass",tab:n}),S.jsx(zc,{language:"lua",tab:r})]})}const Yy=()=>{var t;const{status:e,setFocusLine:n}=z.useContext(wt);return S.jsx("div",{className:"editor-footer",children:S.jsxs("div",{className:`status-message status-${e.kind}`,role:"status","aria-live":"polite",children:[e.message,(t=e.lines)!=null&&t.length?S.jsxs("button",{type:"button",className:"status-diagnostic-link",onClick:()=>{var r;return n((r=e.lines)==null?void 0:r[0])},children:["View problematic line",e.lines.length>1?"s":""," (",e.lines.join(", "),")"]}):null]})})};const Ky=()=>{const{spacing:e,setSpacing:n,config:t,setConfig:r}=z.useContext(wt),[i,a]=z.useState(!1),o=z.useRef(null),l=z.useRef(null);return z.useEffect(()=>{var d;if(!i)return;const s=l.current,c=f=>{f.key==="Escape"&&a(!1)};return document.addEventListener("keydown",c,!0),(d=o.current)==null||d.focus(),()=>{document.removeEventListener("keydown",c,!0),s==null||s.focus()}},[i]),S.jsxs(S.Fragment,{children:[S.jsx("button",{ref:l,type:"button",className:"config-trigger","aria-label":"Open editor options","aria-expanded":i,"aria-haspopup":"dialog",title:"Editor options",onClick:()=>a(!0),children:S.jsx("span",{className:"config-icon","aria-hidden":"true",children:"⚙"})}),i&&Yl.createPortal(S.jsx("div",{className:"config-modal-backdrop",role:"presentation",onMouseDown:s=>{s.target===s.currentTarget&&a(!1)},children:S.jsxs("section",{className:"config-modal",role:"dialog","aria-modal":"true","aria-labelledby":"editor-options-title",onMouseDown:s=>s.stopPropagation(),children:[S.jsxs("header",{className:"config-modal-header",children:[S.jsxs("div",{children:[S.jsx("div",{className:"config-modal-kicker",children:"Configurables"}),S.jsx("h2",{id:"editor-options-title",children:"Editor options"})]}),S.jsx("button",{ref:o,type:"button",className:"config-modal-close","aria-label":"Close editor options",onClick:()=>a(!1),children:"×"})]}),S.jsxs("div",{className:"config-panel",children:[S.jsxs("label",{className:"config-label config-spacing-row",children:[S.jsx("span",{className:"spacing-text",children:"Spacing:"}),S.jsx("select",{value:e,onChange:s=>n(Number(s.target.value)),name:"spacing",className:"custom-select",children:[2,3,4,6,8].map(s=>S.jsx("option",{value:s,children:s},s))})]}),nh.map(s=>S.jsxs("label",{className:"form-check"+(s==="useAlias"?" form-check-suboption":""),children:[S.jsx("input",{type:"checkbox",className:"form-check-input",checked:t[s],disabled:s==="useAlias"&&!t.includeEmmy,onChange:()=>r(c=>({...c,[s]:!c[s]}))}),S.jsx("span",{className:"form-check-label option-label",children:Kl[s].label})]},s))]})]})}),document.body)]})},Jy=()=>{const e=z.useContext(wt),[n,t]=z.useState(!1),[r,i]=z.useState(!1),a=z.useRef(null),{missingDependencies:o,setMissingDependencies:l}=e,{codeInput:s,setCodeInput:c,setSourceLanguage:d,setNeedsConversion:f}=e,p=e.tabs.find(_=>_.id===e.activeTabId),T=z.useMemo(()=>p!=null&&p.sourceTabId?"lua":Ha(s),[p==null?void 0:p.sourceTabId,s]),E=e.tabs.filter(_=>_.sourceTabId),k=e.tabs.find(_=>_.id===e.activeLuaTabId&&_.language==="lua"),C=!!(k!=null&&k.source.trim()),m=e.tabs.filter(_=>_.language==="jass"&&_.source.trim()).some(_=>{var I,$;return(($=(I=e.tabs.find(N=>N.sourceTabId===_.id&&N.name===_.name))==null?void 0:I.sourceSnapshot)==null?void 0:$.replace(/\r\n?/gu,`
`))!==_.source.replace(/\r\n?/gu,`
`)}),h=T!=="lua"&&m,w=[{text:"Share",icon:"↗",compactLabel:"Share",title:"Copy or download generated Lua",clickHandler:()=>t(!0)},{text:"Add {zinc} wrapper",icon:"+",compactIcon:"{zinc}",compactLabel:"",title:"Wrap the current source in a Zinc block",clickHandler:()=>{c(`//! zinc
${s}
//! endzinc`),d("jass"),f(!0)}}],A=[{value:"automatic",label:"Convert automatically"},{value:"manual",label:"Convert manually"},{value:"paste",label:"Convert automatically on paste"},{value:"paste-copy",label:"Convert & copy on paste"}],b=_=>{e.setConversionMode(_),_==="manual"&&m&&wi(e)};return S.jsxs(S.Fragment,{children:[S.jsx("div",{className:"button-container",children:S.jsxs("div",{className:"button-row",role:"toolbar","aria-label":"Source actions",children:[S.jsxs("div",{className:"button-group button-group-primary",children:[S.jsxs("label",{className:"conversion-mode-control"+(h&&T==="jass"?" conversion-mode-ready":""),children:[S.jsx("select",{"aria-label":"Conversion mode",className:"conversion-mode-select btn btn-primary"+(h&&T==="jass"?" btn-recommended":""),value:e.conversionMode,onChange:_=>b(_.target.value),children:A.map(_=>S.jsx("option",{value:_.value,children:_.label},_.value))}),S.jsx("span",{className:"conversion-mode-chevron","aria-hidden":"true",children:"⌄"})]}),e.conversionMode==="manual"&&S.jsxs("button",{type:"button",className:"btn btn-primary convert-now"+(h?" btn-recommended":""),"aria-label":"Convert now",title:"Convert current source files to Lua",disabled:!h,onClick:()=>wi(e),children:[S.jsx("span",{"aria-hidden":"true",children:"↻"})," Convert"]}),S.jsxs("button",{type:"button","aria-label":"Share",title:"Copy or download generated Lua",ref:a,"aria-haspopup":"dialog",disabled:!C,className:"btn btn-primary"+(C?" btn-recommended":""),onClick:()=>t(!0),children:[S.jsx("span",{className:"action-icon","aria-hidden":"true",children:"↗"}),S.jsx("span",{className:"action-label",children:"Share"}),S.jsx("span",{className:"action-label-compact","aria-hidden":"true",children:"Share"})]})]}),S.jsxs("button",{type:"button",className:"mobile-menu-toggle","aria-label":"Open actions menu","aria-expanded":r,onClick:()=>i(_=>!_),children:[S.jsx("span",{}),S.jsx("span",{}),S.jsx("span",{})]}),S.jsxs("div",{className:"button-group button-group-utility"+(r?" mobile-menu-open":""),children:[w.slice(1).map(_=>S.jsxs("button",{type:"button","aria-label":_.text,title:_.title,disabled:T==="lua",className:"btn btn-primary btn-zinc",onClick:_.clickHandler,children:[S.jsx("span",{className:"action-icon","aria-hidden":"true","data-compact-icon":"compactIcon"in _?_.compactIcon:void 0,children:_.icon}),S.jsx("span",{className:"action-label",children:_.text}),S.jsx("span",{className:"action-label-compact","aria-hidden":"true",children:_.compactLabel})]},_.text)),S.jsx(Ky,{})]})]})}),n&&C&&S.jsx(xh,{tabs:E,onClose:()=>{var _;t(!1),(_=a.current)==null||_.focus()}}),o.length>0&&S.jsx("div",{className:"dependency-modal-backdrop",role:"presentation",children:S.jsxs("section",{className:"dependency-modal",role:"dialog","aria-modal":"true","aria-labelledby":"dependency-title",children:[S.jsx("button",{type:"button",className:"dependency-modal-close","aria-label":"Close",onClick:()=>l([]),children:"x"}),S.jsx("h2",{id:"dependency-title",children:"Required library missing"}),S.jsx("p",{children:"Conversion was stopped because these required libraries are not open in a source tab:"}),S.jsx("ul",{children:o.map(_=>S.jsx("li",{children:_},_))}),S.jsx("p",{children:"Add each dependency in a new tab, then convert again."}),S.jsx("button",{type:"button",onClick:()=>l([]),children:"OK"})]})})]})},Qy=()=>S.jsx("p",{children:"This page converts pasted vJASS or Zinc source into candidate Warcraft III Lua. It is a source transcompiler, not a map editor or whole-map migration tool. Paste source into the editor, review the generated Lua and annotations, then integrate and test it in a Lua-configured map. Choose automatic conversion as you type, conversion only on paste, conversion with a copy on paste, or manual conversion. Lua can be copied from its context menu or Share."}),Xy=()=>S.jsxs("div",{children:[S.jsx("p",{children:"This page is a source transcompiler. It does not currently open, modify, or save Warcraft III map files."}),S.jsxs("ul",{children:[S.jsx("li",{children:"A backup or version-controlled copy of the map."}),S.jsx("li",{children:"A Warcraft III version with Lua map support and a map whose script language is set to Lua in the World Editor."}),S.jsx("li",{children:"Manual review of generated Lua, including Warcraft API globals, initialization order, and runtime behavior."}),S.jsxs("li",{children:[S.jsx("a",{href:"https://github.com/BribeFromTheHive/Lua-Core/blob/main/vJass2Lua%20Runtime%20Plugin.lua",children:"The vJass2Lua Runtime Plugin"})," ","only when the generated code relies on its compatibility layer."]}),S.jsxs("li",{children:[S.jsx("a",{href:"https://www.hiveworkshop.com/threads/global-initialization.317099/",children:"Total Initialization"})," ","when the converted code relies on its initialization model."]})]})]}),Zy=()=>{const e="getmetatable('').__add = function(obj, obj2) return obj .. obj2 end";return S.jsxs(S.Fragment,{children:[S.jsxs("p",{children:[S.jsx("a",{href:"https://github.com/BribeFromTheHive/Lua-Core/blob/main/Global%20Variable%20Remapper.lua",children:"Global Variable Remapper"}),"is needed to replicate the functionality of public non-constant vJass variables. It allows the service to use non- prefixed variable names internally, while allowing read-and-write access externally to those who use the prefix."]}),S.jsx("hr",{}),S.jsx("p",{children:"Consider the following alternative to the vJass2Lua Runtime Plugin, particularly if you are only converting a vanilla JASS script:"}),S.jsx("ul",{children:S.jsx("li",{children:"Add the following snippet to the top trigger in your map. This can help address any string concatenation issues that might have been missed during the conversion process:"})}),S.jsx("br",{}),S.jsxs("div",{className:"input-group mb-3",children:[S.jsx("input",{type:"text",className:"form-control stringmt-input",value:e,readOnly:!0}),S.jsx("div",{className:"input-group-append",children:S.jsx("button",{type:"button",onClick:()=>navigator.clipboard.writeText(e).catch(console.error),className:"btn btn-primary",children:"Copy"})})]})]})},qy=()=>S.jsxs("ol",{children:[S.jsxs("li",{children:[S.jsx("strong",{children:"Q: What does vJass2Lua convert?"}),S.jsx("br",{}),"A: It converts pasted vJASS or Zinc source into candidate Lua source. It does not open a Warcraft III map, read a trigger tree, convert GUI triggers, resolve every map dependency, or write a finished map file. Review and test the generated Lua before using it in a map."]}),S.jsxs("li",{children:[S.jsx("strong",{children:"Q: Can I convert my entire map with this page?"}),S.jsx("br",{}),"A: No. The current tool has no .w3x/.w3m/.wtg import or export pipeline and cannot convert an entire map in one operation. Use it for source snippets or manually managed script sections."]}),S.jsxs("li",{children:[S.jsx("strong",{children:"Q: How do I enable Lua in a Warcraft III map?"}),S.jsx("br",{}),"A: This is a Warcraft III World Editor operation, separate from this page. On a backup copy, open Scenario > Map Options and select Lua in the Script Language dropdown. Blizzard’s Lua rollout notes say that maps using custom script must disable all custom triggers before conversion, so maps containing vJASS/custom script may require a staged migration rather than a simple switch. After switching, recreate or paste the reviewed Lua into the map’s Lua custom-script locations and test in-game."]}),S.jsxs("li",{children:[S.jsx("strong",{children:"Q: Does the runtime plugin make map conversion automatic?"}),S.jsx("br",{}),"A: No. The runtime plugin supplies compatibility behavior used by some generated Lua, such as struct/module-style support. It does not provide map-file access, trigger editing, GUI conversion, or dependency discovery. Its availability and compatibility still need to be verified for the target map and Warcraft III version."]}),S.jsxs("li",{children:[S.jsx("strong",{children:"Q: Can this page edit a HiveWE map directly?"}),S.jsx("br",{}),"A: Not currently. A browser page cannot safely write to a local HiveWE project or map without a local companion application and an explicit bridge. HiveWE’s current upstream feature list focuses on terrain, object, pathing, and related editor features; its README points to WC3 TypeScript as a separate trigger-editing tool. A direct integration would therefore require coordinated changes in the native editor and a local bridge API."]}),S.jsxs("li",{children:[S.jsx("strong",{children:"Q: What is the safest current workflow?"}),S.jsx("br",{}),"A: Keep the original map under version control or backups, export or copy one source unit at a time, convert it here, inspect the generated Lua and EmmyLua annotations, install any required runtime code, then test in a Lua-configured map. Treat warnings, undeclared API globals, initialization order, and runtime behavior as manual review items."]})]}),e0=`/*\r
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
`,n0=`//! zinc\r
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
`,t0=`library Table /* made by Bribe, special thanks to Vexorian & Nestharus, version 6\r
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
`,r0=`library Projectile requires Vector, optional ProjectileArt\r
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
endlibrary`,i0=`library Vector\r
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
endlibrary`,a0=[{name:"Damage Engine",source:e0},{name:"RetroFade",source:n0},{name:"Table",source:t0},{name:"Custom Projectiles",source:r0,dependencies:[i0]}],o0=()=>{const e=z.useContext(wt);return S.jsx("div",{className:"example-actions",children:a0.map(n=>S.jsx("button",{type:"button",className:"btn btn-primary",onClick:()=>wi(e,n.source,"dependencies"in n?n.dependencies:[]),children:n.name},n.name))})};const s0=()=>{const e={intro:{title:"Introduction",component:Qy},reqs:{title:"Requirements",component:Xy},opt:{title:"Optional",component:Zy},faq:{title:"FAQs",component:qy},examples:{title:"Examples",component:o0}},[n,t]=z.useState("intro");return S.jsxs("div",{className:"footer",children:[S.jsx("div",{className:"tab-buttons",role:"tablist","aria-label":"Information",children:Object.entries(e).map(([r,{title:i}])=>S.jsx("button",{type:"button",role:"tab","aria-selected":n===r,"aria-controls":`tab-panel-${r}`,className:n===r?"active":"",onClick:()=>t(r),children:i},r))}),S.jsx("div",{id:`tab-panel-${n}`,role:"tabpanel",className:"tab-panel",children:Wn.createElement(e[n].component)})]})};const l0=()=>{const e=pv();return S.jsx("div",{className:"app",children:S.jsxs(wt.Provider,{value:e,children:[S.jsxs("header",{className:"app-header",children:[S.jsxs("div",{className:"app-brand",children:[S.jsx("h1",{children:"vJass2Lua"}),S.jsx("p",{children:"Transcompile vJASS and Zinc into Warcraft III Lua."})]}),S.jsx(Jy,{})]}),S.jsx("div",{className:"editor-area",children:S.jsx(Wy,{})}),S.jsx(Yy,{}),S.jsx(s0,{})]})})};qo.createRoot(document.getElementById("root")).render(S.jsx(Wn.StrictMode,{children:S.jsx(l0,{})}));
