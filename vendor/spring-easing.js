/* esm.sh - spring-easing@2.2.0 */
function k(n){let t=parseFloat(n);return typeof t=="number"&&!Number.isNaN(t)}function p(n,t,e){return Math.min(Math.max(n,t),e)}function E(n,t,e){return t+(e-t)*n}function S(n,t){return Math.round(n*10**t)/10**t}function P(n){let t=parseFloat(n);return n.toString().replace(t.toString(),"")}function H(n){return function(t,e,r){return t.map(i=>n(i,e,r))}}function V(n,t,e){let[r,i]=t,s=e[0]-r,a=e[1]-i;if(s!==0||a!==0){let o=((n[0]-r)*s+(n[1]-i)*a)/(s*s+a*a);o>1?(r=e[0],i=e[1]):o>0&&(r+=s*o,i+=a*o)}return s=n[0]-r,a=n[1]-i,s*s+a*a}function L(n,t){let e=t*t;if(n.length<3)return n;let r=[n[0]],i=[[0,n.length-1]];for(;i.length>0;){let[s,a]=i.pop(),o=0,f=0;for(let u=s+1;u<a;u++){let c=V(n[u],n[s],n[a]);c>o&&(f=u,o=c)}o>e?(i.push([s,f]),i.push([f,a])):r.push(n[a])}return r.sort((s,a)=>s[0]-a[0])}function A(n,t,e){if(!n)return null;let r=Math.max(e,2);return L(n,t).map(([i,s])=>[S(i,r),S(s,e)])}function $(n,t){if(!n)return[];let e=new Intl.NumberFormat("en-US",{maximumFractionDigits:Math.max(t-2,0)}),r=new Intl.NumberFormat("en-US",{maximumFractionDigits:t}),i=n,s=new Set,a=1/10**t;for(let[u,c]of i.entries()){let[l]=c;if(u===0){l===0&&s.add(c);continue}if(u===i.length-1){let x=i[u-1][0];l===1&&x<=1&&s.add(c);continue}let h=i[u-1][0],y=(i[u+1][0]-h)/2+h;Math.abs(l-y)<a&&s.add(c)}let o=[[i[0]]];for(let u of i.slice(1))u[1]===o.at(-1)[0][1]?o.at(-1).push(u):o.push([u]);return o.map(u=>{let c=r.format(u[0][1]),l=u.map(d=>{let[x]=d,O=c;return s.has(d)||(O+=" "+e.format(x*100)+"%"),O}).join(", ");if(u.length===1)return l;let w=[u[0][0],u.at(-1)[0]].map(d=>e.format(d*100)+"%").join(" "),y=`${c} ${w}`;return y.length>l.length?l:y})}function J(n={}){let t=M(n),[e,r]=D(t),i=p(t.quality??.85,0,1),s=E(1-i,0,.025),a=e.length,o=e.map((u,c)=>[c/(a-1),u]),f=A(o,s,t.decimal);return[$(f,t.decimal).join(", "),r]}var g=(n,[t=1,e=100,r=10,i=0]=[],s)=>{t=p(t,1e-4,1e3),e=p(e,1e-4,1e3),r=p(r,1e-4,1e3),i=p(i,1e-4,1e3);let a=Math.sqrt(e/t),o=r/(2*Math.sqrt(e*t)),f=o<1?a*Math.sqrt(1-o*o):0,u=o<1?(o*a+-i)/f:-i+a,c=s?s*n/1e3:n;return o<1?c=Math.exp(-c*o*a)*(Math.cos(f*c)+u*Math.sin(f*c)):c=(1+u*c)*Math.exp(-c*a),1-c},b=new Map,N=1e5;function C([n,t,e,r]=[]){let i=[n,t,e,r],s=`${i}`;if(b.has(s))return b.get(s);let a=1/6,o=0,f=0;for(;++f<N;){if(Math.abs(1-g(o,i))<.001){let c=o,l=1;for(;++f<N&&(o+=a,!(Math.abs(1-g(o,i))>=.001));)if(l++,l===16){let h=c*1e3;return b.set(s,[h,f]),[h,f]}}o+=a}let u=o*1e3;return b.set(s,[u,f]),[u,f]}function T(n){return(t,e=[],r)=>1-n(1-t,e,r)}function U(n){return function(t,e=[],r){return t<.5?n(t*2,e,r)/2:1-n(t*-2+2,e,r)/2}}function z(n){return function(t,e=[],r){return t<.5?(1-n(1-t*2,e,r))/2:(n(t*2-1,e,r)+1)/2}}var R=g,W=T(g),_=U(g),G=z(g);function I(n,t,e=3){let r=t.length-1,i=p(Math.floor(n*r),0,r-1),s=t[i],a=t[i+1],o=(n-i/r)*r;return S(E(o,s,a),e)}function q(n,t){let e=t.length-1;n=p(n,0,1);let r=Math.round(n*e);return t[r]}var Q=q;function K(n,t,e=3){let r="";return k(t[0])&&(r=P(t[0])),I(n,t.map(i=>typeof i=="number"?i:parseFloat(i)),e)+r}function X(n,t,e=3){return t.every(s=>typeof s=="number")?I(n,t,e):t.every(s=>k(s))?K(n,t,e):q(n,t)}var m={spring:g,"spring-in":R,"spring-out":W,"spring-in-out":_,"spring-out-in":G},j=Object.keys(m);function Y(n,t){m={...m,[n]:t},j=Object.keys(m)}function Z(n){m={...m,...n},j=Object.keys(m)}function B(n){let t=/(\(|\s)([^)]+)\)?/.exec(n.toString());return t?t[2].split(",").map(e=>{let r=parseFloat(e);return Number.isNaN(r)?e.trim():r}):[]}function M(n={}){let t=typeof n=="string"||Array.isArray(n)&&typeof n[0]=="function",{easing:e=[g,1,100,10,0],numPoints:r=38,decimal:i=3,...s}=t?{easing:n}:n;if(typeof e=="string"){let a=m[e.replace(/(\(|\s).+/,"").toLowerCase().trim()],o=B(e);e=[a,...o]}return{easing:e,numPoints:r,decimal:i,...s}}var F=new Map;function D(n={}){let{easing:t,numPoints:e}=M(n);if(Array.isArray(t)){if(typeof t[0]!="function")throw new Error("[spring-easing] A frame function is required as the first element in the easing array, e.g. [SpringFrame, ...]")}else throw new Error(`[spring-easing] The easing needs to be in the format:  
* "spring-out(mass, stiffness, damping, velocity)" or 
* [SpringOutFrame, mass, stiffness, damping, velocity], the easing recieved is "${t}", [spring-easing] doesn't really know what to do with that.`);let[r,...i]=t,[s,a=38]=C(i);e||(e=a);let o=`${i},${e}`;if(F.has(o)){let c=F.get(o);if(c.has(r))return c.get(r)}let f=[];for(let c=0;c<e;c++)f[c]=r(c/(e-1),i,s);let u=F.has(o)?F.get(o):new WeakMap;return u.set(r,[f,s]),F.set(o,u),[f,s]}function v(n,t={},e=X){let r=M(t),[i,s]=D(r);return[i.map(a=>e(a,n,r.decimal)),s]}export{J as CSSSpringEasing,U as EaseInOut,T as EaseOut,z as EaseOutIn,b as EasingDurationCache,j as EasingFunctionKeys,m as EasingFunctions,M as EasingOptions,F as FramePtsCache,D as GenerateSpringFrames,N as INFINITE_LOOP_LIMIT,v as SpringEasing,g as SpringFrame,R as SpringInFrame,_ as SpringInOutFrame,W as SpringOutFrame,G as SpringOutInFrame,v as default,$ as getLinearSyntax,A as getOptimizedPoints,C as getSpringDuration,P as getUnit,X as interpolateComplex,I as interpolateNumber,q as interpolateSequence,K as interpolateString,Q as interpolateUsingIndex,k as isNumberLike,p as limit,B as parseEasingParameters,L as ramerDouglasPeucker,Y as registerEasingFunction,Z as registerEasingFunctions,E as scale,V as squaredSegmentDistance,H as toAnimationFrames,S as toFixed};
/*! Bundled license information:

spring-easing/lib/index.mjs:
  (*!
   * Based off of https://github.com/jakearchibald/linear-easing-generator
   * 
   * Changes:
   * - Added comments and docs top explain logic
   * - Switched to iterative approach for the `ramerDouglasPeucker` algorithim
   * - Renamed functions, parameters and variables to improve readability and to better match a library usecase 
   * 
   * Copyright 2023 Jake Archibald [@jakearchibald](https://github.com/jakearchibald)
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (*!
   * Spring solver inspired by Webkit Copyright © 2016 Apple Inc. All rights reserved. https://webkit.org/demos/spring/spring.js
   *
   * Redistribution and use in source and binary forms, with or without
   * modification, are permitted provided that the following conditions
   * are met:
   * 1. Redistributions of source code must retain the above copyright
   *    notice, this list of conditions and the following disclaimer.
   * 2. Redistributions in binary form must reproduce the above copyright
   *    notice, this list of conditions and the following disclaimer in the
   *    documentation and/or other materials provided with the distribution.
   *
   * THIS SOFTWARE IS PROVIDED BY APPLE INC. AND ITS CONTRIBUTORS ``AS IS''
   * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO,
   * THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR
   * PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL APPLE INC. OR ITS CONTRIBUTORS
   * BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
   * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
   * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
   * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
   * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
   * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF
   * THE POSSIBILITY OF SUCH DAMAGE.
  *)
*/
//# sourceMappingURL=spring-easing.bundle.mjs.map