(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(i){if(i.ep)return;i.ep=!0;const a=t(i);fetch(i.href,a)}})();var po=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Fc(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Gc={exports:{}},Ba={},$c={exports:{}},te={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Si=Symbol.for("react.element"),qh=Symbol.for("react.portal"),eg=Symbol.for("react.fragment"),ng=Symbol.for("react.strict_mode"),tg=Symbol.for("react.profiler"),rg=Symbol.for("react.provider"),ig=Symbol.for("react.context"),ag=Symbol.for("react.forward_ref"),og=Symbol.for("react.suspense"),sg=Symbol.for("react.memo"),lg=Symbol.for("react.lazy"),cu=Symbol.iterator;function ug(e){return e===null||typeof e!="object"?null:(e=cu&&e[cu]||e["@@iterator"],typeof e=="function"?e:null)}var Hc={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Bc=Object.assign,Vc={};function Sr(e,n,t){this.props=e,this.context=n,this.refs=Vc,this.updater=t||Hc}Sr.prototype.isReactComponent={};Sr.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};Sr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Wc(){}Wc.prototype=Sr.prototype;function Zs(e,n,t){this.props=e,this.context=n,this.refs=Vc,this.updater=t||Hc}var qs=Zs.prototype=new Wc;qs.constructor=Zs;Bc(qs,Sr.prototype);qs.isPureReactComponent=!0;var du=Array.isArray,Yc=Object.prototype.hasOwnProperty,el={current:null},Kc={key:!0,ref:!0,__self:!0,__source:!0};function Jc(e,n,t){var r,i={},a=null,o=null;if(n!=null)for(r in n.ref!==void 0&&(o=n.ref),n.key!==void 0&&(a=""+n.key),n)Yc.call(n,r)&&!Kc.hasOwnProperty(r)&&(i[r]=n[r]);var s=arguments.length-2;if(s===1)i.children=t;else if(1<s){for(var l=Array(s),c=0;c<s;c++)l[c]=arguments[c+2];i.children=l}if(e&&e.defaultProps)for(r in s=e.defaultProps,s)i[r]===void 0&&(i[r]=s[r]);return{$$typeof:Si,type:e,key:a,ref:o,props:i,_owner:el.current}}function cg(e,n){return{$$typeof:Si,type:e.type,key:n,ref:e.ref,props:e.props,_owner:e._owner}}function nl(e){return typeof e=="object"&&e!==null&&e.$$typeof===Si}function dg(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var fu=/\/+/g;function mo(e,n){return typeof e=="object"&&e!==null&&e.key!=null?dg(""+e.key):n.toString(36)}function qi(e,n,t,r,i){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(a){case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case Si:case qh:o=!0}}if(o)return o=e,i=i(o),e=r===""?"."+mo(o,0):r,du(i)?(t="",e!=null&&(t=e.replace(fu,"$&/")+"/"),qi(i,n,t,"",function(c){return c})):i!=null&&(nl(i)&&(i=cg(i,t+(!i.key||o&&o.key===i.key?"":(""+i.key).replace(fu,"$&/")+"/")+e)),n.push(i)),1;if(o=0,r=r===""?".":r+":",du(e))for(var s=0;s<e.length;s++){a=e[s];var l=r+mo(a,s);o+=qi(a,n,t,l,i)}else if(l=ug(e),typeof l=="function")for(e=l.call(e),s=0;!(a=e.next()).done;)a=a.value,l=r+mo(a,s++),o+=qi(a,n,t,l,i);else if(a==="object")throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.");return o}function Pi(e,n,t){if(e==null)return e;var r=[],i=0;return qi(e,r,"","",function(a){return n.call(t,a,i++)}),r}function fg(e){if(e._status===-1){var n=e._result;n=n(),n.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var Ye={current:null},ea={transition:null},hg={ReactCurrentDispatcher:Ye,ReactCurrentBatchConfig:ea,ReactCurrentOwner:el};te.Children={map:Pi,forEach:function(e,n,t){Pi(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return Pi(e,function(){n++}),n},toArray:function(e){return Pi(e,function(n){return n})||[]},only:function(e){if(!nl(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};te.Component=Sr;te.Fragment=eg;te.Profiler=tg;te.PureComponent=Zs;te.StrictMode=ng;te.Suspense=og;te.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=hg;te.cloneElement=function(e,n,t){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Bc({},e.props),i=e.key,a=e.ref,o=e._owner;if(n!=null){if(n.ref!==void 0&&(a=n.ref,o=el.current),n.key!==void 0&&(i=""+n.key),e.type&&e.type.defaultProps)var s=e.type.defaultProps;for(l in n)Yc.call(n,l)&&!Kc.hasOwnProperty(l)&&(r[l]=n[l]===void 0&&s!==void 0?s[l]:n[l])}var l=arguments.length-2;if(l===1)r.children=t;else if(1<l){s=Array(l);for(var c=0;c<l;c++)s[c]=arguments[c+2];r.children=s}return{$$typeof:Si,type:e.type,key:i,ref:a,props:r,_owner:o}};te.createContext=function(e){return e={$$typeof:ig,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:rg,_context:e},e.Consumer=e};te.createElement=Jc;te.createFactory=function(e){var n=Jc.bind(null,e);return n.type=e,n};te.createRef=function(){return{current:null}};te.forwardRef=function(e){return{$$typeof:ag,render:e}};te.isValidElement=nl;te.lazy=function(e){return{$$typeof:lg,_payload:{_status:-1,_result:e},_init:fg}};te.memo=function(e,n){return{$$typeof:sg,type:e,compare:n===void 0?null:n}};te.startTransition=function(e){var n=ea.transition;ea.transition={};try{e()}finally{ea.transition=n}};te.unstable_act=function(){throw Error("act(...) is not supported in production builds of React.")};te.useCallback=function(e,n){return Ye.current.useCallback(e,n)};te.useContext=function(e){return Ye.current.useContext(e)};te.useDebugValue=function(){};te.useDeferredValue=function(e){return Ye.current.useDeferredValue(e)};te.useEffect=function(e,n){return Ye.current.useEffect(e,n)};te.useId=function(){return Ye.current.useId()};te.useImperativeHandle=function(e,n,t){return Ye.current.useImperativeHandle(e,n,t)};te.useInsertionEffect=function(e,n){return Ye.current.useInsertionEffect(e,n)};te.useLayoutEffect=function(e,n){return Ye.current.useLayoutEffect(e,n)};te.useMemo=function(e,n){return Ye.current.useMemo(e,n)};te.useReducer=function(e,n,t){return Ye.current.useReducer(e,n,t)};te.useRef=function(e){return Ye.current.useRef(e)};te.useState=function(e){return Ye.current.useState(e)};te.useSyncExternalStore=function(e,n,t){return Ye.current.useSyncExternalStore(e,n,t)};te.useTransition=function(){return Ye.current.useTransition()};te.version="18.2.0";$c.exports=te;var $=$c.exports;const Wn=Fc($);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gg=$,pg=Symbol.for("react.element"),mg=Symbol.for("react.fragment"),vg=Object.prototype.hasOwnProperty,yg=gg.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Tg={key:!0,ref:!0,__self:!0,__source:!0};function Qc(e,n,t){var r,i={},a=null,o=null;t!==void 0&&(a=""+t),n.key!==void 0&&(a=""+n.key),n.ref!==void 0&&(o=n.ref);for(r in n)vg.call(n,r)&&!Tg.hasOwnProperty(r)&&(i[r]=n[r]);if(e&&e.defaultProps)for(r in n=e.defaultProps,n)i[r]===void 0&&(i[r]=n[r]);return{$$typeof:pg,type:e,key:a,ref:o,props:i,_owner:yg.current}}Ba.Fragment=mg;Ba.jsx=Qc;Ba.jsxs=Qc;Gc.exports=Ba;var b=Gc.exports,Zo={},Xc={exports:{}},dn={},Zc={exports:{}},qc={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function n(x,p){var L=x.length;x.push(p);e:for(;0<L;){var R=L-1>>>1,P=x[R];if(0<i(P,p))x[R]=p,x[L]=P,L=R;else break e}}function t(x){return x.length===0?null:x[0]}function r(x){if(x.length===0)return null;var p=x[0],L=x.pop();if(L!==p){x[0]=L;e:for(var R=0,P=x.length,B=P>>>1;R<B;){var H=2*(R+1)-1,K=x[H],ne=H+1,Le=x[ne];if(0>i(K,L))ne<P&&0>i(Le,K)?(x[R]=Le,x[ne]=L,R=ne):(x[R]=K,x[H]=L,R=H);else if(ne<P&&0>i(Le,L))x[R]=Le,x[ne]=L,R=ne;else break e}}return p}function i(x,p){var L=x.sortIndex-p.sortIndex;return L!==0?L:x.id-p.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var l=[],c=[],d=1,f=null,g=3,T=!1,E=!1,k=!1,C=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,h=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function v(x){for(var p=t(c);p!==null;){if(p.callback===null)r(c);else if(p.startTime<=x)r(c),p.sortIndex=p.expirationTime,n(l,p);else break;p=t(c)}}function S(x){if(k=!1,v(x),!E)if(t(l)!==null)E=!0,j(_);else{var p=t(c);p!==null&&U(S,p.startTime-x)}}function _(x,p){E=!1,k&&(k=!1,y(I),I=-1),T=!0;var L=g;try{for(v(p),f=t(l);f!==null&&(!(f.expirationTime>p)||x&&!X());){var R=f.callback;if(typeof R=="function"){f.callback=null,g=f.priorityLevel;var P=R(f.expirationTime<=p);p=e.unstable_now(),typeof P=="function"?f.callback=P:f===t(l)&&r(l),v(p)}else r(l);f=t(l)}if(f!==null)var B=!0;else{var H=t(c);H!==null&&U(S,H.startTime-p),B=!1}return B}finally{f=null,g=L,T=!1}}var A=!1,w=null,I=-1,V=5,N=-1;function X(){return!(e.unstable_now()-N<V)}function W(){if(w!==null){var x=e.unstable_now();N=x;var p=!0;try{p=w(!0,x)}finally{p?F():(A=!1,w=null)}}else A=!1}var F;if(typeof h=="function")F=function(){h(W)};else if(typeof MessageChannel<"u"){var z=new MessageChannel,O=z.port2;z.port1.onmessage=W,F=function(){O.postMessage(null)}}else F=function(){C(W,0)};function j(x){w=x,A||(A=!0,F())}function U(x,p){I=C(function(){x(e.unstable_now())},p)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(x){x.callback=null},e.unstable_continueExecution=function(){E||T||(E=!0,j(_))},e.unstable_forceFrameRate=function(x){0>x||125<x?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):V=0<x?Math.floor(1e3/x):5},e.unstable_getCurrentPriorityLevel=function(){return g},e.unstable_getFirstCallbackNode=function(){return t(l)},e.unstable_next=function(x){switch(g){case 1:case 2:case 3:var p=3;break;default:p=g}var L=g;g=p;try{return x()}finally{g=L}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(x,p){switch(x){case 1:case 2:case 3:case 4:case 5:break;default:x=3}var L=g;g=x;try{return p()}finally{g=L}},e.unstable_scheduleCallback=function(x,p,L){var R=e.unstable_now();switch(typeof L=="object"&&L!==null?(L=L.delay,L=typeof L=="number"&&0<L?R+L:R):L=R,x){case 1:var P=-1;break;case 2:P=250;break;case 5:P=1073741823;break;case 4:P=1e4;break;default:P=5e3}return P=L+P,x={id:d++,callback:p,priorityLevel:x,startTime:L,expirationTime:P,sortIndex:-1},L>R?(x.sortIndex=L,n(c,x),t(l)===null&&x===t(c)&&(k?(y(I),I=-1):k=!0,U(S,L-R))):(x.sortIndex=P,n(l,x),E||T||(E=!0,j(_))),x},e.unstable_shouldYield=X,e.unstable_wrapCallback=function(x){var p=g;return function(){var L=g;g=p;try{return x.apply(this,arguments)}finally{g=L}}}})(qc);Zc.exports=qc;var Eg=Zc.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ed=$,cn=Eg;function G(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,t=1;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var nd=new Set,oi={};function Ht(e,n){pr(e,n),pr(e+"Capture",n)}function pr(e,n){for(oi[e]=n,e=0;e<n.length;e++)nd.add(n[e])}var Kn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),qo=Object.prototype.hasOwnProperty,_g=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,hu={},gu={};function kg(e){return qo.call(gu,e)?!0:qo.call(hu,e)?!1:_g.test(e)?gu[e]=!0:(hu[e]=!0,!1)}function xg(e,n,t,r){if(t!==null&&t.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return r?!1:t!==null?!t.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Sg(e,n,t,r){if(n===null||typeof n>"u"||xg(e,n,t,r))return!0;if(r)return!1;if(t!==null)switch(t.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function Ke(e,n,t,r,i,a,o){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=t,this.propertyName=e,this.type=n,this.sanitizeURL=a,this.removeEmptyString=o}var Ue={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Ue[e]=new Ke(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];Ue[n]=new Ke(n,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Ue[e]=new Ke(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Ue[e]=new Ke(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Ue[e]=new Ke(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Ue[e]=new Ke(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Ue[e]=new Ke(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Ue[e]=new Ke(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Ue[e]=new Ke(e,5,!1,e.toLowerCase(),null,!1,!1)});var tl=/[\-:]([a-z])/g;function rl(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(tl,rl);Ue[n]=new Ke(n,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(tl,rl);Ue[n]=new Ke(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(tl,rl);Ue[n]=new Ke(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Ue[e]=new Ke(e,1,!1,e.toLowerCase(),null,!1,!1)});Ue.xlinkHref=new Ke("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Ue[e]=new Ke(e,1,!1,e.toLowerCase(),null,!0,!0)});function il(e,n,t,r){var i=Ue.hasOwnProperty(n)?Ue[n]:null;(i!==null?i.type!==0:r||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(Sg(n,t,i,r)&&(t=null),r||i===null?kg(n)&&(t===null?e.removeAttribute(n):e.setAttribute(n,""+t)):i.mustUseProperty?e[i.propertyName]=t===null?i.type===3?!1:"":t:(n=i.attributeName,r=i.attributeNamespace,t===null?e.removeAttribute(n):(i=i.type,t=i===3||i===4&&t===!0?"":""+t,r?e.setAttributeNS(r,n,t):e.setAttribute(n,t))))}var qn=ed.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Mi=Symbol.for("react.element"),Jt=Symbol.for("react.portal"),Qt=Symbol.for("react.fragment"),al=Symbol.for("react.strict_mode"),es=Symbol.for("react.profiler"),td=Symbol.for("react.provider"),rd=Symbol.for("react.context"),ol=Symbol.for("react.forward_ref"),ns=Symbol.for("react.suspense"),ts=Symbol.for("react.suspense_list"),sl=Symbol.for("react.memo"),it=Symbol.for("react.lazy"),id=Symbol.for("react.offscreen"),pu=Symbol.iterator;function Cr(e){return e===null||typeof e!="object"?null:(e=pu&&e[pu]||e["@@iterator"],typeof e=="function"?e:null)}var _e=Object.assign,vo;function Gr(e){if(vo===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);vo=n&&n[1]||""}return`
`+vo+e}var yo=!1;function To(e,n){if(!e||yo)return"";yo=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(c){var r=c}Reflect.construct(e,[],n)}else{try{n.call()}catch(c){r=c}e.call(n.prototype)}else{try{throw Error()}catch(c){r=c}e()}}catch(c){if(c&&r&&typeof c.stack=="string"){for(var i=c.stack.split(`
`),a=r.stack.split(`
`),o=i.length-1,s=a.length-1;1<=o&&0<=s&&i[o]!==a[s];)s--;for(;1<=o&&0<=s;o--,s--)if(i[o]!==a[s]){if(o!==1||s!==1)do if(o--,s--,0>s||i[o]!==a[s]){var l=`
`+i[o].replace(" at new "," at ");return e.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",e.displayName)),l}while(1<=o&&0<=s);break}}}finally{yo=!1,Error.prepareStackTrace=t}return(e=e?e.displayName||e.name:"")?Gr(e):""}function wg(e){switch(e.tag){case 5:return Gr(e.type);case 16:return Gr("Lazy");case 13:return Gr("Suspense");case 19:return Gr("SuspenseList");case 0:case 2:case 15:return e=To(e.type,!1),e;case 11:return e=To(e.type.render,!1),e;case 1:return e=To(e.type,!0),e;default:return""}}function rs(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Qt:return"Fragment";case Jt:return"Portal";case es:return"Profiler";case al:return"StrictMode";case ns:return"Suspense";case ts:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case rd:return(e.displayName||"Context")+".Consumer";case td:return(e._context.displayName||"Context")+".Provider";case ol:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case sl:return n=e.displayName||null,n!==null?n:rs(e.type)||"Memo";case it:n=e._payload,e=e._init;try{return rs(e(n))}catch{}}return null}function Ag(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return rs(n);case 8:return n===al?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function Et(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ad(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function bg(e){var n=ad(e)?"checked":"value",t=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),r=""+e[n];if(!e.hasOwnProperty(n)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var i=t.get,a=t.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return i.call(this)},set:function(o){r=""+o,a.call(this,o)}}),Object.defineProperty(e,n,{enumerable:t.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Oi(e){e._valueTracker||(e._valueTracker=bg(e))}function od(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),r="";return e&&(r=ad(e)?e.checked?"true":"false":e.value),e=r,e!==t?(n.setValue(e),!0):!1}function fa(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function is(e,n){var t=n.checked;return _e({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??e._wrapperState.initialChecked})}function mu(e,n){var t=n.defaultValue==null?"":n.defaultValue,r=n.checked!=null?n.checked:n.defaultChecked;t=Et(n.value!=null?n.value:t),e._wrapperState={initialChecked:r,initialValue:t,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function sd(e,n){n=n.checked,n!=null&&il(e,"checked",n,!1)}function as(e,n){sd(e,n);var t=Et(n.value),r=n.type;if(t!=null)r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+t):e.value!==""+t&&(e.value=""+t);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?os(e,n.type,t):n.hasOwnProperty("defaultValue")&&os(e,n.type,Et(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function vu(e,n,t){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var r=n.type;if(!(r!=="submit"&&r!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,t||n===e.value||(e.value=n),e.defaultValue=n}t=e.name,t!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,t!==""&&(e.name=t)}function os(e,n,t){(n!=="number"||fa(e.ownerDocument)!==e)&&(t==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+t&&(e.defaultValue=""+t))}var $r=Array.isArray;function ur(e,n,t,r){if(e=e.options,n){n={};for(var i=0;i<t.length;i++)n["$"+t[i]]=!0;for(t=0;t<e.length;t++)i=n.hasOwnProperty("$"+e[t].value),e[t].selected!==i&&(e[t].selected=i),i&&r&&(e[t].defaultSelected=!0)}else{for(t=""+Et(t),n=null,i=0;i<e.length;i++){if(e[i].value===t){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}n!==null||e[i].disabled||(n=e[i])}n!==null&&(n.selected=!0)}}function ss(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(G(91));return _e({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function yu(e,n){var t=n.value;if(t==null){if(t=n.children,n=n.defaultValue,t!=null){if(n!=null)throw Error(G(92));if($r(t)){if(1<t.length)throw Error(G(93));t=t[0]}n=t}n==null&&(n=""),t=n}e._wrapperState={initialValue:Et(t)}}function ld(e,n){var t=Et(n.value),r=Et(n.defaultValue);t!=null&&(t=""+t,t!==e.value&&(e.value=t),n.defaultValue==null&&e.defaultValue!==t&&(e.defaultValue=t)),r!=null&&(e.defaultValue=""+r)}function Tu(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function ud(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ls(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?ud(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var ji,cd=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,t,r,i){MSApp.execUnsafeLocalFunction(function(){return e(n,t,r,i)})}:e}(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(ji=ji||document.createElement("div"),ji.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=ji.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function si(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var Yr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Dg=["Webkit","ms","Moz","O"];Object.keys(Yr).forEach(function(e){Dg.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),Yr[n]=Yr[e]})});function dd(e,n,t){return n==null||typeof n=="boolean"||n===""?"":t||typeof n!="number"||n===0||Yr.hasOwnProperty(e)&&Yr[e]?(""+n).trim():n+"px"}function fd(e,n){e=e.style;for(var t in n)if(n.hasOwnProperty(t)){var r=t.indexOf("--")===0,i=dd(t,n[t],r);t==="float"&&(t="cssFloat"),r?e.setProperty(t,i):e[t]=i}}var Ig=_e({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function us(e,n){if(n){if(Ig[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(G(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(G(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(G(61))}if(n.style!=null&&typeof n.style!="object")throw Error(G(62))}}function cs(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ds=null;function ll(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var fs=null,cr=null,dr=null;function Eu(e){if(e=bi(e)){if(typeof fs!="function")throw Error(G(280));var n=e.stateNode;n&&(n=Ja(n),fs(e.stateNode,e.type,n))}}function hd(e){cr?dr?dr.push(e):dr=[e]:cr=e}function gd(){if(cr){var e=cr,n=dr;if(dr=cr=null,Eu(e),n)for(e=0;e<n.length;e++)Eu(n[e])}}function pd(e,n){return e(n)}function md(){}var Eo=!1;function vd(e,n,t){if(Eo)return e(n,t);Eo=!0;try{return pd(e,n,t)}finally{Eo=!1,(cr!==null||dr!==null)&&(md(),gd())}}function li(e,n){var t=e.stateNode;if(t===null)return null;var r=Ja(t);if(r===null)return null;t=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(G(231,n,typeof t));return t}var hs=!1;if(Kn)try{var Rr={};Object.defineProperty(Rr,"passive",{get:function(){hs=!0}}),window.addEventListener("test",Rr,Rr),window.removeEventListener("test",Rr,Rr)}catch{hs=!1}function Lg(e,n,t,r,i,a,o,s,l){var c=Array.prototype.slice.call(arguments,3);try{n.apply(t,c)}catch(d){this.onError(d)}}var Kr=!1,ha=null,ga=!1,gs=null,Cg={onError:function(e){Kr=!0,ha=e}};function Rg(e,n,t,r,i,a,o,s,l){Kr=!1,ha=null,Lg.apply(Cg,arguments)}function Ng(e,n,t,r,i,a,o,s,l){if(Rg.apply(this,arguments),Kr){if(Kr){var c=ha;Kr=!1,ha=null}else throw Error(G(198));ga||(ga=!0,gs=c)}}function Bt(e){var n=e,t=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,n.flags&4098&&(t=n.return),e=n.return;while(e)}return n.tag===3?t:null}function yd(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function _u(e){if(Bt(e)!==e)throw Error(G(188))}function Pg(e){var n=e.alternate;if(!n){if(n=Bt(e),n===null)throw Error(G(188));return n!==e?null:e}for(var t=e,r=n;;){var i=t.return;if(i===null)break;var a=i.alternate;if(a===null){if(r=i.return,r!==null){t=r;continue}break}if(i.child===a.child){for(a=i.child;a;){if(a===t)return _u(i),e;if(a===r)return _u(i),n;a=a.sibling}throw Error(G(188))}if(t.return!==r.return)t=i,r=a;else{for(var o=!1,s=i.child;s;){if(s===t){o=!0,t=i,r=a;break}if(s===r){o=!0,r=i,t=a;break}s=s.sibling}if(!o){for(s=a.child;s;){if(s===t){o=!0,t=a,r=i;break}if(s===r){o=!0,r=a,t=i;break}s=s.sibling}if(!o)throw Error(G(189))}}if(t.alternate!==r)throw Error(G(190))}if(t.tag!==3)throw Error(G(188));return t.stateNode.current===t?e:n}function Td(e){return e=Pg(e),e!==null?Ed(e):null}function Ed(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=Ed(e);if(n!==null)return n;e=e.sibling}return null}var _d=cn.unstable_scheduleCallback,ku=cn.unstable_cancelCallback,Mg=cn.unstable_shouldYield,Og=cn.unstable_requestPaint,xe=cn.unstable_now,jg=cn.unstable_getCurrentPriorityLevel,ul=cn.unstable_ImmediatePriority,kd=cn.unstable_UserBlockingPriority,pa=cn.unstable_NormalPriority,Ug=cn.unstable_LowPriority,xd=cn.unstable_IdlePriority,Va=null,Nn=null;function zg(e){if(Nn&&typeof Nn.onCommitFiberRoot=="function")try{Nn.onCommitFiberRoot(Va,e,void 0,(e.current.flags&128)===128)}catch{}}var Sn=Math.clz32?Math.clz32:$g,Fg=Math.log,Gg=Math.LN2;function $g(e){return e>>>=0,e===0?32:31-(Fg(e)/Gg|0)|0}var Ui=64,zi=4194304;function Hr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function ma(e,n){var t=e.pendingLanes;if(t===0)return 0;var r=0,i=e.suspendedLanes,a=e.pingedLanes,o=t&268435455;if(o!==0){var s=o&~i;s!==0?r=Hr(s):(a&=o,a!==0&&(r=Hr(a)))}else o=t&~i,o!==0?r=Hr(o):a!==0&&(r=Hr(a));if(r===0)return 0;if(n!==0&&n!==r&&!(n&i)&&(i=r&-r,a=n&-n,i>=a||i===16&&(a&4194240)!==0))return n;if(r&4&&(r|=t&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=r;0<n;)t=31-Sn(n),i=1<<t,r|=e[t],n&=~i;return r}function Hg(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Bg(e,n){for(var t=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes;0<a;){var o=31-Sn(a),s=1<<o,l=i[o];l===-1?(!(s&t)||s&r)&&(i[o]=Hg(s,n)):l<=n&&(e.expiredLanes|=s),a&=~s}}function ps(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Sd(){var e=Ui;return Ui<<=1,!(Ui&4194240)&&(Ui=64),e}function _o(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function wi(e,n,t){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-Sn(n),e[n]=t}function Vg(e,n){var t=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<t;){var i=31-Sn(t),a=1<<i;n[i]=0,r[i]=-1,e[i]=-1,t&=~a}}function cl(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var r=31-Sn(t),i=1<<r;i&n|e[r]&n&&(e[r]|=n),t&=~i}}var oe=0;function wd(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Ad,dl,bd,Dd,Id,ms=!1,Fi=[],dt=null,ft=null,ht=null,ui=new Map,ci=new Map,ot=[],Wg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function xu(e,n){switch(e){case"focusin":case"focusout":dt=null;break;case"dragenter":case"dragleave":ft=null;break;case"mouseover":case"mouseout":ht=null;break;case"pointerover":case"pointerout":ui.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ci.delete(n.pointerId)}}function Nr(e,n,t,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:n,domEventName:t,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},n!==null&&(n=bi(n),n!==null&&dl(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,i!==null&&n.indexOf(i)===-1&&n.push(i),e)}function Yg(e,n,t,r,i){switch(n){case"focusin":return dt=Nr(dt,e,n,t,r,i),!0;case"dragenter":return ft=Nr(ft,e,n,t,r,i),!0;case"mouseover":return ht=Nr(ht,e,n,t,r,i),!0;case"pointerover":var a=i.pointerId;return ui.set(a,Nr(ui.get(a)||null,e,n,t,r,i)),!0;case"gotpointercapture":return a=i.pointerId,ci.set(a,Nr(ci.get(a)||null,e,n,t,r,i)),!0}return!1}function Ld(e){var n=Ct(e.target);if(n!==null){var t=Bt(n);if(t!==null){if(n=t.tag,n===13){if(n=yd(t),n!==null){e.blockedOn=n,Id(e.priority,function(){bd(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function na(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=vs(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(t===null){t=e.nativeEvent;var r=new t.constructor(t.type,t);ds=r,t.target.dispatchEvent(r),ds=null}else return n=bi(t),n!==null&&dl(n),e.blockedOn=t,!1;n.shift()}return!0}function Su(e,n,t){na(e)&&t.delete(n)}function Kg(){ms=!1,dt!==null&&na(dt)&&(dt=null),ft!==null&&na(ft)&&(ft=null),ht!==null&&na(ht)&&(ht=null),ui.forEach(Su),ci.forEach(Su)}function Pr(e,n){e.blockedOn===n&&(e.blockedOn=null,ms||(ms=!0,cn.unstable_scheduleCallback(cn.unstable_NormalPriority,Kg)))}function di(e){function n(i){return Pr(i,e)}if(0<Fi.length){Pr(Fi[0],e);for(var t=1;t<Fi.length;t++){var r=Fi[t];r.blockedOn===e&&(r.blockedOn=null)}}for(dt!==null&&Pr(dt,e),ft!==null&&Pr(ft,e),ht!==null&&Pr(ht,e),ui.forEach(n),ci.forEach(n),t=0;t<ot.length;t++)r=ot[t],r.blockedOn===e&&(r.blockedOn=null);for(;0<ot.length&&(t=ot[0],t.blockedOn===null);)Ld(t),t.blockedOn===null&&ot.shift()}var fr=qn.ReactCurrentBatchConfig,va=!0;function Jg(e,n,t,r){var i=oe,a=fr.transition;fr.transition=null;try{oe=1,fl(e,n,t,r)}finally{oe=i,fr.transition=a}}function Qg(e,n,t,r){var i=oe,a=fr.transition;fr.transition=null;try{oe=4,fl(e,n,t,r)}finally{oe=i,fr.transition=a}}function fl(e,n,t,r){if(va){var i=vs(e,n,t,r);if(i===null)Co(e,n,r,ya,t),xu(e,r);else if(Yg(i,e,n,t,r))r.stopPropagation();else if(xu(e,r),n&4&&-1<Wg.indexOf(e)){for(;i!==null;){var a=bi(i);if(a!==null&&Ad(a),a=vs(e,n,t,r),a===null&&Co(e,n,r,ya,t),a===i)break;i=a}i!==null&&r.stopPropagation()}else Co(e,n,r,null,t)}}var ya=null;function vs(e,n,t,r){if(ya=null,e=ll(r),e=Ct(e),e!==null)if(n=Bt(e),n===null)e=null;else if(t=n.tag,t===13){if(e=yd(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return ya=e,null}function Cd(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(jg()){case ul:return 1;case kd:return 4;case pa:case Ug:return 16;case xd:return 536870912;default:return 16}default:return 16}}var ut=null,hl=null,ta=null;function Rd(){if(ta)return ta;var e,n=hl,t=n.length,r,i="value"in ut?ut.value:ut.textContent,a=i.length;for(e=0;e<t&&n[e]===i[e];e++);var o=t-e;for(r=1;r<=o&&n[t-r]===i[a-r];r++);return ta=i.slice(e,1<r?1-r:void 0)}function ra(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Gi(){return!0}function wu(){return!1}function fn(e){function n(t,r,i,a,o){this._reactName=t,this._targetInst=i,this.type=r,this.nativeEvent=a,this.target=o,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(t=e[s],this[s]=t?t(a):a[s]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?Gi:wu,this.isPropagationStopped=wu,this}return _e(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Gi)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Gi)},persist:function(){},isPersistent:Gi}),n}var wr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},gl=fn(wr),Ai=_e({},wr,{view:0,detail:0}),Xg=fn(Ai),ko,xo,Mr,Wa=_e({},Ai,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:pl,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Mr&&(Mr&&e.type==="mousemove"?(ko=e.screenX-Mr.screenX,xo=e.screenY-Mr.screenY):xo=ko=0,Mr=e),ko)},movementY:function(e){return"movementY"in e?e.movementY:xo}}),Au=fn(Wa),Zg=_e({},Wa,{dataTransfer:0}),qg=fn(Zg),ep=_e({},Ai,{relatedTarget:0}),So=fn(ep),np=_e({},wr,{animationName:0,elapsedTime:0,pseudoElement:0}),tp=fn(np),rp=_e({},wr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),ip=fn(rp),ap=_e({},wr,{data:0}),bu=fn(ap),op={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},sp={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},lp={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function up(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=lp[e])?!!n[e]:!1}function pl(){return up}var cp=_e({},Ai,{key:function(e){if(e.key){var n=op[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=ra(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?sp[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:pl,charCode:function(e){return e.type==="keypress"?ra(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ra(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),dp=fn(cp),fp=_e({},Wa,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Du=fn(fp),hp=_e({},Ai,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:pl}),gp=fn(hp),pp=_e({},wr,{propertyName:0,elapsedTime:0,pseudoElement:0}),mp=fn(pp),vp=_e({},Wa,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),yp=fn(vp),Tp=[9,13,27,32],ml=Kn&&"CompositionEvent"in window,Jr=null;Kn&&"documentMode"in document&&(Jr=document.documentMode);var Ep=Kn&&"TextEvent"in window&&!Jr,Nd=Kn&&(!ml||Jr&&8<Jr&&11>=Jr),Iu=String.fromCharCode(32),Lu=!1;function Pd(e,n){switch(e){case"keyup":return Tp.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Md(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Xt=!1;function _p(e,n){switch(e){case"compositionend":return Md(n);case"keypress":return n.which!==32?null:(Lu=!0,Iu);case"textInput":return e=n.data,e===Iu&&Lu?null:e;default:return null}}function kp(e,n){if(Xt)return e==="compositionend"||!ml&&Pd(e,n)?(e=Rd(),ta=hl=ut=null,Xt=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Nd&&n.locale!=="ko"?null:n.data;default:return null}}var xp={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Cu(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!xp[e.type]:n==="textarea"}function Od(e,n,t,r){hd(r),n=Ta(n,"onChange"),0<n.length&&(t=new gl("onChange","change",null,t,r),e.push({event:t,listeners:n}))}var Qr=null,fi=null;function Sp(e){Yd(e,0)}function Ya(e){var n=er(e);if(od(n))return e}function wp(e,n){if(e==="change")return n}var jd=!1;if(Kn){var wo;if(Kn){var Ao="oninput"in document;if(!Ao){var Ru=document.createElement("div");Ru.setAttribute("oninput","return;"),Ao=typeof Ru.oninput=="function"}wo=Ao}else wo=!1;jd=wo&&(!document.documentMode||9<document.documentMode)}function Nu(){Qr&&(Qr.detachEvent("onpropertychange",Ud),fi=Qr=null)}function Ud(e){if(e.propertyName==="value"&&Ya(fi)){var n=[];Od(n,fi,e,ll(e)),vd(Sp,n)}}function Ap(e,n,t){e==="focusin"?(Nu(),Qr=n,fi=t,Qr.attachEvent("onpropertychange",Ud)):e==="focusout"&&Nu()}function bp(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ya(fi)}function Dp(e,n){if(e==="click")return Ya(n)}function Ip(e,n){if(e==="input"||e==="change")return Ya(n)}function Lp(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var An=typeof Object.is=="function"?Object.is:Lp;function hi(e,n){if(An(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(r=0;r<t.length;r++){var i=t[r];if(!qo.call(n,i)||!An(e[i],n[i]))return!1}return!0}function Pu(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Mu(e,n){var t=Pu(e);e=0;for(var r;t;){if(t.nodeType===3){if(r=e+t.textContent.length,e<=n&&r>=n)return{node:t,offset:n-e};e=r}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Pu(t)}}function zd(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?zd(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Fd(){for(var e=window,n=fa();n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=fa(e.document)}return n}function vl(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function Cp(e){var n=Fd(),t=e.focusedElem,r=e.selectionRange;if(n!==t&&t&&t.ownerDocument&&zd(t.ownerDocument.documentElement,t)){if(r!==null&&vl(t)){if(n=r.start,e=r.end,e===void 0&&(e=n),"selectionStart"in t)t.selectionStart=n,t.selectionEnd=Math.min(e,t.value.length);else if(e=(n=t.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var i=t.textContent.length,a=Math.min(r.start,i);r=r.end===void 0?a:Math.min(r.end,i),!e.extend&&a>r&&(i=r,r=a,a=i),i=Mu(t,a);var o=Mu(t,r);i&&o&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(n=n.createRange(),n.setStart(i.node,i.offset),e.removeAllRanges(),a>r?(e.addRange(n),e.extend(o.node,o.offset)):(n.setEnd(o.node,o.offset),e.addRange(n)))}}for(n=[],e=t;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<n.length;t++)e=n[t],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Rp=Kn&&"documentMode"in document&&11>=document.documentMode,Zt=null,ys=null,Xr=null,Ts=!1;function Ou(e,n,t){var r=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Ts||Zt==null||Zt!==fa(r)||(r=Zt,"selectionStart"in r&&vl(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Xr&&hi(Xr,r)||(Xr=r,r=Ta(ys,"onSelect"),0<r.length&&(n=new gl("onSelect","select",null,n,t),e.push({event:n,listeners:r}),n.target=Zt)))}function $i(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var qt={animationend:$i("Animation","AnimationEnd"),animationiteration:$i("Animation","AnimationIteration"),animationstart:$i("Animation","AnimationStart"),transitionend:$i("Transition","TransitionEnd")},bo={},Gd={};Kn&&(Gd=document.createElement("div").style,"AnimationEvent"in window||(delete qt.animationend.animation,delete qt.animationiteration.animation,delete qt.animationstart.animation),"TransitionEvent"in window||delete qt.transitionend.transition);function Ka(e){if(bo[e])return bo[e];if(!qt[e])return e;var n=qt[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in Gd)return bo[e]=n[t];return e}var $d=Ka("animationend"),Hd=Ka("animationiteration"),Bd=Ka("animationstart"),Vd=Ka("transitionend"),Wd=new Map,ju="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function kt(e,n){Wd.set(e,n),Ht(n,[e])}for(var Do=0;Do<ju.length;Do++){var Io=ju[Do],Np=Io.toLowerCase(),Pp=Io[0].toUpperCase()+Io.slice(1);kt(Np,"on"+Pp)}kt($d,"onAnimationEnd");kt(Hd,"onAnimationIteration");kt(Bd,"onAnimationStart");kt("dblclick","onDoubleClick");kt("focusin","onFocus");kt("focusout","onBlur");kt(Vd,"onTransitionEnd");pr("onMouseEnter",["mouseout","mouseover"]);pr("onMouseLeave",["mouseout","mouseover"]);pr("onPointerEnter",["pointerout","pointerover"]);pr("onPointerLeave",["pointerout","pointerover"]);Ht("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ht("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ht("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ht("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ht("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ht("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Br="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Mp=new Set("cancel close invalid load scroll toggle".split(" ").concat(Br));function Uu(e,n,t){var r=e.type||"unknown-event";e.currentTarget=t,Ng(r,n,void 0,e),e.currentTarget=null}function Yd(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var r=e[t],i=r.event;r=r.listeners;e:{var a=void 0;if(n)for(var o=r.length-1;0<=o;o--){var s=r[o],l=s.instance,c=s.currentTarget;if(s=s.listener,l!==a&&i.isPropagationStopped())break e;Uu(i,s,c),a=l}else for(o=0;o<r.length;o++){if(s=r[o],l=s.instance,c=s.currentTarget,s=s.listener,l!==a&&i.isPropagationStopped())break e;Uu(i,s,c),a=l}}}if(ga)throw e=gs,ga=!1,gs=null,e}function ge(e,n){var t=n[Ss];t===void 0&&(t=n[Ss]=new Set);var r=e+"__bubble";t.has(r)||(Kd(n,e,2,!1),t.add(r))}function Lo(e,n,t){var r=0;n&&(r|=4),Kd(t,e,r,n)}var Hi="_reactListening"+Math.random().toString(36).slice(2);function gi(e){if(!e[Hi]){e[Hi]=!0,nd.forEach(function(t){t!=="selectionchange"&&(Mp.has(t)||Lo(t,!1,e),Lo(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Hi]||(n[Hi]=!0,Lo("selectionchange",!1,n))}}function Kd(e,n,t,r){switch(Cd(n)){case 1:var i=Jg;break;case 4:i=Qg;break;default:i=fl}t=i.bind(null,n,t,e),i=void 0,!hs||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(i=!0),r?i!==void 0?e.addEventListener(n,t,{capture:!0,passive:i}):e.addEventListener(n,t,!0):i!==void 0?e.addEventListener(n,t,{passive:i}):e.addEventListener(n,t,!1)}function Co(e,n,t,r,i){var a=r;if(!(n&1)&&!(n&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===i||s.nodeType===8&&s.parentNode===i)break;if(o===4)for(o=r.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===i||l.nodeType===8&&l.parentNode===i))return;o=o.return}for(;s!==null;){if(o=Ct(s),o===null)return;if(l=o.tag,l===5||l===6){r=a=o;continue e}s=s.parentNode}}r=r.return}vd(function(){var c=a,d=ll(t),f=[];e:{var g=Wd.get(e);if(g!==void 0){var T=gl,E=e;switch(e){case"keypress":if(ra(t)===0)break e;case"keydown":case"keyup":T=dp;break;case"focusin":E="focus",T=So;break;case"focusout":E="blur",T=So;break;case"beforeblur":case"afterblur":T=So;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":T=Au;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":T=qg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":T=gp;break;case $d:case Hd:case Bd:T=tp;break;case Vd:T=mp;break;case"scroll":T=Xg;break;case"wheel":T=yp;break;case"copy":case"cut":case"paste":T=ip;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":T=Du}var k=(n&4)!==0,C=!k&&e==="scroll",y=k?g!==null?g+"Capture":null:g;k=[];for(var h=c,v;h!==null;){v=h;var S=v.stateNode;if(v.tag===5&&S!==null&&(v=S,y!==null&&(S=li(h,y),S!=null&&k.push(pi(h,S,v)))),C)break;h=h.return}0<k.length&&(g=new T(g,E,null,t,d),f.push({event:g,listeners:k}))}}if(!(n&7)){e:{if(g=e==="mouseover"||e==="pointerover",T=e==="mouseout"||e==="pointerout",g&&t!==ds&&(E=t.relatedTarget||t.fromElement)&&(Ct(E)||E[Jn]))break e;if((T||g)&&(g=d.window===d?d:(g=d.ownerDocument)?g.defaultView||g.parentWindow:window,T?(E=t.relatedTarget||t.toElement,T=c,E=E?Ct(E):null,E!==null&&(C=Bt(E),E!==C||E.tag!==5&&E.tag!==6)&&(E=null)):(T=null,E=c),T!==E)){if(k=Au,S="onMouseLeave",y="onMouseEnter",h="mouse",(e==="pointerout"||e==="pointerover")&&(k=Du,S="onPointerLeave",y="onPointerEnter",h="pointer"),C=T==null?g:er(T),v=E==null?g:er(E),g=new k(S,h+"leave",T,t,d),g.target=C,g.relatedTarget=v,S=null,Ct(d)===c&&(k=new k(y,h+"enter",E,t,d),k.target=v,k.relatedTarget=C,S=k),C=S,T&&E)n:{for(k=T,y=E,h=0,v=k;v;v=Yt(v))h++;for(v=0,S=y;S;S=Yt(S))v++;for(;0<h-v;)k=Yt(k),h--;for(;0<v-h;)y=Yt(y),v--;for(;h--;){if(k===y||y!==null&&k===y.alternate)break n;k=Yt(k),y=Yt(y)}k=null}else k=null;T!==null&&zu(f,g,T,k,!1),E!==null&&C!==null&&zu(f,C,E,k,!0)}}e:{if(g=c?er(c):window,T=g.nodeName&&g.nodeName.toLowerCase(),T==="select"||T==="input"&&g.type==="file")var _=wp;else if(Cu(g))if(jd)_=Ip;else{_=bp;var A=Ap}else(T=g.nodeName)&&T.toLowerCase()==="input"&&(g.type==="checkbox"||g.type==="radio")&&(_=Dp);if(_&&(_=_(e,c))){Od(f,_,t,d);break e}A&&A(e,g,c),e==="focusout"&&(A=g._wrapperState)&&A.controlled&&g.type==="number"&&os(g,"number",g.value)}switch(A=c?er(c):window,e){case"focusin":(Cu(A)||A.contentEditable==="true")&&(Zt=A,ys=c,Xr=null);break;case"focusout":Xr=ys=Zt=null;break;case"mousedown":Ts=!0;break;case"contextmenu":case"mouseup":case"dragend":Ts=!1,Ou(f,t,d);break;case"selectionchange":if(Rp)break;case"keydown":case"keyup":Ou(f,t,d)}var w;if(ml)e:{switch(e){case"compositionstart":var I="onCompositionStart";break e;case"compositionend":I="onCompositionEnd";break e;case"compositionupdate":I="onCompositionUpdate";break e}I=void 0}else Xt?Pd(e,t)&&(I="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(I="onCompositionStart");I&&(Nd&&t.locale!=="ko"&&(Xt||I!=="onCompositionStart"?I==="onCompositionEnd"&&Xt&&(w=Rd()):(ut=d,hl="value"in ut?ut.value:ut.textContent,Xt=!0)),A=Ta(c,I),0<A.length&&(I=new bu(I,e,null,t,d),f.push({event:I,listeners:A}),w?I.data=w:(w=Md(t),w!==null&&(I.data=w)))),(w=Ep?_p(e,t):kp(e,t))&&(c=Ta(c,"onBeforeInput"),0<c.length&&(d=new bu("onBeforeInput","beforeinput",null,t,d),f.push({event:d,listeners:c}),d.data=w))}Yd(f,n)})}function pi(e,n,t){return{instance:e,listener:n,currentTarget:t}}function Ta(e,n){for(var t=n+"Capture",r=[];e!==null;){var i=e,a=i.stateNode;i.tag===5&&a!==null&&(i=a,a=li(e,t),a!=null&&r.unshift(pi(e,a,i)),a=li(e,n),a!=null&&r.push(pi(e,a,i))),e=e.return}return r}function Yt(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function zu(e,n,t,r,i){for(var a=n._reactName,o=[];t!==null&&t!==r;){var s=t,l=s.alternate,c=s.stateNode;if(l!==null&&l===r)break;s.tag===5&&c!==null&&(s=c,i?(l=li(t,a),l!=null&&o.unshift(pi(t,l,s))):i||(l=li(t,a),l!=null&&o.push(pi(t,l,s)))),t=t.return}o.length!==0&&e.push({event:n,listeners:o})}var Op=/\r\n?/g,jp=/\u0000|\uFFFD/g;function Fu(e){return(typeof e=="string"?e:""+e).replace(Op,`
`).replace(jp,"")}function Bi(e,n,t){if(n=Fu(n),Fu(e)!==n&&t)throw Error(G(425))}function Ea(){}var Es=null,_s=null;function ks(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var xs=typeof setTimeout=="function"?setTimeout:void 0,Up=typeof clearTimeout=="function"?clearTimeout:void 0,Gu=typeof Promise=="function"?Promise:void 0,zp=typeof queueMicrotask=="function"?queueMicrotask:typeof Gu<"u"?function(e){return Gu.resolve(null).then(e).catch(Fp)}:xs;function Fp(e){setTimeout(function(){throw e})}function Ro(e,n){var t=n,r=0;do{var i=t.nextSibling;if(e.removeChild(t),i&&i.nodeType===8)if(t=i.data,t==="/$"){if(r===0){e.removeChild(i),di(n);return}r--}else t!=="$"&&t!=="$?"&&t!=="$!"||r++;t=i}while(t);di(n)}function gt(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function $u(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"){if(n===0)return e;n--}else t==="/$"&&n++}e=e.previousSibling}return null}var Ar=Math.random().toString(36).slice(2),Rn="__reactFiber$"+Ar,mi="__reactProps$"+Ar,Jn="__reactContainer$"+Ar,Ss="__reactEvents$"+Ar,Gp="__reactListeners$"+Ar,$p="__reactHandles$"+Ar;function Ct(e){var n=e[Rn];if(n)return n;for(var t=e.parentNode;t;){if(n=t[Jn]||t[Rn]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=$u(e);e!==null;){if(t=e[Rn])return t;e=$u(e)}return n}e=t,t=e.parentNode}return null}function bi(e){return e=e[Rn]||e[Jn],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function er(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(G(33))}function Ja(e){return e[mi]||null}var ws=[],nr=-1;function xt(e){return{current:e}}function me(e){0>nr||(e.current=ws[nr],ws[nr]=null,nr--)}function ce(e,n){nr++,ws[nr]=e.current,e.current=n}var _t={},$e=xt(_t),Ze=xt(!1),jt=_t;function mr(e,n){var t=e.type.contextTypes;if(!t)return _t;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===n)return r.__reactInternalMemoizedMaskedChildContext;var i={},a;for(a in t)i[a]=n[a];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=i),i}function qe(e){return e=e.childContextTypes,e!=null}function _a(){me(Ze),me($e)}function Hu(e,n,t){if($e.current!==_t)throw Error(G(168));ce($e,n),ce(Ze,t)}function Jd(e,n,t){var r=e.stateNode;if(n=n.childContextTypes,typeof r.getChildContext!="function")return t;r=r.getChildContext();for(var i in r)if(!(i in n))throw Error(G(108,Ag(e)||"Unknown",i));return _e({},t,r)}function ka(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||_t,jt=$e.current,ce($e,e),ce(Ze,Ze.current),!0}function Bu(e,n,t){var r=e.stateNode;if(!r)throw Error(G(169));t?(e=Jd(e,n,jt),r.__reactInternalMemoizedMergedChildContext=e,me(Ze),me($e),ce($e,e)):me(Ze),ce(Ze,t)}var Hn=null,Qa=!1,No=!1;function Qd(e){Hn===null?Hn=[e]:Hn.push(e)}function Hp(e){Qa=!0,Qd(e)}function St(){if(!No&&Hn!==null){No=!0;var e=0,n=oe;try{var t=Hn;for(oe=1;e<t.length;e++){var r=t[e];do r=r(!0);while(r!==null)}Hn=null,Qa=!1}catch(i){throw Hn!==null&&(Hn=Hn.slice(e+1)),_d(ul,St),i}finally{oe=n,No=!1}}return null}var tr=[],rr=0,xa=null,Sa=0,hn=[],gn=0,Ut=null,Bn=1,Vn="";function It(e,n){tr[rr++]=Sa,tr[rr++]=xa,xa=e,Sa=n}function Xd(e,n,t){hn[gn++]=Bn,hn[gn++]=Vn,hn[gn++]=Ut,Ut=e;var r=Bn;e=Vn;var i=32-Sn(r)-1;r&=~(1<<i),t+=1;var a=32-Sn(n)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Bn=1<<32-Sn(n)+i|t<<i|r,Vn=a+e}else Bn=1<<a|t<<i|r,Vn=e}function yl(e){e.return!==null&&(It(e,1),Xd(e,1,0))}function Tl(e){for(;e===xa;)xa=tr[--rr],tr[rr]=null,Sa=tr[--rr],tr[rr]=null;for(;e===Ut;)Ut=hn[--gn],hn[gn]=null,Vn=hn[--gn],hn[gn]=null,Bn=hn[--gn],hn[gn]=null}var un=null,sn=null,ye=!1,xn=null;function Zd(e,n){var t=pn(5,null,null,0);t.elementType="DELETED",t.stateNode=n,t.return=e,n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)}function Vu(e,n){switch(e.tag){case 5:var t=e.type;return n=n.nodeType!==1||t.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,un=e,sn=gt(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,un=e,sn=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(t=Ut!==null?{id:Bn,overflow:Vn}:null,e.memoizedState={dehydrated:n,treeContext:t,retryLane:1073741824},t=pn(18,null,null,0),t.stateNode=n,t.return=e,e.child=t,un=e,sn=null,!0):!1;default:return!1}}function As(e){return(e.mode&1)!==0&&(e.flags&128)===0}function bs(e){if(ye){var n=sn;if(n){var t=n;if(!Vu(e,n)){if(As(e))throw Error(G(418));n=gt(t.nextSibling);var r=un;n&&Vu(e,n)?Zd(r,t):(e.flags=e.flags&-4097|2,ye=!1,un=e)}}else{if(As(e))throw Error(G(418));e.flags=e.flags&-4097|2,ye=!1,un=e}}}function Wu(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;un=e}function Vi(e){if(e!==un)return!1;if(!ye)return Wu(e),ye=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!ks(e.type,e.memoizedProps)),n&&(n=sn)){if(As(e))throw qd(),Error(G(418));for(;n;)Zd(e,n),n=gt(n.nextSibling)}if(Wu(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(G(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"){if(n===0){sn=gt(e.nextSibling);break e}n--}else t!=="$"&&t!=="$!"&&t!=="$?"||n++}e=e.nextSibling}sn=null}}else sn=un?gt(e.stateNode.nextSibling):null;return!0}function qd(){for(var e=sn;e;)e=gt(e.nextSibling)}function vr(){sn=un=null,ye=!1}function El(e){xn===null?xn=[e]:xn.push(e)}var Bp=qn.ReactCurrentBatchConfig;function _n(e,n){if(e&&e.defaultProps){n=_e({},n),e=e.defaultProps;for(var t in e)n[t]===void 0&&(n[t]=e[t]);return n}return n}var wa=xt(null),Aa=null,ir=null,_l=null;function kl(){_l=ir=Aa=null}function xl(e){var n=wa.current;me(wa),e._currentValue=n}function Ds(e,n,t){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===t)break;e=e.return}}function hr(e,n){Aa=e,_l=ir=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&n&&(Xe=!0),e.firstContext=null)}function vn(e){var n=e._currentValue;if(_l!==e)if(e={context:e,memoizedValue:n,next:null},ir===null){if(Aa===null)throw Error(G(308));ir=e,Aa.dependencies={lanes:0,firstContext:e}}else ir=ir.next=e;return n}var Rt=null;function Sl(e){Rt===null?Rt=[e]:Rt.push(e)}function ef(e,n,t,r){var i=n.interleaved;return i===null?(t.next=t,Sl(n)):(t.next=i.next,i.next=t),n.interleaved=t,Qn(e,r)}function Qn(e,n){e.lanes|=n;var t=e.alternate;for(t!==null&&(t.lanes|=n),t=e,e=e.return;e!==null;)e.childLanes|=n,t=e.alternate,t!==null&&(t.childLanes|=n),t=e,e=e.return;return t.tag===3?t.stateNode:null}var at=!1;function wl(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function nf(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Yn(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function pt(e,n,t){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,ie&2){var i=r.pending;return i===null?n.next=n:(n.next=i.next,i.next=n),r.pending=n,Qn(e,t)}return i=r.interleaved,i===null?(n.next=n,Sl(r)):(n.next=i.next,i.next=n),r.interleaved=n,Qn(e,t)}function ia(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194240)!==0)){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,cl(e,t)}}function Yu(e,n){var t=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,t===r)){var i=null,a=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};a===null?i=a=o:a=a.next=o,t=t.next}while(t!==null);a===null?i=a=n:a=a.next=n}else i=a=n;t={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,effects:r.effects},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}function ba(e,n,t,r){var i=e.updateQueue;at=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var l=s,c=l.next;l.next=null,o===null?a=c:o.next=c,o=l;var d=e.alternate;d!==null&&(d=d.updateQueue,s=d.lastBaseUpdate,s!==o&&(s===null?d.firstBaseUpdate=c:s.next=c,d.lastBaseUpdate=l))}if(a!==null){var f=i.baseState;o=0,d=c=l=null,s=a;do{var g=s.lane,T=s.eventTime;if((r&g)===g){d!==null&&(d=d.next={eventTime:T,lane:0,tag:s.tag,payload:s.payload,callback:s.callback,next:null});e:{var E=e,k=s;switch(g=n,T=t,k.tag){case 1:if(E=k.payload,typeof E=="function"){f=E.call(T,f,g);break e}f=E;break e;case 3:E.flags=E.flags&-65537|128;case 0:if(E=k.payload,g=typeof E=="function"?E.call(T,f,g):E,g==null)break e;f=_e({},f,g);break e;case 2:at=!0}}s.callback!==null&&s.lane!==0&&(e.flags|=64,g=i.effects,g===null?i.effects=[s]:g.push(s))}else T={eventTime:T,lane:g,tag:s.tag,payload:s.payload,callback:s.callback,next:null},d===null?(c=d=T,l=f):d=d.next=T,o|=g;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;g=s,s=g.next,g.next=null,i.lastBaseUpdate=g,i.shared.pending=null}}while(1);if(d===null&&(l=f),i.baseState=l,i.firstBaseUpdate=c,i.lastBaseUpdate=d,n=i.shared.interleaved,n!==null){i=n;do o|=i.lane,i=i.next;while(i!==n)}else a===null&&(i.shared.lanes=0);Ft|=o,e.lanes=o,e.memoizedState=f}}function Ku(e,n,t){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var r=e[n],i=r.callback;if(i!==null){if(r.callback=null,r=t,typeof i!="function")throw Error(G(191,i));i.call(r)}}}var tf=new ed.Component().refs;function Is(e,n,t,r){n=e.memoizedState,t=t(r,n),t=t==null?n:_e({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var Xa={isMounted:function(e){return(e=e._reactInternals)?Bt(e)===e:!1},enqueueSetState:function(e,n,t){e=e._reactInternals;var r=We(),i=vt(e),a=Yn(r,i);a.payload=n,t!=null&&(a.callback=t),n=pt(e,a,i),n!==null&&(wn(n,e,i,r),ia(n,e,i))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var r=We(),i=vt(e),a=Yn(r,i);a.tag=1,a.payload=n,t!=null&&(a.callback=t),n=pt(e,a,i),n!==null&&(wn(n,e,i,r),ia(n,e,i))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=We(),r=vt(e),i=Yn(t,r);i.tag=2,n!=null&&(i.callback=n),n=pt(e,i,r),n!==null&&(wn(n,e,r,t),ia(n,e,r))}};function Ju(e,n,t,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,a,o):n.prototype&&n.prototype.isPureReactComponent?!hi(t,r)||!hi(i,a):!0}function rf(e,n,t){var r=!1,i=_t,a=n.contextType;return typeof a=="object"&&a!==null?a=vn(a):(i=qe(n)?jt:$e.current,r=n.contextTypes,a=(r=r!=null)?mr(e,i):_t),n=new n(t,a),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Xa,e.stateNode=n,n._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=a),n}function Qu(e,n,t,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,r),n.state!==e&&Xa.enqueueReplaceState(n,n.state,null)}function Ls(e,n,t,r){var i=e.stateNode;i.props=t,i.state=e.memoizedState,i.refs=tf,wl(e);var a=n.contextType;typeof a=="object"&&a!==null?i.context=vn(a):(a=qe(n)?jt:$e.current,i.context=mr(e,a)),i.state=e.memoizedState,a=n.getDerivedStateFromProps,typeof a=="function"&&(Is(e,n,a,t),i.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(n=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),n!==i.state&&Xa.enqueueReplaceState(i,i.state,null),ba(e,t,i,r),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308)}function Or(e,n,t){if(e=t.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(G(309));var r=t.stateNode}if(!r)throw Error(G(147,e));var i=r,a=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===a?n.ref:(n=function(o){var s=i.refs;s===tf&&(s=i.refs={}),o===null?delete s[a]:s[a]=o},n._stringRef=a,n)}if(typeof e!="string")throw Error(G(284));if(!t._owner)throw Error(G(290,e))}return e}function Wi(e,n){throw e=Object.prototype.toString.call(n),Error(G(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function Xu(e){var n=e._init;return n(e._payload)}function af(e){function n(y,h){if(e){var v=y.deletions;v===null?(y.deletions=[h],y.flags|=16):v.push(h)}}function t(y,h){if(!e)return null;for(;h!==null;)n(y,h),h=h.sibling;return null}function r(y,h){for(y=new Map;h!==null;)h.key!==null?y.set(h.key,h):y.set(h.index,h),h=h.sibling;return y}function i(y,h){return y=yt(y,h),y.index=0,y.sibling=null,y}function a(y,h,v){return y.index=v,e?(v=y.alternate,v!==null?(v=v.index,v<h?(y.flags|=2,h):v):(y.flags|=2,h)):(y.flags|=1048576,h)}function o(y){return e&&y.alternate===null&&(y.flags|=2),y}function s(y,h,v,S){return h===null||h.tag!==6?(h=Fo(v,y.mode,S),h.return=y,h):(h=i(h,v),h.return=y,h)}function l(y,h,v,S){var _=v.type;return _===Qt?d(y,h,v.props.children,S,v.key):h!==null&&(h.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===it&&Xu(_)===h.type)?(S=i(h,v.props),S.ref=Or(y,h,v),S.return=y,S):(S=ca(v.type,v.key,v.props,null,y.mode,S),S.ref=Or(y,h,v),S.return=y,S)}function c(y,h,v,S){return h===null||h.tag!==4||h.stateNode.containerInfo!==v.containerInfo||h.stateNode.implementation!==v.implementation?(h=Go(v,y.mode,S),h.return=y,h):(h=i(h,v.children||[]),h.return=y,h)}function d(y,h,v,S,_){return h===null||h.tag!==7?(h=Mt(v,y.mode,S,_),h.return=y,h):(h=i(h,v),h.return=y,h)}function f(y,h,v){if(typeof h=="string"&&h!==""||typeof h=="number")return h=Fo(""+h,y.mode,v),h.return=y,h;if(typeof h=="object"&&h!==null){switch(h.$$typeof){case Mi:return v=ca(h.type,h.key,h.props,null,y.mode,v),v.ref=Or(y,null,h),v.return=y,v;case Jt:return h=Go(h,y.mode,v),h.return=y,h;case it:var S=h._init;return f(y,S(h._payload),v)}if($r(h)||Cr(h))return h=Mt(h,y.mode,v,null),h.return=y,h;Wi(y,h)}return null}function g(y,h,v,S){var _=h!==null?h.key:null;if(typeof v=="string"&&v!==""||typeof v=="number")return _!==null?null:s(y,h,""+v,S);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Mi:return v.key===_?l(y,h,v,S):null;case Jt:return v.key===_?c(y,h,v,S):null;case it:return _=v._init,g(y,h,_(v._payload),S)}if($r(v)||Cr(v))return _!==null?null:d(y,h,v,S,null);Wi(y,v)}return null}function T(y,h,v,S,_){if(typeof S=="string"&&S!==""||typeof S=="number")return y=y.get(v)||null,s(h,y,""+S,_);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Mi:return y=y.get(S.key===null?v:S.key)||null,l(h,y,S,_);case Jt:return y=y.get(S.key===null?v:S.key)||null,c(h,y,S,_);case it:var A=S._init;return T(y,h,v,A(S._payload),_)}if($r(S)||Cr(S))return y=y.get(v)||null,d(h,y,S,_,null);Wi(h,S)}return null}function E(y,h,v,S){for(var _=null,A=null,w=h,I=h=0,V=null;w!==null&&I<v.length;I++){w.index>I?(V=w,w=null):V=w.sibling;var N=g(y,w,v[I],S);if(N===null){w===null&&(w=V);break}e&&w&&N.alternate===null&&n(y,w),h=a(N,h,I),A===null?_=N:A.sibling=N,A=N,w=V}if(I===v.length)return t(y,w),ye&&It(y,I),_;if(w===null){for(;I<v.length;I++)w=f(y,v[I],S),w!==null&&(h=a(w,h,I),A===null?_=w:A.sibling=w,A=w);return ye&&It(y,I),_}for(w=r(y,w);I<v.length;I++)V=T(w,y,I,v[I],S),V!==null&&(e&&V.alternate!==null&&w.delete(V.key===null?I:V.key),h=a(V,h,I),A===null?_=V:A.sibling=V,A=V);return e&&w.forEach(function(X){return n(y,X)}),ye&&It(y,I),_}function k(y,h,v,S){var _=Cr(v);if(typeof _!="function")throw Error(G(150));if(v=_.call(v),v==null)throw Error(G(151));for(var A=_=null,w=h,I=h=0,V=null,N=v.next();w!==null&&!N.done;I++,N=v.next()){w.index>I?(V=w,w=null):V=w.sibling;var X=g(y,w,N.value,S);if(X===null){w===null&&(w=V);break}e&&w&&X.alternate===null&&n(y,w),h=a(X,h,I),A===null?_=X:A.sibling=X,A=X,w=V}if(N.done)return t(y,w),ye&&It(y,I),_;if(w===null){for(;!N.done;I++,N=v.next())N=f(y,N.value,S),N!==null&&(h=a(N,h,I),A===null?_=N:A.sibling=N,A=N);return ye&&It(y,I),_}for(w=r(y,w);!N.done;I++,N=v.next())N=T(w,y,I,N.value,S),N!==null&&(e&&N.alternate!==null&&w.delete(N.key===null?I:N.key),h=a(N,h,I),A===null?_=N:A.sibling=N,A=N);return e&&w.forEach(function(W){return n(y,W)}),ye&&It(y,I),_}function C(y,h,v,S){if(typeof v=="object"&&v!==null&&v.type===Qt&&v.key===null&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case Mi:e:{for(var _=v.key,A=h;A!==null;){if(A.key===_){if(_=v.type,_===Qt){if(A.tag===7){t(y,A.sibling),h=i(A,v.props.children),h.return=y,y=h;break e}}else if(A.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===it&&Xu(_)===A.type){t(y,A.sibling),h=i(A,v.props),h.ref=Or(y,A,v),h.return=y,y=h;break e}t(y,A);break}else n(y,A);A=A.sibling}v.type===Qt?(h=Mt(v.props.children,y.mode,S,v.key),h.return=y,y=h):(S=ca(v.type,v.key,v.props,null,y.mode,S),S.ref=Or(y,h,v),S.return=y,y=S)}return o(y);case Jt:e:{for(A=v.key;h!==null;){if(h.key===A)if(h.tag===4&&h.stateNode.containerInfo===v.containerInfo&&h.stateNode.implementation===v.implementation){t(y,h.sibling),h=i(h,v.children||[]),h.return=y,y=h;break e}else{t(y,h);break}else n(y,h);h=h.sibling}h=Go(v,y.mode,S),h.return=y,y=h}return o(y);case it:return A=v._init,C(y,h,A(v._payload),S)}if($r(v))return E(y,h,v,S);if(Cr(v))return k(y,h,v,S);Wi(y,v)}return typeof v=="string"&&v!==""||typeof v=="number"?(v=""+v,h!==null&&h.tag===6?(t(y,h.sibling),h=i(h,v),h.return=y,y=h):(t(y,h),h=Fo(v,y.mode,S),h.return=y,y=h),o(y)):t(y,h)}return C}var yr=af(!0),of=af(!1),Di={},Pn=xt(Di),vi=xt(Di),yi=xt(Di);function Nt(e){if(e===Di)throw Error(G(174));return e}function Al(e,n){switch(ce(yi,n),ce(vi,e),ce(Pn,Di),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:ls(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=ls(n,e)}me(Pn),ce(Pn,n)}function Tr(){me(Pn),me(vi),me(yi)}function sf(e){Nt(yi.current);var n=Nt(Pn.current),t=ls(n,e.type);n!==t&&(ce(vi,e),ce(Pn,t))}function bl(e){vi.current===e&&(me(Pn),me(vi))}var Te=xt(0);function Da(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if(n.flags&128)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Po=[];function Dl(){for(var e=0;e<Po.length;e++)Po[e]._workInProgressVersionPrimary=null;Po.length=0}var aa=qn.ReactCurrentDispatcher,Mo=qn.ReactCurrentBatchConfig,zt=0,Ee=null,De=null,Ne=null,Ia=!1,Zr=!1,Ti=0,Vp=0;function ze(){throw Error(G(321))}function Il(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!An(e[t],n[t]))return!1;return!0}function Ll(e,n,t,r,i,a){if(zt=a,Ee=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,aa.current=e===null||e.memoizedState===null?Jp:Qp,e=t(r,i),Zr){a=0;do{if(Zr=!1,Ti=0,25<=a)throw Error(G(301));a+=1,Ne=De=null,n.updateQueue=null,aa.current=Xp,e=t(r,i)}while(Zr)}if(aa.current=La,n=De!==null&&De.next!==null,zt=0,Ne=De=Ee=null,Ia=!1,n)throw Error(G(300));return e}function Cl(){var e=Ti!==0;return Ti=0,e}function Ln(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ne===null?Ee.memoizedState=Ne=e:Ne=Ne.next=e,Ne}function yn(){if(De===null){var e=Ee.alternate;e=e!==null?e.memoizedState:null}else e=De.next;var n=Ne===null?Ee.memoizedState:Ne.next;if(n!==null)Ne=n,De=e;else{if(e===null)throw Error(G(310));De=e,e={memoizedState:De.memoizedState,baseState:De.baseState,baseQueue:De.baseQueue,queue:De.queue,next:null},Ne===null?Ee.memoizedState=Ne=e:Ne=Ne.next=e}return Ne}function Ei(e,n){return typeof n=="function"?n(e):n}function Oo(e){var n=yn(),t=n.queue;if(t===null)throw Error(G(311));t.lastRenderedReducer=e;var r=De,i=r.baseQueue,a=t.pending;if(a!==null){if(i!==null){var o=i.next;i.next=a.next,a.next=o}r.baseQueue=i=a,t.pending=null}if(i!==null){a=i.next,r=r.baseState;var s=o=null,l=null,c=a;do{var d=c.lane;if((zt&d)===d)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),r=c.hasEagerState?c.eagerState:e(r,c.action);else{var f={lane:d,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(s=l=f,o=r):l=l.next=f,Ee.lanes|=d,Ft|=d}c=c.next}while(c!==null&&c!==a);l===null?o=r:l.next=s,An(r,n.memoizedState)||(Xe=!0),n.memoizedState=r,n.baseState=o,n.baseQueue=l,t.lastRenderedState=r}if(e=t.interleaved,e!==null){i=e;do a=i.lane,Ee.lanes|=a,Ft|=a,i=i.next;while(i!==e)}else i===null&&(t.lanes=0);return[n.memoizedState,t.dispatch]}function jo(e){var n=yn(),t=n.queue;if(t===null)throw Error(G(311));t.lastRenderedReducer=e;var r=t.dispatch,i=t.pending,a=n.memoizedState;if(i!==null){t.pending=null;var o=i=i.next;do a=e(a,o.action),o=o.next;while(o!==i);An(a,n.memoizedState)||(Xe=!0),n.memoizedState=a,n.baseQueue===null&&(n.baseState=a),t.lastRenderedState=a}return[a,r]}function lf(){}function uf(e,n){var t=Ee,r=yn(),i=n(),a=!An(r.memoizedState,i);if(a&&(r.memoizedState=i,Xe=!0),r=r.queue,Rl(ff.bind(null,t,r,e),[e]),r.getSnapshot!==n||a||Ne!==null&&Ne.memoizedState.tag&1){if(t.flags|=2048,_i(9,df.bind(null,t,r,i,n),void 0,null),Pe===null)throw Error(G(349));zt&30||cf(t,n,i)}return i}function cf(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=Ee.updateQueue,n===null?(n={lastEffect:null,stores:null},Ee.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function df(e,n,t,r){n.value=t,n.getSnapshot=r,hf(n)&&gf(e)}function ff(e,n,t){return t(function(){hf(n)&&gf(e)})}function hf(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!An(e,t)}catch{return!0}}function gf(e){var n=Qn(e,1);n!==null&&wn(n,e,1,-1)}function Zu(e){var n=Ln();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ei,lastRenderedState:e},n.queue=e,e=e.dispatch=Kp.bind(null,Ee,e),[n.memoizedState,e]}function _i(e,n,t,r){return e={tag:e,create:n,destroy:t,deps:r,next:null},n=Ee.updateQueue,n===null?(n={lastEffect:null,stores:null},Ee.updateQueue=n,n.lastEffect=e.next=e):(t=n.lastEffect,t===null?n.lastEffect=e.next=e:(r=t.next,t.next=e,e.next=r,n.lastEffect=e)),e}function pf(){return yn().memoizedState}function oa(e,n,t,r){var i=Ln();Ee.flags|=e,i.memoizedState=_i(1|n,t,void 0,r===void 0?null:r)}function Za(e,n,t,r){var i=yn();r=r===void 0?null:r;var a=void 0;if(De!==null){var o=De.memoizedState;if(a=o.destroy,r!==null&&Il(r,o.deps)){i.memoizedState=_i(n,t,a,r);return}}Ee.flags|=e,i.memoizedState=_i(1|n,t,a,r)}function qu(e,n){return oa(8390656,8,e,n)}function Rl(e,n){return Za(2048,8,e,n)}function mf(e,n){return Za(4,2,e,n)}function vf(e,n){return Za(4,4,e,n)}function yf(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Tf(e,n,t){return t=t!=null?t.concat([e]):null,Za(4,4,yf.bind(null,n,e),t)}function Nl(){}function Ef(e,n){var t=yn();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&Il(n,r[1])?r[0]:(t.memoizedState=[e,n],e)}function _f(e,n){var t=yn();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&Il(n,r[1])?r[0]:(e=e(),t.memoizedState=[e,n],e)}function kf(e,n,t){return zt&21?(An(t,n)||(t=Sd(),Ee.lanes|=t,Ft|=t,e.baseState=!0),n):(e.baseState&&(e.baseState=!1,Xe=!0),e.memoizedState=t)}function Wp(e,n){var t=oe;oe=t!==0&&4>t?t:4,e(!0);var r=Mo.transition;Mo.transition={};try{e(!1),n()}finally{oe=t,Mo.transition=r}}function xf(){return yn().memoizedState}function Yp(e,n,t){var r=vt(e);if(t={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null},Sf(e))wf(n,t);else if(t=ef(e,n,t,r),t!==null){var i=We();wn(t,e,r,i),Af(t,n,r)}}function Kp(e,n,t){var r=vt(e),i={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null};if(Sf(e))wf(n,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=n.lastRenderedReducer,a!==null))try{var o=n.lastRenderedState,s=a(o,t);if(i.hasEagerState=!0,i.eagerState=s,An(s,o)){var l=n.interleaved;l===null?(i.next=i,Sl(n)):(i.next=l.next,l.next=i),n.interleaved=i;return}}catch{}finally{}t=ef(e,n,i,r),t!==null&&(i=We(),wn(t,e,r,i),Af(t,n,r))}}function Sf(e){var n=e.alternate;return e===Ee||n!==null&&n===Ee}function wf(e,n){Zr=Ia=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function Af(e,n,t){if(t&4194240){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,cl(e,t)}}var La={readContext:vn,useCallback:ze,useContext:ze,useEffect:ze,useImperativeHandle:ze,useInsertionEffect:ze,useLayoutEffect:ze,useMemo:ze,useReducer:ze,useRef:ze,useState:ze,useDebugValue:ze,useDeferredValue:ze,useTransition:ze,useMutableSource:ze,useSyncExternalStore:ze,useId:ze,unstable_isNewReconciler:!1},Jp={readContext:vn,useCallback:function(e,n){return Ln().memoizedState=[e,n===void 0?null:n],e},useContext:vn,useEffect:qu,useImperativeHandle:function(e,n,t){return t=t!=null?t.concat([e]):null,oa(4194308,4,yf.bind(null,n,e),t)},useLayoutEffect:function(e,n){return oa(4194308,4,e,n)},useInsertionEffect:function(e,n){return oa(4,2,e,n)},useMemo:function(e,n){var t=Ln();return n=n===void 0?null:n,e=e(),t.memoizedState=[e,n],e},useReducer:function(e,n,t){var r=Ln();return n=t!==void 0?t(n):n,r.memoizedState=r.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},r.queue=e,e=e.dispatch=Yp.bind(null,Ee,e),[r.memoizedState,e]},useRef:function(e){var n=Ln();return e={current:e},n.memoizedState=e},useState:Zu,useDebugValue:Nl,useDeferredValue:function(e){return Ln().memoizedState=e},useTransition:function(){var e=Zu(!1),n=e[0];return e=Wp.bind(null,e[1]),Ln().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,t){var r=Ee,i=Ln();if(ye){if(t===void 0)throw Error(G(407));t=t()}else{if(t=n(),Pe===null)throw Error(G(349));zt&30||cf(r,n,t)}i.memoizedState=t;var a={value:t,getSnapshot:n};return i.queue=a,qu(ff.bind(null,r,a,e),[e]),r.flags|=2048,_i(9,df.bind(null,r,a,t,n),void 0,null),t},useId:function(){var e=Ln(),n=Pe.identifierPrefix;if(ye){var t=Vn,r=Bn;t=(r&~(1<<32-Sn(r)-1)).toString(32)+t,n=":"+n+"R"+t,t=Ti++,0<t&&(n+="H"+t.toString(32)),n+=":"}else t=Vp++,n=":"+n+"r"+t.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},Qp={readContext:vn,useCallback:Ef,useContext:vn,useEffect:Rl,useImperativeHandle:Tf,useInsertionEffect:mf,useLayoutEffect:vf,useMemo:_f,useReducer:Oo,useRef:pf,useState:function(){return Oo(Ei)},useDebugValue:Nl,useDeferredValue:function(e){var n=yn();return kf(n,De.memoizedState,e)},useTransition:function(){var e=Oo(Ei)[0],n=yn().memoizedState;return[e,n]},useMutableSource:lf,useSyncExternalStore:uf,useId:xf,unstable_isNewReconciler:!1},Xp={readContext:vn,useCallback:Ef,useContext:vn,useEffect:Rl,useImperativeHandle:Tf,useInsertionEffect:mf,useLayoutEffect:vf,useMemo:_f,useReducer:jo,useRef:pf,useState:function(){return jo(Ei)},useDebugValue:Nl,useDeferredValue:function(e){var n=yn();return De===null?n.memoizedState=e:kf(n,De.memoizedState,e)},useTransition:function(){var e=jo(Ei)[0],n=yn().memoizedState;return[e,n]},useMutableSource:lf,useSyncExternalStore:uf,useId:xf,unstable_isNewReconciler:!1};function Er(e,n){try{var t="",r=n;do t+=wg(r),r=r.return;while(r);var i=t}catch(a){i=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:n,stack:i,digest:null}}function Uo(e,n,t){return{value:e,source:null,stack:t??null,digest:n??null}}function Cs(e,n){try{console.error(n.value)}catch(t){setTimeout(function(){throw t})}}var Zp=typeof WeakMap=="function"?WeakMap:Map;function bf(e,n,t){t=Yn(-1,t),t.tag=3,t.payload={element:null};var r=n.value;return t.callback=function(){Ra||(Ra=!0,Gs=r),Cs(e,n)},t}function Df(e,n,t){t=Yn(-1,t),t.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var i=n.value;t.payload=function(){return r(i)},t.callback=function(){Cs(e,n)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(t.callback=function(){Cs(e,n),typeof r!="function"&&(mt===null?mt=new Set([this]):mt.add(this));var o=n.stack;this.componentDidCatch(n.value,{componentStack:o!==null?o:""})}),t}function ec(e,n,t){var r=e.pingCache;if(r===null){r=e.pingCache=new Zp;var i=new Set;r.set(n,i)}else i=r.get(n),i===void 0&&(i=new Set,r.set(n,i));i.has(t)||(i.add(t),e=fm.bind(null,e,n,t),n.then(e,e))}function nc(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function tc(e,n,t,r,i){return e.mode&1?(e.flags|=65536,e.lanes=i,e):(e===n?e.flags|=65536:(e.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(n=Yn(-1,1),n.tag=2,pt(t,n,1))),t.lanes|=1),e)}var qp=qn.ReactCurrentOwner,Xe=!1;function Be(e,n,t,r){n.child=e===null?of(n,null,t,r):yr(n,e.child,t,r)}function rc(e,n,t,r,i){t=t.render;var a=n.ref;return hr(n,i),r=Ll(e,n,t,r,a,i),t=Cl(),e!==null&&!Xe?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~i,Xn(e,n,i)):(ye&&t&&yl(n),n.flags|=1,Be(e,n,r,i),n.child)}function ic(e,n,t,r,i){if(e===null){var a=t.type;return typeof a=="function"&&!Gl(a)&&a.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(n.tag=15,n.type=a,If(e,n,a,r,i)):(e=ca(t.type,null,r,n,n.mode,i),e.ref=n.ref,e.return=n,n.child=e)}if(a=e.child,!(e.lanes&i)){var o=a.memoizedProps;if(t=t.compare,t=t!==null?t:hi,t(o,r)&&e.ref===n.ref)return Xn(e,n,i)}return n.flags|=1,e=yt(a,r),e.ref=n.ref,e.return=n,n.child=e}function If(e,n,t,r,i){if(e!==null){var a=e.memoizedProps;if(hi(a,r)&&e.ref===n.ref)if(Xe=!1,n.pendingProps=r=a,(e.lanes&i)!==0)e.flags&131072&&(Xe=!0);else return n.lanes=e.lanes,Xn(e,n,i)}return Rs(e,n,t,r,i)}function Lf(e,n,t){var r=n.pendingProps,i=r.children,a=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(n.mode&1))n.memoizedState={baseLanes:0,cachePool:null,transitions:null},ce(or,an),an|=t;else{if(!(t&1073741824))return e=a!==null?a.baseLanes|t:t,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,ce(or,an),an|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=a!==null?a.baseLanes:t,ce(or,an),an|=r}else a!==null?(r=a.baseLanes|t,n.memoizedState=null):r=t,ce(or,an),an|=r;return Be(e,n,i,t),n.child}function Cf(e,n){var t=n.ref;(e===null&&t!==null||e!==null&&e.ref!==t)&&(n.flags|=512,n.flags|=2097152)}function Rs(e,n,t,r,i){var a=qe(t)?jt:$e.current;return a=mr(n,a),hr(n,i),t=Ll(e,n,t,r,a,i),r=Cl(),e!==null&&!Xe?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~i,Xn(e,n,i)):(ye&&r&&yl(n),n.flags|=1,Be(e,n,t,i),n.child)}function ac(e,n,t,r,i){if(qe(t)){var a=!0;ka(n)}else a=!1;if(hr(n,i),n.stateNode===null)sa(e,n),rf(n,t,r),Ls(n,t,r,i),r=!0;else if(e===null){var o=n.stateNode,s=n.memoizedProps;o.props=s;var l=o.context,c=t.contextType;typeof c=="object"&&c!==null?c=vn(c):(c=qe(t)?jt:$e.current,c=mr(n,c));var d=t.getDerivedStateFromProps,f=typeof d=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(s!==r||l!==c)&&Qu(n,o,r,c),at=!1;var g=n.memoizedState;o.state=g,ba(n,r,o,i),l=n.memoizedState,s!==r||g!==l||Ze.current||at?(typeof d=="function"&&(Is(n,t,d,r),l=n.memoizedState),(s=at||Ju(n,t,s,r,g,l,c))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(n.flags|=4194308)):(typeof o.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=l),o.props=r,o.state=l,o.context=c,r=s):(typeof o.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{o=n.stateNode,nf(e,n),s=n.memoizedProps,c=n.type===n.elementType?s:_n(n.type,s),o.props=c,f=n.pendingProps,g=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=vn(l):(l=qe(t)?jt:$e.current,l=mr(n,l));var T=t.getDerivedStateFromProps;(d=typeof T=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(s!==f||g!==l)&&Qu(n,o,r,l),at=!1,g=n.memoizedState,o.state=g,ba(n,r,o,i);var E=n.memoizedState;s!==f||g!==E||Ze.current||at?(typeof T=="function"&&(Is(n,t,T,r),E=n.memoizedState),(c=at||Ju(n,t,c,r,g,E,l)||!1)?(d||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,E,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,E,l)),typeof o.componentDidUpdate=="function"&&(n.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof o.componentDidUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(n.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=E),o.props=r,o.state=E,o.context=l,r=c):(typeof o.componentDidUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(n.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(n.flags|=1024),r=!1)}return Ns(e,n,t,r,a,i)}function Ns(e,n,t,r,i,a){Cf(e,n);var o=(n.flags&128)!==0;if(!r&&!o)return i&&Bu(n,t,!1),Xn(e,n,a);r=n.stateNode,qp.current=n;var s=o&&typeof t.getDerivedStateFromError!="function"?null:r.render();return n.flags|=1,e!==null&&o?(n.child=yr(n,e.child,null,a),n.child=yr(n,null,s,a)):Be(e,n,s,a),n.memoizedState=r.state,i&&Bu(n,t,!0),n.child}function Rf(e){var n=e.stateNode;n.pendingContext?Hu(e,n.pendingContext,n.pendingContext!==n.context):n.context&&Hu(e,n.context,!1),Al(e,n.containerInfo)}function oc(e,n,t,r,i){return vr(),El(i),n.flags|=256,Be(e,n,t,r),n.child}var Ps={dehydrated:null,treeContext:null,retryLane:0};function Ms(e){return{baseLanes:e,cachePool:null,transitions:null}}function Nf(e,n,t){var r=n.pendingProps,i=Te.current,a=!1,o=(n.flags&128)!==0,s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:(i&2)!==0),s?(a=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),ce(Te,i&1),e===null)return bs(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(n.mode&1?e.data==="$!"?n.lanes=8:n.lanes=1073741824:n.lanes=1,null):(o=r.children,e=r.fallback,a?(r=n.mode,a=n.child,o={mode:"hidden",children:o},!(r&1)&&a!==null?(a.childLanes=0,a.pendingProps=o):a=no(o,r,0,null),e=Mt(e,r,t,null),a.return=n,e.return=n,a.sibling=e,n.child=a,n.child.memoizedState=Ms(t),n.memoizedState=Ps,e):Pl(n,o));if(i=e.memoizedState,i!==null&&(s=i.dehydrated,s!==null))return em(e,n,o,r,s,i,t);if(a){a=r.fallback,o=n.mode,i=e.child,s=i.sibling;var l={mode:"hidden",children:r.children};return!(o&1)&&n.child!==i?(r=n.child,r.childLanes=0,r.pendingProps=l,n.deletions=null):(r=yt(i,l),r.subtreeFlags=i.subtreeFlags&14680064),s!==null?a=yt(s,a):(a=Mt(a,o,t,null),a.flags|=2),a.return=n,r.return=n,r.sibling=a,n.child=r,r=a,a=n.child,o=e.child.memoizedState,o=o===null?Ms(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},a.memoizedState=o,a.childLanes=e.childLanes&~t,n.memoizedState=Ps,r}return a=e.child,e=a.sibling,r=yt(a,{mode:"visible",children:r.children}),!(n.mode&1)&&(r.lanes=t),r.return=n,r.sibling=null,e!==null&&(t=n.deletions,t===null?(n.deletions=[e],n.flags|=16):t.push(e)),n.child=r,n.memoizedState=null,r}function Pl(e,n){return n=no({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function Yi(e,n,t,r){return r!==null&&El(r),yr(n,e.child,null,t),e=Pl(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function em(e,n,t,r,i,a,o){if(t)return n.flags&256?(n.flags&=-257,r=Uo(Error(G(422))),Yi(e,n,o,r)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(a=r.fallback,i=n.mode,r=no({mode:"visible",children:r.children},i,0,null),a=Mt(a,i,o,null),a.flags|=2,r.return=n,a.return=n,r.sibling=a,n.child=r,n.mode&1&&yr(n,e.child,null,o),n.child.memoizedState=Ms(o),n.memoizedState=Ps,a);if(!(n.mode&1))return Yi(e,n,o,null);if(i.data==="$!"){if(r=i.nextSibling&&i.nextSibling.dataset,r)var s=r.dgst;return r=s,a=Error(G(419)),r=Uo(a,r,void 0),Yi(e,n,o,r)}if(s=(o&e.childLanes)!==0,Xe||s){if(r=Pe,r!==null){switch(o&-o){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=i&(r.suspendedLanes|o)?0:i,i!==0&&i!==a.retryLane&&(a.retryLane=i,Qn(e,i),wn(r,e,i,-1))}return Fl(),r=Uo(Error(G(421))),Yi(e,n,o,r)}return i.data==="$?"?(n.flags|=128,n.child=e.child,n=hm.bind(null,e),i._reactRetry=n,null):(e=a.treeContext,sn=gt(i.nextSibling),un=n,ye=!0,xn=null,e!==null&&(hn[gn++]=Bn,hn[gn++]=Vn,hn[gn++]=Ut,Bn=e.id,Vn=e.overflow,Ut=n),n=Pl(n,r.children),n.flags|=4096,n)}function sc(e,n,t){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),Ds(e.return,n,t)}function zo(e,n,t,r,i){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:t,tailMode:i}:(a.isBackwards=n,a.rendering=null,a.renderingStartTime=0,a.last=r,a.tail=t,a.tailMode=i)}function Pf(e,n,t){var r=n.pendingProps,i=r.revealOrder,a=r.tail;if(Be(e,n,r.children,t),r=Te.current,r&2)r=r&1|2,n.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&sc(e,t,n);else if(e.tag===19)sc(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(ce(Te,r),!(n.mode&1))n.memoizedState=null;else switch(i){case"forwards":for(t=n.child,i=null;t!==null;)e=t.alternate,e!==null&&Da(e)===null&&(i=t),t=t.sibling;t=i,t===null?(i=n.child,n.child=null):(i=t.sibling,t.sibling=null),zo(n,!1,i,t,a);break;case"backwards":for(t=null,i=n.child,n.child=null;i!==null;){if(e=i.alternate,e!==null&&Da(e)===null){n.child=i;break}e=i.sibling,i.sibling=t,t=i,i=e}zo(n,!0,t,null,a);break;case"together":zo(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function sa(e,n){!(n.mode&1)&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function Xn(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),Ft|=n.lanes,!(t&n.childLanes))return null;if(e!==null&&n.child!==e.child)throw Error(G(153));if(n.child!==null){for(e=n.child,t=yt(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=yt(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function nm(e,n,t){switch(n.tag){case 3:Rf(n),vr();break;case 5:sf(n);break;case 1:qe(n.type)&&ka(n);break;case 4:Al(n,n.stateNode.containerInfo);break;case 10:var r=n.type._context,i=n.memoizedProps.value;ce(wa,r._currentValue),r._currentValue=i;break;case 13:if(r=n.memoizedState,r!==null)return r.dehydrated!==null?(ce(Te,Te.current&1),n.flags|=128,null):t&n.child.childLanes?Nf(e,n,t):(ce(Te,Te.current&1),e=Xn(e,n,t),e!==null?e.sibling:null);ce(Te,Te.current&1);break;case 19:if(r=(t&n.childLanes)!==0,e.flags&128){if(r)return Pf(e,n,t);n.flags|=128}if(i=n.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),ce(Te,Te.current),r)break;return null;case 22:case 23:return n.lanes=0,Lf(e,n,t)}return Xn(e,n,t)}var Mf,Os,Of,jf;Mf=function(e,n){for(var t=n.child;t!==null;){if(t.tag===5||t.tag===6)e.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break;for(;t.sibling===null;){if(t.return===null||t.return===n)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Os=function(){};Of=function(e,n,t,r){var i=e.memoizedProps;if(i!==r){e=n.stateNode,Nt(Pn.current);var a=null;switch(t){case"input":i=is(e,i),r=is(e,r),a=[];break;case"select":i=_e({},i,{value:void 0}),r=_e({},r,{value:void 0}),a=[];break;case"textarea":i=ss(e,i),r=ss(e,r),a=[];break;default:typeof i.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Ea)}us(t,r);var o;t=null;for(c in i)if(!r.hasOwnProperty(c)&&i.hasOwnProperty(c)&&i[c]!=null)if(c==="style"){var s=i[c];for(o in s)s.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(oi.hasOwnProperty(c)?a||(a=[]):(a=a||[]).push(c,null));for(c in r){var l=r[c];if(s=i!=null?i[c]:void 0,r.hasOwnProperty(c)&&l!==s&&(l!=null||s!=null))if(c==="style")if(s){for(o in s)!s.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&s[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(a||(a=[]),a.push(c,t)),t=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,s=s?s.__html:void 0,l!=null&&s!==l&&(a=a||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(a=a||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(oi.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&ge("scroll",e),a||s===l||(a=[])):(a=a||[]).push(c,l))}t&&(a=a||[]).push("style",t);var c=a;(n.updateQueue=c)&&(n.flags|=4)}};jf=function(e,n,t,r){t!==r&&(n.flags|=4)};function jr(e,n){if(!ye)switch(e.tailMode){case"hidden":n=e.tail;for(var t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null;break;case"collapsed":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Fe(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,r=0;if(n)for(var i=e.child;i!==null;)t|=i.lanes|i.childLanes,r|=i.subtreeFlags&14680064,r|=i.flags&14680064,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)t|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=t,n}function tm(e,n,t){var r=n.pendingProps;switch(Tl(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Fe(n),null;case 1:return qe(n.type)&&_a(),Fe(n),null;case 3:return r=n.stateNode,Tr(),me(Ze),me($e),Dl(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Vi(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&!(n.flags&256)||(n.flags|=1024,xn!==null&&(Bs(xn),xn=null))),Os(e,n),Fe(n),null;case 5:bl(n);var i=Nt(yi.current);if(t=n.type,e!==null&&n.stateNode!=null)Of(e,n,t,r,i),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!r){if(n.stateNode===null)throw Error(G(166));return Fe(n),null}if(e=Nt(Pn.current),Vi(n)){r=n.stateNode,t=n.type;var a=n.memoizedProps;switch(r[Rn]=n,r[mi]=a,e=(n.mode&1)!==0,t){case"dialog":ge("cancel",r),ge("close",r);break;case"iframe":case"object":case"embed":ge("load",r);break;case"video":case"audio":for(i=0;i<Br.length;i++)ge(Br[i],r);break;case"source":ge("error",r);break;case"img":case"image":case"link":ge("error",r),ge("load",r);break;case"details":ge("toggle",r);break;case"input":mu(r,a),ge("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!a.multiple},ge("invalid",r);break;case"textarea":yu(r,a),ge("invalid",r)}us(t,a),i=null;for(var o in a)if(a.hasOwnProperty(o)){var s=a[o];o==="children"?typeof s=="string"?r.textContent!==s&&(a.suppressHydrationWarning!==!0&&Bi(r.textContent,s,e),i=["children",s]):typeof s=="number"&&r.textContent!==""+s&&(a.suppressHydrationWarning!==!0&&Bi(r.textContent,s,e),i=["children",""+s]):oi.hasOwnProperty(o)&&s!=null&&o==="onScroll"&&ge("scroll",r)}switch(t){case"input":Oi(r),vu(r,a,!0);break;case"textarea":Oi(r),Tu(r);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(r.onclick=Ea)}r=i,n.updateQueue=r,r!==null&&(n.flags|=4)}else{o=i.nodeType===9?i:i.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=ud(t)),e==="http://www.w3.org/1999/xhtml"?t==="script"?(e=o.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=o.createElement(t,{is:r.is}):(e=o.createElement(t),t==="select"&&(o=e,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):e=o.createElementNS(e,t),e[Rn]=n,e[mi]=r,Mf(e,n,!1,!1),n.stateNode=e;e:{switch(o=cs(t,r),t){case"dialog":ge("cancel",e),ge("close",e),i=r;break;case"iframe":case"object":case"embed":ge("load",e),i=r;break;case"video":case"audio":for(i=0;i<Br.length;i++)ge(Br[i],e);i=r;break;case"source":ge("error",e),i=r;break;case"img":case"image":case"link":ge("error",e),ge("load",e),i=r;break;case"details":ge("toggle",e),i=r;break;case"input":mu(e,r),i=is(e,r),ge("invalid",e);break;case"option":i=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},i=_e({},r,{value:void 0}),ge("invalid",e);break;case"textarea":yu(e,r),i=ss(e,r),ge("invalid",e);break;default:i=r}us(t,i),s=i;for(a in s)if(s.hasOwnProperty(a)){var l=s[a];a==="style"?fd(e,l):a==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&cd(e,l)):a==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&si(e,l):typeof l=="number"&&si(e,""+l):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(oi.hasOwnProperty(a)?l!=null&&a==="onScroll"&&ge("scroll",e):l!=null&&il(e,a,l,o))}switch(t){case"input":Oi(e),vu(e,r,!1);break;case"textarea":Oi(e),Tu(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Et(r.value));break;case"select":e.multiple=!!r.multiple,a=r.value,a!=null?ur(e,!!r.multiple,a,!1):r.defaultValue!=null&&ur(e,!!r.multiple,r.defaultValue,!0);break;default:typeof i.onClick=="function"&&(e.onclick=Ea)}switch(t){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return Fe(n),null;case 6:if(e&&n.stateNode!=null)jf(e,n,e.memoizedProps,r);else{if(typeof r!="string"&&n.stateNode===null)throw Error(G(166));if(t=Nt(yi.current),Nt(Pn.current),Vi(n)){if(r=n.stateNode,t=n.memoizedProps,r[Rn]=n,(a=r.nodeValue!==t)&&(e=un,e!==null))switch(e.tag){case 3:Bi(r.nodeValue,t,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Bi(r.nodeValue,t,(e.mode&1)!==0)}a&&(n.flags|=4)}else r=(t.nodeType===9?t:t.ownerDocument).createTextNode(r),r[Rn]=n,n.stateNode=r}return Fe(n),null;case 13:if(me(Te),r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(ye&&sn!==null&&n.mode&1&&!(n.flags&128))qd(),vr(),n.flags|=98560,a=!1;else if(a=Vi(n),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(G(318));if(a=n.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(G(317));a[Rn]=n}else vr(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;Fe(n),a=!1}else xn!==null&&(Bs(xn),xn=null),a=!0;if(!a)return n.flags&65536?n:null}return n.flags&128?(n.lanes=t,n):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(n.child.flags|=8192,n.mode&1&&(e===null||Te.current&1?Ie===0&&(Ie=3):Fl())),n.updateQueue!==null&&(n.flags|=4),Fe(n),null);case 4:return Tr(),Os(e,n),e===null&&gi(n.stateNode.containerInfo),Fe(n),null;case 10:return xl(n.type._context),Fe(n),null;case 17:return qe(n.type)&&_a(),Fe(n),null;case 19:if(me(Te),a=n.memoizedState,a===null)return Fe(n),null;if(r=(n.flags&128)!==0,o=a.rendering,o===null)if(r)jr(a,!1);else{if(Ie!==0||e!==null&&e.flags&128)for(e=n.child;e!==null;){if(o=Da(e),o!==null){for(n.flags|=128,jr(a,!1),r=o.updateQueue,r!==null&&(n.updateQueue=r,n.flags|=4),n.subtreeFlags=0,r=t,t=n.child;t!==null;)a=t,e=r,a.flags&=14680066,o=a.alternate,o===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=o.childLanes,a.lanes=o.lanes,a.child=o.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=o.memoizedProps,a.memoizedState=o.memoizedState,a.updateQueue=o.updateQueue,a.type=o.type,e=o.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t=t.sibling;return ce(Te,Te.current&1|2),n.child}e=e.sibling}a.tail!==null&&xe()>_r&&(n.flags|=128,r=!0,jr(a,!1),n.lanes=4194304)}else{if(!r)if(e=Da(o),e!==null){if(n.flags|=128,r=!0,t=e.updateQueue,t!==null&&(n.updateQueue=t,n.flags|=4),jr(a,!0),a.tail===null&&a.tailMode==="hidden"&&!o.alternate&&!ye)return Fe(n),null}else 2*xe()-a.renderingStartTime>_r&&t!==1073741824&&(n.flags|=128,r=!0,jr(a,!1),n.lanes=4194304);a.isBackwards?(o.sibling=n.child,n.child=o):(t=a.last,t!==null?t.sibling=o:n.child=o,a.last=o)}return a.tail!==null?(n=a.tail,a.rendering=n,a.tail=n.sibling,a.renderingStartTime=xe(),n.sibling=null,t=Te.current,ce(Te,r?t&1|2:t&1),n):(Fe(n),null);case 22:case 23:return zl(),r=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(n.flags|=8192),r&&n.mode&1?an&1073741824&&(Fe(n),n.subtreeFlags&6&&(n.flags|=8192)):Fe(n),null;case 24:return null;case 25:return null}throw Error(G(156,n.tag))}function rm(e,n){switch(Tl(n),n.tag){case 1:return qe(n.type)&&_a(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Tr(),me(Ze),me($e),Dl(),e=n.flags,e&65536&&!(e&128)?(n.flags=e&-65537|128,n):null;case 5:return bl(n),null;case 13:if(me(Te),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(G(340));vr()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return me(Te),null;case 4:return Tr(),null;case 10:return xl(n.type._context),null;case 22:case 23:return zl(),null;case 24:return null;default:return null}}var Ki=!1,Ge=!1,im=typeof WeakSet=="function"?WeakSet:Set,J=null;function ar(e,n){var t=e.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(r){ke(e,n,r)}else t.current=null}function js(e,n,t){try{t()}catch(r){ke(e,n,r)}}var lc=!1;function am(e,n){if(Es=va,e=Fd(),vl(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var r=t.getSelection&&t.getSelection();if(r&&r.rangeCount!==0){t=r.anchorNode;var i=r.anchorOffset,a=r.focusNode;r=r.focusOffset;try{t.nodeType,a.nodeType}catch{t=null;break e}var o=0,s=-1,l=-1,c=0,d=0,f=e,g=null;n:for(;;){for(var T;f!==t||i!==0&&f.nodeType!==3||(s=o+i),f!==a||r!==0&&f.nodeType!==3||(l=o+r),f.nodeType===3&&(o+=f.nodeValue.length),(T=f.firstChild)!==null;)g=f,f=T;for(;;){if(f===e)break n;if(g===t&&++c===i&&(s=o),g===a&&++d===r&&(l=o),(T=f.nextSibling)!==null)break;f=g,g=f.parentNode}f=T}t=s===-1||l===-1?null:{start:s,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(_s={focusedElem:e,selectionRange:t},va=!1,J=n;J!==null;)if(n=J,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,J=e;else for(;J!==null;){n=J;try{var E=n.alternate;if(n.flags&1024)switch(n.tag){case 0:case 11:case 15:break;case 1:if(E!==null){var k=E.memoizedProps,C=E.memoizedState,y=n.stateNode,h=y.getSnapshotBeforeUpdate(n.elementType===n.type?k:_n(n.type,k),C);y.__reactInternalSnapshotBeforeUpdate=h}break;case 3:var v=n.stateNode.containerInfo;v.nodeType===1?v.textContent="":v.nodeType===9&&v.documentElement&&v.removeChild(v.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(G(163))}}catch(S){ke(n,n.return,S)}if(e=n.sibling,e!==null){e.return=n.return,J=e;break}J=n.return}return E=lc,lc=!1,E}function qr(e,n,t){var r=n.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var i=r=r.next;do{if((i.tag&e)===e){var a=i.destroy;i.destroy=void 0,a!==void 0&&js(n,t,a)}i=i.next}while(i!==r)}}function qa(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var t=n=n.next;do{if((t.tag&e)===e){var r=t.create;t.destroy=r()}t=t.next}while(t!==n)}}function Us(e){var n=e.ref;if(n!==null){var t=e.stateNode;switch(e.tag){case 5:e=t;break;default:e=t}typeof n=="function"?n(e):n.current=e}}function Uf(e){var n=e.alternate;n!==null&&(e.alternate=null,Uf(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[Rn],delete n[mi],delete n[Ss],delete n[Gp],delete n[$p])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function zf(e){return e.tag===5||e.tag===3||e.tag===4}function uc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||zf(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function zs(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.nodeType===8?t.parentNode.insertBefore(e,n):t.insertBefore(e,n):(t.nodeType===8?(n=t.parentNode,n.insertBefore(e,t)):(n=t,n.appendChild(e)),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=Ea));else if(r!==4&&(e=e.child,e!==null))for(zs(e,n,t),e=e.sibling;e!==null;)zs(e,n,t),e=e.sibling}function Fs(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.insertBefore(e,n):t.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Fs(e,n,t),e=e.sibling;e!==null;)Fs(e,n,t),e=e.sibling}var Me=null,kn=!1;function tt(e,n,t){for(t=t.child;t!==null;)Ff(e,n,t),t=t.sibling}function Ff(e,n,t){if(Nn&&typeof Nn.onCommitFiberUnmount=="function")try{Nn.onCommitFiberUnmount(Va,t)}catch{}switch(t.tag){case 5:Ge||ar(t,n);case 6:var r=Me,i=kn;Me=null,tt(e,n,t),Me=r,kn=i,Me!==null&&(kn?(e=Me,t=t.stateNode,e.nodeType===8?e.parentNode.removeChild(t):e.removeChild(t)):Me.removeChild(t.stateNode));break;case 18:Me!==null&&(kn?(e=Me,t=t.stateNode,e.nodeType===8?Ro(e.parentNode,t):e.nodeType===1&&Ro(e,t),di(e)):Ro(Me,t.stateNode));break;case 4:r=Me,i=kn,Me=t.stateNode.containerInfo,kn=!0,tt(e,n,t),Me=r,kn=i;break;case 0:case 11:case 14:case 15:if(!Ge&&(r=t.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){i=r=r.next;do{var a=i,o=a.destroy;a=a.tag,o!==void 0&&(a&2||a&4)&&js(t,n,o),i=i.next}while(i!==r)}tt(e,n,t);break;case 1:if(!Ge&&(ar(t,n),r=t.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=t.memoizedProps,r.state=t.memoizedState,r.componentWillUnmount()}catch(s){ke(t,n,s)}tt(e,n,t);break;case 21:tt(e,n,t);break;case 22:t.mode&1?(Ge=(r=Ge)||t.memoizedState!==null,tt(e,n,t),Ge=r):tt(e,n,t);break;default:tt(e,n,t)}}function cc(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var t=e.stateNode;t===null&&(t=e.stateNode=new im),n.forEach(function(r){var i=gm.bind(null,e,r);t.has(r)||(t.add(r),r.then(i,i))})}}function En(e,n){var t=n.deletions;if(t!==null)for(var r=0;r<t.length;r++){var i=t[r];try{var a=e,o=n,s=o;e:for(;s!==null;){switch(s.tag){case 5:Me=s.stateNode,kn=!1;break e;case 3:Me=s.stateNode.containerInfo,kn=!0;break e;case 4:Me=s.stateNode.containerInfo,kn=!0;break e}s=s.return}if(Me===null)throw Error(G(160));Ff(a,o,i),Me=null,kn=!1;var l=i.alternate;l!==null&&(l.return=null),i.return=null}catch(c){ke(i,n,c)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)Gf(n,e),n=n.sibling}function Gf(e,n){var t=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(En(n,e),In(e),r&4){try{qr(3,e,e.return),qa(3,e)}catch(k){ke(e,e.return,k)}try{qr(5,e,e.return)}catch(k){ke(e,e.return,k)}}break;case 1:En(n,e),In(e),r&512&&t!==null&&ar(t,t.return);break;case 5:if(En(n,e),In(e),r&512&&t!==null&&ar(t,t.return),e.flags&32){var i=e.stateNode;try{si(i,"")}catch(k){ke(e,e.return,k)}}if(r&4&&(i=e.stateNode,i!=null)){var a=e.memoizedProps,o=t!==null?t.memoizedProps:a,s=e.type,l=e.updateQueue;if(e.updateQueue=null,l!==null)try{s==="input"&&a.type==="radio"&&a.name!=null&&sd(i,a),cs(s,o);var c=cs(s,a);for(o=0;o<l.length;o+=2){var d=l[o],f=l[o+1];d==="style"?fd(i,f):d==="dangerouslySetInnerHTML"?cd(i,f):d==="children"?si(i,f):il(i,d,f,c)}switch(s){case"input":as(i,a);break;case"textarea":ld(i,a);break;case"select":var g=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!a.multiple;var T=a.value;T!=null?ur(i,!!a.multiple,T,!1):g!==!!a.multiple&&(a.defaultValue!=null?ur(i,!!a.multiple,a.defaultValue,!0):ur(i,!!a.multiple,a.multiple?[]:"",!1))}i[mi]=a}catch(k){ke(e,e.return,k)}}break;case 6:if(En(n,e),In(e),r&4){if(e.stateNode===null)throw Error(G(162));i=e.stateNode,a=e.memoizedProps;try{i.nodeValue=a}catch(k){ke(e,e.return,k)}}break;case 3:if(En(n,e),In(e),r&4&&t!==null&&t.memoizedState.isDehydrated)try{di(n.containerInfo)}catch(k){ke(e,e.return,k)}break;case 4:En(n,e),In(e);break;case 13:En(n,e),In(e),i=e.child,i.flags&8192&&(a=i.memoizedState!==null,i.stateNode.isHidden=a,!a||i.alternate!==null&&i.alternate.memoizedState!==null||(jl=xe())),r&4&&cc(e);break;case 22:if(d=t!==null&&t.memoizedState!==null,e.mode&1?(Ge=(c=Ge)||d,En(n,e),Ge=c):En(n,e),In(e),r&8192){if(c=e.memoizedState!==null,(e.stateNode.isHidden=c)&&!d&&e.mode&1)for(J=e,d=e.child;d!==null;){for(f=J=d;J!==null;){switch(g=J,T=g.child,g.tag){case 0:case 11:case 14:case 15:qr(4,g,g.return);break;case 1:ar(g,g.return);var E=g.stateNode;if(typeof E.componentWillUnmount=="function"){r=g,t=g.return;try{n=r,E.props=n.memoizedProps,E.state=n.memoizedState,E.componentWillUnmount()}catch(k){ke(r,t,k)}}break;case 5:ar(g,g.return);break;case 22:if(g.memoizedState!==null){fc(f);continue}}T!==null?(T.return=g,J=T):fc(f)}d=d.sibling}e:for(d=null,f=e;;){if(f.tag===5){if(d===null){d=f;try{i=f.stateNode,c?(a=i.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(s=f.stateNode,l=f.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,s.style.display=dd("display",o))}catch(k){ke(e,e.return,k)}}}else if(f.tag===6){if(d===null)try{f.stateNode.nodeValue=c?"":f.memoizedProps}catch(k){ke(e,e.return,k)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===e)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===e)break e;for(;f.sibling===null;){if(f.return===null||f.return===e)break e;d===f&&(d=null),f=f.return}d===f&&(d=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:En(n,e),In(e),r&4&&cc(e);break;case 21:break;default:En(n,e),In(e)}}function In(e){var n=e.flags;if(n&2){try{e:{for(var t=e.return;t!==null;){if(zf(t)){var r=t;break e}t=t.return}throw Error(G(160))}switch(r.tag){case 5:var i=r.stateNode;r.flags&32&&(si(i,""),r.flags&=-33);var a=uc(e);Fs(e,a,i);break;case 3:case 4:var o=r.stateNode.containerInfo,s=uc(e);zs(e,s,o);break;default:throw Error(G(161))}}catch(l){ke(e,e.return,l)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function om(e,n,t){J=e,$f(e)}function $f(e,n,t){for(var r=(e.mode&1)!==0;J!==null;){var i=J,a=i.child;if(i.tag===22&&r){var o=i.memoizedState!==null||Ki;if(!o){var s=i.alternate,l=s!==null&&s.memoizedState!==null||Ge;s=Ki;var c=Ge;if(Ki=o,(Ge=l)&&!c)for(J=i;J!==null;)o=J,l=o.child,o.tag===22&&o.memoizedState!==null?hc(i):l!==null?(l.return=o,J=l):hc(i);for(;a!==null;)J=a,$f(a),a=a.sibling;J=i,Ki=s,Ge=c}dc(e)}else i.subtreeFlags&8772&&a!==null?(a.return=i,J=a):dc(e)}}function dc(e){for(;J!==null;){var n=J;if(n.flags&8772){var t=n.alternate;try{if(n.flags&8772)switch(n.tag){case 0:case 11:case 15:Ge||qa(5,n);break;case 1:var r=n.stateNode;if(n.flags&4&&!Ge)if(t===null)r.componentDidMount();else{var i=n.elementType===n.type?t.memoizedProps:_n(n.type,t.memoizedProps);r.componentDidUpdate(i,t.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var a=n.updateQueue;a!==null&&Ku(n,a,r);break;case 3:var o=n.updateQueue;if(o!==null){if(t=null,n.child!==null)switch(n.child.tag){case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}Ku(n,o,t)}break;case 5:var s=n.stateNode;if(t===null&&n.flags&4){t=s;var l=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var c=n.alternate;if(c!==null){var d=c.memoizedState;if(d!==null){var f=d.dehydrated;f!==null&&di(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(G(163))}Ge||n.flags&512&&Us(n)}catch(g){ke(n,n.return,g)}}if(n===e){J=null;break}if(t=n.sibling,t!==null){t.return=n.return,J=t;break}J=n.return}}function fc(e){for(;J!==null;){var n=J;if(n===e){J=null;break}var t=n.sibling;if(t!==null){t.return=n.return,J=t;break}J=n.return}}function hc(e){for(;J!==null;){var n=J;try{switch(n.tag){case 0:case 11:case 15:var t=n.return;try{qa(4,n)}catch(l){ke(n,t,l)}break;case 1:var r=n.stateNode;if(typeof r.componentDidMount=="function"){var i=n.return;try{r.componentDidMount()}catch(l){ke(n,i,l)}}var a=n.return;try{Us(n)}catch(l){ke(n,a,l)}break;case 5:var o=n.return;try{Us(n)}catch(l){ke(n,o,l)}}}catch(l){ke(n,n.return,l)}if(n===e){J=null;break}var s=n.sibling;if(s!==null){s.return=n.return,J=s;break}J=n.return}}var sm=Math.ceil,Ca=qn.ReactCurrentDispatcher,Ml=qn.ReactCurrentOwner,mn=qn.ReactCurrentBatchConfig,ie=0,Pe=null,Se=null,Oe=0,an=0,or=xt(0),Ie=0,ki=null,Ft=0,eo=0,Ol=0,ei=null,Qe=null,jl=0,_r=1/0,$n=null,Ra=!1,Gs=null,mt=null,Ji=!1,ct=null,Na=0,ni=0,$s=null,la=-1,ua=0;function We(){return ie&6?xe():la!==-1?la:la=xe()}function vt(e){return e.mode&1?ie&2&&Oe!==0?Oe&-Oe:Bp.transition!==null?(ua===0&&(ua=Sd()),ua):(e=oe,e!==0||(e=window.event,e=e===void 0?16:Cd(e.type)),e):1}function wn(e,n,t,r){if(50<ni)throw ni=0,$s=null,Error(G(185));wi(e,t,r),(!(ie&2)||e!==Pe)&&(e===Pe&&(!(ie&2)&&(eo|=t),Ie===4&&st(e,Oe)),en(e,r),t===1&&ie===0&&!(n.mode&1)&&(_r=xe()+500,Qa&&St()))}function en(e,n){var t=e.callbackNode;Bg(e,n);var r=ma(e,e===Pe?Oe:0);if(r===0)t!==null&&ku(t),e.callbackNode=null,e.callbackPriority=0;else if(n=r&-r,e.callbackPriority!==n){if(t!=null&&ku(t),n===1)e.tag===0?Hp(gc.bind(null,e)):Qd(gc.bind(null,e)),zp(function(){!(ie&6)&&St()}),t=null;else{switch(wd(r)){case 1:t=ul;break;case 4:t=kd;break;case 16:t=pa;break;case 536870912:t=xd;break;default:t=pa}t=Qf(t,Hf.bind(null,e))}e.callbackPriority=n,e.callbackNode=t}}function Hf(e,n){if(la=-1,ua=0,ie&6)throw Error(G(327));var t=e.callbackNode;if(gr()&&e.callbackNode!==t)return null;var r=ma(e,e===Pe?Oe:0);if(r===0)return null;if(r&30||r&e.expiredLanes||n)n=Pa(e,r);else{n=r;var i=ie;ie|=2;var a=Vf();(Pe!==e||Oe!==n)&&($n=null,_r=xe()+500,Pt(e,n));do try{cm();break}catch(s){Bf(e,s)}while(1);kl(),Ca.current=a,ie=i,Se!==null?n=0:(Pe=null,Oe=0,n=Ie)}if(n!==0){if(n===2&&(i=ps(e),i!==0&&(r=i,n=Hs(e,i))),n===1)throw t=ki,Pt(e,0),st(e,r),en(e,xe()),t;if(n===6)st(e,r);else{if(i=e.current.alternate,!(r&30)&&!lm(i)&&(n=Pa(e,r),n===2&&(a=ps(e),a!==0&&(r=a,n=Hs(e,a))),n===1))throw t=ki,Pt(e,0),st(e,r),en(e,xe()),t;switch(e.finishedWork=i,e.finishedLanes=r,n){case 0:case 1:throw Error(G(345));case 2:Lt(e,Qe,$n);break;case 3:if(st(e,r),(r&130023424)===r&&(n=jl+500-xe(),10<n)){if(ma(e,0)!==0)break;if(i=e.suspendedLanes,(i&r)!==r){We(),e.pingedLanes|=e.suspendedLanes&i;break}e.timeoutHandle=xs(Lt.bind(null,e,Qe,$n),n);break}Lt(e,Qe,$n);break;case 4:if(st(e,r),(r&4194240)===r)break;for(n=e.eventTimes,i=-1;0<r;){var o=31-Sn(r);a=1<<o,o=n[o],o>i&&(i=o),r&=~a}if(r=i,r=xe()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*sm(r/1960))-r,10<r){e.timeoutHandle=xs(Lt.bind(null,e,Qe,$n),r);break}Lt(e,Qe,$n);break;case 5:Lt(e,Qe,$n);break;default:throw Error(G(329))}}}return en(e,xe()),e.callbackNode===t?Hf.bind(null,e):null}function Hs(e,n){var t=ei;return e.current.memoizedState.isDehydrated&&(Pt(e,n).flags|=256),e=Pa(e,n),e!==2&&(n=Qe,Qe=t,n!==null&&Bs(n)),e}function Bs(e){Qe===null?Qe=e:Qe.push.apply(Qe,e)}function lm(e){for(var n=e;;){if(n.flags&16384){var t=n.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var r=0;r<t.length;r++){var i=t[r],a=i.getSnapshot;i=i.value;try{if(!An(a(),i))return!1}catch{return!1}}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function st(e,n){for(n&=~Ol,n&=~eo,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var t=31-Sn(n),r=1<<t;e[t]=-1,n&=~r}}function gc(e){if(ie&6)throw Error(G(327));gr();var n=ma(e,0);if(!(n&1))return en(e,xe()),null;var t=Pa(e,n);if(e.tag!==0&&t===2){var r=ps(e);r!==0&&(n=r,t=Hs(e,r))}if(t===1)throw t=ki,Pt(e,0),st(e,n),en(e,xe()),t;if(t===6)throw Error(G(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,Lt(e,Qe,$n),en(e,xe()),null}function Ul(e,n){var t=ie;ie|=1;try{return e(n)}finally{ie=t,ie===0&&(_r=xe()+500,Qa&&St())}}function Gt(e){ct!==null&&ct.tag===0&&!(ie&6)&&gr();var n=ie;ie|=1;var t=mn.transition,r=oe;try{if(mn.transition=null,oe=1,e)return e()}finally{oe=r,mn.transition=t,ie=n,!(ie&6)&&St()}}function zl(){an=or.current,me(or)}function Pt(e,n){e.finishedWork=null,e.finishedLanes=0;var t=e.timeoutHandle;if(t!==-1&&(e.timeoutHandle=-1,Up(t)),Se!==null)for(t=Se.return;t!==null;){var r=t;switch(Tl(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&_a();break;case 3:Tr(),me(Ze),me($e),Dl();break;case 5:bl(r);break;case 4:Tr();break;case 13:me(Te);break;case 19:me(Te);break;case 10:xl(r.type._context);break;case 22:case 23:zl()}t=t.return}if(Pe=e,Se=e=yt(e.current,null),Oe=an=n,Ie=0,ki=null,Ol=eo=Ft=0,Qe=ei=null,Rt!==null){for(n=0;n<Rt.length;n++)if(t=Rt[n],r=t.interleaved,r!==null){t.interleaved=null;var i=r.next,a=t.pending;if(a!==null){var o=a.next;a.next=i,r.next=o}t.pending=r}Rt=null}return e}function Bf(e,n){do{var t=Se;try{if(kl(),aa.current=La,Ia){for(var r=Ee.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}Ia=!1}if(zt=0,Ne=De=Ee=null,Zr=!1,Ti=0,Ml.current=null,t===null||t.return===null){Ie=1,ki=n,Se=null;break}e:{var a=e,o=t.return,s=t,l=n;if(n=Oe,s.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,d=s,f=d.tag;if(!(d.mode&1)&&(f===0||f===11||f===15)){var g=d.alternate;g?(d.updateQueue=g.updateQueue,d.memoizedState=g.memoizedState,d.lanes=g.lanes):(d.updateQueue=null,d.memoizedState=null)}var T=nc(o);if(T!==null){T.flags&=-257,tc(T,o,s,a,n),T.mode&1&&ec(a,c,n),n=T,l=c;var E=n.updateQueue;if(E===null){var k=new Set;k.add(l),n.updateQueue=k}else E.add(l);break e}else{if(!(n&1)){ec(a,c,n),Fl();break e}l=Error(G(426))}}else if(ye&&s.mode&1){var C=nc(o);if(C!==null){!(C.flags&65536)&&(C.flags|=256),tc(C,o,s,a,n),El(Er(l,s));break e}}a=l=Er(l,s),Ie!==4&&(Ie=2),ei===null?ei=[a]:ei.push(a),a=o;do{switch(a.tag){case 3:a.flags|=65536,n&=-n,a.lanes|=n;var y=bf(a,l,n);Yu(a,y);break e;case 1:s=l;var h=a.type,v=a.stateNode;if(!(a.flags&128)&&(typeof h.getDerivedStateFromError=="function"||v!==null&&typeof v.componentDidCatch=="function"&&(mt===null||!mt.has(v)))){a.flags|=65536,n&=-n,a.lanes|=n;var S=Df(a,s,n);Yu(a,S);break e}}a=a.return}while(a!==null)}Yf(t)}catch(_){n=_,Se===t&&t!==null&&(Se=t=t.return);continue}break}while(1)}function Vf(){var e=Ca.current;return Ca.current=La,e===null?La:e}function Fl(){(Ie===0||Ie===3||Ie===2)&&(Ie=4),Pe===null||!(Ft&268435455)&&!(eo&268435455)||st(Pe,Oe)}function Pa(e,n){var t=ie;ie|=2;var r=Vf();(Pe!==e||Oe!==n)&&($n=null,Pt(e,n));do try{um();break}catch(i){Bf(e,i)}while(1);if(kl(),ie=t,Ca.current=r,Se!==null)throw Error(G(261));return Pe=null,Oe=0,Ie}function um(){for(;Se!==null;)Wf(Se)}function cm(){for(;Se!==null&&!Mg();)Wf(Se)}function Wf(e){var n=Jf(e.alternate,e,an);e.memoizedProps=e.pendingProps,n===null?Yf(e):Se=n,Ml.current=null}function Yf(e){var n=e;do{var t=n.alternate;if(e=n.return,n.flags&32768){if(t=rm(t,n),t!==null){t.flags&=32767,Se=t;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Ie=6,Se=null;return}}else if(t=tm(t,n,an),t!==null){Se=t;return}if(n=n.sibling,n!==null){Se=n;return}Se=n=e}while(n!==null);Ie===0&&(Ie=5)}function Lt(e,n,t){var r=oe,i=mn.transition;try{mn.transition=null,oe=1,dm(e,n,t,r)}finally{mn.transition=i,oe=r}return null}function dm(e,n,t,r){do gr();while(ct!==null);if(ie&6)throw Error(G(327));t=e.finishedWork;var i=e.finishedLanes;if(t===null)return null;if(e.finishedWork=null,e.finishedLanes=0,t===e.current)throw Error(G(177));e.callbackNode=null,e.callbackPriority=0;var a=t.lanes|t.childLanes;if(Vg(e,a),e===Pe&&(Se=Pe=null,Oe=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Ji||(Ji=!0,Qf(pa,function(){return gr(),null})),a=(t.flags&15990)!==0,t.subtreeFlags&15990||a){a=mn.transition,mn.transition=null;var o=oe;oe=1;var s=ie;ie|=4,Ml.current=null,am(e,t),Gf(t,e),Cp(_s),va=!!Es,_s=Es=null,e.current=t,om(t),Og(),ie=s,oe=o,mn.transition=a}else e.current=t;if(Ji&&(Ji=!1,ct=e,Na=i),a=e.pendingLanes,a===0&&(mt=null),zg(t.stateNode),en(e,xe()),n!==null)for(r=e.onRecoverableError,t=0;t<n.length;t++)i=n[t],r(i.value,{componentStack:i.stack,digest:i.digest});if(Ra)throw Ra=!1,e=Gs,Gs=null,e;return Na&1&&e.tag!==0&&gr(),a=e.pendingLanes,a&1?e===$s?ni++:(ni=0,$s=e):ni=0,St(),null}function gr(){if(ct!==null){var e=wd(Na),n=mn.transition,t=oe;try{if(mn.transition=null,oe=16>e?16:e,ct===null)var r=!1;else{if(e=ct,ct=null,Na=0,ie&6)throw Error(G(331));var i=ie;for(ie|=4,J=e.current;J!==null;){var a=J,o=a.child;if(J.flags&16){var s=a.deletions;if(s!==null){for(var l=0;l<s.length;l++){var c=s[l];for(J=c;J!==null;){var d=J;switch(d.tag){case 0:case 11:case 15:qr(8,d,a)}var f=d.child;if(f!==null)f.return=d,J=f;else for(;J!==null;){d=J;var g=d.sibling,T=d.return;if(Uf(d),d===c){J=null;break}if(g!==null){g.return=T,J=g;break}J=T}}}var E=a.alternate;if(E!==null){var k=E.child;if(k!==null){E.child=null;do{var C=k.sibling;k.sibling=null,k=C}while(k!==null)}}J=a}}if(a.subtreeFlags&2064&&o!==null)o.return=a,J=o;else e:for(;J!==null;){if(a=J,a.flags&2048)switch(a.tag){case 0:case 11:case 15:qr(9,a,a.return)}var y=a.sibling;if(y!==null){y.return=a.return,J=y;break e}J=a.return}}var h=e.current;for(J=h;J!==null;){o=J;var v=o.child;if(o.subtreeFlags&2064&&v!==null)v.return=o,J=v;else e:for(o=h;J!==null;){if(s=J,s.flags&2048)try{switch(s.tag){case 0:case 11:case 15:qa(9,s)}}catch(_){ke(s,s.return,_)}if(s===o){J=null;break e}var S=s.sibling;if(S!==null){S.return=s.return,J=S;break e}J=s.return}}if(ie=i,St(),Nn&&typeof Nn.onPostCommitFiberRoot=="function")try{Nn.onPostCommitFiberRoot(Va,e)}catch{}r=!0}return r}finally{oe=t,mn.transition=n}}return!1}function pc(e,n,t){n=Er(t,n),n=bf(e,n,1),e=pt(e,n,1),n=We(),e!==null&&(wi(e,1,n),en(e,n))}function ke(e,n,t){if(e.tag===3)pc(e,e,t);else for(;n!==null;){if(n.tag===3){pc(n,e,t);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(mt===null||!mt.has(r))){e=Er(t,e),e=Df(n,e,1),n=pt(n,e,1),e=We(),n!==null&&(wi(n,1,e),en(n,e));break}}n=n.return}}function fm(e,n,t){var r=e.pingCache;r!==null&&r.delete(n),n=We(),e.pingedLanes|=e.suspendedLanes&t,Pe===e&&(Oe&t)===t&&(Ie===4||Ie===3&&(Oe&130023424)===Oe&&500>xe()-jl?Pt(e,0):Ol|=t),en(e,n)}function Kf(e,n){n===0&&(e.mode&1?(n=zi,zi<<=1,!(zi&130023424)&&(zi=4194304)):n=1);var t=We();e=Qn(e,n),e!==null&&(wi(e,n,t),en(e,t))}function hm(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),Kf(e,t)}function gm(e,n){var t=0;switch(e.tag){case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(t=i.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(G(314))}r!==null&&r.delete(n),Kf(e,t)}var Jf;Jf=function(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps||Ze.current)Xe=!0;else{if(!(e.lanes&t)&&!(n.flags&128))return Xe=!1,nm(e,n,t);Xe=!!(e.flags&131072)}else Xe=!1,ye&&n.flags&1048576&&Xd(n,Sa,n.index);switch(n.lanes=0,n.tag){case 2:var r=n.type;sa(e,n),e=n.pendingProps;var i=mr(n,$e.current);hr(n,t),i=Ll(null,n,r,e,i,t);var a=Cl();return n.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,qe(r)?(a=!0,ka(n)):a=!1,n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,wl(n),i.updater=Xa,n.stateNode=i,i._reactInternals=n,Ls(n,r,e,t),n=Ns(null,n,r,!0,a,t)):(n.tag=0,ye&&a&&yl(n),Be(null,n,i,t),n=n.child),n;case 16:r=n.elementType;e:{switch(sa(e,n),e=n.pendingProps,i=r._init,r=i(r._payload),n.type=r,i=n.tag=mm(r),e=_n(r,e),i){case 0:n=Rs(null,n,r,e,t);break e;case 1:n=ac(null,n,r,e,t);break e;case 11:n=rc(null,n,r,e,t);break e;case 14:n=ic(null,n,r,_n(r.type,e),t);break e}throw Error(G(306,r,""))}return n;case 0:return r=n.type,i=n.pendingProps,i=n.elementType===r?i:_n(r,i),Rs(e,n,r,i,t);case 1:return r=n.type,i=n.pendingProps,i=n.elementType===r?i:_n(r,i),ac(e,n,r,i,t);case 3:e:{if(Rf(n),e===null)throw Error(G(387));r=n.pendingProps,a=n.memoizedState,i=a.element,nf(e,n),ba(n,r,null,t);var o=n.memoizedState;if(r=o.element,a.isDehydrated)if(a={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},n.updateQueue.baseState=a,n.memoizedState=a,n.flags&256){i=Er(Error(G(423)),n),n=oc(e,n,r,t,i);break e}else if(r!==i){i=Er(Error(G(424)),n),n=oc(e,n,r,t,i);break e}else for(sn=gt(n.stateNode.containerInfo.firstChild),un=n,ye=!0,xn=null,t=of(n,null,r,t),n.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(vr(),r===i){n=Xn(e,n,t);break e}Be(e,n,r,t)}n=n.child}return n;case 5:return sf(n),e===null&&bs(n),r=n.type,i=n.pendingProps,a=e!==null?e.memoizedProps:null,o=i.children,ks(r,i)?o=null:a!==null&&ks(r,a)&&(n.flags|=32),Cf(e,n),Be(e,n,o,t),n.child;case 6:return e===null&&bs(n),null;case 13:return Nf(e,n,t);case 4:return Al(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=yr(n,null,r,t):Be(e,n,r,t),n.child;case 11:return r=n.type,i=n.pendingProps,i=n.elementType===r?i:_n(r,i),rc(e,n,r,i,t);case 7:return Be(e,n,n.pendingProps,t),n.child;case 8:return Be(e,n,n.pendingProps.children,t),n.child;case 12:return Be(e,n,n.pendingProps.children,t),n.child;case 10:e:{if(r=n.type._context,i=n.pendingProps,a=n.memoizedProps,o=i.value,ce(wa,r._currentValue),r._currentValue=o,a!==null)if(An(a.value,o)){if(a.children===i.children&&!Ze.current){n=Xn(e,n,t);break e}}else for(a=n.child,a!==null&&(a.return=n);a!==null;){var s=a.dependencies;if(s!==null){o=a.child;for(var l=s.firstContext;l!==null;){if(l.context===r){if(a.tag===1){l=Yn(-1,t&-t),l.tag=2;var c=a.updateQueue;if(c!==null){c=c.shared;var d=c.pending;d===null?l.next=l:(l.next=d.next,d.next=l),c.pending=l}}a.lanes|=t,l=a.alternate,l!==null&&(l.lanes|=t),Ds(a.return,t,n),s.lanes|=t;break}l=l.next}}else if(a.tag===10)o=a.type===n.type?null:a.child;else if(a.tag===18){if(o=a.return,o===null)throw Error(G(341));o.lanes|=t,s=o.alternate,s!==null&&(s.lanes|=t),Ds(o,t,n),o=a.sibling}else o=a.child;if(o!==null)o.return=a;else for(o=a;o!==null;){if(o===n){o=null;break}if(a=o.sibling,a!==null){a.return=o.return,o=a;break}o=o.return}a=o}Be(e,n,i.children,t),n=n.child}return n;case 9:return i=n.type,r=n.pendingProps.children,hr(n,t),i=vn(i),r=r(i),n.flags|=1,Be(e,n,r,t),n.child;case 14:return r=n.type,i=_n(r,n.pendingProps),i=_n(r.type,i),ic(e,n,r,i,t);case 15:return If(e,n,n.type,n.pendingProps,t);case 17:return r=n.type,i=n.pendingProps,i=n.elementType===r?i:_n(r,i),sa(e,n),n.tag=1,qe(r)?(e=!0,ka(n)):e=!1,hr(n,t),rf(n,r,i),Ls(n,r,i,t),Ns(null,n,r,!0,e,t);case 19:return Pf(e,n,t);case 22:return Lf(e,n,t)}throw Error(G(156,n.tag))};function Qf(e,n){return _d(e,n)}function pm(e,n,t,r){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function pn(e,n,t,r){return new pm(e,n,t,r)}function Gl(e){return e=e.prototype,!(!e||!e.isReactComponent)}function mm(e){if(typeof e=="function")return Gl(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ol)return 11;if(e===sl)return 14}return 2}function yt(e,n){var t=e.alternate;return t===null?(t=pn(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&14680064,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t}function ca(e,n,t,r,i,a){var o=2;if(r=e,typeof e=="function")Gl(e)&&(o=1);else if(typeof e=="string")o=5;else e:switch(e){case Qt:return Mt(t.children,i,a,n);case al:o=8,i|=8;break;case es:return e=pn(12,t,n,i|2),e.elementType=es,e.lanes=a,e;case ns:return e=pn(13,t,n,i),e.elementType=ns,e.lanes=a,e;case ts:return e=pn(19,t,n,i),e.elementType=ts,e.lanes=a,e;case id:return no(t,i,a,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case td:o=10;break e;case rd:o=9;break e;case ol:o=11;break e;case sl:o=14;break e;case it:o=16,r=null;break e}throw Error(G(130,e==null?e:typeof e,""))}return n=pn(o,t,n,i),n.elementType=e,n.type=r,n.lanes=a,n}function Mt(e,n,t,r){return e=pn(7,e,r,n),e.lanes=t,e}function no(e,n,t,r){return e=pn(22,e,r,n),e.elementType=id,e.lanes=t,e.stateNode={isHidden:!1},e}function Fo(e,n,t){return e=pn(6,e,null,n),e.lanes=t,e}function Go(e,n,t){return n=pn(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function vm(e,n,t,r,i){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=_o(0),this.expirationTimes=_o(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=_o(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function $l(e,n,t,r,i,a,o,s,l){return e=new vm(e,n,t,s,l),n===1?(n=1,a===!0&&(n|=8)):n=0,a=pn(3,null,null,n),e.current=a,a.stateNode=e,a.memoizedState={element:r,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},wl(a),e}function ym(e,n,t){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Jt,key:r==null?null:""+r,children:e,containerInfo:n,implementation:t}}function Xf(e){if(!e)return _t;e=e._reactInternals;e:{if(Bt(e)!==e||e.tag!==1)throw Error(G(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(qe(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(G(171))}if(e.tag===1){var t=e.type;if(qe(t))return Jd(e,t,n)}return n}function Zf(e,n,t,r,i,a,o,s,l){return e=$l(t,r,!0,e,i,a,o,s,l),e.context=Xf(null),t=e.current,r=We(),i=vt(t),a=Yn(r,i),a.callback=n??null,pt(t,a,i),e.current.lanes=i,wi(e,i,r),en(e,r),e}function to(e,n,t,r){var i=n.current,a=We(),o=vt(i);return t=Xf(t),n.context===null?n.context=t:n.pendingContext=t,n=Yn(a,o),n.payload={element:e},r=r===void 0?null:r,r!==null&&(n.callback=r),e=pt(i,n,o),e!==null&&(wn(e,i,o,a),ia(e,i,o)),o}function Ma(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function mc(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function Hl(e,n){mc(e,n),(e=e.alternate)&&mc(e,n)}function Tm(){return null}var qf=typeof reportError=="function"?reportError:function(e){console.error(e)};function Bl(e){this._internalRoot=e}ro.prototype.render=Bl.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(G(409));to(e,n,null,null)};ro.prototype.unmount=Bl.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;Gt(function(){to(null,e,null,null)}),n[Jn]=null}};function ro(e){this._internalRoot=e}ro.prototype.unstable_scheduleHydration=function(e){if(e){var n=Dd();e={blockedOn:null,target:e,priority:n};for(var t=0;t<ot.length&&n!==0&&n<ot[t].priority;t++);ot.splice(t,0,e),t===0&&Ld(e)}};function Vl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function io(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function vc(){}function Em(e,n,t,r,i){if(i){if(typeof r=="function"){var a=r;r=function(){var c=Ma(o);a.call(c)}}var o=Zf(n,r,e,0,null,!1,!1,"",vc);return e._reactRootContainer=o,e[Jn]=o.current,gi(e.nodeType===8?e.parentNode:e),Gt(),o}for(;i=e.lastChild;)e.removeChild(i);if(typeof r=="function"){var s=r;r=function(){var c=Ma(l);s.call(c)}}var l=$l(e,0,!1,null,null,!1,!1,"",vc);return e._reactRootContainer=l,e[Jn]=l.current,gi(e.nodeType===8?e.parentNode:e),Gt(function(){to(n,l,t,r)}),l}function ao(e,n,t,r,i){var a=t._reactRootContainer;if(a){var o=a;if(typeof i=="function"){var s=i;i=function(){var l=Ma(o);s.call(l)}}to(n,o,e,i)}else o=Em(t,n,e,i,r);return Ma(o)}Ad=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var t=Hr(n.pendingLanes);t!==0&&(cl(n,t|1),en(n,xe()),!(ie&6)&&(_r=xe()+500,St()))}break;case 13:Gt(function(){var r=Qn(e,1);if(r!==null){var i=We();wn(r,e,1,i)}}),Hl(e,1)}};dl=function(e){if(e.tag===13){var n=Qn(e,134217728);if(n!==null){var t=We();wn(n,e,134217728,t)}Hl(e,134217728)}};bd=function(e){if(e.tag===13){var n=vt(e),t=Qn(e,n);if(t!==null){var r=We();wn(t,e,n,r)}Hl(e,n)}};Dd=function(){return oe};Id=function(e,n){var t=oe;try{return oe=e,n()}finally{oe=t}};fs=function(e,n,t){switch(n){case"input":if(as(e,t),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<t.length;n++){var r=t[n];if(r!==e&&r.form===e.form){var i=Ja(r);if(!i)throw Error(G(90));od(r),as(r,i)}}}break;case"textarea":ld(e,t);break;case"select":n=t.value,n!=null&&ur(e,!!t.multiple,n,!1)}};pd=Ul;md=Gt;var _m={usingClientEntryPoint:!1,Events:[bi,er,Ja,hd,gd,Ul]},Ur={findFiberByHostInstance:Ct,bundleType:0,version:"18.2.0",rendererPackageName:"react-dom"},km={bundleType:Ur.bundleType,version:Ur.version,rendererPackageName:Ur.rendererPackageName,rendererConfig:Ur.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:qn.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Td(e),e===null?null:e.stateNode},findFiberByHostInstance:Ur.findFiberByHostInstance||Tm,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.2.0-next-9e3b772b8-20220608"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Qi=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Qi.isDisabled&&Qi.supportsFiber)try{Va=Qi.inject(km),Nn=Qi}catch{}}dn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=_m;dn.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Vl(n))throw Error(G(200));return ym(e,n,null,t)};dn.createRoot=function(e,n){if(!Vl(e))throw Error(G(299));var t=!1,r="",i=qf;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),n=$l(e,1,!1,null,null,t,!1,r,i),e[Jn]=n.current,gi(e.nodeType===8?e.parentNode:e),new Bl(n)};dn.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(G(188)):(e=Object.keys(e).join(","),Error(G(268,e)));return e=Td(n),e=e===null?null:e.stateNode,e};dn.flushSync=function(e){return Gt(e)};dn.hydrate=function(e,n,t){if(!io(n))throw Error(G(200));return ao(null,e,n,!0,t)};dn.hydrateRoot=function(e,n,t){if(!Vl(e))throw Error(G(405));var r=t!=null&&t.hydratedSources||null,i=!1,a="",o=qf;if(t!=null&&(t.unstable_strictMode===!0&&(i=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),n=Zf(n,null,e,1,t??null,i,!1,a,o),e[Jn]=n.current,gi(e),r)for(e=0;e<r.length;e++)t=r[e],i=t._getVersion,i=i(t._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[t,i]:n.mutableSourceEagerHydrationData.push(t,i);return new ro(n)};dn.render=function(e,n,t){if(!io(n))throw Error(G(200));return ao(null,e,n,!1,t)};dn.unmountComponentAtNode=function(e){if(!io(e))throw Error(G(40));return e._reactRootContainer?(Gt(function(){ao(null,null,e,!1,function(){e._reactRootContainer=null,e[Jn]=null})}),!0):!1};dn.unstable_batchedUpdates=Ul;dn.unstable_renderSubtreeIntoContainer=function(e,n,t,r){if(!io(t))throw Error(G(200));if(e==null||e._reactInternals===void 0)throw Error(G(38));return ao(e,n,t,!1,r)};dn.version="18.2.0-next-9e3b772b8-20220608";function eh(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(eh)}catch(e){console.error(e)}}eh(),Xc.exports=dn;var Wl=Xc.exports,yc=Wl;Zo.createRoot=yc.createRoot,Zo.hydrateRoot=yc.hydrateRoot;const Yl={commentDebug:{label:"Comment-out debug lines",defaultValue:!0},deleteComments:{label:"Delete comments",defaultValue:!1},includeEmmy:{label:"Include Emmy annotations",defaultValue:!0},shouldDeleteLineBreaks:{label:"Delete extra linebreaks",defaultValue:!1,change:"deleteLineBreaks()"},avoidRepeatUntil:{label:"Use while loops instead of repeat...until",defaultValue:!1},deleteNatives:{label:"Comment-out native declarations",defaultValue:!0},useAlias:{label:"Use @type one-liner instead of @param/@return",defaultValue:!0}},nh=Object.keys(Yl),xm=Object.fromEntries(nh.map(e=>[e,Yl[e].defaultValue])),Oa=e=>{var t,r,i;let n=((t=e[0])==null?void 0:t.text)==="."?1:0;if(((r=e[n++])==null?void 0:r.kind)!=="word")return!1;for(;n<e.length;){const a=e[n++].text;if(a==="(")return!0;if(a==="."||a===":"){if(((i=e[n++])==null?void 0:i.kind)!=="word")return!1}else if(a==="["){let o=1;for(;n<e.length&&o;){const s=e[n++].text;s==="["&&o++,s==="]"&&o--}if(o)return!1}else return!1}return!1},Sm={"'":"'","\\":"\\",n:`
`,r:"\r",t:"	"},th=e=>{if(e.kind!=="string"||!e.text.startsWith("'")||!e.text.endsWith("'"))return;let n="";for(let t=1;t<e.text.length-1;t++){const r=e.text[t];if(r==="\\"&&++t===e.text.length-1)return;const i=r==="\\"?Sm[e.text[t]]:r;if(i===void 0||i.charCodeAt(0)>127)return;n+=i}return n},q=(e,n="jass")=>{const t=[];let r=0;for(;r<e.length;){const i=r,a=e[r];if(/\s/.test(a)){r++;continue}if(n==="lua"&&e.startsWith("--[[",r)){const o=e.indexOf("]]",r+4);r=o<0?e.length:o+2,t.push({kind:"comment",text:e.slice(i,r),start:i,end:r});continue}if(e.startsWith(n==="lua"?"--":"//",r)||n==="jass"&&e.startsWith("--!",r)){for(r+=2;r<e.length&&e[r]!==`
`;)r++;t.push({kind:"comment",text:e.slice(i,r),start:i,end:r});continue}if(n==="jass"&&e.startsWith("/*",r)){for(r+=2;r<e.length&&!e.startsWith("*/",r);)r++;r=Math.min(e.length,r+2),t.push({kind:"comment",text:e.slice(i,r),start:i,end:r});continue}if(a==='"'||a==="'"){const o=a;for(r++;r<e.length;)if(e[r]==="\\")r+=2;else if(e[r++]===o)break;t.push({kind:"string",text:e.slice(i,r),start:i,end:r});continue}if(/[A-Za-z_$]/.test(a)){for(r++;r<e.length&&/[A-Za-z0-9_$]/.test(e[r]);)r++;t.push({kind:"word",text:e.slice(i,r),start:i,end:r});continue}if("+-*/=<>!&|".includes(a)){r++,r<e.length&&"=<>|&".includes(e[r])&&r++,t.push({kind:"operator",text:e.slice(i,r),start:i,end:r});continue}r++,t.push({kind:"other",text:a,start:i,end:r})}return t},Kl=e=>q(e).filter(n=>n.kind==="comment"&&n.text.startsWith("/*")).reduceRight((n,t)=>{const r=e.lastIndexOf(`
`,t.start-1)+1,i=e.indexOf(`
`,t.end),a=e.slice(r,t.start).trim(),o=e.slice(t.end,i<0?void 0:i).trim(),s=t.text.slice(2,-2).split(`
`),l=a&&o?" ":o?`
`.repeat(s.length-1)+" ":s.map(c=>`//${c}`).join(`
`);return n.slice(0,t.start)+l+n.slice(t.end)},e),rh={globals:["endglobals"],function:["endfunction"],method:["endmethod","endfunction"],library:["endlibrary"],scope:["endscope"],struct:["endstruct"],module:["endmodule"],interface:["endinterface"],textmacro:["endtextmacro"],zinc:["endzinc"],novjass:["endnovjass"]},wm=new Set(["globals","function","method","library","scope","struct","module","interface","textmacro","zinc","novjass"]),Vr=(e,n)=>{const t=e.lastIndexOf(`
`,n-1);return t<0?0:t+1},Vs=(e,n)=>{const t=e.indexOf(`
`,n);return t<0?e.length:t},ja=(e,n)=>e.slice(0,n).split(`
`).length,Am=(e,n)=>{const t=Vr(e,n.start),r=Vs(e,n.start);return q(e.slice(t,r)).filter(i=>i.kind!=="comment")},bm=e=>{if(e.kind!=="comment")return;const n=e.text.trim();if(!n.startsWith("//!")&&!n.startsWith("--!"))return;const t=n.slice(3).trim().split(" ").filter(Boolean);return{command:t[0]??"",words:t}},Dm=(e,n)=>{if(n==="textmacro")return"textmacro";if(n==="zinc")return"zinc";if(n==="novjass")return"novjass";const t=e.map(o=>o.text);if(t[0]==="globals")return"globals";const r=t.indexOf("function"),i=t.slice(0,Math.max(r,0));if(r>=0&&(r===0||i.every(o=>["private","public","stub","constant"].includes(o))))return t[r+1]==="interface"?"interface":"function";if(t.includes("method"))return"method";if(t[0]==="library"||t[1]==="library")return"library";if(t[0]==="scope"||t[1]==="scope")return"scope";if(t[0]==="struct"||t[1]==="struct")return"struct";if(t[0]==="module"||t[1]==="module")return"module";if(t[0]==="interface"||t[1]==="interface")return"interface"},Im=e=>{for(const[n,t]of Object.entries(rh))if(t!=null&&t.includes(e))return n},Tc=(e,n,t,r)=>({kind:e,header:n.slice(t,r).trimEnd(),body:"",children:[],location:{start:t,end:r,line:ja(n,t)},bodyLocation:{start:r,end:r,line:ja(n,r)}}),Ua=e=>{var s,l;const n={kind:"program",source:e,children:[],diagnostics:[]},t=[],r=q(e),i=c=>{var f;const d=(f=t.at(-1))==null?void 0:f.node;d?d.children.push(c):n.children.push(c)};for(const c of r){if(!(c.start===Vr(e,c.start)||e.slice(Vr(e,c.start),c.start).trim()===""))continue;const f=bm(c);if(((s=t.at(-1))==null?void 0:s.node.kind)==="novjass"&&(f==null?void 0:f.command)!=="endnovjass")continue;if(f){f.command==="endzinc"||f.command==="endnovjass"||f.command==="endtextmacro"?o(f.command.slice(3),c):wm.has(f.command)&&a(f.command,c.start,c.end);continue}if(c.kind!=="word")continue;const g=c.text,T=Im(g);if(T){o(T,c);continue}const E=Am(e,c),k=Dm(E);if(k){if(k==="method"&&((l=t.at(-1))==null?void 0:l.node.kind)==="interface")continue;k==="interface"&&E.some(y=>y.text==="function")&&E.some(y=>y.text==="interface")?i(Tc(k,e,Vr(e,c.start),Vs(e,c.start))):a(k,Vr(e,c.start),Vs(e,c.start))}}for(const c of t)n.diagnostics.push(`Unclosed ${c.node.kind} at line ${c.node.location.line}`),c.node.body=e.slice(c.node.bodyLocation.start),c.node.location.end=e.length,c.node.bodyLocation.end=e.length;return n;function a(c,d,f){const g=Tc(c,e,d,f);g.bodyLocation.start=Math.min(e.length,f+(e[f]===`
`?1:0)),i(g),t.push({node:g,closeWords:rh[c]??[]})}function o(c,d){const f=t.at(-1);if(!f){n.diagnostics.push(`Unexpected ${d.text} at line ${ja(e,d.start)}`);return}if(!f.closeWords.includes(d.text)&&c!==f.node.kind){n.diagnostics.push(`Expected ${f.closeWords.join(" or ")} but found ${d.text} at line ${ja(e,d.start)}`);return}t.pop();const g=d.end;f.node.body=e.slice(f.node.bodyLocation.start,d.start),f.node.location.end=g,f.node.bodyLocation.end=d.start}},Lm={bool:"boolean",int:"integer",real:"real",void:"nothing"},sr=e=>Lm[e]??e,Cm=e=>{let n=0;const t=q(e).filter(a=>(a.text==="("&&n++,a.text===")"&&n--,a.kind==="other"&&["{","}",";"].includes(a.text)&&(a.text!==";"||n===0)));if(!t.length)return[e];const r=[];let i=0;for(const a of t)e.slice(i,a.start).trim()&&r.push(e.slice(i,a.start)),r.push(a.text),i=a.end;return e.slice(i).trim()&&r.push(e.slice(i)),r},Rm=e=>e.split(",").map(n=>n.trim()).filter(Boolean).map(n=>{const t=q(n).filter(a=>a.kind==="word").map(a=>a.text),r=sr(t[0]??"handle"),i=t[1]??"value";return`${r} ${i}`}),Nm=(e,n)=>{const t=e.indexOf("("),r=e.lastIndexOf(")");if(t<0||r<t)return;const i=e.slice(0,t).trim(),a=q(i).filter(f=>f.kind==="word").map(f=>f.text),o=a.at(-1);if(!o)return;const s=e.indexOf("->",r),l=s>=0?sr(e.slice(s+2).trim()):"nothing",c=Rm(e.slice(t+1,r)),d=a.filter(f=>["public","private","static"].includes(f));return`${d.length?d.join(" ")+" ":""}${n} ${o} takes ${c.length?c.join(", "):"nothing"} returns ${l}`},Pm=e=>{const n=q(e).filter(t=>t.kind!=="comment");return n.some((t,r)=>{var i;return t.kind==="word"&&t.text==="function"&&((i=n[r+1])==null?void 0:i.text)==="("})},Cn=e=>{var r,i,a,o,s,l;const n=q(e),t=[];for(let c=0;c<n.length;c++){const d=n[c];if(d.kind==="operator"&&["&&","||"].includes(d.text)&&t.push([((r=n[c-1])==null?void 0:r.end)??d.start,((i=n[c+1])==null?void 0:i.start)??d.end,d.text==="&&"?" and ":" or "]),d.kind==="operator"&&d.text==="!"&&t.push([d.start,d.end,"not "]),d.text===":"&&((a=n[c-1])==null?void 0:a.kind)==="word"&&((o=n[c+1])==null?void 0:o.kind)==="word"){const f=n[c-1],g=n[c+1];t.push([f.start,g.end,`${g.text}[${f.text}]`]),c++}if(d.kind==="operator"&&["+=","-=","*=","/="].includes(d.text)&&((s=n[0])==null?void 0:s.kind)==="word"){const f=Cn(e.slice(0,d.start)).trim();t.push([n[c-1].end,((l=n[c+1])==null?void 0:l.start)??d.end,` = ${f} ${d.text[0]} `])}}return t.reduceRight((c,[d,f,g])=>c.slice(0,d)+g+c.slice(f),e)},$o=(e,n)=>{var t,r,i;return((t=e[n])==null?void 0:t.kind)==="word"&&((r=e[n+1])==null?void 0:r.text)==="["&&((i=e[n+2])==null?void 0:i.text)==="]"},Ec=new Set(["int","bool","real","integer","boolean"]),Ho=(e,n)=>{const t=q(e.slice(n));let r=0;for(const i of t)if(i.text==="("&&r++,i.text===")"&&(r--,r===0))return n+i.start;return-1},Dt=e=>{var i;const n=Cn(e).trim(),t=q(n).filter(a=>a.kind!=="comment"),r=((i=t[0])==null?void 0:i.text)??"";return t.some(a=>a.kind==="operator"&&a.text==="=")&&!["local","set","return","call","if","while","for","constant","integer","boolean","real","int","bool"].includes(r)?`set ${n}`:r!=="return"&&Oa(t)?`call ${n}`:n},Bo=e=>{const n=[];let t=0,r=0;for(const i of q(e))(i.text==="("||i.text==="[")&&r++,(i.text===")"||i.text==="]")&&r--,i.text===","&&r===0&&(n.push(e.slice(t,i.start).trim()),t=i.end);return n.push(e.slice(t).trim()),n.filter(Boolean)},Mm=e=>{let n=!1;return q(e).filter(t=>{if(t.kind!=="comment")return!1;const r=t.text.trim();return(r==="//! zinc"||r==="--! zinc")&&(n=!0),(r==="//! endzinc"||r==="--! endzinc")&&(n=!1),n&&r.startsWith("/*")}).reduceRight((t,{start:r,end:i,text:a})=>t.slice(0,r)+" "+`
`.repeat(a.split(`
`).length-1)+t.slice(i),e)},Jl=e=>{var k,C,y,h,v,S,_,A,w,I;const n=Mm(e).split(/\r?\n/u),t=[];for(let V=0;V<n.length;V+=1){let N=n[V];const X=N.trim(),W=q(X);let F=((k=W[0])==null?void 0:k.text)==="if"||((C=W[0])==null?void 0:C.text)==="elseif",z=0,O=-1;for(const j of W)j.text==="("&&z++,j.text===")"&&(z--,z===0&&(O=j.end));if(F=F&&O>=0&&!X.slice(O).trim(),F){const j=n[V+1];j&&j.trim()&&!j.trim().startsWith("{")&&(N=`${N} ${j.trim()}`,V+=1)}(y=t.at(-1))!=null&&y.trim().endsWith("&&")||(h=t.at(-1))!=null&&h.trim().endsWith("||")?t[t.length-1]+=` ${N.trim()}`:t.push(N)}const r=[],i=[],a=new Map,o=new Map,s=[];let l=!1,c=!1,d=0,f=!1,g=!1,T;const E=(V,N=d)=>r.push(`${" ".repeat(4*Math.max(N,0))}${V}`);for(let V=0;V<t.length;V++){const N=t[V];let X=N;const W=X.trim();if(W==="//! zinc"||W==="--! zinc"){l=!0,c=!0;continue}if(l&&(W==="//! endzinc"||W==="--! endzinc")){for(;i.length;){const z=i.pop();d--,E(z==="function"?"endfunction":z==="method"?"endmethod":z==="anonymous"?"end":z==="library"?"endlibrary":z==="scope"?"endscope":z==="struct"?"endstruct":z==="module"?"endmodule":z==="while"?"endloop":"endif",d)}l=!1;continue}if(!l){r.push(N);continue}if(!W)continue;if(/^(?:(?:private|public)\s+)?constant\s+[\w$]+$/u.test(W)){T=W;continue}T&&(X=`${T} ${W}`,W.endsWith(";")&&(T=void 0));const F=Cm(X);for(let z=0;z<F.length;z+=1){const j=F[z].trim();if(!j||j===";")continue;if(f&&!/^else\b/u.test(j)&&(E("endif",d),f=!1),j==="}"){const Q=o.get(i.length);Q&&(E(Q),o.delete(i.length));const Z=i.pop();if(d--,!Z){s.push(`Unexpected Zinc closing brace at line ${V+1}`);continue}const ee=((v=F[z+1])==null?void 0:v.trim())??"";if(Z==="anonymous"){const ue=ee.startsWith(")")?ee.endsWith(";")?ee.slice(0,-1):ee:"";E(`end${ue}`,d),ue&&z++}else Z==="if"&&/^else\b/u.test(ee)?f=!0:(E(Z==="function"?"endfunction":Z==="method"?"endmethod":Z==="library"?"endlibrary":Z==="scope"?"endscope":Z==="struct"?"endstruct":Z==="module"?"endmodule":Z==="while"?"endloop":"endif",d),Z==="while"&&g&&i.at(-1)==="inline-if"&&(i.pop(),d--,E("endif",d),g=!1));continue}if(j==="{"){(((S=r.at(-1))==null?void 0:S.trim())??"")==="else"&&i.push("if");continue}if(j==="else"){E("else"),d++,f=!1;continue}const U=j.endsWith("{")?j.slice(0,-1).trim():j;if(Pm(U)&&((_=F[z+1])==null?void 0:_.trim())==="{"){E(Dt(U)),i.push("anonymous"),d++,z++;continue}const x=q(U).filter(Q=>Q.kind==="word").map(Q=>Q.text),p=x.includes("function")?"function":x.includes("method")?"method":void 0;if(p){const Q=Nm(U,p);if(!Q){s.push(`Unsupported Zinc function header at line ${V+1}`),E(U);continue}const Z=p==="function"&&i.at(-1)==="library"&&/^(?:private )?function onInit takes nothing returns nothing$/u.test(Q);if(Z){const ee=a.get(d-1);if(ee!==void 0){const ue=q(r[ee]),fe=ue[ue.findIndex(Ce=>Ce.text==="library")+1];r[ee]=r[ee].slice(0,fe.end)+" initializer onInit"+r[ee].slice(fe.end)}}E(Z?"private function onInit takes nothing returns nothing":Q),i.push(p),d++;continue}const L=F.some(Q=>Q.trim()==="{"),R=x.find(Q=>["library","scope","struct","module"].includes(Q));if(R&&(R!=="module"||L)){const Q=R;Q==="library"&&a.set(d,r.length);const Z=q(U),ee=Z.findIndex(Ce=>Ce.text===Q)+1;let ue=$o(Z,ee)?U.slice(0,Z[ee].end)+U.slice(Z[ee+2].end):U;const fe=Z.find((Ce,jn)=>jn<ee&&Ce.text==="constant");fe&&(ue=ue.slice(0,fe.start)+ue.slice(fe.end).trimStart()),E(ue),i.push(Q),d++;continue}if(x[0]==="module"&&!L){E(`implement ${x[1]??"Anonymous"}`);continue}if(x[0]==="else"&&!/^else\s+while\b/u.test(U)){E("else");const Q=U.slice(4).trim();Q&&E(Dt(Q),d+1),E("endif"),f=!1;continue}if(x[0]==="for"){const Q=U.indexOf("("),Z=Ho(U,Q),ee=Q>=0&&Z>Q?U.slice(Q+1,Z).split(";").map(jn=>jn.trim()):[],ue=Z>0?U.slice(Z+1).trim():"";if(ee.length!==3){s.push(`Unsupported Zinc for loop at line ${V+1}`),E(Cn(U));continue}const fe=q(ee[0]),Ce=fe[0];E(Ce&&Ec.has(Ce.text)&&((A=fe[1])==null?void 0:A.kind)==="word"?`local ${sr(Ce.text)} ${Cn(ee[0].slice(Ce.end)).trim()}`:Dt(ee[0])),E("loop"),E(`exitwhen not (${Cn(ee[1])})`,d+1),d++,i.push("while"),ue?(E(Dt(ue),d),E(Dt(ee[2]),d),d--,i.pop(),E("endloop",d)):o.set(i.length,Dt(ee[2]));continue}const P=(Q,Z)=>{const ee=Z.indexOf("while",Q.length),ue=Z.indexOf("(",ee),fe=Ho(Z,ue);if(ee<0||ue<0||fe<0)return!1;const Ce=Cn(Z.slice(ue+1,fe));return E(Q==="else"?"else":`if ${Cn(Z.slice(Q.length,Z.indexOf("while",Q.length))).trim()} then`,Q==="else"?Math.max(d-1,0):d),Q!=="else"&&(i.push("inline-if"),d++),E("loop"),E(`exitwhen not (${Ce})`,d+1),i.push("while"),d++,Q==="else"&&(g=!0),!0};if(x[0]==="if"||x[0]==="while"||x[0]==="static"&&x[1]==="if"){const Q=x[0]==="static"?"if":x[0],Z=U.indexOf("("),ee=Ho(U,Z),ue=Z>=0&&ee>Z?Cn(U.slice(Z+1,ee)):"true",fe=ee>0?U.slice(ee+1).trim():"";if(Q==="if"&&/^while\b/u.test(fe)){P("if",U);continue}if(Q==="while")E("loop"),E(`exitwhen not (${ue})`),i.push("while");else{const Ce=x[0]==="static"&&q(ue).some(({kind:jn,text:Un})=>jn==="word"&&Un.startsWith("LIBRARY_"));E(`${Ce?"static ":""}if ${ue} then`),i.push("if")}d++,fe&&(E(Dt(fe),d),d--,i.pop(),Q==="if"?f=!0:E("endloop",d));continue}if(x[0]==="else"&&/^else\s+while\b/u.test(U)){P("else",U);continue}if(i.at(-1)==="library"){const Q=q(U).filter(fe=>fe.kind!=="comment"),Z=Q.findIndex(fe=>!["private","public","constant"].includes(fe.text)),ee=Q[Z],ue=Q[Z+1];if(Z>=0&&(ee==null?void 0:ee.kind)==="word"&&(ue==null?void 0:ue.kind)==="word"){const fe=Q.slice(0,Z).map(Un=>Un.text),Ce=fe.includes("public")?"public":"private",jn=fe.includes("constant")?" constant":"";E("globals");for(const Un of Bo(U.slice(ee.end))){const br=q(Un),so=$o(br,0)?`array ${br[0].text}${Un.slice(br[2].end)}`:Un;E(`${Ce}${jn} ${sr(ee.text)} ${Cn(so)}`)}E("endglobals");continue}}const B=q(U),H=((w=B[0])==null?void 0:w.text)==="constant"?1:0,K=B[H],Le=K&&Ec.has(K.text)&&$o(B,H+1)?`${K.text} array ${B[H+1].text}${U.slice(B[H+3].end)}`:U.slice(((I=B[H])==null?void 0:I.start)??0);let de=Cn(Le);const Mn=q(de).filter(Q=>Q.kind!=="comment"),nn=Mn.filter(Q=>Q.kind==="word").map(Q=>Q.text),le=i.includes("function")||i.includes("method")||i.includes("anonymous"),On=["int","bool","real","integer","boolean"].includes(nn[0]??"")?nn[0]:void 0;if(On&&Bo(de.slice(On.length).trim()).length>1){for(const Q of Bo(de.slice(On.length).trim()))E(`${le?"local ":""}${sr(On)} ${Q}`);continue}Mn.some(Q=>Q.kind==="operator"&&Q.text==="=")&&!["local","set","return","call","if","while","for","constant","integer","boolean","real","int","bool"].includes(nn[0]??"")&&le&&(de=`set ${de}`),le&&["int","bool","real"].includes(nn[0]??"")&&(de=`local ${sr(nn[0])} ${de.slice(nn[0].length).trim()}`),le&&["integer","boolean","real"].includes(nn[0]??"")&&!de.startsWith("local ")&&(de=`local ${de}`),le&&nn[0]!=="return"&&Oa(Mn)&&(de=`call ${de}`),de.endsWith(";")&&(de=de.slice(0,-1).trimEnd()),E(de)}}return l&&s.push("Unclosed Zinc block"),{code:r.join(`
`),diagnostics:s,changed:c}},Ws=e=>{const{children:n}=Ua(Kl(Jl(e).code));for(const t of["library","struct","scope"])for(const r of n){if(r.kind!==t)continue;const i=q(r.header).filter(({kind:o})=>o!=="comment"),a=i[i.findIndex(({text:o})=>o===t)+1];if((a==null?void 0:a.kind)==="word")return a.text}},_c=e=>{var r;const n=[],t=Ua(Kl(Jl(e).code));for(const{header:i,kind:a}of t.children){if(a!=="library")continue;const o=i.match(/^\s*(?:private\s+|public\s+)?library\s+([A-Za-z_]\w*)(.*)$/i);if(!o)continue;const s=(r=o[2].match(/\b(?:requires|needs|uses)\s+(.+?)(?=\s+initializer\b|\s+onInit\b|$)/i))==null?void 0:r[1],l=[],c=[];if(s)for(const d of s.split(",")){const f=d.trim().match(/^(optional\s+)?([A-Za-z_]\w*)/i);if(!f)continue;const g=f[1]?c:l;g.includes(f[2])||g.push(f[2])}n.push({library:o[1],required:l,optional:c})}return n},Om=(e,n=[])=>{const t=e.flatMap(_c),r=new Set([...t,...n.flatMap(_c)].map(({library:o})=>o)),i=new Set,a=new Set;for(const o of t)o.required.forEach(s=>{r.has(s)||i.add(s)}),o.optional.forEach(s=>{r.has(s)||a.add(s)});return{missingRequired:[...i],skippedOptional:[...a]}},jm=new Map([["real","number"],["code","function"]]),Ot=e=>jm.get(e)??e,Um=e=>(e==null?void 0:e.kind)==="word",ih=e=>{switch(e){case"integer":case"real":return"__jarray(0)";case"boolean":return"__jarray(false)";case"string":return"__jarray('')";default:return"{}"}},ti=e=>q(e).filter(n=>n.kind!=="comment"),kc=(e,n)=>n.reduceRight((t,[r,i,a])=>t.slice(0,r)+a+t.slice(i),e),rn=(e,n=!1,t=!1,r=new Set)=>{var d;const i=e.trim(),a=q(i).filter(f=>f.kind!=="comment"),o=[];for(const[f,g]of a.entries()){g.kind==="word"&&g.text==="null"&&o.push([g.start,g.end,"nil"]),g.kind==="word"&&g.text==="function"&&((d=a[f+1])==null?void 0:d.kind)==="word"&&o.push([g.start,a[f+1].start,""]);const T=th(g);(T==null?void 0:T.length)===1&&o.push([g.start,g.end,String(T.charCodeAt(0))]),(T==null?void 0:T.length)===4&&o.push([g.start,g.end,`FourCC(${g.text})`]),g.kind==="operator"&&g.text==="!="&&o.push([g.start,g.end,"~="]),n&&g.kind==="operator"&&g.text==="/"&&o.push([g.start,g.end,"//"])}const s=kc(i,o),l=q(s).filter(f=>f.kind!=="comment"),c=[];for(let f=0;f<l.length;f++){const g=l[f];if(g.kind!=="operator"||g.text!=="+")continue;const T=l[f-1],E=l[f+1],k=(T==null?void 0:T.kind)==="string"||(E==null?void 0:E.kind)==="string"||(T==null?void 0:T.kind)==="word"&&r.has(T.text)||(E==null?void 0:E.kind)==="word"&&r.has(E.text);(t||k)&&c.push([g.start,g.end,".."])}return kc(s,c).trim()},zm=(e,n,t)=>{var s,l,c,d;const r=[],i=new Set,a=new Set,o=[];if(((s=e[n])==null?void 0:s.text)==="nothing")return{names:r,integers:i,strings:a,annotations:o};for(let f=n;f<t;){if(e[f].text===","){f++;continue}const g=(l=e[f])==null?void 0:l.text,T=((c=e[f+1])==null?void 0:c.text)==="array",E=(d=e[f+(T?2:1)])==null?void 0:d.text;if(!g||!E)break;r.push(E),g==="integer"&&i.add(E),g==="string"&&a.add(E),o.push({name:E,type:`${Ot(g)}${T?"[]":""}`}),f+=T?3:2}return{names:r,integers:i,strings:a,annotations:o}},xc=e=>{const n=q(e).find(t=>t.kind==="comment");return n?e.slice(0,n.start).trimEnd():e},Fm=(e,n)=>{const t=new Map,r=[],i=e.map(o=>{var s;return(s=ti(o)[0])==null?void 0:s.text});let a;for(const[o,s]of i.entries()){if(!s)continue;const l=r.at(-1);l&&l.first===void 0&&(l.first=o),s==="loop"&&r.push({start:o}),s==="endloop"&&l&&(r.pop(),l.first!==void 0&&i[l.first]==="exitwhen"?t.set(l.start,{index:l.first,kind:"head",end:o}):!n&&a!==void 0&&i[a]==="exitwhen"&&t.set(l.start,{index:a,kind:"tail",end:o})),a=o}return t},Gm=e=>{var t,r;const n=ti(e);if(((t=n[0])==null?void 0:t.text)==="not"&&((r=n[1])==null?void 0:r.text)==="("){let i=0;for(const[a,o]of n.entries())if(o.text==="("&&i++,o.text===")"&&--i===0){if(a===n.length-1)return e.slice(n[1].start);break}}return`not (${e})`},kr=(e,n={})=>{var E,k,C,y,h,v,S,_,A,w,I,V,N;const t=" ".repeat(n.spacing??4),r=e.split(/\r\n|\n|\r/),i=Fm(r,n.avoidRepeatUntil??!1),a=new Map([...i.values()].map(X=>[X.index,X])),o=new Map,s=[],l=new Set(n.integerNames),c=new Set(n.stringNames);let d=0,f="nothing",g=!1;const T=(X,W=d)=>s.push(t.repeat(Math.max(0,W))+X);for(const[X,W]of r.entries()){const F=xc(W);let z=F.trimStart();const O=W.slice(W.indexOf(F)+F.length).trim();let j=ti(z);if(j.length===0){O?T("--"+O.slice(2)):s.length&&s.at(-1)!==""&&s.push("");continue}if(j[0].text==="static"&&((E=j[1])==null?void 0:E.text)==="if"&&(z=z.slice(j[1].start),j=ti(z)),j[0].text==="debug"&&j[1]){if(n.commentDebug!==!1){T("-- "+z);continue}z=z.slice(j[1].start),j=ti(z)}const U=j[0].text;if(U==="function"&&((k=j[1])==null?void 0:k.text)==="("){T(rn(z,!1,!1,c));continue}if(U==="function"||U==="native"&&n.deleteNatives===!1){const x=j.findIndex(P=>P.text==="takes"),p=j.findIndex(P=>P.text==="returns"),L=((C=j[1])==null?void 0:C.text)??"anonymous",R=zm(j,x+1,p);if(f=((y=j[p+1])==null?void 0:y.text)??"nothing",R.integers.forEach(P=>l.add(P)),R.strings.forEach(P=>c.add(P)),n.useAlias){const P=R.annotations.map(({name:H,type:K})=>`${H}: ${K}`).join(", "),B=f==="nothing"?"":`:${Ot(f)}`;(P||B)&&T(`---@type fun(${P})${B}`,0)}else R.annotations.forEach(({name:P,type:B})=>T(`---@param ${P} ${B}`,0)),f!=="nothing"&&T(`---@return ${Ot(f)}`,0);if(U==="native"){T(`function ${L}(${R.names.join(", ")}) end -- native stub`,0),l.clear(),c.clear(),f="nothing";continue}T(`function ${L}(${R.names.join(", ")})`,0),d=1;continue}if(U==="endfunction"){d=0,T("end",0),l.clear(),c.clear(),f="nothing";continue}if(U==="globals"){g=!0;continue}if(U==="endglobals"){g=!1;continue}if(U==="native"){T("-- "+F);continue}if(U==="hook"&&j[1]&&j[2]){T(`vJass.hook('${j[1].text}', ${z.slice(j[2].start)})`);continue}if(!(U==="keyword"||((h=j[1])==null?void 0:h.text)==="keyword")){if(U==="type"&&((v=j[2])==null?void 0:v.text)==="extends"){T(`---@class ${j[1].text}: ${Ot(((S=j[3])==null?void 0:S.text)??"handle")}`);continue}if(g&&Um(j[0])){const x=U==="private"||U==="public"?U:void 0,p=x?1:0,L=((_=j[p])==null?void 0:_.text)==="constant",R=p+Number(L),P=(A=j[R])==null?void 0:A.text,B=((w=j[R+1])==null?void 0:w.text)==="array",H=(I=j[R+(B?2:1)])==null?void 0:I.text;if(H){const K=j.find(Le=>Le.text==="=");P==="integer"&&l.add(H),P==="string"&&c.add(H);const ne=K?rn(z.slice(K.end),P==="integer",P==="string",c):B?ih(P):"nil";if(T(`${x?"local ":""}${H} = ${ne}`,0),x==="public"&&n.publicPrefix){const Le=`'${n.publicPrefix}${H}'`;T(L||B?`_G[${Le}] = ${H}`:`GlobalRemap(${Le}, function() return ${H} end, function(value) ${H} = value end)`,0)}continue}}if(U==="local"){const x=((V=j[1])==null?void 0:V.text)??"any",p=((N=j[2])==null?void 0:N.text)??"value",L=z.indexOf("=");x==="integer"&&l.add(p),x==="string"&&c.add(p),T(`local ${p}${L>=0?` = ${rn(z.slice(L+1),x==="integer",x==="string",c)}`:""}`);continue}if(U==="set"||U==="call"){const x=U==="set"?j.find(L=>L.kind==="operator"&&L.text==="="):void 0,p=z.slice(U.length,x==null?void 0:x.start).trim();T(x?`${rn(p)} = ${rn(z.slice(x.end),l.has(p),c.has(p),c)}`:rn(p,!1,!1,c));continue}if(U==="return"){const x=z.slice(6).trim();T(x?`return ${rn(x,f==="integer",f==="string",c)}`:"return");continue}if(U==="if"){const x=j.find(p=>p.kind==="word"&&p.text==="then");T(`if ${rn(z.slice(2,x==null?void 0:x.start),!1,!1,c)} then`),d++;continue}if(U==="elseif"){d--;const x=j.find(p=>p.kind==="word"&&p.text==="then");T(`elseif ${rn(z.slice(6,x==null?void 0:x.start),!1,!1,c)} then`),d++;continue}if(U==="else"){d--,T("else"),d++;continue}if(U==="endif"||U==="endloop"){d--;const x=U==="endloop"?o.get(X):void 0;T(x===void 0?"end":`until ${x}`);continue}if(U==="loop"){const x=i.get(X);if((x==null?void 0:x.kind)==="head"){const p=xc(r[x.index]).trimStart(),L=rn(p.slice(8),!1,!1,c);T(`while ${Gm(L)} do`)}else T((x==null?void 0:x.kind)==="tail"?"repeat":"while true do");d++;continue}if(U==="exitwhen"){const x=rn(z.slice(8),!1,!1,c),p=a.get(X);(p==null?void 0:p.kind)==="tail"&&o.set(p.end,x),p||T(`if ${x} then break end`);continue}T(rn(z,!1,!1,c))}}for(;s.at(-1)==="";)s.pop();return s.join(`
`)},$m=e=>{const n=new Set(["library","endlibrary","scope","endscope","struct","endstruct","module","endmodule","//!","textmacro","zinc"]);return!e.includes("//!")&&!q(e).some(t=>t.kind==="word"&&n.has(t.text))},Hm=new Set(["zinc","textmacro"]),Zn=e=>q(e).filter(n=>n.kind==="word"||n.kind==="other").map(n=>n.text),Ve=(e,n,t)=>e.split(`
`).map(r=>r.trim()?t.repeat(n)+r:r).join(`
`),ri=(e,n,t)=>q(e).filter(i=>i.kind==="word"&&i.text===n).map(i=>[i.start,i.end,t]).reduceRight((i,[a,o,s])=>i.slice(0,a)+s+i.slice(o),e),Bm=new Set(["and","or","not","if","elseif","exitwhen","return","set","call"]),Vm=(e,n,t,r)=>{var o,s,l,c,d,f,g,T,E;if(!n.receiver)return e;const i=q(e).filter(k=>k.kind!=="comment"),a=[];for(let k=0;k<i.length;k++){const C=i[k];if(C.kind!=="word")continue;const y=i[k-1],h=((o=i[k+1])==null?void 0:o.text)==="(";if((y==null?void 0:y.text)==="."||(y==null?void 0:y.text)===":"){const v=i[k-2];if(!(v&&(v.kind==="word"&&!Bm.has(v.text)||v.text===")"||v.text==="]"))&&y.text==="."){const A=((s=n.staticFields)==null?void 0:s.has(C.text))||h&&((l=n.staticMethods)==null?void 0:l.has(C.text))||!t?n.receiver:"self",w=A==="self"&&h?":":".";a.push([y.start,y.end,`${A}${w}`])}else y.text==="."&&(v==null?void 0:v.text)==="self"&&t&&h&&((c=n.instanceMethods)!=null&&c.has(C.text))&&((d=i[k-3])==null?void 0:d.text)!=="."&&a.push([y.start,y.end,":"]);continue}r.has(C.text)||((f=n.staticFields)!=null&&f.has(C.text)||h&&((g=n.staticMethods)!=null&&g.has(C.text))?a.push([C.start,C.start,`${n.receiver}.`]):t&&h&&((T=n.instanceMethods)!=null&&T.has(C.text))?a.push([C.start,C.start,"self:"]):t&&((E=n.fields)!=null&&E.has(C.text))&&a.push([C.start,C.start,"self."]))}return a.reduceRight((k,[C,y,h])=>k.slice(0,C)+h+k.slice(y),e)},ah=e=>{const n=q(e).filter(l=>l.kind!=="comment").map(l=>l.text),t=n.indexOf("function"),r=n.indexOf("method"),i=t>=0?t:r,a=i>=0?n[i+1]:void 0,o=n.indexOf("takes"),s=n.indexOf("returns");if(!(!a||o<0||s<0))return{name:a==="operator"?n.slice(i+2,o).join(""):a,isOperator:a==="operator",parameters:n.slice(o+1,s),returnType:n[s+1]??"nothing",isPrivate:n.slice(0,i).includes("private"),isPublic:n.slice(0,i).includes("public")}},oh=e=>{const n=Zn(e),t=n.findIndex(l=>l==="library"||l==="scope"),r=n[t+1]??"Anonymous",i=n.indexOf("initializer"),a=n.findIndex((l,c)=>c>t&&["requires","needs","uses"].includes(l)),o=i>=0?n[i+1]:void 0,s=[];if(a>=0){const l=n.slice(a+1).filter(c=>c!==",");for(let c=0;c<l.length;c++){const d=l[c]==="optional",f=d?l[++c]:l[c];f&&s.push({name:f,optional:d})}}return{name:r,initializer:o,requirements:s}},Wm=e=>{const n=[];for(let t=0;t<e.length;){if(e[t]===","){t++;continue}const r=e[t],i=e[t+1]==="array",a=e[t+(i?2:1)];if(!r||!a||r==="nothing")break;n.push({name:a,type:`${Ot(r)}${i?"[]":""}`}),t+=i?3:2}return n},Sc=new Set(["call","debug","else","elseif","end","endif","endloop","exitwhen","if","local","loop","return","set","then","while"]),sh=e=>{var l,c;const n=q(e).filter(d=>d.kind!=="comment"),t=n.filter(d=>d.kind==="word").map(d=>d.text);if(n.length<2||Sc.has(t[0]??"")||t.includes("function")||t.includes("method"))return;let r=0;for(;["constant","private","public","readonly","static","stub"].includes(t[r]??"");)r++;const i=t[r];if(!i||Sc.has(i)||i==="keyword")return;const a=t[r+1]==="array",o=t[r+(a?2:1)];if(!i||!o||!/^[A-Za-z_$][\w$]*$/u.test(o)||((l=n[r+(a?2:1)])==null?void 0:l.text)!==o)return;const s=n.find(d=>d.kind==="operator"&&d.text==="=");return{name:o,isPrivate:t.slice(0,r).includes("private"),isStatic:t.slice(0,r).includes("static"),type:`${Ot(i)}${a?"[]":""}`,value:s?rn(e.slice(s.end,(c=n.at(-1))==null?void 0:c.end)):a?ih(i):"nil"}},wc=(e,n,t)=>{const r=" ".repeat(t.spacing??4);return e.split(/\r?\n/u).map(i=>{var l,c,d,f;const a=i.trim();if(!a)return"";const o=Zn(a);if(o[1]==="keyword"||o[0]==="keyword")return"";if(o[0]==="implement"){const g=o[o[1]==="optional"?2:1];if(!g)return"";const T=(l=n.resolveModule)==null?void 0:l.call(n,g,n.moduleScope??"");if(!T)return o[1]==="optional"?"":`${r.repeat(n.indent)}vJass.implement('${g}', ${n.scopePrefix??"''"}, ${n.receiver})`;if((c=n.expandingModules)!=null&&c.has(T.node))return(d=n.diagnostics)==null||d.push(`Circular module implementation involving ${g}`),"";const E=`'${T.scope?T.scope+"_":""}'`,k=`${r.repeat(n.indent)}vJass.implement('${g}', ${E}, ${n.receiver})`;return!n.expandingModules&&T.program===n.owner&&T.scope===(n.moduleScope??"")&&T.node.location.end<=(n.classStart??0)?k:`${lh(T.program,T.node,{...n,moduleScope:T.scope,scopePrefix:E,expandingModules:new Set([...n.expandingModules??[],T.node])},t)}
${k}`}const s=sh(a);if(s&&n.receiver){const g=ri(s.value,"thistype",n.receiver),T=ri(s.type,"thistype",n.receiver),E=(f=n.privateFields)!=null&&f.has(s.name)?`local ${s.name}`:`${n.receiver}.${s.name}`;return`${r.repeat(n.indent)}${E} = ${g} ---@type ${T}`}return Ve(kr(a,t),n.indent,r)}).join(`
`)},lh=(e,n,t,r)=>{var X;const i=" ".repeat(r.spacing??4),a=Zn(n.header),o=a.includes("module")?"module":"struct",s=a.indexOf(o),l=a[s+1]??"Anonymous",c=a.slice(0,s).find(W=>W==="public"||W==="private")??"",d=a.indexOf("extends"),f=d>=0&&a[d+1]!=="array"?a[d+1]:"",g=new Map,T=new Set,E=new Map,k=W=>{W.split(/\r?\n/u).forEach(F=>{const z=sh(F.trim());if(z){const O=o==="module"&&z.isPrivate?E:g;O.set(z.name,z.type),z.isStatic&&O===g&&T.add(z.name)}})};let C=n.bodyLocation.start;for(const W of n.children)k(e.source.slice(C,W.location.start)),C=W.location.end;k(e.source.slice(C,n.bodyLocation.end));const y=new Map,h=new Set,v=new Set;for(const W of n.children){const F=Zn(W.header),z=F.indexOf("method");if(z<0)continue;const O=F.slice(0,z),j=O.includes("static");if(F[z+1]==="operator"){const U=(X=ah(W.header))==null?void 0:X.name;if(U&&!U.startsWith("[")){const x=U.endsWith("=")?U.slice(0,-1):U;g.set(x,"any"),j&&T.add(x)}continue}o==="module"&&O.includes("private")?y.set(F[z+1],j):j?v.add(F[z+1]):h.add(F[z+1])}const S={...t,owner:e,classStart:n.location.start,indent:t.indent+1,className:l,classKind:o,receiver:o==="module"?"thistype":l,instanceMethods:h,staticMethods:v,staticFields:T,fields:g,privateFields:E,privateMethods:y},_=[];let A=n.bodyLocation.start;for(const W of n.children){const F=e.source.slice(A,W.location.start);F.trim()&&_.push(wc(F,S,r));const z=dh(e,W,S,r);z&&_.push(z),A=W.location.end}const w=e.source.slice(A,n.bodyLocation.end);w.trim()&&_.push(wc(w,S,r));const I=_.filter(Boolean).join(`
`);if(o==="module"){const W=t.moduleScope??"";return Ve([`vJass.module('${l}', '${c}', ${t.scopePrefix??"''"}, function(private, thistype)`,...uh(n.body,W).map(F=>i+F),I,"end)"].join(`
`),t.indent,i)}const V=`${c==="private"?"local ":""}${l} = Struct(${f}) ---@class ${l}${f?` : ${f}`:""}`,N=c==="public"&&t.publicPrefix?`${i.repeat(t.indent)}_G['${t.publicPrefix}${l}'] = ${l}`:"";return[Ve(V,t.indent,i),N,I].filter(Boolean).join(`
`)},uh=(e,n)=>{const t=new Set(q(e).filter(r=>r.kind==="word").map(r=>r.text));return[["SCOPE_PREFIX","_"],["SCOPE_PRIVATE","__"]].flatMap(([r,i])=>t.has(r)?[`local ${r} = '${n?n+i:""}' ---@type string`]:[])},Ym=(e,n,t)=>{const r=" ".repeat(t.spacing??4),i=Zn(e.header),a=i.includes("function"),o=a?i[i.indexOf("interface")+1]??"Anonymous":i.at(-1)??"Anonymous",s=e.body.trim();return Ve(a?`---@class ${o}:function --`:[`local ${o} = vJass.interface(true) ---@class ${o}`,s?`--[[${s}]]`:""].filter(Boolean).join(`
`),n.indent,r)},Km=(e,n,t)=>{var N,X,W,F,z,O,j,U;const r=ah(e.header);if(!r)return;const i=" ".repeat(t.spacing??4),a=x=>n.receiver?ri(x,"thistype",n.receiver):x,o=Wm(r.parameters).map(({name:x,type:p})=>({name:x,type:a(p)})),s=a(Ot(r.returnType)),l=Zn(e.header),c=e.kind==="method"||!!(n.classKind&&l.includes("method")),d=l.indexOf("method"),f=d>=0&&l.slice(0,d).includes("static"),g=c&&(!f||r.isOperator),T=g?[{name:"self",type:n.receiver??"thistype"},...o]:o,E=t.useAlias?`---@type fun(${T.map(({name:x,type:p})=>`${x}: ${p}`).join(", ")})${r.returnType==="nothing"?"":`:${s}`}`:[...T.map(({name:x,type:p})=>`---@param ${x} ${p}`),...r.returnType==="nothing"?[]:[`---@return ${s}`]].join(`
`),k=!c&&r.isPublic&&n.publicPrefix?`${n.publicPrefix}${r.name}`:void 0,C=c&&((N=n.privateMethods)==null?void 0:N.has(r.name)),y=C||!c&&(r.isPrivate||k)?"local function":"function",h=c&&n.className&&!C?`${n.receiver}${f?".":":"}${r.name}`:r.name,v=new Set([...o.map(({name:x})=>x),...e.body.split(/\r?\n/u).flatMap(x=>{const p=q(x).filter(L=>L.kind==="word").map(L=>L.text);return p[0]==="local"&&p[2]?[p[2]]:[]})]),S=Vm(g?ri(e.body,"this","self"):e.body,n,g,v),_=[...n.fields??new Map].filter(([,x])=>x==="integer").map(([x])=>{var p;return`${(p=n.staticFields)!=null&&p.has(x)?n.receiver:"self"}.${x}`}),A=[...n.fields??new Map].filter(([,x])=>x==="string").map(([x])=>{var p;return`${(p=n.staticFields)!=null&&p.has(x)?n.receiver:"self"}.${x}`});let w=n.receiver?ri(S,"thistype",n.receiver):S;if((X=n.privateFields)!=null&&X.size||(W=n.privateMethods)!=null&&W.size){const x=q(w);for(let p=x.length-1;p>=0;p--){const L=x[p];if(L.kind!=="word")continue;const R=(F=x[p-1])==null?void 0:F.text,P=R==="."||R===":",B=P?x[p-2]:void 0;if(P&&(B==null?void 0:B.text)!=="self"&&(B==null?void 0:B.text)!=="thistype"||!P&&v.has(L.text))continue;const H=(z=n.privateMethods)==null?void 0:z.get(L.text);if(H===!1&&((O=x[p+1])==null?void 0:O.text)==="("&&(B||!f)){const K=x[p+1],ne=((j=x[p+2])==null?void 0:j.text)===")"?"self":"self, ";w=w.slice(0,K.end)+ne+w.slice(K.end)}B&&((U=n.privateFields)!=null&&U.has(L.text)||H!==void 0)&&(w=w.slice(0,B.start)+w.slice(L.start))}}const I=Ve(kr(w,{...t,integerNames:_,stringNames:A}),1,i);if(r.isOperator&&n.receiver){const x=r.name.endsWith("="),p=T.map(({name:H})=>H).join(", "),L=r.name==="[]"||r.name==="[]=",R=x?"_setindex":"_getindex",P=x?"_operatorset":"_operatorget",B=L?`rawset(${n.receiver}, '${R}', function(${p})`:`${n.receiver}:${P}('${x?r.name.slice(0,-1):r.name}', function(${p})`;return Ve([E,B,I,"end)"].filter(Boolean).join(`
`),n.indent,i)}const V=[E,`${y} ${h}(${(C?T:o).map(({name:x})=>x).join(", ")})`,I,"end",C&&f&&r.name==="onInit"?"private.onInit = onInit":"",k?`_G['${k}'] = ${r.name}`:""].filter(Boolean).join(`
`);return Ve(V,n.indent,i)},ch=(e,n,t,r,i=e.source.length,a=0)=>{const o=" ".repeat(r.spacing??4),s=[];let l=a;for(const d of n){const f=e.source.slice(l,d.location.start);f.trim()&&s.push(Ve(kr(f,r),t.indent,o));const g=dh(e,d,t,r);g&&s.push(g),l=d.location.end}const c=e.source.slice(l,i);return c.trim()&&s.push(Ve(kr(c,r),t.indent,o)),s.filter(Boolean).join(`
`).trimEnd()},dh=(e,n,t,r)=>{var a;const i=" ".repeat(r.spacing??4);if(n.kind==="function"||n.kind==="method")return Km(n,t,r);if(n.kind==="globals"){const o=kr(`globals
${n.body}
endglobals`,{...r,publicPrefix:t.publicPrefix});return Ve(o,t.indent,i)}if(n.kind==="library"||n.kind==="scope"){const o=oh(n.header),s=`${t.qualifiedPrefix??""}${o.name}`,l=`${s}${Zn(n.header)[0]==="public"?"_":"__"}`,c=o.requirements.map(y=>`${i}Require${y.optional?".optional":""} '${y.name}'`),d=[`OnInit(${n.kind==="library"?`'${o.name}', `:""}function()`,...c],f=`LIBRARY_${o.name}`;n.kind==="library"&&((a=r.referencedLibraryFlags)!=null&&a.has(f))&&d.push(`${i}${f} = true`);const g=ch(e,n.children,{...t,indent:t.indent+1,scopePrefix:`'${s}_'`,moduleScope:s,qualifiedPrefix:l,publicPrefix:`${s}_`},r,n.bodyLocation.end,n.bodyLocation.start),T=n.children.filter(({kind:y})=>["library","scope","module","novjass"].includes(y));let E=n.bodyLocation.start;const k=T.map(({location:y})=>{const h=e.source.slice(E,y.start);return E=y.end,h}).concat(e.source.slice(E,n.bodyLocation.end)).join(`
`);d.push(...uh(k,s).map(y=>i+y));const C=o.initializer?`Require('Init vJass ${n.kind==="library"?"Libraries":"Scopes"}'); ${o.initializer}()`:"";return[Ve(d.join(`
`),t.indent,i),g,Ve(C,t.indent+1,i),Ve("end)",t.indent,i)].filter(y=>y.trim()).join(`
`)}if(n.kind==="struct"||n.kind==="module")return lh(e,n,t,r);if(n.kind==="interface")return Ym(n,t,r);if(n.kind==="novjass"){const o=e.source.slice(n.location.start,n.location.end).split(`
`);return Ve(o.map(s=>"-- "+s.trimEnd()).join(`
`),t.indent,i)}},Jm=e=>{const n=t=>Hm.has(t.kind)?!1:t.children.every(n);return e.children.every(n)},Qm=(e,n={})=>{const t=new Map,r=new Map;function i(a,o,s="",l=""){for(const c of o)if(c.kind==="library"||c.kind==="scope"){const d=s+oh(c.header).name;i(a,c.children,d+(Zn(c.header)[0]==="public"?"_":"__"),d)}else if(c.kind==="module"){const d=Zn(c.header),f=d.indexOf("module"),g=d[f+1],T={program:a,node:c,scope:l};d.slice(0,f).includes("private")?r.set(`${l}:${g}`,T):t.set(g,T)}}for(const a of e)i(a,a.children);return a=>{const o=[...a.diagnostics];return{code:ch(a,a.children,{indent:0,diagnostics:o,resolveModule:(l,c)=>r.get(`${c}:${l}`)??t.get(l)},n),diagnostics:o}}},Vo=e=>{const n=e.trim();if(n.startsWith("//!")||n.startsWith("--!"))return n.slice(3).trim().split(/\s+/u).filter(Boolean)},Xm=e=>e.split(",").map(n=>n.trim()).filter(Boolean),Zm=e=>{if(!e.trim())return[];const n=[],t=q(e);let r=0,i=0;for(const a of t)a.kind==="other"&&(["(","[","{"].includes(a.text)&&i++,[")","]","}"].includes(a.text)&&i--,!(a.text!==","||i!==0)&&(n.push(e.slice(r,a.start).trim()),r=a.end));return n.push(e.slice(r).trim()),n.map(a=>{const[o,s]=q(a);if((o==null?void 0:o.kind)!=="string"||s||!a.startsWith('"')||!a.endsWith('"'))return a;let l="";for(let c=1;c<a.length-1;c++)a[c]==="\\"&&(a[c+1]==='"'||a[c+1]==="\\")&&c++,l+=a[c];return l})},qm=(e,n,t)=>(n.forEach((r,i)=>{const a=t[i]??"";e=e.split(`$${r}$`).join(a),e=e.split(`$${r}`).join(a)}),e),ev=e=>{const n=new Map;function t(i,a){const o=i.split(/\r?\n/u),s=[];for(let l=0;l<o.length;l++){const c=Vo(o[l]);if(!c||c[0]!=="textmacro"){s.push(o[l]);continue}const d=c[1];if(!d){a.push(`Textmacro without a name at line ${l+1}`);continue}const f=c.indexOf("takes"),g=f>=0?Xm(c.slice(f+1).join(" ")):[],T=[];let E=!1;for(l++;l<o.length;l++){const k=Vo(o[l]);if((k==null?void 0:k[0])==="endtextmacro"){E=!0;break}T.push(o[l])}E||a.push(`Unclosed textmacro ${d} at line ${l+1}`),n.set(d,{arguments:g,body:T.join(`
`)})}return s}return e.map(i=>{const a=[];return{remaining:t(i,a),diagnostics:a}}).map(({remaining:i,diagnostics:a})=>{let o=i.join(`
`);for(let s=0;s<16;s++){let l=!1;if(o=o.split(/\r?\n/u).map(c=>{const d=Vo(c);if(!d||d[0]!=="runtextmacro")return c;let f=c.trim().slice(3).trim().slice(12).trim();const g=f.startsWith("optional ");g&&(f=f.slice(9).trim());const T=f.search(/[\s(]/u),E=f.slice(0,T>=0?T:f.length),k=c.indexOf("("),C=c.lastIndexOf(")"),y=k>=0&&C>k?c.slice(k+1,C):"";if(!E)return c;const h=n.get(E);if(!h){g||a.push(`Unresolved textmacro ${E}`);const _=c.slice(0,c.length-c.trimStart().length),A=y.trim()?`, ${y.trim()}`:"";return`${_}call vJass.runtextmacro("${E}"${A})`}l=!0;const v=Zm(y),S=c.slice(0,c.length-c.trimStart().length);return qm(h.body,h.arguments,v).split(`
`).map(_=>_.trim()?S+_:_).join(`
`)}).join(`
`),!l)break}return{code:o,diagnostics:a}})},nv=(e,n)=>e.slice(0,n).split(`
`).length,fh=(e,n,t)=>e.split(/\r?\n/u).map((r,i)=>({line:r,lineNumber:nv(t,n)+i})),tv=e=>q(e).filter(n=>n.kind==="word").map(n=>n.text),rv=new Set(["return","if","elseif","exitwhen","while","for","set","local"]),iv=e=>{var r,i,a;const n=[];let t=!1;for(const[o,s]of e.split(/\r?\n/u).entries()){const l=s.trim();if((l==="//! novjass"||l==="--! novjass")&&(t=!0),(l==="//! endnovjass"||l==="--! endnovjass")&&(t=!1),t)continue;const c=o+1,d=q(s).filter(T=>T.kind!=="comment"),f=((r=d[0])==null?void 0:r.text)==="debug"?d.slice(1):d,g=(i=f[0])==null?void 0:i.text;g==="call"&&!Oa(f.slice(1))?n.push(`JASS 'call' must be followed by a function call at line ${c}`):g&&!rv.has(g)&&Oa(f)&&n.push(`JASS function calls must use 'call' at line ${c}`);for(const T of f){if(T.kind!=="string"||!T.text.startsWith("'"))continue;const E=(a=th(T))==null?void 0:a.length;E!==1&&E!==4&&n.push(`JASS character literals must contain exactly 1 or 4 ASCII characters at line ${c}`)}}return n},av=(e,n)=>{var r;const t=[];for(const{line:i,lineNumber:a}of fh(e.body,e.bodyLocation.start,n)){const o=i.trim();if(!o||o.startsWith("//"))continue;const s=q(o).filter(T=>T.kind!=="comment"),l=((r=s[0])==null?void 0:r.text)==="debug"?s.slice(1):s,d=l.filter(T=>T.kind==="word").map(T=>T.text)[0];if(!d)continue;l.some(T=>T.kind==="operator"&&T.text==="=")&&!new Set(["set","local","if","elseif","while","for","return"]).has(d)&&!["function","method"].includes(d)&&t.push(`JASS assignments must use 'set' at line ${a}`)}return t},ov=e=>{const n=iv(e.source),t=(r,i)=>{if(r.kind==="globals"&&!i)for(const{line:a,lineNumber:o}of fh(r.body,r.bodyLocation.start,e.source)){const s=tv(a.trim());(s[0]==="private"||s[0]==="public")&&n.push(`'${s[0]}' globals are only valid inside a library or scope at line ${o}`)}(r.kind==="function"||r.kind==="method")&&r.body&&n.push(...av(r,e.source)),r.children.forEach(a=>t(a,r))};return e.children.forEach(r=>t(r)),n},sv=(e,n)=>{let t=0,r=!0;const i=()=>{const l=e[t++];if(l==="not"){const c=i();return c===void 0?void 0:!c}if(l==="("){const c=o(!1);return e[t++]!==")"&&(r=!1),c}if(l==="true"||l==="false")return l==="true";if(l!=null&&l.startsWith("LIBRARY_"))return n.has(l.slice(8));(!l||!/^\w+$/u.test(l))&&(r=!1)},a=()=>{const l=i(),c=e[t];if(c!=="=="&&c!=="!=")return l;t++;const d=i();if(!(l===void 0||d===void 0))return c==="=="?l===d:l!==d},o=l=>{let c=l?a():o(!0);const d=l?"and":"or";for(;e[t]===d;){t++;const f=l?a():o(!0);l?c=c===!1||f===!1?!1:c===!0&&f===!0?!0:void 0:c=c===!0||f===!0?!0:c===!1&&f===!1?!1:void 0}return c},s=o(!1);return r&&t===e.length?s:void 0},lv=(e,n)=>{var o;const t=e.split(/\r?\n/u),r=t.map(s=>q(s).filter(l=>l.kind!=="comment").map(({text:l})=>l)),i=[...t],a=[];for(const[s,l]of r.entries()){const[c,d]=l;if(c==="if"||c==="static"&&d==="if")a.push({start:s,branches:[s],isStatic:c==="static"});else if(c==="else"||c==="elseif")(o=a.at(-1))==null||o.branches.push(s);else if(c==="endif"){const f=a.pop();if(!(f!=null&&f.isStatic))continue;const g=f.branches.map((k,C)=>{const y=r[k];return y[0]==="else"?[]:y.slice(C===0?2:1,-1)});if(!g.some(k=>k.some(C=>C.startsWith("LIBRARY_"))))continue;let T=-1,E=!1;for(const[k,C]of g.entries()){const y=r[f.branches[k]][0]==="else"?!0:sv(C,n);if(y===void 0){E=!0;break}if(y){T=k;break}}if(E){i[f.start]=i[f.start].replace(/^(\s*)static\s+/u,"$1");continue}for(const[k,C]of f.branches.entries()){if(i[C]="",k===T)continue;const y=f.branches[k+1]??s;for(let h=C+1;h<y;h++)t[h].trim()&&(i[h]=t[h].replace(/^(\s*)/u,"$1// "))}i[s]=""}}return i.join(`
`)};var za={exports:{}};za.exports;(function(e,n){(function(t,r,i){var a=n&&!n.nodeType&&n,o=e&&!e.nodeType&&e,s=a&&o&&typeof po=="object"&&po,l=o&&o.exports===a&&a;s&&(s.global===s||s.window===s||s.self===s)&&(t=s),i(a&&o?l?o.exports:a:t[r]={})})(po,"luaparse",function(t){t.version="0.3.1";var r,i,a,o,s,l=t.defaultOptions={wait:!1,comments:!0,scope:!1,locations:!1,ranges:!1,onCreateNode:null,onCreateScope:null,onDestroyScope:null,onLocalDeclaration:null,luaVersion:"5.1",encodingMode:"none"};function c(u,m){return m=m||0,u<128?String.fromCharCode(u):u<2048?String.fromCharCode(m|192|u>>6,m|128|u&63):u<65536?String.fromCharCode(m|224|u>>12,m|128|u>>6&63,m|128|u&63):u<1114112?String.fromCharCode(m|240|u>>18,m|128|u>>12&63,m|128|u>>6&63,m|128|u&63):null}function d(u,m){for(var D=u.toString(16);D.length<m;)D="0"+D;return D}function f(u){return function(m){var D=u.exec(m);if(!D)return m;O(null,A.invalidCodeUnit,d(D[0].charCodeAt(0),4).toUpperCase())}}var g={"pseudo-latin1":{fixup:f(/[^\x00-\xff]/),encodeByte:function(u){return u===null?"":String.fromCharCode(u)},encodeUTF8:function(u){return c(u)}},"x-user-defined":{fixup:f(/[^\x00-\x7f\uf780-\uf7ff]/),encodeByte:function(u){return u===null?"":u>=128?String.fromCharCode(u|63232):String.fromCharCode(u)},encodeUTF8:function(u){return c(u,63232)}},none:{discardStrings:!0,fixup:function(u){return u},encodeByte:function(u){return""},encodeUTF8:function(u){return""}}},T=1,E=2,k=4,C=8,y=16,h=32,v=64,S=128,_=256;t.tokenTypes={EOF:T,StringLiteral:E,Keyword:k,Identifier:C,NumericLiteral:y,Punctuator:h,BooleanLiteral:v,NilLiteral:S,VarargLiteral:_};var A=t.errors={unexpected:"unexpected %1 '%2' near '%3'",unexpectedEOF:"unexpected symbol near '<eof>'",expected:"'%1' expected near '%2'",expectedToken:"%1 expected near '%2'",unfinishedString:"unfinished string near '%1'",malformedNumber:"malformed number near '%1'",decimalEscapeTooLarge:"decimal escape too large near '%1'",invalidEscape:"invalid escape sequence near '%1'",hexadecimalDigitExpected:"hexadecimal digit expected near '%1'",braceExpected:"missing '%1' near '%2'",tooLargeCodepoint:"UTF-8 value too large near '%1'",unfinishedLongString:"unfinished long string (starting at line %1) near '%2'",unfinishedLongComment:"unfinished long comment (starting at line %1) near '%2'",ambiguousSyntax:"ambiguous syntax (function call x new statement) near '%1'",noLoopToBreak:"no loop to break near '%1'",labelAlreadyDefined:"label '%1' already defined on line %2",labelNotVisible:"no visible label '%1' for <goto>",gotoJumpInLocalScope:"<goto %1> jumps into the scope of local '%2'",cannotUseVararg:"cannot use '...' outside a vararg function near '%1'",invalidCodeUnit:"code unit U+%1 is not allowed in the current encoding mode"},w=t.ast={labelStatement:function(u){return{type:"LabelStatement",label:u}},breakStatement:function(){return{type:"BreakStatement"}},gotoStatement:function(u){return{type:"GotoStatement",label:u}},returnStatement:function(u){return{type:"ReturnStatement",arguments:u}},ifStatement:function(u){return{type:"IfStatement",clauses:u}},ifClause:function(u,m){return{type:"IfClause",condition:u,body:m}},elseifClause:function(u,m){return{type:"ElseifClause",condition:u,body:m}},elseClause:function(u){return{type:"ElseClause",body:u}},whileStatement:function(u,m){return{type:"WhileStatement",condition:u,body:m}},doStatement:function(u){return{type:"DoStatement",body:u}},repeatStatement:function(u,m){return{type:"RepeatStatement",condition:u,body:m}},localStatement:function(u,m){return{type:"LocalStatement",variables:u,init:m}},assignmentStatement:function(u,m){return{type:"AssignmentStatement",variables:u,init:m}},callStatement:function(u){return{type:"CallStatement",expression:u}},functionStatement:function(u,m,D,M){return{type:"FunctionDeclaration",identifier:u,isLocal:D,parameters:m,body:M}},forNumericStatement:function(u,m,D,M,Y){return{type:"ForNumericStatement",variable:u,start:m,end:D,step:M,body:Y}},forGenericStatement:function(u,m,D){return{type:"ForGenericStatement",variables:u,iterators:m,body:D}},chunk:function(u){return{type:"Chunk",body:u}},identifier:function(u){return{type:"Identifier",name:u}},literal:function(u,m,D){return u=u===E?"StringLiteral":u===y?"NumericLiteral":u===v?"BooleanLiteral":u===S?"NilLiteral":"VarargLiteral",{type:u,value:m,raw:D}},tableKey:function(u,m){return{type:"TableKey",key:u,value:m}},tableKeyString:function(u,m){return{type:"TableKeyString",key:u,value:m}},tableValue:function(u){return{type:"TableValue",value:u}},tableConstructorExpression:function(u){return{type:"TableConstructorExpression",fields:u}},binaryExpression:function(u,m,D){var M=u==="and"||u==="or"?"LogicalExpression":"BinaryExpression";return{type:M,operator:u,left:m,right:D}},unaryExpression:function(u,m){return{type:"UnaryExpression",operator:u,argument:m}},memberExpression:function(u,m,D){return{type:"MemberExpression",indexer:m,identifier:D,base:u}},indexExpression:function(u,m){return{type:"IndexExpression",base:u,index:m}},callExpression:function(u,m){return{type:"CallExpression",base:u,arguments:m}},tableCallExpression:function(u,m){return{type:"TableCallExpression",base:u,arguments:m}},stringCallExpression:function(u,m){return{type:"StringCallExpression",base:u,argument:m}},comment:function(u,m){return{type:"Comment",value:u,raw:m}}};function I(u){if(Re){var m=tn.pop();m.complete(),m.bless(u)}return i.onCreateNode&&i.onCreateNode(u),u}var V=Array.prototype.slice,N=function(u,m){for(var D=0,M=u.length;D<M;++D)if(u[D]===m)return D;return-1};Array.prototype.indexOf&&(N=function(u,m){return u.indexOf(m)});function X(u,m,D){for(var M=0,Y=u.length;M<Y;++M)if(u[M][m]===D)return M;return-1}function W(u){var m=V.call(arguments,1);return u=u.replace(/%(\d)/g,function(D,M){return""+m[M-1]||""}),u}var F=function(u){for(var m=V.call(arguments,1),D,M,Y=0,re=m.length;Y<re;++Y){D=m[Y];for(M in D)Object.prototype.hasOwnProperty.call(D,M)&&(u[M]=D[M])}return u};Object.assign&&(F=Object.assign),t.SyntaxError=SyntaxError;function z(u){return Object.create?Object.create(u,{line:{writable:!0,value:u.line},index:{writable:!0,value:u.index},column:{writable:!0,value:u.column}}):u}function O(u){var m=W.apply(null,V.call(arguments,1)),D,M;throw u===null||typeof u.line>"u"?(M=p-ne+1,D=z(new SyntaxError(W("[%1:%2] %3",K,M,m))),D.index=p,D.line=K,D.column=M):(M=u.range[0]-u.lineStart,D=z(new SyntaxError(W("[%1:%2] %3",u.line,M,m))),D.line=u.line,D.index=u.range[0],D.column=M),D}function j(u){var m=r.slice(u.range[0],u.range[1]);return m||u.value}function U(u,m){O(m,A.expectedToken,u,j(m))}function x(u){var m=j(P);if(typeof u.type<"u"){var D;switch(u.type){case E:D="string";break;case k:D="keyword";break;case C:D="identifier";break;case y:D="number";break;case h:D="symbol";break;case v:D="boolean";break;case S:return O(u,A.unexpected,"symbol","nil",m);case T:return O(u,A.unexpectedEOF)}return O(u,A.unexpected,D,j(u),m)}return O(u,A.unexpected,"symbol",u,m)}var p,L,R,P,B,H,K,ne;t.lex=Le;function Le(){for(Mn();r.charCodeAt(p)===45&&r.charCodeAt(p+1)===45;)so(),Mn();if(p>=a)return{type:T,value:"<eof>",line:K,lineStart:ne,range:[p,p]};var u=r.charCodeAt(p),m=r.charCodeAt(p+1);if(H=p,Nh(u))return nn();switch(u){case 39:case 34:return Q();case 48:case 49:case 50:case 51:case 52:case 53:case 54:case 55:case 56:case 57:return ee();case 46:return et(m)?ee():m===46?r.charCodeAt(p+2)===46?On():le(".."):le(".");case 61:return le(m===61?"==":"=");case 62:return o.bitwiseOperators&&m===62?le(">>"):le(m===61?">=":">");case 60:return o.bitwiseOperators&&m===60?le("<<"):le(m===61?"<=":"<");case 126:if(m===61)return le("~=");if(!o.bitwiseOperators)break;return le("~");case 58:return o.labels&&m===58?le("::"):le(":");case 91:return m===91||m===61?Z():le("[");case 47:return o.integerDivision&&m===47?le("//"):le("/");case 38:case 124:if(!o.bitwiseOperators)break;case 42:case 94:case 37:case 44:case 123:case 125:case 93:case 40:case 41:case 59:case 35:case 45:case 43:return le(r.charAt(p))}return x(r.charAt(p))}function de(){var u=r.charCodeAt(p),m=r.charCodeAt(p+1);return Dr(u)?(u===10&&m===13&&++p,u===13&&m===10&&++p,++K,ne=++p,!0):!1}function Mn(){for(;p<a;){var u=r.charCodeAt(p);if(Rh(u))++p;else if(!de())break}}function nn(){for(var u,m;Ph(r.charCodeAt(++p)););return u=s.fixup(r.slice(H,p)),Mh(u)?m=k:u==="true"||u==="false"?(m=v,u=u==="true"):u==="nil"?(m=S,u=null):m=C,{type:m,value:u,line:K,lineStart:ne,range:[H,p]}}function le(u){return p+=u.length,{type:h,value:u,line:K,lineStart:ne,range:[H,p]}}function On(){return p+=3,{type:_,value:"...",line:K,lineStart:ne,range:[H,p]}}function Q(){for(var u=r.charCodeAt(p++),m=K,D=ne,M=p,Y=s.discardStrings?null:"",re;re=r.charCodeAt(p++),u!==re;)if((p>a||Dr(re))&&(Y+=r.slice(M,p-1),O(null,A.unfinishedString,r.slice(H,p-1))),re===92){if(!s.discardStrings){var ae=r.slice(M,p-1);Y+=s.fixup(ae)}var Ae=br();s.discardStrings||(Y+=Ae),M=p}return s.discardStrings||(Y+=s.encodeByte(null),Y+=s.fixup(r.slice(M,p-1))),{type:E,value:Y,line:m,lineStart:D,lastLine:K,lastLineStart:ne,range:[H,p]}}function Z(){var u=K,m=ne,D=nu(!1);return D===!1&&O(L,A.expected,"[",j(L)),{type:E,value:s.discardStrings?null:s.fixup(D),line:u,lineStart:m,lastLine:K,lastLineStart:ne,range:[H,p]}}function ee(){var u=r.charAt(p),m=r.charAt(p+1),D=u==="0"&&"xX".indexOf(m||null)>=0?Ce():jn(),M=ue(),Y=fe();return Y&&(M||D.hasFractionPart)&&O(null,A.malformedNumber,r.slice(H,p)),{type:y,value:D.value,line:K,lineStart:ne,range:[H,p]}}function ue(){if(o.imaginaryNumbers)return"iI".indexOf(r.charAt(p)||null)>=0?(++p,!0):!1}function fe(){if(o.integerSuffixes){if("uU".indexOf(r.charAt(p)||null)>=0)if(++p,"lL".indexOf(r.charAt(p)||null)>=0){if(++p,"lL".indexOf(r.charAt(p)||null)>=0)return++p,"ULL";O(null,A.malformedNumber,r.slice(H,p))}else O(null,A.malformedNumber,r.slice(H,p));else if("lL".indexOf(r.charAt(p)||null)>=0){if(++p,"lL".indexOf(r.charAt(p)||null)>=0)return++p,"LL";O(null,A.malformedNumber,r.slice(H,p))}}}function Ce(){var u=0,m=1,D=1,M,Y,re,ae;for(ae=p+=2,At(r.charCodeAt(p))||O(null,A.malformedNumber,r.slice(H,p));At(r.charCodeAt(p));)++p;M=parseInt(r.slice(ae,p),16);var Ae=!1;if(r.charAt(p)==="."){for(Ae=!0,Y=++p;At(r.charCodeAt(p));)++p;u=r.slice(Y,p),u=Y===p?0:parseInt(u,16)/Math.pow(16,p-Y)}var Ni=!1;if("pP".indexOf(r.charAt(p)||null)>=0){for(Ni=!0,++p,"+-".indexOf(r.charAt(p)||null)>=0&&(D=r.charAt(p++)==="+"?1:-1),re=p,et(r.charCodeAt(p))||O(null,A.malformedNumber,r.slice(H,p));et(r.charCodeAt(p));)++p;m=r.slice(re,p),m=Math.pow(2,m*D)}return{value:(M+u)*m,hasFractionPart:Ae||Ni}}function jn(){for(;et(r.charCodeAt(p));)++p;var u=!1;if(r.charAt(p)===".")for(u=!0,++p;et(r.charCodeAt(p));)++p;var m=!1;if("eE".indexOf(r.charAt(p)||null)>=0)for(m=!0,++p,"+-".indexOf(r.charAt(p)||null)>=0&&++p,et(r.charCodeAt(p))||O(null,A.malformedNumber,r.slice(H,p));et(r.charCodeAt(p));)++p;return{value:parseFloat(r.slice(H,p)),hasFractionPart:u||m}}function Un(){var u=p++;for(r.charAt(p++)!=="{"&&O(null,A.braceExpected,"{","\\"+r.slice(u,p)),At(r.charCodeAt(p))||O(null,A.hexadecimalDigitExpected,"\\"+r.slice(u,p));r.charCodeAt(p)===48;)++p;for(var m=p;At(r.charCodeAt(p));)++p,p-m>6&&O(null,A.tooLargeCodepoint,"\\"+r.slice(u,p));var D=r.charAt(p++);D!=="}"&&(D==='"'||D==="'"?O(null,A.braceExpected,"}","\\"+r.slice(u,p--)):O(null,A.hexadecimalDigitExpected,"\\"+r.slice(u,p)));var M=parseInt(r.slice(m,p-1)||"0",16),Y="\\"+r.slice(u,p);return M>1114111&&O(null,A.tooLargeCodepoint,Y),s.encodeUTF8(M,Y)}function br(){var u=p;switch(r.charAt(p)){case"a":return++p,"\x07";case"n":return++p,`
`;case"r":return++p,"\r";case"t":return++p,"	";case"v":return++p,"\v";case"b":return++p,"\b";case"f":return++p,"\f";case"\r":case`
`:return de(),`
`;case"0":case"1":case"2":case"3":case"4":case"5":case"6":case"7":case"8":case"9":for(;et(r.charCodeAt(p))&&p-u<3;)++p;var m=r.slice(u,p),D=parseInt(m,10);return D>255&&O(null,A.decimalEscapeTooLarge,"\\"+D),s.encodeByte(D,"\\"+m);case"z":if(o.skipWhitespaceEscape)return++p,Mn(),"";break;case"x":if(o.hexEscapes){if(At(r.charCodeAt(p+1))&&At(r.charCodeAt(p+2)))return p+=3,s.encodeByte(parseInt(r.slice(u+1,p),16),"\\"+r.slice(u,p));O(null,A.hexadecimalDigitExpected,"\\"+r.slice(u,p+2))}break;case"u":if(o.unicodeEscapes)return Un();break;case"\\":case'"':case"'":return r.charAt(p++)}return o.strictEscapes&&O(null,A.invalidEscape,"\\"+r.slice(u,p+1)),r.charAt(p++)}function so(){H=p,p+=2;var u=r.charAt(p),m="",D=!1,M=p,Y=ne,re=K;if(u==="["&&(m=nu(!0),m===!1?m=u:D=!0),!D){for(;p<a&&!Dr(r.charCodeAt(p));)++p;i.comments&&(m=r.slice(M,p))}if(i.comments){var ae=w.comment(m,r.slice(H,p));i.locations&&(ae.loc={start:{line:re,column:H-Y},end:{line:K,column:p-ne}}),i.ranges&&(ae.range=[H,p]),i.onCreateNode&&i.onCreateNode(ae),B.push(ae)}}function nu(u){var m=0,D="",M=!1,Y,re,ae=K;for(++p;r.charAt(p+m)==="=";)++m;if(r.charAt(p+m)!=="[")return!1;for(p+=m+1,Dr(r.charCodeAt(p))&&de(),re=p;p<a;){for(;Dr(r.charCodeAt(p));)de();if(Y=r.charAt(p++),Y==="]"){M=!0;for(var Ae=0;Ae<m;++Ae)r.charAt(p+Ae)!=="="&&(M=!1);r.charAt(p+m)!=="]"&&(M=!1)}if(M)return D+=r.slice(re,p-1),p+=m+1,D}O(null,u?A.unfinishedLongComment:A.unfinishedLongString,ae,"<eof>")}function se(){R=L,L=P,P=Le()}function ve(u){return u===L.value?(se(),!0):!1}function he(u){u===L.value?se():O(L,A.expected,u,j(L))}function Rh(u){return u===9||u===32||u===11||u===12}function Dr(u){return u===10||u===13}function et(u){return u>=48&&u<=57}function At(u){return u>=48&&u<=57||u>=97&&u<=102||u>=65&&u<=70}function Nh(u){return!!(u>=65&&u<=90||u>=97&&u<=122||u===95||o.extendedIdentifiers&&u>=128)}function Ph(u){return!!(u>=65&&u<=90||u>=97&&u<=122||u===95||u>=48&&u<=57||o.extendedIdentifiers&&u>=128)}function Mh(u){switch(u.length){case 2:return u==="do"||u==="if"||u==="in"||u==="or";case 3:return u==="and"||u==="end"||u==="for"||u==="not";case 4:return u==="else"||u==="then"?!0:o.labels&&!o.contextualGoto?u==="goto":!1;case 5:return u==="break"||u==="local"||u==="until"||u==="while";case 6:return u==="elseif"||u==="repeat"||u==="return";case 8:return u==="function"}return!1}function Oh(u){return h===u.type?"#-~".indexOf(u.value)>=0:k===u.type?u.value==="not":!1}function jh(u){if(T===u.type)return!0;if(k!==u.type)return!1;switch(u.value){case"else":case"elseif":case"end":case"until":return!0;default:return!1}}var bt,Vt,Li;function Tn(){var u=bt[Vt++].slice();bt.push(u),i.onCreateScope&&i.onCreateScope()}function bn(){bt.pop(),--Vt,i.onDestroyScope&&i.onDestroyScope()}function lo(u){i.onLocalDeclaration&&i.onLocalDeclaration(u),N(bt[Vt],u)===-1&&bt[Vt].push(u)}function Ir(u){lo(u.name),Lr(u,!0)}function Lr(u,m){!m&&X(Li,"name",u.name)===-1&&Li.push(u),u.isLocal=m}function uo(u){return N(bt[Vt],u)!==-1}var tn=[],Re;function zn(){return new Ci(L)}function Ci(u){i.locations&&(this.loc={start:{line:u.line,column:u.range[0]-u.lineStart},end:{line:0,column:0}}),i.ranges&&(this.range=[u.range[0],0])}Ci.prototype.complete=function(){i.locations&&(this.loc.end.line=R.lastLine||R.line,this.loc.end.column=R.range[1]-(R.lastLineStart||R.lineStart)),i.ranges&&(this.range[1]=R.range[1])},Ci.prototype.bless=function(u){if(this.loc){var m=this.loc;u.loc={start:{line:m.start.line,column:m.start.column},end:{line:m.end.line,column:m.end.column}}}this.range&&(u.range=[this.range[0],this.range[1]])};function Wt(){Re&&tn.push(zn())}function Je(u){Re&&tn.push(u)}function Fn(){this.scopes=[],this.pendingGotos=[]}Fn.prototype.isInLoop=function(){for(var u=this.scopes.length;u-- >0;)if(this.scopes[u].isLoop)return!0;return!1},Fn.prototype.pushScope=function(u){var m={labels:{},locals:[],deferredGotos:[],isLoop:!!u};this.scopes.push(m)},Fn.prototype.popScope=function(){for(var u=0;u<this.pendingGotos.length;++u){var m=this.pendingGotos[u];m.maxDepth>=this.scopes.length&&--m.maxDepth<=0&&O(m.token,A.labelNotVisible,m.target)}this.scopes.pop()},Fn.prototype.addGoto=function(u,m){for(var D=[],M=0;M<this.scopes.length;++M){var Y=this.scopes[M];if(D.push(Y.locals.length),Object.prototype.hasOwnProperty.call(Y.labels,u))return}this.pendingGotos.push({maxDepth:this.scopes.length,target:u,token:m,localCounts:D})},Fn.prototype.addLabel=function(u,m){var D=this.currentScope();if(Object.prototype.hasOwnProperty.call(D.labels,u))O(m,A.labelAlreadyDefined,u,D.labels[u].line);else{for(var M=[],Y=0;Y<this.pendingGotos.length;++Y){var re=this.pendingGotos[Y];if(re.maxDepth>=this.scopes.length&&re.target===u){re.localCounts[this.scopes.length-1]<D.locals.length&&D.deferredGotos.push(re);continue}M.push(re)}this.pendingGotos=M}D.labels[u]={localCount:D.locals.length,line:m.line}},Fn.prototype.addLocal=function(u,m){this.currentScope().locals.push({name:u,token:m})},Fn.prototype.currentScope=function(){return this.scopes[this.scopes.length-1]},Fn.prototype.raiseDeferredErrors=function(){for(var u=this.currentScope(),m=u.deferredGotos,D=0;D<m.length;++D){var M=m[D];O(M.token,A.gotoJumpInLocalScope,M.target,u.locals[M.localCounts[this.scopes.length-1]].name)}};function nt(){this.level=0,this.loopLevels=[]}nt.prototype.isInLoop=function(){return!!this.loopLevels.length},nt.prototype.pushScope=function(u){++this.level,u&&this.loopLevels.push(this.level)},nt.prototype.popScope=function(){var u=this.loopLevels,m=u.length;m&&u[m-1]===this.level&&u.pop(),--this.level},nt.prototype.addGoto=nt.prototype.addLabel=function(){throw new Error("This should never happen")},nt.prototype.addLocal=nt.prototype.raiseDeferredErrors=function(){};function tu(){return o.labels?new Fn:new nt}function Uh(){se(),Wt(),i.scope&&Tn();var u=tu();u.allowVararg=!0,u.pushScope();var m=Dn(u);return u.popScope(),i.scope&&bn(),T!==L.type&&x(L),Re&&!m.length&&(R=L),I(w.chunk(m))}function Dn(u){for(var m=[],D;!jh(L);){if(L.value==="return"||!o.relaxedBreak&&L.value==="break"){m.push(ru(u));break}D=ru(u),ve(";"),D&&m.push(D)}return m}function ru(u){if(Wt(),h===L.type&&ve("::"))return zh(u);if(o.emptyStatement&&ve(";")){Re&&tn.pop();return}if(u.raiseDeferredErrors(),k===L.type)switch(L.value){case"local":return se(),Yh(u);case"if":return se(),Vh(u);case"return":return se(),Bh(u);case"function":se();var m=Jh();return co(m);case"while":return se(),$h(u);case"for":return se(),Wh(u);case"repeat":return se(),Hh(u);case"break":return se(),u.isInLoop()||O(L,A.noLoopToBreak,L.value),Fh();case"do":return se(),Gh(u);case"goto":return se(),iu(u)}return o.contextualGoto&&L.type===C&&L.value==="goto"&&P.type===C&&P.value!=="goto"?(se(),iu(u)):(Re&&tn.pop(),Kh(u))}function zh(u){var m=L,D=He();return i.scope&&(lo("::"+m.value+"::"),Lr(D,!0)),he("::"),u.addLabel(m.value,m),I(w.labelStatement(D))}function Fh(){return I(w.breakStatement())}function iu(u){var m=L.value,D=R,M=He();return u.addGoto(m,D),I(w.gotoStatement(M))}function Gh(u){i.scope&&Tn(),u.pushScope();var m=Dn(u);return u.popScope(),i.scope&&bn(),he("end"),I(w.doStatement(m))}function $h(u){var m=we(u);he("do"),i.scope&&Tn(),u.pushScope(!0);var D=Dn(u);return u.popScope(),i.scope&&bn(),he("end"),I(w.whileStatement(m,D))}function Hh(u){i.scope&&Tn(),u.pushScope(!0);var m=Dn(u);he("until"),u.raiseDeferredErrors();var D=we(u);return u.popScope(),i.scope&&bn(),I(w.repeatStatement(D,m))}function Bh(u){var m=[];if(L.value!=="end"){var D=Ri(u);for(D!=null&&m.push(D);ve(",");)D=we(u),m.push(D);ve(";")}return I(w.returnStatement(m))}function Vh(u){var m=[],D,M,Y;for(Re&&(Y=tn[tn.length-1],tn.push(Y)),D=we(u),he("then"),i.scope&&Tn(),u.pushScope(),M=Dn(u),u.popScope(),i.scope&&bn(),m.push(I(w.ifClause(D,M))),Re&&(Y=zn());ve("elseif");)Je(Y),D=we(u),he("then"),i.scope&&Tn(),u.pushScope(),M=Dn(u),u.popScope(),i.scope&&bn(),m.push(I(w.elseifClause(D,M))),Re&&(Y=zn());return ve("else")&&(Re&&(Y=new Ci(R),tn.push(Y)),i.scope&&Tn(),u.pushScope(),M=Dn(u),u.popScope(),i.scope&&bn(),m.push(I(w.elseClause(M)))),he("end"),I(w.ifStatement(m))}function Wh(u){var m=He(),D;if(i.scope&&(Tn(),Ir(m)),ve("=")){var M=we(u);he(",");var Y=we(u),re=ve(",")?we(u):null;return he("do"),u.pushScope(!0),D=Dn(u),u.popScope(),he("end"),i.scope&&bn(),I(w.forNumericStatement(m,M,Y,re,D))}else{for(var ae=[m];ve(",");)m=He(),i.scope&&Ir(m),ae.push(m);he("in");var Ae=[];do{var Ni=we(u);Ae.push(Ni)}while(ve(","));return he("do"),u.pushScope(!0),D=Dn(u),u.popScope(),he("end"),i.scope&&bn(),I(w.forGenericStatement(ae,Ae,D))}}function Yh(u){var m,D=R;if(C===L.type){var M=[],Y=[];do m=He(),M.push(m),u.addLocal(m.name,D);while(ve(","));if(ve("="))do{var re=we(u);Y.push(re)}while(ve(","));if(i.scope)for(var ae=0,Ae=M.length;ae<Ae;++ae)Ir(M[ae]);return I(w.localStatement(M,Y))}if(ve("function"))return m=He(),u.addLocal(m.name,D),i.scope&&(Ir(m),Tn()),co(m,!0);U("<name>",L)}function Kh(u){var m,D,M,Y,re,ae=[];Re&&(D=zn());do{if(Re&&(m=zn()),C===L.type)re=L.value,Y=He(),i.scope&&Lr(Y,uo(re)),M=!0;else if(L.value==="(")se(),Y=we(u),he(")"),M=!1;else return x(L);e:for(;;){switch(E===L.type?'"':L.value){case".":case"[":M=!0;break;case":":case"(":case"{":case'"':M=null;break;default:break e}Y=ou(Y,m,u)}if(ae.push(Y),L.value!==",")break;if(!M)return x(L);se()}while(!0);if(ae.length===1&&M===null)return Je(m),I(w.callStatement(ae[0]));if(!M)return x(L);he("=");var Ae=[];do Ae.push(we(u));while(ve(","));return Je(D),I(w.assignmentStatement(ae,Ae))}function He(){Wt();var u=L.value;return C!==L.type&&U("<name>",L),se(),I(w.identifier(u))}function co(u,m){var D=tu();D.pushScope();var M=[];if(he("("),!ve(")"))for(;;){if(C===L.type){var Y=He();if(i.scope&&Ir(Y),M.push(Y),ve(","))continue}else _===L.type?(D.allowVararg=!0,M.push(go(D))):U("<name> or '...'",L);he(")");break}var re=Dn(D);return D.popScope(),he("end"),i.scope&&bn(),m=m||!1,I(w.functionStatement(u,M,m,re))}function Jh(){var u,m,D;for(Re&&(D=zn()),u=He(),i.scope&&(Lr(u,uo(u.name)),Tn());ve(".");)Je(D),m=He(),u=I(w.memberExpression(u,".",m));return ve(":")&&(Je(D),m=He(),u=I(w.memberExpression(u,":",m)),i.scope&&lo("self")),u}function au(u){for(var m=[],D,M;;){if(Wt(),h===L.type&&ve("["))D=we(u),he("]"),he("="),M=we(u),m.push(I(w.tableKey(D,M)));else if(C===L.type)P.value==="="?(D=He(),se(),M=we(u),m.push(I(w.tableKeyString(D,M)))):(M=we(u),m.push(I(w.tableValue(M))));else{if((M=Ri(u))==null){tn.pop();break}m.push(I(w.tableValue(M)))}if(",;".indexOf(L.value)>=0){se();continue}break}return he("}"),I(w.tableConstructorExpression(m))}function Ri(u){var m=fo(0,u);return m}function we(u){var m=Ri(u);if(m==null)U("<expression>",L);else return m}function Qh(u){var m=u.charCodeAt(0),D=u.length;if(D===1)switch(m){case 94:return 12;case 42:case 47:case 37:return 10;case 43:case 45:return 9;case 38:return 6;case 126:return 5;case 124:return 4;case 60:case 62:return 3}else if(D===2)switch(m){case 47:return 10;case 46:return 8;case 60:case 62:return u==="<<"||u===">>"?7:3;case 61:case 126:return 3;case 111:return 1}else if(m===97&&u==="and")return 2;return 0}function fo(u,m){var D=L.value,M,Y;if(Re&&(Y=zn()),Oh(L)){Wt(),se();var re=fo(10,m);re==null&&U("<expression>",L),M=I(w.unaryExpression(D,re))}if(M==null&&(M=go(m),M==null&&(M=Xh(m))),M==null)return null;for(var ae;D=L.value,ae=h===L.type||k===L.type?Qh(D):0,!(ae===0||ae<=u);){(D==="^"||D==="..")&&--ae,se();var Ae=fo(ae,m);Ae==null&&U("<expression>",L),Re&&tn.push(Y),M=I(w.binaryExpression(D,M,Ae))}return M}function ou(u,m,D){var M,Y;if(h===L.type)switch(L.value){case"[":return Je(m),se(),M=we(D),he("]"),I(w.indexExpression(u,M));case".":return Je(m),se(),Y=He(),I(w.memberExpression(u,".",Y));case":":return Je(m),se(),Y=He(),u=I(w.memberExpression(u,":",Y)),Je(m),ho(u,D);case"(":case"{":return Je(m),ho(u,D)}else if(E===L.type)return Je(m),ho(u,D);return null}function Xh(u){var m,D,M;if(Re&&(M=zn()),C===L.type)D=L.value,m=He(),i.scope&&Lr(m,uo(D));else if(ve("("))m=we(u),he(")");else return null;for(;;){var Y=ou(m,M,u);if(Y===null)break;m=Y}return m}function ho(u,m){if(h===L.type)switch(L.value){case"(":o.emptyStatement||L.line!==R.line&&O(null,A.ambiguousSyntax,L.value),se();var D=[],M=Ri(m);for(M!=null&&D.push(M);ve(",");)M=we(m),D.push(M);return he(")"),I(w.callExpression(u,D));case"{":Wt(),se();var Y=au(m);return I(w.tableCallExpression(u,Y))}else if(E===L.type)return I(w.stringCallExpression(u,go(m)));U("function arguments",L)}function go(u){var m=E|y|v|S|_,D=L.value,M=L.type,Y;if(Re&&(Y=zn()),M===_&&!u.allowVararg&&O(L,A.cannotUseVararg,L.value),M&m){Je(Y);var re=r.slice(L.range[0],L.range[1]);return se(),I(w.literal(M,D,re))}else{if(k===M&&D==="function")return Je(Y),se(),i.scope&&Tn(),co(null);if(ve("{"))return Je(Y),au(u)}}t.parse=Zh;var su={"5.1":{},"5.2":{labels:!0,emptyStatement:!0,hexEscapes:!0,skipWhitespaceEscape:!0,strictEscapes:!0,relaxedBreak:!0},"5.3":{labels:!0,emptyStatement:!0,hexEscapes:!0,skipWhitespaceEscape:!0,strictEscapes:!0,unicodeEscapes:!0,bitwiseOperators:!0,integerDivision:!0,relaxedBreak:!0},LuaJIT:{labels:!0,contextualGoto:!0,hexEscapes:!0,skipWhitespaceEscape:!0,strictEscapes:!0,unicodeEscapes:!0,imaginaryNumbers:!0,integerSuffixes:!0}};function Zh(u,m){if(typeof m>"u"&&typeof u=="object"&&(m=u,u=void 0),m||(m={}),r=u||"",i=F({},l,m),p=0,K=1,ne=0,a=r.length,bt=[[]],Vt=0,Li=[],tn=[],!Object.prototype.hasOwnProperty.call(su,i.luaVersion))throw new Error(W("Lua version '%1' not supported",i.luaVersion));if(o=F({},su[i.luaVersion]),i.extendedIdentifiers!==void 0&&(o.extendedIdentifiers=!!i.extendedIdentifiers),!Object.prototype.hasOwnProperty.call(g,i.encodingMode))throw new Error(W("Encoding mode '%1' not supported",i.encodingMode));return s=g[i.encodingMode],i.comments&&(B=[]),i.wait?t:uu()}t.write=lu;function lu(u){return r+=String(u),a=r.length,t}t.end=uu;function uu(u){typeof u<"u"&&lu(u),r&&r.substr(0,2)==="#!"&&(r=r.replace(/^.*/,function(D){return D.replace(/./g," ")})),a=r.length,Re=i.locations||i.ranges,P=Le();var m=Uh();if(i.comments&&(m.comments=B),i.scope&&(m.globals=Li),tn.length>0)throw new Error("Location tracking failed. This is most likely a bug in luaparse");return m}})})(za,za.exports);var uv=za.exports;const hh=Fc(uv),Ac=e=>{try{return hh.parse(e,{luaVersion:"5.3"}),[]}catch(n){const t=n;return[`Lua syntax error at line ${t.line??1}: ${t.message??"unexpected token"}`]}},gh=(e,n={},t=[])=>{const r=ev([...e,...t]).map(d=>{const f=Jl(d.code);return{code:Kl(f.code),diagnostics:[...d.diagnostics,...f.diagnostics]}}),i=new Set,a=r.map(({code:d})=>Ua(d));for(const d of a)for(const f of d.children){if(f.kind!=="library")continue;const g=q(f.header).filter(k=>k.kind!=="comment"),T=g.findIndex(({text:k})=>k==="library"),E=g[T+1];(E==null?void 0:E.kind)==="word"&&i.add(E.text)}const o=r.map(({code:d})=>lv(d,i)),s=new Set(o.flatMap(d=>q(d).filter(({kind:f,text:g})=>f==="word"&&g.startsWith("LIBRARY_")).map(({text:f})=>f))),l=o.map((d,f)=>d===r[f].code?a[f]:Ua(d)),c=Qm(l,{...n,referencedLibraryFlags:s});return e.map((d,f)=>{const g=l[f],T=g.source;if(g.diagnostics.unshift(...r[f].diagnostics),g.diagnostics.push(...ov(g)),!Jm(g)&&g.diagnostics.length===0&&g.diagnostics.push("Unsupported source construct; conversion was not applied."),g.diagnostics.length)return{code:d,processor:"unsupported",diagnostics:g.diagnostics,fatalDiagnostics:g.diagnostics};if(g.children.some(({kind:C})=>["library","scope","globals","function","method","struct","module","interface","novjass"].includes(C))){const C=c(g);if(C.diagnostics.length>g.diagnostics.length)return{code:d,processor:"unsupported",diagnostics:C.diagnostics,fatalDiagnostics:C.diagnostics};const y=Ac(C.code);return{code:C.code,processor:"ast",diagnostics:[...C.diagnostics,...y],fatalDiagnostics:y}}if(!$m(T)){const C=["Unsupported source construct; conversion was not applied."];return{code:d,processor:"unsupported",diagnostics:C,fatalDiagnostics:C}}const E=kr(T,n),k=Ac(E);return{code:E,processor:"line",diagnostics:k,fatalDiagnostics:k}})},cv=(e,n={},t=[])=>gh([e],n,t)[0],ph="--Conversion by vJass2Lua",da=e=>e.trimEnd().split(`
`).at(-1)===ph,dv=(e,{spacing:n,config:t},r=[])=>gh(e,{spacing:n,useAlias:t.useAlias,commentDebug:t.commentDebug,deleteNatives:t.deleteNatives,avoidRepeatUntil:t.avoidRepeatUntil},r).map(i=>{var a;return(a=i.fatalDiagnostics)!=null&&a.length?i:{...i,code:fv(i.code,t)}}),fv=(e,n)=>{let t=e;return(n.deleteComments||n.includeEmmy===!1)&&(t=q(t,"lua").filter(r=>r.kind!=="comment"?!1:r.text.startsWith("---@")?n.includeEmmy===!1:n.deleteComments).reduceRight((r,{start:i,end:a})=>{for(;r[i-1]===" "||r[i-1]==="	";)i--;return r.slice(0,i)+r.slice(a)},t)),n.shouldDeleteLineBreaks&&(t=t.split(`
`).filter(r=>r.trim()).join(`
`)),t+=`
`+ph,t},Ys=e=>[...new Set((e??[]).flatMap(n=>[...n.matchAll(/line\s+(\d+)/gi)].map(t=>Number(t[1]))))],hv=(e,n)=>(e==null?void 0:e.replace(/\r\n?/gu,`
`))===n.replace(/\r\n?/gu,`
`),gv=()=>{const[e,n]=$.useState(4),[t,r]=$.useState(xm),[i,a]=$.useState(""),[o,s]=$.useState("jass"),[l,c]=$.useState([{id:"tab-1",name:"Untitled 1",source:"",language:"jass"}]),[d,f]=$.useState("tab-1"),[g,T]=$.useState(),E=$.useRef(d);E.current=d;const k=$.useRef(2),C=R=>{a(R);const P=da(R),B=P?void 0:Ws(R);c(H=>H.map(K=>K.id===E.current?K.source===R?K:{...K,source:R,conversionErrors:void 0,name:K.customName?K.name:B??(P?K.name:`Untitled ${K.id.slice(4)}`)}:K))},y=R=>{s(R),c(P=>P.map(B=>B.id===E.current?{...B,language:R}:B))},h=R=>{var H;const P=l.find(K=>K.id===R);if(!P)return;if(P.language==="lua"){T(R);return}f(R),a(P.source),s(P.language);const B=l.find(K=>K.sourceTabId===P.id&&K.name===P.name);W(P.language==="jass"&&!!P.source.trim()&&!hv(B==null?void 0:B.sourceSnapshot,P.source)),j(void 0),L((H=P.conversionErrors)!=null&&H.length?{kind:"error",message:P.conversionErrors.join(`
`),lines:Ys(P.conversionErrors)}:{kind:"idle",message:""})},v=R=>{l.some(P=>P.id===R&&P.language==="lua")&&T(R)},S=(R="")=>{const P=k.current++;return{id:`tab-${P}`,name:Ws(R)??`Untitled ${P}`,source:R,language:"jass"}},_=()=>{const R=S();c(P=>[...P,R]),f(R.id),a(""),s("jass"),W(!1)},A=R=>{const P=l.filter(ne=>!R.includes(ne.id));P.length||P.push(S());const B=P.find(ne=>ne.id===d),H=l.findIndex(ne=>ne.id===d),K=B??P[Math.min(Math.max(0,H-1),P.length-1)];N(P,K.id),B||(W(K.language==="jass"&&!!K.source.trim()),j(void 0),L({kind:"idle",message:""}))},w=R=>A([R]),I=R=>A(l.filter(P=>P.language===R).map(P=>P.id)),V=(R,P)=>{c(B=>B.map(H=>H.id===R&&H.language==="jass"?{...H,name:P,customName:!0}:H))},N=(R,P=d)=>{c(R);const B=R.find(H=>H.id===P);if((B==null?void 0:B.language)==="lua"){T(B.id);return}B&&(f(B.id),a(B.source),s(B.language))},[X,W]=$.useState(!1),[F,z]=$.useState([]),[O,j]=$.useState(),U=$.useRef(!1),x=$.useRef(""),[p,L]=$.useState({kind:"idle",message:""});return{spacing:e,setSpacing:n,config:t,setConfig:r,codeInput:i,setCodeInput:C,sourceLanguage:o,setSourceLanguage:y,tabs:l,activeTabId:d,activeLuaTabId:g,activateTab:h,activateLuaTab:v,addTab:_,createTab:S,closeTab:w,closeTabGroup:I,renameTab:V,setTabs:N,needsConversion:X,setNeedsConversion:W,missingDependencies:F,setMissingDependencies:z,focusLine:O,setFocusLine:j,isConverted:U,prevText:x,status:p,setStatus:L}},wt=Wn.createContext(null);var je=Uint8Array,ln=Uint16Array,Ql=Int32Array,Xl=new je([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Zl=new je([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),bc=new je([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),mh=function(e,n){for(var t=new ln(31),r=0;r<31;++r)t[r]=n+=1<<e[r-1];for(var i=new Ql(t[30]),r=1;r<30;++r)for(var a=t[r];a<t[r+1];++a)i[a]=a-t[r]<<5|r;return{b:t,r:i}},vh=mh(Xl,2),pv=vh.b,Ks=vh.r;pv[28]=258,Ks[258]=28;var mv=mh(Zl,0),Dc=mv.r,Js=new ln(32768);for(var pe=0;pe<32768;++pe){var rt=(pe&43690)>>1|(pe&21845)<<1;rt=(rt&52428)>>2|(rt&13107)<<2,rt=(rt&61680)>>4|(rt&3855)<<4,Js[pe]=((rt&65280)>>8|(rt&255)<<8)>>1}var ii=function(e,n,t){for(var r=e.length,i=0,a=new ln(n);i<r;++i)e[i]&&++a[e[i]-1];var o=new ln(n);for(i=1;i<n;++i)o[i]=o[i-1]+a[i-1]<<1;var s;if(t){s=new ln(1<<n);var l=15-n;for(i=0;i<r;++i)if(e[i])for(var c=i<<4|e[i],d=n-e[i],f=o[e[i]-1]++<<d,g=f|(1<<d)-1;f<=g;++f)s[Js[f]>>l]=c}else for(s=new ln(r),i=0;i<r;++i)e[i]&&(s[i]=Js[o[e[i]-1]++]>>15-e[i]);return s},$t=new je(288);for(var pe=0;pe<144;++pe)$t[pe]=8;for(var pe=144;pe<256;++pe)$t[pe]=9;for(var pe=256;pe<280;++pe)$t[pe]=7;for(var pe=280;pe<288;++pe)$t[pe]=8;var Fa=new je(32);for(var pe=0;pe<32;++pe)Fa[pe]=5;var vv=ii($t,9,0),yv=ii(Fa,5,0),yh=function(e){return(e+7)/8|0},Th=function(e,n,t){return(n==null||n<0)&&(n=0),(t==null||t>e.length)&&(t=e.length),new je(e.subarray(n,t))},Tv=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],xr=function(e,n,t){var r=new Error(n||Tv[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,xr),!t)throw r;return r},Gn=function(e,n,t){t<<=n&7;var r=n/8|0;e[r]|=t,e[r+1]|=t>>8},zr=function(e,n,t){t<<=n&7;var r=n/8|0;e[r]|=t,e[r+1]|=t>>8,e[r+2]|=t>>16},Wo=function(e,n){for(var t=[],r=0;r<e.length;++r)e[r]&&t.push({s:r,f:e[r]});var i=t.length,a=t.slice();if(i<=1){var o=i&&t[0].s,s=new je(o+1);return s[o]=1,{t:s,l:1}}t.sort(function(A,w){return A.f-w.f}),t.push({s:-1,f:25001});var l=t[0],c=t[1],d=0,f=1,g=2;for(t[0]={s:-1,f:l.f+c.f,l,r:c};f!=i-1;)l=t[t[d].f<t[g].f?d++:g++],c=t[d!=f&&t[d].f<t[g].f?d++:g++],t[f++]={s:-1,f:l.f+c.f,l,r:c};for(var T=a[0].s,r=1;r<i;++r)a[r].s>T&&(T=a[r].s);var E=new ln(T+1),k=Qs(t[f-1],E,0);if(k>n){var r=0,C=0,y=k-n,h=1<<y;for(a.sort(function(w,I){return E[I.s]-E[w.s]||w.f-I.f});r<i;++r){var v=a[r].s;if(E[v]>n)C+=h-(1<<k-E[v]),E[v]=n;else break}for(C>>=y;C>0;){var S=a[r].s;E[S]<n?C-=1<<n-E[S]++-1:++r}for(;r>=0&&C;--r){var _=a[r].s;E[_]==n&&(--E[_],++C)}k=n}return{t:new je(E),l:k}},Qs=function(e,n,t){return e.s==-1?Math.max(Qs(e.l,n,t+1),Qs(e.r,n,t+1)):n[e.s]=t},Ic=function(e){for(var n=e.length;n&&!e[--n];);for(var t=new ln(++n),r=0,i=e[0],a=1,o=function(l){t[r++]=l},s=1;s<=n;++s)if(e[s]==i&&s!=n)++a;else{if(!i&&a>2){for(;a>138;a-=138)o(32754);a>2&&(o(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(o(i),--a;a>6;a-=6)o(8304);a>2&&(o(a-3<<5|8208),a=0)}for(;a--;)o(i);a=1,i=e[s]}return{c:t.subarray(0,r),n}},Fr=function(e,n){for(var t=0,r=0;r<n.length;++r)t+=e[r]*n[r];return t},Eh=function(e,n,t){var r=t.length,i=yh(n+2);e[i]=r,e[i+1]=r>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var a=0;a<r;++a)e[i+a+4]=t[a];return(i+4+r)*8},Lc=function(e,n,t,r,i,a,o,s,l,c,d){Gn(n,d++,t),++i[256];for(var f=Wo(i,15),g=f.t,T=f.l,E=Wo(a,15),k=E.t,C=E.l,y=Ic(g),h=y.c,v=y.n,S=Ic(k),_=S.c,A=S.n,w=new ln(19),I=0;I<h.length;++I)++w[h[I]&31];for(var I=0;I<_.length;++I)++w[_[I]&31];for(var V=Wo(w,7),N=V.t,X=V.l,W=19;W>4&&!N[bc[W-1]];--W);var F=c+5<<3,z=Fr(i,$t)+Fr(a,Fa)+o,O=Fr(i,g)+Fr(a,k)+o+14+3*W+Fr(w,N)+2*w[16]+3*w[17]+7*w[18];if(l>=0&&F<=z&&F<=O)return Eh(n,d,e.subarray(l,l+c));var j,U,x,p;if(Gn(n,d,1+(O<z)),d+=2,O<z){j=ii(g,T,0),U=g,x=ii(k,C,0),p=k;var L=ii(N,X,0);Gn(n,d,v-257),Gn(n,d+5,A-1),Gn(n,d+10,W-4),d+=14;for(var I=0;I<W;++I)Gn(n,d+3*I,N[bc[I]]);d+=3*W;for(var R=[h,_],P=0;P<2;++P)for(var B=R[P],I=0;I<B.length;++I){var H=B[I]&31;Gn(n,d,L[H]),d+=N[H],H>15&&(Gn(n,d,B[I]>>5&127),d+=B[I]>>12)}}else j=vv,U=$t,x=yv,p=Fa;for(var I=0;I<s;++I){var K=r[I];if(K>255){var H=K>>18&31;zr(n,d,j[H+257]),d+=U[H+257],H>7&&(Gn(n,d,K>>23&31),d+=Xl[H]);var ne=K&31;zr(n,d,x[ne]),d+=p[ne],ne>3&&(zr(n,d,K>>5&8191),d+=Zl[ne])}else zr(n,d,j[K]),d+=U[K]}return zr(n,d,j[256]),d+U[256]},Ev=new Ql([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),_v=new je(0),kv=function(e,n,t,r,i,a){var o=a.z==null?e.length:a.z,s=new je(r+o+5*(1+Math.ceil(o/7e3))+i),l=s.subarray(r,s.length-i),c=a.l,d=(a.r||0)&7,f=a.w||0;if(n){d&&(l[0]=a.r>>3);for(var g=Ev[n-1],T=g>>13,E=g&8191,k=(1<<t)-1,C=a.p||new ln(32768),y=a.h||new ln(k+1),h=Math.ceil(t/3),v=2*h,S=function(ee){return(e[ee]^e[ee+1]<<h^e[ee+2]<<v)&k},_=new Ql(25e3),A=new ln(288),w=new ln(32),I=0,V=0,N=a.i||0,X=0,W=f;N+2<o;++N){var F=S(N),z=N&32767,O=y[F];if(C[z]=O,y[F]=z,f<=N){var j=o-N;if((I>7e3||X>24576)&&(j>423||!c)){d=Lc(e,l,0,_,A,w,V,X,W,N-W,d),X=I=V=0,W=N;for(var U=0;U<286;++U)A[U]=0;for(var U=0;U<30;++U)w[U]=0}var x=2,p=0,L=E,R=z-O&32767;if(j>2&&F==S(N-R))for(var P=Math.min(T,j)-1,B=Math.min(32767,N),H=Math.min(258,j);R<=B&&--L&&z!=O;){if(e[N+x]==e[N+x-R]){for(var K=0;K<H&&e[N+K]==e[N+K-R];++K);if(K>x){if(x=K,p=R,K>P)break;for(var ne=Math.min(R,K-2),Le=0,U=0;U<ne;++U){var de=N-R+U&32767,Mn=C[de],nn=de-Mn&32767;nn>Le&&(Le=nn,O=de)}}}z=O,O=C[z],R+=z-O&32767}if(p){_[X++]=268435456|Ks[x]<<18|Dc[p];var le=Ks[x]&31,On=Dc[p]&31;V+=Xl[le]+Zl[On],++A[257+le],++w[On],f=N+x,++I}else _[X++]=e[N],++A[e[N]]}}for(N=Math.max(N,f);N<o;++N)_[X++]=e[N],++A[e[N]];d=Lc(e,l,c,_,A,w,V,X,W,N-W,d),c||(a.r=d&7|l[d/8|0]<<3,d-=7,a.h=y,a.p=C,a.i=N)}else{for(var Q=Math.max(o,f+c),N=f;N<Q;N+=65535){var Z=N+65535;Z>=o&&(l[d/8|0]=c,Z=o),d=Eh(l,d+1,e.subarray(N,Z))}a.i=o}return Th(s,0,r+yh(d)+i)},xv=function(){for(var e=new Int32Array(256),n=0;n<256;++n){for(var t=n,r=9;--r;)t=(t&1&&-306674912)^t>>>1;e[n]=t}return e}(),Sv=function(){var e=-1;return{p:function(n){for(var t=e,r=0;r<n.length;++r)t=xv[t&255^n[r]]^t>>>8;e=t},d:function(){return~e}}},wv=function(e,n,t,r,i){if(!i&&(i={l:1},n.dictionary)){var a=n.dictionary.subarray(-32768),o=new je(a.length+e.length);o.set(a),o.set(e,a.length),e=o,i.w=a.length}return kv(e,n.level==null?6:n.level,n.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+n.mem,t,r,i)},ql=function(e,n){var t={};for(var r in e)t[r]=e[r];for(var r in n)t[r]=n[r];return t},be=function(e,n,t){for(;t;++n)e[n]=t,t>>>=8},lt=function(e,n,t){for(;t;++n)t-=e[n]=t%256,t/=256};function Av(e,n){return wv(e,n||{},0,0)}var _h=function(e,n,t,r){for(var i in e){var a=e[i],o=n+i,s=r;Array.isArray(a)&&(s=ql(r,a[1]),a=a[0]),ArrayBuffer.isView(a)?t[o]=[a,s]:(t[o+="/"]=[new je(0),s],_h(a,o,t,r))}},Cc=typeof TextEncoder<"u"&&new TextEncoder,bv=typeof TextDecoder<"u"&&new TextDecoder,Dv=0;try{bv.decode(_v,{stream:!0}),Dv=1}catch{}function Ga(e,n){if(n){for(var t=new je(e.length),r=0;r<e.length;++r)t[r]=e.charCodeAt(r);return t}if(Cc)return Cc.encode(e);for(var i=e.length,a=new je(e.length+(e.length>>1)),o=0,s=function(d){a[o++]=d},r=0;r<i;++r){if(o+5>a.length){var l=new je(o+8+(i-r<<1));l.set(a),a=l}var c=e.charCodeAt(r);c<128||n?s(c):c<2048?(s(192|c>>6),s(128|c&63)):c>55295&&c<57344?(c=65536+((c&1023)<<10)|e.charCodeAt(++r)&1023,s(240|c>>18),s(128|c>>12&63),s(128|c>>6&63),s(128|c&63)):(s(224|c>>12),s(128|c>>6&63),s(128|c&63))}return Th(a,0,o)}var kh=function(e){var n=0;if(e)for(var t in e){var r=e[t].length;n+=r+4}return n>65535&&xr(9),n},Xs=function(e,n,t){return Math.max(e,n,t)>4294967295?t<0?20:28:0},Rc=function(e,n,t,r,i,a,o,s){var l=r.length,c=s&&s.length,d=t.extra,f=t.size;d&&d[1]&&xr(9),be(e,n,o>=0?33639248:67324752),n+=4,o>=0&&(e[n++]=20,e[n++]=t.os),e[n]=20,n+=2,e[n++]=t.flag<<1|(a<0&&8),e[n++]=i&&8,e[n++]=t.compression,e[n++]=t.compression>>8;var g=new Date(t.mtime==null?Date.now():t.mtime),T=g.getFullYear()-1980;if((T<0||T>119)&&xr(10),be(e,n,T<<25|g.getMonth()+1<<21|g.getDate()<<16|g.getHours()<<11|g.getMinutes()<<5|g.getSeconds()>>1),n+=4,a>=0){var E=Xs(f,a,o);if(E){var k=new je(E-4);d=ql(d||{},{1:k}),lt(k,0,f),lt(k,8,a),o>=0&&(lt(k,16,o),o=4294967295),f=a=4294967295}be(e,n,t.crc),be(e,n+4,a),be(e,n+8,f)}be(e,n+12,l),be(e,n+14,kh(d)),n+=16,o>=0&&(be(e,n,c),be(e,n+6,t.attrs),be(e,n+10,o),n+=14),e.set(r,n),n+=l;for(var C in d){var y=d[C],h=y.length;be(e,n,+C),be(e,n+2,h),e.set(y,n+4),n+=4+h}return c&&(e.set(s,n),n+=c),n},Iv=function(e,n){return e>65535||n>4294967295?98:22},Lv=function(e,n,t,r,i,a){(r>65535||a>4294967295)&&(be(e,n,101075792),e[n+4]=44,e[n+12]=e[n+14]=45,lt(e,n+24,r),lt(e,n+32,r),lt(e,n+40,i),lt(e,n+48,a),be(e,n+56,117853008),lt(e,n+64,n+t),e[n+72]=1,r=65535,i=a=4294967295,n+=76),be(e,n,101010256),be(e,n+8,r),be(e,n+10,r),be(e,n+12,i),be(e,n+16,a)};function Cv(e,n){n||(n={});var t=Object.create(null),r=[];_h(e,"",t,n);var i=0,a=0;for(var o in t){var s=t[o],l=s[0],c=s[1],d=c.level==0?0:8,f=Ga(o),g=f.length,T=c.comment,E=T&&Ga(T),k=E?E.length:0,C=kh(c.extra);g>65535&&xr(11),k>65535&&xr(15);var y=d?Av(l,c):l,h=y.length,v=Sv();v.p(l),r.push(ql(c,{size:l.length,crc:v.d(),c:y,f,m:E,u:g!=o.length||E&&T.length!=k,o:i,compression:d}));var S=30+g+C+Xs(l.length,h,-1)+h;a+=S+46+g+C+Xs(l.length,h,i)+k,i+=S}for(var _=new je(a+Iv(r.length,i)),A=i,w=a-i,I=0;I<r.length;++I){var f=r[I];_.set(f.c,Rc(_,f.o,f,f.f,f.u,f.c.length,-1)),i=Rc(_,i,f,f.f,f.u,f.c.length,f.o,f.m)}return Lv(_,i,0,r.length,w,A),_}const Rv=e=>{const n=new Set;return e.map(t=>{const r=[...t.name].map(a=>{const o=a.codePointAt(0)??0;return/[<>:"/\\|?*]/u.test(a)||o<32?"_":a}).join("").replace(/[. ]+$/u,"")||"Untitled";let i=`${r}.lua`;for(let a=2;n.has(i.toLowerCase());a++)i=`${r} (${a}).lua`;return n.add(i.toLowerCase()),{name:i,source:t.source}})},Nv=e=>{if(!e.length)return;const n=e.length===1,t=new Date,r=[t.getFullYear()%100,t.getMonth()+1,t.getDate(),t.getHours(),t.getMinutes()].map(l=>String(l).padStart(2,"0")).join(""),i=n?e[0].name:`vJass2Lua-${r}.zip`,a=n?Ga(e[0].source):Cv(Object.fromEntries(e.map(l=>[l.name,Ga(l.source)]))),o=URL.createObjectURL(new Blob([new Uint8Array(a).buffer],{type:n?"text/plain;charset=utf-8":"application/zip"})),s=document.createElement("a");s.href=o,s.download=i,s.click(),window.setTimeout(()=>URL.revokeObjectURL(o),1e3)};function xh({tabs:e,onClose:n}){const t=$.useRef(null),r=$.useRef(null),[i,a]=$.useState("");$.useEffect(()=>{var d;const l=t.current;if(!l)return;l.open||l.showModal(),(d=r.current)==null||d.focus();const c=f=>{f.key!=="Escape"||!l.open||(f.preventDefault(),f.stopPropagation(),l.close())};return window.addEventListener("keydown",c,!0),()=>window.removeEventListener("keydown",c,!0)},[]);const o=Rv(e),s=async(l,c)=>{try{await navigator.clipboard.writeText(c),a(`Copied ${l} to clipboard.`)}catch{a(`Could not copy ${l}. Clipboard access was denied.`)}};return b.jsxs("dialog",{ref:t,className:"export-dialog","aria-labelledby":"export-title",onClose:n,onCancel:l=>{l.preventDefault(),l.currentTarget.close()},children:[b.jsxs("header",{children:[b.jsx("h2",{id:"export-title",ref:r,tabIndex:-1,children:"Share Lua"}),b.jsx("button",{className:"export-close",type:"button","aria-label":"Close share dialog",onClick:()=>{var l;return(l=t.current)==null?void 0:l.close()},children:b.jsx("span",{className:"export-close-icon","aria-hidden":"true"})})]}),b.jsx("ul",{children:o.map(({name:l,source:c})=>b.jsxs("li",{children:[b.jsx("span",{className:"export-filename",children:l}),b.jsxs("button",{type:"button",className:"export-copy","aria-label":`Copy ${l} to clipboard`,onClick:()=>void s(l,c),children:[b.jsx("span",{className:"export-copy-icon","aria-hidden":"true"}),"Copy"]})]},l))}),b.jsx("footer",{children:b.jsxs("button",{className:"export-download",type:"button",onClick:()=>Nv(o),children:[b.jsx("span",{className:"export-download-icon","aria-hidden":"true",children:"↓"}),o.length===1?"Download Lua file":"Download all as ZIP"]})}),b.jsx("p",{role:"status",children:i})]})}const Kt=e=>e.name+(e.language==="lua"?".lua":".j");function Pv({tab:e,onSave:n,onClose:t}){const r=$.useRef(null),i=$.useRef(null),[a,o]=$.useState(e.name),s=a.trim().replace(/\.j$/iu,""),l=!!s&&!/[<>:"/\\|?*]/u.test(s)&&![...s].some(c=>(c.codePointAt(0)??0)<32)&&!/[. ]$/u.test(s);return $.useEffect(()=>{var c,d,f;(c=r.current)!=null&&c.open||(d=r.current)==null||d.showModal(),(f=i.current)==null||f.select()},[]),b.jsx("dialog",{ref:r,className:"export-dialog rename-tab-dialog","aria-labelledby":"rename-tab-title",onClose:t,children:b.jsxs("form",{onSubmit:c=>{var d;c.preventDefault(),l&&((d=r.current)==null||d.close(),n(s))},children:[b.jsx("h2",{id:"rename-tab-title",children:"Rename vJASS file"}),b.jsx("label",{htmlFor:"rename-tab-input",children:"File name"}),b.jsxs("div",{className:"rename-tab-field",children:[b.jsx("input",{ref:i,id:"rename-tab-input",value:a,"aria-describedby":"rename-tab-suffix",onChange:c=>o(c.target.value)}),b.jsx("span",{id:"rename-tab-suffix",children:".j"})]}),!l&&b.jsx("p",{children:"Enter a valid filename."}),b.jsxs("footer",{children:[b.jsx("button",{type:"button",onClick:()=>{var c;return(c=r.current)==null?void 0:c.close()},children:"Cancel"}),b.jsx("button",{type:"submit",className:"export-download",disabled:!l,children:"Rename"})]})]})})}function Mv({language:e}){const n=$.useContext(wt),t=$.useRef(null),r=$.useRef(null),[i,a]=$.useState(),[o,s]=$.useState(),[l,c]=$.useState();$.useEffect(()=>{var w,I;const v=(I=(w=t.current)==null?void 0:w.querySelector('[aria-selected="true"]'))==null?void 0:I.parentElement,S=v==null?void 0:v.parentElement;if(!v||!S)return;const _=S.getBoundingClientRect(),A=v.getBoundingClientRect();A.left<_.left?S.scrollLeft+=A.left-_.left:A.right>_.right&&(S.scrollLeft+=A.right-_.right)},[n.activeTabId]),$.useLayoutEffect(()=>{var A;const v=r.current;if(!i||!v)return;const{width:S,height:_}=v.getBoundingClientRect();v.style.left=Math.max(8,Math.min(i.x,window.innerWidth-S-8))+"px",v.style.top=Math.max(8,Math.min(i.y,window.innerHeight-_-8))+"px",(A=v.querySelector("button"))==null||A.focus()},[i]),$.useEffect(()=>{if(!i)return;const v=S=>{var _;(_=r.current)!=null&&_.contains(S.target)||a(void 0)};return window.addEventListener("pointerdown",v,!0),()=>window.removeEventListener("pointerdown",v,!0)},[i]);const d=(v,S,_,A)=>{const w=S.getBoundingClientRect();a({language:v,trigger:S,tab:_,x:(A==null?void 0:A.x)??w.left,y:(A==null?void 0:A.y)??w.bottom})},f=()=>{a(void 0),i==null||i.trigger.focus()},g=async v=>{f();try{await navigator.clipboard.writeText(v.source),n.setStatus({kind:"success",message:"Copied "+Kt(v)+" to clipboard."})}catch{n.setStatus({kind:"error",message:"Clipboard access was denied."})}},T=n.tabs.filter(v=>v.language===e),E=i==null?void 0:i.tab,k=o,C=k==null?void 0:k.tab,y=e==="jass"?"vJASS":"Lua",h=e==="jass"?n.activeTabId:n.activeLuaTabId;return b.jsxs("div",{className:"editor-tab-groups",ref:t,children:[b.jsxs("section",{className:"editor-tab-group","aria-label":y,onContextMenu:v=>{v.preventDefault();const S=v.currentTarget.querySelector(".editor-tab-group-label");S&&d(e,S,void 0,{x:v.clientX,y:v.clientY})},children:[b.jsx("button",{type:"button",className:"editor-tab-group-label","aria-label":y+" menu","aria-haspopup":"menu",onClick:v=>d(e,v.currentTarget),children:y}),b.jsx("div",{className:"editor-tabs",role:"tablist","aria-label":y,children:T.map(v=>{const S=v.id===h;return b.jsxs("div",{className:"editor-tab"+(S?" active":""),onContextMenu:_=>{_.preventDefault(),_.stopPropagation();const A=_.currentTarget.querySelector('[role="tab"]');A&&d(e,A,v,{x:_.clientX,y:_.clientY})},children:[b.jsx("button",{type:"button",role:"tab","aria-selected":S,"aria-haspopup":"menu",title:Kt(v)+" · right-click for file actions",onClick:_=>S?d(e,_.currentTarget,v):n.activateTab(v.id),onKeyDown:_=>{_.key!=="ContextMenu"&&!(_.shiftKey&&_.key==="F10")||(_.preventDefault(),d(e,_.currentTarget,v))},children:Kt(v)}),b.jsx("button",{type:"button",className:"editor-tab-close","aria-label":"Close "+Kt(v),onClick:()=>n.closeTab(v.id),children:"x"})]},v.id)})}),e==="jass"&&b.jsx("button",{type:"button",className:"editor-tab-add",onClick:n.addTab,"aria-label":"Add source tab",title:"Add source tab",children:"+"})]}),i&&Wl.createPortal(b.jsxs("div",{ref:r,className:"editor-tab-menu",role:"menu","aria-label":i.tab?Kt(i.tab)+" actions":i.language+" group actions",onKeyDown:v=>{var w;if(v.key==="Escape"){v.preventDefault(),f();return}if(v.key==="Tab"){f();return}if(!["ArrowDown","ArrowUp","Home","End"].includes(v.key))return;v.preventDefault();const S=[...v.currentTarget.querySelectorAll("button")],_=S.indexOf(document.activeElement),A=v.key==="Home"?0:v.key==="End"?S.length-1:(_+(v.key==="ArrowDown"?1:-1)+S.length)%S.length;(w=S[A])==null||w.focus()},children:[i.tab&&i.language==="jass"&&b.jsx("button",{type:"button",role:"menuitem",onClick:()=>{s(i),a(void 0)},children:"Rename file…"}),i.language==="lua"&&b.jsxs(b.Fragment,{children:[E&&b.jsxs("button",{type:"button",role:"menuitem",onClick:()=>void g(E),children:["Copy ",Kt(E)," to clipboard"]}),b.jsx("button",{type:"button",role:"menuitem",onClick:()=>{c(i),a(void 0)},children:"Share Lua…"})]}),E&&b.jsx("button",{type:"button",role:"menuitem",onClick:()=>{a(void 0),n.closeTab(E.id)},children:"Close tab"}),b.jsx("button",{type:"button",role:"menuitem",onClick:()=>{a(void 0),n.closeTabGroup(i.language)},children:"Close all tabs in group"})]}),document.body),C&&k&&b.jsx(Pv,{tab:C,onSave:v=>{n.renameTab(C.id,v),s(void 0),k.trigger.focus()},onClose:()=>{s(void 0),k.trigger.focus()}}),l&&b.jsx(xh,{tabs:T,onClose:()=>{c(void 0),l.trigger.focus()}})]})}function Ov(e,n,t){return n in e?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,e}function Nc(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);n&&(r=r.filter(function(i){return Object.getOwnPropertyDescriptor(e,i).enumerable})),t.push.apply(t,r)}return t}function Pc(e){for(var n=1;n<arguments.length;n++){var t=arguments[n]!=null?arguments[n]:{};n%2?Nc(Object(t),!0).forEach(function(r){Ov(e,r,t[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):Nc(Object(t)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(t,r))})}return e}function jv(e,n){if(e==null)return{};var t={},r=Object.keys(e),i,a;for(a=0;a<r.length;a++)i=r[a],!(n.indexOf(i)>=0)&&(t[i]=e[i]);return t}function Uv(e,n){if(e==null)return{};var t=jv(e,n),r,i;if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);for(i=0;i<a.length;i++)r=a[i],!(n.indexOf(r)>=0)&&Object.prototype.propertyIsEnumerable.call(e,r)&&(t[r]=e[r])}return t}function zv(e,n){return Fv(e)||Gv(e,n)||$v(e,n)||Hv()}function Fv(e){if(Array.isArray(e))return e}function Gv(e,n){if(!(typeof Symbol>"u"||!(Symbol.iterator in Object(e)))){var t=[],r=!0,i=!1,a=void 0;try{for(var o=e[Symbol.iterator](),s;!(r=(s=o.next()).done)&&(t.push(s.value),!(n&&t.length===n));r=!0);}catch(l){i=!0,a=l}finally{try{!r&&o.return!=null&&o.return()}finally{if(i)throw a}}return t}}function $v(e,n){if(e){if(typeof e=="string")return Mc(e,n);var t=Object.prototype.toString.call(e).slice(8,-1);if(t==="Object"&&e.constructor&&(t=e.constructor.name),t==="Map"||t==="Set")return Array.from(e);if(t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t))return Mc(e,n)}}function Mc(e,n){(n==null||n>e.length)&&(n=e.length);for(var t=0,r=new Array(n);t<n;t++)r[t]=e[t];return r}function Hv(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Bv(e,n,t){return n in e?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,e}function Oc(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);n&&(r=r.filter(function(i){return Object.getOwnPropertyDescriptor(e,i).enumerable})),t.push.apply(t,r)}return t}function jc(e){for(var n=1;n<arguments.length;n++){var t=arguments[n]!=null?arguments[n]:{};n%2?Oc(Object(t),!0).forEach(function(r){Bv(e,r,t[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):Oc(Object(t)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(t,r))})}return e}function Vv(){for(var e=arguments.length,n=new Array(e),t=0;t<e;t++)n[t]=arguments[t];return function(r){return n.reduceRight(function(i,a){return a(i)},r)}}function Wr(e){return function n(){for(var t=this,r=arguments.length,i=new Array(r),a=0;a<r;a++)i[a]=arguments[a];return i.length>=e.length?e.apply(this,i):function(){for(var o=arguments.length,s=new Array(o),l=0;l<o;l++)s[l]=arguments[l];return n.apply(t,[].concat(i,s))}}}function $a(e){return{}.toString.call(e).includes("Object")}function Wv(e){return!Object.keys(e).length}function xi(e){return typeof e=="function"}function Yv(e,n){return Object.prototype.hasOwnProperty.call(e,n)}function Kv(e,n){return $a(n)||Tt("changeType"),Object.keys(n).some(function(t){return!Yv(e,t)})&&Tt("changeField"),n}function Jv(e){xi(e)||Tt("selectorType")}function Qv(e){xi(e)||$a(e)||Tt("handlerType"),$a(e)&&Object.values(e).some(function(n){return!xi(n)})&&Tt("handlersType")}function Xv(e){e||Tt("initialIsRequired"),$a(e)||Tt("initialType"),Wv(e)&&Tt("initialContent")}function Zv(e,n){throw new Error(e[n]||e.default)}var qv={initialIsRequired:"initial state is required",initialType:"initial state should be an object",initialContent:"initial state shouldn't be an empty object",handlerType:"handler should be an object or a function",handlersType:"all handlers should be a functions",selectorType:"selector should be a function",changeType:"provided value of changes should be an object",changeField:'it seams you want to change a field in the state which is not specified in the "initial" state',default:"an unknown error accured in `state-local` package"},Tt=Wr(Zv)(qv),Xi={changes:Kv,selector:Jv,handler:Qv,initial:Xv};function ey(e){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};Xi.initial(e),Xi.handler(n);var t={current:e},r=Wr(ry)(t,n),i=Wr(ty)(t),a=Wr(Xi.changes)(e),o=Wr(ny)(t);function s(){var c=arguments.length>0&&arguments[0]!==void 0?arguments[0]:function(d){return d};return Xi.selector(c),c(t.current)}function l(c){Vv(r,i,a,o)(c)}return[s,l]}function ny(e,n){return xi(n)?n(e.current):n}function ty(e,n){return e.current=jc(jc({},e.current),n),n}function ry(e,n,t){return xi(n)?n(e.current):Object.keys(t).forEach(function(r){var i;return(i=n[r])===null||i===void 0?void 0:i.call(n,e.current[r])}),t}var iy={create:ey},ay={paths:{vs:"https://cdn.jsdelivr.net/npm/monaco-editor@0.36.1/min/vs"}};function oy(e){return function n(){for(var t=this,r=arguments.length,i=new Array(r),a=0;a<r;a++)i[a]=arguments[a];return i.length>=e.length?e.apply(this,i):function(){for(var o=arguments.length,s=new Array(o),l=0;l<o;l++)s[l]=arguments[l];return n.apply(t,[].concat(i,s))}}}function sy(e){return{}.toString.call(e).includes("Object")}function ly(e){return e||Uc("configIsRequired"),sy(e)||Uc("configType"),e.urls?(uy(),{paths:{vs:e.urls.monacoBase}}):e}function uy(){console.warn(Sh.deprecation)}function cy(e,n){throw new Error(e[n]||e.default)}var Sh={configIsRequired:"the configuration object is required",configType:"the configuration object should be an object",default:"an unknown error accured in `@monaco-editor/loader` package",deprecation:`Deprecation warning!
    You are using deprecated way of configuration.

    Instead of using
      monaco.config({ urls: { monacoBase: '...' } })
    use
      monaco.config({ paths: { vs: '...' } })

    For more please check the link https://github.com/suren-atoyan/monaco-loader#config
  `},Uc=oy(cy)(Sh),dy={config:ly},fy=function(){for(var n=arguments.length,t=new Array(n),r=0;r<n;r++)t[r]=arguments[r];return function(i){return t.reduceRight(function(a,o){return o(a)},i)}};function wh(e,n){return Object.keys(n).forEach(function(t){n[t]instanceof Object&&e[t]&&Object.assign(n[t],wh(e[t],n[t]))}),Pc(Pc({},e),n)}var hy={type:"cancelation",msg:"operation is manually canceled"};function Yo(e){var n=!1,t=new Promise(function(r,i){e.then(function(a){return n?i(hy):r(a)}),e.catch(i)});return t.cancel=function(){return n=!0},t}var gy=iy.create({config:ay,isInitialized:!1,resolve:null,reject:null,monaco:null}),Ah=zv(gy,2),Ii=Ah[0],oo=Ah[1];function py(e){var n=dy.config(e),t=n.monaco,r=Uv(n,["monaco"]);oo(function(i){return{config:wh(i.config,r),monaco:t}})}function my(){var e=Ii(function(n){var t=n.monaco,r=n.isInitialized,i=n.resolve;return{monaco:t,isInitialized:r,resolve:i}});if(!e.isInitialized){if(oo({isInitialized:!0}),e.monaco)return e.resolve(e.monaco),Yo(Ko);if(window.monaco&&window.monaco.editor)return bh(window.monaco),e.resolve(window.monaco),Yo(Ko);fy(vy,Ty)(Ey)}return Yo(Ko)}function vy(e){return document.body.appendChild(e)}function yy(e){var n=document.createElement("script");return e&&(n.src=e),n}function Ty(e){var n=Ii(function(r){var i=r.config,a=r.reject;return{config:i,reject:a}}),t=yy("".concat(n.config.paths.vs,"/loader.js"));return t.onload=function(){return e()},t.onerror=n.reject,t}function Ey(){var e=Ii(function(t){var r=t.config,i=t.resolve,a=t.reject;return{config:r,resolve:i,reject:a}}),n=window.require;n.config(e.config),n(["vs/editor/editor.main"],function(t){bh(t),e.resolve(t)},function(t){e.reject(t)})}function bh(e){Ii().monaco||oo({monaco:e})}function _y(){return Ii(function(e){var n=e.monaco;return n})}var Ko=new Promise(function(e,n){return oo({resolve:e,reject:n})}),Dh={config:py,init:my,__getMonacoInstance:_y},ky={wrapper:{display:"flex",position:"relative",textAlign:"initial"},fullWidth:{width:"100%"},hide:{display:"none"}},Jo=ky,xy={container:{display:"flex",height:"100%",width:"100%",justifyContent:"center",alignItems:"center"}},Sy=xy;function wy({children:e}){return Wn.createElement("div",{style:Sy.container},e)}var Ay=wy,by=Ay;function Dy({width:e,height:n,isEditorReady:t,loading:r,_ref:i,className:a,wrapperProps:o}){return Wn.createElement("section",{style:{...Jo.wrapper,width:e,height:n},...o},!t&&Wn.createElement(by,null,r),Wn.createElement("div",{ref:i,style:{...Jo.fullWidth,...!t&&Jo.hide},className:a}))}var Iy=Dy,Ih=$.memo(Iy);function Ly(e){$.useEffect(e,[])}var Lh=Ly;function Cy(e,n,t=!0){let r=$.useRef(!0);$.useEffect(r.current||!t?()=>{r.current=!1}:e,n)}var on=Cy;function ai(){}function lr(e,n,t,r){return Ry(e,r)||Ny(e,n,t,r)}function Ry(e,n){return e.editor.getModel(Ch(e,n))}function Ny(e,n,t,r){return e.editor.createModel(n,t,r?Ch(e,r):void 0)}function Ch(e,n){return e.Uri.parse(n)}function Py({original:e,modified:n,language:t,originalLanguage:r,modifiedLanguage:i,originalModelPath:a,modifiedModelPath:o,keepCurrentOriginalModel:s=!1,keepCurrentModifiedModel:l=!1,theme:c="light",loading:d="Loading...",options:f={},height:g="100%",width:T="100%",className:E,wrapperProps:k={},beforeMount:C=ai,onMount:y=ai}){let[h,v]=$.useState(!1),[S,_]=$.useState(!0),A=$.useRef(null),w=$.useRef(null),I=$.useRef(null),V=$.useRef(y),N=$.useRef(C),X=$.useRef(!1);Lh(()=>{let O=Dh.init();return O.then(j=>(w.current=j)&&_(!1)).catch(j=>(j==null?void 0:j.type)!=="cancelation"&&console.error("Monaco initialization: error:",j)),()=>A.current?z():O.cancel()}),on(()=>{let O=A.current.getModifiedEditor();O.getOption(w.current.editor.EditorOption.readOnly)?O.setValue(n||""):n!==O.getValue()&&(O.executeEdits("",[{range:O.getModel().getFullModelRange(),text:n||"",forceMoveMarkers:!0}]),O.pushUndoStop())},[n],h),on(()=>{var O,j;(j=(O=A.current)==null?void 0:O.getModel())==null||j.original.setValue(e||"")},[e],h),on(()=>{let{original:O,modified:j}=A.current.getModel();w.current.editor.setModelLanguage(O,r||t||"text"),w.current.editor.setModelLanguage(j,i||t||"text")},[t,r,i],h),on(()=>{var O;(O=w.current)==null||O.editor.setTheme(c)},[c],h),on(()=>{var O;(O=A.current)==null||O.updateOptions(f)},[f],h);let W=$.useCallback(()=>{var U;if(!w.current)return;N.current(w.current);let O=lr(w.current,e||"",r||t||"text",a||""),j=lr(w.current,n||"",i||t||"text",o||"");(U=A.current)==null||U.setModel({original:O,modified:j})},[t,n,i,e,r,a,o]),F=$.useCallback(()=>{var O;!X.current&&I.current&&(A.current=w.current.editor.createDiffEditor(I.current,{automaticLayout:!0,...f}),W(),(O=w.current)==null||O.editor.setTheme(c),v(!0),X.current=!0)},[f,c,W]);$.useEffect(()=>{h&&V.current(A.current,w.current)},[h]),$.useEffect(()=>{!S&&!h&&F()},[S,h,F]),on(()=>{if(A.current&&w.current){let O=A.current.getOriginalEditor(),j=lr(w.current,e||"",r||t||"text",a||"");j!==O.getModel()&&O.setModel(j)}},[a],h),on(()=>{if(A.current&&w.current){let O=A.current.getModifiedEditor(),j=lr(w.current,n||"",i||t||"text",o||"");j!==O.getModel()&&O.setModel(j)}},[o],h);function z(){var j,U,x,p;let O=(j=A.current)==null?void 0:j.getModel();s||((U=O==null?void 0:O.original)==null||U.dispose()),l||((x=O==null?void 0:O.modified)==null||x.dispose()),(p=A.current)==null||p.dispose()}return Wn.createElement(Ih,{width:T,height:g,isEditorReady:h,loading:d,_ref:I,className:E,wrapperProps:k})}var My=Py;$.memo(My);function Oy(e){let n=$.useRef();return $.useEffect(()=>{n.current=e},[e]),n.current}var jy=Oy,Zi=new Map;function Uy({defaultValue:e,defaultLanguage:n,defaultPath:t,value:r,language:i,path:a,theme:o="light",line:s,loading:l="Loading...",options:c={},overrideServices:d={},saveViewState:f=!0,keepCurrentModel:g=!1,width:T="100%",height:E="100%",className:k,wrapperProps:C={},beforeMount:y=ai,onMount:h=ai,onChange:v,onValidate:S=ai}){let[_,A]=$.useState(!1),[w,I]=$.useState(!0),V=$.useRef(null),N=$.useRef(null),X=$.useRef(null),W=$.useRef(h),F=$.useRef(y),z=$.useRef(),O=$.useRef(r),j=jy(a),U=$.useRef(!1),x=$.useRef(!1);Lh(()=>{let R=Dh.init();return R.then(P=>(V.current=P)&&I(!1)).catch(P=>(P==null?void 0:P.type)!=="cancelation"&&console.error("Monaco initialization: error:",P)),()=>N.current?L():R.cancel()}),on(()=>{var P,B,H,K;let R=lr(V.current,e||r||"",n||i||"",a||t||"");R!==((P=N.current)==null?void 0:P.getModel())&&(f&&Zi.set(j,(B=N.current)==null?void 0:B.saveViewState()),(H=N.current)==null||H.setModel(R),f&&((K=N.current)==null||K.restoreViewState(Zi.get(a))))},[a],_),on(()=>{var R;(R=N.current)==null||R.updateOptions(c)},[c],_),on(()=>{!N.current||r===void 0||(N.current.getOption(V.current.editor.EditorOption.readOnly)?N.current.setValue(r):r!==N.current.getValue()&&(x.current=!0,N.current.executeEdits("",[{range:N.current.getModel().getFullModelRange(),text:r,forceMoveMarkers:!0}]),N.current.pushUndoStop(),x.current=!1))},[r],_),on(()=>{var P,B;let R=(P=N.current)==null?void 0:P.getModel();R&&i&&((B=V.current)==null||B.editor.setModelLanguage(R,i))},[i],_),on(()=>{var R;s!==void 0&&((R=N.current)==null||R.revealLine(s))},[s],_),on(()=>{var R;(R=V.current)==null||R.editor.setTheme(o)},[o],_);let p=$.useCallback(()=>{var R;if(!(!X.current||!V.current)&&!U.current){F.current(V.current);let P=a||t,B=lr(V.current,r||e||"",n||i||"",P||"");N.current=(R=V.current)==null?void 0:R.editor.create(X.current,{model:B,automaticLayout:!0,...c},d),f&&N.current.restoreViewState(Zi.get(P)),V.current.editor.setTheme(o),A(!0),U.current=!0}},[e,n,t,r,i,a,c,d,f,o]);$.useEffect(()=>{_&&W.current(N.current,V.current)},[_]),$.useEffect(()=>{!w&&!_&&p()},[w,_,p]),O.current=r,$.useEffect(()=>{var R,P;_&&v&&((R=z.current)==null||R.dispose(),z.current=(P=N.current)==null?void 0:P.onDidChangeModelContent(B=>{x.current||v(N.current.getValue(),B)}))},[_,v]),$.useEffect(()=>{if(_){let R=V.current.editor.onDidChangeMarkers(P=>{var H;let B=(H=N.current.getModel())==null?void 0:H.uri;if(B&&P.find(K=>K.path===B.path)){let K=V.current.editor.getModelMarkers({resource:B});S==null||S(K)}});return()=>{R==null||R.dispose()}}return()=>{}},[_,S]);function L(){var R,P;(R=z.current)==null||R.dispose(),g?f&&Zi.set(a,N.current.saveViewState()):(P=N.current.getModel())==null||P.dispose(),N.current.dispose()}return Wn.createElement(Ih,{width:T,height:E,isEditorReady:_,loading:l,_ref:X,className:k,wrapperProps:C})}var zy=Uy,Fy=$.memo(zy),Gy=Fy;let Qo=!1;const $y=e=>{if(Qo||e.languages.getLanguages().some(({id:n})=>n==="jass")){Qo=!0;return}e.languages.register({id:"jass",extensions:[".j",".jass",".vjass"]}),e.languages.setMonarchTokensProvider("jass",{defaultToken:"",tokenPostfix:".jass",keywords:["and","array","call","constant","debug","else","elseif","endfunction","endif","endloop","endmethod","endstruct","endglobals","endlibrary","endscope","extends","function","globals","if","implements","initializer","integer","library","loop","method","module","native","not","nothing","or","private","public","return","scope","set","static","struct","takes","then","type","until","uses","while","returns","local"],operators:["=","==","!=","<",">","<=",">=","+","-","*","/","and","or","not"],tokenizer:{root:[[/\/\/!.*/,"annotation"],[/\/\/.*/,"comment"],[/\/\*/,"comment","@comment"],[/[{}()[\]]/,"@brackets"],[/[;,.]/,"delimiter"],[/[0-9]+(\.[0-9]+)?/,"number"],[/[a-zA-Z_$][\w$]*/,{cases:{"@keywords":"keyword","@default":"identifier"}}],[/[=><!+*/-]/,{cases:{"@operators":"operator","@default":""}}],[/["']([^"'\\]|\\.)*["']/,"string"],[/\s+/,"white"]],comment:[[/[^*/]+/,"comment"],[/\*\//,"comment","@pop"],[new RegExp("[*/]"),"comment"]]}}),e.languages.setLanguageConfiguration("jass",{comments:{lineComment:"//",blockComment:["/*","*/"]},brackets:[["{","}"],["(",")"],["[","]"]],autoClosingPairs:[{open:"(",close:")"},{open:"[",close:"]"},{open:'"',close:'"'}]}),Qo=!0};let Xo=!1;const Hy=e=>{if(Xo||e.languages.getLanguages().some(({id:n})=>n==="lua")){Xo=!0;return}e.languages.register({id:"lua",extensions:[".lua"]}),e.languages.setMonarchTokensProvider("lua",{keywords:["and","break","do","else","elseif","end","false","for","function","goto","if","in","local","nil","not","or","repeat","return","then","true","until","while"],tokenizer:{root:[[/--\[\[/,{token:"comment",next:"@comment"}],[/--.*$/,"comment"],[/[a-zA-Z_][\w]*/,{cases:{"@keywords":"keyword","@default":"identifier"}}],[/\d+(?:\.\d+)?/,"number"],[/[{}()[\]]/,"@brackets"],[/[=<>~]=|\.\.|[+\-*%#^<>=/]/,"operator"],[/[;,.:]/,"delimiter"],[/'([^'\\]|\\.)*'/,"string"],[/"([^"\\]|\\.)*"/,"string"]],comment:[[/\]\]/,{token:"comment",next:"@pop"}],[/./,"comment"]]}}),e.languages.setLanguageConfiguration("lua",{comments:{lineComment:"--",blockComment:["--[[","]]"]},brackets:[["{","}"],["[","]"],["(",")"]],autoClosingPairs:[{open:"(",close:")"},{open:"[",close:"]"},{open:"{",close:"}"},{open:'"',close:'"'},{open:"'",close:"'"}]}),Xo=!0},By=new Set(["library","scope","struct","module","interface","globals","endglobals","native","type","takes","endfunction","endmethod","set","call","endloop","endif"]),Ha=e=>{const n=q(e);if(n.some(({kind:t,text:r})=>t==="comment"&&/^(?:\/\/!|--!)\s*(?:zinc|novjass|textmacro|runtextmacro)\b/u.test(r)))return"jass";try{if(hh.parse(e,{luaVersion:"5.3"}).body.length)return"lua"}catch{}return n.some(({kind:t,text:r})=>t==="word"&&By.has(r))?"jass":"unknown"},eu=(e,n,t)=>{var C,y;const r=e.tabs.find(h=>h.id===e.activeTabId),i=t?new Set:void 0,a=i&&(r!=null&&r.sourceTabId||r!=null&&r.source.trim())?void 0:r,o=[...e.tabs];let s=(a==null?void 0:a.id)??e.activeTabId;if(n!==void 0){const h={...a??e.createTab(n),source:n,name:!i&&(a!=null&&a.customName)?a.name:Ws(n)??(a==null?void 0:a.name)??"Untitled",customName:!i&&(a==null?void 0:a.customName),language:"jass",conversionErrors:void 0};s=h.id,i==null||i.add(h.id);const v=o.findIndex(_=>_.id===h.id);v<0?o.push(h):o[v]=h;const S=[];for(const _ of t??[]){const A=o.find(I=>!I.sourceTabId&&I.source===_),w=A??e.createTab(_);A||S.push(w),o.some(I=>I.sourceTabId===w.id&&I.name===w.name)||i==null||i.add(w.id)}o.splice(o.indexOf(h)+1,0,...S),e.setTabs(o,s)}const c=o.filter(h=>!h.sourceTabId&&h.source.trim()).map(h=>({tab:h,kind:Ha(h.source)})),d=c.find(({tab:h})=>h.id===s);if(n===void 0&&(r!=null&&r.sourceTabId||(d==null?void 0:d.kind)==="lua")){e.setStatus({kind:"info",message:"This tab already contains Lua."});return}const f=c.filter(({tab:h})=>!i||i.has(h.id)),g=f.filter(({kind:h})=>h!=="lua").map(({tab:h})=>h),T=c.filter(({tab:h,kind:v})=>v==="jass"&&i&&!i.has(h.id)).map(({tab:h})=>h.source);if(!g.length){e.setStatus({kind:"error",message:"Paste or enter vJASS code first."});return}const{missingRequired:E,skippedOptional:k}=Om(g.map(h=>h.source),T);if(E.length){e.setMissingDependencies(E),e.setStatus({kind:"error",message:`Missing required libraries: ${E.join(", ")}.`});return}try{const h=f.filter(({kind:F})=>F==="jass").map(({tab:F})=>F),v=dv(h.map(F=>F.source),e,T),S=new Map(h.map((F,z)=>[F.id,v[z]]));for(const{tab:F,kind:z}of f)z==="unknown"&&S.set(F.id,{code:F.source,processor:"unsupported",fatalDiagnostics:["No recognizable vJASS or Zinc syntax."]});const _=g.filter(F=>{var z,O;return(O=(z=S.get(F.id))==null?void 0:z.fatalDiagnostics)==null?void 0:O.length});if(_.length){e.setTabs(o.map(z=>{var O;return{...z,conversionErrors:(O=S.get(z.id))==null?void 0:O.fatalDiagnostics}}),s);const F=(C=S.get(s))==null?void 0:C.fatalDiagnostics;e.setStatus({kind:"error",message:F!=null&&F.length?F.join(`
`):"Conversion stopped. See diagnostics in "+_.map(z=>z.name).join(", ")+".",lines:Ys(F??[])});return}const A=g.map(F=>F.name),w=A.length>1?`${A.slice(0,-1).join(", ")} and ${A.at(-1)}`:A[0],I=A.length===1&&/^Untitled \d+$/.test(w)?"Converted to Lua.":`Converted ${w} to Lua.`,V=new Map(h.map(F=>{const z=o.find(j=>j.sourceTabId===F.id&&j.name===F.name),O=S.get(F.id);if(!O)throw new Error(`No conversion result was produced for ${F.name}.`);return[F.id,{id:(z==null?void 0:z.id)??`${F.id}-lua-${encodeURIComponent(F.name)}`,name:F.name,source:O.code,sourceTabId:F.id,sourceSnapshot:F.source,language:"lua"}]})),N=new Map([...V.values()].map(F=>[F.id,F])),X=new Set(o.map(F=>F.id)),W=o.flatMap(F=>{const z=N.get(F.id);if(z)return[z];const O=V.get(F.id);if(!O)return[F];const j={...F,conversionErrors:void 0};return X.has(O.id)?[j]:[j,O]});e.setTabs(W,((y=V.get(s))==null?void 0:y.id)??s),e.setNeedsConversion(!1),e.setStatus(k.length?{kind:"info",message:`${I} Optional libraries not included: ${k.join(", ")}.`}:{kind:"success",message:I})}catch(h){const v=h instanceof Error?h.message:"Conversion failed.";e.setStatus({kind:"error",message:v,lines:Ys([v])})}},Vy={selectOnLineNumbers:!0,roundedSelection:!1,readOnly:!1,cursorStyle:"line",automaticLayout:!0};function zc({language:e,tab:n}){const t=$.useContext(wt),r=$.useRef(t);r.current=t;const i=$.useRef(null),a=e==="lua"?"lua":"jass",o=e==="lua"?(n==null?void 0:n.source)??"":t.codeInput;return $.useEffect(()=>{e==="jass"&&i.current&&t.focusLine&&(i.current.revealLineInCenter(t.focusLine),i.current.setPosition({lineNumber:t.focusLine,column:1}),i.current.focus())},[t.focusLine,e]),b.jsxs("section",{className:"editor-pane editor-pane-"+e,"aria-label":e==="lua"?"Lua editor":"vJASS editor",children:[b.jsx("div",{className:"editor-pane-heading",children:b.jsxs("div",{className:"source-mode-label source-mode-"+e,children:[b.jsx("span",{className:"source-mode-dot","aria-hidden":"true"}),b.jsxs("span",{children:["Source mode: ",e==="lua"?"Lua":"vJass"]})]})}),b.jsx(Mv,{language:e}),b.jsx("div",{className:"editor-shell","data-testid":e==="lua"?"lua-editor":"jass-editor","data-language":a,children:b.jsx("div",{className:"editor-mount",children:b.jsx(Gy,{width:"100%",height:"100%",language:a,path:`file:///workspace/${e}/${(n==null?void 0:n.id)??(e==="lua"?"empty":t.activeTabId)}`,theme:"vs-dark",value:o,options:{...Vy,readOnly:e==="lua",ariaLabel:e==="lua"?"Lua source editor":"vJASS source editor"},beforeMount:s=>{$y(s),Hy(s)},onMount:(s,l)=>{i.current=s;const c=d=>{const f=s.getModel();if(!f)return;if(e==="lua"||da(d)||Ha(d)==="lua"){l.editor.setModelMarkers(f,"vjass2lua",[]);return}const g=r.current,T=cv(d,{spacing:g.spacing,useAlias:g.config.useAlias},g.tabs.filter(E=>E.id!==g.activeTabId&&!E.sourceTabId).map(E=>E.source));l.editor.setModelMarkers(f,"vjass2lua",(T.fatalDiagnostics??T.diagnostics??[]).map(E=>{var C;const k=Number(((C=E.match(/line\s+(\d+)/i))==null?void 0:C[1])??1);return{startLineNumber:k,startColumn:1,endLineNumber:k,endColumn:1,message:E,severity:l.MarkerSeverity.Error}}))};c(s.getValue()),s.onDidChangeModelContent(()=>{var g;const d=s.getValue();c(d);const f=r.current;if(e==="jass"&&d!==f.codeInput){f.setCodeInput(d);const T=f.tabs.find(k=>k.id===f.activeTabId),E=f.tabs.find(k=>k.sourceTabId===(T==null?void 0:T.id)&&k.name===(T==null?void 0:T.name));f.setNeedsConversion(!!d.trim()&&!da(d)&&((g=E==null?void 0:E.sourceSnapshot)==null?void 0:g.replace(/\r\n?/gu,`
`))!==d.replace(/\r\n?/gu,`
`)&&f.sourceLanguage==="jass")}}),e==="jass"&&s.onDidPaste(()=>{const d=r.current,f=s.getValue();if(da(f)||Ha(f)==="lua"){d.setSourceLanguage("lua"),d.setNeedsConversion(!1),d.setStatus({kind:"info",message:"Pasted Lua."});return}d.setSourceLanguage("jass"),c(f),f.trim()&&eu(d,f)})}})})})]})}function Wy(){const e=$.useContext(wt),n=e.tabs.find(i=>i.id===e.activeTabId&&i.language==="jass"),t=e.tabs.filter(i=>i.language==="lua"),r=t.find(i=>i.id===e.activeLuaTabId)??t[0];return $.useEffect(()=>{r&&r.id!==e.activeLuaTabId&&e.activateLuaTab(r.id)},[r,e]),b.jsxs("div",{className:"editor-workspace",children:[b.jsx(zc,{language:"jass",tab:n}),b.jsx(zc,{language:"lua",tab:r})]})}const Yy=()=>{var t;const{status:e,setFocusLine:n}=$.useContext(wt);return b.jsx("div",{className:"editor-footer",children:b.jsxs("div",{className:`status-message status-${e.kind}`,role:"status","aria-live":"polite",children:[e.message,(t=e.lines)!=null&&t.length?b.jsxs("button",{type:"button",className:"status-diagnostic-link",onClick:()=>{var r;return n((r=e.lines)==null?void 0:r[0])},children:["View problematic line",e.lines.length>1?"s":""," (",e.lines.join(", "),")"]}):null]})})};const Ky=()=>{const{spacing:e,setSpacing:n,config:t,setConfig:r}=$.useContext(wt),[i,a]=$.useState(!1),o=$.useRef(null),s=$.useRef(null);return $.useEffect(()=>{var d;if(!i)return;const l=s.current,c=f=>{f.key==="Escape"&&a(!1)};return document.addEventListener("keydown",c,!0),(d=o.current)==null||d.focus(),()=>{document.removeEventListener("keydown",c,!0),l==null||l.focus()}},[i]),b.jsxs(b.Fragment,{children:[b.jsx("button",{ref:s,type:"button",className:"config-trigger","aria-label":"Open editor options","aria-expanded":i,"aria-haspopup":"dialog",title:"Editor options",onClick:()=>a(!0),children:b.jsx("span",{className:"config-icon","aria-hidden":"true",children:"⚙"})}),i&&Wl.createPortal(b.jsx("div",{className:"config-modal-backdrop",role:"presentation",onMouseDown:l=>{l.target===l.currentTarget&&a(!1)},children:b.jsxs("section",{className:"config-modal",role:"dialog","aria-modal":"true","aria-labelledby":"editor-options-title",onMouseDown:l=>l.stopPropagation(),children:[b.jsxs("header",{className:"config-modal-header",children:[b.jsxs("div",{children:[b.jsx("div",{className:"config-modal-kicker",children:"Configurables"}),b.jsx("h2",{id:"editor-options-title",children:"Editor options"})]}),b.jsx("button",{ref:o,type:"button",className:"config-modal-close","aria-label":"Close editor options",onClick:()=>a(!1),children:"×"})]}),b.jsxs("div",{className:"config-panel",children:[b.jsxs("label",{className:"config-label config-spacing-row",children:[b.jsx("span",{className:"spacing-text",children:"Spacing:"}),b.jsx("select",{value:e,onChange:l=>n(Number(l.target.value)),name:"spacing",className:"custom-select",children:[2,3,4,6,8].map(l=>b.jsx("option",{value:l,children:l},l))})]}),nh.map(l=>b.jsxs("label",{className:"form-check"+(l==="useAlias"?" form-check-suboption":""),children:[b.jsx("input",{type:"checkbox",className:"form-check-input",checked:t[l],disabled:l==="useAlias"&&!t.includeEmmy,onChange:()=>r(c=>({...c,[l]:!c[l]}))}),b.jsx("span",{className:"form-check-label option-label",children:Yl[l].label})]},l))]})]})}),document.body)]})},Jy=()=>{const e=$.useContext(wt),[n,t]=$.useState(!1),[r,i]=$.useState(!1),a=$.useRef(null),{missingDependencies:o,setMissingDependencies:s}=e,{codeInput:l,setCodeInput:c,setSourceLanguage:d,setNeedsConversion:f}=e,g=e.tabs.find(_=>_.id===e.activeTabId),T=$.useMemo(()=>g!=null&&g.sourceTabId?"lua":Ha(l),[g==null?void 0:g.sourceTabId,l]),E=e.tabs.filter(_=>_.sourceTabId),k=e.tabs.find(_=>_.id===e.activeLuaTabId&&_.language==="lua"),C=!!(k!=null&&k.source.trim()),h=e.tabs.filter(_=>_.language==="jass"&&_.source.trim()).some(_=>{var A,w;return((w=(A=e.tabs.find(I=>I.sourceTabId===_.id&&I.name===_.name))==null?void 0:A.sourceSnapshot)==null?void 0:w.replace(/\r\n?/gu,`
`))!==_.source.replace(/\r\n?/gu,`
`)}),v=T!=="lua"&&h,S=[{text:"Convert to Lua",icon:"⇢",compactLabel:"Lua",title:"Convert vJASS or Zinc to Lua",clickHandler:()=>eu(e)},{text:"Share",icon:"↗",compactLabel:"Share",title:"Copy or download generated Lua",clickHandler:()=>t(!0)},{text:"Add {zinc} wrapper",icon:"+",compactIcon:"{zinc}",compactLabel:"",title:"Wrap the current source in a Zinc block",clickHandler:()=>{c(`//! zinc
${l}
//! endzinc`),d("jass"),f(!0)}}];return b.jsxs(b.Fragment,{children:[b.jsx("div",{className:"button-container",children:b.jsxs("div",{className:"button-row",role:"toolbar","aria-label":"Source actions",children:[b.jsx("div",{className:"button-group button-group-primary",children:S.slice(0,2).map(_=>b.jsxs("button",{type:"button","aria-label":_.text,title:_.title,ref:_.text==="Share"?a:void 0,"aria-haspopup":_.text==="Share"?"dialog":void 0,disabled:_.text==="Share"?!C:!v,className:`btn btn-primary ${(_.text==="Share"?C:v&&T==="jass")?"btn-recommended":""}`,onClick:_.clickHandler,children:[b.jsx("span",{className:"action-icon","aria-hidden":"true",children:_.icon}),b.jsx("span",{className:"action-label",children:_.text}),b.jsx("span",{className:"action-label-compact","aria-hidden":"true",children:_.compactLabel})]},_.text))}),b.jsxs("button",{type:"button",className:"mobile-menu-toggle","aria-label":"Open actions menu","aria-expanded":r,onClick:()=>i(_=>!_),children:[b.jsx("span",{}),b.jsx("span",{}),b.jsx("span",{})]}),b.jsxs("div",{className:"button-group button-group-utility"+(r?" mobile-menu-open":""),children:[S.slice(2).map(_=>b.jsxs("button",{type:"button","aria-label":_.text,title:_.title,disabled:T==="lua",className:"btn btn-primary btn-zinc",onClick:_.clickHandler,children:[b.jsx("span",{className:"action-icon","aria-hidden":"true","data-compact-icon":"compactIcon"in _?_.compactIcon:void 0,children:_.icon}),b.jsx("span",{className:"action-label",children:_.text}),b.jsx("span",{className:"action-label-compact","aria-hidden":"true",children:_.compactLabel})]},_.text)),b.jsx(Ky,{})]})]})}),n&&C&&b.jsx(xh,{tabs:E,onClose:()=>{var _;t(!1),(_=a.current)==null||_.focus()}}),o.length>0&&b.jsx("div",{className:"dependency-modal-backdrop",role:"presentation",children:b.jsxs("section",{className:"dependency-modal",role:"dialog","aria-modal":"true","aria-labelledby":"dependency-title",children:[b.jsx("button",{type:"button",className:"dependency-modal-close","aria-label":"Close",onClick:()=>s([]),children:"x"}),b.jsx("h2",{id:"dependency-title",children:"Required library missing"}),b.jsx("p",{children:"Conversion was stopped because these required libraries are not open in a source tab:"}),b.jsx("ul",{children:o.map(_=>b.jsx("li",{children:_},_))}),b.jsx("p",{children:"Add each dependency in a new tab, then convert again."}),b.jsx("button",{type:"button",onClick:()=>s([]),children:"OK"})]})})]})},Qy=()=>b.jsx("p",{children:"This page converts pasted vJASS or Zinc source into candidate Warcraft III Lua. It is a source transcompiler, not a map editor or whole-map migration tool. Paste source into the editor, review the generated Lua and annotations, then integrate and test it in a Lua-configured map. Pasting vJASS or Zinc converts it automatically. Copy generated Lua manually from a Lua file's context menu or the Share dialog."}),Xy=()=>b.jsxs("div",{children:[b.jsx("p",{children:"This page is a source transcompiler. It does not currently open, modify, or save Warcraft III map files."}),b.jsxs("ul",{children:[b.jsx("li",{children:"A backup or version-controlled copy of the map."}),b.jsx("li",{children:"A Warcraft III version with Lua map support and a map whose script language is set to Lua in the World Editor."}),b.jsx("li",{children:"Manual review of generated Lua, including Warcraft API globals, initialization order, and runtime behavior."}),b.jsxs("li",{children:[b.jsx("a",{href:"https://github.com/BribeFromTheHive/Lua-Core/blob/main/vJass2Lua%20Runtime%20Plugin.lua",children:"The vJass2Lua Runtime Plugin"})," ","only when the generated code relies on its compatibility layer."]}),b.jsxs("li",{children:[b.jsx("a",{href:"https://www.hiveworkshop.com/threads/global-initialization.317099/",children:"Total Initialization"})," ","when the converted code relies on its initialization model."]})]})]}),Zy=()=>{const e="getmetatable('').__add = function(obj, obj2) return obj .. obj2 end";return b.jsxs(b.Fragment,{children:[b.jsxs("p",{children:[b.jsx("a",{href:"https://github.com/BribeFromTheHive/Lua-Core/blob/main/Global%20Variable%20Remapper.lua",children:"Global Variable Remapper"}),"is needed to replicate the functionality of public non-constant vJass variables. It allows the service to use non- prefixed variable names internally, while allowing read-and-write access externally to those who use the prefix."]}),b.jsx("hr",{}),b.jsx("p",{children:"Consider the following alternative to the vJass2Lua Runtime Plugin, particularly if you are only converting a vanilla JASS script:"}),b.jsx("ul",{children:b.jsx("li",{children:"Add the following snippet to the top trigger in your map. This can help address any string concatenation issues that might have been missed during the conversion process:"})}),b.jsx("br",{}),b.jsxs("div",{className:"input-group mb-3",children:[b.jsx("input",{type:"text",className:"form-control stringmt-input",value:e,readOnly:!0}),b.jsx("div",{className:"input-group-append",children:b.jsx("button",{type:"button",onClick:()=>navigator.clipboard.writeText(e).catch(console.error),className:"btn btn-primary",children:"Copy"})})]})]})},qy=()=>b.jsxs("ol",{children:[b.jsxs("li",{children:[b.jsx("strong",{children:"Q: What does vJass2Lua convert?"}),b.jsx("br",{}),"A: It converts pasted vJASS or Zinc source into candidate Lua source. It does not open a Warcraft III map, read a trigger tree, convert GUI triggers, resolve every map dependency, or write a finished map file. Review and test the generated Lua before using it in a map."]}),b.jsxs("li",{children:[b.jsx("strong",{children:"Q: Can I convert my entire map with this page?"}),b.jsx("br",{}),"A: No. The current tool has no .w3x/.w3m/.wtg import or export pipeline and cannot convert an entire map in one operation. Use it for source snippets or manually managed script sections."]}),b.jsxs("li",{children:[b.jsx("strong",{children:"Q: How do I enable Lua in a Warcraft III map?"}),b.jsx("br",{}),"A: This is a Warcraft III World Editor operation, separate from this page. On a backup copy, open Scenario > Map Options and select Lua in the Script Language dropdown. Blizzard’s Lua rollout notes say that maps using custom script must disable all custom triggers before conversion, so maps containing vJASS/custom script may require a staged migration rather than a simple switch. After switching, recreate or paste the reviewed Lua into the map’s Lua custom-script locations and test in-game."]}),b.jsxs("li",{children:[b.jsx("strong",{children:"Q: Does the runtime plugin make map conversion automatic?"}),b.jsx("br",{}),"A: No. The runtime plugin supplies compatibility behavior used by some generated Lua, such as struct/module-style support. It does not provide map-file access, trigger editing, GUI conversion, or dependency discovery. Its availability and compatibility still need to be verified for the target map and Warcraft III version."]}),b.jsxs("li",{children:[b.jsx("strong",{children:"Q: Can this page edit a HiveWE map directly?"}),b.jsx("br",{}),"A: Not currently. A browser page cannot safely write to a local HiveWE project or map without a local companion application and an explicit bridge. HiveWE’s current upstream feature list focuses on terrain, object, pathing, and related editor features; its README points to WC3 TypeScript as a separate trigger-editing tool. A direct integration would therefore require coordinated changes in the native editor and a local bridge API."]}),b.jsxs("li",{children:[b.jsx("strong",{children:"Q: What is the safest current workflow?"}),b.jsx("br",{}),"A: Keep the original map under version control or backups, export or copy one source unit at a time, convert it here, inspect the generated Lua and EmmyLua annotations, install any required runtime code, then test in a Lua-configured map. Treat warnings, undeclared API globals, initialization order, and runtime behavior as manual review items."]})]}),e0=`/*\r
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
`,n0=`//! zinc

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
`,t0=`library Table /* made by Bribe, special thanks to Vexorian & Nestharus, version 6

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
endlibrary`,a0=[{name:"Damage Engine",source:e0},{name:"RetroFade",source:n0},{name:"Table",source:t0},{name:"Custom Projectiles",source:r0,dependencies:[i0]}],o0=()=>{const e=$.useContext(wt);return b.jsx("div",{className:"example-actions",children:a0.map(n=>b.jsx("button",{type:"button",className:"btn btn-primary",onClick:()=>eu(e,n.source,"dependencies"in n?n.dependencies:[]),children:n.name},n.name))})};const s0=()=>{const e={intro:{title:"Introduction",component:Qy},reqs:{title:"Requirements",component:Xy},opt:{title:"Optional",component:Zy},faq:{title:"FAQs",component:qy},examples:{title:"Examples",component:o0}},[n,t]=$.useState("intro");return b.jsxs("div",{className:"footer",children:[b.jsx("div",{className:"tab-buttons",role:"tablist","aria-label":"Information",children:Object.entries(e).map(([r,{title:i}])=>b.jsx("button",{type:"button",role:"tab","aria-selected":n===r,"aria-controls":`tab-panel-${r}`,className:n===r?"active":"",onClick:()=>t(r),children:i},r))}),b.jsx("div",{id:`tab-panel-${n}`,role:"tabpanel",className:"tab-panel",children:Wn.createElement(e[n].component)})]})};const l0=()=>{const e=gv();return b.jsx("div",{className:"app",children:b.jsxs(wt.Provider,{value:e,children:[b.jsxs("header",{className:"app-header",children:[b.jsxs("div",{className:"app-brand",children:[b.jsx("h1",{children:"vJass2Lua"}),b.jsx("p",{children:"Transcompile vJASS and Zinc into Warcraft III Lua."})]}),b.jsx(Jy,{})]}),b.jsx("div",{className:"editor-area",children:b.jsx(Wy,{})}),b.jsx(Yy,{}),b.jsx(s0,{})]})})};Zo.createRoot(document.getElementById("root")).render(b.jsx(Wn.StrictMode,{children:b.jsx(l0,{})}));
