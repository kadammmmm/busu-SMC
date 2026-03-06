var SMCWidget=function(e){"use strict";function t(e,t,i,s){var a,r=arguments.length,o=r<3?t:null===s?s=Object.getOwnPropertyDescriptor(t,i):s;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)o=Reflect.decorate(e,t,i,s);else for(var n=e.length-1;n>=0;n--)(a=e[n])&&(o=(r<3?a(o):r>3?a(t,i,o):a(t,i))||o);return r>3&&o&&Object.defineProperty(t,i,o),o}"function"==typeof SuppressedError&&SuppressedError;const i=globalThis,s=i.ShadowRoot&&(void 0===i.ShadyCSS||i.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,a=Symbol(),r=new WeakMap;let o=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==a)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(s&&void 0===e){const i=void 0!==t&&1===t.length;i&&(e=r.get(t)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&r.set(t,e))}return e}toString(){return this.cssText}};const n=s?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return(e=>new o("string"==typeof e?e:e+"",void 0,a))(t)})(e):e,{is:l,defineProperty:d,getOwnPropertyDescriptor:c,getOwnPropertyNames:p,getOwnPropertySymbols:h,getPrototypeOf:u}=Object,v=globalThis,g=v.trustedTypes,b=g?g.emptyScript:"",f=v.reactiveElementPolyfillSupport,m=(e,t)=>e,_={toAttribute(e,t){switch(t){case Boolean:e=e?b:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=null!==e;break;case Number:i=null===e?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(e){i=null}}return i}},x=(e,t)=>!l(e,t),y={attribute:!0,type:String,converter:_,reflect:!1,useDefault:!1,hasChanged:x};Symbol.metadata??=Symbol("metadata"),v.litPropertyMetadata??=new WeakMap;let $=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=y){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(e,i,t);void 0!==s&&d(this.prototype,e,s)}}static getPropertyDescriptor(e,t,i){const{get:s,set:a}=c(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:s,set(t){const r=s?.call(this);a?.call(this,t),this.requestUpdate(e,r,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??y}static _$Ei(){if(this.hasOwnProperty(m("elementProperties")))return;const e=u(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(m("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(m("properties"))){const e=this.properties,t=[...p(e),...h(e)];for(const i of t)this.createProperty(i,e[i])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const i=this._$Eu(e,t);void 0!==i&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const e of i)t.unshift(n(e))}else void 0!==e&&t.push(n(e));return t}static _$Eu(e,t){const i=t.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((e,t)=>{if(s)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const s of t){const t=document.createElement("style"),a=i.litNonce;void 0!==a&&t.setAttribute("nonce",a),t.textContent=s.cssText,e.appendChild(t)}})(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){const i=this.constructor.elementProperties.get(e),s=this.constructor._$Eu(e,i);if(void 0!==s&&!0===i.reflect){const a=(void 0!==i.converter?.toAttribute?i.converter:_).toAttribute(t,i.type);this._$Em=e,null==a?this.removeAttribute(s):this.setAttribute(s,a),this._$Em=null}}_$AK(e,t){const i=this.constructor,s=i._$Eh.get(e);if(void 0!==s&&this._$Em!==s){const e=i.getPropertyOptions(s),a="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:_;this._$Em=s;const r=a.fromAttribute(t,e.type);this[s]=r??this._$Ej?.get(s)??r,this._$Em=null}}requestUpdate(e,t,i,s=!1,a){if(void 0!==e){const r=this.constructor;if(!1===s&&(a=this[e]),i??=r.getPropertyOptions(e),!((i.hasChanged??x)(a,t)||i.useDefault&&i.reflect&&a===this._$Ej?.get(e)&&!this.hasAttribute(r._$Eu(e,i))))return;this.C(e,t,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:s,wrapped:a},r){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,r??t??this[e]),!0!==a||void 0!==r)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),!0===s&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,i]of e){const{wrapped:e}=i,s=this[t];!0!==e||this._$AL.has(t)||void 0===s||this.C(t,void 0,i,s)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};$.elementStyles=[],$.shadowRootOptions={mode:"open"},$[m("elementProperties")]=new Map,$[m("finalized")]=new Map,f?.({ReactiveElement:$}),(v.reactiveElementVersions??=[]).push("2.1.2");const k=globalThis,w=e=>e,S=k.trustedTypes,A=S?S.createPolicy("lit-html",{createHTML:e=>e}):void 0,T="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,C="?"+E,D=`<${C}>`,O=document,N=()=>O.createComment(""),R=e=>null===e||"object"!=typeof e&&"function"!=typeof e,I=Array.isArray,M="[ \t\n\f\r]",P=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,V=/-->/g,z=/>/g,q=RegExp(`>|${M}(?:([^\\s"'>=/]+)(${M}*=${M}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),L=/'/g,U=/"/g,W=/^(?:script|style|textarea|title)$/i,B=(e=>(t,...i)=>({_$litType$:e,strings:t,values:i}))(1),H=Symbol.for("lit-noChange"),F=Symbol.for("lit-nothing"),G=new WeakMap,j=O.createTreeWalker(O,129);function Q(e,t){if(!I(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==A?A.createHTML(t):t}const K=(e,t)=>{const i=e.length-1,s=[];let a,r=2===t?"<svg>":3===t?"<math>":"",o=P;for(let t=0;t<i;t++){const i=e[t];let n,l,d=-1,c=0;for(;c<i.length&&(o.lastIndex=c,l=o.exec(i),null!==l);)c=o.lastIndex,o===P?"!--"===l[1]?o=V:void 0!==l[1]?o=z:void 0!==l[2]?(W.test(l[2])&&(a=RegExp("</"+l[2],"g")),o=q):void 0!==l[3]&&(o=q):o===q?">"===l[0]?(o=a??P,d=-1):void 0===l[1]?d=-2:(d=o.lastIndex-l[2].length,n=l[1],o=void 0===l[3]?q:'"'===l[3]?U:L):o===U||o===L?o=q:o===V||o===z?o=P:(o=q,a=void 0);const p=o===q&&e[t+1].startsWith("/>")?" ":"";r+=o===P?i+D:d>=0?(s.push(n),i.slice(0,d)+T+i.slice(d)+E+p):i+E+(-2===d?t:p)}return[Q(e,r+(e[i]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),s]};class J{constructor({strings:e,_$litType$:t},i){let s;this.parts=[];let a=0,r=0;const o=e.length-1,n=this.parts,[l,d]=K(e,t);if(this.el=J.createElement(l,i),j.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(s=j.nextNode())&&n.length<o;){if(1===s.nodeType){if(s.hasAttributes())for(const e of s.getAttributeNames())if(e.endsWith(T)){const t=d[r++],i=s.getAttribute(e).split(E),o=/([.?@])?(.*)/.exec(t);n.push({type:1,index:a,name:o[2],strings:i,ctor:"."===o[1]?te:"?"===o[1]?ie:"@"===o[1]?se:ee}),s.removeAttribute(e)}else e.startsWith(E)&&(n.push({type:6,index:a}),s.removeAttribute(e));if(W.test(s.tagName)){const e=s.textContent.split(E),t=e.length-1;if(t>0){s.textContent=S?S.emptyScript:"";for(let i=0;i<t;i++)s.append(e[i],N()),j.nextNode(),n.push({type:2,index:++a});s.append(e[t],N())}}}else if(8===s.nodeType)if(s.data===C)n.push({type:2,index:a});else{let e=-1;for(;-1!==(e=s.data.indexOf(E,e+1));)n.push({type:7,index:a}),e+=E.length-1}a++}}static createElement(e,t){const i=O.createElement("template");return i.innerHTML=e,i}}function Y(e,t,i=e,s){if(t===H)return t;let a=void 0!==s?i._$Co?.[s]:i._$Cl;const r=R(t)?void 0:t._$litDirective$;return a?.constructor!==r&&(a?._$AO?.(!1),void 0===r?a=void 0:(a=new r(e),a._$AT(e,i,s)),void 0!==s?(i._$Co??=[])[s]=a:i._$Cl=a),void 0!==a&&(t=Y(e,a._$AS(e,t.values),a,s)),t}class X{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,s=(e?.creationScope??O).importNode(t,!0);j.currentNode=s;let a=j.nextNode(),r=0,o=0,n=i[0];for(;void 0!==n;){if(r===n.index){let t;2===n.type?t=new Z(a,a.nextSibling,this,e):1===n.type?t=new n.ctor(a,n.name,n.strings,this,e):6===n.type&&(t=new ae(a,this,e)),this._$AV.push(t),n=i[++o]}r!==n?.index&&(a=j.nextNode(),r++)}return j.currentNode=O,s}p(e){let t=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class Z{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,s){this.type=2,this._$AH=F,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Y(this,e,t),R(e)?e===F||null==e||""===e?(this._$AH!==F&&this._$AR(),this._$AH=F):e!==this._$AH&&e!==H&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>I(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==F&&R(this._$AH)?this._$AA.nextSibling.data=e:this.T(O.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:i}=e,s="number"==typeof i?this._$AC(e):(void 0===i.el&&(i.el=J.createElement(Q(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(t);else{const e=new X(s,this),i=e.u(this.options);e.p(t),this.T(i),this._$AH=e}}_$AC(e){let t=G.get(e.strings);return void 0===t&&G.set(e.strings,t=new J(e)),t}k(e){I(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,s=0;for(const a of e)s===t.length?t.push(i=new Z(this.O(N()),this.O(N()),this,this.options)):i=t[s],i._$AI(a),s++;s<t.length&&(this._$AR(i&&i._$AB.nextSibling,s),t.length=s)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=w(e).nextSibling;w(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class ee{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,s,a){this.type=1,this._$AH=F,this._$AN=void 0,this.element=e,this.name=t,this._$AM=s,this.options=a,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=F}_$AI(e,t=this,i,s){const a=this.strings;let r=!1;if(void 0===a)e=Y(this,e,t,0),r=!R(e)||e!==this._$AH&&e!==H,r&&(this._$AH=e);else{const s=e;let o,n;for(e=a[0],o=0;o<a.length-1;o++)n=Y(this,s[i+o],t,o),n===H&&(n=this._$AH[o]),r||=!R(n)||n!==this._$AH[o],n===F?e=F:e!==F&&(e+=(n??"")+a[o+1]),this._$AH[o]=n}r&&!s&&this.j(e)}j(e){e===F?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class te extends ee{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===F?void 0:e}}class ie extends ee{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==F)}}class se extends ee{constructor(e,t,i,s,a){super(e,t,i,s,a),this.type=5}_$AI(e,t=this){if((e=Y(this,e,t,0)??F)===H)return;const i=this._$AH,s=e===F&&i!==F||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,a=e!==F&&(i===F||s);s&&this.element.removeEventListener(this.name,this,i),a&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class ae{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){Y(this,e)}}const re=k.litHtmlPolyfillSupport;re?.(J,Z),(k.litHtmlVersions??=[]).push("3.3.2");const oe=globalThis;class ne extends ${constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,i)=>{const s=i?.renderBefore??t;let a=s._$litPart$;if(void 0===a){const e=i?.renderBefore??null;s._$litPart$=a=new Z(t.insertBefore(N(),e),e,void 0,i??{})}return a._$AI(e),a})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return H}}ne._$litElement$=!0,ne.finalized=!0,oe.litElementHydrateSupport?.({LitElement:ne});const le=oe.litElementPolyfillSupport;le?.({LitElement:ne}),(oe.litElementVersions??=[]).push("4.2.2");const de={attribute:!0,type:String,converter:_,reflect:!1,hasChanged:x},ce=(e=de,t,i)=>{const{kind:s,metadata:a}=i;let r=globalThis.litPropertyMetadata.get(a);if(void 0===r&&globalThis.litPropertyMetadata.set(a,r=new Map),"setter"===s&&((e=Object.create(e)).wrapped=!0),r.set(i.name,e),"accessor"===s){const{name:s}=i;return{set(i){const a=t.get.call(this);t.set.call(this,i),this.requestUpdate(s,a,e,!0,i)},init(t){return void 0!==t&&this.C(s,void 0,e,t),t}}}if("setter"===s){const{name:s}=i;return function(i){const a=this[s];t.call(this,i),this.requestUpdate(s,a,e,!0,i)}}throw Error("Unsupported decorator location: "+s)};function pe(e){return(t,i)=>"object"==typeof i?ce(e,t,i):((e,t,i)=>{const s=t.hasOwnProperty(i);return t.constructor.createProperty(i,e),s?Object.getOwnPropertyDescriptor(t,i):void 0})(e,t,i)}function he(e){return pe({...e,state:!0,attribute:!1})}const ue=((e,...t)=>{const i=1===e.length?e[0]:t.reduce((t,i,s)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[s+1],e[0]);return new o(i,e,a)})`
  @import url("https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&family=JetBrains+Mono:wght@400;500&display=swap");

  :host {
    --bg0: #0a0e17;
    --bg1: #111827;
    --bg2: #1a2236;
    --bg2h: #1e2a42;
    --bg3: #0f1729;
    --bd: #1e3a5f;
    --bds: #162340;
    --t1: #e8edf5;
    --t2: #8899b4;
    --t3: #5a6b85;
    --ac: #3b82f6;
    --ach: #2563eb;
    --acg: rgba(59, 130, 246, 0.15);
    --ok: #10b981;
    --okb: rgba(16, 185, 129, 0.1);
    --wn: #f59e0b;
    --wnb: rgba(245, 158, 11, 0.1);
    --ng: #ef4444;
    --ngb: rgba(239, 68, 68, 0.1);
    --pp: #8b5cf6;
    --ppb: rgba(139, 92, 246, 0.1);
    --ppg: rgba(139, 92, 246, 0.15);
    --ff: "DM Sans", -apple-system, sans-serif;
    --fm: "JetBrains Mono", monospace;
    --r: 8px;
    --rl: 12px;
    --tr: 150ms cubic-bezier(0.4, 0, 0.2, 1);

    display: block;
    font-family: var(--ff);
    background: var(--bg0);
    color: var(--t1);
    line-height: 1.5;
    height: 100%;
    width: 100%;
    -webkit-font-smoothing: antialiased;
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  .app {
    display: flex;
    height: 100%;
    overflow: hidden;
  }

  /* Sidebar */
  .sb {
    width: 240px;
    min-width: 240px;
    background: var(--bg1);
    border-right: 1px solid var(--bds);
    display: flex;
    flex-direction: column;
    overflow-y: auto;
  }
  .logo {
    padding: 20px 20px 16px;
    border-bottom: 1px solid var(--bds);
  }
  .logo h1 {
    font-size: 15px;
    font-weight: 700;
    letter-spacing: 0.5px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .logo .la {
    color: var(--ac);
  }
  .logo .ls {
    font-size: 11px;
    color: var(--t3);
    margin-top: 2px;
    font-weight: 400;
  }
  .nav {
    padding: 12px 10px;
    flex: 1;
  }
  .nl {
    font-size: 10px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: var(--t3);
    padding: 8px 10px 4px;
    margin-top: 8px;
  }
  .ni {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 9px 12px;
    border-radius: var(--r);
    cursor: pointer;
    font-size: 13px;
    font-weight: 500;
    color: var(--t2);
    transition: all var(--tr);
    user-select: none;
  }
  .ni:hover {
    background: var(--bg2);
    color: var(--t1);
  }
  .ni.a {
    background: var(--acg);
    color: var(--ac);
  }
  .ni.ap {
    background: var(--ppg);
    color: var(--pp);
  }
  .nb {
    margin-left: auto;
    background: var(--ng);
    color: #fff;
    font-size: 10px;
    font-weight: 700;
    padding: 1px 6px;
    border-radius: 10px;
    min-width: 18px;
    text-align: center;
  }
  .npb {
    margin-left: auto;
    background: var(--pp);
    color: #fff;
    font-size: 9px;
    font-weight: 700;
    padding: 2px 7px;
    border-radius: 10px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }
  .sf {
    padding: 12px 10px;
    border-top: 1px solid var(--bds);
  }

  /* Main */
  .mn {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .hd {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 24px;
    background: var(--bg1);
    border-bottom: 1px solid var(--bds);
    min-height: 56px;
  }
  .hd h2 {
    font-size: 16px;
    font-weight: 600;
  }
  .ct {
    flex: 1;
    overflow-y: auto;
    padding: 24px;
  }

  /* Connection bar */
  .conn-bar {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 16px;
    font-size: 11px;
    font-weight: 600;
  }
  .conn-bar.demo {
    background: var(--wnb);
    color: var(--wn);
  }
  .conn-bar.live {
    background: var(--okb);
    color: var(--ok);
  }
  .sd {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    display: inline-block;
  }
  .sd.pulse {
    animation: pulse 2s infinite;
  }
  @keyframes pulse {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }

  /* Cards */
  .cd {
    background: var(--bg2);
    border: 1px solid var(--bds);
    border-radius: var(--rl);
    padding: 20px;
    margin-bottom: 16px;
    transition: border-color var(--tr);
  }
  .cd:hover {
    border-color: var(--bd);
  }
  .ch {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;
  }
  .ct2 {
    font-size: 14px;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  /* Buttons */
  .btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 7px 14px;
    border: none;
    border-radius: var(--r);
    font-size: 12px;
    font-weight: 600;
    font-family: var(--ff);
    cursor: pointer;
    transition: all var(--tr);
    user-select: none;
  }
  .bp {
    background: var(--ac);
    color: #fff;
  }
  .bp:hover {
    background: var(--ach);
  }
  .bpp {
    background: var(--pp);
    color: #fff;
  }
  .bpp:hover {
    background: #7c3aed;
  }
  .bg {
    background: transparent;
    color: var(--t2);
    border: 1px solid var(--bds);
  }
  .bg:hover {
    background: var(--bg2);
    color: var(--t1);
    border-color: var(--bd);
  }
  .bd {
    background: var(--ngb);
    color: var(--ng);
  }
  .bd:hover {
    background: var(--ng);
    color: #fff;
  }
  .bs {
    padding: 5px 10px;
    font-size: 11px;
  }

  /* Inputs */
  .inp {
    background: var(--bg3);
    border: 1px solid var(--bds);
    border-radius: var(--r);
    padding: 8px 12px;
    font-size: 13px;
    font-family: var(--ff);
    color: var(--t1);
    width: 100%;
    transition: border-color var(--tr);
    outline: none;
  }
  .inp:focus {
    border-color: var(--ac);
    box-shadow: 0 0 0 2px var(--acg);
  }
  .inp.ip:focus {
    border-color: var(--pp);
    box-shadow: 0 0 0 2px var(--ppg);
  }

  /* Var rows */
  .vr {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    background: var(--bg3);
    border-radius: var(--r);
    margin-bottom: 8px;
    transition: background var(--tr);
  }
  .vr:hover {
    background: var(--bg2h);
  }
  .vi {
    flex: 1;
    min-width: 0;
  }
  .vn {
    font-size: 13px;
    font-weight: 600;
    font-family: var(--fm);
    color: var(--t1);
  }
  .vd {
    font-size: 11px;
    color: var(--t3);
    margin-top: 2px;
  }
  .vv {
    font-size: 12px;
    font-family: var(--fm);
    color: var(--t2);
    margin-left: 16px;
    margin-right: 12px;
    max-width: 200px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* Toggle */
  .ts {
    position: relative;
    width: 40px;
    height: 22px;
    border-radius: 11px;
    cursor: pointer;
    transition: background var(--tr);
    flex-shrink: 0;
  }
  .ts.off {
    background: #374151;
  }
  .ts.on {
    background: var(--ok);
  }
  .ts.on.dg {
    background: var(--ng);
  }
  .tk {
    position: absolute;
    top: 2px;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #fff;
    transition: left var(--tr);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  }
  .ts.off .tk {
    left: 2px;
  }
  .ts.on .tk {
    left: 20px;
  }

  /* Queue grid */
  .qg {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
    gap: 16px;
  }
  .qc {
    background: var(--bg2);
    border: 1px solid var(--bds);
    border-radius: var(--rl);
    padding: 18px;
    transition: all var(--tr);
    cursor: pointer;
  }
  .qc:hover {
    border-color: var(--ac);
    box-shadow: 0 0 0 1px var(--ac), 0 4px 20px rgba(59, 130, 246, 0.1);
  }
  .qn {
    font-size: 14px;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .qb {
    font-size: 10px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    padding: 2px 8px;
    border-radius: 4px;
    background: var(--acg);
    color: var(--ac);
  }
  .sg {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
    margin-bottom: 14px;
  }
  .qs {
    text-align: center;
    padding: 8px 4px;
    background: var(--bg3);
    border-radius: var(--r);
  }
  .qv {
    font-size: 20px;
    font-weight: 700;
    font-family: var(--fm);
    line-height: 1.2;
  }
  .ql {
    font-size: 10px;
    color: var(--t3);
    text-transform: uppercase;
    letter-spacing: 0.3px;
    margin-top: 2px;
  }
  .qa {
    display: flex;
    gap: 12px;
    padding-top: 12px;
    border-top: 1px solid var(--bds);
  }
  .qas {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    color: var(--t2);
  }
  .qad {
    width: 8px;
    height: 8px;
    border-radius: 50%;
  }
  .slc {
    height: 4px;
    background: var(--bg3);
    border-radius: 2px;
    overflow: hidden;
    margin-top: 8px;
  }
  .sl {
    height: 100%;
    border-radius: 2px;
    transition: width 0.5s ease;
  }

  /* Cockpit summary */
  .cs {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
    gap: 12px;
    margin-bottom: 24px;
  }
  .cm {
    background: var(--bg2);
    border: 1px solid var(--bds);
    border-radius: var(--rl);
    padding: 16px;
    text-align: center;
  }
  .cmv {
    font-size: 28px;
    font-weight: 700;
    font-family: var(--fm);
    line-height: 1;
  }
  .cml {
    font-size: 11px;
    color: var(--t3);
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-top: 6px;
  }

  /* Tabs */
  .tb {
    display: flex;
    gap: 2px;
    background: var(--bg3);
    padding: 3px;
    border-radius: var(--r);
    margin-bottom: 20px;
  }
  .ti {
    flex: 1;
    text-align: center;
    padding: 7px 12px;
    font-size: 12px;
    font-weight: 600;
    color: var(--t3);
    border-radius: 6px;
    cursor: pointer;
    transition: all var(--tr);
    user-select: none;
  }
  .ti:hover {
    color: var(--t2);
  }
  .ti.a {
    background: var(--bg2);
    color: var(--t1);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
  }

  /* Form elements */
  .fl {
    display: block;
    font-size: 11px;
    font-weight: 600;
    color: var(--t3);
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 6px;
  }
  .fh {
    font-size: 11px;
    color: var(--t3);
    margin-top: 4px;
  }

  /* Setup mode */
  .shb {
    background: linear-gradient(
      135deg,
      rgba(139, 92, 246, 0.15),
      rgba(59, 130, 246, 0.1)
    );
    border: 1px solid rgba(139, 92, 246, 0.3);
    border-radius: var(--rl);
    padding: 20px;
    margin-bottom: 20px;
  }
  .shb h3 {
    color: var(--pp);
    font-size: 15px;
    margin-bottom: 4px;
  }
  .shb p {
    color: var(--t2);
    font-size: 12px;
    margin: 0;
  }

  /* Bulk preview items */
  .bpi {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 14px;
    background: var(--bg3);
    border-radius: var(--r);
    margin-bottom: 6px;
    font-size: 12px;
  }
  .bpn {
    font-family: var(--fm);
    font-weight: 600;
    color: var(--t1);
    flex: 1;
  }
  .bpt {
    font-size: 10px;
    font-weight: 600;
    text-transform: uppercase;
    padding: 2px 8px;
    border-radius: 4px;
    letter-spacing: 0.5px;
  }
  .bpt.bo {
    background: var(--okb);
    color: var(--ok);
  }
  .bpt.st {
    background: var(--acg);
    color: var(--ac);
  }
  .bct {
    font-size: 10px;
    font-weight: 700;
    text-transform: uppercase;
    padding: 2px 8px;
    border-radius: 4px;
    letter-spacing: 0.5px;
    white-space: nowrap;
  }
  .bct.DR {
    background: var(--ngb);
    color: var(--ng);
  }
  .bct.FEAT {
    background: var(--okb);
    color: var(--ok);
  }
  .bct.MSG {
    background: var(--wnb);
    color: var(--wn);
  }
  .bct.ROUTE {
    background: var(--acg);
    color: var(--ac);
  }

  /* Checkbox */
  .cb {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 0;
    cursor: pointer;
    user-select: none;
  }
  .cbx {
    width: 18px;
    height: 18px;
    border: 2px solid var(--bd);
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: all var(--tr);
  }
  .cbx.ck {
    background: var(--pp);
    border-color: var(--pp);
  }
  .cbl {
    font-size: 13px;
  }
  .cbs {
    font-size: 11px;
    color: var(--t3);
  }

  /* Toast */
  .tc {
    position: fixed;
    top: 16px;
    right: 16px;
    z-index: 1000;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .tt {
    background: var(--bg2);
    border: 1px solid var(--bd);
    border-radius: var(--r);
    padding: 12px 16px;
    font-size: 13px;
    display: flex;
    align-items: center;
    gap: 8px;
    box-shadow: 0 4px 24px rgba(0, 0, 0, 0.3);
    animation: slideIn 0.3s ease;
    min-width: 280px;
  }
  .tt.s {
    border-left: 3px solid var(--ok);
  }
  .tt.e {
    border-left: 3px solid var(--ng);
  }
  .tt.w {
    border-left: 3px solid var(--wn);
  }
  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  /* Modal */
  .mo {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.6);
    backdrop-filter: blur(4px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 999;
  }
  .md {
    background: var(--bg2);
    border: 1px solid var(--bd);
    border-radius: var(--rl);
    padding: 24px;
    max-width: 560px;
    width: 90%;
    box-shadow: 0 4px 24px rgba(0, 0, 0, 0.3);
    max-height: 85vh;
    overflow-y: auto;
  }
  .md h3 {
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 8px;
  }
  .md p {
    font-size: 13px;
    color: var(--t2);
    margin-bottom: 20px;
  }
  .ma {
    display: flex;
    gap: 8px;
    justify-content: flex-end;
  }

  /* Section title */
  .st2 {
    font-size: 13px;
    font-weight: 600;
    color: var(--t3);
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 12px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  /* Business hours */
  .bdr {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 0;
    border-bottom: 1px solid var(--bds);
  }
  .bdr:last-child {
    border-bottom: none;
  }
  .bdl {
    width: 90px;
    font-size: 13px;
    font-weight: 600;
  }
  .bdt {
    font-size: 13px;
    font-family: var(--fm);
    color: var(--t2);
  }
  .bst {
    margin-left: auto;
    font-size: 11px;
    font-weight: 600;
    padding: 2px 10px;
    border-radius: 4px;
  }
  .bst.op {
    background: var(--okb);
    color: var(--ok);
  }
  .bst.cl {
    background: var(--ngb);
    color: var(--ng);
  }
  .hi {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 12px;
    background: var(--bg3);
    border-radius: var(--r);
    margin-bottom: 6px;
    font-size: 13px;
  }
  .hd2 {
    font-family: var(--fm);
    font-size: 12px;
    color: var(--t3);
  }
`;const ve=new class{constructor(){this._state={isAuthenticated:!1,isDesktopEmbedded:!1,token:null,orgId:null,dataCenter:"us1",error:null},this._listeners=[],this._refreshInterval=null}get state(){return{...this._state}}get baseUrl(){const e={us1:"https://api.wxcc-us1.cisco.com",eu1:"https://api.wxcc-eu1.cisco.com",eu2:"https://api.wxcc-eu2.cisco.com",anz1:"https://api.wxcc-anz1.cisco.com"};return e[this._state.dataCenter]||e.us1}subscribe(e){return this._listeners.push(e),()=>{this._listeners=this._listeners.filter(t=>t!==e)}}_notify(){const e=this.state;this._listeners.forEach(t=>t(e))}async init(e){if(e?.orgId&&(this._state.orgId=e.orgId),e?.dataCenter&&(this._state.dataCenter=e.dataCenter),console.info("[SMC Auth] Initializing..."),e?.token)return console.info("[SMC Auth] Token received via $STORE property injection"),console.info("[SMC Auth] Token:",`${e.token.substring(0,20)}... (${e.token.length} chars)`),console.info("[SMC Auth] orgId:",this._state.orgId||"(not set)"),this._state.isAuthenticated=!0,this._state.isDesktopEmbedded=!0,this._state.token=e.token,this._state.error=null,this._startTokenRefresh(),console.info("[SMC Auth] Authenticated via $STORE injection. Live mode active."),void this._notify();console.info("[SMC Auth] No $STORE token, checking for Desktop SDK...");const t=await this._waitForDesktop(3e3);if(t)try{t.config.init({widgetName:"bs-smc-widget",widgetProvider:"bucher-suter"});const e=await t.actions.getToken();if(console.info("[SMC Auth] Desktop SDK token:",e?`${e.substring(0,20)}... (${e.length} chars)`:"EMPTY"),e)return this._state.isAuthenticated=!0,this._state.isDesktopEmbedded=!0,this._state.token=e,this._state.error=null,this._startTokenRefresh(),console.info("[SMC Auth] Authenticated via Desktop SDK. Live mode active."),void this._notify()}catch(e){console.warn("[SMC Auth] Desktop SDK failed:",e.message||e)}this._state.isDesktopEmbedded=!1,this._state.isAuthenticated=!1,this._state.error=null,console.info("[SMC Auth] No token available. Running in demo mode."),console.info("[SMC Auth] To fix: add to layout JSON:"),console.info('[SMC Auth]   "properties": { "accessToken": "$STORE.auth.accessToken", "orgId": "$STORE.agent.orgId", "dataCenter": "$STORE.app.datacenter" }'),this._notify()}_waitForDesktop(e){return new Promise(t=>{if(window.Desktop)return console.info("[SMC Auth] Desktop SDK found immediately"),void t(window.Desktop);const i=Date.now(),s=setInterval(()=>{if(window.Desktop){clearInterval(s);const e=Date.now()-i;console.info(`[SMC Auth] Desktop SDK found after ${e}ms`),t(window.Desktop)}else Date.now()-i>=e&&(clearInterval(s),console.warn(`[SMC Auth] Desktop SDK not found after ${e}ms`),t(null))},200)})}_startTokenRefresh(){this._refreshInterval&&clearInterval(this._refreshInterval),this._refreshInterval=setInterval(async()=>{if(window.Desktop)try{const e=await window.Desktop.actions.getToken();e&&e!==this._state.token&&(this._state.token=e,this._notify())}catch(e){console.warn("[SMC Auth] Token refresh failed:",e)}},6e5)}async apiFetch(e,t={}){if(!this._state.token)throw new Error("Not authenticated - no token available");const i=`${this.baseUrl}${e}`,s=await fetch(i,{...t,headers:{Authorization:`Bearer ${this._state.token}`,"Content-Type":"application/json",...t.headers||{}}});if(401===s.status){if(window.Desktop){const e=await window.Desktop.actions.getToken();if(e){this._state.token=e,this._notify();const s=await fetch(i,{...t,headers:{Authorization:`Bearer ${e}`,"Content-Type":"application/json",...t.headers||{}}});if(!s.ok)throw new Error(`API error ${s.status}`);return s.json()}}throw new Error("Authentication failed - token expired")}if(!s.ok){const e=await s.text();throw new Error(`WxCC API error ${s.status}: ${e}`)}return s.json()}destroy(){this._refreshInterval&&(clearInterval(this._refreshInterval),this._refreshInterval=null),this._listeners=[]}},ge={listGlobalVariables:async e=>ve.apiFetch(`/organization/${e}/global-variable`),getGlobalVariable:async(e,t)=>ve.apiFetch(`/organization/${e}/global-variable/${t}`),createGlobalVariable:async(e,t)=>ve.apiFetch(`/organization/${e}/global-variable`,{method:"POST",body:JSON.stringify(t)}),updateGlobalVariable:async(e,t,i)=>ve.apiFetch(`/organization/${e}/global-variable/${t}`,{method:"PUT",body:JSON.stringify({defaultValue:i})}),listQueues:async e=>ve.apiFetch(`/organization/${e}/queue`),listBusinessHours:async e=>ve.apiFetch(`/organization/${e}/business-hours`),async getQueueStats(e){const t=`{\n      task(\n        from: ${Date.now()-864e5}\n        to: ${Date.now()}\n        filter: {\n          queueId: { equals: [${e.map(e=>`"${e}"`).join(",")}] }\n        }\n      ) {\n        tasks { queueId status totalDuration queueDuration connectedDuration }\n        aggregations { queueId { value count } }\n      }\n    }`;return ve.apiFetch("/search",{method:"POST",body:JSON.stringify({query:t})})}},be=[{id:"q1",name:"Sales_Inbound",channelType:"TELEPHONY",stats:{contactsInQueue:4,agentsLoggedIn:12,agentsAvailable:7,agentsOnCall:5,avgWaitTime:45,serviceLevelPct:87,contactsHandled:142,contactsAbandoned:8}},{id:"q2",name:"Support_Tier1",channelType:"TELEPHONY",stats:{contactsInQueue:11,agentsLoggedIn:8,agentsAvailable:2,agentsOnCall:6,avgWaitTime:128,serviceLevelPct:62,contactsHandled:89,contactsAbandoned:14}},{id:"q3",name:"Support_Tier2",channelType:"TELEPHONY",stats:{contactsInQueue:2,agentsLoggedIn:5,agentsAvailable:3,agentsOnCall:2,avgWaitTime:22,serviceLevelPct:94,contactsHandled:34,contactsAbandoned:1}},{id:"q4",name:"Billing_General",channelType:"TELEPHONY",stats:{contactsInQueue:7,agentsLoggedIn:6,agentsAvailable:1,agentsOnCall:5,avgWaitTime:95,serviceLevelPct:71,contactsHandled:67,contactsAbandoned:9}},{id:"q5",name:"Chat_Support",channelType:"CHAT",stats:{contactsInQueue:3,agentsLoggedIn:4,agentsAvailable:2,agentsOnCall:2,avgWaitTime:15,serviceLevelPct:96,contactsHandled:55,contactsAbandoned:2}},{id:"q6",name:"Email_Inquiries",channelType:"EMAIL",stats:{contactsInQueue:18,agentsLoggedIn:3,agentsAvailable:1,agentsOnCall:2,avgWaitTime:0,serviceLevelPct:82,contactsHandled:28,contactsAbandoned:0}}],fe=[{id:"gv1",name:"DR_Sales_Enabled",variableType:"BOOLEAN",defaultValue:"false",description:"Enable DR failover for Sales queue",active:!0,reportable:!0},{id:"gv2",name:"DR_Sales_Target",variableType:"STRING",defaultValue:"+18005551234",description:"DR failover target for Sales",active:!0,reportable:!1},{id:"gv3",name:"DR_Support_Enabled",variableType:"BOOLEAN",defaultValue:"false",description:"Enable DR failover for Support queues",active:!0,reportable:!0},{id:"gv4",name:"FEAT_Sales_Callback",variableType:"BOOLEAN",defaultValue:"true",description:"Enable callback option in Sales queue",active:!0,reportable:!0},{id:"gv5",name:"FEAT_Sales_Survey",variableType:"BOOLEAN",defaultValue:"true",description:"Enable post-call survey for Sales",active:!0,reportable:!0},{id:"gv6",name:"FEAT_Support_Callback",variableType:"BOOLEAN",defaultValue:"false",description:"Enable callback option in Support",active:!0,reportable:!0},{id:"gv7",name:"FEAT_Support_VirtualAgent",variableType:"BOOLEAN",defaultValue:"true",description:"Enable virtual agent for Support",active:!0,reportable:!0},{id:"gv8",name:"MSG_Sales_Emergency",variableType:"STRING",defaultValue:"We are currently experiencing high call volumes.",description:"Emergency message for Sales",active:!0,reportable:!1},{id:"gv9",name:"MSG_Support_Emergency",variableType:"STRING",defaultValue:"",description:"Emergency message for Support",active:!0,reportable:!1},{id:"gv10",name:"MSG_Billing_Closure",variableType:"STRING",defaultValue:"Billing is currently closed. Mon-Fri 8am-5pm ET.",description:"Closure message for Billing",active:!0,reportable:!1},{id:"gv11",name:"ROUTE_Support_Overflow",variableType:"STRING",defaultValue:"Support_Tier2",description:"Overflow target for Support Tier1",active:!0,reportable:!1},{id:"gv12",name:"ROUTE_Billing_Overflow",variableType:"STRING",defaultValue:"+18005559999",description:"Overflow target for Billing",active:!0,reportable:!1}],me=[{suffix:"Enabled",prefix:"DR_",variableType:"BOOLEAN",defaultValue:"false",descTpl:"Enable DR failover for {q}",reportable:!0},{suffix:"Target",prefix:"DR_",variableType:"STRING",defaultValue:"",descTpl:"DR failover target for {q}",reportable:!1},{suffix:"Emergency",prefix:"MSG_",variableType:"STRING",defaultValue:"",descTpl:"Emergency message for {q}",reportable:!1},{suffix:"Closure",prefix:"MSG_",variableType:"STRING",defaultValue:"",descTpl:"Closure message for {q}",reportable:!1},{suffix:"Callback",prefix:"FEAT_",variableType:"BOOLEAN",defaultValue:"false",descTpl:"Enable callback for {q}",reportable:!0},{suffix:"Survey",prefix:"FEAT_",variableType:"BOOLEAN",defaultValue:"false",descTpl:"Enable survey for {q}",reportable:!0},{suffix:"VirtualAgent",prefix:"FEAT_",variableType:"BOOLEAN",defaultValue:"false",descTpl:"Enable virtual agent for {q}",reportable:!0},{suffix:"Overflow",prefix:"ROUTE_",variableType:"STRING",defaultValue:"",descTpl:"Overflow target for {q}",reportable:!1}];function _e(e){const t={DR_:"DR",FEAT_:"FEATURE",MSG_:"MSG",ROUTE_:"ROUTING"};for(const[i,s]of Object.entries(t))if(e.name.startsWith(i)){const t=e.name.slice(i.length).split("_");return{...e,category:s,queueHint:t[0],displayName:t[0]+" - "+t.slice(1).join(" ")}}return{...e,category:"CUSTOM",displayName:e.name,queueHint:"Global"}}function xe(e){return e>=85?"#10b981":e>=70?"#f59e0b":"#ef4444"}let ye=100;function $e(){return"gv_"+ ++ye}return e.SmcWidget=class extends ne{constructor(){super(...arguments),this.accessToken="",this.orgId="",this.dataCenter="us1",this._view="cockpit",this._auth=ve.state,this._queues=be,this._variables=fe,this._toasts=[],this._confirmModal=null,this._varFilter="ALL",this._editingVarId=null,this._editValue="",this._setupTab="bulk",this._bulkQueueName="",this._bulkSelections=me.reduce((e,t)=>({...e,[t.prefix+t.suffix]:!0}),{}),this._showBulkPreview=!1,this._singleName="",this._singleType="BOOLEAN",this._singleDefault="false",this._singleDesc="",this._singlePrefix="",this._singleReportable=!0,this._toastId=0}async connectedCallback(){super.connectedCallback(),console.info("[SMC Widget] connectedCallback fired"),console.info("[SMC Widget] accessToken:",this.accessToken?`${this.accessToken.substring(0,20)}... (${this.accessToken.length} chars)`:"(not set)"),console.info("[SMC Widget] orgId:",this.orgId||"(not set)"),console.info("[SMC Widget] dataCenter:",this.dataCenter||"(not set)"),this._unsubAuth=ve.subscribe(e=>{this._auth=e}),await ve.init({token:this.accessToken||void 0,orgId:this.orgId||void 0,dataCenter:this.dataCenter||void 0}),this._auth.isAuthenticated&&(this._auth.orgId?await this._loadLiveData():(console.warn("[SMC Widget] Authenticated but no orgId. Check layout properties."),this._toast("warning","Connected but missing Org ID in layout properties.")))}disconnectedCallback(){super.disconnectedCallback(),this._unsubAuth?.(),ve.destroy()}async _loadLiveData(){try{const e=this._auth.orgId,[t,i]=await Promise.all([ge.listGlobalVariables(e),ge.listQueues(e)]);this._variables=t,this._queues=i,this._toast("success","Connected to WxCC - live data loaded")}catch(e){this._toast("error",`Failed to load data: ${e.message}`)}}_toast(e,t){const i=++this._toastId;this._toasts=[...this._toasts,{id:i,type:e,message:t}],setTimeout(()=>{this._toasts=this._toasts.filter(e=>e.id!==i)},3e3)}async _updateVariable(e,t){if(this._variables=this._variables.map(i=>i.id===e?{...i,defaultValue:t}:i),this._auth.isAuthenticated&&this._auth.orgId)try{await ge.updateGlobalVariable(this._auth.orgId,e,t)}catch(e){this._toast("error",`API update failed: ${e.message}`)}}async _createVariables(e){if(this._variables=[...this._variables,...e],this._auth.isAuthenticated&&this._auth.orgId)for(const t of e)try{await ge.createGlobalVariable(this._auth.orgId,{name:t.name,variableType:t.variableType,defaultValue:t.defaultValue,description:t.description,reportable:t.reportable})}catch(e){this._toast("error",`Failed to create ${t.name}: ${e.message}`)}}render(){const e=this._variables.filter(e=>e.name.startsWith("DR_")&&e.name.endsWith("_Enabled")&&"true"===e.defaultValue).length;return B`
      <div class="app">
        <!-- Toasts -->
        <div class="tc">
          ${this._toasts.map(e=>B`
              <div class="tt ${"success"===e.type?"s":"error"===e.type?"e":"w"}">
                ${e.message}
              </div>
            `)}
        </div>

        <!-- Confirm Modal -->
        ${this._confirmModal?B`
              <div class="mo" @click=${()=>this._confirmModal=null}>
                <div class="md" @click=${e=>e.stopPropagation()}>
                  <h3>${this._confirmModal.title}</h3>
                  <p>${this._confirmModal.message}</p>
                  <div class="ma">
                    <button class="btn bg" @click=${()=>this._confirmModal=null}>Cancel</button>
                    <button
                      class="btn ${this._confirmModal.danger?"bd":"bp"}"
                      @click=${this._confirmModal.onConfirm}
                    >
                      Confirm
                    </button>
                  </div>
                </div>
              </div>
            `:F}

        <!-- Sidebar -->
        <div class="sb">
          <div class="logo">
            <h1><span class="la">b+s</span> SMC</h1>
            <div class="ls">Service Management Console</div>
          </div>
          <div class="nav">
            <div class="nl">Operations</div>
            ${this._navItem("cockpit","Cockpit",e)}
            ${this._navItem("variables","Global Variables")}
            ${this._navItem("hours","Business Hours")}
            ${this._navItem("emergency","Emergency / DR",e>0?e:0)}
            <div class="nl">Administration</div>
            <div
              class="ni ${"setup"===this._view?"ap":""}"
              @click=${()=>this._view="setup"}
            >
              Setup Mode
              <span class="npb">admin</span>
            </div>
            <div
              class="ni ${"settings"===this._view?"a":""}"
              @click=${()=>this._view="settings"}
            >
              Settings
            </div>
          </div>
        </div>

        <!-- Main -->
        <div class="mn">
          <div class="conn-bar ${this._auth.isAuthenticated?"live":"demo"}">
            <span
              class="sd ${this._auth.isAuthenticated?"pulse":""}"
              style="background: ${this._auth.isAuthenticated?"var(--ok)":"var(--wn)"}"
            ></span>
            ${this._auth.isAuthenticated?"Connected to WxCC via Desktop SDK":"Demo Mode - embed in WxCC Desktop for live data"}
          </div>

          <div class="hd">
            <h2>${{cockpit:"Cockpit",variables:"Global Variables",hours:"Business Hours",emergency:"Emergency & DR Failover",setup:"Setup Mode",settings:"Settings"}[this._view]||""}</h2>
            ${"setup"!==this._view&&"settings"!==this._view?B`
                  <button class="btn bg bs" @click=${()=>this._toast("success","Data refreshed")}>
                    Refresh
                  </button>
                `:F}
          </div>

          <div class="ct">
            ${"cockpit"===this._view?this._renderCockpit():F}
            ${"variables"===this._view?this._renderVariables():F}
            ${"emergency"===this._view?this._renderEmergency():F}
            ${"setup"===this._view?this._renderSetup():F}
            ${"settings"===this._view?this._renderSettings():F}
          </div>
        </div>
      </div>
    `}_navItem(e,t,i=0){return B`
      <div class="ni ${this._view===e?"a":""}" @click=${()=>this._view=e}>
        ${t}
        ${i>0?B`<span class="nb">${i}</span>`:F}
      </div>
    `}_renderCockpit(){const e=this._queues,t=e.reduce((e,t)=>e+(t.stats?.contactsInQueue||0),0),i=e.reduce((e,t)=>e+(t.stats?.agentsLoggedIn||0),0),s=e.reduce((e,t)=>e+(t.stats?.agentsAvailable||0),0),a=e.reduce((e,t)=>e+(t.stats?.contactsHandled||0),0),r=e.reduce((e,t)=>e+(t.stats?.contactsAbandoned||0),0),o=e.length>0?Math.round(e.reduce((e,t)=>e+(t.stats?.serviceLevelPct||0),0)/e.length):0;return B`
      <div class="cs">
        <div class="cm"><div class="cmv" style="color:${t>15?"var(--ng)":t>8?"var(--wn)":"var(--t1)"}">${t}</div><div class="cml">In Queue</div></div>
        <div class="cm"><div class="cmv">${i}</div><div class="cml">Agents Logged In</div></div>
        <div class="cm"><div class="cmv" style="color:var(--ok)">${s}</div><div class="cml">Available</div></div>
        <div class="cm"><div class="cmv">${a}</div><div class="cml">Handled Today</div></div>
        <div class="cm"><div class="cmv" style="color:${r>10?"var(--ng)":"var(--t1)"}">${r}</div><div class="cml">Abandoned</div></div>
        <div class="cm"><div class="cmv" style="color:${xe(o)}">${o}%</div><div class="cml">Avg Service Level</div></div>
      </div>

      <div class="st2"><span class="sd pulse" style="background:var(--ok)"></span> Queue Overview</div>
      <div class="qg">
        ${e.filter(e=>e.stats).map(e=>B`
            <div class="qc">
              <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
                <div class="qn">${e.name.replace(/_/g," ")}</div>
                <span class="qb">${e.channelType}</span>
              </div>
              <div class="sg">
                <div class="qs"><div class="qv" style="color:${e.stats.contactsInQueue>8?"var(--ng)":"var(--t1)"}">${e.stats.contactsInQueue}</div><div class="ql">In Queue</div></div>
                <div class="qs"><div class="qv">${function(e){return e<60?e+"s":Math.floor(e/60)+"m"}(e.stats.avgWaitTime)}</div><div class="ql">Avg Wait</div></div>
                <div class="qs"><div class="qv" style="color:${xe(e.stats.serviceLevelPct)}">${e.stats.serviceLevelPct}%</div><div class="ql">SL %</div></div>
              </div>
              <div class="slc"><div class="sl" style="width:${e.stats.serviceLevelPct}%;background:${xe(e.stats.serviceLevelPct)}"></div></div>
              <div class="qa">
                <div class="qas"><div class="qad" style="background:var(--ok)"></div>${e.stats.agentsAvailable} available</div>
                <div class="qas"><div class="qad" style="background:var(--ac)"></div>${e.stats.agentsOnCall} on call</div>
                <div class="qas"><div class="qad" style="background:var(--t3)"></div>${e.stats.agentsLoggedIn} total</div>
              </div>
            </div>
          `)}
      </div>
    `}_renderVariables(){const e=this._variables.map(_e),t="ALL"===this._varFilter?e:e.filter(e=>e.category===this._varFilter);return B`
      <div class="tb">
        ${[{k:"ALL",l:"All"},{k:"DR",l:"DR Failover"},{k:"FEATURE",l:"Features"},{k:"MSG",l:"Messages"},{k:"ROUTING",l:"Routing"},{k:"CUSTOM",l:"Custom"}].map(e=>B`
          <div class="ti ${this._varFilter===e.k?"a":""}" @click=${()=>this._varFilter=e.k}>${e.l}</div>
        `)}
      </div>
      ${t.map(e=>this._renderVarRow(e))}
    `}_renderVarRow(e){const t="BOOLEAN"===e.variableType||"true"===e.defaultValue||"false"===e.defaultValue,i="true"===e.defaultValue;return B`
      <div class="vr">
        <div class="vi">
          <div class="vn">${e.name}</div>
          <div class="vd">${e.description||e.displayName}</div>
        </div>
        ${t?F:B`<div class="vv" title="${e.defaultValue}">${e.defaultValue||"(empty)"}</div>`}
        ${t?B`
              <div
                class="ts ${i?"on":"off"} ${"DR"===e.category&&i?"dg":""}"
                @click=${()=>this._handleToggle(e,!i)}
              >
                <div class="tk"></div>
              </div>
            `:B`
              <button class="btn bg bs" @click=${()=>{this._editingVarId=this._editingVarId===e.id?null:e.id,this._editValue=e.defaultValue}}>Edit</button>
            `}
      </div>
      ${this._editingVarId===e.id?B`
            <div style="background:var(--bg3);border:1px solid var(--bd);border-radius:var(--r);padding:16px;margin-top:4px;margin-bottom:8px">
              <label class="fl">Value</label>
              <input class="inp" .value=${this._editValue} @input=${e=>this._editValue=e.target.value} />
              <div style="display:flex;gap:8px;margin-top:10px;justify-content:flex-end">
                <button class="btn bg bs" @click=${()=>this._editingVarId=null}>Cancel</button>
                <button class="btn bp bs" @click=${()=>{this._updateVariable(e.id,this._editValue),this._toast("success",`Updated ${e.name}`),this._editingVarId=null}}>Save</button>
              </div>
            </div>
          `:F}
    `}_handleToggle(e,t){"DR"===e.category?this._confirmModal={title:t?"Enable DR Failover?":"Disable DR Failover?",message:t?`This will immediately route all calls for ${e.queueHint||"this queue"} to the failover target.`:`This will restore normal routing for ${e.queueHint||"this queue"}.`,danger:t,onConfirm:()=>{this._updateVariable(e.id,t?"true":"false"),this._toast("success",`${e.displayName} ${t?"enabled":"disabled"}`),this._confirmModal=null}}:(this._updateVariable(e.id,t?"true":"false"),this._toast("success",`${e.displayName} ${t?"enabled":"disabled"}`))}_renderEmergency(){const e=this._variables.filter(e=>e.name.startsWith("DR_")),t=this._variables.filter(e=>e.name.startsWith("MSG_")&&e.name.endsWith("_Emergency"));return B`
      <div class="cd" style="border-color:var(--ng)">
        <div class="ch">
          <div class="ct2" style="color:var(--ng)">Disaster Recovery Controls</div>
        </div>
        <p style="font-size:12px;color:var(--t3);margin-bottom:16px">
          Toggling DR failover immediately redirects all inbound calls. Use with caution.
        </p>
        ${e.map(e=>{const t="true"===e.defaultValue||"false"===e.defaultValue,i="true"===e.defaultValue,s=_e(e);return B`
            <div class="vr" style="border-left:${i?"3px solid var(--ng)":"3px solid transparent"}">
              <div class="vi"><div class="vn">${s.displayName}</div><div class="vd">${e.description}</div></div>
              ${t?B`<div class="ts ${i?"on":"off"} ${i?"dg":""}" @click=${()=>this._handleToggle(e,!i)}><div class="tk"></div></div>`:B`<div class="vv">${e.defaultValue}</div>`}
            </div>
          `})}
      </div>

      <div class="cd">
        <div class="ch"><div class="ct2">Emergency Messages</div></div>
        ${t.map(e=>{const t=_e(e);return B`
            <div style="margin-bottom:16px">
              <label style="font-size:12px;font-weight:600;color:var(--t2);margin-bottom:6px;display:block">${t.displayName}</label>
              <textarea
                class="inp"
                style="resize:vertical;min-height:80px"
                .value=${e.defaultValue}
                @blur=${i=>{i.target.value!==e.defaultValue&&(this._updateVariable(e.id,i.target.value),this._toast("success",`Updated ${t.displayName}`))}}
              ></textarea>
            </div>
          `})}
      </div>
    `}_renderSetup(){const e=me.filter(e=>this._bulkSelections[e.prefix+e.suffix]),t=this._bulkQueueName.trim()?e.map(e=>({name:`${e.prefix}${this._bulkQueueName.trim()}_${e.suffix}`,variableType:e.variableType,defaultValue:e.defaultValue,description:e.descTpl.replace("{q}",this._bulkQueueName.trim()),reportable:e.reportable,prefix:e.prefix})):[],i=new Set(this._variables.map(e=>e.name)),s=t.filter(e=>!i.has(e.name)),a=t.filter(e=>i.has(e.name));return B`
      <div class="shb">
        <h3>Setup Mode</h3>
        <p>Create and configure global variables for your WxCC flows.${this._auth.isAuthenticated?" Changes will be pushed to the live org via the Configuration API.":" Connect via Desktop SDK to push to a live org."}</p>
      </div>

      <div class="tb">
        <div class="ti ${"bulk"===this._setupTab?"a":""}" @click=${()=>this._setupTab="bulk"}>Bulk Create by Queue</div>
        <div class="ti ${"single"===this._setupTab?"a":""}" @click=${()=>this._setupTab="single"}>Add Single Variable</div>
      </div>

      ${"bulk"===this._setupTab?B`
        <div class="cd">
          <div class="ch"><div class="ct2">Bulk Variable Generator</div></div>
          <p style="font-size:13px;color:var(--t2);margin-bottom:16px">Enter a queue name to generate all standard SMC variables at once.</p>

          <div style="margin-bottom:16px">
            <label class="fl">Queue Name</label>
            <input class="inp ip" placeholder="e.g. Sales, Support, Billing"
              .value=${this._bulkQueueName}
              @input=${e=>{this._bulkQueueName=e.target.value.replace(/\s/g,""),this._showBulkPreview=!1}}
            />
            <div class="fh">PascalCase, no spaces: DR_<strong>${this._bulkQueueName||"QueueName"}</strong>_Enabled</div>
          </div>

          <div style="margin-bottom:16px">
            <label class="fl">Variables to Create</label>
            ${me.map(e=>{const t=e.prefix+e.suffix,i=e.prefix.replace("_","");return B`
                <div class="cb" @click=${()=>{this._bulkSelections={...this._bulkSelections,[t]:!this._bulkSelections[t]}}}>
                  <div class="cbx ${this._bulkSelections[t]?"ck":""}"></div>
                  <div>
                    <div class="cbl"><span class="bct ${i}">${i}</span> ${e.prefix}${this._bulkQueueName||"<Queue>"}_${e.suffix}</div>
                    <div class="cbs">${e.descTpl.replace("{q}",this._bulkQueueName||"<Queue>")} (${e.variableType})</div>
                  </div>
                </div>
              `})}
          </div>

          <button class="btn bpp" ?disabled=${!this._bulkQueueName.trim()||!e.length}
            style="opacity:${this._bulkQueueName.trim()&&e.length?1:.5}"
            @click=${()=>this._showBulkPreview=!0}>
            Generate Variables
          </button>
        </div>

        ${this._showBulkPreview&&this._bulkQueueName.trim()?B`
          <div class="cd" style="border-color:rgba(139,92,246,.4)">
            <div class="ch">
              <div class="ct2">Preview: ${this._bulkQueueName}</div>
              <span style="font-size:12px;color:var(--t3)">${s.length} new, ${a.length} existing</span>
            </div>
            ${a.length>0?B`<div style="background:var(--wnb);border-radius:var(--r);padding:10px;margin-bottom:12px;font-size:12px;color:var(--wn)">${a.length} variable(s) already exist and will be skipped</div>`:F}
            ${t.map(e=>{const t=i.has(e.name),s=e.prefix.replace("_","");return B`<div class="bpi" style="opacity:${t?.4:1}"><span class="bct ${s}">${s}</span><span class="bpn">${e.name}</span><span class="bpt ${"BOOLEAN"===e.variableType?"bo":"st"}">${e.variableType}</span>${t?B`<span style="font-size:10px;color:var(--wn);font-weight:600">EXISTS</span>`:F}</div>`})}
            <div style="display:flex;gap:8px;margin-top:16px;justify-content:flex-end">
              <button class="btn bg" @click=${()=>this._showBulkPreview=!1}>Cancel</button>
              <button class="btn bpp" ?disabled=${!s.length} style="opacity:${s.length?1:.5}" @click=${()=>{s.length?(this._createVariables(s.map(e=>({id:$e(),name:e.name,variableType:e.variableType,defaultValue:e.defaultValue,description:e.description,active:!0,reportable:e.reportable}))),this._toast("success",`Created ${s.length} variables for ${this._bulkQueueName}`),this._bulkQueueName="",this._showBulkPreview=!1):this._toast("error","All variables already exist")}}>Create ${s.length} Variable${1!==s.length?"s":""}</button>
            </div>
          </div>
        `:F}
      `:F}

      ${"single"===this._setupTab?B`
        <div class="cd">
          <div class="ch"><div class="ct2">Create Single Variable</div></div>
          <div style="margin-bottom:16px"><label class="fl">Prefix</label><div style="display:flex;gap:6px;flex-wrap:wrap">${["","DR_","FEAT_","MSG_","ROUTE_"].map(e=>B`<button class="btn bs ${this._singlePrefix===e?"bpp":"bg"}" @click=${()=>this._singlePrefix=e}>${e||"None"}</button>`)}</div></div>
          <div style="margin-bottom:16px"><label class="fl">Variable Name</label><div style="display:flex;align-items:center">${this._singlePrefix?B`<span style="background:var(--bg2);border:1px solid var(--bds);border-right:none;border-radius:var(--r) 0 0 var(--r);padding:8px 10px;font-size:13px;font-family:var(--fm);font-weight:600;color:var(--pp);white-space:nowrap">${this._singlePrefix}</span>`:F}<input class="inp ip" style="${this._singlePrefix?"border-radius:0 var(--r) var(--r) 0":""}" placeholder="e.g. Sales_Callback" .value=${this._singleName} @input=${e=>this._singleName=e.target.value.replace(/\s/g,"")} /></div><div class="fh">Full name: <strong style="font-family:var(--fm);color:var(--t2)">${this._singlePrefix}${this._singleName||"<name>"}</strong></div></div>
          <div style="margin-bottom:16px"><label class="fl">Type</label><div style="display:flex;gap:6px">${["BOOLEAN","STRING","INTEGER","DECIMAL"].map(e=>B`<button class="btn bs ${this._singleType===e?"bpp":"bg"}" @click=${()=>{this._singleType=e,this._singleDefault="BOOLEAN"===e?"false":""}}>${e}</button>`)}</div></div>
          <div style="margin-bottom:16px"><label class="fl">Default Value</label>${"BOOLEAN"===this._singleType?B`<div style="display:flex;gap:6px"><button class="btn bs ${"true"!==this._singleDefault?"bpp":"bg"}" @click=${()=>this._singleDefault="false"}>false</button><button class="btn bs ${"true"===this._singleDefault?"bpp":"bg"}" @click=${()=>this._singleDefault="true"}>true</button></div>`:B`<input class="inp ip" .value=${this._singleDefault} @input=${e=>this._singleDefault=e.target.value} />`}</div>
          <div style="margin-bottom:16px"><label class="fl">Description</label><input class="inp ip" placeholder="What does this variable control?" .value=${this._singleDesc} @input=${e=>this._singleDesc=e.target.value} /></div>
          <div class="cb" @click=${()=>this._singleReportable=!this._singleReportable}><div class="cbx ${this._singleReportable?"ck":""}"></div><div><div class="cbl">Make Reportable</div><div class="cbs">Include in Analyzer reports (max 100 per org)</div></div></div>
          <div style="display:flex;gap:8px;margin-top:12px;justify-content:flex-end">
            <button class="btn bg" @click=${()=>{this._singleName="",this._singleDefault="",this._singleDesc="",this._singlePrefix=""}}>Clear</button>
            <button class="btn bpp" ?disabled=${!this._singleName.trim()} style="opacity:${this._singleName.trim()?1:.5}" @click=${()=>{const e=this._singlePrefix+this._singleName;e.trim()?new Set(this._variables.map(e=>e.name)).has(e)?this._toast("error",`${e} already exists`):(this._createVariables([{id:$e(),name:e,variableType:this._singleType,defaultValue:this._singleDefault||("BOOLEAN"===this._singleType?"false":""),description:this._singleDesc,active:!0,reportable:this._singleReportable}]),this._toast("success",`Created ${e}`),this._singleName="",this._singleDefault="",this._singleDesc=""):this._toast("error","Name required")}}>Create Variable</button>
          </div>
        </div>
      `:F}

      <!-- Existing variables summary -->
      <div class="cd" style="margin-top:20px">
        <div class="ch"><div class="ct2">Existing Variables (${this._variables.length})</div></div>
        <div style="font-size:12px;color:var(--t3);margin-bottom:12px">
          ${this._variables.filter(e=>e.name.startsWith("DR_")).length} DR &middot;
          ${this._variables.filter(e=>e.name.startsWith("FEAT_")).length} Feature &middot;
          ${this._variables.filter(e=>e.name.startsWith("MSG_")).length} Message &middot;
          ${this._variables.filter(e=>e.name.startsWith("ROUTE_")).length} Routing &middot;
          ${this._variables.filter(e=>!["DR_","FEAT_","MSG_","ROUTE_"].some(t=>e.name.startsWith(t))).length} Custom
        </div>
        ${this._variables.slice(-5).reverse().map(e=>{const t=_e(e),i="DR"===t.category?"DR":"FEATURE"===t.category?"FEAT":"MSG"===t.category?"MSG":"ROUTING"===t.category?"ROUTE":"";return B`<div class="bpi">${i?B`<span class="bct ${i}">${i}</span>`:F}<span class="bpn">${e.name}</span><span class="bpt ${"BOOLEAN"===e.variableType?"bo":"st"}">${e.variableType}</span></div>`})}
      </div>
    `}_renderSettings(){return B`
      <div class="cd">
        <div class="ch"><div class="ct2">Authentication</div></div>
        ${this._auth.isDesktopEmbedded?B`
              <div style="background:var(--okb);border-radius:var(--r);padding:16px;margin-bottom:12px">
                <div style="font-size:14px;font-weight:600;color:var(--ok);margin-bottom:4px">Authenticated via Desktop SDK</div>
                <div style="font-size:12px;color:var(--t2)">
                  Token obtained from <code style="font-family:var(--fm);background:var(--bg3);padding:2px 6px;border-radius:4px">Desktop.actions.getToken()</code>.
                  Auto-refreshes every 10 minutes. No Client ID/Secret needed.
                </div>
              </div>
            `:B`
              <div style="background:var(--wnb);border-radius:var(--r);padding:16px;margin-bottom:12px">
                <div style="font-size:14px;font-weight:600;color:var(--wn);margin-bottom:4px">Running in Demo Mode</div>
                <div style="font-size:12px;color:var(--t2)">
                  Embed this widget in the WxCC Supervisor Desktop to authenticate automatically.
                  The Desktop SDK provides the supervisor's access token with no additional login required.
                </div>
              </div>
            `}
      </div>

      <div class="cd">
        <div class="ch"><div class="ct2">Desktop Layout JSON</div></div>
        <p style="font-size:13px;color:var(--t2);margin-bottom:12px">
          Add this to your WxCC supervisor desktop layout to load SMC as a web component widget:
        </p>
        <pre style="font-family:var(--fm);font-size:11px;color:var(--t2);background:var(--bg3);padding:16px;border-radius:var(--r);overflow:auto;white-space:pre-wrap">{
  "comp": "bs-smc-widget",
  "script": "https://busu-smc.onrender.com/smc-widget.js",
  "properties": {
    "accessToken": "$STORE.auth.accessToken",
    "orgId": "$STORE.agent.orgId",
    "dataCenter": "$STORE.app.datacenter"
  },
  "wrapper": {
    "title": "Service Management",
    "maximizeAreaName": "app-maximize-area"
  }
}</pre>
      </div>

      <div class="cd">
        <div class="ch"><div class="ct2">Variable Naming Convention</div></div>
        <div style="font-family:var(--fm);font-size:12px;color:var(--t2);line-height:2;background:var(--bg3);padding:16px;border-radius:var(--r)">
          <div><span style="color:var(--ng)">DR_</span>&lt;Queue&gt;_Enabled / Target</div>
          <div><span style="color:var(--ok)">FEAT_</span>&lt;Queue&gt;_&lt;Feature&gt;</div>
          <div><span style="color:var(--wn)">MSG_</span>&lt;Queue&gt;_&lt;Type&gt;</div>
          <div><span style="color:var(--ac)">ROUTE_</span>&lt;Queue&gt;_&lt;Type&gt;</div>
        </div>
      </div>
    `}},e.SmcWidget.styles=ue,t([pe({type:String})],e.SmcWidget.prototype,"accessToken",void 0),t([pe({type:String})],e.SmcWidget.prototype,"orgId",void 0),t([pe({type:String})],e.SmcWidget.prototype,"dataCenter",void 0),t([he()],e.SmcWidget.prototype,"_view",void 0),t([he()],e.SmcWidget.prototype,"_auth",void 0),t([he()],e.SmcWidget.prototype,"_queues",void 0),t([he()],e.SmcWidget.prototype,"_variables",void 0),t([he()],e.SmcWidget.prototype,"_toasts",void 0),t([he()],e.SmcWidget.prototype,"_confirmModal",void 0),t([he()],e.SmcWidget.prototype,"_varFilter",void 0),t([he()],e.SmcWidget.prototype,"_editingVarId",void 0),t([he()],e.SmcWidget.prototype,"_editValue",void 0),t([he()],e.SmcWidget.prototype,"_setupTab",void 0),t([he()],e.SmcWidget.prototype,"_bulkQueueName",void 0),t([he()],e.SmcWidget.prototype,"_bulkSelections",void 0),t([he()],e.SmcWidget.prototype,"_showBulkPreview",void 0),t([he()],e.SmcWidget.prototype,"_singleName",void 0),t([he()],e.SmcWidget.prototype,"_singleType",void 0),t([he()],e.SmcWidget.prototype,"_singleDefault",void 0),t([he()],e.SmcWidget.prototype,"_singleDesc",void 0),t([he()],e.SmcWidget.prototype,"_singlePrefix",void 0),t([he()],e.SmcWidget.prototype,"_singleReportable",void 0),e.SmcWidget=t([(e=>(t,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)})("bs-smc-widget")],e.SmcWidget),e.authService=ve,e.wxccApi=ge,e}({});
//# sourceMappingURL=smc-widget.js.map
